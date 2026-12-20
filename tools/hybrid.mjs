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
  assert(list.length,`Missing ## ${title}. Copy the table in studio/templates/landmark.md. See studio/HYBRID.md.`);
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
  assert(parts.some(p=>p.method!=="material"),"A finish alone cannot stand in for the signature detail.");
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
      const actual=await readFile(output,"utf8");
      assert(actual.replaceAll("\r\n","\n")===(await readFile(path.join(source,asset),"utf8")).replaceAll("\r\n","\n"),
        asset+" differs from the rebuild. Check version, seed and source before updating.");
      console.log("  Reproduced "+asset+" from "+recipe);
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
    catch(err){throw new Error(place.id+": "+err.message+" See studio/HYBRID.md.");}
  }
  return reviewed;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  try{
    const [id,...args]=process.argv.slice(2);
    const place=(await loadRegistry()).find(p=>p.id===id);
    assert(place&&(!args.length||args.length===1&&args[0]==="--rebuild"),"Usage: npm run hybrid -- <id> [--rebuild]");
    const result=await checkHybrid(place,{rebuild:args.includes("--rebuild")});
    if(!result)console.log(id+": unchanged legacy scripts, no reviewed method table. See studio/HYBRID.md before refining.");
    else{
      console.log(id+": "+result.methods.join(", "));
      for(const m of result.meshes)console.log("  "+m.tier+": "+m.factory+" × "+m.instances);
      if(!result.meshes.length)console.log("No Blender mesh declared. Manually review the method decision.");
    }
  }catch(err){console.error(err.message);process.exitCode=1;}
}
