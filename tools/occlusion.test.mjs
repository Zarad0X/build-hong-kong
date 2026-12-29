import assert from "node:assert/strict";
import test from "node:test";
import {atlasContext} from "./sandbox.mjs";

const one=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],quad=(a,b,c,d)=>[...a,...b,...c,...a,...c,...d];
const part=(...quads)=>({position:new Float32Array(quads.flat()),index:null,matrices:new Float32Array(one)});
// Open ground, a wall 10 m high along z = 0, and a canopy 2 m deep at a height of 4 m.
const street=()=>part(quad([-20,0,-20],[-20,0,20],[20,0,20],[20,0,-20]),quad([-10,0,0],[10,0,0],[10,10,0],[-10,10,0]),quad([-10,4,0],[10,4,0],[10,4,2],[-10,4,2]));

test("light is lost under a canopy and at the foot of a wall, not in the open",async()=>{
  const {HK_OCCLUSION:o}=await atlasContext(),r=o.bake({parts:[street()],most:4e5}),at=(p,n)=>o.read(r,p,n);
  const open=at([0,8.5,0],[0,0,1]),under=at([0,3.5,0],[0,0,1]),soffit=at([0,4,1],[0,-1,0]),foot=at([0,0,.4],[0,1,0]);
  assert(open>.85,`a wall in the open keeps its light: ${open}`);
  for(const [name,value] of Object.entries({under,soffit,foot})) assert(value<open-.2&&value>.15,`${name}: ${value}`);
});

test("a room is known from the street by how little of the sky it sees",async()=>{
  const {HK_OCCLUSION:o}=await atlasContext(),P=(x,y,z)=>[x,y,z];
  // A room of 8 by 4 by 8 m with an open front of 2 by 2.4 m.
  const wall=(a,b)=>quad(P(a[0],0,a[1]),P(b[0],0,b[1]),P(b[0],4,b[1]),P(a[0],4,a[1])),flat=y=>quad(P(-4,y,-4),P(-4,y,4),P(4,y,4),P(4,y,-4));
  const r=o.bake({parts:[part(flat(0),flat(4),wall([-4,-4],[4,-4]),wall([-4,-4],[-4,4]),wall([4,-4],[4,4]),wall([-4,4],[-1,4]),wall([1,4],[4,4]),quad([-1,2.4,4],[1,2.4,4],[1,4,4],[-1,4,4]))],most:4e5});
  const sky=(x,y,z)=>{const c=[x,y,z].map((v,a)=>Math.floor((v-r.min[a])/r.cell/2));return r.sky[c[0]+c[1]*r.skySize[0]+c[2]*r.skySize[0]*r.skySize[1]]/255;};
  assert(sky(-2.5,1.5,-2.5)<.06,`the back of the room: ${sky(-2.5,1.5,-2.5)}`);assert(sky(0,1.5,6)>.3,`in front of it: ${sky(0,1.5,6)}`);
});

test("a tower keeps small cells for its lower floors, and a long thin bar costs little",async()=>{
  const {HK_OCCLUSION:o}=await atlasContext(),box=(w,h,d)=>part(quad([-w,0,d],[w,0,d],[w,h,d],[-w,h,d]),quad([-w,0,-d],[-w,h,-d],[w,h,-d],[w,0,-d]));
  const tower=o.bake({parts:[box(30,180,20)],most:4e5}),shed=o.bake({parts:[box(6,8,6)],most:4e5});
  assert(tower.cut>5&&tower.size[1]*tower.cell<40,`${tower.size[1]*tower.cell} m of the tower`);assert.equal(shed.cut,0);
  const bars={position:new Float32Array(quad([0,0,0],[.05,0,0],[.05,170,0],[0,170,0])),index:null,matrices:new Float32Array(Array.from({length:400},(_,i)=>one.with(12,i%20).with(14,i/20|0)).flat())};
  // Against the same block without bars, so that a busy computer does not fail it.
  const time=parts=>{const from=performance.now();o.bake({parts,most:4e5});return performance.now()-from;},tall=box(12,171,12);
  const without=time([tall]),within=time([tall,bars]);assert(within<without*12+500,`${Math.round(within)} ms, ${Math.round(without)} without bars`);
});

test("only entries that ask for it are changed, and batching stays allowed",async()=>{
  const {HK_OCCLUSION:o,THREE:T}=await atlasContext(),root=new T.Group();
  const wall=new T.MeshStandardMaterial(),glass=new T.MeshStandardMaterial({transparent:true}),lamp=new T.MeshBasicMaterial();
  for(const m of [wall,glass,lamp]) root.add(new T.Mesh(new T.BoxGeometry(2,2,2),m));
  o.apply(root);
  assert(Object.hasOwn(wall,"onBeforeCompile")&&wall.userData.mergeable);
  for(const m of [glass,lamp]) assert(!Object.hasOwn(m,"onBeforeCompile"));
  // The same material in a second model needs cells of its own.
  const other=new T.Group();other.add(new T.Mesh(new T.BoxGeometry(2,2,2),wall));o.apply(other);
  assert.notEqual(other.children[0].material,wall);
});

test("the shade can be sent to the card again after one of its wearers is given up",async()=>{
  const page=await atlasContext(),{HK_OCCLUSION:o,THREE:T}=page,sent=[];
  page.requestAnimationFrame=()=>{};page.URL={createObjectURL:()=>""};page.Blob=class{};
  page.Worker=class{postMessage(job){queueMicrotask(()=>this.onmessage({data:o.bake(job)}));}};
  o.upload=async cells=>{sent.push(cells);};
  const root=new T.Group(),wall=new T.MeshStandardMaterial();root.add(new T.Mesh(new T.BoxGeometry(2,2,2),wall));
  o.apply(root,{repaint(){}});
  const shader={uniforms:{},vertexShader:"#include <project_vertex>",fragmentShader:"#include <aomap_fragment>"};
  wall.onBeforeCompile(shader,{});await new Promise(done=>setTimeout(done,20));
  assert.equal(sent.length,2);
  for(const name of ["hkOcc","hkOccDay"]){const cells=shader.uniforms[name].value;assert(sent.includes(cells));cells.onUpdate?.(cells);assert(cells.image.data?.length>1,`${name} has lost its numbers`);}
});
