// Close-up architectural details, Blender 5.2.6 sculpted assets, walk-in arcade lobbies,
// verified permanent building & shopfront signage, courtyard greenery, hanging laundry,
// and King's Road street furniture for Monster Building (益昌大廈・怪獸大廈).
// Loaded ONLY in mapExterior and viewer (never in distant "map").
window.monsterBldgDetails=(kit,R)=>{
  const {T,hk,pi,mat,metal,box,tube,beam,body,base,roof,ground}=kit;
  const {
    Y,CORNER,DOME_POS,VENT_POS,bayCanopySlots,laundrySlots,
    whiteWall,kingWhite,parapetCol,concreteSlab,darkConcrete,
    ventMint,awningTeal,awningGreen,aluFrame,darkMetal,rustMetal,canopyMetal,
    steelPipe,eastRedSign,curbMat,shopGlass,innerDark,shopGlow,
    arabicaWhite,arcadeLight
  }=R;

  const nightSignMats=[];
  function signPlate(group,w,h,x,y,z,ry,paint,emissiveInt=0.22,cw=1024,ch=256){
    const map=hk.canvas(cw,ch,paint);
    const m=new T.MeshStandardMaterial({
      map,roughness:0.42,metalness:0.06,
      emissive:0xffffff,emissiveMap:map,emissiveIntensity:emissiveInt
    });
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);
    mesh.rotation.y=ry;
    group.add(mesh);
    nightSignMats.push({m,day:emissiveInt,night:Math.min(1.35,emissiveInt*2.2+0.35)});
    return m;
  }

  const dummy=new T.Object3D();

  // =========================================================================
  // 1. ALL 6 BLENDER 5.2.6 SCULPTED ASSETS (identical instance counts in mapExterior & viewer!)
  // =========================================================================

  // 1a. mbBayCanopy — Sculpted corrugated bay-window rain canopies, iron cages, AC units & drying racks
  // Calibrated weathered galvanized steel/zinc tone so corrugation ribs, iron cages & AC fan bezels read crisply!
  const bayGeo=window.mbBayCanopy(T);
  const bayMat=metal(0x889094,.42);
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

  // 1b. mbEastPavilionSign — Sculpted curved 3D calligraphy "東匯坊 EAST PAVILION" on rounded NE corner!
  const epMesh=new T.Mesh(window.mbEastPavilionSign(T),eastRedSign);
  epMesh.position.set(CORNER.cx,3.92,CORNER.cz);
  epMesh.rotation.y=3*pi/4; // Outward +Z faces NE (+0.707, -0.707); reads left-to-right "東 匯 坊" from street!
  base.add(epMesh);

  // 1c. mbCourtyardAwning — Sloped corrugated green/turquoise courtyard shopfront awnings (40 modular 6 m bays!)
  const awnGeo=window.mbCourtyardAwning(T);
  const greenSpecs=[], tealSpecs=[];
  // East Courtyard left (Yick Cheong E wall, X = 17.80, facing +X -> ry = +pi/2) — emerald green
  for(let z=-10.0;z<=46.0;z+=6.0) greenSpecs.push([17.80, Y.deck, z, pi/2]);
  // East Courtyard right (Yick Fat W wall, X = 33.7..32.5, facing -X -> ry = -pi/2) — turquoise teal
  for(let z=-10.0;z<=46.0;z+=6.0){
    const wx=33.86+(32.30-33.86)*((z+14.76)/69.92);
    tealSpecs.push([wx-0.04, Y.deck, z, -pi/2]);
  }
  // West Courtyard left (Montane E wall, X = -19.4..-19.0, facing +X -> ry = +pi/2) — turquoise teal
  for(let z=-20.0;z<=42.0;z+=6.0){
    const wx=-19.53+(-18.92+19.53)*((z+9.55)/62.02);
    tealSpecs.push([wx+0.04, Y.deck, z, pi/2]);
  }
  // West Courtyard right (Yick Cheong W wall, X = -1.82, facing -X -> ry = -pi/2) — emerald green
  for(let z=-20.0;z<=42.0;z+=6.0) greenSpecs.push([-1.82, Y.deck, z, -pi/2]);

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

  // 1d. mbPodiumVent — 5 iconic mint-green concrete courtyard ventilation shaft plinths!
  const ventGeo=window.mbPodiumVent(T);
  const ventInst=new T.InstancedMesh(ventGeo,ventMint,VENT_POS.length);
  VENT_POS.forEach(([x,y,z],i)=>{
    dummy.position.set(x,y,z);
    dummy.rotation.set(0,0,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    ventInst.setMatrixAt(i,dummy.matrix);
  });
  ventInst.computeBoundingBox(); ventInst.computeBoundingSphere();
  base.add(ventInst);

  // Iconic bilingual red-and-white "告示 / NOTICE" warning banner mounted on south face of front East Courtyard vent plinth!
  // Verified directly in 03_podium_2018.jpg (Yick Cheong Building Podium 201803.jpg)!
  signPlate(base,2.10,0.72,25.4,Y.deck+0.64,38.0+2.50,0,(c,W,H)=>{
    c.fillStyle="#f4f2ee"; c.fillRect(0,0,W,H);
    c.fillStyle="#b81c22"; c.fillRect(0,0,W*0.48,H);
    c.fillRect(W*0.50,0,W*0.50,H*0.26);
    c.fillStyle="#ffffff"; c.font="bold 56px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("告 示",W*0.24,H*0.16,W*0.42);
    c.fillText("NOTICE",W*0.75,H*0.14,W*0.44);
    c.fillStyle="#ffe8e8"; c.font="bold 26px sans-serif";
    c.fillText("此處屬私人地方，請保持安靜",W*0.24,H*0.46,W*0.42);
    c.fillText("切勿攀爬平台及騷擾住戶",W*0.24,H*0.66,W*0.42);
    c.fillText("益昌大廈業主立案法團啟",W*0.24,H*0.86,W*0.42);
    c.fillStyle="#b81c22"; c.fillRect(W*0.50,H*0.28,W*0.50,H*0.72);
    c.fillStyle="#ffffff"; c.font="bold 22px sans-serif";
    c.fillText("PRIVATE PROPERTY",W*0.75,H*0.45,W*0.44);
    c.fillText("Please respect residents' privacy",W*0.75,H*0.65,W*0.44);
    c.fillText("No climbing or noisy filming",W*0.75,H*0.84,W*0.44);
  },0.08,768,256);

  // 1e. mbCourtyardStairs — 2 sculpted south courtyard entry staircases with stainless handrails (13_yc_yf_2015_A.jpg!)
  const stairGeo=window.mbCourtyardStairs(T);
  const stairInst=new T.InstancedMesh(stairGeo,curbMat,2);
  [[25.4,0.0,54.0],[-10.4,0.0,51.0]].forEach(([x,y,z],i)=>{
    dummy.position.set(x,y,z);
    dummy.rotation.set(0,0,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    stairInst.setMatrixAt(i,dummy.matrix);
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

  // 1f. mbRooftopDome — 3 sculpted white dome water-tank housings verified in LandsD Z19 orthophoto!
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

  // =========================================================================
  // 2. EAST COURTYARD REAL SHOPS (% ARABICA, 真惠乾洗公司, 泰歡迎, 五金油漆電器)
  // =========================================================================

  // 2a. % ARABICA Hong Kong Monster Mansion (Shop 3, G/F Yick Fat Building, X ≈ 32.5, Z ≈ 44.3, facing -X)
  // Crisp minimalist white frame + warm wood & illuminated espresso bar interior visible through clear glass!
  // Positioned cleanly below the sloped turquoise courtyard awning so "% ΔRΔBICΔ" is 100% legible!
  const ax=32.52, az=44.3;
  box(base,arabicaWhite,ax,Y.deck+1.65,az,0.34,3.30,6.60);
  box(base,mat(0xdcc29a,.55,.04,{emissive:0xe6b974,emissiveIntensity:.65}),ax+0.08,Y.deck+1.18,az,0.18,2.22,5.40);
  box(base,shopGlass,ax-0.14,Y.deck+1.18,az,0.08,2.28,5.55);
  box(base,darkMetal,ax-0.17,Y.deck+1.18,az-1.4,0.08,2.28,0.08);
  box(base,darkMetal,ax-0.17,Y.deck+1.18,az+1.4,0.08,2.28,0.08);
  signPlate(base,5.10,0.58,ax-0.21,Y.deck+2.54,az,-pi/2,(c,W,H)=>{
    c.fillStyle="#f7f7f5"; c.fillRect(0,0,W,H);
    c.fillStyle="#151515"; c.font="bold 116px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("%  ΔRΔBICΔ",W/2,H*0.52,W*0.86);
  },0.35,768,144);
  // Iconic square glowing white projecting "%" blade box
  box(base,arabicaWhite,ax-0.76,Y.deck+2.18,az+3.36,0.78,0.78,0.14);
  for(const s of [-1,1]){
    signPlate(base,0.72,0.72,ax-0.76,Y.deck+2.18,az+3.36+s*0.08,s>0?0:pi,(c,W,H)=>{
      c.fillStyle="#fafaf8"; c.fillRect(0,0,W,H);
      c.fillStyle="#141414"; c.font="bold 185px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
      c.fillText("%",W/2,H*0.54,W*0.78);
    },0.48,256,256);
  }

  // 2b. 真惠乾洗公司 (1048 King's Rd courtyard, X ≈ 32.8, Z ≈ 32.5, verified in 15_yc_yf_2015_C.jpg & OSM!)
  signPlate(base,4.60,0.86,32.78,Y.deck+3.22,32.5,-pi/2,(c,W,H)=>{
    c.fillStyle="#edf5ee"; c.fillRect(0,0,W,H);
    c.strokeStyle="#166838"; c.lineWidth=14; c.strokeRect(10,10,W-20,H-20);
    c.fillStyle="#135c32"; c.font="bold 96px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("真 惠 乾 洗 公 司",W/2,H*0.52,W*0.88);
  },0.28,768,160);

  // 2c. 泰歡迎 (verified in 03_podium_2018.jpg blue-gold courtyard eatery sign!)
  signPlate(base,4.20,0.84,33.15,Y.deck+3.22,18.0,-pi/2,(c,W,H)=>{
    c.fillStyle="#153268"; c.fillRect(0,0,W,H);
    c.strokeStyle="#e4be58"; c.lineWidth=12; c.strokeRect(8,8,W-16,H-16);
    c.fillStyle="#ffe27a"; c.font="bold 98px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("泰 歡 迎",W/2,H*0.52,W*0.85);
  },0.34,640,160);

  // 2d. 五金油漆電器 (Shop G12, 1044 King's Rd courtyard, X ≈ 17.88, Z ≈ 4.0, verified in OSM!)
  signPlate(base,4.80,0.84,17.88,Y.deck+3.22,4.0,pi/2,(c,W,H)=>{
    c.fillStyle="#1c4a82"; c.fillRect(0,0,W,H);
    c.fillStyle="#ffffff"; c.font="bold 88px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("五 金 油 漆 電 器  G12",W/2,H*0.52,W*0.90);
  },0.24,768,160);

  // Continuous glazed warm-lit courtyard ground-floor shopfront bays along BOTH East & West Courtyards
  for(let z=-8.0;z<=46.0;z+=6.0){
    // East Courtyard west shops (Yick Cheong E wall)
    box(base,shopGlow,17.82,Y.deck+1.45,z,0.08,2.50,4.80);
    box(base,shopGlass,17.92,Y.deck+1.45,z,0.06,2.60,5.00);
    box(base,darkMetal,17.95,Y.deck+1.45,z-2.55,0.12,2.75,0.14);
    // East Courtyard east shops (Yick Fat W wall, skip % Arabica slot z=44)
    if(Math.abs(z-44)>3.5){
      const wx=33.86+(32.30-33.86)*((z+14.76)/69.92);
      box(base,shopGlow,wx-0.06,Y.deck+1.45,z,0.08,2.50,4.80);
      box(base,shopGlass,wx-0.16,Y.deck+1.45,z,0.06,2.60,5.00);
      box(base,darkMetal,wx-0.19,Y.deck+1.45,z-2.55,0.12,2.75,0.14);
    }
  }
  for(let z=-18.0;z<=42.0;z+=6.5){
    // West Courtyard shops
    const wx=-19.53+(-18.92+19.53)*((z+9.55)/62.02);
    box(base,shopGlow,wx+0.06,Y.deck+1.45,z,0.08,2.45,5.00);
    box(base,shopGlass,wx+0.16,Y.deck+1.45,z,0.06,2.55,5.20);
    box(base,shopGlow,-1.84,Y.deck+1.45,z,0.08,2.45,5.00);
    box(base,shopGlass,-1.94,Y.deck+1.45,z,0.06,2.55,5.20);
  }

  // Low concrete planter boxes & courtyard potted dracaena/palms seen in 03_podium_2018.jpg!
  const leafDark=mat(0x2e5c34,.88,.02), leafBright=mat(0x4a7b40,.86,.02);
  for(const [px,pz] of [[21.4,44.0],[21.4,28.0],[21.4,12.0],[29.2,30.0],[29.2,10.0],[-6.5,32.0],[-14.2,16.0]]){
    box(base,curbMat,px,Y.deck+0.36,pz,0.95,0.72,1.65);
    box(base,mat(0x4b3a2e,.96,.01),px,Y.deck+0.73,pz,0.82,0.06,1.50);
    tube(base,mat(0x64503e,.90,.02),px,Y.deck+1.55,pz,0.065,1.65,0.045,8);
    for(let k=0;k<7;k++){
      const ang=k*2.1;
      const lx=px+Math.cos(ang)*0.55, lz=pz+Math.sin(ang)*0.55;
      beam(base,k%2?leafDark:leafBright,[px,Y.deck+2.28,pz],[lx,Y.deck+2.05+(k%3)*0.18,lz],0.16,0.04);
    }
  }

  // =========================================================================
  // 3. WALK-IN GROUND ARCADE LOBBIES (07_montane_lobby_2018.jpg & 08_yick_fat_lobby_2018.jpg)
  // =========================================================================

  // 3a. East Arcade Passage (X = 22.4..26.8, Z = -35.8..-14.76) — Yick Fat / Yick Cheong passage
  for(let cz=-33.0;cz<=-16.0;cz+=3.2) box(base,arcadeLight,24.60,4.10,cz,1.45,0.06,0.65);
  // Stainless-steel residential letterbox bank along west wall (08_yick_fat_lobby_2018.jpg!)
  box(base,steelPipe,22.58,Y.deck+1.15,-22.5,0.34,1.55,7.20);
  for(let rz=-25.8;rz<=-19.2;rz+=0.42) box(base,darkMetal,22.76,Y.deck+1.15,rz,0.02,1.48,0.03);
  // Real "鰂魚涌寵物診所 QUARRY BAY VETERINARY CLINIC" glazed clinic inside East Arcade (08_yick_fat_lobby_2018.jpg!)
  box(base,shopGlow,26.68,Y.deck+1.25,-22.5,0.12,2.45,5.60);
  box(base,shopGlass,26.60,Y.deck+1.25,-22.5,0.06,2.50,5.75);
  signPlate(base,5.80,0.88,26.54,Y.deck+2.85,-22.5,-pi/2,(c,W,H)=>{
    c.fillStyle="#e2dfd8"; c.fillRect(0,0,W,H);
    c.fillStyle="#24282e"; c.font="bold 72px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("鰂 魚 涌 寵 物 診 所",W/2,H*0.36,W*0.90);
    c.font="bold 40px sans-serif";
    c.fillText("QUARRY BAY VETERINARY CLINIC",W/2,H*0.74,W*0.90);
  },0.28,768,160);

  // 3b. West Arcade Lobby (X = -14.6..-10.2, Z = -42.5..-24.63) — Montane / Oceanic Mansion Lobby (07_montane_lobby_2018.jpg!)
  for(let cz=-39.5;cz<=-26.0;cz+=3.2){
    tube(base,arcadeLight,-13.4,4.12,cz,0.11,0.04,0.11,10);
    tube(base,arcadeLight,-11.4,4.12,cz,0.11,0.04,0.11,10);
  }
  // Security management counter & permanent plaque "海山樓 海景樓 業主立案法團 管理處" (07_montane_lobby_2018.jpg)
  box(base,shopGlow,-14.48,Y.deck+1.20,-30.5,0.12,1.65,4.20);
  box(base,shopGlass,-14.38,Y.deck+1.20,-30.5,0.06,1.70,4.30);
  signPlate(base,4.40,0.78,-14.34,Y.deck+2.55,-30.5,pi/2,(c,W,H)=>{
    c.fillStyle="#a89e8c"; c.fillRect(0,0,W,H);
    c.fillStyle="#2a241e"; c.font="bold 66px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("海山樓  海景樓",W/2,H*0.36,W*0.88);
    c.font="bold 44px sans-serif";
    c.fillText("業主立案法團  管理處",W/2,H*0.74,W*0.88);
  },0.16,640,160);

  // =========================================================================
  // 4. KING'S ROAD CURVED NORTH FRONTAGE REAL SIGNAGE (05_fook_cheong, 09/10_yc_yf_2022)
  // Facing North (-Z -> ry ≈ pi + road slope)
  // =========================================================================

  // Helper: mount sign facing outward north along King's Road segment (x0,z0)->(x1,z1)
  function kingsSign(x,z,ry,w,h,y,paint,em=0.22,cw=1024,ch=256){
    signPlate(base,w,h,x,y,z,ry,paint,em,cw,ch);
  }

  // Segment 1: Yick Fat King's Rd frontage (25.2,-35.64)->(45.96,-33.76), outward normal approx (0.09, -0.996), ry = pi - 0.088
  // Wall z at x = -35.64 + (x - 25.17) * (1.88 / 20.79); place all signs cleanly 0.28 m proud of wall (zero clipping!)
  const ryYF=pi-0.088;
  const yfWallZ=x=>-35.64+(x-25.17)*(1.88/20.79);
  // 世紀21 高雄行 (red-brown ground shop fascia just west of curved corner, 09_yc_yf_2022_1.jpg)
  kingsSign(41.2,yfWallZ(41.2)-0.32,ryYF,6.4,0.95,3.25,(c,W,H)=>{
    c.fillStyle="#6c2320"; c.fillRect(0,0,W,H);
    c.strokeStyle="#e0b660"; c.lineWidth=10; c.strokeRect(8,8,W-16,H-16);
    c.fillStyle="#f4d482"; c.font="bold 90px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("世紀21 高雄行",W/2,H*0.52,W*0.88);
  },0.22,768,160);
  box(base,shopGlow,41.2,1.45,yfWallZ(41.2)-0.16,6.0,2.50,0.08,ryYF);
  box(base,shopGlass,41.2,1.45,yfWallZ(41.2)-0.27,6.2,2.60,0.06,ryYF);

  // 四季冰室 (brown & gold cha chaan teng fascia, 09_yc_yf_2022_1.jpg)
  kingsSign(33.2,yfWallZ(33.2)-0.32,ryYF,7.0,0.98,3.25,(c,W,H)=>{
    c.fillStyle="#422618"; c.fillRect(0,0,W,H);
    c.fillStyle="#f0c862"; c.font="bold 96px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("四 季 冰 室",W/2,H*0.52,W*0.86);
  },0.26,768,160);
  box(base,shopGlow,33.2,1.45,yfWallZ(33.2)-0.16,6.6,2.50,0.08,ryYF);
  box(base,shopGlass,33.2,1.45,yfWallZ(33.2)-0.27,6.8,2.60,0.06,ryYF);

  // Permanent building entrance plaque above East Arcade opening: 益發大廈 YICK FAT BUILDING (1048-1056)
  kingsSign(24.6,yfWallZ(24.6)-0.34,ryYF,5.2,1.25,4.95,(c,W,H)=>{
    c.fillStyle="#24303c"; c.fillRect(0,0,W,H);
    c.strokeStyle="#d6b462"; c.lineWidth=12; c.strokeRect(10,10,W-20,H-20);
    c.fillStyle="#f7df94"; c.font="bold 88px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("益 發 大 廈  1048–1056",W/2,H*0.38,W*0.90);
    c.fillStyle="#ffffff"; c.font="bold 44px sans-serif";
    c.fillText("YICK FAT BUILDING · KING'S ROAD",W/2,H*0.76,W*0.90);
  },0.26,896,220);

  // Segment 2: Fook Cheong King's Rd frontage (-10.63,-42.92)->(17.47,-36.63)->(25.17,-35.64)
  const ryFC=pi-0.215;
  const fcWallZ=x=>-40.35+(x-1.24)*(3.72/16.23);
  // 大家樂 CAFÉ DE CORAL (iconic yellow sign verified in 05_fook_cheong_2018 & 09_yc_yf_2022_1!)
  kingsSign(16.8,fcWallZ(16.8)-0.34,ryFC,6.8,1.25,5.20,(c,W,H)=>{
    c.fillStyle="#f2b81e"; c.fillRect(0,0,W,H);
    c.strokeStyle="#982218"; c.lineWidth=14; c.strokeRect(10,10,W-20,H-20);
    c.fillStyle="#982218"; c.font="bold 96px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("大 家 樂  Café de Coral",W/2,H*0.52,W*0.90);
  },0.30,896,192);
  // 益昌大廈 YICK CHEONG BUILDING 1046 permanent building name plaque!
  kingsSign(8.4,fcWallZ(8.4)-0.34,ryFC,6.4,1.25,5.20,(c,W,H)=>{
    c.fillStyle="#1f3448"; c.fillRect(0,0,W,H);
    c.strokeStyle="#dec070"; c.lineWidth=12; c.strokeRect(10,10,W-20,H-20);
    c.fillStyle="#fae29a"; c.font="bold 92px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("益 昌 大 廈  1046",W/2,H*0.38,W*0.90);
    c.fillStyle="#e4ecf4"; c.font="bold 44px sans-serif";
    c.fillText("YICK CHEONG BUILDING · KING'S ROAD",W/2,H*0.76,W*0.90);
  },0.26,896,220);
  // 福昌樓 FOOK CHEONG BUILDING 1032-1044 permanent building name plaque!
  kingsSign(-2.4,fcWallZ(-2.4)-0.34,ryFC,6.4,1.25,5.20,(c,W,H)=>{
    c.fillStyle="#2c2420"; c.fillRect(0,0,W,H);
    c.strokeStyle="#d6b462"; c.lineWidth=12; c.strokeRect(10,10,W-20,H-20);
    c.fillStyle="#f6dd92"; c.font="bold 92px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("福 昌 樓  1032–1044",W/2,H*0.38,W*0.90);
    c.fillStyle="#f0ece6"; c.font="bold 44px sans-serif";
    c.fillText("FOOK CHEONG BUILDING",W/2,H*0.76,W*0.90);
  },0.24,896,220);

  // Ground shop glazed strips along Fook Cheong King's Rd frontage
  for(const sx of [16.8,8.4,-2.4]){
    const sz=fcWallZ(sx);
    box(base,shopGlow,sx,1.50,sz-0.14,6.4,2.60,0.08,ryFC);
    box(base,shopGlass,sx,1.50,sz-0.25,6.6,2.70,0.06,ryFC);
  }

  // Segment 3: Oceanic Mansion King's Rd frontage (-50.37,-56.17)->(-10.63,-42.92), normal approx (0.31, -0.95), ry = pi - 0.32
  const ryOC=pi-0.315;
  // 海山樓・海景樓 permanent building sign above West Arcade Lobby opening (X = -12.4)
  kingsSign(-12.4,-43.75,ryOC,5.4,1.22,4.95,(c,W,H)=>{
    c.fillStyle="#223236"; c.fillRect(0,0,W,H);
    c.strokeStyle="#d4b468"; c.lineWidth=12; c.strokeRect(10,10,W-20,H-20);
    c.fillStyle="#f7e29c"; c.font="bold 76px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("海山樓 · 海景樓  1026–1028",W/2,H*0.38,W*0.90);
    c.fillStyle="#ffffff"; c.font="bold 38px sans-serif";
    c.fillText("MONTANE MANSION · OCEANIC MANSION",W/2,H*0.76,W*0.90);
  },0.24,896,220);

  // NCB 南洋商業銀行 (white modern fascia + vertical projecting blade sign seen in 05_fook_cheong_2018 & 10_yc_yf_2022_2!)
  kingsSign(-21.6,-46.15,ryOC,7.8,1.55,4.10,(c,W,H)=>{
    c.fillStyle="#f2f3f5"; c.fillRect(0,0,W,H);
    c.fillStyle="#18548c"; c.font="bold 104px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("NCB  南洋商業銀行",W/2,H*0.52,W*0.88);
  },0.26,896,192);
  box(base,shopGlow,-21.6,1.50,-45.92,7.2,2.50,0.08,ryOC);
  box(base,shopGlass,-21.6,1.50,-46.04,7.4,2.60,0.06,ryOC);
  // Vertical projecting NCB bank sign (prominent in 05_fook_cheong_2018.jpg!)
  box(base,kingWhite,-17.8,10.5,-46.2,0.22,6.20,1.25);
  for(const s of [-1,1]){
    signPlate(base,1.18,6.00,-17.8+s*0.13,10.5,-46.2,s>0?pi/2:-pi/2,(c,W,H)=>{
      c.fillStyle="#f4f5f7"; c.fillRect(0,0,W,H);
      c.strokeStyle="#18548c"; c.lineWidth=10; c.strokeRect(8,8,W-16,H-16);
      c.fillStyle="#18548c"; c.font="bold 76px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
      ["N","C","B","南","洋","商","業","銀","行"].forEach((ch,idx)=>c.fillText(ch,W/2,H*(0.08+idx*0.103),W*0.78));
    },0.22,180,896);
  }

  // 大眾銀行 (香港) PUBLIC BANK (HONG KONG) (white fascia with red swirl emblem seen in 10_yc_yf_2022_2.jpg & OSM!)
  // Aligned cleanly to Oceanic Mansion's steeper NW segment (-38.65,-51.36)->(-50.37,-56.17), ry = pi - 0.390
  const ryOCW=pi-0.390;
  kingsSign(-43.6,-53.76,ryOCW,9.4,1.76,3.95,(c,W,H)=>{
    c.fillStyle="#f4f4f2"; c.fillRect(0,0,W,H);
    c.fillStyle="#c81622"; c.beginPath(); c.arc(W*0.14,H*0.50,H*0.28,0,Math.PI*2); c.fill();
    c.fillStyle="#f4f4f2"; c.beginPath(); c.arc(W*0.14,H*0.50,H*0.13,0,Math.PI*2); c.fill();
    c.fillStyle="#1e1e20"; c.font="bold 88px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("大眾銀行 (香港)",W*0.56,H*0.36,W*0.72);
    c.font="bold 48px sans-serif";
    c.fillText("PUBLIC BANK (HONG KONG)",W*0.56,H*0.74,W*0.72);
  },0.22,1024,220);
  box(base,shopGlow,-43.6,1.35,-53.50,8.6,2.20,0.08,ryOCW);
  box(base,shopGlass,-43.6,1.35,-53.62,8.8,2.30,0.06,ryOCW);
  // Intermediate Oceanic Mansion ground commercial glazed bays between NCB and Public Bank
  box(base,shopGlow,-32.5,1.45,-49.65,9.6,2.40,0.08,ryOC);
  box(base,shopGlass,-32.5,1.45,-49.77,9.8,2.50,0.06,ryOC);

  // =========================================================================
  // 5. YAU MAN STREET EAST FLANK REAL SHOPS & PROJECTING SIGNS (06_kings_rd_2020.jpg & OSM)
  // =========================================================================
  // Iconic projecting HK signs over Yau Man St seen in 06_kings_rd_2020.jpg ("油漆五金", "車仔麵・道骨")!
  for(const [sz,sy,sw,sh,txt,bg,fg] of [
    [-12.0,6.4,3.20,0.95,"油 漆 五 金","#f4f2ee","#78181c"],
    [ -2.0,5.2,2.45,0.78,"車 仔 麵 · 道 骨","#f2efe8","#242428"]
  ]){
    box(base,darkMetal,54.2,sy,sz,sw+0.12,sh+0.10,0.18);
    beam(base,darkMetal,[52.4,sy+sh*0.42,sz],[55.6,sy+sh*0.42,sz],0.06,0.06);
    beam(base,darkMetal,[52.4,sy-sh*0.42,sz],[55.6,sy-sh*0.42,sz],0.06,0.06);
    for(const s of [-1,1]){
      signPlate(base,sw,sh,54.2,sy,sz+s*0.11,s>0?0:pi,(c,W,H)=>{
        c.fillStyle=bg; c.fillRect(0,0,W,H);
        c.strokeStyle=fg; c.lineWidth=14; c.strokeRect(10,10,W-20,H-20);
        c.fillStyle=fg; c.font="bold 94px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
        c.fillText(txt,W/2,H*0.52,W*0.88);
      },0.22,640,200);
    }
  }
  // Real OSM-verified Yau Man Street ground shopfronts (百年粥店 #2, 凱運裝修水電工程 #14, 陽光洗衣 #30, 偉記冷氣水電工程 #30)
  for(const [sx,sz,txt,bg,fg] of [
    [52.62,-18.5,"百年粥店 · 2 祐民街","#b82824","#ffe694"],
    [52.10, -3.5,"凱運裝修水電工程 · 14","#1b4c80","#ffffff"],
    [52.20, 33.5,"陽光洗衣 SUNSHINE LAUNDRY","#247a58","#ffffff"],
    [53.30, 41.0,"偉記冷氣水電工程 · 30","#283848","#f4d878"]
  ]){
    signPlate(base,5.4,0.88,sx,3.25,sz,pi/2,(c,W,H)=>{
      c.fillStyle=bg; c.fillRect(0,0,W,H);
      c.fillStyle=fg; c.font="bold 76px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
      c.fillText(txt,W/2,H*0.52,W*0.90);
    },0.22,768,160);
    box(base,shopGlow,sx-0.12,1.45,sz,0.08,2.40,4.80);
    box(base,shopGlass,sx-0.02,1.45,sz,0.06,2.50,5.00);
  }

  // =========================================================================
  // 6. KING'S ROAD STREET FURNITURE (PEDESTRIAN RAILINGS, BUS SHELTER, LAMPS)
  // Verified in 05_fook_cheong_2018.jpg, 09_yc_yf_2022_1.jpg & 10_yc_yf_2022_2.jpg
  // =========================================================================
  const railPts=[[-46.0,-55.8],[-22.0,-47.8],[2.0,-41.8],[24.0,-37.4],[46.0,-35.2]];
  for(let i=0;i<railPts.length-1;i++){
    const [x0,z0]=railPts[i],[x1,z1]=railPts[i+1];
    const len=Math.hypot(x1-x0,z1-z0), ang=Math.atan2(z0-z1,x1-x0);
    const mx=(x0+x1)/2, mz=(z0+z1)/2;
    box(ground,darkMetal,mx,1.02,mz,len,0.055,0.055,ang);
    box(ground,darkMetal,mx,0.52,mz,len,0.04,0.04,ang);
    const nPost=Math.max(2,Math.round(len/2.2));
    for(let p=0;p<=nPost;p++){
      const t=p/nPost;
      box(ground,darkMetal,x0+(x1-x0)*t,0.52,z0+(z1-z0)*t,0.045,1.04,0.045);
    }
  }
  // King's Road bus stop shelter (verified in 10_yc_yf_2022_2.jpg in front of Fook Cheong!)
  const bsX=4.0, bsZ=-41.0, bsAng=0.21;
  box(ground,darkMetal,bsX,2.78,bsZ,8.4,0.14,1.95,bsAng);
  for(const bx of [-3.6,0.0,3.6]){
    const px=bsX+bx*Math.cos(bsAng), pz=bsZ-bx*Math.sin(bsAng);
    tube(ground,darkMetal,px,1.38,pz,0.065,2.76,0.065,8);
  }
  // Street lamp posts along King's Road & traffic signal pole at Yau Man St corner (06_kings_rd_2020.jpg)
  // Spaced cleanly clear of East Pavilion curved 3D sign!
  for(const [lx,lz] of [[-32.0,-51.2],[-6.0,-43.4],[22.0,-37.6],[41.5,-35.6]]){
    tube(ground,darkMetal,lx,4.2,lz,0.09,8.4,0.06,8);
    beam(ground,darkMetal,[lx,8.2,lz],[lx,8.45,lz-2.2],0.07,0.07);
    box(ground,arcadeLight,lx,8.38,lz-2.25,0.28,0.10,0.58);
  }
  // Corner traffic light pole at King's Road x Yau Man Street (06_kings_rd_2020.jpg)
  tube(ground,darkMetal,56.8,1.8,-31.8,0.08,3.6,0.07,8);
  box(ground,darkMetal,56.8,3.15,-31.8,0.30,0.88,0.26);
  box(ground,mat(0xd82820,.3,0,{emissive:0xff2820,emissiveIntensity:.85}),56.8,3.38,-31.95,0.16,0.16,0.05);
  box(ground,mat(0x20b858,.3,0,{emissive:0x20e068,emissiveIntensity:.85}),56.8,2.92,-31.95,0.16,0.16,0.05);

  // =========================================================================
  // 7. LIVED-IN COURTYARD HANGING LAUNDRY ACCENTS (01_courtyard_2024 & 14_yc_yf_2015_B)
  // =========================================================================
  const clothMats=[
    mat(0xe6e4de,.92,.01), mat(0x3a648c,.90,.01), mat(0xc44842,.90,.01),
    mat(0xdca84a,.90,.01), mat(0x528876,.90,.01)
  ];
  const lRng=hk.rng(19720919);
  for(const [lx,ly,lz,ry] of laundrySlots){
    const cm=clothMats[Math.floor(lRng()*clothMats.length)];
    box(body,cm,lx,ly-0.24,lz,0.42,0.54,0.04,ry);
  }

  return {
    setNight:isNight=>{
      for(const item of nightSignMats){
        item.m.emissiveIntensity=isNight?item.night:item.day;
      }
    }
  };
};
