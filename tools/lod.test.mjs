// The switch between the distant and the close model on the map (src/boc-map-lod.js).
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {atlasContext} from "./sandbox.mjs";

test("a finish the close model lacks keeps the distant one at middle distance",async()=>{
  const ctx=await atlasContext();
  const result=vm.runInContext(`(()=>{
    const T=THREE,mat=()=>new T.MeshBasicMaterial(),box=m=>new T.Mesh(new T.BoxGeometry(10,20,10),m);
    const far={wall:mat(),glass:mat()},near={wall:mat(),view:{toLocal:new T.Matrix4(),eye:new T.Vector3()}};
    const base=new T.Group();base.add(box(far.wall),box(far.glass));base.userData.facade=far;base.updateMatrixWorld(true);
    const close=new T.Group();close.add(box(near.wall));close.userData.facade=near;
    const kept={build:window.buildHongKongLandmark,batch:window.batchLandmarkForMap,loader:window.HK_LOADER};
    window.buildHongKongLandmark=()=>close;window.batchLandmarkForMap=m=>[...m.children];window.HK_LOADER={ready:()=>true};
    let run;window.requestIdleCallback=f=>{run=f;return 1;};window.cancelIdleCallback=()=>{};
    const bounds=new T.Box3().setFromObject(base),camera=new T.PerspectiveCamera(50,1,.1,1000);
    camera.position.set(0,0,60);camera.updateMatrixWorld();camera.updateProjectionMatrix();
    const projection=camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse),inverse=projection.clone().invert();
    const lod=window.createLandmarkLod({scene:new T.Scene(),base,target:{place:{id:"x",name:"x"},meshes:[...base.children],bounds,center:new T.Vector3()},
      isScenery:()=>false,repaint(){},cache:window.createExteriorCache(()=>{})},[10,20,100000]);
    lod.measure(projection,1000,true);lod.update(inverse,true);run();lod.update(inverse,true);
    const middle=base.children.map(m=>m.material),active=!lod.inactive();
    lod.update(inverse,false);
    const after=base.children.map(m=>m.material);
    window.buildHongKongLandmark=kept.build;window.batchLandmarkForMap=kept.batch;window.HK_LOADER=kept.loader;
    return {active,wall:middle[0]===near.wall,glass:middle[1]===far.glass,back:after[0]===far.wall&&after[1]===far.glass};
  })()`,ctx);
  assert.deepEqual({...result},{active:true,wall:true,glass:true,back:true});
});

test("a tower seen by its roof ranks above a low building far behind it",async()=>{
  const ctx=await atlasContext();
  const result=vm.runInContext(`(()=>{
    const T=THREE,make=(id,[x,z],height)=>{
      const wall=new T.MeshBasicMaterial(),base=new T.Group(),mesh=new T.Mesh(new T.BoxGeometry(50,height,50).translate(0,height/2,0),wall);
      base.add(mesh);base.position.set(x,0,z);base.userData.facade={wall};base.updateMatrixWorld(true);
      return window.createLandmarkLod({scene:new T.Scene(),base,target:{place:{id,name:id},meshes:[mesh],bounds:new T.Box3().setFromObject(base),center:new T.Vector3()},
        isScenery:()=>false,repaint(){},cache:window.createExteriorCache(()=>{})},[50,30,78]);
    };
    const tower=make("tower",[0,0],200),low=make("low",[60,-400],20);
    const see=(eye,to)=>{
      const camera=new T.PerspectiveCamera(37,1.6,1,5000);
      camera.position.set(...eye);camera.lookAt(...to);camera.updateMatrixWorld();camera.updateProjectionMatrix();
      const projection=camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse);
      for(const lod of [tower,low])lod.measure(projection,1200,true);
      return [tower.priority(),low.priority()];
    };
    return {roof:see([0,330,260],[0,200,0]),street:see([60,120,-250],[60,0,-400])};
  })()`,ctx);
  assert.ok(result.roof[0]>result.roof[1],"looking at the roof: "+result.roof);
  assert.ok(result.street[1]>result.street[0],"looking at the low building: "+result.street);
});
