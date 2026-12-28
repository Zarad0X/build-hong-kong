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
  // Starts cleanly at y = 0.146 above indoorStone floor slab (0..0.145) -> ZERO coplanar bottom z-fighting!
  const POD_CORE_POLY=[
    [-41.80,11.60],[41.50,11.60],[44.00,8.20],[37.50,-14.60],[-42.10,-14.60],[-42.10,-2.28],[-41.80,-2.34]
  ];
  slab(base,m.innerDark,POD_CORE_POLY,0.146,6.20-0.146);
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
  // 4. BESPOKE VARIED LUXURY 3D STOREFRONT INTERIORS, GLOWING LIGHTBOXES & OPEN BOUTIQUE DOORS (Zarad0X #4!)
  //    Every bay gets its own distinct non-repeating visual composition (ZERO invented text!):
  //    glowing editorial brand-style lightboxes, colorful sculptural displays, open shop doors & lit boutiques!
  // =========================================================================
  const shopMats={
    cream:std(0xebe5da,.48,.04),
    walnut:std(0x4b3424,.46,.05),
    charcoal:std(0x26282e,.48,.08),
    brass:std(0xc2a266,.26,.72),
    shutter:std(0x6e7378,.54,.36),
    fabric:[0x252e3d,0x9e2836,0xd49a42,0x1f5c4e,0x2a4578,0xc86452,0x6e3a6c,0xe0d2bc].map(c=>std(c,.78,.04)),
  };
  S.shade(shopMats.shutter,"shutter",`float k=fract(hkPos.y/.085);outgoingLight*=mix(.55+.6*smoothstep(0.,.5,k)*(1.-smoothstep(.6,1.,k)),.85,smoothstep(.02,.08,fwidth(hkPos.y)));`);

  const shopWall=(seed,paint,dayG=.62,nightG=1.48)=>canvasMat(512,320,(c,w,h)=>paint(c,w,h,hk.rng(seed)),{rough:.40,dayGlow:dayG,nightGlow:nightG});
  const fitGrad=(c,w,h,a,b)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,w,h);};
  const spotWash=(c,x,y,rad,col)=>{const rg=c.createRadialGradient(x,y,4,x,y,rad);rg.addColorStop(0,col);rg.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=rg;c.fillRect(x-rad,y-rad,rad*2,rad*2);};

  // Dedicated bright luminous flagship atrium backdrops (warm illuminated cream-champagne SOGO department-store interiors — ZERO dark gloomy walls!)
  const SHOP_BACKS=[
    // 0: Flagship SOGO Cosmetics Atrium Hall (radiant warm cream-ivory & golden backlit cosmetics hall matching 07.jpg & 11.jpg!)
    shopWall(101,(c,w,h,r)=>{
      fitGrad(c,w,h,"#f3e7d4","#cdb89a");
      fitGrad(c,w,42,"#fff9eb","#ebd3a8");
      // Bright recessed ceiling cove wash & architectural cornice band
      spotWash(c,w*.5,36,240,"rgba(255,250,235,0.92)");
      // Three wide luminous champagne-marble & backlit gold cosmetic showcase bays
      for(let u=0;u<3;u++){
        const x=16+u*164;
        const g=c.createLinearGradient(x,46,x,246);
        if(u===1){
          // Center radiant backlit champagne-gold flagship cosmetics archway & illuminated escalator/gallery depth cue
          g.addColorStop(0,"#fff7e6");g.addColorStop(0.55,"#edd5ad");g.addColorStop(1,"#b99562");
          c.fillStyle=g;c.fillRect(x,46,148,200);
          spotWash(c,x+74,96,90,"rgba(255,252,240,0.94)");
          for(let fx=x+12;fx<x+138;fx+=14){c.fillStyle="rgba(255,250,236,0.28)";c.fillRect(fx,52,6,188);}
          // Warm ivory/brass display counter & glowing crystal display tiers
          c.fillStyle="#e9dcc8";c.fillRect(x+26,174,96,72);
          c.fillStyle="#d4af6a";c.fillRect(x+24,170,100,5);
          for(let j=0;j<3;j++){
            c.fillStyle=["rgba(255,250,236,0.92)","rgba(242,208,144,0.90)","rgba(255,244,218,0.92)"][j];
            c.beginPath();c.roundRect(x+38+j*26,128-(j===1?12:0),20,42+(j===1?12:0),4);c.fill();
            c.fillStyle="#b88c48";c.fillRect(x+44+j*26,118-(j===1?12:0),8,10);
          }
        }else{
          // Flanking bright sunlit ivory travertine & illuminated cosmetic shelving bays
          g.addColorStop(0,"#faf3e8");g.addColorStop(0.65,"#e3d3bc");g.addColorStop(1,"#c0a98a");
          c.fillStyle=g;c.fillRect(x,46,148,200);
          spotWash(c,x+74,74,88,"rgba(255,250,236,0.88)");
          c.fillStyle="#f4eadc";c.fillRect(x+14,76,120,132);
          c.strokeStyle="#cfa96c";c.lineWidth=2;c.strokeRect(x+14,76,120,132);
          for(let row=0;row<3;row++){
            const ry=116+row*38;
            c.fillStyle="#c9a568";c.fillRect(x+20,ry,108,4);
            c.fillStyle="rgba(255,248,225,0.65)";c.fillRect(x+22,ry-4,104,4);
            for(let b=0;b<5;b++){
              const bx=x+28+b*20,bh=12+r()*12;
              c.fillStyle=["#d8c2a0","#c89b4e","#463a32","#b45450","#e8d8be"][(b+row+u)%5];
              c.fillRect(bx,ry-bh,11,bh);
            }
          }
        }
        c.strokeStyle="#cfa968";c.lineWidth=3.5;c.strokeRect(x+2,48,144,196);
      }
      c.fillStyle="#b8a58e";c.fillRect(0,248,w,72);
    },.58,1.52),
    // 1: SE East Point Atrium Luminous Champagne-Ivory Luxury Gallery & Boutique Showcases (bright open hall for 87° & 16.jpg!)
    shopWall(102,(c,w,h,r)=>{
      fitGrad(c,w,h,"#f0e4d2","#cab79c");
      fitGrad(c,w,38,"#fff8ea","#e6cda2");
      spotWash(c,w*.5,34,230,"rgba(255,250,236,0.88)");
      for(let u=0;u<4;u++){
        const x=16+u*122;
        const g=c.createLinearGradient(x,44,x,244);
        g.addColorStop(0,"#fbf5eb");g.addColorStop(0.68,"#e5d6c0");g.addColorStop(1,"#bea585");
        c.fillStyle=g;c.fillRect(x,44,106,200);
        spotWash(c,x+53,82,72,"rgba(255,250,235,0.88)");
        c.strokeStyle="#cca86a";c.lineWidth=3;c.strokeRect(x,44,106,200);
        // Backlit recessed champagne shelving with curated leather & fragrance accessories
        for(let row=0;row<3;row++){
          const sy=108+row*48;
          c.fillStyle="#8a6c4e";c.fillRect(x+12,sy,82,5);
          c.fillStyle="rgba(255,244,214,0.75)";c.fillRect(x+14,sy-3,78,3);
          for(let k=0;k<2;k++){
            const bx=x+20+k*38;
            c.fillStyle=["#5a4234","#9a4438","#c2965e","#2e4c58","#d4bea0","#78563c"][(u+row+k)%6];
            c.beginPath();c.roundRect(bx,sy-24,28,22,4);c.fill();
            c.strokeStyle="#c8a464";c.lineWidth=2;c.beginPath();c.arc(bx+14,sy-24,7,Math.PI,0);c.stroke();
          }
        }
      }
      c.fillStyle="#b29e86";c.fillRect(0,248,w,72);
    },.56,1.48),
    // 2: Upper SE Mezzanine Bright Sunlit Ivory & Gold Boutique Gallery (matches glowing 1/F display cases in 07.jpg!)
    shopWall(105,(c,w,h,r)=>{
      fitGrad(c,w,h,"#f2e8d9","#d2c0a8");
      fitGrad(c,w,36,"#fffaf0","#ebd5ac");
      spotWash(c,w*.5,30,220,"rgba(255,252,240,0.90)");
      for(let u=0;u<4;u++){
        const x=18+u*121;
        c.fillStyle="#fbf5ec";c.beginPath();c.roundRect(x,38,102,204,[51,51,4,4]);c.fill();
        spotWash(c,x+51,92,66,"rgba(255,250,235,0.88)");
        c.strokeStyle="#c6a264";c.lineWidth=3;c.stroke();
        for(let row=0;row<3;row++){
          const ry=108+row*42;
          c.fillStyle="#9c805e";c.fillRect(x+16,ry,70,4);
          for(let j=0;j<3;j++){
            c.fillStyle=["#544034","#b48854","#324452","#963c44"][(u+row+j)%4];
            c.fillRect(x+22+j*21,ry-18,14,17);
          }
        }
      }
      c.fillStyle="#bba890";c.fillRect(0,246,w,74);
    },.60,1.52),
  ];

  // Bespoke per-bay street shopfront generator — 12 dramatic, high-contrast, non-repeating luxury themes! (Zarad0X #4 — ZERO text, ZERO washed-out white!)
  const makeUniqueShopBack=(theme,seed)=>shopWall(seed,(c,w,h,r)=>{
    if(theme==="golden-beauty"){
      // Warm sunlit champagne-amber glowing editorial beauty lightbox (matches 07.jpg left of SE entrance! Architectural luxury glow, ZERO text!)
      const g=c.createLinearGradient(0,0,w,h);
      g.addColorStop(0,"#fae6bc");g.addColorStop(0.45,"#cf9246");g.addColorStop(1,"#46240e");
      c.fillStyle=g;c.fillRect(0,0,w,h);
      spotWash(c,w*.30,h*.36,185,"rgba(255,248,226,0.90)");
      spotWash(c,w*.52,h*.62,120,"rgba(255,204,118,0.52)");
      // Sweeping diagonal golden silk light ribbons + sculptural luxury crystal fragrance bottles on backlit pedestal
      c.strokeStyle="rgba(255,246,216,0.58)";c.lineWidth=18;c.lineCap="round";
      c.beginPath();c.moveTo(16,h*.78);c.bezierCurveTo(w*.18,h*.28,w*.38,h*.56,w*.56,h*.16);c.stroke();
      c.strokeStyle="rgba(218,148,62,0.65)";c.lineWidth=10;
      c.beginPath();c.moveTo(28,h*.88);c.bezierCurveTo(w*.22,h*.44,w*.42,h*.68,w*.58,h*.30);c.stroke();
      c.fillStyle="#2e1c10";c.fillRect(w*.12,h*.66,w*.38,h*.34);
      c.fillStyle="#e8c274";c.fillRect(w*.11,h*.65,w*.40,5);
      for(const [bx,bw,bh,col] of [[w*.17,44,82,"rgba(255,240,204,0.88)"],[w*.29,56,104,"rgba(240,188,92,0.88)"],[w*.42,36,68,"rgba(255,248,230,0.84)"]]){
        c.fillStyle=col;c.beginPath();c.roundRect(bx,h*.65-bh,bw,bh,7);c.fill();
        c.fillStyle="#3a2414";c.fillRect(bx+bw*.28,h*.65-bh-16,bw*.44,16);
      }
      // Right tiled champagne lit boutique passage with warm wall-wash spotlights (07.jpg right of portrait!)
      c.fillStyle="#3a2a1c";c.fillRect(w*.62,0,w*.38,h);
      for(let y=12;y<h-28;y+=22){
        c.fillStyle=y%44?"#8e7658":"#7b654a";c.fillRect(w*.64,y,w*.34,19);
      }
      spotWash(c,w*.74,34,95,"rgba(255,232,175,0.72)");
      spotWash(c,w*.90,34,80,"rgba(255,232,175,0.60)");
      c.fillStyle="#22170f";c.fillRect(0,h-28,w,28);
    }else if(theme==="obsidian-luxe"){
      // Sleek matte-black glossy luxury showcase with glowing aqua-blue & silver backlit product feature (matches 02.jpg under Mitsubishi!)
      fitGrad(c,w,h,"#141820","#080a0e");
      // Left dramatic glowing marine-teal editorial lightbox
      const g=c.createLinearGradient(20,24,w*.56,h-36);
      g.addColorStop(0,"#0d3b54");g.addColorStop(0.5,"#1a6d8c");g.addColorStop(1,"#071c29");
      c.fillStyle=g;c.fillRect(18,22,w*.54,h-50);
      spotWash(c,w*.30,h*.42,115,"rgba(96,220,255,0.58)");
      c.strokeStyle="rgba(180,242,255,0.72)";c.lineWidth=6;
      c.beginPath();c.moveTo(42,h*.78);c.bezierCurveTo(w*.22,h*.28,w*.38,h*.62,w*.52,h*.22);c.stroke();
      c.fillStyle="rgba(255,255,255,0.84)";c.beginPath();c.roundRect(w*.24,h*.32,46,120,23);c.fill();
      // Right open dark luxury interior with warm spotlighted counter & brushed silver trim
      c.fillStyle="#1e222a";c.fillRect(w*.60,22,w*.36,h-50);
      spotWash(c,w*.78,56,95,"rgba(255,236,196,0.56)");
      c.strokeStyle="#9aa4b2";c.lineWidth=3;c.strokeRect(w*.60,22,w*.36,h-50);
      c.fillStyle="#d8dee6";c.fillRect(w*.66,h*.54,w*.24,78);
      c.fillStyle="#0d1015";c.fillRect(0,h-28,w,28);
    }else if(theme==="editorial-fashion"){
      // Warm limestone & bronze high-fashion atelier interior with backlit shelving & tailored wardrobe gallery (refined for 3 m close view 42°!)
      fitGrad(c,w,h,"#ded4c6","#9e8e7a");
      fitGrad(c,w,34,"#fff5e2","#d9c098");
      // Left open warm illuminated limestone dressing salon with hanging tailored coats
      spotWash(c,w*.26,56,125,"rgba(255,246,224,0.86)");
      c.fillStyle="#f3eadc";c.fillRect(18,40,w*.44,h-76);
      c.strokeStyle="#b89a6e";c.lineWidth=3;c.strokeRect(18,40,w*.44,h-76);
      c.fillStyle="#3a2e26";c.fillRect(28,84,w*.40,5);
      for(let i=0;i<5;i++){
        c.fillStyle=["#2a2c32","#7c2d34","#bfa074","#324452","#dcd2c4"][i];
        c.fillRect(36+i*36,89,24,116);
      }
      // Right backlit walnut & alabaster recessed luxury accessories vitrine wall (ZERO flat vector triangle/square!)
      c.fillStyle="#4a382c";c.fillRect(w*.52,36,w*.44,h-72);
      spotWash(c,w*.74,78,108,"rgba(255,240,204,0.72)");
      for(let row=0;row<3;row++){
        const ry=98+row*52;
        c.fillStyle="#f4ead8";c.fillRect(w*.56,ry-36,w*.36,34);
        c.fillStyle="#c9a568";c.fillRect(w*.55,ry,w*.38,5);
        for(let k=0;k<3;k++){
          c.fillStyle=["#6e2c26","#c89c5e","#2c3642","#8c563a"][(row+k)%4];
          c.beginPath();c.roundRect(w*.58+k*56,ry-24,34,22,3);c.fill();
        }
      }
      c.strokeStyle="#c9a568";c.lineWidth=3;c.strokeRect(w*.52,36,w*.44,h-72);
      c.fillStyle="#7a6856";c.fillRect(0,h-32,w,32);
    }else if(theme==="coral-festive"){
      // Vibrant sunset-coral, vermilion, rose & sunlit gold seasonal window installation! (Architectural luxury display, ZERO text!)
      const g=c.createLinearGradient(0,0,w,h);
      g.addColorStop(0,"#ff9a76");g.addColorStop(0.48,"#e63956");g.addColorStop(1,"#6e1230");
      c.fillStyle=g;c.fillRect(0,0,w,h);
      spotWash(c,w*.5,h*.30,190,"rgba(255,236,184,0.75)");
      // Flowing multi-colored seasonal ribbons + backlit architectural niches with stepped luxury gift/cosmetic display plinths
      for(let i=0;i<3;i++){
        const ax=24+i*160;
        const ag=c.createLinearGradient(ax,34,ax,250);
        ag.addColorStop(0,["#fff0e2","#ffe0ea","#fff4d2"][i]);
        ag.addColorStop(1,["#dc6848","#c42450","#de8f28"][i]);
        c.fillStyle=ag;c.beginPath();c.roundRect(ax,34,140,220,[70,70,6,6]);c.fill();
        c.strokeStyle="#ffe29a";c.lineWidth=4;c.stroke();
        // Diagonal sunlit color sashes & stepped boutique risers (NO dark dot circles!)
        c.fillStyle=["rgba(255,255,255,0.34)","rgba(255,214,102,0.38)","rgba(244,114,182,0.32)"][i];
        c.beginPath();c.moveTo(ax+12,248);c.lineTo(ax+78,42);c.lineTo(ax+118,42);c.lineTo(ax+52,248);c.closePath();c.fill();
        c.fillStyle="#3a1220";c.fillRect(ax+24,182,92,68);
        c.fillStyle="#ffdf96";c.fillRect(ax+22,178,96,5);
        c.fillStyle=["#e63956","#0ea5e9","#f59e0b"][i];c.fillRect(ax+42,134,56,44);
        c.fillStyle="#fff6e6";c.fillRect(ax+56,114,28,20);
      }
      c.fillStyle="#3c0d1c";c.fillRect(0,h-30,w,30);
    }else if(theme==="open-cosmetics"){
      // Bright warm ivory & rose-gold open-door luxury skincare flagship interior (matches airy lit interior, NOT flat white!)
      fitGrad(c,w,h,"#e6d8c6","#9c866c");
      fitGrad(c,w,40,"#fff6e5","#d8ba8a");
      for(let i=0;i<4;i++){
        const x=16+i*122;
        const ag=c.createLinearGradient(x,48,x,240);
        ag.addColorStop(0,["#f8ede0","#f2dce2","#dfecea","#f5ead4"][i]);
        ag.addColorStop(1,["#b89c7c","#aa7e8c","#6e9490","#b89a68"][i]);
        c.fillStyle=ag;c.fillRect(x,48,108,194);
        spotWash(c,x+54,74,64,"rgba(255,250,238,0.82)");
        c.strokeStyle="#c5a468";c.lineWidth=3;c.strokeRect(x,48,108,194);
        c.fillStyle="#3c2c20";c.fillRect(x+14,158,80,84);
        c.fillStyle="#f4e6ce";c.fillRect(x+26,118,56,36);
      }
      c.fillStyle="#4a3c30";c.fillRect(0,248,w,72);
    }else if(theme==="champagne-gallery"){
      // Warm ivory-travertine & champagne-brass illuminated skincare/fragrance salon (replaces blue vector graphic at Hennessy 222°! #34)
      fitGrad(c,w,h,"#efe4d4","#bda98e");
      fitGrad(c,w,34,"#fff8ea","#e2c89c");
      for(let i=0;i<3;i++){
        const x=18+i*164;
        const ag=c.createLinearGradient(x,42,x,246);
        ag.addColorStop(0,"#fbf5eb");ag.addColorStop(0.65,"#e5d6be");ag.addColorStop(1,"#bca280");
        c.fillStyle=ag;c.beginPath();c.roundRect(x,42,144,204,[72,72,4,4]);c.fill();
        spotWash(c,x+72,96,76,"rgba(255,250,236,0.90)");
        c.strokeStyle="#cba668";c.lineWidth=3;c.stroke();
        // Fine fluted travertine ribs inside arch + glowing backlit display shelves
        for(let fx=x+16;fx<x+128;fx+=12){c.fillStyle="rgba(180,152,112,0.14)";c.fillRect(fx,56,4,182);}
        for(let row=0;row<3;row++){
          const ry=118+row*42;
          c.fillStyle="#9c7e58";c.fillRect(x+22,ry,100,4);
          c.fillStyle="rgba(255,248,224,0.82)";c.fillRect(x+24,ry-3,96,3);
          for(let j=0;j<4;j++){
            const bx=x+28+j*23,bh=14+((i+row+j)%3)*6;
            c.fillStyle=["#f6ecdc","#d4a862","#5c4434","#c8866c"][(i+row+j)%4];
            c.beginPath();c.roundRect(bx,ry-bh-3,13,bh,3);c.fill();
          }
        }
      }
      c.fillStyle="#8a7662";c.fillRect(0,250,w,70);
    }else if(theme==="atelier-vitrine"){
      // Warm slatted walnut, brushed bronze & alabaster luxury accessories vitrine salon (replaces blue vector graphic at Lockhart 312°! #34)
      fitGrad(c,w,h,"#543e2e","#2c1f16");
      fitGrad(c,w,34,"#f5e4c8","#b48f5e");
      // Vertical warm timber louver flutes across backdrop
      for(let fx=8;fx<w-8;fx+=14){c.fillStyle=fx%28?"rgba(220,185,140,0.16)":"rgba(20,12,8,0.22)";c.fillRect(fx,36,6,h-66);}
      for(let i=0;i<4;i++){
        const x=18+i*121;
        // Recessed glowing alabaster museum showcase niche
        const vg=c.createLinearGradient(x,46,x,238);
        vg.addColorStop(0,"#fbf4e8");vg.addColorStop(0.7,"#e4d3bc");vg.addColorStop(1,"#b99e7e");
        c.fillStyle=vg;c.fillRect(x,46,102,192);
        spotWash(c,x+51,86,62,"rgba(255,248,226,0.92)");
        c.strokeStyle="#cfa868";c.lineWidth=3.5;c.strokeRect(x,46,102,192);
        for(let row=0;row<3;row++){
          const ry=108+row*44;
          c.fillStyle="#6c503a";c.fillRect(x+12,ry,78,4);
          c.fillStyle="rgba(255,244,214,0.80)";c.fillRect(x+14,ry-3,74,3);
          for(let k=0;k<2;k++){
            const bx=x+20+k*36;
            c.fillStyle=["#382820","#9e5632","#c69c5c","#284846"][(i+row+k)%4];
            c.beginPath();c.roundRect(bx,ry-22,26,20,3);c.fill();
          }
        }
      }
      c.fillStyle="#3a2a1f";c.fillRect(0,248,w,72);
    }else if(theme==="emerald-jewel"){
      // Deep forest-emerald velvet & radiant brass high-jewelry vitrine wall
      fitGrad(c,w,h,"#0d3b30","#051a14");
      for(let i=0;i<3;i++){
        const x=22+i*164;
        const vg=c.createLinearGradient(x,38,x,242);
        vg.addColorStop(0,"#186250");vg.addColorStop(1,"#092820");
        c.fillStyle=vg;c.fillRect(x,38,140,204);
        c.strokeStyle="#dfb86c";c.lineWidth=5;c.strokeRect(x+2,40,136,200);
        spotWash(c,x+70,126,74,"rgba(255,242,192,0.58)");
        c.fillStyle="#e8dcc6";c.fillRect(x+40,168,60,64);
        // Sculptural radiant gemstone diamond motif
        c.fillStyle="#f4d47c";
        c.beginPath();c.moveTo(x+70,104);c.lineTo(x+92,130);c.lineTo(x+70,156);c.lineTo(x+48,130);c.closePath();c.fill();
      }
      c.fillStyle="#061812";c.fillRect(0,248,w,72);
    }else if(theme==="terracotta-leather"){
      // Warm burnt-sienna, cognac & travertine Italian leather goods gallery
      fitGrad(c,w,h,"#9e4c28","#3e1b0e");
      for(let i=0;i<4;i++){
        const x=18+i*121;
        const tg=c.createLinearGradient(x,36,x,242);
        tg.addColorStop(0,"#f0d9c2");tg.addColorStop(1,"#b47e56");
        c.fillStyle=tg;c.beginPath();c.roundRect(x,36,102,206,[22,22,4,4]);c.fill();
        spotWash(c,x+51,78,62,"rgba(255,236,204,0.75)");
        c.fillStyle=["#6e2018","#b46224","#242228","#1e5446"][(i+seed)%4];
        c.beginPath();c.roundRect(x+22,126,58,52,6);c.fill();
        c.strokeStyle="#3d2416";c.lineWidth=4;c.beginPath();c.arc(x+51,126,14,Math.PI,0);c.stroke();
        c.fillStyle="#4a2e1e";c.fillRect(x+12,180,78,7);
      }
      c.fillStyle="#2a130a";c.fillRect(0,246,w,74);
    }else if(theme==="crimson-couture"){
      // Dramatic ruby-crimson & alabaster haute couture window with vertical glowing light fins
      fitGrad(c,w,h,"#6a1426","#22060c");
      for(let i=0;i<3;i++){
        const x=20+i*164;
        const cg=c.createLinearGradient(x,40,x,240);
        cg.addColorStop(0,"#f2e2d4");cg.addColorStop(1,"#a88a78");
        c.fillStyle=cg;c.fillRect(x,40,144,200);
        c.fillStyle="#ffe4a4";c.fillRect(x+6,46,8,188);c.fillRect(x+130,46,8,188);
        spotWash(c,x+72,110,70,"rgba(255,240,210,0.68)");
        // Illuminated luxury couture wardrobe rails & folded cashmere shelves (architectural luxury retail — ZERO stick-figure silhouettes!)
        c.fillStyle="#3a221c";c.fillRect(x+22,78,100,5);
        for(let q=0;q<4;q++){
          const pal=[["#8c162b","#22262e","#c89648","#3a4a3f"],["#1c2838","#a82034","#dfd2be","#7c5236"],["#b87c2c","#20242c","#7c1a2e","#284a44"]][i];
          c.fillStyle=pal[q];c.fillRect(x+28+q*23,83,17,84);
        }
        c.fillStyle="#482c22";c.fillRect(x+20,186,104,6);
        c.fillStyle="#241612";c.fillRect(x+24,192,96,46);
        c.fillStyle="#dfc082";c.fillRect(x+44,168,56,18);
      }
      c.fillStyle="#1e050a";c.fillRect(0,248,w,72);
    }else if(theme==="botanical-parfum"){
      // Refined botanical-jade, warm travertine & brushed-brass luxury perfumery apothecary salon (seen close-up at 87° 3 m!)
      fitGrad(c,w,h,"#244a44","#122a26");
      fitGrad(c,w,34,"#f4ecdc","#a4b4a8");
      spotWash(c,w*.5,36,220,"rgba(255,248,230,0.68)");
      for(let i=0;i<3;i++){
        const x=22+i*162;
        const ag=c.createLinearGradient(x,42,x,244);
        ag.addColorStop(0,"#faf5ea");ag.addColorStop(0.68,"#e5dccb");ag.addColorStop(1,"#bcae96");
        c.fillStyle=ag;c.beginPath();c.roundRect(x,42,140,202,[70,70,4,4]);c.fill();
        spotWash(c,x+70,84,70,"rgba(255,250,236,0.88)");
        c.strokeStyle="#cfa968";c.lineWidth=3.5;c.stroke();
        // Subtle architectural fluted stone ribs & 3 backlit apothecary fragrance shelves (ZERO giant cartoon bottles!)
        for(let fx=x+16;fx<x+124;fx+=12){c.fillStyle="rgba(90,115,105,0.10)";c.fillRect(fx,56,4,182);}
        for(let row=0;row<3;row++){
          const ry=116+row*42;
          c.fillStyle="#6c7c72";c.fillRect(x+18,ry,104,4);
          c.fillStyle="rgba(255,248,224,0.82)";c.fillRect(x+20,ry-3,100,3);
          for(let j=0;j<4;j++){
            const bx=x+24+j*24,bh=13+((i+row+j)%3)*5;
            c.fillStyle=["#c89248","#386c62","#8c443c","#dfd2be","#52483e"][(i+row+j)%5];
            c.beginPath();c.roundRect(bx,ry-bh-3,13,bh,3);c.fill();
            c.fillStyle="#2a2e2c";c.fillRect(bx+4,ry-bh-7,5,4);
          }
        }
      }
      c.fillStyle="#182e2a";c.fillRect(0,248,w,72);
    }else if(theme==="warm-marble-flagship"){
      // Lockhart Rd luxury marble flagship boutique interior (matches warm golden vitrines & recessed niches in 08.jpg — ZERO cartoon handbag! #34 & #39)
      fitGrad(c,w,h,"#e6dac9","#ad9a82");
      fitGrad(c,w,36,"#fff6e2","#dcc296");
      spotWash(c,w*.5,36,240,"rgba(255,248,228,0.88)");
      // Subtle fluted warm travertine wall pilasters flanking 3 recessed illuminated luxury vitrine alcoves
      for(let fx=8;fx<w-8;fx+=18){c.fillStyle="rgba(130,108,82,0.10)";c.fillRect(fx,36,5,h-64);}
      for(let i=0;i<3;i++){
        const x=20+i*162;
        const vg=c.createLinearGradient(x,44,x,242);
        if(i===1){
          // Center deep emerald-velvet & champagne-gold heritage showcase niche (subtle echo of 08.jpg palette, pure architectural retail!)
          vg.addColorStop(0,"#1c5442");vg.addColorStop(1,"#0d2a20");
        }else{
          // Flanking luminous warm cream-ivory & brushed-brass display vitrines
          vg.addColorStop(0,"#faf3e6");vg.addColorStop(0.7,"#dfd0b8");vg.addColorStop(1,"#b69e7c");
        }
        c.fillStyle=vg;c.fillRect(x,44,142,198);
        spotWash(c,x+71,80,74,i===1?"rgba(255,232,174,0.52)":"rgba(255,250,235,0.88)");
        c.strokeStyle="#cfa866";c.lineWidth=3.5;c.strokeRect(x+2,46,138,194);
        // Three backlit luxury shelving tiers with delicate sculptural leather goods & boxes
        for(let row=0;row<3;row++){
          const ry=112+row*44;
          c.fillStyle=i===1?"#d6b26e":"#8c6f4e";c.fillRect(x+14,ry,114,4);
          c.fillStyle="rgba(255,244,210,0.75)";c.fillRect(x+16,ry-3,110,3);
          for(let k=0;k<3;k++){
            const bx=x+22+k*35;
            c.fillStyle=["#d8c2a0","#583a28","#8c2e2c","#c49a5c","#283842"][(i+row+k)%5];
            c.beginPath();c.roundRect(bx,ry-22,24,20,3);c.fill();
            if((i+row+k)%2===0){
              c.strokeStyle="#d6b26e";c.lineWidth=1.8;c.beginPath();c.arc(bx+12,ry-22,6,Math.PI,0);c.stroke();
            }
          }
        }
      }
      c.fillStyle="#6c5a48";c.fillRect(0,248,w,72);
    }else{
      // horology-dark: Deep charcoal & radiant warm-amber Swiss horology showcase
      fitGrad(c,w,h,"#20232b","#0f1116");
      for(let i=0;i<4;i++){
        const x=18+i*121;
        c.fillStyle="#2c2924";c.fillRect(x,44,104,192);
        c.strokeStyle="#d6b472";c.lineWidth=4;c.strokeRect(x+3,47,98,186);
        spotWash(c,x+52,124,64,"rgba(255,226,162,0.62)");
        c.fillStyle="#e8d8be";c.fillRect(x+30,164,44,50);
        c.fillStyle="#18263a";c.beginPath();c.arc(x+52,122,22,0,Math.PI*2);c.fill();
        c.strokeStyle="#e2be72";c.lineWidth=4;c.stroke();
      }
      c.fillStyle="#12141a";c.fillRect(0,242,w,78);
    }
  },theme==="golden-beauty"||theme==="coral-festive"||theme==="champagne-gallery"||theme==="open-cosmetics"||theme==="warm-marble-flagship"?.46:theme==="atelier-vitrine"||theme==="editorial-fashion"?.38:.30,1.42);

  function addShopBay(p0,p1,uCenter,w,h,d,style,seed,{frameMat=m.bronzeDark,plinthMat=m.graniteWarm,hasGlass=true,theme="golden-beauty",openDoor=false}={}){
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

    // Bespoke non-repeating glowing back wall per bay! (Zarad0X #4)
    const backMat=makeUniqueShopBack(theme,seed);
    const backPlane=new T.Mesh(new T.PlaneGeometry(w-0.10,effH-0.12),backMat);
    backPlane.position.set(0,effH*0.5,-d+0.05);
    g.add(backPlane);
    box(g,m.indoorStone,w,0.05,d+0.12,0,0.025,-d*0.5+0.02);
    // Recessed cove ceiling with continuous warm perimeter light strip & downlights (self-lit soffit so bays stay bright under AO!)
    box(g,m.soffitWarm,w,0.12,d,0,effH-0.06,-d*0.5);
    box(g,m.ledStrip,w-0.35,0.04,0.14,0,effH-0.14,-d*0.78);
    const nL=Math.max(2,Math.round(w/1.45));
    for(let i=0;i<nL;i++) tube(g,m.lobbyGlow,(-0.5+(i+0.5)/nL)*(w-0.6),effH-0.13,-d*0.36,0.09,0.03,0.09,8);
    const sideMat=(theme==="open-cosmetics"||theme==="champagne-gallery"||theme==="warm-marble-flagship"||theme==="editorial-fashion"||theme==="atelier-vitrine")?m.atriumWall:(theme==="obsidian-luxe"||theme==="emerald-jewel"||theme==="horology-dark")?shopMats.charcoal:shopMats.walnut;
    for(const s of [-1,1]) box(g,sideMat,0.12,effH,d,s*(w*0.5-0.06),effH*0.5,-d*0.5);

    // Diverse 3D window displays, glowing freestanding lightboxes, OR inviting open boutique doorway!
    const k=style%5;
    if(openDoor){
      // Open sliding shop entrance with welcome carpet mat, glowing side display plinths & stainless transom bar! (02.jpg, 03.jpg)
      box(g,m.redCarpet,w*0.42,0.03,d*0.82,0,0.055,-d*0.42);
      for(const s of [-1,1]){
        box(g,shopMats.cream,w*0.20,0.92,0.48,s*w*0.36,0.48,-d*0.56);
        box(g,shopMats.fabric[(seed+(s>0?1:3))%8],0.32,0.38,0.28,s*w*0.36,1.12,-d*0.56);
        box(g,m.ledStrip,0.08,2.8,0.06,s*w*0.45,1.8,-d*0.24);
      }
      box(g,m.steelMat,w,0.04,0.18,0,0.02,0.04);
      box(g,frameMat,w,0.16,0.18,0,effH-0.08,0.02);
      box(g,m.steelMat,w-0.16,0.10,0.12,0,2.88,0.02);
      for(const s of [-1,1]){
        box(g,frameMat,0.08,effH,0.16,s*(w*0.5-0.04),effH*0.5,0.02);
        box(g,m.shopGlass,w*0.26,2.80,0.04,s*w*0.35,1.44,0.0);
        tube(g,m.steelMat,s*w*0.22,1.25,0.06,0.018,0.75,0.018,6);
      }
      box(g,m.shopGlass,w-0.12,effH-2.96,0.04,0,2.92+(effH-2.96)*0.5,0.0);
      return g;
    }else if(k===0){
      // Glowing freestanding sculptural beauty lightbox + asymmetrical colorful podium cluster
      box(g,shopMats.cream,w*0.56,0.72,0.58,-w*0.06,0.38,-d*0.50);
      box(g,shopMats.brass,w*0.58,0.05,0.62,-w*0.06,0.76,-d*0.50);
      box(g,shopMats.fabric[seed%8],0.42,0.58,0.34,-w*0.20,1.08,-d*0.50);
      box(g,shopMats.fabric[(seed+2)%8],0.34,0.38,0.30,w*0.06,0.98,-d*0.50);
      box(g,m.ledStrip,0.12,2.8,0.08,w*0.36,1.76,-d*0.42);
    }else if(k===1){
      // Tiered warm-lit travertine/walnut & brushed-brass luxury boutique display pedestals + glass vitrine hoods (08.jpg & flagship bays!)
      const baseM=theme==="warm-marble-flagship"?m.atriumWall:shopMats.walnut;
      box(g,baseM,w*0.62,0.72,0.62,0,0.38,-d*0.50);
      box(g,shopMats.brass,w*0.64,0.05,0.66,0,0.76,-d*0.50);
      for(const [ox,pw,ph,fc] of [[-w*0.20,0.52,0.44,1],[0,0.48,0.62,3],[w*0.20,0.44,0.34,5]]){
        box(g,m.atriumWall,pw,ph,0.38,ox,0.78+ph*0.5,-d*0.50);
        box(g,shopMats.brass,pw+0.04,0.03,0.42,ox,0.79+ph,-d*0.50);
        // Sculptural luxury handbag/bottle piece with brushed-brass handle/cap inside glass cloche
        box(g,shopMats.fabric[(seed+fc)%8],pw*0.54,0.22,0.16,ox,0.91+ph,-d*0.50);
        box(g,shopMats.brass,pw*0.28,0.08,0.04,ox,1.06+ph,-d*0.50);
        box(g,m.shopGlass,pw*0.92,0.38,0.34,ox,1.00+ph,-d*0.50);
      }
      for(const s of [-1,1]) box(g,m.ledStrip,0.08,2.6,0.06,s*w*0.44,1.68,-d*0.72);
    }else if(k===2){
      // Museum glass vitrine pedestals with glowing tops (warm cream bases for champagne-gallery; dark charcoal for jewelry/horology!)
      const pedM=theme==="champagne-gallery"?m.atriumWall:shopMats.charcoal;
      for(const s of [-1,0,1]){
        box(g,pedM,0.68,0.96,0.52,s*w*0.28,0.50,-d*0.50);
        box(g,shopMats.brass,0.70,0.04,0.54,s*w*0.28,1.00,-d*0.50);
        // Sculptural luxury bottle/objet cluster inside museum glass hood (brass cap + stepped riser)
        box(g,shopMats.fabric[(seed+s+4)%8],0.18,0.22,0.16,s*w*0.28-0.08,1.13,-d*0.50);
        box(g,shopMats.brass,0.08,0.07,0.08,s*w*0.28-0.08,1.27,-d*0.50);
        box(g,shopMats.fabric[(seed+s+6)%8],0.14,0.15,0.14,s*w*0.28+0.11,1.10,-d*0.50);
        box(g,shopMats.brass,0.06,0.06,0.06,s*w*0.28+0.11,1.20,-d*0.50);
        box(g,m.shopGlass,0.64,0.48,0.48,s*w*0.28,1.26,-d*0.50);
        box(g,m.ledStrip,0.54,0.03,0.40,s*w*0.28,1.50,-d*0.50);
      }
    }else if(k===3){
      // Tailored fashion boutique: framed brass garment rack + colorful display table
      box(g,shopMats.walnut,w*0.36,0.72,0.58,-w*0.18,0.38,-d*0.52);
      for(let i=0;i<3;i++) box(g,shopMats.fabric[(seed+i)%8],w*0.09,0.12,0.34,-w*0.28+i*w*0.10,0.80,-d*0.52);
      box(g,shopMats.brass,0.04,1.65,0.04,w*0.08,0.85,-d*0.52);
      box(g,shopMats.brass,0.04,1.65,0.04,w*0.36,0.85,-d*0.52);
      box(g,shopMats.brass,w*0.28,0.04,0.04,w*0.22,1.66,-d*0.52);
      for(let i=0;i<4;i++) box(g,shopMats.fabric[(seed+i+2)%8],0.09,0.95,0.32,w*0.12+i*w*0.065,1.14,-d*0.52);
    }else{
      // Stepped colorful boutique display island + backlit vertical glow frames
      box(g,shopMats.cream,w*0.64,0.86,0.56,0,0.45,-d*0.52);
      box(g,shopMats.brass,w*0.66,0.05,0.60,0,0.90,-d*0.52);
      box(g,shopMats.fabric[(seed+3)%8],0.48,0.32,0.38,-w*0.14,1.08,-d*0.52);
      box(g,shopMats.fabric[(seed+5)%8],0.38,0.46,0.34,w*0.16,1.15,-d*0.52);
      for(const s of [-1,1]) box(g,m.ledStrip,0.10,2.5,0.06,s*w*0.40,1.68,-d*0.76);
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
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(-37.8),6.8,4.45,1.85,1,101,{theme:"terracotta-leather"});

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
  // Fine horizontal white strip-mosaic alcove flank walls stacked cleanly ABOVE dark granite base plinth -> ZERO flicker! (#26 / 14.jpg!)
  for(const px of [-33.05,-25.95]){
    box(base,m.stoneDarkFloor,1.00,0.28,1.76,px,0.286,17.80);
    box(base,m.stripMosaic,0.96,4.124,1.72,px,2.488,17.80);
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

  // (C) Left-center Hennessy Rd SOGO luxury display windows — each bay distinct (glowing lightbox, open door, colorful display! Zarad0X #4)
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(-22.0),6.2,4.45,2.05,0,103,{theme:"crimson-couture"});
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(-15.5),6.2,4.45,2.05,4,104,{theme:"open-cosmetics",openDoor:true});
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(-9.1),6.0,4.45,2.05,2,105,{theme:"champagne-gallery"});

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

  // (F) East-center Hennessy Rd SOGO Flagship Luxury Display Windows (02.jpg, 03.jpg, 07.jpg — ZERO repeating bay templates! Zarad0X #4)
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(11.1),6.0,4.45,2.05,4,106,{theme:"coral-festive"});
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(17.4),6.0,4.45,2.05,2,107,{theme:"emerald-jewel"});
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(23.7),6.0,4.45,2.05,3,108,{theme:"editorial-fashion",openDoor:true});
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(30.0),6.0,4.45,2.05,1,109,{theme:"obsidian-luxe",openDoor:true});
  addShopBay([-41.80,17.58],[39.69,17.92],uHen(36.3),6.0,4.45,2.05,0,110,{theme:"golden-beauty"});
  for(const px of [-25.3,-18.7,-12.3,-5.8,0.1,7.8,14.2,20.5,26.8,33.1,39.5]){
    box(base,m.whitePanel,0.44,4.52,0.52,px,2.26,17.72);
  }

  // (G) SE CORNER DOUBLE-HEIGHT (6.20 m!) TRANSPARENT GLAZED FLAGSHIP ATRIUM (Findings #9, #14, #34 & #38 / 01.jpg, 07.jpg, 16.jpg & 87° 3 m!)
  // Wide-open luminous 2-storey cream-champagne retail hall with watertight warm-lit interior core (ZERO black wall in 87°, ZERO grey wall behind SOGO in 07.jpg, ZERO sky-through-corner gap!)
  slab(base,m.soffitWarm,SE_CORNER_POLY,Y.canopyBot-0.14,0.14);
  // Warm luminous recessed ceiling downlight grid & linear coves illuminating the entire double-height SE hall (07.jpg!)
  for(const lx of [41.5,43.5,45.5,47.5]) for(const lz of [13.2,15.2,17.0]){
    tube(base,m.lobbyGlow,lx,Y.canopyBot-0.16,lz,0.22,0.04,0.22,10);
  }
  for(const u of [-4.0,-2.0,0.0,1.8]) for(const t of [-1.2,-3.0]){
    const [dlx,dly,dlz]=eEP1.pt(u,Y.canopyBot-0.16,t);
    tube(base,m.lobbyGlow,dlx,dly,dlz,0.22,0.04,0.22,10);
  }
  // Ground-floor red entrance carpets leading in from BOTH Hennessy SE and East Point SE doorways
  box(base,m.redCarpet,3.8,0.04,5.4,44.6,0.16,14.8);
  const [crx,cry,crz]=eEP1.pt(-2.2,0.16,-2.3);
  box(base,m.redCarpet,3.4,0.04,4.2,crx,cry,crz,eEP1.r);
  // Open 1/F Mezzanine Balcony Slab (y = 3.35 m) finished in warm self-lit cream-ivory (`m.atriumWall`) with clear glass balustrade & warm LED cove (07.jpg!)
  box(base,m.atriumWall,8.4,0.22,3.4,43.8,3.42,13.4);
  box(base,m.ledStrip,8.2,0.06,0.14,43.8,3.28,15.05);
  box(base,m.shopGlass,8.2,1.05,0.04,43.8,4.05,15.08);
  box(base,m.steelMat,8.2,0.06,0.08,43.8,4.58,15.08);
  // Bright warm-lit `m.atriumWall` west return wall at Hennessy SE left edge (x = 39.72 — eliminates dark left shadow in 07.jpg!)
  box(base,m.atriumWall,0.24,6.0,6.4,39.74,3.14,14.68);
  box(base,m.ledStrip,0.06,5.6,0.10,39.88,3.14,15.80);
  // Solid 2-storey warm self-lit Hennessy SE back wall (x = 39.50..47.90, z = 11.48 -> wide open behind entire SOGO doorway, spatial ray #1 = 8.76 m!)
  box(base,m.atriumWall,8.5,6.0,0.44,43.75,3.14,11.48);
  // Corner structural pier tucked cleanly right behind SE 45° chamfer poster box (m.atriumWall so it glows warm cream!)
  const [corPierX,corPierY,corPierZ]=eSE.pt(0,3.14,-0.55);
  box(base,m.atriumWall,2.35,6.0,1.25,corPierX,corPierY,corPierZ,eSE.r);
  // Recessed luminous corner showcase core connecting right end of Hennessy back wall (47.80, 11.48) to SE chamfer pier (49.85, 16.30)
  // Stays strictly to the RIGHT of the Hennessy SE doorway sightline (NEVER blocks behind 'SOGO' in 07.jpg!) while keeping corner 100% watertight (0 gaps!)
  {
    const eCor=edge([47.80,11.48],[49.85,16.30]);
    eCor.panel(base,m.atriumWall,0,3.14,0,eCor.w+0.35,6.0,0.40);
    for(const s of [-1,1]){
      eCor.panel(base,m.ledStrip,s*2.18,3.14,0.23,0.08,5.6,0.05);
      eCor.panel(base,m.ledStrip,s*2.18,3.14,-0.23,0.08,5.6,0.05);
    }
    const [cp1x,cp1y,cp1z]=eCor.pt(0,1.72,0.24);
    const [cp2x,cp2y,cp2z]=eCor.pt(0,4.82,0.24);
    addPlane(base,SHOP_BACKS[1],4.1,3.0,cp1x,cp1y,cp1z,eCor.r);
    addPlane(base,SHOP_BACKS[2],4.1,2.6,cp2x,cp2y,cp2z,eCor.r);
    const [ce1x,ce1y,ce1z]=eCor.pt(0,1.72,-0.24);
    const [ce2x,ce2y,ce2z]=eCor.pt(0,4.82,-0.24);
    addPlane(base,SHOP_BACKS[1],4.1,3.0,ce1x,ce1y,ce1z,eCor.r+pi);
    addPlane(base,SHOP_BACKS[2],4.1,2.6,ce2x,ce2y,ce2z,eCor.r+pi);
  }
  // Luminous East Point SE back wall (t = -4.72, u = -2.85..+2.66 -> never sticks forward into Hennessy atrium! Spatial ray #2 at u = -1.07 hits at 7.04 m!)
  const [epBackX,epBackY,epBackZ]=eEP1.pt(-0.10,3.14,-4.72);
  box(base,m.atriumWall,5.60,6.0,0.44,epBackX,epBackY,epBackZ,eEP1.r);
  // Bright warm-lit north return gallery wall closing SE atrium cleanly at u = +2.54 (north face 2.66 clear of botanical-parfum 2.70 -> ZERO flicker, ZERO black wall in 87°! #38!)
  {
    const [n0x,,n0z]=eEP1.pt(2.54,0,-4.76);
    const [n1x,,n1z]=eEP1.pt(2.54,0,0.04);
    const eNorthRet=edge([n0x,n0z],[n1x,n1z]);
    eNorthRet.panel(base,m.atriumWall,0,3.14,0,eNorthRet.w+0.15,6.0,0.24);
    // Warm illuminated vitrine panel & flanking vertical golden LED coves facing South (+t) into the East Point SE atrium (visible right side of 87° 3 m!)
    const [nr1x,nr1y,nr1z]=eNorthRet.pt(0,1.72,0.16);
    const [nr2x,nr2y,nr2z]=eNorthRet.pt(0,4.82,0.16);
    addPlane(base,SHOP_BACKS[0],3.8,3.0,nr1x,nr1y,nr1z,eNorthRet.r);
    addPlane(base,SHOP_BACKS[2],3.8,2.6,nr2x,nr2y,nr2z,eNorthRet.r);
    eNorthRet.panel(base,m.ledStrip,-2.05,3.14,0.16,0.08,5.6,0.05);
    eNorthRet.panel(base,m.ledStrip, 2.05,3.14,0.16,0.08,5.6,0.05);
  }
  // Deep backlit 2-storey luxury cosmetics & handbag galleries mounted cleanly on the luminous interior core!
  addPlane(base,SHOP_BACKS[0],8.0,3.1,43.8,1.72,11.74,0);
  addPlane(base,SHOP_BACKS[2],8.0,2.7,43.8,4.82,11.74,0);
  const [epF1x,epF1y,epF1z]=eEP1.pt(-0.18,1.72,-4.45);
  const [epF2x,epF2y,epF2z]=eEP1.pt(-0.18,4.82,-4.45);
  addPlane(base,SHOP_BACKS[1],5.2,3.1,epF1x,epF1y,epF1z,eEP1.r);
  addPlane(base,SHOP_BACKS[2],5.2,2.7,epF2x,epF2y,epF2z,eEP1.r);
  // Sleek warm champagne-cream & brass illuminated cosmetics islands recessed deeper inside SE atrium (#43 — wide open unobstructed entry path in 07.jpg!)
  box(base,m.atriumWall,2.5,0.84,0.72,44.4,0.58,12.22);
  box(base,shopMats.brass,2.6,0.05,0.76,44.4,1.02,12.22);
  box(base,m.ledStrip,2.3,0.04,0.56,44.4,1.06,12.22);
  const [islX,islY,islZ]=eEP1.pt(-0.4,0.60,-2.6);
  box(base,m.atriumWall,3.2,0.88,1.00,islX,islY,islZ,eEP1.r);
  box(base,shopMats.brass,3.3,0.05,1.05,islX,1.06,islZ,eEP1.r);
  box(base,m.ledStrip,2.8,0.04,0.80,islX,1.10,islZ,eEP1.r);
  // Double-height frameless glass curtain walls + brushed stainless portal frame, ground-floor entrance door stiles & handles (#43 / 07.jpg!)
  for(const u of [-4.88,-1.88,1.88,4.88]){
    const [gx,gy,gz]=eH_SE.pt(u,Y.canopyBot*0.5,-0.02);
    box(base,m.steelMat,0.12,Y.canopyBot-0.12,0.16,gx,gy,gz,eH_SE.r);
  }
  const [ghlX,ghlY,ghlZ]=eH_SE.pt(-3.38,Y.canopyBot*0.5,-0.02);
  const [ghrX,ghrY,ghrZ]=eH_SE.pt( 3.38,Y.canopyBot*0.5,-0.02);
  const [ghtX,ghtY,ghtZ]=eH_SE.pt( 0.0,4.82,-0.02);
  box(base,m.shopGlass,3.04,Y.canopyBot-0.16,0.04,ghlX,ghlY,ghlZ,eH_SE.r);
  box(base,m.shopGlass,3.04,Y.canopyBot-0.16,0.04,ghrX,ghrY,ghrZ,eH_SE.r);
  box(base,m.shopGlass,3.80,2.78,0.04,ghtX,ghtY,ghtZ,eH_SE.r);
  // Brushed stainless transom bars (y = 3.42 m holding 'SOGO' + y = 2.68 m ground-floor door portal header & sidelight transoms, 07.jpg!)
  box(base,m.steelMat,4.0,0.12,0.16,44.63,3.42,17.92);
  for(const u of [-3.38,0.0,3.38]){
    const [tx,ty,tz]=eH_SE.pt(u,2.68,-0.02);
    box(base,m.steelMat,u===0?3.88:3.04,0.09,0.14,tx,ty,tz,eH_SE.r);
  }
  // Ground-floor double glass entrance portal side-leaves + framed open swinging glass doors with brushed stainless rails & pull handles (#43 / 07.jpg!)
  for(const sx of [-1,1]){
    const leafX=44.63+sx*1.46;
    box(base,m.shopGlass,0.82,2.50,0.04,leafX,1.40,17.92);
    box(base,m.steelMat,0.84,0.10,0.08,leafX,0.20,17.92); // bottom stainless kickplate rail
    box(base,m.steelMat,0.84,0.07,0.08,leafX,2.62,17.92); // top stainless patch rail
    box(base,m.steelMat,0.06,2.52,0.08,44.63+sx*1.04,1.40,17.92); // inner door-leaf stile framing open red-carpet entry!
    // Open swinging inner glass door leaf + gleaming vertical tubular stainless pull handle
    box(base,m.shopGlass,0.04,2.46,0.88,44.63+sx*1.04,1.38,17.46);
    box(base,m.steelMat,0.06,0.10,0.88,44.63+sx*1.04,0.20,17.46);
    tube(base,m.steelMat,44.63+sx*0.97,1.22,17.16,0.022,0.96,0.022,8);
  }
  emit(base,m.sogoBlue,geoLetters,44.63,3.86,17.98,0.38,0.38,0.38,0); // 3D blue SOGO on Hennessy SE door transom (07.jpg!)

  for(const u of [-7.6,-5.2,-0.92,0.9,2.68]){
    const [gx,gy,gz]=eEP1.pt(u,Y.canopyBot*0.5,-0.02);
    box(base,m.steelMat,0.12,Y.canopyBot-0.12,0.16,gx,gy,gz,eEP1.r);
  }
  const [gelX,gelY,gelZ]=eEP1.pt(-6.40,Y.canopyBot*0.5,-0.02);
  const [gerX,gerY,gerZ]=eEP1.pt( 0.88,Y.canopyBot*0.5,-0.02);
  const [getX,getY,getZ]=eEP1.pt(-3.06,4.82,-0.02);
  box(base,m.shopGlass,2.5,Y.canopyBot-0.16,0.04,gelX,gelY,gelZ,eEP1.r);
  box(base,m.shopGlass,3.62,Y.canopyBot-0.16,0.04,gerX,gerY,gerZ,eEP1.r);
  box(base,m.shopGlass,4.35,2.78,0.04,getX,getY,getZ,eEP1.r);
  const [etbX,etbY,etbZ]=eEP1.pt(-3.1,3.42,-0.02);
  box(base,m.steelMat,4.2,0.12,0.16,etbX,etbY,etbZ,eEP1.r);
  const [eslX,eslY,eslZ]=eEP1.pt(-3.1,3.86,0.06);
  emit(base,m.sogoBlue,geoLetters,eslX,eslY,eslZ,0.38,0.38,0.38,eEP1.r); // 3D blue SOGO on East Point SE transom (16.jpg!)

  // =========================================================================
  // 7. EAST POINT ROAD (+X) GROUND ENTRANCES & NE 1.5-STOREY BLACK GRANITE BOUTIQUE (Findings #3, #7, #21)
  // =========================================================================
  // (A) Recessed boutique bay immediately north of SE entrance (below micro-mosaic wall & 2 subtle reveals)
  addShopBay([51.38,15.51],[46.65,-0.50],5.4,5.4,4.45,2.0,1,201,{frameMat:m.bronzeDark,plinthMat:m.graniteWarm,theme:"botanical-parfum"});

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
  addShopBay([46.65,-0.50],[41.50,-17.97],2.45,3.85,4.24,1.90,2,203,{frameMat:m.bronzeDark,plinthMat:m.graniteBlack,theme:"horology-dark"});
  addShopBay([46.65,-0.50],[41.50,-17.97],6.95,3.75,4.24,1.90,1,204,{frameMat:m.bronzeDark,plinthMat:m.graniteBlack,theme:"terracotta-leather"});

  // =========================================================================
  // 8. LOCKHART ROAD (-Z) NORTH ELEVATION & ENCLOSED WEST-FACING MTR EXIT D1 LIFT PAVILION
  //    Findings #3, #6, #10, #11, #21 (06.jpg, 08.jpg, 12.jpg, 13.jpg, 19.jpg)
  // =========================================================================
  const uLoc=x=>((41.50-42.10)*0.5)-x;

  // (A) NE Black Granite 1.5-Storey Boutique return onto Lockhart Rd (y = 0..6.20 m ONLY, 12.jpg — ZERO fake 2/F windows!)
  box(base,m.graniteBlack,11.2,1.95,0.44,36.0,5.25,-18.06);
  for(const [px,pw] of [[41.1,0.95],[36.1,0.55],[31.0,0.85]]) box(base,m.graniteBlack,pw,4.28,0.46,px,2.14,-18.06);
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(38.6),4.3,4.24,1.90,2,301,{frameMat:m.bronzeDark,plinthMat:m.graniteBlack,theme:"emerald-jewel"});
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(33.6),4.3,4.24,1.90,0,310,{frameMat:m.bronzeDark,plinthMat:m.graniteBlack,theme:"editorial-fashion"});

  // (B) Deep Dark Warm-Grey Veined Polished Marble Luxury Flagship Storefront (x = +11.6..+21.5, Finding #21 / 08.jpg!)
  box(base,m.darkMarble,10.2,1.45,0.44,16.5,4.58,-18.14);
  box(base,m.ledStrip,9.8,0.08,0.14,16.5,5.32,-18.38);
  box(base,m.ledStrip,9.6,0.07,0.14,16.5,3.86,-18.38);
  for(const px of [11.9,21.1]) box(base,m.darkMarble,0.95,3.88,0.46,px,1.94,-18.14);
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(16.5),8.2,3.84,2.10,1,302,{frameMat:m.bronzeDark,plinthMat:m.darkMarble,theme:"warm-marble-flagship"});

  // (C) SOGO Lockhart Rd Central Entrance (x = -4.5..+1.5) — DELETED fabricated '銅鑼灣站 D1' sign (Finding #11 / 13.jpg!)
  box(base,m.soffitWarm,5.8,0.12,4.2,-1.5,4.35,-16.2);
  box(base,m.redCarpet,4.2,0.04,3.8,-1.5,0.16,-16.2);
  addPlane(base,SHOP_BACKS[0],5.6,4.1,-1.5,2.20,-14.68,pi);
  box(base,m.steelMat,5.8,0.14,0.16,-1.5,3.62,-18.16);
  for(const gx of [-3.6,0.6]) box(base,m.shopGlass,1.4,3.45,0.04,gx,1.88,-18.16);

  // (D) Remaining Lockhart Rd Varied Luxury Storefronts, Fire Escape & Service Shutters
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(28.0),4.6,4.28,1.90,4,303,{theme:"coral-festive"});
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(6.5),8.6,4.28,1.95,3,304,{theme:"crimson-couture"});
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(-9.2),8.4,4.28,1.95,0,305,{theme:"open-cosmetics",openDoor:true});
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(-18.2),8.2,4.28,1.95,4,306,{theme:"atelier-vitrine"});
  addShopBay([41.50,-17.97],[-42.10,-18.24],uLoc(-26.6),7.2,4.28,1.95,2,307,{theme:"botanical-parfum"});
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
  // Open-front warmly lit lift cabin chamber cleanly visible THROUGH BOTH twin clear lift door windows! (x = 22.06..23.18 -> realistic 1.12 m cabin depth matching 06.jpg & spatial ray 6.68 m!)
  box(base,m.steelMat,0.10,3.20,1.68,Lx0+1.22,1.84,Lcz);
  for(const sz of [Lcz-0.84,Lcz+0.84]) box(base,m.steelMirror,1.15,3.20,0.08,Lx0+0.64,1.84,sz);
  box(base,m.lobbyGlow,1.10,0.10,1.62,Lx0+0.64,3.30,Lcz);
  // Bright warm-white illuminated MTR lift cabin interior clearly visible through glossy dark-framed twin door windows! (#35 / 06.jpg & 08.jpg)
  // Warm ceiling downlight panel inside cabin + 3D tubular stainless handrail (y = 1.04, well below spatial ray #6 at y = 1.40!)
  box(base,m.ledStrip,0.92,0.08,1.38,Lx0+0.62,2.42,Lcz);
  beam(base,m.steelMat,[Lx0+0.92,1.04,Lcz-0.64],[Lx0+0.92,1.04,Lcz+0.64],0.032);
  for(const hz of [Lcz-0.52,Lcz+0.52]) box(base,m.steelMat,0.22,0.03,0.03,Lx0+1.03,1.04,hz);
  const liftInteriorMat=canvasMat(256,256,(c,w,h)=>{
    // Luminous warm champagne-white backlit cabin depth contrasting sharply against the cool silver stainless exterior doors!
    fitGrad(c,w,h,"#fff9ea","#c8b9a4");
    spotWash(c,w*.5,32,145,"rgba(255,253,242,0.98)");
    // Brilliant glowing recessed warm-white cabin ceiling light fixture at top
    c.fillStyle="#ffffff";c.fillRect(16,6,w-32,26);
    c.fillStyle="#fff2cc";c.fillRect(12,32,w-24,10);
    // Warm cream-champagne illuminated brushed stainless cabin back panels with crisp dark architectural seams & recessed alcove depth
    for(const sx of [78,178]){
      c.fillStyle="rgba(48,40,34,0.62)";c.fillRect(sx,38,4,h-76);
      c.fillStyle="rgba(255,250,238,0.65)";c.fillRect(sx+4,38,2,h-76);
    }
    // Center glossy mirror-panel reflection strip & subtle illuminated amber floor indicator above rear transom
    const mg=c.createLinearGradient(84,48,174,178);
    mg.addColorStop(0,"rgba(255,248,228,0.72)");mg.addColorStop(0.5,"rgba(218,200,172,0.38)");mg.addColorStop(1,"rgba(255,246,220,0.64)");
    c.fillStyle=mg;c.fillRect(86,46,86,122);
    c.strokeStyle="rgba(82,70,58,0.45)";c.lineWidth=2;c.strokeRect(86,46,86,122);
    // Subtle brushed stainless side panel & slender control-strip recess with fine LED indicator line (no big cartoon dots!)
    c.fillStyle="#70747a";c.fillRect(198,84,18,100);
    c.fillStyle="#c8ccd2";c.fillRect(201,88,12,92);
    c.fillStyle="#ffd87a";c.fillRect(204,96,6,8);
    // Deep dark cabin floor recess & baseboard shadow for unmistakable interior depth behind clear glass
    c.fillStyle="#242830";c.fillRect(0,214,w,42);
    c.fillStyle="#4e545e";c.fillRect(0,208,w,6);
  },{rough:.24,metal:.12,dayGlow:.92,nightGlow:1.55});
  addPlane(base,liftInteriorMat,1.58,2.85,Lx0+1.14,1.68,Lcz,-pi*0.5);
  // Brushed stainless twin lift doors with dark-gasketed clear reflective glass viewing windows revealing luminous warm lift cabin! (#35 / 06.jpg!)
  for(const dz of [-0.34,0.34]){
    // Top, bottom & vertical stainless door stiles framing clear glass viewing window
    box(base,m.steelMat,0.08,0.86,0.56,Lx0+0.06,0.62,Lcz+dz);
    box(base,m.steelMat,0.08,0.30,0.56,Lx0+0.06,2.44,Lcz+dz);
    box(base,m.steelMat,0.08,1.28,0.09,Lx0+0.06,1.66,Lcz+dz-0.235);
    box(base,m.steelMat,0.08,1.28,0.09,Lx0+0.06,1.66,Lcz+dz+0.235);
    // Crisp dark anodized rubber window gasket frame separating clear glass pane from brushed stainless door stiles!
    box(base,m.bronzeDark,0.092,0.032,0.40,Lx0+0.056,2.285,Lcz+dz);
    box(base,m.bronzeDark,0.092,0.032,0.40,Lx0+0.056,1.035,Lcz+dz);
    box(base,m.bronzeDark,0.092,1.28,0.028,Lx0+0.056,1.66,Lcz+dz-0.186);
    box(base,m.bronzeDark,0.092,1.28,0.028,Lx0+0.056,1.66,Lcz+dz+0.186);
    // Glossy clear reflective tempered window pane (`m.liftWindowGlass` with diagonal sky reflection streaks!)
    box(base,m.liftWindowGlass,0.025,1.22,0.345,Lx0+0.058,1.66,Lcz+dz);
  }
  box(base,m.bronzeDark,0.10,2.42,0.03,Lx0+0.03,1.42,Lcz);
  // Horizontal brushed-stainless ventilation louver bars flanking the black '銅鑼灣站' bar under canopy (06.jpg & 08.jpg!)
  for(const lz of [Lz1+0.42,Lz0-0.42]){
    box(base,m.innerDark,0.06,1.02,0.72,Lx0+0.04,3.34,lz);
    for(let row=0;row<6;row++){
      box(base,m.steelMat,0.10,0.08,0.72,Lx0+0.01,2.92+row*0.165,lz);
    }
  }
  // Upper brushed stainless steel fascia box & horizontal louver transom right above curved canopy (06.jpg!)
  box(base,m.steelMat,3.52,1.50,2.82,Lcx,4.68,Lcz);
  for(let row=0;row<3;row++){
    box(base,m.bronzeDark,0.05,0.035,2.62,Lx0-0.02,3.98+row*0.12,Lcz);
  }

  // Rebuilt smooth curved brushed-stainless canopy with integrated horizontal louvers (sogoMtrLiftCanopy)
  const geoMtrCanopy=window.sogoMtrLiftCanopy(T);
  const mtrCanopyMesh=new T.Mesh(geoMtrCanopy,m.steelMat);
  mtrCanopyMesh.position.set(Lx0,3.82,Lcz);
  mtrCanopyMesh.rotation.y=-pi*0.5;
  mtrCanopyMesh.scale.set(0.60,1.0,1.0);
  base.add(mtrCanopyMesh);

  // Zarad0X #5: Crisp glossy WHITE backlit acrylic lightbox with burgundy-red HK MTR `)-(` roundel on left (06.jpg 2025-01 & 08.jpg!)
  const mtrRoundelPlateMat=canvasMat(256,112,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,"#e2e6ec");g.addColorStop(0.5,"#eef1f5");g.addColorStop(1,"#d8dde4");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle="#7c848e";c.lineWidth=5;c.strokeRect(2,2,w-4,h-4);
    drawMtrRoundel(c,w*.20,h*.50,37);
  },{rough:.22,metal:.06,dayGlow:.14,nightGlow:1.20});
  addSign(base,mtrRoundelPlateMat,2.62,1.10,Lx0-0.06,4.92,Lcz,-pi*0.5,0.06);
  addSign(base,mtrRoundelPlateMat,3.12,1.10,Lcx,4.92,Lz1-0.06,pi,0.06);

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
