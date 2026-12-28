// Turns OpenStreetMap outlines and a table of facts into the ordinary buildings of one street
// surface (src/districts/ground/<id>-blocks.js), leaving out whatever a landmark already covers.
//   npm run blocks -- <id> <overpass.json> <facts.json> [trees.json]
//   overpass.json  an Overpass answer with geometry (`out geom`) for ways and relations with `building`
//   facts.json     {"<w|r><osm id>": {kind, wall, glass, roof, by, parts: [{h, base, floors, ring?}]}}, in metres
//                  above the street; a part without its own ring has the outline of the building, and may
//                  have its own kind, wall and glass. `words` of a building or a part: what else makes it itself,
//                  the list is at the top of src/districts/ground/blocks.js. A building without an entry is left out and listed
//   trees.json     [[x, z, crown radius, 1 for a palm], ...] in metres; those within reach of a landmark's
//                  own planting or walls are left out, and those on a carriageway are moved to its edge or
//                  left out -> <id>-trees.js
//                  `by` says where its colours come from: the date of a photograph, or "satellite"
// Before anything is written the facts are checked against each other (see `doubts`); the tool stops on a
// doubt until the fact is corrected or the building is named in facts.json as {"checked": "<why it is right>"}.
// Only buildings whose centre is inside the street's `blocks` (and `within`), and in no earlier area of streets.js, are written: there the plain city
// is switched off, so every building that is neither here nor a landmark leaves a gap.
import {readFile,writeFile} from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import {fileURLToPath} from "node:url";
import {loadRegistry,source} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";

export async function areas(){const c=vm.createContext({});c.window=c;vm.runInContext(await readFile(path.join(source,"districts/streets.js"),"utf8"),c);return c.HK_STREETS;}
export async function street(id){return (await areas()).find(s=>s.id===id);}
// Whether a point of an area is its own to build on: inside its limits, and not in those of an area before it in the list.
export function owns(all,id){
  const at=all.findIndex(s=>s.id===id),[lng,lat]=all[at].coordinates,K=111195*Math.cos(lat*Math.PI/180),has=({blocks:b,within:r},x,z)=>!!b&&x>=b[0]&&x<=b[2]&&z>=b[1]&&z<=b[3]&&(!r||inside(r,x,z));
  const before=all.slice(0,at).map(s=>[s,(s.coordinates[0]-lng)*K,(lat-s.coordinates[1])*111195]);
  return (x,z)=>has(all[at],x,z)&&!before.some(([s,dx,dz])=>has(s,x-dx,z-dz));
}
export function inside(ring,x,z){let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[p,q]=ring[j];if((b>z)!==(q>z)&&x<(p-a)*(z-b)/(q-b)+a)c=!c;}return c;}

// Metre squares that a landmark's distant model stands on: anything of it more than 5 m above the street.
// With `all`, its trees, lamps and street furniture as well, from 1.5 m up.
export async function landmarkCover(origin,[x0,z0,x1,z1],all=false){
  const K=111195*Math.cos(origin[1]*Math.PI/180),cover=new Map();
  for(const place of await loadRegistry()){
    const X=(place.coordinates[0]-origin[0])*K,Z=(origin[1]-place.coordinates[1])*111195;
    if(X<x0-250||X>x1+250||Z<z0-250||Z>z1+250)continue;
    const ctx=await atlasContext(),T=ctx.THREE;await ctx.HK_LOADER.load(place.id,"map");
    const model=ctx.buildHongKongLandmark(place.id,"map");model.position.set(X,0,Z);model.rotation.y=-(place.heading??0)*Math.PI/180;model.updateMatrixWorld(true);
    const scenery=new Set(place.scenery??[]),m=new T.Matrix4(),p=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
    const low=all?1.5:5,skip=o=>{if(all)return false;for(let q=o;q&&q!==model;q=q.parent)if(scenery.has(q.name)||/tree|street|road|ground|plaza|scenery|landscape|planting|people|lamp|bridge|canopy/i.test(q.name)&&new T.Box3().setFromObject(q).max.y<30)return true;return false;}; // "plaza_building", 280 m high, is a building
    model.traverseVisible(o=>{
      if(!o.isMesh||skip(o))return;const g=o.geometry,at=g.attributes.position,ix=g.index,n=ix?ix.count:at.count;
      for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){
        if(o.isInstancedMesh){o.getMatrixAt(k,m);m.premultiply(o.matrixWorld);}else m.copy(o.matrixWorld);
        for(let i=0;i<n;i+=3){
          for(let c=0;c<3;c++)p[c].fromBufferAttribute(at,ix?ix.getX(i+c):i+c).applyMatrix4(m);
          if(Math.max(p[0].y,p[1].y,p[2].y)<low)continue;
          const r=p.map(v=>[v.x,v.z]),ax=Math.floor(Math.min(...r.map(v=>v[0]))),bx=Math.ceil(Math.max(...r.map(v=>v[0]))),az=Math.floor(Math.min(...r.map(v=>v[1]))),bz=Math.ceil(Math.max(...r.map(v=>v[1])));
          if((bx-ax)*(bz-az)>4e5)continue;
          for(let x=ax;x<bx;x++)for(let z=az;z<bz;z++)if(inside(r,x+.5,z+.5)){const key=x+","+z;if(!cover.has(key))cover.set(key,place.id);}
        }
      }
    });
  }
  return cover;
}

