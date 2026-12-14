// Working on one landmark: scaffold it, look at it, measure it.
//
//   npm run new -- <id> <中文名> "<English name>" <longitude>,<latitude>
//   npm run inspect -- <id>        checks, measurements and screenshots in shots/<id>/
//   npm run inspect -- --all       measurements and warnings for every landmark, no pictures
//   npm run thumb -- <id>          writes src/thumbs/<id>.png
//   npm run outline -- <OSM way>   centre, heading and footprint in metres from OpenStreetMap
//   npm start                      serves src/ at http://127.0.0.1:8765/
//
// inspect and thumb drive the Chrome already installed on the machine. See tools/browser.mjs.
import assert from "node:assert/strict";
import {mkdir, readFile, writeFile} from "node:fs/promises";
import path from "node:path";
import {openPage, serve} from "./browser.mjs";
import {lintRegistry, loadRegistry, root, slug, source} from "./registry.mjs";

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
    renderer.toneMappingExposure=1.15;
    const scene=new T.Scene();
    scene.add(new T.HemisphereLight(0xd8edff,0x717f86,2.45));
    const key=new T.DirectionalLight(0xffead0,2.3);key.position.set(-100,230,170);
    const rim=new T.DirectionalLight(0xb5e1ff,1.5);rim.position.set(135,190,-100);
    scene.add(key,rim);
    return {renderer,scene};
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
  for(const detail of ["map",undefined]){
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
    report[detail??"viewer"]={milliseconds:Math.round(milliseconds),triangles:Math.round(triangles),meshes,materials:materials.size,
      geometries:geometries.size,textures:textures.size,min:box.min.toArray(),max:box.max.toArray(),
      groups:model.children.map(child=>child.name||""),views:Object.keys(model.userData.detailViews??{})};
  }
  return report;
})()`;

const sheet=(id,azimuth)=>`(()=>{${stage}
  const model=window.buildHongKongLandmark(${JSON.stringify(id)});
  const box=boundsOf(model),size=box.getSize(new T.Vector3());
  const width=1800,height=1200,columns=3,rows=2,cell={w:width/columns,h:height/rows};
  const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
  const {renderer,scene}=stageFor(canvas,false);
  scene.background=new T.Color("#223844");
  scene.add(model);
  renderer.setScissorTest(true);
  const camera=new T.OrthographicCamera();
  const shots=[["South side, seen from +Z",0,1.5708,size.x],["East side, seen from +X",1.5708,1.5708,size.z],
    ["North side, seen from -Z",3.1416,1.5708,size.x],["West side, seen from -X",-1.5708,1.5708,size.z],
    ["Three-quarter view",${azimuth},1.05,Math.hypot(size.x,size.z)],["Roof plan, north (-Z) up",0,0,size.x]];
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
    pen.fillStyle="#f4f3eb";pen.fillText(label+"  ·  frame "+metres.toFixed(0)+" m wide",x+12,y+8);
  });
  const data=out.toDataURL("image/png");
  renderer.dispose();renderer.forceContextLoss();
  return data;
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
  const server=await serve(source);
  const page=await openPage();
  try{return await work(page,server.url);}
  finally{await page.close();await server.close();}
}
// The generators are plain scripts on the page; they are ready once models.js has run.
async function openAtlas(page,url){
  await page.goto(url);
  assert(await page.waitFor("window.buildHongKongLandmark&&window.THREE",20000),"The atlas page did not load its scripts.");
}
async function placeFor(id){
  assert(id&&slug.test(id),"Give a landmark id, for example: npm run inspect -- boc");
  const place=(await loadRegistry()).find(entry=>entry.id===id);
  assert(place,`${id} is not in src/landmarks.js. To start a new landmark: npm run new -- ${id} <中文名> "<English name>" <lng>,<lat>`);
  return place;
}

async function makeThumb(id){
  const place=await placeFor(id);
  await withAtlas(async(page,url)=>{
    await openAtlas(page,url+"?map=overview");
    await write(`src/thumbs/${id}.png`,png(await page.evaluate(thumbnail(id,place.azimuth,place.height>120))));
  });
  console.log(`src/thumbs/${id}.png`);
}

