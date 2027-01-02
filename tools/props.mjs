// Renders the shared props (src/shared/props/) for review, so a change to a generator is
// looked at before it reaches every landmark that uses it.
//
//   npm run props -- gallery [folder] [names...]
//                                        variation grids (12 seeds per prop, close and distant),
//                                        banyan views (trunk at 3 m, 8 m, whole, under the crown,
//                                        avenue, map and close tiers side by side) and street
//                                        scenes; PNGs in shots/props/ by default. Names filter.
//   npm run props -- count               triangles per prop and detail, for a quick budget check
//   npm run props -- rebuild             reruns the Blender scripts behind the props (the banyan
//                                        trunks, the bus meshes and the bus's distant shell in
//                                        bus.js) into a temporary folder and compares them with
//                                        the committed files. Needs Blender (BLENDER_BIN or
//                                        \`blender\` on PATH); CI does not run it.
//
// The grids use the viewer's lights. Screenshots are not committed: attach them to the PR.
import {execFileSync} from "node:child_process";
import {mkdir, mkdtemp, readFile, rm, writeFile} from "node:fs/promises";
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

// Railings on their own floors: what stands in them, how they climb and how they end.
const RUNS=(R=>[{...R,path:[[0,0,0],[3,0,0],[3,0,-2]]},{...R,path:[[4,0,0],[7,0,0]],infill:"glass",gap:.1,fixings:["plates","clamps"],topShape:"flat",top:.1,finish:"steel",colour:"#b9bab8",handrail:.9},{...R,path:[[8,0,0],[11,0,0]],infill:"mesh",gap:.1,fixings:"clamps",post:.06,colour:"#4b5a55"},{...R,path:[[12,0,0],[15,0,0]],infill:"glass",fixings:"channel",posts:0,top:.05,finish:"steel",colour:"#b9bab8"},
  {...R,path:[[0,0,4],[1.2,0,4],[3.9,1.5,4],[5.5,1.5,4]],risers:[0,9,0]},{...R,path:[[7,0,4],[9.7,1.5,4]],risers:9,infill:"none",postShape:"round",finish:"steel",colour:"#c6c7c5",ends:"down",posts:2.4,handrail:.78},{...R,path:[[11,0,4],[13,0,4],...[1,2,3,4,5,6].map(i=>[13+2*Math.sin(i*Math.PI/12),0,6-2*Math.cos(i*Math.PI/12)])],infill:"none",rails:[.2,.55],postShape:"round",top:.06,post:.05,colour:"#8d9192"}])({height:1.1,infill:"bars",posts:1.5,fixings:"plates"});
// Letters on a wall: thick and thin strokes, light in front and behind, on a board, down a blade, and of steel.
const LINES=(hei=>[{text:"ADMIRALTY CENTRE",font:"Georgia,serif",at:[-.2,4.2,0],height:.46,depth:.12,off:.06,colour:"#3b3d44",side:"#26272c"},{text:"海富中心",font:hei,weight:600,at:[6,4.2,0],height:.7,depth:.12,off:.05,colour:"#3b3d44"},{text:"中環街市",font:'"Songti TC","Noto Serif TC",serif',at:[6,2.9,0],height:.6,depth:.08,colour:"#b98a3c",side:"#6d4e1e"},
  {text:"COACH",font:"Didot,Georgia,serif",at:[-1.6,2.9,0],height:.34,depth:.03,off:.03,light:"halo",colour:"#e8c893"},{text:"watsons",font:"Arial,sans-serif",weight:700,at:[2.2,2.9,0],height:.42,depth:.05,light:"face",colour:"#ffffff",side:"#0d6a6a",board:{width:2.6,height:.8,depth:.16,colour:"#12a79c"}},
  {text:"大藥房",font:hei,weight:800,vertical:true,at:[8.6,3.4,0],height:1.9,depth:.04,colour:"#ffffff",board:{width:.9,height:2.3,depth:.2,colour:"#b3242c",both:true}},{text:"HOTEL & Restaurant",font:"Helvetica,Arial,sans-serif",weight:500,at:[1.2,1.9,0],height:.3,depth:.04,off:.03,finish:"steel",colour:"#c9cac8"},{text:"龍華藥妝 24小時",font:hei,at:[5.4,1.9,0],height:.4,depth:0,colour:"#f4d53a",board:{width:3.2,height:.6,depth:.12,colour:"#1f5fae",lit:true}}])('"PingFang TC","Noto Sans TC",sans-serif');
