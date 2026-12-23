// Pure parts of `npm run match`: edge maps, the camera score, the camera search, the local
// findings record (shots/<id>/match.json) and the public 差異清單 in the working note.
//
// The image functions take plain {width,height,data} objects. They run both here (tests) and
// inside the atlas page, where tools/match.mjs injects them with Function.prototype.toString, so
// each one must stay self-contained: no imports, no references to anything outside its body.

// Grayscale edge map from RGBA pixels: 3×3 box blur, Sobel magnitude, then keep the strongest
// `share` of pixels whose magnitude is also above `floor`. Alpha 0 counts as background.
export function edgeMap(image,share=.12,floor=24){
  const {width:w,height:h,data}=image,n=w*h,gray=new Float32Array(n),soft=new Float32Array(n),mag=new Float32Array(n);
  for(let i=0;i<n;i++)gray[i]=data[i*4+3]===0?0:.299*data[i*4]+.587*data[i*4+1]+.114*data[i*4+2];
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    let s=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)s+=gray[(y+dy)*w+x+dx];
    soft[y*w+x]=s/9;
  }
  const values=[];
  for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
    const p=(dx,dy)=>soft[(y+dy)*w+x+dx];
    const gx=p(1,-1)+2*p(1,0)+p(1,1)-p(-1,-1)-2*p(-1,0)-p(-1,1);
    const gy=p(-1,1)+2*p(0,1)+p(1,1)-p(-1,-1)-2*p(0,-1)-p(1,-1);
    const m=Math.hypot(gx,gy);mag[y*w+x]=m;if(m>0)values.push(m);
  }
  values.sort((a,b)=>b-a);
  const cut=Math.max(floor,values[Math.min(values.length-1,Math.floor(values.length*share))]??Infinity);
  const out=new Uint8Array(n);
  for(let i=0;i<n;i++)if(mag[i]>=cut)out[i]=1;
  return {width:w,height:h,data:out};
}

// Edges of a model render whose pixels carry linear depth (metres / 400 in 16 bits over red and
// green; alpha 0 where nothing was drawn). An edge is the model's outline or a jump in depth:
// eaves in front of walls, a gate in front of a hall. Fine relief such as tile rows and
// balusters moves depth by centimetres and is left out, so it cannot line up by accident with
// scaffolding or railings in a photograph.
export function modelEdges(image,jump=.05){
  const {width:w,height:h,data}=image,n=w*h,mask=new Uint8Array(n),depth=new Float32Array(n),out=new Uint8Array(n);
  for(let i=0;i<n;i++){mask[i]=data[i*4+3]>127?1:0;depth[i]=(data[i*4]*256+data[i*4+1])/65535*400;}
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    const i=y*w+x;
    if(!mask[i])continue;
    if(!mask[i-1]||!mask[i+1]||!mask[i-w]||!mask[i+w]){out[i]=1;continue;}
    for(const j of [i+1,i+w,i-1,i-w]){
      const near=Math.min(depth[i],depth[j]);
      if(depth[i]-depth[j]>Math.max(.35,near*jump)){out[i]=1;break;}
    }
  }
  return {edges:{width:w,height:h,data:out},mask:{width:w,height:h,data:mask}};
}

// Two-pass 3-4 chamfer distance (in pixels, roughly) to the nearest set pixel.
export function distanceMap(map){
  const {width:w,height:h,data}=map,big=1e6,d=new Float32Array(w*h);
  for(let i=0;i<w*h;i++)d[i]=data[i]?0:big;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x;let v=d[i];
    if(x>0)v=Math.min(v,d[i-1]+3);
    if(y>0){v=Math.min(v,d[i-w]+3);if(x>0)v=Math.min(v,d[i-w-1]+4);if(x<w-1)v=Math.min(v,d[i-w+1]+4);}
    d[i]=v;
  }
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){
    const i=y*w+x;let v=d[i];
    if(x<w-1)v=Math.min(v,d[i+1]+3);
    if(y<h-1){v=Math.min(v,d[i+w]+3);if(x<w-1)v=Math.min(v,d[i+w+1]+4);if(x>0)v=Math.min(v,d[i+w-1]+4);}
    d[i]=v;
  }
  for(let i=0;i<w*h;i++)d[i]/=3;
  return d;
}

