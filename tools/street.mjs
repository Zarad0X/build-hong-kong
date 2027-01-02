// A street or block beside dated photographs of it, from the same places (docs/blocks.md).
//
//   npm run street -- <views.json>                 pictures, pages and the reviewer's brief in shots/street/<name>/
//   npm run street -- <views.json> --only a,b      only these views
//   npm run street -- <views.json> --look "x,y,z;x,y,z;fov" ...   any other camera
//   npm run street -- <views.json> --open [port]   walk about in it, with the photographs beside it
//   npm run street -- <views.json> --where <view> col,row …   where in the street the foot of something in a photograph is,
//                                                  from the view's "size" [w, h] and "marks" [[s, d, height, col, row], …]
//   npm run street -- <views.json> --answer f.json the reviewer's answer: checked, counted, ready for the ledger
//   npm run street -- --landmark <id> [any of the above but --where, --answer]   a landmark in its area, among its neighbours,
//                                                  from the cameras of its own photographs (npm run match, "hint"). `fov` here is up and down; in match it is across
//
// The views file (studio/districts/<name>.views.json) is kept, so the same cameras measure every later version:
//   {"district":"central-west","views":{"<name>":{"eye":[x,y,z],"to":[x,y,z],"fov":60,"file":"a.jpg","date":"2023-02","page":"https://…"}}}
// A street with fronts of its own also has "measured": {origin, along, ways:[OpenStreetMap ids], across:[[s, wall, kerb, kerb, wall, "source"], …]}: the
// two walls (null where there is none; both null in a junction) and two kerbs read off a survey, a satellite picture or a photograph every 20 m or less, before anything is
// drawn: tools/ground.mjs makes the road from them. No picture is made while the model is half a metre off them, or anything stands on the carriageway or in a
// wall, or a kind of street furniture has no dated photograph in the feature sheet. (Jervois Street was first drawn
// from the map's straight line: its middle was 2.5 m out, and a litter bin stood in the road.)
// Metres from the district's origin, x east and z south. The photographs themselves stay on this machine in
// shots/street/<name>/photos/ and are never committed.
import assert from "node:assert/strict";
import {access,mkdir,readFile,writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {openPage,serve} from "./browser.mjs";
import {beside,inside} from "./blocks.mjs";
import {causes} from "./ledger.mjs";
import {faces,pour} from "./walk-ends.mjs";
import {tarmac} from "./walkways.mjs";
import {readSheet} from "./plan.mjs";
import {atlasRoutes,root,source} from "./registry.mjs";
import {atlasContext,coreScripts} from "./sandbox.mjs";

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

// Where a photograph was taken, from corners whose place and height are known: marks [[s, d, height, column, row], …] in a
// picture `size` [width, height] pixels. Five or more, so that each can be left out in turn and predicted by the rest:
// `off` is the worst such miss in pixels. Four points fit almost any camera and prove nothing.
export function solveCamera(marks,[W,H],eye=1.6){
  const project=([s,d,yaw,pitch,roll,f],[a,b,h])=>{const x=a-s,z=b-d,y=h-eye,c=Math.cos(yaw),n=Math.sin(yaw),fwd=x*c+z*n,left=-x*n+z*c,cp=Math.cos(pitch),sp=Math.sin(pitch),deep=fwd*cp+y*sp,up=-fwd*sp+y*cp;
    if(deep<.3)return [1e5,1e5];const u=-left/deep*f,v=-up/deep*f,cr=Math.cos(roll),sr=Math.sin(roll);return [W/2+u*cr-v*sr,H/2+u*sr+v*cr];};
  const misses=(q,list)=>list.flatMap(m=>{const [u,v]=project(q,m);return [u-m[3],v-m[4]];}),sum=e=>e.reduce((t,v)=>t+v*v,0);
  const settle=(q,list)=>{let e=misses(q,list),k=1e-2;for(let n=0;n<120;n++){
    const step=[1e-3,1e-3,1e-5,1e-5,1e-5,1e-2],J=q.map((v,i)=>{const p=q.slice();p[i]+=step[i];return misses(p,list).map((x,j)=>(x-e[j])/step[i]);});
    const A=J.map((r,i)=>[...J.map((c,j)=>r.reduce((t,v,m)=>t+v*c[m],0)*(i===j?1+k:1)),-r.reduce((t,v,m)=>t+v*e[m],0)]);
    for(let i=0;i<6;i++){let p=i;for(let r=i;r<6;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;[A[i],A[p]]=[A[p],A[i]];if(!A[i][i])return [q,1e12];for(let r=0;r<6;r++)if(r!==i){const t=A[r][i]/A[i][i];for(let c=i;c<7;c++)A[r][c]-=t*A[i][c];}}
    const next=q.map((v,i)=>v+A[i][6]/A[i][i]),now=misses(next,list);if(sum(now)<sum(e)){const gain=sum(e)-sum(now);q=next;e=now;k/=4;if(gain<1e-6)break;}else if((k*=4)>1e8)break;}
    return [q,sum(e)];};
  const from=list=>{const cs=list.reduce((t,m)=>t+m[0],0)/list.length,cd=list.reduce((t,m)=>t+m[1],0)/list.length;let best=[null,Infinity];
    for(let a=0;a<16;a++)for(const r of [10,20,35]){const t=a*Math.PI/8,got=settle([cs+r*Math.cos(t),cd+r*Math.sin(t),t+Math.PI,.2,0,W*.75],list);if(got[1]<best[1]&&got[0][5]>W*.3&&got[0][5]<W*4)best=got;}return best[0];};
  const q=from(marks);if(!q)return null;
  const off=marks.length<5?Infinity:Math.max(...marks.map((m,i)=>{const p=settle(q,marks.filter((_,j)=>j!==i))[0],[u,v]=project(p,m);return Math.hypot(u-m[3],v-m[4]);}));
  const [s,d,yaw,pitch,roll,f]=q;
  // The street point under a pixel, for the foot of anything that stands on the ground.
  const ground=(col,row)=>{const u0=col-W/2,v0=row-H/2,u=u0*Math.cos(roll)+v0*Math.sin(roll),v=-u0*Math.sin(roll)+v0*Math.cos(roll),fwd=f*Math.cos(pitch)+v*Math.sin(pitch),up=f*Math.sin(pitch)-v*Math.cos(pitch),t=-eye/up,left=-u;return up<0?[s+t*(fwd*Math.cos(yaw)-left*Math.sin(yaw)),d+t*(fwd*Math.sin(yaw)+left*Math.cos(yaw))]:null;};
  return {s,d,yaw,pitch,roll,fov:2*Math.atan(H/2/f)*180/Math.PI,rms:Math.sqrt(sum(misses(q,marks))/marks.length),off,ground,project:p=>project(q,p)};
}
// What street furniture is called in a feature sheet.
const named={light:"交通燈",stop:"巴士站",shelter:"候車亭",bench:"長椅",lamp:"燈柱",post:"路牌",plate:"路牌",parking:"路牌",oneway:"路牌",name:"街名牌",bin:"垃圾桶",bollard:"護柱",cone:"雪糕筒",rail:"欄杆",crate:"貨箱",trolley:"手推車",board:"餐牌架"};
// `at` turns street metres into [x, z]; `buildings` are outlines at street level, `streets` lines with half their width.
// `tar` are bays and yards laid with asphalt; what stands in one, or on an island in the road, needs a kerb under it, which `raised` finds.
export function groundProblems({across=[],main}={},{at,streets,buildings,stands,tar=[],raised=()=>false},note){
  const out=[],m=v=>v.toFixed(1);
  // A street with bus bays is drawn from the kerbs themselves (tools/ground.mjs, "main"): there they are the edge.
  const within=(s,d)=>{const i=Math.max(1,across.findIndex(r=>r[0]>=s));if(!main||s<across[0][0]||s>across.at(-1)[0])return Infinity;const [a,b]=[across[i-1],across[i]],t=(s-a[0])/(b[0]-a[0]),k=n=>a[n]*(1-t)+b[n]*t;return Math.max(d-k(2),k(3)-d);};
  const road=(s,d)=>{const [x,z]=at(s,d);return Math.min(within(s,d),...streets.map(r=>beside({line:r.trace},x,z)-r.half));},wall=(s,d)=>{const [x,z]=at(s,d);return buildings.some(b=>inside(b,x,z));};
  if(across.length<3)out.push("measured.across: measure the street first, walls and kerbs, at three places or more.");
  across.forEach(([s,...row],i)=>{
    const source=row.pop(),[w0,k0,k1,w1]=row,here=`${s} m along`;
    if(row.length!==4||!row.every((v,i)=>Number.isFinite(v)||v===null&&i%3===0)||!/[\p{L}]{2}/u.test(source??""))return out.push(`${here}: wall, kerb, kerb, wall and where they were read.`);
    if(i&&!(s>across[i-1][0]&&s-across[i-1][0]<=26))out.push(`${here}: more than 26 m from the section before.`);
    const narrow=Math.min(...[[w0,w0-k0],[w1,k1-w1]].filter(([w])=>w!==null).map(p=>p[1]));if(narrow<.8)out.push(`${here}: a pavement of ${m(narrow)} m; read it again.`);
    if(w0!==null||w1!==null)for(const [name,k,side] of [["odd",k0,1],["even",k1,-1]]){let d=k-side*2.5;while(road(s,d)<0&&Math.abs(d-k)<8)d+=side*.05;if(Math.abs(d-k)>.5)out.push(`${here}: the ${name} kerb is at ${m(d)}, measured ${m(k)}.`);}
    for(const [name,w,side] of [["odd",w0,1],["even",w1,-1]])if(w!==null)if(wall(s,w-side*.9)||!wall(s,w+side*.9))out.push(`${here}: the ${name} wall is not at ${m(w)}, as measured.`);
  });
  for(const [kind,s,d] of stands){const off=road(s,d),place=`${named[kind]??kind} at ${m(s)}, ${m(d)}`;if(off<.25&&!raised(...at(s,d)))out.push(off<0?`${place}: ${m(-off)} m into the carriageway.`:`${place}: on the kerb.`);if(wall(s,d))out.push(`${place}: inside a building.`);const p=at(s,d);if(off>=.25&&tar.some(r=>inside(r,...p))&&!raised(...p))out.push(`${place}: in a bay of asphalt.`);}
  const seen=readSheet(note).filter(r=>r.photos.length).map(r=>r.feature+r.must).join();
  for(const name of new Set(stands.map(([kind])=>named[kind]??kind)))if(!seen.includes(name))out.push(`${name}: no row of the feature sheet has a dated photograph of it.`);
  return [...new Set(out)];
}
// A camera inside a building looks through its walls and shows their upper edges as bars in the sky.
export const indoors=(views,blocks)=>Object.entries(views).flatMap(([name,{eye:[x,y,z]}])=>blocks.filter(r=>{const ring=r[8][0].flatMap((v,i,all)=>i%2?[]:[[v/10,all[i+1]/10]]);return y>=r[1]&&y<r[2]&&inside(ring,x,z)&&beside({line:[...ring,ring[0]].map(([a,b])=>[a,0,b])},x,z)>.6;}).slice(0,1).map(r=>`${name}: the camera stands inside building ${r[0]}; move it to where the photographer stood.`));
// The same for an area of the atlas: its furniture is checked wherever it draws any. Only a street with fronts (<id>-fronts.js) has to be measured first.
export async function areaProblems(spec,note){
  const ctx=await atlasContext(),{id,box,scripts,blocks}=ctx.HK_STREETS.find(s=>s.id===spec.district);
  await ctx.HK_LOADER.files(scripts);const boxed=indoors(spec.views,ctx.HK_BLOCK_DATA?.[id]??[]);
  if(boxed.length||!ctx.HK_STREET_FRONTS?.[id])return boxed;
  const own=ctx.HK_STREET_FRONTS[id],[tx,tz]=own.along,at=(s,d)=>[own.origin[0]+s*tx+d*tz,own.origin[1]+s*tz-d*tx];
  const buildings=ctx.HK_BLOCK_DATA[id].filter(r=>r[1]===0).map(r=>r[8][0].flatMap((v,i,all)=>i%2?[]:[[v/10,all[i+1]/10]]));let stands;
  const drawn=ctx.buildStreetBlocks(id);drawn.traverse(o=>{stands??=o.userData.stands;});
  const low=faces(),tar=tarmac(ctx.HK_GROUND_DATA?.[id]);pour(ctx.THREE,drawn,low,"kerb",[box],.08,.4);
  const single=scripts.some(f=>f.endsWith("-fronts.js"));
  return groundProblems(spec.measured,{at,streets:ctx.buildStreetGround(id,{box}).userData.streets.filter(r=>!r.slabs),buildings,stands,tar,raised:(x,z)=>low.hits([x,.45,z],[x,.08,z]).length>0},note).filter(t=>single||!t.startsWith("measured.across:"));
}

export function answerProblems(answer){
  const out=[];
  if(!answer.reviewer?.trim())out.push("reviewer: who looked.");
  if(!Array.isArray(answer.findings))out.push("findings: the list of differences, [] when there is none.");
  else answer.findings.forEach((f,i)=>{if(!levels.includes(f.severity)||!(f.cause in causes)||!f.real||!f.model||!f.fix)out.push(`findings[${i}]: severity, cause, real, model and fix.`);});
  return out;
}
export function summary({findings:found}){
  const by={};
  for(const f of found)by[f.cause]=(by[f.cause]??0)+1;
  return {review:Object.fromEntries(levels.map(l=>[l,found.filter(f=>f.severity===l).length])),causes:by};
}

// A landmark's photographs and their cameras (shots/<id>/match.json: its own metres, fov across the picture) as views of the area it stands in.
export function landmarkViews(place,areas,match,index){
  const shift=(from,to)=>[(to[0]-from[0])*111195*Math.cos(from[1]*Math.PI/180),(from[1]-to[1])*111195];
  const area=areas.find(({coordinates,box:[w,n,e,s]})=>{const [x,z]=shift(coordinates,place.coordinates);return x>w&&x<e&&z>n&&z<s;});if(!area)return null;
  const [x0,z0]=shift(area.coordinates,place.coordinates),t=-(place.heading??0)*Math.PI/180,c=Math.cos(t),n=Math.sin(t),at=([x,y,z])=>[x0+x*c+z*n,y,z0-x*n+z*c].map(v=>Math.round(v*100)/100);
  const views={};for(const [file,{hint,relevant}] of Object.entries(match.photos??{}))if(relevant!==false&&hint?.at&&hint.to){
    const p=index.find(q=>q.file===file)??{};views[file.replace(/\.\w+$/,"")]={eye:at(hint.at),to:at(hint.to),across:hint.fov??60,file,date:String(p.taken??p.date??"").slice(0,10),page:p.page??""};}
  return {district:area.id,views};
}

// `tree`: the routes and the core scripts of another version of the atlas (tools/blind.mjs).
export async function page(spec,photos,tree={atlasRoutes,coreScripts}){
  const html=await readFile(new URL("./street.html",import.meta.url),"utf8"),tags=["vendor/three.min.js",...await tree.coreScripts()].map(s=>`<script src="/${s}"></script>`).join("");
  const routes={...tree.atlasRoutes,"/street":async()=>({type:"text/html; charset=utf-8",body:html.replace("<!--scripts-->",tags).replace("/*spec*/null",()=>JSON.stringify(spec).replaceAll("<","\\u003c"))})};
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
  assert(file,"Usage: npm run street -- <views.json | --landmark id> [--only a,b | --look \"x,y,z;x,y,z;fov\" … | --open [port] | --where view col,row … | --answer f.json]");
  const own=file==="--landmark"?args.shift():null,shots=own&&path.join(root,"shots",own),json=async f=>JSON.parse(await readFile(f,"utf8"));let spec;
  if(own){
    const match=await json(path.join(shots,"match.json")).catch(()=>{throw new Error(`No shots/${own}/match.json: npm run match -- ${own} first, with a "hint" camera for its photographs.`);}),ctx=await atlasContext(),place=ctx.HK_LANDMARKS.find(l=>l.id===own);
    assert(place,`No landmark ${own}.`);spec=landmarkViews(place,ctx.HK_STREETS,match,(await json(path.join(shots,"refs/index.json"))).photographs);
    assert(spec,`${own} stands in no area of src/districts/streets.js.`);assert(Object.keys(spec.views).length,`No photograph of ${own} has a "hint" camera in shots/${own}/match.json.`);
  }else spec=await json(path.resolve(file));
  const name=own?"at-"+own:path.basename(file).replace(/(\.views)?\.json$/,""),out=path.join(root,"shots","street",name),photos=own?path.join(shots,"refs"):path.join(out,"photos");
  const problems=own?[]:viewProblems(spec),known=[...(await readFile(path.join(source,"districts/streets.js"),"utf8")).matchAll(/\bid:"([^"]+)"/g)].map(m=>m[1]);
  if(!known.includes(spec.district))problems.push(`No area "${spec.district}" in src/districts/streets.js (there: ${known.join(", ")}). Add its place, box and scripts there first (docs/blocks.md).`);
  assert(!problems.length,problems.join("\n"));
  const mode=args[0];
  if(mode==="--where"){
    const v=spec.views[args[1]],cam=v?.marks&&solveCamera(v.marks,v.size);assert(cam,`${args[1]}: give the view "size" and "marks" first.`);
    const share=cam.off/v.size[0];console.log(`Taken at ${cam.s.toFixed(1)} m along, ${cam.d.toFixed(1)} m across, fov ${cam.fov.toFixed(0)}. A mark left out is missed by up to ${cam.off.toFixed(0)} pixels (${(share*100).toFixed(1)}% of the width).`);
    assert(share<.06,"That is too much: a mark is on the wrong corner, or its height is wrong. Correct the marks before using this camera.");
    for(const t of args.slice(2)){const at=cam.ground(...t.split(",").map(Number));console.log(at?`${t}: ${at[0].toFixed(1)} m along, ${at[1].toFixed(1)} m across`:`${t}: above the horizon`);}return;
  }
  if(!own&&mode!=="--answer"){const wrong=await areaProblems(spec,await readFile(path.join(root,`studio/districts/${spec.district}.md`),"utf8").catch(()=>""));assert(!wrong.length,"The ground does not agree with what was measured (docs/blocks.md):\n  "+wrong.join("\n  "));}
  if(mode==="--answer"){
    const answer=JSON.parse(await readFile(path.resolve(args[1]),"utf8")),wrong=answerProblems(answer);
    assert(!wrong.length,"The answer cannot be used as it is:\n  "+wrong.join("\n  "));
    for(const l of levels)for(const f of answer.findings.filter(f=>f.severity===l))console.log(`${l}  ${f.view??""} ${JSON.stringify(f.at??"")}\n   實景：${f.real}\n   模型：${f.model}\n   改法：${f.fix}（${causes[f.cause]}）`);
    console.log("\nFor studio/ledger.json: "+JSON.stringify(summary(answer)));return;
  }
  for(const [n,v] of Object.entries(spec.views))if(v.file)await access(path.join(photos,v.file)).catch(()=>{throw new Error(`${n}: put ${v.file} (${v.page}) in shots/street/${name}/photos/.`);});
  if(mode==="--look")args.slice(1).forEach((t,i)=>{const [eye,to,fov]=t.split(";");spec.views["look-"+(i+1)]={eye:eye.split(",").map(Number),to:to.split(",").map(Number),fov:Number(fov??60)};});
  if(!own)assert(!viewProblems(spec).length,viewProblems(spec).join("\n"));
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
    if(!mode&&!own){
      const prompt=await readFile(path.join(root,"studio/prompts/street-reviewer.md"),"utf8");
      await writeFile(path.join(out,"brief.md"),`# ${name} · 獨立複核\n\n對照頁在 \`shots/street/${name}/\`：${pages.join("、")}。機位檔：\`${path.relative(root,path.resolve(file))}\`。\n\n${prompt}\n有照片的角度：${Object.entries(spec.views).filter(([,v])=>v.file).map(([n])=>n).join("、")}\n`);
      console.log(`Look at the pages yourself first. Then give a fresh reviewer shots/street/${name}/brief.md and a path for the answer.`);
    }
  }finally{await viewer.close();await server.close();}
}
if(process.argv[1]===fileURLToPath(import.meta.url))try{await main(process.argv.slice(2));}catch(error){console.error(error.message);process.exitCode=1;}
