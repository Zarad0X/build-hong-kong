// The shared props are seeded generators: the same parameters always give the same model,
// another seed gives another individual, explicit facts are kept, and every detail stays
// within its triangle budget.
import assert from "node:assert/strict";
import test from "node:test";
import {analyse,detailProblems,leafCards} from "./detail.mjs";
import {atlasContext} from "./sandbox.mjs";

// A context with every prop kind loaded at the close tier, as a landmark listing them would get.
async function propsContext(){
  const ctx=await atlasContext();
  await ctx.HK_LOADER.loadProps(Object.keys(ctx.HK_PROP_SCRIPTS),"close");
  return ctx;
}

// The banyan's close model is mostly leaf cards and the Blender trunk; its detail is in the
// leaf atlas, the bark and the trunk's shape (docs/props.md).
const budgets={tree:{map:800,close:42000},bus:{map:800,close:40000},taxi:{map:450,close:20000},minibus:{map:300,close:26000},tram:{map:200,close:26000},ferry:{map:1000,close:12000},
  topiary:{map:600,close:18000},pot:{map:200,close:3000}};
const makers=P=>({tree:(seed,d)=>P.tree({seed},d),bus:(seed,d)=>P.bus({seed},d),taxi:(seed,d)=>P.taxi({seed},d),minibus:(seed,d)=>P.minibus({seed},d),tram:(seed,d)=>P.tram({seed},d),ferry:(seed,d)=>P.ferry({seed},d),
  topiary:(seed,d)=>P.topiary({form:"tree",seed,bed:["none","square","round"][seed%3]},d),pot:(seed,d)=>P.topiary({form:"pot",seed},d)});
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

test("tubes face outward, so a front-side material shows their near wall",async()=>{
  const ctx=await atlasContext();
  await ctx.HK_LOADER.loadProps(["tree"],"close");
  const {T,builder,tube}=ctx.HK_PROPS.lib,b=builder();
  tube(b,[new T.Vector3(0,0,0),new T.Vector3(1,0,0),new T.Vector3(2,0,0)],()=>.5,8,()=>[1,1,1]);
  const g=b.geometry(),pos=g.attributes.position,index=g.index.array;
  const p=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(pos,index[k]));
  const n=new T.Vector3().crossVectors(p[1].clone().sub(p[0]),p[2].clone().sub(p[0]));
  const centre=p[0].clone().add(p[1]).add(p[2]).multiplyScalar(1/3),out=new T.Vector3(0,centre.y,centre.z);
  assert(n.dot(out)>0,"the first face of a tube points away from its axis");
});

