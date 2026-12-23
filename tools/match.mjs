// npm run match -- <id> [--only 03,05] [--resolve] [--budget <renders>]
// npm run match -- <id> --grid 03 [--view <name>] | --pick 03:<n> | --accept 03
// npm run match -- <id> --note
//
// Puts the model beside dated photographs of the real place, seen from the photograph's own
// camera, so that a reviewer who did not build the model can list every difference.
// studio/QUALITY.md (「獨立實景對照與精修」) describes the loop; studio/prompts/
// photo-match-reviewer.md is the brief for that reviewer.
//
//   1. Reuses shots/<id>/refs/ from `npm run references` (runs it when missing).
//   2. Writes shots/<id>/match/contact.jpg: every photograph, newest first, date in large type,
//      old ones marked 舊. The reviewer marks which show this place in shots/<id>/match.json.
//   3. For each relevant photograph, searches position, height above the ground, field of view,
//      pan and tilt so that the model's outline and depth edges fall on the photograph's edges,
//      starting from a hint in match.json, the photograph's GPS, or a ring around the model.
//      The search is a proposal: clutter (scaffolding, stalls, crowds) fools it often. A camera
//      counts as lined up only when the reviewer has looked and accepted it (--grid, --pick,
//      --accept: sixteen nearby cameras on one sheet, pick the best, repeat with smaller steps).
//      Photographs inside a hall or of a close detail take hint.view, one of the viewer's own
//      views. A camera that is not lined up falls back to the nearest viewer view, labelled 未對位.
//   4. Writes shots/<id>/match/<photo>-r<round>.jpg (photograph | model | both, with the model's
//      outline in yellow) and shots/<id>/match.html. Earlier rounds stay as before and after.
//   5. --note copies the reviewer's findings into the public 差異清單 of
//      studio/landmarks/<id>.md: links and dates only, never the photographs or local paths.
//
// Everything under shots/ stays on this machine. Photographs belong to their authors.
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {access,mkdir,readFile,readdir,writeFile} from "node:fs/promises";
import path from "node:path";
import {openPage,serve} from "./browser.mjs";
import {atlasRoutes,loadRegistry,root,source} from "./registry.mjs";
import {version} from "./quality.mjs";
import {aspects,blankMatch,checkMatch,dateKey,distanceMap,edgeMap,edgeScore,mixedPictures,modelEdges,noteSection,openRound,readDiffs,search,severities,stale,statuses,upgradeMatch,verdicts,withSection} from "./match-core.mjs";

const usage=`Usage: npm run match -- <id> [options]
  --only 03,05     solve only these photographs (file names without .jpg)
  --resolve        search the camera again even where match.json already has one
  --budget <n>     renders per photograph for the search (default 1600)
  --grid 03        sixteen cameras around the current one for photograph 03, to line it up by eye
                   (add --view <name> to start from one of the viewer's detail views)
  --pick 03:7      move to camera 7 of that sheet (0 keeps the camera and halves the steps)
  --accept 03      keep the current camera for 03 as lined up, and render it
  --note           write the findings in shots/<id>/match.json to the 差異清單 of studio/landmarks/<id>.md`;

// An automatic camera counts as a proposal only when its edges agree this well and the model
// covers a fair part of the frame; a model shrunk to a speck in a corner scores well by luck.
const matchedScore=.3,matchedFill=.15;

const exists=file=>access(file).then(()=>true,()=>false);
const png=dataUrl=>Buffer.from(dataUrl.slice(dataUrl.indexOf(",")+1),"base64");
const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
function options(args){
  const out={_:[]};
  for(let i=0;i<args.length;i++){
    if(!args[i].startsWith("--"))out._.push(args[i]);
    else if(["--resolve","--note"].includes(args[i]))out[args[i].slice(2)]=true;
    else out[args[i].slice(2)]=args[++i];
  }
  return out;
}
const toFrame=(east,south,heading)=>{
  const t=heading*Math.PI/180;
  return [east*Math.cos(t)+south*Math.sin(t),-east*Math.sin(t)+south*Math.cos(t)];
};
const fromFrame=(x,z,heading)=>{
  const t=heading*Math.PI/180;
  return [x*Math.cos(t)-z*Math.sin(t),x*Math.sin(t)+z*Math.cos(t)];
};

