// How heavy and how fast the map is, as visitors get it: packed, in Chrome, in the districts where most models stand.
//
//   npm run perf                              this working copy
//   npm run perf -- --against origin/main     and another version, measured in turns, with what became worse
//   npm run perf -- --views central,tst       only these; also a landmark id, or a camera 114.1575,22.283,16.6,40,60
//   npm run perf -- --rounds 3                the middle one of three (times vary by a tenth from run to run)
//   npm run perf -- --phone                   390 points wide, sharp, a processor four times slower
//   npm run perf -- --tour                    two laps through six places, about a minute: does the map stay sound
//
// The tour finds what one place cannot: models are given up and built again on the way. It fails when the graphics
// card refuses a call, when the first place does not look as it did at the start, or when the second lap leaves more behind.
//
// scripts hold: lists and objects left once the garbage is gone. Lists already copied into a mesh are to be emptied
// (list.length=0) when a function that stays, such as onBeforeCompile, was made next to them: it keeps them all alive.
// settled: the pictures once more, a few seconds after a turn, when those nobody can see that sharp have been made smaller.
// halts: what long tasks take beyond 50 ms. per frame: work of the page for one frame while the view turns.
// Requests, KB, draws, triangles, shaders and MB hardly change from run to run or between computers; the times are those
// of this computer. A slower time is worth a look when it is worse in every round. Run nothing else meanwhile.
import {spawnSync} from "node:child_process";
import {mkdtemp,readFile,rm,symlink} from "node:fs/promises";
import {tmpdir} from "node:os";
import path from "node:path";
import {gzipSync} from "node:zlib";
import {openPage,serve} from "./browser.mjs";
import {loadRegistry,root} from "./registry.mjs";

const districts={
  central:"114.1575,22.2830,16.6,40,60",
  admiralty:"114.1646,22.2807,16.3,0,60",
  "sheung-wan":"114.1505,22.2868,17,150,60",
  tst:"114.1722,22.2955,16.2,0,60",
};
// name, unit, how much worse is worth a mark, and from how much on
const columns=[["requests","",.1,5],["KB","KB",.05,40],["ready","ms",.15,300],["script","ms",.1,250],["halts","ms",.25,150],["draws","",.05,30],["triangles","k",.05,60],
  ["shaders","",.1,30],["geometry","MB",.05,8],["pictures","MB",.05,15],["settled","MB",.05,15],["scripts hold","MB",.08,8],["per frame","ms",.1,.6],["slow frame","ms",.3,8]];

