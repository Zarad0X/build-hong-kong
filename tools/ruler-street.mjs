// The official 3D model of ordinary buildings, wall by wall: `npm run ruler -- --street <area> <x0,z0,x1,z1>`.
//
// Every building of the area whose middle lies in the box (metres of the area, x east, z south) gets a sheet in
// shots/ruler/street/<area>/<osm id>.jpg: each wall that looks on a street or a yard, square on, the official one with its
// photographs beside ours, with a rule in metres. From it the words of facts.json are read off (window, bays, belts, ledges,
// ac, skin: the list is at the top of src/districts/ground/blocks.js) instead of being guessed from the kind of building.
import {mkdir,writeFile} from "node:fs/promises";
import path from "node:path";
import {openPage,serve} from "./browser.mjs";
import {inside,street} from "./blocks.mjs";
import {atlasRoutes,root} from "./registry.mjs";
import {pieceLoader} from "./ruler-faces.mjs";
import {grid,heights,levels,piecesNear} from "./ruler.mjs";
import {atlasContext} from "./sandbox.mjs";

// The outlines at street level, one entry for each building: {id, h, ring: [[x, z], ...]}.
export function outlines(rows){
  const out=new Map();
  for(const [id,y0,h,,,,,,rings] of rows){const b=out.get(id)??{id,h:0,ring:null,low:Infinity};b.h=Math.max(b.h,h);
    const ring=rings[0].flatMap((v,i,all)=>i%2?[]:[[v/10,all[i+1]/10]]);if(y0<b.low||y0===b.low&&size(ring)>size(b.ring)){b.low=y0;b.ring=ring;}out.set(id,b);}
  return [...out.values()];
}
const size=ring=>Math.abs(ring.reduce((t,[x,z],i)=>{const [p,q]=ring[(i+1)%ring.length];return t+x*q-p*z;},0));
// Walls of 4 m or more with nothing within 2 m in front, or 8 m and more of it clear above what stands there, corners of less than 12 degrees taken as one wall:
// [ax, az, bx, bz, nx, nz], a to b from left to right as seen from outside.
export function openWalls(building,all,least=4){
  const r=building.ring,n=r.length,area=r.reduce((t,[x,z],i)=>{const [p,q]=r[(i+1)%n];return t+x*q-p*z;},0),ring=area>0?[...r].reverse():r,walls=[];
  const start=Math.max(0,ring.findIndex((p,i)=>bend(ring[(i+n-1)%n],p,ring[(i+1)%n])>12));
  for(let i=0;i<n;i++){const a=ring[(start+i)%n],b=ring[(start+i+1)%n],last=walls.at(-1);if(last&&bend(last[0],last[1],b)<12)last[1]=b;else walls.push([a,b]);}
  return walls.flatMap(([a,b])=>{
    const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<least)return [];const n=[-(b[1]-a[1])/l,(b[0]-a[0])/l];
    const free=[.15,.3,.5,.7,.85].filter(t=>{const x=a[0]+(b[0]-a[0])*t+n[0]*2,z=a[1]+(b[1]-a[1])*t+n[1]*2;return !all.some(o=>o!==building&&o.h>=building.h*.6&&o.h>building.h-8&&inside(o.ring,x,z))&&!inside(building.ring,x,z);}).length;
    return free>=3?[[...a,...b,...n]]:[];
  });
}
const bend=(a,b,c)=>{const p=Math.atan2(b[1]-a[1],b[0]-a[0]),q=Math.atan2(c[1]-b[1],c[0]-b[0]);return Math.abs(Math.atan2(Math.sin(q-p),Math.cos(q-p)))*180/Math.PI;};
// The building most of a piece's upward faces stand on, or null. Triangles are x, height, north.
export function owner(tris,buildings){
  const sum=new Map();let all=0;
  for(let i=0;i<tris.length;i+=9){const [ax,,az,bx,,bz,cx,,cz]=tris.slice(i,i+9),area=Math.abs((bx-ax)*(cz-az)-(bz-az)*(cx-ax))/2;if(area<.01)continue;all+=area;
    const b=buildings.find(b=>inside(b.ring,(ax+bx+cx)/3,-(az+bz+cz)/3));if(b)sum.set(b,(sum.get(b)??0)+area);}
  const [best]=[...sum].sort((a,b)=>b[1]-a[1]);return best&&best[1]>all*.4?best[0]:null;
}