// In-page code. The same lights as tools/landmark.mjs uses for its sheets; a depth pass for
// scoring and outlines; the camera as [x, z, eye, fov, pan, tilt] in the model's own metres.
const inPage=[edgeMap,modelEdges,distanceMap,edgeScore,search].map(f=>f.toString()).join("\n");
const setup=(id,photo)=>`
  const T=window.THREE;
  ${inPage}
  const picture=new Image();picture.src=${JSON.stringify(photo)};await picture.decode();
  const H=900,W=Math.round(picture.naturalWidth/picture.naturalHeight*H),aspect=W/H;
  const model=window.buildHongKongLandmark(${JSON.stringify(id)});
  const box=new T.Box3();model.updateMatrixWorld(true);
  model.traverseVisible(o=>{if(o.isMesh&&o.name!=="studio_only_road_extension")box.expandByObject(o);});
  const centre=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3()),reach=Math.hypot(size.x,size.z)/2;
  const scene=new T.Scene();
  scene.add(new T.HemisphereLight(0xd8edff,0x717f86,2.45));
  {const key=new T.DirectionalLight(0xffead0,2.3);key.position.set(-100,230,170);
   const rim=new T.DirectionalLight(0xb5e1ff,1.5);rim.position.set(135,190,-100);scene.add(key,rim);}
  scene.add(model);
  // Depth for scoring and outlines. Only what stands up counts: roads, pavements and lawns are
  // long straight edges that line up with any street in any photograph.
  const flat=new T.ShaderMaterial({side:T.DoubleSide,
    vertexShader:"varying float vDepth;\\n#include <common>\\nvoid main(){\\n#include <begin_vertex>\\n#include <project_vertex>\\nvDepth=-mvPosition.z;}",
    fragmentShader:"varying float vDepth;void main(){float v=floor(clamp(vDepth/400.,0.,1.)*65535.);gl_FragColor=vec4(floor(v/256.)/255.,mod(v,256.)/255.,0.,1.);}"});
  const lowly=[];
  model.traverse(o=>{
    if(!o.isMesh)return;
    const b=new T.Box3().setFromObject(o);
    if(b.max.y-box.min.y<.6||(b.max.y-b.min.y<.25&&Math.max(b.max.x-b.min.x,b.max.z-b.min.z)>6))lowly.push(o);
  });
  const scoring=on=>{scene.overrideMaterial=on?flat:null;for(const o of lowly)o.visible=!on;};
  const camera=new T.PerspectiveCamera(50,aspect,.3,6000);
  // The eye is metres above the ground under the camera: courtyards, platforms and steps stand
  // above the model's lowest point. The ground is the highest upward-facing surface within six
  // metres of the bottom, so a roof overhead is not taken for it. Cached on a half-metre grid.
  const groundCache=new Map(),down=new T.Raycaster();
  function groundAt(x,z){
    const k=Math.round(x*2)+","+Math.round(z*2);
    if(groundCache.has(k))return groundCache.get(k);
    down.set(new T.Vector3(x,box.max.y+5,z),new T.Vector3(0,-1,0));
    let y=box.min.y;
    for(const hit of down.intersectObject(model,true)){
      if(!hit.object.visible||!hit.face)continue;
      const n=hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
      if(n.y>.7&&hit.point.y<=box.min.y+6){y=Math.max(y,hit.point.y);}
    }
    groundCache.set(k,y);return y;
  }
  const views=model.userData.detailViews??{};
  function place(p){
    if(!Array.isArray(p)){
      // One of the viewer's own detail views, for photographs whose camera could not be lined up.
      const v=views[p.view],t=new T.Vector3(...v.target),d=v.distance??reach*2.2,f=v.fieldOfView??45;
      camera.fov=f;camera.aspect=aspect;camera.up.set(0,1,0);
      camera.position.set(t.x+d*Math.sin(v.phi)*Math.sin(v.theta),t.y+d*Math.cos(v.phi),t.z+d*Math.sin(v.phi)*Math.cos(v.theta));
      camera.lookAt(t);camera.updateProjectionMatrix();return;
    }
    const [x,z,eye,fov,pan,tilt]=p;
    camera.fov=2*Math.atan(Math.tan(fov*Math.PI/360)/aspect)*180/Math.PI;
    camera.aspect=aspect;camera.position.set(x,groundAt(x,z)+eye,z);camera.up.set(0,1,0);
    camera.lookAt(centre.x,centre.y,centre.z);
    camera.rotateY(-pan*Math.PI/180);camera.rotateX(tilt*Math.PI/180);
    camera.updateProjectionMatrix();
  }
  function canvas(w,h){const c=document.createElement("canvas");c.width=w;c.height=h;return c;}
  // Photograph, model at the given opacity, and the model's depth outline in yellow.
  function overlay(p,w,h,alpha){
    const look=canvas(w,h),r=new T.WebGLRenderer({canvas:look,antialias:true,preserveDrawingBuffer:true,alpha:true});
    r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
    place(p);scene.background=null;r.setClearColor(0,0);r.render(scene,camera);
    const depth=canvas(w,h),r2=new T.WebGLRenderer({canvas:depth,alpha:true,preserveDrawingBuffer:true});
    scoring(true);r2.setClearColor(0,0);r2.render(scene,camera);scoring(false);
    const line=canvas(w,h),lp=line.getContext("2d");lp.drawImage(depth,0,0);
    const e=modelEdges(lp.getImageData(0,0,w,h)).edges,img=lp.createImageData(w,h);
    for(let i=0;i<w*h;i++)if(e.data[i]){img.data[i*4]=255;img.data[i*4+1]=214;img.data[i*4+2]=0;img.data[i*4+3]=240;}
    lp.putImageData(img,0,0);
    const out=canvas(w,h),pen=out.getContext("2d");
    pen.drawImage(picture,0,0,w,h);pen.globalAlpha=alpha;pen.drawImage(look,0,0);pen.globalAlpha=1;pen.drawImage(line,0,0);
    const plain=canvas(w,h),pp=plain.getContext("2d");pp.fillStyle="#9fb6c4";pp.fillRect(0,0,w,h);pp.drawImage(look,0,0);
    r.dispose();r.forceContextLoss();r2.dispose();r2.forceContextLoss();
    return {out,plain};
  }`;

