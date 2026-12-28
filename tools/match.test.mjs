import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {aspects,blankMatch,checkMatch,citedFiles,dateKey,edgeMap,edgeScore,likely,modelEdges,noteSection,openRound,openSigns,outdated,photosFor,readDiffs,recurring,resized,search,stale,takenOn,unjudged,upgradeMatch,verdicts,withSection,wording} from "./match-core.mjs";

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
const finding=(over={})=>({aspect:"masonry",part:"屋瓦",photo:"01.jpg",real:"灰綠色、有風化",model:"飽和的翠綠色",severity:"moderate",fix:"降低飽和度並加風化",raised:1,status:"open",...over});

test("dates from Commons become sortable keys, and old photographs are flagged",()=>{
  assert.equal(dateKey("2025-11-15 10:02"),"2025-11-15");
  assert.equal(dateKey("Taken on 3 July 2007"),"2007");
  assert.equal(dateKey("unknown"),"");
  assert.equal(dateKey(takenOn("Taken on 1 March 2015")),"2015");
  assert.equal(takenOn("2022-12-17 17:14:02"),"2022-12-17");
  assert(stale("2007-10-06","2025-11")&&!stale("2024-01-01","2025-11")&&!stale("","2025"));
  const m=blankMatch("place",index);
  assert.equal(m.state,"2025-11");assert.equal(m.round,1);assert.equal(m.photos["02.jpg"].relevant,null);
});

const key="0123456789abcdef0123",older="ffffffffffffffffffff";
const judged=(over={})=>({...Object.fromEntries(Object.keys(aspects).map(a=>[a,{verdict:"pass",photo:"01.jpg",why:"與照片一致"}])),
  interior:{verdict:"na",why:"外牆不透明，沒有開放的室內"},planting:{verdict:"unknown",why:"照片只拍到正面"},...over});
const review=(round,over={})=>({round,reviewer:`複核者 ${round}`,model:key,eye:{street:8,near:7,views:0},verdicts:judged(),...over});
const record=(findings,rounds=1,over={})=>({...blankMatch("place",index),builder:"建模者",round:rounds,
  reviews:Array.from({length:rounds},(_,i)=>review(i+1)),findings,...over});
const text="# 地方\n\n## 對照記錄\n\n內容\n\n## 空間抽查\n\n表\n";
const read=(m,now=key)=>readDiffs(withSection(text,noteSection(m,index)),now);

test("match.json validation names each problem",()=>{
  const ok=record([finding()],2);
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
  bad(m=>{m.photos["01.jpg"].hint={at:[1,2,3]};},/at and to go together/);
  bad(m=>{m.photos["01.jpg"].hint={at:[1,2,3],to:[1,2]};},/at and to go together/);
  bad(m=>{m.findings[0].aspect="colour";},/aspect/);
  bad(m=>{m.findings[0].photo="02.jpg";m.photos["02.jpg"].relevant=false;},/marked not relevant/);
  bad(m=>{m.findings[0].real="綠";},/real/);
  bad(m=>{m.findings[0].severity="high";},/severity/);
  bad(m=>{m.findings[0].status="kept";},/reason/);
  bad(m=>{Object.assign(m.findings[0],{severity:"severe",status:"kept",reason:"臨時"});},/severe finding cannot be kept/);
  bad(m=>{delete m.findings[0].fix;},/fix/);
  bad(m=>{delete m.findings[0].raised;},/raised/);
  bad(m=>{m.reviews[1].reviewer="建模者 ";},/built the model/);
  bad(m=>{m.reviews[0].round=2;},/one entry per round/);
  bad(m=>{m.reviews[1].verdicts.metal={verdict:"good",why:"很好"};},/verdict: pass, fail, na or unknown/);
  bad(m=>{delete m.reviews[1].verdicts.metal.photo;},/verdicts\.metal\.photo/);
  bad(m=>{m.reviews[1].verdicts.near={verdict:"na",why:"看不到"};},/every place is seen this way/);
  const hinted=structuredClone(ok);hinted.photos["03.jpg"].hint={view:"courtyard"};hinted.photos["01.jpg"].hint={bearing:40,distance:20,eye:1.6};
  assert.deepEqual(checkMatch(hinted,files),[]);
  hinted.photos["01.jpg"].hint={at:[10,1.6,-20],to:[0,8,0],fov:60,roll:1};
  assert.deepEqual(checkMatch(hinted,files),[]);
});