const inside=()=>{
  const seen=window.HK_PERF={ready:0,halts:0,gaps:[]};let three;
  Object.defineProperty(window,"THREE",{configurable:true,get:()=>three,set(value){
    three=value;let Renderer;
    Object.defineProperty(value,"WebGLRenderer",{configurable:true,enumerable:true,set(made){Renderer=made;},get:()=>function(options){
      const renderer=new Renderer(options),{render}=renderer;
      seen.renderer??=renderer;
      renderer.render=function(scene,camera){render.call(this,scene,camera);seen.scene=scene;seen.draws=renderer.info.render.calls;seen.triangles=renderer.info.render.triangles;};
      return renderer;
    }});
  }});
  // The part of every long task that a visitor would feel.
  new PerformanceObserver(list=>{for(const one of list.getEntries())seen.halts+=one.duration-50;}).observe({type:"longtask",buffered:true});
  let last=0;
  const tick=now=>{if(!seen.ready&&document.getElementById("map")?.dataset.ready)seen.ready=performance.now();if(seen.turning)seen.gaps.push(now-last);last=now;requestAnimationFrame(tick);};
  requestAnimationFrame(tick);
};
const standing=()=>{
  const {scene,renderer}=window.HK_PERF,buffers=new Set(),pictures=new Map();
  const picture=value=>{
    if(!value?.isTexture||!value.image||pictures.has(value.source))return;
    const there=renderer.properties.get(value).__webglTexture;if(!there)return;
    let {width,height,depth=1}=value.image;
    if(!width)[width,height]=HK_PERF.sizes.get(there.now??there)??[0,0];
    pictures.set(value.source,(width||0)*(height||0)*(depth||1)*(value.format===1028?1:4)*(value.generateMipmaps?4/3:1));
  };
  scene.traverse(part=>{
    if(!part.geometry)return;
    for(const one of [...Object.values(part.geometry.attributes),part.geometry.index,part.instanceMatrix,part.instanceColor])if(one)buffers.add((one.array??one.data.array).buffer);
    for(const material of [].concat(part.material)){
      Object.values(material).forEach(picture);
      for(const input of Object.values(renderer.properties.get(material).uniforms??{}))picture(input?.value);
    }
  });
  const sum=list=>[...list].reduce((a,b)=>a+b,0);
  return {ready:HK_PERF.ready,halts:HK_PERF.halts,draws:HK_PERF.draws,triangles:HK_PERF.triangles/1e3,shaders:renderer.info.programs.length,
    geometry:sum([...buffers].map(one=>one.byteLength))/1e6,pictures:sum(pictures.values())/1e6,
    files:performance.getEntriesByType("resource").map(one=>one.name).filter(name=>name.startsWith(location.origin))};
};
const turn=async()=>{
  const canvas=document.querySelector("canvas.maplibregl-canvas"),box=canvas.getBoundingClientRect(),x=box.x+box.width/2,y=box.y+box.height/2;
  const act=(type,dx,on)=>on.dispatchEvent(new MouseEvent(type,{bubbles:true,button:2,buttons:2,clientX:x+dx,clientY:y}));
  act("mousedown",0,canvas);
  for(let i=0;i<150;i++){if(i===10)HK_PERF.turning=true;act("mousemove",Math.sin(i/150*Math.PI*2)*260,document);await new Promise(requestAnimationFrame);}
  HK_PERF.turning=false;window.dispatchEvent(new Event("blur"));   // the map does not take a made-up release of the button for one, and would turn for ever
  const gaps=HK_PERF.gaps.sort((a,b)=>a-b);
  return {"slow frame":gaps[Math.floor(gaps.length*.95)],frames:150};
};
// Canvases are emptied once their picture is on the card (app.js): their sizes are noted on the way there.
const sizes=`{const known=HK_PERF.sizes=new Map();let bound=null;const P=WebGL2RenderingContext.prototype,{bindTexture,texStorage2D,texImage2D}=P;
P.bindTexture=function(a,b){bound=b;return bindTexture.call(this,a,b);};P.texStorage2D=function(...a){if(bound)known.set(bound,[a[3],a[4]]);return texStorage2D.apply(this,a);};
P.texImage2D=function(...a){const i=a.at(-1);if(bound)known.set(bound,a.length>6?[a[3],a[4]]:[i?.width,i?.height]);return texImage2D.apply(this,a);};}`;

