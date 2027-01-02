import test from "node:test";
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {mkdtemp,readFile,readdir,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import path from "node:path";
import vm from "node:vm";
import {atlasContext} from "./sandbox.mjs";
import {root,source} from "./registry.mjs";
import {flickerReport} from "./flicker.mjs";
import {allowed,beside,carrier,covered,doubts,finishes,inside,unread,landmarkCover,offRoad,onTar,sideDoubts,sortOf} from "./blocks.mjs";
import {clashes,loose,stranded,tarmac} from "./walkways.mjs";
import {badEnds,faces,walkEnds} from "./walk-ends.mjs";
import {landmarkViews} from "./street.mjs";

const read=async name=>{const ctx=vm.createContext({});ctx.window=ctx;vm.runInContext(await readFile(path.join(source,name),"utf8"),ctx);return ctx;};

test("every street surface names the scripts that build it",async()=>{
  const {HK_STREETS,HK_FAR_SCRIPTS,HK_STREET_PIECE}=await read("districts/streets.js"),files=await readdir(path.join(source,"districts/ground"));
  assert(HK_STREETS.length);
  const named=new Set(HK_STREETS.flatMap(street=>[...street.scripts,...street.planting??[]]).concat(HK_FAR_SCRIPTS,HK_STREET_PIECE));
  assert.deepEqual([...named].sort(),files.map(name=>"districts/ground/"+name).sort());
  for(const {box,coordinates} of HK_STREETS) assert(box[0]<box[2]&&box[1]<box[3]&&coordinates.length===2);
});

test("the shore of each surface runs across the whole of its box, so that no land is left as sea",async()=>{
  const {HK_STREETS}=await read("districts/streets.js");
  for(const {id,box,scripts} of HK_STREETS){
    const ctx=await atlasContext();await ctx.HK_LOADER.files(scripts);const x=ctx.HK_GROUND_DATA[id].coast.flat().map(p=>p[0]/10);
    if(x.length)assert(Math.min(...x)<=box[0]&&Math.max(...x)>=box[2],`${id}: the shore runs from ${Math.min(...x)} to ${Math.max(...x)}, the box from ${box[0]} to ${box[2]}`);
  }
});

test("the ordinary buildings and street trees of each surface build, and leave the landmarks alone",async()=>{
  const {HK_STREETS}=await read("districts/streets.js");
  for(const {id,coordinates,box,blocks,scripts,planting=[],props=[]} of HK_STREETS.filter(street=>street.blocks)){
    const ctx=await atlasContext(),T=ctx.THREE;
    await ctx.HK_LOADER.loadProps(props,"close");await ctx.HK_LOADER.files([...scripts,...planting]);
    const data=ctx.HK_BLOCK_DATA[id],within=([x0,z0,x1,z1],x,z)=>x>=x0-1&&x<=x1+1&&z>=z0-1&&z<=z1+1;
    assert(data.length>50);
    for(const [key,foot,top,floors,kind,wall,glass,roof,rings] of data){
      assert(top>foot&&top<260&&floors>=1&&[0,1,2,3,4,5].includes(kind),`${key}: foot, top, floors and kind`);
      for(const colour of [wall,glass,roof]) assert(/^[0-9a-f]{6}$/.test(colour),`${key}: colour`);
      for(const ring of rings) assert(ring.length>=6&&ring.length%2===0&&ring.every(Number.isInteger),`${key}: outline`);
    }
    // Real streets are not one colour: many buildings sharing a wall colour means it was a default, not read from evidence.
    const tints=new Map();for(const [key,,,,,wall] of data)tints.set(wall,(tints.get(wall)??new Set()).add(key));
    const [tint,same]=[...tints].sort((a,b)=>b[1].size-a[1].size)[0],all=new Set(data.map(r=>r[0])).size;
    assert(same.size<=all*.05,`${id}: ${same.size} of ${all} buildings have the wall colour ${tint}`);
    const cover=await landmarkCover(coordinates,blocks);
    for(const [key,,,,,,,,rings] of data){
      const hit=covered(rings.map(ring=>ring.flatMap((v,i)=>i%2?[]:[[v/10,ring[i+1]/10]])),cover);
      assert(hit.share<=allowed+.03,`${key} stands ${Math.round(hit.share*100)}% on ${hit.by}`);
    }
    const whole=ctx.buildStreetBlocks(id),fronts=whole.children[1];if(fronts)whole.remove(fronts);const city=whole;city.updateMatrixWorld(true);
    let calls=0,triangles=0;city.traverse(o=>{if(o.isMesh){calls++;triangles+=o.geometry.index.count/3;assert(o.geometry.attributes.position.array.every(Number.isFinite));}});
    assert(calls===1&&triangles<75000,`${calls} draw calls, ${triangles} triangles`);
    // Fronts drawn window by window: every wall they replace exists, nothing is broken, and they stay light.
    const own=ctx.HK_STREET_FRONTS?.[id];assert.equal(Boolean(fronts),Boolean(own));
    if(own){
      const pieces=new Map();fronts.traverse(o=>{if(!o.isMesh)return;const {cell}=o.userData,p=pieces.get(cell)??[0,0];p[0]++;p[1]+=o.geometry.index.count/3;pieces.set(cell,p);for(const a of Object.values(o.geometry.attributes))assert(a.array.every(Number.isFinite),o.name);});
      // What is out of sight is not drawn, so the weight that counts is that of one piece of the street (90 m).
      for(const [cell,[meshes,n]] of pieces)assert(meshes<=4&&n<120000,`${id}, piece ${cell}: ${meshes} draw calls, ${Math.round(n)} triangles`);
      const spot=(s,d)=>[own.origin[0]+s*own.along[0]+d*own.along[1],own.origin[1]+s*own.along[1]-d*own.along[0]];
      for(const [a,b,c,d] of own.cuts){const ends=[spot(a,b),spot(c,d)];assert(data.some(([,foot,,,,,,,rings])=>foot===0&&rings.some(r=>ends.every(e=>r.some((v,i)=>i%2===0&&Math.hypot(v/10-e[0],r[i+1]/10-e[1])<.2)))),`${id}: no wall from ${a}, ${b} to ${c}, ${d}`);}
      assert(new T.Box3().setFromObject(fronts).min.y>=-.01);
      // Every sign lies on the picture of its piece of street, which makes room for more of them at the same sharpness.
      const signs=o=>o.children.filter(m=>m.name==="street-signs"),within=o=>signs(o).every(m=>m.geometry.attributes.uv.array.every(v=>v>=0&&v<=1)),dots=o=>{const [m]=signs(o),uv=m.geometry.attributes.uv.array;return Math.round((uv[2]-uv[0])*m.material.map.image.width);};
      assert(within(fronts));
      // What is empty on those pictures fills the graphics card as well.
      const room={worn:0,all:0};for(const m of signs(fronts)){const {width,height}=m.material.map.image,uv=m.geometry.attributes.uv.array,seen=new Set();room.all+=width*height;
        for(let i=0;i<uv.length;i+=8){const u=[0,2,4,6].map(j=>uv[i+j]),v=[1,3,5,7].map(j=>uv[i+j]),r=[Math.min(...u),Math.min(...v),Math.max(...u),Math.max(...v)];if(!seen.has(r.join())){seen.add(r.join());room.worn+=(r[2]-r[0])*(r[3]-r[1])*width*height;}}}
      assert(!room.all||room.worn>.68*room.all,`${id}: signs take ${Math.round(100*room.worn/room.all)}% of their pictures`);
      const make=own.make,read=ctx.HK_STREET_SIGNS;let first;ctx.HK_STREET_SIGNS={};own.make=({front})=>{const f=front(0,0,20,0);for(let i=0;i<700;i++)f.sign(0,2.4,i,i+.9,{ground:"112233"});};
      const many=ctx.buildStreetFronts(id,new T.Vector3(),{value:1});own.make=({front})=>front(0,0,20,0).sign(0,2.4,0,.9,{ground:"112233"});first=ctx.buildStreetFronts(id,new T.Vector3(),{value:1});own.make=make;ctx.HK_STREET_SIGNS=read;
      assert(within(many)&&many.userData.pictures[0].height>first.userData.pictures[0].height);assert.equal(dots(many),dots(first));
    }
    const size=new T.Box3().setFromObject(city);assert(size.min.y>=-.01&&size.min.x>box[0]-40&&size.max.x<box[2]+40);
    // Every wall faces away from its building: a step along the normal leaves the outline.
    {
      const at=city.children[0].geometry.attributes;let walls=0;
      for(const [key,foot,,,,,,,rings,words] of data){
        if(words?.round||words?.cut)continue;   // its own walls start beside the corners, so only a neighbour's would be found
        const outlines=rings.map(ring=>ring.flatMap((v,i)=>i%2?[]:[[v/10,ring[i+1]/10]])),solid=(x,z)=>inside(outlines[0],x,z)&&!outlines.slice(1).some(r=>inside(r,x,z));
        const key4=(x,y,z)=>[x,y,z].map(v=>Math.round(v*10)).join(),edges=new Map();
        for(const r of outlines)r.forEach((p,i)=>{const q=r[(i+1)%r.length];edges.set([key4(p[0],foot,p[1]),key4(q[0],foot,q[1])].sort().join("|"),1);});
        for(let i=0;i+3<at.position.count;i+=1){
          if(at.look.getX(i)>5||Math.abs(at.position.getY(i)-foot)>.01||at.wall.getX(i)!==0||at.wall.getY(i)!==foot)continue;
          const a=[0,1].map(k=>[at.position.getX(i+k),at.position.getY(i+k),at.position.getZ(i+k)]);
          if(!edges.has(a.map(p=>key4(...p)).sort().join("|"))||Math.hypot(a[1][0]-a[0][0],a[1][2]-a[0][2])<.5)continue;
          const edge=a.map(p=>key4(...p)).sort().join("|");walls++;if(!solid((a[0][0]+a[1][0])/2+at.normal.getX(i)*.03,(a[0][2]+a[1][2])/2+at.normal.getZ(i)*.03))edges.set(edge,2);else if(edges.get(edge)===1)edges.set(edge,0);
        }
        // A neighbour may share the edge, and a taller one may have taken this stretch over.
        const shared=edge=>data.filter(([,base,,,,,,,rings])=>base===foot&&rings.some(r=>r.some((v,i)=>i%2===0&&[key4(v/10,foot,r[i+1]/10),key4(r[(i+2)%r.length]/10,foot,r[(i+3)%r.length]/10)].sort().join("|")===edge))).length>1;
        assert(![...edges].some(([edge,v])=>v===0&&!shared(edge)),`${key}: a wall faces inwards`);
      }
      assert(walls>data.length*3,`${walls} walls checked`);
    }
    // The facts agree with each other and with the road decks, and no tree stands on a carriageway.
    const {decks,streets}=ctx.buildStreetGround(id,{box}).userData,known={540014897:"substation: tall equipment floors",925188472:"Legislative Council: surveyed top 67.8 mPD, 10 levels on OpenStreetMap; tall chamber storeys"};
    assert.deepEqual(doubts(data,decks,known),[]);
    if(!planting.length)continue;
    // Measured palms (trunk height given) may also stand in the planter between the two carriageways.
    const median=(x,z)=>{const c=ctx.HK_GROUND_DATA[id]?.carriage;return c&&Math.abs((x-c.origin[0])*c.along[1]-(z-c.origin[1])*c.along[0])<2;};
    for(const [x,z,,trunk=0] of ctx.HK_STREET_TREES[id]){if(trunk>1&&median(x/10,z/10))continue;const at=offRoad([x/10,z/10],streets);assert(at&&Math.hypot(at[0]-x/10,at[1]-z/10)<.3,`tree on a road at ${x/10}, ${z/10}`);}
    // A plaza or a yard of asphalt is a carriageway without a line. Areas planted before this was asked have some, each to be looked up: their number may only fall.
    const older={"central-west":57,admiralty:10,"sheung-wan":2}[id]??0,tarred=ctx.HK_STREET_TREES[id].filter(([x,z,,trunk=0])=>!(trunk>1)&&onTar([x/10,z/10],ctx.HK_GROUND_DATA[id])).map(([x,z])=>`${x/10}, ${z/10}`);
    assert(tarred.length<=older,`trees on asphalt: ${tarred.join("; ")}`);
    // Trees that the fronts of an area set out by themselves (its "shrubs" with a 3 at the end) stand by the same rules, where they grow at the level of the street.
    const set=(ctx.HK_STREET_FRONTS?.[id]?.shrubs??[]).filter(([,y,,,,kind])=>kind===3&&y<1);
    const before={tst:5,"wan-chai":8}[id]??0,onRoad=set.filter(([x,,z])=>{const at=offRoad([x,z],streets);return !at||Math.hypot(at[0]-x,at[1]-z)>=.3;}).map(([x,,z])=>`${x}, ${z}`);assert(onRoad.length<=before,`trees of the fronts on a road: ${onRoad.join("; ")}`);   // those there before this was asked may only become fewer
    for(const [x,,z] of set){assert(!onTar([x,z],ctx.HK_GROUND_DATA[id]),`tree of the fronts on asphalt at ${x}, ${z}`);}
    const trees=[...ctx.HK_STREET_TREES[id],...set.map(([x,,z,r])=>[x*10,z*10,r*10])];
    // Nor inside a landmark, such as one built after the trees were planted: the trunk's square metre and the four around it.
    const built=await landmarkCover(coordinates,box,true);
    for(const [x,z] of trees)assert(![[0,0],[1,0],[-1,0],[0,1],[0,-1]].every(([a,b])=>built.has(Math.floor(x/10+a)+","+Math.floor(z/10+b))),`tree inside a landmark at ${x/10}, ${z/10}`);
    // What grows on the ground of a landmark with planting is the landmark's.
    const theirs=await landmarkCover(coordinates,box,"ground"),guests=trees.filter(([x,z])=>theirs.has(Math.floor(x/10)+","+Math.floor(z/10)));assert(!guests.length,`trees on the ground of a landmark: ${guests.map(([x,z])=>`${x/10}, ${z/10}`).join("; ")}`);
    for(const [x,z,r] of ctx.HK_STREET_TREES[id]) assert(within(box,x/10,z/10)&&r>10&&r<60,`tree at ${x/10}, ${z/10}`);
    const grown=ctx.buildStreetTrees(id),eye=new T.Vector3(0,60,0);
    const count=()=>{let copies=0,triangles=0,calls=0;grown.traverseVisible(o=>{if(!o.isMesh)return;calls++;copies+=o.count;triangles+=o.count*(o.geometry.index?.count??o.geometry.attributes.position.count)/3;});return {copies,triangles,calls};};
    const far=count();const planted=ctx.HK_STREET_TREES[id].length+(ctx.HK_STREET_FRONTS?.[id]?.shrubs?.length??0);assert.equal(far.copies,planted);assert(far.triangles<Math.min(4e5,planted*250)&&far.calls<20,JSON.stringify(far));
    grown.userData.update(eye,true);const close=count();assert(close.triangles>far.triangles&&close.triangles<900000&&close.calls<70,JSON.stringify(close));
    grown.userData.update(eye,false);assert.deepEqual(count(),far);
  }
});

test("a footway leads on over its whole width and has room over its deck",async()=>{
  // A deck 4 m wide from x 0 to x 20 at 6 m, and what it meets.
  const ask=(things,spec={})=>{const walks=faces(),solids=faces(),sheet=(to,a,b,c,d)=>{to.add(a,b,c,"thing");to.add(a,c,d,"thing");},floor=(x0,x1,z0,z1,y=6)=>sheet(solids,[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]),wall=x=>sheet(solids,[x,0,-5],[x,12,-5],[x,12,5],[x,0,5]);
    floor(-9,0,-2,2);things({floor,wall});return badEnds({bridges:[{name:"a",half:2,line:[[0,6,0],[20,6,0]],...spec.b}],stairs:[],landings:[],lifts:[]},{bridges:[spec]},{walks,solids,known:new Set(["here"])}).length;};
  assert.equal(ask(({floor})=>floor(20,25,-2,2)),0);assert.equal(ask(()=>{}),1,"into the air");assert.equal(ask(({floor})=>floor(20,25,0,2)),1,"half of it joined");
  assert.equal(ask(({floor})=>floor(20,25,-2,2,7)),1,"a step of a metre");assert.equal(ask(({floor,wall})=>{floor(20,25,-2,2);wall(20.5);}),1,"a closed wall");
  assert.equal(ask(({wall})=>wall(20.5),{b:{doors:[[1,1.7]]}}),0);assert.equal(ask(()=>{},{b:{doors:[[1,1.7]]}}),1,"a door with no house");
  assert.equal(ask(({floor})=>{floor(20,25,-2,2);floor(8,12,-2,2,8);}),1,"2 m of headroom");assert.equal(ask(({floor,wall})=>{floor(20,25,-2,2);wall(10.2);}),1,"a wall across it");
  assert.equal(ask(()=>{},{awaits:{1:"not-yet"}}),0);assert.equal(ask(()=>{},{awaits:{1:"here"}}),1);
  const met={awaits:{1:"here"},doors:[[1,1.7]]};
  assert.equal(ask(()=>{},{...met,awaits:{1:"not-yet"}}),0);assert.equal(ask(({floor,wall})=>{floor(20,25,-2,2);wall(20.5);},met),0,"a door the landmark draws");
  assert.equal(ask(({floor})=>floor(20,25,-2,2),met),1,"no wall for it");assert.equal(ask(({floor,wall})=>{floor(20,25,-2,2);wall(20.5);},{...met,doors:[[1,5.6]]}),1,"a door wider than the wall");
  const {HK_STREETS}=await read("districts/streets.js");
  for(const {id} of HK_STREETS.filter(s=>s.scripts.some(n=>n.endsWith("-walkways.js"))))if(JSON.parse(await readFile(path.join(root,`studio/districts/${id}-walkways.json`),"utf8")).ends!=="unchecked")assert.deepEqual(await walkEnds(id),[]);
});

test("raised footways build, keep clear of roads and buildings, and say what each design rests on",async()=>{
  const {HK_STREETS}=await read("districts/streets.js");
  for(const {id,box,scripts,planting} of HK_STREETS.filter(street=>street.scripts.some(name=>name.endsWith("-walkways.js")))){
    const ctx=await atlasContext(),T=ctx.THREE;await ctx.HK_LOADER.files([...scripts,...planting]);
    const {bridges,stairs,lifts,landings}=ctx.HK_WALKWAYS[id],{decks,streets,columns}=ctx.buildStreetGround(id,{box}).userData,walks=ctx.buildWalkways(id,{box});
    assert.deepEqual(clashes(bridges,decks,ctx.HK_BLOCK_DATA[id]),[]);
    let calls=0,triangles=0;walks.traverse(o=>{if(o.isMesh){calls++;triangles+=o.geometry.index.count/3;for(const key of ["position","normal"])assert(o.geometry.attributes[key].array.every(Number.isFinite),key);}});
    assert(calls<=2&&triangles<260000,`${calls} draw calls, ${triangles} triangles`);
    assert(new T.Box3().setFromObject(walks).min.y>=-.01,"nothing below the street");
    for(const b of walks.userData.bridges)for(const [x,z] of b.columns){const at=offRoad([x,z],streets);assert(at&&Math.hypot(at[0]-x,at[1]-z)<.3,`${b.name}: column on a road at ${x.toFixed(1)}, ${z.toFixed(1)}`);}
    assert.deepEqual(loose({bridges,stairs,lifts,landings},decks,columns,ctx.HK_BLOCK_DATA[id]),[]);
    for(const [x,z] of ctx.HK_STREET_TREES[id])assert(bridges.every(b=>beside(b,x/10,z/10)>=b.half),`tree under a bridge at ${x/10}, ${z/10}`);
    const table=JSON.parse(await readFile(path.join(root,`studio/districts/${id}-walkways.json`),"utf8")),spec=table.bridges;
    assert.deepEqual(stranded(stairs,streets,table.ends==="unchecked"?[]:tarmac(ctx.HK_GROUND_DATA[id])),[]);
    assert.equal(spec.map(b=>b.name).join(),bridges.map(b=>b.name).join(),"run npm run walkways again");
    for(const kind of new Set(spec.map(b=>b.kind)))if(kind!=="plain")assert(spec.some(b=>b.kind===kind&&b.photos?.length),`${kind} has no photograph`);
  }
  const flat=(y,to=y)=>[{name:"a",half:3,line:[[0,y,0],[60,to,0]]}];
  assert.equal(clashes(flat(6)).length,0);assert.equal(clashes(flat(6,14)).length,1,"too steep");
  assert.equal(clashes(flat(6),[{half:4,trace:[[30,8,-10],[30,8,0],[30,8,10]]}]).length,1,"a road deck in the way");
  assert.equal(clashes(flat(6),[{half:4,trace:[[30,12,-10],[30,12,0],[30,12,10]]}]).length,0,"under a road deck");
  const stair=(top,foot)=>({name:"s",half:1,style:"plain",top,foot}),alone=(s,{lifts=[],columns=[],bridges=flat(6),landings=[]}={})=>loose({bridges,stairs:s?[s]:[],lifts,landings},[],columns).length;
  assert.equal(alone(stair([20,6,3],[20,0,14])),0);
  const foot=(x,z,tar)=>stranded([stair([20,6,z-11],[x,0,z])],[{half:4,trace:[[0,0,30],[60,0,30]]}],tar).length,bay=[[[10,14],[30,14],[30,26],[10,26]]];
  assert.equal(foot(20,14),0);assert.equal(foot(20,28),1,"on a carriageway");assert.equal(foot(20,20,bay),1,"in a bus bay");assert.equal(foot(20,14.4,bay),0,"at its kerb");
  assert(alone(stair([20,6,20],[20,0,9])),"upside down, its top in the air");
  assert(alone(stair([20,6,3],[20,0,6])),"too steep");
  assert(alone(stair([20,6,3],[20,0,14]),{columns:[[20,9,.8]]}),"a road column in the stair");
  assert(alone(stair([62,6,0],[73,0,0])),"two metres past the square end of the bridge");
  assert.equal(alone(stair([62,6,0],[73,0,0]),{landings:[{y:6,ring:[[59,-1.2],[62,-1.2],[62,1.2],[59,1.2]]}]}),0,"a landing between them");
  assert(alone(null,{lifts:[{at:[20,6,8],from:[20,6]}]}),"a lift nobody can reach");assert.equal(alone(null,{lifts:[{at:[20,6,8],from:[20,3]}]}),0);
  const crossing=gaps=>[...flat(6),{name:"b",half:2,line:[[20,6,2],[20,6,30]],gaps}];
  assert(alone(null,{bridges:crossing([])}),"its railing stands on the other bridge");assert.equal(alone(null,{bridges:crossing([[0,1.2,1],[0,1.2,-1]]).map(b=>b.name==="a"?{...b,gaps:[[18,22,1],[18,22,-1]]}:b)}),0);
});

test("the built site carries the street surfaces its bundle asks for",async()=>{
  const out=await mkdtemp(path.join(tmpdir(),"hk-site-"));
  try{
    execFileSync(process.execPath,["tools/build-site.mjs",out],{cwd:root});
    const bundle=(await readdir(out)).find(name=>/^landmarks\.[a-f0-9]{10}\.js$/.test(name)),code=await readFile(path.join(out,bundle),"utf8");
    const asked=[...new Set(code.match(/ground\/[a-z0-9-]+\.[a-f0-9]{10}\.js/g)??[])].map(name=>name.slice(7)).sort();
    assert(asked.length>=2&&!code.includes("districts/ground/"));
    assert.deepEqual((await readdir(path.join(out,"ground"))).sort(),asked);
  }finally{await rm(out,{recursive:true,force:true});}
});

test("two surfaces in one plane are found, and hidden contacts are not",async()=>{
  const ctx=await atlasContext(),T=ctx.THREE;
  const scene=y=>{const g=new T.Group();
    const put=(color,w,h,d,py)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}));m.position.y=py;g.add(m);};
    put("#888888",10,1,10,.5);put("#cc2222",4,1,4,y);g.updateMatrixWorld(true);return g;};
  assert(flickerReport(ctx,scene(.5)).length,"tops at the same height flicker");
  assert.equal(flickerReport(ctx,scene(1.5)).length,0,"a block standing on another does not");
  // A roofed hall of boxes, 20 m deep, with two panels in one plane on its far wall: seen once one walks in, if it has a door.
  const hall=door=>{const g=new T.Group(),put=(color,w,h,d,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}));m.position.set(x,y,z);g.add(m);};
    put("#999999",8,1,20,0,-.5,0);put("#999999",8,1,20,0,4.5,0);put("#999999",1,6,20,-4,2,0);put("#999999",1,6,20,4,2,0);put("#999999",8,6,1,0,2,-10);put("#999999",door?5:8,6,1,door?-1.5:0,2,10);
    put("#222222",2,2,.2,0,2,-9.4);put("#eeeeee",2,2,.2,1,2,-9.4);g.updateMatrixWorld(true);return g;};
  assert(flickerReport(ctx,hall(true)).some(f=>/222222/.test(f.pair)),"in a roofed room as well");
  assert(!flickerReport(ctx,hall(false)).some(f=>/222222/.test(f.pair)),"but not where nobody can come");
});

