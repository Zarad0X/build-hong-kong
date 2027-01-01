// Every landmark folder must be complete enough for the atlas to load it, and the shared
// files must stay free of per-landmark wiring, so that adding a landmark never means
// editing a file someone else is also editing.
import assert from "node:assert/strict";
import {readFile, readdir} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import test from "node:test";
import {shardOf, shards} from "./landmark-checks.mjs";
import {besideProblems, lintRegistry, loadRegistry, propProblems, source, streetProblems, viewerLightProblems} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";

test("every landmark folder is a complete, valid register entry",async()=>{
  const {errors,places}=await lintRegistry();
  assert.deepEqual(errors,[]);
  assert(places.length>0);
});

test("the street area a landmark names exists and reaches all round it",()=>{
  const areas=[{id:"quay",coordinates:[114.17,22.28],box:[-200,-200,200,200]}],at=(x,streets="quay")=>streetProblems({streets,breadth:60,coordinates:[114.17+x/(111195*Math.cos(22.28*Math.PI/180)),22.28]},areas);
  assert.deepEqual(at(0),[]);assert.deepEqual(at(169),[]);
  assert.match(at(184.5)[0],/15 m past the edge/);assert.match(at(0,"pier")[0],/must name a street area .*quay/);
});

test("the landmarks beside one exist, are others, and can touch it",()=>{
  const list=[["hall",0],["wing",80],["pier",400]].map(([id,x])=>({id,breadth:60,coordinates:[114.17+x/(111195*Math.cos(22.28*Math.PI/180)),22.28]})),say=beside=>besideProblems({...list[0],beside},list);
  assert.deepEqual(say(["wing"]),[]);
  for(const [beside,words] of [["wing",/must be a list/],[[],/must be a list/],[["wing","wing"],/each once/],[["hall"],/not another/],[["tower"],/not another/],[["pier"],/316 m away/]])assert.match(say(beside)[0],words);
});

test("index.html loads only shared scripts; landmarks come from their folders",async()=>{
  const page=await readFile(path.join(source,"index.html"),"utf8");
  const scripts=[...page.matchAll(/<script defer src="([^"?]+)/g)].map(match=>match[1]).filter(name=>!name.startsWith("vendor/"));
  assert.equal(scripts.at(-1),"app.js");
  assert.equal(scripts.at(-2),"loader.js");
  assert.equal(scripts[0],"registry.js","registry.js must come first: the other scripts read window.HK_LANDMARKS");
  assert.equal(new Set(scripts).size,scripts.length,"a script is listed twice");
  const landmarkScripts=scripts.filter(name=>name.startsWith("landmarks/"));
  assert.deepEqual(landmarkScripts,[],"index.html must not list landmark scripts. Put them in src/landmarks/<id>/ and the loader fetches them.");
});

test("no loose scripts in src/: each belongs to a landmark folder, shared/, districts/ or the page",async()=>{
  const page=await readFile(path.join(source,"index.html"),"utf8");
  const listed=new Set([...page.matchAll(/<script defer src="([^"?]+)/g)].map(match=>match[1]));
  const loose=(await readdir(source)).filter(name=>name.endsWith(".js")&&!listed.has(name)&&name!=="sw.js"); // the worker of the packed site is not a script of the page
  assert.deepEqual(loose,[],"A landmark's script goes in src/landmarks/<id>/ (or close/). Code several landmarks share goes in src/shared/ and is listed in index.html, or is a prop kind in src/shared/props/.");
  for(const folder of ["shared","districts"]){
    for(const name of (await readdir(path.join(source,folder))).filter(name=>name.endsWith(".js")))
      assert(listed.has(`${folder}/${name}`),`src/${folder}/${name} is not loaded by index.html`);
  }
});

