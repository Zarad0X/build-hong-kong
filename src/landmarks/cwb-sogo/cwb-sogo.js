// 銅鑼灣崇光百貨 · 東角中心 · SOGO Causeway Bay / East Point Centre (555 Hennessy Road, 1985 / 1993; 2017+ CVISION facade)
// Local metres with heading=-2.57° (OSM way 294141091, LandsD Z19 orthophoto, 2016-2025 Wikimedia Commons photography):
//   +Z faces 177° S onto Hennessy Road (curb z ≈ +22.0 m, Hong Kong Tramways rails at z ≈ +31.5 / +35.0 m)
//   +X faces  87° E onto East Point Road & Yee Wo Street Shibuya-style yellow-striped crosswalk
//   -Z faces 357° N onto Lockhart Road (MTR Causeway Bay Exit D1 & lift pavilion at x=+24.9, z=-20.8)
//   -X faces 267° W toward Cannon Street / neighboring 525 Hennessy Road
// Clears neighbors: donki (+164 m ENE) and times-square (-230 m SW) with >45 m buffer.
window.buildCwbSogo=detail=>{
  const kit=window.makeLandmarkParts("cwb-sogo",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box:rawBox,tube,beam,slab,edge,ring,body,base,roof,ground,done}=kit;
  const box=(g,m,w,h,d,x,y,z,r=0)=>rawBox(g,m,x,y,z,w,h,d,r);

  // =========================================================================
  // 1. EVIDENCE-CALIBRATED ARCHITECTURAL PALETTE (2017-2025 facade)
  // =========================================================================
  const alumWhite=mat(0xe3e6eb,.58,.08);         // Crisp 2017+ reclad pearl-white aluminum tower grid
  const alumMid=mat(0xcfd4dc,.62,.09);           // Subtle cool-silver spandrel shadow & recessed reveals
  const tileCream=mat(0xe0dcd2,.70,.04);         // Fine pearl-cream micro-tiled SE corner & Lockhart podium
  const whitePanel=mat(0xe9ebee,.50,.06);        // Smooth off-white Hennessy Rd architectural fascia panels
  const diamondMat=metal(0xe5e8ee,.30);          // 3D faceted origami aluminum diamond panels (catches raking light)
  const canopyMetal=metal(0xd5dae0,.36);         // Sloped corrugated silver aluminum SE corner canopy
  const steelMat=metal(0xaeb6bf,.38);            // Brushed stainless steel MTR lift pavilion & mullions
  const bronzeDark=metal(0x23252a,.30);          // Dark bronze/charcoal retail portal frames, LED bezel & lamp posts
  const graniteBase=mat(0x8e8378,.72,.05);       // Warm polished grey-beige granite (Old Wing lobby & plinths)
  const louverDark=mat(0x2f343c,.82,.12);        // Recessed mechanical louvers
  const roofDeck=mat(0x6d7278,.90,.02);          // Recessed roof membrane deck
  const roofLight=mat(0xc2c6cc,.78,.04);         // Pale-grey rooftop lift penthouse & skylight frames
  const chillerGreen=mat(0x2d8a62,.52,.10);      // Signature emerald-green rooftop chiller piping (refs/18.jpg)
  const frpGrey=mat(0xbcc2c8,.66,.06);           // Fiberglass cooling tower shells
  const mtrRed=mat(0x9b1b32,.46,.08);            // Iconic Hong Kong MTR burgundy-red & Old Wing lettering
  const sogoBlue=mat(0x0d64d4,.30,.18,{emissive:0x1068e8,emissiveIntensity:0.32});
  const sogoHalo=mat(0xfff4dd,.40,.02,{emissive:0xffe4aa,emissiveIntensity:0.35});
  const lobbyGlow=mat(0xfff1d4,.38,.02,{emissive:0xf7d08a,emissiveIntensity:0.78});
  const soffitWarm=mat(0xdccdb6,.58,.08,{emissive:0xffcc70,emissiveIntensity:0.32});
  const ledGold=mat(0xffe190,.35,.04,{emissive:0xf5b940,emissiveIntensity:0.55});
  const innerDark=mat(0x161b22,.92,.04);
  const nightWinMat=mat(0xffe1a4,.28,.02,{emissive:0xffcb6c,emissiveIntensity:1.50});
  nightWinMat.visible=false; // Hidden in daytime so sky-blue windows stay crisp!

  // Streetscape materials (HK Causeway Bay brick sidewalk, asphalt, yellow crosswalk, tram rails)
  const brickWalk=mat(0x9b796d,.88,.02);         // Classic Causeway Bay pinkish-terracotta concrete paving
  const curbGranite=mat(0x9c9890,.84,.02);       // Granite sidewalk curb
  const asphaltMat=mat(0x3b3f46,.95,.01);        // Hennessy Rd / Lockhart Rd / East Point Rd asphalt
  const yellowStripe=mat(0xe4b428,.82,.02);      // Iconic HK bright-yellow crosswalk & double-yellow lines
  const roadWhite=mat(0xdcdede,.86,.02);         // Lane dashes & stop bars
  const tramRail=metal(0x7c838b,.42);            // Hong Kong Tramways embedded steel rails

  // Reflective glazing (consistent names across map / mapExterior / viewer)
  const towerGlass=glass("tower_glass",0x345a7c,.52,88,1.7);
  const seamGlass=glass("seam_glass",0x24496c,.56,86,1.6);
  const shopGlass=glass("shop_glass",0x1c2b38,.36,10,2.0);
  shopGlass.transparent=true; shopGlass.opacity=0.42;

  // Metric surface shaders (auto-active in mapExterior & viewer via makeHKFinishes)
  hk.masonry(tileCream,0.45,0.45,1);
  hk.masonry(whitePanel,2.40,1.60,0);
  hk.masonry(graniteBase,1.20,0.80,0);
  hk.masonry(brickWalk,0.52,0.52,1);

  // =========================================================================
  // 2. EXACT OSM & ORTHOPHOTO ELEVATIONS & FOOTPRINTS (metres)
  // =========================================================================
  const Y={
    gFloor:0.0,
    canopyBot:4.55,    // SE corner canopy soffit & ground-floor flagship glass top
    canopyTop:5.90,    // SE corner canopy ridge
    podNorth:10.80,    // Lockhart Rd 2/F north podium terrace roof (refs/18.jpg)
    podSouth:11.60,    // Hennessy Rd white fascia top / CVISION bottom bezel
    seCornerTop:11.80, // Projecting SE SOGO corner micro-tile fascia top
    ledBot:11.60,      // Official CVISION LED billboard bottom (height = 19.20 m!)
    ledTop:30.80,      // Official CVISION LED billboard top (11.60 + 19.20 = 30.80 m)
    diaTop:41.00,      // Top of 3-row 3D faceted origami diamond band (3 x 3.40 = 10.2 m)
    nwStepTop:39.50,   // West Wing (New Wing) 9-storey north setback roof (refs/18.jpg)
    ewAnnexTop:49.00,  // East Wing (Old Wing) 12-storey chamfered north annex roof (refs/18.jpg, 08.jpg)
    ewWinTop:83.25,    // Top of 13 upper office floors on East Wing (41.0 + 13 x 3.25)
    ewParapet:87.50,   // East Wing white aluminum crown parapet
    ewDeck:84.50,      // East Wing recessed roof deck
    wwWinTop:82.60,    // Top of 13 upper office floors on West Wing (41.0 + 13 x 3.20)
    wwParapet:86.50,   // West Wing white aluminum crown parapet
    wwDeck:83.50,      // West Wing recessed roof deck
  };

  // Exact OSM way 294141091 ground lot polygon (CCW from top so outward normals face out)
  const LOT_POLY=[
    [-45.69,17.58],[-1.73,17.76],[39.69,17.92],[45.40,17.94],[49.57,17.97],
    [51.38,15.51],[50.37,12.08],[41.50,-17.97],[30.48,-18.04],[-1.61,-18.24],
    [-48.27,-18.24],[-48.27,-2.28],[-45.61,-2.34]
  ];

  // East Wing (Old Wing, 1985) chamfered 8-sided main tower footprint (ortho_grid.png + 12.jpg)
  const EW_POLY=[
    [5.0,17.55],[39.8,17.65],[44.5,12.95],[44.5,0.0],
    [40.0,-4.5],[5.0,-4.5],[0.5,0.0],[0.5,13.05]
  ];
  // East Wing projecting chamfered North Annex (ortho_grid.png + 12.jpg + 18.jpg + 08.jpg)
  const EW_ANNEX_POLY=[
    [16.5,-4.4],[42.4,-4.4],[41.5,-13.0],[38.2,-15.8],[19.5,-15.8],[16.5,-12.8]
  ];
  // West Wing (New Wing, 1993) main rectangular tower footprint (ortho_grid.png + 37.jpg + 18.jpg)
  const WW_POLY=[
    [-36.5,17.55],[-4.5,17.65],[-4.5,-8.5],[-36.5,-8.5]
  ];
  // West Wing north 9-storey setback step (18.jpg)
  const WW_NORTH_POLY=[
    [-35.5,-8.4],[-4.5,-8.4],[-4.5,-15.6],[-35.5,-15.6]
  ];
  // SE corner projecting 2-storey fascia crown (Hennessy x East Point corner, curated/03.jpg)
  const SE_CORNER_POLY=[
    [39.5,17.92],[49.57,17.97],[51.38,15.51],[46.65,-0.50],[41.2,-0.50],[39.5,12.5]
  ];

  // =========================================================================
  // 3. PODIUM BASE WITH REAL RECESSED ENTRANCES & ARCADES (y = 0 .. 11.8 m)
  // =========================================================================
  // Inner recessed structural core behind street portals (leaves real walkable entrance recesses!)
  const POD_CORE_POLY=[
    [-45.69,14.8],[44.0,14.8],[47.6,12.2],[40.0,-15.6],[-46.2,-15.6],[-46.2,-2.3],[-45.69,-2.3]
  ];
  slab(body,innerDark,POD_CORE_POLY,0.0,4.7);

  // Upper solid podium volume above ground-floor portals (y = 4.6 .. 10.8 m full lot)
  slab(body,tileCream,LOT_POLY,4.6,6.2);
  // South Hennessy Rd upper white architectural panel fascia (y = 4.8 .. 11.6 m, x = -36.5..+39.6)
  box(body,whitePanel,76.1,6.8,1.2,1.55,8.2,17.3);
  // West low podium extension fascia (x = -45.7..-36.5, y = 4.6..11.6)
  box(body,tileCream,9.2,7.0,20.0,-41.1,8.1,7.6);
  // West mechanical terrace parapet & roof (x = -48.27..-36.5, z = -18.2..-2.3, 18.jpg)
  box(body,tileCream,11.77,11.2,15.9,-42.38,5.6,-10.25);
  box(roof,roofDeck,10.8,0.2,14.8,-42.3,11.25,-10.25);

  // Projecting SE SOGO corner upper micro-tiled fascia (y = 5.6 .. 11.8 m, curated/03.jpg, 33.jpg, 38.jpg)
  slab(body,tileCream,SE_CORNER_POLY,5.6,6.2);
  // Dark bronze ground-to-mezzanine frame on SE corner & East Point Rd luxury bay (curated/02.jpg)
  // Hennessy Rd SE corner piers & recessed glass flagship entrance (x = +39.8..+49.5, z = +17.9)
  // Ground-floor warm interior lobby floor + glowing ceiling slab inside SE corner entrance
  box(base,graniteBase,10.8,0.12,3.4,44.4,0.06,16.2);
  box(base,lobbyGlow,10.4,0.18,3.2,44.4,4.42,16.2);
  box(base,lobbyGlow,9.2,4.2,0.18,44.4,2.2,14.85); // Warm lit cosmetics back display wall
  // Corner piers framing Hennessy SE flagship doorway (open doorway x = +41.6..+47.4, z = +15.0..+17.9)
  box(base,bronzeDark,1.2,4.6,0.7,40.3,2.3,17.65);
  box(base,tileCream,1.3,4.6,1.1,48.95,2.3,17.45);
  // Frameless glass entrance bay with open central sliding-door gap (clear ray path!)
  box(base,shopGlass,1.6,4.4,0.08,41.8,2.2,16.8);
  box(base,shopGlass,1.6,4.4,0.08,47.2,2.2,16.8);
  box(base,shopGlass,3.8,1.2,0.08,44.5,3.8,16.8); // Upper glass transom above 3.2m open doors
  box(base,steelMat,7.4,0.10,0.14,44.5,3.18,16.8); // Door header bar
  // 45° SE Chamfer ground pier + corner illuminated showcase frame (33.jpg, 38.jpg)
  const eSE=edge([49.57,17.97],[51.38,15.51]);
  eSE.panel(base,bronzeDark,0,2.3,-0.35,eSE.w+0.1,4.6,0.9);
  // East Point Road SE flagship entrance (edge from (51.38,15.51) to (46.65,-0.50), 38.jpg & curated/02.jpg)
  const eEP1=edge([51.38,15.51],[46.65,-0.50]);
  // Ground-floor warm interior + open doorway on south half of East Point Rd SE bay (u = -5.5..-0.8)
  eEP1.panel(base,lobbyGlow,-3.2,4.35,-1.5,5.6,0.16,2.8);
  eEP1.panel(base,lobbyGlow,-3.2,2.2,-2.6,5.2,4.1,0.18);
  eEP1.panel(base,bronzeDark,-7.3,2.3,-0.3,1.8,4.6,0.9); // South chamfer pier
  eEP1.panel(base,shopGlass,-5.6,2.2,-0.6,1.3,4.4,0.08);
  eEP1.panel(base,shopGlass,-1.1,2.2,-0.6,1.3,4.4,0.08);
  eEP1.panel(base,shopGlass,-3.35,3.8,-0.6,3.3,1.2,0.08); // Open 3.2m doorway below transom!
  // North half of East Point Rd SE bay: 2-level dark bronze flagship boutique (curated/02.jpg)
  eEP1.panel(base,bronzeDark,3.8,2.8,-0.25,8.6,5.6,0.7);
  eEP1.panel(base,shopGlass,3.8,1.5,-0.02,7.6,2.7,0.12);
  eEP1.panel(base,lobbyGlow,3.8,1.5,-0.45,7.4,2.5,0.20);
  eEP1.panel(base,shopGlass,3.8,4.1,-0.02,7.6,1.8,0.12);
  if(!far){
    for(let i=-3;i<=3;i++) eEP1.panel(base,bronzeDark,3.8+i*1.12,4.1,0.04,0.12,1.85,0.18);
  }

  // Central Hennessy Rd Flagship Entrance + MTR Causeway Bay Exit D2/D3 (x = -6.0..+6.8, z = +17.7, 34.jpg & 42.jpg)
  box(base,graniteBase,12.8,0.12,3.4,0.4,0.06,16.3);
  box(base,lobbyGlow,12.4,0.18,3.2,0.4,4.38,16.3);
  box(base,lobbyGlow,5.6,4.1,0.18,3.2,2.1,14.9); // SOGO central hall warm back glow
  box(base,steelMat,5.2,4.1,0.22,-2.6,2.1,14.95); // MTR Exit D2/D3 escalator vestibule back
  box(base,mtrRed,5.4,0.68,0.28,-2.6,4.05,17.65); // Iconic MTR burgundy portal header band
  box(base,bronzeDark,0.7,4.7,1.4,-5.9,2.35,17.1);
  box(base,bronzeDark,0.55,4.7,1.4,0.2,2.35,17.1); // Divider between MTR Exit D2/D3 & SOGO central door
  box(base,bronzeDark,0.7,4.7,1.4,6.7,2.35,17.1);
  // Central SOGO entrance open sliding glass doors (x = +1.0..+5.8 open below y=3.2 m!)
  box(base,shopGlass,5.8,1.2,0.08,3.45,3.8,16.9);
  box(base,sogoBlue,5.8,0.42,0.18,3.45,4.45,17.55); // Blue backlit SOGO transom valance (42.jpg)

  // East-central Hennessy Rd luxury ground-floor storefronts (x = +7.0..+39.7, 34.jpg & 07.jpg)
  box(base,bronzeDark,32.6,4.8,1.4,23.35,2.4,17.2);
  for(let i=0;i<5;i++){
    const sx=10.3+i*6.4;
    box(base,lobbyGlow,5.1,3.35,0.22,sx,1.95,17.78);
    box(base,shopGlass,5.25,3.5,0.08,sx,1.95,17.94);
    if(!far){
      box(base,bronzeDark,0.12,3.45,0.14,sx-1.7,1.95,17.96);
      box(base,bronzeDark,0.12,3.45,0.14,sx+1.7,1.95,17.96);
    }
  }
  // West-end New Wing Office Entrance (03.jpg: x = -33.2..-25.8, z = +17.6) + flanking retail bays
  box(base,tileCream,19.4,4.8,1.5,-15.8,2.4,17.1); // Between New Wing entrance & MTR D2
  for(let i=0;i<3;i++){
    const sx=-22.0+i*6.2;
    box(base,bronzeDark,5.4,3.8,0.4,sx,2.0,17.65);
    box(base,lobbyGlow,4.8,3.25,0.22,sx,1.9,17.75);
    box(base,shopGlass,4.95,3.4,0.08,sx,1.9,17.90);
  }
  // New Wing recessed lobby portal (03.jpg: tiled cheeks, warm glowing ceiling troughs, open doors!)
  box(base,graniteBase,7.2,0.12,3.4,-29.5,0.06,16.2);
  box(base,lobbyGlow,6.4,0.20,3.2,-29.5,4.15,16.2);
  box(base,lobbyGlow,5.2,3.8,0.20,-29.5,2.0,14.85);
  box(base,tileCream,1.4,4.8,1.6,-33.1,2.4,17.0);
  box(base,tileCream,1.4,4.8,1.6,-25.9,2.4,17.0);
  box(base,shopGlass,5.4,1.25,0.08,-29.5,3.55,16.95); // Glass transom bearing "EAST POINT CENTRE 新翼"
  // Overhanging sloped silver canopy over New Wing entrance (visible bottom-left of 37.jpg & 34.jpg!)
  box(base,canopyMetal,9.4,0.42,2.45,-29.5,4.85,18.75);
  box(base,soffitWarm,9.1,0.08,2.15,-29.5,4.62,18.65);
  // Far-west ground retail (x = -45.7..-33.8)
  box(base,bronzeDark,11.9,4.8,1.5,-39.75,2.4,17.05);
  box(base,shopGlass,9.6,3.4,0.14,-39.75,1.9,17.78);
  box(base,lobbyGlow,9.2,3.1,0.18,-39.75,1.9,17.42);

  // East Point Rd northern podium (from (46.65,-0.50) to (41.50,-17.97), curated/04.jpg & 04.jpg)
  const eEP2=edge([46.65,-0.50],[41.50,-17.97]);
  eEP2.panel(body,tileCream,0,5.7,-0.4,eEP2.w+0.3,11.4,1.2);
  // Old Wing office entrance recess (04.jpg: granite surround, ribbed soffit, recessed lobby)
  eEP2.panel(base,graniteBase,-5.2,2.3,0.15,5.8,4.6,0.45);
  eEP2.panel(base,lobbyGlow,-5.2,2.0,-0.45,3.8,3.6,0.20);
  eEP2.panel(base,shopGlass,-5.2,2.0,0.05,3.8,3.6,0.10);
  // NE corner luxury black-granite 2-storey corner boutique (curated/04.jpg)
  eEP2.panel(base,bronzeDark,5.6,2.7,0.18,6.4,5.4,0.65);
  eEP2.panel(base,shopGlass,5.6,1.8,0.48,5.0,3.2,0.12);
  eEP2.panel(base,lobbyGlow,5.6,1.8,0.12,4.8,3.0,0.18);

  // North Lockhart Rd 2/F podium (z = -18.2 m, x = -48.2..+41.5, 18.jpg, curated/04.jpg, 05.jpg)
  const eNorth=edge([41.50,-17.97],[-48.27,-18.24]);
  // Ground-floor dark-marble luxury storefronts along Lockhart Rd + MTR Exit D1 / SOGO back portal
  for(let i=0;i<7;i++){
    const u=-36+i*12.0;
    if(Math.abs(u-1.6)<5.5) continue; // Keep MTR Exit D1 / Lockhart entrance at x≈-1.6 open!
    eNorth.panel(base,bronzeDark,u,2.55,0.12,10.6,5.1,0.55);
    eNorth.panel(base,shopGlass,u,1.75,0.38,9.2,3.1,0.12);
    eNorth.panel(base,lobbyGlow,u,1.75,0.05,8.8,2.9,0.18);
  }
  // Lockhart Rd NE corner black portal wrapping from East Point Rd (curated/04.jpg)
  box(base,bronzeDark,8.5,5.4,0.8,37.4,2.7,-18.1);
  box(base,shopGlass,6.8,3.2,0.12,37.4,1.8,-18.5);
  box(base,lobbyGlow,6.4,3.0,0.18,37.4,1.8,-18.15);
  // Lockhart Rd central MTR Exit D1 & SOGO north entrance (OSM [-1.61, -18.25])
  box(base,mtrRed,6.2,0.7,0.4,-1.6,4.2,-18.35);
  box(base,lobbyGlow,5.2,3.6,0.2,-1.6,1.9,-16.8);
  box(base,bronzeDark,0.6,4.6,1.5,-4.6,2.3,-17.6);
  box(base,bronzeDark,0.6,4.6,1.5,1.4,2.3,-17.6);
  // 2/F podium terrace parapet & roof skylights on Lockhart Rd terrace (18.jpg)
  box(roof,roofDeck,88.0,0.2,4.5,-3.2,10.85,-16.0);
  box(roof,tileCream,89.6,0.9,0.4,-3.4,11.25,-18.05);
  for(const sx of [6.0,11.8]){
    box(roof,roofLight,4.8,1.1,2.6,sx,11.45,-14.8);
    box(roof,towerGlass,4.4,0.25,2.2,sx,12.05,-14.8);
  }

  // =========================================================================
  // 4. WORLD-FAMOUS GIANT 71.68 m x 19.20 m CVISION OUTDOOR LED MEGA-BILLBOARD
  //    (x = -34.5 .. +37.2, y = 11.6 .. 30.8 m, z = +18.35 m; 37.jpg, 34.jpg, 07.jpg)
  // =========================================================================
  const LED_W=71.68, LED_H=19.20, LED_X=1.35, LED_Y=Y.ledBot+LED_H*0.5, LED_Z=18.25;
  // Dark structural chassis & stepped outer bezel
  box(body,bronzeDark,LED_W+0.9,LED_H+0.9,0.95,LED_X,LED_Y,LED_Z-0.25);
  // Crisp outer perimeter frame rails (proud of screen surface for true architectural shadow!)
  box(body,bronzeDark,LED_W+1.0,0.48,1.12,LED_X,Y.ledTop+0.24,LED_Z-0.12);
  box(body,bronzeDark,LED_W+1.0,0.52,1.12,LED_X,Y.ledBot-0.26,LED_Z-0.12);
  box(body,bronzeDark,0.48,LED_H+0.9,1.12,LED_X-LED_W*0.5-0.24,LED_Y,LED_Z-0.12);
  box(body,bronzeDark,0.48,LED_H+0.9,1.12,LED_X+LED_W*0.5+0.24,LED_Y,LED_Z-0.12);

  // Far-tier vibrant LED screen plate (in !far replaced/overlaid by crisp 1024x288 original artwork in close/details.js!)
  const ledFarMat=mat(0x1b4b8a,.30,.05,{emissive:0x2b7bd6,emissiveIntensity:0.55});
  if(far){
    box(body,ledFarMat,LED_W,LED_H,0.12,LED_X,LED_Y,LED_Z+0.28);
    // Simplified SE corner canopy & blue SOGO signs for distant map readability
    const eH_SE=edge([39.69,17.92],[49.57,17.97]);
    eH_SE.panel(base,canopyMetal,0,5.05,1.25,10.2,1.05,2.55);
    eH_SE.panel(base,sogoBlue,0,8.75,0.22,7.2,1.75,0.25);
    eSE.panel(base,canopyMetal,0,5.05,1.25,eSE.w+0.9,1.05,2.55);
    eSE.panel(base,sogoBlue,0,8.75,0.22,2.0,2.0,0.25);
    eEP1.panel(base,canopyMetal,-0.5,5.05,1.25,15.5,1.05,2.55);
    eEP1.panel(base,sogoBlue,-2.4,8.75,0.22,7.2,1.75,0.25);
    box(base,sogoBlue,8.4,1.75,0.25,1.2,8.1,18.02); // Central Hennessy Rd SOGO sign
  }

  // =========================================================================
  // 5. TOWER CORE MASSING & 3D DIAMOND FACETED BAND BACKING (y = 11.6 .. 87.5 m)
  // =========================================================================
  // Backing volumes for the lower-mid floors (behind LED & diamond band: y = 10.8 .. 41.0 m)
  slab(body,alumWhite,EW_POLY,11.6,29.4);
  slab(body,alumWhite,WW_POLY,11.6,29.4);
  // Central recessed glazed staircase core between Old Wing & New Wing (x = -4.5..+0.5, 37.jpg, 17.jpg, 18.jpg)
  // On South face, diamond band bridges continuously below y=41.0 m (z=15.5..17.6);
  // recessed glass core runs full height y=10.8..86.5 m (z=-4.6..15.4) so North recess is 100% sealed to podium roof!
  box(body,alumWhite,9.6,29.4,2.4,0.25,26.3,16.4);
  box(body,seamGlass,5.4,75.7,20.0,-2.0,48.65,5.4);
  // Silver horizontal spandrel transoms & vertical mullions across the recessed glazed seam (South above 41m, North full height)
  for(let y=11.6;y<=84.5;y+=3.25){
    if(y>=40.8) box(body,alumMid,5.4,0.34,0.26,-2.0,y,15.48);
    box(body,alumMid,5.4,0.34,0.26,-2.0,y,-4.65);
  }
  if(!far){
    for(const mx of [-3.6,-2.0,-0.4]){
      box(body,steelMat,0.14,45.5,0.22,mx,63.75,15.52);
      box(body,steelMat,0.14,75.5,0.22,mx,48.65,-4.68);
    }
  }

  // East Wing projecting chamfered North Annex (non-overlapping vertical bands -> ZERO Z-fighting!)
  slab(body,alumWhite,EW_ANNEX_POLY,10.8,10.2);       // 10.8 .. 21.0 m (behind diamond band)
  slab(body,towerGlass,EW_ANNEX_POLY,21.0,26.0);      // 21.0 .. 47.0 m (8 office floors)
  // Hollow perimeter parapet on North Annex (47.0 .. 49.0 m) leaving recessed terrace open
  for(let i=0;i<EW_ANNEX_POLY.length;i++){
    const e=edge(EW_ANNEX_POLY[i],EW_ANNEX_POLY[(i+1)%EW_ANNEX_POLY.length]);
    e.panel(body,alumWhite,0,48.0,-0.32,e.w+0.36,2.0,0.72);
  }

  // West Wing north 9-storey setback step (non-overlapping vertical bands -> ZERO Z-fighting!)
  slab(body,alumWhite,WW_NORTH_POLY,10.8,3.2);        // 10.8 .. 14.0 m base plinth
  slab(body,towerGlass,WW_NORTH_POLY,14.0,24.0);      // 14.0 .. 38.0 m (8 storeys)
  for(let i=0;i<WW_NORTH_POLY.length;i++){
    const e=edge(WW_NORTH_POLY[i],WW_NORTH_POLY[(i+1)%WW_NORTH_POLY.length]);
    e.panel(body,alumWhite,0,38.75,-0.32,e.w+0.36,1.5,0.72);
  }

  // Upper East Wing (Old Wing) tower core (41.0..83.25) + HOLLOW crown parapet (83.25..87.50, open roof well!)
  slab(body,towerGlass,EW_POLY,41.0,42.25);
  for(let i=0;i<EW_POLY.length;i++){
    const e=edge(EW_POLY[i],EW_POLY[(i+1)%EW_POLY.length]);
    e.panel(body,alumWhite,0,85.375,-0.36,e.w+0.44,4.25,0.88);
  }
  // Upper West Wing (New Wing) tower core (41.0..82.60) + HOLLOW crown parapet (82.60..86.50, open roof well!)
  slab(body,towerGlass,WW_POLY,41.0,41.60);
  for(let i=0;i<WW_POLY.length;i++){
    const e=edge(WW_POLY[i],WW_POLY[(i+1)%WW_POLY.length]);
    e.panel(body,alumWhite,0,84.55,-0.36,e.w+0.44,3.90,0.88);
  }

  // =========================================================================
  // 6. ARCHITECTURAL FACADE GRID: EAST WING (SQUARE PUNCH GRID) & WEST WING (HORIZONTAL RIBBONS)
  //    Verified against refs/37.jpg, 34.jpg, 08.jpg, 18.jpg, 36.jpg
  // =========================================================================
  // Helper: clad any tower edge with horizontal spandrels + vertical piers + optional night windows
  function cladEdge(p0,p1,y0,nFloors,floorH,bayW,pierW,spandrelH,addNight){
    const e=edge(p0,p1);
    const nBays=Math.max(1,Math.round(e.w/bayW));
    const step=e.w/nBays;
    // Continuous horizontal white aluminum floor spandrel bands
    for(let f=0;f<=nFloors;f++){
      const sy=y0+f*floorH;
      e.panel(body,alumWhite,0,sy,0.14,e.w+0.34,spandrelH,0.34);
    }
    // Vertical white aluminum pier mullions (East Wing wider crisp grid; West Wing slimmer ribs)
    for(let i=0;i<=nBays;i++){
      const u=-e.w*0.5+i*step;
      const pw=(i===0||i===nBays)?Math.max(pierW,0.48):pierW;
      e.panel(body,alumWhite,u,y0+nFloors*floorH*0.5,0.16,pw,nFloors*floorH+spandrelH,0.38);
    }
    // Night-only warmly lit office windows (hidden in daytime via nightWinMat.visible=false!)
    if(!far&&addNight){
      for(let f=0;f<nFloors;f++){
        const wy=y0+(f+0.5)*floorH;
        for(let i=0;i<nBays;i++){
          const h=Math.sin((f+1)*12.9898+(i+1)*78.233+p0[0]*0.37)*43758.5453;
          const frac=h-Math.floor(h);
          if(frac<0.46){
            const u=-e.w*0.5+(i+0.5)*step;
            e.panel(body,nightWinMat,u,wy,0.08,step-pierW-0.18,floorH-spandrelH-0.14,0.08);
          }
        }
      }
    }
  }

  // East Wing (Old Wing) upper 13 storeys (y = 41.0 .. 83.25 m, 13 x 3.25 m) — crisp square-grid white piers!
  for(let i=0;i<EW_POLY.length;i++){
    const a=EW_POLY[i], b=EW_POLY[(i+1)%EW_POLY.length];
    cladEdge(a,b,41.0,13,3.25,2.22,0.52,1.18,true);
  }
  // East Wing recessed north bay & NW chamfer west of North Annex (x=+0.5..+16.5) have windows down to podium (18.jpg!)
  box(body,towerGlass,11.6,27.0,0.3,10.8,27.5,-4.52);
  cladEdge([16.5,-4.5],[5.0,-4.5],14.0,8,3.375,2.22,0.52,1.18,true);
  const eNWc=edge([5.0,-4.5],[0.5,0.0]);
  eNWc.panel(body,towerGlass,0,27.5,0.04,eNWc.w,27.0,0.22);
  cladEdge([5.0,-4.5],[0.5,0.0],14.0,8,3.375,2.22,0.48,1.18,true);
  // East Wing North Projecting Chamfered Annex (y = 21.0 .. 47.0 m, 8 x 3.25 m, 08.jpg & 18.jpg)
  for(let i=1;i<EW_ANNEX_POLY.length;i++){
    const a=EW_ANNEX_POLY[i], b=EW_ANNEX_POLY[(i+1)%EW_ANNEX_POLY.length];
    cladEdge(a,b,21.0,8,3.25,2.22,0.48,1.15,true);
  }

  // West Wing (New Wing) upper 13 storeys (y = 41.0 .. 82.60 m, 13 x 3.20 m) — horizontal ribbon emphasis (37.jpg)!
  for(let i=0;i<WW_POLY.length;i++){
    const a=WW_POLY[i], b=WW_POLY[(i+1)%WW_POLY.length];
    cladEdge(a,b,41.0,13,3.20,2.28,0.28,1.32,true);
  }
  // West Wing lower west flank (-X side, y = 14.0..30.8 m): architectural panel joints, louvers & service stair slits (36.jpg!)
  for(let fy=15.8;fy<=28.8;fy+=3.25){
    box(body,louverDark,0.22,1.45,4.2,-36.56,fy,-2.5);
    box(body,towerGlass,0.22,1.45,2.4,-36.56,fy,9.5);
    box(body,alumMid,0.18,0.24,25.6,-36.54,fy-1.1,4.5);
  }
  // West Wing North 9-storey setback step (y = 14.0 .. 38.0 m, 8 x 3.0 m, 18.jpg)
  for(let i=1;i<WW_NORTH_POLY.length;i++){
    const a=WW_NORTH_POLY[i], b=WW_NORTH_POLY[(i+1)%WW_NORTH_POLY.length];
    cladEdge(a,b,14.0,8,3.0,2.30,0.30,1.25,true);
  }

  // Subtle vertical architectural joint grooves on the white crown parapets (37.jpg, 08.jpg)
  if(!far){
    for(const [poly,yTop,hPar] of [[EW_POLY,Y.ewParapet,4.25],[WW_POLY,Y.wwParapet,3.90]]){
      for(let i=0;i<poly.length;i++){
        const e=edge(poly[i],poly[(i+1)%poly.length]);
        e.panel(roof,alumMid,0,yTop+0.12,0.16,e.w+0.36,0.24,0.42); // Crisp coping cap
      }
    }
  }

  // =========================================================================
  // 7. ROOFTOP PENTHOUSES, COOLING DECKS & HVAC (ortho_grid.png + 18.jpg)
  // =========================================================================
  // East Wing recessed roof deck (y = 84.5 m) & SW lift motor / mechanical penthouse
  slab(roof,roofDeck,EW_POLY.map(([x,z])=>[x*0.96+0.9,z*0.92+0.5]),Y.ewDeck,0.25);
  box(roof,roofLight,11.5,4.4,12.5,8.8,Y.ewDeck+2.2,8.2); // Prominent SW pale-grey penthouse (ortho_grid.png)
  box(roof,louverDark,10.2,2.2,0.2,8.8,Y.ewDeck+2.4,14.55);
  box(roof,louverDark,10.2,2.2,0.2,8.8,Y.ewDeck+2.4,1.85);
  // Central white skylight/vent housings & eastern mechanical units (ortho_grid.png)
  for(const [rx,rz] of [[19.5,2.5],[19.5,9.5],[27.0,2.5],[27.0,9.5]]){
    box(roof,roofLight,4.2,1.6,3.4,rx,Y.ewDeck+0.8,rz);
  }
  box(roof,roofLight,6.2,3.4,12.8,37.5,Y.ewDeck+1.7,6.2); // East mechanical bay
  box(roof,louverDark,0.25,2.4,11.2,34.35,Y.ewDeck+1.8,6.2);

  // West Wing recessed roof deck (y = 83.5 m) + east plant room + 4 cooling tower bases (ortho_grid.png + 18.jpg)
  box(roof,roofDeck,30.2,0.25,24.2,-20.5,Y.wwDeck,4.5);
  box(roof,roofLight,8.6,3.8,14.5,-11.5,Y.wwDeck+1.9,3.5); // East mechanical penthouse
  box(roof,louverDark,7.6,2.2,0.25,-11.5,Y.wwDeck+2.0,10.85);
  box(roof,roofLight,6.5,2.2,5.5,-11.5,Y.wwDeck+1.1,-4.2);
  // Signature emerald-green insulated chiller pipe rack (visible top-right in 18.jpg!)
  for(let i=0;i<3;i++){
    box(roof,chillerGreen,0.34,0.34,17.0,-21.5+i*0.9,Y.wwDeck+1.6,3.2);
  }
  box(roof,chillerGreen,7.5,0.34,0.34,-18.0,Y.wwDeck+1.6,10.0);
  box(roof,chillerGreen,7.5,0.34,0.34,-18.0,Y.wwDeck+1.6,-3.2);
  // Far-tier cooling tower cylinders (in !far replaced by Blender sogoCoolingTower!)
  const COOLING_POS=[
    [-27.2,Y.wwDeck+0.2,-3.8],[-27.2,Y.wwDeck+0.2,1.2],[-27.2,Y.wwDeck+0.2,6.2],[-27.2,Y.wwDeck+0.2,11.2],
    [32.5,Y.ewDeck+0.2,2.5],[32.5,Y.ewDeck+0.2,9.5]
  ];
  if(far){
    for(const [cx,cy,cz] of COOLING_POS) tube(roof,frpGrey,cx,cy+1.7,cz,2.05,3.4,1.55,12);
  }
  // North Annex & New Wing step terrace decks
  box(roof,roofDeck,22.0,0.2,9.5,29.5,Y.ewAnnexTop-0.8,-9.8);
  box(roof,roofLight,4.2,1.6,3.2,28.5,Y.ewAnnexTop,-10.0);
  box(roof,roofDeck,29.5,0.2,6.2,-20.0,Y.nwStepTop-0.7,-12.0);
  // West low podium terrace silver HVAC ducts (bottom-right of 18.jpg!)
  if(!far){
    box(roof,steelMat,1.4,1.2,11.0,-40.5,11.95,-9.5);
    box(roof,steelMat,1.1,0.9,9.5,-43.2,11.8,-10.5);
  }

  // =========================================================================
  // 8. CAUSEWAY BAY STREETSCAPE, SHIBUYA CROSSWALK & TRAMWAY (cwb-sogo_ground)
  //    Strict bounds: x in [-52, +68], z in [-30, +42] -> ZERO overlap with donki / times-square!
  // =========================================================================
  // Base asphalt roadbed covering Hennessy Rd (south), East Point Rd (east), Lockhart Rd (north)
  box(ground,asphaltMat,120.0,0.16,72.0,8.0,-0.12,6.0);

  // Raised Hong Kong terracotta-brick sidewalk island around East Point Centre
  // East Point Rd curb extends cleanly outside the 2.65 m SE corner canopy so sidewalk streetlamps stand clear!
  const WALK_POLY=[
    [-49.5,22.0],[53.2,22.2],[55.5,17.2],[45.8,-22.0],[-50.5,-22.2]
  ];
  slab(ground,brickWalk,WALK_POLY,-0.04,0.18);
  // Crisp granite sidewalk curb edge along Hennessy Rd, East Point Rd & Lockhart Rd
  const curbEdges=[
    [[-49.5,22.0],[53.2,22.2]],
    [[53.2,22.2],[55.5,17.2]],
    [[55.5,17.2],[45.8,-22.0]],
    [[45.8,-22.0],[-50.5,-22.2]]
  ];
  for(const [a,b] of curbEdges){
    const e=edge(a,b);
    e.panel(ground,curbGranite,0,0.06,0.06,e.w+0.12,0.18,0.22);
  }
  // Opposite-side (south Hysan/Jardine's Bazaar edge & east Island Centre edge) narrow sidewalk shoulders
  box(ground,brickWalk,120.0,0.16,3.2,8.0,0.04,40.4);
  const eEastOpp=edge([63.0,-22.0],[67.6,18.0]);
  eEastOpp.panel(ground,brickWalk,0,0.04,1.6,41.0,0.16,3.2);

  // Hong Kong Tramways double embedded steel tracks running down Hennessy Road -> Yee Wo Street (ortho_grid.png)
  for(const tz of [30.8,31.9,34.4,35.5]){
    box(ground,tramRail,118.0,0.04,0.09,8.0,-0.01,tz);
  }
  // Subtle road lane dashes along Hennessy Rd west of crosswalk
  for(let lx=-46;lx<=30;lx+=7.5){
    box(ground,roadWhite,3.2,0.03,0.16,lx,-0.02,26.2);
    box(ground,roadWhite,3.2,0.03,0.16,lx,-0.02,37.8);
  }
  // Double-yellow Hong Kong no-stopping lines along Hennessy Rd & Lockhart Rd curbs
  for(const dz of [22.55,22.92]) box(ground,yellowStripe,84.0,0.03,0.12,-7.0,-0.02,dz);
  for(const dz of [-22.55,-22.92]) box(ground,yellowStripe,92.0,0.03,0.12,-2.5,-0.02,dz);

  // THE FAMOUS CAUSEWAY BAY SHIBUYA-STYLE GOLDEN-YELLOW PEDESTRIAN CROSSING (05.jpg, 07.jpg, 33.jpg, ortho_grid.png!)
  // Wide crossing across Hennessy Rd / Yee Wo St right off SE SOGO corner (x = +38..+60, z = +22.8..+38.8)
  for(let i=0;i<13;i++){
    const cz=23.2+i*1.28;
    box(ground,yellowStripe,21.5,0.035,0.52,49.2,-0.01,cz);
  }
  // Side yellow border bands & pedestrian refuge markings
  box(ground,yellowStripe,0.32,0.035,16.4,38.1,-0.01,31.0);
  box(ground,yellowStripe,0.32,0.035,16.4,60.3,-0.01,31.0);
  // Connecting East Point Road yellow-striped crosswalk (x = +53.6..+64.0, z = +14.8..+20.8)
  for(let i=0;i<6;i++){
    const cz=15.0+i*1.08;
    box(ground,yellowStripe,9.6,0.035,0.44,58.8,-0.01,cz);
  }
  // Subtle diagonal pedestrian flow guide stripes across the SE corner junction
  box(ground,roadWhite,0.45,0.03,16.4,35.8,-0.01,31.0); // Stop bar west of crosswalk

  // =========================================================================
  // 9. LOCKHART ROAD MTR EXIT D1 GLASS LIFT PAVILION BASE (x=+24.9, z=-20.8, curated/06.jpg)
  // =========================================================================
  // Concrete entry ramp & glass-and-stainless lift shaft standing on Lockhart Rd north sidewalk
  box(base,curbGranite,3.6,0.16,5.0,24.9,0.08,-20.2);
  box(base,steelMat,3.4,5.4,2.8,24.9,2.7,-19.8);
  box(base,shopGlass,3.1,3.2,0.12,24.9,1.7,-21.24);
  box(base,lobbyGlow,2.6,2.8,0.16,24.9,1.7,-20.6);
  box(base,bronzeDark,3.45,0.95,0.18,24.9,3.75,-21.25); // Black "銅鑼灣站 Causeway Bay Station" fascia
  box(base,steelMat,3.5,1.25,2.95,24.9,5.0,-19.85);      // Brushed stainless upper MTR roundel fascia
  if(far){
    box(base,mtrRed,0.9,0.9,0.14,23.9,5.0,-21.38);
    box(base,steelMat,4.6,0.38,2.1,24.9,4.25,-21.9);
  }

  // =========================================================================
  // 10. CLOSE-TIER HOOK (mapExterior & viewer ONLY — ZERO leakage into "map"!)
  // =========================================================================
  const nightState={
    emissiveMats:[
      {m:sogoBlue, day:0.32, night:1.85},
      {m:sogoHalo, day:0.35, night:1.85},
      {m:lobbyGlow, day:0.78, night:1.85},
      {m:soffitWarm, day:0.32, night:1.35},
      {m:ledGold, day:0.55, night:1.75},
    ],
    nightOnlyMeshes:[nightWinMat],
  };

  if(!far&&typeof window.buildCwbSogoClose==="function"){
    window.buildCwbSogoClose(kit,{
      Y, EW_POLY, EW_ANNEX_POLY, WW_POLY, WW_NORTH_POLY,
      LED_W, LED_H, LED_X, LED_Y, LED_Z, COOLING_POS,
      mats:{
        alumWhite, alumMid, tileCream, whitePanel, diamondMat, canopyMetal,
        steelMat, bronzeDark, graniteBase, louverDark, roofLight, chillerGreen,
        frpGrey, mtrRed, sogoBlue, sogoHalo, lobbyGlow, soffitWarm, ledGold,
        towerGlass, shopGlass, brickWalk, curbGranite, yellowStripe
      },
      nightState
    });
  }

  // =========================================================================
  // 11. CURATED DETAIL VIEWS & NIGHT MODE SWITCHER
  // =========================================================================
  const views={
    orbit:{
      theta:0.56, phi:1.10, span:118, frameWidth:140, target:[4,41,2],
      mobile:{theta:0.56, phi:1.12, span:126, frameWidth:132, target:[4,41,2]}
    },
    corner:{
      theta:0.78, phi:1.36, distance:54, fieldOfView:48, target:[45,10,18],
      note:"軒尼詩道 × 東角道轉角雨棚、藍白 SOGO 標誌與銅鑼灣標誌性巨型黃線行人過路處"
    },
    billboard:{
      theta:0.18, phi:1.36, distance:106, fieldOfView:48, target:[4,28,18],
      note:"71.68 × 19.20 米 CVISION 巨型戶外 LED 幕牆（原創銅鑼灣維港光影視覺）與 3D 立體摺面菱格鋁板"
    },
    entrance:{
      theta:-0.08, phi:1.45, distance:42, fieldOfView:48, target:[-8,7,18],
      note:"軒尼詩道 555 號崇光正門、港鐵銅鑼灣站 D2／D3 出口與東角中心新翼寫字樓大堂"
    },
    eastpoint:{
      theta:2.18, phi:1.18, distance:144, fieldOfView:46, target:[10,41,-6],
      note:"東角道及駱克道北側：1985 舊翼切角北副翼、1993 新翼退台及港鐵 D1 弧頂升降機"
    },
    roof:{
      theta:-0.48, phi:0.52, distance:124, fieldOfView:44, target:[2,74,2],
      note:"東角中心雙翼天台機電井、四座新翼圓形冷卻水塔、翠綠冰水管陣列及舊翼升降機房"
    },
    night:{
      theta:0.50, phi:1.22, distance:144, fieldOfView:48, target:[6,36,12],
      exposure:1.18,
      lightScale:[0.18,0.22,0.34],
      note:"銅鑼灣夜景：巨型 LED 幕牆光影、背光藍白 SOGO 招牌、東角道燈火與寫字樓夜窗"
    }
  };

  root.userData.setPreviewView=viewId=>{
    const isNight=viewId==="night";
    if(hk.strength) hk.strength.value=isNight?0.14:1.0;
    for(const item of nightState.emissiveMats){
      item.m.emissiveIntensity=isNight?item.night:item.day;
    }
    for(const nm of nightState.nightOnlyMeshes){
      nm.visible=isNight;
    }
  };

  return done(views);
};
