// What each piece of work cost and how many faults of which cause it had (studio/ledger.json), so
// that a change to the process can be judged by numbers. npm run ledger prints it; npm test checks the form.
// Numbers only: nobody read the sentences it used to hold. A fault is put right in a shared part or a check.
import {readFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {root} from "./registry.mjs";

export const causes={unread:"資料在手，沒有核對",misread:"照片看錯或沒有用上",colour:"材質和顏色",missing:"缺資料",claim:"說明誇大",craft:"做法或接合出錯"};
const fields=["piece","id","kind","date","minutes","tokens","likeness","reviews","causes"],count=v=>Number.isInteger(v)&&v>=0;

export function ledgerProblems(list){
  const out=[];
  list.forEach((e,i)=>{
    const bad=m=>out.push(`${e.piece??"entry "+i}: ${m}`);
    if(!e.piece||!["landmark","district","kit"].includes(e.kind)||!/^\d{4}-\d\d-\d\d$/.test(e.date??""))bad("piece, kind (landmark, district, kit) and date.");
    for(const k of ["minutes","tokens"])if(e[k]!==null&&!(e[k]>=0))bad(`${k}: a number, or null when nobody measured it.`);
    // A score of 1 to 5 that nobody gives any more: everything came out near 3, whatever was improved.
    if((e.likeness??null)!==null&&!(e.likeness>=1&&e.likeness<=5))bad("likeness: 1 to 5, in old entries only.");
    for(const r of e.reviews??[])if(!["severe","moderate","minor"].every(k=>r[k]===null||count(r[k])))bad("reviews: severe, moderate and minor as whole numbers.");
    if(Object.keys(e.causes??{}).some(k=>!(k in causes)))bad(`causes: ${Object.keys(causes).join(", ")}.`);
    const extra=Object.keys(e).filter(k=>!fields.includes(k));
    if(extra.length)bad(`${extra.join(", ")}: the ledger holds ${fields.join(", ")}. Put a fault right in a shared part or a check instead of describing it here.`);
  });
  return out;
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const list=JSON.parse(await readFile(path.join(root,"studio/ledger.json"),"utf8")),problems=ledgerProblems(list),show=v=>v??"未記錄";
  for(const e of list){
    console.log(`${e.date}  ${e.piece}（${e.kind}）  ${show(e.minutes)} 分鐘  ${show(e.tokens)} token${e.likeness?`  舊評分 ${e.likeness}`:""}`);
    (e.reviews??[]).forEach((r,i)=>console.log(`    第 ${i+1} 輪：嚴重 ${show(r.severe)}、一般 ${show(r.moderate)}、輕微 ${show(r.minor)}${r.tokens?`，${r.tokens} token`:""}`));
  }
  const sum={};for(const e of list)for(const [k,n] of Object.entries(e.causes??{}))sum[k]=(sum[k]??0)+n;
  console.log("\n錯在哪裏："+Object.entries(sum).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`${causes[k]} ${n}`).join("、"));
  if(problems.length){console.log(problems.map(p=>"FAIL  "+p).join("\n"));process.exitCode=1;}
}
