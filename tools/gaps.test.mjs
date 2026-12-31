import test from "node:test";
import assert from "node:assert/strict";
import {gapRule,gapWarnings,strips} from "./gaps.mjs";

// A picture of 200 by 200 pixels, 5 cm each, of a wall 8 m away.
const picture=paint=>{const d=new Float32Array(4e4).fill(8);for(let y=0;y<200;y++)for(let x=0;x<200;x++){const v=paint(x,y);if(v)d[y*200+x]=v;}return strips(d,200,200,()=>.05,gapRule);};
const sky=Infinity;

test("a corner that does not close is found, with its width and length",()=>{
  const [crack,...rest]=picture((x,y)=>x>=100&&x<104&&y>20&&y<140&&sky);
  assert.equal(rest.length,0);assert(Math.abs(crack.wide-.2)<.01&&Math.abs(crack.long-6)<.2&&Math.abs(crack.x-102)<2);
  assert.match(gapWarnings("x",{found:[{...crack,level:false,at:[0,0,0],look:{}}]})[0],/standing crack 20 cm wide/);
});

test("a passage, a railing, a short chink and the sky beside a building are not cracks",()=>{
  assert.equal(picture(x=>x>=100&&x<114&&sky).length,0,"70 cm is a passage");
  assert.equal(picture(x=>x%6>1&&sky).length,0,"bars");
  assert.equal(picture((x,y)=>x>=100&&x<104&&y>20&&y<34&&sky).length,0,"70 cm long");
  assert.equal(picture(x=>x>=100&&sky).length,0,"the edge of a building");
  assert.equal(picture(x=>x>=100&&x<104?sky:x>=104?14:0).length,0,"another building behind");
});

test("a model nobody could stand beside is reported as not looked at",()=>{
  assert.match(gapWarnings("x",{found:[],stands:0})[0],/not looked for/);assert.equal(gapWarnings("x",{found:[],stands:9}).length,0);
});
