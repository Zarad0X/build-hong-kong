import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import {pack,unpacker} from "./pack.mjs";
import {loadRegistry,source} from "./registry.mjs";

const read=(code,name)=>{const ctx=vm.createContext({});ctx.window=ctx;vm.runInContext(unpacker,ctx);vm.runInContext(code,ctx);return JSON.parse(JSON.stringify(ctx[name]));};

test("a long list of whole numbers comes back exactly, shorter",()=>{
  const values=[];for(let i=0;i<2000;i++)values.push(Math.round(9e4*Math.sin(i*1.7))+(i%3)*50000-(i%7?0:12345678));
  const code=`window.a=${JSON.stringify(values)};window.b=[1,2,3]`,packed=pack(code);
  assert(packed.includes("hkNums(")&&packed.includes("[1,2,3]"));
  assert.deepEqual(read(packed,"a"),values);
  const mesh=[];for(let i=0;i<900;i++)mesh.push(30000+i*3,-20000-i,i%5);
  assert(pack(JSON.stringify(mesh)).length<JSON.stringify(mesh).length/2);
  // Decimals and short lists stay as they are.
  const decimals="window.a=["+Array.from({length:400},(_,i)=>i+.5).join(",")+"]";
  assert.equal(pack(decimals),decimals);
});

test("every sculpted part in the atlas can be packed and is still valid code",async()=>{
  let lists=0,before=0,after=0;
  for(const place of await loadRegistry())for(const file of place.scripts.close){
    const code=await readFile(path.join(source,file),"utf8"),packed=pack(code);
    if(packed===code)continue;
    new vm.Script(packed,{filename:file});
    lists+=packed.split("hkNums(").length-1;before+=code.length;after+=packed.length;
  }
  assert(lists>50&&after<before*.55,`${lists} lists, ${before} -> ${after}`);
});
