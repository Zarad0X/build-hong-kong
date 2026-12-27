import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile} from "node:fs/promises";
import {loadRegistry} from "./registry.mjs";
import {plan,checkHybrid,traceMeshes} from "./hybrid.mjs";

const places=await loadRegistry();
const gallery=places.find(p=>p.id==="k11");
const table=await readFile(new URL("../studio/landmarks/k11.md",import.meta.url),"utf8");

// Every other landmark has this check beside its own, in tools/landmark-checks.mjs.
test("sculpted parts are counted in both close models",async()=>{
  for(const place of places.filter(p=>["hsbc","k11"].includes(p.id))){
    const result=await checkHybrid(place);
    if(place.id==="hsbc"){
      const lions=result.meshes.filter(m=>m.factory==="makeHsbcLion");
      assert.deepEqual(lions.map(m=>[m.tier,m.instances]),[["mapExterior",2],["viewer",2]]);
    }
    if(place.id==="k11"){
      const ribs=result.meshes.filter(m=>m.factory==="makeGardenRib");
      assert.deepEqual(ribs.map(m=>[m.tier,m.instances]),[["mapExterior",9],["viewer",9]]);
    }
  }
});

test("the pre-hybrid snapshot stays fixed at the models in c7d3f4e except K11 and HSBC",async()=>{
  const text=await readFile(new URL("./hybrid-baseline.json",import.meta.url),"utf8");
  assert.equal(createHash("sha256").update(text.replaceAll("\r\n","\n")).digest("hex"),
    "7c4d6c7008c8887f2a2ffa57c386b7df4e64a64bf5d5b48fb746ae54d2b7c58a",
    "Do not refresh the old snapshot. Document the changed model in its working note.");
  assert.equal(plan(gallery,"",true),null);
  assert.throws(()=>plan(gallery,"",false),/Missing/);
});

test("sculpted parts need a real close script, recipe, view and comparison",()=>{
  for(const [before,after] of [
    ["| sculpt | blender |","| sculpt | parametric |"],
    ["| arches |","| unknown |"],
    ["| makeGardenRib |","| 待填 |"],
    ["| studio/tools/k11-arch.py |","| studio/tools/../other.py |"],
    ["| landmarks/k11/close/k11-arch.js |","| landmarks/k11/k11-musea.js |"]
  ]){
    assert.throws(()=>plan(gallery,table.replaceAll(before,after),true));
  }
});

test("a measured part can use code with its implementation and evidence",()=>{
  const note=`## 專屬構件與工法
| part | form | method | source | reason | recipe | asset | factory | view | result |
|---|---|---|---|---|---|---|---|---|---|
| gallery | measured | parametric | https://www.kpf.com/project/k11-musea | repeated spans | - | landmarks/k11/k11-musea.js | - | arches | checked spacing |`;
  assert.equal(plan(gallery,note,false)[0].method,"parametric");
  assert.throws(()=>plan(gallery,note.replace("measured | parametric","surface | material"),false),/finish/);
});

test("retaining just one of a repeated part on the close map fails",()=>{
  const ctx={
    makePart:()=>({isBufferGeometry:true,attributes:{position:{count:3}}}),
    buildHongKongLandmark(id,tier){
      const geometry=ctx.makePart();
      return {traverseVisible(visit){visit({isMesh:true,geometry,isInstancedMesh:true,count:tier?1:4});}};
    }
  };
  assert.throws(()=>traceMeshes("example",ctx,["makePart"]),/different instance counts/);
});

test("calling and discarding a factory, or only using it in one tier, fails",()=>{
  for(const missing of ["mapExterior","viewer"]){
    const ctx={
      makePart:()=>({isBufferGeometry:true,attributes:{position:{count:3}}}),
      buildHongKongLandmark(id,tier="viewer"){
        const geometry=ctx.makePart();
        return {traverseVisible(visit){visit({isMesh:true,geometry:tier===missing?{}:geometry});}};
      }
    };
    assert.throws(()=>traceMeshes("example",ctx,["makePart"]),new RegExp("no attached visible mesh in "+missing));
  }
});

// --rebuild across Blender patch releases: same shape, different numbering, still passes.
import {compareMeshes,parseMesh} from "./hybrid.mjs";
const factory=(p,i)=>`// test\nwindow.t=T=>{\n  const g=new T.BufferGeometry();\n  g.setAttribute("position",new T.Float32BufferAttribute(${JSON.stringify(p)},3));\n  g.setIndex(${JSON.stringify(i)});\n  g.scale(.0001,.0001,.0001);\n  g.computeVertexNormals();return g;\n}};\n`;
// A 1 m square plate on a 5 x 5 grid, in 0.1 mm units.
const plate=(shift=[0,0,0],order=false)=>{
  const p=[],i=[];
  for(let z=0;z<5;z++)for(let x=0;x<5;x++)p.push(x*2500+shift[0],shift[1],z*2500+shift[2]);
  for(let z=0;z<4;z++)for(let x=0;x<4;x++){
    const a=z*5+x,b=a+1,c=a+5,d=a+6;
    i.push(...(order?[a,b,d,a,d,c]:[a,b,c,b,d,c]));
  }
  if(!order) return {p,i};
  const map=[...Array(25).keys()].reverse(),q=[];
  for(const old of map)q.push(p[3*old],p[3*old+1],p[3*old+2]);
  return {p:q,i:i.map(v=>map.indexOf(v))};
};
test("a rebuild that only renumbers and retriangulates counts as the same shape",()=>{
  const a=plate(),b=plate([0,0,0],true);
  assert.deepEqual(compareMeshes(parseMesh(factory(b.p,b.i)),parseMesh(factory(a.p,a.i))),[]);
  const near=plate([0,5,0]);
  assert.deepEqual(compareMeshes(parseMesh(factory(near.p,near.i)),parseMesh(factory(a.p,a.i))),[],"half a millimetre is within tolerance");
});
test("a moved or missing part fails the rebuild",()=>{
  const a=plate(),moved=plate([0,300,0]);
  assert.notDeepEqual(compareMeshes(parseMesh(factory(moved.p,moved.i)),parseMesh(factory(a.p,a.i))),[]);
  const cut=plate();cut.i=cut.i.slice(0,-6);
  assert.notDeepEqual(compareMeshes(parseMesh(factory(cut.p,cut.i)),parseMesh(factory(a.p,a.i))),[]);
  assert.equal(parseMesh("window.x=1;"),null);
});