test("props are deterministic per seed and differ between seeds",async()=>{
  const ctx=await propsContext(),P=ctx.HK_PROPS;
  for(const make of Object.values(makers(P))){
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
  const bus=P.bus({seed:2,model:"e500mmc-12",livery:"citybus",routeNumber:"104",destination:["銅鑼灣","Causeway Bay"]});
  assert.deepEqual([bus.userData.prop.model,bus.userData.prop.livery,bus.userData.prop.routeNumber],["e500mmc-12","citybus","104"]);
  assert.equal(P.bus({seed:2}).userData.prop.dirt,P.bus({seed:2,livery:"kmb"}).userData.prop.dirt);
  for(const [model,length] of [["e500mmc-12",12],["e500mmc-12.8",12.8]])for(const detail of ["map",undefined]){
    const size=new T.Box3().setFromObject(P.bus({seed:1,model},detail).getObjectByName("prop_bus_body")).getSize(new T.Vector3());
    assert(Math.abs(size.x-length)<.02&&Math.abs(size.y-4.12)<.02&&Math.abs(size.z-2.55)<.02,`${model} ${detail??"close"} body is ${size.toArray().map(v=>v.toFixed(2))}`);
  }
});

test("props stay within their triangle budgets",async()=>{
  const ctx=await propsContext(),P=ctx.HK_PROPS;
  for(const [kind,make] of Object.entries(makers(P))){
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
  assert.throws(()=>P.topiary({form:"cone"}),/Known: tree, pot/);
  assert.throws(()=>P.topiary({bed:"oval"}),/Known: none, square, round/);
  assert.throws(()=>P.bus({model:"4-axle"}),/Known: e500mmc-12.8, e500mmc-12/);
  assert.throws(()=>P.bus({livery:"some-operator"}),/Known: kmb, kmb-red/);
  assert.throws(()=>P.tram({wire:9}),/5 to 6.5 m/);
});

test("the tram keeps its measured size, its facts and its wire",async()=>{
  const ctx=await propsContext(),P=ctx.HK_PROPS,T=ctx.THREE;
  for(const detail of ["map",undefined]){
    const tram=P.tram({seed:3,number:25,to:["跑馬地","Happy Valley"],wrap:null,wire:5.8},detail),body=new T.Box3().setFromObject(tram.getObjectByName("prop_tram_body")),size=body.getSize(new T.Vector3()),name=detail??"close";
    assert(Math.abs(size.x-9)<.05&&Math.abs(size.z-2)<.02&&Math.abs(body.max.y-4.46)<.03,`${name}: ${size.toArray().map(v=>v.toFixed(2))}, roof at ${body.max.y.toFixed(2)} m`);
    assert(Math.abs(new T.Box3().setFromObject(tram.getObjectByName("prop_tram_pole")).max.y-5.8)<.06,`${name}: the pole ends at the wire`);
    assert.deepEqual([tram.userData.prop.number,tram.userData.prop.wrap,tram.userData.prop.to[1]],["25",null,"Happy Valley"]);
  }
  assert.equal(P.tram({seed:2}).userData.prop.dirt,P.tram({seed:2,number:60,wrap:"#45214a"}).userData.prop.dirt);
});

test("ferries keep their size, their name and the water line",async()=>{
  const ctx=await propsContext(),P=ctx.HK_PROPS,T=ctx.THREE;
  for(const [model,length,beam] of [["lamma",28,8],["bay",35,10],["swift",30,8.6],["triple",65,14],["jet",47.5,11.8]])for(const detail of ["map",undefined]){
    const boat=P.ferry({model,name:"TEST",seed:1},detail),box=new T.Box3().setFromObject(boat),size=box.getSize(new T.Vector3()),name=`${model} ${detail??"close"}`;
    assert(Math.abs(size.x-length)<.3&&size.z>=beam-.05&&size.z<beam+.9,`${name}: ${size.toArray().map(v=>v.toFixed(2))}`);
    assert(box.min.y<-.4&&box.min.y>-1,`${name}: the hull starts ${box.min.y.toFixed(2)} m from the water`);
    assert.deepEqual([boat.userData.prop.name,boat.userData.prop.length],["TEST",length]);
  }
  assert.throws(()=>P.ferry({model:"junk"}),/lamma, bay, swift, triple/);
  // The jet takes its colours from the caller, shares its shape, and never comes up unasked.
  const jets=["red","blue","white"].map(hull=>P.ferry({model:"jet",hull,seed:1}).getObjectByName("prop_ferry_body"));
  assert(new Set(jets.map(j=>j.material)).size===3&&jets[1].geometry===jets[2].geometry);
  assert.throws(()=>P.ferry({model:"jet",hull:"pink"}),/red, blue, white/);
  for(let seed=0;seed<40;seed++)assert.notEqual(P.ferry({seed},"map").userData.prop.model,"jet");
  assert.equal(P.ferry({seed:4}).userData.prop.dirt,P.ferry({seed:4,name:"TEST"}).userData.prop.dirt);
});

test("clipped plants keep their stated size, stand on the ground and match between tiers",async()=>{
  const ctx=await propsContext(),P=ctx.HK_PROPS,T=ctx.THREE;
  const box=o=>new T.Box3().setFromObject(o);
  for(let seed=0;seed<8;seed++)for(const detail of ["map",undefined]){
    const tree=P.topiary({seed,height:6,spread:5,crownBase:2.4},detail),crown=box(tree.getObjectByName(detail?"prop_topiary_crown":"prop_topiary_leaves"));
    const width=Math.max(crown.max.x-crown.min.x,crown.max.z-crown.min.z),name=`seed ${seed} ${detail??"close"}`;
    assert(Math.abs(crown.max.y-6)<.6,`${name}: ${crown.max.y.toFixed(2)} m tall, asked for 6`);
    assert(Math.abs(width-5)<1.1,`${name}: ${width.toFixed(2)} m wide, asked for 5`);
    assert(Math.abs(crown.min.y-2.4)<.6,`${name}: crown starts at ${crown.min.y.toFixed(2)} m, asked for 2.4`);
    assert(box(tree).min.y>-.3&&box(tree).min.y<.02,`${name}: planted in the ground, from ${box(tree).min.y.toFixed(2)} m`);
    // No twig pokes out through the clipped face.
    const wood=box(tree.getObjectByName("prop_topiary_wood"));
    assert(wood.max.y<crown.max.y&&wood.max.x<crown.max.x&&wood.min.x>crown.min.x&&wood.max.z<crown.max.z&&wood.min.z>crown.min.z,`${name}: wood outside the crown`);
    const pot=box(P.topiary({form:"pot",seed,height:1.5,spread:.95},detail));
    assert(Math.abs(pot.max.y-1.5)<.15&&pot.min.y>-.02,`pot ${name}: ${pot.min.y.toFixed(2)} to ${pot.max.y.toFixed(2)} m`);
  }
  const facts=P.topiary({seed:3}).userData.prop,asked=P.topiary({seed:3,height:6.2,bed:"round"}).userData.prop;
  assert.deepEqual([asked.lean,asked.stems,asked.fresh,asked.height,asked.bed],[facts.lean,facts.stems,facts.fresh,6.2,"round"]);
  assert.throws(()=>P.topiary({height:2,crownBase:1.8}),/at least 0.8 m/);
});

test("clipped plants need neither the banyan nor any close-only file",async()=>{
  const ctx=await atlasContext();
  assert.deepEqual([...ctx.HK_PROP_SCRIPTS.topiary.close],[],"topiary has no close files");
  await ctx.HK_LOADER.loadProps(["topiary"],"close");
  assert.equal(ctx.HK_BANYAN_TRUNKS,undefined,"the banyan trunks must not be downloaded");
  assert.equal(ctx.HK_PROPS.tree,undefined);
  for(const form of ctx.HK_PROPS.topiaryForms)assert(ctx.HK_PROPS.triangles(ctx.HK_PROPS.topiary({form,seed:1}))>1000);
});

// The banyan as it was when clipped plants were added (its leaf helpers moved to core.js then).
// Changing the banyan on purpose? Look at the gallery, then update these numbers.
test("the banyan's output has not drifted",async()=>{
  const ctx=await propsContext(),out=[];
  for(const detail of ["map",undefined])for(const seed of [0,3]){
    let sum=0,count=0;
    ctx.HK_PROPS.tree({seed},detail).traverse(o=>{
      if(!o.isMesh)return;
      for(const name of ["position","normal","color","uv"]){const a=o.geometry.attributes[name]?.array??[];count+=a.length;for(let i=0;i<a.length;i++)sum+=a[i]*((i%7)+1);}
    });
    out.push([count,Math.round(sum)]);
  }
  assert.deepEqual(out,[[2580,8301],[2580,6591],[242560,619046],[251108,463333]]);
});

// The Blender meshes (src/shared/props/bus-*.js, rebuilt by `npm run props -- rebuild`): every
// factory loads, is finite, has unit normals and texture coordinates inside the atlas.
test("the bus meshes are well formed and within the file limit",async()=>{
  const {readFile,readdir}=await import("node:fs/promises");
  const path=await import("node:path");
  const folder=path.join(import.meta.dirname,"..","src","shared","props");
  const files=(await readdir(folder)).filter(f=>/^bus-.*\.js$/.test(f));
  assert(files.length>=3,"bus-shell.js, bus-parts.js and bus-gear.js");
  const ctx=await propsContext(),T=ctx.THREE;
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

// The distant bus needs only the map tier (core.js and bus.js, which keeps the distant shell);
// the Blender meshes in bus-*.js come with the close tier.
test("the map bus loads without the close files",async()=>{
  const ctx=await atlasContext();
  await ctx.HK_LOADER.loadProps(["bus"],"map");
  assert.equal(ctx.makeHKBusShell,undefined,"bus-shell.js must not load with the map tier");
  const P=ctx.HK_PROPS,bus=P.bus({seed:4},"map");
  assert(P.triangles(bus)>300&&P.triangles(bus)<=800,`map bus has ${P.triangles(bus)} triangles`);
  assert.throws(()=>P.bus({seed:4}),/close tier/);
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
    // The trunk's top is the fork's dome: round its middle, the highest point in each of 12
    // directions stays under a metre above the fork for most directions. Strands climbing
    // past the fork and turning back would stand there as a ring of posts.
    const ring=new Array(12).fill(0);
    for(let i=0;i<n;i++){
      const x=pos[i*3]/1000,y=pos[i*3+1]/1000,z=pos[i*3+2]/1000,h=Math.hypot(x,z);
      if(h<entry.radius*.3||h>entry.radius*.8)continue;
      const k=Math.floor((Math.atan2(z,x)+Math.PI)/(2*Math.PI)*12)%12;ring[k]=Math.max(ring[k],y);
    }
    const median=ring.sort((a,b)=>a-b)[6];
    assert(median<entry.fork+.9,`${entry.name}: round the trunk's top the strands reach ${median.toFixed(2)} m, the fork is at ${entry.fork} m`);
    // Each socket is measured on the mesh: what lies beyond it is within its radius, so the
    // branch grown there wraps the end of the limb.
    for(const s of entry.sockets){
      let worst=0;
      for(let i=0;i<n;i++){
        const v=[pos[i*3]/1000-s[0],pos[i*3+1]/1000-s[1],pos[i*3+2]/1000-s[2]],t=v[0]*s[3]+v[1]*s[4]+v[2]*s[5];
        if(t<.02)continue;
        const perp=Math.hypot(v[0]-t*s[3],v[1]-t*s[4],v[2]-t*s[5]);
        if(perp<s[6]*2)worst=Math.max(worst,perp-s[6]);
      }
      assert(worst<.02,`${entry.name}: the limb end beyond a socket sticks out ${worst.toFixed(3)} m`);
    }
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

// three.js runs onBeforeCompile before it expands #include, so a replacement aimed at text inside
// a chunk silently does nothing.
test("leaf cards are lit the same on both faces",async()=>{
  const ctx=await propsContext(),P=ctx.HK_PROPS,T=ctx.THREE;
  for(const [name,group] of [["banyan",P.tree({species:"banyan",seed:1})],["topiary",P.topiary({form:"tree",seed:1})],["pot",P.topiary({form:"pot",seed:1})]]){
    let leaves=0;
    group.traverse(o=>{
      if(!o.geometry?.attributes.card)return;
      const {vertexShader,fragmentShader}=T.ShaderLib.standard,shader={vertexShader,fragmentShader,uniforms:{}};
      o.material.onBeforeCompile(shader);
      assert.match(shader.fragmentShader,/float faceDirection = 1\.0;/,`${name}: ${o.name}`);
      assert.doesNotMatch(shader.fragmentShader,/#include <normal_fragment_begin>/);
      leaves++;
    });
    assert(leaves>0,`${name} has no leaf cards`);
  }
});

// The garden and the street materials exist only close up (docs/props.md).
const planted=(P,T,seed)=>{
  const group=new T.Group(),k=P.garden({group,seed}),sizes={},measure=(name,make)=>{
    const before=P.triangles(group);make();k.plant(name);sizes[name]=P.triangles(group)-before;};
  measure("norfolk",()=>k.norfolk(0,0,0,14,{age:.6}));measure("hoopPine",()=>k.hoopPine(8,0,0,15));
  for(const kind of ["airy","big","feather","olive","slim"])measure(kind,()=>k.broadleaf(16,0,0,5.5,{kind}));
  measure("fern",()=>k.fern(0,0,8,1.1));measure("clump",()=>k.clump(4,0,8,"white",.6));measure("bottleTree",()=>k.bottleTree(8,0,8,5));
  return {group,sizes};
};
test("garden plants are deterministic per seed, stay within their budgets and refuse the map tier",async()=>{
  const ctx=await propsContext(),P=ctx.HK_PROPS,T=ctx.THREE,a=planted(P,T,"a"),b=planted(P,T,"a"),c=planted(P,T,"b");
  assert.equal(fingerprint(a.group),fingerprint(b.group),"the same seed gives the same garden");
  assert.notEqual(fingerprint(a.group),fingerprint(c.group),"another seed gives another garden");
  const most={norfolk:9000,hoopPine:9000,airy:2500,big:6000,feather:6000,olive:7000,slim:6000,fern:200,clump:12,bottleTree:3500};
  for(const [name,n] of Object.entries(a.sizes)){
    assert(n>0,`${name}: something grows`);assert(n<=most[name],`${name}: ${n} triangles, at most ${most[name]}`);
  }
  const far=await atlasContext();await far.HK_LOADER.loadProps(["garden","street"],"map");
  assert.throws(()=>far.HK_PROPS.garden({}),/close detail only/);assert.throws(()=>far.HK_PROPS.street({}),/close detail only/);
});

const furnished=(ctx,seed)=>{
  const T=ctx.THREE,group=new T.Group(),hk=ctx.makeHKFinishes(new T.Group(),undefined),k=ctx.HK_PROPS.roadside({hk,group,seed});
  k.rail([[0,0],[9,0],[9,5]]);for(const x of [0,4,8]){k.signal(x,1);k.lamp(x,2);k.hydrant(x,3);k.bin(x,4);k.floodlight(x,3,5);k.cover(x,6);k.grate(x,7);}
  k.tactile(0,8,{count:6});k.line([[0,9],[20,9]],{dash:2,gap:4});k.line([[0,10],[20,10]],{color:"yellow"});
  return {group,k,made:k.finish("road")};
};
test("roadside furniture is deterministic per seed, drawn as instances and close range only",async()=>{
  const ctx=await propsContext(),P=ctx.HK_PROPS,a=furnished(ctx,"a"),b=furnished(ctx,"a"),c=furnished(ctx,"b");
  const matrices=o=>o.made.filter(m=>m.isInstancedMesh).map(m=>[...m.instanceMatrix.array].map(v=>v.toFixed(4)).join()).join("|");
  assert.equal(matrices(a),matrices(b),"the same seed gives the same street");
  assert.notEqual(matrices(a),matrices(c),"another seed leans and turns differently");
  assert(a.made.length<=30,`${a.made.length} meshes for everything placed`);
  assert.equal(a.k.finish().length,0,"nothing is drawn twice");
  // The dashes: four of 2 m in 20 m, so four quads.
  assert.equal(a.made.find(m=>m.name==="road_paint").geometry.index.count,4*6);
  const fresh=furnished(ctx,"a").k;fresh.line([[0,0],[4,0]]);fresh.line([[0,1],[4,1]],{wear:.3});
  assert.equal(new Set(fresh.finish().map(m=>m.material.customProgramCacheKey())).size,2,"fresh and worn paint are two materials");
  const T=ctx.THREE,far=new T.Box3().setFromObject(a.group);
  assert(far.min.y>-.05&&far.max.y<11,"everything stands on the ground");
  const keys=[a.k.asphalt(),a.k.asphalt({along:"x"}),a.k.bricks(),a.k.bricks({turn:true}),c.k.asphalt(),
    a.k.bricks({joint:{}}),a.k.bricks({mix:[[.2,.1,.1,.6],[.1,.1,.1,.4]]}),a.k.bricks({accent:{color:[.5,.3,.2],near:[[0,0,0,0,2]]}}),
    a.k.concrete(),a.k.concrete({path:true}),a.k.concrete({slab:[6,2.4]}),a.k.concrete({patch:0}),a.k.concrete({brush:.5})].map(m=>m.customProgramCacheKey());
  assert.equal(new Set(keys).size,keys.length,"surfaces that differ in code must not share a program");
  for(const m of [a.k.bricks({turn:true,joint:{width:.01},mix:[[.2,.1,.1,.6],[.1,.1,.1,.4]],accent:{color:[.5,.3,.2],near:[[0,0,3,0,2],[1,1,1,1,.5]],out:1.5}}),a.k.bricks(),a.k.concrete(),a.k.concrete({path:true,from:[.2,.2,.2],to:[.3,.3,.3]})]){
    const shader={uniforms:{},vertexShader:"#include <project_vertex>",fragmentShader:"#include <opaque_fragment>"};m.onBeforeCompile(shader);
    assert(!/undefined|NaN|\[object/.test(shader.fragmentShader),"every option of the concrete reaches the shader");
  }
  const tiles=new T.MeshStandardMaterial();tiles.defines.USE_UV="";const copy=c.k.fade([[0,0],[10,0]],{surface:tiles}).material;assert(copy!==tiles&&"USE_UV" in copy.defines&&!tiles.transparent,"a surface handed in keeps its defines");
  const map=await atlasContext();await map.HK_LOADER.loadProps(["roadside"],"map");
  assert.throws(()=>map.HK_PROPS.roadside({}),/close detail only/);
});

test("escalators refuse what no escalator can be",async()=>{
  const ctx=await propsContext(),{escalator}=ctx.HK_PROPS,bad=[[{},/height between the two floors/],[{rise:.4},/1 to 50/],[{rise:5,angle:32},/30 or 35/],[{rise:7,angle:35},/6 m only/],[{rise:5,step:.9},/0.6 or 0.8 or 1/],
    [{rise:8,flat:2},/3 to 4/],[{rise:5,flights:2,directions:"up"},/one for each/],[{rise:5,gap:-1},/clear distance/],[{rise:5,balustrade:"mesh"},/glass/],[{rise:5,light:"blue"},/handrail/],[{rise:5,handrail:"black"},/colour/],[{rise:5,length:9},/follows from rise and angle/]];
  for(const [o,why] of bad)assert.throws(()=>escalator.plan(o),why,JSON.stringify(o));
  const map=await atlasContext();await map.HK_LOADER.loadProps(["escalator"],"map");
  assert.throws(()=>map.HK_PROPS.escalator({rise:5}),/close detail only/);assert(map.HK_PROPS.escalator.plan({rise:5}).length>10,"the map model can ask for the plan");
});

test("escalators meet both floors, carry the handrail on the balustrade and stay light",async()=>{
  const ctx=await propsContext(),P=ctx.HK_PROPS,T=ctx.THREE,hk=ctx.makeHKFinishes(new T.Group(),undefined);
  const hit=(g,from,to)=>new T.Raycaster(new T.Vector3(...from),new T.Vector3(...to)).intersectObject(g,true)[0];
  for(const balustrade of ["glass","panel"])for(const angle of [30,35])for(const [rise,step] of [[1,.6],[3.37,.8],[5,1],[6,1]]){
    const g=P.escalator({hk,rise,angle,step,balustrade,light:"skirt",directions:"up"}),f=g.userData.prop,plan=P.escalator.plan({rise,angle,step,balustrade}),name=`${balustrade} ${angle} degrees, ${rise} m`;
    g.updateMatrixWorld(true);
    for(const [x,y] of [[f.start+.3,0],[f.length+.6,rise]])assert(Math.abs(hit(g,[x,y+2,0],[0,-1,0]).point.y-y)<1e-6,`${name}: the plate at ${x.toFixed(2)} lies in its floor`);
    let last=-1;
    for(let x=.02;x<f.length;x+=.03){
      const y=hit(g,[x,rise+3,0],[0,-1,0]).point.y;assert(y>=last-1e-6,`${name}: steps only rise`);assert(y-last<.25||last<0,`${name}: no riser above 24 cm`);last=y;
      assert(y-plan.y(x)<.01&&plan.y(x)-y<.24,`${name}: a step ${(y-plan.y(x)).toFixed(3)} m off its line`);
    }
    // From the middle outwards: the balustrade below, the handrail above it, on both sides and round the newels.
    for(const side of [-1,1])for(const x of [-.55,.2,f.length/2,f.length-.2,f.length+.55]){
      const y=plan.y(x),panel=hit(g,[x,y+.6,0],[0,0,side]),rail=hit(g,[x,rise+3,side*(step/2+.18)],[0,-1,0]);
      assert(panel&&Math.abs(panel.point.z)>step/2&&Math.abs(panel.point.z)<=step/2+.18,`${name}: a balustrade stands at ${x.toFixed(2)}`);
      const height=rail.point.y-y;assert(Math.abs(x)<f.length&&x>0?Math.abs(height-1)<.004:height>.85&&height<1,`${name}: handrail at ${height.toFixed(3)} m, x ${x.toFixed(2)}`);
      const edge=hit(g,[x,rail.point.y-.018,0],[0,0,side]);assert(Math.abs(Math.abs(edge.point.z)-step/2-.14)<.012,`${name}: the handrail lies over its balustrade`);
    }
    let bad=0;g.traverse(o=>{if(o.isMesh)for(const a of Object.values(o.geometry.attributes))for(const v of a.array)bad+=!Number.isFinite(v);});
    assert.equal(bad,0);assert(P.triangles(g)<=6000&&g.children.length<=4,`${name}: ${P.triangles(g)} triangles, ${g.children.length} draws`);
  }
  const two=P.escalator({hk,rise:5,flights:2,gap:.4,directions:["up","down"],seed:"a"}),same=P.escalator({hk,rise:5,flights:2,gap:.4,directions:["up","down"],seed:"a"}),other=P.escalator({hk,rise:5,flights:2,gap:.4,directions:["up","down"],seed:"b"});
  assert.equal(fingerprint(two),fingerprint(same));assert.notEqual(fingerprint(two),fingerprint(other));
  assert(two.children.length<=4&&Math.abs(new T.Box3().setFromObject(two).getSize(new T.Vector3()).z-3.7)<1e-4,"two flights and their gap, in the same draws");
  // Against a manufacturer's table (TK Elevator, page 10: 2 level steps, 30 degrees): 2.21 and 2.49 m beyond the slope's own length.
  const p=P.escalator.plan({rise:5});assert(Math.abs(p.overall-5*Math.sqrt(3)-4.7)<.12,`${p.overall.toFixed(2)} m over all`);
  const [from]=p.opening(.3);assert(p.y(from)+2.3<=4.71&&p.y(from+.05)+2.3>4.7,"the upper floor opens where the headroom ends");
});

test("street materials get their own shader for every set of options",async()=>{
  const ctx=await propsContext(),T=ctx.THREE,hk=ctx.makeHKFinishes(new T.Group(),undefined),s=ctx.HK_PROPS.street({hk}),t=ctx.HK_PROPS.street({hk,ground:"c*=.9;"});
  const all=[s.sheets("a",2.2,[.98]),s.sheets("a",3,[.98]),s.sheets("a",2.2),t.sheets("a",2.2),s.setts("a",0x777777,[.24,.14]),s.setts("a",0x777777,[.1,.1]),
    s.setts("a",0x777777,[.1,.1],{circle:[2,3]}),s.paving(0x999999,[.4,.75]),s.granite()];
  const keys=all.map(m=>m.customProgramCacheKey());
  assert.equal(new Set(keys).size,keys.length,"materials that differ in code must not share a program");
  for(const m of all){
    const shader={uniforms:{},vertexShader:"#include <project_vertex>",fragmentShader:"#include <opaque_fragment>"};m.onBeforeCompile(shader);
    assert(!/undefined|NaN|\[object/.test(shader.fragmentShader),"every option reaches the shader");
  }
});

// The bus texture runs from tail to nose on both sides. On the nearside the nose is to the
// left, so whatever is written there must be drawn turned over, or it reads backwards.
test("bus advertisements read the right way round on both sides",async()=>{
  const ctx=await propsContext(),create=ctx.document.createElement,written=[];
  ctx.document.createElement=()=>{
    const canvas=create.call(ctx.document,"canvas"),inner=canvas.getContext("2d"),stack=[];let sign=1;
    const own={save(){stack.push(sign);},restore(){sign=stack.pop();},scale(x){sign*=Math.sign(x);},
      fillText(text){written.push({text,sign});}};
    const context=new Proxy(inner,{get:(target,key)=>own[key]??target[key]});
    return {style:{},width:0,height:0,toDataURL:()=>"",getContext:()=>context};
  };
  ctx.HK_PROPS.bus({seed:3,ad:2},"map");
  assert.deepEqual(written.map(w=>w.sign),[-1,-1,1,1],"headline and small print: nearside turned over, offside not");
});

// A wall 8 m wide with a sill, turned by `turn`, on its pavement; an arcade 4 m deep when asked.
async function agedWall({turn=0,sill=true,coping=false,arcade=false}={}){
  const ctx=await propsContext(),T=ctx.THREE,root=new T.Group(),hk=ctx.makeHKFinishes(root,undefined),g=new T.Group();root.add(g);g.rotation.y=turn;
  const wall=new T.MeshStandardMaterial(),plain=new T.MeshStandardMaterial();
  const put=(m,w,h,d,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);};
  put(wall,8,6,4,0,3,0);if(sill)put(plain,2,.1,.25,0,2.5,2.12);if(coping)put(plain,8,.15,.4,0,6.075,1.9);if(arcade)put(plain,8,.3,4,0,4,4);
  const aged=ctx.HK_PROPS.weather({hk});aged(wall,"plaster");
  return {ctx,T,wall,runs:aged.finish(root),aged,hk};
}

test("weathering finds sills and copings on walls at any angle",async()=>{
  const count=async options=>(await agedWall(options)).runs;
  assert.equal(await count({sill:false}),0,"a wide flat roof drains elsewhere, not down its walls");
  assert.equal(await count(),1,"a sill drips on the wall it lies on");
  assert.equal(await count({coping:true}),2,"and so does a coping");
  assert.equal(await count({coping:true,turn:.7}),2,"whichever way the wall faces");
});

test("an arcade is dark inside and the open air is not",async()=>{
  const {wall}=await agedWall({arcade:true}),t=wall.weatherCover.image,row=k=>Math.max(...Array.from({length:t.width},(_,i)=>t.data[(k*t.width+i)*4]));
  const depth=Array.from({length:t.height},(_,k)=>row(k));
  assert.equal(depth[0],0);assert(Math.max(...depth)>30,"the distance to open sky is recorded");
  assert([...t.data].some((v,i)=>i%4===1&&v>70&&v<95),"and the height of the ceiling, 3.85 m of 12");
});

test("weathering lies over another surface, keeps its program apart and stays off the map",async()=>{
  const {ctx,T,aged,hk}=await agedWall(),keys=new Set();
  const compile=m=>{const s={uniforms:{},vertexShader:"#include <project_vertex>",fragmentShader:"#include <opaque_fragment>"};m.onBeforeCompile(s);keys.add(m.customProgramCacheKey());return s;};
  for(const lay of [()=>{},m=>hk.masonry(m,1,.5,1),m=>hk.tiles(m),m=>hk.glass("w",m)])for(const kind of ["concrete","shade"]){
    const m=new T.MeshStandardMaterial();lay(m);aged(m,kind);const s=compile(m);
    assert.equal(s.fragmentShader.match(/uniform\s+mat4\s+hkLocal/g)?.length,1,"hkLocal is declared once");
    assert(s.uniforms.wRuns&&s.uniforms.hkLocal);assert(!/undefined|NaN|\[object/.test(s.fragmentShader));
  }
  assert.equal(keys.size,4,"one program for each surface underneath, whatever the kind");
  assert.throws(()=>aged(new T.MeshStandardMaterial(),"marble"),/plaster, concrete/);
  assert.throws(()=>aged(new T.MeshStandardMaterial(),"plaster",{peel:.3}),/`under`/);
  assert.throws(()=>aged(new T.MeshStandardMaterial(),"stone",{stain:[.4,.4]}),/`stain` is a colour/);
  const dyed=new T.MeshStandardMaterial();aged(dyed,"stone",{stain:"#808080"});assert(Math.abs(compile(dyed).uniforms.wStain.value.y-.2159)<.001,"a colour is read as light, not letter by letter");
  const m=new T.MeshStandardMaterial();aged(m,"plaster",{mould:.4,peel:.3,under:"#b6b1a4"});const u=compile(m).uniforms;
  assert.equal(u.wMore.value.w,.4);assert.equal(u.wPeel.value.w,.3);assert.equal(keys.size,4,"mould and peeling need no program of their own");
  const map=await atlasContext();await map.HK_LOADER.loadProps(["weather"],"map");
  assert.throws(()=>map.HK_PROPS.weather({}),/close detail only/);
});

test("cladding asks for its colours, keeps its programs apart and works on the map",async()=>{
  const compile=m=>{const s={uniforms:{},vertexShader:"#include <project_vertex>",fragmentShader:"#include <opaque_fragment>"};m.onBeforeCompile(s);assert.equal(s.fragmentShader.match(/uniform\s+mat4\s+hkLocal/g).length,1);assert(!/undefined|NaN|\[object/.test(s.fragmentShader));return s;};
  for(const tier of ["map","close"]){
    const ctx=await atlasContext();await ctx.HK_LOADER.loadProps(["cladding","rooms"],tier);
    const T=ctx.THREE,hk=ctx.makeHKFinishes(new T.Group(),tier==="map"?"map":undefined),clad=ctx.HK_PROPS.cladding({hk,across:20,roofs:50,seed:"a street"}),std=(o={})=>new T.MeshStandardMaterial(o),c={sky:"#b9ccd6",town:"#4a5a62"};
    const all=[clad.glass(std(),c),clad.glass(std({transparent:true}),c),clad.glass(std(),{...c,uv:true}),clad.metal(std(),c),clad.metal(std(),{...c,ribs:{pitch:57,width:34,depth:34}}),clad.metal(std(),{...c,ribs:{pitch:57,width:34,depth:34,run:"across"}}),clad.tile(std(),{color:"#b9b2a4",grout:"#8a867c"})];
    if(tier==="close")all.push(clad.glass(ctx.HK_PROPS.rooms({hk})(std(),"office"),{...c,mirror:.4}));
    all.forEach(compile);assert.equal(new Set(all.map(m=>m.customProgramCacheKey())).size,all.length,"materials that differ in code must not share a program");
    // Sizes and colours are uniforms: two buildings share one program.
    assert.equal(clad.glass(std(),{sky:"#e3c98e",town:"#352a18",pane:[1.2,1.8]}).customProgramCacheKey(),all[0].customProgramCacheKey());
    assert.ok(all[0].userData.mergeable,"the map may merge panes");
    const mixed=compile(clad.tile(std(),{color:"#808080",second:"#404040",share:.3,grout:"#a3a5a2",size:[20,20]})).uniforms;
    assert.equal(mixed.cMix.value.w,.3);assert(mixed.cRib.value.x<.3,"the second colour of a mosaic is kept as a share of the first");
    // Sunk joints bend the normal before the lights and hand the flat one back; on the map only their shade is kept.
    const both=m=>{const s={uniforms:{},vertexShader:"#include <project_vertex>",fragmentShader:"#include <normal_fragment_maps>\n#include <opaque_fragment>"};m.onBeforeCompile(s);assert(!/undefined|NaN|\[object/.test(s.fragmentShader));return s;},brick={color:"#97685e",grout:"#7f5148",size:[235,76],joint:5};
    const flat=clad.tile(std(),brick),sunk=clad.tile(std(),{...brick,relief:3.5}),english=clad.tile(std(),{...brick,relief:3.5,bond:"english"});
    assert.equal(new Set([flat,sunk,english].map(m=>m.customProgramCacheKey())).size,3);assert.doesNotMatch(both(flat).fragmentShader,/cDeep|cFlat/,"without relief the shader is the old one");
    for(const m of [sunk,english]){const s=both(m),near=tier==="close";assert.equal(s.uniforms.cDeep.value.x,.0035);assert.equal(s.fragmentShader.includes("cFlat=normal"),near);assert.equal(s.fragmentShader.includes("{normal=cFlat;"),near);}
    const arch=both(clad.tile(std(),{...brick,relief:3.5,uv:true})).fragmentShader;
    assert.match(arch,/dFdx\(vUv\)/,"a pattern laid by the UV finds which way it runs");assert.doesNotMatch(both(clad.tile(std(),{...brick,relief:3.5})).fragmentShader,/vUv/);
    const slab={color:"#4b4643",grout:"#2a2729",size:[600,900],gloss:.6,tilt:.2},polished=both(clad.tile(std(),{...slab,sky:c.sky,town:c.town}));
    assert.match(polished.fragmentShader,/slab is flat/);assert.doesNotMatch(polished.fragmentShader,/squeezed into teeth/);assert.ok(Math.abs(polished.uniforms.cLean.value.x-.2*Math.PI/180)<1e-9);assert.ok(polished.uniforms.cUp.value.z<polished.uniforms.cSky.value.z,"overhead it mirrors the deeper sky");
    assert.throws(()=>clad.tile(std(),slab),/give `sky`/);assert.throws(()=>clad.tile(std(),{...slab,tilt:null,sky:c.sky}),/`tilt` too/);
    assert.throws(()=>clad.tile(std(),{...brick,relief:-1}),/`relief`/);assert.throws(()=>clad.tile(std(),{...brick,joint:0,relief:3}),/needs a `joint`/);assert.throws(()=>clad.tile(std(),{...brick,bond:"english"}),/`relief` too/);
    assert.throws(()=>clad.glass(std(),{sky:"#b9ccd6"}),/give `town`/);assert.throws(()=>clad.metal(std(),{...c,pitch:3}),/no option "pitch"/);assert.throws(()=>clad.metal(std(),{...c,ribs:{pitch:30,width:34,depth:9}}),/less than the pitch/);
    assert.throws(()=>clad.tile(std(),{color:"#b9b2a4"}),/give `grout`/);assert.throws(()=>clad.glass(all[0],c),/clad already/);
    // The colour asked for is the colour on the screen, after the viewer's film curve.
    const v=clad.light("#cdb083"),fit=x=>(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081),mul=(m,[x,y,z])=>m.map(([a,b,d])=>a*x+b*y+d*z);
    const film=mul([[1.60475,-.53108,-.07367],[-.10208,1.10813,-.00605],[-.00327,-.07276,1.07602]],mul([[.59719,.35458,.04823],[.076,.90834,.01566],[.0284,.13383,.83777]],[v.x,v.y,v.z].map(n=>n*1.15/.6)).map(fit));
    assert.equal(new T.Color(...film).getHexString(),"cdb083");
  }
});

test("rooms find each window, join its leaves and leave the panes light",async()=>{
  const ctx=await propsContext(),T=ctx.THREE,hk=ctx.makeHKFinishes(new T.Group(),undefined),rooms=ctx.HK_PROPS.rooms({hk});
  const sheet=(...boxes)=>{const p=[],n=[];for(const [x0,x1,y0,y1] of boxes){p.push(x0,y0,0,x1,y0,0,x1,y1,0,x0,y0,0,x1,y1,0,x0,y1,0);for(let i=0;i<6;i++)n.push(0,0,1);}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("normal",new T.Float32BufferAttribute(n,3));return g;};
  const glass=rooms(new T.MeshStandardMaterial({transparent:true,opacity:.4,metalness:.9}),"home");
  assert.equal(glass.transparent,false);assert.equal(glass.metalness,0);
  // Two leaves with a bar of 6 cm between them are one window; the next window is .5 m away.
  const root=new T.Group(),mesh=new T.Mesh(sheet([0,.7,0,1.2],[.76,1.46,0,1.2],[1.96,2.66,0,1.2]),glass);mesh.rotation.y=.7;root.add(mesh);
  assert.equal(rooms.finish(root).windows,2);
  assert.throws(()=>rooms.finish(new T.Group()),/no pane/);
  const at=(name,i)=>Array.from(mesh.geometry.attributes[name].array.slice(i*3,i*3+3)).map(v=>+v.toFixed(3));
  assert.deepEqual(at("roomMid",0),[.73,.6,0]);assert.deepEqual(at("roomMid",6),[.73,.6,0]);assert.deepEqual(at("roomAlong",0),[.73,0,0]);assert.deepEqual(at("roomUp",0),[0,.6,0]);assert.deepEqual(at("roomMid",12),[2.31,.6,0]);
  // Copies count one by one, a box has a pane on each side, and level glass holds no room.
  const many=new T.Group(),copies=new T.InstancedMesh(new T.BoxGeometry(1,1,.04),glass,3);for(let i=0;i<3;i++)copies.setMatrixAt(i,new T.Matrix4().makeTranslation(i*3,0,0));many.add(copies);
  many.add(new T.Mesh(new T.PlaneGeometry(4,4).rotateX(-Math.PI/2),glass));assert.equal(rooms.finish(many).windows,6);
  // Neighbours round a bend share corners in an indexed sheet, but not a room.
  const bend=new T.Group(),round=new T.Mesh(new T.CylinderGeometry(5,5,3,12,1,true),glass);bend.add(round);assert.equal(rooms.finish(bend).windows,12);
  assert(round.geometry.attributes.roomMid.array.every(Number.isFinite));
  const s={uniforms:{},vertexShader:"#include <project_vertex>",fragmentShader:"#include <opaque_fragment>"};glass.onBeforeCompile(s);
  assert.equal(s.fragmentShader.match(/uniform mat4 hkLocal/g).length,1);assert(!/undefined|NaN|\[object/.test(s.vertexShader+s.fragmentShader));
  // A seed may be a name, as in the other kits; a number that is not one would paint every room black.
  const seedOf=seed=>{const own=ctx.makeHKFinishes(new T.Group(),undefined),q=ctx.HK_PROPS.rooms({hk:own,seed})(new T.MeshStandardMaterial(),"shop"),s={uniforms:{},vertexShader:"#include <common>\n#include <project_vertex>",fragmentShader:"#include <common>\n#include <opaque_fragment>"};q.onBeforeCompile(s);return s.uniforms.rSeed.value;};
  assert.equal(seedOf(18),18);assert.ok(Number.isInteger(seedOf("a street"))&&seedOf("a street")!==seedOf("a square"));
  const paint=wall=>{const s={uniforms:{},vertexShader:"#include <common>\n#include <begin_vertex>",fragmentShader:"#include <common>\n#include <opaque_fragment>"};rooms(new T.MeshStandardMaterial(),"shop",{wall}).onBeforeCompile(s);return s.uniforms.rWall.value.toArray().map(n=>+n.toFixed(3)).join();};
  assert.equal(paint("#ffffff"),"1,1,1");assert.equal(paint([.5,.4,.3]),"0.5,0.4,0.3");
  assert.throws(()=>rooms(new T.MeshStandardMaterial(),"cave"),/home, hotel/);assert.throws(()=>rooms(new T.MeshBasicMaterial()),/MeshStandardMaterial/);
  const map=await atlasContext();await map.HK_LOADER.loadProps(["rooms"],"map");assert.throws(()=>map.HK_PROPS.rooms({}),/close detail only/);
});

test("grove plants are seeded, stay light, and their leaves are of a natural size",async()=>{
  const ctx=await propsContext(),{T}=ctx.HK_PROPS.lib,P=ctx.HK_PROPS;
  const grow=(visit,detail,seed="t")=>{const g=new T.Group(),k=P.grove({group:g,seed},detail);visit(k);k.plant("t");return g;};
  const plants=[...Object.keys(P.grove.TREES).map(kind=>[(k,s)=>k.tree(0,0,0,11,{kind,seed:s}),P.grove.TREES[kind].grown?6500:P.grove.TREES[kind].open?4600:2400,260]),...Object.keys(P.grove.PALMS).map(kind=>[(k,s)=>k.palm(0,0,0,9,{kind,seed:s}),P.grove.PALMS[kind].stumps?3000:1500,60]),
    ...Object.keys(P.grove.SHRUBS).map(kind=>[(k,s)=>k.shrubs([[0,0],[6,1]],{kind,seed:s}),700,100])];
  for(const [visit,close,far] of plants) for(const [detail,limit] of [[undefined,close],["map",far]]){
    const a=grow(k=>visit(k,1),detail),b=grow(k=>visit(k,1),detail),c=grow(k=>visit(k,2),detail);
    assert.equal(fingerprint(a),fingerprint(b));assert.notEqual(fingerprint(a),fingerprint(c));
    assert(P.triangles(a)<=limit,`${P.triangles(a)} triangles, budget ${limit}`);
    a.traverse(o=>{if(o.isMesh)for(const v of o.geometry.attributes.position.array)assert(Number.isFinite(v));});
    if(!detail)assert.equal(leafCards(ctx,a).share,0);
  }
  // A grown tree forks where it is told to, and its peeling bark and hanging leaves are sheets of their own.
  const part=(o,name)=>o.getObjectByName("t_grove_"+name),grown=(kind,o={})=>grow(k=>k.tree(0,0,0,14,{kind,spread:7,seed:3,...o}));
  assert(part(grown("melaleuca"),"bark")&&part(grown("melaleuca"),"hanging")&&!part(grown("melaleuca"),"leaves"));assert(part(grown("roadside"),"wood")&&!part(grown("roadside"),"bark"));
  assert(P.triangles(grown("roadside",{thin:.6}))<P.triangles(grown("roadside"))*.85);
  const box=new T.Box3().setFromObject(grown("roadside"));assert(box.max.y>11.5&&box.max.y<15.6&&box.max.x-box.min.x<11,`grown to ${box.max.y.toFixed(1)} m`);
  assert.notEqual(fingerprint(grown("roadside",{fork:.02})),fingerprint(grown("roadside",{fork:.4})));assert.throws(()=>grown("camphor",{fork:.3}),/fork/);assert.throws(()=>grown("roadside",{fork:.9}),/fork/);
  assert.throws(()=>grow(k=>k.palm(0,0,0,9,{kind:"plastic"})),/no palm "plastic"/);
  // A tint changes the colour of a plant in both tiers and nothing else.
  const read=(root,name)=>{const all=[];root.traverse(o=>{if(o.isMesh)all.push(...o.geometry.attributes[name].array);});return all.join();};
  for(const plant of [(k,tint)=>k.tree(0,0,0,11,{tint}),(k,tint)=>k.palm(0,0,0,6,{kind:"fan",tint}),(k,tint)=>k.shrubs([[0,0],[6,1]],{tint}),(k,tint)=>k.cover([[0,0],[4,0],[4,3],[0,3]],{tint})])for(const detail of [undefined,"map"]){
    const plain=grow(k=>plant(k),detail),even=grow(k=>plant(k,[1,1,1]),detail),grey=grow(k=>plant(k,[1.2,.9,.9]),detail);
    assert.equal(read(plain,"color"),read(even,"color"));assert.notEqual(read(plain,"color"),read(grey,"color"));assert.equal(read(plain,"position"),read(grey,"position"));
  }
});

test("leaf cards blown up to fill a crown are found, whatever places or scales them",async()=>{
  const ctx=await propsContext(),{T}=ctx.HK_PROPS.lib,rule=scale=>{
    const g=new T.Group(),k=ctx.HK_PROPS.garden({group:g,seed:"big"});
    k.broadleaf(0,0,0,9,{kind:"olive"});k.plant("t");g.scale.setScalar(scale);
    return detailProblems("t",analyse(ctx,g));
  };
  const said=lines=>lines.some(line=>line.includes("bigger than real ones"));
  assert(!said(rule(1).problems)&&!said(rule(1).warnings));
  assert(said(rule(4).problems));
});

test("steel takes its tint as a colour or as numbers and refuses anything else",async()=>{
  const ctx=await atlasContext();await ctx.HK_LOADER.loadProps(["street"],"close");
  const T=ctx.THREE,street=ctx.HK_PROPS.street({hk:ctx.makeHKFinishes(new T.Group(),undefined)}),tint=t=>{const s={uniforms:{},vertexShader:"#include <project_vertex>",fragmentShader:"#include <opaque_fragment>"},m=street.steel(new T.MeshStandardMaterial(),{tint:t})??null;m.onBeforeCompile(s);return s.uniforms.hsTint.value.toArray();};
  assert.ok(Math.abs(tint("#808080")[1]-.2159)<.001);assert.equal(tint([.5,.4,.3]).join(),"0.5,0.4,0.3");assert.throws(()=>tint([.5,.4]),/`tint` is a colour/);
});
