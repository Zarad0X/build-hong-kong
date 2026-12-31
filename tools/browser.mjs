// A local static server and a headless Chrome driven over the DevTools protocol.
// Nothing to install: it uses the Chrome or Chromium already on the machine and Node 22+.
import {spawn} from "node:child_process";
import {createServer} from "node:http";
import {rmSync} from "node:fs";
import {access, mkdir, mkdtemp, readFile, rm, writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import path from "node:path";

const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".mjs":"text/javascript; charset=utf-8",
  ".css":"text/css; charset=utf-8",".json":"application/json",".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml",".txt":"text/plain; charset=utf-8",".woff":"font/woff"};
const sleep=ms=>new Promise(done=>setTimeout(done,ms));

// Serves a folder on 127.0.0.1. Port 0 picks a free one. `routes` maps a path to an async
// function returning {type, body}, for files that are generated rather than stored.
export async function serve(dir,port=0,routes={}){
  const base=path.resolve(dir);
  const server=createServer(async(request,response)=>{
    try{
      let name=decodeURIComponent(new URL(request.url,"http://localhost").pathname);
      if(routes[name]){
        const {type,body}=await routes[name]();
        response.writeHead(200,{"content-type":type,"cache-control":"no-store"});
        response.end(body);
        return;
      }
      if(name.endsWith("/")) name+="index.html";
      const file=path.join(base,name);
      if(file!==base&&!file.startsWith(base+path.sep)) throw new Error("outside");
      const body=await readFile(file);
      response.writeHead(200,{"content-type":types[path.extname(file)]??"application/octet-stream","cache-control":"no-store"});
      response.end(body);
    }catch{
      response.writeHead(404,{"content-type":"text/plain"});
      response.end("Not found");
    }
  });
  await new Promise((ready,fail)=>server.once("error",fail).listen(port,"127.0.0.1",ready));
  return {url:`http://127.0.0.1:${server.address().port}/`,close:()=>new Promise(done=>{server.closeAllConnections?.();server.close(done);})};
}

export async function findChrome(){
  const candidates=[process.env.CHROME,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome","/usr/bin/google-chrome-stable","/usr/bin/chromium","/usr/bin/chromium-browser","/snap/bin/chromium",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"].filter(Boolean);
  for(const candidate of candidates){
    try{await access(candidate);return candidate;}catch{}
  }
  throw new Error("No Chrome, Chromium or Edge found. Install one, or set CHROME to the path of its executable.");
}

// The base map's tiles never change under one address, so they are kept between runs. Two browsers cannot share
// one cache folder: each takes a free one, and does without when all are taken.
async function tileCache(){
  if(process.env.CI) return null;
  for(let slot=0;slot<4;slot++){
    const dir=path.join(tmpdir(),`bhk-tiles-${slot}`),lock=path.join(dir,"in-use");
    await mkdir(dir,{recursive:true});
    for(let attempt=0;attempt<2;attempt++){
      try{await writeFile(lock,String(process.pid),{flag:"wx"});
        // Compiled scripts are kept by address, and the port is a new one each time: they are never used again, only pile up.
        await rm(path.join(dir,"Default","Code Cache"),{recursive:true,force:true});return {dir,release:()=>rm(lock,{force:true})};}
      catch{
        // Left behind by a run that was killed: take it over.
        const owner=Number(await readFile(lock,"utf8").catch(()=>""));
        let alive=true;
        try{if(owner) process.kill(owner,0);}catch(error){alive=error.code!=="ESRCH";}
        if(alive) break;
        await rm(lock,{force:true});
      }
    }
  }
  return null;
}

let watching=false;
function exitOnSignals(){
  if(watching) return;
  watching=true;
  for(const [signal,number] of [["SIGHUP",1],["SIGINT",2],["SIGALRM",14],["SIGTERM",15]])
    try{process.once(signal,()=>process.exit(128+number));}catch{}
}

// A working folder that is gone when the run is, also when somebody stops it half way.
export async function workFolder(name){
  exitOnSignals();const dir=await mkdtemp(path.join(tmpdir(),`bhk-${name}-`));
  process.once("exit",()=>{try{rmSync(dir,{recursive:true,force:true});}catch{}});return dir;
}

