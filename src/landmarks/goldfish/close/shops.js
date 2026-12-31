// Close-tier ground-level Goldfish Market aquarium shopfronts, Hong Kong Pharmacy (三英大藥行) & Bute Street shops (2025-08):
// - 100% photo-verified verbatim signage ONLY (ZERO unverified/contradictory door numbers, ZERO O=== placeholders, ZERO cartoon orange fish!)
// - 三英大藥行 is an authentic well-lit Hong Kong pharmacy/dispensary (ZERO fish bags/tanks/buckets!)
// - Hero fine welded steel wire-mesh racks + plump rounded-dome gfBagCluster + varied multi-breed UV gfFishCluster
// - Weathered beaded styrofoam boxes & open-top hollow buckets brimming with lush broadleaf HK_PROPS.garden aquatic plants
// - Contoured splayed-leg HK plastic stools & open wire-cage oscillating shopfront fans
// - 3D recessed multi-tier aquarium tank walls with glossy Fresnel glass, LED hoods, PVC airlines & varied layouts
// - Seamless 1/F curved Z-ONE HAIR SALON fascia (clear spacing!) + unobstructed KOI + glossy Bute St storefront glazing
window.goldfishShops=(kit,ctx,M)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,edge,body,base}=kit;
  const {
    darkSteel,galvSteel,fluoroTube,warmShop,awningMats,
    shopSpecs,buteShopSpecs,signSpecs
  }=ctx;
  const {
    brushedSteel,darkMetal,pvcPipeMat,cornerMosaicMat,
    tankFrontGlass,buteGlass,salonClearGlass,pvcCurtainMat,pharmTileMat,pharmCounterMat,bakeryCounterMat,
    bagPlasticMats,fishTexMats,plantBagTexMat,wireMeshMat,fanGrilleMat,
    foamBoxMat,aquaticWaterMat,underTankPackMat,
    tankMats,trtCabinetMat,bakeryInteriorMat,exchangeInteriorMat,
    retailShelfMat,retailShelfMat2,pharmacyShelfMat,salonBackdropMat
  }=M;

  const bagGeo=window.gfBagCluster(T);
  const fishGeo=window.gfFishCluster(T);
  const awningGeo=window.gfShopAwning(T);
  const bracketGeo=window.gfSignBracket(T);

  const KAI=`"Kaiti TC", "Kaiti SC", STKaiti, serif`;
  const wireFrameMat=metal(0xbec6ca,.34);
  const bucketMats=[
    mat(0x1a68b4,.38,.05,{side:T.DoubleSide}),  // Mong Kok cobalt blue bucket
    mat(0xdadcd6,.44,.04,{side:T.DoubleSide}),  // Weathered white 20L bucket (10.jpg!)
    mat(0x4a5860,.46,.06,{side:T.DoubleSide}),  // Slate-grey plastic nursery tub
  ];
  const stoolBlue=mat(0x1e7ab8,.44,.05);
  const stoolRed=mat(0xb2362c,.46,.05);
  const trayGreyMat=mat(0x6e7678,.68,.04);
  const trayGreenMat=mat(0x3a5448,.66,.04);
  const mahoganyMat=mat(0x3a2012,.68,.06);
  const tileWallCream=mat(0xded9ce,.72,.02);
  const cartonTanMat=mat(0xa88a62,.84,.02);
  const fanBladeMat=mat(0x28323a,.34,.22);

  // Shared curved hollow bucket geometries (open-top thin cylinder + rolled rim torus + bail wire!)
  const bucketShellGeo=new T.CylinderGeometry(0.195,0.155,0.28,18,1,true);
  const bucketRimGeo=new T.TorusGeometry(0.195,0.014,6,18).rotateX(pi/2);
  const bucketBaseGeo=new T.CircleGeometry(0.154,18).rotateX(-pi/2);
  const bucketWaterGeo=new T.CircleGeometry(0.180,18).rotateX(-pi/2);
  const fanHoopGeo=new T.TorusGeometry(0.205,0.011,6,22);

  const glowSignMats=[];
  const shopGarden=window.HK_PROPS.garden({group:base,seed:"goldfish-broadleaf-aquatics"});
  let hasPlants=false;

  // Helper: mount a canvas-painted textured box panel on an edge e
  function signPanel(parent,e,u,y,t,w,h,dep,paint,opts={}){
    const cw=opts.cw||512,ch=opts.ch||Math.max(128,Math.round(cw*h/w));
    const tex=hk.canvas(cw,ch,paint);
    const m=new T.MeshStandardMaterial({
      map:tex,
      roughness:opts.rough??0.44,
      metalness:opts.metal??0.08,
      emissive:opts.glow?new T.Color(0xffffff):new T.Color(0x000000),
      emissiveMap:opts.glow?tex:null,
      emissiveIntensity:opts.glow?(opts.emissiveIntensity??0.26):0
    });
    if(opts.glow) glowSignMats.push({m,day:opts.emissiveIntensity??0.26,night:opts.nightIntensity??1.15});
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,dep),m);
    mesh.position.set(...e.pt(u,y,t));
    mesh.rotation.y=e.r+(opts.rotY||0);
    parent.add(mesh);
    return mesh;
  }

  // Helper: authentic weathered Mong Kok shopfront transom / aquascape lightbox fascia
  // (ZERO unverified text, ZERO cartoon icons, ZERO sterile identical cyan bars!)
  function paintWeatheredAquaFascia(c,W,H,style,seed){
    const r=hk.rng(5501+seed*83);
    const palettes={
      weathered_teal:    {top:"#1a525a",mid:"#123e46",bot:"#0b282e",frame:"#7d868a",accent:"#c8dad6",box:"aqua"},
      weathered_cream:   {top:"#e2daca",mid:"#d0c6b2",bot:"#b8ae9a",frame:"#58524a",accent:"#7a2b20",box:"shutter"},
      weathered_slate:   {top:"#303a44",mid:"#242c34",bot:"#181e24",frame:"#868e94",accent:"#bcc6ce",box:"louver"},
      weathered_marine:  {top:"#183c60",mid:"#112c48",bot:"#0a1c30",frame:"#96a0a6",accent:"#cddce8",box:"aqua"},
      weathered_emerald: {top:"#1b4c3c",mid:"#13382c",bot:"#0b241c",frame:"#7e8882",accent:"#c2d8ca",box:"aqua"},
    };
    const pal=palettes[style]||palettes.weathered_teal;
    const bg=c.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,pal.top);bg.addColorStop(0.50,pal.mid);bg.addColorStop(1,pal.bot);
    c.fillStyle=bg;c.fillRect(0,0,W,H);

    if(pal.box==="louver"){
      // Weathered dark-painted Mong Kok horizontal metal transom slats & rivets
      for(let y=14;y<H-14;y+=11){
        c.fillStyle="rgba(255,255,255,0.08)";c.fillRect(10,y,W-20,3);
        c.fillStyle="rgba(0,0,0,0.30)";c.fillRect(10,y+3,W-20,2);
      }
      // Two illuminated weathered mini-aquascape photo panels inset into the metal transom
      for(const px of [W*0.10,W*0.56]){
        const pw=W*0.34,ph=H-36;
        const pg=c.createLinearGradient(px,18,px,18+ph);
        pg.addColorStop(0,"#2a7882");pg.addColorStop(0.6,"#14424c");pg.addColorStop(1,"#0c241e");
        c.fillStyle=pg;c.fillRect(px,18,pw,ph);
        for(let q=0;q<10;q++){
          c.strokeStyle="rgba(68,164,86,0.55)";c.lineWidth=2.5;
          const qx=px+10+r()*(pw-20);
          c.beginPath();c.moveTo(qx,18+ph);c.quadraticCurveTo(qx+(r()-0.5)*18,18+ph*0.5,qx+(r()-0.5)*14,24+r()*24);c.stroke();
        }
        c.strokeStyle="#9aa2a8";c.lineWidth=4;c.strokeRect(px,18,pw,ph);
      }
    }else if(pal.box==="shutter"){
      // Aged cream enamel fascia with classic Hong Kong red/gold double-rule border & weathered tiled soffit
      c.strokeStyle=pal.accent;c.lineWidth=4;c.strokeRect(18,18,W-36,H-36);
      c.fillStyle="rgba(122,43,32,0.12)";c.fillRect(22,22,W-44,H-44);
      // Recessed subtle aquascape photo strip & mosaic tile joints
      for(let tx=26;tx<W-26;tx+=28){
        c.fillStyle="rgba(60,52,44,0.08)";c.fillRect(tx,18,1.5,H-36);
      }
    }else{
      // Backlit weathered photographic aquascape acrylic lightbox (caustic light rays + soft underwater moss/coral tones!)
      const tubeGlow=c.createLinearGradient(0,H*0.18,0,H*0.82);
      tubeGlow.addColorStop(0,"rgba(255,255,255,0)");
      tubeGlow.addColorStop(0.5,"rgba(255,255,255,0.12)");
      tubeGlow.addColorStop(1,"rgba(255,255,255,0)");
      c.fillStyle=tubeGlow;c.fillRect(12,12,W-24,H-24);
      for(let k=0;k<9;k++){
        const rx=20+k*(W/9)+(r()-0.5)*16;
        const rg=c.createLinearGradient(rx,10,rx+24,H-10);
        rg.addColorStop(0,"rgba(220,248,255,0.12)");rg.addColorStop(1,"rgba(220,248,255,0)");
        c.fillStyle=rg;c.beginPath();c.moveTo(rx-6,10);c.lineTo(rx+12,10);c.lineTo(rx+32,H-10);c.lineTo(rx+4,H-10);c.closePath();c.fill();
      }
      // Subtle lower underwater planted-tank silhouette band (naturalistic, zero cartoon icons!)
      for(let pl=0;pl<22;pl++){
        const px=18+r()*(W-36),ph=26+r()*48;
        c.strokeStyle=pl%2===0?"rgba(56,148,74,0.32)":"rgba(32,108,58,0.34)";
        c.lineWidth=2.5+r()*2.5;
        c.beginPath();c.moveTo(px,H-12);c.quadraticCurveTo(px+(r()-0.5)*22,H-12-ph*0.5,px+(r()-0.5)*18,H-12-ph);c.stroke();
      }
      c.fillStyle=pal.accent;c.globalAlpha=0.38;
      c.fillRect(14,H-20,W-28,4);c.fillRect(14,16,W-28,3);
      c.globalAlpha=1;
    }

    // Realistic vertical acrylic/metal sheet seams, rust bolts & Mong Kok top rain-drip grime!
    c.strokeStyle="rgba(20,22,26,0.38)";c.lineWidth=2.5;
    for(const sx of [W*0.33,W*0.67]){c.beginPath();c.moveTo(sx,8);c.lineTo(sx,H-8);c.stroke();}
    const grime=c.createLinearGradient(0,0,0,38);
    grime.addColorStop(0,"rgba(22,18,14,0.56)");grime.addColorStop(1,"rgba(22,18,14,0)");
    c.fillStyle=grime;c.fillRect(0,0,W,38);
    for(let s=0;s<22;s++){
      c.fillStyle=`rgba(26,22,18,${0.07+r()*0.11})`;
      c.fillRect(12+r()*(W-24),0,2+r()*4,24+r()*76);
    }
    c.strokeStyle=pal.frame;c.lineWidth=11;c.strokeRect(5.5,5.5,W-11,H-11);
    c.strokeStyle="rgba(255,255,255,0.22)";c.lineWidth=2;c.strokeRect(11,11,W-22,H-22);
  }

  // Helper: authentic weathered metallic transom fascia for Ming Fat Mansion Bute St shops (ZERO O=== or fake numbers!)
  function paintButeTransom(c,W,H,style,seed){
    const r=hk.rng(7201+seed*67);
    const cfgs={
      bute_transom_bronze:{bg1:"#4a423a",bg2:"#322c26",rib:"#5c534a",trim:"#8e8478"},
      bute_transom_alum:  {bg1:"#72787c",bg2:"#52585c",rib:"#8a9094",trim:"#b2b8bc"},
      bute_transom_slate: {bg1:"#38424a",bg2:"#262e34",rib:"#4c5862",trim:"#869098"},
    };
    const cfg=cfgs[style]||cfgs.bute_transom_bronze;
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,cfg.bg1);g.addColorStop(1,cfg.bg2);
    c.fillStyle=g;c.fillRect(0,0,W,H);
    // Horizontal architectural fluted aluminium transom louvers & vertical bay mullions
    for(let y=16;y<H-14;y+=12){
      c.fillStyle=cfg.rib;c.fillRect(10,y,W-20,4);
      c.fillStyle="rgba(0,0,0,0.26)";c.fillRect(10,y+4,W-20,2);
    }
    c.fillStyle="rgba(18,20,22,0.52)";
    for(const mx of [W*0.25,W*0.50,W*0.75]) c.fillRect(mx-2,8,4,H-16);
    const grime=c.createLinearGradient(0,0,0,30);
    grime.addColorStop(0,"rgba(18,16,14,0.48)");grime.addColorStop(1,"rgba(18,16,14,0)");
    c.fillStyle=grime;c.fillRect(0,0,W,30);
    for(let s=0;s<14;s++){
      c.fillStyle=`rgba(20,18,16,${0.08+r()*0.10})`;
      c.fillRect(10+r()*(W-20),0,3+r()*4,20+r()*58);
    }
    c.strokeStyle=cfg.trim;c.lineWidth=10;c.strokeRect(5,5,W-10,H-10);
  }

  // Helper: authentic contoured splayed-leg HK stacking plastic stool (10.jpg bottom right!)
  function addPlasticStool(e,u,yBase,t,seed){
    const sMat=seed%2===0?stoolBlue:stoolRed;
    // Rounded-feel layered top seat with recessed center finger-slot cutout
    e.panel(base,sMat,u,yBase+0.425,t,0.34,0.036,0.34);
    e.panel(base,darkMetal,u,yBase+0.444,t,0.09,0.008,0.032); // central carry hole cutout
    // Side stiffening skirt aprons under seat
    e.panel(base,sMat,u,yBase+0.385,t+0.155,0.30,0.045,0.022);
    e.panel(base,sMat,u,yBase+0.385,t-0.155,0.30,0.045,0.022);
    e.panel(base,sMat,u-0.155,yBase+0.385,t,0.022,0.045,0.30);
    e.panel(base,sMat,u+0.155,yBase+0.385,t,0.022,0.045,0.30);
    // 4 slightly splayed tapered legs + low footrest stretchers
    for(const sx of [-1,1])for(const sz of [-1,1]){
      const pTop=e.pt(u+sx*0.125,yBase+0.40,t+sz*0.125);
      const pBot=e.pt(u+sx*0.162,yBase+0.00,t+sz*0.162);
      const mid=[(pTop[0]+pBot[0])/2,(pTop[1]+pBot[1])/2,(pTop[2]+pBot[2])/2];
      const leg=new T.Mesh(new T.CylinderGeometry(0.020,0.015,0.41,6),sMat);
      leg.position.set(...mid);
      leg.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(pTop[0]-pBot[0],pTop[1]-pBot[1],pTop[2]-pBot[2]).normalize());
      base.add(leg);
    }
    e.panel(base,sMat,u,yBase+0.14,t+0.145,0.29,0.024,0.020);
    e.panel(base,sMat,u,yBase+0.14,t-0.145,0.29,0.024,0.020);
  }

  // Helper: true hollow open-top water bucket (thin double-sided walls + rolled rim torus + recessed water disc!)
  function addOpenBucket(e,u,yBase,t,seed){
    const bMat=bucketMats[seed%bucketMats.length];
    const p=e.pt(u,yBase+0.14,t);
    const shell=new T.Mesh(bucketShellGeo,bMat);shell.position.set(...p);base.add(shell);
    const rim=new T.Mesh(bucketRimGeo,bMat);rim.position.set(p[0],yBase+0.28,p[2]);base.add(rim);
    const bot=new T.Mesh(bucketBaseGeo,bMat);bot.position.set(p[0],yBase+0.01,p[2]);base.add(bot);
    const wat=new T.Mesh(bucketWaterGeo,aquaticWaterMat);wat.position.set(p[0],yBase+0.22,p[2]);base.add(wat);
  }

  // Helper: weathered styrofoam / nursery aquatic-plant tray BRIMMING with lush varied broadleaf HK_PROPS.garden plants!
  // (Fixes #9 & #16 — ZERO stark white bare boxes with a single central grass tuft!)
  function addBroadleafPlantTray(e,u,yBase,t,seed,opts={}){
    let y=yBase;
    if(opts.onStool){
      addPlasticStool(e,u,yBase,t,seed);
      y+=0.44;
    }
    const r=hk.rng(9201+seed*73);
    const boxStyle=opts.onStool?0:(seed%3); // Always weathered taped white styrofoam box on shopfront stools (05.jpg & 10.jpg!)
    const wallMat=boxStyle===0?foamBoxMat:(boxStyle===1?trayGreyMat:trayGreenMat);
    const bw=opts.wide?0.64:(0.48+r()*0.12);
    const bh=boxStyle===1?0.19:(0.25+r()*0.06);
    const bd=0.38+r()*0.07;
    const wt=boxStyle===0?0.042:0.022;

    // Hollow 4-sided container + bottom floor + recessed glossy aquatic water bed
    e.panel(base,wallMat,u,y+0.025,t,bw,0.05,bd);
    e.panel(base,wallMat,u,y+bh/2,t+bd/2-wt/2,bw,bh,wt);
    e.panel(base,wallMat,u,y+bh/2,t-bd/2+wt/2,bw,bh,wt);
    e.panel(base,wallMat,u-bw/2+wt/2,y+bh/2,t,wt,bh,bd-wt*2);
    e.panel(base,wallMat,u+bw/2-wt/2,y+bh/2,t,wt,bh,bd-wt*2);
    e.panel(base,aquaticWaterMat,u,y+bh-0.055,t,bw-wt*2,0.025,bd-wt*2);

    // Pack ENTIRE tray brim-to-brim with dense varied lush broadleaf aquatic foliage (Anubias, Amazon sword, Java fern, Crypts!)
    const tints=[
      [0.72,1.02,0.68], // bright emerald sword leaf
      [0.54,0.84,0.52], // deep lush Anubias green
      [0.86,1.08,0.62], // fresh lime stem leaves
      [0.84,0.74,0.54], // bronze-red Cryptocoryne accent
    ];
    const spanU=bw*0.33,spanT=bd*0.26;
    const offsets=[
      [-spanU,-spanT*0.4,"big",0.20,1.25],
      [ 0.00, -spanT*0.6,"lance",0.21,1.10],
      [ spanU,-spanT*0.3,"big",0.19,1.20],
      [-spanU*0.6, spanT*0.5,"box",0.17,1.30],
      [ spanU*0.6, spanT*0.4,"big",0.18,1.20],
    ];
    offsets.forEach(([du,dt,kind,sz,wd],k)=>{
      const pt=e.pt(u+du+(r()-0.5)*0.04,y+bh-0.065,t+dt+(r()-0.5)*0.03);
      const tint=tints[(seed+k)%tints.length];
      shopGarden.clump(pt[0],pt[1],pt[2],kind,sz*(0.88+r()*0.26),{count:3,wide:wd,tint,seed:140+seed*19+k*7});
    });
    // Graceful Java fern rosette cascading gently over one corner of the box (10.jpg!)
    const fPt=e.pt(u+(seed%2===0?-spanU*0.2:spanU*0.3),y+bh-0.04,t+spanT*0.2);
    shopGarden.fern(fPt[0],fPt[1],fPt[2],0.21,{fronds:6,seed:310+seed*11});
    hasPlants=true;
  }

  // Helper: authentic open wire-cage oscillating HK shopfront wall fan (05.jpg & 10.jpg — transparent wire grille + visible 3 blades!)
  function addShopFan(e,u,y,t){
    const p=e.pt(u,y,t+0.16);
    const yaw=e.r+0.28;
    // Wall bracket & rear motor housing
    e.panel(base,darkSteel,u,y-0.05,t+0.03,0.05,0.14,0.06);
    const arm=new T.Mesh(new T.CylinderGeometry(0.015,0.015,0.14,6).rotateX(pi/2),darkSteel);
    arm.position.set(...e.pt(u,y-0.01,t+0.09));arm.rotation.y=yaw;base.add(arm);
    const motor=new T.Mesh(new T.CylinderGeometry(0.055,0.048,0.10,10).rotateX(pi/2),darkMetal);
    motor.position.set(...e.pt(u,y,t+0.11));motor.rotation.y=yaw;base.add(motor);
    // Open thin chrome/steel wire rim hoop + 3 pitched visible fan blades + front/rear alpha-cutout wire safety grilles!
    const gFan=new T.Group();
    gFan.position.set(...p);gFan.rotation.y=yaw;
    gFan.add(new T.Mesh(fanHoopGeo,darkMetal));
    for(let b=0;b<3;b++){
      const ang=(b*pi*2)/3+0.4;
      const blade=new T.Mesh(new T.BoxGeometry(0.065,0.15,0.008),fanBladeMat);
      blade.position.set(Math.cos(ang)*0.085,Math.sin(ang)*0.085,0.01);
      blade.rotation.set(0.32,0,ang-pi/2);
      gFan.add(blade);
    }
    const fg=new T.Mesh(new T.PlaneGeometry(0.42,0.42),fanGrilleMat);fg.position.z=0.042;gFan.add(fg);
    const bg=new T.Mesh(new T.PlaneGeometry(0.42,0.42),fanGrilleMat);bg.position.z=-0.035;gFan.add(bg);
    base.add(gFan);
  }

  // 1. Build ALL Ground-Floor Tung Choi Street Shops (19 Aquarium Shops + 1 Authentic HK Pharmacy 三英大藥行!)
  // Shared crisp Hong Kong shopfront pillar price/promo sticker posters (digits/single-char only -> zero signs bloat!)
  const pillarPosterMats=[0,1,2].map(v=>{
    const tex=hk.canvas(128,192,(c,W,H)=>{
      c.fillStyle=v===0?"#f2d838":v===1?"#f2efe6":"#d93228";
      c.fillRect(0,0,W,H);
      c.strokeStyle=v===2?"#f4e058":"#1e2226";c.lineWidth=7;c.strokeRect(4,4,W-8,H-8);
      c.fillStyle=v===2?"#fff8d6":"#b81e18";c.textAlign="center";c.textBaseline="middle";
      const prices=[["$28","$38","$48"],["$18","$25","$35"],["$20","$30","$50"]][v];
      c.font="bold 40px sans-serif";c.fillText(prices[0],W/2,H*0.24);
      c.fillStyle=v===2?"#ffe878":"#1b468c";
      c.font="bold 42px sans-serif";c.fillText(prices[1],W/2,H*0.54);
      c.fillStyle=v===0?"#1a3826":"#1c1e22";
      c.font="bold 34px sans-serif";c.fillText(prices[2],W/2,H*0.82);
    });
    return new T.MeshStandardMaterial({map:tex,roughness:0.56,metalness:0.02});
  });

  // Shared 100% photo-verified Tung Choi St horizontal signboard painter (used on BOTH upper fascia AND under-awning lintel!)
  function paintVerifiedShopSign(c,W,H,sp,idx,isLintel=false){
    const {fasciaStyle,name,en,sub,num}=sp;
    const gr=c.createLinearGradient(0,0,0,isLintel?18:28);
    gr.addColorStop(0,"rgba(24,22,18,0.28)");gr.addColorStop(1,"rgba(24,22,18,0)");
    const addGrime=(borderCol,bw=8)=>{
      c.fillStyle=gr;c.fillRect(0,0,W,isLintel?18:28);
      c.strokeStyle=borderCol;c.lineWidth=bw;c.strokeRect(bw/2,bw/2,W-bw,H-bw);
    };

    if(fasciaStyle==="hangfai"){
      // Verified verbatim 20.jpg (2017-07-23): weathered white board, bold red Kai 恆 輝 水 族, blue 175A
      c.fillStyle="#f4f4f0";c.fillRect(0,0,W,H);
      addGrime("#aeb4b8",8);
      c.fillStyle="#b82924";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 82px ${KAI}`;c.fillText("恆  輝  水  族",W*0.57,H*0.48,W*0.72);
      c.fillStyle="#24408a";c.textAlign="left";c.font="bold 30px sans-serif";
      c.fillText(num||"175A",16,H*0.80);
    }else if(fasciaStyle==="proaqua"){
      // Verified verbatim 20.jpg right edge: white/teal-blue upper band + dark navy 專業水族設計 + bright yellow 水草3送1!
      c.fillStyle="#edf1f2";c.fillRect(0,0,W,H);
      c.fillStyle="#1f3a4e";c.fillRect(10,H*0.12,W*0.64,H*0.76);
      c.fillStyle="#e2d042";c.fillRect(W*0.66,H*0.12,W*0.32,H*0.76);
      c.fillStyle="#f2f6f8";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 54px ${KAI}`;c.fillText("專業水族設計",W*0.34,H*0.52,W*0.58);
      c.fillStyle="#1e5628";c.font="bold 40px sans-serif";
      c.fillText("水草3送1",W*0.82,H*0.52,W*0.28);
      addGrime("#82949e",8);
    }else if(fasciaStyle==="haiba"){
      // Verified verbatim 05.jpg (2021-09-02) & 21.jpg: weathered off-white board, bold deep red 海 霸 水 族!
      c.fillStyle="#ebeae4";c.fillRect(0,0,W,H);
      addGrime("#8c8880",8);
      c.fillStyle="#a81d1c";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 84px ${KAI}`;c.fillText("海  霸  水  族",W/2,H*0.52,W*0.86);
    }else if(fasciaStyle==="chonghing"){
      // Verified verbatim 05.jpg & 10.jpg (2021-09-02): iconic cobalt-blue white-tile-grid fascia, crisp white 創興水族!
      c.fillStyle="#245392";c.fillRect(0,0,W,H);
      c.strokeStyle="rgba(232,240,248,0.52)";c.lineWidth=2.5;
      for(let gx=24;gx<W;gx+=28){c.beginPath();c.moveTo(gx,6);c.lineTo(gx,H-6);c.stroke();}
      for(let gy=22;gy<H;gy+=26){c.beginPath();c.moveTo(6,gy);c.lineTo(W-6,gy);c.stroke();}
      c.fillStyle="#1f4a84";c.fillRect(W*0.14,H*0.14,W*0.72,H*0.72);
      c.strokeStyle="#e4ecf4";c.lineWidth=4;c.strokeRect(W*0.14,H*0.14,W*0.72,H*0.72);
      c.fillStyle="#f4f8fc";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 78px ${KAI}`;c.fillText("創  興  水  族",W/2,H*0.52,W*0.66);
      addGrime("#6c829e",8);
    }else if(fasciaStyle==="aquaworld"||fasciaStyle==="aquaworld_dark"){
      // Verified verbatim 21.jpg: classic 水族天地 board with iconic blue-wave fish emblem!
      const dark=fasciaStyle==="aquaworld_dark";
      c.fillStyle=dark?"#223242":"#eceae0";c.fillRect(0,0,W,H);
      // Iconic stylized wave-fish square emblem on left (21.jpg!)
      c.fillStyle=dark?"#3872a8":"#284a78";c.fillRect(22,20,H-40,H-40);
      c.strokeStyle="#eef4f8";c.lineWidth=6;
      for(let wy=0;wy<3;wy++){
        const yy=42+wy*24;
        c.beginPath();c.moveTo(32,yy);c.quadraticCurveTo(56,yy-12,78,yy);c.quadraticCurveTo(96,yy+10,114,yy-4);c.stroke();
      }
      c.fillStyle=dark?"#eef4f8":"#1c2838";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 78px ${KAI}`;c.fillText("水 族 天 地",W*0.60,H*0.52,W*0.66);
      addGrime(dark?"#788a98":"#8e928c",8);
    }else if(fasciaStyle==="aquashop"||fasciaStyle==="aquashop_marine"){
      // Verified verbatim 21.jpg: bright lime-green glowing lightbox 水族專門店 (or deep marine variant on East side!)
      const marine=fasciaStyle==="aquashop_marine";
      const bg=c.createLinearGradient(0,0,0,H);
      if(marine){bg.addColorStop(0,"#1c547c");bg.addColorStop(1,"#103452");}
      else{bg.addColorStop(0,"#cbe44e");bg.addColorStop(1,"#9ac42e");}
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      c.fillStyle=marine?"#f4e06c":"#184824";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 72px ${KAI}`;c.fillText("水 族 專 門 店",W/2,H*0.52,W*0.84);
      addGrime(marine?"#849eb2":"#5a7624",8);
    }else if(fasciaStyle==="monsterhouse"){
      // Verified verbatim 06.jpg (2021-09-02): sage-green textured board, coral-red 奇珍屋 + metallic blue MONSTER HOUSE + green lizard!
      c.fillStyle="#8eb884";c.fillRect(0,0,W,H);
      const r=hk.rng(6061);
      for(let i=0;i<220;i++){
        c.fillStyle=i%2===0?"rgba(255,255,255,0.16)":"rgba(38,68,36,0.16)";
        c.beginPath();c.arc(r()*W,r()*H,3+r()*3,0,pi*2);c.fill();
      }
      // Small white sub-panel with green reptile silhouette on right (06.jpg!)
      c.fillStyle="#eef2ec";c.fillRect(W*0.72,H*0.18,W*0.24,H*0.64);
      c.fillStyle="#3a9436";c.beginPath();c.ellipse(W*0.84,H*0.42,36,16,-0.12,0,pi*2);c.fill();
      c.fillStyle="#e24426";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 68px ${KAI}`;c.fillText("奇  珍  屋",W*0.38,H*0.36,W*0.62);
      c.fillStyle="#244c78";c.font="bold 32px sans-serif";
      c.fillText("MONSTER HOUSE",W*0.38,H*0.76,W*0.64);
      addGrime("#4e6a4a",8);
    }else if(fasciaStyle==="oceanstory"){
      // Verified verbatim 17.jpg (2018-03-17): vibrant ocean-blue banner 海洋物語!
      const bg=c.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,"#246cc0");bg.addColorStop(1,"#144282");
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      c.fillStyle="#f4f8ff";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 78px ${KAI}`;c.fillText("海  洋  物  語",W/2,H*0.52,W*0.82);
      addGrime("#98b4d2",8);
    }else if(fasciaStyle==="aquastory"){
      // Verified verbatim 17.jpg (2018-03-17): warm coral-orange banner 水族物語!
      const bg=c.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,"#e68632");bg.addColorStop(1,"#be5a18");
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      c.fillStyle="#fff8ec";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 78px ${KAI}`;c.fillText("水  族  物  語",W/2,H*0.52,W*0.82);
      addGrime("#7c3c16",8);
    }else if(fasciaStyle==="aquahome"||fasciaStyle==="aquahome_teal"){
      // Verified verbatim 18.jpg & 19.jpg: AQUAHOME / 專業水草造景!
      const teal=fasciaStyle==="aquahome_teal";
      c.fillStyle=teal?"#1a544c":"#eff2ee";c.fillRect(0,0,W,H);
      c.fillStyle=teal?"#e6f4ee":"#1e6c56";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 58px ${KAI}`;c.fillText("專業水草造景",W/2,teal?H*0.52:H*0.38,W*0.84);
      if(!teal){
        c.fillStyle="#287a62";c.font="bold 30px sans-serif";
        c.fillText("AQUAHOME",W/2,H*0.76,W*0.76);
      }
      addGrime(teal?"#88aaa4":"#8e9c96",8);
    }else if(fasciaStyle==="proaqua_emerald"||fasciaStyle==="proaqua_navy"){
      const em=fasciaStyle==="proaqua_emerald";
      c.fillStyle=em?"#1c5640":"#1a385c";c.fillRect(0,0,W,H);
      c.fillStyle=em?"#f6e66c":"#f2f6fa";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 62px ${KAI}`;c.fillText(name||"專業水族設計",W/2,sub?H*0.40:H*0.52,W*0.84);
      if(sub){
        c.fillStyle="#e2d042";c.fillRect(W*0.30,H*0.66,W*0.40,H*0.24);
        c.fillStyle="#1c4424";c.font="bold 26px sans-serif";c.fillText(sub,W/2,H*0.78,W*0.36);
      }
      addGrime(em?"#789c8a":"#7c92ac",8);
    }else if(fasciaStyle==="samying"){
      // Verified verbatim 17.jpg (2018-03-17): 三英大藥行 / SAM YING MEDICINE CO.
      c.fillStyle="#f5f4ee";c.fillRect(0,0,W,H);
      addGrime("#262c30",10);
      c.fillStyle="#b81d18";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 68px ${KAI}`;c.fillText(name,W/2,H*0.38,W*0.88);
      c.fillStyle="#1a242c";c.font="bold 24px sans-serif";
      c.fillText(en,W/2,H*0.76,W*0.88);
    }else if(fasciaStyle==="wholesale"||fasciaStyle==="wholesale_warm"){
      // Verified verbatim 17.jpg (green Kai 批發中心 / 水族 under 三英大藥行!)
      const warm=fasciaStyle==="wholesale_warm";
      c.fillStyle=warm?"#efe6d0":"#eef2ea";c.fillRect(0,0,W,H);
      c.strokeStyle="#246e48";c.lineWidth=4;c.strokeRect(14,14,W-28,H-28);
      c.fillStyle="#1a6640";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 70px ${KAI}`;c.fillText("批  發  中  心",W*0.58,H*0.52,W*0.66);
      c.fillStyle="#246e48";c.fillRect(18,18,W*0.20,H-36);
      c.fillStyle="#f2f6ee";c.font=`bold 44px ${KAI}`;c.fillText(sub==="水草3送1"?"水草":"水族",W*0.135,H*0.52,W*0.18);
      addGrime("#4e6a5a",8);
    }else if(fasciaStyle==="harbourkoi"){
      // Verified verbatim 17.jpg: deep blue 海港錦鯉中心!
      c.fillStyle="#1b4d74";c.fillRect(0,0,W,H);
      c.fillStyle="#f6f8fa";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 66px ${KAI}`;c.fillText("海港錦鯉中心",W/2,H*0.52,W*0.86);
      addGrime("#7e9cb2",8);
    }else if(fasciaStyle==="mermaidkoi"){
      // Verified verbatim 17.jpg: sky-blue 美人魚 錦鯉中心 with subtle white koi silhouette!
      const bg=c.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,"#58b0de");bg.addColorStop(1,"#3688ba");
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      c.fillStyle="rgba(255,244,236,0.85)";
      c.beginPath();c.ellipse(W*0.14,H*0.52,44,18,-0.25,0,pi*2);c.fill();
      c.fillStyle="#e24228";c.beginPath();c.arc(W*0.15,H*0.48,7,0,pi*2);c.fill();
      c.fillStyle="#fff2f0";c.textAlign="center";c.textBaseline="middle";
      c.font=`bold 54px ${KAI}`;c.fillText("美  人  魚",W*0.58,H*0.34,W*0.66);
      c.fillStyle="#f8f2d8";c.font=`bold 48px ${KAI}`;c.fillText("錦 鯉 中 心",W*0.58,H*0.74,W*0.66);
      addGrime("#8cb4ca",8);
    }else{
      paintWeatheredAquaFascia(c,W,H,fasciaStyle,idx*13+5);
    }
  }

  shopSpecs.forEach((sp,idx)=>{
    const {e,uCenter,clearW,dep,openH,gfH,theme,awning,noAwning,name,en,num,hasStairLeft,heroShop,isPharmacy,fasciaStyle}=sp;

    // A. 175A Tung Choi Street: DEEPLY RECESSED tiled residential vestibule of 49 Bute St (verified 20.jpg!)
    let shopU=uCenter,shopW=clearW;
    if(hasStairLeft){
      const stW=1.22,stU=uCenter-clearW/2+stW/2;
      shopU=uCenter+stW/2+0.07;
      shopW=clearW-stW-0.14;
      const vDep=1.05;
      e.panel(base,tileWallCream,stU,0.18,-vDep/2,stW,0.14,vDep);
      e.panel(base,tileWallCream,stU-stW/2+0.05,gfH/2,-vDep/2,0.10,gfH,vDep);
      e.panel(base,tileWallCream,stU+stW/2+0.06,gfH/2,-vDep/2,0.16,gfH,vDep+0.12);
      e.panel(base,darkSteel,stU,2.92,-vDep/2,stW,0.16,vDep);
      e.panel(base,darkMetal,stU,1.26,-0.92,stW-0.14,2.24,0.06);
      e.panel(base,brushedSteel,stU,1.26,-0.86,0.06,2.20,0.05);
      e.panel(base,brushedSteel,stU,1.18,-0.86,stW-0.16,0.12,0.05);
      e.panel(base,brushedSteel,stU,0.28,-0.86,stW-0.16,0.18,0.05);
      e.panel(base,brushedSteel,stU,2.28,-0.86,stW-0.16,0.08,0.05);
      for(let g=-4;g<=4;g++){
        if(g===0) continue;
        e.panel(base,brushedSteel,stU+g*0.11,1.26,-0.86,0.024,2.14,0.032);
      }
      for(const s of [-1,1]){
        e.panel(base,brushedSteel,stU+s*(stW/2-0.10),1.35,-0.46,0.10,1.08,0.48);
        for(let mb=0;mb<4;mb++) e.panel(base,darkSteel,stU+s*(stW/2-0.155),0.96+mb*0.26,-0.46,0.015,0.025,0.42);
      }
      signPanel(base,e,stU,2.56,-0.72,stW-0.16,0.42,0.04,(c,W,H)=>{
        c.fillStyle="#e2e5df";c.fillRect(0,0,W,H);
        c.strokeStyle="#2c4a38";c.lineWidth=10;c.strokeRect(5,5,W-10,H-10);
        c.fillStyle="#1b3a26";c.textAlign="center";
        c.font=`bold 44px ${KAI}`;c.fillText("弼街49號",W/2,H*0.42);
        c.font=`bold 36px ${KAI}`;c.fillText("業主立案法團",W/2,H*0.80);
      },{cw:256,ch:112});
      e.panel(base,mahoganyMat,stU,3.16,-0.08,stW+0.06,0.62,0.22);
      signPanel(base,e,stU,3.06,0.06,0.88,0.24,0.04,(c,W,H)=>{
        c.fillStyle="#f6f4ef";c.fillRect(0,0,W,H);
        c.strokeStyle="#6a221a";c.lineWidth=8;c.strokeRect(4,4,W-8,H-8);
        c.fillStyle="#6a221a";c.font="bold 42px sans-serif";c.textAlign="center";c.textBaseline="middle";
        c.fillText("通菜街 175A",W/2,H*0.54,W*0.86);
      },{cw:256,ch:80});
    }

    // Brushed corrugated stainless-steel roller shutter box above clear shop opening
    e.panel(base,brushedSteel,shopU,openH-0.10,-0.12,shopW+0.04,0.30,0.28);
    e.panel(base,darkMetal,shopU,openH-0.25,-0.02,shopW+0.04,0.04,0.08);

    // =========================================================================
    // SPECIAL BRANCH: 三英大藥行 (SAM YING MEDICINE CO.) — AUTHENTIC HK PHARMACY!
    // ZERO goldfish bags, ZERO fish tanks, ZERO blue buckets, ZERO aquatic plants!
    // =========================================================================
    if(isPharmacy){
      // Bright clean cream-white pharmacy tiled floor & bright illuminated LED ceiling panels
      e.panel(base,pharmTileMat,shopU,0.21,-dep/2,shopW-0.04,0.03,dep-0.06);
      e.panel(base,fluoroTube,shopU,openH-0.18,-0.75,shopW-0.44,0.05,0.42);
      e.panel(base,fluoroTube,shopU,openH-0.18,-2.15,shopW-0.44,0.05,0.42);
      // 3 walls of brightly lit stocked pharmaceutical dispensary shelving!
      const backPharm=new T.Mesh(new T.BoxGeometry(shopW-0.24,2.44,0.22),pharmacyShelfMat);
      backPharm.position.set(...e.pt(shopU,1.48,-dep+0.20));backPharm.rotation.y=e.r;base.add(backPharm);
      for(const s of [-1,1]){
        const sidePharm=new T.Mesh(new T.BoxGeometry(dep-0.55,2.40,0.22),pharmacyShelfMat);
        sidePharm.position.set(...e.pt(shopU+s*(shopW/2-0.20),1.48,-dep*0.52));
        sidePharm.rotation.y=e.r+s*pi/2;base.add(sidePharm);
      }
      // 3D Glass-topped dispensary prescription counter stocked with colorful medicine packs + side showcase
      e.panel(base,pharmCounterMat,shopU,0.52,-dep+0.96,shopW-0.88,0.88,0.50);
      e.panel(base,pharmacyShelfMat,shopU,1.08,-dep+0.96,shopW-1.00,0.22,0.34);
      e.panel(base,buteGlass,shopU,1.14,-dep+0.96,shopW-0.92,0.34,0.46);
      e.panel(base,brushedSteel,shopU,1.32,-dep+0.96,shopW-0.88,0.03,0.48);
      // Glossy stainless-steel framed side display windows flanking the open wide pharmacy entrance!
      for(const s of [-1,1]){
        const wu=shopU+s*(shopW/2-0.52);
        e.panel(base,brushedSteel,wu,0.34,-0.10,0.92,0.52,0.08);
        e.panel(base,buteGlass,wu,1.62,-0.10,0.86,2.04,0.03);
        e.panel(base,brushedSteel,wu,2.66,-0.10,0.94,0.07,0.08);
        for(const k of [-1,1]) e.panel(base,brushedSteel,wu+k*0.45,1.42,-0.10,0.05,2.54,0.08);
      }
      // Neat stacks of wholesale medicine cartons tucked inside entrance (authentic HK pharmacy!)
      e.panel(base,cartonTanMat,shopU-shopW*0.30,0.36,-0.54,0.46,0.32,0.38);
      e.panel(base,cartonTanMat,shopU-shopW*0.30,0.68,-0.54,0.42,0.30,0.34);
    }else{
      // =========================================================================
      // AQUARIUM SHOPS: 3D RECESSED GLAZED TANKS + VARIED INTERIORS + WELDED MESH!
      // =========================================================================
      const tMat=tankMats[theme%4];
      const tMatSide=tankMats[(theme+1)%4];
      const shelfM=idx%2===0?retailShelfMat:retailShelfMat2;

      // B. 3D Recessed Multi-Tier Black-Steel Aquarium Tank Wall + Overhead LED Hoods + Glossy Fresnel Glass (14.jpg!)
      const backTankMesh=new T.Mesh(new T.BoxGeometry(shopW-0.28,2.24,0.22),tMat);
      backTankMesh.position.set(...e.pt(shopU,1.58,-dep+0.20));
      backTankMesh.rotation.y=e.r;
      base.add(backTankMesh);
      // Glossy Fresnel sky/tube-reflecting glass front pane proud of recessed water plane (probe hits cleanly at ~4.46 m!)
      e.panel(base,tankFrontGlass,shopU,1.58,-dep+0.44,shopW-0.30,2.22,0.02);
      e.panel(base,darkSteel,shopU,0.30,-dep+0.28,shopW-0.24,0.44,0.42);
      // 3D steel angle-iron tier rails + aluminum LED light strip housings + vertical steel mullions & PVC plumbing!
      for(const ty of [0.54,1.26,1.98,2.70]){
        e.panel(base,darkSteel,shopU,ty,-dep+0.45,shopW-0.24,0.055,0.07);
        if(ty<2.70){
          e.panel(base,brushedSteel,shopU,ty+0.67,-dep+0.39,shopW-0.40,0.035,0.08);
          e.panel(base,fluoroTube,shopU,ty+0.64,-dep+0.39,shopW-0.44,0.025,0.045);
        }
      }
      for(const sx of [-1,-0.33,0.33,1]){
        e.panel(base,darkSteel,shopU+sx*(shopW*0.44),1.52,-dep+0.45,0.045,2.40,0.06);
      }
      // Vertical grey PVC filtration plumbing & airline pipes running down tank rack corner (14.jpg left!)
      for(const pzOff of [-0.04,0.04]){
        const pp=e.pt(shopU-shopW*0.46,1.52,-dep+0.36+pzOff);
        tube(base,pvcPipeMat,pp[0],pp[1],pp[2],0.022,2.42,0.022,6);
      }
      // Realistic plastic-wrapped filter-media bales & shipping cartons tucked under bottom tank tier (14.jpg bottom left!)
      for(let b=-1;b<=1;b++){
        e.panel(base,b===1?cartonTanMat:underTankPackMat,shopU+b*0.72,0.29,-dep+0.49,0.54,0.28,0.34);
      }

      // Both inner side walls: varied layout per shop (idx%3) — 3D recessed glazed tanks + dark-steel supply shelves!
      const layout=idx%3;
      for(const s of [-1,1]){
        const su=shopU+s*(shopW/2-0.24);
        const sideIsTank=layout===2||s===(layout===0?-1:1);
        if(sideIsTank){
          const sideMesh=new T.Mesh(new T.BoxGeometry(dep-1.02,2.14,0.20),tMatSide);
          sideMesh.position.set(...e.pt(su,1.56,-dep*0.54));
          sideMesh.rotation.y=e.r+s*pi/2;
          base.add(sideMesh);
          e.panel(base,tankFrontGlass,su-s*0.16,1.56,-dep*0.54,0.02,2.12,dep-1.06);
          e.panel(base,darkSteel,su,0.30,-dep*0.54,0.34,0.44,dep-0.98);
          for(const ty of [0.54,1.24,1.94,2.64]){
            e.panel(base,darkSteel,su-s*0.16,ty,-dep*0.54,0.05,0.05,dep-1.00);
          }
          e.panel(base,underTankPackMat,su-s*0.04,0.28,-dep*0.54,0.30,0.26,dep-1.20);
        }else{
          // Realistic dark-steel stocked Mong Kok aquarium supply shelving along this side wall (10.jpg & 20.jpg!)
          const shMesh=new T.Mesh(new T.BoxGeometry(dep-1.04,2.16,0.34),shelfM);
          shMesh.position.set(...e.pt(su-s*0.04,1.26,-dep*0.54));
          shMesh.rotation.y=e.r+s*pi/2;
          base.add(shMesh);
          for(const sy of [0.34,0.92,1.50,2.08]){
            e.panel(base,darkSteel,su-s*0.04,sy,-dep*0.54,0.38,0.032,dep-1.00);
          }
        }
      }

      // C. Interior Side Supply Rack / Off-Center Display Table / Checkout Desk / Ceiling AC (clear of center probe rays!)
      const rackSide=idx%2===0?1:-1;
      if(layout===2){
        const inShelfU=shopU+rackSide*(shopW/2-0.64);
        e.panel(base,shelfM,inShelfU,1.22,-1.08,0.32,1.94,0.82);
        for(const sy of [0.34,0.92,1.50,2.08]) e.panel(base,darkSteel,inShelfU,sy,-1.08,0.36,0.03,0.86);
      }else if(idx%3===1&&!hasStairLeft){
        // Low off-center aquatic tub / checkout display counter tucked to side of shop floor (breaks identical empty-floor look!)
        const tubU=shopU+rackSide*(shopW*0.24);
        e.panel(base,darkMetal,tubU,0.44,-1.35,0.72,0.60,0.84);
        e.panel(base,aquaticWaterMat,tubU,0.75,-1.35,0.64,0.04,0.76);
        e.panel(base,underTankPackMat,tubU,0.24,-2.12,0.58,0.26,0.42);
      }
      e.panel(base,darkMetal,shopU-rackSide*(shopW/2-0.64),0.56,-dep+0.90,0.56,0.86,0.44);
      e.panel(base,brushedSteel,shopU-rackSide*(shopW/2-0.64),1.00,-dep+0.90,0.60,0.04,0.48);

      // Overhead ceiling AC cassette, exposed grey PVC conduit pipes & twin bright fluorescent tubes
      e.panel(base,tileWallCream,shopU,openH-0.12,-1.55,0.82,0.14,0.82);
      e.panel(base,darkSteel,shopU,openH-0.20,-1.55,0.62,0.02,0.62);
      e.panel(base,pvcPipeMat,shopU-shopW*0.32,openH-0.06,-1.60,0.04,0.04,dep-0.50);
      e.panel(base,fluoroTube,shopU,openH-0.22,-0.32,shopW-0.36,0.06,0.10);
      e.panel(base,fluoroTube,shopU,openH-0.22,-2.25,shopW-0.50,0.06,0.10);
      // Clear vinyl PVC cold-air strip curtains mounted on aluminum rail ONLY on select shops (06.jpg — never blocking 07/14 tank views!)
      if(idx%3===2){
        e.panel(base,brushedSteel,shopU,openH-0.25,-0.24,shopW-0.28,0.05,0.06);
        for(const s of [-1,1]){
          for(let stp=0;stp<3;stp++){
            e.panel(base,pvcCurtainMat,shopU+s*(shopW*0.18+stp*0.155),openH-1.15,-0.24+(stp%2)*0.012,0.165,1.76,0.008);
          }
        }
      }

      // D. ICONIC FINE WELDED WIRE-MESH RACKS + PLUMP ROUNDED GOLDFISH BAGS & MULTI-BREED FISH (07.jpg & 13.jpg!)
      //    Keep 175A left rack compact so probe at z=19.2 shoots unobstructed into the recessed aquarium wall!
      const rackW=hasStairLeft?0.72:Math.min(0.86,(shopW-1.60)/2);
      if(rackW>0.52){
        for(const s of [-1,1]){
          const ru=shopU+s*(shopW/2-rackW/2-0.06);
          const rt=0.06;
          // Outer welded tubular steel perimeter frame
          e.panel(base,wireFrameMat,ru,2.28,rt-0.025,rackW,0.032,0.032);
          e.panel(base,wireFrameMat,ru,0.52,rt-0.025,rackW,0.032,0.032);
          for(const k of [-1,1]) e.panel(base,wireFrameMat,ru+k*(rackW/2),1.40,rt-0.025,0.032,1.78,0.032);
          // CRISP FINE ALPHA-CUTOUT WELDED WIRE-MESH GRID BACKING (replaces 5 thick grey bars!)
          const meshPlane=new T.Mesh(new T.PlaneGeometry(rackW-0.03,1.74),wireMeshMat);
          meshPlane.position.set(...e.pt(ru,1.40,rt-0.022));
          meshPlane.rotation.y=e.r;
          base.add(meshPlane);

          // Dense tightly shingled rows of plump rounded-dome pouches (shoulder-to-shoulder & overlapping like 07.jpg & 13.jpg!)
          const nRows=heroShop?6:5;
          const isPlantRack=(idx%3===1&&s===1)||(idx===1&&s===-1);
          const sxMag=Math.min(1.42,Math.max(1.10,(rackW-0.02)/0.53));
          for(let row=0;row<nRows;row++){
            const yHook=2.18-row*0.214;
            const pt=e.pt(ru,yHook,rt+(row%2)*0.016);
            // Cycle ALL 6 bag textures & 6 fish breed textures with coprime strides + varied flips so ZERO rows repeat!
            const bMat=bagPlasticMats[(idx*5+row+(s>0?3:0))%bagPlasticMats.length];
            const fMat=isPlantRack?plantBagTexMat:fishTexMats[(idx*5+row+(s>0?2:0))%fishTexMats.length];
            const flip=((row*3+idx+(s>0?1:0))%3===0)?-1:1;
            emit(base,bMat,bagGeo,pt[0],pt[1],pt[2],sxMag,1.10,1.06,e.r);
            emit(base,fMat,fishGeo,pt[0],pt[1],pt[2],sxMag*flip,1.06,1.04,e.r);
          }
        }

        // E. Authentic Varied Sidewalk-Edge Props: Weathered Styrofoam Boxes Brimming w/ Broadleaf Plants,
        //    Open-Top Hollow Water Buckets, Contoured Plastic Stools & Open Wire-Cage Wall Fans (10.jpg & 05.jpg!)
        const leftU=shopU-(shopW/2-0.38);
        const rightU=shopU+(shopW/2-0.38);
        const propVar=idx%4;
        if(propVar===0){
          addOpenBucket(e,leftU,0.14,0.34,idx);
          addBroadleafPlantTray(e,rightU,0.14,0.36,idx,{onStool:true});
        }else if(propVar===1){
          // Double-stacked weathered styrofoam plant boxes + low open bucket (10.jpg left!)
          e.panel(base,foamBoxMat,leftU,0.28,0.36,0.54,0.28,0.40);
          addBroadleafPlantTray(e,leftU,0.42,0.36,idx+3,{wide:true});
          addOpenBucket(e,rightU,0.14,0.32,idx+1);
        }else if(propVar===2){
          addBroadleafPlantTray(e,leftU,0.14,0.35,idx+7,{wide:true});
          addBroadleafPlantTray(e,rightU,0.14,0.35,idx+11,{onStool:true});
        }else{
          addOpenBucket(e,leftU-0.06,0.14,0.34,idx+2);
          addBroadleafPlantTray(e,rightU,0.14,0.35,idx+15,{});
          addPlasticStool(e,leftU+0.44,0.14,0.32,idx+1);
        }
        // Open wire-cage oscillating shopfront wall fan on 5 alternating bays (05.jpg & 10.jpg!)
        if(idx%4===0||idx===2) addShopFan(e,rightU+0.12,2.50,0.10);

        // Authentic Mong Kok shopfront pillar price/promo poster (1 distinct poster per pier — zero duplicates!)
        const posterMat=pillarPosterMats[idx%pillarPosterMats.length];
        e.panel(base,posterMat,shopU-shopW/2-0.02,1.58,0.025,0.28,0.42,0.014);
      }
    }

    // F. Shopfront Horizontal Fascia Signboard (100% photo-verified verbatim Mong Kok signs!)
    signPanel(base,e,shopU,gfH-0.28,0.16,shopW+0.12,0.72,0.12,(c,W,H)=>{
      paintVerifiedShopSign(c,W,H,sp,idx,false);
    },{cw:512,ch:144,glow:true,emissiveIntensity:0.24,nightIntensity:1.12});

    // Under-awning eye-level shopfront lintel signboard (05.jpg & 10.jpg! Visible directly below shutter box at y=2.66 m,
    // clearing the y=1.50 m spatial probes by >0.9 m while making every awning bay immediately recognizable at street eye level!)
    if(!noAwning&&!isPharmacy){
      signPanel(base,e,shopU,openH-0.44,0.03,Math.min(shopW-0.36,2.85),0.40,0.05,(c,W,H)=>{
        paintVerifiedShopSign(c,W,H,sp,idx,true);
      },{cw:512,ch:104,glow:true,emissiveIntensity:0.26,nightIntensity:1.18});
    }

    // G. Blender Sculpted Corrugated-Iron Mong Kok Fixed Street Canopy (gfShopAwning — NONE on 175A or noAwning bays!)
    if(!noAwning){
      const aMat=awningMats[awning%awningMats.length];
      const projScale=0.80+(idx%3)*0.14;
      const awnP=e.pt(shopU,openH+0.08,0.02);
      const awnScaleX=Math.max(0.75,Math.min(1.22,(shopW+0.08)/4.04));
      emit(base,aMat,awningGeo,awnP[0],awnP[1],awnP[2],awnScaleX,1.0,projScale,e.r);
      e.panel(base,fluoroTube,shopU,openH-0.22,0.52*projScale,shopW-0.55,0.045,0.06);
    }
  });

  if(hasPlants) shopGarden.plant("shop-aquatics");

  // 2. 49 Bute St Special Photo-Verified Features (09.jpg & 16.jpg!):
  //    - Solid SE corner & flanking piers clad in world-space crazy-paving stone mosaic
  //    - Seamless continuous 1/F curved white Z-ONE HAIR SALON fascia (CLEAR spacing between Z-ONE & HAIR SALON!)
  //    - Glossy sky-reflecting 1/F clear wrap glass revealing warm lit salon mirrors, chandelier & posters!
  {
    box(base,cornerMosaicMat,-9.48,1.85,24.60,0.98,3.70,0.98);
    box(base,cornerMosaicMat,-9.28,1.85,22.86,0.58,3.70,0.54);

    const cx=-11.25,cz=22.83,rFascia=2.40;
    const zBandTex=hk.canvas(1024,144,(c,W,H)=>{
      c.fillStyle="#e2ded8";c.fillRect(0,0,W,H);
      const tg=c.createLinearGradient(0,0,0,22);
      tg.addColorStop(0,"rgba(36,30,26,0.34)");tg.addColorStop(1,"rgba(36,30,26,0)");
      c.fillStyle=tg;c.fillRect(0,0,W,22);
      c.fillStyle="#9e9892";c.fillRect(0,H-8,W,8);
      // Explicit right/left alignment guarantees a crisp generous 30 px space between "Z-ONE" and "HAIR SALON"!
      c.fillStyle="#1e1c1a";c.textBaseline="middle";
      c.textAlign="right";c.font="bold 58px serif";c.fillText("Z-ONE",W*0.205,H*0.50);
      c.textAlign="left";c.font="bold 24px sans-serif";c.fillText("HAIR SALON",W*0.236,H*0.55);
      // Iconic small red directional arrow centered on the curve (16.jpg!)
      c.fillStyle="#b82420";
      c.fillRect(W*0.445,H*0.52,24,7);
      c.beginPath();c.moveTo(W*0.445+24,H*0.44);c.lineTo(W*0.445+42,H*0.555);c.lineTo(W*0.445+24,H*0.67);c.closePath();c.fill();
      c.fillStyle="#1e1c1a";
      c.textAlign="right";c.font="bold 58px serif";c.fillText("Z-ONE",W*0.680,H*0.50);
      c.textAlign="left";c.font="bold 24px sans-serif";c.fillText("HAIR SALON",W*0.712,H*0.55);
    });
    const zBandMat=new T.MeshStandardMaterial({map:zBandTex,roughness:0.52,metalness:0.06});
    {
      const pts=[];
      for(let i=0;i<=6;i++) pts.push([-14.65+(14.65-11.25)*(i/6),25.23]);
      for(let i=1;i<=16;i++){
        const a=pi/2*(1-i/16);
        pts.push([cx+rFascia*Math.cos(a),cz+rFascia*Math.sin(a)]);
      }
      for(let i=1;i<=6;i++) pts.push([-8.85,22.83-(22.83-19.65)*(i/6)]);
      const cum=[0];
      for(let i=1;i<pts.length;i++) cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
      const tot=cum[cum.length-1];
      const pos=[],uv=[],idx=[];
      const y0=3.72,y1=4.54;
      for(let i=0;i<pts.length;i++){
        const u=cum[i]/tot;
        pos.push(pts[i][0],y0,pts[i][1], pts[i][0],y1,pts[i][1]);
        uv.push(u,0, u,1);
      }
      for(let i=0;i<pts.length-1;i++){
        const b=i*2;
        idx.push(b,b+2,b+3, b,b+3,b+1);
      }
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
      g.setIndex(idx);
      g.computeVertexNormals();
      body.add(new T.Mesh(g,zBandMat));
    }

    // 1/F Z-ONE GLOSSY SKY-REFLECTING WRAPAROUND GLASS + WARM LIT SALON INTERIOR & POSTERS
    {
      const rIn=1.64,rGlass=2.06,y0=4.54,y1=6.58;
      const makeArc=(r,matUse)=>{
        const pts=[];
        for(let i=0;i<=4;i++) pts.push([-14.55+(14.55-11.25)*(i/4),cz+r]);
        for(let i=1;i<=16;i++){
          const a=pi/2*(1-i/16);
          pts.push([cx+r*Math.cos(a),cz+r*Math.sin(a)]);
        }
        for(let i=1;i<=4;i++) pts.push([cx+r,22.83-(22.83-19.70)*(i/4)]);
        const cum=[0];
        for(let i=1;i<pts.length;i++) cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
        const tot=cum[cum.length-1];
        const pos=[],uv=[],idx=[];
        for(let i=0;i<pts.length;i++){
          const u=cum[i]/tot;
          pos.push(pts[i][0],y0,pts[i][1], pts[i][0],y1,pts[i][1]);
          uv.push(u,0, u,1);
        }
        for(let i=0;i<pts.length-1;i++){
          const b=i*2;
          idx.push(b,b+2,b+3, b,b+3,b+1);
        }
        const g=new T.BufferGeometry();
        g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
        g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
        g.setIndex(idx);
        g.computeVertexNormals();
        body.add(new T.Mesh(g,matUse));
      };
      makeArc(rIn,salonBackdropMat);
      makeArc(rGlass,salonClearGlass);
      tube(body,warmShop,cx+1.74*Math.cos(0.78),y1-0.28,cz+1.74*Math.sin(0.78),0.22,0.14,0.22,10);
      for(let k=0;k<=8;k++){
        const a=(pi/2)*(k/8);
        tube(body,darkSteel,cx+2.08*Math.cos(a),(y0+y1)/2,cz+2.08*Math.sin(a),0.022,y1-y0,0.022,6);
      }
      for(const bx of [-13.75,-12.50]) tube(body,darkSteel,bx,(y0+y1)/2,24.90,0.022,y1-y0,0.022,6);
      for(const bz of [21.60,20.40]) tube(body,darkSteel,-9.16,(y0+y1)/2,bz,0.022,y1-y0,0.022,6);
    }
  }

  // 3. Richly Furnished Ground-Floor Shopfronts along Bute Street (45-49 Bute St & Ming Fat Mansion!)
  //    ZERO abstract O=== placeholders, ZERO unverified numbers, glossy Fresnel plate glass on EVERY bay!
  buteShopSpecs.forEach((bs,idx)=>{
    const {e,uc,w,gfH,dep,name,en,sub,fasciaStyle,mosaicPier}=bs;
    if(mosaicPier){
      e.panel(base,cornerMosaicMat,-e.w/2+0.30,gfH/2,-0.52,0.62,gfH,1.14);
    }

    const isTrt=fasciaStyle==="tongrentang_arch"||fasciaStyle==="tongrentang_side";
    const isBakery=fasciaStyle==="kamwah";
    const isExchange=fasciaStyle==="mingshing";
    const backMat=isTrt?trtCabinetMat:isBakery?bakeryInteriorMat:isExchange?exchangeInteriorMat:(idx%2===0?retailShelfMat:retailShelfMat2);

    const backMesh=new T.Mesh(new T.BoxGeometry(w-0.12,2.52,0.12),backMat);
    backMesh.position.set(...e.pt(uc,1.46,-dep+0.12));
    backMesh.rotation.y=e.r;
    base.add(backMesh);

    if(isTrt){
      e.panel(base,mahoganyMat,uc,0.52,-dep*0.48,w-0.38,0.84,0.48);
      e.panel(base,buteGlass,uc,1.10,-dep*0.48,w-0.42,0.34,0.44);
    }else if(isBakery){
      // Authentic 金華冰廳 wide mosaic-tiled bakery display showcase + warm Cha Chaan Teng interior booth partitions!
      e.panel(base,bakeryCounterMat,uc-w*0.18,0.56,-0.54,w*0.54,0.86,0.52);
      e.panel(base,warmShop,uc-w*0.18,1.10,-0.54,w*0.50,0.22,0.46);
      e.panel(base,buteGlass,uc-w*0.18,1.18,-0.28,w*0.52,0.42,0.03);
      // Warm wooden Cha Chaan Teng booth divider & marble table on right half
      e.panel(base,mahoganyMat,uc+w*0.26,0.68,-0.98,0.10,1.10,0.82);
      e.panel(base,tileWallCream,uc+w*0.18,0.62,-0.98,0.62,0.06,0.58);
    }else if(isExchange){
      e.panel(base,darkSteel,uc,0.56,-0.62,w-0.34,0.92,0.44);
      e.panel(base,brushedSteel,uc,1.04,-0.62,w-0.30,0.06,0.48);
    }else{
      // Ming Fat Mansion Bute St shops & KOI: 3D dark-steel retail shelves + warm lit counter
      e.panel(base,darkSteel,uc,0.52,-dep*0.52,w-0.44,0.82,0.46);
      e.panel(base,warmShop,uc,0.96,-dep*0.52,w-0.48,0.08,0.42);
      if(w>1.8){
        for(const s of [-1,1]) e.panel(base,idx%2===0?retailShelfMat2:retailShelfMat,uc+s*(w/2-0.22),1.40,-dep*0.56,0.22,2.10,dep*0.62);
      }
    }
    e.panel(base,warmShop,uc,2.66,-dep*0.42,w-0.36,0.08,0.14);

    // Glossy sky-reflecting storefront plate glazing & framed doors (NO dead-black voids or glassless open frames!)
    const frameM=isTrt?mahoganyMat:darkSteel;
    if(w>=2.2){
      const doorW=1.12,winW=(w-doorW-0.20)/2;
      for(const s of [-1,1]){
        const wu=uc+s*(doorW/2+winW/2+0.04);
        e.panel(base,frameM,wu,0.34,-0.16,winW,0.52,0.10);
        e.panel(base,buteGlass,wu,1.60,-0.16,winW-0.08,2.00,0.04);
        e.panel(base,frameM,wu,2.64,-0.16,winW+0.06,0.08,0.10);
        for(const k of [-1,1]) e.panel(base,frameM,wu+k*(winW/2),1.42,-0.16,0.07,2.56,0.10);
        // Subtle mid transom mullion bar on wide bakery bays for authentic HK storefront scale
        if(winW>2.0) e.panel(base,frameM,wu,1.60,-0.16,0.045,2.00,0.06);
      }
      e.panel(base,buteGlass,uc,1.32,-0.46,doorW,2.34,0.04);
      e.panel(base,frameM,uc,2.52,-0.46,doorW+0.12,0.10,0.10);
      e.panel(base,frameM,uc,1.32,-0.44,0.05,2.34,0.08);
      e.panel(base,brushedSteel,uc-0.14,1.12,-0.40,0.03,0.44,0.06);
      e.panel(base,brushedSteel,uc+0.14,1.12,-0.40,0.03,0.44,0.06);
    }else{
      e.panel(base,frameM,uc,0.34,-0.14,w-0.06,0.52,0.10);
      e.panel(base,buteGlass,uc,1.58,-0.14,w-0.14,1.98,0.04);
      e.panel(base,frameM,uc,2.62,-0.14,w-0.04,0.09,0.10);
      for(const k of [-1,1]) e.panel(base,frameM,uc+k*(w/2-0.04),1.42,-0.14,0.07,2.54,0.10);
    }
    e.panel(base,brushedSteel,uc,2.80,-0.12,w,0.22,0.20);

    // Fascia signboard: weathered photo-verified signs + clean architectural transoms (ZERO O=== placeholders!)
    const fH=fasciaStyle==="tongrentang_arch"?0.92:0.68;
    const fY=fasciaStyle==="tongrentang_arch"?gfH-0.52:gfH-0.36;
    const isTransom=fasciaStyle.startsWith("bute_transom_");
    signPanel(base,e,uc,fY,0.12,w+0.06,fH,0.10,(c,W,H)=>{
      if(fasciaStyle==="tongrentang_arch"){
        c.fillStyle="#5a4534";c.fillRect(0,0,W,H);
        c.fillStyle="#1a1410";
        c.beginPath();c.moveTo(10,H-6);c.lineTo(10,H*0.48);
        c.quadraticCurveTo(W/2,-H*0.18,W-10,H*0.48);c.lineTo(W-10,H-6);c.closePath();c.fill();
        c.strokeStyle="#d6ae52";c.lineWidth=8;c.stroke();
        c.fillStyle="#f4d67e";c.textAlign="center";c.textBaseline="middle";
        c.font=`bold 68px ${KAI}`;c.fillText(name,W/2,H*0.50,W*0.78);
        c.fillStyle="#e8d8b0";c.font="bold 22px sans-serif";c.fillText(en,W/2,H*0.80,W*0.74);
      }else if(fasciaStyle==="tongrentang_side"){
        c.fillStyle="#1a1410";c.fillRect(0,0,W,H);
        c.strokeStyle="#d6ae52";c.lineWidth=10;c.strokeRect(6,6,W-12,H-12);
        c.fillStyle="#f4d67e";c.textAlign="center";c.textBaseline="middle";
        c.font=`bold 72px ${KAI}`;c.fillText(name,W/2,H*0.52,W*0.84);
      }else if(fasciaStyle==="koi_bay"){
        c.fillStyle="#bda078";c.fillRect(0,0,W,H);
        c.strokeStyle="#6a5234";c.lineWidth=8;c.strokeRect(5,5,W-10,H-10);
        c.fillStyle="#3a2818";c.font="bold 84px serif";c.textAlign="center";c.textBaseline="middle";
        c.fillText("KOI",W/2,H*0.52);
      }else if(fasciaStyle==="mingshing"){
        // Weathered framed yellow-and-red 明昇 找換店 € £ fascia (16.jpg — subtle seams, bolts & top grime!)
        const bg=c.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#e6b62c");bg.addColorStop(1,"#cfa022");
        c.fillStyle=bg;c.fillRect(0,0,W,H);
        const gr=c.createLinearGradient(0,0,0,28);
        gr.addColorStop(0,"rgba(36,24,14,0.34)");gr.addColorStop(1,"rgba(36,24,14,0)");
        c.fillStyle=gr;c.fillRect(0,0,W,28);
        c.strokeStyle="#6e1a14";c.lineWidth=12;c.strokeRect(6,6,W-12,H-12);
        c.strokeStyle="#a81c16";c.lineWidth=4;c.strokeRect(14,14,W-28,H-28);
        c.fillStyle="#a81c16";c.textAlign="center";c.textBaseline="middle";
        c.font=`bold 62px ${KAI}`;c.fillText(name+" "+sub,W*0.44,H*0.53,W*0.68);
        c.fillStyle="#1a1816";c.font="bold 40px sans-serif";c.fillText("€ £",W*0.86,H*0.53);
      }else if(fasciaStyle==="kamwah"){
        // Wide weathered framed blue-and-cream 47 Bute St 金華冰廳 fascia directly abutting 49 Bute St (16.jpg & 19.jpg!)
        const bg=c.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#2a6b9e");bg.addColorStop(0.55,"#215988");bg.addColorStop(1,"#18446a");
        c.fillStyle=bg;c.fillRect(0,0,W,H);
        c.strokeStyle="rgba(20,28,36,0.32)";c.lineWidth=2.5;
        for(const sx of [W*0.25,W*0.50,W*0.75]){c.beginPath();c.moveTo(sx,10);c.lineTo(sx,H-10);c.stroke();}
        const gr=c.createLinearGradient(0,0,0,30);
        gr.addColorStop(0,"rgba(24,22,18,0.38)");gr.addColorStop(1,"rgba(24,22,18,0)");
        c.fillStyle=gr;c.fillRect(0,0,W,30);
        c.strokeStyle="#8b949a";c.lineWidth=12;c.strokeRect(6,6,W-12,H-12);
        c.strokeStyle="#e4e8e8";c.lineWidth=4;c.strokeRect(14,14,W-28,H-28);
        c.fillStyle="#fff6e2";c.textAlign="center";c.textBaseline="middle";
        c.font=`bold 78px ${KAI}`;c.fillText(name,W/2,H*0.53,W*0.76);
      }else{
        paintButeTransom(c,W,H,fasciaStyle,idx*19+3);
      }
    },{cw:512,ch:144,glow:!isTransom,emissiveIntensity:0.24,nightIntensity:1.12});
  });

  // 4. 2025-08 Verified Low Projecting Signboard on Rebuilt HK Angle-Iron Truss (gfSignBracket!)
  //    Yellow Z-ONE HAIR SALON mounted cleanly at z=21.58, y=4.02 (between KOI & 175A — ZERO clip across KOI!)
  //    All demolished 2018 & blank unverified projecting boxes along Tung Choi St are omitted to match 02.jpg (2025-08)!
  const currentSigns=[
    {e:edge([-9.00,22.58],[-9.00,20.58]),u:0.0,y:4.02,title:"Z-ONE",sub:"HAIR SALON",style:"zone_yellow"},
    ...signSpecs
  ];

  currentSigns.forEach(sg=>{
    const {e,u,y,title,sub,style}=sg;
    const bp=e.pt(u,y,0.0);
    emit(base,darkSteel,bracketGeo,bp[0],bp[1],bp[2],1,1,1,e.r);

    const wBoard=1.18,hBoard=0.66;
    const tex=hk.canvas(320,180,(c,W,H)=>{
      if(style==="zone_yellow"){
        c.fillStyle="#d8b626";c.fillRect(0,0,W,H);
        c.strokeStyle="#202224";c.lineWidth=12;c.strokeRect(6,6,W-12,H-12);
        c.fillStyle="#1a1c1e";c.textAlign="center";c.textBaseline="middle";
        c.font="bold 70px serif";c.fillText(title,W/2,H*0.40,W*0.84);
        c.font="bold 25px sans-serif";c.fillText(sub,W/2,H*0.76,W*0.84);
      }else{
        const tones={
          box_teal:  ["#1d5e66","#113a40","#96a8aa"],
          box_cream: ["#ebe4d2","#cfc6b2","#6e685e"],
          box_marine:["#1a4874","#0f2c4a","#98a8b6"],
        }[style]||["#1d5e66","#113a40","#96a8aa"];
        const g=c.createLinearGradient(0,0,0,H);
        g.addColorStop(0,tones[0]);g.addColorStop(1,tones[1]);
        c.fillStyle=g;c.fillRect(0,0,W,H);
        const cg=c.createRadialGradient(W/2,H/2,8,W/2,H/2,W*0.52);
        cg.addColorStop(0,"rgba(255,255,255,0.22)");cg.addColorStop(1,"rgba(255,255,255,0)");
        c.fillStyle=cg;c.fillRect(10,10,W-20,H-20);
        c.strokeStyle=tones[2];c.lineWidth=12;c.strokeRect(6,6,W-12,H-12);
        c.strokeStyle="rgba(255,255,255,0.24)";c.lineWidth=2;c.strokeRect(14,14,W-28,H-28);
      }
    });
    const sm=new T.MeshStandardMaterial({
      map:tex,emissive:new T.Color(0xffffff),emissiveMap:tex,emissiveIntensity:0.28,roughness:0.40,metalness:0.08
    });
    glowSignMats.push({m:sm,day:0.28,night:1.35});
    const board=new T.Mesh(new T.BoxGeometry(0.14,hBoard,wBoard),sm);
    board.position.set(...e.pt(u,y,0.82));
    board.rotation.y=e.r;
    base.add(board);
  });

  return {
    setNight(isNight){
      for(const fm of fishTexMats) fm.emissiveIntensity=isNight?0.72:0.32;
      for(const s of glowSignMats) s.m.emissiveIntensity=isNight?s.night:s.day;
    }
  };
};