const solveScript=(id,photo,job)=>`(async()=>{
  ${setup(id,photo)}
  const sw=320,sh=Math.round(sw/aspect);
  const small=canvas(sw,sh),sp=small.getContext("2d",{willReadFrequently:true});sp.drawImage(picture,0,0,sw,sh);
  const photoEdges=edgeMap(sp.getImageData(0,0,sw,sh));
  const probe=canvas(sw,sh),fast=new T.WebGLRenderer({canvas:probe,alpha:true,antialias:false,preserveDrawingBuffer:true});
  const read=canvas(sw,sh),rp=read.getContext("2d",{willReadFrequently:true});
  function measure(p,sigma=2.5){
    place(p);scoring(true);fast.setClearColor(0x000000,0);fast.render(scene,camera);scoring(false);
    rp.clearRect(0,0,sw,sh);rp.drawImage(probe,0,0);
    return edgeScore(photoEdges,modelEdges(rp.getImageData(0,0,sw,sh)),sigma);
  }
  const job=${JSON.stringify(job)};
  let starts=[],bounds=[],best;
  if(job.view){
    const {out:both,plain}=overlay({view:job.view},W,H,.45);
    const out=canvas(W*3,H+56),pen=out.getContext("2d");pen.fillStyle="#0d1a21";pen.fillRect(0,0,out.width,out.height);
    pen.drawImage(picture,0,56,W,H);pen.drawImage(plain,W,56);pen.drawImage(both,W*2,56);
    pen.font="600 26px system-ui, sans-serif";pen.textBaseline="middle";pen.fillStyle="#f4f3eb";
    job.caption.split("\\t").forEach((t,i)=>pen.fillText(t,i*W+14,28));
    return {eye:camera.position.y-groundAt(camera.position.x,camera.position.z),data:out.toDataURL("image/jpeg",.88)};
  }
  if(job.point){
    // From a reviewer's hint the search stays close; from a phone's GPS it ranges wider.
    const [x0,z0]=job.point,eye=job.eye??1.6,tilt=eye>20?-12:4,span=job.trusted?8:24,gap=job.trusted?4:8;
    for(let dx=-span;dx<=span;dx+=gap)for(let dz=-span;dz<=span;dz+=gap)for(const fov of job.fov?[job.fov]:[50,65,80])for(const pan of [-18,0,18])
      starts.push([x0+dx,z0+dz,eye,fov,job.pan??pan,job.tilt??tilt]);
    // A hand-held photograph: the eye stays near standing height unless a hint says otherwise.
    bounds=[[x0-span-12,x0+span+12],[z0-span-12,z0+span+12],job.eye?[job.eye*.6,job.eye*1.6]:[1.1,2.1],[25,110],[-40,40],[-30,40]];
  }else{
    for(let k=0;k<12;k++)for(const r of [1.2,1.8,2.8])for(const fov of [50,70])for(const pan of [-15,0,15]){
      const a=k*Math.PI/6;starts.push([centre.x+Math.sin(a)*reach*r,centre.z+Math.cos(a)*reach*r,job.eye??1.6,fov,pan,6]);
    }
    bounds=[[centre.x-reach*4,centre.x+reach*4],[centre.z-reach*4,centre.z+reach*4],[.5,150],[25,110],[-40,40],[-30,40]];
  }
  // GPS on a phone is off by 10–20 m in a dense street; past that, moving away costs a little.
  const prior=p=>job.point?Math.max(0,Math.hypot(p[0]-job.point[0],p[1]-job.point[1])-(job.trusted?5:15))*.004:0;
  if(job.fixed)best={params:job.fixed,evals:1};
  else{
    // Coarse to fine: a wide tolerance first, so the search is not caught by scaffolding, trees
    // or signs that happen to line up with one edge; then the strict one from the best few.
    const coarse=await search(p=>measure(p,7).score-prior(p),{starts,steps:[6,6,.5,10,6,4],bounds,keep:6,halvings:2,maxEvals:job.budget*.6});
    const fine=await search(p=>measure(p,2.5).score-prior(p),{starts:coarse.refined.slice(0,3).map(r=>r.params),steps:[2,2,.3,4,2,1.5],bounds,keep:3,halvings:3,maxEvals:job.budget*.4});
    best={...fine,evals:coarse.evals+fine.evals};
  }
  const detail=measure(best.params);
  fast.dispose();fast.forceContextLoss();
  // Nearest viewer angle, for photographs whose camera did not line up.
  const along=Math.atan2(best.params[0]-centre.x,best.params[1]-centre.z);
  let nearest=null,gapAngle=Infinity;
  for(const [name,v] of Object.entries(views)){
    if(typeof v?.theta!=="number")continue;
    const d=Math.abs(Math.atan2(Math.sin(v.theta-along),Math.cos(v.theta-along)));
    if(d<gapAngle){gapAngle=d;nearest=name;}
  }
  // Photograph | model from the same camera | both, with the model's outline in yellow.
  const {out:both,plain}=overlay(best.params,W,H,.45);
  const out=canvas(W*3,H+56),pen=out.getContext("2d");pen.fillStyle="#0d1a21";pen.fillRect(0,0,out.width,out.height);
  pen.drawImage(picture,0,56,W,H);pen.drawImage(plain,W,56);pen.drawImage(both,W*2,56);
  pen.font="600 26px system-ui, sans-serif";pen.textBaseline="middle";pen.fillStyle="#f4f3eb";
  job.caption.split("\\t").forEach((t,i)=>pen.fillText(t,i*W+14,28));
  return {params:best.params,score:detail.score,precision:detail.precision,recall:detail.recall,fill:detail.fill,evals:best.evals,nearest,data:out.toDataURL("image/jpeg",.88)};
})()`;

// A sheet of sixteen cameras around the current one, for a reviewer to pick the one whose
// yellow outline sits best on the photograph. Picking 0 halves the steps. Repeated, this is the
// same pattern search as the automatic one, judged by eye instead of by edges.
export const moves=[["現在",[0,0,0,0,0,0]],["前進",[1,0,0,0,0,0]],["後退",[-1,0,0,0,0,0]],["左移",[0,-1,0,0,0,0]],["右移",[0,1,0,0,0,0]],
  ["升高",[0,0,1,0,0,0]],["降低",[0,0,-1,0,0,0]],["廣角",[0,0,0,1,0,0]],["長焦",[0,0,0,-1,0,0]],["左轉",[0,0,0,0,-1,0]],["右轉",[0,0,0,0,1,0]],
  ["仰",[0,0,0,0,0,1]],["俯",[0,0,0,0,0,-1]],["前進＋廣角",[1,0,0,1,0,0]],["後退＋長焦",[-1,0,0,-1,0,0]],["後退＋廣角",[-1,0,0,1,0,0]]];
