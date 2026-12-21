// 淺水灣影灣園 · The Repulse Bay (109 Repulse Bay Road, Southern District, Hong Kong, 1989)
// Architect: Kwan, Ng, Wong & Associates (關吳黃建築師事務所 · Anthony Ng 吳享洪) for
// The Hongkong and Shanghai Hotels, Ltd. (香港上海大酒店). Built on the site of the 1920–1982
// colonial Repulse Bay Hotel with faithful 1986 reconstruction of The Verandah (露台餐廳) & Arcade.
// Local metres with heading = 31.15°, origin = [114.19568, 22.23928], datum y = 0.0 m ≡ 20.3 mPD:
//   +Z faces 211.15° SSW (The Verandah, Front Lawn, Repulse Bay Road & Repulse Bay Beach)
//   -Z faces  31.15° NNE (Violet Hill wooded slope & Rear Tennis Clubhouse)
//   +X runs  121.15° ESE (along Verandah front wall, Harston, Dragon Gate & Nicholson)
//   -X runs  301.15° WNW (toward Taggart, De Ricou, outdoor pool & West Pavilion).
// Verified against LandsD CSDI Building WFS (mPD elevations & footprints), LandsD Z19–Z20
// orthophotos, OSM way/227779865, and 2012–2024 Wikimedia Commons photography.
window.buildRepulseBay=detail=>{
  const kit=window.makeLandmarkParts("repulse-bay",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box,tube,beam,face,slab,tree,body,base,roof,ground,done}=kit;

  // Helper wrappers using intuitive (y0, y1) and (baseY, h, rBot, rTop) so zero thickness bugs occur!
  const slabY=(g,m,poly,y0,y1)=>slab(g,m,poly,y0,y1-y0);
  const cyl=(g,m,x,yBot,z,rBot,rTop,h,n=far?8:16)=>tube(g,m,x,yBot+h/2,z,rBot,h,rTop,n);

  // =========================================================================
  // 1. CALIBRATED EXTERIOR & COLONIAL PALETTE (2012–2024 PHOTOS + Z20 ORTHO)
  // =========================================================================
  const waveWhite=mat(0xf2f6f8,.78,.02);       // Crisp bright white tiled facade (De Ricou & Taggart)
  const waveIce=mat(0xe0ecf4,.78,.02);         // Pale ice-blue-white tiled facade (Harston & Nicholson)
  const waveBlueBox=mat(0x6b8ea9,.74,.04);     // Signature powder/slate-blue projecting balcony boxes
  const waveShade=mat(0xc9d6df,.84,.02);       // Recessed soffits & rear wall base
  const dragonPeach=mat(0xeac5b6,.78,.02);     // Signature warm blush-peach Dragon Gate arched frame
  const holeYellow=mat(0xf4de92,.76,.02);      // Signature butter-yellow curved balconies inside Dragon Gate
  const holeCream=mat(0xf1eadb,.78,.02);       // West Harston wall Juliet balconies inside Dragon Gate
  const pilotisWhite=mat(0xebf0f2,.82,.02);    // Tall circular structural pilotis & curved transfer beam
  const retainStone=mat(0x9a9ea0,.88,.02);     // Sloped diamond-tiled stone retaining wall under pilotis

  // Reconstructed 1920s Colonial Repulse Bay Hotel / The Verandah palette
  const colCream=mat(0xe9e1cb,.84,.02);        // Warm cream-yellow textured colonial stucco
  const colTrim=mat(0xf5f1e6,.76,.02);         // Crisp ivory mouldings, parapets & columns
  const colGrey=mat(0x6d7277,.86,.03);         // Slate-grey stone coping, stringcourses & voussoirs
  const teakWood=mat(0x552e1b,.62,.05);        // Rich mahogany/teak casement windows & louvered shutters
  const awningGreen=mat(0x1f4b37,.78,.03);     // Classic forest-green colonial awnings & signage trim
  const clayTile=mat(0xc06243,.82,.02);        // Terracotta clay-tile hipped roofs (Verandah & West Pavilion)
  const marqueeWhite=mat(0xf4f2ec,.74,.02);    // Peaked white colonial Marquee event canopies
  const tentSand=mat(0xe3d2ad,.80,.02);        // Warm sand-beige peaked Seaview Terrace shade sails
  const ironDark=metal(0x252b2d,.38);          // Wrought-iron fan canopies, crest & railings
  const bronzeMetal=metal(0x6e5534,.34);       // Bronze address plaques & trim
  const aluFrame=metal(0xcad2d8,.30);          // Window frames & sky-pergola trims

  // Landscape, pool, tennis & road palette
  const plazaStone=mat(0xc2c0b8,.88,.02);      // Granite forecourt & terrace paving
  const courtTile=mat(0xa05a45,.86,.02);       // Courtyard terracotta-diamond tiles
  const lawnGreen=mat(0x4c7937,.95,.01);       // Manicured Front Lawn & podium grass
  const hillGreen=mat(0x3a5c30,.96,.01);       // Violet Hill wooded slope
  const poolWater=mat(0x36a6d0,.20,.08,{emissive:0x104c64,emissiveIntensity:.24});
  const poolTile=mat(0x7cc8e0,.66,.04);
  const tennisBlue=mat(0x326c82,.88,.01);      // Rear clubhouse rooftop blue-green tennis courts
  const tennisSkylight=mat(0xc2d6de,.36,.08,{transparent:true,opacity:0.78}); // Translucent curved canopy
  const roadMat=mat(0x474b50,.95,.01);         // Repulse Bay Road asphalt
  const sidewalkMat=mat(0xa8a69e,.92,.02);     // Street concrete sidewalk
  const roofDeck=mat(0x9a9890,.92,.01);        // Flat waterproof roof slabs
  const soilDark=mat(0x4b3f33,.96,.01);
  const redBloom=mat(0xbe2e3e,.76,.02);        // Crimson bougainvillea & urn flowers

  // Architectural glazing & warm interiors
  const resGlass=glass("reswin",0x1a2c38,.22,96,3.35);
  const colGlass=glass("colwin",0x1e2c34,.20,8,2.8);
  colGlass.transparent=true; colGlass.opacity=0.42; colGlass.depthWrite=false;
  const innerDark=mat(0x161d22,.94,.02);
  const warmLobby=mat(0xf8dea4,.36,0,{emissive:0xf4c468,emissiveIntensity:.72});
  const nightWarm=mat(0x222c34,.40,.08,{emissive:0xffcc70,emissiveIntensity:0.0});
  const nightCool=mat(0x1e2d38,.40,.08,{emissive:0xc4e8ff,emissiveIntensity:0.0});
  const nightPeach=mat(0xeac5b6,.76,.02,{emissive:0xffb894,emissiveIntensity:0.0});

  hk.masonry(colCream,1.6,0.9,0);
  hk.masonry(plazaStone,1.4,1.4,1);
  hk.masonry(roofDeck,2.4,2.4,1);
  hk.masonry(retainStone,0.9,0.9,0);

  // =========================================================================
  // 2. SURVEYED ELEVATIONS (y = 0.0 m ≡ 20.3 mPD) & EXACT CSDI WAVE CURVES
  // =========================================================================
  const Y={
    road:0.0,         // 20.3 mPD: Repulse Bay Road & Car Park entrance base
    arcade:5.7,       // 26.0 mPD: The Verandah, Shopping Arcade & Courtyard deck (CSDI 227685 top)
    verF1:9.8,        // 30.1 mPD: The Verandah 1/F dining terrace & top of twin grand stairs
    verParapet:13.8,  // 34.1 mPD: Verandah classical roof parapet (CSDI 136673 top 33.3 mPD + parapet)
    verRidge:16.8,    // 37.1 mPD: Verandah terracotta clay-tile hipped roof peak
    arcadeRoof:15.5,  // 35.8 mPD: Long rear 2-storey colonial Arcade cornice (CSDI 100715)
    poolDeck:16.5,    // 36.8 mPD: West outdoor swimming pool podium terrace
    eastDeck:15.8,    // 36.1 mPD: East playground terrace in front of diamond retaining wall
    retainTop:22.8,   // 43.1 mPD: Top of sloped diamond-stone retaining wall (base of pilotis)
    transferBot:31.1, // 51.4 mPD: Curved transfer beam soffit above tall circular pilotis
    bridgeBot:33.9,   // 54.2 mPD: Floor of 4-storey curved lower bridge under Dragon Gate
    holeBot:47.3,     // 67.6 mPD: Floor deck of giant 8-storey Feng Shui Hole (Dragon Gate)
    holeTop:74.1,     // 94.4 mPD: Springline of peach arched lintel at top of Dragon Gate
    upperBot:77.5,    // 97.8 mPD: Base of 6-storey upper sky-bridge above Dragon Gate
    nichRoof:97.6,    // 117.9 mPD: Continuous Harston-East & Nicholson roof crest (CSDI 155472)
    harsRoof:110.1,   // 130.4 mPD: Harston penthouse & corner pergola crown (CSDI 111561)
    dericRoof:132.6,  // 152.9 mPD: De Ricou west tower roof (CSDI 155470)
    taggRoof:135.8,   // 156.1 mPD: Taggart tallest peak (CSDI 155471)
    clubRoof:48.3,    // 68.6 mPD: Rear Tennis Clubhouse roof deck (CSDI 102167)
    fl:3.35           // Calibrated residential storey height matching CSDI & 2024 drone photo
  };

  // Exact LandsD CSDI sinusoidal front & rear wave control knots (heading = 31.15°)
  const FRONT_KNOTS=[
    [-61.4,-14.91],[-58.56,-16.32],[-55.66,-19.39],[-51.15,-23.41],[-47.09,-26.02],
    [-42.13,-28.25],[-34.65,-30.02],[-29.88,-30.32],[-24.22,-29.85],[-18.71,-28.52],
    [-13.47,-26.36],[-8.74,-23.36],[-6.16,-21.74],[-3.14,-20.28],[0.78,-19.03],
    [4.84,-18.39],[14.0,-18.32],[21.6,-18.26],[25.52,-17.16],[29.1,-15.84],
    [34.75,-13.53],[40.0,-11.38],[44.99,-9.34],[46.97,-8.53],[62.0,-8.55],[76.38,-8.57]
  ];
  const BACK_KNOTS=[
    [-61.4,-29.20],[-58.0,-31.80],[-53.0,-34.80],[-46.0,-37.40],[-39.0,-38.40],
    [-34.67,-38.45],[-26.5,-38.47],[-11.75,-38.51],[-6.4,-33.20],[-6.28,-27.75],
    [6.97,-27.80],[21.3,-27.65],[26.1,-27.41],[30.71,-26.04],[35.05,-23.60],
    [39.20,-21.21],[44.25,-19.04],[48.31,-18.17],[62.21,-17.89],[76.41,-17.84]
  ];

  function lerpCurve(knots,x){
    if(x<=knots[0][0]) return knots[0][1];
    if(x>=knots[knots.length-1][0]) return knots[knots.length-1][1];
    for(let i=0;i<knots.length-1;i++){
      const [x0,z0]=knots[i],[x1,z1]=knots[i+1];
      if(x>=x0&&x<=x1) return z0+(z1-z0)*(x-x0)/(x1-x0);
    }
    return knots[knots.length-1][1];
  }
  const zFront=x=>lerpCurve(FRONT_KNOTS,x);
  const zBack=x=>lerpCurve(BACK_KNOTS,x);
  function waveSlope(x){
    const dx=0.6;
    return (zFront(x+dx)-zFront(x-dx))/(2*dx);
  }
  // Smooth continuous roof crest profile along X matching CSDI heights & 2024 curved saddle
  function towerTopY(x){
    if(x<=-6.16){
      const u=(x+61.4)/55.24;
      return 134.0 - 3.6*Math.sin(pi*Math.pow(Math.max(0,Math.min(1,u)),0.92)) + 1.8*u;
    }
    if(x<=23.0) return Y.harsRoof;
    return Y.nichRoof;
  }

  function addWaveVolume(grp,mFront,mBack,mSide,xa,xb,y0,y1,steps,zFrontOff=0,zBackOff=0){
    const xs=[];
    for(let i=0;i<=steps;i++) xs.push(xa+(xb-xa)*i/steps);
    for(let i=0;i<steps;i++){
      const x0=xs[i],x1=xs[i+1];
      const f0=zFront(x0)+zFrontOff, f1=zFront(x1)+zFrontOff;
      const b0=zBack(x0)+zBackOff,   b1=zBack(x1)+zBackOff;
      face(grp,mFront,[x0,y0,f0],[x1,y0,f1],[x1,y1,f1],[x0,y1,f0]);
      face(grp,mBack,[x1,y0,b1],[x0,y0,b0],[x0,y1,b0],[x1,y1,b1]);
      face(grp,mSide,[x0,y1,f0],[x1,y1,f1],[x1,y1,b1],[x0,y1,b0]);
      face(grp,mSide,[x0,y0,b0],[x1,y0,b1],[x1,y0,f1],[x0,y0,f0]);
    }
    const fA=zFront(xa)+zFrontOff,bA=zBack(xa)+zBackOff;
    const fB=zFront(xb)+zFrontOff,bB=zBack(xb)+zBackOff;
    face(grp,mSide,[xa,y0,bA],[xa,y0,fA],[xa,y1,fA],[xa,y1,bA]);
    face(grp,mSide,[xb,y0,fB],[xb,y0,bB],[xb,y1,bB],[xb,y1,fB]);
  }

  function addFrontStrip(grp,m,xa,xb,y0,y1,steps,zOffIn,zOffOut){
    for(let i=0;i<steps;i++){
      const x0=xa+(xb-xa)*i/steps, x1=xa+(xb-xa)*(i+1)/steps;
      const fi0=zFront(x0)+zOffIn,  fi1=zFront(x1)+zOffIn;
      const fo0=zFront(x0)+zOffOut, fo1=zFront(x1)+zOffOut;
      face(grp,m,[x0,y0,fo0],[x1,y0,fo1],[x1,y1,fo1],[x0,y1,fo0]);
      face(grp,m,[x0,y1,fo0],[x1,y1,fo1],[x1,y1,fi1],[x0,y1,fi0]);
      face(grp,m,[x0,y0,fi0],[x1,y0,fi1],[x1,y0,fo1],[x0,y0,fo0]);
    }
  }

  function addBackStrip(grp,m,xa,xb,y0,y1,steps,zOffIn,zOffOut){
    for(let i=0;i<steps;i++){
      const x0=xa+(xb-xa)*i/steps, x1=xa+(xb-xa)*(i+1)/steps;
      const bi0=zBack(x0)+zOffIn,  bi1=zBack(x1)+zOffIn;
      const bo0=zBack(x0)+zOffOut, bo1=zBack(x1)+zOffOut;
      face(grp,m,[x1,y0,bo1],[x0,y0,bo0],[x0,y1,bo0],[x1,y1,bo1]);
      face(grp,m,[x1,y1,bo1],[x0,y1,bo0],[x0,y1,bi0],[x1,y1,bi1]);
    }
  }

  function addHipRoof(grp,m,x0,x1,z0,z1,yEave,yPeak,ridgeInset=0){
    const mx=(x0+x1)/2, mz=(z0+z1)/2;
    const w=x1-x0, d=z1-z0;
    const rx=w>=d?Math.max(0.05,(w-d)/2+ridgeInset):0.05;
    const rz=d>w?Math.max(0.05,(d-w)/2+ridgeInset):0.05;
    const p0=[x0,yEave,z1], p1=[x1,yEave,z1], p2=[x1,yEave,z0], p3=[x0,yEave,z0];
    if(w>=d){
      const rL=[mx-rx,yPeak,mz], rR=[mx+rx,yPeak,mz];
      face(grp,m,p0,p1,rR,rL);
      face(grp,m,p2,p3,rL,rR);
      face(grp,m,p1,p2,rR);
      face(grp,m,p3,p0,rL);
    } else {
      const rF=[mx,yPeak,mz+rz], rB=[mx,yPeak,mz-rz];
      face(grp,m,p1,p2,rB,rF);
      face(grp,m,p3,p0,rF,rB);
      face(grp,m,p0,p1,rF);
      face(grp,m,p2,p3,rB);
    }
  }

  // =========================================================================
  // 3. RESIDENTIAL SINUSOIDAL WAVE TOWER (4 BLOCKS + DRAGON GATE + PILOTIS)
  // =========================================================================
  // --- 3A. De Ricou (x: -61.4..-34.65) + Taggart (x: -34.65..-6.16) ---
  addWaveVolume(body,resGlass,waveShade,waveWhite,-61.4,-34.65,16.5,119.5,12,-0.38,0.0);
  addWaveVolume(body,resGlass,waveShade,waveWhite,-34.65,-6.16,16.5,119.5,12,-0.38,0.0);

  // Upper crown flanking the iconic 3-storey open Sky-Frame Portal (x in [-35.2, -24.8], y in [119.5, 130.6])
  addWaveVolume(body,resGlass,waveShade,waveWhite,-61.4,-35.2,119.5,132.8,10,-0.38,0.0);
  addWaveVolume(body,resGlass,waveShade,waveWhite,-24.8,-6.16,119.5,134.8,8,-0.38,0.0);
  // Roof parapet fascia curving smoothly over De Ricou–Taggart saddle
  for(let i=0;i<22;i++){
    const xa=-61.4+55.24*i/22, xb=-61.4+55.24*(i+1)/22;
    const ya=towerTopY(xa), yb=towerTopY(xb);
    const fa=zFront(xa)+0.22, fb=zFront(xb)+0.22;
    const ba=zFront(xa)-1.45, bb=zFront(xb)-1.45;
    face(roof,waveWhite,[xa,ya-1.2,fa],[xb,yb-1.2,fb],[xb,yb,fb],[xa,ya,fa]);
    face(roof,waveWhite,[xa,ya,fa],[xb,yb,fb],[xb,yb,bb],[xa,ya,ba]);
    face(roof,waveWhite,[xb,yb-1.2,bb],[xa,ya-1.2,ba],[xa,ya,ba],[xb,yb,bb]);
  }
  // Open rooftop white grid pergola trellis over De Ricou–Taggart Sky-Frame Portal
  for(let u=0;u<=4;u++){
    const xx=-35.2+10.4*u/4;
    const zf=zFront(xx)+0.15, zb=zBack(xx)+0.6;
    box(roof,waveWhite,xx,130.7,(zf+zb)/2,0.42,0.55,Math.abs(zf-zb));
  }
  for(let v=0;v<=3;v++){
    const f=v/3;
    const z0=zFront(-35.2)*(1-f)+zBack(-35.2)*f;
    const z1=zFront(-24.8)*(1-f)+zBack(-24.8)*f;
    beam(roof,waveWhite,[-35.2,130.7,z0],[-24.8,130.7,z1],0.42,0.52);
  }
  // Rounded curved West Prow of De Ricou (x = -63.4..-60.6, z = -15..-26)
  for(let i=0;i<8;i++){
    const a0=pi*0.5+pi*i/8, a1=pi*0.5+pi*(i+1)/8;
    const cx=-61.1, cz=-20.5, rx=2.3, rz=5.6;
    const x0=cx+rx*Math.cos(a0), z0=cz+rz*Math.sin(a0);
    const x1=cx+rx*Math.cos(a1), z1=cz+rz*Math.sin(a1);
    face(body,resGlass,[x0,16.5,z0],[x1,16.5,z1],[x1,133.2,z1],[x0,133.2,z0]);
    face(roof,waveWhite,[cx,133.2,cz],[x0,133.2,z0],[x1,133.2,z1]);
  }

  // --- 3B. Harston (x: -6.16..+23.0) + GIANT FENG SHUI HOLE (x: +23.0..+44.5) + Nicholson (x: +44.5..+76.4) ---
  addWaveVolume(body,resGlass,waveShade,waveIce,-6.16,23.0,Y.bridgeBot,Y.nichRoof,10,-0.38,0.0);
  addWaveVolume(body,resGlass,waveShade,waveIce,4.5,23.0,Y.nichRoof,Y.harsRoof,6,-0.38,0.0);
  // Harston west corner open Sky-Frame Pergola (x: -6.16..+4.5, y: 97.6..110.1 m)
  addFrontStrip(roof,waveIce,-6.16,4.5,Y.harsRoof-0.95,Y.harsRoof,4,-0.55,0.22);
  addFrontStrip(roof,waveIce,-6.16,4.5,Y.nichRoof+5.8,Y.nichRoof+6.5,4,-0.55,0.22);
  for(let u=0;u<=4;u++){
    const xx=-6.16+10.66*u/4;
    const zf=zFront(xx)+0.10, zb=zBack(xx)+0.5;
    box(roof,waveIce,xx,Y.harsRoof-0.4,(zf+zb)/2,0.40,0.55,Math.abs(zf-zb));
    if(u===0||u===2||u===4) box(body,waveIce,xx,(Y.nichRoof+Y.harsRoof)/2,zf-0.1,0.55,Y.harsRoof-Y.nichRoof,0.65);
  }
  for(let v=0;v<=3;v++){
    const f=v/3;
    const z0=zFront(-6.16)*(1-f)+zBack(-6.16)*f;
    const z1=zFront(4.5)*(1-f)+zBack(4.5)*f;
    beam(roof,waveIce,[-6.16,Y.harsRoof-0.4,z0],[4.5,Y.harsRoof-0.4,z1],0.40,0.50);
  }

  // Lower 4-storey bridge BELOW Giant Feng Shui Hole + Upper 6-storey sky-bridge ABOVE + Nicholson East wing
  addWaveVolume(body,resGlass,waveShade,waveIce,23.0,44.5,Y.bridgeBot,Y.holeBot,8,-0.38,0.0);
  addWaveVolume(body,resGlass,waveShade,waveIce,23.0,44.5,Y.upperBot,Y.nichRoof,8,-0.38,0.0);
  addWaveVolume(body,resGlass,waveShade,waveIce,44.5,76.4,Y.bridgeBot,Y.nichRoof,10,-0.38,0.0);

  // Distant fallback for Peach-Blush Dragon Gate Arch & Yellow Hole Balconies (close uses Blender!)
  if(far){
    addWaveVolume(body,dragonPeach,dragonPeach,dragonPeach,22.4,45.2,Y.holeTop,Y.upperBot,8,0.28,-0.18);
    addWaveVolume(body,dragonPeach,dragonPeach,dragonPeach,22.4,23.3,Y.holeBot,Y.upperBot,1,0.28,-0.18);
    addWaveVolume(body,dragonPeach,dragonPeach,dragonPeach,44.3,45.2,Y.holeBot,Y.upperBot,1,0.28,-0.18);
    for(let k=0;k<8;k++){
      const yb=Y.holeBot+0.6+k*Y.fl;
      box(body,holeYellow,42.8,yb+0.55,zFront(43.5)-3.6,3.0,1.15,5.0);
    }
  } else {
    const zfH=zFront(44.2)-0.6, zbH=zBack(44.2)+1.0;
    face(body,resGlass,[44.22,Y.holeBot,zfH],[44.22,Y.holeBot,zbH],[44.22,Y.holeTop,zbH],[44.22,Y.holeTop,zfH]);
    for(let k=0;k<=8;k++){
      const yy=Y.holeBot+k*Y.fl;
      box(body,holeYellow,44.18,yy,(zfH+zbH)/2,0.30,0.42,Math.abs(zfH-zbH));
    }
    const zfW=zFront(23.1)-0.2, zbW=zBack(23.1)+0.2;
    face(body,dragonPeach,[23.22,Y.holeBot,zbW],[23.22,Y.holeBot,zfW],[23.22,Y.holeTop,zfW],[23.22,Y.holeTop,zbW]);
  }

  // Sweeping Curved White Transfer Beam & Tall Open Circular Pilotis under Harston & Nicholson!
  const nTrans=18;
  for(let i=0;i<nTrans;i++){
    const x0=-6.0+82.4*i/nTrans, x1=-6.0+82.4*(i+1)/nTrans;
    const lift=x=>1.65*Math.exp(-Math.pow((x-28)/14,2));
    const yb0=Y.transferBot+lift(x0), yb1=Y.transferBot+lift(x1);
    const f0=zFront(x0)+0.28, f1=zFront(x1)+0.28;
    const b0=zBack(x0)-0.15,  b1=zBack(x1)-0.15;
    face(body,pilotisWhite,[x0,yb0,f0],[x1,yb1,f1],[x1,Y.bridgeBot,f1],[x0,Y.bridgeBot,f0]);
    face(body,pilotisWhite,[x1,yb1,b1],[x0,yb0,b0],[x0,Y.bridgeBot,b0],[x1,Y.bridgeBot,b1]);
    face(body,waveShade,[x0,yb0,b0],[x1,yb1,b1],[x1,yb1,f1],[x0,yb0,f0]);
  }
  // Tall white circular structural pilotis columns embedded solidly into podium & eastern retaining plateau!
  const pilotisXs=[-3.5, 4.5, 12.5, 22.8, 33.5, 44.8, 55.5, 66.0, 74.0];
  for(const px of pilotisXs){
    const zf=zFront(px)-1.35, zb=zBack(px)+1.5;
    const yBase=px<22?15.5:19.5;
    const yTop=Y.bridgeBot-0.2;
    cyl(body,pilotisWhite,px,yBase,zf,0.88,0.88,yTop-yBase,far?8:16);
    cyl(body,pilotisWhite,px,yBase,zb,0.88,0.88,yTop-yBase,far?8:16);
  }
  // Recessed residential lobby behind Harston pilotis (x in [-4, 18])
  box(body,waveShade,6.5,24.8,zBack(6.5)+2.8,20.0,13.0,3.2);
  box(body,resGlass,6.5,25.5,zBack(6.5)+4.5,14.0,5.2,0.3);

  // --- 3C. Iconic Horizontal Floor Bands, Vertical Waffle Mullions & Powder-Blue Balcony Boxes! ---
  const floorStep=far?2:1;
  for(let y=17.4;y<132.5;y+=Y.fl*floorStep){
    const hBand=far?1.25:1.02;
    if(y<119.5){
      addFrontStrip(body,waveWhite,-61.4,-6.16,y,y+hBand,far?10:18,-0.40,0.34);
    } else {
      addFrontStrip(body,waveWhite,-61.4,-35.2,y,y+hBand,far?5:8,-0.40,0.34);
      addFrontStrip(body,waveWhite,-24.8,-6.16,y,y+hBand,far?4:6,-0.40,0.34);
    }
  }
  for(let y=Y.bridgeBot;y<Y.nichRoof;y+=Y.fl*floorStep){
    const hBand=far?1.25:1.04;
    if(y<Y.holeBot-0.3 || y>=Y.upperBot-0.3){
      addFrontStrip(body,waveIce,-6.16,76.4,y,y+hBand,far?12:24,-0.40,0.34);
    } else {
      addFrontStrip(body,waveIce,-6.16,23.0,y,y+hBand,far?5:9,-0.40,0.34);
      addFrontStrip(body,waveIce,44.5,76.4,y,y+hBand,far?5:9,-0.40,0.34);
    }
  }
  for(let y=Y.nichRoof;y<Y.harsRoof;y+=Y.fl){
    addFrontStrip(body,waveIce,4.5,23.0,y,y+0.96,6,-0.40,0.34);
  }
  // Articulated rear corridor horizontal floor ribbons & window slits on -Z facade (close only!)
  if(!far){
    for(let y=24.0;y<130.0;y+=Y.fl*2){
      addBackStrip(body,waveWhite,-60.0,-6.5,y,y+0.78,10,0.0,-0.32);
    }
    for(let y=Y.bridgeBot+1.0;y<Y.nichRoof-1.0;y+=Y.fl*2){
      if(y<Y.holeBot-0.5||y>=Y.upperBot-0.5){
        addBackStrip(body,waveIce,-6.0,75.8,y,y+0.78,14,0.0,-0.32);
      } else {
        addBackStrip(body,waveIce,-6.0,22.8,y,y+0.78,5,0.0,-0.32);
        addBackStrip(body,waveIce,44.8,75.8,y,y+0.78,5,0.0,-0.32);
      }
    }
  }

  // Instanced vertical structural waffle piers + staggered powder-blue balcony boxes + night windows
  const pierGeo=new T.BoxGeometry(0.62,1.0,0.72);
  const boxBalGeo=new T.BoxGeometry(3.45,1.06,1.12);
  const nightWinGeo=new T.BoxGeometry(2.15,1.88,0.12);
  const dummy=new T.Object3D();
  const whitePiers=[], icePiers=[], blueBoxes=[], warmWins=[], coolWins=[];
  const rng=hk.rng(19890109);

  const bayPitch=far?4.4:2.85;
  for(let x=-60.2;x<=75.6;x+=bayPitch){
    const ang=-Math.atan(waveSlope(x));
    const z=zFront(x)+0.02;
    if(x<-6.16){
      const yMin=16.5;
      const inSkyPortal=(x>-35.2&&x<-24.8);
      const yMax=inSkyPortal?119.5:towerTopY(x)-0.6;
      whitePiers.push([x,(yMin+yMax)/2,z,yMax-yMin,ang]);
    } else if(x>=23.0&&x<=44.5){
      icePiers.push([x,(Y.bridgeBot+Y.holeBot)/2,z,Y.holeBot-Y.bridgeBot,ang]);
      icePiers.push([x,(Y.upperBot+Y.nichRoof)/2,z,Y.nichRoof-Y.upperBot,ang]);
    } else {
      const yMax=(x>=4.5&&x<=23.0)?Y.harsRoof:Y.nichRoof;
      icePiers.push([x,(Y.bridgeBot+yMax)/2,z,yMax-Y.bridgeBot,ang]);
    }
  }

  const blueBayXs=[-1.8, 3.2, 10.5, 16.8, 28.5, 38.2, 50.8, 58.6, 65.8, 72.2];
  for(let flIdx=0;flIdx<20;flIdx++){
    const yb=Y.bridgeBot+flIdx*Y.fl+0.55;
    if(yb>Y.nichRoof-1.0) break;
    for(let bi=0;bi<blueBayXs.length;bi++){
      const bx=blueBayXs[bi];
      if(bx>22.2&&bx<45.2&&yb>=Y.holeBot-0.5&&yb<Y.upperBot-0.5) continue;
      if((flIdx+bi)%2===0) blueBoxes.push([bx,yb,zFront(bx)+0.62,-Math.atan(waveSlope(bx))]);
    }
  }

  if(!far){
    for(let x=-58.5;x<=73.8;x+=3.45){
      const ang=-Math.atan(waveSlope(x));
      const z=zFront(x)-0.28;
      const yStart=x<-6.16?19.5:Y.bridgeBot+1.6;
      const yEnd=x<-6.16?((x>-35.2&&x<-24.8)?118.5:towerTopY(x)-2.0):((x>=4.5&&x<=23.0)?Y.harsRoof-2.0:Y.nichRoof-2.0);
      for(let yy=yStart;yy<yEnd;yy+=Y.fl){
        if(x>22.0&&x<45.4&&yy>=Y.holeBot-0.6&&yy<Y.upperBot-0.4) continue;
        const r=rng();
        if(r<0.24) warmWins.push([x,yy+0.7,z,ang]);
        else if(r<0.34) coolWins.push([x,yy+0.7,z,ang]);
      }
    }
  }

  function flushInst(grp,geo,m,list,scaleY=false){
    if(!list.length) return;
    const im=new T.InstancedMesh(geo,m,list.length);
    for(let i=0;i<list.length;i++){
      const it=list[i];
      if(scaleY){
        dummy.position.set(it[0],it[1],it[2]);
        dummy.rotation.set(0,it[4],0);
        dummy.scale.set(1,it[3],1);
      } else {
        dummy.position.set(it[0],it[1],it[2]);
        dummy.rotation.set(0,it[3],0);
        dummy.scale.set(1,1,1);
      }
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    }
    im.instanceMatrix.needsUpdate=true;
    grp.add(im);
  }
  flushInst(body,pierGeo,waveWhite,whitePiers,true);
  flushInst(body,pierGeo,waveIce,icePiers,true);
  flushInst(body,boxBalGeo,waveBlueBox,blueBoxes,false);
  flushInst(body,nightWinGeo,nightWarm,warmWins,false);
  flushInst(body,nightWinGeo,nightCool,coolWins,false);

  // --- 3D. Four Rear Service / Lift Core Towers & Rooftop Terraces (Exact LandsD CSDI!) ---
  const REAR_CORES=[
    {name:"DeRicouCore", x0:-59.8, x1:-45.4, z0:-44.2, z1:-35.5, y0:18.0, y1:132.4, m:waveWhite, mechH:2.8},
    {name:"TaggartCore", x0:-26.6, x1:-11.8, z0:-49.2, z1:-38.4, y0:18.0, y1:133.2, m:waveWhite, mechH:2.8},
    {name:"HarstonCore", x0:6.9,   x1:21.2,  z0:-37.7, z1:-27.7, y0:22.0, y1:110.1, m:waveIce,   mechH:3.2},
    {name:"NichCore",    x0:48.3,  x1:62.4,  z0:-28.3, z1:-17.9, y0:23.0, y1:97.6,  m:waveIce,   mechH:3.8}
  ];
  for(const rc of REAR_CORES){
    const w=rc.x1-rc.x0, d=rc.z1-rc.z0, cx=(rc.x0+rc.x1)/2, cz=(rc.z0+rc.z1)/2;
    box(body,rc.m,cx,(rc.y0+rc.y1)/2,cz,w,rc.y1-rc.y0,d);
    box(roof,rc.m,cx,rc.y1+rc.mechH/2,cz,w*0.86,rc.mechH,d*0.82);
    box(roof,roofDeck,cx,rc.y1+rc.mechH+0.08,cz,w*0.76,0.16,d*0.72);
    box(body,resGlass,cx,(rc.y0+rc.y1)/2,rc.z0-0.06,2.2,rc.y1-rc.y0-4.0,0.14);
    if(!far){
      for(let yy=rc.y0+6.0;yy<rc.y1-2.0;yy+=Y.fl*2){
        box(body,waveShade,cx,yy,rc.z0-0.12,w-1.2,0.52,0.28);
      }
    }
  }
  box(roof,clayTile,67.5,Y.nichRoof+0.12,-13.2,14.5,0.24,7.2);
  box(roof,roofDeck,-47.5,132.65,-34.2,21.0,0.24,7.5);
  box(roof,roofDeck,-19.2,135.2,-34.0,18.0,0.24,7.5);
  box(roof,roofDeck,14.0,110.15,-23.0,17.5,0.24,7.8);

  // Rear Hillside Clubhouse & 3 Rooftop Blue-Green Tennis Courts (CSDI 102167: Base 36.1, Top 68.6 mPD -> y=16.0..48.3 m!)
  const clubPoly=[
    [-81.1,-83.6],[-62.7,-83.4],[-57.2,-93.0],[-47.0,-92.7],[-42.6,-86.7],
    [-35.0,-76.9],[-10.0,-74.5],[-4.0,-65.5],[-4.1,-57.5],[-26.5,-60.9],
    [-47.1,-57.8],[-64.1,-48.6],[-75.1,-39.3],[-81.2,-39.1]
  ];
  slabY(body,waveShade,clubPoly,16.0,Y.clubRoof);
  slabY(roof,waveWhite,clubPoly,Y.clubRoof,Y.clubRoof+0.65);
  // 3 Blue-Green Tennis Courts clearly visible atop the Clubhouse roof (y = 48.95 m, Z20 ortho!)
  // Court 1 (West covered indoor court with curved translucent skylight pavilion!)
  box(roof,tennisBlue,-66.2,Y.clubRoof+0.82,-62.2,21.0,0.32,33.0);
  box(roof,tennisSkylight,-66.2,Y.clubRoof+3.4,-62.2,22.0,4.8,34.0);
  // Court 2 (Center outdoor blue-green tennis court)
  box(roof,tennisBlue,-44.5,Y.clubRoof+0.82,-71.8,17.0,0.32,32.0);
  // Court 3 (East outdoor blue-green tennis court, angled cleanly along east clubhouse wing)
  const c3=new T.Mesh(new T.BoxGeometry(26.5,0.32,14.8),tennisBlue);
  c3.position.set(-22.5,Y.clubRoof+0.82,-66.5);
  c3.rotation.y=-0.04;
  roof.add(c3);
  // Crisp white rear architectural horizontal cornice bands along Clubhouse facade
  for(const cy of [24.0, 32.0, 40.0, 47.6]) slabY(body,waveWhite,clubPoly,cy,cy+0.65);

  // =========================================================================
  // 4. STEPPED RECREATIONAL PODIUM DECKS (POOL, CHINESE GARDEN & RETAINING WALL)
  // =========================================================================
  // West Swimming Pool Podium Terrace (x: -58..+5, z: -24..+1.6, y = 5.7..16.5 m)
  box(base,colCream,-26.5,11.1,-10.5,63.0,10.8,24.5);
  box(base,plazaStone,-26.5,Y.poolDeck+0.08,-10.5,62.4,0.16,23.8);
  // Iconic Freeform/Kidney-Shaped Turquoise Swimming Pool (exact height 0.28 m above deck!)
  const poolOuter=[
    [-48.0,-15.5],[-46.2,-19.8],[-41.0,-21.4],[-35.0,-20.0],[-31.0,-16.8],
    [-25.0,-16.2],[-17.5,-13.2],[-10.5,-8.6],[-5.5,-5.5],[-6.8,-2.8],
    [-14.5,-4.0],[-22.5,-7.6],[-31.5,-9.5],[-40.5,-10.2],[-46.5,-12.2]
  ];
  slabY(base,colTrim,poolOuter,Y.poolDeck+0.08,Y.poolDeck+0.34);
  slabY(base,poolWater,poolOuter.map(([x,z])=>[x*0.97-0.8,z*0.95-0.5]),Y.poolDeck+0.12,Y.poolDeck+0.38);
  // White square pool island cabana inside the west lobe of the pool (Z20 orthophoto!)
  box(base,colTrim,-41.6,Y.poolDeck+0.52,-16.0,5.2,0.52,4.8);
  box(base,poolTile,-41.6,Y.poolDeck+0.82,-16.0,3.2,0.14,3.0);
  // Dark timber poolside shade pergola along north edge of pool
  box(base,teakWood,-24.0,Y.poolDeck+3.1,-19.5,24.0,0.32,4.2);
  for(let px=-34.5;px<=-13.5;px+=5.25) box(base,teakWood,px,Y.poolDeck+1.55,-19.5,0.28,3.1,0.28);

  // Central Chinese Rockery Garden & Ivy Courtyard (x: +5..+24, z: -16..+1.6, Photo 17_)
  box(base,hillGreen,14.5,10.5,-7.2,19.0,10.2,17.2);
  box(base,poolWater,14.5,15.72,-6.8,10.5,0.18,7.8);
  box(base,teakWood,14.5,16.15,-6.8,2.2,0.24,8.6);

  // East Playground Deck & Iconic Sloped Diamond-Stone Retaining Wall extending solidly under ALL Nicholson pilotis!
  box(base,colCream,50.5,10.8,-5.5,54.0,10.0,15.5);
  box(base,plazaStone,50.5,Y.eastDeck+0.08,-3.5,53.5,0.16,10.2);
  // Solid grounded retaining embankment core under all eastern pilotis (x in [23.5, 77.5], z in [-21.5, -8.5], y in [15.5, 22.6])
  box(base,colCream,50.5,19.05,-14.8,54.0,7.1,12.6);
  box(base,plazaStone,50.5,22.68,-14.8,54.0,0.22,12.6);
  const rwPts=[[22.0,18.2],[28.5,22.8],[73.5,22.8],[77.5,21.8]];
  for(let i=0;i<rwPts.length-1;i++){
    const [x0,y0]=rwPts[i],[x1,y1]=rwPts[i+1];
    const zBot=-5.2, zTop=-8.8;
    face(base,retainStone,[x0,Y.eastDeck,zBot],[x1,Y.eastDeck,zBot],[x1,y1,zTop],[x0,y0,zTop]);
    face(base,plazaStone,[x0,y0,zTop],[x1,y1,zTop],[x1,y1,-21.2],[x0,y0,-21.2]);
  }
  // Close east & west sloped end flanks of the diamond retaining embankment
  face(base,retainStone,[77.5,Y.eastDeck,-5.2],[77.5,Y.eastDeck,-21.2],[77.5,21.8,-21.2],[77.5,21.8,-8.8]);
  face(base,retainStone,[22.0,Y.eastDeck,-8.8],[22.0,Y.eastDeck,-5.2],[22.0,18.2,-8.8]);
  box(base,colTrim,51.0,22.92,-8.8,45.4,0.28,0.45);
  for(let i=0;i<6;i++){
    const wx=29.5+i*5.3, wz=-7.7;
    box(base,colTrim,wx,20.8,wz,1.65,1.65,0.55);
    box(base,innerDark,wx,20.8,wz+0.08,1.25,1.25,0.48);
  }

  // =========================================================================
  // 5. RECONSTRUCTED 1920s COLONIAL VERANDAH, ARCADE, COURTYARD & MARQUEE
  // =========================================================================
  // --- 5A. Main Podium Base Deck (CSDI 227685: y = 0.0..5.7 m ≡ 20.3..26.0 mPD) ---
  const podiumPoly=[
    [-58.0, 2.0],[78.0, 2.0],[84.0, 22.0],[78.0, 44.0],
    [46.0, 52.0],[24.0, 57.5],[-21.5, 64.5],[-56.0, 52.0]
  ];
  slabY(base,colCream,podiumPoly,0.0,Y.arcade);
  slabY(base,plazaStone,podiumPoly,Y.arcade,Y.arcade+0.12);

  // --- 5B. Long 2-Storey Rear Colonial Arcade Gallery (CSDI 100715: X in [-39.6, +73.3], Z in [1.6, 11.8]) ---
  box(body,colCream,-15.15,(Y.arcade+Y.arcadeRoof)/2,6.65,48.9,Y.arcadeRoof-Y.arcade,9.8);
  box(body,colCream,50.05,(Y.arcade+Y.arcadeRoof)/2,6.65,46.5,Y.arcadeRoof-Y.arcade,9.8);
  box(body,colCream,18.05,(Y.arcade+Y.arcadeRoof)/2,7.6,17.5,Y.arcadeRoof-Y.arcade,6.2);
  box(roof,colTrim,16.85,Y.arcadeRoof+0.35,6.65,113.4,0.70,10.2);
  box(roof,roofDeck,16.85,Y.arcadeRoof+0.42,6.65,111.5,0.22,8.8);
  for(let ax=-37.5;ax<=71.5;ax+=4.2){
    if(ax>8.5&&ax<27.5) continue;
    box(body,colTrim,ax,Y.arcade+2.3,11.45,0.68,4.6,0.85);
    box(body,colGrey,ax,Y.arcade+4.65,11.55,0.86,0.26,0.96);
    if(ax<70.0&&!(ax+2.1>8.5&&ax+2.1<27.5)){
      box(body,warmLobby,ax+2.1,Y.arcade+2.1,10.75,3.2,3.6,0.18);
      box(body,colGlass,ax+2.1,Y.arcade+2.1,10.90,3.2,3.6,0.10);
      box(body,teakWood,ax+2.1,Y.arcade+6.8,11.52,2.15,2.55,0.22);
      box(body,colGlass,ax+2.1,Y.arcade+6.8,11.60,1.75,2.15,0.10);
    }
  }
  // Photo 14_: Three tall arched dark-teak louvered shutters on Fountain Courtyard north wall!
  for(const sx of [13.5, 18.05, 22.6]){
    box(body,teakWood,sx,Y.arcade+3.8,10.78,2.65,4.2,0.24);
    box(body,colGrey,sx,Y.arcade+1.65,10.88,2.95,0.22,0.34);
    if(!far){
      for(let ly=Y.arcade+2.0;ly<Y.arcade+5.6;ly+=0.26)
        box(body,innerDark,sx,ly,10.90,2.35,0.06,0.06);
    }
  }
  // Semicircular stained-glass lunette above center courtyard window (Photo 14_!)
  const lunette=new T.Mesh(new T.CylinderGeometry(0.88,0.88,0.26,14,1,false,0,pi),teakWood);
  lunette.position.set(18.05,Y.arcade+7.05,10.76);
  lunette.rotation.x=pi/2;
  lunette.rotation.z=-pi/2;
  body.add(lunette);

  // --- 5C. U-Shaped Reconstructed Colonial Verandah Front Building (CSDI 136673: X in [-10.2, +46.3], Z in [11.6, 42.0]) ---
  box(body,colCream,18.15,(Y.arcade+Y.verParapet)/2,34.1,53.9,Y.verParapet-Y.arcade,15.8);
  box(body,colCream,0.5,(Y.arcade+Y.verParapet-0.8)/2,19.0,18.6,Y.verParapet-0.8-Y.arcade,14.5);
  box(body,colCream,35.7,(Y.arcade+Y.verParapet-0.8)/2,19.0,18.8,Y.verParapet-0.8-Y.arcade,14.5);
  // Courtyard interior side walls windows (West & East wings facing into Fountain Courtyard!)
  for(const cz of [14.8, 19.0, 23.2]){
    box(body,teakWood,9.85,Y.arcade+2.2,cz,0.24,3.4,2.2);
    box(body,warmLobby,9.80,Y.arcade+2.2,cz,0.14,3.0,1.8);
    box(body,teakWood,26.25,Y.arcade+2.2,cz,0.24,3.4,2.2);
    box(body,warmLobby,26.30,Y.arcade+2.2,cz,0.14,3.0,1.8);
    box(body,teakWood,9.85,Y.verF1+1.5,cz,0.22,2.4,1.9);
    box(body,teakWood,26.25,Y.verF1+1.5,cz,0.22,2.4,1.9);
  }

  // Classical white stringcourse cornices & slate-grey banding wrapping The Verandah
  box(body,colGrey,18.15,Y.verF1-0.18,34.1,54.6,0.38,16.4);
  box(body,colTrim,18.15,Y.verParapet-0.25,34.1,54.8,0.52,16.5);
  box(roof,roofDeck,18.15,Y.verParapet-0.4,34.1,53.2,0.30,15.2);
  box(roof,roofDeck,0.5,Y.verParapet-1.0,19.0,17.8,0.25,13.8);
  box(roof,roofDeck,35.7,Y.verParapet-1.0,19.0,18.0,0.25,13.8);

  // Iconic Terracotta Clay-Tile Hipped Roof over The Verandah + Central Cross-Wing (02_2024 & Z20!)
  addHipRoof(roof,clayTile,-2.2,38.5,28.4,36.8,Y.verParapet-0.3,Y.verRidge,0.0);
  addHipRoof(roof,clayTile,12.8,23.5,25.6,33.2,Y.verParapet-0.3,Y.verRidge-0.4,0.0);
  box(roof,colTrim,18.15,Y.verRidge+0.06,32.6,32.6,0.24,0.34);
  box(roof,colTrim,6.2,Y.verParapet+1.4,37.8,1.15,2.4,1.15);
  box(roof,colTrim,30.1,Y.verParapet+1.4,37.8,1.15,2.4,1.15);
  box(roof,colTrim,18.15,Y.verParapet+0.68,41.85,54.4,1.35,0.45);
  box(roof,colGrey,18.15,Y.verParapet+1.40,41.85,54.7,0.20,0.58);

  // Flanking South Colonial Verandah Colonnade Bays (X in [-8.0, +10.2] & [+26.0, +44.5], Z = 42.0)
  const verBays=[-6.2,-2.2,1.8,5.8,9.2, 27.0,30.4,34.4,38.4,42.4];
  for(const vx of verBays){
    box(body,colTrim,vx,Y.arcade+2.05,42.05,0.68,4.1,0.72);
    box(body,colTrim,vx,Y.verF1+1.95,42.05,0.62,3.9,0.68);
  }
  const verWinXs=[-4.2,-0.2,3.8,7.5, 28.7,32.4,36.4,40.4];
  for(const wx of verWinXs){
    box(body,warmLobby,wx,Y.arcade+1.9,41.45,2.95,3.2,0.16);
    box(body,colGlass,wx,Y.arcade+1.9,41.58,2.95,3.2,0.10);
    const awn=new T.Mesh(new T.BoxGeometry(3.25,0.16,1.55),awningGreen);
    awn.position.set(wx,Y.arcade+3.72,42.55);
    awn.rotation.x=0.38;
    body.add(awn);
    box(body,warmLobby,wx,Y.verF1+1.95,41.52,2.75,3.1,0.16);
    box(body,teakWood,wx,Y.verF1+1.95,41.72,2.85,3.2,0.12);
    box(body,colGlass,wx,Y.verF1+1.95,41.79,2.45,2.75,0.08);
  }

  // --- 5D. ICONIC GRAND CENTRAL VERANDAH PORTICO & TWIN STAIRCASES (Photo 12_ + CSDI 102815/102951/103085!) ---
  box(body,colCream,18.12,(Y.arcade+Y.verF1)/2,43.65,6.35,Y.verF1-Y.arcade,3.45);
  box(body,colGrey,18.12,Y.verF1+0.12,43.65,6.65,0.34,3.68);
  // Central Semicircular Arched Glass Window beneath portico landing + lush tropical bed (Photo 12_!)
  const archBack=new T.Mesh(new T.CircleGeometry(2.36,22,0,pi),innerDark);
  archBack.position.set(18.12,Y.arcade+0.62,45.395);
  body.add(archBack);
  const archGlass=new T.Mesh(new T.CircleGeometry(2.30,22,0,pi),colGlass);
  archGlass.position.set(18.12,Y.arcade+0.62,45.415);
  body.add(archGlass);
  const archRim=new T.Mesh(new T.RingGeometry(2.26,2.40,22,1,0,pi),ironDark);
  archRim.position.set(18.12,Y.arcade+0.62,45.425);
  body.add(archRim);
  box(base,lawnGreen,18.12,Y.arcade+0.42,46.05,5.8,0.62,1.15);
  box(base,colGrey,18.12,Y.arcade+0.28,46.66,6.0,0.36,0.16);
  for(let k=0;k<7;k++){
    const a=-pi*0.42+pi*0.84*k/6;
    const vx=18.12+2.65*Math.sin(a), vy=Y.arcade+0.6+2.65*Math.cos(a);
    const vs=new T.Mesh(new T.BoxGeometry(0.42,0.72,0.36),colGrey);
    vs.position.set(vx,vy,45.44);
    vs.rotation.z=-a;
    body.add(vs);
  }
  // Upper 1/F Verandah Grand Portico Facade & Raised Crown Parapet with French muntin mullions
  box(body,colCream,18.12,Y.verF1+2.45,42.3,7.6,4.9,1.2);
  box(body,colTrim,18.12,Y.verParapet+1.65,42.25,7.2,2.1,1.0);
  box(body,warmLobby,18.12,Y.verF1+2.2,42.92,4.6,3.8,0.16);
  box(body,teakWood,18.12,Y.verF1+2.2,43.02,4.8,3.95,0.14);
  box(body,colGlass,18.12,Y.verF1+2.2,43.08,4.3,3.5,0.08);
  if(!far){
    for(const mx of [-1.4, 0, 1.4]) box(body,teakWood,18.12+mx,Y.verF1+2.2,43.13,0.10,3.6,0.06);
    for(const my of [-0.9, 0.2, 1.1]) box(body,teakWood,18.12,Y.verF1+2.2+my,43.13,4.4,0.10,0.06);
  }
  // Slender flagpole & dark-blue house flag rising behind central parapet (02_2024 & 12_!)
  cyl(roof,colTrim,18.12,Y.verParapet+2.2,41.6,0.06,0.04,7.8,10);
  box(roof,mat(0x1f3558,.75,.04),19.25,Y.verParapet+9.1,41.6,2.15,1.25,0.06);

  // Twin Symmetrical Granite Grand Staircases (West: X in [10.8, 15.0], East: X in [21.3, 25.5], Z: 42.0..48.9!)
  for(const side of [-1, 1]){
    const sx=side<0?12.90:23.38;
    const nSteps=far?8:15;
    for(let s=0;s<nSteps;s++){
      const t=s/nSteps;
      const sy=Y.arcade+(Y.verF1-Y.arcade)*(t+0.5/nSteps);
      const sz=48.85-6.6*t;
      box(body,plazaStone,sx,sy,sz,3.85,(Y.verF1-Y.arcade)/nSteps+0.15,0.62);
    }
    for(const es of [-2.05, 2.05]){
      box(body,colCream,sx+es,Y.arcade+1.7,45.5,0.52,3.4,6.4);
      box(body,colGrey,sx+es,Y.arcade+3.45,45.5,0.62,0.22,6.55);
      box(body,colCream,sx+es,Y.arcade+2.55,48.6,0.72,5.1,0.72);
      box(body,colGrey,sx+es,Y.arcade+5.18,48.6,0.86,0.24,0.86);
    }
    box(body,colCream,sx,Y.arcade+5.2,48.45,4.6,1.05,0.62);
    if(far) box(body,ironDark,sx,Y.arcade+4.6,49.5,4.4,0.35,2.1);
  }

  // --- 5E. Central U-Shaped Courtyard Fountain Garden Paving (X in [9.8, 26.3], Z in [11.6, 26.2], Photo 14_) ---
  box(base,courtTile,18.05,Y.arcade+0.16,18.9,16.4,0.12,14.5);
  if(far){
    cyl(body,colTrim,18.05,Y.arcade+0.2,18.9,1.95,1.95,0.75,12);
    cyl(body,colTrim,18.05,Y.arcade+0.9,18.9,0.95,0.35,1.95,10);
  }

  // --- 5F. West Red-Roofed Colonial Pavilion (CSDI 124147) + Covered Walkway (102431) ---
  box(body,colCream,-45.72,11.0,18.29,12.34,11.0,12.82);
  box(body,colTrim,-45.72,16.3,18.29,12.9,0.45,13.4);
  addHipRoof(roof,clayTile,-52.2,-39.2,11.5,25.0,16.4,19.4,0.0);
  box(body,colTrim,-36.0,Y.arcade+3.4,22.8,4.6,0.42,22.0);
  for(let wz=13.0;wz<=32.5;wz+=3.9){
    box(body,colTrim,-38.0,Y.arcade+1.7,wz,0.42,3.4,0.42);
    box(body,colTrim,-34.0,Y.arcade+1.7,wz,0.42,3.4,0.42);
  }

  // --- 5G. East Seaview Terrace, Tensile Sails & 3 Peaked Colonial Marquee Pavilions (CSDI 156769, 106993) ---
  for(let k=0;k<3;k++){
    const tz=17.5+k*9.2;
    addHipRoof(roof,tentSand,47.2,60.6,tz-4.3,tz+4.3,Y.arcade+3.4,Y.arcade+5.8,0.0);
    for(const cx of [47.6,60.2]) for(const cz of [tz-4.0,tz+4.0])
      cyl(body,colTrim,cx,Y.arcade,cz,0.12,0.12,3.4,6);
  }
  for(let k=0;k<3;k++){
    const mz=17.2+k*9.4;
    box(body,marqueeWhite,68.0,Y.arcade+1.7,mz,8.8,3.4,8.8);
    addHipRoof(roof,marqueeWhite,63.3,72.7,mz-4.5,mz+4.5,Y.arcade+3.4,Y.arcade+6.1,0.0);
    box(roof,colTrim,68.0,Y.arcade+6.05,mz,2.4,0.55,2.4);
  }
  cyl(body,colCream,81.2,Y.arcade,27.9,4.1,4.1,3.2,16);
  cyl(roof,roofDeck,81.2,Y.arcade+3.2,27.9,4.3,0.4,1.5,16);

  // =========================================================================
  // 6. FRONT LAWN, REPULSE BAY ROAD FRONTAGE, CAR PARK PORTAL & SITE LANDSCAPE
  // =========================================================================
  const frontLawnPoly=[[-24.0,45.0],[11.0,45.0],[10.0,59.2],[-21.0,64.0],[-25.5,57.5]];
  slabY(ground,lawnGreen,frontLawnPoly,Y.arcade+0.02,Y.arcade+0.24);
  const wallEdgeA=[-21.0,64.0], wallEdgeB=[10.5,59.0];
  const lawnWallLen=Math.hypot(wallEdgeB[0]-wallEdgeA[0],wallEdgeB[1]-wallEdgeA[1]);
  const lawnWallAng=-Math.atan2(wallEdgeB[1]-wallEdgeA[1],wallEdgeB[0]-wallEdgeA[0]);
  if(far){
    const fw=new T.Mesh(new T.BoxGeometry(lawnWallLen,1.15,0.42),colCream);
    fw.position.set((wallEdgeA[0]+wallEdgeB[0])/2,Y.arcade+0.68,(wallEdgeA[1]+wallEdgeB[1])/2);
    fw.rotation.y=lawnWallAng;
    body.add(fw);
  }

  // Grand Pedestrian Entrance Staircase ascending from Repulse Bay Road (y=0) to Verandah Forecourt (y=5.7)!
  const nRoadSteps=far?8:16;
  for(let s=0;s<nRoadSteps;s++){
    const t=s/nRoadSteps;
    const sy=0.1+Y.arcade*(t+0.5/nRoadSteps);
    const sz=61.8-9.2*t;
    box(base,plazaStone,18.1,sy,sz,7.6,Y.arcade/nRoadSteps+0.12,0.68);
  }
  for(const es of [-4.2, 4.2]){
    box(base,colCream,18.1+es,Y.arcade/2,57.2,0.75,Y.arcade+0.6,9.4);
    box(base,colGrey,18.1+es,Y.arcade+0.36,57.2,0.88,0.22,9.55);
  }

  // East Car Park Portal & Terrace Wall along Repulse Bay Road (Photo 11_ & 07_ — rotated flush to wall!)
  const cpAng=-Math.atan2(44.0-52.0,78.0-46.0);
  const cpPortal=new T.Mesh(new T.BoxGeometry(14.5,4.2,4.4),innerDark);
  cpPortal.position.set(53.4,2.15,48.1);
  cpPortal.rotation.y=cpAng;
  base.add(cpPortal);
  for(const off of [-6.0, 0.0, 6.0]){
    const cx=53.4+off*Math.cos(cpAng)+1.85*Math.sin(cpAng);
    const cz=48.1-off*Math.sin(cpAng)+1.85*Math.cos(cpAng);
    cyl(base,colCream,cx,0.0,cz,0.46,0.46,4.2,10);
  }
  const cpBeam=new T.Mesh(new T.BoxGeometry(28.0,1.65,1.25),colCream);
  cpBeam.position.set(57.8,Y.arcade-0.65,49.1);
  cpBeam.rotation.y=cpAng;
  base.add(cpBeam);
  if(far){
    const ov=new T.Mesh(new T.BoxGeometry(4.6,2.2,0.4),colTrim);
    ov.position.set(57.8,Y.arcade+0.55,49.85);
    ov.rotation.y=cpAng;
    body.add(ov);
  }

  // Ground Terrain Base, Repulse Bay Road Carriageway & Wooded Violet Hill Slope (scenery group!)
  const siteBasePoly=[
    [-70,-96],[12,-96],[86,-34],[88,36],[82,58],[48,68],[-10,82],[-64,78],[-72,22]
  ];
  slabY(ground,hillGreen,siteBasePoly,-0.45,0.18);
  // Repulse Bay Road carriageway + continuous 3.2 m north concrete sidewalk strictly SOUTH of podiumPoly!
  const roadPts=[[-62,73.5],[-24,73.2],[24,66.2],[48,60.2],[78,52.4]];
  for(let i=0;i<roadPts.length-1;i++){
    const [x0,z0]=roadPts[i],[x1,z1]=roadPts[i+1];
    const len=Math.hypot(x1-x0,z1-z0);
    const ang=-Math.atan2(z1-z0,x1-x0);
    const rd=new T.Mesh(new T.BoxGeometry(len+2.4,0.24,11.0),roadMat);
    rd.position.set((x0+x1)/2,0.14,(z0+z1)/2);
    rd.rotation.y=ang;
    ground.add(rd);
    // North sidewalk strip centered 7.0 m north of road centerline (outside podiumPoly, flush to north curb)
    const nx=-Math.sin(ang), nz=-Math.cos(ang);
    const sw=new T.Mesh(new T.BoxGeometry(len+2.0,0.32,3.4),sidewalkMat);
    sw.position.set((x0+x1)/2+nx*7.0,0.18,(z0+z1)/2+nz*7.0);
    sw.rotation.y=ang;
    ground.add(sw);
  }
  const hillBackPoly=[[-72,-95],[10,-95],[84,-34],[80,-14],[46,-24],[-6,-38],[-54,-46],[-74,-40]];
  slabY(ground,hillGreen,hillBackPoly,0.15,22.6);
  const westBankPoly=[[-64,56],[-38,52],[-38,24],[-56,12],[-66,18],[-66,42]];
  slabY(ground,hillGreen,westBankPoly,0.15,Y.arcade+0.2);

  // Tropical trees positioned strictly on solid ground/terraces (tree(g, x, y, z, h)!)
  const treeList=[
    [-28,Y.arcade,50,10.5],[-34,Y.arcade,42,11.5],[-42,Y.arcade,34,11.0],
    [-48,Y.arcade,44,12.0],[-52,Y.arcade,28,9.8],
    [11.5,15.6,-4.2,9.5],[19.5,15.6,-5.8,9.0],[15.2,15.6,-11.5,10.2],
    [-53.0,Y.poolDeck,-14.0,8.5],[-48.0,Y.poolDeck,-22.5,9.5],
    [72.0,22.5,-26.0,12.0],[42.0,22.5,-32.0,11.5],[26.0,22.5,-42.0,12.5]
  ];
  for(const [tx,ty,tz,th] of treeList){
    tree(ground,tx,ty,tz,th);
  }

  // =========================================================================
  // 7. CLOSE-UP DETAILS & BLENDER 5.2.6 LTS SCULPTURAL ASSEMBLIES (close/ ONLY)
  // =========================================================================
  const nightLights=[];
  if(!far && window.repulseBayDetails){
    window.repulseBayDetails(kit,{
      cyl,waveWhite,waveIce,waveBlueBox,waveShade,dragonPeach,holeYellow,holeCream,
      pilotisWhite,retainStone,colCream,colTrim,colGrey,teakWood,awningGreen,
      clayTile,marqueeWhite,tentSand,ironDark,bronzeMetal,aluFrame,
      plazaStone,courtTile,lawnGreen,poolWater,poolTile,tennisBlue,roadMat,
      sidewalkMat,redBloom,soilDark,colGlass,warmLobby,nightLights,
      Y,zFront,zBack,waveSlope,towerTopY,wallEdgeA,wallEdgeB,lawnWallAng,cpAng
    });
  }

  // =========================================================================
  // 8. CAMERA VIEWS & NIGHT LIGHTING STATE (detailViews.night.lightScale=[r,g,b]!)
  // =========================================================================
  const views={
    orbit:{
      theta:-0.42,phi:1.12,target:[6,58,0],span:184,frameWidth:224,
      mobile:{span:206,frameWidth:235}
    },
    wave:{
      theta:0.04,phi:1.38,target:[6,68,-10],distance:214,fieldOfView:44,
      mobile:{distance:248,fieldOfView:48}
    },
    dragongate:{
      theta:-0.08,phi:1.36,target:[34,58,-14],distance:66,fieldOfView:44,
      mobile:{distance:82,fieldOfView:48}
    },
    verandah:{
      theta:0.06,phi:1.36,target:[18,11.5,45],distance:38,fieldOfView:46,
      mobile:{distance:48,fieldOfView:50}
    },
    courtyard:{
      theta:0.28,phi:0.64,target:[18.05,7.4,18.6],distance:18.5,fieldOfView:52,
      mobile:{distance:23,fieldOfView:55}
    },
    pool:{
      theta:-0.48,phi:1.06,target:[-24,18,-8],distance:74,fieldOfView:46,
      mobile:{distance:90,fieldOfView:50}
    },
    roof:{
      theta:2.55,phi:0.86,target:[-6,58,-28],span:175,frameWidth:215,
      mobile:{span:198,frameWidth:228}
    },
    night:{
      theta:-0.26,phi:1.28,target:[8,60,-2],distance:218,fieldOfView:44,
      exposure:0.86,lightScale:[0.30,0.34,0.46],
      note:"淺水灣夜色 · 住宅燈火、風水洞泛光與露台餐廳暖燈",
      mobile:{distance:252,fieldOfView:48}
    }
  };

  root.userData.setPreviewView=id=>{
    const isNight=(id==="night");
    hk.strength.value=isNight?0.14:1.0;
    nightWarm.emissiveIntensity=isNight?1.35:0.0;
    nightCool.emissiveIntensity=isNight?1.05:0.0;
    nightPeach.emissiveIntensity=isNight?0.42:0.0;
    warmLobby.emissiveIntensity=isNight?1.35:0.72;
    for(const m of nightLights) m.emissiveIntensity=isNight?1.45:0.0;
  };

  return done(views);
};
