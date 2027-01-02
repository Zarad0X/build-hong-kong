// Turns OpenStreetMap outlines and a table of facts into the ordinary buildings of one street
// surface (src/districts/ground/<id>-blocks.js), leaving out whatever a landmark already covers.
//   npm run blocks -- <id> <overpass.json> <facts.json> [trees.json]
//   overpass.json  an Overpass answer with geometry (`out geom`) for ways and relations with `building`
//   facts.json     {"<w|r><osm id>": {kind, wall, glass, roof, by, parts: [{h, base, floors, ring?}]}}, in metres
//                  above the street; a part without its own ring has the outline of the building, and may
//                  have its own kind, wall and glass. What else makes a building or a part itself (window, piers, ledges ...: the list is
//                  at the top of src/districts/ground/blocks.js) stands beside those or in `words`; a part's own goes before the building's. A building without an entry is left out and listed
//                  `signs` of a building: [{text, side: "N|E|S|W", along: 0 to 1 from the left as seen from the street, low, high, wide, ink, board, projecting,
//                  date}], each read in the dated photograph that `by` names -> <id>-signs.js and studio/districts/<id>.signs.json
//   trees.json     [[x, z, crown radius, 1 for a palm or the height of its trunk in decimetres], ...] in metres; a palm with a
//                  height was measured where it stands, a planter in the road for one, and is not moved; those within reach of a landmark's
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
import {loadRegistry,source,streetAreas as areas} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";

export {areas};
export async function street(id){return (await areas()).find(s=>s.id===id);}
// Whether a point of an area is its own to build on: inside its limits, and not in those of an area before it in the list.
export function owns(all,id){
  const at=all.findIndex(s=>s.id===id),[lng,lat]=all[at].coordinates,K=111195*Math.cos(lat*Math.PI/180),has=({blocks:b,within:r},x,z)=>!!b&&x>=b[0]&&x<=b[2]&&z>=b[1]&&z<=b[3]&&(!r||inside(r,x,z));
  const before=all.slice(0,at).map(s=>[s,(s.coordinates[0]-lng)*K,(lat-s.coordinates[1])*111195]);
  return (x,z)=>has(all[at],x,z)&&!before.some(([s,dx,dz])=>has(s,x-dx,z-dz));
}
export function inside(ring,x,z){let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[p,q]=ring[j];if((b>z)!==(q>z)&&x<(p-a)*(z-b)/(q-b)+a)c=!c;}return c;}

