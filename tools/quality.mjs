// Evidence carried by the public working note. Images stay in shots/ on the reviewer's machine.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {root} from "./registry.mjs";
import {rows,section} from "./notes.mjs";
import {fingerprint} from "./hybrid.mjs";
import {atlasContext} from "./sandbox.mjs";
import {readDiffs} from "./match-core.mjs";

const read=file=>readFile(join(root,file),"utf8");
const legacy=JSON.parse(await read("tools/quality-baseline.json"));
export const aspects=["體量與比例","入口與動線","專屬構件","側背與屋頂","材質與街區","地圖近景"];
export async function version(place){
  // Exclude credits, copy and thumbnail edits. Include view, placement and LOD changes.
  const {sources,credit,shape,name,short,english,district,year,order,thumbnailVersion,scripts,...model}=place;
  return createHash("sha256").update(await fingerprint(place)).update(JSON.stringify(model)).digest("hex").slice(0,20);
}
export function needsReview(id,key){
  return !Object.hasOwn(legacy,id)||legacy[id]!==key;
}
// Models reviewed before the photo match existed keep their review until they change again.
// The list only shrinks: a revised model loses its place on it and needs a 差異清單.
export const matchBaseline=JSON.parse(await read("tools/match-baseline.json"));
// One version of one model that the maintainer chose to publish with the photo match unfinished:
// {"<id>": {"model": "<version>", "date": "2026-12-26", "why": "..."}}. Any change to the model ends it,
// the delivery review still applies, and the note keeps listing what did not pass. The file counts as
// shared (tools/scope.mjs), so a landmark's own pull request cannot carry one.
export const matchWaived=JSON.parse(await read("tools/match-waived.json"));
export const waived=(id,key,list=matchWaived)=>Object.hasOwn(list,id)&&list[id].model===key;
export function needsMatch(id,key){
  if(waived(id,key))return false;
  return !Object.hasOwn(matchBaseline,id)||matchBaseline[id]!==key;
}

const blank=value=>!value||/待填|待核|未完成|未達|^(?:-|todo|tbd|n\/a|ok|pass|符合|通過|已核對|大致相符|\.\.\.)$/i.test(value);
function vector(text){
  const v=text.split(",").map(x=>x.trim());
  assert(v.length===3&&v.every(x=>x&&Number.isFinite(Number(x))),"Use three finite coordinates separated by commas.");
  return v.map(Number);
}

export function readReview(place,text,key){
  const block=section(text,"交付複核")??"";
  assert(block.split("\n").some(line=>line.trim()==="模型版本 "+key),
    "Missing or stale 交付複核. Run inspect, compare and npm run review -- "+place.id+" on the final model, then review the images.");
  const list=rows(block);
  const views=new Set(place.views?.map(([v])=>v));
  const seen=new Set(),angles=new Set(),refs=new Set(),observations=new Set();
  const sources=new Map(rows(section(text,"證據")??"").map(([label,url])=>[label,url]));
  for(const [label,url] of place.sources??[])sources.set(label,url);
  for(const cells of list){
    const [aspect,view,label,observation,verdict,result]=cells;
    assert(cells.length===6&&![aspect,view,label,observation,result].some(blank),aspect+": incomplete 交付複核 row.");
    assert(aspects.includes(aspect)&&!seen.has(aspect),"Duplicate or unknown review aspect: "+aspect);
    seen.add(aspect);
    if(aspect==="地圖近景")assert.equal(view,"map-close","Review map-close against the viewer.");
    else{
      assert(views.has(view),"No such viewer angle: "+view);
      angles.add(view);
    }
    const url=sources.get(label);
    assert(url&&/https?:\/\//.test(url),"Use a source label from 證據 or landmark.json: "+label);
    refs.add(url);
    assert(["符合","近似"].includes(verdict),"Resolve blockers before delivery. Use 符合 or 近似 with a specific limitation.");
    assert(!observations.has(observation)&&result!==observation,aspect+": describe the distinct observation and outcome.");
    observations.add(observation);
  }
  assert(aspects.every(a=>seen.has(a)),"Missing review aspects: "+aspects.filter(a=>!seen.has(a)).join(", "));
  assert(angles.size>=3&&refs.size>=3,"Check at least three viewer angles and three distinct sources.");
  const probes=rows(section(text,"空間抽查")??"");
  assert(probes.length,"Record at least one 空間抽查 through an identifying feature.");
  return probes.map(cells=>{
    const [why,start,dir,lo,hi]=cells;
    assert(cells.length===5&&!cells.some(blank)&&Number.isFinite(+hi)&&+lo>=0&&+hi>+lo,"Invalid first-hit range: "+why);
    const direction=vector(dir);
    assert(Math.hypot(...direction)>0,"A probe must have a direction.");
    return {why,origin:vector(start),direction,min:+lo,max:+hi};
  });
}

// Distances express design constraints in local metres, not survey accuracy.
// Ignore hidden geometry and decorative shadow/label planes, as in the real scene.
export function measureProbes(T,model,probes,tier){
  model.updateMatrixWorld(true);
  const meshes=[];
  model.traverseVisible(o=>{if(o.isMesh&&o.material?.visible!==false&&o.material?.depthWrite!==false)meshes.push(o);});
  return probes.map(({why,origin,direction,min,max})=>{
    const ray=new T.Raycaster(new T.Vector3(...origin),new T.Vector3(...direction).normalize());
    const hit=ray.intersectObjects(meshes,false)[0]?.distance;
    assert(hit>=min&&hit<=max,`${tier} / ${why}: first hit ${hit?.toFixed(3)??"none"}, expected ${min}–${max} m`);
    return hit;
  });
}
// `built` holds the two close models when the caller has them already: {THREE, models:[mapExterior, viewer]}.
export async function checkQuality(place,built){
  const key=await version(place);
  if(!needsReview(place.id,key))return null;
  const text=await read("studio/landmarks/"+place.id+".md");
  const probes=readReview(place,text,key);
  // The probes run even when the photo match has a problem, so one run reports both.
  const problems=[];
  if(needsMatch(place.id,key))try{readDiffs(text,key);}catch(err){problems.push(err.message);}
  if(!built){
    const ctx=await atlasContext();
    await ctx.HK_LOADER.load(place.id,"map");
    await ctx.HK_LOADER.load(place.id,"close");
    built={THREE:ctx.THREE,models:["mapExterior",undefined].map(tier=>ctx.buildHongKongLandmark(place.id,tier))};
  }
  for(const [i,tier] of ["mapExterior","viewer"].entries()){
    try{measureProbes(built.THREE,built.models[i],probes,tier);}catch(err){problems.push(err.message);}
  }
  assert(!problems.length,problems.join("\n  "));
  return probes.length;
}
export async function checkReviews(places){
  let count=0;
  for(const place of places){
    try{if(await checkQuality(place))count++;}
    catch(err){throw new Error(place.id+": "+err.message+" See studio/QUALITY.md.");}
  }
  return count;
}
