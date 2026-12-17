// Every landmark folder must be complete enough for the atlas to load it, and the shared
// files must stay free of per-landmark wiring, so that adding a landmark never means
// editing a file someone else is also editing.
import assert from "node:assert/strict";
import {readFile, readdir} from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import {lintRegistry, loadRegistry, source} from "./registry.mjs";

test("every landmark folder is a complete, valid register entry",async()=>{
  const {errors,places}=await lintRegistry();
  assert.deepEqual(errors,[]);
  assert(places.length>0);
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
  const loose=(await readdir(source)).filter(name=>name.endsWith(".js")&&!listed.has(name));
  assert.deepEqual(loose,[],"A landmark's script goes in src/landmarks/<id>/ (or close/). Code several landmarks share goes in src/shared/ and is listed in index.html.");
  for(const folder of ["shared","districts"]){
    for(const name of (await readdir(path.join(source,folder))).filter(name=>name.endsWith(".js")))
      assert(listed.has(`${folder}/${name}`),`src/${folder}/${name} is not loaded by index.html`);
  }
});

// The first landmarks were wired into app.js by id: thresholds, views, scenery, shadows,
// camera presets. Those now live in each landmark.json. A few viewer lighting rules and the
// two street districts still name landmarks in app.js; that list may shrink, never grow.
// A new landmark gets its behaviour from landmark.json or its own generator.
const legacy=new Set(["avenue","bc","boc","cfa","choi","ckcentre","clock","coliseum","cultural","donki","exchange","ferry","heritage",
  "hkcec","hkmoa","hopewell","hsbc","icc","ifc","jardine","k11","landmark","lippo","mandarin","mplus","nanlian","oldbank","palace","peak",
  "peninsula","plaza","regent","rosewood","space","tsingma","wheel","xiqu"]);
test("app.js names no landmark that is not already on the legacy list",async()=>{
  const app=await readFile(path.join(source,"app.js"),"utf8");
  // An id in quotes, or used as an object key. Some legacy names are view names that share an id.
  const named=(await loadRegistry()).map(place=>place.id).filter(id=>new RegExp(`["']${id}["']|[{,]\\s*${id}\\s*:`).test(app));
  const added=named.filter(id=>!legacy.has(id));
  assert.deepEqual(added,[],"Describe the landmark in src/landmarks/<id>/landmark.json, or give its generator a hook, instead of adding a special case to app.js.");
});
