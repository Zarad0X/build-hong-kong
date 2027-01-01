// Reads the landmark register and checks each entry against what the atlas needs.
// Used by `npm run inspect`, `npm run new`, the dev server, the build and the tests. No browser involved.
//
// Each landmark is one folder, src/landmarks/<id>/:
//   landmark.json   the register entry (name, position, views, sources, builder, ...)
//   sources.json, sources.md, about.md   older notes on sources, never loaded by the page; new landmarks keep
//                   these in landmark.json and studio/landmarks/<id>.md
//   *.js            scripts the distant map model needs; loaded when the landmark comes into view
//   close/*.js      scripts only the close exterior and the viewer need; loaded on demand
// Nothing outside that folder needs editing to add a landmark. The page receives the
// register as a generated script, registry.js, which lists every entry and its scripts.
//
// Shared street props (trees, buses; docs/props.md) are loaded the same way: a landmark lists
// the kinds it uses in landmark.json, "props": ["tree"], and the loader fetches
// src/shared/props/core.js and <kind>.js with its map scripts, and <kind>-*.js with its close
// scripts. Nothing from props/ is in the page's shared bundle.
import {access, readFile, readdir} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import path from "node:path";
import vm from "node:vm";

export const root=fileURLToPath(new URL("../",import.meta.url));
export const source=path.join(root,"src");
export const landmarksDir=path.join(source,"landmarks");
export const propsDir=path.join(source,"shared","props");
export const slug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const tiers=["map","close"];
// Names the atlas already uses for something else: district ids, model details, the default view.
export const reserved=["tst","central","map","close","district","mapExterior","orbit"];
const exists=file=>access(file).then(()=>true,()=>false);
const text=value=>typeof value==="string"&&value.trim().length>0;
const number=value=>typeof value==="number"&&Number.isFinite(value);
const scriptName=/^[a-z0-9][a-z0-9.-]*\.js$/;

async function listScripts(folder){
  const names=await readdir(folder).catch(()=>[]);
  return names.filter(name=>name.endsWith(".js")).sort();
}

// The prop kinds and their scripts, as paths relative to src/: {kind: {map: [...], close: [...]}}.
// core.js comes first in every kind's map list; the loader fetches it once.
export async function loadProps(){
  const names=(await readdir(propsDir).catch(()=>[])).filter(name=>name.endsWith(".js")).sort();
  const kinds={};
  for(const name of names){
    const kind=/^([a-z]+)\.js$/.exec(name)?.[1];
    if(!kind||kind==="core") continue;
    kinds[kind]={map:["shared/props/core.js",`shared/props/${name}`],
      close:names.filter(other=>other.startsWith(kind+"-")).map(other=>`shared/props/${other}`)};
  }
  return kinds;
}

// Every entry, sorted by `order` (then id), each with `scripts: {map: [...], close: [...]}`
// as paths relative to src/. A folder without landmark.json is reported, not skipped.
export async function loadRegistry(){
  const folders=(await readdir(landmarksDir,{withFileTypes:true})).filter(entry=>entry.isDirectory()).map(entry=>entry.name).sort();
  const places=[],incomplete=[];
  for(const folder of folders){
    const file=path.join(landmarksDir,folder,"landmark.json");
    let place;
    try{place=JSON.parse(await readFile(file,"utf8"));}
    catch(error){
      // A folder left behind by a branch switch or a half-finished `npm run new` must not take the
      // dev atlas down: it is left out here, and lintRegistry (npm test) reports it.
      if(error.code==="ENOENT"){incomplete.push(folder);continue;}
      throw new Error(`src/landmarks/${folder}/landmark.json is not valid JSON: ${error.message}`);
    }
    if(!place||typeof place!=="object"||Array.isArray(place)) throw new Error(`src/landmarks/${folder}/landmark.json must hold one object.`);
    const scripts={
      map:(await listScripts(path.join(landmarksDir,folder))).map(name=>`landmarks/${folder}/${name}`),
      close:(await listScripts(path.join(landmarksDir,folder,"close"))).map(name=>`landmarks/${folder}/close/${name}`),
    };
    places.push({...place,scripts});
    Object.defineProperty(places.at(-1),"folder",{value:folder,enumerable:false});
  }
  Object.defineProperty(places,"incomplete",{value:incomplete,enumerable:false});
  Object.defineProperty(places,"props",{value:await loadProps(),enumerable:false});
  places.sort((a,b)=>(number(a.order)?a.order:Infinity)-(number(b.order)?b.order:Infinity)||String(a.id).localeCompare(String(b.id)));
  return places;
}

