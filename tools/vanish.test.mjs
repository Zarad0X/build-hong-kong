import assert from "node:assert/strict";
import test from "node:test";
import {atlasContext} from "./sandbox.mjs";
import {vanished,vanishProblems} from "./vanish.mjs";

test("a pier that only the near exterior has is found; paving, leaves and a thin edge are not",async()=>{
  const ctx=await atlasContext(),T=ctx.THREE,stone=new T.MeshBasicMaterial(),leaf=new T.MeshBasicMaterial({alphaTest:.5});
  const model=(...boxes)=>{const g=new T.Group();for(const [w,h,d,x,z,m=stone] of boxes){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,h/2,z);g.add(o);}return g;};
  const far=model([20,40,20,0,0]),near=model([20,40,20,0,0],[10,5,40,40,0],[30,.2,30,-40,0],[20,8,20,0,60,leaf],[1,9,40,80,0]);
  const list=vanished(ctx,far,near);
  assert.equal(list.length,1);assert(Math.abs(list[0].area-38*8)<50&&list[0].x===40&&list[0].top===5,JSON.stringify(list));
  assert.match(vanishProblems("a",list)[0],/vanish/);assert.deepEqual(vanishProblems("a",vanished(ctx,near,near)),[]);
});
