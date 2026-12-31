// Parts that are drawn from figures read off a photograph: shopfront, railing, lettering (docs/props.md). They refuse what cannot be
// built, no two of their faces fight for one plane, nothing hangs in the air, and they stay light.
import assert from "node:assert/strict";
import test from "node:test";
import {atlasContext} from "./sandbox.mjs";

const context=async(kinds,tier="close")=>{const ctx=await atlasContext();await ctx.HK_LOADER.loadProps(["street",...kinds],tier);return ctx;};
const count=meshes=>meshes.reduce((n,m)=>n+(m.geometry.index?.count??m.geometry.attributes.position.count)/3*(m.isInstancedMesh?m.count:1),0);

// Every triangle with its corners, colour and mesh, in metres.
function triangles(T,meshes){
  const out=[],v=new T.Vector3(),one=new T.Matrix4();
  for(const m of meshes){const {position:p,color:c}=m.geometry.attributes,ix=m.geometry.index;m.updateMatrixWorld(true);
    for(let k=0;k<(m.isInstancedMesh?m.count:1);k++){if(m.isInstancedMesh)m.getMatrixAt(k,one);for(let i=0;i<(ix?.count??p.count);i+=3){const t=[0,1,2].map(j=>ix?ix.getX(i+j):i+j);
      out.push({p:t.map(j=>{v.fromBufferAttribute(p,j);if(m.isInstancedMesh)v.applyMatrix4(one);return v.applyMatrix4(m.matrixWorld).toArray();}),c:c?[c.getX(t[0]),c.getY(t[0]),c.getZ(t[0])].map(x=>x.toFixed(3)).join():"",mesh:m.name,face:`${m.name}${k}:${Math.min(...t)}`});}}}
  return out;
}
const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
// Area two triangles share, both drawn on one plane.
function shared(a,b){
  const area=q=>q.reduce((s,p,i)=>{const n=q[(i+1)%q.length];return s+p[0]*n[1]-n[0]*p[1];},0)/2;if(area(b)<0)b=[...b].reverse();let q=a;
  for(let i=0;i<3&&q.length;i++){const [p,n]=[b[i],b[(i+1)%3]],side=v=>(n[0]-p[0])*(v[1]-p[1])-(n[1]-p[1])*(v[0]-p[0]),out=[];
    q.forEach((v,j)=>{const w=q[(j+1)%q.length],s=side(v),t=side(w);if(s>=0)out.push(v);if(s*t<0)out.push(v.map((x,m)=>x+(w[m]-x)*s/(s-t)));});q=out;}
  return q.length<3?0:Math.abs(area(q));
}
// Faces of different colours or materials that look the same way from one plane: they flicker as the camera moves.
export function fighting(T,meshes,{near=.0025,least=2e-4}={}){
  const planes=new Map(),found=[];
  for(const t of triangles(T,meshes)){const n=cross(sub(t.p[1],t.p[0]),sub(t.p[2],t.p[0])),l=Math.hypot(...n);if(l<1e-6)continue;t.n=n.map(v=>v/l);t.d=dot(t.n,t.p[0]);const key=t.n.map(v=>Math.round(v*100)).join();if(!planes.has(key))planes.set(key,[]);planes.get(key).push(t);}
  for(const list of planes.values()){
    list.sort((a,b)=>a.d-b.d);const n=list[0].n,u=(()=>{const a=cross(n,Math.abs(n[1])>.7?[1,0,0]:[0,1,0]),l=Math.hypot(...a);return a.map(v=>v/l);})(),w=cross(n,u);
    for(const t of list){t.q=t.p.map(p=>[dot(p,u),dot(p,w)]);t.box=[0,1].flatMap(k=>[Math.min(...t.q.map(p=>p[k])),Math.max(...t.q.map(p=>p[k]))]);}
    for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length&&list[j].d-list[i].d<near;j++){const [a,b]=[list[i],list[j]];if(a.face===b.face||a.mesh===b.mesh&&a.c===b.c)continue;
      if(a.box[0]>=b.box[1]||b.box[0]>=a.box[1]||a.box[2]>=b.box[3]||b.box[2]>=a.box[3])continue;const s=shared(a.q,b.q);if(s>least)found.push({s,mesh:[a.mesh,b.mesh],at:a.p[0].map(v=>+v.toFixed(2)),n:a.n.map(v=>+v.toFixed(2)),c:[a.c,b.c]});}
  }
  return found.sort((a,b)=>b.s-a.s);
}
// Groups of faces that touch nothing else: whatever hangs in the air. `grounded` says which of them may stand alone.
export function floating(T,meshes,{reach=.01,grounded=()=>false}={}){
  const list=triangles(T,meshes),parent=list.map((_,i)=>i),find=i=>{while(parent[i]!==i)i=parent[i]=parent[parent[i]];return i;},cells=new Map(),S=.25;
  list.forEach((t,i)=>{t.lo=[0,1,2].map(k=>Math.min(...t.p.map(p=>p[k]))-reach/2);t.hi=[0,1,2].map(k=>Math.max(...t.p.map(p=>p[k]))+reach/2);
    const tried=new Set();for(let x=Math.floor(t.lo[0]/S);x<=t.hi[0]/S;x++)for(let y=Math.floor(t.lo[1]/S);y<=t.hi[1]/S;y++)for(let z=Math.floor(t.lo[2]/S);z<=t.hi[2]/S;z++){const key=x+","+y+","+z,c=cells.get(key)??cells.set(key,[]).get(key);
      for(const j of c){if(tried.has(j))continue;tried.add(j);const o=list[j];if([0,1,2].every(k=>t.lo[k]<=o.hi[k]&&o.lo[k]<=t.hi[k]))parent[find(i)]=find(j);}c.push(i);}});
  const groups=new Map();list.forEach((t,i)=>{const r=find(i),g=groups.get(r)??groups.set(r,{n:0,lo:[...t.lo],hi:[...t.hi],mesh:t.mesh}).get(r);g.n++;for(let k=0;k<3;k++){g.lo[k]=Math.min(g.lo[k],t.lo[k]);g.hi[k]=Math.max(g.hi[k],t.hi[k]);}});
  const all=[...groups.values()].sort((a,b)=>b.n-a.n);return all.filter((g,i)=>i>0&&!grounded(g)).map(g=>({...g,lo:g.lo.map(v=>+v.toFixed(2)),hi:g.hi.map(v=>+v.toFixed(2))}));
}
const sound=(meshes,name)=>{for(const m of meshes)for(const [k,a] of Object.entries(m.geometry.attributes))assert(a.array.every(Number.isFinite),`${name}: ${m.name} has a ${k} that is no number`);};