async function inspect(id){
  const place=await placeFor(id);
  const errors=[],warnings=[],notes=[];
  const lint=await lintRegistry(id);
  errors.push(...lint.errors);warnings.push(...lint.warnings);
  const folder=path.join("shots",id);
  await mkdir(path.join(root,folder),{recursive:true});
  let stats;
  await withAtlas(async(page,url)=>{
    await openAtlas(page,url+"?map=overview");
    try{stats=await page.evaluate(measure(id));}
    catch(error){errors.push(`${id}: the generator threw. ${error.message.split("\n")[0]}`);return;}
    await writeFile(path.join(root,folder,"sheet.png"),png(await page.evaluate(sheet(id,place.azimuth))));

    const views=(place.views??[]).map(view=>view[0]);
    async function viewer(name,phone){
      await page.resize(phone?390:1280,phone?844:800,phone?2:1,phone);
      await page.goto(`${url}?building=${id}`);
      if(!await page.waitFor(`document.getElementById("inspector").open&&document.querySelector("#model-stage canvas")`,25000)){
        errors.push(`${id}: the single-model viewer did not open at ?building=${id}.`);return;
      }
      await page.sleep(1200);
      await page.screenshot(path.join(root,folder,`${name}.png`));
      if(phone) return;
      for(const view of views.slice(0,8)){
        const pressed=await page.evaluate(`(()=>{const button=document.querySelector('[data-model-view="${view}"]');button?.click();return Boolean(button);})()`);
        if(!pressed){warnings.push(`${id}: no viewer button appeared for view "${view}".`);continue;}
        await page.sleep(700);
        await page.screenshot(path.join(root,folder,`view-${view}.png`));
      }
    }
    await viewer("viewer",false);
    await viewer("viewer-phone",true);

    async function map(name,phone){
      await page.resize(phone?390:1280,phone?844:800,phone?2:1,phone);
      await page.goto(`${url}#${id}`);
      if(!await page.waitFor(`document.getElementById("map").dataset.ready==="true"`,45000)){
        warnings.push(`${id}: the map did not finish loading (it needs the network for base-map tiles), so there is no ${name}.png.`);
        return;
      }
      await page.sleep(4200);
      await page.screenshot(path.join(root,folder,`${name}.png`));
    }
    await map("map",false);
    await map("map-phone",true);
    for(const message of new Set(page.errors)) errors.push(`${id}: page error. ${String(message).split("\n")[0]}`);
  });

  if(stats) judge(place,stats,warnings,notes);
  await writeFile(path.join(root,folder,"report.json"),JSON.stringify({id,stats,errors,warnings},null,2)+"\n");

  console.log(`\n${place.name} · ${place.english} (${id})\n`);
  for(const note of notes) console.log("  "+note);
  console.log(`\n  images  ${folder}/sheet.png (six orthographic views), viewer.png, viewer-phone.png, map.png, map-phone.png${(place.views??[]).length?", view-*.png":""}`);
  console.log("          Open them. Numbers cannot tell you whether it looks like the place.\n");
  for(const warning of warnings) console.log("  warn  "+warning);
  for(const error of errors) console.log("  FAIL  "+error);
  console.log(errors.length?`\n${errors.length} problem(s) to fix.`:warnings.length?`\nNo failures. ${warnings.length} warning(s) to read.`:"\nAll checks passed.");
  if(errors.length) process.exitCode=1;
}

