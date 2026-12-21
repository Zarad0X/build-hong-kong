// Close-up & viewer details + all 6 Blender 5.2.6 sculpted assets for Langham Place (朗豪坊).
// Loaded ONLY for "mapExterior" and single-building viewer (NEVER in distant "map").
// Identical geometry & instance counts in mapExterior and viewer.
window.langhamPlaceDetails=(kit,S)=>{
  const {T,hk,body,base,roof,ground,mat,box,tube,beam,tree}=kit;
  const {
    OT,CD,BRIDGES,
    officeColumn,darkMetal,crownMetal,brazilGranite,mallVaultMat,
    cordisWhite,cordisSilver,cordisMarble,plazaBrick,
    bronzeSculpt,goldMonogram,whiteMonogram,
    towerDomeGlow,cordisDomeGlow,crownRimGlow,officeNightWin,
    warmShopGlow,atriumGlow,xpressLed,uplightGlow
  }=S;

  // Helper: canvas architectural sign plane
  function signPlane(parent,w,h,x,y,z,ry,paint,W=1024,H=256,emissiveScale=0.35){
    const map=hk.canvas(W,H,paint);
    map.wrapS=T.ClampToEdgeWrapping; map.wrapT=T.ClampToEdgeWrapping;
    const m=new T.MeshStandardMaterial({
      map,roughness:0.42,metalness:0.12,
      emissive:0xffffff,emissiveMap:map,emissiveIntensity:emissiveScale,
      transparent:true
    });
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);
    mesh.rotation.y=ry;
    parent.add(mesh);
    return {mesh,mat:m};
  }
  const nightSigns=[];

  // =========================================================================
  // 1. MOUNT ALL 6 BLENDER 5.2.6 LTS SCULPTED ASSETS (identical in mapExterior & viewer!)
  // =========================================================================

  // (A) lpTowerCrown x 1: Office Tower ribbed horizontal-louvered glass-hat dome (y = 245.0..256.65 m)
  if(window.lpTowerCrown){
    const crownMesh=new T.Mesh(window.lpTowerCrown(T),crownMetal);
    crownMesh.position.set(OT.s0[0],OT.hS0,OT.s0[1]);
    roof.add(crownMesh);
  }
  // Glowing golden horizontal neon louver rings right inside the Blender dome ribs (matches Langham.jpg!)
  const domeNeonRings=[];
  for(let k=0;k<11;k++){
    const phi=(k+0.55)/12.0*(Math.PI*0.44);
    const rr=(OT.rMain-0.02)*Math.cos(phi);
    const yy=OT.hS0+9.65*Math.sin(phi)+0.18;
    const ringGeo=new T.TorusGeometry(rr,0.11,8,36);
    ringGeo.rotateX(Math.PI/2);
    const rm=new T.Mesh(ringGeo,crownRimGlow);
    rm.position.set(OT.s0[0],yy,OT.s0[1]);
    roof.add(rm);
    domeNeonRings.push(rm);
  }

  // (B) lpHappyMan x 1: Larry Bell's 9 m bronze sculpture 'Happy Man' at Argyle/Portland corner plaza
  //     Positioned prominently in the corner plaza forecourt matching 19_entrance_2019.jpg & OSM node/13516263158!
  if(window.lpHappyMan){
    const hm=new T.Mesh(window.lpHappyMan(T),bronzeSculpt);
    hm.position.set(-40.10,0.0,80.30);
    hm.rotation.y=-Math.PI/4;
    base.add(hm);
    hk.contact(ground,-40.10,0.03,80.30,6.6,3.8,0.48);
  }
  // Crisp dark vertical glass-fin mullions & flagship retail hoods framing the Argyle/Portland recessed entrance (19_entrance_2019.jpg!)
  for(const u of [-7.5,-3.9,3.9,7.5]){
    const ex=-34.6+u*0.7071, ez=74.8+u*0.7071;
    box(base,darkMetal,ex,10.4,ez,0.16,11.6,0.36,-Math.PI/4);
  }
  box(base,cordisSilver,-29.7,5.25,79.7,6.2,1.65,0.68,-Math.PI/4); // right flagship hood (19_entrance_2019.jpg!)
  box(base,mat(0x6e6a64,.48,.24),-39.5,5.25,69.9,6.2,1.55,0.68,-Math.PI/4); // left flagship textured crystal hood!

  // (C) lpMallVault x 1: Sweeping arched barrel-vault silver roof canopy & 5x2 cooling-tower pergola frame
  if(window.lpMallVault){
    const vault=new T.Mesh(window.lpMallVault(T),mallVaultMat);
    vault.position.set(-23.50,66.8,-18.0);
    roof.add(vault);
  }

  // (D) lpCordisCanopy x 1: Cordis oval sky-frame canopy, V-struts & matching SE miniature ribbed dome cage
  if(window.lpCordisCanopy){
    const can=new T.Mesh(window.lpCordisCanopy(T),cordisSilver);
    can.position.set(CD.nDrum[0],CD.yTop,0.0);
    roof.add(can);
  }
  // Glowing golden horizontal neon rings on Cordis miniature SE dome (matches Langham.jpg!)
  for(let k=0;k<8;k++){
    const phi=(k+0.55)/9.0*(Math.PI*0.43);
    const rr=(CD.rSW-0.02)*Math.cos(phi);
    const yy=CD.yDomeBase+5.90*Math.sin(phi)+0.12;
    const rg=new T.TorusGeometry(rr,0.08,8,28);
    rg.rotateX(Math.PI/2);
    const rm=new T.Mesh(rg,crownRimGlow);
    rm.position.set(CD.swDrum[0],yy,CD.swDrum[1]);
    roof.add(rm);
  }

  // (E) lpSkybridgeRib x 24 (12 ribs per bridge across BOTH Shanghai Street twin skybridges!)
  if(window.lpSkybridgeRib){
    const ribGeo=window.lpSkybridgeRib(T);
    const ribMatrices=[];
    const dummy=new T.Object3D();
    for(const bz of BRIDGES){
      for(let i=0;i<12;i++){
        const rx=-7.8+i*(26.0/11.0);
        dummy.position.set(rx,12.0,bz);
        dummy.rotation.set(0,0,0);
        dummy.scale.set(1,1,1);
        dummy.updateMatrix();
        ribMatrices.push(dummy.matrix.clone());
      }
    }
    const inst=new T.InstancedMesh(ribGeo,cordisWhite,ribMatrices.length);
    ribMatrices.forEach((m,i)=>inst.setMatrixAt(i,m));
    inst.computeBoundingBox(); inst.computeBoundingSphere();
    body.add(inst);
  }

  // (F) lpMonogram x 2: Sculpted 3D geometric 'LP' emblem at Argyle/Portland main entrance & Shanghai St prow
  if(window.lpMonogram){
    const monoGeo=window.lpMonogram(T);
    // 1. Golden-champagne 3D LP monogram over Argyle/Portland recessed main entrance (19_entrance_2019.jpg!)
    const m1=new T.Mesh(monoGeo,goldMonogram);
    m1.position.set(-34.95,12.15,75.15);
    m1.rotation.y=-Math.PI/4;
    m1.scale.set(1.05,1.05,1.05);
    base.add(m1);
    // 2. Crisp white-cream 3D LP monogram on Shanghai St faceted granite prow (22_shanghai_sign.jpg!)
    const m2=new T.Mesh(monoGeo,whiteMonogram);
    m2.position.set(-6.75,11.60,34.50);
    m2.rotation.y=Math.PI/2;
    m2.scale.set(0.86,0.86,0.86);
    base.add(m2);
  }

  // =========================================================================
  // 2. INTERIOR GRAND ATRIUM XPRESSCALATORS & 'THE SPIRAL' BALCONIES
  //    (Visible right through the 9-storey transparent glass curtain walls!)
  // =========================================================================
  // Tiered cantilevered floor slabs of 'The Spiral' (L4..L12, y = 18..68 m)
  for(let fl=0;fl<6;fl++){
    const yy=20.0+fl*8.8;
    // Alternating stepped interior mezzanine decks along north & south ends of the Grand Atrium
    box(body,cordisMarble,-23.0,yy,-2.5,24.5,0.55,10.0);
    box(body,cordisMarble,-23.0,yy,36.5,24.5,0.55,11.5);
    box(body,warmShopGlow,-23.0,yy+1.6,-6.8,21.0,2.2,0.22);
    box(body,warmShopGlow,-23.0,yy+1.6,41.6,21.0,2.2,0.22);
  }
  // Iconic Twin Pairs of 45 m & 38 m Xpresscalators (通天電梯) crisscrossing diagonally across the 9-storey atrium!
  // Lower Xpresscalator pair: L4 (y=16, z=30) -> L8 (y=41, z=1)
  for(const ox of [-26.2,-20.2]){
    beam(body,officeColumn,[ox,16.5,31.0],[ox,41.5,1.5],1.55,1.35);
    beam(body,xpressLed,[ox-0.82,17.2,31.0],[ox-0.82,42.2,1.5],0.16,0.22);
    beam(body,xpressLed,[ox+0.82,17.2,31.0],[ox+0.82,42.2,1.5],0.16,0.22);
  }
  // Upper Xpresscalator pair: L8 (y=41.5, z=1.5) -> L12 (y=65.5, z=32.0)
  for(const ox of [-25.6,-20.8]){
    beam(body,officeColumn,[ox,42.0,2.0],[ox,66.0,32.5],1.50,1.30);
    beam(body,xpressLed,[ox-0.78,42.7,2.0],[ox-0.78,66.7,32.5],0.16,0.22);
    beam(body,xpressLed,[ox+0.78,42.7,2.0],[ox+0.78,66.7,32.5],0.16,0.22);
  }

  // =========================================================================
  // 3. ARCHITECTURAL UPLIGHT SCONCES ALONG BRAZILIAN GRANITE PROW
  //    (Visible in 07_portland_nelson_2025.jpg, 12_cordis_sign_2025.jpg, 22_shanghai_sign.jpg!)
  // =========================================================================
  // Portland St granite overhang sconces (X = -41.0, y = 5.4 m)
  for(let z=-4;z<=40;z+=2.75){
    beam(base,darkMetal,[-40.7,5.2,z],[-41.6,5.8,z],0.12,0.12);
    box(base,uplightGlow,-41.55,5.95,z,0.28,0.16,0.34);
  }
  // Shanghai St granite overhang sconces (X = -6.5, y = 5.4 m)
  for(let z=-4;z<=40;z+=2.75){
    beam(base,darkMetal,[-6.8,5.2,z],[-5.9,5.8,z],0.12,0.12);
    box(base,uplightGlow,-5.95,5.95,z,0.28,0.16,0.34);
  }

  // =========================================================================
  // 4. PERMANENT ARCHITECTURAL SIGNAGE & REAL HONG KONG STREET SIGNS
  //    (Restoring verified permanent building, hotel, MTR & street signs from photos!)
  // =========================================================================

  // 4A. Main Corner Entrance 'LANGHAM PLACE' lettering (below 3D LP monogram, 19_entrance_2019.jpg)
  nightSigns.push(signPlane(base,6.2,1.95,-34.90,8.75,75.10,-Math.PI/4,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle="#e2e6ea";
    ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="700 104px 'Liberation Sans', sans-serif";
    ctx.fillText("LANGHAM",W/2,H*0.33,W*0.92);
    ctx.font="600 96px 'Liberation Sans', sans-serif";
    ctx.fillText("PLACE",W/2,H*0.74,W*0.78);
  },1024,320,0.45));

  // 4B. Main Entrance Portal Fascia Bar: '亞皆老街8號  朗豪坊  LANGHAM PLACE  8 Argyle Street' (16_night_portland.jpg & 19_entrance_2019.jpg)
  nightSigns.push(signPlane(base,15.6,0.72,-34.95,4.66,75.15,-Math.PI/4,(ctx,W,H)=>{
    ctx.fillStyle="#c0c4c8"; ctx.fillRect(0,0,W,H);
    ctx.fillStyle="#2e2a2c"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="600 46px 'Noto Sans CJK TC', sans-serif";
    ctx.fillText("亞皆老街8號",W*0.12,H*0.52,W*0.17);
    ctx.font="700 74px 'Noto Sans CJK TC', sans-serif";
    ctx.fillText("朗 豪 坊",W*0.31,H*0.52,W*0.18);
    ctx.font="600 66px 'Liberation Sans', sans-serif";
    ctx.fillText("LANGHAM PLACE",W*0.60,H*0.52,W*0.34);
    ctx.font="600 46px 'Liberation Sans', sans-serif";
    ctx.fillText("8 Argyle Street",W*0.88,H*0.52,W*0.18);
  },1536,128,0.28));

  // 4C. Shanghai Street Granite Prow 'LANGHAM PLACE' + Red MTR Exit Sign (22_shanghai_sign.jpg!)
  nightSigns.push(signPlane(base,4.6,1.45,-6.72,8.85,34.50,Math.PI/2,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle="#eef0f2"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="700 100px 'Liberation Sans', sans-serif";
    ctx.fillText("LANGHAM",W/2,H*0.33,W*0.92);
    ctx.font="600 92px 'Liberation Sans', sans-serif";
    ctx.fillText("PLACE",W/2,H*0.74,W*0.75);
  },1024,320,0.40));
  // Red MTR logo sign under Shanghai St overhang (22_shanghai_sign.jpg)
  nightSigns.push(signPlane(base,1.10,0.85,-7.6,4.70,29.5,Math.PI/2,(ctx,W,H)=>{
    ctx.fillStyle="#1e1c1e"; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle="#d9252d"; ctx.lineWidth=22;
    ctx.beginPath(); ctx.arc(W*0.34,H*0.5,H*0.26,-Math.PI*0.38,Math.PI*0.38); ctx.stroke();
    ctx.beginPath(); ctx.arc(W*0.66,H*0.5,H*0.26,Math.PI*0.62,Math.PI*1.38); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W*0.22,H*0.5); ctx.lineTo(W*0.78,H*0.5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W*0.50,H*0.18); ctx.lineTo(W*0.50,H*0.82); ctx.stroke();
  },256,192,0.55));

  // 4D. Cordis, Hong Kong Signage:
  //     (1) Rooftop 'CORDIS' massive silver letters on BOTH West (+X, 10_cordis_day_rgb.jpg) and East (-X) parapets!
  for(const [sx,ry] of [[37.80,Math.PI/2],[19.50,-Math.PI/2]]){
    nightSigns.push(signPlane(roof,24.0,5.2,sx,CD.yTop+3.2,10.5,ry,(ctx,W,H)=>{
      ctx.clearRect(0,0,W,H);
      ctx.fillStyle="#eef2f6"; ctx.textAlign="center"; ctx.textBaseline="middle";
      ctx.font="700 220px 'Liberation Sans', serif";
      ctx.fillText("C O R D I S",W/2,H*0.54,W*0.94);
    },1536,320,0.52));
  }
  //     (2) Mid-Podium 'CORDIS HOTEL' bold metallic sign facing Shanghai Street (18_cordis_from_office.jpg!)
  nightSigns.push(signPlane(body,22.0,3.8,17.68,33.6,8.0,-Math.PI/2,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle="#24292e"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="700 180px 'Liberation Sans', serif";
    ctx.fillText("CORDIS HOTEL",W/2+6,H*0.55+6,W*0.92);
    ctx.fillStyle="#eef2f5";
    ctx.fillText("CORDIS HOTEL",W/2,H*0.54,W*0.92);
  },1536,280,0.42));

  //     (3) Black Architectural Plaque 'CORDIS HONG KONG / 555 SHANGHAI STREET' on marble pier (12_cordis_sign_2025.jpg!)
  nightSigns.push(signPlane(base,1.65,1.05,18.58,2.65,-16.8,-Math.PI/2,(ctx,W,H)=>{
    ctx.fillStyle="#18191b"; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle="#3d3e42"; ctx.lineWidth=10; ctx.strokeRect(10,10,W-20,H-20);
    ctx.fillStyle="#c9c4b8"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="500 112px Georgia, serif";
    ctx.fillText("CORDIS",W/2,H*0.36,W*0.84);
    ctx.font="500 34px 'Liberation Sans', sans-serif";
    ctx.fillText("HONG KONG",W/2,H*0.56,W*0.60);
    ctx.font="400 32px 'Liberation Sans', sans-serif";
    ctx.fillText("555 SHANGHAI STREET",W/2,H*0.79,W*0.82);
  },512,320,0.20));

  //     (4) 4 Alternating Charcoal-Black & Terracotta-Orange Vertical 'CORDIS' Banners inside glass lobby (11_cordis_shanghai_2022.jpg!)
  const bannerZs=[-21.2,-27.2,-33.2,-39.2];
  bannerZs.forEach((bz,idx)=>{
    const isOrange=idx%2===1;
    signPlane(base,1.35,7.4,20.05,7.8,bz,-Math.PI/2,(ctx,W,H)=>{
      ctx.fillStyle=isOrange?"#c96134":"#262b30"; ctx.fillRect(0,0,W,H);
      ctx.fillStyle="#ebe6dc"; ctx.textAlign="center"; ctx.textBaseline="middle";
      ctx.font="600 44px Georgia, serif";
      ctx.fillText("CORDIS",W/2,H*0.84,W*0.82);
      ctx.strokeStyle="#ebe6dc"; ctx.lineWidth=5;
      ctx.beginPath(); ctx.moveTo(W/2,H*0.72); ctx.lineTo(W*0.64,H*0.75);
      ctx.lineTo(W/2,H*0.78); ctx.lineTo(W*0.36,H*0.75); ctx.closePath(); ctx.stroke();
    },192,768,0.22);
  });
  //     (5) 4 Tall Rooftop Flagpoles above Cordis Shanghai St Entrance Canopy (11_cordis_shanghai_2022.jpg!)
  for(const fz of [-22.5,-27.5,-32.5,-37.5]){
    tube(base,officeColumn,18.4,19.2,fz,0.065,9.6,0.045,8);
    box(base,mat(fz<-30?0xc96134:0xdce0e4,.72,.04),18.4,22.9,fz+0.78,0.04,1.15,1.55);
  }

  // 4E. Authentic Hong Kong Hexagonal White Street Signs (verified in 08_portland_argyle_2021.jpg, 17_night_argyle.jpg & 22_shanghai_sign.jpg!)
  function hkStreetSign(x,z,ry,en,zh,numsL,numsR){
    tube(ground,darkMetal,x,1.55,z,0.055,3.1,0.055,8);
    signPlane(ground,1.42,0.44,x,2.85,z+0.07,ry,(ctx,W,H)=>{
      ctx.fillStyle="#181b1e"; ctx.fillRect(0,0,W,H);
      ctx.fillStyle="#ecebe4";
      ctx.beginPath();
      ctx.moveTo(56,12); ctx.lineTo(W-56,12); ctx.lineTo(W-12,H/2);
      ctx.lineTo(W-56,H-12); ctx.lineTo(56,H-12); ctx.lineTo(12,H/2);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle="#1c2024"; ctx.textAlign="center"; ctx.textBaseline="middle";
      ctx.font="600 54px 'Liberation Sans', sans-serif";
      ctx.fillText(en,W/2,H*0.33,W*0.78);
      ctx.font="700 66px 'Noto Sans CJK TC', sans-serif";
      ctx.fillText(zh,W/2,H*0.72,W*0.56);
      ctx.font="600 40px 'Liberation Sans', sans-serif";
      if(numsL) ctx.fillText(numsL,W*0.18,H*0.72,W*0.22);
      if(numsR) ctx.fillText(numsR,W*0.82,H*0.72,W*0.22);
    },640,200,0.08);
  }
  hkStreetSign(-45.5,87.4,0,"Argyle Street","亞 皆 老 街","24-16","8-2");
  hkStreetSign(-0.9,34.5,0,"Shanghai Street","上 海 街","645-611","599");
  hkStreetSign(-46.8,36.0,-Math.PI/2,"Portland Street","砵 蘭 街","326-244","");

  // =========================================================================
  // 5. OFFICE TOWER SCATTERED NIGHT-LIT OFFICE WINDOWS & STREET TREES / PLANTERS
  // =========================================================================
  const rng=hk.rng(200410);
  // Realistic illuminated office window bands wrapped around all Office Tower drums (only visible in night view!)
  const litGeo=new T.BoxGeometry(3.4,1.55,0.18);
  const litMats=[];
  const dObj=new T.Object3D();
  const drumList=[
    [OT.s0[0],OT.s0[1],OT.rMain+0.12,240],
    [OT.s3[0],OT.s3[1],OT.rMain+0.12,218],
    [OT.neA[0],OT.neA[1],OT.rNE+0.12,208],
    [OT.swB[0],OT.swB[1],OT.rSW+0.12,208]
  ];
  for(let fl=0;fl<54;fl++){
    const yy=24.0+fl*3.95;
    if((yy>60&&yy<72)||(yy>164&&yy<176)) continue;
    for(const [dx,dz,rad,maxY] of drumList){
      if(yy>maxY) continue;
      for(let k=0;k<4;k++){
        if(rng()>0.22) continue;
        const ang=rng()*Math.PI*2;
        dObj.position.set(dx+rad*Math.cos(ang),yy,dz+rad*Math.sin(ang));
        dObj.rotation.set(0,-ang+Math.PI/2,0);
        dObj.updateMatrix();
        litMats.push(dObj.matrix.clone());
      }
    }
  }
  const litInst=new T.InstancedMesh(litGeo,officeNightWin,litMats.length);
  litMats.forEach((m,i)=>litInst.setMatrixAt(i,m));
  litInst.computeBoundingBox(); litInst.computeBoundingSphere();
  litInst.visible=false;
  body.add(litInst);

  // Cordis Shanghai St cantilevered granite public-open-space planter box & lush trees (11_cordis_shanghai_2022.jpg!)
  box(base,brazilGranite,22.2,3.4,-45.2,9.2,2.6,3.6);
  for(const [tx,ty,tz,th] of [
    [20.2,4.6,-45.2,5.8],[23.8,4.6,-45.2,6.4],
    // Rooftop garden trees on Mongkok Complex north terrace (ortho_z19.png)
    [31.0,22.2,51.0,5.5],[37.0,22.2,59.5,6.0],[27.5,22.2,62.0,5.2]
  ]){
    tree(ground,tx,ty,tz,th);
  }

  // Pedestrian grey/black railings along Argyle St & Shanghai St curbs (08_portland_argyle_2021.jpg & 22_shanghai_sign.jpg)
  for(let x=-44;x<=-8;x+=3.2){
    box(ground,darkMetal,x,0.55,88.6,0.06,1.1,0.06);
  }
  box(ground,darkMetal,-26.0,1.02,88.6,36.5,0.07,0.07);
  box(ground,darkMetal,-26.0,0.48,88.6,36.5,0.05,0.05);
  for(let z=-34;z<=44;z+=4.0){
    box(ground,darkMetal,-0.85,0.55,z,0.06,1.1,0.06);
    box(ground,darkMetal,16.45,0.55,z,0.06,1.1,0.06);
  }
  box(ground,darkMetal,-0.85,1.02,5.0,0.07,0.07,78.0);
  box(ground,darkMetal,16.45,1.02,5.0,0.07,0.07,78.0);

  return {
    setNight(isNight){
      for(const s of nightSigns){
        s.mat.emissiveIntensity=isNight?1.15:0.35;
      }
      litInst.visible=isNight;
    }
  };
};
