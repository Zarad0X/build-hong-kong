import test from "node:test";
import assert from "node:assert/strict";
import {readFile,mkdtemp,writeFile,rm} from "node:fs/promises";
import {join} from "node:path";
import {tmpdir} from "node:os";
import {createHash} from "node:crypto";
import {loadRegistry} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";
import {aspects,needsReview,version,readReview,measureProbes} from "./quality.mjs";
import {collect} from "./review.mjs";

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
});

test("missing, stale, copied and unresolved findings fail",()=>{
  const p={views:[["a"],["b"],["c"]],sources:[0,1,2].map(i=>["ref"+i,"https://example.org/"+i])};
  const note=["## 交付複核","模型版本 live","|header|",...aspects.map((a,i)=>
    "|"+[a,i===5?"map-close":p.views[i%3][0],"ref"+i%3,"feature "+i,"符合","result "+i].join("|")+"|"),
    "## 空間抽查","|header|","|open passage|0,2,0|1,0,0|4|6|"].join("\n");
  assert.equal(readReview(p,note,"live").length,1);
  for(const [from,to] of [["live","old"],["map-close","a"],["ref0","missing"],["feature 0","feature 1"],
    ["符合","待核"],["result 1","OK"],["1,0,0","0,0,0"],["4|6","6|4"],["## 空間抽查",""]]){
    assert.throws(()=>readReview(p,note.replace(from,to),"live"));
  }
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

test("local review excludes old comparisons and fails without fresh evidence",async t=>{
  const dir=await mkdtemp(join(tmpdir(),"atlas-review-"));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const put=(file,version)=>writeFile(join(dir,file),JSON.stringify({id:"place",version,errors:[],captured:["angle"]}));
  const read=()=>collect(dir,"place","live",[["angle"]]);
  for(const name of ["map-close","viewer","map","map-top","map-phone","viewer-phone","sheet","view-angle"])await put(name+".png");
  await put("compare-photo.jpg");
  await put("compare-photo.jpg.json","old");
  await put("report.json","old");
  await assert.rejects(read,/inspect/);
  await put("report.json","live");
  await assert.rejects(read,/photo comparison/);
  await put("compare-photo.jpg.json","live");
  assert.deepEqual((await read()).pairs,["compare-photo.jpg"]);
  await rm(join(dir,"view-angle.png"));
  await assert.rejects(read,/Missing image/);
});