// How well a rendered model lines up with a photograph, from 0 (chance) to 1.
// precision: model edges that land on photo edges; recall: photo edges inside the model's
// outline that a model edge explains. Both are corrected for chance, so a cluttered photograph
// (trees, scaffolding) does not reward any camera. A model that fills almost the whole frame
// (camera inside a wall) or almost none of it scores 0.
export function edgeScore(photoEdges,model,sigma=2.5){
  const {edges,mask}=model,{width:w,height:h}=photoEdges,n=w*h;
  let area=0;for(let i=0;i<n;i++)area+=mask.data[i];
  const fill=area/n;
  if(fill<.02||fill>.9)return {score:0,precision:0,recall:0,fill};
  const near=d=>Math.exp(-(d*d)/(2*sigma*sigma));
  const toPhoto=distanceMap(photoEdges),toModel=distanceMap(edges);
  let chanceP=0;for(let i=0;i<n;i++)chanceP+=near(toPhoto[i]);chanceP/=n;
  let p=0,pn=0;for(let i=0;i<n;i++)if(edges.data[i]){p+=near(toPhoto[i]);pn++;}
  // Recall is counted inside the outline grown by a few pixels, against the chance of a photo
  // edge pixel landing near a model edge anywhere in that region. This is strict: a compact
  // model shifted by a few pixels loses most of its recall, so the search needs starts near
  // the answer (GPS, a hint, or the reviewer's grid).
  const region=distanceMap(mask);
  let r=0,rn=0,chanceR=0,cn=0;
  for(let i=0;i<n;i++){
    if(region[i]>4)continue;
    chanceR+=near(toModel[i]);cn++;
    if(photoEdges.data[i]){r+=near(toModel[i]);rn++;}
  }
  if(!pn||!rn)return {score:0,precision:0,recall:0,fill};
  chanceR/=cn;
  const lift=(v,c)=>Math.max(0,(v-c)/Math.max(1e-6,1-c));
  const precision=lift(p/pn,chanceP),recall=lift(r/rn,chanceR);
  const score=precision+recall>0?2*precision*recall/(precision+recall):0;
  return {score,precision,recall,fill};
}

// Pattern search over a small parameter vector. `evaluate(params)` returns a score (higher is
// better, may be async). `starts` are candidate starting points, `steps` the first step for
// each parameter, `bounds` optional [min,max] per parameter. Keeps the best `keep` starts and
// refines each, halving the steps `halvings` times, within `maxEvals` evaluations in all.
// Returns the best, plus every refined start (`refined`, best first) for a second stage.
export async function search(evaluate,{starts,steps,bounds=[],keep=3,halvings=3,maxEvals=400}){
  let evals=0;
  const clamp=p=>p.map((v,i)=>bounds[i]?Math.min(bounds[i][1],Math.max(bounds[i][0],v)):v);
  const score=async p=>{evals++;return await evaluate(p);};
  const scored=[];
  for(const start of starts){const p=clamp(start);scored.push({params:p,score:await score(p)});}
  scored.sort((a,b)=>b.score-a.score);
  let best=scored[0];const refined=[];
  for(const seed of scored.slice(0,keep)){
    let current={...seed},step=steps.slice();
    for(let round=0;round<=halvings&&evals<maxEvals;round++){
      let improved=true;
      while(improved&&evals<maxEvals){
        improved=false;
        for(let i=0;i<step.length&&evals<maxEvals;i++)for(const sign of [1,-1]){
          const trial=current.params.slice();trial[i]+=sign*step[i];
          const p=clamp(trial);if(p[i]===current.params[i])continue;
          const s=await score(p);
          if(s>current.score+1e-4){current={params:p,score:s};improved=true;}
        }
        // Stuck on single moves: try two parameters at once. One edge already lined up holds a
        // single move in place (moving closer and narrowing the view, say); a pair moves the
        // other edges while keeping it.
        if(!improved)for(let i=0;i<step.length&&!improved&&evals<maxEvals;i++)for(let j=i+1;j<step.length&&!improved&&evals<maxEvals;j++)
          for(const [a,b] of [[1,1],[1,-1],[-1,1],[-1,-1]]){
            if(evals>=maxEvals)break;
            const trial=current.params.slice();trial[i]+=a*step[i];trial[j]+=b*step[j];
            const p=clamp(trial),s=await score(p);
            if(s>current.score+1e-4){current={params:p,score:s};improved=true;break;}
          }
      }
      step=step.map(v=>v/2);
    }
    refined.push(current);
    if(current.score>best.score)best=current;
  }
  refined.sort((a,b)=>b.score-a.score);
  return {...best,evals,refined};
}

// ---- The local record a reviewer fills, shots/<id>/match.json.

export const aspects={
  massing:"體量與比例",bays:"層數與開間",roofline:"屋頂與脊飾",openings:"門窗與閘欄",materials:"材質與顏色",
  signature:"專屬構件",interior:"室內氣氛",context:"周邊環境",scale:"人物與尺度",detail:"缺少的細節",
};
export const severities={severe:"嚴重",moderate:"一般",minor:"輕微"};
export const statuses={open:"未處理",fixed:"已修正",kept:"保留"};

