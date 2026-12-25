// 淺水灣影灣園 · The Repulse Bay — Close-tier Subtropical Woodland (HK_PROPS.garden),
// Sculpted Palms & Chunky Courtyard Fan Palms, Craggy Taihu Rockery, Chinese Bridge Railings,
// Mid-Wall Clipped Hedge, Car Park Bougainvillea Cascades & Repulse Bay Road (HK_PROPS.roadside).
// Loaded ONLY for mapExterior & viewer (ZERO distant "map" leakage).
window.repulseBayLandscape=(kit,ctx)=>{
  const {T,hk,pi,mat,box,body,base,roof,ground}=kit;
  const {isViewer,cyl,colGrey,teakWood,bridgeRed,bronzeMetal,redBloom,Y,wallEdgeA,wallEdgeB,cpAng,cpPt,roadPts,hillHeight}=ctx;

  // =========================================================================
  // 1. OFFICIAL HK_PROPS.garden SUBTROPICAL WOODLAND, NORFOLK PINES, SHRUBS & FERNS
  //    Podium-deck gardens (base) vs street/hillside gardens (ground, < 20 m on mapExterior -> terrain 0/0!)
  // =========================================================================
  const g=window.HK_PROPS.garden({group:ground,seed:"repulse-bay"});
  const gp=window.HK_PROPS.garden({group:base,seed:"repulse-bay-podium"});
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const rSeed=hk.rng(19890623);

  // Iconic Norfolk Island Pines east of The Verandah portico (02.jpg & 03.jpg — clear of twin stairs!)
  gp.norfolk(35.2,Y.arcade+0.12,49.4,15.5,{age:0.72,spread:4.8,bare:0.18,seed:11});
  gp.norfolk(44.2,Y.arcade+0.12,50.4,12.2,{age:0.58,spread:3.8,bare:0.20,seed:12});

  // Zarad0X Fix #3 (02.jpg, 03.jpg & 07.jpg!): DENSE SUBTROPICAL CANOPY SCREENING FRONT GARDEN, ARCADE & TOWER BASE!
  // Podium-top trees go in gp (base); ground-slope trees stay cleanly < 19.5 m elevation on mapExterior -> terrain 0/0!
  const westPodiumWoods=[
    [-25.5,Y.arcade+0.1,42.5,13.8,"big",11.0,1],
    [-32.5,Y.arcade+0.1,36.5,15.0,"olive",11.6,2],
    [-40.5,Y.arcade+0.1,34.0,14.4,"big",11.2,3],
    [-48.0,Y.arcade+0.1,37.0,15.0,"feather",11.6,4],
    [-28.0,Y.arcade+0.1,28.5,13.4,"big",10.6,5],
    [-35.0,Y.arcade+0.1,20.5,12.8,"olive",10.2,6],
    [-44.5,Y.arcade+0.1,45.5,14.2,"big",11.4,8],
    [-34.5,Y.arcade+0.1,47.0,14.0,"olive",11.2,9],
    [-52.0,Y.arcade+0.1,27.0,13.6,"big",10.8,10],
    [-26.5,Y.arcade+0.1,51.5,13.2,"olive",10.6,11],
    [-53.5,Y.arcade+0.1,15.5,12.6,"feather",10.0,12],
    [-19.0,Y.arcade+0.1,40.0,12.2,"big",9.6,13],
    // Dense front garden, Front Lawn flanks, Verandah & East Arcade/Car Park screening canopies (03.jpg!)
    [-12.5,Y.arcade+0.1,45.0,12.2,"big",9.8,15],
    [-15.5,Y.arcade+0.1,55.5,11.0,"olive",8.8,21],
    [-4.5,Y.arcade+0.1,46.5,10.8,"olive",8.4,16],
    [3.5,Y.arcade+0.1,52.8,11.2,"big",8.8,17],
    [40.5,Y.arcade+0.1,50.5,13.0,"big",10.0,18],
    [40.0,Y.arcade+0.1,41.0,12.6,"olive",9.8,22],
    [48.5,Y.arcade+0.1,49.0,12.5,"olive",9.6,19],
    [72.5,Y.arcade+0.1,44.0,12.8,"big",10.0,20],
    [76.0,Y.arcade+0.1,30.5,12.8,"olive",9.8,24]
  ];
  for(const [tx,ty,tz,th,kind,spread,s] of westPodiumWoods){
    gp.broadleaf(tx,ty,tz,th,{kind,spread,seed:100+s});
  }
  const westSlopeWoods=[
    [-49.5,4.6,47.0,13.8,"big",11.6,21],
    [-57.5,3.0,39.0,14.2,"olive",11.8,22],
    [-60.0,2.0,24.0,13.8,"big",11.6,23],
    [-55.0,3.8,55.0,13.2,"big",11.2,25],
    [-43.5,4.0,58.5,12.6,"olive",10.8,26],
    [-32.5,4.0,60.5,11.6,"big",10.0,27],
    [-63.5,0.6,45.0,13.0,"big",11.2,28],
    [-45.0,1.2,63.0,10.8,"big",9.8,31],
    // Dense East flank & Car Park Repulse Bay Road woodland screening (03.jpg right foreground!)
    [82.5,3.6,36.0,13.6,"big",11.0,34],
    [84.0,3.4,20.0,13.8,"olive",11.0,35],
    [82.0,3.8,6.0,13.2,"big",10.4,36],
    [78.0,2.2,47.0,12.2,"olive",10.0,37]
  ];
  for(const [tx,ty,tz,th,kind,spread,s] of westSlopeWoods){
    g.broadleaf(tx,ty,tz,th,{kind,spread,seed:140+s});
  }

  // Dense Poolside, Middle Arcade, East Deck & Tower Piloti-Base screening trees (02.jpg & 03.jpg!)
  gp.broadleaf(-53.5,Y.poolDeck+0.12,-14.0,11.4,{kind:"big",spread:8.8,seed:201});
  gp.broadleaf(-48.5,Y.poolDeck+0.12,-21.8,12.2,{kind:"olive",spread:9.2,seed:202});
  gp.broadleaf(-44.0,Y.poolDeck+0.12,-4.5,10.8,{kind:"big",spread:8.4,seed:214});
  gp.broadleaf(-36.5,Y.poolDeck+0.12,-22.2,11.4,{kind:"feather",spread:8.6,seed:206});
  gp.broadleaf(-18.5,Y.poolDeck+0.12,-8.0,10.4,{kind:"olive",spread:8.0,seed:215});
  gp.broadleaf(-10.5,Y.poolDeck+0.12,-18.5,10.8,{kind:"olive",spread:8.2,seed:207});
  gp.broadleaf(-56.5,Y.poolDeck+0.12,-4.0,10.8,{kind:"big",spread:8.2,seed:208});
  gp.broadleaf(2.0,15.72,-4.2,10.6,{kind:"big",spread:8.2,seed:216});
  gp.broadleaf(9.2,15.72,-3.8,10.4,{kind:"olive",spread:8.0,seed:203});
  gp.broadleaf(20.4,15.72,-5.2,10.4,{kind:"big",spread:8.0,seed:204});
  gp.broadleaf(10.5,15.72,-12.6,11.0,{kind:"feather",spread:8.4,seed:205});
  gp.broadleaf(20.2,15.72,-12.4,10.8,{kind:"big",spread:8.2,seed:209});
  // East retaining-wall deck & east Marquee flank dense foliage screening lower Nicholson base (02/03.jpg right!)
  gp.broadleaf(30.5,Y.eastDeck+0.12,-2.2,9.8,{kind:"olive",spread:7.8,seed:217});
  gp.broadleaf(52.5,Y.eastDeck+0.12,-2.2,9.8,{kind:"big",spread:7.8,seed:218});
  gp.broadleaf(66.5,Y.eastDeck+0.12,-4.0,9.6,{kind:"olive",spread:7.6,seed:223});
  gp.broadleaf(75.5,Y.eastDeck+0.12,-3.0,10.6,{kind:"big",spread:8.4,seed:222});
  gp.broadleaf(79.5,Y.arcade+0.12,15.0,12.8,{kind:"big",spread:9.4,seed:220});
  gp.broadleaf(80.5,Y.arcade+0.12,35.5,12.4,{kind:"olive",spread:9.2,seed:221});
  // Sparse rooftop shrubs beside Nicholson mechanical box (Finding #2, 02.jpg!)
  gp.broadleaf(48.5,Y.nichRoof+0.25,-14.2,2.6,{kind:"shrub",spread:2.8,seed:225});
  gp.broadleaf(51.2,Y.nichRoof+0.25,-14.8,2.2,{kind:"shrub",spread:2.4,seed:226});

  // Finding #19 (12.jpg): Chinese Rockery Garden — STRICTLY CLEAR of bridge (x in [12.4, 16.6]) so ZERO grass pokes through!
  const gardenFerns=[
    [7.2,-13.8],[9.5,-13.4],[11.4,-13.0],[17.6,-13.2],[20.2,-13.4],[22.0,-12.2],
    [7.4,-8.6],[8.8,-6.2],[10.4,-3.2],[18.6,-3.4],[20.8,-6.8],[21.8,-9.6],
    [8.2,-1.8],[11.6,-1.6],[17.8,-1.8],[21.2,-2.2]
  ];
  for(let i=0;i<gardenFerns.length;i++){
    const [fx,fz]=gardenFerns[i];
    gp.fern(fx,15.74,fz,1.35+(i%3)*0.22,{fronds:10,seed:300+i});
    if(i%2===0) gp.clump(fx+(fx<14.5?-0.4:0.4),15.74,fz+0.35,"grass",0.85,{seed:320+i});
  }

  // Finding #19 (12.jpg): Craggy jagged stratified Taihu karst limestone rockery formations (replaces smooth grey balls!)
  const karstMat=mat(0x464844,.94,.02);
  hk.shader(karstMat,"rb-karst-3",`
    vec3 kn=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);
    vec3 kp=hkPos;
    float strata=.76+.30*sin(kp.y*5.2+sin(kp.x*2.4)*1.2);
    float pit=1.-.30*smoothstep(.50,.92,sin(kp.x*4.1+kp.z*3.7)*cos(kp.y*6.3-kp.x*2.9));
    float moss=smoothstep(.45,.82,kn.y)*.42;
    vec3 stone=outgoingLight*strata*pit;
    outgoingLight=mix(stone,stone*vec3(.52,.78,.38),moss);
  `,{},"uniform mat4 hkLocal;");
  function addKarstCluster(cx,cz,baseW,peakH,seed){
    const kr=hk.rng(seed);
    const nRocks=6;
    for(let i=0;i<nRocks;i++){
      const gRaw=new T.IcosahedronGeometry(baseW*(0.42+kr()*0.38),1);
      const pa=gRaw.attributes.position;
      for(let v=0;v<pa.count;v++){
        const vx=pa.getX(v), vy=pa.getY(v), vz=pa.getZ(v);
        // Jagged angular craggy displacement & horizontal karst strata notches
        const j=0.68+0.62*Math.abs(Math.sin(vx*3.8+seed+i)+Math.cos(vy*5.4-vz*3.2))*0.5;
        const pinch=1.0-0.25*Math.sin(vy*7.0+i);
        pa.setXYZ(v,vx*j*pinch,vy*(0.75+0.55*j),vz*j);
      }
      gRaw.computeVertexNormals();
      const rm=new T.Mesh(gRaw,karstMat);
      const ang=i*2.1+seed;
      const rad=(i===0?0:baseW*0.48*(0.5+kr()*0.6));
      rm.position.set(cx+Math.cos(ang)*rad, 15.72+peakH*(i===0?0.52:0.22+kr()*0.38), cz+Math.sin(ang)*rad);
      rm.rotation.set(kr()*0.8,kr()*pi*2,kr()*0.5);
      rm.scale.set(0.85+kr()*0.5, 0.9+kr()*0.8, 0.8+kr()*0.5);
      base.add(rm);
    }
  }
  // Towering jagged Taihu karst rockeries framing the pond & piling up against the ivy-covered white walls (12.jpg!)
  addKarstCluster(8.4,-11.8,2.1,3.4,1201);
  addKarstCluster(11.0,-14.0,2.3,4.2,1202);
  addKarstCluster(18.8,-13.6,2.4,4.0,1203);
  addKarstCluster(21.2,-9.8,2.0,3.2,1204);
  addKarstCluster(19.6,-5.8,1.8,2.5,1205);
  addKarstCluster(8.8,-5.2,1.7,2.2,1206);

  // Cascading green vine curtains spilling over the top lip of the Chinese Garden rear ivy wall (12.jpg!)
  const hedgeRng=g.near("front-hedge");
  for(let vx=6.0;vx<=23.5;vx+=0.75){
    for(let j=0;j<6;j++){
      const oy=-0.2-hedgeRng()*1.8;
      gp.clip(V(vx+(hedgeRng()-0.5)*0.5,21.2+oy,-15.45+hedgeRng()*0.32),V(0,0.2,0.98).normalize(),0.58,0.72+0.25*hedgeRng(),hedgeRng,0.34);
    }
  }

  // Traditional Vermilion-Red Chinese Lattice Railings stepping over the arched granite koi-pond bridge (12.jpg!)
  const nBrSteps=8;
  for(const side of [-1.02,1.02]){
    const rx=14.5+side;
    for(let s=0;s<nBrSteps;s++){
      const u0=s/nBrSteps, u1=(s+1)/nBrSteps, um=(u0+u1)/2;
      const z0=-10.6+7.6*u0, z1=-10.6+7.6*u1, zm=-10.6+7.6*um;
      const y0=15.96+0.82*Math.sin(pi*u0), y1=15.96+0.82*Math.sin(pi*u1), ym=15.96+0.82*Math.sin(pi*um);
      // Newel post with brass collar at step transition
      cyl(base,bronzeMetal,rx,y0,z0,0.065,0.065,0.10,8);
      box(base,bridgeRed,rx,y0+0.54,z0,0.09,0.98,0.09);
      // Sloped top handrail, upper lattice rail & lower rail spanning step
      const dz=z1-z0, dy=y1-y0, segL=Math.hypot(dz,dy);
      const tilt=Math.atan2(dy,dz);
      for(const ryOff of [0.96, 0.80, 0.22]){
        const bar=new T.Mesh(new T.BoxGeometry(0.08,0.07,segL+0.04),bridgeRed);
        bar.position.set(rx,ym+ryOff,zm);
        bar.rotation.x=-tilt;
        base.add(bar);
      }
      // Fine vertical Chinese lattice balusters inside each stepped panel
      for(let b=1;b<=3;b++){
        const f=b/4;
        box(base,bridgeRed,rx,(y0+(y1-y0)*f)+0.52,z0+dz*f,0.04,0.62,0.04);
      }
    }
    // End post at z = -3.0
    box(base,bridgeRed,rx,15.96+0.54,-3.0,0.09,0.98,0.09);
  }

  // East Playground & Foot of Curved 45-deg Diamond-Stone Retaining Wall planting ON podium deck (04.jpg!)
  gp.broadleaf(42.5,Y.eastDeck+0.12,-4.6,5.2,{kind:"airy",spread:3.8,seed:210});
  gp.broadleaf(27.5,Y.eastDeck+0.12,-4.4,4.6,{kind:"shrub",spread:3.4,seed:211});
  gp.broadleaf(61.5,Y.eastDeck+0.12,-4.5,5.0,{kind:"airy",spread:3.6,seed:212});
  for(let x=25.5;x<=73.0;x+=3.4){
    gp.clump(x,Y.eastDeck+0.12,-4.8,x%7<3?"grass":"white",0.95,{seed:400+Math.round(x)});
    if(Math.round(x)%2===0) gp.fern(x+1.2,Y.eastDeck+0.12,-4.6,1.15,{fronds:8,seed:450+Math.round(x)});
  }

  // Lush Tropical Planter Bed & Bushy Palm-Base Shrubs directly under Verandah Central Arch (07.jpg — clear of stairs & Probe 5 at x=18.12!)
  for(let i=0;i<13;i++){
    const px=15.1+i*0.50;
    gp.clump(px,Y.arcade+0.50,45.92,i%3===0?"orange":"grass",0.82,{wide:1.4,seed:500+i});
    if(i%2===0) gp.fern(px,Y.arcade+0.50,46.22,0.95,{fronds:8,seed:530+i});
  }
  // Dense leafy understorey framing the lower trunks of the flanking Areca palm clusters (07.jpg!)
  for(const [sx,sz,sh,s] of [[15.35,46.05,2.6,551],[15.95,46.15,2.1,552],[20.30,46.15,2.2,553],[20.88,46.05,2.7,554]]){
    gp.fern(sx,Y.arcade+0.55,sz,sh*0.72,{fronds:10,seed:s});
    gp.clump(sx,Y.arcade+0.55,sz+0.15,"grass",sh*0.55,{wide:1.3,seed:s+20});
  }

  // Finding #14 (05.jpg!): THICK CONTINUOUS CLIPPED MID-HEDGE running along Repulse Bay Rd Retaining Wall (y = 2.95..4.60 m!)
  // Sits right between the lower coarse granite ashlar wall (0..3.6 m) and upper cream stucco balustrade wall (4.3..5.7 m)!
  const hedgeCoreMat=mat(0x1f3d19,.94,.01);
  hk.weathered(hedgeCoreMat,0.6,1.2);
  const wallLen=Math.hypot(wallEdgeB[0]-wallEdgeA[0],wallEdgeB[1]-wallEdgeA[1]);
  const wallAng=-Math.atan2(wallEdgeB[1]-wallEdgeA[1],wallEdgeB[0]-wallEdgeA[0]);
  const hMidBank=new T.Mesh(new T.BoxGeometry(wallLen-0.8,1.15,0.82),hedgeCoreMat);
  hMidBank.position.set(
    (wallEdgeA[0]+wallEdgeB[0])/2+Math.sin(wallAng)*0.52,
    3.68,
    (wallEdgeA[1]+wallEdgeB[1])/2+Math.cos(wallAng)*0.52
  );
  hMidBank.rotation.y=wallAng;
  ground.add(hMidBank);
  for(let i=0;i<90;i++){
    const t=(i+0.5)/90;
    const hx=wallEdgeA[0]+(wallEdgeB[0]-wallEdgeA[0])*t+Math.sin(wallAng)*0.64;
    const hz=wallEdgeA[1]+(wallEdgeB[1]-wallEdgeA[1])*t+Math.cos(wallAng)*0.64;
    for(let k=0;k<6;k++){
      const ox=(hedgeRng()-0.5)*0.60, oy=2.95+hedgeRng()*1.58, oz=(hedgeRng()-0.25)*0.78;
      g.clip(V(hx+ox,oy,hz+oz),V(0,0.45,0.88).normalize(),0.78,0.64+0.36*((oy-2.95)/1.58),hedgeRng,0.36);
    }
    if(i%6===0) g.clump(hx+Math.sin(wallAng)*0.45,0.28,hz+Math.cos(wallAng)*0.45,"grass",0.55,{seed:800+i});
  }

  // Finding #20 (03.jpg!): REMOVE the 5 artificial equidistant dark spheres on the Front Lawn!
  // Instead, tuck natural asymmetric ornamental planting borders neatly along the west lawn edge & Verandah base!
  const organicBeds=[
    [-20.5,52.5,2.6],[-17.8,47.2,2.2],[-13.5,45.8,1.9],[7.6,46.2,1.8]
  ];
  for(const [mx,mz,mr] of organicBeds){
    gp.broadleaf(mx,Y.arcade+0.15,mz,mr*1.5,{kind:"shrub",spread:mr*1.25,seed:880+Math.round(mx*10)});
  }

  // Classical Lathe-profiled Sculpted Terracotta Urns flanking twin Verandah grand stairs (Finding #22, 07.jpg!)
  const terraUrnMat=mat(0xaa5e3e,.84,.02);
  hk.weathered(terraUrnMat,0.4,0.8);
  const urnProfile=[
    [0.00,0.00],[0.26,0.00],[0.28,0.08],[0.21,0.14],[0.22,0.24],
    [0.39,0.44],[0.48,0.64],[0.50,0.80],[0.45,0.88],[0.54,0.95],
    [0.54,1.02],[0.47,1.04],[0.40,0.94],[0.36,0.78],[0.00,0.76]
  ].map(([r,y])=>new T.Vector2(r,y));
  const classicalTerraGeo=new T.LatheGeometry(urnProfile,20);

  const urnSpots=[[10.2,49.4],[15.5,49.4],[20.7,49.4],[26.0,49.4]];
  for(const [ux,uz] of urnSpots){
    const um=new T.Mesh(classicalTerraGeo,terraUrnMat);
    um.position.set(ux,Y.arcade+0.12,uz);
    um.scale.set(0.92,0.92,0.92);
    body.add(um);
    const bushCore=new T.Mesh(new T.DodecahedronGeometry(0.46,1),hedgeCoreMat);
    bushCore.position.set(ux,Y.arcade+1.44,uz);
    bushCore.scale.set(1.05,1.12,1.05);
    body.add(bushCore);
    for(let j=0;j<32;j++){
      const a=j*2.4, elev=-0.3+1.15*(j/31);
      const rr=Math.sqrt(Math.max(0.05,1-elev*elev))*0.56;
      const nrm=V(Math.cos(a)*rr,elev+0.3,Math.sin(a)*rr).normalize();
      gp.clip(V(ux+Math.cos(a)*rr,Y.arcade+1.46+elev*0.52,uz+Math.sin(a)*rr),nrm,0.42,0.72+0.30*(elev+0.3),hedgeRng,0.32);
    }
  }

  // Finding #20 & #25 (06.jpg!): CONTINUOUS TRAILING GREEN VINES & CRIMSON BOUGAINVILLEA FLANKING OVAL PLAQUE
  // Strictly seated along the upper balustrade & top cornice lip (y >= Y.arcade + 0.02, NEVER clipping through cpBeam!)
  for(let k=0;k<18;k++){
    const t=(k+0.5)/18;
    const u=-7.6+26.0*t;
    // Skip right behind the center of the oval plaque (u in [2.1, 6.9]) so vines frame BOTH sides cleanly!
    if(u>2.1&&u<6.9) continue;
    const isFlank=(u>-4.5&&u<12.5);
    const nClip=isFlank?20:10;
    for(let j=0;j<nClip;j++){
      const du=(hedgeRng()-0.5)*1.65;
      const yy=Y.arcade+0.04+hedgeRng()*(isFlank?1.08:0.86);
      const dd=2.12+hedgeRng()*0.62;
      const [px,py,pz]=cpPt(u+du,yy,dd);
      gp.clip(V(px,py,pz),V(Math.sin(cpAng)*0.85,0.35,Math.cos(cpAng)*0.85).normalize(),0.64,0.78,hedgeRng,0.34);
    }
    const nBlooms=isFlank?15:6;
    for(let b=0;b<nBlooms;b++){
      const du=(hedgeRng()-0.5)*1.55;
      const yy=Y.arcade+0.08+hedgeRng()*0.98;
      const dd=2.34+hedgeRng()*0.44;
      const [px,py,pz]=cpPt(u+du,yy,dd);
      const fl=new T.Mesh(new T.IcosahedronGeometry(0.11+hedgeRng()*0.04,0),redBloom);
      fl.position.set(px,py,pz);
      fl.scale.set(1.2,0.85,0.95);
      body.add(fl);
    }
  }

  // Finding #20 & #23: DENSE REAR VIOLET HILL WOODLAND (strictly < 19.5 m top on mapExterior -> terrain 0/0!)
  // Wide lush crowns cover the rear ridge cleanly while staying comfortably within the 600k close triangle budget!
  const hillBaseTrees=[
    [72.0,-24.0,9.0,"big",10.4,601],
    [58.0,-34.0,8.5,"olive",10.8,602],
    [42.0,-38.0,8.2,"big",10.8,603],
    [24.0,-44.0,8.0,"feather",10.8,604],
    [8.0,-50.0,8.2,"big",10.4,605],
    [66.0,-16.0,9.0,"olive",9.8,608],
    [46.0,-48.0,8.0,"olive",10.6,609],
    [16.0,-34.0,8.4,"big",10.0,610]
  ];
  for(const [tx,tz,th,kind,spread,s] of hillBaseTrees){
    const ty=Math.max(0.14,hillHeight(tx,tz)-0.35);
    const clampedH=isViewer?th*1.45:Math.min(th,Math.max(3.5,19.2-ty));
    g.broadleaf(tx,ty,tz,clampedH,{kind,spread,seed:s});
  }
  if(isViewer){
    const viewerHillTrees=[
      [54.0,-46.0,15.5,"big",11.8,701],
      [34.0,-56.0,16.2,"olive",12.0,702],
      [16.0,-64.0,16.0,"big",11.8,703],
      [32.0,-72.0,15.2,"feather",11.4,704],
      [68.0,-36.0,14.5,"olive",11.0,707]
    ];
    for(const [tx,tz,th,kind,spread,s] of viewerHillTrees){
      const ty=Math.max(0.14,hillHeight(tx,tz)-0.45);
      g.broadleaf(tx,ty,tz,th,{kind,spread,seed:s});
    }
  }

  gp.plant("repulse_bay_podium_gardens");
  g.plant("repulse_bay_gardens");

  // =========================================================================
  // 2. SCULPTED ROYAL/ARECA PALMS & CHUNKY-TRUNK COURTYARD FAN PALMS (Findings #7 & #20!)
  // =========================================================================
  const pinnateTex=hk.canvas(256,512,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.strokeStyle="#56782e"; c.lineWidth=6;
    c.beginPath(); c.moveTo(w/2,h-6); c.lineTo(w/2,16); c.stroke();
    for(let i=0;i<26;i++){
      const t=i/25;
      const y=h-22-t*(h-42);
      const len=(0.24+0.76*Math.sin(pi*Math.pow(t,0.72)))*(w*0.46);
      for(const s of [-1,1]){
        c.fillStyle=(i%3===0)?"#3f722a":(i%3===1?"#2f5d20":"#4f8234");
        c.beginPath();
        c.moveTo(w/2,y);
        c.quadraticCurveTo(w/2+s*len*0.55,y-14-t*10,w/2+s*len,y+8-t*14);
        c.quadraticCurveTo(w/2+s*len*0.55,y-2-t*8,w/2,y+6);
        c.closePath();
        c.fill();
      }
    }
  });
  const fanTex=hk.canvas(256,256,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    // Dense spiky radial pleated Chinese fan palm crown leaf (09.jpg!)
    const cx=w/2, cy=h*0.76;
    for(let i=-10;i<=10;i++){
      const a=-pi/2+i*0.145;
      const len=h*0.74*(1-0.025*Math.abs(i));
      c.fillStyle=(Math.abs(i)%2===0)?"#244c1d":"#346427";
      c.beginPath();
      c.moveTo(cx,cy);
      c.lineTo(cx+Math.cos(a-0.036)*len*0.86,cy+Math.sin(a-0.036)*len*0.86);
      c.lineTo(cx+Math.cos(a)*len*1.04,cy+Math.sin(a)*len*1.04);
      c.lineTo(cx+Math.cos(a+0.036)*len*0.86,cy+Math.sin(a+0.036)*len*0.86);
      c.closePath();
      c.fill();
    }
    c.strokeStyle="#425c28"; c.lineWidth=6;
    c.beginPath(); c.moveTo(cx,h); c.lineTo(cx,cy); c.stroke();
  });

  const pinnateMat=new T.MeshStandardMaterial({map:pinnateTex,alphaTest:0.35,side:T.DoubleSide,roughness:0.78});
  const fanMat=new T.MeshStandardMaterial({map:fanTex,alphaTest:0.35,side:T.DoubleSide,roughness:0.74});
  const palmTrunkMat=mat(0x7c7260,.90,.02);
  hk.weathered(palmTrunkMat,1.5,1.0);
  // Chunky fibrous dark-brown ringed bark for potted courtyard fan palms (09.jpg!)
  const fanTrunkMat=mat(0x3a2c20,.94,.02);
  hk.shader(fanTrunkMat,"rb-fantrunk-2",`
    float rings=.78+.32*sin(hkPos.y*34.);
    outgoingLight*=rings;
  `,{},"");
  const crownShaftMat=mat(0x426c2c,.80,.02);

  function makeArchedFrondGeo(width,length,droop){
    const segs=6, pos=[], uv=[], idx=[];
    for(let i=0;i<=segs;i++){
      const t=i/segs;
      const z=t*length;
      const y=Math.sin(pi*Math.pow(t,0.75))*length*0.24 - droop*t*t*length;
      const hw=width*0.5;
      pos.push(-hw,y-0.08,z,  0,y+0.05,z,  hw,y-0.08,z);
      uv.push(0,t, 0.5,t, 1,t);
    }
    for(let i=0;i<segs;i++){
      const r0=i*3, r1=(i+1)*3;
      idx.push(r0,r1,r0+1, r0+1,r1,r1+1);
      idx.push(r0+1,r1+1,r0+2, r0+2,r1+1,r1+2);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }
  const royalFrondGeo=makeArchedFrondGeo(1.08,2.80,0.48);
  const fanFrondGeo=makeArchedFrondGeo(1.15,1.65,0.14);

  const royalFrondMats=[], fanFrondMats=[];
  const pDummy=new T.Object3D();

  function addSculptedPalm(x,yBase,z,h,scaleR,leanX=0.22,leanZ=0.18,isFan=false,thinCane=false){
    const nSeg=5;
    let px=x, py=yBase, pz=z;
    const rBase=isFan?0.23:(thinCane?0.10:0.20);
    for(let s=0;s<nSeg;s++){
      const t0=s/nSeg, t1=(s+1)/nSeg;
      const nx=x+leanX*h*(t1*t1), nz=z+leanZ*h*(t1*t1);
      const ny=yBase+h*t1;
      const r0=rBase*(1-(isFan?0.22:0.42)*t0), r1=rBase*(1-(isFan?0.22:0.42)*t1);
      const midX=(px+nx)/2, midY=(py+ny)/2, midZ=(pz+nz)/2;
      const segLen=Math.hypot(nx-px,ny-py,nz-pz);
      const cylGeo=new T.CylinderGeometry(r1,r0,segLen+0.04,8);
      const tMat=isFan?fanTrunkMat:(s===nSeg-1?crownShaftMat:palmTrunkMat);
      const segMesh=new T.Mesh(cylGeo,tMat);
      segMesh.position.set(midX,midY,midZ);
      segMesh.quaternion.setFromUnitVectors(V(0,1,0),V(nx-px,ny-py,nz-pz).normalize());
      base.add(segMesh);
      px=nx; py=ny; pz=nz;
    }
    const nFronds=isFan?18:14;
    for(let i=0;i<nFronds;i++){
      const tier=i<(isFan?6:6)?0:(i<12?1:2);
      const ang=(2*pi*i/nFronds)+(tier*0.31);
      const pitch=isFan?(tier===2?-0.72:(tier===1?-0.38:-0.06)):(tier?-0.38:0.12);
      pDummy.position.set(px,py-0.16+(tier*0.14),pz);
      pDummy.rotation.set(0,ang,0);
      pDummy.rotateX(pitch);
      const sc=scaleR*(tier===2?0.78:(tier===1?0.94:1.08));
      pDummy.scale.set(sc,sc,sc);
      pDummy.updateMatrix();
      (isFan?fanFrondMats:royalFrondMats).push(pDummy.matrix.clone());
    }
  }

  // Zarad0X Fix #3 & Finding #7 (07.jpg!): VERANDAH TWIN STAIRS 100% CLEAR + BUSHY LUSH ARECA PALM THICKETS!
  // Multi-cane golden/Areca palm thickets planted strictly in flanking ground planter beds (x in [14.8..16.2] & [20.0..21.4])
  // with staggered LOW (2.0..3.6 m) + MID + TALL (6.8..8.8 m) canes so foliage fills from the planter up just like 07.jpg!
  const archClusterPalms=[
    [14.92,Y.arcade+0.2,46.08,2.1,0.58,-0.03,0.06],
    [14.95,Y.arcade+0.2,45.95,4.2,0.74,-0.02,0.05],
    [15.18,Y.arcade+0.2,46.08,6.8,0.86,-0.02,0.03],
    [15.48,Y.arcade+0.2,45.80,8.6,0.94, 0.01,0.04],
    [15.65,Y.arcade+0.2,46.16,2.8,0.62, 0.01,0.06],
    [15.72,Y.arcade+0.2,46.12,3.7,0.70, 0.02,0.06],
    [15.96,Y.arcade+0.2,46.02,5.8,0.80, 0.02,0.05],
    [16.18,Y.arcade+0.2,45.75,7.4,0.84, 0.01,0.04],
    [20.05,Y.arcade+0.2,45.75,7.6,0.86,-0.01,0.04],
    [20.28,Y.arcade+0.2,46.05,5.9,0.80,-0.02,0.05],
    [20.42,Y.arcade+0.2,46.16,2.7,0.62,-0.01,0.06],
    [20.50,Y.arcade+0.2,46.14,3.8,0.70,-0.02,0.06],
    [20.72,Y.arcade+0.2,45.80,8.8,0.96,-0.01,0.04],
    [21.02,Y.arcade+0.2,46.06,7.0,0.86, 0.02,0.03],
    [21.24,Y.arcade+0.2,45.92,4.4,0.74, 0.02,0.05],
    [21.28,Y.arcade+0.2,46.08,2.2,0.58, 0.03,0.06]
  ];
  for(const [px,py,pz,ph,sr,lx,lz] of archClusterPalms) addSculptedPalm(px,py,pz,ph,sr,lx,lz,false,true);

  // Tall Royal palms along Verandah flanking terraces, Courtyard north wall, Poolside & Car Park top terrace (03/06/09.jpg!)
  const porticoPalms=[
    [1.2,Y.arcade,47.2,10.0,1.06,-0.03,0.04],
    [4.4,Y.arcade,46.8,9.6,1.04,-0.04,0.03],
    [7.6,Y.arcade,47.8,10.6,1.10,0.03,0.04],
    [9.4,Y.arcade,46.2,8.8,0.96,0.02,0.04],
    [26.8,Y.arcade,46.4,9.0,0.98,-0.02,0.04],
    [28.6,Y.arcade,47.8,10.2,1.08,0.03,0.03],
    [32.0,Y.arcade,46.6,9.2,1.02,0.04,-0.02],
    [37.8,Y.arcade,47.0,9.4,1.00,0.03,0.03],
    // Dense clustering palms rising directly behind Car Park oval plaque parapet (Finding #20, 06.jpg!)
    [49.5,Y.arcade+0.2,49.8,7.6,0.92,-0.03,0.04],
    [52.8,Y.arcade+0.2,48.8,8.4,0.96, 0.02,0.03],
    [55.2,Y.arcade+0.2,48.0,7.2,0.88,-0.02,0.04],
    [60.8,Y.arcade+0.2,47.2,8.2,0.94, 0.03,0.04],
    [63.8,Y.arcade+0.2,46.4,7.4,0.90, 0.04,0.03],
    [67.2,Y.arcade+0.2,45.5,8.0,0.92, 0.02,0.04],
    // Taller date palms flanking Fountain Courtyard north wall (09.jpg!)
    [11.8,Y.arcade+0.2,11.6,5.8,0.74,0.02,0.03],
    [24.3,Y.arcade+0.2,11.6,6.0,0.76,-0.02,0.03],
    // Poolside resort palms (02.jpg!)
    [-35.0,Y.poolDeck+0.12,-11.5,7.2,0.86,-0.04,0.03],
    [-16.5,Y.poolDeck+0.12,-14.8,6.8,0.82,0.03,0.04],
    [-46.2,Y.poolDeck+0.12,-10.2,6.4,0.80,-0.03,0.03]
  ];
  for(const [px,py,pz,ph,sr,lx,lz] of porticoPalms) addSculptedPalm(px,py,pz,ph,sr,lx,lz,false,false);

  // Finding #20 & #22 (09.jpg!): Chunky-trunk Potted Chinese Fan Palms in Sculpted Classical Terracotta Urns!
  const courtUrnPts=[[10.8,13.4],[25.3,13.4],[10.8,24.2],[25.3,24.2]];
  for(const [ux,uz] of courtUrnPts){
    const um=new T.Mesh(classicalTerraGeo,terraUrnMat);
    um.position.set(ux,Y.arcade+0.50,uz);
    um.scale.set(1.06,1.02,1.06);
    body.add(um);
    addSculptedPalm(ux,Y.arcade+1.28,uz,1.82,1.14,0.01,0.01,true);
  }
  // Additional smaller fan palms along the north courtyard gallery piers (09.jpg!)
  for(const [ux,uz] of [[15.6,12.1],[20.5,12.1]]){
    const um=new T.Mesh(classicalTerraGeo,terraUrnMat);
    um.position.set(ux,Y.arcade+0.50,uz);
    um.scale.set(0.76,0.76,0.76);
    body.add(um);
    addSculptedPalm(ux,Y.arcade+1.08,uz,1.18,0.82,0.01,0.01,true);
  }

  function flushPalms(geo,m,mats){
    if(!mats.length) return;
    const im=new T.InstancedMesh(geo,m,mats.length);
    for(let i=0;i<mats.length;i++) im.setMatrixAt(i,mats[i]);
    im.instanceMatrix.needsUpdate=true;
    im.castShadow=true;
    base.add(im);
  }
  flushPalms(royalFrondGeo,pinnateMat,royalFrondMats);
  flushPalms(fanFrondGeo,fanMat,fanFrondMats);

  // =========================================================================
  // 3. OFFICIAL HK_PROPS.roadside REPULSE BAY ROAD STREETSCAPE & FURNITURE
  // =========================================================================
  const R=window.HK_PROPS.roadside({hk,group:ground,seed:"repulse-bay"});

  // Trim road markings inward from the feathered West/East ends and omit outer south line so ZERO sharp lines float past faded asphalt!
  const innerRoadPts=[[-46,73.2],[-30,73.2],[-8,71.0],[16,67.6],[44,61.0],[64,55.8]];
  R.line(innerRoadPts,{y:0.24,color:"white",width:0.12,dash:2.4,gap:3.6});
  function offsetPath(pts,d){
    return pts.map(([x,z],i)=>{
      const a=pts[Math.max(0,i-1)], b=pts[Math.min(pts.length-1,i+1)];
      const dx=b[0]-a[0], dz=b[1]-a[1], l=Math.hypot(dx,dz)||1;
      return [x+dz/l*d,z-dx/l*d];
    });
  }
  R.line(offsetPath(innerRoadPts,4.45),{y:0.24,color:"yellow",width:0.10});
  R.line(offsetPath(innerRoadPts,4.73),{y:0.24,color:"yellow",width:0.10});

  // Pedestrian crossing stripes & yellow tactile plates at the Repulse Bay Road front grand staircase
  for(let k=0;k<6;k++){
    const sx=15.4+k*1.12, sz=66.5-k*0.17;
    R.line([[sx-0.3,sz-2.4],[sx+0.3,sz+2.4]],{y:0.24,color:"white",width:0.48});
  }
  R.tactile(15.6,62.5,{y:0.32,count:10,turn:0.15});

  // Galvanized HK tubular pedestrian guardrails along north sidewalk curb
  R.rail([[-46,67.8],[-24,67.6],[12.5,62.3]],{y:0.32});
  R.rail([[23.5,60.7],[43.5,55.8]],{y:0.32});
  R.rail([[64.0,50.3],[69.5,48.9]],{y:0.32});

  // HK street lighting columns strictly on north sidewalk
  const lampPts=[[-44,67.8,0.02],[-22,67.2,0.12],[2,63.8,0.15],[32,58.6,0.24],[64,50.0,0.26]];
  for(const [lx,lz,ang] of lampPts) R.lamp(lx,lz,ang,{y:0.32,height:7.2,reach:1.5});

  // Flush iron drainage grates, utility covers & HK red fire hydrant along north curb
  for(const [gx,gz,t] of [[-32,68.2,0.02],[-6,66.2,0.14],[28,60.2,0.24],[46,55.6,0.26]]) R.grate(gx,gz,{y:0.24,turn:t});
  for(const [cx,cz] of [[-20,67.2],[10,63.0],[34,58.4]]) R.cover(cx,cz,{y:0.32,size:0.65});
  R.hydrant(24.4,60.2,{y:0.32,color:"red"});

  R.finish("repulse_bay_roadside");
};
