// Drawing alike parts as one, and settling once what three.js would work out for every frame (src/map-batching.js).
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {atlasContext} from "./sandbox.mjs";
import {sharedUnkept} from "./landmark-checks.mjs";

const run=async code=>JSON.parse(await vm.runInContext(`(()=>{const T=THREE,none=()=>false;return JSON.stringify((()=>{${code}})());})()`,await atlasContext()));

test("plain parts that differ in colour, roughness or metalness are drawn as one and keep what they had",async()=>{
  const made=await run(`
    const root=new T.Group(),red=new T.MeshStandardMaterial({color:0xff0000,roughness:.9}),blue=new T.MeshStandardMaterial({color:0x0000ff,roughness:.2,metalness:.5});
    root.add(new T.Mesh(new T.BoxGeometry(1,1,1),red),new T.Mesh(new T.SphereGeometry(1,8,6),blue));
    batchLandmarkForMap(root,none);
    const [mesh]=root.children,{color,hkFinish}=mesh.geometry.attributes,box=24;
    return {meshes:root.children.length,first:[...color.array.slice(0,3)],last:[...color.array.slice(-3)],finish:[hkFinish.array[0],hkFinish.array[1],hkFinish.array[box*2],hkFinish.array[box*2+1]].map(v=>+v.toFixed(2)),white:mesh.material.color.getHex()===0xffffff,own:red.color.getHex()};`);
  assert.deepEqual(made,{meshes:1,first:[1,0,0],last:[0,0,1],finish:[.9,0,.2,.5],white:true,own:0xff0000});
});

test("parts stay apart when a picture, a side or a shader's input differs, and when the glazing is changed by name",async()=>{
  const counts=await run(`
    const count=(...materials)=>{const root=new T.Group();for(const m of materials)root.add(new T.Mesh(new T.BoxGeometry(1+Math.random(),1,1),m));batchLandmarkForMap(root,none);return root.children.length;};
    const plain=o=>new T.MeshStandardMaterial(o),hk=(uniforms,key="k")=>{const root=new T.Group(),f=makeHKFinishes(root,"exterior"),m=plain({color:0x445566});f.shader(m,key,"",uniforms);return m;};
    const later=hk({a:{value:1}});later.onBeforeCompile=()=>{};
    const glass=()=>{const root=new T.Group(),a=plain(),b=plain();for(const m of [a,b])root.add(new T.Mesh(new T.BoxGeometry(1+Math.random(),1,1),m));root.userData.facade={surfaces:{a,b}};batchLandmarkForMap(root,none);return root.children.length;};
    return {picture:count(plain({map:new T.Texture()}),plain({map:new T.Texture()})),side:count(plain(),plain({side:T.DoubleSide})),
      alone:count(later,hk({a:{value:1}})),glass:glass()};`);
  assert.deepEqual(counts,{picture:2,side:2,alone:2,glass:2});
});

test("a pane seen from both sides wears one material for each, and single and instanced meshes each their own",async()=>{
  const made=await run(`
    const root=new T.Group(),pane=new T.MeshStandardMaterial({transparent:true,side:T.DoubleSide,opacity:.4}),wall=new T.MeshStandardMaterial();
    const box=new T.BoxGeometry(1,1,1),a=new T.Mesh(box,pane),b=new T.Mesh(box,wall),c=new T.InstancedMesh(box,wall,3);root.add(a,b,c);
    HK_WEAR.all(root);const first=[a.material,c.material];HK_WEAR.all(root);
    pane.opacity=.7;
    return {sides:a.material.map(m=>m.side),follow:a.material.map(m=>m.opacity),groups:a.geometry.groups.length,shared:a.geometry.attributes.position===box.attributes.position,
      box:b.geometry===box&&box.groups.length,apart:b.material!==c.material,again:first[0]===a.material&&first[1]===c.material,of:HK_WEAR.of(a)===pane&&HK_WEAR.of(c)===wall};`);
  assert.deepEqual(made,{sides:[1,0],follow:[.7,.7],groups:2,shared:true,box:6,apart:true,again:true,of:true});
});

test("a picture used again by the next model has to be noted in HK_KEPT",async()=>{
  const ctx=await atlasContext(),T=ctx.THREE;
  const picture=()=>{const t=new T.DataTexture(new Uint8Array(4),1,1);return t;};
  const model=map=>new T.Mesh(new T.BoxGeometry(),new T.MeshBasicMaterial({name:"sign",map}));
  const once=picture(),twice=picture();
  assert.deepEqual(sharedUnkept(ctx,[model(once),model(picture())]),[]);
  assert.deepEqual(sharedUnkept(ctx,[model(twice),model(twice.clone())]),["sign"]);
  ctx.HK_KEPT.keep(new (vm.runInContext("Map",ctx))([["sign",twice]]));
  assert.deepEqual(sharedUnkept(ctx,[model(twice),model(twice.clone())]),[]);
});
