// Where the close model's triangles go, and whether its large surfaces carry any texture.
// Realism comes from materials, texture, colour variation, weathering and shadow on the
// surfaces people see, and from geometry where it changes the silhouette. A tile cap, a
// rivet or a baluster ball a few centimetres across does not need a 168-triangle sphere: at the
// distance anyone sees it, it reads as a dot, and a thousand of them are a model's whole budget.
// See docs/realism.md.
//
// Measured on the viewer model (the fullest close model):
//
//   small dense parts   an instance smaller than `small` metres (largest side, after scaling)
//                       with more than `dense` triangles. Their share of all triangles:
//                         above `warnShare`  a warning
//                         above `failShare`  npm test fails
//   bare surface        the share of large surfaces (largest side over `large` metres, by area)
//                       drawn in one flat colour: no texture, no procedural surface shader and no
//                       vertex colours.
//                       A warning only; glass and water are left out.
//
//   leaf size           shared leaf cards (HK_PROPS.garden, grove) stretched past the width at which their
//                       leaves are of a natural size, by area. Above `leafRule.warnShare` a warning,
//                       above `leafRule.failShare` npm test fails. Hand-painted leaves are not measured.
//
// Landmarks over the fail line before this rule are in tools/detail-baseline.json and may not
// get worse (two percentage points of slack).
//
//   npm run detail -- <id> ...     the table for these landmarks
//   npm run detail                 every landmark, one line each
import {readFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {loadRegistry, root} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";

export const leafRule={slack:1.15,warnShare:.05,failShare:.3,area:20};
export const detailRule={small:.3,dense:48,warnShare:.1,failShare:.25,large:2,bareShare:.6};
const maps=["map","emissiveMap","roughnessMap","metalnessMap","normalMap","bumpMap","aoMap","alphaMap","displacementMap","lightMap","specularMap","clearcoatNormalMap"];

// A texture of any kind, or a procedural surface shader (makeHKFinishes masonry, glass, satin).
const textured=material=>maps.some(key=>material[key]?.isTexture)||material.isShaderMaterial||Object.hasOwn(material,"onBeforeCompile")||
  Boolean(material.uniforms&&Object.values(material.uniforms).some(u=>u?.value?.isTexture));
const seeThrough=material=>material.transparent&&material.opacity<.9||material.transmission>0||/glass|water|window/i.test(material.name??"");
const hex=material=>material.color?"#"+material.color.getHexString():"(no colour)";

// Area of a geometry in its own units, and the size of its bounding box.
function shape(geometry,cache){
  if(cache.has(geometry)) return cache.get(geometry);
  const position=geometry.attributes.position,index=geometry.index;
  let area=0;
  if(position){
    const at=(n,k)=>position.getComponent?position.getComponent(n,k):position.array[n*position.itemSize+k];
    const count=index?index.count:position.count;
    for(let t=0;t+2<count;t+=3){
      const [a,b,c]=[t,t+1,t+2].map(n=>index?index.getX(n):n);
      const ux=at(b,0)-at(a,0),uy=at(b,1)-at(a,1),uz=at(b,2)-at(a,2),vx=at(c,0)-at(a,0),vy=at(c,1)-at(a,1),vz=at(c,2)-at(a,2);
      area+=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)/2;
    }
  }
  if(!geometry.boundingBox) geometry.computeBoundingBox();
  const box=geometry.boundingBox,size=[box.max.x-box.min.x,box.max.y-box.min.y,box.max.z-box.min.z].map(v=>Number.isFinite(v)?v:0);
  const triangles=(index?index.count:position?.count??0)/3;
  const result={area,size,triangles};
  cache.set(geometry,result);
  return result;
}