// ---- shopfront
const SHOP={width:5,head:2.7,bays:["glass",["door",1.6],"glass"],sells:"clothes"};
test("a shopfront refuses what no photograph can show",async()=>{
  const {plan}=(await context(["shopfront"])).HK_PROPS.shopfront,bad=[[{width:null},/width is 0.8 to 30/],[{head:1.7},/head is 1.9/],[{bays:null},/from left to right/],[{bays:["glas"]},/"glass" or "door"/],[{bays:[["glass",2],["door",1]]},/take 3.00 of 5/],[{bays:[["glass",4.9],"door"]},/too little/],
    [{bays:["wall","wall"]},/is a wall/],[{bays:["glass",["door",.5]]},/door bay is 0.7/],[{sells:null},/say what it sells/],[{sells:"cars"},/sells is/],[{sill:2.5},/sill is 0/],[{transom:1.2},/transom, above the pavement, is 1.9/],[{floor:.45},/need a setback of at least 0.72/],
    [{floor:1.2,setback:3},/nobody gets in/],[{frame:"black"},/frame is a colour/],[{tones:["#ffffff"]},/at least two/],[{figures:2,window:"cases"},/dummies/],[{window:"figures"},/dummies/],[{fascia:{}},/fascia.height is 0.1/],[{fascia:{height:.5,colour:"red"}},/fascia.colour/],[{colour:"#000000"},/no option "colour"/],[{at:[1,2]},/point/],[{lit:1},/lit is true/],[{stands:0},/stands is false/],[{window:"cases",depth:.55},/need a depth of 0.62/],[{ceiling:2},/ceiling, above the pavement, is 2.7/],
    ...[[{what:"poster"},/what is one of panel/],[{what:"panel",on:"door"},/on is/],[{what:"panel",on:"glass",at:[0]},/its place/],[{what:"panel",on:"glass",at:[0,2],size:[1,.3]},/colour is its colour/],[{what:"panel",on:"glass",at:[0,2.6],size:[1,.4],colour:"#ee8a2a"},/reaches from/],[{what:"panel",on:"back",at:[2.3,2],size:[1,.3],colour:"#ee8a2a"},/does not fit/],[{what:"box",at:[0,3.8],size:[1,1,.5],colour:"#ee8a2a"},/outside the room/],[{what:"shelves",on:"left",at:[1,.2],size:[1,2],sells:"books"},/colours of these goods/]].map(([q,why])=>[{own:[q]},why])];
  for(const [o,why] of bad)assert.throws(()=>plan({...SHOP,...o}),why,JSON.stringify(o));
  const P=(await context(["shopfront"],"map")).HK_PROPS,set=P.shopfront({});set(SHOP);assert.throws(()=>set.finish(),/close tier/);assert.throws(()=>P.shopfront({},"map").finish(),/no shop/);assert.throws(()=>P.shopfront({width:3}),/belongs to a shop/);
});

