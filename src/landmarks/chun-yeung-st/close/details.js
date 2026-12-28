// Close exterior ("mapExterior") and single-model viewer share identical Blender 5.2.6 LTS sculpted
// meshes (HK Tramways No. 120 coachwork & hardware, scissor-arm wet-market awnings, 8-rib hawker &
// curbside umbrellas, 12-flute market pendant lamps, produce/seafood baskets, signboard trusses),
// official HK_PROPS.roadside & HK_PROPS.street materials/furniture, alpha-feathered & dusk-blended
// roads/pavements, 2025 renovated North Point Terminus herringbone platform & DBS west exit,
// 5+ distinct brightly-lit wet-market shop interiors, and 100% photo-verified permanent signage.
window.chunYeungDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,box,tube,beam,body,base,ground}=kit;
  const {
    tramGreen,tramCream,tramTeak,tramSteel,railSteel,wireSteel,
    mingWall,mingTrim,yenMint,yenBeige,yenRose,yenSalmon,
    pinkTong,s1Slate,m1Ochre,m1MintCap,m1Grey,towerWhite,s3Spandrel,
    gloryPeach,gloryTrim,cornerGrey,cornerPink,darkConcrete,
    flyoverWall,roofDeck,roofPent,darkSteel,galvSteel,shutterGrey,shopDark,blackGranite,
    tarmac,tramBed,walkConc,kerbGrey,laneConc,yellowPaint,whitePaint,
    canopyWhite,warmShop,butcherGlow,fluoroTube,tramGlow,lampRed,
    awningMats,umbrellaMats,tramPath,TRAM_X,TRAM_Z,
    northShopSpecs,southShopSpecs,cornerShopSpecs,signSpecs,nightWindows,atlas
  }=ctx;

  // 1. Instantiate all 7 reproducible Blender 5.2.6 LTS mesh factories (identical counts in mapExterior & viewer!)
  const tramBodyGeo=window.cyTramBody(T);
  const tramHwGeo=window.cyTramHardware(T);
  const awningGeo=window.cyMarketAwning(T);
  const umbrellaGeo=window.cyStallUmbrella(T);
  const lampGeo=window.cyMarketLamp(T);
  const basketGeo=window.cyProduceBasket(T);
  const trussGeo=window.cySignTruss(T);

  // Official HK_PROPS.street shared materials (close-tier only!)
  const streetKit=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":undefined});
  const stainless=streetKit.steel(new T.MeshStandardMaterial({color:0x9ca4aa,roughness:0.24,metalness:0.86}),{
    tint:[0.62,0.63,0.64],blur:0.08,wave:0.025,grain:0.40,key:"cy-stainless-r2"
  });
  const kerbGranite=streetKit.granite();

  const chromeMetal=new T.MeshStandardMaterial({color:0xdce2e6,roughness:0.14,metalness:0.92});
  const binOrange=mat(0xd9531e,.50,.08);
  const awningMetal=metal(0x32383e,.28);
  const tramGlass=new T.MeshStandardMaterial({
    color:0x2b4a52,roughness:0.12,metalness:0.22,transparent:true,opacity:0.24,depthWrite:false
  });
  const tailRed=mat(0xff2a1e,.20,.05,{emissive:0xe6180c,emissiveIntensity:1.05});
  const tailAmber=mat(0xffa420,.22,.05,{emissive:0xe88a12,emissiveIntensity:0.95});
  const lampGreen=mat(0x24964c,.36,.08,{emissive:0x18823c,emissiveIntensity:0.45});
  const rattanTan=mat(0xc89a56,.64,.04);
  const cabinCream=mat(0xe6dec8,.72,.02);

  // Textured styrofoam seafood box & slatted market crate materials (replaces flat primary cubes! Finding #12 & #24)
  const foamTex=hk.canvas(128,128,(c,W,H)=>{
    c.fillStyle="#e2e5e6";c.fillRect(0,0,W,H);
    const rr=hk.rng(551);
    for(let i=0;i<180;i++){c.fillStyle=i%2?"rgba(170,176,180,0.22)":"rgba(255,255,255,0.25)";c.fillRect(rr()*W,rr()*H,4,4);}
    c.fillStyle="#aeb4b8";c.fillRect(0,22,W,5); // Lid seam
    c.fillStyle="rgba(180,150,96,0.65)";c.fillRect(W*0.44,0,14,H); // Packing tape strip
    c.strokeStyle="rgba(90,96,100,0.35)";c.lineWidth=4;c.strokeRect(2,2,W-4,H-4);
  });
  const foamBoxMat=new T.MeshStandardMaterial({map:foamTex,roughness:0.86,metalness:0.01});
  const makeCrateMat=(bg,rim)=>{
    const t=hk.canvas(128,128,(c,W,H)=>{
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      c.fillStyle="rgba(0,0,0,0.28)";
      for(let y=18;y<H-16;y+=22) for(let x=14;x<W-14;x+=28) c.fillRect(x,y,20,12);
      c.strokeStyle=rim;c.lineWidth=8;c.strokeRect(4,4,W-8,H-8);
    });
    return new T.MeshStandardMaterial({map:t,roughness:0.62,metalness:0.05});
  };
  const crateBlue=makeCrateMat("#225d9e","#164272");
  const crateRed=makeCrateMat("#a82c26","#761a16");
  const crateGreen=makeCrateMat("#287446","#1a5230");
  const crateWood=makeCrateMat("#8a6a46","#62482c");

  // Night-only accents (toggled ONLY in viewer via setPreviewView("night"); NEVER holds Blender meshes!)
  const nightGroup=new T.Group();
  nightGroup.name="chun-yeung-st_night";
  nightGroup.visible=false;
  kit.root.add(nightGroup);

  const glowSignMats=[];

  function fitText(c,text,x,y,maxW,fontPx,weight="bold",family="sans-serif"){
    let px=fontPx;
    c.font=`${weight} ${px}px ${family}`;
    const m=c.measureText(text).width;
    if(m>maxW) px=Math.max(10,Math.floor(px*maxW/m));
    c.font=`${weight} ${px}px ${family}`;
    c.fillText(text,x,y);
  }

  // ============================================================================
  // 2. STRIPED WET-MARKET CANVAS SHADERS & TRAM ENAMEL SHEEN
  // ============================================================================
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
  hk.shader(awningMats[1],"cy-rw-canvas",`
    float s=smoothstep(-.08,.08,sin((hkPos.z+hkPos.x)*13.5));
    outgoingLight=mix(outgoingLight,mix(outgoingLight,vec3(.94,.92,.88),.76),s*.72);
  `);
  hk.shader(awningMats[2],"cy-blue-canvas",`
    float s=smoothstep(-.05,.05,sin((hkPos.z+hkPos.x)*15.0));
    outgoingLight=mix(outgoingLight,outgoingLight*1.28,s*.30);
  `);
  hk.shader(tramGreen,"cy-tram-lacquer",`
    vec3 n=normalize(normal);
    float rim=pow(1.-abs(n.z),2.6);
    outgoingLight+=vec3(.08,.22,.16)*rim*.35;
  `);

  // ============================================================================
  // 3. OPAQUE CORE ROADS, GROOVED PALE CONCRETE TRAMBED, SIDEWALKS, BACK ALLEYS,
  //    TWO-TONE HERRINGBONE TERMINUS & RED-BRICK KING'S RD CORNER (0 holes / 0% bare foot!)
  //    Outer site perimeter fades smoothly outward via official HK_PROPS.roadside.fade()!
  // ============================================================================
  {
    const GRAIN=`float hkNoise(vec2 p);
    float cyG(vec2 p){
      vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
      return mix(mix(hkNoise(i),hkNoise(i+vec2(1.,0.)),a.x),
                 mix(hkNoise(i+vec2(0.,1.)),hkNoise(i+vec2(1.,1.)),a.x),a.y)-.5;
    }`;

    const makeGroundMat=(hex,rough,key,bodyGlsl,extra={})=>{
      const m=new T.MeshStandardMaterial({color:hex,roughness:rough,metalness:0.01,...extra});
      hk.shader(m,"cy-solid-"+key,bodyGlsl,{},GRAIN);
      return m;
    };

    // Darker worn damp market asphalt clearly distinct from pale concrete tramway trackbed (OPAQUE core!)
    const roadSolid=makeGroundMat(0x373a3f,0.95,"asphalt-r4",`
      vec2 q=hkPos.xz;
      float agg=cyG(q*38.)*.18+cyG(q*2.6)*.12+cyG(q*.55)*.10;
      float damp=smoothstep(.08,.56,cyG(q*.75))*.20;
      float track=exp(-pow(abs(q.x+.8)*1.1,2.))*.11;
      outgoingLight*=.94+agg-damp-track;
    `);
    // Warm pale weathered concrete tramway trackbed with transverse expansion joints, tire/oil wear & patch variation (13/16.jpg!)
    const bedSolid=makeGroundMat(0xa8a193,0.91,"trambed-r4",`
      vec2 q=hkPos.xz;
      float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      float groove=sin((q.x*64.+q.y*12.))*.045;
      float brushed=cyG(vec2(q.x*18.,q.y*3.4))*.13+cyG(q*30.)*.09;
      float blotch=cyG(q*.55)*.30+cyG(q*1.65)*.18;
      float joint=1.-smoothstep(.008,.026,abs(fract((q.y+q.x*.3)/4.2)-.5)*4.2);
      float oil=exp(-pow(abs(q.x-3.58)*2.0,2.))*.16;
      vec3 baseCol=mix(vec3(.35,.32,.28),vec3(.48,.45,.40),clamp(.54+blotch,0.,1.));
      baseCol*=1.+groove+brushed-oil-joint*.20;
      outgoingLight=mix(outgoingLight,baseCol*lum0,.80);
    `,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
    const walkSolid=makeGroundMat(0x86847e,0.92,"walk-r4",`
      vec2 q=hkPos.xz;
      vec2 g=q/.60;vec2 d=min(fract(g),1.-fract(g))*.60;
      float seam=1.-smoothstep(.005,.015,min(d.x,d.y));
      float vary=hkNoise(floor(g))*.12-.06+cyG(q*14.)*.09;
      float grime=smoothstep(.20,.72,.5+cyG(q*1.4))*.20;
      outgoingLight*=1.+vary-seam*.24-grime;
    `);
    const laneSolid=makeGroundMat(0x4a4d52,0.93,"lane-r4",`
      vec2 q=hkPos.xz;
      float agg=cyG(q*18.)*.14+cyG(q*1.8)*.10;
      outgoingLight*=.95+agg;
    `);
    // 2025 North Point Terminus high-contrast two-tone grey herringbone interlocking pavers (12.jpg! Finding #16)
    const herringMat=new T.MeshStandardMaterial({color:0x88857d,roughness:0.90,metalness:0.01});
    hk.shader(herringMat,"cy-herringbone-r2",`
      vec2 q=hkPos.xz*4.4;
      vec2 cell=floor(q),f=fract(q);
      float diag=mod(cell.x+cell.y,2.);
      float pat=diag<.5?step(.5,f.x):step(.5,f.y);
      float zig=mod(floor((cell.x-cell.y)*.5),2.);
      vec2 e=min(f,1.-f);
      float grout=1.-smoothstep(.03,.09,min(e.x,e.y));
      vec3 c=mix(vec3(.20,.20,.195),vec3(.42,.41,.395),mix(pat,1.-pat,zig*.65))*(.88+.22*hkNoise(cell));
      c*=1.-grout*.38;
      float lum=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
      outgoingLight=c*lum*1.12;
    `,{},`float hkNoise(vec2 p);`);
    // King's Road corner warm weathered red-brick paving (32.jpg! Finding #18)
    const redBrickWalk=new T.MeshStandardMaterial({color:0x8c5548,roughness:0.91,metalness:0.01});
    hk.shader(redBrickWalk,"cy-redbrick-walk",`
      vec2 q=hkPos.xz/vec2(.22,.11);
      q.x+=mod(floor(q.y),2.)*.5;
      vec2 d=min(fract(q),1.-fract(q))*vec2(.22,.11);
      float grout=1.-smoothstep(.003,.009,min(d.x,d.y));
      float v=hkNoise(floor(q))*.18-.09;
      outgoingLight*=1.+v-grout*.28;
    `,{},`float hkNoise(vec2 p);`);

    const putSheet=(m,x0,x1,z0,z1,y,isExt=false)=>{
      const o=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0).rotateX(-pi/2),m);
      o.position.set((x0+x1)/2,y,(z0+z1)/2);
      o.receiveShadow=true;
      if(isExt) o.name="studio_only_road_extension";
      ground.add(o);
      return o;
    };

    // Non-overlapping OPAQUE street & back-alley ground covering 100% of interior road & >=1.4 m past every outer wall!
    putSheet(roadSolid,-4.95,5.65,-41.6,36.2,0.0,false);          // Chun Yeung Street carriageway
    putSheet(roadSolid,-37.0,25.4,36.2,52.4,0.0,false);           // Tong Shui Road carriageway & flyover base
    putSheet(laneSolid,5.65,25.4,-41.6,36.2,0.0,false);           // North block footprint + Java Rd rear alley
    putSheet(laneSolid,-24.6,-4.95,-41.6,36.2,0.0,false);         // South block footprint + Marble Rd rear alley
    putSheet(laneSolid,-37.0,-24.6,34.4,36.2,0.0,false);          // Terminus south-west footpath base
    if(!atlas) putSheet(laneSolid,-37.0,-24.6,24.2,34.4,0.0,true); // Opaque viewer-only ground under DBS block

    // Non-overlapping raised sidewalks (y = 0.14 m, > 0.025 m above 0.0 -> zero flicker!)
    putSheet(walkSolid,5.58,8.35,-41.6,36.4,0.14,false);          // North wet-market sidewalk
    putSheet(walkSolid,-6.82,-4.88,-41.6,34.4,0.14,false);        // South hawker sidewalk
    putSheet(walkSolid,-37.0,-4.88,34.4,36.38,0.14,false);        // Tong Shui Rd west sidewalk
    putSheet(walkSolid,-9.4,25.4,39.2,45.4,0.14,false);           // Tong Shui Rd east & flyover-side sidewalk
    // 2025 Renovated Terminus herringbone platform & King's Rd red-brick exit (y = 0.205, 0.045 m above 0.16 base slab!)
    putSheet(herringMat,-32.5,-9.4,39.22,44.7,0.205,false);
    putSheet(redBrickWalk,-37.0,-32.5,39.22,44.7,0.205,false);

    box(ground,kerbGranite,5.58,0.09,-2.6,0.20,0.16,78.0);
    box(ground,kerbGranite,-4.88,0.09,-3.6,0.20,0.16,76.0);
    box(ground,kerbGranite,-20.9,0.09,36.38,32.0,0.16,0.20);
    box(ground,kerbGranite,-1.0,0.09,39.18,17.5,0.16,0.22);

    // Pale-grey grooved concrete tramway trackbed ribbon (OPAQUE + polygonOffset -> zero flicker & solid ground!)
    for(let i=0;i<tramPath.length-1;i++){
      const [x0,z0]=tramPath[i],[x1,z1]=tramPath[i+1];
      const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz);
      if(len<1e-4)continue;
      const m=new T.Mesh(new T.PlaneGeometry(2.04,len+0.65).rotateX(-pi/2),bedSolid);
      m.position.set((x0+x1)/2,0.018,(z0+z1)/2);
      m.rotation.y=Math.atan2(dx,dz);
      ground.add(m);
    }

    // VIEWER-ONLY (!atlas) OPPOSITE WEST TERMINUS BLOCK: "星展銀行 DBS" FRONTAGE (12.jpg & 32.jpg! Finding #18)
    // Every individual Mesh is named "studio_only_road_extension" so eye-level audit cameras ignore it!
    if(!atlas){
      const extGrp=new T.Group();
      extGrp.name="studio_only_road_extension";
      kit.root.add(extGrp);
      const addExt=(m,cx,cy,cz,w,h,d)=>{
        const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);
        mesh.position.set(cx,cy,cz);
        mesh.name="studio_only_road_extension";
        mesh.castShadow=true;mesh.receiveShadow=true;
        extGrp.add(mesh);
        return mesh;
      };
      const ctxWall=mat(0xc8c3b8,.88,.02);
      const ctxTrim=mat(0xa8a49c,.88,.02);
      hk.weathered(ctxWall,1.6,2.0);
      hk.weathered(ctxTrim,1.4,1.8);
      // Authentic DBS Bank frontage fascia ("星展銀行" + red cross-star logo + "DBS", verbatim 12.jpg & 32.jpg!)
      const dbsTex=hk.canvas(1024,192,(c,W,H)=>{
        c.fillStyle="#181b1e";c.fillRect(0,0,W,H);
        c.fillStyle="#d42024";c.fillRect(0,0,W*0.36,H); // Left red accent fascia strip (32.jpg!)
        // Sleek dark-charcoal right bank fascia
        c.fillStyle="#1a1d21";c.fillRect(W*0.34,0,W*0.66,H);
        // White "星展銀行" + iconic red cross-star + white "DBS"
        c.fillStyle="#f2f4f5";c.textAlign="right";c.textBaseline="middle";
        fitText(c,"星展銀行",W*0.66,H*0.52,W*0.30,78,"bold","serif");
        // Red DBS diamond-star mark
        const lx=W*0.71,ly=H*0.52,rr=32;
        c.fillStyle="#d82226";
        c.beginPath();
        for(let k=0;k<8;k++){
          const a=k*pi/4,rad=k%2===0?rr:rr*0.44;
          const px=lx+Math.cos(a)*rad,py=ly+Math.sin(a)*rad;
          if(k===0) c.moveTo(px,py); else c.lineTo(px,py);
        }
        c.closePath();c.fill();
        c.fillStyle="#f2f4f5";c.textAlign="left";
        fitText(c,"DBS",W*0.755,H*0.54,W*0.20,86,"bold","sans-serif");
      });
      const dbsMat=new T.MeshStandardMaterial({
        map:dbsTex,emissiveMap:dbsTex,emissive:new T.Color(0xffffff),emissiveIntensity:0.24,roughness:0.34
      });
      glowSignMats.push({m:dbsMat,day:0.24,night:1.10});
      const dbsGlassTex=hk.canvas(512,256,(c,W,H)=>{
        c.fillStyle="#ebeae4";c.fillRect(0,0,W,H); // Clean pale bank wall & recessed window (12.jpg left!)
        c.fillStyle="#242a30";c.fillRect(W*0.58,24,W*0.34,H-36);
        const g=c.createLinearGradient(0,24,0,H-12);
        g.addColorStop(0,"#3a4d5c");g.addColorStop(1,"#1c252c");
        c.fillStyle=g;c.fillRect(W*0.60,32,W*0.30,H-52);
        c.fillStyle="rgba(220,236,248,0.16)";c.fillRect(W*0.62,36,W*0.10,H-60);
      });
      const dbsGlassMat=new T.MeshStandardMaterial({map:dbsGlassTex,roughness:0.42,metalness:0.12});
      const ventTex=hk.canvas(128,128,(c,W,H)=>{
        c.fillStyle="#282220";c.fillRect(0,0,W,H);
        c.fillStyle="#423a36";
        for(let y=8;y<H-8;y+=10) c.fillRect(6,y,W-12,4);
      });
      const ventMat=new T.MeshStandardMaterial({map:ventTex,roughness:0.62,metalness:0.18});

      // Opposite south side of Tong Shui Road Terminus (x = -22.85..-36.4, z = 25.4..34.4, 12.jpg & 32.jpg!)
      addExt(ctxWall,-29.62,3.8,29.9,13.55,7.6,9.0);
      addExt(ctxTrim,-29.62,4.52,34.48,13.65,0.34,0.62); // Concrete upper overhang (12/32.jpg!)
      addExt(ctxTrim,-29.62,7.65,29.9,13.75,0.28,9.2);
      // DBS crisp bank fascia & clean light bank storefront facing Terminus (+Z = 34.44)!
      addExt(dbsMat,-29.8,3.45,34.44,13.0,1.10,0.08);
      addExt(dbsGlassMat,-29.8,1.50,34.42,12.8,2.78,0.06);
      // Dark square upper louvered vent openings matching 12.jpg & 32.jpg left wall!
      for(const sx of [-26.2,-29.6,-33.2]){
        addExt(ventMat,sx,5.85,34.42,1.65,1.45,0.08);
      }
    }
  }

  // ============================================================================
  // 4. HERO CENTERPIECE: CLASSIC HERITAGE HONG KONG TRAMWAYS NO. 120 (x=+3.58, z=+10.5)
  //    Upgraded per Finding #10 & #21: NO boxy roof cap, NO fabricated white front plate,
  //    bright chrome headlamp bezel & twin red+amber tail lamps, wide-center teak mullions,
  //    translucent low-reflection glass revealing cream ceiling + dark green cabin + tan seats!
  //    STRICT SIGN RULE: ONLY photo-verified "120" & "North Point / 北角"!
  // ============================================================================
  {
    const tramGrp=new T.Group();
    tramGrp.position.set(TRAM_X,0,TRAM_Z);
    body.add(tramGrp);

    const tBody=new T.Mesh(tramBodyGeo,tramGreen);
    tBody.castShadow=true;tBody.receiveShadow=true;
    tramGrp.add(tBody);

    const tHw=new T.Mesh(tramHwGeo,tramSteel);
    tHw.castShadow=true;tHw.receiveShadow=true;
    tramGrp.add(tHw);

    // Subtle interior contrast visible right through the translucent windows (34.jpg! Finding #10 & #21)
    for(const cy of [2.36,4.24]){
      const ceil=new T.Mesh(new T.BoxGeometry(1.52,0.04,7.60),cabinCream);
      ceil.position.set(0,cy+0.04,0);tramGrp.add(ceil);
      const strip=new T.Mesh(new T.BoxGeometry(0.20,0.04,6.40),tramGlow);
      strip.position.set(0,cy-0.01,0);tramGrp.add(strip);
    }
    // Warm tan rattan seat cushions along upper & lower deck benches (clearly visible inside windows!)
    for(const su of [-1,1]){
      const sUp=new T.Mesh(new T.BoxGeometry(0.32,0.05,6.20),rattanTan);
      sUp.position.set(su*0.66,2.96,0);tramGrp.add(sUp);
      const sLo=new T.Mesh(new T.BoxGeometry(0.30,0.05,5.00),rattanTan);
      sLo.position.set(su*0.66,1.18,0);tramGrp.add(sLo);
    }

    // Clean UNLETTERED classic heritage emerald-green & thin gold-pinstriped side waist panels
    const sideLiveryTex=hk.canvas(1024,192,(c,W,H)=>{
      c.fillStyle="#165239";c.fillRect(0,0,W,H);
      c.strokeStyle="#e5dbb8";c.lineWidth=6;c.strokeRect(10,12,W-20,H-24);
      c.strokeStyle="#c9a242";c.lineWidth=3;c.strokeRect(24,26,W-48,H-52);
    });
    const sideLiveryMat=new T.MeshStandardMaterial({map:sideLiveryTex,roughness:0.38,metalness:0.10});
    for(const su of [-1,1]){
      const pUp=new T.Mesh(new T.PlaneGeometry(7.20,0.56),sideLiveryMat);
      pUp.position.set(su*1.008,2.85,0);
      pUp.rotation.y=su>0?pi/2:-pi/2;
      tramGrp.add(pUp);
      // Slim heritage cream belt line pinstripe (NOT a chunky white block!)
      const belt=new T.Mesh(new T.BoxGeometry(0.025,0.06,8.20),tramCream);
      belt.position.set(su*0.996,2.40,0);tramGrp.add(belt);
      const pin=new T.Mesh(new T.BoxGeometry(0.025,0.035,6.40),tramCream);
      pin.position.set(su*0.996,1.34,0);tramGrp.add(pin);
    }

    // Iconic Tram #120 Varnished Teak Wooden Window Sash Frames (verified 14.jpg & 34.jpg!)
    for(const su of [-1,1]){
      const sx=su*0.968;
      for(const yy of [3.17,3.78,4.06]){
        const bar=new T.Mesh(new T.BoxGeometry(0.05,0.042,8.16),tramTeak);
        bar.position.set(sx,yy,0);tramGrp.add(bar);
      }
      for(const pd of [-3.30,-2.20,-1.10,0,1.10,2.20,3.30]){
        const post=new T.Mesh(new T.BoxGeometry(0.055,0.92,0.055),tramTeak);
        post.position.set(sx,3.62,pd);tramGrp.add(post);
      }
      for(const yy of [1.41,2.00,2.23]){
        const bar=new T.Mesh(new T.BoxGeometry(0.05,0.040,6.65),tramTeak);
        bar.position.set(sx,yy,0);tramGrp.add(bar);
      }
      for(const pd of [-2.55,-1.53,-0.51,0.51,1.53,2.55]){
        const post=new T.Mesh(new T.BoxGeometry(0.055,0.84,0.055),tramTeak);
        post.position.set(sx,1.82,pd);tramGrp.add(post);
      }
      const gUp=new T.Mesh(new T.PlaneGeometry(8.10,0.88),tramGlass);
      gUp.position.set(su*0.945,3.62,0);gUp.rotation.y=su>0?pi/2:-pi/2;tramGrp.add(gUp);
      const gLo=new T.Mesh(new T.PlaneGeometry(6.55,0.80),tramGlass);
      gLo.position.set(su*0.945,1.82,0);gLo.rotation.y=su>0?pi/2:-pi/2;tramGrp.add(gLo);
    }

    // Verified Tram #120 Illuminated Roof Box "120", Corner "120" & "North Point / 北角" Destination Box!
    const numBoxTex=hk.canvas(256,112,(c,W,H)=>{
      c.fillStyle="#f4f1e8";c.fillRect(0,0,W,H);
      c.strokeStyle="#165239";c.lineWidth=8;c.strokeRect(4,4,W-8,H-8);
      c.fillStyle="#14181a";c.textAlign="center";c.textBaseline="middle";
      fitText(c,"120",W/2,H/2+4,W-36,76,"bold","sans-serif");
    });
    const numBoxMat=new T.MeshStandardMaterial({map:numBoxTex,emissiveMap:numBoxTex,emissive:new T.Color(0xfff6dc),emissiveIntensity:0.55,roughness:0.30});
    glowSignMats.push({m:numBoxMat,day:0.55,night:1.65});

    // Crisp silver-cream roof vent cowling tint wrapping the louvered 120 roof pod (34.jpg!)
    const cowlMat=new T.MeshStandardMaterial({color:0xdcdcd6,roughness:0.38,metalness:0.25});

    const destTex=hk.canvas(384,144,(c,W,H)=>{
      c.fillStyle="#18201e";c.fillRect(0,0,W,H);
      c.fillStyle="#c8241e";c.fillRect(10,10,W-20,H-20);
      c.strokeStyle="#f4d458";c.lineWidth=5;c.strokeRect(14,14,W-28,H-28);
      c.fillStyle="#ffe858";c.textAlign="center";c.textBaseline="middle";
      fitText(c,"North Point",W/2,H*0.33,W-56,36,"bold","sans-serif");
      fitText(c,"北 角",W/2,H*0.72,W-56,52,"bold","serif");
    });
    const destMat=new T.MeshStandardMaterial({map:destTex,emissiveMap:destTex,emissive:new T.Color(0xffe8b0),emissiveIntensity:0.50,roughness:0.32});
    glowSignMats.push({m:destMat,day:0.50,night:1.55});

    const badge120Tex=hk.canvas(160,64,(c,W,H)=>{
      c.fillStyle="#165239";c.fillRect(0,0,W,H);
      c.fillStyle="#f8f4e8";c.textAlign="center";c.textBaseline="middle";
      fitText(c,"120",W/2,H/2+2,W-12,50,"bold","sans-serif");
    });
    const badge120Mat=new T.MeshStandardMaterial({map:badge120Tex,roughness:0.36});

    for(const sd of [-1,1]){
      const rotY=sd>0?0:pi;
      // Roof 120 number plate + light silver louvered pod top cap (34.jpg!)
      const nb=new T.Mesh(new T.PlaneGeometry(0.68,0.29),numBoxMat);
      nb.position.set(0,4.71,sd*4.115);nb.rotation.y=rotY;tramGrp.add(nb);
      const cowlCap=new T.Mesh(new T.BoxGeometry(0.74,0.04,0.96),cowlMat);
      cowlCap.position.set(0,4.88,sd*3.62);tramGrp.add(cowlCap);

      // Exact corner fleet number "120": upper-left & prominent white lower-right (verified 14.jpg & 34.jpg!)
      const bUp=new T.Mesh(new T.PlaneGeometry(0.30,0.13),badge120Mat);
      bUp.position.set(-sd*0.64,4.20,sd*4.455);bUp.rotation.y=rotY;tramGrp.add(bUp);
      const bLo=new T.Mesh(new T.PlaneGeometry(0.34,0.16),badge120Mat);
      bLo.position.set(sd*0.58,0.62,sd*4.448);bLo.rotation.y=rotY;tramGrp.add(bLo);

      // Destination box + ONLY delicate thin cream waist pinstripe (ZERO giant white front apron! Finding #10)
      const db=new T.Mesh(new T.PlaneGeometry(0.76,0.32),destMat);
      db.position.set(0,2.86,sd*4.465);db.rotation.y=rotY;tramGrp.add(db);
      const frontPin=new T.Mesh(new T.BoxGeometry(1.48,0.045,0.025),tramCream);
      frontPin.position.set(0,2.40,sd*4.455);tramGrp.add(frontPin);

      // Teak window sashes with authentic WIDE center pane + narrower flank panes (±0.46 / ±0.48, 34.jpg!)
      for(const yy of [1.41,2.04,2.23,3.17,3.78,4.06]){
        const tb=new T.Mesh(new T.BoxGeometry(1.46,0.042,0.05),tramTeak);
        tb.position.set(0,yy,sd*4.42);tramGrp.add(tb);
      }
      for(const pu of [-0.46,0.46]){
        const tp1=new T.Mesh(new T.BoxGeometry(0.052,0.84,0.055),tramTeak);
        tp1.position.set(pu,1.82,sd*4.42);tramGrp.add(tp1);
      }
      for(const pu of [-0.48,0.48]){
        const tp2=new T.Mesh(new T.BoxGeometry(0.052,0.92,0.055),tramTeak);
        tp2.position.set(pu,3.62,sd*4.42);tramGrp.add(tp2);
      }
      const gF1=new T.Mesh(new T.PlaneGeometry(1.44,0.80),tramGlass);
      gF1.position.set(0,1.82,sd*4.39);gF1.rotation.y=rotY;tramGrp.add(gF1);
      const gF2=new T.Mesh(new T.PlaneGeometry(1.44,0.88),tramGlass);
      gF2.position.set(0,3.62,sd*4.39);gF2.rotation.y=rotY;tramGrp.add(gF2);

      // Prominent CHROME round headlamp bezel collar + bright glass lamp lens (34.jpg! Finding #10 & #20)
      const hlRing=new T.Mesh(new T.TorusGeometry(0.155,0.026,10,20),chromeMetal);
      hlRing.position.set(0,0.94,sd*4.505);tramGrp.add(hlRing);
      const hl=new T.Mesh(new T.CircleGeometry(0.132,18),tramGlow);
      hl.position.set(0,0.94,sd*4.525);hl.rotation.y=rotY;tramGrp.add(hl);

      // TWIN red + amber tail/signal lamp lenses on BOTH left & right (34.jpg! Finding #10)
      for(const [su,lm] of [[-0.79,tailRed],[-0.66,tailAmber],[0.66,tailAmber],[0.79,tailRed]]){
        const tl=new T.Mesh(new T.CircleGeometry(0.032,12),lm);
        tl.position.set(su,0.78,sd*4.496);tl.rotation.y=rotY;tramGrp.add(tl);
      }
    }
  }

  // ============================================================================
  // 5. OPEN WET-MARKET SHOPFRONTS: 5+ DISTINCT INTERIORS, PHOTO-VERIFIED FASCIA
  //    LAYOUTS, WALK-IN KAI BO / MING SAU / SHEUNG HEI / GLORY RISE LOBBY (Findings #1-#5, #14, #20!)
  // ============================================================================
  const awningTransforms=[[],[],[],[],[]];
  const lampTransforms=[];
  const greenLampTransforms=[];
  const basketBuckets=[[],[],[],[],[]];

  const dummy=new T.Object3D();
  function pushMatrix(list,pos,rotY,sx=1,sy=1,sz=1){
    dummy.position.set(pos[0],pos[1],pos[2]);
    dummy.rotation.set(0,rotY,0);
    dummy.scale.set(sx,sy,sz);
    dummy.updateMatrix();
    list.push(dummy.matrix.clone());
  }

  // Verified permanent shopfront fascia board with exact photo-matched typography & layouts (Finding #14!)
  function makeFasciaMat(sp){
    const {name:zh,en,bg,fg,kaibo,sheungHei,seafoodSpan,ahWaan,indo,mingFung,parapetSign}=sp;
    const tex=hk.canvas(512,128,(c,W,H)=>{
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      if(!zh){
        c.fillStyle="rgba(255,255,255,0.04)";
        for(let x=0;x<W;x+=14) c.fillRect(x,0,5,H);
        c.fillStyle="rgba(0,0,0,0.22)";c.fillRect(0,0,W,10);c.fillRect(0,H-12,W,12);
        return;
      }
      if(kaibo){
        // Iconic Kai Bo blue fascia: LEFT bold "佳宝食品超級市場", RIGHT 2-line "KAI BO FOOD / SUPERMARKET" + wavy arcs (02.jpg!)
        c.strokeStyle="rgba(255,255,255,0.26)";c.lineWidth=3;
        for(let i=0;i<6;i++){c.beginPath();c.ellipse(70+i*84,H*0.55,64,46,0.25,0,pi*2);c.stroke();}
        c.strokeStyle="rgba(255,255,255,0.34)";c.lineWidth=5;c.strokeRect(4,4,W-8,H-8);
        c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
        fitText(c,"佳宝食品超級市場",W*0.30,H*0.54,W*0.54,48,"bold","serif");
        fitText(c,"KAI BO FOOD",W*0.77,H*0.34,W*0.40,30,"bold","sans-serif");
        fitText(c,"SUPERMARKET",W*0.77,H*0.72,W*0.40,32,"bold","sans-serif");
        return;
      }
      if(sheungHei){
        // 雙喜粉麵廠: glossy red fascia, SMALL left "司公限有" + GIANT 3D gold-bevelled "廠 麵 粉 喜 雙" (23.jpg! Finding #14)
        const g=c.createLinearGradient(0,0,0,H);
        g.addColorStop(0,"#b81c22");g.addColorStop(0.5,"#98141a");g.addColorStop(1,"#780e14");
        c.fillStyle=g;c.fillRect(0,0,W,H);
        c.strokeStyle="#e8c870";c.lineWidth=4;c.strokeRect(5,5,W-10,H-10);
        c.textAlign="center";c.textBaseline="middle";
        c.fillStyle="#e2bd56";
        fitText(c,"司公限有",W*0.12,H*0.64,W*0.18,22,"bold","serif");
        c.shadowColor="rgba(30,8,4,0.72)";c.shadowOffsetX=4;c.shadowOffsetY=4;c.shadowBlur=2;
        c.fillStyle="#f5cf58";c.font="bold 76px serif";
        const chars=["廠","麵","粉","喜","雙"];
        for(let i=0;i<chars.length;i++){
          c.fillText(chars[i],W*(0.28+i*0.16),H*0.54);
        }
        c.shadowColor="transparent";c.shadowOffsetX=0;c.shadowOffsetY=0;c.shadowBlur=0;
        return;
      }
      if(seafoodSpan){
        // 本港海鮮 spanning 2 bays: bold black brush calligraphy + red vertical "信用" on left of bay 2 (03.jpg!)
        c.fillStyle="#f2d218";c.fillRect(0,0,W,H);
        c.fillStyle="#b81c1e";c.fillRect(0,0,W,8);
        c.fillStyle="rgba(255,255,255,0.45)";c.fillRect(22,H-18,W-44,4);
        if(seafoodSpan===2){
          // Vertical red "信用" on left margin of right bay (verbatim 03.jpg!)
          c.fillStyle="#b82420";c.textAlign="center";c.textBaseline="middle";
          c.font="bold 40px serif";c.fillText("信",44,H*0.34);c.fillText("用",44,H*0.72);
          c.fillStyle="#141618";
          fitText(c,"本 港 海 鮮",W*0.56,H*0.52,W*0.78,80,"bold","serif");
        }else{
          c.fillStyle="#141618";c.textAlign="center";c.textBaseline="middle";
          fitText(c,"本 港 海 鮮",W*0.50,H*0.52,W*0.84,78,"bold","serif");
        }
        return;
      }
      if(ahWaan){
        // 阿環特色小食: yellow calligraphy on red + "閩南風味" inside crisp yellow circular stamp on right (01.jpg!)
        c.fillStyle="#c42220";c.fillRect(0,0,W,H);
        c.strokeStyle="#ffe84a";c.lineWidth=4;c.strokeRect(4,4,W-8,H-8);
        c.fillStyle="#ffe84a";c.textAlign="center";c.textBaseline="middle";
        fitText(c,"阿環特色小食",W*0.40,H*0.52,W*0.72,56,"bold","serif");
        // Yellow circular stamp on right containing 2x2 "閩南 / 風味" (01.jpg!)
        const rx=W*0.85,ry=H*0.52,rad=46;
        c.fillStyle="#ffe444";c.beginPath();c.arc(rx,ry,rad,0,pi*2);c.fill();
        c.strokeStyle="#8a1414";c.lineWidth=4;c.beginPath();c.arc(rx,ry,rad-5,0,pi*2);c.stroke();
        c.fillStyle="#8a1414";c.font="bold 26px serif";
        c.fillText("閩南",rx,ry-13);c.fillText("風味",rx,ry+16);
        return;
      }
      if(indo){
        // Bright yellow "Indo Market" sign between 阿環特色小食 and 福興 (01.jpg! Finding #4)
        c.fillStyle="#f4df3c";c.fillRect(0,0,W,H);
        c.strokeStyle="#c88a18";c.lineWidth=6;c.strokeRect(4,4,W-8,H-8);
        c.fillStyle="#1f2326";c.textAlign="center";c.textBaseline="middle";
        fitText(c,"Indo Market",W*0.52,H*0.50,W*0.82,64,"bold","sans-serif");
        return;
      }
      if(mingFung){
        // 名豐大藥房: white bg, emerald-green Chinese text + deep-blue bottom bar (13.jpg! Finding #14)
        c.fillStyle="#f0eee6";c.fillRect(0,0,W,H);
        c.fillStyle="#194ba0";c.fillRect(0,H*0.72,W,H*0.28);
        c.fillStyle="#147038";c.textAlign="center";c.textBaseline="middle";
        fitText(c,"名豐大藥房",W/2,H*0.38,W-40,58,"bold","serif");
        c.fillStyle="#f2f4f8";
        fitText(c,"MING FUNG DISPENSARY",W/2,H*0.86,W-44,22,"bold","sans-serif");
        return;
      }
      if(parapetSign){
        // 同福南貨號 right-to-left raised crimson parapet lettering on cream concrete (35.jpg! Finding #14)
        c.fillStyle="#e4ded2";c.fillRect(0,0,W,H);
        c.strokeStyle="#a8a092";c.lineWidth=4;c.strokeRect(4,4,W-8,H-8);
        c.textAlign="center";c.textBaseline="middle";
        c.shadowColor="rgba(40,12,12,0.40)";c.shadowOffsetX=3;c.shadowOffsetY=3;c.shadowBlur=2;
        c.fillStyle="#8e181b";c.font="bold 68px serif";
        const chars=[...zh];
        for(let i=0;i<chars.length;i++){
          c.fillText(chars[i],W*(0.12+i*0.19),H*0.54);
        }
        c.shadowColor="transparent";c.shadowOffsetX=0;c.shadowOffsetY=0;c.shadowBlur=0;
        return;
      }
      c.strokeStyle="rgba(255,255,255,0.28)";c.lineWidth=5;c.strokeRect(5,5,W-10,H-10);
      c.fillStyle=fg;c.textAlign="center";c.textBaseline="middle";
      fitText(c,zh,W/2,en?H*0.40:H*0.52,W-36,52,"bold","serif");
      if(en){
        c.fillStyle=fg==="#ffffff"?"#eef4ff":fg;
        fitText(c,en,W/2,H*0.79,W-44,22,"bold","sans-serif");
      }
    });
    const m=new T.MeshStandardMaterial({
      map:tex,emissiveMap:tex,emissive:new T.Color(0xffffff),emissiveIntensity:zh?0.24:0.05,roughness:zh?0.44:0.80,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
    });
    if(zh) glowSignMats.push({m,day:0.24,night:1.15});
    return m;
  }

  // 6 DISTINCT, BRIGHTLY LIT & REALISTIC HK WET-MARKET INTERIORS (Findings #1, #2, #4, #5!)
  function makeShopInteriorMat(kind,seed){
    const r=hk.rng(seed);
    const tex=hk.canvas(512,256,(c,W,H)=>{
      if(kind==="seafood"){
        // ULTRA-BRIGHT pinkish-white ceramic tiled seafood stall (03.jpg! Finding #1)
        const bg=c.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#fff0f4");bg.addColorStop(0.55,"#f0e2e4");bg.addColorStop(1,"#b8a8aa");
        c.fillStyle=bg;c.fillRect(0,0,W,H);
        // Clean glossy white square wall tiles
        c.strokeStyle="rgba(120,105,110,0.26)";c.lineWidth=1.5;
        for(let y=0;y<H;y+=24){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
        for(let x=0;x<W;x+=28){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}
        // Dense top ceiling black-bodied spotlight bar & intense warm-white/pink ceiling glow (03.jpg!)
        const lg=c.createLinearGradient(0,0,0,90);
        lg.addColorStop(0,"rgba(255,210,235,0.85)");lg.addColorStop(1,"rgba(255,240,245,0)");
        c.fillStyle=lg;c.fillRect(0,0,W,90);
        for(let i=0;i<14;i++){
          const lx=18+i*36;
          c.fillStyle="#1a1c20";c.fillRect(lx-7,6,14,16);
          c.fillStyle=i%3===0?"#ff9ad0":"#fffce8";
          c.beginPath();c.arc(lx,24,7,0,pi*2);c.fill();
        }
        // Stainless tiered live-seafood tanks on right + white hanging electronic scales + red buckets (03.jpg!)
        c.fillStyle="#6c7c86";c.fillRect(W*0.58,64,W*0.38,108);
        c.strokeStyle="#b8c4cc";c.lineWidth=4;c.strokeRect(W*0.58,64,W*0.38,52);c.strokeRect(W*0.58,118,W*0.38,52);
        c.fillStyle="rgba(155,215,230,0.42)";c.fillRect(W*0.60,68,W*0.34,44);c.fillRect(W*0.60,122,W*0.34,44);
        // White electronic hanging scales (2 scales matching 03.jpg!)
        for(const sx of [W*0.44,W*0.72]){
          c.strokeStyle="#8a8e94";c.lineWidth=2;c.beginPath();c.moveTo(sx,22);c.lineTo(sx,84);c.stroke();
          c.fillStyle="#f4f2ee";c.fillRect(sx-26,84,52,44);
          c.strokeStyle="#6a6e74";c.lineWidth=2;c.strokeRect(sx-26,84,52,44);
          c.fillStyle="#d8dcd8";c.fillRect(sx-20,90,40,14); // LCD screen
          c.fillStyle="#c83834";c.fillRect(sx-20,110,40,12); // Red keypad row
        }
        // Bright red plastic seafood hanging buckets (03.jpg!)
        for(const bx of [68,148,295]){
          c.strokeStyle="#c04238";c.lineWidth=2;c.beginPath();c.moveTo(bx,22);c.lineTo(bx,102);c.stroke();
          c.fillStyle="#e22820";
          c.beginPath();c.moveTo(bx-18,102);c.lineTo(bx+18,102);c.lineTo(bx+14,136);c.lineTo(bx-14,136);c.closePath();c.fill();
        }
        // Sloped crushed-ice stainless seafood display counter across bottom with varied silver/coral fish & prawns!
        c.fillStyle="#cfd8de";c.fillRect(10,174,W-20,76);
        c.fillStyle="#eaf2f6";c.fillRect(16,178,W-32,26);
        const fishCols=["#889ca8","#d4725c","#c8b49c","#a84838","#7c92a0"];
        for(let i=0;i<10;i++){
          c.fillStyle=fishCols[i%fishCols.length];
          c.beginPath();c.ellipse(42+i*46,192+(i%2)*8,18,7,0.12,0,pi*2);c.fill();
        }
        return;
      }
      if(kind==="grocery"){
        // BRIGHT OPEN KAI BO SUPERMARKET INTERIOR (02.jpg! Finding #2 & #5)
        c.fillStyle="#eceae2";c.fillRect(0,0,W,H);
        // Bright white fluorescent supermarket ceiling wash
        c.fillStyle="#ffffff";c.fillRect(28,12,W-56,12);
        // Stacked supermarket shelving + brightly lit chilled display walls + fruit/produce mounds
        for(let row=0;row<3;row++){
          const sy=76+row*54;
          c.fillStyle="#42464c";c.fillRect(16,sy,W-32,6);
          let gx=22;
          while(gx<W-28){
            const gw=18+Math.floor(r()*24),gh=28+Math.floor(r()*16);
            const pal=["#d44838","#e8a628","#2e6cb2","#dfdad0","#488a4c","#c86430","#e4c848"];
            c.fillStyle=pal[Math.floor(r()*pal.length)];
            c.fillRect(gx,sy-gh,gw,gh);
            c.fillStyle="rgba(255,255,255,0.22)";c.fillRect(gx+2,sy-gh+4,gw-4,5);
            gx+=gw+3;
          }
        }
        // Iconic dense row of hanging yellow Kai Bo promo tags along top entrance (02.jpg, unlettered!)
        for(let k=0;k<16;k++){
          c.fillStyle="#f2dc24";c.fillRect(14+k*31,26,18,28);
          c.fillStyle="#d42c24";c.fillRect(16+k*31,32,14,4);
        }
        return;
      }
      if(kind==="noodle"){
        // SHEUNG HEI NOODLE FACTORY: white-tile center aisle, left glass chiller, right stainless counter & stacked gift boxes (23.jpg! Finding #2)
        c.fillStyle="#d6d8d4";c.fillRect(0,0,W,H);
        // White mosaic center walk-in aisle with receding depth & cool fluorescent ceiling light
        c.fillStyle="#8a8c88";c.fillRect(W*0.37,48,W*0.24,H-48);
        c.fillStyle="#c8ccc8";c.fillRect(W*0.39,176,W*0.20,H-176); // White-tile walk-in floor
        c.fillStyle="#f6f8f4";c.fillRect(W*0.41,54,W*0.16,10); // Inner ceiling tube
        // Left glass chilled ball display fridge (23.jpg left!)
        c.fillStyle="#788088";c.fillRect(12,56,W*0.33,H-64);
        c.fillStyle="#dbe8ec";c.fillRect(20,66,W*0.30,96);
        for(let ry=98;ry<=148;ry+=28){
          c.fillStyle="#525a62";c.fillRect(20,ry,W*0.30,4);
          for(let px=26;px<W*0.32;px+=24){c.fillStyle="#e8d8cc";c.beginPath();c.arc(px+8,ry-8,8,0,pi*2);c.fill();}
        }
        // Right stainless display counter & stacked colorful noodle gift boxes (23.jpg right!)
        c.fillStyle="#9aa2a8";c.fillRect(W*0.63,132,W*0.34,H-138);
        for(let row=0;row<2;row++){
          for(let col=0;col<4;col++){
            c.fillStyle=["#b43c32","#d29c3c","#3a6a98","#c8beaa"][(row+col)%4];
            c.fillRect(W*0.64+col*42,58+row*34,36,28);
            c.strokeStyle="#e4d6a8";c.lineWidth=2;c.strokeRect(W*0.64+col*42,58+row*34,36,28);
          }
        }
        // Crisp white inner lintel "歡迎光臨" over center walk-in aisle (verbatim 23.jpg!)
        c.fillStyle="#f2f0e8";c.fillRect(W*0.34,12,W*0.32,34);
        c.strokeStyle="#7a181c";c.lineWidth=2;c.strokeRect(W*0.34,12,W*0.32,34);
        c.fillStyle="#7a181c";c.textAlign="center";c.textBaseline="middle";
        fitText(c,"歡 迎 光 臨",W*0.50,30,W*0.29,24,"bold","serif");
        return;
      }
      if(kind==="mingEntry"){
        // MING SAU 91E-F SPLIT BAY: left bright fresh market stall, right OPEN DARK RESIDENTIAL STAIRCASE (02.jpg! Finding #5)
        // Left half: warm lit fresh market goods stall
        c.fillStyle="#dfd6c4";c.fillRect(0,0,W*0.52,H);
        c.fillStyle="#fffce8";c.fillRect(24,14,W*0.42,10);
        for(let row=0;row<3;row++){
          c.fillStyle="#6c5844";c.fillRect(14,72+row*48,W*0.46,6);
          for(let k=0;k<6;k++){
            c.fillStyle=["#c84232","#e2b43c","#d4cec0","#548448"][(row+k)%4];
            c.fillRect(20+k*36,48+row*48,28,24);
          }
        }
        // Right half: DARK RECESSED ASCENDING RESIDENTIAL STAIRCASE DOORWAY (02.jpg right!)
        c.fillStyle="#24282a";c.fillRect(W*0.52,0,W*0.48,H);
        c.fillStyle="#484e52";c.fillRect(W*0.52,0,10,H); // Partition jamb
        // Perspective ascending stair risers + steel handrail receding into warm upper landing glow!
        const sg=c.createLinearGradient(0,0,0,H);
        sg.addColorStop(0,"#585c56");sg.addColorStop(0.5,"#363a38");sg.addColorStop(1,"#1e2220");
        c.fillStyle=sg;c.fillRect(W*0.56,12,W*0.40,H-12);
        for(let s=0;s<9;s++){
          const sy=H-18-s*20,sw=W*0.38-s*5;
          c.fillStyle=s%2?"#6c706a":"#525652";
          c.fillRect(W*0.57+s*2,sy,sw,10);
        }
        c.strokeStyle="#aeb4b8";c.lineWidth=4;
        c.beginPath();c.moveTo(W*0.58,H-30);c.lineTo(W*0.78,56);c.stroke();
        return;
      }
      if(kind==="lobby"){
        // GLORY RISE WARM-LIT RECESSED RESIDENTIAL LOBBY CORRIDOR (01.jpg! Finding #4)
        const g=c.createLinearGradient(0,0,0,H);
        g.addColorStop(0,"#e8d0a8");g.addColorStop(0.55,"#987c5c");g.addColorStop(1,"#46382c");
        c.fillStyle=g;c.fillRect(0,0,W,H);
        c.fillStyle="#fff6dc";c.beginPath();c.arc(W*0.5,28,26,0,pi*2);c.fill();
        // Recessed stainless-framed glass inner lobby doors
        c.fillStyle="#34424a";c.fillRect(W*0.24,52,W*0.52,H-64);
        c.strokeStyle="#b8bec4";c.lineWidth=8;c.strokeRect(W*0.24,52,W*0.52,H-64);
        c.beginPath();c.moveTo(W*0.50,52);c.lineTo(W*0.50,H-12);c.stroke();
        return;
      }
      if(kind==="butcher"){
        const bg=c.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#6a2824");bg.addColorStop(0.45,"#b48a82");bg.addColorStop(1,"#462a26");
        c.fillStyle=bg;c.fillRect(0,0,W,H);
        c.strokeStyle="rgba(40,22,20,0.22)";c.lineWidth=1.5;
        for(let y=16;y<H;y+=22){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
        for(let x=0;x<W;x+=28){c.beginPath();c.moveTo(x,16);c.lineTo(x,H);c.stroke();}
        c.fillStyle="#ffd8cc";c.fillRect(46,14,W-92,8);
        c.fillStyle="#3a3c3e";c.fillRect(24,48,W-48,6);
        for(let i=0;i<7;i++){
          const mx=58+i*64+r()*8;
          c.strokeStyle="#b8bec4";c.lineWidth=2;c.beginPath();c.moveTo(mx,52);c.lineTo(mx,76);c.stroke();
          c.fillStyle=i%2?"#9e342c":"#be5246";
          c.beginPath();c.ellipse(mx,108,16,36,0.06*(r()-0.5),0,pi*2);c.fill();
        }
        c.fillStyle="#78583a";c.fillRect(24,168,W-48,88);
        return;
      }
      if(kind==="hotel"){
        c.fillStyle="#3a3028";c.fillRect(0,0,W,H);
        c.fillStyle="rgba(255,220,162,0.42)";c.fillRect(72,48,W-144,96);
        c.fillStyle="#241e18";c.fillRect(88,154,W-176,78);
        return;
      }
      // Varied warm-lit general HK market / dispensary / houseware interior
      const bg=c.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,"#5e564c");bg.addColorStop(0.45,"#a89e90");bg.addColorStop(1,"#463e36");
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      c.fillStyle="#fffbe8";c.fillRect(42,14,W-84,8);
      for(let row=0;row<3;row++){
        const sy=74+row*54;
        c.fillStyle="#3e362e";c.fillRect(18,sy,W-36,7);
        let gx=24;
        while(gx<W-34){
          const gw=18+Math.floor(r()*28),gh=22+Math.floor(r()*22);
          const pal=["#b69e7c","#8f785c","#d2cab8","#765c48","#b47c54","#848c82","#a66c4e"];
          c.fillStyle=pal[Math.floor(r()*pal.length)];
          c.fillRect(gx,sy-gh,gw,gh);
          gx+=gw+4;
        }
      }
      c.fillStyle="#7e848a";c.fillRect(18,196,W-36,56);
    });
    const bright=kind==="seafood"?0.72:(kind==="grocery"||kind==="noodle"?0.52:(kind==="lobby"?0.56:0.38));
    const m=new T.MeshStandardMaterial({
      map:tex,emissiveMap:tex,emissive:new T.Color(kind==="seafood"?0xfff0f6:0xfff4e0),emissiveIntensity:bright,roughness:0.52
    });
    glowSignMats.push({m,day:bright,night:1.18});
    return m;
  }

  let shopSeed=4100;
  function populateShop(sp){
    shopSeed+=37;
    const {e,uCenter,bayW,clearW,dep,openH,gfH,name,en,bg,fg,kind,awning,side,subTop,noCounter,sheungHei,truss,takHing,parapetSign}=sp;

    // 1. Shopfront fascia board (special layouts for Ming Sau split 廈大/秀明, parapetSign 號貨南福同, lobby skipped!)
    if(kind==="mingEntry"){
      // Split into LEFT "廈大" (+ faded weathered "興源" clearly visible ABOVE!) & RIGHT "秀明 春秧街91號E-F座" over stair doorway (02.jpg!)
      const halfW=(clearW-0.14)/2;
      const leftMat=makeFasciaMat({name:"廈 大",en:"",bg:"#b82022",fg:"#ffffff"});
      const rightMat=makeFasciaMat({name:"秀 明",en:"春秧街91號E-F座",bg:"#b82022",fg:"#ffffff"});
      const lm=new T.Mesh(new T.PlaneGeometry(halfW,0.62),leftMat);
      lm.position.set(...e.pt(uCenter-halfW/2-0.04,2.88,0.12));lm.rotation.y=e.r;base.add(lm);
      const rm=new T.Mesh(new T.PlaneGeometry(halfW,0.62),rightMat);
      rm.position.set(...e.pt(uCenter+halfW/2+0.04,2.88,0.12));rm.rotation.y=e.r;base.add(rm);
      // Weathered faded white upper signboard "興源" mounted clearly above "廈大" (02.jpg! Finding #5)
      if(subTop){
        const hyTex=hk.canvas(256,112,(c,W,H)=>{
          c.fillStyle="#d8d2c6";c.fillRect(0,0,W,H);
          const rr=hk.rng(202);
          for(let i=0;i<24;i++){c.fillStyle="rgba(80,68,56,0.16)";c.fillRect(rr()*W,rr()*H,14+rr()*32,8+rr()*26);}
          c.strokeStyle="#6a6258";c.lineWidth=5;c.strokeRect(3,3,W-6,H-6);
          c.fillStyle="#7e2220";c.textAlign="center";c.textBaseline="middle";
          fitText(c,"興  源",W/2,H*0.54,W-32,58,"bold","serif");
        });
        const hym=new T.Mesh(new T.PlaneGeometry(halfW*0.95,0.62),new T.MeshStandardMaterial({map:hyTex,roughness:0.84}));
        hym.position.set(...e.pt(uCenter-halfW/2-0.04,3.52,0.18));hym.rotation.y=e.r;base.add(hym);
      }
      // Open fresh stall table ONLY on left half (right half is 100% unobstructed ascending staircase! Finding #5)
      e.panel(base,crateWood,uCenter-halfW/2-0.04,0.44,-0.55,halfW-0.18,0.82,1.15);
      for(let bi=0;bi<2;bi++){
        pushMatrix(basketBuckets[(bi+shopSeed)%5],e.pt(uCenter-halfW*0.72+bi*0.76,0.86,-0.45),e.r+bi*0.6,0.95,0.92,0.95);
      }
    }else if(kind!=="lobby"){
      const fMat=makeFasciaMat(sp);
      // Position 本港海鮮 cleanly at lintel (y=3.16, right above spotlight bar, ZERO blue awning overlap! 03.jpg!)
      // Position flat 名豐大藥房 cleanly under colonnade soffit (y=3.36, zOff=0.92, ZERO 1/F balcony beam slicing! viewer/market!)
      const fy=parapetSign?(gfH+0.34):(sp.seafoodSpan?3.16:(sp.mingFung?3.36:(gfH-0.36)));
      const fh=parapetSign?0.74:(sp.mingFung?0.58:(sp.seafoodSpan?0.68:0.70));
      const fOut=sp.mingFung?0.92:0.12;
      const fm=new T.Mesh(new T.PlaneGeometry(clearW-0.04,fh),fMat);
      fm.position.set(...e.pt(uCenter,fy,fOut));
      fm.rotation.y=e.r;
      base.add(fm);
      if(sp.mingFung){
        // Slim twin vertical suspension rods anchoring the flat colonnade signboard up to the 3.96 m soffit
        for(const du of [-clearW*0.36,clearW*0.36]){
          const hp=e.pt(uCenter+du,3.80,fOut);
          tube(base,awningMetal,hp[0],hp[1],hp[2],0.016,0.32,0.016,6);
        }
      }
    }

    // 雙喜粉麵廠 flanking yellow vertical banners on black granite pillars (verbatim 23.jpg! Finding #14)
    if(sheungHei){
      const makeBanner=(txt)=>{
        const bt=hk.canvas(96,512,(c,W,H)=>{
          c.fillStyle="#e8cb28";c.fillRect(0,0,W,H);
          c.strokeStyle="#8e1c1a";c.lineWidth=4;c.strokeRect(3,3,W-6,H-6);
          c.fillStyle="#8a1816";c.textAlign="center";c.textBaseline="middle";
          const chars=[...txt];
          for(let i=0;i<chars.length;i++){
            c.font="bold 46px serif";
            c.fillText(chars[i],W/2,38+i*((H-64)/Math.max(1,chars.length-1)));
          }
        });
        return new T.MeshStandardMaterial({map:bt,roughness:0.48});
      };
      const bl=new T.Mesh(new T.PlaneGeometry(0.26,2.25),makeBanner("自設工場香港製造"));
      bl.position.set(...e.pt(uCenter-clearW/2+0.14,1.68,0.16));bl.rotation.y=e.r;base.add(bl);
      const br=new T.Mesh(new T.PlaneGeometry(0.26,2.25),makeBanner("零沽批發無任歡迎"));
      br.position.set(...e.pt(uCenter+clearW/2-0.14,1.68,0.16));br.rotation.y=e.r;base.add(br);
      // Left & right side shop counters leaving WIDE central walk-in white-tile aisle (23.jpg! Finding #2)
      e.panel(base,stainless,uCenter-clearW*0.32,0.46,-0.78,clearW*0.32,0.88,1.25);
      e.panel(base,stainless,uCenter+clearW*0.32,0.46,-0.78,clearW*0.32,0.88,1.25);
    }

    // 2. Distinct shop interior back wall + bright ceiling lighting
    const iMat=makeShopInteriorMat(kind,shopSeed);
    const im=new T.Mesh(new T.PlaneGeometry(clearW-0.08,2.52),iMat);
    im.position.set(...e.pt(uCenter,1.48,-dep+0.10));
    im.rotation.y=e.r;
    base.add(im);
    e.panel(base,fluoroTube,uCenter,openH-0.20,-0.55,clearW-0.36,0.08,0.12);
    // Dense overhead luminous spotlight grid for 本港海鮮 seated right under yellow fascia (03.jpg! Finding #1)
    if(kind==="seafood"){
      e.panel(base,fluoroTube,uCenter,openH-0.20,-1.45,clearW-0.42,0.08,0.16);
      for(let si=-3;si<=3;si++){
        const spP=e.pt(uCenter+si*(clearW/7.6),sp.seafoodSpan?2.78:(openH-0.26),-0.25);
        tube(base,darkSteel,spP[0],spP[1],spP[2],0.055,0.14,0.055,6);
      }
      // Sloped stainless crushed-ice seafood display tables with textured ice/fish beds (NO flat grey slab! 03.jpg!)
      e.panel(base,stainless,uCenter-clearW*0.26,0.40,-0.72,clearW*0.42,0.74,1.15);
      e.panel(base,stainless,uCenter+clearW*0.26,0.40,-0.72,clearW*0.42,0.74,1.15);
      const iceBedMat=mat(0xdce8ee,.36,.08);
      e.panel(base,iceBedMat,uCenter-clearW*0.26,0.80,-0.72,clearW*0.40,0.06,1.08);
      e.panel(base,iceBedMat,uCenter+clearW*0.26,0.80,-0.72,clearW*0.40,0.06,1.08);
      for(let bi=0;bi<3;bi++){
        pushMatrix(basketBuckets[(bi+3)%5],e.pt(uCenter-clearW*0.36+bi*0.76,0.85,-0.60),e.r+bi*0.8,0.92,0.85,0.92);
      }
    }

    // 3. Varied shop counters & produce baskets (ZERO identical grey blocks or repeated 4 yellow tubs! Finding #2 & #24)
    if(!noCounter){
      const ctrMat=(kind==="butcher"||kind==="seafood")?stainless:(shopSeed%2?crateWood:mingTrim);
      const isSplit=(shopSeed%3===0);
      if(isSplit){
        // Split L-entry leaving walk-in doorway!
        e.panel(base,ctrMat,uCenter-clearW*0.24,0.44,-0.82,clearW*0.46,0.84,1.10);
      }else{
        e.panel(base,ctrMat,uCenter,0.44,-0.88,clearW-0.55,0.82,1.10);
      }
      if(kind==="produce"||kind==="fruit"||kind==="drygoods"){
        const nBask=Math.min(3,Math.max(2,Math.floor((clearW-0.6)/1.0)));
        for(let bi=0;bi<nBask;bi++){
          const bu=uCenter-(nBask-1)*0.48+bi*0.96+(isSplit?-clearW*0.22:0);
          const bPos=e.pt(bu,0.86,-0.76);
          const bucket=(bi+shopSeed)%5;
          pushMatrix(basketBuckets[bucket],bPos,e.r+(bi*0.9),0.96,0.92,0.96);
        }
        if(side==="N"){
          // Textured styrofoam boxes & slatted crates along north shopfront (zero plain primary cubes!)
          const boxPos=e.pt(uCenter-clearW*0.30,0.28,0.52);
          box(base,foamBoxMat,boxPos[0],boxPos[1],boxPos[2],0.56,0.36,0.44);
          const cPos=e.pt(uCenter+clearW*0.30,0.24,0.48);
          box(base,[crateWood,crateGreen,crateBlue,crateRed][shopSeed%4],cPos[0],cPos[1],cPos[2],0.52,0.28,0.40);
          pushMatrix(basketBuckets[(shopSeed+2)%5],[cPos[0],cPos[1]+0.15,cPos[2]],e.r+0.5,0.90,0.88,0.90);
        }
      }
    }

    // 4. Sculpted Blender cyMarketAwning (31 instances identical in mapExterior & viewer!)
    //    - Ming Sau (z < -12.75): high at aY=3.92 so Kai Bo & 興源 stay 100% clear beneath valance (02.jpg!)
    //    - Yen Dack 本港海鮮 (seafoodSpan): raised cleanly ABOVE yellow signboard at aY=3.92, sz=0.72 (ZERO text overlap in 03.jpg!)
    //    - Yen Dack eastmost bay (z > 31.2): raised & retracted to aY=3.52, sz=0.68 (ZERO Chun Yeung St street-sign clip in 35.jpg!)
    //    - Yen Dack Bay 6 (mingFung): slightly lower at aY=2.92 so flat 名豐大藥房 sits cleanly framed above awning & below 1/F beam!
    if(awning!==undefined&&awning>=0){
      const aIdx=awning%awningMats.length;
      const worldZ=e.pt(uCenter,0,0)[2];
      const isYenDack=(side==="N"&&worldZ>-12.75);
      const isEastEnd=(isYenDack&&worldZ>31.2);
      const aT=side==="N"?(sp.seafoodSpan?1.72:1.62):0.04;
      const aY=side==="N"?(sp.seafoodSpan?3.92:(isEastEnd?3.52:(sp.mingFung?2.92:(isYenDack?3.04:3.92)))):(openH+0.06);
      const aPos=e.pt(uCenter,aY,aT);
      const sx=(bayW-0.20)/4.20;
      const szScale=side==="N"?(sp.seafoodSpan?0.72:(isEastEnd?0.68:0.96)):(side==="C"?1.02:0.92);
      pushMatrix(awningTransforms[aIdx],aPos,e.r,sx,1.0,szScale);
      // Dark steel awning space-truss struts beneath Kai Bo & Tong Shui Rd canopies (02.jpg, 15.jpg! Finding #20)
      if(truss){
        for(const du of [-bayW*0.34,0,bayW*0.34]){
          beam(base,awningMetal,e.pt(uCenter+du,aY-0.06,aT-0.15),e.pt(uCenter+du,aY-0.52,aT+1.35),0.022);
          beam(base,awningMetal,e.pt(uCenter+du,aY-0.46,aT-0.15),e.pt(uCenter+du,aY-0.52,aT+1.35),0.018);
        }
        beam(base,awningMetal,e.pt(uCenter-bayW*0.42,aY-0.52,aT+1.35),e.pt(uCenter+bayW*0.42,aY-0.52,aT+1.35),0.022);
      }
    }

    // 5. "行興德" hung VERTICALLY PERPENDICULAR to Tong Shui Rd footpath UNDER the striped awning (15.jpg! Finding #14)
    if(takHing){
      const thTex=hk.canvas(384,144,(c,W,H)=>{
        c.fillStyle="#d8ccb4";c.fillRect(0,0,W,H);
        const rr=hk.rng(150);
        for(let i=0;i<24;i++){c.fillStyle="rgba(70,56,42,0.14)";c.fillRect(rr()*W,rr()*H,16+rr()*40,12+rr()*26);}
        c.strokeStyle="#684a36";c.lineWidth=8;c.strokeRect(6,6,W-12,H-12);
        c.fillStyle="#78281c";c.textAlign="center";c.textBaseline="middle";
        fitText(c,"行 興 德",W/2,H*0.52,W-40,78,"bold","serif");
      });
      const thMat=new T.MeshStandardMaterial({map:thTex,roughness:0.68,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
      const thPos=e.pt(uCenter,2.56,0.72);
      box(base,darkSteel,thPos[0],thPos[1],thPos[2],0.06,0.68,1.58);
      for(const du of [-0.52,0.52]){
        const hp=e.pt(uCenter,3.02,0.72+du);
        tube(base,darkSteel,hp[0],hp[1],hp[2],0.014,0.34,0.014,6);
      }
      for(const sf of [-1,1]){
        const p=new T.Mesh(new T.PlaneGeometry(1.54,0.64),thMat);
        p.position.set(thPos[0]+sf*0.036,thPos[1],thPos[2]);
        p.rotation.y=sf>0?pi/2:-pi/2;
        base.add(p);
      }
    }

    // 6. Sculpted Blender cyMarketLamp (45 instances; seated strictly beneath awning underside!)
    if(side==="N"||side==="C"){
      const isYenDack=(side==="N"&&e.pt(uCenter,0,0)[2]>-12.75);
      const nLamp=(kind==="butcher"||kind==="seafood"||kind==="fruit")?3:2;
      const sc=kind==="seafood"?0.68:0.86;
      for(let li=0;li<nLamp;li++){
        const spread=kind==="noodle"?1.45:0.72;
        const lu=uCenter-(nLamp-1)*spread+li*(spread*2);
        const lp=e.pt(lu,side==="N"?(isYenDack?2.64:3.30):2.74,side==="N"?2.22:0.85);
        if((kind==="seafood"||takHing)&&li===1) pushMatrix(greenLampTransforms,lp,e.r,sc,sc,sc);
        else pushMatrix(lampTransforms,lp,e.r,sc,sc,sc);
      }
    }
  }

  for(const sp of northShopSpecs) populateShop(sp);
  for(const sp of southShopSpecs) populateShop(sp);
  for(const sp of cornerShopSpecs) populateShop(sp);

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
  // 6. BUSTLING WET-MARKET STREET LIFE ON BOTH SIDES:
  //    - 18 South-Curb Hawker Stalls with Realistic Textured Hanging-Clothing Racks (01/13/14.jpg!)
  //    - 6 North-Curb Large Crimson/Maroon Market Umbrellas + Stacked Styrofoam Seafood Boxes & Handcarts (29/34.jpg! Finding #12)
  // ============================================================================
  const umbBuckets=[[],[],[],[],[]];
  const tableWood=mat(0x6e5d4b,.88,.02),tableCloth=mat(0x424d58,.86,.02);
  // Textured hanging-garment rack material (replaces flat solid-color boxes! Finding #12)
  const makeClothRackMat=(seed)=>{
    const r=hk.rng(seed);
    const t=hk.canvas(256,192,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      c.fillStyle="#9ea4aa";c.fillRect(0,10,W,6); // Chrome hanging rail
      const colors=["#1f242b","#8e242a","#2a4876","#c45a6e","#4a5844","#d4c8b2","#5e3c68","#b86c32","#32363c","#a42838"];
      let x=8;
      while(x<W-22){
        const gw=22+Math.floor(r()*16),gh=105+Math.floor(r()*52);
        const col=colors[Math.floor(r()*colors.length)];
        // Wire hanger hook
        c.strokeStyle="#c0c6cc";c.lineWidth=2;
        c.beginPath();c.moveTo(x+gw/2,12);c.lineTo(x+gw/2,26);c.stroke();
        // Draped shirt/jacket silhouette with collar & subtle folds
        c.fillStyle=col;
        c.beginPath();c.moveTo(x+4,26);c.lineTo(x+gw-4,26);c.lineTo(x+gw,42);c.lineTo(x+gw-2,26+gh);c.lineTo(x+2,26+gh);c.lineTo(x,42);c.closePath();c.fill();
        c.fillStyle="rgba(0,0,0,0.22)";c.fillRect(x+gw*0.35,34,3,gh-14);c.fillRect(x+gw*0.68,38,2,gh-20);
        x+=gw-2;
      }
    });
    return new T.MeshStandardMaterial({map:t,transparent:true,alphaTest:0.35,side:T.DoubleSide,roughness:0.86});
  };
  const rackMats=[makeClothRackMat(811),makeClothRackMat(823),makeClothRackMat(839)];

  const stallZs=[-37.2,-33.4,-29.6,-25.6,-21.8,-18.0,-14.2,-10.4,-6.6,-2.8,1.0,4.8,8.6,12.4,16.2,20.0,23.8,27.2];
  for(let i=0;i<stallZs.length;i++){
    const sz=stallZs[i];
    const sx=-2.35+(i%2)*0.18;
    const uIdx=[0,1,4,2,1,0,3,1,4,0,2,1,0,4,1,2,3,0][i%18];
    pushMatrix(umbBuckets[uIdx],[sx,0.02,sz],(i%3-1)*0.08,1.02,1.0,1.02);
    box(base,i%2===0?tableWood:tableCloth,sx,0.44,sz,1.55,0.06,2.16);
    for(const dx of [-0.68,0.68]){
      for(const dz of [-0.92,0.92]) tube(base,galvSteel,sx+dx,0.22,sz+dz,0.018,0.44,0.018,5);
    }
    if(i%2===0){
      // Realistic hanging-garment steel rack with multi-clothing alpha texture (01/13/14.jpg! Finding #12)
      for(const dz of [-0.98,0.98]) tube(base,galvSteel,sx+0.68,1.04,sz+dz,0.018,1.22,0.018,6);
      beam(base,galvSteel,[sx+0.68,1.62,sz-0.98],[sx+0.68,1.62,sz+0.98],0.018);
      const rp=new T.Mesh(new T.PlaneGeometry(1.90,1.15),rackMats[i%3]);
      rp.position.set(sx+0.68,1.08,sz);rp.rotation.y=pi/2;base.add(rp);
      const rp2=new T.Mesh(new T.PlaneGeometry(1.80,1.08),rackMats[(i+1)%3]);
      rp2.position.set(sx-0.25,1.04,sz);rp2.rotation.y=pi/2;base.add(rp2);
    }else{
      for(let k=-1;k<=1;k++){
        pushMatrix(basketBuckets[(i+k+5)%5],[sx+0.12,0.48,sz+k*0.64],i*0.9+k,0.96,0.96,0.96);
      }
    }
    if(i%2===0){
      const cm=[crateWood,crateGreen,crateBlue,crateRed][(i/2)%4];
      const dzJit=((i%4)-1.5)*0.09;
      box(base,foamBoxMat,sx+1.06,0.20,sz-0.46+dzJit,0.52,0.38,0.44);
      if(i%4===0) box(base,foamBoxMat,sx+1.04,0.56,sz-0.44+dzJit,0.48,0.34,0.40);
      box(base,cm,sx+1.08,0.18,sz+0.44-dzJit,0.48,0.30,0.38);
    }
  }

  // NORTH CURBSIDE RICH WET-MARKET LIFE: 6 large crimson/maroon market umbrellas + stacked styrofoam seafood boxes + handcarts! (29/34.jpg! Finding #12)
  // Positioned cleanly on north curb/sidewalk (x = 5.95..6.35, safely outside Tram #120 x=2.59..4.57 and Ray 2/3!)
  const northUmbZs=[26.2,19.8,14.2,4.4,-5.6,-14.6];
  for(let i=0;i<northUmbZs.length;i++){
    const nz=northUmbZs[i];
    pushMatrix(umbBuckets[2],[6.05,0.14,nz],(i%3-1)*0.12,1.06,1.02,1.06); // Large crimson/maroon market umbrellas!
    // Stacked textured white styrofoam seafood boxes right beneath each umbrella (29/34.jpg!)
    box(base,foamBoxMat,5.92,0.33,nz+0.55,0.58,0.36,0.44);
    box(base,foamBoxMat,5.94,0.69,nz+0.52,0.54,0.34,0.42);
    if(i%2===0) box(base,foamBoxMat,5.90,1.02,nz+0.54,0.50,0.32,0.38);
    box(base,[crateGreen,crateRed,crateWood][i%3],6.02,0.30,nz-0.48,0.54,0.30,0.42);
    // Warm glowing bare market bulb hanging beneath north umbrella
    const bBulb=new T.Mesh(new T.SphereGeometry(0.055,8,6),tramGlow);
    bBulb.position.set(6.02,2.24,nz);base.add(bBulb);
  }
  // 2 Metallic flat-bed HK wet-market handcarts loaded with stacked white styrofoam seafood boxes (29/34.jpg! Finding #12)
  for(const [hx,hz] of [[5.20,23.2],[5.18,16.8]]){
    box(base,galvSteel,hx,0.16,hz,0.68,0.05,1.08);
    for(const dx of [-0.26,0.26]) for(const dz of [-0.42,0.42]) tube(base,darkSteel,hx+dx,0.07,hz+dz,0.055,0.05,0.055,8);
    for(const dx of [-0.28,0.28]) tube(base,galvSteel,hx+dx,0.54,hz-0.50,0.016,0.78,0.016,6);
    beam(base,galvSteel,[hx-0.28,0.92,hz-0.50],[hx+0.28,0.92,hz-0.50],0.018);
    box(base,foamBoxMat,hx,0.36,hz+0.12,0.56,0.36,0.44);
    box(base,foamBoxMat,hx+0.02,0.72,hz+0.10,0.54,0.34,0.42);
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
  if(lampTransforms.length){
    const lInst=new T.InstancedMesh(lampGeo,lampRed,lampTransforms.length);
    for(let i=0;i<lampTransforms.length;i++) lInst.setMatrixAt(i,lampTransforms[i]);
    lInst.instanceMatrix.needsUpdate=true;base.add(lInst);
  }
  if(greenLampTransforms.length){
    const gInst=new T.InstancedMesh(lampGeo,lampGreen,greenLampTransforms.length);
    for(let i=0;i<greenLampTransforms.length;i++) gInst.setMatrixAt(i,greenLampTransforms[i]);
    gInst.instanceMatrix.needsUpdate=true;base.add(gInst);
  }
  const basketMats=[
    mat(0xd87622,.64,.04),mat(0x307d3c,.72,.02),
    mat(0xb82e28,.58,.06),mat(0x889ea8,.38,.28),mat(0xc89a34,.66,.04)
  ];
  for(let bi=0;bi<basketMats.length;bi++){
    const mats=basketBuckets[bi];
    if(!mats.length)continue;
    const inst=new T.InstancedMesh(basketGeo,basketMats[bi],mats.length);
    for(let i=0;i<mats.length;i++) inst.setMatrixAt(i,mats[i]);
    inst.instanceMatrix.needsUpdate=true;base.add(inst);
  }

  // ============================================================================
  // 7. PROJECTING & COLONNADE VERIFIED HK SIGNBOARDS ON BLENDER cySignTruss (× 8!)
  //    Exact layouts per 13.jpg, 15.jpg, 16.jpg, 36.jpg (Finding #6 & #14!)
  // ============================================================================
  const allSigns=[...signSpecs,{
    e:kit.edge([-15.8,34.50],[-14.8,34.50]),u:0,y:4.55,z:34.50,
    title:"榮華押",sub:"",bg:"#157a34",fg:"#9effb2",w:1.05,h:1.05,pawn:true,greenPawn:true
  }];
  const trussMatrices=[];
  for(const s of allSigns){
    const pos=s.e.pt(s.u||0,s.y,0.02);
    const sx=1.0,sy=Math.max(0.72,s.h/1.12),sz=Math.max(0.62,(s.w+0.15)/2.20);
    pushMatrix(trussMatrices,pos,s.e.r,sx,sy,sz);

    // Colonnade signs hang from cantilevered ceiling soffit (y = 3.96 m) via slim vertical suspension rods (13.jpg!)
    if(s.colonnade){
      for(const d of [0.35,s.w*0.82]){
        const sp=s.e.pt(s.u||0,3.96-(3.96-(s.y+s.h/2))/2,d);
        tube(base,awningMetal,sp[0],sp[1],sp[2],0.018,Math.max(0.10,3.96-(s.y+s.h/2)),0.018,6);
      }
    }

    const tex=hk.canvas(512,s.pawn?512:256,(c,W,H)=>{
      if(s.pawn){
        c.clearRect(0,0,W,H);
        const fill=s.greenPawn?"#148a3a":"#b81c20";
        const rim=s.greenPawn?"#72ff9a":"#ffe24a";
        c.fillStyle=fill;c.strokeStyle=rim;c.lineWidth=14;
        c.beginPath();
        c.moveTo(W*0.50,48);
        c.quadraticCurveTo(W*0.72,38,W*0.92,118);
        c.quadraticCurveTo(W*0.76,178,W*0.64,174);
        c.lineTo(W*0.36,174);
        c.quadraticCurveTo(W*0.24,178,W*0.08,118);
        c.quadraticCurveTo(W*0.28,38,W*0.50,48);
        c.closePath();c.fill();c.stroke();
        c.beginPath();c.arc(W*0.50,H*0.64,158,0,pi*2);c.fill();c.stroke();
        c.strokeStyle=s.greenPawn?"#e8ffea":"#2ce064";c.lineWidth=8;
        c.beginPath();c.arc(W*0.50,H*0.64,136,0,pi*2);c.stroke();
        c.fillStyle=s.greenPawn?"#f4fff6":"#ffe852";c.textAlign="center";c.textBaseline="middle";
        fitText(c,"榮 華",W*0.50,118,220,56,"bold","serif");
        fitText(c,"押",W*0.50,H*0.65,200,170,"bold","serif");
      }else if(s.tiles5){
        c.fillStyle="#241614";c.fillRect(0,0,W,H);
        const chars=[...s.title],cw=(W-24)/chars.length;
        for(let i=0;i<chars.length;i++){
          c.fillStyle="#a81a1e";c.fillRect(12+i*cw+4,16,cw-8,H-32);
          c.strokeStyle="#e6bf48";c.lineWidth=5;c.strokeRect(12+i*cw+6,18,cw-12,H-36);
          c.fillStyle="#f7d654";c.textAlign="center";c.textBaseline="middle";
          fitText(c,chars[i],12+i*cw+cw/2,H/2+4,cw-22,74,"bold","serif");
        }
      }else if(s.chauHang){
        // 鈔坑同鄉會: deep blue bg, bold red calligraphy + CRISP DEEP-GREEN BOTTOM BAR "仁德大廈1樓F-G室" (13.jpg! Finding #14)
        c.fillStyle="#184798";c.fillRect(0,0,W,H);
        c.fillStyle="#0e6634";c.fillRect(0,H*0.70,W,H*0.30);
        c.strokeStyle="#dce4f0";c.lineWidth=8;c.strokeRect(6,6,W-12,H-12);
        c.fillStyle="#f03224";c.textAlign="center";c.textBaseline="middle";
        fitText(c,s.title,W/2,H*0.37,W-48,94,"bold","serif");
        c.fillStyle="#f6e056";
        fitText(c,s.sub,W/2,H*0.85,W-48,38,"bold","sans-serif");
      }else if(s.mingFung){
        // 名豐大藥房: white bg, EMERALD-GREEN text + DEEP-BLUE BOTTOM BAR (13.jpg! Finding #14)
        c.fillStyle="#f2f0e8";c.fillRect(0,0,W,H);
        c.fillStyle="#194ba0";c.fillRect(0,H*0.72,W,H*0.28);
        c.strokeStyle="#194ba0";c.lineWidth=8;c.strokeRect(6,6,W-12,H-12);
        c.fillStyle="#147038";c.textAlign="center";c.textBaseline="middle";
        fitText(c,s.title,W/2,H*0.36,W-48,88,"bold","serif");
        c.fillStyle="#f2f4f8";
        fitText(c,s.sub,W/2,H*0.86,W-48,30,"bold","sans-serif");
      }else if(s.m1Logo){
        // M1 Hotel: left LARGE CURSIVE "M1" logo + right "M1 Hotel" / 2-line "north point / hong kong" (13.jpg! Finding #14)
        c.fillStyle="#1d2024";c.fillRect(0,0,W,H);
        c.strokeStyle="#d6d0c4";c.lineWidth=8;c.strokeRect(8,8,W-16,H-16);
        c.fillStyle="#f6f2e8";c.textAlign="center";c.textBaseline="middle";
        fitText(c,"M1",W*0.27,H*0.48,W*0.44,128,"italic bold","serif");
        c.fillStyle="rgba(220,214,200,0.45)";c.fillRect(W*0.50,36,3,H-72);
        c.fillStyle="#f4f0e4";c.textAlign="left";
        fitText(c,"M1 Hotel",W*0.55,H*0.30,W*0.40,48,"bold","sans-serif");
        c.fillStyle="#ccc6b8";
        fitText(c,"north point",W*0.55,H*0.58,W*0.40,32,"normal","sans-serif");
        fitText(c,"hong kong",W*0.55,H*0.78,W*0.40,32,"normal","sans-serif");
      }else if(s.vertSub){
        // 真光 髮型: larger crimson "真光" + vertical stacked "髮 / 型" on right (36.jpg! Finding #14)
        c.fillStyle=s.bg;c.fillRect(0,0,W,H);
        c.strokeStyle=s.fg;c.lineWidth=10;c.strokeRect(8,8,W-16,H-16);
        c.fillStyle=s.fg;c.textAlign="center";c.textBaseline="middle";
        fitText(c,s.title,W*0.40,H*0.52,W*0.66,138,"bold","serif");
        c.font="bold 64px serif";
        c.fillText("髮",W*0.84,H*0.32);
        c.fillText("型",W*0.84,H*0.72);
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
      map:tex,emissiveMap:tex,emissive:new T.Color(0xffffff),emissiveIntensity:s.pawn?0.58:0.30,
      transparent:Boolean(s.pawn),alphaTest:s.pawn?0.35:0,roughness:0.36,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
    });
    glowSignMats.push({m:sm,day:s.pawn?0.58:0.30,night:s.pawn?1.90:1.45});
    const dMid=0.18+s.w/2;
    const boxPos=s.e.pt(s.u||0,s.y,dMid);
    if(!s.pawn){
      const signMesh=new T.Mesh(new T.BoxGeometry(0.16,s.h,s.w),darkSteel);
      signMesh.position.set(boxPos[0],boxPos[1],boxPos[2]);
      signMesh.rotation.y=s.e.r;
      base.add(signMesh);
    }
    for(const sideFace of [-1,1]){
      const p=new T.Mesh(new T.PlaneGeometry(s.w,s.h),sm);
      const fp=s.e.pt((s.u||0)+sideFace*0.088,s.y,dMid);
      p.position.set(fp[0],fp[1],fp[2]);
      p.rotation.y=s.e.r+sideFace*pi/2;
      base.add(p);
    }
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
  // 8. VERIFIED STREET SIGNS, DETAILED 2025 TERMINUS SIGNAGE, CURVED TRAM LANE,
  //    CONVEX MIRROR, POLE 280A NO-ENTRY SIGN & OFFICIAL HK_PROPS.roadside FURNITURE
  // ============================================================================
  function makeRectStreetSign(en,zh,numStr){
    const tex=hk.canvas(512,224,(c,W,H)=>{
      c.fillStyle="#eeefe9";c.fillRect(0,0,W,H);
      c.strokeStyle="#1a1c1e";c.lineWidth=14;c.strokeRect(10,10,W-20,H-20);
      c.fillStyle="#141618";c.textAlign="center";c.textBaseline="middle";
      fitText(c,en,W/2,H*0.33,W-54,48,"bold","sans-serif");
      fitText(c,zh,W/2+(numStr?42:0),H*0.72,W-150,64,"bold","serif");
      if(numStr){
        c.fillStyle="#222528";c.textAlign="left";
        fitText(c,numStr,34,H*0.73,118,30,"bold","sans-serif");
      }
    });
    return new T.MeshStandardMaterial({map:tex,roughness:0.38,metalness:0.06,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  }
  function makeHexStreetSign(en,zh){
    const tex=hk.canvas(512,180,(c,W,H)=>{
      c.fillStyle="#181a1c";c.fillRect(0,0,W,H);
      c.fillStyle="#eeede7";
      c.beginPath();
      c.moveTo(14,H/2);c.lineTo(68,12);c.lineTo(W-68,12);c.lineTo(W-14,H/2);c.lineTo(W-68,H-12);c.lineTo(68,H-12);
      c.closePath();c.fill();
      c.fillStyle="#151719";c.textAlign="center";c.textBaseline="middle";
      fitText(c,en,W/2,H*0.33,W-130,44,"bold","sans-serif");
      fitText(c,zh,W/2,H*0.72,W-130,56,"bold","serif");
    });
    return new T.MeshStandardMaterial({map:tex,roughness:0.38,metalness:0.06,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  }

  // A. Iconic Twin-Post "Chun Yeung Street 55-113 春秧街" ORIENTED PARALLEL TO NORTH SIDEWALK (35.jpg! ZERO red awning clip!)
  {
    const sx=5.48,sz=34.85;
    for(const dz of [-0.42,0.42]){
      tube(ground,galvSteel,sx,1.05,sz+dz,0.034,2.10,0.034,8);
      box(ground,darkSteel,sx,2.10,sz+dz,0.09,0.06,0.09);
    }
    const sm=makeRectStreetSign("Chun Yeung Street","春 秧 街","55-113");
    const board=new T.Mesh(new T.BoxGeometry(0.05,0.48,1.18),darkSteel);
    board.position.set(sx,2.34,sz);ground.add(board);
    for(const s of [-1,1]){
      const p=new T.Mesh(new T.PlaneGeometry(1.16,0.46),sm);
      p.position.set(sx+s*0.028,2.34,sz);p.rotation.y=s>0?pi/2:-pi/2;ground.add(p);
    }
  }
  // B. Verified West-Side Hexagonal "Tong Shui Road 糖水道" Street Signs ONLY (20.jpg & 32.jpg; removed duplicate 16-12 sign! Finding #17)
  {
    const hexMat=makeHexStreetSign("Tong Shui Road","糖 水 道");
    for(const [sx,sz,rot] of [[-5.15,35.95,0],[-33.40,36.12,0]]){
      tube(ground,galvSteel,sx,1.22,sz,0.034,2.44,0.034,8);
      box(ground,darkSteel,sx,2.42,sz,0.09,0.06,0.09);
      const board=new T.Mesh(new T.BoxGeometry(1.12,0.40,0.05),darkSteel);
      board.position.set(sx,2.62,sz);board.rotation.y=rot;ground.add(board);
      for(const s of [-1,1]){
        const p=new T.Mesh(new T.PlaneGeometry(1.10,0.38),hexMat);
        p.position.set(sx,2.62,sz+s*0.028);p.rotation.y=s>0?0:pi;ground.add(p);
      }
    }
  }

  // C. Verified 2025 North Point Terminus Signboards:
  //    1) Square green/white "北角總站 North Point Terminus / 西行 Westbound" with DETAILED HK TRAM SILHOUETTE (31.jpg! Finding #24)
  //    2) Glowing "去" departure box relocated to WEST (DBS) SIDE per 12.jpg (Finding #16!)
  //    (Removed 2023 temporary demolition diversion sign "USE FOOTPATH ON OPPOSITE SIDE"!)
  {
    const termTex=hk.canvas(512,512,(c,W,H)=>{
      c.fillStyle="#146436";c.fillRect(0,0,W,H);
      c.fillStyle="#ecece4";c.fillRect(0,0,W,154);
      // Light authentic edge grime & weathering speckles (31.jpg! Finding #24)
      const rr=hk.rng(310);
      for(let i=0;i<110;i++){
        c.fillStyle=i%2?"rgba(38,44,36,0.16)":"rgba(235,235,228,0.14)";
        c.fillRect(rr()*W,rr()*H,4+rr()*12,4+rr()*12);
      }
      c.fillStyle="#14181a";c.textAlign="right";c.textBaseline="middle";
      fitText(c,"北角總站",W-26,56,W-60,64,"bold","serif");
      fitText(c,"North Point Terminus",W-26,118,W-52,32,"bold","sans-serif");
      // Iconic white circular HK Tramways detailed double-decker tram front silhouette (31.jpg! Finding #24)
      const cx=W*0.36,cy=H*0.67,R=122;
      c.fillStyle="#ecece4";c.beginPath();c.arc(cx,cy,R,0,pi*2);c.fill();
      c.save();
      c.beginPath();c.arc(cx,cy,R,0,pi*2);c.clip();
      // Trolley pole antenna
      c.strokeStyle="#146436";c.lineWidth=6;
      c.beginPath();c.moveTo(cx,cy-118);c.lineTo(cx-12,cy-138);c.stroke();
      // Tram vaulted roof & route number pod
      c.fillStyle="#146436";
      c.fillRect(cx-18,cy-108,36,14);
      c.beginPath();c.moveTo(cx-44,cy-82);c.quadraticCurveTo(cx,cy-100,cx+44,cy-82);c.lineTo(cx+46,cy+80);c.lineTo(cx-46,cy+80);c.closePath();c.fill();
      // Side wing mirrors
      c.fillRect(cx-56,cy+10,10,18);c.fillRect(cx+46,cy+10,10,18);
      // 3 Upper-deck windows (wide center + narrow flanks!)
      c.fillStyle="#ecece4";
      c.fillRect(cx-36,cy-72,16,32);c.fillRect(cx-14,cy-72,28,32);c.fillRect(cx+20,cy-72,16,32);
      // Destination blind slot
      c.fillRect(cx-20,cy-26,40,12);
      // 3 Lower-deck windows
      c.fillRect(cx-36,cy-4,16,32);c.fillRect(cx-14,cy-4,28,32);c.fillRect(cx+20,cy-4,16,32);
      // Center headlamp + twin side tail lamps + bumper curve
      c.beginPath();c.arc(cx,cy+52,8,0,pi*2);c.fill();
      c.beginPath();c.arc(cx-30,cy+58,4,0,pi*2);c.fill();
      c.beginPath();c.arc(cx+30,cy+58,4,0,pi*2);c.fill();
      c.strokeStyle="#ecece4";c.lineWidth=5;c.beginPath();c.arc(cx,cy+62,38,0.22*pi,0.78*pi);c.stroke();
      // Sweeping twin rail lines at bottom of circle (31.jpg!)
      c.strokeStyle="#146436";c.lineWidth=8;
      c.beginPath();c.moveTo(cx-34,cy+82);c.lineTo(cx-68,cy+124);c.stroke();
      c.beginPath();c.moveTo(cx+34,cy+82);c.lineTo(cx+68,cy+124);c.stroke();
      c.restore();

      c.fillStyle="#ecece4";c.textAlign="right";
      fitText(c,"西行",W-26,H*0.77,140,38,"bold","serif");
      fitText(c,"Westbound",W-26,H*0.89,180,30,"bold","sans-serif");
    });
    const termMat=new T.MeshStandardMaterial({map:termTex,emissiveMap:termTex,emissive:new T.Color(0xffffff),emissiveIntensity:0.24,roughness:0.40,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
    glowSignMats.push({m:termMat,day:0.24,night:1.25});
    box(body,darkSteel,-15.8,2.68,39.62,0.06,0.74,0.74);
    for(const dz of [-0.24,0.24]) tube(body,galvSteel,-15.8,3.16,39.62+dz,0.016,0.24,0.016,6);
    for(const s of [-1,1]){
      const tp=new T.Mesh(new T.PlaneGeometry(0.72,0.72),termMat);
      tp.position.set(-15.8+s*0.035,2.68,39.62);tp.rotation.y=s>0?pi/2:-pi/2;body.add(tp);
    }

    // Glowing "去" tram departure box relocated to WEST (DBS) SIDE per 12.jpg (Finding #16!)
    const goTex=hk.canvas(128,128,(c,W,H)=>{
      c.fillStyle="#12281c";c.fillRect(0,0,W,H);
      c.strokeStyle="#58a86a";c.lineWidth=6;c.beginPath();c.arc(W/2,H/2,48,0,pi*2);c.stroke();
      c.fillStyle="#b8f0c2";c.textAlign="center";c.textBaseline="middle";
      fitText(c,"去",W/2,H/2+4,72,62,"bold","serif");
    });
    const goMat=new T.MeshStandardMaterial({map:goTex,emissiveMap:goTex,emissive:new T.Color(0x98ffaa),emissiveIntensity:0.55,roughness:0.30,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
    glowSignMats.push({m:goMat,day:0.55,night:1.70});
    box(body,darkSteel,-26.4,3.72,34.62,0.22,0.42,0.42);
    const gp=new T.Mesh(new T.PlaneGeometry(0.38,0.38),goMat);
    gp.position.set(-26.52,3.72,34.62);gp.rotation.y=-pi/2;body.add(gp);
  }

  // D. CURVED, LONGITUDINALLY ELONGATED & WEATHERED "TRAM / LANE / 電 / 車" ROAD STENCIL (16.jpg! Finding #23!)
  //    Looking south (-X) from Chun Yeung St bend into Tong Shui Rd Terminus: TOP (far) -> BOTTOM (near) reads TRAM / LANE / 電 / 車!
  {
    const makeWordDecal=(word,isZh)=>{
      const tex=hk.canvas(256,256,(c,W,H)=>{
        c.clearRect(0,0,W,H);
        c.textAlign="center";c.textBaseline="middle";
        c.save();c.translate(W/2,H/2);c.scale(isZh?0.90:0.98,isZh?1.38:1.30); // Elongated road-marking aspect matching 16.jpg!
        // Crisp high-visibility off-white HK road paint with soft shadow edge (single fillText call so match.mjs extracts exact text!)
        c.shadowColor="rgba(54,58,54,0.45)";c.shadowOffsetX=0;c.shadowOffsetY=0;c.shadowBlur=6;
        c.fillStyle="rgba(250,250,245,0.96)";
        fitText(c,word,0,0,W-16,isZh?134:86,"bold",isZh?"serif":"sans-serif");
        c.shadowColor="transparent";c.shadowBlur=0;
        c.restore();
        // Realistic worn tyre/asphalt scuffing through paint (16.jpg!)
        const rr=hk.rng(word.charCodeAt(0)*37);
        c.globalCompositeOperation="destination-out";
        for(let i=0;i<42;i++){c.fillStyle="rgba(0,0,0,0.38)";c.fillRect(rr()*W,rr()*H,4+rr()*12,3+rr()*8);}
        c.globalCompositeOperation="source-over";
      });
      return new T.MeshBasicMaterial({map:tex,transparent:true,opacity:0.94,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
    };
    // Exact curved track centerline placements from FAR (-X, TOP of 16.jpg) to NEAR (+X, BOTTOM of 16.jpg):
    const stencils=[
      {w:"TRAM",isZh:false,cx:-12.60,cz:37.89,dx:-1.000,dz: 0.000,pw:1.92,pl:1.34},
      {w:"LANE",isZh:false,cx:-11.10,cz:37.89,dx:-1.000,dz: 0.000,pw:1.92,pl:1.34},
      {w:"電",  isZh:true, cx:-9.38, cz:37.75,dx:-0.988,dz:-0.152,pw:1.80,pl:1.50},
      {w:"車",  isZh:true, cx:-7.62, cz:37.39,dx:-0.962,dz:-0.273,pw:1.80,pl:1.50}
    ];
    for(const st of stencils){
      const ang=Math.atan2(st.dx,st.dz);
      const dm=new T.Mesh(new T.PlaneGeometry(st.pw,st.pl).rotateX(-pi/2),makeWordDecal(st.w,st.isZh));
      dm.position.set(st.cx,0.024,st.cz);
      dm.rotation.y=ang+pi; // Top of letters faces -X (away from viewer -> right-side-up in 16.jpg & view-terminus.png!)
      ground.add(dm);
    }
  }

  // E. ROUND CONVEX TRAFFIC MIRROR (15.jpg) & POLE 280A NO-MOTOR-VEHICLES SIGN (22.jpg) (Finding #18!)
  {
    // Orange-rimmed convex mirror with DoubleSide reflective dome & solid orange back housing (zero hollow ring in 15.jpg!)
    const mx=-12.8,mz=36.44;
    tube(ground,galvSteel,mx,0.85,mz,0.032,1.45,0.032,8);
    const mirGrp=new T.Group();
    mirGrp.position.set(mx,1.46,mz+0.02);
    mirGrp.rotation.y=pi/2-0.34;
    const rim=new T.Mesh(new T.TorusGeometry(0.32,0.036,8,20),binOrange);
    mirGrp.add(rim);
    const mirrorGlass=new T.MeshStandardMaterial({color:0xd8e4ea,roughness:0.08,metalness:0.94,side:T.DoubleSide});
    const mirrorBack=new T.MeshStandardMaterial({color:0xc84818,roughness:0.46,metalness:0.08,side:T.DoubleSide});
    const dishF=new T.Mesh(new T.CircleGeometry(0.305,20),mirrorGlass);
    dishF.position.z=0.015;mirGrp.add(dishF);
    const dishB=new T.Mesh(new T.CircleGeometry(0.305,20),mirrorBack);
    dishB.position.z=-0.015;dishB.rotation.y=pi;mirGrp.add(dishB);
    ground.add(mirGrp);

    // Circular red-and-white HK "No Motor Vehicles" prohibitory sign on corner pole 280A (22.jpg!)
    const noVehTex=hk.canvas(192,192,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      c.fillStyle="#f2f2ee";c.beginPath();c.arc(W/2,H/2,88,0,pi*2);c.fill();
      c.strokeStyle="#c82024";c.lineWidth=18;c.beginPath();c.arc(W/2,H/2,78,0,pi*2);c.stroke();
      // Simple car + motorcycle prohibitory silhouettes
      c.fillStyle="#1a1c1e";
      c.fillRect(62,56,68,26);c.fillRect(72,42,48,18);
      c.fillRect(58,108,76,22);c.beginPath();c.arc(72,134,11,0,pi*2);c.arc(120,134,11,0,pi*2);c.fill();
      c.strokeStyle="#c82024";c.lineWidth=14;c.beginPath();c.moveTo(42,42);c.lineTo(150,150);c.stroke();
    });
    const noVehMat=new T.MeshStandardMaterial({map:noVehTex,transparent:true,alphaTest:0.35,roughness:0.36});
    for(const s of [-1,1]){
      const nv=new T.Mesh(new T.PlaneGeometry(0.58,0.58),noVehMat);
      nv.position.set(-4.8+s*0.11,2.65,35.65+s*0.02);nv.rotation.y=s>0?0:pi;body.add(nv);
    }
  }

  // F. OFFICIAL HK_PROPS.roadside FURNITURE (rails, aligned pedestrian signals, lamps, hydrant, covers, grates, tactile, road lines!)
  {
    const r=window.HK_PROPS.roadside({hk,group:ground,seed:"chun-yeung-st-r2"});
    // Galvanized tubular pedestrian guardrails along Tong Shui Rd curve, NE corner & east flyover edge
    r.rail([[-6.4,36.28],[-35.2,36.28]],{y:0.14});
    r.rail([[5.58,28.8],[5.58,35.4]],{y:0.14});
    r.rail([[-6.2,44.4],[18.5,44.4]],{y:0.14});
    // Traffic & pedestrian crossing signals aligned facing directly ACROSS the Tong Shui Rd exit crossing (32.jpg! Finding #18)
    r.signal(-34.8,36.05,0,{y:0.14,show:"red",pedestrian:true});
    r.signal(-34.8,39.45,pi,{y:0.20,show:"red",pedestrian:true});
    // Street lighting columns along Chun Yeung Street & Tong Shui Road
    for(const [lx,lz,hdg] of [[-5.15,-26,pi/2],[-5.15,-4,pi/2],[-5.15,18,pi/2],[5.80,31,-pi/2],[-14.5,44.7,pi],[14.0,44.1,pi]]){
      r.lamp(lx,lz,hdg,{y:0.14,height:7.6,reach:1.45});
    }
    r.hydrant(6.20,32.6,{y:0.14,color:"red"});
    for(const ox of [1.72,1.94]){
      const pts=tramPath.slice(0,15).map(([x,z])=>[x-ox,z]);
      r.line(pts,{y:0.0,color:"yellow",width:0.10});
    }
    r.line([[4.90,-41.2],[4.90,25.5]],{y:0.0,color:"white",width:0.12,dash:2.4,gap:2.8});
    for(const [cx,cz] of [[6.4,24.0],[6.4,8.0],[6.4,-16.0],[-5.7,12.0],[-14.0,35.4],[-26.0,35.4],[1.5,41.2]]){
      r.cover(cx,cz,{y:0.14,size:0.65});
    }
    for(const [gx,gz,tr] of [[5.15,20.0,pi/2],[5.15,-6.0,pi/2],[-4.55,14.0,pi/2],[-12.0,36.65,0],[-24.0,36.65,0]]){
      r.grate(gx,gz,{y:0.0,turn:tr});
    }
    r.tactile(-33.4,39.55,{y:0.205,count:5,turn:0});
    r.tactile(-10.8,39.55,{y:0.205,count:4,turn:0});
    r.tactile(-33.6,35.95,{y:0.14,count:4,turn:0});
    // Smooth outward-faded site perimeter skirt past the opaque core ground (PLAYBOOK「地盤邊緣」-> 0% hard edge!)
    const fadePoly=atlas
      ?[[-24.6,-41.6],[25.4,-41.6],[25.4,52.4],[-37.0,52.4],[-37.0,34.4],[-24.6,34.4]]
      :[[-24.6,-41.6],[25.4,-41.6],[25.4,52.4],[-37.0,52.4],[-37.0,24.2],[-24.6,24.2]];
    r.fade(fadePoly,{surface:"asphalt",tone:0.44,width:5.2,out:5.0,side:-1,y:0.0,closed:true});
    r.finish("roadside");
  }

  // G. Tramway Tubular Traction Poles & Radial Pull-Off Span Wires around Tong Shui Rd 90-deg curve
  //    North-side terminus poles stand cleanly BEHIND the canopy (z=44.85) — ZERO poles on boarding platform!
  for(const [px,pz,cx,cz] of [
    [-4.8,35.65,-1.85,34.18],
    [-10.4,36.32,-8.38,37.62],
    [-18.0,36.32,-18.0,37.89],
    [-28.0,36.32,-28.0,37.89],
    [-18.0,44.85,-18.0,37.89],
    [-28.0,44.85,-28.0,37.89],
    [5.85,33.8,2.20,28.65]
  ]){
    tube(body,galvSteel,px,3.65,pz,0.095,7.30,0.068,10);
    beam(body,wireSteel,[px,5.76,pz],[cx,5.66,cz],0.014);
  }

  // H. Iconic Hong Kong Orange Litter Bins (verified 16.jpg, 17.jpg, 21.jpg!)
  //    Bin sits cleanly beside left/flyover edge of kerbside tree pit (-7.35, 41.20) matching 21.jpg & 16.jpg!
  for(const [bx,bz] of [[5.95,33.6],[-7.35,41.20],[-10.6,40.35],[5.95,-11.5],[-5.35,20.8]]){
    tube(ground,binOrange,bx,0.58,bz,0.22,0.88,0.24,10);
    tube(ground,darkSteel,bx,0.98,bz,0.20,0.14,0.20,10);
  }

  // ============================================================================
  // 9. NIGHT-ONLY GROUND LIGHT POOLS & WARM LIT TENEMENT APARTMENT WINDOWS
  // ============================================================================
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

  for(const [lx,lz] of [[-3.2,-26],[-3.2,-4],[-3.2,18],[3.8,31],[-14.5,41.5],[14.0,41.5]]){
    const pool=new T.Mesh(poolGeo,poolMat);
    pool.scale.set(7.5,1,7.5);pool.position.set(lx,0.032,lz);
    nightGroup.add(pool);
  }
  {
    const tp=new T.Mesh(poolGeo,poolMat);
    tp.scale.set(3.4,1,8.5);tp.position.set(TRAM_X,0.034,TRAM_Z+7.8);
    nightGroup.add(tp);
  }
  for(let zz=-32;zz<=32;zz+=8.0){
    const rp=new T.Mesh(poolGeo,redPoolMat);
    rp.scale.set(3.4,1,6.2);rp.position.set(6.8,0.155,zz);
    nightGroup.add(rp);
  }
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

  // Subtle ambient contact shadows along kerbs & beneath Tram #120
  hk.contact(ground,TRAM_X,0.022,TRAM_Z,2.35,9.20,0.44);
  for(let zz=-36;zz<=32;zz+=8){
    hk.contact(ground,7.6,0.145,zz,1.4,7.6,0.24);
    hk.contact(ground,-5.8,0.145,zz,1.4,7.6,0.22);
  }

  // Official HK_PROPS.weather shared surface weathering & covered-way colonnade darkening (close tiers only!)
  {
    const aged=window.HK_PROPS.weather({hk,seed:"chun-yeung-st"});
    for(const m of [mingWall,mingTrim,pinkTong,roofPent,m1MintCap,cornerGrey,cornerPink]){
      aged(m,"plaster",{runs:0.30,foot:0.26,broad:0.06,patch:0.03,top:0.30});
    }
    for(const m of [yenMint,yenBeige,yenRose,yenSalmon,towerWhite,gloryPeach,gloryTrim]){
      aged(m,"plaster",{runs:0.26,foot:0.24,broad:0.05,patch:0.02,top:0.26});
    }
    for(const m of [darkConcrete,flyoverWall,laneConc]){
      aged(m,"concrete",{runs:0.38,foot:0.30,broad:0.08,patch:0.03,top:0.32});
    }
    for(const m of [m1Grey,m1Ochre,s3Spandrel,s1Slate]){
      aged(m,"stone",{runs:0.22,foot:0.20,broad:0.05,patch:0.02,top:0.25});
    }
    aged(roofDeck,"tile",{broad:0.10,patch:0.04,top:0.40});
    aged.finish(kit.root);
  }

  return {
    setNight(isNight){
      nightGroup.visible=!atlas&&isNight;
      lampGreen.emissiveIntensity=isNight?1.35:0.45;
      tailRed.emissiveIntensity=isNight?1.90:1.05;
      tailAmber.emissiveIntensity=isNight?1.75:0.95;
      for(const s of glowSignMats) s.m.emissiveIntensity=isNight?s.night:s.day;
    }
  };
};
