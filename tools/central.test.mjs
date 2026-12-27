import assert from "node:assert/strict";
import test from "node:test";
import {loadRegistry} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";

// Exercise the actual distant generators. Registry checks alone will not
// catch a helper that is referenced but missing from a builder's bindings.
async function loadCentral(){
  const ctx=await atlasContext();
  for(const id of ["exchange","cfa","plaza","oldbank","ckcentre","landmark","scb","cityhall","stjohn","prince","alexandra","chater","worldwide","pedder","wheelock","centralbuilding","chinabuilding"]) await ctx.HK_LOADER.load(id,"map");
  return ctx;
}

test("Central district members exist and new footprints generate finite map geometry", async()=>{
  const ctx=await loadCentral();
  const places=await loadRegistry();
  for(const id of ctx.centralSite.members)assert(places.some(p=>p.id===id),id);
  assert(!places.some(p=>p.id===ctx.centralSite.id));
  for(const [id,build] of [["plaza",ctx.buildPlaza],["exchange",ctx.buildExchange],["cfa",ctx.buildCfa],
    ["oldbank",ctx.buildOldBank],["ckcentre",ctx.buildCKCentre],["landmark",ctx.buildLandmark],
    ["scb",ctx.buildScb],["cityhall",ctx.buildCityHall],["stjohn",ctx.buildStJohn],
    ["prince",ctx.buildPrince],["alexandra",ctx.buildAlexandra],
    ["chater",ctx.buildChater],["worldwide",ctx.buildWorldwide],
    ["pedder",ctx.buildPedder],["wheelock",ctx.buildWheelock],
    ["centralbuilding",ctx.buildCentralBuilding],["chinabuilding",ctx.buildChinaBuilding]]){
    const place=places.find(p=>p.id===id),g=build("map");
    const bounds=new ctx.THREE.Box3().setFromObject(g);
    assert(!bounds.isEmpty()&&[...bounds.min,...bounds.max].every(Number.isFinite),id);
    assert(Math.abs(bounds.max.y-place.height)<1,id+" height");
    assert(Object.keys(g.userData.facade.surfaces).length,id+" finish keys");
    // Only two landmarks at a time get their close exterior. The rest must mirror the sky as they are, or dark glass turns black.
    for(const [key,glass] of Object.entries(g.userData.facade.surfaces))
      assert(/^hk-glass/.test(glass.customProgramCacheKey())&&glass.userData.mergeable,id+" "+key+" has no reflection in the distant model");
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
  ctx.buildLandmark("map");const mapWalks=walks.length;
  ctx.buildExchange("map");
  for(const [i,[from,to]] of [
    [[2.82,270.31],[22.16,254.61]],[[38.89,317.3],[58,303.16]],
    ...[[[-275.85,195.42],[-257.42,195.61]],[[-218.18,215.29],[-219.55,210.05]]].map(
      span=>span.map(([u,v])=>{
        const angle=37.4*Math.PI/180;
        return [u*Math.cos(angle)+v*Math.sin(angle),v*Math.cos(angle)-u*Math.sin(angle)];
      })),
    [[80.99,300.42],[93.29,303.86]],[[38.31,219.98],[32.35,241.7]]
  ].entries()){
    for(const [end,point] of [[spans[i].start,from],[spans[i].end,to]]){
      const [x,z]=toDistrict(end);
      assert(Math.hypot(x-point[0],z-point[1])<.25,"bridge "+i+" misses facade");
    }
  }
  // On the map the walkway along Connaught Place is the district's own (walkways.js); in the Central view the two halves meet.
  assert.equal(mapWalks,0);walks.length=0;
  ctx.buildPedderFrontages(ctx.makeLandmarkParts("landmark","district"));ctx.buildExchange("district");
  const [x,z]=walks[0].path[0];
  assert(walks.slice(1).some(w=>w.height===walks[0].height&&w.path.some(([u,v])=>Math.hypot(x-u,z-v)<.25)));
});

test("World-Wide House passage keeps its deck through the bend in both map and district frames",async()=>{
  const ctx=await loadCentral(),T=ctx.THREE;
  const landmark=(await loadRegistry()).find(p=>p.id==="landmark");
  const [lng,lat]=ctx.centralSite.coordinates;
  for(const onMap of [true,false]){
    const kit=ctx.makeLandmarkParts("landmark",onMap?"map":"district");
    ctx.buildPedderFrontages(kit,onMap);
    const links=kit.done({});
    if(onMap){
      links.rotation.y=-landmark.heading*Math.PI/180;
      links.position.set((landmark.coordinates[0]-lng)*111319.49*Math.cos(lat*Math.PI/180),
        0,(lat-landmark.coordinates[1])*111319.49);
    }
    links.updateMatrixWorld(true);
    const path=[[1,207.48],[-4.68,207.44],[-15.13,191.98],[7.91,156.69],[14.24,147.11]];
    const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0));
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i-1],[u,v]=path[i];
      const samples=Math.ceil(Math.hypot(u-x,v-z)/.36);
      for(let j=0;j<=samples;j++){
        ray.ray.origin.set(x+(u-x)*j/samples,8,z+(v-z)*j/samples);
        const floor=ray.intersectObject(links,true)[0]?.point.y;
        assert(Math.abs(floor-6.79)<.05,"bridge deck missing at segment "+i+" sample "+j);
      }
    }
  }
});
