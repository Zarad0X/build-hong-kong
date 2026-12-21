// 文武廟組群 · Man Mo Temple Compound (124–130 Hollywood Road, Sheung Wan, 1847–1862, Declared Monument)
// Local metres with coordinates=[114.1501036, 22.2839207], heading=-159.01°:
//   +Z faces 20.99° NNE onto Hollywood Road (front facade)
//   -Z faces 200.99° SSW uphill toward Bridges Street (rear)
//   -X faces 110.99° ESE (East: Man Mo Temple main block)
//   +X faces 290.99° WNW (West: Lit Shing Kung, Kung Sor, Virtue Court & Ladder Street)
// Footprints derived from OSM ways 1300658311, 1300658310, 1300658306, 1300658304, 1300658301-3 & HK LandsD Z20 topo.
window.buildManMoTemple=detail=>{
  const kit=window.makeLandmarkParts("man-mo-temple",detail);
  const {T,far,hk,pi,mat,metal,box,tube,beam,face,slab,tree,body,base,roof,ground,done}=kit;

  // Palette calibrated to 2011–2025 daylight reference photographs
  const plasterWhite=mat(0xe6e2d7,.86,.02);
  const plasterCream=mat(0xdcd6c6,.88,.02);
  const qingBrick=mat(0x707572,.88,.02);
  const granite=mat(0xb8b3a8,.84,.02);
  const graniteDark=mat(0x88847b,.86,.03);
  const tileGreen=mat(0x2a866a,.38,.06);
  const tileGreenBright=mat(0x3aa080,.32,.08);
  const tileRidge=mat(0x5e6c65,.60,.05);
  const slateRoof=mat(0x505a5e,.78,.10);
  const crimsonWood=mat(0x821e20,.56,.05);
  const darkWood=mat(0x3a261e,.72,.04);
  const goldLacquer=metal(0xcda040,.48);
  const brassMat=metal(0xb89044,.52);
  const bronzeDark=metal(0x3a372e,.38);
  const ironDark=metal(0x2b2f33,.34);
  const redIron=mat(0xa02224,.52,.14);
  const whiteIron=mat(0xdedcd2,.62,.10);
  const stonePlaque=mat(0x7f796e,.82,.02);
  const darkInterior=mat(0x1b1512,.94,.02);
  const tileFloor=mat(0x8a513e,.82,.02);
  const lanternGlow=mat(0xffc966,.35,0,{emissive:0xff9c2a,emissiveIntensity:1.15});
  const amberGlow=mat(0xffd27a,.40,0,{emissive:0xf29024,emissiveIntensity:.85});
  const redTagMat=mat(0xb62024,.68,.02);
  const asphalt=mat(0x464b50,.94,.01);
  const paveStone=mat(0x9a968c,.90,.01);
  const handrailBlack=metal(0x262a2e,.34);

  const FORE_Y=0.78;  // Level granite-paved temple forecourt terrace above Hollywood Road datum (y=0)
  const PORCH_Y=1.12; // Raised front porch & front hall / central courtyard floor
  const REAR_Y=1.64;  // Elevated rear main altar hall floor (a few steps higher per AMO)
  const vcNorm=Math.atan2(22.81,6.79); // Outward normal (+0.9585, +0.2852) pointing West-NW toward Ladder Street!

  const roofSpecs=[];

  // Helper: properly UV-mapped quad mesh for pitched roof slopes (ensures tileTex maps cleanly at ~1 tile rib / 0.25 m!)
  function uvSlopeQuad(parent,material,a,b,c,d,uScale,vScale){
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));
    geo.setAttribute("uv",new T.Float32BufferAttribute([0,0, uScale,0, uScale,vScale, 0,0, uScale,vScale, 0,vScale],2));
    geo.computeVertexNormals();
    material.side=T.DoubleSide;
    parent.add(new T.Mesh(geo,material));
  }

  // Helper: pitched Lingnan double-slope roof (ridge parallel to X axis) with crisp UV-mapped emerald ceramic tiles
  function pitchedRoof(x0,x1,zFront,zBack,yEave,yRidge,overX=.24,overZ=.42,roofMat=tileGreen,isSlate=false){
    const xl=x0-overX,xr=x1+overX,zf=zFront+overZ,zb=zBack-overZ,zm=(zFront+zBack)/2;
    const thick=.22;
    const wX=xr-xl,slopeLen=Math.hypot((zf-zb)/2,yRidge-yEave);
    const uRep=wX/3.8,vRep=slopeLen/3.2;
    roofSpecs.push({xl,xr,zf,zb,zm,yEave,yRidge,isSlate});
    // Front (+Z) & rear (-Z) UV-mapped tiled slopes
    uvSlopeQuad(roof,roofMat,[xl,yEave,zf],[xr,yEave,zf],[xr,yRidge,zm],[xl,yRidge,zm],uRep,vRep);
    uvSlopeQuad(roof,roofMat,[xr,yEave,zb],[xl,yEave,zb],[xl,yRidge,zm],[xr,yRidge,zm],uRep,vRep);
    // Underside dark timber soffit
    face(roof,darkWood,[xr,yEave-thick,zf],[xl,yEave-thick,zf],[xl,yRidge-thick,zm],[xr,yRidge-thick,zm]);
    face(roof,darkWood,[xl,yEave-thick,zb],[xr,yEave-thick,zb],[xr,yRidge-thick,zm],[xl,yRidge-thick,zm]);
    // Eave fascia edges & verge thickness
    face(roof,crimsonWood,[xl,yEave-thick,zf],[xr,yEave-thick,zf],[xr,yEave,zf],[xl,yEave,zf]);
    face(roof,crimsonWood,[xr,yEave-thick,zb],[xl,yEave-thick,zb],[xl,yEave,zb],[xr,yEave,zb]);
    face(roof,plasterWhite,[xl,yEave-thick,zf],[xl,yEave,zf],[xl,yRidge,zm],[xl,yRidge-thick,zm]);
    face(roof,plasterWhite,[xl,yRidge-thick,zm],[xl,yRidge,zm],[xl,yEave,zb],[xl,yEave-thick,zb]);
    face(roof,plasterWhite,[xr,yEave,zf],[xr,yEave-thick,zf],[xr,yRidge-thick,zm],[xr,yRidge,zm]);
    face(roof,plasterWhite,[xr,yRidge,zm],[xr,yRidge-thick,zm],[xr,yEave-thick,zb],[xr,yEave,zb]);
    // Ridge beam cap
    box(roof,tileRidge,(x0+x1)/2,yRidge+.08,zm,wX-.10,.26,.34);
  }

  // Helper: solid triangular gable infill wall between yBase and pitched roof peak (ridge parallel to X)
  function gableTriangle(x,zFront,zBack,yBase,yPeak,thick,wallMat=plasterWhite){
    const zm=(zFront+zBack)/2,hx=thick/2;
    for(const s of [-1,1]){
      const gx=x+s*hx;
      if(s>0) face(body,wallMat,[gx,yBase,zFront],[gx,yBase,zBack],[gx,yPeak,zm]);
      else    face(body,wallMat,[gx,yBase,zBack],[gx,yBase,zFront],[gx,yPeak,zm]);
    }
    face(roof,tileGreenBright,[x-hx-.05,yBase,zFront],[x+hx+.05,yBase,zFront],[x+hx+.05,yPeak+.16,zm],[x-hx-.05,yPeak+.16,zm]);
    face(roof,tileGreenBright,[x+hx+.05,yBase,zBack],[x-hx-.05,yBase,zBack],[x-hx-.05,yPeak+.16,zm],[x+hx+.05,yPeak+.16,zm]);
  }

  // =========================================================================
  // 1. STEPPED GRANITE FORECOURT PLATFORM & PERIMETER WALL (way/1300658301-3)
  // =========================================================================
  slab(base,granite,[
    [-15.40,16.85],[10.38,16.65],[11.35,13.90],[13.50,13.25],[14.60,10.75],
    [14.60,10.0],[-15.40,10.0]
  ],0,FORE_Y);
  for(let s=0;s<5;s++){
    const sy=0.12+(FORE_Y-0.12)*(5-s)/5;
    const sh=(FORE_Y-0.12)/5;
    const out=0.22+s*0.36;
    slab(base,granite,[
      [-15.45,16.85+out],[10.48+out*.55,16.65+out],[11.52+out*.85,13.95+out*.5],
      [13.65+out*.85,13.30+out*.35],[14.65+out*.6,11.15],[14.40,10.75],[-15.45,10.75]
    ],sy-sh,sh);
  }

  function wallSegment(x0,z0,x1,z1,hasOpenings=true,nBays=2){
    const len=Math.hypot(x1-x0,z1-z0),cx=(x0+x1)/2,cz=(z0+z1)/2;
    const ang=Math.atan2(z0-z1,x1-x0);
    box(base,plasterWhite,cx,FORE_Y+.30,cz,len,.60,.44,ang);
    box(base,graniteDark,cx,FORE_Y+.08,cz,len+.04,.16,.48,ang);
    box(base,plasterWhite,cx,FORE_Y+1.62,cz,len,.24,.46,ang);
    box(base,tileGreenBright,cx,FORE_Y+1.82,cz,len+.12,.20,.60,ang);
    if(hasOpenings){
      for(let i=0;i<=nBays;i++){
        const t=i/nBays;
        const px=x0+(x1-x0)*t,pz=z0+(z1-z0)*t;
        box(base,plasterWhite,px,FORE_Y+1.06,pz,.34,.92,.46,ang);
      }
    }else{
      box(base,plasterWhite,cx,FORE_Y+1.06,cz,len,.92,.42,ang);
    }
  }
  wallSegment(-15.25,16.58,-9.85,16.58,true,2);
  wallSegment(-15.25,11.02,-15.25,16.58,false,1);
  wallSegment(-6.65,16.56,2.05,16.52,true,4);
  wallSegment(5.30,16.48,10.25,16.35,true,2);
  wallSegment(10.25,16.35,11.16,13.69,true,1);
  wallSegment(11.16,13.69,13.29,13.05,true,1);
  wallSegment(13.29,13.05,14.30,10.80,false,1);

  for(const px of [-9.45,-7.05,2.45,4.90]){
    box(base,granite,px,FORE_Y+.14,16.58,.90,.28,.90);
    box(base,plasterWhite,px,FORE_Y+1.22,16.58,.78,1.92,.78);
    box(base,plasterCream,px,FORE_Y+2.24,16.58,.88,.14,.88);
    if(far){
      box(base,tileGreenBright,px,FORE_Y+2.52,16.58,1.02,.44,1.02);
      tube(base,tileGreenBright,px,FORE_Y+2.96,16.58,.12,.42,.08);
    }
  }

  // Forecourt Red-Brick Joss / Incense Shrine Pavilion at way/1300658304 (x ≈ -0.35, z ≈ 14.75, ref 21_compound_2014.jpg)
  box(base,granite,-0.35,FORE_Y+.14,14.75,2.68,.28,2.38);
  box(base,crimsonWood,-0.35,FORE_Y+1.45,14.75,2.46,2.36,2.16);
  box(base,goldLacquer,-0.35,FORE_Y+2.24,15.84,1.90,.12,.06);
  box(base,goldLacquer,-0.35,FORE_Y+.72,15.84,1.90,.12,.06);
  box(base,tileRidge,-0.35,FORE_Y+2.76,14.75,2.76,.28,2.48);
  box(base,tileGreenBright,-0.35,FORE_Y+3.06,14.75,2.30,.36,2.04);

  // =========================================================================
  // 2. BLOCK 1 (EAST / LEFT): 文武廟 MAN MO TEMPLE (way/1300658311)
  // =========================================================================
  box(base,granite,-8.24,PORCH_Y/2,4.30,14.02,PORCH_Y,13.50);
  box(base,granite,-8.24,FORE_Y+.09,11.24,13.80,.18,.48);
  box(base,granite,-8.24,FORE_Y+.26,10.92,13.80,.18,.44);
  box(base,granite,-8.62,REAR_Y/2,-8.02,14.68,REAR_Y,11.04);
  box(base,granite,-8.24,PORCH_Y+.17,-2.28,5.80,.34,.52);
  box(base,granite,-8.24,PORCH_Y+.36,-2.52,5.80,.34,.44);
  box(base,tileFloor,-8.24,PORCH_Y+.02,2.20,12.60,.04,10.20);

  // Outer east & west brick/plaster side walls (Front Hall Z=2.24..11.02 + enclosed east courtyard perimeter wall Z=-2.5..2.24!)
  for(const sx of [-15.05,-1.42]){
    box(body,granite,sx,PORCH_Y+.45,6.63,.44,.90,8.78);
    box(body,qingBrick,sx,PORCH_Y+2.00,6.63,.42,2.20,8.78);
    box(body,plasterWhite,sx,PORCH_Y+3.75,6.63,.42,1.40,8.78);
  }
  // Enclose east side courtyard service lightwell cleanly so no exposed floor notch on -X side!
  box(body,granite,-15.35,PORCH_Y+.45,-0.13,.46,.90,4.90);
  box(body,qingBrick,-15.35,PORCH_Y+1.85,-0.13,.44,2.00,4.90);
  box(body,plasterWhite,-15.35,PORCH_Y+3.35,-0.13,.44,1.10,4.90);
  box(roof,tileGreenBright,-15.35,PORCH_Y+4.00,-0.13,.66,.22,5.00);

  // Flanking Granite Drum Platforms (石鼓台) under Man Mo front portico side bays
  for(const [dx,dw] of [[-13.75,2.40],[-2.75,2.40]]){
    box(body,granite,dx,PORCH_Y+.72,10.10,dw,1.44,1.80);
    box(body,graniteDark,dx,PORCH_Y+1.48,10.10,dw+.08,.10,1.88);
    box(body,plasterWhite,dx,PORCH_Y+2.95,10.05,dw-.20,2.85,1.65);
  }
  // Two Granite Front Portico Columns supporting crimson main eaves beam
  for(const cx of [-11.35,-5.15]){
    box(body,granite,cx,PORCH_Y+.18,10.58,.52,.36,.52);
    tube(body,granite,cx,PORCH_Y+2.10,10.58,.21,3.62);
  }
  box(body,crimsonWood,-8.24,5.02,10.58,13.60,.36,.36);
  box(body,crimsonWood,-8.24,4.58,10.58,13.40,.22,.28);

  // Recessed Main Front Wall at Z = 9.32 with TRUE OPEN GRANITE DOORWAY (X in [-9.40 .. -7.08], Y in [PORCH_Y .. 3.40])!
  box(body,granite,-11.20,PORCH_Y+.55,9.32,3.60,1.10,.42);
  box(body,plasterWhite,-11.20,PORCH_Y+2.64,9.32,3.60,3.10,.40);
  box(body,granite,-5.28,PORCH_Y+.55,9.32,3.60,1.10,.42);
  box(body,plasterWhite,-5.28,PORCH_Y+2.64,9.32,3.60,3.10,.40);
  box(body,plasterWhite,-8.24,4.38,9.32,2.40,1.98,.40);
  box(body,graniteDark,-9.42,2.24,9.36,.26,2.28,.48);
  box(body,graniteDark,-7.06,2.24,9.36,.26,2.28,.48);
  box(body,graniteDark,-8.24,3.44,9.36,2.62,.24,.50);
  box(body,graniteDark,-8.24,PORCH_Y+.08,9.36,2.40,.16,.44);

  // Front Hall Pitched Emerald-Green Glazed Ceramic Roof (calibrated ~27° Lingnan pitch: eave 5.15, ridge 7.65)
  pitchedRoof(-15.05,-1.42,11.02,2.24,5.15,7.65,.18,.42,tileGreen);
  if(far){
    gableTriangle(-15.05,11.02,2.24,5.15,7.95,.42);
    gableTriangle(-1.42,11.02,2.24,5.15,7.95,.42);
    box(roof,tileRidge,-8.24,8.18,6.63,13.2,.82,.34);
  }

  // 2C. Central Covered Courtyard (天井, Z in [-2.50 .. +2.24])
  for(const [sx,sw] of [[-12.25,1.65],[-4.20,1.65]]){
    box(body,qingBrick,sx,PORCH_Y+1.65,-0.13,sw,3.30,4.74);
    box(roof,tileGreenBright,sx,4.78,-0.13,sw+.45,.34,4.90);
    box(roof,tileGreenBright,sx,4.96,-0.13,sw+.15,.20,4.90);
  }
  // Open Double-Eaved Hip-and-Gable Courtyard Pavilion Roof (重檐歇山頂)
  box(roof,tileGreenBright,-8.24,5.94,2.10,8.20,.26,1.35);
  box(roof,tileGreenBright,-8.24,5.94,-2.35,8.20,.26,1.35);
  box(roof,tileGreenBright,-11.75,5.94,-0.13,1.45,.26,5.20);
  box(roof,tileGreenBright,-4.75,5.94,-0.13,1.45,.26,5.20);
  for(const cx of [-11.0,-8.24,-5.48])for(const cz of [-1.95,1.70]){
    box(body,crimsonWood,cx,6.88,cz,.24,1.80,.24);
  }
  box(body,crimsonWood,-8.24,7.72,1.70,5.80,.24,.24);
  box(body,crimsonWood,-8.24,7.72,-1.95,5.80,.24,.24);
  box(body,crimsonWood,-11.0,7.72,-0.13,.24,.24,3.85);
  box(body,crimsonWood,-5.48,7.72,-0.13,.24,.24,3.85);
  pitchedRoof(-11.20,-5.28,2.05,-2.30,7.72,10.22,.45,.48,tileGreen);
  gableTriangle(-11.20,1.95,-2.20,7.72,10.18,.28,plasterWhite);
  gableTriangle(-5.28,1.95,-2.20,7.72,10.18,.28,plasterWhite);
  beam(roof,crimsonWood,[-11.35,7.76,2.10],[-11.35,10.22,-0.13],.14,.18);
  beam(roof,crimsonWood,[-11.35,7.76,-2.35],[-11.35,10.22,-0.13],.14,.18);
  beam(roof,crimsonWood,[-5.13,7.76,2.10],[-5.13,10.22,-0.13],.14,.18);
  beam(roof,crimsonWood,[-5.13,7.76,-2.35],[-5.13,10.22,-0.13],.14,.18);

  // 2D. Rear Main Altar Hall (後殿, Z in [-13.54 .. -2.50], X in [-15.96 .. -1.27])
  for(const sx of [-15.76,-1.46]){
    box(body,granite,sx,REAR_Y+.45,-8.02,.46,.90,11.04);
    box(body,qingBrick,sx,REAR_Y+2.05,-8.02,.44,2.30,11.04);
    box(body,plasterWhite,sx,REAR_Y+3.72,-8.02,.44,1.20,11.04);
  }
  box(body,granite,-8.62,REAR_Y+.55,-13.40,14.68,1.10,.46);
  box(body,qingBrick,-8.62,REAR_Y+2.25,-13.40,14.68,2.40,.44);
  box(body,plasterWhite,-8.62,REAR_Y+3.88,-13.40,14.68,1.10,.44);
  box(body,graniteDark,-8.62,REAR_Y+3.35,-13.62,14.76,.14,.10);
  for(const vx of [-13.4,-10.2,-7.0,-3.8]){
    box(body,graniteDark,vx,REAR_Y+3.00,-13.60,1.28,.72,.12);
    box(body,darkInterior,vx,REAR_Y+3.00,-13.64,1.10,.54,.08);
  }
  pitchedRoof(-15.76,-1.46,-2.50,-13.54,5.75,8.75,.18,.42,tileGreen);
  if(far){
    gableTriangle(-15.76,-2.50,-13.54,5.75,9.10,.46);
    gableTriangle(-1.46,-2.50,-13.54,5.75,9.10,.46);
    box(roof,tileRidge,-8.62,9.28,-8.02,13.8,.86,.36);
  }

  // =========================================================================
  // 3. NARROW INTERNAL ALLEYS: 步月 (Alley 1) & 履中 (Alley 2)
  // =========================================================================
  box(body,plasterWhite,-1.08,PORCH_Y+1.15,10.88,.34,2.30,.36);
  box(body,plasterWhite,0.32,PORCH_Y+1.15,10.88,.34,2.30,.36);
  box(body,plasterWhite,-0.38,4.35,10.88,1.74,2.20,.36);
  box(body,graniteDark,-0.38,4.45,11.02,1.22,.72,.14);
  box(roof,tileGreenBright,-0.38,3.92,11.24,1.76,.22,.56);
  box(roof,tileRidge,-0.38,5.52,10.88,1.80,.28,.44);
  box(base,granite,-0.38,FORE_Y/2,7.0,1.74,FORE_Y,8.0);
  box(body,qingBrick,-0.38,PORCH_Y+1.40,3.10,1.74,3.40,.32);

  box(body,plasterWhite,7.31,4.28,10.82,.96,2.10,.34);
  box(body,plasterWhite,6.92,PORCH_Y+1.10,10.82,.20,2.20,.34);
  box(body,plasterWhite,7.70,PORCH_Y+1.10,10.82,.20,2.20,.34);
  box(roof,tileGreenBright,7.31,3.80,11.16,.98,.20,.48);
  box(roof,tileRidge,7.31,5.38,10.82,1.02,.24,.40);
  box(body,qingBrick,7.31,PORCH_Y+1.40,4.20,.96,3.40,.30);

  // =========================================================================
  // 4. BLOCK 2 (MIDDLE): 列聖宮 LIT SHING KUNG (way/1300658310)
  // =========================================================================
  box(base,granite,3.52,PORCH_Y/2,-1.65,6.40,PORCH_Y,25.30);
  box(base,granite,3.62,FORE_Y+.16,11.18,6.20,.32,.56);
  for(const sx of [0.66,6.54]){
    box(body,granite,sx,PORCH_Y+.45,-1.65,.38,.90,25.30);
    box(body,qingBrick,sx,PORCH_Y+1.95,-1.65,.36,2.10,25.30);
    box(body,plasterWhite,sx,PORCH_Y+3.60,-1.65,.36,1.35,25.30);
  }
  // Recessed Front Wall at Z = 9.45 with TRUE OPEN PORTAL (X in [2.62 .. 4.62])
  box(body,plasterWhite,1.68,PORCH_Y+2.00,9.45,1.92,4.02,.36);
  box(body,plasterWhite,5.56,PORCH_Y+2.00,9.45,1.92,4.02,.36);
  box(body,plasterWhite,3.62,4.24,9.45,2.04,1.96,.36);
  box(body,crimsonWood,2.62,2.18,9.50,.18,2.18,.42);
  box(body,crimsonWood,4.62,2.18,9.50,.18,2.18,.42);
  box(body,crimsonWood,3.62,3.28,9.50,2.18,.20,.44);
  box(body,crimsonWood,3.62,4.96,10.62,6.20,.32,.32);
  box(body,tileGreenBright,0.78,4.35,10.76,.36,1.28,.42);
  box(body,tileGreenBright,6.46,4.35,10.76,.36,1.28,.42);
  box(body,crimsonWood,3.62,PORCH_Y+1.65,4.15,5.60,3.30,.32);
  box(body,goldLacquer,3.62,PORCH_Y+1.80,4.34,2.80,1.95,.08);
  box(body,granite,3.20,PORCH_Y+.55,-14.22,6.40,1.10,.42);
  box(body,qingBrick,3.20,PORCH_Y+2.35,-14.22,6.40,2.50,.40);
  box(body,plasterWhite,3.20,PORCH_Y+4.15,-14.22,6.40,1.20,.40);

  pitchedRoof(0.66,6.56,10.95,2.90,4.96,7.08,.16,.40,tileGreen);
  gableTriangle(0.66,10.95,2.90,4.96,7.22,.36);
  gableTriangle(6.56,10.95,2.90,4.96,7.22,.36);
  pitchedRoof(0.55,6.42,2.90,-6.55,5.15,6.92,.14,.18,slateRoof,true);
  gableTriangle(0.55,2.90,-6.55,5.15,7.04,.34);
  gableTriangle(6.42,2.90,-6.55,5.15,7.04,.34);
  pitchedRoof(0.32,6.18,-6.55,-14.30,5.52,7.92,.16,.38,tileGreen);
  gableTriangle(0.32,-6.55,-14.30,5.52,8.06,.36);
  gableTriangle(6.18,-6.55,-14.30,5.52,8.06,.36);
  if(far){
    box(roof,tileRidge,3.62,7.52,6.92,5.6,.68,.32);
    box(roof,tileRidge,3.25,8.36,-10.35,5.6,.68,.32);
  }

  // =========================================================================
  // 5. BLOCK 3 (WEST / RIGHT): 公所 KUNG SOR (1862) & 善德宮 VIRTUE COURT (1994)
  // =========================================================================
  box(base,granite,10.95,PORCH_Y/2,7.35,6.52,PORCH_Y,7.25);
  box(base,granite,10.95,FORE_Y+.16,11.15,6.30,.32,.52);
  for(const sx of [7.96,14.08]){
    box(body,granite,sx,PORCH_Y+.45,7.35,.38,.90,7.25);
    box(body,qingBrick,sx,PORCH_Y+1.95,7.35,.36,2.10,7.25);
    box(body,plasterWhite,sx,PORCH_Y+3.60,7.35,.36,1.35,7.25);
  }
  box(body,plasterWhite,9.00,PORCH_Y+2.00,9.52,2.04,4.02,.36);
  box(body,plasterWhite,12.96,PORCH_Y+2.00,9.52,2.08,4.02,.36);
  box(body,plasterWhite,10.95,4.22,9.52,1.94,1.94,.36);
  box(body,graniteDark,9.98,2.18,9.58,.24,2.20,.44);
  box(body,graniteDark,11.92,2.18,9.58,.24,2.20,.44);
  box(body,graniteDark,10.95,3.30,9.58,2.18,.24,.46);
  box(body,crimsonWood,10.95,4.90,10.65,6.20,.30,.30);
  box(body,tileGreenBright,8.12,4.32,10.75,.36,1.22,.40);
  box(body,tileGreenBright,13.94,4.32,10.75,.36,1.22,.40);
  box(body,plasterCream,10.95,PORCH_Y+1.95,4.10,5.90,3.90,.32);
  pitchedRoof(7.96,14.08,10.95,3.74,4.94,7.22,.16,.40,tileGreen);
  gableTriangle(7.96,10.95,3.74,4.94,7.36,.36);
  gableTriangle(14.08,10.95,3.74,4.94,7.36,.36);
  if(far) box(roof,tileGreenBright,10.95,7.68,7.35,5.6,.68,.32);

  // 5B. Rear Wing — 善德宮 Virtue Court (wedged diagonally along Ladder Street, ref 12_roofs_2011.jpg & 13_virtue_court_2017.jpg!)
  const vcBasePoly=[
    [6.82,3.75],[15.80,3.75],[19.10,-5.69],[21.09,-12.01],[6.45,-11.59]
  ];
  slab(body,granite,vcBasePoly,0,1.45);
  slab(body,plasterWhite,vcBasePoly,1.45,4.55);
  // Full coverage emerald-green tiled pitched roofs across Virtue Court (cleanly inside diagonal Ladder Street parapet!)
  pitchedRoof(6.80,15.40,3.75,-5.20,5.95,7.48,.16,.24,tileGreen);
  pitchedRoof(6.55,17.90,-5.20,-11.65,6.15,8.12,.16,.24,tileGreen);

  // Cascading Stepped White-and-Green-Tiled West Wall climbing Ladder Street (4 dramatic tiers per 12_roofs_2011.jpg!)
  const snV=Math.sin(vcNorm),cnV=Math.cos(vcNorm);
  const tiers=[
    {t0:.30,t1:.48,yTop:5.45},
    {t0:.48,t1:.66,yTop:6.35},
    {t0:.66,t1:.83,yTop:7.25},
    {t0:.83,t1:1.00,yTop:8.25},
  ];
  const tierSpecs=[];
  for(const tr of tiers){
    const x0=14.30+(21.09-14.30)*tr.t0,z0=10.80+(-12.01-10.80)*tr.t0;
    const x1=14.30+(21.09-14.30)*tr.t1,z1=10.80+(-12.01-10.80)*tr.t1;
    const len=Math.hypot(x1-x0,z1-z0),mx=(x0+x1)/2,mz=(z0+z1)/2;
    const ang=Math.atan2(z0-z1,x1-x0);
    box(body,plasterWhite,mx,tr.yTop/2,mz,len+.08,tr.yTop,.52,ang);
    // Stepped end pier shoulder cap (white coping gablet between steps per 12_roofs_2011.jpg)
    box(body,plasterWhite,x0,tr.yTop+.04,z0,.28,.96,.78,ang);
    // Sloped emerald-green glazed ceramic barrel-tile eave awning cascading outward toward Ladder Street!
    const eaveInX0=x0-.12*snV,eaveInZ0=z0-.12*cnV,eaveInX1=x1-.12*snV,eaveInZ1=z1-.12*cnV;
    const eaveOutX0=x0+.68*snV,eaveOutZ0=z0+.68*cnV,eaveOutX1=x1+.68*snV,eaveOutZ1=z1+.68*cnV;
    const yHi=tr.yTop+.46,yLo=tr.yTop-.02;
    uvSlopeQuad(roof,tileGreen,[eaveOutX0,yLo,eaveOutZ0],[eaveOutX1,yLo,eaveOutZ1],[eaveInX1,yHi,eaveInZ1],[eaveInX0,yHi,eaveInZ0],len/2.8,.45);
    face(roof,plasterWhite,[eaveOutX0,yLo-.12,eaveOutZ0],[eaveOutX1,yLo-.12,eaveOutZ1],[eaveOutX1,yLo,eaveOutZ1],[eaveOutX0,yLo,eaveOutZ0]);
    tierSpecs.push({eaveInX0,eaveInZ0,eaveInX1,eaveInZ1,eaveOutX0,eaveOutZ0,eaveOutX1,eaveOutZ1,yHi,yLo,len});
  }

  // Granite-Framed Recessed Side Doorway of 善德宮 proud on Ladder Street wall (at t=0.40: x=17.02, z=1.68, ref 13_virtue_court_2017.jpg)
  const dX=17.02,dZ=1.68,dU_x=Math.cos(vcNorm),dU_z=-Math.sin(vcNorm);
  for(const s of [-1,1]){
    box(body,granite,dX+s*.92*dU_x+.42*snV,2.15,dZ+s*.92*dU_z+.42*cnV,.34,2.60,.52,vcNorm);
  }
  box(body,granite,dX+.42*snV,3.52,dZ+.42*cnV,2.18,.34,.56,vcNorm);
  // Recessed corrugated shutter door tucked cleanly inside granite surround
  box(body,mat(0x7c7a74,.62,.36),dX+.28*snV,2.12,dZ+.28*cnV,1.52,2.42,.10,vcNorm);
  // Subtle dark grey vertical shutter ribs visible in 13_virtue_court_2017.jpg
  if(!far){
    for(let r=0;r<10;r++) box(body,graniteDark,dX+.34*snV,1.05+r*.23,dZ+.34*cnV,1.46,.035,.04,vcNorm);
  }

  // Signature Virtue Court Clerestory Lantern Tower (ref 12_roofs_2011.jpg & 13_virtue_court_2017.jpg)
  const ltGrp=new T.Group();
  ltGrp.position.set(14.55,6.20,-3.45);
  ltGrp.rotation.y=vcNorm-pi/2; // +X faces directly out toward Ladder Street!
  const lw=2.80,ld=2.75,wallH=2.55,lh=1.82;
  // White plastered lantern tower body (y = 0 .. wallH)
  const ltBody=new T.Mesh(new T.BoxGeometry(lw*2,wallH,ld*2),plasterWhite);
  ltBody.position.set(0,wallH/2,0);ltGrp.add(ltBody);
  // Clerestory horizontal window strip on north side (+Z in local ltGrp, facing Square St / Hollywood Rd per 13_virtue_court_2017.jpg!)
  const ltWin=new T.Mesh(new T.BoxGeometry(3.8,.52,.16),darkInterior);
  ltWin.position.set(0,1.65,ld+.02);ltGrp.add(ltWin);
  // White gable triangles on +X (Ladder Street face!) & -X sides of clerestory lantern (y = wallH .. wallH+lh)
  const gbPos=new Float32Array([
    lw,wallH,ld, lw,wallH,-ld, lw,wallH+lh,0,
    -lw,wallH,-ld, -lw,wallH,ld, -lw,wallH+lh,0,
  ]);
  const gbGeo=new T.BufferGeometry();
  gbGeo.setAttribute("position",new T.BufferAttribute(gbPos,3));gbGeo.computeVertexNormals();
  const gbMat=plasterWhite.clone();gbMat.side=T.DoubleSide;
  ltGrp.add(new T.Mesh(gbGeo,gbMat));
  // UV-mapped emerald-green glazed ceramic pitched roof over clerestory lantern!
  const rW=lw+.32,rD=ld+.34;
  uvSlopeQuad(ltGrp,tileGreen,[-rW,wallH,rD],[rW,wallH,rD],[rW,wallH+lh,0],[-rW,wallH+lh,0],1.6,1.2);
  uvSlopeQuad(ltGrp,tileGreen,[rW,wallH,-rD],[-rW,wallH,-rD],[-rW,wallH+lh,0],[rW,wallH+lh,0],1.6,1.2);
  // Green glazed ridge beam + upturned ridge-end scroll finials on clerestory tower
  const ltRidge=new T.Mesh(new T.BoxGeometry(rW*2+.16,.28,.30),tileGreenBright);
  ltRidge.position.set(0,wallH+lh+.08,0);ltGrp.add(ltRidge);
  for(const s of [-1,1]){
    const fin=new T.Mesh(new T.BoxGeometry(.26,.54,.24),tileGreenBright);
    fin.position.set(s*(rW-.14),wallH+lh+.28,0);ltGrp.add(fin);
  }
  roof.add(ltGrp);

  // =========================================================================
  // 6. STREETSCAPE CONTEXT IN SCENERY GROUP (man-mo-temple_ground — non-clickable)
  // =========================================================================
  slab(ground,paveStone,[
    [-22.5,22.5],[14.0,22.5],[21.5,5.5],[26.5,-14.0],[20.0,-15.5],[-18.0,-15.5],[-18.0,18.0]
  ],-.08,.20);
  slab(ground,asphalt,[
    [-23.5,21.4],[13.5,22.0],[16.0,29.8],[-23.5,28.8]
  ],-.06,.06);
  beam(ground,granite,[-22.8,.08,21.35],[12.8,.08,21.90],.26,.22);
  slab(ground,asphalt,[
    [10.2,22.4],[14.4,23.2],[20.8,5.8],[16.8,5.0]
  ],0,.12);

  // Historic Granite Steps of Ladder Street (樓梯街) climbing uphill beside Virtue Court (ref 14_ladder_street_2008.jpg!)
  const N_STEPS=28;
  const stX0=18.2,stZ0=5.2,stX1=24.6,stZ1=-13.2;
  const stAng=Math.atan2(stZ0-stZ1,stX1-stX0)+pi/2;
  const rOffX=Math.cos(stAng),rOffZ=-Math.sin(stAng);
  for(let i=0;i<N_STEPS;i++){
    const tm=(i+.5)/N_STEPS;
    const sx=stX0+(stX1-stX0)*tm,sz=stZ0+(stZ1-stZ0)*tm;
    const sy=0.22+5.48*tm;
    box(ground,granite,sx,sy/2,sz,4.80,sy,.74,stAng);
    if(!far) box(ground,graniteDark,sx,sy+.02,sz,4.82,.04,.10,stAng);
  }
  // Moulded dressed-granite retaining coping cheek along outer west flank of Ladder Street steps
  beam(ground,graniteDark,[stX0+2.38*rOffX,.42,stZ0+2.38*rOffZ],[stX1+2.38*rOffX,5.92,stZ1+2.38*rOffZ],.28,.34);
  for(const lateral of [0,2.15]){
    const rx0=stX0+lateral*rOffX,rz0=stZ0+lateral*rOffZ;
    const rx1=stX1+lateral*rOffX,rz1=stZ1+lateral*rOffZ;
    beam(ground,handrailBlack,[rx0,1.22,rz0],[rx1,6.65,rz1],.065,.065);
    beam(ground,handrailBlack,[rx0,0.85,rz0],[rx1,6.28,rz1],.04,.04);
    for(let p=0;p<=7;p++){
      const t=p/7;
      const px=rx0+(rx1-rx0)*t,pz=rz0+(rz1-rz0)*t,py=0.22+5.48*t;
      tube(ground,handrailBlack,px,py+.52,pz,.032,1.04);
    }
  }

  // Mature Banyan / Chinese Fig Trees firmly grounded in granite tree planters at y = 0.0 (ZERO floating trunks!)
  const soilMat=mat(0x4a4638,.96,.01);
  for(const [tx,tz,th] of [[-1.6,-15.0,9.4],[17.8,-13.6,8.4],[-16.8,-13.6,8.6]]){
    box(ground,granite,tx,.42,tz,2.2,.84,2.2);
    box(ground,soilMat,tx,.85,tz,1.9,.08,1.9);
    tree(ground,tx,.82,tz,th);
  }

  // =========================================================================
  // 7. ATTACH CLOSE-DETAIL MODULE (ONLY in mapExterior & viewer — NEVER in distant "map"!)
  // =========================================================================
  const fine=far?null:window.manMoTempleDetails(kit,{
    FORE_Y,PORCH_Y,REAR_Y,vcNorm,
    plasterWhite,plasterCream,qingBrick,granite,graniteDark,tileGreen,tileGreenBright,tileRidge,
    crimsonWood,darkWood,goldLacquer,brassMat,bronzeDark,ironDark,redIron,whiteIron,
    stonePlaque,darkInterior,lanternGlow,amberGlow,redTagMat,asphalt,paveStone,roofSpecs,tierSpecs
  });

  // =========================================================================
  // 8. VIEWER CAMERA ANGLES & NIGHT/COURTYARD LIGHTING SWITCHING
  // =========================================================================
  const views={
    orbit:{theta:-.52,phi:1.02,target:[0.8,3.6,1.2],span:25,frameWidth:44,mobile:{span:34,frameWidth:48}},
    front:{theta:-.08,phi:1.45,target:[-0.5,4.2,11.0],distance:29,fieldOfView:44,mobile:{distance:37,fieldOfView:48}},
    portal:{theta:-.14,phi:1.48,target:[-8.2,3.4,11.2],distance:13.2,fieldOfView:44,mobile:{distance:17,fieldOfView:48}},
    halls:{theta:.20,phi:1.46,target:[6.8,3.8,11.2],distance:16.2,fieldOfView:46,mobile:{distance:21,fieldOfView:50}},
    ladder:{theta:1.25,phi:1.30,target:[16.2,4.8,-1.8],distance:21.5,fieldOfView:46,mobile:{distance:27,fieldOfView:50}},
    roofs:{theta:-.58,phi:.86,target:[-2.2,6.2,1.2],span:21,frameWidth:36,mobile:{span:28,frameWidth:42}},
    courtyard:{theta:.10,phi:1.54,target:[-8.24,3.1,-3.8],distance:7.2,fieldOfView:62,mobile:{distance:7.6,fieldOfView:66}},
    rear:{theta:2.82,phi:1.18,target:[0.5,4.5,-6.5],span:24,frameWidth:42,mobile:{span:32,frameWidth:46}},
    night:{theta:-.26,phi:1.40,target:[-2.5,3.8,11.0],distance:25,fieldOfView:45,lightScale:[0.30,0.27,0.38],exposure:0.96,mobile:{distance:33,fieldOfView:48}}
  };

  const root=done(views);
  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    const isInner=id==="courtyard";
    lanternGlow.emissiveIntensity=isNight?2.6:(isInner?1.65:1.15);
    amberGlow.emissiveIntensity=isNight?2.0:(isInner?1.25:0.85);
    if(hk.strength) hk.strength.value=isNight?0.15:1.0;
  };
  return root;
};
