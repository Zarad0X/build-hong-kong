// Close-up & viewer details + all 6 Blender 5.2.6 sculpted assets for Langham Place (朗豪坊).
// Loaded ONLY for "mapExterior" and single-building viewer (NEVER in distant "map").
// Identical geometry & instance counts in mapExterior and viewer.
window.langhamPlaceDetails=(kit,S)=>{
  const {T,hk,body,base,roof,ground,mat,metal,box,tube,beam,oval}=kit;
  const {
    OT,CD,BRIDGES,
    officeGlass,officeColumn,darkMetal,crownMetal,bronzeTrim,
    brazilGranite,graniteAccent,mallVaultMat,cordisWhite,cordisSilver,
    cordisPanelMat,cordisTravertine,bronzeSculpt,goldMonogram,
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
    crownMesh.position.set(OT.s0[0],OT.hS0,OT.s0[1]);
    roof.add(crownMesh);
  }
  // Night-only golden horizontal neon louver rings tucked behind Blender flush-radius crown louvers
  for(let k=0;k<9;k++){
    const yy=OT.hS0+0.9+k*1.12;
    const ringGeo=new T.TorusGeometry(OT.rMain-0.06,0.08,8,36);
    ringGeo.rotateX(Math.PI/2);
    const rm=new T.Mesh(ringGeo,crownRimGlow);
    rm.position.set(OT.s0[0],yy,OT.s0[1]);
    roof.add(rm);
  }

  // (B) lpHappyMan x 1: Larry Bell's ~12.8 m asymmetrical bronze sculpture 'Happy Man' + 3 visible dark pebble benches (02.jpg, 19.jpg, 20.jpg, 21.jpg!)
  if(window.lpHappyMan){
    const hm=new T.Mesh(window.lpHappyMan(T),bronzeSculpt);
    hm.position.set(-40.20,0.0,78.60);
    hm.rotation.y=-Math.PI/4+0.10;
    base.add(hm);
    hk.contact(ground,-40.20,0.03,78.60,8.2,5.2,0.56);
  }
  // 3 smooth glossy dark charcoal-basalt pebble benches right beside Happy Man's left foot in FULL VIEW of argyle camera (02.jpg!)
  const pebbleMat=mat(0x202226,.22,.22);
  hk.satin(pebbleMat,0.28);
  for(const [bx,bz,rx,ry,rz,ang] of [
    [-42.7,76.0,0.68,0.40,0.54,0.4],
    [-43.5,77.6,0.64,0.38,0.50,-0.4],
    [-41.9,77.9,0.58,0.36,0.46,0.8]
  ]){
    oval(ground,pebbleMat,bx,ry*0.76,bz,rx,ry,rz,ang);
    hk.contact(ground,bx,0.025,bz,rx*2.3,rz*2.3,0.46);
  }

  // Argyle St recessed entrance dark mullions, 12 glowing warm porch downlights & left shimmering crystal-rod curtain (19.jpg, 21.jpg!)
  for(const u of [-7.5,-3.9,3.9,7.5]){
    const ex=-31.8+u*0.7071, ez=72.0+u*0.7071;
    box(base,darkMetal,ex,11.6,ez,0.14,8.8,0.32,-Math.PI/4);
  }
  // 12 crisp glowing warm circular recessed porch ceiling downlights (21.jpg top!)
  for(const u of [-5.2,-2.6,0.0,2.6,5.2]){
    for(const depth of [0.2,2.6]){
      const lx=-35.8+u*0.7071+depth*0.7071, lz=76.0+u*0.7071-depth*0.7071;
      tube(base,uplightGlow,lx,15.62,lz,0.26,0.06,0.26,10);
    }
  }
  for(const u of [-2.4,0.0,2.4]){
    const px=-33.2+u*0.7071, pz=73.4+u*0.7071;
    tube(base,uplightGlow,px,4.28,pz,0.22,0.06,0.22,10);
  }
  // Left flagship shimmering vertical silver-champagne metallic crystal-rod curtain cornice (19.jpg, 21.jpg left!)
  const prismTex=hk.canvas(512,128,(c,W,H)=>{
    const r=hk.rng(200499);
    c.fillStyle="#2c2b2a"; c.fillRect(0,0,W,H);
    for(let x=0;x<W;x+=3){
      const k=Math.round(165+r()*90);
      c.fillStyle=`rgb(${k},${k-2},${k-6})`;
      c.fillRect(x,4+r()*18,2.2,H-8-r()*24);
    }
    c.fillStyle="#d8d6d0"; c.fillRect(0,0,W,4); c.fillRect(0,H-4,W,4);
  });
  const prismMat=new T.MeshStandardMaterial({color:0xffffff,map:prismTex,roughness:0.20,metalness:0.78});
  hk.satin(prismMat,0.52);
  box(base,prismMat,-40.0,5.80,70.3,6.9,2.25,1.15,-Math.PI/4);

  // (C) lpMallVault x 1: Sweeping barrel-vault silver roof canopy with screened louvered skylight bays
  if(window.lpMallVault){
    const vault=new T.Mesh(window.lpMallVault(T),mallVaultMat);
    vault.position.set(-23.50,66.8,-18.0);
    roof.add(vault);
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

  // (E) lpSkybridgeRib x 28 (14 slim white aluminum portal mullions per STAGGERED bridge! 16.jpg, 17.jpg!)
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

  // (F) lpMonogram x 1: Thick beveled faceted brushed champagne-gold 3D 'LP' emblem mounted proud of recessed Argyle glass!
  if(window.lpMonogram){
    const m1=new T.Mesh(window.lpMonogram(T),goldMonogram);
    m1.position.set(-32.25,12.25,72.45);
    m1.rotation.y=-Math.PI/4;
    m1.scale.set(1.14,1.14,1.35);
    base.add(m1);
  }

  // =========================================================================
  // 2. RICH GRAND ATRIUM INTERIOR (13.jpg, 10.jpg, 11.jpg):
  //    Dense white tubular 3D space-trusses, twin Expresscalators, warm Spiral mezzanines,
  //    canted sandstone LED media box & curved dark-blue Office Tower core descending into atrium!
  // =========================================================================
  const whiteSteel=metal(0xe4e8ec,.28);
  // (a) Dense white tubular 3D space-truss frames flanking BOTH Portland St (-X) & Shanghai St (+X) atrium walls (13.jpg!)
  for(const side of [-1,1]){
    const xOut=side<0?-36.4:-9.7, xIn=side<0?-33.6:-12.5;
    for(let iz=0;iz<7;iz++){
      const z=-3.5+iz*7.4;
      tube(body,whiteSteel,xOut,45.0,z,0.22,58.0,0.22,8);
      tube(body,whiteSteel,xIn,45.0,z,0.20,58.0,0.20,8);
      for(let jy=0;jy<7;jy++){
        const y0=17.0+jy*8.2, y1=y0+8.2;
        beam(body,whiteSteel,[xOut,y0,z],[xIn,y0,z],0.16,0.16);
        beam(body,whiteSteel,[xOut,y0,z],[xIn,y1,z],0.14,0.14);
        if(iz<6){
          beam(body,whiteSteel,[xOut,y0,z],[xOut,y0,z+7.4],0.16,0.16);
          beam(body,whiteSteel,[xIn,y0,z],[xIn,y0,z+7.4],0.15,0.15);
          beam(body,whiteSteel,[xOut,y0,z],[xOut,y1,z+7.4],0.13,0.13);
        }
      }
    }
  }
  // (b) Curved dark-blue reflective Office Tower core descending into North end of Grand Atrium (13.jpg top-center!)
  tube(body,officeGlass,-23.0,49.0,42.0,9.5,52.0,9.5,24);
  // (c) Iconic canted warm-sandstone LED media screen box projecting boldly into atrium (visible through Portland St glass! 13.jpg!)
  box(body,brazilGranite,-25.5,27.0,28.5,14.0,7.2,6.2,0.28);
  box(body,ledScreenMat,-26.8,27.2,25.2,10.2,4.6,0.24,0.28);
  // (d) Warm sandy-terracotta 'The Spiral' mezzanine decks, glowing golden strip lights & bold floor numbers (10.jpg, 11.jpg!)
  const spiralPlaster=mat(0xdabca4,.74,.04,{emissive:0x6e4a22,emissiveIntensity:0.28});
  hk.weathered(spiralPlaster,0.8,3.2);
  for(let fl=0;fl<6;fl++){
    const yy=20.0+fl*8.8;
    // South Spiral deck + warm honey-terracotta plaster parapet + glowing amber underside cove light + bright shopfront
    box(body,cordisTravertine,-23.0,yy,-2.5,23.6,0.55,10.2);
    box(body,spiralPlaster,-23.0,yy+0.95,2.45,23.6,1.45,0.38);
    box(body,uplightGlow,-23.0,yy-0.25,2.20,22.8,0.22,0.55);
    box(body,warmShopGlow,-23.0,yy+2.6,-6.8,21.5,3.8,0.24);
    // North upper mezzanine balconies + glowing commercial bays
    box(body,cordisTravertine,-23.0,yy,37.0,23.6,0.55,10.5);
    box(body,spiralPlaster,-23.0,yy+0.95,31.9,23.6,1.45,0.38);
    box(body,uplightGlow,-23.0,yy-0.25,32.2,22.8,0.22,0.55);
    box(body,warmShopGlow,-23.0,yy+2.6,41.6,21.5,3.8,0.24);
  }
  // Colored Spiral floor numerals (10 yellow, 11 blue, 12 grey + green ring accent, facing BOTH South AND Portland St -X! 10.jpg, 11.jpg!)
  const paintSpiralNums=(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle="#2fa058"; ctx.lineWidth=20;
    ctx.beginPath(); ctx.arc(W*0.36,H*0.52,H*0.38,0,Math.PI*2); ctx.stroke();
    ctx.font="800 134px 'Liberation Sans', sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillStyle="#f0cc28"; ctx.fillText("10",W*0.24,H*0.64);
    ctx.fillStyle="#32a4e8"; ctx.fillText("11",W*0.50,H*0.48);
    ctx.fillStyle="#dce0e4"; ctx.fillText("12",W*0.76,H*0.34);
  };
  signPlane(body,14.0,5.2,-23.0,49.0,2.65,0,paintSpiralNums,1024,384,0.55);
  signPlane(body,18.0,6.8,-14.3,46.0,16.0,-Math.PI/2,paintSpiralNums,1024,384,0.58);

  // (e) Beefy Twin Expresscalators (通天電梯, 13.jpg bottom-center) with dark treads, brushed steel sides & warm golden/cyan rails!
  for(const [x1,x2,yA,zA,yB,zB] of [
    [-26.2,-20.2,16.5,31.0,41.5,1.5],
    [-25.6,-20.8,42.0, 2.0,66.0,32.5]
  ]){
    for(const ox of [x1,x2]){
      beam(body,officeColumn,[ox,yA,zA],[ox,yB,zB],1.95,1.45);
      beam(body,darkMetal,[ox,yA+0.68,zA],[ox,yB+0.68,zB],1.35,0.22);
      beam(body,xpressLed,[ox-0.96,yA+0.92,zA],[ox-0.96,yB+0.92,zB],0.18,0.24);
      beam(body,xpressLed,[ox+0.96,yA+0.92,zA],[ox+0.96,yB+0.92,zB],0.18,0.24);
    }
  }

  // =========================================================================
  // 3. CURVED GUNMETAL SWAN-NECK REFLECTOR-HOOD UPLIGHT SCONCES ALONG CANTED SANDSTONE LIPS (15.jpg, 16.jpg!)
  // =========================================================================
  const gunmetalHood=metal(0x3a3f46,.36);
  for(let z=-6;z<=40;z+=2.0){
    // Portland St curved swan-neck J-arm bracket + wide scoop reflector hood (15.jpg!)
    beam(base,gunmetalHood,[-38.8,5.42,z],[-39.65,5.32,z],0.09,0.09);
    beam(base,gunmetalHood,[-39.65,5.32,z],[-40.35,5.78,z],0.09,0.09);
    beam(base,gunmetalHood,[-40.35,5.78,z],[-40.42,6.22,z],0.09,0.09);
    box(base,gunmetalHood,-40.32,6.28,z,0.46,0.14,0.58);
    box(base,uplightGlow,-40.28,6.36,z,0.34,0.08,0.42);
    // Shanghai St curved swan-neck J-arm bracket + wide scoop reflector hood (skip ONLY low north bridge z=19..25! 16.jpg!)
    if(z<19.0||z>25.0){
      beam(base,gunmetalHood,[-8.2,5.42,z],[-7.35,5.32,z],0.09,0.09);
      beam(base,gunmetalHood,[-7.35,5.32,z],[-6.65,5.78,z],0.09,0.09);
      beam(base,gunmetalHood,[-6.65,5.78,z],[-6.58,6.22,z],0.09,0.09);
      box(base,gunmetalHood,-6.68,6.28,z,0.46,0.14,0.58);
      box(base,uplightGlow,-6.72,6.36,z,0.34,0.08,0.42);
    }
  }
  for(let x=-24;x<=-8;x+=3.0){
    beam(base,gunmetalHood,[x,5.2,-92.3],[x,5.4,-92.95],0.09,0.09);
    beam(base,gunmetalHood,[x,5.4,-92.95],[x,6.0,-93.25],0.09,0.09);
    box(base,gunmetalHood,x,6.06,-93.22,0.44,0.14,0.38);
    box(base,uplightGlow,x,6.14,-93.20,0.32,0.08,0.26);
  }

  // =========================================================================
  // 4. VERIFIED PERMANENT ARCHITECTURAL SIGNAGE (REMOVED ALL FICTIONAL SIGNS!)
  // =========================================================================

  // 4A. Tightly aligned brushed champagne-silver 'LANGHAM / PLACE' directly under 3D LP monogram (19.jpg, 21.jpg!)
  nightSigns.push(signPlane(base,6.2,1.85,-32.25,8.65,72.45,-Math.PI/4,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillStyle="#14161a";
    ctx.font="700 116px 'Liberation Sans', sans-serif";
    ctx.fillText("LANGHAM",W/2+5,H*0.33+5,W*0.94);
    ctx.font="600 108px 'Liberation Sans', sans-serif";
    ctx.fillText("PLACE",W/2+5,H*0.74+5,W*0.72);
    ctx.fillStyle="#e2d8c2";
    ctx.font="700 116px 'Liberation Sans', sans-serif";
    ctx.fillText("LANGHAM",W/2,H*0.33,W*0.94);
    ctx.font="600 108px 'Liberation Sans', sans-serif";
    ctx.fillText("PLACE",W/2,H*0.74,W*0.72);
  },1024,320,0.40));

  // 4B. Crisp slender dark doorway fascia text proud of recessed doorway transom bar (21.jpg!)
  nightSigns.push(signPlane(base,7.6,0.44,-33.72,4.22,73.92,-Math.PI/4,(ctx,W,H)=>{
    ctx.fillStyle="#191b1f"; ctx.fillRect(0,0,W,H);
    ctx.fillStyle="#ece6d8"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="600 50px 'Noto Sans CJK TC', sans-serif";
    ctx.fillText("亞皆老街8號  朗豪坊",W*0.26,H*0.52,W*0.44);
    ctx.font="600 48px 'Liberation Sans', sans-serif";
    ctx.fillText("LANGHAM PLACE  8 Argyle St",W*0.73,H*0.52,W*0.48);
  },1280,104,0.42,true));

  // 4C. Warm champagne-bronze mall arcade fascia signage on BOTH Shanghai St (+X) AND Portland St (-X) (16.jpg, eye-near 124°/79°/34°!)
  const paintFascia=txt=>(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle="#fff6e6"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="600 84px 'Liberation Sans', sans-serif";
    ctx.fillText(txt,W/2,H*0.54,W*0.92);
  };
  for(const [sz,txt] of [[-36.0,"LANGHAM PLACE"],[-20.0,"LANGHAM BEAUTY"],[-4.0,"LANGHAM PLACE"],[12.0,"LANGHAM BEAUTY"],[28.0,"LANGHAM PLACE"]]){
    nightSigns.push(signPlane(base,6.4,0.56,-8.76,4.72,sz,Math.PI/2,paintFascia(txt),1024,128,0.62));
    nightSigns.push(signPlane(base,6.4,0.56,-37.74,4.72,sz,-Math.PI/2,paintFascia(txt),1024,128,0.62));
  }

  // 4D. Cordis, Hong Kong Signage (16.jpg, 17.jpg, 18.jpg, 22.jpg!)
  //     (1) Bold metallic rooftop 'CORDIS' signage on West (+X) & East (-X) V-strut halo rim (22.jpg!)
  for(const [sx,ry] of [[38.10,Math.PI/2],[19.35,-Math.PI/2]]){
    nightSigns.push(signPlane(roof,25.5,5.8,sx,CD.yTop+3.4,10.5,ry,(ctx,W,H)=>{
      ctx.clearRect(0,0,W,H);
      ctx.textAlign="center"; ctx.textBaseline="middle";
      ctx.fillStyle="#24292e"; ctx.font="700 236px 'Liberation Sans', serif";
      ctx.fillText("C O R D I S",W/2+7,H*0.54+7,W*0.94);
      ctx.fillStyle="#f0f4f8";
      ctx.fillText("C O R D I S",W/2,H*0.54,W*0.94);
    },1536,340,0.48));
  }
  //     (2) Bold dark brushed-metallic 3D 'CORDIS HOTEL' mounted DIRECTLY on BRIGHT champagne-silver panels BELOW dark upper louver (17.jpg!)
  nightSigns.push(signPlane(body,22.0,3.6,17.64,32.4,7.5,-Math.PI/2,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="700 182px 'Liberation Sans', serif";
    ctx.fillStyle="#181a1e"; ctx.fillText("CORDIS HOTEL",W/2+9,H*0.54+8,W*0.92);
    ctx.fillStyle="#4e545c"; ctx.fillText("CORDIS HOTEL",W/2+3,H*0.54+3,W*0.92);
    ctx.fillStyle="#eef0f2"; ctx.fillText("CORDIS HOTEL",W/2,H*0.54,W*0.92);
  },1536,280,0.22));

  //     (3) Authentic dark bronze-black plaque 'CORDIS / HONG KONG / 555 SHANGHAI STREET' on smooth warm travertine pier (16.jpg left!)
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

  //     (4) 4 Tall Alternating Charcoal-Black & Burnt-Orange Vertical 'CORDIS' Banners inside transparent glass lobby (18.jpg!)
  [-21.2,-27.0,-32.8,-38.6].forEach((bz,idx)=>{
    const isOrange=idx%2===1;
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

  //     (5) 5 Tall Metallic Flagpoles with Fluttering Flags on Cordis planted entrance canopy roof (08.jpg right, 18.jpg!)
  const flagSpecs=[
    [-21.5,0xe8ecee],[-25.8,0xc9222a],[-30.0,0xb81e24],[-34.2,0xd8a846],[-38.5,0xe6e8ea]
  ];
  for(const [fz,col] of flagSpecs){
    tube(base,officeColumn,19.4,20.4,fz,0.065,10.6,0.045,8);
    box(base,mat(col,.68,.04),19.4,24.8,fz+0.88,0.05,1.25,1.75);
  }

  // 4E. Authentic Hong Kong Hexagonal White Street Signs (19.jpg!)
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
  // 5. OFFICE TOWER SCATTERED NIGHT-LIT WINDOWS, GUARDRAILS (BROKEN AT CORDIS DROP-OFF!) & HK HYDRANT
  // =========================================================================
  const rng=hk.rng(200410);
  const litGeo=new T.BoxGeometry(3.4,1.55,0.18);
  const litMats=[], dObj=new T.Object3D();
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

  // Pedestrian guardrails along Argyle St & Shanghai St (BROKEN cleanly across Cordis drop-off Z = -44..-16! 16.jpg, 18.jpg!)
  for(let x=-44;x<=-8;x+=3.2) box(ground,darkMetal,x,0.55,88.6,0.06,1.1,0.06);
  box(ground,darkMetal,-26.0,1.02,88.6,36.5,0.07,0.07);
  box(ground,darkMetal,-26.0,0.48,88.6,36.5,0.05,0.05);
  // Site A (Mall side) continuous guardrail
  for(let z=-34;z<=44;z+=4.0) box(ground,darkMetal,-0.85,0.55,z,0.06,1.1,0.06);
  box(ground,darkMetal,-0.85,1.02,5.0,0.07,0.07,78.0);
  // Site B (Cordis side) guardrail ONLY north of hotel drop-off (Z = -12 .. +44, open drop-off at Z = -44..-16!)
  for(let z=-12;z<=44;z+=4.0) box(ground,darkMetal,16.45,0.55,z,0.06,1.1,0.06);
  box(ground,darkMetal,16.45,1.02,16.0,0.07,0.07,56.0);

  // Authentic Hong Kong red cast-iron fire hydrant on Cordis Shanghai St kerb (16.jpg!)
  const hydrantRed=mat(0xb82220,.38,.32);
  tube(ground,hydrantRed,16.65,0.42,-14.8,0.14,0.84,0.12,10);
  oval(ground,hydrantRed,16.65,0.88,-14.8,0.15,0.12,0.15);

  return {
    setNight(isNight){
      for(const s of nightSigns) s.mat.emissiveIntensity=isNight?1.15:0.35;
      litInst.visible=isNight;
    }
  };
};
