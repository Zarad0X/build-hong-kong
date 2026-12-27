// Lai Tak Tsuen (勵德邨), close-tier orchestrator:
// Mounts all 6 Blender 5.2.6 sculpted assets identically in mapExterior & viewer,
// builds the authentic white steel I-beam & transparent sky-reflective glass skylight canopy
// above the slim undulating wooden pergola slats, constructs genuine 4.2 m recessed shop & lobby
// interiors with ONLY 100% verbatim photo-verified signage (14/15/16/17/18/22.jpg),
// and coordinates lived-in facades (close/facades.js) and podium/street/props (close/site.js).
window.laiTakTsuenDetails=(kit,ctx,detail)=>{
  const {T,hk,pi,box,tube,body,base,roof}=kit;
  const {
    Y,CYLINDERS,plazaPierXs,pieBalconySlots,m,skyEnv
  }=ctx;

  function makeSignMesh(grp,w,h,paint,x,y,z,ry=0,rx=0,emissive=0.0,tW=512,tH=192,transparent=false,matExtra={}){
    const tex=hk.canvas(tW,tH,paint);
    tex.anisotropy=8;
    const sm=new T.MeshStandardMaterial({
      map:tex,roughness:0.38,metalness:0.08,
      transparent,alphaTest:transparent?0.10:0,
      emissive:emissive>0?new T.Color(0xffffff):new T.Color(0x000000),
      emissiveMap:emissive>0?tex:null,
      emissiveIntensity:emissive,
      ...matExtra
    });
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),sm);
    mesh.position.set(x,y,z);
    mesh.rotation.set(rx,ry,0);
    mesh.castShadow=false;mesh.receiveShadow=true;
    grp.add(mesh);
    return {mesh,mat:sm};
  }

  // =========================================================================
  // 1. ALL 6 BLENDER 5.2.6 SCULPTED ASSETS (mounted identically in mapExterior & viewer!)
  // =========================================================================
  const dummy=new T.Object3D();

  // (1) lttCylinderCrown × 4: Open-sky 72-fin pale concrete comb crown & inner oculus curb (04.jpg, 02.jpg, 22.jpg!)
  const crownGeo=window.lttCylinderCrown(T);
  const crownMesh=new T.InstancedMesh(crownGeo,m.crownPale,CYLINDERS.length);
  CYLINDERS.forEach((c,i)=>{
    dummy.position.set(c.cx,Y.cylRoof,c.cz);
    dummy.rotation.set(0,c.bridgeAng,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    crownMesh.setMatrixAt(i,dummy.matrix);
  });
  crownMesh.computeBoundingBox();crownMesh.computeBoundingSphere();
  roof.add(crownMesh);

  // (2) lttAtriumRing × 100 (25 upper floors × 4 cylinders, smooth 44-seg ring + projecting square fire-riser block!)
  const ringGeo=window.lttAtriumRing(T);
  const ringCount=CYLINDERS.length*Y.nAtrium;
  const ringMesh=new T.InstancedMesh(ringGeo,m.atriumCream,ringCount);
  let rIdx=0;
  for(const c of CYLINDERS){
    for(let f=0;f<Y.nAtrium;f++){
      const fy=Y.atriumStart+f*Y.flAtrium;
      dummy.position.set(c.cx,fy,c.cz);
      dummy.rotation.set(0,c.bridgeAng,0);
      dummy.scale.set(1,1,1);
      dummy.updateMatrix();
      ringMesh.setMatrixAt(rIdx++,dummy.matrix);
    }
  }
  ringMesh.computeBoundingBox();ringMesh.computeBoundingSphere();
  body.add(ringMesh);

  // (3) lttPieBalcony × 1,536 (16 narrow exterior bays × 24 floors × 4 cylinders, independent per-column colors!)
  const balGeo=window.lttPieBalcony(T);
  const balBuckets=[[],[],[]];
  for(const sl of pieBalconySlots)balBuckets[sl.colIdx].push(sl);
  const balMats=[m.slateBlue,m.cylOlive,m.pinkSoft];
  for(let b=0;b<3;b++){
    const list=balBuckets[b];
    if(!list.length)continue;
    const im=new T.InstancedMesh(balGeo,balMats[b],list.length);
    list.forEach((sl,i)=>{
      dummy.position.set(sl.cx,sl.y,sl.cz);
      dummy.rotation.set(0,sl.ang,0);
      dummy.scale.set(1,1,1);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.computeBoundingBox();im.computeBoundingSphere();
    body.add(im);
  }

  // (4) lttPlazaPergola × 31: Slim dense suspended undulating wooden wave slats hanging BELOW white steel skylight!
  const pergGeo=window.lttPlazaPergola(T);
  const pergCount=plazaPierXs.length-2;
  const pergMesh=new T.InstancedMesh(pergGeo,m.pergolaWood,pergCount);
  for(let i=0;i<pergCount;i++){
    const px=(plazaPierXs[i]+plazaPierXs[i+1])*0.5;
    dummy.position.set(px,9.76,23.60);
    dummy.rotation.set(0,0,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    pergMesh.setMatrixAt(i,dummy.matrix);
  }
  pergMesh.computeBoundingBox();pergMesh.computeBoundingSphere();
  base.add(pergMesh);

  // WHITE STEEL I-BEAM OUTRIGGERS, MINT BRACKETS, TRUSS PURLINS & TRANSPARENT GLASS SKYLIGHT CANOPY (11/13/23.jpg!)
  for(const px of plazaPierXs){
    // Mint-green steel pier head saddle bracket & vertical collar (11.jpg, 13.jpg!)
    box(base,m.waveMint,px,10.04,23.60,0.28,0.28,0.88);
    // White painted steel cantilevered I-beam outrigger running from shop fascia (z=17.5) past pier to z=24.65!
    box(base,m.steelWhite,px,10.22,21.08,0.10,0.26,7.15);  // I-beam web
    box(base,m.steelWhite,px,10.36,21.08,0.24,0.045,7.15); // top flange
    box(base,m.steelWhite,px,10.08,21.08,0.22,0.045,7.15); // bottom flange
    // Slim stainless suspension rods connecting the white I-beam down to the wavy wooden ceiling slats (13.jpg!)
    box(base,m.chromeSteel,px,9.84,19.4,0.03,0.52,0.03);
    box(base,m.chromeSteel,px,9.84,22.2,0.03,0.52,0.03);
    // Glowing vertical white cylindrical wall sconce on inner face of EVERY pier (13.jpg!)
    box(base,m.brightWhiteGlow,px,7.72,23.22,0.18,0.38,0.12);
    box(base,m.darkMetal,px,7.94,23.22,0.20,0.05,0.14);
    box(base,m.darkMetal,px,7.50,23.22,0.20,0.05,0.14);
  }
  // Longitudinal white steel truss purlins & outer skylight fascia channels (x = -9.5..158.0)
  for(const pz of [17.7,19.6,21.5,23.6,24.6]){
    box(base,m.steelWhite,74.2,10.30,pz,168.0,0.16,0.12);
  }
  // Continuous sky-reflective TRANSPARENT GLASS SKYLIGHT CANOPY spanning the full 168 m promenade (11/13/23.jpg!)
  const skyCanopy=new T.Mesh(new T.PlaneGeometry(168.0,7.10),m.skylightGlass);
  skyCanopy.position.set(74.2,10.42,21.12);
  skyCanopy.rotation.x=-pi/2+0.025;
  base.add(skyCanopy);
  // Crisp intermediate aluminum skylight glazing mullions between I-beams
  for(let mx=-9.0;mx<=157.5;mx+=2.6){
    box(base,m.steelWhite,mx,10.43,21.12,0.06,0.05,7.10);
  }
  // Recessed cylindrical soffit downlights running cleanly along the wooden wave ceiling (13.jpg!)
  for(let dx=-6.4;dx<=155.0;dx+=5.2){
    tube(base,m.darkMetal,dx,9.32,20.3,0.09,0.14,0.09,8);
    tube(base,m.brightWhiteGlow,dx,9.24,20.3,0.075,0.03,0.075,8);
  }

  // (5) lttWaveBalustrade: Mint-green swooping curved-wave railings along promenade, mid-promenade downward stairs & south stairs!
  const waveGeo=window.lttWaveBalustrade(T);
  const waveSlots=[];
  for(let wx=-7.2;wx<=154.5;wx+=4.72){
    // Leave clean openings at mid-promenade downward staircase (x=37.0..46.6 -> 13.jpg!) & south stair landing (x=99.5)
    if((wx>35.2&&wx<48.2)||Math.abs(wx-99.5)<2.6)continue;
    waveSlots.push({x:wx,y:5.46,z:23.96,ry:0,rz:0,sx:1});
  }
  // Mid-promenade downward staircase protective railings around stairwell opening (13.jpg!)
  const stairSlope=Math.atan2(4.02,8.20); // +0.4557 rad ascending toward +X matching downward stair steps!
  waveSlots.push({x:41.8,y:5.46,z:21.32,ry:0,rz:0,sx:2.05});   // inner balustrade along promenade walk edge
  waveSlots.push({x:37.0,y:5.46,z:22.64,ry:pi/2,rz:0,sx:0.56});// west stairhead return guard
  waveSlots.push({x:47.3,y:5.86,z:23.74,ry:0,rz:0,sx:0.42,sy:0.78}); // upper stairhead left return connecting into promenade rail
  waveSlots.push({x:42.0,y:3.84,z:23.74,ry:0,rz:stairSlope,sx:1.96,sy:0.80});// sloped left road-facing wave railing atop cheek wall (13.jpg!)
  waveSlots.push({x:42.0,y:3.36,z:21.46,ry:0,rz:stairSlope,sx:1.96,sy:0.96});// sloped right inner downward stair wave railing (13.jpg!)
  // South diagonal street stairway balustrade
  waveSlots.push({x:92.0+3.7,y:3.25,z:25.06,ry:0,rz:0.48,sx:1.72});
  const waveMesh=new T.InstancedMesh(waveGeo,m.waveMint,waveSlots.length);
  waveSlots.forEach((ws,i)=>{
    dummy.position.set(ws.x,ws.y,ws.z);
    dummy.rotation.set(0,ws.ry,ws.rz);
    dummy.scale.set(ws.sx,ws.sy??1,1);
    dummy.updateMatrix();
    waveMesh.setMatrixAt(i,dummy.matrix);
  });
  waveMesh.computeBoundingBox();waveMesh.computeBoundingSphere();
  base.add(waveMesh);
  // Tubular brushed-stainless handrails mounted cleanly along the sloped mid-promenade downward staircase (13.jpg!)
  box(base,m.chromeSteel,41.8,6.56,21.32,9.5,0.045,0.045);
  for(const [hz,hy] of [[21.56,4.28],[23.56,4.38]]){
    const hr=new T.Mesh(new T.BoxGeometry(9.35,0.045,0.045),m.chromeSteel);
    hr.position.set(42.0,hy,hz);hr.rotation.z=stairSlope;
    base.add(hr);
  }

  // (6) lttEstateEmblem × 2: Clean crisp 3D HKHS 'H' relief over crimson disc ONLY at photo-verified locations!
  //   - Tsuen Wing Lau NNW gable wall (22.jpg, 2010-07-01 — scaled accurately smaller!)
  //   - Lai Tak Tsuen Estate Office lintel (15.jpg, 2014-10-14 — clean flush cream 'H' on solid crimson disc, ZERO grey ring!)
  const embGeo=window.lttEstateEmblem(T);
  const embSlots=[
    {x:-12.06,y:60.2,z:1.8,  ry:-pi/2,s:1.88},
    {x:59.05, y:8.48,z:17.83,ry:0,    s:0.35}
  ];
  const discGeo=new T.CircleGeometry(0.95,32);
  const embMesh=new T.InstancedMesh(embGeo,m.warmCream,embSlots.length);
  embSlots.forEach((es,i)=>{
    const disc=new T.Mesh(discGeo,m.hkhsRed);
    disc.position.set(es.x,es.y,es.z);
    disc.rotation.set(0,es.ry,0);
    disc.scale.setScalar(es.s);
    base.add(disc);
    const nOff=0.02*es.s;
    dummy.position.set(es.x+Math.sin(es.ry)*nOff,es.y,es.z+Math.cos(es.ry)*nOff);
    dummy.rotation.set(0,es.ry,0);
    dummy.scale.set(es.s,es.s,es.s);
    dummy.updateMatrix();
    embMesh.setMatrixAt(i,dummy.matrix);
  });
  embMesh.computeBoundingBox();embMesh.computeBoundingSphere();
  base.add(embMesh);

  // =========================================================================
  // 2. 4.2 m DEEP RECESSED SHOPFRONTS, LOBBIES & 100% VERBATIM PHOTO-VERIFIED SIGNAGE
  // =========================================================================
  // TW_POD_POLY front is recessed to z = 13.4 m, giving genuine 4.2 m open 3D depth for ALL shops & lobbies!
  box(base,m.warmCream,73.5,8.46,15.50,166.0,0.16,4.25);       // recessed shop interior ceiling
  box(base,m.promenadePaving,73.5,5.48,15.50,166.0,0.12,4.25); // recessed shop interior floor
  box(base,m.shopGlow,73.5,6.98,13.52,165.0,2.96,0.12);        // warm lit interior back wall

  // Vibrant colorful abstract retail shelf / cafe interior mural texture (for populated neighboring shops & Wellcome aisles!)
  const retailShelfTex=hk.canvas(512,256,(g,W,H)=>{
    const q=hk.rng(161616);
    g.fillStyle="#f2efe6";g.fillRect(0,0,W,H);
    const itemCols=["#d4382c","#e8a428","#2c74a8","#34884a","#f2e8d4","#c45a28","#7c4892","#e66858","#4aa092","#d8c448"];
    // 5 horizontal retail shelving tiers packed with colorful grocery boxes, bottles & price strips!
    for(let row=0;row<5;row++){
      const y=22+row*46;
      g.fillStyle="#c8c2b6";g.fillRect(0,y+34,W,6);
      g.fillStyle="#b82428";g.fillRect(0,y+38,W,3); // red shelf price rail!
      let x=6;
      while(x<W-10){
        const bw=10+Math.floor(q()*18),bh=16+Math.floor(q()*16);
        g.fillStyle=itemCols[Math.floor(q()*itemCols.length)];
        g.fillRect(x,y+34-bh,bw-2,bh);
        g.fillStyle="rgba(255,255,255,0.28)";
        g.fillRect(x+2,y+36-bh,bw-6,4);
        x+=bw;
      }
    }
    // Vertical bay dividers & bright overhead fluorescent light band
    g.fillStyle="#e2ded4";
    for(let x=0;x<=W;x+=128)g.fillRect(x-3,0,6,H);
    g.fillStyle="#ffffff";g.fillRect(0,0,W,16);
  });
  retailShelfTex.wrapS=retailShelfTex.wrapT=T.RepeatWrapping;
  retailShelfTex.anisotropy=8;
  const retailShelfMat=new T.MeshStandardMaterial({
    map:retailShelfTex,roughness:0.55,metalness:0.04,
    emissive:new T.Color(0xfff4e0),emissiveMap:retailShelfTex,emissiveIntensity:0.52
  });

  // Partition piers carefully aligned around ALL 5 verified entrance/shop bays (ZERO piers blocking doorways or coplanar flicker!)
  const pierXs=[-8.0,1.0,10.5,18.5,27.5,36.5,45.4,53.6,57.4,66.4,75.5,85.0,94.2,123.5,133.5,143.5,153.5];
  for(let i=0;i<pierXs.length;i++){
    const sx=pierXs[i];
    box(base,m.plazaTile,sx,6.94,15.54,0.48,2.80,3.72);
    if(i<pierXs.length-1){
      const nextX=pierXs[i+1],midX=(sx+nextX)*0.5,bw=nextX-sx-0.48;
      // Double overhead interior fluorescent ceiling light strips inside EVERY recessed bay!
      box(base,m.brightWhiteGlow,midX,8.34,16.40,Math.min(bw-0.8,6.2),0.06,0.24);
      box(base,m.brightWhiteGlow,midX,8.34,14.60,Math.min(bw-0.8,6.2),0.06,0.24);

      const isRest=(Math.abs(midX-14.5)<3.5);
      const isLobby=(Math.abs(midX-49.5)<3.5);
      const isPlaque=(Math.abs(midX-55.5)<2.0);
      const isEO=(Math.abs(midX-61.9)<3.5);
      const isWellcome=(Math.abs(midX-108.8)<15);
      const isSpecial=isRest||isLobby||isPlaque||isEO||isWellcome;

      if(!isSpecial){
        if(i%4===1){
          // Closed metal rolling shutter bay for off-hours estate shops
          box(base,m.shutterMat,midX,6.98,17.50,bw-0.08,2.85,0.08);
        } else {
          // Clear sky-reflective glazed shopfront + POPULATED interior shelves, warm counter & cafe tables/chairs (eye-near!)
          box(base,m.shopGlass,midX,6.98,17.56,bw-0.08,2.95,0.03);
          box(base,m.chromeSteel,midX,5.58,17.58,bw,0.12,0.10);
          box(base,m.chromeSteel,midX-bw*0.22,6.98,17.58,0.06,2.90,0.08);
          box(base,m.chromeSteel,midX+bw*0.22,6.98,17.58,0.06,2.90,0.08);
          // Stocked colorful display shelf wall along rear of shop (z = 13.8 m)
          const shMesh=new T.Mesh(new T.PlaneGeometry(bw-0.6,2.35),retailShelfMat);
          shMesh.position.set(midX,6.82,13.78);
          base.add(shMesh);
          // Service counter + tabletop display + 2 round dining tables with stools inside shop!
          box(base,m.woodBench,midX-bw*0.18,6.04,15.20,bw*0.42,0.96,0.58);
          box(base,m.warmCream,midX-bw*0.18,6.54,15.20,bw*0.44,0.06,0.64);
          for(const tx of [midX+bw*0.16,midX+bw*0.32]){
            tube(base,m.chromeSteel,tx,5.88,16.25,0.04,0.72,0.04,8);
            tube(base,m.warmCream,tx,6.26,16.25,0.42,0.05,0.42,10);
            box(base,m.woodBench,tx-0.46,5.76,16.25,0.28,0.46,0.28);
            box(base,m.woodBench,tx+0.46,5.76,16.25,0.28,0.46,0.28);
          }
        }
      }
    }
  }
  // Clean overhead continuous fascia bulkhead cleanly below the 9.76 m pergola slats
  box(base,m.warmCream,73.5,8.76,17.64,166.5,0.68,0.34);

  const nightSignMats=[];

  // (A) Permanent vertical dark-maroon "勵德邨" gable sign on Tsuen Wing Lau NNW end wall (22.jpg, 2010-07-01!)
  // Accurately scaled smaller & deeper muted maroon matching 22.jpg!
  makeSignMesh(body,3.5,10.6,(g,w,h)=>{
    g.clearRect(0,0,w,h);
    g.fillStyle="#782428";g.textAlign="center";g.textBaseline="middle";
    g.font="900 156px 'Noto Sans CJK TC','PingFang HK',sans-serif";
    g.fillText("勵",w/2,h*0.19);
    g.fillText("德",w/2,h*0.50);
    g.fillText("邨",w/2,h*0.81);
  },-12.06,51.2,1.8,-pi/2,0,0.0,256,768,true);

  // (B) "邨榮樓 TSUEN WING LAU" glazed reflective stainless-grid lobby entrance & bright elevator foyer (14.jpg!)
  // Warm-beige fascia flush BETWEEN the two vertical-tiled entrance piers (x = 46.0..53.0 -> ZERO pier overlap!)
  makeSignMesh(base,6.95,0.82,(g,w,h)=>{
    const gr=g.createLinearGradient(0,0,0,h);
    gr.addColorStop(0,"#cabba0");gr.addColorStop(0.5,"#d8cbb2");gr.addColorStop(1,"#bfb094");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.fillStyle="#1c1f22";g.textAlign="center";g.textBaseline="middle";
    g.font="700 56px 'Noto Sans CJK TC','PingFang HK',sans-serif";
    g.fillText("邨 榮 樓  TSUEN WING LAU",w/2,h/2+2);
  },49.5,8.64,17.81,0,0,0.12,768,120);
  // 4 black cylindrical soffit downlights with bright glowing white bottom lenses (14.jpg!)
  for(const dx of [-3.1,-1.05,1.05,3.1]){
    tube(base,m.darkMetal,49.5+dx,8.14,17.42,0.085,0.24,0.085,10);
    tube(base,m.brightWhiteGlow,49.5+dx,8.01,17.42,0.072,0.03,0.072,10);
  }
  // Vertical-tiled flanking entrance piers with glowing capsule wall sconces & brushed-steel keypad intercom panels (14.jpg!)
  for(const dx of [-3.85,3.85]){
    box(base,m.plazaTile,49.5+dx,6.88,17.46,0.72,2.88,0.78);
    // Glowing white vertical wall sconce
    box(base,m.brightWhiteGlow,49.5+dx,7.12,17.89,0.16,0.44,0.10);
    // Embedded brushed-stainless security keypad / intercom panel with glowing red LED keypad (14.jpg!)
    box(base,m.chromeSteel,49.5+dx,6.42,17.88,0.28,0.68,0.05);
    box(base,m.hkhsRed,49.5+dx,6.32,17.91,0.14,0.18,0.02);
    box(base,m.innerDark,49.5+dx,6.56,17.91,0.16,0.14,0.02);
  }
  // Highly reflective brushed-stainless geometric-gridded transparent glass double doors + curved chrome D-handles (14.jpg!)
  box(base,m.shopGlass,49.5,6.82,17.46,7.0,2.76,0.03);
  for(const dx of [-3.42,-2.28,-1.18,-0.04,0.04,1.18,2.28,3.42]){
    box(base,m.chromeSteel,49.5+dx,6.82,17.48,0.075,2.76,0.09);
  }
  for(const dy of [5.56,6.12,7.38,7.62,7.86,8.12]){
    box(base,m.chromeSteel,49.5,dy,17.48,7.0,0.06,0.08);
  }
  // Curved brushed-chrome vertical D-pull handles on the central double doors!
  for(const hx of [-0.22,0.22,-2.10,2.10]){
    tube(base,m.chromeSteel,49.5+hx,6.48,17.58,0.024,0.62,0.024,8);
    box(base,m.chromeSteel,49.5+hx,6.76,17.53,0.03,0.03,0.10);
    box(base,m.chromeSteel,49.5+hx,6.20,17.53,0.03,0.03,0.10);
  }
  // Brightly lit 4.2 m deep elevator foyer interior visible straight through the clear glass doors (14.jpg!)
  box(base,m.brightWhiteGlow,49.5,8.32,15.60,6.6,0.08,3.2);  // bright luminous foyer ceiling
  box(base,m.warmCream,49.5,6.92,13.68,6.8,2.88,0.14);       // warm lit rear lift-lobby wall
  // Twin brushed stainless elevator door bays + glowing floor indicator + terracotta accent dado inside lobby!
  for(const lx of [47.7,51.3]){
    box(base,m.chromeSteel,lx,6.68,13.80,1.42,2.24,0.10);
    box(base,m.darkMetal,lx,6.68,13.86,0.04,2.22,0.04);      // elevator center seam
    box(base,m.brightWhiteGlow,lx,7.96,13.82,0.42,0.12,0.06);
  }
  box(base,m.hkhsRed,49.5,6.18,13.82,1.65,1.25,0.08);        // signature red lobby accent panel (14.jpg!)
  box(base,m.brickCurb,49.5,5.78,15.35,0.52,0.52,0.52);      // potted foyer plant visible inside lobby (14.jpg!)

  // (C) "勵德邨辦事處 LAI TAK TSUEN ESTATE OFFICE" stainless-framed sign, bright office, noticeboard & hedge planter (15.jpg!)
  const eoSign=makeSignMesh(base,7.5,0.96,(g,w,h)=>{
    const gr=g.createLinearGradient(0,0,w,0);
    gr.addColorStop(0,"#d6cab0");gr.addColorStop(0.5,"#ece3ce");gr.addColorStop(1,"#d6cab0");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.fillStyle="#5a2422";g.textAlign="center";g.textBaseline="middle";
    g.font="700 56px 'Noto Serif CJK TC','Noto Sans CJK TC',serif";
    g.fillText("勵 德 邨 辦 事 處",w*0.58,h*0.36);
    g.font="600 31px Georgia,serif";
    g.fillText("LAI TAK TSUEN ESTATE OFFICE",w*0.58,h*0.76);
  },62.1,8.48,17.81,0,0,0.28,768,144);
  nightSignMats.push(eoSign.mat);
  // Crisp brushed stainless steel 4-sided perimeter bezel frame wrapping the Estate Office fascia (15.jpg!)
  box(base,m.chromeSteel,62.1,9.00,17.83,7.72,0.09,0.12);
  box(base,m.chromeSteel,62.1,7.96,17.83,7.72,0.09,0.12);
  box(base,m.chromeSteel,58.28,8.48,17.83,0.10,1.08,0.12);
  box(base,m.chromeSteel,65.92,8.48,17.83,0.10,1.08,0.12);
  // Left half-shutter + gleaming brushed-stainless security grille bars revealing BRIGHT office ceiling behind (15.jpg!)
  box(base,m.shutterMat,60.35,6.22,17.52,3.4,1.38,0.08);
  for(const dy of [7.02,7.24,7.46,7.68,7.90])box(base,m.chromeSteel,60.35,dy,17.54,3.4,0.032,0.05);
  for(const dx of [59.1,60.35,61.6])box(base,m.chromeSteel,dx,7.46,17.54,0.032,1.05,0.05);
  // Brightly lit fluorescent office ceiling & interior desks visible behind left grille & right glass doors!
  box(base,m.brightWhiteGlow,62.1,8.32,15.65,7.4,0.08,3.6);
  box(base,m.warmCream,60.4,6.45,14.2,3.2,1.6,0.9); // office desk & partition inside
  // Right frameless reflective glass double doors + tall brushed-chrome vertical pull handles (15.jpg!)
  box(base,m.shopGlass,64.1,6.78,17.54,3.3,2.52,0.03);
  box(base,m.chromeSteel,62.30,6.88,17.56,0.10,2.78,0.10);
  box(base,m.chromeSteel,65.85,6.88,17.56,0.10,2.78,0.10);
  box(base,m.chromeSteel,64.08,6.78,17.56,0.035,2.50,0.04); // center door seam
  for(const hx of [63.84,64.32]){
    tube(base,m.chromeSteel,hx,6.52,17.64,0.022,0.92,0.022,8);
    box(base,m.chromeSteel,hx,6.92,17.59,0.03,0.03,0.10);
    box(base,m.chromeSteel,hx,6.12,17.59,0.03,0.03,0.10);
  }
  // Crimson carpet runner + wood-framed glazed noticeboard packed with crisp multi-colored notices (15.jpg!)
  box(base,m.hkhsRed,64.1,5.55,15.80,2.4,0.03,3.4);
  makeSignMesh(base,1.65,1.25,(g,w,h)=>{
    g.fillStyle="#6c482c";g.fillRect(0,0,w,h);
    g.fillStyle="#d8d4c8";g.fillRect(18,18,w-36,h-36);
    const q=hk.rng(1515);
    const pCols=["#ffffff","#fff4d2","#dceeff","#ffe4e4","#e6f4dc","#f8f0ff"];
    // Two rows of pinned printed estate notices & newsletters (abstract text bars, zero invented words!)
    for(let r=0;r<2;r++){
      for(let c=0;c<4;c++){
        const px=30+c*112,py=30+r*148,pw=96,ph=132;
        g.fillStyle=pCols[(r*4+c)%pCols.length];g.fillRect(px,py,pw,ph);
        g.strokeStyle="rgba(40,40,40,0.28)";g.lineWidth=2;g.strokeRect(px,py,pw,ph);
        g.fillStyle=c%2===0?"#b8302c":"#265888";g.fillRect(px+8,py+10,pw-16,14);
        g.fillStyle="rgba(40,44,48,0.45)";
        for(let l=0;l<6;l++)g.fillRect(px+8,py+34+l*14,pw-16-(q()*24),5);
      }
    }
  },65.62,6.98,15.85,-pi/2,0,0.12,512,384);
  // Low tiled planter box directly in front of the left half-shutter (filled with waist-high dense shrub hedge in site.js!)
  box(base,m.plazaTile,60.35,5.76,17.92,3.35,0.52,0.56);
  box(base,m.planterSoil,60.35,6.00,17.92,3.15,0.08,0.44);

  // (D) 1976 Opening Commemorative Plaque — FLUSH BRUSHED STAINLESS STEEL & EXACT 1976 INTERLOCKING 'HS' (17.jpg!)
  // Close bay x = 53.6..57.4 with a SOLID vertical-strip-tiled masonry wall so the plaque sits 100% FLUSH on tile!
  box(base,m.plazaTile,55.5,6.94,17.50,3.45,2.80,0.28);
  // Bevelled 4-sided brushed stainless steel perimeter bezel frame flush on the tiled wall
  box(base,m.chromeSteel,55.5,6.78,17.66,2.28,1.38,0.05);
  makeSignMesh(base,2.16,1.26,(g,w,h)=>{
    // Brushed stainless steel horizontal metallic sheen + subtle reflection band (17.jpg!)
    const gr=g.createLinearGradient(0,0,w*0.25,h);
    gr.addColorStop(0,"#8d9296");gr.addColorStop(0.28,"#cfd4d8");gr.addColorStop(0.45,"#edf0f2");
    gr.addColorStop(0.60,"#a2a8ae");gr.addColorStop(0.84,"#b8bec2");gr.addColorStop(1,"#7a8086");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    // Fine horizontal stainless steel brush lines
    const q=hk.rng(1976);
    for(let y=0;y<h;y+=2){
      g.fillStyle=`rgba(255,255,255,${q()*0.06})`;g.fillRect(0,y,w,1);
      g.fillStyle=`rgba(20,24,28,${q()*0.05})`;g.fillRect(0,y+1,w,1);
    }
    g.strokeStyle="#585d62";g.lineWidth=14;g.strokeRect(7,7,w-14,h-14);

    // EXACT 1976 vintage diagonal interlocking red ribbon 'HS' monogram (traced carefully from 17.jpg!)
    g.save();
    g.translate(158,34);
    g.strokeStyle="#b83428";g.lineWidth=7.5;g.lineJoin="miter";
    // Upper-left vertical ribbon sweeping down-right into the upper diagonal chevron & right vertical arm
    g.beginPath();
    g.moveTo(0,0);g.lineTo(28,0);g.lineTo(28,38);g.lineTo(64,2);g.lineTo(108,46);g.lineTo(108,0);
    g.lineTo(136,0);g.lineTo(136,96);g.lineTo(108,96);g.lineTo(108,82);g.lineTo(64,38);
    g.lineTo(28,74);g.lineTo(28,88);g.lineTo(0,88);g.closePath();
    g.stroke();
    // Interlocking lower-left & lower-right ribbon folding down into the crisp central bottom 'M'/'W' peak!
    g.beginPath();
    g.moveTo(0,98);g.lineTo(38,98);g.lineTo(68,130);g.lineTo(98,98);g.lineTo(136,98);
    g.lineTo(136,172);g.lineTo(108,172);g.lineTo(108,136);g.lineTo(68,172);g.lineTo(28,136);
    g.lineTo(28,172);g.lineTo(0,172);g.closePath();
    g.stroke();
    // Inner diagonal cross-bar accent linking upper & lower weaves (exact silhouette from 17.jpg!)
    g.beginPath();
    g.moveTo(42,66);g.lineTo(68,92);g.lineTo(94,66);
    g.moveTo(42,92);g.lineTo(68,118);g.lineTo(94,92);
    g.stroke();
    g.restore();

    // Engraved dark charcoal English inscription (verbatim from 17.jpg!)
    g.fillStyle="#181b1e";g.textAlign="center";g.textBaseline="top";
    g.font="600 28px Georgia,serif";
    g.fillText("HONG KONG HOUSING SOCIETY",272,246);
    g.fillText("LAI TAK TSUEN",272,306);
    g.font="500 23px Georgia,serif";
    g.fillText("THIS ESTATE WAS OFFICIALLY OPENED BY",272,374);
    g.fillText("MR. A.M.J. WRIGHT C.M.G.",272,422);
    g.fillText("ON THE 18TH MARCH, 1976",272,470);

    // Four right-to-left vertical Chinese columns with CLEAN generous top & bottom margins (zero clipping!)
    g.textAlign="center";g.textBaseline="middle";g.font="700 26px 'Noto Serif CJK TC',serif";
    const cols=[
      {txt:"香港房屋協會",x:922,y0:110,dy:48},
      {txt:"勵德邨",x:844,y0:188,dy:54},
      {txt:"本邨於一九七六年三月十八日由",x:766,y0:58,dy:34},
      {txt:"鄔勵德先生C.M.G.主持揭幕典禮",x:692,y0:58,dy:30.5}
    ];
    for(const col of cols){
      [...col.txt].forEach((ch,ri)=>g.fillText(ch,col.x,col.y0+ri*col.dy));
    }
  },55.5,6.78,17.72,0,0,0.0,1024,600,false,{metalness:0.86,roughness:0.22,envMap:skyEnv,envMapIntensity:1.55});

  // (E) "惠康 wellcome" deep glossy red fascia (EXACT 8:1 aspect — ZERO squashing!) & OPEN BRIGHT SUPERMARKET (16.jpg!)
  box(base,m.wellcomeRed,109.0,8.56,17.78,28.8,1.02,0.28);
  const welSign=makeSignMesh(base,8.4,1.04,(g,w,h)=>{
    const gr=g.createLinearGradient(0,0,w,h);
    gr.addColorStop(0,"#a8101c");gr.addColorStop(0.5,"#d21826");gr.addColorStop(1,"#98101a");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    // Subtle glossy supermarket lightbox top highlight
    g.fillStyle="rgba(255,255,255,0.12)";g.fillRect(0,0,w,h*0.24);
    g.fillStyle="#f4e638";g.textAlign="right";g.textBaseline="middle";
    g.font="italic 900 84px 'Noto Sans CJK TC',sans-serif";
    g.fillText("惠康",w*0.42,h*0.54);
    g.fillStyle="#ffffff";g.textAlign="left";
    g.font="italic 800 84px system-ui,sans-serif";
    g.fillText("wellcome",w*0.45,h*0.54);
  },103.5,8.56,17.96,0,0,0.40,1024,128,false,{roughness:0.22,metalness:0.08,envMap:skyEnv,envMapIntensity:0.85});
  nightSignMats.push(welSign.mat);
  for(const fx of [98.0,108.5,119.0]){
    box(base,m.wellcomeRed,fx,8.20,21.5,0.08,0.72,0.68);
    box(base,m.darkMetal,fx,9.16,21.24,0.036,1.24,0.036);
    box(base,m.darkMetal,fx,9.16,21.76,0.036,1.24,0.036);
  }
  // Open brightly lit Wellcome supermarket entrance (x = 98.4..106.0) + right poster wall (x = 106.0..113.5) (16.jpg!)
  // Left red opening-hours pillar & stainless frame + 3 low chrome anti-cart bollards at threshold
  box(base,m.wellcomeRed,98.4,6.78,17.46,0.52,2.56,0.38);
  box(base,m.chromeSteel,105.9,6.78,17.46,0.14,2.58,0.14);
  for(const bx of [100.3,101.4,102.5]){
    tube(base,m.chromeSteel,bx,5.94,17.52,0.038,0.88,0.038,8);
  }
  // Bright luminous supermarket ceiling with 4 fluorescent strip rows + colorful promo hanging placards!
  box(base,m.brightWhiteGlow,102.2,8.28,15.50,7.4,0.10,3.8);
  for(const pz of [16.5,15.3]){
    box(base,m.hkhsRed,100.4,7.82,pz,1.45,0.34,0.03);
    box(base,m.slateBlue,102.4,7.82,pz,1.45,0.34,0.03);
    box(base,m.wellcomeRed,104.2,7.82,pz,1.30,0.34,0.03);
  }
  // Stocked colorful grocery shelf aisles & chilled drinks wall inside Wellcome (z = 13.7..16.2)
  const welBack=new T.Mesh(new T.PlaneGeometry(7.2,2.65),retailShelfMat);
  welBack.position.set(102.2,6.85,13.68);
  base.add(welBack);
  // Left & mid grocery gondola shelves + checkout lane counter!
  for(const gx of [99.4,101.6]){
    box(base,m.warmCream,gx,6.22,15.35,0.55,1.42,2.6);
    const sideShelf=new T.Mesh(new T.PlaneGeometry(2.5,1.35),retailShelfMat);
    sideShelf.position.set(gx+0.29,6.25,15.35);
    sideShelf.rotation.y=pi/2;
    base.add(sideShelf);
  }
  // Checkout counter & POS monitor near left entrance
  box(base,m.wellcomeRed,100.6,5.96,16.55,0.68,0.92,1.10);
  box(base,m.darkMetal,100.6,6.54,16.45,0.32,0.28,0.12);
  // Row of stacked metallic wireframe shopping carts parked neatly on right side of entrance (x = 103.5..105.4, 16.jpg!)
  for(let k=0;k<4;k++){
    const cz=17.05-k*0.30;
    // Slim metal basket ribs + bright red push-bar handle + dark caster frame
    box(base,m.chromeSteel,104.55,6.36,cz,0.62,0.035,0.52);
    box(base,m.chromeSteel,104.55,6.04,cz,0.58,0.035,0.48);
    for(const sx of [-0.28,0.28]){
      box(base,m.chromeSteel,104.55+sx,6.20,cz,0.03,0.34,0.50);
      box(base,m.darkMetal,104.55+sx,5.76,cz-0.18,0.035,0.48,0.035);
      box(base,m.darkMetal,104.55+sx,5.76,cz+0.18,0.035,0.48,0.035);
    }
    box(base,m.wellcomeRed,104.55,6.44,cz+0.26,0.62,0.045,0.045);
  }
  // Right-side dark tiled vestibule wall with 6 colorful graphic promotional poster display frames + cove light (16.jpg!)
  box(base,m.darkConcrete,109.8,6.78,17.46,7.4,2.56,0.24);
  box(base,m.atriumGlow,109.8,7.96,17.62,6.8,0.08,0.10);
  const posterTex=hk.canvas(256,160,(g,W,H)=>{
    g.fillStyle="#b81822";g.fillRect(0,0,W,H);
    g.fillStyle="#f4ede0";g.fillRect(10,10,W-20,H-20);
    g.fillStyle="#d42028";g.fillRect(18,18,W-36,34);
    g.fillStyle="#f2cc32";g.beginPath();g.arc(62,98,32,0,Math.PI*2);g.fill();
    g.fillStyle="#2e72a8";g.fillRect(112,66,112,24);
    g.fillStyle="#e08424";g.fillRect(112,98,86,18);
    g.fillStyle="#3a8848";g.fillRect(112,122,98,16);
  });
  const posterMat=new T.MeshStandardMaterial({map:posterTex,roughness:0.35,metalness:0.06,emissive:0xffe8c8,emissiveMap:posterTex,emissiveIntensity:0.18});
  const posterGeo=new T.PlaneGeometry(1.42,0.78);
  for(const [px,py] of [[107.6,7.12],[109.6,7.12],[111.6,7.12],[107.6,6.18],[109.6,6.18],[111.6,6.18]]){
    const pm=new T.Mesh(posterGeo,posterMat);
    pm.position.set(px,py,17.61);
    base.add(pm);
  }
  // Populate far-right Wellcome bay (x = 114..123.5) with reflective glass & stocked grocery display
  box(base,m.shopGlass,118.5,6.78,17.52,9.2,2.58,0.03);
  const welRight=new T.Mesh(new T.PlaneGeometry(8.8,2.50),retailShelfMat);
  welRight.position.set(118.5,6.80,14.2);
  base.add(welRight);

  // (F) "禮賓閣 餐廳" Lai Bun Kok Restaurant — GOLD LED FASCIA, CULTURED STONE WALL & GLOWING GOLD CALLIGRAPHY (18.jpg!)
  const restSign=makeSignMesh(base,7.4,0.96,(g,w,h)=>{
    // Reflective champagne-gold metallic fascia background (18.jpg!)
    const gr=g.createLinearGradient(0,0,w,h);
    gr.addColorStop(0,"#8c7238");gr.addColorStop(0.3,"#c8a654");gr.addColorStop(0.55,"#e0be68");gr.addColorStop(1,"#7c622e");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    // Vertical glowing blue-white LED light strips flanking each character (18.jpg!)
    const ledCols=[22,42,62,216,236,390,410,564,584,790,810,830,850,870];
    for(const lx of ledCols){
      g.fillStyle="rgba(80,175,255,0.42)";g.fillRect(lx-5,0,10,h);
      for(let ly=10;ly<h-6;ly+=14){
        g.fillStyle="#eaf8ff";g.beginPath();g.arc(lx,ly,3.8,0,Math.PI*2);g.fill();
      }
    }
    // Glowing white-filled crimson-halo "禮" "賓" "閣" + deep red "餐廳" (18.jpg — single fillText pass so signs stays clean!)
    g.textAlign="center";g.textBaseline="middle";
    g.font="900 108px 'Noto Serif CJK TC','Noto Sans CJK TC',serif";
    g.shadowColor="#d61820";g.shadowBlur=16;g.fillStyle="#ffffff";
    for(const [ch,cx] of [["禮",138],["賓",313],["閣",487]]){
      g.fillText(ch,cx,h*0.54);
    }
    g.shadowBlur=0;
    g.font="900 72px 'Noto Serif CJK TC','Noto Sans CJK TC',serif";
    g.fillStyle="#9e1424";
    g.fillText("餐 廳",686,h*0.58);
  },14.5,8.48,17.82,0,0,0.55,896,156,false,{metalness:0.55,roughness:0.28,envMap:skyEnv,envMapIntensity:1.25});
  nightSignMats.push(restSign.mat);
  // Warm reflective champagne-gold illuminated soffit ceiling under fascia (18.jpg!)
  box(base,m.goldMetal,14.5,7.96,16.82,7.6,0.10,1.98);
  // Textured beige-brown split CULTURED STONE recessed wall (18.jpg — ZERO grey center mullion pole!)
  box(base,m.culturedStone,14.5,6.74,15.86,7.6,2.52,0.22);
  // Illuminated warm-gold calligraphic wall signage "禮 賓 閣" & "餐 廳" mounted right onto cultured stone wall (18.jpg!)
  // Positioned cleanly to the left of the pruned potted tree so zero letters are occluded!
  const restGold=makeSignMesh(base,7.2,2.35,(g,w,h)=>{
    g.clearRect(0,0,w,h);
    g.shadowColor="#ffaa18";g.shadowBlur=20;
    g.fillStyle="#fff2a8";
    g.textAlign="center";g.textBaseline="middle";
    g.font="900 130px 'Kaiti TC','Noto Serif CJK TC','KaiTi','PMingLiU',serif";
    g.fillText("禮  賓  閣",w*0.34,h*0.36);
    g.font="900 92px 'Kaiti TC','Noto Serif CJK TC','KaiTi','PMingLiU',serif";
    g.fillText("餐 廳",w*0.60,h*0.78);
  },14.5,6.74,16.01,0,0,0.95,768,256,true);
  nightSignMats.push(restGold.mat);
  // Square stone planter box at bottom-right of Lai Bun Kok wall (pruned dark-green tree placed in site.js!)
  box(base,m.brickCurb,17.1,5.78,16.55,0.72,0.56,0.72);
  box(base,m.planterSoil,17.1,6.04,16.55,0.60,0.08,0.60);

  // =========================================================================
  // 3. CALL LIVED-IN FACADES + CIRCULAR ATRIUM & RICH PODIUM / STREET / PROPS
  // =========================================================================
  const facRef=window.laiTakTsuenFacades(kit,ctx);
  const siteRef=window.laiTakTsuenSite(kit,ctx,detail);

  return {
    setNight:(isNight,isAtrium)=>{
      for(const sm of nightSignMats)sm.emissiveIntensity=isNight?1.20:0.45;
      facRef?.setNight?.(isNight,isAtrium);
      siteRef?.setNight?.(isNight);
    }
  };
};
