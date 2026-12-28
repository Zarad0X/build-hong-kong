// 銅鑼灣崇光百貨 · 東角中心 · SOGO Causeway Bay / East Point Centre (555 Hennessy Road, 1985 / 1993; 2017+ facade)
// Local metres, heading=-2.57 deg (OSM way 294141091, LandsD Z19 orthophoto, 2014-2026 Wikimedia Commons photography):
//   +Z faces 177 deg S onto Hennessy Road (kerb z ≈ +22.0 m, Hong Kong Tramways dual rails at z ≈ +30.0..+34.4 m)
//   +X faces  87 deg E onto East Point Road & Great George St / Yee Wo St yellow-striped scramble crossing
//   -Z faces 357 deg N onto Lockhart Road (enclosed west-facing MTR Causeway Bay Exit D1 glass lift pavilion)
//   -X faces 267 deg W toward Cannon Street / neighboring 525 Hennessy Road (narrow 1-bay West MEP annex + ribbon facade)
// Distant "map" model stays light (<10k tris, <35 draws, <18 KB) with flush twin-tower skyline & smooth dark base.
// Close detail ("mapExterior" & "viewer") loads close/{materials,architecture,storefronts,street}.js + 7 Blender assets.
window.buildCwbSogo=detail=>{
  const kit=window.makeLandmarkParts("cwb-sogo",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box:rawBox,tube,slab,edge,body,base,roof,ground,done}=kit;
  const box=(g,m,w,h,d,x,y,z,r=0)=>rawBox(g,m,x,y,z,w,h,d,r);

  // =========================================================================
  // 1. VERIFIED ELEVATIONS & FOOTPRINTS (OSM way 294141091 + 2019-2026 photos)
  //    Round 2 calibration: flush twin-tower south facade & level 87.5 m skyline (17.jpg),
  //    double-height SE corner glazed atrium (canopyBot=6.30 m, 07.jpg & 16.jpg),
  //    tall 3.5-storey buff-grey micro-mosaic NE podium (15.20 m, 12.jpg),
  //    lowered LED bottom (10.60 m) & 45-deg harlequin checkerboard aligned to LED top (04.jpg, 09.jpg),
  //    narrow 1-bay West MEP annex (x=-41.8..-36.5, 15.jpg) & shallow New Wing north setback (19.jpg).
  // =========================================================================
  const Y={
    gFloor:0.0,
    canopyBot:6.20,    // Double-height SE corner glazed atrium clear height under sloped canopy (07.jpg, 16.jpg)
    canopyTop:8.28,    // Thick steeply sloped SE metal canopy ridge
    podSouth:10.60,    // Hennessy Rd pure-white vertical aluminum fascia top / CVISION LED bottom (03.jpg, 07.jpg)
    podNorth:10.80,    // Lockhart Rd main 2/F terrace roof (west/center)
    seCornerTop:13.40, // SE corner warm buff-grey micro-mosaic drum top (01.jpg, 04.jpg, 07.jpg)
    nePodiumTop:15.20, // Tall 3.5-storey NE corner (East Point x Lockhart) buff-grey micro-mosaic podium (12.jpg!)
    ledBot:10.60,      // Official CVISION LED billboard bottom (height = 19.20 m -> lowered closer to MITSUBISHI!)
    ledTop:29.80,      // Official CVISION LED billboard top (10.60 + 19.20 = 29.80 m)
    diaTop:41.00,      // Top of shallow warm-white 3D folded origami diamond band
    nwStepTop:39.50,   // West Wing (New Wing) 9-storey shallow north setback roof (19.jpg)
    ewAnnexTop:49.00,  // East Wing (Old Wing) 12-storey chamfered north annex roof (13.jpg, 19.jpg)
    ewWinTop:83.84,    // Top of 14 upper office floors on East Wing (41.0 + 14 x 3.06 m, 04.jpg!)
    ewParapet:87.50,   // East Wing white aluminum crown parapet
    ewDeck:84.50,      // East Wing recessed roof deck
    wwWinTop:83.84,    // Level with East Wing (17.jpg, 19.jpg continuous unified skyline!)
    wwParapet:87.50,   // Unified continuous horizontal parapet level across BOTH wings (17.jpg!)
    wwDeck:84.50,      // West Wing recessed roof deck
  };

  // Commercial podium polygon (tightened West low MEP annex to ~5.3 m = 1 bay wide per 15.jpg!)
  const LOT_POLY=[
    [-41.80,17.58],[-1.73,17.76],[39.69,17.92],[45.40,17.94],[49.57,17.97],
    [51.38,15.51],[50.37,12.08],[41.50,-17.97],[30.48,-18.04],[-1.61,-18.24],
    [-42.10,-18.24],[-42.10,-2.28],[-41.80,-2.34]
  ];
  // East Wing (Old Wing, 1985) — FLUSH along south Hennessy Rd to x=+1.2, chamfered east & north corners (17.jpg!)
  const EW_POLY=[
    [1.2,17.64],[39.8,17.65],[44.5,12.95],[44.5,0.0],
    [40.0,-4.5],[1.2,-4.5]
  ];
  // East Wing projecting chamfered 12-storey North Annex (13.jpg, 19.jpg)
  const EW_ANNEX_POLY=[
    [16.5,-4.4],[42.4,-4.4],[41.5,-13.0],[38.2,-15.8],[19.5,-15.8],[16.5,-12.8]
  ];
  // West Wing (New Wing, 1993) — FLUSH along south Hennessy Rd to x=-2.8 (leaves crisp 4.0 m flush glazed strip!)
  const WW_POLY=[
    [-36.5,17.55],[-2.8,17.62],[-2.8,-8.5],[-36.5,-8.5]
  ];
  // West Wing shallow 9-storey north setback (~3.2 m shallow step spanning FULL New Wing width, 19.jpg!)
  const WW_NORTH_POLY=[
    [-36.5,-8.4],[-2.8,-8.4],[-2.8,-11.8],[-36.5,-11.8]
  ];
  // SE corner projecting warm buff-grey micro-mosaic drum (y = 6.20..13.40 m, 01.jpg, 07.jpg, 16.jpg)
  const SE_CORNER_POLY=[
    [39.5,17.92],[49.57,17.97],[51.38,15.51],[46.65,-0.50],[41.2,-0.50],[39.5,12.5]
  ];
  // NE corner tall 3.5-storey warm buff-grey micro-mosaic podium block (y = 0..15.20 m, 12.jpg & 09.jpg!)
  const NE_CORNER_POLY=[
    [30.5,-18.04],[41.50,-17.97],[46.65,-0.50],[41.2,-0.50],[30.5,-11.0]
  ];
  // Rooftop cooling tower positions (4 West Wing + 2 East Wing, verified from orthophoto & 19.jpg)
  const COOLING_POS=[
    [-27.2,Y.wwDeck+0.2,-3.8],[-27.2,Y.wwDeck+0.2,1.2],[-27.2,Y.wwDeck+0.2,6.2],[-27.2,Y.wwDeck+0.2,11.2],
    [32.5,Y.ewDeck+0.2,2.5],[32.5,Y.ewDeck+0.2,9.5]
  ];
  const LED_W=72.40, LED_H=19.20, LED_X=1.80, LED_Y=Y.ledBot+LED_H*0.5, LED_Z=18.22;

  let setNight=null;

  if(far){
    // =========================================================================
    // 2. DISTANT MAP TIER ("map") — LIGHTWEIGHT, FLUSH SKYLINE, SMOOTH DARK BASE
    // =========================================================================
    const alumWhite=mat(0xe8eaee,.50,.12);
    const mosaicBuff=mat(0xc9c3b8,.68,.04);
    const diaDark=mat(0x52565e,.58,.12);
    const canopyMetal=metal(0xcdd2d8,.34);
    const bronzeDark=mat(0x22252b,.45,.25);
    const roofDeck=mat(0x6b7076,.90,.02);
    const roofLight=mat(0xc2c6cc,.76,.05);
    const frpGrey=mat(0xbcc2c8,.64,.06);
    const chillerGreen=mat(0x2d8a62,.50,.10);
    const mtrRed=mat(0x9b1b32,.46,.08);
    const sogoBlue=mat(0x2472bc,.36,.06,{emissive:0x2a7cc8,emissiveIntensity:0.06});
    const ledFarMat=mat(0x183c78,.32,.05,{emissive:0x2466c4,emissiveIntensity:0.52});
    const cladFar=window.HK_PROPS.cladding({hk,across:26,roofs:52,seed:"cwb-sogo"});
    const towerGlass=cladFar.glass(mat(0x0f1318,.08,.18),{sky:"#b2bec8",town:"#32363b",up:"#64727e",mirror:.80,pane:[1.45,3.06],at:[0,41.0],joint:24,line:"#0c1015",tilt:.42,bow:.60});
    const seamGlass=cladFar.glass(mat(0x0c1015,.08,.18),{sky:"#a2b0bc",town:"#282d33",up:"#586672",mirror:.78,pane:[1.35,3.06],at:[0,41.0],joint:28,line:"#0a0d11",tilt:.32,bow:.45});
    const walkFar=mat(0x7c6258,.92,.02);
    const roadFar=mat(0x16222a,.95,.01);
    const yellowStripe=mat(0xd4a424,.85,.02);
    const leafFar=mat(0x477438,.92,.01);

    // Podium, SE micro-mosaic drum & tall 3.5-storey NE micro-mosaic podium
    slab(body,mosaicBuff,LOT_POLY,0.0,10.8);
    box(body,alumWhite,76.5,6.0,1.1,1.6,7.6,17.35);
    box(body,alumWhite,5.3,10.6,19.9,-39.15,5.3,7.6);
    slab(body,mosaicBuff,SE_CORNER_POLY,6.2,Y.seCornerTop-6.2);
    slab(body,mosaicBuff,NE_CORNER_POLY,0.0,Y.nePodiumTop);
    box(base,bronzeDark,82.0,4.5,1.2,2.0,2.25,17.4);

    // Giant LED chassis + far luminous screen
    box(body,bronzeDark,LED_W+0.9,LED_H+0.9,0.95,LED_X,LED_Y,LED_Z-0.25);
    box(body,ledFarMat,LED_W,LED_H,0.12,LED_X,LED_Y,LED_Z+0.28);

    // Lower-mid diamond band backing + lower checkerboard belt cue (y = 28.6..33.9 m)
    slab(body,alumWhite,EW_POLY,10.6,30.4);
    slab(body,alumWhite,WW_POLY,10.6,30.4);
    box(body,alumWhite,4.4,30.4,2.4,-0.8,25.8,16.45);
    box(body,diaDark,76.8,4.2,0.16,1.6,31.6,17.70);
    box(body,diaDark,0.16,5.0,26.2,-36.58,31.2,4.5);
    const eSEc=edge([39.8,17.65],[44.5,12.95]), eE1=edge([44.5,12.95],[44.5,0.0]);
    eSEc.panel(body,diaDark,0,31.2,0.14,eSEc.w,5.0,0.16);
    eE1.panel(body,diaDark,0,31.2,0.14,eE1.w,5.0,0.16);

    // Flush central glass strip connecting East & West wings cleanly (ZERO canyon!)
    box(body,seamGlass,4.2,76.7,21.6,-0.8,49.15,6.78);

    // North Annex & shallow New Wing setback
    slab(body,alumWhite,EW_ANNEX_POLY,10.8,10.2);
    slab(body,towerGlass,EW_ANNEX_POLY,21.0,26.0);
    slab(body,alumWhite,EW_ANNEX_POLY,47.0,2.0);
    slab(body,alumWhite,WW_NORTH_POLY,10.8,3.2);
    slab(body,towerGlass,WW_NORTH_POLY,14.0,24.0);
    slab(body,alumWhite,WW_NORTH_POLY,38.0,1.5);

    // Upper tower cores + unified level hollow crown parapets (87.5 m across BOTH wings!)
    slab(body,towerGlass,EW_POLY,41.0,Y.ewWinTop-41.0);
    slab(body,towerGlass,WW_POLY,41.0,Y.wwWinTop-41.0);
    for(const poly of [EW_POLY,WW_POLY]){
      for(let i=0;i<poly.length;i++){
        const e=edge(poly[i],poly[(i+1)%poly.length]);
        e.panel(body,alumWhite,0,85.67,-0.36,e.w+0.44,3.66,0.88);
      }
    }
    box(body,alumWhite,4.4,3.66,0.88,-0.8,85.67,17.28);

    // Crisp continuous horizontal ribbon spandrels wrapping unbroken around corners (NO pale vertical grid!)
    const farClad=(p0,p1,y0,nF,fH,sH)=>{
      const e=edge(p0,p1);
      for(let f=0;f<=nF;f++) e.panel(body,alumWhite,0,y0+f*fH,0.08,e.w+0.20,sH,0.16);
    };
    for(let i=0;i<EW_POLY.length;i++) farClad(EW_POLY[i],EW_POLY[(i+1)%EW_POLY.length],41.0,14,3.06,1.22);
    for(let i=1;i<EW_ANNEX_POLY.length;i++) farClad(EW_ANNEX_POLY[i],EW_ANNEX_POLY[(i+1)%EW_ANNEX_POLY.length],21.0,8,3.25,1.22);
    for(let i=0;i<WW_POLY.length;i++) farClad(WW_POLY[i],WW_POLY[(i+1)%WW_POLY.length],41.0,14,3.06,1.24);
    for(let i=1;i<WW_NORTH_POLY.length;i++) farClad(WW_NORTH_POLY[i],WW_NORTH_POLY[(i+1)%WW_NORTH_POLY.length],14.0,8,3.0,1.22);

    // SE double-height canopy & SOGO blue signs
    const eH_SE=edge([39.69,17.92],[49.57,17.97]);
    const eSE=edge([49.57,17.97],[51.38,15.51]);
    const eEP1=edge([51.38,15.51],[46.65,-0.50]);
    eH_SE.panel(base,canopyMetal,0,7.10,1.30,10.2,1.80,2.70);
    eH_SE.panel(base,sogoBlue,0,10.75,0.22,7.2,1.85,0.25);
    eSE.panel(base,canopyMetal,0,7.10,1.30,eSE.w+0.9,1.80,2.70);
    eSE.panel(base,sogoBlue,0,10.75,0.22,2.1,2.1,0.25);
    eEP1.panel(base,canopyMetal,-0.5,7.10,1.30,15.5,1.80,2.70);
    eEP1.panel(base,sogoBlue,-3.0,10.75,0.22,7.2,1.85,0.25);
    box(base,sogoBlue,8.4,1.75,0.25,1.2,7.8,18.02);

    // Rooftop decks, penthouses & cooling towers
    slab(roof,roofDeck,EW_POLY.map(([x,z])=>[x*0.96+0.9,z*0.92+0.5]),Y.ewDeck,0.25);
    box(roof,roofLight,11.5,4.4,12.5,8.8,Y.ewDeck+2.2,8.2);
    box(roof,roofLight,6.2,3.4,12.8,37.5,Y.ewDeck+1.7,6.2);
    box(roof,roofDeck,31.2,0.25,24.2,-19.8,Y.wwDeck,4.5);
    box(roof,roofLight,8.6,3.8,14.5,-11.2,Y.wwDeck+1.9,3.5);
    box(roof,chillerGreen,2.8,0.40,17.0,-20.6,Y.wwDeck+1.6,3.2);
    for(const [cx,cy,cz] of COOLING_POS) tube(roof,frpGrey,cx,cy+1.7,cz,2.05,3.4,1.55,12);
    // MTR Exit D1 Lift Pavilion (facing west along Lockhart Rd sidewalk)
    box(base,roofLight,3.2,5.3,2.5,23.6,2.65,-19.65);
    box(base,mtrRed,0.14,0.85,0.85,21.95,4.9,-20.2);

    // Minimal dark-blended sidewalk & crosswalk footprint for distant map
    const WALK_FAR=[[-43.2,21.8],[53.0,22.0],[55.2,17.2],[45.6,-21.8],[-43.2,-21.9]];
    slab(ground,walkFar,WALK_FAR,-0.04,0.16);
    box(ground,roadFar,22.0,0.08,14.5,48.0,-0.06,29.5);
    for(let i=0;i<10;i++) box(ground,yellowStripe,18.5,0.03,0.48,48.0,-0.01,23.2+i*1.32);
    for(const [tx,tz,th] of [[1.6,20.9,8.8],[6.5,20.9,8.5],[-19.5,-20.8,6.4],[8.5,-20.8,6.2]]){
      tube(ground,bronzeDark,tx,th*0.28,tz,0.14,th*0.56,0.10,6);
      kit.oval(ground,leafFar,tx,th*0.72,tz,th*0.26,th*0.22,th*0.26);
    }
  }else{
    // =========================================================================
    // 3. CLOSE TIER ("mapExterior" & "viewer") — MODULAR HIGH-FIDELITY REBUILD
    // =========================================================================
    const S={
      kit,detail,atlas:detail==="mapExterior",
      Y,LOT_POLY,EW_POLY,EW_ANNEX_POLY,WW_POLY,WW_NORTH_POLY,SE_CORNER_POLY,NE_CORNER_POLY,COOLING_POS,
      LED_W,LED_H,LED_X,LED_Y,LED_Z,
      box
    };
    window.cwbSogoMaterials(S);
    window.cwbSogoArchitecture(S);
    window.cwbSogoStorefronts(S);
    window.cwbSogoStreet(S);
    setNight=S.setNight;
    // Run shared HK_PROPS.rooms & HK_PROPS.weather finish passes right after done(views) builds instanced/sheet meshes!
    const origFinish=hk.finish;
    hk.finish=()=>{
      S.finishPost?.(root);
      origFinish();
    };
  }

  // =========================================================================
  // 4. CURATED DETAIL VIEWS & DAY/NIGHT SWITCHER
  // =========================================================================
  const views={
    orbit:{
      theta:0.56, phi:1.10, span:118, frameWidth:140, target:[4,41,2],
      mobile:{theta:0.56, phi:1.12, span:126, frameWidth:132, target:[4,41,2]}
    },
    corner:{
      theta:0.78, phi:1.36, distance:54, fieldOfView:48, target:[45,11,18],
      note:"軒尼詩道 × 東角道雙層挑高玻璃大堂、厚斜坡金屬雨棚、微馬賽克冠牆、藍白 SOGO 標誌與黃線過路處"
    },
    billboard:{
      theta:0.18, phi:1.36, distance:106, fieldOfView:48, target:[4,29,18],
      note:"72.4 × 19.2 米戶外 LED 幕牆（純抽象光影、零臆造字）、齊平雙翼銀藍鏡面幕牆與淺摺面棋盤菱格帶"
    },
    entrance:{
      theta:-0.08, phi:1.45, distance:42, fieldOfView:48, target:[-8,7,18],
      note:"軒尼詩道 555 號崇光玻璃正門、港鐵 D2 出口、新翼斜雨棚寫字樓大堂、新巴 8P 與電車軌"
    },
    eastpoint:{
      theta:2.18, phi:1.18, distance:144, fieldOfView:46, target:[10,41,-6],
      note:"東角道三層半米灰馬賽克東北角裙樓配直向 LED 屏、舊翼花崗岩開放入口與駱克道青綠磨砂玻璃 D1 升降機亭"
    },
    west:{
      theta:-0.98, phi:1.12, distance:118, fieldOfView:48, target:[-20,38,4],
      note:"希慎廣場方向望新翼西立面：連續銀藍鏡面橫帶窗、淺摺面棋盤菱格帶與緊湊西側淺藍機電露台"
    },
    roof:{
      theta:-0.48, phi:0.52, distance:124, fieldOfView:44, target:[2,76,2],
      note:"東角中心統一水平雙翼天台機電井、方型冷卻塔陣列與密集翠綠冰水管、舊翼升降機房與天窗"
    },
    night:{
      theta:0.50, phi:1.22, distance:144, fieldOfView:48, target:[6,36,12],
      exposure:1.18,
      lightScale:[0.18,0.22,0.34],
      note:"銅鑼灣夜景：巨型 LED 光幕、發亮天藍背光 SOGO 標誌、雙層玻璃大堂燈火、路燈與寫字樓夜窗"
    }
  };

  root.userData.setPreviewView=viewId=>{
    const on=viewId==="night";
    if(hk.strength) hk.strength.value=on?0.14:1.0;
    setNight?.(on);
  };

  return done(views);
};
