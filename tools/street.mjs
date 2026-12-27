// A street or block beside dated photographs of it, from the same places (docs/blocks.md).
//
//   npm run street -- <views.json>                 pictures, pages and the reviewer's brief in shots/street/<name>/
//   npm run street -- <views.json> --only a,b      only these views
//   npm run street -- <views.json> --look "x,y,z;x,y,z;fov" ...   any other camera
//   npm run street -- <views.json> --open [port]   walk about in it, with the photographs beside it
//   npm run street -- <views.json> --answer f.json the reviewer's answer: checked, averaged, ready for the ledger
//
// The views file (studio/districts/<name>.views.json) is kept, so the same cameras measure every later version:
//   {"district":"central-west","views":{"<name>":{"eye":[x,y,z],"to":[x,y,z],"fov":60,"file":"a.jpg","date":"2023-02","page":"https://…"}}}
// Metres from the district's origin, x east and z south. The photographs themselves stay on this machine in
// shots/street/<name>/photos/ and are never committed.
import assert from "node:assert/strict";
import {access,mkdir,readFile,writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {openPage,serve} from "./browser.mjs";
import {causes} from "./ledger.mjs";
import {atlasRoutes,root,source} from "./registry.mjs";
import {coreScripts} from "./sandbox.mjs";

const xyz=p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite);
const levels=["severe","moderate","minor"];

