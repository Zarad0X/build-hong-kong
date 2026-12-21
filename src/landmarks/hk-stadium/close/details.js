// Hong Kong Stadium close-exterior & viewer details (loaded on demand for mapExterior & viewer ONLY).
// Mounts all 5 Blender 5.2.6 LTS sculpted geometries identically in mapExterior & viewer (53 instances total),
// plus stepped green seating-row textures, verified permanent stadium signage, twin South Stand scoreboards,
// linear fascia scoreboards, pitch goals, stair handrails, NW pavilion mullions, realistic royal palms & night rig.
window.hkStadiumCloseDetails=({T,hk,M,groups,helpers,data})=>{
  const {pitchGrp,bowlGrp,concourseGrp,roofGrp,scoreGrp,nightGrp,valleyGrp,roadGrp,rotunda,bridgeGrp,nwPav}=groups;
  const {boxGeo,cylGeo,addBox,makeInst,M4,rodMat}=helpers;
  const {rakerSlots,floodSlots}=data;

  // Crisp stepped forest-green stadium seating rows texture (matches 10.jpg, int_1.jpg & ext_2026.jpg)
  const seatTex=hk.canvas(256,256,(ctx,w,h)=>{
    ctx.fillStyle="#224130";ctx.fillRect(0,0,w,h);
    for(let row=0;row<16;row++){
      const y=row*(h/16);
      ctx.fillStyle="#2f5741";ctx.fillRect(0,y,w,6);
      ctx.fillStyle="#162b1f";ctx.fillRect(0,y+6,w,4);
      ctx.fillStyle="#3a443e";ctx.fillRect(0,y+10,w,6);
      for(let col=0;col<16;col++){
        ctx.fillStyle=col%2?"rgba(255,255,255,.06)":"rgba(0,0,0,.08)";
        ctx.fillRect(col*(w/16),y,w/16-2,6);
      }
    }
  });
  seatTex.wrapS=seatTex.wrapT=T.RepeatWrapping;seatTex.repeat.set(1,1);
  M.seatGreen.map=seatTex;M.seatGreen.color.setHex(0xffffff);M.seatGreen.needsUpdate=true;
  M.seatGreenDark.map=seatTex;M.seatGreenDark.color.setHex(0xd4dcd6);M.seatGreenDark.needsUpdate=true;

  function signPlane(parent,w,h,x,y,z,ry,cw,ch,paint,emissive=0,rx=0,rz=0){
    const tex=hk.canvas(cw,ch,paint);
    tex.anisotropy=4;
    const mat=new T.MeshStandardMaterial({
      map:tex,roughness:.44,metalness:.06,
      emissive:emissive?0xffffff:0x000000,
      emissiveMap:emissive?tex:null,
      emissiveIntensity:emissive
    });
    const m=new T.Mesh(new T.PlaneGeometry(w,h),mat);
    m.position.set(x,y,z);m.rotation.set(rx,ry,rz);
    parent.add(m);
    return {mesh:m,mat};
  }

  function drawStadiumEmblem(ctx,cx,cy,r){
    ctx.save();
    ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fillStyle="#c9242b";ctx.fill();
    ctx.strokeStyle="#ffffff";ctx.lineWidth=r*.14;ctx.lineCap="round";
    ctx.beginPath();ctx.arc(cx-r*.1,cy+r*.25,r*.65,-Math.PI*.85,-Math.PI*.15);ctx.stroke();
    ctx.beginPath();ctx.arc(cx+r*.15,cy-r*.25,r*.52,Math.PI*.1,Math.PI*.85);ctx.stroke();
    ctx.fillStyle="#ffffff";ctx.beginPath();ctx.arc(cx+r*.22,cy-r*.36,r*.14,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }

  // =========================================================================
  // 1. BLENDER 5.2.6 LTS SCULPTED HYBRID ASSETS (mounted identically in mapExterior & viewer!)
  // =========================================================================

  // 1a. Doubly-Curved 12-Bay Scalloped White PTFE Tensile Roof Wings (hkStadiumRoofMembrane x 2)
  const roofGeo=window.hkStadiumRoofMembrane(T);
  makeInst(roofGrp,roofGeo,M.ptfe,[M4(0,0,0,1,1,1,0),M4(0,0,0,1,1,1,Math.PI)]);

  // 1b. 240 m-Arc, 12 deg Inclined 4-Chord Tubular Steel Warren Main Arches (hkStadiumMainArch x 2)
  const archGeo=window.hkStadiumMainArch(T);
  makeInst(roofGrp,archGeo,M.archSteel,[M4(0,0,0,1,1,1,0),M4(0,0,0,1,1,1,Math.PI)]);

  // 1c. Sculptural Pierced V-Branched Architectural Concrete Raker Buttresses (hkStadiumRakerFin x 25)
  const rakerGeo=window.hkStadiumRakerFin(T);
  const rakerMats=rakerSlots.map(r=>M4(r.x,r.y,r.z,1,1,1,r.ry));
  makeInst(concourseGrp,rakerGeo,M.concrete,rakerMats);

  // 1d. Monumental Faceted Concrete Arch Thrust Blocks & Steel Clevis Anchors (hkStadiumThrustBlock x 4)
  const thrustGeo=window.hkStadiumThrustBlock(T);
  const thrustLocs=[
    {x:29.8,y:1.6,z:112.0,ry:0,label:"nw"},
    {x:-29.8,y:1.6,z:112.0,ry:0,label:"ne"},
    {x:29.8,y:1.6,z:-112.0,ry:Math.PI,label:"sw"},
    {x:-29.8,y:1.6,z:-112.0,ry:Math.PI,label:"se"},
  ];
  makeInst(concourseGrp,thrustGeo,M.concreteWhite,thrustLocs.map(t=>M4(t.x,t.y,t.z,1,1,1,t.ry)));

  // 1e. Suspended 12-Lamp Stadium Floodlight Banks & Catwalk Gantries (hkStadiumFloodBank x 20)
  const floodGeo=window.hkStadiumFloodBank(T);
  makeInst(roofGrp,floodGeo,M.darkSteel,floodSlots.map(f=>M4(f.x,f.y,f.z,1,1,1,f.ry)));
  const lampStripMats=floodSlots.map(f=>M4(f.x-f.side*.58,f.y-1.24,f.z,.20,.84,7.6,f.ry,0,f.side*.56));
  makeInst(roofGrp,boxGeo,M.lampLens,lampStripMats);

  // =========================================================================
  // 2. PERMANENT ARCHITECTURAL SIGNAGE (100% verified from Wikimedia Commons photos)
  // =========================================================================

  // 2a. North Center Bridge Permanent Plaque: Emblem + "香港大球場 HONG KONG STADIUM" (HongKongStadium_MainGate.jpg)
  signPlane(bridgeGrp,4.6,3.1,0,3.68,1.36,0,512,350,(ctx,w,h)=>{
    ctx.fillStyle="#eaebe6";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#c2c5bf";ctx.lineWidth=6;ctx.strokeRect(4,4,w-8,h-8);
    drawStadiumEmblem(ctx,w/2,88,48);
    ctx.fillStyle="#22303e";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 52px 'Noto Serif TC','Noto Sans TC',serif";
    ctx.fillText("香 港 大 球 場",w/2,202);
    ctx.font="700 31px 'Georgia',serif";
    ctx.fillText("HONG KONG STADIUM",w/2,268);
  });

  // 2b. Lower Entrance Flanking Signs: "BOX OFFICE 售票處", "出口 OUT", "入口 IN", "東院道 55 號" (HK_Eastern_Hospital_Road_55_HK_Stadium.jpg)
  signPlane(bridgeGrp,3.8,2.1,-10.8,2.55,1.65,0,384,216,(ctx,w,h)=>{
    ctx.fillStyle="#e6e7e2";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#50585e";ctx.lineWidth=8;ctx.strokeRect(8,8,w-16,h-16);
    ctx.fillStyle="#1f2c38";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 44px sans-serif";ctx.fillText("BOX OFFICE",w/2,76);
    ctx.font="700 46px 'Noto Sans TC',sans-serif";ctx.fillText("售 票 處",w/2,148);
  });
  signPlane(bridgeGrp,1.6,2.1,-13.9,2.55,1.65,0,160,216,(ctx,w,h)=>{
    ctx.fillStyle="#e4e5e0";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#4c545a";ctx.lineWidth=6;ctx.strokeRect(6,6,w-12,h-12);
    ctx.fillStyle="#1f2830";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 42px 'Noto Sans TC',sans-serif";ctx.fillText("出",w/2,54);ctx.fillText("口",w/2,106);
    ctx.font="700 34px sans-serif";ctx.fillText("OUT",w/2,166);
  });
  signPlane(bridgeGrp,1.6,2.1,10.8,2.55,1.65,0,160,216,(ctx,w,h)=>{
    ctx.fillStyle="#e4e5e0";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#4c545a";ctx.lineWidth=6;ctx.strokeRect(6,6,w-12,h-12);
    ctx.fillStyle="#1f2830";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 42px 'Noto Sans TC',sans-serif";ctx.fillText("入",w/2,54);ctx.fillText("口",w/2,106);
    ctx.font="700 34px sans-serif";ctx.fillText("IN",w/2,166);
  });
  signPlane(bridgeGrp,2.6,.95,-16.4,2.80,1.65,0,280,104,(ctx,w,h)=>{
    ctx.fillStyle="#eef0eb";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#90969a";ctx.lineWidth=4;ctx.strokeRect(4,4,w-8,h-8);
    ctx.fillStyle="#222a32";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 34px 'Noto Sans TC',sans-serif";ctx.fillText("東院道 55 號",w/2,40);
    ctx.font="600 18px sans-serif";ctx.fillText("55 EASTERN HOSPITAL RD",w/2,78);
  });

  // 2c. North Arch Thrust Block Raised Lettering: vertical "香港大球場" on sloped front nose + stacked "HONG KONG STADIUM" on flank
  // Sloped nose runs from (z=118.6, y=1.6) to (z=113.8, y=6.2), slope angle 43.8 deg (-0.256*PI)
  for(const sx of [-1,1]){
    const tx=sx*29.8,tz=112.0;
    signPlane(concourseGrp,1.75,4.8,tx,4.15,tz+4.30,0,200,512,(ctx,w,h)=>{
      ctx.fillStyle="#e6e7e2";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#1e2730";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 78px 'Noto Serif TC','Noto Sans TC',serif";
      ["香","港","大","球","場"].forEach((ch,i)=>ctx.fillText(ch,w/2,72+i*90));
    },0,-Math.PI*.255,0);
    // Outer cheek face: "HONG / KONG / STADIUM" (visible in RoofSupport.jpg & HK_Eastern_Hospital_Road_55_HK_Stadium.jpg!)
    signPlane(concourseGrp,3.4,2.4,tx+sx*1.82,4.05,tz+1.65,sx*Math.PI*.5,360,260,(ctx,w,h)=>{
      ctx.fillStyle="#e4e5e0";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#1e2936";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 46px Georgia,serif";
      ctx.fillText("HONG",w/2,64);
      ctx.fillText("KONG",w/2,130);
      ctx.fillText("STADIUM",w/2,196);
    });
  }

  // 2d. Circular Bronze Hong Kong Stadium Crest on North Gate Rotunda
  const crest=new T.Mesh(new T.CylinderGeometry(1.18,1.18,.14,24),M.goldBronze);
  crest.rotation.x=Math.PI/2;crest.position.set(0,3.2,6.72);
  rotunda.add(crest);
  signPlane(rotunda,2.1,2.1,0,3.2,6.81,0,256,256,(ctx,w,h)=>{
    ctx.fillStyle="#3a2f1d";ctx.beginPath();ctx.arc(w/2,h/2,122,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle="#c9a552";ctx.lineWidth=10;ctx.stroke();
    ctx.fillStyle="#d8b866";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 32px 'Noto Serif TC',serif";ctx.fillText("香港大球場",w/2,102);
    ctx.font="700 20px Georgia,serif";ctx.fillText("HONG KONG",w/2,148);ctx.fillText("STADIUM",w/2,178);
  });

  // 2e. NE Diagonal Upper-Level Escalator Beam: "東翼高層 UPPER LEVEL EAST" (EastPlatform2.jpg, RoofSupport.jpg)
  signPlane(concourseGrp,18.0,1.65,-50.5,13.4,85.9,.42,1024,96,(ctx,w,h)=>{
    ctx.fillStyle="#e8e9e4";ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#1c2d42";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 50px 'Noto Sans TC',sans-serif";
    ctx.fillText("東翼高層   UPPER LEVEL EAST",w/2,h/2);
  },0,0,-.45);

  // 2f. Concourse Green Directional Wayfinding Banners & Executive Level Red Portal Signs
  for(const [x,y,z,ry,txt] of [
    [-26,9.56,92.8,-0.45,"← 東看台 EAST STAND   ·   北看台 NORTH STAND →"],
    [26,9.56,92.8,0.45,"← 北看台 NORTH STAND   ·   西看台 WEST STAND →"],
  ]){
    signPlane(concourseGrp,14.5,.55,x,y,z,ry,768,48,(ctx,w,h)=>{
      ctx.fillStyle="#1d5b38";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#f4f8f4";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 24px 'Noto Sans TC',sans-serif";ctx.fillText(txt,w/2,h/2);
    });
  }
  for(const side of [-1,1]){
    addBox(concourseGrp,M.stadiumRed,side*76.2,2.4,24.0,.45,4.2,6.4);
    signPlane(concourseGrp,3.0,1.0,side*76.5,5.3,24.0,side*Math.PI/2,320,112,(ctx,w,h)=>{
      ctx.fillStyle="#1c2732";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#f4f7f9";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 32px sans-serif";ctx.fillText("Executive Level",w/2,38);
      ctx.font="700 28px 'Noto Sans TC',sans-serif";ctx.fillText("廂 房 層",w/2,82);
    });
  }

  // =========================================================================
  // 3. TWIN GIANT SOUTH STAND SCOREBOARDS & LINEAR SCOREBOARD GRAPHICS (int_1.jpg, night_light.jpg)
  // =========================================================================
  const scoreATex=hk.canvas(512,360,(ctx,w,h)=>{
    ctx.fillStyle="#0c1522";ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#162844";ctx.fillRect(14,14,w-28,54);
    ctx.fillStyle="#ffd84d";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 28px 'Noto Sans TC',sans-serif";ctx.fillText("香港大球場  HONG KONG STADIUM",w/2,42);
    ctx.fillStyle="#66e0ff";ctx.font="700 26px monospace";ctx.fillText("HALF 2   ·   78:24",w/2,108);
    ctx.fillStyle="#ffffff";ctx.font="700 44px sans-serif";ctx.fillText("HKG",132,188);ctx.fillText("VIS",380,188);
    ctx.fillStyle="#ff5252";ctx.font="700 84px monospace";ctx.fillText("2",132,272);
    ctx.fillStyle="#ffe066";ctx.fillText(":",w/2,268);
    ctx.fillStyle="#ffffff";ctx.fillText("1",380,272);
  });
  scoreATex.anisotropy=4;
  M.scoreScreenA.map=scoreATex;M.scoreScreenA.emissiveMap=scoreATex;
  M.scoreScreenA.emissive.setHex(0xffffff);M.scoreScreenA.color.setHex(0xffffff);M.scoreScreenA.needsUpdate=true;

  const scoreBTex=hk.canvas(640,384,(ctx,w,h)=>{
    const bg=ctx.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,"#142a4a");bg.addColorStop(.45,"#1e4268");bg.addColorStop(.52,"#358d3c");bg.addColorStop(1,"#206328");
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="rgba(255,255,255,.78)";ctx.lineWidth=4;
    ctx.strokeRect(48,208,w-96,144);
    ctx.beginPath();ctx.moveTo(w/2,208);ctx.lineTo(w/2,352);ctx.stroke();
    ctx.beginPath();ctx.arc(w/2,280,36,0,Math.PI*2);ctx.stroke();
    for(const [px,py,col] of [[210,274,"#e53935"],[285,255,"#e53935"],[345,290,"#e53935"],[315,264,"#ffffff"],[405,278,"#ffffff"],[465,258,"#ffffff"]]){
      ctx.fillStyle=col;ctx.fillRect(px-6,py-16,12,20);
      ctx.beginPath();ctx.arc(px,py-22,6,0,Math.PI*2);ctx.fill();
    }
    ctx.fillStyle="rgba(10,20,38,.88)";ctx.fillRect(18,18,290,46);
    ctx.fillStyle="#e53935";ctx.fillRect(18,18,8,46);
    ctx.fillStyle="#ffffff";ctx.font="700 24px monospace";ctx.textAlign="left";ctx.textBaseline="middle";
    ctx.fillText("LIVE  HKG 2 - 1 VIS  78'",36,41);
  });
  scoreBTex.anisotropy=4;
  M.scoreScreenB.map=scoreBTex;M.scoreScreenB.emissiveMap=scoreBTex;
  M.scoreScreenB.emissive.setHex(0xffffff);M.scoreScreenB.color.setHex(0xffffff);M.scoreScreenB.needsUpdate=true;

  const linTex=hk.canvas(512,48,(ctx,w,h)=>{
    ctx.fillStyle="#0d1116";ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#42e868";ctx.font="700 28px monospace";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText("78:24   HKG 2  -  1 VIS   HONG KONG STADIUM",w/2,h/2);
  });
  M.linearScreen.map=linTex;M.linearScreen.emissiveMap=linTex;M.linearScreen.color.setHex(0xffffff);M.linearScreen.needsUpdate=true;

  for(const [sx,txt] of [[-46.5,"香港大球場"],[46.5,"HONG KONG STADIUM"]]){
    signPlane(bowlGrp,11.5,1.2,sx,12.2,-78.5,sx<0?Math.PI*.18:-Math.PI*.18,512,64,(ctx,w,h)=>{
      ctx.fillStyle="#d6d8d2";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#1f2c38";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 36px 'Noto Sans TC',sans-serif";ctx.fillText(txt,w/2,h/2);
    });
  }

  // =========================================================================
  // 4. FINE ARCHITECTURAL DETAILS: GOALS, NW PAVILION MULLIONS, FLUSH VOMITORIES, RAILS & LAMPS
  // =========================================================================
  const goalMats=[],netMats=[];
  for(const s of [-1,1]){
    const gz=s*52.5;
    goalMats.push(M4(-3.66,1.44,gz,.14,2.44,.14),M4(3.66,1.44,gz,.14,2.44,.14),M4(0,2.64,gz,7.46,.14,.14));
    goalMats.push(M4(-3.66,1.44,gz+s*2.1,.10,2.44,.10),M4(3.66,1.44,gz+s*2.1,.10,2.44,.10),M4(0,2.64,gz+s*2.1,7.46,.10,.10));
    netMats.push(M4(0,1.44,gz+s*1.05,7.32,2.40,2.10));
  }
  makeInst(pitchGrp,boxGeo,M.pitchLine,goalMats);
  const netMat=new T.MeshStandardMaterial({color:0xf2f5f2,transparent:true,opacity:.26,roughness:.8,side:T.DoubleSide,depthWrite:false});
  makeInst(pitchGrp,boxGeo,netMat,netMats);

  // NW Glazed Cylindrical Pavilion Mullions & Interior Stairway Core
  const pavMullMats=[];
  for(let i=0;i<24;i++){
    const a=(i/24)*Math.PI*2;
    pavMullMats.push(M4(Math.cos(a)*12.26,4.6,Math.sin(a)*12.26,.14,9.2,.18,-a));
  }
  for(const y of [1.6,4.6,7.6]){
    const ring=new T.Mesh(new T.TorusGeometry(12.26,.09,6,32),M.galvSteel);
    ring.rotation.x=Math.PI/2;ring.position.y=y;nwPav.add(ring);
  }
  makeInst(nwPav,boxGeo,M.galvSteel,pavMullMats);

  // Flush-recessed Upper Bowl Vomitory Portals (synced with updated yU1 = 28.8 - 10.6*s^2)
  const vomMats=[],vomHoodMats=[];
  for(const side of [1,-1]){
    for(let k=-4;k<=4;k++){
      const z=k*13.6,s=z/84.0;
      const eOut=90.0-26.5*s*s;
      const xU0=52.5-5.2*s*s,xU1=eOut-4.6;
      const yU0=15.6-1.8*s*s,yU1=28.8-10.6*s*s;
      const t=0.22;
      const xV=side*(xU0+(xU1-xU0)*t),yV=yU0+(yU1-yU0)*t;
      vomMats.push(M4(xV+side*.5,yV+1.0,z,2.4,2.2,3.2));
      vomHoodMats.push(M4(xV+side*.6,yV+2.25,z,2.8,.36,3.6));
    }
  }
  makeInst(bowlGrp,boxGeo,M.darkSteel,vomMats);
  makeInst(bowlGrp,boxGeo,M.concreteWhite,vomHoodMats);

  // Stainless Steel Handrails strictly inside the curved North Grand Stair arc (ang in [-0.35*PI, +0.35*PI]) with grounded vertical stanchions!
  const railMats=[],lampPoleMats=[],lampGlobeMats=[];
  for(let aIdx=-4;aIdx<=4;aIdx++){
    const ang=aIdx*0.088*Math.PI;
    const x0=Math.sin(ang)*56,z0=64+Math.cos(ang)*34;
    const x1=Math.sin(ang)*75,z1=64+Math.cos(ang)*58;
    railMats.push(rodMat(new T.Vector3(x0,6.85,z0),new T.Vector3(x1,.98,z1),.065));
    // Vertical grounded posts at top, middle & bottom steps
    railMats.push(M4(x0,6.42,z0,.055,.92,.055));
    railMats.push(M4((x0+x1)*.5,3.45,(z0+z1)*.5,.055,1.05,.055));
    railMats.push(M4(x1,.50,z1,.055,1.00,.055));
  }
  for(let i=-12;i<=12;i++){
    const bx=i*4.6,bz=135.8+Math.pow(i/12,2)*6.0;
    railMats.push(M4(bx,.52,bz,.11,1.04,.11));
  }
  // All 14 perimeter walkway globe lamps solidly grounded on the continuous concrete promenade apron or North Plaza!
  const lampLocs=[
    [-38,136],[-22,135],[22,135],[38,136],[-54,126],[54,126],
    [-76,55],[-82,15],[-82,-25],[-74,-65],[76,38],[81,10],[81,-25],[74,-65]
  ];
  for(const [lx,lz] of lampLocs){
    lampPoleMats.push(M4(lx,2.6,lz,.12,5.2,.12));
    lampGlobeMats.push(M4(lx,5.35,lz,.42,.42,.42));
  }
  makeInst(concourseGrp,cylGeo,M.galvSteel,railMats);
  makeInst(roadGrp,cylGeo,M.darkSteel,lampPoleMats);
  makeInst(roadGrp,new T.SphereGeometry(1,10,8),M.warmLamp,lampGlobeMats);

  // =========================================================================
  // 5. REALISTIC ARCHING ROYAL PALMS & LUSH SO KON PO VALLEY WOODLAND (ALL grounded at y=0!)
  // =========================================================================
  const rng=hk.rng(800);
  const trunkMats=[],canDeep=[],canMid=[],canBright=[];
  const crownGeo=new T.IcosahedronGeometry(1,2); // smoother organic tropical foliage clusters!

  // Custom arching feathered palm frond geometry (graceful 2-segment drooping arch instead of stiff flat blobs!)
  const palmFrondGeo=(()=>{
    const pos=[],idx=[];
    const segs=5;
    for(let i=0;i<=segs;i++){
      const t=i/segs;
      const z=t*3.2;
      const y=Math.sin(t*Math.PI*.82)*.85-t*t*1.15;
      const w=(.14+Math.sin(t*Math.PI)*.48)*(1-.25*t);
      pos.push(-w,y-.06,z, 0,y+.08,z, w,y-.06,z);
      if(i<segs){
        const a=i*3,b=(i+1)*3;
        idx.push(a,a+1,b+1,a,b+1,b, a+1,a+2,b+2,a+1,b+2,b+1);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setIndex(idx);g.computeVertexNormals();return g;
  })();

  const palmLocs=[
    [40,106],[45,110],[50,115],[54,120],[58,125],[62,129],
    [-40,106],[-45,111],[-50,116],[-55,121],[-60,126],[-64,130],
  ];
  const palmFrondMats=[],palmShaftMats=[];
  for(const [px,pz] of palmLocs){
    const h=8.8+rng()*3.8;
    // Trunk solidly grounded at y=0.0 up to crown top h
    trunkMats.push(M4(px,h*.5,pz,.22,h,.22));
    // Smooth green crownshaft at top of royal palm trunk
    palmShaftMats.push(M4(px,h-.6,pz,.28,1.4,.28));
    // 9 graceful arching fronds per royal palm
    for(let f=0;f<9;f++){
      const fa=(f/9)*Math.PI*2+rng()*.35;
      const pitch=f%2?0.12:-0.18;
      palmFrondMats.push(M4(px,h+.05,pz,1,1,1,fa,pitch,0));
    }
  }
  makeInst(valleyGrp,cylGeo,M.signGreen,palmShaftMats);
  makeInst(valleyGrp,palmFrondGeo,M.palmGreen,palmFrondMats);

  // Lush multi-clustered subtropical valley woodland (continuous leafy hillside canopy + grounded street banyans!)
  const treeClusters=[
    // South wooded amphitheater hugging hillside behind South Stand & scoreboards (tucked onto slope crest, no exposed sticks!)
    [-76,-94,8],[-60,-108,10],[-44,-118,12],[-26,-126,13],[-8,-130,13],[10,-130,13],
    [28,-126,13],[46,-118,12],[62,-108,10],[76,-94,8],
    [-84,-72,6],[-68,-102,7],[-34,-122,8],[0,-128,9],[34,-122,8],[68,-102,7],[84,-72,6],
    // Lower skirt woodland clusters grounding the hillside smoothly to y=0 from behind
    [-74,-106,2],[-48,-126,3],[-18,-136,3],[18,-136,3],[48,-126,3],[74,-106,2],
    // East wooded valley slope
    [-94,42,4],[-98,22,6],[-100,2,8],[-99,-20,8],[-95,-42,8],[-89,-66,7],
    [-90,32,2],[-94,10,3],[-94,-14,4],[-90,-38,4],
    // West wooded valley slope (kept low & tucked neatly so rakers shine & Olympic House is 100% clear!)
    [84,30,3],[91,10,5],[93,-12,6],[91,-34,6],[87,-60,6],
    [87,18,2],[89,-6,3],[87,-28,4],[84,-52,4],
  ];
  for(const [tx,tz,yHill] of treeClusters){
    const r=5.2+rng()*3.0;
    const crownY=yHill+r*.55;
    // Lower foliage cushion hugs the green embankment (zero exposed toothpick sticks on hillside!)
    canDeep.push(M4(tx,crownY,tz,r*1.24,r*.82,r*1.20,rng()*6.28));
    canMid.push(M4(tx+r*.42,crownY+r*.34,tz-r*.30,r*.88,r*.68,r*.84,rng()*6.28));
    canBright.push(M4(tx-r*.38,crownY+r*.28,tz+r*.34,r*.78,r*.60,r*.74,rng()*6.28));
    if(yHill<=4)trunkMats.push(M4(tx,crownY*.45,tz,.38,crownY*.9,.38));
  }
  // Eastern Hospital Road street banyan trees (proper trunks grounded at y=0 along sidewalk!)
  for(const [tx,tz] of [[-46,144],[-24,149],[24,149],[46,158]]){
    const th=4.4+rng()*1.6,r=4.6+rng()*1.6;
    trunkMats.push(M4(tx,th*.5,tz,.42,th,.42));
    canDeep.push(M4(tx,th+r*.42,tz,r*1.16,r*.74,r*1.12,rng()*6.28));
    canMid.push(M4(tx+r*.40,th+r*.62,tz-r*.28,r*.80,r*.58,r*.78,rng()*6.28));
    canBright.push(M4(tx-r*.36,th+r*.54,tz+r*.32,r*.70,r*.52,r*.68,rng()*6.28));
  }
  makeInst(valleyGrp,cylGeo,M.bark,trunkMats);
  makeInst(valleyGrp,crownGeo,M.foliageDeep,canDeep);
  makeInst(valleyGrp,crownGeo,M.foliageMid,canMid);
  makeInst(valleyGrp,crownGeo,M.foliageBright,canBright);

  // =========================================================================
  // 6. CRISP HONG KONG STADIUM NIGHT MATCH FLOODLIGHT RIG (visible ONLY in view === "night")
  // =========================================================================
  const makeRadialTex=(r,g,b,a0)=>hk.canvas(128,128,(ctx,w,h)=>{
    const gr=ctx.createRadialGradient(w/2,h/2,2,w/2,h/2,w*.48);
    gr.addColorStop(0,`rgba(${r},${g},${b},${a0})`);
    gr.addColorStop(.28,`rgba(${r},${g},${b},${(a0*.48).toFixed(3)})`);
    gr.addColorStop(.60,`rgba(${r},${g},${b},${(a0*.12).toFixed(3)})`);
    gr.addColorStop(1,`rgba(${r},${g},${b},0.0)`);
    ctx.fillStyle=gr;ctx.fillRect(0,0,w,h);
  });
  const flareMat=new T.MeshBasicMaterial({
    map:makeRadialTex(245,252,255,.92),transparent:true,opacity:.86,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
  });
  const hazeMat=new T.MeshBasicMaterial({
    map:makeRadialTex(210,235,255,.52),transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
  });
  const warmGlowMat=new T.MeshBasicMaterial({
    map:makeRadialTex(255,214,148,.62),transparent:true,opacity:.55,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
  });

  const flareGeo=new T.PlaneGeometry(7.5,7.5);
  const hazeGeo=new T.PlaneGeometry(24,22);
  const flareMats=[],hazeMats=[],warmMats=[];
  for(const f of floodSlots){
    const fx=f.x-f.side*.9,fy=f.y-1.3,fz=f.z;
    flareMats.push(M4(fx,fy,fz,1,1,1,0),M4(fx,fy,fz,1,1,1,Math.PI/2));
    hazeMats.push(M4(fx-f.side*5.5,fy-4.8,fz,1,1,1,0),M4(fx-f.side*5.5,fy-4.8,fz,1,1,1,Math.PI/2));
  }
  for(const [lx,lz] of lampLocs.slice(0,6)){
    warmMats.push(M4(lx,5.3,lz,.55,.55,.55,0),M4(lx,5.3,lz,.55,.55,.55,Math.PI/2));
  }
  warmMats.push(M4(0,9.5,97,1.4,1.1,1.4,0),M4(48.5,11.5,88.5,1.6,1.3,1.6,0));

  makeInst(nightGrp,flareGeo,flareMat,flareMats);
  makeInst(nightGrp,hazeGeo,hazeMat,hazeMats);
  makeInst(nightGrp,flareGeo,warmGlowMat,warmMats);

  const nightLights=[
    [0,34,0,0xeef6ff,1150,185],
    [22,32,38,0xe8f3ff,680,150],
    [-22,32,-38,0xe8f3ff,680,150],
    [0,22,-78,0xc4deff,460,110],
    [0,14,104,0xffe0ad,420,95],
  ];
  for(const [lx,ly,lz,col,pow,dist] of nightLights){
    const pt=new T.PointLight(col,pow,dist,1.5);
    pt.position.set(lx,ly,lz);
    nightGrp.add(pt);
  }

  return {
    setNight(isNight){
      M.concreteWhite.emissive.setHex(isNight?0x22262b:0x000000);
      M.concreteWhite.emissiveIntensity=isNight?.18:0.0;
    }
  };
};
