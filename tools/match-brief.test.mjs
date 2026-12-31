import test from "node:test";
import assert from "node:assert/strict";
import {mkdtemp,readFile,rm,writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import path from "node:path";
import {applyAnswer,briefText,layOut,officialProblem,section} from "./match-brief.mjs";
import {aspects} from "./match-core.mjs";

const guide=file=>readFile(new URL("../studio/"+file,import.meta.url),"utf8");
const all=(v={verdict:"pass",photo:"01.jpg",why:"一致"})=>Object.fromEntries(Object.keys(aspects).map(a=>[a,v]));
const finding=(extra={})=>({aspect:"masonry",part:"外牆",photo:"01.jpg",real:"青磚",model:"白牆",severity:"moderate",fix:"換材質",...extra});
const record=(round,findings=[])=>({id:"x",state:"2026-01",round,builder:"建模者",colours:[{what:"磚",from:"#111111",to:"#222222",gap:"太亮",model:"k"}],
  photos:{"01.jpg":{relevant:round>1||undefined,hint:{at:[1,2,3]},solved:{round,matched:false}},"02.jpg":{solved:{round}}},
  signs:{"油麻地":{seen:null},"茶餐廳":round>1?{seen:true,photo:"01.jpg"}:{seen:null}},findings,
  reviews:Array.from({length:round},(_,i)=>({round:i+1,model:"k",reviewer:i+1<round?"甲":"",verdicts:i+1<round?all():{far:{...all().far,from:1}}}))});

test("the brief holds what this round asks and nothing of the other round",async()=>{
  const prompt=await guide("prompts/photo-match-reviewer.md"),standard=section(await guide("QUALITY.md"),"## 通用標準"),place={id:"x",name:"某樓"};
  const one=briefText({place,match:record(1),prompt,standard,pages:["contact.jpg"]});
  assert(one.includes("### 第一輪")&&one.includes("## 通用標準")&&!one.includes("### 第二輪起")&&!one.includes("要核對的差異\n"));
  const two=briefText({place,match:record(2,[finding({status:"confirmed"}),finding({status:"addressed",part:"屋頂"})]),prompt,standard,pages:["page-r2-1.jpg"]});
  assert(two.includes("### 第二輪起")&&!two.includes("## 通用標準")&&two.includes("| 2 | masonry | 屋頂 |")&&!two.includes("| 1 | masonry"));
  assert(two.includes("「油麻地」")&&!two.includes("「茶餐廳」"),"only wording nobody has looked for");
  assert(two.includes("#111111 → #222222")&&two.includes("`severe`")&&!two.includes("`far` 地圖遠看"));
  assert(two.length<one.length);
  assert.throws(()=>section("# a","## b"),/missing/);
  const official=briefText({place,match:record(1),prompt,standard,pages:["contact.jpg"],faces:["front.jpg","roof.jpg"]});
  assert(official.includes("`shots/x/faces/`")&&official.includes("`front.jpg`、`roof.jpg`")&&!one.includes("/faces/"));
});

test("no first review without the official model beside this version of ours",()=>{
  assert.match(officialProblem("x",0,5),/before going on.*ruler -- x --faces/);
  assert.match(officialProblem("x",4,5),/older model/);
  assert.equal(officialProblem("x",6,5),null);
});

test("an answer goes into the record without touching cameras or colours",()=>{
  const m=record(1),next=applyAnswer(m,{reviewer:"乙",photos:{relevant:["01.jpg"],irrelevant:["02.jpg"]},
    signs:{seen:{"01.jpg":["油麻地"]},unseen:{"茶餐廳":"另一間店"}},verdicts:all(),findings:[finding()]},"k");
  assert.deepEqual([next.photos["01.jpg"].relevant,next.photos["02.jpg"].relevant,next.photos["01.jpg"].hint],[true,false,{at:[1,2,3]}]);
  assert.deepEqual(next.signs,{"油麻地":{seen:true,photo:"01.jpg"},"茶餐廳":{seen:false,why:"另一間店"}});
  assert.deepEqual([next.findings[0].raised,next.findings[0].status,next.reviews[0].reviewer,next.colours.length],[1,"open","乙",1]);
  assert.equal(m.reviews[0].reviewer,"","the record handed in is left alone");
  assert.throws(()=>applyAnswer(next,{reviewer:"丙"},"k"),/already has an answer/);
  assert.throws(()=>applyAnswer(m,{reviewer:"乙"},"other"),/model has changed/);
  assert(applyAnswer({...m,sheet:true},{reviewer:"乙",verdicts:all(),findings:[finding()]},"k"),"no score is asked for");
});

test("a later answer settles every difference it was asked about",()=>{
  const m=record(2,[finding({status:"addressed"}),finding({status:"addressed"}),finding({status:"confirmed",confirmed:1})]),{far,...rest}=all();
  const next=applyAnswer(m,{reviewer:"乙",confirmed:[1],open:{2:{model:"還是白",severity:"minor"}},verdicts:rest},"k");
  assert.deepEqual(next.findings.map(f=>f.status),["confirmed","open","confirmed"]);
  assert.deepEqual([next.findings[0].confirmed,next.findings[1].model,next.findings[1].severity,next.findings[1].fix,next.reviews[1].verdicts.far.from],[2,"還是白","minor","換材質",1]);
  for(const [answer,said] of [[{confirmed:[1],verdicts:rest},/Not answered: #2/],[{confirmed:[1,2],open:{2:"x"},verdicts:rest},/both confirmed and open/],
    [{confirmed:[1,2,9],verdicts:rest},/no such difference/],[{confirmed:[1,2]},/missing/],[{confirmed:[1,2],verdicts:rest,signs:{seen:{"01.jpg":["沒有的字"]}}},/not on the model/]])
    assert.throws(()=>applyAnswer(m,{reviewer:"乙",...answer},"k"),said);
});

test("pictures of one round share a few pages, with the last look beside them",async()=>{
  const dir=await mkdtemp(path.join(tmpdir(),"bhk-pages-"));
  try{
    const m=record(3,[finding({status:"addressed"})]);m.photos={};
    for(let i=1;i<=5;i++){m.photos[`0${i}.jpg`]={solved:{round:i===5?2:3}};await writeFile(path.join(dir,`0${i}-r3.jpg`),"");}
    for(const f of ["01-r1.jpg","eye-street-r3.jpg","eye-street-r2.jpg","eye-near-r3.jpg"])await writeFile(path.join(dir,f),"");
    m.photos["06.jpg"]={solved:{round:3,beside:true}};await writeFile(path.join(dir,"06-r3.jpg"),"");   // taken again, not on a page
    const pages=await layOut(dir,m);
    assert.deepEqual(pages.map(p=>[p.file,p.kind,p.items.length]),[["page-r3-1.jpg","rows",4],["page-r3-2.jpg","eyes",2],["page-r3-3.jpg","eyes",1]]);
    assert.deepEqual([pages[0].items[0].before,pages[0].items[0].title,pages[0].items[1].before],["01-r1.jpg","01.jpg · 差異 #1",undefined]);
  }finally{await rm(dir,{recursive:true,force:true});}
});

test("the brief gives a reviewer cameras to start from",async()=>{
  const prompt=await guide("prompts/photo-match-reviewer.md"),m=record(2,[finding({status:"addressed"})]);
  m.photos["01.jpg"].hint={at:[1.26,1.6,3],to:[0,2,0],fov:64.6};
  const text=briefText({place:{id:"x",name:"某樓"},match:m,prompt,standard:"",pages:["p"]});
  assert(text.includes('01.jpg：{"at":[1.3,1.6,3],"to":[0,2,0],"fov":65}'));
});