test("facts that cannot both be right are found before anything is built",()=>{
  const ring=[0,0,200,0,200,200,0,200],row=(foot,top,floors,kind=2)=>[1,foot,top,floors,kind,"cccccc","333333","888888",[ring]],deck={half:4,trace:[[-20,12,10],[10,12,10],[40,12,10]]};
  assert.equal(doubts([row(0,30,9)]).length,0);
  assert.equal(doubts([row(0,14,7)]).length,1,"storeys too low");
  assert.equal(doubts([row(20,20,1)]).length>0,true,"no height");
  assert.equal(doubts([row(0,30,9)],[deck]).length,1,"a road deck through a building");
  assert.equal(doubts([row(0,9.5,2)],[deck]).length,0,"a building under a deck");
  assert.equal(offRoad([10,10],[deck]),null);assert.deepEqual(offRoad([10,30],[deck]),[10,30]);
  assert(offRoad([10,14],[deck])[1]>=14.4,"moved to the kerb");
});

test("a landmark's photographs are seen from the same places in its street",()=>{
  const place={id:"x",coordinates:[114.1505,22.2865],heading:90},areas=[{id:"far",coordinates:[114,22],box:[-9,-9,9,9]},{id:"here",coordinates:[114.1505,22.2855],box:[-300,-300,300,300]}];
  const match={photos:{"03.jpg":{relevant:true,hint:{at:[0,1.6,10],to:[0,5,0],fov:50}},"04.jpg":{relevant:false,hint:{at:[0,0,0],to:[1,1,1]}},"05.jpg":{relevant:true}}};
  const {district,views}=landmarkViews(place,areas,match,[{file:"03.jpg",taken:"2022-11-05",page:"https://example.org/a"}]);
  assert.equal(district,"here");assert.deepEqual(Object.keys(views),["03"]);
  // Heading 90: the model's front (+Z, south when unturned) looks west. The camera stands 10 m west of it.
  assert.deepEqual(views["03"].eye,[-10,1.6,-111.2]);assert.equal(views["03"].across,50);assert.equal(views["03"].date,"2022-11-05");
  assert.equal(landmarkViews({...place,coordinates:[113,22]},areas,match,[]),null);
});

