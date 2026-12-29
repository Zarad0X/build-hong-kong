// The pictures on the graphics card are no larger than can be seen (src/pictures.js).
import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import {atlasContext} from "./sandbox.mjs";

// A graphics card that only remembers what each texture holds.
const card=`
  const gl=new Proxy({live:new Map(),bound:null,TEXTURE_2D:1,
    createTexture(){const t={};this.live.set(t,null);return t;},bindTexture(_,t){this.bound=t;},deleteTexture(t){this.live.delete(t);},
    texStorage2D(_,levels,format,width,height){this.live.set(this.bound,{levels,width,height});}},{get:(o,k)=>k in o?o[k]:/^[A-Z]/.test(k)?k:()=>{}});
  const inside=new Map(),properties={get(o){if(!inside.has(o))inside.set(o,{});return inside.get(o);}};
  const renderer={getContext:()=>gl,properties,extensions:{get:()=>null},capabilities:{getMaxAnisotropy:()=>1}};
  window.OffscreenCanvas=class{};window.Blob=class{};window.URL={createObjectURL:()=>""};
  window.createImageBitmap=async()=>({close(){}});
  const Hired=class{postMessage({id}){queueMicrotask(()=>this.onmessage({data:{id,blob:{size:9}}}));}};
  const work={add:async steps=>{for(const _ of steps);}};
  const store=window.createPictureStore(renderer,{work,wake(){},Worker:Hired});
  const picture=()=>{const t=new THREE.CanvasTexture({width:1024,height:1024});const h=gl.createTexture();gl.bindTexture(1,h);gl.texStorage2D(1,11,"",1024,1024);properties.get(t).__webglTexture=h;return t;};
  const rest=()=>new Promise(done=>setTimeout(done,5));
  // A wall seen from \`metres\` away on a screen of 1000 dots, 90 degrees wide.
  const from=metres=>{const c=new THREE.PerspectiveCamera(90,1,.1,1e5);c.position.z=metres;c.updateMatrixWorld();return new THREE.Matrix4().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);};
  const held=t=>{const h=properties.get(t).__webglTexture;return gl.live.get(h.now??h);};
`;
const run=async code=>vm.runInContext(`(async()=>{${card}${code}})()`,await atlasContext());

test("a picture gives up the levels nobody can see, one kept in hand, and has them back before they are needed",async()=>{
  const seen=JSON.parse(await run(`
    const model=new THREE.Group(),t=picture(),wall=new THREE.Mesh(new THREE.PlaneGeometry(10,10),new THREE.MeshStandardMaterial({map:t}));
    model.add(wall);model.updateMatrixWorld(true);store.adopt(model,new Set([t.source]));
    const out=[];
    for(const metres of [2007,2007,2007,900,2007,20,20,20]){store.tend(from(metres),1000,true);await rest();store.tend(from(metres),1000,true);await rest();out.push(held(t).width);}
    return JSON.stringify({out,live:gl.live.size});`));
  // 10 m at 2000 m are 2.5 dots: eight levels could go, seven do. At 900 m that one is used up: another comes back.
  assert.deepEqual(seen.out.slice(2,5),[8,16,8]);
  // At 20 m, 250 dots and more: never fewer than one dot of the picture for each.
  assert(seen.out.at(-1)>=512,`near: ${seen.out}`);assert.equal(seen.live,1);
});

test("what one dot of a picture covers is measured along its longest stretch",async()=>{
  const out=JSON.parse(await run(`
    const all=steps=>{for(;;){const s=steps.next();if(s.done)return s.value;}},t=new THREE.CanvasTexture({width:100,height:100});
    const flat=new THREE.PlaneGeometry(10,4),bent=new THREE.PlaneGeometry(10,4).rotateX(.7).rotateY(1.1),row=new THREE.PlaneGeometry(10,4);
    for(let i=0;i<4;i++)row.attributes.uv.setY(i,.5);
    const twice=t.clone();twice.repeat.set(5,1);
    return JSON.stringify([[flat,t],[bent,t],[flat,twice],[row,t]].map(([g,p])=>all(store.spreadOf(g,p,100,100))).map(v=>v===Infinity?"whole":+v.toFixed(4)));`));
  assert.deepEqual(out,[.1,.1,.04,"whole"]);
});

test("pictures of unusual use stay whole",async()=>{
  const out=JSON.parse(await run(`
    const model=new THREE.Group(),own=picture(),kept=picture(),small=picture();small.image.width=small.image.height=64;
    const read=new THREE.MeshStandardMaterial();properties.get(read).uniforms={mine:{value:own}};
    model.add(new THREE.Mesh(new THREE.PlaneGeometry(1,1),read));
    for(const map of [own,kept,small])model.add(new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshStandardMaterial({map})));
    model.updateMatrixWorld(true);store.adopt(model,new Set([own.source,small.source]));
    for(let i=0;i<4;i++){store.tend(from(3000),1000,true);await rest();}
    return JSON.stringify([own,kept,small].map(t=>held(t).width));`));
  assert.deepEqual(out,[1024,1024,1024]);
});
