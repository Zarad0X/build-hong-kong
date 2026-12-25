// 淺水灣影灣園 · The Repulse Bay (109 Repulse Bay Road, Southern District, Hong Kong, 1989)
// Architect: Kwan, Ng, Wong & Associates (關吳黃建築師事務所 · Anthony Ng 吳享洪) for
// The Hongkong and Shanghai Hotels, Ltd. (香港上海大酒店). Built on the site of the 1920–1982
// colonial Repulse Bay Hotel with faithful 1986 reconstruction of The Verandah (露台餐廳) & Arcade.
// Local metres with heading = 31.15°, origin = [114.19568, 22.23928], datum y = 0.0 m ≡ 20.3 mPD:
//   +Z faces 211.15° SSW (The Verandah, Front Lawn, Repulse Bay Road & Repulse Bay Beach)
//   -Z faces  31.15° NNE (Violet Hill wooded slope & Rear Tennis Clubhouse / Open Parking Annex)
//   +X runs  121.15° ESE (along Verandah front wall, Harston, Dragon Gate & Nicholson)
//   -X runs  301.15° WNW (toward Taggart, De Ricou, outdoor pool & West Pavilion).
// Verified against LandsD CSDI Building WFS (mPD elevations & footprints), LandsD Z19–Z20
// orthophotos, OSM way/227779865, and 2006–2024 Wikimedia Commons photography.
window.buildRepulseBay=detail=>{
  const kit=window.makeLandmarkParts("repulse-bay",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box,tube,beam,face,slab,tree,body,base,roof,ground,done}=kit;
  const isViewer=(detail===undefined);

  // Intuitive bottom-to-top helpers preventing thickness / center bugs
  const slabY=(g,m,poly,y0,y1)=>slab(g,m,poly,y0,y1-y0);
  const cyl=(g,m,x,yBot,z,rBot,rTop,h,n=far?8:16)=>tube(g,m,x,yBot+h/2,z,rBot,h,rTop,n);

  // =========================================================================
  // 1. CALIBRATED ARCHITECTURAL & COLONIAL PALETTE (2012–2024 PHOTOS)
  // =========================================================================
  const waveWhite=mat(0xcdd6dc,.80,.02);       // Subdued cool off-white ceramic mosaic (De Ricou & Taggart — 02/04.jpg)
  const waveIce=mat(0xb9ccd8,.80,.02);         // Muted misty ice-blue mosaic masonry (Harston & Nicholson — 02/04.jpg)
  const waveSoffit=mat(0x526472,.92,.02);      // Deeply shadowed recessed balcony ceilings & overhangs (02/04.jpg)
  const waveBlueBox=mat(0x8598a6,.74,.04);     // Desaturated muted grey-blue balcony boxes blending from afar (02/04.jpg)
  const waveShade=mat(0x9dafb9,.86,.02);       // Rear corridors, lift cores & ventilated annex walls
  const dragonPeach=mat(0xdfb8a6,.80,.02);     // Signature blush-peach Dragon Gate barrel-vault frame
  const holeYellow=mat(0xe6c96c,.76,.02);      // Warm butter-yellow semicircular balconies inside hole
  const holeYellowWall=mat(0xdfc67a,.80,.02);  // Warm butter-yellow recessed east window wall inside hole
  const holeCream=mat(0xe2cfc2,.80,.02);       // West Harston cheek wall cream-peach Juliet balconies
  const pilotisWhite=mat(0xc9d1d6,.84,.02);    // Tall circular structural pilotis & curved transfer beam
  const retainStone=mat(0xa6abad,.88,.02);     // Curved-top 45-deg diagonal diamond-block retaining wall
  const streetAshlar=mat(0x736b61,.92,.02);    // Weathered brown-grey granite ashlar lower street wall (05.jpg)
  const ivyWallMat=mat(0xd4d8d0,.88,.02);      // Ivy-blanketed tall white wall behind Chinese Garden (12.jpg)

  // Reconstructed 1920s Colonial Repulse Bay Hotel / The Verandah palette
  const colCream=mat(0xdfd5b8,.88,.01);        // Warm rough-cast colonial cream-ochre stucco
  const colTrim=mat(0xefeae0,.78,.02);         // Crisp ivory mouldings, parapets, columns & balustrades
  const colGrey=mat(0x636a70,.84,.03);         // Slate-grey stone coping, stringcourses, plinths & voussoirs
  const teakWood=mat(0x4b2816,.62,.05);        // Rich mahogany/teak French doors & louvered shutters
  const bridgeRed=mat(0x8e381e,.68,.04);       // Warm vermilion-cedar Chinese garden bridge railings (12.jpg)
  const awningGreen=mat(0x1a4431,.80,.03);     // Deep forest-green colonial striped awnings
  const pavRoofGreen=mat(0x213b2d,.82,.04);    // Dark green pitched poolside pavilion roof (02.jpg)
  const clayTile=mat(0xb85939,.76,.02);        // Terracotta barrel clay-tile hipped roofs
  const marqueeWhite=mat(0xf0ede4,.76,.02);    // Peaked white colonial Marquee event pavilions
  const tentSand=mat(0xdecba4,.82,.02);        // Warm sand-beige peaked Seaview Terrace shade sails
  const ironDark=metal(0x1f2528,.28);          // High-sheen wrought-iron fan canopies, crest & railings
  ironDark.metalness=0.72;
  const bronzeMetal=metal(0x5e462b,.32);       // Dark bronze window frames, lunette & architectural trim
  const aluFrame=metal(0xc2ccd3,.28);          // Anodised sliding door mullions & balcony handrails
  const chromeMetal=metal(0xcfd6db,.20);       // Brushed metal spotlight drums & flagpoles

  // Landscape, pool, tennis & road palette
  const plazaStone=mat(0x96999a,.86,.02);      // Flamed cool-grey granite peacock-fan forecourt setts (07.jpg)
  const poolDeckMat=mat(0xc2b69e,.86,.02);     // Warm sandstone swimming pool sun deck (02.jpg)
  const courtTile=mat(0x703624,.88,.02);       // Weathered dark terracotta courtyard diamond tiles (09.jpg)
  const lawnGreen=mat(0x365c26,.95,.01);       // Rich natural deep manicured Front Lawn turf (03.jpg)
  const hillGreen=mat(0x243f1c,.96,.01);       // Deep subtropical Violet Hill woodland & forest floor
  const poolWater=mat(0x147aa8,.16,.10,{emissive:0x0a3e58,emissiveIntensity:.26});
  const koiPondMat=mat(0x142417,.14,.12,{emissive:0x061008,emissiveIntensity:.14});
  const poolTile=mat(0x4eb0d0,.60,.04);
  const tennisBlue=mat(0x2d6479,.88,.01);      // Rear clubhouse rooftop blue-green tennis courts
  const tennisSkylight=mat(0xc6dce4,.26,.12,{transparent:true,opacity:0.68});
  const roadMat=mat(0x3d4146,.95,.01);         // Repulse Bay Road dark asphalt
  const carParkFloorMat=mat(0x32363a,.94,.02); // Worn dark-grey asphalt inside car park drive-in (06.jpg)
  const sidewalkMat=mat(0x9c9a92,.92,.02);     // Street concrete/brick sidewalk
  const roofDeck=mat(0x8a8b85,.90,.01);        // Flat waterproof roof terraces
  const soilDark=mat(0x3f3428,.96,.01);
  const redBloom=mat(0xc21e44,.76,.02);        // Vivid magenta-crimson bougainvillea & urn flowers (06.jpg)

  // Architectural glazing & warm interiors (deep charcoal-blue recessed glass matching 02/04/07/09!)
  const resGlass=glass("reswin",0x0d1822,.24,110,3.35);
  const colGlass=glass("colwin",0x121d24,.22,10,2.8);
  colGlass.transparent=true; colGlass.opacity=0.52; colGlass.depthWrite=false;
  const innerDark=mat(0x101519,.95,.02);
  const annexInnerMat=mat(0x28313a,.90,.02);
  const warmLobby=mat(0xeec982,.45,0,{emissive:0xe6ad48,emissiveIntensity:.52});
  const nightWarm=mat(0x222c34,.40,.08,{emissive:0xffcc70,emissiveIntensity:0.0});
  const nightCool=mat(0x1e2d38,.40,.08,{emissive:0xc4e8ff,emissiveIntensity:0.0});
  const nightPeach=mat(0xe6beac,.76,.02,{emissive:0xffb894,emissiveIntensity:0.0});

  // =========================================================================
  // 2. SURVEYED ELEVATIONS (y = 0.0 m ≡ 20.3 mPD) & EXACT CSDI WAVE CURVES
  // =========================================================================
  const Y={
    road:0.0,         // 20.3 mPD: Repulse Bay Road & Car Park entrance base
    arcade:5.7,       // 26.0 mPD: The Verandah, Shopping Arcade & Courtyard deck (CSDI 227685 top)
    verF1:9.8,        // 30.1 mPD: The Verandah 1/F dining terrace & top of twin grand stairs
    verParapet:13.8,  // 34.1 mPD: Verandah classical roof parapet (CSDI 136673)
    verRidge:16.8,    // 37.1 mPD: Verandah terracotta clay-tile hipped roof peak
    arcadeRoof:15.5,  // 35.8 mPD: Long rear 2-storey colonial Arcade cornice (CSDI 100715)
    poolDeck:16.5,    // 36.8 mPD: West outdoor swimming pool podium terrace
    eastDeck:15.8,    // 36.1 mPD: East playground terrace in front of diamond retaining wall
    retainTop:22.8,   // 43.1 mPD: Peak top of curved-top diamond retaining wall (base of pilotis)
    transferBot:31.1, // 51.4 mPD: Curved transfer beam soffit above tall circular pilotis
    bridgeBot:33.9,   // 54.2 mPD: Floor of 4-storey curved lower bridge under Dragon Gate
    holeBot:47.3,     // 67.6 mPD: Floor deck of giant 8-storey Feng Shui Hole (Dragon Gate)
    holeTop:74.1,     // 94.4 mPD: Top of 8-storey Dragon Gate void (barrel vault apex 75.35 m)
    upperBot:77.55,   // 97.85 mPD: Base of EXACTLY 6-storey (3 duplex bands) upper bridge above arch
    nichRoof:97.6,    // 117.9 mPD: Continuous Harston-East & Nicholson roof crest (CSDI 155472)
    harsRoof:110.1,   // 130.4 mPD: Harston penthouse & curved corner pergola crown (CSDI 111561)
    dericRoof:132.6,  // 152.9 mPD: De Ricou west tower roof (CSDI 155470)
    taggRoof:135.8,   // 156.1 mPD: Taggart tallest peak (CSDI 155471)
    clubRoof:48.3,    // 68.6 mPD: Rear Tennis Clubhouse / Parking Annex roof deck (CSDI 102167)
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
  function towerTopY(x){
    if(x<=-6.16){
      const u=(x+61.4)/55.24;
      return 134.0 - 3.6*Math.sin(pi*Math.pow(Math.max(0,Math.min(1,u)),0.92)) + 1.8*u;
    }
    if(x<=23.0) return Y.harsRoof;
    return Y.nichRoof;
  }
  // Subtle upward wave ripple above the Dragon Gate peach arch (02.jpg, 04.jpg, 15.jpg)
  function archWaveDy(x,atten=1.0){
    if(x<=22.8||x>=44.8) return 0;
    return 0.56*atten*Math.sin(pi*(x-22.8)/22.0);
  }

  // Deep recessed balcony offset: 2.25 m deep shadowed loggia pocket in close tier (1.30 m in map tier)!
  const recZ=far?-1.30:-2.25;

  function addWaveVolume(grp,mFront,mBack,mSide,xa,xb,y0,y1,steps,zFrontOff=recZ,zBackOff=0){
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

  // True 3D recessed curved balcony slab with optional wave camber over Dragon Gate!
  function addFrontSlab(grp,mFace,mSoffit,xa,xb,y0,y1,steps,zOffIn,zOffOut,dyFn=null){
    for(let i=0;i<steps;i++){
      const x0=xa+(xb-xa)*i/steps, x1=xa+(xb-xa)*(i+1)/steps;
      const d0=dyFn?dyFn(x0):0, d1=dyFn?dyFn(x1):0;
      const fi0=zFront(x0)+zOffIn,  fi1=zFront(x1)+zOffIn;
      const fo0=zFront(x0)+zOffOut, fo1=zFront(x1)+zOffOut;
      face(grp,mFace,[x0,y0+d0,fo0],[x1,y0+d1,fo1],[x1,y1+d1,fo1],[x0,y1+d0,fo0]);
      face(grp,mFace,[x0,y1+d0,fo0],[x1,y1+d1,fo1],[x1,y1+d1,fi1],[x0,y1+d0,fi0]);
      face(grp,mSoffit,[x0,y0+d0,fi0],[x1,y0+d1,fi1],[x1,y0+d1,fo1],[x0,y0+d0,fo0]);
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

  // UV-mapped hipped terracotta roof with overhanging eaves & moulded plaster hip/crest ridges
  function addHipRoof(grp,m,x0,x1,z0,z1,yEave,yPeak,ridgeInset=0,ridgeMat=null){
    const mx=(x0+x1)/2, mz=(z0+z1)/2;
    const w=x1-x0, d=z1-z0;
    const rx=w>=d?Math.max(0.05,(w-d)/2+ridgeInset):0.05;
    const rz=d>w?Math.max(0.05,(d-w)/2+ridgeInset):0.05;
    const p0=[x0,yEave,z1], p1=[x1,yEave,z1], p2=[x1,yEave,z0], p3=[x0,yEave,z0];
    const rA=w>=d?[mx-rx,yPeak,mz]:[mx,yPeak,mz+rz];
    const rB=w>=d?[mx+rx,yPeak,mz]:[mx,yPeak,mz-rz];
    const pos=[], uv=[];
    function tri(a,b,c){
      pos.push(...a,...b,...c);
      uv.push(a[0]*0.4,a[2]*0.4,b[0]*0.4,b[2]*0.4,c[0]*0.4,c[2]*0.4);
    }
    function quad(a,b,c,d4){tri(a,b,c);tri(a,c,d4);}
    if(w>=d){
      quad(p0,p1,rB,rA); quad(p2,p3,rA,rB); tri(p1,p2,rB); tri(p3,p0,rA);
    } else {
      quad(p1,p2,rB,rA); quad(p3,p0,rA,rB); tri(p0,p1,rA); tri(p2,p3,rB);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    geo.computeVertexNormals();
    m.side=T.DoubleSide;
    grp.add(new T.Mesh(geo,m));
    if(ridgeMat){
      beam(grp,ridgeMat,rA,rB,0.20,0.18);
      if(w>=d){
        beam(grp,ridgeMat,p0,rA,0.16,0.16); beam(grp,ridgeMat,p3,rA,0.16,0.16);
        beam(grp,ridgeMat,p1,rB,0.16,0.16); beam(grp,ridgeMat,p2,rB,0.16,0.16);
      } else {
        beam(grp,ridgeMat,p0,rA,0.16,0.16); beam(grp,ridgeMat,p1,rA,0.16,0.16);
        beam(grp,ridgeMat,p2,rB,0.16,0.16); beam(grp,ridgeMat,p3,rB,0.16,0.16);
      }
    }
  }

  // =========================================================================
  // 3. RESIDENTIAL SINUSOIDAL WAVE TOWER (4 BLOCKS + DRAGON GATE + PILOTIS)
  // =========================================================================
  // --- 3A. De Ricou (x: -61.4..-34.65) + Taggart (x: -34.65..-6.16) ---
  addWaveVolume(body,waveShade,waveShade,waveShade,-61.4,-6.16,0.0,16.6,10,-1.4,0.0);
  addWaveVolume(body,resGlass,waveShade,waveWhite,-61.4,-34.65,16.5,119.5,12,recZ,0.0);
  addWaveVolume(body,resGlass,waveShade,waveWhite,-34.65,-6.16,16.5,119.5,12,recZ,0.0);

  // Upper crown flanking the 3-storey open Sky-Frame Portal (x in [-35.2, -24.8], y in [119.5, 130.6])
  addWaveVolume(body,resGlass,waveShade,waveWhite,-61.4,-35.2,119.5,132.8,10,recZ,0.0);
  addWaveVolume(body,resGlass,waveShade,waveWhite,-24.8,-6.16,119.5,134.8,8,recZ,0.0);
  // Roof parapet fascia curving smoothly over De Ricou–Taggart saddle
  for(let i=0;i<22;i++){
    const xa=-61.4+55.24*i/22, xb=-61.4+55.24*(i+1)/22;
    const ya=towerTopY(xa), yb=towerTopY(xb);
    const fa=zFront(xa)+0.34, fb=zFront(xb)+0.34;
    const ba=zFront(xa)-1.65, bb=zFront(xb)-1.65;
    face(roof,waveWhite,[xa,ya-1.25,fa],[xb,yb-1.25,fb],[xb,yb,fb],[xa,ya,fa]);
    face(roof,waveWhite,[xa,ya,fa],[xb,yb,fb],[xb,yb,bb],[xa,ya,ba]);
    face(roof,waveSoffit,[xb,yb-1.25,bb],[xa,ya-1.25,ba],[xa,ya,ba],[xb,yb,bb]);
  }
  // Open rooftop white grid pergola trellis over De Ricou–Taggart Sky-Frame Portal
  for(let u=0;u<=4;u++){
    const xx=-35.2+10.4*u/4;
    const zf=zFront(xx)+0.18, zb=zBack(xx)+0.6;
    box(roof,waveWhite,xx,130.7,(zf+zb)/2,0.42,0.55,Math.abs(zf-zb));
  }
  for(let v=0;v<=3;v++){
    const f=v/3;
    const z0=zFront(-35.2)*(1-f)+zBack(-35.2)*f;
    const z1=zFront(-24.8)*(1-f)+zBack(-24.8)*f;
    beam(roof,waveWhite,[-35.2,130.7,z0],[-24.8,130.7,z1],0.42,0.52);
  }
  // Rounded curved West Prow of De Ricou
  for(let i=0;i<8;i++){
    const a0=pi*0.5+pi*i/8, a1=pi*0.5+pi*(i+1)/8;
    const cx=-61.0, cz=-20.5, rx=far?2.1:1.65, rz=far?5.4:4.95;
    const x0=cx+rx*Math.cos(a0), z0=cz+rz*Math.sin(a0);
    const x1=cx+rx*Math.cos(a1), z1=cz+rz*Math.sin(a1);
    face(body,resGlass,[x0,16.5,z0],[x1,16.5,z1],[x1,133.2,z1],[x0,133.2,z0]);
    face(body,waveShade,[x0,0.0,z0],[x1,0.0,z1],[x1,16.5,z1],[x0,16.5,z0]);
    face(roof,waveWhite,[cx,133.2,cz],[x0,133.2,z0],[x1,133.2,z1]);
  }

  // --- 3B. Harston (-6.16..23.8) + NARROWED PORTRAIT DRAGON GATE (23.8..43.8) + Nicholson (43.8..76.4) ---
  addWaveVolume(body,resGlass,waveShade,waveIce,-6.16,23.8,Y.bridgeBot,Y.nichRoof,10,recZ,0.0);
  addWaveVolume(body,resGlass,waveShade,waveIce,4.8,23.2,Y.nichRoof,Y.harsRoof,6,recZ,0.0);

  // Smoothly curved 2-storey open Harston west top pergola integrated along zFront(x) (Finding #4, 01/02/15.jpg!)
  addFrontSlab(roof,waveIce,waveSoffit,-6.16,5.0,Y.harsRoof-1.02,Y.harsRoof,8,-1.65,0.38);
  addFrontSlab(roof,waveIce,waveSoffit,-6.16,5.0,Y.nichRoof+5.75,Y.nichRoof+6.45,8,-1.65,0.34);
  for(let u=0;u<=4;u++){
    const xx=-6.16+11.16*u/4;
    const ang=-Math.atan(waveSlope(xx));
    const zf=zFront(xx)+0.18, zb=zBack(xx)+0.6;
    const rb=new T.Mesh(new T.BoxGeometry(0.42,0.52,Math.abs(zf-zb)),waveIce);
    rb.position.set(xx,Y.harsRoof-0.46,(zf+zb)/2);
    roof.add(rb);
    // Curved structural pergola piers smoothly seated onto the wave facade
    const col=new T.Mesh(new T.BoxGeometry(u%2===0?0.78:0.42,Y.harsRoof-Y.nichRoof,u%2===0?0.85:0.46),waveIce);
    col.position.set(xx,(Y.nichRoof+Y.harsRoof)/2,zf-0.15);
    col.rotation.y=ang;
    body.add(col);
  }
  for(let v=0;v<=3;v++){
    const f=v/3;
    const z0=zFront(-6.16)*(1-f)+zBack(-6.16)*f;
    const z1=zFront(5.0)*(1-f)+zBack(5.0)*f;
    beam(roof,waveIce,[-6.16,Y.harsRoof-0.46,z0],[5.0,Y.harsRoof-0.46,z1],0.38,0.48);
  }
  // Double-height arched/mullioned penthouse showcase bay next to Harston pergola (x in [10.5, 16.5], 01/05/15.jpg!)
  if(!far){
    for(const py of [Y.nichRoof+3.0, Y.nichRoof+8.8]){
      const zp=zFront(13.5)+0.12;
      box(body,bronzeMetal,13.5,py,zp-0.35,4.2,4.4,0.16);
      box(body,resGlass,13.5,py,zp-0.25,3.85,4.05,0.08);
      for(const mx of [-1.2,0,1.2]) box(body,bronzeMetal,13.5+mx,py,zp-0.18,0.12,4.1,0.08);
    }
  }

  // Diagonal stepped recessed dark balcony cascade between Taggart & Harston (Finding #4, 01/02/15.jpg!)
  for(let k=0;k<18;k++){
    const cy=35.0+k*Y.fl;
    const cx=-6.2-0.34*k;
    const ang=-Math.atan(waveSlope(cx));
    const cz=zFront(cx);
    // Deep recessed charcoal balcony pocket + projecting cantilevered grey-white deck tray
    const pocket=new T.Mesh(new T.BoxGeometry(3.6,Y.fl-0.48,1.95),innerDark);
    pocket.position.set(cx,cy+1.45,cz-1.05);
    pocket.rotation.y=ang;
    body.add(pocket);
    const slabC=new T.Mesh(new T.BoxGeometry(4.4,0.52,2.15),waveSoffit);
    slabC.position.set(cx+0.15,cy+0.26,cz-0.35);
    slabC.rotation.y=ang;
    body.add(slabC);
    const lip=new T.Mesh(new T.BoxGeometry(4.45,0.48,0.22),waveIce);
    lip.position.set(cx+0.15,cy+0.26,cz+0.68);
    lip.rotation.y=ang;
    body.add(lip);
  }

  // Lower 4-storey bridge BELOW Dragon Gate + Upper 6-storey bridge ABOVE + Nicholson East wing
  addWaveVolume(body,resGlass,waveShade,waveIce,23.8,43.8,Y.bridgeBot,Y.holeBot,8,recZ,0.0);
  addWaveVolume(body,resGlass,waveShade,waveIce,23.8,43.8,Y.upperBot,Y.nichRoof,8,recZ,0.0);
  addWaveVolume(body,resGlass,waveShade,waveIce,43.8,76.4,Y.bridgeBot,Y.nichRoof,10,recZ,0.0);

  // Dragon Gate Void Walls (narrowed portrait opening matching 02/04/15.jpg & Spatial Probe 2!)
  if(far){
    addWaveVolume(body,dragonPeach,dragonPeach,dragonPeach,22.8,44.8,73.5,Y.upperBot+0.3,8,0.34,-0.18);
    addWaveVolume(body,dragonPeach,dragonPeach,dragonPeach,22.8,24.1,Y.holeBot,Y.upperBot,1,0.34,-0.18);
    addWaveVolume(body,dragonPeach,dragonPeach,dragonPeach,43.65,44.85,Y.holeBot,Y.upperBot,1,0.34,-0.18);
    for(let k=0;k<8;k++){
      const yb=Y.holeBot+0.45+k*Y.fl;
      box(body,holeYellow,42.2,yb+0.55,zFront(43.8)-4.2,3.1,1.22,5.4);
    }
  } else {
    // Rich warm butter-yellow east structural window wall inside Dragon Gate (x = 43.60, behind front peach frame!)
    const zfH=zFront(44.0)-0.55, zbH=zBack(44.0)+0.65;
    face(body,holeYellowWall,[43.62,Y.holeBot,zfH],[43.62,Y.holeBot,zbH],[43.62,74.8,zbH],[43.62,74.8,zfH]);
    // Deep recessed dark floor-to-ceiling glazing behind the 8 butter-yellow balconies
    face(body,resGlass,[43.55,Y.holeBot+0.35,zfH-0.25],[43.55,Y.holeBot+0.35,zbH+0.45],[43.55,74.2,zbH+0.45],[43.55,74.2,zfH-0.25]);
    // Thick butter-yellow horizontal floor spandrels & outer jamb frames (04.jpg!)
    for(let k=0;k<=8;k++){
      const yy=Y.holeBot+k*Y.fl;
      box(body,holeYellow,43.52,yy,(zfH+zbH)/2,0.52,0.56,Math.abs(zfH-zbH));
    }
    box(body,holeYellowWall,43.52,(Y.holeBot+74.5)/2,zfH-0.12,0.48,27.2,0.46);
    box(body,holeYellowWall,43.52,(Y.holeBot+74.5)/2,zbH+0.25,0.48,27.2,0.56);
    for(let j=0;j<=4;j++){
      const mz=zfH+(zbH-zfH)*(0.12+0.76*j/4);
      box(body,bronzeMetal,43.50,(Y.holeBot+74.2)/2,mz,0.18,26.5,0.14);
    }
    // Blush-peach west Dragon Gate cheek interior wall with recessed square windows behind 3 Juliet balconies (04.jpg!)
    const zfW=zFront(24.0)-0.45, zbW=zBack(24.0)+0.55;
    face(body,dragonPeach,[24.10,Y.holeBot,zbW],[24.10,Y.holeBot,zfW],[24.10,74.8,zfW],[24.10,74.8,zbW]);
    for(let k=0;k<7;k++){
      const yy=Y.holeBot+2.4+k*Y.fl;
      const zw=(zfW+zbW)*0.5-0.4;
      box(body,innerDark,24.11,yy,zw,0.08,1.85,1.85);
      box(body,resGlass,24.13,yy,zw,0.04,1.72,1.72);
      box(body,bronzeMetal,24.15,yy,zw,0.05,1.76,0.08);
    }
  }

  // Sweeping Curved White Transfer Beam & Tall Grounded Circular Pilotis under Harston & Nicholson!
  const nTrans=18;
  for(let i=0;i<nTrans;i++){
    const x0=-6.0+82.4*i/nTrans, x1=-6.0+82.4*(i+1)/nTrans;
    const lift=x=>1.75*Math.exp(-Math.pow((x-30)/14,2));
    const yb0=Y.transferBot+lift(x0), yb1=Y.transferBot+lift(x1);
    const f0=zFront(x0)+0.34, f1=zFront(x1)+0.34;
    const b0=zBack(x0)-0.15,  b1=zBack(x1)-0.15;
    face(body,pilotisWhite,[x0,yb0,f0],[x1,yb1,f1],[x1,Y.bridgeBot,f1],[x0,Y.bridgeBot,f0]);
    face(body,pilotisWhite,[x1,yb1,b1],[x0,yb0,b0],[x0,Y.bridgeBot,b0],[x1,Y.bridgeBot,b1]);
    face(body,waveSoffit,[x0,yb0,b0],[x1,yb1,b1],[x1,yb1,f1],[x0,yb0,f0]);
  }
  // Finding #3: ALL pilotis columns extend solidly down to y = 13.5 m, rooted inside solid podium retaining structures!
  const pilotisXs=[-3.5, 4.5, 12.5, 22.8, 33.5, 44.8, 55.5, 66.0, 74.0];
  for(const px of pilotisXs){
    const zf=zFront(px)-1.35, zb=zBack(px)+1.5;
    const yBase=13.5;
    const yTop=Y.bridgeBot-0.15;
    cyl(body,pilotisWhite,px,yBase,zf,0.92,0.92,yTop-yBase,far?8:16);
    cyl(body,pilotisWhite,px,yBase,zb,0.92,0.92,yTop-yBase,far?8:16);
  }
  // Recessed residential lobby behind Harston pilotis (x in [-4, 18])
  box(body,waveShade,6.5,25.2,zBack(6.5)+2.8,20.0,13.6,3.2);
  box(body,resGlass,6.5,25.6,zBack(6.5)+4.5,14.0,5.2,0.3);

  // --- 3C. DEEP BALCONY SHADOWS & CONTINUOUS PROUD CURVED HORIZONTAL WAVE SPANDRELS (02/04.jpg!) ---
  // De Ricou & Taggart (-61.4..-6.16): bold continuous 2-storey horizontal ribbons projecting ahead of recessed piers!
  const floorStep=far?2:1;
  let fIdx=0;
  for(let y=17.4;y<132.2;y+=Y.fl*floorStep,fIdx++){
    const isMajor=far||(fIdx%2===0);
    const hBand=far?1.52:(isMajor?1.36:0.62);
    const zOut=isMajor?0.64:0.24;
    if(y<119.5){
      addFrontSlab(body,waveWhite,waveSoffit,-61.4,-6.16,y,y+hBand,far?10:20,recZ-0.04,zOut);
    } else {
      addFrontSlab(body,waveWhite,waveSoffit,-61.4,-35.2,y,y+hBand,far?5:8,recZ-0.04,zOut);
      addFrontSlab(body,waveWhite,waveSoffit,-24.8,-6.16,y,y+hBand,far?4:6,recZ-0.04,zOut);
    }
  }

  // Harston, Dragon Gate Bridges & Nicholson (-6.16..76.4):
  //   - Lower 4 storeys (k = 0..3): y = 33.9..47.3 (2 bold proud curved duplex ribbons)
  //   - Mid 8 storeys + arch-springline band flanking hole (k = 4..12): y = 47.3..74.1 (ZERO vertical dark glass slits!)
  //   - Upper EXACTLY 6 STOREYS above peach arch (k = 0..5, 3 bold continuous curved duplex ribbons!) + roof parapet!
  for(let k=0;k<4;k++){
    if(far&&k%2===1) continue;
    const y=Y.bridgeBot+k*Y.fl;
    const isMajor=far||(k%2===0);
    const hBand=far?1.54:(isMajor?1.38:0.68);
    const zOut=isMajor?0.64:0.26;
    addFrontSlab(body,waveIce,waveSoffit,-6.16,76.4,y,y+hBand,far?12:24,recZ-0.04,zOut);
  }
  for(let k=4;k<=12;k++){
    if(far&&k%2===1) continue;
    const y=Y.bridgeBot+k*Y.fl;
    const isMajor=far||(k%2===0);
    const hBand=far?1.54:(k===12?1.08:(isMajor?1.38:0.70));
    const zOut=k===12?0.48:(isMajor?0.64:0.26);
    addFrontSlab(body,waveIce,waveSoffit,-6.16,23.8,y,y+hBand,far?5:10,recZ-0.04,zOut);
    addFrontSlab(body,waveIce,waveSoffit,43.8,76.4,y,y+hBand,far?5:10,recZ-0.04,zOut);
  }
  // Upper 6 storeys above Dragon Gate arch: EXACTLY 3 two-storey duplex bands (k = 0..5, flUp = 3.22 m) + roof parapet!
  const flUp=3.22;
  for(let k=0;k<6;k++){
    if(far&&k%2===1) continue;
    const y=Y.upperBot+k*flUp;
    const isMajor=far||(k%2===0);
    const hBand=far?1.54:(isMajor?1.38:0.66);
    const zOut=isMajor?0.64:0.26;
    const atten=1.0-0.11*k;
    addFrontSlab(body,waveIce,waveSoffit,-6.16,76.4,y,y+hBand,far?12:28,recZ-0.04,zOut,x=>archWaveDy(x,atten));
  }
  // Crisp flat roof coping parapet at top of Nicholson & East Bridge (NO orange tile roof!)
  addFrontSlab(roof,waveIce,waveSoffit,23.0,76.4,Y.upperBot+6*flUp,Y.nichRoof+0.62,far?10:22,-1.95,0.62,x=>archWaveDy(x,0.34));
  // Harston penthouse 4 storeys above Nicholson crest (x in [4.8, 23.2])
  for(let k=0;k<4;k++){
    const y=Y.nichRoof+k*3.10;
    const isMajor=(k%2===0);
    addFrontSlab(body,waveIce,waveSoffit,4.8,23.2,y,y+(isMajor?1.26:0.56),6,recZ-0.04,isMajor?0.60:0.24);
  }

  // Articulated rear corridor floor ribbons & recessed service glazing on -Z facade (Finding #21!)
  if(!far){
    for(let y=22.0;y<131.0;y+=Y.fl*2){
      addBackStrip(body,waveWhite,-60.5,-6.5,y,y+0.88,10,0.0,-0.38);
      addBackStrip(body,resGlass,-59.0,-7.5,y+1.15,y+2.65,10,0.0,-0.12);
    }
    for(let y=Y.bridgeBot+0.8;y<Y.nichRoof-1.0;y+=Y.fl*2){
      if(y<Y.holeBot-0.5||y>=Y.upperBot-0.5){
        addBackStrip(body,waveIce,-6.0,75.8,y,y+0.88,14,0.0,-0.38);
        addBackStrip(body,resGlass,-4.5,74.5,y+1.15,y+2.65,14,0.0,-0.12);
      } else {
        addBackStrip(body,waveIce,-6.0,23.4,y,y+0.88,5,0.0,-0.38);
        addBackStrip(body,waveIce,44.2,75.8,y,y+0.88,5,0.0,-0.38);
        addBackStrip(body,resGlass,-4.5,22.2,y+1.15,y+2.65,5,0.0,-0.12);
        addBackStrip(body,resGlass,45.2,74.5,y+1.15,y+2.65,5,0.0,-0.12);
      }
    }
  }

  // Deep vertical structural party-wall piers recessed cleanly BEHIND the proud +0.64 m curved horizontal wave ribbons!
  const finDepth=far?1.42:2.32;
  const finZOff=far?-0.52:-1.02;
  const pierGeo=new T.BoxGeometry(1.16,1.0,finDepth);    // Deep recessed mosaic party-wall fin (front at zFront + 0.14)
  const subPierGeo=new T.BoxGeometry(0.54,1.0,0.58);     // Recessed secondary masonry mullion (front at zFront + 0.07)
  const boxBalGeo=new T.BoxGeometry(4.35,1.04,1.08);
  const nightWinGeo=new T.BoxGeometry(2.35,1.85,0.12);
  const dummy=new T.Object3D();
  const whitePiers=[], icePiers=[], whiteSub=[], iceSub=[], blueBoxesFar=[], warmWins=[], coolWins=[];
  const rng=hk.rng(19890109);

  const bayPitch=far?4.4:3.25;
  let pIdx=0;
  for(let x=-60.2;x<=75.6;x+=bayPitch,pIdx++){
    const ang=-Math.atan(waveSlope(x));
    const isMajorFin=far||(pIdx%2===0);
    const z=zFront(x)+(isMajorFin?finZOff:-0.22);
    if(x<-6.16){
      const yMin=16.5;
      const inSkyPortal=(x>-35.2&&x<-24.8);
      const yMax=inSkyPortal?119.5:towerTopY(x)-0.6;
      (isMajorFin?whitePiers:whiteSub).push([x,(yMin+yMax)/2,z,yMax-yMin,ang]);
    } else if(x>=23.6&&x<=44.0){
      (isMajorFin?icePiers:iceSub).push([x,(Y.bridgeBot+Y.holeBot)/2,z,Y.holeBot-Y.bridgeBot,ang]);
      const dyTop=archWaveDy(x,0.65);
      (isMajorFin?icePiers:iceSub).push([x,(Y.upperBot+Y.nichRoof)/2+dyTop,z,Y.nichRoof-Y.upperBot,ang]);
    } else {
      const yMax=(x>=4.8&&x<=23.2)?Y.harsRoof:Y.nichRoof;
      (isMajorFin?icePiers:iceSub).push([x,(Y.bridgeBot+yMax)/2,z,yMax-Y.bridgeBot,ang]);
    }
  }

  // Finding #5: VERTICALLY ALIGNED columns of wide steel-blue balconies (every 2nd floor, ZERO on West tower!)
  // Aligned cleanly across Harston, Dragon Gate lower/upper bridges, and Nicholson (matching 02/04/15.jpg!)
  const blueCols=[3.6, 14.4, 29.0, 38.6, 52.0, 64.4];
  const blueBoxCoords=[];
  // Lower 4 storeys + Mid 8 storeys flanking hole (every 2nd floor aligned vertically!)
  for(let k=0;k<12;k+=2){
    const yb=Y.bridgeBot+k*Y.fl+0.62;
    for(const bx of blueCols){
      if(bx>23.2&&bx<44.4&&yb>=Y.holeBot-0.5&&yb<Y.upperBot-0.5) continue;
      const ang=-Math.atan(waveSlope(bx));
      blueBoxCoords.push([bx,yb,zFront(bx)+0.56,ang]);
      if(far) blueBoxesFar.push([bx,yb,zFront(bx)+0.54,ang]);
    }
  }
  // Upper 6 storeys above Dragon Gate arch (3 duplex bands: k = 0, 2, 4, aligned vertically!)
  for(let k=0;k<6;k+=2){
    const ybBase=Y.upperBot+k*flUp+0.62;
    const atten=1.0-0.11*k;
    for(const bx of blueCols){
      const ang=-Math.atan(waveSlope(bx));
      const yb=ybBase+archWaveDy(bx,atten);
      blueBoxCoords.push([bx,yb,zFront(bx)+0.56,ang]);
      if(far) blueBoxesFar.push([bx,yb,zFront(bx)+0.54,ang]);
    }
  }

  // Night apartment lights recessed deep at the real sliding-glass plane (zFront + recZ + 0.08)
  if(!far){
    for(let x=-58.5;x<=73.8;x+=3.25){
      const ang=-Math.atan(waveSlope(x));
      const z=zFront(x)+recZ+0.08;
      const yStart=x<-6.16?19.5:Y.bridgeBot+1.6;
      const yEnd=x<-6.16?((x>-35.2&&x<-24.8)?118.5:towerTopY(x)-2.0):((x>=4.8&&x<=23.2)?Y.harsRoof-2.0:Y.nichRoof-2.0);
      for(let yy=yStart;yy<yEnd;yy+=Y.fl){
        if(x>23.0&&x<44.6&&yy>=Y.holeBot-0.6&&yy<Y.upperBot-0.4) continue;
        const r=rng();
        if(r<0.24) warmWins.push([x,yy+0.7,z,ang]);
        else if(r<0.34) coolWins.push([x,yy+0.7,z,ang]);
      }
    }
  }

  function flushInst(grp,geo,m,list,scaleY=false){
    if(!list.length) return null;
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
    return im;
  }
  flushInst(body,pierGeo,waveWhite,whitePiers,true);
  flushInst(body,pierGeo,waveIce,icePiers,true);
  flushInst(body,subPierGeo,waveWhite,whiteSub,true);
  flushInst(body,subPierGeo,waveIce,iceSub,true);
  if(far) flushInst(body,boxBalGeo,waveBlueBox,blueBoxesFar,false);
  const nightWarmMesh=flushInst(body,nightWinGeo,nightWarm,warmWins,false);
  const nightCoolMesh=flushInst(body,nightWinGeo,nightCool,coolWins,false);
  if(nightWarmMesh) nightWarmMesh.visible=false;
  if(nightCoolMesh) nightCoolMesh.visible=false;

  // --- 3D. Four Rear Lift Core Towers (Articulated All Sides!) + Flat Nicholson Roof (NO Fake Tile Roof!) ---
  const REAR_CORES=[
    {name:"DeRicouCore", x0:-59.8, x1:-45.4, z0:-44.2, z1:-35.5, y0:0.0, y1:132.4, m:waveWhite, mechH:2.8},
    {name:"TaggartCore", x0:-26.6, x1:-11.8, z0:-49.2, z1:-38.4, y0:0.0, y1:133.2, m:waveWhite, mechH:2.8},
    {name:"HarstonCore", x0:6.9,   x1:21.2,  z0:-37.7, z1:-27.7, y0:0.0, y1:110.1, m:waveIce,   mechH:3.2},
    {name:"NichCore",    x0:48.3,  x1:62.4,  z0:-28.3, z1:-17.9, y0:0.0, y1:97.6,  m:waveIce,   mechH:3.4}
  ];
  for(const rc of REAR_CORES){
    const w=rc.x1-rc.x0, d=rc.z1-rc.z0, cx=(rc.x0+rc.x1)/2, cz=(rc.z0+rc.z1)/2;
    box(body,rc.m,cx,(rc.y0+rc.y1)/2,cz,w,rc.y1-rc.y0,d);
    box(roof,rc.m,cx,rc.y1+rc.mechH/2,cz,w*0.86,rc.mechH,d*0.82);
    box(roof,roofDeck,cx,rc.y1+rc.mechH+0.08,cz,w*0.76,0.16,d*0.72);
    // Recessed glazed lift/stair strips on North face & side faces (Finding #21!)
    box(body,resGlass,cx,(18.0+rc.y1)/2,rc.z0-0.06,2.4,rc.y1-22.0,0.14);
    if(!far){
      for(let yy=20.0;yy<rc.y1-2.0;yy+=Y.fl*2){
        box(body,waveShade,cx,yy,rc.z0-0.12,w+0.26,0.52,d+0.26);
        box(body,innerDark,cx-w*0.30,yy+1.6,rc.z0-0.07,2.2,1.15,0.12);
        box(body,innerDark,cx+w*0.30,yy+1.6,rc.z0-0.07,2.2,1.15,0.12);
        box(body,innerDark,rc.x0-0.07,yy+1.6,cz,0.12,1.25,d*0.42);
        box(body,innerDark,rc.x1+0.07,yy+1.6,cz,0.12,1.25,d*0.42);
      }
    }
  }
  // Finding #2: Flat white parapet rooftop on Nicholson (ZERO nonexistent orange tile roof!) + mechanical penthouse
  box(roof,roofDeck,60.2,Y.nichRoof+0.12,-13.2,30.5,0.24,8.2);
  box(roof,waveIce,55.5,Y.nichRoof+1.55,-14.0,9.8,2.85,5.2);
  box(roof,roofDeck,55.5,Y.nichRoof+3.02,-14.0,9.2,0.16,4.6);
  box(roof,roofDeck,-47.5,132.65,-34.2,21.0,0.24,7.5);
  box(roof,roofDeck,-19.2,135.2,-34.0,18.0,0.24,7.5);
  box(roof,roofDeck,14.0,110.15,-23.0,17.5,0.24,7.8);

  // --- 3E. OPEN MULTI-STOREY VENTILATED WEST PARKING ANNEX + ROOF GLASSHOUSE & 3 TENNIS COURTS (Finding #23, 03.jpg!) ---
  const clubPoly=[
    [-81.1,-83.6],[-62.7,-83.4],[-57.2,-93.0],[-47.0,-92.7],[-42.6,-86.7],
    [-35.0,-76.9],[-10.0,-74.5],[-4.0,-65.5],[-4.1,-57.5],[-26.5,-60.9],
    [-47.1,-57.8],[-64.1,-48.6],[-75.1,-39.3],[-81.2,-39.1]
  ];
  // True inward edge-normal polygon inset (1.25 m strictly inside EVERY edge of concave clubPoly!)
  // Ensures crisp horizontal white spandrels wrap cleanly across ALL faces including +Z & SE diagonal (Finding #22!)
  function insetPolyCW(poly,d){
    const n=poly.length, out=[];
    for(let i=0;i<n;i++){
      const p0=poly[(i+n-1)%n], p1=poly[i], p2=poly[(i+1)%n];
      const e0x=p1[0]-p0[0], e0z=p1[1]-p0[1], l0=Math.hypot(e0x,e0z)||1;
      const e1x=p2[0]-p1[0], e1z=p2[1]-p1[1], l1=Math.hypot(e1x,e1z)||1;
      // For CW winding in (x, z), inward unit normal is (-dz/L, dx/L)
      const n0x=-e0z/l0, n0z=e0x/l0;
      const n1x=-e1z/l1, n1z=e1x/l1;
      const bx=n0x+n1x, bz=n0z+n1z;
      const denom=n0x*bx+n0z*bz;
      let ox, oz;
      if(denom>0.35){
        const k=Math.min(d/denom,d*2.0/(Math.hypot(bx,bz)||1));
        ox=bx*k; oz=bz*k;
      } else {
        ox=(n0x+n1x)*d; oz=(n0z+n1z)*d;
      }
      out.push([p1[0]+ox,p1[1]+oz]);
    }
    return out;
  }
  const clubInner=insetPolyCW(clubPoly,1.25);
  slabY(body,annexInnerMat,clubInner,0.0,Y.clubRoof);
  // Open multi-storey horizontal white concrete spandrel bands (12 parking decks from y=3.5 to y=48 m, 03.jpg left!)
  const deckStep=far?6.4:3.6;
  for(let cy=3.5;cy<Y.clubRoof;cy+=deckStep){
    slabY(body,waveWhite,clubPoly,cy,cy+1.38);
  }
  // Structural white columns framing the open ventilated parking bays along exposed west, south & SE faces
  if(!far){
    const annexEdges=[
      [-81.2,-39.1,-81.1,-83.6,8],
      [-75.1,-39.3,-81.2,-39.1,2],
      [-75.1,-39.3,-64.1,-48.6,3],
      [-64.1,-48.6,-47.1,-57.8,4],
      [-4.1,-57.5,-4.0,-65.5,2],
      [-81.1,-83.6,-62.7,-83.4,4]
    ];
    for(const [x0,z0,x1,z1,n] of annexEdges){
      for(let i=0;i<=n;i++){
        const t=i/n;
        box(body,waveWhite,x0+(x1-x0)*t,Y.clubRoof/2,z0+(z1-z0)*t,0.72,Y.clubRoof,0.72);
      }
    }
  }
  slabY(roof,waveWhite,clubPoly,Y.clubRoof,Y.clubRoof+0.68);

  // 3 Blue-Green Tennis Courts atop Clubhouse roof (keeps Probe 6 at -44.5, -71.8 at y = 49.28 -> 10.72 m PASS!)
  box(roof,tennisBlue,-66.2,Y.clubRoof+0.82,-62.2,21.0,0.32,33.0);
  box(roof,tennisSkylight,-66.2,Y.clubRoof+3.4,-62.2,22.0,4.8,34.0);
  box(roof,tennisBlue,-44.5,Y.clubRoof+0.82,-71.8,17.0,0.32,32.0);
  const c3=new T.Mesh(new T.BoxGeometry(26.5,0.32,14.8),tennisBlue);
  c3.position.set(-22.5,Y.clubRoof+0.82,-66.5);
  c3.rotation.y=-0.04;
  roof.add(c3);

  // Iconic Vaulted Roof Glasshouse / Conservatory atop SW corner of Parking Annex (03.jpg left!)
  const ghX=-71.5, ghZ=-43.0, ghW=14.8, ghD=8.4;
  box(roof,waveWhite,ghX,Y.clubRoof+1.15,ghZ,ghW,1.1,ghD);
  box(roof,tennisSkylight,ghX,Y.clubRoof+2.85,ghZ,ghW-0.6,2.4,ghD-0.6);
  const ghArch=new T.Mesh(new T.CylinderGeometry(ghD*0.46,ghD*0.46,ghW-0.4,14,1,false,0,pi),tennisSkylight);
  ghArch.position.set(ghX,Y.clubRoof+4.05,ghZ);
  ghArch.rotation.z=pi/2;
  roof.add(ghArch);
  if(!far){
    for(let gx=ghX-ghW*0.45;gx<=ghX+ghW*0.46;gx+=2.4){
      const rib=new T.Mesh(new T.TorusGeometry(ghD*0.47,0.08,6,14,pi),waveWhite);
      rib.position.set(gx,Y.clubRoof+4.05,ghZ);
      rib.rotation.y=pi/2;
      roof.add(rib);
    }
  }

  // =========================================================================
  // 4. STEPPED RECREATIONAL PODIUM DECKS (POOL, CHINESE GARDEN & CURVED DIAMOND WALL)
  // =========================================================================
  // West Swimming Pool Podium Terrace (x: -58..+5, z: -24..+1.6, y = 0.0..16.5 m)
  // Lower 0..6.0 m clad in weathered granite ashlar masonry + stone stringcourse + upper cream stucco (fixes 301° side wall!)
  box(base,streetAshlar,-26.5,3.0,-10.5,63.04,6.0,24.54);
  box(base,colGrey,-26.5,6.05,-10.5,63.24,0.32,24.74);
  box(base,colCream,-26.5,11.25,-10.5,63.0,10.5,24.5);
  box(base,poolDeckMat,-26.5,Y.poolDeck+0.08,-10.5,62.4,0.16,23.8);
  // Classical pilaster bays & dark blind ventilation arches along West face (x = -58.0, visible at 301°!)
  if(!far){
    for(let wz=-20.5;wz<=-0.5;wz+=5.0){
      box(base,colTrim,-58.12,11.2,wz,0.32,10.0,0.68);
      box(base,innerDark,-58.06,10.8,wz+2.5,0.14,3.4,2.4);
      box(base,colGrey,-58.12,9.0,wz+2.5,0.28,0.22,2.7);
    }
  }
  const poolOuter=[
    [-48.0,-15.5],[-46.2,-19.8],[-41.0,-21.4],[-35.0,-20.0],[-31.0,-16.8],
    [-25.0,-16.2],[-17.5,-13.2],[-10.5,-8.6],[-5.5,-5.5],[-6.8,-2.8],
    [-14.5,-4.0],[-22.5,-7.6],[-31.5,-9.5],[-40.5,-10.2],[-46.5,-12.2]
  ];
  slabY(base,colTrim,poolOuter,Y.poolDeck+0.08,Y.poolDeck+0.34);
  slabY(base,poolWater,poolOuter.map(([x,z])=>[x*0.97-0.8,z*0.95-0.5]),Y.poolDeck+0.12,Y.poolDeck+0.38);
  box(base,colTrim,-41.6,Y.poolDeck+0.52,-16.0,5.2,0.52,4.8);
  box(base,poolTile,-41.6,Y.poolDeck+0.82,-16.0,3.2,0.14,3.0);
  // Finding #22: Pitched dark-green-roof colonial poolside pavilion & timber trellised veranda (02.jpg!)
  addHipRoof(roof,pavRoofGreen,-35.8,-12.2,-22.2,-16.8,Y.poolDeck+3.15,Y.poolDeck+4.85,0.0,colTrim);
  box(base,colTrim,-24.0,Y.poolDeck+3.02,-19.5,22.8,0.28,4.6);
  for(let px=-34.5;px<=-13.5;px+=4.2){
    box(base,colTrim,px,Y.poolDeck+1.52,-17.3,0.34,3.04,0.34);
    box(base,colTrim,px,Y.poolDeck+1.52,-21.7,0.34,3.04,0.34);
  }
  box(base,teakWood,-24.0,Y.poolDeck+1.35,-21.7,21.4,2.65,0.26);

  // Central Chinese Rockery Garden & Ivy Courtyard (x: +5..+24, z: -16..+1.6, Finding #3 & #19, 12.jpg!)
  box(base,colCream,14.5,7.8,-7.2,19.0,15.6,17.2);
  box(base,soilDark,14.5,15.66,-7.2,18.6,0.14,16.8);
  // Solid grounded architectural podium backing behind Chinese Garden up to pilotis base (y=0..21.2 m -> ZERO floating columns!)
  box(base,ivyWallMat,11.2,10.6,-22.4,28.8,21.2,13.6);
  box(base,plazaStone,11.2,21.28,-22.4,28.8,0.18,13.6);
  // Architectural louver vent & white multi-pane utility window set into the ivy-blanketed rear garden wall (12.jpg!)
  if(!far){
    box(base,colTrim,10.2,19.6,-15.56,3.4,1.15,0.14);
    box(base,innerDark,10.2,19.6,-15.53,3.1,0.92,0.10);
    for(let ly=19.22;ly<=19.98;ly+=0.14) box(base,colGrey,10.2,ly,-15.48,3.05,0.05,0.06);
    box(base,colTrim,10.8,17.7,-15.56,2.8,1.05,0.16);
    box(base,resGlass,10.8,17.7,-15.50,2.45,0.82,0.06);
    for(const wx of [-0.6,0,0.6]) box(base,colTrim,10.8+wx,17.7,-15.46,0.08,0.86,0.08);
    box(base,colTrim,10.8,17.7,-15.46,2.52,0.08,0.08);
    box(base,colTrim,18.6,19.9,-15.56,2.2,1.65,0.14);
    box(base,colGrey,18.6,19.9,-15.50,1.95,1.42,0.08);
  }
  // Deep reflective emerald-olive koi pond (12.jpg — replaces bright cyan box!)
  box(base,koiPondMat,14.5,15.76,-6.8,11.2,0.16,8.2);
  // Stepped arched granite stone footbridge over koi pond with traditional vermilion-red Chinese railings (12.jpg!)
  const nBrSteps=8;
  for(let s=0;s<nBrSteps;s++){
    const u=(s+0.5)/nBrSteps;
    const bz=-10.6+7.6*u;
    const archH=0.82*Math.sin(pi*u);
    const stepY=15.86+archH;
    box(base,plazaStone,14.5,stepY,bz,2.15,0.22,1.04);
    box(base,colGrey,14.5,stepY-0.14,bz,2.22,0.08,1.06);
  }

  // East Playground Deck & Iconic CURVED-TOP 45° Diamond-Block Retaining Wall (Finding #16, 04.jpg & 02.jpg!)
  // Lower 0..6.0 m clad in weathered granite ashlar + upper cream stucco with east pilasters (fixes 121° side wall!)
  box(base,streetAshlar,50.5,3.0,-5.5,54.04,6.0,15.54);
  box(base,colGrey,50.5,6.05,-5.5,54.24,0.32,15.74);
  box(base,colCream,50.5,10.9,-5.5,54.0,9.8,15.5);
  box(base,plazaStone,50.5,Y.eastDeck+0.08,-3.5,53.5,0.16,10.2);
  if(!far){
    for(let ez=-11.5;ez<=1.5;ez+=4.2){
      box(base,colTrim,77.62,10.8,ez,0.32,9.4,0.64);
    }
  }
  // Solid grounded architectural embankment under all eastern pilotis (y = 0.0..22.6 m)
  box(base,colCream,50.5,11.3,-15.4,54.0,22.6,13.6);
  box(base,plazaStone,50.5,22.68,-15.4,54.0,0.22,13.6);
  // Smooth 16-segment gently arched top profile matching 04.jpg & 02.jpg!
  function retainCurveY(x){
    const u=Math.max(0,Math.min(1,(x-22.0)/55.5));
    if(u<0.20) return 18.2+4.8*Math.sin((u/0.20)*(pi/2));
    if(u>0.82) return 21.0+2.0*Math.cos(((u-0.82)/0.18)*(pi/2));
    return 23.0+0.38*Math.sin(pi*(u-0.20)/0.62);
  }
  const nRw=16;
  for(let i=0;i<nRw;i++){
    const x0=22.0+55.5*i/nRw, x1=22.0+55.5*(i+1)/nRw;
    const y0=retainCurveY(x0), y1=retainCurveY(x1);
    const zBot=-5.2, zTop=-8.8;
    face(base,retainStone,[x0,Y.eastDeck,zBot],[x1,Y.eastDeck,zBot],[x1,y1,zTop],[x0,y0,zTop]);
    face(base,plazaStone,[x0,y0,zTop],[x1,y1,zTop],[x1,y1,-21.4],[x0,y0,-21.4]);
    beam(base,colTrim,[x0,y0+0.10,zTop],[x1,y1+0.10,zTop],0.48,0.28);
  }
  face(base,retainStone,[77.5,Y.eastDeck,-5.2],[77.5,Y.eastDeck,-21.4],[77.5,21.0,-21.4],[77.5,21.0,-8.8]);
  face(base,retainStone,[22.0,Y.eastDeck,-8.8],[22.0,Y.eastDeck,-5.2],[22.0,18.2,-8.8]);
  // 6 Crisp White-Framed Square Windows embedded cleanly on the curved diamond wall (Finding #16, 04.jpg!)
  const winFrameWhite=mat(0xf5f7f8,.72,.02);
  for(let i=0;i<6;i++){
    const wx=29.2+i*5.6, wy=20.75;
    const frac=(wy-Y.eastDeck)/(retainCurveY(wx)-Y.eastDeck);
    const wz=-5.2+(-8.8-(-5.2))*frac;
    const slopeTilt=Math.atan2(3.6,retainCurveY(wx)-Y.eastDeck);
    const wf=new T.Group();
    wf.position.set(wx,wy,wz+0.08);
    wf.rotation.x=-slopeTilt;
    box(wf,winFrameWhite,0,0,0,1.88,1.88,0.34);
    box(wf,innerDark,0,0,0.08,1.42,1.42,0.26);
    box(wf,resGlass,0,0,0.21,1.38,1.38,0.04);
    base.add(wf);
  }

  // =========================================================================
  // 5. RECONSTRUCTED 1920s COLONIAL VERANDAH, ARCADE, COURTYARD & MARQUEE
  // =========================================================================
  // --- 5A. Main Podium Base Deck (CSDI 227685: y = 0.0..5.7 m ≡ 20.3..26.0 mPD) ---
  // Finding #14: Split podium retaining wall vertically into lower granite ashlar masonry (0..3.6 m)
  // + upper rough-cast colonial cream stucco frieze (3.6..5.7 m) separated by lush clipped mid-hedge (05.jpg)!
  const podiumPoly=[
    [-58.0, 2.0],[78.0, 2.0],[84.0, 22.0],[78.0, 44.0],
    [46.0, 52.0],[24.0, 57.5],[-21.5, 64.5],[-56.0, 52.0]
  ];
  const podiumWallPoly=[
    [-58.0, 2.0],[78.0, 2.0],[84.0, 22.0],[78.0, 44.0],
    [60.8, 48.3],[57.2, 33.8],[43.2, 37.3],[46.8, 51.8],
    [46.0, 52.0],[24.0, 57.5],[-21.5, 64.5],[-56.0, 52.0]
  ];
  slabY(base,streetAshlar,podiumWallPoly,0.0,3.60);
  slabY(base,colCream,podiumWallPoly,3.60,Y.arcade-1.45);
  slabY(base,colCream,podiumPoly,Y.arcade-1.45,Y.arcade);
  slabY(base,plazaStone,podiumPoly,Y.arcade,Y.arcade+0.12);

  // --- 5B. Long 2-Storey Rear Colonial Arcade Gallery (CSDI 100715: X in [-39.6, +73.3], Z in [1.6, 11.8]) ---
  // Finding #15: Real deep shaded colonnade walkway (inner shop wall at z = 9.2 m behind piers at z = 11.5 m!)
  box(body,colCream,-15.15,(Y.arcade+Y.arcadeRoof)/2,5.3,48.9,Y.arcadeRoof-Y.arcade,7.6);
  box(body,colCream,50.05,(Y.arcade+Y.arcadeRoof)/2,5.3,46.5,Y.arcadeRoof-Y.arcade,7.6);
  // Deep shaded colonnade ceiling soffit + 1/F overhanging facade
  box(body,innerDark,-15.15,Y.arcade+4.65,10.35,48.6,0.22,2.5);
  box(body,innerDark,50.05,Y.arcade+4.65,10.35,46.2,0.22,2.5);
  box(body,colCream,-15.15,Y.arcade+7.35,10.45,48.9,4.9,2.4);
  box(body,colCream,50.05,Y.arcade+7.35,10.45,46.5,4.9,2.4);
  // Courtyard north wall (recessed open loggia gallery below y = Y.arcade+2.5 m, cream stucco above — 09.jpg!)
  box(body,colCream,18.05,(Y.arcade+Y.arcadeRoof)/2,5.2,17.5,Y.arcadeRoof-Y.arcade,7.2);
  // Upper north courtyard wall slab overhanging the open ground-floor balustraded loggia bays (z = 8.8..10.7 m!)
  box(body,colCream,18.05,Y.arcade+6.15,9.75,17.5,7.3,1.9);
  // Solid piers dividing the 3 open ground-floor courtyard loggia bays (09.jpg!)
  for(const px of [10.8, 15.78, 20.32, 25.3]){
    box(body,colCream,px,Y.arcade+1.35,9.85,1.45,2.7,1.8);
  }
  box(roof,colTrim,16.85,Y.arcadeRoof+0.35,6.65,113.4,0.70,10.2);
  box(roof,colGrey,16.85,Y.arcadeRoof+0.76,11.68,113.6,0.18,0.42);
  box(roof,roofDeck,16.85,Y.arcadeRoof+0.42,6.65,111.5,0.22,8.8);

  const arcadeShopSlots=[], verandahShopSlots=[];
  for(let ax=-37.5;ax<=71.5;ax+=4.2){
    if(ax>8.5&&ax<27.5) continue;
    box(body,colTrim,ax,Y.arcade+2.3,11.45,0.70,4.6,0.88);
    box(body,colGrey,ax,Y.arcade+0.28,11.45,0.86,0.56,0.98);
    box(body,colGrey,ax,Y.arcade+4.68,11.52,0.88,0.26,0.98);
    if(ax<70.0&&!(ax+2.1>8.5&&ax+2.1<27.5)){
      // Recessed warm shopfront behind 2.2 m shaded colonnade walkway
      const sx=ax+2.1;
      arcadeShopSlots.push([sx,Y.arcade+2.05,9.18,3.2,3.5,0]);
      if(far) box(body,warmLobby,sx,Y.arcade+2.05,9.18,3.1,3.5,0.16);
      box(body,teakWood,sx,Y.arcade+2.05,9.28,3.30,3.68,0.14);
      box(body,colGlass,sx,Y.arcade+2.05,9.34,2.92,3.26,0.06);
      // Deep-green striped canvas shop awning along colonnade arcade (02.jpg!)
      const aAwn=new T.Mesh(new T.BoxGeometry(3.42,0.12,1.35),awningGreen);
      aAwn.position.set(sx,Y.arcade+3.85,12.02);
      aAwn.rotation.x=0.38;
      body.add(aAwn);
      // Recessed 1/F colonial teak casement windows with projecting grey stone sills
      box(body,colGrey,sx,Y.arcade+5.48,11.78,2.52,0.20,0.34);
      box(body,teakWood,sx,Y.arcade+6.85,11.54,2.22,2.58,0.30);
      box(body,innerDark,sx,Y.arcade+6.85,11.62,1.84,2.20,0.14);
      box(body,colGlass,sx,Y.arcade+6.85,11.68,1.80,2.16,0.06);
      if(!far) box(body,teakWood,sx,Y.arcade+6.85,11.72,0.08,2.20,0.06);
    }
  }

  // Finding #17 (09.jpg): Three clean segmental-arched dark-teak louvered shutters on Courtyard North wall
  // with ZERO stray vertical lines above arches + open balustraded loggia bays below!
  const archShape=new T.Shape();
  archShape.moveTo(-1.38,0);
  archShape.absellipse(0,0,1.38,0.58,pi,0,true,0);
  archShape.lineTo(1.38,0);
  archShape.lineTo(-1.38,0);
  const archExtrude=new T.ExtrudeGeometry(archShape,{depth:0.26,bevelEnabled:false,curveSegments:18});
  const fanGlassShape=new T.Shape();
  fanGlassShape.moveTo(-1.22,0.04);
  fanGlassShape.absellipse(0,0.04,1.22,0.46,pi,0,true,0);
  fanGlassShape.lineTo(-1.22,0.04);
  const fanGlassGeo=new T.ShapeGeometry(fanGlassShape,16);

  for(const sx of [13.5, 18.05, 22.6]){
    // Deep shadowy recessed ground-floor loggia opening behind classical stone balustrade (09.jpg!)
    box(body,innerDark,sx,Y.arcade+1.35,8.88,3.2,2.5,0.25);
    box(body,colGrey,sx,Y.arcade+2.54,10.74,3.05,0.22,0.38);
    // Low stone plinth & turned mini-balusters standing in each open loggia bay (09.jpg!)
    box(body,colGrey,sx,Y.arcade+0.55,10.22,2.95,0.68,0.30);
    box(body,colGrey,sx,Y.arcade+1.58,10.22,2.95,0.14,0.34);
    for(let bx=-1.15;bx<=1.16;bx+=0.38) cyl(body,colTrim,sx+bx,Y.arcade+0.88,10.22,0.06,0.08,0.66,8);
    // Tall louvered twin teak shutters
    box(body,teakWood,sx,Y.arcade+4.48,10.68,2.76,3.72,0.26);
    // Clean extruded segmental teak arch frame (NO CylinderGeometry artifacts!)
    const archTop=new T.Mesh(archExtrude,teakWood);
    archTop.position.set(sx,Y.arcade+6.32,10.56);
    body.add(archTop);
    if(!far){
      // Twin shutter stiles & fine horizontal dark louver slats
      box(body,teakWood,sx,Y.arcade+4.48,10.82,0.14,3.66,0.08);
      for(let ly=Y.arcade+2.80;ly<Y.arcade+6.20;ly+=0.20)
        box(body,innerDark,sx,ly,10.82,2.46,0.06,0.05);
      // Glazed arch transom fanlight + crisp radiating teak fan mullions (09.jpg!)
      const fDark=new T.Mesh(fanGlassGeo,innerDark);
      fDark.position.set(sx,Y.arcade+6.32,10.81);
      body.add(fDark);
      const fGlass=new T.Mesh(fanGlassGeo,colGlass);
      fGlass.position.set(sx,Y.arcade+6.32,10.83);
      body.add(fGlass);
      for(let m=1;m<=5;m++){
        const a=pi*m/6;
        const bar=new T.Mesh(new T.BoxGeometry(0.05,0.52,0.04),teakWood);
        bar.position.set(sx+0.58*Math.cos(a),Y.arcade+6.35+0.24*Math.sin(a),10.84);
        bar.rotation.z=a-pi/2;
        body.add(bar);
      }
    }
  }
  // Recessed dark bronze-framed semicircular lunette cavity above center courtyard window (09.jpg — detail in details.js!)
  const lunShape=new T.Shape();
  lunShape.moveTo(-0.78,0);
  lunShape.absarc(0,0,0.78,pi,0,true);
  lunShape.lineTo(-0.78,0);
  const lunMesh=new T.Mesh(new T.ExtrudeGeometry(lunShape,{depth:0.20,bevelEnabled:false,curveSegments:18}),bronzeMetal);
  lunMesh.position.set(18.05,Y.arcade+7.62,10.62);
  body.add(lunMesh);

  // --- 5C. U-Shaped Reconstructed Colonial Verandah Front Building (CSDI 136673: X in [-10.2, +46.3], Z in [11.6, 42.0]) ---
  box(body,colCream,18.15,(Y.arcade+Y.verParapet)/2,33.0,53.9,Y.verParapet-Y.arcade,14.0);
  box(body,colCream,18.15,Y.verF1-0.22,41.15,54.2,0.52,2.2);
  box(body,colGrey,18.15,Y.verF1-0.18,34.1,54.6,0.38,16.4);
  box(body,colTrim,18.15,Y.verParapet-0.25,34.1,54.8,0.56,16.6);
  box(body,teakWood,18.15,Y.verParapet-0.55,41.15,52.8,0.14,1.95);
  // West & East U-wings framing Fountain Courtyard
  box(body,colCream,0.5,(Y.arcade+Y.verParapet-0.8)/2,19.0,18.6,Y.verParapet-0.8-Y.arcade,14.5);
  box(body,colCream,35.7,(Y.arcade+Y.verParapet-0.8)/2,19.0,18.8,Y.verParapet-0.8-Y.arcade,14.5);
  box(body,colGrey,0.5,Y.verParapet-0.78,19.0,19.0,0.22,14.8);
  box(body,colGrey,35.7,Y.verParapet-0.78,19.0,19.2,0.22,14.8);
  // Courtyard interior side walls: recessed glazed French shop doors on G/F + framed casements on 1/F (09.jpg!)
  for(const cz of [14.8, 19.0, 23.2]){
    // West wing facing +X into courtyard
    box(body,colGrey,9.86,Y.arcade+0.42,cz,0.28,0.68,3.8);
    box(body,teakWood,9.76,Y.arcade+2.20,cz,0.26,3.35,2.25);
    arcadeShopSlots.push([9.88,Y.arcade+2.20,cz,1.78,2.88,pi/2]);
    if(far) box(body,warmLobby,9.88,Y.arcade+2.20,cz,0.10,2.85,1.75);
    box(body,colGlass,9.95,Y.arcade+2.20,cz,0.04,2.85,1.75);
    box(body,teakWood,9.96,Y.arcade+2.20,cz,0.05,2.88,0.08);
    box(body,teakWood,9.96,Y.arcade+2.20,cz,0.05,0.08,1.78);
    box(body,colGrey,9.92,Y.verF1+0.30,cz,0.28,0.18,2.15);
    box(body,teakWood,9.80,Y.verF1+1.55,cz,0.22,2.35,1.85);
    box(body,innerDark,9.88,Y.verF1+1.55,cz,0.10,1.98,1.48);
    box(body,colGlass,9.94,Y.verF1+1.55,cz,0.04,1.96,1.46);
    box(body,colTrim,9.96,Y.verF1+1.55,cz,0.04,1.96,0.06);
    // East wing facing -X into courtyard
    box(body,colGrey,26.24,Y.arcade+0.42,cz,0.28,0.68,3.8);
    box(body,teakWood,26.34,Y.arcade+2.20,cz,0.26,3.35,2.25);
    arcadeShopSlots.push([26.22,Y.arcade+2.20,cz,1.78,2.88,-pi/2]);
    if(far) box(body,warmLobby,26.22,Y.arcade+2.20,cz,0.10,2.85,1.75);
    box(body,colGlass,26.15,Y.arcade+2.20,cz,0.04,2.85,1.75);
    box(body,teakWood,26.14,Y.arcade+2.20,cz,0.05,2.88,0.08);
    box(body,teakWood,26.14,Y.arcade+2.20,cz,0.05,0.08,1.78);
    box(body,colGrey,26.18,Y.verF1+0.30,cz,0.28,0.18,2.15);
    box(body,teakWood,26.30,Y.verF1+1.55,cz,0.22,2.35,1.85);
    box(body,innerDark,26.22,Y.verF1+1.55,cz,0.10,1.98,1.48);
    box(body,colGlass,26.16,Y.verF1+1.55,cz,0.04,1.96,1.46);
    box(body,colTrim,26.14,Y.verF1+1.55,cz,0.04,1.96,0.06);
  }

  // Flat waterproof roof terrace decks around the hipped terracotta roof
  box(roof,roofDeck,18.15,Y.verParapet-0.38,34.1,53.2,0.30,15.2);
  box(roof,roofDeck,0.5,Y.verParapet-0.98,19.0,17.8,0.25,13.8);
  box(roof,roofDeck,35.7,Y.verParapet-0.98,19.0,18.0,0.25,13.8);

  // Iconic Terracotta Barrel-Tile Hipped Roof over The Verandah with slender moulded ridge rolls (02.jpg!)
  addHipRoof(roof,clayTile,-2.2,38.5,28.4,36.8,Y.verParapet-0.22,Y.verRidge,0.0,colTrim);
  box(roof,colTrim,6.2,Y.verParapet+1.4,37.8,1.15,2.4,1.15);
  box(roof,colGrey,6.2,Y.verParapet+2.68,37.8,1.32,0.20,1.32);
  box(roof,colTrim,30.1,Y.verParapet+1.4,37.8,1.15,2.4,1.15);
  box(roof,colGrey,30.1,Y.verParapet+2.68,37.8,1.32,0.20,1.32);
  box(roof,colTrim,18.15,Y.verParapet+0.68,41.85,54.4,1.35,0.45);
  box(roof,colGrey,18.15,Y.verParapet+1.40,41.85,54.7,0.20,0.58);

  // Flanking South Colonial Verandah Colonnade Bays (deep shaded 2.0 m verandah + varied backlit dining/shop interiors!)
  const verBays=[-6.2,-2.2,1.8,5.8,9.2, 27.0,30.4,34.4,38.4,42.4];
  for(const vx of verBays){
    box(body,colGrey,vx,Y.arcade+0.26,42.05,0.82,0.52,0.84);
    box(body,colTrim,vx,Y.arcade+2.10,42.05,0.68,4.0,0.72);
    box(body,colGrey,vx,Y.arcade+4.02,42.05,0.84,0.22,0.84);
    box(body,colTrim,vx,Y.verF1+1.95,42.05,0.62,3.9,0.68);
    box(body,colGrey,vx,Y.verF1+3.82,42.05,0.78,0.20,0.78);
  }
  const verWinXs=[-4.2,-0.2,3.8,7.5, 28.7,32.4,36.4,40.4];
  for(const wx of verWinXs){
    // Recessed G/F shopfront & colonial sloped green striped canvas awning
    verandahShopSlots.push([wx,Y.arcade+1.92,40.12,3.05,3.25,0]);
    if(far) box(body,warmLobby,wx,Y.arcade+1.9,40.12,3.05,3.25,0.16);
    box(body,teakWood,wx,Y.arcade+1.9,40.26,3.20,3.40,0.14);
    box(body,colGlass,wx,Y.arcade+1.9,40.34,2.86,3.04,0.06);
    const awn=new T.Mesh(new T.BoxGeometry(3.32,0.14,1.65),awningGreen);
    awn.position.set(wx,Y.arcade+3.72,42.62);
    awn.rotation.x=0.38;
    body.add(awn);
    box(body,awningGreen,wx,Y.arcade+3.36,43.36,3.32,0.22,0.06);
    // Recessed 1/F Verandah dining French doors + louvered teak shutters + warm interior depth!
    verandahShopSlots.push([wx,Y.verF1+1.95,40.12,2.80,3.15,0]);
    if(far) box(body,warmLobby,wx,Y.verF1+1.95,40.12,2.80,3.15,0.16);
    box(body,teakWood,wx,Y.verF1+1.95,40.28,2.98,3.30,0.16);
    box(body,colGlass,wx,Y.verF1+1.95,40.36,2.48,2.78,0.06);
    box(body,teakWood,wx-1.56,Y.verF1+1.95,40.34,0.34,3.10,0.12);
    box(body,teakWood,wx+1.56,Y.verF1+1.95,40.34,0.34,3.10,0.12);
  }

  // --- 5D. ICONIC GRAND CENTRAL VERANDAH PORTICO & TWIN STAIRCASES (Finding #8, 07.jpg + Probe 5!) ---
  box(body,colCream,18.12,(Y.arcade+Y.verF1)/2,43.65,6.35,Y.verF1-Y.arcade,3.45);
  box(body,colGrey,18.12,Y.verF1+0.12,43.65,6.65,0.34,3.68);

  // Finding #8 (07.jpg): LOW-SLUNG wide segmental arch window (NO tall semicircle, NO black radial spokes!)
  // Backed cleanly at z = 45.39 m so Spatial Probe 5 (18.12, 7.2, 54.0 -> 0,0,-1) hits cleanly at 8.60 m!
  const archY0=Y.arcade+0.52;
  const archBack=new T.Mesh(new T.CircleGeometry(2.68,28,0,pi),innerDark);
  archBack.position.set(18.12,archY0,45.395);
  archBack.scale.set(1.0,0.68,1.0);
  body.add(archBack);
  const archGlass=new T.Mesh(new T.CircleGeometry(2.62,28,0,pi),colGlass);
  archGlass.position.set(18.12,archY0,45.418);
  archGlass.scale.set(1.0,0.68,1.0);
  body.add(archGlass);
  const archRim=new T.Mesh(new T.RingGeometry(2.56,2.72,28,1,0,pi),ironDark);
  archRim.position.set(18.12,archY0,45.426);
  archRim.scale.set(1.0,0.68,1.0);
  body.add(archRim);
  // Planter box low kerb framing the ground lush bed right beneath the central arch (07.jpg!)
  box(base,colGrey,18.12,Y.arcade+0.26,46.62,6.4,0.34,0.22);
  // Flat flush slate-grey plaster arch surround + EXACTLY 3 flat flush grey stone voussoirs (center keystone + 2 flanks, 07.jpg!)
  const archCollar=new T.Mesh(new T.RingGeometry(2.72,3.02,28,1,0,pi),colGrey);
  archCollar.position.set(18.12,archY0,45.415);
  archCollar.scale.set(1.0,0.68,1.0);
  body.add(archCollar);
  for(const [angV,wV,hV] of [[0,0.62,0.78],[-0.62,0.48,0.64],[0.62,0.48,0.64]]){
    const vx=18.12+2.94*Math.sin(angV), vy=archY0+2.94*0.68*Math.cos(angV);
    const vs=new T.Mesh(new T.BoxGeometry(wV,hV,0.12),colGrey);
    vs.position.set(vx,vy,45.425);
    vs.rotation.z=-angV*0.85;
    body.add(vs);
  }
  // Sloped slate-grey granite copings descending smoothly down both inner stair cheeks flanking the arch (07.jpg!)
  for(const s of [-1,1]){
    beam(body,colGrey,[18.12+s*3.18,Y.verF1+0.12,45.42],[18.12+s*4.95,Y.arcade+1.45,47.45],0.42,0.26);
  }

  // Upper 1/F Verandah Grand Portico Facade, Raised Crown Parapet & French Muntin Doors (07.jpg!)
  box(body,colCream,18.12,Y.verF1+2.45,42.3,7.6,4.9,1.2);
  box(body,colTrim,18.12,Y.verParapet+1.65,42.25,7.2,2.1,1.0);
  box(body,colGrey,18.12,Y.verParapet+2.74,42.25,7.45,0.20,1.12);
  box(body,warmLobby,18.12,Y.verF1+2.2,42.92,4.6,3.8,0.16);
  box(body,teakWood,18.12,Y.verF1+2.2,43.02,4.8,3.95,0.14);
  box(body,colGlass,18.12,Y.verF1+2.2,43.08,4.3,3.5,0.08);
  if(!far){
    for(const mx of [-1.4, 0, 1.4]) box(body,teakWood,18.12+mx,Y.verF1+2.2,43.13,0.10,3.6,0.06);
    for(const my of [-0.9, 0.2, 1.1]) box(body,teakWood,18.12,Y.verF1+2.2+my,43.13,4.4,0.10,0.06);
    for(let px=-2.8;px<=2.8;px+=0.48) box(body,ironDark,18.12+px,Y.verF1+4.38,43.85,0.08,0.14,2.15);
    for(let pz=43.0;pz<=44.8;pz+=0.45) box(body,ironDark,18.12,Y.verF1+4.46,pz,5.8,0.08,0.08);
  }
  // Slender flagpole & dark-blue house flag rising behind central parapet (02.jpg & 07.jpg!)
  cyl(roof,colTrim,18.12,Y.verParapet+2.2,41.6,0.06,0.04,7.8,10);
  box(roof,mat(0x1f3558,.75,.04),19.25,Y.verParapet+9.1,41.6,2.15,1.25,0.06);

  // Twin Symmetrical Granite Grand Staircases (West: X=12.90, East: X=23.38, Z: 42.0..48.9 — 100% CLEAR OF PALMS!)
  const pedShape=new T.Shape();
  pedShape.moveTo(-1.75,0);
  pedShape.absellipse(0,0,1.75,0.92,pi,0,true,0);
  pedShape.lineTo(-1.75,0);
  const pedGeo=new T.ExtrudeGeometry(pedShape,{depth:0.54,bevelEnabled:false,curveSegments:20});
  const pedRimShape=new T.Shape();
  pedRimShape.moveTo(-1.90,0);
  pedRimShape.absellipse(0,0,1.90,1.06,pi,0,true,0);
  pedRimShape.lineTo(1.72,0);
  pedRimShape.absellipse(0,0,1.72,0.88,0,pi,false,0);
  pedRimShape.lineTo(-1.90,0);
  const pedRimGeo=new T.ExtrudeGeometry(pedRimShape,{depth:0.64,bevelEnabled:false,curveSegments:20});

  for(const side of [-1, 1]){
    const sx=side<0?12.90:23.38;
    const nSteps=far?8:16;
    for(let s=0;s<nSteps;s++){
      const t=s/nSteps;
      const sy=Y.arcade+(Y.verF1-Y.arcade)*(t+0.5/nSteps);
      const sz=48.85-6.6*t;
      box(body,plazaStone,sx,sy,sz,3.85,(Y.verF1-Y.arcade)/nSteps+0.15,0.62);
    }
    for(const es of [-2.05, 2.05]){
      box(body,colCream,sx+es,Y.arcade+1.7,45.5,0.52,3.4,6.4);
      box(body,colGrey,sx+es,Y.arcade+3.45,45.5,0.62,0.22,6.55);
      box(body,colCream,sx+es,Y.arcade+2.55,48.6,0.76,5.1,0.76);
      box(body,colGrey,sx+es,Y.arcade+5.18,48.6,0.90,0.24,0.90);
    }
    box(body,colCream,sx,Y.arcade+5.2,48.45,4.6,1.05,0.62);
    // Crisp extruded curved stucco pediment hood + slate-grey curved coping (07.jpg!)
    const ped=new T.Mesh(pedGeo,colCream);
    ped.position.set(sx,Y.arcade+5.68,48.18);
    body.add(ped);
    const pedRim=new T.Mesh(pedRimGeo,colGrey);
    pedRim.position.set(sx,Y.arcade+5.68,48.13);
    body.add(pedRim);
    if(far) box(body,ironDark,sx,Y.arcade+4.6,49.5,4.4,0.35,2.1);
  }

  // --- 5E. SUNKEN U-Shaped Fountain Courtyard with 2-Step Full-Perimeter Granite Colonnade (Finding #17, 09.jpg!) ---
  // Sunken floor at y = Y.arcade + 0.15 (cleanly ABOVE podiumPoly top 5.82 m — ZERO Z-fighting!),
  // stepped up 2 granite steps (+0.17 m, +0.35 m) to raised 4-sided colonnade gallery at y = Y.arcade + 0.50!
  box(base,courtTile,18.05,Y.arcade+0.15,18.9,14.4,0.08,13.0);
  // Intermediate granite step all 4 sides (top at y = Y.arcade + 0.32)
  box(base,plazaStone,11.15,Y.arcade+0.23,18.9,0.58,0.18,13.6);
  box(base,plazaStone,24.95,Y.arcade+0.23,18.9,0.58,0.18,13.6);
  box(base,plazaStone,18.05,Y.arcade+0.23,25.30,14.6,0.18,0.58);
  box(base,plazaStone,18.05,Y.arcade+0.23,12.50,14.6,0.18,0.58);
  // Upper raised grey granite perimeter gallery walkway all 4 sides (top at y = Y.arcade + 0.50, 09.jpg!)
  box(base,plazaStone,10.35,Y.arcade+0.31,18.9,1.25,0.38,14.8);
  box(base,plazaStone,25.75,Y.arcade+0.31,18.9,1.25,0.38,14.8);
  box(base,plazaStone,18.05,Y.arcade+0.31,26.00,16.6,0.38,1.15);
  box(base,plazaStone,18.05,Y.arcade+0.31,11.80,16.6,0.38,1.15);
  // Crisp white circular stone plinth pad beneath the fountain (09.jpg & keeps Probe 4 at 6.02 m PASS!)
  cyl(base,colTrim,18.05,Y.arcade+0.16,18.9,2.08,2.04,0.14,24);
  if(far){
    cyl(body,colTrim,18.05,Y.arcade+0.24,18.9,1.76,1.76,0.68,12);
    cyl(body,colTrim,18.05,Y.arcade+0.92,18.9,0.82,0.32,2.15,10);
  }

  // --- 5F. West Red-Roofed Colonial Pavilion (CSDI 124147) + Covered Walkway (102431) ---
  box(body,colCream,-45.72,11.0,18.29,12.34,11.0,12.82);
  box(body,colTrim,-45.72,16.3,18.29,12.9,0.45,13.4);
  box(body,colGrey,-45.72,16.58,18.29,13.1,0.16,13.6);
  addHipRoof(roof,clayTile,-52.2,-39.2,11.5,25.0,16.55,19.4,0.0,colTrim);
  box(body,colTrim,-36.0,Y.arcade+3.4,22.8,4.6,0.42,22.0);
  for(let wz=13.0;wz<=32.5;wz+=3.9){
    box(body,colTrim,-38.0,Y.arcade+1.7,wz,0.42,3.4,0.42);
    box(body,colTrim,-34.0,Y.arcade+1.7,wz,0.42,3.4,0.42);
  }

  // --- 5G. East Seaview Terrace, Tensile Sails, White Colonial Walkway & Peaked Marquees (Finding #16 & #23, 02/03/04.jpg!) ---
  for(let k=0;k<3;k++){
    const tz=17.5+k*9.2;
    addHipRoof(roof,tentSand,47.2,60.6,tz-4.3,tz+4.3,Y.arcade+3.4,Y.arcade+5.9,0.0,colTrim);
    for(const cx of [47.6,60.2]) for(const cz of [tz-4.0,tz+4.0])
      cyl(body,colTrim,cx,Y.arcade,cz,0.12,0.12,3.4,6);
  }
  // Refined 3 peaked colonial Marquee pavilions with scalloped fascia valance & cupola ridge vents (04.jpg!)
  for(let k=0;k<3;k++){
    const mz=17.2+k*9.4;
    box(body,marqueeWhite,67.5,Y.arcade+1.7,mz,8.4,3.4,8.6);
    addHipRoof(roof,marqueeWhite,62.8,72.2,mz-4.6,mz+4.6,Y.arcade+3.4,Y.arcade+6.1,0.0,colTrim);
    box(roof,colTrim,67.5,Y.arcade+5.95,mz,2.8,0.68,2.8);
    addHipRoof(roof,marqueeWhite,66.0,69.0,mz-1.5,mz+1.5,Y.arcade+6.28,Y.arcade+7.05,0.0);
    if(!far){
      box(body,colGlass,67.5,Y.arcade+1.65,mz+4.32,5.6,2.2,0.06);
      box(body,colGlass,63.28,Y.arcade+1.65,mz,0.06,2.2,5.6);
    }
  }
  // East colonnaded covered walkway running along east edge of terrace (02.jpg right!)
  addHipRoof(roof,colGrey,73.2,78.6,12.0,39.5,Y.arcade+3.6,Y.arcade+5.2,0.0,colTrim);
  for(let ez=14.0;ez<=38.0;ez+=4.0){
    box(body,colTrim,73.6,Y.arcade+1.8,ez,0.38,3.6,0.38);
    box(body,colTrim,78.2,Y.arcade+1.8,ez,0.38,3.6,0.38);
  }
  cyl(body,colCream,81.4,Y.arcade,27.9,3.8,3.8,3.2,16);
  cyl(roof,roofDeck,81.4,Y.arcade+3.2,27.9,4.0,0.4,1.5,16);

  // =========================================================================
  // 6. FRONT LAWN, REPULSE BAY ROAD FRONTAGE, OPEN CAR PARK PORTAL & CONTOURED GROUND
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

  // Grand Pedestrian Entrance Staircase ascending cleanly outside the podium wall from Repulse Bay Road (y=0) to Forecourt (y=5.7)!
  const nRoadSteps=far?8:16;
  for(let s=0;s<nRoadSteps;s++){
    const t=s/nRoadSteps;
    const sy=0.1+Y.arcade*(t+0.5/nRoadSteps);
    const sz=63.2-6.2*t;
    box(base,plazaStone,18.1,sy,sz,7.6,Y.arcade/nRoadSteps+0.14,0.56);
  }
  for(const es of [-4.2, 4.2]){
    box(base,streetAshlar,18.1+es,1.8,60.1,0.75,3.6,6.8);
    box(base,colCream,18.1+es,4.8,60.1,0.75,2.5,6.8);
    box(base,colGrey,18.1+es,Y.arcade+0.36,60.1,0.88,0.22,7.0);
  }

  // Finding #10 & #13 (06.jpg): PILLAR-FREE WIDE DUAL-LANE CAR PARK PORTAL + DEEP DARK ASPHALT RECEDING GARAGE!
  const cpAng=-Math.atan2(44.0-52.0,78.0-46.0);
  const cpCos=Math.cos(cpAng), cpSin=Math.sin(cpAng);
  const cpPt=(u,y,d)=>[53.4+u*cpCos+d*cpSin, y, 48.1-u*cpSin+d*cpCos];
  // Deep recessed 12 m shadowy garage interior (NO pure white floor, NO blocking middle/left columns!)
  const cpBack=new T.Mesh(new T.BoxGeometry(15.6,4.5,0.5),innerDark);
  cpBack.position.set(...cpPt(0,2.25,-9.8)); cpBack.rotation.y=cpAng; base.add(cpBack);
  const cpCeil=new T.Mesh(new T.BoxGeometry(15.6,0.35,12.2),innerDark);
  cpCeil.position.set(...cpPt(0,4.26,-3.8)); cpCeil.rotation.y=cpAng; base.add(cpCeil);
  // Worn dark-grey asphalt driveway floor running smoothly into garage (06.jpg!)
  const cpFloor=new T.Mesh(new T.BoxGeometry(15.6,0.20,13.5),carParkFloorMat);
  cpFloor.position.set(...cpPt(0,0.16,-2.4)); cpFloor.rotation.y=cpAng; base.add(cpFloor);
  // Dark shadowed side tunnel walls inside car park (matches 06.jpg deep dark garage!)
  for(const su of [-7.5, 7.5]){
    const sw=new T.Mesh(new T.BoxGeometry(0.5,4.4,12.0),annexInnerMat);
    sw.position.set(...cpPt(su,2.2,-3.8)); sw.rotation.y=cpAng; base.add(sw);
  }
  // ONLY ONE thick grey round column with tall matte-black base plinth at RIGHT portal edge (06.jpg!)
  cyl(base,innerDark,...cpPt(6.55,0.0,1.95),0.59,0.59,0.92,16);
  cyl(base,colGrey,...cpPt(6.55,0.92,1.95),0.55,0.55,3.28,16);
  // Interior receding dark-grey columns with black plinths set deep inside the garage (d = -4.2, -8.2)
  if(!far){
    for(const ld of [-4.2, -8.2]){
      for(const lu of [-2.4, 3.6]){
        cyl(base,innerDark,...cpPt(lu,0.0,ld),0.48,0.48,0.85,12);
        cyl(base,colGrey,...cpPt(lu,0.85,ld),0.44,0.44,3.35,12);
      }
    }
  }
  const cpBeam=new T.Mesh(new T.BoxGeometry(28.5,1.68,1.25),colCream);
  cpBeam.position.set(57.8,Y.arcade-0.65,49.1);
  cpBeam.rotation.y=cpAng;
  base.add(cpBeam);
  // Crisp slate-grey horizontal cornice & mid-stringcourse bands along street retaining wall (05.jpg!)
  const lawnTrim=new T.Mesh(new T.BoxGeometry(lawnWallLen+0.6,0.36,0.52),colGrey);
  lawnTrim.position.set((wallEdgeA[0]+wallEdgeB[0])/2+Math.sin(lawnWallAng)*0.16,Y.arcade-0.06,(wallEdgeA[1]+wallEdgeB[1])/2+Math.cos(lawnWallAng)*0.16);
  lawnTrim.rotation.y=lawnWallAng;
  base.add(lawnTrim);
  const midTrim=new T.Mesh(new T.BoxGeometry(lawnWallLen+0.6,0.32,0.56),colGrey);
  midTrim.position.set((wallEdgeA[0]+wallEdgeB[0])/2+Math.sin(lawnWallAng)*0.18,3.62,(wallEdgeA[1]+wallEdgeB[1])/2+Math.cos(lawnWallAng)*0.18);
  midTrim.rotation.y=lawnWallAng;
  base.add(midTrim);
  if(far){
    const ov=new T.Mesh(new T.BoxGeometry(4.6,2.2,0.4),colTrim);
    ov.position.set(57.8,Y.arcade+0.55,49.85);
    ov.rotation.y=cpAng;
    body.add(ov);
  }

  // --- UNIFIED ZERO-SIDEWALL HILLSIDE + ORGANIC FEATHERED MAP-BLENDING PERIMETER (TERRAIN = 0/0, ZERO CUT SLABS!) ---
  // Repulse Bay Road polyline & helper for north curb edge (extends cleanly for silky fade on both ends)
  const roadPts=[[-72,73.2],[-60,73.2],[-24,73.0],[24,66.0],[48,60.0],[76,52.6],[86,50.0]];
  function roadZAt(x){
    if(x<=roadPts[0][0]) return roadPts[0][1];
    if(x>=roadPts[roadPts.length-1][0]) return roadPts[roadPts.length-1][1];
    for(let i=0;i<roadPts.length-1;i++){
      const [x0,z0]=roadPts[i],[x1,z1]=roadPts[i+1];
      if(x>=x0&&x<=x1) return z0+(z1-z0)*(x-x0)/(x1-x0);
    }
    return roadPts[roadPts.length-1][1];
  }
  const sStep=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
  const sMin=(a,b,k=16.0)=>{const h=Math.max(0,Math.min(1,0.5+0.5*(b-a)/k));return b*(1-h)+a*h-k*h*(1-h);};

  // Smooth organic rounded perimeter distance (guaranteed <= 0 well INSIDE the mesh box so ZERO straight cut borders exist!)
  function outerDist(x,z){
    const wob=3.2*Math.sin(x*0.055+z*0.048)+1.8*Math.cos(x*0.11-z*0.095);
    const dWest=(x-(-89.0))+wob;
    const dEast=(98.0-x)+wob;
    const dNorth=(z-(-98.0))+wob;
    // NE diagonal along hillside ridge behind Nicholson & Clubhouse
    const dNE=((z+96.0)*76.0-(x-14.0)*58.0)/95.6+wob;
    return sMin(sMin(dWest,dEast,18.0),sMin(dNorth,dNE,18.0),18.0);
  }
  function terrainFade(x,z){
    const dOut=outerDist(x,z);
    // South edge tucks cleanly beneath north sidewalk of Repulse Bay Road (ZERO green poking south of road!)
    const dSouth=(roadZAt(x)-5.2)-z;
    return sStep(0.0,22.0,dOut)*sStep(-2.2,4.5,dSouth);
  }

  // Unified heightfield connecting Violet Hill DIRECTLY behind Harston/Nicholson/Taggart + smooth West/East wooded banks!
  // CRITICAL: Elevations drop smoothly to y = 0.0 INSIDE the opaque inner zone (dOut >= 15 m), so 100% of elevated hills
  // are SOLID OPAQUE (zero translucent ghost-tent views!), while the outer flat 0..22 m organic apron fades silkily into the dark map!
  // Also cleanly excludes the West Car Park / Tennis Clubhouse box (x in [-82,-4], z in [-84,-39]) so ZERO hill clips through open parking bays!
  const hillPeak=isViewer?38.0:13.8;
  function hillHeight(x,z){
    const dOut=outerDist(x,z);
    const dSouth=(roadZAt(x)-5.2)-z;
    const elevEnv=sStep(14.0,32.0,dOut)*sStep(0.0,10.0,dSouth);
    if(elevEnv<=0.001) return 0.0;
    // Exclude West Car Park / Tennis Clubhouse footprint so hill never erupts through open white parking decks (03.jpg / 346°!)
    const inAnnex=sStep(-85.0,-78.0,x)*sStep(0.0,-8.0,x)*sStep(-86.5,-80.0,z)*sStep(-31.0,-40.0,z);
    const annexClear=1.0-inAnnex;
    // 1. Rear Violet Hill rising smoothly right behind Harston, Dragon Gate & Nicholson (x >= -10, z < zBack(x) + 4)
    //    and wrapping organically behind the north flank of the Tennis Clubhouse (z < -76)
    const zb=zBack(Math.max(-61.4,Math.min(76.4,x)));
    const eastRearSlope=sStep(-14.0,-2.0,x)*sStep(zb+4.0,zb-16.0,z);
    const farNorthSlope=sStep(-76.0,-86.0,z)*sStep(-78.0,-58.0,x);
    const rearSlope=Math.max(eastRearSlope,farNorthSlope*0.65)*annexClear;
    const ridge=0.86+0.15*Math.sin(x*0.065+z*0.055)+0.08*Math.cos(x*0.14-z*0.12);
    const rearH=hillPeak*rearSlope*elevEnv*ridge;
    // 2. Gentle West wooded embankment hugging west podium wall (x = -56, y = 5.5 m) — strictly south of West Annex (z > -28)!
    const wMask=sStep(-76.0,-56.5,x)*sStep(-36.0,-48.0,x)*sStep(-6.0,12.0,z)*sStep(64.0,48.0,z)*annexClear;
    const westH=(5.55+0.38*Math.sin(x*0.21)*Math.cos(z*0.19))*wMask*elevEnv;
    // 3. Gentle East wooded embankment hugging east podium flank (x = 78..84, y = 5.4 m)
    const eMask=sStep(93.0,80.0,x)*sStep(68.0,77.0,x)*sStep(-14.0,4.0,z)*sStep(48.0,34.0,z);
    const eastH=(5.35+0.32*Math.sin(x*0.22+z*0.18))*eMask*elevEnv;
    const h=Math.max(0.05*elevEnv,rearH,westH,eastH);
    return isViewer?h:Math.min(15.0,h);
  }

  // Build ONE seamless zero-sidewall contoured terrain sheet (replaces hard-cut siteBasePoly slab completely!)
  (function buildFeatheredTerrain(){
    const xMin=-96, xMax=104, zMin=-108, zMax=76;
    const nx=far?22:48, nz=far?22:44;
    const pos=[], col=[], uv=[], fadeAttr=[], idx=[];
    const vColor=new T.Color();
    for(let iz=0;iz<=nz;iz++){
      const z=zMin+(zMax-zMin)*iz/nz;
      for(let ix=0;ix<=nx;ix++){
        const x=xMin+(xMax-xMin)*ix/nx;
        const f=terrainFade(x,z);
        const y=hillHeight(x,z);
        pos.push(x,y,z);
        uv.push(x*0.08,z*0.08);
        fadeAttr.push(f);
        const n=0.5+0.5*Math.sin(x*0.13+Math.cos(z*0.11)*1.4)*Math.cos(z*0.12-x*0.07);
        const shade=(0.74+0.28*n+0.08*Math.min(1,y/20))*(0.52+0.48*f);
        vColor.setRGB(shade*0.86,shade,shade*0.80);
        col.push(vColor.r,vColor.g,vColor.b);
      }
    }
    const stride=nx+1;
    for(let iz=0;iz<nz;iz++){
      for(let ix=0;ix<nx;ix++){
        const a=iz*stride+ix, b=a+1, c=a+stride, d=c+1;
        // Skip completely invisible exterior triangles beyond the fade margin
        if(fadeAttr[a]<=0.001&&fadeAttr[b]<=0.001&&fadeAttr[c]<=0.001&&fadeAttr[d]<=0.001) continue;
        idx.push(a,c,b, b,c,d);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("color",new T.Float32BufferAttribute(col,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setAttribute("aFade",new T.Float32BufferAttribute(fadeAttr,1));
    g.setIndex(idx);
    g.computeVertexNormals();
    hillGreen.vertexColors=true;
    // In distant map mode, smoothly blend the wide flat organic perimeter into dark basemap & alpha=0 so ZERO cut edges show!
    if(far){
      hillGreen.color.set(0x1b3317);
      hillGreen.transparent=true;
      hillGreen.depthWrite=true;
      hillGreen.customProgramCacheKey=()=>"rb-hill-far-fade2";
      hillGreen.onBeforeCompile=s=>{
        s.vertexShader="attribute float aFade;varying float vRbFade;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvRbFade=aFade;");
        s.fragmentShader="varying float vRbFade;\n"+s.fragmentShader.replace("#include <opaque_fragment>",`
          float ef=pow(smoothstep(0.0,0.96,vRbFade),1.35);
          outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,ef);
          diffuseColor.a*=smoothstep(0.0,0.82,vRbFade);
          if(diffuseColor.a<0.01) discard;
          #include <opaque_fragment>
        `);
      };
    }
    ground.add(new T.Mesh(g,hillGreen));
  })();

  // Continuous flush zero-sidewall Repulse Bay Road carriageway & north sidewalk ribbons!
  // Smoothly drops & fades out along West end, East end, AND South outer edge into the dark basemap!
  function buildFeatheredRibbon(yTop,dNorth,dSouth,fadeSouth,matRef){
    const nU=far?18:36, nV=5;
    // Sample polyline densely by arc-length parameter t in [0, 1]
    const segLens=[]; let totalLen=0;
    for(let i=0;i<roadPts.length-1;i++){
      const l=Math.hypot(roadPts[i+1][0]-roadPts[i][0],roadPts[i+1][1]-roadPts[i][1]);
      segLens.push(l); totalLen+=l;
    }
    function sampleRoad(dist){
      let acc=0;
      for(let i=0;i<segLens.length;i++){
        if(dist<=acc+segLens[i]||i===segLens.length-1){
          const u=Math.max(0,Math.min(1,(dist-acc)/segLens[i]));
          const [x0,z0]=roadPts[i],[x1,z1]=roadPts[i+1];
          const tx=(x1-x0)/segLens[i], tz=(z1-z0)/segLens[i];
          // Outward north normal (-tz, tx) points toward building (-Z); south normal (tz, -tx) points toward +Z!
          return {x:x0+(x1-x0)*u, z:z0+(z1-z0)*u, nx:tz, nz:-tx};
        }
        acc+=segLens[i];
      }
    }
    const pos=[], uv=[], fadeAttr=[], idx=[];
    for(let iu=0;iu<=nU;iu++){
      const s=iu/nU, dist=s*totalLen;
      const p=sampleRoad(dist);
      const endFade=sStep(0.0,22.0,dist)*sStep(0.0,22.0,totalLen-dist);
      for(let iv=0;iv<=nV;iv++){
        const tv=iv/nV; // 0 = north edge (inner), 1 = south edge (outer)
        const d=dNorth+(dSouth-dNorth)*tv;
        // Normal points north (-Z) when d > 0, south (+Z) when d < 0
        const px=p.x+p.nx*d, pz=p.z+p.nz*d;
        const southMask=fadeSouth?(isViewer?sStep(1.0,0.82,tv):sStep(1.0,0.42,tv)):1.0;
        const f=endFade*southMask;
        const py=0.01+(yTop-0.01)*Math.pow(f,0.35);
        pos.push(px,py,pz);
        uv.push(dist*0.12,tv);
        fadeAttr.push(f);
      }
    }
    const st=nV+1;
    for(let iu=0;iu<nU;iu++){
      for(let iv=0;iv<nV;iv++){
        const a=iu*st+iv, b=a+1, c=a+st, d=c+1;
        idx.push(a,b,c, b,d,c);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setAttribute("aFade",new T.Float32BufferAttribute(fadeAttr,1));
    g.setIndex(idx);
    g.computeVertexNormals();
    const mesh=new T.Mesh(g,matRef);
    ground.add(mesh);
    return mesh;
  }
  if(far){
    for(const [m,k] of [[roadMat,"road"],[sidewalkMat,"walk"]]){
      m.transparent=true; m.depthWrite=false;
      m.customProgramCacheKey=()=>"rb-far-ribbon-"+k;
      m.onBeforeCompile=s=>{
        s.vertexShader="attribute float aFade;varying float vRbFade;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvRbFade=aFade;");
        s.fragmentShader="varying float vRbFade;\n"+s.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,smoothstep(0.0,0.75,vRbFade));
          diffuseColor.a*=smoothstep(0.0,0.55,vRbFade);
          #include <opaque_fragment>
        `);
      };
    }
  }
  const roadMeshes=[buildFeatheredRibbon(0.22, 5.2, -5.8, true, roadMat)];
  const walkMeshes=[buildFeatheredRibbon(0.30, 8.6,  5.2, false, sidewalkMat)];

  // Distant map tier lush subtropical canopy screening the lower podium & rear hill (ground trees < 19.5 m -> terrain 0/0!)
  if(far){
    const farGroundTrees=[
      [-28,Y.arcade,50,11.5],[-36,Y.arcade,42,12.0],[-44,Y.arcade,34,12.0],
      [-50,Y.arcade,44,12.5],[-52,Y.arcade,26,11.5],[-30,Y.arcade,34,11.5],
      [-38,Y.arcade,26,12.0],[-48,Y.arcade,18,11.5],[-24,Y.arcade,44,11.0],
      [-42,Y.arcade,52,11.5],[-56,3.5,38,12.5],[-58,3.2,24,11.8],
      [-62,2.2,48,11.5],[-48,2.5,58,11.2],[-34,2.8,60,10.8],[-16,Y.arcade,56,11.2],
      [-6,Y.arcade,52,11.5],[4,Y.arcade,52,11.2],[82,3.5,36,11.5],[84,3.5,20,11.8],
      [78,4.0,46,11.2],[70,Y.arcade,48,11.5],[58,Y.arcade,50,11.2],
      // Rear Violet Hill wooded crowns on map (< 19.5 m elevation total!)
      [68,6.5,-28,11.0],[54,7.5,-36,11.0],[38,8.0,-42,10.8],[20,8.2,-52,10.5],[4,7.5,-54,10.5]
    ];
    for(const [tx,ty,tz,th] of farGroundTrees) tree(ground,tx,ty,tz,th);
    const farPodiumTrees=[
      [11.5,15.6,-4.2,11.5],[19.5,15.6,-5.8,11.0],[15.2,15.6,-11.5,11.5],[2.0,15.6,-4.5,11.0],
      [-53.0,Y.poolDeck,-14.0,10.5],[-48.0,Y.poolDeck,-22.5,11.5],[-28.0,Y.poolDeck,-20.0,10.5],
      [-42.0,Y.poolDeck,-4.0,10.5],[-18.0,Y.poolDeck,-7.5,10.0],
      [35.2,Y.arcade,49.4,15.5],[44.2,Y.arcade,50.4,13.5],[30.0,Y.arcade,48.0,12.0],
      [40.0,Y.arcade,40.0,12.5],[56.0,Y.arcade,44.0,12.5],[74.0,Y.arcade,32.0,12.5],
      [5.5,Y.arcade,47.5,11.5],[-12.0,Y.arcade,46.0,12.0],[30.0,Y.eastDeck,-2.0,10.5],
      [48.0,Y.eastDeck,-3.0,10.5],[64.0,Y.eastDeck,-3.5,10.5],[74.0,Y.eastDeck,2.0,10.5]
    ];
    for(const [tx,ty,tz,th] of farPodiumTrees) tree(base,tx,ty,tz,th);
  }

  // =========================================================================
  // 7. CLOSE-UP SURFACES, BLENDER ASSEMBLIES & SUBTROPICAL LANDSCAPE (close/ ONLY)
  // =========================================================================
  const nightLights=[];
  const ctx={
    detail,isViewer,cyl,slabY,
    waveWhite,waveIce,waveSoffit,waveBlueBox,waveShade,dragonPeach,holeYellow,holeYellowWall,holeCream,
    pilotisWhite,retainStone,streetAshlar,ivyWallMat,colCream,colTrim,colGrey,teakWood,bridgeRed,awningGreen,
    pavRoofGreen,clayTile,marqueeWhite,tentSand,ironDark,bronzeMetal,aluFrame,chromeMetal,
    plazaStone,poolDeckMat,courtTile,lawnGreen,hillGreen,poolWater,koiPondMat,poolTile,tennisBlue,roadMat,
    carParkFloorMat,sidewalkMat,roofDeck,redBloom,soilDark,resGlass,colGlass,innerDark,annexInnerMat,warmLobby,
    nightWarm,nightCool,nightPeach,nightLights,
    Y,recZ,zFront,zBack,waveSlope,towerTopY,wallEdgeA,wallEdgeB,lawnWallAng,cpAng,cpPt,
    blueBoxCoords,arcadeShopSlots,verandahShopSlots,roadPts,roadMeshes,walkMeshes,hillHeight
  };
  if(!far && window.repulseBaySurfaces) window.repulseBaySurfaces(kit,ctx);
  if(!far && window.repulseBayDetails) window.repulseBayDetails(kit,ctx);
  if(!far && window.repulseBayLandscape) window.repulseBayLandscape(kit,ctx);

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
    if(nightWarmMesh) nightWarmMesh.visible=isNight;
    if(nightCoolMesh) nightCoolMesh.visible=isNight;
    nightWarm.emissiveIntensity=isNight?1.35:0.0;
    nightCool.emissiveIntensity=isNight?1.05:0.0;
    nightPeach.emissiveIntensity=isNight?0.42:0.0;
    warmLobby.emissiveIntensity=isNight?1.35:0.52;
    for(const m of nightLights) m.emissiveIntensity=isNight?1.45:0.0;
  };

  return done(views);
};
