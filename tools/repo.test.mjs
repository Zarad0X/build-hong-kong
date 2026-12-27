// Keeps the repository light enough to clone. Screenshots and other evidence images are
// linked (pull request attachments, or raw links into old commits of main), never committed.
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {statSync} from "node:fs";
import {readFile} from "node:fs/promises";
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
      if(!imageHome.test(file)) problems.push(`${file}: images belong in a pull request comment, not in the repository (AGENTS.md「底線」).`);
      else if(size>maxImage) problems.push(`${file}: ${(size/1024).toFixed(0)} KB is over the ${maxImage/1024} KB limit for committed images.`);
    }else if(size>maxFile&&!file.startsWith("src/vendor/")){
      problems.push(`${file}: ${(size/1024).toFixed(0)} KB is over the ${maxFile/1024} KB limit for one file.`);
    }
  }
  assert.deepEqual(problems,[]);
});

// Every rule added on top of the others makes all of them less likely to be read. These guides were 77 KB before they
// were merged; a new rule replaces an old one or waits.
test("the guides every builder reads stay short",async()=>{
  const limits={"AGENTS.md":9,"CONTRIBUTING.md":7,"studio/QUALITY.md":10,"studio/PLAYBOOK.md":16,"docs/realism.md":9,"studio/SOURCES.md":5,"docs/blocks.md":7};
  for(const [file,kb] of Object.entries(limits)){
    const size=(await readFile(path.join(root,file))).length/1024;
    assert(size<=kb,`${file} is ${size.toFixed(1)} KB, over ${kb}. Take something out, or let a check say it instead.`);
  }
});

test("links between the guides lead somewhere",async()=>{
  const files=tracked()?.filter(f=>/^(?:[A-Z]+\.md|docs\/.*\.md|studio\/[^/]*\.md|studio\/templates\/.*\.md|\.github\/.*\.md)$/.test(f))??[],broken=[];
  const slug=h=>h.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,"").trim().replace(/\s/g,"-");
  for(const file of files){
    let text;try{text=await readFile(path.join(root,file),"utf8");}catch{continue;}
    for(const [,to] of text.replace(/```[\s\S]*?```/g,"").matchAll(/\]\(([^)\s]+)\)/g)){
      if(/^(?:https?:|mailto:)/.test(to)||/[<{]|待填/.test(to))continue;
      const [name,anchor]=decodeURI(to).split("#"),target=name?path.normalize(path.join(path.dirname(file),name)):file;
      let found;try{statSync(path.join(root,target));found=target.endsWith(".md")?await readFile(path.join(root,target),"utf8"):"";}catch{broken.push(`${file}: ${to}`);continue;}
      if(anchor&&target.endsWith(".md")&&![...found.matchAll(/^#+ (.+)$/gm)].some(m=>slug(m[1])===anchor.toLowerCase()))broken.push(`${file}: ${to} has no such heading`);
    }
  }
  assert.deepEqual(broken,[]);
});
