// The feature sheet, the street comparison and the ledger (tools/plan.mjs, street.mjs, ledger.mjs).
import assert from "node:assert/strict";
import test from "node:test";
import {readFile,readdir} from "node:fs/promises";
import {ledgerProblems} from "./ledger.mjs";
import {oldForm} from "./notes.mjs";
import {hasSheet,needsBlender,readSheet,sheetProblems} from "./plan.mjs";
import {answerProblems,areaProblems,groundProblems,indoors,solveCamera,summary,viewProblems} from "./street.mjs";

const at=file=>readFile(new URL("../"+file,import.meta.url),"utf8"),read=at,photo=n=>`[202${n}-05](https://example.org/${n})`;
const row=(...c)=>`| ${c.join(" | ")} |`;
const good=[["★ 圓窗","直徑 1.8 米，每層 24 個",photo(1),"照片","CanvasTexture","符合"],["★ 塔冠","三級退台，頂層收窄 4 米",photo(2),"照片","參數幾何","近似：退台少半級"],
  ["★ 大門","黑色石框，兩扇銅門",photo(3),"照片","Blender：門","符合"],["高度","總高 178.5 米，52 層","https://example.org/h","量度","參數","符合"],
  ["開間","正面 7 間，每間 7.2 米","npm run outline","量度","參數","符合"],["行人路","闊 3.5 米","https://example.org/o","量度","街面","符合"],
  ["牆面","淺灰鋁板，板縫清楚",photo(1),"照片","weather","符合"],["天台","兩組水箱","附近同類樓的天台都是這樣","推斷","共用","未做：沒有航拍"]];
const sheet=(list=good)=>`# x\n\n## 特徵表\n\n${row("特徵","必須做到","出處","依據","做法","結果")}\n${row(..."------".split(""))}\n${list.map(r=>row(...r)).join("\n")}\n\n## 現況\n`;
const change=(i,k,v)=>sheet(good.map((r,n)=>n===i?r.map((c,m)=>m===k?v:c):r));

test("a sheet with sizes, dated photographs and features of its own passes",()=>{
  assert(hasSheet(sheet())&&!hasSheet("# x"));
  assert.deepEqual(sheetProblems(sheet(),{done:true}),[]);
  assert.deepEqual(needsBlender(sheet()),["大門"]);
  assert.equal(readSheet(sheet()).filter(r=>r.own).length,3);
  const link="https://example.org/File:East_(2015)_(cropped).jpg";
  assert.match(JSON.stringify(readSheet(sheet(good.map((r,i)=>i?r:r.with(2,`[2015-11](${link})`))))[0].photos),/cropped\).jpg"/);
});

test("what cannot be checked, or is only assumed, stops the work before it starts",()=>{
  for(const [i,k,v,why] of [[0,1,"按照片",/cannot be checked/],[3,1,"很高的大樓",/number with its unit/],[0,2,"我記得",/\[YYYY-MM\]/],[1,3,"推斷",/cannot be a guess/],
    [3,2,"官方資料",/where the measurement/],[7,2,"常見",/rests on/],[6,1,"待填",/fill in/],[0,3,"印象",/依據 is/]])
    assert.match(sheetProblems(change(i,k,v)).join("\n"),why);
  assert.match(sheetProblems(sheet(good.slice(1))).join("\n"),/7 rows[\s\S]*2 features/);
  assert.deepEqual(sheetProblems(change(0,5,"待核")),[]);
  assert.match(sheetProblems(change(0,5,"待核"),{done:true}).join("\n"),/結果 is empty/);
  assert.match(sheetProblems(change(0,5,"未做：來不及做"),{done:true}).join("\n"),/know the place by/);
});

test("the templates hold a sheet that still has to be filled in",async()=>{
  for(const [file,kind] of [["landmark","landmark"],["district","district"]]){
    const text=await at(`studio/templates/${file}.md`);
    assert(readSheet(text).length>=6&&sheetProblems(text,{kind}).length>5,file);
  }
});

