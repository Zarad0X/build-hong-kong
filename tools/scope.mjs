// One landmark or one topic per pull request (CONTRIBUTING.md). A landmark pull request that
// also changes shared code is hard to review, and every other landmark depends on that code,
// so the shared change goes in its own pull request with its own explanation.
//
//   npm run scope                  compare this branch with origin/main
//   npm run scope -- <base>        or with another branch or commit
//
// Files are sorted into:
//   landmark   src/landmarks/<id>/, src/thumbs/<id>.png, studio/landmarks/<id>.md
//   recipes    studio/tools/ (except the shared exporter and fonts), studio/records/, studio/evidence/
//   records    tools/map-budget.json and the other per-landmark records under tools/. A photo-match waiver
//              (tools/match-waived.json) is the maintainer's to give: a pull request from a fork that has one fails
//   indexes    shared lists every landmark pull request edits (sources, notes, wishlist);
//              allowed, but each edit there can conflict with every other open pull request, so contributors leave
//              them and the maintainer brings them up to date inside a pull request of their own
//   shared     everything else: src/*.js, src/shared/, src/districts/, tools/*.mjs, docs, ...
//
// Landmark files together with shared files fail. Indexes give a warning. Checks that the branch
// made easier to pass are listed with their old and new values (tools/limits.mjs).
import {execFileSync} from "node:child_process";
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {askReason,loosenedSince} from "./limits.mjs";
import {root} from "./registry.mjs";

export const waivers="tools/match-waived.json";
const records=new Set([waivers,"tools/map-budget.json","tools/terrain-baseline.json","tools/detail-baseline.json","tools/match-baseline.json","tools/site-baseline.json","tools/notes-baseline.json"]);
const indexes=new Set(["research/sources.json","research/SOURCES.md","research/MODEL-NOTES.md","docs/landmark-notes.md","docs/WISHLIST.md","studio/SOURCES.md"]);
const sharedRecipes=new Set(["studio/tools/export_mesh.py","studio/tools/fonts.py"]);

export function classify(files){
  const groups={landmark:new Map(),recipes:[],records:[],indexes:[],shared:[]};
  for(const file of files){
    const own=file.match(/^src\/landmarks\/([^/]+)\//)??file.match(/^src\/thumbs\/([^/]+)\.png$/)??file.match(/^studio\/landmarks\/([^/]+)\.md$/);
    if(own) groups.landmark.set(own[1],[...groups.landmark.get(own[1])??[],file]);
    else if(/^studio\/(tools|records|evidence)\//.test(file)&&!sharedRecipes.has(file)) groups.recipes.push(file);
    else if(records.has(file)) groups.records.push(file);
    else if(indexes.has(file)) groups.indexes.push(file);
    else groups.shared.push(file);
  }
  return groups;
}

// Whether the pull request CI is looking at comes from someone else's copy of the repository; null when it cannot tell.
export function fromFork(event){
  const {head,base}=event?.pull_request??{};
  return head&&base?head.repo?.full_name!==base.repo?.full_name:null;
}

// {problems, warnings} as sentences.
export function verdict(groups,{fork=null}={}){
  const ids=[...groups.landmark.keys()];
  const problems=[],warnings=[];
  if(ids.length&&groups.shared.length) problems.push(
    `This branch changes landmark${ids.length>1?"s":""} ${ids.join(", ")} and shared files: ${groups.shared.join(", ")}. `+
    `Shared code affects every landmark, so it goes in its own pull request, explained there and merged first; `+
    `a landmark-specific need becomes a general registry field (AGENTS.md「底線」). Move these changes to a separate branch.`);
  if(groups.records.includes(waivers)) (fork?problems:warnings).push(
    `${waivers} changes. Only the maintainer decides that a landmark goes in without the independent photo match${fork?"; take the entry out and describe in the pull request what is left":". Say in the pull request who decided and what was not reviewed"}.`);
  if(ids.length>1) warnings.push(`This branch changes ${ids.length} landmarks (${ids.join(", ")}). One landmark per pull request is easier to review, unless they were built together.`);
  if(ids.length&&groups.indexes.length&&fork!==false) warnings.push(`Shared lists changed: ${groups.indexes.join(", ")}. Every landmark pull request edits these, so they conflict. `+
    `Sources and notes belong in your landmark folder (sources.json, sources.md, about.md); the maintainer regenerates the shared indexes with npm run index.`);
  return {problems,warnings};
}

async function main(){
  const base=process.argv[2]??"origin/main";
  const files=execFileSync("git",["-c","core.quotePath=false","diff","--name-only",`${base}...HEAD`],{cwd:root,encoding:"utf8"}).split("\n").filter(Boolean);
  const groups=classify(files);
  let event=null;try{event=JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH,"utf8"));}catch{}
  const {problems,warnings}=verdict(groups,{fork:fromFork(event)});
  console.log(`${files.length} files changed against ${base}. Landmarks: ${[...groups.landmark.keys()].join(", ")||"none"}. Shared: ${groups.shared.length}.`);
  for(const line of warnings) console.log("warn  "+line);
  const fork=execFileSync("git",["merge-base",base,"HEAD"],{cwd:root,encoding:"utf8"}).trim();
  const loose=await loosenedSince(fork,files,"HEAD");
  if(loose.length) console.log(`\nLOOSENED  ${loose.length} limit(s) are easier to meet than before this branch. ${askReason}`);
  for(const line of loose){
    console.log("  "+line);
    // GitHub shows this on the pull request itself, not only in the log.
    if(process.env.GITHUB_ACTIONS) console.log("::warning title=Loosened limit::"+line.replaceAll("%","%25"));
  }
  for(const line of problems) console.log("FAIL  "+line);
  if(problems.length) process.exitCode=1;
}

if(process.argv[1]===fileURLToPath(import.meta.url)) await main();
