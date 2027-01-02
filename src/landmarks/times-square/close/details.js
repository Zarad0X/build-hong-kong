// Close-up architectural details, 12 Blender 5.2 sculpted assets (23 total instances),
// 2021–2026 NE Piazza wraparound frameless 3-facet LED clock monolith & 3D navy-blue interlocking
// armillary-sphere sculpture, enlarged circular medallion & 3D golden Art Deco clock relief,
// clear-glass triple express escalators + radial sunburst stone relief, mirror-silver Lane Crawford
// & recessed 食通天 passage, 3D mirror-silver TIFFANY & CO. + 時代廣場 NW signage, flush Matheson St
// chrome signage & recessed white coffered ceiling, coarse-granite MTR Exit A pier with side-mounted
// maroon roundel & twin antique-bronze plaques + white-pebble fern bed, natural branching broadleaf
// street trees, densely packed lush planters, authentic brown Matheson St nameplate & twin-arm blue P
// gantry, and zero-Z-fighting street markings for Times Square (時代廣場).
// Loaded ONLY in mapExterior and viewer (never in distant "map").
window.timesSquareDetails=(kit,R)=>{
  const {T,hk,pi,mat,metal,box,tube,beam,edge,body,base,ground}=kit;
  const {
    Y,ANCHORS,
    graniteMain,graniteMid,graniteLight,mtrGranite,graniteDark,champagneStone,
    bronzeDark,bronzeGold,silverSign,tiffanySilver,antiqueBronze,steelMat,chromeTrim,aluMullion,louverDark,
    stepGranite,pebbleMat,roadYellowMat,ironBlack,monolithCharcoal,sculptureBlue,
    lobbyGlow,shopInterior,ceilingWhite,balustradeGlass,innerDark
  }=R;
  const P=window.HK_PROPS||{};

  const nightEmissives=[];
  function trackNight(m,dayInt,nightInt){
    m.emissiveIntensity=dayInt;
    nightEmissives.push([m,dayInt,nightInt]);
    return m;
  }

  function signPlate(group,w,h,x,y,z,ry,paint,dayInt=0.16,nightInt=0.95,cw=1024,ch=256){
    const map=hk.canvas(cw,ch,paint);
    const m=new T.MeshStandardMaterial({
      map,roughness:0.32,metalness:0.08,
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
  // 1. 2021–2026 NE OPEN PIAZZA WRAPAROUND FRAMELESS 3-FACET LED CLOCK MONOLITH
  //    & 3D NAVY-BLUE INTERLOCKING ARMILLARY SCULPTURE (refs/01, 03, 09, 12.jpg!)
  //    - Continuous full-bleed wraparound LED screen across all 3 facets (ZERO thick black side flaps!)
  //    - NO extra standalone black shoulder slab on right or tall black wall on left!
  //    - Vector Roman numeral clock dial (drawn via canvas paths, zero unverified fillText!)
  // =========================================================================
  const clockHands=[];
  {
    const [sx,sy,sz]=ANCHORS.sculpturePos;
    const ry=-pi/4;
    const monGrp=new T.Group();
    monGrp.position.set(sx,sy,sz);
    monGrp.rotation.y=ry;
    base.add(monGrp);

    const addLocalBox=(m,x,y,z,w,h,d,r=0)=>{
      const g=new T.Mesh(new T.BoxGeometry(w,h,d),m);
      g.position.set(x,y,z); g.rotation.y=r;
      monGrp.add(g); return g;
    };

    // Low dark charcoal granite footing step seating cleanly into the curved piazza steps (12.jpg!)
    addLocalBox(monolithCharcoal,0,-0.22,-0.15,4.15,1.08,1.90);
    // Recessed compact internal core strictly BEHIND the taller, sleeker 3-facet wraparound LED panels!
    addLocalBox(monolithCharcoal,0,3.12,-0.52,2.45,5.50,0.92);
    // Razor-slim anodized top & bottom rim caps (0.07 m thin — sleek tall wrap proportions matching 03/12.jpg!)
    addLocalBox(ironBlack,0,5.94,-0.20,2.78,0.08,1.38);
    addLocalBox(ironBlack,0,0.34,-0.16,2.78,0.08,1.44);

    // Continuous 3-facet seamless deep cerulean sky + crisp sculpted sunlit white cumulus cloud formations + vector Roman clock (12.jpg!)
    const wrapTex=hk.canvas(1536,1152,(c,W,H)=>{
      const sky=c.createLinearGradient(0,0,0,H);
      sky.addColorStop(0.00,"#024eb0"); sky.addColorStop(0.35,"#0684e0");
      sky.addColorStop(0.70,"#14aef4"); sky.addColorStop(1.00,"#0576d0");
      c.fillStyle=sky; c.fillRect(0,0,W,H);

      // Crisp sculpted billowing cumulus cloud masses (hard-edged painterly cumulus silhouettes with shadowed bellies — ZERO polka dots!)
      const r=hk.rng(20220209);
      const drawCumulus=(bx,by,bw,bh,nLobes)=>{
        c.save();
        // 1. Soft slate-blue cloud shadow base
        c.fillStyle="rgba(165,214,244,0.88)";
        c.beginPath();
        for(let i=0;i<nLobes;i++){
          const t=(i/(nLobes-1))-0.5;
          const lx=bx+t*bw+(r()-0.5)*bw*0.10;
          const ly=by+bh*0.22+(r()-0.5)*bh*0.12;
          const rad=(0.14+0.09*r())*bw;
          c.moveTo(lx+rad,ly); c.arc(lx,ly,rad,0,pi*2);
        }
        c.fill();
        // 2. Crisp bright pure-white sunlit cumulus billow crowns
        c.fillStyle="rgba(255,255,255,0.95)";
        c.beginPath();
        for(let i=0;i<nLobes+5;i++){
          const t=(i/(nLobes+4))-0.5;
          const arch=Math.cos(t*pi)*bh*0.58;
          const lx=bx+t*bw*0.90+(r()-0.5)*bw*0.10;
          const ly=by-arch*0.72+(r()-0.5)*bh*0.16;
          const rad=(0.11+0.10*r())*bw;
          c.moveTo(lx+rad,ly); c.arc(lx,ly,rad,0,pi*2);
        }
        c.fill();
        c.restore();
      };
      // Sculpted sunlit cumulus banks sweeping across left, center & right facets with bold blue sky gaps (matching 12.jpg!)
      drawCumulus(W*0.15,H*0.42,W*0.28,H*0.22,8);
      drawCumulus(W*0.50,H*0.33,W*0.30,H*0.24,10);
      drawCumulus(W*0.85,H*0.40,W*0.28,H*0.22,8);
      drawCumulus(W*0.26,H*0.76,W*0.34,H*0.26,10);
      drawCumulus(W*0.72,H*0.74,W*0.36,H*0.26,10);
      drawCumulus(W*0.48,H*0.90,W*0.38,H*0.20,9);
      // Soft atmospheric cloud haze behind Roman clock dial (12.jpg!)
      const dCx=W*0.50, dCy=H*0.30, dR=H*0.195;
      const halo=c.createRadialGradient(dCx,dCy,dR*0.10,dCx,dCy,dR*1.20);
      halo.addColorStop(0,"rgba(255,255,255,0.92)");
      halo.addColorStop(0.62,"rgba(244,252,255,0.52)");
      halo.addColorStop(1,"rgba(200,238,255,0)");
      c.fillStyle=halo; c.beginPath(); c.arc(dCx,dCy,dR*1.20,0,pi*2); c.fill();

      // Bold crisp vector Roman numeral glyphs (XII, I..XI) drawn via canvas strokes (ZERO fillText!)
      const drawRomanGlyph=(sym,px,py,ang,h)=>{
        c.save(); c.translate(px,py); c.rotate(ang);
        c.strokeStyle="#0a1e32"; c.lineWidth=6.5; c.lineCap="square";
        const tokens=[...sym], gap=h*0.46, totalW=(tokens.length-1)*gap;
        tokens.forEach((ch,ti)=>{
          const ox=-totalW*0.5+ti*gap, hh=h*0.5, hw=h*0.28;
          c.beginPath();
          if(ch==="I"){
            c.moveTo(ox,-hh); c.lineTo(ox,hh);
            c.moveTo(ox-hw*0.5,-hh); c.lineTo(ox+hw*0.5,-hh);
            c.moveTo(ox-hw*0.5, hh); c.lineTo(ox+hw*0.5, hh);
          }else if(ch==="V"){
            c.moveTo(ox-hw,-hh); c.lineTo(ox,hh); c.lineTo(ox+hw,-hh);
          }else if(ch==="X"){
            c.moveTo(ox-hw,-hh); c.lineTo(ox+hw,hh);
            c.moveTo(ox+hw,-hh); c.lineTo(ox-hw,hh);
          }
          c.stroke();
        });
        c.restore();
      };
      const romans=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];
      for(let i=0;i<12;i++){
        const a=i*pi/6;
        drawRomanGlyph(romans[i], dCx+Math.sin(a)*dR*0.84, dCy-Math.cos(a)*dR*0.84, a, 32);
      }
      c.strokeStyle="rgba(16,38,58,0.75)"; c.lineWidth=3.0;
      for(let i=0;i<60;i++){
        if(i%5===0) continue;
        const a=i*pi/30;
        c.beginPath();
        c.moveTo(dCx+Math.sin(a)*dR*0.95, dCy-Math.cos(a)*dR*0.95);
        c.lineTo(dCx+Math.sin(a)*dR*1.02, dCy-Math.cos(a)*dR*1.02);
        c.stroke();
      }
      c.fillStyle="#0e2236"; c.beginPath(); c.arc(dCx,dCy,14,0,pi*2); c.fill();
    });

    const wrapLedMat=new T.MeshStandardMaterial({
      map:wrapTex,roughness:0.18,metalness:0.06,
      emissive:0xffffff,emissiveMap:wrapTex,emissiveIntensity:0.46
    });
    trackNight(wrapLedMat,0.46,1.38);

    // Build ONE continuous seamless TALL & SLEEK 3-facet wraparound LED screen mesh matching 03/12.jpg!
    const wingW=1.18, cenW=2.66, hScreen=5.55, yBot=0.36, yTop=yBot+hScreen, angW=0.68;
    const x1=-cenW/2, x2=cenW/2, zF=0.66;
    const x0=x1-wingW*Math.cos(angW), z0=zF-wingW*Math.sin(angW);
    const x3=x2+wingW*Math.cos(angW), z3=zF-wingW*Math.sin(angW);
    const totalW=wingW+cenW+wingW;
    const u0=0, u1=wingW/totalW, u2=(wingW+cenW)/totalW, u3=1;
    const ledGeo=new T.BufferGeometry();
    const posArr=[
      x0,yBot,z0, x1,yBot,zF, x1,yTop,zF,  x0,yBot,z0, x1,yTop,zF, x0,yTop,z0,
      x1,yBot,zF, x2,yBot,zF, x2,yTop,zF,  x1,yBot,zF, x2,yTop,zF, x1,yTop,zF,
      x2,yBot,zF, x3,yBot,z3, x3,yTop,z3,  x2,yBot,zF, x3,yTop,z3, x2,yTop,zF,
    ];
    const uvArr=[
      u0,0, u1,0, u1,1,  u0,0, u1,1, u0,1,
      u1,0, u2,0, u2,1,  u1,0, u2,1, u1,1,
      u2,0, u3,0, u3,1,  u2,0, u3,1, u2,1,
    ];
    ledGeo.setAttribute("position",new T.Float32BufferAttribute(posArr,3));
    ledGeo.setAttribute("uv",new T.Float32BufferAttribute(uvArr,2));
    ledGeo.computeVertexNormals();
    monGrp.add(new T.Mesh(ledGeo,wrapLedMat));

    // Back dark enclosure strictly BEHIND the angled wing planes (zero front bleed!)
    addLocalBox(monolithCharcoal,-x1-0.55,3.12,-0.54,0.95,5.50,0.82,-angW);
    addLocalBox(monolithCharcoal, x1+0.55,3.12,-0.54,0.95,5.50,0.82, angW);

    // Live Real-Time Hong Kong Clock Hands mounted cleanly on the center LED clock face
    const handMat=mat(0x16283a,.28,.28);
    const dialCenter=new T.Group();
    dialCenter.position.set(0, yBot+hScreen*(1.0-0.30), zF+0.03);
    monGrp.add(dialCenter);
    const hrPivot=new T.Group();
    const hrBar=new T.Mesh(new T.BoxGeometry(0.085,0.52,0.028),handMat);
    hrBar.position.set(0,0.22,0.01); hrPivot.add(hrBar);
    dialCenter.add(hrPivot);
    const minPivot=new T.Group();
    const minBar=new T.Mesh(new T.BoxGeometry(0.056,0.74,0.028),handMat);
    minBar.position.set(0,0.32,0.024); minPivot.add(minBar);
    dialCenter.add(minPivot);
    clockHands.push([hrPivot,minPivot]);

    // (Removed jarring bright white 2-panel left box — keeps NE steps clean and true to 03/12.jpg!)

    // BLENDER 5.2 SCULPTED 3D INTERLOCKING NAVY-BLUE ARMILLARY SCULPTURE (tsPiazzaSculpture × 1!)
    const scMesh=new T.Mesh(window.tsPiazzaSculpture(T),sculptureBlue);
    scMesh.position.set(0,5.96,-0.12);
    monGrp.add(scMesh);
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

  // =========================================================================
  // 2. REMAINING 11 BLENDER 5.2 SCULPTED ASSETS (22 MORE INSTANCES!)
  // =========================================================================

  // 2a. Enlarged Giant Circular Granite Entrance Medallion (tsMedallion × 1) & Monumental 3D Golden Art Deco Relief Emblem (tsMedallionEmblem × 1)
  const medY=15.10, medZ=ANCHORS.mainZ+0.56;
  const medMesh=new T.Mesh(window.tsMedallion(T),graniteLight);
  medMesh.position.set(ANCHORS.mainCenterX,medY,medZ);
  base.add(medMesh);

  // Warm deep antique-bronze recessed shadow plate behind the bold 3D openwork golden relief + luminous sky-blue clock dial (04/06/07.jpg!)
  const emblemBackMat=mat(0x2a2018,.52,.22,{emissive:0x1e160e,emissiveIntensity:0.10});
  trackNight(emblemBackMat,0.10,0.45);
  box(base,emblemBackMat,ANCHORS.mainCenterX,medY,medZ+0.67,3.72,3.72,0.05);
  const dialBlueMat=mat(0x66a0c8,.26,.16,{emissive:0x4a82aa,emissiveIntensity:0.24});
  trackNight(dialBlueMat,0.24,0.95);
  box(base,dialBlueMat,ANCHORS.mainCenterX,medY,medZ+0.73,1.36,1.36,0.04);

  const emblemMesh=new T.Mesh(window.tsMedallionEmblem(T),bronzeGold);
  emblemMesh.position.set(ANCHORS.mainCenterX,medY,medZ);
  base.add(emblemMesh);

  // 2b. Monumental Semicircular Palladian Stone Architrave Frame (tsArchFrame × 1) + Dark Radial Sunburst Mullions
  //     Positioned cleanly at archZ = ANCHORS.mainZ + 0.26 (9.92 m) — 100% clear of slanted POD_POLY wall (ZERO granite clipping!)
  const archFrameMesh=new T.Mesh(window.tsArchFrame(T),graniteLight);
  archFrameMesh.position.set(ANCHORS.mainCenterX,14.50,ANCHORS.mainZ+0.26);
  body.add(archFrameMesh);
  {
    const ax=ANCHORS.mainCenterX, ays=25.90, az=ANCHORS.mainZ+0.32, rMax=6.18;
    for(const rad of [1.45,3.05,4.65,6.05]){
      const segs=24;
      for(let i=0;i<segs;i++){
        const a0=pi*i/segs, a1=pi*(i+1)/segs;
        beam(body,bronzeDark,
          [ax+Math.cos(a0)*rad, ays+Math.sin(a0)*rad, az],
          [ax+Math.cos(a1)*rad, ays+Math.sin(a1)*rad, az], 0.085, 0.11);
      }
    }
    for(let i=1;i<=11;i++){
      const a=pi*i/12;
      const r0=(i%2===0)?1.45:3.05;
      beam(body,bronzeDark,
        [ax+Math.cos(a)*r0, ays+Math.sin(a)*r0, az],
        [ax+Math.cos(a)*rMax, ays+Math.sin(a)*rMax, az], 0.08, 0.11);
    }
    const archGlowMat=mat(0xffe0a8,.4,0,{emissive:0xffcf7a,emissiveIntensity:0.0});
    trackNight(archGlowMat,0.0,1.25);
    for(let fl=0;fl<4;fl++) box(body,archGlowMat,ax,17.2+fl*3.6,az-0.28,10.5,0.65,0.06);
    for(const by of [40.2,43.4,46.6,49.4]){
      const ringGlow=new T.Mesh(new T.CylinderGeometry(7.55,7.55,0.28,24,1,true,1.44*pi,0.58*pi),archGlowMat);
      ringGlow.position.set(-6.8,by,17.6);
      body.add(ringGlow);
    }
  }

  // 2c. Triple Parallel Grand Express Escalators (tsEntryEscalator × 1 + DARK GROOVED STEPS + CLEAR GLASS BALUSTRADES + BLACK HANDRAILS! — 13.jpg!)
  {
    const ex0=ANCHORS.mainCenterX, ey0=Y.deck, ez0=7.60;
    const escMesh=new T.Mesh(window.tsEntryEscalator(T),steelMat);
    escMesh.position.set(ex0,ey0,ez0);
    base.add(escMesh);

    // 3 parallel flights × 34 grooved dark charcoal aluminum steps with subtle yellow nose safety strips (13.jpg!)
    const stepMat=mat(0x202326,.62,.42);
    const noseYellow=mat(0xd8b434,.55,.08);
    const Z_RUN0=-1.35, Z_RUN1=-13.65, Y_TOP=8.40, N_STEPS=34;
    const dz=(Z_RUN1-Z_RUN0)/N_STEPS, dy=Y_TOP/N_STEPS;
    const stepGeo=new T.BoxGeometry(1.50,dy*1.08,Math.abs(dz)*1.12);
    const stepInst=new T.InstancedMesh(stepGeo,stepMat,3*N_STEPS);
    const noseGeo=new T.BoxGeometry(1.48,0.025,0.045);
    const noseInst=new T.InstancedMesh(noseGeo,noseYellow,3*N_STEPS);
    const dm=new T.Object3D();
    let idxS=0;
    for(const fx of [-2.01,0.0,2.01]){
      for(let s=0;s<N_STEPS;s++){
        const sy=ey0+(s+0.5)*dy, sz=ez0+Z_RUN0+(s+0.5)*dz;
        dm.position.set(ex0+fx,sy,sz); dm.rotation.set(0,0,0); dm.scale.set(1,1,1); dm.updateMatrix();
        stepInst.setMatrixAt(idxS,dm.matrix);
        dm.position.set(ex0+fx,sy+dy*0.54,sz+Math.abs(dz)*0.52); dm.updateMatrix();
        noseInst.setMatrixAt(idxS,dm.matrix);
        idxS++;
      }
    }
    stepInst.computeBoundingBox(); stepInst.computeBoundingSphere();
    noseInst.computeBoundingBox(); noseInst.computeBoundingSphere();
    base.add(stepInst); base.add(noseInst);

    // 4 CRYSTAL-CLEAR TEMPERED GLASS BALUSTRADES + GLOSSY BLACK MOVING RUBBER HANDRAILS (13.jpg!)
    const handrailMat=mat(0x141618,.26,.14);
    const glassShape=new T.Shape();
    // Shape in 2D (x = -z along ascent, y = height above deck), from bottom rounded newel to top landing
    glassShape.moveTo(-0.34,0.28);
    glassShape.absarc(-0.08,0.66,0.38,pi*1.32,pi*0.5,true);
    glassShape.lineTo(1.25,1.04);
    glassShape.lineTo(13.55,Y_TOP+1.04);
    glassShape.absarc(14.92,Y_TOP+0.66,0.38,pi*0.5,-pi*0.32,true);
    glassShape.lineTo(14.92,Y_TOP+0.26);
    glassShape.lineTo(13.55,Y_TOP+0.26);
    glassShape.lineTo(1.25,0.26);
    glassShape.closePath();
    const balGlassGeo=new T.ExtrudeGeometry(glassShape,{depth:0.032,bevelEnabled:false});
    // Map shape X (+ascent) -> -Z_Three, shape Y -> +Y_Three, extrude Z -> +X_Three via rotateY(pi/2)
    balGlassGeo.rotateY(pi/2);

    const escLightMat=mat(0xfff1cc,.25,0,{emissive:0xffd888,emissiveIntensity:0.75});
    trackNight(escLightMat,0.75,1.85);

    for(const bx of [-3.02,-1.01,1.01,3.02]){
      // Clear tempered glass balustrade pane
      const gm=new T.Mesh(balGlassGeo,balustradeGlass);
      gm.position.set(ex0+bx-0.016,ey0,ez0);
      base.add(gm);

      // Continuous glossy black rubber handrail capping top edge & curving cleanly onto the 2/F landing deck!
      const hrPts=[];
      for(let i=0;i<=8;i++){
        const a=-pi*0.38+pi*0.88*i/8;
        hrPts.push(new T.Vector3(ex0+bx, ey0+0.66+0.42*Math.sin(a), ez0+0.08+0.42*Math.cos(a)));
      }
      hrPts.push(new T.Vector3(ex0+bx, ey0+1.08, ez0+Z_RUN0+0.12));
      hrPts.push(new T.Vector3(ex0+bx, ey0+Y_TOP+1.08, ez0+Z_RUN1+0.18));
      hrPts.push(new T.Vector3(ex0+bx, ey0+Y_TOP+1.08, ez0-14.45));
      for(let i=0;i<=8;i++){
        const a=pi*0.5+pi*0.88*i/8;
        hrPts.push(new T.Vector3(ex0+bx, ey0+Y_TOP+0.66+0.42*Math.sin(a), ez0-14.92-0.42*Math.cos(a)));
      }
      const hrCurve=new T.CatmullRomCurve3(hrPts,false,"catmullrom",0.04);
      const hrGeo=new T.TubeGeometry(hrCurve,42,0.048,8,false);
      base.add(new T.Mesh(hrGeo,handrailMat));

      // Warm linear LED handrail under-skirt glow strip (13.jpg!)
      beam(base,escLightMat,[ex0+bx,ey0+0.34,ez0-1.25],[ex0+bx,ey0+Y_TOP+0.34,ez0-13.55],0.045,0.055);
    }

    // Low stone flanking planters beside the escalator foot (13.jpg!)
    for(const s of [-1,1]){
      box(base,graniteMid,ex0+s*4.35,ey0+0.34,6.40,1.65,0.68,2.20);
      box(base,graniteLight,ex0+s*4.35,ey0+0.70,6.40,1.76,0.08,2.30);
    }
  }

  // Prominent Sculpted Semicircular Sunburst Stone Relief Portal ONLY on LEFT & RIGHT flanking bays (04/06/13.jpg!)
  // Grounded solidly on floor-to-mezzanine granite portal piers (y = 0.75..5.24 m) & anchored into flanking atrium walls (ZERO floating parts!)
  {
    const sbZ=4.60;
    for(const [px,pOut,pIn] of [[-42.2,-46.50,-37.90],[-23.8,-19.50,-28.10]]){
      // Floor-to-mezzanine granite portal piers standing solidly on piazza deck (y = 0.75..5.24 m) & tying into side walls (-47.1 / -18.9)
      box(base,graniteLight,pOut,2.99,sbZ,1.25,4.49,0.54);
      box(base,graniteLight,pIn, 2.99,sbZ,0.82,4.49,0.54);
      // Continuous granite arch lintel & springing sill bridging solidly between BOTH piers & into the side atrium walls!
      box(base,graniteLight,px,4.68,sbZ,9.50,1.12,0.48);
      box(base,graniteMid,  px,3.98,sbZ+0.14,8.60,0.18,0.24);
      box(base,graniteLight,px,2.75,sbZ+0.12,8.60,0.22,0.34);
      const rIn=0.80, rOut=2.40, cy=2.75, cz=sbZ+0.24;
      for(const rad of [rIn, rOut]){
        for(let i=0;i<14;i++){
          const a0=pi*i/14, a1=pi*(i+1)/14;
          beam(base,graniteLight,
            [px+Math.cos(a0)*rad, cy+Math.sin(a0)*rad, cz],
            [px+Math.cos(a1)*rad, cy+Math.sin(a1)*rad, cz], 0.14, 0.18);
        }
      }
      for(let i=0;i<=8;i++){
        const a=pi*i/8;
        beam(base,graniteMid,
          [px+Math.cos(a)*rIn, cy+Math.sin(a)*rIn, cz],
          [px+Math.cos(a)*rOut, cy+Math.sin(a)*rOut, cz], 0.11, 0.16);
      }
    }
    // Carved granite geometric relief moldings anchored flush into the left escalator corridor wall (13.jpg left side!)
    for(let k=0;k<3;k++){
      box(base,graniteLight,-46.86,2.4+k*2.1,1.0-k*3.2,0.20,0.22,6.4);
    }
    // Deep recessed high-contrast dark-bronze luxury shopfronts flanking the escalator hall (100% grounded & wall-supported — ZERO floating beams! 13.jpg!)
    const escShopDark=mat(0x221b17,.64,.14);
    for(const sx of [-42.2,-23.8]){
      // Grounded back wall (y = 0.75..5.05 m) anchored into flanking atrium walls (-47.1 / -18.9)
      box(base,escShopDark,sx,2.90,-5.40,9.50,4.30,0.24);
      // Full-depth recessed shopfront soffit canopy bridging fascia (z = -2.60) cleanly back into back wall (z = -5.40) & side atrium wall!
      box(base,bronzeDark, sx,4.96,-4.00,9.50,0.18,3.05);
      // Front bronze fascia & gold trim bar supported down to deck (y = 0.75 m) by grounded dark-bronze storefront pilasters!
      box(base,bronzeDark, sx,4.85,-2.60,9.50,0.26,0.30);
      box(base,bronzeGold, sx,4.70,-2.52,9.10,0.06,0.12);
      for(const px of [sx-4.55, sx-1.50, sx+1.50, sx+4.55]){
        box(base,bronzeDark,px,2.82,-2.60,0.18,4.14,0.22);
      }
      for(let k=-1;k<=1;k++){
        const bx=sx+k*2.35;
        box(base,bronzeDark,bx,2.65,-5.24,1.95,3.30,0.12);
        box(base,lobbyGlow, bx,4.16,-5.16,1.65,0.14,0.08);
        // Grounded display counters resting solidly on y = 0.75 m piazza deck!
        box(base,bronzeDark,bx,1.09,-4.10,1.25,0.68,0.65);
        box(base,bronzeGold,bx,1.45,-4.10,1.30,0.05,0.68);
      }
    }
  }

  // 2d. Restrained 3D Dark-Bronze Facade Signage "時代廣場 / TIMES SQUARE" (tsFacadeSign × 1, 01/03/15.jpg!)
  {
    const neFace=edge([-69.71,-5.35],[-69.58,10.37]);
    const fSignMesh=new T.Mesh(window.tsFacadeSign(T),antiqueBronze);
    fSignMesh.position.set(...neFace.pt(0,18.40,0.10));
    fSignMesh.rotation.y=neFace.r;
    base.add(fSignMesh);

    // Tall portrait editorial backlit lightbox & projecting dark-bronze "GUCCI" fascia (03/12.jpg!)
    const showFace=edge([-66.71,14.36],[-50.37,14.07]);
    const sp=showFace.pt(0,19.50,0.49);
    // High-contrast luxury fashion editorial poster composition (warm studio gold & emerald atelier drapery — ZERO invented text!)
    signPlate(base,6.52,10.72,sp[0],sp[1],sp[2],showFace.r,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,H);
      g.addColorStop(0.00,"#1c1714"); g.addColorStop(0.35,"#4a3a2b");
      g.addColorStop(0.68,"#2b221a"); g.addColorStop(1.00,"#12100e");
      c.fillStyle=g; c.fillRect(0,0,W,H);
      // Warm champagne editorial studio portrait wall with layered vertical atelier drapery folds
      const wall=c.createLinearGradient(W*0.08,H*0.04,W*0.92,H*0.96);
      wall.addColorStop(0.00,"#c8b090"); wall.addColorStop(0.42,"#9a7e5c");
      wall.addColorStop(0.75,"#4c3b2c"); wall.addColorStop(1.00,"#241c16");
      c.fillStyle=wall; c.fillRect(W*0.08,H*0.04,W*0.84,H*0.92);
      for(let i=0;i<9;i++){
        const fx=W*(0.08+i*0.095);
        const fg=c.createLinearGradient(fx,0,fx+W*0.095,0);
        fg.addColorStop(0,"rgba(18,14,10,0.28)"); fg.addColorStop(0.45,"rgba(255,240,210,0.14)"); fg.addColorStop(1,"rgba(18,14,10,0.24)");
        c.fillStyle=fg; c.fillRect(fx,H*0.04,W*0.095,H*0.92);
      }
      // Deep emerald-teal luxury editorial colour-block studio framing in center-lower section (matching 12.jpg fashion campaign!)
      const em=c.createLinearGradient(W*0.18,H*0.26,W*0.82,H*0.92);
      em.addColorStop(0.00,"rgba(24,78,74,0.85)"); em.addColorStop(0.55,"rgba(16,52,50,0.92)"); em.addColorStop(1.00,"rgba(12,24,24,0.96)");
      c.fillStyle=em; c.fillRect(W*0.22,H*0.36,W*0.56,H*0.56);
      // Soft diagonal editorial spotlight across upper champagne & emerald blocks
      const spot=c.createRadialGradient(W*0.50,H*0.30,12,W*0.50,H*0.36,W*0.46);
      spot.addColorStop(0.00,"rgba(255,246,222,0.78)"); spot.addColorStop(0.48,"rgba(226,192,138,0.24)"); spot.addColorStop(1.00,"rgba(24,20,16,0)");
      c.fillStyle=spot; c.fillRect(W*0.08,H*0.04,W*0.84,H*0.80);
      // Thin antique-gold luxury editorial frame rule & subtle horizontal atelier divider bar
      c.strokeStyle="#d0aa62"; c.lineWidth=6; c.strokeRect(W*0.08,H*0.04,W*0.84,H*0.92);
      c.strokeStyle="rgba(228,192,124,0.65)"; c.lineWidth=3; c.strokeRect(W*0.22,H*0.36,W*0.56,H*0.56);
    },0.26,0.98,480,800);

    // Bold bright metallic-gold "GUCCI" serif fascia text mounted proud on the projecting dark-bronze storefront fascia (verified verbatim in 03.jpg & 12.jpg!)
    const gp=showFace.pt(0,9.50,0.48);
    const gucciMap=hk.canvas(640,160,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      c.fillStyle="rgba(16,12,8,0.55)"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 96px Georgia,serif";
      c.fillText("GUCCI",W/2+3,H/2+4);
      const gg=c.createLinearGradient(0,26,0,H-26);
      gg.addColorStop(0,"#fff0c2"); gg.addColorStop(0.5,"#e8be66"); gg.addColorStop(1,"#b88834");
      c.fillStyle=gg;
      c.fillText("GUCCI",W/2,H/2);
    });
    const gucciMat=new T.MeshStandardMaterial({
      map:gucciMap,transparent:true,alphaTest:0.20,roughness:0.20,metalness:0.82,
      emissive:0xe8be66,emissiveMap:gucciMap,emissiveIntensity:0.32
    });
    trackNight(gucciMat,0.32,1.20);
    const gucciM=new T.Mesh(new T.PlaneGeometry(5.6,1.40),gucciMat);
    gucciM.position.set(gp[0],gp[1],gp[2]); gucciM.rotation.y=showFace.r; base.add(gucciM);
  }

  // 2e. Slim 3D Mirror-Silver Flagship Signage "連卡佛 Lane Crawford" (tsLaneCrawfordSign × 1, 04/07/10.jpg!)
  //     Centered cleanly inside u = -8.8 .. +3.6 fascia with clean granite margins on BOTH ends!
  const lc=edge(ANCHORS.lcA,ANCHORS.lcB);
  {
    const lcSignMesh=new T.Mesh(window.tsLaneCrawfordSign(T),silverSign);
    lcSignMesh.position.set(...lc.pt(-2.6,7.30,1.19));
    lcSignMesh.rotation.y=lc.r;
    base.add(lcSignMesh);
  }

  // 2f. BRIGHT 3D Mirror-Silver "TIFFANY & CO." × 3 (with subtle dark drop-shadow rim!) & NW Vertical "時代廣場" × 1 (tsTiffanySign × 3, tsNwSign × 1, 05/14.jpg!)
  {
    const nw=edge([48.56,32.26],[59.72,17.36]);
    const rw=edge([13.74,32.91],[48.56,32.26]);
    const can=edge([59.72,17.36],[59.38,-0.92]);
    const tifGeo=window.tsTiffanySign(T);
    const addTif=(eRef,u,y,t,sc)=>{
      // Subtle recessed dark-bronze shadow rim offset 3 cm behind bright silver letters for crisp legibility on glossy glass (05.jpg!)
      const sh=new T.Mesh(tifGeo,bronzeDark);
      sh.position.set(...eRef.pt(u+0.03*sc,y-0.04*sc,t-0.03)); sh.rotation.y=eRef.r; sh.scale.setScalar(sc);
      base.add(sh);
      const fg=new T.Mesh(tifGeo,tiffanySilver);
      fg.position.set(...eRef.pt(u,y,t)); fg.rotation.y=eRef.r; fg.scale.setScalar(sc);
      base.add(fg);
    };
    // Main NW chamfer 3D bright silver TIFFANY & CO. (scale 1.0, centered at y = 5.05 m above granite plinth, 05.jpg!)
    addTif(nw, 0,   5.05, 0.37, 1.00);
    // Russell St & Canal Rd East returns 3D bright silver TIFFANY & CO. (scale 0.44, 05/14.jpg!)
    addTif(rw, 12.4,6.40, 0.37, 0.44);
    addTif(can,-6.3,6.40, 0.37, 0.44);

    // 3D metallic vertical "時 / 代 / 廣 / 場" directly on NW granite chamfer above Tiffany (05.jpg!)
    const nwSignMesh=new T.Mesh(window.tsNwSign(T),antiqueBronze);
    nwSignMesh.position.set(...nw.pt(-1.2,29.5,0.06)); nwSignMesh.rotation.y=nw.r;
    body.add(nwSignMesh);
  }

  // 2g. 3D Mirror-Chrome Matheson St Side Entrance & 3D Antique-Bronze Tower Two SW "TIMES / SQUARE / 時代廣場" (tsSideSign × 3!)
  const sideGeo=window.tsSideSign(T);
  {
    // (i) Matheson St INTEGRATED FLUSH Polished Speckled Dark-Grey Granite Side Entrance + 3D Chrome Letters + White Coffered Ceiling (17.jpg!)
    //     NO freestanding protruding archway pillars — flush stone band directly integrated into the Matheson St building facade!
    const matEdge=edge([-49.21,-31.95],[-69.71,-5.35]);
    matEdge.panel(base,graniteDark,9.4,9.35,-0.28,14.8,5.60,0.68);
    matEdge.panel(base,graniteMain,9.4,6.48,-0.20,14.8,0.22,0.72);
    // 3 full-width flamed granite steps into Matheson covered passage
    for(let s=0;s<3;s++){
      matEdge.panel(ground,stepGranite,9.4,(3-s)*0.125,0.56+s*0.42,12.6,(3-s)*0.25,0.46);
    }
    // Crisp white panelled suspended ceiling with GLOWING warm-golden recessed coffer light tiles (17.jpg!)
    const cofMat=mat(0xfff0b2,.18,.02,{emissive:0xffd864,emissiveIntensity:1.38});
    trackNight(cofMat,1.38,2.45);
    for(let row=0;row<5;row++){
      for(let col=-2;col<=2;col++){
        const uC=9.4+col*2.15, zC=-1.6-row*2.2;
        matEdge.panel(base,cofMat,      uC,6.44,zC,1.62,0.06,1.62);
        matEdge.panel(base,ceilingWhite,uC,6.41,zC+0.88,1.94,0.09,0.14);
        matEdge.panel(base,ceilingWhite,uC,6.41,zC-0.88,1.94,0.09,0.14);
        matEdge.panel(base,ceilingWhite,uC-0.88,6.41,zC,0.14,0.09,1.64);
        matEdge.panel(base,ceilingWhite,uC+0.88,6.41,zC,0.14,0.09,1.64);
      }
    }
    // 3D mirror-chrome "TIMES / SQUARE / 時代廣場" mounted directly proud of polished speckled dark-grey granite!
    const mSign=new T.Mesh(sideGeo,silverSign);
    mSign.position.set(...matEdge.pt(9.4,9.35,0.08)); mSign.rotation.y=matEdge.r;
    base.add(mSign);

    // (ii) Tower Two SW Chamfer Center & Lower-Left Corner 3D Antique-Bronze "TIMES / SQUARE / 時代廣場" (18.jpg!)
    //      Aligned cleanly with shifted SW glass spine (u = -3.0) & clearly ABOVE the 11.8 m SW granite terrace parapet!
    const swFace=edge([59.38,-6.12],[30.35,-33.08]);
    const swCenter=new T.Mesh(sideGeo,antiqueBronze);
    swCenter.position.set(...swFace.pt(-3.0,22.8,0.84)); swCenter.rotation.y=swFace.r; swCenter.scale.setScalar(1.42);
    body.add(swCenter);
    const swLeft=new T.Mesh(sideGeo,antiqueBronze);
    swLeft.position.set(...swFace.pt(-15.0,25.8,0.24)); swLeft.rotation.y=swFace.r; swLeft.scale.setScalar(0.95);
    body.add(swLeft);
  }

  // 2h. MTR Causeway Bay Station Exit A: 3D Brushed-Metal Pier Lettering (tsMtrSign × 1), RAISED Side-Mounted Brushed-Steel
  //     Maroon MTR Lightbox (ABOVE granite header cap!), Brushed Metallic Bronze Plaques & Textured White River-Pebble Bed (19.jpg!)
  {
    // 3D brushed-metal "銅鑼灣站 / Causeway Bay Station" directly proud of coarse grey-brown granite pier
    const mtrSignMesh=new T.Mesh(window.tsMtrSign(T),antiqueBronze);
    mtrSignMesh.position.set(-68.18, 3.16, 12.08);
    mtrSignMesh.rotation.y=-pi/4;
    base.add(mtrSignMesh);

    // TWO side-by-side GLOSSY BRUSHED METALLIC ANTIQUE BRONZE-BRASS architectural plaques with fine engraved border & abstract rules (ZERO unverified micro-text! 19.jpg!)
    const plaqueTex=hk.canvas(512,320,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,H*0.85);
      g.addColorStop(0.00,"#5e472d"); g.addColorStop(0.28,"#9c7b4e");
      g.addColorStop(0.52,"#c29f6a"); g.addColorStop(0.76,"#7d5e3a"); g.addColorStop(1.00,"#4c3822");
      c.fillStyle=g; c.fillRect(0,0,W,H);
      // Fine horizontal brushed-metal hairline grain
      const r=hk.rng(1919);
      for(let y=0;y<H;y+=2){
        c.fillStyle=r()<0.5?`rgba(255,235,190,${0.04+0.06*r()})`:`rgba(30,20,10,${0.05+0.07*r()})`;
        c.fillRect(0,y,W,1);
      }
      // Subtle diagonal architectural reflection gleam
      const sheen=c.createLinearGradient(W*0.1,0,W*0.75,H);
      sheen.addColorStop(0,"rgba(255,244,210,0)"); sheen.addColorStop(0.45,"rgba(255,244,210,0.22)"); sheen.addColorStop(1,"rgba(255,244,210,0)");
      c.fillStyle=sheen; c.fillRect(0,0,W,H);
      // Double engraved dark-bronze architectural border & tiny ornamental crest circle + abstract engraved rule lines (ZERO text!)
      c.strokeStyle="rgba(34,24,14,0.72)"; c.lineWidth=4; c.strokeRect(10,10,W-20,H-20);
      c.strokeStyle="rgba(235,210,160,0.45)"; c.lineWidth=2; c.strokeRect(16,16,W-32,H-32);
      c.fillStyle="rgba(34,24,14,0.68)";
      c.beginPath(); c.arc(W/2,44,11,0,pi*2); c.fill();
      c.strokeStyle="rgba(235,210,160,0.60)"; c.lineWidth=2; c.beginPath(); c.arc(W/2,44,7,0,pi*2); c.stroke();
      for(const [ry,rw,rh] of [[88,0.64,7],[108,0.48,4],[136,0.74,3],[154,0.74,2],[188,0.52,8],[212,0.68,4],[234,0.60,3],[258,0.42,3]]){
        c.fillStyle="rgba(36,24,14,0.58)";
        c.fillRect(W*(0.5-rw/2),ry,W*rw,rh);
      }
      // 4 subtle corner brass mounting studs
      for(const [sx,sy] of [[26,26],[W-26,26],[26,H-26],[W-26,H-26]]){
        c.fillStyle="#3a2a18"; c.beginPath(); c.arc(sx,sy,5,0,pi*2); c.fill();
        c.fillStyle="#d8b878"; c.beginPath(); c.arc(sx-1,sy-1,3,0,pi*2); c.fill();
      }
    });
    const plaqueMat=new T.MeshStandardMaterial({map:plaqueTex,roughness:0.24,metalness:0.80});
    for(const du of [-0.62, 0.62]){
      const px=-68.17+du*Math.cos(-pi/4), pz=12.07-du*Math.sin(-pi/4);
      box(base,antiqueBronze,px,2.08,pz,1.08,0.70,0.032,-pi/4);
      const pm=new T.Mesh(new T.PlaneGeometry(1.04,0.66),plaqueMat);
      pm.position.set(px-0.034,2.08,pz+0.034); pm.rotation.y=-pi/4;
      base.add(pm);
    }

    // RAISED SIDE-MOUNTED rounded brushed-stainless-steel lightbox mounted cleanly HIGH on upper pier shaft ABOVE cornice cap (ly = 5.52 m, 19.jpg top-right!)
    const bx0=-66.15, bz0=12.15, bx1=-65.45, bz1=12.85, ly=5.52;
    beam(base,steelMat,[bx0,ly,bz0],[bx1,ly,bz1],0.12,0.12);
    box(base,steelMat,bx1+0.06,ly,bz1+0.06,0.96,0.78,0.22,-pi/4);
    for(const s of [-1,1]){
      const cx=bx1+0.06+s*0.48*Math.cos(-pi/4), cz=bz1+0.06-s*0.48*Math.sin(-pi/4);
      tube(base,steelMat,cx,ly,cz,0.11,0.78,0.11,12);
    }
    const mtrLogoDraw=(c,W,H)=>{
      c.fillStyle="#d0d4d8"; c.fillRect(0,0,W,H);
      c.fillStyle="#8a1832"; c.beginPath(); c.ellipse(W/2,H/2,W*0.36,H*0.37,0,0,pi*2); c.fill();
      c.strokeStyle="#ffffff"; c.lineWidth=16; c.lineCap="round";
      c.beginPath(); c.moveTo(W/2,H*0.24); c.lineTo(W/2,H*0.76); c.stroke();
      c.beginPath(); c.arc(W/2,H*0.14,H*0.26,0.22*pi,0.78*pi); c.stroke();
      c.beginPath(); c.arc(W/2,H*0.86,H*0.26,1.22*pi,1.78*pi); c.stroke();
    };
    signPlate(base,0.88,0.70,bx1-0.02,ly,bz1+0.14,-pi/4,mtrLogoDraw,0.18,1.15,256,210);
    signPlate(base,0.88,0.70,bx1+0.14,ly,bz1-0.02,3*pi/4,mtrLogoDraw,0.18,1.15,256,210);

    // Textured recessed white river-pebble gravel planting bed + 55 instanced 3D rounded river stones at MTR Exit A foot (19.jpg!)
    box(ground,pebbleMat,-68.55,Y.deck+0.05,12.45,3.70,0.10,1.25,-pi/4);
    // Crisp dark-granite curb border framing all 4 edges of the pebble bed
    for(const [lx,lz,bw,bd] of [[0,0.62,3.84,0.12],[0,-0.62,3.84,0.12],[-1.86,0,0.12,1.36],[1.86,0,0.12,1.36]]){
      const c45=Math.cos(-pi/4), s45=Math.sin(-pi/4);
      box(ground,mtrGranite,-68.55+lx*c45+lz*s45,Y.deck+0.07,12.45-lx*s45+lz*c45,bw,0.13,bd,-pi/4);
    }
    // Scattered 3D rounded white/cream/pale-grey river pebbles sitting proudly across the bed surface!
    const pRng=hk.rng(19192014);
    const stoneGeo=new T.DodecahedronGeometry(0.055,0);
    const stoneMat=mat(0xe6e7e4,.72,.04);
    const nStones=56;
    const stoneInst=new T.InstancedMesh(stoneGeo,stoneMat,nStones);
    const sDum=new T.Object3D(), sCol=new T.Color();
    for(let i=0;i<nStones;i++){
      const lu=(pRng()-0.5)*3.45, lv=(pRng()-0.5)*1.02;
      const c45=Math.cos(-pi/4), s45=Math.sin(-pi/4);
      sDum.position.set(-68.55+lu*c45+lv*s45, Y.deck+0.11+pRng()*0.025, 12.45-lu*s45+lv*c45);
      sDum.rotation.set(pRng()*pi,pRng()*pi,pRng()*pi);
      sDum.scale.set(0.85+pRng()*0.85, 0.45+pRng()*0.35, 0.75+pRng()*0.75);
      sDum.updateMatrix();
      stoneInst.setMatrixAt(i,sDum.matrix);
      const shade=0.78+pRng()*0.22;
      sCol.setRGB(shade,shade*(0.99+pRng()*0.01),shade*(0.97+pRng()*0.02));
      stoneInst.setColorAt(i,sCol);
    }
    stoneInst.computeBoundingBox(); stoneInst.computeBoundingSphere();
    ground.add(stoneInst);
  }

  // 2i. Ornate Curved Scroll Cast-Iron Street Lamps (tsStreetLamp × 8 via InstancedMesh!)
  const lampSpecs=[
    [-70.5, 0.0, 32.6, 0.0],
    [-51.0, 0.0, 32.6, 0.0],
    [-31.0, 0.0, 32.6, 0.0],
    [-11.5, 0.0, 32.6, 0.0],
    [ 18.0, 0.0, 33.1, 0.0],
    [ 44.0, 0.0, 33.1, 0.0],
    [-81.5, 0.0,  9.0,-1.00],
    [-62.5, 0.0,-20.5,-1.00],
  ];
  const lampGeo=window.tsStreetLamp(T);
  const lampInst=new T.InstancedMesh(lampGeo,ironBlack,lampSpecs.length);
  const lampBulbMat=mat(0xfff5d8,.15,0,{emissive:0xffdfa0,emissiveIntensity:0.35});
  trackNight(lampBulbMat,0.35,2.40);
  const dummy=new T.Object3D();
  lampSpecs.forEach(([lx,ly,lz,ry],i)=>{
    dummy.position.set(lx,ly,lz); dummy.rotation.set(0,ry,0); dummy.scale.set(1,1,1); dummy.updateMatrix();
    lampInst.setMatrixAt(i,dummy.matrix);
    const gx=lx+Math.sin(ry)*1.18, gz=lz+Math.cos(ry)*1.18;
    const bulb=new T.Mesh(new T.SphereGeometry(0.16,8,6),lampBulbMat);
    bulb.position.set(gx,ly+5.66,gz);
    ground.add(bulb);
  });
  lampInst.computeBoundingBox(); lampInst.computeBoundingSphere();
  base.add(lampInst);

  // =========================================================================
  // 3. GIANT OUTDOOR LED SCREEN (CRISP MODERN ARCHITECTURAL DISPLAY ART, ZERO CARTOON/TEXT!),
  //    RECESSED RIGHT-PIER RED "食通天" SIGN + DIRECTORY GRID, & WARM LUXURY BOUTIQUE INTERIORS!
  // =========================================================================
  {
    const ledPos=lc.pt(0,16.15,2.35);
    // High-contrast modern luxury editorial aurora-prism architectural display (ZERO cartoon hill/sun, ZERO text! 04/07.jpg!)
    signPlate(base,13.02,7.86,ledPos[0],ledPos[1],ledPos[2],lc.r,(c,W,H)=>{
      c.fillStyle="#0d1118"; c.fillRect(0,0,W,H);
      const sx=8, sy=8, sw=W-16, sh=H-16;
      // Deep studio twilight-sapphire to warm pearl-mist backdrop
      const bg=c.createLinearGradient(sx,sy,sx+sw,sy+sh);
      bg.addColorStop(0.00,"#0b1f42"); bg.addColorStop(0.32,"#164d7e");
      bg.addColorStop(0.62,"#4e89b4"); bg.addColorStop(0.84,"#c68b7a"); bg.addColorStop(1.00,"#1c233a");
      c.fillStyle=bg; c.fillRect(sx,sy,sw,sh);
      // Sweeping luminous silk-light prism ribbons (modern Causeway Bay digital art billboard feel)
      const r=hk.rng(20260503);
      for(let k=0;k<5;k++){
        c.save();
        const cols=[
          ["rgba(74,196,248,0.42)","rgba(18,72,154,0)"],
          ["rgba(255,196,134,0.44)","rgba(196,86,102,0)"],
          ["rgba(235,244,255,0.48)","rgba(110,178,236,0)"],
          ["rgba(236,112,148,0.34)","rgba(72,42,116,0)"],
          ["rgba(128,232,226,0.36)","rgba(20,92,130,0)"]
        ][k];
        const y0=sy+sh*(0.18+k*0.16);
        const rg=c.createLinearGradient(sx,y0-110,sx+sw,y0+130);
        rg.addColorStop(0,cols[1]); rg.addColorStop(0.35,cols[0]); rg.addColorStop(0.70,cols[0]); rg.addColorStop(1,cols[1]);
        c.fillStyle=rg;
        c.beginPath();
        c.moveTo(sx,y0);
        c.bezierCurveTo(sx+sw*0.30,y0-130+k*24, sx+sw*0.65,y0+140-k*28, sx+sw,y0-40+k*18);
        c.lineTo(sx+sw,y0+115);
        c.bezierCurveTo(sx+sw*0.65,y0+220-k*20, sx+sw*0.30,y0-20+k*16, sx,y0+120);
        c.closePath(); c.fill(); c.restore();
      }
      // Subtle translucent white architectural gallery skylight grid at upper center (echoing 07.jpg editorial lighting!)
      const glow=c.createRadialGradient(sx+sw*0.52,sy+sh*0.36,18,sx+sw*0.52,sy+sh*0.36,sw*0.44);
      glow.addColorStop(0,"rgba(255,252,246,0.80)");
      glow.addColorStop(0.36,"rgba(210,236,252,0.30)");
      glow.addColorStop(1,"rgba(18,40,78,0)");
      c.fillStyle=glow; c.fillRect(sx,sy,sw,sh);
      // Lower foreground blurred studio floral/prism bokeh band (deep atmospheric depth like 07.jpg!)
      const fg=c.createLinearGradient(sx,sy+sh*0.70,sx,sy+sh);
      fg.addColorStop(0,"rgba(18,24,48,0)"); fg.addColorStop(0.45,"rgba(28,36,64,0.52)"); fg.addColorStop(1,"rgba(16,20,38,0.88)");
      c.fillStyle=fg; c.fillRect(sx,sy+sh*0.68,sw,sh*0.32);
      const bokehCols=["rgba(248,186,138,0.55)","rgba(136,214,248,0.50)","rgba(244,128,158,0.48)","rgba(255,244,210,0.58)","rgba(166,144,232,0.45)"];
      for(let i=0;i<160;i++){
        const bx=sx+r()*sw, by=sy+sh*(0.72+r()*0.27), br=6+r()*24;
        const bg2=c.createRadialGradient(bx,by,1,bx,by,br);
        bg2.addColorStop(0,bokehCols[i%bokehCols.length]); bg2.addColorStop(1,"rgba(20,24,44,0)");
        c.fillStyle=bg2; c.beginPath(); c.arc(bx,by,br,0,pi*2); c.fill();
      }
      // Subtle crisp LED scanline sheen
      c.fillStyle="rgba(255,255,255,0.03)";
      for(let y=sy;y<sy+sh;y+=4) c.fillRect(sx,y,sw,1);
    },0.58,1.60,1024,620);

    // Vertical red "食通天" permanent blade sign mounted cleanly on RIGHT RECESSED PIER (u = +8.75, bottom y = 5.70 m — ZERO shrub overlap! 07/10.jpg!)
    const ffPos=lc.pt(8.75,7.50,0.25);
    signPlate(base,1.28,3.60,ffPos[0],ffPos[1],ffPos[2],lc.r,(c,W,H)=>{
      c.fillStyle="#a82022"; c.fillRect(0,0,W,H);
      c.strokeStyle="rgba(250,234,204,0.45)"; c.lineWidth=6; c.strokeRect(12,12,W-24,H-24);
      c.fillStyle="#f8f2e8"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 138px 'Noto Serif CJK TC',serif";
      c.fillText("食",W/2,H*0.21); c.fillText("通",W/2,H*0.46); c.fillText("天",W/2,H*0.71);
      c.fillStyle="#ecd8b0";
      c.fillRect(W*0.24,H*0.85,W*0.52,12);
      c.fillRect(W*0.32,H*0.90,W*0.36,8);
    },0.28,1.25,220,620);

    // Glowing white backlit restaurant directory lightbox grid on RIGHT RECESSED PIER directly beneath "食通天" (u = +8.75 -> leaves u = +3.5..+7.7 mall passage 100% OPEN! 07/10.jpg!)
    const dirBase=lc.pt(8.75,2.95,0.22);
    const dirMat=mat(0xfff8ec,.20,.02,{emissive:0xfff2dc,emissiveIntensity:0.92});
    trackNight(dirMat,0.92,1.95);
    const dirGrp=new T.Group();
    dirGrp.position.set(dirBase[0],dirBase[1],dirBase[2]);
    dirGrp.rotation.y=lc.r;
    base.add(dirGrp);
    dirGrp.add(new T.Mesh(new T.BoxGeometry(1.88,2.70,0.12),bronzeDark));
    for(let row=0;row<4;row++){
      for(let col=0;col<3;col++){
        const tile=new T.Mesh(new T.BoxGeometry(0.50,0.54,0.06),dirMat);
        tile.position.set(-0.58+col*0.58, 0.94-row*0.62, 0.06);
        dirGrp.add(tile);
      }
    }
  }

  // =========================================================================
  // 3b. DISTINCT DARK-TONED PHOTOREAL LUXURY STOREFRONT & MALL INTERIORS (#6/#7/#11/#13/#16!)
  //     4 genuinely distinct rich architectural interior styles:
  //     - "salon"     : deep walnut/charcoal luxury watch & jewelry boutique with glowing amber vitrine cubes & spotlight cones
  //     - "couture"   : warm dark-marble & travertine haute couture showroom with vertical backlit architectural fins & draped stone
  //     - "lightbox"  : moody deep-emerald/gold chiaroscuro studio editorial showcase (ZERO stick figures or bowling pins!)
  //     - "mall"      : deep warm bustling Hong Kong shopping mall atrium vista with ceiling spotlights, bronze portals & marble floor
  //     (ZERO flat cartoon bookshelves, ZERO bowling-pin silhouettes, ZERO unverified text!)
  // =========================================================================
  {
    const paintLuxuryInterior=(seed,style)=>(c,W,H)=>{
      const r=hk.rng(seed);
      const drawDownlight=(cx,cy,rad,alpha=0.85)=>{
        const sp=c.createRadialGradient(cx,cy,2,cx,cy+rad*0.55,rad);
        sp.addColorStop(0,`rgba(255,244,210,${alpha})`);
        sp.addColorStop(0.35,`rgba(244,202,138,${alpha*0.42})`);
        sp.addColorStop(1,"rgba(24,18,14,0)");
        c.fillStyle=sp; c.fillRect(cx-rad,cy-rad*0.2,rad*2,rad*1.6);
        c.fillStyle="#fffbe8"; c.beginPath(); c.arc(cx,cy,5.5,0,pi*2); c.fill();
      };

      if(style==="mall"){
        // Deep rich warm Hong Kong luxury shopping mall concourse vista (10.jpg Lane Crawford & 食通天, 17.jpg Matheson foyer!)
        const bg=c.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#2a221c"); bg.addColorStop(0.32,"#4e3e30");
        bg.addColorStop(0.68,"#3a2e25"); bg.addColorStop(1,"#201914");
        c.fillStyle=bg; c.fillRect(0,0,W,H);
        // Perspective architectural ceiling with recessed warm golden light coves
        const ceilG=c.createLinearGradient(0,0,0,H*0.32);
        ceilG.addColorStop(0,"#3a3028"); ceilG.addColorStop(0.6,"#5a4a3c"); ceilG.addColorStop(1,"#d8bc8e");
        c.fillStyle=ceilG;
        c.beginPath(); c.moveTo(0,0); c.lineTo(W,0); c.lineTo(W*0.74,H*0.32); c.lineTo(W*0.26,H*0.32); c.closePath(); c.fill();
        for(let i=0;i<4;i++){
          const t=i/4, y1=H*(0.04+t*0.24), w1=W*(0.82-t*0.42);
          c.fillStyle="rgba(255,242,202,0.88)"; c.fillRect((W-w1)/2,y1,w1,Math.max(4,10-i*2));
          for(let k=-2;k<=2;k++) drawDownlight(W/2+k*w1*0.22,y1+14,48-i*8,0.45);
        }
        // Perspective glossy travertine concourse floor catching warm golden shopfront reflections
        const fl=c.createLinearGradient(0,H*0.64,0,H);
        fl.addColorStop(0,"#5e4b3c"); fl.addColorStop(0.45,"#8a7058"); fl.addColorStop(1,"#3a2e24");
        c.fillStyle=fl;
        c.beginPath(); c.moveTo(W*0.26,H*0.64); c.lineTo(W*0.74,H*0.64); c.lineTo(W,H); c.lineTo(0,H); c.closePath(); c.fill();
        // Distant sunlit mall atrium core & warm golden bokeh shopfronts (depth, NOT flat blank boxes!)
        const core=c.createRadialGradient(W*0.50,H*0.48,14,W*0.50,H*0.48,W*0.34);
        core.addColorStop(0,"rgba(255,244,210,0.92)");
        core.addColorStop(0.45,"rgba(228,186,128,0.52)");
        core.addColorStop(1,"rgba(36,28,22,0)");
        c.fillStyle=core; c.fillRect(W*0.18,H*0.28,W*0.64,H*0.40);
        // Dark-bronze perspective mall shop portals lining left, center & right of concourse
        for(let b=0;b<5;b++){
          const bx=W*(0.24+b*0.105);
          c.fillStyle="#241c18"; c.fillRect(bx,H*0.33,W*0.092,H*0.31);
          const sg=c.createLinearGradient(bx,H*0.35,bx,H*0.62);
          sg.addColorStop(0,"rgba(255,232,180,0.82)"); sg.addColorStop(0.55,"rgba(180,132,86,0.45)"); sg.addColorStop(1,"rgba(34,26,20,0.90)");
          c.fillStyle=sg; c.fillRect(bx+4,H*0.37,W*0.092-8,H*0.25);
          c.fillStyle="#ffe8b0"; c.fillRect(bx+6,H*0.34,W*0.092-12,4);
        }
        // Perspective reflective side gallery facades
        for(const s of [0,1]){
          const x0=s?W*0.75:0, x1=s?W:W*0.25;
          const wg=c.createLinearGradient(x0,H*0.26,x1,H*0.68);
          wg.addColorStop(0,"#1c1613"); wg.addColorStop(0.5,"#4a392c"); wg.addColorStop(1,"#201814");
          c.fillStyle=wg; c.fillRect(x0,H*0.24,x1-x0,H*0.46);
          c.fillStyle="rgba(255,228,172,0.55)";
          c.fillRect(x0+(x1-x0)*0.16,H*0.34,(x1-x0)*0.68,H*0.24);
          c.strokeStyle="#c9a25e"; c.lineWidth=3;
          c.strokeRect(x0+(x1-x0)*0.16,H*0.34,(x1-x0)*0.68,H*0.24);
        }
        // Floor shimmer reflection bands
        c.fillStyle="rgba(255,226,166,0.18)";
        c.fillRect(W*0.30,H*0.68,W*0.40,H*0.26);
        return;
      }

      if(style==="lightbox"){
        // Moody high-contrast deep emerald & sunlit gold studio editorial architectural display (16.jpg right vitrine — ZERO stick figures!)
        const bg=c.createLinearGradient(0,0,W,H);
        bg.addColorStop(0.00,"#0d1816"); bg.addColorStop(0.38,"#183630");
        bg.addColorStop(0.72,"#1c2e26"); bg.addColorStop(1.00,"#0a100e");
        c.fillStyle=bg; c.fillRect(0,0,W,H);
        // Dramatic diagonal studio key-light shaft across dark ribbed emerald studio backdrop
        const shaft=c.createLinearGradient(W*0.18,0,W*0.78,H);
        shaft.addColorStop(0.00,"rgba(255,244,204,0.00)");
        shaft.addColorStop(0.32,"rgba(255,240,188,0.44)");
        shaft.addColorStop(0.55,"rgba(218,184,116,0.22)");
        shaft.addColorStop(1.00,"rgba(14,24,20,0.00)");
        c.fillStyle=shaft;
        c.beginPath(); c.moveTo(W*0.16,0); c.lineTo(W*0.58,0); c.lineTo(W*0.92,H); c.lineTo(W*0.38,H); c.closePath(); c.fill();
        // Soft architectural fluted studio wall ribs catching rim light
        for(let i=0;i<14;i++){
          const rx=W*(0.04+i*0.07);
          c.fillStyle=i%2?"rgba(255,235,190,0.05)":"rgba(0,0,0,0.18)";
          c.fillRect(rx,0,W*0.032,H);
        }
        // Sculptural backlit travertine arch backdrop & warm illuminated low luxury stone plinth
        const archGlow=c.createRadialGradient(W*0.50,H*0.44,12,W*0.50,H*0.48,W*0.36);
        archGlow.addColorStop(0.0,"rgba(255,244,210,0.82)");
        archGlow.addColorStop(0.45,"rgba(196,158,98,0.34)");
        archGlow.addColorStop(1.0,"rgba(16,32,26,0)");
        c.fillStyle=archGlow; c.fillRect(W*0.12,H*0.10,W*0.76,H*0.78);
        c.strokeStyle="rgba(216,180,112,0.55)"; c.lineWidth=4;
        c.beginPath(); c.arc(W*0.50,H*0.46,W*0.24,pi,0); c.lineTo(W*0.74,H*0.84); c.lineTo(W*0.26,H*0.84); c.closePath(); c.stroke();
        // Low dark-marble & brushed-brass sculptural display podium
        const podG=c.createLinearGradient(W*0.22,H*0.76,W*0.78,H*0.94);
        podG.addColorStop(0,"#2a2622"); podG.addColorStop(0.5,"#4a4036"); podG.addColorStop(1,"#181512");
        c.fillStyle=podG; c.fillRect(W*0.18,H*0.78,W*0.64,H*0.16);
        c.fillStyle="#d4af68"; c.fillRect(W*0.18,H*0.77,W*0.64,5);
        // Subtle glossy diagonal glass reflection streak
        c.fillStyle="rgba(210,234,244,0.08)";
        c.beginPath(); c.moveTo(W*0.05,0); c.lineTo(W*0.26,0); c.lineTo(W*0.04,H); c.lineTo(0,H); c.closePath(); c.fill();
        return;
      }

      if(style==="couture"){
        // Warm dark-marble & travertine haute couture luxury gallery (deep warm charcoal-bronze depth + architectural glow coves!)
        const bg=c.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#1c1714"); bg.addColorStop(0.28,"#3c3026");
        bg.addColorStop(0.70,"#584638"); bg.addColorStop(1,"#1e1712");
        c.fillStyle=bg; c.fillRect(0,0,W,H);
        // Dark ceiling soffit with recessed warm circular spotlights
        c.fillStyle="#181310"; c.fillRect(0,0,W,H*0.16);
        // Tall warm travertine architectural columns & glowing vertical champagne light slits
        for(let i=0;i<4;i++){
          const cx=W*(0.12+i*0.25);
          const colG=c.createLinearGradient(cx-24,0,cx+24,0);
          colG.addColorStop(0,"#2c231c"); colG.addColorStop(0.45,"#7e6754"); colG.addColorStop(1,"#28201a");
          c.fillStyle=colG; c.fillRect(cx-22,H*0.14,44,H*0.66);
          // Warm glowing vertical architectural cove strip beside each stone pier
          c.fillStyle="rgba(255,236,188,0.72)"; c.fillRect(cx+23,H*0.16,5,H*0.60);
          drawDownlight(cx+W*0.12,H*0.08,110,0.68);
        }
        // Subtle dark-framed recessed backlit travertine luxury backdrop & brushed brass console table
        const bk=c.createRadialGradient(W*0.50,H*0.48,20,W*0.50,H*0.50,W*0.44);
        bk.addColorStop(0,"rgba(242,216,174,0.48)"); bk.addColorStop(0.6,"rgba(148,114,82,0.20)"); bk.addColorStop(1,"rgba(24,18,14,0)");
        c.fillStyle=bk; c.fillRect(0,H*0.16,W,H*0.66);
        // Glossy dark travertine boutique floor with warm golden puddle reflections
        const fl=c.createLinearGradient(0,H*0.78,0,H);
        fl.addColorStop(0,"#3a2e24"); fl.addColorStop(0.5,"#5c4838"); fl.addColorStop(1,"#1c1612");
        c.fillStyle=fl; c.fillRect(0,H*0.78,W,H*0.22);
        c.fillStyle="rgba(255,224,162,0.22)";
        c.fillRect(W*0.18,H*0.80,W*0.64,H*0.12);
        // Sleek brushed-brass low luxury display table silhouette
        c.fillStyle="#241c18"; c.fillRect(W*0.28,H*0.68,W*0.44,H*0.13);
        c.fillStyle="#d0ab64"; c.fillRect(W*0.28,H*0.67,W*0.44,4);
        return;
      }

      // Default "salon": Deep luxury dark-walnut watch & jewelry flagship interior (rich dark depth, glowing amber glass vitrine cubes, ZERO cartoon bookshelves!)
      const bg=c.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,"#141110"); bg.addColorStop(0.32,"#2a221c");
      bg.addColorStop(0.72,"#382c24"); bg.addColorStop(1,"#14100e");
      c.fillStyle=bg; c.fillRect(0,0,W,H);
      // Warm slatted dark walnut paneling across back wall
      for(let x=0;x<W;x+=14){
        c.fillStyle=x%28===0?"rgba(255,224,180,0.04)":"rgba(0,0,0,0.22)";
        c.fillRect(x,H*0.12,7,H*0.66);
      }
      c.fillStyle="#120f0e"; c.fillRect(0,0,W,H*0.14);
      // 2-3 illuminated warm champagne jewelry/watch display vitrines floating inside the dark salon
      const nVit=2+(seed%2);
      for(let v=0;v<nVit;v++){
        const vx=W*(0.14+v*(0.72/nVit)), vw=W*(0.52/nVit);
        drawDownlight(vx+vw/2,H*0.07,115,0.78);
        // Dark bronze pedestal & glowing warm glass vitrine cube
        c.fillStyle="#1e1814"; c.fillRect(vx,H*0.58,vw,H*0.24);
        const vg=c.createLinearGradient(vx,H*0.28,vx,H*0.58);
        vg.addColorStop(0,"rgba(255,244,210,0.88)");
        vg.addColorStop(0.45,"rgba(222,182,126,0.42)");
        vg.addColorStop(1,"rgba(52,38,28,0.82)");
        c.fillStyle=vg; c.fillRect(vx+4,H*0.28,vw-8,H*0.30);
        c.strokeStyle="#c8a258"; c.lineWidth=3.5; c.strokeRect(vx+3,H*0.28,vw-6,H*0.30);
        // Soft jewel/watch sparkle bokeh inside vitrine
        for(let k=0;k<3;k++){
          const gx=vx+vw*(0.24+k*0.26)+(r()-0.5)*8, gy=H*(0.46+r()*0.06);
          const gl=c.createRadialGradient(gx,gy,1,gx,gy,16);
          gl.addColorStop(0,"rgba(255,250,232,0.92)"); gl.addColorStop(1,"rgba(255,212,138,0)");
          c.fillStyle=gl; c.beginPath(); c.arc(gx,gy,16,0,pi*2); c.fill();
        }
      }
      // Glossy dark-stone floor reflection
      const fl=c.createLinearGradient(0,H*0.80,0,H);
      fl.addColorStop(0,"#2a221c"); fl.addColorStop(0.5,"#42342a"); fl.addColorStop(1,"#161210");
      c.fillStyle=fl; c.fillRect(0,H*0.80,W,H*0.20);
      c.fillStyle="rgba(255,222,158,0.16)"; c.fillRect(W*0.12,H*0.82,W*0.76,H*0.10);
    };

    const makeInteriorMat=(seed,style,dayI=0.46,nightI=1.30)=>{
      const map=hk.canvas(512,320,paintLuxuryInterior(seed,style));
      const m=new T.MeshStandardMaterial({map,roughness:0.34,metalness:0.08,emissive:0xffffff,emissiveMap:map,emissiveIntensity:dayI});
      trackNight(m,dayI,nightI);
      return m;
    };
    const matSalonA  =makeInteriorMat(1011,"salon",   0.46,1.32);
    const matSalonB  =makeInteriorMat(2022,"salon",   0.46,1.32);
    const matCouture =makeInteriorMat(3033,"couture", 0.48,1.34);
    const matLightbox=makeInteriorMat(4044,"lightbox",0.54,1.42);
    const matMallVista=makeInteriorMat(5055,"mall",   0.62,1.50);

    const placeInterior=(edgeRef,m,u,y,t,w,h)=>{
      const p=edgeRef.pt(u,y,t);
      const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
      mesh.position.set(p[0],p[1],p[2]);
      mesh.rotation.y=edgeRef.r;
      base.add(mesh);
    };

    // (1) Lane Crawford flagship interior bays + WIDE OPEN right-hand 食通天 mall passage vista (10.jpg!)
    placeInterior(lc,matCouture,  -6.4,2.95,-3.90,4.2,4.25);
    placeInterior(lc,matMallVista,-2.5,2.95,-3.90,4.0,4.25);
    placeInterior(lc,matSalonA,    1.4,2.95,-3.90,3.8,4.25);
    placeInterior(lc,matMallVista, 5.60,2.95,-4.15,4.1,4.20);

    // (2) Matheson St Covered Side Entrance Glowing Mall Foyer Vista (17.jpg! x = -48.30, facing -X!)
    {
      const fm=new T.Mesh(new T.PlaneGeometry(11.6,5.20),matMallVista);
      fm.position.set(-48.30,3.30,-1.8);
      fm.rotation.y=-pi/2;
      base.add(fm);
    }

    // (3) Matheson St SE Corner Luxury Fashion Vitrine & Boutique Entrance (16.jpg!)
    {
      const matEdge=edge([-49.21,-31.95],[-69.71,-5.35]);
      placeInterior(matEdge,matLightbox,-4.0,2.45,0.36,4.10,2.72);
      placeInterior(matEdge,matCouture,-13.4,1.98,0.36,3.80,3.76);
    }

    // (4) Sharp St East Ground Luxury Storefronts & Doors (11.jpg & eye-near 113°/158°!)
    {
      const shE=edge([-17.43,-32.41],[-49.21,-31.95]);
      placeInterior(shE,matSalonA,  -11.5,1.98,0.36,4.35,3.80);
      placeInterior(shE,matLightbox, -4.5,2.45,0.36,4.35,2.80);
      placeInterior(shE,matCouture,   2.5,1.98,0.36,4.35,3.80);
      placeInterior(shE,matSalonB,    9.5,2.45,0.36,4.35,2.80);
      const shW=edge([30.35,-33.08],[-17.43,-32.41]);
      placeInterior(shW,matCouture,  11.5,2.35,0.255,5.15,4.15);
      placeInterior(shW,matSalonA,   19.0,2.35,0.255,5.15,4.15);
    }

    // (5) Russell St West Wing Ground Luxury Storefronts & Doors (eye-street 293°!)
    {
      const rw=edge([13.74,32.91],[48.56,32.26]);
      const rwMats=[matSalonA,matCouture,matLightbox,matSalonB,matCouture,matSalonA];
      for(let i=0;i<6;i++){
        placeInterior(rw,rwMats[i],-14.2+i*3.6,2.75,0.23,3.10,4.65);
      }
    }

    // (6) Main 2/F & 3/F Atrium + Flanking G/F Mall Shopfronts visible up the Triple Escalators (13.jpg!)
    for(const flY of [11.2,16.2]){
      for(const [sx,m] of [[-42.8,matSalonA],[-38.2,matCouture],[-33.0,matMallVista],[-27.8,matSalonB],[-23.2,matCouture]]){
        const sm=new T.Mesh(new T.PlaneGeometry(sx===-33.0?5.2:3.8,3.25),m);
        sm.position.set(sx,flY-0.10,-22.46);
        base.add(sm);
      }
    }
    for(const [sx,m] of [[-42.2,matSalonA],[-23.8,matCouture]]){
      const gm=new T.Mesh(new T.PlaneGeometry(7.2,4.10),m);
      gm.position.set(sx,2.80,-5.22);
      base.add(gm);
    }
  }

  // =========================================================================
  // 4. 100% PHOTO-VERIFIED PERMANENT SIGNAGE (ZERO UNVERIFIED STRINGS!)
  // =========================================================================

  // 4a. Canal Road East "CARPARK EXIT" Sign (slim tall condensed white sans-serif verbatim from 14.jpg!)
  {
    const can=edge([59.72,17.36],[59.38,-0.92]);
    const cp=can.pt(1.8,5.30,0.42);
    signPlate(base,7.8,1.08,cp[0],cp[1],cp[2],can.r,(c,W,H)=>{
      c.fillStyle="#3a3d42"; c.fillRect(0,0,W,H);
      c.strokeStyle="#eef0f2"; c.lineWidth=11;
      for(const cx of [105,W-105]){
        c.beginPath(); c.arc(cx,H/2,46,0,pi*2); c.stroke();
        c.fillStyle="#eef0f2"; c.fillRect(cx-30,H/2-9,60,18);
      }
      // Tall condensed sleek "CARPARK EXIT" lettering matching 14.jpg!
      c.save(); c.translate(W/2,H/2+4); c.scale(0.76,1.08);
      c.fillStyle="#eef0f2"; c.textAlign="center"; c.textBaseline="middle";
      c.font="500 84px 'Helvetica Neue',Arial,sans-serif";
      c.fillText("CARPARK EXIT",0,0);
      c.restore();
    },0.12,0.85,1024,150);
  }

  // 4b. Open Piazza Wayfinding Pylons positioned cleanly BESIDE Russell St steps (06/07/08.jpg!)
  //     - Green "LOG-ON" pylon (verified in 07.jpg) + iconic circular green B1 disc at its base (06/07.jpg!)
  //     - Red companion architectural pylon beside it (pure clean red fascia & circular red disc — ZERO unverified "city'super" text!)
  {
    // Red companion pylon at [-13.2, 30.2]
    const rx=-13.2, rz=30.2, rRy=-0.42;
    box(base,mat(0xb82228,.40,.08),rx,Y.deck+2.05,rz,0.72,3.30,0.16,rRy);
    tube(base,steelMat,rx,Y.deck+0.42,rz,0.055,0.84,0.055,8);
    // Clean circular red marker disc at lower right of red pylon (matching 08.jpg!)
    const rDisc=new T.Mesh(new T.CylinderGeometry(0.28,0.28,0.08,18).rotateX(pi/2),mat(0xc23834,.38,.08));
    rDisc.position.set(rx+0.36,Y.deck+0.88,rz+0.20); rDisc.rotation.y=rRy; base.add(rDisc);

    // Green "LOG-ON" pylon at [-11.3, 30.2] + iconic protruding round green disc (06/07.jpg!)
    const gx=-11.3, gz=30.2, gRy=-0.42;
    box(base,mat(0x2e6e44,.40,.08),gx,Y.deck+2.05,gz,0.72,3.30,0.16,gRy);
    tube(base,steelMat,gx,Y.deck+0.42,gz,0.055,0.84,0.055,8);
    signPlate(base,0.68,3.05,gx+Math.sin(gRy)*0.115,Y.deck+2.05,gz+Math.cos(gRy)*0.115,gRy,(c,W,H)=>{
      c.fillStyle="#2e6e44"; c.fillRect(0,0,W,H);
      c.save(); c.translate(W/2,H*0.44); c.rotate(-pi/2);
      c.fillStyle="#ffffff"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 84px sans-serif"; c.fillText("LOG-ON",0,0);
      c.restore();
    },0.16,0.95,160,640);
    // Iconic circular green "B1" plaza disc beside LOG-ON pylon (verbatim legible in 06.jpg & 08.jpg!)
    const gDisc=new T.Mesh(new T.CylinderGeometry(0.35,0.35,0.10,20).rotateX(pi/2),mat(0x42884c,.36,.08));
    gDisc.position.set(gx+0.42,Y.deck+0.92,gz+0.22); gDisc.rotation.y=gRy; base.add(gDisc);
    const b1Tex=hk.canvas(160,160,(c,W,H)=>{
      c.fillStyle="#42884c"; c.beginPath(); c.arc(80,80,78,0,pi*2); c.fill();
      c.strokeStyle="#ffffff"; c.lineWidth=6; c.beginPath(); c.arc(80,80,70,0,pi*2); c.stroke();
      c.fillStyle="#ffffff"; c.textAlign="center"; c.textBaseline="middle";
      c.font="700 68px sans-serif"; c.fillText("B1",80,84);
    });
    const b1Mat=new T.MeshStandardMaterial({map:b1Tex,roughness:0.30,emissive:0xffffff,emissiveMap:b1Tex,emissiveIntensity:0.18});
    trackNight(b1Mat,0.18,0.95);
    const b1Face=new T.Mesh(new T.CircleGeometry(0.34,20),b1Mat);
    b1Face.position.set(gx+0.42+Math.sin(gRy)*0.056, Y.deck+0.92, gz+0.22+Math.cos(gRy)*0.056);
    b1Face.rotation.y=gRy; base.add(b1Face);
  }

  // 4c. Authentic Standard Hong Kong White-on-Black Single-Pole Matheson Street Nameplate ("Matheson Street" ON TOP / "15-3  勿 地 臣 街  1" BELOW — 16.jpg!)
  {
    const sx=-51.3, sy=2.55, sz=-33.2, sry=-pi*0.72;
    const poleMat=mat(0x7c8085,.42,.60);
    tube(ground,poleMat,sx,sy/2,sz,0.036,sy,0.036,10);
    box(base,mat(0x2a2c30,.55,.18),sx,sy,sz,1.90,0.60,0.07,sry);
    const ox=Math.sin(sry)*0.042, oz=Math.cos(sry)*0.042;
    signPlate(base,1.84,0.54,sx+ox,sy,sz+oz,sry,(c,W,H)=>{
      c.fillStyle="#f0eee8"; c.fillRect(0,0,W,H);
      c.strokeStyle="#1a1a1c"; c.lineWidth=10; c.strokeRect(9,9,W-18,H-18);
      c.fillStyle="#141416"; c.textAlign="center"; c.textBaseline="middle";
      c.font="600 46px sans-serif"; c.fillText("Matheson Street",W/2,H*0.30);
      c.font="700 62px 'Noto Sans CJK TC',sans-serif"; c.fillText("勿 地 臣 街",W*0.51,H*0.72);
      c.font="600 30px sans-serif";
      c.textAlign="left";  c.fillText("15-3",24,H*0.73);
      c.textAlign="right"; c.fillText("1",W-28,H*0.73);
    },0.06,0.45,560,180);
  }

  // 4d. Authentic Heavy Twin-Arm Cantilevered Blue "P" Parking Lightbox Gantry at Matheson/Sharp SE Corner (16.jpg!)
  //     Standard HK blue outer circle + centered WHITE rounded square + bold BLUE "P" (matching 16.jpg!)
  {
    const px=-51.8, pz=-32.4;
    const gantryMat=mat(0x32363c,.38,.65);
    // Heavy steel upright mast + grey electrical control box at foot (16.jpg!)
    tube(ground,gantryMat,px,2.40,pz,0.13,4.80,0.13,12);
    box(ground,mat(0x6e7276,.52,.30),px-0.25,0.62,pz-0.18,0.58,1.24,0.46,-pi*0.72);
    // Twin parallel angled steel cantilever truss arms reaching boldly out over the Matheson St corner (16.jpg!)
    const tx=px-1.85, ty=4.55, tz=pz-1.15;
    beam(ground,gantryMat,[px,3.70,pz],[tx,ty+0.12,tz],0.075,0.075);
    beam(ground,gantryMat,[px,3.22,pz],[tx,ty-0.16,tz],0.065,0.065);
    beam(ground,gantryMat,[px-0.90,4.00,pz-0.55],[px-0.90,3.55,pz-0.55],0.055,0.055);
    // Large thick-drummed (D = 1.20 m, depth 0.28 m) circular blue "P" lightbox facing Matheson/Sharp corner (-pi*0.72, 16.jpg!)
    const pAng=-pi*0.72;
    const pDrum=new T.Mesh(new T.CylinderGeometry(0.60,0.60,0.28,24).rotateX(pi/2),gantryMat);
    pDrum.position.set(tx,ty,tz); pDrum.rotation.y=pAng; ground.add(pDrum);
    const pTex=hk.canvas(256,256,(c,W,H)=>{
      // Solid HK parking blue circular background
      c.fillStyle="#0e68be"; c.beginPath(); c.arc(128,128,124,0,pi*2); c.fill();
      // Centered crisp white rounded square (matching 16.jpg!)
      const rx=54, ry=54, rw=148, rh=148, rad=22;
      c.fillStyle="#f6f8fa";
      c.beginPath();
      c.moveTo(rx+rad,ry); c.lineTo(rx+rw-rad,ry); c.quadraticCurveTo(rx+rw,ry,rx+rw,ry+rad);
      c.lineTo(rx+rw,ry+rh-rad); c.quadraticCurveTo(rx+rw,ry+rh,rx+rw-rad,ry+rh);
      c.lineTo(rx+rad,ry+rh); c.quadraticCurveTo(rx,ry+rh,rx,ry+rh-rad);
      c.lineTo(rx,ry+rad); c.quadraticCurveTo(rx,ry,rx+rad,ry);
      c.closePath(); c.fill();
      // Bold crisp HK parking blue "P" centered inside the white rounded square!
      c.fillStyle="#0e68be";
      c.fillRect(92,72,26,114);
      c.beginPath(); c.arc(126,106,34,-pi/2,pi/2); c.lineTo(114,140); c.lineTo(114,72); c.fill();
      c.fillStyle="#f6f8fa";
      c.beginPath(); c.arc(124,106,15,-pi/2,pi/2); c.lineTo(118,121); c.lineTo(118,91); c.fill();
    });
    const pFaceMat=new T.MeshStandardMaterial({map:pTex,roughness:0.25,emissive:0xffffff,emissiveMap:pTex,emissiveIntensity:0.42});
    trackNight(pFaceMat,0.42,1.35);
    for(const s of [-1,1]){
      const pf=new T.Mesh(new T.CircleGeometry(0.57,24),pFaceMat);
      pf.position.set(tx+s*Math.sin(pAng)*0.146, ty, tz+s*Math.cos(pAng)*0.146);
      pf.rotation.y=pAng+(s<0?pi:0);
      ground.add(pf);
    }
  }

  // =========================================================================
  // 5. OFFICIAL HK_PROPS.garden: NATURAL MULTI-BRANCHED BROADLEAF STREET TREES,
  //    DENSELY PACKED LUSH PIAZZA PLANTERS & WHITE-GRAVEL MTR EXIT A FERNS! (06/08/19.jpg!)
  // =========================================================================
  if(P.garden){
    const G=P.garden({group:ground,seed:"times-square-flora"});
    const soilMat=mat(0x3a2e25,.95,.01);

    // 5a. NATURAL MULTI-BRANCHED HONG KONG BROADLEAF STREET TREES (REPLACES ALL LOLLIPOP TOPIARY SPHERES!)
    //     Higher clear trunk (base: 0.44) & shifted easternmost tree clear of Lane Crawford / 食通天 corner! (06/08/16.jpg!)
    const streetTrees=[
      // Russell St curb tree pits (z = 32.3 m, 06/08.jpg!)
      [-61.5, 32.3, 7.6, 5.6, "olive", 101],
      [-46.2, 32.3, 8.2, 6.2, "olive", 102],
      [-31.5, 32.3, 7.5, 5.5, "olive", 103],
      [-16.2, 32.3, 7.8, 5.8, "olive", 104],
      [  2.2, 32.5, 7.4, 5.2, "olive", 105],
      // Matheson St sidewalk trees (03/16.jpg!)
      [-79.8, 10.2, 8.0, 6.0, "olive", 106],
      [-57.5,-25.5, 7.5, 5.5, "olive", 107],
      // Sharp St East sidewalk tree near SE corner (11.jpg!)
      [-43.5,-33.5, 7.4, 5.4, "olive", 108],
    ];
    for(const [tx,tz,th,ts,kind,seed] of streetTrees){
      box(ground,stepGranite,tx,0.03,tz,1.45,0.06,1.45);
      box(ground,soilMat,tx,0.075,tz,1.20,0.04,1.20);
      G.broadleaf(tx,0.095,tz,th,{kind,spread:ts,base:0.44,seed,stems:1});
    }
    G.plant("street_trees");

    // 5b. DENSELY PACKED LUSH RUSSELL ST RAISED GRANITE PLANTERS (manicured waist-high right planter clear of 食通天! 06/08/10.jpg!)
    for(const [px,pz,pw,pd,shH] of [
      [-23.5, 29.6, 13.5, 1.55, 0.96],
      [ -5.2, 29.6,  7.0, 1.45, 0.64],
    ]){
      box(ground,stepGranite,px,Y.deck+0.26,pz,pw,0.52,pd);
      const rim=0.18;
      box(ground,graniteLight,px,Y.deck+0.54,pz+pd/2,pw+0.14,0.08,rim);
      box(ground,graniteLight,px,Y.deck+0.54,pz-pd/2,pw+0.14,0.08,rim);
      box(ground,graniteLight,px-pw/2,Y.deck+0.54,pz,rim,0.08,pd+0.14);
      box(ground,graniteLight,px+pw/2,Y.deck+0.54,pz,rim,0.08,pd+0.14);
      box(ground,soilMat,px,Y.deck+0.52,pz,pw-0.22,0.06,pd-0.22);
      const nCols=Math.floor(pw/0.58);
      for(let i=0;i<nCols;i++){
        const sx=px-pw/2+0.42+(pw-0.84)*i/Math.max(1,nCols-1);
        G.broadleaf(sx,Y.deck+0.50,pz+(i%2?0.16:-0.16),shH+(i%3)*0.09,{kind:"shrub",spread:0.86,seed:200+i});
        const flKind=["white","orange","hydrangea","grass"][i%4];
        G.clump(sx,Y.deck+0.52,pz+(i%2?-0.32:0.32),flKind,0.62,{count:4,seed:300+i});
        if(i%2===0) G.clump(sx+0.18,Y.deck+0.52,pz,"grass",0.54,{count:3,seed:350+i});
      }
    }

    // Planter beside Matheson St side entrance (densely planted!)
    {
      const mp=[-68.8,-2.2], ry=-0.66, pw=1.6, pd=2.4, rim=0.18;
      box(ground,stepGranite,mp[0],Y.deck+0.26,mp[1],pw,0.52,pd,ry);
      const cs=Math.cos(ry), sn=Math.sin(ry);
      const pt=(lx,lz)=>[mp[0]+lx*cs+lz*sn, mp[1]-lx*sn+lz*cs];
      for(const [lx,lz,bw,bd] of [[0,pd/2,pw+0.14,rim],[0,-pd/2,pw+0.14,rim],[-pw/2,0,rim,pd+0.14],[pw/2,0,rim,pd+0.14]]){
        const [bx,bz]=pt(lx,lz);
        box(ground,graniteLight,bx,Y.deck+0.54,bz,bw,0.08,bd,ry);
      }
      box(ground,soilMat,mp[0],Y.deck+0.52,mp[1],pw-0.24,0.06,pd-0.24,ry);
      for(const [lx,lz,sd] of [[0,-0.45,401],[0,0.45,402],[-0.25,0,403]]){
        const [bx,bz]=pt(lx,lz);
        G.broadleaf(bx,Y.deck+0.51,bz,1.05,{kind:"shrub",spread:0.95,seed:sd});
        G.clump(bx,Y.deck+0.53,bz,"white",0.58,{count:3,seed:sd+10});
      }
    }

    // Lush flowering clumps in the escalator flanking planters (13.jpg!)
    for(const s of [-1,1]){
      for(const dz of [5.65,6.35,7.05]){
        G.clump(ANCHORS.mainCenterX+s*4.35,Y.deck+0.72,dz,dz>6.5?"orange":"hydrangea",0.62,{count:4,seed:410+Math.round(dz*10)+s});
        G.clump(ANCHORS.mainCenterX+s*4.35,Y.deck+0.72,dz,"grass",0.55,{count:3,seed:440+Math.round(dz*10)+s});
      }
    }

    // 5c. LUSH UPRIGHT 3D FEATHERY BOSTON FERNS IN THE WHITE RIVER-PEBBLE BED AT MTR EXIT A PIER FOOT (19.jpg!)
    //     Combines multi-tier elevated feathery fern crowns + dense upright grass/foliage tufts -> full upright lush fern mound (NOT flat stars!)
    const fRng=hk.rng(50519);
    const c45=Math.cos(-pi/4), s45=Math.sin(-pi/4);
    for(const [lu,lv,fh,tr,sd] of [
      [-1.35,-0.08, 0.56, 0.16, 501],
      [-0.85, 0.06, 0.64, 0.22, 502],
      [-0.32,-0.10, 0.72, 0.28, 503],
      [ 0.22, 0.08, 0.76, 0.30, 504],
      [ 0.78,-0.06, 0.68, 0.24, 505],
      [ 1.32, 0.06, 0.58, 0.18, 506],
    ]){
      const fx=-68.55+lu*c45+lv*s45, fz=12.45-lu*s45+lv*c45;
      // Elevated multi-layered arching fern fronds + dense lush upright emerald foliage blades!
      G.fern(fx,Y.deck+0.09,fz,fh,{fronds:14,trunk:tr,seed:sd});
      G.clump(fx,Y.deck+0.10,fz,"grass",fh*0.95,{count:8,seed:sd+40});
      G.broadleaf(fx,Y.deck+0.10,fz,fh*1.12,{kind:"shrub",spread:0.65,seed:sd+80});
      // Additional upright tilted pinnate fern cards fanning upward at 45°–75° (matching 19.jpg upright Boston fern tufts!)
      for(let k=0;k<6;k++){
        const ang=k*1.05+fRng()*0.4;
        const pos=new T.Vector3(fx+Math.cos(ang)*0.16, Y.deck+0.26+fRng()*0.26, fz+Math.sin(ang)*0.16);
        const dir=new T.Vector3(Math.cos(ang)*0.45, 0.88, Math.sin(ang)*0.45).normalize();
        const face=new T.Vector3(-Math.sin(ang), 0.25, Math.cos(ang)).normalize();
        G.card(pos,face,dir,0.22,0.52,"fern",dir,[0.75+fRng()*0.25,0.92+fRng()*0.15,0.65],fRng);
      }
    }
    G.plant("piazza_planters");
  }

  // =========================================================================
  // 6. CRISP ZERO-Z-FIGHTING THERMOPLASTIC YELLOW ROAD MARKINGS & OFFICIAL HK_PROPS.roadside
  //    (Rails, Traffic Signals, Floodlights, Hydrants, Litter Bins, Grates, Covers, Tactile Tiles & White Lines)
  // =========================================================================
  {
    // Crisp solid thermoplastic yellow road-crossing & curb lines cleanly raised at y = -0.025 (ZERO dark-grey blotches / ZERO Z-fighting! 03/12/16.jpg!)
    const yStrip=(x0,z0,x1,z1,w)=>{
      const dx=x1-x0, dz=z1-z0, len=Math.hypot(dx,dz), ang=Math.atan2(-dz,dx);
      const m=new T.Mesh(new T.PlaneGeometry(len,w).rotateX(-pi/2),roadYellowMat);
      m.position.set((x0+x1)/2,-0.024,(z0+z1)/2);
      m.rotation.y=ang;
      m.receiveShadow=true;
      ground.add(m);
    };
    // Double yellow lines along Russell St south kerb
    yStrip(-85.5,33.76, 63.0,33.76, 0.11);
    yStrip(-85.5,34.00, 63.0,34.00, 0.11);
    // Yellow taxi-stand sawtooth bay markings along Russell St Open Piazza curb (06.jpg!)
    for(let tx=-65;tx<=-14;tx+=4.4) yStrip(tx,34.08, tx+2.2,35.20, 0.12);
    yStrip(-65.5,35.26, -11.0,35.26, 0.12);
    // Crisp parallel golden-yellow pedestrian crossing stripes at Russell/Matheson NE corner (12.jpg!)
    for(let i=0;i<6;i++){
      const zOff=34.25+i*0.66;
      yStrip(-88.5,zOff, -78.8,zOff, 0.28);
    }
    // Sharp Street East double yellow curb lines (11.jpg!)
    yStrip(-48.0,-34.92, 74.0,-34.92, 0.11);
    yStrip(-48.0,-35.16, 74.0,-35.16, 0.11);
    // Matheson Street double yellow curb lines & crisp parallel yellow pedestrian crossing at SE corner (16.jpg!)
    yStrip(-51.2,-34.7, -88.5,14.2, 0.11);
    yStrip(-51.6,-34.4, -88.9,14.5, 0.11);
    for(let i=0;i<6;i++){
      const zOff=-35.48-i*0.64;
      yStrip(-55.6,zOff, -49.2,zOff, 0.26);
    }
    // Canal Road East yellow curb lines (14.jpg!)
    yStrip(63.6,32.5, 78.2,-15.5, 0.11);
    yStrip(63.9,32.6, 78.5,-15.4, 0.11);
  }

  if(P.roadside){
    const r=P.roadside({hk,group:ground,seed:"times-square"});

    // 6a. White Dashed Lane Centerlines & Canal Rd East Carpark Exit Driveway Crossings
    r.line([[-74.0,36.20],[62.0,36.20]],{y:-0.04,color:"white",width:0.12,dash:2.6,gap:3.2});
    r.line([[-46.0,-36.90],[74.0,-36.90]],{y:-0.04,color:"white",width:0.11,dash:2.4,gap:3.0});
    for(let k=-2;k<=2;k++){
      r.line([[59.8,6.3+k*1.15],[63.8,6.3+k*1.15]],{y:0.015,color:"white",width:0.14});
    }

    // 6b. Galvanized HK Pedestrian Guardrails
    r.rail([[-86.5,14.5],[-76.8,1.8]],{y:0.02});
    r.rail([[-61.8,-18.0],[-53.0,-29.8]],{y:0.02});
    r.rail([[62.8,29.5],[64.6,12.5]],{y:0.02});
    r.rail([[66.8,1.5],[74.0,-19.5]],{y:0.02});
    r.rail([[-44.0,-34.1],[-22.0,-34.1]],{y:0.02});
    r.rail([[-8.0,-34.1],[36.0,-34.1]],{y:0.02});

    // 6c. Authentic HK Traffic & Pedestrian Signals — ALL cleanly on flat sidewalk curb inside guardrails (ZERO step or roadway placement! 03/12/16.jpg!)
    r.signal(-72.2, 32.85,-0.25, {y:0.02, show:"green", pedestrian:true});
    r.signal(-86.8, 23.20,-0.95, {y:0.02, show:"green", pedestrian:true});
    r.signal(-86.2, 13.80,-1.05, {y:0.02, show:"green", pedestrian:true});
    r.signal(-53.4,-28.60,-2.35, {y:0.02, show:"red",   pedestrian:true});
    r.signal( 61.8, 32.80, 0.45, {y:0.02, show:"green", pedestrian:true});

    // 6d. Overhead Dark Floodlights under Lane Crawford Cornice Overhang (07/10.jpg!)
    for(let u=-6.5;u<=6.5;u+=2.6){
      const fp=lc.pt(u,9.25,2.15);
      r.floodlight(fp[0],fp[1],fp[2],lc.r,0.75);
    }

    // 6e. Fire Hydrants, HK Orange Litter Bins, Manhole Covers, Gully Grates & Tactile Paving
    r.hydrant(62.8, 13.8, {y:0.02, color:"red"});
    r.hydrant(-83.8, 16.5, {y:0.02, color:"red"});
    r.bin(-80.2, 13.8, -1.0, {y:0.02, color:0xd45a22});
    r.bin( 12.2, 32.8,  0.0, {y:0.02, color:0xd45a22});
    r.bin(-36.0,-33.8,  pi,  {y:0.02, color:0xd45a22});

    for(const gx of [-62,-42,-22,-2,22,46]){
      r.grate(gx, 33.62, {y:-0.05, turn:0});
      r.cover(gx+4.5, 31.6, {y:0.01, size:0.65});
    }
    for(const gx of [-38,-12,18,44]){
      r.grate(gx, -34.78, {y:-0.05, turn:0});
    }
    r.tactile(-85.8, 29.4, {y:0.01, count:6, turn:-0.55});
    r.tactile(-75.2, 32.6, {y:0.01, count:6, turn:0.0});
    r.tactile(-51.8,-33.4, {y:0.01, count:5, turn:-0.65});

    r.finish("street");
  }

  // 6f. Russell Street Taxi Stand Queue Stainless Bollards, Swagged Rope Chains & Queue Post (06.jpg!)
  {
    const ropeMat=mat(0x523c32,.72,.08);
    for(let x=-58;x<=-18;x+=3.2){
      tube(ground,steelMat,x,0.50,31.35,0.042,1.00,0.042,10);
      tube(ground,chromeTrim,x,1.01,31.35,0.048,0.04,0.048,10);
      tube(ground,ironBlack,x,0.03,31.35,0.16,0.06,0.16,10);
      if(x<-19){
        // Graceful swagged chain/rope linking bollards (matching 06.jpg foreground!)
        const cPts=[new T.Vector3(x,0.84,31.35),new T.Vector3(x+1.6,0.68,31.35),new T.Vector3(x+3.2,0.84,31.35)];
        const cGeo=new T.TubeGeometry(new T.CatmullRomCurve3(cPts),8,0.016,6,false);
        ground.add(new T.Mesh(cGeo,ropeMat));
      }
    }
    // Taxi-stand dark-bronze queue signpost monolith at Russell St curb (06.jpg foreground!)
    box(ground,bronzeDark,-26.5,0.72,31.42,0.28,1.44,0.14);
    box(ground,chromeTrim,-26.5,1.46,31.42,0.30,0.04,0.16);
  }

  // Warm recessed ceiling downlights under Main Entrance Colonnade & NE Breezeway
  const downMat=mat(0xfff4d6,.2,0,{emissive:0xffdfa0,emissiveIntensity:0.85});
  trackNight(downMat,0.85,2.05);
  for(let dx=-44;dx<=-22;dx+=4.4){
    for(const dz of [8.2,4.5,0.8]){
      tube(base,downMat,dx,Y.colTop-0.25,dz,0.16,0.04,0.16,8);
    }
  }
  for(const [dx,dz] of [[-64,8],[-58,8],[-52,8],[-63,2],[-56,2],[-60,-5],[-54,-5]]){
    tube(base,downMat,dx,6.44,dz,0.18,0.04,0.18,8);
  }

  return {
    tick:updateClockHands,
    setNight:isNight=>{
      for(const [m,dI,nI] of nightEmissives) m.emissiveIntensity=isNight?nI:dI;
    }
  };
};
