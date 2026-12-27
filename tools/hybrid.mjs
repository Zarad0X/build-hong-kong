// Offline production check. Never import Blender or ship these notes in the atlas.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {mkdtemp,readFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import path from "node:path";
import {pathToFileURL} from "node:url";
import {spawnSync} from "node:child_process";
import {loadRegistry,root,source} from "./registry.mjs";
import {section,rows} from "./notes.mjs";
import {hasSheet,needsBlender} from "./plan.mjs";
import {atlasContext,definedBy} from "./sandbox.mjs";

const read=file=>readFile(path.join(root,file),"utf8");
const baseline=JSON.parse(await read("tools/hybrid-baseline.json"));
const title="專屬構件與工法";

// Only grandfather unchanged model scripts. Camera, credit and documentation
// changes leave this fingerprint alone. Use LF on Windows too.
export async function fingerprint(place){
  const hash=createHash("sha256");
  for(const file of [...place.scripts.map,...place.scripts.close].sort()){
    const js=await readFile(path.join(source,file),"utf8");
    hash.update(file).update("\0").update(js.replaceAll("\r\n","\n")).update("\0");
  }
  return hash.digest("hex");
}

const methods={
  sculpt:["blender"],
  measured:["blender","parametric"],
  graphic:["vector","blender"],
  surface:["material"]
};

