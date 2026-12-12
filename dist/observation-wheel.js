/* Hong Kong Observation Wheel. Metres along the rim plane, registered to
 * OSM 323202868 and the Harbourfront Commission's deck drawings. Negative Z
 * points to the outboard supports, boarding platforms and ferry piers. */
window.buildObservationWheel=function buildObservationWheel(detail) {
  const T=window.THREE,root=new T.Group(),isMap=detail==="map";
  const v=(x,y,z)=>new T.Vector3(x,y,z),{lerp,clamp}=T.MathUtils,PI=Math.PI,TAU=2*PI;
  const group=(name,p=root)=>{const g=new T.Group();g.name=name;p.add(g);return g;};
  const axisY=31.03,outerR=28.77,pivotR=28.62,spanZ=1.59,cabins=42;
  const frame=group("wheel_six_support_legs"),hub=group("wheel_fixed_hub_and_bearings");
  const rotor=group("wheel_rotating_twin_rim"),carriage=group("wheel_self_levelling_gondolas");
  const station=group("wheel_boarding_deck"),queue=group("wheel_queue_and_ticket_kiosks");
  const park=group("wheel_vitality_park"),landscape=group("wheel_waterfront_context");
  const sea=group("wheel_studio_harbour",landscape),quay=group("wheel_central_piers",landscape);
  const night=group("wheel_led_night_display"),rotorLighting=group("wheel_rim_leds",rotor);
  const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,10),
    round=new T.CylinderGeometry(1,1,1,36);
  const leaf=new T.IcosahedronGeometry(1,1),seedLeaf=new T.IcosahedronGeometry(1,0);
  const shim=new T.Object3D(),UP=v(0,1,0),FORWARD=v(0,0,1);
  const instances=new Map(),panels=new Map();
  let seed=20141205;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const std=(color,roughness=.79,more={})=>new T.MeshStandardMaterial({color,roughness,...more});
  function canvasMap(w,h,paint,repeat=false){
    const canvas=document.createElement("canvas");
    canvas.width=w;canvas.height=h;paint(canvas.getContext("2d"),w,h);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    if(repeat)map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  function grain(base,joint,rows,variation=17){
    return canvasMap(384,384,(c,w,h)=>{
      c.fillStyle=joint;c.fillRect(0,0,w,h);
      const [pw,ph]=rows;
      for(let y=0,j=0;y<h;y+=ph,j++)for(let x=-pw;x<w;x+=pw){
        const d=(random()-.5)*variation,xx=x+(j%2)*pw/2;
        c.fillStyle="rgb("+base.map(k=>Math.round(k+d)).join(",")+")";
        c.fillRect(xx+.64,y+.71,pw-1.15,ph-1.26);
        c.fillStyle="#f1f3ea47";c.fillRect(xx+.81,y+.91,pw-1.46,.61);
      }
      for(let i=0;i<8000;i++){
        c.fillStyle=i%3?"#161a1c21":"#f5efdf39";
        c.fillRect(random()*w,random()*h,.38+1.67*random(),.35+1.3*random());
      }
    },true);
  }
  const white=std("#e2e3df",.62),steel=std("#a9b1b3",.51,{metalness:.23}),
    darkSteel=std("#737c80",.63,{metalness:.15}),cable=std("#c2c9c7",.73);
  const deck=std(0xffffff,.85,{map:grain([148,150,144],"#808681",[48,48],16)});
  const cement=std(0xffffff,.89,{map:grain([167,164,150],"#8e8a7e",[96,96],23)});
  const brickPaving=std(0xffffff,.89,{map:grain([157,133,118],"#77716a",[48,25],27)});
  const creamPaving=std(0xffffff,.91,{map:grain([175,171,161],"#88867b",[64,64],21)});
  const boardwalk=std(0xffffff,.88,{map:grain([162,146,130],"#686055",[384,36],24)});
  const seaWall=std(0xffffff,.90,{map:grain([130,135,129],"#6c7572",[96,48],27)});
  const turf=std(0xffffff,.96,{map:canvasMap(512,512,(c,w,h)=>{
    c.fillStyle="#627347";c.fillRect(0,0,w,h);
    for(let j=0;j<64;j++){
      const x=random()*w,y=random()*h,r=16+random()*65,tone=j%3?"#9a9b5e32":"#414f343e";
      const g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,tone);g.addColorStop(1,tone.slice(0,7)+"00");
      c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
    }
    for(let j=0;j<19000;j++){
      const x=random()*w,y=random()*h;
      c.fillStyle=j%3?"#334c2857":"#bed18745";
      c.fillRect(x,y,.41+random()*.5,.82+random()*1.2);
    }
  },true)});
  const edgeConcrete=std("#bfbdb1",.86);
  const aluminium=std("#c6d0d0",.44,{metalness:.19}),offwhite=std("#ddded3",.83);
  const iron=std("#3d4c4f",.75),rubber=std("#343636",.78),timber=std("#736352",.86);
  const red=std("#a52234",.46),paint=std("#b93040",.62),deepRed=std("#771a29",.58);
  const glass=std("#75b0bc",.25,{transparent:true,opacity:.31,depthWrite:false,side:T.DoubleSide});
  const mapGlass=std("#365d68",.42);
  const skyGlass=std("#91adb3",.41,{transparent:true,opacity:.29,depthWrite:false,side:T.DoubleSide});
  const crystal=std("#a3d1d2",.25,{transparent:true,opacity:.64,depthWrite:false,side:T.DoubleSide});
  const seat=std("#4b5353",.81),floorBlack=std("#515956",.87),creamSeat=std("#d9dcd1",.82);
  const cloth=std("#bd3c43",.83,{side:T.DoubleSide}),clothCream=std("#dedbd0",.79,{side:T.DoubleSide});
  const darkBlue=std("#55727b",.82,{side:T.DoubleSide}),gold=std("#ad8950",.68),stoneBox=std("#aaa595",.93);
  const LED=std("#d45752",.56,{emissive:"#ff3149",emissiveIntensity:3.2});
  const coolLED=std("#a8bfd7",.54,{emissive:"#8ec1f2",emissiveIntensity:2.1});
  const warmLED=std("#ffdfae",.59,{emissive:"#ffcc81",emissiveIntensity:1.4});
  const soil=std("#5f5a45",.96),bark=std("#796b55",.9);
  const greenery=["#527249","#48683d","#627b4e","#758756","#546741"].map(c=>std(c,.92,{side:T.DoubleSide}));
  const water=std("#416c77",.64,{metalness:.16,map:canvasMap(512,512,(c,w,h)=>{
    c.fillStyle="#b4c8c8";c.fillRect(0,0,w,h);
    for(let i=0;i<3300;i++){
      const x=random()*w,y=random()*h,sz=1.8+8*random();
      c.fillStyle=i%4?"#3e62693b":"#f2faf55f";
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+sz*.49,y-1.2,x+sz,y+.23);c.lineTo(x+sz*.8,y+.73);c.fill();
    }
  },true)});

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
    if(isMap||!text)return;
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
    const n=Math.max(1,Math.ceil(a.distanceTo(b)/(isMap?2.22:spacing)));
    beam(p,material,a.clone().add(v(0,h,0)),b.clone().add(v(0,h,0)),.034);
    beam(p,material,a.clone().add(v(0,.122,0)),b.clone().add(v(0,.122,0)),.021);
    for(let i=0;i<=n;i++){
      const t=a.clone().lerp(b,i/n);
      beam(p,material,t,t.clone().add(v(0,h,0)),.032,.031,cube);
    }
    if(panel&&!isMap)quad(p,skyGlass,a.clone().add(v(0,.127,0)),b.clone().add(v(0,.127,0)),
      b.clone().add(v(0,h-.02,0)),a.clone().add(v(0,h-.02,0)));
  }

  // Two bearing-side A frames and the two harbour-side stays. Collars and
  // capped foundation plates follow the visible structure in deck photos.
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
      if(!isMap){
        const right=v(axis.y,-axis.x,0).normalize(),across=axis.clone().cross(right);
        for(let j=0;j<10;j++){
          const angle=j*TAU/10;
          const q=p.clone().addScaledVector(right,Math.cos(angle)*r*.886).addScaledVector(across,Math.sin(angle)*r*.886);
          beam(frame,darkSteel,q.clone().addScaledVector(axis,.027),q.clone().addScaledVector(axis,.097),.029);
        }
      }
    }
    box(frame,edgeConcrete,x,.114,z,1.63,.232,1.22);
    box(frame,darkSteel,x,.250,z,.992,.091,.917);
    box(frame,steel,x,.358,z,.759,.213,.791);
    if(!isMap)for(const a of [ -.385,.385 ])for(const b of [-.335,.335])
      put(frame,tube,iron,x+a,.312,z+b,.052,.103,.052);
  }
  if(!isMap){
    const service=group("wheel_support_access_stairs",frame);
    for(const [foot,top] of [[v(-12.31,1.87,-2.93),v(-1.56,28.95,-3.20)],
      [v(12.41,1.95,-3.0),v(1.57,29.04,-3.19)]]){
      for(const z of [-.32,.32])beam(service,darkSteel,foot.clone().add(v(0,-.13,z)),top.clone().add(v(0,-.13,z)),.064,.097,cube);
      for(let j=0;j<94;j++){
        const p=foot.clone().lerp(top,j/93);
        box(service,aluminium,p.x,p.y,p.z,.218,.065,.755);
        if(j%4!==0)continue;
        beam(service,steel,p.clone().add(v(0,0,-.391)),p.clone().add(v(0,.94,-.391)),.029);
      }
      beam(service,aluminium,foot.clone().add(v(0,.93,-.391)),top.clone().add(v(0,.93,-.391)),.025);
      box(service,steel,foot.x,.884,foot.z,1.07,1.76,1.44);
      box(service,aluminium,top.x,top.y-.123,top.z,1.32,.158,1.53);
    }
  }
  const alignZ=new T.Quaternion().setFromUnitVectors(UP,FORWARD),nightBrandFaces=[];
  for(const [z,r,d,m] of [[0,.692,6.81,darkSteel],[-2.47,1.39,.78,white],[2.47,1.39,.78,white],
    [-2.87,1.18,.204,steel],[2.87,1.18,.204,steel],[-3.11,.89,.37,white],[3.11,.89,.37,white]]){
    put(hub,round,m,0,axisY,z,r,d,r,alignZ);
  }
  for(const s of [-1,1]){
    for(let j=0;j<12;j++){
      const a=j*TAU/12,x=1.018*Math.cos(a),y=axisY+1.018*Math.sin(a);
      put(hub,tube,steel,x,y,s*3.039,.071,.105,.071,alignZ);
    }
    const z=s*3.38,r=2.37;
    put(hub,round,deepRed,0,axisY+.02,z,r*.8,.418,r*.8,alignZ);
    put(hub,round,red,0,axisY+.02,z+s*.257,r,.151,r,alignZ);
    if(!isMap){
      const branding=canvasMap(512,512,c=>{
        c.fillStyle="#c5213d";c.fillRect(0,0,512,512);
        c.strokeStyle="#f3e6de";c.lineCap="round";c.lineJoin="round";c.lineWidth=13;
        c.beginPath();c.arc(256,256,216,2.79,6.17);c.stroke();
        c.fillStyle="#f3e6de";c.beginPath();c.moveTo(72,249);c.lineTo(166,173);c.lineTo(199,191);
        c.lineTo(256,134);c.lineTo(301,161);c.lineTo(349,151);c.lineTo(420,229);
        c.lineTo(364,212);c.lineTo(320,187);c.lineTo(329,216);c.lineTo(287,198);c.lineTo(252,169);
        c.lineTo(216,202);c.lineTo(243,215);c.lineTo(185,229);c.lineTo(140,222);c.lineTo(106,246);c.fill();
        c.fillStyle="#f5f3ec";c.font="bold 154px Georgia, serif";c.textAlign="center";c.fillText("AIA",256,366,341);
      });
      const geom=new T.CircleGeometry(r-.024,72);
      const o=new T.Mesh(geom,new T.MeshBasicMaterial({map:branding}));
      o.position.set(0,axisY+.02,z+s*.337);o.rotation.y=s===1?0:PI;hub.add(o);
      const lit=canvasMap(512,512,c=>{
        c.fillStyle="#fff5fd";c.fillRect(0,0,512,512);
        c.fillStyle="#c32343";c.font="bold 167px Georgia, serif";c.textAlign="center";
        c.fillText("AIA",256,315,356);
      });
      const face=new T.Mesh(geom,new T.MeshBasicMaterial({map:lit,toneMapped:false}));
      face.position.copy(o.position).add(v(0,0,s*.008));
      face.rotation.copy(o.rotation);hub.add(face);nightBrandFaces.push(face);
    }
  }

  // Rotor geometry stays in the XY plane. Separate circular flanges, a
  // ring truss and four staggered tension hoops make the wheel legible at
  // different scales. Angles are measured upward from the bottom cabin.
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
    annular(rotor,trussWhite,outerR-.37,outerR+.10,s*spanZ-.148,s*spanZ+.148,isMap?168:336);
    annular(rotor,ringSteel,outerR-.083,outerR+.088,s*spanZ-.171,s*spanZ+.171,isMap?126:336);
    if(!isMap){
      annular(rotorLighting,LED,outerR-.114,outerR+.086,s*spanZ-.181,s*spanZ+.181,252);
      for(let i=0;i<252;i+=6){
        const a=(i+.5)*TAU/252,b=(i+1.59)*TAU/252,z=s*(spanZ+.187);
        beam(rotorLighting,coolLED,ringAt(outerR-.151,a,z),ringAt(outerR-.151,b,z),.047,.012,cube);
      }
      for(let i=0;i<126;i++){
        const a=(i+.54)*TAU/126,p=ringAt(outerR+.103,a,s*spanZ);
        const orient=new T.Quaternion().setFromAxisAngle(FORWARD,a);
        put(rotor,cube,darkSteel,p.x,p.y,p.z,.166,.044,.264,orient);
        if(i%3===0)put(rotor,cube,steel,p.x,p.y,p.z-.064,.103,.058,.128,orient);
      }
    }
  }

  const step=TAU/cabins;
  for(let i=0;i<cabins;i++){
    const a=i*step,b=(i+1)*step,h=(a+b)*.5,p=ringAt(pivotR,a,-spanZ),q=ringAt(pivotR,a,spanZ);
    beam(rotor,white,p,q,.115);
    for(const s of [-1,1]){
      const end=ringAt(pivotR,a,s*spanZ);
      put(rotor,tube,white,end.x,end.y,end.z,.194,.221,.194,alignZ);
      if(!isMap)put(rotor,tube,steel,end.x,end.y,end.z+s*.182,.133,.117,.133,alignZ);
      const rail=ringAt(outerR-.31,a,s*spanZ),below=ringAt(outerR-1.18,a,s*.77),next=ringAt(outerR-1.18,b,s*.77);
      beam(rotor,trussWhite,rail,below,.062);
      beam(rotor,trussWhite,below,next,.057);
      beam(rotor,trussWhite,below,ringAt(outerR-.32,h,s*spanZ),.047);
      beam(rotor,trussWhite,next,ringAt(outerR-.32,h,s*spanZ),.047);
      if(!isMap)beam(rotor,trussWhite,below,ringAt(outerR-.32,b,-s*spanZ),.034);
    }
  }

  for(const s of [-1,1]){
    for(let i=0;i<21;i++){
      const a=i*TAU/21,b=(i+1)*TAU/21;
      const point=(r,angle)=>ringAt(r,angle,s*lerp(1.85,.78,clamp(r/27.8,0,1)));
      const a0=point(.95,a),out=point(outerR-1.11,a);
      beam(rotor,hoopWire,a0,out,.036);
      if(!isMap||i%3===0){
        const path=(r,t)=>point(r,t+(r/29)*.019);
        const p=path(1.14,a),q=path(outerR-1.11,a);
        beam(rotor,trussWhite,p,q,.062);
        for(let j=0;j<13;j++){
          const v0=lerp(2.1,outerR-1.12,j/13),v1=lerp(2.1,outerR-1.12,(j+1)/13);
          beam(rotor,trussWhite,point(v0,a-.014),point(v1,a+.021),.038);
          if(!isMap)beam(rotor,trussWhite,point(v0,a+.021),point(v1,a-.014),.039);
          const c=point(v0,a);
          beam(rotor,trussWhite,c,ringAt(v1,a,-c.z),.046);
        }
      }
      for(const r of [6.19,10.73,15.45,20.87]){
        beam(rotor,hoopWire,point(r,a),point(r,b),.030);
      }
    }
  }

  // The cabin profiles are swept between eight-corner horizontal sections.
  // Glass and sheet metal remain separate so the seats are visible up close.
  const redCabin=new T.Group(),clearCabin=new T.Group();
  const hatchMaterial=isMap?mapGlass:glass;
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
        const k=(j+1)%8,bottom=rails[i-1],top=rails[i],windowEdge=(j===1||j===3||j===5||j===7);
        const vision=windowEdge&&i>=3&&i<=6;
        const m=vision?hatchMaterial:i===2?deepRed:body;
        quad(p,m,bottom[j],bottom[k],top[k],top[j],1.9);
        if(!isMap&&vision){
          beam(p,deepRed,bottom[j],top[j],.021,.031,cube);
          beam(p,deepRed,bottom[k],top[k],.021,.031,cube);
        }
      }
    }
    flat(p,body,rails.at(-1).map(q=>[q.x,q.z]),-.205,2.1);
    flat(p,vip&&!isMap?crystal:floorBlack,rails[0].map(q=>[q.x,q.z]),-2.110,2.1);
    if(!vip||isMap)box(p,body,0,-2.126,0,1.816,.057,1.55);
    if(!isMap){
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
        box(p,white,0,-1.543,s*.929,1.95,.223,.019);
        box(p,rubber,0,-.419,s*.863,1.826,.029,.021);
        box(p,steel,0,-.494,s*.891,1.42,.041,.02);
        for(const u of [-.71,.71]){
          box(p,deepRed,u,-1.918,s*.868,.104,.072,.023);
        }
      }
      for(const x of [-.638,.638]){
        box(p,white,x,-.271,0,.245,.293,.576);
        put(p,tube,steel,x,-.092,0,.115,.21,.115,alignZ);
      }
      for(const [x,z] of [[0,-.25],[-.48,.38],[.48,.38]]){
        box(p,rubber,x,-.184,z,.342,.058,.35);
      }
      box(p,white,0,-.311,0,1.33,.056,.86);
    }else{
      for(const s of [-1,1])box(p,white,0,-1.55,s*.943,1.91,.22,.017);
    }
  }
  pod(redCabin,false);
  pod(clearCabin,true);
  const specialIndex=22,positions=Array.from({length:cabins},()=>v(0,0,0)),animated=[],decals=[];
  function addCabinBatch(g,m,poses,index) {
    const count=index.length*poses.length,mesh=new T.InstancedMesh(g,m,count);
    mesh.instanceMatrix.setUsage(isMap?T.StaticDrawUsage:T.DynamicDrawUsage);
    mesh.frustumCulled=false;mesh.castShadow=false;mesh.receiveShadow=!isMap;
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
  if(!isMap){
    const graphic=canvasMap(1024,1024,c=>{
      c.clearRect(0,0,1024,1024);
      for(let i=0;i<cabins;i++){
        const x=i%7*144,y=Math.floor(i/7)*160;
        c.fillStyle="#a12032";c.font="700 45px Arial";c.textAlign="center";c.textBaseline="middle";
        c.fillText(i===specialIndex?"AIA ALTA":"AIA",x+72,y+113,128);
        c.fillStyle="#f7ece7";c.font="600 30px Arial";c.fillText(String(i+1),x+118,y+39,35);
      }
    });
    const m=new T.MeshBasicMaterial({map:graphic,transparent:true,depthWrite:false,side:T.DoubleSide});
    for(let i=0;i<cabins;i++){
      const x=i%7*144/1024,y=Math.floor(i/7)*160/1024,w=144/1024,h=160/1024;
      const geometry=new T.PlaneGeometry(1.08,1.24);
      const uv=geometry.attributes.uv;
      for(let j=0;j<uv.count;j++)uv.setXY(j,x+uv.getX(j)*w,1-y-h+uv.getY(j)*h);
      for(const s of [-1,1]){
        const o=new T.Mesh(geometry,m);o.renderOrder=3;
        o.rotation.y=s===1?0:PI;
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

  // Two loading platforms sit beside the rim. Keep the central swept
  // channel clear under the bottom gondola and the tyre drive visible.
  const platform=.532;
  for(const [x0,x1,z0,z1] of [[-13.53,13.28,-7.38,-1.33],[-13.53,13.28,1.34,5.63]]){
    box(station,edgeConcrete,(x0+x1)*.5,.257,(z0+z1)*.5,x1-x0,.516,z1-z0);
    flat(station,deck,rect(x0,x1,z0,z1),platform,4.36);
    for(const z of [z0,z1]){
      box(station,aluminium,(x0+x1)*.5,platform-.051,z,x1-x0,.103,.117);
    }
    handrail(station,v(x0,platform,z0),v(x1,platform,z0),{material:aluminium,panel:true,spacing:1.69});
    handrail(station,v(x0,platform,z1),v(x0,platform,z0),{material:aluminium,panel:true,spacing:1.69});
    handrail(station,v(x1,platform,z1),v(x1,platform,z0),{material:aluminium,panel:true,spacing:1.69});
    if(!isMap){
      const edgeZ=z0>0?z0+.073:z1-.073;
      for(let i=0;i<171;i++){
        const x=lerp(x0+.065,x1-.072,i/171);
        box(station,gold,x,platform+.015,edgeZ,.087,.015,.241);
      }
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
      if(!isMap)box(station,iron,x,.148*i+.129,z-1.11+i*.26,2.61,.025,.044);
    }
    for(const s of [-1,1])handrail(station,v(x+s*1.35,.07,z-1.12),v(x+s*1.35,platform,z+.05),
      {material:aluminium,spacing:.64});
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

  // Tensioned sails and handrails lead to the ticket windows on the
  // waterfront side. The red Vitality Hub and carousel are kept off-axis.
  function facadeWindow(p,x,z,y,w,h,signText){
    box(p,aluminium,x,y,z,w+.096,h+.103,.117);
    box(p,mapGlass,x,y,z+.065,w-.064,h-.068,.062);
    for(const u of [-.30,.31])box(p,iron,x+u*w,y,z+.102,.041,h-.04,.041);
    box(p,steel,x,y-h*.48,z+.145,w+.11,.074,.361);
    sign(p,signText,x,y+h*.64,z+.09,w,.26,0,"#f2eadf");
  }
  function pavilion(p,x,z,w,d,h,name) {
    const outline=rect(x-w*.5,x+w*.5,z-d*.5,z+d*.5);
    box(p,paint,x,.5*h,z,w,h,d);
    for(const U of [x-w*.5+.076,x+w*.5-.076]){
      box(p,deepRed,U,h*.5,z,.117,h,d);
    }
    box(p,deepRed,x,h+.074,z,w+.315,.205,d+.31);
    flat(p,cement,outline,h+.196,4.66);
    for(let i=1;i<Math.round(w/.91);i++){
      box(p,steel,x-w*.5+i*.89,h+.207,z,.023,.027,d-.022);
    }
    facadeWindow(p,x,z+d*.5,1.47,Math.max(.89,w*.419),1.12,"");
    if(w>5){
      facadeWindow(p,x-w*.33,z+d*.5,1.47,w*.177,1.12,"");
      box(p,offwhite,x+w*.32,1.18,z+d*.5+.043,w*.171,2.36,.065);
      box(p,glass,x+w*.32,1.716,z+d*.5+.10,w*.132,1.18,.053);
    }
    sign(p,name,x,h-.311,z+d*.5+.085,w*.87,.397,0);
    for(const s of [-1,1]){
      box(p,aluminium,x+s*w*.40,h-.57,z+d*.5+.098,.111,.068,.215);
      box(p,warmLED,x+s*w*.40,h-.63,z+d*.5+.104,.077,.039,.156);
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
    const segments=isMap?7:12;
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
    if(!isMap)beam(queue,paint,a.clone().add(v(0,.68,0)),b.clone().add(v(0,.68,0)),.032,.065,cube);
  }
  if(!isMap){
    for(const x of [-17.23,-13.26,-9.29,-5.33,-1.36,2.61,6.58,10.55,14.52,18.48]){
      put(queue,tube,iron,x,.54,-16.21,.027,1.05,.027);
      put(queue,tube,iron,x,.041,-16.21,.132,.071,.132);
    }
    sign(queue,"HONG KONG OBSERVATION WHEEL",-1.3,2.62,-15.49,8.04,.38,PI,"#fff6e7","#ac2837");
    sign(queue,"登 車 區   BOARDING",11.95,2.12,-15.43,3.84,.403,PI,"#f0eee2","#4a5656");
  }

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
  if(!isMap){
    for(let i=0;i<lease.length;i++){
      const p=lease[i],q=lease[(i+1)%lease.length],a=v(p[0],.019,p[1]),b=v(q[0],.021,q[1]);
      if(i===10||i===11||i===14)continue;
      beam(park,edgeConcrete,a,b,.163,.198,cube);
    }
    function tree(p,x,z,h){
      const a=v(x,.04,z),b=v(x+.13,h*.71,z+.09);
      beam(p,bark,a,b,h*.031);
      for(let i=0;i<11;i++){
        const angle=i*2.39996,rr=h*(.105+random()*.181);
        const f=b.clone().add(v(Math.cos(angle)*rr,h*(random()*.235+.075),Math.sin(angle)*rr));
        beam(p,bark,b.clone().lerp(a,.3+random()*.4),f,h*.0086);
        for(let j=0;j<7;j++){
          const r=h*(.085+random()*.067),d=h*.27;
          put(p,j%3?leaf:seedLeaf,greenery[(i+j)%greenery.length],f.x+(random()-.5)*d,f.y+(random()-.5)*d*.67,
            f.z+(random()-.5)*d,r*1.14,r*.89,r*1.14,angle);
        }
      }
    }
    for(const [x,z,h] of [[-33.87,15.3,3.89],[-36.11,22.23,4.12],[-40.67,30.11,4.31],
      [-43.14,34.99,3.78],[-49.52,43.08,3.75],[12.49,45.02,3.85],[22.81,46.49,3.33],
      [36.07,42.13,4.29],[32.26,16.62,3.86],[-31.19,-15.55,3.58]]){
      box(park,stoneBox,x,.227,z,1.83,.457,1.57);
      box(park,soil,x,.47,z,1.61,.049,1.39);
      tree(park,x,z,h);
    }
    const lowHedge=(p,x,z,length,width,angle)=>{
      const s=Math.sin(angle),c=Math.cos(angle);
      box(p,stoneBox,x,.184,z,length,.362,width,angle);
      box(p,soil,x,.366,z,length-.105,.037,width-.109,angle);
      for(let j=0;j<Math.ceil(length/.238);j++){
        const a=-length*.46+j*.228,b=(random()-.5)*width*.55,h=.12+random()*.18;
        for(const sgn of [-1,1]){
          put(p,leaf,greenery[j%greenery.length],x+a*c+(b+.135*sgn)*s,.91*h+.415,
            z-a*s+(b+.135*sgn)*c,.195,.162+h*.32,.177,j);
        }
      }
    };
    for(const [x,z,l,d,a] of [[-28.3,-20.92,5.1,1.03,-.10],[-13.62,-22.12,6.27,1.04,0],
      [2.31,-22.11,5.74,1.05,0],[11.19,-22.16,4.92,1.03,0],
      [-25.85,14.25,5.56,.92,-.4],[-17.22,18.27,5.78,.94,.33],
      [3.49,23.91,5.77,1.05,.09],[11.11,22.93,5.47,1.02,.26]]){
      lowHedge(park,x,z,l,d,a);
    }
    for(const [x,z,h,m] of [[-32.1,-17.52,5.01,red],[-19.72,-21.57,5.82,greenery[2]],[-4.62,-20.61,6.16,red],
      [5.81,-20.63,5.97,greenery[2]],[19.78,-23.93,5.28,red],[30.81,-18.07,5.11,greenery[2]]]){
      const a=v(x,h,z),b=v(x,.17,z);
      beam(park,aluminium,a,b,.045);
      box(park,edgeConcrete,x,.082,z,.38,.161,.36);
      const v0=v(x+.053,h-.16,z),v1=v(x+.94,h-.19,z+.05);
      const v2=v(x+.83,h-2.39,z+.16),v3=v(x+.054,h-2.31,z+.01);
      quad(park,m,v0,v1,v2,v3);quad(park,m,v1,v0,v3,v2);
      sign(park,"AIA",x+.459,h-.67,z-.022,.647,.32,PI);
      sign(park,m===red?"Vitality":"PARK",x+.449,h-1.19,z-.024,.684,.18,PI);
    }
    for(const x of [-7.52,7.49]){
      const z=-25.84;
      box(park,edgeConcrete,x,.083,z,1.66,.172,1.62);
      box(park,deepRed,x,1.47,z,1.34,2.80,1.34);
      box(park,offwhite,x,2.41,z,1.39,.61,1.38);
      sign(park,"AIA  Vitality",x,2.42,z-.706,1.32,.335,PI,"#a32037");
      sign(park,"PARK",x,2.185,z-.706,1.20,.174,PI,"#a32037");
      sign(park,"香港摩天輪",x,1.46,z-.683,1.15,.235,PI);
      sign(park,"HK OBSERVATION WHEEL",x,1.16,z-.685,1.19,.126,PI);
    }
    for(const [x,z,l,a] of [[-36.18,11.48,2.69,-.24],[-31.61,18.12,2.77,-.16],
      [-29.64,24.28,2.78,.19],[9.26,25.02,2.51,.23],[29.93,19.51,2.45,1.13],[28.01,43.82,2.47,-.15]]){
      box(park,timber,x,.463,z,l,.098,.511,a);
      box(park,timber,x,.783,z+.23,l,.398,.078,a);
      for(const s of [-1,1])box(park,iron,x+s*l*.31,.213,z,.145,.427,.462,a);
    }
  }

  if(!isMap){
    // Carousel at the southern lawn. The decorated fascia, brass poles,
    // and carved horse profiles are independent geometry beneath the canopy.
    const carousel=group("wheel_classic_carousel",park),CX=23.37,CZ=31.48,R=6.99;
    flat(carousel,boardwalk,circ(CX,CZ,R),.40,4.71);
    put(carousel,round,darkSteel,CX,.167,CZ,R+.06,.33,R+.06);
    put(carousel,round,gold,CX,1.91,CZ,1.12,3.74,1.12);
    const carPoint=(r,j,y)=>v(CX+r*Math.cos(j*TAU/16),y,CZ+r*Math.sin(j*TAU/16));
    const brass=std("#9f753d",.39,{metalness:.25}),carnivalBlue=std("#264d65",.59),
      carnivalGold=std("#bd8842",.59),carnivalRed=std("#812b3c",.58);
    const moulding=canvasMap(768,216,(c,w,h)=>{
      c.fillStyle="#38221d";c.fillRect(0,0,w,h);
      c.strokeStyle="#dbaf6e";c.lineWidth=11;
      c.strokeRect(7,10,w-14,h-21);
      for(let n=0;n<5;n++){
        const x=(n+.5)*w/5,y=101;
        c.fillStyle=n%2?"#364952":"#853845";
        c.beginPath();c.ellipse(x,y,54,70,0,0,TAU);c.fill();c.stroke();
        for(const s of [-1,1]){
          c.lineWidth=3;
          c.beginPath();c.moveTo(x,y+57);c.bezierCurveTo(x+s*55,y+34,x+s*22,y-29,x+s*43,y-39);
          c.bezierCurveTo(x+s*65,y-52,x+s*60,y-7,x+s*48,y-19);c.stroke();
        }
      }
    });
    const frieze=std("#f5e0c3",.52,{map:moulding,side:T.DoubleSide});
    for(let i=0;i<16;i++){
      const a=carPoint(R,i,4.18),b=carPoint(R,i+1,4.18),c=carPoint(R,i+1,4.79),d=carPoint(R,i,4.79);
      const p=v(CX,6.84,CZ);
      poly(carousel,i%2?darkBlue:clothCream,[b,a,p],[0,0,1,0,.5,1]);
      poly(carousel,frieze,[b,a,d,c],[0,0,1,0,1,1,0,1]);
      const e=carPoint(1.7,i,4.27),f=carPoint(1.7,i+1,4.27);
      quad(carousel,i%2?carnivalBlue:carnivalRed,a,b,f,e,3.26);
      beam(carousel,carnivalGold,a,e,.101,.076,cube);
      beam(carousel,gold,a,b,.07,.073,cube);
      beam(carousel,gold,d,c,.064,.067,cube);
      beam(carousel,gold,d,p,.044);
      for(let j=1;j<7;j++){
        const x=a.clone().lerp(b,j/7);
        put(carousel,leaf,warmLED,x.x,x.y+.151,x.z,.057,.057,.057);
      }
      const angle=(i+.17)*TAU/16,px=CX+R*.72*Math.cos(angle),pz=CZ+R*.72*Math.sin(angle);
      beam(carousel,brass,v(px,.44,pz),v(px,4.18,pz),.043);
      const horse=(u,y,w=0)=>v(px-Math.sin(angle)*u+Math.cos(angle)*w,y,
        pz+Math.cos(angle)*u+Math.sin(angle)*w);
      const height=1.25+i%3*.18,m=i%5===0?timber:offwhite,tack=i%2?paint:carnivalBlue;
      const body=horse(0,height);
      put(carousel,leaf,m,body.x,body.y,body.z,.696,.367,.253,-angle-PI/2);
      const chest=horse(.40,height+.27),head=horse(.73,height+.65),snout=horse(1.04,height+.52);
      beam(carousel,m,chest,head,.226);beam(carousel,m,head,snout,.165);
      const crest=horse(.56,height+.76),withers=horse(.20,height+.32);
      beam(carousel,timber,crest,withers,.054,.094);
      const muzzle=horse(1.04,height+.52);
      put(carousel,leaf,m,muzzle.x,muzzle.y,muzzle.z,.15,.105,.12,-angle-PI/2);
      const seat=horse(-.04,height+.314);
      put(carousel,leaf,tack,seat.x,seat.y,seat.z,.399,.152,.287,-angle-PI/2);
      for(const s of [-1,1]){
        const cap=horse(.14,height+.35,s*.22),skirt=horse(-.18,height-.09,s*.239),stirrup=horse(.03,height-.28,s*.291);
        beam(carousel,tack,cap,skirt,.11,.099);
        beam(carousel,carnivalGold,cap,cap.clone().lerp(skirt,.55),.036);
        put(carousel,seedLeaf,brass,stirrup.x,stirrup.y,stirrup.z,.067,.093,.044);
        const eye=horse(.80,height+.676,s*.127);
        put(carousel,seedLeaf,iron,eye.x,eye.y,eye.z,.037,.024,.034);
        beam(carousel,carnivalGold,horse(.68,height+.762,s*.13),horse(.903,height+.55,s*.129),.025);
        for(const t of [-.415,.435]){
          const shoulder=horse(t,height-.11,s*.145),knee=horse(t+.21,height-.44,s*.173),
            foot=horse(t+.115,height-.737,s*.177);
          beam(carousel,m,shoulder,knee,.094);beam(carousel,m,knee,foot,.075);
          put(carousel,seedLeaf,iron,foot.x,foot.y,foot.z,.099,.082,.097);
        }
        const ear=horse(.69,height+.81,s*.085);
        beam(carousel,m,ear,ear.clone().add(v(0,.16,0)),.054);
      }
      const tail=horse(-.62,height+.09);
      beam(carousel,timber,tail,horse(-.89,height-.36),.074);
      if(i!==10)handrail(carousel,carPoint(R+.74,i,.047),carPoint(R+.74,i+1,.047),{material:darkSteel,h:.95,spacing:.39});
    }
    put(carousel,leaf,gold,CX,6.932,CZ,.24,.27,.24);
    const crest=canvasMap(768,166,c=>{
      c.fillStyle="#762932";c.fillRect(0,0,768,166);
      c.strokeStyle="#d5a260";c.lineWidth=10;c.strokeRect(9,9,750,148);
      c.fillStyle="#f2d4ad";c.font="bold 76px Georgia";c.textAlign="center";c.fillText("CLASSIC CAROUSEL",384,109);
    });
    const sign=new T.Mesh(new T.PlaneGeometry(3.22,.60), new T.MeshBasicMaterial({map:crest}));
    sign.position.set(CX,4.93,CZ-R+.076);sign.rotation.y=PI;carousel.add(sign);
  }

  if(!isMap){
    // Quay alignment and the pier access match the aerial and shoreline.
    // The water falls away at the limits of the studio cutout.
    const seaTop=-.91;
    flat(quay,brickPaving,[[-65,-74.43],[58.18,-73.20],[65.06,-40.03],[53.31,-24.20],[41.83,-25.92],
      [-42.52,-27.19],[-51.0,-21.75],[-59.96,-30.63]],-.035,4.42);
    flat(quay,creamPaving,[[-65,-74.43],[58.18,-73.20],[58.41,-67.89],[-65,-69.21]],.010,4.12);
    quad(quay,seaWall,v(-65,-.048,-74.43),v(58.18,-.048,-73.2),
      v(58.18,-1.74,-73.2),v(-65,-1.74,-74.43),4.6);
    const wallParts=[[-65,-58.8],[-43.06,24.04],[42.19,58.18]];
    for(const [x0,x1] of wallParts){
      const start=v(x0,.014,-73.86-(.006*-x0)),end=v(x1,.014,-73.86-(.006*-x1));
      beam(quay,edgeConcrete,start,end,.315,.39,cube);
      handrail(quay,start,end,{material:darkBlue,spacing:1.72,h:1.089});
    }
    for(const [s,shore,land,width] of [
      [-1,[-65,-74.43],[-59.96,-30.63],43.8],[1,[58.18,-73.2],[65.06,-40.03],33.51]
    ]){
      const pos=[],uv=[],color=[],ids=[];
      const cols=16,rows=8;
      for(let i=0;i<=cols;i++)for(let j=0;j<=rows;j++){
        const u=i/cols,t=j/rows,x=lerp(shore[0],land[0],t)+s*(width*u-.62);
        const z=lerp(shore[1],land[1],t)+u*lerp(s>0?.49:14.8,-12.0,t);
        const a=(1-T.MathUtils.smoothstep(u,.12,1))*(1-T.MathUtils.smoothstep(t,.70,1)*T.MathUtils.smoothstep(u,0,.53));
        pos.push(x,-.038,z);uv.push(x/4.42,z/4.42);color.push(1,1,1,a);
        const k=i*(rows+1)+j;
        if(i<cols&&j<rows){
          const right=k+rows+1;
          if(s<0)ids.push(k,right,right+1,k,right+1,k+1);
          else ids.push(k,k+1,right+1,k,right+1,right);
        }
      }
      const geom=new T.BufferGeometry();
      geom.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      geom.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
      geom.setAttribute("color",new T.Float32BufferAttribute(color,4));
      geom.setIndex(ids);geom.computeVertexNormals();
      const m=brickPaving.clone();m.transparent=true;m.vertexColors=true;m.depthWrite=false;
      const transition=new T.Mesh(geom,m);transition.renderOrder=1;transition.receiveShadow=true;quay.add(transition);
    }
    const roofSheet=std("#8faaa9",.56,{side:T.DoubleSide,metalness:.18});
    const roofTranslucent=std("#a9bfc4",.47,{side:T.DoubleSide,transparent:true,opacity:.67,depthWrite:false});
    const concreteWall=seaWall.clone();concreteWall.side=T.DoubleSide;
    function pier(number,outline){
      const [lo,pierRoot]=outline[0],hi=outline.at(-1)[0],cx=(lo+hi)*.5;
      const zTip=Math.min(...outline.map(([,z])=>z)),front=pierRoot+3.6,tail=zTip+7.67;
      const p=group("wheel_pier_"+number,quay);
      flat(p,brickPaving,outline,-.014,4.17);
      for(let i=0;i<outline.length-1;i++){
        const a=outline[i],b=outline[i+1],l=v(a[0],-.011,a[1]),r=v(b[0],-.011,b[1]);
        quad(p,concreteWall,l,r,r.clone().add(v(0,-.86,0)),l.clone().add(v(0,-.86,0)),4.31);
        if(i>0&&i<outline.length-2)handrail(p,l,r,{material:aluminium,spacing:1.41,h:.94});
      }
      const stairs=[pierRoot-21.2,pierRoot-41.75,pierRoot-62.4];
      const rampW=3.49;
      for(const [s,x] of [[-1,lo+.68],[1,hi-.68]]){
        for(let z=pierRoot-2.8;z>zTip+4.26;z-=1.11){
          if(stairs.some(a=>Math.abs(z-a)<rampW*.51))continue;
          box(p,rubber,x,-.734,z,.35,1.614,.211);
          box(p,darkSteel,x-s*.105,-.667,z,.143,1.314,.231);
        }
        let railStart=pierRoot-.52;
        for(const railEnd of [...stairs.map(a=>a+rampW*.55),zTip+5.6]){
          handrail(p,v(x,.02,railStart),v(x,.02,railEnd),{material:aluminium,spacing:1.31,h:.95});
          railStart=railEnd-rampW*1.1;
        }
        for(const [i,z] of stairs.entries()){
          box(p,edgeConcrete,x,-.743,z,2.14,.189,rampW);
          for(let j=0;j<7;j++){
            box(p,cement,x-s*(j*.244+.90),-.676+j*.103,z,.245,.13,rampW);
          }
          for(const t of [-1,1]){
            handrail(p,v(x-s*.34,-.71,z+t*rampW*.50),v(x-s*2.66,.026,z+t*rampW*.50),
              {material:aluminium,spacing:1.0,h:.92});
          }
          box(p,aluminium,x-s*2.08,.439,z+2.19,.072,.824,.064);
          sign(p,String(i+1),x-s*2.1,.78,z+2.24,.35,.28,0,"#273537","#edcd67");
        }
      }
      const eave=3.68,crown=number===9?1.30:.99,half=(hi-lo)*.376,bays=Math.ceil((front-tail)/4.72);
      const section=(angle,z,y=0)=>v(cx+Math.cos(angle)*half,eave+Math.sin(angle)*crown+y,z);
      for(let i=0;i<=bays;i++){
        const z=lerp(front,tail,i/bays),bayside=section(0,z).x-cx;
        for(const s of [-1,1]){
          const x=cx+s*(bayside-.33);
          box(p,offwhite,x,eave*.5,z,.214,eave,.248);
          box(p,seaWall,x,.188,z,.325,.38,.344);
          beam(p,aluminium,v(x,2.91,z),v(x-s*.76,3.84,z),.064,.086,cube);
        }
        for(let j=0;j<12;j++){
          const a=j*PI/12,b=(j+1)*PI/12,l=section(a,z),r=section(b,z);
          beam(p,steel,l,r,.060,.077,cube);
          if(i===0){
            beam(p,white,v(l.x,eave-.076,z),l,.043,.057,cube);
            beam(p,white,v(l.x,eave-.076,z),v(r.x,eave-.076,z),.049,.055,cube);
          }
          if(i===bays)continue;
          const z1=lerp(front,tail,(i+1)/bays);
          quad(p,i<2?roofTranslucent:roofSheet,l.clone().add(v(0,.026,0)),
            r.clone().add(v(0,.026,0)),section(b,z1,.026),section(a,z1,.026),2.2);
          if(j%2===0)beam(p,aluminium,l,section(a,z1),.035,.051,cube);
        }
        if(i%3===1)box(p,warmLED,cx,3.83,z,.207,.047,1.08);
      }
      const d=new T.Mesh(new T.CircleGeometry(.582,32),new T.MeshStandardMaterial({color:"#e7e5d9"}));
      d.position.set(cx,eave+.45,front+.096);p.add(d);
      sign(p,String(number),cx,eave+.47,front+.102,.94,.726,0,"#313d3d");
      sign(p,"中環 "+number+" 號碼頭",cx+half-1.07,2.7,front+.029,1.97,.24,0,"#eae6db","#395058");
      for(const s of [-1,1]){
        beam(p,aluminium,v(cx+s*half,eave,front),v(cx+s*half,eave,tail),.088,.115,cube);
        for(const z of [pierRoot-15.8,pierRoot-35.8,pierRoot-57.8]){
          box(p,iron,cx+s*(half-1.08),.493,z,1.67,.093,.424);
          for(const t of [-1,1])box(p,iron,cx+s*(half-1.08)+t*.63,.232,z,.088,.468,.339);
        }
      }
    }
    pier(9,[[-58.78,-74.84],[-58.12,-109.01],[-57.79,-144.52],[-55.78,-148.69],
      [-52.8,-151.22],[-49.16,-152.26],[-45.88,-151.84],[-42.61,-149.75],
      [-40.66,-146.66],[-39.91,-142.9],[-40.36,-109.13],[-40.84,-74.58]]);
    pier(10,[[24.02,-73.67],[25.28,-142.47],[26.44,-146.49],[29.76,-150.0],
      [32.12,-150.81],[34.39,-150.8],[38.99,-149.32],[41.71,-146.67],[42.4,-143.43],[42.15,-73.41]]);
    for(const [x,z] of [[-62.12,-69.73],[-41.08,-69.36],[-15.5,-69.12],[12.8,-68.93],[47.7,-68.61]]){
      beam(quay,iron,v(x,0,z),v(x,3.8,z),.049);
      box(quay,aluminium,x,3.76,z,.219,.156,.339);
      box(quay,warmLED,x,3.674,z,.164,.025,.256);
    }

    const steps=112,rows=24;
    const pos=[],uv=[],color=[],ids=[];
    for(let i=0;i<=rows;i++)for(let j=0;j<=steps;j++){
      const s=j/steps,t=i/rows,x=lerp(-101,97,s),z=-73.94-t*106;
      const z2=z+Math.sin(s*PI*3)*t*1.7,y=seaTop-.035*Math.sin(s*PI*10)*Math.sin(t*PI*9);
      const f=(1-T.MathUtils.smoothstep(t,.72,1))*
        T.MathUtils.smoothstep(s,0,.14)*(1-T.MathUtils.smoothstep(s,.86,1));
      pos.push(x,y,z2);uv.push(x/12.7,z2/12.7);color.push(.97,.99,1,f*.95);
      const a=i*(steps+1)+j;
      if(i<rows&&j<steps)ids.push(a,a+1,a+steps+2,a,a+steps+2,a+steps+1);
    }
    const geom=new T.BufferGeometry();
    geom.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geom.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    geom.setAttribute("color",new T.Float32BufferAttribute(color,4));
    geom.setIndex(ids);geom.computeVertexNormals();
    const waterMat=water.clone();
    waterMat.transparent=true;waterMat.vertexColors=true;waterMat.depthWrite=false;
    const ocean=new T.Mesh(geom,waterMat);ocean.renderOrder=1;sea.add(ocean);

    const reflection=canvasMap(640,512,(c,w,h)=>{
      c.clearRect(0,0,w,h);
      for(let i=0;i<2200;i++){
        const t=random(),y=h*t,x=w*.5+(random()-.5)*w*(.52+t*.36);
        const centre=1-Math.abs(x-w*.5)/(w*.5);
        const strength=(1-t)**1.55*centre*centre;
        const length=2+random()*(8+18*t);
        c.fillStyle=i%7===0?"#ffa253":i%3===0?"#9a83f4":"#ea5064";
        c.globalAlpha=random()*strength*.48;
        c.fillRect(x-length*.5+Math.sin(y*.31)*8,y,length,1+random()*1.9);
      }
    });
    const glints=new T.Mesh(new T.PlaneGeometry(110,77),new T.MeshBasicMaterial({
      map:reflection,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,opacity:.64
    }));
    glints.rotation.x=-PI/2;glints.position.set(0,seaTop+.06,-112);glints.renderOrder=2;night.add(glints);
  }

  for(const {p,m,vertices,indices,uv} of panels.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(indices);g.computeVertexNormals();
    const idx=podIndices(p);
    if(idx){addCabinBatch(g,m,[identity],idx);continue;}
    const o=new T.Mesh(g,m);o.castShadow=!isMap&&!m.transparent;o.receiveShadow=!isMap;p.add(o);
  }
  for(const {p,g,m,poses} of instances.values()){
    const idx=podIndices(p);
    if(idx){addCabinBatch(g,m,poses,idx);continue;}
    const o=new T.InstancedMesh(g,m,poses.length);
    poses.forEach((a,j)=>o.setMatrixAt(j,a));
    o.computeBoundingBox();o.castShadow=!isMap&&!m.transparent;o.receiveShadow=!isMap;p.add(o);
  }
  setAngle(0);
  // Raycasting the fixed map uses standard bounds. The studio instances can
  // move beyond their initial per-material bounds, so culling stays disabled.
  for(const {mesh} of animated)mesh.computeBoundingBox();
  root.userData.pivots=positions;
  if(!isMap)root.userData.advancePreview=seconds=>setAngle((seconds*.020)%TAU);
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
    night:{target:[1.1,23.96,-12.2],theta:2.78,phi:1.38,span:82,frameWidth:111,exposure:1.06,lightScale:[.25,.17,.23]}
  };
  if(!isMap){
    for(const [color,w,d,x,y,z] of [["#ff99c5",1000,48,0,20,-7.6],["#dda0ed",365,35,1.6,5.4,-9.5],
      ["#ffd3a1",165,23,12.5,4.73,-14.22],["#ffdcb3",225,31,-49.51,3.64,-85.12]]){
      const light=new T.PointLight(color,w,d,2);
      light.position.set(x,y,z);night.add(light);
    }
  }
  root.userData.setPreviewView=view=>{
    const dark=view==="night";
    landscape.visible=!isMap&&["piers","harbour","night"].includes(view);
    night.visible=!isMap&&dark;
    rotorLighting.visible=!isMap&&dark;
    for(const face of nightBrandFaces)face.visible=dark;
    trussWhite.emissive.set("#ee597c");trussWhite.emissiveIntensity=dark?.48:0;
    hoopWire.emissive.set("#9973bf");hoopWire.emissiveIntensity=dark?.39:0;
    ringSteel.emissive.set("#f55271");ringSteel.emissiveIntensity=dark?.45:0;
    if(!isMap)setAngle(0);
  };
  root.userData.setPreviewView("map");
  return root;
};
