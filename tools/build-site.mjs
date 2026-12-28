// Packs src/ into a deployable folder. The page loads one bundle of shared code; every
// landmark becomes one or two more files the loader fetches when that landmark is needed:
//
//   landmarks.<hash>.js               registry + shared scripts from index.html, in page order
//   landmarks/<id>.map.<hash>.js      src/landmarks/<id>/*.js        (the distant map model)
//   landmarks/<id>.close.<hash>.js    src/landmarks/<id>/close/*.js  (close exterior and viewer)
//   props/core.<hash>.js              src/shared/props/core.js        (any landmark with "props")
//   props/<kind>.map|close.<hash>.js  src/shared/props/<kind>.js, <kind>-*.js
//   ground/<name>.<hash>.js           src/districts/ground/*.js       (street surfaces named in districts/streets.js)
//   fonts/kai.<hash>.woff             src/fonts/kai.woff              (computers without a Kai typeface)
//   vendor/<name>.<hash>.js|css       src/vendor/
//   thumbs/<id>.png                   src/thumbs/<id>.png with a palette (tools/thumbs.mjs)
//   sw.js                             src/sw.js, which keeps all these between visits
//
// File names carry a content hash, so a changed landmark is fetched again and an unchanged
// one stays cached. The generators and textures are not altered; long lists of numbers in
// landmark scripts are written in a shorter form that reads back the same (tools/pack.mjs), and long functions
// also get a form that can give way to the next frame (tools/pauses.mjs).
//
//   npm run build            -> site/
//   node tools/build-site.mjs <output folder>
import {createHash} from "node:crypto";
import {cp, mkdir, readFile, readdir, rm, writeFile} from "node:fs/promises";
import path from "node:path";
import {transform} from "esbuild";
import {pack, unpacker} from "./pack.mjs";
import {addPauses} from "./pauses.mjs";
import {kaiFile, kaiUse} from "./fonts.mjs";
import {lighter} from "./thumbs.mjs";
import {loadRegistry, registryScript, root, source, tiers} from "./registry.mjs";

const output=path.resolve(process.argv[2]??path.join(root,"site"));
const stamp=text=>createHash("sha256").update(text).digest("hex").slice(0,10);
const minify=async(name,code)=>(await transform(code,{minify:true,legalComments:"none",sourcefile:name})).code.trimEnd();
const join=async names=>{
  const parts=[];
  for(const name of names) parts.push(await minify(name,pack(addPauses(await readFile(path.join(source,name),"utf8"),name).code)));
  return parts.join("\n;\n")+"\n";
};

// Runs every frame, or is the stopping itself.
const unpaused=/^(registry|app|steps|boc-map-lod)\.js$/;

const places=await loadRegistry();
const chunks=new Map(),bundled=new Map();
for(const place of places){
  const files={};
  for(const tier of tiers){
    if(!place.scripts[tier].length){files[tier]=[];continue;}
    const code=await join(place.scripts[tier]);
    const name=`landmarks/${place.id}.${tier}.${stamp(code)}.js`;
    chunks.set(name,code);
    files[tier]=[name];
  }
  bundled.set(place.id,files);
}

// Shared props: core once, then each kind's tiers, fetched only by landmarks that list the kind.
const propChunks={};
const coreCode=await join(["shared/props/core.js"]),coreName=`props/core.${stamp(coreCode)}.js`;
let propsUsed=false;
for(const [kind,files] of Object.entries(places.props)){
  propChunks[kind]={map:[coreName],close:[]};
  for(const tier of tiers){
    const own=files[tier].filter(name=>name!=="shared/props/core.js");
    if(!own.length) continue;
    const code=await join(own),name=`props/${kind}.${tier}.${stamp(code)}.js`;
    chunks.set(name,code);propChunks[kind][tier].push(name);propsUsed=true;
  }
}
if(propsUsed) chunks.set(coreName,coreCode);

// Street surfaces: each file named in districts/streets.js becomes a chunk, fetched when the view comes near.
const streetNames=new Map();
async function packStreets(code){
  for(const [,name] of code.matchAll(/"(districts\/ground\/[^"]+\.js)"/g)){
    if(streetNames.has(name)) continue;
    const own=await join([name]),chunk=`ground/${path.basename(name,".js")}.${stamp(own)}.js`;
    chunks.set(chunk,own);streetNames.set(name,chunk);
  }
  return code.replace(/"(districts\/ground\/[^"]+\.js)"/g,(_,name)=>JSON.stringify(streetNames.get(name)));
}

const kaiBytes=await readFile(path.join(source,kaiFile)),kaiName=`fonts/kai.${stamp(kaiBytes)}.woff`;
const kai={url:kaiName,ids:(await kaiUse(places)).ids};