// The script the page loads as registry.js. `rewrite` lets the build swap each
// landmark's script list for its bundled chunks; `props` does the same for the prop kinds.
export function registryScript(places,rewrite=place=>place.scripts,props=places.props??{},kai=null){
  const entries=places.map(place=>({...place,scripts:rewrite(place)}));
  return `// Generated from src/landmarks/*/landmark.json. Do not edit; it is not a file in the repository.\n`+
    `window.HK_LANDMARKS=${JSON.stringify(entries)};\nwindow.HK_PROP_SCRIPTS=${JSON.stringify(props)};\n`+
    (kai?`window.HK_KAI=${JSON.stringify(kai)};\n`:"");
}

async function devRegistry(){
  const {kaiFile,kaiUse}=await import("./fonts.mjs"),places=await loadRegistry();
  return registryScript(places,undefined,undefined,{url:kaiFile,ids:(await kaiUse(places)).ids});
}
// Extra routes for the local server: registry.js is assembled on each request,
// so a new or edited landmark folder shows up on reload.
export const atlasRoutes={
  "/registry.js":async()=>({type:"text/javascript; charset=utf-8",body:await devRegistry()}),
};

const point=value=>Array.isArray(value)&&value.length>=5&&value.length<=6&&value.every(number);

// Problems with a `viewerLight` setting, from landmark.json or a district spec (docs/architecture.md「單體檢視的光影」).
export function viewerLightProblems(light){
  const problems=[],known=["study","shadowViews","noShadowViews","bias","reach","near","far","follow","keyPosition","lightScale","exposure"];
  const perView=value=>number(value)||(value&&typeof value==="object"&&!Array.isArray(value)&&Object.values(value).every(number));
  const triple=value=>Array.isArray(value)&&value.length===3&&value.every(number);
  if(!light||typeof light!=="object"||Array.isArray(light)) return [`"viewerLight" must be an object. See docs/architecture.md「單體檢視的光影」.`];
  for(const key of Object.keys(light)) if(!known.includes(key)) problems.push(`"viewerLight" has an unknown setting "${key}". Known: ${known.join(", ")}.`);
  if(light.study!==undefined&&typeof light.study!=="boolean") problems.push(`"viewerLight.study" must be true or false.`);
  if(light.shadowViews&&light.noShadowViews) problems.push(`"viewerLight" takes shadowViews or noShadowViews, not both.`);
  if(light.study&&(light.shadowViews||light.noShadowViews)) problems.push(`"viewerLight.study" decides shadows by itself; drop shadowViews and noShadowViews, or drop study.`);
  if(light.keyPosition&&!light.study) problems.push(`"viewerLight.keyPosition" only applies with study: true.`);
  for(const key of ["shadowViews","noShadowViews"]) if(light[key]!==undefined&&!(Array.isArray(light[key])&&light[key].every(text))) problems.push(`"viewerLight.${key}" must be a list of view ids.`);
  for(const key of ["bias","exposure"]) if(light[key]!==undefined&&!number(light[key])) problems.push(`"viewerLight.${key}" must be a number.`);
  for(const key of ["reach","near","far"]) if(light[key]!==undefined&&!perView(light[key])) problems.push(`"viewerLight.${key}" must be a number, or an object of view id to number with "*" as the default.`);
  if(light.follow!==undefined&&!["xz","xyz"].includes(light.follow)) problems.push(`"viewerLight.follow" must be "xz" or "xyz".`);
  for(const key of ["keyPosition","lightScale"]) if(light[key]!==undefined&&!triple(light[key])) problems.push(`"viewerLight.${key}" must be three numbers.`);
  return problems;
}

// The street areas of src/districts/streets.js.
export async function streetAreas(){const c=vm.createContext({});c.window=c;vm.runInContext(await readFile(path.join(source,"districts","streets.js"),"utf8"),c);return c.HK_STREETS;}

