/* Hong Kong Observation Wheel (香港摩天輪), 33 Man Kwong Street, Central Harbourfront.
 * Metres along the rim plane, registered to OSM way 323202868 (heading 70.27°, height 60 m)
 * and Harbourfront Commission deck drawings. Negative Z points seaward toward Central Piers 9 & 10.
 * Glossy carmine-red lacquered gondolas with reflective aqua glass, full 21-spoke steel wheel
 * truss, crisp crimson/white AIA hub badge, Classic Carousel, AIA Vitality Park with hk.spray
 * foliage, vaulted Central Piers 9 & 10, and luminous Victoria Harbour night display follow
 * 2019–2026 Wikimedia Commons photographs and manufacturer specifications.
 */
window.buildObservationWheel=function buildObservationWheel(detail) {
  const T=window.THREE,root=new T.Group();
  root.name="hong_kong_observation_wheel";
  const hk=window.makeHKFinishes(root,detail),{far,atlas}=hk;
  const staticMap=far||atlas;
  const v=(x,y,z)=>new T.Vector3(x,y,z),{lerp,clamp}=T.MathUtils,PI=Math.PI,TAU=2*PI;
  const group=(name,p=root)=>{const g=new T.Group();g.name=name;p.add(g);return g;};

  const axisY=31.03,outerR=28.77,pivotR=28.62,spanZ=1.59,cabins=42;
  const frame=group("wheel_six_support_legs"),hub=group("wheel_fixed_hub_and_bearings");
  const rotor=group("wheel_rotating_twin_rim"),carriage=group("wheel_self_levelling_gondolas");
  const station=group("wheel_boarding_deck"),queue=group("wheel_queue_and_ticket_kiosks");
  const park=group("wheel_vitality_park"),landscape=group("wheel_waterfront_context");
  const sea=group("wheel_studio_harbour",landscape),quay=group("wheel_central_piers",landscape);
  const night=group("wheel_led_night_display"),rotorLighting=group("wheel_rim_leds",rotor);

  const cube=new T.BoxGeometry();
  const tube=new T.CylinderGeometry(1,1,1,far?7:10);
  const round=new T.CylinderGeometry(1,1,1,far?20:36);
  const leaf=new T.IcosahedronGeometry(1,1),seedLeaf=new T.IcosahedronGeometry(1,0);
  const sprayA=far?seedLeaf:hk.spray(521,30),sprayB=far?seedLeaf:hk.spray(677,28);
  const shim=new T.Object3D(),UP=v(0,1,0),FORWARD=v(0,0,1);
  const instances=new Map(),panels=new Map();
  let seed=20141205;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const std=(color,roughness=.79,more={})=>new T.MeshStandardMaterial({color,roughness,...more});

  function canvasMap(w,h,paint,repeat=false){
    const canvas=document.createElement("canvas");
    canvas.width=w;canvas.height=h;paint(canvas.getContext("2d"),w,h);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=far?2:8;
    if(repeat)map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  function grain(base,joint,rows,variation=17){
    const sz=far?192:384,sc=sz/384;
    return canvasMap(sz,sz,(c,w,h)=>{
      c.fillStyle=joint;c.fillRect(0,0,w,h);
      const pw=rows[0]*sc,ph=rows[1]*sc;
      for(let y=0,j=0;y<h;y+=ph,j++)for(let x=-pw;x<w;x+=pw){
        const d=(random()-.5)*variation,xx=x+(j%2)*pw/2;
        c.fillStyle="rgb("+base.map(k=>clamp(Math.round(k+d),0,255)).join(",")+")";
        c.fillRect(xx+.6,y+.6,pw-1.1,ph-1.1);
        c.fillStyle="#f1f3ea40";c.fillRect(xx+.8,y+.8,pw-1.4,.6);
      }
      for(let i=0;i<(far?1500:6500);i++){
        c.fillStyle=i%3?"#161a1c20":"#f5efdf34";
        c.fillRect(random()*w,random()*h,.4+1.5*random(),.35+1.2*random());
      }
    },true);
  }

  // Glossy painted structural white steel & brushed aluminium/gunmetal (ref1 & ref8!)
  const white=std("#edf0ee",.38,{metalness:.20}),steel=std("#aeb7ba",.36,{metalness:.46}),
    darkSteel=std("#586368",.44,{metalness:.36}),cable=std("#cbd2d1",.54,{metalness:.26});
  const deck=std(0xffffff,.84,{map:grain([148,150,144],"#808681",[48,48],16)});
  const cement=std(0xffffff,.88,{map:grain([167,164,150],"#8e8a7e",[96,96],22)});
  const brickPaving=std(0xffffff,.86,{map:grain([166,162,155],"#848079",[48,25],18)});
  const creamPaving=std(0xffffff,.88,{map:grain([182,178,170],"#8c8880",[64,64],16)});
  const boardwalk=std(0xffffff,.86,{map:grain([165,148,130],"#686055",[384,36],22)});
  const seaWall=std(0xffffff,.88,{map:grain([132,137,131],"#6c7572",[96,48],24)});
  const turf=std(0xffffff,.94,{map:canvasMap(far?256:512,far?256:512,(c,w,h)=>{
    c.fillStyle="#617845";c.fillRect(0,0,w,h);
    for(let j=0;j<48;j++){
      const x=random()*w,y=random()*h,r=14+random()*55,tone=j%3?"#9aa65e32":"#3d4f303e";
      const g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,tone);g.addColorStop(1,tone.slice(0,7)+"00");
      c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
    }
    for(let j=0;j<(far?3000:12000);j++){
      c.fillStyle=j%3?"#314c2552":"#c2d68844";
      c.fillRect(random()*w,random()*h,.4+random()*.5,.8+random()*1.2);
    }
  },true)});
  const edgeConcrete=std("#c4c2b8",.84);
  const aluminium=std("#cdd6d7",.34,{metalness:.40}),offwhite=std("#e6e7df",.78);
  const iron=std("#38474b",.64,{metalness:.26}),rubber=std("#2d3031",.76),timber=std("#76624e",.82);
  // Glossy lacquered carmine-red gondola & AIA hub red (ref1 & ref8!)
  const red=std("#bf1d32",.26,{metalness:.18}),paint=std("#cb283d",.38,{metalness:.14}),deepRed=std("#821626",.42,{metalness:.16});

  // Reflective aqua-tinted gondola & canopy glass via makeHKFinishes (identical keys across far/atlas/single!)
  const cabinGlass=std("#68b0c0",.14,{metalness:.26,transparent:!far,opacity:far?1:.42,depthWrite:far,side:T.DoubleSide,emissive:"#ffcf8c",emissiveIntensity:0});
  const kioskGlass=std("#447482",.16,{metalness:.30,side:T.DoubleSide});
  const skyGlass=std("#8eb6be",.18,{metalness:.20,transparent:true,opacity:.36,depthWrite:false,side:T.DoubleSide});
  const crystal=std("#a3d6d8",.16,{metalness:.20,transparent:true,opacity:.62,depthWrite:false,side:T.DoubleSide});
  hk.glass("cabin",cabinGlass,.58,16,1.5);
  hk.glass("kiosk",kioskGlass,.52,14,1.5);
  hk.glass("rail",skyGlass,.40,14,1.5);

  const seat=std("#464f50",.78),floorBlack=std("#4a5250",.84),creamSeat=std("#dde0d6",.78);
  const cloth=std("#c4333e",.80,{side:T.DoubleSide}),clothCream=std("#ebe8de",.76,{side:T.DoubleSide});
  const darkBlue=std("#34586c",.76,{side:T.DoubleSide}),gold=std("#cfa454",.36,{metalness:.52}),stoneBox=std("#b4afa0",.88);
  const LED=std("#efe4ff",.36,{emissive:"#d8b8ff",emissiveIntensity:3.1});
  const coolLED=std("#ff5488",.40,{emissive:"#ff2c68",emissiveIntensity:3.4});
  const warmLED=std("#ffe4b2",.42,{emissive:"#ffc972",emissiveIntensity:1.9});
  const bulbGlow=new T.MeshBasicMaterial({color:0xffe4a8,toneMapped:false});
  const soil=std("#5c5642",.94),bark=std("#72634c",.90);
  const flagGreen=std("#357a44",.62,{side:T.DoubleSide});
  const greenery=["#4a6c40","#3f6136","#5c7948","#6f8550","#4c643c"].map(c=>
    std(c,.86,{vertexColors:!far,side:far?T.FrontSide:T.DoubleSide}));
  const water=std("#3c6b78",.32,{metalness:.30,map:canvasMap(512,512,(c,w,h)=>{
    c.fillStyle="#a8c2c6";c.fillRect(0,0,w,h);
    for(let i=0;i<3000;i++){
      const x=random()*w,y=random()*h,sz=1.8+8*random();
      c.fillStyle=i%4?"#3a5f683a":"#f4fcf85c";
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+sz*.49,y-1.2,x+sz,y+.23);c.lineTo(x+sz*.8,y+.73);c.fill();
    }
  },true)});

  if(!far){
    for(const mt of [white,steel,darkSteel,aluminium,red,gold]) hk.satin(mt,.32);
    hk.masonry(brickPaving,2.4,2.4,1);
    hk.masonry(creamPaving,2.4,2.4,1);
  }

  function put(p,g,m,x,y,z,w,h,d,angles=0){
    const id=p.uuid+g.uuid+m.uuid;
    if(!instances.has(id))instances.set(id,{p,g,m,poses:[]});
    shim.position.set(x,y,z);shim.scale.set(w,h,d);
    if(typeof angles==="number")shim.rotation.set(0,angles,0);
    else shim.quaternion.copy(angles);
    shim.updateMatrix();instances.get(id).poses.push(shim.matrix.clone());
  }
  const box=(p,m,x,y,z,w,h,d,rot)=>put(p,cube,m,x,y,z,w,h,d,rot);
  function beam(p,m,a,b,rx,rz=rx,g=tube){
    const d=b.clone().sub(a),l=d.length();
    if(l<.0001)return;
    const c=a.clone().lerp(b,.5);
    put(p,g,m,c.x,c.y,c.z,rx,l,rz,new T.Quaternion().setFromUnitVectors(UP,d.multiplyScalar(1/l)));
  }
  function poly(p,m,pts,uv){
    const id=p.uuid+m.uuid;
    if(!panels.has(id))panels.set(id,{p,m,vertices:[],indices:[],uv:[]});
    const o=panels.get(id),a=o.vertices.length/3;
    for(const q of pts)o.vertices.push(q.x,q.y,q.z);
    for(let i=2;i<pts.length;i++)o.indices.push(a,a+i-1,a+i);
    o.uv.push(...uv);
  }
  function quad(p,m,a,b,c,d,s=4){
    const w=a.distanceTo(b)/s,h=a.distanceTo(d)/s;
    poly(p,m,[a,b,c,d],[0,0,w,0,w,h,0,h]);
  }
  function flat(p,m,polyline,y,scale=5){
    const coords=polyline.map(([x,z])=>new T.Vector2(x,-z));
    for(const tri of T.ShapeUtils.triangulateShape(coords,[])){
      const a=coords[tri[0]],b=coords[tri[1]],c=coords[tri[2]];
      if(b.clone().sub(a).cross(c.clone().sub(a))<0)tri.reverse();
      poly(p,m,tri.map(i=>v(coords[i].x,y,-coords[i].y)),tri.flatMap(i=>[coords[i].x/scale,-coords[i].y/scale]));
    }
  }
  const rect=(l,r,n,s)=>[[l,n],[l,s],[r,s],[r,n]];
  function circ(x,z,r,n=36){
    return Array.from({length:n},(_,i)=>[x+r*Math.cos(i*TAU/n),z+r*Math.sin(i*TAU/n)]);
  }
  function sign(p,text,x,y,z,w,h,a=0,fg="#f5eee0",bg=null){
    if(far||!text)return;
    const map=canvasMap(640,128,c=>{
      if(bg){c.fillStyle=bg;c.fillRect(0,0,640,128);}
      c.font="600 80px Arial, system-ui, sans-serif";c.textAlign="center";c.textBaseline="middle";
      c.fillStyle=fg;c.fillText(text,320,64,604);
    });
    const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:!bg,depthWrite:!!bg}));
    o.position.set(x,y,z);o.rotation.y=a;p.add(o);
  }
  function handrail(p,a,b,opt={}){
    const {material=iron,panel=false,h=1.09,spacing=.95}=opt;
    const n=Math.max(1,Math.ceil(a.distanceTo(b)/(far?3.2:atlas?spacing*1.5:spacing)));
    beam(p,material,a.clone().add(v(0,h,0)),b.clone().add(v(0,h,0)),.034);
    beam(p,material,a.clone().add(v(0,.122,0)),b.clone().add(v(0,.122,0)),.021);
    for(let i=0;i<=n;i++){
      const t=a.clone().lerp(b,i/n);
      beam(p,material,t,t.clone().add(v(0,h,0)),.032,.031,cube);
    }
    if(panel&&!far)quad(p,skyGlass,a.clone().add(v(0,.127,0)),b.clone().add(v(0,.127,0)),
      b.clone().add(v(0,h-.02,0)),a.clone().add(v(0,h-.02,0)));
  }

  // ── 1. SIX TAPERED WHITE SUPPORT LEGS & CENTRAL AIA HUB (ref8!) ──
  const legFeet=[[-15.16,-16.01,-2.66],[15.16,-15.91,-2.66],
    [-13.28,-2.65,-2.65],[13.28,-2.65,-2.65],[-13.23,2.65,2.63],[13.23,2.65,2.63]];
  for(const [x,z,zh] of legFeet){
    const a=v(x,.47,z),b=v(Math.sign(x)*.765,axisY-.29,zh);
    const axis=b.clone().sub(a).normalize();
    const at=t=>a.clone().lerp(b,t);
    beam(frame,white,a,at(.185),.329);
    beam(frame,white,at(.179),at(.456),.389);
    beam(frame,white,at(.442),at(.796),.444);
    beam(frame,white,at(.778),at(.964),.526);
    beam(frame,white,at(.959),b,.463);
    for(const [t,r] of [[.08,.375],[.185,.412],[.448,.457],[.792,.526],[.953,.552]]){
      const p=at(t);
      beam(frame,steel,p.clone().addScaledVector(axis,-.039),p.clone().addScaledVector(axis,.039),r);
      if(!far&&!atlas){
        const right=v(axis.y,-axis.x,0).normalize(),across=axis.clone().cross(right);
        for(let j=0;j<8;j++){
          const angle=j*TAU/8;
          const q=p.clone().addScaledVector(right,Math.cos(angle)*r*.886).addScaledVector(across,Math.sin(angle)*r*.886);
          beam(frame,darkSteel,q.clone().addScaledVector(axis,.027),q.clone().addScaledVector(axis,.097),.029);
        }
      }
    }
    box(frame,edgeConcrete,x,.114,z,1.63,.232,1.22);
    box(frame,darkSteel,x,.250,z,.992,.091,.917);
    box(frame,steel,x,.358,z,.759,.213,.791);
  }
  if(!far&&!atlas){
    const service=group("wheel_support_access_stairs",frame);
    for(const [foot,topP] of [[v(-12.31,1.87,-2.93),v(-1.56,28.95,-3.20)],
      [v(12.41,1.95,-3.0),v(1.57,29.04,-3.19)]]){
      for(const z of [-.32,.32])beam(service,darkSteel,foot.clone().add(v(0,-.13,z)),topP.clone().add(v(0,-.13,z)),.064,.097,cube);
      for(let j=0;j<84;j++){
        const p=foot.clone().lerp(topP,j/83);
        box(service,aluminium,p.x,p.y,p.z,.218,.065,.755);
        if(j%4===0) beam(service,steel,p.clone().add(v(0,0,-.391)),p.clone().add(v(0,.94,-.391)),.029);
      }
      beam(service,aluminium,foot.clone().add(v(0,.93,-.391)),topP.clone().add(v(0,.93,-.391)),.025);
      box(service,steel,foot.x,.884,foot.z,1.07,1.76,1.44);
      box(service,aluminium,topP.x,topP.y-.123,topP.z,1.32,.158,1.53);
    }
  }

  const alignZ=new T.Quaternion().setFromUnitVectors(UP,FORWARD),nightBrandFaces=[];
  for(const [z,r,d,m] of [[0,.692,6.81,darkSteel],[-2.47,1.39,.78,white],[2.47,1.39,.78,white],
    [-2.87,1.18,.204,steel],[2.87,1.18,.204,steel],[-3.11,.89,.37,white],[3.11,.89,.37,white]]){
    put(hub,round,m,0,axisY,z,r,d,r,alignZ);
  }
  // Crisp vivid AIA crimson hub disc with white circular border visible on BOTH map & single (ref8!)
  const hubBrand=canvasMap(far?256:512,far?256:512,(c,W,H)=>{
    const k=W/512;
    c.fillStyle="#d11d3a";c.fillRect(0,0,W,H);
    c.strokeStyle="#ffffff";c.lineWidth=18*k;
    c.beginPath();c.arc(256*k,256*k,236*k,0,TAU);c.stroke();
    c.fillStyle="#ffffff";c.font=`700 ${Math.round(168*k)}px Georgia, serif`;
    c.textAlign="center";c.textBaseline="middle";c.fillText("AIA",256*k,268*k,350*k);
  });
  const hubLit=canvasMap(256,256,(c,W,H)=>{
    const g=c.createRadialGradient(128,128,12,128,128,128);
    g.addColorStop(0,"#ff5882");g.addColorStop(.68,"#e61d48");g.addColorStop(1,"#b81238");
    c.fillStyle=g;c.fillRect(0,0,W,H);
    c.strokeStyle="#fff6fa";c.lineWidth=11;c.beginPath();c.arc(128,128,117,0,TAU);c.stroke();
    c.fillStyle="#ffffff";c.font="700 84px Georgia, serif";c.textAlign="center";c.textBaseline="middle";c.fillText("AIA",128,134,176);
  });
  for(const s of [-1,1]){
    if(!far) for(let j=0;j<12;j++){
      const a=j*TAU/12;
      put(hub,tube,steel,1.018*Math.cos(a),axisY+1.018*Math.sin(a),s*3.039,.071,.105,.071,alignZ);
    }
    const z=s*3.38,r=2.55;
    put(hub,round,deepRed,0,axisY+.02,z,r*.84,.42,r*.84,alignZ);
    put(hub,round,red,0,axisY+.02,z+s*.26,r,.16,r,alignZ);
    const geom=new T.CircleGeometry(r-.02,far?24:48);
    const o=new T.Mesh(geom,new T.MeshBasicMaterial({map:hubBrand}));
    o.position.set(0,axisY+.02,z+s*.345);o.rotation.y=s===1?0:PI;hub.add(o);
    if(!staticMap){
      const face=new T.Mesh(geom,new T.MeshBasicMaterial({map:hubLit,toneMapped:false}));
      face.position.copy(o.position).add(v(0,0,s*.01));face.rotation.copy(o.rotation);
      face.visible=false;hub.add(face);nightBrandFaces.push(face);
    }
  }

  // ── 2. TWIN RIMS, FULL 21 RADIAL SPOKES & TENSION HOOPS (ref8!) ──
  const ringAt=(radius,a,z=0)=>v(radius*Math.sin(a),-radius*Math.cos(a),z);
  const trussWhite=white.clone(),ringSteel=darkSteel.clone(),hoopWire=cable.clone();
  function annular(p,m,inner,outer,z0,z1,count){
    for(let j=0;j<count;j++){
      const a=TAU*j/count,b=TAU*(j+1)/count;
      quad(p,m,ringAt(inner,a,z1),ringAt(outer,a,z1),ringAt(outer,b,z1),ringAt(inner,b,z1),3.7);
      quad(p,m,ringAt(outer,a,z0),ringAt(inner,a,z0),ringAt(inner,b,z0),ringAt(outer,b,z0),3.7);
      quad(p,m,ringAt(outer,a,z1),ringAt(outer,a,z0),ringAt(outer,b,z0),ringAt(outer,b,z1),3.7);
      quad(p,m,ringAt(inner,a,z0),ringAt(inner,a,z1),ringAt(inner,b,z1),ringAt(inner,b,z0),3.7);
    }
  }
  rotor.position.set(0,axisY,0);
  for(const s of [-1,1]){
    annular(rotor,trussWhite,outerR-.37,outerR+.10,s*spanZ-.148,s*spanZ+.148,far?84:atlas?168:252);
    annular(rotor,ringSteel,outerR-.083,outerR+.088,s*spanZ-.171,s*spanZ+.171,far?84:atlas?168:252);
    if(!staticMap){
      annular(rotorLighting,LED,outerR-.12,outerR+.09,s*spanZ-.185,s*spanZ+.185,168);
      for(let i=0;i<168;i+=4){
        const a=(i+.5)*TAU/168,b=(i+1.6)*TAU/168,z=s*(spanZ+.192);
        beam(rotorLighting,coolLED,ringAt(outerR-.15,a,z),ringAt(outerR-.15,b,z),.055,.018,cube);
      }
      for(let i=0;i<126;i++){
        const a=(i+.54)*TAU/126,p=ringAt(outerR+.103,a,s*spanZ);
        const orient=new T.Quaternion().setFromAxisAngle(FORWARD,a);
        put(rotor,cube,darkSteel,p.x,p.y,p.z,.166,.044,.264,orient);
      }
    }
  }

  const step=TAU/cabins;
  for(let i=0;i<cabins;i++){
    const a=i*step,b=(i+1)*step,h=(a+b)*.5;
    beam(rotor,white,ringAt(pivotR,a,-spanZ),ringAt(pivotR,a,spanZ),.115);
    for(const s of [-1,1]){
      const end=ringAt(pivotR,a,s*spanZ);
      put(rotor,tube,white,end.x,end.y,end.z,.194,.221,.194,alignZ);
      if(!far)put(rotor,tube,steel,end.x,end.y,end.z+s*.182,.133,.117,.133,alignZ);
      const rail=ringAt(outerR-.31,a,s*spanZ),below=ringAt(outerR-1.18,a,s*.77),next=ringAt(outerR-1.18,b,s*.77);
      beam(rotor,trussWhite,rail,below,.062);
      beam(rotor,trussWhite,below,next,.057);
      if(!far){
        beam(rotor,trussWhite,below,ringAt(outerR-.32,h,s*spanZ),.047);
        beam(rotor,trussWhite,next,ringAt(outerR-.32,h,s*spanZ),.047);
      }
      if(!staticMap)beam(rotor,trussWhite,below,ringAt(outerR-.32,b,-s*spanZ),.034);
    }
  }

  // ALL 21 full radial spokes visible in every LOD (slender crisp tubes in far; full laced trusses in atlas & single!)
  for(const s of [-1,1]){
    for(let i=0;i<21;i++){
      const a=i*TAU/21,b=(i+1)*TAU/21;
      const point=(r,angle)=>ringAt(r,angle,s*lerp(1.85,.78,clamp(r/27.8,0,1)));
      beam(rotor,far?trussWhite:hoopWire,point(.95,a),point(outerR-1.11,a),far?.09:.038);
      if(!far){
        const path=(r,t)=>point(r,t+(r/29)*.019);
        beam(rotor,trussWhite,path(1.14,a),path(outerR-1.11,a),.062);
        const segs=atlas?8:13;
        for(let j=0;j<segs;j++){
          const v0=lerp(2.1,outerR-1.12,j/segs),v1=lerp(2.1,outerR-1.12,(j+1)/segs);
          beam(rotor,trussWhite,point(v0,a-.014),point(v1,a+.021),.038);
          if(!atlas)beam(rotor,trussWhite,point(v0,a+.021),point(v1,a-.014),.039);
          const c=point(v0,a);
          beam(rotor,trussWhite,c,ringAt(v1,a,-c.z),.046);
        }
      }
      for(const r of far?[10.73,20.87]:[6.19,10.73,15.45,20.87]){
        beam(rotor,hoopWire,point(r,a),point(r,b),.032);
      }
    }
  }

  // ── 3. 42 GLOSSY CRIMSON & REFLECTIVE AQUA-GLASS GONDOLAS (ref1!) ──
  const redCabin=new T.Group(),clearCabin=new T.Group();
  function pod(p,vip) {
    const bands=[
      [-2.151,.91,.775],[-2.103,.992,.822],[-1.936,1.032,.858],
      [-1.708,1.078,.913],[-1.251,1.109,.941],[-.786,1.087,.917],
      [-.476,1.047,.884],[-.273,.986,.821],[-.207,.941,.793]
    ];
    const rails=bands.map(([y,x,z])=>{
      const k=.091;
      return [v(-x+k,y,-z),v(-x,y,-z+k),v(-x,y,z-k),v(-x+k,y,z),v(x-k,y,z),
        v(x,y,z-k),v(x,y,-z+k),v(x-k,y,-z)];
    });
    const body=vip?paint:red;
    for(let i=1;i<rails.length;i++){
      for(let j=0;j<8;j++){
        const k=(j+1)%8,bottom=rails[i-1],topP=rails[i],windowEdge=(j===1||j===3||j===5||j===7);
        const vision=windowEdge&&i>=3&&i<=6;
        const m=vision?cabinGlass:i===2?deepRed:body;
        quad(p,m,bottom[j],bottom[k],topP[k],topP[j],1.9);
        if(!far&&vision){
          beam(p,rubber,bottom[j],topP[j],.024,.034,cube);
          beam(p,rubber,bottom[k],topP[k],.024,.034,cube);
        }
      }
    }
    flat(p,body,rails.at(-1).map(q=>[q.x,q.z]),-.205,2.1);
    flat(p,vip&&!far?crystal:floorBlack,rails[0].map(q=>[q.x,q.z]),-2.110,2.1);
    if(!vip||far)box(p,body,0,-2.126,0,1.816,.057,1.55);
    for(const s of [-1,1])box(p,white,0,-1.545,s*.935,1.94,.225,.020);
    if(!far){
      for(const x of [-.638,.638]){
        box(p,white,x,-.271,0,.245,.293,.576);
        put(p,tube,steel,x,-.092,0,.115,.21,.115,alignZ);
      }
      box(p,white,0,-.311,0,1.33,.056,.86);
    }
    if(!staticMap){
      const bottom=rails[0];
      for(let j=0;j<8;j++){
        const a=bottom[j],b=bottom[(j+1)%8];
        beam(p,aluminium,a.clone().add(v(0,.018,0)),b.clone().add(v(0,.018,0)),.031,.032,cube);
      }
      for(const z of [-.60,.60]){
        for(let i=0;i<(vip?2:4);i++){
          const x=(i-(vip?.5:1.5))*(vip?.72:.43),c=vip&&i%2?creamSeat:seat;
          box(p,c,x,-1.665,z,vip?.62:.403,.158,.368);
          box(p,c,x,-1.412,z+Math.sign(z)*.139,vip?.63:.408,.485,.091);
        }
        box(p,aluminium,0,-1.816,z,1.657,.173,.269);
      }
      for(const s of [-1,1]){
        const x=s*1.085;
        beam(p,iron,v(x,-1.93,-.012),v(x,-.50,-.013),.033,.04,cube);
        box(p,aluminium,x+s*.029,-1.191,-.147,.049,.168,.038);
        box(p,aluminium,x+s*.029,-1.191,.147,.049,.168,.038);
        box(p,rubber,x,-1.998,0,.059,.066,1.615);
        box(p,rubber,0,-.419,s*.863,1.826,.029,.021);
        box(p,steel,0,-.494,s*.891,1.42,.041,.02);
      }
      for(const [x,z] of [[0,-.25],[-.48,.38],[.48,.38]]) box(p,rubber,x,-.184,z,.342,.058,.35);
    }
  }
  pod(redCabin,false);
  pod(clearCabin,true);
  const specialIndex=22,positions=Array.from({length:cabins},()=>v(0,0,0)),animated=[],decals=[];
  function addCabinBatch(g,m,poses,index) {
    const count=index.length*poses.length,mesh=new T.InstancedMesh(g,m,count);
    mesh.instanceMatrix.setUsage(staticMap?T.StaticDrawUsage:T.DynamicDrawUsage);
    mesh.frustumCulled=false;mesh.castShadow=false;mesh.receiveShadow=!staticMap;
    if(m.transparent)mesh.renderOrder=2;
    const values=mesh.instanceMatrix.array,joints=[];
    for(const i of index)for(const pose of poses){
      pose.toArray(values,joints.length*16);
      joints.push({i,x:pose.elements[12],y:pose.elements[13],z:pose.elements[14]});
    }
    animated.push({mesh,joints});
    carriage.add(mesh);
  }
  const identity=new T.Matrix4();
  const redIndices=Array.from({length:cabins},(_,i)=>i).filter(i=>i!==specialIndex);
  const podIndices=p=>p===redCabin?redIndices:p===clearCabin?[specialIndex]:null;
  if(!staticMap){
    const graphic=canvasMap(1024,1024,c=>{
      c.clearRect(0,0,1024,1024);
      for(let i=0;i<cabins;i++){
        const x=i%7*144,y=Math.floor(i/7)*160;
        c.fillStyle="#b81c30";c.font="700 45px Arial";c.textAlign="center";c.textBaseline="middle";
        c.fillText(i===specialIndex?"AIA ALTA":"AIA",x+72,y+113,128);
        c.fillStyle="#f7ece7";c.font="600 30px Arial";c.fillText(String(i+1),x+118,y+39,35);
      }
    });
    const dm=new T.MeshBasicMaterial({map:graphic,transparent:true,depthWrite:false,side:T.FrontSide});
    for(let i=0;i<cabins;i++){
      const x=i%7*144/1024,y=Math.floor(i/7)*160/1024,w=144/1024,h=160/1024;
      const geometry=new T.PlaneGeometry(1.08,1.24);
      const uv=geometry.attributes.uv;
      for(let j=0;j<uv.count;j++)uv.setXY(j,x+uv.getX(j)*w,1-y-h+uv.getY(j)*h);
      for(const s of [-1,1]){
        const o=new T.Mesh(geometry,dm);o.renderOrder=3;o.rotation.y=s===1?0:PI;
        carriage.add(o);decals.push({o,i,z:s*.954});
      }
    }
  }
  function setAngle(angle) {
    rotor.rotation.z=angle;
    for(let i=0;i<cabins;i++){
      const a=i*step+angle;
      positions[i].set(pivotR*Math.sin(a),axisY-pivotR*Math.cos(a),0);
    }
    for(const {mesh,joints} of animated){
      const values=mesh.instanceMatrix.array;
      for(let j=0;j<joints.length;j++){
        const {i,x,y,z}=joints[j],p=positions[i],k=j*16+12;
        values[k]=x+p.x;values[k+1]=y+p.y;values[k+2]=z;
      }
      mesh.instanceMatrix.needsUpdate=true;
    }
    for(const {o,i,z} of decals)o.position.set(positions[i].x,positions[i].y-1.204,z);
  }

  // ── 4. BOARDING PLATFORMS, TYRE DRIVES, TICKET KIOSKS & SHADE SAILS ──
  const platform=.532;
  for(const [x0,x1,z0,z1] of [[-13.53,13.28,-7.38,-1.33],[-13.53,13.28,1.34,5.63]]){
    box(station,edgeConcrete,(x0+x1)*.5,.257,(z0+z1)*.5,x1-x0,.516,z1-z0);
    flat(station,deck,rect(x0,x1,z0,z1),platform,4.36);
    for(const z of [z0,z1]) box(station,aluminium,(x0+x1)*.5,platform-.051,z,x1-x0,.103,.117);
    handrail(station,v(x0,platform,z0),v(x1,platform,z0),{material:aluminium,panel:true,spacing:1.69});
    handrail(station,v(x0,platform,z1),v(x0,platform,z0),{material:aluminium,panel:true,spacing:1.69});
    handrail(station,v(x1,platform,z1),v(x1,platform,z0),{material:aluminium,panel:true,spacing:1.69});
    if(!far){
      const edgeZ=z0>0?z0+.073:z1-.073;
      if(!atlas) for(let i=0;i<120;i++) box(station,gold,lerp(x0+.08,x1-.08,i/120),platform+.015,edgeZ,.10,.015,.24);
      for(const x of [-8.10,-4.23,-.34,3.61,7.54]){
        for(const s of [-1,1]){
          box(station,aluminium,x+s*.604,1.049,edgeZ,.076,1.018,.083);
          box(station,offwhite,x+s*.604,.575,edgeZ,.238,.084,.248);
        }
        box(station,steel,x,.93,edgeZ,1.13,.057,.064);
      }
    }
  }
  for(const x of [-10.85,10.26]){
    const z=-7.40;
    for(let i=0;i<4;i++){
      box(station,cement,x,.074*(i+1),z-.97+i*.26,2.68,.149*(i+1),.27);
      if(!far)box(station,iron,x,.148*i+.129,z-1.11+i*.26,2.61,.025,.044);
    }
    for(const s of [-1,1])handrail(station,v(x+s*1.35,.07,z-1.12),v(x+s*1.35,platform,z+.05),{material:aluminium,spacing:.64});
  }
  for(const s of [-1,1]){
    for(const x of [-9.40,-6.48,6.48,9.40]){
      const z=s*1.61,y=axisY-Math.sqrt(outerR*outerR-x*x)-.272;
      put(station,round,rubber,x,y,z,.476,.264,.476,alignZ);
      put(station,round,darkSteel,x,y,z+s*.159,.257,.096,.257,alignZ);
      box(station,steel,x,y-.548,z,.62,.202,1.13);
      box(station,iron,x+s*.67,y-.175,z,.654,.364,.532);
      box(station,white,x+s*.67,y-.181,z+.319,.632,.369,.119);
    }
  }
  for(const [x,z,w,d] of [[-20.93,-5.5,5.06,2.87],[17.92,-10.77,4.11,2.72]]){
    box(station,iron,x,.79,z,w,1.58,d);
    box(station,steel,x,1.64,z,w+.106,.145,d+.12);
    sign(station,"STAFF ONLY",x,1.23,z+d/2+.013,w*.56,.31,0,"#e5e3d3","#5a6363");
  }

  function facadeWindow(p,x,z,y,w,h,signText){
    box(p,aluminium,x,y,z,w+.096,h+.103,.117);
    box(p,kioskGlass,x,y,z+.065,w-.064,h-.068,.062);
    for(const u of [-.30,.31])box(p,iron,x+u*w,y,z+.102,.041,h-.04,.041);
    box(p,steel,x,y-h*.48,z+.145,w+.11,.074,.361);
    sign(p,signText,x,y+h*.64,z+.09,w,.26,0,"#f2eadf");
  }
  function pavilion(p,x,z,w,d,h,name) {
    const outline=rect(x-w*.5,x+w*.5,z-d*.5,z+d*.5);
    box(p,paint,x,.5*h,z,w,h,d);
    for(const U of [x-w*.5+.076,x+w*.5-.076]) box(p,deepRed,U,h*.5,z,.117,h,d);
    box(p,deepRed,x,h+.074,z,w+.315,.205,d+.31);
    flat(p,cement,outline,h+.196,4.66);
    if(!far) for(let i=1;i<Math.round(w/.91);i++) box(p,steel,x-w*.5+i*.89,h+.207,z,.023,.027,d-.022);
    facadeWindow(p,x,z+d*.5,1.47,Math.max(.89,w*.419),1.12,"");
    if(w>5){
      facadeWindow(p,x-w*.33,z+d*.5,1.47,w*.177,1.12,"");
      box(p,offwhite,x+w*.32,1.18,z+d*.5+.043,w*.171,2.36,.065);
      box(p,cabinGlass,x+w*.32,1.716,z+d*.5+.10,w*.132,1.18,.053);
    }
    sign(p,name,x,h-.311,z+d*.5+.085,w*.87,.397,0);
    if(!far){
      hk.contact(p,x,.028,z,w+1.4,d+1.4,.32);
      for(const s of [-1,1]){
        box(p,aluminium,x+s*w*.40,h-.57,z+d*.5+.098,.111,.068,.215);
        box(p,warmLED,x+s*w*.40,h-.63,z+d*.5+.104,.077,.039,.156);
      }
    }
  }
  pavilion(queue,33.97,-21.91,10.28,5.8,2.91,"AIA VITALITY HUB");
  pavilion(queue,38.51,-13.42,5.38,10.42,2.82,"AIA VITALITY");
  pavilion(queue,17.04,-19.15,6.84,4.12,2.79,"TICKETS  售票");
  pavilion(queue,-22.14,-19.61,4.16,3.95,2.69,"HK OBSERVATION WHEEL");

  const shadeHi=3.32;
  function sail(p,a,b,c,d,data) {
    const make=(s,t)=>a.clone().lerp(b,s).lerp(d.clone().lerp(c,s),t)
      .add(v(0,-.396*(Math.sin(s*PI)*.71+Math.sin(t*PI)*.29),0));
    const segments=far?5:10;
    for(let i=0;i<segments;i++)for(let j=0;j<segments;j++){
      const x=i/segments,y=j/segments,s=(i+1)/segments,t=(j+1)/segments;
      quad(p,data,make(x,y),make(x,t),make(s,t),make(s,y),3.8);
    }
    for(const [l,r] of [[a,b],[b,c],[c,d],[d,a]])beam(p,steel,l,r,.026);
  }
  for(const [s,x] of [[-1,-15.7],[1,-7.62],[1,8.57],[1,16.68]]){
    const z=-12.32,a=v(x-4.02,shadeHi+s*.54,z-2.28),b=v(x+4.02,shadeHi-s*.34,z-2.12),
      c=v(x+4.09,shadeHi+s*.33,z+2.20),d=v(x-4.01,shadeHi-s*.47,z+2.13);
    sail(queue,a,b,c,d,s>0?cloth:clothCream);
    for(const q of [a,b,c,d]){
      beam(queue,aluminium,v(q.x,.07,q.z),q,.047);
      box(queue,edgeConcrete,q.x,.055,q.z,.368,.113,.368);
    }
  }
  const canopy={x:.48,half:3.74,ridge:4.64,eave:3.06,front:-16.17,back:-8.46};
  for(const s of [-1,1]){
    const {x,half,ridge,eave,front,back}=canopy,edge=x+s*half;
    quad(queue,clothCream,v(edge,eave,front),v(x,ridge,front),v(x,ridge,back),v(edge,eave,back),4.1);
    beam(queue,aluminium,v(edge,eave,front),v(edge,eave,back),.059,.076,cube);
    for(const z of [front,lerp(front,back,.5),back]){
      beam(queue,aluminium,v(edge,0,z),v(edge,eave,z),.065,.065,cube);
      beam(queue,aluminium,v(edge,eave,z),v(x,ridge,z),.053,.062,cube);
    }
  }
  for(const z of [canopy.front,canopy.back]){
    const {x,half,ridge,eave}=canopy;
    poly(queue,clothCream,[v(x-half,eave,z),v(x+half,eave,z),v(x,ridge,z)],[0,0,1,0,.5,1]);
  }
  for(const [a,b] of [[v(-19.91,.028,-15.0),v(20.49,.028,-15.0)],
    [v(-19.91,.028,-10.1),v(20.49,.028,-10.1)],[v(8.03,.028,-13.93),v(21.07,.028,-13.93)],
    [v(-16.66,.028,-12.31),v(16.84,.028,-12.31)]]){
    handrail(queue,a,b,{material:aluminium,panel:true,spacing:1.82,h:1.1});
    if(!far)beam(queue,paint,a.clone().add(v(0,.68,0)),b.clone().add(v(0,.68,0)),.032,.065,cube);
  }
  if(!far){
    for(const x of [-17.23,-13.26,-9.29,-5.33,-1.36,2.61,6.58,10.55,14.52,18.48]){
      put(queue,tube,iron,x,.54,-16.21,.027,1.05,.027);
      put(queue,tube,iron,x,.041,-16.21,.132,.071,.132);
    }
    sign(queue,"HONG KONG OBSERVATION WHEEL",-1.3,2.62,-15.49,8.04,.38,PI,"#fff6e7","#ac2837");
    sign(queue,"登 車 區   BOARDING",11.95,2.12,-15.43,3.84,.403,PI,"#f0eee2","#4a5656");
  }

  // ── 5. AIA VITALITY PARK, AIRY HK.SPRAY() TREES & CLASSIC CAROUSEL (VISIBLE IN ATLAS & SINGLE!) ──
  const lease=[[-45.78,.16],[-39.77,6.25],[-39.92,30.48],[-57.14,47.40],[21.01,48.48],
    [30.98,55.36],[35.27,46.43],[36.97,38.63],[36.62,35.94],[32.09,25.47],
    [31.49,22.44],[32.51,16.37],[35.17,12.43],[38.94,6.99],[41.99,-1.77],[42.41,-25.94],
    [-42.29,-27.17],[-40.37,-23.3],[-39.12,-13.73],[-42.04,-4.52]];
  flat(park,turf,lease,.006,4.27);
  const deckOutline=[[-21.47,9.91],[-23.70,6.48],[-25.38,2.74],[-26.47,-1.21],[-26.94,-5.29],
    [-26.65,-10.42],[-26.02,-12.90],[-21.23,-13.06],[-21.20,-16.20],[20.57,-15.93],[20.3,10.18]];
  flat(park,brickPaving,deckOutline,.022,3.6);
  flat(park,brickPaving,[[-35.12,-10],[-31.48,-14.82],[-22.69,-18.1],[22.08,-18.09],
    [24.05,-26.22],[31.30,-26.23],[31.81,-16.95],[39.68,-15.12],[40.99,-4.11],
    [31.05,13.18],[25.8,19.37],[14.4,23.87],[-.89,24.94],[-16.16,22.32],[-28.0,15.36],
    [-34.08,8.21],[-40.31,4.12],[-39.62,-5.23]],.015,4.92);

  // Classic Carousel visible in all tiers (lightweight tent silhouette in far; full horses & bulbs in atlas/single!)
  const carousel=group("wheel_classic_carousel",park),CX=23.37,CZ=31.48,R=6.99;
  flat(carousel,boardwalk,circ(CX,CZ,R,far?16:32),.40,4.71);
  put(carousel,round,darkSteel,CX,.167,CZ,R+.06,.33,R+.06);
  put(carousel,round,gold,CX,1.91,CZ,1.12,3.74,1.12);
  const carPoint=(r,j,y)=>v(CX+r*Math.cos(j*TAU/16),y,CZ+r*Math.sin(j*TAU/16));
  if(far){
    for(let i=0;i<16;i++){
      const a=carPoint(R,i,4.18),b=carPoint(R,i+1,4.18),p=v(CX,6.84,CZ);
      poly(carousel,i%2?darkBlue:clothCream,[b,a,p],[0,0,1,0,.5,1]);
    }
  } else {
    const brass=std("#c2934c",.30,{metalness:.54}),carnivalBlue=std("#264d65",.54),
      carnivalGold=std("#cfa04e",.42,{metalness:.46}),carnivalRed=std("#8d2438",.50);
    hk.satin(brass,.32);hk.satin(carnivalGold,.32);
    // Decorative recessed crimson/gold mirror panels on classic carousel centre drum
    for(let k=0;k<8;k++){
      const ang=k*TAU/8,mx=CX+1.14*Math.cos(ang),mz=CZ+1.14*Math.sin(ang);
      box(carousel,carnivalRed,mx,2.15,mz,.05,2.55,.68,-ang);
      box(carousel,brass,mx+Math.cos(ang)*.015,2.15,mz+Math.sin(ang)*.015,.04,2.68,.76,-ang);
      box(carousel,kioskGlass,mx+Math.cos(ang)*.032,2.18,mz+Math.sin(ang)*.032,.025,2.24,.50,-ang);
    }
    const moulding=canvasMap(768,216,(c,w,h)=>{
      c.fillStyle="#38221d";c.fillRect(0,0,w,h);
      c.strokeStyle="#e4bd78";c.lineWidth=11;c.strokeRect(7,10,w-14,h-21);
      for(let n=0;n<5;n++){
        const x=(n+.5)*w/5,y=101;
        c.fillStyle=n%2?"#364952":"#8d3342";
        c.beginPath();c.ellipse(x,y,54,70,0,0,TAU);c.fill();c.stroke();
      }
    });
    const frieze=std("#f5e0c3",.48,{map:moulding,side:T.DoubleSide});
    for(let i=0;i<16;i++){
      const a=carPoint(R,i,4.18),b=carPoint(R,i+1,4.18),c=carPoint(R,i+1,4.79),d=carPoint(R,i,4.79),p=v(CX,6.84,CZ);
      poly(carousel,i%2?darkBlue:clothCream,[b,a,p],[0,0,1,0,.5,1]);
      poly(carousel,frieze,[b,a,d,c],[0,0,1,0,1,1,0,1]);
      const e=carPoint(1.7,i,4.27),f=carPoint(1.7,i+1,4.27);
      quad(carousel,i%2?carnivalBlue:carnivalRed,a,b,f,e,3.26);
      beam(carousel,carnivalGold,a,e,.101,.076,cube);
      beam(carousel,gold,a,b,.07,.073,cube);
      beam(carousel,gold,d,c,.064,.067,cube);
      beam(carousel,gold,d,p,.044);
      for(let j=1;j<6;j++){
        const x=a.clone().lerp(b,j/6);
        put(carousel,seedLeaf,bulbGlow,x.x,x.y+.15,x.z,.055,.055,.055);
      }
      const angle=(i+.17)*TAU/16,px=CX+R*.72*Math.cos(angle),pz=CZ+R*.72*Math.sin(angle);
      beam(carousel,brass,v(px,.44,pz),v(px,4.18,pz),.043);
      const horse=(u,y,w=0)=>v(px-Math.sin(angle)*u+Math.cos(angle)*w,y,pz+Math.cos(angle)*u+Math.sin(angle)*w);
      const height=1.25+i%3*.18,hm=i%5===0?timber:offwhite,tack=i%2?paint:carnivalBlue;
      const body=horse(0,height);
      put(carousel,leaf,hm,body.x,body.y,body.z,.696,.367,.253,-angle-PI/2);
      beam(carousel,hm,horse(.40,height+.27),horse(.73,height+.65),.226);
      beam(carousel,hm,horse(.73,height+.65),horse(1.04,height+.52),.165);
      put(carousel,leaf,tack,horse(-.04,height+.314).x,height+.314,horse(-.04,height+.314).z,.399,.152,.287,-angle-PI/2);
      if(!atlas){
        beam(carousel,timber,horse(.56,height+.76),horse(.20,height+.32),.054,.094);
        for(const s of [-1,1]){
          for(const t of [-.415,.435]){
            const sh=horse(t,height-.11,s*.145),kn=horse(t+.21,height-.44,s*.173),ft=horse(t+.115,height-.737,s*.177);
            beam(carousel,hm,sh,kn,.094);beam(carousel,hm,kn,ft,.075);
          }
        }
        beam(carousel,timber,horse(-.62,height+.09),horse(-.89,height-.36),.074);
      }
      if(i!==10)handrail(carousel,carPoint(R+.74,i,.047),carPoint(R+.74,i+1,.047),{material:darkSteel,h:.95,spacing:.55});
    }
    put(carousel,leaf,gold,CX,6.932,CZ,.24,.27,.24);
    hk.contact(carousel,CX,.025,CZ,R*2.2,R*2.2,.36);
    const crest=canvasMap(768,166,c=>{
      c.fillStyle="#762932";c.fillRect(0,0,768,166);
      c.strokeStyle="#e4bd78";c.lineWidth=10;c.strokeRect(9,9,750,148);
      c.fillStyle="#f7dfb8";c.font="bold 76px Georgia";c.textAlign="center";c.fillText("CLASSIC CAROUSEL",384,109);
    });
    const cs=new T.Mesh(new T.PlaneGeometry(3.22,.60),new T.MeshBasicMaterial({map:crest}));
    cs.position.set(CX,4.93,CZ-R+.076);cs.rotation.y=PI;carousel.add(cs);
  }

  if(!far){
    for(let i=0;i<lease.length;i++){
      const p=lease[i],q=lease[(i+1)%lease.length],a=v(p[0],.019,p[1]),b=v(q[0],.021,q[1]);
      if(i===10||i===11||i===14)continue;
      beam(park,edgeConcrete,a,b,.163,.198,cube);
    }
    // Airy multi-layered hk.spray() trees replacing blobby icosahedrons!
    function tree(p,x,z,h){
      const a=v(x,.04,z),b=v(x+.14,h*.58,z+.09);
      beam(p,bark,a,b,h*.034);
      for(let i=0;i<8;i++){
        const angle=i*2.39996,rr=h*(.15+random()*.20);
        const f=b.clone().add(v(Math.cos(angle)*rr,h*(random()*.24+.10),Math.sin(angle)*rr));
        beam(p,bark,b.clone().lerp(a,.25+random()*.35),f,h*.012);
        for(let j=0;j<4;j++){
          const r=h*(.14+random()*.06),d=h*.28;
          put(p,(i+j)%2?sprayA:sprayB,greenery[(i+j)%greenery.length],f.x+(random()-.5)*d,f.y+(random()-.5)*d*.6,
            f.z+(random()-.5)*d,r*1.25,r*.85,r*1.15,angle+j);
        }
      }
      hk.contact(p,x,.028,z,h*.72,h*.72,.30);
    }
    for(const [x,z,h] of [[-33.87,15.3,4.2],[-36.11,22.23,4.4],[-40.67,30.11,4.6],
      [-43.14,34.99,4.1],[-49.52,43.08,4.0],[12.49,45.02,4.2],[22.81,46.49,3.7],
      [36.07,42.13,4.5],[32.26,16.62,4.2],[-31.19,-15.55,3.9]]){
      box(park,stoneBox,x,.227,z,1.83,.457,1.57);
      box(park,soil,x,.47,z,1.61,.049,1.39);
      tree(park,x,z,h);
    }
    const lowHedge=(p,x,z,length,width,angle)=>{
      const s=Math.sin(angle),c=Math.cos(angle);
      box(p,stoneBox,x,.184,z,length,.362,width,angle);
      box(p,soil,x,.366,z,length-.105,.037,width-.109,angle);
      for(let j=0;j<Math.ceil(length/.68);j++){
        const a=-length*.42+j*.65,b=(random()-.5)*width*.35;
        put(p,j%2?sprayA:sprayB,greenery[j%greenery.length],x+a*c+b*s,.56,z-a*s+b*c,.42,.34,.42,j);
      }
    };
    for(const [x,z,l,d,a] of [[-28.3,-20.92,5.1,1.03,-.10],[-13.62,-22.12,6.27,1.04,0],
      [2.31,-22.11,5.74,1.05,0],[11.19,-22.16,4.92,1.03,0],
      [-25.85,14.25,5.56,.92,-.4],[-17.22,18.27,5.78,.94,.33],
      [3.49,23.91,5.77,1.05,.09],[11.11,22.93,5.47,1.02,.26]]){
      lowHedge(park,x,z,l,d,a);
    }
    for(const [x,z,h,m] of [[-32.1,-17.52,5.01,red],[-19.72,-21.57,5.82,flagGreen],[-4.62,-20.61,6.16,red],
      [5.81,-20.63,5.97,flagGreen],[19.78,-23.93,5.28,red],[30.81,-18.07,5.11,flagGreen]]){
      beam(park,aluminium,v(x,h,z),v(x,.17,z),.045);
      box(park,edgeConcrete,x,.082,z,.38,.161,.36);
      quad(park,m,v(x+.053,h-.16,z),v(x+.94,h-.19,z+.05),v(x+.83,h-2.39,z+.16),v(x+.054,h-2.31,z+.01));
      quad(park,m,v(x+.94,h-.19,z+.05),v(x+.053,h-.16,z),v(x+.054,h-2.31,z+.01),v(x+.83,h-2.39,z+.16));
      sign(park,"AIA",x+.459,h-.67,z-.022,.647,.32,PI);
    }
    for(const x of [-7.52,7.49]){
      const z=-25.84;
      box(park,edgeConcrete,x,.083,z,1.66,.172,1.62);
      box(park,deepRed,x,1.47,z,1.34,2.80,1.34);
      box(park,offwhite,x,2.41,z,1.39,.61,1.38);
      sign(park,"AIA  Vitality",x,2.42,z-.706,1.32,.335,PI,"#a32037");
      sign(park,"香港摩天輪",x,1.46,z-.683,1.15,.235,PI);
    }
    for(const [x,z,l,a] of [[-36.18,11.48,2.69,-.24],[-31.61,18.12,2.77,-.16],
      [-29.64,24.28,2.78,.19],[9.26,25.02,2.51,.23],[29.93,19.51,2.45,1.13],[28.01,43.82,2.47,-.15]]){
      box(park,timber,x,.463,z,l,.098,.511,a);
      box(park,timber,x,.783,z+.23,l,.398,.078,a);
      for(const s of [-1,1])box(park,iron,x+s*l*.31,.213,z,.145,.427,.462,a);
    }
  }

  // ── 6. CENTRAL PIERS 9 & 10: in every version; from afar without rails, fenders and lamps ──
  {
    const seaTop=-.91;
    flat(quay,brickPaving,[[-65,-74.43],[58.18,-73.20],[65.06,-40.03],[53.31,-24.20],[41.83,-25.92],
      [-42.52,-27.19],[-51.0,-21.75],[-59.96,-30.63]],-.035,4.42);
    if(!far)flat(quay,creamPaving,[[-65,-74.43],[58.18,-73.20],[58.41,-67.89],[-65,-69.21]],.010,4.12);
    quad(quay,seaWall,v(-65,-.048,-74.43),v(58.18,-.048,-73.2),v(58.18,-1.74,-73.2),v(-65,-1.74,-74.43),4.6);
    for(const [x0,x1] of [[-65,-58.8],[-43.06,24.04],[42.19,58.18]]){
      const start=v(x0,.014,-73.86-(.006*-x0)),end=v(x1,.014,-73.86-(.006*-x1));
      beam(quay,edgeConcrete,start,end,.315,.39,cube);
      if(!far)handrail(quay,start,end,{material:darkBlue,spacing:2.2,h:1.089});
    }
    const roofSheet=std("#dce3e2",.44,{side:T.DoubleSide,metalness:.22});
    const roofTranslucent=std("#b8d0d6",.34,{side:T.DoubleSide,transparent:true,opacity:.68,depthWrite:false});
    hk.satin(roofSheet,.28);
    const concreteWall=far?seaWall:seaWall.clone();concreteWall.side=T.DoubleSide;
    function pier(number,outline){
      const [lo,pierRoot]=outline[0],hi=outline.at(-1)[0],cx=(lo+hi)*.5;
      const zTip=Math.min(...outline.map(([,z])=>z)),front=pierRoot+3.6,tail=zTip+7.67;
      const p=group("wheel_pier_"+number,quay);
      flat(p,brickPaving,outline,-.014,4.17);
      for(let i=0;i<outline.length-1;i++){
        const a=outline[i],b=outline[i+1],l=v(a[0],-.011,a[1]),r=v(b[0],-.011,b[1]);
        quad(p,concreteWall,l,r,r.clone().add(v(0,-.86,0)),l.clone().add(v(0,-.86,0)),4.31);
        if(!far&&i>0&&i<outline.length-2)handrail(p,l,r,{material:aluminium,spacing:1.8,h:.94});
      }
      const stairs=[pierRoot-21.2,pierRoot-41.75,pierRoot-62.4],rampW=3.49;
      for(const [s,x] of far?[]:[[-1,lo+.68],[1,hi-.68]]){
        for(let z=pierRoot-2.8;z>zTip+4.26;z-=atlas?2.2:1.2){
          if(stairs.some(a=>Math.abs(z-a)<rampW*.51))continue;
          box(p,rubber,x,-.734,z,.35,1.614,.211);
          box(p,darkSteel,x-s*.105,-.667,z,.143,1.314,.231);
        }
        if(!atlas){
          let railStart=pierRoot-.52;
          for(const railEnd of [...stairs.map(a=>a+rampW*.55),zTip+5.6]){
            handrail(p,v(x,.02,railStart),v(x,.02,railEnd),{material:aluminium,spacing:1.5,h:.95});
            railStart=railEnd-rampW*1.1;
          }
          for(const [i,z] of stairs.entries()){
            box(p,edgeConcrete,x,-.743,z,2.14,.189,rampW);
            for(let j=0;j<7;j++) box(p,cement,x-s*(j*.244+.90),-.676+j*.103,z,.245,.13,rampW);
            box(p,aluminium,x-s*2.08,.439,z+2.19,.072,.824,.064);
            sign(p,String(i+1),x-s*2.1,.78,z+2.24,.35,.28,0,"#273537","#edcd67");
          }
        }
      }
      const eave=3.68,crown=number===9?1.30:.99,half=(hi-lo)*.376,bays=Math.ceil((front-tail)/(staticMap?6.8:4.72));
      const section=(angle,z,y=0)=>v(cx+Math.cos(angle)*half,eave+Math.sin(angle)*crown+y,z);
      for(let i=0;i<=bays;i++){
        const z=lerp(front,tail,i/bays),bayside=section(0,z).x-cx;
        for(const s of [-1,1]){
          const x=cx+s*(bayside-.33);
          box(p,white,x,eave*.5,z,.22,eave,.25);
          box(p,seaWall,x,.188,z,.325,.38,.344);
          if(!far)beam(p,white,v(x,2.91,z),v(x-s*.76,3.84,z),.07,.09,cube);
        }
        const segs=far?6:atlas?8:12;
        for(let j=0;j<segs;j++){
          const a=j*PI/segs,b=(j+1)*PI/segs,l=section(a,z),r=section(b,z);
          if(!far)beam(p,steel,l,r,.060,.077,cube);
          if(i===bays)continue;
          const z1=lerp(front,tail,(i+1)/bays);
          quad(p,i<2&&!far?roofTranslucent:roofSheet,l.clone().add(v(0,.026,0)),
            r.clone().add(v(0,.026,0)),section(b,z1,.026),section(a,z1,.026),2.2);
          if(!far&&j%2===0)beam(p,aluminium,l,section(a,z1),.035,.051,cube);
        }
        if(!far&&i%2===1)box(p,warmLED,cx,3.83,z,.22,.05,1.25);
      }
      if(far){for(const s of [-1,1])beam(p,white,v(cx+s*half,eave,front),v(cx+s*half,eave,tail),.088,.115,cube);return;}
      const d=new T.Mesh(new T.CircleGeometry(.582,24),new T.MeshStandardMaterial({color:"#f0eee6"}));
      d.position.set(cx,eave+.45,front+.096);p.add(d);
      sign(p,String(number),cx,eave+.47,front+.102,.94,.726,0,"#263438");
      sign(p,"中環 "+number+" 號碼頭",cx+half-1.07,2.7,front+.029,1.97,.24,0,"#eae6db","#2c4852");
      for(const s of [-1,1]) beam(p,aluminium,v(cx+s*half,eave,front),v(cx+s*half,eave,tail),.088,.115,cube);
    }
    pier(9,[[-58.78,-74.84],[-58.12,-109.01],[-57.79,-144.52],[-55.78,-148.69],
      [-52.8,-151.22],[-49.16,-152.26],[-45.88,-151.84],[-42.61,-149.75],
      [-40.66,-146.66],[-39.91,-142.9],[-40.36,-109.13],[-40.84,-74.58]]);
    pier(10,[[24.02,-73.67],[25.28,-142.47],[26.44,-146.49],[29.76,-150.0],
      [32.12,-150.81],[34.39,-150.8],[38.99,-149.32],[41.71,-146.67],[42.4,-143.43],[42.15,-73.41]]);
    for(const [x,z] of far?[]:[[-62.12,-69.73],[-41.08,-69.36],[-15.5,-69.12],[12.8,-68.93],[47.7,-68.61]]){
      beam(quay,iron,v(x,0,z),v(x,3.8,z),.049);
      box(quay,aluminium,x,3.76,z,.219,.156,.339);
      box(quay,warmLED,x,3.674,z,.164,.025,.256);
    }
  }

  // Studio Victoria Harbour water + vibrant magenta/violet/gold night water glints (single-model only!)
  if(!staticMap){
    const seaTop=-.91,steps=96,rows=22;
    const pos=[],uv=[],color=[],ids=[];
    for(let i=0;i<=rows;i++)for(let j=0;j<=steps;j++){
      const s=j/steps,t=i/rows,x=lerp(-101,97,s),z=-73.94-t*106;
      const z2=z+Math.sin(s*PI*3)*t*1.7,y=seaTop-.035*Math.sin(s*PI*10)*Math.sin(t*PI*9);
      const f=(1-T.MathUtils.smoothstep(t,.72,1))*T.MathUtils.smoothstep(s,0,.14)*(1-T.MathUtils.smoothstep(s,.86,1));
      pos.push(x,y,z2);uv.push(x/12.7,z2/12.7);color.push(.97,.99,1,f*.95);
      const a=i*(steps+1)+j;
      if(i<rows&&j<steps)ids.push(a,a+1,a+steps+2,a,a+steps+2,a+steps+1);
    }
    const geom=new T.BufferGeometry();
    geom.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geom.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    geom.setAttribute("color",new T.Float32BufferAttribute(color,4));
    geom.setIndex(ids);geom.computeVertexNormals();
    const waterMat=water.clone();waterMat.transparent=true;waterMat.vertexColors=true;waterMat.depthWrite=false;
    const ocean=new T.Mesh(geom,waterMat);ocean.renderOrder=1;sea.add(ocean);

    const reflection=canvasMap(640,512,(c,w,h)=>{
      c.clearRect(0,0,w,h);
      for(let i=0;i<2600;i++){
        const t=random(),y=h*t,x=w*.5+(random()-.5)*w*(.54+t*.36);
        const centre=1-Math.abs(x-w*.5)/(w*.5);
        const strength=(1-t)**1.45*centre*centre;
        const length=2.5+random()*(9+18*t);
        c.fillStyle=i%6===0?"#ffbc6b":i%3===0?"#a884ff":"#ff4d7a";
        c.globalAlpha=random()*strength*.58;
        c.fillRect(x-length*.5+Math.sin(y*.31)*8,y,length,1.2+random()*2.0);
      }
    });
    const glints=new T.Mesh(new T.PlaneGeometry(114,82),new T.MeshBasicMaterial({
      map:reflection,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,opacity:.78
    }));
    glints.rotation.x=-PI/2;glints.position.set(0,seaTop+.06,-112);glints.renderOrder=2;night.add(glints);

    for(const [col,w,d,x,y,z] of [["#ff88bc",950,52,0,22,-7.6],["#b692ff",460,42,0,36,8.0],
      ["#ffd69a",240,28,23.4,3.8,31.5],["#ffd4a0",220,28,12.5,4.73,-14.22],["#ffe0b0",280,36,-49.5,3.8,-86],["#ffe0b0",280,36,33.5,3.8,-86]]){
      const l=new T.PointLight(col,w,d,2);l.position.set(x,y,z);night.add(l);
    }
  }

  for(const {p,m,vertices,indices,uv} of panels.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(indices);g.computeVertexNormals();
    const idx=podIndices(p);
    if(idx){addCabinBatch(g,m,[identity],idx);continue;}
    const o=new T.Mesh(g,m);o.castShadow=!staticMap&&!m.transparent;o.receiveShadow=!staticMap;p.add(o);
  }
  for(const {p,g,m,poses} of instances.values()){
    const idx=podIndices(p);
    if(idx){addCabinBatch(g,m,poses,idx);continue;}
    const o=new T.InstancedMesh(g,m,poses.length);
    poses.forEach((a,j)=>o.setMatrixAt(j,a));
    o.computeBoundingBox();o.computeBoundingSphere();o.castShadow=!staticMap&&!m.transparent;o.receiveShadow=!staticMap;p.add(o);
  }
  hk.finish();
  setAngle(0);
  for(const {mesh} of animated)mesh.computeBoundingBox();
  root.userData.pivots=positions;
  if(!staticMap)root.userData.advancePreview=seconds=>setAngle((seconds*.020)%TAU);

  root.userData.detailViews={
    harbour:{target:[.5,26.0,-7.0],theta:2.62,phi:1.29,span:79,frameWidth:107},
    rotate:{target:[0,24.1,-4.0],theta:-2.83,phi:1.43,span:70,frameWidth:83,animate:true},
    cabin:{target:[14.4,54.0,0],theta:.40,phi:1.23,span:12.0,frameWidth:13.25},
    deck:{target:[-1.77,1.55,-.16],theta:-2.70,phi:1.57,distance:6.52,fieldOfView:69,
      mobile:{target:[-1.55,1.61,-.22],distance:7.32,fieldOfView:71}},
    park:{target:[11.27,8.47,19.46],theta:.63,phi:1.13,span:55,frameWidth:69,
      mobile:{target:[12.58,9.68,17.17],span:58,frameWidth:57}},
    carousel:{target:[19.34,4.07,28.94],theta:.83,phi:1.52,distance:20.47,fieldOfView:57,
      mobile:{target:[22.21,4.15,30.5],theta:.43,distance:24.25,fieldOfView:56}},
    piers:{target:[-1.6,11.7,-51.39],theta:2.81,phi:.82,span:155,frameWidth:144,
      mobile:{target:[-.16,11.1,-45.11],frameWidth:143}},
    night:{target:[1.1,23.96,-12.2],theta:2.78,phi:1.38,span:82,frameWidth:111,exposure:1.14,lightScale:[.22,.14,.20]}
  };
  root.userData.setPreviewView=view=>{
    const dark=view==="night";
    landscape.visible=staticMap||["piers","harbour","night"].includes(view);
    sea.visible=!staticMap;
    night.visible=!staticMap&&dark;
    rotorLighting.visible=!staticMap&&dark;
    for(const face of nightBrandFaces)face.visible=dark;
    hk.strength.value=dark?.20:1;
    cabinGlass.emissiveIntensity=dark?.48:0;
    trussWhite.emissive.set("#ff4884");trussWhite.emissiveIntensity=dark?.60:0;
    hoopWire.emissive.set("#c29aff");hoopWire.emissiveIntensity=dark?.55:0;
    ringSteel.emissive.set("#d8c2ff");ringSteel.emissiveIntensity=dark?.65:0;
    if(!staticMap)setAngle(0);
  };
  root.userData.setPreviewView(atlas?"atlas":"map");
  return root;
};