const start=job=>`(async()=>{
  const T=window.THREE,job=${JSON.stringify(job)},area=HK_STREETS.find(s=>s.id===job.area);await HK_LOADER.loadProps(area.props??[],"close");await HK_LOADER.files(area.scripts);
  ${pieceLoader}
  const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.outputColorSpace=T.SRGBColorSpace;const B=new T.Scene();B.background=new T.Color("#b7c9d6");window.HK_STUDIO_LIGHT.lamps(B);
  for(const o of [buildStreetGround(job.area,{box:area.box}),buildStreetBlocks(job.area)]){o.userData.show?.(1);B.add(o);}
  window.sheetOf=async b=>{
    const A=new T.Scene(),inner=new T.Group();A.background=B.background;inner.position.set(-job.at[0],-b.datum,job.at[1]);A.add(inner);for(const p of b.pieces)await loadPiece(p,inner);A.updateMatrixWorld(true);
    const M=40,top=b.top+2,ppm=Math.min(28,1500/(top+1)),plan=b.walls.map(w=>{const l=Math.hypot(w[2]-w[0],w[3]-w[1])+2;return {w,l,k:Math.min(ppm,1100/l)};}),c=document.createElement("canvas"),x=c.getContext("2d");
    // Pairs beside each other, a new row where the next would pass 2200 dots.
    let ox0=0,oy=0,tall=0,wide=0;for(const p of plan){p.W=Math.round(p.l*p.k);p.H=Math.round((top+1)*p.k);const w=2*(p.W+M)+14;if(ox0&&ox0+w>2200){ox0=0;oy+=tall;tall=0;}p.ox=ox0;p.oy=oy;ox0+=w;tall=Math.max(tall,p.H+M);wide=Math.max(wide,ox0);}
    c.width=wide;c.height=oy+tall;x.fillStyle="#10202a";x.fillRect(0,0,c.width,c.height);
    for(const {w:[ax,az,bx,bz,nx,nz],l,k,W,H,ox:left,oy} of plan){
      const at=new T.Vector3((ax+bx)/2,(top-1)/2,(az+bz)/2),n=new T.Vector3(nx,0,nz);
      [[A,40,60,"官方"],[B,3.5,16,"模型"]].forEach(([scene,off,far,label],i)=>{
        const cam=new T.OrthographicCamera(-l/2,l/2,(top+1)/2,-(top+1)/2,.01,far);cam.position.copy(at).addScaledVector(n,off);cam.lookAt(at);
        r.setSize(W,H,false);r.toneMapping=i?T.ACESFilmicToneMapping:T.NoToneMapping;r.toneMappingExposure=1.12;r.render(scene,cam);const ox=left+i*(W+M)+M;x.drawImage(r.domElement,ox,oy);
        x.font="12px sans-serif";x.fillStyle="#ffd27a";x.strokeStyle="rgba(255,210,122,.8)";
        for(let y=0;y<=top;y++){const Y=oy+(top-y)*k;x.beginPath();x.moveTo(ox-(y%5?4:9),Y);x.lineTo(ox,Y);x.stroke();if(y%5===0)x.fillText(y,ox-32,Y+4);}
        for(let q=0;q<=l-2;q++){const X=ox+(q+1)*k;x.beginPath();x.moveTo(X,oy+H);x.lineTo(X,oy+H+(q%5?4:9));x.stroke();if(q%5===0)x.fillText(q,X-6,oy+H+20);}
        x.fillText(label+" · 朝 "+Math.round((Math.atan2(nx,-nz)*180/Math.PI+360)%360)+"°",ox,oy+H+34);
      });
    }
    inner.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.image?.close?.();o.material.map?.dispose();o.material.dispose();}});return c.toDataURL("image/jpeg",.88);
  };return 1;})()`;

