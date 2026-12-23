// Renders the shared props (src/shared/props.js) for review, so a change to a generator is
// looked at before it reaches every landmark that uses it.
//
//   npm run props -- gallery [folder]   variation grids (12 seeds per prop, close and distant)
//                                        and a few street scenes; PNGs in shots/props/ by default
//   npm run props -- count               triangles per prop and detail, for a quick budget check
//   npm run props -- rebuild             re-run the Blender recipe for the bus (studio/tools/hk-bus.py)
//                                        in a temporary folder and check it reproduces
//                                        src/shared/props/bus-*.js and the map shell in bus.js;
//                                        needs Blender (BLENDER_BIN)
//
// The grids use the viewer's lights. Screenshots are not committed: attach them to the PR.
import {mkdir, mkdtemp, readFile, readdir, rm, writeFile} from "node:fs/promises";
import {spawnSync} from "node:child_process";
import os from "node:os";
import path from "node:path";
import {openPage, serve} from "./browser.mjs";
import {atlasRoutes, root, source} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";

const [command="gallery",folder=path.join(root,"shots","props")]=process.argv.slice(2);

// ---- In-page code: THREE and HK_PROPS are loaded by the atlas page.
const renderer=`
  const T=window.THREE,P=window.HK_PROPS;
  function stage(width,height,{night=false,shadows=true}={}){
    const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
    const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
    renderer.outputColorSpace=T.SRGBColorSpace;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=night?.9:1.15;
    renderer.shadowMap.enabled=shadows;renderer.shadowMap.type=T.PCFSoftShadowMap;
    const scene=new T.Scene();
    scene.add(new T.HemisphereLight(night?0x30406a:0xd8edff,night?0x101418:0x717f86,night?.55:2.45));
    const key=new T.DirectionalLight(night?0x8fa6d8:0xffead0,night?.25:2.3);key.position.set(-100,230,170);
    const rim=new T.DirectionalLight(0xb5e1ff,night?.15:1.5);rim.position.set(135,190,-100);
    key.castShadow=shadows;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0002;key.shadow.normalBias=.04;
    scene.add(key,rim,key.target);
    return {canvas,renderer,scene,key};
  }
  function fitShadow(key,box){
    const c=box.getCenter(new T.Vector3()),r=box.getSize(new T.Vector3()).length()/2+2;
    key.position.copy(c).add(new T.Vector3(-100,230,170).normalize().multiplyScalar(80));key.target.position.copy(c);
    Object.assign(key.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:200});key.shadow.camera.updateProjectionMatrix();
  }
  function ground(size,color="#9c978d"){
    const g=new T.Mesh(new T.PlaneGeometry(size,size).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color,roughness:.95}));
    g.receiveShadow=true;g.position.y=-.002;return g;
  }
  function shadows(object){object.traverse(o=>{if(o.isMesh&&!o.material.transparent&&!o.material.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true;}});}
  function frame(camera,box,azimuth,elevation,aspect,margin=1.08){
    const size=box.getSize(new T.Vector3()),centre=box.getCenter(new T.Vector3());
    const radius=size.length()/2*margin,fov=camera.fov*Math.PI/180;
    const distance=radius/Math.sin(Math.min(fov,fov*aspect)/2);
    camera.aspect=aspect;camera.updateProjectionMatrix();
    camera.position.copy(centre).add(new T.Vector3(Math.cos(elevation)*Math.sin(azimuth),Math.sin(elevation),Math.cos(elevation)*Math.cos(azimuth)).multiplyScalar(distance));
    camera.lookAt(centre);
  }
  function label(pen,text,x,y){
    pen.font="600 20px system-ui, sans-serif";pen.textBaseline="top";
    const w=pen.measureText(text).width+20;
    pen.fillStyle="rgba(13,26,33,.78)";pen.fillRect(x,y,w,32);
    pen.fillStyle="#f4f3eb";pen.fillText(text,x+10,y+6);
  }
  function grid(make,detail,{azimuth=.62,elevation=.3,margin=1.08,caption}){
    const columns=4,rows=3,cw=600,ch=460,W=cw*columns,H=ch*rows;
    const out=document.createElement("canvas");out.width=W;out.height=H;
    const pen=out.getContext("2d");
    for(let seed=0;seed<12;seed++){
      const {canvas,renderer,scene,key}=stage(cw,ch,{shadows:detail!=="map"});
      scene.background=new T.Color("#c3d2d8");
      const prop=make(seed,detail);shadows(prop);scene.add(prop);
      const box=new T.Box3().setFromObject(prop);
      scene.add(ground(400));fitShadow(key,box);
      const camera=new T.PerspectiveCamera(30,cw/ch,.1,1000);
      frame(camera,box,azimuth,elevation,cw/ch,margin);
      renderer.render(scene,camera);
      const x=seed%columns*cw,y=Math.floor(seed/columns)*ch;
      pen.drawImage(canvas,x,y);
      pen.strokeStyle="#0d1a21";pen.lineWidth=2;pen.strokeRect(x,y,cw,ch);
      label(pen,caption(prop,seed),x+8,y+8);
      renderer.dispose();renderer.forceContextLoss();
    }
    return out.toDataURL("image/png");
  }
  function paving(){
    const c=document.createElement("canvas");c.width=c.height=256;const g=c.getContext("2d");
    g.fillStyle="#a49d92";g.fillRect(0,0,256,256);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){const k=150+((i*7+j*13)%5)*6;g.fillStyle="rgb("+k+","+(k-6)+","+(k-14)+")";g.fillRect(i*64+1,j*64+1,62,62);}
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;return t;
  }
  function road(){
    const c=document.createElement("canvas");c.width=512;c.height=512;const g=c.getContext("2d");
    g.fillStyle="#4b4d4f";g.fillRect(0,0,512,512);const rr=P.rng("road");
    for(let i=0;i<5000;i++){const k=60+rr()*40;g.fillStyle="rgba("+k+","+k+","+k+",.5)";g.fillRect(rr()*512,rr()*512,2,2);}
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;return t;
  }
  // One bus on a plain road from a given camera: the close-up views reviewed against photographs.
  function busShot(options,position,target,fov=42){
    const {canvas,renderer,scene,key}=stage(1600,1000,{night:options.lightsOn});
    scene.background=new T.Color(options.lightsOn?"#141c2b":"#bccbd2");
    scene.add(ground(120,options.lightsOn?"#2a2b2d":"#7d7d7b"));
    const bus=P.bus(options,options.detail);shadows(bus);scene.add(bus);
    fitShadow(key,new T.Box3().setFromObject(bus));
    const camera=new T.PerspectiveCamera(fov,1.6,.05,500);camera.position.set(...position);camera.lookAt(...target);
    return shoot(scene,renderer,canvas,camera);
  }
  function shoot(scene,renderer,canvas,camera){renderer.render(scene,camera);const d=canvas.toDataURL("image/png");renderer.dispose();renderer.forceContextLoss();return d;}
`;