const OWN=[{what:"panel",on:"glass",at:[-1.6,2.1],size:[.4,.3],colour:"#ee8a2a"},{what:"panel",on:"back",at:[0,2.4],size:[2,.4],colour:"#ffffff",lit:true,out:.4,paint:c=>c.fillRect(0,0,9,9)},{what:"box",at:[1.5,1],size:[.4,1,.4],colour:"#b0242c"},{what:"shelves",on:"left",at:[2,0],size:[2.4,2],sells:"medicine",tones:["#2f3a5c"],rows:6},{what:"rail",on:"right",at:[2,1.7],size:[1.6,.8],tones:["#23262b"]},{what:"rail",on:"floor",at:[0,2],size:[1.2,.9],tones:["#6d4c86"]},{what:"shelves",on:"floor",at:[-.4,1],size:[1,1.3],sells:"books",tones:["#aa3322","#eeeeee"]}];
test("no strong colour comes from the part itself",async()=>{
  const ctx=await context(["shopfront","railing","lettering"]),P=ctx.HK_PROPS,T=ctx.THREE,hk=ctx.makeHKFinishes(new T.Group(),undefined);
  for(const sells of P.shopfront.SELLS){const set=P.shopfront({hk,seed:5});set({...SHOP,sells,light:"cool",bays:["glass","open"],window:sells==="nothing"?"nothing":undefined??null,figures:0});
    for(const m of set.finish()){const c=m.geometry.attributes.color;for(let i=0;i<c.count;i++){const v=[c.getX(i),c.getY(i),c.getZ(i)].map(x=>1.055*Math.max(x,.0001)**(1/2.4)-.055),hi=Math.max(...v),lo=Math.min(...v);assert(hi-lo<=.27*Math.max(hi,.5),`${sells}, ${m.name}: a face of ${v.map(x=>x.toFixed(2))}`);}}}
});

