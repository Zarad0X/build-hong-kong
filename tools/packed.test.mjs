// What only the packed site has: thumbnails with a palette, and the worker that keeps files between visits.
import test from "node:test";
import assert from "node:assert/strict";
import {readFile,readdir} from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import {decode,encode,lighter,palette} from "./thumbs.mjs";
import {source} from "./registry.mjs";

test("a thumbnail with a palette is smaller and looks the same",async()=>{
  const names=await readdir(path.join(source,"thumbs"));
  for(const name of ["avenue.png","taio.png",names[0]]){
    const file=await readFile(path.join(source,"thumbs",name)),was=decode(file),small=lighter(file);
    assert(small.length<file.length*.6,`${name}: ${file.length} -> ${small.length}`);
    assert.equal(small.readUInt32BE(16),was.width);assert.equal(small[25],3);
    const {colours,pixels}=palette(was);let error=0;
    pixels.forEach((at,i)=>{for(let k=0;k<4;k++)error+=(colours[at][k]-was.rgba[i*4+k])**2;});
    assert(10*Math.log10(255**2/(error/was.rgba.length))>36,name);
  }
  const flat={width:2,height:1,rgba:new Uint8Array([9,8,7,255,0,0,0,0])};
  assert.deepEqual(palette(flat).colours.sort((a,b)=>a[3]-b[3]),[[0,0,0,0],[9,8,7,255]]);
  assert.equal(encode(flat,palette(flat)).readUInt32BE(20),1);
  assert.equal(lighter(Buffer.from("not a picture")).toString(),"not a picture");
});

test("the worker keeps what has a hash or a stamp, leaves the page alone, and drops what no build names",async()=>{
  const home="https://x.test/atlas/",on={},store=new Map(),asked=[];
  const answer=url=>({ok:!url.includes("gone"),type:"basic",url,clone(){return this;}});
  const cache={match:async key=>store.get(key),put:async(key,value)=>{store.set(key,value);},keys:async()=>[...store.keys()].map(url=>({url})),delete:async({url})=>store.delete(url)};
  const self={location:{href:home+"sw.js"},clients:{claim:async()=>{}},addEventListener:(name,run)=>{on[name]=run;}};
  const code=(await readFile(path.join(source,"sw.js"),"utf8")).replace("new Set([])",'new Set(["landmarks.0123456789.js"])').replace("STAMPS={}",'STAMPS={"thumbs/a.png":"s1"}');
  vm.runInNewContext(code,{self,URL,caches:{open:async()=>cache},fetch:async(url,how)=>{asked.push([url.url??url,how?.cache]);return answer(url.url??url);}});
  const get=async(name,method="GET")=>{let given;on.fetch({request:{url:name.startsWith("http")?name:home+name,method,headers:new Map()},respondWith:p=>{given=p;}});return given&&(await given).url;};
  assert.equal(await get(""),undefined);assert.equal(await get("index.html"),undefined);assert.equal(await get("sw.js"),undefined);
  assert.equal(await get("https://tiles.test/a.0123456789.js"),undefined);assert.equal(await get("landmarks.0123456789.js","POST"),undefined);
  await get("landmarks.0123456789.js");await get("landmarks.0123456789.js");await get("thumbs/a.png?v=2");await get("thumbs/a.png");
  assert.deepEqual(asked,[[home+"landmarks.0123456789.js",undefined],[home+"thumbs/a.png?v=2","no-cache"]]);
  await get("props/gone.0123456789.js");await get("landmarks/old.map.aaaaaaaaaa.js");
  assert.deepEqual([...store.keys()].sort(),[home+"landmarks.0123456789.js",home+"landmarks/old.map.aaaaaaaaaa.js",home+"thumbs/a.png?s1"]);
  let done;on.activate({waitUntil:p=>{done=p;}});await done;
  assert.deepEqual([...store.keys()].sort(),[home+"landmarks.0123456789.js",home+"thumbs/a.png?s1"]);
  on.message({data:[home+"landmarks/new.map.bbbbbbbbbb.js",home,7],waitUntil:p=>{done=p;}});await done;
  assert(store.has(home+"landmarks/new.map.bbbbbbbbbb.js"));assert.equal(asked.at(-1)[1],"force-cache");
});

test("MapLibre still has what calmLabels() in app.js leans on",async()=>{
  // With another version these may be called something else: then the map draws twenty times for once, and nobody notices.
  const code=await readFile(path.join(source,"vendor/maplibre-gl.js"),"utf8");
  for(const part of ["this.style._updatePlacement(this.painter.transform","this.crossTileSymbolIndex.addLayer(","this.pauseablePlacement.isDone()?this.placement.setStale()","setStale(){this.stale=!0;}","hasTransitions(t){return this.stale||","mercatorMatrix"])
    assert(code.includes(part),`not found: ${part}`);
});
