// npm run match -- <id> [--only 03,metal] [--all]
// npm run match -- <id> --solve 03 [--budget <renders>] | --grid 03 [--view <name>] | --pick 03:<n> | --accept 03
// npm run match -- <id> --answer <file.json>
// npm run match -- <id> --note
//
// Puts the model beside dated photographs of the real place, seen from roughly the same side, so
// that a reviewer who did not build the model can list every difference. studio/QUALITY.md
// (「獨立複核」) describes the loop; studio/prompts/photo-match-reviewer.md is the brief.
//
//   1. Reuses shots/<id>/refs/ from `npm run references` (runs it when missing).
//   2. Writes shots/<id>/match/contact.jpg: every photograph, newest first, date in large type,
//      old ones marked 舊. match.json says which of them show this place.
//   3. Renders the model for each: from hint.view, else from where the hint or the photograph's
//      GPS puts the camera, else from the nearest of the viewer's views. The first round covers
//      every relevant photograph, later ones those of unsettled differences. Every round also
//      renders the model from standing height on eight sides, and lists all wording on the model
//      under "signs" in match.json, for the reviewer to find each on a photograph.
//   4. Writes shots/<id>/match/<photo>-r<round>.jpg and shots/<id>/match.html. Earlier rounds stay.
//      --look takes pictures from any cameras into shots/<id>/look/, with one sheet of them all.
//      Then lays the pictures out on a few pages (page-r<round>-<n>.jpg) and writes brief-r<round>.md,
//      which is all the reviewer is given; --answer puts the reply into match.json (tools/match-brief.mjs).
//   5. --note copies the reviewer's findings into the public 差異清單 of
//      studio/landmarks/<id>.md: links and dates only, never the photographs or local paths.
//
// Lining a camera up exactly is only for doubts about fine proportions or the place of a part.
// --solve searches for a camera whose model outline falls on the photograph's edges; clutter
// fools it often, so it is a proposal. --grid, --pick and --accept do the same by eye, with
// sixteen nearby cameras on one sheet.
//
// Everything under shots/ stays on this machine. Photographs belong to their authors.
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {createHash} from "node:crypto";
import {access,mkdir,readFile,readdir,stat,writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {openPage,serve} from "./browser.mjs";
import {applyAnswer,briefText,layOut,officialProblem,pageScript,section} from "./match-brief.mjs";
import {atlasRoutes,loadRegistry,root,source} from "./registry.mjs";
import {version,viewerPrint,viewerState} from "./quality.mjs";
import {hasSheet,readSheet,sheetProblems} from "./plan.mjs";
import {box,compareSwatch,misplaced,swatch} from "./swatch.mjs";
import {aspects,blankMatch,checkMatch,dateKey,distanceMap,edgeMap,edgeScore,likely,modelEdges,noteSection,openRound,openSigns,outdated,photosFor,point,readDiffs,resized,search,severities,stale,statuses,unjudged,upgradeMatch,verdicts,withSection,wording} from "./match-core.mjs";

const usage=`Usage: npm run match -- <id> [options]
                   the first round renders every relevant photograph, later rounds those of
                   unsettled differences, each from roughly where it was taken
  --only 03,metal  only these photographs (file names without .jpg) or items of the standard
  --all            every relevant photograph again
  --look cams.json [--only a,b]  pictures from cameras of your own, at any time and without a round:
                   {"gate":{"photo":"03.jpg","at":[x,y,z],"to":[x,y,z],"fov":65,"roll":0}} in the
                   model's own metres, fov across the picture. "photo" (in refs/, or a path) may be left out. The same at,
                   to, fov and roll in photos.<file>.hint put that photograph's camera there. "night": true lights the
                   model as its view "night" does.
                   "swatches":{"wall":{"photo":[left,top,width,height],"model":[…]}}, fractions of
                   each picture, measures the same material on both and says what to change
Lining a camera up exactly, only when fine proportions or the place of a part are in doubt:
  --solve 03,05    search the camera of these photographs (--budget <n> renders each, default 1600)
  --grid 03        sixteen cameras around the current one for photograph 03, to line it up by eye
                   (add --view <name> to start from one of the viewer's detail views)
  --pick 03:7      move to camera 7 of that sheet (0 keeps the camera and halves the steps)
  --accept 03      keep the current camera for 03 as lined up, and render it
  --no-plan "why"  start the first round although npm run aerial has not been run (no reply from the server: say so, use satellite pictures)
  --no-official "why"  the same although npm run ruler -- <id> --faces has not been run (the official model has no such building, no link: say so)
  --answer f.json  put a reviewer's answer into match.json; says what it left out
  --rough cams.json  the same for the rough model, before any detail: at least three cameras with a photograph.
                   Then write in match.json, rough.changed, what the comparison made you change
  --since "#3 #7"  with --note, after the last review: the differences fixed since, "只改地圖：…" or "只封裂縫：…"
  --note           write the findings in shots/<id>/match.json to the 差異清單 of studio/landmarks/<id>.md`;

// An automatic camera counts as a proposal only when its edges agree this well and the model
// covers a fair part of the frame; a model shrunk to a speck in a corner scores well by luck.
const matchedScore=.3,matchedFill=.15;
// Materials measured against a photograph before the 差異清單 is written.
const measuredLeast=3;

const exists=file=>access(file).then(()=>true,()=>false);
const png=dataUrl=>Buffer.from(dataUrl.slice(dataUrl.indexOf(",")+1),"base64");
const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
function options(args){
  const out={_:[]};
  for(let i=0;i<args.length;i++){
    if(!args[i].startsWith("--"))out._.push(args[i]);
    else if(["--all","--note"].includes(args[i]))out[args[i].slice(2)]=true;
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

// In-page code. The lamps and shadows are the site's own (src/studio-light.js); a depth pass for
// scoring and outlines; the camera as [x, z, eye, fov, pan, tilt] in the model's own metres.
const inPage=[edgeMap,modelEdges,distanceMap,edgeScore,search,swatch].map(f=>f.toString()).join("\n");
const setup=(id,photo,height=900)=>`
  const T=window.THREE;
  ${inPage}
  const picture=new Image();picture.src=${JSON.stringify(photo)};await picture.decode();
  const H=${height},W=Math.round(picture.naturalWidth/picture.naturalHeight*H),aspect=W/H;
  // The model, the scene and the renderers are built once and serve every photograph.
  const kept=window.hkMatch??={},model=kept.model??=(()=>{
    // Everything written on the textures is noted, so that a reviewer can check each sign.
    const pen=CanvasRenderingContext2D.prototype,sheets=new Map(),own={};kept.words=[];
    for(const name of ["fillText","strokeText"]){
      own[name]=pen[name];
      pen[name]=function(text,...rest){
        if(!sheets.has(this.canvas))sheets.set(this.canvas,sheets.size);
        const at=[text,...rest.slice(0,2),...["a","b","c","d","e","f"].map(k=>this.getTransform()[k])].join();if(kept.word!==at)kept.words.push([sheets.get(this.canvas),String(text)]);kept.word=at;return own[name].call(this,text,...rest);
      };
    }
    // No later frame is taken here, so the shade of the recesses has to be there in the first.
    if(window.HK_OCCLUSION)window.HK_OCCLUSION.repaint=null;
    try{return window.buildHongKongLandmark(${JSON.stringify(id)});}finally{Object.assign(pen,own);}
  })();
  const box=new T.Box3();model.updateMatrixWorld(true);
  model.traverseVisible(o=>{if(o.isMesh&&o.name!=="studio_only_road_extension")box.expandByObject(o);});
  const centre=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3()),reach=Math.hypot(size.x,size.z)/2;
  const scene=kept.scene??new T.Scene();
  if(!kept.scene){
   kept.scene=scene;scene.add(model);
  }
  scene.background=null;
  const renderer=(name,w,h,options,tune)=>{
    const r=kept[name]??=(()=>{const made=new T.WebGLRenderer({canvas:canvas(w,h),alpha:true,preserveDrawingBuffer:true,...options});tune?.(made);return made;})();
    r.setSize(w,h,false);r.setClearColor(0,0);return r;
  };
  const lookRenderer=(w,h)=>renderer("look",w,h,{antialias:true},r=>{r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;kept.rig=window.HK_STUDIO_LIGHT.rig(r,scene);});
  // Depth for scoring and outlines. Only what stands up counts: roads, pavements and lawns are
  // long straight edges that line up with any street in any photograph.
  const flat=new T.ShaderMaterial({side:T.DoubleSide,
    vertexShader:"varying float vDepth;\\n#include <common>\\nvoid main(){\\n#include <begin_vertex>\\n#include <project_vertex>\\nvDepth=-mvPosition.z;}",
    fragmentShader:"varying float vDepth;void main(){float v=floor(clamp(vDepth/400.,0.,1.)*65535.);gl_FragColor=vec4(floor(v/256.)/255.,mod(v,256.)/255.,0.,1.);}"});
  // The street: 0 on the map, or the model's foot where that stands higher. A basement or a sea wall reaches below it.
  const street=Math.max(box.min.y,Math.min(0,box.max.y));
  const lowly=[];
  model.traverse(o=>{
    if(!o.isMesh)return;
    const b=new T.Box3().setFromObject(o);
    if(b.max.y-street<.6||(b.max.y-b.min.y<.25&&Math.max(b.max.x-b.min.x,b.max.z-b.min.z)>6))lowly.push(o);
  });
  const scoring=on=>{scene.overrideMaterial=on?flat:null;for(const o of lowly)o.visible=!on;};
  // The site's own lamps and shadows, aimed at what this camera sees: by night only for a photograph taken at night.
  const entry=window.HK_LANDMARKS.find(p=>p.id===${JSON.stringify(id)});
  function light(view){
    const shot=view?views[view]:undefined,ahead=new T.Vector3();camera.getWorldDirection(ahead);
    const d=Math.min(reach*3,Math.max(8,centre.clone().sub(camera.position).dot(ahead))),target=shot?new T.Vector3(...shot.target):camera.position.clone().addScaledVector(ahead,d);
    const span=Math.max(30,2*d*Math.tan(camera.fov*Math.PI/360)*Math.max(1,camera.aspect));
    kept.rig.aim(entry,shot||view==="night"?view:undefined,{shot,target,span,frameWidth:span});
  }
  // As the viewer shows it: a generator may bring in water or a street only with a chosen view.
  // Afterwards all is as before, so that the measurements stay the same.
  function draw(r,view){
    const shown=[];model.traverse(o=>shown.push([o,o.visible]));
    const night=view==="night",sky=scene.background;if(night)scene.background=new T.Color(0x0e1520);
    model.userData.setPreviewView?.(view||"orbit");
    light(view);r.render(scene,camera);
    if(night){scene.background=sky;model.userData.setPreviewView?.("orbit");}
    for(const [o,visible] of shown)o.visible=visible;
  }
  const camera=new T.PerspectiveCamera(50,aspect,.3,6000);
  // The eye is metres above the ground under the camera: courtyards, platforms and steps stand
  // above the model's lowest point. The ground is the highest upward-facing surface within six
  // metres of the bottom, so a roof overhead is not taken for it. Cached on a half-metre grid.
  const groundCache=kept.ground??=new Map(),down=new T.Raycaster();
  function groundAt(x,z){
    const k=Math.round(x*2)+","+Math.round(z*2);
    if(groundCache.has(k))return groundCache.get(k);
    const here=levels(x,z);
    let base=street;
    if(!here.some(y=>y<=base+6)){
      // Nothing near the bottom: the site climbs, or this is a bridge over ground nobody modelled.
      // On a hillside most spots around have ground too, and its height is that of the lowest.
      const around=[here,...[0,1,2,3,4,5,6,7].map(i=>levels(x+8*Math.sin(i*Math.PI/4),z+8*Math.cos(i*Math.PI/4)))].filter(list=>list.length);
      if(here.length&&around.length>4)base=Math.max(base,Math.min(Math.min(...here),Math.min(...around.map(list=>Math.min(...list)))+6));
    }
    const near=here.filter(y=>y<=base+6),y=near.length?Math.max(...near):base;
    groundCache.set(k,y);return y;
  }
  // Heights of the upward-facing surfaces above and below one spot.
  function levels(x,z){
    down.set(new T.Vector3(x,box.max.y+5,z),new T.Vector3(0,-1,0));
    return down.intersectObject(model,true).filter(hit=>hit.object.visible&&hit.face&&hit.face.normal.clone().transformDirection(hit.object.matrixWorld).y>.7).map(hit=>hit.point.y);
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
    const r=lookRenderer(w,h),look=r.domElement;
    place(p);scene.background=null;light();r.render(scene,camera);
    const r2=renderer("depth",w,h),depth=r2.domElement;
    scoring(true);r2.render(scene,camera);scoring(false);
    const line=canvas(w,h),lp=line.getContext("2d");lp.drawImage(depth,0,0);
    const e=modelEdges(lp.getImageData(0,0,w,h)).edges,img=lp.createImageData(w,h);
    for(let i=0;i<w*h;i++)if(e.data[i]){img.data[i*4]=255;img.data[i*4+1]=214;img.data[i*4+2]=0;img.data[i*4+3]=240;}
    lp.putImageData(img,0,0);
    const out=canvas(w,h),pen=out.getContext("2d");
    pen.drawImage(picture,0,0,w,h);pen.globalAlpha=alpha;pen.drawImage(look,0,0);pen.globalAlpha=1;pen.drawImage(line,0,0);
    const plain=canvas(w,h),pp=plain.getContext("2d");pp.fillStyle="#9fb6c4";pp.fillRect(0,0,w,h);pp.drawImage(look,0,0);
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
  // Photograph | model from the same camera | both, with the model's outline in yellow.
  const {out:both,plain}=overlay(best.params,W,H,.45);
  const out=canvas(W*3,H+56),pen=out.getContext("2d");pen.fillStyle="#0d1a21";pen.fillRect(0,0,out.width,out.height);
  pen.drawImage(picture,0,56,W,H);pen.drawImage(plain,W,56);pen.drawImage(both,W*2,56);
  pen.font="600 26px system-ui, sans-serif";pen.textBaseline="middle";pen.fillStyle="#f4f3eb";
  job.caption.split("\\t").forEach((t,i)=>pen.fillText(t,i*W+14,28));
  return {params:best.params,score:detail.score,precision:detail.precision,recall:detail.recall,fill:detail.fill,evals:best.evals,data:out.toDataURL("image/jpeg",.88)};
})()`;

// Corners marked on a photograph, [x, y, z, across, down]: metres of the model, then fractions of the picture. How far
// from the mark, in % of the picture's width, the corner itself falls (the camera's own error), and the vertex of the
// model nearest to it, if there is one within a metre.
export function corners(T,model,camera,marks){
  const at=marks.map(m=>new T.Vector3(...m)),near=at.map(()=>[1,null]),v=new T.Vector3(),m=new T.Matrix4(),box=new T.Box3().setFromPoints(at).expandByScalar(1),own=new T.Box3();
  if(at.length)model.traverseVisible(o=>{
    const p=o.isMesh&&o.geometry.attributes.position;if(!p)return;
    if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
    for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){
      m.copy(o.matrixWorld);if(o.isInstancedMesh){const one=new T.Matrix4();o.getMatrixAt(k,one);m.multiply(one);}
      if(!own.copy(o.geometry.boundingBox).applyMatrix4(m).intersectsBox(box))continue;
      for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);if(box.containsPoint(v))at.forEach((a,j)=>{const d=a.distanceTo(v);if(d<near[j][0])near[j]=[d,v.clone()];});}
    }
  });
  const off=(p,[,,,x,y])=>{const q=p.clone().project(camera);return 100*Math.hypot((q.x+1)/2-x,((1-q.y)/2-y)/camera.aspect);};
  return marks.map((mark,j)=>({camera:off(at[j],mark),model:near[j][1]&&off(near[j][1],mark)}));
}

