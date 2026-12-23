import test from "node:test";
import assert from "node:assert/strict";
import {blankMatch,checkMatch,dateKey,edgeMap,edgeScore,modelEdges,noteSection,readDiffs,search,stale,withSection} from "./match-core.mjs";

// A synthetic photograph: a light box with a darker inner panel on a dark ground, plus a
// distracting post and some grain, as any photograph has. The "model" is the same box rendered as depth: the panel stands a metre
// in front, so it has a depth edge as the real one has a colour edge.
const W=96,H=72;
function photo([cx,cy,size]){
  const data=new Uint8ClampedArray(W*H*4);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=(y*W+x)*4,inBox=Math.abs(x-cx)<=size&&Math.abs(y-cy)<=size*.7,inPanel=Math.abs(x-cx)<=size*.4&&Math.abs(y-cy)<=size*.3;
    const grain=((x*7919+y*104729)%23)-11,v=inPanel?120:inBox?210:40,post=x>=91&&x<=92;
    data[i]=data[i+1]=data[i+2]=(post?200:v)+grain;data[i+3]=255;
  }
  return {width:W,height:H,data};
}
function depth([cx,cy,size]){
  const data=new Uint8ClampedArray(W*H*4);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=(y*W+x)*4;
    if(!(Math.abs(x-cx)<=size&&Math.abs(y-cy)<=size*.7))continue;
    const metres=Math.abs(x-cx)<=size*.4&&Math.abs(y-cy)<=size*.3?19:20,v=Math.round(metres/400*65535);
    data[i]=v>>8;data[i+1]=v&255;data[i+3]=255;
  }
  return {width:W,height:H,data};
}
const truth=[46,36,22],edges=edgeMap(photo(truth)),score=(p,sigma=2.5)=>edgeScore(edges,modelEdges(depth(p)),sigma).score;

test("the camera score prefers the aligned model to a shifted, a shrunken or a tiny one",()=>{
  const aligned=score(truth),shifted=score([52,36,22]),smaller=score([46,36,17]),tiny=score([46,36,2]);
  assert(aligned>.8,`aligned ${aligned}`);
  assert(aligned>shifted+.2&&aligned>smaller+.2,`aligned ${aligned}, shifted ${shifted}, smaller ${smaller}`);
  assert.equal(tiny,0);
  assert.equal(score([46,36,60]),0,"a model that fills the whole frame scores nothing");
});

test("the depth outline keeps creases and drops centimetre relief",()=>{
  const e=modelEdges(depth(truth)).edges.data,at=(x,y)=>e[y*W+x];
  assert.equal(at(46-22,36),1,"outline");
  assert.equal(at(Math.round(46-22*.4),36),1,"panel in front of the wall");
  assert.equal(at(46,36),0,"inside the panel");
});

test("the coarse-to-fine search refines a camera that starts a few pixels off",async()=>{
  // As tools/match.mjs does: a wide tolerance first, then the strict one from the best few.
  const starts=[[42,33,19],[50,39,25],[30,20,10]],bounds=[[0,W],[0,H],[4,40]];
  const coarse=await search(p=>score(p,7),{starts,steps:[4,4,4],bounds,keep:3,halvings:2,maxEvals:300});
  const fine=await search(p=>score(p),{starts:coarse.refined.map(r=>r.params),steps:[2,2,2],bounds,keep:3,halvings:3,maxEvals:200});
  assert(fine.params.every((v,i)=>Math.abs(v-truth[i])<=1.5),`found ${fine.params}`);
  assert(coarse.evals<=300&&fine.evals<=200&&coarse.refined.length===3);
});

const index=[
  {file:"01.jpg",taken:"2025-11-15",page:"https://commons.wikimedia.org/wiki/File:A.jpg"},
  {file:"02.jpg",taken:"Taken on 3 July 2007",page:"https://commons.wikimedia.org/wiki/File:B.jpg"},
  {file:"03.jpg",taken:"",page:"https://commons.wikimedia.org/wiki/File:C.jpg"}];
const files=index.map(p=>p.file);
const finding=(over={})=>({aspect:"materials",part:"屋瓦",photo:"01.jpg",real:"灰綠色、有風化",model:"飽和的翠綠色",severity:"moderate",fix:"降低飽和度並加風化",status:"open",...over});

test("dates from Commons become sortable keys, and old photographs are flagged",()=>{
  assert.equal(dateKey("2025-11-15 10:02"),"2025-11-15");
  assert.equal(dateKey("Taken on 3 July 2007"),"2007");
  assert.equal(dateKey("unknown"),"");
  assert(stale("2007-10-06","2025-11")&&!stale("2024-01-01","2025-11")&&!stale("","2025"));
  const m=blankMatch("place",index);
  assert.equal(m.state,"2025-11");assert.equal(m.round,1);assert.equal(m.photos["02.jpg"].relevant,null);
});

