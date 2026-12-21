// Close exterior ("mapExterior") and single-model viewer share identical Blender 5.2.6 LTS sculpted
// meshes (HK Tramways No. 120 heritage coachwork & hardware/bogie/trolley pole, scissor-arm wet-market
// awnings, 8-rib hawker stall umbrellas, fluted red market dome lamps, overflowing produce/seafood
// baskets, cantilevered signboard trusses), GLSL red-white-blue striped canvas & tenement weathering,
// verified real permanent North Point street/shop signs, and bustling wet-market stall interiors.
window.chunYeungDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,edge,body,base,roof,ground}=kit;
  const {
    tramGreen,tramCream,tramTeak,tramSteel,railSteel,wireSteel,
    mingWall,mingTrim,yenMint,yenBeige,yenRose,pinkTong,m1Ochre,m1Grey,
    towerWhite,gloryPeach,gloryTrim,cornerCream,darkConcrete,darkSteel,galvSteel,
    shutterGrey,acWhite,shopDark,winGlass,shopGlass,tarmac,tramBed,walkConc,
    yellowPaint,whitePaint,canopyGrey,foliageMat,warmShop,butcherGlow,fluoroTube,
    tramGlow,lampRed,awningMats,umbrellaMats,tramPath,TRAM_X,TRAM_Z,
    northShopSpecs,southShopSpecs,cornerShopSpecs,signSpecs,nightWindows,acSpecs,laundrySpecs,atlas
  }=ctx;

  // 1. Instantiate all 7 reproducible Blender 5.2.6 LTS mesh factories (identical in mapExterior & viewer!)
  const tramBodyGeo=window.cyTramBody(T);
  const tramHwGeo=window.cyTramHardware(T);
  const awningGeo=window.cyMarketAwning(T);
  const umbrellaGeo=window.cyStallUmbrella(T);
  const lampGeo=window.cyMarketLamp(T);
  const basketGeo=window.cyProduceBasket(T);
  const trussGeo=window.cySignTruss(T);

  const foamWhite=mat(0xe9ecee,.84,.01);       // Iconic HK wet-market styrofoam produce boxes (發泡膠箱)
  const crateBlue=mat(0x1e66b8,.56,.06);       // Slatted plastic wet-market crates
  const crateRed=mat(0xc42c24,.56,.06);
  const crateGreen=mat(0x248248,.56,.06);
  const binOrange=mat(0xd9531e,.50,.08);       // Iconic Hong Kong orange litter bins
  const stainless=metal(0xbac2c8,.54);         // Seafood & butcher steel counters / trays
  const awningMetal=metal(0x3a4046,.32);
  const tramGlass=new T.MeshStandardMaterial({
    color:0x1b333a,roughness:0.14,metalness:0.18,transparent:true,opacity:0.46,depthWrite:false
  });
  const tailRed=mat(0xff2a1e,.22,.05,{emissive:0xe6180c,emissiveIntensity:0.95});
  const lampGreen=mat(0x24964c,.36,.08,{emissive:0x18823c,emissiveIntensity:0.45});

  // Night-only accents (toggled ONLY in viewer via setPreviewView("night"); NEVER holds Blender meshes!)
  const nightGroup=new T.Group();
  nightGroup.name="chun-yeung-st_night";
  nightGroup.visible=false;
  kit.root.add(nightGroup);

  const glowSignMats=[];
  const lampHeads=[];

  // Helper: fit canvas text cleanly inside maxW with ZERO clipping!
  function fitText(c,text,x,y,maxW,fontPx,weight="bold",family="sans-serif"){
    let px=fontPx;
    c.font=`${weight} ${px}px ${family}`;
    const m=c.measureText(text).width;
    if(m>maxW) px=Math.max(10,Math.floor(px*maxW/m));
    c.font=`${weight} ${px}px ${family}`;
    c.fillText(text,x,y);
  }

  // 2. Metre-calibrated procedural GLSL finishes (weathered North Point concrete, mosaic, tarmac & RWB striped awnings!)
  const noiseDecl=`float hkNoise(vec2 p);
  float cyGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;

  // Weathered 1960s North Point concrete, tropical rain streaks & floor-slab grime
  for(const m of [mingWall,mingTrim,pinkTong,m1Ochre,cornerCream,darkConcrete]){
    hk.shader(m,"cy-concrete",`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float grit=cyGrain(q*36.)*.14+cyGrain(q*9.)*.08;
      float streak=(.5+cyGrain(q*vec2(4.4,.34)))*.13;
      float floorLine=exp(-abs(fract((hkPos.y-.9)/3.0)-.5)*14.)*.07;
      outgoingLight*=1.+grit-streak-floorLine;
    `,{},noiseDecl);
  }
  // Small square glazed Hong Kong tenement mosaic tiles on 仁德大廈 & 港逸軒
  for(const m of [yenMint,yenBeige,yenRose,gloryPeach,towerWhite]){
    hk.shader(m,"cy-mosaic",`
      vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 p=n.y>.65?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
      vec2 tile=p/.095;
      vec2 d=min(fract(tile),1.-fract(tile));
      float grout=1.-smoothstep(.04,.11,min(d.x,d.y));
      float shade=hkNoise(floor(tile))*.10-.05;
      float rain=(.5+cyGrain(p*vec2(3.4,.32)))*.10;
      outgoingLight*=1.+shade-grout*.15-rain;
    `,{},noiseDecl);
  }
  // Weathered wet-market asphalt & brushed concrete tram roadbed
  hk.shader(tarmac,"cy-tarmac",`
    vec2 q=hkPos.xz;
    float agg=cyGrain(q*34.)*.16+cyGrain(q*2.2)*.10;
    float damp=smoothstep(.15,.55,cyGrain(q*.65))*.12;
    outgoingLight*=.96+agg-damp;
  `,{},noiseDecl);
  hk.shader(tramBed,"cy-trambed",`
    vec2 q=hkPos.xz;
    float brushed=cyGrain(vec2(q.x*16.,q.y*3.2))*.11+cyGrain(q*28.)*.08;
    float oil=exp(-pow(abs(q.x-3.58)*2.4,2.))*.09;
    outgoingLight*=.97+brushed-oil;
  `,{},noiseDecl);

  // ICONIC HONG KONG RED-WHITE-BLUE (紅白藍) STRIPED MARKET CANVAS SHADER on awningMats[0] & umbrellaMats[4]!
  for(const rwb of [awningMats[0],umbrellaMats[4]]){
    hk.shader(rwb,"cy-rwb-canvas",`
      float t=fract((hkPos.z+hkPos.x*.85)*1.85);
      vec3 col=vec3(.78,.14,.16);
      if(t>.26&&t<.44) col=vec3(.92,.93,.95);
      else if(t>=.44&&t<.74) col=vec3(.12,.32,.68);
      else if(t>=.74&&t<.90) col=vec3(.92,.93,.95);
      float lum=max(dot(outgoingLight,vec3(.299,.587,.114)),.06);
      outgoingLight=col*(lum*2.35);
    `);
  }
  // Classic Hong Kong RED-WHITE striped wet-market canvas (verified 16_terminus_2023_1.jpg & 17_terminus_2023_2.jpg!)
  hk.shader(awningMats[1],"cy-rw-canvas",`
    float s=smoothstep(-.08,.08,sin((hkPos.z+hkPos.x)*13.5));
    outgoingLight=mix(outgoingLight,mix(outgoingLight,vec3(.94,.92,.88),.76),s*.72);
  `);
  // Subtle ribbed wear on blue & ochre awnings
  hk.shader(awningMats[2],"cy-blue-canvas",`
    float s=smoothstep(-.05,.05,sin((hkPos.z+hkPos.x)*15.0));
    outgoingLight=mix(outgoingLight,outgoingLight*1.28,s*.30);
  `);
  // Subtle heritage enamel glossy sheen on Tram #120 emerald coachwork!
  hk.shader(tramGreen,"cy-tram-lacquer",`
    vec3 n=normalize(normal);
    float rim=pow(1.-abs(n.z),2.6);
    outgoingLight+=vec3(.08,.22,.16)*rim*.35;
  `);

  // ============================================================================
  // 3. HERO CENTERPIECE: CLASSIC HERITAGE HONG KONG TRAMWAYS NO. 120 (x=+3.58, z=+10.5)
  //    Mounts BOTH Blender sculpted cyTramBody & cyTramHardware + teak sashes, livery & lights!
  // ============================================================================
  {
    const tramGrp=new T.Group();
    tramGrp.position.set(TRAM_X,0,TRAM_Z);
    body.add(tramGrp);

    // Sculpted Blender 5.2.6 LTS Tram #120 Coachwork Shell (emerald racing green!)
    const tBody=new T.Mesh(tramBodyGeo,tramGreen);
    tBody.castShadow=true;tBody.receiveShadow=true;
    tramGrp.add(tBody);

    // Sculpted Blender 5.2.6 LTS Mechanical Hardware (cowcatcher fenders, 4-wheel Brill bogie on rails,
    // spring trolley base & angled trolley pole kissing overhead wire at y=5.65 m, chrome headlamp bezels!)
    const tHw=new T.Mesh(tramHwGeo,tramSteel);
    tHw.castShadow=true;tHw.receiveShadow=true;
    tramGrp.add(tHw);

    // Classic Heritage Cream Roof Cap & Mid-Deck Belt Livery ("香港電車 HONG KONG TRAMWAYS" — authentic vintage No. 120!)
    const roofCap=new T.Mesh(new T.BoxGeometry(1.74,0.12,8.16),tramCream);
    roofCap.position.set(0,4.51,0);
    tramGrp.add(roofCap);

    // Side vintage green-and-cream Hong Kong Tramways fascia strips (upper & lower waist livery panels, NO commercial ads!)
    const sideLiveryTex=hk.canvas(1024,192,(c,W,H)=>{
      c.fillStyle="#efe6cf";c.fillRect(0,0,W,H);
      c.strokeStyle="#165239";c.lineWidth=10;c.strokeRect(10,10,W-20,H-20);
      c.strokeStyle="#c49a3a";c.lineWidth=4;c.strokeRect(22,22,W-44,H-44);
      // Classic HK Tramways heritage crest roundel in center
      c.fillStyle="#165239";c.beginPath();c.arc(105,H/2,44,0,pi*2);c.fill();
      c.strokeStyle="#d9b24c";c.lineWidth=4;c.stroke();
      c.fillStyle="#f4e8c8";c.font="bold 30px serif";c.textAlign="center";c.textBaseline="middle";
      c.fillText("120",105,H/2+2);
      c.fillStyle="#124530";c.textAlign="center";
      fitText(c,"香港電車  HONG KONG TRAMWAYS",W/2+32,H*0.44,W-230,44,"bold","serif");
      c.fillStyle="#8a5a1e";
      fitText(c,"EST. 1904  ·  北角 NORTH POINT  ·  HERITAGE TRAM NO. 120",W/2+32,H*0.76,W-250,24,"bold","sans-serif");
    });
    const sideLiveryMat=new T.MeshStandardMaterial({map:sideLiveryTex,roughness:0.42,metalness:0.08});
    for(const su of [-1,1]){
      const pUp=new T.Mesh(new T.PlaneGeometry(7.20,0.56),sideLiveryMat);
      pUp.position.set(su*1.008,2.85,0);
      pUp.rotation.y=su>0?pi/2:-pi/2;
      tramGrp.add(pUp);
      // Cream mid-deck waist belt stripe
      const belt=new T.Mesh(new T.BoxGeometry(0.03,0.22,8.42),tramCream);
      belt.position.set(su*0.995,2.39,0);
      tramGrp.add(belt);
      // Subtle lower-deck gold pinstripe framing panel
      const pin=new T.Mesh(new T.BoxGeometry(0.025,0.04,6.40),tramCream);
      pin.position.set(su*0.995,1.32,0);
      tramGrp.add(pin);
    }

    // Iconic Tram #120 Varnished Teak Wooden Window Sash Frames (verified 04_tram_120_2018.jpg & 05_tram_120_2023.jpg!)
    // Side lower & upper deck teak sash bars + brass horizontal safety bars!
    for(const su of [-1,1]){
      const sx=su*0.968;
      // Upper deck 7-bay teak frame surround + mid transom bar + safety rails
      for(const yy of [3.17,3.78,4.06]){
        const bar=new T.Mesh(new T.BoxGeometry(0.05,0.042,8.20),tramTeak);
        bar.position.set(sx,yy,0);tramGrp.add(bar);
      }
      for(const pd of [-3.30,-2.20,-1.10,0,1.10,2.20,3.30]){
        const post=new T.Mesh(new T.BoxGeometry(0.055,0.92,0.055),tramTeak);
        post.position.set(sx,3.62,pd);tramGrp.add(post);
      }
      // Lower deck teak sash frames
      for(const yy of [1.41,2.00,2.23]){
        const bar=new T.Mesh(new T.BoxGeometry(0.05,0.040,6.65),tramTeak);
        bar.position.set(sx,yy,0);tramGrp.add(bar);
      }
      for(const pd of [-2.55,-1.53,-0.51,0.51,1.53,2.55]){
        const post=new T.Mesh(new T.BoxGeometry(0.055,0.84,0.055),tramTeak);
        post.position.set(sx,1.82,pd);tramGrp.add(post);
      }
      // Translucent glazed side windows (lets interior wooden benches & cabin glow show right through!)
      const gUp=new T.Mesh(new T.PlaneGeometry(8.15,0.88),tramGlass);
      gUp.position.set(su*0.945,3.62,0);gUp.rotation.y=su>0?pi/2:-pi/2;tramGrp.add(gUp);
      const gLo=new T.Mesh(new T.PlaneGeometry(6.60,0.80),tramGlass);
      gLo.position.set(su*0.945,1.82,0);gLo.rotation.y=su>0?pi/2:-pi/2;tramGrp.add(gLo);
    }

    // Front (+Z) & Rear (-Z) Iconic Tram #120 Faces:
    // Teak 3-window sashes, illuminated "120" roof box, upper corner "120", red/yellow "北角 North Point"
    // destination indicator, glowing round headlamp lens, twin ruby tail lights & white lower "120"!
    const numBoxTex=hk.canvas(256,112,(c,W,H)=>{
      c.fillStyle="#f7f4ea";c.fillRect(0,0,W,H);
      c.strokeStyle="#165239";c.lineWidth=8;c.strokeRect(4,4,W-8,H-8);
      c.fillStyle="#14181a";c.textAlign="center";c.textBaseline="middle";
      fitText(c,"120",W/2,H/2+4,W-36,76,"bold","sans-serif");
    });
    const numBoxMat=new T.MeshStandardMaterial({map:numBoxTex,emissiveMap:numBoxTex,emissive:new T.Color(0xfff6dc),emissiveIntensity:0.55,roughness:0.30});
    glowSignMats.push({m:numBoxMat,day:0.55,night:1.65});

    const destTex=hk.canvas(384,144,(c,W,H)=>{
      c.fillStyle="#18201e";c.fillRect(0,0,W,H);
      c.fillStyle="#c8241e";c.fillRect(10,10,W-20,H-20);
      c.strokeStyle="#f4d458";c.lineWidth=5;c.strokeRect(14,14,W-28,H-28);
      c.fillStyle="#fff2a6";c.textAlign="center";c.textBaseline="middle";
      fitText(c,"北 角",W/2,H*0.39,W-56,52,"bold","serif");
      c.fillStyle="#ffffff";
      fitText(c,"NORTH POINT",W/2,H*0.76,W-56,28,"bold","sans-serif");
    });
    const destMat=new T.MeshStandardMaterial({map:destTex,emissiveMap:destTex,emissive:new T.Color(0xffe8b0),emissiveIntensity:0.50,roughness:0.32});
    glowSignMats.push({m:destMat,day:0.50,night:1.55});

    const frontApronTex=hk.canvas(512,192,(c,W,H)=>{
      c.fillStyle="#efe6cf";c.fillRect(0,0,W,H);
      c.strokeStyle="#165239";c.lineWidth=10;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle="#165239";c.textAlign="center";c.textBaseline="middle";
      fitText(c,"香港電車",W/2,H*0.38,W-48,54,"bold","serif");
      c.fillStyle="#8a5a1e";
      fitText(c,"HONG KONG TRAMWAYS",W/2,H*0.76,W-48,28,"bold","sans-serif");
    });
    const frontApronMat=new T.MeshStandardMaterial({map:frontApronTex,roughness:0.42});

    const badge120Tex=hk.canvas(160,64,(c,W,H)=>{
      c.fillStyle="#165239";c.fillRect(0,0,W,H);
      c.fillStyle="#f4ecd4";c.textAlign="center";c.textBaseline="middle";
      fitText(c,"120",W/2,H/2+2,W-16,46,"bold","sans-serif");
    });
    const badge120Mat=new T.MeshStandardMaterial({map:badge120Tex,roughness:0.40});

    for(const sd of [-1,1]){
      const rotY=sd>0?0:pi;
      // Illuminated "120" roof number box face (y = 4.70 m)
      const nb=new T.Mesh(new T.PlaneGeometry(0.68,0.28),numBoxMat);
      nb.position.set(0,4.70,sd*4.115);nb.rotation.y=rotY;tramGrp.add(nb);
      // Upper-deck corner "120" plates
      for(const su of [-0.66,0.66]){
        const b1=new T.Mesh(new T.PlaneGeometry(0.28,0.12),badge120Mat);
        b1.position.set(su,4.20,sd*4.455);b1.rotation.y=rotY;tramGrp.add(b1);
      }
      // Lower bumper "120" plate
      const bLo=new T.Mesh(new T.PlaneGeometry(0.30,0.13),badge120Mat);
      bLo.position.set(0.56,0.68,sd*4.442);bLo.rotation.y=rotY;tramGrp.add(bLo);
      // Iconic "北角 NORTH POINT" illuminated destination indicator box (mid-upper waist, y = 2.86 m)
      const db=new T.Mesh(new T.PlaneGeometry(0.76,0.32),destMat);
      db.position.set(0,2.86,sd*4.465);db.rotation.y=rotY;tramGrp.add(db);
      // Cream heritage crest fascia flanking/above lower apron
      const fa=new T.Mesh(new T.PlaneGeometry(1.52,0.34),frontApronMat);
      fa.position.set(0,2.40,sd*4.462);fa.rotation.y=rotY;tramGrp.add(fa);
      // Front/rear teak window sash bars + glazed windscreens
      for(const yy of [1.41,2.04,2.23,3.17,3.78,4.06]){
        const tb=new T.Mesh(new T.BoxGeometry(1.56,0.042,0.05),tramTeak);
        tb.position.set(0,yy,sd*4.42);tramGrp.add(tb);
      }
      for(const pu of [-0.40,0.40]){
        const tp1=new T.Mesh(new T.BoxGeometry(0.055,0.84,0.055),tramTeak);
        tp1.position.set(pu,1.82,sd*4.42);tramGrp.add(tp1);
        const tp2=new T.Mesh(new T.BoxGeometry(0.055,0.92,0.055),tramTeak);
        tp2.position.set(pu,3.62,sd*4.42);tramGrp.add(tp2);
      }
      const gF1=new T.Mesh(new T.PlaneGeometry(1.54,0.80),tramGlass);
      gF1.position.set(0,1.82,sd*4.39);gF1.rotation.y=rotY;tramGrp.add(gF1);
      const gF2=new T.Mesh(new T.PlaneGeometry(1.54,0.88),tramGlass);
      gF2.position.set(0,3.62,sd*4.39);gF2.rotation.y=rotY;tramGrp.add(gF2);

      // Glowing round central headlamp lens (y = 0.94 m) & twin ruby tail lights (y = 0.76 m)
      const hl=new T.Mesh(new T.CircleGeometry(0.118,16),tramGlow);
      hl.position.set(0,0.94,sd*4.502);hl.rotation.y=rotY;tramGrp.add(hl);
      for(const su of [-0.72,0.72]){
        const tl=new T.Mesh(new T.CircleGeometry(0.036,12),tailRed);
        tl.position.set(su,0.76,sd*4.486);tl.rotation.y=rotY;tramGrp.add(tl);
      }
    }
    // Warm interior ceiling strip lights illuminating both decks through the glass!
    for(const cy of [2.36,4.24]){
      const strip=new T.Mesh(new T.BoxGeometry(0.24,0.05,6.80),tramGlow);
      strip.position.set(0,cy,0);tramGrp.add(strip);
    }
  }

  // ============================================================================
  // 4. ICONIC M1 HOTEL DAISY-FLOWER EAST FLANK MURAL & 港逸軒 中華基督教福恩堂
  //    Verified in 01_sign_cys.jpg, 04_tram_120_2018.jpg, 06_cys_2023.jpg, 18_wet_2026_03.jpg!
  // ============================================================================
  {
    // M1 Hotel (112) brown-ochre east flank wall with 4 pastel DAISY FLOWERS (yellow, blue, yellow, pink!)
    const daisyTex=hk.canvas(512,1024,(c,W,H)=>{
      c.fillStyle="#b68663";c.fillRect(0,0,W,H);
      // Subtle ceramic tile grid on brown-ochre wall
      c.strokeStyle="rgba(85,55,35,0.16)";c.lineWidth=2;
      for(let y=0;y<H;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
      for(let x=0;x<W;x+=48){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}
      // White horizontal structural bands dividing the 4 daisy-flower bays
      c.fillStyle="#e4e0d6";
      for(const fy of [0.24,0.49,0.74,0.98]) c.fillRect(0,H*fy-14,W,28);
      // Paint the iconic 4 pastel daisies vertically: top=yellow, 2nd=sky blue, 3rd=golden yellow, bottom=pink!
      const flowers=[
        {cy:H*0.12,petal:"#f0e466",core:"#e8a620"},
        {cy:H*0.365,petal:"#78c2ee",core:"#f0b828"},
        {cy:H*0.615,petal:"#f2d654",core:"#e08e24"},
        {cy:H*0.86,petal:"#f2a8be",core:"#f0c034"}
      ];
      for(const f of flowers){
        const cx=W*0.50,cy=f.cy;
        c.save();c.translate(cx,cy);
        c.fillStyle=f.petal;
        for(let p=0;p<10;p++){
          c.save();c.rotate(p*pi*2/10);
          c.beginPath();c.ellipse(0,-48,14,34,0,0,pi*2);c.fill();
          c.restore();
        }
        c.fillStyle=f.core;c.beginPath();c.arc(0,0,22,0,pi*2);c.fill();
        c.restore();
      }
    });
    const daisyMat=new T.MeshStandardMaterial({map:daisyTex,roughness:0.78,metalness:0.02});
    const dm=new T.Mesh(new T.PlaneGeometry(5.68,24.4),daisyMat);
    dm.position.set(-9.55,18.2,-15.96); // Facing +Z right toward Tong Shui Rd viewers (y=6..30 m!)
    body.add(dm);

    // 港逸軒 Glory Rise (128) 1/F wide glass bay bearing iconic red Chinese characters "中華基督教福恩堂"
    // Verified in 04_tram_120_2018.jpg & 18_wet_2026_03.jpg!
    const churchTex=hk.canvas(1024,256,(c,W,H)=>{
      c.fillStyle="#5a656a";c.fillRect(0,0,W,H);
      // Translucent warm interior backing with vertical aluminium window mullions
      const g=c.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#3c4b52");g.addColorStop(1,"#6e7b80");
      c.fillStyle=g;c.fillRect(8,8,W-16,H-16);
      c.strokeStyle="#2c3236";c.lineWidth=10;
      for(let i=1;i<8;i++){c.beginPath();c.moveTo(W*i/8,0);c.lineTo(W*i/8,H);c.stroke();}
      // Iconic bold crimson-orange Chinese calligraphy in right-to-left / 2-row window panels (18_wet_2026_03.jpg!)
      c.fillStyle="#d84220";c.strokeStyle="#fff0d0";c.lineWidth=3;
      c.textAlign="center";c.textBaseline="middle";
      const r1=["中","華","基","督","教"];
      for(let i=0;i<r1.length;i++){
        c.font="bold 76px serif";
        const xx=W*(0.10+i*0.105);
        c.fillText(r1[i],xx,H*0.33);
      }
      const r2=["福","恩","堂"];
      for(let i=0;i<r2.length;i++){
        c.font="bold 76px serif";
        const xx=W*(0.16+i*0.125);
        c.fillText(r2[i],xx,H*0.72);
      }
    });
    const churchMat=new T.MeshStandardMaterial({map:churchTex,emissiveMap:churchTex,emissive:new T.Color(0xffe8cc),emissiveIntensity:0.20,roughness:0.32,metalness:0.14});
    glowSignMats.push({m:churchMat,day:0.20,night:0.78});
    const cm=new T.Mesh(new T.PlaneGeometry(16.8,2.58),churchMat);
    cm.position.set(-6.62,6.35,11.5);
    cm.rotation.y=pi/2; // Facing +X onto Chun Yeung Street!
    body.add(cm);
  }

  // ============================================================================
  // 5. OPEN WET-MARKET SHOPFRONTS, SCULPTED AWNINGS, RED MARKET LAMPS & PRODUCE BASKETS
  // ============================================================================
  const awningTransforms=[[],[],[],[],[]]; // bucketed by awningMats index 0..4!
  const lampTransforms=[];
  const greenLampTransforms=[];
  const basketBuckets=[[],[],[],[],[]]; // 0=citrus orange, 1=leafy green, 2=crimson fruit, 3=silver seafood, 4=golden melon/pomelo!

  const dummy=new T.Object3D();
  function pushMatrix(list,pos,rotY,sx=1,sy=1,sz=1){
    dummy.position.set(pos[0],pos[1],pos[2]);
    dummy.rotation.set(0,rotY,0);
    dummy.scale.set(sx,sy,sz);
    dummy.updateMatrix();
    list.push(dummy.matrix.clone());
  }

  // Create vivid wet-market shop fascia board (verified real text with zero-clipping fitText,
  // OR clean unlettered weathered painted/corrugated transom board for unverified bays per AGENTS.md!)
  function makeFasciaMat(zh,en,bg,fg){
    const tex=hk.canvas(512,128,(c,W,H)=>{
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      if(!zh){
        // Clean unlettered painted corrugated/panelled HK shopfront transom (no invented text!)
        c.fillStyle="rgba(255,255,255,0.06)";
        for(let x=0;x<W;x+=16) c.fillRect(x,0,6,H);
        c.fillStyle="rgba(0,0,0,0.14)";
        c.fillRect(0,0,W,8);c.fillRect(0,H-10,W,10);
        c.strokeStyle="rgba(255,255,255,0.18)";c.lineWidth=4;c.strokeRect(4,4,W-8,H-8);
        return;
      }
      c.strokeStyle="rgba(255,255,255,0.32)";c.lineWidth=5;c.strokeRect(5,5,W-10,H-10);
      c.fillStyle=fg;c.textAlign="center";c.textBaseline="middle";
      fitText(c,zh,W/2,en?H*0.42:H*0.52,W-36,52,"bold","serif");
      if(en){
        c.fillStyle=fg==="#ffffff"?"#eef4ff":fg;
        fitText(c,en,W/2,H*0.80,W-44,22,"bold","sans-serif");
      }
    });
    const m=new T.MeshStandardMaterial({
      map:tex,emissiveMap:tex,emissive:new T.Color(0xffffff),emissiveIntensity:zh?0.24:0.06,roughness:zh?0.44:0.78
    });
    if(zh) glowSignMats.push({m,day:0.24,night:1.18});
    return m;
  }

  // Vivid procedural wet-market shop interior back-wall mural (shelves, fishball/noodle display, hanging meats, fruit racks!)
  function makeShopInteriorMat(kind,seed){
    const r=hk.rng(seed);
    const tex=hk.canvas(512,256,(c,W,H)=>{
      c.fillStyle=kind==="butcher"?"#381c18":(kind==="seafood"?"#1b2e3a":(kind==="grocery"?"#2c3034":"#2c251f"));
      c.fillRect(0,0,W,H);
      // Warm/bright tiled market interior wall
      c.fillStyle=kind==="butcher"?"#d8c8be":(kind==="seafood"?"#c2d6df":"#dfd6c6");
      c.fillRect(10,12,W-20,H-24);
      c.strokeStyle="rgba(0,0,0,0.12)";c.lineWidth=2;
      for(let y=12;y<H-12;y+=24){c.beginPath();c.moveTo(10,y);c.lineTo(W-10,y);c.stroke();}
      for(let x=10;x<W-10;x+=32){c.beginPath();c.moveTo(x,12);c.lineTo(x,H-12);c.stroke();}
      // Overhead fluorescent light bar
      c.fillStyle="#ffffff";c.fillRect(24,18,W-48,14);
      if(kind==="butcher"){
        // Hanging meat rails + red price cards ($24/斤, $99/3磅 inspired by 27_wet_2026_30.jpg!)
        c.fillStyle="#8a2822";c.fillRect(22,42,W-44,10);
        for(let i=0;i<7;i++){
          const mx=48+i*64;
          c.fillStyle=i%2?"#c9483e":"#e27868";
          c.beginPath();c.ellipse(mx,96,18,38,0,0,pi*2);c.fill();
        }
        c.fillStyle="#e6d238";c.fillRect(50,152,96,52);c.fillStyle="#c41a18";
        fitText(c,"$38/斤",98,178,86,28);
        c.fillStyle="#c41a18";c.fillRect(180,152,116,52);c.fillStyle="#ffe844";
        fitText(c,"新鮮豬肉",238,178,104,26);
      }else if(kind==="produce"||kind==="fruit"){
        // Tiered colorful fruit & vegetable bins (28_wet_2026_36.jpg!)
        const cols=["#ee7e1a","#36a244","#e03828","#f2c228","#6ab832","#d64a6a"];
        for(let row=0;row<3;row++){
          c.fillStyle="#6c5238";c.fillRect(20,70+row*56,W-40,10);
          for(let k=0;k<9;k++){
            c.fillStyle=cols[(row*3+k)%cols.length];
            c.beginPath();c.arc(46+k*52,60+row*56,19+r()*4,0,pi*2);c.fill();
          }
        }
      }else if(kind==="seafood"){
        // Ice beds + silver fish + bright yellow handwritten "$50 / $60" price sticks (19_wet_2026_08.jpg!)
        c.fillStyle="#dceef5";c.fillRect(20,126,W-40,104);
        for(let k=0;k<8;k++){
          c.fillStyle=k%2?"#8aa2b2":"#a6b8c4";
          c.beginPath();c.ellipse(54+k*56,168+(k%2)*22,26,10,0.18,0,pi*2);c.fill();
        }
        for(const [px,pr] of [[92,"$50"],[245,"$60"],[392,"$48"]]){
          c.fillStyle="#f4dc24";c.fillRect(px-28,92,56,36);
          c.fillStyle="#d01a16";fitText(c,pr,px,112,48,26);
        }
      }else if(kind==="noodle"){
        // Classic 雙喜粉麵廠 "歡迎光臨" transom + yellow "SHONG HEI NOODLE" + fishball/noodle display (15_market_2022_05.jpg!)
        c.fillStyle="#f4efe4";c.fillRect(110,42,292,46);
        c.strokeStyle="#9a181c";c.lineWidth=4;c.strokeRect(112,44,288,42);
        c.fillStyle="#9a181c";fitText(c,"歡 迎 光 臨",256,66,260,34,"bold","serif");
        c.fillStyle="#d4aa2a";c.fillRect(42,102,428,36);
        c.fillStyle="#1a1816";fitText(c,"特級蝦子麵 · 手打墨魚丸 · 香港製造",256,121,400,22);
        c.fillStyle="#b8bec2";c.fillRect(28,154,W-56,82);
      }else{
        // Grocery / Kai Bo / Fujian dry-goods stacked shelves & red lanterns / hanging price tags!
        for(let row=0;row<3;row++){
          c.fillStyle="#785e46";c.fillRect(22,64+row*58,W-44,8);
          for(let k=0;k<10;k++){
            c.fillStyle=["#d43228","#e8a828","#2668a8","#e8e4d8","#368a4c"][(row*4+k)%5];
            c.fillRect(30+k*45,38+row*58,34,26);
          }
        }
        if(kind==="grocery"){
          // Hanging yellow Kai Bo promo flags (20/21_wet_2026!)
          for(let k=0;k<9;k++){
            c.fillStyle="#f4dc28";c.fillRect(32+k*50,36,24,36);
          }
        }
      }
    });
    const m=new T.MeshStandardMaterial({
      map:tex,emissiveMap:tex,emissive:new T.Color(0xfff4e0),emissiveIntensity:0.36,roughness:0.50
    });
    glowSignMats.push({m,day:0.36,night:1.15});
    return m;
  }

  let shopSeed=4100;
  function populateShop(sp){
    shopSeed+=37;
    const {e,uCenter,bayW,clearW,dep,openH,gfH,name,en,bg,fg,kind,awning,side}=sp;
    // 1. Crisp shopfront fascia board (strictly inside clearW so ZERO pier clipping!)
    const fMat=makeFasciaMat(name,en,bg,fg);
    const fm=new T.Mesh(new T.PlaneGeometry(clearW-0.06,0.68),fMat);
    fm.position.set(...e.pt(uCenter,gfH-0.36,0.10));
    fm.rotation.y=e.r;
    base.add(fm);

    // 2. Recessed lit shop interior mural on back wall + ceiling fluorescent strip
    const iMat=makeShopInteriorMat(kind,shopSeed);
    const im=new T.Mesh(new T.PlaneGeometry(clearW-0.12,2.45),iMat);
    im.position.set(...e.pt(uCenter,1.48,-dep+0.08));
    im.rotation.y=e.r;
    base.add(im);
    e.panel(base,fluoroTube,uCenter,openH-0.24,-0.55,clearW-0.45,0.07,0.09);

    // 3. Recessed stall display counter (stainless steel / tiled front) + overflowing Blender produce baskets!
    const ctrY=0.44,ctrT=-0.85;
    e.panel(base,kind==="seafood"||kind==="butcher"?stainless:mingTrim,uCenter,ctrY,ctrT,clearW-0.42,0.84,1.15);
    if(kind==="produce"||kind==="fruit"||kind==="seafood"||kind==="drygoods"||kind==="grocery"){
      const nBask=Math.min(4,Math.max(2,Math.floor((clearW-0.5)/0.85)));
      for(let bi=0;bi<nBask;bi++){
        const bu=uCenter-(nBask-1)*0.42+bi*0.84;
        const bPos=e.pt(bu,0.86,ctrT+0.12);
        const bucket=kind==="seafood"?3:(kind==="fruit"?((bi+shopSeed)%2?0:2):(kind==="produce"?(bi%2?1:0):4));
        pushMatrix(basketBuckets[bucket],bPos,e.r+(bi*0.7),1.05,1.0,1.05);
      }
      // Sidewalk-edge tiered crates & styrofoam produce boxes (發泡膠箱 — 01_sign_cys.jpg & 21_wet_2026_22.jpg!)
      if(side==="N"){
        const boxPos=e.pt(uCenter-clearW*0.30,0.28,0.52);
        box(base,foamWhite,boxPos[0],boxPos[1],boxPos[2],0.56,0.34,0.42);
        const cPos=e.pt(uCenter+clearW*0.30,0.24,0.48);
        box(base,(shopSeed%2)?crateBlue:crateGreen,cPos[0],cPos[1],cPos[2],0.52,0.28,0.40);
        // Basket sitting right on top of the sidewalk produce crate!
        pushMatrix(basketBuckets[(shopSeed+1)%5],[cPos[0],cPos[1]+0.15,cPos[2]],e.r+0.4,0.92,0.92,0.92);
      }
    }

    // 4. Sculpted Blender cyMarketAwning (scissor-arm wet-market awning!)
    // On North side (仁德大廈 & 明秀大廈), awnings project dramatically from the outer half of the
    // 1/F cantilevered concrete canopy (t=+1.65 m -> reaching x~4.85 m right beside Tram #120!)
    if(awning!==undefined&&awning>=0){
      const aIdx=awning%awningMats.length;
      const aT=side==="N"?1.65:0.04;
      const aY=side==="N"?3.68:(openH+0.04);
      const aPos=e.pt(uCenter,aY,aT);
      const sx=(bayW-0.20)/4.20;
      pushMatrix(awningTransforms[aIdx],aPos,e.r,sx,1.0,side==="N"?1.02:(side==="C"?1.02:0.92));
    }

    // 5. Sculpted Blender cyMarketLamp (seated STRICTLY beneath awning underside so ZERO cord pokes through!)
    // At N d=0.60 awning underside is y=3.366 m -> mount lamp at y=3.28 m; at C d=0.81 underside is y=2.82 m -> mount y=2.72 m!
    if(side==="N"||side==="C"){
      const nLamp=(kind==="butcher"||kind==="seafood"||kind==="fruit")?3:2;
      for(let li=0;li<nLamp;li++){
        const lu=uCenter-(nLamp-1)*0.68+li*1.36;
        const lp=e.pt(lu,side==="N"?3.28:2.72,side==="N"?2.25:0.85);
        if(kind==="seafood"&&li===1) pushMatrix(greenLampTransforms,lp,e.r,1.0,1.0,1.0);
        else pushMatrix(lampTransforms,lp,e.r,1.0,1.0,1.0);
      }
    }
  }

  for(const sp of northShopSpecs) populateShop(sp);
  for(const sp of southShopSpecs) populateShop(sp);
  for(const sp of cornerShopSpecs) populateShop(sp);

  // Batch all sculpted Blender cyMarketAwning instances by fabric color (5 draw calls total!)
  for(let ai=0;ai<awningMats.length;ai++){
    const mats=awningTransforms[ai];
    if(!mats.length)continue;
    const inst=new T.InstancedMesh(awningGeo,awningMats[ai],mats.length);
    for(let i=0;i<mats.length;i++) inst.setMatrixAt(i,mats[i]);
    inst.instanceMatrix.needsUpdate=true;
    inst.castShadow=true;inst.receiveShadow=true;
    base.add(inst);
  }

  // ============================================================================
  // 6. SOUTH-CURB BUSTLING HAWKER MARKET STALLS (18 Sculpted Blender cyStallUmbrella!)
  //    Verified lining the South double-yellow curb beside the tram rails (05/06/07/09_cys!)
  // ============================================================================
  const umbBuckets=[[],[],[],[],[]];
  const stallZs=[-37.2,-33.4,-29.6,-25.6,-21.8,-18.0,-14.2,-10.4,-6.6,-2.8,1.0,4.8,8.6,12.4,16.2,20.0,23.8,27.2];
  for(let i=0;i<stallZs.length;i++){
    const sz=stallZs[i];
    const sx=-2.35+(i%2)*0.18; // Tight beside double-yellow line (x=+1.7), leaving wide clear tramway!
    const uIdx=[0,1,4,2,1,0,3,1,4,0,2,1,0,4,1,2,3,0][i%18];
    pushMatrix(umbBuckets[uIdx],[sx,0.02,sz],(i%3-1)*0.08,0.98,1.0,0.98);
    // Folding hawker stall table + stacked goods + colorful garment racks / overflowing produce baskets!
    box(base,darkSteel,sx,0.44,sz,1.55,0.06,2.10);
    for(const dx of [-0.68,0.68]){
      for(const dz of [-0.90,0.90]) tube(base,galvSteel,sx+dx,0.22,sz+dz,0.018,0.44,0.018,5);
    }
    if(i%3===0){
      // Grounded garment hanging rack with twin vertical galvanized steel uprights down to stall table!
      for(const dz of [-0.95,0.95]){
        tube(base,galvSteel,sx+0.68,1.04,sz+dz,0.018,1.22,0.018,6);
      }
      beam(base,galvSteel,[sx+0.68,1.62,sz-0.95],[sx+0.68,1.62,sz+0.95],0.018);
      for(let g=0;g<5;g++){
        const gm=[crateRed,crateBlue,umbrellaMats[1],crateGreen,awningMats[4]][(i+g)%5];
        box(base,gm,sx+0.68,1.22,sz-0.72+g*0.36,0.16,0.68,0.26);
      }
    }else{
      // Produce & houseware crates + sculpted overflowing produce baskets atop the stall table!
      for(let k=-1;k<=1;k++){
        pushMatrix(basketBuckets[(i+k+5)%5],[sx+0.15,0.48,sz+k*0.62],i*0.9+k,0.96,0.96,0.96);
      }
    }
    // Stacked white styrofoam boxes & plastic stools tucked under the stall edge (01_sign_cys.jpg!)
    if(i%2===0){
      box(base,foamWhite,sx+1.08,0.20,sz-0.45,0.52,0.38,0.44);
      box(base,foamWhite,sx+1.08,0.56,sz-0.45,0.50,0.34,0.42);
      box(base,crateBlue,sx+1.08,0.20,sz+0.42,0.48,0.32,0.38);
    }
  }
  for(let ui=0;ui<umbrellaMats.length;ui++){
    const mats=umbBuckets[ui];
    if(!mats.length)continue;
    const inst=new T.InstancedMesh(umbrellaGeo,umbrellaMats[ui],mats.length);
    for(let i=0;i<mats.length;i++) inst.setMatrixAt(i,mats[i]);
    inst.instanceMatrix.needsUpdate=true;
    inst.castShadow=true;inst.receiveShadow=true;
    base.add(inst);
  }

  // Batch all sculpted Blender cyMarketLamp instances (red & green fluted wet-market pendant lamps!)
  if(lampTransforms.length){
    const lInst=new T.InstancedMesh(lampGeo,lampRed,lampTransforms.length);
    for(let i=0;i<lampTransforms.length;i++) lInst.setMatrixAt(i,lampTransforms[i]);
    lInst.instanceMatrix.needsUpdate=true;
    base.add(lInst);
  }
  if(greenLampTransforms.length){
    const gInst=new T.InstancedMesh(lampGeo,lampGreen,greenLampTransforms.length);
    for(let i=0;i<greenLampTransforms.length;i++) gInst.setMatrixAt(i,greenLampTransforms[i]);
    gInst.instanceMatrix.needsUpdate=true;
    base.add(gInst);
  }

  // Batch all sculpted Blender cyProduceBasket instances in 5 vivid wet-market produce colors!
  const basketMats=[
    mat(0xe87b18,.62,.04),  // 0: Citrus oranges & tangerines
    mat(0x2f8c3c,.72,.02),  // 1: Fresh leafy greens (choy sum / pak choi)
    mat(0xc82a24,.56,.06),  // 2: Apples / tomatoes / dragonfruit
    mat(0x88a2b4,.36,.32),  // 3: Gleaming fresh silver seafood fish trays
    mat(0xd8a828,.64,.04),  // 4: Golden pineapples / pomelos / dried goods
  ];
  for(let bi=0;bi<basketMats.length;bi++){
    const mats=basketBuckets[bi];
    if(!mats.length)continue;
    const inst=new T.InstancedMesh(basketGeo,basketMats[bi],mats.length);
    for(let i=0;i<mats.length;i++) inst.setMatrixAt(i,mats[i]);
    inst.instanceMatrix.needsUpdate=true;
    base.add(inst);
  }

  // ============================================================================
  // 7. PROJECTING HONG KONG SIGNBOARDS ON SCULPTED BLENDER cySignTruss
  //    All real verified signs: 雙喜粉麵廠, 富麗華髮型, 真光髮型, 鈔坑同鄉會,
  //    名豐大藥房, 佳宝食品, M1 Hotel, 榮華押 (bat-and-coin pawnshop neon!)
  // ============================================================================
  const trussMatrices=[];
  for(const s of signSpecs){
    const pos=s.e.pt(s.u||0,s.y,0.02);
    const sx=1.0,sy=Math.max(0.75,s.h/1.12),sz=Math.max(0.68,(s.w+0.15)/2.20);
    pushMatrix(trussMatrices,pos,s.e.r,sx,sy,sz);

    // Structural anchoring for North-row signs cantilevered from the 1/F concrete canopy fascia (ZERO floating!):
    // Twin vertical steel stanchions down onto the 1/F canopy slab (y=4.06 m) + horizontal tie-back struts into building wall (t=-2.65 m)!
    if(s.northCanopy){
      const yTopAnc=s.y+(0.56+0.72)*sy;
      const yBotAnc=s.y-0.56*sy;
      const yMidAnc=s.y+0.56*sy;
      const stH=yTopAnc-4.02;
      for(const du of [-0.11,0,0.11]){
        const sp=s.e.pt((s.u||0)+du,4.02+stH/2,-0.01);
        tube(base,awningMetal,sp[0],sp[1],sp[2],0.026,stH,0.026,6);
      }
      for(const yy of [yBotAnc,yMidAnc,yTopAnc]){
        beam(base,awningMetal,s.e.pt((s.u||0),yy,0.0),s.e.pt((s.u||0),yy,-2.62),0.026);
      }
      // Diagonal knee-brace tying lower stanchion back onto the 1/F concrete canopy deck
      beam(base,awningMetal,s.e.pt((s.u||0),yMidAnc,-0.02),s.e.pt((s.u||0),4.18,-1.45),0.020);
    }

    // Draw crisp double-sided signboard canvas!
    const tex=hk.canvas(512,s.pawn?512:256,(c,W,H)=>{
      if(s.pawn){
        // Iconic Hong Kong Bat-and-Coin Pawnshop Sign ("榮華押" — verified 16/17_terminus_2023!)
        c.clearRect(0,0,W,H);
        // Upper bat silhouette (福鼠)
        c.fillStyle="#b81c20";c.strokeStyle="#ffe24a";c.lineWidth=14;
        c.beginPath();
        c.moveTo(W*0.50,48);
        c.quadraticCurveTo(W*0.72,38,W*0.92,118);
        c.quadraticCurveTo(W*0.76,178,W*0.64,174);
        c.lineTo(W*0.36,174);
        c.quadraticCurveTo(W*0.24,178,W*0.08,118);
        c.quadraticCurveTo(W*0.28,38,W*0.50,48);
        c.closePath();c.fill();c.stroke();
        // Lower gold-rimmed coin circle (金錢)
        c.beginPath();c.arc(W*0.50,H*0.64,158,0,pi*2);c.fill();c.stroke();
        c.strokeStyle="#2ce064";c.lineWidth=8;
        c.beginPath();c.arc(W*0.50,H*0.64,136,0,pi*2);c.stroke();
        c.fillStyle="#ffe852";c.textAlign="center";c.textBaseline="middle";
        fitText(c,"榮 華",W*0.50,118,220,56,"bold","serif");
        fitText(c,"押",W*0.50,H*0.65,200,170,"bold","serif");
      }else if(s.tiles5){
        // Iconic 5-square red/gold "雙喜粉麵廠" sign (verified 03_tram_140.jpg!)
        c.fillStyle="#241614";c.fillRect(0,0,W,H);
        const chars=[...s.title];
        const cw=(W-24)/chars.length;
        for(let i=0;i<chars.length;i++){
          c.fillStyle="#a81a1e";c.fillRect(12+i*cw+4,16,cw-8,H-32);
          c.strokeStyle="#e6bf48";c.lineWidth=5;c.strokeRect(12+i*cw+6,18,cw-12,H-36);
          c.fillStyle="#f7d654";c.textAlign="center";c.textBaseline="middle";
          fitText(c,chars[i],12+i*cw+cw/2,H/2+4,cw-22,74,"bold","serif");
        }
      }else{
        c.fillStyle=s.bg;c.fillRect(0,0,W,H);
        c.strokeStyle=s.fg;c.lineWidth=10;c.strokeRect(8,8,W-16,H-16);
        c.fillStyle=s.fg;c.textAlign="center";c.textBaseline="middle";
        fitText(c,s.title,W/2,s.sub?H*0.42:H*0.52,W-48,88,"bold","serif");
        if(s.sub){
          c.fillStyle=s.subFg||s.fg;
          fitText(c,s.sub,W/2,H*0.79,W-54,36,"bold","sans-serif");
        }
      }
    });
    const sm=new T.MeshStandardMaterial({
      map:tex,emissiveMap:tex,emissive:new T.Color(0xffffff),emissiveIntensity:s.pawn?0.58:0.32,
      transparent:Boolean(s.pawn),alphaTest:s.pawn?0.35:0,roughness:0.36
    });
    glowSignMats.push({m:sm,day:s.pawn?0.58:0.32,night:s.pawn?1.85:1.45});
    const dMid=0.18+s.w/2;
    const boxPos=s.e.pt(s.u||0,s.y,dMid);
    const signMesh=new T.Mesh(new T.BoxGeometry(0.16,s.h,s.w),s.pawn?new T.MeshBasicMaterial({visible:false}):darkSteel);
    signMesh.position.set(boxPos[0],boxPos[1],boxPos[2]);
    signMesh.rotation.y=s.e.r;
    if(!s.pawn) base.add(signMesh);
    for(const sideFace of [-1,1]){
      const p=new T.Mesh(new T.PlaneGeometry(s.w,s.h),sm);
      const fp=s.e.pt((s.u||0)+sideFace*0.088,s.y,dMid);
      p.position.set(fp[0],fp[1],fp[2]);
      p.rotation.y=s.e.r+sideFace*pi/2;
      base.add(p);
    }
    // Classic rotating red-white-blue barber pole on "富麗華髮型" (verified 09_cys_2015.jpg & 11_cys_tram.jpg!)
    if(s.barber){
      const bp=s.e.pt(0,s.y,0.22+s.w+0.12);
      tube(base,whitePaint,bp[0],bp[1],bp[2],0.075,0.68,0.075,10);
      tube(base,awningMats[0],bp[0],bp[1],bp[2],0.078,0.52,0.078,10);
      tube(base,galvSteel,bp[0],bp[1]+0.38,bp[2],0.085,0.08,0.06,10);
      tube(base,galvSteel,bp[0],bp[1]-0.38,bp[2],0.085,0.08,0.06,10);
    }
  }
  if(trussMatrices.length){
    const tInst=new T.InstancedMesh(trussGeo,awningMetal,trussMatrices.length);
    for(let i=0;i<trussMatrices.length;i++) tInst.setMatrixAt(i,trussMatrices[i]);
    tInst.instanceMatrix.needsUpdate=true;
    base.add(tInst);
  }

  // ============================================================================
  // 8. VERIFIED STREET SIGNS, TRAM TERMINUS SIGNAGE, ROAD MARKINGS & FURNITURE
  // ============================================================================
  function makeStreetSign(en,zh,numStr,w,h){
    const tex=hk.canvas(512,224,(c,W,H)=>{
      c.fillStyle="#f2f3f0";c.fillRect(0,0,W,H);
      c.strokeStyle="#1a1c1e";c.lineWidth=14;c.strokeRect(10,10,W-20,H-20);
      c.fillStyle="#141618";c.textAlign="center";c.textBaseline="middle";
      fitText(c,en,W/2,H*0.33,W-54,48,"bold","sans-serif");
      fitText(c,zh,W/2+(numStr?42:0),H*0.72,W-150,64,"bold","serif");
      if(numStr){
        c.fillStyle="#222528";c.textAlign="left";
        fitText(c,numStr,34,H*0.73,118,30,"bold","sans-serif");
      }
    });
    return new T.MeshStandardMaterial({map:tex,roughness:0.38,metalness:0.06});
  }

  // A. Iconic Double-Post Hong Kong Street Sign "Chun Yeung Street 55-113 春秧街" at NE corner (01_sign_cys.jpg!)
  // Faces +Z/-Z perpendicular to Chun Yeung St so visitors entering from Tong Shui Rd read it head-on!
  {
    const sx=6.28,sz=35.40;
    for(const dx of [-0.44,0.44]) tube(ground,galvSteel,sx+dx,1.38,sz,0.036,2.68,0.036,8);
    const sm=makeStreetSign("Chun Yeung Street","春 秧 街","55-113");
    const board=new T.Mesh(new T.BoxGeometry(1.22,0.50,0.05),darkSteel);
    board.position.set(sx,2.52,sz);ground.add(board);
    for(const s of [-1,1]){
      const p=new T.Mesh(new T.PlaneGeometry(1.20,0.48),sm);
      p.position.set(sx,2.52,sz+s*0.028);p.rotation.y=s>0?0:pi;ground.add(p);
    }
  }
  // B. Classic "Tong Shui Road 糖水道" street sign at the east Tong Shui Rd corner (25_bldg_2021_11.jpg!)
  {
    const sx=-5.15,sz=35.95;
    tube(ground,galvSteel,sx,1.45,sz,0.036,2.80,0.036,8);
    const sm=makeStreetSign("Tong Shui Road","糖 水 道","");
    const board=new T.Mesh(new T.BoxGeometry(1.12,0.46,0.05),darkSteel);
    board.position.set(sx,2.62,sz);ground.add(board);
    for(const s of [-1,1]){
      const p=new T.Mesh(new T.PlaneGeometry(1.10,0.44),sm);
      p.position.set(sx,2.62,sz+s*0.028);p.rotation.y=s>0?0:pi;ground.add(p);
    }
  }
  // C. Wall-mounted classic HK enamel street sign "春秧街 CHUN YEUNG STREET" on 明秀大廈 91E corner!
  {
    const sm=makeStreetSign("CHUN YEUNG STREET","春 秧 街","91E-113");
    const p=new T.Mesh(new T.PlaneGeometry(1.08,0.46),sm);
    p.position.set(8.02,3.45,-38.2);p.rotation.y=-pi/2;base.add(p);
  }
  // D. North Point Tram Terminus (北角總站) green-and-white HK Tramways shelter signboard + red footpath notice (17_terminus_2023_2.jpg!)
  {
    const termTex=hk.canvas(512,160,(c,W,H)=>{
      c.fillStyle="#165239";c.fillRect(0,0,W,H);
      c.strokeStyle="#ffffff";c.lineWidth=8;c.strokeRect(8,8,W-16,H-16);
      c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
      fitText(c,"北角電車總站",W/2,H*0.38,W-48,54,"bold","serif");
      c.fillStyle="#ffe878";
      fitText(c,"NORTH POINT TRAM TERMINUS",W/2,H*0.76,W-48,26,"bold","sans-serif");
    });
    const termMat=new T.MeshStandardMaterial({map:termTex,emissiveMap:termTex,emissive:new T.Color(0xffffff),emissiveIntensity:0.32,roughness:0.34});
    glowSignMats.push({m:termMat,day:0.32,night:1.35});
    const tp=new T.Mesh(new T.PlaneGeometry(3.20,0.68),termMat);
    tp.position.set(-14.6,3.18,39.145);tp.rotation.y=pi;body.add(tp);
    // Red warning plate "USE FOOTPATH ON OPPOSITE SIDE / 請用對面行人路" bolted directly onto front steel column at (-11.2, 39.42)!
    const warnTex=hk.canvas(256,128,(c,W,H)=>{
      c.fillStyle="#b81e20";c.fillRect(0,0,W,H);
      c.strokeStyle="#ffffff";c.lineWidth=6;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
      fitText(c,"USE FOOTPATH ON OPPOSITE SIDE",W/2,H*0.32,W-24,18);
      fitText(c,"請用對面行人路 →",W/2,H*0.70,W-24,28);
    });
    box(body,darkSteel,-11.12,2.10,39.42,0.05,0.48,0.94);
    const wp=new T.Mesh(new T.PlaneGeometry(0.92,0.46),new T.MeshStandardMaterial({map:warnTex,roughness:0.42}));
    wp.position.set(-11.09,2.10,39.42);wp.rotation.y=pi/2;body.add(wp);
  }
  // E. Iconic painted white carriageway road stencil "TRAM LANE 電 車" straddling Tong Shui Rd curve (17_terminus_2023_2.jpg!)
  {
    const tlTex=hk.canvas(256,512,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      c.fillStyle="rgba(235,238,236,0.88)";c.textAlign="center";c.textBaseline="middle";
      fitText(c,"TRAM",W/2,H*0.16,W-24,78,"bold","sans-serif");
      fitText(c,"LANE",W/2,H*0.35,W-24,78,"bold","sans-serif");
      fitText(c,"電",W/2,H*0.62,W-36,118,"bold","serif");
      fitText(c,"車",W/2,H*0.86,W-36,118,"bold","serif");
    });
    const tlMat=new T.MeshBasicMaterial({map:tlTex,transparent:true,opacity:0.88,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
    const tl=new T.Mesh(new T.PlaneGeometry(2.15,4.80).rotateX(-pi/2),tlMat);
    tl.position.set(-9.6,0.025,37.89);
    tl.rotation.y=pi/2;
    ground.add(tl);
  }

  // F. Galvanized Tubular Steel Pedestrian Guardrails along the Tong Shui Rd Tram Curve (16/17_terminus_2023!)
  function guardrail(x0,z0,x1,z1){
    const len=Math.hypot(x1-x0,z1-z0),n=Math.max(2,Math.round(len/1.35));
    beam(ground,galvSteel,[x0,0.98,z0],[x1,0.98,z1],0.026);
    beam(ground,galvSteel,[x0,0.52,z0],[x1,0.52,z1],0.020);
    for(let i=0;i<=n;i++){
      const t=i/n,px=x0+(x1-x0)*t,pz=z0+(z1-z0)*t;
      tube(ground,galvSteel,px,0.56,pz,0.022,0.92,0.022,6);
    }
  }
  guardrail(-6.4,36.28,-23.6,36.28);
  guardrail(5.58,28.8,5.58,35.6);

  // G. Tramway Tubular Traction Poles & Radial Pull-Off Span Wires around Tong Shui Rd 90-deg curve (24_bldg_2021_08.jpg!)
  for(const [px,pz,cx,cz] of [
    [-4.8,35.4,-1.85,34.18],
    [-10.4,36.1,-8.38,37.62],
    [-16.8,36.1,-16.8,37.89],
    [-16.8,40.4,-16.8,37.89],
    [5.85,33.8,2.20,28.65]
  ]){
    tube(body,galvSteel,px,3.65,pz,0.095,7.30,0.068,10);
    beam(body,wireSteel,[px,5.76,pz],[cx,5.66,cz],0.014);
  }
  // Iconic Hong Kong orange litter bins (verified 02_near_npr.jpg & 17_terminus_2023_2.jpg!)
  for(const [bx,bz] of [[5.95,33.6],[-8.2,39.5],[5.95,-11.5],[-5.35,20.8]]){
    tube(ground,binOrange,bx,0.56,bz,0.22,0.88,0.24,10);
    tube(ground,darkSteel,bx,0.96,bz,0.20,0.14,0.20,10);
  }

  // H. Dense Instanced Hong Kong Window AC Units & Projecting Tenement Laundry Racks (04_tram_120, 06_cys_2023!)
  if(acSpecs.length){
    const acGeo=new T.BoxGeometry(0.62,0.42,0.44);
    const acInst=new T.InstancedMesh(acGeo,acWhite,acSpecs.length);
    const acGridGeo=new T.BoxGeometry(0.54,0.34,0.04);
    const acGridInst=new T.InstancedMesh(acGridGeo,darkSteel,acSpecs.length);
    for(let i=0;i<acSpecs.length;i++){
      const a=acSpecs[i],p=a.e.pt(a.u,a.y,a.t);
      dummy.position.set(p[0],p[1],p[2]);
      dummy.rotation.set(0,a.e.r,0);
      dummy.scale.set(1,1,1);
      dummy.updateMatrix();
      acInst.setMatrixAt(i,dummy.matrix);
      const pf=a.e.pt(a.u,a.y,a.t+0.21);
      dummy.position.set(pf[0],pf[1],pf[2]);
      dummy.updateMatrix();
      acGridInst.setMatrixAt(i,dummy.matrix);
    }
    acInst.instanceMatrix.needsUpdate=true;
    acGridInst.instanceMatrix.needsUpdate=true;
    body.add(acInst);body.add(acGridInst);
  }
  // Projecting laundry poles & hanging Hong Kong laundry garments (iconic 仁德大廈 / 明秀大廈 silhouette!)
  if(laundrySpecs.length){
    const poleGeo=new T.BoxGeometry(1.0,0.032,0.032);
    const poleInst=new T.InstancedMesh(poleGeo,galvSteel,laundrySpecs.length);
    const clothGeo=new T.BoxGeometry(0.38,0.54,0.04);
    const clothMats=[mat(0xd8dfe6,.85,.01),mat(0x3a6494,.85,.01),mat(0xc84844,.85,.01),mat(0xe2d298,.85,.01)];
    const clothBuckets=[[],[],[],[]];
    for(let i=0;i<laundrySpecs.length;i++){
      const l=laundrySpecs[i],p=l.e.pt(l.u,l.y,l.t);
      dummy.position.set(p[0],p[1],p[2]);
      dummy.rotation.set(0,l.e.r,0);
      dummy.scale.set(l.w,1,1);
      dummy.updateMatrix();
      poleInst.setMatrixAt(i,dummy.matrix);
      // 1-2 colorful shirts/towels draped cleanly from the pole
      const cp=l.e.pt(l.u+((l.seed%3)-1)*0.26,l.y-0.28,l.t);
      dummy.position.set(cp[0],cp[1],cp[2]);
      dummy.scale.set(1,0.85+(l.seed%3)*0.15,1);
      dummy.updateMatrix();
      clothBuckets[l.seed%4].push(dummy.matrix.clone());
    }
    poleInst.instanceMatrix.needsUpdate=true;
    body.add(poleInst);
    for(let ci=0;ci<4;ci++){
      if(!clothBuckets[ci].length)continue;
      const inst=new T.InstancedMesh(clothGeo,clothMats[ci],clothBuckets[ci].length);
      for(let j=0;j<clothBuckets[ci].length;j++) inst.setMatrixAt(j,clothBuckets[ci][j]);
      inst.instanceMatrix.needsUpdate=true;
      body.add(inst);
    }
  }

  // I. Hong Kong Street Lamps & Soft Night-Only Ground Light Pools (NO hard geometric cones!)
  const poolTex=hk.canvas(128,128,(c,W,H)=>{
    const g=c.createRadialGradient(W/2,H/2,0,W/2,H/2,W/2);
    g.addColorStop(0,"rgba(255,204,116,0.52)");
    g.addColorStop(0.48,"rgba(255,178,92,0.18)");
    g.addColorStop(1,"rgba(255,150,60,0)");
    c.fillStyle=g;c.fillRect(0,0,W,H);
  });
  const poolMat=new T.MeshBasicMaterial({map:poolTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
  const redPoolTex=hk.canvas(128,128,(c,W,H)=>{
    const g=c.createRadialGradient(W/2,H/2,0,W/2,H/2,W/2);
    g.addColorStop(0,"rgba(255,96,64,0.44)");
    g.addColorStop(0.55,"rgba(240,68,42,0.16)");
    g.addColorStop(1,"rgba(220,40,20,0)");
    c.fillStyle=g;c.fillRect(0,0,W,H);
  });
  const redPoolMat=new T.MeshBasicMaterial({map:redPoolTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
  const poolGeo=new T.PlaneGeometry(1,1).rotateX(-pi/2);

  for(const [lx,lz,dir] of [[-5.15,-26,1],[-5.15,-4,1],[-5.15,18,1],[5.80,31,-1]]){
    tube(ground,galvSteel,lx,3.55,lz,0.072,7.10,0.048,10);
    beam(ground,galvSteel,[lx,6.95,lz],[lx+dir*1.45,7.28,lz],0.042);
    box(ground,darkSteel,lx+dir*1.55,7.25,lz,0.52,0.12,0.24);
    const bulbMat=mat(0xfff1cc,.2,0,{emissive:0xffcc66,emissiveIntensity:0.35});
    const bulb=new T.Mesh(new T.BoxGeometry(0.42,0.06,0.18),bulbMat);
    bulb.position.set(lx+dir*1.55,7.17,lz);
    ground.add(bulb);
    lampHeads.push(bulbMat);
    const pool=new T.Mesh(poolGeo,poolMat);
    pool.scale.set(7.5,1,7.5);pool.position.set(lx+dir*2.0,0.028,lz);
    nightGroup.add(pool);
  }
  // Soft warm headlamp pool cast onto the tram rails ahead of Tram #120 at night!
  {
    const tp=new T.Mesh(poolGeo,poolMat);
    tp.scale.set(3.4,1,8.5);tp.position.set(TRAM_X,0.032,TRAM_Z+7.8);
    nightGroup.add(tp);
  }
  // Warm crimson wet-market glow pools along the North market sidewalk at night!
  for(let zz=-32;zz<=32;zz+=8.0){
    const rp=new T.Mesh(poolGeo,redPoolMat);
    rp.scale.set(3.4,1,6.2);rp.position.set(6.8,0.155,zz);
    nightGroup.add(rp);
  }
  // Warm subtle lit tenement apartment windows at night (blinds-textured, never harsh pure white!)
  const nWinTex=hk.canvas(64,64,(c,W,H)=>{
    c.fillStyle="#f2cb82";c.fillRect(0,0,W,H);
    c.fillStyle="rgba(165,112,48,0.28)";
    for(let y=0;y<H;y+=8) c.fillRect(0,y,W,3);
  });
  const nightWinMat=new T.MeshBasicMaterial({map:nWinTex,transparent:true,opacity:0.78,depthWrite:false});
  for(const nw of nightWindows){
    const m=new T.Mesh(new T.PlaneGeometry(nw.w,nw.h),nightWinMat);
    m.position.set(...nw.e.pt(nw.uc,nw.yc,nw.t));
    m.rotation.y=nw.e.r;
    nightGroup.add(m);
  }

  // Subtle ambient contact shadows along sidewalk kerbs & beneath Tram #120
  hk.contact(ground,TRAM_X,0.022,TRAM_Z,2.35,9.20,0.44);
  for(let zz=-36;zz<=32;zz+=8){
    hk.contact(ground,7.6,0.145,zz,1.4,7.6,0.26);
    hk.contact(ground,-5.8,0.145,zz,1.4,7.6,0.24);
  }

  return {
    setNight(isNight){
      nightGroup.visible=!atlas&&isNight;
      lampGreen.emissiveIntensity=isNight?1.35:0.45;
      tailRed.emissiveIntensity=isNight?1.90:0.95;
      for(const s of glowSignMats) s.m.emissiveIntensity=isNight?s.night:s.day;
      for(const l of lampHeads) l.emissiveIntensity=isNight?2.40:0.35;
    }
  };
};
