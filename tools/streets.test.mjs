import test from "node:test";
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {mkdtemp,readFile,readdir,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import path from "node:path";
import vm from "node:vm";
import {atlasContext} from "./sandbox.mjs";
import {root,source} from "./registry.mjs";
import {flickerReport} from "./flicker.mjs";
import {allowed,covered,inside,landmarkCover} from "./blocks.mjs";

const read=async name=>{const ctx=vm.createContext({});ctx.window=ctx;vm.runInContext(await readFile(path.join(source,name),"utf8"),ctx);return ctx;};

test("every street surface names the scripts that build it",async()=>{
  const {HK_STREETS}=await read("districts/streets.js"),files=await readdir(path.join(source,"districts/ground"));
  assert(HK_STREETS.length);
  const named=new Set(HK_STREETS.flatMap(street=>[...street.scripts]));
  assert.deepEqual([...named].sort(),files.map(name=>"districts/ground/"+name).sort());
  for(const {box,coordinates} of HK_STREETS) assert(box[0]<box[2]&&box[1]<box[3]&&coordinates.length===2);
});

test("the ordinary buildings and street trees of each surface build, and leave the landmarks alone",async()=>{
  const {HK_STREETS}=await read("districts/streets.js");
  for(const {id,coordinates,box,blocks,scripts,props} of HK_STREETS.filter(street=>street.blocks)){
    const ctx=await atlasContext(),T=ctx.THREE;
    await ctx.HK_LOADER.loadProps(props,"close");await ctx.HK_LOADER.files(scripts);
    const data=ctx.HK_BLOCK_DATA[id],within=([x0,z0,x1,z1],x,z)=>x>=x0-1&&x<=x1+1&&z>=z0-1&&z<=z1+1;
    assert(data.length>50);
    for(const [key,foot,top,floors,kind,wall,glass,roof,rings] of data){
      assert(top>foot&&top<260&&floors>=1&&[0,1,2,3,4,5].includes(kind),`${key}: foot, top, floors and kind`);
      for(const colour of [wall,glass,roof]) assert(/^[0-9a-f]{6}$/.test(colour),`${key}: colour`);
      for(const ring of rings) assert(ring.length>=6&&ring.length%2===0&&ring.every(Number.isInteger),`${key}: outline`);
    }
    const cover=await landmarkCover(coordinates,blocks);
    for(const [key,,,,,,,,rings] of data){
      const hit=covered(rings.map(ring=>ring.flatMap((v,i)=>i%2?[]:[[v/10,ring[i+1]/10]])),cover);
      assert(hit.share<=allowed+.03,`${key} stands ${Math.round(hit.share*100)}% on ${hit.by}`);
    }
    const city=ctx.buildStreetBlocks(id);city.updateMatrixWorld(true);
    let calls=0,triangles=0;city.traverse(o=>{if(o.isMesh){calls++;triangles+=o.geometry.index.count/3;assert(o.geometry.attributes.position.array.every(Number.isFinite));}});
    assert(calls===1&&triangles<60000,`${calls} draw calls, ${triangles} triangles`);
    const size=new T.Box3().setFromObject(city);assert(size.min.y>=-.01&&size.min.x>box[0]-40&&size.max.x<box[2]+40);
    // Every wall faces away from its building: a step along the normal leaves the outline.
    const [,,,,,,,,[ring]]=data.find(row=>row[8].length===1),points=ring.flatMap((v,i)=>i%2?[]:[[v/10,ring[i+1]/10]]);
    const at=city.children[0].geometry.attributes,n=data.indexOf(data.find(row=>row[8].length===1));
    if(n===0) for(let i=0;i<points.length*4;i+=4){
      const x=(at.position.getX(i)+at.position.getX(i+1))/2+at.normal.getX(i)*.05,z=(at.position.getZ(i)+at.position.getZ(i+1))/2+at.normal.getZ(i)*.05;
      assert(!inside(points,x,z),"a wall faces inwards");
    }
    const trees=ctx.HK_STREET_TREES[id];
    for(const [x,z,r] of trees) assert(within(box,x/10,z/10)&&r>10&&r<60,`tree at ${x/10}, ${z/10}`);
    const grown=ctx.buildStreetTrees(id),eye=new T.Vector3(0,60,0);
    const count=()=>{let copies=0,triangles=0,calls=0;grown.traverseVisible(o=>{if(!o.isMesh)return;calls++;copies+=o.count;triangles+=o.count*(o.geometry.index?.count??o.geometry.attributes.position.count)/3;});return {copies,triangles,calls};};
    const far=count();assert.equal(far.copies,trees.length);assert(far.triangles<200000&&far.calls<20);
    grown.userData.update(eye,true);const close=count();assert(close.triangles>far.triangles&&close.triangles<900000&&close.calls<70,JSON.stringify(close));
    grown.userData.update(eye,false);assert.deepEqual(count(),far);
  }
});

test("the built site carries the street surfaces its bundle asks for",async()=>{
  const out=await mkdtemp(path.join(tmpdir(),"hk-site-"));
  try{
    execFileSync(process.execPath,["tools/build-site.mjs",out],{cwd:root});
    const bundle=(await readdir(out)).find(name=>/^landmarks\.[a-f0-9]{10}\.js$/.test(name)),code=await readFile(path.join(out,bundle),"utf8");
    const asked=[...new Set(code.match(/ground\/[a-z0-9-]+\.[a-f0-9]{10}\.js/g)??[])].map(name=>name.slice(7)).sort();
    assert(asked.length>=2&&!code.includes("districts/ground/"));
    assert.deepEqual((await readdir(path.join(out,"ground"))).sort(),asked);
  }finally{await rm(out,{recursive:true,force:true});}
});

test("two surfaces in one plane are found, and hidden contacts are not",async()=>{
  const ctx=await atlasContext(),T=ctx.THREE;
  const scene=y=>{const g=new T.Group();
    const put=(color,w,h,d,py)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}));m.position.y=py;g.add(m);};
    put("#888888",10,1,10,.5);put("#cc2222",4,1,4,y);g.updateMatrixWorld(true);return g;};
  assert(flickerReport(ctx,scene(.5)).length,"tops at the same height flicker");
  assert.equal(flickerReport(ctx,scene(1.5)).length,0,"a block standing on another does not");
});