test("a landmark whose own name says plaza, street or bridge still makes the blocks give way",async()=>{
  const cover=await landmarkCover([114.17365,22.28],[-60,-60,60,60]);
  assert([...cover.values()].includes("plaza"));
});
test("the paving of a landmark with planting of its own is known, so that the area plants nothing there",async()=>{
  const {HK_STREETS}=await read("districts/streets.js"),{coordinates,box}=HK_STREETS.find(s=>s.id==="tst"),ids=new Set((await landmarkCover(coordinates,box,"ground")).values());
  assert(ids.has("k11"));assert(!ids.has("isquare"),"it lays paving, but brings no plants");
});

test("a measured apron has a kerb all round, one that joins other asphalt has none",async()=>{
  const ctx=await atlasContext();await ctx.HK_LOADER.files(["districts/ground/surface.js"]);ctx.HK_GROUND_DATA={};
  const size=kind=>{ctx.HK_GROUND_DATA.fake={roads:[],areas:[[kind,[0,0,200,0,200,200,0,200]]],coast:[],crossings:[],trees:[],levels:[]};let n=0;ctx.buildStreetGround("fake",{box:[-50,-50,50,50]}).traverse(o=>{if(o.isMesh)n+=o.geometry.index.count/3;});return n;};
  assert.equal(size("apron")-size("apron0"),2);assert.equal(size("apron0")-size("none"),2);
});

