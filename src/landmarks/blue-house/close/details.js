// Close exterior ("mapExterior") and single-model viewer share identical Blender sculpted
// heritage meshes, GLSL Cantonese plaster/brick/tile finishes, authentic permanent signage,
// historic T-shaped street signs, Orange House Ghost Wall & rear courtyard fixtures.
window.blueHouseDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,face,edge,body,base,roof,ground}=kit;
  const {
    blueWall,blueDeep,blueShutter,whiteWall,whiteTrim,heritageGreen,darkWood,warmWood,
    ironBlue,ironDark,steelBridge,rawConcrete,stoneGranite,clayTile,clayRidge,greenGlaze,
    ceramicGlaze,yellowWall,yellowTrim,redBrick,orangeWall,ghostWall,orangeWhite,
    tarmac,footpath,courtPaver,yellowLine,redPaint,winGlass,shopGlass,innerDark,
    warmGlow,softLamp,nightWin,gY,uFromX,BH_LO,BH_HI,YH_LO,YH_HI,OH,
    bhFront,bhKingSing,bhHingWan,yhFront,yhEast,ohCourt,ohKingSing,
    corbelSpecs,balustradeSpecs,yellowPedimentSpecs,yellowSpandrelSpecs
  }=ctx;

  // ============================================================================
  // 1. INSTANTIATE ALL 7 REPRODUCIBLE BLENDER 5.2.6 HERITAGE MESH FACTORIES
  //    Mounted identically in BOTH mapExterior and viewer!
  // ============================================================================
  const huatuoCanopyGeo=window.blueHouseHuatuoCanopy(T);
  const ridgeOrnGeo=window.blueHouseRidgeOrnaments(T);
  const corbelGeo=window.blueHouseCorbelBracket(T);
  const balustradeGeo=window.blueHouseBalustrade(T);
  const transomUrnGeo=window.blueHouseTransomUrn(T);
  const yellowPedGeo=window.blueHouseYellowPediment(T);
  const yellowSpanGeo=window.blueHouseYellowSpandrel(T);

  // 1A. Wah To Hospital emerald-green glazed barrel-tile canopy + Shiwan ceramic ridge ornaments + twin transom urns
  const uHT=3.45;
  emit(base,greenGlaze,huatuoCanopyGeo,...bhKingSing.pt(uHT,4.04,0.02),1,1,1,bhKingSing.r);
  emit(base,ceramicGlaze,ridgeOrnGeo,...bhKingSing.pt(uHT,4.04,0.02),1,1,1,bhKingSing.r);
  for(const s of [-1,1]){
    emit(base,whiteTrim,transomUrnGeo,...bhKingSing.pt(uHT+s*1.72,2.73,0.09),1,1,1,bhKingSing.r);
  }

  // 1B. Cantilevered concrete balcony ogee corbel brackets (40 instances across all 4 tiers!)
  for(const sp of corbelSpecs){
    emit(body,whiteTrim,corbelGeo,...sp.e.pt(sp.u,sp.y,sp.t),1,1,sp.scaleD,sp.e.r);
  }

  // 1C. Grade I wrought-iron geometric balcony balustrades (24 instances across 1/F-3/F!)
  for(const sp of balustradeSpecs){
    emit(body,sp.mat,balustradeGeo,...sp.e.pt(sp.u,sp.y,sp.t),sp.sx,1,1,sp.e.r);
  }

  // 1D. Yellow House Nos. 6 & 8 triangular gabled entrance pediments (2 instances) & 2/F Art Deco spandrels (4 instances)
  for(const sp of yellowPedimentSpecs){
    emit(body,yellowTrim,yellowPedGeo,...sp.e.pt(sp.u,sp.y,sp.t),1,1,1,sp.e.r);
  }
  for(const sp of yellowSpandrelSpecs){
    emit(body,yellowTrim,yellowSpanGeo,...sp.e.pt(sp.u,sp.y,sp.t),1,1,1,sp.e.r);
  }

  // ============================================================================
  // 2. METRE-SCALE PROCEDURAL GLSL CANTONESE ARCHITECTURAL FINISHES
  // ============================================================================
  const noiseFn=`float hkNoise(vec2 p);
  float bhGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;

  // Blue House cerulean-cobalt weathered limewash plaster & No. 74A warm off-white plaster
  for(const [m,tag] of [[blueWall,"bh-blue"],[whiteWall,"bh-white"],[whiteTrim,"bh-trim"]]){
    hk.shader(m,tag,`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float plaster=bhGrain(q*48.)*.13+bhGrain(q*11.)*.09;
      float rain=.5+bhGrain(q*vec2(4.2,.38));
      float damp=exp(-max(q.y-.4,0.)*.85)*.12;
      outgoingLight*=1.+plaster-.05*rain-damp*rain;
    `,{},noiseFn);
  }
  // Yellow House Shanghai-plaster/limewash warmth & Art Deco patina
  for(const [m,tag] of [[yellowWall,"bh-yel"],[yellowTrim,"bh-yelt"]]){
    hk.shader(m,tag,`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float st=bhGrain(q*42.)*.14+bhGrain(q*8.)*.08;
      float topWea=smoothstep(10.5,13.5,q.y)*(.10+.12*bhGrain(q*vec2(5.,.8)));
      outgoingLight*=1.+st-topWea;
    `,{},noiseFn);
  }
  // Yellow House Nos. 6 & 8 exposed Cantonese running-bond red brickwork (lighting-preserving horizontal courses!)
  hk.shader(redBrick,"bh-brick",`
    vec2 q=vec2(hkPos.z*4.2,hkPos.y*13.8);
    float row=floor(q.y);
    float col=q.x+mod(row,2.)*.5;
    vec2 f=fract(vec2(col,q.y));
    float mortar=step(.92,f.x)+step(.84,f.y);
    float brickVar=bhGrain(vec2(floor(col),row)*2.3)*.20;
    vec3 brickCol=outgoingLight*(1.+brickVar);
    vec3 mortarCol=outgoingLight*vec3(1.18,1.52,1.62);
    outgoingLight=mix(brickCol,mortarCol,clamp(mortar,0.,1.)*.55);
  `,{},noiseFn);
  // Courtyard permeable concrete grass-paver blocks (lighting-preserving so shadows & night darkening work!)
  hk.shader(courtPaver,"bh-grasspaver",`
    vec2 q=hkPos.xz*2.5;
    vec2 f=fract(q);
    float grid=max(step(f.x,.18)+step(.82,f.x),step(f.y,.18)+step(.82,f.y));
    float midBar=max(step(abs(f.x-.5),.08),step(abs(f.y-.5),.08));
    float conc=clamp(grid+midBar,0.,1.);
    float grassVar=.86+.28*bhGrain(hkPos.xz*6.);
    vec3 grassMod=vec3(.48,.76,.34)*grassVar;
    vec3 concMod=vec3(1.12,1.10,1.04)*(1.+.08*bhGrain(hkPos.xz*18.));
    outgoingLight*=mix(grassMod,concMod,conc);
  `,{},noiseFn);
  // Orange House 1950s painted salmon-terracotta render
  hk.shader(orangeWall,"bh-orange",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float mott=bhGrain(q*30.)*.15+bhGrain(q*5.5)*.10;
    float streak=smoothstep(11.5,14.5,q.y)*(.12+.14*bhGrain(q*vec2(6.,.6)));
    outgoingLight*=1.+mott-streak;
  `,{},noiseFn);
  // Traditional Chinese clay roof tiles & glossy emerald-green glaze
  hk.shader(clayTile,"bh-claytile",`
    vec2 q=hkPos.xz;
    float rib=sin((q.x+q.y)*24.)*.06;
    float age=bhGrain(q*4.5)*.16+bhGrain(q*18.)*.10;
    outgoingLight*=.96+rib+age;
  `,{},noiseFn);
  hk.shader(greenGlaze,"bh-glaze",`
    vec2 q=hkPos.xz+hkPos.y;
    float sheen=bhGrain(q*22.)*.12;
    outgoingLight*=1.02+sheen;
  `,{},noiseFn);
  hk.shader(tarmac,"bh-tarmac",`
    vec2 q=hkPos.xz;
    float agg=bhGrain(q*42.)*.16+bhGrain(q*2.8)*.08;
    outgoingLight*=.96+agg;
  `,{},noiseFn);

  // ============================================================================
  // 3. CANVAS-PAINTED REAL PERMANENT SIGNAGE, PLAQUES & HISTORIC STREET SIGNS
  //    Every single character verified directly from 2018-2025 photographs!
  // ============================================================================
  function signPlate(parent,e,u,y,t,w,h,paint,rough=.46,metalness=.06,dep=0.045){
    const cw=512,ch=Math.max(128,Math.min(1024,Math.round(cw*h/w)));
    const tex=hk.canvas(cw,ch,paint);
    const m=new T.MeshStandardMaterial({map:tex,roughness:rough,metalness});
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,dep),m);
    mesh.position.set(...e.pt(u,y,t));
    mesh.rotation.y=e.r;
    mesh.castShadow=mesh.receiveShadow=true;
    parent.add(mesh);
    return mesh;
  }

  // Helper: draw vertical traditional Chinese calligraphy characters top-to-bottom
  function drawVertText(c,chars,cx,y0,y1,font,color="#141414"){
    c.fillStyle=color;c.font=font;c.textAlign="center";c.textBaseline="middle";
    const step=(y1-y0)/Math.max(1,chars.length-1);
    for(let i=0;i<chars.length;i++) c.fillText(chars[i],cx,y0+i*step);
  }

  // --- 3A. Wah To Hospital Stone Lintel: 院醫陀華 (reads right-to-left: 華陀醫院, 08_huatuo_ss2_2021!) ---
  signPlate(base,bhKingSing,uHT,3.62,0.165,2.42,0.68,(c,W,H)=>{
    c.fillStyle="#d8d4c8";c.fillRect(0,0,W,H);
    c.strokeStyle="#edeae0";c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);
    c.fillStyle="#b8a694";c.fillRect(16,16,W-32,H-32);
    // Subtle granite stone grain
    for(let i=0;i<180;i++){
      c.fillStyle=i%2?"rgba(90,78,66,.12)":"rgba(245,240,230,.12)";
      c.fillRect((i*37)%W,(i*19)%H,12,6);
    }
    // Right-to-left carved ink calligraphy: 院 醫 陀 華
    c.fillStyle="#181715";c.font="900 84px serif";c.textAlign="center";c.textBaseline="middle";
    const chars=["院","醫","陀","華"];
    chars.forEach((ch,i)=>c.fillText(ch,W*(0.17+i*0.21),H*0.52));
    // Vertical date inscription on right: 同治壬申歲孟秋立
    drawVertText(c,"同治壬申歲孟秋立".split(""),W*0.93,H*0.20,H*0.84,"600 13px serif","#24201c");
    // Carved red/dark seal on left
    c.strokeStyle="#5c2c24";c.lineWidth=2;c.strokeRect(W*0.04,H*0.60,18,22);
  },.72,.02,0.05);

  // --- 3B. Twin Carved Stone Column Couplets flanking Wah To Hospital (08_huatuo_ss2_2021!) ---
  const couplets=[
    {u:uHT-1.12,text:"香江崇永祀惠及南天"},
    {u:uHT+1.12,text:"譙縣表良醫名高東漢"},
  ];
  for(const cp of couplets){
    signPlate(base,bhKingSing,cp.u,2.04,0.275,0.28,2.38,(c,W,H)=>{
      c.fillStyle="#dfd9cd";c.fillRect(0,0,W,H);
      c.strokeStyle="#782822";c.lineWidth=16;c.strokeRect(8,8,W-16,H-16);
      c.fillStyle="#c9bdae";c.fillRect(22,22,W-44,H-44);
      // Decorative auspicious red bat emblem at top of couplet
      c.fillStyle="#8e3028";
      c.beginPath();c.ellipse(W/2,H*0.065,W*0.30,H*0.025,0,0,pi*2);c.fill();
      drawVertText(c,cp.text.split(""),W/2,H*0.14,H*0.91,"700 84px serif","#1c1916");
    },.70,.02,0.03);
  }

  // --- 3C. Vertical Calligraphy Signboard: 林鎮顯醫館 (林祖授男) on King Sing St right of Wah To ---
  signPlate(base,bhKingSing,uHT+2.96,1.88,0.07,1.42,3.12,(c,W,H)=>{
    c.fillStyle="#1f2022";c.fillRect(0,0,W,H);
    c.fillStyle="#f1eee5";c.fillRect(14,14,W-28,H*0.80);
    c.strokeStyle="#1a1a1c";c.lineWidth=12;c.strokeRect(14,14,W-28,H*0.80);
    drawVertText(c,"林鎮顯醫館".split(""),W*0.44,H*0.14,H*0.72,"900 132px serif","#121214");
    // Secondary calligraphy column on right: 林祖授男 + red diamond emblem
    c.fillStyle="#9c2a22";
    c.beginPath();c.moveTo(W*0.80,H*0.14);c.lineTo(W*0.86,H*0.18);c.lineTo(W*0.80,H*0.22);c.lineTo(W*0.74,H*0.18);c.closePath();c.fill();
    drawVertText(c,"林祖授男".split(""),W*0.80,H*0.28,H*0.46,"700 44px serif","#1a1a1c");
  },.56,.02,0.05);

  // --- 3D. Vertical Calligraphy Signboard: 陸麗燕跌打 on King Sing St left of Wah To ---
  signPlate(base,bhKingSing,uHT-2.66,1.88,0.07,0.82,3.12,(c,W,H)=>{
    c.fillStyle="#1f2022";c.fillRect(0,0,W,H);
    c.fillStyle="#f1eee5";c.fillRect(14,14,W-28,H*0.80);
    c.strokeStyle="#1a1a1c";c.lineWidth=12;c.strokeRect(14,14,W-28,H*0.80);
    drawVertText(c,"陸麗燕跌打".split(""),W*0.50,H*0.14,H*0.72,"900 142px serif","#121214");
  },.56,.02,0.05);

  // --- 3E. ICONIC COLONIAL T-SHAPED ENAMEL STREET SIGN: KING SING ST / 街星景 (21_tsign_feb2025!) ---
  {
    // Upper horizontal bar: KING SING ST
    signPlate(base,bhKingSing,uHT+3.12,3.72,0.07,0.88,0.22,(c,W,H)=>{
      c.fillStyle="#e8e2d2";c.fillRect(0,0,W,H);
      c.strokeStyle="#8b4d1d";c.lineWidth=10;c.strokeRect(4,4,W-8,H-8); // authentic rust-patina rim
      c.strokeStyle="#181818";c.lineWidth=12;c.strokeRect(18,14,W-36,H-28);
      c.fillStyle="#161616";c.font="800 64px sans-serif";c.textAlign="center";c.textBaseline="middle";
      c.fillText("KING SING ST",W/2,H*0.54);
    },.38,.18,0.035);
    // Lower narrower T-tab: 街星景 (reading right-to-left!)
    signPlate(base,bhKingSing,uHT+3.12,3.52,0.07,0.44,0.20,(c,W,H)=>{
      c.fillStyle="#e8e2d2";c.fillRect(0,0,W,H);
      c.strokeStyle="#8b4d1d";c.lineWidth=14;c.strokeRect(4,4,W-8,H-8);
      c.strokeStyle="#181818";c.lineWidth=16;c.strokeRect(20,12,W-40,H-24);
      c.fillStyle="#161616";c.font="800 105px serif";c.textAlign="center";c.textBaseline="middle";
      c.fillText("街 星 景",W/2,H*0.54);
    },.38,.18,0.035);
    // Historic enamel address plate above 陸麗燕跌打: .石水渠街七十二號. / 72 STONE NULLAH LANE
    signPlate(base,bhKingSing,uHT-2.62,3.68,0.07,0.84,0.26,(c,W,H)=>{
      c.fillStyle="#ebe6d8";c.fillRect(0,0,W,H);
      c.strokeStyle="#1e1e1e";c.lineWidth=10;c.strokeRect(10,10,W-20,H-20);
      c.fillStyle="#1c1c1c";c.textAlign="center";c.textBaseline="middle";
      c.font="700 40px serif";c.fillText("· 石水渠街七十二號 ·",W/2,H*0.34);
      c.font="700 34px sans-serif";c.fillText("72 STONE NULLAH LANE",W/2,H*0.72);
    },.40,.14,0.03);
  }

  // --- 3F. Stone Nullah Lane Corner Vertical Signboard: 林鎮顯健身院 (02_exterior_2023 & 14_kingsing!) ---
  signPlate(base,bhFront,uFromX(-1.38),1.98,0.07,0.84,2.88,(c,W,H)=>{
    c.fillStyle="#f3f0e7";c.fillRect(0,0,W,H);
    c.strokeStyle="#151517";c.lineWidth=22;c.strokeRect(11,11,W-22,H-22);
    drawVertText(c,"林鎮顯健身院".split(""),W/2,H*0.12,H*0.88,"900 132px serif","#121214");
  },.52,.02,0.05);

  // Two small white letterboxes + terracotta-red box beside No. 72 staircase door (14_kingsing_aug2022!)
  bhFront.panel(base,whiteTrim,uFromX(1.38),1.48,0.08,0.34,0.24,0.16);
  bhFront.panel(base,whiteTrim,uFromX(1.38),1.16,0.08,0.34,0.24,0.16);
  bhFront.panel(base,redPaint,uFromX(1.76),0.66,0.12,0.30,0.86,0.24);

  // --- 3G. No. 72A Fascia Plaque: 香港故事館 / Hong Kong House Of Stories (09_shop_ss2_2021!) ---
  signPlate(base,bhFront,uFromX(4.21),3.08,0.06,3.04,0.68,(c,W,H)=>{
    c.fillStyle="#523526";c.fillRect(0,0,W,H);
    c.fillStyle="#efeae0";c.textAlign="center";c.textBaseline="middle";
    c.font="700 54px serif";c.fillText("香  港  故  事  館",W/2,H*0.38);
    c.font="600 22px sans-serif";c.fillText("Hong Kong House Of Stories",W/2,H*0.76);
    // Tiny white address plate bottom-right: 石水渠街72號A
    c.fillStyle="#f2f0ea";c.fillRect(W*0.82,H*0.83,W*0.16,H*0.14);
    c.fillStyle="#1a1a1a";c.font="700 10px sans-serif";c.fillText("石水渠街72號A",W*0.90,H*0.90);
  },.52,.04,0.04);

  // Twin Official Heritage Plaques on blue pier between 72A & 74 (09_shop_ss2_2021!)
  signPlate(base,bhFront,uFromX(5.96),1.62,0.04,0.40,0.56,(c,W,H)=>{
    c.fillStyle="#f4f6f7";c.fillRect(0,0,W,H);
    c.fillStyle="#1d5f94";c.font="700 52px serif";c.textAlign="center";c.fillText("藍屋",W/2,H*0.14);
    c.font="600 22px sans-serif";c.fillText("BLUE HOUSE",W/2,H*0.21);
    // Three miniature heritage photos down center + bilingual text blocks
    for(let i=0;i<3;i++){
      c.fillStyle=i===0?"#2874a6":i===1?"#6d7a72":"#c8c2a6";
      c.fillRect(W*0.36,H*(0.28+i*0.20),W*0.28,H*0.16);
    }
    c.fillStyle="#3a4046";
    for(let r=0;r<12;r++){
      c.fillRect(W*0.08,H*(0.29+r*0.05),W*0.24,H*0.015);
      c.fillRect(W*0.68,H*(0.29+r*0.05),W*0.24,H*0.015);
    }
  },.42,.08,0.03);
  signPlate(base,bhFront,uFromX(6.42),1.64,0.04,0.44,0.58,(c,W,H)=>{
    c.fillStyle="#c9a876";c.fillRect(0,0,W,H);
    c.strokeStyle="#6a2e22";c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);
    c.fillStyle="#1f5f94";c.font="700 36px serif";c.textAlign="center";c.fillText("藍屋建築群",W/2,H*0.20);
    c.font="600 20px sans-serif";c.fillText("Blue House Cluster",W/2,H*0.27);
    c.fillStyle="#34261c";
    for(let r=0;r<10;r++) c.fillRect(W*0.12,H*(0.36+r*0.05),W*0.76,H*0.014);
  },.36,.22,0.03);

  // --- 3H. No. 74A Corner Vertical Wooden Plaque: 土作坊 (04_blue_2018!) ---
  signPlate(base,bhFront,uFromX(14.66),2.12,0.05,0.34,0.92,(c,W,H)=>{
    c.fillStyle="#c8a878";c.fillRect(0,0,W,H);
    c.strokeStyle="#7c5d36";c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);
    drawVertText(c,"土作坊".split(""),W/2,H*0.22,H*0.80,"700 116px serif","#2a1d14");
  },.64,.02,0.04);

  // ============================================================================
  // 4. ORANGE HOUSE ICONIC "GHOST WALL" SILHOUETTE & COURTYARD COMMUNITY DETAILS
  //    (Verified 15_orange_2021.jpg & 11_courtyard_2019.jpg!)
  // ============================================================================
  // Lower textured rectangular panel grid inset right of the 3 stacked corner stairwell windows (u = -3.65..+4.68)
  {
    const gL=-ohCourt.w/2+1.12,gR=ohCourt.w/2-0.09,gW=gR-gL,gC=(gL+gR)/2;
    signPlate(body,ohCourt,gC,6.48,0.085,gW,4.52,(c,W,H)=>{
      c.fillStyle="#c5c4bc";c.fillRect(0,0,W,H);
      for(let i=0;i<260;i++){
        c.fillStyle=i%2?"rgba(155,152,144,.12)":"rgba(235,233,225,.12)";
        c.fillRect((i*41)%W,(i*29)%H,28,16);
      }
      c.strokeStyle="rgba(125,122,112,.45)";c.lineWidth=3;
      for(let y=H*0.08;y<H;y+=H*0.23){
        c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();
        for(let x=14;x<W;x+=28){
          c.fillStyle="rgba(130,126,116,.40)";
          c.fillRect(x,y+6,10,12);
        }
      }
      for(let x=0;x<W;x+=W/9){
        c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();
      }
    },.90,.01,0.04);
    // Sloped upper plaster roof-silhouette cap of Ghost Wall (pure ghostWall polygon matching 15_orange_2021!)
    const gMid=gL+gW*0.34;
    const pA=ohCourt.pt(gL,8.74,0.10),pB=ohCourt.pt(gR,8.74,0.10);
    const pC=ohCourt.pt(gR,9.10,0.10),pD=ohCourt.pt(gMid,10.28,0.10),pE=ohCourt.pt(gL,10.28,0.10);
    face(body,ghostWall,pA,pB,pC,pD);
    face(body,ghostWall,pA,pD,pE);
  }
  // Twin exterior floodlights mounted at top of Orange House courtyard wall (verified 15_orange_2021!)
  for(const fu of [0.45,3.75]){
    ohCourt.panel(roof,ironDark,fu,OH.parapet-0.25,0.24,0.34,0.20,0.28);
  }
  // Pair of wooden A-frame community display easels outside Orange House G/F (verified 15_orange_2021!)
  for(const eu of [-2.85,-1.90]){
    ohCourt.panel(ground,warmWood,eu,OH.y0+0.68,0.48,0.68,0.92,0.06);
    ohCourt.panel(ground,whiteTrim,eu,OH.y0+0.74,0.52,0.58,0.66,0.03);
  }

  // Yellow House Rear Community Map Mural (社區現況) facing Courtyard G/F (verified 11_courtyard_2019!)
  const yhCourtMuralEdge=edge([3.10,-1.19],[3.19,-5.60]); // wait: +t should face -X (courtyard)!
  const yhMuralE=edge([3.19,-5.60],[3.10,-1.19]); // +t points -X into courtyard!
  signPlate(base,yhMuralE,0,2.55,0.06,2.85,1.48,(c,W,H)=>{
    c.fillStyle="#ede9dc";c.fillRect(0,0,W,H);
    c.fillStyle="#244a72";c.fillRect(0,0,W*0.16,H*0.52);
    c.fillStyle="#f2f0e8";c.font="700 32px serif";c.textAlign="center";
    c.fillText("社",W*0.08,H*0.16);c.fillText("區",W*0.08,H*0.30);c.fillText("現",W*0.08,H*0.44);
    // Colorful schematic map of Wan Chai streets & Blue/Yellow/Orange Houses
    c.fillStyle="#d4d2c6";c.fillRect(W*0.18,H*0.08,W*0.78,H*0.84);
    c.fillStyle="#2272a6";c.fillRect(W*0.34,H*0.26,W*0.16,H*0.28);
    c.fillStyle="#d8ce8c";c.fillRect(W*0.54,H*0.38,W*0.18,H*0.22);
    c.fillStyle="#dc886c";c.fillRect(W*0.56,H*0.16,W*0.12,H*0.14);
    c.strokeStyle="#c94a38";c.lineWidth=6;
    c.strokeRect(W*0.28,H*0.14,W*0.52,H*0.64);
  },.68,.02,0.04);

  // Courtyard Blue Wayfinding Sign Post (藍屋, beside zigzag stairs, verified 11_courtyard_2019!)
  {
    const wx=-5.25,wz=-1.65,wy=gY(wx,wz);
    tube(ground,ironDark,wx,wy+1.15,wz,0.035,2.30,0.035,8);
    const signE=edge([wx-0.22,wz],[wx+0.22,wz]);
    signPlate(ground,signE,0,wy+1.82,0,0.44,0.92,(c,W,H)=>{
      c.fillStyle="#2474aa";c.fillRect(0,0,W,H);
      c.fillStyle="#ffffff";c.font="700 72px serif";c.textAlign="center";
      c.fillText("藍屋",W/2,H*0.26);
      c.font="600 32px sans-serif";c.fillText("BLUE HOUSE",W/2,H*0.40);
      c.fillStyle="#dbe9f4";c.fillRect(W*0.14,H*0.52,W*0.72,H*0.38);
    },.40,.08,0.04);
  }

  // Courtyard Communal Dark-Green Patio Umbrella & Wooden Picnic Table (verified 11_courtyard & 15_orange!)
  {
    const ux=-3.10,uz=-9.20,uy=gY(ux,uz);
    // Wooden communal table & 2 benches
    box(ground,warmWood,ux,uy+0.74,uz,2.20,0.06,0.90);
    for(const sx of [-0.90,0.90]) box(ground,ironDark,ux+sx,uy+0.38,uz,0.06,0.72,0.76);
    for(const sz of [-0.72,0.72]) box(ground,warmWood,ux,uy+0.44,uz+sz,2.05,0.05,0.32);
    // Umbrella pole & dark emerald-green 8-sided pitched canopy
    tube(ground,darkWood,ux,uy+1.45,uz,0.032,2.85,0.032,8);
    const umbMat=mat(0x1f623d,.82,.02);
    const rU=1.65,yE=uy+2.35,yT=uy+2.88;
    for(let i=0;i<8;i++){
      const a0=2*pi*i/8,a1=2*pi*(i+1)/8;
      face(ground,umbMat,[ux,yT,uz],[ux+rU*Math.cos(a0),yE,uz+rU*Math.sin(a0)],[ux+rU*Math.cos(a1),yE,uz+rU*Math.sin(a1)]);
    }
  }

  // Row of Terracotta Potted Plants lining King Sing St edge of courtyard (verified 11_courtyard & 15_orange!)
  {
    const potMat=mat(0xa85234,.84,.02);
    const leafDark=mat(0x284d2c,.86,.02);
    const potEdge=edge([-8.55,-0.55],[-12.80,-11.40]);
    for(let i=0;i<9;i++){
      const u=-potEdge.w/2+0.65+(potEdge.w-1.30)*i/8;
      const [px,,pz]=potEdge.pt(u,0,0.22);
      const py=gY(px,pz);
      tube(ground,potMat,px,py+0.20,pz,0.16,0.36,0.20,8);
      box(ground,leafDark,px,py+0.58,pz,0.42,0.48,0.42,(i*0.7)%3.14);
    }
  }

  // ============================================================================
  // 5. VERIFIED CORNER STREET SIGNS & STONE NULLAH LANE STREETLAMP
  //    (Only fixtures confirmed in 02_exterior_2023, 13_hk2017_533, 18_hingwan_2026!)
  // ============================================================================
  const galvPole=metal(0x9ca2a8,.42);
  // 5A. Modern twin-pole King Sing Street arrow sign + Red No-Entry sign at NW corner (13_hk2017_533!)
  {
    const uKS=uHT+2.10;
    const [kx,,kz]=bhKingSing.pt(uKS,0,1.22);
    const ky=gY(kx,kz);
    for(const du of [-0.26,0.26]){
      const [px,,pz]=bhKingSing.pt(uKS+du,0,1.22);
      tube(ground,galvPole,px,ky+0.92,pz,0.022,1.84,0.022,8);
    }
    signPlate(ground,bhKingSing,uKS,ky+1.74,1.22,0.84,0.32,(c,W,H)=>{
      c.fillStyle="#f4f4f0";c.fillRect(0,0,W,H);
      c.strokeStyle="#202224";c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);
      c.fillStyle="#181a1c";c.textAlign="center";c.textBaseline="middle";
      c.font="700 44px sans-serif";c.fillText("King Sing Street",W/2,H*0.34);
      c.font="700 48px serif";c.fillText("←  8   景 星 街",W/2,H*0.74);
    },.38,.12,0.03);
    // Red No-Entry disc on red pole right at King Sing corner (02_exterior_2023 & 07_clinic!)
    const [nx,,nz]=bhKingSing.pt(uHT+3.65,0,0.85);
    const ny=gY(nx,nz);
    tube(ground,redPaint,nx,ny+1.45,nz,0.028,2.90,0.028,8);
    const disc=new T.Mesh(new T.CylinderGeometry(0.32,0.32,0.03,18),redPaint);
    disc.rotation.x=pi/2;disc.rotation.z=-bhFront.r;
    disc.position.set(nx,ny+2.72,nz);
    ground.add(disc);
    box(ground,whiteTrim,nx,ny+2.72,nz+0.022,0.44,0.09,0.02);
  }

  // 5B. Hing Wan Street corner pole street sign: Hing Wan Street / 慶雲街 8→2 + Blue One-Way sign (18_hingwan_2026!)
  {
    const [hx,,hz]=bhHingWan.pt(-4.75,0,1.08);
    const hy=gY(hx,hz);
    tube(ground,galvPole,hx,hy+1.35,hz,0.028,2.70,0.028,8);
    signPlate(ground,bhHingWan,-4.75,hy+2.18,1.08,0.96,0.36,(c,W,H)=>{
      c.fillStyle="#f4f4f0";c.fillRect(0,0,W,H);
      c.strokeStyle="#202224";c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);
      c.fillStyle="#181a1c";c.textAlign="center";c.textBaseline="middle";
      c.font="700 42px sans-serif";c.fillText("Hing Wan Street",W/2,H*0.34);
      c.font="700 46px serif";c.fillText("慶 雲 街  8→2",W/2,H*0.74);
    },.38,.12,0.03);
    // Blue rectangular One-Way arrow sign above Hing Wan Street sign
    signPlate(ground,bhFront,uFromX(15.65),hy+2.68,0.45,0.28,0.42,(c,W,H)=>{
      c.fillStyle="#1d5fa3";c.fillRect(0,0,W,H);
      c.strokeStyle="#ffffff";c.lineWidth=12;c.strokeRect(8,8,W-16,H-16);
      c.fillStyle="#ffffff";
      c.fillRect(W*0.43,H*0.38,W*0.14,H*0.46);
      c.beginPath();c.moveTo(W*0.50,H*0.14);c.lineTo(W*0.78,H*0.44);c.lineTo(W*0.22,H*0.44);c.closePath();c.fill();
    },.38,.10,0.03);
  }

  // 5C. Hong Kong Galvanized Streetlamp on Stone Nullah Lane sidewalk in front of No. 72/72A (02_exterior_2023!)
  const lampHeadMat=mat(0xffe8b8,.25,.05,{emissive:0xffce70,emissiveIntensity:.35});
  {
    const lx=2.10,lz=18.55,ly=gY(lx,lz);
    tube(ground,galvPole,lx,ly+4.2,lz,0.07,8.4,0.045,10);
    beam(ground,galvPole,[lx,ly+8.25,lz],[lx+0.25,ly+8.65,lz+1.35],0.06,0.06);
    box(ground,lampHeadMat,lx+0.28,ly+8.60,lz+1.45,0.26,0.10,0.52);
  }

  // Night soffit & courtyard string/wall warm fixtures (subtly visible by day, warmly glowing at night!)
  const nightAccents=[lampHeadMat];
  const soffitGlow=mat(0xffe3a8,.30,0,{emissive:0xffc864,emissiveIntensity:.18});
  nightAccents.push(soffitGlow);
  for(const xPos of [0.2,4.2,8.6,12.8]){
    const yL=xPos<6.5?BH_LO.y1-0.20:BH_HI.y1-0.20;
    bhFront.panel(base,soffitGlow,uFromX(xPos),yL,0.55,0.42,0.04,0.18);
  }
  // Courtyard link-bridge underside walkway lights
  for(const zL of [-1.5,-6.5,-11.5]){
    box(body,soffitGlow,2.46,4.42,zL,0.24,0.04,0.46);
    box(body,soffitGlow,2.46,7.98,zL,0.24,0.04,0.46);
  }

  return {
    setNight(isNight){
      hk.strength.value=isNight?0.15:1.0;
      lampHeadMat.emissiveIntensity=isNight?2.4:0.35;
      soffitGlow.emissiveIntensity=isNight?1.9:0.18;
    }
  };
};
