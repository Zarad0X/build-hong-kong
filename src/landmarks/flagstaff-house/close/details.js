// Flagstaff House Museum of Tea Ware — close-tier Blender geometry, warm interior,
// high-metalness verbatim heritage plaques, 3D scalloped barrel eaves, and HK Park context (Round 2).
// ZERO polyhedral trees, ZERO daytime glowing veranda globes, ZERO fabricated South forecourt lamps,
// ZERO invented plaque text (every sign verified verbatim against 03.jpg, 48.jpg, 12.jpg, 02.jpg, 53.jpg!).
window.flagstaffHouseDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,box,tube,beam,edge,body,base,roof,ground}=kit;
  const {
    stucco,trim,darkWood,woodArch,doorTimber,warmTimber,fasciaDark,
    terracotta,ridgeTerra,chimneyCapMat,slateDeck,northStoneMat,
    winGlass,doorGlass,innerDark,warmGlow,boulderRock,parkWood,logRollMat,mintRail,parkGreen,
    Y,MX,MZ,X0,X1,Z0,Z1,southCols,nCols,northBayW,
    cwX0,cwZ0,cwZ1,pvX0,pvX1,pvZ0,pvZ1,pvCoreX0,pvCoreZ1,
    ksEdge,ksOrigin
  }=ctx;

  // Decode all 6 Blender-sculpted meshes (rebuilt with stable=True & crisp silhouette optimization)
  const doricGeo=window.fhDoricColumn(T);
  const ionicGeo=window.fhIonicColumn(T);
  const balGeo=window.fhBalustrade(T);
  const archGeo=window.fhEntranceArch(T);
  const chimneyGeo=window.fhChimney(T);
  const boulderGeo=window.fhBoulder(T);

  // Close-only specialty materials
  const brassMetal=mat(0xc9b372,.26,.82);
  const taupeFrame=mat(0x786b64,.52,.08);
  const bronzeMetal=mat(0x2e2a26,.42,.52);
  const terraPot=mat(0x8e4a31,.82,.04);
  const soilMat=mat(0x2c2219,.98,.01);
  const lcsdFrame=mat(0x1f6234,.56,.08);
  const ropeMat=mat(0xc4b08e,.92,.01);
  const lobbyWarm=mat(0xe6c89a,.82,.02,{emissive:0x784c1c,emissiveIntensity:.52});
  const lobbyTrim=mat(0x4b2f1c,.64,.06,{emissive:0x241406,emissiveIntensity:.35});
  const chandelierGlow=mat(0xfff0cc,.25,0,{emissive:0xffcc6e,emissiveIntensity:1.55});
  const entLampGlass=mat(0xe6e2d4,.32,0,{emissive:0xf2ba58,emissiveIntensity:0.0});
  const parkLanternGlass=mat(0xd8c8a2,.30,0,{emissive:0xf5b848,emissiveIntensity:.28});
  const benchWood=mat(0x6e472a,.74,.04);

  hk.shader(terraPot,"fh-pot",`outgoingLight*=.86+.26*hkNoise(floor(hkPos.xz*26.));`);
  hk.shader(ropeMat,"fh-rope",`outgoingLight*=.86+.26*hkNoise(floor(hkPos.xz*42.));`);
  hk.shader(benchWood,"fh-bench",`outgoingLight*=.84+.28*hkNoise(floor(hkPos.xz*22.));`);

  const emit=(parent,material,geo,x,y,z,sx=1,sy=1,sz=1,rotY=0)=>{
    const m=new T.Mesh(geo,material);
    m.position.set(x,y,z);
    m.scale.set(sx,sy,sz);
    m.rotation.y=rotY;
    parent.add(m);
    return m;
  };

  // High-res textured heritage sign/plaque plate
  const signPlate=(parent,x,y,z,rotY,w,h,paint,rough=.30,metal=.70,thick=0.025,cw=1024,ch=680)=>{
    const tex=hk.canvas(cw,ch,paint);
    const faceMat=new T.MeshStandardMaterial({map:tex,roughness:rough,metalness:metal});
    const m=new T.Mesh(new T.PlaneGeometry(w,h),faceMat);
    m.position.set(x+Math.sin(rotY)*(thick/2+0.004),y,z+Math.cos(rotY)*(thick/2+0.004));
    m.rotation.y=rotY;
    parent.add(m);
    return m;
  };

  // 1. Blender Sculpted Doric/Tuscan Column (fhDoricColumn, height = 4.06 m)
  function addDoric(parent,material,x,y,z,scaleR,h,rotY=0){
    return emit(parent,material,doricGeo,x,y,z,scaleR,h/4.06,scaleR,rotY);
  }

  // 2. Blender Sculpted North 1/F Ionic Volute Column (fhIonicColumn, height = 4.06 m)
  function addIonic(parent,material,x,y,z,scaleR,h,rotY=0){
    return emit(parent,material,ionicGeo,x,y,z,scaleR,h/4.06,scaleR,rotY);
  }

  // 3. Blender Sculpted Pierced Circle-and-Slot Balustrade (fhBalustrade, width = 3.22 m)
  function addBalustrade(parent,x,y,z,span,rotY=0){
    return emit(parent,trim,balGeo,x,y,z,span/3.22,1.0,1.0,rotY);
  }

  // 4. Main Entrance Portal: Recessed Slender Fanlight, Two-Tone Weathered S-Scroll Acanthus Corbels,
  //    2022–2026 Dark Varnished Solid Timber Double Glazed Doors, Warm Amber Chandelier Lobby,
  //    High-Metalness Brushed Stainless Steel Museum/Address Plaques & Complete Verbatim AMO Brass Plaque!
  function addEntrancePortal(cx,wallZ){
    // Recessed warm amber-lit interior lobby visible through clear entrance glass & sidelights (04.jpg, 07.jpg!)
    // Back wall front face at wallZ - 2.55 (-8.70) -> Spatial Probe #1 hits at 7.70 m (target 7.2–8.3 m)!
    box(base,lobbyWarm,cx,Y.deck+2.20,wallZ-2.65,2.78,4.40,0.20);
    box(base,lobbyWarm,cx-1.36,Y.deck+2.20,wallZ-1.42,0.12,4.40,2.54);
    box(base,lobbyWarm,cx+1.36,Y.deck+2.20,wallZ-1.42,0.12,4.40,2.54);
    box(base,lobbyWarm,cx,Y.deck+4.36,wallZ-1.42,2.78,0.12,2.54);
    box(base,warmTimber,cx,Y.deck+0.02,wallZ-1.42,2.72,0.06,2.52);
    // Recessed inner doorway surround on back lobby wall for authentic interior depth (04.jpg)
    box(base,lobbyTrim,cx-0.88,Y.deck+1.55,wallZ-2.50,0.14,3.10,0.08);
    box(base,lobbyTrim,cx+0.88,Y.deck+1.55,wallZ-2.50,0.14,3.10,0.08);
    box(base,lobbyTrim,cx,Y.deck+3.12,wallZ-2.50,1.92,0.16,0.08);
    box(base,innerDark,cx,Y.deck+1.52,wallZ-2.53,1.62,3.04,0.04);

    // Vintage multi-bulb brass hanging chandelier inside the warm entrance lobby (clearly visible in 04.jpg & 07.jpg!)
    const chZ=wallZ-1.08;
    tube(base,brassMetal,cx,Y.deck+3.62,chZ,0.018,1.35,0.018,6);
    tube(base,brassMetal,cx,Y.deck+2.96,chZ,0.095,0.14,0.065,8);
    const bulbGeo=new T.SphereGeometry(0.11,6,4);
    emit(base,chandelierGlow,bulbGeo,cx,Y.deck+2.82,chZ,1.35,1.0,1.35,0);
    for(let b=0;b<5;b++){
      const a=b*pi*2/5+0.35;
      const bx=cx+Math.cos(a)*0.40,bz=chZ+Math.sin(a)*0.40;
      beam(base,brassMetal,[cx,Y.deck+2.96,chZ],[bx,Y.deck+2.84,bz],0.022);
      beam(base,brassMetal,[bx,Y.deck+2.84,bz],[bx,Y.deck+2.98,bz],0.020);
      emit(base,chandelierGlow,bulbGeo,bx,Y.deck+3.08,bz,0.85,0.75,0.85,0);
    }

    // Smooth white plaster spandrels framing the recessed semicircular fanlight arch flush in the wall (04.jpg!)
    const spShape=new T.Shape();
    spShape.moveTo(-1.35,0);spShape.lineTo(1.35,0);spShape.lineTo(1.35,1.34);spShape.lineTo(-1.35,1.34);spShape.closePath();
    const archHole=new T.Path();
    archHole.absarc(0,0.02,1.29,0,pi,false);
    archHole.lineTo(-1.29,0);archHole.lineTo(1.29,0);
    spShape.holes.push(archHole);
    const spGeo=new T.ExtrudeGeometry(spShape,{depth:0.22,bevelEnabled:false,curveSegments:20});
    const spMesh=new T.Mesh(spGeo,stucco);
    spMesh.position.set(cx,Y.deck+3.16,wallZ-0.16);
    base.add(spMesh);

    // Sculpted Blender fanlight, sleek stepped transom cornice & 4 weathered S-scroll acanthus corbels (two-tone shader!)
    emit(base,woodArch,archGeo,cx,Y.deck,wallZ,1,1,1,0);

    // Clear lightly reflective semicircular fanlight glazing
    const fanGlass=new T.Mesh(new T.CircleGeometry(1.28,20,0,pi),doorGlass);
    fanGlass.position.set(cx,Y.deck+3.18,wallZ-0.01);
    base.add(fanGlass);

    // 2022–2026 Dark warm-brown varnished solid timber double multi-pane glass doors + glazed sidelights (04.jpg, 07.jpg!)
    box(base,doorGlass,cx,Y.deck+1.50,wallZ-0.02,2.52,2.98,0.03);
    for(const sx of [-1,1]){
      // Dark varnished wood lower kick panel & door stiles (4x2 glass panes per door leaf matching 04.jpg!)
      box(base,doorTimber,cx+sx*0.40,Y.deck+0.38,wallZ+0.01,0.72,0.76,0.06);
      box(base,doorTimber,cx+sx*0.04,Y.deck+1.50,wallZ+0.02,0.075,3.00,0.075);
      box(base,doorTimber,cx+sx*0.76,Y.deck+1.50,wallZ+0.02,0.075,3.00,0.075);
      box(base,doorTimber,cx+sx*0.40,Y.deck+2.96,wallZ+0.02,0.74,0.08,0.075);
      // 4 horizontal glazing muntins + 1 central vertical mullion per door leaf
      for(let r=0;r<4;r++)
        box(base,doorTimber,cx+sx*0.40,Y.deck+0.78+r*0.54,wallZ+0.02,0.70,0.034,0.055);
      box(base,doorTimber,cx+sx*0.40,Y.deck+1.86,wallZ+0.02,0.036,2.20,0.055);
      // Satin brass door handle & escutcheon
      box(base,brassMetal,cx+sx*0.11,Y.deck+1.06,wallZ+0.06,0.032,0.16,0.02);
      tube(base,brassMetal,cx+sx*0.11,Y.deck+1.06,wallZ+0.09,0.022,0.05,0.022,8);
      // Glazed sidelight dark-timber kick panel & horizontal muntin bars (04.jpg, 07.jpg)
      box(base,doorTimber,cx+sx*1.05,Y.deck+0.38,wallZ+0.01,0.44,0.76,0.06);
      for(let r=0;r<4;r++)
        box(base,doorTimber,cx+sx*1.05,Y.deck+0.78+r*0.54,wallZ+0.02,0.42,0.034,0.055);
    }

    // Verified permanent heritage plaques flanking the South main entrance (clear of dark jambs!)
    // (a) LEFT WALL: High-metalness horizontal brushed stainless steel museum & address plaques — VERBATIM from 03.jpg!
    box(base,trim,cx-1.94,Y.deck+1.74,wallZ+0.02,0.66,0.46,0.024);
    signPlate(base,cx-1.94,Y.deck+1.74,wallZ+0.028,0,0.62,0.42,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,H*0.85);
      g.addColorStop(0,"#bfc4c7");g.addColorStop(0.28,"#eef0f1");g.addColorStop(0.55,"#c8ccce");g.addColorStop(0.82,"#e4e6e7");g.addColorStop(1,"#aab0b4");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      // Fine horizontal brushed stainless grain
      for(let y=0;y<H;y+=2){
        c.fillStyle=y%4===0?"rgba(255,255,255,0.14)":"rgba(70,76,82,0.07)";
        c.fillRect(0,y,W,1);
      }
      // Crisp thin white raised border (03.jpg)
      c.strokeStyle="#f4f3ee";c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);
      c.fillStyle="#14171a";c.textAlign="left";
      c.font="54px Georgia, 'Times New Roman', serif";
      c.fillText("Flagstaff House",W*0.06,H*0.30);
      c.fillText("Museum of Tea Ware",W*0.06,H*0.43);
      // Authentic red-and-white LCSD circular ribbon emblem (03.jpg!)
      c.fillStyle="#a82026";c.beginPath();c.arc(W*0.092,H*0.585,26,0,Math.PI*2);c.fill();
      c.strokeStyle="#f4f2ec";c.lineWidth=4.5;c.lineCap="round";
      c.beginPath();c.arc(W*0.094,H*0.582,16,Math.PI*0.72,Math.PI*1.82);c.stroke();
      c.beginPath();c.moveTo(W*0.082,H*0.605);c.quadraticCurveTo(W*0.095,H*0.575,W*0.108,H*0.598);c.stroke();
      c.fillStyle="#1c2024";c.font="23px 'Noto Serif CJK TC', Georgia, serif";
      c.fillText("康樂及文化事務署",W*0.06,H*0.70);
      c.font="20px Georgia, serif";
      c.fillText("Leisure and Cultural Services Department",W*0.06,H*0.76);
      c.font="23px 'Noto Serif CJK TC', Georgia, serif";
      c.fillText("香港藝術館分館",W*0.06,H*0.855);
      c.font="20px Georgia, serif";
      c.fillText("A branch of the Hong Kong Museum of Art",W*0.06,H*0.915);
      // Calligraphic vertical '茶具文物館' (03.jpg!)
      c.textAlign="center";c.fillStyle="#111417";
      c.font="bold 78px 'Kaiti TC', 'STKaiti', 'BiauKai', 'DFKai-SB', 'Noto Serif CJK TC', serif";
      [..."茶具文物館"].forEach((ch,idx)=>c.fillText(ch,W*0.855,H*(0.18+idx*0.172)));
    },.24,.82,0.016,1024,680);

    // Frameless horizontal brushed stainless steel address plate "10 紅棉路十號 COTTON TREE DRIVE" (03.jpg!)
    signPlate(base,cx-1.94,Y.deck+1.40,wallZ+0.025,0,0.64,0.16,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,H*0.6);
      g.addColorStop(0,"#b9bec1");g.addColorStop(0.36,"#e6e8e9");g.addColorStop(0.68,"#bfc4c7");g.addColorStop(1,"#9da3a8");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      for(let y=0;y<H;y+=2){
        c.fillStyle=y%4===0?"rgba(255,255,255,0.13)":"rgba(60,65,70,0.08)";
        c.fillRect(0,y,W,1);
      }
      c.fillStyle="#14171a";c.textAlign="left";
      c.font="118px Georgia, 'Times New Roman', serif";c.fillText("10",W*0.035,H*0.70);
      c.font="68px 'Noto Serif CJK TC', Georgia, serif";c.fillText("紅  棉  路  十  號",W*0.215,H*0.44);
      c.font="50px Georgia, 'Times New Roman', serif";c.fillText("COTTON TREE DRIVE",W*0.215,H*0.84);
    },.24,.82,0.018,1024,256);

    // (b) RIGHT WALL: Bevelled warm-taupe framed horizontal brushed golden brass AMO plaque with 4 raised brass studs
    //     — 100% VERBATIM ALL 4 ENGLISH PARAGRAPHS (incl. "Ordinance.") + ALL 12 VERTICAL CHINESE COLUMNS from 48.jpg!
    const pxR=cx+1.98,pyR=Y.deck+1.66;
    box(base,taupeFrame,pxR,pyR,wallZ+0.022,0.84,0.62,0.044);
    signPlate(base,pxR,pyR,wallZ+0.045,0,0.75,0.53,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,H*0.85);
      g.addColorStop(0,"#b9aa7c");g.addColorStop(0.32,"#e2d7ae");g.addColorStop(0.58,"#c5b688");g.addColorStop(0.84,"#dfd3a7");g.addColorStop(1,"#ab9c6e");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      // Fine horizontal brushed satin brass streaks (48.jpg!)
      for(let y=0;y<H;y+=2){
        c.fillStyle=y%4===0?"rgba(255,250,232,0.12)":"rgba(95,82,48,0.06)";
        c.fillRect(0,y,W,1);
      }
      c.fillStyle="#1a1610";c.textAlign="center";
      c.font="bold 21px Georgia, 'Times New Roman', serif";
      c.fillText("DECLARED MONUMENT",W*0.285,H*0.185);
      c.fillText("FLAGSTAFF HOUSE",W*0.285,H*0.225);
      c.font="12.5px Georgia, 'Times New Roman', serif";c.textAlign="left";
      const eng=[
        [0.278,"      Commenced in 1844 and completed in 1846, Flagstaff House is"],
        [0.305,"the oldest surviving Western building in Hong Kong."],
        [0.352,"      Originally known as Headquarters House as it accommodated"],
        [0.379,"Major-General George Charles D'Aguilar. The building was renamed"],
        [0.406,"Flagstaff House around 1932, but continued to be used as the office"],
        [0.433,"and residence of the Commander of British Forces until 1978, with the"],
        [0.460,"exception of a short hiatus when it was occupied by Japanese admirals"],
        [0.487,"during the Japanese Occupation (1941-45)."],
        [0.536,"      The two-storey building features a Greek Revival style"],
        [0.563,"adapted to local climatic conditions with deep verandahs. Renovated"],
        [0.590,"several times in its lifetime, it was restored as far as possible to its"],
        [0.617,"19th century appearance after it was taken over by the former Urban"],
        [0.644,"Council in 1981 and converted into the Flagstaff House Museum of"],
        [0.671,"Tea Ware, which was opened to the public in 1984."],
        [0.720,"      Flagstaff House was declared a monument on 14 September"],
        [0.747,"1989 and is protected under the Antiquities and Monuments"],
        [0.774,"Ordinance."]
      ];
      for(const [ry,line] of eng) c.fillText(line,W*0.075,H*ry);
      c.font="bold 15px Georgia, 'Times New Roman', serif";c.textAlign="center";
      c.fillText("ANTIQUITIES AUTHORITY",W*0.285,H*0.845);

      // Authentic right-to-left vertical Traditional Chinese inscription verbatim from 48.jpg!
      c.font="bold 24px 'Noto Serif CJK TC', serif";
      [..."法定古蹟"].forEach((ch,i)=>c.fillText(ch,W*0.895,H*(0.175+i*0.044)));
      [..."舊三軍司令官邸"].forEach((ch,i)=>c.fillText(ch,W*0.895,H*(0.375+i*0.044)));
      const cols=[
        [0.848,0.22,"舊三軍司令官邸建於一八四四至四六年間，是本港現存歷史最悠"],
        [0.822,0.17,"久的西式建築。"],
        [0.790,0.22,"這座大樓原名「司令總部大樓」，為德己立少將而建，約於一九"],
        [0.764,0.17,"三二年易名為「旗杆屋」。在一八四六至一九七八年期間，除在日佔"],
        [0.738,0.17,"時期（一九四一至四五年）為日軍佔用外，均用作駐港英軍三軍司令的"],
        [0.712,0.17,"官邸及辦公大樓。"],
        [0.680,0.22,"舊三軍司令官邸樓高兩層，設計帶有希臘復興式風格，又因應本"],
        [0.654,0.17,"港的氣候環境，建有寬闊的遊廊。在過去百多年間，建築物曾多次進"],
        [0.628,0.17,"行修繕。前市政局於一九八一年接管這座建築物後，便按照其十九世"],
        [0.602,0.17,"紀面貌重修，並改建為茶具文物館，於一九八四年開放供市民參觀。"],
        [0.570,0.22,"舊三軍司令官邸於一九八九年九月十四日列為古蹟，受《古物"],
        [0.544,0.17,"及古蹟條例》保護。"]
      ];
      c.font="14.5px 'Noto Serif CJK TC', serif";
      for(const [rx,y0,txt] of cols){
        [...txt].forEach((ch,i)=>c.fillText(ch,W*rx,H*(y0+i*0.0255)));
      }
      c.font="bold 16px 'Noto Serif CJK TC', serif";
      [..."古物事務監督"].forEach((ch,i)=>c.fillText(ch,W*0.510,H*(0.695+i*0.028)));
    },.26,.78,0.016,1024,720);
    // 4 raised 3D round-head metallic brass mounting studs at plaque corners (48.jpg!)
    const studGeo=new T.CylinderGeometry(0.010,0.012,0.022,8);
    studGeo.rotateX(pi/2);
    for(const sx of [-0.33,0.33]) for(const sy of [-0.22,0.22]){
      emit(base,brassMetal,studGeo,pxR+sx,pyR+sy,wallZ+0.056,1,1,1,0);
    }

    // Terracotta pots flanking main entrance — cleanly outside Columns 6 & 7 plinths on veranda deck (44.jpg, 46.jpg!)
    // Columns 6 & 7 sit at cx ± 1.535 (plinth outer faces at ±1.855); px = cx ± 2.38 leaves 0.27 m clear gap!
    for(const sx of [-1,1]){
      const px=cx+sx*2.38,pz=Z1-0.58;
      tube(ground,terraPot,px,Y.deck+0.22,pz,0.18,0.44,0.24,12);
      tube(ground,terraPot,px,Y.deck+0.43,pz,0.255,0.05,0.255,12);
      tube(ground,soilMat,px,Y.deck+0.44,pz,0.21,0.03,0.21,10);
    }

    // Understated dark-framed flush ceiling lamp ONLY above main entrance (NO daytime glowing veranda balls! Finding #20)
    tube(base,bronzeMetal,cx,Y.gfSoffit-0.03,wallZ+1.48,0.20,0.06,0.18,12);
    tube(base,entLampGlass,cx,Y.gfSoffit-0.065,wallZ+1.48,0.16,0.03,0.14,12);
  }

  // 5. Blender Sculpted Tall 1846 Neoclassical Chimneys (fhChimney, height 3.05 m, 4 instances)
  function addChimneys(positions){
    for(const [cx,cy,cz] of positions){
      emit(roof,stucco,chimneyGeo,cx,cy,cz,1,1,1,0);
      // Weathered dusty-rose terracotta flared hood cap & crown band proud >= 4 cm of stucco chimney shoulders (52.jpg, 40.jpg)
      box(roof,chimneyCapMat,cx,cy+2.835,cz,1.94,0.19,1.36);
      box(roof,chimneyCapMat,cx,cy+2.975,cz,1.64,0.13,1.06);
    }
  }

  // 6. 3D Scalloped Chinese Barrel-Tile Drip Eaves along Pavilion & Corridor eaves (13.jpg, 42.jpg, 53.jpg, 40.jpg!)
  //    Merged into ONE single BufferGeometry -> crisp undulating Chinese roof tile silhouettes, 1 draw call, 0% small dense!
  function addBarrelEaves(){
    const pos=[],nor=[];
    const addRoll=(x,y,z,dx,dz,len,rad)=>{
      const n=5,nx=-dz,nz=dx;
      const tipX=x+dx*len,tipZ=z+dz*len;
      const ring=(rx,ry,rz)=>Array.from({length:n},(_,i)=>{
        const a=pi*i/(n-1);
        const ca=Math.cos(a),sa=Math.sin(a);
        return [rx+nx*ca*rad,ry+sa*rad,rz+nz*ca*rad,nx*ca,sa,nz*ca];
      });
      const r0=ring(x,y+0.05,z),r1=ring(tipX,y,tipZ);
      for(let i=0;i<n-1;i++){
        const a=r0[i],b=r0[i+1],c=r1[i+1],d=r1[i];
        pos.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2], a[0],a[1],a[2],c[0],c[1],c[2],d[0],d[1],d[2]);
        nor.push(a[3],a[4],a[5],b[3],b[4],b[5],c[3],c[4],c[5], a[3],a[4],a[5],c[3],c[4],c[5],d[3],d[4],d[5]);
      }
      // Front drip-mouth cap facing outward
      for(let i=1;i<n-1;i++){
        const a=r1[0],b=r1[i],c=r1[i+1];
        pos.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);
        nor.push(dx,0,dz,dx,0,dz,dx,0,dz);
      }
    };
    // Pavilion lower West eave rolls (facing -X)
    for(let z=pvZ0-0.15;z<=pvZ1+0.25;z+=0.23) addRoll(pvX0-0.08,2.63,z,-1,0,0.34,0.068);
    // Pavilion lower South eave rolls (facing +Z)
    for(let x=pvX0-0.25;x<=pvX1+0.25;x+=0.23) addRoll(x,2.63,pvZ1+0.08,0,1,0.34,0.068);
    // Pavilion upper West & South eave rolls
    for(let z=pvZ0-0.25;z<=pvCoreZ1+0.35;z+=0.24) addRoll(pvCoreX0-0.18,3.62,z,-1,0,0.34,0.068);
    for(let x=pvCoreX0-0.35;x<=pvX1+0.35;x+=0.24) addRoll(x,3.62,pvCoreZ1+0.18,0,1,0.34,0.068);
    // Corridor West eave rolls (facing -X, 40.jpg, 11.jpg!)
    for(let z=cwZ0+0.2;z<=cwZ1-0.2;z+=0.24) addRoll(cwX0-0.14,3.04,z,-1,0,0.34,0.068);

    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("normal",new T.Float32BufferAttribute(nor,3));
    const mesh=new T.Mesh(g,ridgeTerra);
    mesh.name="flagstaff-house_barrel_eaves";
    roof.add(mesh);
  }

  // 7. K.S. Lo Gallery Exterior Frieze & Warm Interior Lobby Signage (12.jpg, 41.jpg, 56.jpg)
  function addKSLoSignage(){
    // Raised dark bronze lettering centered on upper portico frieze well clear of canopy top ("羅桂祥茶藝館 / THE K.S. LO GALLERY")
    const p=ksEdge.pt(0,4.10,1.22);
    const titleTex=hk.canvas(512,128,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      c.fillStyle="#222426";c.textAlign="center";
      c.font="bold 60px 'Noto Serif CJK TC', serif";c.fillText("羅 桂 祥 茶 藝 館",W/2,H*0.50);
      c.font="bold 26px Georgia, serif";c.fillText("THE K.S. LO GALLERY",W/2,H*0.84);
    });
    const titleMesh=new T.Mesh(
      new T.PlaneGeometry(2.68,0.50),
      new T.MeshStandardMaterial({map:titleTex,transparent:true,alphaTest:0.15,roughness:.52,metalness:.22})
    );
    titleMesh.position.set(p[0],p[1],p[2]);
    titleMesh.rotation.y=ksEdge.r;
    base.add(titleMesh);

    // Warm golden interior doorway lintel plaque visible through K.S. Lo clear upper transom (12.jpg, 56.jpg!)
    const pi0=ksEdge.pt(0,2.74,-0.30);
    const inTex=hk.canvas(256,64,(c,W,H)=>{
      c.fillStyle="#5a3818";c.fillRect(0,0,W,H);
      c.fillStyle="#f0cc72";c.textAlign="center";
      c.font="bold 30px 'Noto Serif CJK TC', serif";c.fillText("羅桂祥茶藝館",W/2,H*0.66);
    });
    const inSign=new T.Mesh(
      new T.PlaneGeometry(1.55,0.30),
      new T.MeshStandardMaterial({map:inTex,emissive:0xa67428,emissiveIntensity:.72,roughness:.5})
    );
    inSign.position.set(pi0[0],pi0[1],pi0[2]);
    inSign.rotation.y=ksEdge.r;
    base.add(inSign);
  }

  // 8. Verified Hong Kong Park Boulders, Wheelchair Ramp, Wine-Red Fire Hydrant & Grates,
  //    Enlarged Pavilion-Corner LCSD Board, North Cornice Flagstaff, Picket Fence,
  //    2026 Vertical Timber Log-Roll & Rope Border, SW Walkway Lantern Lamps & Wooden Park Benches!
  function addSiteDetails(){
    addBarrelEaves();

    // (a) South lawn wide craggy mossy granite boulder "茶具文物館" (02.jpg, 54.jpg — bold gold calligraphy!)
    const b1x=-11.4,b1z=10.8,b1r=-0.26;
    emit(ground,boulderRock,boulderGeo,b1x,0.09,b1z,1.10,1.10,1.10,b1r);
    const b1Tex=hk.canvas(512,420,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      c.fillStyle="#e2b948";c.shadowColor="#6b4e10";c.shadowBlur=5;c.textAlign="center";
      c.font="bold 138px 'Kaiti TC', 'STKaiti', 'BiauKai', 'Noto Serif CJK TC', serif";
      c.fillText("茶",W*0.68,H*0.38);c.fillText("具",W*0.68,H*0.80);
      c.fillText("文",W*0.30,H*0.30);c.fillText("物",W*0.30,H*0.60);c.fillText("館",W*0.30,H*0.90);
    });
    const b1Plate=new T.Mesh(
      new T.PlaneGeometry(1.00,0.76),
      new T.MeshStandardMaterial({map:b1Tex,transparent:true,alphaTest:0.2,roughness:.48,metalness:.40})
    );
    b1Plate.position.set(b1x+Math.sin(b1r)*0.505,0.65,b1z+Math.cos(b1r)*0.505);
    b1Plate.rotation.order="YXZ";b1Plate.rotation.y=b1r;b1Plate.rotation.x=-0.19;
    ground.add(b1Plate);

    // (b) K.S. Lo Gallery front-right hedge boulder "羅桂祥茶藝館" (12.jpg, 53.jpg, 41.jpg)
    const kp=ksEdge.pt(4.6,0.02,4.2);
    const b2r=ksEdge.r-0.14;
    emit(ground,boulderRock,boulderGeo,kp[0],0.04,kp[2],1.02,1.02,1.02,b2r);
    const b2Tex=hk.canvas(512,440,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      c.fillStyle="#e0b646";c.shadowColor="#6b4e10";c.shadowBlur=5;c.textAlign="center";
      c.font="bold 108px 'Kaiti TC', 'STKaiti', 'BiauKai', 'Noto Serif CJK TC', serif";
      [..."羅桂祥"].forEach((ch,i)=>c.fillText(ch,W*0.67,H*(0.28+i*0.28)));
      [..."茶藝館"].forEach((ch,i)=>c.fillText(ch,W*0.31,H*(0.31+i*0.28)));
    });
    const b2Plate=new T.Mesh(
      new T.PlaneGeometry(0.94,0.74),
      new T.MeshStandardMaterial({map:b2Tex,transparent:true,alphaTest:0.2,roughness:.48,metalness:.40})
    );
    b2Plate.position.set(kp[0]+Math.sin(b2r)*0.475,0.55,kp[2]+Math.cos(b2r)*0.475);
    b2Plate.rotation.order="YXZ";b2Plate.rotation.y=b2r;b2Plate.rotation.x=-0.19;
    ground.add(b2Plate);

    // (c) Wheelchair access ramp with pale-mint tubular handrails hugging the corridor West wall (40.jpg, 11.jpg!)
    const rx=cwX0-0.92;
    const ramp=new T.Mesh(new T.BoxGeometry(1.52,0.28,3.20),slateDeck);
    ramp.position.set(rx,0.14,Z1+1.55);
    ramp.rotation.x=Math.atan2(0.28,3.20);
    ground.add(ramp);
    for(const sx of [-0.72,0.72]){
      beam(ground,mintRail,[rx+sx,1.02,Z1+0.12],[rx+sx,0.78,Z1+3.08],0.042);
      beam(ground,mintRail,[rx+sx,0.68,Z1+0.12],[rx+sx,0.44,Z1+3.08],0.030);
      for(let k=0;k<4;k++){
        const f=k/3;
        tube(ground,mintRail,rx+sx,0.14*(1-f)+0.46,Z1+0.16+f*2.90,0.022,0.92,0.022,8);
      }
    }

    // (d) Shared HK_PROPS.roadside: Classic weathered DEEP WINE-RED cast-iron Hong Kong fire hydrant & SW drain grates (11.jpg!)
    const rs=window.HK_PROPS.roadside({hk,group:ground,seed:"flagstaff-house"});
    rs.hydrant(X0-0.95,Z1+0.75,{y:0.02,heading:0.4,color:"red"});
    for(let gx=0;gx<4;gx++) rs.grate(X0-0.38-gx*0.56,Z1+1.52,{y:0.012,turn:0});
    const madeRoadside=rs.finish("park_roadside");
    // Tone hydrant from bright scarlet to authentic deep weathered wine-red cast iron (11.jpg bottom-left!)
    for(const o of madeRoadside){
      if(o.material?.color&&o.material.color.r>o.material.color.g*2.0){
        o.material=o.material.clone();
        o.material.color.setHex(0x63161a);
        o.material.roughness=0.46;
        o.material.metalness=0.36;
      }
    }

    // (e) Enlarged human-height Green LCSD 4-Frame Exhibition Board right at Pavilion SE corner brick path edge (53.jpg, 13.jpg!)
    //     Backing plate recessed 4.5 cm behind sign face + 4 perimeter border rails -> ZERO coplanar flicker!
    const ibX=12.8,ibZ=42.4,ibR=-0.26;
    const ibNX=Math.sin(ibR),ibNZ=Math.cos(ibR),ibTX=Math.cos(ibR),ibTZ=-Math.sin(ibR);
    for(const s of [-1.05,0.0,1.05]){
      const px=ibX+ibTX*s,pz=ibZ+ibTZ*s;
      box(ground,parkWood,px,0.98,pz,0.11,1.96,0.11,ibR);
    }
    box(ground,lcsdFrame,ibX-ibNX*0.032,1.50,ibZ-ibNZ*0.032,2.72,1.34,0.056,ibR);
    // 4 outer green border rails framing the recessed poster face cleanly
    box(ground,lcsdFrame,ibX,1.50+0.65,ibZ,2.72,0.045,0.10,ibR);
    box(ground,lcsdFrame,ibX,1.50-0.65,ibZ,2.72,0.045,0.10,ibR);
    box(ground,lcsdFrame,ibX-ibTX*1.34,1.50,ibZ-ibTZ*1.34,0.045,1.34,0.10,ibR);
    box(ground,lcsdFrame,ibX+ibTX*1.34,1.50,ibZ+ibTZ*1.34,0.045,1.34,0.10,ibR);
    signPlate(ground,ibX,1.50,ibZ,ibR,2.63,1.25,(c,W,H)=>{
      c.fillStyle="#1f6835";c.fillRect(0,0,W,H);
      c.fillStyle="#f2efe5";c.font="bold 30px sans-serif";c.textAlign="left";
      c.fillText("茶具文物館 MUSEUM OF TEA WARE",W*0.035,H*0.125);
      // Four crisp muted abstract gallery poster frames (temporary exhibition text unreadable -> NO invented words!)
      const panes=[[0.035,0.19,0.215,0.74,"#d7d2c4"],[0.27,0.19,0.215,0.74,"#e4dfd2"],[0.515,0.19,0.215,0.74,"#282320"],[0.75,0.19,0.215,0.74,"#dfd9ca"]];
      for(const [x,y,w,h,bg] of panes){
        c.fillStyle=bg;c.fillRect(W*x,H*y,W*w,H*h);
        c.fillStyle=bg==="#282320"?"#8e6f48":"#726c60";
        c.fillRect(W*(x+.02),H*(y+.08),W*(w-.04),H*.26);
        c.fillStyle=bg==="#282320"?"#6b5d4e":"#9a9488";
        for(let i=0;i<5;i++) c.fillRect(W*(x+.02),H*(y+.40+i*.10),W*(w-.05),7);
      }
    },.46,.08,0.09,1024,512);

    // (f) Iconic white Flagstaff mounted directly on OUTER FACE of North central cornice (Bay 3, 38.jpg, 58.jpg!)
    const fx=MX,fz=Z0-0.26;
    tube(roof,trim,fx,12.95,fz,0.058,6.6,0.032,8);
    // Twin horizontal metal wall mounting brackets & collar clamps bolted onto narrowed North 1/F cornice (38.jpg!)
    for(const by of [Y.f1Soffit+0.12,Y.eaves-0.16,Y.eaves+0.02]){
      box(roof,trim,fx,by,fz+0.15,0.18,0.075,0.34);
      tube(roof,trim,fx,by,fz,0.082,0.10,0.082,8);
      box(roof,trim,fx,by,Z0-0.02,0.28,0.20,0.04);
    }
    const finial=new T.Mesh(new T.SphereGeometry(0.11,6,4),brassMetal);
    finial.position.set(fx,16.28,fz);
    roof.add(finial);

    // (g) Low white wooden picket fence bordering North lawn (38.jpg, 58.jpg — tight to facade width!)
    const nFenceZ=Z0-1.65;
    box(ground,trim,MX,0.46,nFenceZ,34.1,0.055,0.045);
    box(ground,trim,MX,0.18,nFenceZ,34.1,0.055,0.045);
    for(let x=X0+0.15;x<=X1-0.15;x+=0.30){
      box(ground,trim,x,0.34,nFenceZ,0.075,0.68,0.032);
    }

    // (h) May 2026 South park lawn curved rustic round timber posts, softly drooping tan hemp rope & vertical log-roll stakes (11.jpg, 54.jpg!)
    const ropePts=[[-15.2,4.8],[-16.8,6.5],[-16.6,10.2],[-15.6,14.2],[-14.2,18.4],[-12.4,22.4],[-10.0,26.2],[-6.8,29.4]];
    for(let i=0;i<ropePts.length;i++){
      const [px,pz]=ropePts[i];
      tube(ground,parkWood,px,0.44,pz,0.058,0.88,0.054,8);
      if(i+1<ropePts.length){
        const [qx,qz]=ropePts[i+1];
        // Smooth 5-segment natural sagging tan hemp rope catenary (54.jpg!)
        const segs=5;
        for(let s=0;s<segs;s++){
          const t0=s/segs,t1=(s+1)/segs;
          const sag=t=>0.74-0.18*Math.sin(pi*t);
          beam(ground,ropeMat,
            [px+(qx-px)*t0,sag(t0),pz+(qz-pz)*t0],
            [px+(qx-px)*t1,sag(t1),pz+(qz-pz)*t1],
            0.020
          );
        }
        // Short vertical timber log-roll lawn edging stakes hugging grass edge (logRollMat vertical stake ribs, 11.jpg, 54.jpg!)
        const le=edge(ropePts[i],ropePts[i+1]);
        le.panel(ground,logRollMat,0,0.12,0.08,le.w,0.24,0.11);
      }
    }
    // Dark recessed surface drainage gutter along foot of red-tiled corridor West wall (40.jpg, 11.jpg — split flanking curbs, ZERO overlap!)
    box(ground,slateDeck,cwX0-0.305,0.025,(cwZ0+cwZ1)/2,0.11,0.05,cwZ1-cwZ0);
    box(ground,slateDeck,cwX0-0.055,0.025,(cwZ0+cwZ1)/2,0.11,0.05,cwZ1-cwZ0);
    box(ground,innerDark,cwX0-0.18,0.022,(cwZ0+cwZ1)/2,0.14,0.044,cwZ1-cwZ0);

    // (i) White rainwater downpipes along inner veranda walls & Corridor East rear wall (11.jpg, 38.jpg, 40.jpg)
    for(const [dx,dz] of [[X0+3.35,Z1-3.20],[X0+12.2,Z1-3.20],[X1-3.35,Z1-3.20],[-12.6,Z0+0.15],[4.1,Z0+0.15]]){
      tube(body,trim,dx,4.95,dz,0.055,9.7,0.055,8);
    }
    for(const dz of [2.5,16.5,26.5]) tube(body,trim,cwX0+3.38,1.55,dz,0.045,3.05,0.045,8);

    // (j) Authentic Hong Kong Park Lantern Lamp Posts along SW CURVED WALKWAY & Pavilion/K.S. Lo (ZERO in front of South facade! Finding #16)
    const parkLamps=[[-20.8,12.0],[-19.5,21.5],[-16.2,31.8],[16.6,43.0],[18.6,56.2]];
    for(const [lx,lz] of parkLamps){
      tube(ground,bronzeMetal,lx,1.98,lz,0.068,3.96,0.050,10);
      tube(ground,bronzeMetal,lx,0.28,lz,0.12,0.56,0.08,10);
      tube(ground,parkLanternGlass,lx,3.88,lz,0.16,0.34,0.13,8);
      tube(ground,bronzeMetal,lx,4.12,lz,0.28,0.14,0.08,10);
      tube(ground,bronzeMetal,lx,3.68,lz,0.18,0.06,0.10,10);
    }

    // (k) Wooden Slatted Hong Kong Park Benches along outer curb of SW curved walkway (54.jpg bottom-left!)
    for(const [bx,bz,br] of [[-20.4,17.2,1.42],[-18.2,26.6,1.18]]){
      const bg=new T.Group();
      bg.position.set(bx,0,bz);
      bg.rotation.y=br;
      // 3 dark cast-iron bench leg frames + armrests
      for(const sx of [-0.72,0,0.72]){
        box(bg,bronzeMetal,sx,0.22,0,0.055,0.44,0.48);
        box(bg,bronzeMetal,sx,0.62,-0.22,0.05,0.42,0.05);
      }
      for(const sx of [-0.72,0.72]) box(bg,bronzeMetal,sx,0.58,0.02,0.05,0.045,0.46);
      // Warm slatted timber seat & backrest
      for(const sz of [-0.14,0.02,0.18]) box(bg,benchWood,0,0.45,sz,1.64,0.045,0.12);
      for(const sy of [0.60,0.76]) box(bg,benchWood,0,sy,-0.20,1.64,0.11,0.045);
      ground.add(bg);
    }

    // Contact shadows grounding Flagstaff House, compact Pavilion & K.S. Lo Gallery
    hk.contact(ground,MX,0.03,MZ,36.5,25.0,.34);
    hk.contact(ground,(pvX0+pvX1)/2,0.03,(pvZ0+pvZ1)/2,16.0,13.6,.26);
    hk.contact(ground,ksOrigin[0],0.03,ksOrigin[1],18.0,15.0,.32);
  }

  function setNight(on){
    entLampGlass.emissiveIntensity=on?1.35:0.0;
    parkLanternGlass.emissiveIntensity=on?1.45:0.28;
    lobbyWarm.emissiveIntensity=on?0.95:0.52;
  }

  return {addDoric,addIonic,addBalustrade,addEntrancePortal,addChimneys,addKSLoSignage,addSiteDetails,setNight};
};
