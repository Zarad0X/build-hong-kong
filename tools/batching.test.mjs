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

test("the copies in one draw are put in order of size, colours along, so the small ones can be left out from afar",async()=>{
  const made=await run(`
    const root=new T.Group(),many=new T.InstancedMesh(new T.IcosahedronGeometry(.5,3),new T.MeshStandardMaterial(),40),m=new T.Matrix4(),colour=new T.Color(),red=[];
    for(let i=0;i<40;i++){const s=i%10===3?20:.1+i/100;many.setMatrixAt(i,m.makeScale(s,s,s).setPosition(i,0,0));many.setColorAt(i,colour.setRGB(i/40,0,0));}
    const gone=new T.InstancedMesh(new T.IcosahedronGeometry(.4,3),new T.MeshStandardMaterial({color:0xff0000}),40);for(let i=0;i<40;i++)gone.setMatrixAt(i,m.makeScale(0,0,0));
    root.add(many,gone);batchLandmarkForMap(root,none);
    const mesh=root.children.find(o=>o.userData.copySizes),sizes=[...mesh.userData.copySizes];
    for(let i=0;i<40;i++){mesh.getMatrixAt(i,m);mesh.getColorAt(i,colour);red.push(Math.abs(colour.r*40-m.elements[12])<1e-4);}
    return {sorted:sizes.every((s,i)=>!i||s<=sizes[i-1]),large:sizes.filter(s=>s>1).length,red:red.every(Boolean),sphere:mesh.boundingSphere.radius>19,count:mesh.count,sound:Number.isFinite(new T.Box3().setFromObject(root).max.x)};`);
  assert.deepEqual(made,{sorted:true,large:4,red:true,sphere:true,count:40,sound:true});
});

test("putting copies in order of size loses none and moves none",async()=>{
  const made=await run(`
    const m=new T.Matrix4(),lists=[];let ordered=0;
    for(let k=1;k<61;k++){
      const root=new T.Group(),many=new T.InstancedMesh(new T.IcosahedronGeometry(.31+k/7,3),new T.MeshStandardMaterial(),30),list=o=>{const out=[];for(let i=0;i<30;i++){o.getMatrixAt(i,m);out.push(m.elements.map(v=>v.toFixed(4)).join());}return out.sort().join(";");};
      for(let i=0;i<30;i++)many.setMatrixAt(i,m.makeScale(.1+(i*7%30)*.123,1/(k+3),.2+i/k/9).setPosition(i,k,0));
      many.scale.setScalar(1.1);const before=list(many);root.add(many);batchLandmarkForMap(root,none);
      const mesh=root.children[0];if(mesh.userData.copySizes)ordered++;
      lists.push(list(mesh)===before&&Number.isFinite(mesh.boundingSphere?.radius??0));
    }
    return {same:lists.every(Boolean),ordered:ordered>40};`);
  assert.deepEqual(made,{same:true,ordered:true});
});
test("instanced meshes of one shape each have a description of their own, with the same numbers",async()=>{
  const made=await run(`
    const root=new T.Group(),shape=new T.IcosahedronGeometry(1,3),m=new T.Matrix4();
    for(const colour of [0xff0000,0x00ff00]){const many=new T.InstancedMesh(shape,new T.MeshStandardMaterial({color:colour,roughness:colour?.3:.9}),40);for(let i=0;i<40;i++)many.setMatrixAt(i,m.makeTranslation(i,colour/1e6,0));many.renderOrder=colour;root.add(many);}
    batchLandmarkForMap(root,none);const [a,b]=root.children;HK_WEAR.all(root);HK_WEAR.all(root);
    return {two:root.children.length===2,own:a.geometry!==b.geometry,same:a.geometry.attributes.position===b.geometry.attributes.position,stays:a.geometry===root.children[0].geometry,ids:a.material.id!==b.material.id};`);
  assert.deepEqual(made,{two:true,own:true,same:true,stays:true,ids:true});
});
test("a flat pane seen from both sides is drawn once, a bent one back and front",async()=>{
  const made=await run(`
    const root=new T.Group(),glass=new T.MeshStandardMaterial({transparent:true,opacity:.4,side:T.DoubleSide,depthWrite:false}),m=new T.Matrix4();
    const flat=new T.Mesh(new T.PlaneGeometry(2,2,3,3),glass),bent=new T.Mesh(new T.CylinderGeometry(1,1,2,8),glass);
    const row=new T.InstancedMesh(new T.PlaneGeometry(1,1),glass,2),ring=new T.InstancedMesh(new T.PlaneGeometry(1,1),glass,2);
    for(let i=0;i<2;i++){row.setMatrixAt(i,m.makeTranslation(i,0,i));ring.setMatrixAt(i,m.makeRotationY(i));}
    root.add(flat,bent,row,ring);HK_WEAR.all(root);
    return [flat,bent,row,ring].map(o=>Array.isArray(o.material)?2:o.material.forceSinglePass?1:0).join();`);
  assert.equal(made,"1,2,1,2");
});
