import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import {source,loadRegistry} from "./registry.mjs";

// Exercise the actual distant generators. Registry checks alone will not
// catch a helper that is referenced but missing from a builder's bindings.
async function loadCentral(){
  const ctx=vm.createContext({console:{warn(){},log(){},error:console.error}});
  ctx.window=ctx;
  for(const f of ["vendor/three.min","architectural-finishes","landmark-parts","central","exchange","cfa","plaza","statue-square","oldbank","ckcentre","landmark"]){
    vm.runInContext(await readFile(path.join(source,f+".js"),"utf8"),ctx,{filename:f+".js"});
  }
  return ctx;
}

test("Central district members exist and new footprints generate finite map geometry", async()=>{
  const ctx=await loadCentral();
  const places=await loadRegistry();
  for(const id of ctx.centralSite.members)assert(places.some(p=>p.id===id),id);
  assert(!places.some(p=>p.id===ctx.centralSite.id));
  for(const [id,build] of [["plaza",ctx.buildPlaza],["exchange",ctx.buildExchange],["cfa",ctx.buildCfa],
    ["oldbank",ctx.buildOldBank],["ckcentre",ctx.buildCKCentre],["landmark",ctx.buildLandmark]]){
    const place=places.find(p=>p.id===id),g=build("map");
    const bounds=new ctx.THREE.Box3().setFromObject(g);
    assert(!bounds.isEmpty()&&[...bounds.min,...bounds.max].every(Number.isFinite),id);
    assert(Math.abs(bounds.max.y-place.height)<1,id+" height");
    assert(Object.keys(g.userData.facade.surfaces).length,id+" finish keys");
    for(const [key] of place.views)assert(g.userData.detailViews[key],id+" / "+key);
    for(const group of place.scenery)assert(g.getObjectByName(group),id+" scenery");
  }
});

test("Pedder Street links line up in both frames and meet the existing Exchange Square walk",async()=>{
  const ctx=await loadCentral(),registry=await loadRegistry();
  const {heading,coordinates}=registry.find(p=>p.id==="landmark");
  const [lon,lat]=ctx.centralSite.coordinates;
  const x0=(coordinates[0]-lon)*111319.49*Math.cos(lat*Math.PI/180);
  const z0=(lat-coordinates[1])*111319.49;
  const a=heading*Math.PI/180;
  const toDistrict=([x,z])=>[x0+x*Math.cos(a)-z*Math.sin(a),z0+x*Math.sin(a)+z*Math.cos(a)];
  const spans=[],walks=[];
  const make=ctx.makeLandmarkParts;
  ctx.makeLandmarkParts=(id,detail)=>{
    const kit=make(id,detail);
    kit.gallery=(_,start,end,height)=>spans.push({start,end,height});
    kit.walk=(_,path,height)=>walks.push({path,height});
    return kit;
  };
  ctx.buildLandmark("map");
  ctx.buildExchange("map");
  for(const [i,[from,to]] of [
    [[2.82,270.31],[22.16,254.61]],[[38.89,317.3],[58,303.16]],
    [[80.99,300.42],[93.29,303.86]],[[38.31,219.98],[32.35,241.7]]
  ].entries()){
    for(const [end,point] of [[spans[i].start,from],[spans[i].end,to]]){
      const [x,z]=toDistrict(end);
      assert(Math.hypot(x-point[0],z-point[1])<.25,"bridge "+i+" misses facade");
    }
  }
  const [x,z]=toDistrict(walks[0].path[0]);
  assert(walks.slice(1).some(w=>w.height===walks[0].height&&w.path.some(([u,v])=>Math.hypot(x-u,z-v)<.25)));
});