test("the list of notes from before the feature sheet only shrinks",async()=>{
  assert(oldForm.size<=122);
  const remade=[];for(const id of oldForm) if(/^## 特徵表/m.test(await at(`studio/landmarks/${id}.md`).catch(()=>""))) remade.push(id);
  assert.deepEqual(remade,[],"these notes have a feature sheet now; take them out of tools/old-form.json");
});

const view=(n,over={})=>({eye:[0,1.6,n],to:[0,3,0],file:n+".jpg",date:"2025-01",page:"https://example.org/"+n,...over});
const spec={district:"central-west",views:{a:view(1),b:view(2),c:view(3),d:{eye:[0,1,0],to:[1,1,1]}}};
test("street views need three dated photographs, and the answer a list of differences",()=>{
  assert.deepEqual(viewProblems(spec),[]);
  assert.match(viewProblems({...spec,views:{a:view(1),b:view(2)}}).join(),/at least 3/);
  assert.match(viewProblems({...spec,views:{...spec.views,a:view(1,{date:"去年"})}}).join(),/^a: a photograph/);
  const answer={reviewer:"x",findings:[{severity:"severe",cause:"misread",real:"1",model:"2",fix:"3"}]};
  assert.deepEqual(answerProblems(answer),[]);
  assert.deepEqual(summary(answer),{review:{severe:1,moderate:0,minor:0},causes:{misread:1}});
  assert.equal(answerProblems({findings:[{severity:"bad"}]}).length,2);assert.match(answerProblems({reviewer:"x"}).join(),/findings/);
});
test("a street agrees with what was measured, and nothing stands in the road",async()=>{
  const at=(s,d)=>[s,-d],streets=[{half:3,trace:[[-10,0,0],[60,0,0]]}],wall=d=>[[-10,-d],[60,-d],[60,-d*3],[-10,-d*3]],buildings=[wall(6),wall(-5)];
  const across=[0,20,40].map(s=>[s,6,3,-3,-5,"衛星圖"]),note=change(0,1,"垃圾桶直徑 0.5 米"),site=stands=>({at,streets,buildings,stands});
  assert.deepEqual(groundProblems({across},site([["bin",10,4]]),note),[]);
  assert.match(groundProblems({across},site([["bin",10,1]]),note).join(),/2\.0 m into the carriageway/);
  assert.match(groundProblems({across},site([["bin",10,7]]),note).join(),/inside a building/);
  const bay=[[0,-9],[20,-9],[20,9],[0,9]];
  assert.match(groundProblems({across},{...site([["bin",10,4]]),tar:[bay]},note).join(),/in a bay of asphalt/);
  for(const d of [1,4])assert.deepEqual(groundProblems({across},{...site([["bin",10,d]]),tar:[bay],raised:()=>true},note),[],"on an island with a kerb");
  assert.match(groundProblems({across},site([["lamp",10,4]]),note).join(),/燈柱: no row/);
  assert.match(groundProblems({across:across.map(r=>r.with(2,2.2))},site([]),note).join(),/odd kerb is at 3\.0, measured 2\.2/);
  assert.match(groundProblems({across:across.map(r=>r.with(1,9))},site([]),note).join(),/odd wall is not at 9\.0/);
  assert.match(groundProblems(undefined,site([]),note).join(),/measure the street first/);
  const house=[[7,0,20,6,0,"","","",[[0,0,100,0,100,100,0,100]]]],eye=p=>indoors({a:{eye:p}},house).length;
  assert.deepEqual([eye([5,1.6,5]),eye([5,25,5]),eye([5,1.6,9.8]),eye([5,1.6,12])],[1,0,0,0],"cameras in, over, at the wall of and beside a house");
  for(const f of (await readdir(new URL("../studio/districts/",import.meta.url))).filter(f=>f.endsWith(".views.json"))){const spec=JSON.parse(await read("studio/districts/"+f));assert.deepEqual(await areaProblems(spec,await read(`studio/districts/${spec.district}.md`).catch(()=>"")),[],f);}
});
test("a camera is solved from marks and tells when one of them is wrong",()=>{
  const cam=[2,1,.4,.2,.02,1100],[W,H]=[1500,1125],see=([a,b,h])=>{const [s,d,y,p,r,f]=cam,x=a-s,z=b-d,v=h-1.6,fwd=x*Math.cos(y)+z*Math.sin(y),left=z*Math.cos(y)-x*Math.sin(y),deep=fwd*Math.cos(p)+v*Math.sin(p),up=v*Math.cos(p)-fwd*Math.sin(p),q=-left/deep*f,w=-up/deep*f;return [a,b,h,W/2+q*Math.cos(r)-w*Math.sin(r),H/2+q*Math.sin(r)+w*Math.cos(r)];};
  const marks=[[14,2,0],[14,2,9],[18,12,5],[25,5,14],[16,8,0],[22,14,11]].map(see),got=solveCamera(marks,[W,H]);
  assert(Math.hypot(got.s-2,got.d-1)<.05&&got.off<1,JSON.stringify([got.s,got.d,got.off]));
  const foot=got.ground(...see([12,5,0]).slice(3));assert(Math.hypot(foot[0]-12,foot[1]-5)<.1);
  assert(solveCamera(marks.with(2,[...marks[2].slice(0,3),marks[2][3]+150,marks[2][4]]),[W,H]).off>90,"a wrong mark shows");
  assert.equal(solveCamera(marks.slice(0,4),[W,H])?.off??Infinity,Infinity,"four marks prove nothing");
});
// CI cannot see the photographs, so it holds a finished street to its record: the sheet with its results, a view
// for the photograph of everything only this street has, and a review.
const streetProblems=(text,views,entry)=>{
  const pages=new Set(Object.values(views?.views??{}).map(v=>v.page)),out=sheetProblems(text,{kind:"district",done:true});
  for(const r of readSheet(text))if(r.own&&!r.photos.some(p=>pages.has(p)))out.push(`★ ${r.feature}: no view compares its photograph`);
  if(!entry?.reviews?.length)out.push("no review in studio/ledger.json");
  return out;
};
test("a street with a feature sheet has been compared and reviewed",async()=>{
  const text=sheet(),views={views:Object.fromEntries([1,2,3].map(n=>[n,view(n,{page:`https://example.org/${n}`})]))},entry={reviews:[{}]};
  assert.deepEqual(streetProblems(text,views,entry),[]);
  assert.match(streetProblems(text,{views:{}},entry).join(),/no view compares/);
  assert.match(streetProblems(text,views,undefined).join(),/no review/);
  const list=JSON.parse(await at("studio/ledger.json"));
  for(const f of (await readdir(new URL("../studio/districts/",import.meta.url))).filter(f=>f.endsWith(".md"))){
    const id=f.slice(0,-3),note=await at("studio/districts/"+f);
    if(hasSheet(note))assert.deepEqual(streetProblems(note,JSON.parse(await at(`studio/districts/${id}.views.json`).catch(()=>"{}")),list.find(e=>e.id===id)),[],id);
  }
});
test("kept street views and the ledger are usable",async()=>{
  for(const f of (await readdir(new URL("../studio/districts/",import.meta.url))).filter(f=>f.endsWith(".views.json")))assert.deepEqual(viewProblems(JSON.parse(await at("studio/districts/"+f))),[],f);
  const list=JSON.parse(await at("studio/ledger.json"));
  assert.deepEqual(ledgerProblems(list),[]);
  const {likeness,...entry}=list[0];assert.deepEqual(ledgerProblems([entry]),[],"new entries have no score");
  assert.match(ledgerProblems([{...list[0],lessons:[]}]).join(),/shared part or a check/);
});
