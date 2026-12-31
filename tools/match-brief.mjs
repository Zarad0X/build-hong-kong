// What a photo-match reviewer is handed, and how the answer gets back into match.json.
//
// A reviewer who opens forty pictures one by one, measures colours and reads the whole record spends most of
// the effort on finding things. So the pictures come laid out on a few pages and the text holds only what
// this round asks: npm run match -- <id> writes both, npm run match -- <id> --answer <file> takes the answer.
import assert from "node:assert/strict";
import {access} from "node:fs/promises";
import path from "node:path";
import {asked,aspects,severities} from "./match-core.mjs";

const extraLimit=8;
const numbers=list=>list.map(n=>`#${n}`).join("、");

// The heading's own text, down to the next heading of the same or a higher level.
export function section(text,heading){
  const lines=text.split("\n"),at=lines.findIndex(l=>l.trim()===heading);
  assert(at>=0,`"${heading}" is missing from the guide the brief is made of.`);
  const level=heading.match(/^#+/)[0].length;
  let end=lines.findIndex((l,i)=>i>at&&/^#+ /.test(l)&&l.match(/^#+/)[0].length<=level);
  if(end<0)end=lines.length;
  return lines.slice(at,end).join("\n").trim();
}

// Findings the builder says are fixed, or that were left open, with their numbers in match.json.
// With a feature sheet a later round is only about the severe ones: the rest is fixed or kept, and said so.
export const pending=match=>(match.findings??[]).map((f,i)=>({...f,n:i+1})).filter(f=>(f.status==="addressed"||f.status==="open")&&(!match.sheet||match.round===1||asked(match,f)));

// Why the rough comparison or the first round may not start yet: the elevations of the official 3D model beside ours are missing, or show an older model.
export const officialProblem=(id,drawn,built,how="")=>drawn>=built&&drawn?null:
  `${drawn?"The elevations beside the official 3D model show an older model":"Compare storeys, heights and every side with the official 3D model before going on"}: npm run ruler -- ${id} --faces. `+
  `Where there is nothing to compare with, say so: npm run match -- ${id} ${how}--no-official "<reason>".`;

export function briefText({place,match,prompt,standard,pages,faces=[]}){
  const first=match.round===1,review=match.reviews.find(r=>r.round===match.round),wait=pending(match);
  const judge=Object.keys(aspects).filter(a=>!review?.verdicts?.[a]);
  const signs=Object.entries(match.signs??{}).filter(([,s])=>first||s.seen==null).map(([t])=>t);
  const out=[`# ${place.name}（${place.id}）· 第 ${match.round} 輪複核`,"",
    `要表現的年月：${match.state}。資料都在 \`shots/${place.id}/match/\`。`,"",
    `**先看這幾頁，多數判斷已經夠用：** ${pages.map(p=>`\`${p}\``).join("、")}。`,
    `有懷疑才開單張原圖（\`<照片>-r${match.round}.jpg\`）或用 \`npm run match -- ${place.id} --look\` 換角度，合共不超過 ${extraLimit} 張。`+
    (first?"":"沒有列出的照片這一輪也拍了新圖，檔名一樣，引用之前先開來看。")+
    (faces.length?`\n\n**再看和地政總署三維模型並排的正視圖**（\`shots/${place.id}/faces/\`，有米尺）：${faces.map(f=>`\`${f}\``).join("、")}。逐面數層數和窗列，比高度、退縮、背面和屋頂。官方貼圖沒有日期，和有日期的照片不一致時以照片為準。\n\n`:"")+
    "顏色已經量好列在下面，不用自己寫程式量。不要讀工作筆記、模型原始碼和 git 記錄。","",
    section(prompt,"### 你會拿到"),""];
  out.push(section(prompt,first?"### 第一輪":"### 第二輪起，只看改過的"),"");
  if(first)out.push(standard,"");
  else out.push("嚴重度："+section(prompt,"### 第一輪").match(/`severe`[^\n]*[\s\S]*?`minor`[^\n]*/)[0].replace(/\n\s*- /g,"；"),"");
  if(wait.length)out.push("### 要核對的差異","","| 編號 | 項目 | 部位 | 照片 | 實景 | 要求的改法 |","|---|---|---|---|---|---|",
    ...wait.map(f=>`| ${f.n}${f.status==="open"?"（未改）":""} | ${f.aspect} | ${f.part} | ${f.photo} | ${f.real} | ${f.fix??""} |`),"");
  else if(!first)out.push("### 要核對的差異","","這一輪沒有。模型大改過，請把下面的項目當作第一次看，`confirmed` 和 `open` 留空。","");
  const later=Object.entries(match.photos??{}).filter(([,p])=>p.relevant&&p.changed);
  if(later.length)out.push("### 照片拍到、後來已改的部分","","建模者的說法，請用較新的照片核實；屬實就不算差異。","",...later.map(([f,p])=>`- ${f}：${p.changed}`),"");
  // Cameras to start from, so that nobody has to look for them in the record.
  const cameras=[...new Set(wait.map(f=>f.photo))].map(f=>[f,match.photos?.[f]?.hint]).filter(([,h])=>h?.at&&h.to);
  if(cameras.length)out.push("### 換角度用的機位（模型座標，米）","",...cameras.map(([f,h])=>`- ${f}：${JSON.stringify({at:h.at.map(v=>Math.round(v*10)/10),to:h.to.map(v=>Math.round(v*10)/10),fov:Math.round(h.fov??60)})}`),
    "",`寫成 \`{"名稱":{"photo":"08.jpg","at":[…],"to":[…],"fov":65}}\` 的檔案，\`npm run match -- ${place.id} --look <檔案>\`。`,"");
  const colours=(match.colours??[]).filter(c=>c.model===review?.model);
  out.push("### 量色（照片 → 模型）","",...(colours.length?colours.map(c=>`- ${c.what}：${c.from} → ${c.to}${c.gap?`，${c.gap}`:""}${c.why?`（${c.why}）`:""}`):["- 未量色"]),"");
  if(signs.length)out.push("### 要逐句找的字","",signs.map(t=>`「${t}」`).join(""),"");
  out.push(`### 要下結論的項目`,"",judge.map(a=>`\`${a}\` ${aspects[a]}`).join("、"),"",section(prompt,"### 回傳格式"));
  return out.join("\n")+"\n";
}

