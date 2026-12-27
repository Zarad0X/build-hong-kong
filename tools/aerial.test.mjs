import assert from "node:assert/strict";
import test from "node:test";
import {citedWays,frame,placement} from "./aerial.mjs";

const place={coordinates:[114.1685597,22.3095226],heading:221};

test("a map coordinate comes back to the same place in model metres",()=>{
  const f=frame(place),[lng,lat]=place.coordinates;
  assert.deepEqual(f.model([lng,lat]).map(v=>Math.round(v*1000)+0),[0,0]);
  // Heading 221: the model's +z, the front, looks north-east.
  const [x,z]=f.model([lng+Math.sin(41*Math.PI/180)*50/(111320*Math.cos(lat*Math.PI/180)),lat+Math.cos(41*Math.PI/180)*50/110574]);
  assert.ok(Math.abs(x)<.01&&Math.abs(z-50)<.01,`${x}, ${z}`);
});

test("the picture is centred on --at, upright in model axes and to scale",()=>{
  const at=[-14,41],span=24,size=1200,f=frame(place);
  const put=p=>{const [px,py]=f.pixel(p),t=placement(place,at,span,size)[0],u=px-t.x*256,v=py-t.y*256,m=t.matrix;return [m[0]*u+m[2]*v+m[4],m[1]*u+m[3]*v+m[5]];};
  const near=(a,b)=>a.forEach((v,i)=>assert.ok(Math.abs(v-b[i])<.6,`${a} is not ${b}`));
  near(put(at),[600,600]);near(put([-14+6,41]),[900,600]);near(put([-14,41+6]),[600,900]);
});

test("outlines are found wherever the landmark cites them, once each",()=>{
  assert.deepEqual(citedWays("https://www.openstreetmap.org/way/12 x openstreetmap.org/way/7>) https://www.openstreetmap.org/way/12"),["12","7"]);
});
