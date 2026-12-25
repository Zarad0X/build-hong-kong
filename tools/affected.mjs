// Which landmarks a branch can have changed, so that a pull request for one building does not rebuild all of them.
//
// HK_BASE names the branch to compare with; without it every landmark is checked, as on every push to main.
// Anything outside the landmarks' own files (src/shared/, tools/*.mjs, docs, package.json …) can affect all of
// them, so then all are checked too. Files are sorted by the rules of tools/scope.mjs.
import {execFileSync} from "node:child_process";
import {readFile} from "node:fs/promises";
import path from "node:path";
import {root} from "./registry.mjs";
import {classify} from "./scope.mjs";

// `changedKeys(file)` returns the ids whose entry differs in a per-landmark record. Null means: all of them.
export function affectedIds(places,files,changedKeys){
  const groups=classify(files),ids=new Set(groups.landmark.keys()),known=new Set(places.map(p=>p.id));
  if(groups.shared.length)return null;
  for(const file of groups.recipes){
    const id=file.match(/^studio\/tools\/([^/]+)\//)?.[1];
    if(!known.has(id))return null;
    ids.add(id);
  }
  for(const file of groups.records)for(const id of changedKeys(file))ids.add(id);
  // A landmark removed or a place in the scenery of another: rare, and not worth guessing about.
  if([...ids].some(id=>!known.has(id)))return null;
  for(let size=-1;size!==ids.size;){
    size=ids.size;
    for(const place of places)if((place.uses??[]).some(id=>ids.has(id)))ids.add(place.id);
  }
  return ids;
}

const git=(...args)=>execFileSync("git",["-c","core.quotePath=false",...args],{cwd:root,encoding:"utf8",maxBuffer:64<<20,stdio:["ignore","pipe","pipe"]});
let found;
export async function affected(places){
  const base=process.env.HK_BASE;
  if(!base)return places;
  if(found===undefined){
    // Uncommitted and new files count as well.
    let fork;
    // No git here, or no such branch: nothing to compare with, so everything is checked.
    try{fork=git("merge-base",base,"HEAD").trim();}catch{found=null;return places;}
    const files=[...git("diff","--name-only","--no-renames",fork).split("\n"),...git("ls-files","--others","--exclude-standard").split("\n")].filter(Boolean);
    const now=new Map();
    for(const file of files)if(file.endsWith(".json"))now.set(file,await readFile(path.join(root,file),"utf8").catch(()=>"{}"));
    found=files.length?affectedIds(places,files,file=>{
      let old="{}";try{old=git("show",`${fork}:${file}`);}catch{}
      const a=JSON.parse(old),b=JSON.parse(now.get(file)??"{}");
      return [...new Set([...Object.keys(a),...Object.keys(b)])].filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k]));
    }):null;
  }
  return found?places.filter(p=>found.has(p.id)):places;
}