test("shopfronts of every trade are sound, still and light",async()=>{
  const ctx=await context(["shopfront"]),P=ctx.HK_PROPS,T=ctx.THREE,hk=ctx.makeHKFinishes(new T.Group(),undefined),fascia={height:.6,out:.2,under:"spots"};
  const shops=[...P.shopfront.SELLS.map(sells=>({...SHOP,sells,fascia})),{...SHOP,figures:5,sill:.4,transom:2.2,frameWidth:.04,lamps:"tubes",fascia:{height:.5,under:"strip"}},{...SHOP,sells:"medicine",window:"cases",frameWidth:0,header:"#d9622c",cards:"#ef8b2c",lamps:"panels",ceiling:3},
    {...SHOP,width:7.5,sells:"bags",floor:.32,setback:.8,grid:[3,2],bays:["wall","glass","open","shutter"],lamps:"pendants"},{...SHOP,width:3,depth:1.2,bays:["glass"],sells:"shoes",window:"cases"},{...SHOP,sells:"clothes",depth:.62,sill:.3,lit:true,cards:"#ee7f2a"},{...SHOP,sells:"books",window:"table",stock:.4,depth:9},{...SHOP,bays:["shutter"]},{...SHOP,sells:"nothing",own:OWN}];
  for(const o of shops){
    const set=P.shopfront({hk,seed:3}),name=`${o.sells} ${JSON.stringify(o.bays)}`;set(o);const m=set.finish(),n=count(m);sound(m,name);
    assert(m.length<=(o.own?5:4)&&n<=2500*o.width+2000,`${name}: ${n} triangles in ${m.length} draws`);
    const f=fighting(T,m.filter(x=>x.name!=="shopfront_glass"));assert.equal(f.length,0,`${name}: ${f.length} pairs of faces in one plane, such as ${JSON.stringify(f.slice(0,3))}`);
    const air=floating(T,m);assert.equal(air.length,0,`${name}: hanging in the air: ${JSON.stringify(air.slice(0,3))}`);
    const far=P.shopfront({hk},"map");far(o);const flat=far.finish();assert(flat.length===1&&count(flat)<=60,`${name}: ${count(flat)} triangles on the map`);
  }
  // Its own faces keep clear of the wall round it: that wall stands in the plane of the front and ends at the opening.
  const wall=new T.Mesh(new T.BoxGeometry(2,3.4,8),new T.MeshBasicMaterial());wall.name="wall";
  for(const o of [{},{floor:.35,steps:"none"},{floor:.3,setback:.8}]){const s=P.shopfront({hk,seed:3});s({...SHOP,...o,fascia});const m=s.finish().filter(x=>x.name!=="shopfront_glass");for(const [x,y,z] of [[3.5,1.7,-4],[-3.5,1.7,-4],[2.5,(o.floor??0)/2-1.7,-4]]){wall.position.set(x,y,z);const f=fighting(T,[...m,wall]).filter(p=>p.mesh.includes("wall"));if(y>0||o.steps)assert.equal(f.length,0,`${JSON.stringify(o)} against the wall: ${JSON.stringify(f.slice(0,2))}`);}}
  // Through every pane and every open door one sees the room, never past it.
  const set=P.shopfront({hk,seed:3}),ray=new T.Raycaster();set({...SHOP,sells:"nothing",ceiling:3.2});const room=set.finish().filter(x=>x.name!=="shopfront_glass");
  for(const x of [-2.3,-1,0,1.4,2.3])for(const y of [.3,1.4,2.5])for(const eye of [[-6,1.6,3],[0,1.6,4],[5,1.6,1.5],[1,.4,.8],[x,1.6,1.2]]){const from=new T.Vector3(...eye);ray.set(from,new T.Vector3(x,y,-.12).sub(from).normalize());assert(ray.intersectObjects(room).length,`the room is open to the sky, seen from ${eye} through ${x}, ${y}`);}
  // Placed and turned by the caller; the same seed gives the same shop.
  const place=()=>{const s=P.shopfront({hk,seed:"a"}),p=s({...SHOP,at:[10,2,5],turn:Math.PI/2,fascia});return [p,s.finish()];},[p,a]=place(),[,b]=place(),box=new T.Box3();for(const m of a)box.expandByObject(m);
  assert(Math.abs(box.max.x-10.2)<.02&&Math.abs(box.min.y-2)<.02&&Math.abs(box.max.z-7.5)<.01,"the front looks to +X after a quarter turn");assert.deepEqual([...p.place(p.fascia.middle)].map(v=>+v.toFixed(3)),[10.2,5,5]);assert.deepEqual([...a[2].geometry.attributes.position.array],[...b[2].geometry.attributes.position.array]);
});

