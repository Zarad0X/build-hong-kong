// The detail check (tools/detail.mjs) on small hand-made models.
import assert from "node:assert/strict";
import test from "node:test";
import {atlasContext} from "./sandbox.mjs";
import {analyse, detailProblems, detailRule, readDetailBaseline} from "./detail.mjs";
import {loadRegistry} from "./registry.mjs";

const ctx=await atlasContext(),T=ctx.THREE;
// A 20 m hall and `count` roof-tile caps, each a sphere of `segments` scaled to 16 cm.
function temple(count,[w,h],material=new T.MeshStandardMaterial({color:0x216b4a})){
  const root=new T.Group();
  root.add(new T.Mesh(new T.BoxGeometry(20,8,12),new T.MeshStandardMaterial({color:0xd8c8a0})));
  const caps=new T.InstancedMesh(new T.SphereGeometry(1,w,h),material,count);
  const m=new T.Matrix4();
  for(let i=0;i<count;i++)caps.setMatrixAt(i,m.makeScale(.08,.08,.08).setPosition(i%40*.3,8,Math.floor(i/40)*.3));
  root.add(caps);
  return root;
}

test("hundreds of round tile caps fail; the same caps with few segments pass",()=>{
  const heavy=analyse(ctx,temple(2000,[12,8]));
  assert(heavy.small.share>detailRule.failShare);
  const problems=detailProblems("x",heavy).problems;
  assert.equal(problems.length,1);
  assert.match(problems[0],/SphereGeometry.*#216b4a.*× 2,000.*0\.16 m.*168 triangles/);
  assert.deepEqual(detailProblems("x",analyse(ctx,temple(2000,[6,4]))).problems,[]);
});
test("a recorded landmark may not get worse",()=>{
  const report=analyse(ctx,temple(2000,[12,8]));
  assert.deepEqual(detailProblems("old",report,{old:report.small.share}).problems,[]);
  assert.equal(detailProblems("old",report,{old:report.small.share-.1}).problems.length,1);
});
test("large surfaces in one flat colour warn; a texture or surface shader does not",()=>{
  const flat=analyse(ctx,temple(0,[6,4]));
  assert.equal(flat.bare.share,1);
  assert.equal(detailProblems("x",flat).warnings.length,1);
  const painted=temple(0,[6,4]);
  painted.children[0].material.map=new T.Texture();
  assert.equal(analyse(ctx,painted).bare.share,0);
  const shaded=temple(0,[6,4]);
  shaded.children[0].material.onBeforeCompile=()=>{};
  assert.equal(analyse(ctx,shaded).bare.share,0);
});
test("the detail baseline names only landmarks that exist",async()=>{
  const ids=new Set((await loadRegistry()).map(place=>place.id));
  assert.deepEqual(Object.keys(await readDetailBaseline()).filter(id=>!ids.has(id)),[],"remove these from tools/detail-baseline.json");
});
