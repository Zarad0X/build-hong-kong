import {rows,section} from "./plan.mjs";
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

// The items of the general standard (studio/QUALITY.md「通用標準」): three viewing distances, then
// the kinds of part. A finding names one of them, and a reviewer gives each a verdict every round.
export const aspects={
  far:"地圖遠看",street:"街上看",near:"走近看",
  massing:"體量與比例",metal:"金屬",glass:"玻璃",masonry:"石材磚瓦",signature:"標誌構件",
  entrance:"入口與地面層",interior:"室內",planting:"綠植",context:"周邊",
};
const always=["far","street","near","massing"];
export const verdicts={pass:"合格",fail:"不合格",na:"不適用",unknown:"照片不足"};
export const severities={severe:"嚴重",moderate:"一般",minor:"輕微"};
// "addressed" is the builder's word and "confirmed" a later reviewer's; only the second counts.
export const statuses={open:"未處理",addressed:"建模者稱已處理",confirmed:"複核者確認已修正",kept:"保留"};
const unrecorded="未記錄";
const same=(a,b)=>String(a??"").trim().toLowerCase()===String(b??"").trim().toLowerCase();

// Commons dates are free text ("2025-11-15", "2016", "3 July 2009"). A sortable YYYY[-MM[-DD]]
// or "" when no year can be read.
export function dateKey(taken){
  const s=String(taken??"").trim(),iso=s.match(/^(\d{4})(?:[-:.](\d{2}))?(?:[-:.](\d{2}))?/);
  if(iso)return [iso[1],iso[2],iso[3]].filter(Boolean).join("-");
  return s.match(/\b(1[89]\d{2}|20\d{2})\b/)?.[1]??"";
}

// What to keep of a Commons date: the day of a timestamp, or the words of a written date, whose
// year often comes last ("Taken on 1 March 2015").
export const takenOn=text=>/^\d{4}/.test(text)?text.slice(0,10):text.slice(0,40);