// ---- railing
const RAIL={path:[[0,0,0],[6,0,0]],height:1.1,infill:"bars",posts:1.5,fixings:"plates"};
const RUNS=[RAIL,{...RAIL,infill:"glass",fixings:"none",posts:0,top:.1,topShape:"flat"},{...RAIL,infill:"none",rails:[.2,.6],postShape:"round",ends:"down",finish:"steel",colour:"#a9aca9"},{...RAIL,infill:"glass",gap:.1,fixings:["plates","clamps"],topShape:"flat",top:.1,finish:"steel",handrail:.9},{...RAIL,infill:"mesh",gap:.1,fixings:"clamps",post:.06},{...RAIL,infill:"solid",gap:0,fixings:"none",panel:"#c8c4ba",postShape:"flat",post:.06},
  {...RAIL,infill:"glass",fixings:"channel",posts:0,topShape:"none",handrail:.9,handrailSide:-1},{...RAIL,infill:"glass",fixings:"channel",posts:0,top:.06,path:[[0,0,0],[4,0,0],[4,0,3]]},{...RAIL,path:[[0,0,0],[4,0,0],[4,0,3],[0,0,3]],closed:true},{...RAIL,path:[[0,0,0],[2,0,0],...[1,2,3,4,5].map(i=>[2+2*Math.sin(i*Math.PI/10),0,2-2*Math.cos(i*Math.PI/10)]),[4,0,5]]},
  {...RAIL,path:[[0,0,0],[2,0,0],[4.7,1.5,0],[7,1.5,0]],risers:[0,9,0]},{...RAIL,infill:"none",postShape:"round",finish:"steel",ends:"down",posts:2,path:[[0,1.5,0],[2.7,0,0]],risers:9,handrail:.8},{...RAIL,infill:"glass",gap:.04,fixings:"none",path:[[0,0,0],[6,.5,0]]},{...RAIL,infill:"mesh",gap:.08,ends:["wall","post"],path:[[0,1,0],[3,0,2],[3,0,6]]}];
test("a railing refuses what cannot stand",async()=>{
  const {plan}=(await context(["railing"])).HK_PROPS.railing,bad=[[{path:[[0,0,0]]},/two points or more/],[{path:[[0,0],[1,0]]},/point \[x, y, z\]/],[{height:null},/give the height/],[{height:5},/height is 0.3 to 3/],[{infill:null},/say what fills it/],[{infill:"wood"},/infill is/],[{posts:null},/distance between them/],[{posts:0},/only glass or solid/],[{fixings:null},/fixings is what shows/],[{fixings:"clamps"},/clamps hold panels/],[{infill:"glass"},/gap is the opening/],[{infill:"glass",posts:0},/fixings is "none" or "channel"/],[{infill:"glass",posts:0,fixings:null},/what the glass stands in/],[{finish:"brass"},/finish is/],
    [{path:[[0,0,0],[1,2,0]]},/climbs at 63 degrees/],[{path:[[0,0,0],[3,1.5,0]],risers:4},/a riser is 0.08 to 0.23/],[{path:[[0,0,0],[3,0,0],[.1,0,0]]},/turns back on itself/],[{path:[[0,0,0],[0,2,0]]},/no length on the floor plan/],[{rails:[1.2]},/rails\[0\] is/],[{rails:[]},/bars need a rail/],[{ends:"loop"},/ends is/],[{ends:"down",topShape:"flat"},/only a round top rail/],[{topShape:"none"},/does without a top rail/],[{colour:"grey"},/colour is a colour/],[{spacing:2},/no option "spacing"/]];
  for(const [o,why] of bad)assert.throws(()=>plan({...RAIL,...o}),why,JSON.stringify(o));
  const P=(await context(["railing"],"map")).HK_PROPS,set=P.railing({});set(RAIL);assert.throws(()=>set.finish(),/close tier/);assert.throws(()=>P.railing({height:1}),/belongs to a run/);
});