export function plan(place,text,unchanged){
  const block=section(text,title);
  if(block===null&&unchanged)return null;
  const list=rows(block??"");
  // With a feature sheet the method is a column of it; only parts made in Blender are listed here as well.
  if(hasSheet(text)&&!list.length){
    const sculpted=needsBlender(text);
    assert(!sculpted.length,`Made in Blender according to 特徵表 but not in ## ${title}: ${sculpted.join("、")}. See studio/PLAYBOOK.md「Blender 構件」.`);
    return [];
  }
  assert(list.length,`Missing ## ${title}. Copy the table in studio/templates/landmark.md. See studio/PLAYBOOK.md「Blender 構件」.`);
  const parts=list.map((cells,index)=>{
    const [part,form,method,url,reason,recipe,asset,factory,view,result]=cells;
    const at=`${title} row ${index+1}`;
    assert(cells.length===10&&cells.every(c=>c&&!/待填|待核|^(?:todo|tbd|\.\.\.)$/i.test(c)),at+": fill all ten columns.");
    assert(Object.hasOwn(methods,form)&&methods[form].includes(method),at+": unknown or incompatible form/method. Sculpted features require Blender.");
    assert([part,reason,result].every(c=>c!=="-")&&/^https?:\/\/[^\s/]+\//.test(url),at+": give a feature, public reference URL, decision and comparison.");
    assert(place.views?.some(([key])=>key===view),at+": choose a view key from landmark.json.");
    if(method==="blender"){
      assert(/^studio\/tools\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.py$/.test(recipe),at+": give the Python recipe under studio/tools/.");
      assert(place.scripts.close.includes(asset),at+": name an existing close/ script relative to src/.");
      assert(/^[a-zA-Z_$][\w$]*$/.test(factory),at+": give the geometry factory name without window.");
    }else{
      assert(recipe==="-"&&factory==="-"&&[...place.scripts.map,...place.scripts.close].includes(asset),
        at+": cite the implementing script relative to src/ and mark recipe and factory with -.");
    }
    return {part,method,recipe,asset,factory};
  });
  assert(hasSheet(text)||parts.some(p=>p.method!=="material"),"A finish alone cannot stand in for the signature detail.");
  return parts;
}

// Check the actual returned geometry identity. A script present on disk or
// invoked only to discard the result does not establish a hybrid model.
export async function verifyGeometry(place,parts){
  const bindings=new Map();
  for(const p of parts.filter(p=>p.method==="blender")){
    const recipe=await read(p.recipe);
    assert(/\bbpy\b/.test(recipe),p.recipe+" must use Blender's Python API.");
    assert(!/["'](?:\/usr\/|\/Library\/|\/System\/|~\/|[A-Z]:\\)/.test(recipe),
      p.recipe+" reads a file from this machine. Load fonts with studio/tools/fonts.py so the rebuild matches everywhere.");
    assert((await definedBy(p.asset)).includes(p.factory),p.asset+" does not define window."+p.factory);
    if(bindings.has(p.factory))assert.equal(bindings.get(p.factory).asset,p.asset,"Conflicting geometry factories");
    bindings.set(p.factory,p);
  }
  if(!bindings.size)return [];
  const ctx=await atlasContext();
  await ctx.HK_LOADER.load(place.id,"map");
  for(const key of bindings.keys())assert.equal(ctx[key],undefined,key+" leaked into the distant model.");
  await ctx.HK_LOADER.load(place.id,"close");
  return traceMeshes(place.id,ctx,[...bindings.keys()]);
}

export function traceMeshes(id,ctx,keys){
  const captured=new Map(),reports=[];
  for(const key of keys){
    const original=ctx[key],produced=new Set();
    assert.equal(typeof original,"function",key+" is not a geometry factory.");
    ctx[key]=(...args)=>{
      const geo=original(...args);
      assert(geo?.isBufferGeometry&&geo.attributes.position?.count>=3,key+" must return a BufferGeometry.");
      produced.add(geo);
      return geo;
    };
    captured.set(key,produced);
  }
  for(const detail of ["mapExterior",undefined]){
    for(const produced of captured.values())produced.clear();
    const model=ctx.buildHongKongLandmark(id,detail);
    for(const [key,produced] of captured){
      let instances=0;
      model.traverseVisible(obj=>{
        if(!obj.isMesh||!produced.has(obj.geometry)||obj.material?.visible===false)return;
        instances+=obj.isInstancedMesh?obj.count:1;
      });
      const tier=detail??"viewer";
      assert(instances>0,key+" has no attached visible mesh in "+tier+". Use the returned geometry directly on Mesh or InstancedMesh.");
      reports.push({factory:key,tier,instances});
    }
  }
  for(const key of keys){
    const [map,viewer]=reports.filter(r=>r.factory===key);
    assert.equal(map.instances,viewer.instances,key+" has different instance counts on the close map and in the viewer.");
  }
  return reports;
}

// A rebuild in another Blender patch release (5.2.3 against 5.2.6, say) can number vertices
// and split faces differently and move a few points of a remeshed or decimated sculpture by
// millimetres, so the text differs although the shape does not. When the text differs, the two
// meshes are compared as shapes instead, independent of vertex order and triangulation:
//
//   vertex and triangle counts      within 2%
//   surface area                    within 1%
//   every vertex to the other surface, both ways:
//     95% of vertices within        1 mm
//     every vertex within           2 cm
//
// A moved, resized, added or removed feature breaks one of these; numbering does not.
export const tolerance={count:.02,area:.01,typical:.001,share:.95,worst:.02};

// Reads a write_mesh factory (studio/tools/export_mesh.py): positions, triangles and the scale
// that turns stored integers into metres. Anything else returns null and is compared as text.
export function parseMesh(text){
  const position=text.match(/Float32BufferAttribute\((\[[-\d,.eE+]*\]),3\)/);
  const index=text.match(/setIndex\((\[[\d,]*\])\)/);
  const scale=text.match(/\.scale\(([\d.eE+-]+),\1,\1\)/);
  if(!position||!index) return null;
  const unit=scale?Number(scale[1]):1;
  const p=JSON.parse(position[1]).map(v=>v*unit),i=JSON.parse(index[1]);
  if(p.length%3||i.length%3||i.some(v=>v>=p.length/3)) return null;
  return {position:p,index:i};
}

function area({position:p,index:i}){
  let sum=0;
  for(let t=0;t<i.length;t+=3){
    const [a,b,c]=[i[t],i[t+1],i[t+2]].map(v=>3*v);
    const ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];
    sum+=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)/2;
  }
  return sum;
}