const gridScript=(id,photo,start,step)=>`(async()=>{
  ${setup(id,photo)}
  let base=${JSON.stringify(start)};const step=${JSON.stringify(step)},moves=${JSON.stringify(moves)};
  if(!Array.isArray(base)){
    // Start from one of the viewer's views: the same position, turned from the model's centre
    // to the view's target.
    // Hand-held: the camera comes down to standing height where the view stands.
    place(base);const f=camera.fov,t=new T.Vector3(...views[base.view].target);
    const pos=new T.Vector3(camera.position.x,0,camera.position.z);pos.y=groundAt(pos.x,pos.z)+1.6;
    const yaw=v=>Math.atan2(v.x-pos.x,v.z-pos.z),pitch=v=>Math.atan2(v.y-pos.y,Math.hypot(v.x-pos.x,v.z-pos.z));
    const hfov=2*Math.atan(Math.tan(f*Math.PI/360)*aspect)*180/Math.PI,deg=180/Math.PI;
    base=[pos.x,pos.z,1.6,hfov,-(yaw(t)-yaw(centre))*deg,(pitch(t)-pitch(centre))*deg];
  }
  // Forward and sideways follow where the camera looks, on the ground plane.
  place(base);const dir=new T.Vector3();camera.getWorldDirection(dir);dir.y=0;dir.normalize();
  const side=new T.Vector3(-dir.z,0,dir.x);
  const tiles=moves.map(([,m])=>[base[0]+(dir.x*m[0]+side.x*m[1])*step.move,base[1]+(dir.z*m[0]+side.z*m[1])*step.move,
    Math.max(.5,base[2]+m[2]*step.eye),Math.min(110,Math.max(20,base[3]+m[3]*step.fov)),base[4]+m[4]*step.angle,base[5]+m[5]*step.angle]);
  const tw=560,th=Math.round(tw/aspect),cols=4,rows=4;
  const sheet=canvas(cols*tw,rows*(th+34)),pen=sheet.getContext("2d");pen.fillStyle="#0d1a21";pen.fillRect(0,0,sheet.width,sheet.height);
  pen.font="700 24px system-ui, sans-serif";pen.textBaseline="middle";
  tiles.forEach((p,i)=>{
    const x=i%cols*tw,y=Math.floor(i/cols)*(th+34);
    pen.drawImage(overlay(p,tw,th,.3).out,x,y+34);
    pen.fillStyle=i?"#f4f3eb":"#ffd479";pen.fillText(i+" · "+moves[i][0],x+10,y+17);
  });
  return {tiles,data:sheet.toDataURL("image/jpeg",.85)};
})()`;

// What a person on the pavement sees: eight sides of the model at standing height, first some way
// off and then close to the wall. The wall is the median of a fan of level rays from outside, so
// one tree or flagpole is not taken for it. A place inside something, or staring into something
// close, moves sideways; where nothing works the side is left out. It suits buildings; for a
// bridge or a park the reviewer adds a registered view near standing height (hint.view).
const standing=1.6,streetDistances={street:8,near:3};
const emptyPhoto="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1000"/>');
const streetScript=(id,heading)=>`(async()=>{
  ${setup(id,emptyPhoto)}
  const ray=new T.Raycaster(),solid=[],from=new T.Vector3(),along=new T.Vector3(),turn=${heading}*Math.PI/180;
  model.traverseVisible(o=>{if(o.isMesh&&!lowly.includes(o)&&o.material?.depthWrite!==false&&o.name!=="studio_only_road_extension")solid.push(o);});
  const first=(x,y,z,dx,dy,dz,far)=>{
    along.set(dx,dy,dz).normalize();ray.set(from.set(x,y,z),along);ray.far=far;
    return ray.intersectObjects(solid,false)[0]?.distance??Infinity;
  };
  const shots={street:[],near:[]};
  for(let k=0;k<8;k++){
    const a=k*Math.PI/4,ox=Math.sin(a),oz=Math.cos(a),sx=oz,sz=-ox,out=reach+30;
    const east=ox*Math.cos(turn)-oz*Math.sin(turn),south=ox*Math.sin(turn)+oz*Math.cos(turn);
    const bearing=Math.round((Math.atan2(east,-south)*180/Math.PI+360)%360),found=[];
    for(const side of [-6,-3,0,3,6])for(const h of [2.2,4,7]){
      const d=first(centre.x+ox*out+sx*side,box.min.y+h,centre.z+oz*out+sz*side,-ox,0,-oz,out*2);
      if(d<Infinity)found.push(out-d);
    }
    if(found.length<4)continue;
    const wall=found.sort((p,q)=>p-q)[found.length>>1];
    for(const [kind,far] of Object.entries(${JSON.stringify(streetDistances)}))for(const [side,step] of [[0,1],[3,1],[-3,1],[6,1],[-6,1],[0,.7],[0,1.5]]){
      const d=far*step,x=centre.x+ox*(wall+d)+sx*side,z=centre.z+oz*(wall+d)+sz*side,y=groundAt(x,z)+${standing};
      let clear=Infinity;
      for(let i=0;i<8;i++)clear=Math.min(clear,first(x,y,z,Math.sin(i*Math.PI/4),0,Math.cos(i*Math.PI/4),3));
      if(clear<.7||first(x,y,z,-ox,.05,-oz,200)<d*.45)continue;
      shots[kind].push({x,y,z,d,bearing,at:[x-ox*d,y+(kind==="street"?2.2:.1),z-oz*d]});break;
    }
  }
  const tw=900,th=600,look=canvas(tw,th),r=new T.WebGLRenderer({canvas:look,antialias:true,preserveDrawingBuffer:true});
  r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;scene.background=new T.Color(0x9fb6c4);
  const sheets={};
  for(const [kind,list] of Object.entries(shots)){
    if(!list.length)continue;
    const sheet=canvas(2*tw,Math.ceil(list.length/2)*(th+34)),pen=sheet.getContext("2d");pen.fillStyle="#0d1a21";pen.fillRect(0,0,sheet.width,sheet.height);
    pen.font="600 22px system-ui, sans-serif";pen.textBaseline="middle";pen.fillStyle="#f4f3eb";
    list.forEach((s,i)=>{
      camera.fov=58;camera.aspect=tw/th;camera.near=.1;camera.position.set(s.x,s.y,s.z);camera.up.set(0,1,0);camera.lookAt(...s.at);camera.updateProjectionMatrix();
      r.render(scene,camera);
      const x=i%2*tw,y=Math.floor(i/2)*(th+34);
      pen.drawImage(look,x,y+34);pen.fillText("從 "+s.bearing+"° 方向看 · 離牆約 "+s.d.toFixed(0)+" 米 · 眼高 ${standing} 米",x+12,y+18);
    });
    sheets[kind]={count:list.length,data:sheet.toDataURL("image/jpeg",.85)};
  }
  r.dispose();r.forceContextLoss();
  return sheets;
})()`;

