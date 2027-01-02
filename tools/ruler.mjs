// Lays the Lands Department's own 3D model beside a finished one and says where they differ, in metres:
// heights of roofs and terraces, and how far each long wall lies in front or behind.
//
//   npm run ruler -- <id> [--datum <mPD of the model's y 0>] [--faces]
//   npm run ruler -- --street <area> <x0,z0,x1,z1>     ordinary buildings of a street area, see tools/ruler-street.mjs
//
// --faces also draws every side and the roof square on, the official one with its photographs, to shots/<id>/faces/.
//
// Open data, free to use under the terms on https://3d.map.gov.hk/mapviewer/app/download-api. Read and accept them there,
// fill in any sheet with format GLTF, and keep the link the page then shows in shots/ruler/link.txt. One link serves every
// sheet; it stays on this computer. A sheet is up to 2 GB, so only the pieces that stand under the landmark are read out of it,
// without their pictures: under 1 MB as a rule. They stay in shots/ too: a ruler, never part of the site or the repository.
import {mkdir,readFile,writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {inflateRawSync} from "node:zlib";
import {root} from "./registry.mjs";

// WGS84 to the Hong Kong 1980 Grid: the seven published parameters, then a transverse Mercator on the International ellipsoid.
export function grid([lng,lat]){
  const rad=Math.PI/180,e2=f=>2*f-f*f,p=lat*rad,l=lng*rad,w=e2(1/298.257223563),n=6378137/Math.sqrt(1-w*Math.sin(p)**2);
  const moved=[n*Math.cos(p)*Math.cos(l)+162.619,n*Math.cos(p)*Math.sin(l)+276.959,n*(1-w)*Math.sin(p)+161.764].map(v=>v/(1-1.094246e-6));
  const [rx,ry,rz]=[.067753,-2.243649,-1.158827].map(v=>v/3600*rad),[X,Y,Z]=moved,x=X+rz*Y-ry*Z,y=-rz*X+Y+rx*Z,z=ry*X-rx*Y+Z;
  const a=6378388,k=e2(1/297),r=Math.hypot(x,y),l1=Math.atan2(y,x);let q=Math.atan2(z,r*(1-k));
  for(let i=0;i<6;i++)q=Math.atan2(z+k*a/Math.sqrt(1-k*Math.sin(q)**2)*Math.sin(q),r);
  const p0=(22+18/60+43.68/3600)*rad,l0=(114+10/60+42.8/3600)*rad,arc=p=>a*((1-k/4-3*k*k/64)*p-3/8*(k+k*k/4)*Math.sin(2*p)+15/256*k*k*Math.sin(4*p));
  const c=Math.cos(q),t=Math.tan(q)**2,C=k/(1-k)*c*c,A=(l1-l0)*c,N=a/Math.sqrt(1-k*Math.sin(q)**2);
  return [836694.05+N*(A+(1-t+C)*A**3/6),819069.8+arc(q)-arc(p0)+N*Math.tan(q)*(A*A/2+(5-t+9*C)*A**4/24)];
}
// The 1:1000 sheet, 750 by 600 metres, a point of the grid lies on, such as 11-SW-4B.
export function sheet([e,n]){
  const x=e-800000,y=848000-n,[X,Y]=[x%15000,y%12000],[u,v]=[X%7500,Y%6000];
  return `${Math.floor(y/12000)*4+Math.floor(x/15000)+1}-${Y<6000?"N":"S"}${X<7500?"W":"E"}-${Math.floor(v/1200)*5+Math.floor(u/1500)+1}${"ABCD"[(v%1200<600?0:2)+(u%1500<750?0:1)]}`;
}

// A zip read by byte ranges. `get(from,to)` gives the bytes, `to` included.
export async function openZip(size,get){
  const tail=await get(Math.max(0,size-65557),size-1);let at=tail.length-22;while(at>=0&&tail.readUInt32LE(at)!==0x06054b50)at--;
  if(at<0)throw new Error("not a zip file");
  const from=tail.readUInt32LE(at+16),long=tail.readUInt32LE(at+12);if(from===0xffffffff)throw new Error("a zip64 file: not supported");
  const list=await get(from,from+long-1),files=new Map();
  for(let i=0;i+46<=list.length&&list.readUInt32LE(i)===0x02014b50;){
    const [n,x,c]=[28,30,32].map(k=>list.readUInt16LE(i+k)),name=list.toString("utf8",i+46,i+46+n);
    files.set(name,{method:list.readUInt16LE(i+10),packed:list.readUInt32LE(i+20),at:list.readUInt32LE(i+42)});i+=46+n+x+c;
  }
  return {names:[...files.keys()],async read(name){const f=files.get(name),raw=await get(f.at,f.at+30+name.length+256+f.packed),start=30+raw.readUInt16LE(26)+raw.readUInt16LE(28),body=raw.subarray(start,start+f.packed);return f.method===8?inflateRawSync(body):body;}};
}

// Triangles of a glTF of the department, nine numbers each: east, height above the principal datum, north.
export function gltfTriangles(g,bin){
  const out=[],sizes={5121:1,5123:2,5125:4};
  const take=(i,width)=>{const a=g.accessors[i],v=g.bufferViews[a.bufferView];return {n:a.count,type:a.componentType,at:(v.byteOffset??0)+(a.byteOffset??0),step:v.byteStride??width};};
  const walk=(k,above)=>{const node=g.nodes[k],m=node.matrix?times(above,node.matrix):above;
    if(node.mesh!==undefined)for(const p of g.meshes[node.mesh].primitives){
      const v=take(p.attributes.POSITION,12),ix=p.indices===undefined?null:take(p.indices,sizes[g.accessors[p.indices].componentType]);
      for(let i=0;i<(ix?ix.n:v.n);i++){const at=ix?ix.at+i*ix.step:0,q=v.at+(ix?ix.type===5125?bin.readUInt32LE(at):ix.type===5123?bin.readUInt16LE(at):bin[at]:i)*v.step,[x,y,z]=[0,4,8].map(d=>bin.readFloatLE(q+d));
        out.push(m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],-(m[2]*x+m[6]*y+m[10]*z+m[14]));}
    }
    for(const c of node.children??[])walk(c,m);};
  const one=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];for(const k of g.scenes[g.scene??0].nodes)walk(k,one);
  return out;
}
const times=(a,b)=>Array.from({length:16},(_,i)=>{const r=i%4,c=i-r;let s=0;for(let k=0;k<4;k++)s+=a[r+k*4]*b[c+k];return s;});