// Distance from point (x,y,z) to triangle abc (Ericson, Real-Time Collision Detection 5.1.5).
function pointTriangle(x,y,z,p,a,b,c){
  const ax=p[a],ay=p[a+1],az=p[a+2];
  const abx=p[b]-ax,aby=p[b+1]-ay,abz=p[b+2]-az,acx=p[c]-ax,acy=p[c+1]-ay,acz=p[c+2]-az;
  const apx=x-ax,apy=y-ay,apz=z-az;
  const d1=abx*apx+aby*apy+abz*apz,d2=acx*apx+acy*apy+acz*apz;
  const at=(u,v)=>Math.hypot(ax+abx*u+acx*v-x,ay+aby*u+acy*v-y,az+abz*u+acz*v-z);
  if(d1<=0&&d2<=0) return at(0,0);
  const bpx=x-p[b],bpy=y-p[b+1],bpz=z-p[b+2];
  const d3=abx*bpx+aby*bpy+abz*bpz,d4=acx*bpx+acy*bpy+acz*bpz;
  if(d3>=0&&d4<=d3) return at(1,0);
  const vc=d1*d4-d3*d2;
  if(vc<=0&&d1>=0&&d3<=0) return at(d1/(d1-d3),0);
  const cpx=x-p[c],cpy=y-p[c+1],cpz=z-p[c+2];
  const d5=abx*cpx+aby*cpy+abz*cpz,d6=acx*cpx+acy*cpy+acz*cpz;
  if(d6>=0&&d5<=d6) return at(0,1);
  const vb=d5*d2-d1*d6;
  if(vb<=0&&d2>=0&&d6<=0) return at(0,d2/(d2-d6));
  const va=d3*d6-d5*d4;
  if(va<=0&&d4-d3>=0&&d5-d6>=0){const w=(d4-d3)/((d4-d3)+(d5-d6));return at(1-w,w);}
  const den=1/(va+vb+vc);
  return at(vb*den,vc*den);
}

// Distances from every vertex of `from` to the surface of `to`, capped just above `reach`.
function vertexToSurface(from,to,reach){
  const p=to.position,i=to.index,cell=Math.max(reach,1e-6),grid=new Map();
  for(let t=0;t<i.length;t+=3){
    const v=[3*i[t],3*i[t+1],3*i[t+2]];
    const lo=[0,1,2].map(k=>Math.floor(Math.min(...v.map(o=>p[o+k]))/cell));
    const hi=[0,1,2].map(k=>Math.floor(Math.max(...v.map(o=>p[o+k]))/cell));
    for(let gx=lo[0];gx<=hi[0];gx++)for(let gy=lo[1];gy<=hi[1];gy++)for(let gz=lo[2];gz<=hi[2];gz++){
      const k=`${gx},${gy},${gz}`;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(t);
    }
  }
  const q=from.position,out=[];
  for(let v=0;v<q.length;v+=3){
    const [x,y,z]=[q[v],q[v+1],q[v+2]];
    const [cx,cy,cz]=[x,y,z].map(c=>Math.floor(c/cell));
    let best=Infinity;
    for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(let dz=-1;dz<=1;dz++)
      for(const t of grid.get(`${cx+dx},${cy+dy},${cz+dz}`)??[]) best=Math.min(best,pointTriangle(x,y,z,p,3*i[t],3*i[t+1],3*i[t+2]));
    out.push(Math.min(best,reach*2));
  }
  return out;
}

// Problems (sentences) when two meshes are not the same shape within `tolerance`; [] when they are.
export function compareMeshes(rebuilt,committed,limits=tolerance){
  const problems=[],mm=v=>(v*1000).toFixed(1)+" mm",pct=v=>(v*100).toFixed(1)+"%";
  const nv=[rebuilt,committed].map(m=>m.position.length/3),nt=[rebuilt,committed].map(m=>m.index.length/3);
  const off=(a,b)=>Math.abs(a-b)/Math.max(a,b,1);
  if(off(...nv)>limits.count) problems.push(`vertex count ${nv[0]} against ${nv[1]}`);
  if(off(...nt)>limits.count) problems.push(`triangle count ${nt[0]} against ${nt[1]}`);
  const areas=[area(rebuilt),area(committed)];
  if(off(...areas)>limits.area) problems.push(`surface area differs by ${pct(off(...areas))}`);
  if(problems.length) return problems;
  for(const [from,to,label] of [[rebuilt,committed,"rebuilt"],[committed,rebuilt,"committed"]]){
    const d=vertexToSurface(from,to,limits.worst).sort((a,b)=>a-b);
    const typical=d[Math.min(d.length-1,Math.floor(d.length*limits.share))],worst=d.at(-1);
    if(typical>limits.typical) problems.push(`${pct(limits.share)} of ${label} vertices lie within ${mm(typical)} of the other surface (limit ${mm(limits.typical)})`);
    if(worst>limits.worst) problems.push(`a ${label} vertex lies ${worst>=limits.worst*2?"more than "+mm(limits.worst*2):mm(worst)} from the other surface (limit ${mm(limits.worst)})`);
  }
  return problems;
}

