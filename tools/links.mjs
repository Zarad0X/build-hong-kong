// Checks that the sources a landmark cites still answer. A dead link is a fact nobody can check.
//
//   npm run links -- <id> ...            these landmarks
//   npm run links -- --changed [<base>]  landmarks a branch touches (default base: origin/main)
//   npm run links                        every landmark (slow, a few thousand requests)
//
// Links are collected from src/landmarks/<id>/ (landmark.json and any .json or .md there, which
// includes the landmark's sources.json, sources.md and about.md), the landmark's entry in the
// generated research/sources.json and its working note studio/landmarks/<id>.md.
// Wikimedia Commons pages are asked of the Commons API in batches; other links get one GET.
//
//   404, 410, a missing Commons file, a bad address   fail
//   401, 403, 405, 429, 999, 5xx, timeouts            warning: many sites turn away scripts,
//                                                    so open these by hand
//
// The request names this project and nothing about whoever runs it.
import {execFileSync, spawnSync} from "node:child_process";
import {readFile, readdir} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {loadRegistry, root} from "./registry.mjs";

const agent="build-hong-kong-link-check/1 (+https://github.com/Zarad0X/build-hong-kong)";
// Our own site and repository, the local server and pull request attachments are not sources.
const skip=/^https?:\/\/(127\.0\.0\.1|localhost|zarad0x\.github\.io|github\.com\/(user-attachments|Zarad0X\/build-hong-kong)|(private-)?user-images\.githubusercontent\.com)(?=[/:]|$)/i;
const fail=new Set([404,410]);
const readMaybe=file=>readFile(file,"utf8").catch(()=>"");

