// Is the new version closer to the photographs than the old one? Asked of somebody who cannot tell which is which.
//
//   npm run blind -- <id> --before <git ref> [--after <git ref>] [--cams cams.json] [--only a,b]
//                                      without --after: the files as they are now. The cameras are those of
//                                      npm run match -- --look (docs there), else the "hint" cameras in match.json
//   npm run blind -- <id> --answer f.json
//   npm run blind -- <views.json> …    the same for a street, from the photographs of its views file (npm run street)
//
// Writes shots/<id>/blind/ (task.md and one sheet per question), which is all the judge is given, and beside it
// shots/<id>/blind-key.json. Each photograph is asked about twice, with A and B exchanged, and two questions show one
// version twice: a judge who prefers either there is guessing. A camera may also hold "swatches" (tools/swatch.mjs)
// and "marks" [[x, y, z, across, down], …] (tools/match.mjs, corners): both versions are measured on them.
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {randomInt} from "node:crypto";
import {mkdir,readFile,rm,writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {openPage,serve,workFolder} from "./browser.mjs";
import {roughScript} from "./match.mjs";
import {root} from "./registry.mjs";
import {page as streetPage} from "./street.mjs";
import {misplaced} from "./swatch.mjs";

const other={before:"after",after:"before"};
const shuffled=(list,pick)=>{const out=[...list];for(let i=out.length-1;i>0;i--){const j=pick(i+1);[out[i],out[j]]=[out[j],out[i]];}return out;};

// The questions in the order they are asked. The second half asks about every photograph again the other way round.
export function questions(photos,pick=randomInt){
  const first=photos.map(photo=>({photo,a:pick(2)?"after":"before"})),same=photos[pick(photos.length)],twice=pick(2)?"after":"before";
  return [...shuffled([...first.map(q=>({...q,b:other[q.a]})),{photo:same,a:twice,b:twice}],pick),
    ...shuffled([...first.map(q=>({...q,a:other[q.a],b:q.a})),{photo:same,a:other[twice],b:other[twice]}],pick)];
}

// A photograph counts for a version only when it was named both times. `chance`: how often a coin would favour one
// given side at least this much. Three photographs to none is 1 in 8, and less than that decides nothing.
export function count(asked,answers){
  const said=asked.map((q,i)=>{const v=String(answers?.[i+1]?.closer??"").trim().toLowerCase();assert(["a","b","tie"].includes(v),`answers.${i+1}.closer: A, B or tie.`);return v==="tie"?"tie":q[v];});
  const out={wins:0,losses:0,ties:0,split:0,reliable:true,photos:{}};
  asked.forEach((q,i)=>{if(q.a===q.b&&said[i]!=="tie")out.reliable=false;});
  for(const photo of new Set(asked.map(q=>q.photo))){
    const [one,two]=said.filter((_,i)=>asked[i].photo===photo&&asked[i].a!==asked[i].b);
    const result=one!==two?"split":one==="after"?"wins":one==="before"?"losses":"ties";out[result]++;out.photos[photo]=result;
  }
  const n=out.wins+out.losses,most=Math.max(out.wins,out.losses);let ways=0;
  for(let k=most;k<=n;k++){let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);ways+=c;}
  out.chance=ways/2**n;
  out.verdict=!out.reliable||out.chance>1/8?"undecided":out.wins>out.losses?"keep":"go back";
  return out;
}

// What was measured on both versions, on the same boxes and corners; null where there is nothing to measure.
export function errors(shots){
  const colours=[],marks=[];
  for(const [camera,s] of Object.entries(shots)){
    for(const what of Object.keys(s.before.measured)){
      const both=["before","after"].map(k=>s[k].measured[what]);if(both.some(m=>misplaced(m.photo,m.model,m.empty)))continue;
      const [before,after]=both.map(({photo:p,model:m})=>Math.hypot(p.L-m.L,p.a-m.a,p.b-m.b));colours.push({camera,what,before,after});
    }
    s.before.corners.forEach((c,i)=>marks.push({camera:c.camera,before:c.model,after:s.after.corners[i].model}));
  }
  const mean=list=>list.reduce((a,b)=>a+b,0)/list.length,seen=marks.filter(m=>m.before!==null&&m.after!==null);
  return {colour:colours.length?{n:colours.length,before:mean(colours.map(c=>c.before)),after:mean(colours.map(c=>c.after)),list:colours}:null,
    corners:marks.length?{n:marks.length,both:seen.length,camera:mean(marks.map(m=>m.camera)),...Object.fromEntries(["before","after"].map(k=>[k,seen.length?mean(seen.map(m=>m[k])):null])),
      missing:Object.fromEntries(["before","after"].map(k=>[k,marks.filter(m=>m[k]===null).length]))}:null};
}