const pages={
  banyanClose:`(()=>{${renderer}
    return grid((seed,detail)=>P.tree({species:"banyan",seed},detail),undefined,{elevation:.16,margin:.78,caption:(p,s)=>{const d=p.userData.prop;
      return "seed "+s+" · "+d.form+" · "+d.height.toFixed(1)+" m tall, "+d.spread.toFixed(1)+" m wide · "+P.triangles(p).toLocaleString()+" tris";}});
  })()`,
  banyanFar:`(()=>{${renderer}
    return grid((seed,detail)=>P.tree({species:"banyan",seed},detail),"map",{elevation:.75,margin:.8,caption:(p,s)=>"seed "+s+" · map · "+P.triangles(p)+" tris"});
  })()`,
  busClose:`(()=>{${renderer}
    return grid((seed,detail)=>P.bus({seed},detail),undefined,{azimuth:2.25,elevation:.12,margin:.8,caption:(p,s)=>{const d=p.userData.prop;
      return "seed "+s+" · "+d.model+" · "+d.livery+" · "+d.routeNumber+" · "+P.triangles(p).toLocaleString()+" tris";}});
  })()`,
  busFar:`(()=>{${renderer}
    return grid((seed,detail)=>P.bus({seed},detail),"map",{azimuth:2.25,elevation:.7,margin:.8,caption:(p,s)=>"seed "+s+" · map · "+P.triangles(p)+" tris"});
  })()`,
  busFront:`(()=>{${renderer}return busShot({seed:4,model:"e500mmc-12.8",livery:"kmb",routeNumber:"86K",destination:["錦英苑","Kam Ying Court"]},[10.2,1.5,-2.2],[5,2,0],48);})()`,
  busCitybus:`(()=>{${renderer}return busShot({seed:6,livery:"citybus",routeNumber:"E23",destination:["機場","Airport"],ad:2},[11.5,1.7,-7.5],[0,1.8,0]);})()`,
  busRear:`(()=>{${renderer}return busShot({seed:3,livery:"kmb-red"},[-12,1.8,-6],[0,1.9,0]);})()`,
  busWheel:`(()=>{${renderer}return busShot({seed:3,livery:"kmb",dirt:.5},[4.5,.9,-3.6],[3.7,.6,-1.2],45);})()`,
  busNight:`(()=>{${renderer}return busShot({seed:9,livery:"citybus-green",lightsOn:true},[13.5,1.7,-6.5],[0,1.9,0]);})()`,
  // A temple wall with two banyans in a granite yard, from a visitor's eye height.
  temple:`(()=>{${renderer}
    const {canvas,renderer:r,scene,key}=stage(1800,1100);
    scene.background=new T.Color("#bccbd2");
    const yard=new T.Mesh(new T.PlaneGeometry(80,80).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:paving(),roughness:.92}));
    yard.material.map.repeat.set(30,30);yard.receiveShadow=true;scene.add(yard);
    const wall=new T.Mesh(new T.BoxGeometry(26,4.6,.5),new T.MeshStandardMaterial({color:"#b04f36",roughness:.9}));wall.position.set(0,2.3,-6);
    const base=new T.Mesh(new T.BoxGeometry(26.2,.7,.62),new T.MeshStandardMaterial({color:"#8e8a82",roughness:.85}));base.position.set(0,.35,-6);
    const cap=new T.Mesh(new T.BoxGeometry(26.6,.35,1),new T.MeshStandardMaterial({color:"#2f7a52",roughness:.45}));cap.position.set(0,4.75,-6);
    const ring=new T.Mesh(new T.CylinderGeometry(2.4,2.5,.45,40),new T.MeshStandardMaterial({color:"#9d988e",roughness:.88}));ring.position.set(-3.5,.22,-1.5);
    for(const m of [wall,base,cap,ring]){m.castShadow=m.receiveShadow=true;scene.add(m);}
    const a=P.tree({species:"banyan",seed:7,height:13,spread:19,form:"dome",aerialRoots:.8});a.position.set(-3.5,.3,-1.5);
    const b=P.tree({species:"banyan",seed:21,height:10,form:"lopsided"});b.position.set(9,0,-2.6);
    for(const t of [a,b]){shadows(t);scene.add(t);}
    fitShadow(key,new T.Box3(new T.Vector3(-16,0,-12),new T.Vector3(16,14,10)));
    const camera=new T.PerspectiveCamera(52,1800/1100,.1,500);camera.position.set(3,1.65,15);camera.lookAt(-1,5.2,-3);
    return shoot(scene,r,canvas,camera);
  })()`,
  // The foot of a banyan from four metres: trunk flutes, surface roots, pillar roots.
  trunk:`(()=>{${renderer}
    const {canvas,renderer:r,scene,key}=stage(1800,1100);
    scene.background=new T.Color("#bccbd2");
    const yard=new T.Mesh(new T.PlaneGeometry(80,80).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:paving(),roughness:.92}));
    yard.material.map.repeat.set(30,30);yard.receiveShadow=true;scene.add(yard);
    const a=P.tree({species:"banyan",seed:12,height:12,aerialRoots:.9});shadows(a);scene.add(a);
    fitShadow(key,new T.Box3(new T.Vector3(-12,0,-12),new T.Vector3(12,14,12)));
    const camera=new T.PerspectiveCamera(55,1800/1100,.1,500);camera.position.set(4.2,1.5,6.5);camera.lookAt(0,2.4,0);
    return shoot(scene,r,canvas,camera);
  })()`,
  // A two-lane street with a kerb, a pavement banyan and two buses, by day or night.
  street:night=>`(()=>{${renderer}
    const night=${night};
    const {canvas,renderer:r,scene,key}=stage(1800,1100,{night});
    scene.background=new T.Color(night?"#141c2b":"#bccbd2");
    const tar=new T.Mesh(new T.PlaneGeometry(120,14).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:road(),roughness:.92}));
    tar.material.map.repeat.set(24,3);tar.receiveShadow=true;scene.add(tar);
    const lines=new T.MeshStandardMaterial({color:"#e9e6dc",roughness:.8});
    for(let x=-60;x<60;x+=6){const l=new T.Mesh(new T.PlaneGeometry(3,.15).rotateX(-Math.PI/2),lines);l.position.set(x,.01,0);scene.add(l);}
    const yellow=new T.MeshStandardMaterial({color:"#e3b43a",roughness:.8});
    for(const z of [-6.55,-6.75]){const l=new T.Mesh(new T.PlaneGeometry(120,.1).rotateX(-Math.PI/2),yellow);l.position.set(0,.011,z);scene.add(l);}
    const kerb=new T.Mesh(new T.BoxGeometry(120,.16,.3),new T.MeshStandardMaterial({color:"#a9a59c",roughness:.85}));kerb.position.set(0,.08,-7.15);
    const walk=new T.Mesh(new T.BoxGeometry(120,.15,7),new T.MeshStandardMaterial({map:paving(),roughness:.9}));walk.position.set(0,.075,-10.8);
    walk.material.map.repeat.set(60,4);
    for(const m of [kerb,walk]){m.receiveShadow=m.castShadow=true;scene.add(m);}
    const facade=new T.Mesh(new T.BoxGeometry(120,30,1),new T.MeshStandardMaterial({color:night?"#3a3e44":"#c9c3b6",roughness:.9}));facade.position.set(0,15,-14.8);scene.add(facade);
    const a=P.bus({seed:3,model:"e500mmc-12.8",livery:"kmb",routeNumber:"1",destination:["中環","Central"],lightsOn:night});a.position.set(-2,0,-4.6);
    const b=P.bus({seed:8,model:"e500mmc-12",livery:"citybus",routeNumber:"104",destination:["銅鑼灣","Causeway Bay"],lightsOn:night});b.position.set(-17,0,-4.6);
    const c=P.bus({seed:5,model:"e500mmc-12.8",livery:"citybus-green",lightsOn:night});c.rotation.y=Math.PI;c.position.set(14,0,1.7);
    const tree=P.tree({species:"banyan",seed:4,height:11,form:"lopsided",aerialRoots:.5});tree.position.set(-9,.15,-11);
    for(const o of [a,b,c,tree]){shadows(o);scene.add(o);}
    fitShadow(key,new T.Box3(new T.Vector3(-30,0,-16),new T.Vector3(30,14,8)));
    const camera=new T.PerspectiveCamera(46,1800/1100,.1,500);camera.position.set(13,1.65,-9.6);camera.lookAt(-4,2.6,-3.2);
    return shoot(scene,r,canvas,camera);
  })()`,
};