// A landmark gets its behaviour from landmark.json or its own generator, never from shared code
// that checks which landmark it is. These are the shapes such a special case takes.
const specialCase=[
  [/\b(?:\w+\.)?id\s*[!=]==?\s*["']/,"compares an id with a fixed name"],
  [/["']\s*[!=]==?\s*(?:\w+\.)?id\b/,"compares an id with a fixed name"],
  [/\[\s*["'][^\]]*\]\s*\.(?:includes|indexOf)\(\s*(?:\w+\.)?id\s*\)/,"looks an id up in a fixed list"],
  [/new Set\(\s*\[\s*["'][^\]]*\]\s*\)\s*\.has\(\s*(?:\w+\.)?id\s*\)/,"looks an id up in a fixed set"],
  [/\}\s*\)?\s*\[\s*(?:\w+\.)?id\s*\]/,"looks an id up in a fixed table"],
];
test("shared code has no landmark special cases",async()=>{
  const ids=(await loadRegistry()).map(place=>place.id);
  const files=["app.js","loader.js",...(await readdir(source)).filter(name=>name.endsWith(".js")&&!["app.js","loader.js"].includes(name)),
    ...(await readdir(path.join(source,"shared"))).map(name=>`shared/${name}`),
    ...(await readdir(path.join(source,"shared","props"))).map(name=>`shared/props/${name}`),
    ...(await readdir(path.join(source,"districts"))).map(name=>`districts/${name}`)].filter(name=>name.endsWith(".js"));
  const found=[];
  for(const file of files){
    (await readFile(path.join(source,file),"utf8")).split("\n").forEach((line,index)=>{
      for(const [pattern,what] of specialCase) if(pattern.test(line)) found.push(`src/${file}:${index+1} ${what}: ${line.trim().slice(0,120)}`);
      // A landmark id in quotes on a line that also handles an id.
      if(/\bid\b/.test(line)) for(const id of ids) if(new RegExp(`["']${id}["']`).test(line)) found.push(`src/${file}:${index+1} names "${id}": ${line.trim().slice(0,120)}`);
    });
  }
  assert.deepEqual([...new Set(found)],[],"Describe the landmark in src/landmarks/<id>/landmark.json (fields: docs/architecture.md#登記欄位), or give its generator a hook (userData.detailViews, setPreviewView, mapDatum), instead of a special case in shared code. A new kind of behaviour becomes a new field for every landmark.");
});

test("a landmark lists the prop kinds its scripts call, and only kinds that exist",()=>{
  const kinds=["bus","tree"];
  assert.deepEqual(propProblems(undefined,"group.add(box)",kinds),[]);
  assert.deepEqual(propProblems(["tree"],"const a=HK_PROPS.tree({seed:1},detail)",kinds),[]);
  assert.match(propProblems(undefined,"const a=window.HK_PROPS.tree({seed:1},detail)",kinds).join(),/does not list "tree"/);
  assert.match(propProblems(["tree"],"P=HK_PROPS; HK_PROPS.bus({},d); HK_PROPS.tree({},d)",kinds).join(),/does not list "bus"/);
  assert.match(propProblems(["oak"],"",kinds).join(),/"oak", which is not a prop kind/);
  assert.match(propProblems("tree","",kinds).join(),/must be a list/);
  assert.deepEqual(propProblems([],"HK_PROPS.triangles(model)",kinds),[],"helpers are not kinds");
});

test("district specs are well formed",async()=>{
  const ctx=await atlasContext();
  const ids=new Set((await loadRegistry()).map(place=>place.id));
  for(const name of ["tstSite","centralSite"]){
    const site=ctx[name];
    assert(site&&Array.isArray(site.members),`window.${name} is missing`);
    for(const id of site.members) assert(ids.has(id),`${name}.members names "${id}", which is not a landmark`);
    if(site.viewerLight) assert.deepEqual(viewerLightProblems(site.viewerLight),[],`${name}.viewerLight`);
    for(const table of ["memberLabels","memberViews"]) for(const id of Object.keys(site[table]??{}))
      assert(site.members.includes(id),`${name}.${table} names "${id}", which is not a member`);
    assert(typeof site.linkLabel==="string"&&site.linkLabel,`${name}.linkLabel is missing`);
  }
});

test("the landmark checks are dealt out once each, with one test file per shard",async()=>{
  const places=await loadRegistry(),all=[...Array(shards).keys()];
  assert.deepEqual(all.flatMap(shard=>shardOf(places,shard).map(place=>place.id)).sort(),places.map(place=>place.id).sort());
  const here=fileURLToPath(new URL(".",import.meta.url));
  const files=(await readdir(here)).filter(name=>/^landmarks-\d+\.test\.mjs$/.test(name));
  const run=[];
  for(const file of files) run.push(...[...(await readFile(path.join(here,file),"utf8")).matchAll(/checkLandmarks\((\d+)\)/g)].map(match=>Number(match[1])));
  assert.deepEqual(run.sort((a,b)=>a-b),all,"tools/landmarks-<n>.test.mjs must run every shard in landmark-checks.mjs once");
});
