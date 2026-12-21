// Close-up architectural details, verified signage & all 6 Blender 5.2.6 LTS sculptural assets
// for Nam Shan Estate (南山邨). Loaded ONLY in mapExterior & viewer — NEVER in distant "map".
window.namShanEstateDetails=(kit,cfg)=>{
  const {T,hk,body,base,roof,ground,mat,emit,box,tube,beam,pi}=kit;
  const {
    ARCH_SETS,Y_DECK,PAV_X,PAV_Z,NL_Y0,NL_FLH,NL_FLOORS,CANOPY_X,CANOPY_Z,
    archGreen,archOchre,archWhite,tileEmerald,lampGreen,nightLamp,nightCorr,
    puddleMat,railSilver,railMint,darkMetal,warmWhite,creamWall,curbGrey,
    awningGreen,limeRib,terraBase,pebbleDado,shopGlow,grassMat,yellowLine,
    iceBlue,limeWall,sageWall,forestWall
  }=cfg;
  const rng=hk.rng(197799);

  // =========================================================================
  // 1. MOUNT ALL 6 BLENDER 5.2.6 LTS SCULPTURAL ASSETS (mapExterior & viewer identical!)
  // =========================================================================
  // 1A–1C. Two sets of THREE graduated semicircular metal climbing arches on the Market Roof Playground
  const geoArchL=window.nseClimbingArchLarge(T);
  const geoArchM=window.nseClimbingArchMid(T);
  const geoArchS=window.nseClimbingArchSmall(T);
  for(const s of ARCH_SETS){
    emit(body,archGreen,geoArchL,s.cx-s.dir*2.0,Y_DECK+0.052,s.cz,1,1,1,0);
    emit(body,archOchre,geoArchM,s.cx,          Y_DECK+0.052,s.cz,1,1,1,0);
    emit(body,archWhite,geoArchS,s.cx+s.dir*1.9,Y_DECK+0.052,s.cz,1,1,1,0);
    // Subtle dark contact shadows under each arch leg footprint
    hk.contact(body,s.cx-s.dir*2.0,Y_DECK+0.055,s.cz,1.2,3.5,0.34);
    hk.contact(body,s.cx,          Y_DECK+0.055,s.cz,1.0,2.4,0.30);
    hk.contact(body,s.cx+s.dir*1.9,Y_DECK+0.055,s.cz,0.9,1.5,0.26);
  }

  // 1D. Octagonal Emerald-Green Glazed Chinese Tiled Roof atop Nam Shan Shopping Centre Entrance Pavilion
  const geoPavRoof=window.nsePavilionRoof(T);
  emit(roof,tileEmerald,geoPavRoof,PAV_X,8.48,PAV_Z,1,1,1,0);

  // 1E. Cooked-Food Dai Pai Dong Emerald-Green Glazed Chinese Tiled Roofs (2x2 bays matching CSDI 262717)
  const geoDpdRoof=window.nseDaiPaiDongRoof(T);
  for(const dz of [141.0,147.8]){
    for(const dx of [-41.4,-30.0]){
      emit(roof,tileEmerald,geoDpdRoof,dx,8.52,dz,1,1,1,0);
    }
  }

  // 1F. Classic Nam Shan Estate Curved Swan-Neck Lampposts (6 on Market Roof Playground + 4 in Central Courtyard)
  const geoSwanLamp=window.nseSwanLamp(T);
  const SWAN_LAMPS=[
    // Market Roof Playground (y = Y_DECK) — inward-facing swan-neck arms matching 01/02/03/05/07/32 photos
    [27.95,Y_DECK,133.4, pi],
    [27.95,Y_DECK,145.9, pi],
    [-13.15,Y_DECK,133.4,0],
    [-13.15,Y_DECK,145.9,0],
    [7.5,  Y_DECK,128.0,-pi*0.5],
    [7.5,  Y_DECK,151.3, pi*0.5],
    // Central Estate Courtyard & Basketball Court (y = 0.0)
    [-18.0,0.0,-22.0, 0.3],
    [1.0,  0.0,-38.0,-2.6],
    [12.0, 0.0, 20.0, pi],
    [-12.0,0.0, 38.0, 0]
  ];
  const nightPointLights=[];
  for(const [lx,ly,lz,la] of SWAN_LAMPS){
    emit(body,lampGreen,geoSwanLamp,lx,ly,lz,1,1,1,la);
    // Warm emissive luminaire lens directly under the sculpted cobra-head hood (local +1.12 along arm, y+4.35)
    const bx=lx+Math.cos(la)*1.12,bz=lz-Math.sin(la)*1.12;
    box(body,nightLamp,bx,ly+4.34,bz,0.28,0.07,0.16,la);
    if(ly>5.0){
      const pl=new T.PointLight("#ffbe62",0.0,18.0,1.8);
      pl.position.set(bx,ly+4.1,bz);
      body.add(pl);
      nightPointLights.push(pl);
    }
  }

  // =========================================================================
  // 2. SHALLOW POST-SHOWER RAINWATER PUDDLES & PLAYGROUND STREET FURNITURE
  // =========================================================================
  // Organic feathered mirror-gloss shallow puddle sheets near East & West climbing arches (02_podium_night.jpg!)
  const puddleTex=hk.canvas(256,256,(g,W,H)=>{
    g.clearRect(0,0,W,H);
    const blobs=[
      [0.48,0.50,0.40,0.28,0.18],[0.36,0.44,0.25,0.19,-0.22],[0.64,0.56,0.24,0.17,0.31]
    ];
    for(const [bx,by,rx,ry,ang] of blobs){
      g.save();g.translate(bx*W,by*H);g.rotate(ang);g.scale(1,ry/rx);
      const grd=g.createRadialGradient(0,0,rx*W*0.18,0,0,rx*W);
      grd.addColorStop(0,"rgba(128,158,162,0.34)");
      grd.addColorStop(0.58,"rgba(94,120,124,0.22)");
      grd.addColorStop(0.84,"rgba(64,78,80,0.09)");
      grd.addColorStop(1,"rgba(40,52,54,0.0)");
      g.fillStyle=grd;g.beginPath();g.arc(0,0,rx*W,0,Math.PI*2);g.fill();
      g.restore();
    }
  });
  const puddleGloss=mat("#7c9aa0",0.05,0.82,{
    map:puddleTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1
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

  // Classic dark-green hooded estate litter bins on playground & podium plaza (03/04/06/15/31 photos!)
  for(const [bx,by,bz] of [[11.0,Y_DECK,128.4],[11.0,Y_DECK,150.9],[-18.2,5.1,152.2],[-22.5,5.1,134.0],[31.0,5.1,139.6]]){
    box(base,lampGreen,bx,by+0.48,bz,0.52,0.96,0.44);
    box(base,darkMetal,bx,by+0.72,bz+0.21,0.34,0.24,0.06);
    box(base,lampGreen,bx,by+1.00,bz,0.56,0.14,0.48);
  }

  // Retro concrete seating planters & benches on Podium Level 1 promenade and central courtyard
  for(const [px,py,pz,pw,pd] of [
    [-20.0,5.1,132.5,4.2,1.6],
    [30.8, 5.1,125.0,2.2,4.4],
    [10.0, 0.0, 26.0,1.6,6.0],
    [-8.0, 0.0, 12.0,1.6,6.0]
  ]){
    box(base,warmWhite,px,py+0.26,pz,pw,0.52,pd);
    box(base,grassMat, px,py+0.54,pz,pw-0.36,0.08,pd-0.36);
  }

  // =========================================================================
  // 3. MARKET PERIMETER STRIPED AWNINGS, LIGHTWELL RAILINGS & DAI PAI DONG LIFE
  // =========================================================================
  // Iconic green-and-yellow striped canvas sloping market awnings around Nam Shan Market (15/21/28 photos!)
  const stripeTex=hk.canvas(128,64,(g,W,H)=>{
    const cols=["#7cb844","#e8ebdf","#5a8a38","#d9c846"];
    for(let i=0;i<16;i++){
      g.fillStyle=cols[i%4];
      g.fillRect(i*(W/16),0,W/16,H);
    }
    // Scalloped lower awning edge accent
    g.fillStyle="#f2f4ec";
    g.fillRect(0,H-5,W,5);
  });
  stripeTex.wrapS=stripeTex.wrapT=T.RepeatWrapping;
  stripeTex.repeat.set(3,1);
  const stripedAwning=mat("#ffffff",0.84,0.03,{map:stripeTex,side:T.DoubleSide});

  // Market West & North sloping striped awnings (21_market_1.jpg & 15_shopping_1.jpg)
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
  // Grounded perforated green-framed market lightwell balustrade along SW corner (21_market_1.jpg & 28_shops_2015.jpg)
  box(base,curbGrey,-15.5,5.20,154.0,5.2,0.20,2.6);
  box(base,darkMetal,-15.5,5.31,154.0,4.8,0.04,2.2);
  for(const s of [-1,1]){
    box(base,railMint,-15.5,6.18,154.0+s*1.25,5.2,0.08,0.08);
    box(base,railSilver,-15.5,5.74,154.0+s*1.25,5.0,0.82,0.06);
  }
  for(const sx of [-18.0,-15.5,-13.0])for(const sz of [152.75,155.25]){
    box(base,railMint,sx,5.70,sz,0.08,1.02,0.08);
  }

  // Authentic Dai Pai Dong outdoor dining plaza: folding tables + colorful red/green/grey plastic stools (18/19_daipaidong!)
  const tableTop=mat("#d9cfa8",0.76,0.04);
  const stoolRed=mat("#c23b46",0.68,0.06);
  const stoolGrn=mat("#229e52",0.68,0.06);
  const stoolGry=mat("#aeb4b6",0.70,0.06);
  const stoolCols=[stoolRed,stoolGrn,stoolGry];
  const TABLE_POS=[
    // East outdoor apron of Dai Pai Dong (between X=-24 and X=-16, Z=136..153 — 18_daipaidong_3.jpg & 19_daipaidong_5.jpg!)
    [-22.2,138.2],[-22.2,141.4],[-22.2,144.6],[-22.2,147.8],[-22.2,151.0],
    [-19.2,139.6],[-19.2,143.0],[-19.2,146.4],[-19.2,149.8],
    // North & South awning tables of Dai Pai Dong
    [-29.5,137.4],[-35.0,137.4],[-40.5,137.4],
    [-29.5,151.6],[-35.0,151.6],[-40.5,151.6]
  ];
  for(let ti=0;ti<TABLE_POS.length;ti++){
    const [tx,tz]=TABLE_POS[ti];
    const isRound=(ti%3===0);
    if(isRound){
      tube(base,tableTop,tx,5.84,tz,0.56,0.05,0.56,12);
    }else{
      box(base,tableTop,tx,5.84,tz,0.92,0.05,0.88);
    }
    // Folding metal table legs
    beam(base,railSilver,[tx-0.32,5.10,tz-0.28],[tx+0.32,5.82,tz+0.28],0.035,0.035);
    beam(base,railSilver,[tx+0.32,5.10,tz-0.28],[tx-0.32,5.82,tz+0.28],0.035,0.035);
    // 4 classic HK plastic stools around each table
    const sm=stoolCols[ti%3];
    for(const [dx,dz] of [[-0.68,0],[0.68,0],[0,-0.68],[0,0.68]]){
      box(base,sm,tx+dx,5.56,tz+dz,0.32,0.05,0.32);
      for(const [lx,lz] of [[-0.12,-0.12],[0.12,-0.12],[-0.12,0.12],[0.12,0.12]]){
        box(base,sm,tx+dx+lx,5.33,tz+dz+lz,0.04,0.44,0.04);
      }
    }
  }
  // Warm dai pai dong fairy string-light bulbs under the green awnings (17_daipaidong_1.jpg)
  for(let x=-44.5;x<=-25.5;x+=2.1){
    box(base,nightLamp,x,7.52,137.6,0.09,0.09,0.09);
    box(base,nightLamp,x,7.52,151.1,0.09,0.09,0.09);
  }

  // Hanging resident laundry & towels along Nam Lok House open corridors (08_estate_2024_1.jpg & 09_estate_2024_2.jpg!)
  const clothMats=["#3a64b0","#dce4ec","#c88682","#9cc2b8","#e6d59a"].map(c=>mat(c,0.94,0.01));
  for(let f=1;f<NL_FLOORS;f++){
    const fy=NL_Y0+f*NL_FLH+0.78;
    // East wing inner corridor laundry (X = 33.15)
    for(let z=107.0;z<=153.0;z+=5.4){
      if(rng()<0.22){
        const cm=clothMats[Math.floor(rng()*clothMats.length)];
        box(body,cm,33.16,fy,z,0.06,0.72+rng()*0.35,1.1+rng()*0.9);
      }
    }
    // South wing inner corridor laundry (Z = 156.65)
    for(let x=-9.0;x<=30.0;x+=5.2){
      if(rng()<0.22){
        const cm=clothMats[Math.floor(rng()*clothMats.length)];
        box(body,cm,x,fy,156.64,1.1+rng()*0.9,0.72+rng()*0.35,0.06);
      }
    }
  }

  // =========================================================================
  // 4. VERIFIED PERMANENT HOUSING AUTHORITY & SHOP SIGNAGE (100% Photo/OSM Backed!)
  // =========================================================================
  function makeSignMesh(w,h,paint,transparent=false){
    const pw=Math.max(128,Math.min(512,Math.round(w*120)));
    const ph=Math.max(64,Math.min(512,Math.round(h*120)));
    const tx=hk.canvas(pw,ph,paint);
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
  // Helper to draw the official Hong Kong Housing Authority square-spiral red emblem (14/16/36 photos!)
  function drawHAEmblem(g,cx,cy,r){
    g.strokeStyle="#b8292f";g.lineWidth=Math.max(2,r*0.22);
    g.strokeRect(cx-r*0.72,cy-r*0.72,r*1.44,r*1.44);
    g.strokeRect(cx-r*0.36,cy-r*0.36,r*0.72,r*0.72);
    g.fillStyle="#b8292f";
    for(const [dx,dy] of [[0,-r*0.92],[0,r*0.92],[-r*0.92,0],[r*0.92,0]]){
      g.fillRect(cx+dx-r*0.16,cy+dy-r*0.16,r*0.32,r*0.32);
    }
  }

  // 4A. Octagonal Pavilion Street Fascia: "場 商 山 南" (right-to-left serif + red HA emblem, 14/16/25/38 photos!)
  placeSign(base,5.1,0.82,PAV_X,3.31,PAV_Z+6.34,0,(g,W,H)=>{
    g.textAlign="center";g.textBaseline="middle";
    g.fillStyle="#222524";
    g.font=`700 ${Math.round(H*0.58)}px "Noto Serif TC", "Songti TC", serif`;
    g.fillText("場   商   山   南",W*0.43,H*0.54);
    drawHAEmblem(g,W*0.86,H*0.52,H*0.32);
  },true);

  // 4B. West Podium Dark-Tiled Entrance Canopy Plaque: brushed steel + red calligraphy "南山商場" (15_shopping_1.jpg!)
  box(base,railSilver,CANOPY_X,7.50,CANOPY_Z+0.36,2.85,0.78,0.12);
  placeSign(base,2.72,0.68,CANOPY_X,7.50,CANOPY_Z+0.44,0,(g,W,H)=>{
    const grd=g.createLinearGradient(0,0,W,H);
    grd.addColorStop(0,"#bcc2be");grd.addColorStop(0.5,"#dce1dd");grd.addColorStop(1,"#a5aca8");
    g.fillStyle=grd;g.fillRect(0,0,W,H);
    g.strokeStyle="#4d5450";g.lineWidth=6;g.strokeRect(4,4,W-8,H-8);
    g.fillStyle="#b82022";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.64)}px "Kaiti TC", "Noto Serif TC", serif`;
    g.fillText("南 山 商 場",W*0.5,H*0.54);
  });
  // SW Footbridge Dogleg Stair Portal Plaque: "南山商場" aligned to diagonal stair axis (14_shopping_blue.jpg & 38_commercial.jpg)
  {
    const sa=Math.atan2(193.2-200.8,14.5-10.5); // edge rotation along stair [10.5,193.2]->[14.5,200.8]
    placeSign(base,2.4,0.52,14.5+0.28*Math.cos(sa),2.85,200.8-0.28*Math.sin(sa),sa+pi*0.5,(g,W,H)=>{
      g.fillStyle="#c9c2b2";g.fillRect(0,0,W,H);
      g.fillStyle="#35312c";g.textAlign="center";g.textBaseline="middle";
      g.font=`700 ${Math.round(H*0.66)}px "PingFang TC", sans-serif`;
      g.fillText("南山商場",W*0.5,H*0.54);
    });
  }

  // 4C. Verified Estate Address Plaque on twin stainless steel posts: "南山邨 Nam Shan Estate / 大坑東道 Tai Hang Tung Road 111" (22_address.jpg!)
  const ADDR_X=38.5,ADDR_Z=172.0;
  tube(base,railSilver,ADDR_X-0.45,0.85,ADDR_Z,0.04,1.7,0.04,8);
  tube(base,railSilver,ADDR_X+0.45,0.85,ADDR_Z,0.04,1.7,0.04,8);
  box(base,railSilver,ADDR_X,1.55,ADDR_Z,1.35,0.92,0.05);
  placeSign(base,1.30,0.88,ADDR_X,1.55,ADDR_Z+0.035,0,(g,W,H)=>{
    g.fillStyle="#d8dedc";g.fillRect(0,0,W,H);
    g.fillStyle="#1d2221";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.18)}px "Noto Serif TC", serif`;
    g.fillText("南  山  邨",W*0.5,H*0.16);
    g.font=`600 ${Math.round(H*0.14)}px sans-serif`;
    g.fillText("Nam Shan Estate",W*0.5,H*0.35);
    g.font=`700 ${Math.round(H*0.17)}px "Noto Serif TC", serif`;
    g.fillText("大  坑  東  道",W*0.5,H*0.55);
    g.font=`600 ${Math.round(H*0.13)}px sans-serif`;
    g.fillText("Tai Hang Tung Road",W*0.5,H*0.73);
    g.font=`700 ${Math.round(H*0.18)}px serif`;
    g.fillText("111",W*0.5,H*0.90);
  });

  // 4D. Verified Famous Shop & Stall Signs (100% photo / OSM verified — ZERO invented generic names!)
  // 品香樓 Ban Heung Lau (20_banheunglau.jpg + OSM node/4417156920 at (12.4, 121.3))
  box(base,darkMetal,12.4,7.42,121.02,4.4,0.82,0.12);
  placeSign(base,4.3,0.74,12.4,7.42,121.10,0,(g,W,H)=>{
    const grd=g.createLinearGradient(0,0,W,0);
    grd.addColorStop(0,"#5b472b");grd.addColorStop(0.5,"#886d42");grd.addColorStop(1,"#5b472b");
    g.fillStyle=grd;g.fillRect(0,0,W,H);
    g.fillStyle="#fff6e0";g.textAlign="left";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.64)}px "Kaiti TC", "Noto Serif TC", serif`;
    g.fillText("品 香 樓",W*0.08,H*0.54);
    g.font=`italic 600 ${Math.round(H*0.36)}px Georgia, serif`;
    g.fillText("Ban Heung Lau",W*0.54,H*0.55);
  });

  // 海星快餐店 (OSM node/4417156922 at (-32.8, 121.6))
  placeSign(base,3.6,0.62,-32.8,7.42,121.08,0,(g,W,H)=>{
    g.fillStyle="#f4f0e4";g.fillRect(0,0,W,H);
    g.strokeStyle="#c0362c";g.lineWidth=8;g.strokeRect(4,4,W-8,H-8);
    g.fillStyle="#c0362c";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.64)}px "PingFang TC", sans-serif`;
    g.fillText("海星快餐店",W*0.5,H*0.54);
  });

  // OK便利店 Circle K (OSM node/4417156923 at (-40.0, 122.0))
  placeSign(base,3.4,0.62,-40.0,7.42,121.08,0,(g,W,H)=>{
    g.fillStyle="#cc292b";g.fillRect(0,0,W,H);
    g.fillStyle="#ffffff";g.textAlign="center";g.textBaseline="middle";
    g.font=`800 ${Math.round(H*0.62)}px "PingFang TC", sans-serif`;
    g.fillText("OK 便利店",W*0.5,H*0.54);
  });

  // 南山白汁冰 CCC9 (34_daipaidong_2.jpg — west face of Dai Pai Dong pavilion!)
  placeSign(base,2.1,0.52,-46.18,7.72,141.0,-pi*0.5,(g,W,H)=>{
    g.fillStyle="#1f2120";g.fillRect(0,0,W,H);
    g.fillStyle="#f0e4b4";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.58)}px "PingFang TC", sans-serif`;
    g.fillText("南山白汁冰",W*0.5,H*0.50);
  });

  // 林勤記大藥行 (OSM node/4417156924) & 759阿信屋 (OSM node/6063296155) on Nam Lok East street arcade (X=44.65)
  placeSign(base,3.8,0.64,44.72,3.82,145.0,pi*0.5,(g,W,H)=>{
    g.fillStyle="#1e5c45";g.fillRect(0,0,W,H);
    g.fillStyle="#f7e896";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.60)}px "PingFang TC", sans-serif`;
    g.fillText("林勤記大藥行",W*0.5,H*0.54);
  });
  placeSign(base,3.4,0.64,44.72,3.82,96.4,pi*0.5,(g,W,H)=>{
    g.fillStyle="#1b2b52";g.fillRect(0,0,W,H);
    g.fillStyle="#f5cb36";g.textAlign="center";g.textBaseline="middle";
    g.font=`800 ${Math.round(H*0.60)}px "PingFang TC", sans-serif`;
    g.fillText("759 阿信屋",W*0.5,H*0.54);
  });

  // 房屋署南山邨辦事處 HOUSING DEPARTMENT NAM SHAN ESTATE OFFICE (36_office.jpg, Nam Lok House east concourse)
  placeSign(base,4.6,0.76,44.72,3.82,118.0,pi*0.5,(g,W,H)=>{
    g.fillStyle="#c8ccc8";g.fillRect(0,0,W,H);
    drawHAEmblem(g,W*0.09,H*0.50,H*0.36);
    g.fillStyle="#1e2220";g.textAlign="left";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.36)}px "PingFang TC", sans-serif`;
    g.fillText("房屋署南山邨辦事處",W*0.18,H*0.34);
    g.font=`600 ${Math.round(H*0.21)}px sans-serif`;
    g.fillText("HOUSING DEPARTMENT NAM SHAN ESTATE OFFICE",W*0.18,H*0.72);
  });

  // 南山長者健康中心 & 南山家庭醫學診所 (OSM nodes at Nam Yiu House east ground level)
  placeSign(base,4.2,0.58,-42.08,7.75,-27.1,pi*0.5,(g,W,H)=>{
    g.fillStyle="#edf2ee";g.fillRect(0,0,W,H);
    g.fillStyle="#1e5942";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.54)}px "PingFang TC", sans-serif`;
    g.fillText("南山長者健康中心",W*0.5,H*0.54);
  });
  placeSign(base,4.2,0.58,-42.08,7.75,16.6,pi*0.5,(g,W,H)=>{
    g.fillStyle="#edf2ee";g.fillRect(0,0,W,H);
    g.fillStyle="#1e4970";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 ${Math.round(H*0.54)}px "PingFang TC", sans-serif`;
    g.fillText("南山家庭醫學診所",W*0.5,H*0.54);
  });

  // 4E. Verified Housing Authority Block Name Signage on ALL 8 Residential Blocks (11_estate_2024_4.jpg & 13_nam_ming.jpg!)
  // Authentic style: vertical Chinese characters above horizontal English block name painted cleanly on lower gable walls!
  const BLOCK_SIGNS=[
    ["南樂樓","Nam Lok House",  39.0, 9.2, 93.42, pi],
    ["南樂樓","Nam Lok House", -12.52,9.2, 161.9,-pi*0.5],
    ["南豐樓","Nam Fung House", 33.42,9.2, 112.2, pi*0.5],
    ["南安樓","Nam On House",   35.4, 7.6, 78.02, 0],     // Exact position on south gable of Nam On House (11_estate_2024_4.jpg!)
    ["南堯樓","Nam Yiu House", -50.2, 11.2,77.92, 0],
    ["南偉樓","Nam Wai House",  20.02,8.4, -76.0, pi*0.5],
    ["南逸樓","Nam Yat House",  14.5, 11.2,-112.1,0],
    ["南泰樓","Nam Tai House",  44.5, 7.6, -24.68,0],
    ["南明樓","NAM MING HOUSE", 60.6, 7.6,-119.18,0]      // Exact position on south gable of Nam Ming House (13_nam_ming.jpg!)
  ];
  for(const [zh,en,sx,sy,sz,sr] of BLOCK_SIGNS){
    placeSign(body,3.8,4.2,sx,sy,sz,sr,(g,W,H)=>{
      g.fillStyle="#1c2220";g.textAlign="center";g.textBaseline="middle";
      g.font=`700 ${Math.round(H*0.18)}px "Noto Serif TC", "Songti TC", serif`;
      [...zh].forEach((ch,idx)=>g.fillText(ch,W*0.5,H*(0.18+idx*0.21)));
      g.font=`700 ${Math.round(H*0.095)}px sans-serif`;
      g.fillText(en,W*0.5,H*0.86);
    },true);
  }

  return {
    setNight(isNight){
      for(const pl of nightPointLights) pl.intensity=isNight?24.0:0.0;
    }
  };
};
