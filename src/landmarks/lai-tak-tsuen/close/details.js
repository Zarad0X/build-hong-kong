// Close-up architectural details, iconic circular atrium interiors, real verified estate/shop signage,
// and all 6 Blender 5.2.6 sculpted assets for Lai Tak Tsuen (勵德邨).
// Loaded ONLY for mapExterior and viewer (never loaded for distant "map").
window.laiTakTsuenDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,emit,box,tube,beam,body,base,roof,ground}=kit;
  const {
    Y,CYLINDERS,BRIDGES,TW_WINGS,R_IN,R_CORR,R_WIN,R_OUT,
    pieBalconySlots,plazaPierXs,
    pinkWall,pinkSoft,slateBlue,slateDeep,sageGreen,sageLight,warmCream,
    concreteGrey,viaductWhite,atriumCream,atriumMosaic,firePipeRed,
    plazaTile,pergolaWood,waveMint,wellcomeRed,hkhsRed,aluFrame,darkMetal,
    steelPipe,innerDark,atriumGlow,lobbyFloorGlow,shopGlow,nightWarm,nightCool
  }=ctx;

  function makeSignMesh(grp,w,h,paint,x,y,z,ry=0,rx=0,emissive=0.0,tW=512,tH=192,transparent=false){
    const tex=hk.canvas(tW,tH,paint);
    tex.anisotropy=8;
    const m=new T.MeshStandardMaterial({
      map:tex,roughness:0.46,metalness:0.06,
      transparent,alphaTest:transparent?0.12:0,
      emissive:emissive>0?new T.Color(0xffffff):new T.Color(0x000000),
      emissiveMap:emissive>0?tex:null,
      emissiveIntensity:emissive
    });
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);
    mesh.rotation.set(rx,ry,0);
    mesh.castShadow=false; mesh.receiveShadow=true;
    grp.add(mesh);
    return {mesh,mat:m};
  }

  // =========================================================================
  // 1. ALL 6 BLENDER 5.2.6 SCULPTED ASSETS (mounted identically in mapExterior & viewer!)
  // =========================================================================

  // (1) lttCylinderCrown × 4: Full-perimeter 72-fin crenellated roof crown & inner oculus curb
  const crownGeo=window.lttCylinderCrown(T);
  const crownMesh=new T.InstancedMesh(crownGeo,sageGreen,CYLINDERS.length);
  const dummy=new T.Object3D();
  CYLINDERS.forEach((c,i)=>{
    dummy.position.set(c.cx,Y.cylRoof,c.cz);
    dummy.rotation.set(0,c.bridgeAng,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    crownMesh.setMatrixAt(i,dummy.matrix);
  });
  crownMesh.computeBoundingBox(); crownMesh.computeBoundingSphere();
  roof.add(crownMesh);

  // (2) lttAtriumRing × 100 (25 upper floors × 4 cylinders, starting at y=8.4 m above open lobby!):
  const ringGeo=window.lttAtriumRing(T);
  const ringCount=CYLINDERS.length*Y.nAtrium;
  const ringMesh=new T.InstancedMesh(ringGeo,atriumCream,ringCount);
  let rIdx=0;
  for(const c of CYLINDERS){
    for(let f=0;f<Y.nAtrium;f++){
      const fy=Y.atriumStart+f*Y.flAtrium;
      dummy.position.set(c.cx,fy,c.cz);
      dummy.rotation.set(0,c.bridgeAng,0);
      dummy.scale.set(1,1,1);
      dummy.updateMatrix();
      ringMesh.setMatrixAt(rIdx++,dummy.matrix);
    }
  }
  ringMesh.computeBoundingBox(); ringMesh.computeBoundingSphere();
  body.add(ringMesh);

  // (3) lttPieBalcony × 864 (9 exterior sectors × 24 floors × 4 cylinders)
  const balGeo=window.lttPieBalcony(T);
  const balBuckets=[[],[],[]];
  for(const sl of pieBalconySlots) balBuckets[sl.colIdx].push(sl);
  const balMats=[slateBlue,sageGreen,pinkSoft];
  for(let b=0;b<3;b++){
    const list=balBuckets[b];
    if(!list.length) continue;
    const im=new T.InstancedMesh(balGeo,balMats[b],list.length);
    list.forEach((sl,i)=>{
      dummy.position.set(sl.cx,sl.y,sl.cz);
      dummy.rotation.set(0,sl.ang,0);
      dummy.scale.set(1,1,1);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.computeBoundingBox(); im.computeBoundingSphere();
    body.add(im);
  }

  // (4) lttPlazaPergola × 31: Mounted cleanly at y = 9.76 m (clear of all shop fascias below!)
  const pergGeo=window.lttPlazaPergola(T);
  const pergCount=plazaPierXs.length-2;
  const pergMesh=new T.InstancedMesh(pergGeo,pergolaWood,pergCount);
  for(let i=0;i<pergCount;i++){
    const px=(plazaPierXs[i]+plazaPierXs[i+1])*0.5;
    dummy.position.set(px,9.76,23.60);
    dummy.rotation.set(0,0,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    pergMesh.setMatrixAt(i,dummy.matrix);
  }
  pergMesh.computeBoundingBox(); pergMesh.computeBoundingSphere();
  base.add(pergMesh);

  // (5) lttWaveBalustrade × 36: Mint-green swooping curved-wave railings along Lai Tak Plaza promenade
  const waveGeo=window.lttWaveBalustrade(T);
  const waveSlots=[];
  for(let wx=-7.2;wx<=154.5;wx+=4.72){
    if(Math.abs(wx-45.5)<2.6 || Math.abs(wx-99.5)<2.6) continue;
    waveSlots.push({x:wx,y:5.46,z:23.96,ry:0,rz:0,sx:1});
  }
  // Sloped mint-green wave railings hugging the two tucked diagonal street stairways (z = 25.05 m!)
  for(const sx of [38.0,92.0]){
    waveSlots.push({x:sx+3.7,y:3.25,z:25.06,ry:0,rz:0.48,sx:1.72});
  }
  const waveMesh=new T.InstancedMesh(waveGeo,waveMint,waveSlots.length);
  waveSlots.forEach((ws,i)=>{
    dummy.position.set(ws.x,ws.y,ws.z);
    dummy.rotation.set(0,ws.ry,ws.rz);
    dummy.scale.set(ws.sx,1,1);
    dummy.updateMatrix();
    waveMesh.setMatrixAt(i,dummy.matrix);
  });
  waveMesh.computeBoundingBox(); waveMesh.computeBoundingSphere();
  base.add(waveMesh);

  // Exact angled bridge-face coordinates for Lai Kit Lau & Tak Chuen Lau signs + adjacent non-overlapping HKHS emblems!
  // Tak Chuen Lau bridge front face: midpoint (-72.43, 16.865), axis u=(0.9854, -0.1705), front normal n=(0.1705, 0.9854), ry=+0.1713
  // Clear span between cylinders = 6.00 m (±3.00 m along u). Emblem at u=-2.32, sign (w=4.3 m) at u=+0.55 (0.28 m gap, zero overlap!)
  const tclBase={x:-72.43+3.92*0.1705, z:16.865+3.92*0.9854, ux:0.9854, uz:-0.1705, nx:0.1705, nz:0.9854, ry:Math.atan2(0.1705,0.9854)};
  // Lai Kit Lau bridge East/courtyard face: midpoint (-133.09, -20.945), axis u=(-0.0632, -0.9980), normal n=(0.9980, -0.0632), ry=+1.6340
  // Clear span between cylinders = 6.96 m (±3.48 m along u). Emblem at u=-2.45, sign (w=4.5 m) at u=+0.55 (0.31 m gap, zero cylinder clip!)
  const lklBase={x:-133.09+3.92*0.9980, z:-20.945+3.92*(-0.0632), ux:-0.0632, uz:-0.9980, nx:0.9980, nz:-0.0632, ry:Math.atan2(0.9980,-0.0632)};

  // (6) lttEstateEmblem × 4: Crisp white 3D HKHS circular border + stylized split 'H' mounted flush over crimson disc!
  const embGeo=window.lttEstateEmblem(T);
  const embSlots=[
    {x:-12.08,y:62.5,z:1.8,  ry:-pi/2,s:2.55}, // Giant HKHS emblem on Tsuen Wing Lau NNW gable wall (13_hkcl_facade.jpg!)
    {x:58.6,  y:8.48,z:17.78,ry:0,    s:0.42}, // Estate Office entrance lintel (19_estate_office.jpg!)
    {x:lklBase.x+lklBase.ux*(-2.45), y:15.35, z:lklBase.z+lklBase.uz*(-2.45), ry:lklBase.ry, s:0.44}, // Lai Kit Lau bridge face (beside sign!)
    {x:tclBase.x+tclBase.ux*(-2.32), y:15.35, z:tclBase.z+tclBase.uz*(-2.32), ry:tclBase.ry, s:0.44}  // Tak Chuen Lau bridge face (beside sign!)
  ];
  const discGeo=new T.CircleGeometry(0.95,32);
  const embMesh=new T.InstancedMesh(embGeo,viaductWhite,embSlots.length);
  embSlots.forEach((es,i)=>{
    // Crimson HKHS circular backing disc behind the crisp white 3D stylized 'H' relief!
    const disc=new T.Mesh(discGeo,hkhsRed);
    disc.position.set(es.x,es.y,es.z);
    disc.rotation.set(0,es.ry,0);
    disc.scale.setScalar(es.s);
    base.add(disc);
    // Raised 3D white stylized 'H' & circular frame standing cleanly proud of the crimson disc
    const nOff=0.04*es.s;
    dummy.position.set(es.x+Math.sin(es.ry)*nOff,es.y,es.z+Math.cos(es.ry)*nOff);
    dummy.rotation.set(0,es.ry,0);
    dummy.scale.set(es.s,es.s,es.s);
    dummy.updateMatrix();
    embMesh.setMatrixAt(i,dummy.matrix);
  });
  embMesh.computeBoundingBox(); embMesh.computeBoundingSphere();
  base.add(embMesh);

  // =========================================================================
  // 2. ICONIC CIRCULAR INTERIOR ATRIUM DETAILING (File:Lai_Tak_Tsuen.jpg!)
  // =========================================================================
  const atriumWallTex=hk.canvas(1024,512,(g,w,h)=>{
    g.fillStyle="#ecebe4"; g.fillRect(0,0,w,h);
    g.fillStyle="#ded6a8"; g.fillRect(0,h*0.44,w,h*0.56);
    g.strokeStyle="rgba(120,115,90,0.22)"; g.lineWidth=1;
    for(let yy=h*0.44;yy<h;yy+=12){g.beginPath();g.moveTo(0,yy);g.lineTo(w,yy);g.stroke();}
    const bay=w/10;
    for(let i=0;i<10;i++){
      const x0=i*bay;
      if(i===0){
        g.fillStyle="#2c3034"; g.fillRect(x0+14,h*0.14,bay-28,h*0.86);
        g.fillStyle="#c9b48a"; g.fillRect(x0+22,h*0.20,bay-44,h*0.80);
        g.fillStyle="#454a50"; g.fillRect(x0+26,h*0.24,14,h*0.76);
        g.fillStyle="#454a50"; g.fillRect(x0+bay-40,h*0.24,14,h*0.76);
        continue;
      }
      if(i===2){
        g.fillStyle="#464b50"; g.fillRect(x0+10,h*0.10,bay-20,h*0.90);
        g.fillStyle="#b8b3a4";
        g.beginPath(); g.moveTo(x0+16,h); g.lineTo(x0+bay-16,h*0.26); g.lineTo(x0+bay-16,h); g.closePath(); g.fill();
        g.strokeStyle="#6a6d70"; g.lineWidth=2;
        for(let st=0;st<7;st++){
          const sy=h-st*(h*0.10);
          g.beginPath(); g.moveTo(x0+16+st*8,sy); g.lineTo(x0+bay-16,sy); g.stroke();
        }
        continue;
      }
      const dx=x0+16, dw=44, dy=h*0.22, dh=h*0.78;
      g.fillStyle="#8a7456"; g.fillRect(dx,dy,dw,dh);
      g.fillStyle="#c4b28a"; g.fillRect(dx+4,dy+4,dw-8,dh-4);
      g.strokeStyle="#5c646c"; g.lineWidth=2.0;
      g.strokeRect(dx,dy,dw,dh);
      for(let gx=dx+6;gx<dx+dw;gx+=8){g.beginPath();g.moveTo(gx,dy);g.lineTo(gx,dy+dh);g.stroke();}
      g.strokeStyle="rgba(82,90,98,0.65)"; g.lineWidth=1.2;
      for(let gy=dy+16;gy<dy+dh-16;gy+=24){
        g.beginPath();g.moveTo(dx,gy);g.lineTo(dx+dw,gy+16);g.stroke();
        g.beginPath();g.moveTo(dx+dw,gy);g.lineTo(dx,gy+16);g.stroke();
      }
      g.fillStyle="#353d44"; g.fillRect(x0+66,h*0.22,28,h*0.18);
      g.strokeStyle="#bfc6cc"; g.lineWidth=1.5;
      for(let ly=h*0.25;ly<h*0.39;ly+=5){g.beginPath();g.moveTo(x0+68,ly);g.lineTo(x0+92,ly);g.stroke();}
      g.fillStyle="#a82824"; g.fillRect(x0+6,h*0.64,7,14);
    }
    g.fillStyle="rgba(30,34,38,0.28)"; g.fillRect(0,0,w,10);
    g.fillStyle="rgba(30,34,38,0.20)"; g.fillRect(0,h-8,w,8);
  });
  atriumWallTex.wrapS=atriumWallTex.wrapT=T.RepeatWrapping;
  atriumWallTex.repeat.set(1,Y.nAtrium+1);
  atriumWallTex.anisotropy=8;
  const atriumWallMat=new T.MeshStandardMaterial({
    map:atriumWallTex,roughness:0.84,metalness:0.04,side:T.BackSide,
    emissive:new T.Color(0xfff4d8),emissiveMap:atriumWallTex,emissiveIntensity:0.24
  });

  // Glowing geometric terracotta & ochre circular lobby floor texture (warm golden beacon at bottom of 02_lai_tak.jpg!)
  const lobbyFloorTex=hk.canvas(512,512,(g,w,h)=>{
    g.fillStyle="#e8cc98"; g.fillRect(0,0,w,h);
    g.strokeStyle="#a85630"; g.lineWidth=28; g.strokeRect(56,56,w-112,h-112);
    g.strokeStyle="#cf8446"; g.lineWidth=20; g.strokeRect(126,126,w-252,h-252);
    g.fillStyle="#9e4826"; g.fillRect(192,192,w-384,h-384);
    g.fillStyle="#f4dca8"; g.fillRect(216,216,w-432,h-432);
    g.strokeStyle="rgba(90,50,30,0.18)"; g.lineWidth=2;
    for(let k=0;k<=w;k+=32){
      g.beginPath();g.moveTo(k,0);g.lineTo(k,h);g.stroke();
      g.beginPath();g.moveTo(0,k);g.lineTo(w,k);g.stroke();
    }
  });
  const lobbyDiscMat=new T.MeshStandardMaterial({
    map:lobbyFloorTex,roughness:0.55,metalness:0.04,
    emissive:new T.Color(0xffb454),emissiveMap:lobbyFloorTex,emissiveIntensity:0.78
  });

  // Blue mosaic tile coping lip + warm glowing corridor ceiling rings (visible looking UP in atrium view!)
  const copingGeo=new T.CylinderGeometry(R_IN-0.02,R_IN-0.02,0.12,44,1,true);
  const copingTopGeo=new T.RingGeometry(R_IN-0.02,R_IN+0.30,44);
  copingTopGeo.rotateX(-pi/2);
  const lightRingGeo=new T.RingGeometry(R_IN+0.55,R_IN+0.92,40);
  lightRingGeo.rotateX(pi/2); // faces downward so looking UP sees 25 glowing concentric corridor rings!

  const copingTopMesh=new T.InstancedMesh(copingTopGeo,atriumMosaic,ringCount);
  const copingSideMesh=new T.InstancedMesh(copingGeo,atriumMosaic,ringCount);
  const lightRingMesh=new T.InstancedMesh(lightRingGeo,atriumGlow,ringCount);

  const atriumDrumGeo=new T.CylinderGeometry(R_CORR-0.05,R_CORR-0.05,Y.cylRoof-Y.lobby,40,1,true);
  const lobbyDiscGeo=new T.CircleGeometry(R_CORR-0.04,36);
  lobbyDiscGeo.rotateX(-pi/2);

  // Subtle daylight sky oculus rim glow ring at the top of the 77.7 m shaft (gives realistic open-sky luminance looking up!)
  const skyRimMat=mat(0xcce6f8,.4,0,{emissive:0xaad6f5,emissiveIntensity:0.72,side:T.DoubleSide});
  const skyRimGeo=new T.RingGeometry(R_IN-0.04,R_IN+0.42,44);
  skyRimGeo.rotateX(pi/2);

  let aIdx=0;
  for(const c of CYLINDERS){
    const drum=new T.Mesh(atriumDrumGeo,atriumWallMat);
    drum.position.set(c.cx,(Y.lobby+Y.cylRoof)*0.5,c.cz);
    drum.rotation.y=c.bridgeAng;
    body.add(drum);

    const floorDisc=new T.Mesh(lobbyDiscGeo,lobbyDiscMat);
    floorDisc.position.set(c.cx,Y.lobby+0.04,c.cz);
    floorDisc.rotation.y=c.bridgeAng;
    body.add(floorDisc);

    const skyRim=new T.Mesh(skyRimGeo,skyRimMat);
    skyRim.position.set(c.cx,Y.cylRoof+1.16,c.cz);
    roof.add(skyRim);

    const px=c.cx+3.88*Math.sin(c.bridgeAng), pz=c.cz+3.88*Math.cos(c.bridgeAng);
    tube(body,firePipeRed,px,(Y.lobby+Y.cylRoof)*0.5,pz,0.085,Y.cylRoof-Y.lobby,0.085,10);

    for(let f=0;f<Y.nAtrium;f++){
      const fy=Y.atriumStart+f*Y.flAtrium;
      dummy.position.set(c.cx,fy+1.158,c.cz);
      dummy.rotation.set(0,c.bridgeAng,0);
      dummy.scale.set(1,1,1);
      dummy.updateMatrix();
      copingTopMesh.setMatrixAt(aIdx,dummy.matrix);

      dummy.position.set(c.cx,fy+1.09,c.cz);
      dummy.updateMatrix();
      copingSideMesh.setMatrixAt(aIdx,dummy.matrix);

      dummy.position.set(c.cx,fy-0.275,c.cz);
      dummy.updateMatrix();
      lightRingMesh.setMatrixAt(aIdx,dummy.matrix);
      aIdx++;
    }
  }
  copingTopMesh.computeBoundingBox(); copingTopMesh.computeBoundingSphere();
  copingSideMesh.computeBoundingBox(); copingSideMesh.computeBoundingSphere();
  lightRingMesh.computeBoundingBox(); lightRingMesh.computeBoundingSphere();
  body.add(copingTopMesh,copingSideMesh,lightRingMesh);

  // =========================================================================
  // 3. REAL EVIDENCE-VERIFIED PERMANENT ESTATE, BLOCK & SHOP SIGNAGE
  // =========================================================================
  const nightSignMats=[];

  // (A) Giant vertical crimson "勵德邨" permanent estate sign on Tsuen Wing Lau NNW gable wall (13_hkcl_facade.jpg!)
  // Transparent canvas so lettering sits seamlessly on the blush-pink end wall with zero rectangle seam!
  makeSignMesh(body,5.2,15.0,(g,w,h)=>{
    g.clearRect(0,0,w,h);
    g.fillStyle="#bd2024"; g.textAlign="center"; g.textBaseline="middle";
    g.font="900 170px 'Noto Sans CJK TC','PingFang HK',sans-serif";
    g.fillText("勵",w/2,h*0.19);
    g.fillText("德",w/2,h*0.50);
    g.fillText("邨",w/2,h*0.81);
  },-12.06,50.8,1.8,-pi/2,0,0.0,256,768,true);

  // (B) "邨榮樓 TSUEN WING LAU" dark lettering on cream entrance lintel (17_tsuen_wing_sign.jpg!)
  // Positioned at y = 8.48 m so cleanly below the 9.76 m pergola ceiling!
  makeSignMesh(base,8.4,1.08,(g,w,h)=>{
    g.fillStyle="#dad0bc"; g.fillRect(0,0,w,h);
    g.fillStyle="#1f2326"; g.textAlign="center"; g.textBaseline="middle";
    g.font="700 66px 'Noto Sans CJK TC','PingFang HK',sans-serif";
    g.fillText("邨 榮 樓  TSUEN WING LAU",w/2,h/2+2);
  },49.5,8.48,17.74,0,0,0.14,768,128);
  for(const dx of [-3.4,-1.7,0.0,1.7,3.4]) box(base,aluFrame,49.5+dx,6.68,17.66,0.10,2.52,0.12);
  for(const dy of [5.52,6.62,7.40,7.88]) box(base,aluFrame,49.5,dy,17.66,7.2,0.08,0.10);

  // (C) "勵德邨辦事處 LAI TAK TSUEN ESTATE OFFICE" backlit sign (19_estate_office.jpg!)
  const eoSign=makeSignMesh(base,7.0,1.02,(g,w,h)=>{
    const gr=g.createLinearGradient(0,0,w,0);
    gr.addColorStop(0,"#dfd3b8"); gr.addColorStop(0.5,"#f0e8d4"); gr.addColorStop(1,"#dfd3b8");
    g.fillStyle=gr; g.fillRect(0,0,w,h);
    g.fillStyle="#5a2422"; g.textAlign="center"; g.textBaseline="middle";
    g.font="700 58px 'Noto Serif CJK TC','Noto Sans CJK TC',serif";
    g.fillText("勵 德 邨 辦 事 處",w*0.56,h*0.36);
    g.font="600 32px Georgia,serif";
    g.fillText("LAI TAK TSUEN ESTATE OFFICE",w*0.56,h*0.76);
  },62.4,8.48,17.74,0,0,0.28,768,144);
  nightSignMats.push(eoSign.mat);

  // (D) 1976 Opening Commemorative Plaque by A.M.J. Wright C.M.G. (18_foundation_1976.jpg!)
  makeSignMesh(base,2.1,1.25,(g,w,h)=>{
    g.fillStyle="#b8b5ab"; g.fillRect(0,0,w,h);
    g.strokeStyle="#6a6d70"; g.lineWidth=14; g.strokeRect(7,7,w-14,h-14);
    g.fillStyle="#26282a"; g.textAlign="left"; g.textBaseline="top";
    g.font="600 22px serif";
    g.fillText("HONG KONG HOUSING SOCIETY",28,118);
    g.fillText("LAI TAK TSUEN",72,158);
    g.font="500 18px serif";
    g.fillText("OPENED BY MR. A.M.J. WRIGHT C.M.G.",28,202);
    g.fillText("ON THE 18TH MARCH, 1976",62,232);
    g.textAlign="center"; g.font="700 26px serif";
    const cols=["香港房屋協會","勵德邨","一九七六年三月十八日","鄔勵德先生主持揭幕"];
    cols.forEach((txt,ci)=>{[...txt].forEach((ch,ri)=>g.fillText(ch,w-46-ci*40,36+ri*28));});
  },55.4,6.78,17.74,0,0,0.0,512,300);

  // (E) "惠康 wellcome" illuminated supermarket fascia (y = 8.48 m — ZERO overlap with pergola slats!)
  const welSign=makeSignMesh(base,14.2,0.82,(g,w,h)=>{
    g.fillStyle="#c81e28"; g.fillRect(0,0,w,h);
    g.fillStyle="#f4e638"; g.textAlign="right"; g.textBaseline="middle";
    g.font="italic 900 92px 'Noto Sans CJK TC',sans-serif";
    g.fillText("惠康",w*0.44,h*0.52);
    g.fillStyle="#ffffff"; g.textAlign="left";
    g.font="italic 800 92px system-ui,sans-serif";
    g.fillText("wellcome",w*0.47,h*0.52);
  },103.5,8.48,17.90,0,0,0.36,1024,128);
  nightSignMats.push(welSign.mat);
  for(const fx of [98.0,108.5,119.0]){
    box(base,wellcomeRed,fx,8.20,21.5,0.08,0.72,0.68);
    // Twin vertical dark-metal suspension hanger rods anchoring each Wellcome blade cleanly up to pergola frame (04_lai_tak_hk.jpg!)
    box(base,darkMetal,fx,9.16,21.24,0.036,1.24,0.036);
    box(base,darkMetal,fx,9.16,21.76,0.036,1.24,0.036);
  }

  // (F) Verified permanent shop signs: 禮賓閣 餐廳 (30_rest_sign.jpg), 柏林冰室 (OSM), 尚春堂中醫藥行 (OSM)
  const restSign=makeSignMesh(base,6.2,0.92,(g,w,h)=>{
    g.fillStyle="#242936"; g.fillRect(0,0,w,h);
    g.fillStyle="#ffe2e2"; g.strokeStyle="#e02626"; g.lineWidth=6;
    g.textAlign="center"; g.textBaseline="middle";
    g.font="900 82px 'Noto Sans CJK TC',sans-serif";
    g.strokeText("禮 賓 閣 餐 廳",w/2,h/2+2);
    g.fillText("禮 賓 閣 餐 廳",w/2,h/2+2);
  },14.5,8.48,17.74,0,0,0.36,512,128);
  nightSignMats.push(restSign.mat);

  const cafeSign=makeSignMesh(base,6.2,0.90,(g,w,h)=>{
    g.fillStyle="#2d4c3e"; g.fillRect(0,0,w,h);
    g.fillStyle="#f5e6be"; g.textAlign="center"; g.textBaseline="middle";
    g.font="700 60px 'Noto Sans CJK TC',sans-serif";
    g.fillText("柏林冰室  PAK LAM CAFE",w/2,h/2+2);
  },35.5,8.48,17.74,0,0,0.28,512,128);
  nightSignMats.push(cafeSign.mat);

  const tcmSign=makeSignMesh(base,5.4,0.88,(g,w,h)=>{
    g.fillStyle="#e8e2d2"; g.fillRect(0,0,w,h);
    g.fillStyle="#8c2320"; g.textAlign="center"; g.textBaseline="middle";
    g.font="700 62px 'Noto Serif CJK TC',serif";
    g.fillText("尚 春 堂 中 醫 藥 行",w/2,h/2+2);
  },70.5,8.48,17.74,0,0,0.20,512,128);
  nightSignMats.push(tcmSign.mat);

  // Promenade pier wall sconces & warm downlights along Lai Tak Plaza (20_mall_lobby.jpg!)
  for(let i=0;i<plazaPierXs.length;i+=2){
    box(base,atriumGlow,plazaPierXs[i],7.85,23.22,0.22,0.34,0.14);
  }

  // (G) Permanent block entrance lintel signs mounted FLUSH onto angled Lai Kit Lau & Tak Chuen Lau bridge faces
  // Strictly inside the clear span between twin cylinders and cleanly adjacent to each HKHS emblem (zero overlap/clip!)
  makeSignMesh(base,4.5,0.95,(g,w,h)=>{
    g.fillStyle="#dcd4c2"; g.fillRect(0,0,w,h);
    g.fillStyle="#222628"; g.textAlign="center"; g.textBaseline="middle";
    g.font="700 58px 'Noto Sans CJK TC',sans-serif";
    g.fillText("勵 潔 樓  LAI KIT LAU",w/2,h/2+2);
  },lklBase.x+lklBase.ux*0.55,15.35,lklBase.z+lklBase.uz*0.55,lklBase.ry,0,0.10,640,128);
  makeSignMesh(base,4.3,0.95,(g,w,h)=>{
    g.fillStyle="#dcd4c2"; g.fillRect(0,0,w,h);
    g.fillStyle="#222628"; g.textAlign="center"; g.textBaseline="middle";
    g.font="700 56px 'Noto Sans CJK TC',sans-serif";
    g.fillText("德 全 樓  TAK CHUEN LAU",w/2,h/2+2);
  },tclBase.x+tclBase.ux*0.55,15.35,tclBase.z+tclBase.uz*0.55,tclBase.ry,0,0.10,640,128);

  // =========================================================================
  // 4. STREET FURNITURE, ZEBRA CROSSWALK, BUS SHELTERS & NIGHT WINDOW LIGHTS
  // =========================================================================
  const beaconYellow=mat(0xf2be24,.35,.04,{emissive:0xffb818,emissiveIntensity:0.45});
  const blackBand=mat(0x222528,.75,.08);
  for(let zx=77.5;zx<=84.5;zx+=0.95){
    box(ground,viaductWhite,zx,Y.roadTW+0.04,29.0,0.48,0.018,3.60);
  }
  for(const [bx,bz] of [[76.5,24.8],[76.5,33.4],[85.5,24.8],[85.5,33.4]]){
    tube(ground,viaductWhite,bx,Y.roadTW+1.25,bz,0.065,2.50,0.065,8);
    tube(ground,blackBand,bx,Y.roadTW+0.65,bz,0.070,0.36,0.070,8);
    tube(ground,blackBand,bx,Y.roadTW+1.45,bz,0.070,0.36,0.070,8);
    const globe=new T.Mesh(new T.SphereGeometry(0.19,12,8),beaconYellow);
    globe.position.set(bx,Y.roadTW+2.64,bz);
    ground.add(globe);
  }

  const busStops=[
    {x:-116.4,z:34.2,y:Y.roadBase+0.3,ry:-0.42},
    {x:-101.4,z:40.2,y:Y.roadBase+0.3,ry:-0.15},
    {x:52.2,  z:24.8,y:Y.roadTW+0.08, ry:0.0}
  ];
  for(const bs of busStops){
    box(ground,darkMetal,bs.x,bs.y+2.55,bs.z,4.8,0.14,1.65,bs.ry);
    box(ground,darkMetal,bs.x-2.1,bs.y+1.28,bs.z-0.6,0.10,2.55,0.10,bs.ry);
    box(ground,darkMetal,bs.x+2.1,bs.y+1.28,bs.z-0.6,0.10,2.55,0.10,bs.ry);
    box(ground,wellcomeRed,bs.x+2.7,bs.y+1.85,bs.z,0.06,2.8,0.06,bs.ry);
    box(ground,wellcomeRed,bs.x+2.7,bs.y+2.85,bs.z,0.52,0.52,0.08,bs.ry);
  }

  // Street lamps positioned along the inner sidewalk curb of Lai Tak Tsuen Road (>4.9 m from road centerline!),
  // strictly clear of active lanes, all 3 bus shelters, both diagonal stairs (x∈[37.5,46.8] & [91.5,100.8]), and crosswalk beacons!
  const lampSpecs=[
    {x:-142.0,z:14.2,y:Y.roadBase+0.3,ry:0.64},
    {x:-128.5,z:24.8,y:Y.roadBase+0.3,ry:0.55},
    {x:-109.0,z:36.2,y:Y.roadBase+0.3,ry:0.35},
    {x:-85.5, z:41.0,y:Y.roadBase+0.3,ry:0.05},
    {x:-64.0, z:36.8,y:Y.roadBase+0.3,ry:-0.23},
    {x:-34.0, z:29.1,y:Y.roadBase+0.3,ry:-0.20},
    {x:-10.0, z:24.8,y:Y.roadTW+0.08, ry:-0.02},
    {x:14.0,  z:24.4,y:Y.roadTW+0.08, ry:0.0},
    {x:33.0,  z:24.2,y:Y.roadTW+0.08, ry:0.0},
    {x:64.0,  z:24.2,y:Y.roadTW+0.08, ry:0.0},
    {x:108.0, z:24.2,y:Y.roadTW+0.08, ry:0.0},
    {x:129.0, z:31.8,y:Y.roadTW+0.08, ry:-0.52}
  ];
  for(const lp of lampSpecs){
    tube(ground,steelPipe,lp.x,lp.y+3.9,lp.z,0.07,7.8,0.05,8);
    // Horizontal lamp arm extending smoothly out over carriageway along segment normal
    const nx=Math.sin(lp.ry), nz=Math.cos(lp.ry);
    box(ground,steelPipe,lp.x+nx*0.85,lp.y+7.75,lp.z+nz*0.85,0.10,0.08,1.75,lp.ry);
  }

  // =========================================================================
  // 5. REPRESENTATIVE NIGHT-LIT RESIDENTIAL APARTMENT WINDOWS (for "night" view!)
  // =========================================================================
  const rng=hk.rng(19760318);
  for(const c of CYLINDERS){
    for(let f=0;f<Y.nCylVis;f++){
      const fy=Y.cylPodTop+f*Y.flCyl+1.65;
      for(let s=1;s<10;s++){
        if(rng()>0.36) continue;
        const a=c.bridgeAng+s*(2*pi/10);
        const wm=rng()<0.62?nightWarm:nightCool;
        box(body,wm,c.cx+(R_WIN+0.12)*Math.sin(a),fy,c.cz+(R_WIN+0.12)*Math.cos(a),3.2,1.15,0.08,a);
      }
    }
  }
  for(const w of TW_WINGS){
    for(let f=0;f<w.floors;f++){
      const fy=Y.twPodTop+f*Y.flTW+1.60;
      for(let bx=w.x0+4.2;bx<w.x1-4.0;bx+=4.25){
        if(w.hasCore && bx>60.5 && bx<74.5) continue;
        if(rng()>0.34) continue;
        const wm=rng()<0.60?nightWarm:nightCool;
        box(body,wm,bx,fy,w.z1-0.80,3.1,1.15,0.08);
      }
    }
  }

  return {
    setNight:(isNight,isAtrium)=>{
      for(const m of nightSignMats) m.emissiveIntensity=isNight?1.15:0.28;
      atriumWallMat.emissiveIntensity=isAtrium?0.48:isNight?0.42:0.24;
      lobbyDiscMat.emissiveIntensity=isAtrium?0.95:isNight?0.88:0.78;
      skyRimMat.emissiveIntensity=isNight?0.18:0.82;
      beaconYellow.emissiveIntensity=isNight?1.45:0.45;
    }
  };
};