// Uppermost height on a grid of cells; NaN where there is nothing. Triangles are x, height, y.
export function heights(tris,{half,cell}){
  const n=Math.ceil(2*half/cell),h=new Float32Array(n*n).fill(NaN);
  for(let i=0;i<tris.length;i+=9){
    const p=[0,3,6].map(k=>[(tris[i+k]+half)/cell-.5,(tris[i+k+2]+half)/cell-.5,tris[i+k+1]]),[a,b,c]=p,d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    if(Math.abs(d)<1e-9)continue;
    const lo=k=>Math.max(0,Math.ceil(Math.min(a[k],b[k],c[k]))),hi=k=>Math.min(n-1,Math.floor(Math.max(a[k],b[k],c[k])));
    for(let y=lo(1);y<=hi(1);y++)for(let x=lo(0);x<=hi(0);x++){
      const u=((x-a[0])*(c[1]-a[1])-(y-a[1])*(c[0]-a[0]))/d,v=((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))/d;
      if(u<-1e-6||v<-1e-6||u+v>1+1e-6)continue;const z=a[2]+u*(b[2]-a[2])+v*(c[2]-a[2]),q=y*n+x;if(!(h[q]>=z))h[q]=z;
    }
  }
  return {n,h,half,cell};
}
const middle=a=>{const s=[...a].sort((p,q)=>p-q);return s[s.length>>1];};

// Flat parts of the official roof, 15 m² or more, and what the model has there. The official pieces are cut at every step
// of 0.3 m, so a part is one level.
export function levels(official,ours,{datum,least=15}){
  const {n,h,half,cell}=official,seen=new Uint8Array(n*n),out=[];
  for(let q=0;q<n*n;q++){if(seen[q]||Number.isNaN(h[q]))continue;const part=[q];seen[q]=1;
    for(let i=0;i<part.length;i++){const k=part[i],x=k%n;for(const m of [x?k-1:-1,x<n-1?k+1:-1,k-n,k+n])if(m>=0&&m<n*n&&!seen[m]&&Math.abs(h[m]-h[k])<.3){seen[m]=1;part.push(m);}}
    const area=part.length*cell*cell;if(area<least)continue;
    const both=part.filter(k=>!Number.isNaN(ours.h[k])),x=middle(part.map(k=>k%n))*cell-half,z=half-middle(part.map(k=>Math.floor(k/n)))*cell;
    out.push({area,x,z,official:middle(part.map(k=>h[k]))-datum,ours:both.length>part.length/2?middle(both.map(k=>ours.h[k])):NaN});
  }
  return out.sort((a,b)=>b.area-a.area);
}
// The y 0 at which most of the roof agrees: the fullest half metre of the differences.
export function agree(official,ours){
  const d=[];official.h.forEach((v,i)=>{const o=ours.h[i];if(o>2.5&&!Number.isNaN(v))d.push(v-o);});d.sort((a,b)=>a-b);
  let best=[0,0];for(let i=0,j=0;i<d.length;i++){while(d[i]-d[j]>.5)j++;if(i-j>best[1]-best[0])best=[j,i];}
  return d.length?d[(best[0]+best[1])>>1]:NaN;
}