// The usual comparison: the photograph beside the model from roughly the same side. The camera is
// a named view of the viewer, or stands where the photograph says it was taken and looks at the
// model. A phone's position can be a street or two wrong: when the spot is inside something, or so
// far off that the model is a speck, the nearest view serves; when nothing says where it was, the
// lowest view that takes in the whole. No outline is drawn: these two are not lined up.
export const roughScript=(id,photo,job)=>`(async()=>{
  ${setup(id,photo,job.height)}
  const job=${JSON.stringify(job)},names=Object.keys(views).filter(n=>typeof views[n]?.theta==="number");
  let view=job.view,note=view?"視角 "+view:"";
  if(!view&&job.exact){
    const c=job.exact;camera.near=Math.min(4,Math.max(.1,Math.hypot(...c.at.map((v,i)=>v-c.to[i]))/200));camera.aspect=aspect;camera.position.set(...c.at);camera.lookAt(...c.to);camera.rotateZ((c.roll??0)*Math.PI/180);
    camera.fov=2*Math.atan(Math.tan((c.fov??65)*Math.PI/360)/aspect)*180/Math.PI;camera.updateProjectionMatrix();note="指定機位"+(c.night?"（夜）":"");
  }else if(!view&&job.point){
    const [x,z]=job.point,eye=job.eye??1.6,y=groundAt(x,z)+eye,flat=Math.hypot(centre.x-x,centre.z-z);
    const ray=new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(centre.x-x,0,centre.z-z).normalize());
    const ahead=ray.intersectObject(model,true).find(h=>h.object.visible)?.distance??Infinity;
    // Off the edge of a modelled hillside there is no ground to stand on, and the spot is under it.
    const buried=!levels(x,z).length&&[.25,.5,.75].some(s=>groundAt(x+(centre.x-x)*s,z+(centre.z-z)*s)>street+6.5);
    if(flat>5&&ahead>3&&!buried&&(job.trusted||Math.max(size.x,size.y,size.z)>flat*.6)){
      const pitch=Math.atan2(centre.y-y,flat)*180/Math.PI,fov=job.fov??65;
      // Few people tilt a camera far up: a tower near by is seen by its foot, as in the photograph.
      place([x,z,eye,fov,job.pan??0,(job.tilt??0)+Math.min(pitch,eye>20?0:22)-pitch]);note="照片的大致位置";
    }else{
      const along=Math.atan2(x-centre.x,z-centre.z),gap=n=>Math.abs(Math.atan2(Math.sin(views[n].theta-along),Math.cos(views[n].theta-along)));
      view=names.sort((a,b)=>gap(a)-gap(b))[0];note="方向最近的視角 "+view;
    }
  }
  if(!view&&!note){
    const height=n=>views[n].target[1]+(views[n].distance??reach*2.2)*Math.cos(views[n].phi);
    view=names.filter(n=>(views[n].distance??reach*2.2)>reach*.6).sort((a,b)=>height(a)-height(b))[0]??names[0];note="照片沒有定位，暫用視角 "+view;
  }
  if(view){if(!views[view])throw new Error("No detail view "+view+". There are: "+names.join(", "));place({view});}
  const eye=camera.position.y-groundAt(camera.position.x,camera.position.z);
  const r=lookRenderer(W,H);scene.background=new T.Color(0x9fb6c4);draw(r,job.exact?.night&&!job.view?"night":view);
  const out=canvas(W*2,H+56),pen=out.getContext("2d");pen.fillStyle="#0d1a21";pen.fillRect(0,0,out.width,out.height);
  pen.drawImage(picture,0,56,W,H);pen.drawImage(r.domElement,W,56);
  pen.font="600 26px system-ui, sans-serif";pen.textBaseline="middle";pen.fillStyle="#f4f3eb";
  pen.fillText(job.caption,14,28);const sure=Boolean(job.view||job.trusted);
  pen.fillText("模型 · "+note+(sure?" · 大致同角度":" · 角度未核"),W+14,28);
  // The colours of named boxes, read before the boxes are drawn so that a wrong place shows.
  const measured={};
  for(const [name,s] of Object.entries(job.swatches??{})){
    measured[name]={};
    for(const [side,b] of [["photo",s.photo],["model",s.model??s.photo]]){
      const x=(side==="model"?W:0)+Math.round(b[0]*W),y=56+Math.round(b[1]*H),w=Math.max(4,Math.round(b[2]*W)),h=Math.max(4,Math.round(b[3]*H));
      const pixels=pen.getImageData(x,y,w,h);measured[name][side]=swatch(pixels);
      if(side==="model"){let k=0;for(let i=0;i<pixels.data.length;i+=4)k+=Math.abs(pixels.data[i]-0x9f)+Math.abs(pixels.data[i+1]-0xb6)+Math.abs(pixels.data[i+2]-0xc4)<4;measured[name].empty=k/(w*h);}
      measured[name][side+"Box"]=[x,y,w,h];
    }
  }
  // For a blind comparison (tools/blind.mjs): the model alone, with nothing written on it.
  if(job.plain)return {measured,corners:(${corners})(T,model,camera,job.marks??[]),data:r.domElement.toDataURL("image/jpeg",.95)};
  pen.lineWidth=5;
  for(const [name,m] of Object.entries(measured))for(const side of ["photo","model"]){
    const [x,y,w,h]=m[side+"Box"];pen.strokeStyle="#ff2fd0";pen.strokeRect(x,y,w,h);
    pen.fillStyle="#0d1a21cc";pen.fillRect(x,y-36,pen.measureText(name).width+16,34);pen.fillStyle="#fff";pen.fillText(name,x+8,y-18);
  }
  return {view,note,eye,sure,measured,data:out.toDataURL("image/jpeg",.88)};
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
  // First the spots with ground under the feet: past the edge of the model the eye would sink to its
  // lowest point and look at the pavement from below. A model without any ground takes the bare ones.
  const spots=[[0,1],[3,1],[-3,1],[6,1],[-6,1],[0,.7],[0,1.5]],stands=[...spots,[3,.7],[-3,.7],[0,.5],...spots.map(q=>[...q,true])];
  for(let k=0;k<8;k++){
    const a=k*Math.PI/4,ox=Math.sin(a),oz=Math.cos(a),sx=oz,sz=-ox,out=reach+30;
    const east=ox*Math.cos(turn)-oz*Math.sin(turn),south=ox*Math.sin(turn)+oz*Math.cos(turn);
    const bearing=Math.round((Math.atan2(east,-south)*180/Math.PI+360)%360),found=[];
    for(const side of [-6,-3,0,3,6])for(const h of [2.2,4,7]){
      const d=first(centre.x+ox*out+sx*side,street+h,centre.z+oz*out+sz*side,-ox,0,-oz,out*2);
      if(d<Infinity)found.push(out-d);
    }
    if(found.length<4)continue;
    const wall=found.sort((p,q)=>p-q)[found.length>>1];
    for(const [kind,far] of Object.entries(${JSON.stringify(streetDistances)}))for(const [side,step,bare] of stands){
      const d=far*step,x=centre.x+ox*(wall+d)+sx*side,z=centre.z+oz*(wall+d)+sz*side,y=groundAt(x,z)+${standing};
      if(!bare&&!levels(x,z).some(h=>Math.abs(h-groundAt(x,z))<.3))continue;
      // Not in a shop or on a podium: open sky above, and no drop of a storey ten metres further out.
      if(levels(x,z).some(h=>h>y+.6)||y-${standing}-groundAt(x+ox*10,z+oz*10)>5)continue;
      let clear=Infinity;
      for(let i=0;i<8;i++)clear=Math.min(clear,first(x,y,z,Math.sin(i*Math.PI/4),0,Math.cos(i*Math.PI/4),3));
      if(clear<.7||first(x,y,z,-ox,.05,-oz,200)<d*.45)continue;
      shots[kind].push({x,y,z,d,bearing,at:[x-ox*d,y+(kind==="street"?2.2:.1),z-oz*d]});break;
    }
  }
  const tw=900,th=600,r=lookRenderer(tw,th),look=r.domElement;scene.background=new T.Color(0x9fb6c4);
  const sheets={};
  for(const [kind,list] of Object.entries(shots)){
    if(!list.length)continue;
    const sheet=canvas(2*tw,Math.ceil(list.length/2)*(th+34)),pen=sheet.getContext("2d");pen.fillStyle="#0d1a21";pen.fillRect(0,0,sheet.width,sheet.height);
    pen.font="600 22px system-ui, sans-serif";pen.textBaseline="middle";pen.fillStyle="#f4f3eb";
    list.forEach((s,i)=>{
      camera.fov=58;camera.aspect=tw/th;camera.near=.1;camera.position.set(s.x,s.y,s.z);camera.up.set(0,1,0);camera.lookAt(...s.at);camera.updateProjectionMatrix();
      draw(r);
      const x=i%2*tw,y=Math.floor(i/2)*(th+34);
      pen.drawImage(look,x,y+34);pen.fillText("從 "+s.bearing+"° 方向看 · 離牆約 "+s.d.toFixed(0)+" 米 · 眼高 ${standing} 米",x+12,y+18);
    });
    sheets[kind]={count:list.length,data:sheet.toDataURL("image/jpeg",.85)};
  }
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
  const note=await readFile(path.join(root,"studio","landmarks",id+".md"),"utf8").catch(()=>""),sheet=hasSheet(note);
  let rough;
  if(opts.rough){
    const problems=sheetProblems(note),cams=await readJson(path.resolve(opts.rough)),photos=[...new Set(Object.values(cams).map(c=>c.photo).filter(Boolean))];
    assert(!problems.length,"The feature sheet comes before the rough model:\n  "+problems.join("\n  "));
    assert(photos.length>=3,`${photos.length} photograph(s) in ${opts.rough}; the rough model is compared with at least three.`);
    assert(await exists(refsIndex),`No shots/${id}/refs/index.json yet: npm run references -- ${id}.`);
    const found=(await readJson(refsIndex)).photographs.filter(p=>p.file),own=readSheet(note).filter(r=>r.own),plain=u=>{try{return decodeURI(u);}catch{return u;}};
    const pages=new Map(found.map(p=>[plain(p.page??""),p.file])),shown=new Set(own.flatMap(r=>r.photos.map(u=>pages.get(plain(u)))));
    const loose=own.filter(r=>!r.photos.some(u=>pages.has(plain(u))));
    assert(!loose.length,`No photograph on this machine for ${loose.map(r=>"★ "+r.feature).join(", ")}. Put it in shots/${id}/refs/ with its page in index.json, and look at it.`);
    assert(photos.some(p=>shown.has(p)),"None of these cameras uses a photograph of what only this place has (★).");
    const seen=new Set(await Promise.all(photos.map(async p=>createHash("sha256").update(await readFile(path.isAbsolute(p)?p:path.join(dir,"refs",p))).digest("hex"))));
    assert(seen.size>=3,`${seen.size} different photograph(s); the rough model is compared with at least three.`);
    // Storeys and heights come from the official 3D model before anything is built on them; its age against ours counts later.
    const problem=opts["no-official"]?null:officialProblem(id,await newest(path.join(root,"shots",id,"faces")),1,"--rough "+opts.rough+" ");
    assert(!problem,problem);
    rough={date:new Date().toISOString().slice(0,10),model:await version(place),photos};
    opts.look=opts.rough;
  }
  if(opts.look){
    const cams=await readJson(path.resolve(opts.look)),only=opts.only?.split(",").map(n=>n.trim()),folder=path.join(dir,"look"),made=[];
    const names=Object.keys(cams).filter(n=>!only||only.includes(n));
    assert(names.length,"No such camera. There are: "+Object.keys(cams).join(", "));
    for(const n of names)assert(/^[\w.-]+$/.test(n)&&[cams[n]?.at,cams[n]?.to].every(point),`Camera ${n}: a plain name, with at and to as [x, y, z].`);
    for(const n of names)for(const [what,s] of Object.entries(cams[n].swatches??{}))
      assert(cams[n].photo&&box(s?.photo)&&(s.model===undefined||box(s.model)),`Camera ${n}, swatch ${what}: needs a photo, and boxes as [left, top, width, height], each a fraction of its picture.`);
    const colours=[];
    await mkdir(folder,{recursive:true});
    await withViewer(async viewer=>{
      for(const n of names){
        const {photo,swatches,...exact}=cams[n],file=photo&&(path.isAbsolute(photo)?photo:path.join(dir,"refs",photo));
        const r=await viewer.evaluate(roughScript(id,file?"data:image/jpeg;base64,"+(await readFile(file)).toString("base64"):emptyPhoto,{exact,swatches,trusted:true,caption:n+(photo?" · "+path.basename(photo):" · 沒有照片")}));
        await writeFile(path.join(folder,n+".jpg"),png(r.data));made.push(r.data);
        for(const [what,m] of Object.entries(r.measured??{}))colours.push({camera:n,what,why:swatches[what].why??"",...m,wrong:misplaced(m.photo,m.model,m.empty),...compareSwatch(m.photo,m.model)});
      }
      // One sheet, small enough to be read in one go.
      const sheet=await viewer.evaluate(`(async()=>{const list=${JSON.stringify(made)},w=900,h=Math.round(w/2/1.5)+40,c=document.createElement("canvas");
        c.width=w*2;c.height=h*Math.ceil(list.length/2);const p=c.getContext("2d");p.fillStyle="#0d1a21";p.fillRect(0,0,c.width,c.height);
        for(const [i,src] of list.entries()){const m=new Image();m.src=src;await m.decode();const k=Math.min(w/m.width,h/m.height);p.drawImage(m,i%2*w+(w-m.width*k)/2,(i>>1)*h,m.width*k,m.height*k);}
        return c.toDataURL("image/jpeg",.88);})()`);
      await writeFile(path.join(folder,"sheet.jpg"),png(sheet));
    });
    console.log(`shots/${id}/look/: ${names.join(", ")} and sheet.jpg`);
    if(rough){
      const match=await exists(matchFile)?await readJson(matchFile):blankMatch(id,(await readJson(refsIndex)).photographs.filter(p=>p.file));
      match.sheet=true;if(opts["no-official"])match.official="not compared: "+opts["no-official"];match.rough={...rough,changed:match.rough?.changed??""};await writeFile(matchFile,JSON.stringify(match,null,2)+"\n");
      console.log(`Compare them, correct the model, and write what you changed in shots/${id}/match.json, rough.changed.`);
    }
    if(colours.length){
      await writeFile(path.join(folder,"colours.json"),JSON.stringify(colours,null,2)+"\n");
      const hex=c=>"#"+c.rgb.map(v=>v.toString(16).padStart(2,"0")).join("");
      console.log("\nColours, photograph → model. Check on the pictures that each pink box holds only that material, and that both are in the sun or both in shade.");
      for(const c of colours)console.log(c.wrong?`  MOVE  ${c.camera} · ${c.what}  ${c.wrong}`:`  ${c.notes.length?c.large&&!c.why?"FIX ":"look":"ok  "}  ${c.camera} · ${c.what}  ${hex(c.photo)} → ${hex(c.model)}  ${c.notes.join("；")||"接近"}${c.why?`（說明：${c.why}）`:""}`);
      // Kept for the public 差異清單: the latest measurement of each material, with its model.
      if(await exists(matchFile)){
        const match=await readJson(matchFile),key=await version(place),usable=colours.filter(c=>!c.wrong);
        match.colours=[...(match.colours??[]).filter(old=>!colours.some(c=>c.what===old.what)),
          ...usable.map(c=>({what:c.what,photo:cams[c.camera].photo,from:hex(c.photo),to:hex(c.model),gap:c.notes.join("；"),large:c.large,why:c.why,model:key}))];
        await writeFile(matchFile,JSON.stringify(match,null,2)+"\n");
      }
      const left=colours.filter(c=>c.large&&!c.why&&!c.wrong).length;
      if(left)console.log(`\n${left} large gap(s): correct the material, or say in that swatch's "why" what makes the photograph differ.`);
    }
    return;
  }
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

  if(sheet){
    match.sheet=true;
    const problems=sheetProblems(note,{done:true});
    assert(match.rough,`No rough comparison yet. Before the detail goes on: npm run match -- ${id} --rough cams.json (three photographs or more).`);
    assert(match.rough.changed?.length>=6,`Write in shots/${id}/match.json, rough.changed, what comparing the rough model with the photographs made you change.`);
    assert(match.rough.model!==await version(place),"The model is still the one from the rough comparison. Correct it and build the detail first.");
    assert(!problems.length,"Go through your own feature sheet before a reviewer looks:\n  "+problems.join("\n  "));
  }
  if(opts.answer){
    const next=applyAnswer(match,await readJson(path.resolve(opts.answer)),await version(place)),still=checkMatch(next,index.map(p=>p.file));
    assert(!still.length,"The answer cannot be used as it is:\n  "+still.join("\n  "));
    await writeFile(matchFile,JSON.stringify(next,null,2)+"\n");
    const left=next.findings.map((f,i)=>({...f,n:i+1})).filter(f=>f.status==="open");
    console.log(`Round ${next.round} by ${next.reviews.at(-1).reviewer} is in shots/${id}/match.json. Still open: ${left.length}.`);
    for(const s of ["severe","moderate","minor"])for(const f of left.filter(f=>f.severity===s))console.log(`  #${f.n} ${s} ${f.aspect} · ${f.part} (${f.photo})\n     now: ${f.model}\n     fix: ${f.fix}`);
    console.log("For studio/ledger.json: "+JSON.stringify({review:Object.fromEntries(["severe","moderate","minor"].map(s=>[s,next.findings.filter(f=>f.severity===s&&f.raised===next.round).length]))}));
    const bad=Object.entries(next.reviews.at(-1).verdicts).filter(([,v])=>v.verdict==="fail"||v.verdict==="unknown");
    if(bad.length)console.log("  Not pass: "+bad.map(([a,v])=>`${a} ${v.verdict}`).join(", "));
    return;
  }
  if(opts.note){
    assert(match.findings?.length,"match.json has no findings yet. The independent reviewer fills them first.");
    const unseen=unjudged(match);
    assert(!unseen.length||!match.reviews.at(-1)?.reviewer,`Nobody has said whether these photographs show this place: ${unseen.join(", ")}. The reviewer opens shots/${id}/match/contact.jpg and sets photos.<file>.relevant to true or false; the newest street photographs matter most.`);
    const key=await version(place),measured=(match.colours??[]).filter(c=>c.model===key);
    assert(measured.length>=measuredLeast,`${measured.length} material(s) measured on this version of the model; the ${measuredLeast} largest are needed. Put "swatches" in the cameras of --look (studio/QUALITY.md「量色」).`);
    match.colours=measured;
    if(opts.since){
      const last=match.reviews.at(-1);assert(last?.reviewer,"No review yet, so there is nothing to be since.");
      if(/^只改地圖/.test(opts.since))assert(last.viewer&&last.viewer===await viewerPrint(place),"The model in the viewer is not the one that was reviewed, so this is more than a change on the map. Name the differences fixed (#3 #7), or have it reviewed again.");
      else{
        const named=[...opts.since.matchAll(/#(\d+)/g)].map(m=>Number(m[1])),wrong=named.filter(n=>match.findings[n-1]?.status!=="addressed"),now=(await viewerState(place)).size;
        assert(named.length||/^只封裂縫：\S{6}/.test(opts.since),'Name the differences fixed since the review: --since "#3 #7", or the cracks npm run gaps found: --since "只封裂縫：…".');
        assert(!wrong.length,`Not marked addressed in match.json: ${wrong.map(n=>"#"+n).join(", ")}. A difference that was kept or already confirmed does not explain a changed model.`);
        assert(!resized(last.size,now)||named.some(n=>match.findings[n-1].aspect==="massing"),`The model was ${last.size?.join(" × ")} m when it was reviewed and is ${now.join(" × ")} m now, and nothing named here is about its size. Have it reviewed again.`);
      }
      match.delivered={model:key,why:opts.since};await writeFile(matchFile,JSON.stringify(match,null,2)+"\n");
    }
    const old=outdated(match);
    assert(!old.length,`Round ${match.reviews.at(-1)?.round} rests on pictures of an older model: ${old.join(", ")}. Run npm run match -- ${id} --only ${old.map(f=>f.slice(0,-4)).join(",")} and have them looked at.`);
    const notePath=path.join(root,"studio","landmarks",id+".md");
    const text=await readFile(notePath,"utf8");
    const written=withSection(text,noteSection(match,index));
    await writeFile(notePath,written);
    try{readDiffs(written,await version(place),{sheet});}catch(error){console.log("Not ready to deliver yet. "+error.message);}
    const left=match.findings.filter(f=>["open","addressed"].includes(f.status)),severe=left.filter(f=>f.severity==="severe").length,moderate=left.filter(f=>f.severity==="moderate").length;
    console.log(`studio/landmarks/${id}.md: 差異清單 written, ${match.findings.length} rows, round ${match.round}. Not settled: ${severe} severe, ${moderate} moderate, ${left.length-severe-moderate} minor.`);
    if(!match.reviews.find(r=>r.round===match.round)?.reviewer)console.log(`Round ${match.round} has not been reviewed yet.`);
    else if(severe&&match.round>=2)console.log("Severe differences remain after two rounds. Stop here, write in 現況 what stands in the way, and leave it to the maintainer.");
    else if(sheet&&!severe)console.log(`Fix or keep the moderate ones, compare each with its photograph again, mark them, then --note --since "#…". No second round is needed.`);
    else if(severe+moderate)console.log(`Fix them together, look at the result yourself, mark them addressed, set round to ${match.round+1} and run npm run match -- ${id}.`);
    else if(left.length)console.log("Minor differences do not need another round.");
    return;
  }

  const fileOf=name=>String(name).replace(/\.jpg$/,"")+".jpg";
  const photoData=async file=>"data:image/jpeg;base64,"+(await readFile(path.join(dir,"refs",file))).toString("base64");
  async function withViewer(work,before){
    const atlas=await serve(source,0,atlasRoutes),viewer=await openPage({width:1400,height:900});
    try{
      await before?.(viewer);
      await viewer.goto(atlas.url+"?map=overview");
      assert(await viewer.waitFor("window.HK_LOADER&&window.THREE",20000),"The atlas page did not load its scripts.");
      await viewer.evaluate(`window.HK_LOADER.load(${JSON.stringify(id)},"viewer")`);
      return await work(viewer);
    }finally{
      // A shader that does not compile draws nothing or black, which looks like a fault of the model.
      for(const message of new Set(viewer.errors))console.log("Page error: "+String(message).slice(0,600));
      await viewer.close();await atlas.close();
    }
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
      assert(base,`No camera yet for ${file}. Run npm run match -- ${id} --solve ${name} first, or start from a viewer view with --view <name>.`);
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
    entry.relevant??=true;
    opts.only=name;
    await save();
  }

  // Contact sheet, newest first, date large.
  const byDate=[...index].sort((a,b)=>dateKey(b.taken).localeCompare(dateKey(a.taken)));
  const start=new Set(likely(index,place.breadth)),guess=p=>start.has(p);
  const relevantOf=p=>match.photos?.[p.file]?.relevant;
  const contact=async page=>{
   const server=await serve(dir,0);
   try{
    await page.goto(server.url+"refs/index.json");
    const items=byDate.map(p=>{
      const r=relevantOf(p);
      return {src:"/refs/"+p.file,date:dateKey(p.taken)||"日期不明",stale:stale(p.taken,match.state),
        label:`${p.file.slice(0,-4)} · ${p.placed?`${p.bearing}° ${p.distance} m`:"無定位"}${stale(p.taken,match.state)?" · 舊":""}${r==null?(guess(p)?" · 可能相關":""):""}`,
        mark:r===true?"✓":r===false?"✗":"?"};
    });
    await writeFile(path.join(out,"contact.jpg"),png(await page.evaluate(contactScript(items))));
   }finally{await server.close();}
  };

  const byFile=new Map(index.map(p=>[p.file,p])),names=text=>String(text).split(",").map(t=>t.trim()).filter(Boolean),solve=new Set(names(opts.solve??"").map(fileOf));
  const marked=index.some(p=>relevantOf(p)===true),wanted=[...names(opts.only??""),...names(opts.solve??"")];
  const picked=wanted.length?photosFor(match,wanted):opts.all||match.round===1?index.filter(marked?p=>relevantOf(p)===true:guess).map(p=>p.file):photosFor(match);
  // A later round shows what changed; the other photographs get a new picture too (a tenth of a second each), so that no
  // verdict of the reviewer can rest on an older model. A camera that would have to be searched for stays as it was.
  const beside=wanted.length||opts.all||match.round===1?[]:photosFor({...match,round:1}).filter(f=>!picked.includes(f)&&(match.photos[f].hint?.at||match.photos[f].solved?.by==="reviewer"));
  const chosen=[...picked,...beside].map(f=>byFile.get(f)).filter(Boolean),guessed=[];
  if(!marked)console.log("No photograph is marked relevant in match.json yet. Using the ones that name this place and the newest taken beside it;\n"+
    "look at shots/"+id+"/match/contact.jpg and mark photos.<file>.relevant true or false, then run again.\n");
  // A wrong plan is the dearest mistake: everything measured on it has to be done again, and a reviewer who compares
  // pictures cannot see it. Ymt-police stood 2.3 to 3.4 m off through two reviews.
  if(match.round===1&&!opts["no-plan"]&&!match.plan){
    const seen=(await readdir(dir)).some(f=>/^aerial.*\.png$/.test(f));
    assert(seen,`Check the plan before a reviewer looks at the walls: npm run aerial -- ${id}, and compare each front with the orthophoto. `+
      `Where there is none to compare with (a bridge deck, an interior), say so: npm run match -- ${id} --no-plan "<reason>".`);
    match.plan="orthophoto";
  }else if(opts["no-plan"])match.plan="not compared: "+opts["no-plan"];
  // The same for heights and storeys: PMQ stood a whole storey too low through six rounds against photographs.
  if(match.round===1&&!opts["no-official"]&&!match.official){
    const problem=officialProblem(id,await newest(path.join(dir,"faces")),await newest(path.join(root,"src","landmarks",id)));
    assert(!problem,problem);
    match.official="compared";
  }else if(opts["no-official"])match.official="not compared: "+opts["no-official"];
  if(match.round>2)console.log(`Round ${match.round}: two rounds is the usual limit. If a severe difference is still there, stop and leave it to the maintainer.\n`);

  const key=await version(place),eye={street:0,near:0,views:0},began=Date.now();
  openRound(match,key,eye);{const {print,size}=await viewerState(place);Object.assign(match.reviews.at(-1),{viewer:print,size});}
  await withViewer(async viewer=>{
    for(const [kind,sheet] of Object.entries(await viewer.evaluate(streetScript(id,place.heading)))){
      eye[kind]=sheet.count;
      await writeFile(path.join(out,`eye-${kind}-r${match.round}.jpg`),png(sheet.data));
    }
    openSigns(match,wording(await viewer.evaluate("window.hkMatch.words")));
    const metres=([lng,lat])=>[(lng-place.coordinates[0])*111320*Math.cos(place.coordinates[1]*Math.PI/180),-(lat-place.coordinates[1])*110574];
    for(const photo of chosen){
      const entry=match.photos[photo.file]??={},hint=entry.hint??{},name=photo.file.slice(0,-4),started=Date.now(),data=await photoData(photo.file);
      const job={eye:hint.eye,fov:hint.fov,pan:hint.pan,tilt:hint.tilt,view:hint.view,exact:hint.at&&{at:hint.at,to:hint.to,fov:hint.fov,roll:hint.roll,night:hint.night},trusted:Boolean(hint.at),caption:`${name} · ${photo.taken||"日期不明"}${stale(photo.taken,match.state)?" · 舊照":""}`};
      if(hint.from||hint.bearing!==undefined){
        const b=hint.bearing*Math.PI/180;
        job.point=toFrame(...(hint.from?metres(hint.from):[Math.sin(b)*hint.distance,-Math.cos(b)*hint.distance]),place.heading);
        job.trusted=true;
      }else if(photo.placed&&photo.camera)job.point=toFrame(...metres(photo.camera),place.heading);
      // Only a camera someone accepted is used again; a search result may point at the wrong roof.
      const known=!solve.has(photo.file)&&entry.solved?.by==="reviewer"&&entry.solved.matched&&entry.solved.params;
      let picture,said;
      if(known||solve.has(photo.file)){
        const r=await viewer.evaluate(solveScript(id,data,{...job,view:undefined,fixed:known||undefined,budget:Number(opts.budget)||1600,caption:[job.caption,"模型 · 同一相機","疊合 · 黃線是模型輪廓"].join("\t")}));
        const [x,z,height,fov,pan,tilt]=r.params,[east,south]=fromFrame(x,z,place.heading);
        const bearing=Math.round((Math.atan2(east,-south)*180/Math.PI+360)%360),distance=Math.round(Math.hypot(east,south)),by=known?entry.solved.by:"auto";
        const matched=by==="reviewer"||(r.score>=matchedScore&&r.fill>=matchedFill);
        entry.solved={params:r.params.map(v=>Math.round(v*100)/100),score:Math.round(r.score*1000)/1000,matched,by,
          compare:`npm run compare -- ${id} shots/${id}/refs/${photo.file} --bearing ${bearing} --distance ${distance} --eye ${height.toFixed(1)} --fov ${Math.round(fov)} --pan ${pan.toFixed(1)} --tilt ${tilt.toFixed(1)} --name ${name}`};
        picture=r.data;said=`${by==="reviewer"?"相機已確認":matched?"自動對位，待確認":"對不準，試 --grid "+name}  score ${r.score.toFixed(3)}`;
        // A camera that did not line up is only kept to start --grid from.
      }else{
        const r=await viewer.evaluate(roughScript(id,data,job));
        entry.solved={...(entry.solved?.params?{params:entry.solved.params}:{}),note:r.note+(r.sure?"":"，角度未核"),...(r.view?{view:r.view}:{}),eye:Math.round(r.eye*10)/10,matched:false};
        picture=r.data;said=r.note;
        if(!r.sure)guessed.push(name);
      }
      Object.assign(entry.solved,{model:key,round:match.round});
      if(beside.includes(photo.file))entry.solved.beside=true;else delete entry.solved.beside;
      await writeFile(path.join(out,`${name}-r${match.round}.jpg`),png(picture));
      console.log(`${photo.file}  ${said}  ${((Date.now()-started)/1000).toFixed(1)} s`);
    }
  },contact);
  // A picture from standing height counts when a camera of the viewer stands there.
  eye.views=Object.values(match.photos).filter(p=>p?.relevant&&p.solved?.view&&p.solved.model===key&&p.solved.eye>=.8&&p.solved.eye<=2.5).length;
  if(!eye.street&&!eye.near&&!eye.views)console.log("No place to stand was found round this model. Register a view near 1.6 m (detailViews and views) and set hint.view on a photograph taken there.");
  await save();
  await writePage(dir,place,match,index,key);
  const pages=await layOut(out,match),desk=await serve(out,0),table=await openPage();
  try{
    await table.goto(desk.url+"contact.jpg");
    for(const page of pages)await writeFile(path.join(out,page.file),png(await table.evaluate(pageScript(page))));
  }finally{await table.close();await desk.close();}
  const guide=file=>readFile(path.join(root,"studio",file),"utf8");
  const briefFile=`brief-r${match.round}.md`;
  await writeFile(path.join(out,briefFile),briefText({place,match,prompt:await guide("prompts/photo-match-reviewer.md"),
    standard:section(await guide("QUALITY.md"),"## 通用標準"),pages:[...(match.round===1?["contact.jpg"]:[]),...pages.map(p=>p.file)],
    faces:match.round===1&&match.official==="compared"?(await readdir(path.join(dir,"faces"))).filter(f=>f.endsWith(".jpg")&&!f.includes("-low")):[]}));
  console.log(`\nshots/${id}/match.html · round ${match.round}, ${chosen.length} photograph(s) and ${eye.street+eye.near} pictures from standing height in ${((Date.now()-began)/1000).toFixed(0)} s. The page keeps the other photographs from their earlier round.
Roughly the same side is enough.${guessed.length?` Nobody has checked the side of ${guessed.join(", ")}: look at each, set hint.view (or hint.at and hint.to, or hint.bearing and hint.distance) so that both show the same part, then --only those.`:""}
Look at the page yourself against your own note first. Then give a reviewer who did not build the model shots/${id}/match/${briefFile} and nothing else.
Its answer: npm run match -- ${id} --answer <file.json>, then npm run match -- ${id} --note.`);
}

// When a folder was last written to, 0 without one.
async function newest(folder){
  const files=await readdir(folder,{recursive:true,withFileTypes:true}).catch(()=>[]);
  return Math.max(0,...await Promise.all(files.filter(f=>f.isFile()).map(async f=>(await stat(path.join(f.parentPath,f.name))).mtimeMs)));
}

async function writePage(dir,place,match,index,key){
  const byFile=new Map(index.map(p=>[p.file,p]));
  const files=new Set(await readdir(path.join(dir,"match")));
  const shown=Object.entries(match.photos).filter(([,e])=>e.solved).map(([f])=>byFile.get(f)).filter(Boolean)
    .sort((a,b)=>(match.photos[b.file].solved.round??0)-(match.photos[a.file].solved.round??0)||dateKey(b.taken).localeCompare(dateKey(a.taken)));
  const sevClass={severe:"s3",moderate:"s2",minor:"s1"};
  const finding=f=>`<tr><td><span class="sev ${sevClass[f.severity]}">${esc(severities[f.severity])}</span></td><td>${esc(f.part)}</td><td>${esc(aspects[f.aspect])}</td><td>${esc(f.real)}</td><td>${esc(f.model)}</td><td>${esc(f.fix)}${f.reason?`<br>保留原因：${esc(f.reason)}`:""}</td><td>${esc(statuses[f.status])}</td><td>${esc(f.photo)}</td></tr>`;
  const table=list=>list.length?`<table><tr><th>嚴重度</th><th>部位</th><th>項目</th><th>實景</th><th>模型</th><th>改法</th><th>狀態</th><th>照片</th></tr>${list.map(finding).join("")}</table>`:"<p>還沒有記錄。</p>";
  const review=match.reviews.find(r=>r.round===match.round);
  const judged=Object.entries(aspects).map(([a,label])=>{const v=review?.verdicts?.[a];return `<tr><td>${esc(label)}</td><td>${esc(verdicts[v?.verdict]??"未看")}${v?.from?`（沿用第 ${v.from} 輪）`:""}</td><td>${esc(v?.why)}</td><td>${(match.findings??[]).filter(f=>f.aspect===a).length}</td></tr>`;});
  const eyes=["street","near"].flatMap(k=>[match.round,match.round-1].map(n=>[`eye-${k}-r${n}.jpg`,n])).filter(([f])=>files.has(f));
  const html=`<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(place.name)} · 實景對照</title>
<style>body{margin:2% auto;width:94%;max-width:1500px;background:#11222a;color:#ebf1ee;font:16px/1.6 system-ui}h2{color:#eac793;margin:30px 0 6px}
img{display:block;width:100%;background:#0b171d}figure{margin:14px 0 26px}figcaption{padding:6px 0;color:#c4d2cd}a{color:#a7dfec}
table{border-collapse:collapse;width:100%;font-size:14px}td,th{border-bottom:1px solid #2a4049;padding:6px;text-align:left;vertical-align:top}
.sev{display:inline-block;padding:0 8px;border-radius:9px;color:#fff;font-weight:700;white-space:nowrap}.s3{background:#c0392b}.s2{background:#b7791f}.s1{background:#5f7470}
.tag{display:inline-block;padding:0 8px;border-radius:9px;font-weight:700}.ok{background:#2f7a4f}.auto{background:#3d5f7a}.no{background:#7a2f2f}.old{background:#6b4b1f}</style>
<h1>${esc(place.name)} · 實景對照（第 ${match.round} 輪）</h1>
<p>模型版本 ${key} · 實景狀態 ${esc(match.state)} · 複核者 ${esc(review?.reviewer)||"未填"}。僅供本機查看，照片屬原作者，勿提交。</p>
<p>照片和模型只是<b>大致同角度</b>（標「角度未核」的可能連拍的部位都不同，先改 <code>hint.view</code>）：比材質、細節、構件、層數、開間和明顯的比例錯誤。標「同一相機」並有黃線的才可以比細微比例。標「舊照」時以較新的照片為準。</p>
<h2>差異</h2>${table(match.findings??[])}
${Object.keys(match.signs??{}).length?`<h2>模型上的文字</h2><p>逐句在照片原尺寸裏找。讀不到、寫法或底色不同的都要列出來。</p><table><tr><th>文字</th><th>照片</th><th>說明</th></tr>${Object.entries(match.signs).map(([t,a])=>`<tr><td>${esc(t)}</td><td>${a.seen===true?esc(a.photo):a.seen===false?"讀不到":"未看"}</td><td>${esc(a.source||a.why)}</td></tr>`).join("")}</table>`:""}
<h2>逐項結論</h2><table><tr><th>標準</th><th>結論</th><th>依據</th><th>差異</th></tr>${judged.join("")}</table>
<h2>行人視角</h2><p>眼高 1.6 米，由程式沿建築外圍取位。拿來判斷「街上看」和「走近看」；朝着空地、山坡或水面的不用理會。</p>
${eyes.map(([f,n])=>`<figure><a href="match/${esc(f)}"><img loading="lazy" src="match/${esc(f)}" alt="${esc(f)}"></a><figcaption>第 ${n} 輪${n<match.round?"（上一輪，用來看有沒有變差）":""}</figcaption></figure>`).join("")||"<p>程式找不到可以站的位置，請用眼高接近 1.6 米的登記視角（hint.view）。</p>"}
<h2>照片與模型</h2>
${shown.map(p=>{
  const e=match.photos[p.file],s=e.solved;
  const rounds=[...files].filter(f=>f.startsWith(p.file.slice(0,-4)+"-r")).sort().reverse();
  return `<figure><img loading="lazy" src="match/${esc(rounds[0]??"")}" alt="${esc(p.file)}">
<figcaption><b>${esc(p.file)}</b> · ${esc(p.taken||"日期不明")} ${stale(p.taken,match.state)?'<span class="tag old">舊照</span>':""}
<span class="tag ${s.matched?"ok":"auto"}">${s.matched?s.by==="reviewer"?"同一相機":"同一相機，待確認":esc(s.note??"大致同角度")}</span>
${s.round===match.round?"":`<span class="tag no">第 ${s.round??"?"} 輪的圖，之後沒有重拍</span>`}
· <a href="${esc(p.page)}">${esc(p.title)}</a> · ${esc(p.author)} · ${esc(p.licence)}
${rounds.length>1?`<br>較早輪次：${rounds.slice(1).map(f=>`<a href="match/${esc(f)}">${esc(f)}</a>`).join(" ")}`:""}
${s.compare?`<br><code>${esc(s.compare)}</code>`:""}</figcaption></figure>`;}).join("")}
<h2>全部照片（新到舊）</h2><img src="match/contact.jpg" alt="contact sheet"></html>`;
  await writeFile(path.join(dir,"match.html"),html);
}

if(process.argv[1]===fileURLToPath(import.meta.url))try{await main(process.argv.slice(2));}
catch(error){console.error(error.message);process.exitCode=1;}
