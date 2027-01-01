// Evidence carried by the public working note. Images stay in shots/ on the reviewer's machine.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {root} from "./registry.mjs";
import {rows,section} from "./plan.mjs";
import {fingerprint} from "./hybrid.mjs";
import {hasSheet} from "./plan.mjs";
import {atlasContext} from "./sandbox.mjs";
import {readDiffs} from "./match-core.mjs";

const read=file=>readFile(join(root,file),"utf8");
const legacy=JSON.parse(await read("tools/quality-baseline.json"));
// The builder's own table (交付複核) is no longer asked for: 192 rows were written for 32 landmarks and not one
// said that something was wrong. The independent review found 503 differences on 16.
export async function version(place){
  // Exclude credits, copy and thumbnail edits, where the map's camera goes when the place is chosen, and what the viewer sets round it (its street, the landmark beside it). Include view, placement and LOD changes.
  const {sources,credit,shape,name,short,english,district,year,order,thumbnailVersion,focusFrom,streets,beside,scripts,...model}=place;
  return createHash("sha256").update(await fingerprint(place)).update(JSON.stringify(model)).digest("hex").slice(0,20);
}
// The model as the viewer shows it: every shape, place and colour, and the text of the close scripts. Two versions
// with the same print differ only on the map. Textures drawn by a map script are not seen here.
export const viewerPrint=async place=>(await viewerState(place)).print;
export async function viewerState(place){
  const ctx=await atlasContext(),hash=createHash("sha256"),bytes=a=>hash.update(Buffer.from(a.buffer,a.byteOffset,a.byteLength));
  await ctx.HK_LOADER.load(place.id,"map");await ctx.HK_LOADER.load(place.id,"close");
  for(const file of [...place.scripts.close].sort())hash.update(await readFile(join(root,"src",file),"utf8"));
  const model=ctx.buildHongKongLandmark(place.id);model.updateMatrixWorld(true);
  model.traverse(o=>{
    if(!o.isMesh)return;
    hash.update([o.name,...[o.material].flat().map(m=>[m.color?.getHexString?.(),m.roughness,m.metalness,m.opacity,m.visible]),...o.matrixWorld.elements].join());
    bytes(o.geometry.attributes.position.array);if(o.geometry.index)bytes(o.geometry.index.array);
    if(o.instanceMatrix)bytes(o.instanceMatrix.array);if(o.instanceColor)bytes(o.instanceColor.array);
  });
  const size=new ctx.THREE.Box3().setFromObject(model).getSize(new ctx.THREE.Vector3()).toArray().map(v=>Math.round(v*100)/100);
  return {print:hash.digest("hex").slice(0,20),size};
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

export function readProbes(text){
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
  const probes=readProbes(text);
  // The probes run even when the photo match has a problem, so one run reports both.
  const problems=[];
  if(needsMatch(place.id,key))try{readDiffs(text,key,{sheet:hasSheet(text)});}catch(err){problems.push(err.message);}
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
