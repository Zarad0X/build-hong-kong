// The shared props are seeded generators: the same parameters always give the same model,
// another seed gives another individual, explicit facts are kept, and every detail stays
// within its triangle budget.
import assert from "node:assert/strict";
import test from "node:test";
import {atlasContext} from "./sandbox.mjs";

const budgets={tree:{map:800,close:6000},bus:{map:800,close:40000}};
const details=[["map","map"],["close","mapExterior"],["close",undefined]];

// Geometry, vertex colours and what each material shows: buses of one model share their
// geometry and differ in paint, pictures and grime.
function fingerprint(group){
  let sum=0,count=0;const looks=[];
  group.traverse(o=>{
    if(!o.isMesh)return;
    for(const name of ["position","color"]){
      const a=o.geometry.attributes[name]?.array??[];
      for(let i=0;i<a.length;i++)sum+=a[i]*((i%7)+1);
      count+=a.length;
    }
    for(const m of [].concat(o.material))looks.push(m.color?.getHexString(),m.map?.uuid,m.emissiveMap?.uuid,m.userData.grime?.dirt?.toFixed(3));
  });
  return `${count}:${sum.toFixed(4)}:${looks.join(",")}`;
}

test("props are deterministic per seed and differ between seeds",async()=>{
  const ctx=await atlasContext(),P=ctx.HK_PROPS;
  for(const make of [(seed,d)=>P.tree({species:"banyan",seed},d),(seed,d)=>P.bus({seed},d)]){
    for(const [,detail] of details){
      assert.equal(fingerprint(make(5,detail)),fingerprint(make(5,detail)));
      const prints=new Set(Array.from({length:8},(_,seed)=>fingerprint(make(seed,detail))));
      assert(prints.size>=7,`only ${prints.size} different models from 8 seeds at detail ${detail}`);
    }
  }
});

test("explicit facts are kept and do not shift the other random choices",async()=>{
  const ctx=await atlasContext(),P=ctx.HK_PROPS,T=ctx.THREE;
  const tree=P.tree({species:"banyan",seed:3,height:14,spread:20,form:"dome"});
  const box=new T.Box3().setFromObject(tree);
  assert(Math.abs(box.max.y-14)<14*.15,`banyan asked for 14 m is ${box.max.y.toFixed(1)} m tall`);
  assert.equal(tree.userData.prop.form,"dome");
  assert.equal(P.tree({seed:3,height:14}).userData.prop.lean,P.tree({seed:3}).userData.prop.lean);
  const bus=P.bus({seed:2,model:"e500mmc-12",livery:"citybus",routeNumber:"104",destination:["銅鑼灣","Causeway Bay"]});
  assert.deepEqual([bus.userData.prop.model,bus.userData.prop.livery,bus.userData.prop.routeNumber],["e500mmc-12","citybus","104"]);
  assert.equal(P.bus({seed:2}).userData.prop.dirt,P.bus({seed:2,livery:"kmb"}).userData.prop.dirt);
  for(const [model,length] of [["e500mmc-12",12],["e500mmc-12.8",12.8]])for(const detail of ["map",undefined]){
    const size=new T.Box3().setFromObject(P.bus({seed:1,model},detail).getObjectByName("prop_bus_body")).getSize(new T.Vector3());
    assert(Math.abs(size.x-length)<.02&&Math.abs(size.y-4.12)<.02&&Math.abs(size.z-2.55)<.02,`${model} ${detail??"close"} body is ${size.toArray().map(v=>v.toFixed(2))}`);
  }
});

test("props stay within their triangle budgets",async()=>{
  const ctx=await atlasContext(),P=ctx.HK_PROPS;
  for(const [kind,make] of [["tree",(seed,d)=>P.tree({seed},d)],["bus",(seed,d)=>P.bus({seed},d)]]){
    for(const [tier,detail] of details)for(let seed=0;seed<16;seed++){
      const n=P.triangles(make(seed,detail));
      assert(n<=budgets[kind][tier],`${kind} seed ${seed} at ${detail??"viewer"}: ${n} triangles, budget ${budgets[kind][tier]}`);
    }
  }
});

test("unknown names fail with the list of known ones",async()=>{
  const ctx=await atlasContext(),P=ctx.HK_PROPS;
  assert.throws(()=>P.tree({species:"oak"}),/Known: banyan/);
  assert.throws(()=>P.tree({form:"cone"}),/Known: dome/);
  assert.throws(()=>P.bus({model:"4-axle"}),/Known: e500mmc-12.8, e500mmc-12/);
  assert.throws(()=>P.bus({livery:"some-operator"}),/Known: kmb, kmb-red/);
});

// The Blender meshes (src/shared/props/bus-*.js, rebuilt by `npm run props -- rebuild`): every
// factory loads, is finite, has unit normals and texture coordinates inside the atlas.
test("the bus meshes are well formed and within the file limit",async()=>{
  const {readFile,readdir}=await import("node:fs/promises");
  const path=await import("node:path");
  const folder=path.join(import.meta.dirname,"..","src","shared","props");
  const files=(await readdir(folder)).filter(f=>/^bus-.*\.js$/.test(f));
  assert(files.length>=3,"bus-shell.js, bus-parts.js and bus-gear.js");
  const ctx=await atlasContext(),T=ctx.THREE;
  let factories=0;
  for(const file of files){
    const text=await readFile(path.join(folder,file),"utf8");
    assert(Buffer.byteLength(text)<=400*1024,file+" is over 400 KB");
    for(const [,name] of text.matchAll(/window\.(makeHKBus\w+)=/g)){
      factories++;
      const g=ctx[name](T),p=g.attributes.position.array,n=g.attributes.normal?.array,uv=g.attributes.uv?.array;
      assert(p.length&&p.every(Number.isFinite),name+": positions");
      assert(n,name+": normals");
      for(let i=0;i<n.length;i+=3)assert(Math.abs(Math.hypot(n[i],n[i+1],n[i+2])-1)<.02,name+": normal "+i/3);
      if(uv)assert(uv.every(v=>v>=0&&v<=1),name+": uv outside 0..1");
    }
  }
  assert(factories>=20,`only ${factories} factories`);
});

// The distant bus needs only bus.js: its shell is kept there, and the Blender meshes are
// loaded with the close tier.
test("the map bus needs no mesh file",async()=>{
  const ctx=await atlasContext();
  const vm=await import("node:vm");
  vm.runInContext(`for(const k of Object.keys(globalThis))if(k.startsWith("makeHKBus"))delete globalThis[k];`,ctx);
  const P=ctx.HK_PROPS,bus=P.bus({seed:4},"map");
  assert(P.triangles(bus)>300&&P.triangles(bus)<=800,`map bus has ${P.triangles(bus)} triangles`);
  assert.throws(()=>P.bus({seed:4}),/close tier/);
});
