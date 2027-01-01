// Looks at raised footways as they are drawn, among the buildings, landmarks and street furniture as they are drawn:
//   node tools/walk-ends.mjs <id> ...
//
// Each end of a bridge must meet another floor over its whole width, have a doorway with a wall around it, or have a
// stair or a lift beside it; and nothing may stand in the 2.5 m above a deck. `npm run walkways` asks this before it
// writes. Lines of a plan touch at corners where floors do not, so this is measured on the faces, not on the lines.
import {readFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {loadRegistry,root} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";

const headroom=2.5,CELL=3;
// Faces put on a grid in plan; `hits(p,q)` lists what the straight line from p to q goes through.
export function faces(){
  const cells=new Map(),key=(x,z)=>x*65536+z;
  const add=(a,b,c,name)=>{const t={a,b,c,name};for(let x=Math.floor(Math.min(a[0],b[0],c[0])/CELL);x<=Math.floor(Math.max(a[0],b[0],c[0])/CELL);x++)for(let z=Math.floor(Math.min(a[2],b[2],c[2])/CELL);z<=Math.floor(Math.max(a[2],b[2],c[2])/CELL);z++){const k=key(x,z);cells.has(k)?cells.get(k).push(t):cells.set(k,[t]);}};
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const hits=(p,q)=>{const d=sub(q,p),out=[],seen=new Set();
    for(let x=Math.floor(Math.min(p[0],q[0])/CELL);x<=Math.floor(Math.max(p[0],q[0])/CELL);x++)for(let z=Math.floor(Math.min(p[2],q[2])/CELL);z<=Math.floor(Math.max(p[2],q[2])/CELL);z++)for(const t of cells.get(key(x,z))??[]){
      if(seen.has(t))continue;seen.add(t);const e=sub(t.b,t.a),f=sub(t.c,t.a),h=cross(d,f),k=dot(e,h);if(Math.abs(k)<1e-9)continue;
      const s=sub(p,t.a),u=dot(s,h)/k;if(u<0||u>1)continue;const r=cross(s,e),v=dot(d,r)/k;if(v<0||u+v>1)continue;const w=dot(f,r)/k;if(w>=0&&w<=1)out.push({...t,at:w});}
    return out.sort((a,b)=>a.at-b.at);};
  return {add,hits};
}
// The faces of a model between two heights, in the plan boxes of `near`.
export function pour(T,object,into,name,near,low,high){
  const m=new T.Matrix4(),one=new T.Matrix4(),p=[0,1,2].map(()=>new T.Vector3());object.updateMatrixWorld(true);
  object.traverse(o=>{if(!o.isMesh||/veil|leaf|leaves|water|sea/i.test(o.name))return;const at=o.geometry.attributes.position,ix=o.geometry.index,n=ix?ix.count:at.count;
    for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){m.copy(o.matrixWorld);if(o.isInstancedMesh){o.getMatrixAt(k,one);m.multiply(one);}
      for(let i=0;i+2<n;i+=3){for(let j=0;j<3;j++)p[j].fromBufferAttribute(at,ix?ix.getX(i+j):i+j).applyMatrix4(m);
        const ys=p.map(v=>v.y);if(Math.max(...ys)<low||Math.min(...ys)>high)continue;const xs=p.map(v=>v.x),zs=p.map(v=>v.z),box=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)];
        if(near.some(([a,b,c,d])=>box[0]<c&&box[2]>a&&box[1]<d&&box[3]>b))into.add(...p.map(v=>v.toArray()),name);}}});
}
const length=line=>line.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-line[i][0],p[2]-line[i][2]),0);
function along(line,s){for(let i=1;i<line.length;i++){const [a,b]=[line[i-1],line[i]],l=Math.hypot(b[0]-a[0],b[2]-a[2]);if(s<=l||i===line.length-1){const t=l?s/l:0;return {at:[0,1,2].map(k=>a[k]+(b[k]-a[k])*t),way:[(b[0]-a[0])/l,(b[2]-a[2])/l]};}s-=l;}}

// What an area's bridges stand among. `walks` are the bridges as drawn, `solids` all else.
export async function around(ctx,place){
  const T=ctx.THREE,id=place.id,{bridges}=ctx.HK_WALKWAYS[id],walks=faces(),solids=faces(),near=bridges.map(({line,half})=>{const g=half+6;return [Math.min(...line.map(p=>p[0]))-g,Math.min(...line.map(p=>p[2]))-g,Math.max(...line.map(p=>p[0]))+g,Math.max(...line.map(p=>p[2]))+g];});
  const ys=bridges.flatMap(b=>b.line.map(p=>p[1])),low=Math.min(...ys)-1,high=Math.max(...ys)+headroom+1;
  pour(T,ctx.buildWalkways(id,{box:place.box}),walks,"walkway",near,low,high);
  if(ctx.HK_BLOCK_DATA?.[id])pour(T,ctx.buildStreetBlocks(id),solids,"building",near,low,high);
  pour(T,ctx.buildStreetGround(id,{box:place.box}),solids,"street",near,low,high);
  const [x,z]=place.coordinates,K=111195*Math.cos(z*Math.PI/180);
  for(const one of await loadRegistry()){
    const X=(one.coordinates[0]-x)*K,Z=(z-one.coordinates[1])*111195;if(!near.some(([a,b,c,d])=>X>a-250&&X<c+250&&Z>b-250&&Z<d+250))continue;
    await ctx.HK_LOADER.load(one.id,"close");const model=ctx.buildHongKongLandmark(one.id,"mapExterior");model.position.set(X,0,Z);model.rotation.y=-(one.heading??0)*Math.PI/180;pour(T,model,solids,one.id,near,low,high);
  }
  return {walks,solids,known:new Set((await loadRegistry()).map(p=>p.id))};
}

