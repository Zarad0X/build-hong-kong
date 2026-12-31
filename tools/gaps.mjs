// Cracks a visitor sees the sky through: a wall corner that does not close, a wall that ends above the pavement.
//
//   npm run gaps -- <id> ...
//
// Somebody 1.6 m tall walks round the building in the open and looks at it from every few metres, and up at it from
// close by, where an overhanging storey meets the wall. In each picture
// (depth only, back faces culled as on the site) a crack is a strip under half a metre where nothing at all is drawn,
// between two pieces of solid wall or ground equally far away, at least a metre long. Railings, posts and leaves are
// too narrow to be such pieces. `npm run inspect` runs it too; the numbers are in the model's own metres.
import path from "node:path";
import {fileURLToPath} from "node:url";
import {openPage,serve} from "./browser.mjs";
import {atlasRoutes,loadRegistry,root} from "./registry.mjs";

export const gapRule={high:9,wide:.5,long:1,solid:.5,apart:1.5,every:6,most:70};

// Strips in one picture. depth: metres per pixel, Infinity where nothing is drawn; metre(z): size of a pixel at z.
// Works on columns as well when the picture is turned.
export function strips(depth,W,H,metre,rule){
  const open=[],done=[];
  for(let y=0;y<H;y++){
    const row=[];
    for(let x=1;x<W-1;x++){
      if(depth[y*W+x]<Infinity||depth[y*W+x-1]===Infinity)continue;
      let end=x;while(end<W&&depth[y*W+end]===Infinity)end++;
      if(end>=W)break;
      const l=depth[y*W+x-1],r=depth[y*W+end],m=metre(Math.min(l,r));
      const solid=(at,step)=>{let z=depth[y*W+at],run=0;for(let i=at;i>=0&&i<W;i+=step){const q=depth[y*W+i];if(!(Math.abs(q-z)<.04+z*.05))break;run+=metre(q);z=q;if(run>=rule.solid)return true;}return false;};
      if((end-x)*m<=rule.wide&&Math.abs(l-r)<rule.apart&&solid(x-1,-1)&&solid(end,1))row.push({x,end,z:Math.min(l,r),wide:(end-x)*m});
      x=end;
    }
    for(const s of open)s.on=false;
    for(const g of row){
      const s=open.find(s=>!s.on&&s.x<=g.end+1&&s.end>=g.x-1&&Math.abs(s.z-g.z)<.5);
      if(s){Object.assign(s,{x:g.x,end:g.end,z:g.z,on:true});s.rows++;s.long+=metre(g.z);s.wide=Math.max(s.wide,g.wide);}
      else open.push({...g,from:y,rows:1,long:metre(g.z),on:true});
    }
    for(let i=open.length;i--;)if(!open[i].on||y===H-1)done.push(...open.splice(i,1));
  }
  return done.filter(s=>s.rows>=4&&s.long>=rule.long).map(s=>({x:(s.x+s.end)/2,y:s.from+s.rows/2,z:s.z,wide:s.wide,long:s.long}));
}