const flat=(given,yes,no)=>{
  // Either {yes:[…], no:[…]} or one entry per name.
  const out=new Map();
  if(!given)return out;
  if(Array.isArray(given[yes])||Array.isArray(given[no])){
    for(const f of given[yes]??[])out.set(f,true);
    for(const f of given[no]??[])out.set(f,false);
  }else for(const [f,v] of Object.entries(given))out.set(f,v);
  return out;
};

// Writes a reviewer's answer into the record. Cameras, colours and everything else the reviewer was not asked
// about stay as they are. Throws, with everything that is wrong at once, before changing anything.
export function applyAnswer(match,answer,key){
  const next=structuredClone(match),wrong=[],round=next.round,review=next.reviews.find(r=>r.round===round);
  assert(review,`Round ${round} has no pictures yet. Run npm run match -- ${next.id} first.`);
  assert(!review.reviewer,`Round ${round} already has an answer by ${review.reviewer}.`);
  assert(review.model===key,"The model has changed since these pictures were taken, so the answer describes an older one. Run npm run match again and have the changed parts looked at.");
  if(!answer.reviewer?.trim())wrong.push("reviewer: who looked.");
  for(const [file,v] of flat(answer.photos,"relevant","irrelevant")){
    if(!next.photos[file]){wrong.push(`photos: there is no ${file}.`);continue;}
    Object.assign(next.photos[file],typeof v==="boolean"?{relevant:v}:{relevant:v.relevant,...(v.why?{why:v.why}:{})});
  }
  const signs=answer.signs??{},say=(text,v)=>{if(text in (next.signs??{}))next.signs[text]=v;else wrong.push(`signs: 「${text}」 is not on the model.`);};
  if(signs.seen||signs.unseen){
    for(const [photo,texts] of Object.entries(signs.seen??{}))for(const t of texts)say(t,{seen:true,photo});
    for(const [t,why] of Object.entries(signs.unseen??{}))say(t,{seen:false,why});
  }else for(const [t,v] of Object.entries(signs))say(t,v);

  const done=new Set((answer.confirmed??[]).map(Number)),open=new Map(Object.entries(answer.open??{}).map(([n,v])=>[Number(n),typeof v==="string"?{model:v}:v]));
  for(const n of new Set([...done,...open.keys()])){
    const f=next.findings?.[n-1];
    if(!f){wrong.push(`#${n}: there is no such difference.`);continue;}
    if(done.has(n)&&open.has(n)){wrong.push(`#${n} is both confirmed and open.`);continue;}
    if(done.has(n))Object.assign(f,{status:"confirmed",confirmed:round});
    else{
      const {model,fix,severity}=open.get(n);
      if(!model)wrong.push(`#${n}.model: what it looks like now.`);
      Object.assign(f,{status:"open",model,...(fix?{fix}:{}),...(severity?{severity}:{})});
      delete f.confirmed;
    }
  }
  const left=pending(next).filter(f=>f.status==="addressed").map(f=>f.n);
  if(left.length)wrong.push(`Not answered: ${numbers(left)}. Put each under confirmed or open.`);
  for(const f of answer.findings??[]){
    if(!(f.aspect in aspects)||!(f.severity in severities))wrong.push(`findings: "${f.part}" needs an aspect and a severity from the lists.`);
    (next.findings??=[]).push({...f,raised:round,status:"open"});
  }
  for(const [a,v] of Object.entries(answer.verdicts??{})){
    if(!(a in aspects))wrong.push(`verdicts: ${a} is not an item of the standard.`);
    else review.verdicts[a]=v;
  }
  const missing=Object.keys(aspects).filter(a=>!review.verdicts[a]);
  if(missing.length)wrong.push(`verdicts: missing ${missing.join(", ")}.`);
  assert(!wrong.length,"The answer cannot be used as it is:\n  "+wrong.join("\n  "));
  review.reviewer=answer.reviewer.trim();
  return next;
}

