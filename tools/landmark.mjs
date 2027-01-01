// Working on one landmark: scaffold it, look at it, measure it.
//
//   npm run new -- <id> <中文名> "<English name>" <longitude>,<latitude>
//   npm run inspect -- <id>        checks, measurements and screenshots in shots/<id>/
//   npm run inspect -- --all       measurements and warnings for every landmark, no pictures
//   npm run compare -- <id> <photo> --bearing <deg> --distance <m>   photograph beside the model from the same spot
//   npm run references -- <id>     photographs, facts and articles about the real place, saved under shots/<id>/refs/
//   npm run context -- <id>        what OpenStreetMap maps around it, in the landmark's metres
//   npm run thumb -- <id>          writes src/thumbs/<id>.png
//   npm run outline -- <OSM way>   centre, heading and footprint in metres from OpenStreetMap
//   npm run outline -- "<name>"    search OpenStreetMap for the way
//   npm run outline -- <way> --in <id>   another outline or street in a landmark's frame
//   npm start                      serves src/ at http://127.0.0.1:8765/
//
// inspect and thumb drive the Chrome already installed on the machine. See tools/browser.mjs.
import {politeFetch} from "./polite.mjs";
import assert from "node:assert/strict";
import {mkdir, readFile, writeFile} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {openPage, serve} from "./browser.mjs";
import {atlasRoutes, lintRegistry, loadRegistry, reserved, root, slug, source} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";
import {mapCost, newLandmark, overBudget, readBudget, sceneryOf} from "./budget.mjs";
import {version} from "./quality.mjs";
import {measureAside} from "./measure.mjs";
import {checkNote, legacyNotes} from "./notes.mjs";
import {citedFiles, takenOn} from "./match-core.mjs";

const read=file=>readFile(path.join(root,file),"utf8");
const write=(file,content,options)=>writeFile(path.join(root,file),content,options);
const png=dataUrl=>Buffer.from(dataUrl.slice(dataUrl.indexOf(",")+1),"base64");

// ---- In-page code. These run inside the atlas page, where THREE and the generators live.

// The viewer's own lights and tone mapping, so a sheet matches what visitors see.
const stage=`
  const T=window.THREE;
  function stageFor(canvas,alpha){
    const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha,preserveDrawingBuffer:true});
    renderer.outputColorSpace=T.SRGBColorSpace;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    const scene=new T.Scene(),rig=window.HK_STUDIO_LIGHT.rig(renderer,scene);
    // Shadows as the viewer casts them, for what stands within the span around the target.
    const light=(id,target,span)=>rig.aim(window.HK_LANDMARKS.find(place=>place.id===id),undefined,{target,span,frameWidth:span});
    return {renderer,scene,light};
  }
  function boundsOf(model){
    const box=new T.Box3();
    model.updateMatrixWorld(true);
    model.traverseVisible(part=>{if(part.isMesh&&part.name!=="studio_only_road_extension") box.expandByObject(part);});
    return box;
  }
  function aim(camera,box,theta,phi,aspect,across){
    const size=box.getSize(new T.Vector3()),centre=box.getCenter(new T.Vector3());
    const reach=size.length()+10;
    const level=Math.abs(Math.sin(phi)),tall=size.y*level+Math.hypot(size.x,size.z)*Math.abs(Math.cos(phi));
    const half=Math.max(tall/2,across/2/aspect)*1.1;
    camera.top=half;camera.bottom=-half;camera.right=half*aspect;camera.left=-camera.right;
    camera.near=.1;camera.far=reach*4;
    camera.up.set(0,phi<.01?0:1,phi<.01?-1:0);
    camera.position.copy(centre).add(new T.Vector3().setFromSphericalCoords(reach*2,Math.max(phi,.0001),theta));
    camera.lookAt(centre);
    camera.updateProjectionMatrix();
    return half*2*aspect;
  }`;

const measure=id=>`(()=>{${stage}
  const report={};
  for(const detail of ["map","mapExterior",undefined]){
    const started=performance.now();
    const model=window.buildHongKongLandmark(${JSON.stringify(id)},detail);
    const milliseconds=performance.now()-started;
    let triangles=0,meshes=0;
    const materials=new Set(),geometries=new Set(),textures=new Set();
    model.traverse(part=>{
      if(!part.isMesh) return;
      meshes++;
      const geometry=part.geometry;
      triangles+=(geometry.index?geometry.index.count:geometry.attributes.position.count)/3*(part.isInstancedMesh?part.count:1);
      geometries.add(geometry);
      for(const material of [].concat(part.material)){
        materials.add(material);
        for(const value of Object.values(material)) if(value&&value.isTexture) textures.add(value);
      }
    });
    const box=boundsOf(model);
    report[detail??"viewer"]={facade:Boolean(model.userData.facade),milliseconds:Math.round(milliseconds),triangles:Math.round(triangles),meshes,materials:materials.size,
      geometries:geometries.size,textures:textures.size,min:box.min.toArray(),max:box.max.toArray(),
      groups:model.children.map(child=>child.name||""),views:Object.keys(model.userData.detailViews??{})};
  }
  return report;
})()`;

const sheet=(id,azimuth,heading)=>`(()=>{${stage}
  const model=window.buildHongKongLandmark(${JSON.stringify(id)});
  const box=boundsOf(model),size=box.getSize(new T.Vector3());
  const width=1800,height=1200,columns=3,rows=2,cell={w:width/columns,h:height/rows};
  const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
  const {renderer,scene,light}=stageFor(canvas,false);
  scene.background=new T.Color("#223844");
  scene.add(model);
  light(${JSON.stringify(id)},box.getCenter(new T.Vector3()),Math.max(size.x,size.y,size.z)*1.2);
  renderer.setScissorTest(true);
  const camera=new T.OrthographicCamera();
  const names=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
  const faces=offset=>{const bearing=((${heading}+offset)%360+360)%360;return "faces "+Math.round(bearing)+"° "+names[Math.round(bearing/22.5)%16];};
  const shots=[["+Z side (front) · "+faces(180),0,1.5708,size.x],["+X side · "+faces(90),1.5708,1.5708,size.z],
    ["-Z side (back) · "+faces(0),3.1416,1.5708,size.x],["-X side · "+faces(270),-1.5708,1.5708,size.z],
    ["Three-quarter view",${azimuth},1.05,Math.hypot(size.x,size.z)],["Roof plan · -Z up, +X right",0,0,size.x]];
  const frames=[];
  shots.forEach(([label,theta,phi,across],index)=>{
    const x=index%columns*cell.w,y=(rows-1-Math.floor(index/columns))*cell.h;
    renderer.setViewport(x,y,cell.w,cell.h);renderer.setScissor(x,y,cell.w,cell.h);
    frames.push([label,aim(camera,box,theta,phi,cell.w/cell.h,across)]);
    renderer.render(scene,camera);
  });
  const out=document.createElement("canvas");out.width=width;out.height=height;
  const pen=out.getContext("2d");
  pen.drawImage(canvas,0,0);
  pen.font="600 22px system-ui, sans-serif";pen.textBaseline="top";
  frames.forEach(([label,metres],index)=>{
    const x=index%columns*cell.w,y=Math.floor(index/columns)*cell.h;
    pen.strokeStyle="#0d1a21";pen.lineWidth=2;pen.strokeRect(x,y,cell.w,cell.h);
    pen.fillStyle="#0d1a21cc";pen.fillRect(x,y,cell.w,38);
    pen.fillStyle="#f4f3eb";pen.fillText(label+"  ·  "+metres.toFixed(0)+" m across",x+12,y+8);
  });
  const data=out.toDataURL("image/png");
  renderer.dispose();renderer.forceContextLoss();
  return data;
})()`;

// The outer edge of the ground, from straight above with everything over 1.5 m cut away. A site
// that fades out has half-transparent pixels along its edge; one that was cut off goes from
// nothing to solid within a metre. Returns the share of the edge that is cut off, side by side.
const groundEdge=id=>`(()=>{${stage}
  const model=window.buildHongKongLandmark(${JSON.stringify(id)}),box=boundsOf(model),size=box.getSize(new T.Vector3());
  const px=Math.min(6,1500/Math.max(size.x,size.z)),pad=6,w=Math.ceil(size.x*px)+pad*2,h=Math.ceil(size.z*px)+pad*2;
  const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
  const {renderer,scene}=stageFor(canvas,true);renderer.setClearColor(0,0);renderer.shadowMap.enabled=false;scene.add(model);
  const camera=new T.OrthographicCamera(-w/px/2,w/px/2,h/px/2,-h/px/2,0,size.y+50);
  camera.up.set(0,0,-1);camera.position.set((box.min.x+box.max.x)/2,1.5,(box.min.z+box.max.z)/2);camera.lookAt(camera.position.x,-100,camera.position.z);
  renderer.render(scene,camera);
  const flat=document.createElement("canvas");flat.width=w;flat.height=h;const pen=flat.getContext("2d");pen.drawImage(canvas,0,0);
  const a=pen.getImageData(0,0,w,h).data,seen=new Uint8Array(w*h),stack=[0],step=Math.max(2,Math.round(px)),sides={north:[0,0],east:[0,0],south:[0,0],west:[0,0]};
  const alpha=i=>a[i*4+3];seen[0]=1;
  while(stack.length){
    const i=stack.pop(),x=i%w,y=(i-x)/w;
    for(const [dx,dy,side] of [[1,0,"west"],[-1,0,"east"],[0,1,"north"],[0,-1,"south"]]){
      const u=x+dx,v=y+dy;if(u<0||v<0||u>=w||v>=h)continue;
      const j=v*w+u;
      if(alpha(j)<8){if(!seen[j]){seen[j]=1;stack.push(j);}continue;}
      const m=x+dx*step,n=y+dy*step;if(m<0||n<0||m>=w||n>=h)continue;
      sides[side][0]++;if(alpha(n*w+m)>235)sides[side][1]++;
    }
  }
  renderer.dispose();renderer.forceContextLoss();
  const all=Object.values(sides),total=all.reduce((t,[n])=>t+n,0),hard=all.reduce((t,[,n])=>t+n,0);
  return {metres:total/px,share:total?hard/total:0,sides:Object.fromEntries(Object.entries(sides).map(([k,[n,c]])=>[k,Math.round(c/px)]))};
})()`;