test("match.json validation names each problem",()=>{
  const ok={...blankMatch("place",index),findings:[finding()]};
  assert.deepEqual(checkMatch(ok,files),[]);
  const bad=(change,pattern)=>{
    const m=structuredClone(ok);change(m);
    const problems=checkMatch(m,files);
    assert(problems.some(p=>pattern.test(p)),`${pattern} not in ${JSON.stringify(problems)}`);
  };
  bad(m=>{m.state="Nov 2025";},/^state/);
  bad(m=>{m.round=0;},/^round/);
  bad(m=>{m.photos["09.jpg"]={relevant:true};},/09\.jpg: no such/);
  bad(m=>{m.photos["01.jpg"].relevant="yes";},/relevant: true, false or null/);
  bad(m=>{m.photos["01.jpg"].hint={bearing:40};},/bearing and distance go together/);
  bad(m=>{m.photos["01.jpg"].hint={angle:40};},/hint/);
  bad(m=>{m.findings[0].aspect="colour";},/aspect/);
  bad(m=>{m.findings[0].photo="02.jpg";m.photos["02.jpg"].relevant=false;},/marked not relevant/);
  bad(m=>{m.findings[0].real="綠";},/real/);
  bad(m=>{m.findings[0].severity="high";},/severity/);
  bad(m=>{m.findings[0].status="kept";},/reason/);
  bad(m=>{Object.assign(m.findings[0],{severity:"severe",status:"kept",reason:"臨時"});},/severe finding cannot be kept/);
  bad(m=>{delete m.findings[0].fix;},/fix/);
  const hinted=structuredClone(ok);hinted.photos["03.jpg"].hint={view:"courtyard"};hinted.photos["01.jpg"].hint={bearing:40,distance:20,eye:1.6};
  assert.deepEqual(checkMatch(hinted,files),[]);
});

const note=findings=>{
  const m={...blankMatch("place",index),reviewer:"獨立複核者",findings};
  return m;
};
const text="# 地方\n\n## 交付複核\n\n內容\n\n## 空間抽查\n\n表\n";

test("the 差異清單 written to the note reads back, and replaces itself in place",()=>{
  const m={...note([finding({status:"fixed"}),finding({aspect:"context",part:"竹棚",photo:"02.jpg",severity:"minor",status:"kept",reason:"臨時工程"})]),round:2};
  const once=withSection(text,noteSection(m,index));
  assert(once.indexOf("## 差異清單")<once.indexOf("## 空間抽查"),"before the spatial checks");
  assert(!/shots\/|\/Users\/|\.jpg\)/.test(noteSection(m,index).replace(/File:[A-Z]\.jpg/g,"")),"no local paths or files");
  assert.deepEqual(readDiffs(once),{rounds:2,rows:2,fixed:1});
  const twice=withSection(once,noteSection({...m,round:3},index));
  assert.equal(twice.match(/## 差異清單/g).length,1);
  assert.equal(readDiffs(twice).rounds,3);
});

test("the structural check fails open severe items, missing dates and missing rounds",()=>{
  const read=m=>readDiffs(withSection(text,noteSection(m,index)));
  assert.throws(()=>readDiffs(text),/Missing ## 差異清單/);
  assert.throws(()=>read(note([])),/no rows/);
  assert.throws(()=>read(note([finding({severity:"severe"})])),/must be fixed/);
  assert.throws(()=>read(note([finding()])),/一般 difference/);
  assert.throws(()=>read(note([finding({status:"fixed"})])),/對照輪數 2/);
  assert.throws(()=>read({...note([finding({severity:"minor"})]),reviewer:""}),/複核者/);
  assert.throws(()=>read(note([finding({severity:"minor",photo:"03.jpg"})])),/date/);
  const section=noteSection(note([finding({severity:"minor"})]),index);
  assert.throws(()=>readDiffs(withSection(text,section.replace("對照輪數 1","對照輪數"))),/對照輪數/);
  assert.throws(()=>readDiffs(withSection(text,section.replace("實景狀態 2025-11","實景狀態 最近"))),/實景狀態/);
  assert.throws(()=>readDiffs(withSection(text,section.replace("材質與顏色","顏色"))),/unknown 項目/);
  assert.deepEqual(readDiffs(withSection(text,section)),{rounds:1,rows:1,fixed:0});
});

test("the photo-match exemption list only shrinks and holds no revised model",async()=>{
  const {loadRegistry}=await import("./registry.mjs");
  const {matchBaseline,needsMatch,version}=await import("./quality.mjs");
  const places=await loadRegistry(),ids=Object.keys(matchBaseline);
  assert(ids.length<=11,"Models reviewed before the photo match was added may leave this list, never join it.");
  for(const id of ids){
    const place=places.find(p=>p.id===id);
    assert(place,`${id} is not a place any more; remove it from tools/match-baseline.json.`);
    assert.equal(matchBaseline[id],await version(place),`${id} has changed since; remove it from tools/match-baseline.json and add a 差異清單 to its note.`);
  }
  assert(needsMatch("new-place","any")&&needsMatch(ids[0],"revised")&&!needsMatch(ids[0],matchBaseline[ids[0]]));
});