// Groups every mesh of `model` by geometry and material. Returns {total, parts, small, bare}.
export function analyse(ctx,model){
  const T=ctx.THREE,cache=new Map(),parts=new Map();
  const world=new T.Matrix4(),instance=new T.Matrix4(),scale=new T.Vector3(),position=new T.Vector3(),turn=new T.Quaternion();
  model.updateMatrixWorld(true);
  let total=0,largeArea=0,bareArea=0,agedArea=0;
  model.traverseVisible(object=>{
    if(!object.isMesh) return;
    const materials=[].concat(object.material).filter(Boolean);
    if(!materials.length||materials.every(m=>m.visible===false)) return;
    const geometry=object.geometry,{area,size,triangles}=shape(geometry,cache);
    if(!triangles) return;
    const material=materials[0];
    const coloured=Boolean(geometry.attributes.color)&&materials.some(m=>m.vertexColors);
    const bare=!materials.some(textured)&&!coloured;
    const clear=materials.every(seeThrough);
    const key=geometry.uuid+"|"+material.uuid;
    const label=object.name||object.parent?.name||geometry.type;
    if(!parts.has(key)) parts.set(key,{label,geometry:geometry.type,colour:hex(material),bare,instances:0,trianglesEach:triangles,triangles:0,smallInstances:0,smallTriangles:0,sizes:[]});
    const part=parts.get(key);
    const copies=object.isInstancedMesh?object.count:1;
    for(let k=0;k<copies;k++){
      world.copy(object.matrixWorld);
      if(object.isInstancedMesh){object.getMatrixAt(k,instance);world.multiply(instance);}
      world.decompose(position,turn,scale);
      const s=[Math.abs(scale.x),Math.abs(scale.y),Math.abs(scale.z)];
      const extent=Math.max(size[0]*s[0],size[1]*s[1],size[2]*s[2]);
      part.instances++;part.triangles+=triangles;total+=triangles;
      if(part.sizes.length<64) part.sizes.push(extent);
      if(extent<detailRule.small&&triangles>detailRule.dense){part.smallInstances++;part.smallTriangles+=triangles;}
      if(extent>=detailRule.large&&!clear){
        const surface=area*Math.cbrt(s[0]*s[1]*s[2])**2;
        largeArea+=surface;if(bare) bareArea+=surface;
        // Laid over by HK_PROPS.weather.
        if(materials.some(m=>Object.hasOwn(m,"customProgramCacheKey")&&m.customProgramCacheKey().startsWith("hk-weather|"))) agedArea+=surface;
      }
    }
  });
  const list=[...parts.values()].map(part=>{
    const sorted=part.sizes.sort((a,b)=>a-b);
    const {sizes,...rest}=part;
    return {...rest,size:sorted[Math.floor(sorted.length/2)]??0};
  }).sort((a,b)=>b.triangles-a.triangles);
  const smallTriangles=list.reduce((sum,part)=>sum+part.smallTriangles,0);
  return {leaves:leafCards(ctx,model),total,parts:list,small:{triangles:smallTriangles,share:total?smallTriangles/total:0},bare:{share:largeArea?bareArea/largeArea:0,area:Math.round(largeArea)},aged:{share:largeArea?agedArea/largeArea:0,area:Math.round(largeArea)}};
}

// Shared leaf atlases say how wide a card of each cell may be (material.userData.leafCards). A card
// blown up to fill a crown gives leaves as big as windows. The size comes from the triangles themselves:
// metres against atlas pixels, so it holds for any way of placing a card.
export function leafCards(ctx,model){
  const T=ctx.THREE,p=[0,1,2].map(()=>new T.Vector3()),cells=new Map();
  model.updateMatrixWorld(true);
  model.traverseVisible(object=>{
    const sheet=object.isMesh&&!object.isInstancedMesh&&[].concat(object.material)[0]?.userData?.leafCards;
    const {position,uv}=object.geometry?.attributes??{};
    if(!sheet||!position||!uv) return;
    const index=object.geometry.index,count=index?index.count:position.count;
    for(let t=0;t+2<count;t+=3){
      const at=[t,t+1,t+2].map(n=>index?index.getX(n):n);
      const px=at.map(n=>[uv.getX(n)*sheet.width,(1-uv.getY(n))*sheet.height]);
      const x=(px[0][0]+px[1][0]+px[2][0])/3,y=(px[0][1]+px[1][1]+px[2][1])/3;
      const cell=sheet.cells.find(c=>x>=c.x&&x<c.x+c.w&&y>=c.y&&y<c.y+c.h);
      if(!cell) continue;
      const flat=Math.abs((px[1][0]-px[0][0])*(px[2][1]-px[0][1])-(px[1][1]-px[0][1])*(px[2][0]-px[0][0]));
      at.forEach((n,k)=>p[k].fromBufferAttribute(position,n).applyMatrix4(object.matrixWorld));
      const area=p[1].sub(p[0]).cross(p[2].sub(p[0])).length();
      if(flat<1||!area) continue;
      const width=Math.sqrt(area/flat)*cell.w,row=cells.get(cell.name)??{name:cell.name,metres:cell.metres,area:0,over:0,widest:0,sum:0};
      row.area+=area/2;row.sum+=width*area/2;row.widest=Math.max(row.widest,width);if(width>cell.metres*leafRule.slack) row.over+=area/2;
      cells.set(cell.name,row);
    }
  });
  const list=[...cells.values()].map(({sum,...row})=>({...row,mean:sum/row.area})),area=list.reduce((n,c)=>n+c.area,0);
  return {cells:list,area,share:area?list.reduce((n,c)=>n+c.over,0)/area:0};
}

export async function readDetailBaseline(){
  try{return JSON.parse(await readFile(path.join(root,"tools","detail-baseline.json"),"utf8"));}
  catch(error){if(error.code==="ENOENT") return {};throw error;}
}

const pct=v=>(100*v).toFixed(v<.1?1:0)+"%";
const n=v=>Math.round(v).toLocaleString("en");

