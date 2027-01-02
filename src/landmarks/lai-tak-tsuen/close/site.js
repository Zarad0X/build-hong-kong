// Lai Tak Tsuen (勵德邨), close-tier podium amenities, Lai Tak Plaza promenade, mid-promenade
// downward staircase (13.jpg), ground sub-arcade, Lai Tak Tsuen Road streetscape, real 2-bay
// NW Bus Terminus (with grounded NWFB Route 81 UN 408 & verbatim title-case "Hing Wah Estate"),
// sloping weep-hole retaining walls, dense Tai Hang hillside tropical forest (HK_PROPS.tree +
// HK_PROPS.garden + HK_PROPS.roadside), and smooth dark-map perimeter fade (terrain 0/0).
window.laiTakTsuenSite=(kit,ctx,detail)=>{
  const {T,hk,pi,box,tube,face,slab,body,base,ground}=kit;
  const {Y,CYLINDERS,roadPts,podFrontArc,LKL_POD_POLY,MID_POD_POLY,cylHoles,slabHoles,m}=ctx;
  const P=window.HK_PROPS;
  const rng=hk.rng(19750318);

  // =========================================================================
  // 1. SMOOTH MOSSY TAI HANG REAR HILLSIDE & WEEP-HOLE RETAINING WALLS (153°/108°/63°/18°!)
  // =========================================================================
  const hillInner=[
    [-162,-44],[-142,-52],[-134,-54],[-124,-52],[-118,-42],[-112,-34],[-90,-14],[-38,-10],[158,-10]
  ];
  const hillOuter=[
    [-165,-58],[-146,-68],[-136,-71],[-121,-70],[-113,-58],[-104,-46],[-84,-24],[-36,-22],[161,-22]
  ];
  for(let i=0;i<hillInner.length-1;i++){
    const [ix0,iz0]=hillInner[i],[ix1,iz1]=hillInner[i+1];
    const [ox0,oz0]=hillOuter[i],[ox1,oz1]=hillOuter[i+1];
    // Continuous opaque mossy hillside slope down to y = 0.06 m at hillOuter (outer 8 m soft fade joins seamlessly via r.fade!)
    face(ground,m.hillSolid,[ix0,5.2,iz0],[ix1,5.2,iz1],[ox1,0.06,oz1],[ox0,0.06,oz0]);
  }
  // Weathered retaining walls with expansion joints, circular weep holes & drainage streaks (sunk to y=-0.14 -> ZERO flicker!)
  for(let i=0;i<hillInner.length-1;i++){
    const [x0,z0]=hillInner[i],[x1,z1]=hillInner[i+1];
    const len=Math.hypot(x1-x0,z1-z0),ang=Math.atan2(z0-z1,x1-x0);
    box(ground,m.retainingWall,(x0+x1)*0.5,2.53,(z0+z1)*0.5,len+0.4,5.34,0.45,ang);
  }
  // Rear mossy hillside ground filling the concave embankment behind Lai Kit Lau & Tak Chuen Lau (seals Holes 1 & 3 -> 0 holes!)
  // Placed at y = -0.05..0.34 m (>= 5 cm clear of LKL_POD_POLY 0.0/0.45, REAR_TERRACE -0.10, retainingWall -0.14 -> ZERO flicker!)
  slab(ground,m.hillSolid,[
    [-127.0,-52.2],[-118.0,-42.0],[-112.0,-34.0],[-90.0,-14.0],[-38.0,-10.0],[-38.0,9.0],[-45.5,9.0],
    [-52.9,1.5],[-62.9,2.4],[-69.9,12.6],[-77.5,14.1],[-85.9,7.1],[-96.4,8.7],
    [-118.9,-3.9],[-121.6,-12.5],[-128.6,-17.5],[-129.0,-25.5],[-123.7,-29.8],
    [-121.3,-35.7],[-122.7,-43.4],[-120.3,-45.4],[-124.8,-50.6]
  ],-0.05,0.39);
  // Gentle sloped hillside ramp rising against hillInner behind Tak Chuen Lau so rear views look natural & grounded
  face(ground,m.hillSolid,[-124,4.8,-52],[-112,4.8,-34],[-118,0.34,-12],[-124,0.34,-43]);
  face(ground,m.hillSolid,[-112,4.8,-34],[-90,4.8,-14],[-85,0.34,7],[-118,0.34,-12]);
  face(ground,m.hillSolid,[-90,4.8,-14],[-38,4.8,-10],[-45,0.34,8.5],[-85,0.34,7]);
  // NW rear corner & west flank hillside fill behind Lai Kit Lau west cylinder (seals NW corner & west pockets -> 0 holes!)
  slab(ground,m.hillSolid,[[-165.0,-58.0],[-142.0,-52.2],[-143.5,-47.5],[-153.0,-40.5],[-159.0,-43.8],[-162.8,-35.8],[-159.5,-25.8],[-160.2,-6.7],[-164.8,-6.7],[-164.8,-36.5]],-0.22,0.40);
  // NW transitional hillside apron linking west flank of Lai Kit Lau to Bus Terminus NW edge (seals (-164.8,-4) & (-161.5,2.3)!)
  slab(ground,m.hillSolid,[[-172.5,4.2],[-164.8,-6.8],[-158.0,-6.8],[-157.5,1.5],[-169.0,12.0]],-0.22,0.38);

  // Solid rear service terrace behind Tsuen Wing Lau traced 5 cm clear of TW_POD_POLY (ZERO flicker & ZERO hole!)
  const REAR_TERRACE_POLY=[
    [-46.0,-10.2],[158.8,-10.2],[158.8,0.85],[118.45,0.85],[118.25,-6.55],
    [77.05,-6.45],[77.05,-1.65],[60.65,-1.65],[60.55,0.25],[28.15,0.25],
    [28.05,-6.55],[-12.05,-6.75],[-12.05,0.85],[-46.0,0.85]
  ];
  slab(ground,m.retainingWall,REAR_TERRACE_POLY,-0.10,5.22);
  slab(ground,m.podiumPaving,REAR_TERRACE_POLY,5.16,0.08);
  face(ground,m.retainingWall,[158,5.2,-10],[158,0.06,-10],[161,0.06,-22],[159.5,2.6,-16]);
  face(ground,m.retainingWall,[-162,0.06,-44],[-162,5.2,-44],[-163.5,2.6,-51],[-165,0.06,-58]);
  // Circular landscaped hillside recreation terrace NE of Lai Kit Lau (sunk bottom to -0.12 -> ZERO flicker!)
  tube(ground,m.podiumPaving,-128.0,9.52,-60.5,10.5,0.56,10.5,28);
  tube(ground,m.retainingWall,-128.0,4.54,-60.5,10.8,9.32,11.2,28);

  // =========================================================================
  // 2. LAI TAK TSUEN ROAD, SLOPING VIADUCT RETAINING SKIRT & REAL 2-BAY BUS TERMINUS (02/05/09/23.jpg!)
  // =========================================================================
  const r=P.roadside({hk,group:ground,seed:"lai-tak-tsuen"});

  const roadY=x=>{
    const t=Math.min(1,Math.max(0,(x+44)/38));
    return Y.roadBase+0.25+t*(Y.roadTW-(Y.roadBase+0.25));
  };

  // Solid estate carpark driveway apron between Tak Chuen Lau & Mid Podium (bottom -0.16 -> ZERO flicker with REAR_TERRACE & LKL_POD!)
  slab(ground,m.podiumPaving,[[-45.0,-10.0],[-12.0,-10.0],[-10.0,16.0],[-10.0,29.5],[-33.0,33.8],[-42.5,31.2],[-40.5,25.8],[-45.0,8.4]],-0.16,0.78);
  // Concrete roadside verge bridging the curved front of LKL_POD_POLY to Lai Tak Tsuen Rd & Bus Terminus (bottom -0.09 -> ZERO flicker!)
  slab(ground,m.concreteGrey,[
    [-159.5,0.2],[-146.0,10.5],[-132.0,18.0],[-120.0,24.0],[-115.5,30.2],[-99.0,37.6],[-82.0,38.8],[-67.0,36.2],[-42.0,30.2],
    [-32.0,33.8],[-63.0,41.6],[-85.5,45.6],[-101.2,44.2],[-116.2,38.4],[-126.2,32.2],[-142.0,20.0],[-164.0,7.0]
  ],-0.09,0.29);
  // SE roadside hillside verge filling the triangle between curving SE Lai Tak Tsuen Rd and SE Tsuen Wing Lau (seals SE road tip -> 0 holes!)
  slab(ground,m.hillSolid,[[110.0,24.5],[153.5,23.8],[159.8,17.2],[159.8,24.5],[156.5,50.5],[153.6,61.2],[146.0,58.5],[137.5,49.0],[130.0,38.0],[112.0,29.5]],-0.22,0.36);

  // Continuous MITRED SLOPING CONCRETE RETAINING WALL & OPAQUE INNER EARTH SHELF below Lai Tak Tsuen Road (ZERO bend notches!)
  // Begins cleanly EAST of the NW Bus Terminus (clipped at x >= -137.5); outer 8.5 m fade ring joins seamlessly via r.fade!
  const skirtPts=[
    [roadPts[2][0]+(roadPts[3][0]-roadPts[2][0])*0.48, roadPts[2][1]+(roadPts[3][1]-roadPts[2][1])*0.48],
    ...roadPts.slice(3)
  ];
  const skirtNorms=skirtPts.map((_,i)=>{
    const segN=(a,b)=>{
      const ang=Math.atan2(a[1]-b[1],b[0]-a[0]);
      return [-Math.sin(ang),Math.cos(ang)];
    };
    const nA=i>0?segN(skirtPts[i-1],skirtPts[i]):segN(skirtPts[0],skirtPts[1]);
    const nB=i<skirtPts.length-1?segN(skirtPts[i],skirtPts[i+1]):nA;
    const mx=nA[0]+nB[0],mz=nA[1]+nB[1],ml=Math.hypot(mx,mz)||1;
    const scale=1/Math.max(0.65,(mx*nB[0]+mz*nB[1])/ml);
    return [(mx/ml)*scale,(mz/ml)*scale];
  });
  const downhillOuterPts=[];
  for(let i=0;i<skirtPts.length-1;i++){
    const [x0,z0]=skirtPts[i],[x1,z1]=skirtPts[i+1];
    const [nx0,nz0]=skirtNorms[i],[nx1,nz1]=skirtNorms[i+1];
    const ry0=roadY(x0),ry1=roadY(x1);
    face(ground,m.retainingWall,
      [x0+nx0*6.55,ry0+0.10,z0+nz0*6.55],[x1+nx1*6.55,ry1+0.10,z1+nz1*6.55],
      [x1+nx1*8.2,0.06,z1+nz1*8.2],[x0+nx0*8.2,0.06,z0+nz0*8.2]);
    // Mitred opaque inner earth shelf grounding all downhill trees (nx*8.0..12.6, ZERO cracks at bends!)
    face(ground,m.hillSolid,
      [x0+nx0*8.0,Math.max(0.35,ry0-0.1),z0+nz0*8.0],[x1+nx1*8.0,Math.max(0.35,ry1-0.1),z1+nz1*8.0],
      [x1+nx1*12.6,0.06,z1+nz1*12.6],[x0+nx0*12.6,0.06,z0+nz0*12.6]);
    if(i===0)downhillOuterPts.push([x0+nx0*12.6,z0+nz0*12.6,0.06]);
    downhillOuterPts.push([x1+nx1*12.6,z1+nz1*12.6,0.06]);
  }

  for(let i=0;i<roadPts.length-1;i++){
    const [x0,z0]=roadPts[i],[x1,z1]=roadPts[i+1];
    const len=Math.hypot(x1-x0,z1-z0),ang=Math.atan2(z0-z1,x1-x0);
    const mx=(x0+x1)*0.5,mz=(z0+z1)*0.5;
    const isTerminus=(mx<-136);
    const ry=roadY(mx);
    const nx=-Math.sin(ang),nz=Math.cos(ang);

    box(ground,isTerminus?m.busConcrete:m.roadAsphalt,mx,ry-0.08,mz,len+1.1,0.22,9.2,ang);
    if(!isTerminus){
      box(ground,m.sidewalkMat,mx+nx*5.55,ry+0.02,mz+nz*5.55,len+0.9,0.26,2.2,ang);
      box(ground,m.sidewalkMat,mx-nx*5.45,ry+0.02,mz-nz*5.45,len+0.9,0.26,2.1,ang);
      // Fluted weathered concrete viaduct parapet + outer pedestrian balustrade strictly outside the open Bus Terminus apron!
      box(ground,m.viaductEdge,mx+nx*4.68,ry+0.44,mz+nz*4.68,len+0.4,0.82,0.28,ang);
      box(ground,m.viaductEdge,mx+nx*4.68,ry+0.94,mz+nz*4.68,len+0.4,0.12,0.14,ang);
      box(ground,m.viaductEdge,mx+nx*6.55,ry+0.52,mz+nz*6.55,len+0.5,0.96,0.20,ang);
      box(ground,m.steelPipe,mx+nx*6.55,ry+1.06,mz+nz*6.55,len+0.5,0.06,0.06,ang);
    }
  }

  // REAL 2-BAY LAI TAK TSUEN NW BUS TERMINUS (05.jpg, 09.jpg, 12.jpg — 100% OPAQUE concrete deck, ZERO green poke-through!)
  // Bus 81 sits at (-155.8, 0.28, 20.0) with ang = -0.56: forward=(+0.8473,+0.5312), nearside=(+0.5312,-0.8473)
  const bAng=-0.56,bCos=Math.cos(bAng),bSin=Math.sin(bAng); // fx=bCos, fz=-bSin; nearside nx=-bSin, nz=-bCos
  const termPt=(u,v)=>[-155.8+u*bCos-v*bSin,20.0-u*bSin-v*bCos];
  slab(ground,m.busConcrete,[[-172,4],[-135,16],[-148.5,31.2],[-170.5,17.2]],-0.06,0.34);
  // Concrete hillside retaining walls strictly framing the far NW & outer offside of the Bus Terminus (sunk bottom -> ZERO flicker!)
  const [nwX,nwZ]=termPt(-11.2,0.2);
  box(ground,m.retainingWall,nwX,2.33,nwZ,0.8,4.94,22.0,bAng);
  const [offX,offZ]=termPt(-0.8,-4.8);
  box(ground,m.retainingWall,offX,2.13,offZ,24.0,4.54,0.8,bAng);
  // Solid hillside earth berm strictly BEHIND the offside retaining wall (NEVER overlaps busConcrete, bottom -0.18 -> ZERO flicker!)
  slab(ground,m.hillSolid,[[-171.2,17.8],[-149.2,31.6],[-141.5,37.0],[-162.0,39.5],[-180.0,22.5]],-0.18,0.83);
  // Low sub-grade apron sealing the transition wedges between Bus Terminus, NW back wall, and downhill earth shelf (y=0.18 < 0.28 busConcrete!)
  slab(ground,m.hillSolid,[[-149.2,31.4],[-135.0,16.5],[-125.0,32.0],[-133.5,43.0],[-141.5,37.2]],-0.22,0.40);
  slab(ground,m.hillSolid,[[-172.2,4.2],[-170.5,17.5],[-180.0,22.5]],-0.22,0.40);

  // Continuous 8.5 m smooth perimeter fade ring around the ENTIRE Tai Hang hillside & road ends (groundEdge hard-edge = 0%!)
  const outerFadeLoop=[
    // North rear hillside (-Z) matching hillOuter vertex-for-vertex (ZERO gap!)
    ...hillOuter.map(([x,z])=>[x,z,0.06]),
    // East edge (+X) wrapping smoothly around SE wing & SE road verge with gentle bevelled SE turn (ZERO corner spike!)
    [158.4,-10.0,0.06],[159.5,24.5,0.06],[156.2,50.0,0.06],[153.0,60.2,0.06],[146.2,58.0,0.06],
    // South downhill hillside skirt (+Z) reversed back to Bus Terminus (drop acute last tip replaced by bevel above!)
    ...[...downhillOuterPts.slice(0,-1)].reverse(),
    // West Bus Terminus berm & NW hillside edge (-X)
    [-141.5,37.0,0.06],[-162.0,39.5,0.06],[-180.0,22.5,0.06],[-172.2,4.2,0.06],
    [-164.5,-6.8,0.06],[-164.5,-36.5,0.06]
  ];
  r.fade(outerFadeLoop,{surface:m.hillFade,width:8.5,out:8.0,side:-1,closed:true});

  // Parallel refuge boarding island (ang = -0.56 matching Bus 81!) with >= 1.15 m kerb clearance & >= 2.8 m W-beam clearance (ZERO clipping!)
  const [islX,islZ]=termPt(-0.6,3.45);
  box(ground,m.sidewalkMat,islX,0.36,islZ,12.6,0.20,2.05,bAng);
  const [railX,railZ]=termPt(-1.2,4.18);
  box(ground,m.steelPipe,railX,0.88,railZ,10.6,0.26,0.10,bAng); // W-beam crash rail along outer island edge (2.9 m clear of Bus 81!)
  for(const u of [-4.8,-2.4,0.0,2.4,4.8]){
    box(ground,m.darkMetal,railX+u*bCos,0.60,railZ-u*bSin,0.10,0.55,0.10,bAng);
  }
  // Covered glass-roof bus shelter seated squarely on the parallel waiting island (05.jpg, ZERO bus clipping!)
  const [shX,shZ]=termPt(-2.4,3.58);
  box(ground,m.darkMetal,shX,2.85,shZ,5.8,0.10,1.40,bAng);
  box(ground,m.skylightGlass,shX,2.92,shZ,5.6,0.04,1.32,bAng);
  for(const u of [-2.4,0,2.4]){
    box(ground,m.darkMetal,shX+u*bCos,1.60,shZ-u*bSin,0.09,2.50,0.09,bAng);
  }
  // Bus stop flag post & timetable frame standing cleanly on the parallel boarding island (09.jpg!)
  const [stX,stZ]=termPt(1.8,3.20);
  box(ground,m.chromeSteel,stX,1.88,stZ,0.055,3.15,0.055);
  box(ground,m.hkhsRed,stX,3.12,stZ,0.38,0.54,0.05,bAng);
  box(ground,m.warmCream,stX,1.72,stZ,0.34,0.92,0.06,bAng);
  // Crisp white Give Way triangle painted on clean unobstructed concrete apron ahead of boarding island nose (05.jpg, 09.jpg!)
  const gwA=termPt(6.8,2.1),gwB=termPt(9.4,2.8),gwC=termPt(7.1,4.0);
  const gwI0=termPt(7.6,2.6),gwI1=termPt(7.8,3.4);
  r.line([gwA,gwB,gwC,gwA],{y:0.295,color:"white",width:0.16});
  r.line([gwI0,gwI1],{y:0.295,color:"white",width:0.13});

  // Dashed white centerline along Tsuen Wing Lau road (split cleanly around zebra crossing!)
  r.line([[-5.1,30.0],[50.7,28.9],[72.0,29.0]],{y:Y.roadTW+0.04,color:"white",width:0.14,dash:2.4,gap:3.0});
  r.line([[89.5,29.1],[112.6,29.2],[122.3,33.6],[130.4,39.2]],{y:Y.roadTW+0.04,color:"white",width:0.14,dash:2.4,gap:3.0});
  // Double white centerlines strictly along curved viaduct EAST of the Bus Terminus (NEVER slicing under Route 81!)
  for(const off of [-0.14,0.14]){
    const pts=roadPts.slice(3,9).map(([x,z])=>[x,z+off]);
    r.line(pts,{y:Y.roadBase+0.29,color:"white",width:0.11});
  }
  // Double yellow kerb lines along Tsuen Wing Lau carriageway
  for(const dz of [24.85,25.08,33.02,33.25]){
    r.line([[-4.0,dz],[73.5,dz]],{y:Y.roadTW+0.04,color:"yellow",width:0.10});
    r.line([[88.0,dz],[112.0,dz]],{y:Y.roadTW+0.04,color:"yellow",width:0.10});
  }
  // Crisp CONTINUOUS white zig-zag pedestrian crossing approach lines on BOTH sides of zebra crossing (11.jpg, 23.jpg!)
  for(const [xStart,dir] of [[75.8,-1],[86.2,1]]){
    for(const zBase of [25.35,29.0,32.65]){
      const zz=[];
      for(let k=0;k<=6;k++){
        zz.push([xStart+dir*k*1.65,zBase+(k%2===0?-0.26:0.26)]);
      }
      r.line(zz,{y:Y.roadTW+0.048,color:"white",width:0.16});
    }
  }
  // Wider bright zebra crossing stripes (23.jpg!)
  for(let zx=77.0;zx<=85.0;zx+=1.0){
    box(ground,m.viaductWhite,zx,Y.roadTW+0.042,29.0,0.56,0.02,4.40);
  }
  // Two authentic black-and-white Belisha beacons flanking the zebra crossing (23.jpg!)
  const beaconYellow=new T.MeshStandardMaterial({color:0xf2be24,roughness:0.32,metalness:0.04,emissive:0xffb818,emissiveIntensity:0.55});
  const blackBand=new T.MeshStandardMaterial({color:0x1f2226,roughness:0.75,metalness:0.08});
  const globeGeo=new T.SphereGeometry(0.19,10,8);
  for(const [bx,bz] of [[76.2,24.55],[85.8,33.45]]){
    tube(ground,m.viaductWhite,bx,Y.roadTW+1.25,bz,0.064,2.50,0.064,8);
    tube(ground,blackBand,bx,Y.roadTW+0.65,bz,0.068,0.36,0.068,8);
    tube(ground,blackBand,bx,Y.roadTW+1.45,bz,0.068,0.36,0.068,8);
    const globe=new T.Mesh(globeGeo,beaconYellow);
    globe.position.set(bx,Y.roadTW+2.64,bz);
    ground.add(globe);
  }

  // Official HK_PROPS.roadside pedestrian railings (dense dark-grey kerb rails along Tsuen Wing Lau, cleanly placed!)
  const innerRails=[
    [[-4,24.45],[36.5,24.45]],
    [[47.5,24.45],[49.0,24.45]],
    [[56.5,24.45],[75.4,24.45]],
    [[86.6,24.45],[90.8,24.45]],
    [[102.0,24.45],[114.0,24.45]]
  ];
  for(const seg of innerRails)r.rail(seg,{y:Y.roadTW+0.14,panel:3.0,color:0x3c4248});
  // Viaduct inner guardrails cleanly tucked along curved stilt carpark curb (starting east of terminus at x=-138!)
  r.rail([[-138,20.8],[-126,28.5],[-117,33.5]],{y:Y.roadBase+0.39,panel:3.2,color:0x4a5056});
  r.rail([[-96,39.8],[-84,41.0],[-63,36.8],[-33,28.9]],{y:Y.roadBase+0.39,panel:3.2,color:0x4a5056});

  // Official HK_PROPS.roadside street lamps placed SAFELY on street curb (z = 25.08 > 24.65 canopy edge -> ZERO plaza piercing!)
  const [tLampX,tLampZ]=termPt(4.0,3.12);
  const lampSpecs=[
    [tLampX,tLampZ,Y.roadBase+0.44,-0.56],
    [-137.0,18.2,Y.roadBase+0.39,0.62],
    [-124.5,27.8,Y.roadBase+0.39,0.50],
    [-108.0,36.6,Y.roadBase+0.39,0.32],
    [-85.0,41.5,Y.roadBase+0.39,0.06],
    [-62.5,37.2,Y.roadBase+0.39,-0.22],
    [-33.5,29.6,Y.roadBase+0.39,-0.20],
    [-8.0,25.08,Y.roadTW+0.14,0.0],
    [18.0,25.08,Y.roadTW+0.14,0.0],
    [35.0,25.08,Y.roadTW+0.14,0.0],
    [66.0,25.08,Y.roadTW+0.14,0.0],
    [106.0,25.08,Y.roadTW+0.14,0.0],
    [128.0,31.8,Y.roadTW+0.14,-0.52]
  ];
  for(const [lx,lz,ly,hd] of lampSpecs){
    r.lamp(lx,lz,hd,{y:ly,height:7.5,reach:1.45});
  }

  // Drainage gully grates, manhole covers, tactile paving mats, orange/dark HK bins & red fire hydrants
  for(let gx=-2;gx<=112;gx+=14){
    r.grate(gx,24.75,{y:Y.roadTW+0.02,turn:0});
    r.grate(gx+6,33.15,{y:Y.roadTW+0.02,turn:0});
  }
  for(const [cx,cz,cy] of [[12,24.0,Y.roadTW+0.14],[62,24.0,Y.roadTW+0.14],[90,24.0,Y.roadTW+0.14],
                           [-74,41.0,Y.roadBase+0.39],[-144,16.0,Y.roadBase+0.28]]){
    r.cover(cx,cz,{y:cy,size:0.68,turn:0.15});
  }
  r.tactile(77.6,24.15,{y:Y.roadTW+0.14,count:8,turn:0});
  r.tactile(77.6,33.85,{y:Y.roadTW+0.14,count:8,turn:0});
  r.tactile(91.2,24.15,{y:Y.roadTW+0.14,count:4,turn:0});
  const [tTacX,tTacZ]=termPt(0.8,2.82);
  r.tactile(tTacX,tTacZ,{y:Y.roadBase+0.44,count:4,turn:-0.56});
  // Orange HK litter bins (05.jpg!) & dark roadside bin (23.jpg!) + red fire hydrants
  const [tBinX,tBinZ]=termPt(5.0,3.62);
  r.bin(tBinX,tBinZ,-0.56,{y:Y.roadBase+0.46,color:0xd4581e});
  r.bin(74.8,33.6,pi,{y:Y.roadTW+0.14,color:0x2b3036});
  r.bin(50.2,24.0,0,{y:Y.roadTW+0.14,color:0xd4581e});
  r.bin(48.2,23.1,pi,{y:Y.promenade+0.04,color:0xd4581e});
  r.bin(95.5,23.1,pi,{y:Y.promenade+0.04,color:0xd4581e});
  r.hydrant(28.5,24.15,{y:Y.roadTW+0.14,color:"red"});
  r.hydrant(-89.0,40.4,{y:Y.roadBase+0.39,color:"red"});

  // Curved glass-roof bus shelters along Lai Tak Tsuen Rd (23.jpg!)
  const busStops=[
    {x:-116.4,z:34.2,y:Y.roadBase+0.39,ry:-0.42},
    {x:-101.4,z:40.2,y:Y.roadBase+0.39,ry:-0.15},
    {x:52.2,  z:24.15,y:Y.roadTW+0.14, ry:0.0}
  ];
  for(const bs of busStops){
    box(ground,m.darkMetal,bs.x,bs.y+2.52,bs.z-0.25,4.8,0.08,1.55,bs.ry);
    box(ground,m.skylightGlass,bs.x,bs.y+2.58,bs.z-0.25,4.6,0.04,1.45,bs.ry);
    box(ground,m.darkMetal,bs.x-2.1,bs.y+1.26,bs.z-0.8,0.08,2.52,0.08,bs.ry);
    box(ground,m.darkMetal,bs.x+2.1,bs.y+1.26,bs.z-0.8,0.08,2.52,0.08,bs.ry);
    box(ground,m.shopGlass,bs.x,bs.y+1.28,bs.z-0.82,4.0,1.95,0.04,bs.ry);
    box(ground,m.chromeSteel,bs.x,bs.y+0.50,bs.z-0.50,2.4,0.05,0.28,bs.ry);
    box(ground,m.chromeSteel,bs.x+2.7,bs.y+1.50,bs.z+0.1,0.05,3.0,0.05,bs.ry);
    box(ground,m.hkhsRed,bs.x+2.7,bs.y+2.76,bs.z+0.1,0.34,0.52,0.05,bs.ry);
    box(ground,m.warmCream,bs.x+2.7,bs.y+1.45,bs.z+0.1,0.32,0.85,0.06,bs.ry);
  }

  // GROUNDED NWFB Route 81 double-decker bus (UN 408) parked cleanly in Bay 1 of the Bus Terminus (05.jpg, 09.jpg!)
  // Pass "" as English line to HK_PROPS.bus so shared bus.js never emits uppercase "HING WAH ESTATE",
  // then paint the exact title-case amber LED ("興華邨 / Hing Wah Estate 81"), authentic NWFB orange/green/white
  // livery, and signature purple dashboard directly onto this bus instance!
  const bus81=P.bus({
    model:"e500mmc-12",
    livery:"citybus-green",
    routeNumber:"81",
    destination:["興華邨",""],
    plate:"UN 408",
    ad:0,
    dirt:0.22,
    passengers:0.25,
    seed:81
  },detail);
  // Customize LED display (exact title-case "Hing Wah Estate"!), NWFB vibrant orange waist & purple dashboard (09.jpg!)
  bus81.traverse(obj=>{
    if(!obj.isMesh)return;
    if(obj.name==="prop_bus_band"){
      const ledTex=hk.canvas(1024,344,(c,W,H)=>{
        c.fillStyle="#060606";c.fillRect(0,0,W,H);
        const cols=168,rows=36;
        const mC=document.createElement("canvas");mC.width=cols;mC.height=rows;
        const g=mC.getContext("2d");
        g.fillStyle="#000";g.fillRect(0,0,cols,rows);
        g.fillStyle="#fff";g.textBaseline="middle";
        g.font="700 22px 'PingFang HK','Noto Sans CJK TC',sans-serif";g.textAlign="right";
        g.fillText("興華邨",cols*0.64,12,cols*0.60);
        g.font="700 10px Arial,sans-serif";
        g.fillText("Hing Wah Estate",cols*0.64,29,cols*0.62);
        g.font="700 33px 'Arial Narrow',Arial,sans-serif";g.textAlign="left";
        g.fillText("81",cols*0.68,19,cols*0.30);
        const data=g.getImageData(0,0,cols,rows).data;
        const ox=W*0.08,oy=H*0.21,pw=(W*0.84)/cols,ph=(H*0.56)/rows;
        for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
          const v=data[(y*cols+x)*4]/255;
          c.fillStyle=v>0.42?"#ffad1f":"#181105";
          c.beginPath();c.arc(ox+(x+0.5)*pw,oy+(y+0.5)*ph,Math.min(pw,ph)*0.37,0,pi*2);c.fill();
        }
      });
      ledTex.colorSpace=T.SRGBColorSpace;
      const bm=obj.material.clone();
      bm.map=ledTex;bm.emissiveMap=ledTex;bm.emissiveIntensity=1.05;
      obj.material=bm;
    } else if(obj.name==="prop_bus_body" && obj.material?.map?.image){
      // Overlay authentic NWFB bright orange waist (#eb7618) & emerald green lower skirt/roof accents (09.jpg!)
      const src=obj.material.map.image;
      const nwfbTex=hk.canvas(src.width,src.height,(c,W,H)=>{
        c.drawImage(src,0,0);
        // Preserve cutout window/door transparency using source-atop while painting NWFB orange bands!
        c.globalCompositeOperation="source-atop";
        const ROW=H*0.39;
        for(const baseY of [H,H*0.6]){
          const Y=z=>baseY-(z/4.40)*ROW;
          // Vibrant NWFB orange lower body waist (z = 0.30 .. 1.08 m) & crisp white upper with green roof edge!
          c.fillStyle="#ea7216";
          c.fillRect(0,Y(1.06),W,Y(0.32)-Y(1.06));
          // NWFB emerald green front/lower corner accents & roof cantrail band (z = 4.02..4.28 m)
          c.fillStyle="#187e4b";
          c.fillRect(0,Y(4.24),W,Y(4.02)-Y(4.24));
          c.fillRect(0,Y(0.46),W*0.18,Y(0.28)-Y(0.46));
          c.fillRect(W*0.82,Y(0.46),W*0.18,Y(0.28)-Y(0.46));
        }
      });
      nwfbTex.colorSpace=T.SRGBColorSpace;
      const pm=obj.material.clone();
      pm.map=nwfbTex;
      obj.material=pm;
    } else if(obj.name==="prop_bus_dash"){
      obj.material=new T.MeshStandardMaterial({color:0x7650a8,roughness:0.65,metalness:0.04});
    }
  });
  // Tires planted SOLIDLY on the opaque y = 0.28 m concrete terminus Bay 2 apron (nearside doors face boarding island, offside faces lush hillside trees — exact 09.jpg layout!)
  bus81.position.set(-155.8,0.28,20.0);
  bus81.rotation.y=-0.56;
  ground.add(bus81);

  // =========================================================================
  // 3. CURVED STILT CARPARK FENCING & RICHLY POPULATED PODIUM DECKS
  // =========================================================================
  slabHoles(body,m.podiumPaving,LKL_POD_POLY,cylHoles,Y.cylPodTop-0.02,0.06);
  slab(body,m.podiumPaving,MID_POD_POLY,Y.twPodTop+0.36,0.08);

  // Lower-level galvanized vertical-picket anti-climb security fencing spanning between stilt piers (04.jpg!)
  for(let i=0;i<podFrontArc.length-1;i++){
    const [x0,z0]=podFrontArc[i],[x1,z1]=podFrontArc[i+1];
    const len=Math.hypot(x1-x0,z1-z0),ang=Math.atan2(z0-z1,x1-x0);
    const mx=(x0+x1)*0.5,mz=(z0+z1)*0.5;
    box(body,m.steelPipe,mx,2.65,mz,len,0.055,0.055,ang);
    box(body,m.steelPipe,mx,0.58,mz,len,0.055,0.055,ang);
    const nBars=Math.max(5,Math.round(len/0.48));
    for(let k=1;k<nBars;k++){
      const t=k/nBars;
      box(body,m.steelPipe,x0+(x1-x0)*t,1.62,z0+(z1-z0)*t,0.028,2.08,0.028,ang);
    }
  }

  // Grounded podium-level residential entrance lobbies at foot of Lai Kit Lau & Tak Chuen Lau bridge towers
  const podLobbies=[
    {x:-133.09+3.55*0.9980, z:-20.945+3.55*(-0.0632), ry:Math.atan2(0.9980,-0.0632)},
    {x:-72.43+3.55*0.1705,  z:16.865+3.55*0.9854,     ry:Math.atan2(0.1705,0.9854)}
  ];
  for(const lb of podLobbies){
    const nx=Math.sin(lb.ry),nz=Math.cos(lb.ry);
    const ux=nz,uz=-nx;
    box(base,m.warmCream,lb.x+nx*0.95,Y.cylPodTop+3.35,lb.z+nz*0.95,5.4,0.34,2.1,lb.ry);
    box(base,m.shopGlow,lb.x-nx*0.18,Y.cylPodTop+1.55,lb.z-nz*0.18,4.2,2.95,0.12,lb.ry);
    box(base,m.shopGlass,lb.x+nx*0.04,Y.cylPodTop+1.55,lb.z+nz*0.04,4.2,2.95,0.04,lb.ry);
    for(const s of [-2.2,-0.75,0.75,2.2]){
      box(base,Math.abs(s)>2?m.plazaTile:m.chromeSteel,
          lb.x+ux*s+nx*0.08,Y.cylPodTop+1.60,lb.z+uz*s+nz*0.08,
          Math.abs(s)>2?0.52:0.08,3.20,Math.abs(s)>2?0.52:0.10,lb.ry);
    }
    box(base,m.concreteGrey,lb.x+nx*0.9,Y.cylPodTop+0.08,lb.z+nz*0.9,5.0,0.16,1.6,lb.ry);
    r.tactile(lb.x+nx*1.85-ux*1.0,lb.z+nz*1.85-uz*1.0,{y:Y.cylPodTop+0.04,count:5,turn:-lb.ry});
  }

  // Podium raised masonry garden beds, children's play pad, benches & twin red shade pavilions (19.jpg!)
  const planters=[
    {x:-111.5,z:19.5,y:Y.cylPodTop,w:12.5,d:6.2,a:0.32},
    {x:-115.5,z:6.0, y:Y.cylPodTop,w:9.2, d:5.5,a:0.20},
    {x:-101.0,z:29.5,y:Y.cylPodTop,w:10.0,d:4.2,a:0.22},
    {x:-72.5, z:32.0,y:Y.cylPodTop,w:11.0,d:3.6,a:-0.12},
    {x:-24.2, z:11.8,y:Y.twPodTop+0.44,w:7.8,d:4.4,a:0.0}
  ];
  for(const pl of planters){
    box(body,m.brickCurb,pl.x,pl.y+0.28,pl.z,pl.w,0.56,pl.d,pl.a);
    box(body,m.planterSoil,pl.x,pl.y+0.50,pl.z,pl.w-0.45,0.18,pl.d-0.45,pl.a);
    box(body,m.warmCream,pl.x,pl.y+0.58,pl.z,pl.w+0.12,0.08,pl.d+0.12,pl.a);
  }
  box(body,m.playPadMat,-104.5,Y.cylPodTop+0.05,13.0,9.6,0.08,6.8,0.24);
  box(body,m.hkhsRed,-104.5,Y.cylPodTop+1.45,13.0,2.2,0.14,2.2,0.24);
  for(const [dx,dz] of [[-0.95,-0.95],[0.95,-0.95],[-0.95,0.95],[0.95,0.95]]){
    box(body,m.steelPipe,-104.5+dx,Y.cylPodTop+1.35,13.0+dz,0.09,2.7,0.09);
  }
  box(body,m.waveMint,-104.5,Y.cylPodTop+2.65,13.0,2.6,0.18,2.6,0.24);
  for(const [px,pz] of [[-124.5,14.5],[-115.0,24.0]]){
    for(const [dx,dz] of [[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]]){
      box(body,m.steelPipe,px+dx,Y.cylPodTop+1.45,pz+dz,0.10,2.9,0.10);
    }
    tube(body,m.hkhsRed,px,Y.cylPodTop+3.25,pz,2.25,0.85,0.18,4);
    box(body,m.woodBench,px,Y.cylPodTop+0.46,pz-0.8,2.0,0.08,0.44);
    box(body,m.woodBench,px,Y.cylPodTop+0.46,pz+0.8,2.0,0.08,0.44);
  }
  const benches=[
    [-98.5,24.2,Y.cylPodTop,0.22],[-106.5,26.8,Y.cylPodTop,0.25],[-121.0,18.2,Y.cylPodTop,0.42],
    [-93.0,10.5,Y.cylPodTop,-0.2],[-21.5,14.8,Y.twPodTop+0.44,0],[-27.0,14.8,Y.twPodTop+0.44,0]
  ];
  for(const [bx,bz,by,ba] of benches){
    box(body,m.woodBench,bx,by+0.46,bz,1.95,0.07,0.46,ba);
    box(body,m.woodBench,bx,by+0.78,bz-0.20,1.95,0.34,0.06,ba);
    box(body,m.darkMetal,bx-0.75,by+0.24,bz,0.08,0.46,0.42,ba);
    box(body,m.darkMetal,bx+0.75,by+0.24,bz,0.08,0.46,0.42,ba);
  }
  for(const [bx,bz,by] of [[-118,21,Y.cylPodTop],[-102,22,Y.cylPodTop],[-96,31,Y.cylPodTop],[-20,15.5,Y.twPodTop+0.44]]){
    tube(body,m.darkMetal,bx,by+0.48,bz,0.09,0.96,0.09,8);
    tube(body,m.atriumGlow,bx,by+0.90,bz,0.08,0.16,0.08,8);
  }
  for(const [gx,gz] of [[-112,24],[-100,19],[-88,33],[-22,16]]){
    r.cover(gx,gz,{y:gx<-40?Y.cylPodTop+0.04:Y.twPodTop+0.44,size:0.65});
  }

  // =========================================================================
  // 4. LAI TAK PLAZA PROMENADE, MID-PROMENADE DOWNWARD STAIRCASE (13.jpg) & SUB-ARCADE
  // =========================================================================
  // Warm sand-beige tiled promenade deck surface split cleanly around mid-promenade stair opening (x=37.0..46.6, z=21.3..23.8)
  box(base,m.promenadePaving,73.5,5.42,19.30,171.2,0.12,4.0);   // full-length inner promenade walk (z=19.2 100% clear!)
  box(base,m.promenadePaving,12.5,5.42,22.80,49.2,0.12,3.0);    // west outer deck (-12.1..37.1)
  box(base,m.promenadePaving,102.8,5.42,22.80,112.6,0.12,3.0);  // east outer deck (46.5..159.1)

  // MID-PROMENADE 2-FLIGHT DOWNWARD STAIRCASE DESCENDING TO LIT STREET LOBBY (13.jpg!)
  // Steps descend smoothly from top landing x = 46.1 (y = 5.28 m) down to lower street lobby landing x = 37.9 (y = 1.26 m)!
  const nStairs=16;
  const stairSlope=Math.atan2(4.02,8.20); // +0.4557 rad ascending toward +X!
  for(let st=0;st<nStairs;st++){
    const t=st/(nStairs-1);
    const sx=46.1-t*8.2;
    const sy=5.28-t*4.02;
    box(base,m.promenadePaving,sx,sy,22.52,0.58,0.28,2.15);
    box(base,m.darkMetal,sx+0.26,sy+0.145,22.52,0.05,0.015,2.10); // anti-slip step nosing
  }
  // Smooth continuous sloped concrete parapet cheek wall + tiled road-facing side + coping cap anchoring the left & right wave railings (13.jpg!)
  const makeTiltBox=(mat0,x,y,z,w,h,d,rz)=>{
    const msh=new T.Mesh(new T.BoxGeometry(w,h,d),mat0);
    msh.position.set(x,y,z);msh.rotation.z=rz;
    msh.castShadow=false;msh.receiveShadow=true;
    base.add(msh);
  };
  makeTiltBox(m.warmCream,42.0,3.46,23.68,9.35,0.82,0.24,stairSlope);  // continuous smooth left concrete stair parapet wall
  makeTiltBox(m.plazaTile,42.0,3.46,23.88,9.35,0.82,0.08,stairSlope);  // vertical-tiled outer road-facing side (4 cm clear -> ZERO flicker!)
  makeTiltBox(m.warmCream,42.0,3.90,23.74,9.40,0.10,0.34,stairSlope);  // crisp continuous sloped coping cap
  makeTiltBox(m.warmCream,42.0,3.22,21.42,9.35,0.42,0.22,stairSlope);  // inner right sloped concrete stringer cheek
  box(base,m.warmCream,47.3,5.68,23.74,1.9,0.52,0.30);                 // upper stairhead concrete return tying into promenade parapet
  box(base,m.warmCream,41.8,5.08,21.32,9.6,0.52,0.24);
  box(base,m.warmCream,37.1,3.15,22.52,0.24,4.2,2.4);  // lit lower lobby back wall at foot of stairs (13.jpg!)
  box(base,m.shopGlow,37.25,2.55,22.52,0.08,2.6,1.65); // cream lower lobby entrance doorway!
  box(base,m.chromeSteel,37.28,2.55,22.52,0.06,2.55,0.08);
  box(base,m.brightWhiteGlow,37.35,4.12,22.52,0.22,0.22,0.55); // glowing lower stair-foot light fixture!
  box(base,m.promenadePaving,37.5,1.14,22.52,2.2,0.12,2.4);

  // Continuous cast-iron drainage trench grating running cleanly along promenade (skipping the stair opening!)
  for(let gx=-6;gx<=154;gx+=1.25){
    if(gx>36.4&&gx<47.2)continue;
    r.grate(gx,22.92,{y:5.48,turn:0});
  }
  r.tactile(46.8,22.4,{y:5.48,count:4,turn:pi/2});
  r.tactile(98.5,23.25,{y:5.48,count:5,turn:0});

  // Ground-level open colonnaded sub-arcade beneath Lai Tak Plaza promenade (02.jpg, 23.jpg!)
  box(base,m.plazaTile,44.0,3.20,19.55,112.0,4.35,0.36);
  box(base,m.warmCream,44.0,1.65,19.82,110.0,0.09,0.09);
  box(base,m.warmCream,44.0,1.88,19.82,110.0,0.09,0.09);
  box(base,m.subArcadeBlue,128.0,3.20,23.36,58.0,4.35,0.36);
  for(const sx of [6,22,58,76,108,122,138,149]){
    const zFace=(sx>98)?23.62:19.78;
    box(base,m.darkMetal,sx,2.58,zFace-0.05,3.55,2.92,0.08);
    box(base,m.shutterMat,sx,2.60,zFace,3.25,2.78,0.08);
    box(base,m.chromeSteel,sx,4.02,zFace+0.04,3.6,0.12,0.14);
  }
  box(base,m.sidewalkMat,44.0,1.08,21.8,114.0,0.18,4.6);

  // Terracotta potted shrub planters lining the Lai Tak Plaza promenade edge (z = 23.18 m, 11.jpg, 13.jpg!)
  const potXs=[-3,7,18,29,51,61,72,83,106,118,130,142];
  for(const px of potXs){
    box(base,m.brickCurb,px,5.76,23.18,1.15,0.58,0.68);
    box(base,m.planterSoil,px,6.04,23.18,1.02,0.08,0.56);
  }

  // =========================================================================
  // 5. OFFICIAL HK_PROPS.tree BANYANS + DENSE LUSH TAI HANG HILLSIDE FOREST (terrain 0/0!)
  // =========================================================================
  // Signature gnarled Hong Kong banyan tree planted solidly into the wooded Tai Hang hillside berm beside the NW Bus Terminus!
  const banyan1=P.tree({species:"banyan",height:13.2,spread:16.5,aerialRoots:0.65,seed:108},detail);
  banyan1.position.set(-159.5,0.55,27.5);
  ground.add(banyan1);

  // Lush HK_PROPS.garden forest using ONLY dense clothed canopies ("olive", "slim", "feather") + "box" shrubs!
  // Avoids kind:"big" whose outer sub-twigs skip tip leaves when away(p)>1.05 -> ZERO bare-twig spikes (11.jpg, view-plaza.png)!
  // Every tree top stays strictly < 18.8 m -> guaranteed 0 / 0 m² in terrain check!
  const G=P.garden({group:ground,seed:"lai-tak-tsuen-woods"});
  G.broadleaf(-99.5,0.20,52.5,13.6,{kind:"slim",spread:11.6,base:0.24,seed:81});

  // (a) DENSE downhill Tai Hang tropical hillside forest lining the outer left side of Lai Tak Tsuen Rd (01/02/03/11/23.jpg!)
  // Kept strictly outside the outer viaduct balustrade (nx >= 9.5) so street eye-level views & terminus stay 100% clear!
  const downhillTrees=[
    [-165,24,0.5,14.5,"feather",11.2], // tall eucalyptus/paperbark tree visible on left of 05.jpg!
    [-132,42,0.3,14.0,"slim",11.2],
    [-110,52,0.2,13.8,"feather",11.6],
    [-76,55,0.2,14.0,"slim",11.4],
    [-46,47,0.2,13.6,"feather",11.4],
    [-16,41.5,0.3,13.8,"slim",11.4],
    [14,39.5,0.3,14.0,"feather",11.4],
    [42,39.5,0.3,14.2,"olive",9.6],
    [70,39.8,0.3,14.0,"olive",9.6],
    [98,40.2,0.3,14.2,"olive",9.4],
    [126,47.5,0.3,13.6,"feather",11.2]
  ];
  downhillTrees.forEach(([x,z,y,h,kind,sp],i)=>{
    G.broadleaf(x,y,z,h,{kind,spread:sp,base:0.24,seed:700+i});
  });
  // Helper: multi-clump rounded evergreen shrub built from natural-scale <= 0.76 m "box" cards (0% enlarged leaves in detail.mjs!)
  const bushCluster=(cx,cy,cz,nCards,spreadR,seedBase,tint)=>{
    for(let k=0;k<nCards;k++){
      const a=k*(2*pi/nCards)+(seedBase%7)*0.4;
      const rad=(k===0?0:spreadR*(0.55+0.45*rng()));
      const oy=(k===0?spreadR*0.35:0);
      G.clump(cx+Math.cos(a)*rad,cy+oy,cz+Math.sin(a)*rad,"box",0.72+rng()*0.05,{count:4,wide:1.0,tint,seed:seedBase+k*13});
    }
  };
  // Lush low rounded evergreen shrubs along the downhill earth shelf (all cards <= 0.90 m natural leaf scale!)
  for(let i=0;i<36;i++){
    const t=i/35;
    const segF=t*(roadPts.length-1);
    const si=Math.min(roadPts.length-2,Math.floor(segF)),sf=segF-si;
    const [x0,z0]=roadPts[si],[x1,z1]=roadPts[si+1];
    const rx=x0+(x1-x0)*sf,rz=z0+(z1-z0)*sf;
    if(rx<-134)continue; // keep NW Bus Terminus & 04/05 views crystal clear!
    const ang=Math.atan2(z0-z1,x1-x0);
    const nx=-Math.sin(ang),nz=Math.cos(ang);
    const distOut=9.2+(i%2)*1.8;
    const bx=rx+nx*distOut,bz=rz+nz*distOut;
    bushCluster(bx,0.24,bz,4,0.85,800+i*5,[0.72+rng()*0.16,0.84+rng()*0.12,0.68+rng()*0.12]);
  }

  // (b) Lush rounded evergreen foliage right behind NW Bus Terminus retaining wall (left of Route 81 in 09.jpg & 05.jpg!)
  for(let i=0;i<14;i++){
    const t=i/13;
    const fx=-171+t*22,fz=21+t*11;
    bushCluster(fx,2.4+rng()*1.6,fz+4.0,5,1.05,900+i*7,[0.70,0.84,0.64]);
  }

  // (c) Dense Tai Hang REAR hillside tropical trees & natural rounded evergreen shrubs (108°/63°/18° — rooted on actual slope!)
  const interpZ=(pts,x)=>{
    if(x<=pts[0][0])return pts[0][1];
    for(let i=0;i<pts.length-1;i++){
      const [x0,z0]=pts[i],[x1,z1]=pts[i+1];
      if(x<=x1)return z0+(z1-z0)*((x-x0)/Math.max(1e-6,x1-x0));
    }
    return pts[pts.length-1][1];
  };
  const rearHillY=(x,z)=>{
    const zIn=interpZ(hillInner,x),zOut=interpZ(hillOuter,x);
    const t=Math.max(0,Math.min(1,(zIn-z)/Math.max(0.5,zIn-zOut)));
    return 5.2-t*(5.2-0.06);
  };
  const rearTrees=[
    [-150,-52,12.5,"feather",11.0],[-115,-46,12.8,"slim",10.8],[-104,-34,12.2,"feather",10.6],
    [-70,-16,12.4,"slim",10.8],[-26,-16,12.6,"feather",11.0],[20,-15,12.8,"slim",11.0],
    [68,-15,12.8,"feather",11.0],[118,-15,12.6,"slim",11.0]
  ];
  rearTrees.forEach(([x,z,h,kind,sp],i)=>{
    G.broadleaf(x,rearHillY(x,z)-0.45,z,h,{kind,spread:sp,base:0.26,seed:10+i});
  });
  // Natural rounded evergreen shrubs hugging the rear retaining wall & embankment (rooted on actual slope, <= 0.76 m cards!)
  for(let i=0;i<44;i++){
    const t=i/43;
    const sx=-154+t*308;
    const zIn=interpZ(hillInner,sx),zOut=interpZ(hillOuter,sx);
    const frac=0.14+(i%3)*0.22+rng()*0.10;
    const sz=zIn-(zIn-zOut)*frac;
    if(Math.hypot(sx+128.0,sz+60.5)<11.8)continue; // stay clear of circular hillside terrace
    const sy=rearHillY(sx,sz)-0.12;
    bushCluster(sx,sy,sz,3,0.68,120+i*5,[0.70,0.82,0.66]);
  }

  // (d) Curved podium deck landscaped garden trees & dense evergreen planter beds (y = 12.1 m, h <= 5.6 m -> top <= 17.7 m!)
  const podTrees=[
    [-112.0,19.8,Y.cylPodTop+0.50,5.6,"feather",5.2],[-115.5,6.2,Y.cylPodTop+0.50,5.4,"slim",4.8],
    [-98.5,29.5,Y.cylPodTop+0.50,5.0,"feather",4.6],[-24.2,11.8,Y.twPodTop+0.94,5.4,"feather",4.6]
  ];
  podTrees.forEach(([x,z,y,h,kind,sp],i)=>{
    G.broadleaf(x,y,z,h,{kind,spread:sp,base:0.32,seed:200+i});
  });
  for(const pl of planters){
    const nS=Math.max(5,Math.floor(pl.w/1.4));
    for(let k=0;k<nS;k++){
      const u=(k/(nS-1)-0.5)*(pl.w-1.4);
      const v=(rng()-0.5)*(pl.d-1.4);
      const px=pl.x+u*Math.cos(pl.a)+v*Math.sin(pl.a);
      const pz=pl.z-u*Math.sin(pl.a)+v*Math.cos(pl.a);
      G.clump(px,pl.y+0.54,pz,k%2===0?"box":"grass",0.72+rng()*0.05,{count:4,wide:1.0,seed:300+k*7});
    }
  }
  // Lush clipped evergreen shrubs in the terracotta Lai Tak Plaza promenade planters (11.jpg, 13.jpg!)
  potXs.forEach((px,i)=>{
    G.clump(px,6.05,23.18,i%2===0?"box":"grass",0.74,{count:4,wide:1.0,seed:550+i});
  });
  // ESTATE OFFICE WAIST-HIGH DENSE TRIMMED EVERGREEN SHRUB HEDGE inside its low tiled planter box (15.jpg!)
  for(let k=0;k<7;k++){
    G.clump(59.05+k*0.43,6.02,17.92,"box",0.72+(k%2)*0.04,{count:5,wide:1.0,tint:[0.70,0.84,0.68],seed:610+k});
  }
  // TSUEN WING LAU FOYER potted palm/plant visible behind glass doors (14.jpg!)
  G.clump(49.5,6.02,15.35,"pinnate",1.05,{count:5,tint:[0.72,0.88,0.66],seed:640});
  // LAI BUN KOK RESTAURANT pruned dark-green potted small tree at bottom-right of cultured stone wall (18.jpg — wide rounded crown, <= 0.72 m cards!)
  for(const [dx,dy,dz,sz,sd] of [
    [-0.26,0.06, 0.04,0.72,660],
    [ 0.26,0.08,-0.04,0.72,663],
    [ 0.00,0.02, 0.22,0.68,665],
    [ 0.00,0.42, 0.00,0.72,667]
  ]){
    G.clump(17.1+dx,6.04+dy,16.55+dz,"box",sz,{count:4,wide:1.0,tint:[0.58,0.74,0.54],seed:sd});
  }

  G.plant("estate_foliage");
  r.finish("roadside");

  return {
    setNight:(isNight)=>{
      beaconYellow.emissiveIntensity=isNight?1.50:0.55;
    }
  };
};
