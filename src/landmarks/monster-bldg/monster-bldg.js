// 益昌大廈（怪獸大廈）· Yick Cheong Building / Monster Building Complex (1026–1056 King's Road, Quarry Bay, 1972)
// Five interconnected 19-storey E-shaped composite residential-commercial blocks:
//   Oceanic Mansion (海景樓, NW), Montane Mansion (海山樓, W arm), Fook Cheong Building (福昌樓, N spine),
//   Yick Cheong Building (益昌大廈, center arm), Yick Fat Building (益發大廈, NE curved corner & E arm).
// Local metres with heading = 2.64°:
//   -Z faces 2.64° N onto King's Road (英皇道)
//   +Z faces 182.64° S out the open mouths of both U-shaped courtyard canyons
//   +X faces 92.64° E onto Yau Man Street (祐民街)
//   -X faces 272.64° W onto Quarry Bay Street (鰂魚涌街)
// Derived from OSM ways 296724524, 296724519, 296724410, 296725043, 296724610, LandsD Z19 orthophoto,
// and 2015–2024 street, courtyard & night photography.
window.buildMonsterBuilding=detail=>{
  const kit=window.makeLandmarkParts("monster-bldg",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box,tube,beam,slab,body,base,roof,ground,done}=kit;

  // =========================================================================
  // 1. CALIBRATED WEATHERED PALETTE (verified against 2015–2024 photography)
  // =========================================================================
  const creamWall=mat(0xd7d1c6,.88,.02);
  const whiteWall=mat(0xdfdcd4,.86,.02);
  const warmPlaster=mat(0xcec4b6,.88,.02);
  const kingWhite=mat(0xe4e2dc,.80,.04);
  const podiumGrey=mat(0x989a9c,.86,.03);
  const concreteSlab=mat(0x88898a,.90,.02);
  const darkConcrete=mat(0x5d6064,.92,.02);
  const parapetCol=mat(0xc9c6be,.84,.02);
  const roofBase=mat(0x73706a,.94,.01);
  const roofPatchA=mat(0x8c8579,.94,.01);
  const roofPatchB=mat(0x636966,.94,.01);
  const roofRust=mat(0x7e6456,.92,.02);
  const roofMint=mat(0x8ca29c,.90,.02);

  // Iconic Monster Building courtyard pastel bay colors (13_yc_yf_2015_A, 14_yc_yf_2015_B, 01_courtyard_2024)
  const bayRed=mat(0xad3434,.84,.02);       // Yick Fat & Fook Cheong signature brick/coral red column
  const bayOchre=mat(0xd6be70,.85,.02);     // Yick Cheong butter-yellow / ochre column
  const bayPeach=mat(0xd4a494,.86,.02);     // Dusty coral-peach column
  const bayMint=mat(0xb2c9b8,.86,.02);      // Weathered pale mint-green column
  const bayBlue=mat(0x9dbdd0,.85,.02);      // Fook Cheong & Yick Cheong powder baby-blue column
  const bayBeige=mat(0xcabaa0,.87,.02);     // Warm sand / weathered ochre-beige
  const bayBlush=mat(0xd9c2b8,.87,.02);     // Montane Mansion weathered blush cream
  const ventMint=mat(0x88a89d,.88,.02);     // Iconic courtyard concrete vent plinth mint-green!
  const awningTeal=mat(0x2d7f7a,.76,.06);   // Sloped turquoise-teal courtyard awnings (Yick Fat / right)
  const awningGreen=mat(0x287856,.78,.05);  // Sloped emerald-green courtyard awnings (Yick Cheong / left)

  const aluFrame=metal(0xd2d7dc,.28);
  const darkMetal=metal(0x363b40,.32);
  const rustMetal=metal(0x7a685e,.52);
  const canopyMetal=metal(0x646c70,.42);
  const steelPipe=metal(0xaab2ba,.28);
  const acBoxMat=mat(0xc9ccce,.68,.08);
  const eastRedSign=metal(0x8c1e22,.34);
  eastRedSign.emissive=new T.Color(0x280608);
  eastRedSign.emissiveIntensity=0.14;

  const deckTile=mat(0x8a8c8a,.92,.02);
  const sidewalkMat=mat(0x939596,.92,.02);
  const roadMat=mat(0x464a4f,.96,.01);
  const curbMat=mat(0xafb2b4,.88,.02);
  const zebraYellow=mat(0xd9a830,.85,.02);
  const tramRailMat=metal(0x7c838a,.22);

  // Reflective windows & interiors
  const winGlass=glass("windows",0x1c2830,.28,58,2.6);
  const shopGlass=glass("shopfront",0x1a2832,.40,10,2.2);
  shopGlass.transparent=true; shopGlass.opacity=0.42;

  const innerDark=mat(0x161b20,.94,.02);
  const shopGlow=mat(0xefe0be,.48,0,{emissive:0xe4bd78,emissiveIntensity:.52});
  const arabicaWhite=mat(0xf5f5f3,.36,.04,{emissive:0xf4efe4,emissiveIntensity:.22});
  const arcadeCeil=mat(0xdedcd6,.72,.04);
  const arcadeLight=mat(0xfff4d8,.30,0,{emissive:0xffe4ad,emissiveIntensity:.85});

  // Night-lit residential window materials (warm gold, soft amber, cool fluorescent — matching 16_night_montane.jpg!)
  const nightWarm=mat(0x26313a,.42,.08,{emissive:0xffc668,emissiveIntensity:0.0});
  const nightCool=mat(0x253540,.42,.08,{emissive:0xb8e6ff,emissiveIntensity:0.0});
  const nightSoft=mat(0x28323a,.44,.08,{emissive:0xffe2a4,emissiveIntensity:0.0});

  hk.masonry(deckTile,.55,.55,1);
  hk.masonry(sidewalkMat,.90,.90,1);
  hk.masonry(creamWall,2.8,2.90,0);
  hk.masonry(kingWhite,1.8,1.2,0);
  hk.masonry(roofBase,2.4,2.4,1);

  // =========================================================================
  // 2. ELEVATION SCHEDULE & FIVE OSM BUILDING POLYGONS
  // =========================================================================
  const Y={
    deck:1.25,       // Raised concrete courtyard deck above street (stairs rise 0 -> 1.25 m)
    podTop:7.00,     // Top of 2-storey commercial podium / start of 17 residential storeys
    flH:2.90,        // Standard residential floor-to-floor height
    nRes:17,         // 17 residential storeys (G/F + 1/F + 17 res = 19 storeys total!)
    roof:56.30,      // Main roof deck (7.00 + 17 * 2.90)
    parapet:57.50,   // Main roof parapet top
    ocRoof:59.20,    // Oceanic Mansion NW wing rises 1 storey higher (10_yc_yf_2022_2.jpg)
    ocParapet:60.40
  };

  // Exact OSM footprints in local metres (heading = 2.64°):
  const POLY_OCEANIC=[
    [-19.53,-9.55],[-19.14,-24.62],[-10.39,-24.63],[-10.63,-42.92],[-22.27,-45.68],
    [-38.65,-51.36],[-50.37,-56.17],[-56.72,-56.38],[-56.32,-32.96],[-52.49,-33.09],
    [-52.54,-30.53],[-37.73,-30.70],[-37.67,-24.30],[-37.62,-17.65],[-45.96,-17.48],[-45.82,-9.27]
  ];
  const POLY_MONTANE=[
    [-19.53,-9.55],[-18.92,52.47],[-29.55,52.57],[-29.66,40.58],[-33.62,40.62],
    [-33.71,31.77],[-36.76,31.80],[-36.81,25.79],[-39.35,25.82],[-39.41,19.84],
    [-41.89,19.87],[-41.94,14.60],[-38.09,14.56],[-38.25,-1.37],[-45.74,-1.29],[-45.82,-9.27]
  ];
  const POLY_FOOK=[
    [-1.79,-1.95],[17.77,-1.26],[17.78,-14.76],[25.69,-14.76],[25.17,-35.64],
    [17.47,-36.63],[1.24,-40.35],[-10.63,-42.92],[-10.39,-24.63],[-1.79,-24.64]
  ];
  const POLY_YICK_CHEONG=[
    [-1.79,-1.95],[17.77,-1.26],[17.77,58.18],[-1.80,58.19]
  ];
  const POLY_YICK_FAT=[
    [25.17,-35.64],[36.25,-34.55],[45.96,-33.76],[47.63,-33.50],[49.15,-32.98],
    [50.36,-32.31],[51.28,-31.43],[52.15,-30.29],[52.65,-28.80],[52.87,-27.29],
    [51.41,24.09],[51.55,31.63],[52.07,37.11],[52.96,41.95],[54.82,47.78],
    [57.27,53.69],[49.32,53.52],[49.26,54.98],[41.32,54.80],[41.31,55.44],
    [32.30,55.16],[33.86,-14.76],[25.69,-14.76]
  ];

  // NE curved corner center & radius fitting OSM Yick Fat corner arc (East Pavilion 東匯坊)
  const CORNER={cx:45.65, cz:-26.45, r:7.35};

  // =========================================================================
  // 3. TIGHTLY BOUNDED GROUND, KING'S ROAD TRAMWAY & RAISED COURTYARD DECKS
  // =========================================================================
  const sitePoly=[
    [-58.5,-59.0],[-36.0,-53.5],[-10.0,-45.2],[26.0,-38.2],[54.5,-36.0],
    [59.5,-28.0],[59.5,57.5],[42.0,61.0],[-32.0,61.0],[-48.0,55.0],
    [-49.5,-12.0],[-58.5,-33.0]
  ];
  slab(ground,sidewalkMat,sitePoly,-0.22,0.22);

  // Raised East & West Courtyard concrete tiled podium decks (y = 0 .. 1.25 m)
  // East courtyard: X = 17.77..33.9, Z = -14.8..+54.0 (stairs descend at Z = +54.0..+56.7!)
  slab(body,deckTile,[[17.65,-14.85],[33.95,-14.85],[32.45,54.00],[17.65,54.00]],0.0,Y.deck);
  // West courtyard: X = -19.5..-1.75, Z = -24.7..+51.0 (stairs descend at Z = +51.0..+53.7!)
  slab(body,deckTile,[[-19.55,-24.75],[-1.75,-24.75],[-1.75,51.00],[-18.95,51.00]],0.0,Y.deck);

  // King's Road curved carriageway & iconic Hong Kong Tramways double rails along North frontage (-Z)
  const kingsPts=[
    [-58.0,-64.5],[-38.0,-58.0],[-14.0,-49.8],[10.0,-44.2],[34.0,-40.6],[58.5,-38.6]
  ];
  for(let i=0;i<kingsPts.length-1;i++){
    const [x0,z0]=kingsPts[i],[x1,z1]=kingsPts[i+1];
    const len=Math.hypot(x1-x0,z1-z0), ang=Math.atan2(z0-z1,x1-x0);
    const mx=(x0+x1)/2, mz=(z0+z1)/2;
    box(ground,roadMat,mx,-0.10,mz,len+0.6,0.16,9.2,ang);
    // Sidewalk curb line along south edge of King's Road
    const nx=-Math.sin(ang), nz=Math.cos(ang); // points +Z (toward building)
    box(ground,curbMat,mx+nx*4.65,0.03,mz+nz*4.65,len+0.4,0.08,0.32,ang);
    // Twin Hong Kong Tramway rails (4 steel rails = westbound + eastbound track pairs!)
    for(const off of [-2.45,-1.38,0.88,1.95]){
      box(ground,tramRailMat,mx+nx*off,-0.012,mz+nz*off,len+0.3,0.025,0.08,ang);
    }
    // White dashed lane line
    box(ground,whiteWall,mx+nx*3.45,-0.012,mz+nz*3.45,len*0.45,0.016,0.12,ang);
  }
  // Yau Man Street (+X) carriageway edge & yellow pedestrian zebra crossing at NE corner (06_kings_rd_2020.jpg)
  box(ground,roadMat,62.4,-0.10,12.0,6.0,0.16,96.0);
  box(ground,curbMat,59.35,0.03,12.0,0.28,0.08,95.0);
  for(let zx=59.8;zx<=64.6;zx+=0.95){
    box(ground,zebraYellow,zx,-0.012,-28.5,0.48,0.016,3.20);
  }

  // =========================================================================
  // 4. COMMERCIAL PODIUM (y = 0 .. 7.00 m) WITH TWO OPEN WALK-THROUGH ARCADES
  // =========================================================================
  // Towers' lower podium masses — carved cleanly around:
  //   (A) East Arcade Passage (X = 22.4..26.8, Z = -35.8..-14.76, Y = 0..4.20 m) — King's Rd -> East Courtyard!
  //   (B) West Arcade Lobby  (X = -14.6..-10.2, Z = -42.5..-24.63, Y = 0..4.20 m) — King's Rd -> West Courtyard!
  // Southern three arms (Montane, Yick Cheong, Yick Fat south of Z=-14.76) have solid ground shop bays
  slab(body,podiumGrey,POLY_MONTANE,0.0,Y.podTop);
  slab(body,podiumGrey,POLY_YICK_CHEONG,0.0,Y.podTop);
  // Yick Fat south arm (Z = -14.76..+55.44) + NE curved podium east of East Arcade (X >= 26.8)
  const yfSouthPoly=[
    [33.86,-14.76],[52.50,-14.76],[51.41,24.09],[51.55,31.63],[52.07,37.11],
    [52.96,41.95],[54.82,47.78],[57.27,53.69],[49.32,53.52],[49.26,54.98],
    [41.32,54.80],[41.31,55.44],[32.30,55.16]
  ];
  slab(body,podiumGrey,yfSouthPoly,0.0,Y.podTop);
  const yfNorthEastPod=[
    [26.80,-35.50],[36.25,-34.55],[45.96,-33.76],[47.63,-33.50],[49.15,-32.98],
    [50.36,-32.31],[51.28,-31.43],[52.15,-30.29],[52.65,-28.80],[52.87,-27.29],
    [52.50,-14.76],[26.80,-14.76]
  ];
  slab(body,kingWhite,yfNorthEastPod,0.0,Y.podTop);

  // Fook Cheong podium west of East Arcade (X = -10.2 .. +22.4) & south bridge
  const fookWestPod=[
    [-1.79,-1.95],[17.77,-1.26],[17.78,-14.76],[22.40,-14.76],[22.40,-35.95],
    [17.47,-36.63],[1.24,-40.35],[-10.20,-42.82],[-10.20,-24.63],[-1.79,-24.64]
  ];
  slab(body,kingWhite,fookWestPod,0.0,Y.podTop);

  // Oceanic Mansion podium west of West Arcade (X <= -14.6) & SW wing
  const ocWestPod=[
    [-19.53,-9.55],[-19.14,-24.62],[-14.60,-24.63],[-14.60,-43.86],[-22.27,-45.68],
    [-38.65,-51.36],[-50.37,-56.17],[-56.72,-56.38],[-56.32,-32.96],[-52.49,-33.09],
    [-52.54,-30.53],[-37.73,-30.70],[-37.67,-24.30],[-37.62,-17.65],[-45.96,-17.48],[-45.82,-9.27]
  ];
  slab(body,kingWhite,ocWestPod,0.0,Y.podTop);

  // Upper 1/F lintel slabs spanning cleanly OVER the two open ground-floor walk-through passages (Y = 4.20 .. 7.00 m!)
  slab(body,kingWhite,[[22.35,-35.98],[26.85,-35.48],[26.85,-14.72],[22.35,-14.72]],4.20,Y.podTop-4.20);
  slab(body,kingWhite,[[-14.65,-43.88],[-10.15,-42.80],[-10.15,-24.60],[-14.65,-24.60]],4.20,Y.podTop-4.20);

  // Open arcade interior floor ramps & bright ceilings (Y = 0..1.25 gentle entry slope, ceiling Y = 4.18 m)
  // East Arcade (X = 22.4..26.8, Z = -35.8..-14.76)
  box(base,deckTile,24.60,0.62,-21.8,4.38,1.25,14.2);
  for(let s=0;s<6;s++) box(base,curbMat,24.60,(s+1)*0.10,-34.6+s*0.95,4.36,(s+1)*0.20,0.98);
  box(base,arcadeCeil,24.60,4.16,-25.3,4.42,0.08,21.2);
  // West Arcade / Montane Mansion Lobby (X = -14.6..-10.2, Z = -42.6..-24.63)
  box(base,deckTile,-12.40,0.62,-30.2,4.38,1.25,11.2);
  for(let s=0;s<6;s++) box(base,curbMat,-12.40,(s+1)*0.10,-41.4+s*0.95,4.36,(s+1)*0.20,0.98);
  box(base,arcadeCeil,-12.40,4.16,-33.6,4.42,0.08,18.2);

  // Smooth curved white aluminum-panelled corner drum for 東匯坊 EAST PAVILION (Y = 0 .. 7.15 m)
  // Matches 06_kings_rd_2020.jpg & 09_yc_yf_2022_1.jpg crisp horizontal paneled cladding!
  const NE_SEGS=14;
  for(let i=0;i<NE_SEGS;i++){
    const a0=-0.04+(pi*0.54)*(i/NE_SEGS);
    const a1=-0.04+(pi*0.54)*((i+1)/NE_SEGS);
    const am=(a0+a1)/2, chord=2*CORNER.r*Math.sin((a1-a0)/2)+0.06;
    const px=CORNER.cx+CORNER.r*Math.sin(am);
    const pz=CORNER.cz-CORNER.r*Math.cos(am);
    // Lower glazed/recessed shopfront band (Y = 0..3.65) + crisp white upper sign apron (Y = 3.65..7.12)
    box(base,kingWhite,px,5.38,pz,chord,3.48,0.28,-am);
    box(base,darkMetal,px,3.68,pz,chord+0.02,0.08,0.32,-am);
    box(base,darkMetal,px,7.08,pz,chord+0.02,0.10,0.34,-am);
    if(i%3===1){
      box(base,shopGlow,CORNER.cx+(CORNER.r-0.30)*Math.sin(am),1.75,CORNER.cz-(CORNER.r-0.30)*Math.cos(am),chord*0.86,3.10,0.10,-am);
      box(base,shopGlass,CORNER.cx+(CORNER.r-0.16)*Math.sin(am),1.75,CORNER.cz-(CORNER.r-0.16)*Math.cos(am),chord*0.92,3.25,0.06,-am);
    }
  }
  // White upper podium aluminum band wrapping along King's Road & Yau Man St flanking East Pavilion
  // Exact slope from (25.17,-35.64) to (45.96,-33.76) -> ry = -0.090 (aligned flush with Yick Fat wall!)
  box(base,kingWhite,35.56,5.38,-34.70,20.8,3.46,0.26,-0.090);
  box(base,kingWhite,52.85,5.38,-20.2,0.28,3.46,13.8,0.02);
  // Crisp horizontal concrete floor-band drip ledges along both courtyard podium cornices (Y = 6.95 m)
  box(body,parapetCol,17.92,Y.podTop-0.06,22.0,0.34,0.22,71.5);
  box(body,parapetCol,32.95,Y.podTop-0.06,20.0,0.34,0.22,69.0,0.022);
  box(body,parapetCol,-19.15,Y.podTop-0.06,14.0,0.34,0.22,76.0,-0.009);
  box(body,parapetCol,-1.95,Y.podTop-0.06,16.5,0.34,0.22,82.0);

  // =========================================================================
  // 5. FIVE INTERCONNECTED 19-STOREY RESIDENTIAL TOWERS (y = 7.00 .. 56.30/59.20 m)
  // =========================================================================
  const resH=Y.roof-Y.podTop;
  const ocResH=Y.ocRoof-Y.podTop;
  slab(body,creamWall,POLY_OCEANIC,Y.podTop,ocResH);
  slab(body,warmPlaster,POLY_MONTANE,Y.podTop,resH);
  slab(body,creamWall,POLY_FOOK,Y.podTop,resH);
  slab(body,creamWall,POLY_YICK_CHEONG,Y.podTop,resH);
  slab(body,whiteWall,POLY_YICK_FAT,Y.podTop,resH);

  // Subtle vertical brown expansion seam between Fook Cheong & Oceanic Mansion along King's Road (10_yc_yf_2022_2.jpg!)
  box(body,rustMetal,-10.65,(Y.podTop+Y.roof)/2,-42.98,0.65,resH,0.32);
  // Crisp horizontal drip band separating commercial podium from 1st residential floor
  box(body,parapetCol,8.0,Y.podTop+0.12,-14.8,16.4,0.24,0.30);

  // =========================================================================
  // 6. COURTYARD 3D PROJECTING PASTEL BAY-WINDOW HONEYCOMB SYSTEM!
  // Verified against 01_courtyard_2024, 02_montane_courtyard_2024, 13/14/15_yc_yf_2015
  // =========================================================================
  const rng=hk.rng(19721046);
  const bayCanopySlots=[]; // Collects exact attachment poses for Blender mbBayCanopy instances (identical in mapExterior & viewer!)
  const laundrySlots=[];   // Close-up hanging laundry cues below selected drying racks

  function pickNightMat(){
    const r=rng();
    if(r<0.14) return nightWarm;
    if(r<0.23) return nightCool;
    if(r<0.29) return nightSoft;
    return winGlass;
  }

  // Helper: build a full-height rhythmic Hong Kong courtyard wall from (x0,z0) to (x1,z1)
  // Outward normal points into courtyard = left-hand normal of (x0,z0)->(x1,z1) rotated properly via sign
  // Pass `nx, nz` explicitly (unit outward normal into courtyard) so orientation is 100% foolproof!
  function buildCourtyardFacade(x0,z0,x1,z1,nx,nz,palette,nStoreys=Y.nRes,isCourtyard=true){
    const dx=x1-x0, dz=z1-z0;
    const len=Math.hypot(dx,dz);
    const ux=dx/len, uz=dz/len;
    // Rotation ry so local +Z points along (nx, nz), local +X along (ux, uz):
    // In Three.js rotation.y = ry: local +Z -> (sin(ry), cos(ry)). So ry = atan2(nx, nz)!
    const ry=Math.atan2(nx,nz);
    const bayPitch=isCourtyard?4.45:4.80;
    const nBays=Math.max(2,Math.round(len/bayPitch));
    const step=len/nBays;

    for(let b=0;b<nBays;b++){
      const sCenter=(b+0.5)*step;
      const bx=x0+ux*sCenter, bz=z0+uz*sCenter;
      const colMat=palette[b%palette.length];
      // Alternating projecting bay window enclosure (width ~2.68 m, depth ~0.88 m) + recessed niche (~1.65 m)
      const projW=Math.min(2.74,step*0.61);
      const projD=isCourtyard?0.88:0.46;
      const nicheW=Math.max(0.8,step-projW-0.12);
      const projShift=-step*0.18;
      const nicheShift=step*0.30;

      if(far){
        // Distant "map" LOD: crisp full-height pastel projecting bay shaft + horizontal dark window bands (super low draw calls!)
        const hTot=nStoreys*Y.flH;
        const px=bx+ux*projShift+nx*(projD*0.5);
        const pz=bz+uz*projShift+nz*(projD*0.5);
        box(body,colMat,px,Y.podTop+hTot/2,pz,projW,hTot,projD,ry);
        // Rhythmic floor window ribbons on front of projecting column (every 2 floors merged cleanly or every floor)
        for(let fl=0;fl<nStoreys;fl++){
          const wy=Y.podTop+fl*Y.flH+1.72;
          box(body,winGlass,px+nx*(projD*0.5+0.03),wy,pz+nz*(projD*0.5+0.03),projW-0.18,1.38,0.06,ry);
          box(body,canopyMetal,px+nx*(projD*0.5+0.20),wy+0.82,pz+nz*(projD*0.5+0.20),projW+0.06,0.08,0.40,ry);
        }
        // Recessed niche wall vertical color accent + window band
        const rx=bx+ux*nicheShift+nx*0.05;
        const rz=bz+uz*nicheShift+nz*0.05;
        for(let fl=0;fl<nStoreys;fl+=2){
          const wy=Y.podTop+fl*Y.flH+1.75;
          box(body,winGlass,rx,wy,rz,nicheW*0.72,1.25,0.08,ry);
        }
        continue;
      }

      // Close-up (mapExterior & viewer — IDENTICAL!): Floor-by-floor projecting bay enclosures with concrete spandrels,
      // wrap-around multi-pane glazed windows, aluminum mullions, recessed kitchen windows, AC boxes & Blender mbBayCanopy!
      for(let fl=0;fl<nStoreys;fl++){
        const yBot=Y.podTop+fl*Y.flH;
        const px=bx+ux*projShift+nx*(projD*0.5);
        const pz=bz+uz*projShift+nz*(projD*0.5);
        // Subtle per-flat variation in wall shade (characteristic aged HK maintenance!)
        const fMat=(rng()<0.10)?whiteWall:colMat;
        // 1. Concrete cantilevered spandrel apron (bottom 1.12 m) + crisp floor slab drip ledge
        box(body,fMat,px,yBot+0.56,pz,projW,1.12,projD,ry);
        box(body,concreteSlab,px+nx*0.04,yBot+0.05,pz+nz*0.04,projW+0.12,0.11,projD+0.10,ry);
        // Upper lintel beam above bay window
        box(body,fMat,px,yBot+Y.flH-0.18,pz,projW,0.36,projD,ry);
        // 2. Wrap-around bay window dark interior + reflective glass (front + both side returns!)
        const winY=yBot+1.84, winH=1.42;
        const paneMat=pickNightMat();
        box(body,innerDark,px,winY,pz,projW-0.14,winH,projD-0.12,ry);
        box(body,paneMat,px+nx*(projD*0.5-0.02),winY,pz+nz*(projD*0.5-0.02),projW-0.10,winH-0.04,0.06,ry);
        // Side return window panes on projecting bay flanks
        for(const s of [-1,1]){
          box(body,paneMat,px+ux*(s*(projW*0.5-0.02)),winY,pz+uz*(s*(projW*0.5-0.02)),0.06,winH-0.06,projD-0.14,ry);
        }
        // Horizontal window sill & transom rails + 3 vertical aluminum mullions
        box(body,aluFrame,px+nx*(projD*0.5+0.02),winY+winH*0.18,pz+nz*(projD*0.5+0.02),projW-0.04,0.055,0.07,ry);
        box(body,aluFrame,px+nx*(projD*0.5+0.02),winY-winH*0.48,pz+nz*(projD*0.5+0.02),projW,0.06,0.08,ry);
        for(const mOff of [-0.34,0.0,0.34]){
          box(body,aluFrame,px+ux*(projW*mOff)+nx*(projD*0.5+0.02),winY,pz+uz*(projW*mOff)+nz*(projD*0.5+0.02),0.055,winH,0.07,ry);
        }

        // 3. Recessed inter-bay niche window + window-type AC unit
        const rx=bx+ux*nicheShift+nx*0.04;
        const rz=bz+uz*nicheShift+nz*0.04;
        const nw=Math.max(0.85,nicheW*0.72);
        box(body,innerDark,rx,winY-0.06,rz,nw,1.18,0.12,ry);
        box(body,pickNightMat(),rx+nx*0.04,winY-0.06,rz+nz*0.04,nw-0.08,1.10,0.05,ry);
        box(body,aluFrame,rx+nx*0.06,winY-0.06,rz+nz*0.06,0.05,1.12,0.06,ry);
        box(body,canopyMetal,rx+nx*0.18,winY+0.56,rz+nz*0.18,nw+0.14,0.06,0.34,ry);
        if(rng()<0.62){
          box(body,acBoxMat,rx+ux*(nw*0.24)+nx*0.22,winY-0.28,rz+uz*(nw*0.24)+nz*0.22,0.46,0.34,0.38,ry);
        }

        // 4. Register Blender mbBayCanopy (corrugated hood + iron grille cage + AC + laundry rack)
        // Checkerboard placement across all courtyard walls for natural lived-in Hong Kong rhythm!
        const faceX=px+nx*(projD*0.5);
        const faceZ=pz+nz*(projD*0.5);
        if(isCourtyard && ((fl+b)%2===0)){
          bayCanopySlots.push([faceX, yBot+Y.flH-0.34, faceZ, ry, projW/2.72]);
          if(rng()<0.38) laundrySlots.push([faceX+nx*0.50+ux*0.55, yBot+1.52, faceZ+nz*0.50+uz*0.55, ry]);
        }else if(isCourtyard){
          // Alternating lighter corrugated rain hood + white window AC box (adds rich color & depth contrast!)
          box(body,canopyMetal,faceX+nx*0.28,yBot+Y.flH-0.24,faceZ+nz*0.28,projW+0.06,0.06,0.56,ry);
          if(rng()<0.82){
            box(body,acBoxMat,faceX+ux*(-projW*0.28)+nx*0.24,winY-0.28,faceZ+uz*(-projW*0.28)+nz*0.24,0.54,0.38,0.42,ry);
          }
          if(rng()<0.42){
            box(body,acBoxMat,faceX+ux*(projW*0.30)+nx*0.22,winY-0.26,faceZ+uz*(projW*0.30)+nz*0.22,0.50,0.34,0.38,ry);
          }
        }else{
          // Exterior street facades: crisp rain hood + AC box
          box(body,canopyMetal,faceX+nx*0.22,yBot+Y.flH-0.24,faceZ+nz*0.22,projW+0.04,0.06,0.44,ry);
          if(rng()<0.65){
            box(body,acBoxMat,faceX+ux*(projW*0.28)+nx*0.18,winY-0.26,faceZ+uz*(projW*0.28)+nz*0.18,0.48,0.34,0.36,ry);
          }
        }
      }
    }
  }

  // --- A. EAST COURTYARD (WORLD-FAMOUS ICONIC CANYON: Yick Cheong E + Fook Cheong S + Yick Fat W) ---
  // Left/West Wall: Yick Cheong East Face (X = +17.77, Z = -1.26..+57.5, normal +X)
  buildCourtyardFacade(17.77,57.5,17.77,-13.6, 1,0,
    [bayOchre,bayPeach,bayMint,creamWall,bayOchre,bayBlue,bayPeach,whiteWall,bayMint,bayOchre,bayBeige,creamWall,bayPeach,bayBlue,bayOchre,bayMint]);
  // Right/East Wall: Yick Fat West Face (X = 33.86..32.30, Z = -14.2..+54.6, normal -X)
  buildCourtyardFacade(33.84,-13.8,32.32,54.6, -1,0,
    [bayRed,whiteWall,bayBeige,bayRed,creamWall,bayRed,bayBeige,whiteWall,bayRed,bayPeach,creamWall,bayRed,bayBeige,whiteWall,bayRed]);
  // North Headwall: Fook Cheong South Face (Z = -14.76, X = 17.85..33.75, normal +Z)
  // EXACT famous center baby-blue + coral-red vertical twin stripes verified in 14_yc_yf_2015_B.jpg & 16_night_montane.jpg!
  buildCourtyardFacade(18.0,-14.76,33.7,-14.76, 0,1,
    [bayPeach,bayBlue,bayRed,whiteWall]);
  // Refine East Courtyard headwall bay rhythm: add signature narrow baby-blue & coral-red twin center bay relief
  if(!far){
    for(let fl=0;fl<Y.nRes;fl++){
      const yBot=Y.podTop+fl*Y.flH;
      // Extra vertical drainage pipes flanking courtyard corners (visible in 14_yc_yf_2015_B.jpg)
      if(fl===0){
        for(const [px,pz] of [[18.05,-14.45],[33.55,-14.45],[18.10,18.0],[33.15,18.0],[18.10,44.0],[32.60,44.0]]){
          tube(body,darkMetal,px,(Y.podTop+Y.roof)/2,pz,0.09,resH,0.09,8);
        }
      }
      // Subtle weathered roof parapet drip coping at top
      if(fl===Y.nRes-1){
        box(body,parapetCol,25.8,Y.roof+0.55,-14.55,16.4,1.10,0.45);
      }
    }
  }

  // --- B. WEST COURTYARD (MONTANE MANSION COURTYARD: Montane E + Oceanic E + Oceanic/Fook S + Yick Cheong W) ---
  // West Wall (North Oceanic segment Z = -24.6..-9.5 + South Montane segment Z = -9.5..+52.0, normal +X)
  buildCourtyardFacade(-19.14,-24.5,-19.53,-9.5, 1,0,[bayBlush,creamWall,bayBlue],Y.nRes+1,true);
  buildCourtyardFacade(-19.50,-9.5,-18.94,52.0, 1,0,
    [bayBlush,creamWall,bayBlue,bayBeige,whiteWall,bayPeach,bayMint,creamWall,bayBlush,bayBlue,bayBeige,creamWall,bayPeach,whiteWall]);
  // East Wall: Yick Cheong West Face (X = -1.80, Z = +57.5..-24.0, normal -X)
  buildCourtyardFacade(-1.80,57.5,-1.80,-24.0, -1,0,
    [creamWall,bayBlue,bayBlush,bayMint,whiteWall,bayPeach,creamWall,bayBeige,bayBlue,bayBlush,whiteWall,bayMint,bayPeach,creamWall,bayBeige,bayBlue,whiteWall,bayBlush]);
  // North Headwall: Oceanic + Fook Cheong South Face (Z = -24.63, X = -19.1..-1.8, normal +Z)
  buildCourtyardFacade(-19.1,-24.63,-1.8,-24.63, 0,1,
    [bayBlush,bayBlue,creamWall,bayPeach]);

  // --- C. KING'S ROAD CURVED NORTH EXTERIOR FACADE (05_fook_cheong_2018, 09/10_yc_yf_2022) ---
  // Sweeps continuously across Oceanic Mansion -> Fook Cheong -> Yick Fat!
  function buildStreetFacade(x0,z0,x1,z1,nStoreys=Y.nRes,pal=[whiteWall,creamWall,kingWhite]){
    const dx=x1-x0, dz=z1-z0, len=Math.hypot(dx,dz);
    // Outward normal facing North (-Z): rotate (dx, dz) left when going East (+X) => (dz/len, -dx/len)
    let nx=dz/len, nz=-dx/len;
    if(nz>0){ nx=-nx; nz=-nz; }
    buildCourtyardFacade(x0,z0,x1,z1,nx,nz,pal,nStoreys,false);
  }
  buildStreetFacade(-56.6,-56.3,-50.4,-56.1, Y.nRes+1, [kingWhite,whiteWall]);           // Oceanic NW bevel
  buildStreetFacade(-50.2,-56.0,-38.6,-51.3, Y.nRes+1, [kingWhite,whiteWall,creamWall]); // Oceanic W
  buildStreetFacade(-38.6,-51.3,-22.2,-45.6, Y.nRes+1, [whiteWall,kingWhite,creamWall]); // Oceanic Mid
  buildStreetFacade(-22.2,-45.6,-10.8,-42.9, Y.nRes+1, [creamWall,whiteWall,kingWhite]); // Oceanic E
  buildStreetFacade(-10.4,-42.8,  1.2,-40.3, Y.nRes,   [whiteWall,bayBlush,creamWall]);  // Fook Cheong W
  buildStreetFacade(  1.2,-40.3, 17.5,-36.6, Y.nRes,   [creamWall,whiteWall,bayBlush]);  // Fook Cheong Mid
  buildStreetFacade( 17.5,-36.6, 25.2,-35.6, Y.nRes,   [whiteWall,creamWall]);           // Fook Cheong E
  buildStreetFacade( 25.2,-35.6, 45.8,-33.8, Y.nRes,   [kingWhite,whiteWall,creamWall]); // Yick Fat N

  // Curved cylindrical windows wrapping around Yick Fat NE Corner (09_yc_yf_2022_1.jpg!)
  for(let fl=0;fl<Y.nRes;fl++){
    const wy=Y.podTop+fl*Y.flH+1.75;
    for(const angDeg of [16,45,74]){
      const a=angDeg*pi/180;
      const rWin=(angDeg===45)?CORNER.r+0.20:CORNER.r+0.08;
      const wx=CORNER.cx+rWin*Math.sin(a);
      const wz=CORNER.cz-rWin*Math.cos(a);
      box(body,innerDark,CORNER.cx+(rWin-0.05)*Math.sin(a),wy,CORNER.cz-(rWin-0.05)*Math.cos(a),2.22,1.34,0.16,-a);
      box(body,pickNightMat(),wx,wy,wz,2.10,1.24,0.08,-a);
      box(body,concreteSlab,CORNER.cx+(rWin+0.08)*Math.sin(a),wy-0.78,CORNER.cz-(rWin+0.08)*Math.cos(a),2.50,0.12,0.24,-a);
      if(!far){
        box(body,aluFrame,wx,wy,wz,0.06,1.26,0.14,-a);
        box(body,aluFrame,wx,wy+0.22,wz,2.12,0.05,0.12,-a);
        if(rng()<0.55) box(body,acBoxMat,CORNER.cx+(rWin+0.18)*Math.sin(a+0.05),wy-0.30,CORNER.cz-(rWin+0.18)*Math.cos(a+0.05),0.46,0.34,0.36,-a);
      }
    }
  }

  // --- D. EAST FLANK (Yau Man Street 祐民街), WEST FLANK (Quarry Bay Street) & SOUTH END WALLS ---
  // Yick Fat East Face along Yau Man St (normal +X)
  buildCourtyardFacade(52.8,-27.0,51.4,24.0, 1,0,[whiteWall,creamWall,kingWhite],Y.nRes,false);
  buildCourtyardFacade(51.5,24.2,57.1,53.2, 0.98,-0.19,[whiteWall,creamWall],Y.nRes,false);
  // Montane Mansion & Oceanic Mansion stepped West Faces along Quarry Bay St (normal -X — zero blank strips!)
  buildCourtyardFacade(-56.3,-33.0,-56.7,-56.2, -1,0,[whiteWall,creamWall],Y.nRes+1,false);
  buildCourtyardFacade(-52.5,-30.6,-52.5,-33.1, -1,0,[creamWall],Y.nRes+1,false);
  buildCourtyardFacade(-37.65,-17.7,-37.73,-30.6, -1,0,[whiteWall,creamWall,bayBlush],Y.nRes+1,false);
  buildCourtyardFacade(-45.85,-9.3,-45.95,-17.4, -1,0,[creamWall,warmPlaster],Y.nRes+1,false);
  buildCourtyardFacade(-45.8,-1.3,-45.8,-9.2, -1,0,[warmPlaster,creamWall],Y.nRes,false);
  buildCourtyardFacade(-38.2,14.5,-38.2,-1.3, -1,0,[warmPlaster,bayBlush,creamWall],Y.nRes,false);
  buildCourtyardFacade(-41.9,19.8,-41.9,14.6, -1,0,[creamWall,warmPlaster],Y.nRes,false);
  buildCourtyardFacade(-39.4,25.8,-39.4,19.9, -1,0,[warmPlaster,bayBlush],Y.nRes,false);
  buildCourtyardFacade(-36.7,31.7,-36.8,25.8, -1,0,[creamWall,warmPlaster],Y.nRes,false);
  buildCourtyardFacade(-33.6,40.5,-33.7,31.8, -1,0,[warmPlaster,creamWall],Y.nRes,false);
  buildCourtyardFacade(-29.5,52.4,-29.6,40.6, -1,0,[creamWall,bayBlush],Y.nRes,false);
  // South end-gables of the 3 arms (+Z faces) — dense window grids + podium service bays (zero blank walls!)
  buildCourtyardFacade(-29.5,52.52,-19.0,52.48, 0,1,[warmPlaster,bayBlush],Y.nRes,false);
  buildCourtyardFacade(-1.7,58.18,17.7,58.18,   0,1,[creamWall,bayOchre,bayPeach,bayMint],Y.nRes,false);
  buildCourtyardFacade(32.4,55.18,56.8,53.80,   0,1,[whiteWall,bayRed,creamWall,bayBeige],Y.nRes,false);
  // Ground-floor podium trim, service doors & ventilation louvers on South & West podium plinths (removes flat grey slabs!)
  for(const [gx,gz,gw] of [[-24.2,52.62,9.8],[8.0,58.28,18.8],[44.5,54.85,22.8]]){
    box(body,parapetCol,gx,Y.podTop-0.15,gz,gw+0.4,0.26,0.28);
    box(body,concreteSlab,gx,3.85,gz,gw+0.3,0.18,0.22);
    const nB=Math.max(2,Math.round(gw/4.5));
    for(let k=0;k<nB;k++){
      const bx=gx-gw/2+(k+0.5)*(gw/nB);
      box(body,darkMetal,bx,1.65,gz+0.04,2.10,2.75,0.12);
      box(body,innerDark,bx,5.35,gz+0.04,2.30,1.45,0.10);
      box(body,winGlass,bx,5.35,gz+0.08,2.16,1.34,0.05);
      box(body,aluFrame,bx,5.35,gz+0.11,0.05,1.36,0.05);
    }
  }
  for(const [wx,wz,wl] of [[-38.28,6.5,14.0],[-33.76,36.2,7.6],[-29.70,46.5,10.5],[-45.92,-13.0,15.0]]){
    box(body,parapetCol,wx,Y.podTop-0.15,wz,0.26,0.26,wl);
    box(body,concreteSlab,wx,3.85,wz,0.22,0.18,wl);
    for(let off=-wl*0.32;off<=wl*0.33;off+=4.2){
      box(body,darkMetal,wx-0.04,1.65,wz+off,0.12,2.70,2.00);
      box(body,winGlass,wx-0.05,5.35,wz+off,0.08,1.35,2.20);
    }
  }

  // =========================================================================
  // 7. PATCHWORK ROOFTOPS, CONTINUOUS PARAPETS & PENTHOUSES (LandsD ortho_z19.png!)
  // =========================================================================
  function addPolyParapet(poly,yRoof,yTop){
    const ph=yTop-yRoof, yc=yRoof+ph/2, t=0.42;
    for(let i=0;i<poly.length;i++){
      const [x0,z0]=poly[i],[x1,z1]=poly[(i+1)%poly.length];
      const len=Math.hypot(x1-x0,z1-z0);
      if(len<0.5) continue;
      const ang=Math.atan2(z0-z1,x1-x0);
      box(roof,parapetCol,(x0+x1)/2,yc,(z0+z1)/2,len+t,ph,t,ang);
    }
  }
  slab(roof,roofBase,POLY_OCEANIC,Y.ocRoof,0.14);
  slab(roof,roofBase,POLY_MONTANE,Y.roof,0.14);
  slab(roof,roofBase,POLY_FOOK,Y.roof,0.14);
  slab(roof,roofBase,POLY_YICK_CHEONG,Y.roof,0.14);
  slab(roof,roofBase,POLY_YICK_FAT,Y.roof,0.14);

  // Continuous outer E-shaped complex parapet (no fake interior cross-bars between connected slabs!)
  const OUTER_PARAPET_LOW=[
    [-19.53,-9.55],[-18.92,52.47],[-29.55,52.57],[-29.66,40.58],[-33.62,40.62],
    [-33.71,31.77],[-36.76,31.80],[-36.81,25.79],[-39.35,25.82],[-39.41,19.84],
    [-41.89,19.87],[-41.94,14.60],[-38.09,14.56],[-38.25,-1.37],[-45.74,-1.29],[-45.82,-9.27]
  ];
  addPolyParapet(OUTER_PARAPET_LOW,Y.roof,Y.parapet);
  addPolyParapet(POLY_OCEANIC,Y.ocRoof,Y.ocParapet);
  addPolyParapet([
    [-10.63,-42.92],[1.24,-40.35],[17.47,-36.63],[25.17,-35.64],[36.25,-34.55],
    [45.96,-33.76],[47.63,-33.50],[49.15,-32.98],[50.36,-32.31],[51.28,-31.43],
    [52.15,-30.29],[52.65,-28.80],[52.87,-27.29],[51.41,24.09],[51.55,31.63],
    [52.07,37.11],[52.96,41.95],[54.82,47.78],[57.27,53.69],[49.32,53.52],
    [49.26,54.98],[41.32,54.80],[41.31,55.44],[32.30,55.16],[33.86,-14.76],
    [17.78,-14.76],[17.77,58.18],[-1.80,58.19],[-1.79,-24.64],[-10.39,-24.63]
  ],Y.roof,Y.parapet);

  // Authentic patchwork rooftop waterproofing squares & lift/stair machine penthouses seen in ortho_z19.png!
  const roofMats=[roofPatchA,roofPatchB,roofRust,roofMint,parapetCol];
  const rRng=hk.rng(19720701);
  // Yick Cheong center slab roof patchwork & stair penthouses
  for(let rz=-4;rz<=52;rz+=7.2){
    const rm=roofMats[Math.floor(rRng()*roofMats.length)];
    box(roof,rm,8.0,Y.roof+0.18,rz,16.6,0.08,6.4);
    if(Math.abs(rz-8)<4||Math.abs(rz-30)<4||Math.abs(rz-48)<4){
      box(roof,parapetCol,7.8,Y.roof+1.65,rz,5.8,3.10,4.6);
      box(roof,roofPatchB,7.8,Y.roof+3.28,rz,6.0,0.16,4.8);
    }
  }
  // Yick Fat east slab roof patchwork & stair penthouses
  for(let rz=-20;rz<=48;rz+=7.6){
    const rm=roofMats[Math.floor(rRng()*roofMats.length)];
    box(roof,rm,42.5,Y.roof+0.18,rz,14.8,0.08,6.8);
    if(Math.abs(rz+5)<4||Math.abs(rz-20)<4||Math.abs(rz-42)<4){
      box(roof,parapetCol,42.2,Y.roof+1.65,rz,5.6,3.10,4.4);
      box(roof,roofRust,42.2,Y.roof+3.28,rz,5.8,0.16,4.6);
    }
  }
  // Montane Mansion west slab roof patchwork & stair penthouses
  for(let rz=-4;rz<=46;rz+=7.8){
    const rm=roofMats[Math.floor(rRng()*roofMats.length)];
    box(roof,rm,-28.2,Y.roof+0.18,rz,13.0,0.08,6.6);
    if(Math.abs(rz-4)<4||Math.abs(rz-26)<4){
      box(roof,parapetCol,-27.5,Y.roof+1.65,rz,5.2,3.10,4.2);
      box(roof,roofPatchA,-27.5,Y.roof+3.28,rz,5.4,0.16,4.4);
    }
  }
  // Fook Cheong & Oceanic Mansion north spine penthouses & turquoise roof patches (visible in ortho_z19.png!)
  box(roof,roofMint,12.5,Y.roof+0.18,-27.5,9.5,0.08,11.0);
  box(roof,roofMint,24.5,Y.roof+0.18,-25.0,8.2,0.08,12.5);
  box(roof,parapetCol,4.5,Y.roof+1.75,-28.5,6.8,3.30,5.2);
  box(roof,parapetCol,-36.0,Y.ocRoof+1.75,-41.5,7.2,3.30,5.8);
  box(roof,parapetCol,-47.5,Y.ocRoof+1.55,-45.0,5.5,2.90,4.6);

  // Distant-LOD simplified placeholders for the 6 Blender close-up assets (ZERO close/ dependency in "map"!)
  const DOME_POS=[
    [41.8, Y.roof+0.14, -25.2],   // Yick Fat NE dome water tank (ortho_z19.png)
    [13.5, Y.roof+0.14, -22.5],   // Fook Cheong dome water tank (ortho_z19.png)
    [-25.5, Y.ocRoof+0.14, -36.5] // Oceanic Mansion dome water tank (ortho_z19.png)
  ];
  const VENT_POS=[
    [25.4, Y.deck, 38.0], [25.4, Y.deck, 21.0], [25.4, Y.deck, 3.0], // East Courtyard 3 vent plinths
    [-10.4, Y.deck, 26.0], [-10.4, Y.deck, 4.0]                     // West Courtyard 2 vent plinths
  ];
  if(far){
    for(const [dx,dy,dz] of DOME_POS) tube(roof,kingWhite,dx,dy+1.7,dz,1.95,3.4,1.55,10);
    for(const [vx,vy,vz] of VENT_POS) box(body,ventMint,vx,vy+0.68,vz,3.0,1.36,5.0);
    // Simplified sloped courtyard shop awnings
    box(base,awningGreen,19.1,4.65,20.0,2.6,0.22,64.0);
    box(base,awningTeal,31.6,4.65,20.0,2.6,0.22,64.0);
    box(base,awningTeal,-17.8,4.65,16.0,2.6,0.22,66.0);
    box(base,awningGreen,-3.2,4.65,16.0,2.6,0.22,66.0);
    // Simplified East Pavilion red sign arc placeholder
    box(base,eastRedSign,50.9,5.4,-31.7,5.4,2.2,0.18,-pi/4);
    // Simplified south courtyard stairs
    box(base,curbMat,25.4,0.62,55.2,6.0,1.25,2.8);
    box(base,curbMat,-10.4,0.62,52.2,6.0,1.25,2.8);
  }

  // =========================================================================
  // 8. CLOSE-UP DETAILS & ALL 6 BLENDER 5.2.6 ASSETS (mapExterior & viewer ONLY!)
  // =========================================================================
  let nightRefs=null;
  if(!far&&window.monsterBldgDetails){
    nightRefs=window.monsterBldgDetails(kit,{
      Y,CORNER,DOME_POS,VENT_POS,bayCanopySlots,laundrySlots,
      creamWall,whiteWall,kingWhite,parapetCol,concreteSlab,darkConcrete,
      ventMint,awningTeal,awningGreen,aluFrame,darkMetal,rustMetal,canopyMetal,
      steelPipe,acBoxMat,eastRedSign,curbMat,shopGlass,innerDark,shopGlow,
      arabicaWhite,arcadeLight,nightWarm,nightCool,nightSoft
    });
  }

  // Dynamic view hook: dims sky reflection & lights up warm/cool apartment windows & courtyard shops at night!
  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.12:1.0;
    nightWarm.emissiveIntensity=isNight?1.35:0.0;
    nightCool.emissiveIntensity=isNight?1.15:0.0;
    nightSoft.emissiveIntensity=isNight?1.05:0.0;
    shopGlow.emissiveIntensity=isNight?1.45:0.52;
    arabicaWhite.emissiveIntensity=isNight?1.10:0.22;
    arcadeLight.emissiveIntensity=isNight?1.60:0.85;
    if(nightRefs&&nightRefs.setNight) nightRefs.setNight(isNight);
  };

  // =========================================================================
  // 9. CAMERA VIEWS (matching landmark.json views list)
  // =========================================================================
  return done({
    orbit:     {target:[4,27,2],       theta:0.46,  phi:1.04, span:126, frameWidth:152},
    courtyard: {target:[25.4,43.0,0.0],theta:0.0,   phi:2.64, distance:44.0, fieldOfView:76,
                note:"益昌大廈與益發大廈東中庭仰望 · 十九層彩色凸窗峽谷"},
    podium:    {target:[25.4,9.5,14.0],theta:-0.01, phi:1.68, distance:44.5, fieldOfView:58,
                note:"益昌大廈架高混凝土中庭平台、通風井、% Arabica、商舖斜簷篷與南端入庭階梯"},
    kingsrd:   {target:[4.0,25.0,-38.0],theta:2.82, phi:1.46, distance:84.0, fieldOfView:52,
                note:"英皇道北向弧形正立面與電車路軌 · 益發大廈、福昌樓及海景樓"},
    corner:    {target:[48.5,8.2,-29.8],theta:2.35, phi:1.45, distance:26.0, fieldOfView:48,
                note:"英皇道與祐民街交界益發大廈弧形轉角 · 東匯坊 3D 招牌"},
    montane:   {target:[-10.4,8.5,2.0],theta:0.01,  phi:1.66, distance:45.0, fieldOfView:58,
                note:"海山樓與益昌大廈西庭院 · 管理處入口大堂及風化粉彩凸窗"},
    roofs:     {target:[2.0,55.0,-2.0],theta:0.28,  phi:0.42, span:134, frameWidth:156},
    night:     {target:[25.4,42.0,2.0],theta:0.0,   phi:2.62, distance:43.0, fieldOfView:76,
                lightScale:[0.22,0.28,0.18], exposure:1.28,
                note:"怪獸大廈東中庭萬家燈火夜景 · 暖黃與冷白住戶窗光"}
  });
};
