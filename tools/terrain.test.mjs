// The flat-map rule (tools/terrain.mjs) on small hand-made scenes.
import assert from "node:assert/strict";
import test from "node:test";
import {atlasContext} from "./sandbox.mjs";
import {raisedGround, rule, terrainProblems} from "./terrain.mjs";

const ctx=await atlasContext(),T=ctx.THREE;
const plate=(name,y,{width=100,depth=100,tilt=0}={})=>{
  const group=new T.Group();group.name=name;
  const mesh=new T.Mesh(new T.PlaneGeometry(width,depth).rotateX(-Math.PI/2+tilt),new T.MeshBasicMaterial());
  mesh.position.y=y;group.add(mesh);return group;
};
const scene=(...groups)=>{const root=new T.Group();root.add(...groups);return root;};
const scenery=new Set(["x_ground"]);

test("a lifted ground plate counts, one at street level does not",()=>{
  assert.equal(raisedGround(ctx,scene(plate("x_ground",30)),scenery),10000);
  assert.equal(raisedGround(ctx,scene(plate("x_ground",0.5)),scenery),0);
});
test("a sloped hillside counts; walls and roofs do not",()=>{
  // A 20 degree slope lifted clear of the limit, like a terraced hillside base.
  assert(raisedGround(ctx,scene(plate("x_ground",rule.lift+40,{tilt:20*Math.PI/180})),scenery)>9000);
  assert.equal(raisedGround(ctx,scene(plate("x_ground",60,{tilt:Math.PI/2})),scenery),0,"a wall is not ground");
  assert.equal(raisedGround(ctx,scene(plate("x_roof",60)),scenery),0,"a roof is not scenery");
});
test("the baseline lets a recorded landmark stay, but not grow",()=>{
  assert.deepEqual(terrainProblems("new",rule.area,{}),[]);
  assert.equal(terrainProblems("new",rule.area+1,{}).length,1);
  assert.deepEqual(terrainProblems("old",40000,{old:38000}),[]);
  assert.equal(terrainProblems("old",50000,{old:38000}).length,1);
});
test("the terrain baseline names only landmarks that exist",async()=>{
  const {loadRegistry}=await import("./registry.mjs");
  const {readBaseline}=await import("./terrain.mjs");
  const ids=new Set((await loadRegistry()).map(place=>place.id));
  assert.deepEqual(Object.keys(await readBaseline()).filter(id=>!ids.has(id)),[],"remove these from tools/terrain-baseline.json");
});