const contactScript=items=>`(async()=>{
  const items=${JSON.stringify(items)};
  const columns=5,cw=360,ch=330,rows=Math.ceil(items.length/columns);
  const canvas=document.createElement("canvas");canvas.width=columns*cw;canvas.height=rows*ch;
  const pen=canvas.getContext("2d");pen.fillStyle="#16242c";pen.fillRect(0,0,canvas.width,canvas.height);
  pen.textBaseline="top";
  for(const [i,item] of items.entries()){
    const x=i%columns*cw,y=Math.floor(i/columns)*ch;
    const picture=new Image();picture.src=item.src;
    try{await picture.decode();}catch{continue;}
    const s=Math.min((cw-10)/picture.naturalWidth,(ch-78)/picture.naturalHeight),w=picture.naturalWidth*s,h=picture.naturalHeight*s;
    pen.drawImage(picture,x+(cw-w)/2,y+74+(ch-78-h)/2,w,h);
    pen.fillStyle=item.stale?"#ff8a7a":"#ffd479";pen.font="700 34px system-ui, sans-serif";pen.fillText(item.date,x+10,y+6);
    pen.fillStyle="#f4f3eb";pen.font="600 19px system-ui, sans-serif";pen.fillText(item.label,x+10,y+46);
    if(item.mark){pen.font="800 40px system-ui, sans-serif";pen.fillStyle=item.mark==="✓"?"#7ee0a0":item.mark==="✗"?"#ff8a7a":"#c6d0cc";pen.fillText(item.mark,x+cw-48,y+6);}
  }
  return canvas.toDataURL("image/jpeg",.84);
})()`;

async function readJson(file){return JSON.parse(await readFile(file,"utf8"));}

