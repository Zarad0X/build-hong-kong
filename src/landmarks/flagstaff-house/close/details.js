// Close exterior ("mapExterior") and single-model viewer share identical Blender 5.2.6 LTS
// neoclassical geometries, GLSL lime-stucco / granite / pan-and-roll clay tile shaders,
// permanent bilingual heritage signage, carved entrance arch, boulders, and park furniture.
window.flagstaffHouseDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,edge,body,base,roof,ground}=kit;
  const {
    stucco,stuccoShade,trim,graniteCol,darkWood,louverWhite,fasciaDark,
    terracotta,ridgeCream,slateDeck,brickPave,granitePave,lawnMat,
    winGlass,doorGlass,innerDark,warmGlow,nightLights,
    Y,MX,MZ,X0,X1,Z0,Z1,southCols,sideZ,nCols,northBayW,
    ksEdge,ksOrigin,ksAngle
  }=ctx;

  // Instantiate all 6 reproducible Blender 5.2.6 LTS mesh factories (ZERO distant leakage!)
  const doricGeo=window.fhDoricColumn(T);
  const ionicGeo=window.fhIonicColumn(T);
  const balusGeo=window.fhBalustrade(T);
  const archGeo=window.fhEntranceArch(T);
  const chimneyGeo=window.fhChimney(T);
  const boulderGeo=window.fhBoulder(T);

  const stainless=metal(0xd4d9dc,.56);
  const brassPlaque=metal(0xc5a866,.46);
  const mahogany=mat(0x4b2a1c,.58,.06);
  const hydrantRed=mat(0x9e2320,.42,.18);
  const mintRail=mat(0xc8dad2,.45,.28);
  const parkGreen=mat(0x286240,.68,.06);
  const lcsdGreen=mat(0x236b38,.58,.08);
  const timberPost=mat(0x4e3b2c,.82,.02);
  const terraPot=mat(0xa8553a,.84,.02);
  const boulderRock=mat(0x6d685c,.92,.02);
  const shrubPurple=mat(0x3b2c3b,.95,.01);
  const shrubLime=mat(0x70993e,.94,.01);
  const woodArch=mat(0x5a4332,.66,.05);
  const chimneyCapMat=mat(0xa45446,.82,.02);

  // Metre-scale procedural GLSL surface finishes (identical in mapExterior & viewer)
  const noise=`float hkNoise(vec2 p);
  float fhGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;
  for(const m of [stucco,stuccoShade,trim]){
    hk.shader(m,"fh-stucco",`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float grit=fhGrain(q*54.)*.10+fhGrain(q*14.)*.06;
      float streak=fhGrain(q*vec2(4.2,.55))*.045;
      float baseDamp=exp(-max(q.y-.3,0.)*1.9)*.08;
      outgoingLight*=1.+grit+streak-baseDamp;
    `,{},noise);
  }
  hk.shader(graniteCol,"fh-granite",`
    vec2 q=vec2(hkPos.x*2.1+hkPos.z*2.1,hkPos.y);
    float speck=fhGrain(q*92.)*.24+fhGrain(q*28.)*.12;
    float mineral=fhGrain(q*6.)*.08;
    outgoingLight*=.96+speck+mineral;
  `,{},noise);
  hk.shader(terracotta,"fh-tiles",`
    vec2 q=hkPos.xz;
    float flute=sin(q.x*26.5)*.085+sin(q.y*26.5)*.035;
    float course=sin((q.x+q.y)*14.)*.025;
    float mott=fhGrain(q*3.2)*.14+fhGrain(q*12.)*.09;
    outgoingLight*=.96+flute+course+mott;
  `,{},noise);
  hk.shader(brickPave,"fh-brick",`
    vec2 q=hkPos.xz*4.5;
    vec2 cell=fract(q);
    float seam=step(.06,cell.x)*step(.06,cell.y);
    float tone=fhGrain(floor(q))*.14+fhGrain(q*6.)*.06;
    outgoingLight*=(.86+.14*seam)+tone;
  `,{},noise);
  hk.shader(slateDeck,"fh-slate",`
    vec2 q=hkPos.xz*1.4;
    vec2 f=fract(q);
    float j=step(.025,f.x)*step(.025,f.y);
    outgoingLight*=(.90+.10*j)+fhGrain(q*8.)*.07;
  `,{},noise);
  hk.shader(lawnMat,"fh-lawn",`
    vec2 q=hkPos.xz;
    float patch1=fhGrain(q*.35)*.14+fhGrain(q*2.5)*.09;
    float blade=fhGrain(q*22.)*.06;
    outgoingLight*=.98+patch1+blade;
  `,{},noise);
  hk.shader(boulderRock,"fh-rock",`
    vec2 q=vec2(hkPos.x*2.5+hkPos.z*2.0,hkPos.y*2.5);
    float vein=sin(q.x*5.+q.y*9.+fhGrain(q*3.)*4.)*.10;
    float grit=fhGrain(q*36.)*.18;
    outgoingLight*=.95+vein+grit;
  `,{},noise);

  // Canvas-painted permanent heritage sign helper
  function signPlate(parent,x,y,z,rotY,w,h,paint,rough=.42,metalness=.18,dep=0.035,rotX=0){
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

  // 1. Blender Sculpted Tuscan/Doric Veranda Columns (fhDoricColumn)
  //    Used across South (10x2), West (5x2), East (5x2), North G/F granite (4) + white antae (2),
  //    Red-tiled pavilion veranda (7), and K.S. Lo Gallery 1/F portico (2) = 55 instances!
  function addDoric(parent,material,x,y,z,scaleR,height,rotY=0){
    emit(parent,material,doricGeo,x,y,z,scaleR,height/4.16,scaleR,rotY);
  }

  // 2. Blender Sculpted North 1/F Ionic Volute Columns (fhIonicColumn, 6 instances)
  function addIonic(parent,material,x,y,z,scaleR,height,rotY=0){
    emit(parent,material,ionicGeo,x,y,z,scaleR,height/3.92,scaleR,rotY);
  }

  // 3. Blender Sculpted Pierced Circle-and-Slot Veranda Balustrades (fhBalustrade, 14 instances)
  //    9 bays on South 1/F + 5 bays on North recessed 1/F!
  function addBalustrade(parent,x,y,z,clearSpan,rotY=0){
    emit(parent,trim,balusGeo,x,y,z,clearSpan/3.24,1.0,1.0,rotY);
  }

  // 4. Blender Sculpted South Main Entrance Arch + 4 Carved Acanthus Corbels (fhEntranceArch, 1 instance)
  function addEntrancePortal(cx,wallZ){
    // Semicircular fanlight arch + radial spokes + 4 sculpted acanthus-leaf scroll corbels
    emit(base,woodArch,archGeo,cx,Y.deck,wallZ+0.02,1,1,1,0);
    // Warm sunlit / night-lit dark glass fanlight backdrop inside semicircle
    const fanBack=new T.Mesh(
      new T.CircleGeometry(1.26,24,0,pi),
      doorGlass
    );
    fanBack.position.set(cx,Y.deck+3.18,wallZ-0.01);
    base.add(fanBack);
    // Warm interior reception ceiling chandelier glow visible through glass doors & sidelights
    box(base,innerDark,cx,Y.deck+1.65,wallZ-2.8,4.6,3.3,0.16);
    box(base,stucco,cx-2.25,Y.deck+1.65,wallZ-1.4,0.16,3.3,2.8);
    box(base,stucco,cx+2.25,Y.deck+1.65,wallZ-1.4,0.16,3.3,2.8);
    box(base,warmGlow,cx,Y.deck+3.05,wallZ-1.35,1.2,0.08,0.8);
    nightLights.push({x:cx,y:Y.deck+2.6,z:wallZ-0.8,w:2.2,h:1.4,d:0.25});

    // Double French glass doors + sidelights (white lower kick panels & muntin grid, matching 18_ & 09_)
    box(base,doorGlass,cx,Y.deck+1.52,wallZ-0.04,2.56,3.02,0.04);
    for(const sx of [-1,1]){
      // White lower door kick panels
      box(base,trim,cx+sx*0.39,Y.deck+0.44,wallZ+0.01,0.70,0.88,0.06);
      // White vertical stiles of double French doors
      box(base,trim,cx+sx*0.04,Y.deck+1.52,wallZ+0.02,0.07,3.02,0.07);
      box(base,trim,cx+sx*0.76,Y.deck+1.52,wallZ+0.02,0.07,3.02,0.07);
      // Horizontal glazing bars across French door glass panes
      for(let r=0;r<4;r++)
        box(base,trim,cx+sx*0.40,Y.deck+1.16+r*0.46,wallZ+0.02,0.70,0.032,0.05);
      box(base,trim,cx+sx*0.40,Y.deck+1.94,wallZ+0.02,0.032,2.14,0.05);
      // Brass push handles
      tube(base,brassPlaque,cx+sx*0.11,Y.deck+1.10,wallZ+0.07,0.028,0.06,0.028,10);
      // Narrow glazed sidelights (between +/-0.84 and +/-1.26)
      for(let r=0;r<4;r++)
        box(base,darkWood,cx+sx*1.05,Y.deck+0.68+r*0.58,wallZ+0.02,0.40,0.036,0.05);
    }

    // Verified permanent heritage plaques flanking the South main entrance!
    // (a) LEFT WALL: Brushed stainless steel "茶具文物館 / Flagstaff House Museum of Tea Ware"
    //     + "10 紅棉路十號 COTTON TREE DRIVE" directly below (verified in 14_...JPG & 04_...JPG)
    signPlate(base,cx-1.76,Y.deck+1.74,wallZ+0.04,0,0.68,0.46,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,H);
      g.addColorStop(0,"#cdd2d6");g.addColorStop(0.5,"#e5e8eb");g.addColorStop(1,"#b9c0c5");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      c.strokeStyle="#8a9299";c.lineWidth=8;c.strokeRect(4,4,W-8,H-8);
      c.fillStyle="#181c20";c.textAlign="left";
      c.font="bold 40px Georgia, serif";c.fillText("Flagstaff House",W*0.07,H*0.28);
      c.fillText("Museum of Tea Ware",W*0.07,H*0.43);
      // Red circular LCSD emblem
      c.fillStyle="#a82428";c.beginPath();c.arc(W*0.10,H*0.60,16,0,Math.PI*2);c.fill();
      c.fillStyle="#22282d";c.font="18px sans-serif";
      c.fillText("康樂及文化事務署",W*0.07,H*0.72);
      c.fillText("Leisure and Cultural Services Department",W*0.07,H*0.79);
      c.fillText("香港藝術館分館 · Hong Kong Museum of Art",W*0.07,H*0.90);
      // Right vertical Chinese calligraphy "茶具文物館"
      c.textAlign="center";c.font="bold 54px serif";c.fillStyle="#14171a";
      [..."茶具文物館"].forEach((ch,idx)=>c.fillText(ch,W*0.86,H*(0.17+idx*0.175)));
    },.30,.64,0.03);
    signPlate(base,cx-1.76,Y.deck+1.37,wallZ+0.04,0,0.68,0.16,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,0);
      g.addColorStop(0,"#c6cbd0");g.addColorStop(0.5,"#dfe3e6");g.addColorStop(1,"#b8bec4");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      c.strokeStyle="#7f878f";c.lineWidth=6;c.strokeRect(3,3,W-6,H-6);
      c.fillStyle="#181c20";c.textAlign="left";
      c.font="bold 58px Georgia, serif";c.fillText("10",W*0.04,H*0.64);
      c.font="bold 40px serif";c.fillText("紅 棉 路 十 號",W*0.21,H*0.44);
      c.font="bold 30px Georgia, serif";c.fillText("COTTON TREE DRIVE",W*0.21,H*0.84);
    },.30,.64,0.03);

    // (b) RIGHT WALL: Mahogany-framed brushed brass AMO Declared Monument plaque (18_, 19_, 26_)
    box(base,mahogany,cx+1.82,Y.deck+1.66,wallZ+0.03,0.90,0.68,0.05);
    signPlate(base,cx+1.82,Y.deck+1.66,wallZ+0.055,0,0.82,0.60,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,H);
      g.addColorStop(0,"#cfb370");g.addColorStop(0.5,"#e3ca8a");g.addColorStop(1,"#b89b58");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      c.fillStyle="#1d1810";c.textAlign="center";
      c.font="bold 22px Georgia, serif";
      c.fillText("DECLARED MONUMENT",W*0.33,H*0.18);
      c.fillText("FLAGSTAFF HOUSE",W*0.33,H*0.27);
      c.font="12px Georgia, serif";c.textAlign="left";
      c.fillText("Constructed in 1844-1846, Flagstaff House",W*0.08,H*0.40);
      c.fillText("is the oldest existing Western building",W*0.08,H*0.47);
      c.fillText("in Hong Kong. Greek Revival style with",W*0.08,H*0.56);
      c.fillText("deep verandahs. Declared monument 1989.",W*0.08,H*0.63);
      c.font="bold 14px Georgia, serif";c.textAlign="center";
      c.fillText("ANTIQUITIES AUTHORITY",W*0.33,H*0.84);
      // Right vertical Traditional Chinese heading
      c.font="bold 22px serif";
      [..."法定古蹟"].forEach((ch,i)=>c.fillText(ch,W*0.89,H*(0.17+i*0.085)));
      [..."舊三軍司令官邸"].forEach((ch,i)=>c.fillText(ch,W*0.89,H*(0.52+i*0.068)));
      c.font="13px serif";
      for(let col=0;col<4;col++)
        c.fillRect(W*(0.64+col*0.052),H*0.24,3,H*0.52);
    },.34,.55,0.025);

    // Delicate arching indoor parlor palms in terracotta pots flanking the entrance (04_, 08_, 09_)
    // Multi-frond graceful arched stems & leaf blades emerging cleanly from soil (no ball!)
    const soilMat=mat(0x3a2d22,.96,.01);
    const frondDark=mat(0x2d5e32,.78,.02);
    for(const sx of [-1,1]){
      const px=cx+sx*1.58,pz=wallZ+2.52;
      tube(ground,terraPot,px,Y.deck+0.23,pz,0.19,0.46,0.26,14);
      tube(ground,terraPot,px,Y.deck+0.44,pz,0.27,0.055,0.27,14);
      tube(ground,soilMat,px,Y.deck+0.45,pz,0.22,0.03,0.22,12);
      for(let k=0;k<14;k++){
        const a=k*Math.PI*2/14+sx*0.28;
        const tier=k%3;
        const r1=0.14+tier*0.06,y1=Y.deck+0.78+tier*0.16;
        const r2=0.38+tier*0.12,y2=Y.deck+0.88+tier*0.18;
        const r3=0.56+tier*0.10,y3=Y.deck+0.72+tier*0.14;
        const p0=[px+Math.cos(a)*0.04,Y.deck+0.46,pz+Math.sin(a)*0.04];
        const p1=[px+Math.cos(a)*r1,y1,pz+Math.sin(a)*r1];
        const p2=[px+Math.cos(a)*r2,y2,pz+Math.sin(a)*r2];
        const p3=[px+Math.cos(a)*r3,y3,pz+Math.sin(a)*r3];
        const fm=tier===0?frondDark:(tier===1?parkGreen:shrubLime);
        beam(ground,frondDark,p0,p1,0.022,0.022);
        beam(ground,fm,p1,p2,0.046,0.014);
        beam(ground,fm,p2,p3,0.032,0.010);
      }
    }
    // Ceiling globe light inside entrance veranda bay (04_, 08_, 34_)
    const globe=new T.Mesh(new T.SphereGeometry(0.16,12,10),warmGlow);
    globe.position.set(cx,Y.gfSoffit-0.14,wallZ+1.45);
    base.add(globe);
  }

  // 5. Blender Sculpted 1846 Neoclassical Chimneys (fhChimney, 4 instances)
  function addChimneys(positions){
    for(const [cx,cy,cz] of positions){
      emit(roof,stucco,chimneyGeo,cx,cy,cz,1,1,1,0);
      // Terracotta cornice cap accent matching 08_Flagstaff_House_2015_2_straighten.jpg & 31_
      box(roof,chimneyCapMat,cx,cy+2.30,cz,1.81,0.13,1.23);
      box(roof,chimneyCapMat,cx,cy+2.42,cz,1.56,0.08,1.02);
    }
  }

  // 6. K.S. Lo Gallery close signage & carved doorway (verified in 01_, 15_, 16_, 47_, 52_)
  function addKSLoSignage(){
    // Portico canopy fascia bilingual title "羅桂祥茶藝館 / THE K.S. LO GALLERY"
    const p=ksEdge.pt(0,3.96,1.20);
    signPlate(base,p[0],p[1],p[2],ksEdge.r,2.75,0.62,(c,W,H)=>{
      c.fillStyle="#efece4";c.fillRect(0,0,W,H);
      c.fillStyle="#1f2326";c.textAlign="center";
      c.font="bold 66px serif";c.fillText("羅 桂 祥 茶 藝 館",W/2,H*0.50);
      c.font="bold 30px Georgia, serif";c.fillText("THE K.S. LO GALLERY",W/2,H*0.84);
    },.62,.05,0.04);
    // Left portico wall brushed stainless steel opening hours plaque (16_)
    const p2=ksEdge.pt(-1.95,1.62,1.18);
    signPlate(base,p2[0],p2[1],p2[2],ksEdge.r,0.56,0.44,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,H);
      g.addColorStop(0,"#cfd4d8");g.addColorStop(0.5,"#e4e8eb");g.addColorStop(1,"#bac1c6");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      c.strokeStyle="#666d73";c.lineWidth=6;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle="#1a1f24";c.textAlign="left";
      c.font="bold 26px Georgia, serif";c.fillText("THE K.S. LO GALLERY",W*0.07,H*0.24);
      c.fillStyle="#a82428";c.beginPath();c.arc(W*0.11,H*0.40,12,0,Math.PI*2);c.fill();
      c.fillStyle="#222";c.font="15px sans-serif";
      c.fillText("展覽館開放時間：10:00 - 18:00",W*0.07,H*0.60);
      c.fillText("Opening Hours: Daily 10am - 6pm",W*0.07,H*0.76);
      c.textAlign="center";c.font="bold 36px serif";
      [..."羅桂祥茶藝館"].forEach((ch,i)=>c.fillText(ch,W*0.88,H*(0.17+i*0.14)));
    },.30,.64,0.03);
  }

  // 7. Verified Hong Kong Park Boulders (Blender fhBoulder x2), Wheelchair Ramp, Hydrant,
  //    Green LCSD Info Board, North Flagstaff, North White Picket Fence & Veranda Downpipes
  function addSiteDetails(){
    // (a) South lawn engraved granite boulder "茶具文物館" in concentric purple & lime shrub bed (33_)
    const b1x=-11.6,b1z=10.8,b1r=-0.26;
    emit(ground,boulderRock,boulderGeo,b1x,0.06,b1z,1.08,1.08,1.08,b1r);
    // Concentric lime-green & deep-purple ornamental shrub planting bed around boulder (33_)
    for(let i=0;i<16;i++){
      const a=i*pi*2/16;
      const sx=b1x+Math.cos(a)*1.45,sz=b1z+Math.sin(a)*1.20;
      const s2x=b1x+Math.cos(a)*2.15,s2z=b1z+Math.sin(a)*1.75;
      kit.oval(ground,shrubLime,sx,0.22,sz,0.52,0.26,0.46,a);
      kit.oval(ground,shrubPurple,s2x,0.17,s2z,0.50,0.20,0.44,a);
    }
    // Gold engraved calligraphy panel fitted gently onto sloped front face of boulder 1
    signPlate(ground,b1x+Math.sin(b1r)*0.44,0.82,b1z+Math.cos(b1r)*0.44,b1r,0.86,0.74,(c,W,H)=>{
      c.fillStyle="#6b6659";c.fillRect(0,0,W,H);
      // Stone veining texture
      c.strokeStyle="rgba(45,42,35,0.35)";c.lineWidth=4;
      for(let i=0;i<18;i++){c.beginPath();c.moveTo(0,i*26);c.lineTo(W,i*26+24);c.stroke();}
      c.fillStyle="#d8b04c";c.textAlign="center";c.font="bold 124px serif";
      c.fillText("茶",W*0.68,H*0.36);c.fillText("具",W*0.68,H*0.76);
      c.fillText("文",W*0.30,H*0.30);c.fillText("物",W*0.30,H*0.60);c.fillText("館",W*0.30,H*0.90);
    },.85,.12,0.04,-0.16);

    // (b) K.S. Lo Gallery front-right hedge boulder "羅桂祥茶藝館" (47_, 52_, 55_)
    const kp=ksEdge.pt(4.6,0.04,4.2);
    const b2r=ksEdge.r-0.14;
    emit(ground,boulderRock,boulderGeo,kp[0],0.06,kp[2],1.02,1.02,1.02,b2r);
    signPlate(ground,kp[0]+Math.sin(b2r)*0.42,0.78,kp[2]+Math.cos(b2r)*0.42,b2r,0.82,0.76,(c,W,H)=>{
      c.fillStyle="#676256";c.fillRect(0,0,W,H);
      c.strokeStyle="rgba(42,39,33,0.38)";c.lineWidth=4;
      for(let i=0;i<16;i++){c.beginPath();c.moveTo(0,i*28);c.lineTo(W,i*28-20);c.stroke();}
      c.fillStyle="#dcb346";c.textAlign="center";c.font="bold 96px serif";
      [..."羅桂祥"].forEach((ch,i)=>c.fillText(ch,W*0.66,H*(0.26+i*0.26)));
      [..."茶藝館"].forEach((ch,i)=>c.fillText(ch,W*0.32,H*(0.30+i*0.26)));
    },.85,.12,0.04,-0.16);

    // (c) Wheelchair access ramp with pale-mint tubular handrails at South Bay 7 (08_, 54_)
    const rx=southCols[6]+1.88;
    const ramp=new T.Mesh(new T.BoxGeometry(1.56,0.28,3.20),slateDeck);
    ramp.position.set(rx,0.14,Z1+1.55);
    ramp.rotation.x=Math.atan2(0.28,3.20);
    ground.add(ramp);
    for(const sx of [-0.74,0.74]){
      beam(ground,mintRail,[rx+sx,1.02,Z1+0.12],[rx+sx,0.78,Z1+3.08],0.042);
      beam(ground,mintRail,[rx+sx,0.68,Z1+0.12],[rx+sx,0.44,Z1+3.08],0.030);
      for(let k=0;k<4;k++){
        const f=k/3;
        tube(ground,mintRail,rx+sx,0.14*(1-f)+0.46,Z1+0.16+f*2.90,0.022,0.92,0.022,8);
      }
    }

    // (d) Classic Hong Kong red cast-iron pillar fire hydrant outside SW corner (38_, 50_, 54_, 57_)
    const hx=X0-0.95,hz=Z1+0.75;
    tube(ground,hydrantRed,hx,0.42,hz,0.11,0.84,0.095,12);
    tube(ground,hydrantRed,hx,0.07,hz,0.15,0.14,0.13,12);
    tube(ground,hydrantRed,hx,0.88,hz,0.12,0.10,0.07,12);
    box(ground,hydrantRed,hx,0.64,hz,0.34,0.11,0.11);

    // (e) Green LCSD Twin-Panel Museum Info Board beside K.S. Lo path (53_5_.jpg)
    const ibX=15.8,ibZ=44.6,ibR=-0.52;
    for(const s of [-0.85,0.85]){
      const px=ibX+Math.cos(ibR)*s,pz=ibZ-Math.sin(ibR)*s;
      box(ground,timberPost,px,0.85,pz,0.10,1.70,0.10,ibR);
    }
    signPlate(ground,ibX,1.38,ibZ,ibR,2.25,1.15,(c,W,H)=>{
      c.fillStyle="#246e3a";c.fillRect(0,0,W,H);
      c.fillStyle="#f4f2e8";c.font="bold 26px sans-serif";c.textAlign="left";
      c.fillText("茶具文物館 MUSEUM OF TEA WARE",W*0.04,H*0.14);
      c.fillStyle="#e8e6dc";
      c.fillRect(W*0.04,H*0.22,W*0.43,H*0.70);
      c.fillRect(W*0.53,H*0.22,W*0.43,H*0.70);
      c.fillStyle="#2e3530";c.font="16px serif";
      for(let i=0;i<5;i++){
        c.fillRect(W*0.08,H*(0.32+i*0.11),W*0.35,8);
        c.fillRect(W*0.57,H*(0.32+i*0.11),W*0.35,8);
      }
    },.50,.08,0.08);

    // (f) Iconic white Flagstaff (flagpole) mounted at center of North 1/F entablature (06_, 56_)
    const fx=MX,fz=Z0-0.18;
    tube(roof,trim,fx,13.25,fz,0.055,6.8,0.032,10);
    // Mounting wall brackets on upper North frieze
    for(const by of [10.05,10.85]) box(roof,trim,fx,by,fz+0.14,0.22,0.08,0.34);
    // Gold finial ball at pole tip
    const finial=new T.Mesh(new T.SphereGeometry(0.10,12,10),brassPlaque);
    finial.position.set(fx,16.68,fz);
    roof.add(finial);

    // (g) Low white wooden picket fence bordering North lawn (06_, 56_)
    const nFenceZ=Z0-2.15;
    box(ground,trim,MX,0.46,nFenceZ,35.6,0.055,0.045);
    box(ground,trim,MX,0.18,nFenceZ,35.6,0.055,0.045);
    for(let x=X0-0.6;x<=X1+0.6;x+=0.26){
      box(ground,trim,x,0.34,nFenceZ,0.075,0.68,0.032);
    }

    // (h) South park lawn curved green picket border rail starting clear of South forecourt (33_)
    const railPts=[[-17.8,8.8],[-16.2,16.5],[-13.5,24.2],[-10.5,29.5]];
    for(let i=0;i<railPts.length-1;i++){
      const re=edge(railPts[i],railPts[i+1]);
      re.panel(ground,parkGreen,0,0.46,0,re.w,0.05,0.045);
      re.panel(ground,parkGreen,0,0.18,0,re.w,0.05,0.045);
      const np=Math.max(4,Math.round(re.w/0.45));
      for(let j=0;j<=np;j++) re.panel(ground,parkGreen,-re.w/2+re.w*j/np,0.35,0,0.06,0.70,0.035);
    }

    // (i) White rainwater downpipes along inner veranda walls (38_, 50_, 54_)
    for(const [dx,dz] of [[X0+3.25,Z1-3.15],[X0+12.2,Z1-3.15],[X1-3.25,Z1-3.15],[-12.6,Z0+0.15],[+4.1,Z0+0.15]]){
      tube(body,trim,dx,5.4,dz,0.055,10.4,0.055,8);
    }

    // (j) Warm veranda ceiling lights & K.S. Lo Gallery warm evening glow (for night view!)
    for(let i=0;i<9;i++){
      const cx=(southCols[i]+southCols[i+1])/2;
      if(i!==4){
        const g0=new T.Mesh(new T.SphereGeometry(0.11,8,8),warmGlow);
        g0.position.set(cx,Y.gfSoffit-0.10,Z1-1.55);
        body.add(g0);
      }
      const g1=new T.Mesh(new T.SphereGeometry(0.11,8,8),warmGlow);
      g1.position.set(cx,Y.f1Soffit-0.10,Z1-1.55);
      body.add(g1);
    }
    for(let i=0;i<5;i++){
      const cx=nCols[i]+northBayW/2;
      const gn=new T.Mesh(new T.SphereGeometry(0.11,8,8),warmGlow);
      gn.position.set(cx,Y.gfSoffit-0.10,Z0+1.55);
      body.add(gn);
    }
    // Classic Hong Kong Park cylindrical matte-black path bollard & standard lamps (52_, 53_)
    for(const [lx,lz] of [[-17.5,2.5],[-5.5,6.8],[1.5,14.5],[14.2,43.0],[17.8,56.5]]){
      tube(ground,fasciaDark,lx,1.95,lz,0.065,3.90,0.055,10);
      tube(ground,fasciaDark,lx,4.02,lz,0.28,0.26,0.34,12);
      tube(ground,warmGlow,lx,3.82,lz,0.16,0.22,0.12,10);
    }

    // Contact shadows grounding Flagstaff House, pavilion & K.S. Lo Gallery
    hk.contact(ground,MX,0.03,MZ,36.5,25.0,.36);
    hk.contact(ground,7.4,0.03,35.3,20.2,16.0,.32);
    hk.contact(ground,ksOrigin[0],0.03,ksOrigin[1],18.0,15.0,.34);
  }

  return {addDoric,addIonic,addBalustrade,addEntrancePortal,addChimneys,addKSLoSignage,addSiteDetails};
};
