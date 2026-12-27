// 時代廣場 · Times Square (1 Matheson Street, Causeway Bay, 1994; Wharf Holdings / Wong & Ouyang)
// Verified 2021–2026 permanent architectural appearance: warm speckled rose-beige banded granite podium
// & twin boomerang office towers (Tower One 46F/194m & Tower Two 39F/169m with recessed metallic bronze
// louvers, flush granite crowns, 5 semicircular-arched glass features & Tower Two SW stepped stone wing +
// deep L-shaped recessed glass corner), NE Open Piazza wraparound 3-facet frameless LED clock monolith
// topped with 3D navy-blue interlocking armillary-sphere sculpture (2021–2026), monumental 4-column
// entrance colonnade, enlarged circular medallion & Palladian arched window, carved 16m-deep open 2/F
// atrium behind clear-glass escalators, open Lane Crawford + right-hand 食通天 mall passage, flush
// Matheson St granite portal, carved 7.5m-deep Canal Rd East CARPARK EXIT tunnel, coarse granite MTR
// Exit A pier, glossy fluted NW Tiffany & Co. flagship, natural broadleaf street trees, and feathered
// dark-map street edges.
// Local metres with heading=158.24°:
//   +Z faces 338.24° NNW straight onto Russell Street & Open Piazza (curb z ≈ +33.3 m)
//   -X faces  68.24° ENE onto Matheson Street (NE corner sculpture & Tower One side)
//   +X faces 248.24° WSW onto Canal Road East (Tower Two & NW Tiffany / carpark exit)
//   -Z faces 158.24° SSE onto Sharp Street East (articulated rear podium & carpark entrance)
window.buildTimesSquare=detail=>{
  const kit=window.makeLandmarkParts("times-square",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box,tube,beam,slab,edge,ring,body,base,roof,ground,done}=kit;
  const atlas=hk.atlas;

  // =========================================================================
  // 1. CALIBRATED ARCHITECTURAL PALETTE (2021–2026 dated photos)
  //    Upgraded with custom metric GLSL shaders in close/materials.js!
  // =========================================================================
  const graniteMain=mat(0xb49a90,.54,.06);       // Speckled warm rosy-beige Hong Kong granite cladding
  const graniteMid=mat(0x9c847a,.58,.06);        // Deeper rose-taupe granite spandrels & shadow bands
  const graniteLight=mat(0xcbbaa8,.48,.06);      // Pale warm buff-pink granite cornices, trims & arch frames
  const creamPlinth=mat(0xd8cbbd,.52,.06);       // Matheson/Sharp SE pale cream-limestone ground plinth (16.jpg)
  const colGranite=mat(0xaa9388,.22,.12);        // Polished glossy rose-brown entrance columns (04/06.jpg)
  const mtrGranite=mat(0x887d75,.28,.12);        // Coarse-grained polished grey-brown granite (MTR Exit A, 19.jpg)
  const graniteDark=mat(0x62666c,.22,.16);       // Polished speckled medium-dark grey granite (Matheson portal, 17.jpg)
  const champagneStone=mat(0xc2aa96,.48,.08);    // Warm rose-champagne stone fascia behind Lane Crawford / Gucci
  const bronzeDark=metal(0x3a322e,.34);          // Dark anodized architectural bronze frames & mullions
  const bronzeGold=mat(0xd8a642,.26,.78);        // Sculpted antique burnished bronze-gold (medallion emblem, 04/06/07.jpg)
  const silverSign=mat(0xe0ded8,.16,.88);        // Mirror champagne-silver 3D signage (Lane Crawford, Matheson)
  const tiffanySilver=mat(0xf6f8fa,.12,.86,{emissive:0xd4e2e4,emissiveIntensity:0.18}); // Bright mirror-silver TIFFANY & CO. (05/14.jpg!)
  const antiqueBronze=mat(0x52463d,.32,.76);     // Restrained dark bronze 3D signage (NE/SW Times Square, MTR plaques)
  const steelMat=mat(0xa4acb4,.28,.76);          // Brushed stainless steel escalators & frames
  const chromeTrim=mat(0xd0d6dc,.16,.88);        // Mirror-chrome G/F entrance soffit fascia strip (04/06.jpg)
  const aluMullion=metal(0x525860,.36);          // Sleek dark slate-silver curtain-wall mullions (NOT stark white!)
  const louverDark=mat(0x766454,.34,.62);        // Warm anodized bronze-brown slatted metallic louvers (NEVER dead black!)
  const louverSilver=mat(0x969aa0,.36,.64);      // Fine anodized silver-grey louver grille (left of Giant LED, 04/07.jpg)
  const roofLight=mat(0x9e9fa2,.88,.02);         // Weathered pale-grey podium membrane roof
  const roofWell=mat(0x52575b,.92,.02);          // Recessed tower mechanical well roof deck
  const piazzaStone=mat(0x9a7e74,.74,.04);       // Warm rosy-brown Open Piazza granite paving (10.jpg)
  const stepGranite=mat(0x74625b,.70,.04);       // Darker flamed granite entrance steps & planter walls
  const sidewalkMat=mat(far?0x22303a:0x866d64,.90,.02); // Reddish-brown interlocking brick sidewalk (feathered in close)
  const redRoadMat=mat(far?0x3a2a30:0x784440,.92,.02);  // Russell St dusty terracotta-red asphalt (03/06.jpg)
  const asphaltMat=mat(far?0x1b2832:0x3c3e42,.95,.01);  // Matheson / Sharp / Canal worn dark asphalt
  const pebbleMat=mat(0xdee0e2,.78,.04);         // Textured white river-pebble bed at MTR Exit A (19.jpg)
  const roadYellowMat=mat(0xdcb032,.80,.02,{side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}); // Crisp HK crossing paint
  const ironBlack=metal(0x282b2f,.28);           // Cast-iron scroll street lamps & sleek dark frames
  const monolithCharcoal=mat(0x2a2d32,.56,.16);  // Corner LED monolith slim charcoal plinth & rim (12.jpg)
  const sculptureBlue=mat(0x13305e,.20,.82);     // Deep glossy navy-blue armillary sculpture (01/03/12.jpg)
  const turquoiseGlass=mat(0x1c7870,.14,.22);    // NW corner deep glossy translucent fluted Tiffany glass (05.jpg)
  const frostedGlass=mat(0xc0c6ca,.24,.18);      // Pale silver-grey frosted horizontal glass bands above TV (04/07.jpg)

  // Architectural glazing:
  // - towerGlass / atriumGlass: upgraded to dark-mullioned high-gloss reflective curtain glass in close/materials.js!
  // - arcadeGlass: semi-transparent reflective colonnade curtain wall letting warm golden atrium glow through (04/06.jpg!)
  // - shopGlass / balustradeGlass: crystal-clear low-opacity transparent glazing with ZERO baked fake skyscrapers!
  const towerGlass=far?glass("tower_glass",0x3f7090,.48,194,1.8):mat(0x284e66,.12,.38);
  const atriumGlass=far?glass("atrium_glass",0x487c9e,.50,55,1.6):mat(0x224458,.10,.42);
  const arcadeGlass=far?atriumGlass:new T.MeshStandardMaterial({
    color:0x162e38,roughness:0.06,metalness:0.42,transparent:true,opacity:0.54,depthWrite:false,side:T.DoubleSide
  });
  const shopGlass=new T.MeshStandardMaterial({
    color:0x9eb8c2,roughness:0.05,metalness:0.26,transparent:true,opacity:0.22,depthWrite:false,side:T.DoubleSide
  });
  const balustradeGlass=new T.MeshStandardMaterial({
    color:0xd2e4e0,roughness:0.05,metalness:0.14,transparent:true,opacity:0.24,depthWrite:false,side:T.DoubleSide
  });
  const canopyGlass=new T.MeshStandardMaterial({
    color:0x4a6c7e,roughness:0.14,metalness:0.24,transparent:true,opacity:0.46,depthWrite:false
  });

  // Emissive / night-responsive architectural materials
  const innerDark=mat(0x24282e,.86,.06);
  const tunnelWall=mat(0x4a4d50,.82,.04);
  const ceilingWhite=mat(0xefeae0,.54,.02,{emissive:0xe6d2a6,emissiveIntensity:0.24});
  const lobbyGlow=mat(0xffe8b6,.32,.02,{emissive:0xffcf78,emissiveIntensity:0.86});
  const shopInterior=mat(0xf4e2be,.44,.02,{emissive:0xf0cc88,emissiveIntensity:0.56});
  const soffitWarm=mat(0xd8c0a0,.56,.04,{emissive:0xeab86e,emissiveIntensity:0.36});
  const nightWinMat=mat(0xffe0a2,.30,.02,{emissive:0xffcc6e,emissiveIntensity:1.55});
  nightWinMat.visible=false;
  const crownGlowMat=mat(0xd8c8b8,.48,.08,{emissive:0xffe0a0,emissiveIntensity:0.0});
  const ledScreenMat=mat(0x2478b8,.28,.06,{emissive:0x3894d8,emissiveIntensity:0.52});

  // =========================================================================
  // 2. EXACT OSM POLYGONS & CALIBRATED ELEVATION LEVELS (metres)
  // =========================================================================
  const Y={
    deck:0.75,         // Open Piazza raised deck above Russell/Matheson street curb (5 × 0.15 m steps)
    colTop:12.20,      // Monumental 4-column main entrance colonnade top
    lcTop:10.40,       // Lane Crawford overhang fascia top
    annexTop:11.80,    // Clean sleek SW granite terrace podium below Tower Two SW signs (way/294351235, 18.jpg!)
    podEast:41.50,     // Main East-Central 10F mall podium roof (way/26469269)
    podWest:53.50,     // Elevated 13F Food Forum / Cine Times West podium roof (way/294351200)
    t1RefBot:116.50,   // Tower One mid-height 30F recessed mechanical/refuge louver band (15.jpg)
    t1RefTop:119.30,
    t1Roof:186.20,     // Tower One top office floor slab (below flush granite crown parapet)
    t1Top:194.00,      // Tower One crown top (193.9 m / 46F)
    t2RefBot:92.00,    // Tower Two mid-height 23F recessed mechanical/refuge louver band (18.jpg)
    t2RefTop:94.80,
    t2Roof:161.20,     // Tower Two top office floor slab (below flush granite crown parapet)
    t2Top:169.00,      // Tower Two crown top (168.8 m / 39F)
  };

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
  const ANCHORS={
    sculpturePos:[-76.8, Y.deck, 23.6], // NE Open Piazza 2021–2026 LED Clock Monolith + 3D Navy Armillary Sculpture
    mainCenterX:-33.0,                  // Centerline of 4-column Main Entrance, Enlarged Medallion & Palladian Arch
    mainZ:9.66,                         // Main entrance facade plane (+Z edge)
    lcA:[-14.20, 14.40],                // Lane Crawford & Giant LED Screen angled wing (outward faces -X, +Z)
    lcB:[-2.20, 29.40],
  };

  // =========================================================================
  // 3. GROUND, OPEN PIAZZA, CURVED STEPS & FEATHERED SURROUNDING STREETS
  // =========================================================================
  const sidewalkPoly=[
    [-87.8,14.8],[-89.2,26.8],[-85.8,33.34],[63.0,33.34],
    [77.6,-15.5],[77.0,-34.55],[-50.4,-34.55]
  ];
  if(far){
    // Distant map: ultra-thin basemap-matched dark base apron (ZERO thick protruding cut-slab edge!)
    const farLot=[
      [-83.5,16.0],[-84.5,24.8],[-81.0,33.6],[60.8,33.6],[64.5,21.5],
      [75.4,-21.2],[70.2,-33.8],[-49.8,-33.8],[-71.2,-7.0]
    ];
    slab(ground,asphaltMat,farLot,-0.02,0.03);
    box(ground,redRoadMat,-14.0,0.00,34.4,140.0,0.02,2.2);
  }else{
    // Close mapExterior & viewer: flat disjoint brick sidewalk & asphalt quads with feathered outer edge shader!
    const groundQuad=(m,poly,y,order=-0.2)=>{
      const pts=poly.map(([x,z])=>new T.Vector2(x,z));
      const verts=[];
      for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts,[])){
        verts.push(poly[c][0],y,poly[c][1], poly[b][0],y,poly[b][1], poly[a][0],y,poly[a][1]);
      }
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(verts,3));
      g.computeVertexNormals();
      const mesh=new T.Mesh(g,m);
      mesh.receiveShadow=true;
      mesh.userData.quiet="studio_only_road_extension";
      mesh.renderOrder=order;
      ground.add(mesh);
    };
    groundQuad(sidewalkMat,sidewalkPoly,0.0,-0.2);
    // Russell St dusty terracotta-red asphalt carriageway (z = 33.34 .. 39.4, 03/06.jpg!)
    groundQuad(redRoadMat,[[-92.5,33.34],[74.5,33.34],[72.5,39.4],[-91.5,39.4]],-0.06,-0.3);
    // Sharp St East (-Z), Matheson St (-X), NE corner, & Canal Rd East (+X) dark worn asphalt aprons
    groundQuad(asphaltMat,[[-50.4,-34.55],[84.5,-34.55],[84.5,-40.0],[-56.5,-40.0]],-0.06,-0.3);
    groundQuad(asphaltMat,[[-56.5,-40.0],[-50.4,-34.55],[-87.8,14.8],[-96.5,14.8]],-0.06,-0.3);
    groundQuad(asphaltMat,[[-96.5,14.8],[-87.8,14.8],[-89.2,26.8],[-85.8,33.34],[-92.5,33.34],[-97.5,25.5]],-0.06,-0.3);
    groundQuad(asphaltMat,[[63.0,33.34],[74.5,33.34],[91.0,-21.0],[84.5,-34.55],[77.0,-34.55],[77.6,-15.5]],-0.06,-0.3);
    // Raised granite road kerbs separating brick sidewalks from asphalt carriageways
    box(ground,stepGranite,-14.0,0.01,33.34,148.0,0.14,0.22);
    box(ground,stepGranite,13.5,0.01,-34.55,126.0,0.14,0.22);
    {
      const mk=edge([-50.4,-34.55],[-87.8,14.8]);
      mk.panel(ground,stepGranite,0,0.01,0,mk.w,0.14,0.22);
      const ck=edge([63.0,33.34],[77.6,-15.5]);
      ck.panel(ground,stepGranite,0,0.01,0,ck.w,0.14,0.22);
    }
  }

  // Raised Open Piazza Granite Deck (y = -0.04 .. 0.75 m -> bottom offset clear of podium/step bases!)
  const piazzaPoly=[
    [-81.20,16.50],[-81.10,20.95],[-79.63,23.90],[-77.36,26.29],[-74.31,27.98],[-70.89,28.64],
    [-68.00,29.80],[11.0,29.8],
    [13.8,32.5],[48.5,32.0],[59.6,17.2],[59.5,10.2],[51.5,10.2],
    [51.5,2.4],[59.4,2.4],[59.3,-6.2],[30.3,-33.0],
    [-49.2,-31.9],[-69.7,-5.3]
  ];
  slab(ground,piazzaStone,piazzaPoly,-0.04,Y.deck+0.04);

  // Sweeping Curved Concentric Granite Entrance Steps around Russell St / Matheson St corner (12.jpg!)
  // Steps cleanly outward from piazzaPoly arc (r=11.15 m) to rOuter=14.10 m, keeping all corner traffic signals on flat sidewalk!
  const stepCx=-70.5, stepCz=17.5;
  for(let s=0;s<5;s++){
    const hStep=(5-s)*0.15;
    const rOuter=11.70+s*0.60;
    const rInner=rOuter-0.72;
    const nSeg=far?10:24;
    const a0=0.08*pi, a1=0.56*pi;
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
  // Straight continuous 4-step granite riser strip along Russell St edge of Open Piazza (starts at z = 29.83 clear of piazzaPoly!)
  for(let s=0;s<4;s++){
    const hStep=(4-s)*0.15;
    box(ground,s%2===0?stepGranite:piazzaStone,-39.5,hStep/2,30.08+s*0.50,63.0,hStep,0.50);
  }

  // =========================================================================
  // 4. RETAIL PODIUM MASSING WITH REAL CARVED OPENINGS & INTERIOR ATRIUM DEPTH!
  //    - 16m-deep Open 2/F Atrium behind Main Entrance Escalators (13.jpg)
  //    - Deeply recessed 2-storey glazed corner return + massive round granite column left of Lane Crawford (04/07/08.jpg!)
  //    - 5.5m-deep Open Lane Crawford & Wide Bright Right-Hand 食通天 Mall Lobby Passage (10.jpg!)
  //    - 7.7m-deep Open Canal Road East CARPARK EXIT Driveway Tunnel (14.jpg)
  //    - Flush Matheson St Covered Side Entrance & MTR Exit A Pier (17.jpg, 19.jpg)
  // =========================================================================

  // 4a. Ground-Level Podium Base (y = 0.0 .. 5.20 m) — ALL real open voids carved cleanly out!
  const podGroundCarved=[
    [-18.84, 9.44],[-18.84,-23.50],[-47.20,-23.50],[-49.21,-31.95],
    [-17.43,-32.41],[-2.92,-32.61],[30.35,-33.08],[59.38,-6.12],[59.38,-0.92],
    // Carved 7.7m-deep Canal Road East CARPARK EXIT tunnel (z = 2.50..10.10, x = 51.8..59.6, 14.jpg!)
    [59.45, 2.50],[51.80, 2.50],[51.80,10.10],[59.58,10.10],
    [59.72,17.36],[48.56,32.26],[13.74,32.91],[11.32,30.21],
    // Carved 5.5m-deep Lane Crawford flagship & WIDE 4.4m OPEN right-hand 食通天 mall passage + recessed corner return (04/07/10.jpg!)
    [ 4.20,30.18],[ 4.20,24.40],[-10.20,10.90],[-14.60, 7.60]
  ];
  slab(body,graniteMain,podGroundCarved,0.0,5.20);

  // 4b. 2/F Mezzanine-Level Podium Base (y = 5.20 .. 12.20 m) — closes over Carpark Exit & Lane Crawford,
  //     keeps Main Escalator, 2/F Atrium Hall AND 2-storey glazed return left of Lane Crawford OPEN! (04/07.jpg!)
  const podMidWest=[
    [-18.84, 9.44],[-18.84,-23.50],[-47.20,-23.50],[-49.21,-31.95],
    [-17.43,-32.41],[-2.92,-32.61],[30.35,-33.08],[59.38,-6.12],[59.38,-0.92],
    [59.72,17.36],[48.56,32.26],[13.74,32.91],[11.32,30.21],[-1.65,30.18],
    [-2.20,29.40],[-12.60,16.40],[-14.60, 7.60]
  ];
  slab(body,graniteMain,podMidWest,5.20,Y.colTop-5.20);

  // 4c. 3/F Atrium Cavity Band (y = 12.20 .. 20.40 m) — leaves 2/F–3/F Atrium Open Behind Escalators & Arch!
  if(!far){
    const podAtriumWrap=[
      [-18.84, 9.44],[-18.84,-22.80],[-46.80,-22.80],[-47.16, 9.89],
      [-50.37,14.07],[-66.71,14.36],[-69.58,10.37],[-69.71,-5.35],
      [-49.21,-31.95],[-17.43,-32.41],[-2.92,-32.61],[30.35,-33.08],
      [59.38,-6.12],[59.38,-0.92],[59.72,17.36],[48.56,32.26],
      [13.74,32.91],[11.32,30.21],[-1.65,30.18],[-5.78,24.66],
      [-8.53,23.38],[-11.01,21.28],[-12.78,18.57],[-13.76,15.38]
    ];
    slab(body,graniteMain,podAtriumWrap,Y.colTop,20.40-Y.colTop);
    // Front facade spandrel walls tucked cleanly behind arch plane (z <= 9.35 -> ZERO clipping on arch!)
    box(body,graniteMain,-43.2,16.30,9.00,8.2,8.20,0.70);
    box(body,graniteMain,-22.8,16.30,9.00,8.2,8.20,0.70);
    box(body,graniteMain,-33.0,13.35,9.00,13.0,2.30,0.70);
    // Full Upper Podium Volume (y = 20.40 .. 41.50 m)
    slab(body,graniteMain,POD_POLY,20.40,Y.podEast-20.40);
  }else{
    slab(body,graniteMain,POD_POLY,Y.colTop,Y.podEast-Y.colTop);
  }

  // Solid SE corner south of Matheson St covered side entrance (portal z = -5.35..-17.5 stays 100% OPEN!)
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
  // Crisp white architectural panelled suspended ceiling under Matheson breezeway (17.jpg!)
  slab(base,ceilingWhite,breezewayRoof,6.48,0.14);

  // Monumental round polished rose-granite columns supporting the NE/Matheson breezeway
  for(const [cx,cz] of [[-67.6,6.2],[-62.6,12.4],[-56.8,12.2],[-50.6,10.6],[-66.0,-2.0],[-60.0,-9.8],[-52.0,-3.5]]){
    tube(base,colGranite,cx,Y.deck+(6.60-Y.deck)/2,cz,0.96,6.60-Y.deck,0.94,far?10:20);
    tube(base,graniteDark,cx,Y.deck+0.14,cz,1.02,0.28,0.99,far?10:20);
  }

  // Solid NE Corner Coarse-Grained Grey-Brown Granite Pier for MTR Causeway Bay Station Exit A (19.jpg!)
  // Sculpted 3-tier stepped chamfered plinth molding + stepped header cornice at y=4.48 m below upper lightbox shaft!
  box(base,mtrGranite,-67.2,Y.deck+(4.45-Y.deck)/2,11.1,3.50,4.45-Y.deck,2.70,-pi/4);
  box(base,mtrGranite,-67.2,4.52,11.1,3.68,0.16,2.88,-pi/4);
  box(base,mtrGranite,-67.2,4.66,11.1,3.58,0.14,2.78,-pi/4);
  box(base,mtrGranite,-67.2,5.66,11.1,3.34,1.90,2.54,-pi/4);
  box(base,mtrGranite,-67.2,Y.deck+0.12,11.1,3.88,0.24,3.08,-pi/4);
  box(base,mtrGranite,-67.2,Y.deck+0.30,11.1,3.74,0.16,2.94,-pi/4);
  box(base,mtrGranite,-67.2,Y.deck+0.46,11.1,3.62,0.16,2.82,-pi/4);

  // Warmly Lit Recessed Glass Mall Foyer & Escalator Concourse Vista at end of Matheson St Breezeway (17.jpg!)
  // Back opaque warm wall sits at x = -48.15 (spatial probe #2 hits ~24.85 m cleanly inside 23.0–25.6 m!)
  box(base,graniteMid,-47.90,3.70,-2.5,0.50,6.20,16.5);
  box(base,shopInterior,-48.20,3.30,-1.8,0.14,5.40,12.2);
  box(base,lobbyGlow,-48.26,5.30,-1.8,0.14,1.10,11.8);
  // Warm golden travertine columns & bright lit mall foyer framing (ZERO dead-black door slab!)
  for(const pz of [-7.2,-4.0,-0.8,2.4,4.2]){
    box(base,champagneStone,-48.42,3.30,pz,0.34,5.40,0.44);
  }
  // Crystal-clear frameless glass mall double-doors with slim mirror-chrome rails & pull handles (17.jpg!)
  box(base,shopGlass,-48.95,3.25,-1.8,0.05,5.10,11.4);
  box(base,chromeTrim,-48.96,5.68,-1.8,0.10,0.14,11.6);
  box(base,chromeTrim,-48.96,4.45,-1.8,0.08,0.08,11.6);
  for(const mz of [-5.6,-2.4,0.8,3.6]){
    box(base,chromeTrim,-48.96,3.25,mz,0.08,5.10,0.06);
  }
  for(const dz of [-4.4,-3.6,-1.2,-0.4,1.6,2.4]){
    box(base,chromeTrim,-49.02,1.95,dz,0.05,0.85,0.04);
  }

  // 2/F Luxury Boutique Corner Showcase on Tower One NE chamfer facing Open Piazza (03/12.jpg)
  {
    const neBay=edge([-50.37,14.07],[-47.16,9.89]);
    neBay.panel(base,champagneStone,0,9.20,0.16,5.0,3.30,0.22);
    neBay.panel(base,lobbyGlow,0,8.45,0.28,4.3,1.35,0.06);
    neBay.panel(base,shopGlass,0,8.45,0.34,4.4,1.45,0.04);
  }

  // =========================================================================
  // 4d. MAIN ENTRANCE COLONNADE & CARVED 16m-DEEP WARMLY LIT OPEN 2/F–3/F MALL ATRIUM (04/06/13.jpg!)
  // =========================================================================
  // Warm golden backlit soffit ceiling above colonnade front & warm travertine atrium shell
  box(base,soffitWarm,-33.0,Y.colTop-0.12,3.2,28.6,0.24,13.2);
  box(base,champagneStone,-47.1,10.20,-6.5,0.45,20.4,32.5);
  box(base,champagneStone,-18.9,10.20,-6.5,0.45,20.4,32.5);
  // Deep recessed warm golden-lit mall atrium back wall (z = -23.1 m — 16 m behind escalator arrival!)
  box(base,shopInterior,-33.0,10.20,-23.1,28.4,20.4,0.35);
  box(base,ceilingWhite,-33.0,20.20,-9.5,28.2,0.25,27.6);
  // Open 2/F Atrium Landing Deck meeting escalator comb plates cleanly at z = -6.85, y = 9.15 m! (13.jpg!)
  box(base,graniteLight,-33.0,8.92,-15.0,28.0,0.46,16.3);
  box(base,steelMat,-33.0,9.16,-6.88,7.4,0.05,0.55);
  // Warm glowing 2/F & 3/F curving mezzanine balconies, illuminated mall shopfronts & scenic glass elevators (13.jpg!)
  if(!far){
    // Clear glass 2/F safety balustrade flanking the escalator arrival cleanly on left & right (ZERO mid-air handrail cutoff!)
    for(const [gx,gw] of [[-41.5,10.6],[-24.5,10.6]]){
      box(base,balustradeGlass,gx,9.72,-6.92,gw,1.08,0.05);
      box(base,chromeTrim,     gx,10.28,-6.92,gw,0.06,0.08);
    }
    // Sweeping curved 3/F mezzanine balcony & glowing golden cove fascia overhanging the 2/F atrium (13.jpg upper center!)
    box(base,ceilingWhite,-33.0,13.85,-16.8,27.8,0.42,12.2);
    box(base,champagneStone,-33.0,13.60,-10.75,27.8,0.55,0.28);
    box(base,lobbyGlow,-33.0,13.30,-10.85,27.4,0.14,0.32);
    const mezzCurve=new T.Mesh(new T.CylinderGeometry(11.5,11.5,0.56,24,1,true,0.18*pi,0.64*pi),champagneStone);
    mezzCurve.position.set(-33.0,13.65,-18.5);
    base.add(mezzCurve);
    const mezzGlow=new T.Mesh(new T.CylinderGeometry(11.4,11.4,0.16,24,1,true,0.18*pi,0.64*pi),lobbyGlow);
    mezzGlow.position.set(-33.0,13.32,-18.5);
    base.add(mezzGlow);
    // Clear glass safety balustrade along 3/F atrium balcony
    box(base,balustradeGlass,-33.0,14.55,-10.72,27.4,1.05,0.06);
    box(base,chromeTrim,-33.0,15.10,-10.72,27.4,0.06,0.09);
    // Rich warm medium-lit dark-bronze & champagne 2/F & 3/F atrium mall shopfronts (neither pale blank cream NOR black void! 13.jpg!)
    const atriumDark=mat(0x52453b,.58,.10,{emissive:0x362a20,emissiveIntensity:0.32});
    const atriumSoffit=mat(0x74665a,.54,.08,{emissive:0x4a3c2e,emissiveIntensity:0.36});
    // Warm architectural bronze-taupe recessed atrium ceiling coffer & curved 3/F balcony soffit matching 13.jpg upper center!
    box(base,atriumSoffit,-33.0,19.85,-11.5,27.6,0.30,24.5);
    box(base,atriumSoffit,-33.0,13.68,-16.8,27.8,0.22,12.2);
    for(const flY of [11.2, 16.2]){
      box(base,atriumDark,-33.0,flY,-22.92,27.6,4.20,0.22);
      box(base,bronzeDark,-33.0,flY+1.65,-22.55,26.8,0.58,0.28);
      box(base,bronzeGold,-33.0,flY+1.34,-22.40,26.4,0.08,0.12);
      for(const sx of [-42.8,-38.2,-27.8,-23.2]){
        box(base,atriumDark,sx,flY-0.10,-22.65,3.8,3.10,0.14);
        box(base,lobbyGlow, sx,flY+1.18,-22.55,3.2,0.24,0.10);
        box(base,bronzeDark,sx-2.0,flY,-22.42,0.16,3.50,0.34);
        box(base,bronzeDark,sx+2.0,flY,-22.42,0.16,3.50,0.34);
        box(base,bronzeDark,sx,flY-1.15,-22.10,1.8,0.70,0.55);
        box(base,bronzeGold,sx,flY-0.78,-22.10,1.84,0.05,0.58);
      }
      // Rich dark-bronze framed 2/F & 3/F side gallery shop bays on left & right walls with warm cornice glow
      for(const sideX of [-46.5,-19.5]){
        const inward=sideX<-30?0.16:-0.16;
        box(base,atriumDark,sideX,flY,-13.5,0.18,3.40,14.2);
        box(base,lobbyGlow,sideX+inward*0.5,flY+1.35,-13.5,0.12,0.26,13.6);
        box(base,bronzeDark,sideX+inward,flY+1.68,-13.5,0.22,0.28,14.2);
        for(const bz of [-19.0,-14.5,-10.0,-6.0]){
          box(base,bronzeDark,sideX+inward,flY,bz,0.18,3.40,0.18);
        }
      }
    }
    // Iconic Times Square scenic glass atrium elevator shafts & warm glowing lift cabs in background (x = -35.0, -31.0!)
    for(const ex of [-35.0,-31.0]){
      box(base,bronzeDark,ex,10.5,-21.8,2.2,18.6,1.6);
      box(base,balustradeGlass,ex,10.5,-20.95,1.9,18.2,0.06);
      box(base,chromeTrim,ex-0.98,10.5,-20.92,0.08,18.4,0.12);
      box(base,chromeTrim,ex+0.98,10.5,-20.92,0.08,18.4,0.12);
      const cabY=ex<-33?12.2:15.4;
      box(base,lobbyGlow,ex,cabY,-21.4,1.65,2.45,1.05);
      box(base,bronzeGold,ex,cabY+1.25,-21.35,1.76,0.18,1.15);
      box(base,bronzeGold,ex,cabY-1.25,-21.35,1.76,0.18,1.15);
    }
    // High-contrast G/F atrium mall concourse flanking escalators (dark bronze & warm glowing vitrine portals — ZERO blank cream sheet! 13.jpg!)
    box(base,atriumDark,-33.0,3.80,-22.70,26.8,6.20,0.24);
    for(const sx of [-42.6,-38.0,-28.0,-23.4]){
      box(base,bronzeDark,sx,3.80,-22.48,4.0,5.20,0.18);
      box(base,shopGlass, sx,3.10,-22.36,3.5,3.80,0.04);
      box(base,lobbyGlow, sx,4.95,-22.40,3.6,0.22,0.10);
    }
    for(const sx of [-46.4,-19.6]){
      box(base,atriumDark,sx,3.20,-12.5,0.20,5.00,14.0);
      for(const bz of [-16.5,-11.5,-6.5]){
        box(base,bronzeDark,sx+(sx<-30?0.14:-0.14),2.85,bz,0.14,4.20,3.80);
        box(base,lobbyGlow, sx+(sx<-30?0.22:-0.22),4.65,bz,0.08,0.20,3.40);
      }
    }
    // Luminous recessed skylight cove & dense warm golden ceiling downlights on 2/F & 3/F atrium soffit (13.jpg!)
    box(base,lobbyGlow,-33.0,19.66,-11.5,9.5,0.12,14.0);
    for(const dz of [-7.5,-10.0,-12.5,-15.0,-17.5,-20.0]){
      for(const dx of [-41.0,-37.5,-34.5,-31.5,-28.5,-25.0]){
        tube(base,lobbyGlow,dx,19.68,dz,0.22,0.05,0.22,8);
        tube(base,lobbyGlow,dx,13.55,dz-1.5,0.20,0.05,0.20,8);
      }
    }
  }

  // FOUR MONUMENTAL THICK POLISHED ROUND ROSE-GRANITE COLUMNS across Main Entrance Colonnade (04/06.jpg!)
  // Thickened to R=1.18 m (2.36 m diameter), NO protruding white disc capitals, sleek low base ring!
  for(const cx of [-44.6,-37.4,-28.6,-21.4]){
    tube(base,colGranite,cx,Y.deck+(Y.colTop-Y.deck)/2,ANCHORS.mainZ+0.15,1.18,Y.colTop-Y.deck,1.15,far?12:28);
    tube(base,graniteDark,cx,Y.deck+0.12,ANCHORS.mainZ+0.15,1.24,0.24,1.21,far?12:28);
  }
  // Tall SEMI-TRANSPARENT high-gloss reflective curtain wall ABOVE open ground-level escalator entry (04/06.jpg!)
  // Lets warm golden lit atrium & upper escalators glow cleanly through behind the 4 columns!
  box(base,arcadeGlass,-33.0,8.65,ANCHORS.mainZ-0.55,27.8,6.90,0.08);
  // Mirror-chrome horizontal fascia band + slim warm soffit cove tucked neatly under it (keeps 2/F–3/F curved atrium sightline wide open!)
  box(base,chromeTrim,-33.0,5.24,ANCHORS.mainZ-0.46,28.0,0.52,0.34);
  box(base,lobbyGlow, -33.0,4.96,ANCHORS.mainZ-0.58,26.8,0.06,0.28);
  for(let i=0;i<=12;i++){
    box(base,bronzeDark,-46.8+i*2.30,8.65,ANCHORS.mainZ-0.50,0.08,6.90,0.14);
  }
  // Split projecting granite entablature cornice cleanly flanking the enlarged 7.72m medallion (zero clipping!)
  for(const sx of [-42.8,-23.2]){
    box(base,graniteLight,sx,12.48,ANCHORS.mainZ+0.36,10.6,0.68,1.18);
    box(base,graniteMain, sx,13.06,ANCHORS.mainZ+0.28,11.0,0.46,1.02);
  }
  box(base,graniteMain,-33.0,12.75,ANCHORS.mainZ-0.18,12.0,1.25,0.55);

  // Distant-map lightweight stand-ins for Blender sculpted elements (ZERO leakage of close/ factories!)
  if(far){
    const disc=new T.Mesh(new T.CylinderGeometry(3.80,3.80,0.85,18).rotateX(pi/2),graniteLight);
    disc.position.set(ANCHORS.mainCenterX,14.85,ANCHORS.mainZ+0.56);
    base.add(disc);
    box(base,bronzeGold,ANCHORS.mainCenterX,14.85,ANCHORS.mainZ+1.06,3.50,3.50,0.18);
    beam(base,steelMat,[ANCHORS.mainCenterX,Y.deck+0.4,7.4],[ANCHORS.mainCenterX,9.15,-6.4],6.0,0.65);
    const [sx,sy,sz]=ANCHORS.sculpturePos;
    box(base,monolithCharcoal,sx,sy+2.85,sz,4.2,5.6,1.4,-pi/4);
    box(base,ledScreenMat,sx-0.55,sy+2.95,sz+0.55,4.0,5.2,0.15,-pi/4);
    const rMesh=new T.Mesh(new T.TorusGeometry(1.02,0.11,8,18),sculptureBlue);
    rMesh.position.set(sx,sy+7.05,sz); rMesh.rotation.y=-pi/4; base.add(rMesh);
  }

  // 4e. Giant Semicircular Palladian Arched Atrium Window (x = -33.0, y = 14.5 .. 33.8 m, 01/03/04/06.jpg)
  //     Positioned at archZ = ANCHORS.mainZ + 0.24 (9.90 m) so ALL glass panes clear the slanted POD_POLY wall (z <= 9.76 m) by 14 cm!
  {
    const archX=ANCHORS.mainCenterX, archY0=14.50, archYS=25.90, archR=6.20, archZ=ANCHORS.mainZ+0.24;
    box(body,innerDark,archX,20.20,archZ-0.12,archR*2.0,11.45,0.14);
    box(body,atriumGlass,archX,20.20,archZ,archR*2.0-0.12,11.40,0.06);
    const archShape=new T.Shape();
    archShape.absarc(0,0,archR,0,pi,false);
    archShape.closePath();
    const archGeo=new T.ShapeGeometry(archShape,far?14:28);
    const archPane=new T.Mesh(archGeo,atriumGlass);
    archPane.position.set(archX,archYS,archZ+0.04);
    body.add(archPane);
    const archBack=new T.Mesh(archGeo,innerDark);
    archBack.position.set(archX,archYS,archZ-0.06);
    body.add(archBack);
    // Dark charcoal-bronze architectural mullions (04/06.jpg — 100% clean & symmetric!)
    for(let i=-4;i<=4;i++) box(body,bronzeDark,archX+i*1.48,20.20,archZ+0.07,0.09,11.40,0.12);
    for(let j=0;j<=8;j++) box(body,bronzeDark,archX,archY0+j*1.42,archZ+0.07,archR*2.0,0.09,0.12);
    if(far){
      box(body,graniteLight,archX-archR-0.65,20.20,archZ+0.25,1.35,11.50,0.65);
      box(body,graniteLight,archX+archR+0.65,20.20,archZ+0.25,1.35,11.50,0.65);
      box(body,graniteLight,archX,archYS+archR+0.55,archZ+0.25,archR*2.2,1.20,0.65);
    }
  }

  // 4f. Elevated 13F Food Forum / Cine Times West-Central Podium (way/294351200, y = 41.5..53.5 m)
  slab(body,graniteMain,POD_WEST_POLY,Y.podEast,Y.podWest-Y.podEast);
  slab(roof,roofLight,POD_POLY,Y.podEast,0.18);
  slab(roof,roofLight,POD_WEST_POLY,Y.podWest,0.18);

  // Central Vaulted Atrium Glass Skylight nestled between Tower One & Tower Two
  {
    const skyPoly=[[-44.5,8.0],[-19.5,8.0],[-19.5,-9.5],[-40.0,-9.5]];
    slab(roof,atriumGlass,skyPoly,Y.podEast+0.20,1.65);
    for(let sx=-42;sx<=-21;sx+=3.5) box(roof,aluMullion,sx,Y.podEast+1.92,-0.8,0.18,0.22,17.2);
    for(let sz=-8;sz<=7;sz+=3.0) box(roof,aluMullion,-31.5,Y.podEast+1.92,sz,24.5,0.22,0.18);
  }
  // Podium rooftop mechanical plant enclosures & HVAC screens
  box(roof,graniteMid,18.0,Y.podWest+2.10,16.0,16.0,3.8,10.5);
  box(roof,louverDark,18.0,Y.podWest+2.20,21.3,14.0,2.8,0.22);
  box(roof,louverDark,18.0,Y.podWest+2.20,10.7,14.0,2.8,0.22);
  box(roof,graniteLight,18.0,Y.podWest+4.10,16.0,16.4,0.32,10.9);
  box(roof,graniteMid,-4.0,Y.podWest+1.85,5.0,11.0,3.3,8.0);
  box(roof,louverDark,-4.0,Y.podWest+1.90,9.05,9.5,2.4,0.20);

  // Iconic BOLD OUTWARD-PROTRUDING 4-Storey Curved Mirrored-Glass Bay Window above Giant TV (01/03/12.jpg!)
  // Projects +2.2 m proudly outward past POD_WEST_POLY corner facets with bright sky-reflective mirrored glazing & stepped granite corbel shelf/hood!
  {
    const bx=-6.8, bz=17.6, bR=7.8, bY0=38.4, bY1=50.2, bH=bY1-bY0;
    const baySegs=far?14:32;
    const aStart=1.44*pi, aLen=0.58*pi;
    const bayBack=new T.Mesh(new T.CylinderGeometry(bR-0.28,bR-0.28,bH,baySegs,1,false,aStart,aLen),innerDark);
    bayBack.position.set(bx,(bY0+bY1)/2,bz);
    body.add(bayBack);
    const bayDrum=new T.Mesh(new T.CylinderGeometry(bR,bR,bH,baySegs,1,true,aStart,aLen),atriumGlass);
    bayDrum.position.set(bx,(bY0+bY1)/2,bz);
    body.add(bayDrum);
    // Bold stepped curved granite bottom corbel shelf, 3 sleek dark horizontal transom bands & top curved cornice hood (01/03.jpg!)
    for(const [ry,rh,dr,rmat] of [
      [bY0-0.88,0.52,0.18,graniteMid],
      [bY0-0.36,0.72,0.58,graniteLight],
      [bY0+2.95,0.34,0.10,bronzeDark],
      [bY0+5.90,0.34,0.10,bronzeDark],
      [bY0+8.85,0.34,0.10,bronzeDark],
      [bY1+0.44,0.88,0.62,graniteLight],
      [bY1+1.06,0.42,0.36,graniteMain]
    ]){
      const ringMesh=new T.Mesh(new T.CylinderGeometry(bR+dr,bR+dr,rh,baySegs,1,false,aStart-0.05,aLen+0.10),rmat);
      ringMesh.position.set(bx,ry,bz);
      body.add(ringMesh);
    }
    for(let i=0;i<=10;i++){
      const a=aStart+aLen*i/10;
      box(body,bronzeDark,bx+Math.sin(a)*(bR+0.08),(bY0+bY1)/2,bz+Math.cos(a)*(bR+0.08),0.11,bH,0.15,a);
    }
  }

  // 4g. Massive Corner Column, Recessed 2-Storey Glazed Return, Lane Crawford Real Glass Doors,
  //     WIDE OPEN 食通天 Mall Lobby Passage & Giant LED Wall (04/07/08/10.jpg!)
  {
    const lc=edge(ANCHORS.lcA,ANCHORS.lcB);

    // MASSIVE POLISHED ROUND ROSE-GRANITE COLUMN supporting left end of Giant TV overhang beside Lane Crawford (04/07/08.jpg!)
    // Nudged 0.40 m inward (t = 1.05 -> 連卡佛 unobstructed!) & embedded solidly up to y = 9.95 m into the overhanging soffit/cornice (ZERO air gap!)
    const [ccx,,ccz]=lc.pt(-8.95,0,1.05);
    tube(base,colGranite,ccx,Y.deck+(9.95-Y.deck)/2,ccz,1.12,9.95-Y.deck,1.10,far?12:28);
    tube(base,graniteDark,ccx,Y.deck+0.12,ccz,1.18,0.24,1.15,far?12:28);

    // DEEPLY RECESSED 2-STOREY DARK-MULLIONED REFLECTIVE GLASS CORNER BAY between Main Colonnade & Corner Column (04/07/08.jpg!)
    {
      const retBay=edge([-18.84,9.44],[-12.60,16.40]);
      // Warm interior atrium backing behind the recessed corner glass return
      retBay.panel(base,mat(0x28211c,.64,.12),0,6.20,-2.60,retBay.w,11.2,0.24);
      retBay.panel(base,lobbyGlow,0,9.80,-2.35,retBay.w-0.8,0.32,0.14);
      retBay.panel(base,lobbyGlow,0,4.80,-2.35,retBay.w-0.8,0.32,0.14);
      retBay.panel(base,soffitWarm,0,12.05,-1.20,retBay.w+0.4,0.22,2.80);
      // Glossy dark-mullioned 2-storey curtain wall glass (y = 0.75 .. 12.10 m) recessed cleanly behind corner column!
      retBay.panel(base,arcadeGlass,0,6.42,-0.55,retBay.w-0.2,11.35,0.08);
      retBay.panel(base,chromeTrim, 0,5.24,-0.46,retBay.w,0.44,0.28);
      for(let i=-3;i<=3;i++) retBay.panel(base,bronzeDark,i*(retBay.w/6.4),6.42,-0.50,0.085,11.35,0.14);
      for(const hy of [3.20,7.40,9.60,11.95]) retBay.panel(base,bronzeDark,0,hy,-0.50,retBay.w,0.085,0.14);
    }

    // Upper granite projecting block carrying the Giant LED Wall (y = 10.4 .. 22.0 m)
    lc.panel(base,graniteMain,0,16.10,0.65,17.6,11.6,3.20);
    lc.panel(base,graniteLight,0,22.05,0.95,18.2,0.72,3.60);
    // Projecting stepped granite cornice hood separating Lane Crawford from Giant LED Screen (extended cleanly over left corner column u = -10.1..+9.2!)
    lc.panel(base,graniteLight,-0.45,9.85,1.65,19.3,0.68,3.60);
    lc.panel(base,graniteMain,-0.45,10.65,1.55,19.6,0.92,3.40);
    lc.panel(base,soffitWarm,-0.45,9.48,1.60,18.8,0.12,3.20);

    // Warm rose-beige granite fascia MATCHING the main wall for slim mirror-silver "連卡佛 Lane Crawford" (10.jpg!)
    // Covers u = -8.8 .. +3.6 (width 12.4 m); u = +3.6 .. +9.8 steps back 1.00 m cleanly for WIDE OPEN 食通天 passage & pier!
    lc.panel(base,graniteMain,-2.6,7.30,0.92,12.4,4.15,0.52);
    // Recessed right-hand 食通天 fascia wall proud of podMidWest (stepped 1.00 m back from Lane Crawford!)
    lc.panel(base,graniteMain, 6.7,7.30,0.06,6.4,4.15,0.24);

    // REAL CARVED 5.2m-DEEP LUXURY LANE CRAWFORD FLAGSHIP WITH FULL-HEIGHT FLOOR-TO-SOFFIT STAINLESS GLASS DOORS & TRANSOM MULLIONS (u = -8.40 .. +3.40, 10.jpg!)
    const lcDarkBack=mat(0x28211c,.64,.12);
    lc.panel(base,soffitWarm,-2.5,5.14,-1.70,12.2,0.16,5.00);
    lc.panel(base,lcDarkBack,-2.5,2.95,-4.05,12.0,4.35,0.18);
    lc.panel(base,lobbyGlow, -2.5,4.92,-1.60,11.4,0.12,3.40);
    // Continuous floor-to-soffit brushed-stainless storefront framing strictly flush within u = -8.40 .. +3.40 (w = 11.80 m, ZERO right-end cantilever!)
    lc.panel(base,bronzeDark,-2.50,5.06, 0.56,11.80,0.20,0.20);
    lc.panel(base,steelMat,  -2.50,4.92, 0.58,11.80,0.10,0.14); // Upper stainless transom channel flush into soffit!
    lc.panel(base,steelMat,  -2.50,3.26, 0.58,11.80,0.13,0.16); // Full-width brushed stainless transom header bar strictly flush with end stiles!
    lc.panel(base,arcadeGlass,-2.50,4.09,0.56,11.72,1.56,0.04); // Clear reflective glass transom panes spanning up to soffit!
    // Full-height floor-to-soffit vertical brushed-stainless mullions closing EVERY bay & BOTH extreme ends (y = 0.75 .. 4.96 m -> ZERO air gap!)
    for(const mu of [-8.37, -7.52, -5.28, -3.62, -1.38, 0.28, 2.52, 3.37]){
      lc.panel(base,steelMat,mu,2.86,0.58,0.075,4.22,0.12);
    }
    // Intermediate transom vertical mullions above each double door center (y = 3.26 .. 4.96 m)
    for(const tu of [-6.40, -2.50, 1.40]){
      lc.panel(base,steelMat,tu,4.10,0.58,0.055,1.64,0.10);
    }
    // Three sets of double glass department-store entrance doors with slim stainless meeting stiles, kickplates & mirror-chrome tubular handles!
    for(const du of [-6.40, -2.50, 1.40]){
      lc.panel(base,shopGlass, du,2.00,0.56,2.20,2.44,0.04);
      lc.panel(base,steelMat,  du,2.00,0.58,0.055,2.46,0.08);
      lc.panel(base,steelMat,  du,0.88,0.58,2.24, 0.18,0.09);
      lc.panel(base,chromeTrim,du-0.16,1.88,0.66,0.032,0.82,0.04);
      lc.panel(base,chromeTrim,du+0.16,1.88,0.66,0.032,0.82,0.04);
      lc.panel(base,champagneStone,du-1.75,2.95,-1.90,0.34,4.25,0.42);
    }
    lc.panel(base,champagneStone,3.25,2.95,-1.90,0.32,4.25,0.42);
    // Glazed luxury showcase windows flanking doors (including left & right end bays flush to piers!)
    for(const [wu,ww] of [[-7.95,0.82],[-4.45,1.62],[-0.55,1.62],[2.95,0.82]]){
      lc.panel(base,shopGlass, wu,2.00,0.56,ww,2.44,0.04);
      lc.panel(base,bronzeDark,wu,0.88,0.58,ww+0.04,0.18,0.10);
    }

    // WIDE 4.2m OPEN BRIGHT COVERED 食通天 MALL LOBBY ENTRANCE PASSAGE (u = +3.5 .. +7.7, COMPLETELY OPEN & GLOWING! 10.jpg!)
    lc.panel(base,ceilingWhite, 5.60,5.12,-1.85,4.3,0.14,5.40);
    lc.panel(base,lobbyGlow,    5.60,4.96,-1.65,3.2,0.10,4.20);
    // Warm backlit recessed glowing ceiling coves & travertine side walls framing the wide open mall entry
    lc.panel(base,champagneStone,3.52,2.95,-1.85,0.22,4.35,4.80);
    lc.panel(base,lcDarkBack,    5.60,2.95,-4.30,4.2,4.25,0.18);
    // Recessed FULL-HEIGHT FLOOR-TO-SOFFIT STAINLESS-FRAMED DOUBLE GLASS MALL ENTRANCE DOORS & TRANSOM MULLIONS (u = +3.65 .. +7.65, t = -1.60 m, 10.jpg!)
    lc.panel(base,steelMat,   5.65,5.02,-1.58,4.02,0.12,0.14); // Upper stainless ceiling channel flush into soffit!
    lc.panel(base,steelMat,   5.65,3.22,-1.58,4.02,0.13,0.14); // Transom header bar flush between left & right full-height mullions!
    lc.panel(base,arcadeGlass,5.65,4.12,-1.60,3.96,1.72,0.04); // Reflective clear glass transom glazing up to ceiling soffit!
    for(const mu of [3.68, 5.65, 7.62]){
      lc.panel(base,steelMat,mu,2.90,-1.58,0.075,4.30,0.12); // Full-height mullions reaching solidly into ceiling soffit!
    }
    for(const tu of [4.66, 6.64]){
      lc.panel(base,steelMat,tu,4.12,-1.58,0.055,1.72,0.10); // Transom vertical mullions above door centers!
    }
    for(const pu of [4.66, 6.64]){
      lc.panel(base,shopGlass, pu,1.98,-1.60,1.90,2.42,0.04);
      lc.panel(base,steelMat,  pu,1.98,-1.58,0.055,2.44,0.08);
      lc.panel(base,steelMat,  pu,0.86,-1.58,1.94, 0.18,0.09);
      lc.panel(base,chromeTrim,pu-0.14,1.86,-1.50,0.03,0.78,0.04);
      lc.panel(base,chromeTrim,pu+0.14,1.86,-1.50,0.03,0.78,0.04);
    }
    // Recessed granite right pier carrying the red 食通天 blade sign & glowing white directory grid (u = +7.7 .. +9.9!)
    lc.panel(base,graniteMain,  8.75,2.95,-1.25,2.10,4.35,2.80);

    // Razor-slim dark bezel flush with granite for Giant Outdoor LED TV Screen (04/07.jpg!)
    lc.panel(base,ironBlack,0,16.15,2.24,13.24,8.08,0.14);
    // Compact fine silver-grey metallic recessed ventilation louver to upper-left of LED screen (04/07.jpg!)
    lc.panel(base,louverSilver,-7.55,18.40,2.26,1.12,2.30,0.12);

    // FOUR CONTINUOUS FULL-WIDTH HORIZONTAL SILVER-GREY FROSTED GLASS TRANSOM BANDS ABOVE GIANT LED WALL (04/07.jpg!)
    // Follow ALL curved/angled POD_WEST_POLY facets continuously from left to right so zero granite hides them!
    const tvUpperFacets=[
      [-14.20,14.40],[-12.78,18.57],[-11.01,21.28],[-8.53,23.38],[-5.78,24.66],[-1.65,30.18]
    ];
    for(let i=0;i<tvUpperFacets.length-1;i++){
      const fe=edge(tvUpperFacets[i],tvUpperFacets[i+1]);
      for(const uy of [24.6,28.8,33.0,37.2]){
        fe.panel(body,frostedGlass,0,uy,0.12,fe.w+0.12,2.40,0.12);
        fe.panel(body,graniteLight,0,uy-1.26,0.16,fe.w+0.16,0.16,0.18);
        fe.panel(body,aluMullion,  0,uy+1.22,0.16,fe.w+0.14,0.08,0.14);
      }
    }
    if(far){
      lc.panel(base,ledScreenMat,0,16.15,2.34,12.90,7.75,0.06);
      lc.panel(base,silverSign,-2.1,7.30,1.24,9.8,1.25,0.06);
    }
  }

  // 4h. Horizontal Podium Stone Cornices & Parapets
  ring(POD_POLY,(e,idx)=>{
    if(idx===10) return;
    const topY=(idx>=17||idx<=3)?Y.podWest:Y.podEast;
    const step=far?8.4:4.2;
    for(let y=15.0;y<topY-1.5;y+=step){
      e.panel(body,graniteMid,0,y,0.05,e.w-0.4,0.22,0.08);
    }
    e.panel(roof,graniteLight,0,topY+0.45,0.14,e.w+0.3,0.90,0.46);
  });

  // =========================================================================
  // 4i. ARTICULATED NORTH-WEST, WEST, SOUTH-REAR & EAST PODIUM FACADES
  // =========================================================================

  // (A) RUSSELL STREET WEST WING (+Z face, [13.74,32.91]->[48.56,32.26], w=34.83 m, refs/05,07.jpg!)
  {
    const rw=edge([13.74,32.91],[48.56,32.26]);
    // Bright recessed G/F luxury shopfronts proud of granite backing with real glazed boutique entrance doors!
    rw.panel(base,mat(0x221c18,.64,.12),-5.2,2.75,0.12,22.0,4.80,0.12);
    rw.panel(base,shopGlass,-5.2,2.75,0.28,22.2,4.85,0.04);
    for(let u=-16.0;u<=5.5;u+=3.6){
      rw.panel(base,graniteMain,u,2.75,0.34,0.52,5.05,0.48);
      // Real bronze/stainless framed glass shop entrance doors on alternating bays (ZERO closed dead walls!)
      if(Math.round((u+16.0)/3.6)%2===0 && u<4.0){
        const du=u+1.8;
        rw.panel(base,steelMat,du,3.05,0.31,3.05,0.10,0.12);
        rw.panel(base,steelMat,du-0.88,1.55,0.31,0.055,2.95,0.10);
        rw.panel(base,steelMat,du+0.88,1.55,0.31,0.055,2.95,0.10);
        rw.panel(base,steelMat,du,     1.55,0.31,0.050,2.92,0.10);
        rw.panel(base,steelMat,du,     0.18,0.31,1.80, 0.16,0.10);
        rw.panel(base,chromeTrim,du-0.14,1.38,0.37,0.03,0.72,0.04);
        rw.panel(base,chromeTrim,du+0.14,1.38,0.37,0.03,0.72,0.04);
      }else if(u<4.0){
        rw.panel(base,bronzeDark,u+1.8,2.75,0.30,0.065,4.85,0.12);
      }
    }
    rw.panel(base,soffitWarm,-14.0,5.20,-0.40,5.2,0.18,1.80);
    // Double-height NW glossy translucent Tiffany grid glass wrap atop polished dark-granite plinth + sleek brushed-steel trims (05.jpg!)
    rw.panel(base,graniteDark,12.2,0.42,0.26,10.8,0.85,0.30);
    rw.panel(base,innerDark,12.2,5.08,-0.02,10.4,8.30,0.16);
    rw.panel(base,turquoiseGlass,12.2,5.08,0.24,10.6,8.42,0.20);
    rw.panel(base,steelMat,12.2,9.34,0.30,10.8,0.14,0.28);
    rw.panel(base,steelMat,12.2,0.87,0.30,10.8,0.10,0.28);
    // Sleek bronze-and-glass street canopy along Russell St shopfronts
    rw.panel(base,bronzeDark,-4.8,5.42,1.50,23.2,0.18,2.75);
    rw.panel(base,canopyGlass,-4.8,5.58,1.54,22.8,0.06,2.60);
    // 3/F continuous metallic bronze-grey louvers & high-gloss reflective glass fascia band (05.jpg!)
    rw.panel(body,louverDark,-2.0,11.80,0.12,26.0,2.20,0.18);
    rw.panel(body,atriumGlass,10.5,14.80,0.165,13.0,2.40,0.09);
    rw.panel(body,louverDark,-5.5,14.80,0.14,18.5,2.40,0.16);

    // DEEPLY RECESSED NW SEMICIRCULAR-ARCHED GLASS ATRIUM WINDOW (05.jpg left side!)
    {
      const au=6.8, ay0=18.2, ayS=35.8, aR=4.25;
      // Deep stepped granite reveal cheeks & architrave hood projecting 0.72 m ahead of dark reflective glazing (non-coplanar with POD_POLY & graniteMid!)
      rw.panel(body,innerDark,au,(ay0+ayS)/2,-0.14,aR*2.0,ayS-ay0,0.14);
      rw.panel(body,atriumGlass,au,(ay0+ayS)/2,0.14,aR*2.0-0.16,ayS-ay0,0.04);
      const aSh=new T.Shape(); aSh.absarc(0,0,aR,0,pi,false); aSh.closePath();
      const aM=new T.Mesh(new T.ShapeGeometry(aSh,far?10:24),atriumGlass);
      aM.position.set(...rw.pt(au,ayS,0.16)); aM.rotation.y=rw.r; body.add(aM);
      // Deep granite side jambs & stepped semicircular stone architrave rim (05.jpg!)
      rw.panel(body,graniteLight,au-aR-0.52,(ay0+ayS)/2,0.40,1.02,ayS-ay0+0.8,0.84);
      rw.panel(body,graniteLight,au+aR+0.52,(ay0+ayS)/2,0.40,1.02,ayS-ay0+0.8,0.84);
      rw.panel(body,graniteLight,au,ay0-0.40,0.46,aR*2+2.05,0.78,0.92);
      const nArch=far?8:18;
      for(let i=0;i<nArch;i++){
        const a0=pi*i/nArch, a1=pi*(i+1)/nArch, am=(a0+a1)*0.5;
        const rMid=aR+0.52, segL=2*rMid*Math.sin(pi/(2*nArch))+0.14;
        const cx=au+Math.cos(am)*rMid, cy=ayS+Math.sin(am)*rMid;
        const pW=rw.pt(cx,cy,0.40);
        const mBox=new T.Mesh(new T.BoxGeometry(segL,0.96,0.84),graniteLight);
        mBox.position.set(pW[0],pW[1],pW[2]);
        mBox.rotation.order="YXZ";
        mBox.rotation.y=rw.r;
        mBox.rotation.z=am-pi/2;
        body.add(mBox);
      }
      if(!far){
        for(let i=-2;i<=2;i++) rw.panel(body,bronzeDark,au+i*1.55,(ay0+ayS)/2,0.10,0.10,ayS-ay0,0.22);
        for(let y=ay0+2.5;y<ayS;y+=3.2) rw.panel(body,bronzeDark,au,y,0.10,aR*2,0.10,0.22);
      }
    }
    // Vertical columns of recessed reflective dark windows & metallic bronze louvers (05/07.jpg!)
    for(const wy of [19.5,24.2,28.9,33.6,38.3,43.0,47.7]){
      rw.panel(body,atriumGlass,-14.6,wy,0.16,2.4,2.6,0.08);
      rw.panel(body,graniteLight,-14.6,wy-1.4,0.22,2.7,0.22,0.26);
      rw.panel(body,louverDark,-6.2,wy,0.12,9.2,2.1,0.14);
      rw.panel(body,atriumGlass,14.8,wy,0.16,1.9,2.3,0.08);
    }
  }

  // (B) NW CORNER CHAMFER ([48.56,32.26]->[59.72,17.36], w=18.62 m, refs/05.jpg!)
  {
    const nw=edge([48.56,32.26],[59.72,17.36]);
    // Double-height glossy translucent Tiffany grid glass corner atop polished dark-granite plinth + sleek slim stainless trims (05.jpg!)
    nw.panel(base,graniteDark,0,0.42,0.26,18.7,0.85,0.32);
    nw.panel(base,innerDark,0,5.08,-0.02,18.2,8.30,0.16);
    nw.panel(base,turquoiseGlass,0,5.08,0.24,18.4,8.42,0.20);
    nw.panel(base,steelMat,0,9.34,0.32,18.7,0.14,0.30);
    nw.panel(base,steelMat,0,0.87,0.30,18.7,0.10,0.28);
    for(const s of [-1,1]) nw.panel(base,steelMat,s*9.25,5.08,0.30,0.10,8.52,0.22);
    // 3/F continuous reflective silver-glass horizontal ribbon band + compact metallic louver above (05.jpg!)
    nw.panel(body,atriumGlass,0,14.80,0.18,18.0,2.35,0.08);
    nw.panel(body,louverDark,-2.2,17.60,0.14,4.2,1.65,0.14);
    // Upper podium horizontal ribbon windows below Tower Two NW spine (05.jpg!)
    for(const wy of [41.2,45.0,48.8]){
      nw.panel(body,towerGlass,0,wy,0.12,15.4,1.95,0.10);
      nw.panel(body,graniteLight,0,wy-1.08,0.18,16.2,0.22,0.22);
    }
    // 5 stacked fine metallic bronze-grey louver grilles on right/Canal Rd side of NW corner (05.jpg!)
    for(const ly of [20.5,25.2,29.9,34.6,39.3]){
      nw.panel(body,louverDark,6.4,ly,0.14,3.8,2.5,0.18);
    }
  }

  // (C) CANAL ROAD EAST WEST FACADE (+X face, [59.72,17.36]->[59.38,-0.92], w=18.28 m, refs/05,14,18.jpg!)
  {
    const can=edge([59.72,17.36],[59.38,-0.92]);
    // Glossy translucent Tiffany grid glass wrap return atop dark-granite plinth + sleek brushed-steel cap/edge trims (05/14.jpg!)
    can.panel(base,graniteDark,-6.3,0.42,0.26,5.8,0.85,0.30);
    can.panel(base,innerDark,-6.3,5.08,-0.02,5.4,8.30,0.16);
    can.panel(base,turquoiseGlass,-6.3,5.08,0.24,5.6,8.42,0.20);
    can.panel(base,steelMat,-6.3,9.34,0.30,5.8,0.14,0.28);
    can.panel(base,steelMat,-6.3,0.87,0.30,5.8,0.10,0.28);
    can.panel(base,steelMat,-3.52,5.08,0.30,0.10,8.52,0.22);

    // REAL CARVED 7.7m-DEEP OPEN CARPARK EXIT TUNNEL (u = +1.8, z = 2.50..10.10, x = 51.8..59.5, 14.jpg!)
    // Portal granite surround piers & satin dark-grey header fascia
    can.panel(base,graniteLight,-2.25,2.45,0.18,0.75,4.90,0.48);
    can.panel(base,graniteLight, 5.85,2.45,0.18,0.75,4.90,0.48);
    can.panel(base,graniteDark,  1.80,5.30,0.22,8.40,1.20,0.34);
    // Recessed concrete tunnel interior walls, ceiling, bright overhead fluorescent light strips & ramp back wall!
    box(base,tunnelWall,55.7,2.45, 2.58,7.6,4.90,0.18);   // South tunnel wall
    box(base,tunnelWall,55.7,2.45,10.02,7.6,4.90,0.18);   // North tunnel wall
    box(base,tunnelWall,51.95,2.45,6.30,0.30,4.90,7.50);  // Recessed tunnel back ramp wall (spatial probe #4 target -> ~14.0m!)
    box(base,tunnelWall,55.7,4.82, 6.30,7.6,0.16,7.50);   // Tunnel ceiling soffit
    box(base,asphaltMat,55.7,0.02, 6.30,7.8,0.08,7.40);   // Tunnel driveway floor
    if(!far){
      // Overhead glowing fluorescent tube fixtures illuminating the tunnel depth (14.jpg!)
      for(const tx of [53.6,55.8,58.0]){
        box(base,lobbyGlow,tx,4.70,6.30,0.28,0.08,4.60);
      }
      // Subtle warm brown safety notice plaques on right-hand tunnel pier wall (abstract graphic, zero text, 14.jpg!)
      box(base,antiqueBronze,58.85,2.75,2.72,0.52,0.68,0.06);
      box(base,antiqueBronze,58.85,1.75,2.72,0.52,0.54,0.06);
      // Crisp white lane markings & exit directional arrow inside driveway
      box(base,ceilingWhite,56.5,0.07,6.30,5.2,0.02,0.14);
      box(base,ceilingWhite,58.6,0.07,4.55,1.6,0.02,0.18);
      box(base,ceilingWhite,58.6,0.07,8.05,1.6,0.02,0.18);
    }

    // Large metallic dark bronze-grey slatted ventilation louver wall directly above CARPARK EXIT (14.jpg!)
    can.panel(body,louverDark,1.8,9.30,0.14,7.6,5.90,0.20);
    // Upper Canal Road East podium: 3F glass ribbon + stacked metallic louvers + SW vertical window column (05/18.jpg!)
    can.panel(body,atriumGlass,0,14.80,0.16,16.8,2.30,0.08);
    for(const wy of [20.2,25.0,29.8,34.6,39.4,44.2,49.0]){
      can.panel(body,louverDark,-2.8,wy,0.14,6.4,2.45,0.18);
      can.panel(body,atriumGlass,5.6,wy,0.16,2.6,2.50,0.08);
      can.panel(body,graniteLight,5.6,wy-1.35,0.20,2.9,0.22,0.24);
    }
  }

  // (D) SHARP STREET EAST SOUTH REAR FACADE (-Z face, refs/11,16,18.jpg — ZERO BLANK MONOLITH & ZERO DEAD BLACK!)
  {
    const shW=edge([30.35,-33.08],[-17.43,-32.41]);
    // Solid-to-ground stepped setback wing on West end beside Tower Two SW glass spine (18.jpg!)
    shW.panel(body,graniteMain,-17.5,25.5,0.85,12.5,51.0,1.70);
    shW.panel(roof,graniteLight,-17.5,51.2,0.95,12.8,0.75,1.95);
    for(let y=10.5;y<=48.5;y+=3.82){
      shW.panel(body,innerDark,-20.2,y,1.66,3.4,1.25,0.18);
      shW.panel(body,atriumGlass,-20.2,y,1.72,3.2,1.15,0.08);
      shW.panel(body,innerDark,-14.6,y,1.66,3.4,1.25,0.18);
      shW.panel(body,atriumGlass,-14.6,y,1.72,3.2,1.15,0.08);
    }
    // Ground-level recessed service louvers & real luxury boutique bays WITH glazed entrance doors along Sharp St East (11.jpg!)
    const shopDarkBg=mat(0x201a16,.68,.12);
    for(const su of [-6.0, 2.5, 11.5, 19.0]){
      if(su>8){
        shW.panel(base,shopDarkBg,su,2.35,0.14,5.2,4.20,0.14);
        shW.panel(base,shopGlass,su,2.35,0.32,5.25,4.25,0.04);
        // Real stainless/bronze framed boutique double entrance doors on right half + display vitrine on left half!
        shW.panel(base,bronzeDark,su,4.49,0.30,5.38,0.08,0.16);
        shW.panel(base,bronzeDark,su,0.21,0.30,5.38,0.08,0.16);
        shW.panel(base,bronzeDark,su-2.64,2.35,0.30,0.08,4.36,0.16);
        shW.panel(base,bronzeDark,su+2.64,2.35,0.30,0.08,4.36,0.16);
        shW.panel(base,bronzeDark,su,3.02,0.31,5.24,0.09,0.12);
        shW.panel(base,bronzeDark,su+0.55,1.62,0.31,0.065,2.78,0.12);
        shW.panel(base,bronzeDark,su+1.55,1.62,0.31,0.055,2.78,0.10);
        shW.panel(base,chromeTrim,su+1.42,1.48,0.37,0.032,0.72,0.04);
        shW.panel(base,chromeTrim,su+1.68,1.48,0.37,0.032,0.72,0.04);
      }else{
        shW.panel(base,innerDark,su,2.30,-0.20,5.6,4.50,0.65);
        shW.panel(base,louverDark,su,2.30,0.10,5.2,4.20,0.16);
      }
      shW.panel(base,graniteLight,su,4.78,0.26,6.1,0.44,0.44);
    }
    shW.panel(base,bronzeDark,12.0,5.20,1.10,12.5,0.26,2.10);
    shW.panel(base,soffitWarm,12.0,5.02,1.05,12.0,0.10,1.90);
    // Cleanly separated upper floor windows & metallic bronze-grey louver bands
    for(let y=9.5;y<=47.5;y+=4.2){
      const isLouverBand=(y<14.0 || (y>30.0 && y<36.0));
      if(isLouverBand){
        shW.panel(body,louverDark,-2.0,y,0.14,17.5,2.05,0.16);
        for(const wu of [11.2,17.2]){
          shW.panel(body,atriumGlass,wu,y,0.12,2.6,2.15,0.10);
          shW.panel(body,graniteLight,wu,y-1.18,0.18,2.9,0.20,0.22);
        }
      }else{
        for(const wu of [-6.8,-0.8,5.2,11.2,17.2]){
          shW.panel(body,atriumGlass,wu,y,0.12,2.6,2.15,0.10);
          shW.panel(body,graniteLight,wu,y-1.18,0.18,2.9,0.20,0.22);
        }
      }
    }

    // East rear podium ([-17.43,-32.41]->[-49.21,-31.95], w=31.78 m, refs/11,16.jpg!)
    const shE=edge([-17.43,-32.41],[-49.21,-31.95]);
    shE.panel(base,creamPlinth,0,2.85,0.14,31.7,5.70,0.28);
    shE.panel(base,graniteLight,0,5.88,0.34,32.1,0.48,0.58);
    // Luxury boutique storefronts & real glazed entrance doors framed by razor-slim bronze mullions (rich dark interiors in close/details.js!)
    for(const [bi,vu] of [[-11.5,0],[-4.5,1],[2.5,2],[9.5,3]].map(([v,i])=>[i,v])){
      const isDoorBay=(bi===0 || bi===2);
      const yMid=isDoorBay?1.98:2.45, hWin=isDoorBay?3.86:2.85;
      shE.panel(base,shopDarkBg,vu,yMid,0.26,4.4,hWin,0.12);
      shE.panel(base,shopGlass, vu,yMid,0.42,4.45,hWin+0.05,0.03);
      shE.panel(base,bronzeDark,vu,yMid+hWin/2+0.04,0.39,4.58,0.075,0.14);
      shE.panel(base,bronzeDark,vu,yMid-hWin/2-0.04,0.39,4.58,0.075,0.14);
      shE.panel(base,bronzeDark,vu-2.25,yMid,0.39,0.075,hWin+0.14,0.14);
      shE.panel(base,bronzeDark,vu+2.25,yMid,0.39,0.075,hWin+0.14,0.14);
      if(isDoorBay){
        // Real stainless/bronze double boutique glass doors + transom bar + chrome pull handles!
        shE.panel(base,bronzeDark,vu,2.92,0.40,4.45,0.08,0.12);
        shE.panel(base,bronzeDark,vu-0.95,1.48,0.40,0.06,2.82,0.10);
        shE.panel(base,bronzeDark,vu+0.95,1.48,0.40,0.06,2.82,0.10);
        shE.panel(base,bronzeDark,vu,     1.48,0.40,0.05,2.80,0.10);
        shE.panel(base,chromeTrim,vu-0.14,1.38,0.46,0.03,0.72,0.04);
        shE.panel(base,chromeTrim,vu+0.14,1.38,0.46,0.03,0.72,0.04);
      }
    }
    shE.panel(body,louverDark,10.0,8.60,0.16,8.2,3.40,0.20);
    shE.panel(body,atriumGlass,-1.5,8.60,0.16,12.0,3.20,0.08);
    shE.panel(body,atriumGlass,-8.5,24.5,0.16,6.4,28.0,0.08);
    for(let y=12.5;y<=38.5;y+=4.2){
      if(!far) shE.panel(body,bronzeDark,-8.5,y,0.22,6.4,0.10,0.10);
      for(const wu of [1.0,6.5,12.0]){
        shE.panel(body,atriumGlass,wu,y,0.145,2.4,2.20,0.05);
        shE.panel(body,graniteLight,wu,y-1.20,0.18,2.7,0.20,0.22);
      }
    }
  }

  // (E) MATHESON STREET SOUTH-EAST PODIUM (-X face south of covered side entrance, refs/16.jpg!)
  //     Bright recessed Ferragamo-side boutique, recessed pale service door, lit fashion vitrine & classical corner corbels!
  {
    const matEdge=edge([-49.21,-31.95],[-69.71,-5.35]);
    // Smooth pale cream-limestone ground plinth + stepped stone cornice (16.jpg!)
    matEdge.panel(base,creamPlinth,-7.8,2.85,0.14,18.0,5.70,0.28);
    matEdge.panel(base,graniteLight,-7.8,5.88,0.36,18.4,0.48,0.62);
    matEdge.panel(base,graniteLight,-7.8,6.32,0.28,18.2,0.38,0.44);
    // Classical stepped granite corner corbel brackets at SE corner & side entrance transition (16.jpg upper right!)
    for(const cu of [-15.8, -1.0]){
      matEdge.panel(base,graniteLight,cu,6.95,0.42,2.6,0.52,0.72);
      matEdge.panel(base,graniteLight,cu,7.48,0.56,3.0,0.52,0.96);
      matEdge.panel(base,graniteMain, cu,8.02,0.64,3.2,0.58,1.10);
    }
    // Deeply recessed pale-stone service doorway with shadowed reveal, pale painted steel door & top bronze louver (16.jpg center!)
    matEdge.panel(base,graniteMid,-9.2,2.35,0.06,2.60,4.65,0.52);
    matEdge.panel(base,creamPlinth,-9.2,1.65,-0.16,2.15,3.20,0.16);
    matEdge.panel(base,bronzeDark,-9.2,1.65,-0.04,2.18,0.05,0.05);
    matEdge.panel(base,louverDark,-9.2,3.88,0.14,2.15,1.15,0.14);

    // Warmly illuminated luxury fashion display vitrine right of service door — slim 0.075 m bronze trim (photoreal showcase in details.js! 16.jpg!)
    const matDarkBg=mat(0x201a16,.68,.12);
    matEdge.panel(base,matDarkBg,-4.0,2.45,0.26,4.15,2.75,0.12);
    matEdge.panel(base,shopGlass,-4.0,2.45,0.42,4.20,2.80,0.03);
    matEdge.panel(base,bronzeDark,-4.0,3.87,0.39,4.34,0.075,0.14);
    matEdge.panel(base,bronzeDark,-4.0,1.03,0.39,4.34,0.075,0.14);
    matEdge.panel(base,bronzeDark,-6.13,2.45,0.39,0.075,2.92,0.14);
    matEdge.panel(base,bronzeDark,-1.87,2.45,0.39,0.075,2.92,0.14);

    // Warmly lit SE corner luxury boutique storefront WITH REAL GLAZED DOUBLE ENTRANCE DOORS + backlit golden fascia bar (16.jpg left!)
    matEdge.panel(base,matDarkBg,-13.4,1.98,0.26,3.85,3.80,0.12);
    matEdge.panel(base,lobbyGlow,-13.4,3.62,0.34,3.88,0.52,0.10);
    matEdge.panel(base,shopGlass,-13.4,1.98,0.42,3.90,3.84,0.03);
    matEdge.panel(base,bronzeDark,-13.4,3.94,0.39,4.04,0.075,0.14);
    matEdge.panel(base,bronzeDark,-13.4,0.10,0.39,4.04,0.075,0.14);
    matEdge.panel(base,bronzeDark,-15.38,2.02,0.39,0.075,3.92,0.14);
    matEdge.panel(base,bronzeDark,-11.42,2.02,0.39,0.075,3.92,0.14);
    matEdge.panel(base,bronzeDark,-13.4,2.88,0.40,3.90,0.08,0.12);
    matEdge.panel(base,bronzeDark,-14.32,1.46,0.40,0.06,2.76,0.10);
    matEdge.panel(base,bronzeDark,-12.48,1.46,0.40,0.06,2.76,0.10);
    matEdge.panel(base,bronzeDark,-13.40,1.46,0.40,0.05,2.74,0.10);
    matEdge.panel(base,chromeTrim,-13.54,1.38,0.46,0.03,0.72,0.04);
    matEdge.panel(base,chromeTrim,-13.26,1.38,0.46,0.03,0.72,0.04);

    // Upper Matheson St 2F–9F facade articulation: clean continuous reflective 2F window (NO thick black bar!) & bronze louvers (16.jpg!)
    matEdge.panel(body,atriumGlass,-12.5,9.50,0.16,5.2,3.60,0.08);
    matEdge.panel(body,louverDark,-4.8,9.50,0.14,5.8,3.10,0.16);
    for(let y=15.5;y<=37.5;y+=4.2){
      for(const wu of [-11.5,-4.5,2.5]){
        matEdge.panel(body,atriumGlass,wu,y,0.145,3.4,2.20,0.05);
        matEdge.panel(body,graniteLight,wu,y-1.20,0.18,3.6,0.20,0.22);
      }
    }
  }

  // (F) CLEAN STEPPED SW GRANITE TERRACE ANNEX (way/294351235, y = 0..11.8 m, ZERO black fortress bands! 18.jpg!)
  slab(body,graniteMain,ANNEX_POLY,0.0,Y.annexTop);
  slab(roof,roofLight,ANNEX_POLY,Y.annexTop,0.16);
  ring(ANNEX_POLY,(e,idx)=>{
    e.panel(roof,graniteLight,0,Y.annexTop+0.36,0.10,e.w+0.25,0.72,0.36);
    for(const y of [4.2,8.2]) e.panel(body,graniteLight,0,y,0.06,e.w-0.3,0.20,0.10);
  });
  // Wide bold polished dark granite feature fascia wrapping SW Annex face directly beneath Tower Two TIMES SQUARE signage (18.jpg bottom center!)
  {
    const swAnn7=edge([75.29,-25.39],[67.63,-33.62]);
    swAnn7.panel(body,graniteDark,0,6.20,0.14,10.6,6.8,0.20);
    swAnn7.panel(body,graniteLight,0,9.72,0.18,10.8,0.26,0.26);
    const swAnn6=edge([75.27,-16.49],[75.29,-25.39]);
    swAnn6.panel(body,graniteDark,0,6.20,0.14,8.2,6.8,0.20);
    swAnn6.panel(body,graniteLight,0,9.72,0.18,8.4,0.26,0.26);
    const swAnn5=edge([70.84,-11.94],[75.27,-16.49]);
    swAnn5.panel(body,graniteDark,0,6.20,0.14,5.8,6.8,0.20);
  }
  // Sharp Street East Carpark Entrance Portal at exact OSM location [52.06, -33.39]
  box(base,tunnelWall,56.5,2.25,-33.10,7.8,4.50,1.80);
  box(base,graniteDark,56.5,4.90,-33.52,8.4,0.95,0.36);
  box(base,mat(0xd8ae32,.7,.1),56.5,3.75,-33.78,7.4,0.22,0.16);
  box(base,louverDark,42.0,2.40,-33.25,4.2,3.40,0.18);
  box(base,louverDark,64.8,2.40,-33.62,3.4,3.40,0.18);
  // Annex rooftop HVAC plant screens
  box(roof,graniteMid,62.0,Y.annexTop+1.65,-21.5,11.0,3.1,8.5);
  box(roof,louverDark,62.0,Y.annexTop+1.70,-25.85,9.5,2.2,0.20);
  box(roof,louverDark,67.6,Y.annexTop+1.70,-21.5,0.20,2.2,7.2);

  // =========================================================================
  // 5. TWIN BOOMERANG OFFICE TOWERS (TOWER ONE 194 m & TOWER TWO 169 m)
  //    Matched precisely to 2014–2026 dated photos (01, 15, 18.jpg):
  //    - Finer, denser horizontal glass/granite ribbon rhythm (flH = 3.35 m, winH = 1.58 m)
  //    - Mid-tower mechanical/refuge louvers RECESSED ONLY INSIDE WINDOW BAYS (NEVER cutting granite piers!)
  //    - Clean flush rose-beige granite crowns with narrow inset bronze louver bays (NO black roof belt!)
  //    - ALL 5 semicircular-arched glass features (T1 NE narrow, T1 front, T1 SE, T2 NW, T2 SW wide!)
  //    - Tower Two SW projecting stepped granite side-wing + DEEP L-SHAPED GLASS CORNER SLOT (18.jpg!)
  // =========================================================================
  const rngW=hk.rng(19940413);

  function buildBoomerangTower(poly,yBase,yRefBot,yRefTop,yRoof,yTop,cfg){
    slab(body,graniteMain,poly,yBase,yRoof-yBase);

    const flH=3.35;
    const winH=1.58;

    ring(poly,(e,idx)=>{
      const isCornerShort=(e.w<6.2);
      const isT1NEPier=(cfg.isT1 && (idx===0||idx===12));
      const isT1FrontGlass=(cfg.isT1 && (idx===1||idx===2));
      const isT1InnerGlass=(cfg.isT1 && (idx===3||idx===4));
      const isT1SEArch=(cfg.isT1 && idx===11);
      const isT2SWSpine=(!cfg.isT1 && idx===2); // 39.62 m SW chamfer (18.jpg!)
      const isT2NWSpine=(!cfg.isT1 && idx===11);

      // Continuous vertical granite corner piers (NEVER sliced by louvers!)
      if(!isCornerShort){
        for(const s of [-1,1]){
          e.panel(body,graniteLight,s*(e.w/2-0.52),(yBase+yRoof)/2,0.24,0.96,yRoof-yBase,0.46);
        }
      }

      // (1) Tower One NE narrow-face top semicircular arched glass window (15.jpg top-left!)
      if(cfg.isT1 && idx===12){
        const aW=5.2, aY0=148.0, aYS=yRoof-4.8;
        e.panel(body,atriumGlass,0,(aY0+aYS)/2,0.14,aW,aYS-aY0,0.12);
        const aSh=new T.Shape(); aSh.absarc(0,0,aW/2,0,pi,false); aSh.closePath();
        const aM=new T.Mesh(new T.ShapeGeometry(aSh,far?8:16),atriumGlass);
        aM.position.set(...e.pt(0,aYS,0.22)); aM.rotation.y=e.r; body.add(aM);
      }

      // (2) Tower One front piazza top semicircular arched glass window (15.jpg top-right!)
      if(cfg.isT1 && idx===1){
        const aW=9.4, aY0=148.0, aYS=yRoof-6.2;
        e.panel(body,atriumGlass,0,(aY0+aYS)/2,0.14,aW,aYS-aY0,0.12);
        const aSh=new T.Shape(); aSh.absarc(0,0,aW/2,0,pi,false); aSh.closePath();
        const aM=new T.Mesh(new T.ShapeGeometry(aSh,far?10:18),atriumGlass);
        aM.position.set(...e.pt(0,aYS,0.22)); aM.rotation.y=e.r; body.add(aM);
      }

      // (3) Vertical continuous curtain-wall glass spines + SEMICIRCULAR ARCHED CROWN WINDOWS (15/18.jpg!)
      if(isT2SWSpine || isT2NWSpine || isT1SEArch){
        const spineW=isT2SWSpine?13.6:(isT2NWSpine?10.0:9.2);
        const spineU=isT2SWSpine?-3.0:0.0;
        const spineY0=isT2SWSpine?28.6:(isT2NWSpine?54.0:122.0);
        const spineArchY=yRoof-7.6;
        e.panel(body,atriumGlass,spineU,(spineY0+spineArchY)/2,0.18,spineW,spineArchY-spineY0,0.08);
        const aShape=new T.Shape();
        aShape.absarc(0,0,spineW/2,0,pi,false);
        aShape.closePath();
        const aMesh=new T.Mesh(new T.ShapeGeometry(aShape,far?12:24),atriumGlass);
        aMesh.position.set(...e.pt(spineU,spineArchY,0.24));
        aMesh.rotation.y=e.r;
        body.add(aMesh);
        // Dark charcoal-bronze curtain-wall mullion grid on the glass spine (18.jpg!)
        for(let u=spineU-spineW/2+1.1;u<=spineU+spineW/2-1.0;u+=1.82){
          e.panel(body,bronzeDark,u,(spineY0+spineArchY)/2,0.24,0.09,spineArchY-spineY0,0.10);
        }
        if(isT2SWSpine){
          // Clean stepped granite podium base backing center 3D "TIMES SQUARE / 時代廣場" (18.jpg!)
          e.panel(body,graniteMain,spineU,21.5,0.42,spineW+2.8,14.0,0.82);
          e.panel(body,graniteLight,spineU,28.7,0.48,spineW+3.2,0.46,0.92);

          // TOWER TWO SW 2-TIER PROJECTING STEPPED GRANITE SIDE-WING + DEEP 90° L-SHAPED GLASS CORNER SLOT (18.jpg!)
          // Mathematically verified inside ANNEX_POLY (minZ = -32.36 m > -33.08 m Sharp St East -> ZERO overhang over Sharp St East!)
          const wingU=7.4, wingW=7.2, dLow=7.20, dHigh=5.40, yMid=56.0, wingY0=11.8, wingY1=94.0;
          e.panel(body,graniteMain, wingU,(wingY0+yMid)/2,dLow/2, wingW,yMid-wingY0,dLow);
          e.panel(body,graniteLight,wingU,yMid+0.34,dLow/2+0.08, wingW+0.4,0.68,dLow+0.25);
          e.panel(body,graniteMain, wingU,(yMid+wingY1)/2,dHigh/2,wingW,wingY1-yMid,dHigh);
          e.panel(body,graniteLight,wingU,wingY1+0.36,dHigh/2+0.08,wingW+0.4,0.72,dHigh+0.25);

          // GLEAMING MULLIONED GLASS RETURN WALL ON LEFT CHEEK OF PROJECTING WING (u = +3.80 meets spine seamlessly at 90°!)
          {
            const retX=wingU-wingW/2-0.06;
            const addGlassReturn=(y0,y1,depth)=>{
              const pRet=e.pt(retX,(y0+y1)/2,depth/2);
              const retM=new T.Mesh(new T.BoxGeometry(0.14,y1-y0,depth-0.25),atriumGlass);
              retM.position.set(pRet[0],pRet[1],pRet[2]); retM.rotation.y=e.r; body.add(retM);
              if(!far){
                for(let gy=y0+3.35;gy<y1-1.0;gy+=3.35){
                  const pm=e.pt(retX-0.085,gy,depth/2);
                  const hm=new T.Mesh(new T.BoxGeometry(0.08,0.11,depth-0.20),bronzeDark);
                  hm.position.set(pm[0],pm[1],pm[2]); hm.rotation.y=e.r; body.add(hm);
                }
                for(let gz=1.4;gz<depth-0.6;gz+=1.7){
                  const pm=e.pt(retX-0.085,(y0+y1)/2,gz);
                  const vm=new T.Mesh(new T.BoxGeometry(0.08,y1-y0,0.09),bronzeDark);
                  vm.position.set(pm[0],pm[1],pm[2]); vm.rotation.y=e.r; body.add(vm);
                }
              }
            };
            addGlassReturn(28.6,yMid-0.2,dLow);
            addGlassReturn(yMid+0.4,wingY1-1.2,dHigh);
          }

          // Floor-by-floor deeply recessed narrow horizontal strip windows across BOTH tiers of the stepped granite wing (18.jpg!)
          for(let y=16.0;y<wingY1-1.8;y+=flH){
            const wd=(y<yMid)?dLow:dHigh;
            for(const wu of [wingU-1.65, wingU+1.65]){
              e.panel(body,innerDark,   wu,y,wd-0.08,2.55,1.08,0.26);
              e.panel(body,atriumGlass, wu,y,wd-0.02,2.40,0.96,0.08);
              e.panel(body,graniteLight,wu,y-0.60,wd+0.08,2.75,0.16,0.20);
            }
          }
          // BOLD PROUD DARK-BROWN METALLIC MECHANICAL LOUVER FLOOR BAND cutting across BOTH glass spine & left granite corner (18.jpg!)
          e.panel(body,innerDark, spineU,yRefBot+1.8,0.28,spineW+0.7,3.80,0.16);
          e.panel(body,louverDark,spineU,yRefBot+1.8,0.38,spineW+0.5,3.70,0.20);
          e.panel(body,innerDark, -14.2, yRefBot+1.8,0.28,6.2,       3.80,0.16);
          e.panel(body,louverDark,-14.2, yRefBot+1.8,0.38,6.0,       3.70,0.20);
        }
      }
      // Wrapping dark-brown mechanical louvers on Tower Two adjacent Canal Rd / SW corner flank at mid-height (18.jpg far-left!)
      if(!cfg.isT1 && (idx===0 || idx===1)){
        for(const ly of [82.0, 87.5, 93.8]){
          e.panel(body,louverDark,0,ly,0.24,e.w-2.2,3.40,0.20);
        }
      }

      if(isT1InnerGlass){
        e.panel(body,atriumGlass,0,(Y.podEast+yRoof-2)/2,0.14,e.w-1.4,yRoof-Y.podEast-2,0.12);
        const nM=Math.max(3,Math.floor(e.w/2.2));
        for(let k=0;k<=nM;k++){
          const u=-e.w/2+0.8+(e.w-1.6)*k/nM;
          e.panel(body,bronzeDark,u,(Y.podEast+yRoof-2)/2,0.22,0.08,yRoof-Y.podEast-2,0.10);
        }
      }
      // Tall gleaming reflective curtain glass wrap on Tower One +Z piazza corner above showcase (01/03/15.jpg!)
      if(isT1FrontGlass){
        const gY0=25.5, gY1=64.0;
        e.panel(body,atriumGlass,0,(gY0+gY1)/2,0.16,e.w-2.2,gY1-gY0,0.08);
        for(let y=gY0;y<=gY1;y+=3.35) e.panel(body,bronzeDark,0,y,0.22,e.w-2.2,0.10,0.10);
        const nM=Math.max(2,Math.floor((e.w-2.2)/2.2));
        for(let k=0;k<=nM;k++){
          const u=-(e.w-2.2)/2+(e.w-2.2)*k/nM;
          e.panel(body,bronzeDark,u,(gY0+gY1)/2,0.22,0.08,gY1-gY0,0.10);
        }
      }

      const yStart=(isT1NEPier||isT1FrontGlass)?64.0:(isT2NWSpine?56.0:yBase+2.0);
      const hasSpine=isT2SWSpine || isT2NWSpine;
      const spineW=isT2SWSpine?13.6:10.0;
      for(let y=yStart;y<yRoof-2.0;y+=flH){
        const inRefuge=(y>=yRefBot-0.6 && y<=yRefTop+0.2);
        if(inRefuge) continue;
        if(isT1InnerGlass){
          e.panel(body,bronzeDark,0,y,0.23,e.w-1.4,0.12,0.10);
          continue;
        }
        if(isCornerShort){
          if(!isT1NEPier && y>yBase+8){
            e.panel(body,towerGlass,0,y+flH*0.50,0.10,e.w*0.56,winH,0.10);
          }
          continue;
        }
        const stripW=e.w-2.1;
        if(hasSpine || (isT1SEArch && y>122.0) || (cfg.isT1 && (idx===1||idx===12) && y>148.0)){
          const spW=isT1SEArch?9.2:(cfg.isT1&&idx===12?5.2:(cfg.isT1&&idx===1?9.4:spineW));
          const spCen=isT2SWSpine?-3.0:0.0;
          const sideL=(e.w/2 + spCen - spW/2 - 1.2);
          const sideR=(e.w/2 - spCen - spW/2 - 1.2);
          if(sideL>1.1){
            const suL=-e.w/2+1.0+sideL/2;
            e.panel(body,towerGlass,suL,y+flH*0.50,0.10,sideL,winH,0.10);
            if(!far && rngW()<0.26) e.panel(body,nightWinMat,suL+(rngW()-.5)*sideL*0.3,y+flH*0.50,0.18,sideL*0.42,winH-0.22,0.03);
          }
          if(sideR>1.1 && !(isT2SWSpine && y<92.5)){
            const suR=e.w/2-1.0-sideR/2;
            e.panel(body,towerGlass,suR,y+flH*0.50,0.10,sideR,winH,0.10);
            if(!far && rngW()<0.26) e.panel(body,nightWinMat,suR+(rngW()-.5)*sideR*0.3,y+flH*0.50,0.18,sideR*0.42,winH-0.22,0.03);
          }
        }else{
          const rw=isT1NEPier?(e.w-3.6):stripW;
          e.panel(body,towerGlass,0,y+flH*0.50,0.10,rw,winH,0.10);
          if(!far){
            e.panel(body,graniteLight,0,y+0.08,0.14,e.w-1.2,0.14,0.12);
            const nLit=Math.max(1,Math.floor(rw/8.0));
            for(let b=0;b<nLit;b++){
              if(rngW()<0.32){
                const bu=(rngW()-0.5)*(rw-3.6);
                e.panel(body,nightWinMat,bu,y+flH*0.50,0.18,3.0+rngW()*3.0,winH-0.24,0.03);
              }
            }
          }
        }
      }

      // Mid-tower recessed metallic bronze-grey refuge/mechanical louvers ONLY inside window bay width (skip continuous glass inner wall!)
      if(!isCornerShort && !isT1InnerGlass){
        const refW=isT1NEPier?(e.w-3.8):(e.w-2.6);
        e.panel(body,louverDark,0,(yRefBot+yRefTop)/2,0.10,refW,yRefTop-yRefBot-0.25,0.16);
      }

      // Tower One NE Matheson/Percival corner (-X face idx===12): exact metallic louver positions from 01/03/12.jpg!
      if(cfg.isT1 && idx===12){
        for(const [lu,ly,lw,lh] of [
          [ 1.6, 11.4, 5.0, 3.6],
          [-2.6, 11.4, 1.1, 3.6],
          [ 1.2, 46.2, 2.1, 1.9],
          [ 1.2, 55.6, 2.2, 4.6],
        ]){
          e.panel(body,louverDark,lu,ly,0.10,lw,lh,0.16);
        }
        if(far){
          e.panel(base,antiqueBronze,0,19.4,0.18,11.6,1.3,0.14);
          e.panel(base,antiqueBronze,0,30.2,0.18,2.8,15.2,0.14);
        }
      }
      // Tower One +Z piazza corner (idx===1): projecting dark-bronze Gucci fascia with gold trim + bronze-framed tall editorial showcase (03/12.jpg!)
      if(cfg.isT1 && idx===1){
        // Projecting dark-bronze framed luxury storefront fascia with warm gold top/bottom cornice moldings (03/12.jpg!)
        e.panel(base,bronzeDark,0,9.50,0.22,13.8,2.86,0.44);
        e.panel(base,bronzeGold,0,10.96,0.34,14.1,0.14,0.52);
        e.panel(base,bronzeGold,0,8.04, 0.34,14.1,0.14,0.52);
        if(!far){
          for(let fu=-6.5;fu<=6.5;fu+=0.72){
            e.panel(base,antiqueBronze,fu,9.50,0.45,0.06,2.76,0.06);
          }
        }
        // Warm illuminated recessed boutique showcase below fascia (y = 6.6..8.0)
        e.panel(base,mat(0x28211c,.64,.12),0,7.25,0.12,12.8,1.38,0.14);
        e.panel(base,lobbyGlow,0,7.78,0.18,12.2,0.22,0.10);
        e.panel(base,shopGlass,0,7.25,0.28,12.8,1.38,0.04);
        // Projecting stepped dark-bronze & gold bezel frame for tall portrait editorial lightbox (w=6.8 m × h=11.0 m, 03/12.jpg!)
        e.panel(base,bronzeDark,0,19.50,0.22,7.10,11.30,0.38);
        e.panel(base,bronzeGold,0,19.50,0.42,6.72,10.92,0.08);
      }

      // CLEAN FLUSH GRANITE CROWN PARAPET — NO continuous chunky solid black roof belt! (15.jpg & 18.jpg!)
      const cH=yTop-yRoof;
      e.panel(roof,graniteMain,0,yRoof+(cH-0.08)/2,0.02,e.w+0.12,cH-0.08,0.84);
      // Narrow recessed metallic bronze-grey mechanical louver bay ONLY on major wide faces (proud clear of parapet face!)
      if(!isCornerShort && e.w>14.0 && !isT1NEPier){
        e.panel(roof,louverDark,0,yRoof+cH*0.56,0.49,e.w-5.2,cH*0.36,0.10);
      }
      // Crisp light-granite horizontal parapet cornice ledges & night crown trim (non-coplanar with graniteMain!)
      e.panel(roof,graniteLight,0,yRoof+0.30,0.22,e.w+0.32,0.50,0.94);
      e.panel(roof,graniteLight,0,yTop-0.38,0.24,e.w+0.40,0.76,1.00);
      e.panel(roof,crownGlowMat,0,yTop-1.05,0.52,e.w+0.36,0.40,0.20);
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
    penthouses:[[-58.0,4.5,11.5,9.5,5.2],[-27.0,-21.5,14.5,9.5,4.8]],
    solar:[[-58.5,5.0,9.5,6.5,0.0],[-25.5,-21.5,11.0,6.0,0.0]],
  });

  buildBoomerangTower(T2_POLY,Y.podWest,Y.t2RefBot,Y.t2RefTop,Y.t2Roof,Y.t2Top,{
    isT1:false,
    fans:[[27.0,-19.5],[34.5,-15.5],[42.5,-8.5]],
    penthouses:[[47.5,8.5,11.5,10.5,5.0],[11.0,-21.8,14.5,9.5,4.6]],
    solar:[[47.5,9.0,9.0,7.5,0.0],[10.5,-21.8,11.5,6.0,0.0]],
  });

  // Distant-map lightweight organic street-tree silhouettes (close tier uses natural branching HK_PROPS.garden broadleaf trees!)
  if(far){
    const farLeaf=mat(0x36522e,.88,.02), farBark=mat(0x52483e,.90,.02);
    for(const [tx,tz] of [[-61.0,32.2],[-46.0,32.2],[-31.0,32.2],[-16.0,32.2],[-1.5,32.2],[-79.8,10.2],[-57.5,-25.5],[-43.5,-33.5]]){
      tube(ground,farBark,tx,1.5,tz,0.16,3.0,0.22,6);
      const cr=new T.Mesh(new T.IcosahedronGeometry(2.2,1),farLeaf);
      cr.position.set(tx,4.6,tz); cr.scale.set(1.15,0.82,1.05);
      ground.add(cr);
    }
  }

  // =========================================================================
  // 6. CLOSE-UP METRIC SHADERS, 12 BLENDER 5.2 SCULPTED ASSETS & STREET LIFE
  //    (Loaded ONLY in mapExterior & viewer — NEVER in distant "map"!)
  // =========================================================================
  let matHooks=null, closeHooks=null;
  const R={
    Y,ANCHORS,
    graniteMain,graniteMid,graniteLight,creamPlinth,colGranite,mtrGranite,graniteDark,champagneStone,
    bronzeDark,bronzeGold,silverSign,tiffanySilver,antiqueBronze,steelMat,chromeTrim,aluMullion,louverDark,louverSilver,
    roofLight,piazzaStone,stepGranite,sidewalkMat,redRoadMat,asphaltMat,pebbleMat,roadYellowMat,
    ironBlack,monolithCharcoal,sculptureBlue,turquoiseGlass,frostedGlass,
    lobbyGlow,shopInterior,soffitWarm,ceilingWhite,atriumGlass,towerGlass,arcadeGlass,shopGlass,balustradeGlass,ledScreenMat,innerDark
  };
  if(!far && window.timesSquareMaterials){
    matHooks=window.timesSquareMaterials(kit,R);
  }
  if(!far && window.timesSquareDetails){
    closeHooks=window.timesSquareDetails(kit,R,matHooks);
  }

  root.userData.tick=()=>{
    if(closeHooks&&closeHooks.tick) closeHooks.tick();
  };

  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.15:1.0;
    nightWinMat.visible=isNight;
    crownGlowMat.emissiveIntensity=isNight?3.20:0.0;
    lobbyGlow.emissiveIntensity=isNight?1.55:0.72;
    shopInterior.emissiveIntensity=isNight?1.15:0.62;
    soffitWarm.emissiveIntensity=isNight?1.05:0.28;
    ledScreenMat.emissiveIntensity=isNight?1.35:0.52;
    if(matHooks&&matHooks.setNight) matHooks.setNight(isNight);
    if(closeHooks&&closeHooks.setNight) closeHooks.setNight(isNight);
  };

  // =========================================================================
  // 7. CURATED VIEWER CAMERA PRESETS (8 views matching landmark.json!)
  // =========================================================================
  return done({
    orbit:    {target:[-8,82,2],        theta:-0.74, phi:1.08, span:232, frameWidth:260},
    piazza:   {target:[-48,18,17],      theta:-0.78, phi:1.42, distance:66, fieldOfView:50},
    entrance: {target:[-33.0,16.5,9.5], theta:0.06,  phi:1.44, distance:34, fieldOfView:48},
    tvwall:   {target:[-8.5,12.5,21.5], theta:-0.82, phi:1.45, distance:34, fieldOfView:48},
    matheson: {target:[-62.0,6.5,-13.5],theta:-1.02, phi:1.47, distance:32, fieldOfView:48},
    rear:     {target:[4.0,22.0,-32.5], theta:3.02,  phi:1.38, distance:98, fieldOfView:48},
    west:     {target:[28.0,86.0,-6.0], theta:2.18,  phi:1.25, distance:266, fieldOfView:48},
    night:    {target:[-16,92,8],       theta:-0.76, phi:1.22, distance:292, fieldOfView:48,
               lightScale:[0.22,0.28,0.22], exposure:1.28,
               note:"銅鑼灣時代廣場夜景 · 雙塔冠頂燈帶、大電視幕牆、藍色圓環雕塑與街面店舖燈光示意"}
  });
};
