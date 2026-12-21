// 朗豪坊 · Langham Place (8 Argyle Street & 555 Shanghai Street, Mong Kok, 2004; Jerde Partnership + Wong & Ouyang)
// Local metres with heading = 169.05°, origin [114.168383, 22.318216]:
//   +Z faces 349.05° NNW (Argyle Street — 8 Argyle Street main entrance, Happy Man corner plaza, Office Tower)
//   -Z faces 169.05° SSE (Shantung Street — south retail wing & cooling-tower roof deck)
//   -X faces  79.05° ENE (Portland Street — faceted Brazilian granite prow & 9-storey Grand Atrium glass curtain wall)
//   +X faces 259.05° WSW (Shanghai Street canyon, twin glass skybridges & Site B Cordis, Hong Kong / Mongkok Complex)
// Footprints derived from OSM ways 65259283 (Office Tower), 1049552289-94 (crown tiers), 102411832 (Shopping Mall),
// 102438025 (Mongkok Complex), 185564131 (Cordis Hong Kong), 102438022 & 185564136 (twin skybridges),
// LandsD Z19 orthophoto, and 2006-2025 Wikimedia Commons exterior & aerial photography.
window.buildLanghamPlace=detail=>{
  const kit=window.makeLandmarkParts("langham-place",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box,tube,beam,slab,body,base,roof,ground,done}=kit;

  // =========================================================================
  // 1. CALIBRATED ARCHITECTURAL MATERIALS
  // =========================================================================
  // Office Tower: luminous cool steel-blue reflective glass, dark slate-blue crown caps, grey louvered mechanical bands
  const officeGlass=glass("office_glass",0x356484,.58,255,1.8);
  const officeSpandrel=metal(0x3a4d5c,.34);
  const officeCrownCap=metal(0x3b4d5d,.32);
  const officeLouver=mat(0x6d7276,.62,.28);
  const officeColumn=metal(0xc5cbd0,.42);
  const darkMetal=metal(0x282e34,.28);
  const crownMetal=metal(0x7d8a96,.38);

  // Shopping Mall: warm yellow-beige fissured Brazilian granite, 9-storey green-blue atrium glazing, silver vault
  const brazilGranite=mat(0xc8b28d,.84,.04);
  const graniteDark=mat(0x9a8465,.86,.04);
  const mallVaultMat=metal(0x9aa3ab,.38);
  const pergolaWhite=mat(0xdce0e3,.64,.12);
  const atriumGlass=glass("atrium_glass",0x2d646b,.52,82,2.1);
  if(!far){ atriumGlass.transparent=true; atriumGlass.opacity=0.48; }
  const shopGlass=glass("shop_glass",0x1c313d,.46,16,2.2);
  if(!far){ shopGlass.transparent=true; shopGlass.opacity=0.44; }
  const skybridgeGlass=glass("skybridge_glass",0x467988,.50,24,1.9);
  if(!far){ skybridgeGlass.transparent=true; skybridgeGlass.opacity=0.46; }

  // Cordis, Hong Kong & Mongkok Complex: crisp silver-white bands, blue-green hotel glazing, limestone lobby
  const cordisWhite=mat(0xd7dce0,.58,.14);
  const cordisSilver=metal(0xbac2c8,.42);
  const cordisPodiumStone=mat(0xa8abb0,.78,.06);
  const cordisMarble=mat(0xd6ccbc,.70,.05);
  const cordisGlass=glass("cordis_glass",0x225663,.48,170,2.0);
  const lobbyGlass=glass("cordis_lobby_glass",0x2f5f68,.46,16,2.2);
  if(!far){ lobbyGlass.transparent=true; lobbyGlass.opacity=0.40; }
  const poolWater=mat(0x2aa8d6,.16,.12,{emissive:0x0f5c78,emissiveIntensity:0.25});

  // Ground, street & roofs
  const plazaBrick=mat(0x9d9083,.92,.02);
  const sidewalkMat=mat(0x8c8d90,.94,.01);
  const roadAsphalt=mat(0x42464b,.96,.01);
  const curbMat=mat(0xb2b4b8,.88,.02);
  const roofDeck=mat(0x63686d,.90,.04);
  const wellDark=mat(0x3a3f44,.92,.04);
  const yellowLine=mat(0xd9a830,.86,.02);
  const whiteLine=mat(0xdcdedf,.84,.02);
  const bronzeSculpt=metal(0x4a382c,.38);
  const goldMonogram=metal(0xc9a86b,.44);
  const whiteMonogram=mat(0xe8e4dc,.55,.08);

  // Emissive architectural / night materials (modulated dynamically in setPreviewView)
  const towerDomeGlow=mat(0x3a6480,.26,.16,{emissive:0xffa738,emissiveIntensity:0.10});
  const cordisDomeGlow=mat(0x3a6480,.26,.16,{emissive:0xffa738,emissiveIntensity:0.10});
  const crownRimGlow=mat(0x7c868e,.32,.22,{emissive:0xffb240,emissiveIntensity:0.0});
  const cordisNightBand=mat(0xc8cfd4,.42,.20,{emissive:0xffb648,emissiveIntensity:0.0});
  const officeNightWin=mat(0x264863,.35,.15,{emissive:0xffe0a6,emissiveIntensity:0.0});
  const warmShopGlow=mat(0xf2ddae,.46,0,{emissive:0xf0c170,emissiveIntensity:0.48});
  const atriumGlow=mat(0xc7e6f0,.40,0,{emissive:0x66c2de,emissiveIntensity:0.24});
  const xpressLed=mat(0xe6f2ff,.30,0,{emissive:0x52d4ff,emissiveIntensity:0.35});
  const uplightGlow=mat(0xfff0cc,.40,0,{emissive:0xffcb66,emissiveIntensity:0.18});

  // Procedural metric masonry courses on stone & plaza surfaces (close-up & viewer only via hk.masonry)
  hk.masonry(brazilGranite,2.6,1.15,0);
  hk.masonry(graniteDark,2.4,1.10,0);
  hk.masonry(cordisPodiumStone,2.8,1.30,0);
  hk.masonry(cordisMarble,1.6,1.20,1);
  hk.masonry(plazaBrick,0.9,0.9,1);
  hk.masonry(sidewalkMat,1.0,1.0,1);

  // Subtle architectural glass floor-band shader on the 59-storey Office Tower glass
  if(!far){
    hk.shader(officeGlass,"lp-office-curtain-v2",`
      float fl = fract(hkPos.y / 3.72);
      float spandrel = 1.0 - smoothstep(0.0, 0.20, fl) * (1.0 - smoothstep(0.86, 1.0, fl));
      float mull = 1.0 - smoothstep(0.0, 0.08, abs(fract((hkPos.x + hkPos.z) / 1.65) - 0.5) * 2.0);
      outgoingLight *= mix(1.0, 0.68, spandrel * 0.78) * (1.0 - 0.14 * mull);
    `);
    hk.shader(cordisGlass,"lp-cordis-curtain-v1",`
      float fl = fract(hkPos.y / 2.95);
      float band = 1.0 - smoothstep(0.0, 0.28, fl) * (1.0 - smoothstep(0.82, 1.0, fl));
      float mull = 1.0 - smoothstep(0.0, 0.12, abs(fract((hkPos.x + hkPos.z) / 2.15) - 0.5) * 2.0);
      outgoingLight = mix(outgoingLight, vec3(0.76, 0.80, 0.84), band * 0.52);
      outgoingLight *= (1.0 - 0.22 * mull);
    `);
  }

  // Helper: build a stadium prism (2 circular end drums + connecting rectangular tangent core)
  function stadium(g,m,ax,az,bx,bz,r,y0,y1,segs=far?16:32){
    const h=y1-y0, ym=(y0+y1)/2;
    tube(g,m,ax,ym,az,r,h,r,segs);
    tube(g,m,bx,ym,bz,r,h,r,segs);
    const dx=bx-ax, dz=bz-az, len=Math.hypot(dx,dz);
    if(len>0.05){
      const ang=Math.atan2(dx,dz);
      box(g,m,(ax+bx)/2,ym,(az+bz)/2,r*2,h,len,ang);
    }
  }

  // Helper: thin projecting ring collar around a stadium perimeter (architectural spandrel/cornice trim)
  function stadiumBand(g,m,ax,az,bx,bz,r,y,h,segs=far?16:32){
    stadium(g,m,ax,az,bx,bz,r,y-h/2,y+h/2,segs);
  }

  // =========================================================================
  // 2. TIGHTLY BOUNDED GROUND PLAZA & SHANGHAI STREET (scenery)
  // =========================================================================
  // Site A sidewalk & corner plaza (respecting SE tenement notch at X[-48.2..-30.5], Z[-94..-76.2])
  const siteAGround=[
    [-48.0, 89.2], [ 0.4, 89.2], [ 0.4,-93.6], [-30.6,-93.6],
    [-30.6,-76.2], [-48.0,-76.2]
  ];
  slab(ground,plazaBrick,siteAGround,-0.22,0.22);

  // Shanghai Street asphalt carriageway running N-S right between Site A & Site B (X = -0.2 .. +15.8)
  box(ground,roadAsphalt,7.8,-0.10,-2.2,16.0,0.20,183.0);
  box(ground,curbMat,-0.25,0.04,-2.2,0.26,0.08,183.0);
  box(ground,curbMat,15.85,0.04,12.5,0.26,0.08,118.0);
  // Double yellow no-stopping lines & dashed central lane divider along Shanghai St
  box(ground,yellowLine,0.35,0.01,-2.2,0.12,0.015,180.0);
  box(ground,yellowLine,0.62,0.01,-2.2,0.12,0.015,180.0);
  box(ground,yellowLine,15.10,0.01,12.5,0.12,0.015,116.0);
  box(ground,yellowLine,15.37,0.01,12.5,0.12,0.015,116.0);
  for(let z=-86;z<=84;z+=7.5){
    box(ground,whiteLine,7.8,0.01,z,0.16,0.015,3.2);
  }
  // Pedestrian zebra crossing on Shanghai St south of Cordis main lobby (Z ≈ -40)
  for(let x=1.4;x<=14.2;x+=1.35){
    box(ground,whiteLine,x,0.012,-40.2,0.58,0.016,3.2);
  }

  // Site B sidewalk & plaza (Cordis Hong Kong + Mongkok Complex)
  const siteBGround=[
    [15.8, 71.0], [47.2, 71.0], [47.2,-46.2], [15.8,-46.2]
  ];
  slab(ground,sidewalkMat,siteBGround,-0.22,0.22);

  // Argyle Street northern kerb edge strip in front of Office Tower & Happy Man plaza
  box(ground,curbMat,-23.8,0.04,89.15,48.6,0.08,0.28);
  box(ground,roadAsphalt,-23.8,-0.10,91.2,48.6,0.20,3.8);
  box(ground,yellowLine,-23.8,0.01,89.65,48.2,0.015,0.14);

  // =========================================================================
  // 3. LANGHAM PLACE OFFICE TOWER (59 storeys, 255.1 m, OSM way/65259283 & 1049552289-94)
  // =========================================================================
  // Exact 45° diagonal spine stations from OSM fit:
  //   S0 (SE highest dome drum): (-35.30, 53.59), R = 10.85 m -> h = 245.5 m + dome to 255.1 m
  //   S1 (crown step 1):         (-27.81, 60.93), R = 10.72 m -> h = 240.0 m
  //   S2 (crown step 2):         (-20.32, 68.27), R = 10.72 m -> h = 231.0 m
  //   S3 (NW outer drum):        (-12.83, 75.60), R = 10.72 m -> h = 221.5 m
  // Flanking cheek stadiums (parallel 45°):
  //   NE cheek (Argyle/Portland): (-41.21, 65.76) <-> (-25.70, 82.02), R = 5.42 m -> y = 16.2 .. 212.0 m (cantilevers over corner main entrance!)
  //   SW cheek (Shanghai/Mall):   (-23.07, 47.91) <-> ( -7.30, 63.15), R = 5.62 m -> y =  0.0 .. 212.0 m
  const OT={
    s0:[-35.30,53.59], s1:[-27.81,60.93], s2:[-20.32,68.27], s3:[-12.83,75.60],
    neA:[-41.21,65.76], neB:[-25.70,82.02],
    swA:[-23.07,47.91], swB:[-7.30,63.15],
    rMain:10.85, rStep:10.72, rNE:5.42, rSW:5.62,
    ref1:[62.0,70.0], ref2:[166.0,174.0],
    hCheek:228.0, hS3:235.0, hS2:240.0, hS1:244.5, hS0:246.5, hDomeTop:255.1
  };
  const segT=far?16:36;

  // Main diagonal spine shaft (continuous up to S3 = 221.5 m, then cascading diagonally up to S0 = 245.5 m)
  // Lower zone (y = 16.5..77.0), mid zone (84.0..155.0), upper zone (162.0..221.5)
  // Note: ground..16.5 m is recessed slightly inside the monumental cylindrical perimeter columns!
  stadium(body,officeGlass,...OT.s0,...OT.s3,OT.rMain-0.95,0.0,16.5,segT);
  stadium(body,officeGlass,...OT.s0,...OT.s3,OT.rMain,16.5,OT.ref1[0],segT);
  stadium(body,officeGlass,...OT.s0,...OT.s3,OT.rMain,OT.ref1[1],OT.ref2[0],segT);
  stadium(body,officeGlass,...OT.s0,...OT.s3,OT.rMain,OT.ref2[1],OT.hS3,segT);

  // Two grey louvered refuge/mechanical drums along main spine (visible in 01_tower_skyline.jpg & 03_tower_2016_02.jpg!)
  stadium(body,officeLouver,...OT.s0,...OT.s3,OT.rMain-0.18,OT.ref1[0],OT.ref1[1],segT);
  stadium(body,officeLouver,...OT.s0,...OT.s3,OT.rMain-0.18,OT.ref2[0],OT.ref2[1],segT);
  // Crisp dark metallic cornice collars framing both mechanical bands
  for(const y of [16.5,OT.ref1[0],OT.ref1[1],OT.ref2[0],OT.ref2[1]]){
    stadiumBand(body,officeSpandrel,...OT.s0,...OT.s3,OT.rMain+0.16,y,0.55,segT);
  }

  // Stepped diagonal crown cascade (y = 221.5 -> 231.0 -> 240.0 -> 245.5 m)
  stadium(roof,officeGlass,...OT.s0,...OT.s2,OT.rStep,OT.hS3,OT.hS2,segT);
  stadium(roof,officeGlass,...OT.s0,...OT.s1,OT.rStep,OT.hS2,OT.hS1,segT);
  tube(roof,officeGlass,OT.s0[0],(OT.hS1+OT.hS0)/2,OT.s0[1],OT.rMain,OT.hS0-OT.hS1,OT.rMain,segT);

  // Stepped crown slate-blue glass caps & sleek metallic parapet collars + night-glowing rim strips
  // (Real tower stepped crowns have dark slate-blue glass/metal roofs, NOT white discs — 01_tower_skyline.jpg!)
  stadiumBand(roof,officeCrownCap,...OT.s0,...OT.s3,OT.rMain+0.12,OT.hS3-0.25,0.60,segT);
  stadiumBand(roof,officeCrownCap,...OT.s0,...OT.s2,OT.rStep+0.12,OT.hS2-0.25,0.60,segT);
  stadiumBand(roof,officeCrownCap,...OT.s0,...OT.s1,OT.rStep+0.12,OT.hS1-0.25,0.60,segT);
  // Subtle dark slate horizontal louver bands wrapping upper crown drum (235..246.5 m, visible in 01_tower_skyline.jpg!)
  for(const yC of [237.2,239.0,242.0,243.8,245.5]){
    const stEnd=yC<240?OT.s2:(yC<244.5?OT.s1:OT.s0);
    stadiumBand(roof,officeSpandrel,...OT.s0,...stEnd,OT.rStep+0.16,yC,0.28,segT);
  }
  stadiumBand(roof,crownRimGlow,...OT.s0,...OT.s2,OT.rStep+0.24,OT.hS2-0.75,0.34,segT);
  stadiumBand(roof,crownRimGlow,...OT.s0,...OT.s1,OT.rStep+0.24,OT.hS1-0.65,0.34,segT);
  tube(roof,crownRimGlow,OT.s0[0],OT.hS0-0.55,OT.s0[1],OT.rMain+0.26,0.38,OT.rMain+0.26,segT);

  // Two flanking diagonal cheek stadiums (NE facing Argyle/Portland, SW facing Shanghai St)
  // Both split by the two open structural V-brace refuge sky-notches (y=77..84 and y=155..162)!
  // Note: NE cheek starts at y=16.2 m so the 3-storey Argyle/Portland corner main entrance opens beneath it!
  for(const [ax,az,bx,bz,r,isNE] of [
    [...OT.neA,...OT.neB,OT.rNE,true],
    [...OT.swA,...OT.swB,OT.rSW,false]
  ]){
    if(!isNE) stadium(body,officeGlass,ax,az,bx,bz,r-0.6,0.0,16.2,far?12:24);
    stadium(body,officeGlass,ax,az,bx,bz,r,16.2,OT.ref1[0],far?12:24);
    stadium(body,officeGlass,ax,az,bx,bz,r,OT.ref1[1],OT.ref2[0],far?12:24);
    stadium(body,officeGlass,ax,az,bx,bz,r,OT.ref2[1],OT.hCheek,far?12:24);
    // Recessed mechanical core + iconic open white/silver V-braced structural trusses inside both sky-notches!
    for(const [y0,y1] of [OT.ref1,OT.ref2]){
      stadium(body,darkMetal,ax,az,bx,bz,r-2.3,y0,y1,far?10:16);
      stadiumBand(body,officeSpandrel,ax,az,bx,bz,r+0.12,y0,0.45,far?12:24);
      stadiumBand(body,officeSpandrel,ax,az,bx,bz,r+0.12,y1,0.45,far?12:24);
      // Exposed cylindrical perimeter columns + diagonal V-bracing trusses (matches 01_tower_skyline.jpg!)
      const mx=(ax+bx)/2, mz=(az+bz)/2;
      const nx=isNE?-0.707:0.707, nz=isNE?0.707:-0.707;
      const pA=[ax+nx*(r-0.85),y0,az+nz*(r-0.85)];
      const pM=[mx+nx*(r-0.85),y1,mz+nz*(r-0.85)];
      const pB=[bx+nx*(r-0.85),y0,bz+nz*(r-0.85)];
      const pA2=[ax+nx*(r-0.85),y1,az+nz*(r-0.85)];
      const pB2=[bx+nx*(r-0.85),y1,bz+nz*(r-0.85)];
      tube(body,officeColumn,pA[0],(y0+y1)/2,pA[2],0.56,y1-y0,0.56,far?8:14);
      tube(body,officeColumn,pB[0],(y0+y1)/2,pB[2],0.56,y1-y0,0.56,far?8:14);
      beam(body,officeColumn,pA,pM,0.52,0.52);
      beam(body,officeColumn,pB,pM,0.52,0.52);
      if(!far){
        beam(body,officeColumn,pA2,[mx+nx*(r-0.85),y0,mz+nz*(r-0.85)],0.42,0.42);
        beam(body,officeColumn,pB2,[mx+nx*(r-0.85),y0,mz+nz*(r-0.85)],0.42,0.42);
      }
    }
    // Cheek top roof slate-blue parapet collar (matches dark glass-clad crown in 01_tower_skyline.jpg)
    stadiumBand(roof,officeCrownCap,ax,az,bx,bz,r+0.12,OT.hCheek-0.25,0.58,far?12:24);
  }

  // Horizontal architectural stainless accent rings every 4 floors along the cylindrical drums (02_tower_office.jpg)
  const ringStep=far?29.6:14.8;
  for(let y=24;y<OT.hS3-2;y+=ringStep){
    if((y>OT.ref1[0]-2&&y<OT.ref1[1]+2)||(y>OT.ref2[0]-2&&y<OT.ref2[1]+2)) continue;
    stadiumBand(body,officeSpandrel,...OT.s0,...OT.s3,OT.rMain+0.12,y,0.28,far?14:28);
  }

  // Office Tower Iconic Illuminated Glass Dome ("Glass Hat", y = 245.0 .. 256.6 m)
  // Inner oblate dome shell (blue glass by day, warm glowing golden amber at night!)
  const domeGeo=new T.SphereGeometry(1,far?16:36,far?10:18,0,pi*2,0,pi/2);
  const domeMesh=new T.Mesh(domeGeo,towerDomeGlow);
  domeMesh.position.set(OT.s0[0],OT.hS0-0.1,OT.s0[1]);
  domeMesh.scale.set(OT.rMain-0.24,9.55,OT.rMain-0.24);
  roof.add(domeMesh);
  if(far){
    // Simplified exterior dome collar & spire for distant map budget
    tube(roof,crownMetal,OT.s0[0],OT.hS0,OT.s0[1],OT.rMain+0.25,0.85,OT.rMain+0.25,16);
    tube(roof,crownMetal,OT.s0[0],OT.hS0+10.5,OT.s0[1],0.16,2.1,0.04,8);
  }

  // Office Tower Base: Monumental Cylindrical Satin-Silver Mega-Columns & Recessed Corner Main Entrance
  // Visible in 02_tower_office.jpg, 06_argyle_shanghai_2025.jpg, 08_portland_argyle_2021.jpg, 19_entrance_2019.jpg!
  // Columns around NW drum (Argyle / Shanghai St corner)
  for(let k=0;k<7;k++){
    const a=-0.35+k*0.48;
    const cx=OT.s3[0]+(OT.rMain-0.35)*Math.cos(a);
    const cz=OT.s3[1]+(OT.rMain-0.35)*Math.sin(a);
    tube(base,officeColumn,cx,8.25,cz,0.86,16.5,0.86,far?10:18);
  }
  // Columns framing the soaring NE corner main entrance plaza (Argyle St / Portland St, behind Happy Man!)
  // Two giant cylindrical columns directly flanking the recessed entrance (08_portland_argyle_2021.jpg!)
  tube(base,officeColumn,-44.10,8.25,68.20,0.92,16.5,0.92,far?10:18);
  tube(base,officeColumn,-27.95,8.25,84.10,0.92,16.5,0.92,far?10:18);
  tube(base,officeColumn,-44.50,8.25,60.50,0.86,16.5,0.86,far?10:18);
  tube(base,officeColumn,-22.50,8.25,84.60,0.86,16.5,0.86,far?10:18);
  // Overhanging curved dark-framed glass drum canopy above the NE corner entrance (y=16.0..20.5)
  stadiumBand(base,darkMetal,...OT.neA,...OT.neB,OT.rNE+0.25,16.25,0.75,far?12:24);
  // Recessed 45° chamfered corner main entrance vestibule & open 12 m deep lobby (y=0..16.2 m)
  // Diagonal line connecting (-42.2, 67.2) to (-27.0, 82.4), center (-34.6, 74.8), facing NE (-X,+Z, rotY = -pi/4)!
  const entRot=-pi/4;
  // Upper recessed glass facade above main entrance portal (y = 4.6 .. 16.2 m)
  box(base,shopGlass,-34.6,10.4,74.8,19.8,11.6,0.30,entRot);
  // Recessed lobby interior floor, illuminated ceiling & deep rear atrium lobby wall (for spatial probe!)
  box(base,plazaBrick,-31.0,0.06,71.2,11.0,0.12,11.5,entRot);
  box(base,warmShopGlow,-31.0,4.55,71.2,10.5,0.12,11.0,entRot);
  box(base,mat(0x3a3630,.72,.08),-27.4,2.35,67.6,10.8,4.70,0.35,entRot); // rear mall lobby wall ~10.2 m inside!
  // Flanking illuminated flagship retail glazed bays left & right of open central portal (7.6 m clear opening!)
  box(base,shopGlass,-39.5,2.30,69.9,6.0,4.6,0.28,entRot);
  box(base,warmShopGlow,-38.2,2.20,68.6,5.2,4.0,0.20,entRot);
  box(base,shopGlass,-29.7,2.30,79.7,6.0,4.6,0.28,entRot);
  box(base,warmShopGlow,-28.4,2.20,78.4,5.2,4.0,0.20,entRot);
  // Sleek stainless portal header fascia ("亞皆老街8號 朗豪坊 LANGHAM PLACE 8 Argyle Street")
  box(base,cordisSilver,-34.6,4.65,74.8,20.2,0.72,0.52,entRot);
  // Dark metallic horizontal louver hoods between columns along NW curved base (02_tower_office.jpg)
  for(const yL of [5.4,10.8,15.6]){
    tube(base,darkMetal,OT.s3[0],yL,OT.s3[1],OT.rMain-0.25,1.15,OT.rMain-0.25,far?14:28);
  }

  // =========================================================================
  // 4. LANGHAM PLACE SHOPPING MALL (15 storeys, ~83 m vault peak, OSM way/102411832)
  // =========================================================================
  // 4A. Lower Ground-to-L4 Faceted Yellow-Beige Brazilian Granite Prow & Retail Arcade (y = 0 .. 15.5 m)
  //     Covers Z = -76.5 .. +44.0, stepping inward on ground floor (y=0..5.0) beneath canted granite overhang!
  // Core retail body behind recessed shopfronts
  box(body,graniteDark,-23.5,2.60,-16.0,27.0,5.20,118.0);
  // Recessed glazed shopfronts along Portland St (-X = -37.2) & Shanghai St (+X = -9.4)
  box(base,shopGlass,-37.3,2.50,15.0,0.24,4.80,56.0);
  box(base,warmShopGlow,-36.4,2.40,15.0,0.18,4.20,54.0);
  box(base,shopGlass,-9.2,2.50,18.0,0.24,4.80,50.0);
  box(base,warmShopGlow,-10.1,2.40,18.0,0.18,4.20,48.0);
  // Sculptural overhanging Brazilian granite podium band (y = 5.0 .. 15.2 m)
  // Matches 07_portland_nelson_2025.jpg, 12_cordis_sign_2025.jpg & 22_shanghai_sign.jpg!
  const podiumMidPoly=[
    [-43.9,-76.5], [-43.9,-9.8], [-38.6,-6.5], [-38.6,43.2],
    [-8.4,43.2], [-8.4,-6.5], [-2.8,-9.8], [-2.8,-76.5]
  ];
  slab(body,brazilGranite,podiumMidPoly,5.0,10.2);
  // Angular faceted canted stone prow accents jutting out over Portland St & Shanghai St!
  box(body,brazilGranite,-39.5,9.8,18.0,2.6,8.2,48.0);
  box(body,brazilGranite,-8.0,9.8,19.5,2.4,8.2,44.0);

  // 4B. Southern Monolithic Sculptural Brazilian Granite Cube ("The Spiral & Cinema Box", Z = -76.5 .. -7.5)
  //     Rises cleanly from y = 15.0 to y = 71.2 m (sealing flush beneath the vaulted roof canopy!)
  box(body,brazilGranite,-23.4,43.1,-42.0,41.1,56.2,69.0);
  // Subtle chamfered corner buttresses & stepped granite pilasters along Portland St (-X) & Shanghai St (+X)
  box(body,brazilGranite,-44.15,43.1,-14.0,0.65,55.6,13.5);
  box(body,brazilGranite,-44.15,43.1,-69.5,0.65,55.6,14.0);
  box(body,graniteDark,-44.05,43.1,-42.0,0.35,55.6,42.0);
  box(body,brazilGranite,-2.65,43.1,-42.0,0.65,55.2,65.0);
  // Crisp slender bronze architectural shadow-reveal joints on granite cube
  for(const zSlot of [-62.2,-21.2]){
    box(body,darkMetal,-44.28,43.2,zSlot,0.28,55.2,0.48);
    box(body,darkMetal,-2.40,43.2,zSlot,0.28,55.2,0.48);
  }
  // Stepped South Shantung Street Wing (Z = -92.2 .. -76.5, X = -30.2 .. -2.7, respecting SE tenement notch!)
  box(body,brazilGranite,-16.45,27.0,-84.35,27.46,54.0,15.7);
  box(body,roofDeck,-16.45,54.15,-84.35,26.6,0.30,14.8);
  box(body,graniteDark,-16.45,54.7,-92.0,27.5,1.2,0.55);
  box(body,graniteDark,-30.0,54.7,-84.35,0.55,1.2,15.7);
  box(body,graniteDark,-2.9,54.7,-84.35,0.55,1.2,15.7);

  // 4C. Northern/Central 9-Storey Transparent Glass Grand Atrium Curtain Wall (Z = -7.5 .. +43.5, y = 15.0 .. 76.5 m)
  //     Visible in 10_cordis_day_rgb.jpg, 15_birdview.jpg, 07_portland_nelson_2025.jpg, 20_exterior_hk.jpg!
  //     Both Portland St (-X = -37.1) and Shanghai St (+X = -9.0) sides are soaring glass curtain walls!
  box(body,atriumGlass,-37.1,46.0,18.0,0.32,61.5,51.0);
  box(body,atriumGlass,-9.0,46.0,18.0,0.32,61.5,51.0);
  // North atrium closing glass wall meeting Office Tower (Z = +43.5)
  box(body,atriumGlass,-23.05,46.0,43.5,28.1,61.5,0.32);
  // Iconic projecting cantilevered angular glass bay on Portland St atrium wall (07_portland_nelson_2025.jpg!)
  // Framed cleanly with matching silver-steel mullions instead of heavy black bars!
  box(body,atriumGlass,-39.5,45.0,24.5,4.8,34.0,18.5);
  for(const yF of [28.0,36.5,45.0,53.5,62.0]){
    box(body,officeColumn,-39.5,yF,24.5,5.0,0.32,18.8);
  }
  for(const zF of [15.2,21.4,27.6,33.8]){
    box(body,officeColumn,-41.95,45.0,zF,0.32,34.2,0.32);
  }

  // Exposed structural silver-steel space-frame vertical columns & horizontal mullions on Grand Atrium curtain walls
  const atrCols=far?6:12;
  for(let i=0;i<=atrCols;i++){
    const z=-7.2+i*(50.4/atrCols);
    box(body,officeColumn,-37.35,46.0,z,0.48,61.5,0.42);
    box(body,officeColumn,-8.75,46.0,z,0.48,61.5,0.42);
  }
  const atrRows=far?5:10;
  for(let j=0;j<=atrRows;j++){
    const y=16.0+j*(60.0/atrRows);
    box(body,officeColumn,-37.35,y,18.0,0.42,0.34,51.2);
    box(body,officeColumn,-8.75,y,18.0,0.42,0.34,51.2);
  }

  // Interior atrium core floor & recessed "Digital Sky" atrium cavity (visible through transparent glass!)
  box(body,mat(0x2a333c,.82,.08),-23.05,15.2,18.0,27.5,0.60,50.0);
  box(body,atriumGlow,-23.05,74.2,18.0,26.0,0.45,48.0); // Digital Sky glowing ceiling under vault!

  // 4D. Mall Roof Vault & Recessed 5x2 Cooling-Tower Well (y = 67.5 .. 83.1 m)
  // Dark recessed plant well deck on south cube + 10 circular cooling towers (5 rows x 2 cols, matches ortho_z19.png!)
  box(roof,wellDark,-23.5,69.6,-41.5,22.0,0.50,56.5);
  for(let row=0;row<5;row++){
    const tz=-64.0+row*11.2;
    for(const tx of [-28.5,-18.5]){
      tube(roof,mat(0x888f96,.68,.16),tx,71.8,tz,3.6,3.8,3.6,far?10:18);
      tube(roof,darkMetal,tx,73.75,tz,2.8,0.35,2.8,far?10:18);
    }
  }
  if(far){
    // Lightweight arched vault approximation for distant map budget
    box(roof,mallVaultMat,-23.5,77.0,15.0,37.0,2.4,59.0);
    box(roof,pergolaWhite,-23.5,74.5,-42.0,36.5,1.8,56.0);
  }

  // =========================================================================
  // 5. TWIN GLASS SKYBRIDGES CROSSING SHANGHAI STREET (OSM ways 102438022 & 185564136)
  //    South bridge: Z = -0.70, North bridge: Z = +22.04
  //    Spanning X = -9.0 (Mall L4) -> X = +19.5 (Cordis Hotel / Mongkok Complex L4)
  //    Soffit at y = 11.10 m (clear vehicular passage underneath!), deck at y = 12.00 m, roof at y = 18.10 m.
  // =========================================================================
  const BRIDGES=[-0.70,22.04];
  for(const bz of BRIDGES){
    const spanX=28.8, cx=5.2;
    // Lower structural bridge box deck & ceiling roof slab
    box(body,cordisSilver,cx,11.55,bz,spanX,0.92,5.65);
    box(body,mat(0x555b62,.82,.10),cx,11.08,bz,spanX,0.12,5.10); // dark soffit underside (12_cordis_sign_2025.jpg!)
    box(body,cordisWhite,cx,17.85,bz,spanX,0.62,6.65);
    // Warm marble walkway deck & interior ceiling strip
    box(body,cordisMarble,cx,12.05,bz,spanX-0.4,0.12,5.10);
    box(body,warmShopGlow,cx,17.48,bz,spanX-1.0,0.08,3.20);
    // Splayed outward-leaning full-height glass walls on both North & South flanks
    for(const s of [-1,1]){
      const wall=new T.Mesh(new T.BoxGeometry(spanX-0.3,5.55,0.10),skybridgeGlass);
      wall.position.set(cx,14.80,bz+s*3.02);
      wall.rotation.x=-s*0.082; // outward splay matching 13_skybridge_2021.jpg & lpSkybridgeRib!
      body.add(wall);
    }
    if(far){
      // Lightweight vertical mullions for distant map
      for(let i=0;i<=8;i++){
        const mx=-8.4+i*(spanX-1.4)/8;
        box(body,cordisWhite,mx,14.80,bz-3.05,0.22,5.65,0.22);
        box(body,cordisWhite,mx,14.80,bz+3.05,0.22,5.65,0.22);
      }
    }
  }

  // =========================================================================
  // 6. CORDIS, HONG KONG (42 storeys, ~171 m) & MONGKOK COMPLEX PODIUM (OSM ways 102438025 & 185564131)
  // =========================================================================
  // 6A. Mongkok Complex North Podium (557 Shanghai St, Z = +36.2 .. +69.3, y = 0 .. 21.5 m)
  box(body,cordisPodiumStone,31.5,10.75,52.75,27.6,21.5,33.1);
  // Architectural recessed minibus-terminus / community-hall bays on Mongkok Complex Shanghai St (-X) & Argyle (+Z) facades
  for(const zBay of [42.0,51.5,61.0]){
    box(body,darkMetal,17.64,3.4,zBay,0.22,5.6,6.8);
    box(body,cordisGlass,17.64,13.5,zBay,0.22,6.4,6.4);
  }
  for(const xBay of [23.0,31.5,40.0]){
    box(body,cordisGlass,xBay,13.5,69.36,6.0,6.4,0.22);
    box(body,darkMetal,xBay,3.4,69.36,6.0,5.6,0.22);
  }
  box(body,roofDeck,31.5,21.62,52.75,26.6,0.24,32.0);
  // Perimeter parapet & rooftop garden terrace planters (visible in ortho_z19.png!)
  box(body,cordisWhite,17.95,22.2,52.75,0.50,1.20,33.1);
  box(body,cordisWhite,45.05,22.2,52.75,0.50,1.20,33.1);
  box(body,cordisWhite,31.5,22.2,69.05,27.6,1.20,0.50);
  // Red-roofed garden pavilion on Mongkok Complex terrace (clearly visible in ortho_z19.png & 18_cordis_from_office.jpg!)
  box(body,mat(0xa82e28,.72,.08),24.2,23.8,44.5,6.8,1.1,7.4);
  box(body,mat(0x466d3c,.92,.01),34.5,22.1,57.0,14.5,0.55,18.0);

  // 6B. Cordis Hotel Podium (Z = -44.4 .. +36.2, y = 0 .. 38.0 m)
  // West/Rear Hotel Podium Massing (X = +26.0 .. +45.35, y = 0 .. 40.5 m, matches 10_cordis_day_rgb.jpg!)
  box(body,cordisPodiumStone,35.65,20.25,-4.1,19.3,40.5,80.4);
  // Iconic 3-row x 7-column recessed architectural stone-framed grid windows on Cordis West podium (10_cordis_day_rgb.jpg!)
  for(let r=0;r<3;r++){
    const wy=12.0+r*8.6;
    for(let c=0;c<7;c++){
      const wz=-33.0+c*10.4;
      box(body,cordisGlass,45.38,wy,wz,0.24,5.4,6.4);
      box(body,cordisWhite,45.44,wy-2.85,wz,0.34,0.42,6.8);
    }
  }
  box(body,cordisSilver,45.42,35.5,-4.1,0.30,1.25,80.4);
  // Lush green-bordered rooftop garden deck atop west podium setback (y = 40.6 m, 10_cordis_day_rgb.jpg!)
  box(body,mat(0x3e8842,.88,.02),40.8,41.0,-3.0,7.8,0.85,54.0);
  box(body,cordisMarble,40.5,40.75,-3.0,5.2,0.55,48.0);

  // East/Shanghai Street 3-Storey Spider-Glazed Hotel Entrance Lobby Pavilion (Z = -44.0 .. -16.5, y = 0 .. 14.2 m)
  // Matches 11_cordis_shanghai_2022.jpg & 12_cordis_sign_2025.jpg!
  box(base,lobbyGlass,19.65,7.0,-30.2,0.28,13.8,26.8);
  box(base,cordisMarble,23.2,0.12,-30.2,7.2,0.24,26.8); // lobby floor
  box(base,warmShopGlow,23.2,13.6,-30.2,6.8,0.16,25.6); // bright lobby ceiling
  box(base,cordisMarble,26.4,7.0,-30.2,0.45,13.8,26.8); // warm marble rear lobby wall
  // Overhanging steel-ribbed glass entrance canopy (y = 14.2 m, 11_cordis_shanghai_2022.jpg!)
  box(base,cordisSilver,18.6,14.25,-30.2,4.4,0.58,27.8);
  // Corner limestone/marble piers framing the spider-glazed lobby (where 555 Shanghai St plaque mounts!)
  box(base,cordisMarble,19.4,7.0,-16.8,1.55,14.0,2.2);
  box(base,cordisMarble,19.4,7.0,-43.4,1.55,14.0,2.2);

  // East/Shanghai Street Mid-Podium Horizontal Cantilevered Galleries & Silver Cladding Fascia (Z = -16.5 .. +36.2, y = 0 .. 38.0 m)
  // Matches 18_cordis_from_office.jpg!
  box(body,cordisPodiumStone,22.2,6.0,9.8,8.8,12.0,52.5);
  // Recessed 5-storey glazed gallery above skybridges (y = 14 .. 29.5 m) with horizontal white cantilevered shelves!
  box(body,cordisGlass,21.5,21.8,9.8,7.2,15.6,50.5);
  for(const ys of [14.6,17.8,21.0,24.2,27.4,30.0]){
    box(body,cordisWhite,20.2,ys,9.8,4.6,0.44,51.8);
  }
  // Cylindrical corner silver columns along the terraced podium gallery (18_cordis_from_office.jpg!)
  for(const zc of [-14.2,-4.0,8.5,20.5,33.5]){
    tube(body,officeColumn,18.6,22.0,zc,0.72,16.5,0.72,far?8:16);
  }
  // Sleek rounded-corner silver aluminium podium fascia band (y = 30.0 .. 38.4 m, where 3D CORDIS HOTEL sign sits!)
  box(body,cordisSilver,22.6,34.2,9.8,9.6,8.4,52.4);
  tube(body,cordisSilver,22.6,34.2,35.6,4.8,8.4,4.8,far?12:24);
  // Twin dark horizontal mechanical louver stripes wrapping the silver podium fascia (18_cordis_from_office.jpg!)
  box(body,darkMetal,17.75,35.6,9.8,0.18,1.15,52.2);
  box(body,darkMetal,17.75,32.2,9.8,0.18,0.75,52.2);

  // 6C. Cordis 42-Storey Hotel Tower Shaft (y = 38.0 .. 162.0 m, OSM way/185564131)
  //     Main N-S rounded-end shaft (X = 20.1..37.1, Z = -22.5..+30.3) + North semicircular drum (29.63, +30.30, R=6.8)
  //     + Diagonal 45° South-West wing joining Mid-East drum (21.79, -22.32) to SW-corner cylindrical drum (39.14, -37.81, R=6.32)
  const CD={
    nDrum:[29.63,30.30], rNorth:7.45,
    midE:[21.79,-22.32], rMidE:5.05,
    swDrum:[39.14,-37.81], rSW:6.32,
    yBase:38.0, yMidRef:94.0, yTop:162.0, yDomeBase:165.0
  };
  // Main N-S slab & rounded North end drum
  box(body,cordisGlass,28.6,100.0,3.9,16.8,124.0,52.8);
  tube(body,cordisGlass,CD.nDrum[0],100.0,CD.nDrum[1],CD.rNorth,124.0,CD.rNorth,far?14:32);
  // Diagonal South-West wing + matching cylindrical corner dome drum (rises to y=165.0 m!)
  stadium(body,cordisGlass,...CD.midE,...CD.swDrum,CD.rSW-0.25,CD.yBase,CD.yTop,far?14:28);
  tube(body,cordisGlass,CD.swDrum[0],(CD.yBase+CD.yDomeBase)/2,CD.swDrum[1],CD.rSW,CD.yDomeBase-CD.yBase,CD.rSW,far?14:32);

  // Iconic crisp white-silver horizontal spandrel bands & vertical silver piers on Cordis tower (10_cordis_day_rgb.jpg!)
  const cdBandStep=far?12.4:6.2;
  for(let y=CD.yBase+1.5;y<=CD.yTop;y+=cdBandStep){
    const isRef=Math.abs(y-CD.yMidRef)<3.2;
    const bh=isRef?1.65:0.65;
    box(body,cordisWhite,28.6,y,3.9,17.25,bh,53.2);
    tube(body,cordisWhite,CD.nDrum[0],y,CD.nDrum[1],CD.rNorth+0.22,bh,CD.rNorth+0.22,far?14:28);
    tube(body,cordisWhite,CD.swDrum[0],y,CD.swDrum[1],CD.rSW+0.22,bh,CD.rSW+0.22,far?14:28);
  }
  // Vertical satin-silver structural mullions framing East & West hotel facades
  for(let z=-18;z<=28;z+=4.6){
    box(body,cordisSilver,20.08,100.0,z,0.34,124.0,0.44);
    box(body,cordisSilver,37.12,100.0,z,0.34,124.0,0.44);
  }
  // Parapet crown ring & white rooftop deck on Cordis (y = 162.0 m)
  box(roof,cordisWhite,28.6,CD.yTop+0.4,3.9,17.4,1.35,53.4);
  tube(roof,cordisWhite,CD.nDrum[0],CD.yTop+0.4,CD.nDrum[1],CD.rNorth+0.28,1.35,CD.rNorth+0.28,far?14:28);
  // Open-air cyan rooftop swimming pool deck (clearly visible in LandsD orthophoto!)
  box(roof,cordisMarble,28.8,CD.yTop+0.85,11.0,14.0,0.45,34.0);
  box(roof,poolWater,29.1,CD.yTop+1.12,13.5,6.8,0.18,22.0);

  // Night golden accent bands spaced every 4 floors on Cordis rounded ends (matches Langham.jpg dusk photo!)
  for(let y=46;y<160;y+=12.4){
    tube(body,cordisNightBand,CD.nDrum[0],y,CD.nDrum[1],CD.rNorth+0.32,0.38,CD.rNorth+0.32,far?12:24);
    tube(body,cordisNightBand,CD.swDrum[0],y,CD.swDrum[1],CD.rSW+0.32,0.38,CD.rSW+0.32,far?12:24);
  }

  // Cordis SW-corner miniature illuminated glass dome core (y = 165.0 .. 171.0 m)
  const cDome=new T.Mesh(domeGeo,cordisDomeGlow);
  cDome.position.set(CD.swDrum[0],CD.yDomeBase,CD.swDrum[1]);
  cDome.scale.set(CD.rSW-0.22,5.85,CD.rSW-0.22);
  roof.add(cDome);
  if(far){
    // Lightweight oval sky-frame ring for distant map budget
    box(roof,cordisSilver,29.6,CD.yTop+6.4,6.0,19.0,0.85,56.0);
    tube(roof,cordisSilver,CD.swDrum[0],CD.yDomeBase,CD.swDrum[1],CD.rSW+0.22,0.65,CD.rSW+0.22,12);
  }

  // =========================================================================
  // 7. CLOSE-UP DETAILS & ALL 6 BLENDER SCULPTED ASSETS (mapExterior & viewer ONLY!)
  // =========================================================================
  let nightRefs=null;
  if(!far&&window.langhamPlaceDetails){
    nightRefs=window.langhamPlaceDetails(kit,{
      OT,CD,BRIDGES,
      officeGlass,officeSpandrel,officeLouver,officeColumn,darkMetal,crownMetal,
      brazilGranite,graniteDark,mallVaultMat,pergolaWhite,atriumGlass,shopGlass,skybridgeGlass,
      cordisWhite,cordisSilver,cordisPodiumStone,cordisMarble,cordisGlass,lobbyGlass,poolWater,
      plazaBrick,sidewalkMat,roadAsphalt,curbMat,roofDeck,bronzeSculpt,goldMonogram,whiteMonogram,
      towerDomeGlow,cordisDomeGlow,crownRimGlow,cordisNightBand,officeNightWin,
      warmShopGlow,atriumGlow,xpressLed,uplightGlow
    });
  }

  // Dynamic view hook: lowers daytime sky reflection at night & ignites glowing glass domes + Mong Kok neon!
  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.13:1.0;
    towerDomeGlow.emissiveIntensity=isNight?2.85:0.10;
    cordisDomeGlow.emissiveIntensity=isNight?2.65:0.10;
    crownRimGlow.emissiveIntensity=isNight?2.60:0.0;
    cordisNightBand.emissiveIntensity=isNight?2.15:0.0;
    officeNightWin.emissiveIntensity=isNight?1.85:0.0;
    warmShopGlow.emissiveIntensity=isNight?1.55:0.48;
    atriumGlow.emissiveIntensity=isNight?1.45:0.24;
    xpressLed.emissiveIntensity=isNight?2.25:0.35;
    uplightGlow.emissiveIntensity=isNight?2.10:0.18;
    if(nightRefs&&nightRefs.setNight) nightRefs.setNight(isNight);
  };

  // =========================================================================
  // 8. CAMERA VIEWS (matching landmark.json views list)
  // =========================================================================
  return done({
    orbit:     {target:[-4,126,6],       theta:0.56,  phi:1.16, span:292, frameWidth:290},
    argyle:    {target:[-35.0,9.5,75.5], theta:-0.72, phi:1.47, distance:31,  fieldOfView:48,
                note:"亞皆老街 8 號正門廣場 · 美國藝術家 Larry Bell 創作九米銅雕《快樂人》（Happy Man / Sumer #26）"},
    crown:     {target:[-28.0,224,60.0], theta:0.78,  phi:1.22, distance:96,  fieldOfView:44},
    atrium:    {target:[-26.0,42.0,8.0], theta:-1.44, phi:1.36, distance:122, fieldOfView:48},
    skybridge: {target:[6.0,15.5,10.0],  theta:0.08,  phi:1.45, distance:48,  fieldOfView:50},
    cordis:    {target:[26.0,86.0,-4.0], theta:1.24,  phi:1.26, distance:238, fieldOfView:48},
    roofs:     {target:[-4.0,96.0,-2.0], theta:-0.44, phi:0.54, span:268, frameWidth:275},
    night:     {target:[-6.0,128.0,8.0], theta:0.62,  phi:1.22, distance:345, fieldOfView:48,
                lightScale:[0.22,0.28,0.24], exposure:1.26,
                note:"朗豪坊旺角夜色 · 辦公大樓與康得思酒店發光玻璃圓頂、通天電梯中庭及上海街雙天橋"}
  });
};
