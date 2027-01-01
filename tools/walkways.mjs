// Writes the raised footways of a street surface:
//   npm run walkways -- <id> <overpass.json> <studio/districts/<id>-walkways.json>
//
// Lines come from OpenStreetMap. The other file says, bridge by bridge, which design it has, how wide and high it
// is and what that rests on. Columns are set out here so that none stands on a carriageway, in a building or in a
// landmark; the tool stops when a bridge runs into a road deck or a building, or is steeper than people walk.
import {readFile,writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {atlasContext} from "./sandbox.mjs";
import {source} from "./registry.mjs";
import {beside,inside,landmarkCover,offRoad,street} from "./blocks.mjs";
import {walkEnds} from "./walk-ends.mjs";

const steepest=1/12,room=4;   // a walking slope; what a covered bridge needs from its floor to the top of its roof
const length=line=>line.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-line[i][0],p[2]-line[i][2]),0);
export function point(line,s){for(let i=1;i<line.length;i++){const [a,b]=[line[i-1],line[i]],l=Math.hypot(b[0]-a[0],b[2]-a[2]);if(s<=l||i===line.length-1){const t=l?s/l:0;return {at:[0,1,2].map(k=>a[k]+(b[k]-a[k])*t),across:[-(b[2]-a[2])/l,(b[0]-a[0])/l]};}s-=l;}}

// Where a point stands on a bridge, whose ends are cut square: metres along, metres across, metres past an end, and how
// far it is outside the floor (negative inside).
export function onto({line,half},x,z){
  let best=null,run=0;const n=line.length-1;
  for(let i=1;i<=n;i++){
    const a=line[i-1],b=line[i],l=Math.hypot(b[0]-a[0],b[2]-a[2])||1e-6,tx=(b[0]-a[0])/l,tz=(b[2]-a[2])/l,w=(x-a[0])*tx+(z-a[2])*tz,t=Math.max(0,Math.min(l,w)),d=Math.hypot(x-a[0]-tx*t,z-a[2]-tz*t);
    if(!best||d<best.d-1e-9)best={d,s:run+t,u:(z-a[2])*tx-(x-a[0])*tz,past:i===1&&w<0?-w:i===n&&w>l?w-l:0,y:a[1]+(b[1]-a[1])*t/l,tx,tz,at:[a[0]+tx*t,a[2]+tz*t]};
    run+=l;
  }
  const side=(best.past?Math.abs(best.u):best.d)-half;
  return {...best,L:run,side:Math.sign(best.u)||1,over:best.past?(side>0?Math.hypot(side,best.past):best.past):side};
}
const within=(ring,x,z,grow=0)=>{let hit=false,near=1e9;ring.forEach((a,i)=>{const b=ring[(i+1)%ring.length];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])hit=!hit;const vx=b[0]-a[0],vz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*vx+(z-a[1])*vz)/(vx*vx+vz*vz||1)));near=Math.min(near,Math.hypot(x-a[0]-vx*t,z-a[1]-vz*t));});return hit||near<=grow;};
const hull=pts=>{const p=[...pts].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),turn=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),half=list=>{const h=[];for(const q of list){while(h.length>1&&turn(h.at(-2),h.at(-1),q)<=1e-6)h.pop();h.push(q);}h.pop();return h;};return [...half(p),...half(p.reverse())];};

