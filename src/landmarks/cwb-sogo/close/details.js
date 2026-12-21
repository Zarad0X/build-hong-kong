// Close-tier details & Blender 5.2.6 bespoke component mounting for SOGO Causeway Bay (cwb-sogo).
// Loaded on demand for BOTH "mapExterior" and "viewer" (identical visible geometry & instance counts!).
// Never loaded in distant "map" tier.
window.buildCwbSogoClose=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box:rawBox,tube,beam,edge,tree,oval,body,base,roof,ground}=kit;
  const box=(g,m,w,h,d,x,y,z,r=0)=>rawBox(g,m,x,y,z,w,h,d,r);
  const {Y,EW_POLY,EW_ANNEX_POLY,WW_POLY,LED_W,LED_H,LED_X,LED_Y,LED_Z,COOLING_POS,mats,nightState}=ctx;

  // Helper: place a canvas-textured planar sign flush at edge(p0,p1) or explicit world pos
  function makeCanvasMat(w,h,paint,extra={}){
    const tex=hk.canvas(w,h,paint);
    tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=4;
    return new T.MeshStandardMaterial({map:tex,roughness:0.42,metalness:0.04,...extra});
  }
  function addSign(group,material,w,h,x,y,z,rotY=0,d=0.06){
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),material);
    mesh.position.set(x,y,z);
    mesh.rotation.y=rotY;
    group.add(mesh);
    return mesh;
  }

  // =========================================================================
  // 1. BLENDER BESPOKE #1: 3D FACETED ORIGAMI DIAMOND CLADDING (sogoDiamondTile)
  //    Verified from refs/37.jpg, 34.jpg, 07.jpg, 08.jpg, 36.jpg, curated/03.jpg
  // =========================================================================
  const geoDiamond=window.sogoDiamondTile(T);
  function tileDiamonds(p0,p1,yBot,nRows,tileW=3.40,tileH=3.40,insetU=0.1,offsetT=0.08){
    const e=edge(p0,p1);
    const usable=Math.max(0.5,e.w-insetU*2);
    const cols=Math.max(1,Math.round(usable/tileW));
    const sx=usable/(cols*3.40);
    const sy=tileH/3.40;
    const step=usable/cols;
    for(let r=0;r<nRows;r++){
      const cy=yBot+(r+0.5)*tileH;
      for(let c=0;c<cols;c++){
        const u=-usable*0.5+(c+0.5)*step;
        const [px,py,pz]=e.pt(u,cy,offsetT);
        emit(body,mats.diamondMat,geoDiamond,px,py,pz,sx,sy,1.0,e.r);
      }
    }
  }
  // South Hennessy Rd continuous 3-row origami band across BOTH wings & junction (y = 30.8..41.0 m, refs/37.jpg!)
  tileDiamonds([-36.5,17.55],[39.8,17.65],Y.ledTop,3,3.38,3.40,0.15,0.12);
  // SE 45° Chamfer & East Point Rd flank: drops all the way down to meet SE SOGO fascia (y = 11.8..41.0 m, 07.jpg & curated/03.jpg!)
  tileDiamonds([39.8,17.65],[44.5,12.95],12.1,8,3.30,3.60,0.1,0.12);
  tileDiamonds([44.5,12.95],[44.5,0.0],12.1,8,3.25,3.60,0.1,0.12);
  tileDiamonds([44.5,0.0],[40.0,-4.5],22.9,5,3.20,3.60,0.1,0.12);
  // North Lockhart Rd side: lower-mid diamond band on East Wing Annex (08.jpg!) & West Wing North
  tileDiamonds([41.5,-13.0],[38.2,-15.8],11.2,3,3.20,3.25,0.05,0.12);
  tileDiamonds([38.2,-15.8],[19.5,-15.8],11.2,3,3.15,3.25,0.1,0.12);
  tileDiamonds([19.5,-15.8],[16.5,-12.8],11.2,3,3.20,3.25,0.05,0.12);
  // West flank diamond band visible in SW sky view (refs/36.jpg!)
  tileDiamonds([-36.5,-8.5],[-36.5,17.55],Y.ledTop,3,3.25,3.40,0.2,0.12);

  // =========================================================================
  // 2. BLENDER BESPOKE #2 & #3: 3D ROYAL-BLUE BACKLIT 'SOGO' LETTERS & CIRCULAR EMBLEM
  //    Verified from refs/33.jpg, 38.jpg, 34.jpg, curated/01.jpg, curated/02.jpg, curated/03.jpg
  // =========================================================================
  const geoLetters=window.sogoLetters(T);
  const geoEmblem=window.sogoEmblem(T);

  // Soft radial backlit halo canvas behind 3D blue SOGO letters & circular emblems (no hard box edges!)
  const haloTex=hk.canvas(256,128,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    const g=c.createRadialGradient(w*0.5,h*0.5,8,w*0.5,h*0.5,w*0.48);
    g.addColorStop(0.0,"rgba(255,246,214,0.78)");
    g.addColorStop(0.48,"rgba(255,232,175,0.34)");
    g.addColorStop(1.0,"rgba(255,220,150,0.0)");
    c.fillStyle=g; c.fillRect(0,0,w,h);
  });
  haloTex.colorSpace=T.SRGBColorSpace;
  const haloGlowMat=new T.MeshBasicMaterial({
    map:haloTex, transparent:true, opacity:0.52, depthWrite:false, side:T.DoubleSide
  });
  // Boost backlit halo opacity in night mode via subtle custom emissive hook
  nightState.emissiveMats.push({
    m:{get emissiveIntensity(){return haloGlowMat.opacity;}, set emissiveIntensity(v){haloGlowMat.opacity=v;}},
    day:0.48, night:0.96
  });

  // Helper: place backlit blue SOGO sign with soft radial backlit halo behind it
  function mountSogoSign(p0,p1,u,y,t,scaleL,isEmblem=false){
    const e=edge(p0,p1);
    const [px,py,pz]=e.pt(u,y,t);
    const [hx,hy,hz]=e.pt(u,y,t+0.025);
    if(isEmblem){
      emit(base,mats.sogoBlue,geoEmblem,px,py,pz,scaleL,scaleL,scaleL,e.r);
      const p=new T.Mesh(new T.PlaneGeometry(3.2*scaleL,3.2*scaleL),haloGlowMat);
      p.position.set(hx,hy,hz); p.rotation.y=e.r; base.add(p);
    }else{
      emit(base,mats.sogoBlue,geoLetters,px,py,pz,scaleL,scaleL,scaleL,e.r);
      const p=new T.Mesh(new T.PlaneGeometry(10.2*scaleL,3.3*scaleL),haloGlowMat);
      p.position.set(hx,hy,hz); p.rotation.y=e.r; base.add(p);
    }
  }

  // (A) SE Corner South Face (Hennessy Rd, curated/03.jpg & 33.jpg): giant backlit SOGO
  mountSogoSign([39.69,17.92],[49.57,17.97],-0.1,8.85,0.02,0.80,false);
  // (B) SE 45° Chamfer Face (curated/03.jpg & 33.jpg): iconic backlit circular SOGO emblem
  mountSogoSign([49.57,17.97],[51.38,15.51],0.0,8.85,0.02,0.92,true);
  // (C) SE Corner East Point Rd Face (38.jpg & curated/02.jpg): giant backlit SOGO centered cleanly above glass entrance
  mountSogoSign([51.38,15.51],[46.65,-0.50],-2.6,8.85,0.02,0.80,false);
  // (D) Central Hennessy Rd Flagship Entrance Fascia (curated/01.jpg & 34.jpg): circular emblem + SOGO
  mountSogoSign([-45.69,17.58],[39.69,17.92],3.2,8.25,0.22,0.80,false);
  mountSogoSign([-45.69,17.58],[39.69,17.92],-2.8,8.25,0.22,0.94,true);
  // (E) North Lockhart Rd 2/F central SOGO badge (refs/18.jpg)
  mountSogoSign([41.50,-17.97],[-48.27,-18.24],-1.2,7.9,0.22,0.68,false);

  // =========================================================================
  // 3. BLENDER BESPOKE #4: CANTILEVERED SLOPED RIBBED SE CORNER CANOPY (sogoCornerCanopy)
  //    Origin at exact SE corner knuckle [49.57, 4.55, 17.97]
  // =========================================================================
  const geoCanopy=window.sogoCornerCanopy(T);
  const canopyMesh=new T.Mesh(geoCanopy,mats.canopyMetal);
  canopyMesh.position.set(49.57,Y.canopyBot,17.97);
  base.add(canopyMesh);

  // Recessed warm soffit LED downlights & linear architectural glow trim beneath SE corner canopy (33.jpg, 38.jpg)
  const eH_SE=edge([39.69,17.92],[49.57,17.97]);
  for(let u=-4.0;u<=4.0;u+=2.0){
    const [dx,dy,dz]=eH_SE.pt(u,Y.canopyBot-0.02,1.35);
    box(base,mats.lobbyGlow,0.36,0.06,0.36,dx,dy,dz,eH_SE.r);
  }
  const [lhx,lhy,lhz]=eH_SE.pt(0,Y.canopyBot-0.01,0.35);
  box(base,mats.ledGold,9.6,0.06,0.12,lhx,lhy,lhz,eH_SE.r);
  const eEP1=edge([51.38,15.51],[46.65,-0.50]);
  for(let u=-6.5;u<=5.5;u+=2.4){
    const [dx,dy,dz]=eEP1.pt(u,Y.canopyBot-0.02,1.35);
    box(base,mats.lobbyGlow,0.36,0.06,0.36,dx,dy,dz,eEP1.r);
  }
  const [lex,ley,lez]=eEP1.pt(-0.5,Y.canopyBot-0.01,0.35);
  box(base,mats.ledGold,14.5,0.06,0.12,lex,ley,lez,eEP1.r);

  // =========================================================================
  // 4. BLENDER BESPOKE #5: MTR EXIT D1 CURVED WING LIFT CANOPY (sogoMtrLiftCanopy)
  //    Verified from curated/06.jpg (Lockhart Road x=+24.9, z=-20.8)
  // =========================================================================
  const geoMtrCanopy=window.sogoMtrLiftCanopy(T);
  const mtrCanopyMesh=new T.Mesh(geoMtrCanopy,mats.steelMat);
  mtrCanopyMesh.position.set(24.9,4.05,-21.25);
  mtrCanopyMesh.rotation.y=pi; // Cantilevers outward toward Lockhart Rd (-Z)
  base.add(mtrCanopyMesh);

  // Stainless handrails on MTR Exit D1 ramp (curated/06.jpg)
  for(const rx of [23.15,26.65]){
    beam(base,mats.steelMat,[rx,0.95,-21.4],[rx,0.95,-22.7],0.06);
    for(const rz of [-21.45,-22.05,-22.65]) tube(base,mats.steelMat,rx,0.48,rz,0.03,0.95,0.03,8);
  }

  // =========================================================================
  // 5. BLENDER BESPOKE #6: CAUSEWAY BAY GOOSENECK CAST-IRON STREET LAMPS (sogoStreetLamp)
  //    Verified from curated/02.jpg, curated/04.jpg, curated/05.jpg, refs/38.jpg
  // =========================================================================
  const geoLamp=window.sogoStreetLamp(T);
  const lampBulbMat=mat(0xfff1cc,.25,.02,{emissive:0xffd478,emissiveIntensity:0.45});
  nightState.emissiveMats.push({m:lampBulbMat,day:0.45,night:2.40});
  const LAMPS=[
    // Hennessy Road sidewalk (facing south toward carriageway, rotY=0)
    [-36.5,21.2,0.0], [-14.0,21.2,0.0], [12.5,21.2,0.0], [34.5,21.2,0.0],
    // East Point Road sidewalk curb (t >= 3.25 m outward -> cleanly outside 2.65 m SE canopy & inside WALK_POLY!)
    [53.75,11.9,1.85], [50.90,0.9,1.85], [47.2,-10.2,1.85],
    // Lockhart Road sidewalk (facing north into Lockhart Rd, rotY=pi)
    [34.5,-21.1,pi], [10.5,-21.1,pi], [-14.5,-21.1,pi], [-36.5,-21.1,pi],
  ];
  for(const [lx,lz,rot] of LAMPS){
    emit(ground,mats.bronzeDark,geoLamp,lx,0.14,lz,1,1,1,rot);
    // Warm glowing glass lantern globe suspended inside bell shade at local (0, 5.18, +1.16)
    const gx=lx+Math.sin(rot)*1.16, gz=lz+Math.cos(rot)*1.16;
    oval(ground,lampBulbMat,gx,5.28,gz,0.15,0.17,0.15);
  }

  // =========================================================================
  // 6. BLENDER BESPOKE #7: ROOFTOP CIRCULAR FRP COOLING TOWERS (sogoCoolingTower)
  //    4 on West Wing roof + 2 on East Wing mechanical deck (ortho_grid.png, refs/18.jpg)
  // =========================================================================
  const geoCooler=window.sogoCoolingTower(T);
  for(const [cx,cy,cz] of COOLING_POS){
    emit(roof,mats.frpGrey,geoCooler,cx,cy,cz,1,1,1,0);
  }

  // =========================================================================
  // 7. ORIGINAL PROCEDURAL LED BILLBOARD ARTWORK & PERMANENT BUILDING/STREET SIGNAGE
  //    Policy: Real permanent building/store/MTR/street signs restored faithfully;
  //    rotating commercial LED billboards & promotional boxes use 100% ORIGINAL artwork!
  // =========================================================================
  // (A) GIANT 71.68 m x 19.20 m CVISION OUTDOOR LED MEGA-BILLBOARD (Original Hong Kong Kinetic Harbour Art)
  const cvisionTex=hk.canvas(1024,276,(c,w,h)=>{
    // Deep nocturnal Victoria Harbour gradient backdrop
    const bg=c.createLinearGradient(0,0,w,h);
    bg.addColorStop(0.0,"#071836");
    bg.addColorStop(0.35,"#0d2d66");
    bg.addColorStop(0.68,"#241b58");
    bg.addColorStop(1.0,"#091b38");
    c.fillStyle=bg; c.fillRect(0,0,w,h);

    // Sweeping kinetic neon ribbons (cyan, magenta-coral, warm gold) across full 71.68m canvas
    const ribbons=[
      ["rgba(0,225,255,0.88)",36,0.34,18,0.011],
      ["rgba(255,74,142,0.82)",28,0.52,26,0.0085],
      ["rgba(255,204,64,0.86)",22,0.68,20,0.0125],
      ["rgba(92,168,255,0.55)",48,0.22,16,0.007],
    ];
    for(const [col,lw,yFrac,amp,freq] of ribbons){
      c.strokeStyle=col; c.lineWidth=lw; c.lineCap="round";
      c.beginPath();
      for(let x=0;x<=w;x+=12){
        const y=h*yFrac+Math.sin(x*freq+yFrac*9)*amp+Math.cos(x*freq*0.45)*amp*0.6;
        if(x===0) c.moveTo(x,y); else c.lineTo(x,y);
      }
      c.stroke();
    }

    // Stylized Hong Kong Island / Causeway Bay skyline silhouette along lower third
    c.fillStyle="rgba(8,20,46,0.72)";
    const towers=[[40,78],[85,112],[122,92],[168,136],[214,88],[260,124],[312,96],[690,110],[738,142],[788,96],[835,126],[888,104],[940,84]];
    for(const [tx,th] of towers){
      c.fillRect(tx,h-th,38,th);
      c.fillStyle="rgba(255,222,130,0.62)";
      for(let wy=h-th+10;wy<h-14;wy+=14){
        for(let wx=tx+6;wx<tx+32;wx+=10) c.fillRect(wx,wy,5,6);
      }
      c.fillStyle="rgba(8,20,46,0.72)";
    }

    // Luminous geometric sun/moon ring & Causeway Bay original civic artwork typography
    c.strokeStyle="#ffd45c"; c.lineWidth=6;
    c.beginPath(); c.arc(w*0.5,h*0.48,96,0,Math.PI*2); c.stroke();
    c.strokeStyle="rgba(0,229,255,0.75)"; c.lineWidth=3;
    c.beginPath(); c.arc(w*0.5,h*0.48,112,0,Math.PI*2); c.stroke();

    c.textAlign="center"; c.textBaseline="middle";
    c.fillStyle="#ffffff";
    c.font="700 62px 'Noto Sans CJK HK', 'Noto Sans TC', sans-serif";
    c.fillText("銅鑼灣 · 維港光影",w*0.5,h*0.40);
    c.fillStyle="#7ef2ff";
    c.font="700 28px system-ui, sans-serif";
    c.fillText("CAUSEWAY BAY · HONG KONG LIGHTSCAPE",w*0.5,h*0.64);

    // Left & right glowing geometric medallions
    for(const cx of [140,w-140]){
      c.fillStyle="rgba(255,255,255,0.14)";
      c.beginPath(); c.arc(cx,h*0.42,56,0,Math.PI*2); c.fill();
      c.strokeStyle="#6aeaff"; c.lineWidth=4;
      c.beginPath(); c.arc(cx,h*0.42,42,0,Math.PI*2); c.stroke();
    }

    // Subtle LED display pixel scanline texture for close-up realism
    c.fillStyle="rgba(0,0,0,0.14)";
    for(let y=0;y<h;y+=4) c.fillRect(0,y,w,1);
  });
  cvisionTex.colorSpace=T.SRGBColorSpace;
  cvisionTex.anisotropy=8;
  const cvisionMat=new T.MeshStandardMaterial({
    map:cvisionTex, emissiveMap:cvisionTex, emissive:new T.Color(0xffffff),
    emissiveIntensity:0.52, roughness:0.26, metalness:0.05
  });
  nightState.emissiveMats.push({m:cvisionMat,day:0.52,night:1.65});
  addSign(body,cvisionMat,LED_W,LED_H,LED_X,LED_Y,LED_Z+0.30,0,0.10);

  // (B) East Point Road Secondary Cantilevered LED Screen (curated/04.jpg, original bright kinetic emerald/cyan art!)
  const epLedTex=hk.canvas(384,224,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,"#12b886"); g.addColorStop(0.5,"#15aabf"); g.addColorStop(1,"#228be6");
    c.fillStyle=g; c.fillRect(0,0,w,h);
    c.fillStyle="#ffd43b"; c.beginPath(); c.arc(w*0.26,h*0.5,58,0,Math.PI*2); c.fill();
    c.fillStyle="#ff6b6b"; c.beginPath(); c.arc(w*0.74,h*0.5,48,0,Math.PI*2); c.fill();
    c.fillStyle="#ffffff"; c.textAlign="center"; c.textBaseline="middle";
    c.font="700 34px 'Noto Sans CJK HK', sans-serif";
    c.fillText("東角藝廊",w*0.5,h*0.42);
    c.font="700 18px system-ui, sans-serif";
    c.fillText("EAST POINT ARTS",w*0.5,h*0.66);
  });
  epLedTex.colorSpace=T.SRGBColorSpace;
  const epLedMat=new T.MeshStandardMaterial({
    map:epLedTex, emissiveMap:epLedTex, emissive:new T.Color(0xffffff),
    emissiveIntensity:0.46, roughness:0.30
  });
  nightState.emissiveMats.push({m:epLedMat,day:0.46,night:1.45});
  const eEP2=edge([46.65,-0.50],[41.50,-17.97]);
  const [eplx,eply,eplz]=eEP2.pt(2.8,8.0,0.45);
  box(body,mats.bronzeDark,8.6,5.2,0.52,eplx,eply,eplz,eEP2.r);
  const [epsx,epsy,epsz]=eEP2.pt(2.8,8.0,0.74);
  addSign(body,epLedMat,8.1,4.7,epsx,epsy,epsz,eEP2.r,0.08);

  // (C) SE Corner Illuminated Vertical Civic/Store Welcome Box (33.jpg, 38.jpg: tall backlit display on SE chamfer pier)
  const cornerVertMat=makeCanvasMat(160,384,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,"#ffffff"); g.addColorStop(0.35,"#e7f1ff"); g.addColorStop(1,"#0c5ec8");
    c.fillStyle=g; c.fillRect(0,0,w,h);
    c.fillStyle="#0c5ec8"; c.fillRect(14,16,w-28,6);
    c.textAlign="center"; c.textBaseline="middle";
    c.font="700 36px Georgia, serif"; c.fillText("SOGO",w*0.5,62);
    c.font="700 28px 'Noto Sans CJK HK', sans-serif"; c.fillText("崇光百貨",w*0.5,112);
    c.fillStyle="#d62828"; c.fillRect(22,148,w-44,44);
    c.fillStyle="#ffffff"; c.font="700 22px 'Noto Sans CJK HK', sans-serif";
    c.fillText("銅鑼灣旗艦店",w*0.5,170);
    c.fillStyle="#0c5ec8"; c.font="600 18px system-ui, sans-serif";
    c.fillText("B2/F - 16/F",w*0.5,232);
    c.fillStyle="#ffffff"; c.font="600 17px 'Noto Sans CJK HK', sans-serif";
    c.fillText("軒尼詩道 555 號",w*0.5,310);
    c.font="600 14px system-ui, sans-serif";
    c.fillText("555 HENNESSY RD",w*0.5,342);
  },{emissive:new T.Color(0xbad4ff),emissiveIntensity:0.35});
  nightState.emissiveMats.push({m:cornerVertMat,day:0.35,night:1.15});
  const eSE=edge([49.57,17.97],[51.38,15.51]);
  const [cvx,cvy,cvz]=eSE.pt(0,2.25,0.16);
  addSign(base,cornerVertMat,1.65,3.95,cvx,cvy,cvz,eSE.r,0.08);

  // (D) Glowing Entrance Door Transom 'SOGO' Signs on Hennessy SE, East Point SE & Central Hennessy (33.jpg, 38.jpg, 42.jpg)
  const doorSogoMat=makeCanvasMat(256,64,(c,w,h)=>{
    c.fillStyle="#112445"; c.fillRect(0,0,w,h);
    c.fillStyle="#2484ff"; c.textAlign="center"; c.textBaseline="middle";
    c.font="700 38px Georgia, serif"; c.fillText("SOGO  崇光",w*0.5,h*0.52);
  },{emissive:new T.Color(0x4ba0ff),emissiveIntensity:0.55});
  nightState.emissiveMats.push({m:doorSogoMat,day:0.55,night:1.55});
  addSign(base,doorSogoMat,3.4,0.62,44.5,3.55,16.95,0,0.12);
  const [dsx,dsy,dsz]=eEP1.pt(-3.35,3.55,-0.48);
  addSign(base,doorSogoMat,3.2,0.62,dsx,dsy,dsz,eEP1.r,0.12);
  addSign(base,doorSogoMat,4.6,0.72,3.45,4.15,17.68,0,0.12);

  // (E) PERMANENT BUILDING SIGN: EAST POINT CENTRE NEW WING ENTRANCE (refs/03.jpg: x=-29.5, z=+17.1)
  const newWingSignMat=makeCanvasMat(512,128,(c,w,h)=>{
    c.fillStyle="#cfd7dc"; c.fillRect(0,0,w,h);
    c.fillStyle="#15191f"; c.textAlign="center"; c.textBaseline="middle";
    c.font="700 36px system-ui, sans-serif";
    c.fillText("EAST POINT CENTRE",w*0.5,h*0.34);
    c.font="700 28px 'Noto Sans CJK HK', sans-serif";
    c.fillText("東角中心（新翼 NEW WING）",w*0.5,h*0.66);
    c.font="600 18px system-ui, sans-serif";
    c.fillText("軒尼詩道 555 HENNESSY ROAD",w*0.5,h*0.88);
  });
  addSign(base,newWingSignMat,5.2,1.18,-29.5,3.62,17.04,0,0.08);
  // Projecting golden glowing 'SOGO CLUB' directory blade (refs/03.jpg top-left!)
  const sogoClubMat=makeCanvasMat(256,160,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,"#c69b42"); g.addColorStop(1,"#7e5d1e");
    c.fillStyle=g; c.fillRect(0,0,w,h);
    c.strokeStyle="#ffe7a0"; c.lineWidth=5; c.strokeRect(6,6,w-12,h-12);
    c.fillStyle="#fff8dc"; c.textAlign="center"; c.textBaseline="middle";
    c.font="700 34px Georgia, serif"; c.fillText("SOGO CLUB",w*0.5,h*0.36);
    c.font="600 20px 'Noto Sans CJK HK', sans-serif"; c.fillText("11/F - 16/F 崇光會所",w*0.5,h*0.72);
  },{emissive:new T.Color(0xe6b650),emissiveIntensity:0.42});
  nightState.emissiveMats.push({m:sogoClubMat,day:0.42,night:1.30});
  addSign(base,sogoClubMat,1.55,0.95,-32.9,3.55,18.25,pi*0.5,0.14);

  // (F) PERMANENT BUILDING SIGN: EAST POINT CENTRE OLD WING ON EAST POINT RD (refs/04.jpg!)
  const oldWingSignMat=makeCanvasMat(512,128,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,0);
    g.addColorStop(0,"#d4d8dc"); g.addColorStop(0.5,"#eceff2"); g.addColorStop(1,"#c8ccd2");
    c.fillStyle=g; c.fillRect(0,0,w,h);
    c.fillStyle="#9b1b28"; c.textAlign="center"; c.textBaseline="middle";
    c.font="700 40px system-ui, sans-serif";
    c.fillText("EAST POINT CENTRE",w*0.5,h*0.35);
    c.font="700 34px 'Noto Sans CJK HK', sans-serif";
    c.fillText("東角中心 · 555 軒尼詩道",w*0.5,h*0.74);
  });
  const [owx,owy,owz]=eEP2.pt(-5.2,4.1,0.42);
  addSign(base,oldWingSignMat,4.8,1.10,owx,owy,owz,eEP2.r,0.08);

  // (G) MTR CAUSEWAY BAY STATION SIGNAGE: EXIT D2/D3 (Hennessy Rd), EXIT D1 (Lockhart Rd) & LIFT PAVILION (curated/06.jpg)
  function makeMtrPortalMat(exitLabel){
    return makeCanvasMat(384,96,(c,w,h)=>{
      c.fillStyle="#161c24"; c.fillRect(0,0,w,h);
      // Burgundy MTR roundel on left
      c.fillStyle="#a6192e"; c.beginPath(); c.arc(46,h*0.5,32,0,Math.PI*2); c.fill();
      c.strokeStyle="#ffffff"; c.lineWidth=4.5;
      c.beginPath(); c.arc(38,h*0.5,14,-1.05,1.05); c.stroke();
      c.beginPath(); c.arc(54,h*0.5,14,Math.PI-1.05,Math.PI+1.05); c.stroke();
      c.beginPath(); c.moveTo(46,h*0.5-18); c.lineTo(46,h*0.5+18); c.stroke();
      // Bilingual station text
      c.fillStyle="#ffffff"; c.textAlign="left"; c.textBaseline="middle";
      c.font="700 30px 'Noto Sans CJK HK', sans-serif";
      c.fillText("銅鑼灣站  "+exitLabel,92,h*0.36);
      c.font="600 18px system-ui, sans-serif";
      c.fillText("Causeway Bay Station",92,h*0.72);
    },{emissive:new T.Color(0x90a8c8),emissiveIntensity:0.28});
  }
  const mtrD2Mat=makeMtrPortalMat("D2 · D3");
  const mtrD1Mat=makeMtrPortalMat("D1");
  nightState.emissiveMats.push({m:mtrD2Mat,day:0.28,night:0.95},{m:mtrD1Mat,day:0.28,night:0.95});
  addSign(base,mtrD2Mat,4.8,0.88,-2.6,3.95,17.84,0,0.10);
  addSign(base,mtrD1Mat,4.8,0.88,-1.6,4.15,-18.58,pi,0.10);
  addSign(base,mtrD1Mat,3.2,0.82,24.9,3.75,-21.38,pi,0.08);

  // Iconic large burgundy MTR roundel plate on Lockhart Rd Exit D1 Lift Pavilion upper fascia (curated/06.jpg!)
  const mtrLiftHeaderMat=makeCanvasMat(256,96,(c,w,h)=>{
    c.fillStyle="#d8dde2"; c.fillRect(0,0,w,h);
    c.fillStyle="#a6192e"; c.beginPath(); c.arc(64,h*0.5,34,0,Math.PI*2); c.fill();
    c.strokeStyle="#ffffff"; c.lineWidth=5;
    c.beginPath(); c.arc(56,h*0.5,15,-1.05,1.05); c.stroke();
    c.beginPath(); c.arc(72,h*0.5,15,Math.PI-1.05,Math.PI+1.05); c.stroke();
    c.beginPath(); c.moveTo(64,h*0.5-19); c.lineTo(64,h*0.5+19); c.stroke();
    c.fillStyle="#222a34"; c.textAlign="left"; c.textBaseline="middle";
    c.font="700 22px 'Noto Sans CJK HK', sans-serif"; c.fillText("出口 D1",114,h*0.38);
    c.font="600 16px system-ui, sans-serif"; c.fillText("EXIT D1 LIFT",114,h*0.70);
  });
  addSign(base,mtrLiftHeaderMat,3.4,1.18,24.9,5.0,-21.36,pi,0.06);

  // (H) Lockhart Rd 2/F Original Civic/Arts Promotional Lightboxes (refs/18.jpg, curated/05.jpg)
  const lockhartPosterMat=makeCanvasMat(256,144,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,"#1c3866"); g.addColorStop(0.5,"#3b5bdb"); g.addColorStop(1,"#e64980");
    c.fillStyle=g; c.fillRect(0,0,w,h);
    c.fillStyle="rgba(255,255,255,0.22)";
    c.beginPath(); c.arc(w*0.24,h*0.5,42,0,Math.PI*2); c.fill();
    c.fillStyle="#ffffff"; c.textAlign="center"; c.textBaseline="middle";
    c.font="700 28px Georgia, serif"; c.fillText("SOGO · 崇光",w*0.55,h*0.42);
    c.font="600 16px system-ui, sans-serif"; c.fillText("CAUSEWAY BAY SEASON",w*0.55,h*0.70);
  },{emissive:new T.Color(0x90a8e0),emissiveIntensity:0.25});
  nightState.emissiveMats.push({m:lockhartPosterMat,day:0.25,night:0.95});
  for(const lx of [-34,-18,16,32]){
    addSign(base,lockhartPosterMat,10.2,4.4,lx,7.9,-18.42,pi,0.12);
  }

  // (I) OFFICIAL HONG KONG BILINGUAL STREET SIGNS & BUS STOPS (38.jpg, curated/04.jpg, context.json)
  function addHKStreetSign(en,zh,num,x,y,z,rotY,poleH=y){
    const m=makeCanvasMat(256,88,(c,w,h)=>{
      c.fillStyle="#f4f4f0"; c.fillRect(0,0,w,h);
      c.strokeStyle="#202226"; c.lineWidth=7; c.strokeRect(5,5,w-10,h-10);
      c.fillStyle="#181a1d"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 22px system-ui, sans-serif"; c.fillText(en,w*0.5,h*0.32);
      c.font="700 26px 'Noto Sans CJK HK', sans-serif"; c.fillText(zh+(num?"  "+num:""),w*0.5,h*0.70);
    });
    // Supporting pole grounded cleanly on sidewalk + double-sided street plaque
    tube(ground,mats.bronzeDark,x,poleH*0.5,z,0.045,poleH,0.045,8);
    addSign(ground,m,1.35,0.46,x,y-0.12,z,rotY,0.06);
  }
  // East Point Rd entrance pole (clear of SE canopy lip; pole extends to 4.02 m cleanly through Taxi Stand sign!)
  addHKStreetSign("East Point Road","東角道","26",53.95,3.20,13.6,0.3,4.02);
  addHKStreetSign("Hennessy Road","軒尼詩道","555",41.2,3.20,21.5,0.0);
  addHKStreetSign("Yee Wo Street","怡和街","",52.8,3.20,21.5,0.0);
  addHKStreetSign("Lockhart Road","駱克道","545",44.4,3.20,-20.2,pi);

  // Yellow HK "Taxi Stand 的士站" sign mounted solidly on the same 4.02 m East Point Rd pole (refs/38.jpg!)
  const taxiSignMat=makeCanvasMat(160,72,(c,w,h)=>{
    c.fillStyle="#f0b818"; c.fillRect(0,0,w,h);
    c.strokeStyle="#181a1d"; c.lineWidth=5; c.strokeRect(4,4,w-8,h-8);
    c.fillStyle="#181a1d"; c.textAlign="center"; c.textBaseline="middle";
    c.font="700 20px system-ui, sans-serif"; c.fillText("Taxi Stand",w*0.5,h*0.33);
    c.font="700 22px 'Noto Sans CJK HK', sans-serif"; c.fillText("的士站",w*0.5,h*0.72);
  });
  addSign(ground,taxiSignMat,0.92,0.42,53.95,3.72,13.6,0.3,0.06);

  // Iconic SOGO Causeway Bay Bus Stops along Hennessy Rd (context.json: x = -22, -2, +16, z = +21.3 m)
  const busStopMat=makeCanvasMat(128,160,(c,w,h)=>{
    c.fillStyle="#d62828"; c.fillRect(0,0,w,42);
    c.fillStyle="#f5f5f2"; c.fillRect(0,42,w,h-42);
    c.fillStyle="#ffffff"; c.textAlign="center"; c.textBaseline="middle";
    c.font="700 18px 'Noto Sans CJK HK', sans-serif"; c.fillText("崇光百貨",w*0.5,22);
    c.fillStyle="#1b222c"; c.font="700 18px system-ui, sans-serif"; c.fillText("SOGO",w*0.5,68);
    c.font="600 15px system-ui, sans-serif"; c.fillText("2A · 8 · 112",w*0.5,104);
    c.fillText("116 · 601 · 968",w*0.5,130);
  });
  for(const bx of [-21.8,-3.5,15.5]){
    tube(ground,mats.steelMat,bx,1.55,21.3,0.04,3.1,0.04,8);
    addSign(ground,busStopMat,0.52,0.72,bx,2.45,21.3,0,0.08);
  }

  // =========================================================================
  // 8. TRAFFIC SIGNALS, PEDESTRIAN RAILINGS, BOLLARDS, FIRE HYDRANT & TREES
  //    Verified from refs/05.jpg, 33.jpg, 34.jpg, 38.jpg, curated/01.jpg, 04.jpg, 05.jpg
  // =========================================================================
  const sigRed=mat(0xff3030,.28,.02,{emissive:0xff2424,emissiveIntensity:1.1});
  const sigGreen=mat(0x22e068,.28,.02,{emissive:0x1cd860,emissiveIntensity:1.1});
  nightState.emissiveMats.push({m:sigRed,day:1.1,night:2.2},{m:sigGreen,day:1.1,night:2.2});
  for(const [tx,tz,rot,isGreen] of [
    [38.4,21.6,0.0,false],[53.9,21.6,0.4,true],[55.1,15.2,1.6,false],[38.4,39.4,pi,false]
  ]){
    tube(ground,mats.bronzeDark,tx,2.2,tz,0.07,4.4,0.06,8);
    box(ground,mats.bronzeDark,0.34,0.92,0.34,tx,3.35,tz,rot);
    box(ground,isGreen?sigGreen:sigRed,0.18,0.18,0.38,tx,isGreen?3.12:3.55,tz,rot);
  }

  // Hong Kong cast-iron pedestrian railings along Hennessy Rd curb (leaving crosswalks open!)
  for(let rx=-46;rx<=32;rx+=2.4){
    if(Math.abs(rx+2)<4.5||Math.abs(rx+22)<3.0) continue; // Bus boarding gaps
    box(ground,mats.bronzeDark,2.3,0.06,0.05,rx,1.02,21.85);
    box(ground,mats.bronzeDark,2.3,0.05,0.05,rx,0.22,21.85);
    tube(ground,mats.bronzeDark,rx-1.15,0.56,21.85,0.03,1.02,0.03,6);
  }
  // Steel pedestrian bollards along East Point Rd & Lockhart Rd (curated/04.jpg, 05.jpg)
  for(let lx=-42;lx<=42;lx+=4.8){
    if(Math.abs(lx-24.9)<3.2) continue;
    tube(ground,mats.bronzeDark,lx,0.52,-21.75,0.065,0.88,0.06,8);
  }
  // Classic Hong Kong red cast-iron fire hydrant at NE corner East Point Rd x Lockhart Rd (curated/04.jpg!)
  tube(ground,mats.mtrRed,44.4,0.48,-19.8,0.14,0.82,0.12,10);
  oval(ground,mats.mtrRed,44.4,0.92,-19.8,0.14,0.10,0.14);

  // VERIFIED STREET TREES — strictly grounded in soil pits/metal guards (ZERO floating!)
  // (1) Two slender street trees flanking the right side of central SOGO Hennessy Rd (refs/34.jpg, 37.jpg, curated/01.jpg!)
  //     Leaves MTR Exit D2/D3 portal (x=-2.6) wide open and clearly legible!
  for(const [tx,tz,th] of [[1.4,21.0,7.0],[6.6,21.0,6.8]]){
    box(ground,mats.bronzeDark,1.2,0.10,1.2,tx,0.16,tz); // Cast-iron tree grate flush on sidewalk
    tree(ground,tx,0.14,tz,th);
  }
  // (2) Two caged street trees along Lockhart Rd north sidewalk (curated/05.jpg!)
  for(const [tx,tz,th] of [[-19.5,-21.1,6.4],[8.5,-21.1,6.2]]){
    box(ground,mats.bronzeDark,1.1,0.10,1.1,tx,0.16,tz);
    // Cylindrical vertical bar tree guard cage (seen in curated/05.jpg!)
    for(let a=0;a<8;a++){
      const ang=a*pi*0.25;
      tube(ground,mats.bronzeDark,tx+Math.cos(ang)*0.34,0.95,tz+Math.sin(ang)*0.34,0.018,1.6,0.018,6);
    }
    tree(ground,tx,0.14,tz,th);
  }
};