async function main(args){
  const opts=options(args),[id]=opts._;
  assert(id,usage);
  const place=(await loadRegistry()).find(p=>p.id===id);
  assert(place,`No landmark ${id}.`);
  const dir=path.join(root,"shots",id),refsIndex=path.join(dir,"refs","index.json"),matchFile=path.join(dir,"match.json");
  if(!await exists(refsIndex)){
    console.log(`No reference photographs yet; running npm run references -- ${id}\n`);
    const run=spawnSync(process.execPath,[path.join(root,"tools","landmark.mjs"),"references",id],{stdio:"inherit",cwd:root});
    assert(run.status===0&&await exists(refsIndex),"npm run references failed. It needs the network (behind a proxy, Node may need NODE_USE_ENV_PROXY=1).");
  }
  const index=(await readJson(refsIndex)).photographs.filter(p=>p.file);
  assert(index.length,"refs/index.json lists no photographs. Find some yourself and add them to shots/"+id+"/refs/ with an index entry.");
  if(!await exists(matchFile)){
    await writeFile(matchFile,JSON.stringify(blankMatch(id,index),null,2)+"\n");
    console.log(`Started shots/${id}/match.json. The reviewer marks photos.<file>.relevant and fills findings.`);
  }
  const match=await readJson(matchFile);
  if(upgradeMatch(match)){
    await writeFile(matchFile,JSON.stringify(match,null,2)+"\n");
    console.log(`shots/${id}/match.json was in the older form and has been converted. What was marked fixed is now the builder's claim (addressed)`+
      ` until a reviewer confirms it in round ${match.round}. Check the item (aspect) of each finding, and fill in builder.`);
  }
  const problems=checkMatch(match,index.map(p=>p.file));
  if(problems.length){console.error("shots/"+id+"/match.json:\n  "+problems.join("\n  "));process.exitCode=1;return;}

  if(opts.note){
    assert(match.findings?.length,"match.json has no findings yet. The independent reviewer fills them first.");
    const mixed=mixedPictures(match);
    assert(!mixed.length,`${mixed.length} photograph(s) (${mixed.slice(0,6).join(", ")}${mixed.length>6?", …":""}) show another version of the model than round ${match.reviews.at(-1)?.round}. Run npm run match -- ${id} for all the photographs, and have them reviewed.`);
    const notePath=path.join(root,"studio","landmarks",id+".md");
    const text=await readFile(notePath,"utf8");
    const written=withSection(text,noteSection(match,index));
    await writeFile(notePath,written);
    try{readDiffs(written,await version(place));}catch(error){console.log("Not ready to deliver yet. "+error.message);}
    const open=match.findings.filter(f=>["open","addressed"].includes(f.status)),severe=open.filter(f=>f.severity==="severe");
    console.log(`studio/landmarks/${id}.md: 差異清單 written, ${match.findings.length} rows, round ${match.round}.`+
      (severe.length?`\n${severe.length} severe difference(s) not confirmed as fixed: fix them, mark them addressed, set round to ${match.round+1}, run npm run match -- ${id} again and have it re-reviewed.`:""));
    return;
  }

  const fileOf=name=>String(name).replace(/\.jpg$/,"")+".jpg";
  const photoData=async file=>"data:image/jpeg;base64,"+(await readFile(path.join(dir,"refs",file))).toString("base64");
  async function withViewer(work){
    const atlas=await serve(source,0,atlasRoutes),viewer=await openPage({width:1400,height:900});
    try{
      await viewer.goto(atlas.url+"?map=overview");
      assert(await viewer.waitFor("window.HK_LOADER&&window.THREE",20000),"The atlas page did not load its scripts.");
      await viewer.evaluate(`window.HK_LOADER.load(${JSON.stringify(id)},"close")`);
      return await work(viewer);
    }finally{await viewer.close();await atlas.close();}
  }
  const out=path.join(dir,"match");await mkdir(out,{recursive:true});
  const save=()=>writeFile(matchFile,JSON.stringify(match,null,2)+"\n");

  // Lining a camera up by eye: --grid 03 shows sixteen cameras around the current one,
  // --pick 03:7 moves to camera 7 (0 keeps it and halves the steps), --accept 03 keeps it.
  if(opts.grid||opts.pick){
    const [name,choice]=String(opts.grid??opts.pick).split(":"),file=fileOf(name),entry=match.photos[file]??={};
    assert(index.some(p=>p.file===file),`No photograph ${file} in refs/index.json.`);
    let base,step;
    if(opts.pick){
      assert(entry.grid,`Run npm run match -- ${id} --grid ${name} first.`);
      const n=Number(choice);
      assert(Number.isInteger(n)&&entry.grid.tiles[n],`Pick a camera number 0–${entry.grid.tiles.length-1}: --pick ${name}:<n>.`);
      base=entry.grid.tiles[n];
      step=n===0?Object.fromEntries(Object.entries(entry.grid.step).map(([k,v])=>[k,v/2])):entry.grid.step;
    }else{
      base=opts.view?{view:opts.view}:entry.grid?.base??entry.solved?.params;
      assert(base,`No camera yet for ${file}. Run npm run match -- ${id} --only ${name} first, or start from a viewer view with --view <name>.`);
      step={move:4,eye:1,fov:8,angle:4};
    }
    const data=await photoData(file);
    const r=await withViewer(v=>v.evaluate(gridScript(id,data,base,step)));
    entry.grid={base:r.tiles[0].map(v=>Math.round(v*100)/100),step,tiles:r.tiles.map(p=>p.map(v=>Math.round(v*100)/100))};
    await writeFile(path.join(out,`${name}-grid.jpg`),png(r.data));
    await save();
    console.log(`shots/${id}/match/${name}-grid.jpg: sixteen cameras, step ${step.move} m / ${step.fov}° / ${step.angle}°.
Pick the tile whose yellow outline sits best on the photograph: npm run match -- ${id} --pick ${name}:<n>.
When 0 (the current camera) is right at a small step: npm run match -- ${id} --accept ${name}.`);
    return;
  }
  if(opts.accept){
    const name=String(opts.accept),file=fileOf(name),entry=match.photos[file];
    const params=entry?.grid?.base??entry?.solved?.params;
    assert(params,`No camera for ${file} to accept.`);
    entry.solved={...(entry.solved??{}),params,by:"reviewer",matched:true};
    delete entry.grid;
    if(entry.relevant==null)entry.relevant=true;
    opts.only=name;
    await save();
  }

  // Contact sheet, newest first, date large.
  const byDate=[...index].sort((a,b)=>dateKey(b.taken).localeCompare(dateKey(a.taken)));
  const guess=p=>p.named||p.found==="category";
  const relevantOf=p=>match.photos?.[p.file]?.relevant;
  const server=await serve(dir,0);
  const page=await openPage({width:1400,height:900});
  try{
    await page.goto(server.url+"refs/index.json");
    const items=byDate.map(p=>{
      const r=relevantOf(p);
      return {src:"/refs/"+p.file,date:dateKey(p.taken)||"日期不明",stale:stale(p.taken,match.state),
        label:`${p.file.slice(0,-4)} · ${p.placed?`${p.bearing}° ${p.distance} m`:"無定位"}${stale(p.taken,match.state)?" · 舊":""}${r==null?(guess(p)?" · 可能相關":""):""}`,
        mark:r===true?"✓":r===false?"✗":"?"};
    });
    await writeFile(path.join(out,"contact.jpg"),png(await page.evaluate(contactScript(items))));
  }finally{await page.close();await server.close();}

  const marked=index.filter(p=>relevantOf(p)===true);
  const reviewed=marked.length>0;
  let chosen=reviewed?marked:index.filter(guess);
  if(opts.only){const only=new Set(opts.only.split(",").map(s=>s.trim().replace(/\.jpg$/,"")+".jpg"));chosen=chosen.filter(p=>only.has(p.file));}
  if(!reviewed)console.log("No photograph is marked relevant in match.json yet. Using the ones whose title or category names this place;\n"+
    "look at shots/"+id+"/match/contact.jpg and mark photos.<file>.relevant true or false, then run again.\n");

  // Solve and render.
  const key=await version(place),budget=Number(opts.budget)||1600,results=[],eye={street:0,near:0,views:0};
  openRound(match,key,eye);
  await withViewer(async viewer=>{
    for(const [kind,sheet] of Object.entries(await viewer.evaluate(streetScript(id,place.heading)))){
      eye[kind]=sheet.count;
      await writeFile(path.join(out,`eye-${kind}-r${match.round}.jpg`),png(sheet.data));
    }
    for(const photo of chosen){
      const entry=match.photos[photo.file]??={};
      const hint=entry.hint??{};
      const job={budget,eye:hint.eye,fov:hint.fov,pan:hint.pan,tilt:hint.tilt};
      const metres=([lng,lat])=>[(lng-place.coordinates[0])*111320*Math.cos(place.coordinates[1]*Math.PI/180),-(lat-place.coordinates[1])*110574];
      if(entry.solved&&!opts.resolve)job.fixed=entry.solved.params;
      else if(hint.from||hint.bearing!==undefined){
        const b=hint.bearing*Math.PI/180;
        job.point=toFrame(...(hint.from?metres(hint.from):[Math.sin(b)*hint.distance,-Math.cos(b)*hint.distance]),place.heading);
        job.trusted=true;
      }else if(photo.placed&&photo.camera)job.point=toFrame(...metres(photo.camera),place.heading);
      const caption=right=>[`${photo.file.slice(0,-4)} · ${photo.taken||"日期不明"}${stale(photo.taken,match.state)?" · 舊照":""}`,...right].join("\t");
      const started=Date.now(),file=`${photo.file.slice(0,-4)}-r${match.round}.jpg`,data=await photoData(photo.file);
      if(hint.view){
        // The reviewer says this photograph is best compared with one of the viewer's own views
        // (inside a hall, a close detail): no camera is solved.
        const r=await viewer.evaluate(solveScript(id,data,{view:hint.view,caption:caption([`模型 · 視角 ${hint.view} · 未對位`,"疊合 · 僅供比對材質與細節"])}));
        await writeFile(path.join(out,file),png(r.data));
        entry.solved={view:hint.view,eye:Math.round(r.eye*10)/10,matched:false,by:"reviewer",model:key};
        results.push({photo,matched:false,by:"view"});
        console.log(`${photo.file}  視角 ${hint.view}（未對位）`);
        continue;
      }
      job.caption=caption(["模型 · 同一相機","疊合 · 黃線是模型輪廓"]);
      const r=await viewer.evaluate(solveScript(id,data,job));
      const [x,z,eye,fov,pan,tilt]=r.params,[east,south]=fromFrame(x,z,place.heading);
      const bearing=Math.round((Math.atan2(east,-south)*180/Math.PI+360)%360),distance=Math.round(Math.hypot(east,south));
      const by=job.fixed&&entry.solved?.by==="reviewer"?"reviewer":"auto";
      const matched=by==="reviewer"||(r.score>=matchedScore&&r.fill>=matchedFill);
      entry.solved={params:r.params.map(v=>Math.round(v*100)/100),score:Math.round(r.score*1000)/1000,matched,by,model:key,
        compare:`npm run compare -- ${id} shots/${id}/refs/${photo.file} --bearing ${bearing} --distance ${distance} --eye ${eye.toFixed(1)} --fov ${Math.round(fov)} --pan ${pan.toFixed(1)} --tilt ${tilt.toFixed(1)} --name ${photo.file.slice(0,-4)}`};
      if(!matched&&r.nearest){
        // Not lined up: show the nearest of the viewer's views instead, plainly labelled.
        entry.solved.nearestView=r.nearest;
        const v=await viewer.evaluate(solveScript(id,data,{view:r.nearest,caption:caption([`模型 · 最近視角 ${r.nearest} · 未對位`,"疊合 · 僅供比對材質與細節"])}));
        await writeFile(path.join(out,file),png(v.data));
      }else await writeFile(path.join(out,file),png(r.data));
      results.push({photo,matched,by});
      const label=by==="reviewer"?"已確認":matched?"自動對位":"未對位";
      console.log(`${photo.file}  ${label}  score ${r.score.toFixed(3)} (p ${r.precision.toFixed(2)}, r ${r.recall.toFixed(2)}, fill ${r.fill.toFixed(2)})  ${bearing}° ${distance} m eye ${eye.toFixed(1)} fov ${Math.round(fov)}  ${r.evals} renders, ${((Date.now()-started)/1000).toFixed(0)} s${matched?"":r.nearest?"  → "+r.nearest:""}`);
    }
  });
  eye.views=Object.values(match.photos).filter(p=>p?.relevant&&p.solved?.model===key&&p.solved.eye>=.8&&p.solved.eye<=2.5).length;
  if(!eye.street&&!eye.near&&!eye.views)console.log("No place to stand was found round this model. Register a view near 1.6 m (detailViews and views) and set hint.view on a photograph taken there.");
  await writeFile(matchFile,JSON.stringify(match,null,2)+"\n");
  await writePage(dir,place,match,index,key);
  const confirmed=results.filter(r=>r.by==="reviewer").length,auto=results.filter(r=>r.by==="auto"&&r.matched).length,views=results.filter(r=>r.by==="view").length;
  console.log(`\nshots/${id}/match.html · ${results.length} photograph(s): ${confirmed} camera(s) confirmed by the reviewer, ${auto} lined up automatically (score ≥ ${matchedScore}, still to confirm), ${results.length-confirmed-auto-views} not lined up, ${views} compared with a chosen view.
An automatic camera is a proposal. Check it on the page; fix it with --grid <photo>, then --accept <photo>.
Hand the page and studio/prompts/photo-match-reviewer.md to a reviewer who did not build the model.
Standing height: ${eye.street} pictures from the street, ${eye.near} close to the wall, ${eye.views} registered view(s).
The reviewer's findings and verdicts go into shots/${id}/match.json (round ${match.round}); then npm run match -- ${id} --note.`);
}

