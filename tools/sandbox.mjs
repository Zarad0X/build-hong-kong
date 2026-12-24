// Runs the atlas scripts in a Node vm, without a browser: Three.js, the generated register,
// the shared scripts from index.html and the real loader.js. Script tags the loader adds are
// read from src/ and run in the same context, so tests see exactly what a page would load.
// Canvas drawing is stubbed: geometry is real, textures are blank.
import {readFile} from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import {loadRegistry, registryScript, source} from "./registry.mjs";

class Path2D{moveTo(){}lineTo(){}closePath(){}arc(){}arcTo(){}rect(){}bezierCurveTo(){}quadraticCurveTo(){}ellipse(){}addPath(){}}
function imageData(x,y,w,h){
  if(typeof x==="object"){w=x.width;h=x.height;}else if(w===undefined){w=x;h=y;}
  return {width:w,height:h,data:new Uint8ClampedArray(Math.max(1,(w|0)*(h|0))*4)};
}
function canvas(){
  const element={width:0,height:0,style:{},toDataURL:()=>"",getContext(){return context;}};
  const context=new Proxy({canvas:element},{
    get:(target,key)=>key==="canvas"?element:key==="measureText"?()=>({width:10,actualBoundingBoxAscent:8,actualBoundingBoxDescent:2})
      :["createLinearGradient","createRadialGradient","createConicGradient","createPattern"].includes(key)?()=>({addColorStop(){}})
      :key==="getImageData"||key==="createImageData"?imageData:()=>{},
    set:()=>true,
  });
  return element;
}

const cache=new Map();
const read=file=>{if(!cache.has(file))cache.set(file,readFile(path.join(source,file),"utf8"));return cache.get(file);};

export async function coreScripts(){
  const page=await read("index.html");
  return [...page.matchAll(/<script defer src="([^"?]+)/g)].map(match=>match[1]).filter(name=>!name.startsWith("vendor/")&&name!=="app.js");
}

// A fresh context with only the shared scripts loaded. Landmarks are loaded through
// ctx.HK_LOADER.load(id, tier), as on the page.
export async function atlasContext(){
  const places=await loadRegistry();
  const ctx=vm.createContext({console:{warn(){},log(){},info(){},error:console.error},performance,setTimeout,clearTimeout,queueMicrotask,atob,btoa,Path2D});
  ctx.window=ctx;ctx.self=ctx;
  let queue=Promise.resolve();
  ctx.document={
    createElement:tag=>tag==="script"?{tagName:"SCRIPT",remove(){}}:canvas(),
    // Scripts run in the order they were added, as a page does with async=false: a prop kind
    // needs core.js to have run first.
    head:{append(tag){
      const code=read(tag.src);
      queue=queue.then(()=>code).then(code=>{
        try{vm.runInContext(code,ctx,{filename:tag.src});}
        catch(error){console.error(error);tag.onerror?.();return;}
        tag.onload?.();
      },()=>tag.onerror?.());
    }},
  };
  vm.runInContext(await read("vendor/three.min.js"),ctx,{filename:"vendor/three.min.js"});
  for(const name of await coreScripts()){
    const code=name==="registry.js"?registryScript(places):await read(name);
    vm.runInContext(code,ctx,{filename:name});
  }
  return ctx;
}

// Vertex and mesh counts, used to tell whether removing something changed a model.
export function measure(ctx,group){
  let vertices=0,meshes=0;
  group.traverse(object=>{
    if(!object.isMesh) return;
    meshes++;
    vertices+=(object.geometry.attributes.position?.count??0)*(object.isInstancedMesh?object.count:1);
  });
  const box=new ctx.THREE.Box3().setFromObject(group);
  return {vertices,meshes,box};
}

// Globals a script defines with `window.name = ...`.
export async function definedBy(file){
  return [...new Set([...(await read(file)).matchAll(/window\.([A-Za-z_$][\w$]*)\s*=(?!=)/g)].map(match=>match[1]))];
}

// Runs one script from src/ in a context directly, without the loader.
export async function run(ctx,file){
  vm.runInContext(await read(file),ctx,{filename:file});
}