export async function main([id,box]){
  const area=await street(id??""),[x0,z0,x1,z1]=(box??"").split(",").map(Number);
  if(!area||!(x1>x0&&z1>z0)){console.log("npm run ruler -- --street <area> <x0,z0,x1,z1>\nBox in metres of the area, x east, z south.");return 1;}
  const ctx=await atlasContext();await ctx.HK_LOADER.files(area.scripts);const all=outlines(ctx.HK_BLOCK_DATA[id]);
  const middle=b=>b.ring.reduce(([p,q],[x,z])=>[p+x/b.ring.length,q+z/b.ring.length],[0,0]),mine=all.filter(b=>{const [x,z]=middle(b);return x>=x0&&x<=x1&&z>=z0&&z<=z1;});
  const K=111195*Math.cos(area.coordinates[1]*Math.PI/180),cx=(x0+x1)/2,cz=(z0+z1)/2,at=grid([area.coordinates[0]+cx/K,area.coordinates[1]-cz/111195]),note={bytes:0};
  const near=await piecesNear(at,0,Math.hypot(x1-x0,z1-z0)/2+15,note),owned=new Map(mine.map(b=>[b,[]]));
  for(const p of near){for(let i=0;i<p.tris.length;i+=3){p.tris[i]+=cx;p.tris[i+2]-=cz;}const b=owner(p.tris,all);owned.get(b)?.push(p);}
  const files=new Map();for(const list of owned.values())for(const p of list)for(const f of [p.name+".gltf",p.name+".bin",...p.images])files.set(f,p);
  const queue=[...files];await Promise.all(Array.from({length:4},async()=>{for(let q;q=queue.pop();)await q[1].file(q[0]);}));
  const routes={...atlasRoutes};for(const [f,p] of files)routes["/ruler/"+f]=async()=>({type:"application/octet-stream",body:await p.file(f)});
  const out=path.join(root,"shots","ruler","street",id);await mkdir(out,{recursive:true});const server=await serve(path.join(root,"src"),0,routes),page=await openPage();
  try{
    await page.goto(`${server.url}?map=overview`);if(!await page.waitFor("window.HK_LOADER&&window.THREE",30000))throw new Error("The atlas page did not load its scripts.");
    await page.evaluate(start({area:id,at:[at[0]-cx,at[1]+cz]}));
    console.log(`${mine.length} buildings, ${(note.bytes/1e6).toFixed(1)} MB read.\n\n  building       highest   ours   walls   official roofs, largest first`);
    for(const [b,list] of owned){
      if(!list.length){console.log(`  ${String(b.id).padEnd(12)}  no official piece`);continue;}
      const ys=list.flatMap(p=>p.tris.filter((_,i)=>i%3===1)),datum=ys.reduce((a,v)=>Math.min(a,v)),top=ys.reduce((a,v)=>Math.max(a,v))-datum,walls=openWalls(b,all);
      // The roofs, without what stands on them, about the middle of the building.
      const [mx,mz]=middle(b),cell=.5,moved=list.flatMap(p=>p.tris.map((v,i)=>i%3===0?v-mx:i%3===2?v+mz:v)),h=heights(moved,{half:40,cell}),none={h:new Float32Array(h.h.length).fill(NaN)},roofs=levels(h,none,{datum,least:15}).slice(0,3).map(l=>`${l.official.toFixed(1)} (${l.area.toFixed(0)} m²)`).join(", ");
      console.log(`  ${String(b.id).padEnd(12)} ${top.toFixed(1).padStart(8)} ${b.h.toFixed(1).padStart(6)}   ${String(walls.length).padStart(5)}   ${roofs}`);if(!walls.length)continue;
      const data=await page.evaluate(`sheetOf(${JSON.stringify({pieces:list.map(p=>p.name),datum,top:Math.max(top,b.h),walls})})`);await writeFile(path.join(out,b.id+".jpg"),Buffer.from(data.split(",")[1],"base64"));
    }
    console.log(`\nSheets in shots/ruler/street/${id}/. The photographs carry no date, and near the ground they are smeared.\nSource: Lands Department, HKSAR Government, Open3Dhk (3d.map.gov.hk).`);
  }finally{await page.close();await server.close();}
  return 0;
}