// {problems, warnings} as sentences.
export function detailProblems(id,report,baseline={}){
  const problems=[],warnings=[];
  const offenders=report.parts.filter(part=>part.smallTriangles>0).sort((a,b)=>b.smallTriangles-a.smallTriangles).slice(0,3)
    .map(part=>`${part.label} (${part.geometry}, ${part.colour}) × ${n(part.smallInstances)}, about ${part.size.toFixed(2)} m, ${n(part.trianglesEach)} triangles each = ${pct(part.smallTriangles/report.total)}`);
  const advice=`Parts under ${detailRule.small} m read as dots; draw them in a texture or decal, use a primitive with a few segments (${detailRule.dense} triangles or fewer), or drop the ones no camera view reaches. See docs/realism.md.`;
  const line=`${id}: ${pct(report.small.share)} of the close model's ${n(report.total)} triangles are in parts smaller than ${detailRule.small} m with more than ${detailRule.dense} triangles each: ${offenders.join("; ")}. ${advice}`;
  const limit=baseline[id]===undefined?detailRule.failShare:Math.max(detailRule.failShare,baseline[id]+.02);
  if(report.small.share>limit) problems.push(line+(baseline[id]===undefined?"":` It was ${pct(baseline[id])} when the rule began (tools/detail-baseline.json) and may not grow.`));
  else if(report.small.share>detailRule.warnShare) warnings.push(line);
  const leaves=report.leaves;
  if(leaves?.area>leafRule.area&&leaves.share>leafRule.warnShare){
    const worst=leaves.cells.filter(cell=>cell.over>0).sort((a,b)=>b.over-a.over).slice(0,3).map(cell=>`"${cell.name}" cards up to ${cell.widest.toFixed(1)} m wide, natural up to ${cell.metres} m`).join("; ");
    (leaves.share>leafRule.failShare?problems:warnings).push(`${id}: ${pct(leaves.share)} of the shared leaf cards (${n(leaves.area)} m²) are enlarged until their leaves are bigger than real ones: ${worst}. Use more, smaller cards, or HK_PROPS.grove, whose crowns are filled for you (docs/props.md).`);
  }
  if(report.bare.share>detailRule.bareShare&&report.bare.area>200) warnings.push(`${id}: ${pct(report.bare.share)} of the large surfaces (${n(report.bare.area)} m²) are one flat colour with no texture or vertex colour. Paint joints, tiles, window grids, grime and roughness into a canvas texture (makeHKFinishes) or vary vertex colours. See docs/realism.md.`);
  return {problems,warnings};
}

// The table `npm run inspect` and `npm run detail -- <id>` print.
export function table(report,rows=12){
  const lines=[`Where the close model's ${n(report.total)} triangles go:`,
    "  share  triangles  count  each   size m  colour    part"];
  for(const part of report.parts.slice(0,rows)) lines.push(
    `  ${pct(part.triangles/report.total).padStart(5)}  ${n(part.triangles).padStart(9)}  ${n(part.instances).padStart(5)}  ${n(part.trianglesEach).padStart(5)}  ${part.size.toFixed(2).padStart(6)}  ${part.colour.padEnd(8)}  ${part.label} (${part.geometry})${part.smallTriangles?"  ← small and dense":""}`);
  lines.push(`  Small dense parts (under ${detailRule.small} m, over ${detailRule.dense} triangles): ${pct(report.small.share)}. Large surfaces in bare flat colour: ${pct(report.bare.share)} of ${n(report.bare.area)} m². With the shared weathering: ${pct(report.aged.share)}.`);
  return lines.join("\n");
}

export async function detailReport(place){
  const ctx=await atlasContext();
  await ctx.HK_LOADER.load(place.id,"close");
  return analyse(ctx,ctx.buildHongKongLandmark(place.id));
}

async function main(){
  const ids=process.argv.slice(2);
  const places=(await loadRegistry()).filter(place=>!ids.length||ids.includes(place.id));
  const baseline=await readDetailBaseline();
  let failed=false;
  for(const place of places){
    const report=await detailReport(place);
    const {problems,warnings}=detailProblems(place.id,report,baseline);
    failed||=problems.length>0;
    if(ids.length) console.log(place.id+"\n"+table(report));
    else console.log(`${place.id.padEnd(22)} ${n(report.total).padStart(10)} triangles  small dense ${pct(report.small.share).padStart(5)}  bare ${pct(report.bare.share).padStart(4)}${problems.length?"  FAIL":warnings.length?"  warn":""}`);
    for(const line of [...problems.map(l=>"FAIL  "+l),...warnings.map(l=>"warn  "+l)]) if(ids.length) console.log(line);
  }
  if(failed) process.exitCode=1;
}

if(process.argv[1]===fileURLToPath(import.meta.url)) await main();