test("a builder cannot mark a difference as fixed: a later reviewer confirms it",()=>{
  // The old status, and a confirmation without a later reviewed round.
  assert(checkMatch(record([finding({status:"fixed"})]),files).some(p=>/does not say who judged it/.test(p)));
  assert(checkMatch(record([finding({status:"confirmed"})],2),files).some(p=>/confirmed: the later round/.test(p)));
  assert(checkMatch(record([finding({status:"confirmed",confirmed:1})],2),files).some(p=>/confirmed: the later round/.test(p)));
  assert(checkMatch(record([finding({status:"confirmed",confirmed:2})],2,{reviews:[review(1),review(2,{reviewer:""})]}),files).some(p=>/confirmed: the later round/.test(p)));
  assert.deepEqual(checkMatch(record([finding({status:"confirmed",confirmed:2})],2),files),[]);
  // In the public note the builder's claim does not pass either.
  for(const severity of ["severe","moderate"])assert.throws(()=>read(record([finding({severity,status:"addressed"})],2)),/only the builder says/);
  assert.throws(()=>read(record([finding({status:"confirmed",confirmed:2})],2,{reviews:[review(1),review(2,{reviewer:"建模者"})]})),/who built the model/);
  assert.throws(()=>read(record([finding({status:"confirmed",confirmed:3})],2)),/later round/);
  assert.equal(read(record([finding({severity:"severe",status:"confirmed",confirmed:2})],2)).fixed,1);
});

test("a review belongs to the model version it saw",()=>{
  const m=record([finding({severity:"minor"})]);
  assert.equal(read(m).rounds,1);
  assert.throws(()=>read(m,older),/reviewed model 0123456789abcdef0123, but the model is now f+.*set "round" to 2/);
  // Rendering a changed model over a finished review is refused; an open round follows the model.
  assert.throws(()=>openRound(structuredClone(m),older,{street:8}),/changed since round 1 was reviewed/);
  const next={...structuredClone(m),round:2};
  assert.equal(openRound(next,older,{street:8}).reviewer,"");
  openRound(next,key,{street:7});
  assert.deepEqual(next.reviews.map(r=>[r.round,r.model]),[[1,key],[2,key]]);
  assert.throws(()=>read(next),/round 2 names no 複核者/);
  // Pictures the round rests on have to show the same model; others may stay from an earlier round.
  m.photos["01.jpg"]={relevant:true,solved:{model:older}};m.photos["02.jpg"]={relevant:true,solved:{model:older}};
  assert.deepEqual(outdated(m),["01.jpg"]);
  m.photos["01.jpg"].solved.model=key;
  assert.deepEqual(outdated(m),[]);
});

test("a later round looks again only at what changed",()=>{
  const m=record([finding({photo:"01.jpg",status:"addressed"}),finding({aspect:"glass",photo:"02.jpg",severity:"minor"}),finding({aspect:"metal",photo:"03.jpg",severity:"severe"})]);
  m.reviews[0].verdicts.metal={verdict:"fail",why:"像白石膏"};
  for(const f of files)m.photos[f].relevant=true;
  assert.deepEqual(photosFor(m),files);
  m.round=2;
  // Unsettled differences; a minor one left alone does not ask for another look.
  assert.deepEqual(photosFor(m),["01.jpg","03.jpg"]);
  assert.deepEqual(photosFor(m,["glass"]).sort(),["01.jpg","02.jpg"]);
  assert.deepEqual(photosFor(m,["玻璃","03"]).sort(),files);
  assert.throws(()=>photosFor(m,["77"]),/neither a photograph/);
  const {verdicts:v}=openRound(m,older,{street:8});
  assert.deepEqual(Object.keys(aspects).filter(a=>!v[a]),["street","near","metal","masonry"]);
  assert.equal(v.glass.from,1);
  // The reviewer settles the changed items; the others say which round they come from.
  Object.assign(m.reviews[1],{reviewer:"複核者 2"});
  const fresh={verdict:"pass",photo:"01.jpg",why:"改好了"};
  Object.assign(v,{street:fresh,near:fresh,metal:fresh,masonry:fresh});
  for(const f of [m.findings[0],m.findings[2]])Object.assign(f,{status:"confirmed",confirmed:2,photo:"01.jpg"});
  assert.deepEqual(checkMatch(m,files),[]);
  assert(noteSection(m,index).includes("與照片一致（沿用第 1 輪）"));
  assert.equal(read(m,older).rounds,2);
  // Not looking is caught: the model changed after round 1, or a settled item kept its old verdict.
  assert.throws(()=>read({...m,round:1,reviews:m.reviews.slice(0,1)},older),/reviewed model/);
  for(const item of ["masonry","street"]){
    const lazy=structuredClone(m);lazy.reviews[1].verdicts[item]={...fresh,from:1};
    assert.equal(checkMatch(lazy,files).length,1,item);
    assert.throws(()=>read(lazy,older),/cannot stand|judged again in every round/);
  }
});

