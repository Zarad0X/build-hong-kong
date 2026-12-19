// Assemble local visual evidence without copying photos or local paths to a public file.
import assert from "node:assert/strict";
import {readFile,readdir,writeFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
import {loadRegistry,root} from "./registry.mjs";
import {rows,section} from "./notes.mjs";
import {version} from "./quality.mjs";

const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const image=(file,title)=>`<figure><figcaption>${esc(title)}</figcaption><a href="${esc(file)}"><img loading="lazy" alt="${esc(title)}" src="${esc(file)}"></a></figure>`;

export async function collect(dir,id,key,views){
  const json=async file=>JSON.parse(await readFile(join(dir,file),"utf8"));
  const report=await json("report.json");
  assert(report.id===id&&report.version===key&&report.errors.length===0,"Missing, stale or failed inspect. Run npm run inspect -- "+id);
  const files=await readdir(dir);
  const shots=["map-close","viewer","map","map-top","map-phone","viewer-phone","sheet"];
  for(const [view] of views){
    assert(report.captured?.includes(view)&&/^[a-zA-Z0-9_-]+$/.test(view),"Missing camera "+view);
    shots.push("view-"+view);
  }
  for(const shot of shots)assert(files.includes(shot+".png"),"Missing image "+shot);
  const pairs=[];
  for(const name of files.filter(f=>/^compare-[a-zA-Z0-9-]+\.jpg$/.test(f))){
    if(!files.includes(name+".json"))continue;
    const data=await json(name+".json");
    if(data.id===id&&data.version===key)pairs.push(name);
  }
  assert(pairs.length,"No photo comparison for this version. Run npm run compare -- "+id+" <photo> --bearing <deg> --distance <m>.");
  return {pairs,warnings:report.warnings};
}

async function review(place){
  const {id,name,views=[]}=place,dir=join(root,"shots",id),key=await version(place);
  const {pairs,warnings}=await collect(dir,id,key,views);
  const note=await readFile(join(root,"studio","landmarks",id+".md"),"utf8");
  const parts=rows(section(note,"專屬構件與工法")??"");
  const html=`<!doctype html><html lang="zh-Hant"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)} · 複核</title>
<style>body{margin:2% auto;width:94%;max-width:1500px;background:#11222a;color:#ebf1ee;font:16px/1.6 system-ui}
h2{color:#eac793;margin:30px 0 6px}main{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
figure{margin:8px 0}figcaption{padding:4px 0}img{display:block;width:100%;max-height:72vh;object-fit:contain;background:#0b171d}
a{color:#a7dfec}strong{color:#ffcc88}@media(max-width:760px){main{display:block}}</style>
<h1>${esc(name)} · 交付前複核</h1>
<p>僅供本機查看。點圖看原尺寸。按實景逐項挑錯，修正後重拍。圖齊全仍需目視判斷。</p>
${warnings.map(w=>`<p><strong>${esc(w)}</strong></p>`).join("")}
<h2>實景對位</h2>先對準主輪廓和透視，再數開間、核對退台、塔冠與鄰樓遮擋。
${pairs.map(file=>image(file,file)).join("")}
<h2>地圖與單體</h2>兩邊都看得到入口、專屬細節和街道銜接嗎？另看有鄰樓的正常地圖。
<main>${[["map-close","地圖近景 · 隱去街廓"],["viewer","單體"],["map","正常地圖"],["map-top","正上方"],["map-phone","手機地圖"],["viewer-phone","手機單體"]].map(([f,t])=>image(f+".png",t)).join("")}</main>
<h2>六面與細部</h2>從非主視角找簡陋背面、穿插、懸空、貼牆假門、重複色塊與不合理的樹冠。
${image("sheet.png","六向正投影")}
<main>${views.map(([key,title])=>`<section>${image("view-"+key+".png",key+" · "+title)}
${parts.filter(c=>c[8]===key&&/^https?:\/\//.test(c[3])).map(c=>`<div><a rel="noreferrer" href="${esc(c[3])}">${esc(c[0])}</a> · ${esc(c[9])}</div>`).join("")}</section>`).join("")}</main>
<p>模型版本 ${key} · 核實後按 studio/QUALITY.md 記錄，勿提交此頁或照片。</p></html>`;
  await writeFile(join(dir,"review.html"),html);
  console.log(`shots/${id}/review.html · ${pairs.length} comparison(s), ${views.length} cameras. Open and review before recording 模型版本 ${key}.`);
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  try{
    const place=(await loadRegistry()).find(p=>p.id===process.argv[2]);
    assert(place,"Usage: npm run review -- <id>");
    await review(place);
  }catch(err){console.error(err.message);process.exitCode=1;}
}
