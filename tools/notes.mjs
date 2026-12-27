// Checks the working notes in studio/landmarks/<id>.md, the record of what a model rests on.
// AGENTS.md asks that everything in a model trace back to evidence; these checks make the part
// of that a program can see enforceable. They cannot tell whether a source really shows what the
// row claims: that stays a reviewer's job.
//
// A note follows studio/templates/landmark.md:
//   ## 範圍      what is and is not modelled
//   ## 證據      one table row per source, each with a link
//   ## 事實清單  one row per fact: the fact, where it comes from, whether the model matches
//   ## 對照記錄  each comparison of model and real material
//   ## 現況      what is checked, what is not, and why
//
// Errors: a missing note or section, an evidence row without a link, a fact without a source or
// a verdict, a placeholder (待填) left in. Warnings: facts still marked 待核, an empty 對照記錄.
import {readFile} from "node:fs/promises";
import path from "node:path";
import {root} from "./registry.mjs";
import {hasSheet,sheetProblems} from "./plan.mjs";

export const sections=["範圍","證據","事實清單","對照記錄","現況"];
// Notes that start from a feature sheet (tools/plan.mjs). It holds the facts, the methods and the outcome in
// one table, and the independent review is the only record of comparison.
const sheetSections=["範圍","證據","現況"];
// Landmarks, and those in pull requests, from before the feature sheet. New ones start from it.
export const oldForm=new Set(JSON.parse(await readFile(new URL("./old-form.json",import.meta.url),"utf8")));

// Landmarks whose notes predate the template (or are missing). This list may only shrink:
// (tools/notes-baseline.json, a record, so the landmark's own pull request may shorten it)
// a landmark here whose note now passes must be removed (npm test says so), and a new
// landmark is never added. Rewriting one of these notes in the template's form is welcome work.
export const legacyNotes=new Set(JSON.parse(await readFile(new URL("./notes-baseline.json",import.meta.url),"utf8")));

const placeholder=/待填/;
const link=/https?:\/\/\S+/;

export function section(text,name){
  const start=text.search(new RegExp(`^## ${name}\\s*$`,"m"));
  if(start<0) return null;
  const rest=text.slice(start).split("\n").slice(1).join("\n");
  const end=rest.search(/^## /m);
  return end<0?rest:rest.slice(0,end);
}

// Data rows of the first table in a section, as arrays of trimmed cells.
export function rows(body){
  const lines=body.split("\n").map(line=>line.trim());
  const first=lines.findIndex(line=>line.startsWith("|"));
  if(first<0) return [];
  const table=[];
  for(const line of lines.slice(first)){
    if(!line.startsWith("|")) break;
    table.push(line.replace(/^\||\|$/g,"").split(/(?<!\\)\|/).map(cell=>cell.trim()));
  }
  return table.slice(1).filter(cells=>!cells.every(cell=>/^:?-+:?$/.test(cell)));
}

export async function checkNote(id){
  const file=`studio/landmarks/${id}.md`;
  const errors=[],warnings=[];
  let text;
  try{text=await readFile(path.join(root,file),"utf8");}
  catch{
    errors.push(`${file} is missing. Copy studio/templates/landmark.md and fill it in as you work (AGENTS.md「工作方式」).`);
    return {errors,warnings};
  }
  const body={事實清單:null,對照記錄:null},sheet=hasSheet(text);
  if(!sheet&&!oldForm.has(id)) errors.push(`${file}: no "## 特徵表". A new landmark starts from the feature sheet in studio/templates/landmark.md (npm run plan -- ${id}).`);
  if(sheet) errors.push(...sheetProblems(text,{done:true}).map(line=>`${file}: ${line}`));
  for(const name of sheet?sheetSections:sections){
    body[name]=section(text,name);
    if(body[name]===null) errors.push(`${file}: no "## ${name}" section. Keep the headings of studio/templates/landmark.md.`);
  }
  if(body.證據!==null){
    const sources=rows(body.證據);
    if(!sources.length) errors.push(`${file}: 證據 has no rows. List each source with its link.`);
    sources.forEach((cells,index)=>{
      const label=cells[0]||`row ${index+1}`;
      if(cells.some(cell=>placeholder.test(cell))) errors.push(`${file}: 證據 "${label}" still holds 待填. Fill it in or delete the row.`);
      // A row may point at the "sources" of landmark.json, whose entries the register lint holds to links.
      else if(!cells.some(cell=>link.test(cell)||cell.includes("landmark.json"))) errors.push(`${file}: 證據 "${label}" has no link. Every source needs a URL; the material itself is not committed.`);
    });
  }
  if(body.事實清單!==null){
    const facts=rows(body.事實清單);
    if(!facts.length) errors.push(`${file}: 事實清單 has no rows. List what the evidence establishes, one fact per row.`);
    let unchecked=0;
    facts.forEach((cells,index)=>{
      const [fact,where,verdict]=cells;
      const label=(fact||`row ${index+1}`).slice(0,40);
      if(!where||placeholder.test(where)) errors.push(`${file}: fact "${label}" has no source. Name the evidence it comes from, or write 未核實 and say why.`);
      if(!verdict||placeholder.test(verdict)) errors.push(`${file}: fact "${label}" does not say whether the model matches.`);
      else if(/^待核/.test(verdict)) unchecked++;
    });
    if(unchecked) warnings.push(`${file}: ${unchecked} fact(s) still marked 待核. Compare them with the model, or say in 現況 why they are not checked.`);
  }
  if(body.對照記錄!==null){
    const comparisons=rows(body.對照記錄).filter(cells=>!cells.every(cell=>!cell||placeholder.test(cell)));
    if(!comparisons.length) warnings.push(`${file}: 對照記錄 is empty. Record each time the model was compared with real material.`);
  }
  const template=(await readFile(path.join(root,"studio/templates/landmark.md"),"utf8")).replaceAll("{{id}}",id);
  for(const name of ["範圍","現況"]){
    if(body[name]===null) continue;
    if(!body[name].trim()) errors.push(`${file}: ${name} is empty.`);
    else if(body[name].trim()===section(template,name)?.trim()) errors.push(`${file}: ${name} still holds the template's instructions. Replace them with what applies to this landmark.`);
  }
  return {errors,warnings};
}
