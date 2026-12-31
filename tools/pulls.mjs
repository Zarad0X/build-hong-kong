// For the maintainer: see whose turn each pull request is, check several at once, tidy up after a merge.
//
//   npm run pulls                        every open pull request, sorted by whose turn it is
//   npm run pulls -- 23 27 41            check these: one table, one picture sheet and a draft reply for each,
//                                        with what the official 3D model says otherwise where its link is here
//   npm run pulls -- --clean 23 27       remove the working copies of these again
//   npm run pulls -- --merged <id> ...   after merging: a branch with the wishlist and fonts brought up to date
//
// A check lays the landmark files of the pull request over the newest main. So an older branch meets
// today's checks without being updated first, and no tool or shared script from the branch runs here;
// what it changes outside its landmark is listed for you to read. Working copies stay in
// shots/pulls/<number>/tree, ready for `npm run match -- <id> --look`. Nothing is posted or pushed.
import {execFile,execFileSync} from "node:child_process";
import {existsSync} from "node:fs";
import {mkdir,readFile,readdir,rm,symlink,writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {promisify} from "node:util";
import {root} from "./registry.mjs";
import {classify,verdict,waivers} from "./scope.mjs";

const repo="Zarad0X/build-hong-kong",folder=path.join(root,"shots","pulls");
const git=(...args)=>execFileSync("git",["-c","core.quotePath=false",...args],{cwd:root,encoding:"utf8",maxBuffer:64e6}).trim();
const gh=(...args)=>execFileSync("gh",args,{cwd:root,encoding:"utf8",maxBuffer:64e6});

// Whose turn it is: ours when the newest commit is later than the maintainer's last word.
export function turn({author,pushed,words},maintainer){
  if(author===maintainer) return "own";
  const last=words.filter(w=>w.by===maintainer).map(w=>w.at).sort().at(-1);
  return !last?"new":pushed>last?"updated":"waiting";
}

// Takes names off the "already taken" lists, `甲 · 乙 · 丙` after a bold district. A list may name a place
// more fully than the registry does (油麻地戲院及紅磚屋), so the start of a name is enough.
export function strike(text,names){
  const missing=[];
  for(const name of names){
    let found=false;
    text=text.split("\n").map(line=>{
      const head=line.match(/^\*\*[^*]+\*\* · /)?.[0];if(!head) return line;
      const items=line.slice(head.length).split(" · "),kept=items.filter(item=>!(item===name||item.startsWith(name)||name.startsWith(item)));
      if(kept.length===items.length) return line;
      found=true;return kept.length?head+kept.join(" · "):null;
    }).filter(line=>line!==null).join("\n");
    if(!found) missing.push(name);
  }
  return {text,missing};
}

// A record file shared by all landmarks (tools/map-budget.json and the like): main's, with these entries from the branch.
export function mergeRecord(main,branch,ids){
  const out={...main};
  for(const id of ids) if(id in branch) out[id]=branch[id];else delete out[id];
  return out;
}

// The lines of a check worth reading, each once. A failed test counts by its reason, not its title.
export function findings(output){
  const fails=[],warnings=[];
  for(const line of output.split("\n")){
    const m=line.match(/^\s*(FAIL|warn|\w*Error(?: \[\w+\])?:)\s+(.+)$/);if(!m) continue;
    const list=m[1]==="warn"?warnings:fails;if(!list.includes(m[2])) list.push(m[2]);
  }
  return {fails,warnings:warnings.filter(w=>!fails.includes(w))};
}

// What the official 3D model says otherwise: the lines the ruler marks, under their own headings.
export function measured(output){
  const out=[];let head=null;
  for(const line of output.split("\n")){
    if(/^(Roofs and terraces|Walls)\s/.test(line)) head=line;
    else if(line.endsWith("<")){if(head){out.push(head);head=null;}out.push(line.replace(/\s*<$/,""));}
  }
  return out;
}

function openPulls(){
  const [owner,name]=repo.split("/");
  const query=`{repository(owner:"${owner}",name:"${name}"){pullRequests(states:OPEN,first:100,orderBy:{field:CREATED_AT,direction:ASC}){nodes{number title headRefOid headRefName mergeable author{login}
    commits(last:1){nodes{commit{committedDate statusCheckRollup{state}}}} comments(last:20){nodes{author{login} createdAt}} reviews(last:20){nodes{author{login} submittedAt}}}}}}`;
  return JSON.parse(gh("api","graphql","-f","query="+query)).data.repository.pullRequests.nodes.map(p=>({
    number:p.number,title:p.title,sha:p.headRefOid,branch:p.headRefName,author:p.author?.login,mergeable:p.mergeable,
    pushed:p.commits.nodes[0].commit.committedDate,ci:p.commits.nodes[0].commit.statusCheckRollup?.state??"NONE",
    words:[...p.comments.nodes.map(c=>({by:c.author?.login,at:c.createdAt})),...p.reviews.nodes.map(r=>({by:r.author?.login,at:r.submittedAt}))].filter(w=>w.at)}));
}

function list(){
  const maintainer=repo.split("/")[0],groups={updated:[],new:[],waiting:[],own:[]};
  for(const p of openPulls()) groups[turn(p,maintainer)].push(p);
  const heads={updated:"Updated since your last word: your turn",new:"Nobody has answered yet: your turn",waiting:"Waiting for the contributor",own:"Your own"};
  for(const [key,pulls] of Object.entries(groups)) if(pulls.length){
    console.log(`\n${heads[key]} (${pulls.length})`);
    for(const p of pulls) console.log(`  #${String(p.number).padEnd(4)} ${p.sha.slice(0,7)}  ${p.pushed.slice(0,10)}  CI ${p.ci.toLowerCase().padEnd(8)} ${p.mergeable==="CONFLICTING"?"conflicts  ":""}${p.title}`);
  }
}

// Main with the landmark files of one pull request on top.
async function prepare(number){
  const own=path.join(folder,String(number)),tree=path.join(own,"tree"),ref=`refs/pulls/${number}`;
  git("fetch","-q","origin",`+refs/pull/${number}/head:${ref}`);
  const sha=git("rev-parse",ref),main=git("rev-parse","origin/main"),fork=git("merge-base",main,sha);
  const files=git("diff","--name-only","--no-renames",`${fork}..${sha}`).split("\n").filter(Boolean),groups=classify(files),ids=[...groups.landmark.keys()];
  await mkdir(own,{recursive:true});
  if(!existsSync(tree)) git("worktree","add","-q","--detach",tree,main);
  // The tree is this tool's own; pictures in its shots/ are ignored by git and stay.
  const at=(...args)=>git("-C",tree,...args);
  at("checkout","-q","--detach","--force",main);at("clean","-fdq");
  const present=new Set(git("ls-tree","-r","--name-only",sha).split("\n")),lay=[...[...groups.landmark.values()].flat(),...groups.recipes];
  const add=lay.filter(f=>present.has(f)),gone=lay.filter(f=>!present.has(f)&&existsSync(path.join(tree,f)));
  if(add.length) at("checkout",sha,"--",...add);
  for(const file of gone) await rm(path.join(tree,file));
  // A waiver in someone's branch does not count here: only the maintainer gives one.
  for(const file of groups.records) if(file!==waivers&&present.has(file)){
    const now=JSON.parse(await readFile(path.join(tree,file),"utf8"));
    await writeFile(path.join(tree,file),JSON.stringify(mergeRecord(now,JSON.parse(git("show",`${sha}:${file}`)),ids),null,1)+"\n");
  }
  return {number,own,tree,sha,ids,files,groups,scope:verdict(groups)};
}

const run=promisify(execFile),shards=Array.from({length:6},(_,i)=>`tools/landmarks-${i+1}.test.mjs`);
// Node's fetch passes a proxy by unless told not to.
const env={...process.env,...(["https_proxy","HTTPS_PROXY","http_proxy","HTTP_PROXY"].some(name=>process.env[name])?{NODE_USE_ENV_PROXY:"1"}:{})};
async function tool(tree,...args){
  try{const {stdout,stderr}=await run(process.execPath,args,{cwd:tree,env,maxBuffer:64e6,timeout:600e3});return {ok:true,output:stdout+stderr};}
  catch(error){return {ok:false,output:(error.stdout??"")+(error.stderr??"")||String(error)};}
}

// The pictures inspect took, on one sheet.
async function contact(own,tree,id){
  const dir=path.join(tree,"shots",id),names=(await readdir(dir).catch(()=>[])).filter(f=>/^(sheet|map|map-top|map-close|viewer|view-.+)\.png$/.test(f)).sort();
  if(!names.length) return null;
  const {openPage}=await import("./browser.mjs"),page=await openPage({width:1800,height:Math.ceil(names.length/3)*460}),html=path.join(own,`${id}.html`);
  try{
    await writeFile(html,`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#111;display:grid;grid-template-columns:repeat(3,600px)}figure{margin:0;height:460px;color:#ff0;font:600 16px system-ui}img{width:600px;height:436px;object-fit:contain;display:block}</style>`+
      names.map(n=>`<figure>${n}<img src="${path.relative(own,path.join(dir,n))}"></figure>`).join(""));
    await page.goto("file://"+html);await page.waitFor("[...document.images].every(i=>i.complete)",20000);
    const file=path.join(own,`${id}.png`);await page.screenshot(file);return file;
  }finally{await page.close();}
}

// Heights and walls against the official 3D model, on a computer that has the link for it (tools/ruler.mjs).
async function measure(tree,ids){
  const data=path.join(root,"shots","ruler"),there=path.join(tree,"shots","ruler");
  if(!existsSync(path.join(data,"link.txt"))) return [];
  await mkdir(path.dirname(there),{recursive:true});if(!existsSync(there)) await symlink(data,there);
  const out=[];for(const id of ids) out.push({id,...await tool(tree,"tools/ruler.mjs",id)});
  return out;
}

async function check(pull){
  const {tree,ids,own}=pull,jobs=ids.map(id=>[`inspect ${id}`,"tools/landmark.mjs","inspect",id]);
  // The rest of main has passed CI; what is new here is these landmarks.
  if(ids.length) jobs.push(["studio check","tools/studio.mjs","check",...ids],["npm test","--test",`--test-name-pattern=^(${ids.join("|")}): `,...shards]);
  // They only read the tree, apart from inspect's own shots/<id>/.
  const ruler=measure(tree,ids);
  const results=await Promise.all(jobs.map(async([label,...args])=>{const from=Date.now(),r=await tool(tree,...args);return {label,seconds:Math.round((Date.now()-from)/1000),...r};}));
  const all=findings(results.map(r=>r.output).join("\n"));
  // A tool that stopped without saying why still has to show.
  for(const r of results) if(!r.ok&&!findings(r.output).fails.length) all.fails.push(`${r.label}: ${r.output.trim().split("\n").slice(-3).join(" ")}`);
  const sheets=[];for(const id of ids) sheets.push(await contact(own,tree,id));
  const official=await ruler;
  for(const o of official) await writeFile(path.join(own,`${o.id}-ruler.txt`),o.output);
  const notes=results.flatMap(r=>r.output.split("\n").filter(l=>/^\s+(budget|site|edge|viewer)\s/.test(l)).map(l=>l.trim().replace(/\s+/g," ")));
  const say=[`#${pull.number} · ${ids.join(", ")||"no landmark"} · ${pull.sha.slice(0,7)}`,"",...notes.map(l=>"- "+l),"",
    `## 要改（程式查到 ${all.fails.length} 項）`,"",...all.fails.map(l=>"- "+l),"",`## 請看一看（${all.warnings.length} 項）`,"",...all.warnings.map(l=>"- "+l),"",
    ...(pull.scope.problems.length||pull.groups.shared.length||pull.groups.indexes.length?["## 地標以外的檔案（沒有放進這次檢查）","",...[...pull.groups.shared,...pull.groups.indexes].map(f=>"- "+f),""]:[]),
    ...official.flatMap(o=>[`## 和地政總署三維模型比：${o.id}`,"",...(o.ok?["```",...measured(o.output),"```","有出入的先對照有日期的照片，兩邊不一致時以照片為準。"]:[`沒有量到：${o.output.trim().split("\n").at(-1)}`]),""]),
    "## 看圖","","待填：對照照片逐項看，寫明位置和數字。"];
  await writeFile(path.join(own,"reply.md"),say.join("\n")+"\n");
  return {...pull,...all,sheets,official,times:results.map(r=>`${r.label} ${r.seconds} s`).join(", ")};
}

async function checkAll(numbers){
  git("fetch","-q","origin","main");
  // One after another: they share one git index lock. The checks then run three at a time, each with its own browser.
  const pulls=[];for(const n of numbers) pulls.push(await prepare(n));
  const queue=[...pulls],done=new Map();
  await Promise.all(Array.from({length:Math.min(3,queue.length)},async()=>{for(let p;(p=queue.shift());){
    const r=await check(p);done.set(p.number,r);
    console.log(`\n#${p.number} ${p.ids.join(", ")||"no landmark"} at ${p.sha.slice(0,7)}: ${r.fails.length} to fix, ${r.warnings.length} to look at (${r.times})`);
    for(const l of r.fails) console.log("  FAIL  "+l.slice(0,240));
    for(const l of r.warnings) console.log("  warn  "+l.slice(0,240));
    for(const o of r.official) console.log(`  ruler ${o.id}: ${o.ok?`${measured(o.output).filter(l=>/^\s/.test(l)).length} places differ from the official model by more than half a metre, see the draft reply`:o.output.trim().split("\n").at(-1)}`);
    if(p.groups.shared.length) console.log(`  READ  not laid over main: ${p.groups.shared.join(", ")}`);
  }}));
  console.log(`\nPictures and draft replies:\n${pulls.map(p=>`  ${path.relative(root,p.own)}/  ${done.get(p.number).sheets.filter(Boolean).map(f=>path.basename(f)).join(", ")} reply.md`).join("\n")}
A program cannot say whether a model looks like the place: open the pictures beside the photographs before you answer.`);
}

async function clean(numbers){
  for(const n of numbers){
    const tree=path.join(folder,String(n),"tree");
    if(existsSync(tree)) git("worktree","remove","--force",tree);
    try{git("update-ref","-d",`refs/pulls/${n}`);}catch{}
    console.log(`#${n}: working copy removed; its sheet and draft reply stay.`);
  }
}

async function merged(ids){
  if(git("status","--porcelain")) throw new Error("Commit or put away the changes here first.");
  git("fetch","-q","origin","main");
  for(const id of ids) try{git("cat-file","-e",`origin/main:src/landmarks/${id}/landmark.json`);}catch{throw new Error(`${id} is not on origin/main. Merge its pull request first.`);}
  const taken=new Set(git("for-each-ref","--format=%(refname:short)","refs/heads").split("\n")),stem=`index-${ids.join("-")}`.slice(0,60);
  let branch=stem;for(let n=2;taken.has(branch);n++) branch=`${stem}-${n}`;
  git("checkout","-q","-b",branch,"origin/main");
  const names=[];for(const id of ids) names.push(JSON.parse(await readFile(path.join(root,"src/landmarks",id,"landmark.json"),"utf8")).name);
  const file=path.join(root,"docs/WISHLIST.md"),{text,missing}=strike(await readFile(file,"utf8"),names);
  await writeFile(file,text);
  for(const name of missing) console.log(`warn  ${name} is not on the wishlist by that name. Look for it in docs/WISHLIST.md.`);
  const step=async(...args)=>{const r=await tool(root,...args);console.log(r.output.trim());return r.ok;};
  // Only a new character needs the full font, which is a large download the first time.
  if(!await step("tools/fonts.mjs","--check")&&!await step("tools/fonts.mjs")) throw new Error("tools/fonts.mjs failed.");
  console.log(`\nOn branch ${branch}:\n${git("status","--short")||"nothing changed"}\n\nRead the difference and commit it. It does not need a pull request of its own: go on with the next change on this branch, or gather several landmarks first. Publishing does not wait for it (docs/publishing.md).`);
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const args=process.argv.slice(2),mode=args[0]?.startsWith("--")?args.shift():null;
  const numbers=()=>{if(!args.length||!args.every(a=>/^#?\d+$/.test(a))) throw new Error("Give pull request numbers, for example: npm run pulls -- 23 27");return args.map(a=>+a.replace("#",""));};
  try{
    if(mode==="--merged"){if(!args.length||!args.every(a=>/^[a-z0-9-]+$/.test(a))) throw new Error("Give landmark ids, for example: npm run pulls -- --merged ymt-theatre");await merged(args);}
    else if(mode==="--clean") await clean(numbers());
    else if(mode) throw new Error(`Unknown option ${mode}.`);
    else if(args.length) await checkAll(numbers());
    else list();
  }catch(error){console.error(error.stderr||error.message);process.exitCode=1;}
}
