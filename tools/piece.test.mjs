// What the viewer sets round one landmark (src/districts/ground/piece.js): the ground of its street area ("streets" in
// landmark.json) and the landmarks it is joined to ("beside").
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
import {atlasContext} from "./sandbox.mjs";
import {siteProblems,siteReport} from "./site.mjs";
import {countTriangles} from "./budget.mjs";

const aside="studio_only_road_extension",id="oldbank";
const context=async streets=>{const ctx=await atlasContext(),place=ctx.HK_LANDMARKS.find(p=>p.id===id);place.streets=streets;return {ctx,place,T:ctx.THREE,loader:ctx.HK_LOADER};};
const laid=model=>model.children.filter(part=>part.name===aside);

test("only the viewer fetches and lays the ground of the area; the map tiers stay as they are",async()=>{
  const {ctx,loader}=await context("admiralty");
  await loader.load(id,"map");ctx.buildHongKongLandmark(id,"map");
  await loader.load(id,"close");
  assert.equal(ctx.buildStreetGround,undefined);assert(loader.ready(id,"close")&&!loader.ready(id,"viewer"));
  assert.equal(laid(ctx.buildHongKongLandmark(id)).length,0,"a tool that measures the model alone asks for its close scripts only");
  await loader.load(id,"viewer");assert(loader.ready(id,"viewer"));
  assert.deepEqual(Object.keys(ctx.HK_GROUND_DATA),["admiralty"]);assert.equal(ctx.HK_BLOCK_DATA,undefined);
  assert.equal(laid(ctx.buildHongKongLandmark(id)).length,1);
  for(const tier of ["map","mapExterior"])assert.equal(laid(ctx.buildHongKongLandmark(id,tier)).length,0,tier);
  const other=await context();await other.loader.load(id);
  assert(other.loader.ready(id,"viewer"));assert.equal(other.ctx.buildStreetGround,undefined);
});

test("it lies where the area has it, just under the floor, and is not part of the model",async()=>{
  const {ctx,place,T,loader}=await context("admiralty");await loader.load(id,"viewer");
  const model=ctx.buildHongKongLandmark(id),[piece]=laid(model),[floor]=piece.children,area=ctx.HK_STREETS.find(s=>s.id==="admiralty");model.updateMatrixWorld(true);
  const x=(place.coordinates[0]-area.coordinates[0])*111195*Math.cos(area.coordinates[1]*Math.PI/180),z=(area.coordinates[1]-place.coordinates[1])*111195,turn=place.heading*Math.PI/180;
  const near=(p,q)=>assert(p.distanceTo(new T.Vector3(...q))<.01,`${p.toArray()} is not ${q}`);
  near(piece.localToWorld(new T.Vector3(x,0,z)),[0,-.05,0]);
  near(piece.localToWorld(new T.Vector3(x,0,z-10)),[-10*Math.sin(turn),-.05,-10*Math.cos(turn)]);   // ten metres north
  assert(floor.name===aside&&!floor.material.depthWrite&&!floor.material.transparent&&floor.renderOrder<-10);   // under all that the landmark draws, without depth: nothing to flicker against
  const down=new T.Raycaster(new T.Vector3(0,500,0),new T.Vector3(0,-1,0));assert(down.intersectObject(model,true).length);assert.equal(down.intersectObject(piece,true).length,0);
  assert(floor.geometry.index.count/3<20000&&floor.geometry.attributes.position.array.every(Number.isFinite));
  // The viewer gives up a model with all its meshes: nothing else is held, and nothing is shared with the next one.
  const meshes=[];piece.traverse(o=>{if(o.isMesh)meshes.push(o);});assert.equal(meshes.length,1);
  const next=laid(ctx.buildHongKongLandmark(id))[0].children[0];assert(next.geometry!==floor.geometry&&next.material!==floor.material);
});