async function writePage(dir,place,match,index,key){
  const byFile=new Map(index.map(p=>[p.file,p]));
  const files=new Set(await readdir(path.join(dir,"match")));
  const shown=Object.entries(match.photos).filter(([,e])=>e.solved).map(([f])=>byFile.get(f)).filter(Boolean)
    .sort((a,b)=>dateKey(b.taken).localeCompare(dateKey(a.taken)));
  const sevClass={severe:"s3",moderate:"s2",minor:"s1"};
  const finding=f=>`<tr><td><span class="sev ${sevClass[f.severity]}">${esc(severities[f.severity])}</span></td><td>${esc(f.part)}</td><td>${esc(aspects[f.aspect])}</td><td>${esc(f.real)}</td><td>${esc(f.model)}</td><td>${esc(f.fix)}${f.reason?`<br>保留原因：${esc(f.reason)}`:""}</td><td>${esc(statuses[f.status])}</td><td>${esc(f.photo)}</td></tr>`;
  const table=list=>list.length?`<table><tr><th>嚴重度</th><th>部位</th><th>項目</th><th>實景</th><th>模型</th><th>改法</th><th>狀態</th><th>照片</th></tr>${list.map(finding).join("")}</table>`:"<p>還沒有記錄。</p>";
  const review=match.reviews.find(r=>r.round===match.round);
  const judged=Object.entries(aspects).map(([a,label])=>{const v=review?.verdicts?.[a];return `<tr><td>${esc(label)}</td><td>${esc(verdicts[v?.verdict]??"未看")}</td><td>${esc(v?.why)}</td><td>${(match.findings??[]).filter(f=>f.aspect===a).length}</td></tr>`;});
  const eyes=["street","near"].map(k=>`eye-${k}-r${match.round}.jpg`).filter(f=>files.has(f));
  const html=`<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(place.name)} · 實景對照</title>
<style>body{margin:2% auto;width:94%;max-width:1500px;background:#11222a;color:#ebf1ee;font:16px/1.6 system-ui}h2{color:#eac793;margin:30px 0 6px}
img{display:block;width:100%;background:#0b171d}figure{margin:14px 0 26px}figcaption{padding:6px 0;color:#c4d2cd}a{color:#a7dfec}
table{border-collapse:collapse;width:100%;font-size:14px}td,th{border-bottom:1px solid #2a4049;padding:6px;text-align:left;vertical-align:top}
.sev{display:inline-block;padding:0 8px;border-radius:9px;color:#fff;font-weight:700;white-space:nowrap}.s3{background:#c0392b}.s2{background:#b7791f}.s1{background:#5f7470}
.tag{display:inline-block;padding:0 8px;border-radius:9px;font-weight:700}.ok{background:#2f7a4f}.auto{background:#3d5f7a}.no{background:#7a2f2f}.old{background:#6b4b1f}</style>
<h1>${esc(place.name)} · 實景對照（第 ${match.round} 輪）</h1>
<p>模型版本 ${key} · 實景狀態 ${esc(match.state)} · 複核者 ${esc(review?.reviewer)||"未填"}。僅供本機查看，照片屬原作者，勿提交。</p>
<p>先看黃色輪廓是否壓在照片的屋脊、牆角和門框上。「自動對位」只是程式的提議，要看過才算；對不準就用 <code>--grid</code> 逐步挑選，滿意後 <code>--accept</code>。「未對位」的只能比材質和細節，不能比比例。照片標「舊照」時以較新的照片為準。</p>
<h2>差異</h2>${table(match.findings??[])}
<h2>逐項結論</h2><table><tr><th>標準</th><th>結論</th><th>依據</th><th>差異</th></tr>${judged.join("")}</table>
<h2>行人視角</h2><p>眼高 1.6 米，由程式沿建築外圍取位。拿來判斷「街上看」和「走近看」；朝着空地、山坡或水面的不用理會。</p>
${eyes.map(f=>`<figure><a href="match/${esc(f)}"><img loading="lazy" src="match/${esc(f)}" alt="${esc(f)}"></a></figure>`).join("")||"<p>程式找不到可以站的位置，請用眼高接近 1.6 米的登記視角（hint.view）。</p>"}
<h2>照片與模型</h2>
${shown.map(p=>{
  const e=match.photos[p.file],s=e.solved;
  const rounds=[...files].filter(f=>f.startsWith(p.file.slice(0,-4)+"-r")).sort().reverse();
  return `<figure><img loading="lazy" src="match/${esc(rounds[0]??"")}" alt="${esc(p.file)}">
<figcaption><b>${esc(p.file)}</b> · ${esc(p.taken||"日期不明")} ${stale(p.taken,match.state)?'<span class="tag old">舊照</span>':""}
<span class="tag ${s.by==="reviewer"?"ok":s.matched?"auto":"no"}">${s.by==="reviewer"?"相機已確認":s.matched?"自動對位，待確認":"未對位"} ${s.score??""}</span>${s.nearestView?` · 改看單體機位 ${esc(s.nearestView)}`:""}
· <a href="${esc(p.page)}">${esc(p.title)}</a> · ${esc(p.author)} · ${esc(p.licence)}
${rounds.length>1?`<br>較早輪次：${rounds.slice(1).map(f=>`<a href="match/${esc(f)}">${esc(f)}</a>`).join(" ")}`:""}
<br><code>${esc(s.compare)}</code></figcaption></figure>`;}).join("")}
<h2>全部照片（新到舊）</h2><img src="match/contact.jpg" alt="contact sheet"></html>`;
  await writeFile(path.join(dir,"match.html"),html);
}

try{await main(process.argv.slice(2));}
catch(error){console.error(error.message);process.exitCode=1;}