// Share of an outline that a landmark stands on, sampled every metre.
export function covered(rings,cover){
  const xs=rings[0].map(p=>p[0]),zs=rings[0].map(p=>p[1]);let n=0,hit=0;const who={};
  for(let x=Math.floor(Math.min(...xs));x<Math.max(...xs);x++)for(let z=Math.floor(Math.min(...zs));z<Math.max(...zs);z++)
    if(inside(rings[0],x+.5,z+.5)&&!rings.slice(1).some(r=>inside(r,x+.5,z+.5))){n++;const id=cover.get(x+","+z);if(id){hit++;who[id]=(who[id]??0)+1;}}
  return {share:n?hit/n:1,area:n,by:Object.entries(who).sort((a,b)=>b[1]-a[1])[0]?.[0]};
}
// Facts that cannot both be right. Found here they cost a minute; found on the map they cost a rebuild.
//   rows   as written to <id>-blocks.js;  decks  [{half, trace: [[x, y, z], ...]}] from the street surface
export function doubts(rows,decks=[],checked={}){
  const out=[],say=(key,text)=>{if(!checked[key])out.push(`${key}: ${text}`);},tops=new Map();
  for(const [key,foot,top,floors,kind] of rows){
    if(!(top>foot))say(key,`top ${top} m is not above its foot ${foot} m`);
    const each=(top-foot)/floors;if(kind<4&&floors>4&&(each<2.6||each>5.5))say(key,`${each.toFixed(2)} m a storey (${top-foot} m, ${floors} storeys): check the level of the street under it`);
    tops.set(key,Math.max(tops.get(key)??0,top));
  }
  for(const [key,foot,top,,kind,,,,rings] of rows){
    const ring=rings[0].flatMap((v,i)=>i%2?[]:[[v/10,rings[0][i+1]/10]]);
    for(const {half,trace} of decks)for(const [x,y,z] of trace){
      if(y<1.5||foot>y+1||top+1.1<y-1.1||!inside(ring,x,z))continue;
      say(key,`its top at ${top} m stands in a road deck at ${y.toFixed(1)} m near ${Math.round(x)}, ${Math.round(z)}`);break;
    }
  }
  return [...new Set(out)];
}
// Where a tree at x, z may stand: itself, the nearest kerb if it is just over it, or nowhere on a carriageway.
export function offRoad([x,z],lines){
  for(let turn=0;turn<3;turn++){
    let worst=null;
    for(const {half,trace} of lines)for(let i=1;i<trace.length;i++){
      const [ax,,az]=trace[i-1],[bx,,bz]=trace[i],vx=bx-ax,vz=bz-az,t=Math.max(0,Math.min(1,((x-ax)*vx+(z-az)*vz)/(vx*vx+vz*vz||1))),dx=x-ax-vx*t,dz=z-az-vz*t,d=Math.hypot(dx,dz),over=half+.5-d;
      if(over>.05&&(!worst||over>worst.over))worst={over,dx:dx/(d||1),dz:dz/(d||1)};
    }
    if(!worst)return [x,z];
    if(worst.over>2.2)return null;
    x+=worst.dx*(worst.over+.02);z+=worst.dz*(worst.over+.02);
  }
  return null;
}
export const allowed=.12;   // a landmark's canopy or a shared wall may reach this far into an outline