// `spec` is the list the bridges were made from: its `doors`, `through` and `shut` say what an end is meant to be.
// `table.kept` lists bridges that a landmark draws: [{name, half, line}]. Their ends are its own, but the room over them is the area's.
export function badEnds({bridges,stairs,landings,lifts},table,{walks,solids,known}){
  const out=[],told=new Map(),spec=table.bridges;
  [...bridges,...(table.kept??[]).map(b=>({...b,kept:true}))].forEach((b,n)=>{
    const L=length(b.line),own=spec[n]??{},across=Array.from({length:7},(_,i)=>(i/6*2-1)*(b.half-.35));
    for(const end of b.kept?[]:[0,1]){
      const {at,way}=along(b.line,end?L:0),k=end?1:-1,P=(d,u,h)=>[at[0]+way[0]*d*k-way[1]*u,at[1]+h,at[2]+way[1]*d*k+way[0]*u],where=`${b.name}: its ${end?"end":"start"} at ${at[0].toFixed(1)}, ${at[2].toFixed(1)}`;
      // `awaits` names the landmark an end will reach once that one is on the map; until then there is nothing to measure.
      if(own.shut?.includes(end)||own.awaits?.[end]&&!known.has(own.awaits[end]))continue;
      const floor=(d,u)=>[walks,solids].some(w=>w.hits(P(d,u,.3),P(d,u,-.3-.45*d)).length),wall=(u,h,far)=>solids.hits(P(-.3,u,h),P(far,u,h))[0];
      // With `doors` as well, that landmark draws the door: a wall must stand before the whole width given (the joint between two leaves is no gap).
      const theirs=own.awaits?.[end]&&own.doors?.find(d=>d[0]===end);
      if(theirs){const bare=[-1,-.5,0,.5,1].filter(k=>![0,-.12,.12].some(e=>wall(k*(theirs[1]-.12)+e,1.4,1.6)));if(bare.length)out.push(`${where} has a door ${2*theirs[1]} m wide, but ${own.awaits[end]} has no wall within 1.6 m over ${bare.length}/5 of it`);continue;}
      const door=b.doors?.some(d=>d[0]===end)||own.through?.includes(end);
      if(door){if(!wall(0,1.4,1.6)&&!wall(0,2.9,1.6))out.push(`${where} has a door but no wall within 1.6 m`);continue;}
      // A hole may be closed by a railing, as long as a stair, a lift or the rest of the width leads on. Steps down count as a floor.
      const miss=across.filter(u=>!floor(.25,u)||!floor(.7,u)),open=miss.filter(u=>!walks.hits(P(-.35,u,.5),P(.35,u,.5)).length);
      const beside=[...landings.flatMap(l=>l.ring.map(([x,z])=>[x,l.y,z])),...lifts.map(l=>[l.from[0],l.at[1],l.from[1]]),...stairs.map(s=>s.top)].some(([x,y,z])=>Math.abs(y-at[1])<.5&&Math.hypot(x-at[0],z-at[2])<b.half+3);
      if(miss.length===7&&!beside)out.push(`${where} leads to no floor, door or stair`);
      else if(open.length>1&&!(beside&&miss.length===7))out.push(`${where} meets the next floor over only ${7-open.length}/7 of its width; the hole is on the ${open[0]<0?"left":"right"} seen along the line`);
      else if(!miss.length){const shut=across.slice(1,-1).filter(u=>[.6,1.4].some(h=>wall(u,h,.9)));if(shut.length>2)out.push(`${where} runs into a closed ${wall(shut[0],1.4,.9)?.name??"face"}; give it \`doors\``);}
    }
    const end=s=>Math.min(s,L-s);
    for(let s=.8;s<L-.8;s+=.5){
      const {at,way}=along(b.line,s),P=(u,h,d=0)=>[at[0]-way[1]*u+way[0]*d,at[1]+h,at[2]+way[0]*u+way[1]*d];
      for(const u of across){const hit=solids.hits(P(u,.25),P(u,headroom))[0]??[.5,1.4,2.3].map(h=>solids.hits(P(u,h),P(u,h,.5))[0]).find(Boolean);if(!hit)continue;
        const key=b.name+hit.name,more=told.get(key);if(more!==undefined){told.set(key,more+1);break;}told.set(key,0);const h=solids.hits(P(u,.25),P(u,headroom))[0];
        out.push(`${b.name}: a ${hit.name} stands over its deck${h?` ${(.25+h.at*(headroom-.25)).toFixed(1)} m up`:""} at ${P(u,0)[0].toFixed(1)}, ${P(u,0)[2].toFixed(1)}, ${end(s).toFixed(0)} m from an end`);break;}
    }
  });
  return out;
}

// `walk` and `table`: a list that is not written yet.
export async function walkEnds(id,walk,table){
  const ctx=await atlasContext(),place=ctx.HK_STREETS.find(s=>s.id===id);await ctx.HK_LOADER.loadProps?.(place.props??[],"close");await ctx.HK_LOADER.files([...place.scripts,...place.planting??[]]);
  table??=JSON.parse(await readFile(path.join(root,`studio/districts/${id}-walkways.json`),"utf8"));
  if(walk)ctx.HK_WALKWAYS[id]=walk;
  return badEnds(ctx.HK_WALKWAYS[id],table,await around(ctx,place));
}
if(process.argv[1]===fileURLToPath(import.meta.url))for(const id of process.argv.slice(2)){const bad=await walkEnds(id);console.log(`${id}: ${bad.length||"none"}`);for(const line of bad)console.log("  "+line);}