// Problems with "streets", the area whose ground the viewer lays round a landmark (src/districts/ground/piece.js).
export function streetProblems(place,areas){
  const area=areas.find(one=>one.id===place.streets);
  if(!area) return [`"streets" must name a street area of src/districts/streets.js (${areas.map(one=>one.id).join(", ")}).`];
  const [lng,lat]=area.coordinates,[x0,z0,x1,z1]=area.box,x=(place.coordinates?.[0]-lng)*111195*Math.cos(lat*Math.PI/180),z=(lat-place.coordinates?.[1])*111195;
  // Turned any way, it reaches half its breadth from its middle.
  const room=Math.min(x-x0,z-z0,x1-x,z1-z)-place.breadth/2;
  return room>=0?[]:[`"streets": it reaches ${Number.isFinite(room)?Math.ceil(-room)+" m ":""}past the edge of "${area.id}", where that area has no ground. Name an area whose box holds all of it, or lay its own ground.`];
}

// Problems with "beside", the landmarks the viewer sets beside this one because they are joined to it. That they really
// touch is measured on the models (tools/site.mjs); here only that they can, each reaching half its breadth, corners and all.
export function besideProblems(place,places){
  const {beside,coordinates:[lng,lat]}=place;
  if(!Array.isArray(beside)||!beside.length||new Set(beside).size<beside.length) return [`"beside" must be a list of landmark ids, each once, for example ["city-hall"].`];
  return beside.flatMap(id=>{
    const other=places.find(one=>one.id===id);
    if(!other||id===place.id) return [`"beside" names "${id}", which is not another landmark.`];
    const apart=Math.hypot((other.coordinates[0]-lng)*111195*Math.cos(lat*Math.PI/180),(other.coordinates[1]-lat)*111195)-(place.breadth+other.breadth)*Math.SQRT1_2;
    return apart>5?[`"beside" names "${id}", which stands at least ${Math.ceil(apart)} m away. It is for buildings that are joined.`]:[];
  });
}

