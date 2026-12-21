// 勵德邨 · Lai Tak Tsuen (2–38 Lai Tak Tsuen Road, Tai Hang, Hong Kong, 1975–76)
// Architect: Wong Cho Tong Architects & Engineers (黃祖棠建築工程設計所) for Hong Kong Housing Society (香港房屋協會).
// Three residential complexes (8 blocks):
//   - Lai Kit Lau (勵潔樓, Blocks 1 & 2, 38 Lai Tak Tsuen Rd): 27-storey twin-cylinder tower (NW)
//   - Tak Chuen Lau (德全樓, Blocks 3 & 4, 36 Lai Tak Tsuen Rd): 27-storey twin-cylinder tower (Center-NW)
//   - Tsuen Wing Lau (邨榮樓, Blocks 5–8, 16 Lai Tak Tsuen Rd): 26–28 storey staggered 4-wing linear block
//     above Lai Tak Plaza (勵德坊) elevated retail colonnade & undulating pergola promenade.
// Local metres with heading = 62.85°, datum y = 0.0 m ≡ 45.0 mPD (LandsD CSDI):
//   +Z faces 242.85° WSW (Lai Tak Tsuen Road, Tai Hang, Causeway Bay & Victoria Harbour)
//   -Z faces 62.85° ENE (Tai Hang green hillside slope)
//   +X runs 152.85° SSE along Tsuen Wing Lau; -X runs 332.85° NNW toward Tak Chuen Lau & Lai Kit Lau.
// Verified against LandsD CSDI Building WFS (mPD elevations & footprints), LandsD Z19 orthophoto,
// OSM relations 2014281/2014282 & ways 149399012/181425624, and 2014–2026 Wikimedia Commons photography.
window.buildLaiTakTsuen=detail=>{
  const kit=window.makeLandmarkParts("lai-tak-tsuen",detail);
  const {T,hk,root,far,pi,mat,metal,glass,emit,box,tube,beam,face,slab,tree,body,base,roof,ground,done}=kit;

  // =========================================================================
  // 1. CALIBRATED 2020–2026 EXTERIOR & ICONIC INTERIOR ATRIUM PALETTE
  // =========================================================================
  const pinkWall=mat(0xe6ccce,.85,.02);       // Current 2021–26 signature blush-pink concrete piers & floor bands
  const pinkSoft=mat(0xebd6d7,.86,.02);       // Lighter blush plaster on stairwells & end gables
  const slateBlue=mat(0x92abc0,.84,.02);      // Signature powder/slate-blue vertical bay columns & central core
  const slateDeep=mat(0x6c859a,.82,.03);      // Deeper blue-grey recessed louvers & shadow panels
  const sageGreen=mat(0x556653,.84,.02);      // Signature olive/sage-green vertical bands, bridge towers & crowns
  const sageLight=mat(0x6f816c,.85,.02);      // Softer sage-green trim
  const warmCream=mat(0xe6dfd4,.86,.02);      // Cream-ivory wall & plaza concrete
  const concreteGrey=mat(0x9a9c9d,.90,.02);   // Open stilt carpark columns, beams & retaining walls
  const darkConcrete=mat(0x2d3238,.94,.02);   // Deep under-carpark shadow core (08_bus_terminus.jpg)
  const roofDeck=mat(0x88847b,.94,.01);       // Weathered waterproof rooftop slabs
  const roofPatch=mat(0x9c9586,.94,.01);      // Rooftop paving tiles
  const viaductWhite=mat(0xdedcd6,.84,.02);   // Curved white concrete viaduct parapet & crisp white emblem relief
  const roadMat=mat(0x474b50,.96,.01);        // Asphalt carriageway
  const sidewalkMat=mat(0xa09f9a,.92,.02);    // Concrete pedestrian pavement
  const hillsideMat=mat(0x566945,.96,.01);    // Tai Hang wooded hillside slope
  const planterSoil=mat(0x4f4438,.95,.01);    // Roof garden & podium planter soil
  const planterLeaf=mat(0x45693c,.94,.01);    // Shrubs & podium hedges

  // Iconic interior circular atrium palette (File:Lai_Tak_Tsuen.jpg)
  // Subtle sky-bounce emissive ensures cantilevered soffits & mosaic rims read vividly looking up & down!
  const atriumCream=mat(0xe0dcc4,.82,.02,{emissive:0xdad8c0,emissiveIntensity:0.24});
  const atriumMosaic=mat(0x6c90ac,.58,.08,{emissive:0x6086a4,emissiveIntensity:0.16});
  const firePipeRed=metal(0xc22422,.32);
  firePipeRed.emissive=new T.Color(0x681010);
  firePipeRed.emissiveIntensity=0.22;

  // Lai Tak Plaza (勵德坊) retail colonnade palette (04_lai_tak_hk.jpg, 20_mall_lobby.jpg, 24_crosswalk.jpg)
  const plazaTile=mat(0xc2ac92,.82,.03);      // Beige strip-tiled square colonnade piers
  const pergolaWood=mat(0xb88f5e,.76,.05);    // Undulating wavy timber-tone pergola slats
  const waveMint=metal(0x46a278,.36);         // Signature mint-jade curved-wave pedestrian balustrades
  const wellcomeRed=mat(0xc81e28,.62,.06);    // Wellcome supermarket fascia
  const hkhsRed=metal(0xc42026,.34);          // Crimson HKHS circular emblem backing disc
  const aluFrame=metal(0xcfd5da,.28);         // Aluminum window mullions & stainless lobby frames
  const darkMetal=metal(0x363b40,.36);        // Louver vents & steel brackets
  const steelPipe=metal(0xb4bcc2,.26);        // Handrails & street lamps

  const winGlass=glass("windows",0x1c2a34,.28,72,2.75);
  const cylGlass=glass("cylwin",0x141e26,.15,72,2.75); // Deep recessed shadow glazing behind cylinder balconies!
  const shopGlass=glass("shopfront",0x1c2b35,.38,8,2.2);
  shopGlass.transparent=true; shopGlass.opacity=0.40;

  const innerDark=mat(0x161b20,.94,.02);
  const atriumGlow=mat(0xffe6b8,.35,0,{emissive:0xffd488,emissiveIntensity:.75});
  const lobbyFloorGlow=mat(0xd8a86e,.62,.04,{emissive:0xe8a454,emissiveIntensity:.55});
  const shopGlow=mat(0xf4e6c8,.42,0,{emissive:0xebc884,emissiveIntensity:.62});
  const nightWarm=mat(0x28333c,.42,.08,{emissive:0xffca6e,emissiveIntensity:0.0});
  const nightCool=mat(0x243440,.42,.08,{emissive:0xbbe6ff,emissiveIntensity:0.0});

  hk.masonry(pinkWall,3.2,2.75,0);
  hk.masonry(plazaTile,0.66,0.42,0);
  hk.masonry(sidewalkMat,1.0,1.0,1);
  hk.masonry(roofDeck,2.5,2.5,1);

  // =========================================================================
  // 2. SURVEYED ELEVATIONS (y = 0 ≡ 45.0 mPD) & EXACT CYLINDER / WING LAYOUT
  // =========================================================================
  const Y={
    roadBase:0.0,    // 45.0 mPD: Lai Tak Tsuen Rd viaduct / Lai Kit Lau stilt carpark base
    roadTW:1.0,      // 46.0 mPD: Lai Tak Tsuen Rd along Tsuen Wing Lau frontage
    lobby:5.5,       // 50.5 mPD: Cylinder ground entrance lobby & bottom of circular atrium well
    atriumStart:8.4, // First cantilevered circular corridor ring (leaves 2.9 m open lobby headroom below!)
    promenade:5.4,   // 50.4 mPD: Lai Tak Plaza elevated shopping promenade deck
    twPodTop:10.5,   // 55.5 mPD: Tsuen Wing Lau podium roof / residential base
    cylPodTop:11.6,  // 56.6 mPD: Lai Kit Lau & Tak Chuen Lau curved landscaped podium deck
    flCyl:2.754,     // 24 visible storeys above podium (11.6 + 24*2.754 = 77.70 m = 122.7 mPD!)
    nCylVis:24,      // 24 visible exterior balcony floors above podium deck
    nAtrium:25,      // 25 circular corridor rings from y=8.4 up to y=74.9 m (26th level = lobby floor y=5.5!)
    flAtrium:2.772,  // (77.7 - 8.4) / 25 = 2.772 m per ring
    cylRoof:77.7,    // 122.7 mPD: Exact LandsD TopHeight of Lai Kit Lau & Tak Chuen Lau
    flTW:2.673,      // 26 floors = 69.5 m -> 10.5 + 69.5 = 80.0 m = 125.0 mPD!
    twLowRoof:74.65, // Wings 1 & 3 (24 storeys above podium, 2 floors lower than Wings 2 & 4!)
    twHighRoof:80.0  // Wings 2 & 4 (26 storeys above podium, exact LandsD 125.0 mPD!)
  };

  // Exact LandsD / OSM centers of the 4 cylindrical rings (heading = 62.85°):
  const CYLINDERS=[
    {id:"LKL_W", name:"勵潔樓西筒", cx:-132.02, cz:-4.05,  pairCx:-134.16, pairCz:-37.84},
    {id:"LKL_E", name:"勵潔樓東筒", cx:-134.16, cz:-37.84, pairCx:-132.02, pairCz:-4.05},
    {id:"TCL_NW",name:"德全樓西北筒",cx:-88.64,  cz:19.67,  pairCx:-56.22,  pairCz:14.06},
    {id:"TCL_SE",name:"德全樓東南筒",cx:-56.22,  cz:14.06,  pairCx:-88.64,  pairCz:19.67}
  ];
  for(const c of CYLINDERS){
    c.bridgeAng=Math.atan2(c.pairCx-c.cx, c.pairCz-c.cz);
  }

  // Exact LandsD 4 staggered wings of Tsuen Wing Lau (邨榮樓 Blocks 5–8):
  const TW_WINGS=[
    {id:"B5", x0:-12.02, x1:28.10,  z0:-6.58, z1:10.00, floors:24, roof:Y.twLowRoof,  hasCore:false},
    {id:"B6", x0:28.00,  x1:77.28,  z0:0.30,  z1:17.34, floors:26, roof:Y.twHighRoof, hasCore:true},
    {id:"B7", x0:77.20,  x1:114.02, z0:-6.40, z1:10.82, floors:24, roof:Y.twLowRoof,  hasCore:false},
    {id:"B8", x0:113.95, x1:159.06, z0:0.95,  z1:17.40, floors:26, roof:Y.twHighRoof, hasCore:false}
  ];

  // Helper: hollow annular cylinder (open central circular lightwell!)
  function hollowCylinder(grp,m,cx,cz,rIn,rOut,y0,y1,segs){
    const ptsOut=[],ptsIn=[];
    for(let i=0;i<=segs;i++){
      const a=2*pi*i/segs, s=Math.sin(a), c=Math.cos(a);
      ptsOut.push([cx+rOut*s, cz+rOut*c]);
      ptsIn.push([cx+rIn*s, cz+rIn*c]);
    }
    for(let i=0;i<segs;i++){
      const [ox0,oz0]=ptsOut[i], [ox1,oz1]=ptsOut[i+1];
      const [ix0,iz0]=ptsIn[i],  [ix1,iz1]=ptsIn[i+1];
      face(grp,m,[ox0,y0,oz0],[ox1,y0,oz1],[ox1,y1,oz1],[ox0,y1,oz0]);
      face(grp,m,[ix1,y0,iz1],[ix0,y0,iz0],[ix0,y1,iz0],[ix1,y1,iz1]);
      face(grp,m,[ox0,y1,oz0],[ox1,y1,oz1],[ix1,y1,iz1],[ix0,y1,iz0]);
      face(grp,m,[ix0,y0,iz0],[ix1,y0,iz1],[ox1,y0,oz1],[ox0,y0,oz0]);
    }
  }

  function cylinderSkin(grp,m,cx,cz,r,y0,y1,segs,inward=false){
    for(let i=0;i<segs;i++){
      const a0=2*pi*i/segs, a1=2*pi*(i+1)/segs;
      const x0=cx+r*Math.sin(a0), z0=cz+r*Math.cos(a0);
      const x1=cx+r*Math.sin(a1), z1=cz+r*Math.cos(a1);
      if(inward) face(grp,m,[x1,y0,z1],[x0,y0,z0],[x0,y1,z0],[x1,y1,z1]);
      else face(grp,m,[x0,y0,z0],[x1,y0,z1],[x1,y1,z1],[x0,y1,z0]);
    }
  }

  // =========================================================================
  // 3. TIGHTLY BOUNDED HILLSIDE SITE, LAI TAK TSUEN ROAD VIADUCT & TREES
  // =========================================================================
  const siteBasePoly=[
    [-166,-56],[-118,-56],[-94,-16],[-42,-12],[164,-12],
    [164,34],[144,53],[124,42],[92,35],[48,35],[-6,36],
    [-42,42],[-82,53],[-118,46],[-162,15]
  ];
  slab(ground,sidewalkMat,siteBasePoly,-0.35,0.40);

  const hillBackPoly=[
    [-165,-56],[-116,-56],[-94,-16],[-36,-10],[162,-10],
    [162,-26],[70,-26],[-40,-24],[-108,-42],[-135,-64],[-165,-62]
  ];
  slab(ground,hillsideMat,hillBackPoly,0.0,8.5);
  // Circular landscaped hillside recreation terrace NE of Lai Kit Lau (ortho_z19.png, way 1427294097)
  tube(ground,roofPatch,-128.0,11.2,-63.0,11.5,1.2,11.5,far?14:28);
  tube(ground,concreteGrey,-128.0,5.6,-63.0,11.8,11.2,12.4,far?14:28);

  // Curved Lai Tak Tsuen Road (勵德邨道) carriageway following exact OSM waypoints
  const roadPts=[
    [-161.4,7.3],[-156.3,11.0],[-147.4,16.5],[-125.9,32.7],[-115.9,38.9],
    [-101.1,44.7],[-85.4,46.2],[-62.7,41.9],[-32.3,34.0],[-5.1,30.0],
    [50.7,28.9],[88.1,29.1],[112.6,29.2],[122.3,33.6],[130.4,39.2],[145.9,51.0]
  ];
  for(let i=0;i<roadPts.length-1;i++){
    const [x0,z0]=roadPts[i], [x1,z1]=roadPts[i+1];
    const len=Math.hypot(x1-x0,z1-z0), ang=Math.atan2(z0-z1,x1-x0);
    const mx=(x0+x1)/2, mz=(z0+z1)/2;
    const isTW=(mx>-18);
    const ry=isTW?Y.roadTW:Y.roadBase+0.25;
    box(ground,roadMat,mx,ry-0.08,mz,len+1.2,0.22,9.0,ang);
    const nx=-Math.sin(ang), nz=Math.cos(ang);
    box(ground,sidewalkMat,mx+nx*5.4,ry+0.02,mz+nz*5.4,len+0.8,0.26,2.1,ang);
    box(ground,sidewalkMat,mx-nx*5.2,ry+0.02,mz-nz*5.2,len+0.8,0.26,1.8,ang);
    box(ground,viaductWhite,mx+nx*6.35,ry+0.58,mz+nz*6.35,len+0.6,1.08,0.28,ang);
    box(ground,steelPipe,mx+nx*6.35,ry+1.18,mz+nz*6.35,len+0.5,0.06,0.08,ang);
    box(ground,viaductWhite,mx,ry+0.04,mz,len*0.48,0.015,0.14,ang);
  }
  // Bus Terminus paved turning apron at NW bend (ortho_z19.png, 25_bus_term2.jpg)
  slab(ground,roadMat,[[-160,6],[-145,15],[-152,24],[-166,14]],0.0,0.28);

  // Wooded Tai Hang hillside trees & podium garden trees (every trunk verified inside its supporting slab!)
  const treeSpots=[
    // Rear ENE green hillside embankment (all strictly inside hillBackPoly at y = 8.5 m)
    [-148,-59,8.5,11],[-132,-59,8.5,11],[-106,-38,8.5,11],[-82,-16,8.5,10],
    [-54,-14,8.5,11],[-22,-16,8.5,11],[16,-16,8.5,11],[52,-15,8.5,12],
    [96,-16,8.5,11],[138,-15,8.5,11],
    // Landscaped podium deck trees between Lai Kit Lau & Tak Chuen Lau (strictly inside LKL_POD_POLY, >16m from cylinders)
    [-112,18,Y.cylPodTop,7.2],[-104,25,Y.cylPodTop,6.8],[-122,12,Y.cylPodTop,6.2],
    [-106,12,Y.cylPodTop,6.6],[-118,22,Y.cylPodTop,6.0],
    // Mid Podium landscaped garden trees (strictly inside MID_POD_POLY at y = 10.9 m)
    [-24,14,Y.twPodTop+0.4,5.8],[-30,6,Y.twPodTop+0.4,5.4],
    // Lower road-side & estate apron trees (strictly inside siteBasePoly at y = 0.05..0.8 m)
    [-98,4,0.05,8.5],[-75,-1,0.05,8.5],[-72,49,0.05,9.5],[-102,48,0.05,9.0]
  ];
  for(const [tx,tz,ty,th] of treeSpots) tree(ground,tx,ty,tz,th);

  // Helper: polygon slab WITH circular holes cut out so the 4 circular atrium shafts plunge unobstructed to y=5.5 m!
  function slabHoles(grp,m,poly,holes,y,h){
    const outerV=poly.map(([x,z])=>new T.Vector2(x,z));
    const holeVs=holes.map(hp=>hp.map(([x,z])=>new T.Vector2(x,z)));
    const allPts=[...poly,...holes.flat()];
    const low=allPts.map(([x,z])=>[x,y,z]), high=allPts.map(([x,z])=>[x,y+h,z]);
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(outerV,holeVs)){
      face(grp,m,high[c],high[b],high[a]);
      face(grp,m,low[a],low[b],low[c]);
    }
    poly.forEach((_,i)=>{const j=(i+1)%poly.length;face(grp,m,low[i],low[j],high[j],high[i]);});
    let off=poly.length;
    for(const hp of holes){
      hp.forEach((_,i)=>{const j=(i+1)%hp.length;face(grp,m,low[off+i],low[off+j],high[off+j],high[off+i]);});
      off+=hp.length;
    }
  }
  const cylHoles=CYLINDERS.map(c=>{
    const pts=[], n=far?14:24;
    for(let i=0;i<n;i++){
      const a=2*pi*i/n;
      pts.push([c.cx+6.02*Math.sin(a), c.cz+6.02*Math.cos(a)]);
    }
    return pts;
  });

  // =========================================================================
  // 4. TWO-LEVEL OPEN STILT CARPARK & CURVED PODIUM (LAI KIT LAU & TAK CHUEN LAU)
  // =========================================================================
  const LKL_POD_POLY=[
    [-96.4,8.5],[-118.7,-4.1],[-121.4,-12.5],[-128.4,-17.5],[-128.8,-25.5],
    [-123.5,-29.8],[-121.1,-35.7],[-122.5,-43.4],[-120.1,-45.4],[-124.6,-50.6],
    [-131.0,-53.0],[-136.2,-53.0],[-144.2,-49.7],[-153.0,-41.6],[-158.5,-44.4],
    [-162.8,-36.3],[-159.7,-25.8],[-160.2,-6.7],[-158.3,0.8],[-133.1,19.0],
    [-120.9,24.8],[-116.5,31.2],[-99.0,38.4],[-82.0,39.6],[-67.2,37.1],
    [-42.6,31.1],[-40.4,25.8],[-45.0,8.4],[-52.9,1.7],[-62.9,2.6],
    [-69.9,12.4],[-77.5,13.9],[-85.9,6.9]
  ];
  // Ground carpark slab sits at y=0..0.45 m (below lobby y=5.5 m); upper slabs have 4 circular atrium shafts cut cleanly!
  slab(body,concreteGrey,LKL_POD_POLY,0.0,0.45);
  slabHoles(body,concreteGrey,LKL_POD_POLY,cylHoles,5.40,0.55);
  slabHoles(body,roofPatch,LKL_POD_POLY,cylHoles,10.65,0.95);
  // Recessed dark carpark shadow walls cleanly inset behind the curved stilt columns (zero protrusion, clear of all 4 atrium shafts!)
  const carparkBays=[
    [-143,-1,12,7,0.55],[-110,17,15,7,0.38],[-74,25,15,6,-0.16]
  ];
  for(const [bx,bz,bw,bd,ba] of carparkBays){
    box(body,darkConcrete,bx,5.55,bz,bw,10.10,bd,ba);
  }

  const podFrontArc=[
    [-158.0,0.6],[-148.0,8.5],[-136.0,17.2],[-124.0,23.5],[-115.0,30.8],
    [-99.0,38.0],[-82.0,39.3],[-66.0,36.8],[-43.5,30.8]
  ];
  for(let i=0;i<podFrontArc.length-1;i++){
    const [x0,z0]=podFrontArc[i], [x1,z1]=podFrontArc[i+1];
    const len=Math.hypot(x1-x0,z1-z0), ang=Math.atan2(z0-z1,x1-x0);
    const mx=(x0+x1)/2, mz=(z0+z1)/2;
    // Upper curved blush-pink fascia & slate-blue parapet band at podium deck y=11.6 m (08_bus_terminus.jpg!)
    box(body,pinkWall,mx,11.15,mz,len+0.6,0.95,0.48,ang);
    box(body,slateBlue,mx,12.05,mz,len+0.6,0.92,0.36,ang);
    box(body,pinkSoft,mx,12.56,mz,len+0.6,0.16,0.44,ang);
    // Mid-level exposed concrete carpark beams & steel guard rails
    box(body,concreteGrey,mx,5.68,mz,len+0.5,0.62,0.52,ang);
    box(body,concreteGrey,mx,2.95,mz,len+0.5,0.38,0.42,ang);
    const nCol=Math.max(2,Math.round(len/7.2));
    for(let k=0;k<=nCol;k++){
      const t=k/nCol, cx=x0+(x1-x0)*t, cz=z0+(z1-z0)*t;
      box(body,concreteGrey,cx,5.50,cz,0.72,10.90,0.72,ang);
    }
  }
  box(body,planterSoil,-109.5,Y.cylPodTop+0.25,18.5,14.0,0.50,8.5,0.32);
  box(body,planterLeaf,-109.5,Y.cylPodTop+0.65,18.5,13.2,0.55,7.8,0.32);
  box(body,planterSoil,-114.0,Y.cylPodTop+0.25,6.5,9.5,0.50,6.5,0.22);
  box(body,planterLeaf,-114.0,Y.cylPodTop+0.65,6.5,8.8,0.55,5.8,0.22);

  // Mid Podium & Lift/Bridge Annex connecting Tak Chuen Lau to Tsuen Wing Lau (LandsD 50.9->55.9 & 55.9->68.1 mPD)
  const MID_POD_POLY=[[-12.0,17.3],[-12.0,-6.7],[-28.1,-6.5],[-33.0,-0.7],[-29.0,16.3],[-15.3,17.3],[-15.3,19.6],[-12.0,19.8]];
  slab(body,concreteGrey,MID_POD_POLY,Y.roadTW,Y.twPodTop+0.4-Y.roadTW);
  // Mid Podium landscaped planters, parapet wall & carpark entrance louvers (enriches map-close.png!)
  box(body,pinkWall,-22.2,Y.twPodTop+0.85,17.0,16.0,0.95,0.38);
  box(body,slateBlue,-22.2,Y.twPodTop+0.05,17.05,16.0,0.75,0.42);
  box(body,darkConcrete,-23.0,5.2,17.2,11.5,5.2,0.40);
  box(body,planterSoil,-24.0,Y.twPodTop+0.65,12.0,7.5,0.45,4.2);
  box(body,planterLeaf,-24.0,Y.twPodTop+1.00,12.0,6.9,0.48,3.6);
  // Lift/service annex tower (x=-17.1..-12.0, z=2.4..15.8, y=10.9..23.1 m) with horizontal ventilation louvers
  box(body,pinkSoft,-14.55,17.0,9.10,5.05,12.2,13.3);
  box(body,sageGreen,-14.55,23.25,9.10,5.20,0.45,13.5);
  for(let ly=13.0;ly<=21.5;ly+=2.8){
    box(body,slateDeep,-17.12,ly,9.10,0.12,1.15,8.6);
    box(body,slateDeep,-14.55,ly,15.80,3.2,1.15,0.12);
  }

  // =========================================================================
  // 5. FOUR ICONIC CYLINDRICAL TOWERS (LAI KIT LAU & TAK CHUEN LAU)
  // =========================================================================
  const pieBalconySlots=[];
  const R_IN=4.46, R_CORR=6.04, R_WIN=12.42, R_OUT=13.45, R_FIN=13.78;
  const cylSegs=far?24:40;

  for(const cyl of CYLINDERS){
    const {cx,cz,bridgeAng}=cyl;

    // (a) Main hollow annular residential drum (leaves 100% OPEN R=4.46 m circular lightwell!)
    hollowCylinder(body,far?pinkWall:warmCream,cx,cz,R_CORR,R_WIN,Y.lobby,Y.cylRoof,cylSegs);

    // (b) Circular lobby ground floor slab at bottom of circular atrium (y = 5.48..5.54 m),
    // capped solidly underneath by concreteGrey (y = 5.38..5.48 m) so ZERO glow leaks into the carpark below!
    tube(body,lobbyFloorGlow,cx,5.51,cz,R_CORR+0.10,0.06,R_CORR+0.10,far?16:36);
    tube(body,concreteGrey,cx,5.42,cz,R_CORR+0.25,0.16,R_CORR+0.25,far?16:32);
    // Grounded recessed dark-concrete carpark structural core & 8 concrete transfer piers under each cylinder (y = 0.40..5.48 m!)
    // Matches the deeply shadowed 2-level stilt carpark under Lai Kit Lau & Tak Chuen Lau in 08_bus_terminus.jpg!
    tube(body,darkConcrete,cx,2.94,cz,R_WIN-0.8,5.08,R_WIN-0.8,far?14:24);
    for(let p=0;p<8;p++){
      const pa=bridgeAng+(p+0.5)*(2*pi/8);
      box(body,concreteGrey,cx+12.35*Math.sin(pa),2.94,cz+12.35*Math.cos(pa),0.82,5.08,0.82,pa);
    }

    // (c) Exterior deep-shadow cylindrical glazing behind recessed pie-slice balconies
    cylinderSkin(body,cylGlass,cx,cz,R_WIN+0.08,Y.cylPodTop,Y.cylRoof-0.4,cylSegs,false);

    // (d) 10 full-height projecting blush-pink radial concrete shear-wall fins
    for(let s=0;s<10;s++){
      const finAng=bridgeAng+(s+0.5)*(2*pi/10);
      const rMid=(R_WIN+R_FIN)*0.5;
      box(body,pinkWall,cx+rMid*Math.sin(finAng),(Y.cylPodTop+Y.cylRoof)*0.5,cz+rMid*Math.cos(finAng),
          0.40,Y.cylRoof-Y.cylPodTop,R_FIN-R_WIN+0.25,finAng);
    }

    // (e) Circular floor-slab bands & pie-slice balcony slots
    if(far){
      for(let f=0;f<Y.nCylVis;f+=2){
        const fy=Y.cylPodTop+f*Y.flCyl;
        const bandMat=(f%6===0)?slateBlue:(f%6===2)?sageGreen:pinkWall;
        hollowCylinder(body,bandMat,cx,cz,R_WIN+0.02,R_OUT,fy+0.1,fy+1.25,20);
      }
      hollowCylinder(roof,sageGreen,cx,cz,R_OUT-0.35,R_FIN,Y.cylRoof-0.2,Y.cylRoof+2.25,24);
      hollowCylinder(roof,warmCream,cx,cz,R_IN,R_IN+0.42,Y.cylRoof,Y.cylRoof+1.1,16);
    } else {
      for(let f=0;f<=Y.nCylVis;f++){
        const fy=Y.cylPodTop+f*Y.flCyl;
        hollowCylinder(body,pinkWall,cx,cz,R_WIN,R_OUT+0.12,fy-0.16,fy+0.06,36);
      }
      for(let f=0;f<Y.nCylVis;f++){
        const fy=Y.cylPodTop+f*Y.flCyl;
        for(let s=1;s<10;s++){
          const secAng=bridgeAng+s*(2*pi/10);
          const grp=Math.floor((f+s*2)/3)%3;
          const colIdx=(s%3===0)?(grp===0?1:0):(s%3===1)?(grp===1?0:2):(grp===2?1:2);
          pieBalconySlots.push({cx,cz,y:fy,ang:secAng,colIdx});
        }
      }
    }

    // (f) Annular rooftop terrace paving & curved rooftop garden planters (ortho_z19.png!)
    hollowCylinder(roof,roofDeck,cx,cz,R_IN+0.45,R_OUT-0.25,Y.cylRoof-0.05,Y.cylRoof+0.12,far?20:36);
    for(let p=0;p<3;p++){
      const pa=bridgeAng+pi*0.55+p*pi*0.45;
      const pr=9.0;
      box(roof,planterSoil,cx+pr*Math.sin(pa),Y.cylRoof+0.32,cz+pr*Math.cos(pa),4.2,0.48,2.4,pa);
      box(roof,planterLeaf,cx+pr*Math.sin(pa),Y.cylRoof+0.68,cz+pr*Math.cos(pa),3.8,0.42,2.0,pa);
    }
  }

  // =========================================================================
  // 6. TWO FULL-HEIGHT LOUVERED CONNECTING BRIDGE TOWERS (08_bus_terminus.jpg!)
  // =========================================================================
  const BRIDGES=[
    {id:"LKL", name:"勵潔樓", cA:CYLINDERS[0], cB:CYLINDERS[1]},
    {id:"TCL", name:"德全樓", cA:CYLINDERS[2], cB:CYLINDERS[3]}
  ];
  for(const br of BRIDGES){
    const mx=(br.cA.cx+br.cB.cx)*0.5, mz=(br.cA.cz+br.cB.cz)*0.5;
    const dist=Math.hypot(br.cB.cx-br.cA.cx, br.cB.cz-br.cA.cz);
    const axisAng=Math.atan2(br.cB.cx-br.cA.cx, br.cB.cz-br.cA.cz);
    const brSpan=dist-2*R_WIN+1.6;
    const brWidth=7.6;
    const brH=Y.cylRoof+1.9-Y.lobby;
    box(body,sageGreen,mx,Y.lobby+brH*0.5,mz,brWidth,brH,brSpan,axisAng);
    // Ground bridge structural shaft solidly through the 2-level carpark down to y = 0.40 m (no hanging underside!)
    box(body,darkConcrete,mx,2.95,mz,brWidth-0.2,5.12,brSpan-0.2,axisAng);
    box(roof,sageLight,mx,Y.cylRoof+2.3,mz,brWidth-0.4,2.8,brSpan*0.62,axisAng);
    const stepF=far?2:1;
    for(let f=0;f<Y.nCylVis;f+=stepF){
      const fy=Y.cylPodTop+f*Y.flCyl+1.35;
      box(body,darkMetal,mx,fy,mz,brWidth+0.14,0.95,brSpan-1.4,axisAng);
      box(body,sageLight,mx,fy+0.78,mz,brWidth+0.20,0.22,brSpan-1.2,axisAng);
    }
    for(const vOff of [-2.0,-0.7,0.7,2.0]){
      const nx=Math.cos(axisAng), nz=-Math.sin(axisAng);
      box(roof,darkMetal,mx+nx*vOff,Y.cylRoof+0.95,mz+nz*vOff,0.72,0.72,brSpan*0.66,axisAng);
    }
  }

  // =========================================================================
  // 7. TSUEN WING LAU (邨榮樓, 4 STAGGERED WINGS) & LAI TAK PLAZA (勵德坊)
  // =========================================================================
  // Main structural podium beneath Tsuen Wing Lau wings (excluding south open ramp bulge, modeled cleanly below!)
  const TW_POD_POLY=[
    [-12.0,17.3],[159.1,17.4],[159.0,0.9],[118.5,0.9],[118.3,-6.5],
    [77.1,-6.4],[77.1,-1.6],[60.7,-1.6],[60.6,0.3],[28.2,0.3],[28.1,-6.5],[-12.0,-6.7]
  ];
  slab(body,warmCream,TW_POD_POLY,Y.roadTW,Y.twPodTop-Y.roadTW);
  // South curving retail/carpark deck at x=128..154, z=17.4..28.4 (LandsD base=50.2->top=55.4 mPD = y 5.2..10.4 m!)
  const TW_SOUTH_DECK=[[128.5,17.4],[131.6,20.4],[128.5,24.3],[135.2,27.7],[142.0,28.5],[153.0,24.3],[150.0,20.1],[152.7,17.4]];
  slab(body,concreteGrey,TW_SOUTH_DECK,Y.roadTW,4.4);
  slab(body,roofPatch,TW_SOUTH_DECK,Y.promenade,0.36);
  // Glazed/louvered service wall along south curving retail deck
  box(body,slateBlue,140.5,3.2,26.8,14.0,3.6,0.4,0.18);
  box(body,darkConcrete,140.5,3.1,26.9,10.5,2.4,0.2,0.18);

  // Elevated Lai Tak Plaza continuous front retail promenade deck (x=-12..159, z=17.2..24.0, y=1.0..5.4 m)
  box(body,plazaTile,73.5,3.20,20.5,171.0,4.40,6.6);
  box(body,slateBlue,116.0,3.10,23.90,62.0,4.20,0.22);
  box(body,sidewalkMat,73.5,5.32,20.8,171.2,0.28,7.2);

  // Continuous colonnade piers (33 beige-tiled square piers spaced every 5.2 m along z = 23.6 m!)
  const plazaPierXs=[];
  for(let px=-9.0;px<=157.5;px+=5.2){
    plazaPierXs.push(px);
    box(base,plazaTile,px,5.38,23.60,0.68,8.76,0.68);
    box(base,waveMint,px,9.76,23.60,0.74,0.34,0.74);
  }
  if(far){
    box(base,pergolaWood,73.5,9.85,20.6,170.0,0.32,6.4);
    box(base,warmCream,73.5,10.12,20.6,170.2,0.18,6.8);
    box(base,waveMint,73.5,6.05,23.95,168.0,1.08,0.12);
  }
  // Illuminated recessed shopfront strip along Lai Tak Plaza promenade (z = 17.4..17.6 m, y = 5.4..8.9 m)
  // Top sits cleanly below the 9.76 m undulating timber pergola slats (ZERO clipping!)
  box(base,shopGlow,73.5,7.05,17.42,166.0,3.20,0.14);
  box(base,shopGlass,73.5,7.05,17.55,166.0,3.20,0.06);
  box(base,warmCream,73.5,8.78,17.56,166.5,0.62,0.32); // clean overhead sign bulkhead below pergola
  // Signature Wellcome (惠康 wellcome) bright crimson shopfront fascia (y = 8.48 m — cleanly below pergola!)
  box(base,wellcomeRed,109.0,8.48,17.74,28.5,0.78,0.28);

  // Two open sloped pedestrian stairways tucked tightly along plaza front edge (z = 23.95..25.05 — ZERO road intrusion!)
  // Matches File:HK_Tai_Hang_Lai_Tak_Tsuen_Road_Crosswalk.JPG & Lai_Tak_Tsuen_(Hong_Kong).jpg
  for(const sx of [38.0, 92.0]){
    for(let st=0;st<14;st++){
      const sy=Y.roadTW+0.15+st*(4.30/14);
      const tx=sx+st*0.56;
      box(base,sidewalkMat,tx,sy,24.48,0.62,0.32,1.18);
      // Stepped sloped cream concrete stringer cheek tucked neatly under each tread
      box(base,warmCream,tx,Y.roadTW+(sy-Y.roadTW)*0.5,25.02,0.62,sy-Y.roadTW+0.35,0.20);
    }
  }

  // (b) Four Staggered Residential Wings of Tsuen Wing Lau (Blocks 5–8)
  const twColorCycle=[pinkWall,slateBlue,pinkWall,slateBlue,sageGreen,slateBlue,pinkWall,slateBlue];
  for(let wi=0;wi<TW_WINGS.length;wi++){
    const w=TW_WINGS[wi];
    const cx=(w.x0+w.x1)*0.5, cz=(w.z0+w.z1)*0.5;
    const len=w.x1-w.x0, dep=w.z1-w.z0, h=w.roof-Y.twPodTop;
    const ym=(Y.twPodTop+w.roof)*0.5;

    box(body,innerDark,cx,ym,cz,len-0.6,h,dep-1.8);
    box(body,pinkSoft,w.x0+1.1,ym,cz,2.2,h,dep-0.2);
    box(body,pinkSoft,w.x1-1.1,ym,cz,2.2,h,dep-0.2);
    const stairStep=far?2:1;
    for(let f=0;f<w.floors;f+=stairStep){
      const fy=Y.twPodTop+f*Y.flTW+1.35;
      box(body,innerDark,w.x0+1.4,fy,w.z1-0.25,1.6,1.15,0.65);
      box(body,innerDark,w.x1-1.4,fy,w.z1-0.25,1.6,1.15,0.65);
      // South (+X) end-wall stairwell openings on Wing 4 (06_tai_hang_2021_01.jpg & 29_2026.jpg!)
      if(wi===3){
        box(body,innerDark,w.x1+0.02,fy,cz+3.2,0.16,1.10,3.6);
        box(body,innerDark,w.x1+0.02,fy,cz-3.2,0.16,1.10,3.6);
      }
    }

    const coreStart=w.hasCore?61.2:999;
    const coreEnd=w.hasCore?73.8:-999;
    const bayW=4.25;
    const nBays=Math.floor((len-4.4)/bayW);
    const startX=w.x0+2.2;
    for(let b=0;b<nBays;b++){
      const bx=startX+(b+0.5)*bayW;
      if(bx>coreStart-0.5 && bx<coreEnd+0.5) continue;
      const colMat=twColorCycle[(b+wi*3)%twColorCycle.length];
      for(const side of [1,-1]){
        const fz=side>0?w.z1:w.z0;
        box(body,colMat,bx-bayW*0.46,ym,fz-side*0.42,0.34,h,0.95);
        box(body,colMat,bx+bayW*0.46,ym,fz-side*0.42,0.34,h,0.95);
        box(body,winGlass,bx,ym,fz-side*0.86,bayW-0.55,h-0.4,0.08);
        const flStep=far?2:1;
        for(let f=0;f<w.floors;f+=flStep){
          const fy=Y.twPodTop+f*Y.flTW;
          box(body,colMat,bx,fy+0.52,fz-side*0.18,bayW-0.24,1.02,0.32);
          if(!far) box(body,pinkSoft,bx,fy+0.02,fz-side*0.10,bayW-0.10,0.16,0.44);
        }
      }
    }

    if(w.hasCore){
      const coreCx=(coreStart+coreEnd)*0.5, coreW=coreEnd-coreStart;
      box(body,slateBlue,coreCx,ym+0.6,w.z1-0.25,coreW-2.6,h+1.2,1.2);
      box(body,sageGreen,coreStart+0.9,ym+0.6,w.z1-0.15,1.8,h+1.2,1.3);
      box(body,sageGreen,coreEnd-0.9,ym+0.6,w.z1-0.15,1.8,h+1.2,1.3);
      box(body,slateBlue,coreCx,ym+0.6,w.z0+0.25,coreW-2.0,h+1.2,1.2);
      const lStep=far?2:1;
      for(let f=0;f<w.floors;f+=lStep){
        const fy=Y.twPodTop+f*Y.flTW+1.2;
        box(body,slateDeep,coreCx,fy,w.z1+0.36,coreW-3.4,0.85,0.12);
      }
      box(roof,sageGreen,coreCx,w.roof+1.65,cz,coreW,3.3,dep-2.4);
    }

    box(roof,roofDeck,cx,w.roof+0.08,cz,len-0.4,0.18,dep-0.4);
    box(roof,sageGreen,cx,w.roof+0.78,w.z1-0.20,len+0.1,1.36,0.42);
    box(roof,sageGreen,cx,w.roof+0.78,w.z0+0.20,len+0.1,1.36,0.42);
    box(roof,sageGreen,w.x0+0.20,w.roof+0.78,cz,0.42,1.36,dep);
    box(roof,sageGreen,w.x1-0.20,w.roof+0.78,cz,0.42,1.36,dep);
    box(roof,warmCream,cx-len*0.24,w.roof+1.55,cz-1.2,7.5,3.0,5.2);
    box(roof,roofPatch,cx-len*0.24,w.roof+3.12,cz-1.2,7.8,0.16,5.5);
    if(wi===0){
      box(roof,planterSoil,cx+5.0,w.roof+0.40,cz,18.0,0.50,8.5);
      box(roof,planterLeaf,cx+5.0,w.roof+0.80,cz,17.0,0.48,7.6);
    }
    if(wi===1){
      tube(roof,viaductWhite,71.5,w.roof+1.85,cz+1.0,2.2,3.4,1.9,far?10:20);
      tube(roof,viaductWhite,71.5,w.roof+3.95,cz+1.0,1.9,0.9,0.5,far?10:20);
    }
  }

  if(far){
    box(body,wellcomeRed,-12.15,61.5,1.8,0.16,3.8,3.8);
    box(body,wellcomeRed,-12.15,52.0,1.8,0.16,11.5,2.4);
  }

  // =========================================================================
  // 8. CLOSE-UP DETAILS & ALL 6 BLENDER 5.2.6 ASSETS (mapExterior & viewer ONLY!)
  // =========================================================================
  let nightRefs=null;
  if(!far&&window.laiTakTsuenDetails){
    nightRefs=window.laiTakTsuenDetails(kit,{
      Y,CYLINDERS,BRIDGES,TW_WINGS,R_IN,R_CORR,R_WIN,R_OUT,R_FIN,
      pieBalconySlots,plazaPierXs,
      pinkWall,pinkSoft,slateBlue,slateDeep,sageGreen,sageLight,warmCream,
      concreteGrey,darkConcrete,viaductWhite,atriumCream,atriumMosaic,firePipeRed,
      plazaTile,pergolaWood,waveMint,wellcomeRed,hkhsRed,aluFrame,darkMetal,
      steelPipe,winGlass,shopGlass,innerDark,atriumGlow,lobbyFloorGlow,shopGlow,
      nightWarm,nightCool
    });
  }

  // Dynamic view hook: boosts atrium sky-bounce lighting in atrium/vortex views & illuminates windows at night!
  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    const isAtrium=(viewId==="atrium"||viewId==="vortex");
    hk.strength.value=isNight?0.14:isAtrium?0.45:1.0;
    nightWarm.emissiveIntensity=isNight?1.35:0.0;
    nightCool.emissiveIntensity=isNight?1.15:0.0;
    atriumCream.emissiveIntensity=isAtrium?0.56:isNight?0.32:0.24;
    atriumMosaic.emissiveIntensity=isAtrium?0.42:isNight?0.22:0.16;
    atriumGlow.emissiveIntensity=isNight?1.45:isAtrium?1.15:0.75;
    lobbyFloorGlow.emissiveIntensity=isNight?0.95:isAtrium?0.85:0.55;
    shopGlow.emissiveIntensity=isNight?1.40:0.62;
    if(nightRefs&&nightRefs.setNight) nightRefs.setNight(isNight,isAtrium);
  };

  // =========================================================================
  // 9. CAMERA VIEWS (matching landmark.json views list)
  // =========================================================================
  const AT=CYLINDERS[2];
  return done({
    orbit:     {target:[-14,39,2],        theta:-0.56, phi:1.06, span:186, frameWidth:334},
    cylinders: {target:[-108,42,-4],      theta:-0.42, phi:1.46, distance:112.0, fieldOfView:52,
                note:"勵潔樓與德全樓雙圓筒住宅及兩層架空停車場平台 · 勵德邨道高架橋視角"},
    atrium:    {target:[AT.cx,76.5,AT.cz],theta:AT.bridgeAng+pi, phi:3.136, distance:70.4, fieldOfView:84,
                note:"德全樓圓形中空天井由底層大堂仰望 · 二十五層環迴走廊、藍馬賽克扶手邊與紅色消防立管"},
    vortex:    {target:[AT.cx,5.5,AT.cz], theta:AT.bridgeAng+pi, phi:0.044, distance:68.5, fieldOfView:88,
                note:"德全樓頂層環迴走廊垂直俯瞰圓形天井 · 經典「時光隧道」同心圓幾何構圖"},
    tsuenwing: {target:[68,42,10],        theta:0.12,  phi:1.48, distance:168.0, fieldOfView:50,
                note:"邨榮樓四翼錯落粉紅藍綠立面、中央百葉升降機塔及勵德坊商業長廊"},
    plaza:     {target:[76,8.2,20.0],     theta:1.14,  phi:1.53, distance:48.0,  fieldOfView:52,
                note:"勵德坊高架商場長廊 · 波浪木條頂蓋、薄荷綠弧形波浪欄杆、邨榮樓入口與惠康"},
    roofs:     {target:[-12,75,-6],       theta:0.0,   phi:0.22, span:220, frameWidth:335},
    night:     {target:[-38,38,8],        theta:-0.48, phi:1.36, distance:178.0, fieldOfView:52,
                lightScale:[0.22,0.28,0.20], exposure:1.30,
                note:"大坑半山勵德邨夜色 · 雙圓筒暖光天井、邨榮樓萬家燈火與勵德坊長廊"}
  });
};
