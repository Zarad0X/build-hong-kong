import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {loadRegistry} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";
import {needsReview,version,readProbes,measureProbes,viewerPrint} from "./quality.mjs";

const places=await loadRegistry(),cathedral=places.find(p=>p.id==="stjohn");
// Whether each model meets it is checked beside its other checks, in tools/landmark-checks.mjs.
test("the list of models from before the visual review stays frozen",async()=>{
  const file=await readFile(new URL("./quality-baseline.json",import.meta.url),"utf8");
  assert.equal(createHash("sha256").update(file.replaceAll("\r\n","\n")).digest("hex"),
    "ee11c382a9fe1b59e4c1c1b8c8a0002ded70c38dc58d503f67fdd8d85dc3fe87",
    "Keep the b8fc789 legacy list frozen. Review revised models instead.");
  assert(needsReview("new-place","new")&&needsReview("k11","revised"));
});

test("camera changes invalidate a review, credits alone do not",async()=>{
  const key=await version(cathedral);
  assert.notEqual(key,await version({...cathedral,heading:cathedral.heading+1}));
  assert.equal(key,await version({...cathedral,credit:"new credit"}));
  assert.equal(key,await version({...cathedral,focusFrom:{eye:[20,18,20],look:[0,8]}}),"where the map's camera goes is not the model");
});

test("a spatial check without a direction, a range or any row at all fails",()=>{
  const note="## 空間抽查\n|header|\n|open passage|0,2,0|1,0,0|4|6|";
  assert.deepEqual(readProbes(note),[{why:"open passage",origin:[0,2,0],direction:[1,0,0],min:4,max:6}]);
  for(const [from,to] of [["1,0,0","0,0,0"],["4|6","6|4"],["open passage","待填"],["## 空間抽查",""]])assert.throws(()=>readProbes(note.replace(from,to)));
});

test("the viewer's print ignores what only the map shows",async()=>{
  const print=await viewerPrint(cathedral);
  assert.equal(print,await viewerPrint({...cathedral,heading:cathedral.heading+1}));
  assert.notEqual(print,await viewerPrint(places.find(p=>p.id==="clock")));
});

test("a facade closing the cathedral porch fails in either tier, even when all arches remain",async()=>{
  const ctx=await atlasContext(),T=ctx.THREE;
  await ctx.HK_LOADER.load("stjohn","map");
  await ctx.HK_LOADER.load("stjohn","close");
  const probes=[{why:"porch",origin:[-31,2,1.9],direction:[1,0,0],min:9.5,max:10.5}];
  for(const tier of ["mapExterior",undefined]){
    const model=ctx.buildHongKongLandmark("stjohn",tier);
    measureProbes(T,model,probes,tier);
    const panel=new T.Mesh(new T.BoxGeometry(.12,4,3),new T.MeshBasicMaterial());
    panel.position.set(-28.28,2,1.9);
    model.add(panel);
    assert.throws(()=>measureProbes(T,model,probes,tier),/porch: first hit/);
  }
});