test("walls without ground of their own stand on it, but not past the edge of the area or where it is missing",async()=>{
  const {ctx,T,loader,place}=await context("admiralty");await loader.load(id,"viewer");
  const area=ctx.HK_STREETS.find(s=>s.id==="admiralty"),K=111195*Math.cos(area.coordinates[1]*Math.PI/180);
  const stand=(x,z,change=()=>{})=>{
    const g=new T.Group();for(const [w,d,a,b] of [[30,1,0,-14.5],[30,1,0,14.5],[1,30,-14.5,0],[1,30,14.5,0]]){const m=new T.Mesh(new T.BoxGeometry(w,8,d),new T.MeshStandardMaterial());m.position.set(a,4,b);g.add(m);}
    const piece=ctx.layStreetPiece({...place,heading:30,coordinates:[area.coordinates[0]+x/K,area.coordinates[1]-z/111195]},g);change(piece.children[0]);
    return siteReport(ctx,new T.Group().add(g,piece));
  };
  const sound=stand(0,0);assert.deepEqual([sound.holes.length,sound.barefoot.share],[0,0]);
  assert(stand(area.box[2],0).barefoot.share>.4,"half of it stands past the edge");
  const open=stand(0,0,floor=>floor.geometry.setIndex([]));assert.deepEqual([open.holes.length,open.barefoot.share],[1,1]);
});

test("a landmark beside it comes from its map scripts, for the viewer only, and is no part of the model",async()=>{
  const {ctx,place,T,loader}=await context(),near=ctx.HK_LANDMARKS.find(p=>p.id==="boc");place.beside=["boc"];
  await loader.load(id,"close");
  assert(!loader.ready("boc","map")&&loader.ready(id,"close")&&!loader.ready(id,"viewer"));assert.equal(laid(ctx.buildHongKongLandmark(id)).length,0);
  const alone=siteReport(ctx,ctx.buildHongKongLandmark(id));
  await loader.load(id,"viewer");assert(loader.ready(id,"viewer")&&!loader.ready("boc","close")===near.scripts.close.length>0);
  for(const tier of ["map","mapExterior"])assert.equal(laid(ctx.buildHongKongLandmark(id,tier)).length,0,tier);
  const model=ctx.buildHongKongLandmark(id),[holder]=laid(model);assert.equal(laid(model).length,1);model.updateMatrixWorld(true);
  assert.equal(countTriangles(holder),countTriangles(ctx.buildHongKongLandmark("boc","map")));
  // East, south and the way it faces, from both entries, in the metres of this landmark.
  const east=(near.coordinates[0]-place.coordinates[0])*111195*Math.cos(place.coordinates[1]*Math.PI/180),north=(near.coordinates[1]-place.coordinates[1])*111195,rad=Math.PI/180;
  const from=(e,n)=>[e*Math.cos(place.heading*rad)-n*Math.sin(place.heading*rad),0,-e*Math.sin(place.heading*rad)-n*Math.cos(place.heading*rad)];
  const is=(p,q)=>assert(p.distanceTo(new T.Vector3(...q))<.01,`${p.toArray()} is not ${q}`);
  is(holder.localToWorld(new T.Vector3()),from(east,north));
  is(holder.localToWorld(new T.Vector3(0,0,-10)),from(east+10*Math.sin(near.heading*rad),north+10*Math.cos(near.heading*rad)));
  holder.traverse(o=>{if(o.geometry)assert(o.name===aside&&o.userData.aside);});
  assert.equal(new T.Raycaster(holder.position.clone().setY(900),new T.Vector3(0,-1,0)).intersectObject(holder,true).length,0);
  // In a night view the sky painted on its glass goes down with the lamps, and comes back after.
  await loader.load("hsbc","map");
  const sky=()=>{const other=ctx.buildHongKongLandmark("hsbc","map"),seen=[],own={userData:{setPreviewView:v=>seen.push(v)}};ctx.setBeside(place,own,ctx.HK_LANDMARKS.find(p=>p.id==="hsbc"),other);
    const level=other.userData.facade.view.strength,day=level.value;own.userData.setPreviewView("night");const dark=level.value;own.userData.setPreviewView("orbit");return [dark<day*.2,level.value===day,seen.join()];};
  assert.deepEqual(sky(),[true,true,"night,orbit"]);
  // Every fault of the landmark is still found, and that the two do not touch is one more.
  const {apart:[{gap}],...rest}=siteReport(ctx,model),{apart,...was}=alone;assert.deepEqual(apart.length,0);assert.deepEqual(JSON.parse(JSON.stringify(rest)),JSON.parse(JSON.stringify(was)));
  assert(gap>5);assert.match(siteProblems(id,{...rest,apart:[{id:"boc",gap}]}).at(-1),/"beside" names boc, but the two stay/);
});

