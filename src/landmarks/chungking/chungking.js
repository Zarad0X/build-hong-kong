// 重慶大廈 · Chungking Mansions (36–44 Nathan Road, Tsim Sha Tsui, 1961; 2011 facade renovation)
// Local metres with heading=85.98°:
//   +Z faces 265.98° W straight onto Nathan Road (front facade at z ≈ +48.45 m, podium recessed to z ≈ +46.20 m)
//   -Z faces 85.98° E toward Minden Row (rear Blocks C & E to z ≈ -39.90 m)
//   -X faces 355.98° N toward Holiday Inn Golden Mile / Mody Road (north alley at x ≈ -27.50 m)
//   +X faces 175.98° S toward Imperial Hotel / Middle Road (SW notch at x ≈ +9.35, south alley at x ≈ +33.00 m)
// Footprints derived from OSM ways 39315991 (podium), 223292956 (Block A), 223292961–223292970 (Blocks B–E),
// Hong Kong LandsD Z20 orthophoto, and 2021–2024 street & aerial photography.
window.buildChungkingMansions=detail=>{
  const kit=window.makeLandmarkParts("chungking",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box,tube,beam,slab,body,base,roof,ground,done}=kit;

  // Palette calibrated to 2021-2024 daylight & 2013 aerial photography:
  // Cool lavender-grey renovated front spandrels, mid-grey concrete tower sides/rear,
  // crisp pale-grey parapets & drip ledges, weathered dark grey-brown concrete/waterproof roofs,
  // dark speckled green-black granite entrance portal, brushed brass lettering, weathered concrete alleys.
  const frontGrey=mat(0x8c8b95,.82,.04);
  const sideGrey=mat(0x7e828b,.86,.03);
  const paleLedge=mat(0xb6b8c0,.76,.04);
  const parapetCol=mat(0xc8cacf,.80,.02);
  const darkConcrete=mat(0x61656d,.90,.02);
  const roofDeck=mat(0x67645e,.94,.01);
  const roofWeath=mat(0x736357,.94,.01);
  const soffitWarm=mat(0x94887a,.74,.08);
  const darkGranite=mat(0x1f2524,.36,.12);
  const brassGold=metal(0xd5b05e,.42);
  const bronzeFrame=metal(0x3a352f,.32);
  const steelMat=metal(0x70767e,.34);
  const aluMullion=metal(0xd5dade,.28);
  const darkMullion=metal(0x252a30,.28);
  const podiumWall=mat(0x2b2a2e,.72,.08);
  const sidewalkMat=mat(0x8a8c90,.94,.01);
  const roadMat=mat(0x45484d,.96,.01);
  const zebraYellow=mat(0xd7a832,.86,.02);
  const curbMat=mat(0xa8aaae,.90,.01);
  const alleyMat=mat(0x5a5d62,.95,.01);
  const awningTaupe=mat(0x92725b,.88,.02);
  const awningYellow=mat(0xdfa234,.82,.02);
  const awningAmber=mat(0xc68029,.82,.02);
  const acWhite=mat(0xc9cdd1,.64,.10);
  const ductMetal=metal(0x8e949b,.36);

  // Registered reflective glass surfaces (consistent names across map / mapExterior / viewer)
  // Tuned darker & crisper against 04_dec2022_peking01.jpg & 01_apr2024_facade.jpg
  const winGlass=glass("windows",0x1b282e,.32,58,2.2);
  const greenGlass=glass("green_ribbon",0x1c534b,.34,58,1.8);
  const shopGlass=glass("shopfront",0x1a2832,.42,12,2.4);
  shopGlass.transparent=true; shopGlass.opacity=0.46;

  const innerDark=mat(0x14181d,.94,.02);
  const shopInterior=mat(0xebd8ae,.52,0,{emissive:0xe6b86a,emissiveIntensity:.55});
  const warmLit=mat(0xf5dc9e,.45,0,{emissive:0xeeb966,emissiveIntensity:.58});
  const arcadeGlow=mat(0xfff1d4,.35,0,{emissive:0xffdfa4,emissiveIntensity:.88});
  const nightWinMat=mat(0x24313a,.42,.08,{emissive:0xffcf7a,emissiveIntensity:0.0});
  const ledStripMat=mat(0x485666,.35,.22,{emissive:0x18a8ff,emissiveIntensity:0.0});
  const ledScreenMat=mat(0x224a78,.32,.06,{emissive:0x2a669c,emissiveIntensity:.42});

  hk.masonry(sidewalkMat,.8,.8,1);
  hk.masonry(frontGrey,2.4,.52,0);
  hk.masonry(sideGrey,3.2,2.86,0);
  hk.masonry(roofDeck,2.2,2.2,1);

  // Calibrated elevation heights (m above Nathan Rd sidewalk = 0)
  // Calibrated to compare-podium2024.jpg & compare-peking2022.jpg (ratio 1.59) & Wikidata Q943856 (55 m):
  //   Podium G/F..2/F: 0..11.10 soffit, 11.65 terrace top
  //   3/F (taller green terrace ribbon): 11.65..14.90 (3.25 m)
  //   4/F..16/F (13 residential storeys x 2.86 m): 14.90..52.08
  //   17/F (top slightly setback enclosed floor): 52.08..54.90 (2.82 m)
  //   Parapets: Block A 55.80, Blocks B-E 55.45; Lift/tank penthouses to 58.65 m
  const Y={
    gfClear:3.70, gfTop:5.68, soffit:11.10, podTop:11.65,
    f3Top:14.90, flH:2.86, nRes:13, f16Top:52.08, f17Top:54.90,
    aParapet:55.80, bRoof:54.40, bParapet:55.45, pentTop:58.65
  };

  // Exact Nathan Rd facade coordinates (zFront = outer Block A / cantilever edge; zPod = recessed podium line)
  const Z_FRONT=48.45, Z_POD=46.20;
  // Bay X layout along 36.85 m Nathan Rd frontage (x = -27.50 North .. +9.35 South):
  const BAYS={
    mainX:-3.40, mainW:6.80,
    ckeX:-9.15, ckeW:4.40,
    heathX:-19.50, heathW:5.00,
    b3X:-14.10, b6X:2.35, b7X:7.00
  };

  // =========================================================================
  // 1. TIGHTLY BOUNDED L-SHAPED GROUND & NATHAN ROAD SIDEWALK SLAB (scenery)
  // =========================================================================
  const lotPoly=[
    [-28.20,-40.60],[33.70,-40.60],[33.70,19.10],[9.85,19.10],
    [9.85,54.80],[-28.20,54.80]
  ];
  slab(ground,sidewalkMat,lotPoly,-0.22,0.22);
  box(ground,alleyMat,-27.85,0.01,4.0,0.72,0.02,88.8);
  box(ground,alleyMat,2.75,0.01,-40.25,61.6,0.02,0.72);
  box(ground,alleyMat,33.35,0.01,-10.7,0.72,0.02,59.8);
  box(ground,curbMat,-9.18,0.04,54.72,38.05,0.08,0.28);
  box(ground,roadMat,-9.18,-0.08,56.35,38.05,0.16,3.05);
  for(let zx=-17.0;zx<=6.5;zx+=1.45){
    box(ground,zebraYellow,zx,0.01,56.35,0.62,0.016,2.50);
  }

  // =========================================================================
  // 2. THREE-STOREY COMMERCIAL PODIUM (OSM way 39315991, y = 0 .. 11.65 m)
  // =========================================================================
  const podRearPoly=[
    [-27.50,-39.90],[33.00,-39.90],[33.00,19.70],[9.35,19.70],
    [9.35,28.20],[-27.50,28.20]
  ];
  slab(body,darkConcrete,podRearPoly,0.0,Y.podTop);
  // Front podium zone (z = +28.20 .. +46.20) carved cleanly around the 3 open portals:
  //   Main Arcade Corridor (x = -6.32..-0.48, y = 0..3.70, z = 28.20..46.20)
  //   CKE Escalator Throat (x = -11.00..-7.30, y = 0..4.30, z = 39.20..46.20)
  //   Heath Basement Throat (x = -21.75..-17.25, y = 0..3.55, z = 42.50..46.20)
  box(body,podiumWall,-9.08,(4.30+Y.soffit)/2,(28.20+Z_POD)/2,36.85,Y.soffit-4.30,Z_POD-28.20);
  box(body,podiumWall,-24.625,2.15,37.20,5.75,4.30,18.00);
  box(body,podiumWall,-19.50,2.15,35.35,4.50,4.30,14.30);
  box(body,podiumWall,-14.125,2.15,37.20,6.25,4.30,18.00);
  box(body,podiumWall,-9.15,2.15,33.70,3.70,4.30,11.00);
  box(body,podiumWall,-6.81,2.15,37.20,0.98,4.30,18.00);
  box(body,podiumWall,4.435,2.15,37.20,9.83,4.30,18.00);
  box(body,podiumWall,-3.40,4.00,37.20,5.84,0.60,18.00);
  box(body,podiumWall,-19.50,3.925,44.35,4.50,0.75,3.70);
  // Seamless weathered concrete outer alley flank skins along front podium zone (removes charcoal/grey vertical split!)
  box(body,darkConcrete,-27.51,Y.soffit/2,(28.20+Z_POD)/2,0.08,Y.soffit,Z_POD-28.20+0.12);
  box(body,darkConcrete,  9.36,Y.soffit/2,(28.20+Z_POD)/2,0.08,Y.soffit,Z_POD-28.20+0.12);

  // Open Ground-Floor Main Arcade Corridor interior shell
  const stepGranite=mat(0x7c7974,.76,.05);
  const arcadeFloorMat=mat(0x9a958c,.74,.05);
  for(let s=0;s<5;s++){
    const sy=(s+1)*0.14;
    box(base,stepGranite,BAYS.mainX,sy/2,45.80-s*0.36,5.82,sy,0.36);
    box(base,darkMullion,BAYS.mainX,sy-0.015,45.98-s*0.36,5.82,0.03,0.03); // anti-slip step nosing
  }
  box(base,arcadeFloorMat,BAYS.mainX,0.35,36.20,5.84,0.70,16.10);
  box(base,soffitWarm,BAYS.mainX,3.68,37.20,5.84,0.08,18.00);
  // Rear Block A elevator lobby wall at z = 28.35 (spatial probe target!)
  box(base,mat(0x3a3d42,.72,.08),BAYS.mainX,2.20,28.35,5.84,3.00,0.30);
  box(base,warmLit,BAYS.mainX,2.50,28.54,2.80,0.65,0.06);

  // Heath Basement Vestibule (recessed stairs descending in Bay 2)
  box(base,mat(0x282625,.80,.06),BAYS.heathX,1.80,42.65,4.48,3.60,0.20);
  box(base,warmLit,BAYS.heathX,2.30,42.80,2.20,0.55,0.06);
  for(let s=0;s<4;s++) box(base,curbMat,BAYS.heathX,0.02-s*0.04,45.6-s*0.65,4.44,0.06,0.62);

  // Deep cantilevered 3/F overhang soffit slab above recessed Nathan Rd podium frontage
  box(body,soffitWarm,-9.08,Y.soffit+0.06,(Z_POD+Z_FRONT)/2,36.95,0.12,Z_FRONT-Z_POD+0.15);
  box(body,frontGrey,-9.08,Y.soffit+0.33,(Z_POD+Z_FRONT)/2,36.95,0.44,Z_FRONT-Z_POD+0.18);
  box(body,paleLedge,-9.08,Y.soffit+0.10,Z_FRONT+0.10,37.05,0.09,0.22);
  box(body,paleLedge,-9.08,Y.podTop-0.02,Z_FRONT+0.12,37.05,0.11,0.26);

  // Podium 3/F terrace roof surface & alley service doors/louvers
  const podTerracePoly=[
    [-27.50,-39.90],[33.00,-39.90],[33.00,19.70],[9.35,19.70],
    [9.35,48.45],[-27.50,48.45]
  ];
  slab(body,roofDeck,podTerracePoly,Y.podTop,0.12);
  // Full-length podium terrace edge trim bands at y = 11.45 m (cleanly above catwalk & AC racks!)
  box(body,bronzeFrame,-27.53,11.45, 4.30,0.10,0.22,88.4);
  box(body,bronzeFrame, 33.03,11.45,-10.10,0.10,0.22,59.6);
  box(body,bronzeFrame,  9.38,11.45, 34.05,0.10,0.22,28.8);
  // Recessed dark metal service doors & louver vents along N/E/S podium alleys (prevents flat alley plinths)
  for(const dz of [36.0,16.0,-6.0,-28.0]) box(body,darkMullion,-27.53,1.50,dz,0.10,2.80,2.20);
  for(const dz of [8.0,-14.0,-32.0]) box(body,darkMullion,33.03,1.50,dz,0.10,2.80,2.20);
  for(const dx of [-16.0,4.0,22.0]) box(body,darkMullion,dx,1.50,-39.93,2.60,2.80,0.10);

  // Giant central 1/F-2/F LED screen housing (x = -21.8 .. +0.1, y = 5.95..10.55, z = 46.30)
  box(base,darkMullion,-10.85,8.25,Z_POD+0.10,22.05,4.65,0.22);
  if(far){
    box(base,ledScreenMat,-10.85,8.28,Z_POD+0.23,21.55,4.15,0.06);
    box(base,darkGranite,BAYS.mainX,Y.gfClear+0.98,Z_POD+0.80,6.84,1.94,1.60);
    box(base,brassGold,BAYS.mainX,Y.gfClear+0.04,Z_POD+0.82,6.94,0.09,1.64);
    box(base,brassGold,BAYS.mainX,Y.gfClear+1.94,Z_POD+0.82,6.94,0.09,1.64);
    box(base,brassGold,BAYS.mainX,Y.gfClear+1.28,Z_POD+1.63,4.80,0.52,0.06);
    box(base,brassGold,BAYS.mainX,Y.gfClear+0.54,Z_POD+1.63,5.40,0.28,0.06);
    for(const s of [-1,1]) box(base,darkGranite,BAYS.mainX+s*3.18,Y.gfClear/2,Z_POD+0.44,0.54,Y.gfClear,0.88);
    box(base,awningTaupe,BAYS.b3X,3.62,Z_POD+0.82,4.50,0.16,1.60);
    box(base,awningYellow,BAYS.b6X,3.62,Z_POD+0.82,4.45,0.16,1.60);
    box(base,awningAmber,BAYS.b7X,3.62,Z_POD+0.82,4.45,0.16,1.60);
    beam(base,steelMat,[BAYS.ckeX,0.2,Z_POD-0.2],[BAYS.ckeX,3.8,Z_POD-5.8],3.2,0.45);
  }
  // Flanking North & South 1/F-2/F shop/restaurant fasciae & glazed windows WITH warm interior backing behind glass!
  // North flank (Bay 1: x = -27.3..-22.2) — 2/F Café de Coral sign, 1/F SaSa magenta lightbox, G/F SEIKO brushed silver fascia
  box(base,mat(0x281e18,.58,.08),-24.75,9.05,Z_POD+0.16,4.85,2.40,0.16);
  box(base,mat(0xc81256,.42,.05,{emissive:0x520822,emissiveIntensity:.22}),-24.75,6.15,Z_POD+0.18,4.85,2.85,0.14);
  box(base,mat(0xd8dade,.54,.10),-24.75,3.85,Z_POD+0.26,5.10,1.25,0.34);
  box(base,shopInterior,-24.75,1.55,Z_POD+0.01,4.45,2.80,0.06);
  box(base,shopGlass,-24.75,1.55,Z_POD+0.11,4.70,3.05,0.08);
  // Bay 3 shop interior behind glass beneath taupe awning + tan upper fascia band between Watsons & CKE
  box(base,mat(0xc4b8a6,.72,.04),BAYS.b3X,5.08,Z_POD+0.22,5.35,0.95,0.28);
  box(base,shopInterior,BAYS.b3X,1.55,Z_POD+0.01,4.50,2.75,0.06);
  box(base,shopGlass,BAYS.b3X,1.55,Z_POD+0.11,4.80,3.00,0.08);
  // South flank (Bays 6 & 7: x = +0.4..+9.1) — 2/F left dining window + right Café de Coral fascia; 1/F SaSa P!NK 3-panel display
  box(base,shopInterior,2.55,9.25,Z_POD+0.02,3.95,2.00,0.06);
  box(base,shopGlass,2.55,9.25,Z_POD+0.12,4.15,2.25,0.08);
  box(base,mat(0x1f242c,.55,.10),6.95,9.25,Z_POD+0.16,4.15,2.25,0.16);
  box(base,mat(0xf2ecef,.52,.04),4.75,6.20,Z_POD+0.16,8.45,3.25,0.14);
  for(const bx of [BAYS.b6X,BAYS.b7X]){
    box(base,shopInterior,bx,1.35,Z_POD+0.01,4.00,2.45,0.06);
    box(base,shopGlass,bx,1.35,Z_POD+0.11,4.25,2.65,0.08);
  }
  // Watsons 1/F teal fascia, Heath light architectural stone fascia, and CKE bronze fascia
  box(base,mat(0x009996,.46,.05,{emissive:0x003c3a,emissiveIntensity:.18}),BAYS.heathX,5.08,Z_POD+0.24,5.15,0.95,0.32);
  box(base,mat(0x9e9a92,.68,.06),BAYS.heathX,3.92,Z_POD+0.16,5.15,1.25,0.22);
  box(base,mat(0x4b3a30,.52,.12),BAYS.ckeX,4.78,Z_POD+0.20,4.45,1.88,0.28);
  // Projecting corner SaSa vertical lightboxes bolted onto the Nathan Road (+Z) face of the N & S steel trusses
  box(base,mat(0xd4145c,.38,.05,{emissive:0x66082c,emissiveIntensity:.32}),-28.28,7.45,Z_FRONT-0.62,1.52,4.85,0.34);
  box(base,mat(0xd4145c,.38,.05,{emissive:0x66082c,emissiveIntensity:.32}), 10.12,7.45,Z_FRONT-0.62,1.52,4.85,0.34);

  // =========================================================================
  // 3. BLOCK A — H-SHAPED 17-STOREY FRONT TOWER (OSM way 223292956)
  // =========================================================================
  const aH=Y.f16Top-Y.podTop;
  box(body,frontGrey,-9.225,Y.podTop+aH/2,41.825,35.95,aH,13.05);
  box(body,sideGrey,-9.05,Y.podTop+aH/2,32.90,15.90,aH,4.80);
  box(body,sideGrey,-9.30,Y.podTop+aH/2,25.20,31.40,aH,10.60);

  // 17/F slightly setback top enclosed floor along Block A
  const f17H=Y.f17Top-Y.f16Top;
  box(body,frontGrey,-9.225,Y.f16Top+f17H/2,41.55,35.65,f17H,12.50);
  box(body,sideGrey,-9.05,Y.f16Top+f17H/2,32.90,15.90,f17H,4.80);
  box(body,sideGrey,-9.30,Y.f16Top+f17H/2,25.20,31.40,f17H,10.60);

  // --- BLOCK A NATHAN ROAD FRONT FACADE (15 horizontal ribbon bands, 3/F..17/F) ---
  const aFrontW=35.50, aFrontX=-9.225;
  // 3/F (Band 0): taller green-tinted commercial ribbon window
  box(body,innerDark,aFrontX,13.20,Z_FRONT-0.02,aFrontW,1.72,0.16);
  box(body,greenGlass,aFrontX,13.20,Z_FRONT+0.06,aFrontW-0.10,1.62,0.05);
  box(body,paleLedge,aFrontX,12.26,Z_FRONT+0.12,36.10,0.12,0.28);
  box(body,paleLedge,aFrontX,14.16,Z_FRONT+0.15,36.15,0.14,0.34);
  if(!far) box(body,ledStripMat,aFrontX,12.24,Z_FRONT+0.27,35.80,0.09,0.06);
  for(let i=0;i<=18;i++){
    const mx=aFrontX-aFrontW/2+aFrontW*i/18;
    box(body,i<11?darkMullion:aluMullion,mx,13.20,Z_FRONT+0.09,0.08,1.70,0.08);
  }

  // Floors 4/F..16/F (Bands 1..13) + 17/F (Band 14)
  const rngA=hk.rng(19611111);
  for(let fl=0;fl<=Y.nRes;fl++){
    const isTop17=(fl===Y.nRes);
    const yBot=isTop17?Y.f16Top:(Y.f3Top+fl*Y.flH);
    const fh=isTop17?f17H:Y.flH;
    const zFace=isTop17?(Z_FRONT-0.30):Z_FRONT;
    const wSpan=isTop17?35.10:aFrontW;

    // Signature thin projecting horizontal concrete drip ledges / ribs on every floor
    box(body,paleLedge,aFrontX,yBot+0.08,zFace+0.10,wSpan+0.55,0.10,0.22);
    box(body,paleLedge,aFrontX,yBot+fh-0.12,zFace+0.09,wSpan+0.52,0.09,0.20);
    if(!far&&(fl%2===0||fl===Y.nRes)){
      box(body,ledStripMat,aFrontX,yBot+0.08,zFace+0.23,wSpan+0.35,0.08,0.05);
    }

    const winY=yBot+fh*0.58;
    const winH=isTop17?1.42:(fl<=1?1.12:1.34);
    const isUniformGreen=(fl===5||fl===6); // Iconic 9/F & 10/F uniform teal-green white-frame bands!
    if(fl<=1){
      const nSlots=13;
      for(let s=0;s<nSlots;s++){
        const sx=aFrontX-wSpan/2+(s+0.5)*(wSpan/nSlots);
        const sw=(s%3===0)?1.25:2.05;
        box(body,innerDark,sx,winY,zFace-0.02,sw,winH,0.14);
        box(body,rngA()<.22?nightWinMat:winGlass,sx,winY,zFace+0.05,sw-0.10,winH-0.10,0.05);
        box(body,aluMullion,sx,winY+winH/2-0.03,zFace+0.08,sw,0.06,0.06);
        box(body,aluMullion,sx,winY-winH/2+0.03,zFace+0.08,sw,0.06,0.06);
        box(body,aluMullion,sx,winY,zFace+0.08,0.06,winH,0.06);
      }
    }else{
      box(body,innerDark,aFrontX,winY,zFace-0.02,wSpan,winH,0.14);
      box(body,isUniformGreen?greenGlass:winGlass,aFrontX,winY,zFace+0.04,wSpan-0.08,winH-0.08,0.04);
      // Crisp bright horizontal aluminum top/bottom/transom window rails (matches 04_dec2022_peking01.jpg!)
      box(body,aluMullion,aFrontX,winY+winH/2-0.03,zFace+0.08,wSpan,0.06,0.06);
      box(body,aluMullion,aFrontX,winY-winH/2+0.03,zFace+0.08,wSpan,0.06,0.06);
      box(body,aluMullion,aFrontX,winY+winH*0.18,zFace+0.08,wSpan,0.05,0.055);
      const nCols=isUniformGreen?17:(far?16:34);
      for(let c=0;c<=nCols;c++){
        const cx=aFrontX-wSpan/2+wSpan*c/nCols;
        box(body,isUniformGreen?aluMullion:(c%2===0?aluMullion:darkMullion),cx,winY,zFace+0.085,isUniformGreen?0.095:0.068,winH,0.07);
        if(!far&&c<nCols){
          const mx=cx+wSpan/(2*nCols);
          const mw=wSpan/nCols-0.09;
          if(isUniformGreen){
            // Crisp white paired casement bars matching 9/F-10/F in 04_dec2022_peking01.jpg
            box(body,aluMullion,mx,winY,zFace+0.085,0.06,winH-0.06,0.055);
          }else{
            const rv=rngA();
            if(rv<0.18){
              box(body,nightWinMat,mx,winY,zFace+0.055,mw,winH-0.12,0.04);
            }else if(rv<0.28){
              box(body,paleLedge,mx,winY,zFace+0.06,mw,winH-0.12,0.04);
            }else if(rv<0.38){
              box(body,aluMullion,mx+mw*0.25,winY,zFace+0.20,0.05,winH-0.16,0.28);
            }
          }
        }
      }
    }
  }

  // Helper: continuous perimeter parapet wall along ANY closed 2D polygon (ZERO fake interior cross-bars!)
  function addPolyParapet(poly,yRoof,yTop){
    const ph=yTop-yRoof, yc=yRoof+ph/2, t=0.44;
    for(let i=0;i<poly.length;i++){
      const [x0,z0]=poly[i], [x1,z1]=poly[(i+1)%poly.length];
      const dx=x1-x0, dz=z1-z0;
      if(Math.abs(dx)>=Math.abs(dz)){
        box(roof,parapetCol,(x0+x1)/2,yc,z0,Math.abs(dx)+t,ph,t);
      }else{
        box(roof,parapetCol,x0,yc,(z0+z1)/2,t,ph,Math.abs(dz)+t);
      }
    }
  }

  // Block A continuous H-shaped roof deck & crisp outer perimeter parapet (matches ortho_z20_full.png!)
  const aRoofPoly=[
    [-27.05,47.80],[8.60,47.80],[8.60,35.30],[-1.10,35.30],[-1.10,30.50],[6.40,30.50],
    [6.40,19.90],[-25.00,19.90],[-25.00,30.50],[-17.00,30.50],[-17.00,35.30],[-27.05,35.30]
  ];
  slab(roof,roofDeck,aRoofPoly,Y.f17Top,0.12);
  box(roof,roofWeath,-9.30,Y.f17Top+0.13,25.20,30.2,0.04,9.4); // subtle weathered patch on East roof wing
  addPolyParapet(aRoofPoly,Y.f17Top,Y.aParapet);

  // Block A West slab 4 recessed rectangular lightwell/vent pits
  for(const [lx,lz,lw,ld] of [[-19.5,43.8,3.6,2.2],[-12.5,41.8,1.8,4.6],[-3.5,40.8,2.2,3.4],[3.6,43.2,3.2,2.0]]){
    box(roof,innerDark,lx,Y.f17Top+0.14,lz,lw,0.20,ld);
    box(roof,parapetCol,lx,Y.f17Top+0.48,lz+ld/2,lw+0.4,0.72,0.22);
    box(roof,parapetCol,lx,Y.f17Top+0.48,lz-ld/2,lw+0.4,0.72,0.22);
    box(roof,parapetCol,lx+lw/2,Y.f17Top+0.48,lz,0.22,0.72,ld);
    box(roof,parapetCol,lx-lw/2,Y.f17Top+0.48,lz,0.22,0.72,ld);
  }
  box(roof,sideGrey,-9.0,Y.f17Top+1.70,32.6,6.8,3.40,4.6);
  box(roof,parapetCol,-9.0,Y.f17Top+3.46,32.6,7.0,0.16,4.8);
  box(roof,parapetCol,-14.8,Y.f17Top+1.25,25.5,4.2,2.50,3.2);
  box(roof,parapetCol,-2.2,Y.f17Top+1.25,25.5,4.2,2.50,3.2);

  // =========================================================================
  // 4. BLOCKS B, C, D, E — TWIN CRUCIFORM 17-STOREY REAR TOWERS (OSM ways 223292961–223292970)
  // =========================================================================
  const bH=Y.bRoof-Y.podTop;
  const bYc=Y.podTop+bH/2;

  function buildCruciformPair(xShift,zShift){
    const parts=[
      [-11.90, 10.15, 21.25,  9.95, roofWeath],
      [-12.40, -0.20, 27.55, 11.00, roofDeck],
      [-11.75, -7.75, 17.15,  4.20, roofDeck],
      [-11.80,-14.80, 20.65, 10.30, roofWeath],
      [-11.70,-22.00, 17.15,  4.10, roofDeck],
      [-12.20,-29.55, 27.55, 11.15, roofWeath],
      [-11.60,-36.65, 17.15,  3.85, roofDeck],
    ];
    for(const [rx,rz,rw,rd,rMat] of parts){
      const px=rx+xShift, pz=rz+zShift;
      box(body,sideGrey,px,bYc,pz,rw,bH,rd);
      box(body,parapetCol,px,Y.bRoof-0.18,pz,rw+0.34,0.22,rd+0.34);
      box(roof,rMat,px,Y.bRoof+0.06,pz,rw-0.25,0.12,rd-0.25);
    }
    // Exact continuous OUTER stepped-cross perimeter parapet around joined B+C (or D+E) — ZERO fake cross-bars!
    const outerPoly=[
      [-22.52, 15.12], [-1.28, 15.12], [-1.28,  5.30], [ 1.38,  5.30], [ 1.38, -5.70],
      [ -3.18, -5.70], [-3.18, -9.65], [-1.48, -9.65], [-1.48,-19.95], [-3.12,-19.95],
      [ -3.12,-23.98], [ 1.57,-23.98], [ 1.57,-35.12], [-3.02,-35.12], [-3.02,-38.58],
      [-20.18,-38.58], [-20.18,-35.12],[-25.98,-35.12],[-25.98,-23.98],[-20.28,-23.98],
      [-20.28,-19.95], [-22.12,-19.95],[-22.12, -9.65],[-20.32, -9.65],[-20.32, -5.70],
      [-26.18, -5.70], [-26.18,  5.30],[-22.52,  5.30]
    ].map(([x,z])=>[x+xShift,z+zShift]);
    addPolyParapet(outerPoly,Y.bRoof,Y.bParapet);

    // Central rooftop lift machine rooms & recessed lightwell pits
    for(const rzPent of [1.2, -29.2]){
      const px=-12.2+xShift, pz=rzPent+zShift;
      box(roof,sideGrey,px,Y.bRoof+1.95,pz,7.2,3.90,5.2);
      box(roof,parapetCol,px,Y.bRoof+3.98,pz,7.4,0.18,5.4);
      box(roof,innerDark,px+6.2,Y.bRoof+0.14,pz-0.4,2.4,0.20,3.2);
      box(roof,parapetCol,px+6.2,Y.bRoof+0.55,pz-0.4,2.6,0.90,0.22);
    }
    // Twin bright pale-grey rooftop water tank housings at the B-C / D-E waist
    for(const tx of [-17.2,-12.5]){
      box(roof,parapetCol,tx+xShift,Y.bRoof+1.45,-14.8+zShift,3.4,2.90,4.6);
    }
  }

  buildCruciformPair(0.0, 0.0);    // Blocks B & C (North pair)
  buildCruciformPair(31.32, 0.44); // Blocks D & E (South pair)

  // Verified narrow high-level utility bridges seen in ortho_z20_full.png
  box(roof,parapetCol,-1.6,Y.bRoof-0.6,17.50,0.85,1.25,4.90);
  box(roof,parapetCol,3.30,Y.bRoof-0.6,-1.20,3.90,1.25,0.85);

  // =========================================================================
  // 5. SIDE, REAR & COURTYARD WINDOWS ON ALL 5 TOWERS (zero blank walls!)
  // =========================================================================
  const rngS=hk.rng(19610530);
  function addSideWindowsX(xFace,dir,z0,z1,nCols,yStart=Y.f3Top,nFloors=13){
    const span=z1-z0;
    for(let fl=0;fl<nFloors;fl++){
      const y=yStart+fl*Y.flH+1.52;
      if(!far&&fl%3===0) box(body,paleLedge,xFace+dir*0.04,y-1.12,(z0+z1)/2,0.10,0.12,span+0.1);
      for(let c=0;c<nCols;c++){
        const z=z0+(c+0.5)*(span/nCols);
        const ww=Math.min(1.85,span/nCols*0.62);
        const wh=1.30;
        const lit=!far&&rngS()<0.14;
        box(body,lit?nightWinMat:winGlass,xFace+dir*0.04,y,z,0.08,wh,ww);
        box(body,darkMullion,xFace+dir*0.075,y+wh/2+0.04,z,0.12,0.08,ww+0.14);
        box(body,paleLedge,xFace+dir*0.09,y-wh/2-0.05,z,0.16,0.09,ww+0.18);
        if(!far){
          box(body,aluMullion,xFace+dir*0.075,y,z,0.08,wh,0.055);
          if(rngS()<0.44){
            box(body,acWhite,xFace+dir*0.26,y-wh*0.24,z+(rngS()-.5)*ww*0.35,0.44,0.36,0.52);
          }
        }
      }
    }
  }
  function addSideWindowsZ(zFace,dir,x0,x1,nCols,yStart=Y.f3Top,nFloors=13){
    const span=x1-x0;
    for(let fl=0;fl<nFloors;fl++){
      const y=yStart+fl*Y.flH+1.52;
      if(!far&&fl%3===0) box(body,paleLedge,(x0+x1)/2,y-1.12,zFace+dir*0.04,span+0.1,0.12,0.10);
      for(let c=0;c<nCols;c++){
        const x=x0+(c+0.5)*(span/nCols);
        const ww=Math.min(1.85,span/nCols*0.62);
        const wh=1.30;
        const lit=!far&&rngS()<0.14;
        box(body,lit?nightWinMat:winGlass,x,y,zFace+dir*0.04,ww,wh,0.08);
        box(body,darkMullion,x,y+wh/2+0.04,zFace+dir*0.075,ww+0.14,0.08,0.12);
        box(body,paleLedge,x,y-wh/2-0.05,zFace+dir*0.09,ww+0.18,0.09,0.16);
        if(!far){
          box(body,aluMullion,x,y,zFace+dir*0.075,0.055,wh,0.08);
          if(rngS()<0.44){
            box(body,acWhite,x+(rngS()-.5)*ww*0.35,y-wh*0.24,zFace+dir*0.26,0.52,0.36,0.44);
          }
        }
      }
    }
  }

  addSideWindowsX(-27.20,-1,36.2,47.4,3,Y.f3Top,14);
  addSideWindowsX(-25.00,-1,20.8,29.6,2,Y.f3Top,14);
  addSideWindowsX(  8.75,+1,36.2,47.4,3,Y.f3Top,14);
  addSideWindowsX(  6.40,+1,20.8,29.6,2,Y.f3Top,14);
  addSideWindowsZ( 19.90,-1,-24.2,5.6,7,Y.f3Top,14);

  addSideWindowsX(-26.18,-1, -5.2,  4.8, 3);
  addSideWindowsX(-22.52,-1,  5.8, 14.5, 2);
  addSideWindowsX(-25.98,-1,-34.6,-24.5, 3);
  addSideWindowsX(-22.10,-1,-19.5,-10.3, 2);
  addSideWindowsZ( 15.13,+1,-21.8, -2.0, 5);
  addSideWindowsZ(-38.58,-1,-19.6, -3.5, 4);
  addSideWindowsZ(-35.12,-1,-25.4,-20.4, 1);
  addSideWindowsZ(-34.68,-1, -2.6,  1.2, 1);
  addSideWindowsX(  1.38,+1, -5.2,  4.8, 3);
  addSideWindowsX(  1.57,+1,-34.6,-24.5, 3);

  addSideWindowsX( 32.70,+1, -4.8,  5.2, 3);
  addSideWindowsX( 30.02,+1,  6.2, 14.9, 2);
  addSideWindowsX( 32.88,+1,-34.2,-24.0, 3);
  addSideWindowsX( 29.94,+1,-19.0, -9.8, 2);
  addSideWindowsZ( 15.55,+1,  9.4, 29.2, 5);
  addSideWindowsZ(-38.13,-1, 11.7, 27.8, 4);
  addSideWindowsZ(-34.70,-1,  5.8, 10.8, 1);
  addSideWindowsZ(-34.24,-1, 28.6, 32.4, 1);
  addSideWindowsX(  5.16,-1, -4.8,  5.2, 3);
  addSideWindowsX(  5.35,-1,-34.2,-24.0, 3);

  // =========================================================================
  // 6. CLOSE-UP DETAILS & BLENDER SCULPTED ASSETS (mapExterior & viewer ONLY!)
  // =========================================================================
  let nightRefs=null;
  if(!far&&window.chungkingDetails){
    nightRefs=window.chungkingDetails(kit,{
      Y,Z_FRONT,Z_POD,BAYS,
      frontGrey,sideGrey,paleLedge,parapetCol,darkConcrete,soffitWarm,
      darkGranite,brassGold,bronzeFrame,steelMat,aluMullion,darkMullion,
      podiumWall,sidewalkMat,curbMat,awningTaupe,awningYellow,awningAmber,
      acWhite,ductMetal,shopGlass,innerDark,shopInterior,warmLit,arcadeGlow,
      nightWinMat,ledStripMat,ledScreenMat
    });
  }

  // Dynamic view hook: lowers hk.strength.value at night so daytime sky reflection does not glow!
  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.14:1.0;
    nightWinMat.emissiveIntensity=isNight?1.25:0.0;
    ledStripMat.emissiveIntensity=isNight?2.85:0.0;
    ledScreenMat.emissiveIntensity=isNight?1.10:0.42;
    shopInterior.emissiveIntensity=isNight?1.35:0.55;
    warmLit.emissiveIntensity=isNight?1.40:0.58;
    arcadeGlow.emissiveIntensity=isNight?1.50:0.88;
    if(nightRefs&&nightRefs.setNight) nightRefs.setNight(isNight);
  };

  // =========================================================================
  // 7. CAMERA VIEWS (matching landmark.json views list)
  // =========================================================================
  return done({
    orbit:    {target:[-1,27,4],     theta:0.54,  phi:1.12, span:98,  frameWidth:116},
    nathan:   {target:[-9.1,26,46],  theta:0.02,  phi:1.45, distance:76, fieldOfView:48},
    entrance: {target:[-3.4,3.4,45.5],theta:-0.08,phi:1.50, distance:13.8, fieldOfView:44},
    cke:      {target:[-11.2,4.5,46.0],theta:0.24,phi:1.48, distance:18.2, fieldOfView:46},
    alley:    {target:[-27.6,7.6,29.0],theta:-0.58,phi:1.46,distance:20.5, fieldOfView:48},
    blocks:   {target:[1.0,28,-8],   theta:2.42,  phi:1.06, span:102, frameWidth:120},
    roofs:    {target:[1.0,52,2],    theta:-0.55, phi:0.50, span:106, frameWidth:122},
    night:    {target:[-8.5,27.5,46],theta:0.18,  phi:1.44, distance:74, fieldOfView:50,
               lightScale:[0.24,0.32,0.20], exposure:1.22,
               note:"重慶大廈彌敦道夜景 · 2011 年外牆燈帶與正門商場燈光示意"}
  });
};
