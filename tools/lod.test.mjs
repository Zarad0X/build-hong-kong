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
