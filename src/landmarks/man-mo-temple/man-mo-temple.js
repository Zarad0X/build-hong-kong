// 文武廟組群 · Man Mo Temple Compound (124–130 Hollywood Road, Sheung Wan, 1847–1862, Declared Monument)
// Local metres with coordinates=[114.1501036, 22.2839207], heading=-159.01°:
//   +Z faces 20.99° NNE onto Hollywood Road (front facade, gentle East-to-West downward slope)
//   -Z faces 200.99° SSW uphill toward Bridges Street (rear hillside)
//   -X faces 110.99° ESE (East: Man Mo Temple main block + left forecourt incinerator pavilion)
//   +X faces 290.99° WNW (West: Lit Shing Kung, Kung Sor, Shin Tak Kung & Ladder Street)
// Footprints derived from OSM ways 1300658311, 1300658310, 1300658306, 1300658301-3 & HK LandsD Z20 topo.
window.buildManMoTemple=detail=>{
  const kit=window.makeLandmarkParts("man-mo-temple",detail);
  const {T,far,hk,pi,mat,metal,glass,box,tube,beam,face,slab,body,base,roof,ground,done}=kit;

  // Palette calibrated to 2020–2026 daylight & dim smoky interior reference photographs:
  // Neutral charcoal-silver Cantonese Qing grey brick, warm mottled grey-brown HK granite,
  // muted dusty dark blue-green/teal-jade glazed ceramic barrel tiles, weathered warm-cream
  // roughcast plaster (forecourt & Shin Tak Kung), and century-soot-darkened temple interior.
  const qingBrick=mat(0x585c5e,.91,.02);
  const interiorBrick=mat(0x1e1b19,.95,.01);
  const gableCoping=mat(0x828078,.88,.02);
  // Warm aged Hong Kong beige-yellow plaster (ref 25_manmo_2025_09.jpg — never glaring bright white on dark map!)
  const forecourtStucco=mat(far?0xa4977b:0xcbc0a4,.95,.01);
  const virtueStucco=mat(far?0xa6a092:0xc8c2b2,.91,.01);
  const limeMortar=mat(far?0xb2aa96:0xd4cbb5,.92,.01);
  const granite=mat(far?0x676156:0x8e8678,.87,.02);
  const graniteDark=mat(far?0x3a4046:0x665f54,.89,.02);
  const graniteStep=mat(far?0x48443d:0x645d52,.90,.02);
  const graniteMonolith=mat(far?0x847e73:0xaea79a,.85,.02);
  const forecourtPaving=mat(far?0x585247:0x766958,.90,.02);
  // Strict two-tone weathered green roof tiles (ref 25_manmo_2025_09.jpg & 26_manmo_2026_06.jpg):
  // Main hall roofs = desaturated weathered blue-green / teal (#2b5c5b);
  // Forecourt wall coping & gate pier caps = distinctly lighter weathered grass-green (#4d835b)!
  const tileGreen=mat(0x285858,.48,.06);
  const tileGreenBright=mat(0x346968,.46,.06);
  const wallTileGreen=mat(0x497e58,.46,.06);
  const wallTileBright=mat(0x5a9168,.44,.06);
  const tileRidge=mat(0x474a48,.70,.04);
  const slateRoof=mat(0x434a4e,.82,.08);
  const crimsonWood=mat(0x5c1315,.64,.05);
  const darkWood=mat(0x18100c,.90,.02);
  const goldLacquer=metal(0xb88b34,.42);
  const brassMat=metal(0x8a6d36,.44);
  const bronzeDark=metal(0x2e2920,.38);
  const ironDark=metal(0x242729,.38);
  const redIron=mat(0x7c181b,.54,.18);
  const whiteIron=mat(0xd0cec0,.60,.14);
  const stonePlaque=mat(0x635e56,.86,.02);
  const darkInterior=mat(0x100d0b,.96,.01);
  const tileFloor=mat(0x4c2d22,.89,.02);
  const courtyardFloor=mat(0x4a443b,.91,.02);
  const lanternGlow=mat(0xffba42,.35,0,{emissive:0xff8814,emissiveIntensity:1.45});
  const amberGlow=mat(0xff9c2c,.40,0,{emissive:0xee6410,emissiveIntensity:1.25});
  const redTagMat=mat(0xb81924,.72,.02);
  const asphalt=mat(0x2b3035,.94,.01);
  const ladderAsphalt=mat(0x2a2f34,.94,.01);
  const roadKerbMat=mat(0x6f685e,.88,.02);
  const paveStone=mat(0x746c60,.90,.01);
  const handrailBlack=metal(0x202326,.36);
  const windowGlass=glass("win",0x1d2c2d,.58,14,1.2);

  const FORE_Y=0.72;  // Level granite-paved temple forecourt terrace above Ladder Street corner datum (y=0)
  const PORCH_Y=1.12; // Raised front porch & front hall / central courtyard floor
  const REAR_Y=1.64;  // Elevated rear main altar hall floor
  const vcNorm=Math.atan2(22.81,6.79); // Outward normal (+0.9585, +0.2852) pointing West-NW down Square Street

  // Authentic gentle East (-X) to West (+X) downward slope of Hollywood Road (ref 03.jpg, 05.jpg, 25.jpg):
  // ~0.44 m at east edge (1–2 low steps at Man Mo) sloping smoothly to 0.00 m at Ladder Street corner (4 steps)!
  const roadY=x=>Math.max(0,Math.min(0.46,0.44*(13.0-x)/28.0));

  const roofSpecs=[];
  const hipSpecs=[];
  const wallCopingSpecs=[];

  // Helper: sloped extruded ground slab (top follows yFn(x, z), solid skirt down to bottomY, zero gaps!)
  function slopedSlab(parent,material,poly,yFn,bottomY=-0.10){
    const pts=poly.map(([x,z])=>new T.Vector2(x,z));
    const high=poly.map(([x,z])=>[x,yFn(x,z),z]);
    const low=poly.map(([x,z])=>[x,bottomY,z]);
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts,[])){
      face(parent,material,high[c],high[b],high[a]);
      face(parent,material,low[a],low[b],low[c]);
    }
    poly.forEach((_,i)=>{const j=(i+1)%poly.length;face(parent,material,low[i],low[j],high[j],high[i]);});
  }
  // Helper: top-only sloped ground sheet for smoothly alpha-feathered roads & sidewalks (zero hard cut skirts!)
  function slopedTop(parent,material,poly,yFn){
    const pts=poly.map(([x,z])=>new T.Vector2(x,z));
    const high=poly.map(([x,z])=>[x,yFn(x,z),z]);
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts,[])){
      face(parent,material,high[c],high[b],high[a]);
    }
  }

  // Helper: UV-mapped quad/tri mesh for pitched roof slopes
  function uvSlopeQuad(parent,material,a,b,c,d,uScale,vScale){
    const geo=new T.BufferGeometry();
    if(d){
      geo.setAttribute("position",new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));
      geo.setAttribute("uv",new T.Float32BufferAttribute([0,0, uScale,0, uScale,vScale, 0,0, uScale,vScale, 0,vScale],2));
    }else{
      geo.setAttribute("position",new T.Float32BufferAttribute([...a,...b,...c],3));
      geo.setAttribute("uv",new T.Float32BufferAttribute([0,0, uScale,0, uScale*.5,vScale],2));
    }
    geo.computeVertexNormals();
    material.side=T.DoubleSide;
    parent.add(new T.Mesh(geo,material));
  }

  // Helper: pitched Lingnan double-slope roof (ridge parallel to X axis)
  function pitchedRoof(x0,x1,zFront,zBack,yEave,yRidge,overX=.24,overZ=.42,roofMat=tileGreen,isSlate=false){
    const xl=x0-overX,xr=x1+overX,zf=zFront+overZ,zb=zBack-overZ,zm=(zFront+zBack)/2;
    const thick=.22;
    const wX=xr-xl,slopeLen=Math.hypot((zf-zb)/2,yRidge-yEave);
    const uRep=wX/3.6,vRep=slopeLen/3.0;
    roofSpecs.push({xl,xr,zf,zb,zm,yEave,yRidge,isSlate});
    uvSlopeQuad(roof,roofMat,[xl,yEave,zf],[xr,yEave,zf],[xr,yRidge,zm],[xl,yRidge,zm],uRep,vRep);
    uvSlopeQuad(roof,roofMat,[xr,yEave,zb],[xl,yEave,zb],[xl,yRidge,zm],[xr,yRidge,zm],uRep,vRep);
    face(roof,darkWood,[xr,yEave-thick,zf],[xl,yEave-thick,zf],[xl,yRidge-thick,zm],[xr,yRidge-thick,zm]);
    face(roof,darkWood,[xl,yEave-thick,zb],[xr,yEave-thick,zb],[xr,yRidge-thick,zm],[xl,yRidge-thick,zm]);
    face(roof,crimsonWood,[xl,yEave-thick,zf],[xr,yEave-thick,zf],[xr,yEave,zf],[xl,yEave,zf]);
    face(roof,crimsonWood,[xr,yEave-thick,zb],[xl,yEave-thick,zb],[xl,yEave,zb],[xr,yEave,zb]);
    face(roof,gableCoping,[xl,yEave-thick,zf],[xl,yEave,zf],[xl,yRidge,zm],[xl,yRidge-thick,zm]);
    face(roof,gableCoping,[xl,yRidge-thick,zm],[xl,yRidge,zm],[xl,yEave,zb],[xl,yEave-thick,zb]);
    face(roof,gableCoping,[xr,yEave,zf],[xr,yEave-thick,zf],[xr,yRidge-thick,zm],[xr,yRidge,zm]);
    face(roof,gableCoping,[xr,yRidge,zm],[xr,yRidge-thick,zm],[xr,yEave-thick,zb],[xr,yEave,zb]);
    box(roof,tileRidge,(x0+x1)/2,yRidge+.08,zm,wX-.10,.26,.34);
  }

  // Helper: solid triangular Qing grey brick gable infill wall between yBase and pitched roof peak
  function gableTriangle(x,zFront,zBack,yBase,yPeak,thick,wallMat=qingBrick){
    const zm=(zFront+zBack)/2,hx=thick/2;
    for(const s of [-1,1]){
      const gx=x+s*hx;
      if(s>0) face(body,wallMat,[gx,yBase,zFront],[gx,yBase,zBack],[gx,yPeak,zm]);
      else    face(body,wallMat,[gx,yBase,zBack],[gx,yBase,zFront],[gx,yPeak,zm]);
    }
    face(roof,gableCoping,[x-hx-.05,yBase,zFront],[x+hx+.05,yBase,zFront],[x+hx+.05,yPeak+.16,zm],[x-hx-.05,yPeak+.16,zm]);
    face(roof,gableCoping,[x+hx+.05,yBase,zBack],[x-hx-.05,yBase,zBack],[x-hx-.05,yPeak+.16,zm],[x+hx+.05,yPeak+.16,zm]);
  }

  // =========================================================================
  // 1. FORECOURT PLATFORM, GRADED GRANITE STEPS (1–2 EAST -> 4 WEST),
  //    PERIMETER WALL WITH DOUBLE-PITCHED TILE COPING & LEFT INCINERATOR PAVILION
  // =========================================================================
  slab(base,forecourtPaving,[
    [-15.40,16.85],[10.38,16.65],[11.35,13.90],[13.50,13.25],[14.60,10.75],
    [14.60,10.0],[-15.40,10.0]
  ],-0.06,FORE_Y+0.06);

  // 4 weathered Hong Kong granite forecourt step risers (y = 0.18, 0.36, 0.54, 0.72):
  // Rising Hollywood Road east footpath naturally absorbs the bottom 2 steps on the left
  // so Man Mo has 1–2 low steps & Lit Shing Kung / Ladder St corner has 3–4 steps (ref 03.jpg & 05.jpg)!
  for(let s=0;s<4;s++){
    const sy=FORE_Y*(4-s)/4;
    const sh=FORE_Y/4;
    const out=0.18+s*0.36;
    slab(base,graniteStep,[
      [-15.45,16.85+out],[10.48+out*.55,16.65+out],[11.52+out*.85,13.95+out*.5],
      [13.65+out*.85,13.30+out*.35],[14.65+out*.6,11.15],[14.40,10.75],[-15.45,10.75]
    ],sy-sh-0.04,sh+0.04);
  }

  // Forecourt perimeter wall (coarse roughcast off-white stucco + 3-stepped projecting cornice +
  // lighter weathered grass-green double-pitched barrel-tile coping with exposed white lime mortar!)
  function wallSegment(x0,z0,x1,z1,hasOpenings=true,nBays=2){
    const len=Math.hypot(x1-x0,z1-z0),cx=(x0+x1)/2,cz=(z0+z1)/2;
    const ang=Math.atan2(z0-z1,x1-x0);
    const ca=Math.cos(ang),sa=Math.sin(ang);
    const nx=sa,nz=ca; // outward normal in XZ
    box(base,forecourtStucco,cx,FORE_Y+.34,cz,len,.56,.44,ang);
    box(base,graniteDark,cx,FORE_Y+.08,cz,len+.04,.18,.48,ang);
    // Projecting stepped window sill ledge directly beneath bamboo baluster openings (ref 25_manmo_2025_09.jpg & 26.jpg!)
    if(hasOpenings) box(base,forecourtStucco,cx,FORE_Y+.59,cz,len+.02,.07,.50,ang);
    // Projecting 3-tier stepped white cornice moulding directly beneath double-pitched grass-green tile coping!
    box(base,forecourtStucco,cx,FORE_Y+1.56,cz,len+.02,.15,.46,ang);
    box(base,forecourtStucco,cx,FORE_Y+1.66,cz,len+.05,.075,.53,ang);
    box(base,forecourtStucco,cx,FORE_Y+1.73,cz,len+.08,.070,.61,ang);
    // Exposed bright white lime-plaster bedding fillet under wall coping eaves (ref 25_manmo_2025_09.jpg & 26.jpg!)
    box(base,limeMortar,cx,FORE_Y+1.785,cz,len+.06,.050,.68,ang);
    // Double-pitched lighter weathered grass-green glazed tiled wall coping (sloped front & back eaves + central ridge roll)
    const yLo=FORE_Y+1.785,yHi=FORE_Y+1.98,halfD=0.39;
    const ax0=x0-ca*.04,az0=z0+sa*.04,ax1=x1+ca*.04,az1=z1-sa*.04;
    uvSlopeQuad(base,wallTileGreen,
      [ax0+nx*halfD,yLo,az0+nz*halfD],[ax1+nx*halfD,yLo,az1+nz*halfD],
      [ax1,yHi,az1],[ax0,yHi,az0],len/2.2,.35);
    uvSlopeQuad(base,wallTileGreen,
      [ax1-nx*halfD,yLo,az1-nz*halfD],[ax0-nx*halfD,yLo,az0-nz*halfD],
      [ax0,yHi,az0],[ax1,yHi,az1],len/2.2,.35);
    box(base,wallTileBright,cx,yHi+.03,cz,len+.10,.09,.13,ang);
    wallCopingSpecs.push({x0:ax0,z0:az0,x1:ax1,z1:az1,nx,nz,yLo,yHi,halfD,len,ang});
    if(hasOpenings){
      for(let i=0;i<=nBays;i++){
        const t=i/nBays;
        const px=x0+(x1-x0)*t,pz=z0+(z1-z0)*t;
        box(base,forecourtStucco,px,FORE_Y+1.06,pz,.34,.92,.46,ang);
      }
    }else{
      box(base,forecourtStucco,cx,FORE_Y+1.06,cz,len,.92,.42,ang);
    }
  }
  wallSegment(-15.25,16.58,-9.92,16.58,true,2);
  wallSegment(-15.25,11.02,-15.25,16.58,false,1);
  wallSegment(-6.58,16.56,1.98,16.52,true,4);
  wallSegment(5.38,16.48,10.25,16.35,true,2);
  wallSegment(10.25,16.35,11.16,13.69,true,1);
  wallSegment(11.16,13.69,13.29,13.05,true,1);
  wallSegment(13.29,13.05,14.30,10.80,false,1);

  // Four Sturdy Wide Forecourt Entrance Gate Piers (ref 25_manmo_2025_09.jpg, 25.jpg, 26.jpg — chunky 0.94 m shafts + stepped plinths & neck mouldings!)
  for(const px of [-9.45,-7.05,2.45,4.90]){
    box(base,graniteDark,px,FORE_Y+.07,16.58,1.12,.14,1.12);
    box(base,forecourtStucco,px,FORE_Y+.22,16.58,1.08,.22,1.08);
    box(base,forecourtStucco,px,FORE_Y+.38,16.58,1.01,.12,1.01);
    box(base,forecourtStucco,px,FORE_Y+1.30,16.58,.94,1.76,.94);
    box(base,forecourtStucco,px,FORE_Y+2.14,16.58,1.00,.08,1.00);
    if(far){
      box(base,forecourtStucco,px,FORE_Y+2.26,16.58,1.24,.16,1.24);
      box(base,wallTileBright,px,FORE_Y+2.48,16.58,1.20,.30,1.20);
      tube(base,wallTileBright,px,FORE_Y+2.76,16.58,.12,.30,.11,8);
    }
  }

  // Real Left Forecourt Green-Tiled Pyramidal Incinerator Pavilion (化寶爐綠瓦亭, ref 03.jpg & 05.jpg!)
  // Positioned cleanly behind the left bamboo forecourt wall beside Man Mo's entrance (x=-12.20, z=13.95)
  const pvX=-12.20,pvZ=13.95,pvHW=1.65,pvHD=1.45,pvYEave=2.98,pvYPeak=4.22;
  box(base,graniteDark,pvX,FORE_Y+.22,pvZ,2.30,.44,2.00);
  box(base,qingBrick,pvX,FORE_Y+1.22,pvZ,2.08,1.60,1.78);
  for(const sx of [-1,1])for(const sz of [-1,1]){
    box(base,crimsonWood,pvX+sx*1.12,FORE_Y+1.16,pvZ+sz*0.96,.18,2.28,.18);
  }
  box(base,crimsonWood,pvX,pvYEave-.14,pvZ,2.60,.24,2.28);
  // 4-slope pyramidal dark blue-green glazed barrel-tile pavilion roof + central finial
  const pC=[pvX,pvYPeak,pvZ];
  const pFL=[pvX-pvHW,pvYEave,pvZ+pvHD],pFR=[pvX+pvHW,pvYEave,pvZ+pvHD];
  const pBR=[pvX+pvHW,pvYEave,pvZ-pvHD],pBL=[pvX-pvHW,pvYEave,pvZ-pvHD];
  uvSlopeQuad(roof,tileGreen,pFL,pFR,pC,null,1.5,1.0);
  uvSlopeQuad(roof,tileGreen,pFR,pBR,pC,null,1.3,1.0);
  uvSlopeQuad(roof,tileGreen,pBR,pBL,pC,null,1.5,1.0);
  uvSlopeQuad(roof,tileGreen,pBL,pFL,pC,null,1.3,1.0);
  face(roof,darkWood,pFR,pFL,pBL,pBR);
  for(const corner of [pFL,pFR,pBR,pBL]){
    beam(roof,tileGreenBright,[corner[0],corner[1]+.05,corner[2]],[pvX,pvYPeak+.06,pvZ],.10,.10);
  }
  tube(roof,tileGreenBright,pvX,pvYPeak+.22,pvZ,.12,.36,.09,10);
  hipSpecs.push({cx:pvX,cz:pvZ,hw:pvHW,hd:pvHD,yEave:pvYEave,yPeak:pvYPeak});

  // =========================================================================
  // 2. BLOCK 1 (EAST / LEFT): 文武廟 MAN MO TEMPLE (way/1300658311)
  // =========================================================================
  box(base,granite,-8.24,PORCH_Y/2,4.30,14.02,PORCH_Y,13.50);
  box(base,graniteStep,-8.24,FORE_Y+.10,11.24,13.80,.20,.48);
  box(base,graniteStep,-8.24,FORE_Y+.28,10.92,13.80,.20,.44);
  box(base,graniteDark,-8.62,REAR_Y/2,-8.02,14.68,REAR_Y,11.04);
  box(base,courtyardFloor,-8.24,PORCH_Y+.02,-0.15,12.60,.04,4.90);
  box(base,tileFloor,-8.24,PORCH_Y+.02,5.75,12.60,.04,6.90);
  box(base,tileFloor,-8.62,REAR_Y+.02,-8.02,13.60,.04,10.40);
  box(base,graniteStep,-8.24,PORCH_Y+.17,-2.28,5.80,.34,.52);
  box(base,graniteStep,-8.24,PORCH_Y+.36,-2.52,5.80,.34,.44);

  for(const sx of [-15.05,-1.42]){
    box(body,granite,sx,PORCH_Y+.45,6.63,.46,.90,8.78);
    box(body,qingBrick,sx,PORCH_Y+2.65,6.63,.44,3.55,8.78);
  }
  box(body,granite,-15.35,PORCH_Y+.45,-0.13,.46,.90,4.90);
  box(body,qingBrick,-15.35,PORCH_Y+2.42,-0.13,.44,3.05,4.90);
  box(roof,tileGreenBright,-15.35,PORCH_Y+4.00,-0.13,.66,.22,5.00);

  for(const [dx,dw] of [[-13.75,2.40],[-2.75,2.40]]){
    box(body,granite,dx,PORCH_Y+.72,10.10,dw,1.44,1.80);
    box(body,graniteDark,dx,PORCH_Y+1.48,10.10,dw+.08,.10,1.88);
    box(body,qingBrick,dx,PORCH_Y+2.95,10.05,dw-.20,2.85,1.65);
  }
  for(const cx of [-11.35,-5.15]){
    box(body,graniteDark,cx,PORCH_Y+.18,10.58,.52,.36,.52);
    tube(body,granite,cx,PORCH_Y+2.10,10.58,.21,3.62,.21,16);
  }
  box(body,crimsonWood,-8.24,5.02,10.58,13.60,.36,.36);
  box(body,crimsonWood,-8.24,4.58,10.58,13.40,.22,.28);

  // Recessed Main Front Wall at Z = 9.32: Qing grey brick + dressed granite doorway (X in [-9.40 .. -7.08])
  box(body,granite,-11.20,PORCH_Y+.55,9.32,3.60,1.10,.42);
  box(body,qingBrick,-11.20,PORCH_Y+2.64,9.32,3.60,3.10,.40);
  box(body,granite,-5.28,PORCH_Y+.55,9.32,3.60,1.10,.42);
  box(body,qingBrick,-5.28,PORCH_Y+2.64,9.32,3.60,3.10,.40);
  box(body,qingBrick,-8.24,4.38,9.32,2.40,1.98,.40);
  box(body,granite,-9.42,2.24,9.36,.28,2.28,.48);
  box(body,granite,-7.06,2.24,9.36,.28,2.28,.48);
  box(body,granite,-8.24,3.44,9.36,2.66,.26,.50);
  box(body,graniteDark,-8.24,PORCH_Y+.08,9.36,2.40,.16,.44);

  pitchedRoof(-15.05,-1.42,11.02,2.24,5.15,7.65,.18,.42,tileGreen);
  if(far){
    gableTriangle(-15.05,11.02,2.24,5.15,7.95,.42,qingBrick);
    gableTriangle(-1.42,11.02,2.24,5.15,7.95,.42,qingBrick);
    box(roof,tileRidge,-8.24,8.18,6.63,13.2,.82,.34);
  }

  // 2C. Central Covered Courtyard (天井, Z in [-2.50 .. +2.24]) — soot-darkened walls & smoky timber eaves!
  for(const [sx,sw] of [[-12.25,1.65],[-4.20,1.65]]){
    box(body,interiorBrick,sx,PORCH_Y+1.75,-0.13,sw,3.50,4.74);
    box(roof,darkWood,sx,4.66,-0.13,sw+.46,.14,4.90);
    box(roof,tileGreen,sx,4.84,-0.13,sw+.45,.22,4.90);
    box(roof,tileGreenBright,sx,5.00,-0.13,sw+.15,.16,4.90);
  }
  box(roof,darkWood,-8.24,5.84,2.10,8.20,.10,1.35);
  box(roof,darkWood,-8.24,5.84,-2.35,8.20,.10,1.35);
  box(roof,darkWood,-11.75,5.84,-0.13,1.45,.10,5.20);
  box(roof,darkWood,-4.75,5.84,-0.13,1.45,.10,5.20);
  box(roof,tileGreen,-8.24,5.98,2.10,8.20,.18,1.35);
  box(roof,tileGreen,-8.24,5.98,-2.35,8.20,.18,1.35);
  box(roof,tileGreen,-11.75,5.98,-0.13,1.45,.18,5.20);
  box(roof,tileGreen,-4.75,5.98,-0.13,1.45,.18,5.20);
  for(const cx of [-11.0,-8.24,-5.48])for(const cz of [-1.95,1.70]){
    box(body,crimsonWood,cx,6.88,cz,.24,1.80,.24);
  }
  box(body,crimsonWood,-8.24,7.72,1.70,5.80,.24,.24);
  box(body,crimsonWood,-8.24,7.72,-1.95,5.80,.24,.24);
  box(body,crimsonWood,-11.0,7.72,-0.13,.24,.24,3.85);
  box(body,crimsonWood,-5.48,7.72,-0.13,.24,.24,3.85);
  pitchedRoof(-11.20,-5.28,2.05,-2.30,7.72,10.22,.45,.48,tileGreen);
  gableTriangle(-11.20,1.95,-2.20,7.72,10.18,.28,gableCoping);
  gableTriangle(-5.28,1.95,-2.20,7.72,10.18,.28,gableCoping);
  beam(roof,crimsonWood,[-11.35,7.76,2.10],[-11.35,10.22,-0.13],.14,.18);
  beam(roof,crimsonWood,[-11.35,7.76,-2.35],[-11.35,10.22,-0.13],.14,.18);
  beam(roof,crimsonWood,[-5.13,7.76,2.10],[-5.13,10.22,-0.13],.14,.18);
  beam(roof,crimsonWood,[-5.13,7.76,-2.35],[-5.13,10.22,-0.13],.14,.18);

  // 2D. Rear Main Altar Hall (後殿, Z in [-13.54 .. -2.50], X in [-15.96 .. -1.27])
  for(const sx of [-15.76,-1.46]){
    box(body,granite,sx,REAR_Y+.45,-8.02,.46,.90,11.04);
    box(body,qingBrick,sx,REAR_Y+2.65,-8.02,.44,3.55,11.04);
  }
  box(body,granite,-8.62,REAR_Y+.55,-13.40,14.68,1.10,.46);
  box(body,qingBrick,-8.62,REAR_Y+2.75,-13.40,14.68,3.45,.44);
  box(body,graniteDark,-8.62,REAR_Y+3.35,-13.62,14.76,.14,.10);
  for(const vx of [-13.4,-10.2,-7.0,-3.8]){
    box(body,graniteDark,vx,REAR_Y+3.00,-13.60,1.28,.72,.12);
    box(body,darkInterior,vx,REAR_Y+3.00,-13.64,1.10,.54,.08);
  }
  // Smoke-blackened interior wall liners & enclosed dark timber ceiling over rear/front halls
  box(body,interiorBrick,-8.62,REAR_Y+2.10,-13.12,13.90,4.20,.14);
  for(const sx of [-15.46,-1.76]){
    box(body,interiorBrick,sx,REAR_Y+2.10,-8.02,.14,4.20,10.60);
  }
  box(body,interiorBrick,-13.40,REAR_Y+2.10,-2.52,4.20,4.20,.24);
  box(body,interiorBrick,-3.82,REAR_Y+2.10,-2.52,4.20,4.20,.24);
  box(body,darkWood,-8.62,5.32,-2.52,14.00,1.15,.26);
  box(body,darkWood,-8.62,5.68,-8.00,14.10,.16,10.90);
  box(body,darkWood,-8.24,5.78,5.78,13.40,.14,7.05);
  box(body,interiorBrick,-14.78,PORCH_Y+2.05,5.78,.14,4.10,7.00);
  box(body,interiorBrick,-1.70,PORCH_Y+2.05,5.78,.14,4.10,7.00);
  // Seal front-hall inner north & south wing corners with century-soot-blackened interior brick (fixes 09-r2.jpg pale brick leak!)
  box(body,interiorBrick,-13.10,PORCH_Y+2.05,2.28,3.45,4.10,.16);
  box(body,interiorBrick,-3.38,PORCH_Y+2.05,2.28,3.45,4.10,.16);
  box(body,interiorBrick,-12.10,PORCH_Y+2.05,9.08,5.30,4.10,.12);
  box(body,interiorBrick,-4.38,PORCH_Y+2.05,9.08,5.30,4.10,.12);

  pitchedRoof(-15.76,-1.46,-2.50,-13.54,5.75,8.75,.18,.42,tileGreen);
  if(far){
    gableTriangle(-15.76,-2.50,-13.54,5.75,9.10,.46,qingBrick);
    gableTriangle(-1.46,-2.50,-13.54,5.75,9.10,.46,qingBrick);
    box(roof,tileRidge,-8.62,9.28,-8.02,13.8,.86,.36);
  }

  // =========================================================================
  // 3. NARROW INTERNAL ALLEYS: 步月 (Alley 1) & 履中 (Alley 2)
  // =========================================================================
  box(body,granite,-1.08,PORCH_Y+.55,10.88,.36,1.10,.38);
  box(body,qingBrick,-1.08,PORCH_Y+1.72,10.88,.34,1.25,.36);
  box(body,granite,0.32,PORCH_Y+.55,10.88,.36,1.10,.38);
  box(body,qingBrick,0.32,PORCH_Y+1.72,10.88,.34,1.25,.36);
  box(body,qingBrick,-0.38,4.35,10.88,1.74,2.20,.36);
  box(body,graniteDark,-0.38,4.45,11.02,1.22,.72,.14);
  box(roof,tileGreenBright,-0.38,3.92,11.24,1.76,.22,.56);
  box(roof,tileRidge,-0.38,5.52,10.88,1.80,.28,.44);
  box(base,granite,-0.38,FORE_Y/2,7.0,1.74,FORE_Y,8.0);
  box(body,qingBrick,-0.38,PORCH_Y+1.40,3.10,1.74,3.40,.32);

  box(body,qingBrick,7.31,4.28,10.82,.96,2.10,.34);
  box(body,granite,6.92,PORCH_Y+.55,10.82,.22,1.10,.36);
  box(body,qingBrick,6.92,PORCH_Y+1.65,10.82,.20,1.10,.34);
  box(body,granite,7.70,PORCH_Y+.55,10.82,.22,1.10,.36);
  box(body,qingBrick,7.70,PORCH_Y+1.65,10.82,.20,1.10,.34);
  box(roof,tileGreenBright,7.31,3.80,11.16,.98,.20,.48);
  box(roof,tileRidge,7.31,5.38,10.82,1.02,.24,.40);
  box(body,qingBrick,7.31,PORCH_Y+1.40,4.20,.96,3.40,.30);

  // =========================================================================
  // 4. BLOCK 2 (MIDDLE): 列聖宮 LIT SHING KUNG (way/1300658310)
  // =========================================================================
  box(base,granite,3.52,PORCH_Y/2,-1.65,6.40,PORCH_Y,25.30);
  box(base,graniteStep,3.62,FORE_Y+.20,11.18,6.20,.40,.56);
  box(base,tileFloor,3.52,PORCH_Y+.02,6.80,5.60,.04,5.40);
  for(const sx of [0.66,6.54]){
    box(body,granite,sx,PORCH_Y+.45,-1.65,.40,.90,25.30);
    box(body,qingBrick,sx,PORCH_Y+2.58,-1.65,.38,3.40,25.30);
  }
  box(body,granite,1.68,PORCH_Y+.52,9.45,1.92,1.04,.38);
  box(body,qingBrick,1.68,PORCH_Y+2.52,9.45,1.92,2.98,.36);
  box(body,granite,5.56,PORCH_Y+.52,9.45,1.92,1.04,.38);
  box(body,qingBrick,5.56,PORCH_Y+2.52,9.45,1.92,2.98,.36);
  box(body,qingBrick,3.62,4.24,9.45,2.04,1.96,.36);
  box(body,granite,2.62,2.18,9.50,.22,2.18,.44);
  box(body,granite,4.62,2.18,9.50,.22,2.18,.44);
  box(body,granite,3.62,3.28,9.50,2.22,.22,.46);
  box(body,crimsonWood,2.74,2.16,9.52,.10,2.06,.40);
  box(body,crimsonWood,4.50,2.16,9.52,.10,2.06,.40);
  box(body,crimsonWood,3.62,4.96,10.62,6.20,.32,.32);
  box(body,tileGreenBright,0.78,4.35,10.76,.36,1.28,.42);
  box(body,tileGreenBright,6.46,4.35,10.76,.36,1.28,.42);
  // Dark atmospheric Lit Shing Kung interior hall behind open doorway (spatial probe #3 hits at z=4.15 -> 14.82 m!)
  box(body,interiorBrick,0.95,PORCH_Y+1.70,6.80,.14,3.40,5.20);
  box(body,interiorBrick,6.25,PORCH_Y+1.70,6.80,.14,3.40,5.20);
  box(body,darkWood,3.62,PORCH_Y+1.65,4.15,5.60,3.30,.32);
  box(body,darkWood,3.62,5.02,6.78,5.80,.14,5.40);
  box(body,granite,3.20,PORCH_Y+.55,-14.22,6.40,1.10,.42);
  box(body,qingBrick,3.20,PORCH_Y+2.90,-14.22,6.40,3.65,.40);

  pitchedRoof(0.66,6.56,10.95,2.90,4.96,7.08,.16,.40,tileGreen);
  gableTriangle(0.66,10.95,2.90,4.96,7.22,.36,qingBrick);
  gableTriangle(6.56,10.95,2.90,4.96,7.22,.36,qingBrick);
  pitchedRoof(0.55,6.42,2.90,-6.55,5.15,6.92,.14,.18,slateRoof,true);
  gableTriangle(0.55,2.90,-6.55,5.15,7.04,.34,qingBrick);
  gableTriangle(6.42,2.90,-6.55,5.15,7.04,.34,qingBrick);
  pitchedRoof(0.32,6.18,-6.55,-14.30,5.52,7.92,.16,.38,tileGreen);
  gableTriangle(0.32,-6.55,-14.30,5.52,8.06,.36,qingBrick);
  gableTriangle(6.18,-6.55,-14.30,5.52,8.06,.36,qingBrick);
  if(far){
    box(roof,tileRidge,3.62,7.52,6.92,5.6,.68,.32);
    box(roof,tileRidge,3.25,8.36,-10.35,5.6,.68,.32);
  }

  // =========================================================================
  // 5. BLOCK 3 (WEST / RIGHT): 公所 KUNG SOR (1862) & 善德宮 SHIN TAK KUNG (1994)
  // =========================================================================
  box(base,granite,10.95,PORCH_Y/2,7.35,6.52,PORCH_Y,7.25);
  box(base,graniteStep,10.95,FORE_Y+.20,11.15,6.30,.40,.52);
  box(base,tileFloor,10.95,PORCH_Y+.02,6.80,5.80,.04,5.40);
  for(const sx of [7.96,14.08]){
    box(body,granite,sx,PORCH_Y+.45,7.35,.40,.90,7.25);
    box(body,qingBrick,sx,PORCH_Y+2.58,7.35,.38,3.40,7.25);
  }
  box(body,granite,9.00,PORCH_Y+.52,9.52,2.04,1.04,.38);
  box(body,qingBrick,9.00,PORCH_Y+2.52,9.52,2.04,2.98,.36);
  box(body,granite,12.96,PORCH_Y+.52,9.52,2.08,1.04,.38);
  box(body,qingBrick,12.96,PORCH_Y+2.52,9.52,2.08,2.98,.36);
  box(body,qingBrick,10.95,4.22,9.52,1.94,1.94,.36);
  box(body,granite,9.98,2.18,9.58,.26,2.20,.44);
  box(body,granite,11.92,2.18,9.58,.26,2.20,.44);
  box(body,granite,10.95,3.30,9.58,2.22,.26,.46);
  box(body,crimsonWood,10.95,4.90,10.65,6.20,.30,.30);
  box(body,tileGreenBright,8.12,4.32,10.75,.36,1.22,.40);
  box(body,tileGreenBright,13.94,4.32,10.75,.36,1.22,.40);
  box(body,interiorBrick,10.95,PORCH_Y+1.95,4.10,5.90,3.90,.32);
  box(body,darkWood,10.95,4.98,6.80,5.90,.14,5.40);
  pitchedRoof(7.96,14.08,10.95,3.74,4.94,7.22,.16,.40,tileGreen);
  gableTriangle(7.96,10.95,3.74,4.94,7.36,.36,qingBrick);
  gableTriangle(14.08,10.95,3.74,4.94,7.36,.36,qingBrick);
  if(far) box(roof,tileRidge,10.95,7.68,7.35,5.6,.68,.32);

  // 5B. 善德宮 SHIN TAK KUNG / VIRTUE COURT (ref 20.jpg & 28.jpg!)
  //     Full weathered white/cream plaster down to a low weathered stone plinth (NO half-height dark brick skirt!),
  //     TRUE OPEN BEVELLED GRANITE DOORWAY facing Square Street with warm-lit vestibule,
  //     aligned overhanging green-tiled octagonal-window white gable directly above doorway,
  //     and 6 finely stepped cascading white retaining-wall tiers climbing beside unobstructed Ladder Street steps!
  const vcBasePoly=[
    [6.82,3.75],[15.55,3.75],[18.65,-5.69],[20.75,-12.01],[6.45,-11.59]
  ];
  slab(body,graniteDark,vcBasePoly,0,0.48);
  slab(body,virtueStucco,vcBasePoly,0.48,5.42);
  pitchedRoof(6.80,15.20,3.75,-5.20,5.88,7.38,.16,.24,tileGreen);
  pitchedRoof(6.55,17.65,-5.20,-11.65,6.08,7.98,.16,.24,tileGreen);

  const snV=Math.sin(vcNorm),cnV=Math.cos(vcNorm);
  const dU_x=Math.cos(vcNorm),dU_z=-Math.sin(vcNorm); // along Ladder Street wall going south uphill!
  const wallPt=t=>[14.30+(21.09-14.30)*t,10.80+(-12.01-10.80)*t];
  const wallAng=Math.atan2(10.80-(-12.01),21.09-14.30);

  // Entrance facade bay of 善德宮 (t in [0.27..0.48], centered on open bevelled granite doorway at t=0.40: x=17.02, z=1.68)
  const [eX0,eZ0]=wallPt(0.27),[eX1,eZ1]=wallPt(0.48);
  const eLen=Math.hypot(eX1-eX0,eZ1-eZ0);
  const dX=17.02,dZ=1.68; // Exact doorway center matching Spatial Probe #5!
  // Left & right full-plaster wall piers flanking the open doorway (leaving clear 1.62 m x 3.12 m open portal!)
  for(const [uOff,wSeg] of [[-1.78,1.94],[1.32,1.04]]){
    const px=dX+uOff*dU_x,pz=dZ+uOff*dU_z;
    box(body,graniteDark,px,0.24,pz,wSeg,.48,.48,vcNorm);
    box(body,virtueStucco,px,2.92,pz,wSeg,4.88,.46,vcNorm);
  }
  // Upper white plaster wall above open doorway (y = 3.24 .. 5.36) carrying carved "善德宮" stone plaque
  box(body,virtueStucco,dX,4.30,dZ,1.82,2.12,.46,vcNorm);
  // Moulded white coping lip & sloped green-tiled eaves awning across entrance facade bay
  const tierSpecs=[];
  function addSteppedWallEave(t0,t1,yTop,withPier=true){
    const [x0,z0]=wallPt(t0),[x1,z1]=wallPt(t1);
    const len=Math.hypot(x1-x0,z1-z0);
    if(withPier) box(body,virtueStucco,x0,yTop+.18,z0,.26,.72,.64,wallAng);
    const eaveInX0=x0-.10*snV,eaveInZ0=z0-.10*cnV,eaveInX1=x1-.10*snV,eaveInZ1=z1-.10*cnV;
    const eaveOutX0=x0+.58*snV,eaveOutZ0=z0+.58*cnV,eaveOutX1=x1+.58*snV,eaveOutZ1=z1+.58*cnV;
    const yHi=yTop+.42,yLo=yTop-.02;
    uvSlopeQuad(roof,tileGreen,[eaveOutX0,yLo,eaveOutZ0],[eaveOutX1,yLo,eaveOutZ1],[eaveInX1,yHi,eaveInZ1],[eaveInX0,yHi,eaveInZ0],len/2.2,.40);
    face(roof,virtueStucco,[eaveOutX0,yLo-.10,eaveOutZ0],[eaveOutX1,yLo-.10,eaveOutZ1],[eaveOutX1,yLo,eaveOutZ1],[eaveOutX0,yLo,eaveOutZ0]);
    tierSpecs.push({eaveInX0,eaveInZ0,eaveInX1,eaveInZ1,eaveOutX0,eaveOutZ0,eaveOutX1,eaveOutZ1,yHi,yLo,len});
  }
  addSteppedWallEave(0.27,0.48,5.32,true);

  // Authentic Monolithic Bevelled Pale-Grey HK Granite Doorframe + Open Deep Warm-Lit Entrance Vestibule (ref 28.jpg!)
  // Uses dedicated graniteMonolith (NO small tiled brick joints!) + angled inner bevel reveals.
  // Spatial Probe #5 from (18.94, 2.15, 2.25) dir (-0.9585, 0, -0.2852) enters cleanly between jambs
  // and hits the warm-lit vestibule interior back plane at d ≈ 1.833 m (inside 1.3–2.0 m)!
  for(const s of [-1,1]){
    box(body,graniteMonolith,dX+s*.95*dU_x+.25*snV,1.72,dZ+s*.95*dU_z+.25*cnV,.36,3.26,.46,vcNorm);
    box(body,graniteMonolith,dX+s*.78*dU_x+.12*snV,1.70,dZ+s*.78*dU_z+.12*cnV,.16,3.12,.34,vcNorm);
    // Chamfered corner fillet blocks at upper doorway corners matching 28.jpg!
    box(body,graniteMonolith,dX+s*.74*dU_x+.22*snV,3.14,dZ+s*.74*dU_z+.22*cnV,.22,.22,.42,vcNorm);
  }
  // Thick monolithic pale granite lintel slab & stone threshold sill
  box(body,graniteMonolith,dX+.25*snV,3.40,dZ+.25*cnV,2.26,.38,.48,vcNorm);
  box(body,graniteDark,dX+.18*snV,.08,dZ+.18*cnV,1.86,.16,.52,vcNorm);
  // Warm-lit recessed interior entrance vestibule box (details.js mounts realistic perspective lit hallway canvas!)
  box(body,darkWood,dX-.16*snV,3.18,dZ-.16*cnV,1.62,.14,.86,vcNorm);
  box(body,virtueStucco,dX-.68*dU_x-.16*snV,1.64,dZ-.68*dU_z-.16*cnV,.12,3.06,.86,vcNorm);
  box(body,virtueStucco,dX+.68*dU_x-.16*snV,1.64,dZ+.68*dU_z-.16*cnV,.12,3.06,.86,vcNorm);
  box(body,darkInterior,dX+.14*snV,1.64,dZ+.14*cnV,1.50,3.04,.06,vcNorm); // probe #5 hit plane at d ≈ 1.833 m!

  // Finely Stepped White-Plaster Ladder Street Retaining Wall (6 cascading small tiers climbing tight along steps, ref 28.jpg!)
  const ladderTiers=[
    {t0:.48,t1:.57,yTop:4.85,yPlinth:0.95},
    {t0:.57,t1:.66,yTop:5.35,yPlinth:1.75},
    {t0:.66,t1:.75,yTop:5.95,yPlinth:2.65},
    {t0:.75,t1:.83,yTop:6.55,yPlinth:3.55},
    {t0:.83,t1:.91,yTop:7.20,yPlinth:4.35},
    {t0:.91,t1:1.00,yTop:7.85,yPlinth:5.10},
  ];
  for(const tr of ladderTiers){
    const [x0,z0]=wallPt(tr.t0),[x1,z1]=wallPt(tr.t1);
    const len=Math.hypot(x1-x0,z1-z0),mx=(x0+x1)/2,mz=(z0+z1)/2;
    // Full weathered white plaster down to low sloped weathered granite plinth kerb (ref 28.jpg!)
    box(body,virtueStucco,mx,tr.yTop/2,mz,len+.08,tr.yTop,.48,wallAng);
    box(body,graniteDark,mx+.06*snV,tr.yPlinth/2,mz+.06*cnV,len+.08,tr.yPlinth,.44,wallAng);
    addSteppedWallEave(tr.t0,tr.t1,tr.yTop,true);
  }

  // Signature 善德宮 Red-Framed Octagonal-Window White Gable — CENTERED DIRECTLY ABOVE THE DOORWAY (ref 20.jpg!)
  // Positioned at (14.55, 5.75, 0.92) along doorway normal with generous overhanging double-pitched green-tiled roof!
  const ltGrp=new T.Group();
  ltGrp.position.set(14.55,5.75,0.92);
  ltGrp.rotation.y=vcNorm-pi/2; // +X faces directly down Square Street right above 善德宮 entrance!
  const lw=2.55,ld=2.65,wallH=2.15,lh=1.85;
  const ltBody=new T.Mesh(new T.BoxGeometry(lw*2,wallH,ld*2),virtueStucco);
  ltBody.position.set(0,wallH/2,0);ltGrp.add(ltBody);
  // Clerestory horizontal window strip with reflective dark glass on north side (+Z)
  const ltWin=new T.Mesh(new T.BoxGeometry(3.6,.50,.14),windowGlass);
  ltWin.position.set(0,1.45,ld+.02);ltGrp.add(ltWin);
  // White plaster gable triangles on +X (facing Square St / Ladder St!) & -X sides
  const gbPos=new Float32Array([
    lw,wallH,ld, lw,wallH,-ld, lw,wallH+lh,0,
    -lw,wallH,-ld, -lw,wallH,ld, -lw,wallH+lh,0,
  ]);
  const gbGeo=new T.BufferGeometry();
  gbGeo.setAttribute("position",new T.BufferAttribute(gbPos,3));gbGeo.computeVertexNormals();
  const gbMat=virtueStucco.clone();gbMat.side=T.DoubleSide;
  ltGrp.add(new T.Mesh(gbGeo,gbMat));
  // Generous overhanging double-pitched green-glazed ceramic barrel-tile roof over octagonal-window gable (ref 20.jpg!)
  const rW=lw+.52,rD=ld+.56;
  uvSlopeQuad(ltGrp,tileGreen,[-rW,wallH-.08,rD],[rW,wallH-.08,rD],[rW,wallH+lh+.02,0],[-rW,wallH+lh+.02,0],2.2,1.3);
  uvSlopeQuad(ltGrp,tileGreen,[rW,wallH-.08,-rD],[-rW,wallH-.08,-rD],[-rW,wallH+lh+.02,0],[rW,wallH+lh+.02,0],2.2,1.3);
  // White bargeboard overhang trim along +X gable verges & dark timber underside eaves
  face(ltGrp,darkWood,[rW,wallH-.20,rD],[-rW,wallH-.20,rD],[-rW,wallH+lh-.10,0],[rW,wallH+lh-.10,0]);
  face(ltGrp,darkWood,[-rW,wallH-.20,-rD],[rW,wallH-.20,-rD],[rW,wallH+lh-.10,0],[-rW,wallH+lh-.10,0]);
  const ltRidge=new T.Mesh(new T.BoxGeometry(rW*2+.14,.26,.28),tileGreenBright);
  ltRidge.position.set(0,wallH+lh+.10,0);ltGrp.add(ltRidge);
  for(const s of [-1,1]){
    const fin=new T.Mesh(new T.BoxGeometry(.24,.48,.22),tileGreenBright);
    fin.position.set(s*(rW-.10),wallH+lh+.28,0);ltGrp.add(fin);
  }
  roof.add(ltGrp);

  // =========================================================================
  // 6. STREETSCAPE CONTEXT IN SCENERY GROUP (man-mo-temple_ground — non-clickable)
  //    Distant map ("map"): tight dark foundation plinth (no bright slab sticking into dark map road!).
  //    Close ("mapExterior" & viewer): smoothly alpha-feathered Hollywood Road & Ladder St surfaces
  //    with zero hard-cut edges, extending solidly under viewer neighbouring buildings!
  // =========================================================================
  const paveY=(x,z)=>z>15.0?roadY(x)+0.12:(z>0.0?Math.max(0.08,roadY(x)*0.5):0.10);
  if(far){
    slopedSlab(ground,graniteDark,[
      [-15.4,17.4],[14.0,17.4],[19.8,4.8],[23.2,-14.6],[21.8,-22.4],[-15.6,-22.4]
    ],(x,z)=>Math.min(0.28,paveY(x,z)*0.58),-0.08);
  }else if(hk.atlas){
    // Close map ("mapExterior"): tight top-only sloped sidewalk & road slabs alpha-feathered seamlessly into dark basemap!
    slopedTop(ground,paveStone,[
      [-17.2,21.8],[14.0,22.0],[21.4,5.2],[24.8,-16.8],[23.4,-23.4],[-16.8,-23.4],[-17.2,17.5]
    ],paveY);
    slopedTop(ground,asphalt,[
      [-18.8,21.35],[14.6,22.0],[16.6,28.6],[-18.8,28.4]
    ],(x)=>roadY(x));
    beam(ground,roadKerbMat,[-17.8,roadY(-17.8)+.08,21.35],[12.8,roadY(12.8)+.08,21.90],.26,.22);
    slopedTop(ground,ladderAsphalt,[
      [10.8,22.2],[15.2,23.0],[21.2,5.5],[21.8,-0.5],[19.0,-0.5],[16.4,5.8]
    ],()=>0.105);
  }else{
    // Single-model viewer & photo-match: compact solid ground extending cleanly beneath flanking east/west/rear neighbours
    // and feathering smoothly outward along every outer edge (ZERO floating neighbours, ZERO oversized hard-cut plates!)
    slopedTop(ground,paveStone,[
      [-21.5,21.8],[28.8,22.0],[28.8,2.5],[25.5,-18.0],[24.2,-29.2],[-20.5,-29.2],[-21.5,17.5]
    ],paveY);
    slopedTop(ground,asphalt,[
      [-22.0,21.35],[28.8,22.0],[28.8,29.4],[-22.0,29.0]
    ],(x)=>roadY(x));
    beam(ground,roadKerbMat,[-21.2,roadY(-21.2)+.08,21.35],[12.8,roadY(12.8)+.08,21.90],.26,.22);
    beam(ground,roadKerbMat,[18.4,roadY(18.4)+.08,21.95],[28.2,roadY(28.2)+.08,22.00],.26,.22);
    slopedTop(ground,ladderAsphalt,[
      [10.8,22.2],[18.6,23.2],[22.6,5.5],[21.8,-0.5],[19.0,-0.5],[16.4,5.8]
    ],()=>0.105);
  }

  // Historic Weathered Granite Steps of Ladder Street (樓梯街) — STARTING SOUTH OF 善德宮 DOORWAY (z = -0.45)!
  // Zero obstruction across Shin Tak Kung's bevelled granite entrance (ref 28.jpg & 20.jpg)!
  const N_STEPS=24;
  const stX0=19.95,stZ0=-0.45,stX1=24.15,stZ1=-13.85;
  const stAng=Math.atan2(stZ0-stZ1,stX1-stX0)+pi/2;
  const rOffX=Math.cos(stAng),rOffZ=-Math.sin(stAng);
  for(let i=0;i<N_STEPS;i++){
    const tm=(i+.5)/N_STEPS;
    const sx=stX0+(stX1-stX0)*tm,sz=stZ0+(stZ1-stZ0)*tm;
    const sy=0.22+5.10*tm;
    box(ground,graniteStep,sx,sy/2-.04,sz,4.55,sy+.08,.62,stAng);
    if(!far) box(ground,graniteDark,sx,sy+.018,sz,4.58,.035,.09,stAng);
  }
  beam(ground,graniteDark,[stX0+2.26*rOffX,.40,stZ0+2.26*rOffZ],[stX1+2.26*rOffX,5.50,stZ1+2.26*rOffZ],.28,.34);
  for(const lateral of [0,2.05]){
    const rx0=stX0+lateral*rOffX,rz0=stZ0+lateral*rOffZ;
    const rx1=stX1+lateral*rOffX,rz1=stZ1+lateral*rOffZ;
    beam(ground,handrailBlack,[rx0,1.18,rz0],[rx1,6.25,rz1],.06,.06);
    beam(ground,handrailBlack,[rx0,0.82,rz0],[rx1,5.88,rz1],.038,.038);
    for(let p=0;p<=6;p++){
      const t=p/6;
      const px=rx0+(rx1-rx0)*t,pz=rz0+(rz1-rz0)*t,py=0.22+5.10*t;
      tube(ground,handrailBlack,px,py+.50,pz,.030,1.00,.030,8);
    }
  }

  // Authentic Bridges Street Raised Granite Hillside Retaining Terrace & Organic Wild Banyans (HK_PROPS.tree)
  // Ref: 03.jpg, 05.jpg, 20.jpg & 28.jpg — lush organic dark-green hillside canopy rising above Lit Shing Kung, Kung Sor,
  // Man Mo & upper Ladder Street, cleanly behind the open 3.8 m rear walkway (z in [-18.0..-23.0], 5.0 m deep soil bed!).
  // Using compact height (11.8–13.4 m) + aerialRoots:0 on top of the 2.55 m granite retaining terrace keeps every trunk &
  // root flare 100% INSIDE the deep soil terrace (ZERO root overflow, ZERO walkway blockage, ZERO wall clipping, ZERO lollipop shapes!).
  const soilMat=mat(0x2e271e,.97,.01);
  if(!far) hk.weathered(soilMat,0.7,1.4);
  // Stepped ashlar granite Bridges Street hillside retaining wall + coping + 5.0 m deep recessed soil bed (proud 2 cm inside coping!)
  box(ground,graniteDark,4.0,1.28,-20.5,35.6,2.56,5.00);
  box(ground,graniteStep,4.0,2.60,-20.5,35.8,.12,5.16);
  box(ground,soilMat,4.0,2.61,-20.5,34.4,.14,4.20);
  const P=window.HK_PROPS;
  for(const [tx,tz,th,sp,fm,ln,sd] of [
    [-8.6,-20.5,12.2,11.6,"dome",0.0,1847],      // Organic hillside tree behind Man Mo Temple (ref 03.jpg & 05.jpg!)
    [5.2,-20.5,13.4,12.8,"dome",0.0,1862],       // Tall lush organic hillside canopy behind Lit Shing Kung & Kung Sor (ref 03.jpg & 05.jpg!)
    [12.6,-20.5,12.4,11.2,"spreading",0.0,1908], // Lush organic hillside canopy behind Kung Sor & Shin Tak Kung (ref 03.jpg, 05.jpg & 20.jpg!)
    [19.2,-20.2,12.6,11.8,"lopsided",0.05,1924], // Organic Ladder Street shade tree overhanging upper stepped wall & stairs (ref 28.jpg!)
  ]){
    const banyan=P.tree({
      species:"banyan",height:th,spread:sp,form:fm,lean:ln,
      season:"summer",density:0.98,aerialRoots:0.0,seed:sd
    },detail);
    banyan.position.set(tx,2.46,tz);
    ground.add(banyan);
  }

  // Dedicated non-clickable neighbouring-buildings scenery group (shown in viewer & match street views,
  // hidden on map/mapExterior so it never overlaps OpenFreeMap extruded neighbour footprints on map-top.png!)
  const neighbour=new T.Group();
  neighbour.name="man-mo-temple_neighbour";
  kit.root.add(neighbour);

  // =========================================================================
  // 7. ATTACH CLOSE-DETAIL MODULE (ONLY in mapExterior & viewer — NEVER in distant "map"!)
  // =========================================================================
  const fine=far?null:window.manMoTempleDetails(kit,{
    detail,neighbour,FORE_Y,PORCH_Y,REAR_Y,vcNorm,roadY,
    qingBrick,interiorBrick,gableCoping,forecourtStucco,virtueStucco,limeMortar,
    granite,graniteDark,graniteStep,graniteMonolith,forecourtPaving,
    tileGreen,tileGreenBright,wallTileGreen,wallTileBright,tileRidge,slateRoof,
    crimsonWood,darkWood,goldLacquer,brassMat,bronzeDark,ironDark,redIron,whiteIron,
    stonePlaque,darkInterior,tileFloor,courtyardFloor,lanternGlow,amberGlow,redTagMat,
    asphalt,ladderAsphalt,roadKerbMat,paveStone,windowGlass,roofSpecs,tierSpecs,hipSpecs,wallCopingSpecs,ltGrp
  });

  // =========================================================================
  // 8. VIEWER CAMERA ANGLES (INCLUDING SCREEN DOOR, BELL/DRUM ALCOVE, MAIN ALTAR & LIT SHING KUNG!)
  // =========================================================================
  const views={
    orbit:{theta:-.52,phi:1.02,target:[0.8,3.8,1.2],span:26,frameWidth:46,mobile:{span:34,frameWidth:48}},
    front:{theta:-.06,phi:1.45,target:[0.6,4.6,11.0],distance:30.2,fieldOfView:54,mobile:{distance:37,fieldOfView:56}},
    portal:{theta:-.06,phi:1.50,target:[-8.24,3.1,11.2],distance:11.8,fieldOfView:46,mobile:{distance:15.5,fieldOfView:50}},
    litshing:{theta:.01,phi:1.54,target:[3.62,2.52,11.6],distance:10.6,fieldOfView:48,mobile:{distance:13.2,fieldOfView:52}},
    halls:{theta:.18,phi:1.46,target:[6.6,3.8,11.2],distance:16.2,fieldOfView:46,mobile:{distance:21,fieldOfView:50}},
    ladder:{theta:1.34,phi:1.44,target:[16.6,4.0,0.4],distance:12.6,fieldOfView:56,mobile:{distance:16,fieldOfView:58}},
    roofs:{theta:-.58,phi:.86,target:[-2.2,6.2,1.2],span:21,frameWidth:36,mobile:{span:28,frameWidth:42}},
    courtyard:{theta:.08,phi:1.50,target:[-8.24,2.95,-2.5],distance:5.8,fieldOfView:68,lightScale:[0.62,0.56,0.68],exposure:1.04,mobile:{distance:6.3,fieldOfView:72}},
    screen:{theta:.01,phi:1.80,target:[-8.24,3.62,6.20],distance:2.74,fieldOfView:86,lightScale:[0.74,0.68,0.82],exposure:1.08,mobile:{distance:2.85,fieldOfView:88}},
    alcove:{theta:1.48,phi:1.54,target:[-14.1,2.45,5.95],distance:3.95,fieldOfView:70,lightScale:[0.76,0.70,0.82],exposure:1.08,mobile:{distance:4.3,fieldOfView:72}},
    altar:{theta:.15,phi:1.54,target:[-8.45,2.85,-9.3],distance:5.45,fieldOfView:68,lightScale:[0.64,0.58,0.70],exposure:1.04,mobile:{distance:6.0,fieldOfView:72}},
    rear:{theta:2.82,phi:1.18,target:[0.5,4.5,-6.5],span:24,frameWidth:42,mobile:{span:32,frameWidth:46}},
    night:{theta:-.26,phi:1.40,target:[-2.5,3.8,11.0],distance:25,fieldOfView:45,lightScale:[0.30,0.27,0.38],exposure:0.96,mobile:{distance:33,fieldOfView:48}}
  };

  const root=done(views);
  fine?.after?.(root);
  // Keep flanking neighbour buildings visible in viewer & match.mjs (detail===undefined), hidden on map/mapExterior!
  neighbour.visible=!far&&!hk.atlas;
  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    const isInner=id==="courtyard"||id==="screen"||id==="alcove"||id==="altar";
    neighbour.visible=!far&&!hk.atlas&&id!=="orbit"&&id!=="roofs"&&id!=="rear";
    lanternGlow.emissiveIntensity=isNight?2.6:(isInner?2.4:1.45);
    amberGlow.emissiveIntensity=isNight?2.2:(isInner?2.1:1.25);
    if(hk.strength) hk.strength.value=isNight?0.15:(isInner?0.25:1.0);
    if(fine?.innerLights){
      for(const [lt,baseInt] of fine.innerLights) lt.intensity=isInner?baseInt*1.25:(isNight?baseInt*1.4:baseInt);
    }
  };
  return root;
};
