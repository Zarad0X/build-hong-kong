import test from "node:test";
import assert from "node:assert/strict";
import {readdir,readFile} from "node:fs/promises";
import path from "node:path";
import {root} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";
import {readSiteBaseline,siteProblems,siteReport,siteWarnings} from "./site.mjs";

const ctx=await atlasContext(),T=ctx.THREE;
const slab=(w,h,d,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial());m.position.set(x,y,z);return m;};
const report=(...parts)=>{const g=new T.Group();g.add(...parts);return siteReport(ctx,g);};
const house=()=>slab(8,6,8,0,3,0);

test("a house on its forecourt has nothing to report",()=>{
  const r=report(slab(30,.2,30,0,-.1,0),house());
  assert.deepEqual([r.holes.length,r.floating.length,r.barefoot.share],[0,0,0]);
  assert.deepEqual(siteProblems("x",r),[]);
});

test("a gap between two pavings is found, with its place; one open to the outside is not a hole",()=>{
  const ring=[slab(30,.2,5,0,0,-12.5),slab(30,.2,5,0,0,12.5),slab(5,.2,20,-12.5,0,0)];
  const closed=report(...ring,slab(5,.2,20,12.5,0,0)),open=report(...ring);
  assert.equal(closed.holes.length,1);
  assert(Math.abs(closed.holes[0].area-400)<30&&Math.hypot(...closed.holes[0].at)<1);
  assert.equal(open.holes.length,0);
});

test("a balcony short of its wall floats; one that touches it does not, nor does paint on the road",()=>{
  const ground=slab(30,.2,30,0,-.1,0);
  assert.equal(report(ground,house(),slab(3,.2,1.5,0,3,5.8)).floating.length,1);
  assert.equal(report(ground,house(),slab(3,.2,1.5,0,3,4.7)).floating.length,0);
  assert.equal(report(slab(30,.2,30,0,2,0),slab(3,.01,.2,0,2.75,8)).floating.length,0);
});

test("water and road that only the viewer shows are ground, and nothing else hidden is",()=>{
  const ring=()=>[slab(30,.2,5,0,0,-12.5),slab(30,.2,5,0,0,12.5),slab(5,.2,20,-12.5,0,0),slab(5,.2,20,12.5,0,0)];
  const under=(name,hidden,width=4000)=>{const g=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(width,4000),new T.MeshBasicMaterial());m.rotation.x=-Math.PI/2;g.name=name;g.visible=!hidden;g.add(m);return g;};
  assert.equal(report(...ring(),under("bridge_water",true)).holes.length,0);
  assert.equal(report(...ring(),under("studio_only_road_extension",false)).holes.length,0);
  assert.equal(report(...ring(),under("bridge_lights",true)).holes.length,1);
  const faded=under("x",false);faded.children[0].name="studio_only_road_extension";faded.children[0].material.transparent=true;
  assert.equal(report(...ring(),faded).holes.length,1);
  assert(Math.abs(report(...ring(),under("bridge_water",true,10)).holes[0].area-200)<30);
  assert.equal(report(house(),under("pier_water",true)).barefoot.share,0);
});

test("ground that fades towards its edge counts as far as it is whole, and a hole in it is still one",()=>{
  // Four walls round a yard, with nothing but the street's ground under them, turned and moved as a piece of an area is.
  const walls=()=>[slab(20,6,1,0,3,-9.5),slab(20,6,1,0,3,9.5),slab(1,6,20,-9.5,3,0),slab(1,6,20,9.5,3,0)];
  const street=(solid,hole=0)=>{const g=new T.Group();g.name="studio_only_road_extension";g.rotation.y=.6;g.position.set(300,0,-80).applyAxisAngle(new T.Vector3(0,1,0),.6).negate();
    for(const [w,d,x,z] of hole?[[200,100-hole/2,0,-50-hole/4],[200,100-hole/2,0,50+hole/4],[100-hole/2,hole,-50-hole/4,0],[100-hole/2,hole,50+hole/4,0]]:[[200,200,0,0]]){
      const m=new T.Mesh(new T.PlaneGeometry(w,d).rotateX(-Math.PI/2).translate(x+300,0,z-80),new T.MeshStandardMaterial({transparent:true}));m.name=g.name;if(solid)m.userData.solid=solid;g.add(m);}
    return g;};
  const seen=(...given)=>{const r=report(...walls(),street(...given));return [r.holes.length,r.barefoot.share];};
  assert.deepEqual(seen([280,-100,320,-60]),[0,0]);
  assert.deepEqual(seen(null),[1,1],"how far it is whole is not said");
  const [,share]=seen([300,-100,320,-60]);assert(share>.35&&share<.65,`half of the walls stand where it has faded: ${share}`);
  assert.equal(seen([280,-100,320,-60],8)[0],1,"a hole in the ground itself");
});

test("leaves may hang in the air",()=>{
  const spray=slab(3,1,3,10,5,10);spray.material.alphaTest=.5;
  assert.equal(report(slab(30,.2,30,0,-.1,0),house(),spray).floating.length,0);
});

test("from the street: a gap between two walls through the whole house, and a hall without a floor",()=>{
  const ground=()=>slab(30,.2,30,0,-.1,0),roof=()=>slab(12,1,12,0,4,0);
  const halves=[slab(5.8,4,12,-3.1,2,0),slab(5.8,4,12,3.1,2,0)];
  const r=report(ground(),roof(),...halves);
  assert.equal(r.slits.length,2);assert(r.slits.every(s=>Math.abs(s.width-.4)<.1&&Math.abs(s.at[0])<.3));assert.equal(siteWarnings("x",r).length,2);
  assert.equal(report(ground(),roof(),...halves,slab(1,4,.2,0,2,0)).slits.length,0,"a wall behind");
  assert.equal(report(ground(),roof(),slab(4,4,12,-4,2,0),slab(4,4,12,4,2,0)).slits.length,0,"a passage");
  const ring=[slab(30,.2,9,0,-.1,-10.5),slab(30,.2,9,0,-.1,10.5),slab(9,.2,12,-10.5,-.1,0),slab(9,.2,12,10.5,-.1,0)],posts=()=>[[-5.8,-5.8],[5.8,-5.8],[-5.8,5.8],[5.8,5.8]].map(([x,z])=>slab(.8,4,.8,x,2,z));
  assert.equal(report(...ring,roof(),...posts()).floorless.length,1);
  assert.equal(report(...ring,roof(),...posts(),slab(12,.2,12,0,-.1,0)).floorless.length,0);
});

test("walls without ground beside them are reported, and an older landmark may not get worse",()=>{
  const r=report(house());
  assert.equal(r.barefoot.share,1);
  assert.equal(siteProblems("x",r).length,1);
  assert.equal(siteProblems("x",r,{x:{holes:0,floating:0,barefoot:1}}).length,0);
});

test("the baseline names only landmarks that exist",async()=>{
  const ids=new Set(await readdir(path.join(root,"src","landmarks")));
  assert.deepEqual(Object.keys(await readSiteBaseline()).filter(id=>!ids.has(id)),[]);
});

test("the viewer and the tools light a model with the same file",async()=>{
  for(const file of ["src/app.js","tools/match.mjs","tools/landmark.mjs"]){
    const text=await readFile(path.join(root,file),"utf8");
    assert(text.includes("HK_STUDIO_LIGHT"),`${file} must take its lamps from src/studio-light.js`);
    assert(!text.includes("HemisphereLight("),`${file} sets up lamps of its own; change src/studio-light.js instead`);
  }
});