// Metre squares that a landmark's distant model stands on: anything of it more than 5 m above the street.
// With `all`, its trees, lamps and street furniture as well, from 1.5 m up. With "ground", the paving and lawns of the landmarks that bring their
// own planting: what grows there is theirs, and no tree of the area stands on it.
export async function landmarkCover(origin,[x0,z0,x1,z1],all=false){
  const K=111195*Math.cos(origin[1]*Math.PI/180),cover=new Map();
  for(const place of await loadRegistry()){
    const X=(place.coordinates[0]-origin[0])*K,Z=(origin[1]-place.coordinates[1])*111195;
    if(X<x0-250||X>x1+250||Z<z0-250||Z>z1+250)continue;
    const own=all==="ground",lawns=(place.scenery??[]).filter(n=>/_(ground|forecourt|plaza|site|garden)$/.test(n));if(own&&!(lawns.length&&place.scenery.some(n=>/_plant(s|ing)$/.test(n))))continue;
    const ctx=await atlasContext(),T=ctx.THREE;await ctx.HK_LOADER.load(place.id,"map");
    const model=ctx.buildHongKongLandmark(place.id,"map");model.position.set(X,0,Z);model.rotation.y=-(place.heading??0)*Math.PI/180;model.updateMatrixWorld(true);
    const scenery=new Set(place.scenery??[]),m=new T.Matrix4(),p=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
    const low=own?-9:all?1.5:5,skip=o=>{if(own){for(let q=o;q&&q!==model;q=q.parent)if(lawns.includes(q.name))return false;return true;}if(all)return false;for(let q=o;q&&q!==model;q=q.parent)if(scenery.has(q.name)||/tree|street|road|ground|plaza|scenery|landscape|planting|people|lamp|bridge|canopy/i.test(q.name)&&new T.Box3().setFromObject(q).max.y<30)return true;return false;}; // "plaza_building", 280 m high, is a building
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
// Yards, bays and plazas laid with asphalt ("asphalt" areas of <id>.js) are carriageways too, though no line of a road runs there: whether x, z is on
// one and on no bed, island or refuge inside it. A street tree found on one is left out; where a bed is, the ground has to say so.
export function onTar([x,z],data){
  let tar=false;
  for(const [kind,l] of data?.areas??[]){if(kind!=="asphalt"&&!/^(grass|island|refuge|planter)$/.test(kind))continue;
    let c=false;for(let i=0,j=l.length-2;i<l.length;j=i,i+=2)if((l[i+1]>z*10)!==(l[j+1]>z*10)&&x*10<(l[j]-l[i])*(z*10-l[i+1])/(l[j+1]-l[i+1])+l[i])c=!c;
    if(c){if(kind!=="asphalt")return false;tar=true;}}
  return tar;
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

const FINISH=["window","frame","hue","mirror","skin","dirt","ac","piers","belts","plinth","shops","boards","round","cut","bays","fins","ledges","rim","plant","sides"],SIDE=["facing","blank","kind","wall","glass"],PAINT=["window","frame","hue","mirror","skin","dirt","ac","piers","belts","plinth","shops","boards"],GLASS=["lo","hi","wide","bay","split","bar","cols","from","storey","rows","trim"],
  FACT=["kind","wall","glass","roof","by","name","checked","parts","signs","words"],PART=["h","base","floors","ring","kind","wall","glass","roof","words"];
// What is wrong with the sides of one part: said for a way no wall looks, or windows that would fall beside the wall or over one another.
export function sideDoubts(part,ring,sides=[]){
  const out=[],n=ring.length,area=ring.reduce((t,[x,z],i)=>{const [p,q]=ring[(i+1)%n];return t+x*q-p*z;},0),r=area<0?[...ring].reverse():ring;
  for(const s of sides){
    const here=`side facing ${s.facing}`,size=Math.hypot(...(s.facing??[]));
    if(!(size>0)||s.facing.length!==2){out.push("a side needs facing [x, z]");continue;}
    for(const k of Object.keys(s))if(!SIDE.includes(k)&&!PAINT.includes(k))out.push(`${here}: "${k}" is not a word of a side`);
    if(Object.keys(s).length<2||(s.blank&&s.window))out.push(`${here}: either blank or what it wears`);
    const walls=r.map((a,i)=>{const b=r[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return {a,b,l,u:[(b[0]-a[0])/l,(b[1]-a[1])/l]};}).filter(({l,u})=>l>.05&&(u[1]*s.facing[0]-u[0]*s.facing[1])/size>.8);
    if(!walls.length){out.push(`${here}: no wall looks that way`);continue;}
    const g=s.window;if(!g)continue;for(const k of Object.keys(g))if(!GLASS.includes(k))out.push(`${here}: "${k}" is not a word of a window`);
    if(!g.cols)continue;
    const {u}=walls.reduce((p,q)=>q.l>p.l?q:p),at=r.map(p=>p[0]*u[0]+p[1]*u[1]),wide=Math.max(...at)-Math.min(...at),storey=g.storey??(part.h-part.base)/part.floors,from=g.from??(part.base||4.4),rows=g.rows??Math.max(1,Math.floor((part.h-from)/storey+.1)),all=[];
    if(from<part.base-.05||from+rows*storey>part.h+1.6)out.push(`${here}: storeys from ${from} to ${(from+rows*storey).toFixed(1)} m, the part from ${part.base} to ${part.h}`);
    if(g.cols.length>12)out.push(`${here}: more than 12 runs of windows`);
    for(const [a,b,low=(g.lo??.3)*storey,high=(g.hi??.84)*storey,every=0,times=1,first=0,last=rows-1] of g.cols){
      if(!(b>a&&high>low&&high-low<=storey+.01&&last>=first&&last<rows)||times>1&&every<b-a){out.push(`${here}: window ${a} to ${b}: left before right, low before high within a storey, runs that do not overlap`);continue;}
      for(let k=0;k<times;k++)all.push([a+every*k,b+every*k,low,high,first,last]);}
    all.forEach(([a,b,c,d,e,f],i)=>{if(a<-.3||b>wide+.3)out.push(`${here}: window ${a.toFixed(1)} to ${b.toFixed(1)} on a side ${wide.toFixed(1)} m wide`);
      if(all.slice(0,i).some(([p,q,s,t,v,w])=>p<b-.01&&q>a+.01&&s<d-.01&&t>c+.01&&v<=f&&w>=e))out.push(`${here}: window ${a.toFixed(1)} to ${b.toFixed(1)} lies over another`);});
  }
  return [...new Set(out)];
}
const pick=o=>({...Object.fromEntries(Object.entries(o).filter(([k])=>FINISH.includes(k))),...o.words});
// What a part looks like beyond its colours: its own finishes over those of the building, of which it keeps what lies between its foot and its top.
export function finishes(f,part){
  const all=pick(f),{base,h}=part,own=pick(part),span=v=>{const from=Math.max(v.from??0,base),to=Math.min(v.to??h,h);return to-from>1?{...v,from,to}:null;};
  if(all.ledges)all.ledges=all.ledges.filter(([y])=>y>=base-.1&&y<=h+1.5);
  if(all.belts)all.belts=all.belts.filter(([a,b])=>b>base&&a<h);
  for(const k of ["bays","fins"])if(all[k])all[k]=span(all[k]);
  if(base>0){delete all.plinth;delete all.boards;delete all.shops;}
  const out=Object.fromEntries(Object.entries({...all,...own}).filter(([,v])=>v!==null&&!(Array.isArray(v)&&!v.length)));
  return Object.keys(out).length?out:null;
}
// A field nobody reads is a finish that silently goes missing: 160 of the 260 houses of Tsim Sha Tsui once lost theirs so.
export const unread=facts=>Object.entries(facts).flatMap(([k,f])=>[[f,FACT],...(f.parts??[]).map(p=>[p,PART])].flatMap(([o,known])=>[...Object.keys(o).filter(n=>!known.includes(n)&&!FINISH.includes(n)),...Object.keys(o.words??{}).filter(n=>!FINISH.includes(n))].map(n=>`${k} ${f.name??""}: "${n}" is not a field the blocks know`)));

// Words that are a height or a share: a colour written there makes corners that are not numbers, and the whole house is not drawn.
const NUMBER=["rim","hue","mirror","dirt","ac"];
export const sortOf=facts=>Object.entries(facts).flatMap(([k,f])=>[f,...(f.parts??[])].flatMap(o=>[o,o.words,...(o.sides??[]),...(o.words?.sides??[])].filter(Boolean)).flatMap(o=>NUMBER.filter(n=>o[n]!==undefined&&o[n]!==null&&!Number.isFinite(o[n])).map(n=>`${k} ${f.name??""}: "${n}" is a number, not ${JSON.stringify(o[n])}`)));
// The part that carries a sign: the one behind it, or the highest one under letters that stand on its roof.
export const carrier=(rows,key,low,high)=>{const own=rows.filter(r=>r[0]===key),mid=(low+high)/2;return own.find(r=>r[1]<=mid&&r[2]>=mid)??own.filter(r=>low>=r[2]-1&&low<=r[2]+4).sort((a,b)=>b[2]-a[2])[0];};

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
      for(const part of f.parts)rows.push([e.id,part.base,part.h,part.floors,part.kind??f.kind,part.wall??f.wall,part.glass??f.glass,part.roof??f.roof,(part.ring?[part.ring]:[ring,...holes]).map(r=>r.flatMap(([x,z])=>[Math.round(x*10),Math.round(z*10)])),...[finishes(f,part)].filter(Boolean)]);
    }
  }
  rows.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const ctx=await atlasContext();await ctx.HK_LOADER.files(["districts/ground/surface.js",`districts/ground/${id}.js`]);
  const {decks,streets}=ctx.buildStreetGround(id,{box:place.box}).userData,checked=Object.fromEntries(Object.entries(facts).filter(([,f])=>f.checked).map(([k,f])=>[k.slice(1),f.checked])),wrong=[...unread(facts),...sortOf(facts),...doubts(rows,decks,checked),...rows.flatMap(([key,base,h,floors,,,,,rings,w])=>sideDoubts({base,h,floors},rings[0].flatMap((v,i,all)=>i%2?[]:[[v/10,all[i+1]/10]]),w?.sides).map(t=>`${key} from ${base} m: ${t}`))];
  for(const key of new Set(rows.map(r=>r[0]))){const [k,f]=Object.entries(facts).find(([k])=>k.slice(1)===String(key));if(!f.checked&&(!f.by||f.by==="guess"))wrong.push(`${k} ${f.name??""}: its colours have no source (by)`);}
  if(wrong.length){console.log("Not written. These facts disagree:\n  "+wrong.join("\n  "));process.exit(1);}
  await writeFile(path.join(source,`districts/ground/${id}-blocks.js`),`// Ordinary buildings of ${id}: outlines from OpenStreetMap (© OpenStreetMap contributors, ODbL), heights and colours as\n// explained in docs/blocks.md. [osm id, foot, top, floors, kind, wall, glass, roof, outlines in decimetres]\n// Made by tools/blocks.mjs; do not edit.\n(window.HK_BLOCK_DATA??={})[${JSON.stringify(id)}]=[\n${rows.map(r=>JSON.stringify(r)).join(",\n")}\n];\n`);
  await writeSigns(id,rows,facts);
  console.log(`${new Set(rows.map(r=>r[0])).size} buildings in ${rows.length} parts written; ${left.length} belong to landmarks; ${none.length} without facts or too small`);
  if(planted){
    const near=await landmarkCover(origin,place.box,true),theirs=await landmarkCover(origin,place.box,"ground"),under=await walkways(id),others=await treesBefore(all,id),kept=JSON.parse(await readFile(planted)).flatMap(([x,z,...more])=>{const at=more[1]>1?[x,z]:offRoad([x,z],streets);return at&&(more[1]>1||!onTar(at,ctx.HK_GROUND_DATA?.[id]))?[[...at,...more]]:[];}).filter(([x,z,r])=>{if(theirs.has(Math.floor(x)+","+Math.floor(z)))return false;if(under.some(b=>beside(b,x,z)<b.half+Math.min(2.4,r*.5)))return false;if(others.some(([a,b,c])=>Math.hypot(x-a,z-b)<Math.max(3,(r+c)*.6)))return false;if(x<place.box[0]+20||x>place.box[2]-20||z<place.box[1]+20||z>place.box[3]-20)return false;const n=Math.ceil(r*.7);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)if(near.has(Math.floor(x+a)+","+Math.floor(z+b)))return false;return true;});
    kept.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    await writeFile(path.join(source,`districts/ground/${id}-trees.js`),`// Street trees of ${id}: [x, z, crown radius in decimetres, 1 for a palm or the height of its trunk], in decimetres east and south.\n// Crowns seen on aerial pictures and trees recorded on OpenStreetMap (© OpenStreetMap contributors, ODbL); see docs/blocks.md.\n// Made by tools/blocks.mjs; do not edit.\n(window.HK_STREET_TREES??={})[${JSON.stringify(id)}]=${JSON.stringify(kept.map(([x,z,r,p])=>[Math.round(x*10),Math.round(z*10),Math.round(r*10),p]))};\n`);
    console.log(`${kept.length} trees written`);
  }
  console.log("landmarks:\n  "+left.join("\n  "));console.log("left out:\n  "+none.join("\n  "));
}
// Lettering read in photographs, on the longest wall that looks the way it was seen, at the height it hangs.
async function writeSigns(id,rows,facts){
  const list=[],from={},ways={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]};
  for(const [key,f] of Object.entries(facts))for(const {text,side,along,low,high,wide,ink,board,projecting,date} of f.signs??[]){
    const part=carrier(rows,Number(key.slice(1)),low,high);
    if(!part){if(rows.some(r=>r[0]===Number(key.slice(1))))console.log(`${key} ${f.name??""}: no wall or roof at ${low} to ${high} m for the sign "${text}"`);continue;}
    if(!text||!date||!ways[side]||!(high>low))throw new Error(`${key}: a sign needs text, side, low, high and the date of its photograph`);
    const ring=part[8][0],n=ring.length/2,at=i=>[ring[(i%n)*2],ring[(i%n)*2+1]],turn=Math.sign(Array.from({length:n},(_,i)=>{const [a,b]=at(i),[c,d]=at(i+1);return a*d-c*b;}).reduce((a,b)=>a+b,0));
    // From the street a wall runs left to right with the building behind it.
    const walls=Array.from({length:n},(_,i)=>{const p=at(i),q=at(i+1),l=Math.hypot(q[0]-p[0],q[1]-p[1]);return {ends:turn>0?[q,p]:[p,q],l,out:[turn*(q[1]-p[1])/l,-turn*(q[0]-p[0])/l]};}).filter(w=>w.out[0]*ways[side][0]+w.out[1]*ways[side][1]>.7);
    if(!walls.length)continue;
    const wall=walls.reduce((a,b)=>b.l>a.l?b:a);
    list.push([...wall.ends[0],...wall.ends[1],along,low,high,wide,text,ink,board,projecting?1:0,date]);(from[key]??=[f.by]).push(text);
  }
  if(!list.length)return;
  await writeFile(path.join(source,`districts/ground/${id}-signs.js`),`// Signs of the ordinary buildings of ${id}: the wall from left to right (decimetres), place along it, foot, top, width, words,\n// colours, 1 if it stands out over the street, month of the photograph (studio/districts/${id}.signs.json).\n// Made by tools/blocks.mjs; do not edit.\n(window.HK_STREET_SIGNS??={})[${JSON.stringify(id)}]=${JSON.stringify(list).replaceAll("],[","],\n[")};\n`);
  await writeFile(path.join(source,`../studio/districts/${id}.signs.json`),"{\n"+Object.entries(from).map(([k,v])=>`${JSON.stringify(k)}:${JSON.stringify(v)}`).join(",\n")+"\n}\n");
  console.log(`${list.length} signs written`);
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
