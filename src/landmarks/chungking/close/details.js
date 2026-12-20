// Close-up architectural details, Blender 5.2 sculpted assets, walk-in arcade interior,
// procedural signage graphics, alley mechanical clusters, and Nathan Road street furniture
// for Chungking Mansions (重慶大廈). Loaded ONLY in mapExterior and viewer (never in distant "map").
window.chungkingDetails=(kit,R)=>{
  const {T,hk,pi,mat,metal,box,tube,beam,body,base,roof,ground}=kit;
  const {
    Y,Z_FRONT,Z_POD,BAYS,
    parapetCol,darkConcrete,
    brassGold,bronzeFrame,steelMat,aluMullion,darkMullion,
    awningTaupe,awningYellow,awningAmber,ductMetal,
    innerDark,warmLit,arcadeGlow
  }=R;

  function signPlate(group,w,h,x,y,z,ry,paint,emissiveInt=0.22,cw=1024,ch=256){
    const map=hk.canvas(cw,ch,paint);
    const m=new T.MeshStandardMaterial({
      map,roughness:0.38,metalness:0.06,
      emissive:0xffffff,emissiveMap:map,emissiveIntensity:emissiveInt
    });
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);
    mesh.rotation.y=ry;
    group.add(mesh);
    return m;
  }

  // =========================================================================
  // 1. BLENDER 5.2 SCULPTED ASSETS (identical instance counts in mapExterior & viewer!)
  // =========================================================================

  // 1a. Polished speckled dark green-black granite texture for ckPortalCanopy (09_may2021_sign.jpg)
  const graniteMap=hk.canvas(512,512,(c,W,H)=>{
    c.fillStyle="#1d2523"; c.fillRect(0,0,W,H);
    const r=hk.rng(196101);
    for(let i=0;i<6500;i++){
      const x=r()*W,y=r()*H,rad=0.6+r()*2.2;
      const v=Math.floor(24+r()*48);
      c.fillStyle=`rgba(${v},${v+7},${v+4},${0.25+r()*0.45})`;
      c.fillRect(x,y,rad,rad);
    }
    c.strokeStyle="rgba(8,10,10,0.65)"; c.lineWidth=3;
    for(let i=1;i<6;i++){ c.beginPath(); c.moveTo(W*i/6,0); c.lineTo(W*i/6,H); c.stroke(); }
  });
  const portalGraniteMat=new T.MeshStandardMaterial({
    map:graniteMap,color:0x323b39,roughness:0.26,metalness:0.14
  });

  // 1b. Attach ckPortalCanopy (1 instance) & ckPortalSign (1 instance) at Main Entrance Bay 5!
  const canopyMesh=new T.Mesh(window.ckPortalCanopy(T),portalGraniteMat);
  canopyMesh.position.set(BAYS.mainX,Y.gfClear,Z_POD);
  base.add(canopyMesh);

  const portalBrassMat=metal(0xdeb962,.48);
  portalBrassMat.emissive=new T.Color(0x523b12);
  portalBrassMat.emissiveIntensity=0.18;
  const signMesh=new T.Mesh(window.ckPortalSign(T),portalBrassMat);
  signMesh.position.set(BAYS.mainX,Y.gfClear,Z_POD);
  base.add(signMesh);

  // 14 warm glowing recessed LED downlight lenses seated inside ckPortalSign's 14 brass bezels
  const downlightMat=mat(0xfff4d6,.2,0,{emissive:0xffe4a8,emissiveIntensity:1.15});
  for(const rowD of [0.48,1.08]){
    for(let j=0;j<7;j++){
      tube(base,downlightMat,BAYS.mainX-2.70+j*0.90,Y.gfClear+0.075,Z_POD+rowD,0.052,0.02,0.052,12);
    }
  }

  // 1c. Attach ckCkeEscalator (1 instance) inside the open CKE 重慶站 Escalator Portal (Bay 4)
  const escMat=metal(0x9ca4ad,.38);
  const escMesh=new T.Mesh(window.ckCkeEscalator(T),escMat);
  escMesh.position.set(BAYS.ckeX,0.0,Z_POD-0.08);
  base.add(escMesh);
  for(const bu of [-1.42,0.0,1.42]){
    beam(base,darkMullion,[BAYS.ckeX+bu,0.97,Z_POD-0.38],[BAYS.ckeX+bu,4.57,Z_POD-5.78],0.11,0.06);
  }
  box(base,arcadeGlow,BAYS.ckeX,4.35,Z_POD-6.60,3.50,1.15,0.12);
  box(base,mat(0xd8d6d0,.68,.04),BAYS.ckeX-1.80,2.15,Z_POD-3.2,0.10,4.30,6.60);
  box(base,mat(0xd8d6d0,.68,.04),BAYS.ckeX+1.80,2.15,Z_POD-3.2,0.10,4.30,6.60);
  box(base,mat(0xe6e4de,.65,.04),BAYS.ckeX,4.28,Z_POD-3.2,3.68,0.08,6.60);

  // 1d. Attach ckSignTruss (2 instances via InstancedMesh!) on North & South podium corners
  const trussGeo=window.ckSignTruss(T);
  const trussInst=new T.InstancedMesh(trussGeo,steelMat,2);
  const dummy=new T.Object3D();
  dummy.position.set(-27.48,4.85,Z_FRONT-1.05);
  dummy.rotation.set(0,-pi/2,0);
  dummy.scale.set(1,1,1);
  dummy.updateMatrix();
  trussInst.setMatrixAt(0,dummy.matrix);
  dummy.position.set(9.32,4.85,Z_FRONT-1.05);
  dummy.rotation.set(0,pi/2,0);
  dummy.scale.set(1,1,1);
  dummy.updateMatrix();
  trussInst.setMatrixAt(1,dummy.matrix);
  trussInst.computeBoundingBox(); trussInst.computeBoundingSphere();
  base.add(trussInst);

  // 1e. Attach ckShopAwning (3 instances: Bay 3 taupe, Bay 6 golden yellow, Bay 7 amber ochre)
  const awningGeo=window.ckShopAwning(T);
  for(const [ax,amat] of [[BAYS.b3X,awningTaupe],[BAYS.b6X,awningYellow],[BAYS.b7X,awningAmber]]){
    const m=new T.Mesh(awningGeo,amat);
    m.position.set(ax,3.46,Z_POD+0.02);
    base.add(m);
  }

  // 1f. Attach ckAcRack (14 instances via InstancedMesh!) along North alley, South alleys & courtyard walls
  const acRackGeo=window.ckAcRack(T);
  const acSpecs=[
    // North service alley (x = -27.52, facing -X, ry = -pi/2) — 6 dense clustered racks in foreground & mid-alley
    [-27.52, 4.4, 39.0, -pi/2], [-27.52, 7.6, 33.0, -pi/2],
    [-27.52, 4.6, 27.0, -pi/2], [-27.52, 7.8, 20.0, -pi/2],
    [-27.52, 5.0, 10.5, -pi/2], [-27.52, 7.8, -8.0, -pi/2],
    // South alleys (x = +9.37 & x = +33.02, facing +X, ry = +pi/2) — 4 racks
    [  9.37, 5.2, 34.0,  pi/2], [  9.37, 8.2, 24.0,  pi/2],
    [ 33.02, 5.0,  4.0,  pi/2], [ 33.02, 7.8,-24.0,  pi/2],
    // Courtyard 3/F terrace walls between A, B, D — 4 racks
    [-19.0, 13.0, 19.88, pi],   [ -2.0, 13.0, 19.88, pi],
    [-12.0, 13.0, 15.16,  0],   [ 18.0, 13.0, 15.58,  0],
  ];
  const acInst=new T.InstancedMesh(acRackGeo,ductMetal,acSpecs.length);
  acSpecs.forEach(([x,y,z,ry],i)=>{
    dummy.position.set(x,y,z);
    dummy.rotation.set(0,ry,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    acInst.setMatrixAt(i,dummy.matrix);
  });
  acInst.computeBoundingBox(); acInst.computeBoundingSphere();
  body.add(acInst);

  // =========================================================================
  // 2. WALK-IN GROUND-FLOOR ARCADE INTERIOR (09_may2021_sign.jpg & 16_ralfr_118_arcade.jpg)
  // =========================================================================
  box(base,darkMullion,BAYS.mainX,3.08,44.60,3.60,0.72,0.14);
  const entranceBannerMat=signPlate(base,3.44,0.62,BAYS.mainX,3.08,44.68,0,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,W,0);
    g.addColorStop(0,"#163a68"); g.addColorStop(0.5,"#2662a8"); g.addColorStop(1,"#163a68");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    c.fillStyle="#ffe799"; c.font="bold 54px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("重慶大廈商場  CHUNGKING MANSIONS ARCADE",W/2,H*0.37,W*0.92);
    c.fillStyle="#d7ecff"; c.font="bold 38px sans-serif";
    c.fillText("A · B · C · D · E  座升降機大堂   BLOCKS A–E LIFTS",W/2,H*0.74,W*0.92);
  },0.85,1024,200);

  // Rear arcade lift lobby glowing header sign at z = 28.56 (clearly legible looking into portal!)
  const neonMats=[entranceBannerMat];
  neonMats.push(signPlate(base,3.40,0.75,BAYS.mainX,2.50,28.58,0,(c,W,H)=>{
    c.fillStyle="#182c48"; c.fillRect(0,0,W,H);
    c.strokeStyle="#e5be64"; c.lineWidth=8; c.strokeRect(8,8,W-16,H-16);
    c.fillStyle="#ffe89c"; c.font="bold 68px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("A 座升降機  BLOCK A LIFTS",W/2,H*0.52,W*0.90);
  },0.85,768,180));

  for(const side of [-1,1]){
    const wx=BAYS.mainX+side*2.82;
    const ry=side<0?pi/2:-pi/2;
    neonMats.push(signPlate(base,2.60,0.72,wx-side*0.04,2.85,43.2,ry,(c,W,H)=>{
      c.fillStyle=side<0?"#0c1836":"#1a1228"; c.fillRect(0,0,W,H);
      c.strokeStyle="#ffcf54"; c.lineWidth=10; c.strokeRect(10,10,W-20,H-20);
      c.fillStyle="#ffffff"; c.font="bold 94px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
      c.fillText(side<0?"EXCHANGE  $ ¥":"CHANGE  € £ $",W/2,H*0.52,W*0.88);
    },0.92,512,160));
    neonMats.push(signPlate(base,0.52,1.65,wx-side*0.05,1.65,45.35,ry,(c,W,H)=>{
      c.fillStyle="#101218"; c.fillRect(0,0,W,H);
      const syms=[["$","#3ea6ff"],["¥","#ff4655"],["€","#48d4ff"],["£","#ffd24a"]];
      c.font="bold 104px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
      syms.forEach(([s,col],idx)=>{ c.fillStyle=col; c.fillText(s,W/2,H*(0.15+idx*0.23),W*0.82); });
    },0.95,180,512));
    for(let k=0;k<4;k++){
      const sz=40.6-k*3.0;
      box(base,innerDark,wx,1.80,sz,0.14,2.10,2.50);
      box(base,warmLit,wx-side*0.04,1.90,sz,0.06,1.65,2.20);
      box(base,mat(k%2?0x226a48:0x9c2c24,.45,.06),wx-side*0.08,2.95,sz,0.10,0.44,2.45);
    }
  }
  for(let cz=44.0;cz>=29.5;cz-=1.8){
    for(const sx of [-1.25,1.25]){
      tube(base,arcadeGlow,BAYS.mainX+sx,3.62,cz,0.11,0.04,0.11,10);
    }
  }
  // Iconic silver-on-white "Nathan Road / 36-44" address plaque on left granite portal jamb
  signPlate(base,0.46,0.22,BAYS.mainX-3.18,1.58,Z_POD+0.86,0,(c,W,H)=>{
    c.fillStyle="#eceef0"; c.fillRect(0,0,W,H);
    c.strokeStyle="#303438"; c.lineWidth=8; c.strokeRect(6,6,W-12,H-12);
    c.fillStyle="#181c20"; c.font="bold 54px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("Nathan Road",W/2,H*0.34,W*0.86);
    c.font="bold 64px sans-serif"; c.fillText("36-44",W/2,H*0.72,W*0.86);
  },0.06,384,192);

  // =========================================================================
  // 3. GIANT CENTRAL 1/F–2/F LED SCREEN & VERIFIED PERMANENT SHOP SIGNAGE (2024 PHOTOS)
  // Permanent tenant/building signs restored faithfully per AGENTS.md (01_apr2024_facade.jpg,
  // 02_oct2024_front.jpg, 03_sep2024_street.jpg, 14_feb2023_bus07.jpg); changing commercial
  // LED video ads & floral campaign posters use original procedural artwork.
  // =========================================================================
  const giantLedMat=signPlate(base,21.60,4.20,-10.85,8.28,Z_POD+0.23,0,(c,W,H)=>{
    // Original vibrant 3-panel Nathan Road harbour/cityscape digital display + authentic blue news/weather ticker
    const g=c.createLinearGradient(0,0,W,H*0.82);
    g.addColorStop(0,"#142152"); g.addColorStop(0.28,"#2b4d96");
    g.addColorStop(0.50,"#d87236"); g.addColorStop(0.74,"#1f5b8f"); g.addColorStop(1,"#16265c");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    // Warm sunset harbour horizon & glowing skyline blocks across the 3 LED panels
    const sun=c.createRadialGradient(W*0.50,H*0.42,10,W*0.50,H*0.42,W*0.26);
    sun.addColorStop(0,"rgba(255,232,150,0.85)"); sun.addColorStop(0.55,"rgba(242,118,58,0.45)"); sun.addColorStop(1,"rgba(24,42,96,0)");
    c.fillStyle=sun; c.fillRect(0,0,W,H*0.82);
    // Stylized Kowloon / Victoria Harbour tower silhouettes & coloured neon accents
    for(let i=0;i<38;i++){
      const bx=18+i*40, bh=50+((i*67)%135);
      c.fillStyle=i%3===0?"rgba(12,20,44,0.68)":"rgba(18,30,62,0.55)";
      c.fillRect(bx,H*0.82-bh,28,bh);
      c.fillStyle=i%2===0?"rgba(255,222,126,0.55)":"rgba(116,226,255,0.50)";
      for(let wy=H*0.80-bh+10;wy<H*0.79;wy+=18) c.fillRect(bx+5,wy,18,6);
    }
    // Crisp panel divider accents & original HK landmark cultural event graphics
    c.fillStyle="rgba(10,16,38,0.42)";
    c.fillRect(W*0.03,H*0.10,W*0.28,H*0.64);
    c.fillRect(W*0.69,H*0.10,W*0.28,H*0.64);
    c.strokeStyle="rgba(255,212,106,0.75)"; c.lineWidth=4;
    c.strokeRect(W*0.03,H*0.10,W*0.28,H*0.64);
    c.strokeRect(W*0.69,H*0.10,W*0.28,H*0.64);
    c.textAlign="center"; c.textBaseline="middle";
    c.fillStyle="#ffe89c"; c.font="bold 64px sans-serif";
    c.fillText("尖沙咀 · 維港光影",W*0.17,H*0.33,W*0.25);
    c.fillStyle="#ffffff"; c.font="bold 34px sans-serif";
    c.fillText("HARBOUR ARTS FESTIVAL",W*0.17,H*0.56,W*0.25);
    c.fillStyle="#ffffff"; c.font="bold 84px sans-serif";
    c.fillText("彌敦道 · 尖沙咀",W*0.50,H*0.34,W*0.34);
    c.fillStyle="#fff2b8"; c.font="bold 42px sans-serif";
    c.fillText("NATHAN ROAD  ·  TSIM SHA TSUI",W*0.50,H*0.60,W*0.34);
    c.fillStyle="#8ce6ff"; c.font="bold 62px sans-serif";
    c.fillText("香港城市文化季",W*0.83,H*0.33,W*0.25);
    c.fillStyle="#ffffff"; c.font="bold 34px sans-serif";
    c.fillText("KOWLOON NIGHT MARKET",W*0.83,H*0.56,W*0.25);
    // Royal-blue ticker strip as in 02_oct2024_front.jpg; its news and weather change, so the text is an original placeholder
    c.fillStyle="#0d3ea8"; c.fillRect(0,H*0.82,W,H*0.18);
    c.fillStyle="#d81b38"; c.fillRect(0,H*0.82,110,H*0.18);
    c.fillStyle="#ffffff"; c.font="bold 28px sans-serif";
    c.fillText("尖沙咀",55,H*0.91,96);
    c.font="bold 28px sans-serif";
    c.fillText("彌敦道 36–44 號  ·  重慶大廈  ·  CHUNGKING MANSIONS  ·  NATHAN ROAD  ·  TSIM SHA TSUI",W*0.535,H*0.91,W*0.88);
  },0.56,1536,320);
  neonMats.push(giantLedMat);

  // Helper: draw authentic Café de Coral (大家樂) oval pill emblem
  function drawCafeDeCoralPill(c,cx,cy,rx,ry){
    c.save();
    c.strokeStyle="#e59a1a"; c.lineWidth=Math.max(4,ry*0.16);
    c.beginPath(); c.ellipse(cx,cy,rx,ry,0,0,Math.PI*2); c.stroke();
    c.strokeStyle="#f2b830"; c.lineWidth=Math.max(2,ry*0.07);
    c.beginPath(); c.ellipse(cx,cy,rx*0.88,ry*0.78,0,0,Math.PI*2); c.stroke();
    c.fillStyle="#e8a01e"; c.font=`bold ${Math.round(ry*1.08)}px serif`;
    c.textAlign="center"; c.textBaseline="middle";
    c.fillText("大家樂",cx,cy+ry*0.04,rx*1.58);
    c.restore();
  }

  // Helper: draw authentic SaSa 莎莎 magenta signboard (vertical or horizontal)
  function paintSaSaVertical(c,W,H){
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#e61a6b"); g.addColorStop(0.55,"#cf1158"); g.addColorStop(1,"#a50c45");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    // Crisp white border inset
    c.strokeStyle="rgba(255,255,255,0.35)"; c.lineWidth=6; c.strokeRect(8,8,W-16,H-16);
    // Decorative diagonal translucent pink ribbon bands
    c.fillStyle="rgba(255,155,198,0.18)";
    c.beginPath(); c.moveTo(0,H*0.06); c.lineTo(W,H*0.24); c.lineTo(W,H*0.36); c.lineTo(0,H*0.18); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(0,H*0.70); c.lineTo(W,H*0.56); c.lineTo(W,H*0.66); c.lineTo(0,H*0.80); c.closePath(); c.fill();
    c.fillStyle="#ffffff"; c.textAlign="center"; c.textBaseline="middle";
    c.font="italic bold 118px serif";
    c.fillText("SaSa",W/2,H*0.44,W*0.88);
    c.font="bold 76px sans-serif";
    c.fillText("莎莎",W/2,H*0.57,W*0.78);
    c.font="italic 28px serif";
    c.fillStyle="rgba(255,235,244,0.92)";
    c.fillText("making life beautiful",W/2,H*0.66,W*0.86);
  }

  // (a) North & South projecting corner vertical SaSa 莎莎 lightboxes (01_apr2024, 02_oct2024, 03_sep2024)
  for(const cx of [-28.28, 10.12]){
    neonMats.push(signPlate(base,1.46,4.72,cx,7.45,Z_FRONT-0.44,0,paintSaSaVertical,0.42,320,1024));
    neonMats.push(signPlate(base,1.46,4.72,cx,7.45,Z_FRONT-0.80,pi,paintSaSaVertical,0.36,320,1024));
  }

  // (b) Bay 1 North Flank (x = -24.75):
  //     2/F: 大家樂 CAFÉ DE CORAL (招牌焗豬扒飯 · 重慶大廈 2/F →)
  //     1/F: SaSa 莎莎 magenta lightbox
  //     G/F: SEIKO brushed silver-grey fascia
  neonMats.push(signPlate(base,4.72,2.28,-24.75,9.05,Z_POD+0.25,0,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,"#2a1d14"); g.addColorStop(1,"#18110c");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    c.strokeStyle="#8a6838"; c.lineWidth=6; c.strokeRect(6,6,W-12,H-12);
    drawCafeDeCoralPill(c,W*0.22,H*0.24,W*0.16,H*0.14);
    c.fillStyle="#f2cb6e"; c.font="bold 62px serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("招牌焗豬扒飯",W*0.64,H*0.24,W*0.56);
    // Stylized warm golden casserole dish illustration (original graphic)
    c.fillStyle="#d8902a"; c.beginPath(); c.ellipse(W*0.50,H*0.58,W*0.19,H*0.16,0,0,Math.PI*2); c.fill();
    c.fillStyle="#f5be4f"; c.beginPath(); c.ellipse(W*0.50,H*0.56,W*0.15,H*0.11,0,0,Math.PI*2); c.fill();
    c.strokeStyle="#e5ded2"; c.lineWidth=7; c.beginPath(); c.ellipse(W*0.50,H*0.60,W*0.22,H*0.17,0,0.15*Math.PI,0.85*Math.PI); c.stroke();
    c.fillStyle="#c98924"; c.fillRect(10,H*0.78,W-20,H*0.19);
    c.fillStyle="#1a120a"; c.font="bold 42px sans-serif";
    c.fillText("重慶大廈 2/F  ──→",W*0.50,H*0.88,W*0.86);
  },0.32,768,360));

  neonMats.push(signPlate(base,4.68,2.68,-24.75,6.15,Z_POD+0.26,0,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,W,H);
    g.addColorStop(0,"#dc1862"); g.addColorStop(0.6,"#bd104f"); g.addColorStop(1,"#8f0b3c");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    // Diagonal graphic ribbon at bottom matching 01_apr2024_facade.jpg & 02_oct2024_front.jpg
    c.fillStyle="#221218"; c.fillRect(0,H*0.76,W,H*0.24);
    c.strokeStyle="#e8246e"; c.lineWidth=10;
    c.beginPath(); c.moveTo(0,H*0.86); c.lineTo(W,H*0.72); c.stroke();
    c.beginPath(); c.moveTo(0,H*0.95); c.lineTo(W,H*0.82); c.stroke();
    // Iconic pale-pink silhouette oval badge centered
    c.fillStyle="#f5d5e2"; c.beginPath(); c.ellipse(W*0.50,H*0.41,W*0.16,H*0.27,0,0,Math.PI*2); c.fill();
    c.fillStyle="#b8104e"; c.textAlign="center"; c.textBaseline="middle";
    c.font="italic bold 66px serif"; c.fillText("SaSa",W*0.50,H*0.36,W*0.28);
    c.font="bold 38px sans-serif"; c.fillText("莎莎",W*0.50,H*0.52,W*0.24);
  },0.34,768,440));

  signPlate(base,4.96,1.14,-24.75,3.85,Z_POD+0.44,0,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#e4e6ea"); g.addColorStop(0.5,"#d2d5da"); g.addColorStop(1,"#c0c4ca");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    c.strokeStyle="#7a7e86"; c.lineWidth=6; c.strokeRect(4,4,W-8,H-8);
    c.fillStyle="#181a1e"; c.font="bold 92px serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("S E I K O",W/2,H*0.52,W*0.76);
  },0.10,768,180);

  // (c) Bay 2 (x = -19.50): 1/F watsons 屈臣氏 teal fascia & G/F Heath 慶方 stone-grey fascia (01_apr2024 & 02_oct2024)
  neonMats.push(signPlate(base,4.98,0.86,BAYS.heathX,5.08,Z_POD+0.41,0,(c,W,H)=>{
    c.fillStyle="#009c98"; c.fillRect(0,0,W,H);
    c.strokeStyle="#007370"; c.lineWidth=6; c.strokeRect(4,4,W-8,H-8);
    c.fillStyle="#ffffff"; c.textAlign="center"; c.textBaseline="middle";
    c.font="bold 96px sans-serif";
    c.fillText("watsons",W*0.38,H*0.52,W*0.56);
    c.strokeStyle="#ffffff"; c.lineWidth=5; c.strokeRect(W*0.69,H*0.22,W*0.24,H*0.56);
    c.font="bold 64px sans-serif";
    c.fillText("屈臣氏",W*0.81,H*0.52,W*0.21);
  },0.34,768,140));

  signPlate(base,4.96,1.14,BAYS.heathX,3.92,Z_POD+0.28,0,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,"#aba79f"); g.addColorStop(1,"#938f87");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    c.strokeStyle="#76726b"; c.lineWidth=4; c.strokeRect(4,4,W-8,H-8);
    // Stylized H frame + vertical 慶方 + Heath text on left matching 02_oct2024_front.jpg
    c.strokeStyle="#2b2926"; c.lineWidth=9;
    c.beginPath(); c.moveTo(W*0.12,H*0.18); c.lineTo(W*0.12,H*0.82); c.moveTo(W*0.22,H*0.18); c.lineTo(W*0.22,H*0.82);
    c.moveTo(W*0.12,H*0.50); c.lineTo(W*0.22,H*0.50); c.stroke();
    c.fillStyle="#2a2825"; c.textAlign="left"; c.textBaseline="middle";
    c.font="bold 50px serif"; c.fillText("慶方",W*0.26,H*0.36,W*0.22);
    c.font="bold 46px sans-serif"; c.fillText("Heath",W*0.26,H*0.68,W*0.28);
  },0.06,768,180);

  // (d) Bay 3 (x = -14.10): Dispensary fascia cleanly visible beneath taupe awning (01_apr2024_facade.jpg)
  neonMats.push(signPlate(base,4.65,0.68,BAYS.b3X,2.82,Z_POD+0.22,0,(c,W,H)=>{
    c.fillStyle="#152438"; c.fillRect(0,0,W,H);
    c.strokeStyle="#6ca4d8"; c.lineWidth=5; c.strokeRect(5,5,W-10,H-10);
    c.fillStyle="#ffffff"; c.font="bold 68px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("香港藥粧 · 燕窩蟲草",W/2,H*0.42,W*0.88);
    c.fillStyle="#a8dcff"; c.font="bold 30px sans-serif";
    c.fillText("免稅零售 · 批發中心",W/2,H*0.78,W*0.84);
  },0.28,640,140));

  // (e) Bay 4 (x = -9.15): CKE 重慶站 Shopping Mall fascia header above escalators (02_oct2024_front.jpg)
  neonMats.push(signPlate(base,4.30,1.68,BAYS.ckeX,4.80,Z_POD+0.36,0,(c,W,H)=>{
    c.fillStyle="#45352c"; c.fillRect(0,0,W,H);
    c.strokeStyle="#c9a25c"; c.lineWidth=8; c.strokeRect(8,8,W-16,H-16);
    c.fillStyle="#e8c26b"; c.font="bold 116px serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("CKE  重慶站",W/2,H*0.41,W*0.88);
    c.fillStyle="#f0e6d2"; c.font="bold 34px sans-serif";
    c.fillText("CHUNGKING EXPRESS",W/2,H*0.77,W*0.88);
  },0.38,768,300));

  // (f) South Flank 2/F Right Bay (x = +6.95, y = 9.25): Iconic 大家樂 CAFÉ DE CORAL glowing fascia (01_apr2024, 02_oct2024, 03_sep2024)
  neonMats.push(signPlate(base,4.02,2.14,6.95,9.25,Z_POD+0.25,0,(c,W,H)=>{
    c.fillStyle="#1c222b"; c.fillRect(0,0,W,H);
    c.strokeStyle="#46505e"; c.lineWidth=8; c.strokeRect(8,8,W-16,H-16);
    drawCafeDeCoralPill(c,W*0.50,H*0.44,W*0.36,H*0.26);
    c.fillStyle="#e2a634"; c.font="bold 44px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("CAFÉ DE CORAL",W*0.50,H*0.80,W*0.78);
  },0.42,640,340));

  // (g) South Flank 1/F (x = +0.55..+8.95, y = 6.20): 3-panel SaSa P!NK storefront display (02_oct2024 & 03_sep2024)
  //     Left two panels: original crimson/blush layered botanical petal artwork; Right panel: crisp white SaSa P!NK fascia
  neonMats.push(signPlate(base,8.28,3.04,4.75,6.20,Z_POD+0.24,0,(c,W,H)=>{
    c.fillStyle="#f6f2f3"; c.fillRect(0,0,W,H);
    const drawBloom=(cx,cy,scale,palette)=>{
      c.save(); c.translate(cx,cy); c.scale(scale,scale);
      // Soft radiating botanical petals using cubic bezier silhouettes (original procedural artwork)
      for(let i=0;i<7;i++){
        c.save();
        c.rotate(-1.35+i*0.44);
        c.fillStyle=palette[i%palette.length];
        c.beginPath();
        c.moveTo(0,14);
        c.bezierCurveTo(-56,-28,-74,-128,0,-162);
        c.bezierCurveTo(74,-128,56,-28,0,14);
        c.closePath(); c.fill();
        c.restore();
      }
      // Curved diagonal silk veil / petal fold highlights
      c.fillStyle=palette[palette.length-1];
      c.beginPath();
      c.moveTo(-42,30); c.bezierCurveTo(-18,-62,38,-95,64,-42);
      c.bezierCurveTo(22,-18,-10,24,-42,30); c.fill();
      c.restore();
    };
    // Panel 1: Deep velvety crimson petals sweeping diagonally across warm ivory
    c.save(); c.beginPath(); c.rect(8,8,W/3-16,H-16); c.clip();
    const bg1=c.createLinearGradient(0,0,W/3,H);
    bg1.addColorStop(0,"#f5eff1"); bg1.addColorStop(1,"#e7d9de");
    c.fillStyle=bg1; c.fillRect(0,0,W/3,H);
    drawBloom(W*0.18,H*0.72,1.18,["#5e0b22","#841130","#a8193d","#c62b50","rgba(246,184,200,0.45)"]);
    drawBloom(W*0.24,H*0.36,0.68,["#76102c","#9f1a3e","#c8385c","rgba(255,220,230,0.42)"]);
    c.restore();
    // Panel 2: Soft blush & rose petal cascade on luminous pearl backdrop
    c.save(); c.beginPath(); c.rect(W/3+8,8,W/3-16,H-16); c.clip();
    const bg2=c.createLinearGradient(W/3,0,W*2/3,H);
    bg2.addColorStop(0,"#f7f3f4"); bg2.addColorStop(1,"#ebdde2");
    c.fillStyle=bg2; c.fillRect(W/3,0,W/3,H);
    drawBloom(W*0.50,H*0.66,1.12,["#a02246","#c8486c","#e27a96","#f0a8bc","rgba(255,238,244,0.52)"]);
    drawBloom(W*0.44,H*0.32,0.56,["#8c1a3c","#ba3b5e","#df7692","rgba(255,232,238,0.45)"]);
    c.restore();
    // Panel 3 (Right): Pure white SaSa P!NK fascia matching 01_apr2024, 02_oct2024, 03_sep2024
    const p3=W*2/3;
    c.fillStyle="#f8f6f7"; c.fillRect(p3+6,6,W/3-12,H-12);
    c.fillStyle="#cc145a"; c.textAlign="right"; c.textBaseline="middle";
    c.font="italic bold 48px serif"; c.fillText("SaSa",W-24,H*0.14,W*0.18);
    c.textAlign="center";
    c.font="bold 124px sans-serif"; c.fillText("P!NK",p3+W/6,H*0.58,W*0.29);
    // Crisp dark architectural panel divider frames
    c.strokeStyle="#2c2a2e"; c.lineWidth=10;
    c.strokeRect(4,4,W/3-8,H-8);
    c.strokeRect(W/3+4,4,W/3-8,H-8);
    c.strokeRect(p3+4,4,W/3-8,H-8);
  },0.28,1024,384));

  // (h) Bays 6 & 7 (G/F seated cleanly below yellow/amber scalloped awnings): Authentic 2024 pharmacy fasciae (03_sep2024_street.jpg)
  //     Bay 6: 免稅 正品藥粧 有限公司 (yellow/green/red + green bottom bar)
  //     Bay 7: 同仁 免稅大藥店 (dark crimson-black with bright yellow lettering)
  neonMats.push(signPlate(base,4.18,0.68,BAYS.b6X,2.82,Z_POD+0.24,0,(c,W,H)=>{
    c.fillStyle="#f7d528"; c.fillRect(0,0,W,H*0.72);
    c.fillStyle="#147a3e"; c.fillRect(0,H*0.72,W,H*0.28);
    c.strokeStyle="#b81a18"; c.lineWidth=5; c.strokeRect(4,4,W-8,H-8);
    c.textAlign="center"; c.textBaseline="middle";
    c.fillStyle="#c41816"; c.font="bold 34px sans-serif";
    c.fillText("免稅",W*0.09,H*0.36,W*0.14);
    c.fillStyle="#0d7a36"; c.font="bold 78px sans-serif";
    c.fillText("正品藥粧",W*0.50,H*0.38,W*0.64);
    c.fillStyle="#c41816"; c.font="bold 26px sans-serif";
    c.fillText("有限公司",W*0.90,H*0.36,W*0.16);
    c.fillStyle="#fff7a8"; c.font="bold 24px sans-serif";
    c.fillText("政府註冊  ·  環球西藥  ·  全面包郵",W*0.50,H*0.86,W*0.92);
  },0.38,640,140));

  neonMats.push(signPlate(base,4.18,0.68,BAYS.b7X,2.82,Z_POD+0.24,0,(c,W,H)=>{
    c.fillStyle="#241010"; c.fillRect(0,0,W,H);
    c.strokeStyle="#e5b832"; c.lineWidth=6; c.strokeRect(5,5,W-10,H-10);
    c.textAlign="center"; c.textBaseline="middle";
    c.fillStyle="#ffe24a"; c.font="bold 48px serif";
    c.fillText("同    仁",W*0.50,H*0.31,W*0.70);
    c.fillStyle="#ffd43a"; c.font="bold 56px sans-serif";
    c.fillText("免稅大藥店",W*0.50,H*0.73,W*0.86);
  },0.38,640,140));

  // Small south-edge "heath 慶方" fascia plate beside Bay 7 below awning line (visible in 03_sep2024_street.jpg)
  signPlate(base,0.92,0.52,9.14,2.68,Z_POD+0.24,0,(c,W,H)=>{
    c.fillStyle="#b8b6b2"; c.fillRect(0,0,W,H);
    c.fillStyle="#3a3836"; c.font="bold 46px sans-serif"; c.textAlign="center"; c.textBaseline="middle";
    c.fillText("heath 慶方",W/2,H/2,W*0.88);
  },0.06,256,160);

  // Deep cantilevered podium soffit paneling & recessed downlights
  for(let sx=-26.0;sx<=8.0;sx+=2.40){
    box(base,bronzeFrame,sx,Y.soffit-0.01,(Z_POD+Z_FRONT)/2,0.08,0.04,Z_FRONT-Z_POD);
    tube(base,downlightMat,sx+1.20,Y.soffit-0.02,Z_FRONT-1.10,0.09,0.03,0.09,10);
  }
  // Ground & 2/F shopfront mullions and interior display shelving bars visible through semi-transparent shop glass
  for(const [bx,bw,bh,by] of [
    [-24.75,4.70,3.05,1.55], [BAYS.b3X,4.80,3.00,1.55],
    [BAYS.b6X,4.25,2.65,1.35], [BAYS.b7X,4.25,2.65,1.35],
    [2.55,4.15,2.25,9.25]
  ]){
    const nM=bw>6?4:3;
    for(let i=0;i<=nM;i++){
      box(base,darkMullion,bx-bw/2+bw*i/nM,by,Z_POD+0.155,0.06,bh,0.05);
    }
    box(base,darkMullion,bx,by+bh/2-0.03,Z_POD+0.155,bw,0.06,0.05);
    box(base,darkMullion,bx,by-bh/2+0.03,Z_POD+0.155,bw,0.06,0.05);
    // Warm backlit interior shelves visible behind glass
    for(const sy of [-0.30,0.18]) box(base,bronzeFrame,bx,by+sy*bh,Z_POD+0.055,bw-0.25,0.07,0.04);
  }

  // =========================================================================
  // 4. NORTH & SOUTH SERVICE ALLEY INFRASTRUCTURE (17_2013_10_tall.jpg!)
  // =========================================================================
  const catwalkMat=metal(0x5d646b,.34);
  box(body,catwalkMat,-28.08,10.20,4.0,1.15,0.08,82.0);
  for(let cz=-34.0;cz<=42.0;cz+=4.2){
    beam(body,steelMat,[-27.52,8.85,cz],[-28.62,10.20,cz],0.06,0.06);
  }
  // Horizontal conduit & drainage pipe runs along full north podium alley wall (clear of all AC racks!)
  for(const py of [3.2, 6.4, 9.25]){
    box(body,steelMat,-27.58,py,3.5,0.10,0.10,84.0);
  }
  // Upper-tower vertical riser pairs anchored FLUSH against actual tower wall faces (y = 11.65..54.0 m, strictly below parapets!)
  // Side-wall risers (offset second pipe along Z so both hug the tower wall cleanly)
  for(const [px,pz] of [
    [-27.28, 40.5], [-25.08, 25.0], [-26.26,  0.0], [-26.06,-29.5], // Block A/B/C North walls
    [  8.83, 40.5], [  6.48, 25.0], [ 32.78,  0.2], [ 32.96,-29.0], // Block A/D/E South walls
  ]){
    tube(body,ductMetal,px,32.82,pz,0.08,42.35,0.08,8);
    tube(body,steelMat, px,32.82,pz+0.24,0.055,42.35,0.055,8);
  }
  // Block A East courtyard risers (offset second pipe along X so both hug z = 19.90 cleanly)
  for(const px of [-20.5, 0.8]){
    tube(body,ductMetal,px,32.82,19.82,0.08,42.35,0.08,8);
    tube(body,steelMat, px+0.24,32.82,19.82,0.055,42.35,0.055,8);
  }
  // Podium-level vertical downspouts anchored strictly on podium alley walls (y = 0..11.65 m, clear of AC racks)
  for(const [px,pz] of [
    [-27.58, 42.8], [-27.58, 23.4], [-27.58,  3.5], [-27.58,-18.0],
    [  9.44, 41.5], [  9.44, 29.0],
    [ 33.08, 10.5], [ 33.08,-10.5], [ 33.08,-35.5],
  ]){
    tube(body,ductMetal,px,5.825,pz,0.075,11.65,0.075,8);
    tube(body,steelMat, px,5.825,pz+0.20,0.05,11.65,0.05,8);
  }

  // =========================================================================
  // 5. ROOFTOP DETAILS & SATELLITE DISHES (ortho_z20_full.png & pano_chungking_crop.jpg)
  // =========================================================================
  const dishGeo=new T.SphereGeometry(0.95,14,10,0,pi*2,0,pi*0.42);
  const dishMat=mat(0xdce0e4,.48,.12,{side:T.DoubleSide});
  for(const [dx,dy,dz,ry] of [
    [-7.5,Y.f17Top+0.9,25.2,0.8], [-15.2,Y.bRoof+0.9,4.2,0.5],
    [-16.5,Y.bRoof+0.9,-26.5,1.1], [15.8,Y.bRoof+0.9,-3.5,0.6]
  ]){
    const dish=new T.Mesh(dishGeo,dishMat);
    dish.position.set(dx,dy,dz);
    dish.rotation.set(0.65,ry,0);
    roof.add(dish);
    tube(roof,steelMat,dx,dy-0.45,dz,0.07,0.9,0.07,8);
  }
  for(const [px,py,pz] of [
    [-9.0,Y.f17Top,30.1], [-12.2,Y.bRoof,-1.6], [-12.2,Y.bRoof,-32.0],
    [19.1,Y.bRoof,-1.2], [19.1,Y.bRoof,-31.6]
  ]){
    box(roof,darkMullion,px,py+1.8,pz,0.48,3.5,0.06);
  }

  // =========================================================================
  // 6. VERIFIED NATHAN ROAD STREET FURNITURE (01_apr2024_facade.jpg, 02_oct2024_front.jpg)
  // =========================================================================
  const bollardMat=metal(0x1f3d2e,.30);
  for(const bx of [-23.5,-20.0,-16.5,-13.0,-4.5,1.5,5.0,8.2]){
    tube(ground,bollardMat,bx,0.48,54.15,0.065,0.96,0.055,10);
    tube(ground,brassGold,bx,0.88,54.15,0.068,0.06,0.068,10);
  }
  for(let gx=1.8;gx<=8.4;gx+=1.65){
    box(ground,darkMullion,gx,0.52,54.35,0.06,1.04,0.06);
  }
  box(ground,darkMullion,5.10,1.00,54.35,6.80,0.07,0.07);
  box(ground,darkMullion,5.10,0.55,54.35,6.80,0.05,0.05);

  const poleMat=metal(0x3a3e42,.34);
  const sigGreen=mat(0x28e068,.2,0,{emissive:0x22d860,emissiveIntensity:1.1});
  const sigRed=mat(0xe03228,.2,0,{emissive:0xd82820,emissiveIntensity:1.1});
  for(const [tx,isGreen] of [[-11.8,true],[7.8,false]]){
    tube(ground,poleMat,tx,2.10,54.10,0.07,4.20,0.065,10);
    box(ground,darkConcrete,tx,2.95,54.22,0.32,0.72,0.28);
    box(ground,isGreen?sigGreen:sigRed,tx,isGreen?2.78:3.12,54.37,0.16,0.18,0.03);
  }

  tube(ground,aluMullion,-10.2,1.90,54.05,0.055,3.80,0.055,10);
  box(ground,aluMullion,-10.2,3.95,54.05,0.68,0.68,0.10);
  signPlate(ground,0.60,0.60,-10.2,3.95,54.11,0,(c,W,H)=>{
    c.fillStyle="#d8dce0"; c.fillRect(0,0,W,H);
    c.fillStyle="#a81d28"; c.beginPath(); c.arc(W/2,H/2,W*0.40,0,Math.PI*2); c.fill();
    c.strokeStyle="#ffffff"; c.lineWidth=18;
    c.beginPath(); c.arc(W/2,H*0.24,W*0.20,0.2*Math.PI,0.8*Math.PI); c.stroke();
    c.beginPath(); c.arc(W/2,H*0.76,W*0.20,1.2*Math.PI,1.8*Math.PI); c.stroke();
    c.beginPath(); c.moveTo(W/2,H*0.30); c.lineTo(W/2,H*0.70); c.stroke();
  },0.12,256,256);

  hk.contact(ground,-9.1,0.02,Z_POD+0.55,36.8,2.2,0.42);

  return {
    setNight(isNight){
      portalBrassMat.emissiveIntensity=isNight?0.48:0.18;
      downlightMat.emissiveIntensity=isNight?2.30:1.15;
      for(const m of neonMats){
        m.emissiveIntensity=isNight?1.15:0.35;
      }
      giantLedMat.emissiveIntensity=isNight?1.18:0.52;
    }
  };
};