export const taskSheet=(name,n)=>`# ${name} · 哪一張更像照片

這個資料夾有 ${n} 張圖：\`q01.jpg\` 至 \`q${String(n).padStart(2,"0")}.jpg\`。每張左邊是實景照片，右邊是同一機位的兩個模型，A 和 B；上排是全景，下排是同一處的原尺寸局部。

逐張看，每張只答一件事：**A 和 B 哪一個更接近照片？** 答 \`A\`、\`B\` 或 \`tie\`（分不出、一樣好或一樣差），再用一句話寫出是哪一處令你這樣選。

- 看形狀、比例、構件、材質和顏色。照片裏的人、車、天氣和天空不算。
- 每張獨立作答，不用和其他題一致。有些題的 A 和 B 可能沒有分別。
- 只看這個資料夾裏的圖。不要讀其他檔案、原始碼或 git 記錄，也不要自己寫程式比較兩張圖。

把一個 JSON 物件寫到指定的檔案，${n} 題都要答，回覆只說寫好了：

\`\`\`json
{"judge":"子代理的名稱和模型","answers":{"1":{"closer":"A","why":"一句話"},"2":{"closer":"tie","why":"一句話"}}}
\`\`\`
`;

// Runs in the page. Shown at full size is the window of the size of one panel where the two models differ most. A place
// where the photograph is like neither, usually a tree or a bus in front, hardly counts.
const P=700,bar=44;
const loadScript=(name,data)=>`(async()=>{
  const got=await Promise.all(${JSON.stringify(data)}.map(async src=>{const i=new Image();i.src=src;await i.decode();return i;})),W=got[1].width,H=got[1].height,k=8,w=Math.ceil(W/k),h=Math.ceil(H/k);
  const small=(w,h)=>got.map(i=>{const c=new OffscreenCanvas(w,h),p=c.getContext("2d");p.imageSmoothingQuality="high";p.drawImage(i,0,0,w,h);return p.getImageData(0,0,w,h).data;}),[,a,b]=small(w,h),g=8,W8=Math.ceil(w/g),wide=small(W8,Math.ceil(h/g)),sum=new Float64Array((w+1)*(h+1));let apart=0;
  const gap=(p,q,i)=>Math.abs(p[i]-q[i])+Math.abs(p[i+1]-q[i+1])+Math.abs(p[i+2]-q[i+2]);
  for(let y=0;y<h;y++)for(let x=0,row=0;x<w;x++){const i=(y*w+x)*4,d=gap(a,b,i);if(d>24)apart++;const j=(Math.floor(y/g)*W8+Math.floor(x/g))*4;row+=Math.min(gap(wide[0],wide[1],j),gap(wide[0],wide[2],j))<120?d:d/20;sum[(y+1)*(w+1)+x+1]=sum[y*(w+1)+x+1]+row;}
  const cw=Math.min(w,Math.floor(${P}/k)),ch=Math.min(h,Math.floor(${P}/k));let best=[-1,0,0];
  for(let y=0;y+ch<=h;y+=2)for(let x=0;x+cw<=w;x+=2){const at=(r,c)=>sum[r*(w+1)+c],v=at(y+ch,x+cw)-at(y,x+cw)-at(y+ch,x)+at(y,x);if(v>best[0])best=[v,x,y];}
  (window.blind??={})[${JSON.stringify(name)}]={photo:got[0],before:got[1],after:got[2],W,H,crop:[best[1]*k,best[2]*k,Math.min(W,${P}),Math.min(H,${P})]};
  return apart/(w*h);
})()`;
const sheetScript=(q,n)=>`(()=>{
  const s=window.blind[${JSON.stringify(q.photo)}],k=Math.min(${P}/s.W,${P}/s.H),fh=Math.round(s.H*k),[x,y,w,h]=s.crop,c=document.createElement("canvas"),p=c.getContext("2d");
  c.width=${3*P+20};c.height=${bar}+fh+10+h;p.fillStyle="#0d1a21";p.fillRect(0,0,c.width,c.height);p.font="600 28px system-ui, sans-serif";p.textBaseline="middle";p.fillStyle="#ffd479";
  [["第 ${n} 題 · 照片",s.photo],["A",s[${JSON.stringify(q.a)}]],["B",s[${JSON.stringify(q.b)}]]].forEach(([t,i],j)=>{const l=j*${P+10},r=i.width/s.W,d=i.height/s.H;
    p.fillText(t,l+10,${bar/2});p.drawImage(i,l,${bar},s.W*k,fh);p.drawImage(i,x*r,y*d,w*r,h*d,l,${bar}+fh+10,w,h);});
  return c.toDataURL("image/jpeg",.92);})()`;