test("with a feature sheet a failed item is judged again as soon as its repair is claimed",()=>{
  const m={...record([finding({aspect:"glass",photo:"01.jpg",status:"addressed"}),finding({aspect:"metal",photo:"02.jpg",status:"open"}),finding({aspect:"masonry",photo:"03.jpg",status:"addressed"})]),sheet:true};
  for(const item of ["glass","metal"])m.reviews[0].verdicts[item]={verdict:"fail",why:"像實牆"};
  for(const f of files)m.photos[f].relevant=true;
  m.round=2;
  assert.deepEqual(photosFor(m),["01.jpg"]);
  const {verdicts:v}=openRound(m,older,{street:8});
  assert.deepEqual(Object.keys(aspects).filter(a=>!v[a]).sort(),["glass","near","street"]);
});

test("each item of the standard needs a verdict, and one that fails blocks delivery",()=>{
  const with_=over=>record([finding({severity:"minor"})],1,{reviews:[review(1,{verdicts:judged(over)})]});
  assert.deepEqual(read(with_({})).unknown,["綠植"]);
  assert.throws(()=>read(with_({metal:{verdict:"fail",why:"像白石膏"}})),/金屬: 不合格/);
  assert.throws(()=>read(with_({metal:undefined})),/金屬/);
  assert.throws(()=>read(with_({metal:{verdict:"pass",why:"很像"}})),/金屬: 合格 needs a linked, dated photograph/);
  assert.throws(()=>read(with_({metal:{verdict:"pass",photo:"03.jpg",why:"很像"}})),/金屬: 合格 needs a linked, dated photograph/);
  assert.throws(()=>read(with_({street:{verdict:"na",why:"沒有看"}})),/街上看: applies to every place/);
  assert.throws(()=>read(with_({masonry:{verdict:"na",why:"全玻璃"}})),/marked 不適用, yet a difference/);
  assert.throws(()=>read(record([finding({severity:"minor"})],1,{reviews:[review(1,{eye:{street:0,near:0,views:0}})]})),/standing height/);
});