test("railings stand on the floor, close at their ends and stay light",async()=>{
  const ctx=await context(["railing"]),P=ctx.HK_PROPS,T=ctx.THREE,hk=ctx.makeHKFinishes(new T.Group(),undefined);
  for(const o of RUNS){
    const set=P.railing({hk}),name=JSON.stringify(o),p=set(o),m=set.finish(),n=count(m);sound(m,name);assert(m.length<=4&&n<=320*p.total+700,`${name}: ${n} triangles in ${m.length} draws`);
    const f=fighting(T,m);assert.equal(f.length,0,`${name}: ${f.length} pairs of faces in one plane, such as ${JSON.stringify(f.slice(0,3))}`);
    const air=floating(T,m);assert.equal(air.length,0,`${name}: hanging in the air: ${JSON.stringify(air.slice(0,3))}`);
    // Every post reaches the floor or the tread under it, and nothing goes below; the top is where the photograph puts it.
    const all=triangles(T,m).flatMap(t=>t.p);for(const q of p.stands){const near=all.filter(v=>Math.hypot(v[0]-q.at[0],v[2]-q.at[2])<p.post);assert(Math.abs(Math.min(...near.map(v=>v[1]))-q.floor)<.002,`${name}: a post at ${q.at} ends off its floor of ${q.floor}`);}
    const top=Math.max(...all.map(v=>v[1])),floor=Math.max(...p.path.map(q=>q[1]));assert(Math.abs(top-floor-p.height)<(p.ends.includes("down")?.08:.03),`${name}: top at ${top}`);
    const gaps=p.stands.slice(1).map((q,i)=>q.t-p.stands[i].t);if(o.posts)assert(Math.max(...gaps)<o.posts*1.5,`${name}: ${Math.max(...gaps)} between posts`);
    const map=P.railing({hk},"map");map(o);const flat=map.finish();assert(flat.length===1&&count(flat)<=60*p.legs.length+8*p.stands.length,`${name}: ${count(flat)} triangles on the map`);
  }
  // With no fixings nothing but posts, rails and panels is drawn, and the glass runs up into the rail. The metal is whatever the caller hands in.
  const parts=o=>{const s=P.railing({hk});s({...RAIL,infill:"glass",gap:.05,...o});return s.finish();},bare=parts({fixings:"none"}),held=parts({fixings:["plates","clamps"]}),pick=(m,k)=>m.find(x=>x.name==="railing_"+k),top=m=>{m.geometry.computeBoundingBox();return m.geometry.boundingBox;};
  assert(count([pick(bare,"paint")])<count([pick(held,"paint")])-100);assert(top(pick(bare,"glass")).max.y>1.1-.05,"glass up to the rail");
  const brass=new T.MeshStandardMaterial(),own=pick(parts({fixings:"none",finish:brass}),"own");assert(own.material===brass&&!own.geometry.attributes.ink&&!own.geometry.attributes.color);
  // On stairs each post stands on a tread of its own, not on the slope between them.
  const p=P.railing.plan(RUNS[10]);for(const q of p.stands.filter(q=>q.leg.n&&!q.corner)){const k=q.floor/(1.5/9);assert(Math.abs(k-Math.round(k))<1e-6&&q.floor<=q.at[1]+1e-6&&q.at[1]-q.floor<1.5/9,`a post at ${q.at} on ${q.floor}`);}
});

// ---- lettering
const LINE={text:"STAR HOUSE",font:"Georgia,serif",height:.5,colour:"#efece2",depth:.08};
const LINES=[LINE,{...LINE,off:.05,light:"halo",round:.04},{...LINE,finish:"steel",off:.03,side:"#4d4741"},{...LINE,text:"大藥房",vertical:true,height:1.8,light:"face",board:{width:.8,height:2.2,depth:.2,colour:"#b3242c",both:true}},{...LINE,depth:0,board:{width:8,height:.8,colour:"#1f5fae",lit:true}}];
test("lettering refuses what no sign says",async()=>{
  const {plan}=(await context(["lettering"])).HK_PROPS.lettering,bad=[[{text:""},/letter for letter/],[{font:null},/typeface nearest/],[{height:null},/that of the ink/],[{height:30},/height is 0.015 to 20/],[{colour:null},/face of the letters/],[{depth:-1},/depth is/],[{depth:0,off:.1},/stand off from the wall/],[{depth:.01,light:"halo"},/light behind the letters/],[{light:"neon"},/light is/],[{board:{width:1,height:1,colour:"#ffffff"}},/board.width is/],[{board:{width:9,height:.2,colour:"#ffffff"}},/board.height is/],[{size:2},/no option "size"/],[{round:.5},/round is 0 to 0.15/],[{shade:2},/shade is/],[{vertical:1},/true or false/]];
  for(const [o,why] of bad)assert.throws(()=>plan({...LINE,...o}),why,JSON.stringify(o));
  // Rounder strokes are part of the ink: the height asked for stays, the letters grow in the box.
  const thin=plan(LINE),thick=plan({...LINE,round:.1});assert(thick.lay.swell>0&&thin.lay.swell===0&&thick.height===thin.height&&thick.lay.box[0]<thin.lay.box[0]);
});

