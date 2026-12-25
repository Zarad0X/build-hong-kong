// Close-up architectural details, Blender 5.2.6 sculpted assets, 2020 caged vent shafts,
// deep recessed entrances & pass-through lobbies, photorealistic HK shopfronts & shutters,
// asymmetrical tropical courtyard planting, King's Road pedestrian footbridge, hanging lightboxes,
// and street furniture for Monster Building (益昌大廈・怪獸大廈). Loaded ONLY in mapExterior & viewer.
window.monsterBldgDetails=(kit,R)=>{
  const {T,hk,pi,mat,metal,box,tube,beam,body,base,roof,ground}=kit;
  const {
    Y,CORNER,DOME_POS,VENT_POS,bayCanopySlots,laundrySlots,isViewer,ymSlopeY,
    kingWhite,parapetCol,concreteSlab,darkConcrete,podiumStucco,bayPeach,
    ventMint,awningTeal,awningGreen,aluFrame,darkMetal,rustMetal,canopyMetal,canopyGreen,
    steelPipe,acBoxMat,acWhiteMat,acRustMat,eastRedSign,curbMat,shopGlass,innerDark,
    arabicaWhite,arcadeCeil,arcadeLight,winNiche,zebraYellow,GLSL_NOISE,LOCAL_N
  }=R;

  const nightSignMats=[];
  function signPlate(group,w,h,x,y,z,ry,paint,emissiveInt=0.22,cw=1024,ch=256){
    const map=hk.canvas(cw,ch,paint);
    const m=new T.MeshStandardMaterial({
      map,roughness:0.44,metalness:0.06,
      emissive:0xffffff,emissiveMap:map,emissiveIntensity:emissiveInt
    });
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);
    mesh.rotation.y=ry;
    group.add(mesh);
    nightSignMats.push({m,day:emissiveInt,night:Math.min(1.35,emissiveInt*2.2+0.35)});
    return m;
  }

  // =========================================================================
  // 0. PHOTOREALISTIC SHOPFRONT, TERRAZZO, METALLIC SHUTTER, WIRE-MESH & LOBBY MATERIALS
  // =========================================================================

  // Isotropic speckled HK terrazzo / granite pilaster finish (128x512 aspect-matched -> ZERO vertical wood-grain stretching!)
  const pierMap=hk.canvas(128,512,(c,W,H)=>{
    c.fillStyle="#a8a298"; c.fillRect(0,0,W,H);
    const r=hk.rng(7205);
    // Crisp angular terrazzo granite stone aggregate specks (circular/square isotropic chips!)
    for(let i=0;i<5200;i++){
      const pick=r();
      const col=pick<0.30?"rgba(68,64,60,0.58)":pick<0.62?"rgba(196,190,180,0.58)":pick<0.85?"rgba(134,128,120,0.55)":"rgba(222,216,204,0.55)";
      const sz=1.5+r()*2.8;
      c.fillStyle=col;
      c.fillRect(r()*W,r()*H,sz,sz);
    }
    // Subtle stone cladding course joints every 0.45 m
    c.strokeStyle="rgba(60,56,50,0.28)"; c.lineWidth=1.5;
    for(let y=85;y<H;y+=85){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); }
    // Pavement splash grime near bottom skirt
    const g=c.createLinearGradient(0,H*0.72,0,H);
    g.addColorStop(0,"rgba(36,32,26,0)"); g.addColorStop(1,"rgba(32,28,22,0.44)");
    c.fillStyle=g; c.fillRect(0,H*0.72,W,H*0.28);
  });
  const pierTerrazzoMat=new T.MeshStandardMaterial({
    color:0xffffff,map:pierMap,bumpMap:pierMap,bumpScale:0.015,roughness:0.56,metalness:0.06
  });

  // High-detail METALLIC corrugated Hong Kong roller shutter (捲閘) with bumpMap relief, specular sheen & lock bar
  function makeShutterMat(baseHex,ribDark,ribLight,seed){
    const r=hk.rng(seed);
    const map=hk.canvas(512,512,(c,W,H)=>{
      c.fillStyle=baseHex; c.fillRect(0,0,W,H);
      for(let y=0;y<H;y+=12){
        const sg=c.createLinearGradient(0,y,0,y+12);
        sg.addColorStop(0.0,ribLight);
        sg.addColorStop(0.35,baseHex);
        sg.addColorStop(0.75,ribDark);
        sg.addColorStop(1.0,"rgba(14,16,18,0.68)");
        c.fillStyle=sg; c.fillRect(0,y,W,12);
      }
      // Subtle vertical galvanized wear streaks & bottom street grease patina
      for(let i=0;i<36;i++){
        c.fillStyle=`rgba(24,26,28,${(0.04+r()*0.09).toFixed(2)})`;
        c.fillRect(r()*W,0,4+r()*16,H);
      }
      const g=c.createLinearGradient(0,H*0.76,0,H);
      g.addColorStop(0,"rgba(28,24,18,0)"); g.addColorStop(1,"rgba(34,26,18,0.46)");
      c.fillStyle=g; c.fillRect(0,H*0.76,W,H*0.24);
      // Heavy bottom steel T-bar, twin pull handles & central lock cylinder
      c.fillStyle="#22262a"; c.fillRect(0,H-22,W,22);
      c.fillStyle="#6c747c"; c.fillRect(0,H-24,W,4);
      c.fillStyle="#525a62"; c.fillRect(W*0.18,H-42,40,16); c.fillRect(W*0.74,H-42,40,16);
      c.fillStyle="#121416"; c.fillRect(W*0.46,H-56,42,14);
    });
    const bump=hk.canvas(256,256,(c,W,H)=>{
      c.fillStyle="#808080"; c.fillRect(0,0,W,H);
      for(let y=0;y<H;y+=6){
        c.fillStyle="#e8e8e8"; c.fillRect(0,y,W,2);
        c.fillStyle="#282828"; c.fillRect(0,y+4,W,2);
      }
    });
    const m=new T.MeshStandardMaterial({
      color:0xffffff,map,bumpMap:bump,bumpScale:0.048,roughness:0.34,metalness:0.68
    });
    hk.satin(m,0.22);
    return m;
  }
  const shutterMat=makeShutterMat("#8a9096","rgba(24,28,32,0.52)","rgba(232,238,244,0.42)",501);
  const shutterBlueMat=makeShutterMat("#21546a","rgba(10,24,34,0.58)","rgba(112,172,194,0.34)",502);

  // SMOOTH PLAIN weathered matte grey cement fiberboard access panels for 2020 East Courtyard vent shafts (04_podium_2020.jpg!)
  // ZERO dark brick/stacked-stone pattern — authentic flat smooth grey cement board with corner bolts & taped A4 notices!
  function makeVentPanelMat(withNotices,seed){
    const r=hk.rng(seed);
    const map=hk.canvas(256,192,(c,W,H)=>{
      c.fillStyle="#787c7e"; c.fillRect(0,0,W,H);
      // Smooth fine micro-grain cement fiberboard patina & soft damp blotches (NO rectangular blocks!)
      for(let i=0;i<60;i++){
        const rx=r()*W, ry=r()*H, rad=14+r()*42;
        const g=c.createRadialGradient(rx,ry,2,rx,ry,rad);
        const dark=r()<0.55;
        g.addColorStop(0,dark?"rgba(58,60,62,0.12)":"rgba(156,158,156,0.11)");
        g.addColorStop(1,"rgba(120,124,126,0)");
        c.fillStyle=g; c.fillRect(rx-rad,ry-rad,rad*2,rad*2);
      }
      for(let i=0;i<3200;i++){
        const v=104+Math.floor(r()*36);
        c.fillStyle=`rgba(${v},${v+1},${v+2},0.30)`;
        c.fillRect(r()*W,r()*H,1.5,1.5);
      }
      // Subtle weathered grey perimeter border & steel corner bolts
      c.strokeStyle="rgba(64,66,68,0.65)"; c.lineWidth=4; c.strokeRect(2,2,W-4,H-4);
      c.fillStyle="#424648";
      for(const [bx,by] of [[10,10],[W-10,10],[10,H-10],[W-10,H-10]]){
        c.beginPath(); c.arc(bx,by,3,0,Math.PI*2); c.fill();
      }
      if(withNotices){
        // Two authentic irregular weathered white & pale-yellow A4 paper notices taped onto RIGHT grey cement panel (04_podium_2020.jpg!)
        c.save(); c.translate(W*0.32,H*0.24); c.rotate(-0.02);
        c.fillStyle="#e2dfd8"; c.fillRect(0,0,46,66);
        c.fillStyle="#52504c";
        for(let ly=10;ly<52;ly+=6) c.fillRect(5,ly,34,2);
        // Torn lower-right paper corner matching 04_podium_2020.jpg
        c.fillStyle="#787c7e"; c.beginPath(); c.moveTo(28,66); c.lineTo(46,48); c.lineTo(46,66); c.closePath(); c.fill();
        c.restore();
        c.save(); c.translate(W*0.56,H*0.22); c.rotate(0.015);
        c.fillStyle="#dcd48c"; c.fillRect(0,0,46,64);
        c.fillStyle="#585442";
        for(let ly=9;ly<52;ly+=6) c.fillRect(5,ly,35,2);
        c.restore();
      }
      // Faint bottom rust/damp drip tint
      const rg=c.createLinearGradient(0,H*0.76,0,H);
      rg.addColorStop(0,"rgba(76,58,40,0)"); rg.addColorStop(1,"rgba(72,56,40,0.28)");
      c.fillStyle=rg; c.fillRect(0,H*0.76,W,H*0.24);
    });
    return new T.MeshStandardMaterial({color:0xffffff,map,roughness:0.88,metalness:0.06});
  }
  const ventCementPanel=makeVentPanelMat(false,202008);
  const ventNoticePanel=makeVentPanelMat(true,202009);

  // 2020 white square-tube anti-climb steel cage & semi-transparent fine wire-mesh / weathered clear sheet (04_podium_2020.jpg!)
  const whiteCageMat=mat(0xe6e4de,.52,.22); hk.weathered(whiteCageMat,0.6,1.6);
  const wireMeshTex=hk.canvas(256,256,(c,W,H)=>{
    c.clearRect(0,0,W,H);
    // Faint dusty semi-transparent polycarbonate haze + fine galvanized wire-mesh grid!
    c.fillStyle="rgba(220,224,218,0.16)"; c.fillRect(0,0,W,H);
    c.strokeStyle="rgba(162,168,166,0.58)"; c.lineWidth=2;
    for(let x=0;x<W;x+=16){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,H); c.stroke(); }
    for(let y=0;y<H;y+=16){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); }
    // Subtle dusty water blotches on polycarbonate sheet
    const r=hk.rng(202088);
    for(let i=0;i<30;i++){
      c.fillStyle=`rgba(196,192,178,${(0.05+r()*0.09).toFixed(2)})`;
      c.fillRect(r()*W,r()*H,16+r()*42,16+r()*48);
    }
  });
  wireMeshTex.wrapT=T.RepeatWrapping; wireMeshTex.repeat.set(3,1.5);
  const wireMeshMat=new T.MeshStandardMaterial({
    color:0xffffff,map:wireMeshTex,transparent:true,opacity:0.72,roughness:0.65,metalness:0.12,side:T.DoubleSide,depthWrite:false
  });

  // REALISTIC PERSPECTIVE-DEPTH WARM-LIT HK SHOP INTERIORS (512x384, ZERO rainbow stripes, ZERO flat 2D square grids!)
  function makeShopInteriorMat(paint,dayEm=0.58,nightEm=1.35){
    const map=hk.canvas(512,384,paint);
    const m=new T.MeshStandardMaterial({
      color:0xffffff,map,roughness:0.54,metalness:0.04,
      emissive:0xffffff,emissiveMap:map,emissiveIntensity:dayEm
    });
    nightSignMats.push({m,day:dayEm,night:nightEm});
    return m;
  }

  // Helper to paint realistic 1-point perspective room box (ceiling, receding side walls, back wall & tiled floor)
  function paintPerspectiveRoom(c,W,H,{ceil="#4c4238",wallL="#8c7a62",wallR="#827058",back="#a8906e",floor="#5e564c",warmGlow="#ffe2a4"}){
    c.fillStyle=back; c.fillRect(0,0,W,H);
    const vx0=W*0.18, vx1=W*0.82, vy0=H*0.22, vy1=H*0.72;
    // Perspective ceiling
    const cg=c.createLinearGradient(0,0,0,vy0);
    cg.addColorStop(0,"#26221e"); cg.addColorStop(1,ceil);
    c.fillStyle=cg; c.beginPath(); c.moveTo(0,0); c.lineTo(W,0); c.lineTo(vx1,vy0); c.lineTo(vx0,vy0); c.closePath(); c.fill();
    // Perspective floor with receding tile lines
    const fg=c.createLinearGradient(0,vy1,0,H);
    fg.addColorStop(0,floor); fg.addColorStop(1,"#2a2622");
    c.fillStyle=fg; c.beginPath(); c.moveTo(vx0,vy1); c.lineTo(vx1,vy1); c.lineTo(W,H); c.lineTo(0,H); c.closePath(); c.fill();
    c.strokeStyle="rgba(255,255,255,0.08)"; c.lineWidth=1;
    for(let k=1;k<5;k++){
      const fy=vy1+(H-vy1)*(k/5)*(k/5);
      c.beginPath(); c.moveTo(0,fy); c.lineTo(W,fy); c.stroke();
    }
    // Left & right perspective side walls
    c.fillStyle=wallL; c.beginPath(); c.moveTo(0,0); c.lineTo(vx0,vy0); c.lineTo(vx0,vy1); c.lineTo(0,H); c.closePath(); c.fill();
    c.fillStyle=wallR; c.beginPath(); c.moveTo(W,0); c.lineTo(vx1,vy0); c.lineTo(vx1,vy1); c.lineTo(W,H); c.closePath(); c.fill();
    // Warm recessed ceiling light pools
    for(const [lx,ly,lr] of [[W*0.34,H*0.10,95],[W*0.66,H*0.10,95],[W*0.50,H*0.20,76]]){
      const lg=c.createRadialGradient(lx,ly,4,lx,ly,lr);
      lg.addColorStop(0,warmGlow); lg.addColorStop(1,"rgba(255,226,164,0)");
      c.fillStyle=lg; c.fillRect(lx-lr,ly-lr,lr*2,lr*2);
    }
    // Soft ambient vignette around glass frame perimeter
    const topV=c.createLinearGradient(0,0,0,28); topV.addColorStop(0,"rgba(12,10,8,0.52)"); topV.addColorStop(1,"rgba(12,10,8,0)");
    c.fillStyle=topV; c.fillRect(0,0,W,28);
  }

  // 1. 四季冰室 ONLY — Warm Cha Chaan Teng interior (perspective booths, pendant lamps, pastry counter, mosaic floor!)
  const shopIntChaChaanTeng=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#6a543c",wallL:"#9e8260",wallR:"#967a58",back:"#c6a472",floor:"#6c6052",warmGlow:"rgba(255,222,152,0.88)"});
    // Hanging retro brass pendant lamps
    for(const lx of [148,256,364]){
      c.fillStyle="#2a221c"; c.fillRect(lx-1,0,2,54);
      c.fillStyle="#e2b454"; c.beginPath(); c.arc(lx,60,16,Math.PI,0); c.fill();
      const lg=c.createRadialGradient(lx,66,4,lx,84,64);
      lg.addColorStop(0,"rgba(255,232,168,0.82)"); lg.addColorStop(1,"rgba(255,232,168,0)");
      c.fillStyle=lg; c.fillRect(lx-66,54,132,100);
    }
    // Back stainless milk-tea & kitchen pass-through window
    c.fillStyle="#483628"; c.fillRect(160,104,192,102);
    c.fillStyle="#f2d698"; c.fillRect(172,114,168,62);
    c.fillStyle="#787d82"; c.fillRect(160,178,192,28);
    // Perspective dark-wood dining booths & marble tabletops on left & right
    c.fillStyle="#4e3020"; c.fillRect(28,218,150,156); c.fillRect(334,218,150,156);
    c.fillStyle="#dfd4be"; c.fillRect(54,234,116,14); c.fillRect(342,234,116,14);
    // Illuminated foreground glass bakery pastry display counter
    c.fillStyle="#b8986c"; c.fillRect(198,248,116,128);
    c.fillStyle="#f6e6be"; c.fillRect(204,254,104,52);
    c.fillStyle="#c48a42";
    for(let bx=214;bx<298;bx+=18){ c.beginPath(); c.arc(bx,288,7,0,Math.PI*2); c.fill(); }
    c.fillStyle="#7c5634"; c.fillRect(204,310,104,64);
  },0.58,1.35);

  // 2. Cozy warm-lit HK neighborhood eatery / bakery / provision shop (used in courtyard under awnings -> warm golden glow!)
  const shopIntFood=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#725c42",wallL:"#a48c6c",wallR:"#9c8464",back:"#d2b480",floor:"#6a6054",warmGlow:"rgba(255,226,158,0.92)"});
    // Glowing warm menu lightbox along back wall
    c.fillStyle="#fff2cc"; c.fillRect(126,96,260,54);
    c.strokeStyle="#5c3820"; c.lineWidth=4; c.strokeRect(126,96,260,54);
    c.fillStyle="#7a3220";
    for(let mx=142;mx<372;mx+=24) c.fillRect(mx,108,10,30);
    // Warm timber service counter, steaming hot-cabinet & wooden stools
    c.fillStyle="#6c4c32"; c.fillRect(92,218,328,156);
    c.fillStyle="#d8cab0"; c.fillRect(88,210,336,14);
    c.fillStyle="#f6df9e"; c.fillRect(114,160,118,52); // Warm glass display case
    c.fillStyle="#8a9298"; c.fillRect(268,164,124,48); // Stainless tea urns & counter
  },0.68,1.42);

  // 3. Realistic HK Hardware / Renovation Showroom (93° 凱運裝修水電工程 — perspective sample panels & work desk, ZERO 2D cube grid!)
  const shopIntHardware=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#6a7076",wallL:"#8e8c84",wallR:"#84827a",back:"#b4aea2",floor:"#5c5e60",warmGlow:"rgba(244,248,255,0.90)"});
    // Overhead cool-white fluorescent strip lamps in perspective
    c.fillStyle="#f4faff"; c.fillRect(120,24,116,12); c.fillRect(276,24,116,12);
    // Sample laminate / ceramic tile display boards mounted neatly on back & perspective side walls
    const samples=["#c6baa6","#9e866a","#746658","#a8a49c","#d4cab8","#646c72"];
    for(let col=0;col<6;col++){
      c.fillStyle=samples[col];
      c.fillRect(110+col*48,106,42,88);
      c.strokeStyle="#3e4044"; c.lineWidth=2; c.strokeRect(110+col*48,106,42,88);
    }
    // Renovation consultation desk & muted white/grey paint buckets on tiled floor
    c.fillStyle="#745c44"; c.fillRect(142,238,228,132);
    c.fillStyle="#d2c6b4"; c.fillRect(136,230,240,12);
    // Cylindrical shaded white paint pails near left floor edge
    for(const [px,py] of [[52,276],[88,286],[426,274]]){
      const pg=c.createLinearGradient(px,py,px+30,py);
      pg.addColorStop(0,"#c8c6be"); pg.addColorStop(0.5,"#e6e4dc"); pg.addColorStop(1,"#84847e");
      c.fillStyle=pg; c.fillRect(px,py,30,44);
      c.fillStyle="#4e5864"; c.fillRect(px,py+12,30,8);
    }
  },0.52,1.25);

  // 4. Realistic HK Laundry & Neighborhood Shop interior (183° half-shutter & courtyard shops — ZERO rainbow hanging bars!)
  const shopIntRetail=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#788088",wallL:"#b4b2aa",wallR:"#aba8a0",back:"#ccc8be",floor:"#6c7074",warmGlow:"rgba(255,244,218,0.88)"});
    c.fillStyle="#f6fbff"; c.fillRect(118,22,120,11); c.fillRect(274,22,120,11);
    // Row of brushed stainless front-load commercial laundry machines along left & back
    for(let i=0;i<3;i++){
      const mx=118+i*74, my=176;
      c.fillStyle="#d2d6da"; c.fillRect(mx,my,64,98);
      c.strokeStyle="#6a7076"; c.lineWidth=2; c.strokeRect(mx,my,64,98);
      c.fillStyle="#3a4248"; c.beginPath(); c.arc(mx+32,my+54,20,0,Math.PI*2); c.fill();
      c.strokeStyle="#8a929a"; c.lineWidth=4; c.stroke();
    }
    // Warm oak reception counter & neat stacked white/cream folded laundry bundles on right
    c.fillStyle="#a89476"; c.fillRect(346,204,132,162);
    c.fillStyle="#e2dcd0"; c.fillRect(342,196,140,12);
    c.fillStyle="#ebe8e0"; c.fillRect(362,162,48,34); c.fillRect(416,170,44,26);
  },0.56,1.28);

  // 5. Authentic HK Estate Agency window display grid: warm recessed shop behind illuminated A4 white flat-listing sheets!
  const shopIntProperty=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#6a5e4e",wallL:"#7c6c58",wallR:"#746450",back:"#9a8668",floor:"#4e463e",warmGlow:"rgba(255,232,182,0.85)"});
    const r=hk.rng(2101);
    for(let row=0;row<4;row++) for(let col=0;col<7;col++){
      const x=20+col*69, y=38+row*76;
      c.fillStyle="#f2f0ea"; c.fillRect(x,y,56,64);
      c.fillStyle=r()<0.30?"#b83428":r()<0.65?"#c89228":"#2e5478";
      c.fillRect(x,y,56,12);
      c.fillStyle="#787c80"; c.fillRect(x+5,y+16,24,26);
      c.fillStyle="#928e86"; c.fillRect(x+32,y+18,18,4); c.fillRect(x+32,y+28,16,4); c.fillRect(x+32,y+38,17,4);
    }
  },0.54,1.30);

  // 6. % Arabica minimalist warm oak & white concrete espresso counter
  const shopIntArabica=makeShopInteriorMat((c,W,H)=>{
    c.fillStyle="#eae8e2"; c.fillRect(0,0,W,H);
    for(const lx of [96,204,312,418]){
      const lg=c.createRadialGradient(lx,36,6,lx,68,86);
      lg.addColorStop(0,"rgba(255,234,186,0.90)"); lg.addColorStop(1,"rgba(255,234,186,0)");
      c.fillStyle=lg; c.fillRect(lx-88,0,176,156);
    }
    c.fillStyle="#cba97a"; c.fillRect(28,216,W-56,162);
    c.fillStyle="#f6f4ee"; c.fillRect(28,204,W-56,16);
    c.fillStyle="#c4c9ce"; c.fillRect(184,142,120,62);
    c.fillStyle="#24282c"; c.fillRect(194,154,100,18);
    c.fillStyle="#bfa070"; c.fillRect(58,128,96,8); c.fillRect(348,128,112,8);
    c.fillStyle="#f8f8f5";
    for(let bx=66;bx<144;bx+=18) c.fillRect(bx,94,12,34);
    for(let bx=358;bx<448;bx+=18) c.fillRect(bx,94,12,34);
  },0.58,1.38);

  // 7. Bright Modern Banking Hall Interior (NCB & 大眾銀行 recessed bank entrance — marble counters, warm cove lighting!)
  const shopIntBank=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#cad4dc",wallL:"#d4d8dc",wallR:"#ccd0d6",back:"#e2e6ea",floor:"#8c9298",warmGlow:"rgba(255,250,236,0.95)"});
    c.fillStyle="#ffffff"; c.fillRect(110,24,292,14);
    c.fillStyle="#284c74"; c.fillRect(114,96,284,32);
    c.fillStyle="#f0eee8"; c.fillRect(96,222,320,148);
    c.fillStyle="#b8b4aa"; c.fillRect(92,212,328,14);
    // Glass teller security screens & glowing digital queue screen
    c.fillStyle="rgba(180,210,232,0.48)"; c.fillRect(108,142,296,70);
    c.fillStyle="#203244"; c.fillRect(334,146,54,36);
    c.fillStyle="#78e8a8"; c.fillRect(342,154,38,18);
  },0.62,1.35);

  // 8. Warm-Lit Residential Lift Lobby Interior (visible inside recessed 益昌大廈 1046 & 福昌樓 1032-1044 entrances!)
  const resLobbyIntMat=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#6a665e",wallL:"#b4a894",wallR:"#aca08c",back:"#c6baa6",floor:"#78746c",warmGlow:"rgba(255,236,192,0.92)"});
    // Twin brushed-stainless elevator doors on back wall + glowing amber floor indicator
    for(const lx of [152,268]){
      const lg=c.createLinearGradient(lx,112,lx+92,112);
      lg.addColorStop(0,"#8e949a"); lg.addColorStop(0.5,"#c2c8ce"); lg.addColorStop(1,"#7a8086");
      c.fillStyle=lg; c.fillRect(lx,112,92,162);
      c.fillStyle="#2c3034"; c.fillRect(lx+45,112,3,162);
      c.strokeStyle="#464a4e"; c.lineWidth=4; c.strokeRect(lx,112,92,162);
      c.fillStyle="#24282c"; c.fillRect(lx+28,92,36,14);
      c.fillStyle="#ffaa38"; c.fillRect(lx+36,96,20,6);
    }
    // Security guard counter & brass unit directory board on side
    c.fillStyle="#7a5838"; c.fillRect(28,224,94,140);
    c.fillStyle="#32463a"; c.fillRect(394,126,86,94);
    c.fillStyle="#e2d8b8";
    for(let ry=138;ry<206;ry+=10) c.fillRect(404,ry,66,3);
  },0.64,1.38);

  // 9. RAZOR-FLAT high-gloss glazed chestnut-brown rectangular ceramic wall tiles for Yick Fat corridor (08_yick_fat_lobby_2018.jpg!)
  // ZERO bumpMap / ZERO pillow gradient — flat smooth glazed tiles with crisp ceiling fluorescent specular reflections!
  const yfTileTex=hk.canvas(512,512,(c,W,H)=>{
    c.fillStyle="#46332b"; c.fillRect(0,0,W,H); // Crisp flat grout lines
    const r=hk.rng(8018);
    // Vertical rectangular glazed brown tiles (8 cols x 4 rows per repeat = tall flat HK lobby ceramic tiles!)
    const cols=8, rows=4, cw=W/cols, ch=H/rows;
    for(let row=0;row<rows;row++) for(let col=0;col<cols;col++){
      const d=Math.floor((r()-.5)*8); // Subtle flat tone variance per tile — NO dome gradient!
      c.fillStyle=`rgb(${108+d},${82+d},${72+d})`;
      c.fillRect(col*cw+1.5,row*ch+1.5,cw-3,ch-3);
    }
    // Sharp glazed specular reflections of overhead rectangular egg-crate ceiling fluorescents on upper flat tiles (08_yick_fat_lobby!)
    for(const rx of [68, 316]){
      c.fillStyle="rgba(255,252,246,0.28)";
      c.fillRect(rx,18,128,46);
      c.strokeStyle="rgba(165,148,136,0.38)"; c.lineWidth=1.5;
      for(let gx=rx;gx<=rx+128;gx+=16){ c.beginPath(); c.moveTo(gx,18); c.lineTo(gx,64); c.stroke(); }
      for(let gy=18;gy<=64;gy+=15){ c.beginPath(); c.moveTo(rx,gy); c.lineTo(rx+128,gy); c.stroke(); }
    }
    const sg=c.createLinearGradient(0,0,0,150);
    sg.addColorStop(0,"rgba(255,250,244,0.16)"); sg.addColorStop(1,"rgba(255,250,244,0)");
    c.fillStyle=sg; c.fillRect(0,0,W,150);
  });
  yfTileTex.wrapT=T.RepeatWrapping; yfTileTex.repeat.set(4,1.5);
  const yickFatTileMat=new T.MeshStandardMaterial({
    color:0xffffff,map:yfTileTex,roughness:0.10,metalness:0.14
  });
  hk.satin(yickFatTileMat,0.32);

  // 10. Fine speckled warm-grey glossy granite floor tiles for Yick Fat corridor (08_yick_fat_lobby_2018.jpg — NO black diamonds!)
  const yfFloorTex=hk.canvas(256,256,(c,W,H)=>{
    c.fillStyle="#b2afa8"; c.fillRect(0,0,W,H);
    const r=hk.rng(8088);
    for(let i=0;i<4200;i++){
      const v=128+Math.floor(r()*74);
      c.fillStyle=`rgba(${v},${v-2},${v-5},0.50)`;
      c.fillRect(r()*W,r()*H,1.5+r()*2,1.5+r()*2);
    }
    c.strokeStyle="rgba(86,84,80,0.42)"; c.lineWidth=2;
    for(let k=0;k<W;k+=64){
      c.beginPath(); c.moveTo(k,0); c.lineTo(k,H); c.stroke();
      c.beginPath(); c.moveTo(0,k); c.lineTo(W,k); c.stroke();
    }
  });
  yfFloorTex.wrapT=T.RepeatWrapping; yfFloorTex.repeat.set(2,6);
  const yickFatFloorMat=new T.MeshStandardMaterial({
    color:0xffffff,map:yfFloorTex,roughness:0.18,metalness:0.12
  });
  hk.satin(yickFatFloorMat,0.26);

  // 11. Gleaming BRIGHT brushed 304 stainless-steel residential mailbox bank (08_yick_fat_lobby_2018.jpg — bright silver sheen!)
  const mailboxTex=hk.canvas(1024,512,(c,W,H)=>{
    c.fillStyle="#8a9096"; c.fillRect(0,0,W,H);
    const r=hk.rng(8022);
    const cols=28, rows=10, cw=W/cols, ch=H/rows;
    for(let row=0;row<rows;row++) for(let col=0;col<cols;col++){
      const x=col*cw+1.5, y=row*ch+1.5;
      const g=c.createLinearGradient(x,y,x+cw,y+ch);
      const b=196+Math.floor(r()*36);
      g.addColorStop(0,`rgb(${Math.min(252,b+24)},${Math.min(254,b+26)},${Math.min(255,b+28)})`);
      g.addColorStop(0.45,`rgb(${b},${b+2},${b+4})`);
      g.addColorStop(1,`rgb(${b-28},${b-26},${b-22})`);
      c.fillStyle=g; c.fillRect(x,y,cw-3,ch-3);
      // Recessed dark mail slot + polished chrome door lock + white unit label
      c.fillStyle="#1c2024"; c.fillRect(x+4,y+7,cw-10,4);
      c.fillStyle="#f4f8fc"; c.fillRect(x+4,y+12,cw-10,1.5);
      c.fillStyle="#f6f4ee"; c.fillRect(x+5,y+ch-14,cw*0.42,6);
      c.fillStyle="#2e343a"; c.beginPath(); c.arc(x+cw-8,y+ch*0.66,2.8,0,Math.PI*2); c.fill();
      c.fillStyle="#eef2f6"; c.beginPath(); c.arc(x+cw-8.5,y+ch*0.64,1.3,0,Math.PI*2); c.fill();
    }
    // Soft diagonal specular reflection sheen from corridor fluorescent ceiling lights across silver doors!
    const sg=c.createLinearGradient(0,0,W*0.65,H);
    sg.addColorStop(0,"rgba(255,252,246,0.28)"); sg.addColorStop(0.35,"rgba(255,252,246,0.06)");
    sg.addColorStop(0.65,"rgba(255,252,246,0.22)"); sg.addColorStop(1,"rgba(255,252,246,0)");
    c.fillStyle=sg; c.fillRect(0,0,W,H);
  });
  const mailboxBump=hk.canvas(512,256,(c,W,H)=>{
    c.fillStyle="#181818"; c.fillRect(0,0,W,H);
    const cols=28, rows=10, cw=W/cols, ch=H/rows;
    c.fillStyle="#e0e0e0";
    for(let row=0;row<rows;row++) for(let col=0;col<cols;col++){
      c.fillRect(col*cw+1.5,row*ch+1.5,cw-3,ch-3);
      c.fillStyle="#101010"; c.fillRect(col*cw+3,row*ch+4,cw-6,2.5);
      c.fillStyle="#e0e0e0";
    }
  });
  const mailboxMat=new T.MeshStandardMaterial({
    color:0xffffff,map:mailboxTex,bumpMap:mailboxBump,bumpScale:0.035,roughness:0.26,metalness:0.48,
    emissive:0xdce2e8,emissiveIntensity:0.14
  });
  hk.satin(mailboxMat,0.38);

  // 12. Montane Lobby speckled micro-gloss warm terrazzo floor w/ subtle low-contrast diamonds (07_montane_lobby_2018.jpg!)
  const montaneFloorTex=hk.canvas(256,256,(c,W,H)=>{
    c.fillStyle="#ada89e"; c.fillRect(0,0,W,H);
    const r=hk.rng(7018);
    for(let i=0;i<4200;i++){
      const v=128+Math.floor(r()*72);
      c.fillStyle=`rgba(${v},${v-3},${v-8},0.52)`;
      c.fillRect(r()*W,r()*H,1.8,1.8);
    }
    // Subtle lower-contrast dark-taupe terrazzo diamond accents (matching 07_montane_lobby_2018.jpg!)
    c.fillStyle="rgba(96,92,88,0.78)";
    c.beginPath(); c.moveTo(W*0.5,H*0.26); c.lineTo(W*0.74,H*0.5); c.lineTo(W*0.5,H*0.74); c.lineTo(W*0.26,H*0.5); c.closePath(); c.fill();
    for(let i=0;i<420;i++){
      c.fillStyle="rgba(148,144,136,0.34)";
      c.fillRect(W*0.34+r()*W*0.32,H*0.34+r()*H*0.32,1.6,1.6);
    }
    c.strokeStyle="rgba(78,74,68,0.32)"; c.lineWidth=2; c.strokeRect(0,0,W,H);
  });
  montaneFloorTex.wrapT=T.RepeatWrapping; montaneFloorTex.repeat.set(2,6);
  const montaneFloorMat=new T.MeshStandardMaterial({
    color:0xffffff,map:montaneFloorTex,roughness:0.22,metalness:0.08
  });
  hk.satin(montaneFloorMat,0.22);

  const montaneColTex=hk.canvas(128,256,(c,W,H)=>{
    c.fillStyle="#c0b6a6"; c.fillRect(0,0,W,H);
    c.fillStyle="#826c5c"; c.fillRect(0,H*0.44,W,H*0.16); // Signature mid brown glossy ceramic band (07_montane_lobby_2018!)
    c.strokeStyle="rgba(78,70,62,0.34)"; c.lineWidth=2;
    for(let y=0;y<H;y+=32){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); }
    // Crisp posted HK estate community notices & yellow "Caution Wet Floor" sign feel
    c.fillStyle="#ece8e0"; c.fillRect(W*0.20,H*0.26,W*0.60,H*0.16);
    c.fillStyle="#b8342e"; c.fillRect(W*0.22,H*0.27,W*0.56,H*0.03);
    c.fillStyle="#5a5854";
    for(let ly=H*0.31;ly<H*0.40;ly+=4) c.fillRect(W*0.24,ly,W*0.48,1.5);
  });
  const montaneColMat=new T.MeshStandardMaterial({
    color:0xffffff,map:montaneColTex,roughness:0.20,metalness:0.10
  });
  hk.satin(montaneColMat,0.24);

  // Glossy warm cream stone wall tiles for Montane Lobby side walls (07_montane_lobby_2018.jpg!)
  const montaneWallTex=hk.canvas(256,256,(c,W,H)=>{
    c.fillStyle="#bdb5a6"; c.fillRect(0,0,W,H);
    const r=hk.rng(7025);
    for(let row=0;row<4;row++) for(let col=0;col<4;col++){
      const d=Math.floor((r()-.5)*12);
      c.fillStyle=`rgb(${190+d},${182+d},${166+d})`;
      c.fillRect(col*64+2,row*64+2,60,60);
    }
    const sg=c.createLinearGradient(0,0,0,85);
    sg.addColorStop(0,"rgba(255,248,236,0.24)"); sg.addColorStop(1,"rgba(255,248,236,0)");
    c.fillStyle=sg; c.fillRect(0,0,W,85);
    const bg=c.createLinearGradient(0,H*0.78,0,H);
    bg.addColorStop(0,"rgba(50,45,38,0)"); bg.addColorStop(1,"rgba(50,45,38,0.22)");
    c.fillStyle=bg; c.fillRect(0,H*0.78,W,H*0.22);
  });
  montaneWallTex.wrapT=T.RepeatWrapping; montaneWallTex.repeat.set(10,2);
  const montaneWallMat=new T.MeshStandardMaterial({
    color:0xffffff,map:montaneWallTex,roughness:0.22,metalness:0.08
  });
  hk.satin(montaneWallMat,0.22);

  // Crystal-clear transparent lobby interior glass (for Montane Management Office & recessed entrances!)
  const clearLobbyGlass=new T.MeshStandardMaterial({
    color:0xeef6fc,transparent:true,opacity:0.16,roughness:0.08,metalness:0.18
  });

  // Semi-transparent warm-white frosted glass clinic storefront (Quarry Bay Vet Clinic, 08_yick_fat_lobby_2018.jpg!)
  // Per maintainer privacy review: NO personal vet name or degrees — ONLY clinic name, paw icon & general hours!
  const vetClinicGlassMat=makeShopInteriorMat((c,W,H)=>{
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#eef2ee"); g.addColorStop(0.55,"#d8e2de"); g.addColorStop(1,"#b4c2be");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    c.fillStyle="#ffffff"; c.fillRect(42,20,180,12); c.fillRect(284,20,180,12);
    c.fillStyle="#cbb898"; c.fillRect(34,218,220,150);
    c.fillStyle="#a8b8b4"; c.fillRect(284,112,188,128);
    // Frosted glass clinic door panel with clinic title, minimalist paw emblem & opening hours (NO personal names!)
    c.fillStyle="rgba(240,246,248,0.62)"; c.fillRect(262,48,232,290);
    c.fillStyle="#24425c"; c.font="bold 28px sans-serif"; c.textAlign="left";
    c.fillText("鰂魚涌寵物診所",282,114);
    c.font="bold 16px sans-serif"; c.fillText("QUARRY BAY",282,144);
    c.fillText("VETERINARY CLINIC",282,166);
    // Clean minimalist pet paw silhouette emblem
    c.fillStyle="#3c6e8c";
    c.beginPath(); c.arc(312,204,11,0,Math.PI*2); c.fill();
    for(const [px,py] of [[298,188],[308,182],[318,182],[328,188]]){
      c.beginPath(); c.arc(px,py,4.5,0,Math.PI*2); c.fill();
    }
    // Small colorful pet-care bulletin posters on left glass pane (no personal text)
    c.fillStyle="#e26250"; c.fillRect(48,136,54,68);
    c.fillStyle="#4e8cb8"; c.fillRect(114,142,56,64);
    c.fillStyle="#589468"; c.fillRect(54,212,48,54);
    // Stainless steel vertical push handle
    c.fillStyle="#8a9298"; c.fillRect(242,158,8,92);
  },0.62,1.35);

  // =========================================================================
  // 0b. BESPOKE 2024-11 YAU MAN STREET SHOP INTERIOR TEXTURES (19..23_yauman_2024!)
  // =========================================================================
  // 1. 金峰靚靚粥麵 (No. 2 Yau Man St — warm amber bustling congee interior, glowing dome pendants, golden menu sheets, 19_yauman_2024_03.jpg!)
  const shopIntCongee=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#6a4e32",wallL:"#b4864c",wallR:"#aa7e46",back:"#e2b262",floor:"#6c543a",warmGlow:"rgba(255,218,128,0.96)"});
    // Warm glowing dome pendant lamps & kitchen pass behind stainless-steel glass entrance doors
    for(const lx of [105,256,408]){
      c.fillStyle="#fff0be"; c.beginPath(); c.arc(lx,52,20,Math.PI,0); c.fill();
      c.fillStyle="#f4d88c"; c.fillRect(lx-22,52,44,5);
    }
    // Hanging red "歡迎光臨" transom sign inside top glass
    c.fillStyle="#a8221e"; c.fillRect(178,18,156,42);
    c.strokeStyle="#e8c060"; c.lineWidth=3; c.strokeRect(180,20,152,38);
    c.fillStyle="#f6d674"; c.font="bold 26px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("歡迎光臨",256,39);
    // Warm timber booths, congee counter & cream/yellow Chinese menu boards taped onto side glass panels!
    c.fillStyle="#7c4e28"; c.fillRect(108,242,296,134);
    c.fillStyle="#c48a42"; c.fillRect(142,208,228,36);
    for(const bx of [36, 354]){
      c.fillStyle="#f6ebd0"; c.fillRect(bx,82,122,196);
      c.strokeStyle="#b88438"; c.lineWidth=3; c.strokeRect(bx,82,122,196);
      c.fillStyle="#d89020"; c.fillRect(bx,82,122,26);
      c.fillStyle="#c22e24"; c.fillRect(bx+8,116,106,10);
      c.fillStyle="#523c26";
      for(let y=136;y<268;y+=12){ c.fillRect(bx+10,y,46,4); c.fillRect(bx+66,y,46,4); }
    }
    // Stainless steel glass-door framing & vertical push bars
    c.strokeStyle="#c0c6cc"; c.lineWidth=6; c.strokeRect(176,74,160,302);
    c.fillStyle="#c0c6cc"; c.fillRect(254,74,5,302);
    c.fillStyle="#e4e8ec"; c.fillRect(240,192,6,68); c.fillRect(266,192,6,68);
  },0.74,1.46);

  // 2. 豐達西藥房 (Dispensary — realistic bright HK pharmacy w/ off-white/cream/soft-blue/sage medicine & tissue boxes, 20_yauman_2024_04.jpg!)
  const shopIntDispensary=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#dfe6ec",wallL:"#d6dde4",wallR:"#cfd6de",back:"#e4e9ee",floor:"#8c9296",warmGlow:"rgba(246,250,255,0.94)"});
    c.fillStyle="#ffffff"; c.fillRect(88,16,336,14);
    // Realistic muted HK dispensary packaging (predominantly white/cream/pale-blue/soft-sage/amber medicine boxes, ZERO neon rainbow bars!)
    const pals=["#eceee8","#dce4ec","#e4dfd2","#c8d6e4","#d4e0d8","#e8dec4","#8aa4c2","#c2a88c","#a8bcce","#f2f2ee","#7892b0","#d6c4b8"];
    const r=hk.rng(202404);
    for(let row=0;row<5;row++){
      const sy=58+row*44;
      c.fillStyle="#3a424a"; c.fillRect(52,sy,W-104,34); // Deep shadow behind shelves
      c.fillStyle="#d8dee4"; c.fillRect(50,sy+34,W-100,6);
      c.fillStyle="#c82824"; c.fillRect(56,sy+35,34,4); c.fillStyle="#f2d248"; c.fillRect(160,sy+35,28,4); // Tiny HK shelf price tags
      let sx=58;
      while(sx<W-74){
        const bw=14+Math.floor(r()*16), bh=18+Math.floor(r()*14);
        c.fillStyle=pals[Math.floor(r()*pals.length)];
        c.fillRect(sx,sy+34-bh,bw,bh);
        c.fillStyle="rgba(40,56,78,0.28)"; c.fillRect(sx+2,sy+38-bh,bw-4,3);
        c.strokeStyle="rgba(50,58,66,0.22)"; c.lineWidth=1; c.strokeRect(sx,sy+34-bh,bw,bh);
        sx+=bw+3;
      }
    }
    // Bright glass pharmacy counter & lower stock cabinets
    c.fillStyle="#d6dce2"; c.fillRect(96,286,320,92);
    c.fillStyle="#244880"; c.fillRect(96,280,320,9);
    c.fillStyle="#eef3f6"; c.fillRect(114,296,120,44); c.fillRect(256,296,140,44);
  },0.70,1.38);

  // 3. 大業特色粉麵茶餐廳 (No. 8 Yau Man St — dense colorful HK menu mosaic on left + green-tiled dining room on right, 23_yauman_2024_20.jpg!)
  const shopIntDaihYip=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#6a7870",wallL:"#a8bdb4",wallR:"#9eb4aa",back:"#c6d8ce",floor:"#6c685e",warmGlow:"rgba(255,244,206,0.92)"});
    // Left half: deep blue upper banner + dense tiled grid of white/yellow/red Chinese menu & price boards (23_yauman_2024_20.jpg!)
    c.fillStyle="#1e448e"; c.fillRect(8,8,248,54);
    c.fillStyle="#ffffff"; c.font="bold 24px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("秘製蒜香雞扒飯",132,36);
    const boards=[
      [14,68,54,116,"#f6f4ec","#224888"],[72,68,54,116,"#f8f4dc","#c42420"],
      [130,68,54,116,"#e8f4fa","#1c5884"],[188,68,62,116,"#f4e898","#b81e1c"],
      [14,190,54,104,"#f4f2ec","#22262a"],[72,190,54,104,"#f8f0d4","#a8341c"],
      [130,190,54,104,"#f6f4ee","#1c4878"],[188,190,62,104,"#f0e8d0","#6a3818"]
    ];
    for(const [bx,by,bw,bh,bg,hd] of boards){
      c.fillStyle=bg; c.fillRect(bx,by,bw,bh);
      c.fillStyle=hd; c.fillRect(bx,by,bw,16);
      c.strokeStyle="#8c887e"; c.lineWidth=1.5; c.strokeRect(bx,by,bw,bh);
      c.fillStyle="#3c3832";
      for(let ly=by+24;ly<by+bh-8;ly+=10) c.fillRect(bx+5,ly,bw-10,3);
    }
    // Lower white tile stallriser with promotional food posters
    c.fillStyle="#d8dcd8"; c.fillRect(8,298,248,80);
    c.fillStyle="#c83828"; c.fillRect(28,312,60,54);
    c.fillStyle="#d89c2e"; c.fillRect(102,312,62,54);
    c.fillStyle="#2c648e"; c.fillRect(178,312,62,54);
    // Right half: open doorway into bright retro pale-green cha chaan teng dining room w/ round table & menu strips
    c.fillStyle="#a8c2b6"; c.fillRect(268,62,232,316);
    c.fillStyle="#f4ecbe"; c.fillRect(362,116,96,68);
    c.fillStyle="#8a6842"; c.fillRect(320,256,120,16);
    c.fillStyle="#5e4228"; c.fillRect(352,272,56,96);
    c.fillStyle="#24282c"; c.fillRect(334,82,118,56); // Wall TV inside eatery
  },0.68,1.42);

  // 4. New Asia Mart (dark forest-green wood-mullioned shopfront + cozy realistic grocery aisle, 21_yauman_2024_11.jpg!)
  const shopIntAsiaMart=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#9ca49c",wallL:"#828a82",wallR:"#7c847c",back:"#9aa29a",floor:"#545856",warmGlow:"rgba(242,248,236,0.88)"});
    c.fillStyle="#f4fbf2"; c.fillRect(162,18,188,10);
    // Receding realistic grocery aisle shelves: muted kraft bags, amber oils, cream/sage/terracotta spice jars & tins (NO cartoon rainbow!)
    const gPals=["#d8d2c4","#c2a878","#8c7a5c","#a86446","#6c8266","#e2ddd0","#b48854","#6e7d8a","#c49c6e","#dcd6c8"];
    const r=hk.rng(202411);
    for(let row=0;row<4;row++){
      const sy=72+row*58;
      c.fillStyle="#2a302c"; c.fillRect(160,sy,192,42);
      c.fillStyle="#8a908a"; c.fillRect(158,sy+42,196,5);
      let sx=164;
      while(sx<342){
        const pw=10+Math.floor(r()*14), ph=18+Math.floor(r()*20);
        c.fillStyle=gPals[Math.floor(r()*gPals.length)];
        c.fillRect(sx,sy+42-ph,pw,ph);
        c.fillStyle="rgba(255,250,238,0.35)"; c.fillRect(sx+2,sy+46-ph,pw-4,4);
        sx+=pw+3;
      }
    }
    // Lower rice sacks & stacked boxes on floor inside doorway
    c.fillStyle="#d4cab4"; c.fillRect(172,312,68,54); c.fillStyle="#b8986c"; c.fillRect(256,318,76,48);
    // Signature dark forest-green wooden window grid framing left & right of open entrance (21_yauman_2024_11.jpg!)
    c.fillStyle="rgba(24,34,28,0.42)"; c.fillRect(12,12,142,360); c.fillRect(358,12,142,360);
    // Subtle muted spice-packet shelving visible behind left/right green mullions
    for(let row=0;row<4;row++){
      const sy=58+row*80;
      c.fillStyle="#525a54"; c.fillRect(14,sy+48,138,4); c.fillRect(360,sy+48,138,4);
      for(let k=0;k<6;k++){
        c.fillStyle=gPals[(row*6+k)%gPals.length];
        c.fillRect(20+k*21,sy+20,16,28); c.fillRect(366+k*21,sy+20,16,28);
      }
    }
    c.strokeStyle="#1b402c"; c.lineWidth=14;
    c.strokeRect(8,8,150,368); c.strokeRect(354,8,150,368);
    for(let gy=98;gy<320;gy+=92){
      c.fillStyle="#1b402c"; c.fillRect(8,gy,150,10); c.fillRect(354,gy,150,10);
    }
    c.fillRect(80,8,10,368); c.fillRect(426,8,10,368);
  },0.62,1.32);

  // 5. 凱運裝修水電工程 (Bright crisp white-tiled fluorescent sanitaryware & plumbing showroom, 21_yauman_2024_11.jpg!)
  const shopIntSanitary=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#eef2f4",wallL:"#e4e8ec",wallR:"#dde2e6",back:"#f2f5f7",floor:"#b2b6b8",warmGlow:"rgba(255,254,248,0.98)"});
    // Subtle white ceramic tile wall grid across the showroom backdrop
    c.strokeStyle="rgba(160,168,176,0.34)"; c.lineWidth=1.5;
    for(let gx=40;gx<W-40;gx+=32){ c.beginPath(); c.moveTo(gx,40); c.lineTo(gx,310); c.stroke(); }
    for(let gy=40;gy<310;gy+=32){ c.beginPath(); c.moveTo(40,gy); c.lineTo(W-40,gy); c.stroke(); }
    // Bright dual fluorescent ceiling light bars
    c.fillStyle="#ffffff"; c.fillRect(58,14,176,14); c.fillRect(274,14,186,14);
    // Left steel hardware & plumbing fitting shelving (dark shelves + chrome valves, brass pipes & hardware cartons — NO flat yellow grid!)
    c.fillStyle="#3c444c"; c.fillRect(24,56,196,294);
    const hwCols=["#cfd6dc","#aeb6be","#b89a5a","#e6e8ea","#76828e","#d2c6b2"];
    const r=hk.rng(142024);
    for(let row=0;row<6;row++){
      const sy=66+row*46;
      c.fillStyle="#b8c0c8"; c.fillRect(26,sy+34,192,5);
      let hx=32;
      while(hx<204){
        const hw=12+Math.floor(r()*16), hh=16+Math.floor(r()*16);
        c.fillStyle=hwCols[Math.floor(r()*hwCols.length)];
        c.fillRect(hx,sy+34-hh,hw,hh);
        hx+=hw+4;
      }
    }
    // Center bright open aisle & right glass showroom displaying gleaming white porcelain toilet suite, washbasins & chrome faucets!
    c.fillStyle="rgba(232,240,246,0.82)"; c.fillRect(246,56,244,294);
    c.strokeStyle="#8a949c"; c.lineWidth=5; c.strokeRect(246,56,244,294);
    // Glazed white porcelain cistern + toilet bowl on showroom floor (21_yauman_2024_11.jpg!)
    c.fillStyle="#ffffff"; c.fillRect(268,216,58,64); // Cistern tank
    c.fillStyle="#d8e0e6"; c.fillRect(268,216,58,8);
    c.fillStyle="#ffffff"; c.beginPath(); c.ellipse(298,298,38,24,0,0,Math.PI*2); c.fill(); // Bowl
    c.fillStyle="#cad4dc"; c.beginPath(); c.ellipse(298,292,26,11,0,0,Math.PI*2); c.fill();
    c.fillStyle="#f4f8fa"; c.fillRect(278,312,40,34); // Pedestal base
    // Chrome showerheads & white ceramic washbasins on upper glass display shelves
    c.fillStyle="#9ca6b0"; c.fillRect(344,186,136,5); c.fillRect(344,256,136,5);
    c.fillStyle="#ffffff";
    c.beginPath(); c.ellipse(382,174,30,14,0,0,Math.PI*2); c.fill();
    c.beginPath(); c.ellipse(446,174,26,14,0,0,Math.PI*2); c.fill();
    c.beginPath(); c.ellipse(382,244,30,14,0,0,Math.PI*2); c.fill();
    c.fillStyle="#c0c8d0"; c.fillRect(378,142,8,24); c.fillRect(442,142,8,24); // Chrome mixer taps
    c.fillStyle="#b02620"; c.font="bold 28px sans-serif"; c.textAlign="center";
    c.fillText("鋁窗維修",368,104); // Literally readable on right showroom glass in 21_yauman_2024_11.jpg!
  },0.84,1.52);

  // 6. Salon (No. 20 Yau Man St — bright modern hair salon w/ mirrors, dark styling chairs & wood shampoo cabinet, 22_yauman_2024_12.jpg!)
  const shopIntSalon=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#6a6258",wallL:"#b4a288",wallR:"#a8967c",back:"#cbb89c",floor:"#9c9488",warmGlow:"rgba(255,238,196,0.92)"});
    // Back illuminated tall salon mirrors & styling stations
    for(const mx of [136, 248]){
      c.fillStyle="#e8eff2"; c.fillRect(mx,86,78,136);
      c.strokeStyle="#463e36"; c.lineWidth=5; c.strokeRect(mx,86,78,136);
      c.fillStyle="#24282c"; c.fillRect(mx+12,236,54,96); // Black hydraulic styling chair
    }
    // Right warm illuminated wooden product display cabinet with pink/gold/white hair-care bottles!
    c.fillStyle="#5a4430"; c.fillRect(354,78,138,266);
    c.fillStyle="#e4d0a6"; c.fillRect(366,90,114,154);
    for(let row=0;row<3;row++){
      const sy=134+row*46;
      c.fillStyle="#5a4430"; c.fillRect(366,sy,114,5);
      for(let bx=374;bx<470;bx+=16){
        c.fillStyle=(bx+row)%2?"#e88a96":"#e6d8a2";
        c.fillRect(bx,sy-24,10,24);
      }
    }
    // Glass door vertical price-list chart
    c.fillStyle="#ebe6dc"; c.fillRect(290,74,48,108);
    c.fillStyle="#545048"; for(let y=86;y<172;y+=9) c.fillRect(296,y,36,2);
  },0.68,1.38);

  // 7. 祐民五金漆油 heavily weathered & rust-stained perforated galvanized steel roller shutter (22_yauman_2024_12.jpg!)
  // Paired with REAL 3D PHYSICAL INSET WICKET DOOR (frame, hinges, latch, padlock) on the lower-right!
  const ymHardwareShutterTex=hk.canvas(512,512,(c,W,H)=>{
    c.fillStyle="#8a8b87"; c.fillRect(0,0,W,H);
    const r=hk.rng(2212);
    for(let y=0;y<H;y+=12){
      const d=Math.floor((r()-.5)*16);
      const sg=c.createLinearGradient(0,y,0,y+12);
      sg.addColorStop(0,`rgba(${224+d},${226+d},${222+d},0.55)`);
      sg.addColorStop(0.45,`rgb(${140+d},${141+d},${136+d})`);
      sg.addColorStop(1,"rgba(34,34,30,0.74)");
      c.fillStyle=sg; c.fillRect(0,y,W,12);
    }
    // Signature horizontal rows of dark ventilation perforation slots across upper shutter (22_yauman_2024_12.jpg!)
    c.fillStyle="#1e2022";
    for(let y=36;y<=156;y+=12) for(let x=14;x<W-14;x+=18) c.fillRect(x,y+3,11,5);
    // Authentic horizontal scuff wear, white scraped patches & warm orange-brown rust/oil stains (22_yauman_2024_12.jpg!)
    for(let i=0;i<72;i++){
      const sx=r()*W, sy=r()*H, sw=14+r()*76, sh=6+r()*30;
      c.fillStyle=r()<0.58?`rgba(154,78,38,${(0.22+r()*0.30).toFixed(2)})`:`rgba(226,224,214,${(0.18+r()*0.26).toFixed(2)})`;
      c.fillRect(sx,sy,sw,sh);
    }
    for(let i=0;i<30;i++){
      const rx=r()*W, rw=4+r()*14, rh=70+r()*280;
      const rg=c.createLinearGradient(0,0,0,rh);
      rg.addColorStop(0,`rgba(142,68,32,${(0.36+r()*0.26).toFixed(2)})`); rg.addColorStop(1,"rgba(142,68,32,0)");
      c.fillStyle=rg; c.fillRect(rx,r()*45,rw,rh);
    }
    const g=c.createLinearGradient(0,H*0.72,0,H);
    g.addColorStop(0,"rgba(46,34,22,0)"); g.addColorStop(1,"rgba(42,30,18,0.52)");
    c.fillStyle=g; c.fillRect(0,H*0.72,W,H*0.28);
  });
  const ymHardwareShutterMat=new T.MeshStandardMaterial({
    color:0xffffff,map:ymHardwareShutterTex,bumpMap:shutterMat.bumpMap,bumpScale:0.056,roughness:0.58,metalness:0.34
  });
  hk.satin(ymHardwareShutterMat,0.14);

  // Printed HK retail product carton / tissue pack textures (ZERO plain solid-color blocks on sidewalk racks!)
  function makeProductBoxMat(bg,band,accent,seed){
    const tex=hk.canvas(128,128,(c,W,H)=>{
      c.fillStyle=bg; c.fillRect(0,0,W,H);
      c.fillStyle=band; c.fillRect(0,0,W,H*0.36);
      c.fillStyle=accent; c.fillRect(10,H*0.44,W*0.44,H*0.22);
      c.fillStyle="rgba(255,255,255,0.82)"; c.fillRect(14,12,W-28,16);
      c.fillStyle="rgba(34,36,40,0.45)";
      for(let y=H*0.74;y<H-10;y+=7) c.fillRect(12,y,W-24,3);
      c.strokeStyle="rgba(30,32,36,0.32)"; c.lineWidth=4; c.strokeRect(2,2,W-4,H-4);
    });
    return new T.MeshStandardMaterial({color:0xffffff,map:tex,roughness:0.74,metalness:0.02});
  }
  const prodTissueBlue=makeProductBoxMat("#eef2f6","#1f4e8c","#d43a2c",1);
  const prodHerbalGold=makeProductBoxMat("#f4e8c8","#a82822","#d89e28",2);
  const prodMintPack=makeProductBoxMat("#e8f0ea","#2b6e4c","#e0b838",3);
  const prodCreamBox=makeProductBoxMat("#efeae0","#3d5274","#c85a32",4);

  // Dark ribbed rubber / coir entrance doormat & Salon pink-centered doormat (22_yauman_2024_12.jpg!)
  const makeMatTex=(centerCol)=>hk.canvas(128,96,(c,W,H)=>{
    c.fillStyle="#24272a"; c.fillRect(0,0,W,H);
    c.strokeStyle="#16181a"; c.lineWidth=4; c.strokeRect(3,3,W-6,H-6);
    for(let y=8;y<H-8;y+=6){ c.fillStyle="rgba(82,86,90,0.38)"; c.fillRect(8,y,W-16,2); }
    if(centerCol){
      c.fillStyle=centerCol; c.fillRect(22,18,W-44,H-36);
      c.strokeStyle="#383034"; c.lineWidth=3; c.strokeRect(22,18,W-44,H-36);
    }
  });
  const doormatDark=new T.MeshStandardMaterial({color:0xffffff,map:makeMatTex(null),roughness:0.96,metalness:0.01});
  const doormatSalon=new T.MeshStandardMaterial({color:0xffffff,map:makeMatTex("#c87886"),roughness:0.94,metalness:0.01});
  // Textured corrugated cardboard shipping/cat box (replaces plain beige block at 凱運!)
  const cardboardTex=hk.canvas(128,128,(c,W,H)=>{
    c.fillStyle="#b88e5c"; c.fillRect(0,0,W,H);
    const r=hk.rng(2188);
    for(let i=0;i<300;i++){ c.fillStyle=`rgba(82,58,32,${(0.06+r()*0.10).toFixed(2)})`; c.fillRect(r()*W,r()*H,8+r()*24,2); }
    c.fillStyle="rgba(220,206,170,0.55)"; c.fillRect(0,0,W,12); // Packing tape strip across top seam
    c.strokeStyle="#5c4224"; c.lineWidth=3; c.strokeRect(2,2,W-4,H-4);
    // Cutout arched cat-door entrance hole on front face (21_yauman_2024_11.jpg!)
    c.fillStyle="#201812"; c.beginPath(); c.arc(W*0.5,H*0.66,22,Math.PI,0); c.lineTo(W*0.5+22,H); c.lineTo(W*0.5-22,H); c.closePath(); c.fill();
  });
  const cardboardMat=new T.MeshStandardMaterial({color:0xffffff,map:cardboardTex,roughness:0.92,metalness:0.01});
  // Textured slatted red plastic grocery crate (replaces plain solid red boxes at New Asia Mart!)
  const redCrateTex=hk.canvas(128,96,(c,W,H)=>{
    c.fillStyle="#b82c24"; c.fillRect(0,0,W,H);
    c.fillStyle="#3a100e";
    for(let r=0;r<3;r++) for(let k=0;k<5;k++) c.fillRect(10+k*23,18+r*22,16,13);
    c.strokeStyle="#d64238"; c.lineWidth=5; c.strokeRect(3,3,W-6,H-6);
    c.fillStyle="#7e1a14"; c.fillRect(W*0.34,5,W*0.32,9);
  });
  const redCrateMat=new T.MeshStandardMaterial({color:0xffffff,map:redCrateTex,roughness:0.74,metalness:0.04});
  // Pale mosaic-tile / yellow-tiled shop apron mat for Yau Man St shop thresholds (21 & 22_yauman_2024!)
  const mosaicApronTex=hk.canvas(128,128,(c,W,H)=>{
    c.fillStyle="#d4cfc4"; c.fillRect(0,0,W,H);
    const r=hk.rng(2204);
    for(let y=0;y<H;y+=16) for(let x=0;x<W;x+=16){
      const v=194+Math.floor(r()*28);
      c.fillStyle=`rgb(${v},${v-3},${v-10})`;
      c.fillRect(x+1,y+1,14,14);
    }
    c.fillStyle="rgba(60,54,44,0.18)"; c.fillRect(0,H-24,W,24);
  });
  mosaicApronTex.wrapT=T.RepeatWrapping; mosaicApronTex.repeat.set(3,1);
  const mosaicApronMat=new T.MeshStandardMaterial({color:0xffffff,map:mosaicApronTex,roughness:0.72,metalness:0.04});
  const salonTileApronMat=new T.MeshStandardMaterial({color:0xd8ca84,map:mosaicApronTex,roughness:0.68,metalness:0.04});

  // Classic spinning red-white-blue helical barber pole texture (Salon, 22_yauman_2024_12.jpg!)
  const barberPoleTex=hk.canvas(128,256,(c,W,H)=>{
    c.fillStyle="#f4f4f2"; c.fillRect(0,0,W,H);
    for(let y=-128;y<H+128;y+=48){
      c.fillStyle="#c82428";
      c.beginPath(); c.moveTo(0,y); c.lineTo(W,y+64); c.lineTo(W,y+80); c.lineTo(0,y+16); c.closePath(); c.fill();
      c.fillStyle="#1c4ca0";
      c.beginPath(); c.moveTo(0,y+24); c.lineTo(W,y+88); c.lineTo(W,y+104); c.lineTo(0,y+40); c.closePath(); c.fill();
    }
  });
  const barberPoleMat=new T.MeshStandardMaterial({
    color:0xffffff,map:barberPoleTex,roughness:0.20,metalness:0.15,emissive:0xffffff,emissiveMap:barberPoleTex,emissiveIntensity:0.35
  });

  // Rough weathered timber planks for Yau Man St kerbside green-tarpaulin street kiosk (20_yauman_2024_04.jpg!)
  const timberPlankTex=hk.canvas(256,256,(c,W,H)=>{
    c.fillStyle="#6c5842"; c.fillRect(0,0,W,H);
    const r=hk.rng(202444);
    for(let y=0;y<H;y+=28){
      const d=Math.floor((r()-.5)*28);
      c.fillStyle=`rgb(${112+d},${90+d},${66+d})`;
      c.fillRect(0,y+1,W,26);
      c.fillStyle="rgba(26,20,14,0.45)"; c.fillRect(0,y,W,2);
    }
    for(let i=0;i<500;i++){
      c.fillStyle=`rgba(36,28,18,${(0.08+r()*0.14).toFixed(2)})`;
      c.fillRect(r()*W,r()*H,16+r()*48,2);
    }
  });
  const timberPlankMat=new T.MeshStandardMaterial({color:0xffffff,map:timberPlankTex,roughness:0.92,metalness:0.02});
  const kioskTarpMat=mat(0x214a3c,.86,.02); hk.weathered(kioskTarpMat,0.8,2.2);
  const wheelieBinGreen=mat(0x2d5e42,.68,.06);

  // Realistic deep warm-lit East Pavilion shopping arcade entrance portal interior (06_kings_rd_2020 & 09_yc_yf_2022_1!)
  const eastArcadeIntMat=makeShopInteriorMat((c,W,H)=>{
    paintPerspectiveRoom(c,W,H,{ceil:"#5a4834",wallL:"#987e5c",wallR:"#907656",back:"#d6ba86",floor:"#7a6c5a",warmGlow:"rgba(255,232,172,0.92)"});
    c.fillStyle="#4a3c30"; c.fillRect(26,76,122,220); c.fillRect(364,76,122,220);
    c.fillStyle="#ebd4a2"; c.fillRect(38,98,98,136); c.fillRect(376,98,98,136);
    c.fillStyle="#f2dfb0"; c.fillRect(184,124,144,128);
    c.strokeStyle="#282c30"; c.lineWidth=10; c.strokeRect(8,8,W-16,H-16);
    c.fillStyle="#282c30"; c.fillRect(W*0.5-5,8,10,H-16); c.fillRect(W*0.24,8,6,H-16); c.fillRect(W*0.76,8,6,H-16);
    c.fillStyle="#d8dce0"; c.fillRect(W*0.5-22,H*0.48,6,56); c.fillRect(W*0.5+16,H*0.48,6,56);
  },0.64,1.42);

  // Electrical meter / switchgear cabinet texture for side/rear podium walls (273°/228°/318°!)
  const meterBoxTex=hk.canvas(128,160,(c,W,H)=>{
    c.fillStyle="#6c7175"; c.fillRect(0,0,W,H);
    c.strokeStyle="#383c40"; c.lineWidth=6; c.strokeRect(3,3,W-6,H-6);
    c.fillStyle="#32363a";
    for(let y=22;y<64;y+=8) c.fillRect(18,y,W-36,4);
    c.fillStyle="#d8b634"; c.beginPath(); c.moveTo(W/2,84); c.lineTo(W/2-16,112); c.lineTo(W/2+16,112); c.closePath(); c.fill();
    c.fillStyle="#24282c"; c.fillRect(W-24,74,8,22);
  });
  const meterBoxMat=new T.MeshStandardMaterial({color:0xffffff,map:meterBoxTex,roughness:0.62,metalness:0.36});

  // Courtyard dark metal drainage grate & translucent weathered plastic rain curtain
  const grateMap=hk.canvas(128,128,(c,W,H)=>{
    c.fillStyle="#2c3034"; c.fillRect(0,0,W,H);
    c.fillStyle="#5e646a";
    for(let y=0;y<H;y+=16) c.fillRect(0,y,W,6);
    c.fillRect(0,0,10,H); c.fillRect(W-10,0,10,H);
  });
  grateMap.wrapT=T.RepeatWrapping; grateMap.repeat.set(1,16);
  const grateMat=new T.MeshStandardMaterial({color:0xffffff,map:grateMap,roughness:0.65,metalness:0.55});
  // Weathered translucent creased clear-yellowed PVC courtyard awning rain curtain (04_podium_2020.jpg!)
  const tarpTex=hk.canvas(128,256,(c,W,H)=>{
    c.fillStyle="rgba(206,196,162,0.52)"; c.fillRect(0,0,W,H);
    const r=hk.rng(4020);
    for(let x=0;x<W;x+=9){
      c.fillStyle=r()<0.5?"rgba(240,236,216,0.22)":"rgba(104,96,74,0.20)";
      c.fillRect(x,0,4,H);
    }
    const g=c.createLinearGradient(0,H*0.65,0,H);
    g.addColorStop(0,"rgba(72,62,42,0)"); g.addColorStop(1,"rgba(66,54,34,0.44)");
    c.fillStyle=g; c.fillRect(0,H*0.65,W,H*0.35);
  });
  const tarpCurtainMat=new T.MeshStandardMaterial({
    color:0xffffff,map:tarpTex,transparent:true,opacity:0.54,roughness:0.42,metalness:0.06,side:T.DoubleSide,depthWrite:false
  });
  // Gleaming 304 brushed stainless steel for courtyard staircase handrails & lobby door trims!
  const stainlessRailMat=new T.MeshStandardMaterial({color:0xdce2e8,roughness:0.16,metalness:0.90});
  hk.satin(stainlessRailMat,0.48);
  // Heavily weathered grimy dark-stained concrete treads & central spine for courtyard entrance staircases (13_yc_yf_2015_A.jpg!)
  const stairConcreteMat=mat(0x64625b,.95,.01);
  hk.shader(stairConcreteMat,"mb-stair-grime",`
    vec3 ln=${LOCAL_N};
    vec2 wp=abs(ln.y)>.5?hkPos.xz:vec2(hkPos.x,hkPos.y);
    float n1=mbFbm(wp*1.1), n2=mbFbm(wp*4.5), grit=mbHash(floor(wp*36.));
    // Heavy dark foot-traffic grime down step treads + damp streaks down risers & center concrete divider!
    float treadWear=smoothstep(.45,.90,ln.y)*smoothstep(.32,.80,mbFbm(wp*1.6+vec2(2.4,6.1)));
    float riserDark=1.-smoothstep(.15,.75,ln.y);
    float crack=1.-smoothstep(0.,.024,abs(sin(wp.x*1.2+mbVal(wp*1.4)*2.8)+cos(wp.y*.9)*.5));
    float k=(.68+.34*n1+.10*(grit-.5))*(1.-.42*treadWear)*(1.-.26*riserDark)*(1.-.32*crack*step(.45,n2));
    outgoingLight*=k*mix(vec3(1.),vec3(.78,.72,.62),treadWear*.72+.25);
  `,{},GLSL_NOISE);
  const binOrange=mat(0xd85820,.58,.08);
  const binRed=mat(0xa82622,.62,.06);
  const terracottaMat=mat(0x9b543a,.88,.02);
  const clayPaleMat=mat(0xb27a58,.90,.02);
  const ceramicDarkMat=mat(0x523c30,.58,.06);
  const plasticPotMat=mat(0x3a403a,.78,.04);

  const dummy=new T.Object3D();

  // =========================================================================
  // 1. ALL 6 BLENDER 5.2.6 SCULPTED ASSETS (identical counts in mapExterior & viewer!)
  // =========================================================================

  // 1a. mbBayCanopy — Thin weathered corrugated eave + 5-picket iron flower cage + sill AC brackets + drying rack
  // Lighter oxidized zinc/rust albedo & low metalness so undersides NEVER render pitch-black!
  const bayGeo=window.mbBayCanopy(T);
  const bayMat=mat(0x8e8a82,.74,.22);
  hk.shader(bayMat,"mb-bay-rust",`
    vec3 ln=${LOCAL_N};
    vec2 wp=vec2(hkPos.x+hkPos.z,hkPos.y);
    float mott=mbFbm(wp*.85);
    float rust=smoothstep(.48,.84,mbFbm(wp*1.9+vec2(5.7,2.3)));
    float under=mix(.84,1.,smoothstep(-.6,.35,ln.y));
    vec3 zinc=outgoingLight*(.82+.28*mott)*under;
    vec3 rustCol=vec3(.50,.32,.23)*(.78+.35*mbVal(wp*4.2))*under;
    outgoingLight=mix(zinc,rustCol,rust*.52);
  `,{},GLSL_NOISE);
  const bayInst=new T.InstancedMesh(bayGeo,bayMat,bayCanopySlots.length);
  bayCanopySlots.forEach(([x,y,z,ry,sx],i)=>{
    dummy.position.set(x,y,z);
    dummy.rotation.set(0,ry,0);
    dummy.scale.set(sx,1,1);
    dummy.updateMatrix();
    bayInst.setMatrixAt(i,dummy.matrix);
  });
  bayInst.computeBoundingBox(); bayInst.computeBoundingSphere();
  body.add(bayInst);

  // 1b. mbEastPavilionSign — Tall slender calligraphic 3D deep maroon-brown "東匯坊 / EAST PAVILION"
  const epMesh=new T.Mesh(window.mbEastPavilionSign(T),eastRedSign);
  epMesh.position.set(CORNER.cx,3.96,CORNER.cz);
  epMesh.rotation.y=3*pi/4;
  base.add(epMesh);

  // 1c. mbCourtyardAwning — Sloped weathered blue-green/emerald corrugated awnings on dark aged-steel pipes (46 bays!)
  const awnGeo=window.mbCourtyardAwning(T);
  const greenSpecs=[], tealSpecs=[];
  for(let z=-10.0;z<=50.5;z+=6.0) greenSpecs.push([17.80, Y.deck, z, pi/2]);
  for(let z=-10.0;z<=50.5;z+=6.0){
    const wx=33.86+(32.30-33.86)*((z+14.76)/69.92);
    tealSpecs.push([wx-0.04, Y.deck, z, -pi/2]);
  }
  for(let z=-20.0;z<=46.5;z+=6.0){
    const wx=-19.53+(-18.92+19.53)*((z+9.55)/62.02);
    tealSpecs.push([wx+0.04, Y.deck, z, pi/2]);
  }
  for(let z=-20.0;z<=46.5;z+=6.0) greenSpecs.push([-1.82, Y.deck, z, -pi/2]);

  function mountAwnings(specs,matObj){
    const inst=new T.InstancedMesh(awnGeo,matObj,specs.length);
    specs.forEach(([x,y,z,ry],i)=>{
      dummy.position.set(x,y,z);
      dummy.rotation.set(0,ry,0);
      dummy.scale.set(1,1,1);
      dummy.updateMatrix();
      inst.setMatrixAt(i,dummy.matrix);
    });
    inst.computeBoundingBox(); inst.computeBoundingSphere();
    base.add(inst);
  }
  mountAwnings(greenSpecs,awningGreen);
  mountAwnings(tealSpecs,awningTeal);

  // 1d. mbPodiumVent — ONLY the 3 East Courtyard 2020 vent shafts (enlarged hipped concrete + dark cement panels + WHITE ANTI-CLIMB CAGE!)
  // Erroneous Montane West Courtyard vent shafts DELETED completely!
  const ventGeo=window.mbPodiumVent(T);
  const ventInst=new T.InstancedMesh(ventGeo,ventMint,VENT_POS.length);
  VENT_POS.forEach(([x,y,z],i)=>{
    dummy.position.set(x,y,z);
    dummy.rotation.set(0,0,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    ventInst.setMatrixAt(i,dummy.matrix);
    // TWO separate smooth weathered grey cement cover plates flanking a central mint-green concrete pillar (04_podium_2020.jpg!)
    // On BOTH long sides (x +/- 1.77) AND short south/north ends (z +/- 2.77) — with 2 taped A4 notices on the RIGHT panel!
    for(const side of [-1,1]){
      box(base,ventCementPanel,x+side*1.77,y+0.64,z-1.34,0.03,0.76,2.16);
      box(base,ventNoticePanel,x+side*1.77,y+0.64,z+1.34,0.03,0.76,2.16);
    }
    for(const end of [-1,1]){
      box(base,ventCementPanel,x-0.82,y+0.64,z+end*2.77,1.28,0.76,0.03);
      box(base,end>0?ventNoticePanel:ventCementPanel,x+0.82,y+0.64,z+end*2.77,1.28,0.76,0.03);
    }
    // Iconic 2020 ~2.25 m tall white square-tube steel anti-climb frame cage & semi-transparent wire-mesh/polycarbonate panels!
    const cw=3.92, cl=5.92, ch=2.26;
    const x0=x-cw/2, x1=x+cw/2, z0=z-cl/2, z1=z+cl/2;
    // Bottom & top perimeter white square-tube steel rails
    for(const ry of [y+0.04, y+ch]){
      box(base,whiteCageMat,x,ry,z0,cw+0.06,0.06,0.06);
      box(base,whiteCageMat,x,ry,z1,cw+0.06,0.06,0.06);
      box(base,whiteCageMat,x0,ry,z,0.06,0.06,cl+0.06);
      box(base,whiteCageMat,x1,ry,z,0.06,0.06,cl+0.06);
    }
    // Mid-height white rail just above concrete cap + corner & intermediate vertical white steel posts
    for(const px of [x0,x1]){
      for(const pz of [z0, z-1.0, z+1.0, z1]) box(base,whiteCageMat,px,y+ch/2,pz,0.06,ch,0.06);
      // Diagonal corner gusset braces visible inside upper cage (04_podium_2020.jpg!)
      beam(base,whiteCageMat,[px,y+1.38,z0],[px,y+ch-0.06,z0+0.55],0.045,0.045);
      beam(base,whiteCageMat,[px,y+1.38,z1],[px,y+ch-0.06,z1-0.55],0.045,0.045);
    }
    for(const pz of [z0,z1]) box(base,whiteCageMat,x,y+ch/2,pz,0.06,ch,0.06);
    // Semi-transparent woven wire-mesh / dusty polycarbonate anti-climb side panels (y+1.32 .. y+ch)
    const mh=ch-1.32, my=y+1.32+mh/2;
    box(base,wireMeshMat,x0,my,z,0.02,mh,cl-0.08);
    box(base,wireMeshMat,x1,my,z,0.02,mh,cl-0.08);
    box(base,wireMeshMat,x,my,z0,cw-0.08,mh,0.02);
    box(base,wireMeshMat,x,my,z1,cw-0.08,mh,0.02);
  });
  ventInst.computeBoundingBox(); ventInst.computeBoundingSphere();
  base.add(ventInst);

  // 1e. mbCourtyardStairs — 2 heavily weathered concrete staircases + gleaming 304 stainless-steel tubular picket handrails (13_yc_yf_2015_A.jpg!)
  const stairGeo=window.mbCourtyardStairs(T);
  const stairInst=new T.InstancedMesh(stairGeo,stairConcreteMat,2);
  [[25.4,0.0,54.0],[-10.4,0.0,51.0]].forEach(([sx,sy,sz],i)=>{
    dummy.position.set(sx,sy,sz);
    dummy.rotation.set(0,0,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    stairInst.setMatrixAt(i,dummy.matrix);

    // Gleaming brushed 304 stainless-steel tubular picket handrails along BOTH left & right cheeks (13_yc_yf_2015_A.jpg!)
    const RISE=1.25, RUN=2.64, RAIL_H=0.98;
    for(const side of [-1,1]){
      const rx=sx+side*3.02;
      const yHi=sy+RISE+RAIL_H, yLo=sy+0.24+RAIL_H;
      // Top horizontal return + sloped tubular handrail + bottom horizontal landing return
      beam(base,stainlessRailMat,[rx,yHi,sz-0.65],[rx,yHi,sz+0.14],0.052,0.052);
      beam(base,stainlessRailMat,[rx,yHi,sz+0.14],[rx,yLo,sz+RUN+0.08],0.052,0.052);
      beam(base,stainlessRailMat,[rx,yLo,sz+RUN+0.08],[rx,yLo,sz+RUN+0.44],0.052,0.052);
      // Lower parallel horizontal & sloped bar
      beam(base,stainlessRailMat,[rx,yHi-0.76,sz-0.62],[rx,yHi-0.76,sz+0.18],0.036,0.036);
      beam(base,stainlessRailMat,[rx,yHi-0.76,sz+0.18],[rx,yLo-0.76,sz+RUN+0.40],0.036,0.036);
      // Curved bottom return stanchion loop
      beam(base,stainlessRailMat,[rx,yLo,sz+RUN+0.44],[rx,yLo-0.76,sz+RUN+0.44],0.044,0.044);
      // Dense vertical stainless steel picket balusters matching 13_yc_yf_2015_A.jpg!
      const nPickets=14;
      for(let p=0;p<=nPickets;p++){
        const t=p/nPickets;
        const bz=sz-0.55+(RUN+0.92)*t;
        let yb, yt;
        if(bz<=sz+0.16){
          yb=sy+RISE+0.16; yt=yHi;
        }else{
          const s=Math.min(1.0,(bz-(sz+0.16))/(RUN-0.06));
          yb=sy+(RISE+0.16)*(1-s)+0.18*s;
          yt=yHi*(1-s)+yLo*s;
        }
        const rad=(p===0||p===3||p===8||p===nPickets)?0.024:0.015;
        tube(base,stainlessRailMat,rx,(yb+yt)*0.5,bz,rad,Math.max(0.2,yt-yb),rad,8);
      }
    }
  });
  stairInst.computeBoundingBox(); stairInst.computeBoundingSphere();
  base.add(stairInst);

  // Guard railings along remaining south podium edge flanking both staircases
  for(const [x0,x1,zEdge] of [[17.8,22.1,54.0],[28.7,32.3,54.0],[-18.8,-13.7,51.0],[-7.1,-1.9,51.0]]){
    const w=x1-x0, xm=(x0+x1)/2;
    box(base,concreteSlab,xm,Y.deck/2,zEdge,w,Y.deck,0.28);
    box(base,steelPipe,xm,Y.deck+0.96,zEdge,w,0.05,0.05);
    box(base,steelPipe,xm,Y.deck+0.50,zEdge,w,0.035,0.035);
    for(let px=x0+0.2;px<=x1-0.1;px+=1.2) box(base,steelPipe,px,Y.deck+0.48,zEdge,0.035,0.96,0.035);
  }

  // 1f. mbRooftopDome — 3 sculpted white dome water-tank housings + rooftop perimeter steel safety guardrails
  const domeGeo=window.mbRooftopDome(T);
  const domeInst=new T.InstancedMesh(domeGeo,kingWhite,DOME_POS.length);
  DOME_POS.forEach(([x,y,z],i)=>{
    dummy.position.set(x,y,z);
    dummy.rotation.set(0,i*1.1,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    domeInst.setMatrixAt(i,dummy.matrix);
  });
  domeInst.computeBoundingBox(); domeInst.computeBoundingSphere();
  roof.add(domeInst);
  // Thin perimeter metal safety railings atop King's Road parapet silhouette (05/09!)
  for(const [x0,z0,x1,z1,yr] of [
    [-50.2,-56.0,-10.6,-42.9,Y.ocParapet],
    [-10.4,-42.8, 25.2,-35.6,Y.parapet],
    [ 25.2,-35.6, 45.8,-33.8,Y.parapet]
  ]){
    const len=Math.hypot(x1-x0,z1-z0), ang=Math.atan2(z0-z1,x1-x0);
    box(roof,steelPipe,(x0+x1)/2,yr+0.85,(z0+z1)/2,len,0.05,0.05,ang);
    const nP=Math.max(3,Math.round(len/3.5));
    for(let p=0;p<=nP;p++){
      const t=p/nP;
      box(roof,steelPipe,x0+(x1-x0)*t,yr+0.42,z0+(z1-z0)*t,0.04,0.86,0.04);
    }
  }

  // =========================================================================
  // 2. REUSABLE RECESSED GROUND-FLOOR HK SHOPFRONT BAY BUILDER
  // Supports true 3D recessed interior rooms (recessDepth > 0), real threshold steps + doormats,
  // 3D boxed signboard cabinets w/ side returns & galvanized brackets, and roller shutter guide tracks!
  // =========================================================================
  function buildShopBay(x,yBase,z,nx,nz,w,h,{
    mode="open",          // "open" | "half" | "closed"
    interior=shopIntRetail,
    shutter=shutterMat,
    fascia=null,
    hasTubeLight=false,
    recessDepth=0,        // > 0 builds a true walkable 3D recessed room behind the doorway/glass!
    openDoor=false,       // Leaves center/side walk-in doorway unglazed so 3D room interior is crystal-clear!
    roomWall=arcadeCeil,
    roomFloor=yickFatFloorMat,
    warmLight=true,
    doormat=null,         // doormatDark | doormatSalon | null
    stepMat=curbMat,
    apronMat=null
  }={}){
    const ry=Math.atan2(nx,nz);
    const ux=Math.cos(ry), uz=-Math.sin(ry);
    const ym=yBase+h*0.5;
    const pierW=0.28;
    const innerW=w-pierW*2-0.02;
    // Left & right weathered terrazzo/granite pilasters framing recessed shop bay
    for(const s of [-1,1]){
      box(base,pierTerrazzoMat,x+ux*(s*(w*0.5-pierW*0.5))+nx*0.16,ym,z+uz*(s*(w*0.5-pierW*0.5))+nz*0.16,pierW,h+0.08,0.36,ry);
    }
    // Overhead rolled-shutter steel housing box + REAL THRESHOLD STEP (梯級) with stainless nosing & optional doormat (地墊)!
    box(base,darkMetal,x+nx*0.14,yBase+h-0.14,z+nz*0.14,innerW,0.28,0.26,ry);
    box(base,stepMat,x+nx*0.24,yBase+0.075,z+nz*0.24,w-0.08,0.15,0.52,ry); // Projecting physical threshold step!
    box(base,stainlessRailMat,x+nx*0.49,yBase+0.145,z+nz*0.49,innerW,0.022,0.045,ry); // Anti-slip metal stair nosing!
    if(apronMat){
      box(base,apronMat,x+nx*0.72,yBase+0.015,z+nz*0.72,w-0.04,0.03,0.92,ry);
    }
    if(doormat){
      box(base,doormat,x+nx*0.78,yBase+0.032,z+nz*0.78,1.18,0.024,0.68,ry);
    }
    // Real protruding 3D U-shaped galvanized steel side roller-shutter guide channel rails!
    for(const s of [-1,1]){
      const gx=x+ux*(s*(innerW*0.5-0.04));
      const gz=z+uz*(s*(innerW*0.5-0.04));
      box(base,darkMetal,gx+nx*0.12,yBase+h*0.48,gz+nz*0.12,0.08,h-0.30,0.03,ry);
      box(base,steelPipe,gx+ux*(-s*0.03)+nx*0.17,yBase+h*0.48,gz+uz*(-s*0.03)+nz*0.17,0.025,h-0.30,0.10,ry);
      box(base,steelPipe,gx+ux*( s*0.03)+nx*0.17,yBase+h*0.48,gz+uz*( s*0.03)+nz*0.17,0.025,h-0.30,0.10,ry);
    }

    const openH=h-0.38;
    const openY=yBase+0.15+openH*0.5;
    if(mode==="closed"){
      box(base,shutter,x+nx*0.09,openY,z+nz*0.09,innerW-0.06,openH,0.08,ry);
      // Physical bottom steel T-bar handle & central lock plate on closed shutters
      box(base,darkMetal,x+nx*0.15,yBase+0.24,z+nz*0.15,innerW-0.14,0.06,0.06,ry);
      box(base,stainlessRailMat,x+nx*0.16,yBase+0.78,z+nz*0.16,0.14,0.16,0.04,ry);
    }else if(mode==="half"){
      box(base,interior,x+nx*0.04,openY,z+nz*0.04,innerW-0.08,openH-0.04,0.06,ry);
      box(base,shopGlass,x+nx*0.10,openY-openH*0.24,z+nz*0.10,innerW-0.06,openH*0.50,0.04,ry);
      box(base,shutter,x+nx*0.13,openY+openH*0.25,z+nz*0.13,innerW-0.06,openH*0.50,0.08,ry);
    }else if(recessDepth>0){
      // TRUE 3D RECESSED WALK-IN SHOP ROOM (depth = recessDepth into carved podium bay — ZERO flat sticker!)
      const rd=recessDepth;
      const roomMidX=x-nx*(rd*0.5), roomMidZ=z-nz*(rd*0.5);
      // Recessed back wall w/ shop mural/shelving backdrop pushed 1.55 m deep inside!
      box(base,interior,x-nx*(rd-0.06),openY,z-nz*(rd-0.06),innerW-0.04,openH,0.06,ry);
      // Real 3D interior floor, illuminated ceiling & left/right recessed walls
      box(base,roomFloor,roomMidX,yBase+0.15,roomMidZ,innerW,0.08,rd+0.10,ry);
      box(base,arcadeCeil,roomMidX,yBase+h-0.22,roomMidZ,innerW,0.08,rd+0.10,ry);
      for(const s of [-1,1]){
        box(base,roomWall,roomMidX+ux*(s*(innerW*0.5-0.04)),openY,roomMidZ+uz*(s*(innerW*0.5-0.04)),0.08,openH,rd+0.06,ry);
      }
      // Real glowing 3D overhead ceiling light bars inside the recessed room (warm amber or crisp white fluorescent!)
      const tubeMat=warmLight?arcadeLight:mat(0xf4faff,.2,0,{emissive:0xe8f4ff,emissiveIntensity:1.45});
      box(base,tubeMat,x-nx*(rd*0.36),yBase+h-0.29,z-nz*(rd*0.36),innerW*0.66,0.05,0.16,ry);
      box(base,tubeMat,x-nx*(rd*0.74),yBase+h-0.29,z-nz*(rd*0.74),innerW*0.58,0.05,0.14,ry);
      // Translucent glazed storefront panes & stainless mullions (leaving open walk-in doorway when openDoor is true!)
      if(openDoor){
        const sideW=innerW*0.28;
        for(const s of [-1,1]){
          box(base,clearLobbyGlass,x+ux*(s*(innerW*0.5-sideW*0.5))+nx*0.08,openY,z+uz*(s*(innerW*0.5-sideW*0.5))+nz*0.08,sideW,openH,0.03,ry);
          box(base,darkMetal,x+ux*(s*(innerW*0.5-sideW))+nx*0.10,openY,z+uz*(s*(innerW*0.5-sideW))+nz*0.10,0.055,openH,0.07,ry);
        }
        box(base,darkMetal,x+nx*0.10,yBase+h-0.78,z+nz*0.10,innerW-0.04,0.055,0.07,ry);
      }else{
        box(base,clearLobbyGlass,x+nx*0.08,openY,z+nz*0.08,innerW-0.04,openH,0.03,ry);
        box(base,darkMetal,x+ux*(-innerW*0.18)+nx*0.11,openY,z+uz*(-innerW*0.18)+nz*0.11,0.055,openH,0.07,ry);
        box(base,darkMetal,x+ux*( innerW*0.20)+nx*0.11,openY,z+uz*( innerW*0.20)+nz*0.11,0.055,openH,0.07,ry);
        box(base,darkMetal,x+nx*0.11,yBase+h-0.78,z+nz*0.11,innerW-0.04,0.05,0.07,ry);
        // Physical brushed stainless vertical door push-handles on double glass entrance doors!
        box(base,stainlessRailMat,x+ux*(-0.06)+nx*0.15,yBase+1.16,z+uz*(-0.06)+nz*0.15,0.025,0.52,0.05,ry);
        box(base,stainlessRailMat,x+ux*( 0.08)+nx*0.15,yBase+1.16,z+uz*( 0.08)+nz*0.15,0.025,0.52,0.05,ry);
      }
    }else{
      box(base,interior,x+nx*0.04,openY,z+nz*0.04,innerW-0.08,openH-0.04,0.06,ry);
      box(base,shopGlass,x+nx*0.12,openY,z+nz*0.12,innerW-0.04,openH,0.04,ry);
      box(base,darkMetal,x+ux*(-innerW*0.18)+nx*0.15,openY,z+uz*(-innerW*0.18)+nz*0.15,0.06,openH,0.07,ry);
      box(base,darkMetal,x+ux*( innerW*0.24)+nx*0.15,openY,z+uz*( innerW*0.24)+nz*0.15,0.06,openH,0.07,ry);
      box(base,darkMetal,x+nx*0.15,yBase+h-0.84,z+nz*0.15,innerW-0.04,0.05,0.07,ry);
    }
    if(fascia){
      const fh=fascia.h||0.66;
      const fy=yBase+h+fh*0.5-0.02;
      const fw=fascia.fullW?(w-0.06):(innerW+0.04);
      const fd=fascia.depth||0.30; // TRUE 3D BOX SIGNBOARD DEPTH (0.30 m) w/ metal side returns & top flashing!
      box(base,darkMetal,x+nx*(fd*0.5+0.04),fy,z+nz*(fd*0.5+0.04),fw+0.08,fh+0.06,fd,ry);
      // Brushed metal side-return end caps & top drip flashing hood + exposed galvanized L-brackets into concrete lintel!
      for(const s of [-1,1]){
        box(base,aluFrame,x+ux*(s*(fw*0.5+0.045))+nx*(fd*0.5+0.05),fy,z+uz*(s*(fw*0.5+0.045))+nz*(fd*0.5+0.05),0.025,fh+0.08,fd+0.02,ry);
      }
      box(base,aluFrame,x+nx*(fd*0.5+0.06),fy+fh*0.5+0.04,z+nz*(fd*0.5+0.06),fw+0.12,0.03,fd+0.06,ry);
      for(const bt of [-0.36, 0.36]){
        const bx=x+ux*(fw*bt), bz=z+uz*(fw*bt);
        beam(base,rustMetal,[bx+nx*0.02,fy+fh*0.5+0.26,bz+nz*0.02],[bx+nx*(fd+0.02),fy+fh*0.5+0.03,bz+nz*(fd+0.02)],0.03,0.03);
      }
      signPlate(base,fw,fh,x+nx*(fd+0.05),fy,z+nz*(fd+0.05),ry,(c,W,H)=>{
        if(fascia.paint){
          fascia.paint(c,W,H);
        }else{
          c.fillStyle=fascia.bg; c.fillRect(0,0,W,H);
          if(fascia.border){ c.strokeStyle=fascia.border; c.lineWidth=12; c.strokeRect(8,8,W-16,H-16); }
          if(fascia.txt){
            c.fillStyle=fascia.fg; c.textAlign="center"; c.textBaseline="middle";
            if(fascia.sub){
              c.font="bold 76px sans-serif"; c.fillText(fascia.txt,W/2,H*0.36,W*0.90);
              c.font="bold 38px sans-serif"; c.fillText(fascia.sub,W/2,H*0.76,W*0.90);
            }else{
              c.font="bold 88px sans-serif"; c.fillText(fascia.txt,W/2,H*0.52,W*0.88);
            }
          }
        }
      },fascia.em??0.26,fascia.cw??768,fascia.ch??160);
    }
    if(hasTubeLight){
      box(base,arcadeLight,x+nx*0.95,yBase+h+0.08,z+nz*0.95,1.3,0.04,0.07,ry);
    }
  }

  // Hanging vintage HK shop lightbox suspended cleanly under courtyard awning rafters (03/04/15!)
  function addHangingLightbox(x,y,z,w,h,txt,sub,bg,fg,border){
    box(base,darkMetal,x,y,z,w+0.08,h+0.08,0.14);
    box(base,darkMetal,x-w*0.34,y+h*0.5+0.25,z,0.025,0.50,0.025);
    box(base,darkMetal,x+w*0.34,y+h*0.5+0.25,z,0.025,0.50,0.025);
    for(const s of [-1,1]){
      signPlate(base,w,h,x,y,z+s*0.08,s>0?0:pi,(c,W,H)=>{
        c.fillStyle=bg; c.fillRect(0,0,W,H);
        if(border){ c.strokeStyle=border; c.lineWidth=12; c.strokeRect(8,8,W-16,H-16); }
        c.fillStyle=fg; c.textAlign="center"; c.textBaseline="middle";
        if(sub){
          c.font="bold 72px sans-serif"; c.fillText(txt,W/2,H*0.36,W*0.88);
          c.font="bold 42px sans-serif"; c.fillText(sub,W/2,H*0.76,W*0.86);
        }else{
          c.font="bold 86px sans-serif"; c.fillText(txt,W/2,H*0.52,W*0.88);
        }
      },0.34,512,180);
    }
  }

  // =========================================================================
  // 3. EAST COURTYARD SHOPS, HANGING LIGHTBOXES & ASYMMETRICAL TROPICAL PLANTING
  // Verified against 03_podium_2018.jpg, 04_podium_2020.jpg, 13/14/15_yc_yf_2015 & OSM!
  // =========================================================================
  // Raised concrete shopfront walkways & recessed iron drainage grates
  box(base,curbMat,18.75,Y.deck+0.10,19.0,1.95,0.20,67.0);
  box(base,curbMat,32.15,Y.deck+0.10,19.0,1.95,0.20,67.0,0.022);
  box(base,grateMat,19.86,Y.deck+0.012,19.0,0.30,0.02,65.0);
  box(base,grateMat,31.04,Y.deck+0.012,19.0,0.30,0.02,65.0,0.022);

  // ASYMMETRICAL NATURAL HONG KONG TROPICAL COURTYARD GREENERY (03_podium_2018.jpg & 13/14_yc_yf_2015!)
  // Graceful arching pointed-tip botanical palm/dracaena frond cards + irregular varied organic terracotta/ceramic pots!
  const frondGeo=hk.spray(197242,24);
  const leafDark=mat(0x28562b,.86,.02,{vertexColors:true,side:T.DoubleSide});
  const leafFresh=mat(0x3e7032,.84,.02,{vertexColors:true,side:T.DoubleSide});
  const stemMat=mat(0x5a4b3c,.92,.02);

  // Bespoke 256x128 transparent botanical palm/dracaena frond canvas texture with 22 tapering pointed leaflets (ZERO wooden planks!)
  const palmFrondTex=hk.canvas(256,128,(c,W,H)=>{
    c.clearRect(0,0,W,H);
    // Arching tapered midrib stem from left (base) to right (pointed drooping tip)
    c.strokeStyle="#3c5e2b"; c.lineWidth=4;
    c.beginPath(); c.moveTo(4,H*0.56); c.quadraticCurveTo(W*0.52,H*0.36,W-6,H*0.64); c.stroke();
    // 14 pairs of slender tapered pointed palm leaflets along the arching midrib!
    for(let i=0;i<14;i++){
      const t=0.06+i*0.066;
      const mx=4+(W-10)*t;
      const my=H*(0.56*(1-t)*(1-t)+2*0.36*(1-t)*t+0.64*t*t);
      const env=Math.sin(Math.min(1,t*1.08)*Math.PI);
      const len=(22+42*env)*(i%2?1.0:0.88);
      for(const dir of [-1,1]){
        const tipX=mx+len*0.56+10;
        const tipY=my+dir*len*(dir<0?0.78:0.86);
        c.fillStyle=(i+dir)%2===0?"#2f622c":"#447a34";
        c.beginPath();
        c.moveTo(mx-2,my);
        c.quadraticCurveTo(mx+len*0.32,my+dir*len*0.42,tipX,tipY);
        c.quadraticCurveTo(mx+len*0.18,my+dir*len*0.26,mx+4,my);
        c.closePath();
        c.fill();
      }
    }
  });
  const palmFrondMat=new T.MeshStandardMaterial({
    color:0xffffff,map:palmFrondTex,alphaTest:0.38,roughness:0.74,metalness:0.02,side:T.DoubleSide
  });
  const frondCardGeo=new T.PlaneGeometry(1.18,0.58);
  frondCardGeo.translate(0.56,0,0); // Pivot cleanly at frond base stem!

  function addTropicalPalm(x,yBase,z,height,seed){
    const r=hk.rng(seed);
    const pMat=r()<0.5?terracottaMat:ceramicDarkMat;
    tube(base,pMat,x,yBase+0.26,z,0.20,0.52,0.28,10);
    box(base,mat(0x3f3024,.96,.01),x,yBase+0.53,z,0.38,0.04,0.38);
    // 1 or 2 slender slightly leaning woody dracaena/palm trunks
    const nStems=r()<0.6?2:1;
    for(let s=0;s<nStems;s++){
      const sh=height*(s===0?1.0:0.72);
      const leanX=(r()-.5)*0.34, leanZ=(r()-.5)*0.34;
      const p0=[x+s*0.11,yBase+0.48,z-s*0.09];
      const p1=[x+leanX,yBase+0.48+sh*0.74,z+leanZ];
      beam(base,stemMat,p0,p1,0.055,0.055);
      // Radiating natural 3D crown of 11 graceful arching pointed-tip palm fronds!
      for(let k=0;k<11;k++){
        const ang=k*(2*pi/11)+r()*0.35;
        const sc=0.72+r()*0.44;
        const pitch=(k%3===0?0.36:k%3===1?0.05:-0.26)+(r()-.5)*0.15;
        const frond=new T.Mesh(frondCardGeo,palmFrondMat);
        frond.position.set(p1[0],p1[1]+(k%3===0?0.10:-0.04),p1[2]);
        frond.rotation.set(0.32*(k%2?1:-1),ang,pitch);
        frond.scale.set(sc,sc,1);
        base.add(frond);
      }
      kit.emit(base,s===0?leafDark:leafFresh,frondGeo,p1[0],p1[1]+0.06,p1[2],0.56,0.52,0.56,seed+s);
    }
  }

  // Left concrete planter troughs along East Courtyard walkway with dense varied foliage & ORGANIC irregular clustered pots!
  for(const [px,pz,pl,sd] of [[20.55,44.5,6.2,11],[20.55,26.0,5.4,22],[20.55,9.5,4.2,33]]){
    box(base,pierTerrazzoMat,px,Y.deck+0.32,pz,0.76,0.64,pl);
    box(base,mat(0x3a2d22,.96,.01),px,Y.deck+0.65,pz,0.62,0.05,pl-0.16);
    const pr=hk.rng(sd*77);
    const nClump=Math.round(pl/0.62);
    for(let k=0;k<nClump;k++){
      const lz=pz-pl*0.45+(pl*0.90)*(k/(nClump-1))+(pr()-.5)*0.22;
      const sc=0.42+pr()*0.46;
      kit.emit(base,k%2?leafDark:leafFresh,frondGeo,px+(pr()-.5)*0.20,Y.deck+0.86+sc*0.36,lz,sc*0.95,sc*1.18,sc*0.95,pr()*6.2);
    }
  }
  // Hand-curated ORGANIC irregular cluster of varied pots (heights 0.22..0.52 m, varied widths, clay/ceramic/plastic finishes, staggered X/Z!)
  const potCluster=[
    [21.02, 47.4, 0.20, 0.44, terracottaMat, 0.52],
    [21.32, 46.8, 0.13, 0.24, clayPaleMat,   0.32],
    [21.05, 45.1, 0.18, 0.34, ceramicDarkMat,0.44],
    [21.40, 44.3, 0.12, 0.22, plasticPotMat, 0.30],
    [21.08, 42.1, 0.22, 0.50, terracottaMat, 0.58],
    [21.18, 28.4, 0.19, 0.40, ceramicDarkMat,0.48],
    [21.00, 26.2, 0.14, 0.26, clayPaleMat,   0.36],
    [21.28, 24.1, 0.21, 0.46, terracottaMat, 0.54],
    [21.06, 10.6, 0.17, 0.36, plasticPotMat, 0.44]
  ];
  potCluster.forEach(([cx,cz,rad,ph,pMat,fSc],idx)=>{
    tube(base,pMat,cx,Y.deck+ph*0.5,cz,rad*0.78,ph,rad,9);
    kit.emit(base,idx%2?leafDark:leafFresh,frondGeo,cx,Y.deck+ph+fSc*0.42,cz,fSc*0.95,fSc*1.15,fSc*0.95,idx*2.3);
  });
  // 3 asymmetrical 2.4–3.1 m tall tropical palms/dracaenas (graceful arching pointed fronds, ZERO wooden planks!)
  addTropicalPalm(20.55, Y.deck+0.62, 42.5, 2.55, 501);
  addTropicalPalm(23.10, Y.deck,      26.8, 3.05, 502);
  addTropicalPalm(27.95, Y.deck,      33.5, 2.70, 503);
  // Subtle asymmetrical planter cluster on one side of West Courtyard (07_montane_lobby_2018.jpg!)
  box(base,pierTerrazzoMat,-16.2,Y.deck+0.32,26.0,0.76,0.64,5.2);
  box(base,mat(0x3a2d22,.96,.01),-16.2,Y.deck+0.65,26.0,0.62,0.05,5.0);
  for(let k=0;k<7;k++) kit.emit(base,k%2?leafDark:leafFresh,frondGeo,-16.2,Y.deck+0.96,23.6+k*0.80,0.46,0.64,0.46,k*1.9);
  addTropicalPalm(-16.2, Y.deck+0.62, 24.5, 2.45, 504);

  // Authentic red HK courtyard rubbish bins (03_podium_2018 & 15_yc_yf_2015_C!)
  for(const [bx,bz] of [[20.5,48.5],[20.5,16.5],[30.1,36.0],[30.1,15.5],[-15.2,21.5]]){
    tube(base,binRed,bx,Y.deck+0.38,bz,0.24,0.76,0.26,10);
    tube(base,darkMetal,bx,Y.deck+0.78,bz,0.27,0.06,0.27,10);
  }

  // 3a. EAST COURTYARD WEST WALL (Yick Cheong E wall, X = 17.80, facing +X -> nx=1, nz=0)
  // Top of bays meets awning ledger cleanly at Y = 4.95 m (ZERO blank mezzanine wall!)
  const ycEastBays=[
    {z:49.8, w:5.8, mode:"half",   interior:shopIntRetail,   shutter:shutterMat, hasTubeLight:true},
    {z:43.8, w:5.8, mode:"open",   interior:shopIntRetail,   hasTubeLight:true},
    {z:37.8, w:5.8, mode:"closed", shutter:shutterMat},
    {z:31.8, w:5.8, mode:"open",   interior:shopIntHardware, fascia:{txt:"",bg:"#e8e4da",fg:"#1e3628",border:"#486652",h:0.56}, hasTubeLight:true},
    {z:25.8, w:5.8, mode:"open",   interior:shopIntFood,     fascia:{txt:"泰 歡 迎",sub:"THAI WELCOME",bg:"#153268",fg:"#ffe27a",border:"#e4be58",em:0.34,h:0.60}, hasTubeLight:true},
    {z:19.8, w:5.8, mode:"half",   interior:shopIntFood},
    {z:13.8, w:5.8, mode:"open",   interior:shopIntRetail,   hasTubeLight:true},
    {z: 7.8, w:5.8, mode:"open",   interior:shopIntHardware, fascia:{bg:"#1c4a82",border:"#d6dce4",em:0.18,h:0.56}},
    {z: 1.8, w:5.8, mode:"closed", shutter:shutterMat},
    {z:-4.2, w:5.8, mode:"half",   interior:shopIntRetail},
    {z:-10.2,w:5.2, mode:"open",   interior:shopIntFood}
  ];
  for(const b of ycEastBays) buildShopBay(17.78,Y.deck+0.20,b.z, 1,0, b.w,2.60,b);
  // Hanging illuminated HK lightbox verified in 03_podium_2018.jpg ("泰歡迎 THAI WELCOME")!
  addHangingLightbox(19.65,Y.deck+2.42,26.0,1.45,0.52,"泰 歡 迎","THAI WELCOME","#16346c","#ffe278","#e2bc54");

  // 3b. EAST COURTYARD EAST WALL (Yick Fat W wall, X = 33.86..32.30, facing -X -> nx=-1, nz=0)
  const yfWallX=z=>33.86+(32.30-33.86)*((z+14.76)/69.92);

  // % ARABICA Hong Kong Monster Mansion (Shop 3, G/F Yick Fat, Z = 44.3)
  // Clean non-overlapping X layering (ZERO Z-fighting!) & 100% unobstructed "% ΔRΔBICΔ" + "%" blade below awning eave!
  const ax=yfWallX(44.3)-0.04, az=44.3;
  // Crisp minimalist white architectural surround frame (left/right piers + top fascia lintel + bottom stallriser)
  box(base,arabicaWhite,ax,Y.deck+2.30,az,0.28,0.74,6.40); // Upper white fascia header (Y.deck+1.93 .. Y.deck+2.67)
  box(base,arabicaWhite,ax,Y.deck+1.06,az-2.92,0.28,1.76,0.56); // North pier
  box(base,arabicaWhite,ax,Y.deck+1.06,az+2.92,0.28,1.76,0.56); // South pier
  box(base,arabicaWhite,ax,Y.deck+0.24,az,0.28,0.22,6.40); // Bottom plinth
  // Recessed warm oak & espresso counter interior cleanly behind glass (no Z-fighting!)
  box(base,shopIntArabica,ax+0.02,Y.deck+1.14,az,0.08,1.58,5.28);
  box(base,shopGlass,ax-0.09,Y.deck+1.14,az,0.04,1.58,5.28);
  box(base,darkMetal,ax-0.12,Y.deck+1.14,az-1.35,0.05,1.58,0.05);
  box(base,darkMetal,ax-0.12,Y.deck+1.14,az+1.35,0.05,1.58,0.05);
  signPlate(base,4.40,0.46,ax-0.16,Y.deck+2.28,az-0.12,-pi/2,(c,W,H)=>{
    c.fillStyle="#f7f7f5"; c.fillRect(0,0,W,H);
    c.fillStyle="#151515"; c.font="bold 96px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("%  ΔRΔBICΔ",W/2,H*0.52,W*0.80);
  },0.34,768,144);
  box(base,arabicaWhite,ax-0.78,Y.deck+2.14,az+3.18,0.68,0.68,0.12);
  for(const s of [-1,1]){
    signPlate(base,0.62,0.62,ax-0.78,Y.deck+2.14,az+3.18+s*0.07,s>0?0:pi,(c,W,H)=>{
      c.fillStyle="#fafaf8"; c.fillRect(0,0,W,H);
      c.fillStyle="#141414"; c.font="bold 175px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
      c.fillText("%",W/2,H*0.54,W*0.76);
    },0.46,256,256);
  }

  const yfWestBays=[
    {z:50.4, w:5.6, mode:"closed", shutter:shutterMat},
    {z:38.2, w:5.6, mode:"open",   interior:shopIntFood, hasTubeLight:true},
    {z:32.2, w:5.8, mode:"open",   interior:shopIntFood, fascia:{txt:"真 惠 乾 洗 公 司",bg:"#edf5ee",fg:"#135c32",border:"#166838",em:0.28,h:0.56}, hasTubeLight:true},
    {z:26.2, w:5.8, mode:"closed", shutter:shutterMat},
    {z:20.2, w:5.8, mode:"open",   interior:shopIntRetail, hasTubeLight:true},
    {z:14.2, w:5.8, mode:"open",   interior:shopIntFood,   hasTubeLight:true},
    {z: 8.2, w:5.8, mode:"half",   interior:shopIntHardware},
    {z: 2.2, w:5.8, mode:"open",   interior:shopIntRetail},
    {z:-3.8, w:5.8, mode:"closed", shutter:shutterMat},
    {z:-9.8, w:5.4, mode:"open",   interior:shopIntFood}
  ];
  for(const b of yfWestBays) buildShopBay(yfWallX(b.z),Y.deck+0.20,b.z, -1,0, b.w,2.60,b);
  // Hanging illuminated HK lightbox verified in 15_yc_yf_2015_C.jpg ("真惠 乾洗")!
  addHangingLightbox(31.25,Y.deck+2.36,32.5,1.52,0.52,"真 惠 乾 洗","LAUNDRY","#edf5ee","#135c32","#166838");

  // Weathered translucent yellowed-clear PVC rain curtains hanging along courtyard awning outer drip edges (04_podium_2020.jpg!)
  for(const [cx,cz,cl] of [[20.32,39.5,3.2],[20.32,29.5,3.8],[20.32,16.5,3.6],[30.48,35.5,3.4],[30.48,24.0,3.8],[30.48,11.0,3.6]]){
    box(base,tarpCurtainMat,cx,Y.deck+1.74,cz,0.025,1.98,cl);
  }
  buildShopBay(19.9,Y.deck+0.20,-14.74, 0,1, 4.2,2.60,{mode:"closed",shutter:shutterMat});
  buildShopBay(30.4,Y.deck+0.20,-14.74, 0,1, 6.2,2.60,{mode:"half",interior:shopIntRetail});

  // =========================================================================
  // 4. WEST COURTYARD SHOPS (Montane Mansion E & Yick Cheong W — NO vent shaft!)
  // =========================================================================
  box(base,curbMat,-18.30,Y.deck+0.10,15.0,1.95,0.20,72.0,-0.009);
  box(base,curbMat,-2.75,Y.deck+0.10,15.0,1.95,0.20,74.0);
  box(base,grateMat,-17.15,Y.deck+0.012,15.0,0.30,0.02,70.0,-0.009);
  box(base,grateMat,-3.90,Y.deck+0.012,15.0,0.30,0.02,72.0);

  const montaneWallX=z=>-19.53+(-18.92+19.53)*((z+9.55)/62.02);
  const wModes=["half","open","half","closed","open","open","half","closed","open","open","half"];
  const wInts=[shopIntRetail,shopIntRetail,shopIntFood,shopIntHardware,shopIntRetail,shopIntFood,shopIntRetail,shopIntHardware,shopIntFood,shopIntRetail,shopIntHardware];
  for(let i=0;i<11;i++){
    const z=47.0-i*6.2;
    buildShopBay(montaneWallX(z),Y.deck+0.20,z, 1,0, 5.8,2.60,{
      mode:wModes[i], interior:wInts[i], shutter:shutterMat,
      fascia:i===6?{txt:"LAUNDRY",bg:"#f4f5f8",fg:"#204286",border:"#c42828",em:0.34,h:0.56}:null,
      hasTubeLight:(i%2===1)
    });
    buildShopBay(-1.80,Y.deck+0.20,z+1.5, -1,0, 5.8,2.60,{
      mode:wModes[(i+3)%wModes.length], interior:wInts[(i+4)%wInts.length], shutter:shutterMat,
      hasTubeLight:(i%2===0)
    });
  }
  // Real projecting illuminated "LAUNDRY" hanging sign inside West Courtyard (07_montane_lobby_2018.jpg; Chinese characters obscured by glare)
  addHangingLightbox(-16.9,Y.deck+2.38,-14.5,1.58,0.60,"LAUNDRY",null,"#f6f7fa","#1c428a","#c82228");
  buildShopBay(-16.9,Y.deck+0.20,-24.60, 0,1, 4.4,2.60,{mode:"closed",shutter:shutterMat});
  buildShopBay(-6.0,Y.deck+0.20,-24.60, 0,1, 7.6,2.60,{mode:"half",interior:shopIntRetail});

  // =========================================================================
  // 5. OPEN PASS-THROUGH LOBBIES (07_montane_lobby_2018.jpg & 08_yick_fat_lobby_2018.jpg!)
  // =========================================================================

  // 5a. Yick Fat East Arcade Pass-Through Corridor (X = 22.4..26.8, Z = -35.8..-14.76)
  // Glossy light-grey speckled granite floor (NO diamonds!), high-gloss brown ceramic wall tiles,
  // gleaming brushed 304 stainless mailbox bank & warm translucent Quarry Bay Veterinary Clinic!
  box(base,yickFatFloorMat,24.60,Y.deck+0.01,-22.2,4.36,0.03,14.8);
  box(base,yickFatTileMat,22.45,Y.deck+1.43,-24.5,0.06,2.86,19.4);
  box(base,yickFatTileMat,26.75,Y.deck+1.43,-24.5,0.06,2.86,19.4);
  // Square recessed egg-crate fluorescent light panels down ceiling (08_yick_fat_lobby_2018.jpg!)
  for(let cz=-33.0;cz<=-16.0;cz+=3.0){
    box(base,darkMetal,24.60,4.04,cz,1.58,0.05,0.82);
    box(base,arcadeLight,24.60,4.02,cz,1.46,0.04,0.70);
  }
  // Brown tiled base plinth + gleaming brushed 304 stainless-steel residential mailbox bank + envelopes on top ledge!
  box(base,yickFatTileMat,22.64,Y.deck+0.35,-22.2,0.40,0.70,7.60);
  const mailboxBoxMat=[mailboxMat,stainlessRailMat,stainlessRailMat,stainlessRailMat,stainlessRailMat,stainlessRailMat];
  box(base,mailboxBoxMat,22.66,Y.deck+1.35,-22.2,0.34,1.38,7.40);
  // Crisp stainless top/bottom trim molding & scattered white mail envelopes along top ledge (08_yick_fat_lobby_2018.jpg!)
  box(base,stainlessRailMat,22.66,Y.deck+2.06,-22.2,0.38,0.04,7.48);
  for(const mz of [-24.6,-23.1,-21.4,-19.8]) box(base,arabicaWhite,22.68,Y.deck+2.10,mz,0.18,0.03,0.34,0.12);
  // Quarry Bay Veterinary Clinic (鰂魚涌寵物診所) — translucent warm-white glass clinic storefront + flush soffit bulkhead!
  box(base,vetClinicGlassMat,26.64,Y.deck+1.06,-22.0,0.08,2.10,5.60);
  box(base,stainlessRailMat,26.58,Y.deck+1.06,-22.0,0.04,2.12,0.05);
  box(base,stainlessRailMat,26.58,Y.deck+1.06,-24.78,0.05,2.12,0.05);
  box(base,stainlessRailMat,26.58,Y.deck+1.06,-19.22,0.05,2.12,0.05);
  // Flush bulkhead fascia housing meeting ceiling cleanly (ZERO floating white top edge!)
  box(base,darkMetal,26.58,Y.deck+2.48,-22.0,0.22,0.74,5.88);
  signPlate(base,5.80,0.68,26.46,Y.deck+2.48,-22.0,-pi/2,(c,W,H)=>{
    c.fillStyle="#dcd8d0"; c.fillRect(0,0,W,H);
    c.fillStyle="#22262c"; c.font="bold 72px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("鰂 魚 涌 寵 物 診 所",W/2,H*0.36,W*0.90);
    c.font="bold 40px sans-serif";
    c.fillText("QUARRY BAY VETERINARY CLINIC",W/2,H*0.74,W*0.90);
  },0.28,768,160);
  // Clean dark bronze north portal surround onto King's Road
  box(base,darkMetal,22.46,2.05,-35.65,0.22,4.10,0.32);
  box(base,darkMetal,26.74,2.05,-35.30,0.22,4.10,0.32);
  box(base,darkMetal,24.60,3.26,-35.48,4.46,0.14,0.36,-0.09);

  // 5b. Montane Mansion / Oceanic Mansion Semi-Open Pass-Through Lobby (X = -14.6..-10.2, Z = -42.5..-24.63)
  // EXACT MATCH to 07_montane_lobby_2018.jpg (LEFT = +X Management Office & tiled columns; RIGHT = -X wooden waiting bench!):
  box(base,montaneFloorMat,-12.40,Y.deck+0.01,-30.8,4.36,0.03,12.2);
  // Darker ribbed linear metallic ceiling slats + bright warm glowing circular downlights (07_montane_lobby_2018.jpg!)
  const slatDark=metal(0x4c5258,.32);
  for(let cz=-39.5;cz<=-24.8;cz+=0.42){
    box(base,slatDark,-12.40,4.045,cz,4.36,0.028,0.14);
  }
  const lobbyDownlight=mat(0xfff4d4,.25,0,{emissive:0xffe6a6,emissiveIntensity:1.65});
  for(let cz=-39.0;cz<=-25.5;cz+=2.6){
    tube(base,lobbyDownlight,-13.4,4.02,cz,0.12,0.04,0.12,10);
    tube(base,lobbyDownlight,-11.4,4.02,cz,0.12,0.04,0.12,10);
  }
  // Glossy warm cream stone tiled walls (leaving true 3D recessed pocket open on LEFT/+X wall at Z = -33.2..-27.2!)
  box(base,montaneWallMat,-14.54,Y.deck+1.43,-33.0,0.06,2.86,16.8);
  box(base,montaneWallMat,-10.26,Y.deck+1.43,-37.3,0.06,2.86,8.2);
  box(base,montaneWallMat,-10.26,Y.deck+1.43,-25.9,0.06,2.86,2.6);
  // REAL 3D 1.4 m DEEP RECESSED WARM-LIT MANAGEMENT OFFICE ROOM ON LEFT (+X, X = -10.25..-8.80, Z = -33.2..-27.2)!
  const officeWallMat=mat(0xeedeb8,.62,.02,{emissive:0xffdfa0,emissiveIntensity:0.55});
  box(base,officeWallMat,-8.82,Y.deck+1.40,-30.2,0.08,2.80,5.96); // Back warm cream office wall
  box(base,officeWallMat,-9.52,Y.deck+1.40,-33.16,1.42,2.80,0.08); // North office side wall
  box(base,officeWallMat,-9.52,Y.deck+1.40,-27.24,1.42,2.80,0.08); // South office side wall
  box(base,arcadeLight,-9.52,Y.deck+2.68,-30.2,0.28,0.05,4.20); // Glowing overhead office fluorescent tube!
  // Real 3D dark-wood security counter desk, green notice board & red HK wall calendar inside Management Office!
  box(base,mat(0x6e4b30,.68,.04),-9.65,Y.deck+0.48,-31.1,0.58,0.96,3.70);
  box(base,mat(0xd8c8a8,.56,.04),-9.65,Y.deck+0.99,-31.1,0.66,0.06,3.78);
  box(base,mat(0x2d5c3e,.72,.02),-8.90,Y.deck+1.68,-31.6,0.05,0.88,1.55); // Green notice board inside office
  box(base,mat(0xc82824,.64,.02),-8.90,Y.deck+1.96,-30.1,0.05,0.26,0.44); // Red HK wall calendar top
  box(base,arabicaWhite,-8.90,Y.deck+1.64,-30.1,0.05,0.42,0.44);          // Calendar white sheet
  // Lower cream stone dwarf wall + CRYSTAL-CLEAR transparent glass window + aluminum mullions + OPEN walk-in office doorway!
  box(base,montaneWallMat,-10.26,Y.deck+0.48,-31.1,0.12,0.96,3.96);
  box(base,clearLobbyGlass,-10.24,Y.deck+1.52,-31.1,0.03,1.16,3.90);
  for(const mz of [-33.04,-31.76,-30.46,-29.16]){
    box(base,aluFrame,-10.22,Y.deck+1.52,mz,0.06,1.18,0.05);
  }
  box(base,aluFrame,-10.22,Y.deck+0.98,-31.1,0.06,0.05,3.94);
  box(base,aluFrame,-10.22,Y.deck+2.10,-30.2,0.08,0.06,5.88);
  box(base,aluFrame,-10.22,Y.deck+1.05,-27.32,0.06,2.10,0.06); // Open office doorway jamb (Z = -29.1..-27.3 is OPEN!)
  // Embossed stone-mounted Management Office plaque directly above glass & doorway (facing -X into lobby!)
  signPlate(base,4.80,0.66,-10.24,Y.deck+2.46,-30.2,-pi/2,(c,W,H)=>{
    c.fillStyle="#c0b6a6"; c.fillRect(0,0,W,H);
    c.fillStyle="#3a3026"; c.font="bold 68px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("海山樓  海景樓",W/2,H*0.36,W*0.88);
    c.font="bold 44px sans-serif";
    c.fillText("業主立案法團  管理處",W/2,H*0.74,W*0.88);
  },0.16,640,160);
  // Iconic square beige-and-brown-banded GLOSSY ceramic-tiled columns standing IN FRONT of Management Office on LEFT (+X)!
  for(const pz of [-29.3, -25.2]){
    box(base,montaneColMat,-11.45,Y.deck+1.44,pz,0.58,2.88,0.58);
    for(const sx of [-0.29,0.29]) for(const sz of [-0.29,0.29]){
      box(base,stainlessRailMat,-11.45+sx,Y.deck+1.44,pz+sz,0.03,2.86,0.03);
    }
  }
  // Wooden resident waiting bench on RIGHT (-X) wall matching 07_montane_lobby_2018.jpg!
  box(base,mat(0x6e4b30,.72,.04),-14.22,Y.deck+0.44,-29.2,0.48,0.08,3.8);
  box(base,darkMetal,-14.22,Y.deck+0.22,-30.6,0.42,0.44,0.08);
  box(base,darkMetal,-14.22,Y.deck+0.22,-27.8,0.42,0.44,0.08);
  // Clean dark bronze framed King's Road portal opening (nicely encloses vestibule, eliminates bright white diagonal wedge in 05/10!)
  box(base,darkMetal,-14.52,1.65,-43.78,0.22,3.30,0.34);
  box(base,darkMetal,-10.28,1.65,-42.84,0.22,3.30,0.34);
  box(base,darkMetal,-12.40,3.26,-43.31,4.52,0.16,0.38,-0.22);
  box(base,arcadeLight,-12.40,3.18,-42.60,2.80,0.04,0.32,-0.22);

  // =========================================================================
  // 6. KING'S ROAD FRONTAGE: EAST PAVILION DEEP RECESSED MALL PORTAL, SHOPS & PUBLIC BANK
  // =========================================================================

  // 6a. East Pavilion Deep Recessed Walkable Mall Entrance (2.6 m deep warm portal under 東匯坊, 06 & 09!)
  // Ceiling soffit & warm recessed downlights under overhanging white curved drum
  for(let i=0;i<7;i++){
    const am=0.10+i*0.21;
    const rx=CORNER.cx+(CORNER.r-1.05)*Math.sin(am);
    const rz=CORNER.cz-(CORNER.r-1.05)*Math.cos(am);
    box(base,arcadeCeil,rx,3.60,rz,1.95,0.10,2.30,-am);
    if(i>=2&&i<=4){
      tube(base,arcadeLight,CORNER.cx+(CORNER.r-0.85)*Math.sin(am),3.52,CORNER.cz-(CORNER.r-0.85)*Math.cos(am),0.14,0.04,0.14,8);
    }
  }
  // Curved colonnade piers supporting overhanging drum (clean smooth warm cream-stone columns!)
  for(const am of [0.06, 0.34, 0.94, 1.18]){
    box(base,pierTerrazzoMat,CORNER.cx+(CORNER.r-0.22)*Math.sin(am),1.82,CORNER.cz-(CORNER.r-0.22)*Math.cos(am),0.44,3.64,0.44,-am);
  }
  // Deep recessed warm-lit mall entrance vestibule right behind the open curve (r = CORNER.r - 2.35 m, ang = 0.64!)
  const entA=0.64, entR=CORNER.r-2.20;
  const ex=CORNER.cx+entR*Math.sin(entA), ez=CORNER.cz-entR*Math.cos(entA);
  box(base,eastArcadeIntMat,ex,1.72,ez,3.40,3.20,0.12,pi-entA);
  box(base,shopGlass,CORNER.cx+(entR+0.12)*Math.sin(entA),1.72,CORNER.cz-(entR+0.12)*Math.cos(entA),3.45,3.26,0.05,pi-entA);
  box(base,darkMetal,CORNER.cx+(entR+0.16)*Math.sin(entA),1.72,CORNER.cz-(entR+0.16)*Math.cos(entA),0.08,3.26,0.08,pi-entA);
  // Warm illuminated orange hanging lantern inside recessed East Pavilion doorway (06_kings_rd_2020.jpg!)
  signPlate(base,1.45,0.50,CORNER.cx+(entR+0.35)*Math.sin(entA),2.88,CORNER.cz-(entR+0.35)*Math.cos(entA),pi-entA,(c,W,H)=>{
    c.fillStyle="#d8681c"; c.fillRect(0,0,W,H);
    c.fillStyle="#fff6dc"; c.font="bold 96px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("東 匯 坊",W/2,H*0.52,W*0.84);
  },0.55,512,160);
  // Dark granite entry threshold step inside East Pavilion arcade
  box(base,darkConcrete,CORNER.cx+(entR+0.90)*Math.sin(entA),0.06,CORNER.cz-(entR+0.90)*Math.cos(entA),3.80,0.12,1.90,pi-entA);
  // Flanking corner bays: west bay (estate agency glass) & east Yau Man St corner closed dark teal-blue roller shutter (06_kings_rd_2020!)
  const wA=0.20, wR=CORNER.r-0.62;
  box(base,shopIntProperty,CORNER.cx+wR*Math.sin(wA),1.72,CORNER.cz-wR*Math.cos(wA),1.85,3.18,0.10,pi-wA);
  box(base,shopGlass,CORNER.cx+(wR+0.09)*Math.sin(wA),1.72,CORNER.cz-(wR+0.09)*Math.cos(wA),1.88,3.24,0.04,pi-wA);
  for(const sA of [1.10, 1.34]){
    const sR=CORNER.r-0.55;
    box(base,shutterBlueMat,CORNER.cx+sR*Math.sin(sA),1.72,CORNER.cz-sR*Math.cos(sA),1.72,3.44,0.10,pi-sA);
    box(base,darkMetal,CORNER.cx+(sR+0.05)*Math.sin(sA-0.11),1.72,CORNER.cz-(sR+0.05)*Math.cos(sA-0.11),0.07,3.44,0.10,pi-sA);
  }

  function kingsSign(x,z,ry,w,h,y,paint,em=0.22,cw=1024,ch=256){
    signPlate(base,w,h,x,y,z,ry,paint,em,cw,ch);
  }

  // 6b. Segment 1: Yick Fat King's Road Frontage (25.17,-35.64)->(45.96,-33.76)
  const ryYF=pi-0.088;
  const nYF=[Math.sin(ryYF),Math.cos(ryYF)];
  const yfWallZ=x=>-35.64+(x-25.17)*(1.88/20.79);
  buildShopBay(41.2,0.0,yfWallZ(41.2), nYF[0],nYF[1], 7.4,2.82,{mode:"open",interior:shopIntProperty});
  kingsSign(41.2,yfWallZ(41.2)-0.36,ryYF,7.2,0.88,3.24,(c,W,H)=>{
    c.fillStyle="#6c2320"; c.fillRect(0,0,W,H);
    c.strokeStyle="#e0b660"; c.lineWidth=10; c.strokeRect(8,8,W-16,H-16);
    c.fillStyle="#f4d482"; c.font="bold 90px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("世紀21 高雄行",W/2,H*0.52,W*0.88);
  },0.22,768,160);
  // 四季冰室 uses its dedicated Cha Chaan Teng interior (NOT duplicated anywhere else!)
  buildShopBay(32.8,0.0,yfWallZ(32.8), nYF[0],nYF[1], 8.2,2.82,{mode:"open",interior:shopIntChaChaanTeng});
  kingsSign(32.8,yfWallZ(32.8)-0.36,ryYF,8.0,0.90,3.24,(c,W,H)=>{
    c.fillStyle="#422618"; c.fillRect(0,0,W,H);
    c.fillStyle="#f0c862"; c.font="bold 96px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("四 季 冰 室",W/2,H*0.52,W*0.86);
  },0.26,768,160);
  // Compact proportional building plaque above East Arcade opening
  kingsSign(24.6,yfWallZ(24.6)-0.32,ryYF,4.2,0.78,4.65,(c,W,H)=>{
    c.fillStyle="#24303c"; c.fillRect(0,0,W,H);
    c.strokeStyle="#d6b462"; c.lineWidth=10; c.strokeRect(8,8,W-16,H-16);
    c.fillStyle="#f7df94"; c.font="bold 82px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("益發大廈 1048–1056",W/2,H*0.38,W*0.90);
    c.fillStyle="#ffffff"; c.font="bold 42px sans-serif";
    c.fillText("YICK FAT BUILDING",W/2,H*0.76,W*0.90);
  },0.24,768,180);

  // Reusable TRUE 2.1 m DEEP RECESSED WALK-IN ENTRANCE PORTAL helper (益昌大廈 1046, 福昌樓 1032-1044 & 大眾銀行!)
  function buildRecessedEntrance(x,zFront,ry,w,h,depth,{interior=resLobbyIntMat,frameMat=stainlessRailMat,isBank=false}={}){
    const nx=Math.sin(ry), nz=Math.cos(ry); // Outward normal toward King's Road (-Z)
    const ux=Math.cos(ry), uz=-Math.sin(ry);
    const ix=-nx, iz=-nz; // Inward into physically carved podium pocket (+Z)
    // Recessed ceiling soffit + glowing warm/white recessed ceiling downlights!
    box(base,arcadeCeil,x+ix*(depth*0.5),h-0.06,zFront+iz*(depth*0.5),w+0.08,0.12,depth+0.10,ry);
    for(const off of [-w*0.24, w*0.24]){
      tube(base,arcadeLight,x+ux*off+ix*(depth*0.48),h-0.14,zFront+uz*off+iz*(depth*0.48),0.14,0.04,0.14,10);
    }
    // Polished terrazzo/granite recessed threshold floor & front entrance step
    box(base,montaneFloorMat,x+ix*(depth*0.5),0.06,zFront+iz*(depth*0.5),w+0.08,0.12,depth+0.10,ry);
    box(base,darkConcrete,x+nx*0.18,0.04,zFront+nz*0.18,w+0.36,0.08,0.42,ry);
    // Tiled recessed left & right vestibule side walls + clean flanking pilasters
    for(const s of [-1,1]){
      box(base,montaneWallMat,x+ux*(s*(w*0.5-0.04))+ix*(depth*0.5),h*0.5,zFront+uz*(s*(w*0.5-0.04))+iz*(depth*0.5),0.08,h,depth,ry);
      box(base,pierTerrazzoMat,x+ux*(s*(w*0.5+0.12))+nx*0.04,h*0.5,zFront+uz*(s*(w*0.5+0.12))+nz*0.04,0.28,h+0.08,0.34,ry);
    }
    // Deep recessed glowing interior back wall behind crystal-clear double automatic/security glass doors!
    const bx=x+ix*(depth-0.16), bz=zFront+iz*(depth-0.16);
    box(base,interior,bx,h*0.48,bz,w-0.16,h-0.24,0.10,ry);
    // Double stainless/bronze glass doors with transom bar & vertical pull handles!
    const dx=x+ix*(depth-0.34), dz=zFront+iz*(depth-0.34);
    box(base,clearLobbyGlass,dx,h*0.48,dz,w-0.16,h-0.22,0.04,ry);
    box(base,frameMat,dx,h-0.58,dz,w-0.14,0.06,0.07,ry); // Door transom bar
    for(const off of [-w*0.48, -w*0.24, 0, w*0.24, w*0.48]){
      box(base,frameMat,dx+ux*off,h*0.48,dz+uz*off,0.055,h-0.22,0.07,ry);
    }
    // Twin gleaming stainless door pull handles!
    box(base,stainlessRailMat,dx+ux*(-0.14)+nx*0.06,1.18,dz+uz*(-0.14)+nz*0.06,0.03,0.72,0.05,ry);
    box(base,stainlessRailMat,dx+ux*( 0.14)+nx*0.06,1.18,dz+uz*( 0.14)+nz*0.06,0.03,0.72,0.05,ry);
    if(isBank){
      // Illuminated recessed ATM kiosk alcove on the side of Public Bank vestibule (318° & 10_yc_yf_2022_2!)
      const ax=x+ux*(w*0.36)+ix*(depth*0.42), az=zFront+uz*(w*0.36)+iz*(depth*0.42);
      box(base,darkMetal,ax,1.25,az,0.78,1.95,0.42,ry);
      box(base,mat(0x68d4ff,.3,0,{emissive:0x60ccff,emissiveIntensity:0.95}),ax+nx*0.22,1.42,az+nz*0.22,0.46,0.34,0.03,ry);
      box(base,mat(0xc81622,.4,0,{emissive:0xc81622,emissiveIntensity:0.35}),ax+nx*0.22,1.96,az+nz*0.22,0.68,0.28,0.03,ry);
    }else{
      // Stainless resident security intercom keypad & brass building directory panel beside doorway
      const ixP=x+ux*(w*0.38)+ix*(depth-0.30), izP=zFront+uz*(w*0.38)+iz*(depth-0.30);
      box(base,stainlessRailMat,ixP+nx*0.05,1.38,izP+nz*0.05,0.20,0.34,0.05,ry);
      box(base,mat(0x285c42,.5,0),x+ux*(-w*0.42)+ix*(depth*0.46),1.62,zFront+uz*(-w*0.42)+iz*(depth*0.46),0.06,0.76,0.88,ry);
    }
  }

  // 6c. Segment 2: Fook Cheong King's Rd Frontage (-10.2..+22.4)
  // Includes TRUE 2.1 m recessed entrances at 益昌大廈 1046 (X=8.0) & 福昌樓 1032-1044 (X=-2.4) + lively HK shop signs!
  const ryFC=pi-0.215;
  const nFC=[Math.sin(ryFC),Math.cos(ryFC)];
  const fcWallZ=x=>-40.35+(x-1.24)*(3.72/16.23);

  // Café de Coral + compact plaques directly above their TRUE recessed residential lobby portals!
  kingsSign(18.0,fcWallZ(18.0)-0.34,ryFC,5.8,0.96,3.82,(c,W,H)=>{
    c.fillStyle="#f0b61e"; c.fillRect(0,0,W,H);
    c.strokeStyle="#982218"; c.lineWidth=12; c.strokeRect(8,8,W-16,H-16);
    c.fillStyle="#982218"; c.font="bold 90px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("大 家 樂  Café de Coral",W/2,H*0.52,W*0.90);
  },0.28,896,192);
  kingsSign(8.0,fcWallZ(8.0)-0.28,ryFC,3.9,0.74,3.82,(c,W,H)=>{
    c.fillStyle="#1f3448"; c.fillRect(0,0,W,H);
    c.strokeStyle="#dec070"; c.lineWidth=10; c.strokeRect(8,8,W-16,H-16);
    c.fillStyle="#fae29a"; c.font="bold 84px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("益 昌 大 廈  1046",W/2,H*0.38,W*0.90);
    c.fillStyle="#e4ecf4"; c.font="bold 40px sans-serif";
    c.fillText("YICK CHEONG BUILDING",W/2,H*0.76,W*0.90);
  },0.26,768,180);
  kingsSign(-2.4,fcWallZ(-2.4)-0.28,ryFC,3.9,0.74,3.82,(c,W,H)=>{
    c.fillStyle="#2c2420"; c.fillRect(0,0,W,H);
    c.strokeStyle="#d6b462"; c.lineWidth=10; c.strokeRect(8,8,W-16,H-16);
    c.fillStyle="#f6dd92"; c.font="bold 84px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("福 昌 樓  1032–1044",W/2,H*0.38,W*0.90);
    c.fillStyle="#f0ece6"; c.font="bold 40px sans-serif";
    c.fillText("FOOK CHEONG BUILDING",W/2,H*0.76,W*0.90);
  },0.24,768,180);

  // TRUE 2.1 m recessed glass residential entrances directly beneath 益昌大廈 1046 & 福昌樓 1032-1044 (eye-street-r3 3°!)
  buildRecessedEntrance( 8.0, fcWallZ( 8.0), ryFC, 3.55, 3.35, 2.05, {interior:resLobbyIntMat,frameMat:stainlessRailMat});
  buildRecessedEntrance(-2.4, fcWallZ(-2.4), ryFC, 3.55, 3.35, 2.05, {interior:resLobbyIntMat,frameMat:darkMetal});

  // Unlabelled colorful commercial shopfront fascia panels along mid-King's Road (10_yc_yf_2022_2.jpg — ZERO fabricated shop names!)
  const fcShops=[
    {x:18.6, w:6.4, mode:"open", interior:shopIntFood},
    {x:12.6, w:5.0, mode:"open", interior:shopIntRetail,   fascia:{bg:"#237082",border:"#d8e4e8",h:0.62,em:0.18}},
    {x: 2.8, w:6.2, mode:"open", interior:shopIntFood,     fascia:{bg:"#b22a24",border:"#e8d6a8",h:0.62,em:0.18}},
    {x:-7.2, w:5.2, mode:"open", interior:shopIntProperty, fascia:{bg:"#1e4d8c",border:"#d8e4f0",h:0.62,em:0.18}}
  ];
  for(const s of fcShops){
    const sz=fcWallZ(s.x);
    buildShopBay(s.x,0.0,sz, nFC[0],nFC[1], s.w,2.85,{mode:s.mode,interior:s.interior,fascia:s.fascia});
    box(base,canopyMetal,s.x+nFC[0]*0.60,3.52,sz+nFC[1]*0.60,s.w+0.1,0.10,1.15,ryFC);
    box(base,winNiche,s.x+nFC[0]*0.08,5.48,sz+nFC[1]*0.08,s.w*0.72,1.52,0.14,ryFC);
    box(base,acWhiteMat,s.x+nFC[0]*0.24+1.4,4.88,sz+nFC[1]*0.24,0.58,0.44,0.34,ryFC);
  }
  // 1/F windows above the two recessed residential entrances
  for(const ex of [8.0, -2.4]){
    const ez=fcWallZ(ex);
    box(base,winNiche,ex+nFC[0]*0.08,5.48,ez+nFC[1]*0.08,3.2,1.52,0.14,ryFC);
  }

  // 6d. Segment 3: Oceanic Mansion King's Rd Frontage (-56..-10.6)
  const ryOC=pi-0.315;
  const nOC=[Math.sin(ryOC),Math.cos(ryOC)];
  kingsSign(-12.4,-43.72,ryOC,4.4,0.78,4.65,(c,W,H)=>{
    c.fillStyle="#223236"; c.fillRect(0,0,W,H);
    c.strokeStyle="#d4b468"; c.lineWidth=10; c.strokeRect(8,8,W-16,H-16);
    c.fillStyle="#f7e29c"; c.font="bold 74px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("海山樓 · 海景樓",W/2,H*0.38,W*0.90);
    c.fillStyle="#ffffff"; c.font="bold 38px sans-serif";
    c.fillText("MONTANE · OCEANIC",W/2,H*0.76,W*0.90);
  },0.22,768,180);

  // NCB 南洋商業銀行 + prominent vertical projecting bank blade sign
  buildShopBay(-21.6,0.0,-45.75, nOC[0],nOC[1], 8.0,2.95,{mode:"open",interior:shopIntBank});
  kingsSign(-21.6,-46.18,ryOC,8.0,1.45,4.10,(c,W,H)=>{
    c.fillStyle="#f2f3f5"; c.fillRect(0,0,W,H);
    c.fillStyle="#18548c"; c.font="bold 104px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("NCB  南洋商業銀行",W/2,H*0.52,W*0.88);
  },0.24,896,192);
  box(base,kingWhite,-17.8,10.5,-46.2,0.22,6.20,1.25);
  for(const s of [-1,1]){
    signPlate(base,1.18,6.00,-17.8+s*0.13,10.5,-46.2,s>0?pi/2:-pi/2,(c,W,H)=>{
      c.fillStyle="#f4f5f7"; c.fillRect(0,0,W,H);
      c.strokeStyle="#18548c"; c.lineWidth=10; c.strokeRect(8,8,W-16,H-16);
      c.fillStyle="#18548c"; c.font="bold 76px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
      ["N","C","B","南","洋","商","業","銀","行"].forEach((ch,idx)=>c.fillText(ch,W/2,H*(0.08+idx*0.103),W*0.78));
    },0.22,180,896);
  }

  // Unlabelled colorful commercial bays west of NCB (10_yc_yf_2022_2.jpg — ZERO fabricated shop names!)
  buildShopBay(-30.5,0.0,-48.62, nOC[0],nOC[1], 6.4,2.85,{mode:"open",interior:shopIntFood,fascia:{bg:"#b83428",border:"#ead8a8",h:0.64,em:0.18}});
  buildShopBay(-36.4,0.0,-50.62, nOC[0],nOC[1], 5.6,2.85,{mode:"open",interior:shopIntRetail,fascia:{bg:"#1e6e78",border:"#d4ecec",h:0.64,em:0.18}});
  box(base,winNiche,-30.5+nOC[0]*0.1,5.42,-48.62+nOC[1]*0.1,5.2,1.45,0.14,ryOC);
  box(base,winNiche,-36.4+nOC[0]*0.1,5.42,-50.62+nOC[1]*0.1,4.6,1.45,0.14,ryOC);

  // 大眾銀行 (香港) PUBLIC BANK (HONG KONG) — TRUE 2.2 m DEEP RECESSED GLASS BANK ENTRANCE + GLOWING ATM ALCOVE (318° & 10_yc_yf_2022_2!)
  // Completely replaces the closed flat grey roller shutter!
  const ryOCW=pi-0.390;
  buildRecessedEntrance(-43.7, -53.43, ryOCW, 7.60, 3.35, 2.15, {interior:shopIntBank,frameMat:stainlessRailMat,isBank:true});
  kingsSign(-43.7,-53.88,ryOCW,9.4,1.65,4.18,(c,W,H)=>{
    c.fillStyle="#f4f4f2"; c.fillRect(0,0,W,H);
    c.fillStyle="#c81622"; c.beginPath(); c.arc(W*0.14,H*0.50,H*0.28,0,Math.PI*2); c.fill();
    c.fillStyle="#f4f4f2"; c.beginPath(); c.arc(W*0.14,H*0.50,H*0.13,0,Math.PI*2); c.fill();
    c.fillStyle="#1e1e20"; c.font="bold 88px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("大眾銀行 (香港)",W*0.56,H*0.36,W*0.72);
    c.font="bold 48px sans-serif";
    c.fillText("PUBLIC BANK (HONG KONG)",W*0.56,H*0.74,W*0.72);
  },0.22,1024,220);
  buildShopBay(-53.5,0.0,-56.25, 0,-1, 5.6,2.85,{mode:"closed",shutter:shutterMat});

  // =========================================================================
  // 7. KING'S ROAD WEST CONCRETE TRUSS PEDESTRIAN FOOTBRIDGE & STAIRCASE (10_yc_yf_2022_2.jpg & ortho_z19!)
  // =========================================================================
  // Crosses King's Road in front of Public Bank (-44,-53.8) with stepped concrete staircase landing squarely on sidewalk!
  const fbConcrete=concreteSlab;
  const fbRail=darkMetal;
  const fbAng=-0.34; // Follows King's Road curve tangent at west end
  // Main elevated concrete bridge span crossing north over King's Road at Y = 5.35 m (from X=-53,-58 to X=-45,-68)
  const spX0=-49.0, spZ0=-58.6, spX1=-44.2, spZ1=-68.8;
  const spLen=Math.hypot(spX1-spX0,spZ1-spZ0), spAng=Math.atan2(spZ0-spZ1,spX1-spX0);
  const spMx=(spX0+spX1)/2, spMz=(spZ0+spZ1)/2;
  const spNx=Math.sin(spAng), spNz=Math.cos(spAng);
  box(ground,fbConcrete,spMx,5.35,spMz,spLen,0.44,3.40,spAng);
  // Signature diagonal grey concrete truss side girders & dark horizontal slatted bridge balustrades (10_yc_yf_2022_2.jpg!)
  for(const side of [-1,1]){
    const gx=spMx+spNx*(side*1.65), gz=spMz+spNz*(side*1.65);
    box(ground,fbConcrete,gx,6.65,gz,spLen,0.24,0.22,spAng);
    for(const rh of [5.80, 6.10, 6.40]) box(ground,fbRail,gx,rh,gz,spLen-0.2,0.05,0.06,spAng);
    for(let k=0;k<=4;k++){
      const t=k/4;
      const px=spX0+(spX1-spX0)*t+spNx*(side*1.65), pz=spZ0+(spZ1-spZ0)*t+spNz*(side*1.65);
      box(ground,fbConcrete,px,6.00,pz,0.24,1.35,0.24,spAng);
    }
  }
  // Concrete support columns landing squarely on the sidewalk kerb outside Public Bank!
  for(const [cx,cz] of [[-48.6,-58.0],[-44.8,-66.5],[-41.6,-55.4]]){
    box(ground,fbConcrete,cx,2.65,cz,0.62,5.30,0.62,fbAng);
    box(ground,darkConcrete,cx,0.16,cz,0.82,0.32,0.82,fbAng);
  }
  // Stepped concrete descending staircase landing directly in front of Public Bank (from (-49.0,5.35,-58.6) -> (-35.6,0.0,-53.5))!
  const stX0=-49.0, stZ0=-58.4, stX1=-36.4, stZ1=-53.4;
  const stLen=Math.hypot(stX1-stX0,stZ1-stZ0), stAng=Math.atan2(stZ0-stZ1,stX1-stX0);
  const stNx=Math.sin(stAng), stNz=Math.cos(stAng);
  const stPitch=Math.atan2(5.35,stLen);
  // Sloped concrete staircase soffit stringers & stepped flight landing cleanly at Y = 0 on sidewalk
  const stairBody=new T.Mesh(new T.BoxGeometry(stLen,0.46,2.45),fbConcrete);
  stairBody.position.set((stX0+stX1)/2,2.65,(stZ0+stZ1)/2);
  stairBody.rotation.set(0,stAng,-stPitch);
  ground.add(stairBody);
  // Sloped concrete truss handrails + dark slatted balustrades framing the staircase (exact silhouette in 10_yc_yf_2022_2.jpg!)
  for(const side of [-1,1]){
    const ox=stNx*(side*1.18), oz=stNz*(side*1.18);
    const topGirder=new T.Mesh(new T.BoxGeometry(stLen+0.3,0.24,0.22),fbConcrete);
    topGirder.position.set((stX0+stX1)/2+ox,3.85,(stZ0+stZ1)/2+oz);
    topGirder.rotation.set(0,stAng,-stPitch);
    ground.add(topGirder);
    for(const dr of [0.35,0.65,0.95]){
      const slat=new T.Mesh(new T.BoxGeometry(stLen,0.05,0.06),fbRail);
      slat.position.set((stX0+stX1)/2+ox,2.65+dr,(stZ0+stZ1)/2+oz);
      slat.rotation.set(0,stAng,-stPitch);
      ground.add(slat);
    }
    for(let k=0;k<=4;k++){
      const t=k/4;
      const py=5.35*(1-t)+0.60;
      box(ground,fbConcrete,stX0+(stX1-stX0)*t+ox,py,stZ0+(stZ1-stZ0)*t+oz,0.22,1.25,0.22,stAng);
    }
  }
  // Upper landing deck connecting main span & staircase
  box(ground,fbConcrete,-49.0,5.35,-58.4,3.4,0.44,3.4,stAng);

  // =========================================================================
  // 8. YAU MAN STREET 2024-11 HIGH-DENSITY STREETSCAPE (19..23_yauman_2024!)
  // Grounded strictly on November 2024 photos: 金峰靚靚粥麵, 美聯旺舖, 豐達西藥房,
  // 大業特色粉麵茶餐廳 (營業中 飯麵), green-tarp street kiosk, New Asia Mart,
  // 凱運裝修水電工程 (cream-yellow w/ red calligraphy & rusted exhaust fan),
  // Salon (barber pole + 3 split ACs), and 祐民五金漆油 (banner + rusted shaft + inset door)!
  // =========================================================================
  const ymWallX=z=>z<24?52.87+(51.41-52.87)*((z+27.29)/51.38):51.41+(57.0-51.41)*((z-24.09)/29.6);

  // Bare rusted empty steel sign truss overhead (old 2020 boards removed by Nov 2024 — visible in 20_yauman_2024_04.jpg!)
  const ymYtruss=ymSlopeY(-11.5);
  beam(base,rustMetal,[52.4,ymYtruss+6.40,-11.5],[57.2,ymYtruss+6.40,-11.5],0.045,0.045);
  beam(base,rustMetal,[52.4,ymYtruss+5.55,-11.5],[57.2,ymYtruss+5.55,-11.5],0.045,0.045);
  beam(base,rustMetal,[52.4,ymYtruss+7.05,-11.5],[56.0,ymYtruss+6.40,-11.5],0.04,0.04);
  for(const tx of [53.6,55.0,56.6]) beam(base,rustMetal,[tx,ymYtruss+5.55,-11.5],[tx,ymYtruss+6.40,-11.5],0.035,0.035);

  // Helper to place a Yau Man St shop with exact wall X, uphill Y, and outward normal
  const ymNorm=z=>z<24?[1.0,0.0,pi/2]:[0.98,-0.19,Math.atan2(0.98,-0.19)];

  // --- SHOP 1 (Z = -20.5, w = 5.2 m): 金峰靚靚粥麵 (No. 2 Yau Man St — 19_yauman_2024_03.jpg!) ---
  // TRUE 1.55 m deep amber-lit walk-in congee shop + DENSE CONTINUOUS GALVANIZED EXHAUST DUCT BANK & CLUSTERED ACs OVERHEAD!
  {
    const z=-20.5, w=5.2, sx=ymWallX(z), sy=ymSlopeY(z), [nx,nz,ry]=ymNorm(z);
    const congeeWall=mat(0xa88254,.84,.02), congeeFloor=mat(0x7c644c,.78,.04), warmWood=mat(0x6e4728,.76,.04);
    buildShopBay(sx,sy,z, nx,nz, w,2.78,{
      mode:"open", interior:shopIntCongee, recessDepth:1.55,
      roomWall:congeeWall, roomFloor:congeeFloor, warmLight:true,
      doormat:doormatDark, stepMat:curbMat,
      fascia:{
        h:0.84, em:0.56, cw:1024, ch:192, fullW:true, depth:0.32,
        paint:(c,W,H)=>{
          const g=c.createLinearGradient(0,0,0,H);
          g.addColorStop(0,"#f8e490"); g.addColorStop(0.55,"#f4da78"); g.addColorStop(1,"#e4c05e");
          c.fillStyle=g; c.fillRect(0,0,W,H);
          c.strokeStyle="#a65c28"; c.lineWidth=8; c.strokeRect(10,10,W-20,H-20);
          c.font="bold 112px serif"; c.textAlign="center"; c.textBaseline="middle";
          c.lineWidth=9; c.strokeStyle="#8e1e18";
          c.strokeText("金 峰 靚 靚 粥 麵",W/2,H*0.50,W*0.88);
          c.fillStyle="#f2a224";
          c.fillText("金 峰 靚 靚 粥 麵",W/2,H*0.50,W*0.88);
          c.fillStyle="#5a2614"; c.font="bold 24px sans-serif";
          c.fillText("2",W/2,H-18);
        }
      }
    });
    // REAL 3D RECESSED INTERIOR FURNITURE inside 金峰靚靚粥麵 (wooden tables, stools, glowing dome pendants, glass menu sheets!)
    for(const dz of [-1.25, 1.25]){
      box(base,warmWood,sx-0.86,sy+0.78,z+dz,0.72,0.06,0.92); // Wooden tabletop
      box(base,darkMetal,sx-0.86,sy+0.44,z+dz,0.12,0.68,0.12); // Table pedestal
      box(base,warmWood,sx-0.46,sy+0.44,z+dz,0.34,0.44,0.34); // Dining stool
    }
    box(base,warmWood,sx-1.32,sy+0.64,z,0.36,0.96,1.65); // Back warm congee kitchen pass counter
    // Authentic warm yellow paper menu posters taped inside the left & right glass storefront panes (19_yauman_2024_03.jpg!)
    for(const mz of [z+1.38, z-1.38]){
      signPlate(base,0.74,1.08,sx+0.05,sy+1.42,mz,ry,(c,W,H)=>{
        c.fillStyle="#f4e6be"; c.fillRect(0,0,W,H);
        c.strokeStyle="#a83224"; c.lineWidth=6; c.strokeRect(4,4,W-8,H-8);
        c.fillStyle="#b8241c"; c.fillRect(8,8,W-16,32);
        c.fillStyle="#523c28";
        for(let y=54;y<H-16;y+=16){ c.fillRect(14,y,W*0.56,5); c.fillRect(W*0.76,y,W*0.14,5); }
      },0.22,160,224);
    }
    const domeShade=mat(0xffeab0,.24,0,{emissive:0xffd878,emissiveIntensity:1.35});
    for(const dz of [-1.20, 0.0, 1.20]){
      tube(base,darkMetal,sx-0.68,sy+2.42,z+dz,0.014,0.38,0.014,6);
      tube(base,domeShade,sx-0.68,sy+2.20,z+dz,0.16,0.14,0.08,8);
    }
    // Lower second terracotta threshold step riser (19_yauman_2024_03.jpg shows 2 tiled steps!)
    box(base,curbMat,sx+0.52,sy+0.04,z,0.34,0.08,w-0.16);
    // Row of 7 warm glowing SPHERICAL globe lamps directly beneath the 金峰靚靚粥麵 signboard overhang!
    box(base,darkMetal,sx+0.26,sy+2.82,z,0.38,0.08,w);
    const bulbGlow=mat(0xfff6d2,.18,0,{emissive:0xffdf88,emissiveIntensity:1.75});
    const globeGeo=new T.SphereGeometry(0.105,6,4);
    for(let k=0;k<7;k++){
      const bz=z-w*0.42+(w*0.84)*(k/6);
      const gl=new T.Mesh(globeGeo,bulbGlow);
      gl.position.set(sx+0.36,sy+2.68,bz); base.add(gl);
    }
    // Flanking white vertical calligraphy menu strips mounted cleanly IN FRONT of the granite piers ("生滾靚粥" left +Z / "銀杏白粥" right -Z!)
    for(const [offZ,txt] of [[w*0.435,"生 滾 靚 粥"],[-w*0.435,"銀 杏 白 粥"]]){
      signPlate(base,0.38,2.24,sx+0.34,sy+1.42,z+offZ,ry,(c,W,H)=>{
        c.fillStyle="#f6f3ec"; c.fillRect(0,0,W,H);
        c.fillStyle="#c82824"; c.fillRect(10,18,16,16); c.fillStyle="#244898"; c.fillRect(W-26,42,14,14);
        c.fillStyle="#9c1e1a"; c.font="bold 54px serif"; c.textAlign="center"; c.textBaseline="middle";
        txt.split(" ").forEach((ch,i)=>c.fillText(ch,W/2,H*(0.24+i*0.18),W*0.82));
      },0.28,128,512);
    }
    // DENSE CONTINUOUS BANK OF WEATHERED GALVANIZED SHEET-METAL EXHAUST DUCTS + CLUSTERED ACs + MOTTLED 1/F WALL (R12S_03!)
    // Heavily mottled/water-stained weathered 1/F concrete stucco backing panel (ZERO clean flat grey wall behind ducts!)
    const wallGrimeTex=hk.canvas(256,128,(c,W,H)=>{
      c.fillStyle="#8a8c88"; c.fillRect(0,0,W,H);
      const r=hk.rng(1933);
      for(let i=0;i<700;i++){
        const v=96+Math.floor(r()*68);
        c.fillStyle=`rgba(${v},${v-2},${v-6},0.28)`;
        c.fillRect(r()*W,r()*H,8+r()*30,6+r()*22);
      }
      // Peeling dusty-pink & warm-ochre aged paint patches + vertical black-brown rain/grease streaks (R12S_03!)
      c.fillStyle="rgba(164,116,112,0.48)"; c.fillRect(14,8,68,H-16); c.fillRect(154,12,56,H-20);
      for(let i=0;i<42;i++){
        const x=r()*W, rw=3+r()*10;
        const g=c.createLinearGradient(0,0,0,H);
        g.addColorStop(0,`rgba(48,44,36,${(0.26+r()*0.26).toFixed(2)})`); g.addColorStop(1,"rgba(48,44,36,0.06)");
        c.fillStyle=g; c.fillRect(x,0,rw,H);
      }
    });
    const wallGrimeMat=new T.MeshStandardMaterial({color:0xffffff,map:wallGrimeTex,roughness:0.94,metalness:0.01});
    box(base,wallGrimeMat,sx+0.03,sy+5.62,z,0.08,2.65,w+1.10);
    box(base,winNiche,sx+0.09,sy+5.92,z+1.55,1.55,1.45,0.12,ry); // Dirty 1/F multi-pane window peeking behind left exhaust ducts (R12S_03!)
    box(base,winNiche,sx+0.09,sy+5.92,z+0.05,1.45,1.45,0.12,ry);
    box(base,winNiche,sx+0.09,sy+5.92,z-1.65,1.50,1.45,0.12,ry);

    const ductTex=hk.canvas(256,256,(c,W,H)=>{
      c.fillStyle="#9ca0a2"; c.fillRect(0,0,W,H);
      const r=hk.rng(1903);
      for(let i=0;i<900;i++){
        const v=116+Math.floor(r()*70);
        c.fillStyle=`rgba(${v},${v-2},${v-4},0.22)`;
        c.fillRect(r()*W,r()*H,8+r()*28,4+r()*18);
      }
      // Riveted galvanized sheet-metal seam lines & grease/rust patina around bottom edges!
      c.strokeStyle="rgba(46,48,50,0.48)"; c.lineWidth=3;
      c.strokeRect(4,4,W-8,H-8); c.beginPath(); c.moveTo(0,H*0.5); c.lineTo(W,H*0.5); c.stroke();
      const rg=c.createLinearGradient(0,H*0.65,0,H);
      rg.addColorStop(0,"rgba(76,52,32,0)"); rg.addColorStop(1,"rgba(58,40,26,0.58)");
      c.fillStyle=rg; c.fillRect(0,H*0.65,W,H*0.35);
      const tg=c.createLinearGradient(0,0,0,H*0.28);
      tg.addColorStop(0,"rgba(44,48,46,0.38)"); tg.addColorStop(1,"rgba(44,48,46,0)");
      c.fillStyle=tg; c.fillRect(0,0,W,H*0.28);
    });
    const ductGalv=new T.MeshStandardMaterial({color:0xffffff,map:ductTex,roughness:0.56,metalness:0.46});
    const ductGrease=new T.MeshStandardMaterial({color:0x6e6a64,map:ductTex,roughness:0.74,metalness:0.32});
    const ductPinkCheek=mat(0x9a6d78,.72,.28); // Signature faded pink painted sheet-metal side panel visible in R12S_03!
    const ductGrille=hk.canvas(128,128,(c,W,H)=>{
      c.fillStyle="#181a1c"; c.fillRect(0,0,W,H);
      c.strokeStyle="#868a8e"; c.lineWidth=2;
      for(let k=0;k<W;k+=9){ c.beginPath(); c.moveTo(k,0); c.lineTo(k,H); c.stroke(); c.beginPath(); c.moveTo(0,k); c.lineTo(W,k); c.stroke(); }
      c.strokeStyle="#5c605e"; c.lineWidth=6; c.strokeRect(3,3,W-6,H-6);
    });
    const ductGrilleMat=new T.MeshStandardMaterial({color:0xffffff,map:ductGrille,roughness:0.68,metalness:0.44});

    // Lower dense continuous soffit ducting, blackened plenum louvers, floodlights, support steel & pipes spanning full width (z-2.7..z+2.9!)
    box(base,ductGrease,sx+0.42,sy+4.04,z+0.15,0.80,0.46,5.55);
    box(base,rustMetal,sx+0.52,sy+4.16,z+0.25,0.88,0.56,2.15);
    box(base,ductGrilleMat,sx+0.97,sy+4.16,z+0.25,0.04,0.44,1.88);
    // Angled galvanized exhaust collector elbow on right end + tangled black conduit/drainage runs under ducts
    box(base,ductGalv,sx+0.56,sy+4.14,z-1.72,0.92,0.52,1.65);
    box(base,ductGrilleMat,sx+1.03,sy+4.14,z-1.72,0.04,0.40,1.42);
    for(const py of [3.74, 3.88, 4.38]){
      tube(base,darkMetal,sx+0.34,sy+py,z+0.1,0.032,5.6,0.032,6);
    }
    for(const fz of [z-1.5, z+0.2, z+1.7]) box(base,darkMetal,sx+0.62,sy+3.72,fz,0.24,0.12,0.30); // Signboard floodlights

    // FIVE CONTINUOUS SIDE-BY-SIDE FLANGED GALVANIZED SHEET-METAL EXHAUST COWLS + VERTICAL RISERS spanning z+2.65 to z-2.55 (R12S_03!)
    const cowls=[
      [ 2.52, 0.78, 0.72, 0.66, 4.72, false], // Far-left smaller exhaust duct overhanging pier
      [ 1.56, 0.96, 0.92, 0.84, 4.94, false], // Left cowl
      [ 0.42, 1.18, 1.12, 0.96, 5.18, true ], // Center-left big cowl w/ faded pink side cheek (exact R12S_03 detail!)
      [-0.98, 1.46, 1.32, 1.04, 5.34, false], // Massive main right cowl w/ fine wire-mesh hood
      [-2.24, 0.86, 1.16, 0.78, 5.26, false]  // Far-right vertical galvanized duct trunk & flange riser!
    ];
    for(const [dz,dw,dh,dd,dy,pinkSide] of cowls){
      // Main flanged galvanized sheet-metal duct body + protruding lip rim + recessed wire grille
      box(base,ductGalv,sx+dd*0.5,sy+dy,z+dz,dd,dh,dw);
      // Outer protruding flanged collar lip (rust/grease weathered around mouth!)
      box(base,ductGrease,sx+dd-0.05,sy+dy+dh*0.5,z+dz,0.12,0.06,dw+0.08);
      box(base,rustMetal,sx+dd-0.05,sy+dy-dh*0.5,z+dz,0.14,0.07,dw+0.08);
      box(base,ductGalv,sx+dd-0.05,sy+dy,z+dz-dw*0.5,0.12,dh+0.06,0.06);
      box(base,pinkSide?ductPinkCheek:ductGalv,sx+dd-0.05,sy+dy,z+dz+dw*0.5,0.12,dh+0.06,0.06);
      box(base,ductGrilleMat,sx+dd+0.01,sy+dy,z+dz,0.04,dh-0.14,dw-0.14);
      // Heavy rusted angle-iron L-brackets & diagonal struts supporting every cowl!
      beam(base,rustMetal,[sx+0.04,sy+dy-dh*0.5-0.36,z+dz-dw*0.40],[sx+dd*0.95,sy+dy-dh*0.5,z+dz-dw*0.40],0.04,0.04);
      beam(base,rustMetal,[sx+0.04,sy+dy-dh*0.5-0.36,z+dz+dw*0.40],[sx+dd*0.95,sy+dy-dh*0.5,z+dz+dw*0.40],0.04,0.04);
    }
    // Clustered AC units tightly integrated into the duct bank: large white split AC atop center-right cowls + aged AC on left!
    box(base,acWhiteMat,sx+0.28,sy+6.14,z-0.22,0.88,0.62,0.38,ry);
    box(base,acBoxMat,sx+0.26,sy+6.02,z+1.38,0.62,0.44,0.36,ry);
    box(base,acRustMat,sx+0.28,sy+6.08,z-1.78,0.72,0.50,0.36,ry);
    beam(base,aluFrame,[sx+0.04,sy+5.80,z-0.58],[sx+0.48,sy+5.80,z-0.58],0.035,0.035);
    beam(base,aluFrame,[sx+0.04,sy+5.80,z+0.14],[sx+0.48,sy+5.80,z+0.14],0.035,0.035);
  }

  // --- SHOP 2 (Z = -15.0, w = 4.8 m): Shuttered Bay w/ 美聯旺舖 Estate Rental Boards & Overhead Split ACs (20_yauman_2024_04.jpg!) ---
  {
    const z=-15.0, w=4.8, sx=ymWallX(z), sy=ymSlopeY(z), [nx,nz,ry]=ymNorm(z);
    buildShopBay(sx,sy,z, nx,nz, w,2.78,{
      mode:"closed", shutter:ymHardwareShutterMat,
      fascia:{
        h:0.86, em:0.20, cw:768, ch:192, fullW:true, depth:0.28,
        paint:(c,W,H)=>{
          c.fillStyle="#d8d6ce"; c.fillRect(0,0,W,H);
          c.fillStyle="#1c4488"; c.fillRect(10,12,W*0.24,H-24);
          c.fillStyle="#f4f6fa"; c.fillRect(18,52,W*0.24-16,H-78);
          c.fillStyle="#c82420"; c.fillRect(24,66,W*0.24-28,44);
          c.fillStyle="#f6d838"; c.fillRect(W*0.27,12,W*0.26,H-24);
          c.strokeStyle="#202020"; c.lineWidth=6; c.strokeRect(W*0.27+4,16,W*0.26-8,H-32);
          c.fillStyle="#1a1a1a"; c.font="bold 46px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
          c.fillText("美聯旺舖",W*0.40,H*0.50);
          c.fillStyle="#f2f0e8"; c.fillRect(W*0.56,12,W*0.42,H-24);
          c.fillStyle="#d63028"; c.fillRect(W*0.58,24,W*0.18,54);
          c.fillStyle="#1e5498"; c.fillRect(W*0.78,24,W*0.18,54);
          c.fillStyle="#484c50"; c.fillRect(W*0.58,96,W*0.38,24);
        }
      }
    });
    // Overhead white split AC condensers mounted FLAT parallel to +X wall on L-brackets + 1/F window & retracted roll awning!
    for(const az of [z-1.1, z+0.8]){
      box(base,acWhiteMat,sx+0.23,sy+4.12,az,0.84,0.58,0.36,ry);
      beam(base,aluFrame,[sx+0.04,sy+3.80,az-0.34],[sx+0.44,sy+3.80,az-0.34],0.035,0.035);
      beam(base,aluFrame,[sx+0.04,sy+3.80,az+0.34],[sx+0.44,sy+3.80,az+0.34],0.035,0.035);
      beam(base,aluFrame,[sx+0.04,sy+3.52,az-0.34],[sx+0.38,sy+3.80,az-0.34],0.03,0.03);
      beam(base,aluFrame,[sx+0.04,sy+3.52,az+0.34],[sx+0.38,sy+3.80,az+0.34],0.03,0.03);
    }
    box(base,mat(0x3a6494,.72,.08),sx+0.32,sy+4.80,z,0.22,0.18,w);
    box(base,winNiche,sx+0.07,sy+5.90,z-0.2,2.20,1.35,0.12,ry);
  }

  // --- SHOP 3 (Z = -10.0, w = 4.8 m): 豐達西藥房(香港)有限公司 — REAL 3D RECESSED DISPENSARY + OPEN 3D WIRE RACKS (ZERO light-blue grid blocks!) ---
  {
    const z=-10.0, w=4.8, sx=ymWallX(z), sy=ymSlopeY(z), [nx,nz,ry]=ymNorm(z);
    const pharmWall=mat(0xdce2e8,.72,.04);
    buildShopBay(sx,sy,z, nx,nz, w,2.78,{
      mode:"open", interior:shopIntDispensary, recessDepth:1.55, openDoor:true,
      roomWall:pharmWall, roomFloor:yickFatFloorMat, warmLight:false,
      doormat:doormatDark, stepMat:curbMat,
      fascia:{
        txt:"豐達西藥房(香港)有限公司", sub:"FUNG TAT DISPENSARY (H.K.) CO., LTD.",
        bg:"#1d3d86", fg:"#ffffff", border:"#dce4f4", h:0.84, em:0.34, fullW:true, depth:0.30
      }
    });
    // Real 3D pharmacy counter & stocked side shelves INSIDE the recessed dispensary room!
    box(base,arabicaWhite,sx-1.08,sy+0.56,z,0.44,0.82,2.60);
    box(base,mat(0x1d3d86,.52,.08),sx-0.85,sy+0.96,z,0.48,0.06,2.64);
    // ASYMMETRIC OPEN 3D CHROME-WIRE SIDEWALK DISPLAY RACKS + PRINTED RETAIL CARTONS (ZERO plain solid-color blocks!)
    const pkgMats=[prodTissueBlue,prodHerbalGold,prodMintPack,prodCreamBox,cardboardMat];
    const pRng=hk.rng(202499);
    for(const [rz,rH,tiers] of [[z-1.62, 1.54, 4],[z+1.58, 1.24, 3]]){
      const rx=sx+0.44;
      for(const [dx,dz] of [[-0.22,-0.40],[0.22,-0.40],[-0.22,0.40],[0.22,0.40]]){
        box(base,stainlessRailMat,rx+dx,sy+rH*0.5,rz+dz,0.024,rH,0.024);
      }
      for(let t=0;t<tiers;t++){
        const ty=sy+0.12+t*((rH-0.22)/(tiers-1));
        box(base,aluFrame,rx,ty,rz,0.48,0.024,0.86);
        // Varied real 3D tissue cartons, medicine boxes & cylindrical lotion/shampoo bottles on each open wire shelf!
        for(let k=-1;k<=1;k++){
          const pm=pkgMats[Math.floor(pRng()*pkgMats.length)];
          const iz=rz+k*0.24+(pRng()-.5)*0.04;
          if(t===tiers-1 && k===0){
            tube(base,pm,rx,ty+0.13,iz,0.065,0.22,0.065,8);
            tube(base,pkgMats[0],rx+0.10,ty+0.11,iz+0.12,0.055,0.18,0.055,8);
          }else{
            const pw=0.22+pRng()*0.14, ph=0.18+pRng()*0.12, pd=0.16+pRng()*0.07;
            box(base,pm,rx+(pRng()-.5)*0.06,ty+ph*0.5+0.015,iz,pw,ph,pd);
          }
        }
      }
    }
    // Stacked brown promo cardboard carton at right corner of dispensary rack
    box(base,cardboardMat,sx+0.88,sy+0.18,z-1.68,0.36,0.34,0.42,0.12);
    box(base,canopyMetal,sx+0.68,sy+3.68,z,w+0.1,0.08,1.25,ry);
  }

  // --- SHOP 4 (Z = -4.8, w = 5.2 m): 大業特色粉麵茶餐廳 (No. 8 Yau Man St — REAL 3D RECESSED EATERY ROOM, 23_yauman_2024_20.jpg!) ---
  {
    const z=-4.8, w=5.2, sx=ymWallX(z), sy=ymSlopeY(z), [nx,nz,ry]=ymNorm(z);
    const eaterWall=mat(0x9cb4a8,.72,.04);
    buildShopBay(sx,sy,z, nx,nz, w,2.78,{
      mode:"open", interior:shopIntDaihYip, recessDepth:1.55, openDoor:true,
      roomWall:eaterWall, roomFloor:yickFatFloorMat, warmLight:true,
      doormat:doormatDark, stepMat:curbMat,
      fascia:{
        h:0.86, em:0.44, cw:1024, ch:192, fullW:true, depth:0.30,
        paint:(c,W,H)=>{
          c.fillStyle="#b81e1c"; c.fillRect(0,0,W,H);
          c.fillStyle="#8a1816"; c.fillRect(0,0,W*0.24,H);
          c.strokeStyle="#e6ded2"; c.lineWidth=6; c.strokeRect(4,4,W-8,H-8);
          c.fillStyle="#f4ece2"; c.fillRect(0,H-20,W,12);
          c.fillStyle="#ffffff"; c.font="bold 88px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
          c.fillText("大業特色粉麵茶餐廳",W*0.62,H*0.44,W*0.72);
          c.font="bold 28px sans-serif"; c.textAlign="right";
          c.fillText("祐民街8號地舖",W-26,H-34);
        }
      }
    });
    // Left half front dense Cantonese menu wall & unobstructed "秘製蒜香雞扒飯" blue header (23_yauman_2024_20.jpg!)
    signPlate(base,2.15,2.34,sx+0.04,sy+1.34,z+1.10,ry,(c,W,H)=>{
      c.fillStyle="#f2eee4"; c.fillRect(0,0,W,H);
      c.fillStyle="#1854a4"; c.fillRect(0,0,W,H*0.18);
      c.fillStyle="#ffffff"; c.font="bold 40px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
      c.fillText("秘製蒜香雞扒飯",W/2,H*0.095,W*0.92);
      const cols=["#2258a0","#c43228","#2a7444","#d47e1c"];
      for(let i=0;i<4;i++){
        const mx=12+i*98;
        c.fillStyle=cols[i]; c.fillRect(mx,H*0.21,88,26);
        c.fillStyle="#fffdf6"; c.fillRect(mx,H*0.21+28,88,H*0.48);
        c.strokeStyle="#9a9488"; c.lineWidth=2; c.strokeRect(mx,H*0.21+28,88,H*0.48);
        c.fillStyle="#3a3630";
        for(let ly=H*0.21+40;ly<H*0.66;ly+=16) c.fillRect(mx+8,ly,72,5);
      }
      // Lower wooden wainscot & photo food posters
      c.fillStyle="#c8b896"; c.fillRect(0,H*0.72,W,H*0.28);
      for(let i=0;i<4;i++){
        c.fillStyle=cols[(i+1)%4]; c.fillRect(16+i*96,H*0.76,80,H*0.18);
      }
    },0.28,416,448);
    // REAL 3D CHA CHAAN TENG DINING ROOM INSIDE RIGHT DOORWAY (round folding table, 2 stools & wall TV behind PVC strip curtains!)
    tube(base,mat(0xd8c89c,.65,.04),sx-0.78,sy+0.78,z-0.96,0.40,0.05,0.40,12); // Round table top
    tube(base,darkMetal,sx-0.78,sy+0.44,z-0.96,0.04,0.68,0.04,6);
    const redStool=mat(0xcc2820,.58,.04);
    for(const [tx,tz] of [[-0.78,-0.44],[-0.78,-1.48]]) tube(base,redStool,sx+tx,sy+0.36,z+tz,0.16,0.44,0.14,8);
    box(base,darkMetal,sx-1.36,sy+2.05,z-0.96,0.08,0.52,0.86); // Wall-mounted TV inside dining room
    // Prominent VERTICAL projecting backlit white lightbox ("營業中 飯麵") on LEFT (+Z south) jamb w/ steel mounting brackets!
    const blZ=z+w*0.46;
    box(base,darkMetal,sx+0.52,sy+1.74,blZ,0.68,1.42,0.18);
    beam(base,rustMetal,[sx+0.04,sy+2.36,blZ],[sx+0.46,sy+2.36,blZ],0.035,0.035);
    beam(base,rustMetal,[sx+0.04,sy+1.12,blZ],[sx+0.46,sy+1.12,blZ],0.035,0.035);
    for(const s of [-1,1]){
      signPlate(base,0.60,1.34,sx+0.52,sy+1.74,blZ+s*0.10,s>0?0:pi,(c,W,H)=>{
        c.fillStyle="#f8f8f6"; c.fillRect(0,0,W,H);
        c.fillStyle="#c81e24"; c.font="bold 88px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
        ["營","業","中"].forEach((ch,i)=>c.fillText(ch,W/2,H*(0.17+i*0.22)));
        c.font="bold 64px sans-serif"; c.fillText("飯麵",W/2,H*0.84,W*0.86);
      },0.62,160,360);
    }
    // Clear hanging PVC strip curtains draped over open RIGHT (-Z) entrance doorway + 6 stacked 3D tapered red stools!
    box(base,tarpCurtainMat,sx+0.26,sy+1.44,z-0.25,0.03,2.30,0.44,ry);
    box(base,tarpCurtainMat,sx+0.26,sy+1.44,z-1.65,0.03,2.30,0.44,ry);
    for(let k=0;k<6;k++) tube(base,redStool,sx+0.36,sy+0.22+k*0.12,z-0.08,0.16,0.14,0.19,8);
    box(base,canopyGreen,sx+0.78,sy+3.70,z,w+0.12,0.08,1.45,ry);
  }

  // --- STREET-SIDE GREEN-TARPAULIN WOODEN KIOSK & WHEELIE BIN on Yau Man St Kerb (opposite 豐達/美聯, 20_yauman_2024_04.jpg!) ---
  {
    const kz=-11.6, kx=56.6, ky=ymSlopeY(kz);
    box(ground,timberPlankMat,kx,ky+0.88,kz,1.35,1.52,3.10);
    box(ground,darkConcrete,kx,ky+0.12,kz,1.50,0.24,3.30);
    // Rough slatted wooden shutters & corrugated tin side patch nailed to street kiosk (20_yauman_2024_04.jpg!)
    box(ground,canopyMetal,kx-0.69,ky+1.16,kz+0.55,0.04,0.88,1.35);
    for(const [dx,dz,h] of [[-0.68,-1.55,2.45],[0.68,-1.55,2.15],[-0.68,1.55,2.45],[0.68,1.55,2.15]]){
      tube(ground,darkMetal,kx+dx,ky+h*0.5,kz+dz,0.032,h,0.032,6);
    }
    const tarpRoof=new T.Mesh(new T.BoxGeometry(2.35,0.06,3.85),kioskTarpMat);
    tarpRoof.position.set(kx-0.12,ky+2.36,kz);
    tarpRoof.rotation.z=-0.20;
    ground.add(tarpRoof);
    // Green HK municipal wheelie bin (w/ hinged lid & wheels) + weathered slatted dark-grey delivery crates!
    box(ground,wheelieBinGreen,kx-0.55,ky+0.54,kz+2.15,0.56,0.92,0.66);
    box(ground,darkMetal,kx-0.55,ky+1.03,kz+2.15,0.60,0.08,0.70);
    for(const wz of [-0.26, 0.26]) tube(ground,darkMetal,kx-0.82,ky+0.12,kz+2.15+wz,0.10,0.06,0.10,8);
    const crateTex=hk.canvas(128,96,(c,W,H)=>{
      c.fillStyle="#4c5660"; c.fillRect(0,0,W,H);
      c.fillStyle="#242a30";
      for(let r=0;r<3;r++) for(let k=0;k<5;k++) c.fillRect(10+k*23,16+r*24,16,14);
      c.strokeStyle="#6a747e"; c.lineWidth=6; c.strokeRect(3,3,W-6,H-6);
      c.fillStyle="#3a424a"; c.fillRect(W*0.35,4,W*0.30,10);
    });
    const crateMat=new T.MeshStandardMaterial({color:0xffffff,map:crateTex,roughness:0.84,metalness:0.04});
    box(ground,crateMat,kx-0.48,ky+0.16,kz-2.05,0.50,0.30,0.62);
    box(ground,crateMat,kx-0.46,ky+0.46,kz-2.02,0.48,0.28,0.60,0.08);
  }

  // --- SHOP 5 (Z = +0.6, RIGHT in 21_yauman_2024_11.jpg!): 凱運裝修水電工程 — REAL 3D WHITE-TILED SANITARYWARE SHOWROOM! ---
  {
    const z=0.6, w=5.2, sx=ymWallX(z), sy=ymSlopeY(z), [nx,nz,ry]=ymNorm(z);
    const tileWhiteWall=mat(0xe6eaec,.52,.04);
    buildShopBay(sx,sy,z, nx,nz, w,2.78,{
      mode:"open", interior:shopIntSanitary, recessDepth:1.55, openDoor:true,
      roomWall:tileWhiteWall, roomFloor:mosaicApronMat, warmLight:false,
      doormat:doormatDark, stepMat:curbMat, apronMat:mosaicApronMat,
      fascia:{
        h:1.12, em:0.56, cw:1024, ch:256, fullW:true, depth:0.32,
        paint:(c,W,H)=>{
          const g=c.createLinearGradient(0,0,0,H);
          g.addColorStop(0,"#f6f0d2"); g.addColorStop(0.55,"#f8efcc"); g.addColorStop(1,"#e6d8a6");
          c.fillStyle=g; c.fillRect(0,0,W,H);
          c.strokeStyle="#8a7a5c"; c.lineWidth=6; c.strokeRect(4,4,W-8,H-8);
          c.fillStyle="#b42a22"; c.font="bold 40px serif"; c.textAlign="center"; c.textBaseline="middle";
          c.fillText("室內",W*0.085,H*0.64); c.fillText("油漆",W*0.085,H*0.86);
          c.fillText("設計",W*0.205,H*0.64); c.fillText("做木",W*0.205,H*0.86);
          const sideCols=[
            [0.34,"凱","潔具","泥水"],
            [0.45,"運","通渠","椆牆"],
            [0.81,"工","電燈","冷氣"],
            [0.92,"程","水喉","雪櫃"]
          ];
          for(const [cx,big,mid,bot] of sideCols){
            c.font="bold 88px serif"; c.fillStyle="#bc261e";
            c.fillText(big,W*cx,H*0.34);
            c.font="bold 32px serif"; c.fillStyle="#a82820";
            c.fillText(mid,W*cx,H*0.68,W*0.10);
            c.fillText(bot,W*cx,H*0.87,W*0.10);
          }
          c.font="bold 66px serif"; c.fillStyle="#bc261e";
          c.fillText("裝",W*0.57,H*0.20); c.fillText("修",W*0.69,H*0.20);
          c.fillText("水",W*0.57,H*0.48); c.fillText("電",W*0.69,H*0.48);
          c.font="bold 28px serif"; c.fillStyle="#a82820";
          c.fillText("政府註冊",W*0.57,H*0.74,W*0.11); c.fillText("承辦商",W*0.69,H*0.74,W*0.11);
          c.fillText("水電工程",W*0.63,H*0.90,W*0.22);
        }
      }
    });
    // REAL 3D SANITARYWARE DISPLAYS INSIDE 凱運 SHOWROOM (gleaming white porcelain toilet suite, washbasins & chrome hardware shelf!)
    const porcelainMat=mat(0xf8fafc,.14,.06);
    // Real 3D white porcelain toilet cistern + bowl + pedestal on right showroom floor
    box(base,porcelainMat,sx-1.02,sy+0.78,z-0.88,0.22,0.48,0.42);
    tube(base,porcelainMat,sx-0.78,sy+0.44,z-0.88,0.22,0.34,0.16,10);
    // Right glass display shelf unit w/ framed wood cheeks, white ceramic sinks, chrome tap mixers & boxed fittings!
    box(base,mat(0x6e5c4a,.74,.06),sx-0.78,sy+1.25,z-1.12,0.52,1.98,0.05);
    box(base,mat(0x6e5c4a,.74,.06),sx-0.78,sy+1.25,z-2.04,0.52,1.98,0.05);
    for(const sy0 of [0.84, 1.38, 1.92]){
      box(base,stainlessRailMat,sx-0.68,sy+sy0,z-1.58,0.46,0.03,0.90);
      tube(base,porcelainMat,sx-0.62,sy+sy0+0.11,z-1.36,0.16,0.14,0.13,10);
      tube(base,stainlessRailMat,sx-0.62,sy+sy0+0.24,z-1.36,0.025,0.16,0.025,6); // Chrome basin faucet
      box(base,prodCreamBox,sx-0.64,sy+sy0+0.12,z-1.78,0.24,0.20,0.30);
    }
    // Left steel hardware & plumbing fitting shelving inside room stocked w/ printed hardware cartons!
    for(const [idx,sy0] of [0.58, 1.08, 1.58, 2.04].entries()){
      box(base,aluFrame,sx-0.82,sy+sy0,z+1.35,0.48,0.03,1.25);
      box(base,idx%2?prodTissueBlue:prodCreamBox,sx-0.76,sy+sy0+0.13,z+1.06,0.30,0.22,0.34);
      box(base,cardboardMat,sx-0.76,sy+sy0+0.12,z+1.58,0.28,0.20,0.38);
    }
    // LARGE RUSTED CIRCULAR METAL EXHAUST FAN perched HIGH in the blank upper-left above 室內/設計 (ZERO obscured red text!)
    const fanZ=z+w*0.35, fanY=sy+3.76;
    const fanFaceTex=hk.canvas(128,128,(c,W,H)=>{
      c.fillStyle="#5a472e"; c.fillRect(0,0,W,H);
      c.fillStyle="#7c633c"; c.beginPath(); c.arc(W/2,H/2,W*0.44,0,Math.PI*2); c.fill();
      c.fillStyle="#3a2d1c";
      for(let a=0;a<4;a++){
        c.save(); c.translate(W/2,H/2); c.rotate(a*Math.PI/2+0.35);
        c.fillRect(-10,-46,20,42); c.restore();
      }
      c.strokeStyle="#28221a"; c.lineWidth=3;
      for(const rad of [18,32,46]){ c.beginPath(); c.arc(W/2,H/2,rad,0,Math.PI*2); c.stroke(); }
      c.strokeStyle="#8a7456"; c.lineWidth=4; c.strokeRect(2,2,W-4,H-4);
    });
    const fanFaceMat=new T.MeshStandardMaterial({color:0xffffff,map:fanFaceTex,roughness:0.78,metalness:0.35});
    box(base,rustMetal,sx+0.28,fanY,fanZ,0.44,0.58,0.68);
    const fanDrum=new T.Mesh(new T.CylinderGeometry(0.28,0.28,0.20,14),rustMetal);
    fanDrum.rotation.z=pi/2; fanDrum.position.set(sx+0.50,fanY,fanZ); base.add(fanDrum);
    box(base,fanFaceMat,sx+0.61,fanY,fanZ,0.03,0.52,0.52);
    // 3 black floodlight spotlights on conduit brackets along top of 凱運 signboard + weathered overhead canopy
    for(const lz of [z-2.1, z-0.9, z+0.3]){
      box(base,darkMetal,sx+0.48,sy+3.98,lz,0.24,0.14,0.20);
      beam(base,darkMetal,[sx+0.06,sy+3.94,lz],[sx+0.42,sy+3.98,lz],0.024,0.024);
    }
    box(base,canopyMetal,sx+0.82,sy+4.22,z,w+0.15,0.08,1.55,ry);
    // Textured corrugated cardboard cat-box w/ dark arched cat entrance at threshold (replaces solid beige block, 21_yauman!)
    box(base,cardboardMat,sx+0.54,sy+0.20,z-1.25,0.44,0.38,0.54,ry);
  }

  // --- SHOP 6 (Z = +6.0, LEFT in 21_yauman_2024_11.jpg!): New Asia Mart — REAL 3D RECESSED GROCERY + OPEN 3-TIER CRATE RACK! ---
  {
    const z=6.0, w=5.2, sx=ymWallX(z), sy=ymSlopeY(z), [nx,nz,ry]=ymNorm(z);
    const greenWood=mat(0x1b402c,.68,.06);
    buildShopBay(sx,sy,z, nx,nz, w,2.78,{
      mode:"open", interior:shopIntAsiaMart, recessDepth:1.55, openDoor:true,
      roomWall:mat(0x7c867e,.82,.02), roomFloor:yickFatFloorMat, warmLight:false,
      doormat:doormatDark, stepMat:curbMat,
      fascia:{
        h:0.88, em:0.44, cw:1024, ch:192, fullW:true, depth:0.30,
        paint:(c,W,H)=>{
          const g=c.createLinearGradient(0,0,W,H);
          g.addColorStop(0,"#9cd084"); g.addColorStop(0.55,"#d8e8c8"); g.addColorStop(1,"#a8d492");
          c.fillStyle=g; c.fillRect(0,0,W,H);
          c.strokeStyle="#2c7a38"; c.lineWidth=8;
          c.beginPath(); c.moveTo(W*0.44,32); c.lineTo(W*0.47,62); c.lineTo(W*0.55,62); c.lineTo(W*0.57,36); c.stroke();
          c.fillStyle="#df7020"; c.beginPath(); c.arc(W*0.51,34,14,Math.PI,0); c.fill();
          c.fillStyle="#1b682e"; c.font="bold 72px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
          c.fillText("New Asia Mart",W/2,H*0.55);
          c.fillStyle="#c83822"; c.fillRect(W*0.24,H*0.74,W*0.52,22);
          c.fillStyle="#ffffff"; c.font="bold 16px sans-serif";
          c.fillText("stock up your pantry with us",W/2,H*0.80);
          const r=hk.rng(2104);
          for(const bx of [24, W-164]){
            c.fillStyle="#b87836"; c.fillRect(bx,112,138,62);
            const gCols=["#d83c24","#e8b828","#3a8e38","#c85a20","#e86832","#6c9e34"];
            for(let i=0;i<14;i++){
              c.fillStyle=gCols[i%gCols.length];
              c.beginPath(); c.arc(bx+18+(i%5)*26,76+Math.floor(i/5)*22,12+r()*6,0,Math.PI*2); c.fill();
            }
          }
        }
      }
    });
    // Physical 3D dark forest-green wood mullioned display frames flanking the open entrance + 3D interior grocery shelves!
    for(const s of [-1,1]){
      const mz=z+s*1.58;
      for(const gy of [0.95, 1.75]) box(base,greenWood,sx+0.12,sy+gy,mz,0.06,0.06,1.26);
      box(base,greenWood,sx+0.12,sy+1.38,mz,0.06,2.40,0.06);
      // Real 3D receding wooden grocery shelves inside the shop on left & right walls!
      for(const sy0 of [0.62, 1.18, 1.74]) box(base,mat(0x6e5842,.82,.02),sx-0.78,sy+sy0,z+s*1.85,1.25,0.04,0.44);
    }
    // Crisp white horizontal louvered exhaust grille strip spanning above New Asia Mart fascia (21_yauman_2024_11.jpg!)
    box(base,arabicaWhite,sx+0.18,sy+3.88,z,0.26,0.44,w);
    for(let gy=0;gy<5;gy++) box(base,darkMetal,sx+0.32,sy+3.72+gy*0.08,z,0.03,0.025,w-0.16);
    // 3D upright illuminated glass cold-drink refrigerator on RIGHT (-Z, next to 凱運) w/ chrome door handle & bottle rows!
    const fridgeTex=hk.canvas(128,256,(c,W,H)=>{
      c.fillStyle="#242c30"; c.fillRect(0,0,W,H);
      const bCols=["#2c6438","#c44028","#d8b24c","#e6ece8","#326296","#8a5a32"];
      for(let row=0;row<5;row++){
        const y=12+row*48;
        c.fillStyle="#c8d2d8"; c.fillRect(6,y+38,W-12,4);
        for(let col=0;col<6;col++){
          c.fillStyle=bCols[(row*3+col)%bCols.length];
          c.fillRect(10+col*18,y+10,13,28);
          c.fillStyle="rgba(255,255,255,0.45)"; c.fillRect(12+col*18,y+14,4,16);
        }
      }
      c.strokeStyle="#c0c8ce"; c.lineWidth=6; c.strokeRect(3,3,W-6,H-6);
    });
    const fridgeMat=new T.MeshStandardMaterial({color:0xffffff,map:fridgeTex,roughness:0.25,metalness:0.15,emissive:0xffffff,emissiveMap:fridgeTex,emissiveIntensity:0.42});
    box(base,arabicaWhite,sx+0.44,sy+0.96,z-1.72,0.58,1.88,0.72);
    box(base,mat(0x2e8846,.5,.05,{emissive:0x2e8846,emissiveIntensity:0.35}),sx+0.74,sy+1.74,z-1.72,0.03,0.26,0.64);
    box(base,fridgeMat,sx+0.74,sy+0.94,z-1.72,0.03,1.28,0.62);
    box(base,stainlessRailMat,sx+0.78,sy+1.06,z-1.44,0.03,0.44,0.03); // Chrome fridge door handle
    // OPEN 3-TIER STEEL DISPLAY RACK on LEFT (+Z) holding TEXTURED SLATTED RED CRATES & ROUNDED JARS/BAGS (ZERO plain solid blocks!)
    const rkX=sx+0.48, rkZ=z+1.75;
    for(const [dx,dz] of [[-0.20,-0.42],[0.20,-0.42],[-0.20,0.42],[0.20,0.42]]){
      box(base,stainlessRailMat,rkX+dx,sy+0.56,rkZ+dz,0.026,1.12,0.026);
    }
    for(const ty of [0.10, 0.52, 0.94]){
      box(base,aluFrame,rkX,sy+ty,rkZ,0.44,0.026,0.88);
    }
    box(base,redCrateMat,rkX,sy+0.25,rkZ-0.21,0.38,0.24,0.38,ry);
    box(base,redCrateMat,rkX,sy+0.25,rkZ+0.21,0.38,0.24,0.38,ry);
    box(base,cardboardMat,rkX,sy+0.67,rkZ-0.21,0.36,0.24,0.36,ry);
    box(base,redCrateMat,rkX,sy+0.67,rkZ+0.21,0.38,0.24,0.38,ry);
    // Top tier: varied cylindrical spice/oil jars & textured grocery packets
    tube(base,mat(0xc88a34,.45,.08),rkX,sy+1.09,rkZ-0.26,0.075,0.26,0.075,8);
    tube(base,mat(0x4a7644,.52,.06),rkX+0.04,sy+1.07,rkZ-0.06,0.065,0.22,0.065,8);
    box(base,cardboardMat,rkX,sy+1.07,rkZ+0.22,0.30,0.22,0.34,ry);
    // Perpendicular projecting "NEW ASIA MART" side blade on dividing pier w/ steel brackets!
    box(base,darkMetal,sx+0.52,sy+3.18,z-w*0.50,0.74,1.12,0.14);
    for(const s of [-1,1]){
      signPlate(base,0.66,1.04,sx+0.52,sy+3.18,z-w*0.50+s*0.08,s>0?0:pi,(c,W,H)=>{
        c.fillStyle="#f4f6f4"; c.fillRect(0,0,W,H);
        c.fillStyle="#1e3c78"; c.fillRect(0,H*0.58,W,H*0.42);
        c.fillStyle="#247238"; c.beginPath(); c.arc(W/2,H*0.30,36,0,Math.PI*2); c.fill();
        c.fillStyle="#ffffff"; c.font="bold 26px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
        c.fillText("NEW ASIA MART",W/2,H*0.78,W*0.90);
      },0.30,160,256);
    }
  }

  // --- SHOP 7 (Z = +11.4, RIGHT in 22_yauman_2024_12.jpg!): 祐民五金漆油 — RUSTED SHUTTER + PHYSICAL 3D INSET WICKET DOOR (小門)! ---
  {
    const z=11.4, w=5.2, sx=ymWallX(z), sy=ymSlopeY(z), [nx,nz,ry]=ymNorm(z);
    buildShopBay(sx,sy,z, nx,nz, w,2.78,{
      mode:"closed", shutter:ymHardwareShutterMat, apronMat:mosaicApronMat,
      fascia:{
        h:0.88, em:0.18, cw:1024, ch:192, fullW:true, depth:0.26,
        paint:(c,W,H)=>{
          const g=c.createLinearGradient(0,0,0,H);
          g.addColorStop(0,"#e6e4de"); g.addColorStop(0.5,"#eceae4"); g.addColorStop(1,"#d8d5ce");
          c.fillStyle=g; c.fillRect(0,0,W,H);
          c.strokeStyle="rgba(120,116,108,0.18)"; c.lineWidth=3;
          for(let x=90;x<W;x+=140){ c.beginPath(); c.moveTo(x,0); c.lineTo(x+14,H); c.stroke(); }
          c.fillStyle="#bc2418"; c.font="bold 126px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
          c.fillText("祐 民 五 金 漆 油",W/2,H*0.52,W*0.92);
        }
      }
    });
    // REAL 3D PHYSICAL INSET WICKET DOOR (小門) on lower-right (-Z) of shutter w/ proud shutter panel, rusty frame, 2 hinges & steel padlock!
    const wdZ=z-1.15, wdW=1.02, wdH=1.62, wdY=sy+0.15+wdH*0.5;
    box(base,ymHardwareShutterMat,sx+0.13,wdY,wdZ,0.04,wdH-0.06,wdW-0.06); // Proud inset door leaf
    // 4 protruding rusty-brown steel angle-iron outer perimeter jamb bars
    box(base,rustMetal,sx+0.16,wdY,wdZ-wdW*0.5,0.07,wdH+0.04,0.06);
    box(base,rustMetal,sx+0.16,wdY,wdZ+wdW*0.5,0.07,wdH+0.04,0.06);
    box(base,rustMetal,sx+0.16,wdY+wdH*0.5,wdZ,0.07,0.06,wdW+0.06);
    box(base,rustMetal,sx+0.16,wdY-wdH*0.5,wdZ,0.07,0.06,wdW+0.06);
    // Physical 3D steel butt hinges on right jamb (-Z) + sliding bolt latch & brass/steel padlock on left jamb (+Z)!
    for(const hy of [-0.46, 0.46]) tube(base,darkMetal,sx+0.20,wdY+hy,wdZ-wdW*0.5,0.024,0.12,0.024,6);
    box(base,stainlessRailMat,sx+0.20,wdY-0.06,wdZ+wdW*0.46,0.05,0.06,0.14); // Steel hasp bar
    box(base,mat(0xb89642,.38,.68),sx+0.22,wdY-0.13,wdZ+wdW*0.46,0.04,0.09,0.07); // Hanging brass/steel padlock!
    // Weathered concrete lintel beam, peeling plaster patch & horizontal electrical conduit pipes above 祐民五金漆油 (R12S_12!)
    box(base,concreteSlab,sx+0.18,sy+3.98,z,0.32,0.28,w+0.20);
    box(base,parapetCol,sx+0.22,sy+4.64,z,0.24,0.34,w+0.30);
    tube(base,aluFrame,sx+0.14,sy+4.26,z,0.026,w+0.2,0.026,6);
    // EXPOSED RUSTED STEEL ROLLER-SHUTTER AXLE SHAFT + 4 CAST-IRON BARREL COLLARS right below the white banner!
    const shaft=new T.Mesh(new T.CylinderGeometry(0.05,0.05,w-0.25,10),rustMetal);
    shaft.rotation.x=pi/2; shaft.position.set(sx+0.24,sy+2.64,z); base.add(shaft);
    for(const cz of [-1.75,-0.55,0.65,1.85]){
      const col=new T.Mesh(new T.CylinderGeometry(0.11,0.11,0.16,10),darkMetal);
      col.rotation.x=pi/2; col.position.set(sx+0.24,sy+2.64,z+cz); base.add(col);
    }
  }

  // --- SHOP 8 (Z = +16.8, LEFT in 22_yauman_2024_12.jpg!): Salon — REAL 3D RECESSED HAIR SALON ROOM + STEP + PINK DOORMAT + 3 SPLIT ACs! ---
  {
    const z=16.8, w=5.0, sx=ymWallX(z), sy=ymSlopeY(z), [nx,nz,ry]=ymNorm(z);
    const salonWall=mat(0xc2b094,.76,.02), salonWood=mat(0x5c422c,.68,.06);
    buildShopBay(sx,sy,z, nx,nz, w,2.78,{
      mode:"open", interior:shopIntSalon, recessDepth:1.55,
      roomWall:salonWall, roomFloor:mat(0xdad4c6,.48,.06), warmLight:true,
      doormat:doormatSalon, stepMat:mat(0xd8d2c6,.62,.04), apronMat:salonTileApronMat,
      fascia:{
        h:0.84, em:0.46, cw:1024, ch:192, fullW:true, depth:0.32,
        paint:(c,W,H)=>{
          c.fillStyle="#8a827a"; c.fillRect(0,0,W,H);
          c.fillStyle="#1a1c1e"; c.fillRect(28,16,W-56,H-32);
          c.strokeStyle="#e4e6e8"; c.lineWidth=4; c.strokeRect(30,18,W-60,H-36);
          const gr=c.createRadialGradient(W*0.48,H*0.50,12,W*0.48,H*0.50,120);
          gr.addColorStop(0,"#fffce0"); gr.addColorStop(0.6,"#f6e68a"); gr.addColorStop(1,"rgba(246,230,138,0)");
          c.fillStyle=gr; c.fillRect(W*0.30,24,W*0.36,H-48);
          c.fillStyle="#fff6be";
          for(const [cx,cy,rad] of [[W*0.38,H*0.54,24],[W*0.45,H*0.44,32],[W*0.52,H*0.54,30],[W*0.59,H*0.48,22]]){
            c.beginPath(); c.arc(cx,cy,rad,0,Math.PI*2); c.fill();
          }
          c.fillStyle="#ffffff"; c.font="italic bold 56px serif"; c.textAlign="center"; c.textBaseline="middle";
          c.fillText("Salon",W*0.74,H*0.70);
        }
      }
    });
    // REAL 3D RECESSED HAIR SALON FURNITURE visible through the clear glass doors (22_yauman_2024_12.jpg!):
    // 2 hydraulic black styling chairs + warm illuminated backlit mirrors on left/center + HOLLOW open-front product display cabinet on right!
    const vanityGlow=mat(0xfff0c8,.22,0,{emissive:0xffe2a2,emissiveIntensity:1.15});
    for(const dz of [0.92, -0.08]){
      box(base,darkMetal,sx-0.86,sy+0.58,z+dz,0.46,0.44,0.46); // Chair seat/back
      box(base,darkMetal,sx-1.06,sy+0.92,z+dz,0.08,0.48,0.44);
      tube(base,stainlessRailMat,sx-0.86,sy+0.26,z+dz,0.16,0.22,0.04,8); // Chrome hydraulic base
      box(base,salonWood,sx-1.44,sy+1.48,z+dz,0.05,1.26,0.78); // Wood mirror surround
      box(base,mat(0xe6eff4,.10,.42),sx-1.40,sy+1.48,z+dz,0.03,1.14,0.64); // Framed salon mirror
      box(base,vanityGlow,sx-1.40,sy+2.08,z+dz,0.04,0.05,0.64); // Warm mirror vanity light strip
    }
    // Right-hand HOLLOW OPEN-FRONT illuminated wooden product display showcase facing +X (R12S_12 right window!)
    box(base,salonWood,sx-1.02,sy+1.26,z-1.48,0.06,2.10,1.08); // Back wood panel
    box(base,salonWood,sx-0.78,sy+0.44,z-1.48,0.50,0.72,1.08); // Closed lower storage cabinet base
    box(base,salonWood,sx-0.78,sy+1.52,z-0.96,0.50,1.46,0.05); // Left (+Z) cabinet side cheek
    box(base,salonWood,sx-0.78,sy+1.52,z-2.00,0.50,1.46,0.05); // Right (-Z) cabinet side cheek
    box(base,salonWood,sx-0.78,sy+2.28,z-1.48,0.52,0.06,1.08); // Top cornice
    box(base,vanityGlow,sx-0.97,sy+1.52,z-1.48,0.03,1.38,0.96); // Warm illuminated showcase backboard!
    const botPink=mat(0xe0788a,.38,.06), botGold=mat(0xead28a,.38,.08), botWhite=mat(0xf2f0ec,.34,.06);
    for(const sy0 of [1.06, 1.48, 1.88]){
      box(base,salonWood,sx-0.76,sy+sy0,z-1.48,0.42,0.03,0.96);
      for(let k=-2;k<=2;k++){
        const bm=(k%3===0)?botPink:(k%3===1?botGold:botWhite);
        tube(base,bm,sx-0.68,sy+sy0+0.11,z-1.48+k*0.17,0.036,0.18,0.036,6);
      }
    }
    // Vertical laminated price-list card on right glass mullion (22_yauman_2024_12.jpg!)
    signPlate(base,0.34,0.72,sx+0.10,sy+1.68,z-0.62,ry,(c,W,H)=>{
      c.fillStyle="#f4f2ec"; c.fillRect(0,0,W,H);
      c.strokeStyle="#827c74"; c.lineWidth=4; c.strokeRect(3,3,W-6,H-6);
      c.fillStyle="#3a3834"; for(let y=18;y<H-14;y+=12) c.fillRect(10,y,W-20,4);
    },0.20,96,192);
    // Dark recessed soffit hood right above Salon fascia (exact black overhang visible under the 3 split ACs in R12S_12!)
    box(base,darkMetal,sx+0.32,sy+3.84,z,0.72,0.38,w+0.10);
    // Weathered plaster header + 1/F aluminum windows peeking above Salon & 祐民五金漆油 (R12S_12!)
    box(base,parapetCol,sx+0.12,sy+4.92,z,0.16,0.22,w+0.20);
    box(base,winNiche,sx+0.08,sy+5.65,z+0.8,2.10,1.25,0.12,ry);
    box(base,winNiche,sx+0.08,sy+5.65,z-2.6,2.10,1.25,0.12,ry);
    // Classic red-white-blue spinning BARBER POLE mounted on RIGHT (-Z, next to 祐民五金漆油) storefront jamb (22_yauman_2024_12.jpg!)
    tube(base,barberPoleMat,sx+0.28,sy+1.96,z-w*0.46,0.10,0.88,0.10,12);
    tube(base,stainlessRailMat,sx+0.28,sy+2.44,z-w*0.46,0.11,0.10,0.11,10);
    tube(base,stainlessRailMat,sx+0.28,sy+1.48,z-w*0.46,0.11,0.10,0.11,10);
    // White front-load washing machine perched outside LEFT (+Z) glass corner w/ CIRCULAR glass porthole drum door & chrome bezel (22_yauman!)
    const washTex=hk.canvas(128,192,(c,W,H)=>{
      c.fillStyle="#ecece8"; c.fillRect(0,0,W,H);
      c.strokeStyle="#b8bcb8"; c.lineWidth=3; c.strokeRect(2,2,W-4,H-4);
      c.fillStyle="#dcded8"; c.fillRect(4,4,W-8,34);
      c.strokeStyle="#9ca2a8"; c.lineWidth=2; c.strokeRect(8,9,36,22);
      c.fillStyle="#6c7278"; c.beginPath(); c.arc(W*0.52,20,9,0,Math.PI*2); c.fill();
      c.fillStyle="#283238"; c.fillRect(W*0.68,12,26,14);
      c.fillStyle="#bfc6cc"; c.beginPath(); c.arc(W*0.5,H*0.56,42,0,Math.PI*2); c.fill();
      c.strokeStyle="#828a92"; c.lineWidth=3; c.stroke();
      c.fillStyle="#1e242a"; c.beginPath(); c.arc(W*0.5,H*0.56,31,0,Math.PI*2); c.fill();
      c.fillStyle="#3a444e"; c.beginPath(); c.arc(W*0.5,H*0.56,16,0,Math.PI*2); c.fill();
      c.strokeStyle="rgba(220,234,246,0.45)"; c.lineWidth=4;
      c.beginPath(); c.arc(W*0.5,H*0.56,24,-2.4,-0.8); c.stroke();
      c.fillStyle="#b8bec4"; c.fillRect(6,H-20,W-12,14);
    });
    const washFrontMat=new T.MeshStandardMaterial({color:0xffffff,map:washTex,roughness:0.32,metalness:0.22});
    box(base,arabicaWhite,sx+0.42,sy+0.42,z+w*0.38,0.54,0.82,0.58);
    box(base,washFrontMat,sx+0.70,sy+0.42,z+w*0.38,0.58,0.82,0.03,ry);
    // THREE PROMINENT WHITE SPLIT AC CONDENSERS mounted FLAT parallel to +X wall w/ L-brackets & refrigerant pipe loops!
    for(const [dz,aw,ah] of [[1.55,0.92,0.78],[0.10,0.92,0.78],[-1.35,0.80,0.62]]){
      box(base,acWhiteMat,sx+0.25,sy+4.46,z+dz,aw,ah,0.38,ry);
      beam(base,aluFrame,[sx+0.04,sy+4.46-ah*0.5-0.02,z+dz-aw*0.36],[sx+0.48,sy+4.46-ah*0.5-0.02,z+dz-aw*0.36],0.035,0.035);
      beam(base,aluFrame,[sx+0.04,sy+4.46-ah*0.5-0.02,z+dz+aw*0.36],[sx+0.48,sy+4.46-ah*0.5-0.02,z+dz+aw*0.36],0.035,0.035);
      beam(base,aluFrame,[sx+0.04,sy+4.46-ah*0.5-0.30,z+dz-aw*0.36],[sx+0.42,sy+4.46-ah*0.5-0.02,z+dz-aw*0.36],0.03,0.03);
      beam(base,aluFrame,[sx+0.04,sy+4.46-ah*0.5-0.30,z+dz+aw*0.36],[sx+0.42,sy+4.46-ah*0.5-0.02,z+dz+aw*0.36],0.03,0.03);
      beam(base,darkMetal,[sx+0.28,sy+4.16,z+dz-aw*0.46],[sx+0.08,sy+3.92,z+dz-aw*0.20],0.022,0.022); // Hanging black conduit pipe
    }
  }

  // --- REMAINING UPHILL SOUTH YAU MAN ST BAYS (Z = +22.4..+47.2 — UNLABELLED authentic HK shops, ZERO fabricated text!) ---
  const ymSouthBays=[
    {z:22.4, w:5.4, mode:"closed", shutter:shutterMat, hasTrolley:true},
    {z:28.4, w:5.6, mode:"half",   interior:shopIntHardware, acPair:true},
    {z:34.4, w:5.6, mode:"open",   interior:shopIntRetail, fascia:{bg:"#2a6b54",border:"#dce8e0",h:0.62,em:0.18}},
    {z:40.4, w:5.6, mode:"half",   interior:shopIntFood, acPair:true},
    {z:46.4, w:5.6, mode:"closed", shutter:shutterMat}
  ];
  for(const b of ymSouthBays){
    const sx=ymWallX(b.z), sy=ymSlopeY(b.z), [nx,nz,ry]=ymNorm(b.z);
    buildShopBay(sx,sy,b.z, nx,nz, b.w,2.75,b);
    box(base,canopyMetal,sx+nx*0.72,sy+3.46,b.z+nz*0.72,b.w+0.12,0.09,1.38,ry);
    if(b.acPair){
      box(base,acWhiteMat,sx+nx*0.24,sy+4.18,b.z-1.1,0.74,0.52,0.36,ry);
      box(base,acBoxMat,sx+nx*0.24,sy+4.14,b.z+0.9,0.58,0.42,0.34,ry);
    }
    if(b.hasTrolley){
      // Small hand trolley with red plastic bucket parked outside closed shutter (21_yauman_2024_11.jpg right edge!)
      box(base,darkMetal,sx+0.68,sy+0.12,b.z-0.8,0.58,0.06,0.78);
      tube(base,binRed,sx+0.68,sy+0.36,b.z-0.8,0.18,0.42,0.22,10);
    }
    if(sy+5.05<Y.podTop-0.75){
      box(base,winNiche,sx+nx*0.06,5.42,b.z+nz*0.06,b.w*0.52,1.32,0.12,ry);
    }
  }

  // =========================================================================
  // 9. SOUTH GABLES & WEST FLANK PODIUM SHUTTERS, SKIRTING PLINTHS, PIPES & METER BOXES
  // Fixes blank grey side podium walls in eye-near 273° / 228° / 318°!
  // =========================================================================
  for(const [gx,gz,gw] of [[-24.2,52.55,9.8],[8.0,58.20,18.8],[44.5,54.80,22.8]]){
    box(base,darkConcrete,gx,0.22,gz+0.08,gw+0.5,0.44,0.22); // Weathered dark base plinth skirting
    box(base,parapetCol,gx,Y.podTop-0.14,gz+0.08,gw+0.4,0.24,0.26);
    box(base,concreteSlab,gx,3.82,gz+0.06,gw+0.3,0.16,0.20);
    const nB=Math.max(2,Math.round(gw/4.8)), sw=gw/nB;
    for(let k=0;k<nB;k++){
      const bx=gx-gw/2+(k+0.5)*sw;
      buildShopBay(bx,0.0,gz, 0,1, sw-0.25,2.75,{mode:(k%2===0)?"closed":"half",interior:shopIntRetail,shutter:shutterMat});
      box(base,winNiche,bx,5.35,gz+0.08,2.30,1.38,0.12);
    }
    // Vertical drainage downpipes & grey electrical meter cabinet on south gable pier
    tube(base,darkMetal,gx-gw*0.48,3.4,gz+0.16,0.075,6.8,0.075,6);
    box(base,meterBoxMat,gx+gw*0.48,1.55,gz+0.18,0.52,0.72,0.20);
  }
  for(const [wx,wz,wl] of [[-38.22,6.5,14.5],[-41.94,17.2,5.2],[-39.41,22.8,5.8],[-36.81,28.8,5.8],[-33.70,36.2,8.2],[-29.62,46.5,11.0],[-45.86,-13.0,15.5],[-56.45,-44.5,21.0]]){
    box(base,darkConcrete,wx-0.08,0.22,wz,0.22,0.44,wl+0.4); // Weathered base plinth skirting
    box(base,parapetCol,wx-0.08,Y.podTop-0.14,wz,0.26,0.24,wl);
    box(base,concreteSlab,wx-0.06,3.82,wz,0.20,0.16,wl);
    if(wl>=7.5){
      const nB=Math.max(2,Math.round(wl/5.2)), sw=wl/nB;
      for(let k=0;k<nB;k++){
        const bz=wz-wl/2+(k+0.5)*sw;
        buildShopBay(wx,0.0,bz, -1,0, sw-0.25,2.75,{mode:(k%3===1)?"half":"closed",interior:shopIntHardware,shutter:shutterMat});
        box(base,winNiche,wx-0.08,5.35,bz,2.20,1.35,0.12,-pi/2);
      }
    }else{
      // Stepped Montane west podium piers (visible right at 273° & 228° eye-near!): utility shutter, water meter cabinet & louvre vent!
      buildShopBay(wx,0.0,wz, -1,0, wl-0.45,2.70,{mode:"closed",shutter:shutterMat});
      box(base,winNiche,wx-0.08,5.35,wz,2.0,1.30,0.12,-pi/2);
    }
    // Exposed cast-iron downpipes & grey electrical switchgear/meter cabinets along Quarry Bay St podium (273°/228°/318°!)
    tube(base,darkMetal,wx-0.14,3.4,wz-wl*0.46,0.075,6.8,0.075,6);
    tube(base,darkMetal,wx-0.14,3.4,wz+wl*0.46,0.075,6.8,0.075,6);
    box(base,meterBoxMat,wx-0.18,1.65,wz+wl*0.36,0.20,0.76,0.58);
  }
  // Stepped south-facing Montane west-flank return piers (228°/273°) + SE Yau Man St corner plinth & downpipe (138°!)
  for(const [rx,rz,rw] of [[-40.6,19.87,2.6],[-38.1,25.82,2.6],[-35.2,31.80,3.0],[-31.6,40.62,3.8]]){
    box(base,darkConcrete,rx,0.22,rz+0.08,rw+0.2,0.44,0.22);
    box(base,concreteSlab,rx,3.82,rz+0.06,rw+0.2,0.16,0.20);
    box(base,meterBoxMat,rx,1.65,rz+0.16,0.56,0.74,0.20);
    tube(base,darkMetal,rx-rw*0.42,3.4,rz+0.14,0.07,6.8,0.07,6);
  }
  box(base,darkConcrete,56.5,0.22,52.2,0.26,0.44,4.8,0.19);
  tube(base,darkMetal,57.0,3.4,53.4,0.08,6.8,0.08,6);
  box(base,meterBoxMat,56.6,1.65,51.2,0.22,0.78,0.58,0.19);

  // =========================================================================
  // 10. KING'S ROAD & YAU MAN ST STREET FURNITURE (CONTINUOUS GUARDRAILS, BUS SHELTER, FULL-HEIGHT SIGNAL)
  // =========================================================================
  // Continuous unified silver-grey HK Transport Dept pedestrian guardrail curving smoothly around East Pavilion & ALL along Yau Man St!
  const railPts=[
    [-46.0,-55.8],[-22.0,-47.8],[2.0,-41.8],[24.0,-37.4],[47.2,-35.1],
    [51.4,-34.2],[54.8,-32.2],[57.6,-28.8],[58.0,-24.0],[58.0,26.0],[58.4,48.0]
  ];
  for(let i=0;i<railPts.length-1;i++){
    const [x0,z0]=railPts[i],[x1,z1]=railPts[i+1];
    // Leave only narrow zebra pedestrian opening directly at Yau Man St crosswalk (i===7: -28.8..-24.0)
    if(i===7) continue;
    const y0=x0>55?ymSlopeY(z0):0.0, y1=x1>55?ymSlopeY(z1):0.0;
    const len=Math.hypot(x1-x0,z1-z0);
    // Smoothly sloped 3-bar guardrail following Yau Man St uphill grade via beam()!
    beam(ground,aluFrame,[x0,y0+1.02,z0],[x1,y1+1.02,z1],0.055,0.055);
    beam(ground,aluFrame,[x0,y0+0.68,z0],[x1,y1+0.68,z1],0.035,0.035);
    beam(ground,aluFrame,[x0,y0+0.26,z0],[x1,y1+0.26,z1],0.035,0.035);
    const nPost=Math.max(2,Math.round(len/1.8));
    for(let p=0;p<=nPost;p++){
      const t=p/nPost, py=y0+(y1-y0)*t;
      box(ground,aluFrame,x0+(x1-x0)*t,py+0.52,z0+(z1-z0)*t,0.045,1.04,0.045);
    }
  }
  // Opposite (east) Yau Man St kerb pedestrian guardrail framing the opposite brick footway & street trees (20_yauman_2024_04.jpg left!)
  {
    const ox=65.9, z0=-24.0, z1=46.0, y0=ymSlopeY(z0), y1=ymSlopeY(z1);
    beam(ground,aluFrame,[ox,y0+1.02,z0],[ox,y1+1.02,z1],0.052,0.052);
    beam(ground,aluFrame,[ox,y0+0.68,z0],[ox,y1+0.68,z1],0.032,0.032);
    beam(ground,aluFrame,[ox,y0+0.26,z0],[ox,y1+0.26,z1],0.032,0.032);
    const nP=Math.round((z1-z0)/2.2);
    for(let p=0;p<=nP;p++){
      const t=p/nP, zp=z0+(z1-z0)*t, py=ymSlopeY(zp);
      box(ground,aluFrame,ox,py+0.52,zp,0.045,1.04,0.045);
    }
  }
  // Community banner FLUSH-MOUNTED directly onto guardrail bars (abstract neutral printed bands — ZERO fabricated slogans!)
  const bnAng=Math.atan2(-35.1-(-34.2),51.4-47.2);
  const bnMx=(47.2+51.4)/2, bnMz=(-35.1-34.2)/2;
  const bnNx=-Math.sin(bnAng), bnNz=-Math.cos(bnAng);
  signPlate(ground,2.4,0.68,bnMx+bnNx*0.04,0.64,bnMz+bnNz*0.04,pi+bnAng,(c,W,H)=>{
    c.fillStyle="#f4f0ee"; c.fillRect(0,0,W,H);
    c.fillStyle="#d6586e"; c.fillRect(0,0,W,H*0.30);
    c.fillStyle="#f8d8df"; c.fillRect(28,H*0.42,108,H*0.46);
    c.fillStyle="#6c7078";
    for(let ly=H*0.46;ly<H*0.82;ly+=18) c.fillRect(156,ly,W-188,8);
  },0.05,512,160);

  // Refined HK glass-and-steel bus shelter positioned cleanly at King's Road kerb (X=9.6, Z=-41.0 -> clear of eye-near 3°!)
  const bsX=9.6, bsZ=-41.2, bsAng=0.19;
  box(ground,darkMetal,bsX,2.68,bsZ,7.6,0.12,1.65,bsAng);
  box(ground,arcadeLight,bsX,2.60,bsZ,6.8,0.04,0.32,bsAng);
  box(ground,shopGlass,bsX+0.12,1.38,bsZ+0.68,6.8,2.30,0.04,bsAng);
  box(ground,steelPipe,bsX,0.48,bsZ+0.48,3.6,0.06,0.38,bsAng);
  for(const bx of [-3.3,0.0,3.3]){
    const px=bsX+bx*Math.cos(bsAng), pz=bsZ-bx*Math.sin(bsAng);
    tube(ground,darkMetal,px,1.34,pz,0.055,2.68,0.055,8);
  }
  tube(ground,aluFrame,14.2,1.55,-40.3,0.045,3.10,0.045,8);
  box(ground,zebraYellow,14.2,2.75,-40.3,0.48,0.68,0.08,bsAng);

  // Street lamp posts along King's Road & Yau Man St (grounded cleanly on uphill slope in viewer!)
  for(const [lx,lz] of [[-32.0,-51.2],[-6.0,-43.4],[22.0,-37.6],[41.5,-35.6]]){
    tube(ground,darkMetal,lx,4.2,lz,0.09,8.4,0.06,8);
    beam(ground,darkMetal,[lx,8.2,lz],[lx,8.45,lz-2.2],0.07,0.07);
    box(ground,arcadeLight,lx,8.38,lz-2.25,0.28,0.10,0.58);
  }
  for(const lz of [-8.0,18.0,42.0]){
    const ly=ymSlopeY(lz);
    tube(ground,darkMetal,58.6,ly+3.8,lz,0.08,7.6,0.055,8);
    beam(ground,darkMetal,[58.6,ly+7.4,lz],[60.4,ly+7.6,lz],0.06,0.06);
    box(ground,arcadeLight,60.45,ly+7.55,lz,0.52,0.09,0.26);
  }

  // Full-height standard HK traffic signal pole positioned right at Yau Man St kerb (06_kings_rd_2020.jpg!)
  tube(ground,darkMetal,58.8,2.65,-30.5,0.09,5.30,0.075,8);
  beam(ground,darkMetal,[58.8,4.95,-30.5],[60.6,4.95,-30.5],0.07,0.07);
  // Upper vehicle 3-aspect signal head + lower pedestrian red/green crossing head
  box(ground,darkMetal,60.4,4.55,-30.5,0.34,1.02,0.32);
  box(ground,mat(0xd82820,.3,0,{emissive:0xff2820,emissiveIntensity:.85}),60.4,4.82,-30.68,0.18,0.18,0.05);
  box(ground,mat(0x20b858,.3,0,{emissive:0x20e068,emissiveIntensity:.85}),60.4,4.26,-30.68,0.18,0.18,0.05);
  box(ground,darkMetal,58.8,2.85,-30.5,0.30,0.72,0.28);
  box(ground,mat(0x20b858,.3,0,{emissive:0x20e068,emissiveIntensity:.85}),58.8,2.68,-30.66,0.16,0.16,0.05);
  // Yellow illuminated pedestrian refuge bollard at crossing kerb
  box(ground,zebraYellow,58.8,0.58,-28.9,0.26,1.16,0.26);
  box(ground,darkMetal,58.8,0.92,-28.9,0.28,0.24,0.28);

  // Circular red "No Entry" road sign (不准駛入) outside East Pavilion curve (06 & 09!)
  tube(ground,aluFrame,53.4,1.35,-29.2,0.038,2.70,0.038,8);
  const noEntryMat=signPlate(ground,0.62,0.62,53.4,2.45,-29.24,3*pi/4,(c,W,H)=>{
    c.clearRect(0,0,W,H);
    c.fillStyle="#c82024"; c.beginPath(); c.arc(W/2,H/2,W*0.46,0,Math.PI*2); c.fill();
    c.strokeStyle="#ffffff"; c.lineWidth=5; c.stroke();
    c.fillStyle="#ffffff"; c.fillRect(W*0.18,H*0.41,W*0.64,H*0.18);
  },0.05,128,128);
  noEntryMat.transparent=true; noEntryMat.alphaTest=0.4; noEntryMat.side=T.DoubleSide;

  // Bright orange Hong Kong FEHD cylindrical street rubbish bins (06_kings_rd_2020.jpg!)
  for(const [rx,rz] of [[53.8,-30.6],[36.2,-35.8],[12.5,-40.2],[-16.5,-45.8],[57.6,-16.8]]){
    const ry=rx>55?ymSlopeY(rz):0.0;
    tube(ground,binOrange,rx,ry+0.46,rz,0.26,0.92,0.24,10);
    tube(ground,darkMetal,rx,ry+0.94,rz,0.27,0.10,0.25,10);
  }

  // =========================================================================
  // 11. LIVED-IN COURTYARD HANGING LAUNDRY CLUSTERS (01_courtyard_2024 & 14_yc_yf_2015_B)
  // =========================================================================
  const clothMats=[
    mat(0xdad6cd,.92,.01), mat(0x3a5c7e,.90,.01), mat(0xa84640,.90,.01),
    mat(0xc89a48,.90,.01), mat(0x4c7464,.90,.01), mat(0x64546e,.90,.01)
  ];
  const lRng=hk.rng(19720919);
  for(const [lx,ly,lz,ry] of laundrySlots){
    const ux=Math.cos(ry), uz=-Math.sin(ry);
    const nItems=lRng()<0.62?2:1;
    for(let k=0;k<nItems;k++){
      const cm=clothMats[Math.floor(lRng()*clothMats.length)];
      const off=(k-0.5*(nItems-1))*0.42;
      const cw=0.32+lRng()*0.22, ch=0.46+lRng()*0.28;
      box(body,cm,lx+ux*off,ly-ch*0.45,lz+uz*off,cw,ch,0.045,ry);
    }
  }

  return {
    setNight:isNight=>{
      for(const item of nightSignMats){
        item.m.emissiveIntensity=isNight?item.night:item.day;
      }
    }
  };
};
