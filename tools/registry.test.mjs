// Every landmark in src/landmarks.js must be complete enough for the atlas to load it.
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import {lintRegistry, source} from "./registry.mjs";

test("registry entries, builders, thumbnails and script tags are consistent", async()=>{
  const {errors,places}=await lintRegistry();
  assert.deepEqual(errors,[]);
  assert(places.length>0);
});

test("every generator script is loaded before models.js and app.js comes last", async()=>{
  const page=await readFile(path.join(source,"index.html"),"utf8");
  const scripts=[...page.matchAll(/<script defer src="([^"?]+)/g)].map(match=>match[1]).filter(name=>!name.startsWith("vendor/"));
  assert.equal(scripts.at(-1),"app.js");
  assert.equal(scripts.at(-2),"models.js");
  assert.equal(new Set(scripts).size,scripts.length,"a script is listed twice");
});