async function gallery(){
  await mkdir(folder,{recursive:true});
  const server=await serve(source,Number(process.env.PORT)||0,atlasRoutes);
  const page=await openPage({width:1400,height:900});
  try{
    await page.goto(server.url);
    if(!await page.waitFor("window.HK_PROPS&&window.THREE",20000)) throw new Error("The atlas page did not load HK_PROPS.");
    const jobs=[["banyan-grid-close",pages.banyanClose],["banyan-grid-map",pages.banyanFar],["bus-grid-close",pages.busClose],["bus-grid-map",pages.busFar],
      ["bus-front",pages.busFront],["bus-citybus",pages.busCitybus],["bus-rear",pages.busRear],["bus-wheel",pages.busWheel],["bus-night",pages.busNight],
      ["scene-temple-banyans",pages.temple],["scene-banyan-trunk",pages.trunk],["scene-street-day",pages.street(false)],["scene-street-night",pages.street(true)]];
    for(const [name,code] of jobs){
      const data=await page.evaluate(code);
      if(typeof data!=="string"||!data.startsWith("data:image/png")) throw new Error(`${name}: no image (${String(data).slice(0,200)})`);
      const file=path.join(folder,name+".png");
      await writeFile(file,Buffer.from(data.slice(data.indexOf(",")+1),"base64"));
      console.log("wrote",path.relative(process.cwd(),file));
    }
    if(page.errors?.length) console.log("page errors:\n  "+page.errors.join("\n  "));
  }finally{await page.close();await server.close();}
}