// Problems with a landmark's "props" list, given the text of its scripts and the known kinds. A kind
// the scripts call but the list leaves out would never be fetched, and fail only on the page.
export function propProblems(props,code,kinds){
  if(props!==undefined&&!(Array.isArray(props)&&props.every(text))) return [`"props" must be a list of prop kinds, for example ["tree"].`];
  const problems=[];
  for(const kind of props??[]) if(!kinds.includes(kind)) problems.push(`"props" names "${kind}", which is not a prop kind. Known: ${kinds.join(", ")}. See docs/props.md.`);
  const called=new Set([...code.matchAll(/HK_PROPS\s*\.\s*([a-z]+)\s*\(/g)].map(match=>match[1]).filter(kind=>kinds.includes(kind)));
  const missing=[...called].filter(kind=>!(props??[]).includes(kind));
  if(missing.length) problems.push(`its scripts call HK_PROPS.${missing.join(", HK_PROPS.")} but "props" in landmark.json does not list ${missing.map(kind=>`"${kind}"`).join(", ")}. Add it so the loader fetches the prop.`);
  return problems;
}

// Returns {errors, warnings} as lists of sentences. `only` limits the per-landmark checks to one id.
export async function lintRegistry(only){
  const errors=[],warnings=[];
  const places=await loadRegistry(),areas=await streetAreas();
  const ids=new Set(places.map(place=>place.id));
  for(const folder of places.incomplete) errors.push(`src/landmarks/${folder}/ has no landmark.json. Run npm run new, or delete the folder.`);
  const seen=new Set();
  for(const place of places){
    const id=place?.id;
    const where=`src/landmarks/${place.folder}/landmark.json`;
    const fail=message=>errors.push(`${id??place.folder}: ${message}`);
    const warn=message=>warnings.push(`${id??place.folder}: ${message}`);
    if(!text(id)||!slug.test(id)){fail(`"id" in ${where} must be lowercase letters, digits and hyphens.`);continue;}
    if(reserved.includes(id)) fail(`"${id}" is reserved (${reserved.join(", ")}): districts, model details and the default view use these names. Pick another id.`);
    if(id!==place.folder) fail(`"id" is "${id}" but the folder is src/landmarks/${place.folder}/. They must match.`);
    if(seen.has(id)) fail("id is used twice.");
    seen.add(id);
    if(only&&only!==id) continue;
    for(const field of ["name","english","district","shape","credit"]) if(!text(place[field])) fail(`"${field}" is missing.`);
    if(place.year!==null&&!number(place.year)) fail(`"year" must be a number, or null when no source gives it.`);
    if(!number(place.order)) fail(`"order" must be a number. It sets the place in the catalogue; npm run new picks the next free one.`);
    const [lng,lat]=Array.isArray(place.coordinates)?place.coordinates:[];
    if(!number(lng)||!number(lat)) fail(`"coordinates" must be [longitude, latitude].`);
    else if(lng<113.8||lng>114.45||lat<22.14||lat>22.58) fail(`coordinates [${lng}, ${lat}] are outside Hong Kong. Longitude comes first.`);
    for(const field of ["heading","azimuth","pinBearing"]) if(!number(place[field])) fail(`"${field}" must be a number.`);
    for(const field of ["height","breadth"]) if(!number(place[field])||place[field]<=0) fail(`"${field}" must be a positive number of metres.`);
    if(!number(place.focusZoom)||place.focusZoom<10.6||place.focusZoom>20.5) fail(`"focusZoom" must be a map zoom between 10.6 and 20.5.`);
    const metres=(value,count)=>Array.isArray(value)&&value.length===count&&value.every(number);
    if(place.focusFrom!==undefined&&!(metres(place.focusFrom?.eye,3)&&place.focusFrom.eye[2]>=5&&metres(place.focusFrom?.look,2)))
      fail(`"focusFrom" must be {"eye": [x, z, height above the street, at least 5], "look": [x, z]} in the landmark's own metres.`);
    if(!Array.isArray(place.sources)||!place.sources.length) warn("no sources listed. Add links to what the model was built from.");
    else for(const entry of place.sources)
      if(!Array.isArray(entry)||!text(entry[0])||!/^https?:\/\//.test(entry[1]??"")) fail(`each source must be ["label", "https://…"].`);
    if(place.views!==undefined&&!(Array.isArray(place.views)&&place.views.every(view=>Array.isArray(view)&&text(view[0])&&text(view[1]))))
      fail(`"views" must be a list of ["id", "label"] pairs.`);
    if(place.builtBy!==undefined&&!text(place.builtBy)) warn(`"builtBy" is empty. Put the name or handle to credit in the viewer.`);
    if(place.district==="待填"||/^待填/.test(place.shape??"")||/^待填/.test(place.credit??"")) warn("district, shape or credit still holds the 待填 placeholder.");
    if(place.closeUp!==undefined&&!(Array.isArray(place.closeUp)&&place.closeUp.length===3&&place.closeUp.every(number)&&place.closeUp[1]<place.closeUp[2]))
      fail(`"closeUp" must be [span in metres, mid pixels, close pixels], for example [50, 30, 78].`);
    if(place.scenery!==undefined&&!(Array.isArray(place.scenery)&&place.scenery.every(text))) fail(`"scenery" must be a list of group names.`);
    for(const flag of ["shadows","occlusion"]) if(place[flag]!==undefined&&typeof place[flag]!=="boolean") fail(`"${flag}" must be true or false.`);
    if(place.mapShot!==undefined&&!point(place.mapShot)) fail(`"mapShot" must be [x, z, bearing, pitch, zoom] with an optional minimum zoom.`);
    if(place.mapShotViews!==undefined&&!(place.mapShotViews&&typeof place.mapShotViews==="object"&&Object.values(place.mapShotViews).every(point)))
      fail(`"mapShotViews" must map a view id to [x, z, bearing, pitch, zoom].`);
    // Viewer and map settings that used to be special cases in app.js.
    const triple=value=>Array.isArray(value)&&value.length===3&&value.every(number);
    if(place.viewerLight!==undefined) for(const problem of viewerLightProblems(place.viewerLight)) fail(problem);
    if(place.viewAngles!==undefined){
      const views=new Set(["orbit",...(place.views??[]).map(view=>view[0])]),known=["theta","phi","distance","fieldOfView","spanByHeight","target"];
      if(!place.viewAngles||typeof place.viewAngles!=="object") fail(`"viewAngles" must map a view id to camera settings.`);
      else for(const [view,angle] of Object.entries(place.viewAngles)){
        if(!views.has(view)) fail(`"viewAngles" names "${view}", which is not in "views".`);
        if(!angle||typeof angle!=="object"||Array.isArray(angle)){fail(`"viewAngles.${view}" must be an object of camera settings.`);continue;}
        for(const [key,value] of Object.entries(angle))
          if(!known.includes(key)||(key==="target"?!triple(value):!number(value))) fail(`"viewAngles.${view}.${key}" is not a known setting (${known.join(", ")}; target is three numbers).`);
      }
    }
    if(place.streets!==undefined) for(const problem of streetProblems(place,areas)) fail(problem);
    if(place.beside!==undefined) for(const problem of besideProblems(place,places)) fail(problem);
    if(place.mapDatum!==undefined&&!number(place.mapDatum)) fail(`"mapDatum" must be a number of metres.`);
    if(place.viewerNote!==undefined&&!text(place.viewerNote)) fail(`"viewerNote" must be text.`);
    if(place.separationControl!==undefined&&typeof place.separationControl!=="boolean") fail(`"separationControl" must be true or false.`);
    if(place.uses!==undefined){
      if(!(Array.isArray(place.uses)&&place.uses.every(text))) fail(`"uses" must be a list of landmark ids whose scripts this one calls.`);
      else for(const other of place.uses) if(!ids.has(other)||other===id) fail(`"uses" names "${other}", which is not another landmark.`);
    }
    // Shared props: every kind named must exist, and every kind a script calls must be named.
    const code=[];
    for(const script of [...place.scripts.map,...place.scripts.close]) code.push(await readFile(path.join(source,script),"utf8"));
    for(const problem of propProblems(place.props,code.join("\n"),Object.keys(places.props))) fail(problem);
    // The builder must be defined by one of this landmark's own map-tier scripts.
    if(!text(place.builder)||!/^[A-Za-z_$][\w$]*$/.test(place.builder)) fail(`"builder" must name the function that builds the model, for example "buildBlueHouse".`);
    else{
      const definition=new RegExp(`window\\.${place.builder.replace(/\$/g,"\\$")}\\s*=`);
      let found=false;
      for(const script of place.scripts.map) if(definition.test(await readFile(path.join(source,script),"utf8"))){found=true;break;}
      if(!found) fail(`no script in src/landmarks/${id}/ defines window.${place.builder}. The builder must live in the folder itself, not in close/.`);
    }
    if(!place.scripts.map.length) fail(`src/landmarks/${id}/ has no scripts.`);
    for(const script of [...place.scripts.map,...place.scripts.close]){
      const name=path.basename(script);
      if(!scriptName.test(name)) fail(`${script}: use lowercase letters, digits, dots and hyphens in script names.`);
    }
    for(const entry of await readdir(path.join(landmarksDir,place.folder),{withFileTypes:true})){
      if(entry.name==="landmark.json"||entry.name==="sources.json"||entry.name.endsWith(".js")||entry.name.endsWith(".md")||entry.name.startsWith(".")) continue;
      if(entry.isDirectory()&&entry.name==="close"){
        for(const inner of await readdir(path.join(landmarksDir,place.folder,"close"),{withFileTypes:true}))
          if(!inner.name.startsWith(".")&&!(inner.isFile()&&inner.name.endsWith(".js")))
            fail(`src/landmarks/${id}/close/${inner.name}: close/ holds scripts only; anything else is left out of the page and the build.`);
        continue;
      }
      fail(`src/landmarks/${id}/${entry.name}: a landmark folder holds landmark.json, sources.json, scripts, close/ and notes (sources.md, about.md) only. Screenshots and references stay out of the repository.`);
    }
    if(!await exists(path.join(source,"thumbs",`${id}.png`))) fail(`src/thumbs/${id}.png is missing. Run: npm run thumb -- ${id}`);
  }
  if(only&&!seen.has(only)) errors.push(`${only}: there is no src/landmarks/${only}/landmark.json.`);
  return {errors,warnings,places};
}