// Upright faces: direction outward, distance from the middle, stretch along the wall and in height, area.
function faces(tris,both){
  const out=[];
  for(let i=0;i<tris.length;i+=9){
    const [ax,ay,az,bx,by,bz,cx,cy,cz]=tris.slice(i,i+9),u=[bx-ax,by-ay,bz-az],v=[cx-ax,cy-ay,cz-az];
    let nx=u[1]*v[2]-u[2]*v[1],ny=u[2]*v[0]-u[0]*v[2],nz=u[0]*v[1]-u[1]*v[0];const l=Math.hypot(nx,ny,nz);if(l<.02||Math.abs(ny)>l*.05)continue;
    // Both kinds are given as x east, y up, z north, which turns the hand of the triangle.
    const s=Math.hypot(nx,nz);nx/=-s;nz/=-s;const along=p=>-p[0]*nz+p[2]*nx,P=[[ax,ay,az],[bx,by,bz],[cx,cy,cz]],t=P.map(along),y=P.map(p=>p[1]);
    for(const k of both?[1,-1]:[1])out.push({nx:nx*k,nz:nz*k,d:(ax*nx+az*nz)*k,t0:Math.min(...t.map(w=>w*k)),t1:Math.max(...t.map(w=>w*k)),y0:Math.min(...y),y1:Math.max(...y),area:l/2,c:P[0].map((_,j)=>(P[0][j]+P[1][j]+P[2][j])/3)});
  }
  return out;
}
// Whether the outer side of a piece of wall lies inside the solids themselves: going out from it, more walls are left behind than
// are entered. The record has walls inside its towers, towers that run down through a podium, and bodies that share a wall.
function buried(tris,f){
  const o=[f.c[0]-.003,f.c[1]+.002,f.c[2]+.004];let n=0;
  for(let i=0;i<tris.length;i+=9){
    if(tris[i+1]>o[1]&&tris[i+4]>o[1]&&tris[i+7]>o[1]||tris[i+1]<o[1]&&tris[i+4]<o[1]&&tris[i+7]<o[1])continue;
    // The triangle as the level ray along the wall's normal sees it: across, height, distance.
    const q=[0,3,6].map(k=>[-(tris[i+k]-o[0])*f.nz+(tris[i+k+2]-o[2])*f.nx,tris[i+k+1]-o[1],(tris[i+k]-o[0])*f.nx+(tris[i+k+2]-o[2])*f.nz]);
    const e=q.map((a,k)=>{const b=q[(k+1)%3],c=q[(k+2)%3];return b[0]*c[1]-c[0]*b[1];}),sum=e[0]+e[1]+e[2];
    if(Math.abs(sum)>1e-9&&e.every(v=>v*sum>=0)&&(e[0]*q[0][2]+e[1]*q[1][2]+e[2]*q[2][2])/sum>.05)n+=Math.sign(sum);
  }
  return n>0;
}
// Long official walls, and the plane within 3 m of each on which most of the model's wall there lies.
export function walls(official,ours,{datum,least=60,reach=3}){
  const A=faces(official),B=faces(ours,true),planes=[];
  for(const f of A.sort((a,b)=>b.area-a.area)){const p=planes.find(p=>p.nx*f.nx+p.nz*f.nz>.9994&&Math.abs(p.d-f.d)<.25);
    if(p){p.area+=f.area;p.parts.push(f);}else planes.push({...f,parts:[f]});}
  const open=planes.filter(p=>p.area>=least).flatMap(p=>{const parts=p.parts.filter(f=>!buried(official,f)),area=parts.reduce((a,f)=>a+f.area,0);return area>=least?[{...p,parts,area}]:[];});
  return open.map(p=>{
    const q={area:p.area,facing:(Math.atan2(p.nx,p.nz)*180/Math.PI+360)%360,t0:Math.min(...p.parts.map(f=>f.t0)),t1:Math.max(...p.parts.map(f=>f.t1)),y0:Math.min(...p.parts.map(f=>f.y0))-datum,y1:Math.max(...p.parts.map(f=>f.y1))-datum};
    const near=B.filter(f=>f.nx*p.nx+f.nz*p.nz>.998&&Math.abs(f.d-p.d)<reach&&f.t1>q.t0+.3&&f.t0<q.t1-.3&&f.y1>q.y0+.3&&f.y0<q.y1-.3).map(f=>[f.d-p.d,f.area*Math.max(0,Math.min(f.t1,q.t1)-Math.max(f.t0,q.t0))/Math.max(.01,f.t1-f.t0)*Math.max(0,Math.min(f.y1,q.y1)-Math.max(f.y0,q.y0))/Math.max(.01,f.y1-f.y0)]).sort((a,b)=>a[0]-b[0]);
    let best=null,all=0,run=0;for(const [,s] of near)all+=s;for(let i=0,j=0;i<near.length;i++){run+=near[i][1];while(near[i][0]-near[j][0]>.3)run-=near[j++][1];if(!best||run>best.s)best={s:run,off:near[(i+j)>>1][0]};}
    const [x,z]=[p.nx*p.d-p.nz*(q.t0+q.t1)/2,p.nz*p.d+p.nx*(q.t0+q.t1)/2];
    return {...q,x,z:-z,off:best&&best.s>p.area*.15?best.off:NaN,share:best?best.s/Math.max(all,.01):0};
  }).sort((a,b)=>b.area-a.area);
}

