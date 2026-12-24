// The map is flat: the basemap streets, the extruded neighbours and every landmark stand on
// one plane at height 0. A model that brings its own hillside (a sloped plinth, a terraced
// site, a mountain) floats that ground above the streets around it and cuts through the
// buildings next to it, so on the map the ground of a landmark stays at street level.
//
// What is measured: in the groups listed in `scenery` (ground, streets, planting), the area of
// near-horizontal surfaces (steeper than 32 degrees does not count, so walls and tree trunks
// do not) whose lowest point is more than `lift` metres above the map. Roofs are not scenery,
// so a building's own height never counts.
//
//   distant map model: raised ground over 2,000 m² more than 20 m up  ->  npm test fails
//   close exterior ("mapExterior"), which also stands on the map       ->  reported here only;
//     several landmarks made before the rule carry hills or podiums there (Tsing Ma, Tai O)
//   viewer: not on the map, so a hillside may be modelled there in full
//
// Landmarks that already did this before the rule are listed in tools/terrain-baseline.json and
// may not grow past it. See docs/architecture.md「地圖是平的」.
//
//   npm run terrain                 measure every landmark
//   npm run terrain -- <id> ...     only these
import {readFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {loadRegistry, root} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";

export const rule={lift:20,area:2000,steepest:32};
export const baselineFile=path.join(root,"tools","terrain-baseline.json");
export const tiers=["map","mapExterior"];
const enforced="map";

export async function readBaseline(){
  try{return JSON.parse(await readFile(baselineFile,"utf8"));}
  catch(error){if(error.code==="ENOENT") return {};throw error;}
}

// Square metres of scenery ground in `model` that lies more than rule.lift above the map.
export function raisedGround(ctx,model,sceneryNames){
  const T=ctx.THREE;
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),ab=new T.Vector3(),cb=new T.Vector3();
  const world=new T.Matrix4(),instance=new T.Matrix4();
  const flat=Math.cos(rule.steepest*Math.PI/180);
  const inScenery=object=>{for(let node=object;node;node=node.parent) if(sceneryNames.has(node.name)) return true;return false;};
  model.updateMatrixWorld(true);
  let area=0;
  model.traverseVisible(object=>{
    if(!object.isMesh||object.material?.visible===false||!inScenery(object)) return;
    const position=object.geometry.attributes.position,index=object.geometry.index;
    if(!position) return;
    const triangles=(index?index.count:position.count)/3;
    const copies=object.isInstancedMesh?object.count:1;
    for(let k=0;k<copies;k++){
      world.copy(object.matrixWorld);
      if(object.isInstancedMesh){object.getMatrixAt(k,instance);world.multiply(instance);}
      for(let t=0;t<triangles;t++){
        const at=n=>index?index.getX(3*t+n):3*t+n;
        a.fromBufferAttribute(position,at(0)).applyMatrix4(world);
        b.fromBufferAttribute(position,at(1)).applyMatrix4(world);
        c.fromBufferAttribute(position,at(2)).applyMatrix4(world);
        if(Math.min(a.y,b.y,c.y)<=rule.lift) continue;
        cb.subVectors(c,b);ab.subVectors(a,b);cb.cross(ab);
        const double=cb.length();
        if(double<1e-9||Math.abs(cb.y)/double<flat) continue;
        area+=double/2;
      }
    }
  });
  return Math.round(area);
}

// Sentences describing where `id` breaks the rule; empty when it keeps to it.
// The distant model is the enforced tier.
export function terrainProblems(id,area,baseline){
  const recorded=baseline[id];
  const limit=recorded===undefined?rule.area:Math.max(rule.area,Math.ceil(recorded*1.1));
  if(area<=limit) return [];
  return [`${id}: the distant map model raises ${area.toLocaleString("en")} m² of ground more than ${rule.lift} m above the map `+
    `(allowed ${limit.toLocaleString("en")} m²). The map is flat, so this ground floats over the streets and neighbours around it. `+
    `Keep the map model at street level (a hillside landmark is drawn as if its site were levelled) and model the slope in the viewer, where the generator's detail is undefined. `+
    `See docs/architecture.md「地圖是平的」.`];
}

export async function measureTerrain(place,sceneryNames){
  const ctx=await atlasContext();
  await ctx.HK_LOADER.load(place.id,"close");
  const result={};
  for(const tier of tiers) result[tier]=raisedGround(ctx,ctx.buildHongKongLandmark(place.id,tier),sceneryNames);
  return result;
}

async function main(){
  const ids=process.argv.slice(2);
  const places=await loadRegistry();
  const baseline=await readBaseline();
  const rows=[];let failed=false;
  for(const place of places.filter(place=>!ids.length||ids.includes(place.id))){
    const area=await measureTerrain(place,new Set(place.scenery??[]));
    const problems=terrainProblems(place.id,area[enforced],baseline);
    failed||=problems.length>0;
    const close=area.mapExterior>rule.area?"close exterior raised (not enforced)":"";
    rows.push({id:place.id,map:area.map,mapExterior:area.mapExterior,status:problems.length?"RAISED":baseline[place.id]!==undefined?"baseline":"ok",note:close});
    for(const line of problems) console.log(line);
  }
  console.table(rows.filter(row=>ids.length||row.map||row.mapExterior));
  console.log(`m² of scenery ground more than ${rule.lift} m above the map; the distant model may have up to ${rule.area} m².`);
  if(failed) process.exitCode=1;
}

if(process.argv[1]===fileURLToPath(import.meta.url)) await main();