test("a neighbour is no ground, hides no hole, and its distance is that of its walls",async()=>{
  const {ctx,T,loader,place}=await context("admiralty");await loader.load(id,"viewer");
  const block=(w,x)=>{const g=new T.Group(),m=new T.Mesh(new T.BoxGeometry(w,8,20),new T.MeshStandardMaterial());m.position.set(x,4,0);g.add(m);return g;};
  const seen=(far,floor)=>{const model=block(20,0),other=block(20,0);if(floor)other.add(new T.Mesh(new T.BoxGeometry(200,.2,200),new T.MeshStandardMaterial()));
    const east=far*Math.cos(place.heading*Math.PI/180)/(111195*Math.cos(place.coordinates[1]*Math.PI/180)),south=far*Math.sin(place.heading*Math.PI/180)/111195;
    model.add(ctx.setBeside(place,model,{id:"other",heading:place.heading,coordinates:[place.coordinates[0]+east,place.coordinates[1]-south]},other));return siteReport(ctx,model);};
  assert.equal(seen(20,true).barefoot.share,1,"its slab carries nobody else");
  assert(Math.abs(seen(23).apart[0].gap-3)<.05);assert(seen(20).apart[0].gap<.05);
});

test("the building opens when a neighbour cannot be fetched or made",async()=>{
  const lost=await context("admiralty");lost.place.beside=["boc","hsbc"];lost.ctx.HK_LANDMARKS.find(p=>p.id==="boc").scripts.map=["landmarks/boc/gone.js"];
  const say=console.error;console.error=()=>{};try{await lost.loader.load(id,"viewer");}finally{console.error=say;}
  assert(lost.loader.ready(id,"viewer"));assert.deepEqual([...laid(lost.ctx.buildHongKongLandmark(id))].map(o=>o.userData.beside),["hsbc",undefined]);
  lost.ctx[lost.ctx.HK_LANDMARKS.find(p=>p.id==="hsbc").builder]=()=>{throw new Error("broken");};
  assert.equal(laid(lost.ctx.buildHongKongLandmark(id)).length,1);
});