const thumbnail=(id,azimuth,tall)=>`(()=>{${stage}
  const model=window.buildHongKongLandmark(${JSON.stringify(id)});
  const box=boundsOf(model),size=box.getSize(new T.Vector3());
  // Drawn large and reduced: the list shows it at 52 CSS pixels, so 160 covers a 3x screen.
  const canvas=document.createElement("canvas");canvas.width=canvas.height=640;
  const {renderer,scene}=stageFor(canvas,true);
  renderer.setClearColor(0x000000,0);
  scene.add(model);
  const camera=new T.OrthographicCamera();
  aim(camera,box,${azimuth},${tall?1.42:1.10},1,Math.hypot(size.x,size.z)*.86);
  renderer.render(scene,camera);
  const small=document.createElement("canvas");small.width=small.height=160;
  const pen=small.getContext("2d");
  pen.imageSmoothingQuality="high";
  // Two halvings keep thin edges cleaner than one jump from 640 to 160.
  const half=document.createElement("canvas");half.width=half.height=320;
  half.getContext("2d").drawImage(canvas,0,0,320,320);
  pen.drawImage(half,0,0,160,160);
  const data=small.toDataURL("image/png");
  renderer.dispose();renderer.forceContextLoss();
  return data;
})()`;

// ---- Commands

async function withAtlas(work){
  const server=await serve(source,0,atlasRoutes);
  const page=await openPage();
  try{return await work(page,server.url);}
  finally{await page.close();await server.close();}
}
// The shared scripts are ready once loader.js has run. A landmark's own scripts are fetched on
// demand (src/landmarks/<id>/), so each one a tool builds is loaded in full first.
async function openAtlas(page,url,ids=[],tier="close"){
  await page.goto(url);
  assert(await page.waitFor("window.HK_LOADER&&window.THREE",20000),"The atlas page did not load its scripts.");
  if(ids.length) await page.evaluate(`Promise.all(${JSON.stringify(ids)}.map(id=>window.HK_LOADER.load(id,${JSON.stringify(tier)})))`);
}
async function placeFor(id){
  assert(id&&slug.test(id),"Give a landmark id, for example: npm run inspect -- boc");
  const place=(await loadRegistry()).find(entry=>entry.id===id);
  assert(place,`there is no src/landmarks/${id}/landmark.json. To start a new landmark: npm run new -- ${id} <中文名> "<English name>" <lng>,<lat>`);
  return place;
}

async function makeThumb(id){
  const place=await placeFor(id);
  await withAtlas(async(page,url)=>{
    await openAtlas(page,url+"?map=overview",[id]);
    await write(`src/thumbs/${id}.png`,png(await page.evaluate(thumbnail(id,place.azimuth,place.height>120))));
  });
  console.log(`src/thumbs/${id}.png`);
}