async function count(){
  const ctx=await atlasContext(),P=ctx.HK_PROPS;
  for(const [kind,make] of [["banyan",(seed,d)=>P.tree({species:"banyan",seed},d)],["bus",(seed,d)=>P.bus({seed},d)]]){
    for(const detail of ["map",undefined]){
      const counts=Array.from({length:12},(_,seed)=>P.triangles(make(seed,detail)));
      console.log(`${kind.padEnd(7)} ${(detail??"close").padEnd(6)} triangles min ${Math.min(...counts)}  max ${Math.max(...counts)}`);
    }
  }
}

// Re-runs the bus recipe and compares its output with the committed meshes.
async function rebuild(){
  const exe=process.env.BLENDER_BIN||"blender";
  const temp=await mkdtemp(path.join(os.tmpdir(),"hk-bus-"));
  try{
    const result=spawnSync(exe,["-b","--factory-startup","--python-exit-code","1","-P",path.join(root,"studio","tools","hk-bus.py"),"--",temp],{encoding:"utf8"});
    if(result.status!==0){console.error(result.error?.message??result.stderr);throw new Error("Blender did not finish. Set BLENDER_BIN to the Blender executable.");}
    const version=/Blender (\d+\.\d+\.\d+)/.exec(result.stdout)?.[1]??"?";
    const folder=path.join(source,"shared","props");
    // bus-*.js hold the close model; bus.js carries the distant shell between markers.
    const made=(await readdir(temp)).filter(f=>f.endsWith(".js")).sort();
    const kept=(await readdir(folder)).filter(f=>/^bus(-.*)?\.js$/.test(f)).sort();
    if(made.join()!==kept.join())throw new Error(`The recipe writes ${made.join(", ")}; the repository has ${kept.join(", ")}.`);
    for(const file of made){
      const [a,b]=await Promise.all([readFile(path.join(temp,file),"utf8"),readFile(path.join(folder,file),"utf8")]);
      if(a.replace(/\r\n/g,"\n")!==b.replace(/\r\n/g,"\n"))throw new Error(`${file} differs from what studio/tools/hk-bus.py builds. Run the recipe into src/shared/props and review the change.`);
      console.log("  reproduced",file);
    }
    console.log(`The bus meshes reproduce with Blender ${version}.`);
  }finally{await rm(temp,{recursive:true,force:true});}
}

if(command==="gallery") await gallery();
else if(command==="count") await count();
else if(command==="rebuild") await rebuild();
else{console.log("Usage: npm run props -- gallery [folder] | count | rebuild");process.exitCode=1;}
