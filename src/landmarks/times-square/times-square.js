// 時代廣場 · Times Square (1 Matheson Street, Causeway Bay, 1994; Wharf Holdings / Wong & Ouyang)
// Classic 1994–2019 architectural appearance with the domed Carillon Clock Tower, Open Piazza,
// Giant Outdoor LED TV Wall above Lane Crawford, monumental arched atrium window & circular medallion,
// triple express escalators, and twin boomerang office towers (Tower One 46F/194m & Tower Two 39F/169m).
// Local metres with heading=158.24°:
//   +Z faces 338.24° NNW straight onto Russell Street & Open Piazza (curb z ≈ +33.0 m)
//   -X faces  68.24° ENE onto Matheson Street (Clock Tower & Tower One side)
//   +X faces 248.24° WSW onto Canal Road East (Tower Two & Lane Crawford west wing)
//   -Z faces 158.24° SSE onto Sharp Street East (rear & carpark ramp)
// Footprints derived from OSM ways 294351176 (lot), 26469269 (10F podium), 294351200 (13F Food Forum),
// 294351235 (3F SW annex), 199045545 (Tower One, 194 m), 199045544 (Tower Two, 169 m),
// Hong Kong LandsD Z19 orthophoto, and 2005–2026 street/aerial photography.
window.buildTimesSquare=detail=>{
  const kit=window.makeLandmarkParts("times-square",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box,tube,beam,slab,edge,ring,body,base,roof,ground,done}=kit;

  // =========================================================================
  // 1. CALIBRATED ARCHITECTURAL PALETTE (matched to curated/01,07,11,15 & refs/24,27)
  // =========================================================================
  const graniteMain=mat(0xa69087,.74,.05);      // Signature warm rosy-taupe Hong Kong granite cladding
  const graniteMid=mat(0x947e75,.78,.04);       // Slightly deeper rosy-brown spandrel & shadow stone
  const graniteLight=mat(0xc2b1a7,.68,.05);     // Pale warm granite cornices, crown rims & trim ledges
  const graniteDark=mat(0x3a3533,.46,.12);      // Polished charcoal-brown granite (Matheson St fascia)
  const champagneStone=mat(0xc4af90,.54,.10);   // Warm champagne-gold stone fascia behind Lane Crawford
  const bronzeDark=metal(0x3e322e,.36);         // Dark cast bronze (Clock Tower columns, dome, frames)
  const bronzeGold=metal(0xcfa454,.44);         // Warm antique bronze-gold (medallion emblem, Lane Crawford)
  const signMetal=metal(0xc2b8ae,.46);          // Brushed champagne-silver/bronze 3D facade letters
  const steelMat=metal(0x9ca4ac,.36);           // Stainless steel escalators & mullions
  const aluMullion=metal(0xd2d8de,.30);         // Crisp silver-grey curtain-wall aluminum mullions
  const louverDark=mat(0x2d2c30,.82,.14);       // Recessed mechanical / refuge floor louvers
  const roofLight=mat(0xa8a9ac,.88,.02);        // Pale-grey Food Forum / podium membrane roof (ortho_z19)
  const roofWell=mat(0x52575b,.92,.02);         // Recessed tower mechanical well roof deck
  const piazzaStone=mat(0x9e837a,.82,.04);      // Warm rosy-brown Open Piazza granite paving
  const stepGranite=mat(0x7c6861,.80,.04);      // Darker flamed granite entrance steps
  const sidewalkMat=mat(0x8c8784,.92,.02);      // Causeway Bay street sidewalk paving
  const redRoadMat=mat(0x844943,.92,.02);       // Russell St distinctive red asphalt carriageway
  const asphaltMat=mat(0x46484d,.96,.01);       // Matheson / Sharp St / Canal Rd asphalt
  const yellowLine=mat(0xdab034,.84,.02);       // Pedestrian crossing & taxi bay road markings
  const ironBlack=metal(0x242629,.28);          // Cast-iron scroll street lamps & railings

  // Reflective sky-blue curtain-wall & retail glazing (consistent names across map/mapExterior/viewer!)
  const towerGlass=glass("tower_glass",0x3d6e8f,.46,194,1.8);
  const atriumGlass=glass("atrium_glass",0x467a9e,.48,55,1.6);
  const shopGlass=glass("shop_glass",0x1e2c36,.36,14,2.0);
  shopGlass.transparent=true; shopGlass.opacity=0.42;
  const canopyGlass=glass("canopy_glass",0x5d8aa4,.42,10,1.6);
  canopyGlass.transparent=true; canopyGlass.opacity=0.52;

  // Emissive / night-responsive architectural materials
  // NOTE: nightWinMat stays hidden in daytime (visible=false) so daytime sky-blue ribbon windows are spotless!
  const innerDark=mat(0x161c22,.92,.04);
  const lobbyGlow=mat(0xf2d9a8,.44,.04,{emissive:0xeec478,emissiveIntensity:0.55});
  const soffitWarm=mat(0xc9b49c,.66,.06,{emissive:0xd9a864,emissiveIntensity:0.24});
  const nightWinMat=mat(0xffe0a2,.30,.02,{emissive:0xffcc6e,emissiveIntensity:1.55});
  nightWinMat.visible=false;
  const crownGlowMat=mat(0xd8c8b8,.48,.08,{emissive:0xffe0a0,emissiveIntensity:0.0});
  const ledScreenMat=mat(0x1d4d82,.32,.06,{emissive:0x327ec8,emissiveIntensity:0.48});

  // Metric granite coursing shaders (active in mapExterior & viewer automatically via makeHKFinishes)
  hk.masonry(graniteMain,1.85,0.92,0);
  hk.masonry(graniteMid,1.85,0.92,0);
  hk.masonry(piazzaStone,1.60,1.60,1);
  hk.masonry(sidewalkMat,0.80,0.80,1);

  // =========================================================================
  // 2. EXACT OSM POLYGONS & CALIBRATED ELEVATION LEVELS (metres)
  // =========================================================================
  const Y={
    deck:0.75,         // Open Piazza raised deck above Russell/Matheson street curb (5 × 0.15 m steps)
    colTop:12.20,      // Monumental 4-column main entrance colonnade top
    lcTop:10.40,       // Lane Crawford overhang fascia top
    annexTop:14.50,    // SW 3-level carpark/service annex roof (way/294351235)
    podEast:41.50,     // Main East-Central 10F mall podium roof (way/26469269)
    podWest:53.50,     // Elevated 13F Food Forum / Cine Times West podium roof (way/294351200)
    t1Shaft0:58.00,    // Tower One lower granite pier transition to ribbon office floors
    t1RefBot:115.00,   // Tower One mid-height 30F louvered mechanical/refuge floor
    t1RefTop:120.20,
    t1Roof:182.00,     // Tower One top office floor slab
    t1Top:194.00,      // Tower One crown top (Wikipedia/OSM: 193.9 m / 46F)
    t2Shaft0:58.00,    // Tower Two lower podium transition
    t2RefBot:89.00,    // Tower Two mid-height 23F louvered mechanical/refuge floor (refs/27.jpg)
    t2RefTop:94.00,
    t2Roof:157.00,     // Tower Two top office floor slab
    t2Top:169.00,      // Tower Two crown top (Wikipedia/OSM: 168.8 m / 39F)
  };

  // Exact OSM lot & building footprints in local metres
  const POD_POLY=[
    [59.38,-0.92],[59.38,-6.12],[30.35,-33.08],[-2.92,-32.61],[-17.43,-32.41],
    [-49.21,-31.95],[-69.71,-5.35],[-69.58,10.37],[-66.71,14.36],[-50.37,14.07],
    [-47.16,9.89],[-18.84,9.44],[-13.76,15.38],[-12.78,18.57],[-11.01,21.28],
    [-8.53,23.38],[-5.78,24.66],[-1.65,30.18],[11.32,30.21],[13.74,32.91],
    [48.56,32.26],[59.72,17.36]
  ];
  const POD_WEST_POLY=[
    [-18.84,9.44],[-19.21,-10.79],[-17.03,-10.72],[-13.71,-13.87],[-14.11,-29.40],
    [-17.43,-32.41],[-2.92,-32.61],[30.35,-33.08],[59.38,-6.12],[59.38,-0.92],
    [59.72,17.36],[48.56,32.26],[13.74,32.91],[11.32,30.21],[-1.65,30.18],
    [-5.78,24.66],[-8.53,23.38],[-11.01,21.28],[-12.78,18.57],[-13.76,15.38]
  ];
  const ANNEX_POLY=[
    [30.35,-33.08],[59.38,-6.12],[59.38,-0.92],[64.76,-0.76],[70.08,-5.61],
    [70.84,-11.94],[75.27,-16.49],[75.29,-25.39],[67.63,-33.62],[52.06,-33.39]
  ];
  const T1_POLY=[
    [-69.58,10.37],[-66.71,14.36],[-50.37,14.07],[-47.16,9.89],[-47.05,-0.41],
    [-39.33,-10.53],[-19.21,-10.79],[-17.03,-10.72],[-13.71,-13.87],[-14.11,-29.40],
    [-17.43,-32.41],[-49.21,-31.95],[-69.71,-5.35]
  ];
  const T2_POLY=[
    [59.50,17.44],[59.38,-0.92],[59.38,-6.12],[30.35,-33.08],[-2.92,-32.61],
    [-6.74,-28.96],[-6.33,-13.62],[-2.56,-10.86],[21.17,-11.05],[36.12,3.39],
    [36.08,17.19],[39.16,20.99],[56.40,20.78]
  ];

  // Key landmark anchor coordinates shared with close/details.js
  // IMPORTANT: makeLandmarkParts.edge(A, B) has outward +t pointing to the RIGHT of A->B in (x, z)
  // (i.e. +X -> +Z, -X -> -Z, +Z -> -X, -Z -> +X). Verified mathematically and visually!
  const ANCHORS={
    clockPos:[-76.8, Y.deck, 23.6],    // Octagonal Clock Tower center (NE Open Piazza corner)
    mainCenterX:-33.0,                 // Centerline of 4-column Main Entrance, Medallion & Palladian Arch
    mainZ:9.66,                        // Main entrance facade plane (+Z edge e10)
    // Lane Crawford & Giant LED Screen angled wing: edge(lcA, lcB) outward +t faces (-X, +Z) into Open Piazza!
    lcA:[-14.20, 14.40],
    lcB:[-2.20, 29.40],
  };

  // =========================================================================
  // 3. TIGHTLY BOUNDED GROUND, OPEN PIAZZA, CURVED STEPS & STREETS (scenery)
  // =========================================================================
  const groundOuter=[
    [-95.0,15.5],[-97.0,26.0],[-91.5,38.8],[63.0,38.8],[67.5,27.0],
    [84.5,-21.0],[80.5,-38.8],[-53.0,-38.8],[-75.0,-9.0]
  ];
  slab(ground,sidewalkMat,groundOuter,-0.24,0.24);

  // Russell Street distinctive red asphalt carriageway along +Z (z = 33.4..38.6)
  box(ground,redRoadMat,-15.0,-0.04,36.10,152.0,0.09,4.90);
  // Matheson Street (-X), Sharp Street East (-Z), & Canal Road East (+X) asphalt aprons
  box(ground,asphaltMat,14.0,-0.04,-36.30,130.0,0.09,4.70);
  {
    const mEdge=edge([-51.5,-37.5],[-94.5,21.0]);
    mEdge.panel(ground,asphaltMat,0,-0.04,0,mEdge.w+4,0.09,5.20);
    const cEdge=edge([64.5,33.5],[82.5,-28.0]);
    cEdge.panel(ground,asphaltMat,0,-0.04,0,cEdge.w+4,0.09,5.00);
  }
  // Yellow diagonal crossing stripes at Russell St / Matheson St corner (curated/07,13,16 & refs/29.jpg!)
  for(let i=0;i<9;i++){
    box(ground,yellowLine,-89.0+i*1.15,0.015,34.40-i*0.18,0.48,0.02,4.40,0.42);
  }
  // Yellow taxi-stand sawtooth markings along Russell St Open Piazza curb (extra/04.jpg!)
  for(let tx=-66;tx<=-18;tx+=4.5){
    box(ground,yellowLine,tx,0.015,34.10,2.80,0.018,0.14,0.32);
  }

  // Raised Open Piazza Granite Deck (y = 0.0 .. 0.75 m) spanning entire lot minus outer curved corner steps!
  const piazzaPoly=[
    [-81.5,16.5],[-82.4,21.5],[-81.8,27.2],[-77.5,29.6],[11.0,29.8],
    [13.8,32.5],[48.5,32.0],[59.6,17.2],[59.3,-6.2],[30.3,-33.0],
    [-49.2,-31.9],[-69.7,-5.3]
  ];
  slab(ground,piazzaStone,piazzaPoly,0.0,Y.deck);

  // Broad Sweeping Curved Concentric Granite Entrance Steps around Russell St / Matheson St corner
  const stepCx=-70.5, stepCz=17.5;
  for(let s=0;s<5;s++){
    const hStep=(5-s)*0.15;
    const rOuter=15.6+s*0.72;
    const rInner=rOuter-0.88;
    const nSeg=far?10:22;
    const a0=0.14*pi, a1=0.92*pi;
    const arcPts=[];
    for(let i=0;i<=nSeg;i++){
      const a=a0+(a1-a0)*i/nSeg;
      arcPts.push([stepCx-Math.cos(a)*rOuter, stepCz+Math.sin(a)*rOuter]);
    }
    for(let i=nSeg;i>=0;i--){
      const a=a0+(a1-a0)*i/nSeg;
      arcPts.push([stepCx-Math.cos(a)*rInner, stepCz+Math.sin(a)*rInner]);
    }
    slab(ground,s%2===0?stepGranite:piazzaStone,arcPts,0.0,hStep);
  }
  // Straight continuous 4-step granite riser strip along Russell St edge of Open Piazza (x = -71..-10)
  for(let s=0;s<4;s++){
    const hStep=(4-s)*0.15;
    box(ground,s%2===0?stepGranite:piazzaStone,-39.5,hStep/2,29.85+s*0.58,64.0,hStep,0.62);
  }

  // =========================================================================
  // 4. RETAIL PODIUM MASSING WITH REAL CARVED ENTRANCE OPENINGS!
  // =========================================================================
  // 4a. Upper Podium Volume (y = 12.20 .. 41.50 m, full OSM way/26469269 footprint above colonnade!)
  slab(body,graniteMain,POD_POLY,Y.colTop,Y.podEast-Y.colTop);

  // 4b. Ground-to-2F Podium Base (y = 0.0 .. 12.20 m) — CARVED AROUND 3 REAL OPEN PORTALS:
  // Note: straight chord [-18.84,9.44]->[-14.20,14.40]->[-2.20,29.40]->[-1.65,30.18] keeps ground-floor
  // Lane Crawford recessed storefront 100% clear of the upper curved bay arc!
  const podLowerWest=[
    [-18.84,9.44],[-18.84,-8.20],[-47.20,-8.20],[-49.21,-31.95],
    [-17.43,-32.41],[-2.92,-32.61],[30.35,-33.08],[59.38,-6.12],[59.38,-0.92],
    [59.72,17.36],[48.56,32.26],[13.74,32.91],[11.32,30.21],[-1.65,30.18],
    [-2.20,29.40],[-14.20,14.40]
  ];
  slab(body,graniteMain,podLowerWest,0.0,Y.colTop);

  // Solid SE corner south of Matheson St covered side entrance (recessed cleanly behind z = -17.8 so portal is 100% OPEN!)
  const podLowerSE=[
    [-49.21,-31.95],[-47.20,-15.50],[-54.50,-16.80],[-59.20,-19.00]
  ];
  slab(body,graniteMain,podLowerSE,0.0,Y.colTop);

  // Upper slab over the Matheson St / NE Corner Covered Breezeway (y = 6.60 .. 12.20 m -> y=0.75..6.60 OPEN!)
  const breezewayRoof=[
    [-69.71,-5.35],[-69.58,10.37],[-66.71,14.36],[-50.37,14.07],
    [-47.16,9.89],[-47.20,-15.50],[-54.50,-16.80],[-59.20,-19.00]
  ];
  slab(body,graniteMain,breezewayRoof,6.60,Y.colTop-6.60);
  slab(base,soffitWarm,breezewayRoof,6.46,0.16);
  // Monumental round rosy-granite columns supporting the NE/Matheson breezeway (extra/03.jpg, 08.jpg!)
  for(const [cx,cz] of [[-67.6,8.6],[-64.6,12.2],[-56.8,12.2],[-50.6,10.6],[-66.0,-2.0],[-60.0,-9.8],[-52.0,-3.5]]){
    tube(base,graniteMain,cx,Y.deck+(6.60-Y.deck)/2,cz,0.88,6.60-Y.deck,0.86,far?10:20);
    tube(base,graniteDark,cx,Y.deck+0.22,cz,0.96,0.44,0.92,far?10:20);
  }
  // Inner MTR Exit A / Mall entrance wall behind the breezeway (target for spatial probe!)
  box(base,graniteMid,-48.2,3.70,-2.5,0.60,6.20,14.5);
  box(base,lobbyGlow,-48.6,3.40,-1.2,0.12,3.40,6.8);

  // 2/F Luxury Retail Corner Display Band on Tower One NE chamfer facing Open Piazza (curated/11 & extra/08,10.jpg!)
  {
    const neBay=edge([-50.37,14.07],[-47.16,9.89]); // outward faces (+X, +Z) toward Main Entrance!
    neBay.panel(base,graniteDark,0,9.20,0.18,5.0,3.60,0.28);
    neBay.panel(base,lobbyGlow,0,9.20,0.34,4.2,2.40,0.06);
    neBay.panel(base,shopGlass,0,9.20,0.39,4.3,2.50,0.06);
  }

  // 4c. Main Entrance Colonnade & Open Escalator Atrium Hall (x = -47.2..-18.8, z = -8.2..+9.7)
  box(base,soffitWarm,-33.0,Y.colTop-0.12,0.8,28.6,0.24,18.2);
  box(base,graniteLight,-47.1,Y.colTop/2,0.8,0.45,Y.colTop,17.8);
  box(base,graniteLight,-18.9,Y.colTop/2,0.8,0.45,Y.colTop,17.8);
  // Warmly lit 2/F upper atrium interior wall & G/F retail gallery at back of escalator hall (z = -7.95 m)
  box(base,graniteMid,-33.0,Y.colTop/2,-8.05,28.4,Y.colTop,0.35);
  box(base,lobbyGlow,-33.0,9.80,-7.80,16.0,3.40,0.12);
  box(base,lobbyGlow,-33.0,2.80,-7.80,18.0,3.20,0.12);
  box(base,graniteLight,-33.0,8.90,-6.90,28.0,0.45,2.40);

  // FOUR MONUMENTAL ROUND ROSY-GRANITE COLUMNS across Main Entrance Colonnade (curated/18.jpg, extra/08.jpg!)
  for(const cx of [-44.6,-37.4,-28.6,-21.4]){
    tube(base,graniteMain,cx,Y.deck+(Y.colTop-Y.deck)/2,ANCHORS.mainZ+0.15,0.92,Y.colTop-Y.deck,0.88,far?12:24);
    tube(base,graniteDark,cx,Y.deck+0.26,ANCHORS.mainZ+0.15,1.02,0.52,0.96,far?12:24);
    tube(base,graniteLight,cx,Y.colTop-0.30,ANCHORS.mainZ+0.15,1.06,0.45,1.00,far?12:24);
  }
  // Tall recessed double-height curtain wall ABOVE open ground-level escalator entry (y = 5.10 .. 12.10 m)
  box(base,shopGlass,-33.0,8.60,ANCHORS.mainZ-0.55,27.8,7.00,0.10);
  box(base,bronzeDark,-33.0,5.10,ANCHORS.mainZ-0.52,28.0,0.22,0.28);
  for(let i=0;i<=12;i++){
    box(base,aluMullion,-46.8+i*2.30,8.60,ANCHORS.mainZ-0.50,0.08,7.00,0.14);
  }
  // Split projecting granite entablature cornice on LEFT & RIGHT of the giant circular medallion
  // (so ZERO cornice clips across the medallion or its bronze TIMES SQUARE emblem — matches extra/01.jpg & curated/18.jpg!)
  for(const sx of [-42.2,-23.8]){
    box(base,graniteLight,sx,12.50,ANCHORS.mainZ+0.32,11.8,0.82,1.25);
    box(base,graniteMain, sx,13.15,ANCHORS.mainZ+0.22,12.2,0.52,1.10);
  }
  // Recessed header beam behind the medallion (z = mainZ - 0.15, completely clear behind medallion z = mainZ + 0.40!)
  box(base,graniteMain,-33.0,12.75,ANCHORS.mainZ-0.18,12.0,1.25,0.60);

  // Distant-map lightweight stand-ins for Blender sculpted elements (ZERO leakage of close/ factories!)
  if(far){
    const disc=new T.Mesh(new T.CylinderGeometry(3.20,3.20,0.75,18).rotateX(pi/2),graniteLight);
    disc.position.set(ANCHORS.mainCenterX,14.85,ANCHORS.mainZ+0.42);
    base.add(disc);
    box(base,bronzeGold,ANCHORS.mainCenterX,14.85,ANCHORS.mainZ+0.88,2.85,2.85,0.16);
    beam(base,steelMat,[ANCHORS.mainCenterX,Y.deck+0.4,7.4],[ANCHORS.mainCenterX,9.15,-6.4],6.0,0.65);
    const [cx,cy,cz]=ANCHORS.clockPos;
    tube(base,graniteMain,cx,cy+2.40,cz,2.60,4.80,2.60,8);
    tube(base,graniteLight,cx,cy+4.80,cz,2.85,0.45,2.75,8);
    tube(base,bronzeDark,cx,cy+6.45,cz,1.95,2.80,1.95,12);
    const dome=new T.Mesh(new T.SphereGeometry(1.98,12,8,0,pi*2,0,pi/2),bronzeDark);
    dome.position.set(cx,cy+7.95,cz);
    base.add(dome);
  }

  // 4d. Giant Semicircular Palladian Arched Atrium Window (x = -33.0, y = 14.5 .. 33.8 m, extra/01.jpg!)
  {
    const archX=ANCHORS.mainCenterX, archY0=14.50, archYS=25.90, archR=6.20, archZ=ANCHORS.mainZ+0.02;
    box(body,innerDark,archX,20.20,archZ-0.25,archR*2.0,11.45,0.35);
    box(body,atriumGlass,archX,20.20,archZ-0.02,archR*2.0-0.12,11.40,0.08);
    const archShape=new T.Shape();
    archShape.absarc(0,0,archR,0,pi,false);
    archShape.closePath();
    const archGeo=new T.ShapeGeometry(archShape,far?14:28);
    const archPane=new T.Mesh(archGeo,atriumGlass);
    archPane.position.set(archX,archYS,archZ+0.03);
    body.add(archPane);
    const archBack=new T.Mesh(archGeo,innerDark);
    archBack.position.set(archX,archYS,archZ-0.20);
    body.add(archBack);
    for(let i=-4;i<=4;i++) box(body,aluMullion,archX+i*1.48,20.20,archZ+0.06,0.08,11.40,0.10);
    for(let j=0;j<=8;j++) box(body,aluMullion,archX,archY0+j*1.42,archZ+0.06,archR*2.0,0.08,0.10);
    if(far){
      box(body,graniteLight,archX-archR-0.65,20.20,archZ+0.25,1.35,11.50,0.65);
      box(body,graniteLight,archX+archR+0.65,20.20,archZ+0.25,1.35,11.50,0.65);
      box(body,graniteLight,archX,archYS+archR+0.55,archZ+0.25,archR*2.2,1.20,0.65);
    }
  }

  // 4e. Elevated 13F Food Forum / Cine Times West-Central Podium (way/294351200, y = 41.5..53.5 m)
  slab(body,graniteMain,POD_WEST_POLY,Y.podEast,Y.podWest-Y.podEast);
  slab(roof,roofLight,POD_POLY,Y.podEast,0.18);
  slab(roof,roofLight,POD_WEST_POLY,Y.podWest,0.18);

  // Central Vaulted Atrium Glass Skylight nestled between Tower One & Tower Two (ortho_z19.png!)
  {
    const skyPoly=[[-44.5,8.0],[-19.5,8.0],[-19.5,-9.5],[-40.0,-9.5]];
    slab(roof,atriumGlass,skyPoly,Y.podEast+0.20,1.65);
    for(let sx=-42;sx<=-21;sx+=3.5) box(roof,aluMullion,sx,Y.podEast+1.92,-0.8,0.18,0.22,17.2);
    for(let sz=-8;sz<=7;sz+=3.0) box(roof,aluMullion,-31.5,Y.podEast+1.92,sz,24.5,0.22,0.18);
  }

  // Iconic 4-Storey Curved Sky-Blue Glass Bay Window projecting OUTWARD (-X, +Z) from upper Food Forum
  // (curated/01.jpg, 10.jpg, 11.jpg & extra/10.jpg! Cylinder theta=0 is +Z, theta=1.5*pi is -X -> 1.56*pi..2.00*pi!)
  {
    const bx=-6.8, bz=18.2, bR=8.2, bY0=36.0, bY1=49.5, bH=bY1-bY0;
    const baySegs=far?12:26;
    const aStart=1.56*pi, aLen=0.46*pi; // bulges cleanly outward toward (-X, +Z) facing Open Piazza & Clock Tower!
    const bayBack=new T.Mesh(new T.CylinderGeometry(bR-0.25,bR-0.25,bH,baySegs,1,false,aStart,aLen),innerDark);
    bayBack.position.set(bx,(bY0+bY1)/2,bz);
    body.add(bayBack);
    const bayDrum=new T.Mesh(new T.CylinderGeometry(bR,bR,bH,baySegs,1,true,aStart,aLen),atriumGlass);
    bayDrum.position.set(bx,(bY0+bY1)/2,bz);
    body.add(bayDrum);
    for(const [ry,rh,dr,rmat] of [
      [bY0-0.55,1.00,0.68,graniteLight],[bY0+3.2,0.48,0.22,graniteMid],
      [bY0+6.6,0.48,0.22,graniteMid],[bY0+10.0,0.48,0.22,graniteMid],
      [bY1+0.55,1.05,0.72,graniteLight]
    ]){
      const ringMesh=new T.Mesh(new T.CylinderGeometry(bR+dr,bR+dr,rh,baySegs,1,false,aStart-0.05,aLen+0.10),rmat);
      ringMesh.position.set(bx,ry,bz);
      body.add(ringMesh);
    }
    for(let i=0;i<=8;i++){
      const a=aStart+aLen*i/8;
      box(body,aluMullion,bx+Math.sin(a)*(bR+0.09),(bY0+bY1)/2,bz+Math.cos(a)*(bR+0.09),0.11,bH,0.16,a);
    }
  }

  // 4f. Lane Crawford Flagship Entrance & Giant Outdoor LED Screen Wing (edge(lcA, lcB) -> OUTWARD into Open Piazza!)
  {
    const lc=edge(ANCHORS.lcA,ANCHORS.lcB); // outward +t faces (-X, +Z) straight across Open Piazza!
    // Solid projecting granite podium housing for Lane Crawford & LED wall (sits cleanly against curved podium!)
    lc.panel(base,graniteMain,0,15.80,0.65,17.6,11.6,3.20);
    lc.panel(base,graniteLight,0,21.85,0.95,18.2,0.72,3.60);
    // Projecting stepped granite cornice hood separating Lane Crawford from the Giant Outdoor LED Screen!
    lc.panel(base,graniteLight,0,9.85,1.65,18.2,0.68,3.60);
    lc.panel(base,graniteMain,0,10.65,1.55,18.6,0.92,3.40);
    lc.panel(base,soffitWarm,0,9.48,1.60,17.6,0.12,3.20);
    // Recessed ground-floor Lane Crawford luxury retail glass + warm glowing interior (y = 0.75..5.10 m)
    lc.panel(base,lobbyGlow,0,2.92,0.35,14.8,4.30,0.18);
    lc.panel(base,shopGlass,0,2.92,0.70,15.2,4.35,0.10);
    for(let i=-3;i<=3;i++) lc.panel(base,bronzeDark,i*2.40,2.92,0.75,0.14,4.35,0.20);
    // Champagne-gold stone fascia for 3D "連卡佛 Lane Crawford" sign (y = 5.20..9.20 m, refs/24.jpg & extra/09.jpg!)
    lc.panel(base,champagneStone,0,7.20,0.92,15.6,3.95,0.52);
    // Giant Outdoor LED TV Screen silver-white bezel housing (y = 11.9..20.5 m, width 13.0 m × height 8.4 m!)
    lc.panel(base,mat(0xe4e2de,.42,.10),0,16.15,2.30,13.10,8.45,0.28);
    // Recessed side louver vent panel beside the LED screen (clearly seen on left of LED in refs/24.jpg & extra/09.jpg!)
    lc.panel(base,louverDark,-7.65,18.20,2.28,1.55,3.20,0.16);
    if(far){
      lc.panel(base,ledScreenMat,0,16.25,2.48,11.60,6.85,0.08);
      lc.panel(base,bronzeGold,0,7.20,1.25,10.2,1.25,0.08);
    }
  }

  // 4g. Horizontal Podium Stone Banding, Russell St West Shopfronts & Curved Street Canopy (extra/02,04.jpg!)
  ring(POD_POLY,(e,idx)=>{
    if(idx===10) return;
    const topY=(idx>=17||idx<=3)?Y.podWest:Y.podEast;
    const step=far?8.4:4.2;
    for(let y=15.0;y<topY-1.5;y+=step){
      e.panel(body,graniteMid,0,y,0.05,e.w-0.4,0.28,0.12);
    }
    e.panel(roof,graniteLight,0,topY+0.45,0.14,e.w+0.3,0.90,0.46);
  });
  // Russell St West Wing (Lane Crawford street frontage, [13.74,32.91]->[48.56,32.26], outward faces +Z!)
  {
    const rw=edge([13.74,32.91],[48.56,32.26]);
    rw.panel(base,lobbyGlow,0,2.75,0.12,32.0,4.65,0.12);
    rw.panel(base,shopGlass,0,2.75,0.30,32.5,4.75,0.08);
    for(let u=-15;u<=15;u+=3.75) rw.panel(base,graniteMain,u,2.75,0.36,0.45,4.90,0.36);
    // Projecting curved-edge glass & bronze street canopy along Russell Street (extra/02.jpg!)
    rw.panel(base,bronzeDark,0,5.30,1.55,33.2,0.18,2.80);
    rw.panel(base,canopyGlass,0,5.48,1.60,32.8,0.10,2.65);
    // Upper horizontal louver/glazing ribbons along Russell St West Wing (extra/02.jpg!)
    for(const wy of [14.5,22.5,30.5,38.5,46.5]){
      rw.panel(body,louverDark,0,wy,0.10,30.5,2.40,0.16);
      rw.panel(body,atriumGlass,0,wy,0.19,14.5,2.10,0.06);
    }
  }

  // 4h. 3-Storey SW Carpark/Service Annex (way/294351235, y = 0..14.5 m, refs/27.jpg!)
  slab(body,graniteMain,ANNEX_POLY,0.0,Y.annexTop);
  slab(roof,roofLight,ANNEX_POLY,Y.annexTop,0.16);
  ring(ANNEX_POLY,(e)=>{
    e.panel(roof,graniteLight,0,Y.annexTop+0.42,0.10,e.w+0.25,0.84,0.38);
    for(const y of [4.8,9.6]) e.panel(body,graniteMid,0,y,0.06,e.w-0.3,0.24,0.12);
  });
  // Sharp Street East Carpark Entrance Portal at exact OSM location [52.06, -33.39]
  box(base,innerDark,56.5,2.10,-33.20,7.2,4.20,1.20);
  box(base,graniteDark,56.5,4.45,-33.48,7.8,0.70,0.35);

  // =========================================================================
  // 5. TWIN BOOMERANG OFFICE TOWERS (TOWER ONE 194 m & TOWER TWO 169 m!)
  // =========================================================================
  const rngW=hk.rng(19940413);

  function buildBoomerangTower(poly,yBase,yRefBot,yRefTop,yRoof,yTop,cfg){
    slab(body,graniteMain,poly,yBase,yRoof-yBase);

    const flH=3.82;
    const winH=1.96;

    ring(poly,(e,idx)=>{
      const isCornerShort=(e.w<6.2);
      const isT1NEPier=(cfg.isT1 && (idx===0||idx===12)); // TRUE solid rosy-granite Matheson/Percival corner pier (compare-corner2019.jpg!)
      const isT1FrontGlass=(cfg.isT1 && (idx===1||idx===2)); // Glazed NE piazza wrap beside Palladian Arch (curated/11.jpg!)
      const isT1InnerGlass=(cfg.isT1 && (idx===3||idx===4));
      const isT2SWSpine=(!cfg.isT1 && idx===2); // 39.62 m SW chamfer face with iconic arched glass spine (refs/27.jpg!)
      const isT2NWCorner=(!cfg.isT1 && idx===11);

      if(!isCornerShort){
        for(const s of [-1,1]){
          e.panel(body,graniteLight,s*(e.w/2-0.42),(yBase+yRoof)/2,0.22,0.82,yRoof-yBase,0.44);
        }
      }

      // Vertical continuous curtain-wall glass spine + SEMICIRCULAR ARCHED CROWN WINDOW (refs/27.jpg!)
      if(isT2SWSpine){
        const spineW=11.4, spineY0=24.0, spineArchY=yRoof-6.6;
        e.panel(body,atriumGlass,0,(spineY0+spineArchY)/2,0.16,spineW,spineArchY-spineY0,0.12);
        const aShape=new T.Shape();
        aShape.absarc(0,0,spineW/2,0,pi,false);
        aShape.closePath();
        const aMesh=new T.Mesh(new T.ShapeGeometry(aShape,far?10:20),atriumGlass);
        aMesh.position.set(...e.pt(0,spineArchY,0.24));
        aMesh.rotation.y=e.r;
        body.add(aMesh);
        for(let u=-4.5;u<=4.5;u+=1.8) e.panel(body,aluMullion,u,(spineY0+spineArchY)/2,0.24,0.09,spineArchY-spineY0,0.10);
        e.panel(body,graniteMain,0,19.2,0.38,spineW+2.2,9.6,0.75);
      }

      if(isT1InnerGlass){
        e.panel(body,atriumGlass,0,(Y.podEast+yRoof-2)/2,0.14,e.w-1.4,yRoof-Y.podEast-2,0.12);
        const nM=Math.max(3,Math.floor(e.w/2.2));
        for(let k=0;k<=nM;k++){
          const u=-e.w/2+0.8+(e.w-1.6)*k/nM;
          e.panel(body,aluMullion,u,(Y.podEast+yRoof-2)/2,0.22,0.08,yRoof-Y.podEast-2,0.10);
        }
      }
      // Tall gleaming sky-blue glass wrap on Tower One +Z piazza corner above 2/F showcase (curated/11.jpg & compare-corner2019.jpg!)
      if(isT1FrontGlass){
        const gY0=26.0, gY1=64.0;
        e.panel(body,atriumGlass,0,(gY0+gY1)/2,0.14,e.w-2.4,gY1-gY0,0.12);
        for(let y=gY0;y<=gY1;y+=3.8) e.panel(body,aluMullion,0,y,0.22,e.w-2.4,0.12,0.10);
        const nM=Math.max(2,Math.floor((e.w-2.4)/2.4));
        for(let k=0;k<=nM;k++){
          const u=-(e.w-2.4)/2+(e.w-2.4)*k/nM;
          e.panel(body,aluMullion,u,(gY0+gY1)/2,0.22,0.08,gY1-gY0,0.10);
        }
      }

      const yStart=(isT1NEPier||isT1FrontGlass)?64.0:(isT2NWCorner?56.0:yBase+2.2);
      for(let y=yStart;y<yRoof-2.6;y+=flH){
        const inRefuge=(y>=yRefBot-1.0 && y<=yRefTop+0.4);
        if(inRefuge){
          e.panel(body,louverDark,0,y+1.4,0.10,e.w-0.8,2.90,0.22);
          continue;
        }
        if(isT1InnerGlass){
          e.panel(body,aluMullion,0,y,0.23,e.w-1.4,0.14,0.12);
          continue;
        }
        if(isCornerShort){
          if(!isT1NEPier && y>yBase+8){
            e.panel(body,towerGlass,0,y+flH*0.52,0.10,e.w*0.58,winH,0.10);
          }
          continue;
        }
        const stripW=e.w-1.6;
        if(isT2SWSpine){
          const sideW=(e.w-13.2)/2;
          for(const s of [-1,1]){
            const su=s*(11.4/2+0.6+sideW/2);
            e.panel(body,towerGlass,su,y+flH*0.52,0.10,sideW,winH,0.10);
            if(!far && rngW()<0.28) e.panel(body,nightWinMat,su+(rngW()-.5)*sideW*0.3,y+flH*0.52,0.15,sideW*0.42,winH-0.22,0.04);
          }
        }else{
          const rw=isT1NEPier?(e.w-3.6):stripW;
          e.panel(body,towerGlass,0,y+flH*0.52,0.10,rw,winH,0.10);
          if(!far){
            e.panel(body,graniteLight,0,y+0.12,0.14,e.w-0.6,0.16,0.16);
            // Night-only warm illuminated office window bays (hidden in daytime via nightWinMat.visible!)
            const nLit=Math.max(1,Math.floor(rw/8.0));
            for(let b=0;b<nLit;b++){
              if(rngW()<0.34){
                const bu=(rngW()-0.5)*(rw-3.6);
                e.panel(body,nightWinMat,bu,y+flH*0.52,0.15,3.2+rngW()*3.2,winH-0.24,0.04);
              }
            }
          }
        }
      }

      // Mid-tower dark recessed louvered mechanical/refuge floor band (set cleanly proud of SW spine to avoid z-fighting!)
      e.panel(body,louverDark,0,(yRefBot+yRefTop)/2,isT2SWSpine?0.28:0.12,e.w-0.9,yRefTop-yRefBot-0.3,0.22);
      e.panel(body,graniteLight,0,yRefBot,isT2SWSpine?0.32:0.18,e.w+0.2,0.35,0.34);
      e.panel(body,graniteLight,0,yRefTop,isT2SWSpine?0.32:0.18,e.w+0.2,0.35,0.34);

      // Tower One NE Matheson/Percival corner (-X face idx===12): solid lower granite + mechanical louvers (compare-corner2019.jpg!)
      if(cfg.isT1 && idx===12){
        for(const [ly,lw,lh] of [[11.4,4.8,3.6],[45.8,2.2,1.6],[54.8,2.2,4.6]]){
          e.panel(body,louverDark,1.2,ly,0.08,lw,lh,0.18);
          if(!far){
            for(let sl=ly-lh/2+0.35;sl<ly+lh/2-0.15;sl+=0.42){
              e.panel(body,bronzeDark,1.2,sl,0.18,lw-0.12,0.12,0.08);
            }
          }
        }
        if(far){
          e.panel(base,signMetal,0,19.4,0.18,13.0,1.5,0.18);
          e.panel(base,signMetal,0,30.2,0.18,3.2,16.5,0.18);
        }
      }
      // Tower One +Z piazza corner (idx===1): dark-bronze 2/F luxury boutique fascia + upper framed showcase recess (curated/11.jpg!)
      if(cfg.isT1 && idx===1){
        e.panel(base,graniteDark,0,9.40,0.16,13.8,3.20,0.24);
        e.panel(base,lobbyGlow,0,9.40,0.30,11.6,1.65,0.06);
        e.panel(base,shopGlass,0,9.40,0.35,11.8,1.75,0.06);
        e.panel(base,bronzeDark,0,18.80,0.18,10.2,9.80,0.28);
        e.panel(base,champagneStone,0,18.80,0.34,9.4,9.00,0.08);
      }

      // SIGNATURE CROWN FRAME & VERTICAL FIN PARAPET COLLAR (ortho_z19.png!)
      const cH=yTop-yRoof;
      const cMid=yRoof+cH/2;
      e.panel(roof,graniteMain,0,yRoof+2.8,0.05,e.w+0.15,5.6,0.85);
      e.panel(roof,louverDark,0,yRoof+4.4,0.18,e.w-1.2,1.8,0.22);
      e.panel(roof,graniteLight,0,yTop-0.55,0.24,e.w+0.55,1.10,1.05);
      e.panel(roof,crownGlowMat,0,yTop-1.35,0.58,e.w+0.50,0.62,0.42);
      e.panel(roof,graniteLight,0,yRoof+5.85,0.22,e.w+0.45,0.72,0.92);
      e.panel(roof,louverDark,0,yRoof+8.6,-0.35,e.w-0.4,5.4,0.45);
      const finSpacing=far?4.2:2.25;
      const nFins=Math.max(2,Math.round(e.w/finSpacing));
      for(let fi=0;fi<=nFins;fi++){
        const u=-e.w/2+(e.w*fi)/nFins;
        e.panel(roof,graniteLight,u,yRoof+8.65,0.26,0.46,6.10,0.92);
      }
      e.panel(roof,graniteMain,0,cMid-5.95,0.18,e.w+0.35,0.42,0.36);
    });

    const wellY=yRoof+2.40;
    slab(roof,roofWell,poly,wellY-0.30,0.40);
    for(const [fx,fz] of cfg.fans){
      box(roof,graniteLight,fx,wellY+2.10,fz,4.4,4.2,4.4);
      tube(roof,louverDark,fx,wellY+4.25,fz,1.65,0.55,1.65,far?10:18);
      tube(roof,aluMullion,fx,wellY+4.45,fz,1.82,0.32,1.82,far?10:18);
    }
    for(const [px,pz,pw,pd,ph] of cfg.penthouses){
      box(roof,graniteMain,px,wellY+ph/2,pz,pw,ph,pd);
      box(roof,graniteLight,px,wellY+ph+0.15,pz,pw+0.3,0.30,pd+0.3);
    }
    if(!far){
      const solarMat=mat(0x1f3652,.32,.26);
      for(const [sx,sz,sw,sd,ry] of cfg.solar){
        box(roof,solarMat,sx,wellY+1.35,sz,sw,0.12,sd,ry);
      }
    }
  }

  buildBoomerangTower(T1_POLY,Y.podEast,Y.t1RefBot,Y.t1RefTop,Y.t1Roof,Y.t1Top,{
    isT1:true,
    fans:[[-54.5,-6.5],[-51.5,-13.0],[-46.0,-18.5],[-36.5,-22.5]],
    penthouses:[[-58.0,4.5,11.5,9.5,5.8],[-27.0,-21.5,14.5,9.5,5.2]],
    solar:[[-58.5,5.0,9.5,6.5,0.0],[-25.5,-21.5,11.0,6.0,0.0]],
  });

  buildBoomerangTower(T2_POLY,Y.podWest,Y.t2RefBot,Y.t2RefTop,Y.t2Roof,Y.t2Top,{
    isT1:false,
    fans:[[27.0,-19.5],[34.5,-15.5],[42.5,-8.5]],
    penthouses:[[47.5,8.5,11.5,10.5,5.6],[11.0,-21.8,14.5,9.5,5.0]],
    solar:[[47.5,9.0,9.0,7.5,0.0],[10.5,-21.8,11.5,6.0,0.0]],
  });

  // =========================================================================
  // 6. CLOSE-UP DETAILS & BLENDER 5.2 SCULPTED ASSETS (mapExterior & viewer ONLY!)
  // =========================================================================
  let closeHooks=null;
  if(!far&&window.timesSquareDetails){
    closeHooks=window.timesSquareDetails(kit,{
      Y,ANCHORS,
      graniteMain,graniteMid,graniteLight,graniteDark,champagneStone,
      bronzeDark,bronzeGold,signMetal,steelMat,aluMullion,louverDark,
      piazzaStone,stepGranite,ironBlack,lobbyGlow,soffitWarm,
      atriumGlass,shopGlass,ledScreenMat,innerDark
    });
  }

  root.userData.tick=()=>{
    if(closeHooks&&closeHooks.tick) closeHooks.tick();
  };

  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.15:1.0;
    nightWinMat.visible=isNight;
    crownGlowMat.emissiveIntensity=isNight?3.20:0.0;
    lobbyGlow.emissiveIntensity=isNight?1.55:0.55;
    soffitWarm.emissiveIntensity=isNight?1.05:0.24;
    ledScreenMat.emissiveIntensity=isNight?1.35:0.48;
    if(closeHooks&&closeHooks.setNight) closeHooks.setNight(isNight);
  };

  // =========================================================================
  // 7. CURATED VIEWER CAMERA PRESETS (8 views matching landmark.json!)
  // =========================================================================
  return done({
    orbit:    {target:[-8,82,2],       theta:-0.74, phi:1.08, span:232, frameWidth:260},
    piazza:   {target:[-46,21,16],     theta:-0.84, phi:1.38, distance:78, fieldOfView:50},
    entrance: {target:[-33.0,16.5,9.5],theta:0.06,  phi:1.44, distance:34, fieldOfView:48},
    tvwall:   {target:[-8.5,12.5,21.5],theta:-0.82, phi:1.45, distance:34, fieldOfView:48},
    matheson: {target:[-64.0,6.8,-11.5],theta:-1.06,phi:1.46, distance:30, fieldOfView:48},
    west:     {target:[22,92,-14],     theta:2.38,  phi:1.25, distance:256, fieldOfView:48},
    crowns:   {target:[-4,158,-8],     theta:-0.45, phi:0.64, span:160, frameWidth:190},
    night:    {target:[-16,92,8],      theta:-0.76, phi:1.22, distance:292, fieldOfView:48,
               lightScale:[0.22,0.28,0.22], exposure:1.28,
               note:"銅鑼灣時代廣場夜景 · 雙塔冠頂燈帶、大電視幕牆與鐘樓露天廣場示意"}
  });
};