// `quick` is for the hours in between: every number and the six-sided sheet, no viewer, no map.
async function inspect(id,quick=false){
  const place=await placeFor(id);
  const reviewed=await version(place);
  const errors=[],warnings=[],notes=[],captured=[];
  const lint=await lintRegistry(id);
  errors.push(...lint.errors);warnings.push(...lint.warnings);
  // The distant model's cost against tools/map-budget.json, measured in Node as npm test does.
  try{
    const ctx=await atlasContext();
    await ctx.HK_LOADER.load(id,"map");
    const cost=await mapCost(ctx,place,sceneryOf(lint.places));
    const budget=await readBudget(),recorded=budget[id];
    notes.push(`budget  distant model ${cost.triangles} triangles, ${cost.drawCalls} draw calls, ${cost.scriptKB} KB of map scripts; `+
      (recorded?`recorded ${recorded.triangles} / ${recorded.drawCalls} / ${recorded.scriptKB}`:`a new landmark may have ${newLandmark.triangles} / ${newLandmark.drawCalls} / ${newLandmark.scriptKB}`));
    errors.push(...overBudget(id,cost,budget));
  }catch(error){errors.push(`${id}: the distant model did not build from src/landmarks/${id}/ alone. ${error.message.split("\n")[0]}`);}
  const note=await checkNote(id);
  if(legacyNotes.has(id)) warnings.push(...note.errors.slice(0,1).map(line=>`${line} (older note; bringing it into the template's form is welcome)`));
  else{errors.push(...note.errors);warnings.push(...note.warnings);}
  if(!place.closeUp) errors.push(`${id}: no "closeUp" in src/landmarks/${id}/landmark.json, so the map never swaps in the finished exterior and the landmark stays flat when approached. Add closeUp:[<widest side in metres>, 30, 78] and build the "mapExterior" detail. See docs/architecture.md.`);
  const folder=path.join("shots",id);
  await mkdir(path.join(root,folder),{recursive:true});
  // The viewer and the map each get a browser, side by side where there is memory for both (together over 5 GB);
  // with 16 GB or less the map waits for the viewer to close: two at once have brought such a machine down.
  const roomForTwo=os.totalmem()>24*2**30;
  const aside=["detail","site"].map(job=>measureAside(job,place));
  // Awaited further down; until then a failure must not count as unhandled.
  for(const job of aside) job.catch(()=>{});
  let stats,measured;
  const front=new Promise(done=>{measured=done;});
  const single=withAtlas(async(page,url)=>{
    await openAtlas(page,url+"?map=overview",[id]);
    try{stats=await page.evaluate(measure(id));}
    catch(error){errors.push(`${id}: the generator threw. ${error.message.split("\n")[0]}`);return;}
    measured();
    // Measured without the street of its area; looked at with it, as in the viewer.
    await page.evaluate(`window.HK_LOADER.load(${JSON.stringify(id)},"viewer")`);
    const edge=await page.evaluate(groundEdge(id));
    notes.push(`edge    ${Math.round(edge.share*100)}% of the ground's outer edge (${Math.round(edge.metres)} m) is cut off rather than faded (−Z ${edge.sides.north} m, +X ${edge.sides.east} m, +Z ${edge.sides.south} m, −X ${edge.sides.west} m)`);
    if(edge.share>.5&&edge.metres>40) warnings.push(`${id}: ${Math.round(edge.share*100)}% of the site ends in a hard edge. Past the far pavement let the ground fade out (PLAYBOOK「地盤邊緣」), or end it at a real edge such as a quay or a wall and say so in the note.`);
    await writeFile(path.join(root,folder,"sheet.png"),png(await page.evaluate(sheet(id,place.azimuth,place.heading))));

    if(quick) return;
    // Cracks one sees the sky through, from standing height all round (tools/gaps.mjs).
    const {gapScript,gapWarnings}=await import("./gaps.mjs"),cracks=await page.evaluate(gapScript(id));
    notes.push(`gaps    ${cracks.found.length} cracks seen from ${cracks.stands} places on the pavement`);warnings.push(...gapWarnings(id,cracks));
    const views=(place.views??[]).map(view=>view[0]);
    async function viewer(name,phone){
      await page.resize(phone?390:1280,phone?844:800,phone?2:1,phone);
      await page.goto(`${url}?building=${id}`);
      if(!await page.waitFor(`document.getElementById("inspector").open&&document.querySelector("#model-stage canvas")&&document.getElementById("model-message").hidden`,40000)){
        errors.push(`${id}: the single-model viewer did not open at ?building=${id}.`);return;
      }
      await page.settled(600);
      await page.screenshot(path.join(root,folder,`${name}.png`));
      if(phone) return;
      for(const view of views){
        assert(/^[a-zA-Z0-9_-]+$/.test(view),"Invalid view key");
        const pressed=await page.evaluate(`(()=>{const button=document.querySelector('[data-model-view="${view}"]');button?.click();return Boolean(button);})()`);
        if(!pressed){errors.push(`${id}: no viewer button appeared for view "${view}".`);continue;}
        await page.sleep(700);
        if(!await page.evaluate(`document.querySelector('[data-model-view="${view}"]')?.getAttribute("aria-pressed")==="true"`)){
          errors.push(`${id}: camera did not switch to ${view}.`);continue;
        }
        captured.push(view);
        await page.screenshot(path.join(root,folder,`view-${view}.png`));
      }
    }
    await viewer("viewer",false);
    await viewer("viewer-phone",true);
    for(const message of new Set(page.errors)) errors.push(`${id}: page error. ${String(message).split("\n")[0]}`);
  }).finally(()=>measured());
  const onMap=quick?null:(roomForTwo?Promise.resolve():single.catch(()=>{})).then(()=>withAtlas(async(page,url)=>{
    // `hash` picks the camera. Returns false when the base map never arrived.
    async function map(name,phone,hash=`#${id}`,alone=false){
      await page.resize(phone?390:1280,phone?844:800,phone?2:1,phone);
      await page.goto("about:blank");
      await page.goto(url+(alone?"?alone="+encodeURIComponent(id):"")+hash);
      if(!await page.waitFor(`document.getElementById("map").dataset.ready==="true"`,45000)){
        errors.push(`${id}: the map page did not get as far as building models.`);
        return false;
      }
      const tiles=await page.waitFor(`document.getElementById("map").dataset.tiles==="true"`,30000);
      if(!tiles) warnings.push(`${id}: the base map did not load (it needs the network), so ${name}.png shows the model without streets.`);
      await page.settled();
      await page.screenshot(path.join(root,folder,`${name}.png`));
      return tiles;
    }
    await map("map",false);
    // Hover until the page names this landmark, then click there: the model must be pickable.
    const wanted=JSON.stringify(place.short||place.name);
    let picked=false;
    for(let y=200;y<=640&&!picked;y+=40) for(let x=420;x<=1180&&!picked;x+=40){
      await page.send("Input.dispatchMouseEvent",{type:"mouseMoved",x,y});
      await page.sleep(45);
      if(await page.evaluate(`(()=>{const chip=document.getElementById("hover-name");return !chip.hidden&&chip.textContent===${wanted};})()`)){
        await page.send("Input.dispatchMouseEvent",{type:"mousePressed",x,y,button:"left",clickCount:1});
        await page.send("Input.dispatchMouseEvent",{type:"mouseReleased",x,y,button:"left",clickCount:1});
        await page.sleep(900);
        picked=await page.evaluate(`document.getElementById("inspector").open&&document.getElementById("model-name").textContent===${JSON.stringify(place.name)}`);
        if(!picked) errors.push(`${id}: the model was found under the pointer, but clicking it did not open its viewer.`);
        else notes.push("click   hovering the model on the map names it, and clicking opens its viewer");
        picked=true;
      }
    }
    if(!picked) warnings.push(`${id}: could not find the model under the pointer on the map. If every group is listed in "scenery", nothing is left to click.`);
    await map("map-phone",true);
    await front;
    if(!stats) return;
    // Close to the ground in front of the building, where the finished exterior has to hold up.
    // The surrounding city blocks are left out of this one shot: in a narrow street they would be all it shows.
    // A broad site is framed as if it were a single frontage, or the shot would not be close at all.
    const frontage=Math.min(place.breadth,60);
    // Aim at the model's own front edge: breadth is its long side, which may not be its depth.
    const facing=(place.heading+180)*Math.PI/180,off=Math.max(4,stats.map.max[2])*.8;
    const near=[place.coordinates[0]+Math.sin(facing)*off/(111320*Math.cos(place.coordinates[1]*Math.PI/180)),place.coordinates[1]+Math.cos(facing)*off/110574];
    await map("map-close",false,`#@${near[0].toFixed(6)},${near[1].toFixed(6)},${Math.min(19.6,Math.log2(72557/(frontage*1.5/800))).toFixed(2)},${Math.round(place.heading)},56`,true);
    // Straight down with north up: does it sit on its plot, and does the front face the right street?
    const [lng,lat]=place.coordinates;
    const zoom=Math.min(19.6,Math.log2(72557/(place.breadth*2.4/800)));
    await map("map-top",false,`#@${lng},${lat},${zoom.toFixed(2)},0,0`);
    for(const message of new Set(page.errors)) errors.push(`${id}: page error. ${String(message).split("\n")[0]}`);
  }));
  // Both are waited for even when one fails, so that no browser is left running.
  for(const part of await Promise.allSettled([single,onMap])) if(part.status==="rejected") throw part.reason;

  if(stats) judge(place,stats,warnings,notes);
  // Where the viewer model's triangles go, measured without the browser (tools/detail.mjs).
  const {detailProblems,readDetailBaseline,table}=await import("./detail.mjs");
  const detail=await aside[0];
  const spent=detailProblems(id,detail,await readDetailBaseline());
  warnings.push(...spent.warnings);errors.push(...spent.problems);
  if(detail.aged.area>200&&detail.aged.share<.3)warnings.push(`${id}: ${Math.round(detail.aged.share*100)}% of the large walls, roofs and floors (${detail.aged.area} m², glass left out) use the shared weathering. If the photographs show runs, stains or dark covered ways, lay HK_PROPS.weather over them (docs/props.md); if the building is new and clean, say so in the note.`);
  // Holes in the ground, parts that touch nothing, walls without ground (tools/site.mjs).
  const {readSiteBaseline,siteProblems,siteWarnings,summary}=await import("./site.mjs");
  const site=await aside[1],found=summary(site);
  notes.push(`site    ${found.holes} holes in the ground, ${found.floating} parts that touch nothing, ${Math.round(found.barefoot*100)}% of the walls without ground beside them`);
  errors.push(...siteProblems(id,site,await readSiteBaseline()));warnings.push(...siteWarnings(id,site));
  if(!quick) await writeFile(path.join(root,folder,"report.json"),JSON.stringify({id,version:reviewed,captured,stats,errors,warnings},null,2)+"\n");

  console.log(`\n${place.name} · ${place.english} (${id})\n`);
  for(const note of notes) console.log("  "+note);
  console.log("\n"+table(detail).split("\n").map(row=>"  "+row).join("\n"));
  console.log(`\n  images  ${folder}/sheet.png (six orthographic views), map-top.png (straight down, north up), map-close.png (the map near the ground, neighbouring blocks hidden: compare it with viewer.png), map.png, map-phone.png, viewer.png, viewer-phone.png${(place.views??[]).length?", view-*.png":""}`);
  console.log("          Open them. Numbers cannot tell you whether it looks like the place.\n");
  for(const warning of warnings) console.log("  warn  "+warning);
  for(const error of errors) console.log("  FAIL  "+error);
  console.log(errors.length?`\n${errors.length} problem(s) to fix.`:warnings.length?`\nNo failures. ${warnings.length} warning(s) to read.`:"\nAll checks passed.");
  if(errors.length) process.exitCode=1;
}

// Turns raw measurements into the lines and warnings a person should read.
function judge(place,stats,warnings,notes){
  const id=place.id,{map,viewer,mapExterior:near}=stats;
  const span=report=>report.max.map((value,axis)=>value-report.min[axis]);
  const [across,tall,deep]=span(viewer);
  const line=(label,report)=>`${label.padEnd(7)} ${String(report.triangles).padStart(9)} triangles  ${String(report.meshes).padStart(5)} meshes  ${String(report.materials).padStart(4)} materials  ${String(report.textures).padStart(3)} textures  built in ${report.milliseconds} ms`;
  notes?.push(line("map",map),line("close",near),line("viewer",viewer),
    `size    ${across.toFixed(1)} m along X, ${deep.toFixed(1)} m along Z, ${tall.toFixed(1)} m tall (viewer model)`,
    `facing  +Z (front) faces ${facing(place.heading+180)}, +X faces ${facing(place.heading+90)}. Check map-top.png: does the front face the right street?`,
    `ground  lowest point y = ${viewer.min[1].toFixed(2)} m, highest y = ${viewer.max[1].toFixed(2)} m`,
    `groups  ${viewer.groups.map(name=>name||"(unnamed)").join(", ")}`,
    `views   in landmark.json: ${(place.views??[]).map(view=>view[0]).join(", ")||"none"}  ·  cameras in detailViews: ${viewer.views.join(", ")||"none"}`);
  if(viewer.groups.some(name=>!name)) warnings.push(`${id}: some top-level groups have no name.`);
  // Close up, the map must show what the viewer shows: the same parts with their finishes.
  if(!map.facade||!near.facade) warnings.push(`${id}: the generator does not use makeHKFinishes, so the map cannot swap in a finished exterior when it comes close. See "三種細節" in docs/architecture.md.`);
  if(near.triangles<viewer.triangles*.6) warnings.push(`${id}: the close-up map model ("mapExterior") has ${near.triangles} triangles against the viewer's ${viewer.triangles}. Close up, the map should carry every part of the viewer that can be seen from outside; leaving out an interior that cannot be seen is fine.`);
  if(viewer.min[1]<-1.5||viewer.min[1]>1) warnings.push(`${id}: the model's lowest point is at y = ${viewer.min[1].toFixed(2)} m. Ground level should be y = 0, unless this landmark has a basement, water or terrain below it.`);
  const top=viewer.max[1];
  if(Math.abs(top-place.height)/place.height>.15) warnings.push(`${id}: the model is ${top.toFixed(1)} m tall but landmark.json says height ${place.height}. Correct whichever is wrong.`);
  const footprint=Math.max(map.max[0]-map.min[0],map.max[2]-map.min[2]);
  if(footprint/place.breadth>1.8||footprint/place.breadth<.55) warnings.push(`${id}: the map model spans ${footprint.toFixed(0)} m but landmark.json says breadth ${place.breadth}. breadth frames the viewer, so keep it close to the widest side.`);
  if(map.triangles>viewer.triangles*1.02) warnings.push(`${id}: the map model is heavier than the viewer model.`);
  for(const [view] of place.views??[]) if(view!=="orbit"&&!viewer.views.includes(view)&&!place.viewAngles?.[view])
    warnings.push(`${id}: view "${view}" is listed in landmark.json but has no camera (the generator's detailViews, or viewAngles in landmark.json), so it shows the default framing.`);
}

