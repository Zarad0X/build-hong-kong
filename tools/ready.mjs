// One command before opening a pull request. It finds the landmarks this branch touches, runs
// every check CI runs plus inspect on those landmarks, and writes a pull request description
// with the checklist filled in from the results, in shots/pull-request.md.
//
//   npm run ready                 compare with origin/main (or main)
//   npm run ready -- --base <ref> compare with another branch or commit
//   npm run ready -- --no-browser skip inspect (no Chrome); the draft says so
//
// What a program cannot judge is left unticked in the draft: whether the sources support the
// facts, whether the model looks like the place. Those are for you and the reviewer.
import {spawn, spawnSync} from "node:child_process";
import {mkdir, readFile, writeFile} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {needsMatch,version} from "./quality.mjs";
import {loadRegistry, root} from "./registry.mjs";
import {mapCost, readBudget, sceneryOf} from "./budget.mjs";
import {atlasContext} from "./sandbox.mjs";
import {checkNote, legacyNotes} from "./notes.mjs";
import {classify, verdict} from "./scope.mjs";
import {askReason, loosenedSince} from "./limits.mjs";
import {readDiffs} from "./match-core.mjs";
import {hasSheet} from "./plan.mjs";

const args=process.argv.slice(2);
const browser=!args.includes("--no-browser");
const baseArg=args.includes("--base")?args[args.indexOf("--base")+1]:null;
if(args.includes("--base")&&(!baseArg||baseArg.startsWith("--"))){console.error("--base needs a branch or commit, for example --base main.");process.exit(1);}
const git=(...parts)=>{
  // core.quotePath=false: paths such as studio/records/中環.json come back as written, not quoted.
  const result=spawnSync("git",["-c","core.quotePath=false",...parts],{cwd:root,encoding:"utf8"});
  return result.status===0?result.stdout.trim():null;
};

const base=baseArg??["origin/main","main"].find(ref=>git("rev-parse","--verify","--quiet",ref)!==null);
const fork=base&&git("merge-base","HEAD",base);
if(!fork){console.error(`Cannot find where this branch started. Pass --base <branch or commit>.`);process.exit(1);}
const changed=[...new Set([
  ...(git("diff","--name-only",fork)??"").split("\n"),
  ...(git("ls-files","--others","--exclude-standard")??"").split("\n"),
].filter(Boolean))].sort();