// Commons dates are free text ("2025-11-15", "2016", "3 July 2009"). A sortable YYYY[-MM[-DD]]
// or "" when no year can be read.
export function dateKey(taken){
  const s=String(taken??"").trim(),iso=s.match(/^(\d{4})(?:[-:.](\d{2}))?(?:[-:.](\d{2}))?/);
  if(iso)return [iso[1],iso[2],iso[3]].filter(Boolean).join("-");
  return s.match(/\b(1[89]\d{2}|20\d{2})\b/)?.[1]??"";
}

export function blankMatch(id,photos){
  return {id,state:photos.map(p=>dateKey(p.taken)).filter(Boolean).sort().at(-1)?.slice(0,7)??"",round:1,reviewer:"",
    photos:Object.fromEntries(photos.map(p=>[p.file,{relevant:null}])),findings:[]};
}

// Returns a list of problems; empty means the record is usable.
export function checkMatch(match,photoFiles){
  const problems=[],files=new Set(photoFiles);
  if(!match||typeof match!=="object")return ["match.json is not an object."];
  if(!/^\d{4}(-\d{2})?$/.test(match.state??""))problems.push('state: the date of the real state being modelled, as "YYYY" or "YYYY-MM".');
  if(!Number.isInteger(match.round)||match.round<1)problems.push("round: a whole number from 1.");
  for(const [file,entry] of Object.entries(match.photos??{})){
    if(!files.has(file))problems.push(`photos.${file}: no such photograph in refs/index.json.`);
    if(entry&&![true,false,null,undefined].includes(entry.relevant))problems.push(`photos.${file}.relevant: true, false or null.`);
    const hint=entry?.hint;
    const known=["bearing","distance","from","eye","fov","pan","tilt","view"];
    if(hint&&(typeof hint!=="object"||!Object.keys(hint).length||Object.keys(hint).some(k=>!known.includes(k))))
      problems.push(`photos.${file}.hint: bearing and distance, or from [lng, lat], plus optional eye, fov, pan, tilt; or view (one of the viewer's detail views).`);
    else if(hint&&("bearing" in hint)!==("distance" in hint))problems.push(`photos.${file}.hint: bearing and distance go together.`);
  }
  (match.findings??[]).forEach((f,i)=>{
    const at=`findings[${i}]`;
    if(!(f.aspect in aspects))problems.push(`${at}.aspect: one of ${Object.keys(aspects).join(", ")}.`);
    if(!f.part)problems.push(`${at}.part: which part of the building.`);
    if(!files.has(f.photo))problems.push(`${at}.photo: a photograph file from refs/index.json.`);
    else if(match.photos?.[f.photo]?.relevant===false)problems.push(`${at}.photo: ${f.photo} is marked not relevant.`);
    for(const key of ["real","model"])if(!f[key]||f[key].length<4)problems.push(`${at}.${key}: describe what the ${key==="real"?"photograph":"model"} shows.`);
    if(!(f.severity in severities))problems.push(`${at}.severity: severe, moderate or minor.`);
    if(!(f.status in statuses))problems.push(`${at}.status: open, fixed or kept.`);
    if(f.status==="kept"&&!f.reason)problems.push(`${at}.reason: say why it is kept.`);
    if(f.severity==="severe"&&f.status==="kept")problems.push(`${at}: a severe finding cannot be kept; fix it or argue it down to moderate.`);
    if(!f.fix&&f.status!=="fixed")problems.push(`${at}.fix: how to close the gap.`);
  });
  return problems;
}

// ---- The public summary in studio/landmarks/<id>.md. No photographs and no local paths: each
// row links the photograph's page and gives its date.

const header="| 部位 | 項目 | 照片 | 實景 | 模型 | 嚴重度 | 處理 | 狀態 |";
const cell=text=>String(text??"").replace(/\|/g,"\\|").replace(/\s+/g," ").trim();

export function noteSection(match,index){
  const byFile=new Map(index.map(p=>[p.file,p]));
  const lines=["## 差異清單","",
    "由沒有參與建模的複核者，把模型和有日期的實景照片並排比對後填寫（`npm run match`，規範見 studio/QUALITY.md）。","",
    `對照輪數 ${match.round}`,`實景狀態 ${match.state}`,`複核者 ${cell(match.reviewer)||"待填"}`,"",header,"|---|---|---|---|---|---|---|---|"];
  for(const f of match.findings??[]){
    const p=byFile.get(f.photo);
    const photo=p?`[${dateKey(p.taken)||cell(p.taken)||"日期不明"}](${p.page})`:"待填";
    const handled=f.status==="kept"?`${cell(f.fix)}；保留原因：${cell(f.reason)}`:cell(f.fix);
    lines.push("| "+[cell(f.part),aspects[f.aspect]??"待填",photo,cell(f.real),cell(f.model),severities[f.severity]??"待填",handled||"—",statuses[f.status]??"待填"].join(" | ")+" |");
  }
  return lines.join("\n")+"\n";
}