async function measure(dir,camera,phone){
  const server=await serve(dir),page=await openPage(phone?{width:390,height:844}:{width:1300,height:820});
  try{
    if(phone){await page.resize(390,844,3,true);await page.send("Emulation.setCPUThrottlingRate",{rate:4});}
    await page.send("Performance.enable",{timeDomain:"timeTicks"});
    await page.send("Page.addScriptToEvaluateOnNewDocument",{source:`(${inside})();${sizes}`});
    await page.goto(`${server.url}#@${camera}`);
    if(!await page.waitFor("window.HK_PERF?.ready",60000))throw new Error(`${camera}: the map did not get ready.`);
    // The close models and the shade of the corners come after that.
    await new Promise(done=>setTimeout(done,phone?20000:11000));
    const spent=async name=>(await page.send("Performance.getMetrics")).metrics.find(one=>one.name===name).value*1000;
    const script=await spent("ScriptDuration"),{files,...now}=await page.evaluate(`(${standing})()`);
    const weights=await Promise.all(files.map(async name=>{const file=path.join(dir,decodeURIComponent(new URL(name).pathname));try{return gzipSync(await readFile(file)).length;}catch{return 0;}}));
    if(page.errors.length)console.error(`  page errors: ${page.errors.slice(0,3).join(" | ")}`);
    const before=await spent("TaskDuration"),turned=await page.evaluate(`(${turn})()`),after=await spent("TaskDuration");
    // Pictures nobody can see that sharp become smaller once the view rests.
    await new Promise(done=>setTimeout(done,6000));const settled=(await page.evaluate(`(${standing})()`)).pictures;
    await page.send("HeapProfiler.collectGarbage");
    return {"scripts hold":(await page.send("Runtime.getHeapUsage")).usedSize/1e6,requests:files.length,KB:weights.reduce((a,b)=>a+b,0)/1024,script,...now,settled,"per frame":(after-before)/turned.frames,...turned};
  }finally{await page.close();await server.close();}
}

// Six places far enough apart for models to be given up, and the first again.
const lap=[districts.tst,districts.admiralty,districts["sheung-wan"],"114.1935,22.3420,16.5,0,60","114.1090,22.2470,15.5,0,55",districts.central];
const noted=`{const P=WebGL2RenderingContext.prototype,{createTexture,deleteTexture}=P,live=new Set();window.HK_TOUR={count:()=>live.size,
error(){const gl=document.querySelector("canvas.maplibregl-canvas").getContext("webgl2");let first=0,one;while((one=gl.getError())&&one!==37442)first||=one;return first;}};
P.createTexture=function(){const one=createTexture.call(this);live.add(one);return one;};P.deleteTexture=function(one){live.delete(one);return deleteTexture.call(this,one);};}`;
// The share of the picture, in per cent, that differs by more than 10 of 255 levels.
const apart=async(a,b)=>{
  const [one,two]=await Promise.all([a,b].map(async data=>{const image=new Image();image.src=`data:image/png;base64,${data}`;await image.decode();
    const {width,height}=image,ink=Object.assign(document.createElement("canvas"),{width,height}).getContext("2d");ink.drawImage(image,0,0);return ink.getImageData(0,0,width,height).data;}));
  let n=0;for(let i=0;i<one.length;i+=4)if(Math.max(...[0,1,2].map(k=>Math.abs(one[i+k]-two[i+k])))>10)n++;
  return n/one.length*400;
};
async function tour(dir){
  const server=await serve(dir),page=await openPage({width:1300,height:820}),faults=[];
  const shot=async()=>{await page.settled(1500,9000);return (await page.send("Page.captureScreenshot",{format:"png"})).data;};
  const left=async()=>{await page.send("HeapProfiler.collectGarbage");return {textures:await page.evaluate("HK_TOUR.count()"),scripts:(await page.send("Runtime.getHeapUsage")).usedSize/1e6};};
  try{
    await page.send("Page.addScriptToEvaluateOnNewDocument",{source:noted});
    await page.goto(`${server.url}#@${districts.central}`);
    if(!await page.waitFor(`document.getElementById("map")?.dataset.ready`,60000))throw new Error("The map did not get ready.");
    await page.sleep(10000);
    const first=await shot(),laps=[];
    for(let i=0;i<2;i++){
      for(const camera of lap){
        await page.evaluate(`location.hash="#@${camera}"`);await page.sleep(5000);
        const error=await page.evaluate("HK_TOUR.error()");if(error)faults.push(`lap ${i+1}, ${camera}: the graphics card refused a call (${error})`);
      }
      laps.push(await left());
    }
    const last=await shot(),share=await page.evaluate(`(${apart})(${JSON.stringify(first)},${JSON.stringify(last)})`);
    if(share>.1)faults.push(`the first place looks different after the tour: ${share.toFixed(2)}% of the picture`);
    for(const key of ["textures","scripts"])if(laps[1][key]>laps[0][key]*1.12)faults.push(`${key} grow with every lap: ${laps.map(one=>one[key].toFixed(0)).join(" → ")}`);
    faults.push(...page.errors.slice(0,3).map(text=>`page error: ${text}`));
    console.log(`  picture ${share.toFixed(3)}% apart; textures ${laps.map(one=>one.textures).join(" → ")}; scripts hold ${laps.map(one=>one.scripts.toFixed(0)).join(" → ")} MB`);
    for(const fault of faults)console.log(`  FAIL ${fault}`);
    return faults.length;
  }finally{await page.close();await server.close();}
}

