// Close-up architectural details, Blender 5.2 sculpted assets (9 recipes, 16 total instances),
// Open Piazza circle-mosaic paving, real-time Clock Tower dials, Palladian sunburst tracery,
// Giant Outdoor LED Screen original procedural artwork, permanent HK signage, street trees & night glow
// for Times Square (時代廣場). Loaded ONLY in mapExterior and viewer (never in distant "map").
window.timesSquareDetails=(kit,R)=>{
  const {T,hk,pi,mat,metal,box,tube,beam,edge,tree,body,base,roof,ground}=kit;
  const {
    Y,ANCHORS,
    graniteMain,graniteMid,graniteLight,graniteDark,champagneStone,
    bronzeDark,bronzeGold,signMetal,steelMat,aluMullion,louverDark,
    piazzaStone,stepGranite,ironBlack,lobbyGlow,soffitWarm,innerDark
  }=R;

  const nightEmissives=[];
  function trackNight(m,dayInt,nightInt){
    m.emissiveIntensity=dayInt;
    nightEmissives.push([m,dayInt,nightInt]);
    return m;
  }

  function signPlate(group,w,h,x,y,z,ry,paint,dayInt=0.16,nightInt=0.95,cw=1024,ch=256){
    const map=hk.canvas(cw,ch,paint);
    const m=new T.MeshStandardMaterial({
      map,roughness:0.36,metalness:0.08,
      emissive:0xffffff,emissiveMap:map,emissiveIntensity:dayInt
    });
    trackNight(m,dayInt,nightInt);
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);
    mesh.rotation.y=ry;
    group.add(mesh);
    return mesh;
  }

  // =========================================================================
  // 1. BLENDER 5.2 SCULPTED ASSETS (IDENTICAL INSTANCES IN mapExterior & viewer!)
  // =========================================================================

  // 1a. Octagonal Rosy-Granite Clock Tower Base Plinth (tsClockPlinth × 1)
  // & Domed Bronze Carillon Bell-Cage Superstructure (tsClockDome × 1)
  const [clkX,clkY,clkZ]=ANCHORS.clockPos;
  const clockPlinthMesh=new T.Mesh(window.tsClockPlinth(T),graniteMain);
  clockPlinthMesh.position.set(clkX,clkY,clkZ);
  base.add(clockPlinthMesh);

  const clockDomeMat=metal(0x3b302c,.40);
  const clockDomeMesh=new T.Mesh(window.tsClockDome(T),clockDomeMat);
  clockDomeMesh.position.set(clkX,clkY,clkZ);
  base.add(clockDomeMesh);

  const finialOrb=new T.Mesh(new T.SphereGeometry(0.22,16,12),bronzeGold);
  finialOrb.position.set(clkX,clkY+10.50,clkZ);
  base.add(finialOrb);

  // Clock Tower 4 Luminous White Clock Dials with Real-Time Hong Kong Hands (tick()!)
  const clockHands=[];
  const dialMap=hk.canvas(512,512,(c,W,H)=>{
    const cx=W/2,cy=H/2,r=W*0.47;
    c.fillStyle="#faf8f0";
    c.beginPath(); c.arc(cx,cy,r,0,pi*2); c.fill();
    c.strokeStyle="#c59c48"; c.lineWidth=14;
    c.beginPath(); c.arc(cx,cy,r-10,0,pi*2); c.stroke();
    for(let i=0;i<12;i++){
      const a=i*pi/6;
      const major=(i%3===0);
      c.save(); c.translate(cx,cy); c.rotate(a);
      c.fillStyle="#b8903c";
      c.fillRect(major?-10:-7,-r+22,major?20:14,major?58:44);
      c.restore();
    }
    c.fillStyle="#8a6824";
    c.beginPath(); c.arc(cx,cy,14,0,pi*2); c.fill();
  });
  const dialMat=new T.MeshStandardMaterial({
    map:dialMap,roughness:0.32,metalness:0.04,
    emissive:0xfff6dc,emissiveMap:dialMap,emissiveIntensity:0.28
  });
  trackNight(dialMat,0.28,1.35);
  const handMat=metal(0xbd953e,.45);
  const dialGeo=new T.CircleGeometry(0.82,28);

  for(let ci=0;ci<4;ci++){
    const ang=(45+ci*90)*pi/180;
    const nx=Math.cos(ang), nz=Math.sin(ang);
    const ry=Math.atan2(nx,nz);
    const faceGrp=new T.Group();
    faceGrp.position.set(clkX+nx*2.20, clkY+7.76, clkZ+nz*2.20);
    faceGrp.rotation.y=ry;
    faceGrp.add(new T.Mesh(dialGeo,dialMat));

    const hrPivot=new T.Group();
    const hrBar=new T.Mesh(new T.BoxGeometry(0.085,0.48,0.03),handMat);
    hrBar.position.set(0,0.20,0.035);
    hrPivot.add(hrBar);
    faceGrp.add(hrPivot);

    const minPivot=new T.Group();
    const minBar=new T.Mesh(new T.BoxGeometry(0.062,0.68,0.03),handMat);
    minBar.position.set(0,0.30,0.055);
    minPivot.add(minBar);
    faceGrp.add(minPivot);

    base.add(faceGrp);
    clockHands.push([hrPivot,minPivot]);
  }

  function updateClockHands(){
    const now=new Date(Date.now()+8*3600000);
    const h=now.getUTCHours()%12, m=now.getUTCMinutes();
    const hrAng=-((h+m/60)/12)*pi*2;
    const minAng=-(m/60)*pi*2;
    for(const [hp,mp] of clockHands){
      hp.rotation.z=hrAng;
      mp.rotation.z=minAng;
    }
  }
  updateClockHands();

  // Clock Tower NE Corner Bronze Plaque ("時代廣場 / 1 Matheson Street 勿地臣街1號", curated/15.jpg!)
  {
    const aNE=135*pi/180, nx=Math.cos(aNE), nz=Math.sin(aNE);
    signPlate(base,1.42,1.62,clkX+nx*2.58,clkY+2.65,clkZ+nz*2.58,-pi/4,(c,W,H)=>{
      c.fillStyle="#8a746b"; c.fillRect(0,0,W,H);
      c.strokeStyle="#b89852"; c.lineWidth=14; c.strokeRect(20,20,W-40,H-40);
      c.fillStyle="#244252"; c.fillRect(W*0.26,H*0.14,W*0.48,W*0.48);
      c.strokeStyle="#d6ad52"; c.lineWidth=18; c.strokeRect(W*0.26,H*0.14,W*0.48,W*0.48);
      c.strokeStyle="#d6ad52"; c.lineWidth=12; c.strokeRect(W*0.39,H*0.25,W*0.22,W*0.22);
      c.fillStyle="#e2bd64"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 44px serif"; c.fillText("TIMES",W/2,H*0.21);
      c.fillText("SQUARE",W/2,H*0.48);
      c.fillStyle="#3a2c24"; c.font="700 62px 'Noto Serif CJK TC',serif";
      c.fillText("時 代 廣 場",W/2,H*0.72);
      c.font="600 30px sans-serif";
      c.fillText("1 Matheson Street  勿地臣街 1 號",W/2,H*0.86);
    },0.08,0.55,512,580);
  }

  // 1b. Giant Circular Rosy-Granite Entrance Medallion (tsMedallion × 1)
  // & 3D Bronze Relief Clock Emblem (tsMedallionEmblem × 1) — proud of split cornice, ZERO clipping!
  const medY=14.85, medZ=ANCHORS.mainZ+0.42;
  const medMesh=new T.Mesh(window.tsMedallion(T),graniteLight);
  medMesh.position.set(ANCHORS.mainCenterX,medY,medZ);
  base.add(medMesh);

  const emblemBackMat=mat(0x1f3d4d,.42,.18,{emissive:0x1b465c,emissiveIntensity:0.18});
  trackNight(emblemBackMat,0.18,0.85);
  box(base,emblemBackMat,ANCHORS.mainCenterX,medY,medZ+0.64,2.92,2.92,0.06);

  const emblemBronzeMat=metal(0xd4a250,.48);
  emblemBronzeMat.emissive=new T.Color(0x6e4a12);
  trackNight(emblemBronzeMat,0.14,0.85);
  const emblemMesh=new T.Mesh(window.tsMedallionEmblem(T),emblemBronzeMat);
  emblemMesh.position.set(ANCHORS.mainCenterX,medY,medZ);
  base.add(emblemMesh);

  // 1c. Monumental Semicircular Palladian Stone Architrave Frame (tsArchFrame × 1, extra/01.jpg!)
  const archFrameMesh=new T.Mesh(window.tsArchFrame(T),graniteLight);
  archFrameMesh.position.set(ANCHORS.mainCenterX,14.50,ANCHORS.mainZ+0.06);
  body.add(archFrameMesh);

  // Radial Sunburst & Concentric Ring Aluminum Mullions inside the Semicircular Arched Window (extra/01.jpg!)
  {
    const ax=ANCHORS.mainCenterX, ays=25.90, az=ANCHORS.mainZ+0.12, rMax=6.18;
    for(const rad of [1.45,3.05,4.65,6.05]){
      const segs=24;
      for(let i=0;i<segs;i++){
        const a0=pi*i/segs, a1=pi*(i+1)/segs;
        beam(body,aluMullion,
          [ax+Math.cos(a0)*rad, ays+Math.sin(a0)*rad, az],
          [ax+Math.cos(a1)*rad, ays+Math.sin(a1)*rad, az], 0.085, 0.11);
      }
    }
    for(let i=1;i<=11;i++){
      const a=pi*i/12;
      const r0=(i%2===0)?1.45:3.05;
      beam(body,aluMullion,
        [ax+Math.cos(a)*r0, ays+Math.sin(a)*r0, az],
        [ax+Math.cos(a)*rMax, ays+Math.sin(a)*rMax, az], 0.08, 0.11);
    }
    // Warm golden glow strips behind the arched atrium window & curved bay window at night!
    const archGlowMat=mat(0xffe0a8,.4,0,{emissive:0xffcf7a,emissiveIntensity:0.0});
    trackNight(archGlowMat,0.0,1.25);
    for(let fl=0;fl<4;fl++){
      box(body,archGlowMat,ax,17.2+fl*3.6,az-0.28,10.5,0.65,0.06);
    }
    // Night interior ceiling glow inside the 4-storey curved upper Food Forum bay window (extra/06.jpg!)
    for(const by of [38.8,42.2,45.6,48.8]){
      const ringGlow=new T.Mesh(new T.CylinderGeometry(7.92,7.92,0.32,20,1,true,1.58*pi,0.42*pi),archGlowMat);
      ringGlow.position.set(-6.8,by,18.2);
      body.add(ringGlow);
    }
  }

  // 1d. Triple Parallel Grand Express Escalators (tsEntryEscalator × 1, curated/17.jpg & 18.jpg!)
  const escMesh=new T.Mesh(window.tsEntryEscalator(T),steelMat);
  escMesh.position.set(ANCHORS.mainCenterX,Y.deck,7.60);
  base.add(escMesh);
  const escLightMat=mat(0xfff1cc,.25,0,{emissive:0xffd888,emissiveIntensity:0.65});
  trackNight(escLightMat,0.65,1.85);
  for(const ex of [-3.0,-1.01,1.01,3.0]){
    beam(base,escLightMat,[ANCHORS.mainCenterX+ex,Y.deck+0.78,6.25],[ANCHORS.mainCenterX+ex,Y.deck+9.10,-6.05],0.06,0.08);
  }
  for(const s of [-1,1]){
    box(base,graniteMid,ANCHORS.mainCenterX+s*4.35,Y.deck+0.34,6.40,1.65,0.68,2.20);
  }

  // 1e. Giant 3D Metallic Facade Signage "時代廣場 / TIMES SQUARE" (tsFacadeSign × 1, compare-corner2019.jpg & curated/11.jpg!)
  // Mounted on Tower One's TRUE Matheson/Percival corner face e12 ([-69.71,-5.35]->[-69.58,10.37], outward faces -X ENE!)
  {
    const neFace=edge([-69.71,-5.35],[-69.58,10.37]);
    const signMat3D=metal(0xd2c9bf,.50);
    signMat3D.emissive=new T.Color(0x6e6458);
    trackNight(signMat3D,0.12,1.15);
    const fSignMesh=new T.Mesh(window.tsFacadeSign(T),signMat3D);
    fSignMesh.position.set(...neFace.pt(0,18.40,0.16));
    fSignMesh.rotation.y=neFace.r;
    base.add(fSignMesh);

    // Original abstract Hong Kong geometric art poster inside the +Z piazza vertical showcase frame (no copyrighted ads!)
    const showFace=edge([-66.71,14.36],[-50.37,14.07]);
    const sp=showFace.pt(0,18.80,0.40);
    signPlate(base,9.2,8.8,sp[0],sp[1],sp[2],showFace.r,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,H);
      g.addColorStop(0,"#5a2028"); g.addColorStop(0.55,"#98343c"); g.addColorStop(1,"#3a1822");
      c.fillStyle=g; c.fillRect(0,0,W,H);
      c.strokeStyle="rgba(242,212,148,0.55)"; c.lineWidth=10;
      c.strokeRect(36,36,W-72,H-72);
      c.beginPath(); c.arc(W/2,H*0.44,175,0,pi*2); c.stroke();
      c.strokeStyle="rgba(242,212,148,0.30)"; c.lineWidth=5;
      c.beginPath(); c.arc(W/2,H*0.44,230,0,pi*2); c.stroke();
      c.fillStyle="#f6dfa8"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 62px 'Noto Serif CJK TC',serif"; c.fillText("時 代 藝 廊",W/2,H*0.44);
      c.font="600 30px Georgia,serif"; c.fillText("CAUSEWAY BAY ARTS PAVILION",W/2,H*0.76);
    },0.22,0.92,640,612);
  }

  // 1f. 3D Gold Flagship Signage "連卡佛 Lane Crawford" (tsLaneCrawfordSign × 1, refs/24.jpg & extra/09.jpg!)
  // edge(lcA, lcB) has outward +t pointing (-X, +Z) straight into Open Piazza!
  const lc=edge(ANCHORS.lcA,ANCHORS.lcB);
  {
    const lcGoldMat=metal(0xdeb658,.48);
    lcGoldMat.emissive=new T.Color(0x7c5814);
    trackNight(lcGoldMat,0.22,1.20);
    const lcSignMesh=new T.Mesh(window.tsLaneCrawfordSign(T),lcGoldMat);
    lcSignMesh.position.set(...lc.pt(0,7.20,1.22));
    lcSignMesh.rotation.y=lc.r;
    base.add(lcSignMesh);
  }

  // 1g. Ornate Curved Scroll Cast-Iron Street Lamps (tsStreetLamp × 8 via InstancedMesh!)
  const lampSpecs=[
    [-70.5, 0.0, 32.6, 0.0],    // Russell St near Clock Tower
    [-51.0, 0.0, 32.6, 0.0],    // Russell St mid-Open Piazza
    [-31.0, 0.0, 32.6, 0.0],    // Russell St opposite Main Entrance
    [-11.5, 0.0, 32.6, 0.0],    // Russell St near Lane Crawford corner
    [ 18.0, 0.0, 33.4, 0.0],    // Russell St West Wing
    [ 44.0, 0.0, 33.4, 0.0],    // Russell St near Canal Rd East
    [-81.5, 0.0,  9.0,-1.00],   // Matheson St south of Clock Tower
    [-61.0, 0.0,-22.0,-1.00],   // Matheson St south of Side Entrance (clear of entrance steps!)
  ];
  const lampGeo=window.tsStreetLamp(T);
  const lampInst=new T.InstancedMesh(lampGeo,ironBlack,lampSpecs.length);
  const lampBulbMat=mat(0xfff5d8,.15,0,{emissive:0xffdfa0,emissiveIntensity:0.35});
  trackNight(lampBulbMat,0.35,2.40);
  const dummy=new T.Object3D();
  lampSpecs.forEach(([lx,ly,lz,ry],i)=>{
    dummy.position.set(lx,ly,lz);
    dummy.rotation.set(0,ry,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    lampInst.setMatrixAt(i,dummy.matrix);
    const gx=lx+Math.sin(ry)*1.18, gz=lz+Math.cos(ry)*1.18;
    const bulb=new T.Mesh(new T.SphereGeometry(0.16,10,8),lampBulbMat);
    bulb.position.set(gx,ly+5.66,gz);
    ground.add(bulb);
  });
  lampInst.computeBoundingBox(); lampInst.computeBoundingSphere();
  base.add(lampInst);

  // =========================================================================
  // 2. GIANT OUTDOOR LED SCREEN (ORIGINAL PROCEDURAL HK ARTWORK — ZERO ADS!)
  // =========================================================================
  {
    const ledPos=lc.pt(0,16.18,2.48);
    signPlate(base,12.80,8.20,ledPos[0],ledPos[1],ledPos[2],lc.r,(c,W,H)=>{
      c.fillStyle="#e4e3df"; c.fillRect(0,0,W,H);
      c.fillStyle="#181e26"; c.fillRect(42,36,W-84,H-106);

      const sx=50, sy=44, sw=W-100, sh=H-122;
      const g=c.createLinearGradient(sx,sy,sx+sw,sy+sh);
      g.addColorStop(0,"#0d274c"); g.addColorStop(0.45,"#1a5c9e");
      g.addColorStop(0.75,"#36a0c8"); g.addColorStop(1,"#e0894a");
      c.fillStyle=g; c.fillRect(sx,sy,sw,sh);

      const sun=c.createRadialGradient(sx+sw*0.72,sy+sh*0.36,12,sx+sw*0.72,sy+sh*0.36,185);
      sun.addColorStop(0,"rgba(255,244,200,0.96)");
      sun.addColorStop(0.35,"rgba(255,190,96,0.55)");
      sun.addColorStop(1,"rgba(255,160,80,0)");
      c.fillStyle=sun; c.fillRect(sx,sy,sw,sh);

      const r=hk.rng(199404);
      c.fillStyle="rgba(12,28,52,0.72)";
      for(let x=sx;x<sx+sw;x+=28){
        const bh=48+r()*185;
        c.fillRect(x,sy+sh*0.74-bh,24,bh);
        c.fillStyle="rgba(255,232,165,0.68)";
        for(let wy=sy+sh*0.72-bh+10;wy<sy+sh*0.72;wy+=14){
          if(r()>0.35) c.fillRect(x+4,wy,16,5);
        }
        c.fillStyle="rgba(12,28,52,0.72)";
      }
      const wg=c.createLinearGradient(0,sy+sh*0.74,0,sy+sh);
      wg.addColorStop(0,"#0e2e52"); wg.addColorStop(1,"#08182c");
      c.fillStyle=wg; c.fillRect(sx,sy+sh*0.74,sw,sh*0.26);
      for(let i=0;i<90;i++){
        c.fillStyle=i%3===0?"rgba(255,220,130,0.55)":"rgba(120,220,255,0.45)";
        c.fillRect(sx+r()*sw,sy+sh*(0.76+r()*0.22),18+r()*46,3);
      }
      c.fillStyle="#ffffff"; c.textAlign="left"; c.textBaseline="middle";
      c.font="700 44px 'Noto Sans CJK TC',sans-serif";
      c.fillText("銅鑼灣 · 維港光影",sx+38,sy+82);
      c.fillStyle="#ffd880"; c.font="600 24px sans-serif";
      c.fillText("CAUSEWAY BAY · HONG KONG",sx+40,sy+128);

      c.fillStyle="#5a5652"; c.font="700 28px 'Noto Serif CJK TC',serif"; c.textAlign="left";
      c.fillText("時代廣場",56,H-34);
      c.textAlign="right"; c.font="700 28px Georgia,serif";
      c.fillText("Times Square",W-56,H-34);
      c.fillStyle="#9c7a38"; c.fillRect(W/2-18,H-50,36,32);
    },0.56,1.55,1024,660);

    // Overhead dark LED floodlight fixtures mounted under the Lane Crawford cornice overhang (refs/24.jpg!)
    for(let u=-6.5;u<=6.5;u+=2.6){
      lc.panel(base,ironBlack,u,9.25,2.20,0.46,0.34,0.42);
    }
    // Vertical red "食通天 FOOD FORUM" permanent blade sign on right edge of Lane Crawford (refs/24.jpg & extra/09.jpg!)
    const ffPos=lc.pt(8.40,7.25,1.25);
    signPlate(base,1.35,4.15,ffPos[0],ffPos[1],ffPos[2],lc.r,(c,W,H)=>{
      c.fillStyle="#a82022"; c.fillRect(0,0,W,H);
      c.fillStyle="#f8f2e8"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 135px 'Noto Serif CJK TC',serif";
      c.fillText("食",W/2,H*0.18); c.fillText("通",W/2,H*0.42); c.fillText("天",W/2,H*0.66);
      c.font="700 32px sans-serif"; c.fillText("FOOD",W/2,H*0.84); c.fillText("FORUM",W/2,H*0.92);
    },0.24,1.15,220,680);
  }

  // =========================================================================
  // 3. OPEN PIAZZA ICONIC CONCENTRIC CIRCLE GRANITE PAVING (curated/05 & extra/08.jpg!)
  // =========================================================================
  {
    const tileTex=hk.canvas(256,256,(c,W,H)=>{
      c.fillStyle="#977b72"; c.fillRect(0,0,W,H);
      c.strokeStyle="rgba(70,52,46,0.36)"; c.lineWidth=3;
      c.strokeRect(2,2,W-4,H-4);
      const cx=W/2,cy=H/2;
      c.fillStyle="#d5c9c1";
      c.beginPath(); c.arc(cx,cy,92,0,pi*2); c.fill();
      c.strokeStyle="#8b7067"; c.lineWidth=5;
      c.beginPath(); c.arc(cx,cy,92,0,pi*2); c.stroke();
      c.strokeStyle="rgba(120,98,90,0.45)"; c.lineWidth=3;
      for(const rr of [32,58,76]){
        c.beginPath(); c.arc(cx,cy,rr,0,pi*2); c.stroke();
      }
      for(let i=0;i<16;i++){
        const a=i*pi/8;
        c.beginPath(); c.moveTo(cx+Math.cos(a)*32,cy+Math.sin(a)*32);
        c.lineTo(cx+Math.cos(a)*92,cy+Math.sin(a)*92); c.stroke();
      }
    });
    tileTex.wrapS=tileTex.wrapT=T.RepeatWrapping;
    tileTex.repeat.set(17,6);
    const piazzaMosaicMat=new T.MeshStandardMaterial({
      map:tileTex,roughness:0.84,metalness:0.02,
      polygonOffset:true,polygonOffsetFactor:-1
    });
    const mosaicMesh=new T.Mesh(new T.PlaneGeometry(61.0,19.2).rotateX(-pi/2),piazzaMosaicMat);
    mosaicMesh.position.set(-41.5,Y.deck+0.015,19.8);
    ground.add(mosaicMesh);
  }

  // =========================================================================
  // 4. PERMANENT REAL SIGNAGE AROUND ALL FACADES & STREET CORNERS
  // =========================================================================

  // 4a. Matheson Street Covered Side Entrance Dark Granite Fascia ("TIMES / SQUARE / 時代廣場", extra/03 & 05.jpg!)
  // Positioned at u=+9.4 right over the OPEN covered breezeway so visitors walk cleanly up 3 steps straight inside!
  {
    const matEdge=edge([-49.21,-31.95],[-69.71,-5.35]);
    matEdge.panel(base,graniteDark,9.4,9.35,0.22,12.6,5.40,0.45);
    for(const s of [-1,1]){
      matEdge.panel(base,graniteLight,9.4+s*6.85,6.10,0.35,1.25,11.8,0.85);
      matEdge.panel(base,graniteLight,9.4+s*6.85,6.60,0.48,1.55,0.65,1.15);
    }
    for(let s=0;s<3;s++){
      matEdge.panel(ground,stepGranite,9.4,(3-s)*0.125,0.75+s*0.42,12.8,(3-s)*0.25,0.46);
    }
    const mp=matEdge.pt(9.4,9.35,0.48);
    signPlate(base,11.2,4.8,mp[0],mp[1],mp[2],matEdge.r,(c,W,H)=>{
      c.fillStyle="#35312f"; c.fillRect(0,0,W,H);
      c.strokeStyle="rgba(255,255,255,0.08)"; c.lineWidth=2;
      for(let x=0;x<W;x+=128){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}
      for(let y=0;y<H;y+=128){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
      c.fillStyle="#eaeae6"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 104px Georgia,serif"; c.fillText("T I M E S",W/2,H*0.26);
      c.fillText("S Q U A R E",W/2,H*0.52);
      c.font="700 92px 'Noto Serif CJK TC',serif"; c.fillText("時  代  廣  場",W/2,H*0.79);
    },0.16,0.95,1024,440);
  }

  // 4b. MTR Causeway Bay Station Exit A ("銅鑼灣站 Causeway Bay Station" + red MTR roundel, curated/09.jpg!)
  {
    const mtrPos=[-68.6, 3.60, 12.10];
    signPlate(base,3.20,1.45,mtrPos[0],mtrPos[1],mtrPos[2],-pi/4,(c,W,H)=>{
      c.fillStyle="#7e726c"; c.fillRect(0,0,W,H);
      c.fillStyle="#241e1c"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 96px 'Noto Serif CJK TC',serif"; c.fillText("銅 鑼 灣 站",W/2,H*0.36);
      c.font="700 48px sans-serif"; c.fillText("Causeway Bay Station",W/2,H*0.74);
    },0.06,0.55,640,290);
    box(base,aluMullion,-69.85,4.95,12.65,0.85,0.75,0.22,-pi/4);
    signPlate(base,0.78,0.68,-69.98,4.95,12.78,-pi/4,(c,W,H)=>{
      c.fillStyle="#d5d8dc"; c.fillRect(0,0,W,H);
      c.fillStyle="#a61c34"; c.beginPath(); c.ellipse(W/2,H/2,W*0.36,H*0.38,0,0,pi*2); c.fill();
      c.strokeStyle="#ffffff"; c.lineWidth=18;
      c.beginPath(); c.moveTo(W/2,H*0.20); c.lineTo(W/2,H*0.80); c.stroke();
      c.beginPath(); c.arc(W*0.34,H*0.50,H*0.22,-1.1,1.1); c.stroke();
      c.beginPath(); c.arc(W*0.66,H*0.50,H*0.22,pi-1.1,pi+1.1); c.stroke();
    },0.22,1.25,256,220);
  }

  // 4c. Tower Two SW Corner & NW Corner Permanent "TIMES SQUARE 時代廣場" Signs (refs/27.jpg & extra/02.jpg!)
  {
    const swFace=edge([59.38,-6.12],[30.35,-33.08]); // outward faces (+X, -Z) SW!
    const sp=swFace.pt(0,19.4,0.80);
    signPlate(body,11.6,7.4,sp[0],sp[1],sp[2],swFace.r,(c,W,H)=>{
      c.fillStyle="#a69087"; c.fillRect(0,0,W,H);
      c.fillStyle="#3a322d"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 132px Georgia,serif"; c.fillText("TIMES",W/2,H*0.24);
      c.fillText("SQUARE",W/2,H*0.53);
      c.font="700 108px 'Noto Serif CJK TC',serif"; c.fillText("時  代  廣  場",W/2,H*0.82);
    },0.06,0.58,768,480);

    // NW corner vertical "時 代 廣 場": edge([48.56,32.26],[59.72,17.36]) has outward +t pointing (+X, +Z) NW!
    const nwFace=edge([48.56,32.26],[59.72,17.36]);
    const np=nwFace.pt(0,30.0,0.18);
    signPlate(body,4.8,19.5,np[0],np[1],np[2],nwFace.r,(c,W,H)=>{
      c.fillStyle="#a69087"; c.fillRect(0,0,W,H);
      c.fillStyle="#3e3632"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 175px 'Noto Serif CJK TC',serif";
      ["時","代","廣","場"].forEach((ch,i)=>c.fillText(ch,W/2,H*(0.15+i*0.23)));
    },0.06,0.65,280,1024);
  }

  // 4d. Iconic Open Piazza Wayfinding Totems ("city'super B1" red/green totems, extra/08.jpg & refs/24.jpg!)
  for(const [tx,tz,bgCol] of [[-10.2,28.8,"#b82228"],[-8.4,29.5,"#2e6e44"]]){
    box(base,mat(bgCol,.45,.08),tx,Y.deck+2.15,tz,0.75,3.40,0.18,-0.65);
    tube(base,steelMat,tx,Y.deck+0.45,tz,0.06,0.90,0.06,8);
    signPlate(base,0.72,3.10,tx-0.08,Y.deck+2.15,tz+0.09,-0.65,(c,W,H)=>{
      c.fillStyle=bgCol; c.fillRect(0,0,W,H);
      c.save(); c.translate(W/2,H*0.42); c.rotate(-pi/2);
      c.fillStyle="#ffffff"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 88px sans-serif"; c.fillText("city'super",0,0);
      c.restore();
      c.fillStyle="#ffffff"; c.textAlign="center"; c.font="700 72px sans-serif";
      c.fillText("B1",W/2,H*0.88);
    },0.16,0.95,160,640);
  }

  // 4e. Authentic Hong Kong Official Street Nameplates (羅素街 Russell St, 勿地臣街 Matheson St, 霎東街 Sharp St East)
  function hkStreetSign(x,y,z,ry,zh,en){
    box(base,mat(0x282b2e,.6,.1),x,y,z,1.90,0.68,0.08,ry);
    const ox=Math.sin(ry)*0.05, oz=Math.cos(ry)*0.05;
    signPlate(base,1.82,0.60,x+ox,y,z+oz,ry,(c,W,H)=>{
      c.fillStyle="#f4f3ee"; c.fillRect(0,0,W,H);
      c.strokeStyle="#1a1c1e"; c.lineWidth=14; c.strokeRect(10,10,W-20,H-20);
      c.fillStyle="#181a1c"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 92px 'Noto Sans CJK TC',sans-serif"; c.fillText(zh,W/2,H*0.36);
      c.font="700 52px sans-serif"; c.fillText(en,W/2,H*0.76);
    },0.05,0.45,512,180);
  }
  hkStreetSign(-64.2, 4.40, 14.32, 0.0,   "羅 素 街",   "RUSSELL ST");
  hkStreetSign(-69.92,4.40,  7.20,-pi/2,  "勿 地 臣 街","MATHESON ST");
  hkStreetSign( 46.5, 4.40,-33.42, pi,    "霎 東 街",   "SHARP ST EAST");

  // =========================================================================
  // 5. VERIFIED STREET TREES, TRAFFIC SIGNALS, GUARDRAILS & NIGHT DOWNLIGHTS
  // =========================================================================
  const treeCoords=[
    [-64.5, 31.8, 5.4], [-49.5, 31.8, 5.6], [-34.5, 31.8, 5.5], [-19.5, 31.8, 5.8],
    [-4.5,  31.6, 5.4], [-78.5, 10.5, 6.2], [-73.5,  1.5, 5.8]
  ];
  for(const [tx,tz,th] of treeCoords){
    box(ground,graniteMid,tx,0.22,tz,1.65,0.44,1.65);
    box(ground,mat(0x3a2e25,.95,.01),tx,0.45,tz,1.35,0.06,1.35);
    tree(ground,tx,0.42,tz,th);
  }

  for(const [px,pz,ry] of [[-83.2,29.5,-0.5],[-76.8,32.2,0.0],[-86.5,19.0,-0.9]]){
    tube(ground,ironBlack,px,1.90,pz,0.075,3.80,0.075,8);
    box(ground,ironBlack,px,3.25,pz,0.34,0.95,0.32,ry);
    const sigGreen=mat(0x20d878,.2,0,{emissive:0x18e070,emissiveIntensity:0.85});
    box(ground,sigGreen,px+Math.sin(ry)*0.18,3.05,pz+Math.cos(ry)*0.18,0.16,0.18,0.04,ry);
  }
  {
    const railEdge=edge([-88.2,17.5],[-76.5,1.0]);
    railEdge.panel(ground,ironBlack,0,0.98,0,railEdge.w,0.06,0.06);
    railEdge.panel(ground,ironBlack,0,0.52,0,railEdge.w,0.05,0.05);
    const nP=Math.ceil(railEdge.w/2.0);
    for(let i=0;i<=nP;i++) railEdge.panel(ground,ironBlack,-railEdge.w/2+railEdge.w*i/nP,0.50,0,0.06,1.00,0.06);
  }

  const downMat=mat(0xfff4d6,.2,0,{emissive:0xffdfa0,emissiveIntensity:0.85});
  trackNight(downMat,0.85,2.05);
  for(let dx=-44;dx<=-22;dx+=4.4){
    for(const dz of [8.2,4.5,0.8]){
      tube(base,downMat,dx,Y.colTop-0.25,dz,0.16,0.04,0.16,10);
    }
  }
  for(const [dx,dz] of [[-64,8],[-58,8],[-52,8],[-63,2],[-56,2],[-60,-5],[-54,-5]]){
    tube(base,downMat,dx,6.42,dz,0.18,0.04,0.18,10);
  }

  return {
    tick:updateClockHands,
    setNight:isNight=>{
      for(const [m,dI,nI] of nightEmissives) m.emissiveIntensity=isNight?nI:dI;
    }
  };
};