export function viewProblems(spec){
  const out=[],views=Object.entries(spec?.views??{});
  if(!spec?.district||!views.length)out.push('"district" and "views" are needed.');
  for(const [name,v] of views){
    if(!xyz(v.eye)||!xyz(v.to))out.push(`${name}: eye and to as [x, y, z].`);
    if(v.fov!==undefined&&!(v.fov>=15&&v.fov<=100))out.push(`${name}: fov between 15 and 100.`);
    if(v.file&&(!/^[\w.-]+\.(jpe?g|png)$/i.test(v.file)||!/^\d{4}(-\d\d){0,2}$/.test(v.date??"")||!/^https?:\/\//.test(v.page??"")))out.push(`${name}: a photograph has a plain file name, a date and a page.`);
  }
  const photos=new Set(views.map(([,v])=>v.file).filter(Boolean)).size;
  if(photos<3)out.push(`${photos} dated photograph(s), at least 3 needed.`);
  return out;
}

export function answerProblems(spec,answer){
  const out=[],asked=Object.entries(spec.views).filter(([,v])=>v.file).map(([n])=>n);
  if(!answer.reviewer?.trim())out.push("reviewer: who looked.");
  for(const n of asked)if(!(answer.views?.[n]?.likeness>=1&&answer.views[n].likeness<=5))out.push(`views.${n}.likeness: 1 to 5.`);
  (answer.findings??[]).forEach((f,i)=>{if(!levels.includes(f.severity)||!(f.cause in causes)||!f.real||!f.model||!f.fix)out.push(`findings[${i}]: severity, cause, real, model and fix.`);});
  return out;
}
export function summary(spec,answer){
  const seen=Object.entries(spec.views).filter(([,v])=>v.file).map(([n])=>answer.views[n].likeness),found=answer.findings??[],by={};
  for(const f of found)by[f.cause]=(by[f.cause]??0)+1;
  return {likeness:Math.round(seen.reduce((a,b)=>a+b,0)/seen.length*10)/10,review:Object.fromEntries(levels.map(l=>[l,found.filter(f=>f.severity===l).length])),causes:by};
}

async function page(spec,photos){
  const html=await readFile(new URL("./street.html",import.meta.url),"utf8"),tags=["vendor/three.min.js",...await coreScripts()].map(s=>`<script src="/${s}"></script>`).join("");
  const routes={...atlasRoutes,"/street":async()=>({type:"text/html; charset=utf-8",body:html.replace("<!--scripts-->",tags).replace("/*spec*/null",()=>JSON.stringify(spec).replaceAll("<","\\u003c"))})};
  for(const [name,v] of Object.entries(spec.views))if(v.file)routes["/photo/"+name]=async()=>({type:/png$/i.test(v.file)?"image/png":"image/jpeg",body:await readFile(path.join(photos,v.file))});
  return routes;
}

// Photograph and model side by side, four pairs to a page.
const sheet=pairs=>`(async()=>{
  const W=2000,H=700,bar=40,list=${JSON.stringify(pairs)},c=document.createElement("canvas"),p=c.getContext("2d");c.width=W;c.height=list.length*(H+bar);p.fillStyle="#0d1a21";p.fillRect(0,0,c.width,c.height);
  p.font="600 26px system-ui";p.textBaseline="middle";
  for(const [i,t] of list.entries()){const y=i*(H+bar);p.fillStyle="#ffd479";p.fillText(t.title,10,y+bar/2);
    for(const [k,src] of [t.photo,t.model].entries()){if(!src)continue;const m=new Image();m.src=src;await m.decode();const s=Math.min((W/2-8)/m.width,H/m.height);p.drawImage(m,k*W/2+(W/2-m.width*s)/2,y+bar,m.width*s,m.height*s);}}
  return c.toDataURL("image/jpeg",.88);})()`;

async function main([file,...args]){
  assert(file,"Usage: npm run street -- <views.json> [--only a,b | --look \"x,y,z;x,y,z;fov\" … | --open [port] | --answer f.json]");
  const spec=JSON.parse(await readFile(path.resolve(file),"utf8")),name=path.basename(file).replace(/(\.views)?\.json$/,""),out=path.join(root,"shots","street",name),photos=path.join(out,"photos");
  const problems=viewProblems(spec),known=[...(await readFile(path.join(source,"districts/streets.js"),"utf8")).matchAll(/\bid:"([^"]+)"/g)].map(m=>m[1]);
  if(!known.includes(spec.district))problems.push(`No area "${spec.district}" in src/districts/streets.js (there: ${known.join(", ")}). Add its place, box and scripts there first (docs/blocks.md).`);
  assert(!problems.length,problems.join("\n"));
  const mode=args[0];
  if(mode==="--answer"){
    const answer=JSON.parse(await readFile(path.resolve(args[1]),"utf8")),wrong=answerProblems(spec,answer);
    assert(!wrong.length,"The answer cannot be used as it is:\n  "+wrong.join("\n  "));
    for(const l of levels)for(const f of (answer.findings??[]).filter(f=>f.severity===l))console.log(`${l}  ${f.view??""} ${JSON.stringify(f.at??"")}\n   實景：${f.real}\n   模型：${f.model}\n   改法：${f.fix}（${causes[f.cause]}）`);
    console.log("\nFor studio/ledger.json: "+JSON.stringify(summary(spec,answer)));return;
  }
  for(const [n,v] of Object.entries(spec.views))if(v.file)await access(path.join(photos,v.file)).catch(()=>{throw new Error(`${n}: put ${v.file} (${v.page}) in shots/street/${name}/photos/.`);});
  if(mode==="--look")args.slice(1).forEach((t,i)=>{const [eye,to,fov]=t.split(";");spec.views["look-"+(i+1)]={eye:eye.split(",").map(Number),to:to.split(",").map(Number),fov:Number(fov??60)};});
  assert(!viewProblems(spec).length,viewProblems(spec).join("\n"));
  const only=mode==="--only"?args[1].split(","):mode==="--look"?Object.keys(spec.views).filter(n=>n.startsWith("look-")):Object.keys(spec.views);
  const server=await serve(source,mode==="--open"?Number(args[1]??8797):0,await page(spec,photos));
  if(mode==="--open"){console.log(server.url+"street");return;}
  await mkdir(out,{recursive:true});
  const viewer=await openPage({width:1400,height:900}),made=[];
  try{
    await viewer.goto(server.url+"street");
    const failed=await viewer.evaluate("window.done");for(const f of failed)console.log("warn  "+f);
    for(const n of only){
      const v=spec.views[n];assert(v,`No view ${n}.`);
      const data=v.file?"data:image/jpeg;base64,"+(await readFile(path.join(photos,v.file))).toString("base64"):null;
      const ratio=data?await viewer.evaluate(`(async()=>{const m=new Image();m.src=${JSON.stringify(data)};await m.decode();return m.width/m.height;})()`):1.5;
      const model=await viewer.evaluate(`window.shot(${JSON.stringify(n)},${Math.round(Math.min(1400,900*ratio))},${Math.round(Math.min(900,1400/ratio))})`);
      await writeFile(path.join(out,n.replaceAll("/","-")+".jpg"),Buffer.from(model.split(",")[1],"base64"));
      made.push({title:`${n}${v.date?`　實景 ${v.date}｜模型`:""}`,photo:data,model});
    }
    const pages=[];
    for(let i=0;i<made.length;i+=4){const f=`${mode==="--look"?"look":"page"}-${pages.length+1}.jpg`;await writeFile(path.join(out,f),Buffer.from((await viewer.evaluate(sheet(made.slice(i,i+4)))).split(",")[1],"base64"));pages.push(f);}
    if(viewer.errors.length)console.log("Page errors:\n  "+viewer.errors.slice(0,5).join("\n  "));
    console.log(`shots/street/${name}/: ${pages.join(", ")} (${made.length} views).`);
    if(!mode){
      const prompt=await readFile(path.join(root,"studio/prompts/street-reviewer.md"),"utf8");
      await writeFile(path.join(out,"brief.md"),`# ${name} · 獨立複核\n\n對照頁在 \`shots/street/${name}/\`：${pages.join("、")}。機位檔：\`${path.relative(root,path.resolve(file))}\`。\n\n${prompt}\n要打分的角度：${Object.entries(spec.views).filter(([,v])=>v.file).map(([n])=>n).join("、")}\n`);
      console.log(`Look at the pages yourself first. Then give a fresh reviewer shots/street/${name}/brief.md and a path for the answer.`);
    }
  }finally{await viewer.close();await server.close();}
}
if(process.argv[1]===fileURLToPath(import.meta.url))try{await main(process.argv.slice(2));}catch(error){console.error(error.message);process.exitCode=1;}