const run=(command,args,cwd)=>{const done=spawnSync(command,args,{cwd,encoding:"utf8",maxBuffer:1<<28});if(done.status!==0)throw new Error(`${command} ${args.join(" ")}\n${done.stderr}`);return done.stdout.trim();};
async function main(args){
  const value=name=>args.includes(name)?args[args.indexOf(name)+1]:null;
  const against=value("--against"),rounds=Number(value("--rounds")??1),phone=args.includes("--phone"),places=await loadRegistry();
  const views=(value("--views")??"").match(/-?[\d.]+(?:,-?[\d.]+){4}|[\w-]+/g)??Object.keys(districts);
  const cameras=views.map(name=>{
    if(districts[name])return [name,districts[name]];
    if(/^[\d.]+,/.test(name))return [name,name];
    const place=places.find(one=>one.id===name);
    if(!place)throw new Error(`No district or landmark "${name}". Districts: ${Object.keys(districts).join(", ")}.`);
    return [name,`${place.coordinates},17,30,60`];
  });
  const work=await mkdtemp(path.join(tmpdir(),"bhk-perf-")),versions=[["now",path.join(work,"now")]];
  try{
    run("node",["tools/build-site.mjs",versions[0][1]],root);
    if(against){
      const tree=path.join(work,"tree");
      run("git",["worktree","add","--detach",tree,against],root);
      await symlink(path.join(root,"node_modules"),path.join(tree,"node_modules"));
      run("node",["tools/build-site.mjs",path.join(work,"before")],tree);
      versions.unshift([against,path.join(work,"before")]);
    }
    if(args.includes("--tour")){
      for(const [name,dir] of versions){console.log(`\ntour, ${name}`);const faults=await tour(dir);if(name==="now"&&faults)process.exitCode=1;}
      return;
    }
    let worse=0;
    for(const [name,camera] of cameras){
      const found=versions.map(()=>[]);
      for(let i=0;i<rounds;i++)for(const [v,[,dir]] of versions.entries())found[v].push(await measure(dir,camera,phone));
      const middle=found.map(list=>Object.fromEntries(columns.map(([key])=>[key,list.map(one=>one[key]).sort((a,b)=>a-b)[list.length>>1]])));
      console.log(`\n${name}  ${camera}${phone?"  (phone)":""}`);
      for(const [key,unit,share,least] of columns){
        const now=middle.at(-1)[key],before=against?middle[0][key]:null,show=n=>n.toFixed(key.includes("frame")?1:0).padStart(8);
        const more=before===null?0:now-before,mark=more>least&&more>before*share;if(mark)worse++;
        console.log(`  ${key.padEnd(13)}${before===null?"":show(before)+" →"}${show(now)} ${unit}${mark?"   ← worse":""}`);
      }
    }
    if(against)console.log(worse?`\n${worse} worse. If the change is worth it, say so in the pull request.`:"\nNothing is worse.");
  }finally{
    if(against)spawnSync("git",["worktree","remove","--force",path.join(work,"tree")],{cwd:root});
    await rm(work,{recursive:true,force:true});
  }
}
await main(process.argv.slice(2)).catch(error=>{console.error(error.message);process.exit(1);});
