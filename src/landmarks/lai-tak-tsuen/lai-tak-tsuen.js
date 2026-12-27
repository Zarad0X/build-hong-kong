// 勵德邨 · Lai Tak Tsuen (2–38 Lai Tak Tsuen Road, Tai Hang, Hong Kong, 1975–76)
// Architect: Wong Cho Tong Architects & Engineers (黃祖棠建築工程設計所) for Hong Kong Housing Society (香港房屋協會).
// Three residential complexes (8 blocks):
//   - Lai Kit Lau (勵潔樓, Blocks 1 & 2, 38 Lai Tak Tsuen Rd): 27-storey twin-cylinder tower (NW)
//   - Tak Chuen Lau (德全樓, Blocks 3 & 4, 36 Lai Tak Tsuen Rd): 27-storey twin-cylinder tower (Center-NW)
//   - Tsuen Wing Lau (邨榮樓, Blocks 5–8, 16 Lai Tak Tsuen Rd): 25–26 storey staggered 4-wing linear block
//     above Lai Tak Plaza (勵德坊) elevated retail colonnade, white steel skylight canopy & undulating pergola.
// Local metres with heading = 62.85°, datum y = 0.0 m ≡ 45.0 mPD (LandsD CSDI):
//   +Z faces 242.85° WSW (Lai Tak Tsuen Road, Tai Hang, Causeway Bay & Victoria Harbour)
//   -Z faces 62.85° ENE (Tai Hang green hillside slope)
//   +X runs 152.85° SSE along Tsuen Wing Lau; -X runs 332.85° NNW toward Tak Chuen Lau & Lai Kit Lau.
// Verified against LandsD CSDI Building WFS, OSM relations 2014281/2014282 & ways 149399012/181425624,
// and 2009–2026 dated Wikimedia Commons photography (including May 2026 & Jan 2022 full facades).
window.buildLaiTakTsuen=detail=>{
  const kit=window.makeLandmarkParts("lai-tak-tsuen",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box,tube,face,slab,tree,body,base,roof,ground,done}=kit;

  // =========================================================================
  // 1. CALIBRATED 2021–2026 MATERIALS (distant flat-light vs close world-space weathered shaders!)
  // =========================================================================
  let m,matCtrl=null;
  if(!far&&window.laiTakTsuenMaterials){
    matCtrl=window.laiTakTsuenMaterials(kit,detail);
    m=matCtrl.m;
  } else {
    // Lightweight distant "map" materials — muted dark-map-compatible ground/hillside & accurate soft 2021–26 tones
    m={
      pinkWall:    mat(0xe5cacc,.86,.02),
      pinkSoft:    mat(0xe8d0d2,.87,.02),
      slateBlue:   mat(0x788e9f,.85,.02),
      slateDeep:   mat(0x556b7d,.83,.03),
      cylOlive:    mat(0x47534a,.86,.02),
      sageSoft:    mat(0x7c8d7d,.86,.02),
      sageGreen:   mat(0x47534a,.86,.02),
      sageLight:   mat(0x889988,.86,.02),
      crownPale:   mat(0xb6bcb3,.88,.02),
      podiumCopingBlue:mat(0x8fa4b4,.78,.04),
      centralLouver:mat(0x8ba2b2,.65,.20),
      bridgeLouver:mat(0x3b483e,.82,.10),
      warmCream:   mat(0xdfd6c6,.87,.02),
      subArcadeBlue:mat(0xa4b8c6,.86,.02),
      concreteGrey:mat(0x8c8d88,.91,.02),
      carparkConcrete:mat(0x6c6e6a,.92,.02),
      retainingWall:mat(0x7d7e78,.92,.02),
      darkConcrete:mat(0x3a3e42,.92,.02),
      roofDeck:    mat(0x7e7a72,.93,.01),
      roofPatch:   mat(0x8c877c,.92,.01),
      viaductWhite:mat(0xc8c5bc,.86,.02),
      steelWhite:  mat(0xe4e6e2,.45,.20),
      roadAsphalt: mat(0x282d32,.96,.01),
      sidewalkMat: mat(0x5d6266,.94,.01),
      hillsideMat: mat(0x2d3c2a,.96,.01),
      planterSoil: mat(0x453b31,.96,.01),
      planterLeaf: mat(0x3f5e36,.94,.01),
      plazaTile:   mat(0xc9b89f,.80,.03),
      pergolaWood: mat(0xb68652,.76,.05),
      waveMint:    metal(0x4ba07c,.36),
      wellcomeRed: mat(0xc21622,.48,.06),
      steelPipe:   metal(0xa8b0b6,.26),
      darkMetal:   metal(0x34393e,.38),
      innerDark:   mat(0x161b20,.94,.02),
      shopGlow:    mat(0xf4e6c8,.42,0,{emissive:0xebc884,emissiveIntensity:0.55}),
      lobbyFloorGlow:mat(0xd8a86e,.62,.04,{emissive:0xe8a454,emissiveIntensity:0.45}),
      twWinMat:    glass("windows",0x1c2a34,.26,72,2.673),
      cylWinMat:   glass("cylwin",0x141e26,.16,72,2.754),
      shopGlass:   glass("shopfront",0x1c2b35,.34,8,2.2)
    };
    m.shopGlass.transparent=true;m.shopGlass.opacity=0.32;
  }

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
    nAtrium:25,      // 25 circular corridor rings from y=8.4 up to y=74.9 m
    flAtrium:2.772,  // (77.7 - 8.4) / 25 = 2.772 m per ring
    cylRoof:77.7,    // 122.7 mPD: Exact LandsD TopHeight of Lai Kit Lau & Tak Chuen Lau
    flTW:2.673,      // 26 floors = 69.5 m -> 10.5 + 69.5 = 80.0 m = 125.0 mPD!
    twLowRoof:77.33, // Wings 1 & 3 (25 storeys above podium — subtle 1-storey step-down matching 01/03.jpg!)
    twHighRoof:80.0  // Wings 2 & 4 (26 storeys above podium, exact LandsD 125.0 mPD!)
  };

  // Exact LandsD / OSM centers of the 4 cylindrical rings (heading = 62.85°):
  const CYLINDERS=[
    {id:"LKL_W", name:"勵潔樓西筒", cx:-132.02, cz:-4.05,  pairCx:-134.16, pairCz:-37.84},
    {id:"LKL_E", name:"勵潔樓東筒", cx:-134.16, cz:-37.84, pairCx:-132.02, pairCz:-4.05},
    {id:"TCL_NW",name:"德全樓西北筒",cx:-88.64,  cz:19.67,  pairCx:-56.22,  pairCz:14.06},
    {id:"TCL_SE",name:"德全樓東南筒",cx:-56.22,  cz:14.06,  pairCx:-88.64,  pairCz:19.67}
  ];
  for(const c of CYLINDERS)c.bridgeAng=Math.atan2(c.pairCx-c.cx,c.pairCz-c.cz);

  // Exact LandsD 4 staggered wings of Tsuen Wing Lau (邨榮樓 Blocks 5–8, subtle 25/26/25/26 step-down!):
  const TW_WINGS=[
    {id:"B5", x0:-12.02, x1:28.10,  z0:-6.58, z1:10.00, floors:25, roof:Y.twLowRoof,  hasCore:false},
    {id:"B6", x0:28.00,  x1:77.28,  z0:0.30,  z1:17.34, floors:26, roof:Y.twHighRoof, hasCore:true},
    {id:"B7", x0:77.20,  x1:114.02, z0:-6.40, z1:10.82, floors:25, roof:Y.twLowRoof,  hasCore:false},
    {id:"B8", x0:113.95, x1:159.06, z0:0.95,  z1:17.40, floors:26, roof:Y.twHighRoof, hasCore:false}
  ];

  // Curved Lai Tak Tsuen Road (勵德邨道) carriageway following exact OSM waypoints
  const roadPts=[
    [-161.4,7.3],[-156.3,11.0],[-147.4,16.5],[-125.9,32.7],[-115.9,38.9],
    [-101.1,44.7],[-85.4,46.2],[-62.7,41.9],[-32.3,34.0],[-5.1,30.0],
    [50.7,28.9],[88.1,29.1],[112.6,29.2],[122.3,33.6],[130.4,39.2],[145.9,51.0]
  ];

  // Helper: hollow annular cylinder (open central circular lightwell!)
  function hollowCylinder(grp,mat0,cx,cz,rIn,rOut,y0,y1,segs){
    const ptsOut=[],ptsIn=[];
    for(let i=0;i<=segs;i++){
      const a=2*pi*i/segs,s=Math.sin(a),c=Math.cos(a);
      ptsOut.push([cx+rOut*s,cz+rOut*c]);
      ptsIn.push([cx+rIn*s,cz+rIn*c]);
    }
    for(let i=0;i<segs;i++){
      const [ox0,oz0]=ptsOut[i],[ox1,oz1]=ptsOut[i+1];
      const [ix0,iz0]=ptsIn[i],[ix1,iz1]=ptsIn[i+1];
      face(grp,mat0,[ox0,y0,oz0],[ox1,y0,oz1],[ox1,y1,oz1],[ox0,y1,oz0]);
      face(grp,mat0,[ix1,y0,iz1],[ix0,y0,iz0],[ix0,y1,iz0],[ix1,y1,iz1]);
      face(grp,mat0,[ox0,y1,oz0],[ox1,y1,oz1],[ix1,y1,iz1],[ix0,y1,iz0]);
      face(grp,mat0,[ix0,y0,iz0],[ix1,y0,iz1],[ox1,y0,oz1],[ox0,y0,oz0]);
    }
  }

  // Helper: polygon slab WITH circular holes cut out so the 4 circular atrium shafts plunge unobstructed to y=5.5 m!
  function slabHoles(grp,mat0,poly,holes,y,h){
    const outerV=poly.map(([x,z])=>new T.Vector2(x,z));
    const holeVs=holes.map(hp=>hp.map(([x,z])=>new T.Vector2(x,z)));
    const allPts=[...poly,...holes.flat()];
    const low=allPts.map(([x,z])=>[x,y,z]),high=allPts.map(([x,z])=>[x,y+h,z]);
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(outerV,holeVs)){
      face(grp,mat0,high[c],high[b],high[a]);
      face(grp,mat0,low[a],low[b],low[c]);
    }
    poly.forEach((_,i)=>{const j=(i+1)%poly.length;face(grp,mat0,low[i],low[j],high[j],high[i]);});
    let off=poly.length;
    for(const hp of holes){
      hp.forEach((_,i)=>{const j=(i+1)%hp.length;face(grp,mat0,low[off+i],low[off+j],high[off+j],high[off+i]);});
      off+=hp.length;
    }
  }

  // Helper: UV-mapped rectangular facade glazing sheet (maps exact bay/floor grid to 8x8 lived-in atlas!)
  function uvPanel(grp,mat0,x,y,z,w,h,ry,uRep,vRep,uOff,vOff){
    const g=new T.PlaneGeometry(w,h);
    const uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++){
      uv.setXY(i,uv.getX(i)*uRep+uOff,uv.getY(i)*vRep+vOff);
    }
    const mesh=new T.Mesh(g,mat0);
    mesh.position.set(x,y,z);
    mesh.rotation.y=ry;
    mesh.castShadow=false;mesh.receiveShadow=true;
    grp.add(mesh);
  }

  const cylHoles=CYLINDERS.map(c=>{
    const pts=[],n=far?14:24;
    for(let i=0;i<n;i++){
      const a=2*pi*i/n;
      pts.push([c.cx+6.02*Math.sin(a),c.cz+6.02*Math.cos(a)]);
    }
    return pts;
  });

  // =========================================================================
  // 3. DISTANT "MAP" GROUND & HILLSIDE (tight dark-map-friendly base, sloping skirt, terrain=0!)
  // =========================================================================
  if(far){
    const hillInner=[[-162,-44],[-142,-52],[-126,-52],[-112,-34],[-90,-14],[-38,-10],[158,-10]];
    const hillOuter=[[-164,-54],[-144,-62],[-122,-60],[-104,-42],[-84,-20],[-36,-18],[160,-18]];
    for(let i=0;i<hillInner.length-1;i++){
      const [ix0,iz0]=hillInner[i],[ix1,iz1]=hillInner[i+1];
      const [ox0,oz0]=hillOuter[i],[ox1,oz1]=hillOuter[i+1];
      face(ground,m.hillsideMat,[ix0,5.0,iz0],[ix1,5.0,iz1],[ox1,0.0,oz1],[ox0,0.0,oz0]);
    }
    tube(ground,m.roofPatch,-128.0,9.4,-60.5,10.5,0.6,10.5,14);
    tube(ground,m.concreteGrey,-128.0,4.6,-60.5,10.8,9.2,11.2,14);

    const farRoadY=x=>Y.roadBase+0.25+Math.min(1,Math.max(0,(x+44)/38))*(Y.roadTW-(Y.roadBase+0.25));
    for(let i=0;i<roadPts.length-1;i++){
      const [x0,z0]=roadPts[i],[x1,z1]=roadPts[i+1];
      const len=Math.hypot(x1-x0,z1-z0),ang=Math.atan2(z0-z1,x1-x0);
      const mx=(x0+x1)*0.5,mz=(z0+z1)*0.5,ry=farRoadY(mx);
      const nx=-Math.sin(ang),nz=Math.cos(ang);
      box(ground,m.roadAsphalt,mx,ry-0.08,mz,len+1.0,0.22,9.0,ang);
      box(ground,m.sidewalkMat,mx+nx*5.3,ry+0.02,mz+nz*5.3,len+0.6,0.24,1.8,ang);
      box(ground,m.sidewalkMat,mx-nx*5.2,ry+0.02,mz-nz*5.2,len+0.6,0.24,1.8,ang);
      box(ground,m.viaductWhite,mx+nx*6.1,ry+0.55,mz+nz*6.1,len+0.4,0.95,0.24,ang);
      // Sloping dark wooded skirt below road edge so far model blends smoothly into Tai Hang slope!
      face(ground,m.hillsideMat,
        [x0+nx*6.2,ry,z0+nz*6.2],[x1+nx*6.2,farRoadY(x1),z1+nz*6.2],
        [x1+nx*18.0,0.0,z1+nz*18.0],[x0+nx*18.0,0.0,z0+nz*18.0]);
    }
    const farTrees=[
      [-150,-52,4.0,9.5],[-130,-56,4.0,9.5],[-106,-36,4.0,9.5],[-80,-16,4.0,9.0],
      [-52,-14,4.0,9.5],[-20,-15,4.0,9.5],[18,-15,4.0,9.5],[56,-15,4.0,9.5],
      [98,-15,4.0,9.5],[138,-15,4.0,9.5],[-112,19,Y.cylPodTop,5.2],[-104,26,Y.cylPodTop,4.8],
      [-24,12,Y.twPodTop+0.4,5.0],[-153,26,0.2,11.5],[-128,40,0.2,11.0],[-98,51,0.2,11.5],
      [-64,48,0.2,11.0],[-30,42,0.2,11.0],[8,39,0.2,11.0],[46,39,0.2,11.5],[84,39,0.2,11.5],[118,41,0.2,11.0]
    ];
    for(const [tx,tz,ty,th] of farTrees)tree(ground,tx,ty,tz,th);
  }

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
  slab(body,m.concreteGrey,LKL_POD_POLY,0.0,0.45);
  slabHoles(body,m.concreteGrey,LKL_POD_POLY,cylHoles,5.40,0.52);
  slabHoles(body,far?m.roofPatch:m.concreteGrey,LKL_POD_POLY,cylHoles,10.72,0.86);

  // Recessed lit concrete carpark interior core walls reaching cleanly into upper slab soffit (ZERO gap, ZERO dead-black blocks!)
  for(const [bx,bz,bw,bd,ba] of [[-141,-5,10,4.5,0.55],[-108,14,13,4.2,0.38],[-74,22,12,3.8,-0.16]]){
    box(body,m.carparkConcrete,bx,5.42,bz,bw,10.80,bd,ba);
  }
  // Open concrete carpark interior mid-row columns (removed off-grid lone upper-left stub [-147,2] for clean structural alignment in 04.jpg!)
  for(const [cx0,cz0] of [[-137,9],[-126,16],[-114,22],[-99,30],[-84,32],[-68,30],[-53,26]]){
    box(body,m.concreteGrey,cx0,5.50,cz0,0.54,10.80,0.54);
  }

  const podFrontArc=[
    [-158.0,0.6],[-148.0,8.5],[-136.0,17.2],[-124.0,23.5],[-115.0,30.8],
    [-99.0,38.0],[-82.0,39.3],[-66.0,36.8],[-43.5,30.8]
  ];
  for(let i=0;i<podFrontArc.length-1;i++){
    const [x0,z0]=podFrontArc[i],[x1,z1]=podFrontArc[i+1];
    const len=Math.hypot(x1-x0,z1-z0),ang=Math.atan2(z0-z1,x1-x0);
    const mx=(x0+x1)*0.5,mz=(z0+z1)*0.5;
    // Local -Z rotated by Ry(ang) is (-sin(ang), -cos(ang)), pointing strictly INWARD into the carpark soffit!
    const inX=-Math.sin(ang),inZ=-Math.cos(ang);
    // Slim authentic blush-pink slab edge + narrow pale blue-grey tile parapet coping (04.jpg!)
    box(body,m.pinkWall,mx,11.24,mz,len+0.5,0.52,0.44,ang);
    box(body,m.podiumCopingBlue,mx,11.76,mz,len+0.5,0.52,0.36,ang);
    box(body,m.warmCream,mx,12.06,mz,len+0.5,0.10,0.42,ang);
    // Mid-level exposed concrete carpark beams & slender evenly spaced structural stilt columns (04.jpg!)
    box(body,m.concreteGrey,mx,5.66,mz,len+0.4,0.54,0.48,ang);
    box(body,m.concreteGrey,mx,2.95,mz,len+0.4,0.30,0.38,ang);
    const nCol=Math.max(2,Math.round(len/5.4));
    for(let k=0;k<=nCol;k++){
      const t=k/nCol;
      const px=x0+(x1-x0)*t,pz=z0+(z1-z0)*t;
      box(body,m.concreteGrey,px,5.50,pz,0.52,10.90,0.52,ang);
      // Transverse structural soffit girder beams running strictly INWARD from each front stilt pier (04.jpg, ZERO outward poke!)
      if(k<nCol||i===podFrontArc.length-2){
        const bLen=6.4,off=bLen*0.5+0.20;
        box(body,m.concreteGrey,px+inX*off,10.52,pz+inZ*off,0.44,0.44,bLen,ang);
        box(body,m.concreteGrey,px+inX*off,5.20,pz+inZ*off,0.44,0.44,bLen,ang);
      }
    }
  }
  if(far){
    box(body,m.planterLeaf,-109.5,Y.cylPodTop+0.55,18.5,13.0,0.55,7.5,0.32);
    box(body,m.planterLeaf,-114.0,Y.cylPodTop+0.55,6.5,8.6,0.55,5.6,0.22);
  }

  // Mid Podium & Grounded Service/Plant Annex connecting Tak Chuen Lau to Tsuen Wing Lau (02.jpg!)
  // Grounded solidly to y = 0.55 m with flush ground-level louvers & service door (ZERO floating black-framed shutter!)
  const MID_POD_POLY=[[-12.0,17.3],[-12.0,-6.7],[-28.1,-6.5],[-33.0,-0.7],[-29.0,16.3],[-15.3,17.3],[-15.3,19.6],[-12.0,19.8]];
  slab(body,m.concreteGrey,MID_POD_POLY,0.55,Y.twPodTop+0.36-0.55);
  box(body,m.pinkWall,-22.2,Y.twPodTop+0.78,17.0,16.0,0.72,0.38);
  box(body,m.podiumCopingBlue,-22.2,Y.twPodTop+0.12,17.05,16.0,0.62,0.42);
  // Grounded estate plant-room ventilation louver banks & recessed ground access doorway (y = 0.62 m threshold!)
  box(body,m.darkMetal,-24.6,5.8,17.32,7.2,2.4,0.14);
  box(body,m.concreteGrey,-24.6,7.06,17.38,7.6,0.18,0.26); // concrete rain hood above plant louvers
  box(body,m.darkMetal,-17.8,2.22,17.34,2.4,3.16,0.12);   // grounded steel service double doorway resting at y = 0.64 m!
  if(!far){
    box(body,m.shutterMat,-17.8,2.22,17.40,2.2,3.04,0.06);
    box(body,m.concreteGrey,-17.8,3.88,17.44,2.6,0.16,0.28);
  }
  // Lift/service annex tower (x=-17.1..-12.0, z=2.4..15.8, y=10.9..23.1 m) with horizontal louvers
  box(body,m.pinkSoft,-14.55,17.0,9.10,5.05,12.2,13.3);
  box(body,m.sageSoft,-14.55,23.25,9.10,5.20,0.45,13.5);
  for(let ly=13.0;ly<=21.5;ly+=2.8){
    box(body,m.slateDeep,-17.12,ly,9.10,0.12,1.15,8.6);
    box(body,m.slateDeep,-14.55,ly,15.80,3.2,1.15,0.12);
  }

  // =========================================================================
  // 5. FOUR ICONIC CYLINDRICAL TOWERS (17-SECTOR HIGH-DENSITY BAYS & PER-COLUMN PAINTING!)
  // =========================================================================
  const pieBalconySlots=[];
  const N_SEC=17; // 16 exterior bays + 1 bridge bay -> ~6-7 narrow bays visible across front semicircle (04.jpg!)
  const R_IN=4.46,R_CORR=6.04,R_WIN=12.42,R_OUT=13.45,R_FIN=13.78;
  const cylSegs=far?24:44;
  const colRng=hk.rng(20210123);

  for(let ci=0;ci<CYLINDERS.length;ci++){
    const cyl=CYLINDERS[ci];
    const {cx,cz,bridgeAng}=cyl;

    // (a) Main hollow annular residential drum: weathered concrete in carpark, warm plaster above (100% open atrium!)
    hollowCylinder(body,m.concreteGrey,cx,cz,R_CORR,R_WIN,Y.lobby,Y.cylPodTop,cylSegs);
    hollowCylinder(body,far?m.pinkWall:m.warmCream,cx,cz,R_CORR,R_WIN,Y.cylPodTop,Y.cylRoof,cylSegs);

    // (b) Circular lobby floor slab at bottom of atrium (y = 5.48..5.54 m), capped solidly below
    // In close mode facades.js renders the textured terracotta lobbyFloorTex disc at y = 5.54 m (ZERO coplanar flicker!)
    if(far)tube(body,m.lobbyFloorGlow,cx,5.51,cz,R_CORR+0.10,0.06,R_CORR+0.10,16);
    tube(body,m.concreteGrey,cx,5.42,cz,R_CORR+0.25,0.16,R_CORR+0.25,far?16:32);
    // Grounded recessed weathered-concrete carpark structural core & 8 slender transfer piers (ZERO pitch-black core!)
    tube(body,m.carparkConcrete,cx,2.94,cz,R_WIN-1.2,5.08,R_WIN-1.2,far?14:24);
    for(let p=0;p<8;p++){
      const pa=bridgeAng+(p+0.5)*(2*pi/8);
      box(body,m.concreteGrey,cx+12.35*Math.sin(pa),2.94,cz+12.35*Math.cos(pa),0.62,5.08,0.62,pa);
    }

    // (c) Exterior lived-in cylindrical glazing skin behind recessed narrow curved balconies!
    const skinGeo=new T.CylinderGeometry(R_WIN+0.10,R_WIN+0.10,Y.cylRoof-Y.cylPodTop-0.3,cylSegs,1,true);
    const skinMesh=new T.Mesh(skinGeo,m.cylWinMat);
    skinMesh.position.set(cx,(Y.cylPodTop+Y.cylRoof-0.3)*0.5,cz);
    skinMesh.rotation.y=bridgeAng+ci*0.7;
    body.add(skinMesh);

    // (d) 17 WIDE full-height projecting blush-pink radial concrete structural piers (~half a balcony wide! 04.jpg!)
    for(let s=0;s<N_SEC;s++){
      const finAng=bridgeAng+(s+0.5)*(2*pi/N_SEC);
      const rMid=(R_WIN+R_FIN)*0.5;
      box(body,m.pinkWall,cx+rMid*Math.sin(finAng),(Y.cylPodTop+Y.cylRoof)*0.5,cz+rMid*Math.cos(finAng),
          1.64,Y.cylRoof-Y.cylPodTop,R_FIN-R_WIN+0.24,finAng);
    }

    // (e) Circular floor-slab bands & per-column independently repainted narrow balcony bays (04.jpg, 02.jpg!)
    if(far){
      for(let f=0;f<Y.nCylVis;f+=2){
        const fy=Y.cylPodTop+f*Y.flCyl;
        const bandMat=(f%6===0)?m.slateBlue:(f%6===2)?m.cylOlive:m.pinkWall;
        hollowCylinder(body,bandMat,cx,cz,R_WIN+0.02,R_OUT,fy+0.1,fy+1.20,24);
      }
      // Pale concrete comb-like crown band on distant map (matches 02/04.jpg!)
      hollowCylinder(roof,m.crownPale,cx,cz,R_OUT-0.30,R_FIN,Y.cylRoof-0.1,Y.cylRoof+1.85,24);
      hollowCylinder(roof,m.warmCream,cx,cz,R_IN,R_IN+0.42,Y.cylRoof,Y.cylRoof+1.0,16);
    } else {
      for(let f=0;f<=Y.nCylVis;f++){
        const fy=Y.cylPodTop+f*Y.flCyl;
        hollowCylinder(body,m.pinkWall,cx,cz,R_WIN,R_OUT+0.12,fy-0.14,fy+0.05,40);
      }
      // Assign muted dusty blue-grey (0), dark charcoal-olive (1), and occasional pink (2) INDEPENDENTLY per column!
      for(let s=1;s<N_SEC;s++){
        const secAng=bridgeAng+s*(2*pi/N_SEC);
        let curCol=Math.floor(colRng()*2);
        let runLeft=2+Math.floor(colRng()*3); // irregular 2–4 floor vertical color blocks per column!
        for(let f=0;f<Y.nCylVis;f++){
          if(runLeft<=0){
            const roll=colRng();
            curCol=(curCol===0)?(roll<0.82?1:2):(curCol===1)?(roll<0.84?0:2):(roll<0.5?0:1);
            runLeft=(curCol===2)?1:(2+Math.floor(colRng()*3));
          }
          runLeft--;
          pieBalconySlots.push({cx,cz,y:Y.cylPodTop+f*Y.flCyl,ang:secAng,colIdx:curCol});
        }
      }
    }

    // (f) Annular rooftop terrace paving & curved rooftop garden planters
    hollowCylinder(roof,m.roofDeck,cx,cz,R_IN+0.45,R_OUT-0.25,Y.cylRoof-0.05,Y.cylRoof+0.12,far?20:36);
    for(let p=0;p<3;p++){
      const pa=bridgeAng+pi*0.55+p*pi*0.45,pr=9.0;
      box(roof,m.planterSoil,cx+pr*Math.sin(pa),Y.cylRoof+0.32,cz+pr*Math.cos(pa),4.2,0.48,2.4,pa);
      box(roof,far?m.planterLeaf:m.sageSoft,cx+pr*Math.sin(pa),Y.cylRoof+0.64,cz+pr*Math.cos(pa),3.8,0.36,2.0,pa);
    }
  }

  // =========================================================================
  // 6. TWO FULL-HEIGHT VERTICAL-LOUVER CONNECTING BRIDGE TOWERS (04.jpg, 02.jpg, 21.jpg!)
  // =========================================================================
  const BRIDGES=[
    {id:"LKL",name:"勵潔樓",cA:CYLINDERS[0],cB:CYLINDERS[1]},
    {id:"TCL",name:"德全樓",cA:CYLINDERS[2],cB:CYLINDERS[3]}
  ];
  for(const br of BRIDGES){
    const mx=(br.cA.cx+br.cB.cx)*0.5,mz=(br.cA.cz+br.cB.cz)*0.5;
    const dist=Math.hypot(br.cB.cx-br.cA.cx,br.cB.cz-br.cA.cz);
    const axisAng=Math.atan2(br.cB.cx-br.cA.cx,br.cB.cz-br.cA.cz);
    const brSpan=dist-2*R_WIN+1.6,brWidth=6.8;
    const brH=Y.cylRoof+1.9-Y.lobby;
    // Fine vertical dark charcoal-olive louver slots separated by crisp floor-slab bands (04.jpg, 21.jpg!)
    box(body,m.bridgeLouver,mx,Y.lobby+brH*0.5,mz,brWidth,brH,brSpan,axisAng);
    box(body,m.carparkConcrete,mx,2.95,mz,brWidth-0.2,5.12,brSpan-0.2,axisAng);
    box(roof,m.cylOlive,mx,Y.cylRoof+2.3,mz,brWidth-0.2,2.8,brSpan*0.64,axisAng);
    // Crisp floor slab horizontal dividers + top row of small square windows on BOTH faces (04.jpg!)
    const nx=Math.cos(axisAng),nz=-Math.sin(axisAng);
    const ux=Math.sin(axisAng),uz=Math.cos(axisAng);
    if(!far){
      for(let f=0;f<Y.nCylVis;f++){
        const fy=Y.cylPodTop+f*Y.flCyl;
        box(body,m.crownPale,mx,fy,mz,brWidth+0.14,0.16,brSpan-0.8,axisAng);
      }
      // Top row of small dark square ventilation windows under bridge crown (04.jpg!)
      for(const side of [-1,1]){
        for(let k=-2;k<=2;k++){
          const off=k*1.35;
          box(body,m.innerDark,mx+nx*side*(brWidth*0.5+0.04)+ux*off,Y.cylRoof+0.68,mz+nz*side*(brWidth*0.5+0.04)+uz*off,
              0.10,0.68,0.68,axisAng);
        }
      }
    }
    for(const vOff of [-1.8,-0.6,0.6,1.8]){
      box(roof,m.darkMetal,mx+nx*vOff,Y.cylRoof+3.96,mz+nz*vOff,0.62,0.44,brSpan*0.56,axisAng);
    }
  }

  // =========================================================================
  // 7. TSUEN WING LAU (邨榮樓, 4 STAGGERED WINGS) & LAI TAK PLAZA (勵德坊)
  // =========================================================================
  // Main podium core beneath Tsuen Wing Lau: grounded to y = 0.0 m (zero floating gable!)
  // and front wall recessed to z = 13.4 m in close mode so ALL Lai Tak Plaza shops & lobbies have 4.2 m real depth!
  const podFrontZ=far?17.3:13.4;
  const TW_POD_POLY=[
    [-12.0,podFrontZ],[159.1,podFrontZ+0.05],[159.0,0.9],[118.5,0.9],[118.3,-6.5],
    [77.1,-6.4],[77.1,-1.6],[60.7,-1.6],[60.6,0.3],[28.2,0.3],[28.1,-6.5],[-12.0,-6.7]
  ];
  slab(body,m.warmCream,TW_POD_POLY,0.0,Y.twPodTop);
  // Upper podium transfer spandrel spanning cleanly above recessed shops (y = 8.48..10.5 m, z = 13.4..17.4 m)
  if(!far)box(body,m.warmCream,73.5,9.50,15.40,171.1,2.04,4.02);

  // South curving retail/carpark deck at x=128..154, z=17.4..28.4 (grounded solidly to y = 0.0 m!)
  const TW_SOUTH_DECK=[[128.5,17.4],[131.6,20.4],[128.5,24.3],[135.2,27.7],[142.0,28.5],[153.0,24.3],[150.0,20.1],[152.7,17.4]];
  slab(body,m.concreteGrey,TW_SOUTH_DECK,0.0,Y.promenade);
  slab(body,far?m.roofPatch:m.podiumPaving,TW_SOUTH_DECK,Y.promenade,0.36);
  box(body,m.subArcadeBlue,140.5,3.2,26.8,14.0,3.6,0.4,0.18);
  box(body,m.darkConcrete,140.5,3.1,27.06,10.5,2.4,0.2,0.18);

  // Elevated Lai Tak Plaza continuous front retail promenade structural slab
  // Split cleanly around the mid-promenade downward staircase opening (x ∈ [37.0, 46.6], z ∈ [21.3, 23.6] -> 13.jpg!)
  if(far){
    box(body,m.plazaTile,73.5,3.20,20.5,171.0,4.40,6.6);
    box(body,m.subArcadeBlue,116.0,3.10,23.90,62.0,4.20,0.22);
    box(body,m.sidewalkMat,73.5,5.32,20.8,171.2,0.28,7.2);
  } else {
    // Full-length inner promenade slab (top at y = 5.31 m, 5 cm clear below promenadePaving bottom y = 5.36 m -> ZERO flicker!)
    box(body,m.warmCream,73.5,5.14,19.30,171.2,0.34,4.0);
    // Outer promenade strip split around mid-promenade stair opening x = [37.0, 46.6]
    box(body,m.warmCream,12.5,5.14,22.80,49.2,0.34,3.0);    // x = -12.1 .. 37.1
    box(body,m.warmCream,102.8,5.14,22.80,112.6,0.34,3.0);  // x = 46.5 .. 159.1
  }

  // Continuous colonnade piers (33 vertical strip-tiled square piers spaced every 5.2 m along z = 23.6 m!)
  const plazaPierXs=[];
  for(let px=-9.0;px<=157.5;px+=5.2){
    plazaPierXs.push(px);
    box(base,m.plazaTile,px,5.36,23.60,0.64,8.72,0.64);
    // Mint-green steel pier capital bracket supporting overhead white steel I-beam outriggers (11/13/23.jpg!)
    box(base,m.waveMint,px,9.86,23.60,0.44,0.32,0.44);
  }
  if(far){
    box(base,m.steelWhite,73.5,10.22,20.6,170.0,0.22,6.6);
    box(base,m.pergolaWood,73.5,9.60,20.6,170.0,0.24,6.0);
    box(base,m.waveMint,73.5,6.05,23.95,168.0,1.08,0.12);
    box(base,m.shopGlow,73.5,7.05,17.42,166.0,3.20,0.14);
    box(base,m.shopGlass,73.5,7.05,17.55,166.0,3.20,0.06);
    box(base,m.warmCream,73.5,8.78,17.56,166.5,0.62,0.32);
    box(base,m.wellcomeRed,109.0,8.48,17.74,28.5,0.78,0.28);
  }

  // Open sloped pedestrian stairway along south plaza edge (x = 92, z = 23.95..25.05 — 11.jpg & 23.jpg!)
  // (North stairway at x = 37..46.6 is built as the real recessed mid-promenade downward staircase in close/site.js!)
  for(const sx of (far?[38.0,92.0]:[92.0])){
    for(let st=0;st<14;st++){
      const sy=Y.roadTW+0.15+st*(4.30/14);
      const tx=sx+st*0.56;
      box(base,m.sidewalkMat,tx,sy,24.48,0.62,0.32,1.18);
      box(base,m.warmCream,tx,Y.roadTW+(sy-Y.roadTW)*0.5,25.02,0.62,sy-Y.roadTW+0.35,0.20);
    }
  }

  // (b) Four Staggered Residential Wings of Tsuen Wing Lau (Blocks 5–8 — calibrated to 01/02/03/22.jpg!)
  const twColorCycle=[m.pinkWall,m.slateBlue,m.pinkWall,m.slateBlue,m.sageSoft,m.slateBlue,m.pinkWall,m.slateBlue];
  for(let wi=0;wi<TW_WINGS.length;wi++){
    const w=TW_WINGS[wi];
    const cx=(w.x0+w.x1)*0.5,cz=(w.z0+w.z1)*0.5;
    const len=w.x1-w.x0,dep=w.z1-w.z0,h=w.roof-Y.twPodTop;
    const ym=(Y.twPodTop+w.roof)*0.5;

    box(body,m.innerDark,cx,ym,cz,len-0.6,h,dep-1.8);
    // Signature blush-pink end stairwell towers across ALL 5 junctions (01/02/03/20/22.jpg!)
    box(body,m.pinkSoft,w.x0+1.1,ym,cz,2.2,h,dep-0.2);
    box(body,m.pinkSoft,w.x1-1.1,ym,cz,2.2,h,dep-0.2);

    // Prominent PROTRUDING pink stairwell tower immediately right of central louver shaft (x = 73.6..77.6, 02.jpg!)
    if(w.hasCore){
      box(body,m.pinkSoft,75.6,ym+0.4,w.z1-0.2,3.8,h+0.8,3.6);
      box(roof,m.sageSoft,75.6,w.roof+0.9,w.z1-0.2,3.9,0.5,3.7);
    }

    // Floor-by-floor horizontal stairwell ventilation slots + deep recessed open stair landings every 5 floors!
    // Applied cleanly across ALL 5 pink stair end-walls + protruding central stair tower + NW gable window column (22.jpg!)
    const stairStep=far?2:1;
    for(let f=0;f<w.floors;f+=stairStep){
      const fy=Y.twPodTop+f*Y.flTW+1.35;
      const isOpenLanding=(f%5===2);
      const slotH=isOpenLanding?1.85:0.92;
      // Front (+Z) stairwell ventilation slots on both ends of every wing
      box(body,m.innerDark,w.x0+1.1,fy,w.z1-0.06,1.45,slotH,0.36);
      box(body,m.innerDark,w.x1-1.1,fy,w.z1-0.06,1.45,slotH,0.36);
      // Exposed pink setback side-walls at staggered wing junctions (01/02/03.jpg!)
      if(wi===1||wi===3){
        // Left-facing (-X) protruding pink stairwell cheek wall (faces toward Block 5 / Block 7!)
        box(body,m.innerDark,w.x0-0.04,fy,w.z1-3.2,0.22,slotH,3.2);
        if(isOpenLanding)box(body,m.pinkWall,w.x0-0.14,fy-0.62,w.z1-3.2,0.18,0.48,3.4);
      }
      if(w.hasCore){
        // Prominent protruding pink stair tower beside central louver shaft (02.jpg!)
        box(body,m.innerDark,75.6,fy,w.z1+1.52,2.45,isOpenLanding?1.95:0.88,0.36);
        box(body,m.innerDark,77.52,fy,w.z1-0.2,0.24,slotH,2.2);
        if(isOpenLanding)box(body,m.pinkWall,75.6,fy-0.65,w.z1+1.66,2.6,0.46,0.22);
      }
      // NW gable (wi===0, x=-12.02): vertical column of small stairwell windows near front (+Z) edge (22.jpg!)
      if(wi===0){
        box(body,m.innerDark,w.x0-0.04,fy,w.z1-1.9,0.20,0.95,1.55);
      }
      // SE gable (wi===3, x=159.06): twin vertical stair slot columns
      if(wi===3){
        box(body,m.innerDark,w.x1+0.02,fy,cz+3.2,0.16,slotH,3.4);
        box(body,m.innerDark,w.x1+0.02,fy,cz-3.2,0.16,slotH,3.4);
      }
    }

    const coreStart=w.hasCore?61.2:999,coreEnd=w.hasCore?73.8:-999;
    const bayW=4.25;
    const nBays=Math.floor((len-4.4)/bayW);
    const startX=w.x0+2.2;

    if(!far){
      const segs=w.hasCore?[[w.x0+2.2,coreStart],[coreEnd,w.x1-3.8]]:[[w.x0+2.2,w.x1-2.2]];
      for(const [sx0,sx1] of segs){
        const sw=sx1-sx0,scx=(sx0+sx1)*0.5;
        const uRep=sw/(bayW*8),vRep=w.floors/8;
        uvPanel(body,m.twWinMat,scx,ym,w.z1-0.82,sw,h-0.3,0,uRep,vRep,(wi*0.37)%1,0);
        uvPanel(body,m.twWinMat,scx,ym,w.z0+0.82,sw,h-0.3,pi,uRep,vRep,(wi*0.61+0.25)%1,0.125);
      }
    }

    for(let b=0;b<nBays;b++){
      const bx=startX+(b+0.5)*bayW;
      if(bx>coreStart-0.5&&bx<coreEnd+3.6)continue;
      const colMat=twColorCycle[(b+wi*3)%twColorCycle.length];
      for(const side of [1,-1]){
        const fz=side>0?w.z1:w.z0;
        box(body,colMat,bx-bayW*0.46,ym,fz-side*0.42,0.36,h,0.96);
        box(body,colMat,bx+bayW*0.46,ym,fz-side*0.42,0.36,h,0.96);
        if(far)box(body,m.twWinMat,bx,ym,fz-side*0.86,bayW-0.55,h-0.4,0.08);
        const flStep=far?2:1;
        for(let f=0;f<w.floors;f+=flStep){
          const fy=Y.twPodTop+f*Y.flTW;
          const spMat=(colMat===m.sageSoft&&f>w.floors*0.58)?m.slateBlue:colMat;
          box(body,spMat,bx,fy+0.52,fz-side*0.18,bayW-0.24,1.02,0.32);
          if(!far&&side>0)box(body,m.pinkSoft,bx,fy+0.02,fz-side*0.10,bayW-0.10,0.16,0.44);
        }
      }
    }

    // Tall central powder-blue textured horizontal-louver service tower + soft sage-green cheeks & floor bands (01/02/03.jpg!)
    if(w.hasCore){
      const coreCx=(coreStart+coreEnd)*0.5,coreW=coreEnd-coreStart;
      box(body,m.centralLouver,coreCx,ym+0.6,w.z1-0.25,coreW-2.6,h+1.2,1.2);
      box(body,m.sageSoft,coreStart+0.9,ym+0.6,w.z1-0.15,1.8,h+1.2,1.3);
      box(body,m.sageSoft,coreEnd-0.9,ym+0.6,w.z1-0.15,1.8,h+1.2,1.3);
      box(body,m.centralLouver,coreCx,ym+0.6,w.z0+0.25,coreW-2.0,h+1.2,1.2);
      const lStep=far?2:1;
      for(let f=0;f<w.floors;f+=lStep){
        const fy=Y.twPodTop+f*Y.flTW;
        // Protruding pale concrete floor beam dividing each louvered storey (01/02/03.jpg!)
        box(body,m.warmCream,coreCx,fy+0.05,w.z1+0.38,coreW-2.8,0.22,0.22);
        if(!far)box(body,m.slateDeep,coreCx,fy+1.35,w.z1+0.34,coreW-3.4,0.88,0.08);
      }
      box(roof,m.sageSoft,coreCx,w.roof+1.45,cz,coreW,2.9,dep-2.4);
    }

    // Roof deck & LIGHT OPEN-PIERCED pale sage-green concrete parapet railings (01/03.jpg!)
    box(roof,m.roofDeck,cx,w.roof+0.08,cz,len-0.4,0.18,dep-0.4);
    // Low solid roof curb (0.42 m) + slender top parapet rail (y = w.roof + 1.24 m) with open sky between posts!
    box(roof,m.sageSoft,cx,w.roof+0.28,w.z1-0.20,len+0.1,0.42,0.36);
    box(roof,m.sageSoft,cx,w.roof+1.24,w.z1-0.20,len+0.1,0.20,0.34);
    box(roof,m.sageSoft,cx,w.roof+0.28,w.z0+0.20,len+0.1,0.42,0.36);
    box(roof,m.sageSoft,cx,w.roof+1.24,w.z0+0.20,len+0.1,0.20,0.34);
    box(roof,m.sageSoft,w.x0+0.20,w.roof+0.72,cz,0.36,1.26,dep);
    box(roof,m.sageSoft,w.x1-0.20,w.roof+0.72,cz,0.36,1.26,dep);
    if(!far){
      // Open pierced vertical parapet posts creating real sky-pierced balcony-railing roofline (01/03.jpg!)
      for(let rx=w.x0+1.6;rx<w.x1-1.2;rx+=2.2){
        box(roof,m.sageSoft,rx,w.roof+0.82,w.z1-0.20,0.28,0.68,0.28);
        box(roof,m.sageSoft,rx,w.roof+0.82,w.z0+0.20,0.28,0.68,0.28);
      }
    }
    box(roof,m.warmCream,cx-len*0.24,w.roof+1.55,cz-1.2,7.5,3.0,5.2);
    box(roof,m.roofPatch,cx-len*0.24,w.roof+3.12,cz-1.2,7.8,0.16,5.5);
    if(wi===0){
      box(roof,m.planterSoil,cx+5.0,w.roof+0.40,cz,18.0,0.50,8.5);
      box(roof,far?m.planterLeaf:m.sageSoft,cx+5.0,w.roof+0.76,cz,17.0,0.40,7.6);
    }
    if(wi===1){
      tube(roof,m.viaductWhite,71.5,w.roof+1.85,cz+1.0,2.2,3.4,1.9,far?10:20);
      tube(roof,m.viaductWhite,71.5,w.roof+3.95,cz+1.0,1.9,0.9,0.5,far?10:20);
    }
  }

  if(far){
    box(body,m.wellcomeRed,-12.15,61.5,1.8,0.16,2.8,2.8);
    box(body,m.wellcomeRed,-12.15,52.8,1.8,0.16,8.8,1.8);
  }

  // =========================================================================
  // 8. CLOSE-UP DETAILS, LIVED-IN FACADES, SITE/PROPS & ALL 6 BLENDER ASSETS
  // =========================================================================
  let closeRefs=null;
  if(!far&&window.laiTakTsuenDetails){
    closeRefs=window.laiTakTsuenDetails(kit,{
      Y,CYLINDERS,BRIDGES,TW_WINGS,N_SEC,R_IN,R_CORR,R_WIN,R_OUT,R_FIN,
      pieBalconySlots,plazaPierXs,roadPts,podFrontArc,LKL_POD_POLY,MID_POD_POLY,cylHoles,slabHoles,m,
      skyEnv:matCtrl?.skyEnv
    },detail);
  }

  // Dynamic view hook: toggles night interior/sign lighting & atrium sky-bounce
  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    const isAtrium=(viewId==="atrium"||viewId==="vortex");
    hk.strength.value=isNight?0.14:isAtrium?0.45:1.0;
    matCtrl?.setNight?.(isNight,isAtrium);
    closeRefs?.setNight?.(isNight,isAtrium);
  };

  // =========================================================================
  // 9. CAMERA VIEWS (matching landmark.json views list)
  // =========================================================================
  const AT=CYLINDERS[2];
  return done({
    orbit:     {target:[-14,39,2],        theta:-0.56, phi:1.06, span:186, frameWidth:334},
    cylinders: {target:[-108,42,-4],      theta:-0.42, phi:1.46, distance:112.0, fieldOfView:52,
                note:"勵潔樓與德全樓雙圓筒住宅、72 齒鏤空天台冠、冷氣機與晾衣生活痕跡及兩層架空停車場平台"},
    atrium:    {target:[AT.cx,76.5,AT.cz],theta:AT.bridgeAng+pi, phi:3.136, distance:70.4, fieldOfView:84,
                note:"德全樓圓形中空天井由底層大堂仰望 · 二十五層環迴走廊、放射光管、藍馬賽克扶手邊與紅色消防立管"},
    vortex:    {target:[AT.cx,5.5,AT.cz], theta:AT.bridgeAng+pi, phi:0.044, distance:68.5, fieldOfView:88,
                note:"德全樓頂層環迴走廊垂直俯瞰圓形天井 · 經典「時光隧道」同心圓幾何、消防立管固定塊與鐵閘門廊"},
    tsuenwing: {target:[68,42,10],        theta:0.12,  phi:1.48, distance:168.0, fieldOfView:50,
                note:"邨榮樓四翼錯落粉紅藍綠立面、突出粉紅樓梯塔、住戶冷氣晾衣與中央百葉服務塔"},
    plaza:     {target:[76,7.8,21.0],     theta:1.14,  phi:1.52, distance:46.0,  fieldOfView:52,
                note:"勵德坊高架商場長廊 · 白色鋼樑玻璃天幕、波浪木條吊頂、直紋條磚方柱、薄荷綠弧形波浪欄杆與退深商舖"},
    roofs:     {target:[-12,75,-6],       theta:0.0,   phi:0.22, span:220, frameWidth:335},
    night:     {target:[-38,38,8],        theta:-0.48, phi:1.36, distance:178.0, fieldOfView:52,
                lightScale:[0.22,0.28,0.20], exposure:1.30,
                note:"大坑半山勵德邨夜色 · 雙圓筒暖光天井、邨榮樓萬家燈火與勵德坊玻璃天幕長廊"}
  });
};