// Replace or insert the section: after 交付複核's own block, before the next "## ".
export function withSection(text,section){
  const start=text.search(/^## 差異清單\s*$/m);
  if(start>=0){
    const rest=text.slice(start).split("\n").slice(1).join("\n");
    const end=rest.search(/^## /m);
    return text.slice(0,start)+section+"\n"+(end<0?"":rest.slice(end));
  }
  for(const anchor of ["## 空間抽查","## 現況","## 學到甚麼"]){
    const at=text.search(new RegExp(`^${anchor}\\s*$`,"m"));
    if(at>=0)return text.slice(0,at)+section+"\n"+text.slice(at);
  }
  return text.replace(/\s*$/,"\n\n")+section;
}

// Structural check of the public 差異清單. CI cannot see the photographs, so this only holds
// the record to its shape: dated, linked photographs; resolved severe findings; a second
// round whenever something was fixed.
export function readDiffs(text){
  const start=text.search(/^## 差異清單\s*$/m);
  if(start<0)throw new Error("Missing ## 差異清單. Run npm run match -- <id>, have an independent reviewer fill shots/<id>/match.json, then npm run match -- <id> --note.");
  const rest=text.slice(start).split("\n").slice(1).join("\n");
  const end=rest.search(/^## /m),block=end<0?rest:rest.slice(0,end);
  const line=name=>block.split("\n").map(l=>l.trim()).find(l=>l.startsWith(name+" "))?.slice(name.length+1).trim();
  const rounds=Number(line("對照輪數"));
  if(!Number.isInteger(rounds)||rounds<1)throw new Error("差異清單: 對照輪數 must be a whole number from 1.");
  if(!/^\d{4}(-\d{2})?$/.test(line("實景狀態")??""))throw new Error("差異清單: 實景狀態 must be YYYY or YYYY-MM, the date of the state the model follows.");
  const who=line("複核者");
  if(!who||/待填/.test(who))throw new Error("差異清單: name the 複核者 (an independent reviewer, not the builder).");
  const lines=block.split("\n").map(l=>l.trim()),first=lines.findIndex(l=>l.startsWith("|"));
  const table=[];
  if(first>=0)for(const l of lines.slice(first)){if(!l.startsWith("|"))break;table.push(l.replace(/^\||\|$/g,"").split(/(?<!\\)\|/).map(c=>c.trim()));}
  const body=table.slice(1).filter(c=>!c.every(x=>/^:?-+:?$/.test(x)));
  if(!body.length)throw new Error("差異清單: no rows. Even a close match leaves differences; record them.");
  let fixed=0;
  for(const cells of body){
    const [part,aspect,photo,real,model,severity,handled,status]=cells;
    const label=(part||"row").slice(0,30);
    if(cells.length!==8||[part,aspect,photo,real,model,severity,status].some(c=>!c||/待填/.test(c)))throw new Error(`差異清單 "${label}": incomplete row.`);
    if(!Object.values(aspects).includes(aspect))throw new Error(`差異清單 "${label}": unknown 項目 ${aspect}.`);
    if(!/https?:\/\//.test(photo)||!/\d{4}/.test(photo))throw new Error(`差異清單 "${label}": 照片 needs the photograph's link and its date.`);
    if(!Object.values(severities).includes(severity))throw new Error(`差異清單 "${label}": 嚴重度 is 嚴重, 一般 or 輕微.`);
    if(!Object.values(statuses).includes(status))throw new Error(`差異清單 "${label}": 狀態 is 已修正, 保留 or 未處理.`);
    if(severity==="嚴重"&&status!=="已修正")throw new Error(`差異清單 "${label}": a 嚴重 difference must be fixed before delivery.`);
    if(severity==="一般"&&status==="未處理")throw new Error(`差異清單 "${label}": fix a 一般 difference or keep it with a reason.`);
    if(status==="保留"&&!/保留原因：\S/.test(handled??""))throw new Error(`差異清單 "${label}": say why it is kept (保留原因：…).`);
    if(status==="已修正")fixed++;
  }
  if(fixed&&rounds<2)throw new Error("差異清單: something was fixed, so match again after the fix and record 對照輪數 2 or more.");
  return {rounds,rows:body.length,fixed};
}

// Photographs older than the modelled state by more than `years` may show something that has
// since changed (Che Kung Temple's main hall was re-roofed between 2007 and 2025).
export function stale(taken,state,years=5){
  const a=Number(dateKey(taken).slice(0,4)),b=Number(dateKey(state).slice(0,4));
  return Number.isFinite(a)&&a>0&&Number.isFinite(b)&&b>0&&b-a>years;
}
