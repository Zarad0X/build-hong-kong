// 九龍清真寺暨伊斯蘭中心 · Kowloon Mosque and Islamic Centre (105 Nathan Road, Tsim Sha Tsui, 1984; I. M. Kadri)
// Local metres with heading = -93.08° (origin at OSM way 149352980 center [114.1717202, 22.2987256], y = 0 at Nathan Rd sidewalk):
//   +Z faces  86.92° E -> Nathan Road main entrance facade (z = +17.00 m facade, z = +23.00 m ornate perimeter gate)
//   -Z faces 266.92° W -> Kowloon Park dense banyan canopy (z = -17.00 m facade, elevated park terrace y ≈ 5.6 m)
//   +X faces 356.92° N -> Kowloon Park painted lotus staircase & retaining wall (x = +17.43 m facade)
//   -X faces 176.92° S -> Haiphong Road side & twin white concrete service/chiller blocks (OSM ways 724436709 & 724436710)
window.buildKowloonMosque=detail=>{
  const kit=window.makeLandmarkParts("kowloon-mosque",detail);
  const {T,hk,root,far,pi,mat,metal,glass,emit,box,tube,beam,slab,oval,tree,body,base,roof,ground,done}=kit;

  // =========================================================================
  // 1. CALIBRATED MATERIALS (Makrana white veined marble, terracotta roof tiles,
  //    reddish-brown entrance marble, carved teak doors, dark architectural glass)
  // =========================================================================
  const marbleMain=mat(0xeeede8,.52,.04);
  const marbleWarm=mat(0xe7e4dc,.58,.03);
  const marbleCornice=mat(0xe4e2da,.56,.04);
  const marbleBase=mat(0xd8d6ce,.70,.03);
  const marbleDome=mat(0xf2f1ed,.46,.05,{emissive:0xffdfa6,emissiveIntensity:0.0});
  const creamJali=mat(0xe9e4d5,.64,.02);
  const brownMarble=mat(0x523428,.34,.08);
  const darkSignPier=mat(0x2d1f1a,.28,.10);
  const teakDoor=mat(0x452618,.52,.06);
  const goldMetal=metal(0xd3af58,.44);
  const bronzeArabic=metal(0x5a4628,.38);
  const gateMetal=metal(0x7c8084,.36);
  const darkSteel=metal(0x363b40,.34);
  const silverLouver=metal(0xb8bec4,.30);
  const terracotta=mat(0xb87a6a,.88,.02);
  const upperDeck=mat(0x63676b,.92,.01);
  const concreteWhite=mat(0xdedcd5,.82,.02);
  const sidewalkMat=mat(0x8e9094,.92,.01);
  const roadMat=mat(0x44474c,.95,.01);
  const curbMat=mat(0xa8aaa8,.88,.02);
  const lawnMat=mat(0x466d36,.94,.01);
  const brickMat=mat(0x8b4a36,.88,.02);
  const stepGranite=mat(0x9a9992,.78,.03);
  const foyerWall=mat(0xf2efe6,.66,.02,{emissive:0xf8e6c2,emissiveIntensity:0.28});
  const foyerFloor=mat(0xe2dfd4,.38,.06);
  const stairGlow=mat(0xffdfa0,.35,.04,{emissive:0xffba54,emissiveIntensity:0.0});
  const jaliGlowMain=mat(0x34322d,.46,.08,{emissive:0xffdfa6,emissiveIntensity:0.05});
  const jaliGlowUpper=mat(0x3a3730,.48,.08,{emissive:0xffdda0,emissiveIntensity:0.04});
  const lanternBulb=mat(0xfff4d8,.24,.02,{emissive:0xffe2a8,emissiveIntensity:0.18});
  const minaretLamp=mat(0xfff6e0,.22,.02,{emissive:0xffe9bc,emissiveIntensity:0.05});
  const domeUplight=mat(0xf4f0e4,.30,.02,{emissive:0xffdfa8,emissiveIntensity:0.0});
  const kmbGreen=mat(0x1e5c45,.42,.12);

  // Registered reflective glass (consistent names across map / mapExterior / viewer)
  const archGlass=glass("arch_glaze",0x1d262b,.28,16,2.16);
  const shelterGlass=glass("bus_shelter",0x243a3c,.34,6,2.2);
  shelterGlass.transparent=true; shelterGlass.opacity=0.52;

  hk.masonry(sidewalkMat,.8,.8,1);
  hk.masonry(marbleBase,1.2,.6,0);

  // =========================================================================
  // 2. CALIBRATED DIMENSIONS (OSM way 149352980 + LandsD Z20 + 2017–2026 photos)
  // =========================================================================
  const XH=17.43, ZH=17.00;         // Main footprint: 34.86 m N-S x 34.00 m E-W
  const UXH=9.45, UZH=9.45;         // Upper 3/F pavilion: 18.90 m x 18.90 m
  const Y={
    podium: 2.35,                   // Elevated entrance deck top
    loggiaTop: 6.95,                // Deeply recessed entrance soffit
    friezeTop: 8.55,                // Smooth marble frieze top / 14-arch sill
    arcadeTop: 13.01,               // Top of 14-arch Mashrabiya arcade (4.46 m high)
    terrace: 14.37,                 // Terracotta open-air roof terrace floor (cleanly ABOVE cornice top 14.35!)
    corniceTop: 14.35,              // Top of projecting main cornice / minaret base
    parapetTop: 15.10,              // Solid main parapet coping (merlons rise to ~16.14 m)
    upArcadeTop: 18.60,             // Upper 3/F pavilion 3+3+3 arch arcade top
    upDeck: 19.37,                  // Upper flat charcoal waterproof roof (cleanly ABOVE upper cornice top 19.35!)
    upCorniceTop: 19.35,            // Upper cornice top
    upParapetTop: 19.95,            // Upper parapet coping (merlons rise to ~20.95 m)
    domeApex: 28.65,                // Central white peach dome tip (9.28 m above upper deck)
    minApex: 25.13                  // Four corner minaret cupola tips (10.78 m above cornice)
  };
  const N_MAIN_ARCH=14, BAY_MAIN=2.16; // 14 x 2.16 = 30.24 m arcade span on ALL 4 sides
  const MIN_POS=[[16.45,16.02,0],[16.45,-16.02,pi/2],[-16.45,-16.02,pi],[-16.45,16.02,-pi/2]];

  // =========================================================================
  // 3. GROUND, NATHAN ROAD SIDEWALK & KOWLOON PARK SLOPE (scenery)
  // =========================================================================
  // Tight site footprint (never intrudes on neighboring Chungking / Heritage / Park Lane / MTR Exit A1)
  const sitePoly=[
    [-28.5,-24.5],[28.2,-24.5],[28.2,29.5],[-28.5,29.5]
  ];
  slab(ground,sidewalkMat,sitePoly,-0.25,0.25);
  // Nathan Road curb & outer bus-bay asphalt strip (+Z = East)
  box(ground,curbMat,-0.2,0.06,29.35,56.7,0.12,0.30);
  box(ground,roadMat,-0.2,-0.08,31.45,56.7,0.16,3.90);

  // Elevated Kowloon Park green plateau along West (-Z), North-West (+X, z<=1.5) upper stair landing,
  // and South-West (-X, z<=-3.2) terrace — all grounded cleanly on historic grey granite ashlar retaining walls!
  const parkWallMat=mat(0x7a7d7a,.88,.02);
  hk.masonry(parkWallMat,.9,.45,1);
  // West Kowloon Park plateau (z = -24.4 .. -17.2)
  box(ground,parkWallMat,-0.2,2.60,-20.8,56.5,5.20,7.2);
  box(ground,lawnMat,-0.2,5.42,-20.8,56.3,0.46,7.0);
  // South-West Kowloon Park grounded granite terrace supporting SW banyan trees (z = -17.4 .. -3.4, clear of south annex z=-2.64!)
  box(ground,parkWallMat,-24.1,2.60,-10.4,8.6,5.20,14.0);
  box(ground,lawnMat,-24.1,5.42,-10.4,8.4,0.46,13.8);
  // North-West elevated Kowloon Park upper landing deck behind painted steps (z = -17.4 .. +1.5, x = +18.9 .. +28.1, y = 0 .. 5.62 m)
  box(ground,parkWallMat,23.5,2.68,-7.95,9.2,5.36,18.9);
  box(ground,sidewalkMat,23.5,5.49,-7.95,9.1,0.26,18.8);
  // Continuous grounded white concrete North retaining wall & mosque side service terrace (y = 0 .. 5.62 m along z = -17.4 .. +14.6)
  box(ground,concreteWhite,18.32,2.81,-1.40,1.82,5.62,32.0);
  // Sloped eastern end of north concrete retaining wall descending cleanly toward Nathan Road (z = +14.6 .. +22.8)
  for(let k=0;k<6;k++){
    const z0=15.3+k*1.36;
    const h=Math.max(1.2, 5.20-k*0.76);
    box(ground,concreteWhite,19.12,h/2,z0,0.68,h,1.40);
  }
  // Compound flanking terraced lawns (East front flanking the grand staircase)
  box(ground,lawnMat,-13.6,0.95,19.95,11.6,1.90,5.9);
  box(ground,lawnMat, 13.6,0.95,19.95,11.0,1.90,5.9);
  // Compound white marble low perimeter wall plinth along Nathan Road (z = 23.00)
  box(ground,marbleBase,-12.8,0.55,23.00,13.6,1.10,0.42);
  box(ground,marbleBase, 12.6,0.55,23.00,13.2,1.10,0.42);

  // =========================================================================
  // 4. MAIN MOSQUE BUILDING CORE (y = 0 .. 14.35 m)
  // =========================================================================
  // Solid lower podium plinth + West/North/South ground enclosure (z = -17.00 .. +13.20, leaving East loggia open!)
  box(body,marbleBase,0,Y.podium/2,-1.90,XH*2,Y.podium,ZH+13.20);
  // Recessed East podium deck (z = +13.20 .. +17.40, y = 0 .. 2.35)
  box(base,marbleWarm,0,Y.podium/2,15.30,XH*2,Y.podium,4.20);

  // Lower storey volume behind the recessed East entrance wall (z = -17.00 .. +13.20)
  // Split cleanly around the open Entrance Foyer interior (x ∈ [-8.8,+8.8], z ∈ [+7.8,+13.4], y ∈ [2.35,6.85])
  box(body,marbleMain,0,(Y.podium+Y.loggiaTop)/2,-4.60,XH*2-0.12,Y.loggiaTop-Y.podium,24.80);
  // Flanking solid ground-floor side walls alongside foyer (x < -8.8 and x > +8.8)
  box(body,marbleMain,-13.10,(Y.podium+Y.loggiaTop)/2,10.50,8.60,Y.loggiaTop-Y.podium,5.60);
  box(body,marbleMain, 13.10,(Y.podium+Y.loggiaTop)/2,10.50,8.60,Y.loggiaTop-Y.podium,5.60);

  // Illuminated Open Entrance Foyer interior shell (visible right through the 3 open portals!)
  box(base,foyerFloor,0,Y.podium+0.03,10.75,17.6,0.06,5.80);
  box(base,foyerWall, 0,(Y.podium+Y.loggiaTop)/2,7.95,17.6,Y.loggiaTop-Y.podium,0.28); // Rear foyer wall (spatial probe target!)
  box(base,foyerWall, 0,Y.loggiaTop-0.10,10.75,17.6,0.16,5.80); // Coffered foyer ceiling
  box(base,foyerWall,-8.72,(Y.podium+Y.loggiaTop)/2,10.75,0.24,Y.loggiaTop-Y.podium,5.80);
  box(base,foyerWall, 8.72,(Y.podium+Y.loggiaTop)/2,10.75,0.24,Y.loggiaTop-Y.podium,5.80);

  // Iconic massive white-veined marble East corner piers flanking the deeply recessed entrance loggia
  // Each pier has a small recessed arched side doorway at the outer edge (24_hk_km.jpg)
  for(const s of [-1,1]){
    // Inner face of corner pier (x = ±14.60 .. ±15.65)
    box(body,marbleMain,s*15.12,(Y.podium+Y.loggiaTop)/2,15.30,1.06,Y.loggiaTop-Y.podium,3.40);
    // Outer edge of corner pier (x = ±16.88 .. ±17.43)
    box(body,marbleMain,s*17.15,(Y.podium+Y.loggiaTop)/2,15.30,0.56,Y.loggiaTop-Y.podium,3.40);
    // Spandrel above small outer arched passage
    box(body,marbleMain,s*16.26,Y.loggiaTop-1.05,15.30,1.32,2.10,3.40);
    // Dark recessed passage backing behind small outer arch
    box(base,darkSignPier,s*16.26,Y.podium+1.25,13.65,1.26,2.50,0.16);
    // Flanking dark polished brown-black marble sign piers (recessed at z = +13.45)
    box(base,darkSignPier,s*12.60,(Y.podium+Y.loggiaTop)/2,13.46,3.98,Y.loggiaTop-Y.podium,0.28);
  }

  // Central reddish-brown marble entrance wall (x = -10.60 .. +10.60, z = +13.42) pierced by 3 wide open doorways!
  // Doorway openings: x = -5.40, 0.00, +5.40 (each 2.76 m wide, y = 2.35 .. 4.95 m -> OPEN into foyer!)
  box(base,brownMarble,0,(4.95+Y.loggiaTop)/2,13.42,21.24,Y.loggiaTop-4.95,0.26); // Upper jali transom band
  for(const [px,pw] of [[-8.69,3.82],[-2.70,2.64],[2.70,2.64],[8.69,3.82]]){
    box(base,brownMarble,px,(Y.podium+4.95)/2,13.42,pw,4.95-Y.podium,0.26);
  }

  // Smooth white-veined marble frieze band spanning full facade (y = 6.95 .. 8.55 m) + deep loggia soffit!
  box(body,marbleMain,0,(Y.loggiaTop+Y.friezeTop)/2,0,XH*2,Y.friezeTop-Y.loggiaTop,ZH*2);
  box(base,marbleWarm,0,Y.loggiaTop-0.06,15.20,29.20,0.12,3.60); // Clean loggia soffit ceiling

  // Main Prayer Hall core behind the 14-bay Mashrabiya arcades on all 4 sides (y = 8.55 .. 13.01 m)
  // Recessed 0.34 m inside outer facade so the 56 sculpted 3D arches sit proud with deep shadow reveals!
  box(body,jaliGlowMain,0,(Y.friezeTop+Y.arcadeTop)/2,0,XH*2-0.66,Y.arcadeTop-Y.friezeTop,ZH*2-0.66);
  // Solid white marble corner piers on all 4 corners of the 14-arch arcade storey
  for(const sx of [-1,1]) for(const sz of [-1,1]){
    box(body,marbleMain,sx*(XH-1.15),(Y.friezeTop+Y.arcadeTop)/2,sz*(ZH-0.94),2.31,Y.arcadeTop-Y.friezeTop,1.89);
  }

  // Bold cantilevered white marble main cornice & fascia (y = 13.01 .. 14.35 m)
  box(body,marbleCornice,0,13.26,0,XH*2+0.56,0.50,ZH*2+0.56);
  box(body,marbleCornice,0,13.68,0,XH*2+1.26,0.36,ZH*2+1.26);
  box(body,marbleMain,   0,14.10,0,XH*2+1.54,0.50,ZH*2+1.54);

  // Terracotta-red square tiled open-air main roof terrace floor cleanly inside parapet walls & notched at all 4 minaret corners!
  // Octagonal chamfered footprint prevents ANY red sliver from peeking outside beneath the 4 corner minarets.
  const tx=XH-0.28, tz=ZH-0.28, nc=2.15;
  const terraPoly=[
    [-tx+nc,-tz],[tx-nc,-tz],[tx,-tz+nc],[tx,tz-nc],
    [tx-nc,tz],[-tx+nc,tz],[-tx,tz-nc],[-tx,-tz+nc]
  ];
  slab(roof,terracotta,terraPoly,Y.terrace-0.01,0.08);

  // Solid lower main parapet wall (flush with minaret concave haunches at ±17.29 / ±16.86, y = 14.35 .. 15.10 m)
  box(roof,marbleMain,0,(Y.corniceTop+Y.parapetTop)/2, ZH-0.14,27.0,Y.parapetTop-Y.corniceTop,0.28);
  box(roof,marbleMain,0,(Y.corniceTop+Y.parapetTop)/2,-ZH+0.14,27.0,Y.parapetTop-Y.corniceTop,0.28);
  box(roof,marbleMain, XH-0.14,(Y.corniceTop+Y.parapetTop)/2,0,0.28,Y.parapetTop-Y.corniceTop,26.2);
  box(roof,marbleMain,-XH+0.14,(Y.corniceTop+Y.parapetTop)/2,0,0.28,Y.parapetTop-Y.corniceTop,26.2);

  // =========================================================================
  // 5. UPPER 3/F PAVILION (WOMEN'S PRAYER HALL, y = 14.37 .. 19.95 m)
  // =========================================================================
  // Core behind tripartite 3+3+3 arches (recessed 0.28 m for deep arch shadow reveals)
  box(body,jaliGlowUpper,0,(Y.terrace+Y.upArcadeTop)/2,0,UXH*2-0.56,Y.upArcadeTop-Y.terrace,UZH*2-0.56);
  // Base plinth & corner piers + tripartite intermediate piers (creating exact 3 + 3 + 3 rhythm on all 4 faces!)
  box(body,marbleWarm,0,Y.terrace+0.42,0,UXH*2,0.84,UZH*2);
  for(const sx of [-1,1]) for(const sz of [-1,1]){
    box(body,marbleMain,sx*(UXH-0.42),(Y.terrace+Y.upArcadeTop)/2,sz*(UZH-0.42),0.86,Y.upArcadeTop-Y.terrace,0.86);
  }
  for(const s of [-1,1]){
    for(const off of [-3.08, 3.08]){
      box(body,marbleMain,off,(Y.terrace+Y.upArcadeTop)/2,s*(UZH-0.22),1.08,Y.upArcadeTop-Y.terrace,0.46);
      box(body,marbleMain,s*(UXH-0.22),(Y.terrace+Y.upArcadeTop)/2,off,0.46,Y.upArcadeTop-Y.terrace,1.08);
    }
  }
  // Upper projecting white marble cornice (y = 18.60 .. 19.35 m)
  box(roof,marbleCornice,0,18.82,0,UXH*2+0.62,0.44,UZH*2+0.62);
  box(roof,marbleMain,   0,19.18,0,UXH*2+1.34,0.34,UZH*2+1.34);
  // Cool charcoal-grey waterproof flat upper roof deck sitting CLEANLY ON TOP of upper cornice (08_east_1.jpg & landsd_z20!)
  box(roof,upperDeck,0,Y.upDeck+0.03,0,UXH*2-0.08,0.08,UZH*2-0.08);
  // Solid upper parapet wall (y = 19.35 .. 19.95 m)
  for(const s of [-1,1]){
    box(roof,marbleMain,0,(Y.upCorniceTop+Y.upParapetTop)/2,s*(UZH+0.12),UXH*2+0.52,Y.upParapetTop-Y.upCorniceTop,0.26);
    box(roof,marbleMain,s*(UXH+0.12),(Y.upCorniceTop+Y.upParapetTop)/2,0,0.26,Y.upParapetTop-Y.upCorniceTop,UZH*2+0.52);
  }

  // =========================================================================
  // 6. GRAND EAST ENTRANCE STAIRS (visible in BOTH far & close!)
  // =========================================================================
  // Split twin marble flights ascending from z = +22.7 (y = 0) to z = +17.3 (y = 2.35 m)
  const nSteps=far?6:15;
  for(let i=0;i<nSteps;i++){
    const t=(i+1)/nSteps;
    const sy=t*Y.podium;
    const sz=22.75-(i+0.5)*(5.45/nSteps);
    const sd=5.45/nSteps+0.04;
    // Left (south) & right (north) flights flanking central crescent-star planter island (x ∈ [-1.65,+1.65])
    box(base,stepGranite,-4.55,sy/2,sz,5.70,sy,sd);
    box(base,stepGranite, 4.55,sy/2,sz,5.70,sy,sd);
    if(!far){
      // Warm golden LED strip proud directly under every step nosing (25_night_02.jpg, 11_night_09.jpg!)
      box(base,stairGlow,-4.55,sy-0.050,sz+sd*0.520,5.58,0.075,0.040);
      box(base,stairGlow, 4.55,sy-0.050,sz+sd*0.520,5.58,0.075,0.040);
    }
  }
  // Upper landing deck behind top of central planter island
  box(base,stepGranite,0,Y.podium/2,17.55,14.8,Y.podium,1.10);
  // Central pointed-arch / boat-shaped green planter island splitting the grand steps (08_east_1.jpg)
  const islandPoly=[[0,22.55],[1.52,21.10],[1.52,18.25],[-1.52,18.25],[-1.52,21.10]];
  slab(base,marbleWarm,islandPoly,0.0,1.25);
  const islandLawn=[[0,22.20],[1.26,20.95],[1.26,18.48],[-1.26,18.48],[-1.26,20.95]];
  slab(base,lawnMat,islandLawn,1.22,0.14);
  // Grounded stepped rear white marble lantern pedestal on upper end of central island (15_stairs.jpg)
  box(base,marbleWarm,0,1.55,18.78,2.94,0.60,0.98);

  // =========================================================================
  // 7. SOUTH SERVICE / CHILLER ANNEX BLOCKS (OSM ways 724436709 & 724436710)
  // =========================================================================
  // Exact white concrete plant cubes visible on south side in 01_east_2026.jpg & 08_east_1.jpg
  box(body,concreteWhite,-23.78,6.30, 9.10,6.28,12.60,4.24);
  box(body,concreteWhite,-23.64,5.15, 1.06,6.40,10.30,7.38);
  // Recessed dark vertical ventilation louver bands near top of south annex blocks
  box(body,darkSteel,-23.78,11.15,11.24,5.60,1.95,0.10);
  box(body,darkSteel,-26.94,11.15, 9.10,0.10,1.95,3.50);
  box(body,darkSteel,-26.86, 8.20, 1.06,0.10,2.50,6.10);
  box(body,darkSteel,-22.20, 9.40,11.24,1.20,3.60,0.10); // tall vertical dark slot window (01_east_2026.jpg)

  // =========================================================================
  // 8. DISTANT "map" SILHOUETTE vs. CLOSE-UP BLENDER SCULPTED DETAILS
  // =========================================================================
  let nightCtrl=null;
  if(far){
    // Lightweight parametric silhouette for distant map (ZERO close/ imports!)
    // Central white peach dome silhouette (drum + stepped ogival hemisphere)
    tube(roof,marbleDome,0,Y.upDeck+1.45,0,4.78,2.90,4.76,18);
    oval(roof,marbleDome,0,Y.upDeck+3.35,0,4.96,5.60,4.96);
    tube(roof,marbleDome,0,Y.upDeck+7.95,0,1.75,2.50,0.08,14);
    // Four corner minarets (shaft + balcony + kiosk + cupola)
    for(const [mx,mz] of MIN_POS){
      tube(roof,marbleMain,mx,Y.corniceTop+3.15,mz,0.82,6.30,0.72,12);
      tube(roof,marbleMain,mx,Y.corniceTop+7.15,mz,1.38,0.82,1.38,14);
      box(roof,marbleMain, mx,Y.corniceTop+8.30,mz,1.55,1.55,1.55);
      box(roof,marbleMain, mx,Y.corniceTop+9.28,mz,2.16,0.30,2.16);
      oval(roof,marbleDome,mx,Y.corniceTop+9.95,mz,0.72,0.86,0.72);
    }
    // Crisp simplified facade pilasters & merlon parapet cap for distant map clarity
    for(let i=0;i<=N_MAIN_ARCH;i++){
      const p=-15.12+i*BAY_MAIN;
      for(const s of [-1,1]){
        box(body,marbleMain,p,(Y.friezeTop+Y.arcadeTop)/2,s*(ZH-0.14),0.32,Y.arcadeTop-Y.friezeTop,0.28);
        box(body,marbleMain,s*(XH-0.14),(Y.friezeTop+Y.arcadeTop)/2,p,0.28,Y.arcadeTop-Y.friezeTop,0.32);
      }
    }
    // Simplified front fence & KMB shelter roofs
    box(ground,gateMetal,-12.8,1.95,23.00,13.4,1.70,0.08);
    box(ground,gateMetal, 12.6,1.95,23.00,13.0,1.70,0.08);
    box(ground,kmbGreen,-8.2,2.75,27.55,10.8,0.16,1.55);
    box(ground,kmbGreen, 9.6,2.75,27.50, 5.5,0.16,1.55);
    // Representative Kowloon Park & garden trees (lightweight in far)
    for(const [tx,ty,tz,th] of [
      [14.2,1.9,19.4,11.5],[-19.6,0.0,16.0,11.8],[-22.5,0.0,14.2,13.0],
      [-14.5,5.6,-21.2,14.0],[-3.0,5.6,-21.8,15.2],[9.5,5.6,-21.4,14.5],[20.0,5.6,-20.2,13.5]
    ]) tree(ground,tx,ty,tz,th);
  } else if(window.kowloonMosqueDetails){
    nightCtrl=window.kowloonMosqueDetails(kit,{
      XH,ZH,UXH,UZH,Y,N_MAIN_ARCH,BAY_MAIN,MIN_POS,
      marbleMain,marbleWarm,marbleCornice,marbleBase,marbleDome,creamJali,
      brownMarble,darkSignPier,teakDoor,goldMetal,bronzeArabic,gateMetal,
      darkSteel,silverLouver,terracotta,upperDeck,concreteWhite,sidewalkMat,
      roadMat,curbMat,lawnMat,brickMat,stepGranite,foyerWall,foyerFloor,
      stairGlow,jaliGlowMain,jaliGlowUpper,lanternBulb,minaretLamp,domeUplight,
      kmbGreen,archGlass,shelterGlass
    });
  }

  // =========================================================================
  // 9. DYNAMIC VIEW HOOK (luminous night view + daytime sky-reflection suppression)
  // =========================================================================
  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.14:1.0;
    stairGlow.emissiveIntensity=isNight?3.20:0.0;
    jaliGlowMain.emissiveIntensity=isNight?0.98:0.05;
    jaliGlowUpper.emissiveIntensity=isNight?0.78:0.04;
    foyerWall.emissiveIntensity=isNight?1.35:0.28;
    lanternBulb.emissiveIntensity=isNight?2.60:0.18;
    minaretLamp.emissiveIntensity=isNight?2.40:0.05;
    domeUplight.emissiveIntensity=isNight?1.35:0.0;
    marbleDome.emissiveIntensity=isNight?0.13:0.0;
    if(nightCtrl&&nightCtrl.setNight) nightCtrl.setNight(isNight);
  };

  // =========================================================================
  // 10. CAMERA VIEWS (matching landmark.json views list)
  // =========================================================================
  return done({
    orbit:    {target:[0,12.5,2.0],    theta:0.52,  phi:1.10, span:48, frameWidth:62},
    nathan:   {target:[0,12.0,16.5],   theta:0.00,  phi:1.45, distance:46, fieldOfView:44},
    entrance: {target:[0,5.2,17.2],    theta:0.10,  phi:1.49, distance:19.5, fieldOfView:45},
    dome:     {target:[0,21.5,1.5],    theta:0.56,  phi:1.22, distance:28, fieldOfView:42},
    minaret:  {target:[-15.8,19.0,15.2],theta:-0.52,phi:1.36, distance:19.5, fieldOfView:42},
    park:     {target:[14.5,12.5,4.0], theta:1.00,  phi:1.36, distance:42, fieldOfView:46},
    roofs:    {target:[0,15.0,0.0],    theta:0.42,  phi:0.62, span:52, frameWidth:66},
    night:    {target:[0,11.5,14.5],   theta:0.20,  phi:1.42, distance:44, fieldOfView:46,
               lightScale:[0.22,0.28,0.24], exposure:1.26,
               note:"九龍清真寺彌敦道夜景 · 石階燈帶、窗花透光、大堂水晶燈與宣禮塔燈亭示意"}
  });
};
