// The ground of a street area round one landmark in the viewer (src/districts/ground/piece.js, "streets" in landmark.json).
import test from "node:test";
import assert from "node:assert/strict";
import {atlasContext} from "./sandbox.mjs";
import {siteReport} from "./site.mjs";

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