test("before a door that an area names, its plaza is built too: for the viewer, for that landmark only, and no part of the model",async()=>{
  // The landmark of these tests, set down on the plaza of another area, first unnamed and then named there.
  const set=async named=>{const all=await context("east-tst"),area=all.ctx.HK_STREETS.find(s=>s.id==="east-tst");all.place.coordinates=[area.coordinates[0]-245/102879,area.coordinates[1]+305/111195];if(named)area.doorsteps.of[id]=["museum"];await all.loader.load(id,"viewer");return {...all,area};};
  const plain=await set(false);assert.equal(plain.ctx.buildStreetFronts,undefined);assert.equal(plain.ctx.buildStreetTrees,undefined);assert.equal(laid(plain.ctx.buildHongKongLandmark(id))[0].children.length,1);
  const {ctx,T}=await set(true),whole={"east-tst":{mark:1}};assert.deepEqual(Object.keys(ctx.HK_EAST_SIDES),["museum"],"no other part of the fronts is fetched");assert.equal(ctx.HK_BLOCK_DATA,undefined);
  ctx.HK_STREET_FRONTS=whole;
  const model=ctx.buildHongKongLandmark(id),[piece]=laid(model),floor=piece.children[0];model.updateMatrixWorld(true);
  assert.equal(ctx.HK_STREET_FRONTS,whole,"what the map has stays as it was");assert.equal(ctx.HK_STREET_TREES,undefined);
  const parts=piece.children.slice(1);assert(parts.length>3&&parts.some(o=>o.isInstancedMesh));for(const o of parts)assert(o.name===aside&&o.userData.aside&&!o.userData.solid);
  const down=new T.Raycaster();down.set(new T.Vector3(0,500,0),new T.Vector3(0,-1,0));assert.equal(down.intersectObject(piece,true).length,0);
  // All of it lies within the ground round the landmark, and the plaza stands at its level over the street.
  const [x0,z0,x1,z1]=floor.userData.solid,wide=60,box=new T.Box3();let triangles=0;
  for(const o of parts.filter(o=>!o.isInstancedMesh)){const at=o.geometry.attributes.position,list=o.geometry.index.array;triangles+=list.length/3;
    for(let i=0;i<list.length;i+=3){const x=[0,1,2].map(k=>at.getX(list[i+k])),z=[0,1,2].map(k=>at.getZ(list[i+k]));assert(Math.max(...x)>x0-wide&&Math.min(...x)<x1+wide&&Math.max(...z)>z0-wide&&Math.min(...z)<z1+wide);}
    box.expandByObject(o);}
  assert(triangles>2000&&triangles<60000&&box.max.y>7,`${triangles} triangles up to ${box.max.y} m`);
  // A building of the area that the landmark stands on comes with its walls; the area keeps all of its own.
  const on=await context("east-tst"),place=on.ctx.HK_STREETS.find(s=>s.id==="east-tst"),east={};vm.runInNewContext(readFileSync(new URL("../src/districts/ground/east-tst-blocks.js",import.meta.url),"utf8"),{window:east});
  const middle=([,,h,,,,,,[ring]])=>[(Math.min(...ring.filter((_,i)=>i%2<1))+Math.max(...ring.filter((_,i)=>i%2<1)))/20,(Math.min(...ring.filter((_,i)=>i%2))+Math.max(...ring.filter((_,i)=>i%2)))/20,h];
  const body=east.HK_BLOCK_DATA["east-tst"].find(b=>b[1]===0&&b[2]>20&&b[2]<60),[bx,bz,high]=middle(body);on.place.coordinates=[place.coordinates[0]+bx/102879,place.coordinates[1]-bz/111195];
  place.doorsteps.of[id]=["museum"];place.doorsteps.bodies={[id]:[body[0]]};await on.loader.load(id,"viewer");const all=on.ctx.HK_BLOCK_DATA,stood=laid(on.ctx.buildHongKongLandmark(id))[0].children.filter(o=>o.geometry.attributes.pane);
  assert.equal(stood.length,1);assert.equal(on.ctx.HK_BLOCK_DATA,all);stood[0].geometry.computeBoundingBox();assert(stood[0].userData.aside&&stood[0].geometry.boundingBox.max.y>=high);
  for(const s of ctx.HK_STREETS.filter(s=>s.doorsteps?.bodies)){const at={};vm.runInNewContext(readFileSync(new URL(`../src/districts/ground/${s.id}-blocks.js`,import.meta.url),"utf8"),{window:at});
    for(const [who,keys] of Object.entries(s.doorsteps.bodies))for(const key of keys)assert(s.doorsteps.of[who]&&at.HK_BLOCK_DATA[s.id].some(b=>b[0]===key),`${who}: no building ${key} in ${s.id}`);}
  for(const s of ctx.HK_STREETS.filter(s=>s.doorsteps))for(const [who,names] of Object.entries(s.doorsteps.of))for(const name of names)assert(s.scripts.some(url=>url.endsWith(`/${s.id}-${name}.js`)),`${who}: ${s.id}-${name}.js`);
});
