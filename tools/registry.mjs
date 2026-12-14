// Reads src/landmarks.js and checks each entry against what the atlas needs.
// Used by `npm run inspect`, `npm run new` and the test suite. No browser involved.
import {access, readFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import path from "node:path";
import vm from "node:vm";

export const root=fileURLToPath(new URL("../",import.meta.url));
export const source=path.join(root,"src");
export const slug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const read=name=>readFile(path.join(source,name),"utf8");
const exists=file=>access(file).then(()=>true,()=>false);
const text=value=>typeof value==="string"&&value.trim().length>0;
const number=value=>typeof value==="number"&&Number.isFinite(value);

export async function loadRegistry(){
  const sandbox={window:{}};
  vm.runInNewContext(await read("landmarks.js"),sandbox,{filename:"src/landmarks.js"});
  const places=sandbox.window.HK_LANDMARKS;
  if(!Array.isArray(places)) throw new Error("src/landmarks.js must set window.HK_LANDMARKS to an array.");
  return places;
}

// Returns {errors, warnings} as lists of sentences. `only` limits the per-landmark checks to one id.
export async function lintRegistry(only){
  const errors=[],warnings=[];
  const places=await loadRegistry();
  const [models,page]=await Promise.all([read("models.js"),read("index.html")]);
  const seen=new Set();
  for(const place of places){
    const id=place?.id;
    const fail=message=>errors.push(`${id??"(no id)"}: ${message}`);
    const warn=message=>warnings.push(`${id??"(no id)"}: ${message}`);
    if(!text(id)||!slug.test(id)){fail("id must be lowercase letters, digits and hyphens.");continue;}
    if(seen.has(id)) fail("id is used twice.");
    seen.add(id);
    if(only&&only!==id) continue;
    for(const field of ["name","english","district","shape","credit"]) if(!text(place[field])) fail(`"${field}" is missing.`);
    if(!number(place.year)) fail(`"year" must be a number.`);
    const [lng,lat]=Array.isArray(place.coordinates)?place.coordinates:[];
    if(!number(lng)||!number(lat)) fail(`"coordinates" must be [longitude, latitude].`);
    else if(lng<113.8||lng>114.45||lat<22.14||lat>22.58) fail(`coordinates [${lng}, ${lat}] are outside Hong Kong. Longitude comes first.`);
    for(const field of ["heading","azimuth","pinBearing"]) if(!number(place[field])) fail(`"${field}" must be a number.`);
    for(const field of ["height","breadth"]) if(!number(place[field])||place[field]<=0) fail(`"${field}" must be a positive number of metres.`);
    if(!number(place.focusZoom)||place.focusZoom<10.6||place.focusZoom>20.5) fail(`"focusZoom" must be a map zoom between 10.6 and 20.5.`);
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
    if(!new RegExp(`(?:[{,\\s])"?${id}"?\\s*:\\s*window\\.`).test(models)) fail("no builder registered in src/models.js.");
    if(!await exists(path.join(source,"thumbs",`${id}.png`))) fail(`src/thumbs/${id}.png is missing. Run: npm run thumb -- ${id}`);
  }
  if(only&&!seen.has(only)) errors.push(`${only}: not found in src/landmarks.js.`);
  const scripts=[...page.matchAll(/<script defer src="([^"?]+)/g)].map(match=>match[1]);
  for(const script of scripts) if(!await exists(path.join(source,script))) errors.push(`index.html loads ${script}, which does not exist.`);
  if(scripts.indexOf("models.js")<0) errors.push("index.html does not load models.js.");
  return {errors,warnings,places};
}
