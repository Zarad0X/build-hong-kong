// Builds every landmark the way the page does: only the shared scripts, then the landmark's
// own folder through loader.js. This is what keeps the first view of the map light:
//
// - The distant model must build from src/landmarks/<id>/*.js alone (plus landmarks in "uses").
// - The close exterior and the viewer must build once close/ is loaded too.
// - The distant model must stay within the map budget (tools/map-budget.json, see tools/budget.mjs).
// - A larger close model over 600,000 triangles prints a warning (tools/budget.mjs); it never fails.
// - The distant model's scenery ground must stay at street level (tools/terrain.mjs).
// - The viewer model may not spend its triangles on tiny dense parts (tools/detail.mjs).
// - The viewer model has no holes in its ground and no parts in the air (tools/site.mjs).
// - Every map-tier script must be needed by the distant model. A script only the close models
//   use (an interior, a statue, a large table of data) belongs in close/, where a visitor who
//   never comes near does not download it.
//
// Building every landmark is most of the test time, and node --test runs files side by side but
// the tests in one file in turn. So the landmarks are dealt out to tools/landmarks-<n>.test.mjs,
// one shard each. Add a file and raise `shards` together; registry.test.mjs checks they agree.
import assert from "node:assert/strict";
import test from "node:test";
import {loadRegistry} from "./registry.mjs";
import {atlasContext, definedBy, measure, run} from "./sandbox.mjs";
import {closeCost, closeWarnings, mapCost, overBudget, readBudget, sceneryOf} from "./budget.mjs";
import {analyse, detailProblems, readDetailBaseline} from "./detail.mjs";
import {readSiteBaseline, siteProblems, siteReport} from "./site.mjs";
import {raisedGround, readBaseline, terrainProblems} from "./terrain.mjs";

export const shards=6;
// Every shards-th landmark, starting at `shard`.
export const shardOf=(places,shard)=>places.filter((_,index)=>index%shards===shard);

const places=await loadRegistry();
const budget=await readBudget(),scenery=sceneryOf(places);
const terrain=await readBaseline();
const detailBaseline=await readDetailBaseline(),siteBaseline=await readSiteBaseline();

const finite=({box})=>!box.isEmpty()&&[...box.min.toArray(),...box.max.toArray()].every(Number.isFinite);
const same=(a,b)=>a.vertices===b.vertices&&a.meshes===b.meshes;


export function checkLandmarks(shard){
  for(const place of shardOf(places,shard)){
    test(`${place.id}: each tier builds from its own folder`,async t=>{
      const ctx=await atlasContext();
      const loader=ctx.HK_LOADER;
      await loader.load(place.id,"map");
      if(place.scripts.close.length) assert(!loader.ready(place.id,"close"),"the close scripts were fetched with the map model");
      const distant=measure(ctx,ctx.buildHongKongLandmark(place.id,"map"));
      assert(finite(distant),"the distant model is empty or has non-finite bounds");

      // A map-tier script the distant model can do without belongs in close/. Each is checked in a
      // fresh context where it never ran, because generators may cache what they build.
      for(const file of place.scripts.map){
        if((await definedBy(file)).includes(place.builder)) continue;
        const bare=await atlasContext();
        for(const other of place.uses??[]) await bare.HK_LOADER.load(other,"map");
        for(const kept of place.scripts.map) if(kept!==file) await run(bare,kept);
        let without=null;
        try{without=measure(bare,bare[place.builder]("map"));}catch{}
        assert(!(without&&same(without,distant)),
          `${file} is not used by the distant map model. Move it to src/landmarks/${place.id}/close/ so the map does not download it.`);
      }

      const problems=overBudget(place.id,await mapCost(ctx,place,scenery),budget);
      assert.deepEqual(problems,[],problems.join("\n"));

      // The map is flat: the distant model's ground stays at street level (tools/terrain.mjs).
      const raised=terrainProblems(place.id,raisedGround(ctx,ctx.buildHongKongLandmark(place.id,"map"),new Set(place.scenery??[])),terrain);
      assert.deepEqual(raised,[],raised.join("\n"));

      await loader.load(place.id,"close");
      for(const detail of ["mapExterior",undefined]){
        const close=measure(ctx,ctx.buildHongKongLandmark(place.id,detail));
        assert(finite(close),`the ${detail??"viewer"} model is empty or has non-finite bounds`);
      }
      for(const line of closeWarnings(place.id,closeCost(ctx,place))) t.diagnostic(line);
      // Triangles go to forms people see, not to tiny parts (tools/detail.mjs, docs/realism.md).
      const {problems:waste,warnings}=detailProblems(place.id,analyse(ctx,ctx.buildHongKongLandmark(place.id)),detailBaseline);
      for(const line of warnings) t.diagnostic(line);
      assert.deepEqual(waste,[],waste.join("\n"));
      // No holes in the ground, nothing in the air, ground beside the walls (tools/site.mjs).
      const misplaced=siteProblems(place.id,siteReport(ctx,ctx.buildHongKongLandmark(place.id)),siteBaseline);
      assert.deepEqual(misplaced,[],misplaced.join("\n"));
    });
  }
}

// Checks that are not about one landmark; run by the first shard.
export function checkShared(){
  test("the map budget names only landmarks that exist",()=>{
    const ids=new Set(places.map(place=>place.id));
    const stale=Object.keys(budget).filter(id=>!ids.has(id));
    assert.deepEqual(stale,[],"remove these from tools/map-budget.json");
  });

  for(const id of ["central","tst"]){
    test(`${id} district builds from its members' folders`,async()=>{
      const ctx=await atlasContext();
      await ctx.HK_LOADER.load(id,"close");
      assert(finite(measure(ctx,ctx.buildHongKongLandmark(id))));
    });
  }

  test("the Tsim Sha Tsui street layer builds once the landmarks it borrows from are loaded",async()=>{
    const ctx=await atlasContext();
    for(const id of ctx.tstSite.groundUses??[]) await ctx.HK_LOADER.load(id,"close");
    assert(finite(measure(ctx,ctx.buildTstGround(true))));
  });
}