// What cannot be right about the bridges, given the road decks and the ordinary buildings around them.
export function clashes(bridges,decks=[],blocks=[]){
  const out=[];
  for(const b of bridges){
    const L=length(b.line);
    for(let i=1;i<b.line.length;i++){const [p,q]=[b.line[i-1],b.line[i]],l=Math.hypot(q[0]-p[0],q[2]-p[2]);if(Math.abs(q[1]-p[1])>l*steepest+.02)out.push(`${b.name}: slope of ${(Math.abs(q[1]-p[1])/l).toFixed(2)} near ${Math.round(p[0])}, ${Math.round(p[2])}`);}
    const seen=new Set();
    for(let s=3;s<L-3;s+=2){
      const {at:[x,y,z]}=point(b.line,s);
      for(const {half,trace} of decks)for(const [dx,dy,dz] of trace)if(dy>1.5&&Math.hypot(dx-x,dz-z)<half+b.half-1&&dy-1.1<y+room-.25&&dy+1>y-1.1&&!seen.has("deck")){seen.add("deck");out.push(`${b.name}: at ${y.toFixed(1)} m it runs into a road deck at ${dy.toFixed(1)} m near ${Math.round(x)}, ${Math.round(z)}`);}
      if(s>6&&s<L-6)for(const [key,foot,top,,,,,,rings] of blocks){const ring=rings[0].flatMap((v,i)=>i%2?[]:[[v/10,rings[0][i+1]/10]]);if(top>y-.8&&foot<y+room-.4&&inside(ring,x,z)&&!seen.has(key)){seen.add(key);out.push(`${b.name}: runs through building ${key} near ${Math.round(x)}, ${Math.round(z)}`);}}
    }
  }
  return out;
}

// What does not hold together: stairs and lifts that miss their bridge or run upside down, and road columns in the way.
export function loose({bridges,stairs,lifts,landings=[]},decks=[],columns=[],blocks=[]){
  const out=[],off=(x,z)=>Math.min(...bridges.map(b=>onto(b,x,z).over)),gap=(p,q)=>Math.hypot(p[0]-q[0],p[2]-q[2]),floor=(x,z)=>off(x,z)<.12||landings.some(l=>within(l.ring,x,z,.12));
  // Walk from the head of each stair, on both sides and in the middle, to the bridge: there must be a floor all the way.
  for(const s of stairs)if(s.style!=="broad"){
    const run=gap(s.top,s.foot),tx=(s.foot[0]-s.top[0])/run,tz=(s.foot[2]-s.top[2])/run;
    for(const u of [-s.half,0,s.half]){const x=s.top[0]-tz*u,z=s.top[2]+tx*u,b=bridges.reduce((p,q)=>onto(q,x,z).over<onto(p,x,z).over?q:p),o=onto(b,x,z),v=Math.max(-b.half,Math.min(b.half,o.u)),at=[o.at[0]-o.tz*v,o.at[1]+o.tx*v],d=Math.hypot(at[0]-x,at[1]-z);let bad=null;
      for(let t=.05;t<d&&bad===null;t+=.1)if(!floor(x+(at[0]-x)*t/d,z+(at[1]-z)*t/d))bad=t;if(bad!==null){out.push(`stair ${s.name}: no floor between its head and the bridge near ${x.toFixed(1)}, ${z.toFixed(1)}`);break;}}
  }
  // No railing across another bridge.
  for(const b of bridges)for(const k of [-1,1]){const L=length(b.line);for(let s=.05;s<L;s+=.25){if((b.gaps??[]).some(([p,q,side])=>side===k&&s>=p&&s<=q))continue;const {at,across}=point(b.line,s),x=at[0]+across[0]*k*(b.half-.1),z=at[2]+across[1]*k*(b.half-.1),c=bridges.find(c=>c!==b&&Math.abs(onto(c,x,z).y-at[1])<1.5&&onto(c,x,z).over<-.15);
    if(c){out.push(`${b.name}: its railing crosses ${c.name} at ${x.toFixed(1)}, ${z.toFixed(1)}`);break;}}}
  for(const s of stairs){
    const run=gap(s.top,s.foot),fall=s.top[1]-s.foot[1];
    if(s.style!=="broad"&&off(s.foot[0],s.foot[2])<off(s.top[0],s.top[2])+1)out.push(`stair ${s.name}: its foot is nearer to the bridge than its top`);
    if(fall<.5||fall/run>.68)out.push(`stair ${s.name}: ${fall.toFixed(1)} m down in ${run.toFixed(1)} m`);
    const line=[s.top,s.foot];
    for(const [x,z,r] of columns)if(beside({line},x,z)<s.half+r+.45)out.push(`stair ${s.name}: a column of the road above stands in it at ${x.toFixed(0)}, ${z.toFixed(0)}`);
    for(const {half,trace} of decks)if(trace.some(([x,y,z])=>{if(y<1.5||beside({line},x,z)>half+s.half)return false;const t=Math.max(0,Math.min(1,((x-s.top[0])*(s.foot[0]-s.top[0])+(z-s.top[2])*(s.foot[2]-s.top[2]))/run**2)),at=s.top[1]-fall*t;return y-1.1<at+3&&y>at-.6;})){out.push(`stair ${s.name}: runs into a road deck`);break;}
  }
  for(const s of stairs)if(s.style!=="broad"){
    const run=gap(s.top,s.foot),tx=(s.foot[0]-s.top[0])/run,tz=(s.foot[2]-s.top[2])/run;let hit=null;
    for(let d=.5;d<=run&&!hit;d+=.5)for(const u of [-s.half-.1,0,s.half+.1]){const x=s.top[0]+tx*d-tz*u,z=s.top[2]+tz*d+tx*u,y=s.top[1]*(1-d/run);
      hit=blocks.find(([,foot,top,,,,,,rings])=>foot<y+2.2&&top>y+.3&&inside(rings[0].flatMap((v,i)=>i%2?[]:[[v/10,rings[0][i+1]/10]]),x,z));if(hit){out.push(`stair ${s.name}: runs into ${hit[0]} at ${x.toFixed(1)}, ${z.toFixed(1)}`);break;}}
  }
  for(const l of lifts)if(off(...l.from)>.35)out.push(`lift at ${l.at[0]}, ${l.at[2]}: its landing misses the bridge`);
  for(const b of bridges)for(const [s,u] of b.columns??[]){const {at,across}=point(b.line,s);for(const [x,z,r] of columns)if(Math.hypot(at[0]+across[0]*u-x,at[2]+across[1]*u-z)<r+.4)out.push(`${b.name}: its column stands in one of the road above at ${x.toFixed(0)}, ${z.toFixed(0)}`);}
  return out;
}