// Every http(s) address in a piece of text: Markdown link targets first (which may hold
// parentheses, as Wikipedia titles do), then bare addresses, which end at a space, a quote, a
// bracket, a template brace or Chinese punctuation. Addresses may hold Chinese characters, and an
// apostrophe inside a word (St._John's_Cathedral).
export function urlsIn(text){
  const found=new Set();
  const rest=text.replace(/\]\(<?(https?:\/\/(?:[^()\s<>]|\([^()\s<>]*\))+)>?\)/g,(_,url)=>{found.add(url);return " ";});
  for(const match of rest.matchAll(/https?:\/\/(?:[^\s"'`<>\[\]{}|\\^，。、；：！？（）「」『』【】]|(?<=\w)'(?=\w))+/g)){
    let url=match[0];
    while(/[).,;:!?]$/.test(url)&&!(url.endsWith(")")&&(url.match(/\(/g)?.length??0)>=(url.match(/\)/g)?.length??0))) url=url.slice(0,-1);
    // A tile template such as …/{z}/{x}/{y}.png is a pattern, not a page.
    if(url.length>10&&rest[match.index+match[0].length]!=="{") found.add(url);
  }
  return [...found];
}

export async function linksOf(place){
  const folder=path.join(root,"src","landmarks",place.folder??place.id);
  const texts=[JSON.stringify(place.sources??[])];
  for(const name of await readdir(folder).catch(()=>[])) if(/\.(md|json)$/.test(name)) texts.push(await readMaybe(path.join(folder,name)));
  texts.push(await readMaybe(path.join(root,"studio","landmarks",place.id+".md")));
  try{
    const index=JSON.parse(await readMaybe(path.join(root,"research","sources.json"))||"{}");
    const entry=index.landmarks?.find(item=>item.id===place.id);
    if(entry) texts.push(JSON.stringify(entry));
  }catch{}
  return urlsIn(texts.join("\n")).filter(url=>!skip.test(url));
}

// Landmarks whose folder or working note a branch changes against `base`.
export function changedIds(base,ids){
  const files=execFileSync("git",["diff","--name-only",`${base}...HEAD`],{cwd:root,encoding:"utf8"}).split("\n");
  const touched=new Set();
  for(const file of files){
    const match=file.match(/^src\/landmarks\/([^/]+)\//)??file.match(/^studio\/landmarks\/([^/]+)\.md$/);
    if(match&&ids.has(match[1])) touched.add(match[1]);
  }
  return [...touched];
}

const commonsTitle=url=>{
  const match=url.match(/^https?:\/\/commons\.(?:m\.)?wikimedia\.org\/wiki\/([^?#]+)/);
  return match?decodeURIComponent(match[1]).replaceAll("_"," "):null;
};

async function commons(urls){
  const results=new Map(),byTitle=new Map();
  for(const url of urls) byTitle.set(commonsTitle(url),[...byTitle.get(commonsTitle(url))??[],url]);
  const titles=[...byTitle.keys()];
  for(let start=0;start<titles.length;start+=40){
    const batch=titles.slice(start,start+40);
    const query=new URLSearchParams({action:"query",format:"json",formatversion:"2",titles:batch.join("|")});
    try{
      const reply=await fetch("https://commons.wikimedia.org/w/api.php?"+query,{headers:{"user-agent":agent},signal:AbortSignal.timeout(30000)});
      const data=await reply.json();
      const renamed=new Map((data.query?.normalized??[]).map(n=>[n.to,n.from]));
      for(const page of data.query?.pages??[]){
        const title=renamed.get(page.title)??page.title;
        const status=page.missing||page.invalid?"fail":"ok";
        for(const url of byTitle.get(title)??[]) results.set(url,{status,detail:status==="ok"?"exists on Commons":"no such page on Commons"});
      }
    }catch(error){for(const title of batch) for(const url of byTitle.get(title)) results.set(url,{status:"warn",detail:"Commons API: "+error.message});}
  }
  for(const url of urls) if(!results.has(url)) results.set(url,{status:"warn",detail:"Commons API gave no answer"});
  return results;
}

async function probe(url){
  try{
    const reply=await fetch(url,{headers:{"user-agent":agent,accept:"text/html,application/pdf,*/*"},redirect:"follow",signal:AbortSignal.timeout(25000)});
    reply.body?.cancel().catch(()=>{});
    const code=reply.status;
    if(code<400) return {status:"ok",detail:String(code)};
    return {status:fail.has(code)?"fail":"warn",detail:String(code)+(fail.has(code)?"":" (the site may refuse scripts; open it by hand)")};
  }catch(error){
    const cause=error.cause?.code??error.name;
    // An address that does not resolve is gone; anything else may be the network.
    return {status:cause==="ENOTFOUND"?"fail":"warn",detail:cause==="ENOTFOUND"?"host not found":String(cause)};
  }
}

// Many sites at once, but never more than four requests to the same one. A site that lets three requests
// in a row time out is not asked again; its other links are listed to open by hand.
export async function check(urls,{concurrency=24,each=4,ask=probe}={}){
  const onCommons=urls.filter(commonsTitle),results=await commons(onCommons);
  const queue=urls.filter(url=>!commonsTitle(url));
  const busy=new Map(),silent=new Map(),host=url=>URL.canParse(url)?new URL(url).hostname:"",free=()=>queue.findIndex(url=>(busy.get(host(url))??0)<each);
  await new Promise(done=>{
    let running=0;
    const next=()=>{
      if(!queue.length&&!running) return done();
      for(let i;running<concurrency&&(i=free())>=0;){
        const [url]=queue.splice(i,1),at=host(url);running++;busy.set(at,(busy.get(at)??0)+1);
        const answer=(silent.get(at)??0)>=3?Promise.resolve({status:"warn",detail:"site not answering"}):ask(url).then(result=>{silent.set(at,/Timeout|TIMEDOUT/.test(result.detail)?(silent.get(at)??0)+1:0);return result;});
        answer.then(result=>results.set(url,result),error=>results.set(url,{status:"warn",detail:error.message})).finally(()=>{running--;busy.set(at,busy.get(at)-1);next();});
      }
    };
    next();
  });
  return results;
}

async function main(){
  const args=process.argv.slice(2);
  const places=await loadRegistry();
  const known=new Set(places.map(place=>place.id));
  let ids=args.filter(arg=>!arg.startsWith("--"));
  if(args.includes("--changed")){
    ids=changedIds(ids[0]??"origin/main",known);
    if(!ids.length){console.log("No landmark changed; no links to check.");return;}
  }
  const unknown=ids.filter(id=>!known.has(id));
  if(unknown.length){console.error("No such landmark: "+unknown.join(", "));process.exitCode=1;return;}
  const chosen=ids.length?places.filter(place=>ids.includes(place.id)):places;
  const owners=new Map();
  for(const place of chosen) for(const url of await linksOf(place)) owners.set(url,[...owners.get(url)??[],place.id]);
  const results=await check([...owners.keys()]);
  let failed=0,warned=0;
  for(const [url,{status,detail}] of results){
    if(status==="ok") continue;
    if(status==="fail") failed++; else warned++;
    console.log(`${status==="fail"?"FAIL":"warn"}  ${detail}  ${url}  (${owners.get(url).join(", ")})`);
  }
  console.log(`${results.size} links in ${chosen.length} landmark${chosen.length===1?"":"s"}: ${failed} dead, ${warned} to open by hand.`);
  if(failed){
    console.log("Replace dead links with a working page (an archived copy at web.archive.org is fine) or remove the fact they supported.");
    process.exitCode=1;
  }
}

// Node's fetch ignores http(s)_proxy unless NODE_USE_ENV_PROXY is set (Node 24 and later), so
// behind a proxy every request would time out. Run again with it set.
const proxied=["https_proxy","HTTPS_PROXY","http_proxy","HTTP_PROXY"].some(name=>process.env[name]);
if(process.argv[1]===fileURLToPath(import.meta.url)){
  if(proxied&&!process.env.NODE_USE_ENV_PROXY){
    const run=spawnSync(process.execPath,process.argv.slice(1),{stdio:"inherit",env:{...process.env,NODE_USE_ENV_PROXY:"1"}});
    process.exitCode=run.status??1;
  }else await main();
}
