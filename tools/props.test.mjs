// The shared props are seeded generators: the same parameters always give the same model,
// another seed gives another individual, explicit facts are kept, and every detail stays
// within its triangle budget.
import assert from "node:assert/strict";
import test from "node:test";
import {atlasContext} from "./sandbox.mjs";

// A context with every prop kind loaded at the close tier, as a landmark listing them would get.
async function propsContext(){
  const ctx=await atlasContext();
  await ctx.HK_LOADER.loadProps(Object.keys(ctx.HK_PROP_SCRIPTS),"close");
  return ctx;
}

// The banyan's close model is mostly leaf cards and the Blender trunk; its detail is in the
// leaf atlas, the bark and the trunk's shape (docs/props.md).
const budgets={tree:{map:800,close:42000},bus:{map:200,close:3000}};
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
  const ctx=await propsContext(),P=ctx.HK_PROPS;
  for(const make of [(seed,d)=>P.tree({species:"banyan",seed},d),(seed,d)=>P.bus({seed},d)]){
    for(const [,detail] of details){
      assert.equal(fingerprint(make(5,detail)),fingerprint(make(5,detail)));
      const prints=new Set(Array.from({length:8},(_,seed)=>fingerprint(make(seed,detail))));
      assert(prints.size>=7,`only ${prints.size} different models from 8 seeds at detail ${detail}`);
    }
  }
});

test("explicit facts are kept and do not shift the other random choices",async()=>{
  const ctx=await propsContext(),P=ctx.HK_PROPS,T=ctx.THREE;
  const tree=P.tree({species:"banyan",seed:3,height:14,spread:20,form:"dome"});
  const box=new T.Box3().setFromObject(tree);
  assert(Math.abs(box.max.y-14)<14*.15,`banyan asked for 14 m is ${box.max.y.toFixed(1)} m tall`);
  assert.equal(tree.userData.prop.form,"dome");
  assert.equal(P.tree({seed:3,height:14}).userData.prop.lean,P.tree({seed:3}).userData.prop.lean);
  const bus=P.bus({seed:2,model:"2-axle",livery:"yellow",routeNumber:"104",destination:["銅鑼灣","Causeway Bay"]});
  assert.deepEqual([bus.userData.prop.model,bus.userData.prop.livery,bus.userData.prop.routeNumber],["2-axle","yellow","104"]);
  const size=new T.Box3().setFromObject(bus.getObjectByName("prop_bus_body")).getSize(new T.Vector3());
  assert(Math.abs(size.x-11.3)<.05&&Math.abs(size.y-4.08)<.05&&Math.abs(size.z-2.55)<.05,`2-axle bus body is ${size.toArray().map(v=>v.toFixed(2))}`);
});

test("props stay within their triangle budgets",async()=>{
  const ctx=await propsContext(),P=ctx.HK_PROPS;
  for(const [kind,make] of [["tree",(seed,d)=>P.tree({seed},d)],["bus",(seed,d)=>P.bus({seed},d)]]){
    for(const [tier,detail] of details)for(let seed=0;seed<16;seed++){
      const n=P.triangles(make(seed,detail));
      assert(n<=budgets[kind][tier],`${kind} seed ${seed} at ${detail??"viewer"}: ${n} triangles, budget ${budgets[kind][tier]}`);
    }
  }
});

test("unknown names fail with the list of known ones",async()=>{
  const ctx=await propsContext(),P=ctx.HK_PROPS;
  assert.throws(()=>P.tree({species:"oak"}),/Known: banyan/);
  assert.throws(()=>P.tree({form:"cone"}),/Known: dome/);
  assert.throws(()=>P.bus({model:"4-axle"}),/Known: 2-axle, 3-axle/);
  assert.throws(()=>P.bus({livery:"some-operator"}),/Known: cream-red/);
});

test("props load on demand: nothing in the shared bundle, a kind's close files only with the close tier",async()=>{
  const ctx=await atlasContext();
  assert.equal(ctx.HK_PROPS,undefined,"HK_PROPS must not be in the page's shared scripts");
  const kinds=ctx.HK_PROP_SCRIPTS;
  assert(kinds.tree&&kinds.bus,"tree and bus are prop kinds");
  for(const [kind,files] of Object.entries(kinds)){
    assert.equal(files.map[0],"shared/props/core.js");
    assert(files.close.every(file=>file.startsWith(`shared/props/${kind}-`)),`${kind}: close files are <kind>-*.js`);
  }
  await ctx.HK_LOADER.loadProps(["tree"],"map");
  assert.equal(typeof ctx.HK_PROPS.tree,"function");
  assert.equal(ctx.HK_PROPS.bus,undefined,"loading trees must not load buses");
  ctx.HK_PROPS.tree({seed:1},"map");
});

test("the banyan trunks from Blender decode, sit on the ground and carry their limb sockets",async()=>{
  const ctx=await atlasContext();
  await ctx.HK_LOADER.loadProps(["tree"],"close");
  const trunks=ctx.HK_BANYAN_TRUNKS;
  assert(Array.isArray(trunks)&&trunks.length>=4,"tree-trunks.js holds the trunk variants");
  for(const entry of trunks){
    const bytes=Buffer.from(entry.data,"base64"),n=entry.vertices;
    assert.equal(bytes.length,n*6+n+(n%2)+entry.triangles*6,`${entry.name}: packed size`);
    const pos=new Int16Array(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+n*6));
    const index=new Uint16Array(bytes.buffer.slice(bytes.byteOffset+n*7+n%2,bytes.byteOffset+bytes.length));
    assert(index.every(i=>i<n),`${entry.name}: triangle indices in range`);
    let minY=Infinity;for(let i=1;i<pos.length;i+=3)minY=Math.min(minY,pos[i]);
    assert(minY>=-80&&minY<=0,`${entry.name}: the cut at the ground is at ${minY} mm`);
    assert(entry.sockets.length>=3&&entry.sockets.every(s=>s.length===7&&s[1]>entry.fork-.5&&s[6]>0),`${entry.name}: limb sockets above the fork`);
  }
  // Every seed picks a trunk, scales it and continues its limbs: the trunk is in the model.
  const names=new Set();
  for(let seed=0;seed<16;seed++){
    const tree=ctx.HK_PROPS.tree({seed});
    assert(tree.getObjectByName("prop_banyan_trunk"),"the close banyan has the Blender trunk");
    names.add(tree.userData.prop.trunk);
  }
  assert(names.size>=3,`16 seeds use only ${names.size} trunk variants`);
});