const places=await loadRegistry();
const byId=new Map(places.map(place=>[place.id,place]));
const ids=new Set();
const own=[/^src\/landmarks\/([^/]+)\//,/^src\/thumbs\/([^/]+)\.png$/,/^studio\/landmarks\/([^/]+)\.md$/];
const shared=[];
for(const file of changed){
  const match=own.map(pattern=>file.match(pattern)).find(Boolean);
  if(match&&byId.has(match[1])) ids.add(match[1]);
  else if(!/^studio\/(records|evidence)\//.test(file)) shared.push(file);
}
const budgetChanged=changed.includes("tools/map-budget.json");

// Runs a command, streams nothing, keeps the tail of its output.
function run(label,command,commandArgs){
  return new Promise(resolve=>{
    const child=spawn(command,commandArgs,{cwd:root,env:{...process.env,FORCE_COLOR:"0",HK_BASE:base}});
    let output="";
    child.stdout.on("data",chunk=>output+=chunk);
    child.stderr.on("data",chunk=>output+=chunk);
    child.on("close",code=>{
      console.log(`  ${label} … ${code===0?"ok":"FAILED"}`);
      resolve({label,ok:code===0,output});
    });
  });
}

console.log(`\nComparing with ${base} (${fork.slice(0,7)}). ${changed.length} file(s) changed.`);
console.log(ids.size?`Landmarks: ${[...ids].join(", ")}`:"No landmark folders changed.");
if(shared.length) console.log(`Outside landmark folders: ${shared.join(", ")}`);
const scope=verdict(classify(changed));
for(const line of scope.warnings) console.log("warn  "+line);
for(const line of scope.problems) console.log("FAIL  "+line+" CI runs this as npm run scope.");
const loose=await loosenedSince(fork,changed);
if(loose.length) console.log(`\nLOOSENED  ${loose.length} limit(s) are easier to meet than before this branch. ${askReason}`);
for(const line of loose) console.log("  "+line);
console.log("");

const node=process.execPath;
const checks=[];
// Tests and records cover the landmarks this branch can have changed (tools/affected.mjs); main checks them all.
// Each test file takes up to 1 GB: side by side only as many as the memory holds, and with little of it one check after another.
const gigabytes=os.totalmem()/2**30,jobs=[()=>run("npm test",node,["--test",`--test-concurrency=${Math.max(1,Math.min(os.cpus().length-1,Math.floor(gigabytes/4)))}`,"tools/*.test.mjs"]),()=>run("studio check",node,["tools/studio.mjs","check"]),
  ()=>run("build",node,["tools/build-site.mjs",path.join(root,"site")])];
if(gigabytes<24)for(const job of jobs)checks.push(await job());
else checks.push(...await Promise.all(jobs.map(job=>job())));
const inspected=new Map();
for(const id of ids){
  if(!browser) break;
  const result=await run(`inspect ${id}`,node,["tools/landmark.mjs","inspect",id]);
  checks.push(result);
  inspected.set(id,result);
}
const notes=new Map();
for(const id of ids) notes.set(id,await checkNote(id));

const budget=await readBudget();
const checkedNotes=[...notes].filter(([id])=>!legacyNotes.has(id)).map(([,note])=>note);
const tick=done=>done?"[x]":"[ ]";
const allOk=!scope.problems.length&&checks.every(check=>check.ok)&&checkedNotes.every(note=>!note.errors.length);
const screenshots=new Set(changed.filter(file=>/\.(png|jpe?g|webp|gif)$/i.test(file)&&!/^src\/thumbs\//.test(file)));

const lines=[];
const say=(...text)=>lines.push(...text);
say("## What this changes","");
if(ids.size) for(const id of ids){
  const place=byId.get(id);
  say(`- **${place.name}** · ${place.english} (\`${id}\`) — <!-- new landmark, or what changed -->`);
}
else say("<!-- The bug or behaviour being changed. -->");
if(shared.length){
  say("","Files outside the landmark folders (explain each change and confirm it leaves other landmarks alone):","");
  for(const file of shared) say(`- \`${file}\` — <!-- why -->`);
}
if(budgetChanged) say("","**The map budget changed** (`tools/map-budget.json`). Why does the distant model need this? <!-- reason -->");
if(loose.length) say("","**Limits loosened by this change** (old → new). Give a reason for each:","",...loose.map(line=>`- ${line} — <!-- why -->`));

say("","## How far it got","");
for(const id of ids){
  const text=await readFile(path.join(root,"studio/landmarks",`${id}.md`),"utf8").catch(()=>"");
  const status=text.match(/^## 現況\s*\n([\s\S]*?)(?=^## |$(?![\s\S]))/m)?.[1]?.trim();
  say(`### ${id}`,"",status||"<!-- Which sides and parts were checked against real material, what is still different or unverified, and why. -->","");
}
if(!ids.size) say("<!-- What was tested, and what was not. -->","");

if(ids.size) say("## Photo match","");
for(const id of ids){
  const place=byId.get(id),key=await version(place);
  if(!needsMatch(id,key)){say(`- \`${id}\`: unchanged since its last review, no photo match needed`);continue;}
  const text=await readFile(path.join(root,"studio/landmarks",`${id}.md`),"utf8").catch(()=>"");
  try{
    const {rounds,rows,fixed,claimed,unknown}=readDiffs(text,key,{sheet:hasSheet(text)});
    say(`- \`${id}\`: ${rounds} round(s) on model ${key}, ${rows} differences, ${fixed} confirmed fixed by a reviewer${claimed?`, ${claimed} fixed on the builder's word`:""}. ${unknown.length?`**Not judged for want of photographs: ${unknown.join("、")}**`:"Every item judged"}. Table: 差異清單 in \`studio/landmarks/${id}.md\``);
  }catch(error){say(`- \`${id}\`: **not complete**. ${error.message}`);}
}
if(ids.size) say("","<!-- Who reviewed each round, and how they were kept apart from the builder. -->","");

say("## Evidence","");
if(ids.size){
  say("Drag these in from `shots/` (do not commit them):","");
  for(const id of ids) say(`- \`${id}\`: sheet.png, map-top.png, map-close.png, map.png, viewer.png${(byId.get(id).views??[]).length?", view-*.png":""}`);
  say("","For a change to an existing landmark, add the same view from `main` before the change.");
}
else say("<!-- Screenshots of the behaviour, before and after. -->");

say("","## Checks","","| Check | Result |","|---|---|");
say(`| scope | ${scope.problems.length?"**failed**":"passed"} |`);
for(const check of checks) say(`| ${check.label} | ${check.ok?"passed":"**failed**"} |`);
if(!browser&&ids.size) say("| inspect | not run (`--no-browser`) |");
for(const [id,note] of notes)
  say(`| working note ${id} | ${legacyNotes.has(id)?"legacy note format exempt, method rules still apply":note.errors.length?`**${note.errors.length} problem(s)**`:`complete${note.warnings.length?`, ${note.warnings.length} warning(s)`:""}`} |`);
if(ids.size){
  say("","| Landmark | Triangles | Draw calls | Map scripts | Budget |","|---|---|---|---|---|");
  for(const id of ids){
    const recorded=budget[id];
    let cost=null;
    try{const ctx=await atlasContext();await ctx.HK_LOADER.load(id,"map");cost=await mapCost(ctx,byId.get(id),sceneryOf(places));}catch{}
    const cell=metric=>cost?`${cost[metric]}${recorded?` (recorded ${recorded[metric]})`:""}`:"did not build";
    say(`| ${id} | ${cell("triangles")} | ${cell("drawCalls")} | ${cell("scriptKB")} KB | ${recorded?"recorded in tools/map-budget.json":"new landmark limits"} |`);
  }
}

// What no program can see. Everything else is in the table above.
say("","## For you to confirm","",
  `- [ ] Everything in the model traces to evidence in \`studio/landmarks/<id>.md\`; nothing was invented to fill a gap`,
  "- [ ] The reviewer did not build the model and was given only the brief",
  "- [ ] What changed after the review is listed, and was compared with the photograph again",
  "- [ ] For Blender parts: the version, and the result of npm run hybrid -- <id> --rebuild on this machine",
  "- [ ] No third-party photographs, drawings or meshes are committed or uploaded",
  ...(changed.some(file=>/^src\/([^/]+\.js|shared\/|districts\/)/.test(file))?["- [ ] Shared code changed: `npm run perf -- --against origin/main` and its table is pasted here"]:[]),
  ...(loose.length?["- [ ] Every loosened limit listed above has its reason"]:[]),
);

await mkdir(path.join(root,"shots"),{recursive:true});
const draft=path.join(root,"shots","pull-request.md");
await writeFile(draft,lines.join("\n")+"\n");

// Each problem once: the same note or budget failure shows up in npm test, studio check and inspect.
console.log("");
const seen=new Set();
const key=line=>line.replace(/^\s*(FAIL|warn|✖|not ok)\s*/,"").trim();
for(const [id,note] of notes) if(!legacyNotes.has(id))
  for(const line of [...note.errors.map(l=>"FAIL  "+l),...note.warnings.map(l=>"warn  "+l)]){seen.add(key(line));console.log("  "+line);}
for(const check of checks) if(!check.ok){
  const tail=check.output.trim().split("\n");
  const failures=tail.filter(line=>/FAIL|✖|Error|error:|not ok|AssertionError/.test(line));
  const fresh=(failures.length?failures:tail.slice(-30)).filter(line=>{
    const k=key(line);
    if(!k||seen.has(k)||[...seen].some(known=>k.includes(known))) return false;
    seen.add(k);return true;
  });
  if(fresh.length) console.log(`\n--- ${check.label} ---\n`+fresh.slice(0,30).join("\n"));
  else console.log(`\n--- ${check.label}: failed on the problems listed above ---`);
}
console.log(`\nPull request description: ${path.relative(process.cwd(),draft)}`);
console.log(!allOk?"Fix the failures above and run npm run ready again."
  :!browser&&ids.size?"Everything else passed, but inspect was not run (--no-browser). Run it before opening the pull request: npm run inspect -- <id>."
  :"Everything a program can check passed. Fill in the <!-- --> parts, attach the screenshots, and tick what you have confirmed yourself.");
if(!allOk) process.exitCode=1;
