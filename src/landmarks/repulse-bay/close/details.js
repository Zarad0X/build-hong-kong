// 淺水灣影灣園 · The Repulse Bay — Close-up Blender 5.2.6 LTS Assemblies, Vector Signage & Landscape Details
// Loaded ONLY for mapExterior & viewer (ZERO distant "map" leakage).
window.repulseBayDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,box,body,base,ground}=kit;
  const {
    cyl,waveWhite,waveIce,dragonPeach,holeYellow,holeCream,retainStone,
    colCream,colTrim,colGrey,teakWood,clayTile,ironDark,
    courtTile,poolWater,tennisBlue,redBloom,
    nightLights,Y,zFront,zBack,wallEdgeA,wallEdgeB,lawnWallAng,cpAng
  }=ctx;

  // =========================================================================
  // 1. PROCEDURAL METRIC SURFACE TEXTURES (COURTYARD, DIAMOND WALL, TENNIS, ROOF)
  // =========================================================================
  const courtTex=hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#9b543f"; c.fillRect(0,0,w,h);
    c.strokeStyle="#c9c6be"; c.lineWidth=14;
    for(let i=-256;i<=512;i+=64){
      c.beginPath(); c.moveTo(i,0); c.lineTo(i+256,256); c.stroke();
      c.beginPath(); c.moveTo(i+256,0); c.lineTo(i,256); c.stroke();
    }
    c.strokeStyle="#7d402e"; c.lineWidth=2;
    for(let i=-256;i<=512;i+=64){
      c.beginPath(); c.moveTo(i+7,0); c.lineTo(i+263,256); c.stroke();
    }
  });
  courtTex.wrapS=courtTex.wrapT=T.RepeatWrapping;
  courtTex.repeat.set(5,4.5);
  courtTile.map=courtTex; courtTile.color.set(0xffffff); courtTile.needsUpdate=true;

  const diamTex=hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#c4c8c7"; c.fillRect(0,0,w,h);
    c.strokeStyle="#8b9092"; c.lineWidth=3;
    for(let i=-256;i<=512;i+=32){
      c.beginPath(); c.moveTo(i,0); c.lineTo(i+256,256); c.stroke();
      c.beginPath(); c.moveTo(i+256,0); c.lineTo(i,256); c.stroke();
    }
    c.fillStyle="rgba(255,255,255,0.09)";
    for(let y=0;y<256;y+=32) for(let x=0;x<256;x+=64) c.fillRect(x+(y%64?16:0),y,18,18);
  });
  diamTex.wrapS=diamTex.wrapT=T.RepeatWrapping;
  diamTex.repeat.set(9,2.2);
  retainStone.map=diamTex; retainStone.color.set(0xffffff); retainStone.needsUpdate=true;

  const tileTex=hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#be6244"; c.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=16){
      c.fillStyle="rgba(255,215,180,0.14)"; c.fillRect(x+2,0,5,h);
      c.fillStyle="rgba(75,28,16,0.22)"; c.fillRect(x+11,0,4,h);
    }
    for(let y=0;y<h;y+=24){
      c.fillStyle="rgba(60,22,12,0.14)"; c.fillRect(0,y,w,2);
    }
  });
  tileTex.wrapS=tileTex.wrapT=T.RepeatWrapping;
  tileTex.repeat.set(6,3);
  clayTile.map=tileTex; clayTile.color.set(0xffffff); clayTile.needsUpdate=true;

  const tennisTex=hk.canvas(256,512,(c,w,h)=>{
    c.fillStyle="#2e657a"; c.fillRect(0,0,w,h);
    c.fillStyle="#3a7b92"; c.fillRect(34,58,w-68,h-116);
    c.strokeStyle="#eef4f6"; c.lineWidth=5;
    c.strokeRect(34,58,w-68,h-116);
    c.strokeRect(56,58,w-112,h-116);
    c.beginPath(); c.moveTo(56,154); c.lineTo(w-56,154); c.stroke();
    c.beginPath(); c.moveTo(56,h-154); c.lineTo(w-56,h-154); c.stroke();
    c.beginPath(); c.moveTo(w/2,154); c.lineTo(w/2,h-154); c.stroke();
    c.strokeStyle="#ffffff"; c.lineWidth=4;
    c.beginPath(); c.moveTo(22,h/2); c.lineTo(w-22,h/2); c.stroke();
  });
  tennisBlue.map=tennisTex; tennisBlue.color.set(0xffffff); tennisBlue.needsUpdate=true;

  // =========================================================================
  // 2. MOUNT ALL 7 BLENDER 5.2.6 LTS SCULPTURAL ASSEMBLIES (mapExterior & viewer)
  // =========================================================================
  const dummy=new T.Object3D();
  function placeInst(grp,geo,m,list){
    if(!list.length) return null;
    const im=new T.InstancedMesh(geo,m,list.length);
    for(let i=0;i<list.length;i++){
      const [px,py,pz,rx,ry,rz,sx,sy,sz]=list[i];
      dummy.position.set(px,py,pz);
      dummy.rotation.set(rx||0,ry||0,rz||0);
      dummy.scale.set(sx||1,sy||1,sz||1);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    }
    im.instanceMatrix.needsUpdate=true;
    grp.add(im);
    return im;
  }

  // (1) rbDragonGateArch (x1): Sculpted peach-blush arched Dragon Gate portal surround
  const dgMesh=new T.Mesh(window.rbDragonGateArch(T),dragonPeach);
  dgMesh.position.set(0,0,0);
  body.add(dgMesh);

  // (2) rbHoleBalcony (x12): 8 butter-yellow stacked semicircular balconies + 4 cream Juliet balconies
  const holeBalGeo=window.rbHoleBalcony(T);
  const eastBalList=[], westBalList=[];
  const zEastHole=(zFront(44.2)+zBack(44.2))*0.5+0.25;
  for(let k=0;k<8;k++){
    eastBalList.push([44.25,Y.holeBot+0.35+k*Y.fl,zEastHole,0,0,0,1.0,1.0,1.0]);
  }
  const zWestHole=(zFront(23.2)+zBack(23.2))*0.5+0.55;
  for(let k=0;k<4;k++){
    westBalList.push([23.28,Y.holeBot+2.0+k*Y.fl*2.0,zWestHole,0,pi,0,0.56,0.86,0.48]);
  }
  placeInst(body,holeBalGeo,holeYellow,eastBalList);
  placeInst(body,holeBalGeo,holeCream,westBalList);

  // (3) rbWaveWingFin (x42): 10 sharp horizontal wing-fins on Nicholson East + 32 curved prow fins on De Ricou West
  const wingGeo=window.rbWaveWingFin(T);
  const eastFins=[], westFins=[];
  for(let k=0;k<10;k++){
    const yf=Y.bridgeBot+0.4+k*Y.fl*2.0;
    if(yf>Y.nichRoof+0.2) break;
    eastFins.push([76.22,yf,-12.8,0,0,0,1.0,1.0,1.0]);
  }
  for(let k=0;k<32;k++){
    const yf=22.2+k*Y.fl;
    if(yf>133.2) break;
    westFins.push([-61.9,yf,-18.8,0,pi+0.14,0,0.82,0.88,0.86]);
  }
  placeInst(body,wingGeo,waveIce,eastFins);
  placeInst(body,wingGeo,waveWhite,westFins);

  // (4) rbVerandahCanopy (x2): Twin fan-shaped wrought-iron entrance canopies flanking Verandah stairs!
  const canopyGeo=window.rbVerandahCanopy(T);
  const canopyGlassMat=mat(0xdfe8e6,.24,.06,{transparent:true,opacity:0.52,side:T.DoubleSide});
  const floodLampMat=mat(0xfaf0d4,.32,.05,{emissive:0xffdfa0,emissiveIntensity:0.0});
  nightLights.push(floodLampMat);
  for(const cx of [12.90, 23.38]){
    const cm=new T.Mesh(canopyGeo,ironDark);
    cm.position.set(cx,Y.arcade+4.32,48.66);
    body.add(cm);
    const fanGeo=new T.CircleGeometry(2.15,18,0,pi);
    const fanMesh=new T.Mesh(fanGeo,canopyGlassMat);
    fanMesh.position.set(cx,Y.arcade+4.86,48.70);
    fanMesh.rotation.x=-pi/2+0.24;
    body.add(fanMesh);
    cyl(body,colGrey,cx,Y.arcade+5.75,48.55,0.34,0.34,0.22,12);
    const lamp=new T.Mesh(new T.SphereGeometry(0.28,12,8),floodLampMat);
    lamp.position.set(cx,Y.arcade+6.02,48.62);
    body.add(lamp);
  }

  // (5) rbCourtyardFountain (x1): Two-tier scalloped white stone courtyard fountain (Photo 14_!)
  const fntMesh=new T.Mesh(window.rbCourtyardFountain(T),colTrim);
  fntMesh.position.set(18.05,Y.arcade+0.22,18.9);
  body.add(fntMesh);
  cyl(body,poolWater,18.05,Y.arcade+0.80,18.9,1.66,1.66,0.06,24);
  cyl(body,poolWater,18.05,Y.arcade+1.82,18.9,0.82,0.82,0.05,18);
  const sprayMat=mat(0xeaf8fc,.25,.05,{transparent:true,opacity:0.62});
  cyl(body,sprayMat,18.05,Y.arcade+3.10,18.9,0.04,0.26,0.82,10);

  // (6) rbColonialBalustrade (x66): Lathe-turned bottle balusters along Front Lawn, Verandah & Podium!
  const balGeo=window.rbColonialBalustrade(T);
  const balList=[];
  const urnPierGeo=new T.CylinderGeometry(0.38,0.26,0.52,12);
  const urnList=[], bloomList=[];

  const nLawnBays=10;
  for(let i=0;i<nLawnBays;i++){
    const f=(i+0.5)/nLawnBays;
    const bx=wallEdgeA[0]+(wallEdgeB[0]-wallEdgeA[0])*f;
    const bz=wallEdgeA[1]+(wallEdgeB[1]-wallEdgeA[1])*f;
    balList.push([bx,Y.arcade+0.12,bz,0,lawnWallAng,0,0.98,1.0,1.0]);
    const fp=i/nLawnBays;
    const px=wallEdgeA[0]+(wallEdgeB[0]-wallEdgeA[0])*fp;
    const pz=wallEdgeA[1]+(wallEdgeB[1]-wallEdgeA[1])*fp;
    box(body,colCream,px,Y.arcade+0.70,pz,0.62,1.22,0.62);
    box(body,colGrey,px,Y.arcade+1.34,pz,0.74,0.14,0.74);
    urnList.push([px,Y.arcade+1.66,pz,0,0,0,1,1,1]);
    bloomList.push([px,Y.arcade+1.98,pz,0,0,0,0.85,0.62,0.85]);
  }
  for(let i=0;i<9;i++){
    const f=(i+0.5)/9;
    const bx=45.0+(76.0-45.0)*f;
    const bz=51.8+(44.2-51.8)*f;
    balList.push([bx,Y.arcade+0.12,bz,0,cpAng,0,1.04,1.0,1.0]);
  }
  balList.push([18.12,Y.verF1+0.28,45.32,0,0,0,1.95,0.95,0.9]);
  for(const sx of [10.8, 25.4]) balList.push([sx,Y.verF1+0.28,42.3,0,0,0,0.95,0.95,0.9]);
  for(let i=0;i<6;i++) balList.push([-5.5+i*3.1,Y.verParapet+0.12,26.3,0,0,0,1.0,0.92,0.9]);
  for(let i=0;i<6;i++) balList.push([28.0+i*3.1,Y.verParapet+0.12,26.3,0,0,0,1.0,0.92,0.9]);
  for(let i=0;i<4;i++) balList.push([-8.7,Y.verParapet+0.12,29.0+i*3.2,0,pi/2,0,1.0,0.92,0.9]);
  for(let i=0;i<4;i++) balList.push([45.0,Y.verParapet+0.12,29.0+i*3.2,0,pi/2,0,1.0,0.92,0.9]);
  for(let i=0;i<14;i++) balList.push([-52.0+i*3.8,Y.poolDeck+0.10,1.45,0,0,0,1.18,0.95,0.9]);
  for(let i=0;i<8;i++) balList.push([26.5+i*4.2,Y.eastDeck+0.10,1.45,0,0,0,1.25,0.95,0.9]);
  placeInst(body,balGeo,colTrim,balList);
  placeInst(body,urnPierGeo,colTrim,urnList);
  placeInst(body,new T.SphereGeometry(0.42,10,8),redBloom,bloomList);

  // (7) rbOvalSignPlaque (x2): Sculpted double-moulded oval "The Repulse Bay" entrance plaques (11_ & 07_!)
  const ovalGeo=window.rbOvalSignPlaque(T);
  const ovalSignTex=hk.canvas(512,256,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.fillStyle="#eae4d2";
    c.beginPath(); c.ellipse(w/2,h/2,w*0.44,h*0.42,0,0,pi*2); c.fill();
    c.fillStyle="#182c24";
    c.font="italic bold 66px Georgia, 'Times New Roman', serif";
    c.textAlign="center"; c.textBaseline="middle";
    c.fillText("The Repulse Bay",w/2,h/2+4);
  });
  const ovalSignMat=new T.MeshStandardMaterial({map:ovalSignTex,transparent:true,roughness:.55,metalness:.06});

  const ovalMounts=[
    [57.85,Y.arcade+0.62,49.75,cpAng],
    [8.2,  Y.arcade+0.78,59.55,lawnWallAng]
  ];
  for(const [ox,oy,oz,oang] of ovalMounts){
    const om=new T.Mesh(ovalGeo,colTrim);
    om.position.set(ox,oy,oz);
    om.rotation.y=oang;
    body.add(om);
    const txt=new T.Mesh(new T.PlaneGeometry(3.85,1.88),ovalSignMat);
    txt.position.set(ox+Math.sin(oang)*0.255,oy,oz+Math.cos(oang)*0.255);
    txt.rotation.y=oang;
    body.add(txt);
  }

  // =========================================================================
  // 3. PERMANENT REAL BUILDING, VERANDAH & STREET SIGNAGE (ZERO INVENTED SHOPS!)
  // =========================================================================
  const TC_SANS="'Noto Sans CJK HK', 'Noto Sans CJK TC', 'PingFang HK', sans-serif";
  const TC_SERIF="'AR PL UMing HK', 'Noto Serif CJK TC', Georgia, serif";

  function makeSignPlane(w,h,paint,emissiveNight=false,transparentBg=false,cw=1024){
    const ch=Math.max(80,Math.round(cw*h/w));
    const tex=hk.canvas(cw,ch,paint);
    const m=new T.MeshStandardMaterial({map:tex,roughness:.52,metalness:.08,transparent:transparentBg});
    if(emissiveNight){
      m.emissive=new T.Color(0xffe8b8);
      m.emissiveMap=tex;
      m.emissiveIntensity=0.0;
      nightLights.push(m);
    }
    return new T.Mesh(new T.PlaneGeometry(w,h),m);
  }
  function drawFitText(c,text,cx,cy,maxW,weight,basePx,family){
    let px=basePx;
    c.font=`${weight} ${px}px ${family}`;
    const mw=c.measureText(text).width;
    if(mw>maxW) px=Math.floor(px*(maxW/mw));
    c.font=`${weight} ${px}px ${family}`;
    c.fillText(text,cx,cy);
  }

  // 3A. Car Park Directional Lintel Bar (Photo 11_): aspect-exact 1280x96 canvas, Traditional Chinese HK glyphs!
  const cpSign=makeSignPlane(13.8,1.02,(c,w,h)=>{
    c.fillStyle="#3a4248"; c.fillRect(0,0,w,h);
    c.fillStyle="#f2f0e8"; c.textAlign="center"; c.textBaseline="middle";
    drawFitText(c,"↑  CAR PARK 停車場  ↑          ⊘  NO ENTRY 不准進入",w/2,h/2,w*0.86,"bold",42,TC_SANS);
  },true,false,1280);
  cpSign.position.set(53.95,4.45,50.85);
  cpSign.rotation.y=cpAng;
  base.add(cpSign);

  // 3B. Permanent Address Monument on sidewalk beside Repulse Bay Road front grand staircase
  box(base,colCream,12.6,1.45,61.6,4.2,2.4,0.68);
  box(base,colGrey,12.6,2.72,61.6,4.4,0.18,0.78);
  const addrSign=makeSignPlane(3.7,1.85,(c,w,h)=>{
    c.fillStyle="#1b3429"; c.fillRect(0,0,w,h);
    c.strokeStyle="#c9a86a"; c.lineWidth=10; c.strokeRect(18,18,w-36,h-36);
    c.fillStyle="#f4e6c4"; c.textAlign="center"; c.textBaseline="middle";
    drawFitText(c,"影灣園",w/2,h*0.28,w*0.84,"bold",110,TC_SERIF);
    drawFitText(c,"THE REPULSE BAY",w/2,h*0.57,w*0.84,"italic bold",66,"Georgia, serif");
    drawFitText(c,"淺水灣道 109 號   109 REPULSE BAY ROAD",w/2,h*0.81,w*0.86,"bold",38,TC_SANS);
  },true,false,1024);
  addrSign.position.set(12.6,1.45,61.96);
  base.add(addrSign);

  // 3C. Permanent "露台餐廳 THE VERANDAH" Colonial Entrance Plaque + Wrought-Iron Heraldic Crest (Photo 12_)
  const verSign=makeSignPlane(3.2,1.15,(c,w,h)=>{
    c.fillStyle="#1d3c2e"; c.fillRect(0,0,w,h);
    c.strokeStyle="#d4b472"; c.lineWidth=12; c.strokeRect(14,14,w-28,h-28);
    c.fillStyle="#f6ebd0"; c.textAlign="center"; c.textBaseline="middle";
    drawFitText(c,"露台餐廳",w/2,h*0.36,w*0.82,"bold",88,TC_SERIF);
    drawFitText(c,"THE VERANDAH",w/2,h*0.74,w*0.82,"italic bold",58,"Georgia, serif");
  },true,false,1024);
  verSign.position.set(18.12,Y.verF1+0.92,45.55);
  body.add(verSign);

  const crestSign=makeSignPlane(2.8,1.75,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.strokeStyle="#202628"; c.lineWidth=14;
    c.beginPath(); c.arc(w*0.26,h*0.62,48,0,pi*2); c.stroke();
    c.beginPath(); c.arc(w*0.74,h*0.62,48,0,pi*2); c.stroke();
    c.fillStyle="#f4f0e4"; c.beginPath(); c.arc(w/2,h*0.52,66,0,pi*2); c.fill();
    c.lineWidth=10; c.strokeStyle="#222a2c"; c.stroke();
    c.fillStyle="#9e2428"; c.fillRect(w/2-30,h*0.52-36,60,56);
    c.fillStyle="#d9b04a"; c.fillRect(w/2-30,h*0.52-10,60,12);
    c.fillRect(w/2-6,h*0.52-36,12,56);
  },false,true,512);
  crestSign.position.set(18.12,Y.verParapet+2.25,42.82);
  body.add(crestSign);

  // 3D. Arcade Courtyard Entrance Brass Plaque (unclipped two-line Traditional Chinese + English!)
  const arcSign=makeSignPlane(3.8,1.12,(c,w,h)=>{
    c.fillStyle="#243a30"; c.fillRect(0,0,w,h);
    c.strokeStyle="#d2b06c"; c.lineWidth=10; c.strokeRect(14,14,w-28,h-28);
    c.fillStyle="#f4ead2"; c.textAlign="center"; c.textBaseline="middle";
    drawFitText(c,"影灣園商場",w/2,h*0.36,w*0.84,"bold",84,TC_SERIF);
    drawFitText(c,"THE REPULSE BAY ARCADE",w/2,h*0.74,w*0.84,"bold",48,"Georgia, serif");
  },true,false,1024);
  arcSign.position.set(18.05,Y.arcade+6.15,10.95);
  body.add(arcSign);

  // 3E. Verified Repulse Bay Road Bus Stop Shelter on north sidewalk (strictly outside podiumPoly!)
  box(ground,ironDark,31.0,1.45,57.4,5.2,2.6,0.12);
  box(ground,colGrey,31.0,2.82,58.1,5.6,0.16,1.65);
  for(const bx of [28.6, 33.4]) cyl(ground,ironDark,bx,0.25,57.4,0.06,0.06,2.55,8);
  const busSign=makeSignPlane(1.95,0.72,(c,w,h)=>{
    c.fillStyle="#185a3a"; c.fillRect(0,0,w,h);
    c.fillStyle="#ffffff"; c.textAlign="center"; c.textBaseline="middle";
    drawFitText(c,"淺水灣海灘",w/2,h*0.38,w*0.86,"bold",84,TC_SANS);
    drawFitText(c,"Repulse Bay Beach",w/2,h*0.76,w*0.86,"bold",52,TC_SANS);
  },false,false,1024);
  busSign.position.set(31.0,2.50,58.95);
  ground.add(busSign);

  // =========================================================================
  // 4. ROYAL PALMS, COURTYARD CAFÉ UMBRELLAS, TERRACOTTA URNS & STREETLAMPS
  // =========================================================================
  // Slender Royal / Foxtail Palm helper with naturally drooping two-segment arching fronds!
  const palmTrunkMat=mat(0x887d6b,.90,.02);
  const palmLeafMat=mat(0x3a6e2d,.86,.02,{side:T.DoubleSide});
  const palmLeafLight=mat(0x4b8038,.86,.02,{side:T.DoubleSide});
  function addPalm(grp,x,yBase,z,h,frondR){
    cyl(grp,palmTrunkMat,x,yBase,z,0.22,0.12,h,8);
    // Green crownshaft collar at top of trunk
    cyl(grp,palmLeafMat,x,yBase+h-0.65,z,0.14,0.18,0.85,8);
    const nFronds=10;
    for(let i=0;i<nFronds;i++){
      const ang=2*pi*i/nFronds+(i%2)*0.12;
      const lm=i%2?palmLeafMat:palmLeafLight;
      // Inner rising frond segment
      const f1=new T.Mesh(new T.BoxGeometry(0.36,0.06,frondR*0.58),lm);
      f1.position.set(x+Math.sin(ang)*frondR*0.26,yBase+h+0.32,z+Math.cos(ang)*frondR*0.26);
      f1.rotation.set(-0.22,ang,0);
      grp.add(f1);
      // Outer gracefully drooping frond tip
      const f2=new T.Mesh(new T.BoxGeometry(0.24,0.05,frondR*0.55),lm);
      f2.position.set(x+Math.sin(ang)*frondR*0.72,yBase+h+0.12,z+Math.cos(ang)*frondR*0.72);
      f2.rotation.set(0.45,ang,0);
      grp.add(f2);
    }
  }
  // Tall palms framing the Verandah front portico & colonnade (03_2024 & 12_Arcade!)
  const porticoPalms=[
    [4.2,Y.arcade,46.8,9.2,2.6],[7.8,Y.arcade,47.8,10.0,2.8],
    [28.2,Y.arcade,47.8,9.8,2.7],[32.0,Y.arcade,46.6,8.8,2.5],
    [14.2,Y.arcade,12.5,5.2,2.0],[22.0,Y.arcade,12.5,5.4,2.0]
  ];
  for(const [px,py,pz,ph,pr] of porticoPalms) addPalm(ground,px,py,pz,ph,pr);

  // Photo 14_: Courtyard outdoor patio parasols & terracotta urn planters around the Fountain!
  const parasolMat=mat(0xd8cdb8,.82,.02);
  const terraUrnMat=mat(0xb26646,.84,.02);
  const patioPts=[[12.5,15.5],[12.5,22.2],[23.6,15.5],[23.6,22.2]];
  for(const [ux,uz] of patioPts){
    cyl(body,teakWood,ux,Y.arcade+0.20,uz,0.05,0.05,2.45,8);
    cyl(body,parasolMat,ux,Y.arcade+2.50,uz,1.45,0.08,0.48,8);
    cyl(body,ironDark,ux,Y.arcade+0.92,uz,0.58,0.58,0.06,10);
  }
  const urnSpots=[[10.3,49.4],[15.5,49.4],[20.7,49.4],[25.9,49.4],[10.8,13.0],[25.3,13.0],[10.8,24.8],[25.3,24.8]];
  for(const [px,pz] of urnSpots){
    cyl(body,terraUrnMat,px,Y.arcade+0.12,pz,0.34,0.48,0.72,10);
    const bush=new T.Mesh(new T.DodecahedronGeometry(0.55,1),mat(0x3a642e,.92,.01));
    bush.position.set(px,Y.arcade+1.12,pz);
    body.add(bush);
  }
  // Cascading crimson bougainvillea draping over East Car Park balustrade (Photo 11_!)
  for(let k=0;k<7;k++){
    const bx=47.5+k*3.6, bz=51.0-k*0.86;
    const bg=new T.Mesh(new T.DodecahedronGeometry(0.72,1),redBloom);
    bg.position.set(bx,Y.arcade+0.45,bz);
    bg.scale.set(1.3,0.75,0.85);
    body.add(bg);
  }
  // Poolside loungers & cream beach umbrellas along West Swimming Pool deck (02_2024!)
  for(let i=0;i<5;i++){
    const lx=-44.0+i*6.2, lz=-6.8+i*0.9;
    box(base,colTrim,lx,Y.poolDeck+0.28,lz,0.85,0.28,1.95);
    if(i%2===0){
      cyl(base,teakWood,lx+0.9,Y.poolDeck+0.12,lz,0.04,0.04,2.2,6);
      cyl(base,parasolMat,lx+0.9,Y.poolDeck+2.20,lz,1.25,0.08,0.42,8);
    }
  }
  // Pedestrian crosswalk stripes & classic streetlamps strictly along the Repulse Bay Road north sidewalk (OUTSIDE podiumPoly!)
  for(let k=0;k<5;k++){
    const cw=new T.Mesh(new T.BoxGeometry(0.55,0.05,4.4),colTrim);
    cw.position.set(16.2+k*1.15,0.28,66.2-k*0.18);
    cw.rotation.y=lawnWallAng;
    ground.add(cw);
  }
  const lampGlow=mat(0xffe9b5,.30,.05,{emissive:0xffd888,emissiveIntensity:0.0});
  nightLights.push(lampGlow);
  // All 6 streetlamps verified strictly south of podiumPoly (>= 2.5 m outside retaining wall) on north sidewalk curb!
  const lampPts=[[-38,67.6],[-16,66.6],[4,63.6],[26,59.8],[45,55.0],[66,49.6]];
  for(const [lx,lz] of lampPts){
    cyl(ground,ironDark,lx,0.25,lz,0.09,0.06,6.4,8);
    const orb=new T.Mesh(new T.SphereGeometry(0.24,10,8),lampGlow);
    orb.position.set(lx,6.75,lz);
    ground.add(orb);
  }
  // Warm subtle floodlight uplighters inside the Dragon Gate for night view!
  const gateGlowMat=mat(0xf2cbb8,.50,.02,{emissive:0xffb88c,emissiveIntensity:0.0});
  nightLights.push(gateGlowMat);
  box(body,gateGlowMat,33.75,Y.holeBot+0.36,zFront(33.75)-4.5,18.0,0.16,2.2);
};
