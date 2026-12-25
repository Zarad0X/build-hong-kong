import test from "node:test";
import assert from "node:assert/strict";
import {box,compareSwatch,misplaced,swatch} from "./swatch.mjs";

// A wall of one colour; `stain` darkens broad bands of it, `joint` every fourth row.
function wall([r,g,b],{stain=0,joint=0}={}){
  const width=80,height=80,data=new Uint8ClampedArray(width*height*4);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const k=1-(Math.floor(x/16)%2?stain:0)-(y%4===0?joint:0),i=(y*width+x)*4;
    data.set([r*k,g*k,b*k,255],i);
  }
  return swatch({data,width,height});
}

test("a wall measured against itself is close",()=>{
  const m=wall([181,172,153],{stain:.05});
  assert.deepEqual(compareSwatch(m,m),{notes:[],large:false});
});

test("timber painted too red is named, and is a large gap",()=>{
  const {notes,large}=compareSwatch(wall([110,86,69]),wall([121,58,38]));
  assert(large);assert(notes.some(n=>n.startsWith("太鮮豔")),notes.join());
});

test("a clean wall beside a stained one is told so; a smooth one beside a jointed one too",()=>{
  assert(compareSwatch(wall([180,175,165],{stain:.25}),wall([180,175,165])).notes.some(n=>n.startsWith("太乾淨")));
  assert(compareSwatch(wall([180,175,165],{joint:.35}),wall([180,175,165])).notes.some(n=>n.startsWith("太平滑")));
});

test("the hue of a near-grey is not judged",()=>{
  assert.deepEqual(compareSwatch(wall([150,150,152]),wall([152,150,150])).notes,[]);
});

test("a box on the sky or across two materials is sent back, not judged",()=>{
  const plain=wall([150,140,130]);
  assert.match(misplaced(plain,plain,.4),/空白/);
  assert.match(misplaced(wall([200,200,200],{stain:.8}),plain),/照片/);
  assert.equal(misplaced(plain,plain),"");
  assert(box([0,.2,.5,.8]));assert(!box([.6,0,.5,.1]));assert(!box([0,0,0,.1]));
});
