// The feature sheet, the street comparison and the ledger (tools/plan.mjs, street.mjs, ledger.mjs).
import assert from "node:assert/strict";
import test from "node:test";
import {readFile,readdir} from "node:fs/promises";
import {ledgerProblems} from "./ledger.mjs";
import {oldForm} from "./notes.mjs";
import {hasSheet,needsBlender,readSheet,sheetProblems} from "./plan.mjs";
import {answerProblems,summary,viewProblems} from "./street.mjs";

const at=file=>readFile(new URL("../"+file,import.meta.url),"utf8"),photo=n=>`[202${n}-05](https://example.org/${n})`;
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

test("the list of notes from before the feature sheet only shrinks",()=>assert(oldForm.size<=125));

const view=(n,over={})=>({eye:[0,1.6,n],to:[0,3,0],file:n+".jpg",date:"2025-01",page:"https://example.org/"+n,...over});
const spec={district:"central-west",views:{a:view(1),b:view(2),c:view(3),d:{eye:[0,1,0],to:[1,1,1]}}};
test("street views need three dated photographs, and the answer a score for each",()=>{
  assert.deepEqual(viewProblems(spec),[]);
  assert.match(viewProblems({...spec,views:{a:view(1),b:view(2)}}).join(),/at least 3/);
  assert.match(viewProblems({...spec,views:{...spec.views,a:view(1,{date:"去年"})}}).join(),/^a: a photograph/);
  const answer={reviewer:"x",views:{a:{likeness:3},b:{likeness:4},c:{likeness:3}},findings:[{severity:"severe",cause:"misread",real:"1",model:"2",fix:"3"}]};
  assert.deepEqual(answerProblems(spec,answer),[]);
  assert.deepEqual(summary(spec,answer),{likeness:3.3,review:{severe:1,moderate:0,minor:0},causes:{misread:1}});
  assert.equal(answerProblems(spec,{...answer,views:{a:{likeness:9}}}).length,3);
});
// CI cannot see the photographs, so it holds a finished street to its record: the sheet with its results, a view
// for the photograph of everything only this street has, and a review with a score.
const streetProblems=(text,views,entry)=>{
  const pages=new Set(Object.values(views?.views??{}).map(v=>v.page)),out=sheetProblems(text,{kind:"district",done:true});
  for(const r of readSheet(text))if(r.own&&!r.photos.some(p=>pages.has(p)))out.push(`★ ${r.feature}: no view compares its photograph`);
  if(!entry?.reviews?.length||!(entry.likeness>=1))out.push("no review with a likeness in studio/ledger.json");
  return out;
};
test("a street with a feature sheet has been compared, reviewed and scored",async()=>{
  const text=sheet(),views={views:Object.fromEntries([1,2,3].map(n=>[n,view(n,{page:`https://example.org/${n}`})]))},entry={likeness:3,reviews:[{}]};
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
  assert.match(ledgerProblems([{...list[0],lessons:[]}]).join(),/needs a lesson/);
});
