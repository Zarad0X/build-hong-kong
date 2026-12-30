// Who is asked what in a blind comparison, and what the answers are worth (tools/blind.mjs).
import assert from "node:assert/strict";
import test from "node:test";
import {count,errors,questions,taskSheet} from "./blind.mjs";
import {corners} from "./match.mjs";
import {atlasContext} from "./sandbox.mjs";

const photos=["p1","p2","p3","p4"],seeded=n=>()=>{let s=n;return k=>(s=s*48271%2147483647)%k;},asked=questions(photos,seeded(7)());
const answers=choose=>Object.fromEntries(asked.map((q,i)=>[i+1,{closer:choose(q,i)}])),fair=(q,better)=>q.a===q.b?"tie":q.a===better?"A":"B";

test("every photograph is asked both ways round, with two identical pairs, in no fixed order",()=>{
  const starts=new Set(),orders=new Set(),controls=new Set();
  for(let n=1;n<60;n++){
    const list=questions(photos,seeded(n*7919)());assert.equal(list.length,10);
    for(const half of [list.slice(0,5),list.slice(5)]){assert.deepEqual(half.filter(q=>q.a!==q.b).map(q=>q.photo).sort(),photos);assert.equal(half.filter(q=>q.a===q.b).length,1);}
    for(const p of photos)assert.deepEqual(list.filter(q=>q.photo===p&&q.a!==q.b).map(q=>q.a).sort(),["after","before"]);
    assert.deepEqual(list.filter(q=>q.a===q.b).map(q=>q.a).sort(),["after","before"]);
    starts.add(list.find(q=>q.photo==="p1"&&q.a!==q.b).a);orders.add(list.map(q=>q.photo).join());controls.add(list.findIndex(q=>q.a===q.b));
  }
  assert(starts.size===2&&orders.size>40&&controls.size===5);
});

test("a version wins a photograph only when it is named both times",()=>{
  const good=count(asked,answers(q=>fair(q,"after")));
  assert.deepEqual([good.wins,good.losses,good.ties,good.split,good.reliable,good.verdict,good.chance],[4,0,0,0,true,"keep",1/16]);
  assert.equal(count(asked,answers(q=>fair(q,"before"))).verdict,"go back");
  const none=count(asked,answers(()=>"tie"));assert.deepEqual([none.ties,none.verdict],[4,"undecided"]);
  // One order for the new version, the other a tie: that is no win.
  const half=count(asked,answers(q=>q.photo==="p1"&&q.a==="before"?"tie":fair(q,"after")));assert.deepEqual([half.wins,half.split,half.verdict,half.chance],[3,1,"keep",1/8]);
  const mixed=count(asked,answers(q=>fair(q,q.photo==="p1"?"before":"after")));assert.deepEqual([mixed.wins,mixed.losses,mixed.verdict],[3,1,"undecided"]);
  assert.equal(count(asked,answers(q=>["p1","p2"].includes(q.photo)?fair(q,"after"):"tie")).verdict,"undecided","two photographs are too few");
});

test("a judge who always says A decides nothing, and a failed control voids the rest",()=>{
  const always=count(asked,answers(()=>"A"));assert.deepEqual([always.wins,always.losses,always.split,always.reliable,always.verdict],[0,0,4,false,"undecided"]);
  const second=asked.findLastIndex(q=>q.a===q.b),failed=count(asked,answers((q,i)=>i===second?"B":fair(q,"after")));
  assert.deepEqual([failed.wins,failed.reliable,failed.verdict],[4,false,"undecided"]);
  assert.throws(()=>count(asked,{...answers(()=>"tie"),3:{}}),/answers\.3/);
});

test("the judge is not told which version is new",()=>{assert(!/新版|舊版|新舊|before|after|改/.test(taskSheet("某樓",10)));});

test("both versions are measured on the same boxes and corners, or not at all",()=>{
  const c=(L,blotch=1)=>({L,a:0,b:0,blotch}),shot=(L,model,extra={})=>({measured:{wall:{photo:c(50),model:c(L),empty:0},...extra},corners:[{camera:.1,model},{camera:.3,model:1}]});
  const got=errors({x:{before:shot(60,null,{sky:{photo:c(50),model:c(50),empty:.5}}),after:shot(53,.4,{sky:{photo:c(50),model:c(90),empty:0}})}});
  assert.deepEqual([got.colour.n,got.colour.before,got.colour.after],[1,10,3]);
  assert.deepEqual([got.corners.n,got.corners.both,got.corners.before,got.corners.missing],[2,1,1,{before:1,after:0}]);
  assert.deepEqual(errors({x:{before:{measured:{},corners:[]},after:{measured:{},corners:[]}}}),{colour:null,corners:null});
});

test("a corner that stands elsewhere on the model shows on the picture",async()=>{
  const {THREE:T}=await atlasContext(),camera=new T.PerspectiveCamera(90,2,.1,100);camera.updateMatrixWorld();
  const model=new T.Group(),box=new T.Mesh(new T.BoxGeometry(2,2,2));box.position.set(0,0,-11);model.add(box);
  const many=new T.InstancedMesh(new T.BoxGeometry(2,2,2),undefined,1);many.setMatrixAt(0,new T.Matrix4().makeTranslation(5.5,0,-11));model.add(many);model.updateMatrixWorld(true);
  // Ninety degrees up and down, ten metres away, twice as wide as high: 40 m across, so half a metre is 1.25%.
  const [exact,moved,none]=corners(T,model,camera,[[1,1,-10,.525,.45],[6,1,-10,.65,.45],[-8,1,-10,.3,.45]]);
  assert(exact.camera<1e-6&&exact.model<1e-6);assert(moved.camera<1e-6&&Math.abs(moved.model-1.25)<1e-6,JSON.stringify(moved));assert.equal(none.model,null);
});
