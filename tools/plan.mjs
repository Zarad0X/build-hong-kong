// The feature sheet (特徵表) of a working note: what the model has to get right, written down from dated
// photographs and measurements before anything is built.
//
//   npm run plan -- <id>              a landmark, studio/landmarks/<id>.md
//   npm run plan -- <district>        a street or block, studio/districts/<district>.md
//   npm run plan -- <id> --done       also that every row says how the model came out
//
// Why it comes first: of the 19 faults an independent reviewer found in the Central footbridges, 15 were
// already answered by data or photographs on the builder's desk. They had been assumed, not looked up.
// `npm run match` does not open the first review without a sheet and a rough model compared with photographs.
import assert from "node:assert/strict";
import {access,readFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {root} from "./registry.mjs";

export const title="特徵表";
export const grounds=["量度","照片","推斷"];
// Rows, rows only this place has (★), rows with a measured size, different dated photographs.
export const least={landmark:{rows:8,own:3,measured:3,photos:3},district:{rows:6,own:2,measured:3,photos:3}};

const blank=c=>!c||/待填|^(?:-|todo|tbd|\.\.\.)$/i.test(c);
const dated=/\[(\d{4}(?:-\d\d){0,2})[^\]]*\]\((https?:\/\/[^\s()]+(?:\([^\s()]*\)[^\s()]*)*)\)/g;
const size=/\d(?:[\d.,]*)\s*(?:米|厘米|毫米|公分|m\b|cm\b|mm\b|度|°|層|級|座|扇|間|格|條|根|排|塊|個|道|%)/;
const vague=/^(?:按照片|照照片|與照片(?:相符|一致)|如照片|大致相符|參考照片|見照片)。?$/;

export function section(text,name){
  const start=text.search(new RegExp(`^## ${name}\\s*$`,"m"));
  if(start<0)return null;
  const rest=text.slice(start).split("\n").slice(1).join("\n"),end=rest.search(/^## /m);
  return end<0?rest:rest.slice(0,end);
}
export const hasSheet=text=>section(text,title)!==null;

// Data rows of the first table in a piece of text, as arrays of trimmed cells.
export function rows(body){
  const lines=body.split("\n").map(l=>l.trim()),first=lines.findIndex(l=>l.startsWith("|")),table=[];
  if(first>=0)for(const l of lines.slice(first)){
    if(!l.startsWith("|"))break;
    table.push(l.replace(/^\||\|$/g,"").split(/(?<!\\)\|/).map(c=>c.trim()));
  }
  return table.slice(1).filter(c=>!c.every(x=>/^:?-+:?$/.test(x)));
}

export function readSheet(text){
  return rows(section(text,title)??"").map(cells=>{
    const [feature="",must="",source="",ground="",how="",result=""]=cells;
    return {cells,feature:feature.replace(/^★\s*/,""),own:feature.startsWith("★"),must,source,ground,how,result,photos:[...source.matchAll(dated)].map(m=>m[2])};
  });
}

// Everything that is wrong, as sentences. `done`: the model is finished, so every row has a result.
export function sheetProblems(text,{kind="landmark",done=false}={}){
  const list=readSheet(text),need=least[kind],out=[];
  if(!list.length)return [`${title} has no rows. Write what the model has to get right before building (studio/templates/).`];
  const photos=new Set();let own=0,measured=0;
  for(const r of list){
    const bad=m=>out.push(`${title} "${(r.feature||"row").slice(0,24)}": ${m}`);
    if(r.cells.length!==6){bad("six columns: 特徵, 必須做到, 出處, 依據, 做法, 結果.");continue;}
    if([r.feature,r.must,r.source,r.how].some(blank)){bad("fill in 特徵, 必須做到, 出處 and 做法.");continue;}
    if(vague.test(r.must))bad(`"${r.must}" cannot be checked. Write the number, size, colour or wording itself.`);
    if(!grounds.includes(r.ground))bad(`依據 is ${grounds.join(", ")}.`);
    if(r.ground==="量度"){
      if(!size.test(r.must))bad("依據 is 量度, so 必須做到 gives a number with its unit.");
      else measured++;
      if(!/https?:\/\/|\.json\b|npm run /.test(r.source))bad("say where the measurement comes from: a link, a data file or the command.");
    }
    if(r.ground==="照片"&&!r.photos.length)bad("give the photograph as [YYYY-MM](link).");
    if(r.ground==="推斷"&&r.source.length<8)bad("say what the guess rests on.");
    if(r.own){own++;if(!r.photos.length)bad("a feature only this place has (★) needs a dated photograph.");if(r.ground==="推斷")bad("a feature only this place has (★) cannot be a guess.");}
    r.photos.forEach(p=>photos.add(p));
    if(done){
      if(blank(r.result)||/^待核/.test(r.result))bad("結果 is empty. Compare the finished model with the source and write 符合, 近似：… or 未做：….");
      else if(!/^符合/.test(r.result)&&!/^(?:近似|未做)[：:](?:\s*\S){4}/.test(r.result))bad("結果 is 符合, 近似：<how it differs> or 未做：<why>, with at least four characters after the colon.");
      else if(r.own&&/^未做/.test(r.result))bad("a feature only this place has (★) is not made. It is what people know the place by.");
    }
  }
  const few=(n,min,what)=>{if(n<min)out.push(`${title}: ${n} ${what}, at least ${min} needed.`);};
  few(list.length,need.rows,"rows");few(own,need.own,"features only this place has (★)");
  few(measured,need.measured,"rows with a measured size (量度)");few(photos.size,need.photos,"different dated photographs");
  return out;
}

// Sculpted parts go through Blender and the method table (studio/PLAYBOOK.md).
export const needsBlender=text=>readSheet(text).filter(r=>/^Blender/i.test(r.how)).map(r=>r.feature);

if(process.argv[1]===fileURLToPath(import.meta.url)){
  try{
    const [id,...flags]=process.argv.slice(2),at=k=>path.join(root,"studio",k,id+".md"),there=f=>access(f).then(()=>true,()=>false);
    assert(id&&flags.every(f=>f==="--done"),"Usage: npm run plan -- <landmark or district id> [--done]");
    const kind=await there(at("landmarks"))?"landmark":"district",file=at(kind+"s");
    assert(await there(file),`No studio/landmarks/${id}.md or studio/districts/${id}.md. Copy the form from studio/templates/.`);
    const text=await readFile(file,"utf8"),problems=sheetProblems(text,{kind,done:flags.length>0}),list=readSheet(text);
    if(problems.length){console.log(problems.map(p=>"FAIL  "+p).join("\n"));process.exitCode=1;}
    else console.log(`${id}: ${list.length} rows, ${list.filter(r=>r.own).length} only this place has, ${list.filter(r=>r.ground==="量度").length} measured, ${list.filter(r=>r.ground==="推斷").length} guessed.`+
      (flags.length?"":" Next: a rough model (volumes, floors, openings, main colours), and compare it with these photographs before any detail."));
  }catch(error){console.error(error.message);process.exitCode=1;}
}