const bytes=data=>Buffer.from(data.split(",")[1],"base64"),json=async file=>JSON.parse(await readFile(file,"utf8"));

// The atlas as it was at a commit, in a folder of its own, with that commit's own list of landmarks.
async function atlas(ref,work,name,street){
  let tree=root;
  if(ref){
    tree=path.join(work,name);await mkdir(tree);const file=tree+".tar";
    for(const [command,args] of [["git",["archive","-o",file,ref,"src","tools","package.json"]],["tar",["-xf",file,"-C",tree]]]){const run=spawnSync(command,args,{cwd:root,encoding:"utf8"});assert(run.status===0,`${ref}: ${run.stderr}`);}
  }
  const load=file=>import(pathToFileURL(path.join(tree,"tools",file))),{source,atlasRoutes}=await load("registry.mjs");
  return serve(source,0,street?await streetPage(...street,{atlasRoutes,coreScripts:(await load("sandbox.mjs")).coreScripts}):atlasRoutes);
}

async function main([id,...args]){
  const value=name=>args.includes(name)?args[args.indexOf(name)+1]:null,street=/\.views\.json$/.test(id??"")?await json(path.resolve(id)):null,place=street?"street/"+path.basename(id).replace(".views.json",""):id??"",dir=path.join(root,"shots",place),keyFile=path.join(dir,"blind-key.json"),out=path.join(dir,"blind");
  if(id&&value("--answer")){
    const key=await json(keyFile),got=count(key.questions,(await json(path.resolve(value("--answer")))).answers),e=key.errors,n=(v,d=1)=>v===null?"—":v.toFixed(d);
    for(const [photo,r] of Object.entries(got.photos))console.log(`  ${photo}: ${{wins:"the new version",losses:"the old version",ties:"tie",split:"not the same answer both times"}[r]}`);
    console.log(`\nOld ${key.before} against new ${key.after}: new closer ${got.wins}, old closer ${got.losses}, tie ${got.ties}, contradictory ${got.split}.`);
    if(got.wins+got.losses)console.log(`A coin would favour one side this much ${(got.chance*100).toFixed(0)}% of the time.`);
    console.log(e.colour?`Colour, mean distance from the photograph on ${e.colour.n} swatches: old ${n(e.colour.before)}, new ${n(e.colour.after)}.`:"Colour: not measured (no swatches on these cameras).");
    console.log(e.corners?`Corners, mean miss on ${e.corners.both} of ${e.corners.n} marks in % of the picture's width: old ${n(e.corners.before,2)}, new ${n(e.corners.after,2)}; the camera itself ${n(e.corners.camera,2)}. No corner within a metre: old ${e.corners.missing.before}, new ${e.corners.missing.after}.`:"Corners: not measured (no marks on these cameras).");
    if(!got.reliable)console.log("UNRELIABLE: this judge saw a difference between two identical pictures. Ask another one.");
    console.log(`Verdict: ${got.verdict}`);return;
  }
  assert(id&&value("--before"),"Usage: npm run blind -- <id | views.json> --before <git ref> [--after <git ref>] [--cams cams.json] [--only a,b] | <id | views.json> --answer f.json");
  const only=value("--only")?.split(","),cams=street?Object.fromEntries(Object.entries(street.views).filter(([,v])=>v.file).map(([n,v])=>[n,{photo:v.file}])):value("--cams")?await json(path.resolve(value("--cams"))):
    Object.fromEntries(Object.entries((await json(path.join(dir,"match.json"))).photos).filter(([,p])=>p.relevant!==false&&p.hint?.at&&p.hint.to).map(([f,p])=>[f.replace(/\.\w+$/,""),{...p.hint,photo:f}]));
  const names=Object.keys(cams).filter(n=>cams[n].photo&&(!only||only.includes(n)));assert(names.length,"No camera with a photograph. There are: "+Object.keys(cams).join(", "));
  const work=await workFolder("blind"),shots=Object.fromEntries(names.map(n=>[n,{}])),photos={},page=await openPage({width:1400,height:900});
  try{
    for(const n of names)photos[n]="data:image/jpeg;base64,"+(await readFile(path.resolve(dir,street?"photos":"refs",cams[n].photo))).toString("base64");
    for(const name of ["before","after"]){
      const server=await atlas(value("--"+name),work,name,street&&[street,path.join(dir,"photos")]);
      try{
        if(street){
          await page.goto(server.url+"street");for(const text of await page.evaluate("window.done"))console.log("warn  "+text);
          for(const n of names){const [w,h]=await page.evaluate(`(async()=>{const i=new Image();i.src=${JSON.stringify(photos[n])};await i.decode();const k=1800/Math.max(i.width,i.height);return [i.width*k,i.height*k].map(Math.round);})()`);
            shots[n][name]={measured:{},corners:[],data:await page.evaluate(`window.shot(${JSON.stringify(n)},${w},${h})`)};}
          continue;
        }
        await page.goto(server.url+"?map=overview");assert(await page.waitFor("window.HK_LOADER&&window.THREE",20000),`The atlas did not load its scripts (${name}).`);
        await page.evaluate(`window.HK_LOADER.load(${JSON.stringify(id)})`);   // all that the viewer needs, in an older version as well
        for(const n of names){const {swatches,marks,at,to,fov,roll,night}=cams[n];shots[n][name]=await page.evaluate(roughScript(id,photos[n],{exact:{at,to,fov,roll,night},swatches,marks,plain:true,height:1800,caption:""}));}
      }finally{await server.close();}
    }
    for(const text of new Set(page.errors))console.log("Page error: "+String(text).slice(0,300));
    await page.goto("about:blank");const differ=[];
    for(const n of names){const share=await page.evaluate(loadScript(n,[photos[n],shots[n].before.data,shots[n].after.data]));console.log(`${n}: ${(share*100).toFixed(1)}% of the picture differs${share<.001?"; left out":""}`);if(share>=.001)differ.push(n);}
    assert(differ.length,"The two versions look the same from these cameras.");
    const list=questions(differ);await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
    for(const [i,q] of list.entries())await writeFile(path.join(out,`q${String(i+1).padStart(2,"0")}.jpg`),bytes(await page.evaluate(sheetScript(q,i+1))));
    const name=street?place.slice(7)+" 街景":(await json(path.join(root,"src/landmarks",id,"landmark.json"))).name;await writeFile(path.join(out,"task.md"),taskSheet(name,list.length));
    await writeFile(keyFile,JSON.stringify({before:value("--before"),after:value("--after")??"working tree",questions:list,errors:errors(shots)},null,1)+"\n");
    console.log(`Give a fresh judge shots/${place}/blind/task.md and a path for the answer, nothing else. Then: npm run blind -- ${id} --answer <file.json>`);
  }finally{await page.close();await rm(work,{recursive:true,force:true});}
}
if(process.argv[1]===fileURLToPath(import.meta.url))try{await main(process.argv.slice(2));}catch(error){console.error(error.message);process.exitCode=1;}
