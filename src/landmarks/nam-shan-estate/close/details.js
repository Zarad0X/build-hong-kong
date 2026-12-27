// Close-up architectural details, 100% photo-verified signage (genuine Kai/Ming typography)
// & all 6 Blender 5.2.6 LTS sculptural assets for Nam Shan Estate (南山邨).
// Loaded ONLY in mapExterior & viewer — NEVER in distant "map".
window.namShanEstateDetails=(kit,cfg)=>{
  const {T,hk,body,base,roof,ground,mat,emit,box,tube,beam,pi}=kit;
  const {
    ARCH_SETS,Y_DECK,PAV_X,PAV_Z,NL_Y0,NL_FLH,NL_FLOORS,CANOPY_X,CANOPY_Z,
    archGreen,archOchre,archWhite,tileEmerald,lampGreen,nightLamp,nightCorr,
    puddleMat,railSilver,archwaySteel,railMint,darkMetal,warmWhite,creamWall,curbGrey,
    awningGreen,limeRib,terraBase,pebbleDado,shopGlow,grassMat,yellowLine,
    iceBlue,limeWall,sageWall,forestWall,perfBalustrade,shutterMat,mosaicWall,
    acRust,shopInteriorMat,shopGlass,counterMat,pvcCurtainMat,sunkenTarpMat,dirtyAwningMat
  }=cfg;
  const rng=hk.rng(197799);

  // =========================================================================
  // 1. MOUNT ALL 6 BLENDER 5.2.6 LTS SCULPTURAL ASSETS (mapExterior & viewer identical!)
  // =========================================================================
  const geoArchL=window.nseClimbingArchLarge(T);
  const geoArchM=window.nseClimbingArchMid(T);
  const geoArchS=window.nseClimbingArchSmall(T);
  for(const s of ARCH_SETS){
    emit(body,archGreen,geoArchL,s.cx-s.dir*2.0,Y_DECK+0.052,s.cz,1,1,1,0);
    emit(body,archOchre,geoArchM,s.cx,          Y_DECK+0.052,s.cz,1,1,1,0);
    emit(body,archWhite,geoArchS,s.cx+s.dir*1.9,Y_DECK+0.052,s.cz,1,1,1,0);
    hk.contact(body,s.cx-s.dir*2.0,Y_DECK+0.055,s.cz,1.2,3.5,0.36);
    hk.contact(body,s.cx,          Y_DECK+0.055,s.cz,1.0,2.4,0.32);
    hk.contact(body,s.cx+s.dir*1.9,Y_DECK+0.055,s.cz,0.9,1.5,0.28);
  }

  const geoPavRoof=window.nsePavilionRoof(T);
  emit(roof,tileEmerald,geoPavRoof,PAV_X,8.48,PAV_Z,1,1,1,0);

  const geoDpdRoof=window.nseDaiPaiDongRoof(T);
  for(const dz of [141.0,147.8]){
    for(const dx of [-41.4,-30.0]){
      emit(roof,tileEmerald,geoDpdRoof,dx,8.52,dz,1,1,1,0);
    }
  }

  const geoSwanLamp=window.nseSwanLamp(T);
  const SWAN_LAMPS=[
    [27.95,Y_DECK,133.4, pi],
    [27.95,Y_DECK,145.9, pi],
    [-13.15,Y_DECK,133.4,0],
    [-13.15,Y_DECK,145.9,0],
    [7.5,  Y_DECK,128.0,-pi*0.5],
    [7.5,  Y_DECK,151.3, pi*0.5],
    [-18.0,0.0,-22.0, 0.3],
    [1.0,  0.0,-38.0,-2.6],
    [12.0, 0.0, 20.0, pi],
    [-12.0,0.0, 38.0, 0]
  ];
  const nightPointLights=[];
  for(const [lx,ly,lz,la] of SWAN_LAMPS){
    emit(body,lampGreen,geoSwanLamp,lx,ly,lz,1,1,1,la);
    const bx=lx+Math.cos(la)*1.12,bz=lz-Math.sin(la)*1.12;
    box(body,nightLamp,bx,ly+4.34,bz,0.30,0.08,0.18,la);
    if(ly>5.0){
      const pl=new T.PointLight("#ffa838",0.0,24.0,1.6);
      pl.position.set(bx,ly+4.1,bz);
      body.add(pl);
      nightPointLights.push(pl);
    }
  }
  // Atmospheric warm interior light inside Octagonal Pavilion & mall entrance (54.jpg!)
  const pavLight=new T.PointLight("#ffdfa6",0.0,18.0,1.7);
  pavLight.position.set(PAV_X,2.65,PAV_Z+1.8);
  base.add(pavLight);
  nightPointLights.push(pavLight);

  // =========================================================================
  // 2. SHALLOW RAINWATER PUDDLES (subtle damp sheen in day, amber/cool mirror at night — 01.jpg!)
  // =========================================================================
  const puddleTex=hk.canvas(256,256,(g,W,H)=>{
    g.clearRect(0,0,W,H);
    const blobs=[
      [0.48,0.50,0.40,0.28,0.18],[0.36,0.44,0.25,0.19,-0.22],[0.64,0.56,0.24,0.17,0.31]
    ];
    for(const [bx,by,rx,ry,ang] of blobs){
      g.save();g.translate(bx*W,by*H);g.rotate(ang);g.scale(1,ry/rx);
      const grd=g.createRadialGradient(0,0,rx*W*0.18,0,0,rx*W);
      grd.addColorStop(0,"rgba(128,150,154,0.32)");
      grd.addColorStop(0.58,"rgba(84,104,108,0.20)");
      grd.addColorStop(0.84,"rgba(52,64,66,0.08)");
      grd.addColorStop(1,"rgba(36,46,48,0.0)");
      g.fillStyle=grd;g.beginPath();g.arc(0,0,rx*W,0,Math.PI*2);g.fill();
      g.restore();
    }
  });
  const puddleGloss=mat("#6a8288",0.05,0.82,{
    map:puddleTex,transparent:true,opacity:0.0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1
  });
  const PUDDLES=[
    [11.2,Y_DECK+0.016,139.6,6.8,4.6,0.12],
    [13.8,Y_DECK+0.016,144.8,4.8,3.2,-0.25],
    [13.4,Y_DECK+0.016,134.2,4.4,3.0,0.18],
    [1.0, Y_DECK+0.016,139.8,5.6,3.8,-0.10],
    [-1.4,Y_DECK+0.016,144.4,4.2,2.8,0.22]
  ];
  for(const [px,py,pz,pw,pd,pa] of PUDDLES){
    const pm=new T.Mesh(new T.PlaneGeometry(pw,pd),puddleGloss);
    pm.position.set(px,py,pz);
    pm.rotation.set(-pi*0.5,0,pa);
    body.add(pm);
  }

  // Classic dark-green hooded estate litter bins on playground & podium plaza (15/45/55.jpg!)
  for(const [bx,by,bz] of [[11.0,Y_DECK,128.4],[11.0,Y_DECK,150.9],[-18.2,5.1,158.0],[-22.5,5.1,134.0],[31.0,5.1,139.6]]){
    box(base,lampGreen,bx,by+0.48,bz,0.52,0.96,0.44);
    box(base,darkMetal,bx,by+0.72,bz+0.21,0.34,0.24,0.06);
    box(base,lampGreen,bx,by+1.00,bz,0.56,0.14,0.48);
  }

  // Concrete seating planters & benches on Podium Level 1 promenade & central courtyard
  for(const [px,py,pz,pw,pd] of [
    [-20.0,5.1,132.5,4.2,1.6],[30.8,5.1,125.0,2.2,4.4],[10.0,0.0,26.0,1.6,6.0],[-8.0,0.0,12.0,1.6,6.0]
  ]){
    box(base,warmWhite,px,py+0.26,pz,pw,0.52,pd);
    box(base,grassMat, px,py+0.54,pz,pw-0.36,0.08,pd-0.36);
  }

  // West Podium Entrance Archway: 4 prominent angled black cylindrical ceiling spotlights + mirror-brushed stainless ribs (55.jpg!)
  for(const sx of [-1.22,-0.42,0.42,1.22]){
    // Angled black cylindrical spotlight housing clearly suspended under the canopy eaves (55.jpg!)
    tube(base,darkMetal,CANOPY_X+sx,8.52,CANOPY_Z+0.78,0.025,0.18,0.025,6); // Mounting stem
    const can=new T.Mesh(new T.CylinderGeometry(0.072,0.082,0.24,10),darkMetal);
    can.position.set(CANOPY_X+sx,8.38,CANOPY_Z+0.78);
    can.rotation.x=0.45;
    base.add(can);
    const lens=new T.Mesh(new T.CylinderGeometry(0.062,0.062,0.03,10),nightLamp);
    lens.position.set(CANOPY_X+sx,8.28,CANOPY_Z+0.73);
    lens.rotation.x=0.45;
    base.add(lens);
  }
  {
    const cy=8.62,hw=2.30,hd=1.48,peak=1.08;
    for(const [sx,sz] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      beam(base,archwaySteel,[CANOPY_X+sx*hw,cy,CANOPY_Z+sz*hd],[CANOPY_X+sx*hw*0.58,cy+peak+0.02,CANOPY_Z],0.075,0.075);
    }
    beam(base,archwaySteel,[CANOPY_X-hw*0.58,cy+peak+0.02,CANOPY_Z],[CANOPY_X+hw*0.58,cy+peak+0.02,CANOPY_Z],0.085,0.085);
    for(const rx of [-0.65,0,0.65]){
      beam(base,archwaySteel,[CANOPY_X+rx,cy,CANOPY_Z+hd],[CANOPY_X+rx*0.8,cy+peak,CANOPY_Z],0.05,0.05);
      beam(base,archwaySteel,[CANOPY_X+rx,cy,CANOPY_Z-hd],[CANOPY_X+rx*0.8,cy+peak,CANOPY_Z],0.05,0.05);
    }
  }
  box(base,yellowLine,CANOPY_X,5.12,CANOPY_Z-0.85,5.2,0.015,0.55); // Yellow tactile strip at stair top (55.jpg)

  // =========================================================================
  // 3. SUNKEN MALL COURTYARD (05.jpg), MARKET STRIPED AWNINGS, DRAINS & BUSTLING DAI PAI DONG (44/56/57.jpg)
  // =========================================================================
  // Yellow-and-white striped awnings (05.jpg, 07.jpg, 08.jpg!)
  const stripeTex=hk.canvas(128,64,(g,W,H)=>{
    const cols=["#d9c446","#e8ebdf","#b8aa48","#e2e6dc"];
    for(let i=0;i<16;i++){g.fillStyle=cols[i%4];g.fillRect(i*(W/16),0,W/16,H);}
    g.fillStyle="#f2f4ec";g.fillRect(0,H-5,W,5);
  });
  stripeTex.wrapS=stripeTex.wrapT=T.RepeatWrapping;
  stripeTex.repeat.set(4,1);
  const stripedAwning=mat("#ffffff",0.84,0.03,{map:stripeTex,side:T.DoubleSide});

  // Upper podium market striped awnings (07/08.jpg!)
  for(let z=129.0;z<=150.5;z+=4.3){
    const m=new T.Mesh(new T.PlaneGeometry(4.1,2.2),stripedAwning);
    m.position.set(-15.0,7.22,z);
    m.rotation.set(0,-pi*0.5,0);
    m.rotateX(-1.12);
    base.add(m);
  }
  for(let x=-12.0;x<=23.0;x+=4.4){
    const m=new T.Mesh(new T.PlaneGeometry(4.2,2.1),stripedAwning);
    m.position.set(x,7.22,126.15);
    m.rotation.set(-1.12,pi,0);
    base.add(m);
  }
  // REAL SUNKEN MALL COURTYARD lower-level yellow-white striped awnings, weathered teal west canopy & perforated railings (05.jpg!)
  {
    const mN=new T.Mesh(new T.PlaneGeometry(12.2,2.5),stripedAwning);
    mN.position.set(-49.8,3.45,124.4);
    mN.rotation.set(-1.10,0,0);
    base.add(mN);
    const mE=new T.Mesh(new T.PlaneGeometry(10.6,2.5),stripedAwning);
    mE.position.set(-44.8,3.45,128.6);
    mE.rotation.set(0,-pi*0.5,0);
    mE.rotateX(-1.10);
    base.add(mE);
    // Weathered rain-streaked upper podium shopfront awnings along Nam Fung House overlooking sunken court (05.jpg top-right!)
    const redAwning=mat("#7e2822",0.88,0.03,{side:T.DoubleSide});
    for(const [ax,aw,am] of [[-52.0,5.2,dirtyAwningMat],[-46.2,5.6,dirtyAwningMat],[-40.8,4.6,redAwning]]){
      const mu=new T.Mesh(new T.PlaneGeometry(aw,2.05),am);
      mu.position.set(ax,7.22,121.88);
      mu.rotation.set(-1.12,0,0);
      base.add(mu);
    }
    // Heavily water-stained sagging weathered teal canvas tarp on west side of sunken court + taut guy-wires (05.jpg bottom-left!)
    const mW=new T.Mesh(new T.PlaneGeometry(7.4,2.85),sunkenTarpMat);
    mW.position.set(-54.4,2.45,131.0);
    mW.rotation.set(0,pi*0.5,0);
    mW.rotateX(-1.02);
    base.add(mW);
    beam(base,railSilver,[-53.2,1.65,132.4],[-44.2,4.45,127.6],0.015,0.015);
    beam(base,railSilver,[-53.2,1.85,129.6],[-44.2,4.65,125.2],0.015,0.015);
    // Green-framed white perforated balustrades wrapping ALL 4 upper edges of the sunken courtyard void (05.jpg!)
    for(const [rx,rz,rw,rd] of [
      [-49.85,123.06,12.7,0.07],[-49.85,135.94,12.7,0.07],
      [-56.14,129.50,0.07,12.9],[-43.56,129.50,0.07,12.9]
    ]){
      box(base,perfBalustrade,rx,5.60,rz,rw,0.92,rd);
      box(base,railMint,rx,6.10,rz,rw+0.06,0.08,rd+0.06);
      box(base,railMint,rx,5.12,rz,rw+0.06,0.08,rd+0.06);
    }
    // Sunken courtyard outdoor cafe umbrellas, tightly huddled bright orange chairs, menu chalkboard & stacked crates at y = 0.4 m (05.jpg!)
    const umbMat=mat("#3c5644",0.88,0.03);
    const chairOrg=mat("#e05224",0.60,0.06);
    for(const [ux,uz] of [[-52.6,130.8],[-51.8,128.4],[-48.6,127.4],[-47.8,130.2],[-46.6,128.6],[-50.4,127.0]]){
      if(ux<-51.0){
        tube(base,darkMetal,ux,1.55,uz,0.03,2.3,0.03,6);
        tube(base,umbMat,ux,2.62,uz,1.32,0.34,0.08,8);
      }
      tube(base,warmWhite,ux,1.12,uz,0.44,0.05,0.44,10);
      for(const [dx,dz] of [[-0.54,0.10],[0.52,-0.12],[0.08,-0.54],[-0.12,0.52]]){
        box(base,chairOrg,ux+dx,0.84,uz+dz,0.34,0.06,0.34);
        box(base,chairOrg,ux+dx*1.25,1.06,uz+dz*1.25,0.06,0.40,0.32,Math.atan2(dz,dx));
      }
    }
    box(base,darkMetal,-50.8,0.95,128.8,0.58,1.05,0.08,0.35); // Standing menu A-frame board down in atrium (05.jpg!)
    box(base,mat("#d43828",0.64,0.06),-45.4,0.72,126.4,0.52,0.42,0.38,0.2); // Stacked red soda crate
    box(base,mat("#d43828",0.64,0.06),-45.4,1.14,126.4,0.52,0.42,0.38,-0.1);
  }

  // Linear stainless floor drain channels & yellow tactile paths across Podium Level 1 (07/08/44/55.jpg — raised cleanly above y=5.10 tiles!)
  box(base,darkMetal,-16.8,5.125,141.0,0.34,0.03,32.0);
  box(base,darkMetal,  4.0,5.125,123.6,38.0,0.03,0.34);
  box(base,yellowLine, 4.0,5.125,122.4,38.0,0.02,0.36);

  // Open Market Kiosk counters & red ice-cream display freezers + authentic 09.jpg 沛華園 stainless noodle cart & sidewalk tables!
  const freezerRed=mat("#ba242a",0.42,0.16);
  box(base,freezerRed,-14.3,5.62,130.8,0.85,1.02,3.4);
  box(base,warmWhite,-14.3,6.16,130.8,0.88,0.08,3.44);
  // 沛華園 brushed-stainless noodle cart w/ twin boiling soup pots, ladle rack & red floor wash bucket right beside doorway (09.jpg!)
  box(base,counterMat,-3.45,5.60,121.65,1.45,0.96,0.74);
  tube(base,railSilver,-3.72,6.22,121.65,0.16,0.28,0.15,10);
  tube(base,railSilver,-3.22,6.20,121.65,0.15,0.26,0.14,10);
  tube(base,freezerRed,-4.22,5.30,121.75,0.16,0.36,0.13,8); // Red plastic wash bucket beside noodle cart (09.jpg!)
  // Two sidewalk dark-top folding tables + colorful rounded stools left of 沛華園 doorway (09.jpg!)
  box(base,darkMetal,-5.80,5.84,121.78,1.52,0.05,0.68);
  beam(base,railSilver,[-6.35,5.10,121.55],[-5.25,5.82,122.00],0.03,0.03);
  beam(base,railSilver,[-5.25,5.10,121.55],[-6.35,5.82,122.00],0.03,0.03);
  // Blue-grey fabric awning cleanly overhanging 沛華園 noodle shop (09.jpg!)
  {
    const blueAwning=mat("#4b7086",0.84,0.04,{side:T.DoubleSide});
    const pa=new T.Mesh(new T.PlaneGeometry(4.65,1.75),blueAwning);
    pa.position.set(-4.60,7.72,121.72);
    pa.rotation.set(-1.26,0,0);
    base.add(pa);
    box(base,blueAwning,-4.60,7.50,122.54,4.65,0.18,0.04); // Front awning lip
  }

  // Grounded perforated white-in-green market lightwell balustrade along SW corner (07/08.jpg!)
  box(base,curbGrey,-15.5,5.20,154.0,5.2,0.20,2.6);
  box(base,darkMetal,-15.5,5.31,154.0,4.8,0.04,2.2);
  for(const s of [-1,1]){
    box(base,railMint,-15.5,6.18,154.0+s*1.25,5.2,0.08,0.08);
    box(base,perfBalustrade,-15.5,5.74,154.0+s*1.25,5.0,0.82,0.06);
  }
  for(const sx of [-18.0,-15.5,-13.0])for(const sz of [152.75,155.25]){
    box(base,railMint,sx,5.70,sz,0.08,1.02,0.08);
  }

  // Dai Pai Dong exposed dark-steel triangular awning trusses + rusty tie-down chains + blue-hemmed PVC curtains (膠簾) + railings + clutter (02.jpg & 44.jpg!)
  for(const pz of [141.0,147.8]){
    for(let x=-44.5;x<=-26.5;x+=4.5){
      beam(base,darkMetal,[x,7.96,pz+2.12],[x,8.45,pz+4.65],0.05,0.05);
      beam(base,darkMetal,[x,7.96,pz-2.12],[x,8.45,pz-4.65],0.05,0.05);
    }
  }
  // Hanging weathered cobalt-blue-hemmed translucent PVC weather curtains (膠簾) draped along SW & west awning pipes (02.jpg & 44.jpg — keeps 56.jpg & 57.jpg 100% clear!)
  {
    const PVC_DRAPES=[
      // Prominent SW foreground curtains hanging behind green railing & galvanized screen (02.jpg center-left & 44.jpg left!)
      [-43.0,6.52,154.85,2.85,1.72, 0.02],
      [-39.8,6.62,154.85,2.65,1.52,-0.03],
      [-43.8,6.64,152.68,2.80,1.56, 0.02],
      [-40.4,6.78,152.68,2.60,1.26,-0.02],
      // West-side windbreak curtains framing the cramped utility corner (02.jpg!)
      [-46.25,6.55,150.4,2.65,1.78, pi*0.5],
      [-46.25,6.70,145.6,2.55,1.48, pi*0.5],
      // North side partially rolled curtain
      [-42.2,6.74,136.12,2.85,1.42, 0.0]
    ];
    for(const [cx,cy,cz,cw,ch,ca] of PVC_DRAPES){
      const pm=new T.Mesh(new T.PlaneGeometry(cw,ch),pvcCurtainMat);
      pm.position.set(cx,cy,cz);
      pm.rotation.y=ca;
      base.add(pm);
    }
    // Lower weathered tarp extension over crowded SW dining terrace + rusty hanging steel tie-down chains (02.jpg & 44.jpg left!)
    const extTarp=new T.Mesh(new T.PlaneGeometry(11.4,2.8),sunkenTarpMat);
    extTarp.position.set(-40.4,7.38,153.85);
    extTarp.rotation.set(-1.38,0,0);
    base.add(extTarp);
    for(const hx of [-45.8,-42.2,-38.6,-35.0]){
      tube(base,railSilver,hx,6.22,155.05,0.032,2.24,0.032,6);
      beam(base,acRust,[hx+0.12,7.48,152.72],[hx+0.36,5.32,153.95],0.028,0.028);
    }
    box(base,railSilver,-40.4,7.34,155.05,11.2,0.048,0.048);
  }
  // Weathered dusty sage-green tubular metal perimeter railings (欄杆) & scuffed galvanized privacy sheet-metal screen (02.jpg foreground!)
  {
    const dpdRail=mat("#5d7d66",0.56,0.24);
    const galvSheet=mat("#8c928e",0.46,0.44);
    for(const [rx0,rx1,rz] of [[-46.8,-36.2,155.25],[-32.6,-26.0,155.25]]){
      const len=rx1-rx0, rcx=(rx0+rx1)*0.5;
      box(base,dpdRail,rcx,6.12,rz,len,0.06,0.06);
      box(base,dpdRail,rcx,5.28,rz,len,0.045,0.045);
      const nBars=Math.max(4,Math.round(len/0.36));
      for(let i=0;i<=nBars;i++){
        const bx=rx0+(i/nBars)*len;
        const isPost=(i===0||i===nBars||i%6===0);
        box(base,dpdRail,bx,5.64,rz,isPost?0.055:0.026,isPost?1.08:0.84,isPost?0.055:0.026);
      }
    }
    // Scuffed galvanized metal splash/privacy screen behind the left green railing (02.jpg bottom-center!)
    box(base,galvSheet,-41.6,5.76,154.35,6.8,1.26,0.05);
    // West perimeter green railing along Dai Pai Dong edge
    box(base,dpdRail,-47.0,6.12,145.6,0.06,0.06,18.2);
    box(base,dpdRail,-47.0,5.28,145.6,0.045,0.045,18.2);
    for(let rz=136.6;rz<=154.6;rz+=1.8) tube(base,dpdRail,-47.0,5.64,rz,0.032,1.08,0.032,6);
  }
  // Wheeled weathered beige-grey commercial evaporative air-cooler units (水冷機: 02.jpg right foreground — tucked neatly beside SW railing gap, clear of 57.jpg!)
  {
    const coolerTex=hk.canvas(128,192,(g,W,H)=>{
      const bg=g.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,"#848076");bg.addColorStop(0.6,"#726f66");bg.addColorStop(1,"#54524b");
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      g.fillStyle="#282a27";g.fillRect(12,18,W-24,H*0.56);
      g.fillStyle="#646258";
      for(let y=22;y<H*0.72;y+=8) g.fillRect(14,y,W-28,4);
      g.fillStyle="#66635a";g.fillRect(10,H*0.76,W-20,H*0.20);
      g.strokeStyle="#44423c";g.lineWidth=4;g.strokeRect(4,4,W-8,H-8);
    });
    const coolerMat=mat("#ffffff",0.76,0.12,{map:coolerTex});
    const polySheet=mat("#cfcbb8",0.36,0.04,{transparent:true,opacity:0.28,depthWrite:false,side:T.DoubleSide});
    for(const [kx,kz,ka] of [[-35.8,154.55,0.08],[-34.6,154.62,-0.06],[-45.0,153.2,0.32]]){
      box(base,coolerMat,kx,5.84,kz,0.80,1.32,0.50,ka);
      box(base,darkMetal,kx,5.16,kz,0.74,0.12,0.46,ka);
      box(base,polySheet,kx+0.02,5.88,kz+0.27,0.84,1.20,0.04,ka);
    }
  }
  // Weathered muted-tone street food-photo menu board & taped paper specials clipped onto SW extension pipe (02.jpg right — NEVER blocking 黃記粉麵 or 56/57.jpg!)
  const photoMenuTex=hk.canvas(512,256,(g,W,H)=>{
    g.fillStyle="#242320";g.fillRect(0,0,W,H);
    const cells=[
      [8,8,152,116,"#7a5436","#d6ceb8","#b4722c"],
      [168,8,152,116,"#5c4838","#cfc9b4","#8e4228"],
      [8,132,152,116,"#6c563a","#d4ccb6","#c48c32"],
      [168,132,152,116,"#4c463c","#cac4b2","#7c4e2e"]
    ];
    for(const [x,y,w,h,bg,pl,food] of cells){
      g.fillStyle=bg;g.fillRect(x,y,w,h);
      g.fillStyle=pl;g.beginPath();g.ellipse(x+w*0.5,y+h*0.56,42,32,0.1,0,Math.PI*2);g.fill();
      g.fillStyle=food;g.beginPath();g.ellipse(x+w*0.48,y+h*0.54,28,20,-0.2,0,Math.PI*2);g.fill();
      g.fillStyle="#3e5e32";g.beginPath();g.arc(x+w*0.64,y+h*0.48,10,0,Math.PI*2);g.fill();
      g.fillStyle="rgba(22,20,18,0.65)";g.fillRect(x,y,w,20);
      g.fillStyle="#d4b252";g.fillRect(x+8,y+6,48,8);
      g.strokeStyle="#9e9a8e";g.lineWidth=2;g.strokeRect(x,y,w,h);
    }
    // Right-side weathered pale paper menu flyer & dark charcoal specials strip (02.jpg right!)
    g.fillStyle="#d8d2c0";g.fillRect(332,14,76,226);
    g.fillStyle="#48443e";
    for(let y=28;y<228;y+=16) g.fillRect(340,y,60,5);
    g.fillStyle="#2c2824";g.fillRect(418,10,86,236);
    g.fillStyle="#b86c28";g.fillRect(426,20,70,14);
    g.fillStyle="#c8c0ac";
    for(let y=46;y<230;y+=18) g.fillRect(426,y,68,6);
  });
  const photoMenuMat=mat("#ffffff",0.62,0.06,{map:photoMenuTex});
  for(const [mx,my,mz,mw,mh,ma] of [
    [-37.4,6.78,155.02,1.65,0.82, 0.03],
    [-35.4,6.76,155.02,1.55,0.78,-0.02],
    [-25.12,6.60,151.9,1.15,0.72, 0.0] // Small side poster cleanly outside 56/57.jpg!
  ]){
    box(base,photoMenuMat,mx,my,mz,mw,mh,0.04,ma);
  }
  // Dai Pai Dong colorful graphical menu & drinks posters + cramped corner clutter (styrofoam boxes, buckets, crates, lean-to folded tables, tarp-draped trolley, wall fans, stacked stools — 02.jpg & 44.jpg — ZERO fabricated text!)
  const menuTex=hk.canvas(128,128,(g,W,H)=>{
    g.fillStyle="#e4dece";g.fillRect(0,0,W,H);
    g.fillStyle="#9c2c2a";g.fillRect(6,6,W-12,24);
    g.fillStyle="#2e5e3e";g.fillRect(8,38,52,42);
    g.fillStyle="#c28c38";g.fillRect(68,38,52,42);
    g.fillStyle="#3a3834";
    for(let y=88;y<118;y+=8) g.fillRect(10,y,W-20,3);
  });
  const menuMat=mat("#ffffff",0.72,0.02,{map:menuTex});
  const cartonMat=mat("#a88852",0.88,0.02);
  const bucketBlu=mat("#3a6088",0.68,0.06);
  const bucketYel=mat("#c4b672",0.68,0.06);
  const bucketOrg=mat("#c45220",0.64,0.06);
  const foamBoxMat=mat("#d4d6ce",0.92,0.01);
  const crateRed=mat("#9a2a2c",0.66,0.06);
  for(const pz of [141.0,147.8]){
    box(base,menuMat,-25.12,6.65,pz-2.12,0.08,1.15,0.68);
    box(base,menuMat,-25.12,6.65,pz+2.12,0.08,1.15,0.68);
    box(base,menuMat,-28.72,6.55,pz+2.16,0.72,1.35,0.05);
    box(base,menuMat,-32.18,6.55,pz+2.16,0.72,1.25,0.05);
    for(const cz of [pz-0.98,pz-0.06,pz+0.86]){
      box(base,cartonMat,-27.55,7.36,cz,0.58,0.46,0.68);
    }
    tube(base,bucketYel,-27.4,5.34,pz+1.78,0.18,0.46,0.16,8);
    tube(base,bucketBlu,-26.9,5.34,pz+1.82,0.17,0.44,0.15,8);
    for(const fx of [-42.2,-35.4,-28.6]){
      tube(base,darkMetal,fx,7.42,pz+2.24,0.22,0.09,0.22,10);
    }
  }
  // Cramped SW & east utility clutter piles: white styrofoam boxes, orange buckets, stacked soda crates, leaning spare folded tables, weathered tarp-draped trolley & potted plants (02.jpg bottom-left & 44.jpg right!)
  for(const [fx,fy,fz,fa] of [[-45.6,5.30,154.1,0.18],[-45.1,5.30,154.5,-0.12],[-45.5,5.68,154.2,0.08],[-46.2,5.30,152.2,0.24]]){
    box(base,foamBoxMat,fx,fy,fz,0.62,0.38,0.44,fa);
  }
  for(const [ox,oz] of [[-45.9,153.4],[-44.4,154.6],[-25.4,151.6]]){
    tube(base,bucketOrg,ox,5.34,oz,0.18,0.46,0.15,8);
  }
  for(const [cx,cy,cz,cm,ca] of [
    [-43.2,5.32,153.6,crateRed,0.22],[-43.2,5.74,153.6,crateRed,-0.10],[-43.2,6.16,153.6,bucketBlu,0.15],
    [-39.2,5.32,153.9,bucketBlu,0.14],[-39.2,5.74,153.9,crateRed,0.08],
    [-25.6,5.32,150.6,crateRed,0.30],[-25.6,5.74,150.6,crateRed,0.12],
    [-25.2,5.32,144.8,bucketBlu,-0.18],[-25.2,5.74,144.8,crateRed,0.05]
  ]){
    box(base,cm,cx,cy,cz,0.48,0.40,0.38,ca);
  }
  box(base,cartonMat,-45.7,5.42,149.8,0.62,0.58,0.54,0.12);
  box(base,cartonMat,-45.6,5.96,149.8,0.56,0.48,0.50,-0.08);
  box(base,cartonMat,-45.7,6.42,149.7,0.48,0.42,0.44,0.15);
  box(base,mat("#8c7252",0.80,0.08),-45.4,5.78,151.4,0.08,1.15,0.95,0.28);
  box(base,railSilver,-45.2,5.74,151.5,0.06,1.08,0.88,0.18);
  // Weathered wrinkled canvas tarp-draped supply trolley parked beside east stall corner (44.jpg right — uses weathered sunkenTarpMat, NOT flat toy green!)
  box(base,sunkenTarpMat,-25.1,5.64,151.8,0.72,0.88,0.62,0.22);
  box(base,darkMetal,-25.1,5.16,151.8,0.68,0.10,0.58,0.22);
  for(const [px,pz] of [[-44.6,152.6],[-44.1,153.1],[-36.4,154.6]]){
    tube(base,terraBase,px,5.32,pz,0.18,0.42,0.14,8);
    tube(base,forestWall,px,5.88,pz,0.30,0.84,0.16,7);
  }
  const bannerTex=hk.canvas(512,128,(g,W,H)=>{
    g.fillStyle="#efeae0";g.fillRect(0,0,W,H);
    g.strokeStyle="#b82422";g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);
    g.fillStyle="#5a2024";g.fillRect(8,8,108,H-16);
    g.fillStyle="#d8a836";g.fillRect(16,20,92,16);
    g.fillStyle="#f2ebe0";g.fillRect(20,48,84,12);g.fillRect(20,72,84,12);
    g.fillStyle="#242624";
    for(let x=132;x<W-14;x+=18){
      g.fillRect(x,14,7,H-36);
      g.fillStyle="#9e2422";g.fillRect(x-2,H-22,11,10);
      g.fillStyle="#242624";
    }
  });
  const bannerMat=mat("#ffffff",0.76,0.02,{map:bannerTex});
  for(const pz of [141.0,147.8]){
    box(base,bannerMat,-35.7,7.72,pz+2.18,19.4,0.62,0.04);
    box(base,bannerMat,-25.06,7.72,pz,0.04,0.62,4.0);
  }

  // BUSTLING CRAMPED AUTHENTIC DAI PAI DONG OUTDOOR DINING: 32 organically jittered tables + sun-worn mismatched rounded plastic stools (02/44/57.jpg!)
  const tableTop=mat("#cbc2a0",0.76,0.04);
  const tableWood=mat("#7c583e",0.74,0.04);
  const tableGrey=mat("#9ea49e",0.78,0.04);
  const stoolRed=mat("#a43c44",0.58,0.08);
  const stoolGrn=mat("#2a7e4a",0.58,0.08);
  const stoolGry=mat("#989ea0",0.60,0.08);
  const stoolCyn=mat("#267486",0.58,0.08);
  const stoolCols=[stoolRed,stoolGrn,stoolGry,stoolCyn];
  // 4 rounded stools for 沛華園 sidewalk tables too (09.jpg!)
  for(const [sx,sz,sm] of [[-6.25,122.22,stoolGry],[-5.75,122.22,stoolRed],[-5.25,122.22,stoolGry],[-5.02,122.05,stoolCyn]]){
    tube(base,sm,sx,5.56,sz,0.165,0.04,0.165,10);
    tube(base,sm,sx,5.33,sz,0.115,0.42,0.145,8);
  }
  const TABLE_POS=[
    // Crowded main dining plaza east of Dai Pai Dong (organically jittered!)
    [-23.4,137.8],[-23.2,140.2],[-23.5,142.6],[-23.1,145.0],[-23.4,147.4],[-23.2,149.8],[-23.0,152.2],
    [-20.8,138.6],[-21.0,141.0],[-20.6,143.5],[-20.9,146.0],[-20.7,148.5],[-21.1,151.0],[-20.5,153.4],
    [-18.4,139.8],[-18.6,142.8],[-18.2,145.8],[-18.5,148.8],[-18.3,151.8],
    // Packed tightly under south dark-teal sagging tarps (02.jpg & 44.jpg!)
    [-26.8,151.5],[-29.2,151.4],[-31.6,151.6],[-34.0,151.5],[-36.6,151.4],[-39.2,151.6],[-41.8,151.5],
    // Extra front dining cluster spilling out under the lower SW tarp extension (44.jpg foreground!)
    [-27.8,153.8],[-34.6,153.7],[-37.8,153.6],[-41.0,153.6],
    // Under north awning
    [-30.0,137.4],[-36.5,137.4]
  ];
  for(let ti=0;ti<TABLE_POS.length;ti++){
    const jx=(rng()-0.5)*0.42, jz=(rng()-0.5)*0.42, yaw=(rng()-0.5)*0.44;
    const tx=TABLE_POS[ti][0]+jx, tz=TABLE_POS[ti][1]+jz;
    const isRound=(ti%3===0);
    const tMat=(ti%4===1)?tableWood:(ti%5===0)?tableGrey:tableTop;
    if(isRound) tube(base,tMat,tx,5.84,tz,0.54,0.05,0.54,10);
    else box(base,tMat,tx,5.84,tz,0.88,0.05,0.84,yaw);
    // Cluttered tabletop condiments: chopstick cup, dark soy sauce bottle & red napkin box (44.jpg!)
    box(base,yellowLine,tx+0.07,5.96,tz-0.05,0.09,0.18,0.09,yaw);
    tube(base,darkMetal,tx-0.09,5.95,tz+0.06,0.032,0.18,0.022,6);
    if(ti%2===0) box(base,crateRed,tx+0.16,5.91,tz+0.12,0.14,0.09,0.09,yaw+0.3);
    beam(base,railSilver,[tx-0.28,5.10,tz-0.24],[tx+0.28,5.82,tz+0.24],0.030,0.030);
    beam(base,railSilver,[tx+0.28,5.10,tz-0.24],[tx-0.28,5.82,tz+0.24],0.030,0.030);
    // Mismatched casually-angled circular plastic stools (NOT stiff symmetric grid crosses!)
    const nStools=3+(ti%3===2?2:1);
    for(let si=0;si<nStools;si++){
      const ang=yaw+si*(pi*2/nStools)+(rng()-0.5)*0.42;
      const rad=0.56+rng()*0.16;
      const sx=tx+Math.cos(ang)*rad, sz=tz+Math.sin(ang)*rad;
      const sm=stoolCols[(ti+(si===0?0:Math.floor(rng()*2)))%4];
      tube(base,sm,sx,5.56,sz,0.165,0.045,0.165,8);
      tube(base,sm,sx,5.33,sz,0.115,0.42,0.145,7);
    }
  }
  // Stacks of nested spare plastic stools piled up in corners (44.jpg!)
  for(const [sx,sz,sm,cnt] of [[-25.8,153.2,stoolGry,5],[-43.2,152.2,stoolRed,4],[-34.2,152.4,stoolGrn,4]]){
    for(let k=0;k<cnt;k++){
      tube(base,sm,sx+(k%2)*0.015,5.32+k*0.14,sz,0.155,0.18,0.13,8);
    }
  }
  // Draped sagging festoon string-light cables with dangling glowing incandescent bulbs along awning eaves (02.jpg!)
  for(const sz of [136.4,152.55]){
    for(let x=-45.5;x<=-26.0;x+=1.65){
      const sag=Math.sin(((x+45.5)%3.3)/3.3*pi)*0.16;
      box(base,nightLamp,x,7.46-sag,sz,0.08,0.10,0.08);
    }
    beam(base,darkMetal,[-45.8,7.50,sz],[-25.4,7.48,sz],0.016,0.016);
  }

  // NATURAL DRAPED RESIDENT BLANKETS & CLOTHES SNUGLY FOLDED OVER NAM LOK CORRIDOR RAILINGS (17/19/20.jpg!)
  // (No floating cardboard rectangles! Wrapped right over the top railing bar at x=33.30 / z=156.78 with soft muted folds!)
  function mkClothMat(bg,accent,mode){
    const tx=hk.canvas(128,128,(g,W,H)=>{
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      g.fillStyle=accent;
      if(mode===0){
        for(let y=10;y<H;y+=20)for(let x=10;x<W;x+=20){g.fillRect(x,y,8,8);}
      }else if(mode===1){
        for(let y=0;y<H;y+=16) g.fillRect(0,y,W,4);
      }else{
        for(let y=14;y<H;y+=24)for(let x=14;x<W;x+=24){g.beginPath();g.arc(x,y,4,0,Math.PI*2);g.fill();}
      }
      // Soft fabric drape folds + darker bottom hem shadow
      for(let x=0;x<W;x+=2){
        const f=0.5+0.5*Math.sin(x*0.24+Math.sin(x*0.07)*1.4);
        g.fillStyle=`rgba(0,0,0,${(0.28*(1-f)).toFixed(3)})`;
        g.fillRect(x,0,2,H);
      }
      const hem=g.createLinearGradient(0,0,0,H);
      hem.addColorStop(0,"rgba(255,255,255,0.14)");hem.addColorStop(0.15,"rgba(0,0,0,0)");hem.addColorStop(1,"rgba(0,0,0,0.22)");
      g.fillStyle=hem;g.fillRect(0,0,W,H);
    });
    return mat("#ffffff",0.95,0.01,{map:tx});
  }
  const clothMats=[
    mkClothMat("#42628e","#9cb4d0",0), // Muted indigo floral quilt (17.jpg!)
    mkClothMat("#c8ced4","#8a98a4",1), // Soft washed blue-grey towel
    mkClothMat("#c6a0a6","#e0c6ca",2), // Dusty rose quilt (19.jpg!)
    mkClothMat("#9cb8bc","#cadce0",1), // Pale sage-blue sheet
    mkClothMat("#cfc4ac","#a89a80",2), // Muted cream blanket
    mkClothMat("#526078","#8e9cb4",0)  // Slate navy blanket
  ];
  const faiChunRed=mat("#a82220",0.74,0.04);
  for(let f=1;f<NL_FLOORS;f++){
    const railTopY=NL_Y0+f*NL_FLH+1.06;
    for(let z=106.5;z<=153.5;z+=4.6){
      if(rng()<0.20){
        const cm=clothMats[Math.floor(rng()*clothMats.length)];
        const cw=0.85+rng()*0.75, ch=0.58+rng()*0.34;
        // Top fold resting directly ON top of the handrail (x=33.30), front drape hanging cleanly 0.04 m proud of pebbleDado (ZERO flicker!)
        box(body,cm,33.28,railTopY+0.02,z,0.12,0.07,cw);
        box(body,cm,33.19,railTopY-ch*0.5,z,0.03,ch,cw);
      }
      if(rng()<0.16){
        box(body,faiChunRed,34.82,NL_Y0+f*NL_FLH+1.45,z-0.55,0.03,0.90,0.11);
        box(body,faiChunRed,34.82,NL_Y0+f*NL_FLH+1.45,z+0.55,0.03,0.90,0.11);
      }
    }
    for(let x=-9.5;x<=30.5;x+=4.6){
      if(rng()<0.20){
        const cm=clothMats[Math.floor(rng()*clothMats.length)];
        const cw=0.85+rng()*0.75, ch=0.58+rng()*0.34;
        box(body,cm,x,railTopY+0.02,156.76,cw,0.07,0.12);
        box(body,cm,x,railTopY-ch*0.5,156.67,cw,ch,0.03);
      }
    }
  }

  // =========================================================================
  // 4. 100% PHOTO-VERIFIED PERMANENT SIGNAGE (ALL 22 VERIFIED TEXTS, GENUINE KAI/MING CALLIGRAPHY!)
  //    Font stack puts Linux-installed "AR PL UKai HK" (traditional Kai-script) & "AR PL UMing HK" FIRST!
  // =========================================================================
  const KAI_FONT='"AR PL UKai HK", "AR PL UKai TW", "DFKai-SB", "Kaiti TC", serif';
  const MING_FONT='"AR PL UMing HK", "AR PL UMing TW", "Noto Serif TC", serif';

  function makeSignMesh(w,h,paint,transparent=false){
    const pw=Math.max(256,Math.min(1024,Math.round(w*180)));
    const ph=Math.max(128,Math.min(512,Math.round(h*180)));
    const tx=hk.canvas(pw,ph,paint);
    tx.anisotropy=8;
    const m=new T.MeshBasicMaterial({
      map:tx,transparent,depthWrite:!transparent,
      polygonOffset:true,polygonOffsetFactor:-2
    });
    return new T.Mesh(new T.PlaneGeometry(w,h),m);
  }
  function placeSign(parent,w,h,x,y,z,rotY,paint,transparent=false){
    const mesh=makeSignMesh(w,h,paint,transparent);
    mesh.position.set(x,y,z);
    mesh.rotation.y=rotY;
    parent.add(mesh);
    return mesh;
  }
  function drawHAEmblem(g,cx,cy,r){
    g.strokeStyle="#b8292f";g.lineWidth=Math.max(2,r*0.22);
    g.strokeRect(cx-r*0.72,cy-r*0.72,r*1.44,r*1.44);
    g.strokeRect(cx-r*0.36,cy-r*0.36,r*0.72,r*0.72);
    g.fillStyle="#b8292f";
    for(const [dx,dy] of [[0,-r*0.92],[0,r*0.92],[-r*0.92,0],[r*0.92,0]]){
      g.fillRect(cx+dx-r*0.16,cy+dy-r*0.16,r*0.32,r*0.32);
    }
  }

  // 4A. Octagonal Pavilion Street Fascia: Traditional Kai-script "場 商 山 南" + red HA emblem directly on rough stucco (46/52/54.jpg!)
  placeSign(base,5.1,0.82,PAV_X,3.36,PAV_Z+6.34,0,(g,W,H)=>{
    g.textAlign="center";g.textBaseline="middle";
    g.fillStyle="#242523";
    g.font=`400 ${Math.round(H*0.58)}px ${KAI_FONT}`;
    g.fillText("場  商  山  南",W*0.40,H*0.54);
    g.lineWidth=1.5;g.strokeStyle="#242523";
    g.strokeText("場  商  山  南",W*0.40,H*0.54);
    drawHAEmblem(g,W*0.87,H*0.52,H*0.30);
  },true);

  // 4B. West Podium Stainless Archway Plaque: BRUSHED METALLIC CHAMPAGNE-SILVER STAINLESS STEEL + crimson Kai-script "南 山 商 場" (55.jpg!)
  //     Uses MeshStandardMaterial(metalness: 0.22, roughness: 0.32) so directional/sky lighting renders crisp brushed silver sheen (neither blown white nor dark black!)
  box(base,archwaySteel,CANOPY_X,7.50,CANOPY_Z+0.36,2.94,0.84,0.14);
  {
    const tx=hk.canvas(640,180,(g,W,H)=>{
      const grd=g.createLinearGradient(0,0,W,H);
      grd.addColorStop(0,"#7e8682");grd.addColorStop(0.24,"#b8c0bc");grd.addColorStop(0.48,"#8d9692");
      grd.addColorStop(0.74,"#c6ceca");grd.addColorStop(1,"#78807c");
      g.fillStyle=grd;g.fillRect(0,0,W,H);
      // Warm diagonal spotlight sheen pools from the 4 overhead canopy spotlights (55.jpg!)
      for(const sx of [0.16,0.39,0.61,0.84]){
        const sp=g.createRadialGradient(W*sx,H*0.18,4,W*sx,H*0.26,H*0.92);
        sp.addColorStop(0,"rgba(255,244,218,0.34)");
        sp.addColorStop(0.55,"rgba(255,240,210,0.10)");
        sp.addColorStop(1,"rgba(255,240,210,0)");
        g.fillStyle=sp;g.fillRect(0,0,W,H);
      }
      // Fine horizontal brushed stainless steel grain
      for(let y=0;y<H;y+=2){
        g.fillStyle=`rgba(255,255,255,${(0.04+0.04*Math.sin(y*0.7)).toFixed(3)})`;
        g.fillRect(0,y,W,1);
      }
      // Beveled metallic outer frame & dark recessed shadow groove (55.jpg!)
      g.strokeStyle="#d6deda";g.lineWidth=10;g.strokeRect(5,5,W-10,H-10);
      g.strokeStyle="#2c3230";g.lineWidth=4;g.strokeRect(14,14,W-28,H-28);
      // Raised embossed crimson-red Kai-script calligraphy (55.jpg!)
      g.textAlign="center";g.textBaseline="middle";
      g.font=`400 ${Math.round(H*0.66)}px ${KAI_FONT}`;
      g.fillStyle="rgba(30,10,10,0.48)";
      g.fillText("南 山 商 場",W*0.5+3,H*0.54+3);
      g.fillStyle="#a81416";
      g.fillText("南 山 商 場",W*0.5,H*0.54);
      g.lineWidth=2.5;g.strokeStyle="#820e10";
      g.strokeText("南 山 商 場",W*0.5,H*0.54);
    });
    tx.anisotropy=8;
    const plaqueMat=new T.MeshStandardMaterial({
      map:tx,metalness:0.22,roughness:0.32,polygonOffset:true,polygonOffsetFactor:-2
    });
    const pm=new T.Mesh(new T.PlaneGeometry(2.78,0.70),plaqueMat);
    pm.position.set(CANOPY_X,7.50,CANOPY_Z+0.44);
    base.add(pm);
  }

  // 4C. SW Footbridge Dogleg Stair Portal Plaque: "南山商場" (52.jpg!)
  {
    const sa=Math.atan2(193.2-200.8,14.5-10.5);
    placeSign(base,2.4,0.52,14.5+0.28*Math.cos(sa),2.85,200.8-0.28*Math.sin(sa),sa+pi*0.5,(g,W,H)=>{
      g.fillStyle="#bfb8a8";g.fillRect(0,0,W,H);
      g.fillStyle="#2e2a26";g.textAlign="center";g.textBaseline="middle";
      g.font=`600 ${Math.round(H*0.64)}px ${KAI_FONT}`;
      g.fillText("南山商場",W*0.5,H*0.54);
    });
  }

  // 4D. Estate Address Plaque on twin stainless steel posts (53.jpg!)
  const ADDR_X=36.8,ADDR_Z=172.0;
  tube(base,archwaySteel,ADDR_X-0.45,0.85,ADDR_Z,0.04,1.7,0.04,8);
  tube(base,archwaySteel,ADDR_X+0.45,0.85,ADDR_Z,0.04,1.7,0.04,8);
  box(base,archwaySteel,ADDR_X,1.55,ADDR_Z,1.35,0.92,0.05);
  placeSign(base,1.30,0.88,ADDR_X,1.55,ADDR_Z+0.035,0,(g,W,H)=>{
    const grd=g.createLinearGradient(0,0,W,0);
    grd.addColorStop(0,"#bcc2c0");grd.addColorStop(0.55,"#d4dad8");grd.addColorStop(1,"#aab2b0");
    g.fillStyle=grd;g.fillRect(0,0,W,H);
    g.fillStyle="#1d2221";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.18)}px ${MING_FONT}`;
    g.fillText("南  山  邨",W*0.5,H*0.16);
    g.font=`600 ${Math.round(H*0.14)}px sans-serif`;
    g.fillText("Nam Shan Estate",W*0.5,H*0.35);
    g.font=`700 ${Math.round(H*0.17)}px ${MING_FONT}`;
    g.fillText("大  坑  東  道",W*0.5,H*0.55);
    g.font=`600 ${Math.round(H*0.13)}px sans-serif`;
    g.fillText("Tai Hang Tung Road",W*0.5,H*0.73);
    g.font=`700 ${Math.round(H*0.18)}px serif`;
    g.fillText("111",W*0.5,H*0.90);
  });

  // 4E. Photo-verified Iconic Shops & Public Facilities ONLY (49/09/03/31/27.jpg!)
  // 品香樓 Ban Heung Lau (49.jpg!)
  box(base,darkMetal,12.4,7.42,121.02,4.4,0.82,0.12);
  placeSign(base,4.3,0.74,12.4,7.42,121.10,0,(g,W,H)=>{
    const grd=g.createLinearGradient(0,0,W,0);
    grd.addColorStop(0,"#5b472b");grd.addColorStop(0.5,"#886d42");grd.addColorStop(1,"#5b472b");
    g.fillStyle=grd;g.fillRect(0,0,W,H);
    g.fillStyle="#fff6e0";g.textAlign="left";g.textBaseline="middle";
    g.font=`400 ${Math.round(H*0.66)}px ${KAI_FONT}`;
    g.fillText("品 香 樓",W*0.08,H*0.54);
    g.font=`italic 600 ${Math.round(H*0.36)}px Georgia, serif`;
    g.fillText("Ban Heung Lau",W*0.54,H*0.55);
  });

  // 馳名生滾粥 沛華園 上乘靚粉麵 (09.jpg — Shop 206 centered cleanly in bay [-7.0, -2.2] -> x=-4.60, ZERO text overlap, ZERO column clip!)
  placeSign(base,4.12,0.54,-4.60,7.34,121.02,0,(g,W,H)=>{
    g.fillStyle="#f2eee4";g.fillRect(0,0,W,H);
    g.strokeStyle="#2c633b";g.lineWidth=6;g.strokeRect(4,4,W-8,H-8);
    g.textAlign="center";g.textBaseline="middle";
    g.fillStyle="#222524";
    g.font=`400 ${Math.round(H*0.36)}px ${KAI_FONT}`;
    g.fillText("馳名生滾粥",W*0.165,H*0.54,W*0.26);
    g.fillText("上乘靚粉麵",W*0.835,H*0.54,W*0.26);
    g.fillStyle="#9c2424";
    g.font=`400 ${Math.round(H*0.58)}px ${KAI_FONT}`;
    g.fillText("沛 華 園",W*0.50,H*0.54,W*0.32);
  });

  // 南山白汁冰 (03.jpg — west wall & outer south fascia of Dai Pai Dong!) + 黃記粉麵 (57.jpg — mosaic fascia & outer south fascia!)
  const paintBaiZhiBing=(g,W,H)=>{
    g.fillStyle="#1f2321";g.fillRect(0,0,W,H);
    g.strokeStyle="#d6b44a";g.lineWidth=5;g.strokeRect(3,3,W-6,H-6);
    g.fillStyle="#f4e6b4";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.58)}px "Noto Sans CJK HK", sans-serif`;
    g.fillText("南山白汁冰",W*0.5,H*0.52);
  };
  placeSign(base,2.1,0.52,-46.18,7.72,141.0,-pi*0.5,paintBaiZhiBing);
  placeSign(base,2.6,0.42,-38.8,7.42,152.78,0,paintBaiZhiBing);

  const paintWongKee=(g,W,H)=>{
    g.fillStyle="#4c504d";g.fillRect(0,0,W,H);
    for(let y=0;y<H;y+=12)for(let x=0;x<W;x+=12){
      g.fillStyle=((x+y)%24===0)?"#5d625e":"#434744";
      g.fillRect(x+1,y+1,10,10);
    }
    g.strokeStyle="#282c2a";g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);
    g.textAlign="center";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.64)}px ${KAI_FONT}`;
    g.fillStyle="rgba(16,12,4,0.65)";
    g.fillText("黃 記 粉 麵",W*0.5+4,H*0.54+4);
    const gold=g.createLinearGradient(0,H*0.15,0,H*0.85);
    gold.addColorStop(0,"#f4de8c");gold.addColorStop(0.5,"#d8ab38");gold.addColorStop(1,"#9c741e");
    g.fillStyle=gold;
    g.fillText("黃 記 粉 麵",W*0.5,H*0.54);
  };
  placeSign(base,4.6,0.68,-29.2,8.14,150.02,0,paintWongKee); // Inner mosaic stall fascia above menu banner (57.jpg!)
  placeSign(base,3.8,0.44,-30.8,7.42,152.78,0,paintWongKee); // Outer south awning fascia (44.jpg / 57.jpg!)

  // 房屋署南山邨辦事處 HOUSING DEPARTMENT NAM SHAN ESTATE OFFICE — UNOBSTRUCTED brushed stainless fascia BELOW rain canopy (31.jpg!)
  box(base,warmWhite,45.25,3.88,118.0,1.65,0.20,6.2); // Rain canopy neatly ABOVE the sign!
  for(const sz of [116.1,119.9]){
    box(base,darkMetal,45.55,3.68,sz,0.18,0.18,0.22); // Twin black under-canopy spotlights (31.jpg!)
    box(base,nightLamp,45.45,3.62,sz,0.06,0.08,0.14);
  }
  // Barrier-free left stainless ramp handrail & twin flanking doorway potted plants (31.jpg!)
  beam(base,railSilver,[45.2,0.92,120.75],[45.2,1.10,122.4],0.045,0.045);
  beam(base,railSilver,[45.2,0.58,120.75],[45.2,0.76,122.4],0.036,0.036);
  tube(base,railSilver,45.2,0.48,120.75,0.034,0.94,0.034,6);
  tube(base,railSilver,45.2,0.56,122.40,0.034,1.10,0.034,6);
  for(const pz of [116.25,119.75]){
    tube(base,lampGreen,44.22,0.24,pz,0.16,0.44,0.12,8); // Entrance potted plants (31.jpg!)
    tube(base,forestWall,44.22,0.84,pz,0.24,0.82,0.14,8);
  }
  placeSign(base,4.85,0.78,44.62,3.18,118.0,pi*0.5,(g,W,H)=>{
    const grd=g.createLinearGradient(0,0,W,0);
    grd.addColorStop(0,"#a4aaa6");grd.addColorStop(0.5,"#c8ceca");grd.addColorStop(1,"#9aa09c");
    g.fillStyle=grd;g.fillRect(0,0,W,H);
    g.strokeStyle="#58605c";g.lineWidth=4;g.strokeRect(2,2,W-4,H-4);
    drawHAEmblem(g,W*0.085,H*0.50,H*0.36);
    g.fillStyle="#1a1e1c";g.textAlign="left";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.36)}px ${MING_FONT}`;
    g.fillText("房屋署南山邨辦事處",W*0.16,H*0.34,W*0.80);
    g.font=`600 ${Math.round(H*0.21)}px sans-serif`;
    g.fillText("HOUSING DEPARTMENT NAM SHAN ESTATE OFFICE",W*0.16,H*0.72,W*0.80);
  });

  // 南山長者健康中心 NAM SHAN ELDERLY HEALTH CENTRE mounted cleanly on pale green mosaic wall beside sliding glass doors (27.jpg!)
  placeSign(base,3.4,0.68,-41.92,6.88,-23.4,pi*0.5,(g,W,H)=>{
    g.fillStyle="#8a1a18";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.24)}px sans-serif`;
    g.fillText("NAM SHAN ELDERLY HEALTH CENTRE",W*0.5,H*0.30,W*0.92);
    g.font=`700 ${Math.round(H*0.40)}px ${KAI_FONT}`;
    g.fillText("南 山 長 者 健 康 中 心",W*0.5,H*0.72,W*0.92);
  },true);

  // 4F. Photo-Verified Block Name Gable Signs ONLY (22.jpg Nam On solid east pier, 47.jpg Nam Ming solid middle pier!)
  const BLOCK_SIGNS=[
    ["南安樓","Nam On House",   37.0, 7.6, 78.02, 0],     // Solid east pier of Nam On south gable (22.jpg!)
    ["南明樓","NAM MING HOUSE", 61.2, 7.6,-119.18,0]      // Solid center pier of Nam Ming south gable (47.jpg!)
  ];
  for(const [zh,en,sx,sy,sz,sr] of BLOCK_SIGNS){
    placeSign(body,3.5,4.2,sx,sy,sz,sr,(g,W,H)=>{
      g.fillStyle="#1c2220";g.textAlign="center";g.textBaseline="middle";
      g.font=`700 ${Math.round(H*0.18)}px ${MING_FONT}`;
      [...zh].forEach((ch,idx)=>g.fillText(ch,W*0.5,H*(0.18+idx*0.21)));
      g.font=`700 ${Math.round(H*0.095)}px sans-serif`;
      g.fillText(en,W*0.5,H*0.86);
    },true);
  }

  // 4G. Verified Street Name Plate on Nam Shan Chuen Road (36.jpg!)
  tube(ground,warmWhite,-93.6,6.8,36.0,0.045,3.0,0.045,8);
  const paintNamShanChuenRd=(g,W,H)=>{
    g.fillStyle="#eeece6";g.fillRect(0,0,W,H);
    g.strokeStyle="#1b1b1c";g.lineWidth=8;g.strokeRect(4,4,W-8,H-8);
    g.fillStyle="#1b1b1c";g.textAlign="center";g.textBaseline="middle";
    g.font=`600 ${Math.round(H*0.26)}px sans-serif`;
    g.fillText("Nam Shan Chuen Road",W*0.5,H*0.33);
    g.font=`700 ${Math.round(H*0.34)}px "Noto Sans CJK HK", sans-serif`;
    g.fillText("南山邨道",W*0.5,H*0.72);
  };
  placeSign(ground,1.15,0.40,-94.15,7.9,36.0,pi,paintNamShanChuenRd);
  placeSign(ground,1.15,0.40,-94.15,7.9,36.04,0,paintNamShanChuenRd);

  return {
    setNight(isNight){
      for(const pl of nightPointLights) pl.intensity=isNight?34.0:0.0;
      pavLight.intensity=isNight?28.0:0.0;
      puddleGloss.opacity=isNight?0.74:0.0;
    }
  };
};