async function main(){
  const [id,osm,table,planted]=process.argv.slice(2);
  if(!table){console.log("npm run blocks -- <id> <overpass.json> <facts.json>");process.exit(1);}
  const all=await areas(),place=all.find(s=>s.id===id),origin=place.coordinates,own=owns(all,id),K=Math.cos(origin[1]*Math.PI/180)*111195;
  const {elements}=JSON.parse(await readFile(osm)),facts=JSON.parse(await readFile(table)),cover=await landmarkCover(origin,place.blocks);
  const ringOf=g=>{const r=g.map(p=>[Math.round((p.lon-origin[0])*K*10)/10,Math.round((origin[1]-p.lat)*1111950)/10]);if(r[0].join()===r.at(-1).join())r.pop();
    return r.filter((p,i)=>{const a=r[(i+r.length-1)%r.length],b=r[(i+1)%r.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return Math.abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))/l>.12||Math.hypot(p[0]-a[0],p[1]-a[1])>1e3;});};
  const rows=[],left=[],none=[],seen=new Set();
  for(const e of elements){
    const t=e.tags??{};if(!t.building||["roof","no"].includes(t.building)||+t.layer<0||t.location==="underground")continue;
    const key=e.type[0]+e.id,outers=e.type==="way"?[e.geometry]:joined(e.members.filter(m=>m.role==="outer"&&m.geometry)),inner=e.type==="way"?[]:joined(e.members.filter(m=>m.role==="inner"&&m.geometry));
    for(const g of outers){
      const ring=ringOf(g);if(ring.length<3)continue;
      const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cz=(Math.min(...zs)+Math.max(...zs))/2;
      if(!own(cx,cz))continue;
      const mark=Math.round(cx)+","+Math.round(cz)+","+ring.length;if(seen.has(mark))continue;
      const holes=inner.map(ringOf).filter(r=>r.length>2&&inside(ring,...r[0])),c=covered([ring,...holes],cover);
      if(c.share>allowed){left.push(`${key} ${t["name:en"]??t.name??""} ${Math.round(c.share*100)}% ${c.by}`);continue;}
      const f=facts[key];if(!f||c.area<12){none.push(`${key} ${t["name:en"]??t.name??""} ${c.area} m²`);continue;}
      seen.add(mark);   // the same outline is sometimes recorded twice
      for(const part of f.parts)rows.push([e.id,part.base,part.h,part.floors,part.kind??f.kind,part.wall??f.wall,part.glass??f.glass,part.roof??f.roof,(part.ring?[part.ring]:[ring,...holes]).map(r=>r.flatMap(([x,z])=>[Math.round(x*10),Math.round(z*10)])),...(part.words??f.words?[part.words??f.words]:[])]);
    }
  }
  rows.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const ctx=await atlasContext();await ctx.HK_LOADER.files(["districts/ground/surface.js",`districts/ground/${id}.js`]);
  const {decks,streets}=ctx.buildStreetGround(id,{box:place.box}).userData,checked=Object.fromEntries(Object.entries(facts).filter(([,f])=>f.checked).map(([k,f])=>[k.slice(1),f.checked])),wrong=doubts(rows,decks,checked);
  for(const key of new Set(rows.map(r=>r[0]))){const [k,f]=Object.entries(facts).find(([k])=>k.slice(1)===String(key));if(!f.checked&&(!f.by||f.by==="guess"))wrong.push(`${k} ${f.name??""}: its colours have no source (by)`);}
  if(wrong.length){console.log("Not written. These facts disagree:\n  "+wrong.join("\n  "));process.exit(1);}
  await writeFile(path.join(source,`districts/ground/${id}-blocks.js`),`// Ordinary buildings of ${id}: outlines from OpenStreetMap (© OpenStreetMap contributors, ODbL), heights and colours as\n// explained in docs/blocks.md. [osm id, foot, top, floors, kind, wall, glass, roof, outlines in decimetres]\n// Made by tools/blocks.mjs; do not edit.\n(window.HK_BLOCK_DATA??={})[${JSON.stringify(id)}]=[\n${rows.map(r=>JSON.stringify(r)).join(",\n")}\n];\n`);
  console.log(`${new Set(rows.map(r=>r[0])).size} buildings in ${rows.length} parts written; ${left.length} belong to landmarks; ${none.length} without facts or too small`);
  if(planted){
    const near=await landmarkCover(origin,place.box,true),under=await walkways(id),others=await treesBefore(all,id),kept=JSON.parse(await readFile(planted)).flatMap(([x,z,...more])=>{const at=offRoad([x,z],streets);return at?[[...at,...more]]:[];}).filter(([x,z,r])=>{if(under.some(b=>beside(b,x,z)<b.half+Math.min(2.4,r*.5)))return false;if(others.some(([a,b,c])=>Math.hypot(x-a,z-b)<Math.max(3,(r+c)*.6)))return false;if(x<place.box[0]+20||x>place.box[2]-20||z<place.box[1]+20||z>place.box[3]-20)return false;const n=Math.ceil(r*.7);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)if(near.has(Math.floor(x+a)+","+Math.floor(z+b)))return false;return true;});
    kept.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    await writeFile(path.join(source,`districts/ground/${id}-trees.js`),`// Street trees of ${id}: [x, z, crown radius in decimetres, 1 for a palm], in decimetres east and south.\n// Crowns seen on aerial pictures and trees recorded on OpenStreetMap (© OpenStreetMap contributors, ODbL); see docs/blocks.md.\n// Made by tools/blocks.mjs; do not edit.\n(window.HK_STREET_TREES??={})[${JSON.stringify(id)}]=${JSON.stringify(kept.map(([x,z,r,p])=>[Math.round(x*10),Math.round(z*10),Math.round(r*10),p]))};\n`);
    console.log(`${kept.length} trees written`);
  }
  console.log("landmarks:\n  "+left.join("\n  "));console.log("left out:\n  "+none.join("\n  "));
}
// Trees that the areas before this one have already planted, in its own metres.
async function treesBefore(all,id){
  const here=all.find(s=>s.id===id).coordinates,K=111195*Math.cos(here[1]*Math.PI/180),out=[];
  for(const s of all.slice(0,all.findIndex(s=>s.id===id)))for(const f of (s.planting??[]).filter(f=>f.endsWith("-trees.js"))){
    const c=vm.createContext({});c.window=c;vm.runInContext(await readFile(path.join(source,f),"utf8"),c);
    for(const [x,z,r] of c.HK_STREET_TREES[s.id])out.push([x/10+(s.coordinates[0]-here[0])*K,z/10+(here[1]-s.coordinates[1])*111195,r/10]);
  }
  return out;
}
// Raised footways of the area, if it has any, and how far a point lies from the middle of one.
export async function walkways(id){const c=vm.createContext({});c.window=c;try{vm.runInContext(await readFile(path.join(source,`districts/ground/${id}-walkways.js`),"utf8"),c);}catch(error){if(error.code==="ENOENT")return [];throw error;}return c.HK_WALKWAYS[id].bridges;}
export function beside({line},x,z){return Math.min(...line.slice(1).map((q,i)=>{const p=line[i],vx=q[0]-p[0],vz=q[2]-p[2],t=Math.max(0,Math.min(1,((x-p[0])*vx+(z-p[2])*vz)/(vx*vx+vz*vz||1)));return Math.hypot(x-p[0]-vx*t,z-p[2]-vz*t);}));}
// Pieces of a relation's outline joined end to end.
function joined(members){
  const rest=members.map(m=>m.geometry.slice()),same=(a,b)=>a.lat===b.lat&&a.lon===b.lon,out=[];
  while(rest.length){let line=rest.shift();while(!same(line[0],line.at(-1))){const i=rest.findIndex(r=>same(r[0],line.at(-1))||same(r.at(-1),line.at(-1)));if(i<0)break;let r=rest.splice(i,1)[0];if(!same(r[0],line.at(-1)))r=r.reverse();line=line.concat(r.slice(1));}out.push(line);}
  return out;
}
if(process.argv[1]===fileURLToPath(import.meta.url))await main();