// Opens one page. `errors` collects uncaught exceptions and console errors from it.
export async function openPage({width=1280,height=800,scale=1}={}){
  if(typeof WebSocket==="undefined") throw new Error("This tool needs Node 22 or newer (for the built-in WebSocket).");
  const executable=await findChrome();
  exitOnSignals();
  const profile=await mkdtemp(path.join(tmpdir(),"bhk-chrome-"));
  const flags=["--headless=new","--remote-debugging-port=0",`--user-data-dir=${profile}`,`--window-size=${width},${height}`,
    "--no-first-run","--no-default-browser-check","--disable-extensions","--hide-scrollbars","--mute-audio",
    "--ignore-gpu-blocklist","--enable-unsafe-swiftshader","--disable-background-timer-throttling","--disable-renderer-backgrounding"];
  const cache=await tileCache();
  if(cache) flags.push(`--disk-cache-dir=${cache.dir}`,"--disk-cache-size=83886080");
  if(process.env.CI||process.env.CHROME_NO_SANDBOX) flags.push("--no-sandbox");
  const chrome=spawn(executable,[...flags,"about:blank"],{stdio:"ignore"});
  // A run that is interrupted or stopped by a time limit takes its browser along instead of leaving it running.
  const leave=()=>{chrome.kill("SIGKILL");try{rmSync(profile,{recursive:true,force:true});}catch{}};
  process.once("exit",leave);
  let port;
  for(let attempt=0;attempt<80&&!port;attempt++){
    await sleep(125);
    try{port=Number((await readFile(path.join(profile,"DevToolsActivePort"),"utf8")).split("\n")[0]);}catch{}
  }
  if(!port){chrome.kill();await cache?.release();throw new Error("Chrome did not start.");}
  const targets=await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const socket=new WebSocket(targets.find(target=>target.type==="page").webSocketDebuggerUrl);
  await new Promise((ready,fail)=>{socket.onopen=ready;socket.onerror=()=>fail(new Error("Could not reach Chrome."));});
  const waiting=new Map(),listeners=new Map(),errors=[];
  let next=0;
  socket.onmessage=event=>{
    const message=JSON.parse(event.data);
    if(message.id){
      const settle=waiting.get(message.id);
      waiting.delete(message.id);
      if(message.error) settle?.fail(new Error(message.error.message));
      else settle?.done(message.result);
      return;
    }
    if(message.method==="Runtime.exceptionThrown"){
      const details=message.params.exceptionDetails;
      errors.push(details.exception?.description??details.text);
    }
    if(message.method==="Runtime.consoleAPICalled"&&message.params.type==="error")
      errors.push(message.params.args.map(arg=>arg.value??arg.description??"").join(" "));
    listeners.get(message.method)?.(message.params);
  };
  const send=(method,params={})=>new Promise((done,fail)=>{waiting.set(++next,{done,fail});socket.send(JSON.stringify({id:next,method,params}));});
  await send("Page.enable");
  await send("Runtime.enable");
  const page={
    errors,
    // Any other DevTools protocol command, for measurements.
    send,
    async resize(w,h,ratio=1,mobile=false){
      await send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:ratio,mobile});
    },
    async goto(url){
      const loaded=new Promise(done=>listeners.set("Page.loadEventFired",done));
      await send("Page.navigate",{url});
      // The timer is cleared, or it would hold the finished program open for the rest of the 30 s.
      let timer;
      await Promise.race([loaded,new Promise(done=>{timer=setTimeout(done,30000);})]);
      clearTimeout(timer);
    },
    // Runs an expression in the page and returns its JSON value. Promises are awaited.
    async evaluate(expression){
      const reply=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});
      if(reply.exceptionDetails) throw new Error(reply.exceptionDetails.exception?.description??reply.exceptionDetails.text);
      return reply.result.value;
    },
    async waitFor(expression,timeout=30000){
      const started=Date.now();
      while(Date.now()-started<timeout){
        if(await page.evaluate(`Boolean(${expression})`)) return true;
        await sleep(200);
      }
      return false;
    },
    // Waits until the picture has stood still for `quiet` ms, at most `limit`. Use it in place of a fixed sleep:
    // it is shorter when the page is ready and longer when it is not.
    async settled(quiet=1000,limit=8000){
      const started=Date.now();
      let last="",since=started;
      while(Date.now()-started<limit){
        const {data}=await send("Page.captureScreenshot",{format:"png"});
        if(data!==last){last=data;since=Date.now();}
        else if(Date.now()-since>=quiet) return true;
        await sleep(150);
      }
      return false;
    },
    async screenshot(file){
      const shot=await send("Page.captureScreenshot",{format:"png"});
      await writeFile(file,Buffer.from(shot.data,"base64"));
    },
    sleep,
    async close(){
      try{socket.close();}catch{}
      const gone=new Promise(done=>chrome.once("exit",done));
      chrome.kill();
      await Promise.race([gone,sleep(2000)]);
      await cache?.release();
      await rm(profile,{recursive:true,force:true}).catch(()=>{});
      process.off("exit",leave);
    }
  };
  await page.resize(width,height,scale);
  return page;
}