// Where the official walls end below, on each of the four sides: the ground there, counted from the same y 0.
export function feet(list){
  const side=[0,1,2,3].map(k=>list.filter(w=>Math.round(w.facing/90)%4===k&&w.y0<8).map(w=>w.y0)).filter(a=>a.length).map(a=>Math.min(...a));
  return {low:Math.min(...side),high:Math.max(...side)};
}

async function ours(id){
  const {atlasContext}=await import("./sandbox.mjs"),ctx=await atlasContext();await ctx.HK_LOADER.load(id,"close");
  const T=ctx.THREE,model=ctx.buildHongKongLandmark(id),out=[],v=new T.Vector3(),m=new T.Matrix4(),one=new T.Matrix4();model.updateMatrixWorld(true);
  model.traverseVisible(o=>{const p=o.isMesh&&o.geometry.attributes.position,mats=[o.material].flat();if(!p||o.name==="studio_only_road_extension"||mats.every(w=>w.alphaTest>0||w.visible===false))return;
    const ix=o.geometry.index,n=ix?ix.count:p.count,from=o.geometry.drawRange.start,to=Math.min(n,from+o.geometry.drawRange.count);
    for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){if(o.isInstancedMesh){o.getMatrixAt(k,one);m.multiplyMatrices(o.matrixWorld,one);}else m.copy(o.matrixWorld);
      for(let i=from;i+2<to;i+=3)for(let j=0;j<3;j++){v.fromBufferAttribute(p,ix?ix.getX(i+j):i+j).applyMatrix4(m);out.push(v.x,v.y,-v.z);}}});
  return out;
}

// In the model's own metres: +X of a model with heading h lies h degrees clockwise of east.
export const turned=(e,n,heading)=>{const h=heading*Math.PI/180;return [e*Math.cos(h)-n*Math.sin(h),e*Math.sin(h)+n*Math.cos(h)];};

