// The three shared indexes are put together from files that belong to one landmark each, so
// two pull requests that add different landmarks no longer edit the same lines:
//
//   src/landmarks/<id>/sources.json   -> one entry of research/sources.json
//   src/landmarks/<id>/sources.md     -> its section(s) of research/SOURCES.md
//   src/landmarks/<id>/about.md       -> its section(s) of docs/landmark-notes.md
//
// A section starts with "## ". Text that is not about one landmark (a district, a place with
// no model yet) lives the same way in research/index/places/<key>/. The opening paragraphs
// of each index are in research/index/. In sources.json the id, names, coordinates and
// heading come from landmark.json unless the fragment gives its own.
//
//   npm run index              write the three indexes from the fragments
//   npm run index -- --check   exit 1 if a committed index differs from what the fragments give
//   npm run index -- --remind  the same comparison, but it only says so (publishing: the site does not carry the indexes)
//   npm run index -- --split   the other way: copy sections and entries that have no fragment yet
//                              out of the committed indexes into new fragments (for a branch
//                              that still added its section to a shared index); never overwrites
//
// Contributors only write fragments. The maintainer runs `npm run index` after merging, so
// pull requests do not race each other on the shared files.
import {mkdir, readFile, readdir, writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {loadRegistry, root} from "./registry.mjs";

const indexDir=path.join(root,"research","index");
const placesDir=path.join(indexDir,"places");
export const outputs={json:"research/sources.json",sources:"research/SOURCES.md",notes:"docs/landmark-notes.md"};
export const fragments={json:"sources.json",sources:"sources.md",notes:"about.md"};
const heads={sources:"SOURCES.head.md",notes:"landmark-notes.head.md",json:"sources.head.json"};
const derived=["id","name_zh","name_en","longitude","latitude","model_heading_degrees"];

const readMaybe=file=>readFile(file,"utf8").catch(error=>{if(error.code==="ENOENT")return null;throw error;});
const lf=text=>text.replace(/\r\n/g,"\n");

// Every owner of fragments, in output order: landmarks by registry order, then places by name.
export async function owners(){
  const places=await loadRegistry();
  const list=places.map(place=>({key:place.id,dir:path.join(root,"src","landmarks",place.folder),place}));
  const extra=(await readdir(placesDir,{withFileTypes:true}).catch(()=>[])).filter(entry=>entry.isDirectory()).map(entry=>entry.name).sort();
  for(const key of extra) list.push({key,dir:path.join(placesDir,key),place:null});
  return list;
}

// Splits markdown into the text before the first "## " heading and the sections after it.
export function sections(text){
  const lines=lf(text).split("\n");
  const head=[],parts=[];
  let fence=false;
  for(const line of lines){
    if(/^(```|~~~)/.test(line)) fence=!fence;
    if(!fence&&line.startsWith("## ")) parts.push([line]);
    else (parts.length?parts.at(-1):head).push(line);
  }
  const clean=block=>block.join("\n").replace(/\n+$/,"")+"\n";
  return {head:clean(head),sections:parts.map(clean)};
}

export function entry(owner,fragment){
  const place=owner.place;
  const base=place?{id:place.id,name_zh:place.name,name_en:place.english,longitude:place.coordinates?.[0],latitude:place.coordinates?.[1],model_heading_degrees:place.heading}:{id:owner.key};
  const out={};
  // Keep the long-standing key order: identity first, then status, position, then the rest.
  for(const key of ["id","name_zh","name_en","status","longitude","latitude","model_heading_degrees"]){
    const value=Object.hasOwn(fragment,key)?fragment[key]:base[key];
    if(value!==undefined) out[key]=value;
  }
  for(const [key,value] of Object.entries(fragment)) if(!Object.hasOwn(out,key)&&key!=="updated_on") out[key]=value;
  return out;
}

// Reads every fragment and returns {problems, files: {path: text}} for the three indexes.
export async function build(){
  const problems=[];
  const list=await owners();
  const headJson=JSON.parse(await readFile(path.join(indexDir,heads.json),"utf8"));
  let updated=headJson.updated_on;
  const entries=[],md={sources:[],notes:[]};
  for(const owner of list){
    const where=path.relative(root,owner.dir);
    const raw=await readMaybe(path.join(owner.dir,fragments.json));
    if(raw!==null){
      let fragment;
      try{fragment=JSON.parse(raw);}catch(error){problems.push(`${where}/${fragments.json} is not valid JSON: ${error.message}`);}
      if(fragment){
        if(!fragment||typeof fragment!=="object"||Array.isArray(fragment)) problems.push(`${where}/${fragments.json} must hold one object.`);
        else{
          if(!Array.isArray(fragment.sources)) problems.push(`${where}/${fragments.json} needs a "sources" list of {label, url, kind}.`);
          for(const item of fragment.sources??[]) if(!item||typeof item.label!=="string"||!/^https?:\/\//.test(item.url??"")) problems.push(`${where}/${fragments.json}: every source needs a label and an http(s) url.`);
          if(fragment.id!==undefined&&fragment.id!==owner.key) problems.push(`${where}/${fragments.json}: "id" is ${fragment.id}, but the folder is ${owner.key}.`);
          if(!owner.place) for(const key of ["name_zh","name_en"]) if(typeof fragment[key]!=="string") problems.push(`${where}/${fragments.json}: a place without landmark.json needs "${key}".`);
          if(typeof fragment.updated_on==="string"&&fragment.updated_on>updated) updated=fragment.updated_on;
          entries.push(entry(owner,fragment));
        }
      }
    }
    for(const kind of ["sources","notes"]){
      const text=await readMaybe(path.join(owner.dir,fragments[kind]));
      if(text===null) continue;
      if(text.includes("待填")) problems.push(`${where}/${fragments[kind]} still has 待填.`);
      const {head,sections:list}=sections(text);
      if(head.trim()||!list.length) problems.push(`${where}/${fragments[kind]} must start with a "## " heading; it becomes a section of ${outputs[kind]}.`);
      md[kind].push(...list);
    }
  }
  const {updated_on:_,...rest}=headJson;
  const json={format_version:rest.format_version,updated_on:updated,...rest,landmarks:entries};
  const files={[outputs.json]:JSON.stringify(json,null,1)+"\n"};
  for(const kind of ["sources","notes"]){
    const head=lf(await readFile(path.join(indexDir,heads[kind]),"utf8")).replace(/\n+$/,"")+"\n";
    files[outputs[kind]]=[head,...md[kind]].join("\n");
  }
  return {problems,files};
}

// Which owner a "## " section of a committed index belongs to. Used only by --split.
const notesAlias={"滙豐總行單體":"hsbc","銅鑼灣 DONKI":"donki","中環核心區":"central","畢打街與遮打道":"central","畢打街南段與皇后大道中":"central"};
const sourcesAlias={"中環核心區 · 街區聯覽":"central"};
export function ownerOf(heading,places,kind){
  const title=heading.replace(/^##\s+/,"").trim();
  const alias=(kind==="notes"?notesAlias:sourcesAlias)[title];
  if(alias) return alias;
  const tick=title.match(/`([a-z0-9-]+)`\s*$/);
  if(tick) return tick[1];
  const english=title.split(" · ").at(-1);
  const byEnglish=places.find(place=>place.english===english);
  if(byEnglish&&title.includes(" · ")) return byEnglish.id;
  const exact=places.find(place=>place.name===title);
  if(exact) return exact.id;
  // The longest landmark name at the start of the heading, e.g. "K11 MUSEA、文華東方酒店…".
  const prefix=places.filter(place=>title.startsWith(place.name)||title.endsWith(place.name)).sort((a,b)=>b.name.length-a.name.length)[0];
  return prefix?.id??null;
}

async function split(){
  const list=await owners();
  const places=list.filter(owner=>owner.place).map(owner=>owner.place);
  const dirOf=key=>list.find(owner=>owner.key===key)?.dir??path.join(placesDir,key);
  const written=[],skipped=[],unknown=[];
  const write=async(key,name,text)=>{
    const file=path.join(dirOf(key),name);
    if(await readMaybe(file)!==null){skipped.push(path.relative(root,file));return;}
    await mkdir(path.dirname(file),{recursive:true});
    await writeFile(file,text);
    written.push(path.relative(root,file));
  };
  const json=JSON.parse(await readFile(path.join(root,outputs.json),"utf8"));
  const headFile=path.join(indexDir,heads.json),head=JSON.parse(await readFile(headFile,"utf8"));
  if(typeof json.updated_on==="string"&&json.updated_on>head.updated_on){
    head.updated_on=json.updated_on;
    await writeFile(headFile,JSON.stringify(head,null,1)+"\n");
    written.push(path.relative(root,headFile));
  }
  const byId=new Map(places.map(place=>[place.id,place]));
  for(const item of json.landmarks){
    const place=byId.get(item.id);
    const fragment={};
    for(const [key,value] of Object.entries(item)){
      if(key==="id"&&!place) continue;
      if(place&&derived.includes(key)&&JSON.stringify(value)===JSON.stringify(entry({key:item.id,place},{})[key])) continue;
      fragment[key]=value;
    }
    await write(item.id,fragments.json,JSON.stringify(fragment,null,1)+"\n");
  }
  for(const kind of ["sources","notes"]){
    const grouped=new Map();
    for(const section of sections(await readFile(path.join(root,outputs[kind]),"utf8")).sections){
      const key=ownerOf(section.split("\n")[0],places,kind);
      if(!key){unknown.push(`${outputs[kind]}: ${section.split("\n")[0]}`);continue;}
      grouped.set(key,[...grouped.get(key)??[],section]);
    }
    for(const [key,list] of grouped) await write(key,fragments[kind],list.join("\n"));
  }
  for(const file of written) console.log("wrote   "+file);
  if(skipped.length) console.log(`${skipped.length} fragments already existed and were left alone.`);
  for(const line of unknown) console.log("unknown "+line+"  (add a `id` to the heading, or move the section by hand)");
  if(unknown.length) process.exitCode=1;
}

async function main(){
  const args=process.argv.slice(2);
  if(args.includes("--split")) return split();
  const {problems,files}=await build();
  if(problems.length){for(const line of problems) console.error(line);process.exitCode=1;return;}
  if(args.includes("--check")||args.includes("--remind")){
    const stale=[];
    for(const [file,text] of Object.entries(files)) if(lf(await readMaybe(path.join(root,file))??"")!==text) stale.push(file);
    if(stale.length&&args.includes("--remind")) console.log(`note  ${stale.join(", ")} can be brought up to date with npm run index in the next pull request. The site does not use them.`);
    else if(stale.length){console.error(`Out of date: ${stale.join(", ")}. Run npm run index and commit the result.`);process.exitCode=1;}
    else console.log("research/sources.json, research/SOURCES.md and docs/landmark-notes.md match the per-landmark fragments.");
    return;
  }
  for(const [file,text] of Object.entries(files)) await writeFile(path.join(root,file),text);
  console.log(`Wrote ${Object.keys(files).join(", ")} from ${(await owners()).length} landmark and place folders.`);
}

if(process.argv[1]===fileURLToPath(import.meta.url)) await main();
