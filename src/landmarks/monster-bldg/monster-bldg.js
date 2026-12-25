// 益昌大廈（怪獸大廈）· Yick Cheong Building / Monster Building Complex (1026–1056 King's Road, Quarry Bay, 1972)
// Five interconnected 19-storey E-shaped composite residential-commercial blocks:
//   Oceanic Mansion (海景樓, NW), Montane Mansion (海山樓, W arm), Fook Cheong Building (福昌樓, N spine),
//   Yick Cheong Building (益昌大廈, center arm), Yick Fat Building (益發大廈, NE curved corner & E arm).
// Local metres with heading = 2.64°:
//   -Z faces 2.64° N onto King's Road (英皇道)
//   +Z faces 182.64° S out the open mouths of both U-shaped courtyard canyons
//   +X faces 92.64° E onto Yau Man Street (祐民街)
//   -X faces 272.64° W onto Quarry Bay Street (鰂魚涌街)
// Calibrated to 2018–2024 dated photography, LandsD Z19 orthophoto, and OSM building footprints.
window.buildMonsterBuilding=detail=>{
  const kit=window.makeLandmarkParts("monster-bldg",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box,tube,beam,slab,body,base,roof,ground,done}=kit;
  const isViewer=(detail===undefined);
  const onMap=!isViewer;

  // =========================================================================
  // 1. WEATHERED 1970s HK PAINTED CONCRETE STUCCO & 3-ZONE CALIBRATED PALETTE
  // =========================================================================
  const GLSL_NOISE=`uniform mat4 hkLocal;
    float mbHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float mbVal(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(mbHash(i),mbHash(i+vec2(1.,0.)),f.x),mix(mbHash(i+vec2(0.,1.)),mbHash(i+vec2(1.,1.)),f.x),f.y);}
    float mbFbm(vec2 p){return mbVal(p)*.58+mbVal(p*2.13+vec2(7.3,11.7))*.28+mbVal(p*4.7+vec2(19.1,3.9))*.14;}`;
  const LOCAL_N="normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz)";

  // World-space weathered painted concrete stucco shader (fine pebble render, rain streaks, dampness — ZERO tile grid!)
  function applyAgedStucco(m,key,{grimeH=2.2,streak=0.34,peel=0.0,podiumBand=0.8}={}){
    if(far)return m;
    hk.shader(m,"mb-stucco-"+key,`
      vec3 ln=${LOCAL_N};
      vec3 an=abs(ln);
      vec2 wp=an.y>.65?hkPos.xz:vec2(an.x>an.z?hkPos.z:hkPos.x,hkPos.y);
      float broad=mbFbm(wp*.22);
      float fine=mbFbm(wp*3.8);
      float grit=mbHash(floor(wp*38.));
      vec2 bayCell=floor(vec2(wp.x/4.45,(wp.y-5.)/2.85));
      // Only apply per-storey bay variation above podium top (y >= 7.0 m) -> ZERO horizontal seam on podium walls (273°/228°)!
      float bayVar=mix(1.0,.94+.12*mbHash(bayCell),smoothstep(6.5,7.5,hkPos.y));
      // Heavy vertical rain & AC-condensate streaks under window sills and floor ledges
      float sillPhase=fract((wp.y-5.)/2.85);
      float underSill=1.-smoothstep(.02,.56,sillPhase);
      float streakCol=smoothstep(.42,.88,mbVal(vec2(wp.x*2.9,wp.y*.08)))*smoothstep(.28,.84,mbVal(vec2(wp.x*7.2,wp.y*.15)));
      float rain=streakCol*(.55+.80*underSill)*mbStreak;
      // Ground rising damp, podium cornice stain & top parapet weather darking
      float baseGrime=mix(.70,1.,smoothstep(0.,mbGrimeH,hkPos.y));
      float podGrime=1.-.16*mbPodBand*exp(-abs(hkPos.y-6.95)*1.5)*smoothstep(.35,.85,mbVal(vec2(wp.x*1.9,hkPos.y*.3)));
      float topGrime=1.-.20*smoothstep(54.0,57.5,hkPos.y)*smoothstep(.28,.82,mbVal(vec2(wp.x*1.6,hkPos.y*.22)));
      float slabLine=an.y<.5?smoothstep(.045,0.,abs(fract((wp.y-5.)/2.85)-.02))*step(4.8,hkPos.y)*.14:0.;
      float k=(.88+.16*broad+.08*(fine-.5)+.05*(grit-.5))*bayVar*baseGrime*podGrime*topGrime*(1.-rain-slabLine);
      vec3 stainTint=mix(vec3(1.),vec3(.86,.82,.76),clamp(rain*2.2+(1.-baseGrime)*.75,0.,.78));
      outgoingLight*=k*stainTint;
      if(mbPeel>.001){
        float pMask=smoothstep(1.-mbPeel,1.-mbPeel*.32,mbFbm(wp*.85+vec2(4.2,9.1)))*smoothstep(.42,.76,mbVal(wp*3.4));
        float lum=dot(outgoingLight,vec3(.3,.55,.15));
        outgoingLight=mix(outgoingLight,vec3(lum*1.10+.13,lum*1.07+.12,lum*1.02+.10),pMask*.65);
      }
    `,{mbGrimeH:{value:grimeH},mbStreak:{value:streak},mbPeel:{value:peel},mbPodBand:{value:podiumBand}},
    GLSL_NOISE+"uniform float mbGrimeH,mbStreak,mbPeel,mbPodBand;");
    return m;
  }

  // Procedural 256x256 weathered painted concrete stucco spandrel texture (NO tile grid!)
  function makeBaySpandrelMat(hex,seed,{peel=0.0,streak=0.48,rough=0.91}={}){
    const r=hk.rng(seed);
    const map=hk.canvas(256,256,(c,W,H)=>{
      c.fillStyle=hex; c.fillRect(0,0,W,H);
      // 1. Fine roughcast stucco plaster grit & subtle tonal mottling
      for(let i=0;i<900;i++){
        const x=r()*W,y=r()*H,rw=2+r()*16,rh=2+r()*12;
        c.fillStyle=r()<.48?`rgba(255,249,240,${(.025+r()*.045).toFixed(3)})`:`rgba(36,30,24,${(.035+r()*.065).toFixed(3)})`;
        c.fillRect(x,y,rw,rh);
      }
      // 2. Dark underside shadow right below window sill & horizontal slab drip line
      const topG=c.createLinearGradient(0,0,0,H*0.30);
      topG.addColorStop(0,`rgba(26,22,18,${(0.32*streak+0.14).toFixed(2)})`);
      topG.addColorStop(1,"rgba(26,22,18,0)");
      c.fillStyle=topG; c.fillRect(0,0,W,H*0.30);
      c.fillStyle="rgba(30,27,23,0.20)"; c.fillRect(0,Math.round(H*0.76),W,3);
      // 3. Heavy vertical rainwater & rust-tinted AC condensate streaks
      const nStreaks=26+Math.floor(r()*16);
      for(let i=0;i<nStreaks;i++){
        const sx=r()*W, sw=2+r()*9, sh=H*(0.28+r()*0.70);
        const isRust=r()<0.25;
        const g=c.createLinearGradient(0,0,0,sh);
        const col=isRust?"86,48,30":"30,28,24";
        g.addColorStop(0,`rgba(${col},${((0.18+r()*0.28)*streak).toFixed(3)})`);
        g.addColorStop(0.55,`rgba(${col},${((0.08+r()*0.15)*streak).toFixed(3)})`);
        g.addColorStop(1,`rgba(${col},0)`);
        c.fillStyle=g; c.fillRect(sx,0,sw,sh);
      }
      // Concentrated dark AC drip under right-hand sill corner
      const acG=c.createLinearGradient(0,0,0,H*0.88);
      acG.addColorStop(0,"rgba(52,38,26,0.38)"); acG.addColorStop(0.55,"rgba(42,34,26,0.16)"); acG.addColorStop(1,"rgba(42,34,26,0)");
      c.fillStyle=acG; c.fillRect(W*0.70,0,W*0.20,H*0.88);
      // 4. Aged flaking/peeling paint revealing pale raw cement underneath
      if(peel>0){
        const nPeel=Math.floor(18*peel);
        for(let i=0;i<nPeel;i++){
          const px=r()*W, py=H*(0.12+r()*0.78), pw=7+r()*28, ph=5+r()*18;
          c.fillStyle=`rgba(178,173,164,${(0.36+r()*0.40).toFixed(2)})`;
          c.fillRect(px,py,pw,ph);
          c.fillStyle="rgba(42,38,34,0.20)"; c.fillRect(px,py+ph,pw,2);
        }
      }
      const botG=c.createLinearGradient(0,H*0.82,0,H);
      botG.addColorStop(0,"rgba(22,20,18,0)"); botG.addColorStop(1,"rgba(22,20,18,0.28)");
      c.fillStyle=botG; c.fillRect(0,H*0.82,W,H*0.18);
    });
    map.wrapT=T.RepeatWrapping;
    const m=new T.MeshStandardMaterial({color:0xffffff,map,roughness:rough,metalness:0.02});
    hk.weathered(m,2.6,4.0);
    return m;
  }

  // Structural tower & podium painted concrete stucco materials (calibrated warm chalky white / warm beige-grey!)
  const kingStucco=applyAgedStucco(mat(0xdad5cb,.90,.02),"kstucco",{grimeH:2.4,streak:0.36});      // Chalky warm off-white King's Rd concrete (09/10, 2022)
  const fookStucco=applyAgedStucco(mat(0xd5cbc0,.91,.02),"fstucco",{grimeH:2.4,streak:0.36});      // Faint dusty ivory-cream Fook Cheong (05/10)
  const montaneStucco=applyAgedStucco(mat(0xc4bab0,.91,.02),"mstucco",{grimeH:2.6,streak:0.38});   // Warm beige-grey Montane concrete (02, 2024; 11/12)
  const ycStucco=applyAgedStucco(mat(0xc8c0b4,.91,.02),"ycstucco",{grimeH:2.6,streak:0.38});       // Weathered Yick Cheong warm plaster
  // Sharp high-res fine-grain roughcast HK concrete stucco + bumpMap for close-up podium side walls (273°/228°/138°, ZERO blur!)
  const podStuccoTex=hk.canvas(512,512,(c,W,H)=>{
    c.fillStyle="#92908a"; c.fillRect(0,0,W,H);
    const r=hk.rng(273228);
    // Crisp high-contrast roughcast cement aggregate speckle & trowel micro-grain
    for(let i=0;i<26000;i++){
      const pick=r();
      const v=pick<0.45?92+Math.floor(r()*42):152+Math.floor(r()*52);
      c.fillStyle=`rgba(${v},${v-1},${v-4},0.62)`;
      c.fillRect(r()*W,r()*H,1.5+r()*2.5,1.5+r()*2.5);
    }
    // Crisp concrete formwork joint grooves & recessed tie-rod dimples (every 1.0 m)
    c.strokeStyle="rgba(46,44,40,0.42)"; c.lineWidth=2;
    for(let y=256;y<H;y+=256){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); }
    for(let x=256;x<W;x+=256){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,H); c.stroke(); }
    c.fillStyle="rgba(38,36,32,0.58)";
    for(let y=128;y<H;y+=256) for(let x=128;x<W;x+=256){ c.beginPath(); c.arc(x,y,3.5,0,Math.PI*2); c.fill(); }
    // Subtle aged rainwater drip streaks & hairline plaster crack
    for(let i=0;i<50;i++){
      const sx=r()*W, sw=2+r()*8, sh=90+r()*360;
      const g=c.createLinearGradient(0,0,0,sh);
      g.addColorStop(0,"rgba(32,30,26,0.28)"); g.addColorStop(1,"rgba(32,30,26,0)");
      c.fillStyle=g; c.fillRect(sx,r()*140,sw,sh);
    }
  });
  podStuccoTex.wrapT=T.RepeatWrapping; podStuccoTex.repeat.set(0.5,0.5);
  const podiumStucco=applyAgedStucco(new T.MeshStandardMaterial({
    color:0xffffff,map:podStuccoTex,bumpMap:podStuccoTex,bumpScale:0.055,roughness:0.93,metalness:0.02
  }),"podst",{grimeH:1.6,streak:0.34,podiumBand:0.9});
  const concreteSlab=applyAgedStucco(mat(0x9a968e,.92,.02),"slab",{grimeH:1.5,streak:0.34});
  const darkConcrete=applyAgedStucco(mat(0x5b5d5f,.93,.02),"dconc",{grimeH:1.8,streak:0.30});
  const parapetCol=applyAgedStucco(mat(0xcac5bc,.90,.02),"para",{grimeH:1.4,streak:0.38});
  const kingWhite=applyAgedStucco(mat(0xe0dbd2,.84,.04),"kingw",{grimeH:1.6,streak:0.24});

  // East Pavilion (東匯坊) warm cream-white satin aluminum cladding with FAINT hairline panel joints (NO heavy black grid!)
  const eastPanelMap=hk.canvas(256,256,(c,W,H)=>{
    c.fillStyle="#ebe6dc"; c.fillRect(0,0,W,H);
    const r=hk.rng(202207);
    for(let row=0;row<4;row++) for(let col=0;col<2;col++){
      const v=Math.round(231+r()*6);
      c.fillStyle=`rgb(${v},${v-3},${v-9})`;
      c.fillRect(col*128+1,row*64+1,126,62);
    }
    // Hairline subtle warm-grey composite panel seams matching 06_kings_rd_2020 & 09_yc_yf_2022_1
    c.fillStyle="rgba(148,142,132,0.42)";
    for(let y=0;y<H;y+=64) c.fillRect(0,y,W,1.5);
    for(let x=0;x<W;x+=128) c.fillRect(x,0,1.5,H);
    const g=c.createLinearGradient(0,0,0,28);
    g.addColorStop(0,"rgba(90,84,74,0.08)"); g.addColorStop(1,"rgba(90,84,74,0)");
    c.fillStyle=g; c.fillRect(0,0,W,28);
  });
  eastPanelMap.wrapT=T.RepeatWrapping;
  const eastPanelMat=new T.MeshStandardMaterial({color:0xffffff,map:eastPanelMap,roughness:0.36,metalness:0.14});
  hk.satin(eastPanelMat,0.12);
  const eastTrimMat=metal(0xc8c2b6,.18); // Subtle cream-aluminium drip flashing (replaces harsh black bars!)

  // Weathered patchwork rooftop materials
  const roofBase=mat(0x6d6a64,.94,.01); hk.masonry(roofBase,2.4,2.4,1);
  const roofPatchA=mat(0x847d72,.94,.01); hk.weathered(roofPatchA,0.6,2.8);
  const roofPatchB=mat(0x5e6562,.94,.01); hk.weathered(roofPatchB,0.6,2.6);
  const roofRust=mat(0x785e50,.93,.02); hk.weathered(roofRust,0.6,2.4);
  const roofMint=mat(0x829992,.91,.02); hk.weathered(roofMint,0.6,2.5);

  // 3-ZONE CALIBRATED BAY-SPANDREL MATERIALS (fine stucco + rain streaks + peeling paint, ZERO tile grid!)
  // Zone 1 — King's Road & exterior flanks (chalky warm off-white painted concrete, 09/10 2022!)
  const bayKingWhite=makeBaySpandrelMat("#dbd6cc",201,{peel:0.25,streak:0.62,rough:0.91});
  const bayKingIvory=makeBaySpandrelMat("#d4cdc1",202,{peel:0.25,streak:0.65,rough:0.92});
  const bayFookWarm =makeBaySpandrelMat("#d3c7bc",203,{peel:0.25,streak:0.64,rough:0.92});
  // Zone 2 — Yick Cheong / Yick Fat East Courtyard (desaturated sun-faded 2024 colors, 01_courtyard_2024!)
  const bayRed  =makeBaySpandrelMat("#893e3c",101,{peel:1.05,streak:0.68,rough:0.90}); // Muted dusty brick-red with peeling concrete!
  const bayOchre=makeBaySpandrelMat("#b6a064",102,{peel:0.45,streak:0.62,rough:0.91}); // Dusty aged mustard-ochre
  const bayPeach=makeBaySpandrelMat("#b69486",103,{peel:0.40,streak:0.60,rough:0.91}); // Faded dusty rose-peach
  const bayMint =makeBaySpandrelMat("#94a69a",104,{peel:0.45,streak:0.60,rough:0.91}); // Weathered muted sage-grey
  const bayBlue =makeBaySpandrelMat("#8e9fa9",105,{peel:0.50,streak:0.62,rough:0.91}); // Faded dusty blue-grey
  const bayBeige=makeBaySpandrelMat("#bab09e",106,{peel:0.35,streak:0.62,rough:0.92}); // Stained warm cement-beige
  const bayCream=makeBaySpandrelMat("#c3bbb0",108,{peel:0.35,streak:0.66,rough:0.92}); // Grimy courtyard off-white
  // Zone 3 — Montane / Oceanic West Courtyard (UNIFIED warm beige-grey / pale dusty cream concrete, 02_montane_courtyard_2024 & 11/12!)
  const bayMontA=makeBaySpandrelMat("#c5bbb0",301,{peel:0.35,streak:0.66,rough:0.92});
  const bayMontB=makeBaySpandrelMat("#bcb2a6",302,{peel:0.40,streak:0.68,rough:0.92});
  const bayMontC=makeBaySpandrelMat("#cac1b6",303,{peel:0.30,streak:0.62,rough:0.91});
  const bayMontD=makeBaySpandrelMat("#b2aaa0",304,{peel:0.40,streak:0.68,rough:0.92});
  const bayMontSlate=makeBaySpandrelMat("#a5aeb0",305,{peel:0.45,streak:0.66,rough:0.92}); // Subtle weathered grey-slate accent in 02_montane_2024

  // Iconic 2020 East Courtyard vent shaft: HEAVILY peeling pale mint-green paint exposing raw grey concrete,
  // dark emerald undercoat flakes, cap-rim rain streaks & damp moss at base (exact match to 04_podium_2020.jpg!)
  const ventMint=mat(0x9cb4a6,.95,.01);
  if(!far){
    hk.shader(ventMint,"mb-vent-mint-2020-v2",`
      vec3 ln=${LOCAL_N};
      vec2 wp=abs(ln.y)>.6?hkPos.xz:vec2(abs(ln.x)>abs(ln.z)?hkPos.z:hkPos.x,hkPos.y);
      float n1=mbFbm(wp*1.5), n2=mbFbm(wp*4.8), fine=mbHash(floor(wp*42.));
      float relY=hkPos.y-1.25;
      // Heavy dark dirty rainwater streaks dripping down right underneath overhanging cap lip (04_podium_2020.jpg!)
      float dripCols=smoothstep(.28,.82,mbVal(vec2(wp.x*6.2,relY*.5)))*smoothstep(.42,.88,mbVal(vec2(wp.x*14.0,relY*1.1)));
      float rimDrip=dripCols*smoothstep(.35,1.22,relY)*step(relY,1.27)*.62;
      // Heavy peeling/flaking mint paint along lower 0..0.75 m & vertical corners exposing dark-green undercoat & raw grey concrete!
      float lowZone=1.-smoothstep(.10,.82,relY);
      float peelRaw=smoothstep(.34,.62,mbFbm(wp*2.6+vec2(3.1,8.7)))*(lowZone*.92+.24);
      float peelEmerald=smoothstep(.44,.68,mbFbm(wp*3.8+vec2(7.4,1.9)))*lowZone;
      float baseMoss=smoothstep(.38,.74,mbVal(wp*4.5))*(1.-smoothstep(0.,.34,relY));
      // Weathered dusty-grey mottled concrete patina across the gently pitched hipped concrete cap roof
      float topWear=smoothstep(.42,.88,ln.y);
      vec3 col=outgoingLight;
      // Raw weathered cement patches where mint paint has flaked off
      col=mix(col,col*vec3(.78,.73,.72)*(.82+.32*n2),peelRaw*.85);
      // Dark forest-emerald older paint layer peeking through near lower edges (prominent in 04_podium_2020.jpg left corner!)
      col=mix(col,vec3(.045,.13,.075)*(.75+.45*n2),peelEmerald*.82);
      // Dark olive-black rising damp & moss along ground skirt
      col=mix(col,vec3(.04,.05,.035),baseMoss*.68);
      // Dirty mottled concrete cap top with dark water blotches
      col=mix(col,vec3(.24,.26,.24)*(.68+.55*n1)*(1.-.32*smoothstep(.48,.82,n2)),topWear*.72);
      // Grit, water drips & bottom contact shadow
      float k=(.84+.24*n1+.08*(fine-.5))*(1.-rimDrip)*mix(.58,1.,smoothstep(0.,.36,relY));
      outgoingLight=col*k;
    `,{},GLSL_NOISE);
  }

  // Weathered semi-transparent corrugated blue-green/emerald courtyard awnings on dark aged-steel pipes (03/04/15!)
  function makeAwningMat(hex,key){
    const m=mat(hex,.74,.06,{transparent:true,opacity:0.90});
    if(!far){
      hk.shader(m,"mb-awn2-"+key,`
        vec3 ln=${LOCAL_N};
        float relY=hkPos.y-1.25;
        vec2 wp=vec2(hkPos.x+hkPos.z,hkPos.y);
        float runoff=mbFbm(vec2(hkPos.x*0.55,hkPos.z*4.2));
        float grime=mbVal(vec2(hkPos.x*1.2,hkPos.z*8.5));
        float rib=sin(hkPos.z*18.)*.5+.5;
        // Below 2.66 m above courtyard deck = dark weathered aged-steel stanchion pipes & braces (linear sRGB -> dark steel!)
        float isPost=1.-smoothstep(2.60,2.70,relY);
        float underDark=mix(1.,.66,smoothstep(-.15,-.75,ln.y));
        vec3 canopy=outgoingLight*(.74+.28*runoff+.08*rib)*(1.-.26*smoothstep(.42,.88,grime))*underDark;
        canopy=mix(canopy,vec3(.36,.42,.38),smoothstep(.60,.90,runoff)*smoothstep(.35,.85,ln.y)*.22);
        vec3 agedPipe=vec3(.036,.042,.046)*(.78+.36*mbHash(floor(wp*20.)));
        outgoingLight=mix(canopy,agedPipe,isPost);
      `,{},GLSL_NOISE);
    }
    return m;
  }
  const awningTeal=makeAwningMat(0x3a828a,"teal");     // Weathered dusty cyan-blue corrugated plastic awning (04_podium_2020!)
  const awningGreen=makeAwningMat(0x2c6b54,"green");   // Weathered dark emerald-green tarpaulin awning (03_podium_2018!)

  const aluFrame=metal(0xaeb4ba,.22);
  const darkMetal=metal(0x363b40,.28);
  const rustMetal=mat(0x6d574a,.80,.20); hk.weathered(rustMetal,1.5,1.8);
  const steelPipe=metal(0x889098,.26);
  const eastRedSign=mat(0x5c1a1a,.42,.18); // Deep maroon-brown sculpted 3D calligraphy (06_kings_rd_2020 & 09_yc_yf_2022_1!)

  // Irregular weathered dusty-grey & faded-green corrugated bay rain eaves (NEVER pitch black on shaded undersides!)
  function makeEaveMat(baseHex,seed){
    const r=hk.rng(seed);
    const tex=hk.canvas(256,128,(c,W,H)=>{
      c.fillStyle=baseHex; c.fillRect(0,0,W,H);
      for(let x=0;x<W;x+=12){
        c.fillStyle="rgba(225,228,224,0.18)"; c.fillRect(x,0,4,H);
        c.fillStyle="rgba(34,36,34,0.22)"; c.fillRect(x+6,0,5,H);
      }
      for(let i=0;i<65;i++){
        c.fillStyle=r()<.48?`rgba(116,72,48,${(.12+r()*.22).toFixed(2)})`:`rgba(48,46,44,${(.10+r()*.18).toFixed(2)})`;
        c.fillRect(r()*W,r()*H,8+r()*28,6+r()*22);
      }
    });
    const m=new T.MeshStandardMaterial({color:0xffffff,map:tex,roughness:0.78,metalness:0.18});
    hk.weathered(m,1.0,2.4);
    return m;
  }
  const canopyMetal=makeEaveMat("#827e78",7711);     // Weathered rusty-grey galvanized eave
  const canopyGreen=makeEaveMat("#5a6c60",7722);     // Faded dusty-green corrugated eave
  const canopyBlue =makeEaveMat("#5a6b78",7733);     // Faded dusty-blue weathered eave
  const canopyRust =makeEaveMat("#6d5244",7744);     // Heavily rusted corrugated eave

  // 3 distinct Hong Kong AC finishes: aged yellowed window AC, newer white split condenser, rusty old unit!
  function makeACSet(frontBg,sideBg,stainCol,isSplit,seed){
    const r=hk.rng(seed);
    const fTex=hk.canvas(256,192,(c,W,H)=>{
      c.fillStyle=frontBg; c.fillRect(0,0,W,H);
      const g=c.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"rgba(78,70,58,0.14)"); g.addColorStop(0.72,"rgba(0,0,0,0)"); g.addColorStop(1,stainCol);
      c.fillStyle=g; c.fillRect(0,0,W,H);
      c.strokeStyle="#706b60"; c.lineWidth=6; c.strokeRect(3,3,W-6,H-6);
      const fx=isSplit?W*0.36:W*0.33, fr=isSplit?H*0.35:H*0.28;
      c.fillStyle="#2e3236"; c.beginPath(); c.arc(fx,H*0.50,fr,0,Math.PI*2); c.fill();
      c.strokeStyle="#908c80"; c.lineWidth=4; c.stroke();
      c.strokeStyle=isSplit?"#c8c8c4":"#787872"; c.lineWidth=isSplit?2.5:3;
      for(let y=H*0.16;y<=H*0.84;y+=9){ c.beginPath(); c.moveTo(fx-fr,y); c.lineTo(fx+fr,y); c.stroke(); }
      if(isSplit){
        c.fillStyle="#c82824"; c.fillRect(W*0.74,H*0.14,24,10); // Tiny brand badge on white split condenser (22_yauman!)
        c.fillStyle="#a8a69e"; c.fillRect(W*0.72,H*0.32,W*0.20,H*0.50);
      }else{
        c.fillStyle="#4c4f52"; c.fillRect(W*0.61,H*0.18,W*0.30,H*0.64);
        c.fillStyle="#b8b2a2";
        for(let y=H*0.20;y<H*0.80;y+=8) c.fillRect(W*0.62,y,W*0.28,4);
      }
      c.fillStyle="#664b38"; c.fillRect(0,H-8,W,8);
    });
    const sTex=hk.canvas(128,128,(c,W,H)=>{
      c.fillStyle=sideBg; c.fillRect(0,0,W,H);
      for(let i=0;i<120;i++){
        c.fillStyle=r()<.42?`rgba(102,64,38,${(.05+r()*.12).toFixed(2)})`:`rgba(44,40,34,${(.04+r()*.09).toFixed(2)})`;
        c.fillRect(r()*W,r()*H,4+r()*16,4+r()*16);
      }
      c.strokeStyle="#726d62"; c.lineWidth=4; c.strokeRect(2,2,W-4,H-4);
      c.fillStyle="rgba(52,52,50,0.40)";
      for(let y=28;y<96;y+=10) c.fillRect(22,y,W-44,3);
    });
    const fM=new T.MeshStandardMaterial({color:0xffffff,map:fTex,roughness:isSplit?0.58:0.72,metalness:0.14});
    const sM=new T.MeshStandardMaterial({color:0xffffff,map:sTex,roughness:isSplit?0.62:0.76,metalness:0.16});
    return far?sM:[sM,sM,sM,sM,fM,sM];
  }
  const acBoxMat  =makeACSet("#cbc4b2","#c0b9a8","rgba(96,58,34,0.34)",false,7290); // Aged yellowed window AC
  const acWhiteMat=makeACSet("#e8e6e0","#dddad2","rgba(76,72,64,0.18)",true, 7291); // Newer white split condenser (09/10/20/22!)
  const acRustMat =makeACSet("#9e9484","#908576","rgba(104,54,28,0.48)",false,7292); // Heavily rusted old AC
  const acChoices=[acBoxMat,acBoxMat,acWhiteMat,acWhiteMat,acRustMat];

  // Courtyard paving: 0.24 m x 0.24 m GRIMY dark-grout weathered old HK cement tiles (03_podium_2018 & 04_podium_2020!)
  const deckTile=mat(0x5c5c56,.95,.01);
  if(!far){
    hk.shader(deckTile,"mb-deck-tile-24-v2",`
      vec2 wp=hkPos.xz;
      vec2 q=wp/0.24;
      vec2 d=min(fract(q),1.-fract(q))*0.24;
      float grout=1.-smoothstep(0.,.014,min(d.x,d.y));
      float perTile=.78+.34*mbHash(floor(q));
      float damp=mbFbm(wp*.24);
      float oilPatch=smoothstep(.42,.80,mbFbm(wp*.55+vec2(4.1,2.7)));
      float grit=mbHash(floor(wp*36.));
      float crack=1.-smoothstep(0.,.028,abs(sin(wp.x*.48+mbVal(wp*.55)*3.1)+cos(wp.y*.22)*.6));
      float k=perTile*(.74+.32*damp+.08*(grit-.5))*(1.-.56*grout)*(1.-.36*oilPatch)*(1.-.34*crack*step(.38,mbVal(wp*.20)));
      outgoingLight*=k*mix(vec3(1.),vec3(.76,.73,.65),oilPatch*.78);
    `,{},GLSL_NOISE);
  }

  // Smooth outer edge-feathering helper (fades road & sidewalk softly into dark map / studio void — ZERO hard-cut rectangle!)
  const EDGE_FADE_FN=`
    float mbEdgeFade(vec2 p){
      // North boundary follows curved King's Road + 2.5 m fade skirt
      float zRoad=(p.x<10.0)?(-44.2+(p.x-10.0)*0.305):(-44.2+(p.x-10.0)*0.118);
      float fN=smoothstep(zRoad-3.2,zRoad-8.2,p.y);
      // West boundary follows Oceanic/Montane west flank
      float xWest=mix(-45.2,-57.2,smoothstep(-10.0,-34.0,p.y));
      float fW=smoothstep(xWest-1.2,xWest-6.8,p.x);
      // East boundary sits past opposite Yau Man St footway & trees
      float fE=smoothstep(65.5,71.2,p.x);
      // South boundary sits past south podium gables
      float fS=smoothstep(56.2,62.2,p.y);
      // Softly feather west & east ends of King's Road carriageway
      float fKW=smoothstep(-54.0,-61.5,p.x)*step(p.y,-34.0);
      float fKE=smoothstep(63.5,70.5,p.x)*step(p.y,-26.0);
      return 1.0-(1.0-fN)*(1.0-fW)*(1.0-fE)*(1.0-fS)*(1.0-fKW)*(1.0-fKE);
    }`;
  const EDGE_APPLY_COLOR=onMap
    ?`float ef=mbEdgeFade(hkPos.xz); outgoingLight=mix(outgoingLight,vec3(0.014,0.028,0.038),ef*0.88); diffuseColor.a*=(1.0-ef);`
    :`float ef=mbEdgeFade(hkPos.xz); diffuseColor.a*=(1.0-ef);`;
  const applyEdgeFade=(m,key)=>{
    m.transparent=true; m.depthWrite=true;
    hk.shader(m,"mb-fade-"+key+(onMap?"-m":"-v"),EDGE_APPLY_COLOR,{},GLSL_NOISE+EDGE_FADE_FN);
    return m;
  };

  // Weathered REDDISH-BROWN Hong Kong interlocking brick paving (19_yauman_2024_03 & 20_yauman_2024_04 — 紅褐色行人路磚!)
  // Includes per-brick terracotta/rose-brown tonal variation, dark mortar joints, grease/damp stains, concrete repair patches & outer edge fade!
  const sidewalkMat=mat(0x9a6a5e,.93,.01,{transparent:true,depthWrite:true});
  hk.shader(sidewalkMat,"mb-hk-redbrick"+(onMap?"-m":"-v")+(far?"-f":"-c"),`
    vec2 wp=hkPos.xz;
    float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    vec2 sz=vec2(.21,.105);
    vec2 q=wp/sz;
    q.x+=mod(floor(q.y),2.)*.5;
    vec2 id=floor(q), f=fract(q), d=min(f,1.-f)*sz;
    float fw=max(length(fwidth(wp))*.7,1e-4);
    float joint=(1.-smoothstep(.003,.007+fw,min(d.x,d.y)))*min(1.,.020/(fw+.004));
    // Authentic weathered Hong Kong terracotta / reddish-brown paving brick palette (linear RGB calibrated to R12S_03 & R12S_04!)
    float h=mbHash(id), h2=mbHash(id+19.3);
    vec3 brick=mix(vec3(.215,.108,.088),vec3(.138,.076,.066),h)*(.90+.20*h2);
    // Occasional pale warm-grey utility trench concrete patch (exact patch visible in R12S_04!)
    vec2 patchId=floor(wp/vec2(3.6,2.8));
    float isPatch=step(.88,mbHash(patchId+7.1));
    brick=mix(brick,vec3(.155,.152,.146)*(.88+.22*mbVal(wp*2.5)),isPatch*.82);
    // Pedestrian grease grime, damp gutter darkening near Yau Man St kerb (x~59) & King's Rd kerb, chewing-gum specks
    float grime=mbFbm(wp*.34);
    float oil=smoothstep(.52,.86,mbFbm(wp*.75+vec2(4.3,8.1)));
    float gutter=exp(-abs(wp.x-59.1)*1.4)*.32;
    brick*=(.80+.34*grime)*(1.-.30*oil)*(1.-gutter);
    brick=mix(brick,vec3(.042,.038,.035),joint*.72);
    brick*=1.-.38*step(.984,mbHash(floor(wp*6.5)))*(1.-smoothstep(.018,.040,length(fract(wp*6.5)-.5)/6.5));
    outgoingLight=brick*lum0;
    ${EDGE_APPLY_COLOR}
  `,{},GLSL_NOISE+EDGE_FADE_FN);

  // Textured Hong Kong asphalt carriageway with worn tyre tracks, aggregate & smooth outer edge fade!
  const roadTex=hk.canvas(512,512,(c,W,H)=>{
    c.fillStyle="#3e4247"; c.fillRect(0,0,W,H);
    const r=hk.rng(102601);
    for(let i=0;i<4400;i++){
      const v=48+Math.floor(r()*34);
      c.fillStyle=`rgb(${v},${v+2},${v+5})`;
      c.fillRect(r()*W,r()*H,2+r()*3,2+r()*3);
    }
    for(const ty of [0.16,0.32,0.68,0.84]){
      const g=c.createLinearGradient(0,H*(ty-0.06),0,H*(ty+0.06));
      g.addColorStop(0,"rgba(96,100,104,0)"); g.addColorStop(0.5,"rgba(104,108,112,0.18)"); g.addColorStop(1,"rgba(96,100,104,0)");
      c.fillStyle=g; c.fillRect(0,H*(ty-0.06),W,H*0.12);
    }
    for(let i=0;i<40;i++){
      c.fillStyle=`rgba(24,26,30,${(0.08+r()*0.12).toFixed(2)})`;
      c.fillRect(r()*W,r()*H,22+r()*60,8+r()*16);
    }
  });
  roadTex.wrapT=T.RepeatWrapping; roadTex.repeat.set(3,1);
  const roadMat=applyEdgeFade(new T.MeshStandardMaterial({color:0xffffff,map:roadTex,roughness:0.95,metalness:0.01}),"road");
  const curbMat=applyEdgeFade(applyAgedStucco(mat(0x989690,.90,.02),"curb",{grimeH:0.4,streak:0.25}),"curb");
  const zebraYellow=applyEdgeFade(mat(0xd4a22c,.86,.02),"zyel"); hk.weathered(zebraYellow,0.2,1.2);
  const roadWhite=applyEdgeFade(mat(0xdadcd8,.86,.02),"rwhi"); hk.weathered(roadWhite,0.2,1.2);
  // Crisp gleaming double-track Hong Kong Tramways steel rails + dark recessed rail grooves!
  const tramRailMat=applyEdgeFade(metal(0xb6bec6,.22),"trail");
  const tramGrooveMat=applyEdgeFade(mat(0x202326,.94,.05),"tgrv");
  const tramBedMat=applyEdgeFade(applyAgedStucco(mat(0x52565a,.94,.01),"trambed",{grimeH:0.2,streak:0.2}),"tbed");

  // =========================================================================
  // 1b. DEEP DARK MULTI-PANE HK RESIDENTIAL WINDOWS + SUBTLE hk.glass + NIGHT GLOW
  // Eliminates bright opaque cyan boxes; restores dark interior depth & night lights!
  // =========================================================================
  function paintHKWindow(c,W,H,opt){
    const {panes=5,curtainL=false,curtainR=false,blinds=false,grille=false,openPane=-1,seed=1}=opt;
    const r=hk.rng(seed);
    // Deep dark interior void behind glass (01/02/11/14!)
    c.fillStyle="#0d1115"; c.fillRect(0,0,W,H);
    const padX=10, padY=10, transY=Math.round(H*0.28);
    const pw=(W-padX*2)/panes;
    for(let i=0;i<panes;i++){
      const x0=padX+i*pw+4, w0=pw-8;
      // Upper transom vent glass (dark varied tone)
      const tv=14+Math.floor(r()*16);
      c.fillStyle=`rgb(${tv},${tv+4},${tv+7})`;
      c.fillRect(x0,padY+3,w0,transY-padY-6);
      // Lower casement interior depth
      const y1=transY+5, h1=H-transY-padY-9;
      const dv=10+Math.floor(r()*14);
      const g=c.createLinearGradient(0,y1,0,y1+h1);
      g.addColorStop(0,`rgb(${dv},${dv+2},${dv+4})`);
      g.addColorStop(0.55,`rgb(${dv+8},${dv+11},${dv+14})`);
      g.addColorStop(1,`rgb(${dv+2},${dv+4},${dv+6})`);
      c.fillStyle=g; c.fillRect(x0,y1,w0,h1);
      // Muted lived-in curtains / drapes / clutter inside dark room
      if((curtainL&&i<Math.ceil(panes/2))||(curtainR&&i>=Math.floor(panes/2))){
        const crCol=r()<.5?"rgba(128,120,108,0.44)":"rgba(96,104,108,0.42)";
        c.fillStyle=crCol; c.fillRect(x0+2,y1+2,w0-4,h1-4);
        c.fillStyle="rgba(16,18,20,0.42)";
        for(let fx=x0+5;fx<x0+w0-4;fx+=9) c.fillRect(fx,y1+2,3,h1-4);
      }
      if(blinds&&(i%2===0||panes===2)){
        const bh=h1*(0.42+r()*0.42);
        c.fillStyle="rgba(136,132,120,0.40)"; c.fillRect(x0+2,y1+2,w0-4,bh);
        c.fillStyle="rgba(18,20,22,0.52)";
        for(let by=y1+6;by<y1+bh;by+=7) c.fillRect(x0+2,by,w0-4,2);
      }
      // Subtle per-pane glass reflection variance + occasional slightly ajar casement shadow!
      if(i===openPane){
        c.fillStyle="rgba(8,10,12,0.85)"; c.fillRect(x0,y1,w0,h1);
        c.strokeStyle="#9aa0a4"; c.lineWidth=4;
        c.beginPath(); c.moveTo(x0,y1); c.lineTo(x0+w0*0.82,y1+12); c.lineTo(x0+w0*0.82,y1+h1-6); c.lineTo(x0,y1+h1); c.closePath(); c.stroke();
      }else{
        const sheen=(0.03+r()*0.07).toFixed(3);
        c.fillStyle=`rgba(150,168,180,${sheen})`;
        c.beginPath(); c.moveTo(x0,y1+h1*0.65); c.lineTo(x0+w0*0.70,y1); c.lineTo(x0+w0,y1); c.lineTo(x0+w0*0.22,y1+h1); c.closePath(); c.fill();
      }
      if(grille){
        c.fillStyle="rgba(124,128,132,0.48)";
        for(let gx=x0+11;gx<x0+w0-6;gx+=15) c.fillRect(gx,y1+2,2.5,h1-4);
        c.fillRect(x0+2,y1+h1*0.48,w0-4,2.5);
      }
    }
    // Weathered thick dark-grey / aged-aluminum HK casement frames & mullions
    c.fillStyle="#787d80";
    c.fillRect(0,0,W,padY); c.fillRect(0,H-padY,W,padY);
    c.fillRect(0,0,padX,H); c.fillRect(W-padX,0,padX,H);
    c.fillRect(0,transY-4,W,8);
    for(let i=1;i<panes;i++){
      const mx=Math.round(padX+i*pw);
      c.fillStyle="#868b8e"; c.fillRect(mx-4,0,8,H);
      c.fillStyle="#24282c"; c.fillRect(mx+4,padY,2,H-padY*2);
    }
    c.strokeStyle="#464b4f"; c.lineWidth=3;
    c.strokeRect(padX,padY,W-padX*2,H-padY*2);
    c.fillStyle="rgba(18,16,14,0.58)";
    c.fillRect(0,0,W,4); c.fillRect(0,H-6,W,6);
  }

  function paintNightMask(c,W,H,{panes=5,litColor="#ffca68",seed=1}){
    const r=hk.rng(seed+999);
    c.fillStyle="#000000"; c.fillRect(0,0,W,H);
    const padX=10, padY=10, transY=Math.round(H*0.28);
    const pw=(W-padX*2)/panes;
    for(let i=0;i<panes;i++){
      const x0=padX+i*pw+5, w0=pw-10;
      const y1=transY+6, h1=H-transY-padY-11;
      if(r()<0.84){
        c.fillStyle=litColor;
        c.globalAlpha=0.78+r()*0.20;
        c.fillRect(x0,y1,w0,h1);
        c.globalAlpha=0.58;
        c.fillRect(x0,padY+4,w0,transY-padY-8);
        c.globalAlpha=0.30; c.fillStyle="#22160c";
        if(r()<0.55) for(let fx=x0+4;fx<x0+w0*0.44;fx+=8) c.fillRect(fx,y1,3,h1);
      }
    }
    c.globalAlpha=1.0;
  }

  function makeBayWindowMat(name,opt){
    const map=hk.canvas(opt.panes===2?256:512,256,(c,W,H)=>paintHKWindow(c,W,H,opt));
    const extra={map,roughness:0.32,metalness:0.14};
    if(opt.litColor){
      extra.emissive=new T.Color(0xffffff);
      extra.emissiveMap=hk.canvas(opt.panes===2?256:512,256,(c,W,H)=>paintNightMask(c,W,H,opt));
      // Subtle daytime shaded-canyon indoor light (0.36) -> ramps to 1.55 in viewer night view!
      extra.emissiveIntensity=opt.dayEm??0.0;
    }
    const m=new T.MeshStandardMaterial({color:0xffffff,...extra});
    // Low-weight hk.glass (0.11) on ALL tiers including map: real angle-varying sky sheen WITHOUT opaque blue tint!
    hk.glass("monster-bldg_"+name,m,opt.litColor?0.09:0.11,58,2.4);
    return m;
  }

  const winDayA=makeBayWindowMat("winDayA",{panes:5,curtainL:true,grille:true,openPane:2,seed:11});
  const winDayB=makeBayWindowMat("winDayB",{panes:5,blinds:true,curtainR:true,seed:22});
  const winDayC=makeBayWindowMat("winDayC",{panes:4,curtainL:true,curtainR:true,grille:true,openPane:1,seed:33});
  const winNiche=makeBayWindowMat("winNiche",{panes:2,blinds:true,grille:true,seed:44});
  // Night-capable warm/cool lit apartments (subtle lived-in canyon room light ramping bright in night mode!)
  const nightWarm=makeBayWindowMat("nightWarm",{panes:5,curtainL:true,litColor:"#ffc25e",dayEm:0.30,seed:55});
  const nightCool=makeBayWindowMat("nightCool",{panes:5,blinds:true,litColor:"#bceaff",dayEm:0.26,seed:66});
  const nightSoft=makeBayWindowMat("nightSoft",{panes:4,curtainR:true,litColor:"#ffe096",dayEm:0.28,seed:77});
  const nightWarmSide=makeBayWindowMat("nightWarmSide",{panes:2,curtainL:true,litColor:"#ffc25e",dayEm:0.30,seed:56});
  const nightCoolSide=makeBayWindowMat("nightCoolSide",{panes:2,blinds:true,litColor:"#bceaff",dayEm:0.26,seed:67});
  const nightSoftSide=makeBayWindowMat("nightSoftSide",{panes:2,curtainR:true,litColor:"#ffe096",dayEm:0.28,seed:78});
  const bayWinBox=(front,side)=>far?front:[side,side,darkConcrete,darkConcrete,front,front];
  const winBoxA=bayWinBox(winDayA,winNiche), winBoxB=bayWinBox(winDayB,winNiche), winBoxC=bayWinBox(winDayC,winNiche);
  const winBoxNW=bayWinBox(nightWarm,nightWarmSide), winBoxNC=bayWinBox(nightCool,nightCoolSide), winBoxNS=bayWinBox(nightSoft,nightSoftSide);

  // Subtle low-reflection shopfront glazing (0.09 weight -> shows real warm interiors, NEVER fake pasted skyscrapers!)
  const shopGlass=glass("shopfront",0x182228,.09,10,2.2);
  shopGlass.transparent=true; shopGlass.opacity=0.34;

  const innerDark=mat(0x14181c,.94,.02);
  const shopGlow=mat(0xe6d4b0,.48,0,{emissive:0xdfba78,emissiveIntensity:.45});
  const arabicaWhite=mat(0xf2f2ee,.42,.04,{emissive:0xf4efe4,emissiveIntensity:.16});
  const arcadeCeil=applyAgedStucco(mat(0xd4d0c8,.78,.04),"aceil",{grimeH:0.5,streak:0.15});
  const arcadeLight=mat(0xfff4d8,.30,0,{emissive:0xffe4ad,emissiveIntensity:.85});

  // =========================================================================
  // 2. ELEVATION SCHEDULE & FIVE OSM BUILDING POLYGONS
  // =========================================================================
  const Y={
    deck:1.25,       // Raised courtyard concrete deck (+1.25 m above rear entrance)
    cyRes:4.95,      // Courtyard lowest residential bay starts DIRECTLY atop sloped awning upper edge (ZERO 3 m blank wall!)
    cyFlH:2.85,      // 18 courtyard residential tiers (4.95 + 18 * 2.85 = 56.25 m -> flush with roof!)
    cyNRes:18,
    podTop:7.00,     // Exterior King's Road 2-storey commercial podium top (East Pavilion drum = 0..7.00 m!)
    flH:2.90,        // 17 exterior residential storeys above King's Road podium (7.00 + 17 * 2.90 = 56.30 m)
    nRes:17,
    roof:56.30,
    parapet:57.50,
    ocRoof:59.20,
    ocParapet:60.40
  };

  const POLY_OCEANIC=[
    [-19.53,-9.55],[-19.14,-24.62],[-10.39,-24.63],[-10.63,-42.92],[-22.27,-45.68],
    [-38.65,-51.36],[-50.37,-56.17],[-56.72,-56.38],[-56.32,-32.96],[-52.49,-33.09],
    [-52.54,-30.53],[-37.73,-30.70],[-37.67,-24.30],[-37.62,-17.65],[-45.96,-17.48],[-45.82,-9.27]
  ];
  const POLY_MONTANE=[
    [-19.53,-9.55],[-18.92,52.47],[-29.55,52.57],[-29.66,40.58],[-33.62,40.62],
    [-33.71,31.77],[-36.76,31.80],[-36.81,25.79],[-39.35,25.82],[-39.41,19.84],
    [-41.89,19.87],[-41.94,14.60],[-38.09,14.56],[-38.25,-1.37],[-45.74,-1.29],[-45.82,-9.27]
  ];
  const POLY_FOOK=[
    [-1.79,-1.95],[17.77,-1.26],[17.78,-14.76],[25.69,-14.76],[25.17,-35.64],
    [17.47,-36.63],[1.24,-40.35],[-10.63,-42.92],[-10.39,-24.63],[-1.79,-24.64]
  ];
  const POLY_YICK_CHEONG=[
    [-1.79,-1.95],[17.77,-1.26],[17.77,58.18],[-1.80,58.19]
  ];
  const POLY_YICK_FAT=[
    [25.17,-35.64],[36.25,-34.55],[45.96,-33.76],[47.63,-33.50],[49.15,-32.98],
    [50.36,-32.31],[51.28,-31.43],[52.15,-30.29],[52.65,-28.80],[52.87,-27.29],
    [51.41,24.09],[51.55,31.63],[52.07,37.11],[52.96,41.95],[54.82,47.78],
    [57.27,53.69],[49.32,53.52],[49.26,54.98],[41.32,54.80],[41.31,55.44],
    [32.30,55.16],[33.86,-14.76],[25.69,-14.76]
  ];

  const CORNER={cx:45.65, cz:-26.45, r:7.35};
  // Yau Man St uphill slope function: gentle +2.0 m rise southward ONLY in standalone viewer (flat on map -> terrain 0 m²!)
  const ymSlopeY=z=>isViewer?Math.max(0,Math.min(2.0,(z+26.0)*(2.0/82.0))):0.0;

  // =========================================================================
  // 3. TIGHTLY BOUNDED FEATHERED GROUND, KING'S ROAD TRAMWAY & COURTYARD DECKS
  // Flush ground sheet on map/mapExterior -> ZERO hard-cut bright polygon rim!
  // =========================================================================
  const sitePoly=[
    [-62.0,-60.0],[-36.0,-54.0],[-10.0,-45.2],[26.0,-38.2],[54.5,-36.0],
    [60.2,-28.0],[60.2,61.5],[42.0,62.5],[-32.0,62.5],[-52.0,57.0],
    [-53.0,-12.0],[-62.0,-33.0]
  ];
  if(onMap){
    const sSh=new T.Shape();
    sitePoly.forEach(([x,z],i)=>i?sSh.lineTo(x,-z):sSh.moveTo(x,-z));
    sSh.closePath();
    const sGeo=new T.ShapeGeometry(sSh);
    sGeo.rotateX(-pi/2);
    const sMesh=new T.Mesh(sGeo,sidewalkMat);
    sMesh.position.y=0.01;
    sMesh.receiveShadow=true;
    ground.add(sMesh);
  }else{
    slab(ground,sidewalkMat,sitePoly,-0.22,0.22);
  }

  // Raised East & West Courtyard 24 cm dark-grout concrete tile decks (y = 0 .. 1.25 m)
  slab(body,deckTile,[[17.65,-14.85],[33.95,-14.85],[32.45,54.00],[17.65,54.00]],0.0,Y.deck);
  slab(body,deckTile,[[-19.55,-24.75],[-1.75,-24.75],[-1.75,51.00],[-18.95,51.00]],0.0,Y.deck);

  // King's Road curved carriageway & crisp Hong Kong Tramways double steel rails along North frontage (-Z)
  const kingsPts=[
    [-62.0,-66.2],[-38.0,-58.0],[-14.0,-49.8],[10.0,-44.2],[34.0,-40.6],[70.0,-37.4]
  ];
  for(let i=0;i<kingsPts.length-1;i++){
    const [x0,z0]=kingsPts[i],[x1,z1]=kingsPts[i+1];
    const len=Math.hypot(x1-x0,z1-z0), ang=Math.atan2(z0-z1,x1-x0);
    const mx=(x0+x1)/2, mz=(z0+z1)/2;
    if(onMap){
      const rp=new T.Mesh(new T.PlaneGeometry(len+0.6,12.5).rotateX(-pi/2),roadMat);
      rp.position.set(mx,-0.01,mz); rp.rotation.y=ang; rp.receiveShadow=true; ground.add(rp);
    }else{
      box(ground,roadMat,mx,-0.10,mz,len+0.6,0.16,12.5,ang);
    }
    const nx=Math.sin(ang), nz=Math.cos(ang);
    box(ground,curbMat,mx+nx*4.90,0.03,mz+nz*4.90,len+0.5,0.10,0.34,ang);
    // Concrete tram track bed & 4 unmistakable steel tram rails flanked by recessed dark rail grooves!
    box(ground,tramBedMat,mx+nx*(-0.90),-0.015,mz+nz*(-0.90),len+0.4,0.016,4.7,ang);
    for(const off of [-2.85,-1.78,0.12,1.18]){
      box(ground,tramGrooveMat,mx+nx*off,-0.008,mz+nz*off,len+0.3,0.018,0.19,ang);
      box(ground,tramRailMat,mx+nx*off,-0.004,mz+nz*off,len+0.3,0.022,0.10,ang);
    }
    for(const t of [-0.28,0.28]){
      const ux=Math.cos(ang), uz=-Math.sin(ang);
      box(ground,roadWhite,mx+ux*(len*t)+nx*1.75,-0.008,mz+uz*(len*t)+nz*1.75,len*0.26,0.012,0.12,ang);
    }
    box(ground,zebraYellow,mx+nx*4.52,-0.008,mz+nz*4.52,len+0.3,0.012,0.10,ang);
    box(ground,zebraYellow,mx+nx*4.32,-0.008,mz+nz*4.32,len+0.3,0.012,0.10,ang);
  }
  // Yau Man Street (+X) + Opposite East Footway (X=65.5..71.0) lined with street trees (20_yauman_2024_04.jpg!):
  // Flat & feathered on map/mapExterior (terrain 0 m²); smooth continuous uphill ramp in standalone viewer!
  if(isViewer){
    const zStart=-26.0, zEnd=60.0, zLen=zEnd-zStart, zMid=(zStart+zEnd)/2;
    const yEnd=ymSlopeY(zEnd), yMid=yEnd*0.5, tilt=Math.atan2(yEnd,zLen);
    // Level intersection pad at King's Road junction (Z = -36..-26)
    box(ground,roadMat,62.5,-0.10,-31.0,10.6,0.16,6.4,pi/2);
    box(ground,curbMat,59.35,0.03,-31.0,0.30,0.10,10.2);
    // Single smooth continuous uphill carriageway, BOTH kerbs & BOTH reddish-brown brick sidewalks (ZERO transverse steps!)
    const rObj=new T.Mesh(new T.BoxGeometry(6.4,0.14,zLen+0.5),roadMat);
    rObj.position.set(62.5,yMid-0.07,zMid); rObj.rotation.x=-tilt; ground.add(rObj);
    const swObj=new T.Mesh(new T.BoxGeometry(8.2,0.16,zLen+0.5),sidewalkMat);
    swObj.position.set(55.4,yMid-0.08,zMid); swObj.rotation.x=-tilt; ground.add(swObj);
    // Opposite (east) Yau Man St kerb & reddish-brown brick footway strip supporting the opposite street trees (R12S_04 left side!)
    const swOpp=new T.Mesh(new T.BoxGeometry(5.6,0.16,zLen+8.0),sidewalkMat);
    swOpp.position.set(68.4,yMid-0.08,zMid-3.0); swOpp.rotation.x=-tilt; ground.add(swOpp);
    const cbOpp=new T.Mesh(new T.BoxGeometry(0.32,0.14,zLen+0.4),curbMat);
    cbOpp.position.set(65.65,yMid+0.02,zMid); cbOpp.rotation.x=-tilt; ground.add(cbOpp);
    const cbObj=new T.Mesh(new T.BoxGeometry(0.34,0.14,zLen+0.4),curbMat);
    cbObj.position.set(59.35,yMid+0.02,zMid); cbObj.rotation.x=-tilt; ground.add(cbObj);
    // Exact triangular curb filler apron from zStart (y=0) to zEnd (y=2.0) with flat bottom strictly at y=-0.18!
    const apronShape=new T.Shape();
    apronShape.moveTo(0,-0.18); apronShape.lineTo(zLen,-0.18); apronShape.lineTo(zLen,yEnd-0.04); apronShape.lineTo(0,-0.04); apronShape.closePath();
    const apronGeo=new T.ExtrudeGeometry(apronShape,{depth:0.32,bevelEnabled:false});
    apronGeo.rotateY(-pi/2);
    const skirt=new T.Mesh(apronGeo,darkConcrete);
    skirt.position.set(59.50,0,zStart); ground.add(skirt);
    for(let rz=-20;rz<=52;rz+=10.0){
      const dash=new T.Mesh(new T.BoxGeometry(0.12,0.02,4.0),roadWhite);
      dash.position.set(62.5,ymSlopeY(rz)+0.008,rz); dash.rotation.x=-tilt; ground.add(dash);
    }
  }else{
    // Flush feathered Yau Man St carriageway + opposite east footway strip on map/mapExterior
    const ymRoad=new T.Mesh(new T.PlaneGeometry(6.4,99.0).rotateX(-pi/2),roadMat);
    ymRoad.position.set(62.5,-0.005,12.5); ymRoad.receiveShadow=true; ground.add(ymRoad);
    const ymOpp=new T.Mesh(new T.PlaneGeometry(5.6,96.0).rotateX(-pi/2),sidewalkMat);
    ymOpp.position.set(68.4,0.01,14.0); ymOpp.receiveShadow=true; ground.add(ymOpp);
    box(ground,curbMat,59.35,0.03,12.0,0.30,0.10,95.0);
    box(ground,curbMat,65.65,0.03,14.0,0.30,0.10,92.0);
    for(let rz=-20;rz<=52;rz+=9.0) box(ground,roadWhite,62.5,-0.002,rz,0.12,0.012,4.2);
  }
  for(let zx=59.8;zx<=64.8;zx+=0.95){
    box(ground,zebraYellow,zx,-0.004,-28.5,0.48,0.016,3.20);
  }

  // =========================================================================
  // 3b. SHARED STREET PROPS: KING'S ROAD CITYBUS & AUTHENTIC HK STREET TREES
  // Replaced ALL spherical topiary trees with official HK_PROPS.tree (+ HK_PROPS.garden broadleaf across Yau Man St)!
  // =========================================================================
  if(window.HK_PROPS){
    const P=window.HK_PROPS;
    if(P.bus){
      const bAng=Math.atan2(-44.2-(-40.6),34.0-10.0);
      const bnx=Math.sin(bAng), bnz=Math.cos(bAng);
      const bus=P.bus({
        model:"e500mmc-12", livery:"citybus-green",
        routeNumber:"2", destination:["中環（港澳碼頭）","Central"],
        dirt:0.32, passengers:0.45, ad:0, seed:1046
      },detail);
      bus.position.set(16.2+bnx*3.12, -0.02, -43.25+bnz*3.12);
      bus.rotation.y=pi+bAng;
      ground.add(bus);
    }
    if(P.tree){
      // Authentic shared HK_PROPS.tree replacing ALL lollipop trees on Quarry Bay St + framing opposite Yau Man St!
      for(const [tx,ty,tz,h,sp,sd] of [
        [-44.8, 0.0,               26.0, 7.2, 6.2, 11], // Quarry Bay St west side (LandsD Z19 ortho!)
        [-41.2, 0.0,               44.5, 6.8, 5.8, 23], // Quarry Bay St south-west side
        [ 67.2, ymSlopeY(-2.5),    -2.5,11.2, 8.8, 37]  // Opposite east side of Yau Man St overhanging carriageway (20_yauman_2024_04.jpg!)
      ]){
        const tr=P.tree({species:"banyan",height:h,spread:sp,form:"spreading",aerialRoots:0.12,density:0.76,seed:sd},detail);
        tr.position.set(tx,ty,tz);
        ground.add(tr);
      }
    }
    if(!far && P.garden){
      // Lush leafy Hong Kong street tree corridor lining the opposite east footway of Yau Man St (20_yauman_2024_04.jpg left side!)
      const gTree=P.garden({group:ground,seed:"monster-bldg-yauman"});
      for(const [tx,tz,h,sp,kind,sd] of [
        [67.2, -21.5, 10.6, 7.8, "feather", 101], // Opposite King's Rd / Yau Man St corner (06_kings_rd_2020 left!)
        [67.0, -12.0, 11.4, 8.4, "airy",    102], // Opposite 金峰/豐達 (20_yauman_2024_04!)
        [66.9,   7.5, 12.0, 8.8, "feather", 103], // Opposite 凱運/New Asia Mart (20_yauman_2024_04!)
        [67.0,  18.5, 11.8, 8.6, "airy",    104], // Opposite Salon/祐民五金
        [67.2,  30.5, 11.4, 8.4, "feather", 105], // Uphill south Yau Man St
        [67.4,  43.0, 10.8, 7.8, "airy",    106]  // Far uphill Yau Man St canopy
      ]){
        gTree.broadleaf(tx, ymSlopeY(tz), tz, h, {kind, spread:sp, base:0.36, seed:sd});
      }
      gTree.plant("yauman-street-trees");
    }
  }

  // =========================================================================
  // 4. COMMERCIAL PODIUM (y = 0 .. 7.00 m) WITH REAL DEEP RECESSED ENTRANCES & OPEN ARCADES
  // =========================================================================
  slab(body,podiumStucco,POLY_MONTANE,0.0,Y.podTop);
  slab(body,podiumStucco,POLY_YICK_CHEONG,0.0,Y.podTop);
  // Yick Fat South Podium: physically RECESSED 1.65 m inward along Yau Man St ground floor (Y=0..4.35, Z=-14.76..+20.0)
  // so every Yau Man St shopfront has genuine 3D recessed interior room depth (ZERO flat stickers!)
  const yfSouthPodLow=[
    [33.86,-14.76],[50.70,-14.76],[49.85,20.00],[51.41,20.20],[51.41,24.09],[51.55,31.63],[52.07,37.11],
    [52.96,41.95],[54.82,47.78],[57.27,53.69],[49.32,53.52],[49.26,54.98],
    [41.32,54.80],[41.31,55.44],[32.30,55.16]
  ];
  const yfSouthPodHi=[
    [33.86,-14.76],[52.50,-14.76],[51.41,24.09],[51.55,31.63],[52.07,37.11],
    [52.96,41.95],[54.82,47.78],[57.27,53.69],[49.32,53.52],[49.26,54.98],
    [41.32,54.80],[41.31,55.44],[32.30,55.16]
  ];
  slab(body,podiumStucco,yfSouthPodLow,0.0,4.35);
  slab(body,podiumStucco,yfSouthPodHi,4.35,Y.podTop-4.35);

  // East Pavilion NE corner: G/F core recessed 2.6 m around curved mall portal AND 1.65 m deep along 金峰靚靚粥麵 (Z=-23.3..-14.76)!
  // Upper 1/F south of East Pavilion corner (Z=-23.3..-14.76) uses weathered mottled podiumStucco (NOT blank white panel!) behind dense exhaust ducts!
  const yfNorthEastPodLow=[
    [26.80,-35.50],[36.25,-34.55],[44.80,-33.80],[45.65,-31.40],[47.80,-30.30],
    [49.85,-28.35],[51.30,-26.60],[52.20,-23.40],[50.70,-23.20],[50.70,-14.76],[26.80,-14.76]
  ];
  const yfNorthEastPodHi=[
    [26.80,-35.50],[36.25,-34.55],[45.96,-33.76],[47.63,-33.50],[49.15,-32.98],
    [50.36,-32.31],[51.28,-31.43],[52.15,-30.29],[52.65,-28.80],[52.87,-27.29],
    [52.50,-14.76],[26.80,-14.76]
  ];
  slab(body,podiumStucco,yfNorthEastPodLow,0.0,4.15);
  slab(body,podiumStucco,yfNorthEastPodHi,4.15,Y.podTop-4.15);

  // Fook Cheong & Yick Cheong North Podium:
  // Lower level (y=0..3.65) physically indented 2.1 m inward at:
  //   (a) 益昌大廈 1046 residential entrance (x=6.2..9.8)
  //   (b) 福昌樓 1032-1044 residential entrance (x=-4.2..-0.6)
  //   (c) Montane Lobby Management Office room on LEFT/+X wall (z=-33.2..-27.2, x=-10.2..-8.7)
  const fookWestPodLow=[
    [-1.79,-1.95],[17.77,-1.26],[17.78,-14.76],[22.40,-14.76],[22.40,-35.95],
    [17.47,-36.63],[9.80,-38.39],[9.34,-36.29],[5.74,-37.11],[6.20,-39.21],
    [1.24,-40.35],[-0.60,-40.75],[-1.06,-38.65],[-4.66,-39.42],[-4.20,-41.52],
    [-10.20,-42.82],[-10.20,-33.20],[-8.70,-33.20],[-8.70,-27.20],[-10.20,-27.20],
    [-10.20,-24.63],[-1.79,-24.64]
  ];
  const fookWestPod=[
    [-1.79,-1.95],[17.77,-1.26],[17.78,-14.76],[22.40,-14.76],[22.40,-35.95],
    [17.47,-36.63],[1.24,-40.35],[-10.20,-42.82],[-10.20,-24.63],[-1.79,-24.64]
  ];
  slab(body,kingWhite,fookWestPodLow,0.0,3.65);
  slab(body,kingWhite,fookWestPod,3.65,Y.podTop-3.65);

  // Oceanic Mansion North Podium:
  // Lower level (y=0..3.65) physically indented 2.2 m inward at 大眾銀行（香港）Public Bank entrance (x=-47.6..-39.8)!
  const ocWestPodLow=[
    [-19.53,-9.55],[-19.14,-24.62],[-14.60,-24.63],[-14.60,-43.86],[-22.27,-45.68],
    [-38.65,-51.36],[-39.80,-51.83],[-40.66,-49.75],[-48.46,-52.95],[-47.60,-55.03],
    [-50.37,-56.17],[-56.72,-56.38],[-56.32,-32.96],[-52.49,-33.09],
    [-52.54,-30.53],[-37.73,-30.70],[-37.67,-24.30],[-37.62,-17.65],[-45.96,-17.48],[-45.82,-9.27]
  ];
  const ocWestPod=[
    [-19.53,-9.55],[-19.14,-24.62],[-14.60,-24.63],[-14.60,-43.86],[-22.27,-45.68],
    [-38.65,-51.36],[-50.37,-56.17],[-56.72,-56.38],[-56.32,-32.96],[-52.49,-33.09],
    [-52.54,-30.53],[-37.73,-30.70],[-37.67,-24.30],[-37.62,-17.65],[-45.96,-17.48],[-45.82,-9.27]
  ];
  slab(body,kingWhite,ocWestPodLow,0.0,3.65);
  slab(body,kingWhite,ocWestPod,3.65,Y.podTop-3.65);

  // Upper 1/F lintel slabs spanning over the two open ground-floor pass-through lobby passages (Y = 4.10 .. 7.00 m!)
  slab(body,kingWhite,[[22.35,-35.98],[26.85,-35.48],[26.85,-14.72],[22.35,-14.72]],4.10,Y.podTop-4.10);
  slab(body,kingWhite,[[-14.65,-43.88],[-10.15,-42.80],[-10.15,-24.60],[-14.65,-24.60]],4.10,Y.podTop-4.10);
  // Outer recessed portal transom beams (Y = 3.25..4.10) neatly framing both King's Road arcade openings (eliminates stray white wedge!)
  slab(body,kingWhite,[[-14.62,-43.87],[-10.18,-42.81],[-10.18,-41.40],[-14.62,-41.40]],3.25,0.88);
  slab(body,kingWhite,[[22.38,-35.96],[26.82,-35.49],[26.82,-34.20],[22.38,-34.20]],3.25,0.88);

  // Open arcade pass-through interior floors (dark charcoal steps tucked deep behind shaded lobby vestibules -> ZERO diagonal wedge in 05/10!)
  const darkStepMat=mat(0x282b2e,.90,.04);
  box(base,deckTile,24.60,0.62,-22.2,4.38,1.25,14.8);
  for(let s=0;s<5;s++) box(base,darkStepMat,24.60,(s+1)*0.11,-32.6+s*0.64,4.36,(s+1)*0.22,0.66);
  box(base,arcadeCeil,24.60,4.08,-25.3,4.42,0.08,21.2);
  box(base,deckTile,-12.40,0.62,-30.8,4.38,1.25,12.2);
  for(let s=0;s<5;s++) box(base,darkStepMat,-12.40,(s+1)*0.11,-37.4+s*0.58,4.36,(s+1)*0.22,0.60);
  box(base,arcadeCeil,-12.40,4.08,-33.6,4.42,0.08,18.2);
  // Shaded charcoal entrance vestibule side returns lining the outer 2.6 m of Montane King's Road portal (eliminates lit white wedge!)
  box(base,darkStepMat,-14.54,1.65,-42.3,0.12,3.30,3.10);
  box(base,darkStepMat,-10.26,1.65,-41.5,0.12,3.30,2.70);
  box(base,darkStepMat,-12.40,0.03,-40.6,4.36,0.06,6.40);

  // Seamless warm cream-white satin aluminum curved corner drum for 東匯坊 EAST PAVILION (Y = 3.65 .. 7.12 m)
  // Hairline panel seams & cream trim flashing (removed harsh black top/bottom trim bars!)
  const NE_SEGS=14;
  for(let i=0;i<NE_SEGS;i++){
    const a0=-0.04+(pi*0.54)*(i/NE_SEGS);
    const a1=-0.04+(pi*0.54)*((i+1)/NE_SEGS);
    const am=(a0+a1)/2, chord=2*CORNER.r*Math.sin((a1-a0)/2)+0.06;
    const px=CORNER.cx+CORNER.r*Math.sin(am);
    const pz=CORNER.cz-CORNER.r*Math.cos(am);
    box(base,eastPanelMat,px,5.38,pz,chord,3.48,0.28,-am);
    box(base,eastTrimMat,px,3.66,pz,chord+0.02,0.06,0.32,-am);
    box(base,eastTrimMat,px,7.10,pz,chord+0.02,0.08,0.34,-am);
  }
  box(base,eastPanelMat,35.56,5.38,-34.70,20.8,3.46,0.26,-0.090);
  // East Pavilion white aluminum cladding ENDS cleanly at the corner (Z=-23.35) — does NOT cover 金峰靚靚粥麵's mottled 1/F exhaust wall (R12S_03)!
  box(base,eastPanelMat,52.80,5.38,-25.4,0.28,3.46,4.10,0.02);

  // =========================================================================
  // 5. FIVE INTERCONNECTED 19-STOREY RESIDENTIAL TOWERS (y = 7.00 .. 56.30/59.20 m)
  // =========================================================================
  const resH=Y.roof-Y.podTop;
  const ocResH=Y.ocRoof-Y.podTop;
  slab(body,kingStucco,POLY_OCEANIC,Y.podTop,ocResH);
  slab(body,montaneStucco,POLY_MONTANE,Y.podTop,resH);
  slab(body,fookStucco,POLY_FOOK,Y.podTop,resH);
  slab(body,ycStucco,POLY_YICK_CHEONG,Y.podTop,resH);
  slab(body,kingStucco,POLY_YICK_FAT,Y.podTop,resH);

  // Iconic vertical dark expansion seam between Fook Cheong & Oceanic Mansion along King's Road (10_yc_yf_2022_2.jpg!)
  box(body,rustMetal,-10.65,(Y.podTop+Y.roof)/2,-42.98,0.65,resH,0.32);

  // =========================================================================
  // 6. COURTYARD & EXTERIOR BAY-WINDOW SYSTEM
  // - Courtyard bays start directly at Y.cyRes = 4.95 m (ZERO 3 m blank mezzanine wall!)
  // - King's Road has continuous projecting horizontal floor slabs & wide dark window ribbons!
  // - Irregular weathered rusty/green eaves + iron flower cages + sill ACs (ZERO black zebra slabs!)
  // =========================================================================
  const rng=hk.rng(19721046);
  const bayCanopySlots=[];
  const laundrySlots=[];

  const dayWinMats=[winBoxA,winBoxB,winBoxC];
  function pickWindowMat(isCourtyard=true){
    const r=rng();
    const litCut=isCourtyard?0.24:0.14;
    if(r<litCut*0.50) return winBoxNW;
    if(r<litCut*0.78) return winBoxNC;
    if(r<litCut)      return winBoxNS;
    return dayWinMats[Math.floor(rng()*dayWinMats.length)];
  }

  function buildCourtyardFacade(x0,z0,x1,z1,nx,nz,palette,nStoreys=Y.cyNRes,isCourtyard=true,opts={}){
    const {yStart=isCourtyard?Y.cyRes:Y.podTop, flH=isCourtyard?Y.cyFlH:Y.flH, continuousLedges=false, altWhite=bayCream}=opts;
    const dx=x1-x0, dz=z1-z0;
    const len=Math.hypot(dx,dz);
    const ux=dx/len, uz=dz/len;
    const ry=Math.atan2(nx,nz);
    const bayPitch=isCourtyard?4.45:4.75;
    const nBays=Math.max(2,Math.round(len/bayPitch));
    const step=len/nBays;

    // Continuous full-length projecting horizontal concrete floor ledges along King's Road & street fronts (09/10_yc_yf_2022!)
    if(continuousLedges){
      const mx=(x0+x1)/2, mz=(z0+z1)/2;
      for(let fl=0;fl<=nStoreys;fl++){
        const ly=yStart+fl*flH;
        box(body,parapetCol,mx+nx*0.26,ly+0.02,mz+nz*0.26,len+0.18,0.16,0.52,ry);
      }
    }

    for(let b=0;b<nBays;b++){
      const sCenter=(b+0.5)*step;
      const bx=x0+ux*sCenter, bz=z0+uz*sCenter;
      const colMat=palette[b%palette.length];
      // Street fronts have wider continuous window bands (78% width) vs courtyard projecting bays (62% width)
      const projW=continuousLedges?Math.min(3.55,step*0.78):Math.min(2.74,step*0.62);
      const projD=isCourtyard?0.88:0.42;
      const nicheW=Math.max(0.75,step-projW-0.10);
      const projShift=continuousLedges?-step*0.08:-step*0.18;
      const nicheShift=continuousLedges?step*0.38:step*0.30;

      if(far){
        const hTot=nStoreys*flH;
        const px=bx+ux*projShift+nx*(projD*0.5);
        const pz=bz+uz*projShift+nz*(projD*0.5);
        box(body,colMat,px,yStart+hTot/2,pz,projW,hTot,projD,ry);
        for(let fl=0;fl<nStoreys;fl++){
          const wy=yStart+fl*flH+1.72;
          box(body,winDayA,px+nx*(projD*0.5+0.03),wy,pz+nz*(projD*0.5+0.03),projW-0.10,1.46,0.06,ry);
        }
        if(!continuousLedges){
          const rx=bx+ux*nicheShift+nx*0.05, rz=bz+uz*nicheShift+nz*0.05;
          for(let fl=0;fl<nStoreys;fl+=2) box(body,winNiche,rx,yStart+fl*flH+1.72,rz,nicheW*0.72,1.25,0.08,ry);
        }
        continue;
      }

      for(let fl=0;fl<nStoreys;fl++){
        const yBot=yStart+fl*flH;
        const px=bx+ux*projShift+nx*(projD*0.5);
        const pz=bz+uz*projShift+nz*(projD*0.5);
        const fMat=(rng()<0.11)?altWhite:colMat;

        // 1. Merged weathered painted concrete spandrel + lintel band
        const spBot=fl===0?yBot:yBot-0.30;
        const spTop=yBot+1.10;
        box(body,fMat,px,(spBot+spTop)*0.5,pz,projW,spTop-spBot,projD,ry);
        if(isCourtyard){
          box(body,concreteSlab,px+nx*0.05,yBot+0.04,pz+nz*0.05,projW+0.12,0.10,projD+0.10,ry);
        }
        if(fl===nStoreys-1){
          box(body,fMat,px,yBot+flH-0.16,pz,projW,0.32,projD,ry);
        }

        // 2. Single wrap-around dark multi-pane HK bay window box (front 5-pane, returns 2-pane)
        const winY=yBot+1.82, winH=1.45;
        box(body,pickWindowMat(isCourtyard),px,winY,pz,projW-0.06,winH,projD-0.04,ry);

        // 3. Inter-bay recessed niche window + sill-level AC unit
        const rx=bx+ux*nicheShift+nx*0.04;
        const rz=bz+uz*nicheShift+nz*0.04;
        const nw=Math.max(0.80,nicheW*0.76);
        box(body,winNiche,rx,winY-0.04,rz,nw,1.22,0.12,ry);
        if(rng()<(isCourtyard?0.52:0.38)){
          box(body,acBoxMat,rx+ux*(nw*0.20)+nx*0.20,yBot+1.26,rz+uz*(nw*0.20)+nz*0.20,0.46,0.32,0.36,ry);
        }

        // 4. Irregular lived-in courtyard ironwork (mbBayCanopy ~44% irregular, light weathered rusty/green eaves ~22%, sill ACs!)
        // Eliminates ALL uniform pitch-black zebra stripes!
        const faceX=px+nx*(projD*0.5);
        const faceZ=pz+nz*(projD*0.5);
        const roll=rng();
        if(isCourtyard && roll<0.44){
          const sx=(0.82+rng()*0.22)*(projW/2.72);
          bayCanopySlots.push([faceX, yBot+flH-0.30, faceZ, ry, sx]);
          // Sill-level aged ivory AC box sitting right atop mbBayCanopy's L-bracket drip pan!
          box(body,acBoxMat,faceX+ux*(0.86*sx)+nx*0.24,yBot+flH-1.26,faceZ+uz*(0.86*sx)+nz*0.24,0.52,0.36,0.38,ry);
          if(rng()<0.48) laundrySlots.push([faceX+nx*0.48+ux*0.50, yBot+flH-1.56, faceZ+nz*0.48+uz*0.50, ry]);
        }else if(isCourtyard){
          // Sparse varied weathered rusty-grey / faded-green small rain eave (only ~38% of remaining bays!)
          if(rng()<0.38){
            const ew=projW*(0.65+rng()*0.36);
            const em=(rng()<0.42)?canopyGreen:canopyMetal;
            box(body,em,faceX+nx*0.22,yBot+flH-0.22,faceZ+nz*0.22,ew,0.035,0.44,ry);
          }
          // Sill-level yellowed window AC unit(s) resting near the bottom parapet/sill edge (01/02/14!)
          if(rng()<0.78){
            box(body,acBoxMat,faceX+ux*(-projW*0.30)+nx*0.22,yBot+1.26,faceZ+uz*(-projW*0.30)+nz*0.22,0.52,0.36,0.38,ry);
          }
          if(rng()<0.44){
            box(body,acBoxMat,faceX+ux*(projW*0.30)+nx*0.22,yBot+1.26,faceZ+uz*(projW*0.30)+nz*0.22,0.48,0.34,0.36,ry);
          }
        }else{
          // EXTERIOR STREET FACADES (King's Road & Yau Man St — 09/10_yc_yf_2022 & 20_yauman_2024!):
          // Deliberately chaotic, organic per-flat PRNG irregularity breaking up floor-to-floor uniformity:
          // sloped varied-depth weathered eaves (4 tones), deep iron flower cages, 0-3 mismatched ACs,
          // occasional owner-repainted spandrel patches, and bold scattered colorful laundry!
          const streetClutter=continuousLedges; // True on King's Road & Yau Man St primary street facades
          const eaveMats=[canopyMetal,canopyGreen,canopyBlue,canopyRust];
          // Occasional individual owner-repainted spandrel patch on King's Road (~14% subtle muted tint)
          if(streetClutter && rng()<0.14){
            const patchM=rng()<0.45?bayBeige:(rng()<0.75?bayPeach:bayMint);
            box(body,patchM,faceX+nx*0.03,yBot+0.62,faceZ+nz*0.03,projW*(0.82+rng()*0.18),0.88,0.07,ry);
          }
          // 1. Irregular protruding iron flower cage / canopy module (~10% on street fronts) OR tilted varied-depth eave (~58%)
          if(streetClutter && roll<0.10){
            const sx=(0.76+rng()*0.32)*(projW/2.72);
            const shU=(rng()-.5)*projW*0.18;
            bayCanopySlots.push([faceX+ux*shU, yBot+flH-0.28, faceZ+uz*shU, ry, sx]);
            if(rng()<0.65) laundrySlots.push([faceX+nx*0.58+ux*(shU+0.42), yBot+flH-1.45, faceZ+nz*0.58+uz*(shU+0.42), ry]);
          }else{
            if(rng()<(streetClutter?0.58:0.28)){
              const ew=projW*(0.40+rng()*0.68);
              const eOff=(rng()-.5)*Math.max(0.05,projW-ew*0.72);
              const eDepth=streetClutter?(0.46+rng()*0.44):(0.30+rng()*0.30);
              const em=eaveMats[Math.floor(rng()*eaveMats.length)];
              const eMesh=new T.Mesh(new T.BoxGeometry(ew,0.055,eDepth),em);
              eMesh.position.set(faceX+ux*eOff+nx*(eDepth*0.48),yBot+flH-0.24-(rng()*0.14),faceZ+uz*eOff+nz*(eDepth*0.48));
              eMesh.rotation.order="YXZ";
              eMesh.rotation.set(0.22+rng()*0.12,ry,0); // Downward-sloped hood casting bold real shadows on King's Rd!
              body.add(eMesh);
            }
            // Protruding rusted iron window flower cage frame on ~30% of King's Rd / Yau Man St flats
            if(streetClutter && rng()<0.30){
              const cw=projW*(0.42+rng()*0.40);
              const cOff=(rng()-.5)*(projW-cw)*0.75;
              const cd=0.46+rng()*0.24;
              const cMat=rng()<0.55?rustMetal:darkMetal;
              const cx=faceX+ux*cOff+nx*(cd*0.5), cz=faceZ+uz*cOff+nz*(cd*0.5);
              box(body,cMat,cx,yBot+1.16,cz,cw,0.045,cd,ry);
              box(body,cMat,cx,yBot+2.36,cz,cw,0.045,cd,ry);
              box(body,cMat,cx+ux*(-cw*0.48)+nx*(cd*0.48),yBot+1.76,cz+uz*(-cw*0.48)+nz*(cd*0.48),0.045,1.24,0.045,ry);
              box(body,cMat,cx+ux*( cw*0.48)+nx*(cd*0.48),yBot+1.76,cz+uz*( cw*0.48)+nz*(cd*0.48),0.045,1.24,0.045,ry);
              box(body,cMat,cx+nx*(cd*0.48),yBot+1.76,cz+nz*(cd*0.48),cw,0.035,0.035,ry);
            }
          }
          // 2. Chaotic per-flat AC condensers (0, 1, 2 or 3 units at irregular offsets, heights, sizes & finishes!)
          const acRoll=rng();
          const nAC=streetClutter?(acRoll<0.16?0:acRoll<0.50?1:acRoll<0.84?2:3):(acRoll<0.38?0:1);
          for(let a=0;a<nAC;a++){
            const acM=acChoices[Math.floor(rng()*acChoices.length)];
            const isSplit=(acM===acWhiteMat);
            const aw=isSplit?(0.60+rng()*0.20):(0.46+rng()*0.16);
            const ah=isSplit?(0.48+rng()*0.14):(0.32+rng()*0.10);
            const ad=isSplit?0.36:0.40;
            const slotU=(a===0?(-0.38+rng()*0.26):a===1?(0.10+rng()*0.32):(-0.16+rng()*0.30))*projW;
            const highMount=(rng()<0.32);
            const ay=highMount?(yBot+2.24):(yBot+1.22+rng()*0.16);
            box(body,acM,faceX+ux*slotU+nx*(ad*0.62),ay,faceZ+uz*slotU+nz*(ad*0.62),aw,ah,ad,ry);
          }
          // 3. Organic colorful hanging laundry racks scattered randomly across King's Rd & Yau Man St flats (09/10/20!)
          if(streetClutter && rng()<0.32){
            const lOff=(rng()-.5)*projW*0.58;
            const lPole=0.68+rng()*0.44;
            const lx=faceX+ux*lOff+nx*0.56, lz=faceZ+uz*lOff+nz*0.56, ly=yBot+1.62+rng()*0.58;
            box(body,aluFrame,lx,ly,lz,lPole,0.03,0.03,ry);
            laundrySlots.push([lx, ly-0.02, lz, ry]);
          }
        }
      }
    }
  }

  // --- A. EAST COURTYARD (Yick Cheong E + Fook Cheong S + Yick Fat W — Zone 2 weathered muted palette!) ---
  // Starts directly at Y.cyRes = 4.95 m (flush on top of courtyard awnings — ZERO 3 m blank wall!)
  buildCourtyardFacade(17.77,57.5,17.77,-13.6, 1,0,
    [bayOchre,bayPeach,bayMint,bayCream,bayOchre,bayBlue,bayPeach,bayCream,bayMint,bayOchre,bayBeige,bayCream,bayPeach,bayBlue,bayOchre,bayMint],
    Y.cyNRes,true,{altWhite:bayCream});
  buildCourtyardFacade(33.84,-13.8,32.32,54.6, -1,0,
    [bayRed,bayCream,bayBeige,bayRed,bayCream,bayRed,bayBeige,bayCream,bayRed,bayPeach,bayCream,bayRed,bayBeige,bayCream,bayRed],
    Y.cyNRes,true,{altWhite:bayCream});
  buildCourtyardFacade(18.0,-14.76,33.7,-14.76, 0,1,
    [bayPeach,bayBlue,bayRed,bayCream],
    Y.cyNRes,true,{altWhite:bayCream});

  // --- B. WEST COURTYARD (Montane E + Oceanic E + Oceanic/Fook S + Yick Cheong W — Zone 3 UNIFIED warm beige-grey!) ---
  // Strictly calibrated to 02_montane_courtyard_2024.jpg & 11/12_montane_ext (NO bright blue, NO salmon pink!)
  const montPal=[bayMontA,bayMontB,bayMontC,bayMontD,bayMontA,bayMontB,bayMontSlate,bayMontC,bayMontA,bayMontD,bayMontB,bayMontC,bayMontA,bayMontB];
  buildCourtyardFacade(-19.14,-24.5,-19.53,-9.5, 1,0,[bayMontA,bayMontC,bayMontB],Y.cyNRes+1,true,{altWhite:bayMontC});
  buildCourtyardFacade(-19.50,-9.5,-18.94,52.0, 1,0,montPal,Y.cyNRes,true,{altWhite:bayMontC});
  buildCourtyardFacade(-1.80,57.5,-1.80,-24.0, -1,0,
    [bayMontC,bayMontA,bayMontB,bayMontD,bayMontC,bayMontA,bayMontSlate,bayMontB,bayMontC,bayMontA,bayMontD,bayMontB,bayMontC,bayMontA,bayMontB,bayMontC,bayMontA,bayMontD],
    Y.cyNRes,true,{altWhite:bayMontC});
  buildCourtyardFacade(-19.1,-24.63,-1.8,-24.63, 0,1,
    [bayMontA,bayMontB,bayMontC,bayMontD],Y.cyNRes,true,{altWhite:bayMontC});

  // Continuous full-height external cast-iron & PVC vertical drainage stacks (排水立管) along ALL inner corners & crevices!
  if(!far){
    const pipeCoords=[
      // East Courtyard corners & crevices (pairs of pipes!)
      [18.02,-14.48],[18.24,-14.48],[33.58,-14.48],[33.36,-14.48],
      [18.05,0.0],[18.05,14.0],[18.05,28.0],[18.05,42.0],[18.05,52.0],
      [33.48,0.0],[33.18,14.0],[32.88,28.0],[32.58,42.0],[32.42,51.0],
      // West Courtyard corners & crevices
      [-19.22,-24.25],[-19.00,-24.25],[-2.02,-24.25],[-2.24,-24.25],
      [-19.35,-6.0],[-19.22,8.0],[-19.12,24.0],[-19.02,38.0],[-18.96,49.0],
      [-2.02,-6.0],[-2.02,10.0],[-2.02,26.0],[-2.02,42.0],[-2.02,52.0]
    ];
    for(const [px,pz] of pipeCoords){
      tube(body,darkMetal,px,(Y.deck+Y.roof)/2,pz,0.075,Y.roof-Y.deck,0.075,6);
    }
    box(body,parapetCol,25.8,Y.roof+0.55,-14.55,16.4,1.10,0.45);
  }

  // --- C. KING'S ROAD CURVED NORTH EXTERIOR FACADE (Zone 1 — chalky warm off-white + continuous floor ledges!) ---
  function buildStreetFacade(x0,z0,x1,z1,nStoreys=Y.nRes,pal=[bayKingWhite,bayKingIvory]){
    const dx=x1-x0, dz=z1-z0, len=Math.hypot(dx,dz);
    let nx=dz/len, nz=-dx/len;
    if(nz>0){ nx=-nx; nz=-nz; }
    buildCourtyardFacade(x0,z0,x1,z1,nx,nz,pal,nStoreys,false,{
      yStart:Y.podTop, flH:Y.flH, continuousLedges:true, altWhite:bayKingWhite
    });
  }
  buildStreetFacade(-56.6,-56.3,-50.4,-56.1, Y.nRes+1, [bayKingWhite,bayKingIvory]);
  buildStreetFacade(-50.2,-56.0,-38.6,-51.3, Y.nRes+1, [bayKingWhite,bayKingIvory]);
  buildStreetFacade(-38.6,-51.3,-22.2,-45.6, Y.nRes+1, [bayKingIvory,bayKingWhite]);
  buildStreetFacade(-22.2,-45.6,-10.8,-42.9, Y.nRes+1, [bayKingIvory,bayKingWhite]);
  buildStreetFacade(-10.4,-42.8,  1.2,-40.3, Y.nRes,   [bayFookWarm,bayKingIvory,bayKingWhite]);
  buildStreetFacade(  1.2,-40.3, 17.5,-36.6, Y.nRes,   [bayKingIvory,bayFookWarm,bayKingWhite]);
  buildStreetFacade( 17.5,-36.6, 25.2,-35.6, Y.nRes,   [bayKingWhite,bayKingIvory]);
  buildStreetFacade( 25.2,-35.6, 45.8,-33.8, Y.nRes,   [bayKingWhite,bayKingIvory]);

  // Tightened East Pavilion NE Curved Corner: 5 closely-spaced windows per floor + continuous curved floor ledges (06/09!)
  for(let fl=0;fl<Y.nRes;fl++){
    const yBot=Y.podTop+fl*Y.flH;
    const wy=yBot+1.78;
    for(let s=0;s<6;s++){
      const a0=(s/6)*(pi*0.5), a1=((s+1)/6)*(pi*0.5), am=(a0+a1)/2;
      const chord=2*(CORNER.r+0.24)*Math.sin((a1-a0)/2)+0.06;
      box(body,parapetCol,CORNER.cx+(CORNER.r+0.20)*Math.sin(am),yBot+0.02,CORNER.cz-(CORNER.r+0.20)*Math.cos(am),chord,0.16,0.44,pi-am);
    }
    for(const angDeg of [10,27,45,63,80]){
      const a=angDeg*pi/180, ryC=pi-a;
      const rWin=(angDeg===45)?CORNER.r+0.18:CORNER.r+0.10;
      const wx=CORNER.cx+rWin*Math.sin(a);
      const wz=CORNER.cz-rWin*Math.cos(a);
      box(body,pickWindowMat(false),wx,wy,wz,1.76,1.38,0.16,ryC);
      if(!far){
        if(rng()<0.58){
          const acM=acChoices[Math.floor(rng()*acChoices.length)];
          const da=(rng()-.5)*0.07;
          box(body,acM,CORNER.cx+(rWin+0.18)*Math.sin(a+da),yBot+(rng()<0.25?2.22:1.24),CORNER.cz-(rWin+0.18)*Math.cos(a+da),0.48,0.35,0.34,ryC);
        }
        if(rng()<0.30){
          const em=rng()<0.4?canopyGreen:canopyMetal;
          box(body,em,CORNER.cx+(rWin+0.20)*Math.sin(a),yBot+Y.flH-0.22,CORNER.cz-(rWin+0.20)*Math.cos(a),1.55,0.04,0.38,ryC);
        }
        if(rng()<0.18){
          laundrySlots.push([CORNER.cx+(rWin+0.36)*Math.sin(a), yBot+1.68, CORNER.cz-(rWin+0.36)*Math.cos(a), ryC]);
        }
      }
    }
  }

  // --- D. EAST FLANK (Yau Man St), WEST FLANK (Quarry Bay St) & SOUTH END WALLS ---
  // Yau Man St upper facade includes subtle occasional dusty-rose & chalky off-white plaster patches (20_yauman_2024_04.jpg!)
  buildCourtyardFacade(52.8,-27.0,51.4,24.0, 1,0,[bayKingWhite,bayKingIvory,bayPeach,bayKingWhite,bayKingIvory,bayKingWhite],Y.nRes,false,{continuousLedges:true,altWhite:bayKingWhite});
  buildCourtyardFacade(51.5,24.2,57.1,53.2, 0.98,-0.19,[bayKingWhite,bayKingIvory,bayPeach,bayKingWhite],Y.nRes,false,{continuousLedges:true,altWhite:bayKingWhite});
  buildCourtyardFacade(-56.3,-33.0,-56.7,-56.2, -1,0,[bayKingWhite,bayKingIvory],Y.nRes+1,false,{altWhite:bayKingWhite});
  buildCourtyardFacade(-52.5,-30.6,-52.5,-33.1, -1,0,[bayKingIvory],Y.nRes+1,false,{altWhite:bayKingWhite});
  buildCourtyardFacade(-37.65,-17.7,-37.73,-30.6, -1,0,[bayMontC,bayMontA,bayMontB],Y.nRes+1,false,{altWhite:bayMontC});
  buildCourtyardFacade(-45.85,-9.3,-45.95,-17.4, -1,0,[bayMontA,bayMontB],Y.nRes+1,false,{altWhite:bayMontC});
  buildCourtyardFacade(-45.8,-1.3,-45.8,-9.2, -1,0,[bayMontB,bayMontA],Y.nRes,false,{altWhite:bayMontC});
  buildCourtyardFacade(-38.2,14.5,-38.2,-1.3, -1,0,[bayMontB,bayMontA,bayMontC],Y.nRes,false,{altWhite:bayMontC});
  buildCourtyardFacade(-41.9,19.8,-41.9,14.6, -1,0,[bayMontA,bayMontB],Y.nRes,false,{altWhite:bayMontC});
  buildCourtyardFacade(-39.4,25.8,-39.4,19.9, -1,0,[bayMontB,bayMontA],Y.nRes,false,{altWhite:bayMontC});
  buildCourtyardFacade(-36.7,31.7,-36.8,25.8, -1,0,[bayMontA,bayMontB],Y.nRes,false,{altWhite:bayMontC});
  buildCourtyardFacade(-33.6,40.5,-33.7,31.8, -1,0,[bayMontB,bayMontC],Y.nRes,false,{altWhite:bayMontC});
  buildCourtyardFacade(-29.5,52.4,-29.6,40.6, -1,0,[bayMontA,bayMontB],Y.nRes,false,{altWhite:bayMontC});
  // South end-gables of the 3 arms (+Z faces)
  buildCourtyardFacade(-29.5,52.52,-19.0,52.48, 0,1,[bayMontA,bayMontB],Y.nRes,false,{altWhite:bayMontC});
  buildCourtyardFacade(-1.7,58.18,17.7,58.18,   0,1,[bayCream,bayOchre,bayPeach,bayMint],Y.nRes,false,{altWhite:bayCream});
  buildCourtyardFacade(32.4,55.18,56.8,53.80,   0,1,[bayKingWhite,bayRed,bayCream,bayBeige],Y.nRes,false,{altWhite:bayCream});

  // =========================================================================
  // 7. PATCHWORK ROOFTOPS, EAST PAVILION ROUNDED CROWN, SKYLINE PENTHOUSES & PARAPETS
  // =========================================================================
  function addPolyParapet(poly,yRoof,yTop){
    const ph=yTop-yRoof, yc=yRoof+ph/2, t=0.42;
    for(let i=0;i<poly.length;i++){
      const [x0,z0]=poly[i],[x1,z1]=poly[(i+1)%poly.length];
      const len=Math.hypot(x1-x0,z1-z0);
      if(len<0.5) continue;
      const ang=Math.atan2(z0-z1,x1-x0);
      box(roof,parapetCol,(x0+x1)/2,yc,(z0+z1)/2,len+t,ph,t,ang);
    }
  }
  slab(roof,roofBase,POLY_OCEANIC,Y.ocRoof,0.14);
  slab(roof,roofBase,POLY_MONTANE,Y.roof,0.14);
  slab(roof,roofBase,POLY_FOOK,Y.roof,0.14);
  slab(roof,roofBase,POLY_YICK_CHEONG,Y.roof,0.14);
  slab(roof,roofBase,POLY_YICK_FAT,Y.roof,0.14);

  const OUTER_PARAPET_LOW=[
    [-19.53,-9.55],[-18.92,52.47],[-29.55,52.57],[-29.66,40.58],[-33.62,40.62],
    [-33.71,31.77],[-36.76,31.80],[-36.81,25.79],[-39.35,25.82],[-39.41,19.84],
    [-41.89,19.87],[-41.94,14.60],[-38.09,14.56],[-38.25,-1.37],[-45.74,-1.29],[-45.82,-9.27]
  ];
  addPolyParapet(OUTER_PARAPET_LOW,Y.roof,Y.parapet);
  addPolyParapet(POLY_OCEANIC,Y.ocRoof,Y.ocParapet);
  addPolyParapet([
    [-10.63,-42.92],[1.24,-40.35],[17.47,-36.63],[25.17,-35.64],[36.25,-34.55],
    [45.96,-33.76],[47.63,-33.50],[49.15,-32.98],[50.36,-32.31],[51.28,-31.43],
    [52.15,-30.29],[52.65,-28.80],[52.87,-27.29],[51.41,24.09],[51.55,31.63],
    [52.07,37.11],[52.96,41.95],[54.82,47.78],[57.27,53.69],[49.32,53.52],
    [49.26,54.98],[41.32,54.80],[41.31,55.44],[32.30,55.16],[33.86,-14.76],
    [17.78,-14.76],[17.77,58.18],[-1.80,58.19],[-1.79,-24.64],[-10.39,-24.63]
  ],Y.roof,Y.parapet);

  // Raised curved rooftop crown & moulded parapet coping atop East Pavilion NE corner (09_yc_yf_2022_1 & 05_fook_cheong!)
  for(let s=0;s<8;s++){
    const a0=(s/8)*(pi*0.52)-0.02, a1=((s+1)/8)*(pi*0.52)-0.02, am=(a0+a1)/2;
    const chord=2*(CORNER.r+0.10)*Math.sin((a1-a0)/2)+0.08;
    box(roof,parapetCol,CORNER.cx+CORNER.r*Math.sin(am),Y.parapet+0.92,CORNER.cz-CORNER.r*Math.cos(am),chord,1.88,0.48,pi-am);
    box(roof,concreteSlab,CORNER.cx+(CORNER.r+0.18)*Math.sin(am),Y.parapet+1.88,CORNER.cz-(CORNER.r+0.18)*Math.cos(am),chord+0.08,0.18,0.72,pi-am);
  }
  // Stepped corner crown bulkhead & King's Road skyline lift-machine rooms, stair houses & water tanks (05/09/10!)
  box(roof,parapetCol,44.2,Y.roof+2.20,-26.8,6.2,4.20,5.6,-0.08);
  box(roof,roofPatchB,44.2,Y.roof+4.36,-26.8,6.5,0.18,5.9,-0.08);
  for(const [px,py,pz,pw,ph,pd,ang] of [
    [33.5,Y.roof,  -30.8, 6.2,3.4,4.2, -0.09], // Yick Fat N lift house
    [21.0,Y.roof,  -32.2, 5.8,3.6,4.0, -0.15], // Fook Cheong E stair house
    [ 6.5,Y.roof,  -34.5, 6.6,3.8,4.6, -0.21], // Fook Cheong Mid lift machine room
    [-5.5,Y.roof,  -37.2, 5.4,3.2,4.2, -0.22], // Fook Cheong W stair bulkhead
    [-19.5,Y.ocRoof,-41.2, 6.0,3.4,4.4, -0.31], // Oceanic E rooftop water tank house
    [-33.5,Y.ocRoof,-45.2, 6.8,3.6,4.8, -0.33], // Oceanic Mid lift room
    [-47.5,Y.ocRoof,-50.2, 5.6,3.0,4.2, -0.38]  // Oceanic NW corner stair crown
  ]){
    box(roof,parapetCol,px,py+ph*0.5,pz,pw,ph,pd,ang);
    box(roof,roofPatchB,px,py+ph+0.09,pz,pw+0.25,0.18,pd+0.25,ang);
    // Rooftop rectangular water tank / AC chiller box on penthouse
    box(roof,kingWhite,px+1.2,py+ph+0.68,pz,2.2,1.05,1.8,ang);
  }

  const roofMats=[roofPatchA,roofPatchB,roofRust,roofMint,parapetCol];
  const rRng=hk.rng(19720701);
  for(let rz=-4;rz<=52;rz+=7.2){
    const rm=roofMats[Math.floor(rRng()*roofMats.length)];
    box(roof,rm,8.0,Y.roof+0.18,rz,16.6,0.08,6.4);
    if(Math.abs(rz-8)<4||Math.abs(rz-30)<4||Math.abs(rz-48)<4){
      box(roof,parapetCol,7.8,Y.roof+1.65,rz,5.8,3.10,4.6);
      box(roof,roofPatchB,7.8,Y.roof+3.28,rz,6.0,0.16,4.8);
    }
  }
  for(let rz=-20;rz<=48;rz+=7.6){
    const rm=roofMats[Math.floor(rRng()*roofMats.length)];
    box(roof,rm,42.5,Y.roof+0.18,rz,14.8,0.08,6.8);
    if(Math.abs(rz+5)<4||Math.abs(rz-20)<4||Math.abs(rz-42)<4){
      box(roof,parapetCol,42.2,Y.roof+1.65,rz,5.6,3.10,4.4);
      box(roof,roofRust,42.2,Y.roof+3.28,rz,5.8,0.16,4.6);
    }
  }
  for(let rz=-4;rz<=46;rz+=7.8){
    const rm=roofMats[Math.floor(rRng()*roofMats.length)];
    box(roof,rm,-28.2,Y.roof+0.18,rz,13.0,0.08,6.6);
    if(Math.abs(rz-4)<4||Math.abs(rz-26)<4){
      box(roof,parapetCol,-27.5,Y.roof+1.65,rz,5.2,3.10,4.2);
      box(roof,roofPatchA,-27.5,Y.roof+3.28,rz,5.4,0.16,4.4);
    }
  }
  box(roof,roofMint,12.5,Y.roof+0.18,-27.5,9.5,0.08,11.0);
  box(roof,roofMint,24.5,Y.roof+0.18,-25.0,8.2,0.08,12.5);
  box(roof,parapetCol,4.5,Y.roof+1.75,-28.5,6.8,3.30,5.2);
  box(roof,parapetCol,-36.0,Y.ocRoof+1.75,-41.5,7.2,3.30,5.8);

  // Rooftop domes (LandsD ortho_z19.png) & ONLY the 3 East Courtyard vent shafts (REMOVED erroneous Montane vent shafts!)
  const DOME_POS=[
    [41.8, Y.roof+0.14, -25.2],
    [13.5, Y.roof+0.14, -22.5],
    [-25.5, Y.ocRoof+0.14, -36.5]
  ];
  const VENT_POS=[
    [25.4, Y.deck, 38.0], [25.4, Y.deck, 21.0], [25.4, Y.deck, 3.0]
  ];
  if(far){
    for(const [dx,dy,dz] of DOME_POS) tube(roof,kingWhite,dx,dy+1.7,dz,1.95,3.4,1.55,10);
    for(const [vx,vy,vz] of VENT_POS) box(body,ventMint,vx,vy+0.78,vz,3.6,1.56,5.6);
    box(base,awningGreen,19.1,4.45,20.0,2.6,0.20,64.0);
    box(base,awningTeal,31.6,4.45,20.0,2.6,0.20,64.0);
    box(base,awningTeal,-17.8,4.45,16.0,2.6,0.20,66.0);
    box(base,awningGreen,-3.2,4.45,16.0,2.6,0.20,66.0);
    box(base,eastRedSign,50.9,5.4,-31.7,4.2,2.2,0.18,-pi/4);
    box(base,curbMat,25.4,0.62,55.2,6.0,1.25,2.8);
    box(base,curbMat,-10.4,0.62,52.2,6.0,1.25,2.8);
  }

  // =========================================================================
  // 8. CLOSE-UP DETAILS & ALL 6 BLENDER 5.2.6 ASSETS (mapExterior & viewer ONLY!)
  // =========================================================================
  let nightRefs=null;
  if(!far&&window.monsterBldgDetails){
    nightRefs=window.monsterBldgDetails(kit,{
      Y,CORNER,DOME_POS,VENT_POS,bayCanopySlots,laundrySlots,isViewer,ymSlopeY,
      kingWhite,parapetCol,concreteSlab,darkConcrete,podiumStucco,bayPeach,
      ventMint,awningTeal,awningGreen,aluFrame,darkMetal,rustMetal,canopyMetal,canopyGreen,
      steelPipe,acBoxMat,acWhiteMat,acRustMat,eastRedSign,curbMat,shopGlass,innerDark,shopGlow,
      arabicaWhite,arcadeCeil,arcadeLight,nightWarm,nightCool,nightSoft,winNiche,winDayA,
      zebraYellow,roadWhite,GLSL_NOISE,LOCAL_N
    });
  }

  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.10:1.0;
    nightWarm.emissiveIntensity=isNight?1.55:0.42;
    nightCool.emissiveIntensity=isNight?1.35:0.36;
    nightSoft.emissiveIntensity=isNight?1.30:0.38;
    nightWarmSide.emissiveIntensity=isNight?1.55:0.42;
    nightCoolSide.emissiveIntensity=isNight?1.35:0.36;
    nightSoftSide.emissiveIntensity=isNight?1.30:0.38;
    shopGlow.emissiveIntensity=isNight?1.45:0.45;
    arabicaWhite.emissiveIntensity=isNight?1.10:0.16;
    arcadeLight.emissiveIntensity=isNight?1.65:0.85;
    if(nightRefs&&nightRefs.setNight) nightRefs.setNight(isNight);
  };

  // =========================================================================
  // 9. CAMERA VIEWS (matching landmark.json views list + Round 2 photo angles!)
  // =========================================================================
  return done({
    orbit:         {target:[4,27,2],          theta:0.46,  phi:1.04, span:126, frameWidth:152},
    courtyard:     {target:[25.4,43.0,0.0],   theta:0.0,   phi:2.64, distance:44.0, fieldOfView:76,
                    note:"益昌大廈與益發大廈東中庭仰望 · 十九層風化彩色凸窗與鐵窗花籠峽谷"},
    podium:        {target:[25.4,3.4,24.0],   theta:0.05,  phi:1.61, distance:23.0, fieldOfView:62,
                    note:"益昌大廈架高污舊細格水泥磚平台、2020白籠剝落通風井、% Arabica、暖光商舖斜簷篷與熱帶綠植"},
    stairs:        {target:[25.4,13.6,16.0],  theta:0.0,   phi:1.835,distance:46.2, fieldOfView:68,
                    note:"東中庭南端八級舊化混凝土階梯、不鏽鋼管欄杆扶手與兩翼彩色凸窗"},
    kingsrd:       {target:[4.0,25.0,-38.0],  theta:2.82,  phi:1.46, distance:84.0, fieldOfView:52,
                    note:"英皇道北向弧形正立面、連續水平層板、西端行人天橋、電車雙軌與西行城巴"},
    corner:        {target:[48.5,7.8,-29.8],  theta:2.35,  phi:1.47, distance:26.5, fieldOfView:50,
                    note:"英皇道與祐民街交界益發大廈弧形轉角 · 東匯坊瘦高3D招牌與深凹商場入口"},
    yauman:        {target:[55.4,6.4,4.0],    theta:3.03,  phi:1.72, distance:26.2, fieldOfView:62,
                    note:"祐民街實景街貌 · 紅磚行人路、對面綠樹行道、豐達西藥房、大業茶餐廳、路邊綠帆布檔口與錯落上層外牆"},
    "yauman-congee":{target:[52.5,3.35,-20.5],theta:1.54,  phi:1.68, distance:7.2,  fieldOfView:62,
                    note:"祐民街 2 號金峰靚靚粥麵 · 暖黃燈箱、圓球燈泡與上方大型金屬抽油煙風管組"},
    "yauman-daih": {target:[52.2,2.15,-4.8],  theta:1.50,  phi:1.58, distance:4.7,  fieldOfView:64,
                    note:"祐民街 8 號大業特色粉麵茶餐廳 · 垂直「營業中 飯麵」燈箱、密排餐牌、膠簾與紅膠櫈"},
    "yauman-shops":{target:[52.1,2.75,3.3],   theta:1.56,  phi:1.63, distance:7.6,  fieldOfView:64,
                    note:"祐民街 New Asia Mart 與凱運裝修水電工程 · 米黃底紅字書法燈箱、大型生鏽圓抽氣扇與潔具陳列"},
    "yauman-salon":{target:[51.9,2.95,14.1],  theta:1.56,  phi:1.64, distance:7.6,  fieldOfView:64,
                    note:"祐民街 20 號 Salon 與祐民五金漆油 · 旋轉燈柱、三台冷氣外機與白底紅字橫額配帶小門鐵閘"},
    montane:       {target:[-10.4,43.0,-4.0], theta:0.0,   phi:2.64, distance:44.0, fieldOfView:76,
                    note:"海山樓與海景樓西庭院仰望 · 暖米灰風化混凝土凸窗與密集冷氣花籠"},
    "lobby-montane":{target:[-12.4,2.75,-21.5],theta:pi-0.01,phi:1.58,distance:13.2, fieldOfView:66,
                    note:"海山樓半開放穿堂大堂 · 左側暖光管理處、米啡光面磚柱、水磨石菱格地與條紋天花圓燈"},
    "lobby-yickfat":{target:[24.6,2.6,-28.0], theta:0.02,  phi:1.56, distance:11.0, fieldOfView:64,
                    note:"益發大廈穿堂走廊 · 高光澤啡磚牆、拉絲不鏽鋼信箱陣、淺灰花崗岩地磚與鰂魚涌寵物診所"},
    roofs:         {target:[2.0,55.0,-2.0],   theta:0.28,  phi:0.42, span:134, frameWidth:156},
    night:         {target:[25.4,42.0,2.0],   theta:0.0,   phi:2.62, distance:43.0, fieldOfView:76,
                    lightScale:[0.16,0.20,0.14], exposure:1.25,
                    note:"怪獸大廈東中庭萬家燈火夜景 · 暖黃與冷白住戶窗光"}
  });
};
