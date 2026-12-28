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

test("the close model is built during a zoom, waits for its shaders and fades in",async()=>{
  const ctx=await atlasContext();
  const result=await vm.runInContext(`(async()=>{
    const T=THREE,mat=()=>new T.MeshBasicMaterial(),box=m=>new T.Mesh(new T.BoxGeometry(10,20,10),m);
    const base=new T.Group(),wall=mat();base.add(box(wall));base.userData.facade={wall};base.updateMatrixWorld(true);
    const close=new T.Group(),near=mat();close.add(box(near));close.userData.facade={wall:near,view:{toLocal:new T.Matrix4(),eye:new T.Vector3()}};
    const kept={build:window.buildHongKongLandmark,batch:window.batchLandmarkForMap,loader:window.HK_LOADER,now:performance.now};
    let clock=1000,fetched=0,ready=false,run,compiled;performance.now=()=>clock;
    window.buildHongKongLandmark=()=>close;window.batchLandmarkForMap=m=>[...m.children];
    window.HK_LOADER={ready:()=>ready,load:async()=>{fetched++;ready=true;}};
    window.requestIdleCallback=f=>{run=f;return 1;};window.cancelIdleCallback=()=>{};
    const bounds=new T.Box3().setFromObject(base),camera=new T.PerspectiveCamera(50,1,.1,1000);
    const cache=window.createExteriorCache(()=>{});
    const lod=window.createLandmarkLod({scene:new T.Scene(),base,target:{place:{id:"x",name:"x"},meshes:[...base.children],bounds,center:new T.Vector3()},
      isScenery:()=>false,repaint(){},cache,busy:due=>!due,blend:()=>true,early:.5,
      warm:()=>new Promise(done=>{compiled=done;})},[10,40,160]);
    let inverse;const look=z=>{camera.position.set(0,0,z);camera.updateMatrixWorld();camera.updateProjectionMatrix();
      const projection=camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse);inverse=projection.clone().invert();
      lod.measure(projection,1000,true);lod.update(inverse,true);};
    const tick=ms=>{clock+=ms;lod.update(inverse,true);return [base.visible,close.visible];};
    const out={};
    look(900);out.early=fetched;                       // about 12 px: only the scripts are asked for
    await null;await null;await null;look(600);out.held=!run;    // a phone in mid gesture, still small enough
    look(60);run();out.waiting=tick(16);               // due and built, but its shaders are not ready
    compiled();await null;await null;out.start=tick(16);out.half=tick(190);out.end=tick(400);
    // The two models take complementary samples while both are drawn.
    look(900);const calls=[],gl={SAMPLE_COVERAGE:1,enable(){},disable(){},sampleCoverage:(v,rest)=>calls.push([+v.toFixed(2),rest])},renderer={getContext:()=>gl};
    tick(190);for(const m of [base.children[0],close.children[0]])m.onBeforeRender(renderer);
    out.calls=calls;out.back=tick(400);out.idle=lod.inactive();
    Object.assign(window,{buildHongKongLandmark:kept.build,batchLandmarkForMap:kept.batch,HK_LOADER:kept.loader});performance.now=kept.now;
    return JSON.stringify(out);
  })()`,ctx);
  const out=JSON.parse(result);
  assert.equal(out.early,1);assert.equal(out.held,true);
  assert.deepEqual(out.waiting,[true,false]);assert.deepEqual(out.half,[true,true]);assert.deepEqual(out.end,[false,true]);
  assert.equal(out.calls.length,2);assert.equal(out.calls[0][0],out.calls[1][0]);
  assert.deepEqual(out.calls.map(c=>c[1]),[true,false]);
  assert.deepEqual(out.back,[true,false]);assert.equal(out.idle,true);
});

test("close models are built one at a time",async()=>{
  const ctx=await atlasContext();
  assert.deepEqual([...vm.runInContext("(()=>{const c=window.createExteriorCache(()=>{},8);return [c.turn(),c.turn()];})()",ctx)],[true,false]);
});

test("light close models stay built, heavy ones out of use make way",async()=>{
  const ctx=await atlasContext();
  assert.equal(vm.runInContext(`(()=>{
    const gone=[],model=(name,busy)=>({inactive:()=>!busy,away:()=>({a:9,c:5,d:1})[name]??0,evict:()=>gone.push(name)}),c=window.createExteriorCache(()=>{},2,100),out=[];
    const add=(name,bytes,busy)=>{const m=model(name,busy);out.push(c.available()&&c.reserve(m));c.weigh(m,bytes);};
    add("a",10);add("b",10,true);add("c",10);out.push(gone.join());   // three light ones, though two may show
    add("d",95);out.push(gone.join());                                // the farthest go, never one in use
    add("e",10,true);out.push(gone.join());
    return JSON.stringify(out);
  })()`,ctx),JSON.stringify([true,true,true,"",true,"a,c",true,"a,c,d"]));
});

test("long work goes in steps: the same result, a slice a frame, and two models are never made in turns",async()=>{
  const ctx=await atlasContext();
  const out=JSON.parse(await vm.runInContext(`(async()=>{
    const said=[],kept=performance.now;let clock=0;performance.now=()=>clock;
    const build=window.inSteps(function*(name,n){for(let i=0;i<n;i++){clock+=4;said.push(name+i);yield;}return n*2;});
    const whole=build("w",3),alone=said.splice(0).join();
    const frames=[];let run;const work=window.createWorkQueue(later=>later?5:10,f=>{run=f;}),frame=()=>{const go=run;run=null;go();frames.push(said.splice(0).join());};
    const later=work.add(window.stepsOf(build,"later",4),true);
    frame();                                                 // the later one is begun …
    const made=work.add(window.stepsOf(build,"a",4));
    const dropped=work.add(window.stepsOf(build,"x",50));dropped.cancel();
    const bad=work.add((function*(){throw new Error("no");})()).catch(e=>e.message);
    frame();frame();                                         // … and finished first, now at full speed
    while(run)frame();
    performance.now=kept;
    return JSON.stringify({whole,alone,frames,later:await later,made:await made,bad:await bad,busy:work.busy(),plain:[...(function*(){said.push(yield* window.stepsOf(x=>x+1,4));})()].length+said.pop()});
  })()`,ctx));
  assert.deepEqual(out,{whole:6,alone:"w0,w1,w2",frames:["later0,later1","later2,later3,a0","a1,a2,a3",""],later:8,made:8,bad:"no",busy:false,plain:5});
});

test("the viewer's model goes before the map's, once the map has finished the one it is making",async()=>{
  const ctx=await atlasContext();
  const out=await vm.runInContext(`(async()=>{
    const said=[],due=[],one=function*(name){for(let i=0;i<3;i++){said.push(name+i);yield;}};
    const map=window.createWorkQueue(()=>1e-9,run=>due.push(run)),viewer=window.createWorkQueue(()=>1e-9,run=>due.push(run),true);
    map.add(one("a"));map.add(one("b"));due.shift()();       // the map has begun a …
    viewer.add(one("v"));
    for(let i=0;i<40&&due.length;i++)due.shift()();
    return said.join();
  })()`,ctx);
  assert.equal(out,"a0,a1,a2,v0,v1,v2,b0,b1,b2");
});