test("what a photograph says about a wall reaches the house",()=>{
  const f={kind:2,ac:.5,ledges:[[4,1,.2],[30,1,.2]],boards:["aa0000"],bays:{every:3,wide:2,deep:1,to:25},parts:[{h:10,base:0,floors:3},{h:40,base:10,floors:9,ac:0,window:{lo:.2}}]};
  assert.deepEqual(finishes(f,f.parts[0]),{ac:.5,ledges:[[4,1,.2]],boards:["aa0000"],bays:{every:3,wide:2,deep:1,from:0,to:10}});
  assert.deepEqual(finishes(f,f.parts[1]),{ac:0,ledges:[[30,1,.2]],bays:{every:3,wide:2,deep:1,from:10,to:25},window:{lo:.2}});
  assert.equal(finishes({kind:1},{h:9,base:0,floors:2}),null);
  assert.deepEqual([unread({w1:f}).length,unread({w1:{...f,windows:{}}}).length,unread({w1:{parts:[{h:9,words:{ribs:1}}]}}).length],[0,1,1]);
  assert.deepEqual([{rim:.9},{rim:"c9962e"},{parts:[{h:9,words:{dirt:"some"}}]},{sides:[{facing:[1,0],ac:null}]}].map(w=>sortOf({w1:w}).length),[0,1,1,0],"a colour where a height belongs");
  const rows=[[1,0,15],[1,15,88.7],[2,0,90]];
  assert.deepEqual([[4,6],[20,22],[88.8,95],[99,104]].map(([a,b])=>carrier(rows,1,a,b)?.[2]),[15,88.7,88.7,undefined],"letters on a roof hang on the part under them");
});
test("a wall said for the way it looks wears that, and the others stay as they were",async()=>{
  const c=await atlasContext();await c.HK_LOADER.files(["districts/ground/blocks.js"]);
  const ring=[0,0,200,0,200,100,0,100],build=words=>{c.HK_BLOCK_DATA={x:[[1,0,30,9,2,"aaaaaa","222222","888888",[ring],...(words?[words]:[])]]};return c.buildStreetBlocks("x").children[0].geometry;};
  const plain=build(),same=build({ac:.5}),sides=build({ac:.5,sides:[{facing:[0,-1],blank:true},{facing:[0,1],wall:"aa0000",window:{cols:[[1,2.5],[15,18,1,2.4]],from:4.4,storey:3.2}}]});
  assert.equal(sides.index.count,plain.index.count,"no triangles are added");
  const look=(g,name,way)=>{const n=g.attributes.normal,w=g.attributes.wall;return Array.from({length:n.count},(_,i)=>i).filter(i=>n.getZ(i)===way&&w.getZ(i)===20).map(i=>[...Array(g.attributes[name].itemSize).keys()].map(k=>g.attributes[name].array[i*g.attributes[name].itemSize+k]));};
  assert(look(sides,"look",-1).every(v=>v[0]===4)&&look(sides,"look",1).every(v=>v[0]===2));
  assert.notDeepEqual(look(sides,"tint",1),look(same,"tint",1));assert.deepEqual(look(sides,"tint",-1),look(same,"tint",-1));
  for(const name of ["position","look","tint","pane","wall"])assert.deepEqual([...same.attributes[name].array],[...plain.attributes[name].array],name);
  const part={base:0,h:30,floors:9},outline=[[0,0],[20,0],[20,10],[0,10]],n=s=>sideDoubts(part,outline,[s]).length;
  assert.equal(n({facing:[0,1],window:{cols:[[1,2.5],[15,18,1,2.4]],from:4.4,storey:3.2}}),0);assert.equal(n({facing:[0,-1],blank:true}),0);
  assert.equal(n({facing:[1,1],blank:true}),1,"no wall looks that way");assert.equal(n({facing:[0,1],window:{cols:[[18,21]]}}),1,"beside the wall");
  assert.equal(n({facing:[0,1],window:{cols:[[1,3],[2,4]]}}),1,"over one another");assert.equal(n({facing:[0,1],windows:{}}),1,"an unknown word");
  assert.equal(n({facing:[0,1],window:{cols:[[1,3]],from:4.4,storey:3.2,rows:12}}),1,"storeys above the roof");
});