// The Wikimedia Commons files a text links to, each once, under the name Commons gives them.
export function citedFiles(text){
  const files=new Set();
  for(const [,raw] of text.matchAll(/commons\.(?:m\.)?wikimedia\.org\/wiki\/File:([^\s"'<>|\]]+)/g)){
    // A Markdown link ends at its bracket, while a title may contain a pair of its own.
    let name=raw,depth=0;
    for(let i=0;i<raw.length;i++){
      if(raw[i]==="(")depth++;
      else if(raw[i]===")"&&--depth<0){name=raw.slice(0,i);break;}
    }
    name=name.replace(/[?#].*$/,"").replace(/[.,;:。，；、）]+$/,"");
    try{name=decodeURIComponent(name);}catch{/* a lone percent sign in a title */}
    if(/\.\w{3,4}$/.test(name))files.add(name.replaceAll("_"," "));
  }
  return [...files];
}

export function blankMatch(id,photos){
  return {id,state:photos.map(p=>dateKey(p.taken)).filter(Boolean).sort().at(-1)?.slice(0,7)??"",round:1,builder:"",reviews:[],
    photos:Object.fromEntries(photos.map(p=>[p.file,{relevant:null}])),findings:[]};
}

// Records made before each round named its reviewer and model. A difference marked "fixed" there
// may have been marked by the builder, so it becomes the builder's claim and a new round has to
// confirm it. Returns true when the record was converted.
const oldAspects={bays:"massing",roofline:"massing",scale:"massing",openings:"entrance",detail:"near"};
const material=(...texts)=>{for(const t of texts){if(/鋼|金屬|銅|鋁/.test(t))return "metal";if(/玻璃|幕牆/.test(t))return "glass";}return "masonry";};
export function upgradeMatch(match){
  if(!match||Array.isArray(match.reviews))return false;
  match.builder??="";
  if(!match.reviewer&&!match.findings?.length){delete match.reviewer;match.reviews=[];return true;}
  match.reviews=Array.from({length:match.round||1},(_,i)=>({round:i+1,model:unrecorded,
    reviewer:i+1===match.round&&match.reviewer||unrecorded,verdicts:{}}));
  match.round=match.reviews.length+1;
  delete match.reviewer;
  for(const f of match.findings??[]){
    f.aspect=f.aspect==="materials"?material(f.part,f.real):oldAspects[f.aspect]??f.aspect;
    f.raised??=1;
    if(f.status==="fixed")f.status="addressed";
  }
  return true;
}

// Differences that need another look. A minor one left as it is does not.
const waiting=(f,sheet=false)=>(f.status==="addressed"||f.status==="open"&&f.severity!=="minor")&&(!sheet||f.severity==="severe");
// From the second round a reviewer looks again only at what changed. The other items keep the
// verdict of the round that gave it ("from"). What a passer-by sees is judged every round, on
// fresh pictures from standing height: that is where a repair that spoiled something else shows.
const everyRound=["street","near"];
const before=match=>match.reviews.findLast(r=>r.round<match.round);
// What a reviewer is asked about in this round. With a feature sheet that is the severe differences, and under an item that
// failed also the others said to be repaired: nobody else can lift the "fail", and it blocks delivery.
export const asked=(match,f)=>waiting(f,match.sheet)||f.status==="addressed"&&before(match)?.verdicts?.[f.aspect]?.verdict==="fail";
function carried(match){
  const last=before(match),again=new Set([...everyRound,...(match.findings??[]).filter(f=>asked(match,f)).map(f=>f.aspect)]);
  return Object.fromEntries(Object.entries(last?.verdicts??{}).filter(([key,v])=>!again.has(key)&&(v.verdict!=="fail"||match.sheet)).map(([key,v])=>[key,{...v,from:v.from??last.round}]));
}

// Photographs to start from while nobody has judged them: those that name the place, and the newest
// ones taken beside it. Pictures of the street carry the name of the street, not of the building,
// and they are the ones that show its shops as they are now.
export const besideLimit=20;
export function likely(photos,breadth=0){
  const about=p=>p.named||p.found==="category"||p.found==="cited";
  const beside=photos.filter(p=>!about(p)&&p.placed&&p.distance<=breadth/2+40)
    .sort((a,b)=>dateKey(b.taken).localeCompare(dateKey(a.taken))).slice(0,besideLimit);
  return photos.filter(p=>about(p)||beside.includes(p));
}
export const unjudged=match=>Object.entries(match.photos??{}).filter(([,p])=>typeof p?.relevant!=="boolean").map(([f])=>f);

// What the model says in writing, from the text drawn on its textures: [canvas, text] in the order
// drawn. Letters painted one by one are put together again; numbers and single letters are left out.
export function wording(calls){
  const out=[];let last,run="";
  const flush=()=>{if(run)out.push(run);run="";};
  for(const [sheet,raw] of calls){
    const text=String(raw).trim();
    if([...text].length===1){if(sheet!==last)flush();run+=text;last=sheet;continue;}
    flush();last=sheet;out.push(text);
  }
  flush();
  const tidy=t=>t.replace(/\s+/g," ").replace(/(?<=\p{Script=Han}) (?=\p{Script=Han})/gu,"");
  return [...new Set(out.map(tidy))].filter(t=>/\p{Script=Han}{2}|\p{L}{3}/u.test(t));
}
// Keeps the reviewer's answer for wording that is still on the model.
export function openSigns(match,words){
  match.signs=Object.fromEntries(words.map(w=>[w,match.signs?.[w]??{seen:null}]));
}

// The photographs to render: the named files or items of the standard; without names, all the
// relevant ones in the first round and those of unsettled differences afterwards.
export function photosFor(match,names=[]){
  const files=Object.entries(match.photos??{}).filter(([,p])=>p?.relevant===true).map(([f])=>f),findings=match.findings??[];
  if(!names.length){
    if(!(match.round>1))return files;
    const open=new Set(findings.filter(f=>asked(match,f)).map(f=>f.photo));
    return files.filter(f=>open.has(f));
  }
  const wanted=new Set(),reviews=match.reviews??[];
  for(const name of names){
    const file=name.replace(/\.jpg$/,"")+".jpg",item=Object.keys(aspects).find(k=>k===name||aspects[k]===name);
    if(item){
      for(const f of findings)if(f.aspect===item)wanted.add(f.photo);
      for(const r of reviews)if(r.verdicts?.[item]?.photo)wanted.add(r.verdicts[item].photo);
    }else if(file in (match.photos??{}))wanted.add(file);
    else throw new Error(`"${name}" is neither a photograph of this landmark nor an item of the standard (${Object.keys(aspects).join(", ")}).`);
  }
  return [...wanted];
}

// The entry of the current round, tied to the model that was rendered for it. A round that has
// been reviewed belongs to the model its reviewer saw; a changed model needs another round.
export function openRound(match,key,eye){
  const review=match.reviews.find(r=>r.round===match.round);
  if(review?.reviewer&&review.model!==key)
    throw new Error(`The model has changed since round ${match.round} was reviewed, so that review no longer describes it. Set "round" to ${match.round+1} in match.json and run this again, then have a reviewer look at the new pictures.`);
  if(review)return Object.assign(review,{model:key,eye});
  match.reviews.push({round:match.round,reviewer:"",model:key,eye,verdicts:carried(match)});
  return match.reviews.at(-1);
}

// A place in the model's own metres.
export const point=p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite);

// Returns a list of problems; empty means the record is usable.
export function checkMatch(match,photoFiles){
  const problems=[],files=new Set(photoFiles);
  if(!match||typeof match!=="object")return ["match.json is not an object."];
  if(!/^\d{4}(-\d{2})?$/.test(match.state??""))problems.push('state: the date of the real state being modelled, as "YYYY" or "YYYY-MM".');
  if(!Number.isInteger(match.round)||match.round<1)problems.push("round: a whole number from 1.");
  const photo=(at,file)=>{
    if(!files.has(file))problems.push(`${at}.photo: a photograph file from refs/index.json.`);
    else if(match.photos?.[file]?.relevant===false)problems.push(`${at}.photo: ${file} is marked not relevant.`);
  };
  for(const [file,entry] of Object.entries(match.photos??{})){
    if(!files.has(file))problems.push(`photos.${file}: no such photograph in refs/index.json.`);
    if(entry&&![true,false,null,undefined].includes(entry.relevant))problems.push(`photos.${file}.relevant: true, false or null.`);
    const hint=entry?.hint;
    const known=["bearing","distance","from","eye","fov","pan","tilt","view","at","to","roll","night"];
    if(hint&&(typeof hint!=="object"||!Object.keys(hint).length||Object.keys(hint).some(k=>!known.includes(k))))
      problems.push(`photos.${file}.hint: bearing and distance, or from [lng, lat], plus optional eye, fov, pan, tilt; or view (one of the viewer's detail views); or at and to, plus optional fov, roll, night.`);
    else if(hint&&("bearing" in hint)!==("distance" in hint))problems.push(`photos.${file}.hint: bearing and distance go together.`);
    else if(hint&&("at" in hint||"to" in hint)&&![hint.at,hint.to].every(point))problems.push(`photos.${file}.hint: at and to go together, each [x, y, z] in the model's own metres.`);
  }
  const reviews=match.reviews??[];
  reviews.forEach((r,i)=>{
    const at=`reviews[${i}]`;
    if(r.round!==i+1||r.round>match.round)problems.push(`${at}.round: one entry per round, from 1, none after the current round ${match.round}.`);
    if(r.reviewer&&match.builder&&same(r.reviewer,match.builder))problems.push(`${at}.reviewer: ${r.reviewer} built the model; another person or a fresh agent reviews it.`);
    for(const [key,v] of Object.entries(r.verdicts??{})){
      const here=`${at}.verdicts.${key}`;
      if(!(key in aspects)){problems.push(`${here}: one of ${Object.keys(aspects).join(", ")}.`);continue;}
      if(!(v?.verdict in verdicts)){problems.push(`${here}.verdict: pass, fail, na or unknown.`);continue;}
      if(!v.why)problems.push(`${here}.why: what the pictures show, or why the item does not apply or cannot be judged.`);
      if(v.verdict==="pass")photo(here,v.photo);
      if(v.from!==undefined){
        if(!(v.from<r.round))problems.push(`${here}.from: the earlier round that gave this verdict.`);
        else if(everyRound.includes(key))problems.push(`${here}: judged again in every round, from the pictures at standing height.`);
        else if((match.findings??[]).some(f=>f.aspect===key&&(f.confirmed===r.round||f.raised===r.round)))problems.push(`${here}: a difference under this item was settled or found in this round, so it needs a new verdict (remove "from").`);
      }
      if(v.verdict==="na"&&always.includes(key))problems.push(`${here}: every place is seen this way; use unknown when the photographs do not show it.`);
    }
  });
  for(const [words,a] of Object.entries(match.signs??{})){
    const at=`signs["${words}"]`;
    if(![true,false,null].includes(a?.seen))problems.push(`${at}.seen: true, false or null.`);
    else if(a.seen)photo(at,a.photo);
    else if(a.seen===false&&!a.why&&!a.source)problems.push(`${at}.why: what the photographs show there instead, or that none shows it; or a link as source.`);
  }
  (match.findings??[]).forEach((f,i)=>{
    const at=`findings[${i}]`;
    if(!(f.aspect in aspects))problems.push(`${at}.aspect: one of ${Object.keys(aspects).join(", ")}.`);
    if(!f.part)problems.push(`${at}.part: which part of the building.`);
    photo(at,f.photo);
    for(const key of ["real","model"])if(!f[key]||f[key].length<4)problems.push(`${at}.${key}: describe what the ${key==="real"?"photograph":"model"} shows.`);
    if(!(f.severity in severities))problems.push(`${at}.severity: severe, moderate or minor.`);
    if(!Number.isInteger(f.raised)||f.raised<1||f.raised>match.round)problems.push(`${at}.raised: the round that found it.`);
    if(f.status==="fixed")problems.push(`${at}.status: "fixed" does not say who judged it. The builder writes "addressed"; a reviewer in a later round writes "confirmed".`);
    else if(!(f.status in statuses))problems.push(`${at}.status: open, addressed, confirmed or kept.`);
    if(f.status==="confirmed"&&!(f.confirmed>f.raised&&reviews.some(r=>r.round===f.confirmed&&r.reviewer)))
      problems.push(`${at}.confirmed: the later round whose named reviewer confirmed the fix. Until then the status is "addressed".`);
    if(f.status==="kept"&&!f.reason)problems.push(`${at}.reason: say why it is kept.`);
    if(f.severity==="severe"&&f.status==="kept")problems.push(`${at}: a severe finding cannot be kept; fix it, or a reviewer lowers its severity.`);
    if(!f.fix&&f.status!=="confirmed")problems.push(`${at}.fix: how to close the gap.`);
  });
  return problems;
}

// Pictures the last round rests on that show an older model than its review names: those of the
// verdicts it gave itself and of the differences it found or settled. The rest may stay behind.
export function outdated(match){
  const last=match.reviews?.at(-1),used=new Set();
  for(const [key,v] of Object.entries(last?.verdicts??{}))if(v.photo&&v.from===undefined&&!everyRound.includes(key))used.add(v.photo);
  for(const f of match.findings??[])if(f.confirmed===last?.round||f.raised===last?.round)used.add(f.photo);
  return [...used].filter(f=>match.photos?.[f]?.solved&&match.photos[f].solved.model!==last.model);
}

// ---- The public summary in studio/landmarks/<id>.md. No photographs and no local paths: each
// row links the photograph's page and gives its date.

const tables={
  rounds:["輪次","複核者","模型版本","行人視角"],
  verdicts:["標準","結論","依據"],
  findings:["部位","項目","照片","實景","模型","嚴重度","處理","輪次","狀態"],
  signs:["模型上的文字","結論","依據"],
  colours:["材料","照片","照片顏色","模型顏色","差別","說明"],
};
const heads={rounds:"### 複核輪次",verdicts:"### 逐項結論",findings:"### 差異",signs:"### 招牌和文字",colours:"### 量色"};
const signSeen="照片讀得到",signElse="另有來源",signNone="沒有依據";
const cell=text=>String(text??"").replace(/\|/g,"\\|").replace(/\s+/g," ").trim();
const eyeLabels={street:"街上",near:"近牆",views:"登記視角"};
const eyeText=eye=>Object.entries(eyeLabels).filter(([k])=>eye?.[k]).map(([k,label])=>`${label} ${eye[k]}`).join("、")||"沒有";

export function noteSection(match,index){
  const byFile=new Map(index.map(p=>[p.file,p]));
  const link=file=>{const p=byFile.get(file);return p?`[${dateKey(p.taken)||cell(p.taken)||"日期不明"}](${p.page})`:"待填";};
  const reviews=match.reviews??[],last=reviews.at(-1);
  const table=(name,rows)=>[heads[name],"",`| ${tables[name].join(" | ")} |`,"|"+"---|".repeat(tables[name].length),...rows.map(r=>`| ${r.join(" | ")} |`),""];
  return ["## 差異清單","",
    "由沒有參與建模的複核者，把模型和這裡有日期的實景照片並排比對後填寫（`npm run match`，標準見 studio/QUALITY.md）。","",
    `實景狀態 ${match.state}`,"",`建模者 ${cell(match.builder)||"待填"}`,"",
    ...(match.rough?[`草模對照 ${match.rough.date}，${match.rough.photos.length} 張照片：${cell(match.rough.changed)||"待填"}`,""]:[]),
    ...(match.delivered?[`交付版本 ${match.delivered.model}：${cell(match.delivered.why)}`,""]:[]),
    ...table("rounds",reviews.map(r=>[r.round,cell(r.reviewer)||"待填",r.model||"待填",r.model===unrecorded?unrecorded:eyeText(r.eye)])),
    ...table("verdicts",Object.entries(aspects).map(([key,label])=>{
      const v=last?.verdicts?.[key];
      return [label,verdicts[v?.verdict]??"待填",v?`${v.photo?link(v.photo)+" ":""}${cell(v.why)}${v.from?`（沿用第 ${v.from} 輪）`:""}`:"待填"];
    })),
    ...table("findings",(match.findings??[]).map(f=>[cell(f.part),aspects[f.aspect]??"待填",link(f.photo),cell(f.real),cell(f.model),severities[f.severity]??"待填",
      (f.status==="kept"?`${cell(f.fix)}；保留原因：${cell(f.reason)}`:cell(f.fix))||"—",
      f.status==="confirmed"?`${f.raised}→${f.confirmed}`:f.raised??"待填",statuses[f.status]??"待填"])),
    ...(Object.keys(match.signs??{}).length?table("signs",Object.entries(match.signs).map(([text,a])=>[cell(text),
      a.seen===true?signSeen:a.seen===false?a.source?signElse:signNone:"待填",
      a.seen===true?link(a.photo):a.seen===false?cell(a.source||a.why):"待填"])):[]),
    ...(match.colours?.length?table("colours",match.colours.map(c=>[cell(c.what),link(c.photo),c.from,c.to,(c.large?"大：":"")+(cell(c.gap)||"接近"),cell(c.why)||"—"])):[]),
  ].join("\n").trimEnd()+"\n";
}

// Replace or insert the section, before the next "## ".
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

// The tables of a note's 差異清單: arrays of cells under each heading.
export function diffTables(text){
  const block=section(text,"差異清單");
  if(block===null)return null;
  const lines=block.split("\n").map(l=>l.trim());
  const line=name=>lines.find(l=>l.startsWith(name+" "))?.slice(name.length+1).trim();
  const table=name=>{
    const at=lines.indexOf(heads[name]);
    if(at<0)return null;
    const body=lines.slice(at+1),stop=body.findIndex(l=>l.startsWith("#"));
    return rows((stop<0?body:body.slice(0,stop)).join("\n"));
  };
  return {line,rounds:table("rounds"),verdicts:table("verdicts"),findings:table("findings"),signs:table("signs"),colours:table("colours")};
}

// A model that grew or shrank by more than 2% since it was reviewed is not the model that was reviewed.
export const resized=(was,now)=>Boolean(was)&&was.some((v,i)=>Math.abs(now[i]-v)>Math.max(.5,v*.02));

// Structural check of the public 差異清單. CI cannot see the photographs or know who a reviewer
// was, so this only holds the record to its shape: reviewed on this model version by someone not
// named as the builder, a verdict on every item of the standard, dated and linked photographs,
// and no severe or moderate difference resting on the builder's word.
// `sheet`: the note starts from a feature sheet (tools/plan.mjs). Then one full review is enough. What it found
// is fixed afterwards without voiding it, as long as the note says what changed; only severe differences go
// back to a reviewer. Everything the reviewer did not see again stays marked as the builder's word.
export function readDiffs(text,key,{sheet=false}={}){
  const fail=message=>{throw new Error("差異清單: "+message);};
  const found=diffTables(text);
  if(!found)throw new Error("Missing ## 差異清單. Run npm run match -- <id>, have an independent reviewer fill shots/<id>/match.json, then npm run match -- <id> --note.");
  const {line,rounds,verdicts:judged,findings,signs,colours}=found;
  if(!rounds||!judged||!findings)fail("this is the older form, without the model version, a reviewer for each round and a verdict on each item of the standard. "+
    "Run npm run match -- <id>: it converts shots/<id>/match.json (已修正 becomes 建模者稱已處理) and opens a new round. Have a reviewer who did not build the model judge that round, then npm run match -- <id> --note.");
  const blank=c=>!c||/待填/.test(c),dated=c=>/https?:\/\//.test(c)&&/\[\d{4}/.test(c);
  if(!/^\d{4}(-\d{2})?$/.test(line("實景狀態")??""))fail("實景狀態 must be YYYY or YYYY-MM, the date of the state the model follows.");
  const builder=line("建模者");
  if(blank(builder))fail("name the 建模者 (builder in match.json), so the reviewers can be told apart from them.");
  if(!rounds.length)fail("no 複核輪次.");
  rounds.forEach(([round,who,model],i)=>{
    if(Number(round)!==i+1)fail("複核輪次 must run 1, 2, 3 …, one row each.");
    if(blank(who))fail(`round ${round} names no 複核者 (an independent reviewer, not the builder).`);
    if(same(who,builder))fail(`round ${round} was reviewed by ${who}, who built the model. Another person or a fresh agent reviews it.`);
    if(!/^[0-9a-f]{20}$/.test(model)&&!(model===unrecorded&&i<rounds.length-1))fail(`round ${round} has no 模型版本.`);
  });
  const last=rounds.at(-1),count=rounds.length;
  const [since,...changes]=(line("交付版本")??"").split("："),after=changes.join("：").trim();
  if(sheet&&!/^\d{4}-\d\d-\d\d，([3-9]|\d\d) 張照片：\S{6,}/.test(line("草模對照")??""))fail("no 草模對照. Compare the rough model with at least three photographs before adding detail (npm run match -- <id> --rough cams.json) and write what it changed.");
  if(sheet&&last[2]!==key){
    if(since!==key)fail(`round ${count} reviewed model ${last[2]}, but the model is now ${key}. Say what changed since: npm run match -- <id> --note --since "#3 #7 …" (the numbers fixed), --since "只改地圖：…" or --since "只封裂縫：…".`);
    if(!/#\d/.test(after)&&!/^只(改地圖|封裂縫)/.test(after))fail("交付版本: name the differences this fixes (#3 #7), 只改地圖：… or 只封裂縫：…. Anything else needs another round.");
  }else if(last[2]!==key)fail(`round ${count} reviewed model ${last[2]}, but the model is now ${key}. Its scripts or placement changed after the review: set "round" to ${count+1} in match.json, run npm run match -- <id>, and have the new pictures reviewed.`);
  if(!/\d/.test(last[3]??""))fail("the last round has no picture from standing height (行人視角). Run npm run match -- <id>; where it finds no place to stand, compare a photograph with a registered view near 1.6 m (hint.view).");
  const verdictOf=new Map();
  for(const [label,verdict,why] of judged){
    if(!Object.values(aspects).includes(label)||verdictOf.has(label))fail(`逐項結論: unknown or repeated item ${label}.`);
    if(!Object.values(verdicts).includes(verdict))fail(`${label}: the 結論 is 合格, 不合格, 不適用 or 照片不足.`);
    if(blank(why))fail(`${label}: say what the verdict rests on.`);
    if(verdict==="合格"&&!dated(why))fail(`${label}: 合格 needs a linked, dated photograph of this place.`);
    if(verdict==="不適用"&&always.some(k=>aspects[k]===label))fail(`${label}: applies to every place; use 照片不足 when no photograph shows it.`);
    const from=Number(why.match(/（沿用第 (\d+) 輪）$/)?.[1]);
    if(from){
      if(from>=count)fail(`${label}: 沿用 names an earlier round.`);
      if(everyRound.some(k=>aspects[k]===label))fail(`${label}: judged again in every round, from the pictures at standing height.`);
      if(findings.some(c=>c[1]===label&&c[7]?.split("→").some(n=>Number(n)===count)))fail(`${label}: a difference under it was settled or found in round ${count}, so the earlier verdict cannot stand.`);
    }
    const under=findings.filter(c=>c[1]===label);
    if(verdict==="不合格"&&!(sheet&&under.length&&under.every(c=>c[8]!==statuses.open||c[5]==="輕微")))fail(`${label}: 不合格. An item that applies and fails has to be fixed before delivery.`);
    verdictOf.set(label,verdict);
  }
  const missing=Object.values(aspects).filter(a=>!verdictOf.has(a));
  if(missing.length)fail("no 結論 for "+missing.join("、")+".");
  if(!findings.length)fail("no differences listed. Even a close match leaves some; record them.");
  let fixed=0;
  for(const cells of findings){
    const [part,aspect,photo,real,model,severity,handled,when,status]=cells;
    const bad=message=>fail(`"${(part||"row").slice(0,30)}": ${message}`);
    if(cells.length!==9||[part,aspect,photo,real,model,severity,when,status].some(blank))bad("incomplete row.");
    if(!Object.values(aspects).includes(aspect))bad(`unknown 項目 ${aspect}.`);
    if(!dated(photo))bad("照片 needs the photograph's link and its date.");
    if(!Object.values(severities).includes(severity))bad("嚴重度 is 嚴重, 一般 or 輕微.");
    if(!Object.values(statuses).includes(status))bad("狀態 is 未處理, 建模者稱已處理, 複核者確認已修正 or 保留.");
    if(verdictOf.get(aspect)==="不適用")bad(`${aspect} is marked 不適用, yet a difference is listed under it.`);
    if(status===statuses.confirmed){
      const [raised,confirmed]=when.split("→").map(Number);
      if(!(raised>=1&&confirmed>raised&&confirmed<=count))bad("a fix is confirmed by the reviewer of a later round (輪次 1→2).");
      fixed++;
    }else if((sheet?severity==="嚴重":severity!=="輕微")&&status===statuses.addressed)bad("only the builder says this is fixed. A reviewer has to confirm it in a later round.");
    else if(severity==="嚴重")bad("a 嚴重 difference must be fixed, and the fix confirmed by a reviewer, before delivery.");
    else if(severity==="一般"&&status==="未處理")bad("fix a 一般 difference or keep it with a reason.");
    if(status==="保留"&&!/保留原因：\S/.test(handled??""))bad("say why it is kept (保留原因：…).");
  }
  // Records made before the wording was listed have no such table.
  for(const [words,verdict,basis] of signs??[]){
    if(verdict===signSeen?!dated(basis??""):verdict!==signElse||!/https?:\/\//.test(basis??""))
      fail(`招牌和文字 "${words}": no photograph or other source shows this wording. Correct it from a photograph or take it off the model.`);
  }
  // The same goes for colours: a large gap is corrected or explained (tools/swatch.mjs).
  for(const [what,,,,gap,why] of colours??[])if(/^大：/.test(gap??"")&&(blank(why)||why==="—"))
    fail(`量色 "${what}": the model is far from the photograph (${gap.slice(2)}). Correct the material, or say in the swatch's "why" what makes the photograph differ.`);
  return {rounds:count,rows:findings.length,fixed,claimed:findings.filter(c=>c[8]===statuses.addressed).length,unknown:[...verdictOf].filter(([,v])=>v==="照片不足").map(([a])=>a)};
}

// The same item failing in several places is a rule, a shared material or a check waiting to be
// written (AGENTS.md). notes: [id, text]. Returns [item, ids] for two places or more.
export function recurring(notes){
  const by=new Map();
  for(const [id,text] of notes)for(const cells of diffTables(text)?.findings??[]){
    if(!["嚴重","一般"].includes(cells[5]))continue;
    by.set(cells[1],(by.get(cells[1])??new Set()).add(id));
  }
  return [...by].filter(([,ids])=>ids.size>1).map(([item,ids])=>[item,[...ids]]).sort((a,b)=>b[1].length-a[1].length);
}

// Photographs older than the modelled state by more than `years` may show something that has
// since changed (Che Kung Temple's main hall was re-roofed between 2007 and 2025).
export function stale(taken,state,years=5){
  const a=Number(dateKey(taken).slice(0,4)),b=Number(dateKey(state).slice(0,4));
  return Number.isFinite(a)&&a>0&&Number.isFinite(b)&&b>0&&b-a>years;
}