export const gapScript=id=>`(async()=>{
  const T=window.THREE,rule=${JSON.stringify(gapRule)},strips=${strips};
  if(window.HK_OCCLUSION)window.HK_OCCLUSION.repaint=null;
  const model=window.buildHongKongLandmark(${JSON.stringify(id)});model.userData.setPreviewView?.("orbit");model.updateMatrixWorld(true);
  const kinds=new Map(),depthOf=side=>{if(!kinds.has(side))kinds.set(side,new T.ShaderMaterial({side,
    vertexShader:"varying float d;\\n#include <common>\\nvoid main(){\\n#include <begin_vertex>\\n#include <project_vertex>\\nd=-mvPosition.z;}",
    fragmentShader:"varying float d;void main(){float v=floor(clamp(d/400.,0.,1.)*65535.);gl_FragColor=vec4(floor(v/256.)/255.,mod(v,256.)/255.,1.,1.);}"}));return kinds.get(side);};
  const none=new T.MeshBasicMaterial({visible:false}),box=new T.Box3();
  // Glass closes a wall; leaves and other cut-out sheets do not.
  model.traverse(o=>{if(o.isLine||o.isPoints||o.isSprite)o.visible=false;if(!o.isMesh)return;const swap=m=>m.alphaTest>0||m.visible===false?none:depthOf(m.side);o.material=Array.isArray(o.material)?o.material.map(swap):swap(o.material);});
  model.traverseVisible(o=>{if(o.isMesh&&o.name!=="studio_only_road_extension")box.expandByObject(o);});
  const scene=new T.Scene();scene.add(model);
  const r=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});r.setClearColor(0,0);r.outputColorSpace=T.LinearSRGBColorSpace;const gl=r.getContext();
  const shoot=(camera,W,H)=>{r.setSize(W,H,false);r.render(scene,camera);const p=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,p);
    const out=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=((H-1-y)*W+x)*4;out[y*W+x]=p[i+2]?(p[i]*256+p[i+1])/65535*400:Infinity;}return out;};
  // The height of whatever lies uppermost, on a grid of about a metre: where one can stand, and where it rises.
  // Where the model has no pavement of its own one stands on the map's street: y 0, all round it.
  const stands=[];
  const pad=11,w=box.max.x-box.min.x+2*pad,d=box.max.z-box.min.z+2*pad,N=Math.min(480,Math.ceil(w)),M=Math.min(480,Math.ceil(d)),x0=box.min.x-pad,z0=box.min.z-pad;
  const top=new T.OrthographicCamera(-w/2,w/2,d/2,-d/2,0,399);top.position.set(x0+w/2,Math.min(box.max.y+1,box.min.y+398),z0+d/2);top.up.set(0,0,-1);top.lookAt(x0+w/2,box.min.y,z0+d/2);
  const plan=shoot(top,N,M),height=(i,j)=>i<0||j<0||i>=N||j>=M?NaN:plan[j*N+i]===Infinity?0:top.position.y-plan[j*N+i];
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){
    // The street is at y 0 or above; lower down is the sea.
    const y=height(i,j);if(!(y>-1&&y<Math.max(0,box.min.y)+6)||[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>Math.abs(height(i+a,j+b)-y)>.6))continue;
    let near=Infinity,at=null;
    for(let b=-10;b<=10;b++)for(let a=-10;a<=10;a++){const q=Math.hypot(a*w/N,b*d/M);if(q<near&&height(i+a,j+b)>y+4){near=q;at=[a*w/N,b*d/M];}}
    // Close to the wall one looks up, where an overhanging storey meets it.
    const up=near<4;if(near<1.5||near>9)continue;
    const x=x0+(i+.5)*w/N,z=z0+(j+.5)*d/M;
    if(stands.every(s=>s.up!==up||Math.hypot(s.x-x,s.z-z)>=rule.every))stands.push({x,z,y,up,turn:Math.atan2(at[0],at[1])});
  }
  const W=960,H=640,eye=new T.PerspectiveCamera(64,W/H,.2,390),tan=Math.tan(32*Math.PI/180),metre=z=>2*z*tan/H,found=[],step=Math.max(1,stands.length/rule.most);
  for(let k=0;k<stands.length;k+=step){
    const s=stands[Math.floor(k)];
    for(const aside of [-55,0,55]){
      const a=s.turn+aside*Math.PI/180;
      eye.position.set(s.x,s.y+1.6,s.z);eye.up.set(0,1,0);eye.lookAt(s.x+Math.sin(a)*10,s.y+(s.up?9.6:3.6),s.z+Math.cos(a)*10);eye.updateMatrixWorld();
      const pic=shoot(eye,W,H),turned=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)turned[x*H+y]=pic[y*W+x];
      for(const [level,list] of [[false,strips(pic,W,H,metre,rule)],[true,strips(turned,H,W,metre,rule).map(g=>({...g,x:g.y,y:g.x}))]])for(const g of list){
        if(g.z>45)continue;
        const p=new T.Vector3((g.x/W*2-1)*tan*W/H*g.z,(1-g.y/H*2)*tan*g.z,-g.z).applyMatrix4(eye.matrixWorld),one=v=>Math.round(v*10)/10;
        if(p.y>s.y+rule.high)continue;   // up there it is a balcony or a railing, and too far to notice
        const same=found.find(f=>f.level===level&&Math.hypot(f.at[0]-p.x,f.at[2]-p.z)<1.5);
        if(same){same.seen++;if(g.long>same.long)Object.assign(same,{long:one(g.long)});same.wide=Math.max(same.wide,g.wide);continue;}
        found.push({level,at:[one(p.x),one(p.y),one(p.z)],wide:g.wide,long:one(g.long),seen:1,look:{at:[one(s.x),one(s.y+1.6),one(s.z)],to:[one(p.x),one(p.y),one(p.z)],fov:40}});
      }
    }
  }
  r.dispose();
  return {stands:Math.min(stands.length,rule.most),found:found.sort((a,b)=>b.long*b.seen-a.long*a.seen)};
})()`;

export const gapWarnings=(id,{found,stands})=>stands===0?[`${id}: no place to stand near a wall, so cracks were not looked for. Look along the walls yourself.`]:found.slice(0,6).map((g,i)=>`${id}: ${i===5&&found.length>6?`(${found.length-6} more) `:""}one sees through a ${g.level?"level":"standing"} crack ${Math.max(1,Math.round(g.wide*100))} cm wide and ${g.long} m long at x ${g.at[0]}, y ${g.at[1]}, z ${g.at[2]}. Close it, or note why it is open. To see it, match --look {"gap":${JSON.stringify(g.look)}}`);

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const ids=process.argv.slice(2),places=await loadRegistry();
  if(!ids.length||ids.some(id=>!places.some(p=>p.id===id))){console.error("Usage: npm run gaps -- <id> ...   cracks in the walls, seen from standing height all round");process.exit(1);}
  const server=await serve(path.join(root,"src"),0,atlasRoutes),page=await openPage();
  try{
    for(const id of ids){
      const began=Date.now();
      await page.goto(`${server.url}?map=overview`);
      if(!await page.waitFor("window.HK_LOADER&&window.THREE",30000))throw new Error("The atlas page did not load its scripts.");
      await page.evaluate(`HK_LOADER.load(${JSON.stringify(id)},"close").then(()=>1)`);
      const r=await page.evaluate(gapScript(id)),lines=gapWarnings(id,r);
      console.log(lines.join("\n")||`${id}: no crack from ${r.stands} places`);console.log(`${id}: ${r.found.length} from ${r.stands} places in ${((Date.now()-began)/1000).toFixed(0)} s`);
    }
  }finally{await page.close();await server.close?.();}
}
