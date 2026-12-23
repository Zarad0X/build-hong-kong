// Close exterior ("mapExterior") and single-model viewer share identical Blender 5.2 sculpted
// heritage meshes, metre-scale GLSL stucco/terrazzo/granite/tile finishes, authentic permanent
// building & street signage, herbal tea urns, street furniture & architectural uplights.
window.luiSengChunDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,edge,body,base,roof,ground}=kit;
  const {
    creamWall,creamTrim,creamShade,granitePier,graniteBase,greenTerrazzo,
    darkWood,warmWood,ironDark,bronzeSteel,steelPole,annexWall,brickPaver,
    verFloor,roofTile,bronzeUrn,creamPlaster,yellowPaint,innerDark,
    coveGlow,shopGlow,spotLamp,
    HW,ZF,L_LCK,L_TM,ROT_LCK,ROT_TM,ROT_PROW,
    Y0,Y1,Y2,Y3,Y4,
    lckPt,tmPt,TM_END,TM_IN_END,
    prowWall,lckWall,tmWall,gateEdge,annexWallEdge,
    balusterSpecs,pierCapSpecs,pilasterCapSpecs
  }=ctx;

  // ============================================================================
  // 1. INSTANTIATE ALL 7 REPRODUCIBLE BLENDER 5.2.6 HERITAGE MESH FACTORIES
  //    Mounted identically in BOTH mapExterior and viewer!
  // ============================================================================
  const balusterGeo=window.luiSengChunBaluster(T);
  const prowArchGeo=window.luiSengChunProwArch(T);
  const parapetPedGeo=window.luiSengChunParapetPediment(T);
  const pierCapGeo=window.luiSengChunPierCapital(T);
  const steppedBrkGeo=window.luiSengChunSteppedBracket(T);
  const pilasterCapGeo=window.luiSengChunPilasterCapital(T);
  const teaUrnGeo=window.luiSengChunTeaUrn(T);

  // 1A. Bottle-shaped classical verandah balusters (151 instances across 1/F & 2/F curved & straight bays!)
  for(const sp of balusterSpecs){
    emit(body,creamTrim,balusterGeo,sp.x,sp.y,sp.z,1,1,1,sp.r);
  }

  // 1B. Ground-floor sweeping segmental-arched pediment + modillions + cartouche over NNW central prow (× 1)
  emit(body,creamTrim,prowArchGeo,0,Y1-0.36,ZF+0.02,1,1,1,ROT_PROW);

  // 1C. Twin stepped rooftop parapet pediments ('春生雷') crowning NNW prow & Lai Chi Kok Rd middle bay (× 2)
  // Positioned proudly at dr=+0.085 m so parapet coping never clips the sculpted pediment tablet!
  emit(roof,creamTrim,parapetPedGeo,0,Y4+0.12,ZF+0.085,1,1,1,ROT_PROW);
  const lckPedPt=lckPt(6.925,0.085);
  emit(roof,creamTrim,parapetPedGeo,lckPedPt[0],Y4+0.12,lckPedPt[1],1,1,1,ROT_LCK);

  // 1D. Eight ground-floor fluted granite column capitals with 4-sided circular medallions (× 8)
  for(const sp of pierCapSpecs){
    emit(base,granitePier,pierCapGeo,sp.x,sp.y,sp.z,1,1,1,sp.r);
  }

  // 1E. Nine giant-order 1/F–2/F pilaster Greek-key meander capitals (× 9)
  for(const sp of pilasterCapSpecs){
    emit(body,creamTrim,pilasterCapGeo,sp.x,sp.y,sp.z,1,1,1,sp.r);
  }

  // 1F. Twin 5-stepped Art Deco haunched lintel corner brackets inside 2/F central prow bay (× 2)
  emit(body,creamTrim,steppedBrkGeo,-HW+0.26,Y3-0.29,ZF,1,1,1,0);
  emit(body,creamTrim,steppedBrkGeo, HW-0.26,Y3-0.29,ZF,1,1,1,pi);

  // 1G. Twin iconic bronze double-gourd Chinese herbal tea urns on G/F Lai Chi Kok Road marble counter (× 2)
  for(const uOff of [-0.82,-0.12]){
    const p=lckWall.pt(uOff,Y0+1.02,-1.14);
    emit(base,bronzeUrn,teaUrnGeo,p[0],p[1],p[2],1,1,1,lckWall.r);
  }

  // ============================================================================
  // 2. METRE-SCALE PROCEDURAL GLSL HERITAGE ARCHITECTURAL FINISHES
  // ============================================================================
  const noiseFn=`float hkNoise(vec2 p);
  float lscGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;

  // 1931 cream-beige stucco & moulded limewash with gentle subtropical monsoon patina
  for(const [m,tag] of [[creamWall,"lsc-cream"],[creamTrim,"lsc-trim"],[creamShade,"lsc-shade"]]){
    hk.shader(m,tag,`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float grit=lscGrain(q*44.)*.12+lscGrain(q*9.)*.08;
      float streak=lscGrain(q*vec2(3.8,.45))*.06;
      float ledge=smoothstep(.65,.98,fract(q.y*.26))*.05;
      outgoingLight*=1.+grit-streak-ledge;
    `,{},noiseFn);
  }

  // Authentic speckled dark-green & white Shanghai terrazzo on G/F shopfront piers & dado (16_px3_14.jpg!)
  hk.shader(greenTerrazzo,"lsc-terrazzo",`
    vec2 q=vec2(hkPos.x*1.3+hkPos.z,hkPos.y);
    float chip1=step(.72,hkNoise(floor(q*62.)));
    float chip2=step(.84,hkNoise(floor(q*38.+17.3)));
    float fine=lscGrain(q*90.)*.14;
    vec3 baseCol=outgoingLight*(1.+fine);
    vec3 whiteSpeck=outgoingLight*vec3(2.45,2.15,2.20);
    vec3 darkSpeck=outgoingLight*vec3(.55,.68,.60);
    outgoingLight=mix(baseCol,whiteSpeck,clamp(chip1*.38+chip2*.32,0.,.62));
    outgoingLight=mix(outgoingLight,darkSpeck,step(.78,hkNoise(floor(q*51.+5.1)))*.25);
  `,{},noiseFn);

  // Weathered Kowloon granite/terrazzo G/F arcade columns
  for(const [m,tag] of [[granitePier,"lsc-gran"],[graniteBase,"lsc-gbase"]]){
    hk.shader(m,tag,`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float speck=lscGrain(q*76.)*.16+lscGrain(q*14.)*.10;
      float damp=exp(-max(q.y-.2,0.)*.85)*.16;
      outgoingLight*=1.+speck-damp;
    `,{},noiseFn);
  }

  // Red-terracotta herringbone sidewalk & covered arcade brick pavers (09_px3_01.jpg & 14_px3_11.jpg!)
  hk.shader(brickPaver,"lsc-paver",`
    vec2 q=hkPos.xz*4.6;
    float row=floor(q.y);
    float col=q.x+mod(row,2.)*.5;
    vec2 f=fract(vec2(col,q.y));
    float joint=max(step(.90,f.x),step(.86,f.y));
    float tone=lscGrain(vec2(floor(col),row)*2.7)*.18;
    outgoingLight*=mix(1.+tone,.72,joint*.65);
  `,{},noiseFn);

  // Rooftop Canton terracotta square clay floor tiles (大階磚, 19_rooftop_2021.jpg!)
  for(const [m,tag] of [[roofTile,"lsc-tile"],[verFloor,"lsc-vtile"]]){
    hk.shader(m,tag,`
      vec2 q=hkPos.xz*2.8;
      vec2 f=fract(q);
      float joint=max(step(.93,f.x),step(.93,f.y));
      float v=lscGrain(floor(q)*3.1)*.20+lscGrain(q*12.)*.08;
      outgoingLight*=mix(1.+v,.68,joint*.65);
    `,{},noiseFn);
  }

  // ============================================================================
  // 3. CRISP CANVAS PERMANENT SIGNAGE, RELIEF CALLIGRAPHY & HERITAGE PLAQUES
  //    (100% photo-verified permanent heritage & HKBU signage — ZERO invented signs!)
  // ============================================================================
  const makeSign=(wPx,hPx,drawFn,opts={})=>{
    const cv=document.createElement("canvas");
    cv.width=wPx;cv.height=hPx;
    const c=cv.getContext("2d");
    drawFn(c,wPx,hPx);
    const tex=new T.CanvasTexture(cv);
    tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=4;
    return new T.MeshStandardMaterial({
      map:tex,roughness:opts.roughness??0.68,metalness:opts.metalness??0.05,
      transparent:!!opts.transparent,alphaTest:opts.alphaTest??0,
      emissive:opts.emissive??0x000000,emissiveIntensity:opts.emissiveIntensity??0
    });
  };
  const SERIF='"Noto Serif CJK TC","Songti TC","PMingLiU","STSong",serif';
  const SANS='"Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif';

  // 3A. Iconic Rooftop Relief Calligraphy '春生雷' (read right-to-left: 雷生春!) on BOTH pediments!
  // Generous 768x256 canvas + explicit maxWidth so all three characters render 100% unclipped!
  const lscRoofMat=makeSign(768,256,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.textAlign="center";c.textBaseline="middle";
    c.font=`900 154px ${SERIF}`;
    c.fillStyle="rgba(26,22,18,0.55)";
    c.fillText("春 生 雷",w/2+5,h/2+10,w-96);
    c.fillStyle="#201e1c";
    c.fillText("春 生 雷",w/2,h/2+4,w-96);
  },{transparent:true,alphaTest:0.12,roughness:0.78});

  const placeReliefTablet=(x,y,z,rotY)=>{
    const m=new T.Mesh(new T.PlaneGeometry(2.12,0.88),lscRoofMat);
    m.position.set(x+Math.sin(rotY)*0.074,y,z+Math.cos(rotY)*0.074);
    m.rotation.y=rotY;
    roof.add(m);
  };
  placeReliefTablet(0,Y4+1.22,ZF+0.085,ROT_PROW);
  placeReliefTablet(lckPedPt[0],Y4+1.22,lckPedPt[1],ROT_LCK);

  // 3B. Historic Cast Plaque 'Tong Mi Road / 塘尾道' on G/F entablature above SW granite pier (07_tongmi_1.jpg!)
  const tmCastMat=makeSign(320,170,(c,w,h)=>{
    c.fillStyle="#7e817d";c.fillRect(0,0,w,h);
    c.strokeStyle="#26282a";c.lineWidth=10;c.strokeRect(8,8,w-16,h-16);
    c.fillStyle="#181a1c";c.textAlign="center";c.textBaseline="middle";
    c.font=`700 40px ${SANS}`;c.fillText("Tong Mi Road",w/2,58);
    c.font=`700 54px ${SANS}`;c.fillText("塘尾道",w/2,120);
  },{roughness:0.72,metalness:0.15});
  {
    const p=tmPt(L_TM-0.78,0.11);
    const m=new T.Mesh(new T.PlaneGeometry(0.76,0.40),tmCastMat);
    m.position.set(p[0],Y1-0.24,p[1]);
    m.rotation.y=ROT_TM;
    base.add(m);
  }

  // 3C. Brushed Steel HK Government Heritage Plaque (17_px3_16.jpg) & Bronze Revitalisation Enquiry Plaque (16_px3_14.jpg)
  const hkGovPlaqueMat=makeSign(512,384,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,"#bfc2c5");g.addColorStop(0.5,"#e0e2e4");g.addColorStop(1,"#aeb2b6");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle="#2a2d30";c.lineWidth=12;c.strokeRect(6,6,w-12,h-12);
    c.fillStyle="#b81d2a";c.beginPath();c.arc(w/2,54,24,0,pi*2);c.fill();
    c.fillStyle="#ffffff";c.beginPath();c.arc(w/2,54,11,0,pi*2);c.fill();
    c.fillStyle="#1f2328";c.textAlign="center";
    c.font=`700 22px ${SANS}`;
    c.fillText("雷生春建於 1931 年，",w/2,112);
    c.fillText("為香港特別行政區政府擁有的歷史建築，",w/2,144);
    c.fillText("現已活化為香港浸會大學中醫藥學院 - 雷生春堂。",w/2,176);
    c.strokeStyle="#6a7076";c.lineWidth=2;
    c.beginPath();c.moveTo(42,202);c.lineTo(w-42,202);c.moveTo(42,226);c.lineTo(w-42,226);c.stroke();
    for(let x=52;x<=w-52;x+=18){c.beginPath();c.moveTo(x,202);c.lineTo(x,226);c.stroke();}
    c.font=`600 15px ${SANS}`;
    c.fillText("Lui Seng Chun was built in 1931. Revitalised into",w/2,262);
    c.font=`700 16px ${SANS}`;
    c.fillText("HKBU School of Chinese Medicine - Lui Seng Chun.",w/2,288);
    c.fillStyle="#1e4477";c.font=`700 18px ${SANS}`;
    c.fillText("活化歷史建築伙伴計劃",140,342);
    c.fillText("香港浸會大學 HKBU",375,342);
  },{roughness:0.30,metalness:0.72});

  const bronzeEnqPlaqueMat=makeSign(448,320,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,"#5f4b34");g.addColorStop(0.5,"#886d4c");g.addColorStop(1,"#4d3b27");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle="#d5be9c";c.lineWidth=10;c.strokeRect(8,8,w-16,h-16);
    c.fillStyle="#f2e6cf";c.textAlign="center";
    c.font=`600 17px ${SANS}`;
    c.fillText("因應活化歷史建築伙伴計劃，此樓宇現由香港浸會大學",w/2,56);
    c.fillText("活化再利用為 香港浸會大學中醫藥學院 - 雷生春堂",w/2,84);
    c.font=`500 14px ${SANS}`;
    c.fillText("Under the Revitalising Historic Buildings Through",w/2,154);
    c.fillText("Partnership Scheme, revitalized by Hong Kong Baptist",w/2,178);
    c.fillText("University School of Chinese Medicine - Lui Seng Chun.",w/2,202);
    c.fillText("發展局文物保育專員辦事處  |  香港浸會大學中醫藥學院",w/2,268);
  },{roughness:0.38,metalness:0.65});

  lckWall.panel(base,bronzeEnqPlaqueMat,-2.68,Y0+1.56,0.14,0.52,0.38,0.02);
  lckWall.panel(base,hkGovPlaqueMat,1.78,Y0+1.56,0.14,0.58,0.44,0.02);

  // Small blue/white address number plate '119' on Lai Chi Kok Rd entrance (26_ss2_05.jpg!)
  const num119Mat=makeSign(160,96,(c,w,h)=>{
    c.fillStyle="#1a3456";c.fillRect(0,0,w,h);
    c.strokeStyle="#ffffff";c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);
    c.fillStyle="#ffffff";c.font=`700 54px ${SANS}`;c.textAlign="center";c.textBaseline="middle";
    c.fillText("119",w/2,h/2+2);
  });
  lckWall.panel(base,num119Mat,-2.24,Y0+2.52,0.09,0.22,0.14,0.02);

  // 3D. Etched White Vertical Calligraphy Couplet on G/F Entrance Glass Doors (11_px3_04, 15_px3_12!)
  const makeVerticalCouplet=chars=>makeSign(160,640,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.fillStyle="rgba(250,248,242,0.96)";
    c.font=`900 72px ${SERIF}`;c.textAlign="center";c.textBaseline="middle";
    [...chars].forEach((ch,i)=>c.fillText(ch,w/2,64+i*82));
  },{transparent:true,alphaTest:0.08,roughness:0.35});
  lckWall.panel(base,makeVerticalCouplet("生民仰望藥回春"),-1.75,Y0+1.42,0.032,0.56,2.18,0.008);
  lckWall.panel(base,makeVerticalCouplet("雷雨功深揚灑露"), 0.83,Y0+1.42,0.032,0.56,2.18,0.008);

  // 3E. Warm Glowing Interior Signboard '香港浸會大學中醫藥學院 · 雷生春堂' & Hanging Gold Plaque '春生雷' (15_px3_12, 24_wood_plaque!)
  // Wide 896x140 canvas + maxWidth so every character renders 100% unclipped!
  const interiorSignMat=makeSign(896,140,(c,w,h)=>{
    c.fillStyle="#f7e6bf";c.fillRect(0,0,w,h);
    c.strokeStyle="#a67e46";c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
    c.fillStyle="#2f251b";c.font=`700 38px ${SERIF}`;c.textAlign="center";c.textBaseline="middle";
    c.fillText("香港浸會大學中醫藥學院 · 雷生春堂",w/2,h/2+2,w-64);
  },{emissive:0xffcc68,emissiveIntensity:0.75});
  lckWall.panel(base,interiorSignMat,-0.46,Y0+2.06,-1.68,2.50,0.36,0.06);

  // Preserved historic carved timber & gold-ground hanging plaque '春生雷' framed cleanly inside glass pane (24_wood_plaque.jpg!)
  const woodPlaqueMat=makeSign(512,160,(c,w,h)=>{
    c.fillStyle="#3f2318";c.fillRect(0,0,w,h);
    c.fillStyle="#c9a552";c.fillRect(18,18,w-36,h-36);
    c.fillStyle="#1f1812";c.font=`900 72px ${SERIF}`;c.textAlign="center";c.textBaseline="middle";
    c.fillText("春  生  雷",w/2,h/2+2,w-72);
  },{roughness:0.45,metalness:0.25});
  lckWall.panel(base,woodPlaqueMat,-0.02,Y0+2.36,-0.74,0.78,0.26,0.06);

  // SE Bay 3 White Chinese Apothecary Medicine Cabinet ('百子櫃 雷生春堂', 26_ss2_05.jpg!)
  const cabinetMat=makeSign(384,512,(c,w,h)=>{
    c.fillStyle="#ebe6da";c.fillRect(0,0,w,h);
    c.strokeStyle="#c2bba8";c.lineWidth=4;
    for(let r=0;r<7;r++){
      for(let col=0;col<3;col++){
        c.strokeRect(110+col*84,36+r*64,76,56);
        c.fillStyle="#8a8274";c.fillRect(142+col*84,60+r*64,12,8);
      }
    }
    c.fillStyle="#2b2926";c.font=`700 44px ${SERIF}`;c.textAlign="center";
    ["雷","生","春","堂"].forEach((ch,i)=>c.fillText(ch,56,145+i*76));
  },{roughness:0.74});
  lckWall.panel(base,cabinetMat,-4.44,Y0+1.34,-0.58,2.15,2.40,0.08);

  // 3F. Tong Mi Road Courtyard Portal Wall 3D Dark-Blue Bilingual Sign (29_ss2_33.jpg!)
  const portalSignMat=makeSign(1024,180,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.textAlign="center";c.textBaseline="middle";
    c.fillStyle="#183861";
    c.font=`900 54px ${SANS}`;
    c.fillText("香港浸會大學中醫藥學院 - 雷生春堂",w/2,64,w-48);
    c.font=`700 26px ${SANS}`;
    c.fillText("Hong Kong Baptist University School of Chinese Medicine - Lui Seng Chun",w/2,128,w-48);
  },{transparent:true,alphaTest:0.10,roughness:0.45,metalness:0.25});
  {
    // Clean unobstructed courtyard portal lintel span (u = -0.10..+3.65, completely clear of lift tower at u > +3.80!)
    gateEdge.panel(base,portalSignMat,1.76,Y0+2.56,0.16,3.55,0.68,0.02);
  }

  // 3G. Tall Vertical Lift-Tower Side Sign '香港浸會大學中醫藥學院雷生春堂' + HKBU Emblem
  // Mounted unobstructed on the WSW (Tong Mi Road-facing) face of the lift shaft (01_june2023 & 28_ss2_24!)
  const vertTowerSignMat=makeSign(192,1024,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.strokeStyle="#183861";c.lineWidth=14;
    c.strokeRect(38,32,116,116);
    c.strokeRect(68,58,56,64);
    c.fillStyle="#183861";c.textAlign="center";c.textBaseline="middle";
    c.font=`900 54px ${SANS}`;
    const txt="香港浸會大學中醫藥學院雷生春堂";
    [...txt].forEach((ch,i)=>c.fillText(ch,w/2,202+i*56));
  },{transparent:true,alphaTest:0.10,roughness:0.45,metalness:0.22});
  {
    // Lift tower WSW side face sits at annexWallEdge local u = 0.72 + 2.70/2 = +2.07, t = 0.95!
    const p=annexWallEdge.pt(2.10,Y0+12.2,0.95);
    const m=new T.Mesh(new T.PlaneGeometry(1.42,7.50),vertTowerSignMat);
    m.position.set(p[0],p[1],p[2]);
    m.rotation.y=annexWallEdge.r+pi/2; // faces outward along +u (WSW onto Tong Mi Road!)
    body.add(m);
  }

  // 3H. Rooftop Herbs Garden Plaque '中草藥園圃 / HERBS GARDEN' (19_rooftop_2021.jpg!)
  const herbsSignMat=makeSign(384,140,(c,w,h)=>{
    c.fillStyle="#454a48";c.fillRect(0,0,w,h);
    c.strokeStyle="#cfd4d0";c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);
    c.fillStyle="#f2f4f0";c.textAlign="center";c.textBaseline="middle";
    c.font=`700 46px ${SANS}`;c.fillText("中 草 藥 園 圃",w/2,52);
    c.font=`600 24px ${SANS}`;c.fillText("HERBS GARDEN",w/2,104);
  },{roughness:0.48,metalness:0.35});
  {
    const hp=lckPt(8.2,-2.98);
    const m=new T.Mesh(new T.PlaneGeometry(0.95,0.36),herbsSignMat);
    m.position.set(hp[0],Y4+1.38,hp[1]);
    m.rotation.y=ROT_LCK;
    roof.add(m);
  }

  // ============================================================================
  // 4. REAL STREET FURNITURE, SIGNPOSTS, RAINWATER PIPES & ARCHITECTURAL UPLIGHTS
  //    NOTE: tube(g, m, x, yCenter, z, rBot, height, rTop, segs)!
  // ============================================================================
  // 4A. Modern HK Street Sign Pole 'Tong Mi Road / 塘尾道 236-200' on Tong Mi Road sidewalk (34_ss2_07.jpg!)
  const tmPoleSignMat=makeSign(360,160,(c,w,h)=>{
    c.fillStyle="#ecebe6";c.fillRect(0,0,w,h);
    c.strokeStyle="#202428";c.lineWidth=8;c.strokeRect(5,5,w-10,h-10);
    c.fillStyle="#181a1c";c.textAlign="left";c.textBaseline="middle";
    c.font=`700 38px ${SANS}`;c.fillText("Tong Mi Road",22,52);
    c.font=`700 48px ${SANS}`;c.fillText("塘尾道",22,114);
    c.font=`600 26px ${SANS}`;c.fillText("236-200",195,116);
  });
  {
    const sp=gateEdge.pt(-0.15,Y0,0.65);
    tube(ground,steelPole,sp[0],Y0+1.47,sp[2],0.036,2.94,0.036,8);
    const pl=new T.Mesh(new T.BoxGeometry(0.84,0.38,0.035),tmPoleSignMat);
    pl.position.set(sp[0],Y0+2.72,sp[2]);
    pl.rotation.y=gateEdge.r;
    ground.add(pl);
  }

  // 4B. Real Pedestrian Traffic Light & Yellow No-Stopping Signpost on NNW Junction Refuge Island (02_april2022_p2!)
  const noStopSignMat=makeSign(192,384,(c,w,h)=>{
    c.fillStyle="#e2c22e";c.fillRect(0,0,w,h);
    c.strokeStyle="#222";c.lineWidth=6;c.strokeRect(5,5,w-10,h-10);
    c.fillStyle="#1e4c9a";c.beginPath();c.arc(w/2,76,46,0,pi*2);c.fill();
    c.strokeStyle="#cc2622";c.lineWidth=14;c.beginPath();c.arc(w/2,76,46,0,pi*2);c.stroke();
    c.beginPath();c.moveTo(w/2-30,46);c.lineTo(w/2+30,106);c.moveTo(w/2+30,46);c.lineTo(w/2-30,106);c.stroke();
    c.fillStyle="#ffffff";c.fillRect(16,144,w-32,220);
    c.strokeStyle="#222";c.lineWidth=4;c.strokeRect(16,144,w-32,220);
    c.fillStyle="#1a1c1e";c.textAlign="center";
    c.font=`700 32px ${SANS}`;c.fillText("上午 7",w/2,196);c.fillText("下午 7",w/2,248);
    c.font=`600 22px ${SANS}`;c.fillText("公眾假期除外",w/2,310);
  });
  {
    const px=-1.15,pz=ZF+2.55;
    tube(ground,yellowPaint,px,Y0+1.60,pz,0.036,3.20,0.036,8);
    const sn=new T.Mesh(new T.BoxGeometry(0.42,0.84,0.03),noStopSignMat);
    sn.position.set(px,Y0+2.55,pz);
    sn.rotation.y=-0.22;
    ground.add(sn);
    const tx=-0.62,tz=ZF+2.10;
    tube(ground,steelPole,tx,Y0+1.45,tz,0.044,2.90,0.044,8);
    box(ground,ironDark,tx,Y0+2.45,tz,0.24,0.58,0.26);
    const greenMan=mat(0x2ce878,.20,0,{emissive:0x1dd868,emissiveIntensity:1.1});
    box(ground,greenMan,tx,Y0+2.30,tz+0.135,0.12,0.14,0.02);
  }

  // 4C. Grey Pedestrian Steel Curb Railings along Lai Chi Kok Road arcade edge (26_ss2_05.jpg!)
  for(let i=0;i<3;i++){
    const pA=lckPt(0.55+i*1.32,0.28),pB=lckPt(0.55+(i+1)*1.32,0.28);
    tube(ground,steelPole,pA[0],Y0+0.51,pA[1],0.024,1.02,0.024,6);
    beam(ground,steelPole,[pA[0],Y0+0.98,pA[1]],[pB[0],Y0+0.98,pB[1]],0.04,0.03);
    beam(ground,steelPole,[pA[0],Y0+0.52,pA[1]],[pB[0],Y0+0.52,pB[1]],0.03,0.025);
    if(i===2) tube(ground,steelPole,pB[0],Y0+0.51,pB[1],0.024,1.02,0.024,6);
  }

  // 4D. Black Cast-Iron Rainwater Downpipes tucked cleanly at historic corners (08_tongmi_2 & 26_ss2_05!)
  const pipeH=Y4-Y0+0.10;
  const pipeTM=[TM_IN_END[0]+0.22,TM_IN_END[1]-0.24];
  tube(body,ironDark,pipeTM[0],Y0+pipeH/2,pipeTM[1],0.052,pipeH,0.052,8);
  const pipeLCK=lckPt(4.65,-0.32);
  tube(body,ironDark,pipeLCK[0],Y0+pipeH/2,pipeLCK[1],0.050,pipeH,0.050,8);

  // 4E. Arcade Ceiling Spotlights & Exterior Architectural Uplights (09_px3_01 & 26_ss2_05!)
  for(const s of [1.5,4.2,7.0,9.8,12.2]){
    const p=lckPt(s,-1.35);
    box(base,spotLamp,p[0],Y1-0.41,p[1],0.22,0.05,0.22);
  }
  for(const s of [1.6,4.8]){
    const p=tmPt(s,-1.35);
    box(base,spotLamp,p[0],Y1-0.41,p[1],0.22,0.05,0.22);
  }
  box(base,spotLamp,0,Y1-0.41,ZF-1.35,0.24,0.05,0.24);

  const uplightGlow=mat(0xffe09c,.25,0,{emissive:0xffbe48,emissiveIntensity:0.0});
  const nightWashMat=new T.MeshBasicMaterial({
    color:0xffb84d,transparent:true,opacity:0.0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide
  });
  const nightWashes=[];
  const addNightWash=(g,x,y,z,w,h,rotY)=>{
    const m=new T.Mesh(new T.PlaneGeometry(w,h),nightWashMat);
    m.position.set(x,y,z);m.rotation.y=rotY;m.visible=false;
    g.add(m);nightWashes.push(m);
  };
  // Architectural warm uplight fixtures on 1/F cornice + warm vertical night wash beams on giant pilasters & pediments!
  for(const [p,rot] of [
    [[-1.48,ZF+0.28],ROT_PROW],[[1.48,ZF+0.28],ROT_PROW],
    [lckPt(0.0,0.28),ROT_LCK],[lckPt(4.65,0.28),ROT_LCK],[lckPt(9.20,0.28),ROT_LCK],[lckPt(L_LCK,0.28),ROT_LCK],
    [tmPt(0.0,0.28),ROT_TM],[tmPt(L_TM,0.28),ROT_TM]
  ]){
    box(body,ironDark,p[0],Y1+0.18,p[1],0.14,0.18,0.14);
    box(body,uplightGlow,p[0],Y1+0.28,p[1],0.11,0.05,0.11);
    // Soft warm uplight beam washing upward along each giant pilaster at night (hidden in daytime!)
    addNightWash(body,p[0]+Math.sin(rot)*0.03,Y1+2.20,p[1]+Math.cos(rot)*0.03,0.62,3.60,rot);
  }
  // Warm rooftop pediment night illumination wash on BOTH '春生雷' pediments
  addNightWash(roof,0,Y4+1.22,ZF+0.18,2.60,1.20,ROT_PROW);
  addNightWash(roof,lckPedPt[0]+Math.sin(ROT_LCK)*0.095,Y4+1.22,lckPedPt[1]+Math.cos(ROT_LCK)*0.095,2.60,1.20,ROT_LCK);
  // Warm golden wash inside G/F herbal tea entrance & arcade soffit at night
  addNightWash(base,...lckWall.pt(-0.46,Y0+1.45,0.08),3.30,2.50,lckWall.r);
  addNightWash(base,...prowWall.pt(0,Y0+1.55,0.20),2.40,2.60,prowWall.r);

  return {
    setNight(isNight){
      uplightGlow.emissiveIntensity=isNight?3.5:0.0;
      interiorSignMat.emissiveIntensity=isNight?2.40:0.75;
      nightWashMat.opacity=isNight?0.34:0.0;
      nightWashMat.needsUpdate=true;
      for(const m of nightWashes) m.visible=isNight;
    }
  };
};
