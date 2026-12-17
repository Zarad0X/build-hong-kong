import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import {source,loadRegistry} from "./registry.mjs";

// Exercise the actual distant generators. Registry checks alone will not
// catch a helper that is referenced but missing from a builder's bindings.
test("Central district members exist and new footprints generate finite map geometry", async()=>{
  const ctx=vm.createContext({console:{warn(){},log(){},error:console.error}});
  ctx.window=ctx;
  for(const f of ["vendor/three.min","architectural-finishes","landmark-parts","central","exchange","cfa","plaza"]){
    vm.runInContext(await readFile(path.join(source,f+".js"),"utf8"),ctx,{filename:f+".js"});
  }
  const places=await loadRegistry();
  for(const id of ctx.centralSite.members)assert(places.some(p=>p.id===id),id);
  assert(!places.some(p=>p.id===ctx.centralSite.id));
  for(const [id,build] of [["plaza",ctx.buildPlaza],["exchange",ctx.buildExchange],["cfa",ctx.buildCfa]]){
    const place=places.find(p=>p.id===id),g=build("map");
    const bounds=new ctx.THREE.Box3().setFromObject(g);
    assert(!bounds.isEmpty()&&[...bounds.min,...bounds.max].every(Number.isFinite),id);
    assert(Math.abs(bounds.max.y-place.height)<1,id+" height");
    assert(Object.keys(g.userData.facade.surfaces).length,id+" finish keys");
    for(const [key] of place.views)assert(g.userData.detailViews[key],id+" / "+key);
    for(const group of place.scenery)assert(g.getObjectByName(group),id+" scenery");
  }
});