// Four trades that have little in common, and what is odd about each front.
const SHOPS=[{width:6,head:2.8,bays:["glass",["door",1.7],"glass"],sells:"clothes",figures:4,fascia:{height:.8,under:"spots"},lamps:"spots",light:"warm",flooring:"wood",floorColour:"#a88a66"},
  {width:5,head:2.6,floor:.3,setback:.7,bays:["glass",["open",1.6],"glass"],sells:"medicine",header:"#d9622c",cards:"#ef8b2c",lamps:"tubes",light:"cool",frame:"#1f5fae",fascia:{height:.7,out:.25,colour:"#1f5fae"},sill:.2},
  {width:5,head:3,bays:["glass","glass",["door",1]],sells:"bags",sill:.4,transom:2.3,frame:"#b9bab8",base:"#2b2a29",wall:"#c9a27a",lamps:"pendants",light:"warm"},
  {width:4.5,head:2.7,frameWidth:0,bays:["glass",["door",1.6],"glass"],sells:"shoes",window:"cases",lamps:"panels",fascia:{height:.5,colour:"#e8e6e0"}},
  {width:5,head:2.7,bays:[["open",2],["glass",3]],grid:[2,1],sells:"nothing",lit:true,lamps:"tubes",own:[{what:"shelves",on:"back",at:[.6,.1],size:[3.4,2.2],sells:"medicine",tones:["#e9eef0","#2f3a5c","#d9b98a"],rows:7},{what:"shelves",on:"left",at:[2,.1],size:[2.6,2],sells:"bags",tones:["#2a2422","#b98d5e"]},{what:"rail",on:"floor",at:[1.2,1.4],size:[1.4,.95],tones:["#23262b","#8a93a0"]},
    {what:"box",at:[-1.6,1.2],size:[.6,.9,.5],colour:"#b0242c"},{what:"panel",on:"glass",at:[.4,2.3],size:[.4,.3],colour:"#ee8a2a"},{what:"panel",on:"glass",at:[1.4,2.3],size:[.4,.3],colour:"#ee8a2a"},{what:"panel",on:"back",at:[.6,2.5],size:[3,.3],colour:"#f4f1e8",lit:true,out:.5}]}],
  MORE=[["books","table","pendants","warm"],["jewels","cases","spots","warm"],["phones","nothing","panels","cool"],["food","nothing","pendants","warm"],["drinks","nothing","tubes","cool"],["cosmetics","blocks","spots","neutral"]].map(([sells,window,lamps,light])=>({width:4.4,head:2.7,bays:["glass",["door",1.6]],sells,window,lamps,light,fascia:{height:.5}}));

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
  // Every garden plant once, on the shared paving, with a person's height for scale.
  garden:(eye,look,fov)=>`(()=>{${renderer}
    const {canvas,renderer,scene,key}=stage(1900,1000);scene.background=new T.Color("#c3d2d8");
    const hk=window.makeHKFinishes(scene,undefined),street=P.street({hk}),floor=new T.Mesh(new T.PlaneGeometry(90,60).rotateX(-Math.PI/2),street.paving(0x9b9790,[.42,.75]));floor.receiveShadow=true;scene.add(floor);
    const g=new T.Group(),k=P.garden({group:g,seed:"gallery"});scene.add(g);
    k.norfolk(-19,0,-6,13,{age:.2,seed:1});k.norfolk(-13.5,0,-7,16,{age:1,seed:2});k.hoopPine(-7,0,-7,15,{seed:3});
    ["airy","big","feather","olive","slim"].forEach((kind,i)=>k.broadleaf(-1+i*4.6,0,-6-(i%2)*1.5,[5.5,6,6.5,5,4.6][i],{kind,seed:i,base:.25}));
    k.broadleaf(-4,0,1.6,1.3,{kind:"shrub",spread:1.5,base:.05,seed:8,stems:3});k.bottleTree(20.5,0,-5,5,{seed:4});
    ["white","blue","foxglove","hydrangea","orange","grass"].forEach((n,i)=>{for(let j=0;j<7;j++)k.clump(-1.6+i*1.5+(j%3)*.36,0,1.4+(j%4)*.3,n,.62,{seed:j});});
    k.fern(9.2,0,1.8,1.1,{seed:1});k.fern(12.4,0,1.2,1.5,{seed:2,trunk:1.4,fronds:13});
    const r=k.near("dome"),n=new T.Vector3();for(let i=0;i<620;i++){const y=1-(i+.5)/620,a=i*2.399963,q=Math.sqrt(1-y*y);n.set(Math.cos(a)*q,y,Math.sin(a)*q);k.clip(new T.Vector3(-7+n.x*.95,n.y*.8,1.8+n.z*.95),n.clone(),.3,.55+.5*y,r,r()<.2?1:0);}
    k.plant("gallery");
    const man=new T.Mesh(new T.CapsuleGeometry(.2,1.3,4,12).translate(0,.85,0),new T.MeshStandardMaterial({color:0x6d7f8c}));man.position.set(-9.6,0,1.8);scene.add(man);shadows(g);shadows(man);
    fitShadow(key,new T.Box3().setFromObject(g));
    const camera=new T.PerspectiveCamera(${fov},1.9,.1,400);camera.position.set(${eye});camera.lookAt(${look});renderer.render(scene,camera);return canvas.toDataURL();})()`,
  // The site planting: every tree and palm once, shrubs and a bed in front, a person for scale.
  grove:(eye,look,fov,detail)=>`(()=>{${renderer}
    const {canvas,renderer,scene,key}=stage(1900,1000);scene.background=new T.Color("#c3d2d8");
    const floor=new T.Mesh(new T.PlaneGeometry(160,120).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0x8d8a82,roughness:.95}));floor.receiveShadow=true;scene.add(floor);
    const g=new T.Group(),k=P.grove({group:g,seed:"gallery"},${JSON.stringify(detail)});scene.add(g);
    [["camphor",11],["acacia",8.5],["flame",8],["terminalia",11],["paperbark",12],["veteran",11],["slender",12],["roadside",14],["melaleuca",14]].forEach(([kind,h],i)=>k.tree(-34+i*11.5,0,-9,h,{kind,seed:i}));
    [["royal",10],["royal",11.5],["fan",6],["fan",4.5],["date",7]].forEach(([kind,h],i)=>k.palm(-19+i*8.5,0,-1,h,{kind,seed:i}));
    k.shrubs([[-22,0,5],[-13,0,5.4]],{height:1.1,seed:1});k.shrubs([[-11,0,5],[-5,0,5.2]],{kind:"purple",height:.8,seed:2});k.shrubs([[-3,0,5],[4,0,5]],{kind:"light",height:1.5,width:1.8,seed:3});k.shrubs([[6,0,5],[12,0,5.3]],{kind:"striped",height:.7,seed:4});
    k.cover([[-4,7],[6,7],[8,9.4],[-3,9.6]],{seed:5});k.cover([[9,7],[15,7],[15,9],[9,9.4]],{kind:"dark",seed:6});
    k.plant("gallery");
    const man=new T.Mesh(new T.CapsuleGeometry(.2,1.3,4,12).translate(0,.85,0),new T.MeshStandardMaterial({color:0x6d7f8c}));man.position.set(-1.6,0,3);scene.add(man);shadows(g);shadows(man);
    fitShadow(key,new T.Box3().setFromObject(g));
    const camera=new T.PerspectiveCamera(${fov},1.9,.1,600);camera.position.set(${eye});camera.lookAt(${look});renderer.render(scene,camera);return canvas.toDataURL();})()`,
  // The street materials on simple shapes: a steel shell and column, panels, a mirror ball, granite and the pavings.
  materials:(eye,look,fov)=>`(()=>{${renderer}
    const {canvas,renderer,scene,key}=stage(1900,1000);scene.background=new T.Color("#c3d2d8");
    const hk=window.makeHKFinishes(scene,undefined),s=P.street({hk}),put=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;scene.add(o);return o;};
    const metres=(g,u,v)=>{const a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,a.getX(i)*u,(a.getY(i)-.5)*v);return g;},flat=(w,d)=>metres(new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),w,d);
    put(flat(30,30),s.paving(0x9b9790,[.42,.75]),-9,0,-4);put(flat(12,14),s.setts("sett",0x7b7a77,[.24,.14],{jitter:.45}),12,.01,-6);put(flat(3,14),s.setts("cobble",0x5b5a58,[.105,.1],{jitter:.35,vary:.45,gap:.012}),7.5,.02,-6);
    put(new T.RingGeometry(.4,3.4,72).rotateX(-Math.PI/2),s.setts("ring",0x7d7c79,[.23,.15],{circle:[12,-3],layer:3}),12,.03,-3);
    put(metres(new T.CapsuleGeometry(1.1,9,16,64).rotateZ(Math.PI/2),7,9.2),s.sheets("shell",2.2,[.98]),-4,4.4,-8);
    put(metres(new T.CylinderGeometry(.6,.6,4,48,1,true),3.8,4),s.sheets("column",9),-6.5,2,-7.4);put(metres(new T.CylinderGeometry(.6,.6,4,48,1,true),3.8,4),s.sheets("dark",9,[],{tint:[.24,.25,.265],blur:.2}),-1.5,2,-7.4);
    put(new T.SphereGeometry(.9,64,40),s.steel(new T.MeshStandardMaterial({color:0x2c2e30,metalness:.8,roughness:.2}),{blur:.02,wave:.01,tint:[.75,.75,.75]}),2.4,.95,-3.2);
    put(new T.BoxGeometry(3,.9,1.2),s.granite(),-3.6,.45,-2.4);
    fitShadow(key,new T.Box3(new T.Vector3(-10,0,-12),new T.Vector3(16,6,2)));
    const camera=new T.PerspectiveCamera(${fov},1.9,.1,400);camera.position.set(${eye});camera.lookAt(${look});renderer.render(scene,camera);return canvas.toDataURL();})()`,
  // A road corner with every piece of roadside furniture, on its asphalt and bricks. Another seed, another street.
  roadside:(eye,look,fov,seed="gallery")=>`(()=>{${renderer}
    const {canvas,renderer,scene,key}=stage(1900,1000);scene.background=new T.Color("#c3d2d8");
    const hk=window.makeHKFinishes(scene,undefined),g=new T.Group(),k=P.roadside({hk,group:g,seed:"${seed}"});scene.add(g);
    const slab=(m,x0,z0,x1,z1,y)=>{const o=new T.Mesh(new T.BoxGeometry(x1-x0,.3,z1-z0),m);o.position.set((x0+x1)/2,y-.15,(z0+z1)/2);o.receiveShadow=true;scene.add(o);};
    slab(k.asphalt({along:"x"}),-30,-7,30,3,0);slab(k.bricks(),-30,3,30,12,.14);slab(k.bricks({from:[.19,.128,.098],to:[.142,.1,.08],turn:true}),-30,-16,30,-7,.14);
    for(const d of [2.4,2.62])k.line([[-30,d],[30,d]],{color:"yellow"});k.line([[-30,-2],[4,-2]],{dash:2,gap:4});for(let i=0;i<8;i++)k.line([[8,-6.4+i*1.15],[11,-6.4+i*1.15]],{width:.58});
    k.rail([[-12,3.4],[6,3.4]],{y:.14});k.signal(7.2,3.5,Math.PI,{y:.14});k.signal(12,-7.6,0,{y:.14,show:"green"});k.lamp(-6,3.8,Math.PI,{y:.14});k.lamp(14,-7.8,0,{y:.14});
    k.hydrant(-1,4.6,{y:.14});k.hydrant(13.4,4.4,{y:.14,color:"yellow"});k.bin(1.6,4.8,Math.PI,{y:.14});k.tactile(8,3.3,{y:.14,count:8});k.tactile(8,-7.3,{y:.14,count:8});
    for(const x of [-9,-1,5])k.cover(x,-4.5+x*.2);for(const x of [-10,-3,4])k.grate(x,2.86);k.cover(3,6,{y:.14,size:.6});
    const wall=new T.Mesh(new T.BoxGeometry(24,7,1),new T.MeshStandardMaterial({color:0xb7a48e,roughness:.9}));wall.position.set(-6,3.5,-16);wall.receiveShadow=true;scene.add(wall);for(let i=0;i<12;i++)k.floodlight(-16+i*1.7,4.2,-15.5,0);
    k.finish();const man=new T.Mesh(new T.CapsuleGeometry(.2,1.3,4,12).translate(0,.99,0),new T.MeshStandardMaterial({color:0x6d7f8c}));man.position.set(4.2,0,5);scene.add(man);shadows(man);
    fitShadow(key,new T.Box3(new T.Vector3(-18,0,-17),new T.Vector3(18,9,9)));
    const camera=new T.PerspectiveCamera(${fov},1.9,.1,400);camera.position.set(${eye});camera.lookAt(${look});renderer.render(scene,camera);return canvas.toDataURL();})()`,
  // Escalators between two floors, with the upper floor cut open as their plan says. A figure of 1.7 m stands below.
  escalator:(options,eye,look,fov=50)=>`(()=>{${renderer}
    const {canvas,renderer,scene,key}=stage(1900,1000);scene.background=new T.Color("#c3d2d8");
    const hk=window.makeHKFinishes(scene,undefined),s=P.street({hk}),o=${JSON.stringify(options)},p=P.escalator.plan(o),e=P.escalator({hk,...o});scene.add(e);
    const slab=(x0,x1,z0,z1,y,m)=>{const b=new T.Mesh(new T.BoxGeometry(x1-x0,.3,z1-z0),m);b.position.set((x0+x1)/2,y-.15,(z0+z1)/2);b.castShadow=b.receiveShadow=true;scene.add(b);};
    const stone=s.paving(0x9b9790,[.6,.6],0),[from]=p.opening(.3),w=p.width/2,far=p.end+7;
    // The lower floor stops at the plates and is open over the pit; the upper one begins behind its plates.
    for(const [y,x0,x1,a,b] of [[0,-8,far,p.start,p.breaks[0]+1],[p.rise,from-1,far,from-1,p.end]]){slab(x0,a,-w-5,w+5,y,stone);slab(b,x1,-w-5,w+5,y,stone);slab(a,b,-w-5,-w-.02,y,stone);slab(a,b,w+.02,w+5,y,stone);}
    const man=new T.Mesh(new T.CapsuleGeometry(.2,1.3,4,12).translate(0,.85,0),new T.MeshStandardMaterial({color:0x6d7f8c}));man.position.set(-.4,0,w+1.3);man.castShadow=true;scene.add(man);
    fitShadow(key,new T.Box3().setFromObject(e));
    const camera=new T.PerspectiveCamera(${fov},1.9,.05,300);camera.position.set(${eye});camera.lookAt(${look});renderer.render(scene,camera);return canvas.toDataURL();})()`,
  // Each run on a floor or a flight of its own.
  railing:(runs,eye,look,fov=50,detail)=>`(()=>{${renderer}
    const {canvas,renderer,scene,key}=stage(1900,1000);scene.background=new T.Color("#c3d2d8");
    const hk=window.makeHKFinishes(scene,undefined),rail=P.railing({hk,seed:"gallery"},${JSON.stringify(detail)}),list=${JSON.stringify(runs)},stone=new T.MeshStandardMaterial({color:0xa89f92,roughness:.8});
    const block=(x0,x1,y0,y1,z0,z1,m=stone)=>{const b=new T.Mesh(new T.BoxGeometry(x1-x0,y1-y0,z1-z0),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);b.castShadow=b.receiveShadow=true;scene.add(b);};
    for(const o of list){const p=rail(o);for(const g of p.legs){const z=g.a[2],[x0,x1]=[g.a[0],g.b[0]];for(let i=1;i<g.n;i++)block(x0+(x1-x0)*i/g.n,x1,g.a[1],g.b[1]*i/g.n,z-1.4,z+.2);if(!g.n&&g.a[1]>.1||g.n)block(g.n?x1:x0,g.n?x1+.3:x1,0,g.b[1],z-1.4,z+.2);}}
    const all=rail.finish(scene);window.lastProp=all.reduce((t,m)=>t+m.geometry.index.count/3,0);block(-20,36,-.3,0,-14,16,P.street({hk}).paving(0x9b9790,[.6,.6],0));fitShadow(key,new T.Box3(new T.Vector3(-1,0,-3),new T.Vector3(16,3,7)));
    const camera=new T.PerspectiveCamera(${fov},1.9,.05,300);camera.position.set(${eye});camera.lookAt(${look});renderer.render(scene,camera);return canvas.toDataURL();})()`,
  // Letters on a stone wall.
  lettering:(lines,eye,look,fov=50,detail)=>`(()=>{${renderer}
    const {canvas,renderer,scene,key}=stage(1900,1000);scene.background=new T.Color("#c3d2d8");
    const hk=window.makeHKFinishes(scene,undefined),letters=P.lettering({hk,seed:"gallery"},${JSON.stringify(detail)});for(const o of ${JSON.stringify(lines)})letters(o);const all=letters.finish(scene);window.lastProp=all.reduce((t,m)=>t+m.geometry.index.count/3,0);
    const wall=new T.Mesh(new T.BoxGeometry(20,6,.4),new T.MeshStandardMaterial({color:0xbdb2a2,roughness:.8}));wall.position.set(3,3,-.2);wall.receiveShadow=true;scene.add(wall);fitShadow(key,new T.Box3(new T.Vector3(-4,1,-1),new T.Vector3(10,5,1)));
    const camera=new T.PerspectiveCamera(${fov},1.9,.05,300);camera.position.set(${eye});camera.lookAt(${look});renderer.render(scene,camera);return canvas.toDataURL();})()`,
  // Shops side by side in a plain wall, 0.8 m of it between them, with a figure of 1.7 m on the pavement.
  shopfront:(shops,eye,look,fov=50,detail)=>`(()=>{${renderer}
    const {canvas,renderer,scene,key}=stage(1900,1000);scene.background=new T.Color("#c3d2d8");
    const hk=window.makeHKFinishes(scene,undefined),set=P.shopfront({hk,seed:"gallery"},${JSON.stringify(detail)}),list=${JSON.stringify(shops)},stone=new T.MeshStandardMaterial({color:0xa89f92,roughness:.8});
    const block=(x0,x1,y0,y1,z0,z1,m=stone)=>{const b=new T.Mesh(new T.BoxGeometry(x1-x0,y1-y0,z1-z0),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);b.castShadow=b.receiveShadow=true;scene.add(b);};
    let x=0;for(const o of list){block(x-.8,x,0,5,-.3,0);const p=set({...o,at:[x+o.width/2,0,0]});block(x,x+o.width,o.head,5,-.3,0);x+=o.width+.8;}block(x-.8,x,0,5,-.3,0);const all=set.finish(scene);window.lastProp=all.reduce((t,m)=>t+m.geometry.index.count/3,0);
    block(-20,x+20,-.3,0,-12,14,P.street({hk}).paving(0x9b9790,[.6,.6],0));const man=new T.Mesh(new T.CapsuleGeometry(.2,1.3,4,12).translate(0,.85,0),new T.MeshStandardMaterial({color:0x6d7f8c}));man.position.set(-.4,0,.6);man.castShadow=true;scene.add(man);
    fitShadow(key,new T.Box3(new T.Vector3(-1,0,-1),new T.Vector3(x,5,3)));
    const camera=new T.PerspectiveCamera(${fov},1.9,.05,300);camera.position.set(${eye});camera.lookAt(${look});renderer.render(scene,camera);return canvas.toDataURL();})()`,
  // Ground that dissolves into the map: a road round a corner, and a brick apron all round a building.
  fade:`(()=>{${renderer}
    const {canvas,renderer,scene,key}=stage(1900,1000);scene.background=new T.Color("#c3d2d8");
    const hk=window.makeHKFinishes(scene,undefined),g=new T.Group(),k=P.roadside({hk,group:g,seed:"fade"});scene.add(g);
    const land=new T.Mesh(new T.PlaneGeometry(200,200).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:"#d9ddd6",roughness:1}));land.receiveShadow=true;scene.add(land);
    const kerb=[[-24,8],[2,8],[6,7.4],[9.2,5.2],[11,2],[11.4,-2],[11.4,-24]];
    k.fade(kerb,{y:.02,side:1,width:9,out:4,ends:9});k.line([[-14,12.4],[1,12.4]],{y:.02,dash:2,gap:4});
    k.fade([[-12,-10],[4,-10],[4,2],[-12,2]],{surface:"bricks",y:.03,side:-1,width:4.4,out:2.6,closed:true});k.finish();
    const b=new T.Mesh(new T.BoxGeometry(16,7,12),new T.MeshStandardMaterial({color:0xb7a48e,roughness:.9}));b.position.set(-4,3.5,-4);scene.add(b);shadows(b);
    fitShadow(key,new T.Box3(new T.Vector3(-20,0,-20),new T.Vector3(20,9,20)));
    const camera=new T.PerspectiveCamera(46,1.9,.1,400);camera.position.set(26,17,34);camera.lookAt(0,0,2);renderer.render(scene,camera);return canvas.toDataURL();})()`,
  // Minibuses on asphalt. buses: [options, x, z, turn].
  minibus:(buses,position,target,fov=34)=>pages.taxi(buses,position,target,fov).replace("P.taxi(","P.minibus("),
  minibusGrid:detail=>pages.taxiGrid(detail).replace("P.taxi(","P.minibus(").replace("prop.livery","prop.roof"),
  tram:(cars,position,target,fov=34)=>pages.taxi(cars,position,target,fov).replace("P.taxi(","P.tram("),
  tramGrid:detail=>pages.taxiGrid(detail).replace("P.taxi(","P.tram(").replace("prop.livery","prop.number"),
  // Ferries on still, dark-green water. boats: [options, x, z, turn].
  ferry:(boats,eye,look,fov=30)=>`(()=>{${renderer}
    const {canvas,renderer,scene,key}=stage(1900,1000);scene.background=new T.Color("#b9c9d2");
    const sea=new T.Mesh(new T.PlaneGeometry(900,900).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0x2f4a45,roughness:.35}));sea.receiveShadow=true;scene.add(sea);
    const all=new T.Group();for(const [o,x,z,turn=0] of ${JSON.stringify(boats)}){const b=P.ferry(o,o.detail);b.position.set(x,0,z);b.rotation.y=turn;all.add(b);}scene.add(all);shadows(all);
    fitShadow(key,new T.Box3().setFromObject(all));
    const camera=new T.PerspectiveCamera(${fov},1.9,.1,1500);camera.position.set(${eye});camera.lookAt(${look});renderer.render(scene,camera);return canvas.toDataURL();})()`,
  // Walls of windows with rooms behind them. rows: [kind, across, up, width, height, wall colour, frame colour].
  rooms:(kind,eye,look,fov=40,night=0,over={})=>`(()=>{${renderer}
    const NIGHT=${night},{canvas,renderer,scene,key}=stage(1900,1000,{night:NIGHT>0});scene.background=new T.Color(NIGHT?"#0b1220":"#c3d2d8");scene.add(ground(120));
    const hk=window.makeHKFinishes(scene,undefined),rooms=P.rooms({hk}),g=new T.Group();scene.add(g);if(NIGHT)hk.strength.value=.2;rooms.night.value=NIGHT;
    const glass=new T.MeshStandardMaterial({color:0x6f8088,roughness:.12}),spec={home:[7,5,1.5,1.35,.95,.85,1.75,"#c9bfae","#dfe0dc"],hotel:[6,5,2.6,2,.55,.5,.7,"#d6d2c8","#54504a"],office:[8,5,2.9,2.5,.5,.16,1.1,"#8d979c","#4c5357"],shop:[4,1,4.6,3.1,.15,.35,.9,"#7b6b5c","#3a3633"],hall:[5,1,1.8,3,.2,1.5,1.5,"#8c5b47","#3b2418"]}[${JSON.stringify(kind)}];
    const [nx,ny,w,h,sill,gx,gy,wallColor,frameColor]=spec,wall=new T.MeshStandardMaterial({color:wallColor,roughness:.9}),trim=new T.MeshStandardMaterial({color:frameColor,roughness:.5}),panes=[],bars=[],walls=[];
    const W=nx*(w+gx)+gx,H=ny*(h+gy)+sill,box=(a,x0,x1,y0,y1,z0,z1)=>a.push(new T.BoxGeometry(x1-x0,y1-y0,z1-z0).translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));
    for(let j=0;j<ny;j++){const y=sill+j*(h+gy);box(walls,-W/2,W/2,j?y-gy:0,y,-.6,0);for(let i=0;i<nx;i++){const x=-W/2+gx+i*(w+gx);
      const leaves=w>2.4?2:kind0()?2:1;for(let k=0;k<leaves;k++)panes.push(new T.PlaneGeometry(w/leaves-.05,h).translate(x+w*(k+.5)/leaves,y+h/2,-.16));
      for(let k=0;k<=leaves;k++)box(bars,x+w*k/leaves-.03,x+w*k/leaves+.03,y,y+h,-.2,-.12);box(bars,x,x+w,y,y+.06,-.2,-.1);box(bars,x,x+w,y+h-.06,y+h,-.2,-.12);}}
    box(walls,-W/2,W/2,H-gy,H+.5,-.6,0);for(let i=0;i<=nx;i++){const x=-W/2+i*(w+gx);box(walls,x,x+gx,0,H,-.6,0);}
    function join(list){const all=list.map(x=>x.toNonIndexed()),out=new T.BufferGeometry();for(const [name,n] of [["position",3],["normal",3],["uv",2]]){const data=[];for(const x of all)for(const v of x.attributes[name].array)data.push(v);out.setAttribute(name,new T.Float32BufferAttribute(data,n));}return out;}
    function kind0(){return ${JSON.stringify(kind)}==="home";}
    for(const [list,m] of [[walls,wall],[bars,trim],[panes,glass]]){const o=new T.Mesh(join(list),m);g.add(o);}
    rooms(glass,${JSON.stringify(kind)},${JSON.stringify(over)});rooms.finish(scene);shadows(g);fitShadow(key,new T.Box3().setFromObject(g));
    const camera=new T.PerspectiveCamera(${fov},1.9,.1,400);camera.position.set(${eye});camera.lookAt(${look});renderer.render(scene,camera);return canvas.toDataURL();})()`,
  // Taxis on asphalt. cars: [options, x, z, turn].
  taxi:(cars,position,target,fov=34)=>`(()=>{${renderer}
    const {canvas,renderer,scene,key}=stage(1600,1000);scene.background=new T.Color("#bccbd2");
    const land=ground(120,"#ffffff");land.material.map=road();land.material.map.repeat.set(40,40);scene.add(land);const all=new T.Group();
    for(const [o,x,z,turn] of ${JSON.stringify(cars)}){const c=P.taxi(o,o.detail);c.position.set(x,0,z);c.rotation.y=turn||0;all.add(c);}
    all.traverse(o=>{if(o.isMesh&&!o.material.transparent&&o.name!=="prop_contact")o.castShadow=o.receiveShadow=true;});scene.add(all);
    fitShadow(key,new T.Box3().setFromObject(all));
    const camera=new T.PerspectiveCamera(${fov},1.6,.05,500);camera.position.set(${position});camera.lookAt(${target});return shoot(scene,renderer,canvas,camera);
  })()`,
  taxiGrid:detail=>`(()=>{${renderer}
    return grid((seed,detail)=>P.taxi({seed},detail),${JSON.stringify(detail)},{azimuth:.75,elevation:.2,margin:.8,caption:(p,s)=>"seed "+s+" · "+p.userData.prop.livery+" · "+P.triangles(p).toLocaleString()+" tris"});
  })()`,
  topiaryClose:`(()=>{${renderer}
    return grid((seed,detail)=>P.topiary({form:"tree",seed,bed:["none","square","round"][seed%3]},detail),undefined,{elevation:.1,margin:.8,caption:(p,s)=>{const d=p.userData.prop;
      return "seed "+s+" · "+d.height.toFixed(1)+" m tall, "+d.spread.toFixed(1)+" m wide · "+d.stems+" stem · "+P.triangles(p).toLocaleString()+" tris";}});
  })()`,
  topiaryFar:`(()=>{${renderer}
    return grid((seed,detail)=>P.topiary({form:"tree",seed,bed:["none","square","round"][seed%3]},detail),"map",{elevation:.5,margin:.8,caption:(p,s)=>"seed "+s+" · map · "+P.triangles(p)+" tris"});
  })()`,
  potClose:`(()=>{${renderer}
    return grid((seed,detail)=>P.topiary({form:"pot",seed},detail),undefined,{elevation:.12,margin:.8,caption:(p,s)=>{const d=p.userData.prop;
      return "seed "+s+" · "+d.height.toFixed(2)+" m tall, "+d.spread.toFixed(2)+" m wide · "+P.triangles(p).toLocaleString()+" tris";}});
  })()`,
  potFar:`(()=>{${renderer}
    return grid((seed,detail)=>P.topiary({form:"pot",seed},detail),"map",{elevation:.5,margin:.8,caption:(p,s)=>"seed "+s+" · map · "+P.triangles(p)+" tris"});
  })()`,
  // A paved office plaza with a row of clipped trees either side of an entrance and a row of
  // potted balls, after a photograph of The Center (August 2022).
  topiaryPlaza:(eye,look,fov,{w=1800,h=1100,detail}={})=>`(()=>{${renderer}
    const {canvas,renderer:r,scene,key}=stage(${w},${h});
    scene.background=new T.Color("#ccd6db");
    const yard=new T.Mesh(new T.PlaneGeometry(160,160).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:paving(),roughness:.9}));
    yard.material.map.repeat.set(40,40);yard.receiveShadow=true;scene.add(yard);
    const wall=new T.Mesh(new T.BoxGeometry(60,12,1),new T.MeshStandardMaterial({color:"#6f7f7a",roughness:.6}));wall.position.set(0,6,-14);wall.receiveShadow=true;scene.add(wall);
    const detail=${JSON.stringify(detail)},put=(o,x,z)=>{const t=P.topiary(o,detail);t.position.set(x,0,z);shadows(t);scene.add(t);};
    [[-5.4,3],[-5.8,-2.5],[-5.4,-8],[5.6,2.6],[5.9,-3.4],[5.4,-8.6]].forEach(([x,z],i)=>put({form:"tree",seed:[7,5,8,10,3,11][i],bed:"square"},x,z));
    for(let i=0;i<5;i++)put({form:"pot",seed:i},-1.4+i*1.3,-6.4);
    fitShadow(key,new T.Box3(new T.Vector3(-10,0,-14),new T.Vector3(10,8,8)));
    const camera=new T.PerspectiveCamera(${fov},${w}/${h},.05,800);camera.position.set(${eye});camera.lookAt(${look});
    return shoot(scene,r,canvas,camera);
  })()`,
  topiaryTiers:`(()=>{${renderer}
    const W=1800,Hh=1100,out=document.createElement("canvas");out.width=W;out.height=Hh;const pen=out.getContext("2d");
    for(const [detail,dist,k] of [["map",50,0],[undefined,50,1],["map",120,2],[undefined,120,3]]){
      const {canvas,renderer:r,scene,key}=stage(W/2,Hh/2);scene.background=new T.Color("#c9d6dc");
      const yard=new T.Mesh(new T.PlaneGeometry(600,600).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:"#a09a90",roughness:.96}));yard.receiveShadow=true;scene.add(yard);
      for(let i=0;i<6;i++){const t=P.topiary({form:"tree",seed:i,bed:"square"},detail);t.position.set(-15+i*6,0,i%2*3);shadows(t);scene.add(t);}
      for(let i=0;i<8;i++){const t=P.topiary({form:"pot",seed:i},detail);t.position.set(-7+i*2,0,9);shadows(t);scene.add(t);}
      fitShadow(key,new T.Box3(new T.Vector3(-20,0,-6),new T.Vector3(20,8,12)));
      const camera=new T.PerspectiveCamera(30,W/Hh,.5,3000);camera.position.set(dist*.4,dist*.55,dist*.73);camera.lookAt(0,2,2);
      r.render(scene,camera);pen.drawImage(canvas,(k%2)*W/2,Math.floor(k/2)*Hh/2);
      label(pen,(detail?"遠景 map":"近景 close")+" · "+dist+" m",(k%2)*W/2+8,Math.floor(k/2)*Hh/2+8);
      r.dispose();r.forceContextLoss();
    }
    return out.toDataURL("image/png");
  })()`,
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
  // One banyan in a park lawn, seen from \`eye\` towards \`look\`, for the trunk, mid, whole-tree
  // and under-crown views.
  banyanView:(eye,look,fov,o)=>`(()=>{${renderer}
    const {canvas,renderer:r,scene,key}=stage(1800,1100);
    scene.background=new T.Color("#c9d6dc");
    const lawn=new T.Mesh(new T.PlaneGeometry(200,200).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:"#7d7a5e",roughness:.96}));
    lawn.receiveShadow=true;scene.add(lawn);
    const bed=new T.Mesh(new T.CylinderGeometry(5.5,5.6,.08,48),new T.MeshStandardMaterial({color:"#6b5a48",roughness:.98}));bed.position.y=.02;bed.receiveShadow=true;scene.add(bed);
    const tree=P.tree(${JSON.stringify(o)});shadows(tree);scene.add(tree);
    fitShadow(key,new T.Box3().setFromObject(tree));
    const camera=new T.PerspectiveCamera(${fov},1800/1100,.05,800);camera.position.set(${eye});camera.lookAt(${look});
    return shoot(scene,r,canvas,camera);
  })()`,
  // A Nathan Road-like pavement: granite kerb, paving, a row of banyans of one planting.
  avenue:`(()=>{${renderer}
    const {canvas,renderer:r,scene,key}=stage(1800,1100);
    scene.background=new T.Color("#c9d6dc");
    const tar=new T.Mesh(new T.PlaneGeometry(220,16).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:road(),roughness:.92}));
    tar.material.map.repeat.set(40,3);tar.receiveShadow=true;tar.position.z=2;scene.add(tar);
    const walk=new T.Mesh(new T.BoxGeometry(220,.15,9),new T.MeshStandardMaterial({map:paving(),roughness:.9}));walk.position.set(0,.075,-10.5);
    walk.material.map.repeat.set(110,5);walk.receiveShadow=true;scene.add(walk);
    const wall=new T.Mesh(new T.BoxGeometry(220,1.4,.6),new T.MeshStandardMaterial({color:"#9a948a",roughness:.9}));wall.position.set(0,.7,-15.3);wall.castShadow=wall.receiveShadow=true;scene.add(wall);
    for(let i=0;i<7;i++){
      const t=P.tree({species:"banyan",seed:100+i,height:11+(i%3)*1.5,form:i%2?"spreading":"lopsided"});
      t.position.set(-48+i*16,.15,-11.5);shadows(t);scene.add(t);
    }
    fitShadow(key,new T.Box3(new T.Vector3(-60,0,-25),new T.Vector3(60,18,8)));
    const camera=new T.PerspectiveCamera(50,1800/1100,.1,800);camera.position.set(30,1.65,-7.5);camera.lookAt(-10,5,-11.5);
    return shoot(scene,r,canvas,camera);
  })()`,
  // The same three trees as the map shows them (left) and as the close model (right), at the
  // distance where the atlas switches (about 120 m) and further out: the two must read alike.
  tiers:`(()=>{${renderer}
    const W=1800,Hh=1100,out=document.createElement("canvas");out.width=W;out.height=Hh;const pen=out.getContext("2d");
    const shots=[["map",120,0],[undefined,120,1],["map",320,2],[undefined,320,3]];
    for(const [detail,dist,k] of shots){
      const {canvas,renderer:r,scene,key}=stage(W/2,Hh/2);
      scene.background=new T.Color("#c9d6dc");
      const lawn=new T.Mesh(new T.PlaneGeometry(600,600).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:"#8a8676",roughness:.96}));lawn.receiveShadow=true;scene.add(lawn);
      [[0,0,3],[20,-6,8],[-18,5,12]].forEach(([x,z,seed])=>{const t=P.tree({species:"banyan",seed},detail);t.position.set(x,0,z);shadows(t);scene.add(t);});
      fitShadow(key,new T.Box3(new T.Vector3(-35,0,-25),new T.Vector3(35,18,25)));
      const camera=new T.PerspectiveCamera(30,W/Hh,.5,3000);
      camera.position.set(dist*.55,dist*.62,dist*.56);camera.lookAt(0,5,0);
      r.render(scene,camera);pen.drawImage(canvas,(k%2)*W/2,Math.floor(k/2)*Hh/2);
      label(pen,(detail?"遠景 map":"近景 close")+" · "+dist+" m",(k%2)*W/2+8,Math.floor(k/2)*Hh/2+8);
      r.dispose();r.forceContextLoss();
    }
    return out.toDataURL("image/png");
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
    if(!await page.waitFor("window.HK_LOADER&&window.THREE",20000)) throw new Error("The atlas page did not load.");
    // Props are not in the shared bundle; fetch every kind's close scripts, as a landmark would.
    await page.evaluate(`HK_LOADER.loadProps(Object.keys(HK_PROP_SCRIPTS),"close").then(()=>window.propsReady=true)`);
    if(!await page.waitFor("window.propsReady",20000)) throw new Error("The prop scripts did not load.");
    const big={species:"banyan",seed:12,height:13,aerialRoots:.9};
    const jobs=[["banyan-grid-close",pages.banyanClose],["banyan-grid-map",pages.banyanFar],["bus-grid-close",pages.busClose],["bus-grid-map",pages.busFar],
      ["scene-temple-banyans",pages.temple],
      ["banyan-trunk-3m",pages.banyanView("2.1,1.5,2.4","0,1.4,0",60,big)],
      ["banyan-mid-8m",pages.banyanView("5.5,1.6,6","0,3.6,0",62,big)],
      ["banyan-whole",pages.banyanView("21,4,25","0,6,0",45,big)],
      ["banyan-under-crown",pages.banyanView("3.2,1.6,-2.4","-2,9,2",72,big)],
      ["banyan-avenue",pages.avenue],["banyan-tiers",pages.tiers],
      ["bus-front",pages.busFront],["bus-citybus",pages.busCitybus],["bus-rear",pages.busRear],["bus-wheel",pages.busWheel],["bus-night",pages.busNight],
      ["topiary-grid-close",pages.topiaryClose],["topiary-grid-map",pages.topiaryFar],["pot-grid-close",pages.potClose],["pot-grid-map",pages.potFar],
      ["topiary-crown-3m",pages.topiaryPlaza("1.6,1.65,3.4","5.6,3.4,2",52)],
      ["topiary-stem-3m",pages.topiaryPlaza("3.2,1.5,4.6","5.6,1.1,2.6",50)],
      ["topiary-under",pages.topiaryPlaza("4.1,1.6,3.8","6,3.4,2.2",70)],
      ["topiary-tree-8m",pages.topiaryPlaza("-1,1.65,7.4","5.6,2.9,2.6",48)],
      ["topiary-pots-3m",pages.topiaryPlaza("1.2,1.5,-3.2","1.2,.75,-6.4",50)],
      ["topiary-plaza",pages.topiaryPlaza("1,1.6,12.5","0,4.4,-6",66,{w:1240,h:1100})],
      ["topiary-photo-right",pages.topiaryPlaza("1.6,1.6,10.4","3.2,3.5,0",56,{w:650,h:1290})],
      ["topiary-photo-left",pages.topiaryPlaza("-1.6,1.6,10","-4.6,3.3,0",56,{w:700,h:1400})],
      ["topiary-tiers",pages.topiaryTiers],
      ["garden-all",pages.garden("0,5.5,25","0,4.6,-4",52)],["garden-low",pages.garden("1,1.6,6.4","1,.7,0",70)],
      ["grove-all",pages.grove("0,4,33","0,5,-4",52)],["grove-map",pages.grove("0,4,33","0,5,-4",52,"map")],["grove-grown",pages.grove("52,1.7,10","52,6.6,-9",74)],["grove-peel",pages.grove("54.2,1.7,-5.6","58,2.9,-9",58)],["grove-tree",pages.grove("29,1.65,5","29,6.2,-9",66)],["grove-low",pages.grove("1,1.6,10.8","1.6,.6,4",66)],["grove-near",pages.grove("-29,1.65,-5.2","-33.5,7.6,-9",46)],["grove-crown",pages.grove("-14.5,6.5,6","-19,10.4,-1",42)],["grove-above",pages.grove("4,46,34","0,0,-2",42)],["grove-above-map",pages.grove("4,46,34","0,0,-2",42,"map")],["grove-palms",pages.grove("-15,1.65,8","-14,7,-1",66)],
      ["street-all",pages.materials("2,2.2,5.5","2,1.4,-5",68)],["street-near",pages.materials("-3.4,1.6,.8","-2.6,1.2,-5",64)],["street-setts",pages.materials("9.4,1.7,3","11,0,-3",60)],
      ["taxi-front",pages.taxi([[{seed:3,livery:"red",plate:"VV 9455"},0,0]],"5.0,1.45,3.5","0,.72,0")],["taxi-side",pages.taxi([[{seed:5,livery:"green",plate:"DA 6086"},0,0]],"1.5,1.5,-6.2","0,.72,0",42)],
      ["taxi-rear",pages.taxi([[{seed:4,livery:"red",plate:"KX 3816",seats:5},0,0]],"-4.4,1.7,-3.3","-.1,.72,0")],["taxi-rank",pages.taxi([[{seed:1,livery:"red"},0,0],[{seed:2,livery:"green"},0,3.2],[{seed:6,livery:"blue"},0,6.4]],"9,3.4,14","0,.6,3",32)],
      ["taxi-far",pages.taxi([[{seed:1,detail:"map"},0,0],[{seed:3,detail:"map"},0,3.2,3.14]],"6,2.6,9","0,.6,1.6",36)],["taxi-wheel",pages.taxi([[{seed:3,livery:"red"},0,0]],"3.4,.9,2.6","1.2,.6,.6",38)],["taxi-grid-map",pages.taxiGrid("map")],["taxi-grid",pages.taxiGrid()],
      ["minibus-front",pages.minibus([[{seed:3,roof:"red"},0,0]],"9.2,1.6,5.2","0,1.3,0",36)],["minibus-side",pages.minibus([[{seed:4,roof:"green",route:"22",to:["薄扶林花園","PFL GARDEN"]},0,0]],"6.5,1.8,-7.5","0,1.3,0",42)],["minibus-rear",pages.minibus([[{seed:5,roof:"green"},0,0]],"-7.6,1.9,-5","0,1.3,0",38)],
      ["minibus-far",pages.minibus([[{seed:1,roof:"red",detail:"map"},0,0],[{seed:2,roof:"green",detail:"map"},0,3.6,3.14]],"11,4,13","0,1.1,1.8",34)],["minibus-grid",pages.minibusGrid()],["minibus-grid-map",pages.minibusGrid("map")],
      ["ferry-lamma",pages.ferry([[{model:"lamma",name:["SEA STAR","海鈴"],dirt:.5},0,0]],"34,5.5,17","5,3.2,0",36)],["ferry-bay",pages.ferry([[{model:"bay",name:"DiscoveryBay 3",dirt:.4},0,0]],"24,5,36","1,4,0",42)],["ferry-swift",pages.ferry([[{model:"swift",dirt:.4},0,0]],"17,5,-38","-1,3.4,0",38)],
      ["ferry-jet-side",pages.ferry([[{model:"jet",hull:"red",dirt:.4},0,0]],"14,7,95","0,4.6,0",19)],["ferry-jet-bow",pages.ferry([[{model:"jet",hull:"blue",dirt:.4},0,0]],"52,10,30","6,3.6,0",30)],["ferry-jet-stern",pages.ferry([[{model:"jet",hull:"white",dirt:.4},0,0],[{model:"jet",hull:"red",dirt:.4},0,20]],"-50,13,50","-4,3,9",32)],["ferry-jet-far",pages.ferry([[{model:"jet",hull:"red",detail:"map"},0,0],[{model:"jet",hull:"blue",detail:"map"},0,18]],"50,16,75","2,3,8",27)],
      ["ferry-triple",pages.ferry([[{model:"triple",name:["XIN FEI","新飛"],dirt:.5},0,0]],"34,7,92","0,7,0",36)],["ferry-triple-bow",pages.ferry([[{model:"triple",name:["XIN FEI","新飛"],dirt:.5},0,0]],"58,5,22","18,7,0",42)],["ferry-stern",pages.ferry([[{model:"lamma"},0,0],[{model:"bay"},-2,16],[{model:"swift"},0,-14]],"-42,12,22","0,2,0",36)],["ferry-far",pages.ferry([[{model:"lamma",detail:"map"},0,0],[{model:"bay",detail:"map"},0,16],[{model:"swift",detail:"map"},0,-14],[{model:"triple",detail:"map"},0,-36]],"70,30,70","0,3,-6",36)],
      ["tram-front",pages.tram([[{seed:3,number:25,to:["跑馬地","Happy Valley"],wrap:null},0,0]],"25.4,1.92,12.3","3.95,2.56,1.57",13.9)],["tram-left",pages.tram([[{seed:4,number:157,to:["筲箕灣","Shau Kei Wan"],wrap:"#45214a"},0,0]],"10,2.1,-11.5","0,2.4,0",36)],["tram-rear",pages.tram([[{seed:6,number:41,to:["堅尼地城","Kennedy Town"],wrap:["#93b4ca","#dda513"]},0,0]],"-11.6,3,9","0,2.4,0",36)],
      ["tram-near",pages.tram([[{seed:3,number:25,wrap:null},0,0]],"7.6,1.7,2.4","3.6,1.6,.2",52)],["tram-truck",pages.tram([[{seed:3,number:25,wrap:null},0,0]],"2.4,1.3,5","0,.9,0",44)],["tram-far",pages.tram([[{seed:1,wrap:null,detail:"map"},0,0],[{seed:2,wrap:"#a81526",detail:"map"},0,4.4,3.14]],"16,6,18","0,2.2,2.2",32)],["tram-grid",pages.tramGrid()],["tram-grid-map",pages.tramGrid("map")],
      ["rooms-home",pages.rooms("home","5,6,15","0,7.5,0",48)],["rooms-home-near",pages.rooms("home","-1.2,1.7,3.4",".2,2.2,0",50)],["rooms-home-night",pages.rooms("home","5,6,15","0,7.5,0",48,1)],["rooms-hotel",pages.rooms("hotel","-6,5,15","0,6,0",46)],
      ["rooms-office",pages.rooms("office","9,5,17","0,8,0",50)],["rooms-shop",pages.rooms("shop","-3,1.7,7","1,1.7,0",56)],["rooms-hall",pages.rooms("hall","-2.4,1.7,6","0,1.7,0",56)],["rooms-far",pages.rooms("home","60,20,110","0,8,0",16)],
      ["ground-fade",pages.fade],["roadside-all",pages.roadside("2,3.2,13","0,1.2,-3",64)],["roadside-near",pages.roadside("3.2,1.65,7.2","7.4,1.3,1",62)],["roadside-seed",pages.roadside("2,3.2,13","0,1.2,-3",64,"other")],
      ["escalator-side",pages.escalator({rise:5,directions:"up"},"4.5,3.2,13","5.6,2.6,0",50)],["escalator-below",pages.escalator({rise:5,directions:"up"},"9.6,1.4,5.4","6.4,2.6,0",70)],
      ["escalator-foot",pages.escalator({rise:5,flights:2,directions:["up","down"],light:"skirt",border:false,steps:"#3a3b3d",panel:"#77706a"},"-3.6,1.65,2.2","2.5,1.5,0",56)],["escalator-top",pages.escalator({rise:5,flights:2,directions:["down","up"]},"13.6,6.65,.9","9.4,4.6,.9",60)],
      ["escalator-steps",pages.escalator({rise:12,light:"handrail"},"1.9,1.75,.1","5.4,2.6,0",62)],["escalator-panel",pages.escalator({rise:5,flights:2,balustrade:"panel"},"-4.2,2.3,3.4","2.5,1.4,0",50)],["escalator-panel-top",pages.escalator({rise:5,flights:2,balustrade:"panel"},"15,6.7,3","11.2,5.4,.4",50)],
      ["railing-row",pages.railing(RUNS,"7.5,3.4,12","7.5,.6,2",62)],["railing-near",pages.railing(RUNS,"4.4,1.7,2.4","5.2,.6,0",64)],["railing-stairs",pages.railing(RUNS,"5.6,1.8,7.6","5.6,1.2,4",72)],["railing-far",pages.railing(RUNS,"7.5,3.4,12","7.5,.6,2",62,"map")],
      ["lettering-row",pages.lettering(LINES,"3,2.6,8.6","3,3,0",50)],["lettering-near",pages.lettering(LINES,"-2.6,3.4,2.2","-1.2,3.7,0",56)],["lettering-boards",pages.lettering(LINES,"6.4,2.4,2.8","6.6,2.9,0",60)],["lettering-far",pages.lettering(LINES,"3,2.6,8.6","3,3,0",50,"map")],
      ["shopfront-row",pages.shopfront(SHOPS,"12,1.7,10.5","11.6,1.9,0",82)],["shopfront-near",pages.shopfront(SHOPS,"2.2,1.6,3.4","3.4,1.5,-1.4",66)],["shopfront-steps",pages.shopfront(SHOPS,"8.6,1.6,3.2","9.6,1.5,-1.4",66)],["shopfront-bags",pages.shopfront(SHOPS,"14.4,1.6,2.8","15.6,1.5,-1.4",66)],["shopfront-cases",pages.shopfront(SHOPS,"20.6,1.6,2.6","21.2,1.4,-1.4",66)],
      ["shopfront-own",pages.shopfront(SHOPS,"25.6,1.6,3.4","26.4,1.5,-1.4",70)],["shopfront-more",pages.shopfront(MORE,"15.6,1.7,13","15.4,1.8,0",80)],["shopfront-books",pages.shopfront(MORE,"5,1.6,3.4","4.6,1.5,-1.4",84)],["shopfront-food",pages.shopfront(MORE,"15.4,1.6,3.4","15,1.5,-1.4",84)],["shopfront-drinks",pages.shopfront(MORE,"26,1.6,3.4","25.4,1.5,-1.4",84)],["shopfront-far",pages.shopfront(SHOPS,"12,1.7,10.5","11.6,1.9,0",82,"map")],
      ["scene-street-day",pages.street(false)],["scene-street-night",pages.street(true)]];
    const only=process.argv.slice(4);
    for(const [name,code] of jobs.filter(([name])=>!only.length||only.some(part=>name.includes(part)))){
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
  const ctx=await atlasContext();
  await ctx.HK_LOADER.loadProps(Object.keys(ctx.HK_PROP_SCRIPTS),"close");
  const P=ctx.HK_PROPS;
  for(const [kind,make] of [["banyan",(seed,d)=>P.tree({species:"banyan",seed},d)],["bus",(seed,d)=>P.bus({seed},d)],["tram",(seed,d)=>P.tram({seed},d)],["ferry",(seed,d)=>P.ferry({seed},d)],
    ["topiary",(seed,d)=>P.topiary({form:"tree",seed,bed:"square"},d)],["pot",(seed,d)=>P.topiary({form:"pot",seed},d)]]){
    for(const detail of ["map",undefined]){
      const counts=Array.from({length:12},(_,seed)=>P.triangles(make(seed,detail)));
      console.log(`${kind.padEnd(7)} ${(detail??"close").padEnd(6)} triangles min ${Math.min(...counts)}  max ${Math.max(...counts)}`);
    }
  }
}

// Blender scripts that write a prop's data: [script, committed outputs]. A script with one
// output is given a file name; one with several is given a folder and writes them all there.
export const rebuilt=[
  ["studio/tools/banyan-trunks.py",["src/shared/props/tree-trunks.js"]],
  ["studio/tools/hk-bus.py",["src/shared/props/bus.js","src/shared/props/bus-shell.js","src/shared/props/bus-parts.js","src/shared/props/bus-gear.js"]],
];
async function rebuild(){
  const blender=process.env.BLENDER_BIN||"blender",dir=await mkdtemp(path.join(os.tmpdir(),"props-"));
  try{
    for(const [script,outputs] of rebuilt){
      const target=outputs.length===1?path.join(dir,path.basename(outputs[0])):dir;
      console.log(`${script} -> ${outputs.join(", ")}`);
      execFileSync(blender,["-b","--factory-startup","--python-exit-code","1","-P",path.join(root,script),"--",target],{stdio:["ignore","ignore","inherit"]});
      for(const output of outputs){
        const same=(await readFile(path.join(dir,path.basename(output)),"utf8")).replace(/\r\n/g,"\n")===(await readFile(path.join(root,output),"utf8")).replace(/\r\n/g,"\n");
        console.log(same?`  identical ${path.basename(output)}`:`  DIFFERS ${path.basename(output)}: the committed file was not made by this script, or the script changed without regenerating it.`);
        if(!same) process.exitCode=1;
      }
    }
  }finally{await rm(dir,{recursive:true,force:true});}
}

if(command==="gallery") await gallery();
else if(command==="count") await count();
else if(command==="rebuild") await rebuild();
else{console.log("Usage: npm run props -- gallery [folder] [names...] | count | rebuild");process.exitCode=1;}
