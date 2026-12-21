// Close exterior ("mapExterior") and single-model viewer share identical Blender 5.2.6 LTS
// sculpted neoclassical granite & Edwardian cast-iron geometries, GLSL stone/tile/water shaders,
// permanent bilingual heritage signage, coastal riprap boulders, and Stanley waterfront fittings.
window.murrayHouseDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,edge,body,base,roof,ground}=kit;
  const {
    graniteAshlar,graniteCol,graniteTrim,graniteDark,plasterWall,mahogany,ironDark,
    tileRoof,tileHip,ridgeBuff,promPave,promDark,checkerFloor,
    bpIron,bpRoofMat,bpCeiling,bpDeck,bpGranite,seaMat,boulderMat,boulderMid,boulderWarm,
    warmGlow,nightGlowMat,waterG,Y,
    mhX0,mhX1,mhZ0,mhZ1,eastCols,bpOrigin,bpAngle,bpPt
  }=ctx;

  // Instantiate all 8 reproducible Blender 5.2.6 LTS mesh factories (ZERO distant leakage!)
  const doricGeo=window.mhDoricColumn(T);
  const ionicGeo=window.mhIonicColumn(T);
  const railGeo=window.mhRailing(T);
  const chimneyGeo=window.mhChimney(T);
  const urnGeo=window.mhUrn(T);
  const bpColGeo=window.bpIronColumn(T);
  const bpArchGeo=window.bpSpandrelArch(T);
  const boulderGeo=window.mhStanleyBoulder(T);

  const lampGreen=mat(0x1f4936,.44,.32);
  const hydrantRed=mat(0x9f221e,.42,.18);
  const marineYellow=mat(0xdfbe22,.56,.05);
  const lifebuoyRed=mat(0xc83228,.54,.06);
  const lifebuoyWhite=mat(0xeeeae2,.65,.04);
  const binOrange=mat(0xd45a1e,.54,.08);
  const benchWood=mat(0x6e482c,.72,.04);
  const beaconWhite=mat(0xedece6,.58,.06);
  const steelPost=metal(0xbcc4c8,.46);
  const shrubGreen=mat(0x315928,.94,.01);
  const flowerPink=mat(0xd44b85,.78,.02);
  const flowerBlue=mat(0x7c8be0,.78,.02);
  const flowerLilac=mat(0xb27ce0,.78,.02);

  // Metre-scale procedural GLSL surface finishes (identical in mapExterior & viewer)
  const noise=`float hkNoise(vec2 p);
  float mhGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;

  // 1. Rusticated Hong Kong grey-buff granite ashlar masonry courses (G/F piers & stair plinths)
  hk.shader(graniteAshlar,"mh-ashlar",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float row=floor(q.y/0.46);
    float col=floor((q.x+mod(row,2.)*0.48)/0.96);
    vec2 f=vec2(fract((q.x+mod(row,2.)*0.48)/0.96),fract(q.y/0.46));
    float joint=smoothstep(0.0,0.032,f.x)*smoothstep(0.0,0.032,1.-f.x)*
                smoothstep(0.0,0.055,f.y)*smoothstep(0.0,0.055,1.-f.y);
    float blk=mhGrain(vec2(col*3.1,row*7.3))*.12;
    float speck=mhGrain(q*62.)*.16+mhGrain(q*18.)*.08;
    float damp=exp(-max(hkPos.y-4.75,0.)*1.2)*.07;
    outgoingLight*=(.86+.14*joint)*(1.+blk+speck-damp);
  `,{},noise);

  // 2. Monolithic HK granite columns, entablatures & parapets
  for(const m of [graniteCol,graniteTrim,graniteDark]){
    hk.shader(m,"mh-granite",`
      vec2 q=vec2(hkPos.x*1.8+hkPos.z*1.8,hkPos.y);
      float speck=mhGrain(q*76.)*.18+mhGrain(q*22.)*.09;
      float streak=mhGrain(q*vec2(2.6,.42))*.06;
      outgoingLight*=.96+speck+streak;
    `,{},noise);
  }

  // 3. Horizontally-coursed buff granite entrance walls of Blake Pier
  hk.shader(bpGranite,"bp-granite-wall",`
    vec2 q=vec2(hkPos.x*1.1+hkPos.z*1.1,hkPos.y);
    float fy=fract(q.y/0.34);
    float hline=smoothstep(0.0,0.06,fy)*smoothstep(0.0,0.06,1.-fy);
    float fx=fract((q.x+floor(q.y/0.34)*0.45)/1.10);
    float vline=smoothstep(0.0,0.025,fx)*smoothstep(0.0,0.025,1.-fx);
    float speck=mhGrain(q*68.)*.18+mhGrain(q*14.)*.10;
    float weather=mhGrain(q*vec2(1.4,0.35))*.09;
    outgoingLight*=(.86+.14*hline*vline)*(1.+speck+weather);
  `,{},noise);

  // 4. Diagonal black-and-white veranda checkerboard granite floor (G/F, 1/F, 2/F)
  hk.shader(checkerFloor,"mh-checker",`
    vec2 p=hkPos.xz;
    vec2 d=vec2(p.x+p.y,p.x-p.y)*1.28;
    vec2 c=floor(d);
    float chk=mod(c.x+c.y,2.0);
    vec2 f=fract(d);
    float grout=step(0.03,f.x)*step(0.03,f.y);
    vec3 colTile=mix(vec3(0.22,0.23,0.25),vec3(0.84,0.82,0.77),chk);
    float grit=mhGrain(p*28.)*.07;
    outgoingLight=outgoingLight*colTile*(.90+.10*grout+grit);
  `,{},noise);

  // 5. Murray House Chinese pan-and-roll dark reddish-brown clay tiles
  hk.shader(tileRoof,"mh-tiles",`
    vec2 q=hkPos.xz;
    float rollX=sin(q.x*25.0)*.14;
    float rollZ=sin(q.y*25.0)*.05;
    float lap=sin((q.x+q.y)*11.0)*.03;
    float kiln=mhGrain(q*2.6)*.14+mhGrain(q*11.0)*.08;
    outgoingLight*=.96+rollX+rollZ+lap+kiln;
  `,{},noise);

  // 6. Blake Pier dark charcoal ribbed Edwardian canopy roof
  hk.shader(bpRoofMat,"bp-roof-rib",`
    vec2 p=hkPos.xz;
    float u=p.x*(-0.8474)+p.y*(0.5310);
    float v=p.x*(0.5273)+p.y*(0.8497);
    float rib=sin(u*28.0)*.14+sin(v*28.0)*.06;
    float patina=mhGrain(p*4.5)*.09;
    outgoingLight*=.98+rib+patina;
  `,{},noise);

  // 7. Promenade buff granite grid paving
  hk.shader(promPave,"mh-prom-pave",`
    vec2 q=hkPos.xz*0.85;
    vec2 f=fract(q);
    float j=step(0.028,f.x)*step(0.028,f.y);
    float tone=mhGrain(floor(q))*.09+mhGrain(q*14.)*.06;
    outgoingLight*=(.90+.10*j)+tone;
  `,{},noise);

  // 8. Coastal granite riprap boulder crystal texture across all 3 natural granite mineral shades
  for(const bm of [boulderMat,boulderMid,boulderWarm]){
    hk.shader(bm,"mh-boulder",`
      vec2 q=vec2(hkPos.x*1.7+hkPos.z*1.3,hkPos.y*2.1);
      float speck=mhGrain(q*44.)*.22+mhGrain(q*9.)*.14;
      float tide=smoothstep(1.3,0.15,hkPos.y)*0.24;
      outgoingLight*=(.95+speck)*(1.-tide);
    `,{},noise);
  }

  // 9. Stanley Bay turquoise-emerald coastal water shimmer with organic soft radial horizon fade (viewer only)
  hk.shader(seaMat,"mh-sea",`
    vec2 q=hkPos.xz;
    float w1=sin(q.x*0.9+q.y*0.65)*0.045+sin(q.x*2.1-q.y*1.7)*0.025;
    float foam=smoothstep(0.55,0.92,mhGrain(q*0.45)+0.5)*0.06;
    outgoingLight*=1.0+w1+foam;
    vec2 dp=(q-vec2(-34.,28.))/vec2(92.,74.);
    diffuseColor.a*=smoothstep(1.02,0.72,length(dp));
  `,{},noise);

  // Permanent signage canvas plate helper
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

  // Blender sculpted instancing hooks (mounted identically in mapExterior & viewer!)
  function addDoric(parent,material,x,y,z,scaleR,h,rotY=0){
    emit(parent,material,doricGeo,x,y,z,scaleR,h/3.80,scaleR,rotY);
  }
  function addIonic(parent,material,x,y,z,scaleR,h,rotY=0){
    emit(parent,material,ionicGeo,x,y,z,scaleR,h/3.75,scaleR,rotY);
  }
  function addRailing(parent,material,x,y,z,span,rotY=0,rotZ=0){
    const mesh=new T.Mesh(railGeo,material);
    mesh.position.set(x,y,z);
    mesh.rotation.order="YXZ";
    mesh.rotation.y=rotY;
    mesh.rotation.z=rotZ;
    mesh.scale.set(span/3.0,1,1);
    mesh.castShadow=mesh.receiveShadow=true;
    parent.add(mesh);
  }
  function addRailingInst(parent,material,x,y,z,span,rotY=0){
    emit(parent,material,railGeo,x,y,z,span/3.0,1,1,rotY);
  }
  function addChimney(parent,material,x,y,z,rotY=0,scale=1.0){
    emit(parent,material,chimneyGeo,x,y,z,scale,scale,scale,rotY);
  }
  function addUrn(parent,material,x,y,z,scale=1.0,withFlowers=true){
    emit(parent,material,urnGeo,x,y,z,scale,scale,scale,0);
    if(withFlowers){
      const tuft=new T.IcosahedronGeometry(1,1);
      emit(parent,shrubGreen,tuft,x,y+0.88*scale,z,0.34*scale,0.28*scale,0.34*scale,0.4);
      for(let k=0;k<8;k++){
        const a=k*pi/4;
        emit(parent,flowerPink,tuft,x+Math.cos(a)*0.36*scale,y+0.78*scale,z+Math.sin(a)*0.36*scale,0.13*scale,0.10*scale,0.13*scale,a);
      }
    }
  }
  function addBpCol(parent,material,x,y,z,h=3.82,rotY=0){
    emit(parent,material,bpColGeo,x,y,z,1,h/3.82,1,rotY);
  }
  function addBpArch(parent,material,x,y,z,span,rotY=0,scaleY=1.0){
    emit(parent,material,bpArchGeo,x,y,z,span/3.10,scaleY,1,rotY);
  }
  function addBoulder(parent,material,x,y,z,sx,sy,sz,rotY=0){
    emit(parent,material,boulderGeo,x,y,z,sx,sy,sz,rotY);
  }

  function addSiteDetails(){
    // ------------------------------------------------------------------
    // 1. PERMANENT HERITAGE SIGNAGE (100% verified from 2015–2026 photos!)
    // ------------------------------------------------------------------

    // (a) Blake Pier at Stanley right-hand granite entrance wall engraving (16.jpg!)
    //     Located on the landward face of the SW entrance monolith facing pedestrians arriving from Murray House
    const bpSignP=bpPt(-61.05, -4.35, Y.prom+1.62);
    // Face pointing back along -uL (toward Murray House promenade, yaw = bpAngle + pi/2? Let's align via edge!)
    const signA=bpPt(-61.05, -2.55, 0), signB=bpPt(-61.05, -6.15, 0);
    const signEdge=edge([signA[0],signA[2]],[signB[0],signB[2]]);
    {
      const tex=hk.canvas(768,384,(c,w,h)=>{
        c.fillStyle="#c5beaf";c.fillRect(0,0,w,h);
        // Subtle matching granite block courses & mineral speckles
        c.strokeStyle="rgba(75,70,62,0.34)";c.lineWidth=3;
        for(let yy=48;yy<h;yy+=86){c.beginPath();c.moveTo(0,yy);c.lineTo(w,yy);c.stroke();}
        for(let xx=90;xx<w;xx+=190){c.beginPath();c.moveTo(xx,0);c.lineTo(xx,h);c.stroke();}
        const rngS=hk.rng(20070731);
        for(let i=0;i<2400;i++){
          c.fillStyle=i%2?"rgba(60,55,48,0.11)":"rgba(245,242,234,0.11)";
          c.fillRect(rngS()*w,rngS()*h,2.5,2.5);
        }
        // Recessed shadow + crisp dimensional charcoal-bronze lettering matching 16.jpg
        c.textAlign="center";c.textBaseline="middle";
        c.font="700 54px 'Noto Sans TC','PingFang HK',sans-serif";
        c.fillStyle="rgba(35,34,30,0.45)";
        c.fillText("赤  柱  卜  公  碼  頭",w/2+3,h*0.36+3);
        c.fillStyle="#45443e";
        c.fillText("赤  柱  卜  公  碼  頭",w/2,h*0.36);
        c.font="600 38px 'Trebuchet MS','Helvetica Neue',sans-serif";
        c.fillStyle="rgba(35,34,30,0.42)";
        c.fillText("BLAKE  PIER  AT  STANLEY",w/2+2,h*0.64+2);
        c.fillStyle="#494740";
        c.fillText("BLAKE  PIER  AT  STANLEY",w/2,h*0.64);
      });
      const mSign=new T.MeshStandardMaterial({map:tex,roughness:.78,metalness:.06});
      signEdge.panel(body,mSign,0,Y.prom+1.65,0.04,3.55,1.78,0.06);
    }

    // (b) Murray House NE corner granite flowerbed circular navy sign ("MURRAY HOUSE / Stanley Plaza", 15.jpg, mh_2025_dec.jpg)
    const bedX=mhX1+3.25, bedZ=mhZ1-3.4;
    // Raised rectangular granite planter box on the NE terrace
    box(ground,graniteAshlar,bedX,Y.prom+0.55,bedZ,2.45,1.10,6.60);
    box(ground,graniteTrim,bedX,Y.prom+1.14,bedZ,2.62,0.10,6.78);
    // Lush dark-green hydrangea foliage cushion studded with fine natural blue/lilac/pink floret clusters (15.jpg!)
    const tuft=new T.IcosahedronGeometry(1,1);
    box(ground,shrubGreen,bedX,Y.prom+1.26,bedZ,2.05,0.22,6.05);
    const flowerCols=[flowerBlue,flowerLilac,flowerPink,flowerBlue,flowerLilac];
    for(let k=0;k<46;k++){
      const row=k%4, col=Math.floor(k/4);
      const fx=bedX-0.78+row*0.52+((col%2)*0.12-0.06);
      const fz=bedZ-2.75+(col/11)*5.50+((row%2)*0.14-0.07);
      const r=0.17+(k%3)*0.04;
      emit(ground,shrubGreen,tuft,fx,Y.prom+1.34,fz,r*1.15,r*0.72,r*1.15,k*0.6);
      emit(ground,flowerCols[k%5],tuft,fx,Y.prom+1.44+(k%2)*0.04,fz,r,r*0.65,r,k*1.1);
    }
    // Navy circular speech-bubble heritage marker ("MURRAY HOUSE" + "美利樓") standing clearly above NE end of flowerbed
    // Uses upright CircleGeometry faces on front & back of a cylinder rim so lettering is guaranteed 100% upright!
    const mhDiscTex=hk.canvas(384,384,(c,w,h)=>{
      c.fillStyle="#1f4d6b";c.fillRect(0,0,w,h);
      c.strokeStyle="#6da6c4";c.lineWidth=10;
      c.beginPath();c.arc(w/2,h/2,w*0.46,0,Math.PI*2);c.stroke();
      c.fillStyle="#f2f6f8";c.textAlign="center";c.textBaseline="middle";
      c.font="700 54px 'Helvetica Neue',Arial,sans-serif";
      c.fillText("MURRAY",w/2,h*0.40);
      c.fillText("HOUSE",w/2,h*0.56);
      c.font="600 28px 'Noto Sans TC',sans-serif";
      c.fillStyle="#cbe2ef";
      c.fillText("美 利 樓",w/2,h*0.75);
    });
    const mhDiscFaceMat=new T.MeshStandardMaterial({map:mhDiscTex,roughness:.36,metalness:.22});
    const mhRimMat=mat(0x183c54,.42,.26);
    const discG=new T.Group();
    discG.position.set(bedX+0.55,Y.prom+2.05,bedZ+2.15);
    discG.rotation.y=pi/2-0.42; // faces NE toward arriving pedestrians (15.jpg!)
    const rim=new T.Mesh(new T.CylinderGeometry(0.68,0.68,0.10,28),mhRimMat);
    rim.rotation.x=pi/2;
    const fFront=new T.Mesh(new T.CircleGeometry(0.67,28),mhDiscFaceMat);
    fFront.position.z=0.052;
    const fBack=new T.Mesh(new T.CircleGeometry(0.67,28),mhDiscFaceMat);
    fBack.position.z=-0.052;fBack.rotation.y=pi;
    discG.add(rim,fFront,fBack);
    body.add(discG);
    box(body,ironDark,bedX+0.55,Y.prom+1.45,bedZ+2.15,0.12,0.65,0.16,pi/2-0.42);

    // (c) Permanent silver/blue street address plaque ("23 佳美道 美利樓 / Carmel Road, Murray House", mh_west_or_side4.jpg, 15.jpg)
    //     Mounted flush on the outer +X (North) face of the stair-foot granite pier (bPierX=16.15, halfW=0.525 -> x=16.695)
    signPlate(body,16.695,Y.prom+1.06,mhZ1+4.57,pi/2,0.72,0.72,(c,w,h)=>{
      c.fillStyle="#ced2d4";c.fillRect(0,0,w,h);
      c.strokeStyle="#8b9296";c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#244f82";c.textAlign="center";c.textBaseline="middle";
      c.font="700 32px 'Noto Sans TC',sans-serif";
      c.fillText("佳美道 美利樓",w/2,h*0.14);
      c.font="600 26px Arial,sans-serif";
      c.fillText("Carmel Road, Murray House",w/2,h*0.26);
      c.font="700 176px 'Trebuchet MS',sans-serif";
      c.fillText("23",w/2,h*0.58);
      c.font="700 32px 'Noto Sans TC',sans-serif";
      c.fillText("赤柱廣場 Stanley Plaza",w/2,h*0.86);
    },.38,.35,0.03);

    // (d) 2001 Black Marble & Gold Commemorative Opening Plaque centered solidly on G/F granite pier eastCols[15]=23.85 (mh_west_or_side3.jpg, 15.jpg)
    signPlate(body,eastCols[15],Y.podium+1.65,mhZ1+0.025,0,1.05,0.74,(c,w,h)=>{
      c.fillStyle="#14181c";c.fillRect(0,0,w,h);
      c.strokeStyle="#d6b45c";c.lineWidth=8;c.strokeRect(18,18,w-36,h-36);
      c.fillStyle="#e2c26b";c.textAlign="center";
      c.font="600 24px Georgia,serif";
      c.fillText("This plaque was unveiled by",w*0.37,h*0.24);
      c.font="700 25px Georgia,serif";
      c.fillText("MR TONY J A MILLER, JP",w*0.37,h*0.36);
      c.font="600 22px Georgia,serif";
      c.fillText("to commemorate the opening",w*0.37,h*0.49);
      c.font="700 30px Georgia,serif";
      c.fillText("MURRAY HOUSE",w*0.37,h*0.62);
      c.font="600 20px Georgia,serif";
      c.fillText("in Stanley on 2 April 2001",w*0.37,h*0.74);
      c.font="700 22px 'Noto Sans TC',serif";
      c.fillText("香港房屋委員會",w*0.50,h*0.87);
      // Right vertical Chinese inscription
      const cols=["美利樓於赤柱重建落成啟用","房屋署署長苗學禮","親臨揭幕","是以刊石昭銘其盛"];
      c.font="600 22px 'Noto Serif TC',serif";
      cols.forEach((line,ci)=>{
        const lx=w*0.86-ci*32;
        for(let ri=0;ri<line.length;ri++) c.fillText(line[ri],lx,h*0.20+ri*24);
      });
    },.22,.32,0.04);

    // (e) Yellow HK Marine Department Public Pier Notice Boards beside Blake Pier landing steps (21.jpg!)
    for(const side of [-1, 1]){
      const npA=bpPt(side>0?-6.2:-8.6, side*7.02, 0), npB=bpPt(side>0?-8.6:-6.2, side*7.02, 0);
      const ne=edge([npA[0],npA[2]],[npB[0],npB[2]]);
      const tex=hk.canvas(384,256,(c,w,h)=>{
        c.fillStyle="#e4c125";c.fillRect(0,0,w,h);
        c.strokeStyle="#222";c.lineWidth=10;c.strokeRect(8,8,w-16,h-16);
        c.fillStyle="#181818";c.textAlign="center";
        c.font="700 34px Arial,sans-serif";
        c.fillText("NOTICE  告示",w/2,52);
        c.font="600 22px 'Noto Sans TC',sans-serif";
        c.fillText("赤柱卜公碼頭公眾上落處",w/2,102);
        c.fillText("BLAKE PIER AT STANLEY",w/2,142);
        c.font="500 18px sans-serif";
        c.fillText("PUBLIC LANDING STEPS · MARINE DEPT",w/2,188);
        c.fillText("切勿妨礙船隻靠泊及乘客上落",w/2,222);
      });
      const nm=new T.MeshStandardMaterial({map:tex,roughness:.52,metalness:.08});
      ne.panel(body,nm,0,Y.pierDeck-0.72,0.05,2.05,1.32,0.05);
    }

    // ------------------------------------------------------------------
    // 2. MURRAY HOUSE COLONIAL SITE DETAILS (lamps, hydrant, hanging lanterns)
    // ------------------------------------------------------------------
    // Victorian green twin-globe promenade streetlamps lining the East terrace (mh_west_or_side4.jpg, 15.jpg)
    for(const lx of [-24.5, -16.2, -7.8, 7.8, 16.2, 24.5]){
      const lz=mhZ1+6.2;
      tube(ground,lampGreen,lx,Y.prom+2.15,lz,0.07,4.30,0.11,10);
      tube(ground,lampGreen,lx,Y.prom+0.42,lz,0.14,0.84,0.17,10);
      // Twin curved cross-arm & globes
      box(ground,lampGreen,lx,Y.prom+4.15,lz,1.24,0.07,0.07);
      for(const dx of [-0.56, 0.56]){
        tube(ground,lampGreen,lx+dx,Y.prom+4.04,lz,0.22,0.10,0.06,10);
        const globe=new T.Mesh(new T.SphereGeometry(0.17,10,8),warmGlow);
        globe.position.set(lx+dx,Y.prom+3.86,lz);
        ground.add(globe);
      }
    }

    // Classic red Hong Kong pillar fire hydrant on the NE granite plaza (mh_2026_aug.jpg, mh_beach.jpg)
    {
      const hx=mhX1+6.8, hz=mhZ1+1.8;
      tube(ground,hydrantRed,hx,Y.prom+0.44,hz,0.13,0.88,0.15,12);
      tube(ground,hydrantRed,hx,Y.prom+0.92,hz,0.16,0.10,0.10,12);
      box(ground,hydrantRed,hx,Y.prom+0.64,hz,0.38,0.11,0.11);
    }

    // Hanging Victorian black iron pendant lanterns down Murray House's East 1/F & 2/F verandas (mh_1f_outside.jpg)
    for(let i=0;i<eastCols.length-1;i+=2){
      const cx=(eastCols[i]+eastCols[i+1])/2;
      for(const fy of [Y.f1Deck+3.35, Y.f2Deck+3.30]){
        tube(body,ironDark,cx,fy+0.24,mhZ1-1.45,0.018,0.48,0.018,6);
        box(body,warmGlow,cx,fy-0.06,mhZ1-1.45,0.20,0.26,0.20);
        box(body,ironDark,cx,fy+0.09,mhZ1-1.45,0.26,0.05,0.26);
      }
    }

    // Black gooseneck carriage wall lamps along G/F East arcade interior wall (mh_gf_corridor.jpg)
    // Mounted strictly flush on the inner core wall (or recessed atrium wall z=4.62 inside central 3 bays!)
    for(let i=0;i<eastCols.length;i+=2){
      const lx=eastCols[i];
      if(lx<mhX0+3.4||lx>mhX1-3.4) continue;
      const lz=Math.abs(lx)<5.8?4.62:mhZ1-2.85;
      box(body,ironDark,lx,Y.podium+2.75,lz,0.08,0.28,0.26);
      const bulb=new T.Mesh(new T.SphereGeometry(0.11,8,6),warmGlow);
      bulb.position.set(lx,Y.podium+2.64,lz+0.19);
      body.add(bulb);
    }

    // ------------------------------------------------------------------
    // 3. BLAKE PIER DECK FITTINGS (benches, bollards, beacon, lifebuoys, lanterns)
    // ------------------------------------------------------------------
    // Hanging Victorian hexagonal pendant lanterns strictly inside the gable main span (s in [-10.5..+10.5], zero hip-roof piercing!)
    for(const s of [-10.5, -5.25, 0.0, 5.25, 10.5]){
      const ly=Y.pierDeck+5.45; // lantern center at 8.70 m; rod anchored cleanly to timber ridge ceiling at 11.08 m (< outer 11.30 m!)
      const rodBot=ly+0.12, rodTop=Y.bpRidge-0.22;
      const lp=bpPt(s, 0, ly);
      const rp=bpPt(s, 0, (rodBot+rodTop)/2);
      tube(body,bpIron,rp[0],rp[1],rp[2],0.022,rodTop-rodBot,0.022,6);
      box(body,warmGlow,lp[0],lp[1]-0.05,lp[2],0.26,0.34,0.26,bpAngle);
      box(body,bpIron,lp[0],lp[1]+0.14,lp[2],0.34,0.06,0.34,bpAngle);
    }

    // Timber-slat & cast-iron park benches tucked along both sides of Blake Pier (bp_inside.jpg, 21.jpg)
    // Backrests offset to outer edge (w = side*4.26) and supported solidly by full-height rear cast-iron end stanchions + armrests!
    for(const side of [-1, 1]){
      for(const s of [-10.5, -4.3, 1.9, 8.1]){
        const bp0=bpPt(s, side*4.05, Y.pierDeck);
        const bpBack=bpPt(s, side*4.26, Y.pierDeck);
        box(body,benchWood,bp0[0],bp0[1]+0.45,bp0[2],1.75,0.06,0.48,bpAngle);
        box(body,benchWood,bpBack[0],bpBack[1]+0.78,bpBack[2],1.75,0.26,0.06,bpAngle);
        for(const ds of [-0.74, 0.74]){
          const lg=bpPt(s+ds, side*4.05, Y.pierDeck+0.24);
          box(body,bpIron,lg[0],lg[1],lg[2],0.07,0.48,0.48,bpAngle);
          // Full-height rear iron stanchion rising solidly from pier deck through seat to top of backrest
          const post=bpPt(s+ds, side*4.26, Y.pierDeck+0.46);
          box(body,bpIron,post[0],post[1],post[2],0.07,0.92,0.07,bpAngle);
          // Cast-iron side armrest tying front edge to rear stanchion
          const arm=bpPt(s+ds, side*4.06, Y.pierDeck+0.63);
          box(body,bpIron,arm[0],arm[1],arm[2],0.06,0.05,0.46,bpAngle);
        }
      }
    }

    // Black cylindrical cast-iron marine mooring bollards around the pier head perimeter (21.jpg, 19.jpg)
    for(const side of [-1, 1]){
      for(const s of [-16.0, -10.0, -2.0, 5.5, 12.5, 17.2]){
        const mp=bpPt(s, side*6.45, Y.pierDeck);
        tube(body,bpIron,mp[0],mp[1]+0.24,mp[2],0.14,0.48,0.16,10);
        tube(body,bpIron,mp[0],mp[1]+0.49,mp[2],0.19,0.08,0.19,10);
      }
    }

    // White coastal marine navigation beacon mast at seaward end corner of Blake Pier (21.jpg left, bp_dec2017.jpg left!)
    {
      const bc=bpPt(17.1, 4.95, Y.pierDeck);
      tube(body,beaconWhite,bc[0],bc[1]+0.55,bc[2],0.24,1.10,0.30,12);
      tube(body,beaconWhite,bc[0],bc[1]+1.85,bc[2],0.14,1.65,0.20,12);
      box(body,beaconWhite,bc[0],bc[1]+2.20,bc[2],0.78,0.12,0.14,bpAngle);
      tube(body,lifebuoyRed,bc[0],bc[1]+2.85,bc[2],0.13,0.34,0.13,10);
      const topLight=new T.Mesh(new T.SphereGeometry(0.11,8,6),warmGlow);
      topLight.position.set(bc[0],bc[1]+3.12,bc[2]);
      body.add(topLight);
    }

    // Red-and-white marine lifebuoy rings mounted on perimeter railing (21.jpg, bp_inside.jpg)
    for(const [s, side] of [[10.5, 1], [-12.0, -1]]){
      const lb=bpPt(s, side*6.75, Y.pierDeck+0.68);
      const ring=new T.Mesh(new T.TorusGeometry(0.32,0.085,8,16),lifebuoyRed);
      ring.position.set(lb[0],lb[1],lb[2]);
      ring.rotation.y=bpAngle;
      body.add(ring);
    }

    // Classic Hong Kong orange domed litter bins near Blake Pier entry (bp_inside.jpg left, 21.jpg right)
    for(const [s, side] of [[-16.2, 1], [-16.2, -1]]){
      const op=bpPt(s, side*4.95, Y.pierDeck);
      tube(body,binOrange,op[0],op[1]+0.46,op[2],0.25,0.92,0.24,12);
      const dome=new T.Mesh(new T.SphereGeometry(0.25,10,6,0,pi*2,0,pi/2),binOrange);
      dome.position.set(op[0],op[1]+0.90,op[2]);
      body.add(dome);
    }

    // Stainless steel handrails on Blake Pier's recessed landing steps (21.jpg!)
    for(const side of [-1, 1]){
      const stTop=bpPt(-9.2, side*6.85, Y.pierDeck+0.92);
      const stBot=bpPt(-14.6, side*6.85, 1.35);
      beam(body,steelPost,stTop,stBot,0.045,0.045);
      const stTop2=bpPt(-9.2, side*5.65, Y.pierDeck+0.92);
      const stBot2=bpPt(-14.6, side*5.65, 1.35);
      beam(body,steelPost,stTop2,stBot2,0.045,0.045);
    }
  }

  return {
    addDoric,addIonic,addRailing,addRailingInst,addChimney,addUrn,
    addBpCol,addBpArch,addBoulder,addSiteDetails
  };
};