// Turns raw measurements into the lines and warnings a person should read.
function judge(place,stats,warnings,notes){
  const id=place.id,{map,viewer}=stats;
  const span=report=>report.max.map((value,axis)=>value-report.min[axis]);
  const [across,tall,deep]=span(viewer);
  const line=(label,report)=>`${label.padEnd(7)} ${String(report.triangles).padStart(9)} triangles  ${String(report.meshes).padStart(5)} meshes  ${String(report.materials).padStart(4)} materials  ${String(report.textures).padStart(3)} textures  built in ${report.milliseconds} ms`;
  notes?.push(line("map",map),line("viewer",viewer),
    `size    ${across.toFixed(1)} m east-west, ${deep.toFixed(1)} m north-south, ${tall.toFixed(1)} m tall (viewer model, before heading)`,
    `ground  lowest point y = ${viewer.min[1].toFixed(2)} m, highest y = ${viewer.max[1].toFixed(2)} m`,
    `groups  ${viewer.groups.map(name=>name||"(unnamed)").join(", ")}`,
    `views   in landmarks.js: ${(place.views??[]).map(view=>view[0]).join(", ")||"none (the first landmarks keep theirs in app.js)"}  ·  cameras in detailViews: ${viewer.views.join(", ")||"none"}`);
  if(viewer.groups.some(name=>!name)) warnings.push(`${id}: some top-level groups have no name.`);
  if(viewer.min[1]<-1.5||viewer.min[1]>1) warnings.push(`${id}: the model's lowest point is at y = ${viewer.min[1].toFixed(2)} m. Ground level should be y = 0, unless this landmark has a basement, water or terrain below it.`);
  const top=viewer.max[1];
  if(Math.abs(top-place.height)/place.height>.15) warnings.push(`${id}: the model is ${top.toFixed(1)} m tall but landmarks.js says height ${place.height}. Correct whichever is wrong.`);
  const footprint=Math.max(map.max[0]-map.min[0],map.max[2]-map.min[2]);
  if(footprint/place.breadth>1.8||footprint/place.breadth<.55) warnings.push(`${id}: the map model spans ${footprint.toFixed(0)} m but landmarks.js says breadth ${place.breadth}. breadth frames the viewer, so keep it close to the widest side.`);
  if(map.triangles>450000) warnings.push(`${id}: the map model has ${map.triangles} triangles. Dozens of landmarks share the map, so aim well under 450,000 and keep fine detail for the viewer.`);
  if(map.triangles>viewer.triangles*1.02) warnings.push(`${id}: the map model is heavier than the viewer model.`);
  if(map.meshes>1500) warnings.push(`${id}: the map model has ${map.meshes} separate meshes. Share geometries and materials, or use InstancedMesh, so they can be merged.`);
  for(const [view] of place.views??[]) if(view!=="orbit"&&!viewer.views.includes(view))
    warnings.push(`${id}: view "${view}" is listed in landmarks.js but the generator's detailViews has no camera for it, so it shows the default framing.`);
}