export async function piecesNear(middle,heading,reach,note){
  const dir=path.join(root,"shots","ruler"),file=path.join(dir,"link.txt");let link;
  try{link=(await readFile(file,"utf8")).trim();}catch{throw new Error(`No link yet. Read the terms on https://3d.map.gov.hk/mapviewer/app/download-api, fill in the sheet ${sheet(middle)} with format GLTF, and keep the link the page shows in shots/ruler/link.txt.`);}
  if(!/^https:\/\/[a-z0-9]+\.map\.gov\.hk\/api\/3d-zip\/[A-Z0-9]+\/[0-9A-Z-]+\.zip\?/.test(link))throw new Error("shots/ruler/link.txt does not hold a link of the official download page.");
  const names=new Set([[0,0],[-1,-1],[-1,1],[1,-1],[1,1]].map(([x,y])=>sheet([middle[0]+x*reach,middle[1]+y*reach]))),out=[];
  for(const name of names){
    const folder=path.join(dir,name),keep=async(as,make)=>{const f=path.join(folder,path.basename(as));try{return await readFile(f);}catch{const b=await make();await mkdir(folder,{recursive:true});await writeFile(f,b);return b;}};
    const url=link.replace(/3d-zip\/[A-Z0-9]+\/[0-9A-Z-]+\.zip/,`3d-zip/GLTF/${name}.zip`),ask=async(headers,method="GET")=>{
      // The server is often busy for some seconds (502 to 504) or drops the line; then it is asked again, a little later each time.
      let r,lost;for(const wait of [0,3,8,20]){
        if(wait)await new Promise(d=>setTimeout(d,wait*1000));
        // A part is read here too, since the line can also drop halfway. Never a whole file: that is hundreds of megabytes.
        [r,lost]=await fetch(url,{method,headers:{"user-agent":"build-hong-kong-tools",...headers},signal:AbortSignal.timeout(120000)}).then(async r=>[{ok:r.ok,status:r.status,headers:r.headers,part:r.status===206?Buffer.from(await r.arrayBuffer()):null}]).catch(e=>[null,e]);
        if(r&&![502,503,504].includes(r.status))break;
      }
      if(!r)throw new Error(`Sheet ${name}: no connection to the server (${lost.cause?.code??lost.message}).`);
      if(!r.ok)throw new Error(`Sheet ${name}: the server answered ${r.status}.`);
      return r;};
    let zip;const open=async()=>zip??=await openZip(+(await ask({},"HEAD")).headers.get("content-length"),async(a,b)=>{const r=await ask({range:`bytes=${a}-${b}`});if(r.status!==206)throw new Error(`Sheet ${name}: the server sent the whole file instead of a part, so it was refused.`);const d=r.part;note.bytes+=d.length;return d;});
    const list=JSON.parse(await keep("list.json",async()=>Buffer.from(JSON.stringify((await open()).names.filter(n=>/\.(gltf|bin)$/.test(n))))));
    const near=list.filter(g=>{const at=/^BUILDING/.test(g)&&g.endsWith(".gltf")&&path.basename(g).match(/^[A-Z]+(\d{5})(\d{5})/);return at&&Math.hypot(800000+ +at[1]-middle[0],800000+ +at[2]-middle[1])<=reach;});
    const missing=near.length&&(await Promise.all(near.map(g=>readFile(path.join(folder,path.basename(g).replace(/gltf$/,"bin"))).then(()=>false,()=>true)))).some(Boolean);if(missing)await open();
    const read=n=>keep(n,()=>zip.read(n)),one=async g=>{const [json,bin]=await Promise.all([read(g),read(g.replace(/gltf$/,"bin"))]),tris=gltfTriangles(JSON.parse(json),bin);
      for(let i=0;i<tris.length;i+=3)[tris[i],tris[i+2]]=turned(tris[i]-middle[0],tris[i+2]-middle[1],heading);
      return {name:path.basename(g,".gltf"),sheet:name,tris,images:(JSON.parse(json).images??[]).map(i=>i.uri),async file(f){return keep(f,async()=>(await open()).read(path.posix.join(path.posix.dirname(g),f)));}};};
    for(let i=0;i<near.length;i+=4)out.push(...await Promise.all(near.slice(i,i+4).map(one)));
  }
  return out;
}