test("letters are cut the right way round, sound and light",async()=>{
  const ctx=await context(["lettering"]),P=ctx.HK_PROPS,T=ctx.THREE,hk=ctx.makeHKFinishes(new T.Group(),undefined),area=l=>l.reduce((s,p,i)=>{const q=l[(i+1)%l.length];return s+p[0]*q[1]-q[0]*p[1];},0)/2;
  // A ring of 20 by 20 with a hole of 8 by 8 and a dot apart from it: three loops, the hole running the other way, sizes to half a pixel.
  const w=40,h=30,a=new Uint8Array(w*h),fill=(x0,x1,y0,y1,v)=>{for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)a[y*w+x]=v;};fill(4,24,4,24,255);fill(10,18,10,18,0);fill(30,34,5,9,255);
  const loops=P.lettering.trace(a,w,h).map(area).sort((p,q)=>p-q);assert.equal(loops.length,3);for(const [got,want] of loops.map((v,i)=>[Math.abs(v),[400,16,64][i]]))assert(Math.abs(got-want)<1,`${got} for ${want}`);assert(Math.sign(loops[0])===Math.sign(loops[1])&&Math.sign(loops[2])!==Math.sign(loops[0]),"a hole runs the other way");
  for(const o of LINES){
    const set=P.lettering({hk}),name=JSON.stringify(o),p=set(o),m=set.finish(),solid=m.filter(x=>x.name!=="lettering_shade"),n=count(m);sound(m,name);assert(m.length<=4&&n<=900*[...o.text].length+20,`${name}: ${n} triangles in ${m.length} draws`);
    const f=fighting(T,solid);assert.equal(f.length,0,`${name}: ${JSON.stringify(f.slice(0,3))}`);
    // Every piece reaches the surface it is fixed to, by its back or by a pin; the ink has the size that was asked for.
    const back=o.board?.depth??(o.board?.1:0),air=floating(T,solid,{reach:.009,grounded:g=>g.lo[2]<=back+.01||g.hi[2]>=-.02&&o.board?.both});assert.equal(air.length,0,`${name}: hanging in the air: ${JSON.stringify(air.slice(0,2))}`);
    const box=new T.Box3();for(const t of triangles(T,solid))if(t.p.every(v=>Math.abs(v[2]-p.face)<1e-4))for(const v of t.p)box.expandByPoint(new T.Vector3(...v));assert(Math.abs(box.max.y-box.min.y-o.height)<o.height*.06,`${name}: ink ${box.max.y-box.min.y} high`);
    const map=P.lettering({hk},"map");map(o);const flat=map.finish();assert(flat.length===1&&count(flat)<=4,"the map draws a picture");
  }
  // A gap towards the end of the line stays on the right of whoever reads it, on a wall that looks to +X as on one that looks to +Z.
  const set=P.lettering({hk}),gap=turn=>{set({...LINE,text:"AAA A",turn});const [m]=set.finish(),v=triangles(T,[m]).flatMap(t=>t.p.map(q=>turn?-q[2]:q[0])),W=Math.max(...v),bins=[.1,.3,.5,.7,.9].map(k=>v.some(x=>Math.abs(x-(-W+2*W*k))<W*.17));return bins.join();};
  assert.equal(gap(0),"true,true,true,false,true");assert.equal(gap(Math.PI/2),"true,true,true,false,true");
  // A lit sign has neither dark sides nor a shadow unless they are asked for; the face and the sides may be the landmark's own metal.
  const names=o=>{const s=P.lettering({hk});s({...LINE,...o});return s.finish().map(m=>m.name).sort().join();},metal=new T.MeshStandardMaterial();
  assert.equal(names({light:"face"}),"lettering_lit");assert.equal(names({light:"face",side:"#0d6a6a"}),"lettering_lit");assert.equal(names({light:"face",sideFinish:"paint",side:"#222222"}),"lettering_lit,lettering_paint");assert.equal(names({shade:0}),"lettering_paint");assert.equal(names({finish:metal,side:"#222222"}),"lettering_own,lettering_paint,lettering_shade");assert.equal(names({finish:metal,sideFinish:metal}),"lettering_own,lettering_shade");
  assert.throws(()=>P.lettering.plan({...LINE,shade:2}),/shade is/);
});
