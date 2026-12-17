// Keeps the repository light enough to clone. Screenshots and other evidence images are
// linked (pull request attachments, or the `evidence-*` releases), never committed.
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {statSync} from "node:fs";
import path from "node:path";
import test from "node:test";
import {root} from "./registry.mjs";

const image=/\.(png|jpe?g|gif|webp|avif|bmp|tiff?)$/i;
// The only places a committed image may live: catalogue thumbnails, the page icon and
// share card, and the few pictures the README shows.
const imageHome=/^(src\/thumbs\/[a-z0-9-]+\.png|src\/icon\.png|src\/og\.jpg|docs\/images\/[^/]+)$/;
const maxImage=300*1024;
// Vendored libraries are the only files allowed past this. A generator that carries a
// large table of data should load it from a `close/` script so the map does not wait for it.
const maxFile=400*1024;

function tracked(){
  try{
    return execFileSync("git",["ls-files","-z"],{cwd:root,encoding:"utf8"}).split("\0").filter(Boolean);
  }catch{
    return null;
  }
}

test("no screenshots or oversized files are committed",t=>{
  const files=tracked();
  if(!files){t.skip("not a git checkout");return;}
  const problems=[];
  for(const file of files){
    let size;
    try{size=statSync(path.join(root,file)).size;}catch{continue;}
    if(image.test(file)){
      if(!imageHome.test(file)) problems.push(`${file}: images belong in a pull request comment or the evidence release, not in the repository (AGENTS.md「底線」).`);
      else if(size>maxImage) problems.push(`${file}: ${(size/1024).toFixed(0)} KB is over the ${maxImage/1024} KB limit for committed images.`);
    }else if(size>maxFile&&!file.startsWith("src/vendor/")){
      problems.push(`${file}: ${(size/1024).toFixed(0)} KB is over the ${maxFile/1024} KB limit for one file.`);
    }
  }
  assert.deepEqual(problems,[]);
});
