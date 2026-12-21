// Close-up architectural details, procedural textures, bilingual/Arabic signage, and Blender sculpted asset assembly
// Mounted identically in BOTH mapExterior and viewer (never loaded in distant "map" tier).
window.kowloonMosqueDetails=(kit,S)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,slab,oval,tree,body,base,roof,ground}=kit;
  const {
    XH,ZH,UXH,UZH,Y,N_MAIN_ARCH,BAY_MAIN,MIN_POS,
    marbleMain,marbleWarm,marbleCornice,marbleBase,marbleDome,creamJali,
    brownMarble,darkSignPier,teakDoor,goldMetal,bronzeArabic,gateMetal,
    darkSteel,silverLouver,terracotta,upperDeck,concreteWhite,sidewalkMat,
    roadMat,curbMat,lawnMat,brickMat,stepGranite,foyerWall,foyerFloor,
    stairGlow,jaliGlowMain,jaliGlowUpper,lanternBulb,minaretLamp,domeUplight,
    kmbGreen,archGlass,shelterGlass
  }=S;

  const rng=hk.rng(19840511);

  // =========================================================================
  // 1. PROCEDURAL ARCHITECTURAL TEXTURES (Makrana veined marble, 8-fold Arabesque
  //    Mashrabiya jali screen, reddish-brown entrance jali marble, terracotta roof tiles)
  // =========================================================================
  // 1a. White Makrana/Carrara veined marble cladding with subtle stone ashlar joints
  const marbleTex=hk.canvas(512,512,(c,w,h)=>{
    c.fillStyle="#f1f0eb"; c.fillRect(0,0,w,h);
    // Soft diagonal cloudy mineral veining
    for(let i=0;i<36;i++){
      c.strokeStyle=`rgba(148,146,140,${0.06+rng()*0.11})`;
      c.lineWidth=1.0+rng()*3.8;
      c.beginPath();
      let vx=rng()*w, vy=rng()*h;
      c.moveTo(vx,vy);
      for(let s=0;s<6;s++){
        vx+=30+rng()*55; vy+=(rng()-0.35)*48;
        c.lineTo(vx,vy);
      }
      c.stroke();
    }
    // Crisp rectangular marble cladding panel joints (matching 07_namesign_2017.jpg)
    c.strokeStyle="rgba(128,125,118,0.22)";
    c.lineWidth=1.2;
    const cols=4, rows=4;
    for(let x=0;x<=cols;x++){const px=x*w/cols; c.beginPath(); c.moveTo(px,0); c.lineTo(px,h); c.stroke();}
    for(let y=0;y<=rows;y++){const py=y*h/rows; c.beginPath(); c.moveTo(0,py); c.lineTo(w,py); c.stroke();}
  });
  marbleTex.wrapS=marbleTex.wrapT=T.RepeatWrapping;
  marbleTex.repeat.set(3,3);
  marbleMain.map=marbleTex; marbleMain.needsUpdate=true;
  marbleWarm.map=marbleTex; marbleWarm.needsUpdate=true;

  // 1b. Sun-weathered dusty terracotta-rose square roof terrace quarry tiles (08_east_1.jpg & 09_east_2.jpg)
  const terraTex=hk.canvas(512,512,(c,w,h)=>{
    c.fillStyle="#ba7c6c"; c.fillRect(0,0,w,h);
    const n=16, sw=w/n;
    for(let gx=0;gx<n;gx++) for(let gy=0;gy<n;gy++){
      const d=(rng()-0.5)*20;
      c.fillStyle=`rgb(${Math.round(182+d)},${Math.round(122+d*0.7)},${Math.round(106+d*0.65)})`;
      c.fillRect(gx*sw+1,gy*sw+1,sw-2,sw-2);
    }
    // Subtle weathering & expansion grid lines
    c.strokeStyle="rgba(96,68,58,0.28)"; c.lineWidth=2.0;
    for(let k=0;k<=4;k++){
      const p=k*w/4;
      c.beginPath(); c.moveTo(p,0); c.lineTo(p,h); c.stroke();
      c.beginPath(); c.moveTo(0,p); c.lineTo(w,p); c.stroke();
    }
  });
  terraTex.wrapS=terraTex.wrapT=T.RepeatWrapping;
  terraTex.repeat.set(5,5);
  terracotta.map=terraTex; terracotta.needsUpdate=true;

  // 1c. Intricate 8-fold Islamic Arabesque Mashrabiya jali screen texture + night backlit emissive map!
  function paintJaliPattern(c,w,h,bg,fg,glow){
    c.fillStyle=bg; c.fillRect(0,0,w,h);
    const n=3, cell=w/n;
    for(let gx=0;gx<n;gx++) for(let gy=0;gy<n;gy++){
      const cx=(gx+0.5)*cell, cy=(gy+0.5)*cell, r=cell*0.42;
      // Outer crisp square frame
      c.strokeStyle=fg; c.lineWidth=cell*0.09;
      c.strokeRect(gx*cell+cell*0.04,gy*cell+cell*0.04,cell*0.92,cell*0.92);
      // 8-fold overlapping squares & rosette petals (verified against 07_namesign_2017.jpg)
      c.strokeStyle=fg; c.lineWidth=cell*0.045;
      for(let a=0;a<2;a++){
        c.save(); c.translate(cx,cy); c.rotate(a*pi/4);
        c.strokeRect(-r*0.64,-r*0.64,r*1.28,r*1.28);
        c.restore();
      }
      // 8-petal floral loops inside octagon
      for(let k=0;k<8;k++){
        const ang=k*pi/4;
        const px=cx+Math.cos(ang)*r*0.44, py=cy+Math.sin(ang)*r*0.44;
        c.beginPath(); c.arc(px,py,r*0.21,0,pi*2); c.stroke();
      }
      // Central pierced star rosette
      c.fillStyle=glow;
      c.beginPath(); c.arc(cx,cy,r*0.18,0,pi*2); c.fill();
      c.strokeStyle=fg; c.lineWidth=cell*0.04;
      c.beginPath(); c.arc(cx,cy,r*0.19,0,pi*2); c.stroke();
    }
  }
  const jaliDiffTex=hk.canvas(512,512,(c,w,h)=>paintJaliPattern(c,w,h,"#25292c","#e9e3d2","#2d3235"));
  jaliDiffTex.wrapS=jaliDiffTex.wrapT=T.RepeatWrapping;
  jaliDiffTex.repeat.set(14,2);
  const jaliEmissTex=hk.canvas(512,512,(c,w,h)=>paintJaliPattern(c,w,h,"#ffe7b0","#1e1a14","#fff2ce"));
  jaliEmissTex.wrapS=jaliEmissTex.wrapT=T.RepeatWrapping;
  jaliEmissTex.repeat.set(14,2);
  jaliGlowMain.map=jaliDiffTex; jaliGlowMain.emissiveMap=jaliEmissTex; jaliGlowMain.needsUpdate=true;

  const jaliUpDiff=jaliDiffTex.clone(); jaliUpDiff.repeat.set(9,1.5); jaliUpDiff.needsUpdate=true;
  const jaliUpEmiss=jaliEmissTex.clone(); jaliUpEmiss.repeat.set(9,1.5); jaliUpEmiss.needsUpdate=true;
  jaliGlowUpper.map=jaliUpDiff; jaliGlowUpper.emissiveMap=jaliUpEmiss; jaliGlowUpper.needsUpdate=true;

  // 1d. Reddish-brown entrance wall inlaid with 1:1 square white jali tiles & 8-pointed stars (23_2005_2.jpg, 25_night_02.jpg)
  // Single repeating square tile texture cloned with exact metric repeat per panel so ZERO horizontal squishing occurs!
  const entTileDiff=hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#573528"; c.fillRect(0,0,w,h);
    const x0=w*0.14, y0=h*0.14, sw=w*0.72, sh=h*0.72;
    c.fillStyle="#eee8d8"; c.fillRect(x0,y0,sw,sh);
    c.strokeStyle="#54382b"; c.lineWidth=4.0;
    const cx=w/2, cy=h/2, r=sw*0.42;
    for(let a=0;a<2;a++){
      c.save(); c.translate(cx,cy); c.rotate(a*pi/4);
      c.strokeRect(-r*0.64,-r*0.64,r*1.28,r*1.28);
      c.restore();
    }
    for(let k=0;k<8;k++){
      const ang=k*pi/4;
      c.beginPath(); c.arc(cx+Math.cos(ang)*r*0.42,cy+Math.sin(ang)*r*0.42,r*0.20,0,pi*2); c.stroke();
    }
    // White 8-pointed marble star inlay at tile corners (25_night_02.jpg)
    c.fillStyle="#e4ded2";
    for(const sx of [0,w]) for(const sy of [0,h]){c.beginPath(); c.arc(sx,sy,11,0,pi*2); c.fill();}
  });
  entTileDiff.wrapS=entTileDiff.wrapT=T.RepeatWrapping;
  const entTileEmiss=hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#000000"; c.fillRect(0,0,w,h);
    const x0=w*0.15, y0=h*0.15, sw=w*0.70, sh=h*0.70;
    c.fillStyle="#fff0c6"; c.fillRect(x0,y0,sw,sh);
    c.strokeStyle="#281d15"; c.lineWidth=4.5;
    const cx=w/2, cy=h/2, r=sw*0.40;
    c.beginPath(); c.arc(cx,cy,r*0.56,0,pi*2); c.stroke();
    for(let a=0;a<4;a++){
      const ang=a*pi/4;
      c.beginPath(); c.moveTo(cx-Math.cos(ang)*r,cy-Math.sin(ang)*r);
      c.lineTo(cx+Math.cos(ang)*r,cy+Math.sin(ang)*r); c.stroke();
    }
  });
  entTileEmiss.wrapS=entTileEmiss.wrapT=T.RepeatWrapping;

  const entJaliMats=[];
  function addEntJaliPanel(px,py,pw,ph){
    const dTex=entTileDiff.clone(); dTex.repeat.set(Math.max(1,Math.round(pw/0.84)),Math.max(1,Math.round(ph/0.78))); dTex.needsUpdate=true;
    const eTex=entTileEmiss.clone(); eTex.repeat.set(Math.max(1,Math.round(pw/0.84)),Math.max(1,Math.round(ph/0.78))); eTex.needsUpdate=true;
    const m=mat(0x8c6654,.48,.06,{map:dTex,emissive:0xffe4aa,emissiveMap:eTex,emissiveIntensity:0.12});
    entJaliMats.push(m);
    box(base,m,px,py,13.57,pw,ph,0.04);
  }
  addEntJaliPanel(0,(4.96+Y.loggiaTop)/2,21.10,Y.loggiaTop-4.96);
  for(const [px,pw] of [[-8.69,3.70],[-2.70,2.52],[2.70,2.52],[8.69,3.70]]){
    addEntJaliPanel(px,(Y.podium+4.92)/2,pw,4.92-Y.podium);
  }

  // =========================================================================
  // 2. MOUNT ALL 5 BLENDER 5.2.6 LTS SCULPTED ASSETS (identical in mapExterior & viewer!)
  // =========================================================================
  // 2a. Central sculpted white marble peach-shaped dome & drum (1 instance at y = 19.10 m)
  const domeGeo=window.kowloonMosqueDome(T);
  const domeMesh=new T.Mesh(domeGeo,marbleDome);
  domeMesh.position.set(0,Y.upDeck,0);
  roof.add(domeMesh);

  // Subtle marble ring uplight strips around base of dome drum for night illumination
  for(let k=0;k<8;k++){
    const a=k*pi/4;
    box(roof,domeUplight,Math.cos(a)*5.25,Y.upDeck+0.12,Math.sin(a)*5.25,0.45,0.12,0.22,-a);
  }

  // 2b. Four sculpted 11 m corner minarets with curved parapet haunches, circular sherefe & open 4-arch chhatri
  const minGeo=window.kowloonMosqueMinaret(T);
  for(const [mx,mz,rotY] of MIN_POS){
    emit(roof,marbleMain,minGeo,mx,Y.corniceTop,mz,1,1,1,rotY);
    // Warm frosted interior lantern glowing inside each open 4-arch chhatri kiosk (30_zh.jpg!)
    oval(roof,minaretLamp,mx,Y.corniceTop+8.25,mz,0.26,0.34,0.26);
  }

  // 2c. 92 Sculpted Mughal shouldered pointed-arch spandrels & 3x6 jali mullion frames
  //     (56 on main 4 sides [14 x 4] + 36 on upper 3/F pavilion [9 x 4])
  const archGeo=window.kowloonMosqueArch(T);
  // Main 14 arches x 4 sides (y = 8.55 .. 13.01 m, pitch 2.16 m)
  for(let i=0;i<N_MAIN_ARCH;i++){
    const p=-15.12+(i+0.5)*BAY_MAIN;
    emit(body,marbleMain,archGeo, p,Y.friezeTop, ZH-0.34,1,1,1,0);      // East (+Z)
    emit(body,marbleMain,archGeo, p,Y.friezeTop,-ZH+0.34,1,1,1,pi);     // West (-Z)
    emit(body,marbleMain,archGeo, XH-0.34,Y.friezeTop, p,1,1,1,pi/2);   // North (+X)
    emit(body,marbleMain,archGeo,-XH+0.34,Y.friezeTop, p,1,1,1,-pi/2);  // South (-X)
  }
  // Upper 3/F pavilion tripartite 3+3+3 = 9 arches x 4 sides (08_east_1.jpg & 09_east_2.jpg!)
  const upOffsets=[-7.76,-6.10,-4.44, -1.66,0.0,1.66, 4.44,6.10,7.76];
  const upSX=1.66/2.16, upSY=3.36/4.46, upSZ=0.82;
  for(const u of upOffsets){
    emit(body,marbleMain,archGeo, u,Y.terrace+0.82, UZH-0.28,upSX,upSY,upSZ,0);     // East
    emit(body,marbleMain,archGeo, u,Y.terrace+0.82,-UZH+0.28,upSX,upSY,upSZ,pi);    // West
    emit(body,marbleMain,archGeo, UXH-0.28,Y.terrace+0.82, u,upSX,upSY,upSZ,pi/2);  // North
    emit(body,marbleMain,archGeo,-UXH+0.28,Y.terrace+0.82, u,upSX,upSY,upSZ,-pi/2); // South
  }

  // 2d. 194 Sculpted Islamic trefoil / onion-bud kangura parapet merlons around BOTH roofs!
  const merlonGeo=window.kowloonMosqueMerlon(T);
  // Main roof parapet (clear of curved minaret haunches): 29 along East/West (X), 28 along North/South (Z)
  for(let i=0;i<29;i++){
    const mx=-12.88+i*0.92;
    emit(roof,marbleMain,merlonGeo,mx,Y.parapetTop, ZH-0.14,1,1,1,0);
    emit(roof,marbleMain,merlonGeo,mx,Y.parapetTop,-ZH+0.14,1,1,1,pi);
  }
  for(let i=0;i<28;i++){
    const mz=-12.42+i*0.92;
    emit(roof,marbleMain,merlonGeo, XH-0.14,Y.parapetTop,mz,1,1,1,pi/2);
    emit(roof,marbleMain,merlonGeo,-XH+0.14,Y.parapetTop,mz,1,1,1,-pi/2);
  }
  // Upper 3/F pavilion parapet: 20 merlons x 4 sides
  for(let i=0;i<20;i++){
    const mp=-8.74+i*0.92;
    emit(roof,marbleMain,merlonGeo,mp,Y.upParapetTop, UZH+0.12,0.96,0.92,0.96,0);
    emit(roof,marbleMain,merlonGeo,mp,Y.upParapetTop,-UZH-0.12,0.96,0.92,0.96,pi);
    emit(roof,marbleMain,merlonGeo, UXH+0.12,Y.upParapetTop,mp,0.96,0.92,0.96,pi/2);
    emit(roof,marbleMain,merlonGeo,-UXH-0.12,Y.upParapetTop,mp,0.96,0.92,0.96,-pi/2);
  }

  // 2e. Sculpted interlaced pointed-arch ornate metal perimeter fence & gates along Nathan Road (z = +23.00)
  const gateGeo=window.kowloonMosqueGateArch(T);
  // Left (south) fence bays on marble plinth (y = 1.10) + Right (north) fence bays + Central open gate leaves
  for(const fx of [-18.3,-16.4,-14.5,-12.6,-10.7,-8.8,-6.9, 6.9,8.8,10.7,12.6,14.5,16.4,18.2]){
    emit(ground,gateMetal,gateGeo,fx,1.08,23.00,1.0,0.88,1.0,0);
  }
  // Wide twin entrance gates partly swung open beside the central steps (z = +23.00, x = ±4.75, ±2.85)
  emit(ground,gateMetal,gateGeo,-5.10,0.04,23.00,0.98,1.08,1.0,0);
  emit(ground,gateMetal,gateGeo, 5.10,0.04,23.00,0.98,1.08,1.0,0);
  // Open wrought-iron gate leaves folded slightly inward flanking the grand steps
  emit(ground,gateMetal,gateGeo,-3.55,0.04,22.25,0.90,1.08,1.0,0.95);
  emit(ground,gateMetal,gateGeo, 3.55,0.04,22.25,0.90,1.08,1.0,-0.95);

  // =========================================================================
  // 3. ENTRANCE DETAILS: CARVED TEAK DOORS, FOYER CHANDELIERS, CRESCENT-STAR
  //    ISLAND, GLOBE LANTERNS & PERMANENT BILINGUAL/ARABIC SIGNAGE
  // =========================================================================
  // 3a. Three wide carved teak double-doors folded open into the glowing foyer (25_night_02.jpg, 26_night_10.jpg)
  for(const dx of [-5.40, 0.00, 5.40]){
    // Top wooden door lintel & bronze threshold
    box(base,teakDoor,dx,4.94,13.48,2.92,0.12,0.34);
    box(base,goldMetal,dx,Y.podium+0.02,13.48,2.80,0.04,0.34);
    // Open carved panelled double-door leaves folded back flanking each portal
    for(const s of [-1,1]){
      const lx=dx+s*1.82;
      box(base,teakDoor,lx,3.64,13.64,0.88,2.54,0.08);
      // Raised carved teak door mouldings & brass pull handles
      box(base,mat(0x5b3422,.46,.08),lx,4.28,13.69,0.62,0.72,0.03);
      box(base,mat(0x5b3422,.46,.08),lx,3.12,13.69,0.62,0.86,0.03);
      box(base,goldMetal,lx-s*0.26,3.52,13.73,0.04,0.34,0.05);
    }
    // Sparkling crystal ceiling chandelier glowing inside the white-coffered Entrance Foyer (25_night_02.jpg!)
    tube(base,goldMetal,dx,Y.loggiaTop-0.38,10.95,0.03,0.44,0.03,8);
    oval(base,lanternBulb,dx,Y.loggiaTop-0.68,10.95,0.52,0.22,0.52);
    oval(base,lanternBulb,dx,Y.loggiaTop-0.84,10.95,0.34,0.14,0.34);
  }
  // Subtle interior foyer reception desk & prayer hall wall frame visible inside
  box(base,teakDoor,0,Y.podium+0.55,8.85,5.8,1.10,0.75);
  box(base,goldMetal,0,Y.podium+2.25,8.12,3.4,1.35,0.06);

  // Sleek rectangular electronic mosque notice display board above center door (03_jun2026_02.jpg, 14_jul2026.jpg)
  box(base,darkSteel,0,5.32,13.66,2.96,0.78,0.10);
  const infoScreenTex=hk.canvas(512,128,(c,w,h)=>{
    c.fillStyle="#102744"; c.fillRect(0,0,w,h);
    c.fillStyle="#66c8ff"; c.font="bold 28px serif"; c.textAlign="center";
    c.fillText("九龍清真寺暨伊斯蘭中心",w/2,52);
    c.fillStyle="#e8f6ff"; c.font="22px sans-serif";
    c.fillText("KOWLOON MOSQUE & ISLAMIC CENTRE",w/2,92);
  });
  const infoScreenMat=mat(0x284a70,.30,.08,{map:infoScreenTex,emissive:0x3686c8,emissiveMap:infoScreenTex,emissiveIntensity:0.55});
  box(base,infoScreenMat,0,5.32,13.72,2.80,0.64,0.02);

  // 3b. Central crescent-and-star lawn emblem + white safety handrails + 4 iconic globe lamp posts on grand stairs!
  // Golden stone crescent & star inlay on the boat-shaped planter lawn (08_east_1.jpg & 09_east_2.jpg!)
  const cresTex=hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#3a662c"; c.fillRect(0,0,w,h);
    // Crisp golden-cream stone crescent moon & 5-pointed star
    c.fillStyle="#dfd7b8";
    c.beginPath(); c.arc(128,136,56,0,pi*2); c.fill();
    c.fillStyle="#3a662c";
    c.beginPath(); c.arc(128,118,46,0,pi*2); c.fill();
    c.fillStyle="#dfd7b8";
    c.beginPath();
    for(let k=0;k<10;k++){
      const r=k%2===0?18:7.5, a=-pi/2+k*pi/5;
      const x=128+Math.cos(a)*r, y=104+Math.sin(a)*r;
      if(k===0) c.moveTo(x,y); else c.lineTo(x,y);
    }
    c.closePath(); c.fill();
  });
  const cresMat=mat(0x527a40,.92,.01,{map:cresTex});
  box(base,cresMat,0,1.375,20.05,2.20,0.03,2.50);

  // White tubular metal safety railings flanking central island & twin stair flights (15_stairs.jpg)
  // Every vertical post is mathematically rooted from its exact step/island elevation up to the sloped top rail!
  const stepYAt=pz=>Math.max(0.08,Math.min(Y.podium,(22.75-pz)/5.45*Y.podium));
  for(const s of [-1,1]){
    beam(base,marbleMain,[s*1.58,1.98,22.20],[s*1.58,3.25,18.25],0.055);
    beam(base,marbleMain,[s*7.40,1.02,22.45],[s*7.40,3.25,17.45],0.055);
    for(let p=0;p<5;p++){
      const t=p/4;
      // Inner island posts rooted solidly on island curb (y=1.22 front .. y=1.82 rear pedestal)
      const iz=22.15-t*3.85;
      const iyBot=iz<19.28?1.82:1.22;
      const iyTop=1.98+t*(3.25-1.98);
      tube(base,marbleMain,s*1.58,(iyBot+iyTop)/2,iz,0.025,iyTop-iyBot+0.04,0.025,8);
      // Outer stair posts rooted solidly on exact granite step height at oz
      const oz=22.40-t*4.90;
      const oyBot=stepYAt(oz)-0.04;
      const oyTop=1.02+t*(3.25-1.02);
      tube(base,marbleMain,s*7.40,(oyBot+oyTop)/2,oz,0.025,oyTop-oyBot+0.04,0.025,8);
    }
  }
  // 4 signature black-post frosted globe lamps with equatorial straps on the grand stair island (15_stairs.jpg, 25_night_02.jpg!)
  function addGlobeLamp(g,x,yBase,z,postH=1.45,r=0.22){
    tube(g,darkSteel,x,yBase+postH/2,z,0.042,postH,0.036,10);
    oval(g,lanternBulb,x,yBase+postH+r*0.85,z,r,r,r);
    tube(g,darkSteel,x,yBase+postH+r*0.85,z,r+0.014,0.036,r+0.014,12); // equatorial dark band
  }
  // Front pair rooted on island lawn (y=1.34); rear pair rooted flush on grounded stepped marble rear pedestal (y=1.84)!
  addGlobeLamp(base,-1.24,1.34,21.05,1.55,0.23);
  addGlobeLamp(base, 1.24,1.34,21.05,1.55,0.23);
  addGlobeLamp(base,-1.16,1.84,18.80,1.52,0.21);
  addGlobeLamp(base, 1.16,1.84,18.80,1.52,0.21);

  // White marble perimeter fence piers topped by matching globe lanterns along Nathan Road (z = 23.00)
  for(const px of [-19.4,-11.65,-6.05, 6.05,11.65,19.25]){
    box(ground,marbleWarm,px,1.22,23.00,0.48,2.44,0.48);
    box(ground,marbleMain,px,2.48,23.00,0.56,0.10,0.56);
    addGlobeLamp(ground,px,2.52,23.00,0.18,0.22);
  }

  // 3c. PERMANENT ARCHITECTURAL SIGNAGE (100% photo-verified — ZERO invented signs!)
  // (1) Raised 3D Arabic Calligraphy on Center East White Marble Frieze (07_namesign_2017.jpg)
  // Generous horizontal margins so zero Arabic glyphs ever clip on either edge!
  const arabicTex=hk.canvas(1024,384,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    // Soft carved bronze cast shadow onto white marble frieze
    c.fillStyle="rgba(20,14,8,0.42)";
    c.font="bold 74px 'DejaVu Serif', 'Noto Naskh Arabic', serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("المسجد الجامع والمركز الإسلامي",w/2+4,128);
    c.font="bold 72px 'DejaVu Serif', 'Noto Naskh Arabic', serif";
    c.fillText("كولون",w/2+4,256);
    // Warm antique bronze body + subtle gilded highlight
    c.fillStyle="#3f2d16";
    c.font="bold 74px 'DejaVu Serif', 'Noto Naskh Arabic', serif";
    c.fillText("المسجد الجامع والمركز الإسلامي",w/2,122);
    c.font="bold 72px 'DejaVu Serif', 'Noto Naskh Arabic', serif";
    c.fillText("كولون",w/2,250);
    c.strokeStyle="#8b6c3a"; c.lineWidth=1.4;
    c.font="bold 74px 'DejaVu Serif', 'Noto Naskh Arabic', serif";
    c.strokeText("المسجد الجامع والمركز الإسلامي",w/2,121);
    c.font="bold 72px 'DejaVu Serif', 'Noto Naskh Arabic', serif";
    c.strokeText("كولون",w/2,249);
  });
  const arabicMat=new T.MeshStandardMaterial({
    map:arabicTex, transparent:true, alphaTest:0.12, roughness:0.34, metalness:0.52
  });
  const arabicPlane=new T.Mesh(new T.PlaneGeometry(6.60,1.50),arabicMat);
  arabicPlane.position.set(0,7.74,ZH+0.06);
  body.add(arabicPlane);

  // (2) Gold English Lettering on Recessed South Dark Marble Pier (14_jul2026.jpg, 24_hk_km.jpg)
  const engPierTex=hk.canvas(512,512,(c,w,h)=>{
    c.fillStyle="#2b1e19"; c.fillRect(0,0,w,h);
    // Subtle polished marble specular grain
    c.fillStyle="rgba(255,235,210,0.04)";
    for(let i=0;i<18;i++) c.fillRect(0,i*28,w,2);
    c.fillStyle="#d8b55d"; c.textAlign="center"; c.textBaseline="middle";
    c.font="600 50px 'Liberation Serif', Georgia, serif";
    c.fillText("Kowloon Mosque",w/2,185);
    c.font="600 44px 'Liberation Serif', Georgia, serif";
    c.fillText("and",w/2,255);
    c.font="600 50px 'Liberation Serif', Georgia, serif";
    c.fillText("Islamic Centre",w/2,325);
  });
  const engPierMat=mat(0xffffff,.28,.18,{map:engPierTex});
  const engPierMesh=new T.Mesh(new T.PlaneGeometry(3.80,3.80),engPierMat);
  engPierMesh.position.set(-12.60,4.65,13.62);
  base.add(engPierMesh);

  // (3) Vertical Gold Chinese Lettering on Recessed North Dark Marble Pier (14_jul2026.jpg, 24_hk_km.jpg)
  const zhPierTex=hk.canvas(512,512,(c,w,h)=>{
    c.fillStyle="#2b1e19"; c.fillRect(0,0,w,h);
    c.fillStyle="#d8b55d"; c.textAlign="center"; c.textBaseline="middle";
    c.font="bold 54px 'Noto Serif CJK TC', 'AR PL UMing HK', serif";
    const col1=["九","龍","清","真","寺"];
    const col2=["暨","伊","斯","蘭","中","心"];
    col1.forEach((ch,i)=>c.fillText(ch,w*0.64,115+i*68));
    col2.forEach((ch,i)=>c.fillText(ch,w*0.36,92+i*62));
  });
  const zhPierMat=mat(0xffffff,.28,.18,{map:zhPierTex});
  const zhPierMesh=new T.Mesh(new T.PlaneGeometry(3.80,3.80),zhPierMat);
  zhPierMesh.position.set(12.60,4.65,13.62);
  base.add(zhPierMesh);

  // (4) Authentic Green-on-White Address Plaque "NATHAN ROAD 105" on Front Gate Pier (23_2005_2.jpg)
  const addrTex=hk.canvas(256,192,(c,w,h)=>{
    c.fillStyle="#f4f3ee"; c.fillRect(0,0,w,h);
    c.strokeStyle="#1a5c38"; c.lineWidth=10; c.strokeRect(8,8,w-16,h-16);
    c.fillStyle="#1a5c38"; c.textAlign="center";
    c.font="bold 28px sans-serif"; c.fillText("NATHAN ROAD",w/2,52);
    c.font="bold 24px sans-serif"; c.fillText("彌敦道",w/2,86);
    c.font="bold 66px sans-serif"; c.fillText("105",w/2,152);
  });
  const addrMat=mat(0xffffff,.34,.05,{map:addrTex});
  box(ground,addrMat,-6.05,1.58,23.26,0.44,0.34,0.03);

  // (5) Hong Kong White-with-Black-Border Street Name Sign "Nathan Road / 彌敦道 105-217" (18_179.jpg, 14_jul2026.jpg)
  const stSignTex=hk.canvas(512,192,(c,w,h)=>{
    c.fillStyle="#f6f6f2"; c.fillRect(0,0,w,h);
    c.strokeStyle="#1c1c1e"; c.lineWidth=10; c.strokeRect(10,10,w-20,h-20);
    c.fillStyle="#18181a"; c.textAlign="center";
    c.font="bold 44px sans-serif"; c.fillText("Nathan Road",w/2,74);
    c.font="bold 42px sans-serif"; c.fillText("彌敦道  105-217",w/2,138);
  });
  const stSignMat=mat(0xffffff,.42,.04,{map:stSignTex});
  tube(ground,darkSteel,-5.60,1.12,24.45,0.035,2.24,0.035,8);
  tube(ground,darkSteel,-4.28,1.12,24.45,0.035,2.24,0.035,8);
  box(ground,stSignMat,-4.94,2.04,24.45,1.42,0.52,0.05);

  // =========================================================================
  // 4. NORTH FACADE LOUVER SCREEN, GROUNDED BALUSTRADE & KOWLOON PARK PAINTED STEPS
  //    (verified against 02_jun2026_01.jpg, 09_east_2.jpg, 10_night_01.jpg, 30_zh.jpg)
  // =========================================================================
  // Silver aluminum mechanical louver screen near NE north facade seated on the y=5.62 m service terrace (30_zh.jpg)
  box(body,silverLouver,XH+0.12,6.85,12.10,0.16,2.35,5.60);
  for(let b=0;b<10;b++) box(body,darkSteel,XH+0.21,5.85+b*0.21,12.10,0.04,0.04,5.55);
  // Crisp open wrought-iron walkway balustrade seated FLUSH on top of the continuous grounded y=5.62 m north retaining terrace!
  box(ground,darkSteel,19.12,6.60,-1.40,0.05,0.05,31.6);
  box(ground,darkSteel,19.12,5.66,-1.40,0.05,0.05,31.6);
  for(let bz=-17.0;bz<=14.2;bz+=0.90){
    box(ground,darkSteel,19.12,6.12,bz,0.03,0.98,0.03);
  }

  // Iconic Kowloon Park multi-flight painted lotus-pond staircase rising westward beside north wall (way/205701351)
  const stepPaintMat=mat(0x5d725e,.84,.02);
  const parkStepGlow=mat(0xffe8b8,.35,.02,{emissive:0xffcc6e,emissiveIntensity:0.0});
  for(let s=0;s<22;s++){
    const t=s/21;
    const sz=20.8-t*19.5;
    const sy=0.25+t*5.35;
    // Broad stair treads ascending smoothly from Nathan Road onto the y=5.62 m Kowloon Park upper landing deck!
    box(ground,stepPaintMat,23.8,sy/2,sz,6.6,sy,0.96);
    // Stepped concrete planter boxes lining south side of steps (grounded solid down to y=0!)
    if(s%3===0){
      const pTop=sy+0.72;
      box(ground,concreteWhite,19.95,pTop/2,sz,1.25,pTop,2.55);
      box(ground,lawnMat,19.95,pTop+0.14,sz,1.05,0.28,2.25);
      // Warm square bollard step light built into each concrete planter side (10_night_01.jpg!)
      box(ground,parkStepGlow,20.60,sy+0.42,sz,0.06,0.22,0.30);
      // Root the 3 small organic north cypress/shrub trees directly INSIDE stepped planter soil (zero floating, clear of balustrade!)
      if(s===9||s===15||s===18){
        tree(ground,19.95,pTop+0.16,sz,4.4+(s-9)*0.12);
      }
    }
  }
  // Brushed stainless tubular handrails ascending the Kowloon Park steps (rooted solidly into each step!)
  for(const rx of [21.1, 23.8, 26.5]){
    beam(ground,silverLouver,[rx,1.15,21.0],[rx,6.50,1.3],0.055);
    for(let p=0;p<6;p++){
      const t=p/5;
      const pz=20.8-t*19.4, pyBot=0.20+t*5.35, pyTop=1.18+t*5.32;
      tube(ground,silverLouver,rx,(pyBot+pyTop)/2,pz,0.025,pyTop-pyBot+0.04,0.025,8);
    }
  }
  // White square trellis park gateway portal grounded directly on the y=5.60 m upper Kowloon Park landing deck (02_jun2026_01.jpg)
  box(ground,marbleMain,23.8,8.55,1.25,6.8,0.26,0.24);
  for(const gx of [20.6,22.8,24.8,27.0]) box(ground,marbleMain,gx,7.08,1.25,0.24,2.96,0.24);
  addGlobeLamp(ground,20.15,5.60,1.45,1.65,0.22);

  // =========================================================================
  // 5. NATHAN ROAD KMB BUS SHELTERS & ROAD MARKINGS (OSM ways 1190004934-4935)
  // =========================================================================
  function addBusShelter(xCenter,len){
    const zS=27.55;
    box(ground,kmbGreen,xCenter,2.78,zS,len,0.16,1.62);
    box(ground,darkSteel,xCenter,2.68,zS,len-0.10,0.08,1.50);
    for(const px of [xCenter-len/2+0.25,xCenter,xCenter+len/2-0.25]){
      tube(ground,darkSteel,px,1.35,zS-0.55,0.065,2.70,0.065,8);
    }
    box(ground,shelterGlass,xCenter,1.42,zS-0.55,len-0.4,2.10,0.05);
    // Warm illuminated KMB bus-stop info lightbox panel
    box(ground,darkSteel,xCenter+len/2-0.28,1.36,zS+0.02,0.14,1.95,1.26);
    box(ground,lanternBulb,xCenter+len/2-0.20,1.36,zS+0.02,0.04,1.68,1.02);
  }
  addBusShelter(-12.2, 8.4);
  addBusShelter( 11.4, 5.4);

  // Subtle painted Nathan Road "BUS STOP 巴士站" road bay strip (01_east_2026.jpg)
  box(ground,mat(0xd6d4ca,.88,.02),0,0.015,29.95,38.0,0.01,0.16);
  box(ground,mat(0xd6d4ca,.88,.02),0,0.015,32.75,38.0,0.01,0.16);

  // =========================================================================
  // 6. PALMS, SE TERRACOTTA PLANTERS & KOWLOON PARK BANYAN CANOPY (scenery)
  // =========================================================================
  // Low red-brick retaining planters & turquoise south park stairs beside south annex (01_east_2026.jpg)
  box(ground,brickMat,-22.2,0.95,15.2,9.2,1.90,5.2);
  box(ground,lawnMat, -22.2,1.94,15.2,8.6,0.16,4.6);

  // Tall sculpted tropical palm helper (for the iconic SE fan palms in 01_east_2026.jpg & 04_jun2026_03.jpg)
  const palmTrunk=mat(0x6e5d4c,.92,.01);
  const palmFrond=mat(0x3a6332,.86,.01);
  function addPalm(x,yBase,z,h){
    tube(ground,palmTrunk,x,yBase+h*0.48,z,0.22,h*0.96,0.14,10);
    const topY=yBase+h*0.95;
    for(let k=0;k<9;k++){
      const a=k*(pi*2/9)+rng()*0.25;
      const r1=1.35+rng()*0.45, r2=2.45+rng()*0.65;
      const mid=[x+Math.cos(a)*r1,topY+0.55,z+Math.sin(a)*r1];
      const tip=[x+Math.cos(a)*r2,topY-0.55,z+Math.sin(a)*r2];
      beam(ground,palmFrond,[x,topY,z],mid,0.42,0.12);
      beam(ground,palmFrond,mid,tip,0.34,0.10);
    }
    oval(ground,palmFrond,x,topY+0.25,z,0.85,0.55,0.85);
  }
  // Iconic tall SE fan palms flanking the south annex blocks (01_east_2026.jpg, 04_jun2026_03.jpg)
  addPalm(-20.4,1.95,13.6,12.8);
  addPalm(-23.2,1.95,14.8,10.6);
  addPalm(-18.6,1.90,17.2, 7.8);

  // Lush mature NE corner glossy tree inside front lawn (08_east_1.jpg, 09_east_2.jpg, 21_2006_sign.jpg)
  tree(ground, 14.4,1.90,19.4,11.6);
  // Dense Kowloon Park mature Chinese banyan & camphor canopy grounded solidly on West (-Z) & SW granite park terraces (y=5.60 m!)
  for(const [tx,ty,tz,th] of [
    [-19.5,5.60,-19.8,14.2],[-12.0,5.60,-21.4,15.5],[-4.2,5.60,-21.8,16.2],
    [  4.5,5.60,-21.6,15.8],[ 12.8,5.60,-21.2,14.8],[21.2,5.60,-19.8,14.0],
    [-24.0,5.60,-12.5,13.5],[-24.0,5.60, -6.4,12.2]
  ]){
    tree(ground,tx,ty,tz,th);
  }

  return {
    setNight(isNight){
      for(const m of entJaliMats) m.emissiveIntensity=isNight?1.68:0.12;
      infoScreenMat.emissiveIntensity=isNight?1.15:0.55;
      parkStepGlow.emissiveIntensity=isNight?2.20:0.0;
    }
  };
};
