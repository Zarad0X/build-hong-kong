import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import {charactersIn,kaiFile,kaiUse,missing} from "./fonts.mjs";
import {loadRegistry,registryScript,source} from "./registry.mjs";

const places=await loadRegistry();

test("the Kai font on the page is small, readable and carries its licence",async()=>{
  const bytes=await readFile(path.join(source,kaiFile)),has=charactersIn(bytes);
  assert(bytes.length<400*1024,"src/"+kaiFile+" is over 400 KB");
  for(const c of "文武廟帝德同沾0") assert(has.has(c),"no "+c);
  assert.match(await readFile(path.join(source,"fonts/OFL.txt"),"utf8"),/SIL OPEN FONT LICENSE Version 1\.1/);
});

// New characters are added after a landmark is merged, so a gap is reported here and stops only publishing.
test("characters the Kai font still lacks",async t=>{
  const lacks=await missing(places);
  if(lacks.length) t.diagnostic(`src/${kaiFile} has no ${lacks.join(" ")}. The maintainer runs npm run fonts after merging.`);
});

test("every landmark that asks for a Kai typeface names one the page can supply",async()=>{
  for(const id of (await kaiUse(places)).ids){
    const place=places.find(p=>p.id===id);if(!place) continue;   // a street: its lettering is in fronts.js
    for(const file of [...place.scripts.map,...place.scripts.close]){
      const code=await readFile(path.join(source,file),"utf8");
      if(/BiauKai|DFKai|UKai|KaiTi/.test(code)) assert.match(code,/Kaiti TC|Kaiti SC|STKaiti/,file+": add \"Kaiti TC\" to the font list. See docs/realism.md.");
    }
  }
});

// loader.js with a stand-in for the browser: which fonts are fetched, and when.
async function page({installed=[],answer=()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(4)})}){
  const added=[],fetched=[];
  const ctx=vm.createContext({console:{warn(){}},setTimeout:(f)=>setTimeout(f,20),fetch:async url=>{fetched.push(url);return answer();},
    FontFace:class{constructor(name,from){this.family=name;this.from=from;}
      async load(){if(typeof this.from==="string"&&!installed.some(n=>this.from.includes(`"${n}"`))) throw new Error("absent");return this;}},
    document:{fonts:{add:f=>added.push(f.family)},createElement:()=>({remove(){}}),head:{append:tag=>queueMicrotask(()=>tag.onload())}}});
  ctx.window=ctx;
  vm.runInContext(registryScript(places,undefined,undefined,{url:kaiFile,ids:["man-mo-temple"]}),ctx);
  vm.runInContext(await readFile(path.join(source,"loader.js"),"utf8"),ctx);
  return {loader:ctx.HK_LOADER,added,fetched};
}
test("the font is fetched once, only near a landmark that writes with it",async()=>{
  const {loader,added,fetched}=await page({});
  await loader.load("man-mo-temple","map");await loader.load("hsbc","close");
  assert.deepEqual(fetched,[]);
  await loader.load("man-mo-temple","close");await loader.load("man-mo-temple","close");
  assert.deepEqual(fetched,[kaiFile]);assert.deepEqual(added,["Kaiti TC","Kaiti SC","STKaiti"]);
});
test("installed typefaces are kept",async()=>{
  const {loader,added,fetched}=await page({installed:["Kaiti TC","Kaiti SC","STKaiti"]});
  await loader.load("man-mo-temple","close");
  assert.deepEqual([added,fetched],[[],[]]);
});
test("a model still loads when the font cannot be fetched, and the next visit tries again",async()=>{
  const {loader,added,fetched}=await page({answer:()=>({ok:false,status:404})});
  await loader.load("man-mo-temple","close");await loader.load("man-mo-temple","close");
  assert.deepEqual([added,fetched.length],[[],2]);
});
