// What a branch loosened. A check that is made easier in the same change that has to pass it
// proves nothing, so every wider probe range, higher budget and refreshed exemption is listed
// with its old and new value, by npm run ready and by npm run scope (which CI runs). It only
// tells; whoever reviews the change decides whether the reason is good. Tightening is not listed.
import {execFileSync} from "node:child_process";
import {readFile} from "node:fs/promises";
import path from "node:path";
import {root} from "./registry.mjs";
import {rows,section} from "./plan.mjs";

const note=/^studio\/landmarks\/([^/]+)\.md$/;
// Records where a higher number, or a new entry for an existing landmark, allows more.
const shares={"tools/detail-baseline.json":"share of small dense parts","tools/terrain-baseline.json":"m² of raised ground"};
const budget="tools/map-budget.json";
// Lists of models excused from a check while their recorded version is unchanged.
const excused={"tools/match-baseline.json":"the photo match","tools/quality-baseline.json":"the delivery review","tools/hybrid-baseline.json":"the method table","tools/match-waived.json":"the photo match, by the maintainer","tools/old-form.json":"the feature sheet"};
// Limits written in the tools themselves. Which way is looser differs, so any change is listed.
const constants={"tools/budget.mjs":["newLandmark","slack","closeLimit"],"tools/detail.mjs":["detailRule"],"tools/terrain.mjs":["rule"],"tools/hybrid.mjs":["tolerance"]};
export const watched=file=>note.test(file)||file===budget||file in shares||file in excused||file in constants;

const json=text=>text?JSON.parse(text):{};
const probes=text=>rows(section(text??"","空間抽查")??"").filter(c=>c.length===5).map(([why,origin,direction,min,max])=>({why,origin,direction,min:+min,max:+max}));

// before and after: the text of one file, null where it does not exist. Returns sentences.
export function loosened(file,before,after){
  if(before===null||before===undefined)return [];
  const out=[],id=file.match(note)?.[1];
  if(id){
    const sent=text=>text?.match(/^交付版本 ([0-9a-f]+)：(.*)$/m),rounds=text=>text?.match(/^### 複核輪次[\s\S]*?(?=^### )/m)?.[0];
    const [was,is]=[sent(before),sent(after)];
    if(was&&is&&was[1]!==is[1]&&rounds(before)===rounds(after))out.push(`${id} changed again after its last review: ${was[2]} → ${is[2]}`);
    const now=probes(after),taken=new Set();
    // A row keeps its identity by its wording, or by its ray when the wording was edited.
    for(const old of probes(before)){
      const next=now.find(p=>!taken.has(p)&&p.why===old.why)??now.find(p=>!taken.has(p)&&p.origin===old.origin&&p.direction===old.direction);
      if(!next){out.push(`${id} 空間抽查「${old.why}」: ${old.min}–${old.max} m → removed`);continue;}
      taken.add(next);
      if(next.min<old.min||next.max>old.max)out.push(`${id} 空間抽查「${old.why}」: ${old.min}–${old.max} m → ${next.min}–${next.max} m`);
      if(next.origin!==old.origin||next.direction!==old.direction)
        out.push(`${id} 空間抽查「${old.why}」 aims elsewhere: from ${old.origin} towards ${old.direction} → from ${next.origin} towards ${next.direction}`);
    }
  }else if(file===budget){
    const old=json(before),now=json(after);
    for(const [id,cost] of Object.entries(old)){
      if(!now[id]){out.push(`${id} map budget: ${JSON.stringify(cost)} → removed, so the limits for a new landmark apply`);continue;}
      for(const [metric,value] of Object.entries(cost))if(!(now[id][metric]<=value))out.push(`${id} map budget, ${metric}: ${value} → ${now[id][metric]??"removed"}`);
    }
  }else if(file in shares){
    const old=json(before);
    for(const [id,value] of Object.entries(json(after)))if(!(value<=old[id]))out.push(`${id} ${shares[file]} allowed: ${old[id]??"the general limit"} → ${value}`);
  }else if(file in excused){
    const named=list=>Array.isArray(list)?Object.fromEntries(list.map(id=>[id,"excused"])):list,old=named(json(before));
    for(const [id,value] of Object.entries(named(json(after)))){
      const show=v=>v?.model?`${v.model} (${v.why})`:v??"not excused";
      if(show(value)!==show(old[id]))out.push(`${id} excused from ${excused[file]}: ${show(old[id])} → ${show(value)}`);
    }
  }else for(const name of constants[file]??[]){
    const read=text=>text?.match(new RegExp(`^(?:export )?const ${name}=(.*?);`,"ms"))?.[1].replace(/\s+/g," ");
    const [was,is]=[read(before),read(after)];
    if(was!==is)out.push(`${file} ${name}: ${was} → ${is??"removed"}`);
  }
  return out;
}

// Compares the files at commit `from` with commit `to`, or with the working tree.
export async function loosenedSince(from,files,to=null){
  const show=(commit,file)=>{try{return execFileSync("git",["show",`${commit}:${file}`],{cwd:root,encoding:"utf8",stdio:["ignore","pipe","ignore"],maxBuffer:1e8});}catch{return null;}};
  const out=[];
  for(const file of files.filter(watched)){
    const after=to?show(to,file):await readFile(path.join(root,file),"utf8").catch(()=>null);
    out.push(...loosened(file,show(from,file),after));
  }
  return out;
}
export const askReason="Say why in the pull request, or put the old value back. This does not fail the check.";