const there=file=>access(file).then(()=>true,()=>false);

// Which pictures go on which page. First round: photograph and model, two pairs to a row. Later: photograph,
// model now, model in the last round before that showed it; one row for each photograph.
export async function layOut(dir,match){
  const r=match.round,out=[],wait=pending(match),pairs=[];
  for(const [file,entry] of Object.entries(match.photos)){
    if(entry?.solved?.round!==r||entry.solved.beside)continue;
    const name=file.replace(/\.jpg$/,"");
    if(!await there(path.join(dir,`${name}-r${r}.jpg`)))continue;
    let before;
    for(let n=r-1;n>0&&!before;n--)if(await there(path.join(dir,`${name}-r${n}.jpg`)))before=`${name}-r${n}.jpg`;
    const asked=wait.filter(f=>f.photo===file).map(f=>f.n);
    pairs.push({src:`${name}-r${r}.jpg`,panels:entry.solved.matched?3:2,before,title:asked.length?`${file} · 差異 ${numbers(asked)}`:file});
  }
  const per=r===1?8:4;
  for(let i=0;i<pairs.length;i+=per)out.push({file:`page-r${r}-${out.length+1}.jpg`,kind:r===1?"pairs":"rows",items:pairs.slice(i,i+per)});
  const eyes=r===1?[["street","near"].map(k=>`eye-${k}-r1.jpg`)]:[];
  if(r>1)for(const k of ["street","near"]){
    let n=r-1;while(n>1&&!await there(path.join(dir,`eye-${k}-r${n}.jpg`)))n--;
    eyes.push([`eye-${k}-r${r}.jpg`,`eye-${k}-r${n}.jpg`]);
  }
  for(const list of eyes){
    const have=[];for(const f of list)if(await there(path.join(dir,f)))have.push(f);
    if(have.length)out.push({file:`page-r${r}-${out.length+1}.jpg`,kind:"eyes",items:have.map((src,i)=>({src,title:r===1?"行人視角":i?"行人視角 · 上一次":"行人視角 · 這一輪"}))});
  }
  return out;
}

// Runs in the page; pictures come from the match folder served beside it.
export const pageScript=page=>`(async()=>{
  const {kind,items}=${JSON.stringify(page)},W=2400,bar=44;
  const load=async src=>{if(!src)return null;const i=new Image();i.src="/"+src+"?"+Math.random();await i.decode();return i;};
  const cells=await Promise.all(items.map(async t=>({...t,now:await load(t.src),old:await load(t.before)})));
  const c=document.createElement("canvas"),pen=c.getContext("2d");
  const fit=(i,sx,sw,x,y,w,h)=>{const s=Math.min(w/sw,h/i.naturalHeight);pen.drawImage(i,sx,0,sw,i.naturalHeight,x,y,sw*s,i.naturalHeight*s);};
  const start=h=>{c.width=W;c.height=h;pen.fillStyle="#0d1a21";pen.fillRect(0,0,W,h);pen.font="700 28px system-ui, sans-serif";pen.textBaseline="middle";pen.fillStyle="#ffd479";};
  const title=(t,x,y)=>{pen.fillStyle="#ffd479";pen.fillText(t,x+10,y+bar/2);};
  if(kind==="pairs"){
    const w=W/2,h=478;start(Math.ceil(cells.length/2)*(h+bar));
    cells.forEach((t,i)=>{const x=i%2*w,y=Math.floor(i/2)*(h+bar);title(t.title,x,y);fit(t.now,0,t.now.naturalWidth,x,y+bar,w-8,h);});
  }else if(kind==="rows"){
    const h=560;start(cells.length*(h+bar));
    cells.forEach((t,i)=>{
      const y=i*(h+bar),two=t.old?1600:W;title(t.title,0,y);fit(t.now,0,t.now.naturalWidth,0,y+bar,two-8,h);
      if(t.old){title("上一次的模型",1600,y);const part=t.old.naturalWidth/2;fit(t.old,part,part,1600,y+bar,800,h);}
    });
  }else{
    const w=W/cells.length,h=Math.max(...cells.map(t=>t.now.naturalHeight*w/t.now.naturalWidth));start(Math.round(h)+bar);
    cells.forEach((t,i)=>{title(t.title,i*w,0);fit(t.now,0,t.now.naturalWidth,i*w,bar,w-8,h);});
  }
  return c.toDataURL("image/jpeg",.86);
})()`;