function blenderVersion(exe){
  const result=spawnSync(exe,["-b","--factory-startup","--version"],{encoding:"utf8",timeout:60000});
  return result.stdout?.match(/Blender\s+([\d.]+(?: LTS)?)/)?.[1]?.trim()??"unknown version";
}

// Only invoked by explicit local --rebuild, never by CI on contributors' scripts.
async function reproduce(parts){
  const exe=process.env.BLENDER_BIN||"blender";
  const dir=await mkdtemp(path.join(tmpdir(),"hk-rebuild-"));
  try{
    for(const {recipe,asset} of parts){
      const output=path.join(dir,path.basename(asset));
      const result=spawnSync(exe,["-b","--factory-startup","--python-exit-code","1","-P",recipe,"--",output],
        {cwd:root,encoding:"utf8",timeout:180000});
      if(result.error)throw new Error(result.error.message+" (set BLENDER_BIN to your Blender executable)");
      assert.equal(result.status,0,result.stderr+result.stdout);
      const actual=(await readFile(output,"utf8")).replaceAll("\r\n","\n");
      const expected=(await readFile(path.join(source,asset),"utf8")).replaceAll("\r\n","\n");
      if(actual===expected){console.log("  Reproduced "+asset+" from "+recipe);continue;}
      const [rebuilt,committed]=[parseMesh(actual),parseMesh(expected)];
      assert(rebuilt&&committed,asset+" differs from the rebuild. Check version, seed and source before updating.");
      const problems=compareMeshes(rebuilt,committed);
      assert(!problems.length,asset+" is not the shape "+recipe+" builds in Blender "+blenderVersion(exe)+": "+problems.join("; ")+
        ". Check version, seed and source before updating.");
      console.log("  Reproduced "+asset+" from "+recipe+" within tolerance in Blender "+blenderVersion(exe)+
        " (the text differs: vertex order, triangulation or small vertex shifts).");
    }
  }finally{await rm(dir,{force:true,recursive:true});}
}

export async function checkHybrid(place,{rebuild=false}={}){
  const file=`studio/landmarks/${place.id}.md`;
  const text=await read(file).catch(err=>{if(err.code==="ENOENT")return "";throw err;});
  const unchanged=Object.hasOwn(baseline,place.id)&&baseline[place.id]===await fingerprint(place);
  const parts=plan(place,text,unchanged);
  if(rebuild){
    const recipes=parts?.filter(p=>p.method==="blender")??[];
    assert(recipes.length,"No documented Blender mesh to rebuild for "+place.id);
    await reproduce(recipes);
  }
  return parts&&{methods:parts.map(p=>p.method),meshes:await verifyGeometry(place,parts)};
}

export async function checkAll(places){
  let reviewed=0;
  for(const place of places){
    try{if(await checkHybrid(place))reviewed++;}
    catch(err){throw new Error(place.id+": "+err.message+" See studio/PLAYBOOK.md「Blender 構件」.");}
  }
  return reviewed;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  try{
    const [id,...args]=process.argv.slice(2);
    const place=(await loadRegistry()).find(p=>p.id===id);
    assert(place&&(!args.length||args.length===1&&args[0]==="--rebuild"),"Usage: npm run hybrid -- <id> [--rebuild]");
    const result=await checkHybrid(place,{rebuild:args.includes("--rebuild")});
    if(!result)console.log(id+": unchanged legacy scripts, no reviewed method table. See studio/PLAYBOOK.md「Blender 構件」 before refining.");
    else{
      console.log(id+": "+result.methods.join(", "));
      for(const m of result.meshes)console.log("  "+m.tier+": "+m.factory+" × "+m.instances);
      if(!result.meshes.length)console.log("No Blender mesh declared. Manually review the method decision.");
    }
  }catch(err){console.error(err.message);process.exitCode=1;}
}
