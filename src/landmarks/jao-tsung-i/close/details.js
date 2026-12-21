// Close exterior ("mapExterior") and single-model viewer share identical Blender 5.2.6 LTS
// heritage sculptures, metre-scale GLSL masonry/tile/water shaders, and verified permanent signage.
window.jaoTsungIDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,body,base,roof,ground}=kit;
  const {
    redBrick,whitePlaster,plasterShade,graniteWall,graniteLight,concreteMat,
    darkMetal,greenWood,louverWhite,paleTile,charcoalTile,ridgeCream,ridgeDark,
    herringPave,slateDark,pondWater,asphaltMat,lawnMat,hillGrass,earthSlope,
    warmWood,bronzeMat,ochreBoulder,lotusLeaf,lotusPink,glassMat,warmGlow,
    Y,blocks
  }=ctx;

  // Instantiate all 7 reproducible Blender 5.2.6 LTS mesh factories (ZERO distant leakage!)
  const archVentGeo=window.jtiaArchVent(T);
  const archWinGeo=window.jtiaArchWindow(T);
  const postGeo=window.jtiaVerandaPost(T);
  const statueGeo=window.jtiaBronzeStatue(T);
  const boulderGeo=window.jtiaBoulder(T);
  const lotusGeo=window.jtiaLotus(T);
  const incinGeo=window.jtiaIncinerator(T);

  const brushedBronze=metal(0xb08b5c,.44);
  const stainless=metal(0xd2d7db,.52);
  const charcoalSign=mat(0x303336,.78,.08);
  const kioskGrey=mat(0x9a9c99,.68,.12);
  const castIron=mat(0x1f2426,.46,.38);
  const hydrantRed=mat(0xa82420,.40,.18);
  const postYellow=mat(0xe0ad24,.52,.06);
  const kmbBeige=mat(0xc8be96,.56,.08);
  const brickArchMat=mat(0x964734,.88,.02);
  const lotusPotMat=mat(0x2d4e8a,.52,.08);

  // Metre-scale procedural GLSL surface finishes (identical in mapExterior & viewer)
  const noise=`float hkNoise(vec2 p);
  float jtGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;

  // 1. Authentic English-bond heritage red brickwork with screen-space fwidth() anti-aliasing
  //    (zero moiré stripes at medium distance; warm weathered mortar & tonal brick variation!)
  for(const m of [redBrick,brickArchMat]){
    hk.shader(m,"jt-redbrick",`
      vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 p=n.y>.7?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
      float row=floor(p.y/0.075);
      float isHeader=mod(row,2.0);
      float bw=mix(0.225,0.112,isHeader);
      vec2 q=vec2(p.x/bw+isHeader*0.5,p.y/0.075);
      vec2 fw=max(fwidth(q),vec2(0.002));
      vec2 d=min(fract(q),1.0-fract(q));
      float jX=1.0-smoothstep(0.0,fw.x+0.055,d.x);
      float jY=1.0-smoothstep(0.0,fw.y+0.11,d.y);
      float fadeX=clamp(0.30/(fw.x+0.30),0.0,1.0);
      float fadeY=clamp(0.30/(fw.y+0.30),0.0,1.0);
      float joint=max(jX*fadeX,jY*fadeY);
      float varTone=hkNoise(floor(q)+row*1.7);
      float fineGrain=jtGrain(p*18.0)*0.10+jtGrain(p*4.5)*0.08;
      vec3 mortar=outgoingLight*vec3(0.76,0.78,0.80)+vec3(0.05,0.045,0.04);
      vec3 aged=outgoingLight*(0.84+0.30*varTone+fineGrain);
      float damp=exp(-max(hkPos.y-2.0,0.0)*0.9)*0.09;
      outgoingLight=mix(aged,mortar,joint*0.52)*(1.0-damp);
    `,{},noise);
  }

  // 2. Cream-white painted brickwork & lime render (Middle & Upper Zones)
  for(const m of [whitePlaster,plasterShade]){
    hk.shader(m,"jt-plaster",`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float course=sin(q.y*82.0)*0.018;
      float grit=jtGrain(q*34.0)*0.075+jtGrain(q*9.0)*0.05;
      float rain=jtGrain(vec2(q.x*3.6,q.y*0.45))*0.04;
      outgoingLight*=0.99+course+grit+rain;
    `,{},noise);
  }

  // 3. Traditional Chinese pan-and-roll pitched roof tile flutes (pale buff Lower + charcoal Middle/Upper)
  for(const [m,key,amp] of [[paleTile,"jt-paletile",0.11],[charcoalTile,"jt-darktile",0.15]]){
    hk.shader(m,key,`
      vec2 q=hkPos.xz;
      float rib=sin((q.x*0.92+q.y*0.38)*28.0)*0.5+sin((q.x*0.38-q.y*0.92)*28.0)*0.5;
      float mott=jtGrain(q*2.6)*0.16+jtGrain(q*11.0)*0.09;
      outgoingLight*=0.96+rib*${amp.toFixed(3)}+mott;
    `,{},noise);
  }

  // 4. Mossy rough-dressed granite rubble retaining walls (key_09, key_14, key_18)
  hk.shader(graniteWall,"jt-rubble",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    vec2 b=vec2(q.x/0.52,q.y/0.30);
    b.x+=mod(floor(b.y),2.0)*0.45;
    vec2 f=fract(b);
    float seam=step(0.055,f.x)*step(0.08,f.y);
    float stone=0.78+0.32*hkNoise(floor(b))+jtGrain(q*22.0)*0.14;
    float moss=smoothstep(0.18,0.48,jtGrain(q*1.8+vec2(3.1,7.4)));
    vec3 col=outgoingLight*(0.55+0.45*seam)*stone;
    outgoingLight=mix(col,col*vec3(0.70,0.88,0.58),moss*0.42);
  `,{},noise);

  // 5. Lower Zone dark grey herringbone brick courtyard paving (key_07, key_11)
  hk.shader(herringPave,"jt-herring",`
    vec2 q=hkPos.xz*4.2;
    vec2 f=fract(q);
    float pat=step(0.06,f.x)*step(0.06,f.y);
    float zig=sin((q.x+q.y)*6.283)*0.035;
    float v=jtGrain(floor(q))*0.14+jtGrain(q*6.0)*0.06;
    outgoingLight*=(0.88+0.12*pat)+zig+v;
  `,{},noise);

  // 6. Lotus Reflecting Pond ("天光雲影") tranquil mirror ripples
  hk.shader(pondWater,"jt-water",`
    vec2 q=hkPos.xz;
    float rip=sin(q.x*11.0+q.y*7.0)*0.04+sin(q.x*19.0-q.y*14.0)*0.025;
    float skyGlow=0.14+0.12*smoothstep(-0.3,0.4,jtGrain(q*1.4));
    outgoingLight=mix(outgoingLight*(0.92+rip),vec3(0.42,0.52,0.56),skyGlow);
  `,{},noise);

  // 7. Natural hillside turf, weathered boulders & asphalt
  for(const [m,key] of [[lawnMat,"jt-lawn"],[hillGrass,"jt-hill"],[earthSlope,"jt-earth"]]){
    hk.shader(m,key,`
      vec2 q=hkPos.xz;
      float p1=jtGrain(q*0.28)*0.16+jtGrain(q*2.2)*0.10;
      float p2=jtGrain(q*16.0)*0.07;
      outgoingLight*=0.98+p1+p2;
    `,{},noise);
  }
  hk.shader(ochreBoulder,"jt-boulder",`
    vec2 q=vec2(hkPos.x*2.4+hkPos.z*1.8,hkPos.y*2.8);
    float strat=sin(q.y*11.0+jtGrain(q*2.5)*4.0)*0.10;
    float grit=jtGrain(q*34.0)*0.18;
    outgoingLight*=0.96+strat+grit;
  `,{},noise);

  // Canvas-painted permanent heritage sign helper
  function signPlate(parent,x,y,z,rotY,w,h,paint,rough=.46,metalness=.18,dep=0.04,rotX=0){
    const tex=hk.canvas(512,Math.max(128,Math.round(512*h/w)),paint);
    const m=new T.MeshStandardMaterial({map:tex,roughness:rough,metalness});
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,dep),m);
    mesh.position.set(x,y,z);
    mesh.rotation.order="YXZ";
    mesh.rotation.y=rotY;
    mesh.rotation.x=rotX;
    mesh.castShadow=mesh.receiveShadow=true;
    parent.add(mesh);
    return mesh;
  }

  // ---- Blender Geometry Placement Helpers (identical in mapExterior & viewer!) ----
  function addArchVent(parent,material,x,y,z,rotY,scale=1.0){
    emit(parent,material,archVentGeo,x,y,z,scale,scale,scale,rotY);
  }
  function addArchWindow(parent,x,y,z,rotY,scaleW=1.0,scaleH=1.0){
    emit(parent,brickArchMat,archWinGeo,x,y,z,scaleW,scaleH,1.0,rotY);
  }
  function addVerandaPost(parent,x,y,z,rotY,h=2.86){
    emit(parent,castIron,postGeo,x,y,z,1.0,h/2.86,1.0,rotY);
  }
  function addBoulder(parent,x,y,z,sx,sy,sz,rotY){
    emit(parent,ochreBoulder,boulderGeo,x,y,z,sx,sy,sz,rotY);
  }
  function addLotus(parent,x,y,z,sc,rotY,withBloom=true){
    emit(parent,lotusLeaf,lotusGeo,x,y,z,sc,sc,sc,rotY);
    if(withBloom){
      // Delicate blush-pink lotus blossom petals crowning the sculpted lotus stem center
      const fx=x+0.01*sc*Math.cos(rotY),fz=z-0.01*sc*Math.sin(rotY);
      box(parent,lotusPink,fx,y+0.57*sc,fz,0.17*sc,0.11*sc,0.17*sc,rotY+0.4);
      box(parent,louverWhite,fx,y+0.60*sc,fz,0.09*sc,0.09*sc,0.09*sc,rotY+1.1);
    }
  }

  // ---- Courtyards, Sculptures, Permanent Heritage Signage & Campus Landmarks ----
  function addCampusDetails(){
    const yL=Y.lower,yM=Y.middle,yU=Y.upper;

    // 1. Bronze Standing Statue of Professor Jao Tsung-I (饒宗頤教授銅像, key_03, key_11, key_14)
    //    Mounted on dark granite plinth at SE Lower Zone courtyard facing NW toward Lotus Pond!
    const stX=19.2,stZ=31.8;
    box(base,slateDark,stX,yL+0.26,stZ,0.88,0.52,0.84,-pi/2);
    box(base,graniteLight,stX,yL+0.535,stZ,0.92,0.04,0.88,-pi/2);
    emit(base,bronzeMat,statueGeo,stX,yL+0.555,stZ,1.02,1.02,1.02,-pi/2);

    // 2. Three Sculptural Ochre Garden Boulders ("天光雲影三石", key_07, key_11, key_14)
    addBoulder(ground,11.6,yL,31.7, 1.05,0.92,0.98, 0.35);
    addBoulder(ground,13.1,yL,32.6, 0.62,0.58,0.64, 1.85);
    addBoulder(ground,11.2,yL,29.1, 0.70,0.60,0.68, -0.75);

    // 3. Sculpted Lotus Clusters & Reeds inside Lower Zone Lotus Reflecting Pond (天光雲影)
    const pondX=6.2,pondZ=31.4;
    const lotusSpecs=[
      [pondX-1.65,pondZ-0.38,0.92,0.2,true],
      [pondX-0.65,pondZ+0.35,0.82,1.7,true],
      [pondX+0.42,pondZ-0.28,0.96,2.8,true],
      [pondX+1.52,pondZ+0.22,0.86,4.1,true],
      [pondX-1.15,pondZ+0.42,0.68,5.0,false],
      [pondX+0.95,pondZ-0.46,0.72,0.9,false],
    ];
    for(const [lx,lz,sc,rot,bl] of lotusSpecs) addLotus(ground,lx,yL+0.31,lz,sc,rot,bl);
    // Slender aquatic reed tufts at the pond corners (key_04, key_14)
    for(const [rx,rz] of [[pondX-2.0,pondZ-0.6],[pondX+2.05,pondZ+0.55],[pondX-1.95,pondZ+0.52]]){
      for(let k=0;k<7;k++){
        const a=k*0.92,h=0.55+0.28*(k%3);
        beam(ground,lotusLeaf,[rx+Math.cos(a)*0.08,yL+0.28,rz+Math.sin(a)*0.08],
          [rx+Math.cos(a)*0.24,yL+0.28+h,rz+Math.sin(a)*0.24],0.022);
      }
    }

    // 4. Sculpted Lotus Basins & Lush Potted Foliage lining Middle Zone Skylight Atrium (中庭, key_12!)
    const atr=blocks.atrium;
    const ca=Math.cos(atr.rot),sa=Math.sin(atr.rot);
    const atrPt=(u,t)=>[atr.x+u*ca+t*sa,atr.z-u*sa+t*ca];
    for(let i=-3;i<=3;i++){
      const [px,pz]=atrPt(i*2.45,(i%2===0?-0.85:0.85));
      tube(ground,lotusPotMat,px,yM+0.28,pz,0.48,0.56,0.54,14);
      addLotus(ground,px,yM+0.54,pz,1.05,i*1.15,true);
      // Flanking terracotta shrub pots for lush garden atmosphere (key_12)
      const [qx,qz]=atrPt(i*2.45+0.9,(i%2===0?1.15:-1.15));
      tube(ground,redBrick,qx,yM+0.20,qz,0.28,0.40,0.32,10);
      addLotus(ground,qx,yM+0.38,qz,0.68,i*2.1+0.6,false);
    }

    // 5. Historic Red-Brick Old Incinerator Chimney & Furnace (古焚化爐, key_20 & LandsD INC!)
    //    Located NE of Block L along the upper garden footpath (+ second INC NW of Block E)
    emit(body,redBrick,incinGeo,39.5,yM+0.6,-65.5,1.0,1.0,1.0,-0.42);
    emit(body,redBrick,incinGeo,-82.5,yU-0.8,-22.5,0.92,0.92,0.92,0.85);

    // 6. Courtyard Timber Table & Benches beside Lotus Pond & Heritage Hall Veranda (key_04, key_14)
    box(ground,warmWood,15.6,yL+0.68,32.2,1.15,0.08,0.92,0.12);
    for(const [sx,sz] of [[-0.42,-0.32],[0.42,-0.32],[-0.42,0.32],[0.42,0.32]])
      box(ground,warmWood,15.6+sx,yL+0.34,32.2+sz,0.09,0.68,0.09,0.12);
    for(const [bx,bz] of [[14.8,32.2],[16.4,32.2],[15.6,31.3],[15.6,33.1]])
      box(ground,warmWood,bx,yL+0.42,bz,0.36,0.42,0.36,0.2);
    // Wooden visitor benches tucked under Heritage Hall veranda (key_04, key_14)
    for(let k=0;k<4;k++){
      const bx=2.4+k*4.2;
      box(ground,warmWood,bx,yL+0.44,28.5,1.45,0.06,0.36);
      box(ground,warmWood,bx-0.55,yL+0.22,28.5,0.07,0.44,0.30);
      box(ground,warmWood,bx+0.55,yL+0.22,28.5,0.07,0.44,0.30);
    }

    // 7. Courtyard Black Cylindrical Bollard Lights (key_10) & Directional Signpost (key_11)
    for(const [lx,lz] of [[-11.8,33.5],[24.6,33.6],[24.6,39.8],[19.5,29.6],[1.2,29.6]]){
      tube(base,castIron,lx,yL+0.44,lz,0.085,0.88,0.085,12);
      tube(base,warmGlow,lx,yL+0.80,lz,0.088,0.16,0.088,12);
    }
    // Brown wooden directional signpost at SE courtyard (key_11)
    box(base,warmWood,17.8,yL+1.15,30.2,0.09,2.30,0.09);
    box(base,warmWood,17.8,yL+2.05,30.2,0.72,0.15,0.05,0.25);
    box(base,warmWood,17.8,yL+1.84,30.2,0.66,0.15,0.05,-0.55);

    // =========================================================================
    // PERMANENT CAMPUS & HERITAGE SIGNAGE (100% verified from real photos!)
    // =========================================================================

    // A. NW Main Entrance Monolith Sign Wall (key_02: charcoal plinth + brushed bronze top plaque
    //    "饒宗頤文化館 / Jao Tsung-I Academy" + "青山道 800 號")
    const mX=-17.2,mZ=45.6;
    box(base,charcoalSign,mX,1.72,mZ,2.45,3.44,0.52,0.08);
    // Low white decorative lattice planter at foot of sign wall (key_02!)
    box(base,charcoalSign,mX,0.36,mZ+0.44,1.95,0.72,0.44,0.08);
    box(base,louverWhite,mX,0.68,mZ+0.67,1.90,0.14,0.04,0.08);
    signPlate(base,mX+0.02,3.04,mZ+0.28,0.08,2.52,0.92,(c,w,h)=>{
      const g=c.createLinearGradient(0,0,w,h);
      g.addColorStop(0,"#8d7254");g.addColorStop(0.5,"#aa8d6b");g.addColorStop(1,"#7c6246");
      c.fillStyle=g;c.fillRect(0,0,w,h);
      c.strokeStyle="#c7ad87";c.lineWidth=4;c.strokeRect(6,6,w-12,h-12);
      c.fillStyle="#f7e3b2";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 66px 'Noto Serif TC','Songti TC',serif";
      c.fillText("饒宗頤文化館",w/2,h*0.36);
      c.font="600 34px Georgia,serif";
      c.fillText("Jao Tsung-I Academy",w/2,h*0.69);
      c.fillStyle="#e2cfa0";c.font="600 20px sans-serif";
      c.fillText("青山道 800 號 · 800 Castle Peak Road",w/2,h*0.89);
    },.38,.42);

    // B. Official Grey Campus Guide Map Kiosk inside NW Entrance (key_08)
    box(base,kioskGrey,-12.6,yL+1.05,36.8,1.18,2.10,0.14,-0.25);
    signPlate(base,-12.56,yL+1.06,36.88,-0.25,1.08,1.96,(c,w,h)=>{
      c.fillStyle="#9b9d9a";c.fillRect(0,0,w,h);
      c.fillStyle="#8a8c89";c.fillRect(0,0,w*0.26,h);
      c.fillStyle="#ffffff";c.textAlign="center";
      c.font="bold 44px 'Noto Serif TC',serif";c.fillText("饒宗頤文化館",w*0.63,h*0.11);
      c.font="600 26px Georgia,serif";c.fillText("Jao Tsung-I Academy",w*0.63,h*0.16);
      // Stylized green-and-ochre 3-zone campus map graphic (matching key_08)
      c.fillStyle="#6ca238";c.fillRect(w*0.32,h*0.20,w*0.62,h*0.17);
      c.fillStyle="#e59a4a";
      for(let i=0;i<5;i++) c.fillRect(w*(0.36+i*0.045),h*0.24,w*0.03,h*0.08);
      for(let i=0;i<5;i++) c.fillRect(w*(0.62+i*0.05),h*0.25,w*0.035,h*0.07);
      c.fillStyle="#f4f3ef";c.fillRect(w*0.32,h*0.39,w*0.62,h*0.17);
      c.fillStyle="#c97d42";c.fillRect(w*0.42,h*0.44,w*0.32,h*0.06);
      c.fillStyle="#24282b";c.textAlign="left";c.font="bold 22px sans-serif";
      c.fillText("下區 Low Zone",w*0.32,h*0.62);
      c.font="18px sans-serif";
      c.fillText("1 藝術館 The Gallery",w*0.32,h*0.68);
      c.fillText("2 保育館 Heritage Hall",w*0.32,h*0.73);
      c.fillText("3 天光雲影 Water Pond",w*0.32,h*0.78);
      c.fillText("4 舊更亭 Old Guard Room",w*0.32,h*0.83);
      // Subtle lotus emblem on left panel (key_08)
      c.strokeStyle="#777b78";c.lineWidth=4;
      c.beginPath();c.arc(w*0.13,h*0.68,w*0.07,0,Math.PI*2);c.stroke();
      c.beginPath();c.moveTo(w*0.13,h*0.75);c.lineTo(w*0.13,h*0.95);c.stroke();
    },.55,.08,0.02);

    // C. Art Gallery SE Gable Plaques ("藝術館 The Gallery" C_03 + Heritage Scheme Stainless Plaque C_01)
    signPlate(base,23.84,yL+2.18,36.85,pi/2,0.58,0.42,(c,w,h)=>{
      c.fillStyle="#524136";c.fillRect(0,0,w,h);
      c.strokeStyle="#8b7462";c.lineWidth=8;c.strokeRect(8,8,w-16,h-16);
      c.fillStyle="#e6d6bc";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 104px 'Noto Serif TC',serif";c.fillText("藝術館",w/2,h*0.40);
      c.font="600 50px Georgia,serif";c.fillText("The Gallery",w/2,h*0.76);
    },.45,.28,0.03);
    signPlate(base,23.84,yL+1.75,39.25,pi/2,0.68,0.48,(c,w,h)=>{
      c.fillStyle="#cfd5d9";c.fillRect(0,0,w,h);
      c.strokeStyle="#8e969c";c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);
      c.fillStyle="#a82a2a";c.beginPath();c.arc(w/2,h*0.20,26,0,Math.PI*2);c.fill();
      c.fillStyle="#24292e";c.textAlign="center";
      c.font="bold 44px sans-serif";c.fillText("活化歷史建築伙伴計劃",w/2,h*0.48);
      c.font="bold 50px 'Noto Serif TC',serif";c.fillText("饒宗頤文化館",w/2,h*0.72);
      c.font="600 26px sans-serif";c.fillText("Jao Tsung-I Academy",w/2,h*0.88);
    },.35,.55,0.025);

    // D. Heritage Hall Courtyard Plaque ("保育館 Heritage Hall", C_50)
    signPlate(base,14.8,yL+1.82,27.32,0,0.62,0.44,(c,w,h)=>{
      c.fillStyle="#8a8278";c.fillRect(0,0,w,h);
      c.strokeStyle="#5c564f";c.lineWidth=8;c.strokeRect(6,6,w-12,h-12);
      c.fillStyle="#242220";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 104px 'Noto Serif TC',serif";c.fillText("保育館",w/2,h*0.40);
      c.font="600 46px Georgia,serif";c.fillText("Heritage Hall",w/2,h*0.76);
    },.45,.22,0.025);

    // E. Middle Zone Vertical Block Directory Totems (key_16: "BLOCK J / J / 文化講堂" etc.)
    const totems=[
      ["F","展覽館","Exhibition Halls", blocks.F],
      ["G","博雅堂","Resource Centre", blocks.G],
      ["H","悅滿軒","Restaurant", blocks.H],
      ["I","演藝廳","Theatre", blocks.I],
      ["J","修學精舍","Lecture Hall", blocks.J],
      ["K","藝術工房","Workshops", blocks.K],
    ];
    for(const [letter,zh,en,blk] of totems){
      const cb=Math.cos(blk.rot),sb=Math.sin(blk.rot);
      // Place totem neatly beside the west gable staircase foot on the Middle Zone promenade!
      const tx=blk.x-(blk.L/2+2.3)*cb-(blk.W/2-1.2)*sb;
      const tz=blk.z+(blk.L/2+2.3)*sb-(blk.W/2-1.2)*cb;
      box(base,charcoalSign,tx,yM+0.96,tz,0.46,1.92,0.22,blk.rot-pi/2);
      signPlate(base,tx-0.12*cb,yM+1.06,tz+0.12*sb,blk.rot-pi/2,0.44,1.62,(c,w,h)=>{
        c.fillStyle="#323538";c.fillRect(0,0,w,h);
        c.fillStyle="#4c8c42";c.fillRect(14,18,w-28,h*0.30);
        c.fillStyle="#ffffff";c.textAlign="center";
        c.font="bold 46px sans-serif";c.fillText("BLOCK",w/2,h*0.10);
        c.font="bold 190px sans-serif";c.fillText(letter,w/2,h*0.27);
        c.fillStyle="#e8eaec";c.font="bold 62px 'Noto Serif TC',serif";c.fillText(zh,w/2,h*0.50);
        c.font="600 34px sans-serif";c.fillText(en,w/2,h*0.62);
        c.fillStyle="#9da3a8";c.font="28px sans-serif";c.fillText("饒宗頤文化館",w/2,h*0.86);
      },.48,.12,0.02);
    }

    // F. Skylight Atrium Restaurant Plaque ("銀杏館" on Block H facing atrium, key_12!)
    const [hx,hz]=atrPt(5.2,-4.75);
    signPlate(base,hx,yM+2.58,hz,atr.rot,1.08,0.34,(c,w,h)=>{
      c.fillStyle="#d8d4ca";c.fillRect(0,0,w,h);
      c.strokeStyle="#777166";c.lineWidth=8;c.strokeRect(6,6,w-12,h-12);
      c.fillStyle="#3a332a";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 96px 'Noto Serif TC',serif";c.fillText("銀 杏 館",w/2,h*0.52);
    },.55,.08,0.03);

    // G. Upper Zone Heritage Lodge Permanent Signage ("翠雅山房 HERITAGE LODGE", jtia_map_2019 & hl_hero2)
    //    Angled toward Upper Zone arrival plaza & SW view so lettering reads crisply!
    const bc=blocks.C;
    const cc=Math.cos(bc.rot),sc=Math.sin(bc.rot);
    const hlX=bc.x+(bc.L/2+5.8)*cc-1.5*sc,hlZ=bc.z-(bc.L/2+5.8)*sc-1.5*cc;
    const hlRot=0.38;
    box(base,charcoalSign,hlX,yU+1.18,hlZ,2.50,2.36,0.34,hlRot);
    signPlate(base,hlX+Math.sin(hlRot)*0.19,yU+1.54,hlZ+Math.cos(hlRot)*0.19,hlRot,2.38,1.24,(c,w,h)=>{
      c.fillStyle="#2c332d";c.fillRect(0,0,w,h);
      c.strokeStyle="#c9b489";c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);
      c.fillStyle="#f3e6c8";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 78px 'Noto Serif TC',serif";c.fillText("翠 雅 山 房",w/2,h*0.40);
      c.font="600 38px Georgia,serif";c.fillText("HERITAGE LODGE",w/2,h*0.76);
    },.44,.22,0.03);
    // Block A-E letter plaques on Upper Zone south gables (clear of external stair!)
    for(const [lbl,sub,blk] of [["A","琴",blocks.A],["B","棋",blocks.B],["C","詩",blocks.C],["D","書",blocks.D],["E","畫",blocks.E]]){
      const c1=Math.cos(blk.rot),s1=Math.sin(blk.rot);
      const sx=blk.x+(blk.L/2+0.06)*c1-3.3*s1,sz=blk.z-(blk.L/2+0.06)*s1-3.3*c1;
      signPlate(base,sx,yU+2.35,sz,blk.rot+pi/2,0.68,0.68,(c,w,h)=>{
        c.fillStyle="#2f3a32";c.fillRect(0,0,w,h);
        c.strokeStyle="#cbb88c";c.lineWidth=10;c.strokeRect(10,10,w-20,h-20);
        c.fillStyle="#f5ead0";c.textAlign="center";c.textBaseline="middle";
        c.font="bold 150px Georgia,serif";c.fillText(lbl,w/2,h*0.38);
        c.font="bold 120px 'Noto Serif TC',serif";c.fillText(sub,w/2,h*0.76);
      },.46,.14,0.03);
    }

    // H. Castle Peak Road Verified Street Furniture (key_00, key_01, key_06, key_13!)
    // 1. Yellow HK Transport Dept directional sign on opposite sidewalk edge (never in road lane!)
    tube(ground,stainless,-6.5,1.55,61.6,0.045,3.10,0.045,10);
    signPlate(ground,-6.5,2.45,61.52,0,1.72,0.66,(c,w,h)=>{
      c.fillStyle="#e8b622";c.fillRect(0,0,w,h);
      c.strokeStyle="#1d1d1d";c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);
      c.fillStyle="#181818";c.textAlign="left";c.textBaseline="middle";
      c.font="bold 48px sans-serif";c.fillText("Jao Tsung-I Academy",26,h*0.32);
      c.font="bold 64px 'Noto Sans TC',sans-serif";c.fillText("饒宗頤文化館",26,h*0.72);
    },.45,.12,0.03);

    // 2. Historic Retaining Wall Plaque "LAI CHI KOK HOSPITAL / 荔枝角醫院" mounted flush on SE concrete retaining wall (key_01!)
    signPlate(ground,34.6,1.38,46.37,0,1.45,0.68,(c,w,h)=>{
      c.fillStyle="#b8d0dc";c.fillRect(0,0,w,h);
      c.strokeStyle="#5f7480";c.lineWidth=12;c.strokeRect(6,6,w-12,h-12);
      c.fillStyle="#f5fbff";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 44px sans-serif";c.fillText("LAI CHI KOK HOSPITAL",w/2,h*0.34);
      c.font="bold 68px 'Noto Serif TC',serif";c.fillText("荔枝角醫院",w/2,h*0.72);
    },.52,.14,0.04);

    // 3. Red HK Fire Hydrant along Castle Peak Road drop-off curb (key_06, key_01)
    tube(ground,hydrantRed,20.5,0.42,49.4,0.11,0.84,0.10,12);
    tube(ground,hydrantRed,20.5,0.86,49.4,0.13,0.12,0.07,12);
    box(ground,hydrantRed,20.5,0.58,49.4,0.34,0.11,0.11);

    // 4. KMB Bus Stop Shelter ("饒宗頤文化館 / JAO TSUNG-I ACADEMY", key_00) squarely on south pedestrian sidewalk (z = 61.95, clear of road!)
    const bsX=46.5,bsZ=62.15;
    for(let k=0;k<4;k++) box(ground,stainless,bsX-3.0+k*2.0,1.42,bsZ,0.14,2.76,0.14);
    box(ground,kmbBeige,bsX,2.76,bsZ-0.38,6.6,0.18,1.55);
    signPlate(ground,bsX,2.76,bsZ-1.17,pi,6.4,0.64,(c,w,h)=>{
      c.fillStyle="#cfc49b";c.fillRect(0,0,w,h);
      c.strokeStyle="#3f3b32";c.lineWidth=4;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#22201d";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 26px sans-serif";c.fillText("31B  32  35A  36B   |   饒宗頤文化館  JAO TSUNG-I ACADEMY",w/2,h*0.54);
    },.48,.10,0.03);
    signPlate(ground,bsX,2.76,bsZ+0.41,0,6.4,0.64,(c,w,h)=>{
      c.fillStyle="#cfc49b";c.fillRect(0,0,w,h);
      c.strokeStyle="#3f3b32";c.lineWidth=4;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#22201d";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 26px sans-serif";c.fillText("31B  32  35A  36B   |   饒宗頤文化館  JAO TSUNG-I ACADEMY",w/2,h*0.54);
    },.48,.10,0.03);
  }

  return {addArchVent,addArchWindow,addVerandaPost,addBoulder,addLotus,addCampusDetails};
};