test("the 差異清單 written to the note reads back, and replaces itself in place",()=>{
  const m=record([finding({status:"confirmed",confirmed:2}),finding({aspect:"context",part:"竹棚|北面",photo:"02.jpg",severity:"minor",status:"kept",reason:"臨時工程"})],2);
  const once=withSection(text,noteSection(m,index));
  assert(once.indexOf("## 差異清單")<once.indexOf("## 空間抽查"),"before the spatial checks");
  assert(!/shots\/|\/Users\/|\.jpg\)/.test(noteSection(m,index).replace(/File:[A-Z]\.jpg/g,"")),"no local paths or files");
  assert.deepEqual(readDiffs(once,key),{rounds:2,rows:2,fixed:1,claimed:0,unknown:["綠植"]});
  const twice=withSection(once,noteSection({...m,round:3,reviews:[...m.reviews,review(3)]},index));
  assert.equal(twice.match(/## 差異清單/g).length,1);
  assert.equal(readDiffs(twice,key).rounds,3);
});

test("the structural check fails open severe items, missing dates and names",()=>{
  assert.throws(()=>readDiffs(text,key),/Missing ## 差異清單/);
  assert.throws(()=>read(record([])),/no differences/);
  assert.throws(()=>read(record([finding({severity:"severe"})])),/must be fixed/);
  assert.throws(()=>read(record([finding()])),/一般 difference/);
  assert.throws(()=>read(record([finding({severity:"minor"})],1,{builder:""})),/建模者/);
  assert.throws(()=>read(record([finding({severity:"minor",photo:"03.jpg"})])),/date/);
  const section=noteSection(record([finding({severity:"minor"})]),index);
  assert.throws(()=>readDiffs(withSection(text,section.replace("實景狀態 2025-11","實景狀態 最近")),key),/實景狀態/);
  assert.throws(()=>readDiffs(withSection(text,section.replace("屋瓦 | 石材磚瓦","屋瓦 | 顏色")),key),/unknown 項目/);
});

test("records in the older form are converted, and an older note says how",()=>{
  const old={id:"place",state:"2025-11",round:2,reviewer:"複核者甲",photos:{"01.jpg":{relevant:true}},
    findings:[finding({aspect:"materials",part:"巨柱不鏽鋼",status:"fixed"}),finding({aspect:"detail",severity:"minor"})]};
  assert(upgradeMatch(old)&&!upgradeMatch(old));
  assert.deepEqual([old.round,old.reviews.length,old.findings[0].status,old.findings[0].aspect,old.findings[1].aspect],[3,2,"addressed","metal","near"]);
  assert.deepEqual(checkMatch(old,files),[]);
  assert.throws(()=>read({...old,builder:"建模者"}),/round 2 has no 模型版本/);
  openRound(old,key,{street:8});Object.assign(old.reviews[2],{reviewer:"複核者乙",verdicts:judged()});old.builder="建模者";
  assert.throws(()=>read(old),/only the builder says/);
  Object.assign(old.findings[0],{status:"confirmed",confirmed:3});
  assert.equal(read(old).rounds,3);
  const fresh={id:"place",state:"2025-11",round:1,reviewer:"",photos:{},findings:[]};
  upgradeMatch(fresh);assert.deepEqual([fresh.round,fresh.reviews],[1,[]]);
  const oldNote=text+"\n## 差異清單\n\n對照輪數 2\n實景狀態 2025-11\n複核者 甲\n\n| 部位 | 項目 |\n|---|---|\n| 牆 | 材質 |\n";
  assert.throws(()=>readDiffs(oldNote,key),/older form.*npm run match -- <id>/);
});

test("an item that fails at two places is put forward as a rule",()=>{
  const wrote=findings=>withSection(text,noteSection(record(findings),index));
  assert.deepEqual(recurring([["a",wrote([finding(),finding({aspect:"near"})])],["b",wrote([finding({severity:"severe"})])],["c",wrote([finding({severity:"minor",aspect:"near"})])],["d",text]]),
    [["石材磚瓦",["a","b"]]]);
});

test("the written standard and the reviewer's prompt cover the items the check asks for",async()=>{
  const at=file=>readFile(new URL("../studio/"+file,import.meta.url),"utf8");
  const standard=(await at("QUALITY.md")).split("## 通用標準")[1].split("\n## ")[0],prompt=await at("prompts/photo-match-reviewer.md");
  const listed=[...standard.matchAll(/^\| `(\w+)` ([^|]+?) \|/gm)].map(m=>[m[1],m[2]]);
  assert.deepEqual(listed,Object.entries(aspects));
  for(const word of [...Object.keys(verdicts),"confirmed","open"])assert(prompt.includes("`"+word+"`"),word);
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

test("a maintainer's waiver covers one version of one model and says when and why",async()=>{
  const {matchWaived,waived}=await import("./quality.mjs"),{classify}=await import("./scope.mjs");
  for(const [id,w] of Object.entries(matchWaived)){
    assert.match(w.model??"",/^[0-9a-f]{20}$/,id);assert.match(w.date??"",/^\d{4}-\d\d-\d\d$/,id);assert((w.why??"").length>=20,`${id}: say why.`);
  }
  const list={prince:{model:"a"}};
  assert(waived("prince","a",list)&&!waived("prince","b",list)&&!waived("pedder","a",list));
  assert.deepEqual(classify(["tools/match-waived.json"]).records,["tools/match-waived.json"]);
});

test("street photographs that name only the street are compared too, newest first",()=>{
  const street=(n,taken,distance=60)=>({file:`s${n}.jpg`,taken,found:"near",named:false,placed:true,distance});
  const photos=[{file:"a.jpg",named:true,taken:"2015"},{file:"b.jpg",found:"category",taken:"2018"},
    street(1,"2024-11-17"),street(2,"2024-11-17",400),{...street(3,"2024"),placed:false},
    ...Array.from({length:25},(_,i)=>street(10+i,"2010-01-01"))];
  const files=likely(photos,120).map(p=>p.file);
  assert.deepEqual(files.slice(0,3),["a.jpg","b.jpg","s1.jpg"]);
  assert(!files.includes("s2.jpg")&&!files.includes("s3.jpg"));
  assert.equal(files.length,22,"two about the place and at most twenty beside it");
  assert.deepEqual(unjudged({photos:{"a.jpg":{relevant:true},"b.jpg":{relevant:false},"c.jpg":{relevant:null},"d.jpg":{}}}),["c.jpg","d.jpg"]);
});

test("the wording on a model is put together from what is drawn on its textures",()=>{
  assert.deepEqual(wording([[0,"四 季 冰 室"],[1,"東"],[1,"匯"],[1,"坊"],[2,"油"],[3,"14"],[3,"EXIT"],[4,"四季冰室"],[4,"%"],[5,"凱運裝修 · 14"]]),
    ["四季冰室","東匯坊","EXIT","凱運裝修 · 14"]);
  const m={signs:{"四季冰室":{seen:true,photo:"01.jpg"},"舊招牌":{seen:false,why:"照片是另一間"}}};
  openSigns(m,["四季冰室","新招牌"]);
  assert.deepEqual(m.signs,{"四季冰室":{seen:true,photo:"01.jpg"},"新招牌":{seen:null}});
});

test("with a feature sheet one full review is enough, and what changed after it is said",()=>{
  const later="abcdefabcdefabcdefab",rough={date:"2026-12-27",photos:[1,2,3],changed:"塔樓收窄兩米"};
  const m=(over={},f={})=>({...record([finding({status:"addressed",...f})],1),sheet:true,rough,delivered:{model:later,why:"#1 屋瓦調暗"},...over});
  const note=m=>withSection(text,noteSection(m,index)),judge=(m,k=later)=>readDiffs(note(m),k,{sheet:true});
  assert.equal(judge(m()).claimed,1);
  assert.throws(()=>judge(m({rough:undefined})),/草模對照/);
  assert.throws(()=>judge(m({delivered:undefined})),/Say what changed/);
  assert.throws(()=>judge(m({delivered:{model:later,why:"小修"}})),/name the differences/);
  assert.throws(()=>judge(m({},{severity:"severe"})),/嚴重 difference must be fixed|only the builder says/);
  assert.throws(()=>judge(m({},{status:"open"})),/fix a 一般/);
  assert.throws(()=>readDiffs(note(m()),later),/is now/,"an older note still needs the next round");
});

test("a model that changed size since the review was not reviewed",()=>{
  assert(!resized([60,100,40],[60.4,100,40])&&!resized(undefined,[1,2,3]));
  assert(resized([60,100,40],[24,100,40]));
});

test("wording that no photograph or source shows stops delivery",()=>{
  const m=signs=>record([finding({severity:"minor"})],1,{signs});
  assert.equal(read(m({"雷生春":{seen:true,photo:"01.jpg"},"1931":{seen:false,source:"https://example.org/history"}})).rounds,1);
  assert.throws(()=>read(m({"百年粥店":{seen:false,why:"2024 年照片是另一間店"}})),/百年粥店.*no photograph/);
  assert.throws(()=>read(m({"百年粥店":{seen:null}})),/百年粥店/);
  assert(checkMatch(m({"百年粥店":{seen:true}}),files).some(p=>/signs.*photo/.test(p)));
  assert(checkMatch(m({"百年粥店":{seen:false}}),files).some(p=>/signs.*why/.test(p)));
  assert.deepEqual(checkMatch(m({"百年粥店":{seen:null}}),files),[]);
});

test("photographs cited in the notes are found by their Commons name", () => {
  const text=`| 正門 | https://commons.wikimedia.org/wiki/File:Langham_Place_Enterance_201907.jpg | 2019 |
[塔](https://commons.wikimedia.org/wiki/File:HK_-_Man_Mo_Temple_(2026)_-_IMG_01.jpg)、[again](https://commons.m.wikimedia.org/wiki/File:HK_-_Man_Mo_Temple_(2026)_-_IMG_01.jpg?uselang=zh)
"https://commons.wikimedia.org/wiki/File:%E4%B8%8A%E6%B5%B7%E8%A1%97_555.jpg", https://commons.wikimedia.org/wiki/Category:Langham_Place`;
  assert.deepEqual(citedFiles(text),["Langham Place Enterance 201907.jpg","HK - Man Mo Temple (2026) - IMG 01.jpg","上海街 555.jpg"]);
});

test("a cited photograph is compared even when it neither names the place nor was taken beside it", () => {
  const photos=[{file:"01.jpg",found:"near",distance:900,placed:true,taken:"2025-01-01"},{file:"02.jpg",found:"cited",distance:900,placed:true,taken:"2006-05"}];
  assert.deepEqual(likely(photos,60).map(p=>p.file),["02.jpg"]);
});

test("a large colour gap is corrected or explained",()=>{
  const row={what:"木柱",photo:"01.jpg",from:"#6e5645",to:"#793a26",gap:"太鮮豔：飽和度 38，照片 15",large:true,why:""};
  const with_=colours=>read(record([finding({severity:"minor"})],1,{colours}));
  assert.throws(()=>with_([row]),/量色 "木柱"/);
  assert.equal(with_([{...row,why:"照片在黃昏拍攝"}]).rounds,1);
  assert.equal(with_([{...row,large:false}]).rounds,1);
  assert.equal(with_(undefined).rounds,1);
});
