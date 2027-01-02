import test from "node:test";
import assert from "node:assert/strict";
import {deflateRawSync} from "node:zlib";
import {agree,feet,gltfTriangles,grid,heights,levels,openZip,sheet,turned,walls} from "./ruler.mjs";

test("the grid agrees with the Lands Department's own conversion to a centimetre",()=>{
  for(const [p,e,n] of [[[114.172423,22.300156],835809.317,817913.021],[[114.1585,22.2816],834374.393,815858.343],[[114.0222,22.4445],820346.219,833905.207],[[114.2118,22.2193],839868.932,808959.932]]){
    const g=grid(p);assert.ok(Math.abs(g[0]-e)<.01&&Math.abs(g[1]-n)<.01,`${p}: ${g}`);}
  assert.equal(sheet([835809,817923]),"11-SW-4B");
  assert.equal(sheet([835755,817253]),"11-SW-4D");
  assert.equal(sheet([835809,818100]),"11-NW-24D");
});

test("one file is read out of a zip without the rest",async()=>{
  const body=Buffer.from("wall ".repeat(400)),raw=deflateRawSync(body),name=Buffer.from("BUILDING/a.gltf"),pad=Buffer.alloc(200000,7);
  const local=Buffer.alloc(30);local.writeUInt32LE(0x04034b50,0);local.writeUInt16LE(name.length,26);
  const at=pad.length,head=Buffer.alloc(46);head.writeUInt32LE(0x02014b50,0);head.writeUInt16LE(8,10);head.writeUInt32LE(raw.length,20);head.writeUInt32LE(body.length,24);head.writeUInt16LE(name.length,28);head.writeUInt32LE(at,42);
  const from=at+30+name.length+raw.length,end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50,0);end.writeUInt32LE(46+name.length,12);end.writeUInt32LE(from,16);
  const file=Buffer.concat([pad,local,name,raw,head,name,end]);let read=0;
  const zip=await openZip(file.length,async(a,b)=>{const d=file.subarray(a,b+1);read+=d.length;return d;});
  assert.deepEqual(zip.names,["BUILDING/a.gltf"]);assert.equal(String(await zip.read(zip.names[0])),String(body));assert.ok(read<70000,`${read} bytes read`);
});

// A box as the department writes it: z up in the mesh, turned by the node; x, height, north when it comes out.
function box(x0,x1,n0,n1,h0,h1){
  const c=[[x0,n0,h0],[x1,n0,h0],[x1,n1,h0],[x0,n1,h0],[x0,n0,h1],[x1,n0,h1],[x1,n1,h1],[x0,n1,h1]],ix=[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]].flatMap(([a,b,d,e])=>[a,b,d,a,d,e]);
  const bin=Buffer.alloc(96+ix.length*2);c.flat().forEach((v,i)=>bin.writeFloatLE(v,i*4));ix.forEach((v,i)=>bin.writeUInt16LE(v,96+i*2));
  return gltfTriangles({scenes:[{nodes:[0]}],nodes:[{matrix:[1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1],children:[1]},{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0},indices:1}]}],
    accessors:[{bufferView:0,componentType:5126,count:8},{bufferView:1,componentType:5123,count:ix.length}],bufferViews:[{byteOffset:0},{byteOffset:96}]},bin);
}
test("a terrace too low and a wall too far in are found, and what is right is not",()=>{
  const frame={half:40,cell:.5},official=[...box(-20,20,-10,10,10,60),...box(-20,20,-25,-10,10,25)],ours=[...box(-20,18.5,-10,10,0,50),...box(-20,20,-25,-10,0,14)];
  const O=heights(official,frame),M=heights(ours,frame),datum=agree(O,M);
  assert.ok(Math.abs(datum-10)<.01);
  const [tower,terrace]=levels(O,M,{datum});
  assert.ok(Math.abs(tower.ours-tower.official)<.01);assert.ok(Math.abs(terrace.ours-terrace.official+1)<.01);
  assert.ok(Math.abs(terrace.z-17.5)<1,"z grows to the south");
  const found=walls(official,ours,{datum}),east=found.find(w=>Math.round(w.facing)===90&&w.y1>40),north=found.find(w=>Math.round(w.facing)===0),west=found.find(w=>Math.round(w.facing)===270);
  assert.ok(Math.abs(north.off)<.01&&Math.abs(west.off)<.01);assert.ok(Math.abs(east.off+1.5)<.01,`${east.off}`);
});
test("official walls inside another solid are not asked for, walls of a court are",()=>{
  const ring=[...box(-20,20,10,20,0,25),...box(-20,20,-20,-10,0,25),...box(-20,-10,-10,10,0,25),...box(10,20,-10,10,0,25)],at=(list,facing,x)=>list.some(w=>Math.round(w.facing)===facing&&Math.abs(w.x-x)<.1);
  const court=walls(ring,ring,{datum:0});
  assert.ok(at(court,90,-10)&&at(court,270,10)&&at(court,90,20)&&at(court,270,-20));
  const tower=walls([...box(-30,30,-30,30,0,15),...box(-9,9,-9,9,0,15),...box(-9,9,-9,9,15,60)],box(-30,30,-30,30,0,15),{datum:0});
  assert.ok(tower.some(w=>w.y1>59)&&!tower.some(w=>w.y1<16&&Math.abs(w.x)<10&&Math.abs(w.z)<10));
});
test("the ground is told from the feet of the walls, not from walls that start on a roof",()=>{
  assert.deepEqual(feet([{facing:2,y0:-3.4},{facing:91,y0:-3.6},{facing:359,y0:-3.5},{facing:180,y0:34}]),{low:-3.6,high:-3.5});
});
test("a model with a heading is measured in its own metres",()=>{
  const [x,z]=turned(0,-10,90);assert.ok(Math.abs(x-10)<1e-9&&Math.abs(z)<1e-9);
});

test("the open walls of a building, and whose piece a piece is",async()=>{
  const {openWalls,outlines,owner}=await import("./ruler-street.mjs");
  const box=(id,x0,z0,x1,z1,h=20)=>[id,0,h,6,2,"","","",[[x0,z0,x1,z0,x1,z1,x0,z1].map(v=>v*10)]],all=outlines([box(1,0,0,10,8),box(2,10,0,20,8),[1,20,40,6,2,"","","",[[20,20,80,20,80,60,20,60]]]]);
  assert.deepEqual(all.map(b=>[b.id,b.h]),[[1,40],[2,20]]);
  // Two party walls: the lower neighbour does not hide the taller building's side, the taller one hides the lower's.
  assert.deepEqual(openWalls(all[0],all).map(w=>w.slice(4).map(v=>Math.round(v)+0).join()).sort(),["-1,0","0,-1","0,1","1,0"]);
  assert.deepEqual(openWalls(all[1],all).map(w=>w.slice(4).map(v=>Math.round(v)+0).join()).sort(),["0,-1","0,1","1,0"]);
  const [ax,az,bx,bz]=openWalls(all[1],all).find(w=>w[5]>.9);assert.deepEqual([ax,az,bx,bz],[10,8,20,8]); // seen from the south, west is on the left
  assert.equal(owner([12,5,-2, 18,5,-2, 12,5,-7],all).id,2);assert.equal(owner([32,5,-2, 38,5,-2, 32,5,-7],all),null);
});
