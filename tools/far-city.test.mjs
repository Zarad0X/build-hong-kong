import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import {source} from "./registry.mjs";
import {boxOf,pack} from "./far-city.mjs";

test("a building keeps its place, area, direction and height as a box",()=>{
  // An L of 300 units², its long side turned by 30°.
  const c=Math.cos(Math.PI/6),s=Math.sin(Math.PI/6),ring=[[0,0],[30,0],[30,5],[15,5],[15,15],[0,15]].map(([x,y])=>[100+x*c-y*s,200+x*s+y*c]),b=boxOf(ring);
  assert(Math.abs(b.wide*b.deep-300)<1e-6&&Math.abs(b.wide/b.deep-2)<1e-6);
  assert(Math.abs(b.turn-Math.PI/6)<1e-6);
  const [x1,x2,y2,wide,deep,turn,high]=Buffer.from(pack([{...b,height:88}]),"base64");
  assert(Math.abs((x1<<4|x2>>4)-b.x)<=1&&Math.abs(((x2&15)<<8|y2)-b.y)<=1);
  assert.deepEqual([wide,deep,turn,high],[Math.round(b.wide),Math.round(b.deep),43,44]);
});

test("the far city covers both sides of the harbour, the south of the island and the new towns",async()=>{
  const ctx=vm.createContext({});ctx.window=ctx;vm.runInContext(await readFile(path.join(source,"districts/ground/far-city.js"),"utf8"),ctx);
  const count=(lng,lat)=>{const n=2**14,x=Math.floor((lng+180)/360*n),y=Math.floor((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*n);return Buffer.from(ctx.HK_FAR_CITY.find(c=>c[0]===x&&c[1]===y)?.[2]??"","base64").length/7;};
  for(const [name,lng,lat] of [["中環",114.158,22.282],["旺角",114.169,22.319],["筲箕灣",114.228,22.279],["赤柱",114.212,22.219],["沙田",114.19,22.382],["屯門",113.975,22.392]])assert(count(lng,lat)>20,`${name}: ${count(lng,lat)}`);
});
