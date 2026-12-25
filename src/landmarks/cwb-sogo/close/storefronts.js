// Podium cladding (warm buff-grey micro-mosaic vs pure-white vertical aluminum panels), tall 3.5-storey NE
// podium with vertical portrait LED & lightbox, double-height SE glazed flagship atrium + thick sloped canopy,
// open walkable Old Wing, New Wing & Hennessy SOGO entrances, enclosed teal-glass west-facing MTR D1 lift
// pavilion, authentic HK MTR double-arc emblem, deep MTR D2 stairwell, direct wall-mounted 3D MITSUBISHI
// ELECTRIC, varied luxury 3D shop interiors with clean indoor stone floors & weathered West flank (Round 2).
window.cwbSogoStorefronts=(S)=>{
  const {kit,Y,LOT_POLY,SE_CORNER_POLY,NE_CORNER_POLY,LED_W,LED_H,LED_X,LED_Y,LED_Z,m,box,canvasMat,std,regGlow}=S;
  const {T,hk,pi,emit,slab,edge,tube,beam,oval,body,base}=kit;

  const addSign=(group,material,w,h,x,y,z,rotY=0,d=0.06)=>{
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),material);
    mesh.position.set(x,y,z);
    mesh.rotation.y=rotY;
    group.add(mesh);
    return mesh;
  };
  const addPlane=(group,material,w,h,x,y,z,rotY=0)=>{
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),material);
    mesh.position.set(x,y,z);
    mesh.rotation.y=rotY;
    group.add(mesh);
    return mesh;
  };

  // =========================================================================
  // 1. PODIUM CORE (DEEP RECESSED INTERIOR FOR ALL 4 SIDES + CLEAN INDOOR STONE FLOORS!)
  // =========================================================================
  // Deep recessed ground core (inset 5..6 m on entrances so lobbies & double-height atrium have REAL depth!)
  const POD_CORE_POLY=[
    [-41.80,11.60],[41.50,11.60],[44.00,8.20],[37.50,-14.60],[-42.10,-14.60],[-42.10,-2.28],[-41.80,-2.34]
  ];
  slab(base,m.innerDark,POD_CORE_POLY,0.0,6.20);
  // Polished pale interior stone floor spanning the entire building footprint at y = 0.14 (matches sidewalk height,
  // while sidewalk has LOT_POLY punched out -> ZERO outdoor red bricks ever bleed indoors! Finding #15!)
  slab(base,m.indoorStone,LOT_POLY,0.0,0.145);

  // Overhanging podium soffit ceilings sealing tops of shopfronts (y = 4.50 m main; y = 6.20 m SE double-height!)
  const POD_MAIN_SOFFIT=[
    [-41.80,17.58],[39.69,17.92],[39.69,12.0],[46.65,-0.50],[41.50,-17.97],[-42.10,-18.24],[-42.10,-2.28],[-41.80,-2.34]
  ];
  slab(base,m.alumDark,POD_MAIN_SOFFIT,4.50,0.16);
  // Upper podium volume (y = 4.66..10.80 m) in warm buff-grey micro-mosaic (`m.mosaicBuff`, Finding #13!)
  slab(body,m.mosaicBuff,POD_MAIN_SOFFIT,4.66,Y.podNorth-4.66);

  // Hennessy Rd pure-white vertical-seam aluminum fascia (y = 4.62..10.60 m, NO horizontal dark grid lines! Finding #19!)
  box(body,m.whitePanel,76.3,5.98,0.85,1.55,7.61,17.52);
  box(body,m.alumDark,76.4,0.08,0.90,1.55,4.62,17.55);
  // Narrow 1-bay West low MEP annex upper facade on Hennessy Rd (x = -41.8..-36.5, 15.jpg)
  box(body,m.whitePanel,5.35,5.98,19.9,-39.12,7.61,7.62);
  box(body,m.mosaicBuff,5.60,6.14,15.96,-39.30,7.73,-10.26);

  // West Flank (-X, 267°): Realistic weathered architectural concrete seams, plinth, metal service door & conduit pipes! (Finding #15!)
  box(base,m.westConcrete,0.24,10.60,19.9,-41.82,5.30,7.62);
  box(base,m.stoneDarkFloor,0.28,0.85,19.9,-41.85,0.43,7.62);
  box(base,m.westConcrete,0.24,10.80,15.96,-42.12,5.40,-10.26);
  box(base,m.stoneDarkFloor,0.28,0.85,15.96,-42.15,0.43,-10.26);
  // Recessed metal service door, intake louver & vertical galvanized rainwater/conduit pipes on West flank
  box(base,m.bronzeDark,0.16,2.35,1.35,-41.94,1.32,12.2);
  box(base,m.steelMat,0.06,0.22,0.05,-42.02,1.18,11.7);
  box(base,m.louverDark,0.18,1.85,4.6,-41.94,3.10,4.8);
  box(base,m.louverDark,0.18,1.80,3.8,-41.94,7.40,9.5);
  box(base,m.louverDark,0.18,1.85,4.4,-42.24,3.00,-10.2);
  for(const pz of [1.2,1.55,15.6]) tube(base,m.steelMat,-41.98,5.4,pz,0.055,10.4,0.055,8);

  // Projecting SE Corner Warm Buff-Grey Micro-Mosaic Crown Drum (y = 6.20..13.40 m, above double-height glass hall! Findings #9 & #13!)
  slab(body,m.mosaicBuff,SE_CORNER_POLY,Y.canopyBot,Y.seCornerTop-Y.canopyBot);
  slab(body,m.alumWhite,SE_CORNER_POLY,Y.seCornerTop,0.16);
  slab(body,m.alumDark,SE_CORNER_POLY,Y.seCornerTop+0.16,0.08);

  // TALL 3.5-STOREY NE CORNER WARM BUFF-GREY MICRO-MOSAIC PODIUM (y = 6.20..15.20 m, Finding #3 / 12.jpg & 09.jpg!)
  // Confines black granite strictly to the 1.5-storey corner boutique base (y = 0..6.20 m) — ZERO fabricated 2/F corner windows!
  slab(body,m.mosaicBuff,NE_CORNER_POLY,6.20,Y.nePodiumTop-6.20);
  slab(body,m.alumWhite,NE_CORNER_POLY,Y.nePodiumTop,0.18);
  slab(body,m.alumDark,NE_CORNER_POLY,Y.nePodiumTop+0.18,0.08);

  // Hennessy Rd light-grey 6x4 ventilation louver grille (x = -22.8..-12.2, y = 5.1..9.9, verified in 17.jpg & 18.jpg!)
  box(body,m.alumWhite,10.9,4.95,0.18,-17.5,7.50,17.92);
  box(body,m.louverLight,10.5,4.60,0.20,-17.5,7.50,17.97);

  // Findings #20 & #28: Direct Wall-Mounted 3D Red Mitsubishi Diamonds (3 congruent 60° rhombi at 0°, 120°, 240°!)
  // + Compact Bold Black 2-Line 'MITSUBISHI / ELECTRIC' directly on white wall (02.jpg, 03.jpg & 07.jpg!)
  const mitsuX=35.4, mitsuY=8.20, mitsuZ=17.97;
  // Exact 60°/120° rhombus of side L = 0.50 m extending along +Y from center origin (0, 0.012)
  const diaL=0.50, diaH=diaL*Math.sqrt(3), diaW=diaL*0.5, diaGap=0.012;
  const diaShape=new T.Shape();
  diaShape.moveTo(0,diaGap);
  diaShape.lineTo(diaW,diaGap+diaH*0.5);
  diaShape.lineTo(0,diaGap+diaH);
  diaShape.lineTo(-diaW,diaGap+diaH*0.5);
  diaShape.closePath();
  const mitsuGeo=new T.ExtrudeGeometry(diaShape,{depth:0.08,bevelEnabled:true,bevelThickness:0.010,bevelSize:0.008,bevelSegments:1});
  const mitsuGrp=new T.Group();
  mitsuGrp.position.set(mitsuX-2.05,mitsuY-0.16,mitsuZ);
  for(const rz of [0,2*pi/3,4*pi/3]){
    const dm=new T.Mesh(mitsuGeo,m.mitsuRed);
    dm.rotation.z=rz;mitsuGrp.add(dm);
  }
  body.add(mitsuGrp);
  // Crisp compact bold black 2-line letters on transparent alphaTest canvas mounted flush directly on white wall!
  const mitsuTextMat=canvasMat(384,128,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.fillStyle="#14161a";c.textAlign="left";c.textBaseline="middle";
    c.font="900 48px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("MITSUBISHI",8,40);
    c.font="800 44px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("ELECTRIC",8,90);
  },{rough:.34,transparent:true,alphaTest:0.15});
  addPlane(body,mitsuTextMat,3.45,1.15,mitsuX+0.42,mitsuY-0.02,mitsuZ+0.06,0);

  // Finding #26: East Point Rd upper micro-mosaic wall — 2 subtle slim recessed warm buff-grey vertical reveals (NOT 4 heavy black slits! 09.jpg!)
  const eEP1=edge([51.38,15.51],[46.65,-0.50]);
  const eEP2=edge([46.65,-0.50],[41.50,-17.97]);
  for(const u of [4.2,5.3]){
    const [sx,sy,sz]=eEP1.pt(u,10.2,0.01);
    box(body,m.slotBuff,0.28,3.6,0.10,sx,sy,sz,eEP1.r);
  }

  // =========================================================================
  // 2. GIANT 72.40 x 19.20 m CVISION OUTDOOR LED + VERTICAL PORTRAIT EAST POINT LED & NE LOCKHART LIGHTBOX
  //    STRICT ZERO-TEXT POLICY: Pure luminous visual abstract kinetic art — ZERO unverified text!
  // =========================================================================
  box(body,m.bronzeDark,LED_W+0.96,LED_H+0.96,0.92,LED_X,LED_Y,LED_Z-0.24);
  box(body,m.alumDark,LED_W+0.42,0.22,0.26,LED_X,LED_Y+LED_H*0.5+0.14,LED_Z+0.26);
  box(body,m.alumDark,LED_W+0.42,0.22,0.26,LED_X,LED_Y-LED_H*0.5-0.14,LED_Z+0.26);
  const cvisionMat=canvasMat(1024,276,(c,w,h)=>{
    const bg=c.createLinearGradient(0,0,w,h);
    bg.addColorStop(0.0,"#071836");bg.addColorStop(0.32,"#0e3474");bg.addColorStop(0.64,"#361c6b");bg.addColorStop(1.0,"#0a2248");
    c.fillStyle=bg;c.fillRect(0,0,w,h);
    for(const [gx,gy,gr,col] of [[w*.18,h*.42,220,"rgba(0,210,255,0.42)"],[w*.50,h*.50,260,"rgba(255,96,158,0.36)"],[w*.80,h*.46,230,"rgba(255,200,72,0.38)"],[w*.35,h*.65,180,"rgba(72,140,255,0.35)"]]){
      const rg=c.createRadialGradient(gx,gy,8,gx,gy,gr);rg.addColorStop(0,col);rg.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=rg;c.fillRect(0,0,w,h);
    }
    for(const [col,lw,yf,amp,fr,ph] of [["rgba(32,232,255,0.85)",30,0.30,24,0.010,0.4],["rgba(255,84,148,0.82)",24,0.52,30,0.008,1.8],["rgba(255,212,86,0.86)",18,0.70,22,0.012,3.1],["rgba(128,186,255,0.58)",40,0.40,18,0.0065,4.5],["rgba(255,255,255,0.42)",6,0.46,28,0.0095,2.2]]){
      c.strokeStyle=col;c.lineWidth=lw;c.lineCap="round";c.beginPath();
      for(let x=0;x<=w;x+=10){const y=h*yf+Math.sin(x*fr+ph)*amp+Math.cos(x*fr*.55-ph)*amp*.55;if(x===0)c.moveTo(x,y);else c.lineTo(x,y);}
      c.stroke();
    }
    const r=hk.rng(555);
    for(let i=0;i<22;i++){
      const dx=40+r()*(w-80),dy=28+r()*(h-56),sz=18+r()*42;
      c.fillStyle=["rgba(255,255,255,0.14)","rgba(110,235,255,0.16)","rgba(255,214,102,0.16)","rgba(255,112,172,0.14)"][i%4];
      c.beginPath();c.moveTo(dx,dy-sz);c.lineTo(dx+sz*.72,dy);c.lineTo(dx,dy+sz);c.lineTo(dx-sz*.72,dy);c.closePath();c.fill();
      c.strokeStyle="rgba(255,255,255,0.22)";c.lineWidth=1.5;c.stroke();
    }
    c.strokeStyle="rgba(255,224,116,0.82)";c.lineWidth=5;c.beginPath();c.arc(w*.5,h*.5,86,0,Math.PI*2);c.stroke();
    c.strokeStyle="rgba(80,234,255,0.72)";c.lineWidth=3;c.beginPath();c.arc(w*.5,h*.5,104,0,Math.PI*2);c.stroke();
    for(let i=0;i<36;i++){c.fillStyle=`rgba(255,250,235,${(.18+r()*.48).toFixed(2)})`;c.beginPath();c.arc(r()*w,r()*h,2.5+r()*9,0,Math.PI*2);c.fill();}
    c.fillStyle="rgba(0,0,0,0.16)";for(let y=0;y<h;y+=4)c.fillRect(0,y,w,1);
  },{rough:.24,metal:.06,dayGlow:.54,nightGlow:1.65});
  addSign(body,cvisionMat,LED_W,LED_H,LED_X,LED_Y,LED_Z+0.30,0,0.10);

  // Finding #3: East Point Rd Secondary LED Screen — AUTHENTIC VERTICAL PORTRAIT FORMAT (5.6 x 7.4 m, 12.jpg & 09.jpg! ZERO text!)
  const epLedMat=canvasMat(256,352,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,"#12b886");g.addColorStop(0.5,"#15aabf");g.addColorStop(1,"#1c7ed6");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    const rg=c.createRadialGradient(w*.45,h*.30,10,w*.45,h*.30,110);
    rg.addColorStop(0,"rgba(255,216,74,0.92)");rg.addColorStop(1,"rgba(255,216,74,0)");
    c.fillStyle=rg;c.fillRect(0,0,w,h);
    const rg2=c.createRadialGradient(w*.62,h*.70,10,w*.62,h*.70,100);
    rg2.addColorStop(0,"rgba(255,106,118,0.88)");rg2.addColorStop(1,"rgba(255,106,118,0)");
    c.fillStyle=rg2;c.fillRect(0,0,w,h);
    c.strokeStyle="rgba(255,255,255,0.78)";c.lineWidth=14;c.lineCap="round";
    c.beginPath();c.moveTo(24,h*.82);c.bezierCurveTo(w*.88,h*.55,w*.12,h*.36,w-24,h*.14);c.stroke();
    c.strokeStyle="rgba(255,236,153,0.72)";c.lineWidth=7;
    c.beginPath();c.moveTo(w-18,h*.72);c.bezierCurveTo(w*.22,h*.62,w*.78,h*.30,18,h*.22);c.stroke();
    c.fillStyle="rgba(0,0,0,0.14)";for(let y=0;y<h;y+=4)c.fillRect(0,y,w,1);
  },{rough:.28,dayGlow:.48,nightGlow:1.45});
  const [eplx,eply,eplz]=eEP2.pt(3.8,10.7,0.44);
  box(body,m.bronzeDark,5.8,7.6,0.52,eplx,eply,eplz,eEP2.r);
  const [epsx,epsy,epsz]=eEP2.pt(3.8,10.7,0.72);
  addSign(body,epLedMat,5.4,7.2,epsx,epsy,epsz,eEP2.r,0.08);

  // Finding #3: NE Lockhart Rd Vertical Portrait Lightbox (5.6 x 7.4 m on tall 3.5-storey buff-grey NE podium, 12.jpg! ZERO text!)
  const neLockArtMat=canvasMat(256,352,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,"#fdf6f0");g.addColorStop(0.5,"#f4d8d2");g.addColorStop(1,"#d9b4c4");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(const [cx,cy,rad,col] of [[w*.5,h*.34,82,"rgba(255,255,255,0.68)"],[w*.36,h*.62,68,"rgba(220,140,162,0.42)"],[w*.68,h*.72,64,"rgba(240,196,130,0.48)"]]){
      c.fillStyle=col;c.beginPath();c.arc(cx,cy,rad,0,Math.PI*2);c.fill();
    }
    c.strokeStyle="rgba(195,148,118,0.55)";c.lineWidth=6;
    c.beginPath();c.arc(w*.5,h*.50,62,0,Math.PI*2);c.stroke();
  },{rough:.32,dayGlow:.30,nightGlow:1.15});
  box(body,m.bronzeDark,6.0,7.7,0.22,36.2,10.75,-18.18,pi);
  addSign(body,neLockArtMat,5.6,7.3,36.2,10.75,-18.32,pi,0.08);

  // SE 45° Chamfer Tall Double-Height Vertical Backlit Poster Box (y = 0.25..6.05 m, 01.jpg, 07.jpg, 09.jpg, 16.jpg! ZERO text!)
  const eSE=edge([49.57,17.97],[51.38,15.51]);
  const cornerVertMat=canvasMat(160,448,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,"#ffecd2");g.addColorStop(0.45,"#fcb69f");g.addColorStop(0.78,"#7ea2e8");g.addColorStop(1,"#1e4ea8");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(const [cx,cy,rad,col] of [[w*.5,h*.24,58,"rgba(255,255,255,0.44)"],[w*.35,h*.52,50,"rgba(230,73,128,0.36)"],[w*.66,h*.72,56,"rgba(255,212,96,0.42)"]]){
      c.fillStyle=col;c.beginPath();c.arc(cx,cy,rad,0,Math.PI*2);c.fill();
    }
    c.strokeStyle="rgba(255,255,255,0.68)";c.lineWidth=4;
    c.beginPath();c.moveTo(22,h*.88);c.bezierCurveTo(w*.85,h*.62,w*.15,h*.36,w-22,h*.12);c.stroke();
  },{rough:.32,dayGlow:.42,nightGlow:1.25});
  const [cvx,cvy,cvz]=eSE.pt(0,3.15,0.12);
  box(base,m.bronzeDark,2.05,5.92,0.16,cvx,cvy,cvz,eSE.r);
  const [cvx2,cvy2,cvz2]=eSE.pt(0,3.15,0.20);
  addSign(base,cornerVertMat,1.86,5.72,cvx2,cvy2,cvz2,eSE.r,0.06);

  // Lockhart Rd 2/F 3 Distinct Backlit Abstract Art Lightboxes (west/center of NE podium — ZERO text!)
  const lockArtPalettes=[
    ["#1a3668","#3b5bdb","#e64980","#ffd43b"],
    ["#0b4f6c","#01baef","#20bf55","#fbfbff"],
    ["#4a1942","#893168","#e07a5f","#f2cc8f"],
  ];
  [-32,-16,17].forEach((lx,idx)=>{
    const pal=lockArtPalettes[idx];
    const pMat=canvasMat(256,144,(c,w,h)=>{
      const g=c.createLinearGradient(0,0,w,h);
      g.addColorStop(0,pal[0]);g.addColorStop(0.55,pal[1]);g.addColorStop(1,pal[2]);
      c.fillStyle=g;c.fillRect(0,0,w,h);
      c.fillStyle=pal[3];c.globalAlpha=0.78;c.beginPath();c.arc(w*(.28+.16*idx),h*.50,42,0,Math.PI*2);c.fill();
      c.globalAlpha=0.45;c.fillStyle="#ffffff";c.beginPath();c.arc(w*(.72-.10*idx),h*.42,56,0,Math.PI*2);c.fill();
      c.globalAlpha=1;c.strokeStyle="rgba(255,255,255,0.65)";c.lineWidth=6;
      c.beginPath();c.moveTo(0,h*.78);c.bezierCurveTo(w*.35,h*.22,w*.65,h*.85,w,h*.30);c.stroke();
    },{rough:.34,dayGlow:.28,nightGlow:1.08});
    box(base,m.bronzeDark,10.4,4.55,0.18,lx,7.90,-18.30,pi);
    addSign(base,pMat,10.0,4.20,lx,7.90,-18.42,pi,0.08);
  });

  // =========================================================================
  // 3. BLENDER BESPOKE #2, #3 & #4: DEEP NAVY BACKLIT 'SOGO' LETTERS, SHARP-HOURGLASS EMBLEM & THICK SLOPED SE CANOPY
  //    Finding #5: Crisp luminous white circular disc behind sharp-hourglass sogoEmblem so thin white ring pops!
  //    Finding #9: Thick steeply sloped smooth SE canopy (y = 6.20..8.28 m) over true double-height glass hall!
  // =========================================================================
  const geoLetters=window.sogoLetters(T);
  const geoEmblem=window.sogoEmblem(T);
  const discGeo=new T.CircleGeometry(1.13,40);

  function mountSogoSign(p0,p1,u,y,t,scaleL,isEmblem=false){
    const e=edge(p0,p1);
    const [px,py,pz]=e.pt(u,y,t);
    const [hx,hy,hz]=e.pt(u,y,t+0.025);
    if(isEmblem){
      // Crisp luminous white backing disc inside outer blue ring -> thin white inner ring & side crescents pop! (01, 09, 16)
      const [dx,dy,dz]=e.pt(u,y,t+0.055);
      const disc=new T.Mesh(discGeo,m.whiteRingBack);
      disc.position.set(dx,dy,dz);disc.rotation.y=e.r;disc.scale.setScalar(scaleL);base.add(disc);
      emit(base,m.sogoBlue,geoEmblem,px,py,pz,scaleL,scaleL,scaleL,e.r);
      const p=new T.Mesh(new T.PlaneGeometry(3.6*scaleL,3.6*scaleL),m.haloGlow);
      p.position.set(hx,hy,hz);p.rotation.y=e.r;base.add(p);
    }else{
      emit(base,m.sogoBlue,geoLetters,px,py,pz,scaleL,scaleL,scaleL,e.r);
      const p=new T.Mesh(new T.PlaneGeometry(11.0*scaleL,3.8*scaleL),m.haloGlow);
      p.position.set(hx,hy,hz);p.rotation.y=e.r;base.add(p);
    }
  }
  mountSogoSign([39.69,17.92],[49.57,17.97],-0.1,10.70,0.02,0.82,false);   // SE Corner Hennessy (warm buff-grey drum)
  mountSogoSign([49.57,17.97],[51.38,15.51], 0.0,10.70,0.02,0.94,true);    // SE 45° Chamfer Emblem
  mountSogoSign([51.38,15.51],[46.65,-0.50],-3.1,10.70,0.02,0.82,false);   // SE Corner East Point Rd
  mountSogoSign([-41.80,17.58],[39.69,17.92], 1.2,7.60,0.22,0.78,false);   // Central Hennessy SOGO
  mountSogoSign([-41.80,17.58],[39.69,17.92],-4.6,7.60,0.22,0.92,true);    // Central Hennessy Emblem
  mountSogoSign([41.50,-17.97],[-42.10,-18.24],-1.2,7.90,0.22,0.68,false); // North Lockhart 2/F SOGO

  // Blender #4: Thick Steeply Sloped Smooth Metal SE Corner Canopy (y = 6.20..8.28 m over double-height atrium!)
  const geoCanopy=window.sogoCornerCanopy(T);
  const canopyMesh=new T.Mesh(geoCanopy,m.canopyMetal);
  canopyMesh.position.set(49.57,Y.canopyBot,17.97);
  base.add(canopyMesh);

  // Dark brushed metallic soffit trim, warm recessed downlights & continuous perimeter LED lip (01.jpg, 07.jpg, 16.jpg)
  const eH_SE=edge([39.69,17.92],[49.57,17.97]);
  const [shx,shy,shz]=eH_SE.pt(0,Y.canopyBot-0.015,1.42);
  box(base,m.bronzeDark,10.1,0.04,2.70,shx,shy,shz,eH_SE.r);
  for(let u=-4.2;u<=4.2;u+=1.68){
    const [dx,dy,dz]=eH_SE.pt(u,Y.canopyBot-0.035,1.35);
    tube(base,m.lobbyGlow,dx,dy,dz,0.16,0.04,0.16,10);
  }
  const [lhx,lhy,lhz]=eH_SE.pt(0,Y.canopyBot-0.025,2.58);
  box(base,m.ledStrip,10.0,0.07,0.12,lhx,lhy,lhz,eH_SE.r);
  const [lcx,lcy,lcz]=eSE.pt(0,Y.canopyBot-0.025,2.55);
  box(base,m.ledStrip,3.2,0.07,0.12,lcx,lcy,lcz,eSE.r);
  const [sex,sey,sez]=eEP1.pt(-0.5,Y.canopyBot-0.015,1.42);
  box(base,m.bronzeDark,16.0,0.04,2.70,sex,sey,sez,eEP1.r);
  for(let u=-6.6;u<=5.4;u+=2.0){
    const [dx,dy,dz]=eEP1.pt(u,Y.canopyBot-0.035,1.35);
    tube(base,m.lobbyGlow,dx,dy,dz,0.16,0.04,0.16,10);
  }
  const [lex,ley,lez]=eEP1.pt(-0.5,Y.canopyBot-0.025,2.58);
  box(base,m.ledStrip,15.8,0.07,0.12,lex,ley,lez,eEP1.r);

  // =========================================================================
  // 4. VARIED ARCHITECTURAL LUXURY 3D STOREFRONT INTERIORS (FINDINGS #14 & #15!)
  //    Zero cartoon pastel stripes, zero cone-sphere mannequins, zero bare stick counters!
  //    Clean polished pale interior stone floor (y=0.15) + brushed aluminum threshold strip!
  // =========================================================================
  const shopMats={
    cream:std(0xebe5da,.48,.04),
    walnut:std(0x4b3424,.46,.05),
    charcoal:std(0x26282e,.48,.08),
    brass:std(0xc2a266,.26,.72),
    shutter:std(0x6e7378,.54,.36),
    fabric:[0x252e3d,0x7d3632,0xc5b8a4,0x3a493e,0x1f2126,0x9e8b74].map(c=>std(c,.84,.02)),
  };
  S.shade(shopMats.shutter,"shutter",`float k=fract(hkPos.y/.085);outgoingLight*=mix(.55+.6*smoothstep(0.,.5,k)*(1.-smoothstep(.6,1.,k)),.85,smoothstep(.02,.08,fwidth(hkPos.y)));`);

  const shopWall=(seed,paint,dayG=.55,nightG=1.42)=>canvasMat(512,320,(c,w,h)=>paint(c,w,h,hk.rng(seed)),{rough:.44,dayGlow:dayG,nightGlow:nightG});
  const fitGrad=(c,w,h,a,b)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,w,h);};
  const spotWash=(c,x,y,rad,col)=>{const rg=c.createRadialGradient(x,y,4,x,y,rad);rg.addColorStop(0,col);rg.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=rg;c.fillRect(x-rad,y-rad,rad*2,rad*2);};

  const SHOP_BACKS=[
    // 0: Luxury Department Store Cosmetics Hall (warm architectural cove ceiling, dark-bronze framed backlit skincare alcoves)
    shopWall(101,(c,w,h,r)=>{
      fitGrad(c,w,h,"#2c241e","#181412");
      // Warm cove ceiling glow & architectural bulkhead
      fitGrad(c,w,42,"#fff2d6","#d4b078");
      for(let u=0;u<3;u++){
        const x=18+u*162;
        c.fillStyle="#f7f1e6";c.fillRect(x,52,144,186);
        c.strokeStyle="#b89864";c.lineWidth=4;c.strokeRect(x+2,54,140,182);
        spotWash(c,x+72,62,82,"rgba(255,244,214,0.85)");
        for(let row=0;row<3;row++){
          const ry=86+row*48;
          c.fillStyle="#c9b290";c.fillRect(x+10,ry+24,124,4);
          for(let b=0;b<7;b++){
            const bx=x+16+b*16,bh=12+r()*12;
            c.fillStyle=["#e2d8c8","#23252a","#c8a464","#8a3a3a","#f0ece4"][(b+row)%5];
            c.fillRect(bx,ry+24-bh,9,bh);
          }
        }
      }
      fitGrad(c,w,h,"rgba(20,16,14,0)","rgba(20,16,14,0.45)");
      c.fillStyle="#241e1a";c.fillRect(0,248,w,72);
    },.65,1.55),
    // 1: Haute Leather Goods & Luxury Boutique (deep walnut panelling, champagne-lit display arches, warm gallery shadows)
    shopWall(102,(c,w,h,r)=>{
      fitGrad(c,w,h,"#382a20","#1c1510");
      for(let u=0;u<4;u++){
        const x=20+u*120;
        c.fillStyle="#ede5d8";c.fillRect(x,44,102,192);
        spotWash(c,x+51,58,72,"rgba(255,234,184,0.90)");
        c.strokeStyle="#c5a468";c.lineWidth=3;c.strokeRect(x,44,102,192);
        for(let row=0;row<3;row++){
          const sy=102+row*48;
          c.fillStyle="#6c523c";c.fillRect(x+8,sy,86,5);
          // Structured handbag silhouettes
          for(let b=0;b<2;b++){
            const bx=x+18+b*42,col=["#2a221e","#6e3226","#b08a62","#3c4248"][(u+row+b)%4];
            c.fillStyle=col;c.fillRect(bx,sy-24,26,22);
            c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.arc(bx+13,sy-24,8,Math.PI,0);c.stroke();
          }
        }
      }
      c.fillStyle="#2c221b";c.fillRect(0,246,w,74);
    },.60,1.48),
    // 2: Fine Watch & Horology Salon (dark slate marble & warm brushed brass backlit display niches)
    shopWall(103,(c,w,h,r)=>{
      fitGrad(c,w,h,"#25272d","#14161a");
      for(let i=0;i<4;i++){
        const x=22+i*120;
        c.fillStyle="#35312c";c.fillRect(x,48,100,180);
        c.strokeStyle="#d6b472";c.lineWidth=4;c.strokeRect(x+3,51,94,174);
        spotWash(c,x+50,124,64,"rgba(255,232,175,0.68)");
        c.fillStyle="#f4ead6";c.fillRect(x+28,154,44,44);
        c.strokeStyle="#c9a562";c.lineWidth=3;c.beginPath();c.arc(x+50,124,18,0,Math.PI*2);c.stroke();
      }
      c.fillStyle="#181a1f";c.fillRect(0,240,w,80);
    },.55,1.42),
    // 3: Tailored Fashion Gallery (warm travertine walls, recessed dark bronze wardrobes & soft gallery uplighting)
    shopWall(104,(c,w,h,r)=>{
      fitGrad(c,w,h,"#dfd6c8","#a89c8c");
      for(let i=0;i<5;i++) spotWash(c,52+i*102,16,96,"rgba(255,244,218,0.85)");
      for(let u=0;u<3;u++){
        const x=24+u*160;
        c.fillStyle="#2e2925";c.fillRect(x,52,138,188);
        c.fillStyle="#463e38";c.fillRect(x+6,58,126,176);
        c.fillStyle="#c9a86c";c.fillRect(x+12,86,114,4);
        // Subtle draped coats on brass rail
        for(let q=x+16;q<x+118;q+=12){
          c.fillStyle=["#262c36","#5c4d42","#9a8e7c","#3a3532","#7a6c5e"][(q+u)%5];
          c.fillRect(q,94,9,108);
        }
      }
      c.fillStyle="#4a4038";c.fillRect(0,248,w,72);
    },.54,1.38),
    // 4: Warm Illuminated Jewelry & Fragrance Atelier (champagne travertine arches, warm glass vitrines)
    shopWall(105,(c,w,h,r)=>{
      fitGrad(c,w,h,"#f3ebe0","#c8bba8");
      for(let u=0;u<4;u++){
        const x=20+u*120;
        c.fillStyle="#fffbf2";c.beginPath();c.roundRect(x,40,98,196,[49,49,4,4]);c.fill();
        c.strokeStyle="#c2a266";c.lineWidth=3;c.stroke();
        spotWash(c,x+49,88,58,"rgba(255,240,204,0.80)");
        c.fillStyle="#d8ccbc";c.fillRect(x+18,166,62,64);
        c.fillStyle="#b89254";c.fillRect(x+38,144,22,22);
      }
      c.fillStyle="#9a8d7d";c.fillRect(0,246,w,74);
    },.62,1.50),
  ];

  function addShopBay(p0,p1,uCenter,w,h,d,style,seed,{frameMat=m.bronzeDark,plinthMat=m.graniteWarm,hasGlass=true}={}){
    const e=edge(p0,p1);
    const [px,py,pz]=e.pt(uCenter,0.145,0.0);
    const g=new T.Group();
    g.position.set(px,py,pz);
    g.rotation.y=e.r;
    base.add(g);

    const effH=h-0.145;
    if(style==="shutter"){
      box(g,shopMats.shutter,w-0.12,effH-0.25,0.10,0,effH*0.5-0.05,-0.16);
      box(g,frameMat,w,0.34,0.22,0,effH-0.17,-0.08);
      for(const s of [-1,1]) box(g,frameMat,0.16,effH,0.22,s*(w*0.5-0.08),effH*0.5,-0.08);
      return g;
    }

    // Recessed warm-lit luxury retail interior (clean polished stone floor, architectural cove ceiling, ZERO red bricks!)
    const backPlane=new T.Mesh(new T.PlaneGeometry(w-0.10,effH-0.12),SHOP_BACKS[style%SHOP_BACKS.length]);
    backPlane.position.set(0,effH*0.5,-d+0.05);
    g.add(backPlane);
    box(g,m.indoorStone,w,0.05,d+0.12,0,0.025,-d*0.5+0.02);
    // Recessed cove ceiling with continuous warm perimeter light strip & downlights
    box(g,shopMats.cream,w,0.12,d,0,effH-0.06,-d*0.5);
    box(g,m.ledStrip,w-0.35,0.04,0.14,0,effH-0.14,-d*0.78);
    const nL=Math.max(2,Math.round(w/1.45));
    for(let i=0;i<nL;i++) tube(g,m.lobbyGlow,(-0.5+(i+0.5)/nL)*(w-0.6),effH-0.13,-d*0.36,0.09,0.03,0.09,8);
    for(const s of [-1,1]) box(g,style===2?shopMats.charcoal:shopMats.walnut,0.12,effH,d,s*(w*0.5-0.06),effH*0.5,-d*0.5);

    // Rich architectural 3D interior fixtures (NO bare cylinder sticks, NO cone-sphere mannequins!)
    const k=style%5;
    if(k===0){
      // Multi-tier illuminated cosmetics counter with brass rim & lit glass display riser
      box(g,shopMats.charcoal,w*0.66,0.88,0.62,0,0.46,-d*0.52);
      box(g,shopMats.brass,w*0.68,0.05,0.66,0,0.92,-d*0.52);
      box(g,shopMats.cream,w*0.42,0.22,0.34,0,1.06,-d*0.54);
      box(g,m.shopGlass,w*0.44,0.36,0.36,0,1.28,-d*0.54);
      for(const s of [-1,1]) box(g,m.ledStrip,0.14,2.6,0.08,s*w*0.40,1.72,-d*0.80);
    }else if(k===1){
      // Tiered walnut & champagne-brass handbag/leather showcase island + backlit side niches
      box(g,shopMats.walnut,w*0.58,0.78,0.64,0,0.42,-d*0.50);
      box(g,shopMats.brass,w*0.60,0.05,0.68,0,0.83,-d*0.50);
      box(g,shopMats.cream,w*0.24,0.38,0.38,-w*0.16,1.04,-d*0.50);
      box(g,shopMats.fabric[seed%6],0.34,0.28,0.16,-w*0.16,1.38,-d*0.50);
      box(g,shopMats.cream,w*0.22,0.24,0.36,w*0.16,0.97,-d*0.50);
      box(g,shopMats.fabric[(seed+2)%6],0.30,0.24,0.15,w*0.16,1.22,-d*0.50);
    }else if(k===2){
      // Dark horology/jewelry salon: 3 museum glass vitrine pedestals with glowing tops
      for(const s of [-1,0,1]){
        box(g,shopMats.charcoal,0.68,0.96,0.52,s*w*0.28,0.50,-d*0.50);
        box(g,shopMats.brass,0.70,0.04,0.54,s*w*0.28,1.00,-d*0.50);
        box(g,shopMats.cream,0.38,0.12,0.32,s*w*0.28,1.08,-d*0.50);
        box(g,m.shopGlass,0.64,0.48,0.48,s*w*0.28,1.26,-d*0.50);
        box(g,m.ledStrip,0.54,0.03,0.40,s*w*0.28,1.50,-d*0.50);
      }
    }else if(k===3){
      // Architectural tailored fashion boutique: framed brass garment rack + folded display table
      box(g,shopMats.walnut,w*0.36,0.72,0.58,-w*0.18,0.38,-d*0.52);
      for(let i=0;i<3;i++) box(g,shopMats.fabric[(seed+i)%6],w*0.09,0.10,0.34,-w*0.28+i*w*0.10,0.80,-d*0.52);
      // Sleek brushed-brass clothing frame on right with tailored garments
      box(g,shopMats.brass,0.04,1.65,0.04,w*0.08,0.85,-d*0.52);
      box(g,shopMats.brass,0.04,1.65,0.04,w*0.36,0.85,-d*0.52);
      box(g,shopMats.brass,w*0.28,0.04,0.04,w*0.22,1.66,-d*0.52);
      for(let i=0;i<4;i++) box(g,shopMats.fabric[(seed+i+1)%6],0.09,0.95,0.32,w*0.12+i*w*0.065,1.14,-d*0.52);
    }else{
      // Illuminated champagne jewelry & fragrance bar with framed backlit display backdrop
      box(g,shopMats.cream,w*0.64,0.92,0.56,0,0.48,-d*0.52);
      box(g,shopMats.brass,w*0.66,0.05,0.60,0,0.96,-d*0.52);
      box(g,m.shopGlass,w*0.60,0.34,0.50,0,1.16,-d*0.52);
      box(g,m.ledStrip,w*0.56,0.03,0.08,0,1.34,-d*0.52);
    }

    // Brushed aluminum threshold strip cleanly terminating outdoor sidewalk bricks + dark mullions & clear glass!
    box(g,m.steelMat,w,0.04,0.18,0,0.02,0.04);
    box(g,plinthMat,w,0.22,0.16,0,0.12,0.0);
    box(g,frameMat,w,0.15,0.18,0,effH-0.08,0.02);
    const nPanes=Math.max(2,Math.round(w/2.2));
    for(let i=0;i<=nPanes;i++) box(g,frameMat,0.075,effH,0.16,-w*0.5+i*(w/nPanes),effH*0.5,0.02);
    if(hasGlass) box(g,m.shopGlass,w-0.08,effH-0.30,0.04,0,effH*0.5+0.06,-0.01);
    return g;
  }

  // =========================================================================
  // 5. AUTHENTIC HONG KONG MTR DOUBLE-ARC EMBLEM HELPER (FINDING #6 — ZERO 'φ' GLYPH!)
  // =========================================================================
  const drawMtrRoundel=(c,cx,cy,rad)=>{
    c.fillStyle="#a6192e";c.beginPath();c.arc(cx,cy,rad,0,Math.PI*2);c.fill();
    c.strokeStyle="#ffffff";c.lineWidth=Math.max(2.6,rad*.125);c.lineCap="round";
    // Center vertical stem & horizontal crossbar
    c.beginPath();c.moveTo(cx,cy-rad*.56);c.lineTo(cx,cy+rad*.56);c.stroke();
    c.beginPath();c.moveTo(cx-rad*.28,cy);c.lineTo(cx+rad*.28,cy);c.stroke();
    // Symmetrical outward-flaring curved left & right railway arcs `)-(` (NEVER overlapping into an oval!)
    c.beginPath();c.arc(cx-rad*.66,cy,rad*.44,-0.98,0.98);c.stroke();
    c.beginPath();c.arc(cx+rad*.66,cy,rad*.44,Math.PI-0.98,Math.PI+0.98);c.stroke();
  };

  // =========================================================================
  // 6. HENNESSY ROAD (+Z) GROUND ENTRANCES, STEEP NEW WING CANOPY, MTR D2 & SHOPFRONTS
  // =========================================================================
  const uHen=x=>x-(-41.80+39.69)*0.5;

  // (A) Narrow West low-podium retail bay (x = -41.4..-34.2, 15.jpg)
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(-37.8),6.8,4.45,1.85,1,101);

  // (B) East Point Centre NEW WING Office Entrance (x = -33.2..-25.8, Findings #8 & #19 / 14.jpg & 18.jpg!)
  // Steep sloped silver-white metal entrance canopy (18.jpg — pitched wedge rising 4.55 -> 5.85 m!)
  {
    const cShape=new T.Shape();
    cShape.moveTo(0,0);cShape.lineTo(2.45,0);cShape.lineTo(2.45,0.22);cShape.lineTo(0,1.32);cShape.closePath();
    const cGeo=new T.ExtrudeGeometry(cShape,{depth:7.6,bevelEnabled:false});
    cGeo.translate(0,0,-3.8);cGeo.rotateY(-pi*0.5);
    const cMesh=new T.Mesh(cGeo,m.canopyMetal);
    cMesh.position.set(-29.5,4.55,17.65);
    base.add(cMesh);
  }
  // Specular brushed stainless reflective ceiling soffit with recessed linear LED slots (14.jpg!)
  box(base,m.steelMirror,7.4,0.08,2.30,-29.5,4.52,18.78);
  for(const lx of [-31.8,-27.2]) box(base,m.ledStrip,0.10,0.05,1.65,lx,4.47,18.75);
  // Fine horizontal white strip-mosaic alcove flank walls (m.stripMosaic, 14.jpg!) + dark granite base plinth
  // Extended cleanly outward (z = 16.94..18.66) so left 'SOGO CLUB' plaque sits flat on white mosaic clear of door frame (#26)!
  for(const px of [-33.05,-25.95]){
    box(base,m.stripMosaic,0.96,4.55,1.72,px,2.275,17.80);
    box(base,m.stoneDarkFloor,1.00,0.42,1.76,px,0.21,17.80);
  }
  // Glowing golden 'SOGO CLUB' backlit wall plaque mounted on LEFT white strip-mosaic wall cleanly IN FRONT OF door frame (z = 17.20..18.44, #26 / 14.jpg!)
  const sogoClubMat=canvasMat(256,128,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,"#d8ae4e");g.addColorStop(1,"#8a6320");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle="#fff0b8";c.lineWidth=6;c.strokeRect(5,5,w-10,h-10);
    c.fillStyle="#fffbe8";c.textAlign="center";c.textBaseline="middle";
    c.font="700 32px Georgia, serif";c.fillText("SOGO CLUB",w*.5,h*.36);
    c.fillStyle="rgba(255,244,200,0.45)";
    for(let i=0;i<3;i++) c.fillRect(26,74+i*14,w-52,4);
  },{rough:.28,dayGlow:.55,nightGlow:1.45});
  box(base,shopMats.brass,1.28,0.72,0.08,-32.53,3.25,17.82,pi*0.5);
  addPlane(base,sogoClubMat,1.22,0.66,-32.48,3.25,17.82,pi*0.5);

  // Deep warm-gold coffered-ceiling elevator corridor (z = 11.7..17.6, 5.9 m deep!) with dark granite threshold & red carpet (14.jpg!)
  box(base,m.stoneDarkFloor,6.2,0.05,1.4,-29.5,0.16,17.30);
  box(base,m.steelMat,6.2,0.04,0.16,-29.5,0.165,17.75);
  box(base,m.redCarpet,3.4,0.05,5.0,-29.5,0.165,14.3);
  box(base,m.steelMirror,6.1,0.12,1.6,-29.5,4.28,17.1);
  // Warm glowing coffered ceiling panels running deep down the elevator corridor (14.jpg!)
  box(base,m.woodWarm,6.1,0.14,5.4,-29.5,4.15,14.2);
  for(const cz of [16.0,14.5,13.0]) box(base,m.lobbyGlow,3.6,0.08,0.95,-29.5,4.06,cz);
  // Warm dark-marble & golden-lit recessed wall frames flanking the deep corridor (stopped cleanly behind door frame at z = 16.90!)
  for(const sx of [-32.45,-26.55]){
    box(base,m.graniteWarm,0.14,4.2,5.4,sx,2.15,14.2);
    for(const cz of [15.8,14.2,12.6]) box(base,m.lobbyGlow,0.05,2.2,0.95,sx+(sx<-29?0.09:-0.09),1.85,cz);
  }
  // Deep corridor back elevator lobby wall (z = 11.75 m)
  const nwCorridorBack=canvasMat(384,256,(c,w,h)=>{
    fitGrad(c,w,h,"#7c5b38","#2e2014");
    spotWash(c,w*.5,36,160,"rgba(255,230,165,0.85)");
    for(const lx of [58,202]){
      c.fillStyle="#3a2c20";c.fillRect(lx,54,116,202);
      c.fillStyle="#8a7456";c.fillRect(lx+8,62,48,194);c.fillRect(lx+60,62,48,194);
      c.fillStyle="#241c14";c.fillRect(lx+56,62,4,194);
    }
    c.fillStyle="#7e1b22";c.fillRect(0,228,w,28);
  },{rough:.42,dayGlow:.58,nightGlow:1.40});
  addPlane(base,nwCorridorBack,5.8,4.0,-29.5,2.10,11.78,0);

  // Real transparent frameless glass double doors + brushed stainless perimeter frame & push handles (14.jpg!)
  for(const dx of [-32.25,-26.75]) box(base,m.steelMat,0.12,4.25,0.16,dx,2.15,16.95);
  box(base,m.steelMat,5.7,0.12,0.16,-29.5,3.02,16.95);
  box(base,m.steelMat,5.7,0.12,0.16,-29.5,4.24,16.95);
  for(const dx of [-31.4,-27.6]){
    box(base,m.shopGlass,1.55,2.85,0.04,dx,1.58,16.95);
    tube(base,m.steelMat,dx+(dx<-29?0.62:-0.62),1.25,17.02,0.022,0.88,0.022,8);
  }
  // Glass transom text matching 14.jpg verbatim — crisp generous breathing room between 'WING）' and '555' (#26)!
  const newWingTransomMat=canvasMat(768,192,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.fillStyle="rgba(225,232,238,0.42)";c.fillRect(0,0,w,h);
    c.fillStyle="#14181e";c.textBaseline="middle";
    c.textAlign="center";
    c.font="700 48px system-ui, sans-serif";c.fillText("EAST POINT CENTRE",w*.48,h*.32);
    c.textAlign="left";
    c.font="700 30px 'Noto Sans CJK HK', sans-serif";c.fillText("東角中心（新翼 NEW WING）",w*.038,h*.72,w*.56);
    c.textAlign="right";
    c.font="600 22px 'Noto Sans CJK HK', sans-serif";c.fillText("軒尼詩道",w*.965,h*.62);
    c.font="600 20px system-ui, sans-serif";c.fillText("555 HENNESSY ROAD",w*.965,h*.84,w*.30);
  },{rough:.22,transparent:true});
  addPlane(base,newWingTransomMat,5.5,1.18,-29.5,3.62,16.97,0);

  // (C) Left-center Hennessy Rd SOGO luxury display windows (x = -25.2..-6.0)
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(-22.0),6.2,4.45,2.05,0,103);
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(-15.5),6.2,4.45,2.05,1,104);
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(-9.1),6.0,4.45,2.05,3,105);

  // (D) MTR Causeway Bay Station Exit D2 Recessed Portal + Deep Descending Stairwell (Findings #6, #11, #25 / 18.jpg!)
  // Uses verified '銅鑼灣站 / Causeway Bay Station' (authentic `)-(` roundel) + SEPARATE wall-mounted square 'D2' sign!
  const mtrWithLogoMat=canvasMat(384,96,(c,w,h)=>{
    c.fillStyle="#161c24";c.fillRect(0,0,w,h);
    drawMtrRoundel(c,46,h*.5,30);
    c.fillStyle="#ffffff";c.textAlign="left";c.textBaseline="middle";
    c.font="700 30px 'Noto Sans CJK HK', sans-serif";c.fillText("銅鑼灣站",92,h*.36);
    c.font="600 18px system-ui, sans-serif";c.fillText("Causeway Bay Station",92,h*.72);
  },{rough:.34,dayGlow:.26,nightGlow:.95});
  const mtrNoLogoMat=canvasMat(384,96,(c,w,h)=>{
    c.fillStyle="#161c24";c.fillRect(0,0,w,h);
    c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
    c.font="700 32px 'Noto Sans CJK HK', sans-serif";c.fillText("銅鑼灣站",w*.5,h*.36);
    c.font="600 19px system-ui, sans-serif";c.fillText("Causeway Bay Station",w*.5,h*.72);
  },{rough:.34,dayGlow:.26,nightGlow:.95});
  const d2SquareMat=canvasMat(128,128,(c,w,h)=>{
    c.fillStyle="#242930";c.fillRect(0,0,w,h);
    c.strokeStyle="#cfd4dc";c.lineWidth=6;c.strokeRect(5,5,w-10,h-10);
    c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
    c.font="800 66px system-ui, sans-serif";c.fillText("D2",w*.5,h*.53);
  },{rough:.34,dayGlow:.24,nightGlow:.85});

  // Deep descending MTR Exit D2 stairwell (z = 11.7..17.8, 10 concrete steps, stainless handrails, warm tube lights & turning wall!)
  box(base,m.steelMat,0.22,4.4,6.0,-5.45,2.25,14.8);
  box(base,m.steelMat,0.22,4.4,6.0,-0.55,2.25,14.8);
  box(base,m.soffitWarm,4.8,0.14,6.0,-3.0,3.62,14.8);
  for(const lz of [16.4,14.6,12.8]) box(base,m.ledStrip,3.6,0.06,0.18,-3.0,3.52,lz);
  // Warm tiled turning stairwell back wall (z = 11.80) so Exit D2 reads as a real lit underground subway descent!
  box(base,m.stripMosaic,4.8,4.6,0.22,-3.0,1.2,11.82);
  box(base,m.mtrRed,4.7,0.42,0.06,-3.0,1.65,11.95);
  box(base,m.stoneDarkFloor,4.8,0.16,1.4,-3.0,0.08,17.2);
  // Descending concrete staircase + brushed stainless handrails along left, center & right!
  for(let s=0;s<10;s++){
    box(base,m.graniteWarm,4.65,0.18,0.44,-3.0,0.02-s*0.16,16.4-s*0.44);
  }
  for(const hx of [-5.22,-3.00,-0.78]){
    beam(base,m.steelMat,[hx,1.02,16.5],[hx,-0.58,12.1],0.045);
    tube(base,m.steelMat,hx,0.52,16.45,0.025,1.0,0.025,6);
  }
  addSign(base,mtrWithLogoMat,4.9,0.88,-3.0,4.02,17.80,0,0.10);
  // Separate verified square 'D2' wall sign mounted on right pier beside Exit D2 (18.jpg!)
  addSign(base,d2SquareMat,0.58,0.58,-0.26,2.55,17.82,0,0.06);

  // (E) Central SOGO Hennessy Rd Open Flagship Entrance (x = +0.2..+7.6, Finding #9 / 11.jpg!)
  // Real frameless glass double doors, vertical stainless pull handles, metal threshold grille, red carpet,
  // 3D freestanding blue SOGO letters on brushed stainless transom bar (NO dark box!), and deep 6 m cosmetics hall!
  box(base,m.steelMat,6.6,0.04,0.42,3.9,0.155,17.55); // Brushed floor mat grille (11.jpg!)
  box(base,m.redCarpet,5.2,0.04,5.6,3.9,0.16,14.55);
  box(base,m.soffitWarm,7.0,0.12,6.0,3.9,4.38,14.7);
  for(const lz of [16.4,14.6,12.8]) box(base,m.ledStrip,5.4,0.05,0.16,3.9,4.28,lz);
  for(const sx of [0.55,7.25]) box(base,m.mosaicBuff,0.34,4.45,6.0,sx,2.22,14.7);
  addPlane(base,SHOP_BACKS[0],6.5,4.2,3.9,2.20,11.78,0);
  // Multi-tier interior cosmetics islands deep inside open atrium (z = 14.0)
  box(base,shopMats.charcoal,3.4,0.92,0.92,3.9,0.62,13.6);
  box(base,shopMats.brass,3.5,0.05,0.96,3.9,1.10,13.6);
  // Real frameless glass side panels & open double doors with stainless push-pull vertical handles (11.jpg!)
  box(base,m.steelMat,6.8,0.14,0.18,3.9,3.42,17.52); // Brushed stainless door transom bar
  for(const gx of [1.45,6.35]) box(base,m.shopGlass,1.55,3.25,0.04,gx,1.78,17.52);
  for(const gx of [2.55,5.25]){ // Open swinging glass door leaves angled inward into red carpet!
    box(base,m.shopGlass,0.04,3.15,1.05,gx,1.72,16.95);
    tube(base,m.steelMat,gx+(gx<3.9?0.06:-0.06),1.28,16.58,0.022,1.05,0.022,8);
  }
  // Freestanding 3D blue SOGO letters perched cleanly on stainless transom bar (matches 11.jpg!)
  emit(base,m.sogoBlue,geoLetters,3.9,3.88,17.56,0.38,0.38,0.38,0);

  // (F) East-center Hennessy Rd SOGO Flagship Luxury Display Windows (x = +8.0..+39.4)
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(11.1),6.0,4.45,2.05,4,106);
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(17.4),6.0,4.45,2.05,0,107);
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(23.7),6.0,4.45,2.05,1,108);
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(30.0),6.0,4.45,2.05,2,109);
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(36.3),6.0,4.45,2.05,3,110);
  for(const px of [-25.3,-18.7,-12.3,-5.8,0.1,7.8,14.2,20.5,26.8,33.1,39.5]){
    box(base,m.whitePanel,0.44,4.52,0.52,px,2.26,17.72);
  }

  // (G) SE CORNER DOUBLE-HEIGHT (6.20 m!) TRANSPARENT GLAZED FLAGSHIP ATRIUM (Findings #9 & #14 / 01.jpg, 07.jpg, 16.jpg!)
  // Deep open 2-storey retail hall — ZERO blocking back walls & ZERO stray white corner column!
  slab(base,m.indoorStone,SE_CORNER_POLY,0.0,0.15);
  slab(base,m.soffitWarm,SE_CORNER_POLY,Y.canopyBot-0.14,0.14);
  // Ground-floor red entrance carpets leading in from BOTH Hennessy SE and East Point SE doorways
  box(base,m.redCarpet,3.8,0.04,5.4,44.6,0.16,14.8);
  const [crx,cry,crz]=eEP1.pt(-3.2,0.16,-2.8);
  box(base,m.redCarpet,3.6,0.04,5.2,crx,cry,crz,eEP1.r);
  // Open 1/F Mezzanine Balcony Slab (y = 3.35 m) with clear glass balustrade, recessed warm light cove & upper counters (07.jpg!)
  box(base,shopMats.cream,8.6,0.22,3.4,43.8,3.42,13.6);
  box(base,m.ledStrip,8.4,0.06,0.14,43.8,3.28,15.25);
  box(base,m.shopGlass,8.4,1.05,0.04,43.8,4.05,15.28);
  box(base,m.steelMat,8.4,0.06,0.08,43.8,4.58,15.28);
  // Deep backlit 2-storey luxury cosmetics & handbag galleries visible through tall SE glazing
  addPlane(base,SHOP_BACKS[0],8.8,3.1,43.8,1.72,11.72,0);
  addPlane(base,SHOP_BACKS[4],8.8,2.7,43.8,4.82,11.95,0);
  addPlane(base,SHOP_BACKS[1],11.0,3.1,44.2,1.72,7.2,eEP1.r);
  addPlane(base,SHOP_BACKS[0],11.0,2.7,44.5,4.82,7.2,eEP1.r);
  // Ground-floor luxury cosmetics counters deep inside SE atrium (clear of doorways!)
  box(base,shopMats.charcoal,3.4,0.92,1.15,44.6,0.62,13.1);
  box(base,shopMats.brass,3.5,0.05,1.20,44.6,1.10,13.1);
  const [islX,islY,islZ]=eEP1.pt(-2.8,0.62,-3.8);
  box(base,shopMats.walnut,3.8,0.92,1.10,islX,islY,islZ,eEP1.r);
  box(base,shopMats.brass,3.9,0.05,1.15,islX,1.10,islZ,eEP1.r);
  // Double-height frameless glass curtain walls + glass fins + REAL open glass double doors + 3D blue SOGO header letters!
  for(const u of [-4.5,-2.2,2.2,4.5]){
    const [gx,gy,gz]=eH_SE.pt(u,Y.canopyBot*0.5,-0.12);
    box(base,m.shopGlass,0.04,Y.canopyBot-0.15,0.38,gx,gy,gz,eH_SE.r);
  }
  const [ghlX,ghlY,ghlZ]=eH_SE.pt(-3.3,Y.canopyBot*0.5,-0.02);
  const [ghrX,ghrY,ghrZ]=eH_SE.pt( 3.3,Y.canopyBot*0.5,-0.02);
  const [ghtX,ghtY,ghtZ]=eH_SE.pt( 0.0,4.82,-0.02);
  box(base,m.shopGlass,2.9,Y.canopyBot-0.2,0.04,ghlX,ghlY,ghlZ,eH_SE.r);
  box(base,m.shopGlass,2.9,Y.canopyBot-0.2,0.04,ghrX,ghrY,ghrZ,eH_SE.r);
  box(base,m.shopGlass,4.2,2.75,0.04,ghtX,ghtY,ghtZ,eH_SE.r);
  box(base,m.steelMat,4.4,0.12,0.16,44.6,3.42,17.92);
  for(const dx of [43.0,46.2]){
    box(base,m.shopGlass,0.04,3.15,1.0,dx,1.72,17.35);
    tube(base,m.steelMat,dx+(dx<44.6?0.06:-0.06),1.28,16.98,0.022,1.0,0.022,8);
  }
  emit(base,m.sogoBlue,geoLetters,44.6,3.86,17.98,0.38,0.38,0.38,0); // 3D blue SOGO on Hennessy SE door transom (07.jpg!)

  for(const u of [-7.2,-5.0,-1.2,1.2,3.4]){
    const [gx,gy,gz]=eEP1.pt(u,Y.canopyBot*0.5,-0.12);
    box(base,m.shopGlass,0.04,Y.canopyBot-0.15,0.38,gx,gy,gz,eEP1.r);
  }
  const [gelX,gelY,gelZ]=eEP1.pt(-6.0,Y.canopyBot*0.5,-0.02);
  const [gerX,gerY,gerZ]=eEP1.pt( 0.8,Y.canopyBot*0.5,-0.02);
  const [getX,getY,getZ]=eEP1.pt(-3.1,4.82,-0.02);
  box(base,m.shopGlass,3.4,Y.canopyBot-0.2,0.04,gelX,gelY,gelZ,eEP1.r);
  box(base,m.shopGlass,4.4,Y.canopyBot-0.2,0.04,gerX,gerY,gerZ,eEP1.r);
  box(base,m.shopGlass,4.2,2.75,0.04,getX,getY,getZ,eEP1.r);
  const [etbX,etbY,etbZ]=eEP1.pt(-3.1,3.42,-0.02);
  box(base,m.steelMat,4.4,0.12,0.16,etbX,etbY,etbZ,eEP1.r);
  const [eslX,eslY,eslZ]=eEP1.pt(-3.1,3.86,0.06);
  emit(base,m.sogoBlue,geoLetters,eslX,eslY,eslZ,0.38,0.38,0.38,eEP1.r); // 3D blue SOGO on East Point SE transom (16.jpg!)

  // =========================================================================
  // 7. EAST POINT ROAD (+X) GROUND ENTRANCES & NE 1.5-STOREY BLACK GRANITE BOUTIQUE (Findings #3, #7, #21)
  // =========================================================================
  // (A) Recessed boutique bay immediately north of SE entrance (below micro-mosaic wall & 2 subtle reveals)
  addShopBay([51.38,15.51],[46.65,-0.50],5.4,5.4,4.45,2.0,1,201,{frameMat:m.bronzeDark,plinthMat:m.graniteWarm});

  // (B) East Point Centre OLD WING Open Office Entrance (Finding #7 & #21 / 20.jpg!)
  // Fine-speckled warm brown granite portal + deep open brushed-stainless framed double glass doors,
  // dark-grey granite threshold, horizontal-ribbed stainless soffit, marble office lobby inside,
  // AND brushed stainless red-letter plaque + stone-wall red address mounted on the LEFT granite wall (20.jpg!)
  const [owTopX,owTopY,owTopZ]=eEP2.pt(-5.0,5.25,0.02);
  box(base,m.graniteWarm,8.2,2.80,0.40,owTopX,owTopY,owTopZ,eEP2.r);
  // Wide LEFT granite wall (holds the 'EAST POINT / 東角中心 CENTRE' brushed-steel plaque + '555 軒尼詩道 Hennessy Road'!)
  const [owLeftX,owLeftY,owLeftZ]=eEP2.pt(-7.35,1.95,0.02);
  box(base,m.graniteWarm,3.50,3.90,0.42,owLeftX,owLeftY,owLeftZ,eEP2.r);
  // Right flanking granite pier
  const [owRightX,owRightY,owRightZ]=eEP2.pt(-1.35,1.95,0.02);
  box(base,m.graniteWarm,0.95,3.90,0.42,owRightX,owRightY,owRightZ,eEP2.r);
  // Open recessed Old Wing lobby (u = -5.6..-1.8 -> 3.8 m wide, 3.8 m deep!) with dark-grey granite threshold & ribbed steel ceiling
  {
    const [ox,oy,oz]=eEP2.pt(-3.7,0.145,0.0);
    const og=new T.Group();og.position.set(ox,oy,oz);og.rotation.y=eEP2.r;base.add(og);
    box(og,m.stoneDarkFloor,4.0,0.05,1.6,0,0.025,-0.6);
    box(og,m.indoorStone,4.0,0.05,2.6,0,0.025,-2.7);
    box(og,m.steelMat,4.0,0.04,0.14,0,0.03,0.15);
    // Fine linear-strip silver metal entrance soffit ceiling + warm downlights (#29 / 20.jpg!)
    box(og,m.stripMetalCeiling,4.0,0.12,4.0,0,3.62,-1.9);
    for(const lz of [-0.6,-1.8,-3.0]) tube(og,m.lobbyGlow,0,3.54,lz,0.14,0.03,0.14,8);
    for(const sx of [-1.95,1.95]) box(og,m.graniteWarm,0.14,3.65,4.0,sx,1.82,-1.9);
    // Deep lit marble & brass Old Wing elevator lobby backdrop (z = -3.85 local)
    const owLobbyBack=canvasMat(384,256,(c,w,h)=>{
      fitGrad(c,w,h,"#e6dfd2","#b4aa9a");
      spotWash(c,w*.5,30,150,"rgba(255,244,210,0.9)");
      for(const lx of [46,198]){
        c.fillStyle="#766856";c.fillRect(lx,48,136,208);
        c.fillStyle="#b8aa96";c.fillRect(lx+10,58,56,198);c.fillRect(lx+70,58,56,198);
        c.fillStyle="#3a322a";c.fillRect(lx+66,58,4,198);
      }
      c.fillStyle="#3a3d42";c.fillRect(0,224,w,32);
    },{rough:.36,dayGlow:.54,nightGlow:1.35});
    addPlane(og,owLobbyBack,3.8,3.55,0,1.80,-3.85,0);
    // Stainless steel framed open double glass entrance doors + stainless push bars (20.jpg!)
    for(const sx of [-1.85,-0.95,0.95,1.85]) box(og,m.steelMat,0.08,3.55,0.10,sx,1.78,-0.85);
    box(og,m.steelMat,3.8,0.10,0.10,0,2.52,-0.85);
    box(og,m.shopGlass,0.85,3.50,0.04,-1.40,1.76,-0.85);
    box(og,m.shopGlass,0.85,3.50,0.04, 1.40,1.76,-0.85);
    box(og,m.shopGlass,1.85,1.02,0.04, 0.00,3.04,-0.85);
    // Open double glass leaves with stainless tubular handles
    for(const sx of [-0.90,0.90]){
      box(og,m.shopGlass,0.04,2.45,0.82,sx,1.26,-1.28);
      tube(og,m.steelMat,sx+(sx<0?0.05:-0.05),1.18,-1.56,0.02,0.75,0.02,8);
    }
    // Brushed stainless security stanchion rail inside right doorway (20.jpg!)
    beam(og,m.steelMat,[0.88,0.92,-0.4],[1.72,0.92,-0.4],0.03);
    tube(og,m.steelMat,0.92,0.46,-0.4,0.025,0.92,0.025,6);
  }
  // Projecting Old Wing entrance canopy with fine linear-strip silver metal soffit ceiling & recessed downlights (#29 / 20.jpg!)
  const [owCanX,owCanY,owCanZ]=eEP2.pt(-5.0,3.84,0.96);
  box(base,m.stripMetalCeiling,8.35,0.14,1.56,owCanX,owCanY,owCanZ,eEP2.r);
  const [owFacX,owFacY,owFacZ]=eEP2.pt(-5.0,3.92,1.74);
  box(base,m.bronzeDark,8.42,0.28,0.08,owFacX,owFacY,owFacZ,eEP2.r);
  for(const u of [-7.8,-6.0,-4.2,-2.4]){
    const [dlx,dly,dlz]=eEP2.pt(u,3.75,0.96);
    tube(base,m.lobbyGlow,dlx,dly,dlz,0.11,0.03,0.11,8);
  }
  // Verified brushed stainless steel Old Wing plaque with VIVID 3D crimson red lettering readable even in shadow (#29 / 20.jpg!)
  const oldWingPlaqueMat=canvasMat(512,128,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,"#d4d8de");g.addColorStop(0.35,"#f4f6f9");g.addColorStop(0.68,"#dcdfe5");g.addColorStop(1,"#c4cad2");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=2){c.fillStyle=y%4?"rgba(255,255,255,0.14)":"rgba(70,76,84,0.06)";c.fillRect(0,y,w,1);}
    c.strokeStyle="rgba(120,126,134,0.45)";c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);
    c.textBaseline="middle";
    // Crisp 3D extruded bevel shadow behind vivid crimson red lettering (20.jpg!)
    c.fillStyle="rgba(68,10,16,0.62)";
    c.textAlign="right";c.font="800 44px system-ui, sans-serif";c.fillText("EAST POINT",w*.94+2.5,h*.33+2.5);
    c.textAlign="center";c.font="700 38px 'Noto Sans CJK HK', sans-serif";c.fillText("東角中心 CENTRE",w*.50+2.5,h*.73+2.5);
    c.fillStyle="#d41c2c";
    c.textAlign="right";c.font="800 44px system-ui, sans-serif";c.fillText("EAST POINT",w*.94,h*.33);
    c.textAlign="center";c.font="700 38px 'Noto Sans CJK HK', sans-serif";c.fillText("東角中心 CENTRE",w*.50,h*.73);
  },{rough:.26,metal:.20,dayGlow:.22,nightGlow:.38});
  const [owpx,owpy,owpz]=eEP2.pt(-7.35,2.55,0.26);
  addSign(base,oldWingPlaqueMat,2.85,0.72,owpx,owpy,owpz,eEP2.r,0.04);
  // Verified direct vivid red wall-mounted address directly below plaque on granite wall (20.jpg!)
  const oldWingAddrMat=canvasMat(384,64,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.fillStyle="#d41f2c";c.textAlign="center";c.textBaseline="middle";
    c.font="700 28px 'Noto Sans CJK HK', sans-serif";c.fillText("555 軒尼詩道 Hennessy Road",w*.5,h*.52);
  },{rough:.36,transparent:true,alphaTest:0.15,dayGlow:.18,nightGlow:.32});
  const [owax,oway,owaz]=eEP2.pt(-7.35,2.04,0.25);
  addPlane(base,oldWingAddrMat,2.35,0.38,owax,oway,owaz,eEP2.r);

  // (C) NE 1.5-Storey Matte-Black Granite Boutique Base (y = 0..6.20 m ONLY, below tall buff-grey micro-mosaic NE wall! Finding #3 / 12.jpg!)
  const [neTopX,neTopY,neTopZ]=eEP2.pt(4.6,5.25,0.06);
  box(base,m.graniteBlack,9.6,1.95,0.44,neTopX,neTopY,neTopZ,eEP2.r);
  for(const [uP,wP] of [[0.15,0.75],[4.75,0.60],[9.15,0.75]]){
    const [px,py,pz]=eEP2.pt(uP,2.14,0.06);
    box(base,m.graniteBlack,wP,4.28,0.46,px,py,pz,eEP2.r);
  }
  addShopBay([46.65,-0.50],[41.50,-17.97],2.45,3.85,4.24,1.90,2,203,{frameMat:m.bronzeDark,plinthMat:m.graniteBlack});
  addShopBay([46.65,-0.50],[41.50,-17.97],6.95,3.75,4.24,1.90,1,204,{frameMat:m.bronzeDark,plinthMat:m.graniteBlack});

  // =========================================================================
  // 8. LOCKHART ROAD (-Z) NORTH ELEVATION & ENCLOSED WEST-FACING MTR EXIT D1 LIFT PAVILION
  //    Findings #3, #6, #10, #11, #21 (06.jpg, 08.jpg, 12.jpg, 13.jpg, 19.jpg)
  // =========================================================================
  const uLoc=x=>((41.50-42.10)*0.5)-x;

  // (A) NE Black Granite 1.5-Storey Boutique return onto Lockhart Rd (y = 0..6.20 m ONLY, 12.jpg — ZERO fake 2/F windows!)
  box(base,m.graniteBlack,11.2,1.95,0.44,36.0,5.25,-18.06);
  for(const [px,pw] of [[41.1,0.95],[36.1,0.55],[31.0,0.85]]) box(base,m.graniteBlack,pw,4.28,0.46,px,2.14,-18.06);
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(38.6),4.3,4.24,1.90,2,301,{frameMat:m.bronzeDark,plinthMat:m.graniteBlack});
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(33.6),4.3,4.24,1.90,1,310,{frameMat:m.bronzeDark,plinthMat:m.graniteBlack});

  // (B) Deep Dark Warm-Grey Veined Polished Marble Luxury Flagship Storefront (x = +11.6..+21.5, Finding #21 / 08.jpg!)
  box(base,m.darkMarble,10.2,1.45,0.44,16.5,4.58,-18.14);
  box(base,m.ledStrip,9.8,0.08,0.14,16.5,5.32,-18.38);
  box(base,m.ledStrip,9.6,0.07,0.14,16.5,3.86,-18.38);
  for(const px of [11.9,21.1]) box(base,m.darkMarble,0.95,3.88,0.46,px,1.94,-18.14);
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(16.5),8.2,3.84,2.10,1,302,{frameMat:m.bronzeDark,plinthMat:m.darkMarble});

  // (C) SOGO Lockhart Rd Central Entrance (x = -4.5..+1.5) — DELETED fabricated '銅鑼灣站 D1' sign (Finding #11 / 13.jpg!)
  box(base,m.soffitWarm,5.8,0.12,4.2,-1.5,4.35,-16.2);
  box(base,m.redCarpet,4.2,0.04,3.8,-1.5,0.16,-16.2);
  addPlane(base,SHOP_BACKS[0],5.6,4.1,-1.5,2.20,-14.68,pi);
  box(base,m.steelMat,5.8,0.14,0.16,-1.5,3.62,-18.16);
  for(const gx of [-3.6,0.6]) box(base,m.shopGlass,1.4,3.45,0.04,gx,1.88,-18.16);

  // (D) Remaining Lockhart Rd Varied Luxury Storefronts, Fire Escape & Service Shutters
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(28.0),4.6,4.28,1.90,4,303);
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(6.5),8.6,4.28,1.95,3,304);
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(-9.2),8.4,4.28,1.95,0,305);
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(-18.2),8.2,4.28,1.95,4,306);
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(-26.6),7.2,4.28,1.95,2,307);
  box(base,m.graniteWarm,4.6,4.52,0.45,-32.8,2.26,-18.18);
  box(base,m.bronzeDark,2.0,2.55,0.12,-32.8,1.38,-18.42);
  box(base,m.louverDark,3.8,1.30,0.16,-32.8,3.45,-18.42);
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(-38.4),5.8,4.28,0.4,"shutter",308);

  // (E) BLENDER BESPOKE #5: ENCLOSED LOCKHART RD MTR EXIT D1 LIFT PAVILION — FACING WEST (-X)!
  //     Findings #6, #10, #19 (06.jpg 2025-01 & 08.jpg 2022-11):
  //     - Fully enclosed teal-green frosted glass side wing walls & solid stainless shaft (ZERO hollow see-through frame!)
  //     - Brushed stainless twin lift doors with clear viewing windows revealing warmly lit lift interior
  //     - Rebuilt smooth curved brushed-stainless wing canopy with integrated horizontal louvers (`sogoMtrLiftCanopy`)
  //     - Authentic `)-(` MTR double-arc emblem on left of upper stainless fascia; NO logo on black '銅鑼灣站 / Causeway Bay Station' bar!
  //     - Red plaque with 4 white circular accessibility icons above single-line '優先使用 Priority' + right white info board!
  const Lx0=22.0, Lx1=25.4, Lcx=(Lx0+Lx1)*0.5, Lz0=-18.30, Lz1=-21.05, Lcz=(Lz0+Lz1)*0.5;
  // Base flush granite curb & stainless structural corner posts
  box(base,m.stoneDarkFloor,3.55,0.16,2.85,Lcx,0.14,Lcz);
  for(const [cx,cz] of [[Lx0,Lz0],[Lx1,Lz0],[Lx0,Lz1],[Lx1,Lz1]]){
    box(base,m.steelMat,0.16,5.48,0.16,cx,2.78,cz);
  }
  box(base,m.steelMat,3.55,0.18,2.85,Lcx,5.48,Lcz);
  box(base,m.steelMat,3.55,0.14,2.85,Lcx,3.88,Lcz);
  // ENCLOSED SHAFT WALLS: solid stainless rear wall (East +X) + translucent TEAL-GREEN frosted glass walls on North & South! (06.jpg!)
  box(base,m.steelMat,0.14,3.75,2.72,Lx1-0.06,2.04,Lcz);
  box(base,m.tealGlass,3.36,3.72,0.08,Lcx,2.04,Lz1+0.04); // North frosted teal glass shaft enclosure
  box(base,m.tealGlass,3.36,3.72,0.08,Lcx,2.04,Lz0-0.04); // South frosted teal glass shaft enclosure
  // Two iconic TEAL-GREEN FROSTED GLASS FRONT WING WALLS flanking the west lift doors (06.jpg!)
  box(base,m.tealGlass,0.08,2.82,0.72,Lx0+0.02,1.56,Lz1+0.42);
  box(base,m.tealGlass,0.08,2.82,0.72,Lx0+0.02,1.56,Lz0-0.42);
  box(base,m.steelMat,0.10,2.85,0.06,Lx0+0.02,1.56,Lz1+0.78);
  box(base,m.steelMat,0.10,2.85,0.06,Lx0+0.02,1.56,Lz0-0.78);
  // Warm brightly lit lift interior behind glass viewing windows (06.jpg!)
  box(base,m.steelMirror,2.10,3.20,1.90,Lcx+0.25,1.88,Lcz);
  box(base,m.lobbyGlow,1.85,0.10,1.65,Lcx+0.25,3.36,Lcz);
  addPlane(base,SHOP_BACKS[4],1.85,2.6,Lx1-0.20,1.65,Lcz,-pi*0.5);
  // Brushed stainless twin lift doors with clear tall glass viewing windows revealing warm lift cabin! (06.jpg!)
  for(const dz of [-0.34,0.34]){
    // Top, bottom & vertical stainless door stiles framing clear glass viewing window
    box(base,m.steelMat,0.08,0.86,0.56,Lx0+0.06,0.62,Lcz+dz);
    box(base,m.steelMat,0.08,0.34,0.56,Lx0+0.06,2.42,Lcz+dz);
    box(base,m.steelMat,0.08,1.25,0.11,Lx0+0.06,1.65,Lcz+dz-0.23);
    box(base,m.steelMat,0.08,1.25,0.11,Lx0+0.06,1.65,Lcz+dz+0.23);
    box(base,m.shopGlass,0.04,1.24,0.34,Lx0+0.06,1.65,Lcz+dz);
  }
  box(base,m.bronzeDark,0.10,2.40,0.03,Lx0+0.03,1.40,Lcz);
  // Upper specular brushed stainless steel fascia box around top of lift shaft
  box(base,m.steelMat,3.52,1.50,2.82,Lcx,4.68,Lcz);

  // Rebuilt smooth curved brushed-stainless canopy with integrated horizontal louvers (sogoMtrLiftCanopy)
  const geoMtrCanopy=window.sogoMtrLiftCanopy(T);
  const mtrCanopyMesh=new T.Mesh(geoMtrCanopy,m.steelMat);
  mtrCanopyMesh.position.set(Lx0,3.82,Lcz);
  mtrCanopyMesh.rotation.y=-pi*0.5;
  mtrCanopyMesh.scale.set(0.60,1.0,1.0);
  base.add(mtrCanopyMesh);

  // Authentic HK MTR `)-(` roundel on LEFT of framed brushed stainless header (06.jpg — NO invented text!)
  const mtrRoundelPlateMat=canvasMat(256,112,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,"#c7cdd4");g.addColorStop(0.45,"#e4e9ee");g.addColorStop(1,"#bac1c9");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle="#58606a";c.lineWidth=4;c.strokeRect(3,3,w-6,h-6);
    c.strokeStyle="#8e96a0";c.lineWidth=2;c.beginPath();c.moveTo(w*.38,4);c.lineTo(w*.38,h-4);c.stroke();
    drawMtrRoundel(c,w*.19,h*.50,34);
  },{rough:.24,metal:.70});
  addSign(base,mtrRoundelPlateMat,2.62,1.14,Lx0-0.06,4.90,Lcz,-pi*0.5,0.06);
  addSign(base,mtrRoundelPlateMat,3.12,1.14,Lcx,4.90,Lz1-0.06,pi,0.06);

  // Black station fascia '銅鑼灣站 / Causeway Bay Station' — NO extra left logo (Finding #6 / 06.jpg!)
  addSign(base,mtrNoLogoMat,1.58,0.68,Lx0-0.04,2.98,Lcz,-pi*0.5,0.06);

  // Red plaque on left frosted glass wing: 4 white circular accessibility icons above SINGLE-LINE '優先使用 Priority' (Finding #10 / 06.jpg!)
  const priorityMat=canvasMat(256,112,(c,w,h)=>{
    c.fillStyle="#b81c28";c.fillRect(0,0,w,h);
    // Four crisp white circular accessibility icons across upper half
    for(let i=0;i<4;i++){
      const ix=42+i*57,iy=38;
      c.fillStyle="#ffffff";c.beginPath();c.arc(ix,iy,20,0,Math.PI*2);c.fill();
      c.fillStyle="#b81c28";c.beginPath();c.arc(ix,iy-6,4.5,0,Math.PI*2);c.fill();
      c.fillRect(ix-4,iy,8,11);
    }
    c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
    c.font="700 22px 'Noto Sans CJK HK', system-ui, sans-serif";
    c.fillText("優先使用 Priority",w*.5,86);
  });
  addSign(base,priorityMat,0.64,0.28,Lx0-0.04,2.32,Lz1+0.42,-pi*0.5,0.04);

  // Right-side white schematic directory info panel on right frosted glass wing wall (06.jpg — pure graphic blocks, ZERO invented text!)
  const infoPanelMat=canvasMat(128,192,(c,w,h)=>{
    c.fillStyle="#eceee9";c.fillRect(0,0,w,h);
    c.fillStyle="#242930";c.fillRect(0,0,w,26);
    c.fillStyle="#a6192e";c.fillRect(10,36,w-20,10);
    c.fillStyle="#5a626c";
    for(let y=58;y<h-16;y+=16){c.fillRect(12,y,w-36,6);c.fillRect(w-18,y,8,6);}
  });
  addSign(base,infoPanelMat,0.44,0.68,Lx0-0.04,1.62,Lz0-0.42,-pi*0.5,0.04);

  // Flush granite wheelchair access ramp descending cleanly to sidewalk red bricks (y = 0.14, Finding #10 / 06.jpg!)
  const rampLen=3.8;
  box(base,m.graniteBase,rampLen,0.06,2.10,Lx0-rampLen*0.5,0.145,Lcz);
  for(const rz of [Lcz-1.02,Lcz+1.02]){
    beam(base,m.steelMat,[Lx0,1.02,rz],[Lx0-rampLen,0.94,rz],0.05);
    beam(base,m.steelMat,[Lx0,0.62,rz],[Lx0-rampLen,0.56,rz],0.032);
    for(const rx of [Lx0-0.12,Lx0-1.35,Lx0-2.58,Lx0-3.75]){
      tube(base,m.steelMat,rx,0.54,rz,0.028,0.96,0.028,8);
    }
  }
};
