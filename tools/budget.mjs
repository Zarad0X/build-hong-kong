// The map budget: what each landmark's distant model costs every visitor, whether or not they
// ever look at it. Dozens of these models are on the map at once, so they are measured, and a
// landmark may not quietly grow. Detail belongs in the close exterior (mapExterior), which is
// built for at most two landmarks at a time.
//
//   triangles   triangles in the distant model, instances counted
//   drawCalls   meshes (and lines or points) left after map batching, as app.js batches them
//   scriptKB    size of the map-tier scripts (src/landmarks/<id>/*.js), downloaded for the map
//
// tools/map-budget.json holds the agreed numbers. A landmark there may exceed them by the
// tolerance below; a landmark not there must fit `newLandmark`. Raising a number is allowed,
// but it is a decision: run `npm run budget -- --write <id>` and say why in the pull request.
//
//   npm run budget                  measure every landmark and compare with the budget
//   npm run budget -- <id> ...      only these
//   npm run budget -- --write <id>  record the current numbers for these (all with no ids)
import {readFile, writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {loadRegistry, root, source} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";

export const budgetFile=path.join(root,"tools","map-budget.json");
export const newLandmark={triangles:200000,drawCalls:150,scriptKB:100};
export const metrics=Object.keys(newLandmark);
// Small edits should not need a budget change: 10%, and never less than these.
const slack={triangles:2000,drawCalls:5,scriptKB:4};
export const allowance=(metric,limit)=>Math.max(Math.ceil(limit*1.1),limit+slack[metric]);

export async function readBudget(){
  try{return JSON.parse(await readFile(budgetFile,"utf8"));}
  catch(error){if(error.code==="ENOENT") return {};throw error;}
}

// Triangles in a model, instances counted.
export function countTriangles(model){
  let triangles=0;
  model.traverse(object=>{
    if(!object.isMesh) return;
    const geometry=object.geometry;
    const count=geometry.index?geometry.index.count:geometry.attributes.position?.count??0;
    triangles+=count/3*(object.isInstancedMesh?object.count:1);
  });
  return Math.round(triangles);
}

// Builds the distant model in `ctx` (map tier must be loaded) and measures it.
export async function mapCost(ctx,place,sceneryNames){
  const model=ctx.buildHongKongLandmark(place.id,"map");
  const triangles=countTriangles(model);
  ctx.batchLandmarkForMap(model,name=>sceneryNames.has(name));
  let drawCalls=0;
  model.traverseVisible(object=>{
    if(!(object.isMesh||object.isLine||object.isPoints)||object.layers.mask!==1) return;
    // Both sides of a pane count as one, as they do when it is written.
    drawCalls+=Array.isArray(ctx.HK_WEAR.of(object))?Math.max(1,object.geometry.groups.length):1;
  });
  let bytes=0;
  // Line endings are counted as LF, so a Windows checkout measures the same.
  for(const file of place.scripts.map) bytes+=Buffer.byteLength((await readFile(path.join(source,file),"utf8")).replace(/\r\n/g,"\n"));
  return {triangles,drawCalls,scriptKB:Math.ceil(bytes/1024)};
}

// The close budget. The close exterior ("mapExterior") is built for at most two landmarks at
// a time and the viewer for one, so it may be far richer than the distant model. Triangle
// count says little about how faithful a model is, so this is advice, never a failure: above
// 600,000 triangles (the larger of the two close models, instances counted) npm test and
// npm run budget print a warning asking whether the extra faces are on surfaces a visitor
// actually looks at.
export const closeLimit={warn:600000};

// Builds both close models in `ctx` (close tier must be loaded), unless they are given, and returns the larger count.
export function closeCost(ctx,place,models=["mapExterior",undefined].map(detail=>ctx.buildHongKongLandmark(place.id,detail))){
  return Math.max(...models.map(countTriangles));
}

// Warnings, as sentences, for a close model of `triangles`; empty when it is within the advice.
export function closeWarnings(id,triangles){
  const n=value=>value.toLocaleString("en");
  if(triangles<=closeLimit.warn) return [];
  return [`${id}: the close model has ${n(triangles)} triangles, over the ${n(closeLimit.warn)} a phone draws comfortably. `+
    `Check that the faces sit on surfaces a visitor looks at: instance repeated parts, simplify what is never seen up close, `+
    `and put the detail into materials and textures instead (docs/realism.md). This is a warning, not a failure.`];
}

// Sentences describing where `cost` exceeds what `place` is allowed; empty when it fits.
export function overBudget(id,cost,budget){
  const recorded=budget[id];
  const problems=[];
  for(const metric of metrics){
    const limit=recorded?allowance(metric,recorded[metric]):newLandmark[metric];
    if(cost[metric]<=limit) continue;
    problems.push(recorded
      ?`${id}: the distant map model's ${metric} grew from ${recorded[metric]} to ${cost[metric]} (allowed up to ${limit}).`
      :`${id}: the distant map model has ${cost[metric]} ${metric}; a new landmark may have up to ${limit}.`);
  }
  if(problems.length) problems.push(`${id}: move the detail into the close exterior (detail "mapExterior", scripts in src/landmarks/${id}/close/), `+
    `which only loads when a visitor zooms in. If the distant model really needs it, record the new numbers with `+
    `npm run budget -- --write ${id} and explain why in the pull request. See docs/architecture.md#地圖預算.`);
  return problems;
}

export const sceneryOf=places=>new Set(places.flatMap(place=>place.scenery??[]));

async function main(){
  const args=process.argv.slice(2);
  const write=args.includes("--write");
  const ids=args.filter(arg=>!arg.startsWith("--"));
  const places=await loadRegistry();
  const scenery=sceneryOf(places);
  const unknown=ids.filter(id=>!places.some(place=>place.id===id));
  if(unknown.length){console.error(`No such landmark: ${unknown.join(", ")}`);process.exit(1);}
  const chosen=ids.length?places.filter(place=>ids.includes(place.id)):places;
  const budget=await readBudget();
  const rows=[],notes=[];let failed=false;
  for(const place of chosen){
    const ctx=await atlasContext();
    await ctx.HK_LOADER.load(place.id,"map");
    const cost=await mapCost(ctx,place,scenery);
    const problems=overBudget(place.id,cost,budget);
    await ctx.HK_LOADER.load(place.id,"close");
    const close=closeCost(ctx,place);
    const closeNotes=closeWarnings(place.id,close);
    failed||=problems.length>0&&!write;
    notes.push(...closeNotes);
    const was=budget[place.id];
    rows.push({id:place.id,...cost,budget:was?metrics.map(m=>was[m]).join(" / "):"(new)",close,
      status:write?"recorded":problems.length?"OVER":closeNotes.length?"close heavy":"ok"});
    if(write) budget[place.id]=cost;
  }
  console.table(rows);
  const total=metric=>rows.reduce((sum,row)=>sum+row[metric],0);
  console.log(`${rows.length} landmarks: ${total("triangles").toLocaleString()} triangles, ${total("drawCalls")} draw calls, ${total("scriptKB")} KB of map scripts. The close column is the larger close model.`);
  for(const line of notes) console.log(line);
  if(write){
    const ordered=Object.fromEntries(Object.keys(budget).sort().map(id=>[id,budget[id]]));
    await writeFile(budgetFile,JSON.stringify(ordered,null,1).replace(/\{\n\s+("triangles[^}]*)\n\s+\}/g,(_,body)=>`{${body.replace(/\n\s+/g," ")}}`)+"\n");
    console.log(`Recorded in ${path.relative(process.cwd(),budgetFile)}. Explain the change in the pull request.`);
  }
  else if(failed){
    for(const place of chosen){
      const row=rows.find(r=>r.id===place.id);
      if(row.status==="OVER") for(const line of overBudget(place.id,row,budget)) console.log(line);
    }
    process.exit(1);
  }
}

if(process.argv[1]===fileURLToPath(import.meta.url)) await main();