let page=await readFile(path.join(source,"index.html"),"utf8");
const tag=/[ \t]*<script defer src="(?!vendor\/)([^"?]+)(?:\?[^"]*)?"><\/script>\n/g;
const scripts=[...page.matchAll(tag)].map(match=>match[1]);
if(!scripts.includes("registry.js")||!scripts.includes("loader.js")) throw new Error("src/index.html must load registry.js and loader.js");
// The unpacker comes first: landmark scripts call it as they load.
const parts=[await minify("pack",unpacker+";window.HK_PACKED=true;")];
for(const name of scripts){
  const code=name==="registry.js"?registryScript(places,place=>bundled.get(place.id),propChunks,kai):await readFile(path.join(source,name),"utf8");
  parts.push(await minify(name,name==="districts/streets.js"?await packStreets(code):unpaused.test(name)?code:addPauses(code,name).code));
}
// Once all is still, the files of this visit are kept for the next one.
parts.push(await minify("keep",`if("serviceWorker" in navigator)window.addEventListener("load",()=>setTimeout(async()=>{
  try{
    await navigator.serviceWorker.register("sw.js");const {active}=await navigator.serviceWorker.ready;
    active.postMessage(performance.getEntriesByType("resource").map(entry=>entry.name).filter(name=>name.startsWith(location.origin)));
  }catch{}
},8000));`));
const bundle=parts.join("\n;\n")+"\n";
const bundleName=`landmarks.${stamp(bundle)}.js`;

const css=(await transform(await readFile(path.join(source,"style.css"),"utf8"),{loader:"css",minify:true})).code;
const cssName=`style.${stamp(css)}.css`;

let first=true;
page=page.replace(tag,()=>{
  if(!first) return "";
  first=false;
  return `  <script defer src="${bundleName}"></script>\n`;
}).replace(/[ \t]*<!--[\s\S]*?-->\n/g,"");
const styleTag=/<link rel="stylesheet" href="style\.css[^"]*">/;
if(!styleTag.test(page)) throw new Error("Stylesheet link not found in src/index.html");
page=page.replace(styleTag,`<link rel="stylesheet" href="${cssName}">`);

const vendor=new Map();
for(const name of await readdir(path.join(source,"vendor"))){
  const bytes=await readFile(path.join(source,"vendor",name)),at=name.search(/\.(?:js|css)$/),to="vendor/"+(at<0?name:`${name.slice(0,at)}.${stamp(bytes)}${name.slice(at)}`);
  vendor.set(to,bytes);if(at>=0)page=page.replaceAll(`"vendor/${name}"`,`"${to}"`);
}
const thumbs=new Map();
for(const name of await readdir(path.join(source,"thumbs")))thumbs.set("thumbs/"+name,lighter(await readFile(path.join(source,"thumbs",name))));
const icon=await readFile(path.join(source,"icon.png"));
const hashed=[bundleName,cssName,kaiName,...chunks.keys(),...[...vendor.keys()].filter(name=>/\.(?:js|css)$/.test(name))];
const worker=(await readFile(path.join(source,"sw.js"),"utf8")).replace("new Set([])",()=>`new Set(${JSON.stringify(hashed)})`)
  .replace("STAMPS={}",()=>`STAMPS=${JSON.stringify(Object.fromEntries([...thumbs,["icon.png",icon]].map(([name,bytes])=>[name,stamp(bytes)])))}`);

await rm(output,{recursive:true,force:true});
await mkdir(path.join(output,"landmarks"),{recursive:true});
await mkdir(path.join(output,"props"),{recursive:true});
await mkdir(path.join(output,"fonts"),{recursive:true});
await mkdir(path.join(output,"ground"),{recursive:true});
await mkdir(path.join(output,"vendor"),{recursive:true});
await mkdir(path.join(output,"thumbs"),{recursive:true});
await Promise.all([
  writeFile(path.join(output,"index.html"),page),
  writeFile(path.join(output,bundleName),bundle),
  writeFile(path.join(output,cssName),css),
  ...[...chunks].map(([name,code])=>writeFile(path.join(output,name),code)),
  writeFile(path.join(output,kaiName),kaiBytes),
  cp(path.join(source,"fonts/OFL.txt"),path.join(output,"fonts/OFL.txt")),
  ...[...vendor,...thumbs].map(([name,bytes])=>writeFile(path.join(output,name),bytes)),
  writeFile(path.join(output,"icon.png"),icon),
  writeFile(path.join(output,"sw.js"),await minify("sw.js",worker)),
  cp(path.join(source,"og.jpg"),path.join(output,"og.jpg")),
]);
const kb=bytes=>(bytes/1024).toFixed(0)+" KB";
const total=tier=>[...chunks].filter(([name])=>name.startsWith("landmarks/")&&name.includes(`.${tier}.`)).reduce((sum,[,code])=>sum+code.length,0);
console.log(`${scripts.length} shared scripts -> ${bundleName} (${kb(bundle.length)}); ${places.length} landmarks -> chunks in landmarks/ (map ${kb(total("map"))}, close ${kb(total("close"))}); props ${kb([...chunks].filter(([name])=>name.startsWith("props/")).reduce((sum,[,code])=>sum+code.length,0))} in props/ in ${path.relative(process.cwd(),output)||"."}`);
