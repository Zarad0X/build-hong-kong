import test from "node:test";
import assert from "node:assert/strict";
import {affectedIds} from "./affected.mjs";

const places=[{id:"a"},{id:"b",uses:["a"]},{id:"c",uses:["b"]},{id:"d"}];
const ids=(files,keys=()=>[])=>{const found=affectedIds(places,files,keys);return found&&[...found].sort();};

test("a landmark's own files select it and whatever borrows from it",()=>{
  assert.deepEqual(ids(["src/landmarks/d/d.js","studio/landmarks/d.md","src/thumbs/d.png"]),["d"]);
  assert.deepEqual(ids(["src/landmarks/a/close/x.js"]),["a","b","c"]);
  assert.deepEqual(ids(["studio/tools/d/lion.py"]),["d"]);
  assert.deepEqual(ids(["tools/map-budget.json"],()=>["d"]),["d"]);
  assert.deepEqual(ids(["research/SOURCES.md"]),[]);
});

test("anything that could reach every landmark selects all of them",()=>{
  for(const file of ["src/shared/hk.js","tools/site.mjs","package.json","docs/props.md","studio/tools/export_mesh.py","studio/records/x.json","src/landmarks/gone/gone.js"])
    assert.equal(ids(["src/landmarks/d/d.js",file]),null,file);
  assert.equal(ids(["tools/map-budget.json"],()=>["gone"]),null);
});