// Measures every landmark without taking pictures: a health check for the whole atlas.
async function audit(){
  const {errors,warnings,places}=await lintRegistry();
  const rows=[];
  await withAtlas(async(page,url)=>{
    for(const place of places){
      // A fresh page per landmark keeps one heavy model from starving the next.
      await openAtlas(page,url+"?map=overview");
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

// Fetches one OpenStreetMap way and turns it into what a generator needs: the centre to
// register, a heading that squares the model to its longest wall, and the outline in the
// model's own metres.
async function outline(reference){
  const id=String(reference??"").match(/(\d+)\s*$/)?.[1];
  assert(id,"Usage: npm run outline -- <OpenStreetMap way id or URL>\n  e.g. npm run outline -- https://www.openstreetmap.org/way/25604760\n  Find the way by right-clicking the building on openstreetmap.org and choosing Query features.");
  let way;
  try{
    const reply=await fetch(`https://api.openstreetmap.org/api/0.6/way/${id}/full.json`,{headers:{"user-agent":"build-hong-kong-tools"}});
    assert(reply.ok,reply.status===404||reply.status===410?"there is no such way":`the server replied ${reply.status}`);
    const {elements}=await reply.json();
    const nodes=new Map(elements.filter(element=>element.type==="node").map(node=>[node.id,node]));
    const found=elements.find(element=>element.type==="way");
    way={tags:found.tags,geometry:found.nodes.map(node=>nodes.get(node))};
  }catch(error){throw new Error(`Could not read way ${id} from openstreetmap.org: ${error.message}. This command needs the network.`);}
  assert(way.geometry.length>=4,`Way ${id} is not a closed outline.`);
  const ring=way.geometry.slice(0,way.geometry[0].lat===way.geometry.at(-1).lat&&way.geometry[0].lon===way.geometry.at(-1).lon?-1:undefined);
  const lat0=ring.reduce((sum,point)=>sum+point.lat,0)/ring.length,lon0=ring.reduce((sum,point)=>sum+point.lon,0)/ring.length;
  const east=111320*Math.cos(lat0*Math.PI/180),south=-110574;
  // East and south offsets in metres from the average point, then the area centroid.
  let points=ring.map(point=>[(point.lon-lon0)*east,(point.lat-lat0)*south]);
  let area=0,cx=0,cz=0;
  points.forEach(([x,z],index)=>{
    const [nx,nz]=points[(index+1)%points.length],cross=x*nz-nx*z;
    area+=cross;cx+=(x+nx)*cross;cz+=(z+nz)*cross;
  });
  cx/=3*area;cz/=3*area;
  points=points.map(([x,z])=>[x-cx,z-cz]);
  let longest=0,bearing=0;
  points.forEach(([x,z],index)=>{
    const [nx,nz]=points[(index+1)%points.length],length=Math.hypot(nx-x,nz-z);
    if(length>longest){longest=length;bearing=Math.atan2(nx-x,-(nz-z))*180/Math.PI;}
  });
  // With heading 0 the model's +X points east (bearing 90). Square +X to the longest wall.
  let heading=((bearing-90)%180+180)%180;
  if(heading>90) heading-=180;
  const turn=heading*Math.PI/180;
  const local=points.map(([e,s])=>[e*Math.cos(turn)+s*Math.sin(turn),-e*Math.sin(turn)+s*Math.cos(turn)]);
  const xs=local.map(point=>point[0]),zs=local.map(point=>point[1]);
  const round=value=>Math.round(value*100)/100;
  const tags=way.tags??{};
  console.log(`OpenStreetMap way ${id}${tags.name?` · ${tags.name}`:""}${tags["name:en"]?` · ${tags["name:en"]}`:""}
  tags         ${["height","building:levels","roof:shape","roof:levels","start_date","addr:housenumber","addr:street"].filter(key=>tags[key]).map(key=>`${key}=${tags[key]}`).join("  ")||"none of height, building:levels, roof:shape, start_date"}

For src/landmarks.js:
  coordinates:[${(lon0+cx/east).toFixed(7)},${(lat0+cz/south).toFixed(7)}], heading:${round(heading)},
  breadth:${Math.ceil(Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...zs)-Math.min(...zs)))},

With that heading the model's +X runs along the longest wall (${longest.toFixed(1)} m). Check on the map which
side is the front: if the entrance ends up on the wrong side, add or subtract 180.
The footprint is ${(Math.max(...xs)-Math.min(...xs)).toFixed(1)} m along X and ${(Math.max(...zs)-Math.min(...zs)).toFixed(1)} m along Z, ${Math.abs(area/2).toFixed(0)} m² in plan.

Outline in the model's own metres, [x, z], origin at the centre, for the generator:
  const outline=${JSON.stringify(local.map(point=>point.map(round)))};

The outline is © OpenStreetMap contributors (ODbL). Add the way's URL to the landmark's sources.
An OSM height tag is a starting point, not a survey. Say so in the notes.`);
}

async function scaffold([id,name,english,at,...rest]){
  const usage=`Usage: npm run new -- <id> <中文名> "<English name>" <longitude>,<latitude>\n  e.g. npm run new -- blue-house 藍屋 "Blue House" 114.1741,22.2741`;
  assert(id&&name&&english&&at&&!rest.length,usage);
  assert(slug.test(id),"The id must be lowercase letters, digits and hyphens.");
  const [lng,lat]=at.split(",").map(Number);
  assert(lng>113.8&&lng<114.45&&lat>22.14&&lat<22.58,`"${at}" is not a longitude,latitude inside Hong Kong (longitude first, e.g. 114.1741,22.2741).`);
  assert(!(await loadRegistry()).some(place=>place.id===id),`${id} is already in src/landmarks.js.`);
  const builder="build"+id.split("-").map(part=>part[0].toUpperCase()+part.slice(1)).join("");
  const fill=template=>template.replaceAll("{{id}}",id).replaceAll("{{name}}",name).replaceAll("{{english}}",english).replaceAll("{{builder}}",builder);

  const [registry,models,page]=await Promise.all([read("src/landmarks.js"),read("src/models.js"),read("src/index.html")]);
  const close=registry.lastIndexOf("}\n];");
  const builders=models.indexOf("\n  };\n  window.buildHongKongLandmark");
  const tag='  <script defer src="models.js';
  assert(close>0&&builders>0&&page.includes(tag),"The registry files are not in the expected shape; add the entry by hand (see CONTRIBUTING.md).");

  await write(`src/${id}.js`,fill(await read("studio/templates/generator.js")),{flag:"wx"});
  const entry=`},
  {
    id:${JSON.stringify(id)}, name:${JSON.stringify(name)}, english:${JSON.stringify(english)}, district:"待填", year:2000,
    // Longitude first. heading turns the model clockwise from north, in degrees.
    coordinates:[${lng},${lat}], heading:0,
    // Metres. height is the top of the model; breadth is its widest side and frames the viewer.
    height:17, breadth:34,
    shape:"待填：一句話說出它最容易認出的形狀。",
    credit:"待填：建築師或年代",
    builtBy:"your name",
    sources:[],
    // Viewer buttons. The cameras are in the generator's detailViews.
    views:[["orbit","整幢"],["street","街道立面"],["roof","屋頂"]],
    // Groups drawn on the map but not clickable.
    scenery:["${id}_ground"],
    shadows:true,
    // azimuth: the viewer's opening angle in radians. focusZoom and pinBearing: the map
    // zoom and compass bearing used when this landmark is selected.
    azimuth:.6, focusZoom:18, pinBearing:20
  }
];`;
  await write("src/landmarks.js",registry.slice(0,close)+entry+registry.slice(close+4));
  await write("src/models.js",models.slice(0,builders)+`,\n    ${JSON.stringify(id)}:window.${builder}`+models.slice(builders));
  await write("src/index.html",page.replace(tag,`  <script defer src="${id}.js"></script>\n${tag}`));
  await write(`studio/landmarks/${id}.md`,fill(await read("studio/templates/landmark.md")),{flag:"wx"}).catch(()=>{});
  // A one-pixel placeholder keeps the list intact until `npm run thumb` replaces it.
  await write(`src/thumbs/${id}.png`,Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==","base64"),{flag:"wx"});
  console.log(`Created src/${id}.js (${builder}) and studio/landmarks/${id}.md.
Registered ${id} in src/landmarks.js, src/models.js and src/index.html.

Next:
  npm start                    then open http://127.0.0.1:8765/#${id}
  npm run inspect -- ${id}     measurements, checks and screenshots in shots/${id}/
  npm run thumb -- ${id}       once it looks right, for the list thumbnail`);
}

const [command,...args]=process.argv.slice(2);
try{
  if(command==="new") await scaffold(args);
  else if(command==="inspect"&&args[0]==="--all") await audit();
  else if(command==="inspect") await inspect(args[0]);
  else if(command==="thumb") await makeThumb(args[0]);
  else if(command==="outline") await outline(args[0]);
  else if(command==="serve"){
    const server=await serve(source,Number(process.env.PORT)||8765);
    console.log(`Serving src/ at ${server.url}  (Ctrl+C to stop)`);
  }else throw new Error("Use: new, inspect, thumb, outline or serve. See the top of tools/landmark.mjs.");
}catch(error){
  console.error(error.message);
  process.exitCode=1;
}