async function main(args){
  if(args[0]==="--street")return (await import("./ruler-street.mjs")).main(args.slice(1));
  const f=args.indexOf("--faces"),drawn=f>=0&&args.splice(f,1).length>0,at=args.indexOf("--datum"),given=at<0?NaN:+args.splice(at,2)[1],[id]=args;
  if(!id||(at>=0&&Number.isNaN(given))){console.log("npm run ruler -- <id> [--datum <mPD of the model's y 0>] [--faces]\nCompares a landmark with the Lands Department's 3D model. See tools/ruler.mjs for the link it needs.");return id?1:0;}
  const place=JSON.parse(await readFile(path.join(root,"src","landmarks",id,"landmark.json"),"utf8")),middle_=grid(place.coordinates),note={bytes:0};
  const mine=await ours(id);let half=20;for(let i=0;i<mine.length;i+=3)if(mine[i+1]>3)half=Math.max(half,Math.abs(mine[i]),Math.abs(mine[i+2]));half=Math.min(260,Math.ceil(half)+6);
  const frame={half,cell:half>120?1:.5},M=heights(mine,frame),pieces=[],begun=M.h.some(v=>v>2.5);
  // Before anything is built, the pieces that stand on the point itself, or nearest to it if it lies in a court.
  const near=(await piecesNear(middle_,place.heading,half+30,note)).map(p=>({p,h:heights(p.tris,frame)}));
  if(!begun)for(const reach of [4,10,20]){
    for(let q=0;q<M.n*M.n;q++)if(Math.hypot(q%M.n-M.n/2,Math.floor(q/M.n)-M.n/2)*frame.cell<reach)M.h[q]=3;
    if(near.some(({h})=>h.h.some((v,i)=>!Number.isNaN(v)&&M.h[i]>2.5)))break;
  }
  for(const {p,h} of near){let all=0,on=0;h.h.forEach((v,i)=>{if(!Number.isNaN(v)){all++;if(M.h[i]>2.5)on++;}});if(all*frame.cell**2>10&&(begun?on/all>.5:on>0))pieces.push(p);}
  if(!pieces.length){console.log("The official model has no building under this landmark.");return 1;}
  const theirs=pieces.flatMap(p=>p.tris),O=heights(theirs,frame),datum=at>=0?given:begun?agree(O,M):Math.min(...theirs.filter((_,i)=>i%3===1)),m=(v,k=1)=>Number.isNaN(v)?"nothing":v.toFixed(k),plus=v=>(v>=0?"+":"")+v.toFixed(1);
  console.log(`${id}: ${pieces.length} official pieces (${pieces.map(p=>p.name).join(", ")}), ${(note.bytes/1e6).toFixed(1)} MB read.`);
  console.log(`y 0 taken as ${datum.toFixed(1)} mPD${at<0?`, ${begun?"where most of the roof agrees":"the foot of the official walls"}; give --datum if a record says otherwise`:""}.\n\nRoofs and terraces   area m²   at x, z        official   model   difference`);
  for(const l of levels(O,M,{datum}).slice(0,14))console.log(`                     ${l.area.toFixed(0).padStart(7)}   ${`${l.x.toFixed(0)}, ${l.z.toFixed(0)}`.padEnd(12)} ${m(l.official).padStart(8)} ${m(l.ours).padStart(8)}   ${Number.isNaN(l.ours)?"":plus(l.ours-l.official)}${Math.abs(l.ours-l.official)>.5?"  <":""}`);
  const W=walls(theirs,mine,{datum}),foot=feet(W);
  console.log(`\nThe official walls go down to ${foot.low.toFixed(1)}${foot.high-foot.low>.3?` on one side and ${foot.high.toFixed(1)} on another`:""}; the model's pavement is at 0.${Math.min(Math.abs(foot.low),Math.abs(foot.high))>1&&foot.low*foot.high>0?"  < No side meets the pavement: the y 0 taken, or the model's height as a whole, is wrong. Compare heights again with --datum.":""}`);
  console.log(`\nWalls   area m²   facing   at x, z        heights        model lies`);
  for(const w of W.slice(0,16))console.log(`        ${w.area.toFixed(0).padStart(7)}   ${((w.facing+place.heading+360)%360).toFixed(0).padStart(4)}°   ${`${w.x.toFixed(0)}, ${w.z.toFixed(0)}`.padEnd(12)} ${`${w.y0.toFixed(1)} to ${w.y1.toFixed(1)}`.padEnd(14)} ${Number.isNaN(w.off)?"no wall within 3 m  <":`${Math.abs(w.off).toFixed(1)} m ${w.off>=0?"further out":"further in"}${Math.abs(w.off)>.5?"  <":""}`}`);
  if(drawn){
    const {drawFaces}=await import("./ruler-faces.mjs"),of=new Map(pieces.flatMap(p=>[p.name+".gltf",p.name+".bin",...p.images].map(f=>[f,p])));for(const [f,p] of of)await p.file(f);
    console.log(`\nSquare on, at one scale: ${(await drawFaces({id,heading:place.heading,at:middle_,datum,pieces:pieces.map(p=>p.name),files:[...of.keys()],file:f=>of.get(f).file(f)})).join(", ")}. The photographs in them carry no date, and low down and in courts they are smeared.`);
  }
  console.log("\n< more than half a metre. The official model has its own errors and no small relief: look at a photograph before changing anything.\nSource: Lands Department, HKSAR Government, Open3Dhk (3d.map.gov.hk).");
  return 0;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1]))main(process.argv.slice(2)).then(c=>process.exit(c),e=>{console.error(e.message);process.exit(1);});
