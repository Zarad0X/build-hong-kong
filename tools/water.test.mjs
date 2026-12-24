// The shared reflecting water renders the scene a second time in the middle of a frame. After
// that, Three still cuts with the mirror's clipping plane until another render starts, so the
// glass and signs drawn after the water used to lose parts.
import assert from "node:assert/strict";
import test from "node:test";
import {atlasContext} from "./sandbox.mjs";

test("the water hands the renderer back without the mirror's clipping plane",async()=>{
  const ctx=await atlasContext(),T=ctx.THREE,scene=new T.Scene(),calls=[];
  const {surface}=ctx.taiOReflectiveWater(T,scene,0,100,100);
  const camera=new T.PerspectiveCamera(50,1.5,.1,1000);
  camera.position.set(0,20,60);camera.lookAt(0,0,0);camera.updateMatrixWorld();
  const planes=[],target={},renderer={clippingPlanes:planes,autoClear:true,shadowMap:{autoUpdate:true},target,
    getRenderTarget(){return this.target;},setRenderTarget(t){this.target=t;},
    getClearAlpha:()=>1,getClearColor:color=>color,setClearColor(){},clear(){},
    render(what,from){calls.push({what,from,planes:this.clippingPlanes,target:this.target,autoClear:this.autoClear});}};
  surface.onBeforeRender(renderer,scene,camera);
  assert.equal(calls.length,2);
  assert(calls[0].what===scene&&calls[0].planes.length===1,"first the reflection, cut at the water");
  const last=calls[1];
  assert(last.what!==scene&&last.what.children.length===0,"then an empty scene");
  assert(last.from===camera&&last.planes===planes&&last.target===target,"through the outer camera, with its own planes and target");
  assert.equal(last.autoClear,false,"without wiping the picture");
  assert(renderer.autoClear&&renderer.shadowMap.autoUpdate&&surface.visible,"and everything is as it was");
});