// Measures every landmark without taking pictures: a health check for the whole atlas.
async function audit(){
  const {errors,warnings,places}=await lintRegistry();
  const rows=[];
  await withAtlas(async(page,url)=>{
    for(const place of places){
      // A fresh page per landmark keeps one heavy model from starving the next.
      await openAtlas(page,url+"?map=overview",[place.id]);
      try{
        const stats=await page.evaluate(measure(place.id));
        judge(place,stats,warnings);
        rows.push({id:place.id,...stats});
      }catch(error){errors.push(`${place.id}: the generator threw. ${error.message.split("\n")[0]}`);}
    }
  });
  await mkdir(path.join(root,"shots"),{recursive:true});
  await writeFile(path.join(root,"shots","audit.json"),JSON.stringify({rows,errors,warnings},null,2)+"\n");
  console.log("id".padEnd(12)+"map tris".padStart(10)+"viewer tris".padStart(13)+"map meshes".padStart(12)+"height".padStart(9)+"lowest y".padStart(10));
  for(const {id,map,viewer} of rows)
    console.log(id.padEnd(12)+String(map.triangles).padStart(10)+String(viewer.triangles).padStart(13)+String(map.meshes).padStart(12)+viewer.max[1].toFixed(1).padStart(9)+viewer.min[1].toFixed(2).padStart(10));
  const sum=key=>rows.reduce((total,row)=>total+row[key].triangles,0);
  console.log(`\n${rows.length} landmarks. Map models total ${sum("map")} triangles, viewer models ${sum("viewer")}. Details in shots/audit.json.\n`);
  for(const warning of warnings) console.log("  warn  "+warning);
  for(const error of errors) console.log("  FAIL  "+error);
  if(errors.length) process.exitCode=1;
}

// ---- OpenStreetMap outlines

const osm={headers:{"user-agent":"build-hong-kong-tools"}};
const compass=bearing=>["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"][Math.round((((bearing%360)+360)%360)/22.5)%16];
const facing=bearing=>`${Math.round(((bearing%360)+360)%360)}° ${compass(bearing)}`;
const round=value=>Math.round(value*100)/100;

async function readWay(id){
  let way;
  try{
    const reply=await fetch(`https://api.openstreetmap.org/api/0.6/way/${id}/full.json`,osm);
    assert(reply.ok,reply.status===404||reply.status===410?"there is no such way":`the server replied ${reply.status}`);
    const {elements}=await reply.json();
    const nodes=new Map(elements.filter(element=>element.type==="node").map(node=>[node.id,node]));
    const found=elements.find(element=>element.type==="way");
    way={id,tags:found.tags??{},geometry:found.nodes.map(node=>nodes.get(node))};
  }catch(error){throw new Error(`Could not read way ${id} from openstreetmap.org: ${error.message}. This command needs the network.`);}
  assert(way.geometry.length>=3,`Way ${id} has too few points.`);
  return way;
}

// The centre of a way, a heading that squares the model's +X to its longest wall, and
// its points in metres. Given `frame`, the points are expressed in that landmark's frame
// instead, which is how a neighbour or a street is placed beside an existing model.
function measureWay(way,frame){
  const first=way.geometry[0],last=way.geometry.at(-1);
  const closed=first.lat===last.lat&&first.lon===last.lon;
  const ring=closed?way.geometry.slice(0,-1):way.geometry;
  const lat0=frame?frame.lat:ring.reduce((sum,point)=>sum+point.lat,0)/ring.length;
  const lon0=frame?frame.lng:ring.reduce((sum,point)=>sum+point.lon,0)/ring.length;
  const east=111320*Math.cos(lat0*Math.PI/180),south=-110574;
  let points=ring.map(point=>[(point.lon-lon0)*east,(point.lat-lat0)*south]);
  let area=0,cx=0,cz=0,longest=0,bearing=0;
  points.forEach(([x,z],index)=>{
    if(!closed&&index===points.length-1) return;
    const [nx,nz]=points[(index+1)%points.length],cross=x*nz-nx*z,length=Math.hypot(nx-x,nz-z);
    area+=cross;cx+=(x+nx)*cross;cz+=(z+nz)*cross;
    if(length>longest){longest=length;bearing=Math.atan2(nx-x,-(nz-z))*180/Math.PI;}
  });
  let heading;
  if(frame){cx=cz=0;heading=frame.heading;}
  else{
    if(closed&&area){cx/=3*area;cz/=3*area;}else cx=cz=0;
    points=points.map(([x,z])=>[x-cx,z-cz]);
    // With heading 0 the model's +X points east (bearing 90).
    heading=((bearing-90)%180+180)%180;
    if(heading>90) heading-=180;
  }
  const turn=heading*Math.PI/180;
  const local=points.map(([e,s])=>[e*Math.cos(turn)+s*Math.sin(turn),-e*Math.sin(turn)+s*Math.cos(turn)]);
  const xs=local.map(point=>point[0]),zs=local.map(point=>point[1]);
  return {closed,heading:round(heading),longest,area:Math.abs(area/2),local:local.map(point=>point.map(round)),
    lng:Number((lon0+cx/east).toFixed(7)),lat:Number((lat0+cz/south).toFixed(7)),
    alongX:Math.max(...xs)-Math.min(...xs),alongZ:Math.max(...zs)-Math.min(...zs),
    centreX:(Math.max(...xs)+Math.min(...xs))/2,centreZ:(Math.max(...zs)+Math.min(...zs))/2};
}

