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

const read=async name=>{const ctx=vm.createContext({});ctx.window=ctx;vm.runInContext(await readFile(path.join(source,name),"utf8"),ctx);return ctx;};

test("every street surface names the scripts that build it",async()=>{
  const {HK_STREETS}=await read("districts/streets.js"),files=await readdir(path.join(source,"districts/ground"));
  assert(HK_STREETS.length);
  const named=new Set(HK_STREETS.flatMap(street=>[...street.scripts]));
  assert.deepEqual([...named].sort(),files.map(name=>"districts/ground/"+name).sort());
  for(const {box,coordinates} of HK_STREETS) assert(box[0]<box[2]&&box[1]<box[3]&&coordinates.length===2);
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
