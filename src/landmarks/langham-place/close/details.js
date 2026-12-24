// Close-up & viewer details + all 7 Blender 5.2.6 sculpted assets for Langham Place (朗豪坊).
// Loaded ONLY for "mapExterior" and single-building viewer (NEVER in distant "map").
// Identical geometry & instance counts in mapExterior and viewer.
window.langhamPlaceDetails=(kit,S)=>{
  const {T,hk,body,base,roof,ground,mat,metal,box,tube,beam,oval}=kit;
  const {
    OT,CD,BRIDGES,
    officeGlass,officeColumn,darkMetal,crownMetal,bronzeTrim,
    brazilGranite,graniteAccent,mallVaultMat,cordisWhite,cordisSilver,
    cordisPanelMat,cordisTravertine,gardenConcreteMat,gardenRetainingMat,gardenPlazaMat,
    skybridgeGlass,bronzeSculpt,goldMonogram,
    crownRimGlow,officeNightWin,warmShopGlow,ledScreenMat,xpressLed,uplightGlow
  }=S;

  function signPlane(parent,w,h,x,y,z,ry,paint,W=1024,H=256,emissiveScale=0.32,isOpaque=false){
    const map=hk.canvas(W,H,paint);
    map.wrapS=T.ClampToEdgeWrapping; map.wrapT=T.ClampToEdgeWrapping;
    const m=new T.MeshStandardMaterial({
      map,roughness:0.40,metalness:0.16,
      emissive:0xffffff,emissiveMap:map,emissiveIntensity:emissiveScale,
      transparent:!isOpaque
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

  // (A) lpTowerCrown x 1: Office Tower sleek flush-radius horizontally-louvered curved crown (y = 240.0..253.2 m)
  if(window.lpTowerCrown){
    const crownMesh=new T.Mesh(window.lpTowerCrown(T),crownMetal);
    crownMesh.position.set(OT.s0[0],OT.hDome,OT.s0[1]);
    roof.add(crownMesh);
  }
  // Gold light lines between the slats at night (ref 43).
  for(let k=0;k<7;k++){
    const a=(6+k*11.5)*Math.PI/180,ringGeo=new T.TorusGeometry((OT.rDome-.45)*Math.cos(a),0.07,6,40);
    ringGeo.rotateX(Math.PI/2);
    const rm=new T.Mesh(ringGeo,crownRimGlow);
    rm.position.set(OT.s0[0],OT.hDome+(OT.rDome-.45)*Math.sin(a),OT.s0[1]);
    roof.add(rm);
  }

  // (B) lpHappyMan x 1: Larry Bell's ~12.8 m asymmetrical bronze sculpture 'Happy Man' + 3 visible dark pebble benches
  if(window.lpHappyMan){
    const hm=new T.Mesh(window.lpHappyMan(T),bronzeSculpt);
    hm.position.set(-41.4,0.0,78.2);
    hm.rotation.y=-Math.PI/4+0.10;
    base.add(hm);
    hk.contact(ground,-41.0,0.03,79.6,7.4,6.0,0.42);
  }
  // Left flagship shimmering vertical silver-champagne metallic crystal-rod curtain cornice
  {
    const steel=mat(0xc3c3c0,.3,.55),q=new T.Object3D(),list=[],rr=hk.rng(200499),c=Math.SQRT1_2;
        // Rods of uneven length hang in front of the pale box and turn both corners (2019-07).
    const rod=(u,d,ry)=>{const h=1.5+rr()*.9;q.position.set(-41.05+u*c-d*c,5.55+(rr()-.5)*.5,71.35+u*c+d*c);q.rotation.set(0,ry,0);q.scale.set(.035+rr()*.03,h,.03+rr()*.05);q.updateMatrix();list.push(q.matrix.clone());};
    for(let u=-3.5;u<3.5;u+=.062) rod(u,.58+rr()*.14,-Math.PI/4+rr());
    for(const s of [-1,1]) for(let d=-.6;d<.6;d+=.062) rod(s*(3.5+rr()*.12),d,-Math.PI/4+rr());
    const m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),steel,list.length),k=new T.Color();
    list.forEach((o,n)=>{m.setMatrixAt(n,o);const v=.55+rr()*.65;m.setColorAt(n,k.setRGB(v,v*.97,v*.92));});m.computeBoundingBox();m.computeBoundingSphere();base.add(m);
  }

  // (D) lpCordisCanopy x 1: Bold solid-rimmed halo oval wing canopy, thick V-struts & OPAQUE ribbed metal SW turret dome
  if(window.lpCordisCanopy){
    const can=new T.Mesh(window.lpCordisCanopy(T),cordisSilver);
    can.position.set(CD.nDrum[0],CD.yTop,0.0);
    roof.add(can);
  }
  // Night-only golden horizontal neon rings on Cordis SW turret dome
  for(let k=0;k<8;k++){
    const phi=(k+0.55)/9.0*(Math.PI*0.43);
    const rr=(CD.rSW+0.02)*Math.cos(phi);
    const yy=CD.yDomeBase+4.92*Math.sin(phi)+0.08;
    const rg=new T.TorusGeometry(rr,0.07,8,28);
    rg.rotateX(Math.PI/2);
    const rm=new T.Mesh(rg,crownRimGlow);
    rm.position.set(CD.swDrum[0],yy,CD.swDrum[1]);
    roof.add(rm);
  }

  // (E) lpSkybridgeRib x 28
  if(window.lpSkybridgeRib){
    const ribGeo=window.lpSkybridgeRib(T);
    const ribMatrices=[], dummy=new T.Object3D();
    for(const br of BRIDGES){
      for(let i=0;i<14;i++){
        const rx=-8.1+i*(26.6/13.0);
        dummy.position.set(rx,br.deckY,br.z);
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

  // Ends of the two bridges. Mall side: a tall opening with a lit hall behind and a cream pier that carries the name
  // (2020, ref 40). Hotel side: glass doors under a black ribbed lintel (2020, ref 35).
  {
    const make=window.langhamPlaceSigns(T),hall=mat(0x6d665a,.7,0,{emissive:0xffe2b4,emissiveIntensity:.28}),white=mat(0xd9d8d4,.4,.2),black=mat(0x17181a,.55,.2),cream=mat(0xcdbb9d,.6);
    BRIDGES.forEach((br,i)=>{const y=br.deckY,z=br.z,xm=i?-5.42:-4.7,xh=i?17.5:18.78;
      box(body,hall,xm-.02,y+2.35,z,.08,4.5,4.7);box(body,cordisSilver,xm+.1,y+4.72,z,.3,.3,5.3);
      for(const s of [-1,1])box(body,cordisSilver,xm+.1,y+2.3,z+s*2.42,.3,4.6,.24);
      for(const k of [-.8,.8])box(body,darkMetal,xm+.06,y+2.3,z+k,.06,4.4,.07);box(body,darkMetal,xm+.06,y+2.7,z,.06,.07,4.6);
      box(body,cream,xm+.4,y+2.3,z-2.1,.5,4.6,.62);
      {const g=make("LANGHAM PLACE MALL",{depth:.02/.17,gap:.16}),m=new T.Mesh(g,white);m.scale.setScalar(.17);m.rotation.set(0,Math.PI/2,0);m.rotateZ(-Math.PI/2);m.position.set(xm+.67,y+3.95,z-2.18);body.add(m);}
      box(body,S.entranceGlass,xh+.05,y+1.75,z,.08,3.3,4.9);box(body,cordisPanelMat,xh+.07,y+2.6,z,.06,5.2,5.6);box(body,black,xh-.1,y+3.95,z,.24,1.05,5.1);
      for(let k=0;k<7;k++)box(body,darkMetal,xh-.24,y+3.55+k*.14,z,.03,.04,5.05);
      for(const k of [-2.4,-1.2,0,1.2,2.4])box(body,cordisSilver,xh-.08,y+1.75,z+k,.1,3.3,k?.07:.05);
      for(const k of [-.12,.12])box(body,cordisSilver,xh-.16,y+1.15,z+k,.05,.9,.03);
      {const h=.42,g=make("CORDIS HOTEL",{face:"serif",depth:.05/h,gap:.2,stroke:.07}),m=new T.Mesh(g,white);m.scale.setScalar(h);m.rotation.y=-Math.PI/2;m.position.set(xh-.29,y+3.76,z-g.width*h/2);body.add(m);}
    });
  }

  // (G) lpGardenStair x 1: Iconic Curved Concrete Spiral Staircase + Curved Tempered Glass Balustrades & Stainless Handrails!
  //     (Langham Place Public Open Space / 山東街休憩處 — verified intact 2013, 2022 & 2026-06-25!)
  const gsX=29.2, gsZ=-61.5;
  if(window.lpGardenStair){
    const stair=new T.Mesh(window.lpGardenStair(T),gardenConcreteMat);
    stair.position.set(gsX,0.0,gsZ);
    base.add(stair);
  }
  // Curved clear-glass balustrades, stainless spider posts & continuous handrail tracing BOTH spiral curbs + S-curve upper landing!
  {
    const railGlass=new T.MeshStandardMaterial({
      color:0xa8ccd0, roughness:0.10, metalness:0.18, transparent:true, opacity:0.34, side:T.DoubleSide, depthWrite:false
    });
    const R_IN=1.15, R_OUT=3.15, H_TOP=4.65, CURB_H=0.24, RAIL_H=1.06;
    const A_START=-160*Math.PI/180, A_SPAN=790*Math.PI/180, SEGS=100;
    const gPos=[], gNor=[], gIdx=[];
    let gv=0;
    const pushPanel=(p0,p1,h)=>{
      const dx=p1[0]-p0[0], dz=p1[2]-p0[2], l=Math.hypot(dx,dz)||1;
      const nx=-dz/l, nz=dx/l;
      const i0=gv++; gPos.push(p0[0],p0[1],p0[2]); gNor.push(nx,0,nz);
      const i1=gv++; gPos.push(p1[0],p1[1],p1[2]); gNor.push(nx,0,nz);
      const i2=gv++; gPos.push(p1[0],p1[1]+h,p1[2]); gNor.push(nx,0,nz);
      const i3=gv++; gPos.push(p0[0],p0[1]+h,p0[2]); gNor.push(nx,0,nz);
      gIdx.push(i0,i1,i2,i0,i2,i3);
    };
    const addRailCurve=(pts,postEvery)=>{
      for(let i=0;i<pts.length-1;i++){
        const a=pts[i], b=pts[i+1];
        pushPanel(a,b,RAIL_H);
        beam(base,officeColumn,[a[0],a[1]+RAIL_H,a[2]],[b[0],b[1]+RAIL_H,b[2]],0.055,0.055);
        if(i%postEvery===0) tube(base,officeColumn,a[0],a[1]+RAIL_H*0.5,a[2],0.032,RAIL_H,0.032,6);
      }
      const last=pts[pts.length-1];
      tube(base,officeColumn,last[0],last[1]+RAIL_H*0.5,last[2],0.032,RAIL_H,0.032,6);
    };
    for(const rad of [R_OUT-0.08, R_IN+0.08]){
      const pts=[];
      for(let i=0;i<=SEGS;i++){
        const u=i/SEGS, a=A_START+A_SPAN*u;
        // Blender (X,Y,Z) -> Three.js (gsX + bx, bz, gsZ - by)
        pts.push([gsX+rad*Math.cos(a), H_TOP*u+CURB_H, gsZ-rad*Math.sin(a)]);
      }
      addRailCurve(pts,4);
    }
    // S-curve upper landing glass balustrades & stainless rails
    const rMid=0.5*(R_IN+R_OUT), halfW=0.5*(R_OUT-R_IN)-0.08, L_SEGS=14;
    const cPts=[];
    for(let k=0;k<=L_SEGS;k++){
      const t=k/L_SEGS;
      cPts.push([5.4*t, -rMid*0.5*(1+Math.cos(t*Math.PI))]);
    }
    for(const side of [-1,1]){
      const pts=[];
      for(let k=0;k<=L_SEGS;k++){
        const p=cPts[k], prev=cPts[Math.max(0,k-1)], next=cPts[Math.min(L_SEGS,k+1)];
        const tx=next[0]-prev[0], ty=next[1]-prev[1], tl=Math.hypot(tx,ty)||1;
        const nx=-ty/tl, ny=tx/tl;
        const bx=p[0]+side*nx*halfW, by=p[1]+side*ny*halfW;
        pts.push([gsX+bx, H_TOP+CURB_H, gsZ-by]);
      }
      addRailCurve(pts,3);
    }
    const gGeo=new T.BufferGeometry();
    gGeo.setAttribute("position",new T.Float32BufferAttribute(gPos,3));
    gGeo.setAttribute("normal",new T.Float32BufferAttribute(gNor,3));
    gGeo.setIndex(gIdx);
    gGeo.computeBoundingBox(); gGeo.computeBoundingSphere();
    base.add(new T.Mesh(gGeo,railGlass));
    // Lower-left retaining wall footpath glass balustrade
    box(base,railGlass,33.3,0.62,-69.2,0.06,1.10,5.2);
    box(base,officeColumn,33.3,1.18,-69.2,0.06,0.06,5.2);
    for(const gz of [-71.6,-69.9,-68.2,-66.7]) tube(base,officeColumn,33.3,0.62,gz,0.032,1.12,0.032,6);
  }

  // =========================================================================
  // 1B. CORDIS SOUTH GARDEN CLOSE-UP DETAILS
  //     Wooden playground structure, timber benches, warm bollards, silver railing, red HK street sign & porte-cochère cars!
  // =========================================================================
  {
    const timberMat=mat(0x8e6b48,.76,.04);
    const gazeboRoof=mat(0xd8ccb8,.78,.02);
    const slideMat=mat(0xb86246,.38,.12);
    const bollardGlow=mat(0xffe6b0,.25,0,{emissive:0xffb84d,emissiveIntensity:0.95});
    // (a) Wooden Multi-Tower Children's Playground Structure on turquoise deck
    const py=4.74;
    // Gazebo tower (east)
    for(const [dx,dz] of [[-0.9,-0.9],[0.9,-0.9],[-0.9,0.9],[0.9,0.9]]){
      box(base,timberMat,24.2+dx,py+1.55,-49.6+dz,0.14,3.10,0.14);
    }
    box(base,timberMat,24.2,py+1.20,-49.6,1.95,0.14,1.95);
    box(base,timberMat,24.2,py+1.75,-50.5,1.95,0.85,0.08);
    box(base,timberMat,24.2,py+1.75,-48.7,1.95,0.85,0.08);
    const capGeo=new T.ConeGeometry(1.75,1.05,4);
    const capM=new T.Mesh(capGeo,gazeboRoof);
    capM.position.set(24.2,py+3.55,-49.6); capM.rotation.y=Math.PI/4; base.add(capM);
    // Timber climbing bridge + second tower + angled slide chute (west)
    box(base,timberMat,26.6,py+1.28,-50.1,2.95,0.16,1.18,-0.16);
    box(base,timberMat,26.6,py+1.78,-50.65,2.95,0.72,0.08,-0.16);
    box(base,timberMat,26.6,py+1.78,-49.55,2.95,0.72,0.08,-0.16);
    for(const [dx,dz] of [[-0.75,-0.75],[0.75,-0.75],[-0.75,0.75],[0.75,0.75]]){
      box(base,timberMat,28.8+dx,py+1.15,-50.5+dz,0.14,2.30,0.14);
    }
    box(base,timberMat,28.8,py+1.25,-50.5,1.65,0.14,1.65);
    beam(base,slideMat,[29.5,py+1.22,-50.5],[31.2,py+0.12,-51.4],0.68,0.16);
    // Two playful white palm-leaf shade posts beside playground structure
    for(const [sx,sz] of [[25.8,-48.2],[28.4,-48.6]]){
      tube(base,cordisWhite,sx,py+1.35,sz,0.07,2.70,0.07,8);
      for(let a=0;a<5;a++){
        const ang=a*Math.PI*2/5;
        beam(base,cordisWhite,[sx,py+2.68,sz],[sx+Math.cos(ang)*0.85,py+2.48,sz+Math.sin(ang)*0.85],0.22,0.05);
      }
    }
    // (b) 6 Timber-Slat & Dark-Steel Park Benches along lawn & upper terrace
    for(const [bx,by,bz,ry] of [
      [25.8,0.09,-69.8, 0.0],
      [26.0,0.09,-73.2, 0.0],
      [22.0,0.09,-76.4, Math.PI/2],
      [27.2,0.09,-76.4, Math.PI/2],
      [37.2,4.72,-61.5, Math.PI/2],
      [38.0,4.72,-51.0, 0.0]
    ]){
      const gB=new T.Group(); gB.position.set(bx,by,bz); gB.rotation.y=ry;
      box(gB,darkMetal,0,0.22,-0.78,0.52,0.44,0.08);
      box(gB,darkMetal,0,0.22, 0.78,0.52,0.44,0.08);
      box(gB,timberMat,0,0.46,0,0.54,0.07,1.82);
      box(gB,timberMat,-0.22,0.74,0,0.07,0.42,1.82);
      ground.add(gB);
    }
    // (c) 12 Warm Glowing Low Garden Bollard Lamps
    for(const [lx,ly,lz] of [
      [24.9,0.09,-58.6],[24.9,0.09,-62.4],[24.9,0.09,-66.2],[25.6,0.09,-71.4],
      [21.2,0.09,-75.6],[26.8,0.09,-75.6],[29.5,0.09,-75.6],[32.8,0.09,-68.5],
      [32.8,0.09,-70.8],[19.0,0.09,-66.0],[35.6,4.72,-58.2],[35.6,4.72,-64.8]
    ]){
      tube(ground,darkMetal,lx,ly+0.34,lz,0.07,0.68,0.07,8);
      tube(ground,bollardGlow,lx,ly+0.68,lz,0.068,0.16,0.068,8);
      tube(ground,darkMetal,lx,ly+0.78,lz,0.085,0.05,0.085,8);
    }
    // (d) Shanghai St Low Silver Metal Park Railing & Iconic Red HK Directional Street Sign
    tube(ground,darkMetal,17.35,1.42,-67.8,0.045,2.84,0.045,8);
    signPlane(ground,1.25,0.44,17.35,2.52,-67.18,Math.PI/2,(ctx,W,H)=>{
      ctx.fillStyle="#b8243c"; ctx.fillRect(0,0,W,H);
      ctx.fillStyle="#f4f2ee"; ctx.fillRect(0,H*0.5-2,W,4);
      ctx.textAlign="left"; ctx.textBaseline="middle";
      ctx.font="700 42px 'Noto Sans CJK TC', sans-serif";
      ctx.fillText("西洋菜南街",24,H*0.21); ctx.fillText("通菜街(女人街)",24,H*0.71);
      ctx.font="500 24px 'Liberation Sans', sans-serif";
      ctx.fillText("Sai Yeung Choi Street South",24,H*0.40,W*0.76);
      ctx.fillText("Tung Choi Street (Ladies Market)",24,H*0.90,W*0.76);
      ctx.font="700 56px 'Liberation Sans', sans-serif"; ctx.textAlign="right";
      ctx.fillText("→",W-20,H*0.28); ctx.fillText("→",W-20,H*0.78);
    },512,184,0.12,true);
  }

  // =========================================================================
  // 3. FLOODLIGHTS ON THE SOUTH WING (the street rows are in street.js)
  // =========================================================================
  const gunmetalHood=metal(0x3a3f46,.36);
  for(let x=-24;x<=-8;x+=3.0){
    beam(base,gunmetalHood,[x,5.2,-92.3],[x,5.4,-92.95],0.09,0.09);
    beam(base,gunmetalHood,[x,5.4,-92.95],[x,6.0,-93.25],0.09,0.09);
    box(base,gunmetalHood,x,6.06,-93.22,0.44,0.14,0.38);
    box(base,uplightGlow,x,6.14,-93.20,0.32,0.08,0.26);
  }

  // =========================================================================
  // 4. VERIFIED PERMANENT ARCHITECTURAL SIGNAGE (REMOVED ALL FICTIONAL SIGNS!)
  // =========================================================================

  // 4C. The one fascia name that can be read on Shanghai Street (2025-11-07).
  nightSigns.push(signPlane(base,4.6,0.5,-8.64,4.74,7.6,Math.PI/2,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);ctx.fillStyle="#fff6e6";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="600 84px 'Helvetica Neue','Liberation Sans',sans-serif";ctx.fillText("LANGHAM BEAUTY",W/2,H*.54,W*.92);
  },1024,110,0.62));

  // 4D. Cordis, Hong Kong Signage
  //     (1) CORDIS on the west front, white capitals over a storey high standing before the struts (2016, ref 46)
  const letters=window.langhamPlaceSigns(T),pale=mat(0xf1f2f1,.4,.1);
  {const h=5.0,g=letters("CORDIS",{face:"serif",depth:.7/h,gap:.30,wide:1.06}),m=new T.Mesh(g,pale);
    m.scale.setScalar(h);m.rotation.y=Math.PI/2;m.position.set(38.3,CD.yTop-3.4,25.0);roof.add(m);nightSigns.push({mat:pale,day:.12,night:.9});pale.emissive=new T.Color(0xffffff);
    for(const y of [.3,2.6])box(roof,cordisSilver,38.2,CD.yTop-3.4+y,25-g.width*h/2,.12,.12,g.width*h);}
  //     (2) CORDIS HOTEL in dark metal capitals across the lower louvre band of the podium (2025-10-11, ref 03)
  {const h=2.1,g=letters("CORDIS HOTEL",{face:"serif",depth:.28/h,gap:.16}),m=new T.Mesh(g,mat(0x3d4043,.4,.5));
    m.scale.setScalar(h);m.rotation.y=-Math.PI/2;m.position.set(17.5,30.9,-14.0);body.add(m);}

  //     (3) Authentic dark bronze-black plaque 'CORDIS / HONG KONG / 555 SHANGHAI STREET' on smooth warm travertine pier
  nightSigns.push(signPlane(base,1.72,1.10,17.30,2.55,-17.6,-Math.PI/2,(ctx,W,H)=>{
    ctx.fillStyle="#181614"; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle="#3e3932"; ctx.lineWidth=10; ctx.strokeRect(10,10,W-20,H-20);
    ctx.fillStyle="#cfc7b8"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="500 116px Georgia, serif";
    ctx.fillText("CORDIS",W/2,H*0.36,W*0.84);
    ctx.font="500 34px 'Liberation Sans', sans-serif";
    ctx.fillText("HONG KONG",W/2,H*0.56,W*0.60);
    ctx.font="400 32px 'Liberation Sans', sans-serif";
    ctx.fillText("555 SHANGHAI STREET",W/2,H*0.79,W*0.82);
  },512,320,0.18));

  //     (4) 4 Tall Alternating Charcoal-Black & Burnt-Orange Vertical 'CORDIS' Banners inside transparent glass lobby
  [-21.2,-27.0,-32.8,-38.6].forEach((bz,idx)=>{
    const isOrange=idx%2===0;
    signPlane(base,1.45,8.6,18.75,8.2,bz,-Math.PI/2,(ctx,W,H)=>{
      ctx.fillStyle=isOrange?"#c8582c":"#23272c"; ctx.fillRect(0,0,W,H);
      ctx.fillStyle="#ebe6dc"; ctx.textAlign="center"; ctx.textBaseline="middle";
      ctx.font="600 44px Georgia, serif";
      ctx.fillText("CORDIS",W/2,H*0.84,W*0.82);
      ctx.strokeStyle="#ebe6dc"; ctx.lineWidth=5;
      ctx.beginPath(); ctx.moveTo(W/2,H*0.72); ctx.lineTo(W*0.64,H*0.75);
      ctx.lineTo(W/2,H*0.78); ctx.lineTo(W*0.36,H*0.75); ctx.closePath(); ctx.stroke();
    },192,768,0.28,true);
  });

  // 4E. Authentic Hong Kong Hexagonal White Street Signs
  function hkStreetSign(x,z,ry,en,zh,numsL,numsR){
    // The plate stands in front of its post, with a dark back.
    const X=x+.075*Math.sin(ry),Z=z+.075*Math.cos(ry);
    tube(ground,officeColumn,x,1.5,z,0.045,3.0,0.045,12);box(ground,darkMetal,x+.05*Math.sin(ry),2.85,z+.05*Math.cos(ry),1.42,.44,.03,ry);
    signPlane(ground,1.42,0.44,X,2.85,Z,ry,(ctx,W,H)=>{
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
      ctx.fillText(zh,W/2,H*0.72,W*0.40);
      ctx.font="600 40px 'Liberation Sans', sans-serif";
      if(numsL) ctx.fillText(numsL,W*0.175,H*0.72,W*0.19);
      if(numsR) ctx.fillText(numsR,W*0.825,H*0.72,W*0.19);
    },640,200,0.08);
  }
  hkStreetSign(-46.6,88.0,0,"Argyle Street","亞 皆 老 街","24-16","8-2");
  hkStreetSign(-0.9,34.5,0,"Shanghai Street","上 海 街","645-611","599");
  hkStreetSign(-46.8,36.0,-Math.PI/2,"Portland Street","砵 蘭 街","320-244","");

  const parts=[window.langhamPlaceShops(kit,S),window.langhamPlaceAtrium(kit,S),window.langhamPlaceLobby(kit,S)];
  nightSigns.push(...window.langhamPlaceEntrance(kit,S));
  window.langhamPlaceStreet(kit,S);
  window.langhamPlacePlanting(kit,S);

  return {
    setNight(isNight){
      for(const s of nightSigns) s.mat.emissiveIntensity=isNight?s.night??1.15:s.day??0.35;
      for(const p of parts) p.setNight(isNight);
    }
  };
};