async function searchPlaces(query){
  let found;
  try{
    const reply=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=8&viewbox=113.8,22.58,114.45,22.14&bounded=1&q=${encodeURIComponent(query)}`,osm);
    assert(reply.ok,`the server replied ${reply.status}`);
    found=await reply.json();
  }catch(error){throw new Error(`Could not search openstreetmap.org: ${error.message}. This command needs the network.`);}
  const ways=found.filter(place=>place.osm_type==="way");
  if(!ways.length){console.log(`No outline in Hong Kong matches "${query}". Try the Chinese name, the street address, or find the building on openstreetmap.org and use its way number.`);return;}
  console.log(`Outlines matching "${query}":\n`);
  for(const place of ways) console.log(`  way ${String(place.osm_id).padEnd(12)} ${place.category}=${place.type}  ${place.display_name}`);
  console.log(`\nThen: npm run outline -- <way number>`);
}

async function outline(args){
  const usage=`Usage:
  npm run outline -- <way number or openstreetmap.org URL>     centre, heading and outline of one building
  npm run outline -- "<name or address>"                       search for the way number
  npm run outline -- <way> --in <landmark id>                  a neighbour, courtyard or street, in that landmark's frame`;
  const inside=args.indexOf("--in");
  const host=inside>=0?args[inside+1]:null;
  const target=args.filter((_,index)=>inside<0||(index!==inside&&index!==inside+1)).join(" ").trim();
  assert(target&&(inside<0||host),usage);
  const id=target.match(/^(?:.*\/way\/|way\s*)?(\d+)\s*$/)?.[1];
  if(!id) return searchPlaces(target);
  const way=await readWay(id),{tags}=way;
  let frame;
  if(host){
    const place=await placeFor(host);
    frame={lng:place.coordinates[0],lat:place.coordinates[1],heading:place.heading};
  }
  const m=measureWay(way,frame);
  const title=`OpenStreetMap way ${id}${tags.name?` · ${tags.name}`:""}${tags["name:en"]?` · ${tags["name:en"]}`:""}`;
  const listed=["building","highway","height","building:levels","roof:shape","start_date","addr:housenumber","addr:street"].filter(key=>tags[key]).map(key=>`${key}=${tags[key]}`).join("  ");
  const points=`${JSON.stringify(m.local)}`;
  if(frame){
    console.log(`${title}
  tags         ${listed||"none"}

In the frame of ${host} (origin at its registered centre, its heading ${frame.heading} applied):
  spans ${m.alongX.toFixed(1)} m along X and ${m.alongZ.toFixed(1)} m along Z, centred at x = ${m.centreX.toFixed(1)}, z = ${m.centreZ.toFixed(1)}
  ${m.closed?"outline":"line"}, [x, z] in metres:
  ${points}

+Z is the front of a model, so a positive z here is in front of ${host} and a negative z is behind it.
The data is © OpenStreetMap contributors (ODbL). Add the way's URL to the landmark's sources.`);
    return;
  }
  assert(m.closed,`Way ${id} is a line, not a building outline. To place it beside a landmark: npm run outline -- ${id} --in <landmark id>`);
  console.log(`${title}
  tags         ${listed||"none of height, building:levels, roof:shape, start_date"}

For src/landmarks/<id>/landmark.json:
  "coordinates": [${m.lng},${m.lat}], "heading": ${m.heading},
  "breadth": ${Math.ceil(Math.max(m.alongX,m.alongZ))},

With heading ${m.heading} the model's +X runs along the longest wall (${m.longest.toFixed(1)} m), and its sides face:
  +Z (the front, by convention)  ${facing(m.heading+180)}        -Z (the back)  ${facing(m.heading)}
  +X                             ${facing(m.heading+90)}        -X             ${facing(m.heading+270)}
The longest wall is a guess at the street side. A shophouse is deep and narrow: when the street is on +X or -X, turn the heading by 90°, swap breadth and depth, and give X its short side.
If the real entrance faces the other way, use heading ${round(m.heading>0?m.heading-180:m.heading+180)} instead, and turn the outline below by 180° (negate every x and z).
The footprint is ${m.alongX.toFixed(1)} m along X and ${m.alongZ.toFixed(1)} m along Z, ${m.area.toFixed(0)} m² in plan.
breadth above covers this one outline; widen it if the landmark includes more buildings.

Outline in the model's own metres, [x, z], origin at the centre:
  const outline=${points};

To start the landmark from this outline:   npm run new -- <id> <中文名> "<English name>" way/${id}
For a neighbour or street in the same frame: npm run outline -- <other way> --in <id>
The outline is © OpenStreetMap contributors (ODbL). Add the way's URL to the landmark's sources.
An OSM height tag is a starting point, not a survey. Say so in the notes.`);
}

// ---- Checking against the real place

// Splits "--name value" pairs from positional arguments.
function options(args){
  const out={_:[]};
  for(let index=0;index<args.length;index++){
    if(args[index].startsWith("--")) out[args[index].slice(2)]=args[++index];
    else out._.push(args[index]);
  }
  return out;
}
// East and south offsets in metres to the landmark's own x and z.
const intoFrame=(east,south,heading)=>{
  const turn=heading*Math.PI/180;
  return [east*Math.cos(turn)+south*Math.sin(turn),-east*Math.sin(turn)+south*Math.cos(turn)];
};

const sideBySide=(id,photo,shot)=>`(async()=>{${stage}
  const picture=new Image();picture.src=${JSON.stringify(photo)};
  await picture.decode();
  const height=900,width=Math.round(picture.naturalWidth/picture.naturalHeight*height);
  const model=window.buildHongKongLandmark(${JSON.stringify(id)});
  const box=boundsOf(model),centre=box.getCenter(new T.Vector3());
  const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
  const {renderer,scene,light}=stageFor(canvas,false);
  scene.background=new T.Color("#9fb6c4");
  scene.add(model);
  light(${JSON.stringify(id)},centre,box.getSize(new T.Vector3()).length());
  const camera=new T.PerspectiveCamera(2*Math.atan(Math.tan(${shot.fov}*Math.PI/360)/(width/height))*180/Math.PI,width/height,.3,6000);
  camera.position.set(${shot.x},${shot.eye},${shot.z});
  camera.lookAt(centre.x,${shot.aim??"centre.y"},centre.z);
  camera.rotateY(${-shot.pan}*Math.PI/180);camera.rotateX(${shot.tilt}*Math.PI/180);
  renderer.render(scene,camera);
  const out=document.createElement("canvas");out.width=width*3;out.height=height;
  const pen=out.getContext("2d");
  pen.drawImage(picture,0,0,width,height);
  pen.drawImage(canvas,width,0);
  pen.drawImage(picture,width*2,0,width,height);
  pen.globalAlpha=.5;pen.drawImage(canvas,width*2,0);pen.globalAlpha=1;
  pen.font="600 22px system-ui, sans-serif";pen.textBaseline="top";
  ["Photograph","Model, same position","Both, half and half"].forEach((label,index)=>{
    pen.fillStyle="#0d1a21cc";pen.fillRect(index*width,0,width,38);
    pen.fillStyle="#f4f3eb";pen.fillText(label,index*width+12,8);
  });
  const data=out.toDataURL("image/jpeg",.9);
  renderer.dispose();renderer.forceContextLoss();
  return data;
})()`;

// Puts a photograph beside the model seen from where the photographer stood.
async function compare(args){
  const usage=`Usage: npm run compare -- <id> <photo file or URL> --bearing <deg> --distance <m> [options]
  --bearing    compass direction from the building to the camera: 180 means the camera stood due south of it
  --distance   metres from the landmark's centre to the camera
  --from       instead of the two above: the camera's own <longitude>,<latitude>
  --eye        camera height above the ground in metres (default 1.6; a rooftop or drone shot is higher)
  --fov        horizontal field of view in degrees (default 65, a phone's main camera; 30 is a telephoto, 100 an ultra-wide)
  --aim        height in metres on the model that the camera points at (default: its middle)
  --pan, --tilt  degrees to turn the camera right or up after aiming, when the building is off-centre in the photo
  --name       label for the output file
Adjust the numbers and run again until the outline of the model sits on the outline in the photo.`;
  const opts=options(args),[id,source]=opts._;
  assert(id&&source&&(opts.from||(opts.bearing!==undefined&&opts.distance!==undefined)),usage);
  const place=await placeFor(id);
  const reviewed=await version(place);
  let east,south;
  if(opts.from){
    const [lng,lat]=opts.from.split(",").map(Number);
    assert(Number.isFinite(lng)&&Number.isFinite(lat),usage);
    east=(lng-place.coordinates[0])*111320*Math.cos(place.coordinates[1]*Math.PI/180);
    south=-(lat-place.coordinates[1])*110574;
  }else{
    const bearing=Number(opts.bearing)*Math.PI/180,distance=Number(opts.distance);
    assert(Number.isFinite(bearing)&&distance>0,usage);
    east=Math.sin(bearing)*distance;south=-Math.cos(bearing)*distance;
  }
  const [x,z]=intoFrame(east,south,place.heading);
  const number=(value,fallback)=>value===undefined?fallback:Number(value);
  const shot={x,z,eye:number(opts.eye,1.6),fov:number(opts.fov,65),aim:opts.aim===undefined?null:Number(opts.aim),pan:number(opts.pan,0),tilt:number(opts.tilt,0)};
  assert(Object.values(shot).every(value=>value===null||Number.isFinite(value)),usage);
  let bytes,type;
  if(/^https?:\/\//.test(source)){
    const reply=await fetch(source,{headers:{"user-agent":"build-hong-kong-tools"}}).catch(error=>{throw new Error(`Could not download the photograph: ${error.message}`);});
    assert(reply.ok,`Could not download the photograph: the server replied ${reply.status}. Save it locally and pass the file path instead.`);
    bytes=Buffer.from(await reply.arrayBuffer());type=reply.headers.get("content-type")?.split(";")[0];
  }else{
    bytes=await readFile(path.resolve(source)).catch(()=>{throw new Error(`No photograph at ${source}.`);});
  }
  type=/^image\//.test(type??"")?type:({".png":"image/png",".webp":"image/webp",".gif":"image/gif"}[path.extname(source.split("?")[0]).toLowerCase()]??"image/jpeg");
  const folder=path.join("shots",id);
  await mkdir(path.join(root,folder),{recursive:true});
  const file=path.join(folder,`compare-${(opts.name??`${Math.round(Math.hypot(east,south))}m-${Math.round((Math.atan2(east,-south)*180/Math.PI+360)%360)}deg`).replace(/[^a-z0-9-]+/gi,"-")}.jpg`);
  await withAtlas(async(page,url)=>{
    await openAtlas(page,url+"?map=overview",[id],"viewer");
    await writeFile(path.join(root,file),png(await page.evaluate(sideBySide(id,`data:${type};base64,${bytes.toString("base64")}`,shot))));
  });
  // Keep only camera settings and a model version beside the local comparison.
  await write(file+".json",JSON.stringify({id,version:reviewed,shot})+"\n");
  const stood=Math.hypot(east,south),bearing=(Math.atan2(east,-south)*180/Math.PI+360)%360;
  console.log(`${file}
  camera  ${stood.toFixed(0)} m from the centre at bearing ${facing(bearing)}, ${shot.eye} m above ground, ${shot.fov}° wide${shot.pan||shot.tilt?`, pan ${shot.pan}°, tilt ${shot.tilt}°`:""}

Open it. Left is the photograph, middle the model from the same spot, right the two blended.
First make the outlines agree by changing the camera numbers, not the model. Once they do, every
remaining difference is the model's: count storeys and bays, compare roof line, openings, setbacks.
Write what you found in studio/landmarks/${id}.md with the photograph's link and this command.
The image contains someone else's photograph: keep it out of commits and pull requests unless it is yours.`);
}

// Gathers what can be looked up about the real place before any modelling: geotagged and
// named photographs from Wikimedia Commons, those the landmark's own notes and sources cite, and
// facts and text from Wikidata and Wikipedia.
// Everything is saved under shots/<id>/refs/, which is not committed.
// A photograph found elsewhere joins refs/ under the next free number, which it keeps when the search is run again.
const nextNumber=list=>{const used=new Set(list.map(p=>parseInt(p.file,10)));let n=1;return()=>{while(used.has(n))n++;used.add(n);return String(n).padStart(2,"0")+".jpg";};};
async function addPhotograph(id,{add,page,date}){
  assert(/^https?:\/\//.test(page??"")&&/^\d{4}(-\d\d){0,2}$/.test(date??""),"Give --page <web address> and --date YYYY, YYYY-MM or YYYY-MM-DD: without a page and a date it proves nothing.");
  const data=await readFile(path.resolve(add));assert(data[0]===0xff&&data[1]===0xd8,`${add} is not a JPEG picture.`);
  const dir=path.join(root,"shots",id,"refs"),file=path.join(dir,"index.json"),index=JSON.parse(await readFile(file,"utf8").catch(()=>`{"id":"${id}","photographs":[]}`));
  const old=index.photographs.find(p=>p.page===page),entry=old??{file:nextNumber(index.photographs)(),title:path.basename(add),page,named:true,found:"added"};
  entry.taken=date;if(!old)index.photographs.push(entry);
  await mkdir(dir,{recursive:true});await writeFile(path.join(dir,entry.file),data);await writeFile(file,JSON.stringify(index,null,2)+"\n");
  console.log(`shots/${id}/refs/${entry.file}  ${date}  ${page}`);
}

async function references(args){
  const opts=options(args),[id]=opts._;
  assert(id,`Usage: npm run references -- <id> [--radius <metres, default 300>] [--limit <photographs, default 42>]
       npm run references -- <id> --add <picture on this machine> --page <its web page> --date <YYYY[-MM[-DD]]>   a photograph you found yourself`);
  if(opts.add)return addPhotograph(id,opts);
  const place=await placeFor(id),radius=Math.min(1500,Number(opts.radius)||300),limit=Math.min(80,Number(opts.limit)||42);
  const [lng,lat]=place.coordinates,east=111320*Math.cos(lat*Math.PI/180);
  const get=politeFetch();
  const api=async(host,query)=>{
    const reply=await get(`https://${host}/w/api.php?format=json&${new URLSearchParams(query)}`,osm);
    assert(reply.ok,`${host} replied ${reply.status}`);
    return reply.json();
  };
  const plain=html=>String(html??"").replace(/<[^>]+>/g," ").replace(/&[a-z]+;/g," ").replace(/\s+/g," ").trim();
  const words=[place.name,place.short,...place.english.split(/[·,()]/)].map(word=>word?.trim()).filter(word=>word&&word.length>2);
  const named=text=>words.some(word=>text.toLowerCase().includes(word.toLowerCase()));
  const info={prop:"coordinates|imageinfo",colimit:"max",coprop:"type|name",coprimary:"all",iiprop:"url|extmetadata|size|mime",iiurlwidth:"1280",
    iiextmetadatafilter:"LicenseShortName|Artist|DateTimeOriginal|ImageDescription"};
  const photos=new Map(),cited=new Set();
  const take=(pages,found)=>{
    for(const page of Object.values(pages??{})){
      const image=page.imageinfo?.[0];
      if(!image?.thumburl||!/^image\/(jpeg|png|webp)$/.test(image.mime)||photos.has(page.title)) continue;
      const meta=image.extmetadata??{},camera=(page.coordinates??[]).find(point=>point.type==="camera")??(page.coordinates??[])[0];
      const about=`${page.title} ${plain(meta.ImageDescription?.value)}`;
      const photo={title:page.title.replace(/^File:/,""),page:image.descriptionurl,image:image.thumburl,licence:plain(meta.LicenseShortName?.value)||"see page",
        author:plain(meta.Artist?.value).slice(0,80)||"see page",taken:takenOn(plain(meta.DateTimeOriginal?.value)),named:named(about),found};
      if(camera){
        const de=(camera.lon-lng)*east,ds=-(camera.lat-lat)*110574;
        photo.camera=[Number(camera.lon.toFixed(6)),Number(camera.lat.toFixed(6))];
        photo.distance=Math.round(Math.hypot(de,ds));
        photo.bearing=Math.round((Math.atan2(de,-ds)*180/Math.PI+360)%360);
      }
      photos.set(page.title,photo);
    }
  };
  let facts=null,articles=[];
  const records=await Promise.all([`src/landmarks/${id}/landmark.json`,`src/landmarks/${id}/sources.json`,`studio/landmarks/${id}.md`].map(file=>read(file).catch(()=>"")));
  try{
    // Whoever wrote the notes already found these. A search ranks by title and may miss them.
    const files=citedFiles(records.join("\n"));
    for(let i=0;i<files.length;i+=40)
      take((await api("commons.wikimedia.org",{action:"query",titles:files.slice(i,i+40).map(file=>`File:${file}`).join("|"),...info})).query?.pages,"cited");
    for(const title of photos.keys()) cited.add(title);
    take((await api("commons.wikimedia.org",{action:"query",generator:"geosearch",ggscoord:`${lat}|${lng}`,ggsradius:String(radius),ggsnamespace:"6",ggslimit:"300",...info})).query?.pages,"near");
    for(const phrase of new Set([place.english.split(/[·,(]/)[0].trim(),place.name]))
      take((await api("commons.wikimedia.org",{action:"query",generator:"search",gsrsearch:`"${phrase}" Hong Kong`,gsrnamespace:"6",gsrlimit:"40",...info})).query?.pages,"name");
    // The Wikidata item is the nearest one whose label matches the landmark's name.
    const nearby=(await api("www.wikidata.org",{action:"query",list:"geosearch",gscoord:`${lat}|${lng}`,gsradius:"400",gslimit:"50"})).query?.geosearch??[];
    if(nearby.length){
      const entities=(await api("www.wikidata.org",{action:"wbgetentities",ids:nearby.map(item=>item.title).slice(0,50).join("|"),props:"labels|claims|sitelinks",languages:"en|zh|zh-hant|zh-hk"})).entities??{};
      const match=nearby.map(item=>entities[item.title]).find(entity=>entity&&Object.values(entity.labels??{}).some(label=>named(label.value)));
      if(match){
        const claim=key=>match.claims?.[key]?.[0]?.mainsnak?.datavalue?.value;
        const amount=key=>claim(key)?.amount?Number(claim(key).amount):undefined;
        const item=async key=>{
          const target=claim(key)?.id;
          if(!target) return undefined;
          const labels=(await api("www.wikidata.org",{action:"wbgetentities",ids:target,props:"labels",languages:"en|zh"})).entities?.[target]?.labels;
          return labels?.en?.value??labels?.zh?.value;
        };
        facts={wikidata:`https://www.wikidata.org/wiki/${match.id}`,height:amount("P2048"),floorsAboveGround:amount("P1101"),floorsBelowGround:amount("P1139"),
          opened:claim("P1619")?.time?.slice(1,11)??claim("P571")?.time?.slice(1,11),architect:await item("P84"),style:await item("P149"),heritage:await item("P1435"),
          commonsCategory:claim("P373"),website:claim("P856")};
        for(const [site,host] of [["zhwiki","zh.wikipedia.org"],["enwiki","en.wikipedia.org"]]){
          const title=match.sitelinks?.[site]?.title;
          if(!title) continue;
          const text=(await api(host,{action:"query",prop:"extracts",explaintext:"1",exlimit:"1",titles:title,redirects:"1"})).query?.pages;
          const extract=Object.values(text??{})[0]?.extract;
          if(extract) articles.push({url:`https://${host}/wiki/${encodeURIComponent(title.replaceAll(" ","_"))}`,title,text:extract});
        }
        if(facts.commonsCategory)
          take((await api("commons.wikimedia.org",{action:"query",generator:"categorymembers",gcmtitle:`Category:${facts.commonsCategory}`,gcmtype:"file",gcmlimit:"80",...info})).query?.pages,"category");
      }
    }
  }catch(error){throw new Error(`Could not reach Wikimedia: ${error.message}. This command needs the network.`);}

  // Prefer photographs that are about this place, then spread them around the compass.
  // Titles on Commons are descriptive. Favour views of the building; push down what happens inside it.
  const outside=/exterior|facade|façade|elevation|building|view|street|roof|entrance|corner|tower|aerial|skyline|外觀|外貌|立面|全景|正門|入口|大樓|建築/i;
  const inside=/interior|inside|shop|store|restaurant|dining|food|menu|dish|meal|bus\b|tram|citybus|\b(CTB|KMB|NWFB|LWB|MTR)\b|ATENU|\bto\b|taxi|minibus|toilet|exhibit|display|poster|banner|sign\b|board\b|plaque|capsule|floor tile|lift|escalator|chandelier|new year|christmas|室內|內景|店|餐|菜|食|巴士|電車|的士|展|海報|牌匾/i;
  const worth=photo=>(photo.found==="category"?3:0)+(photo.named?3:0)+(photo.distance>=12&&photo.distance<=400?1:0)+(outside.test(photo.title)?3:0)-(inside.test(photo.title)?4:0);
  // Keep what was taken here and is about the place, best first, without letting one
  // direction crowd out the others.
  const far=Math.max(radius,450);
  const ranked=[...photos.values()]
    .filter(photo=>(photo.distance===undefined||photo.distance<=far)&&(photo.named||photo.found==="category"||photo.distance!==undefined)&&worth(photo)>=1)
    .sort((a,b)=>worth(b)-worth(a));
  const chosen=[],perSector=new Map(),cap=Math.ceil(limit/3);
  for(const photo of ranked){
    const sector=photo.distance>=12?Math.round(photo.bearing/45)%8:"unplaced";
    if((perSector.get(sector)??0)>=(sector==="unplaced"?Math.ceil(limit/5):cap)) continue;
    perSector.set(sector,(perSector.get(sector)??0)+1);
    chosen.push(photo);
    if(chosen.length>=limit) break;
  }
  // Cited photographs come on top of the limit, wherever they were taken from.
  for(const title of cited) if(!chosen.includes(photos.get(title))) chosen.push(photos.get(title));

  const folder=path.join("shots",id,"refs");
  await mkdir(path.join(root,folder),{recursive:true});
  // A photograph keeps its number from one run to the next: cameras and notes point to it.
  const before=JSON.parse(await readFile(path.join(root,folder,"index.json"),"utf8").catch(()=>'{"photographs":[]}')).photographs??[];
  const own=before.filter(p=>!chosen.some(q=>q.page===p.page)),free=nextNumber(before);
  let saved=0;
  for(const photo of chosen){
    photo.file=before.find(p=>p.page===photo.page)?.file??free();
    try{
      const reply=await get(photo.image,osm);
      assert(reply.ok);
      await writeFile(path.join(root,folder,photo.file),Buffer.from(await reply.arrayBuffer()));
      saved++;
    }catch{photo.file=null;}
  }
  if(saved<chosen.length) console.log(`${chosen.length-saved} of ${chosen.length} photographs could not be downloaded.${get.closed().map(([host,left])=>` ${host} asks to wait ${Math.ceil(left/60)} min; run this again after that.`).join("")}`);
  const kept=chosen.filter(photo=>photo.file);
  for(const photo of kept){
    // A camera recorded on top of the building is the uploader's shorthand, not where they stood.
    photo.placed=photo.distance>=12;
    photo.compare=`npm run compare -- ${id} ${folder}/${photo.file} ${photo.placed?`--from ${photo.camera.join(",")}`:"--bearing <deg> --distance <m>"} --name ${photo.file.slice(0,2)}`;
  }
  await writeFile(path.join(root,folder,"index.json"),JSON.stringify({id,facts,articles:articles.map(({url,title})=>({url,title})),photographs:[...kept,...own]},null,2)+"\n");
  for(const article of articles) await writeFile(path.join(root,folder,`${new URL(article.url).host.split(".")[0]}-wikipedia.txt`),`${article.title}\n${article.url}\nText: CC BY-SA, Wikipedia contributors.\n\n${article.text}\n`);

  // One sheet of every photograph, so they can be surveyed in a single look.
  if(kept.length){
    const server=await serve(path.join(root,folder)),page=await openPage();
    try{
      await page.goto(server.url+"index.json");
      const sheetData=await page.evaluate(`(async()=>{
        const items=${JSON.stringify(kept.map(photo=>({file:photo.file,label:`${photo.file.slice(0,2)}  ${photo.placed?`from ${photo.bearing}° · ${photo.distance} m`:"position unknown"}${photo.taken?`  ${photo.taken.slice(0,4)}`:""}`})))};
        const columns=6,cell=320,rows=Math.ceil(items.length/columns);
        const canvas=document.createElement("canvas");canvas.width=columns*cell;canvas.height=rows*cell;
        const pen=canvas.getContext("2d");pen.fillStyle="#16242c";pen.fillRect(0,0,canvas.width,canvas.height);
        pen.font="600 17px system-ui, sans-serif";pen.textBaseline="top";
        for(const [index,item] of items.entries()){
          const picture=new Image();picture.src=item.file;
          try{await picture.decode();}catch{continue;}
          const x=index%columns*cell,y=Math.floor(index/columns)*cell;
          const scale=Math.min((cell-8)/picture.naturalWidth,(cell-34)/picture.naturalHeight);
          const w=picture.naturalWidth*scale,h=picture.naturalHeight*scale;
          pen.drawImage(picture,x+(cell-w)/2,y+30+(cell-34-h)/2,w,h);
          pen.fillStyle="#f4f3eb";pen.fillText(item.label,x+8,y+7);
        }
        return canvas.toDataURL("image/jpeg",.86);
      })()`);
      await writeFile(path.join(root,folder,"sheet.jpg"),png(sheetData));
    }finally{await page.close();await server.close();}
  }

  const placed=kept.filter(photo=>photo.placed);
  const covered=new Set(placed.map(photo=>Math.round(photo.bearing/45)%8));
  const names=["N","NE","E","SE","S","SW","W","NW"];
  console.log(`${place.name} · ${place.english}\n`);
  if(facts){
    const shown=Object.entries(facts).filter(([,value])=>value!==undefined).map(([key,value])=>`  ${key.padEnd(18)} ${value}`).join("\n");
    console.log(`Recorded facts (Wikidata; check each against a primary source before relying on it)\n${shown}\n`);
  }else console.log("No Wikidata item near this point matches the landmark's name.\n");
  for(const article of articles) console.log(`Article  ${article.url}  (${article.text.length} characters, saved as text)`);
  console.log(`\nPhotographs  ${saved} saved to ${folder}/ from ${photos.size} found on Wikimedia Commons
  cited in the notes or sources: ${kept.filter(photo=>photo.found==="cited").length} of ${cited.size}
  with a usable camera position: ${placed.length}, seen from ${names.filter((_,index)=>covered.has(index)).join(" ")||"nowhere"}
  no photograph yet from: ${names.filter((_,index)=>!covered.has(index)).join(" ")||"none, every side is covered"}
  ${folder}/sheet.jpg shows them all; ${folder}/index.json has each one's page, author, licence and a ready compare command.

Read the articles and look at every photograph before modelling. Write down what they establish
(storeys, bays, materials, roof form, entrances, signs, what stands beside it) as a list of facts
with the photograph or link that shows each one. That list is what the model is checked against.
Sides with no photograph need another source: search for more, or say plainly that the side is unverified.
The photographs belong to their authors. They are for looking at; shots/ is not committed.`);
}

// What OpenStreetMap records around a landmark, in the landmark's own metres.
async function context(args){
  const opts=options(args),[id]=opts._;
  assert(id,"Usage: npm run context -- <id> [--radius <metres, default 120>]");
  const place=await placeFor(id),radius=Math.min(400,Number(opts.radius)||120);
  const [lng,lat]=place.coordinates,east=111320*Math.cos(lat*Math.PI/180),south=-110574;
  const box=[lng-radius/east,lat-radius/110574,lng+radius/east,lat+radius/110574].map(value=>value.toFixed(6)).join(",");
  let elements;
  try{
    const reply=await fetch(`https://api.openstreetmap.org/api/0.6/map.json?bbox=${box}`,osm);
    assert(reply.ok,`the server replied ${reply.status}`);
    ({elements}=await reply.json());
  }catch(error){throw new Error(`Could not read the area from openstreetmap.org: ${error.message}. This command needs the network.`);}
  const local=node=>intoFrame((node.lon-lng)*east,(node.lat-lat)*south,place.heading).map(round);
  const nodes=new Map(elements.filter(element=>element.type==="node").map(node=>[node.id,node]));
  const side=([x,z])=>Math.abs(z)>=Math.abs(x)?(z>0?"in front (+Z)":"behind (-Z)"):(x>0?"on the +X side":"on the -X side");
  const pointKinds=[
    ["entrance",tags=>tags.entrance&&`entrance (${tags.entrance})`],
    ["tree",tags=>tags.natural==="tree"&&"tree"],
    ["street lamp",tags=>tags.highway==="street_lamp"&&"street lamp"],
    ["bus stop",tags=>tags.highway==="bus_stop"&&"bus stop"],
    ["tram or rail stop",tags=>["tram_stop","station","subway_entrance"].includes(tags.railway)&&tags.railway.replace("_"," ")],
    ["crossing or signal",tags=>["crossing","traffic_signals"].includes(tags.highway)&&tags.highway.replace("_"," ")],
    ["lift",tags=>tags.highway==="elevator"&&"lift"],
    ["street furniture",tags=>["bench","waste_basket","telephone","post_box","drinking_water","fountain","clock","bicycle_parking","taxi","vending_machine"].includes(tags.amenity)&&tags.amenity.replace("_"," ")],
    ["bollard or gate",tags=>["bollard","gate","lift_gate"].includes(tags.barrier)&&tags.barrier.replace("_"," ")],
    ["artwork or memorial",tags=>(tags.tourism==="artwork"||tags.historic==="memorial"||tags.man_made==="flagpole")&&(tags.tourism==="artwork"?"artwork":tags.historic==="memorial"?"memorial":"flagpole")]];
  const points=[];
  for(const node of nodes.values()){
    if(!node.tags) continue;
    const at=local(node);
    if(Math.hypot(...at)>radius) continue;
    for(const [group,match] of pointKinds){
      const kind=match(node.tags);
      if(kind){points.push({group,kind,name:node.tags.name??node.tags["name:en"],at,osm:`node/${node.id}`});break;}
    }
  }
  const lines=[],neighbours=[];
  for(const way of elements.filter(element=>element.type==="way"&&element.tags)){
    const tags=way.tags,path=way.nodes.map(node=>nodes.get(node)).filter(Boolean).map(local);
    if(!path.length) continue;
    const nearest=path.reduce((best,point)=>Math.hypot(...point)<Math.hypot(...best)?point:best);
    if(Math.hypot(...nearest)>radius) continue;
    const name=tags.name??tags["name:en"];
    const kind=tags.building?null:
      tags.railway==="tram"?"tram line":
      tags.highway==="steps"?"steps":
      tags.bridge&&tags.highway?"footbridge or bridge":
      tags.highway&&name?`road (${tags.highway})`:
      ["retaining_wall","wall","fence"].includes(tags.barrier)?tags.barrier.replace("_"," "):
      tags.natural==="cliff"?"cliff or cut slope":
      tags.leisure==="park"||tags.leisure==="garden"||tags.leisure==="pitch"?tags.leisure:null;
    if(kind) lines.push({kind,name,nearest,away:round(Math.hypot(...nearest)),path,osm:`way/${way.id}`});
    else if(tags.building&&Math.hypot(...nearest)>3){
      const xs=path.map(point=>point[0]),zs=path.map(point=>point[1]);
      // The outline that surrounds the origin is the landmark itself.
      if(Math.min(...xs)<0&&Math.max(...xs)>0&&Math.min(...zs)<0&&Math.max(...zs)>0&&Math.hypot(...nearest)<60) continue;
      neighbours.push({name,levels:tags["building:levels"],height:tags.height,
        centre:[round((Math.max(...xs)+Math.min(...xs))/2),round((Math.max(...zs)+Math.min(...zs))/2)],
        size:[round(Math.max(...xs)-Math.min(...xs)),round(Math.max(...zs)-Math.min(...zs))],away:round(Math.hypot(...nearest)),outline:path,osm:`way/${way.id}`});
    }
  }
  lines.sort((a,b)=>a.away-b.away);neighbours.sort((a,b)=>a.away-b.away);points.sort((a,b)=>Math.hypot(...a.at)-Math.hypot(...b.at));
  const folder=path.join("shots",id);
  await mkdir(path.join(root,folder),{recursive:true});
  await writeFile(path.join(root,folder,"context.json"),JSON.stringify({id,radius,frame:"x and z in metres in the landmark's own frame; +Z is its front",points,lines,neighbours},null,2)+"\n");
  console.log(`${place.name} · what OpenStreetMap records within ${radius} m, in this landmark's own metres [x, z]\n`);
  const roads=new Map();
  for(const line of lines.filter(line=>line.kind.startsWith("road"))) if(!roads.has(line.name)) roads.set(line.name,line);
  if(roads.size){
    console.log("Named roads");
    for(const road of roads.values()) console.log(`  ${road.name.padEnd(28)} ${String(road.away).padStart(6)} m away, ${side(road.nearest)}`);
  }
  const groups=new Map();
  for(const point of points) groups.set(point.group,[...(groups.get(point.group)??[]),point]);
  if(groups.size) console.log("\nPoints");
  for(const [group,list] of groups){
    const shown=list.slice(0,6).map(point=>`[${point.at.join(", ")}]${point.name?` ${point.name}`:""}${group==="entrance"||group==="street furniture"||group==="crossing or signal"||group==="artwork or memorial"||group==="tram or rail stop"||group==="bollard or gate"?` ${point.kind}`:""}`).join("  ");
    console.log(`  ${(group+" × "+list.length).padEnd(26)} ${shown}${list.length>6?"  …":""}`);
  }
  const others=lines.filter(line=>!line.kind.startsWith("road"));
  if(others.length){
    console.log("\nLines and edges");
    const counted=new Map();
    for(const line of others) counted.set(line.kind,[...(counted.get(line.kind)??[]),line]);
    for(const [kind,list] of counted) console.log(`  ${(kind+" × "+list.length).padEnd(26)} nearest ${list[0].away} m away, ${side(list[0].nearest)}${list[0].name?` (${list[0].name})`:""}`);
  }
  if(neighbours.length){
    console.log("\nNeighbouring buildings (nearest first)");
    for(const building of neighbours.slice(0,8)) console.log(`  ${(building.name??"unnamed").slice(0,30).padEnd(30)} centre [${building.centre.join(", ")}], ${building.size.join(" × ")} m${building.levels?`, ${building.levels} levels`:""}${building.height?`, ${building.height} m`:""}`);
    if(neighbours.length>8) console.log(`  … and ${neighbours.length-8} more`);
  }
  console.log(`\nFull lists with every position and outline: ${folder}/context.json
These are things mapped at this place. Model the ones that matter, where they are; do not add
street furniture, trees or signs that nothing here or in a photograph shows. What is missing from
the map is not proof of absence: check a photograph. Data © OpenStreetMap contributors (ODbL).`);
}

async function scaffold([id,name,english,at,...rest]){
  const usage=`Usage: npm run new -- <id> <中文名> "<English name>" <longitude>,<latitude>
       npm run new -- <id> <中文名> "<English name>" way/<OpenStreetMap way number>
  e.g. npm run new -- blue-house 藍屋 "Blue House" way/153095930
The id is short, lowercase, with hyphens if needed. It appears in links and file names.`;
  assert(id&&name&&english&&at&&!rest.length,usage);
  assert(slug.test(id),"The id must be lowercase letters, digits and hyphens.");
  assert(!reserved.includes(id),`"${id}" is reserved: the atlas uses it for a district, a model detail or the default view. Pick another id.`);
  const wayId=at.match(/^way\/?(\d+)$/)?.[1];
  const traced=wayId?measureWay(await readWay(wayId)):null;
  const [lng,lat]=traced?[traced.lng,traced.lat]:at.split(",").map(Number);
  const heading=traced?traced.heading:0,breadth=traced?Math.ceil(Math.max(traced.alongX,traced.alongZ)):34;
  assert(lng>113.8&&lng<114.45&&lat>22.14&&lat<22.58,`"${at}" is not a longitude,latitude inside Hong Kong (longitude first, e.g. 114.1741,22.2741).`);
  const registered=await loadRegistry();
  assert(!registered.some(place=>place.id===id),`${id} already exists in src/landmarks/${id}/.`);
  const builder="build"+id.split("-").map(part=>part[0].toUpperCase()+part.slice(1)).join("");
  const fill=template=>template.replaceAll("{{id}}",id).replaceAll("{{name}}",name).replaceAll("{{english}}",english).replaceAll("{{builder}}",builder);

  // Everything for one landmark lives in its own folder; no shared file is edited.
  const folder=`src/landmarks/${id}`;
  await mkdir(path.join(root,folder,"close"),{recursive:true});
  let generator=fill(await read("studio/templates/generator.js"));
  if(traced) generator=generator.replace("const size={width:24,depth:14,",`const size={width:${round(traced.alongX)},depth:${round(traced.alongZ)},`)
    .replace("  // Placeholder dimensions.",`  // Footprint of OpenStreetMap way ${wayId} in this model's metres, [x, z]. The starter block
  // below only uses its width and depth; trace the real plan from these points.
  const outline=${JSON.stringify(traced.local)};
  // Width and depth are from that outline. Every height is a placeholder.`);
  await write(`${folder}/${id}.js`,generator,{flag:"wx"});
  // The fields are explained in docs/architecture.md (登記欄位).
  const entry={
    id,name,english,district:"待填",year:2000,builder,
    order:Math.max(0,...registered.map(place=>Number.isFinite(place.order)?place.order:0))+10,
    coordinates:[lng,lat],heading,height:17,breadth,
    shape:"待填：一句話說出它最容易認出的形狀。",
    credit:"待填：建築師或年代",
    builtBy:"",
    sources:wayId?[["地圖輪廓",`https://www.openstreetmap.org/way/${wayId}`]]:[],
    views:[["orbit","整幢"],["street","街道立面"],["roof","屋頂"]],
    scenery:[`${id}_ground`],
    props:["weather"],
    shadows:true,
    closeUp:[Math.min(breadth,60),30,78],
    azimuth:.6,focusZoom:18,pinBearing:20,
  };
  const json=JSON.stringify(entry,null,2).replace(/\[\n\s+([^\[\]{}]*?)\n\s+\]/g,(whole,inner)=>"["+inner.split(/,\n\s+/).join(",")+"]");
  await write(`${folder}/landmark.json`,json+"\n",{flag:"wx"});
  await write(`studio/landmarks/${id}.md`,fill(await read("studio/templates/landmark.md")),{flag:"wx"}).catch(()=>{});
  // A one-pixel placeholder keeps the list intact until `npm run thumb` replaces it.
  await write(`src/thumbs/${id}.png`,Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==","base64"),{flag:"wx"});
  console.log(`Created ${folder}/ with landmark.json and ${id}.js (${builder}), and studio/landmarks/${id}.md.
Nothing else needs editing: the atlas finds the folder by itself.

  ${folder}/landmark.json   name, position, size, views, sources. Fill in every 待填.
  ${folder}/*.js            what the distant map model needs; keep it light.
  ${folder}/close/*.js      anything only the close exterior and viewer use (large tables,
                              interiors, statues). It is fetched only when someone comes close.

Next:
  studio/landmarks/${id}.md    fill in the feature sheet first, then npm run plan -- ${id}
  npm start                    then open http://127.0.0.1:8765/#${id}
  npm run aerial -- ${id}      the plan on the government orthophoto, in metres: before the first wall
  npm run match -- ${id} --rough cams.json   the rough model beside three photographs, before any detail
  npm run inspect -- ${id}     measurements, checks and screenshots in shots/${id}/
  npm run thumb -- ${id}       once it looks right, for the list thumbnail
  npm run ready                before opening a pull request: every check, and a drafted description`);
}

const [command,...args]=process.argv.slice(2);
try{
  if(command==="new") await scaffold(args);
  else if(command==="inspect"&&args[0]==="--all") await audit();
  else if(command==="inspect") await inspect(args.find(arg=>!arg.startsWith("--")),args.includes("--quick"));
  else if(command==="thumb") await makeThumb(args[0]);
  else if(command==="outline") await outline(args);
  else if(command==="compare") await compare(args);
  else if(command==="context") await context(args);
  else if(command==="references") await references(args);
  else if(command==="serve"){
    const server=await serve(source,Number(process.env.PORT)||8765,atlasRoutes);
    console.log(`Serving src/ at ${server.url}  (Ctrl+C to stop)`);
  }else throw new Error("Use: new, references, context, inspect, compare, thumb, outline or serve. See the top of tools/landmark.mjs.");
}catch(error){
  console.error(error.message);
  process.exitCode=1;
}