export const tarmac=data=>(data?.areas??[]).filter(a=>a[0]==="asphalt").map(a=>a[1].flatMap((v,i)=>i%2?[]:[[v/10,a[1][i+1]/10]]));
// Where people come off: a stair must end on a pavement, not on a carriageway (`streets`) nor in a bay laid with asphalt
// (`tar`, rings of [x,z]). `slack` is how far a foot may stand over a kerb.
export function stranded(stairs,streets,tar=[],slack=.6){
  return [...stairs].filter(s=>s.foot[1]===0).flatMap(s=>{
    const [x,,z]=s.foot,to=offRoad([x,z],streets),place=`${x.toFixed(1)}, ${z.toFixed(1)}`;
    if(!to||Math.hypot(to[0]-x,to[1]-z)>slack)return [`stair ${s.name}: comes down on a carriageway at ${place}`];
    const bay=tar.find(r=>inside(r,x,z)&&Math.min(...r.map((p,i)=>{const q=r[(i+1)%r.length];return beside({line:[[p[0],0,p[1]],[q[0],0,q[1]]]},x,z);}))>slack);
    return bay?[`stair ${s.name}: comes down in a bay or yard of asphalt at ${place}`]:[];
  });
}

async function main(){
  const [id,osm,table]=process.argv.slice(2);
  if(!table){console.log("npm run walkways -- <id> <overpass.json> <bridges.json>");process.exit(1);}
  const place=await street(id),origin=place.coordinates,K=Math.cos(origin[1]*Math.PI/180)*111195,round=v=>Math.round(v*100)/100;
  const ways=new Map(JSON.parse(await readFile(osm)).elements.filter(e=>e.type==="way"&&e.geometry).map(e=>[e.id,e.geometry.map(p=>[(p.lon-origin[0])*K,(origin[1]-p.lat)*111195])]));
  const spec=JSON.parse(await readFile(table)),same=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<.4;
  const join=list=>{let line=null;for(const way of list){let next=typeof way==="number"?ways.get(way):way;if(!next)throw new Error(`way ${way} is not in ${osm}`);next=next.slice();if(line){if(same(line[0],next[0])||same(line[0],next.at(-1)))line.reverse();if(same(line.at(-1),next.at(-1)))next.reverse();if(!same(line.at(-1),next[0]))throw new Error(`ways ${list} do not meet`);line=line.concat(next.slice(1));}else line=next;}return line;};
  const cut=(line,from=0,to=0)=>{const flat=line.map(([x,z])=>[x,0,z]),L=length(flat),a=from,b=L-to,out=[point(flat,a).at];let s=0;for(let i=1;i<flat.length;i++){s+=Math.hypot(flat[i][0]-flat[i-1][0],flat[i][2]-flat[i-1][2]);if(s>a+.3&&s<b-.3)out.push(flat[i]);}out.push(point(flat,b).at);return out;};
  // Corners recorded with a few points become the curve that was built.
  const smooth=line=>{for(let turn=0;turn<2;turn++)line=[line[0],...line.slice(1).flatMap((q,i)=>{const p=line[i],l=Math.hypot(q[0]-p[0],q[2]-p[2]),c=Math.min(.25,6/l),mix=t=>p.map((v,k)=>v+(q[k]-v)*t);return [...(i?[mix(c)]:[]),...(i<line.length-2?[mix(1-c)]:[])];}),line.at(-1)];return line;};
  const ctx=await atlasContext();await ctx.HK_LOADER.files(place.scripts.filter(f=>/surface|blocks|\/[a-z-]+\.js$/.test(f)&&!/walkways/.test(f)));
  const {decks,streets,columns:stands}=ctx.buildStreetGround(id,{box:place.box}).userData,blocks=ctx.HK_BLOCK_DATA?.[id]??[],cover=await landmarkCover(origin,place.box),notes=[];
  const reach=line=>line.reduce((all,p,i)=>{all.push(i?all[i-1]+Math.hypot(p[0]-line[i-1][0],p[2]-line[i-1][2]):0);return all;},[]);
  const bridges=spec.bridges.map(b=>{
    let line=cut(join(b.ways),...b.trim??[]);if(b.smooth)line=smooth(line);
    const L=length(line),along=reach(line),levels=b.levels.length===1?[[0,b.levels[0]],[1,b.levels[0]]]:b.levels.map((v,i,all)=>Array.isArray(v)?v:[i/(all.length-1),v]);
    line=line.map((p,i)=>{const t=along[i]/L,j=Math.max(1,levels.findIndex(l=>l[0]>=t-1e-9)),[a,b]=[levels[j-1],levels[j]];return [p[0],a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0]))),p[2]];});
    const {name,kind,width,ways,levels:_,trim,smooth:__,photos,columns,...own}=b;return {name,kind,half:width/2,line,every:columns??15,...own,gaps:[...b.gaps??[]]}; // `gaps` in the list: where a landmark's own stair or door meets it
  });
  // A bridge that runs into another ends at its edge, a little inside so that a slanting end leaves no hole, and at its
  // level. The later one in the list gives way. Two that meet end to end in one direction are one walk.
  const meets=new Map(bridges.map(b=>[b,[null,null]])),tipOf=(b,end)=>end?b.line.at(-1):b.line[0],out=(b,end)=>{const [p,q]=end?[b.line.at(-2),b.line.at(-1)]:[b.line[1],b.line[0]],l=Math.hypot(q[0]-p[0],q[2]-p[2]);return [(q[0]-p[0])/l,(q[2]-p[2])/l];};
  const stairs=[],blind=[];
  bridges.forEach((b,i)=>{for(const end of [0,1]){
    const tip=tipOf(b,end),dir=out(b,end),near=bridges.slice(0,i).filter(c=>onto(c,tip[0],tip[2]).over<1.2);if(!near.length)continue;
    const straight=near.find(c=>[0,1].some(e=>{const q=tipOf(c,e),d=out(c,e);if(Math.hypot(q[0]-tip[0],q[2]-tip[2])<.6&&d[0]*dir[0]+d[1]*dir[1]<-.7){meets.get(c)[e]="bridge";return true;}return false;}));
    if(straight){meets.get(b)[end]="bridge";continue;}
    const L=length(b.line),from=s=>point(b.line,end?L-s:s).at,gap=s=>Math.min(...near.map(c=>onto(c,from(s)[0],from(s)[2]).over));
    let s=0;while(s>-1.5&&gap(s)>0)s-=.05;while(s<L/2&&gap(s)<0)s+=.05;
    const c=near.reduce((p,q)=>onto(q,from(s)[0],from(s)[2]).over<onto(p,from(s)[0],from(s)[2]).over?q:p),met=onto(c,from(s)[0],from(s)[2]),n=met.past?[met.tx,met.tz]:[-met.tz,met.tx],cos=Math.max(.35,Math.abs(n[0]*dir[0]+n[1]*dir[1]));
    const S=b.steps?s:s-Math.min(2.5,b.half*Math.sqrt(1-cos*cos)/cos)-.3,along=reach(b.line),tail=from(S);let kept=b.line.filter((_,k)=>end?along[k]<L-S-.3:along[k]>S+.3);kept=end?[...kept,tail]:[tail,...kept];
    const lift=met.y-.02-tail[1],K=length(kept),run=Math.min(K,Math.max(8,Math.abs(lift)*14)),far=reach(kept);
    if(!b.steps)kept=kept.map((p,k)=>{const d=end?K-far[k]:far[k];return [p[0],p[1]+lift*Math.max(0,1-d/run),p[2]];});
    b.line=kept;meets.get(b)[end]="bridge";
    if(b.steps){ // broad steps down to the other bridge, which opens its side for them
      const wide=b.steps*.34,all=length(b.line),far=reach(b.line),foot=tipOf(b,1);b.line=[...b.line.filter((_,k)=>far[k]<all-wide-.3),point(b.line,all-wide).at];const top=tipOf(b,1);
      stairs.push({name:b.name,top,foot:[foot[0],met.y,foot[2]],half:b.half-.3,style:"broad"});c.gaps.push([met.s-b.half+.1,met.s+b.half-.1,met.side]);delete b.steps;
    }
  }});
  const edge=(x,z)=>bridges.map(b=>({...onto(b,x,z),b})).reduce((p,q)=>q.over<p.over-1e-6?q:p);
  // A stair is recorded in either direction: its top is the end nearer to a bridge. It starts where its whole width has
  // left the bridge and runs down no steeper than a public stair.
  const flights=spec.stairs.map(s=>{
    let line=cut(join(s.ways)).map(([x,,z])=>[x,0,z]);if(edge(line.at(-1)[0],line.at(-1)[2]).over<edge(line[0][0],line[0][2]).over-.05)line.reverse();
    if(s.aside){const {across}=point(line,1);line=line.map(([x,y,z])=>[x+across[0]*s.aside,y,z+across[1]*s.aside]);}
    const L=length(line),dir=[(line.at(-1)[0]-line[0][0])/L,(line.at(-1)[2]-line[0][2])/L],half=s.width/2;let top=[line[0][0],line[0][2]];
    const corners=(t,w=half+.19)=>[-w,0,w].map(u=>[t[0]-dir[1]*u,t[1]+dir[0]*u]);let d=0;while(d<L&&corners(top).some(([x,z])=>edge(x,z).over<.02)){d+=.05;top=[line[0][0]+dir[0]*d,line[0][2]+dir[1]*d];}
    return {s,dir,half,top,corners,length:L-d};});
  // Flights side by side share one landing, and start on one line.
  const groups=[];for(const f of flights){const g=groups.find(g=>g.some(o=>Math.hypot(o.top[0]-f.top[0],o.top[1]-f.top[1])<3.6&&o.dir[0]*f.dir[0]+o.dir[1]*f.dir[1]>.95));g?g.push(f):groups.push([f]);}
  const landings=groups.map(g=>{
    const d=g[0].dir,front=Math.max(...g.map(f=>f.top[0]*d[0]+f.top[1]*d[1]));for(const f of g){const by=(front-f.top[0]*d[0]-f.top[1]*d[1])/(f.dir[0]*d[0]+f.dir[1]*d[1]);f.top=[f.top[0]+f.dir[0]*by,f.top[1]+f.dir[1]*by];f.length-=by;}
    const hit=edge(...g.reduce((a,f)=>[a[0]+f.top[0]/g.length,a[1]+f.top[1]/g.length],[0,0])),pts=[];
    for(const f of g)for(const b of new Set([hit.b,...f.corners(f.top).map(p=>edge(...p).b)])){const o=onto(b,...f.top),w=f.half+.19,put=(s,u)=>{const {at,across}=point(b.line,Math.max(.02,Math.min(o.L-.02,s)));u=Math.max(.3-b.half,Math.min(b.half-.3,u));pts.push([at[0]+across[0]*u,at[2]+across[1]*u]);},u=o.past?o.u:o.side*b.half,s=o.s<.01?.35:o.s>o.L-.01?o.L-.35:o.s;
      for(const k of [-w,0,w])o.past?put(s,u+k):put(s+k,u);pts.push(...f.corners(f.top));}
    const ring=hull(pts),rails=[];
    ring.forEach((p,i)=>{const q=ring[(i+1)%ring.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(l/.1);let start=null;
      for(let k=0;k<=n;k++){const x=p[0]+(q[0]-p[0])*k/n,z=p[1]+(q[1]-p[1])*k/n,free=edge(x,z).over>.05&&!g.some(f=>within(f.corners(f.top,f.half+.05),x,z,.12));
        if(free&&start===null)start=[x,z];if(start&&(!free||k===n)){if(Math.hypot(x-start[0],z-start[1])>.3)rails.push([...start,x,z]);start=null;}}});
    for(const f of g){
      const run=Math.max(f.length,hit.y/.6);if(run>f.length+.1)notes.push(`stair ${f.s.ways}: ${round(run-f.length)} m longer than recorded, so that it is no steeper than 31 degrees`);
      let back=0;while(back<2.6&&edge(f.top[0]-f.dir[0]*back,f.top[1]-f.dir[1]*back).over>0)back+=.1;
      stairs.push({name:String(f.s.ways[0]),top:[f.top[0],hit.y,f.top[1]],foot:[f.top[0]+f.dir[0]*run,0,f.top[1]+f.dir[1]*run],half:f.half,back:back<2.6?back:.5,style:f.s.style??"plain",...(f.s.moving?{moving:true}:{}),...(f.s.cover?{cover:f.s.cover}:{})});
    }
    return {y:hit.y,ring,rails,style:g[0].s.style??"plain"};});
  // A floor set out by hand where bridges meet at a corner: [{ring, y, style, open, roof, posts}]. `open` are the edges, counted
  // from the first corner, where a landmark's own deck goes on; the others get a railing unless a bridge joins there.
  for(const {open=[],...l} of spec.landings??[]){
    const rails=[];l.ring.forEach((p,i)=>{if(open.includes(i))return;const q=l.ring[(i+1)%l.ring.length],d=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(d/.1);let start=null;
      for(let k=0;k<=n;k++){const x=p[0]+(q[0]-p[0])*k/n,z=p[1]+(q[1]-p[1])*k/n,free=edge(x,z).over>.05;if(free&&start===null)start=[x,z];if(start&&(!free||k===n)){if(Math.hypot(x-start[0],z-start[1])>.3)rails.push([...start,x,z]);start=null;}}});
    landings.push({...l,rails});
  }
  const lifts=(spec.lifts??[]).map(l=>{const hit=edge(...l.at),k=(hit.b.half-.06)/hit.d;return {at:[l.at[0],hit.y,l.at[1]],from:[hit.at[0]+(l.at[0]-hit.at[0])*k,hit.at[1]+(l.at[1]-hit.at[1])*k],...Object.fromEntries(["frame","glass","strips"].filter(n=>l[n]).map(n=>[n,l[n]]))};});
  // Railings open wherever another floor joins; an end that leads nowhere gets a railing across it.
  const floors=[...landings.map(l=>l.ring),...lifts.map(({at,from})=>{const l=Math.hypot(at[0]-from[0],at[2]-from[1]),t=[(at[0]-from[0])/l,(at[2]-from[1])/l],P=(d,u)=>[from[0]+t[0]*d-t[1]*u,from[1]+t[1]*d+t[0]*u];return [P(-1.2,-1.2),P(l,-1.2),P(l,1.2),P(-1.2,1.2)];})];
  const rails=[],meet=(b,x,z)=>bridges.some(c=>c!==b&&onto(c,x,z).over<-.02)||floors.some(r=>within(r,x,z));
  for(const b of bridges){
    const L=length(b.line);
    for(const k of [-1,1]){let start=null;for(let i=0;i<=Math.ceil(L/.1);i++){const s=Math.min(L,i*.1),{at,across}=point(b.line,s),hit=meet(b,at[0]+across[0]*k*(b.half-.1),at[2]+across[1]*k*(b.half-.1));if(hit&&start===null)start=s;if(start!==null&&(!hit||s===L)){b.gaps.push([start-.12,s+.12,k]);start=null;}}}
    for(const end of [0,1])if(!meets.get(b)[end]&&!b.joins?.includes(end)&&!b.awaits?.[end]){
      const {at,across}=point(b.line,end?L:0),d=out(b,end),steps=[.4,1.2,2.4].map(q=>[at[0]+d[0]*q,at[2]+d[1]*q]),built=steps.some(([x,z])=>cover.has(Math.floor(x)+","+Math.floor(z))),
        house=!built&&blocks.find(r=>r[1]<at[1]+2&&r[2]>at[1]+1&&steps.some(([x,z])=>inside(r[8][0].flatMap((v,i)=>i%2?[]:[[v/10,r[8][0][i+1]/10]]),x,z))),where=`${b.name}: its ${end?"end":"start"} at ${at[0].toFixed(1)}, ${at[2].toFixed(1)}`;
      if(house&&!b.shut?.includes(end)&&!b.doors?.some(v=>v[0]===end)&&!b.through?.includes(end))blind.push(`${where} stops at a wall of ${house[0]}; give it \`doors\`, or list it in \`through\` where the building is drawn open`);
      if((built||house)&&!b.shut?.includes(end))continue;
      if(!b.shut?.includes(end)&&!floors.some(r=>Math.min(...r.map(([x,z])=>Math.hypot(x-at[0],z-at[2])))<b.half+1.2))blind.push(`${where} leads nowhere; carry it on, or list it in \`shut\` and say why in the notes`);
      let start=null;const n=Math.ceil(b.half*20-2);
      for(let i=0;i<=n;i++){const u=-b.half+.1+(2*b.half-.2)*i/n,x=at[0]+across[0]*u,z=at[2]+across[1]*u,free=!meet(b,x-d[0]*.1,z-d[1]*.1);if(free&&start===null)start=[x,z];if(start&&(!free||i===n)){if(Math.hypot(x-start[0],z-start[1])>.3)rails.push([b.kind,at[1],...start,x,z]);start=null;}}
    }
    b.gaps=b.gaps.map(g=>g.map(round));
  }
  const tidy=v=>typeof v==="number"?round(v):Array.isArray(v)?v.map(tidy):v&&typeof v==="object"?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,tidy(x)])):v;
  // Columns go where there is ground for them.
  const solid=(px,pz)=>blocks.some(([,foot,,,,,,,rings])=>foot<3&&inside(rings[0].flatMap((v,i)=>i%2?[]:[[v/10,rings[0][i+1]/10]]),px,pz))||cover.has(Math.floor(px)+","+Math.floor(pz));
  for(const b of bridges){
    const L=length(b.line);b.columns=[];
    const spread=b.kind==="four-seasons"||b.kind==="mall-link"?[-.55*b.half,.55*b.half]:b.kind==="chater"?[-.55*b.half,.55*b.half]:b.kind==="world-wide"?[-1.05,1.05]:[0];
    const free=(s,u)=>spread.every(v=>{const {at:[x,,z],across}=point(b.line,s),px=x+across[0]*(u+v),pz=z+across[1]*(u+v),to=offRoad([px,pz],streets);return to&&Math.hypot(to[0]-px,to[1]-pz)<.1&&!solid(px,pz)&&!stands.some(([a,c,r])=>Math.hypot(a-px,c-pz)<r+1);});
    if(b.every)for(let s=Math.min(b.every/2,L/2);s<L;s+=b.every){
      let best=null;for(let d=0;d<=b.every*.45&&!best;d+=.5)for(const u of spread.length>1?[0]:[0,.5,-.5,1,-1,1.5,-1.5])for(const k of [1,-1]){if(!best&&s+d*k>.8&&s+d*k<L-.8&&free(s+d*k,u))best=[round(s+d*k),u];}
      if(best)b.columns.push(best);else notes.push(`${b.name}: no room for a column near ${point(b.line,s).at.map(Math.round).join(", ")}`);
    }
    b.line=b.line.map(p=>p.map(round));delete b.every;delete b.joins;delete b.shut;delete b.through;
    if(b.awaits&&b.doors){b.doors=b.doors.filter(([end])=>!b.awaits[end]);if(!b.doors.length)delete b.doors;}delete b.awaits; // the landmark draws that door
  }
  // `"ends":"unchecked"` in the list: an area made before these two questions were asked; they are told, not enforced.
  const roads=stranded(stairs,streets),feet=stranded(stairs,streets,tarmac(ctx.HK_GROUND_DATA?.[id])).filter(t=>!roads.includes(t)),late=spec.ends==="unchecked";if(late)notes.unshift(...blind,...feet);
  // The same questions put to the finished drawing, with every building, landmark and lamp around it.
  const drawn=await walkEnds(id,JSON.parse(JSON.stringify({bridges,stairs:tidy(stairs),landings:tidy(landings),rails:tidy(rails),lifts:tidy(lifts)})),spec);if(late)notes.unshift(...drawn);
  const wrong=[...(late?[]:drawn),...roads,...(late?[]:[...blind,...feet]),...clashes(bridges,decks,blocks),...loose({bridges,stairs,lifts,landings},decks,stands,blocks)];
  if(wrong.length){console.log("Not written. These cannot be right:\n  "+wrong.join("\n  "));process.exit(1);}
  await writeFile(path.join(source,`districts/ground/${id}-walkways.js`),`// Raised footways of ${id}: lines from OpenStreetMap (© OpenStreetMap contributors, ODbL); designs, widths and levels as\n// explained in docs/walkways.md. Metres east, up and south; columns are [metres along, metres across].\n// Written by tools/walkways.mjs.\n(window.HK_WALKWAYS??={})["${id}"]={\nbridges:[\n${bridges.map(b=>JSON.stringify(b)).join(",\n")}],\nstairs:[\n${stairs.map(s=>JSON.stringify(tidy(s))).join(",\n")}],\nlandings:[\n${landings.map(l=>JSON.stringify(tidy(l))).join(",\n")}],\nrails:${JSON.stringify(tidy(rails))},\nlifts:${JSON.stringify(tidy(lifts))}};\n`);
  console.log(`${bridges.length} bridges, ${Math.round(bridges.reduce((s,b)=>s+length(b.line),0))} m, ${stairs.length} stairs, ${lifts.length} lifts written`);
  if(notes.length)console.log("look at:\n  "+notes.join("\n  "));
}
if(process.argv[1]===fileURLToPath(import.meta.url))await main();
