// Close exterior ("mapExterior") and single-model viewer share identical Blender sculpted
// meshes (42 instances across 6 recipes), GLSL stucco/red-brick/terracotta finishes,
// verified permanent heritage signage, original opera placeholder posters, and streetscape.
window.ymtTheatreDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,face,body,base,roof,ground}=kit;
  const {
    stucco,stuccoTrim,stuccoShade,plinth,darkRoof,roofRib,flatRoof,darkMetal,louverDark,
    bronzeMetal,whiteSteel,stainless,doorGlass,canopyGlass,rearGlass,innerDark,warmGlow,
    redBrick,redBrickDark,granite,terraRoof,terraRidge,castIron,shutterDark,woodWhite,
    woodDoor,ironRail,brickWinGlass,plazaPave,redPave,asphalt,concreteRd,curbGrey,
    T_CX,T_HW,T_ZN,T_ZS,T_FOYER_Z,T_BACK_Z,T_EAVE,T_RIDGE,
    R_CX,R_HW,R_ZN,R_ZS,R_GF,R_EAVE,R_RIDGE,R_VER_D,
    tFront,tWest,tEast,tSouth,rWest,rEast,rNorth,rSouth
  }=ctx;

  // Instantiate all 6 reproducible Blender 5.2.6 LTS sculpted geometries
  const frontPedimentGeo=window.ymtFrontPediment(T);
  const maskColumnGeo=window.ymtMaskColumn(T);
  const ridgeVentGeo=window.ymtRidgeVent(T);
  const sconceLampGeo=window.ymtSconceLamp(T);
  const brickArchGeo=window.ymtBrickArch(T);
  const rainHopperGeo=window.ymtRainHopper(T);

  const redPaint=mat(0xc22b26,.46,.12);
  const yellowPaint=mat(0xdcb83c,.78,.02);
  const greenPole=metal(0x28694a,.36);
  const lampGrey=metal(0x6e757a,.34);
  const lampGlow=mat(0xffebc2,.35,0,{emissive:0xffd480,emissiveIntensity:.55});
  const signBlue=mat(0x1f558c,.46,.08);
  const plaqueGold=metal(0x8e7242,.44);

  // Metre-scale procedural GLSL finishes (stable in mapExterior & viewer coordinates)
  const noise=`float hkNoise(vec2 p);
  float ymtG(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;

  // Cream 1930 Art Deco stucco with fine sand-plaster grain & subtle subtropical rain wash
  for(const m of [stucco,stuccoTrim,stuccoShade]){
    hk.shader(m,"ymtt-stucco",`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float grit=ymtG(q*58.)*.14+ymtG(q*14.)*.07;
      float wash=.5+ymtG(q*vec2(4.6,.42));
      float damp=exp(-max(q.y-.65,0.)*1.2);
      outgoingLight*=1.+grit-.045*wash-.10*damp*wash;
    `,{},noise);
  }

  // Authentic 1895 Victorian fair-faced Flemish/English-bond red brickwork with mortar joints & kiln variation
  for(const m of [redBrick,redBrickDark]){
    hk.shader(m,"ymtt-brick",`
      float u=hkPos.x+hkPos.z, v=hkPos.y;
      float row=floor(v/0.075);
      float col=floor((u+mod(row,2.)*0.115)/0.23);
      vec2 f=vec2(fract((u+mod(row,2.)*0.115)/0.23),fract(v/0.075));
      float mortar=step(f.x,0.045)+step(f.y,0.12);
      float tone=hkNoise(vec2(col*1.7,row*3.1))-.5;
      float weather=ymtG(vec2(u*1.8,v*.45))*.18;
      float moss=exp(-max(v,0.)*1.6)*max(0.,ymtG(vec2(u*3.2,v*1.4)))*.28;
      vec3 brickTint=vec3(1.+tone*.28+weather, 1.+tone*.16+weather*.8-moss, 1.+tone*.08+weather*.6-moss);
      outgoingLight=mix(outgoingLight*brickTint, outgoingLight*vec3(1.18,1.15,1.08), clamp(mortar,0.,1.)*.55);
    `,{},noise);
  }

  // Dressed HK granite ashlar speckle
  hk.shader(granite,"ymtt-granite",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float sp=ymtG(q*85.)*.22+ymtG(q*18.)*.09;
    outgoingLight*=.98+sp;
  `,{},noise);

  // Dark theatre pitched roof & terracotta Red Brick barrel tiles
  hk.shader(darkRoof,"ymtt-darkroof",`
    vec2 q=hkPos.xz;
    float mott=ymtG(q*3.2)*.14+ymtG(q*16.)*.10;
    outgoingLight*=.96+mott;
  `,{},noise);
  for(const m of [terraRoof,terraRidge]){
    hk.shader(m,"ymtt-terra",`
      vec2 q=hkPos.xz;
      float streak=ymtG(q*vec2(1.4,6.5))*.18+ymtG(q*22.)*.09;
      outgoingLight*=.95+streak;
    `,{},noise);
  }
  hk.shader(redPave,"ymtt-redpave",`
    vec2 q=hkPos.xz*4.5;
    vec2 i=floor(q),f=fract(q);
    float seam=step(f.x,.06)+step(f.y,.06);
    float tv=(hkNoise(i)-.5)*.18;
    outgoingLight*=1.+tv-clamp(seam,0.,1.)*.18;
  `,{},noise);
  for(const m of [asphalt,concreteRd]){
    hk.shader(m,"ymtt-asphalt",`
      vec2 q=hkPos.xz;
      outgoingLight*=.96+ymtG(q*40.)*.16+ymtG(q*2.2)*.08;
    `,{},noise);
  }

  // Helper: crisp canvas-textured architectural sign / plaque / original placeholder poster
  function signPlate(parent,e,u,y,t,w,h,paint,rough=.48,metalness=.08,dep=0.04,cw=512){
    const ch=Math.max(128,Math.round(cw*h/w));
    const tex=hk.canvas(cw,ch,paint);
    const m=new T.MeshStandardMaterial({map:tex,roughness:rough,metalness});
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,dep),m);
    mesh.position.set(...e.pt(u,y,t));
    mesh.rotation.y=e.r;
    mesh.castShadow=mesh.receiveShadow=true;
    parent.add(mesh);
    return mesh;
  }

  // Helper: original Cantonese opera placeholder poster (AGENTS.md L91 — never copy copyrighted third-party ads)
  function operaPoster(parent,e,u,y,t,w,h,variant){
    const pal=[
      {bg1:"#7a1f24",bg2:"#2e0d12",acc:"#e6be6c",title:"粵劇新秀演出系列",sub:"CANTONESE OPERA SHOWCASE",motif:"鳳冠折子戲"},
      {bg1:"#1d354f",bg2:"#0e1a29",acc:"#e4c274",title:"油麻地戲院梨園新聲",sub:"XIQU HERITAGE SEASON",motif:"經典名劇選段"},
      {bg1:"#612238",bg2:"#260c16",acc:"#f0cf82",title:"鑼鼓笙歌薪火傳承",sub:"TRADITIONAL CANTONESE OPERA",motif:"青年演員專場"},
      {bg1:"#294439",bg2:"#111e19",acc:"#e7c67b",title:"戲曲藝術推廣專場",sub:"YAU MA TEI THEATRE STAGE",motif:"古韻新姿匯演"}
    ][variant%4];
    // Thin white aluminum poster display frame
    e.panel(parent,woodWhite,u,y,t-0.015,w+0.12,h+0.12,0.045);
    signPlate(parent,e,u,y,t+0.015,w,h,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,0,H);
      g.addColorStop(0,pal.bg1);g.addColorStop(1,pal.bg2);
      c.fillStyle=g;c.fillRect(0,0,W,H);
      // Decorative traditional geometric stage curtain & cloud-scroll border
      c.strokeStyle=pal.acc;c.lineWidth=6;c.strokeRect(18,18,W-36,H-36);
      c.lineWidth=2;c.strokeRect(28,28,W-56,H-56);
      // Stylized circular golden moon/opera-headpiece emblem in center
      const cx=W/2,cy=H*0.40,r=Math.min(W,H)*0.24;
      c.fillStyle="rgba(235,195,110,0.16)";
      c.beginPath();c.arc(cx,cy,r*1.15,0,pi*2);c.fill();
      c.strokeStyle=pal.acc;c.lineWidth=5;
      c.beginPath();c.arc(cx,cy,r,0,pi*2);c.stroke();
      // Stylized theatrical pheasant feathers / water-sleeve arcs
      for(const s of [-1,1]){
        c.beginPath();
        c.moveTo(cx,cy+r*0.2);
        c.quadraticCurveTo(cx+s*r*1.05,cy-r*0.85,cx+s*r*1.35,cy-r*0.35);
        c.stroke();
        c.beginPath();
        c.moveTo(cx,cy+r*0.35);
        c.quadraticCurveTo(cx+s*r*0.75,cy-r*0.3,cx+s*r*0.95,cy+r*0.35);
        c.stroke();
      }
      // Subtle stylized crown motif inside circle
      c.fillStyle=pal.acc;
      c.beginPath();c.arc(cx,cy-r*0.18,r*0.18,0,pi*2);c.fill();
      for(let k=-2;k<=2;k++){
        c.beginPath();c.arc(cx+k*r*0.26,cy+r*0.12-Math.abs(k)*6,r*0.07,0,pi*2);c.fill();
      }
      // Original generic typography
      c.fillStyle="#f7eed8";c.textAlign="center";c.textBaseline="middle";
      c.font=`700 ${Math.round(W*0.095)}px "Noto Serif TC","PMingLiU",serif`;
      c.fillText(pal.title,cx,H*0.70);
      c.fillStyle=pal.acc;
      c.font=`600 ${Math.round(W*0.068)}px "Noto Serif TC",serif`;
      c.fillText(pal.motif,cx,H*0.80);
      c.fillStyle="rgba(247,238,216,0.82)";
      c.font=`600 ${Math.round(W*0.036)}px sans-serif`;
      c.fillText(pal.sub,cx,H*0.88);
    },.42,.04,0.03,384);
  }

  function decorate(){
    // =========================================================================
    // A. ALL 6 BLENDER 5.2.6 LTS SCULPTED ARCHITECTURAL COMPONENTS (42 INSTANCES)
    // =========================================================================

    // 1. Yau Ma Tei Theatre Stepped Art Deco / Dutch-Gable Front Pediment (x 1)
    emit(body,stucco,frontPedimentGeo,T_CX,5.30,T_ZN,1,1,1,0);

    // 2. Yau Ma Tei Theatre Classical Entrance Columns with Carved Comedy & Tragedy Masks (x 2)
    for(const s of [-1,1]){
      emit(base,stuccoTrim,maskColumnGeo,T_CX+s*2.62,0.65,23.08,1,1,1,0);
    }

    // 3. Yau Ma Tei Theatre Rooftop Conical-Cap Ridge Ventilator Cowls (x 6)
    for(const vz of [14.2,8.6,3.0,-2.6,-8.2,-13.4]){
      emit(roof,darkMetal,ridgeVentGeo,T_CX,T_RIDGE+0.08,vz,1,1,1,0);
    }

    // 4. Yau Ma Tei Theatre Vintage Gooseneck Wall Sconce Lamps on all 9 West & 9 East pilasters (x 18)
    const audLen=T_FOYER_Z-T_BACK_Z, bayW=audLen/8;
    for(let i=0;i<=8;i++){
      const pz=T_FOYER_Z-i*bayW;
      // West wall (Reclamation St, facing +X -> rotY = +pi/2)
      emit(body,darkMetal,sconceLampGeo,T_CX+T_HW+0.12,5.48,pz,1,1,1,pi/2);
      // East wall (facing -X -> rotY = -pi/2)
      emit(body,darkMetal,sconceLampGeo,T_CX-T_HW-0.12,5.48,pz,1,1,1,-pi/2);
    }

    // 5. Red Brick Building Moulded Double-Ring Victorian Verandah Arches (x 7: 5 West + 1 North + 1 South)
    const pierZs=[-10.98,-13.31,-15.64,-17.97,-20.30,-22.63];
    for(let i=0;i<5;i++){
      const bz=(pierZs[i]+pierZs[i+1])/2;
      emit(body,redBrick,brickArchGeo,R_CX+R_HW,5.90,bz,1,1,1,pi/2);
    }
    // North verandah wrap-around end arch (facing +Z -> rotY = 0, scaled cleanly to 1.44 m return bay)
    emit(body,redBrick,brickArchGeo,R_CX+R_HW-1.17,5.90,R_ZN,0.82,1,1,0);
    // South verandah wrap-around end arch (facing -Z -> rotY = pi)
    emit(body,redBrick,brickArchGeo,R_CX+R_HW-1.17,5.90,R_ZS,0.82,1,1,pi);

    // 6. Red Brick Building Ornate Victorian Cast-Iron Rainwater Hopper Heads & Downpipes (x 8 hoppers)
    // West Shanghai St facade (+X): 2 full vertical downpipes on Pier 2 (Z=-13.31) & Pier 5 (Z=-20.30)
    // Each has an eaves hopper (Y=6.82) AND a 1/F verandah drain hopper (Y=3.48) — exact match to 22 & 26!
    for(const pz of [-13.31,-20.30]){
      tube(body,castIron,R_CX+R_HW+0.12,3.42,pz,0.052,6.84,0.052,14);
      emit(body,castIron,rainHopperGeo,R_CX+R_HW,6.82,pz,1,1,1,pi/2);
      emit(body,castIron,rainHopperGeo,R_CX+R_HW,3.48,pz,1,1,1,pi/2);
      // Pipe bracket straps gripping red brick pier
      for(const sy of [1.2,2.4,4.8,5.8]) box(body,castIron,R_CX+R_HW+0.06,sy,pz,0.16,0.05,0.14);
    }
    // East courtyard facade (-X): 2 vertical downpipes (Z=-11.45 & Z=-20.55) with eaves + SE mid hopper (verified in 23 & 24!)
    for(const [pz,hasMid] of [[-11.45,false],[-20.55,true]]){
      tube(body,castIron,R_CX-R_HW-0.12,3.42,pz,0.052,6.84,0.052,14);
      emit(body,castIron,rainHopperGeo,R_CX-R_HW,6.82,pz,1,1,1,-pi/2);
      if(hasMid) emit(body,castIron,rainHopperGeo,R_CX-R_HW,2.92,pz,1,1,1,-pi/2);
      for(const sy of [1.2,4.6]) box(body,castIron,R_CX-R_HW-0.06,sy,pz,0.16,0.05,0.14);
    }
    // South gable facade (-Z): tall SE rainwater/vent stack (inset clear of granite kneeler) + short SW vent stack
    tube(body,castIron,R_CX-R_HW+0.62,3.45,R_ZS-0.12,0.050,6.90,0.050,12);
    emit(body,castIron,rainHopperGeo,R_CX-R_HW+0.62,6.64,R_ZS,1,1,1,pi);
    tube(body,castIron,R_CX+R_HW-0.82,1.52,R_ZS-0.10,0.044,3.04,0.044,10);

    // =========================================================================
    // B. YAU MA TEI THEATRE PERMANENT HERITAGE SIGNAGE, CANOPY & DETAILS
    // =========================================================================

    // 1. Standing 3D Bronze Signage on Front Canopy Edge: "◆ 油麻地戲院 YAU MA TEI THEATRE" (08 & 14!)
    // Wide 1408x144 canvas centered cleanly so ZERO characters clip on either end!
    box(base,bronzeMetal,T_CX,5.20,T_ZN+2.00,7.55,0.05,0.08);
    const signTex=hk.canvas(1408,144,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      const g=c.createLinearGradient(0,22,0,H-22);
      g.addColorStop(0,"#967346");g.addColorStop(0.5,"#4f371e");g.addColorStop(1,"#2a1c0e");
      c.fillStyle=g;c.strokeStyle="#cfa66d";c.lineWidth=3;
      // Diamond emblem on left (seen in 08)
      c.beginPath();c.moveTo(46,H/2);c.lineTo(68,H/2-24);c.lineTo(90,H/2);c.lineTo(68,H/2+24);c.closePath();
      c.fill();c.stroke();
      c.textBaseline="middle";c.textAlign="left";
      c.font='700 78px "Noto Serif TC","PMingLiU","Songti TC",serif';
      c.fillText("油 麻 地 戲 院",116,H/2+3);
      c.strokeText("油 麻 地 戲 院",116,H/2+3);
      c.font='700 44px "Georgia","Times New Roman",serif';
      c.fillText("YAU MA TEI THEATRE",635,H/2+6);
      c.strokeText("YAU MA TEI THEATRE",635,H/2+6);
    });
    const signMat=new T.MeshStandardMaterial({map:signTex,transparent:true,alphaTest:0.25,roughness:.36,metalness:.48,side:T.DoubleSide});
    const signMesh=new T.Mesh(new T.PlaneGeometry(7.50,0.78),signMat);
    signMesh.position.set(T_CX,5.54,T_ZN+2.02);
    base.add(signMesh);
    const signBack=new T.Mesh(new T.PlaneGeometry(7.50,0.78),signMat);
    signBack.position.set(T_CX,5.54,T_ZN+1.98);
    base.add(signBack);

    // 2. Etched Cantonese opera calligraphy glass panel markings on underside of front canopy (06!)
    const canTex=hk.canvas(1024,192,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      c.fillStyle="rgba(225,236,242,0.22)";
      c.fillRect(0,0,W,H);
      c.fillStyle="rgba(255,255,255,0.42)";
      c.font='600 22px "Noto Serif TC",serif';
      const lines=["記得中秋夜青樓","共你拜月許嬋娟","攜手不盡纏綿愛","真正兩字難分捨","帝女花香動九霄","紫釵重續有情天"];
      for(let i=0;i<18;i++){
        const x=42+i*54;
        const txt=lines[i%lines.length];
        for(let j=0;j<txt.length;j++) c.fillText(txt[j],x,28+j*25);
      }
    });
    const canMat=new T.MeshStandardMaterial({map:canTex,transparent:true,roughness:.18,metalness:.10,side:T.DoubleSide});
    const canPlane=new T.Mesh(new T.PlaneGeometry(12.9,1.88),canMat);
    canPlane.rotation.x=-pi/2;
    canPlane.position.set(T_CX,5.15,T_ZN+1.03);
    base.add(canPlane);

    // 3. Carved Grey-Granite Cantonese Opera Repertoire Stone Plaque (粵劇戲名石碑, right/west of front portal, 08!)
    signPlate(base,tFront,5.45,2.70,0.07,2.45,2.55,(c,W,H)=>{
      c.fillStyle="#6c6f6b";c.fillRect(0,0,W,H);
      c.strokeStyle="#4b4d49";c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);
      c.strokeStyle="#c9cbc6";c.lineWidth=4;c.strokeRect(20,20,W-40,H-40);
      const operas=[
        "六國大封相","帝女花","紫釵記","再世紅梅記","牡丹亭驚夢",
        "蝶影紅梨記","雙仙拜月亭","百花亭贈劍","李後主","碧血寫春秋",
        "鳳閣恩仇未了情","白兔會","三夕恩情廿載仇","胡不歸"
      ];
      c.fillStyle="#e2e4de";c.textAlign="center";c.textBaseline="middle";
      c.font='700 26px "Noto Serif TC","PMingLiU",serif';
      const cols=12, colW=(W-56)/cols;
      for(let i=0;i<cols;i++){
        const txt=operas[i%operas.length]+operas[(i+3)%operas.length];
        const x=W-28-(i+0.5)*colW;
        for(let r=0;r<11;r++){
          const ch=txt[r%txt.length];
          c.fillText(ch,x,48+r*((H-96)/10.5));
        }
      }
    },.72,.04,0.10,512);

    // 4. Front-left Original Cantonese Opera Showcase Poster + Bronze Grade II Heritage Plaque (08 & 14!)
    operaPoster(base,tFront,-5.65,2.65,0.06,2.15,2.55,0);
    signPlate(base,tFront,-3.75,1.88,0.05,0.82,0.68,(c,W,H)=>{
      c.fillStyle="#5d4b31";c.fillRect(0,0,W,H);
      c.strokeStyle="#b8985d";c.lineWidth=8;c.strokeRect(8,8,W-16,H-16);
      c.fillStyle="#ead9b2";c.textAlign="center";
      c.font='700 36px "Noto Serif TC",serif';c.fillText("油麻地戲院",W/2,H*0.28);
      c.font='600 22px sans-serif';c.fillText("YAU MA TEI THEATRE",W/2,H*0.48);
      c.font='400 20px "Noto Serif TC",serif';c.fillText("二級歷史建築 · 建於1930年",W/2,H*0.72);
    },.38,.45,0.04,256);

    // 5. Accessible Ramp Double Stainless-Steel Handrails on Waterloo Road Front (04, 05, 08!)
    for(const s of [-1,1]){
      const xOut=T_CX+s*(T_HW-0.30), xIn=T_CX+s*(2.98);
      const zR=T_ZN+1.16;
      const yOut=0.06, yIn=0.64;
      for(const dy of [0.92,0.66]){
        beam(base,stainless,[xOut,yOut+dy,zR],[xIn,yIn+dy,zR],0.036);
      }
      for(let k=0;k<=4;k++){
        const frac=k/4;
        const px=xOut+(xIn-xOut)*frac, py=yOut+(yIn-yOut)*frac;
        tube(base,stainless,px,py+0.48,zR,0.022,0.96,0.022,8);
      }
      // Wall-mounted inner handrail along lower facade
      beam(base,stainless,[xOut,yOut+0.88,T_ZN+0.12],[xIn,yIn+0.88,T_ZN+0.12],0.032);
    }

    // 6. Reclamation Street West Wall: 4 Large Framed Cantonese Opera Placeholder Posters (Bays 1, 3, 5, 8 per 13 & 15!)
    // Along tWest: u = 0 is Z = +1.00; increasing u goes toward -Z (South)!
    for(const [bIdx,vIdx] of [[0,1],[2,2],[4,3],[7,0]]){
      const bz=T_FOYER_Z-(bIdx+0.5)*bayW;
      const uWest=1.00-bz;
      operaPoster(body,tWest,uWest,3.15,0.05,2.25,2.95,vIdx);
    }
    // Front-corner cream utility door & high square vent on Reclamation St NW foyer corner (verified in 04!)
    tWest.panel(base,woodWhite,-18.05,1.25,0.02,1.08,2.18,0.08);
    tWest.panel(body,louverDark,-19.85,3.75,0.02,0.58,0.62,0.08);
    // Warm downward lamp glow under Reclamation St gooseneck sconces
    for(let i=0;i<=8;i++){
      const pz=T_FOYER_Z-i*bayW;
      tube(body,lampGlow,T_CX+T_HW+0.71,5.28,pz,0.075,0.08,0.055,8);
    }

    // =========================================================================
    // C. RED BRICK BUILDING CLOSE HERITAGE DETAILS (VERANDAH, SHUTTERS, PLAQUES)
    // =========================================================================

    // 1. Red Brick Building 1/F Open Verandah: Curved Louvered Arch Blinds & Victorian Cast-Iron X-and-Circle Balustrades
    function verandahBayDetails(e,u,yBase,yArch,spanW,isSide=false){
      // Curved dark louvered sun-blind tucked inside upper arch crown (verified in 22, 26, 27!)
      const blindW=spanW-0.06;
      for(let s=0;s<6;s++){
        const sy=yArch+0.05+s*0.065;
        const frac=s/6;
        const bw=blindW*Math.sqrt(Math.max(0.12,1-frac*frac*0.78));
        e.panel(body,louverDark,u,sy,-0.22,bw,0.036,0.06);
      }
      // Victorian ornamental cast-iron X-and-circle balustrading (3 square bays on West, 2 on North/South)
      const nP=isSide?2:3;
      const pw=(spanW-0.06)/nP;
      const y0=yBase+0.06, y1=yBase+0.88, ym=(y0+y1)/2;
      e.panel(body,ironRail,u,y0,-0.22,spanW,0.045,0.05);
      e.panel(body,ironRail,u,y1,-0.22,spanW,0.045,0.05);
      for(let p=0;p<=nP;p++){
        const px=u-spanW/2+0.03+p*pw;
        e.panel(body,ironRail,px,ym,-0.22,0.042,y1-y0,0.05);
        if(p<nP){
          const cx=px+pw/2;
          // Diagonal X-cross bars & central ornamental diamond/circle ring inside each balustrade panel
          const a0=e.pt(px+0.04,y0+0.04,-0.22), a1=e.pt(px+pw-0.04,y1-0.04,-0.22);
          const b0=e.pt(px+0.04,y1-0.04,-0.22), b1=e.pt(px+pw-0.04,y0+0.04,-0.22);
          beam(body,ironRail,a0,a1,0.026,0.026);
          beam(body,ironRail,b0,b1,0.026,0.026);
          // Central circular ring approximated by 8 crisp iron bars
          const cr=0.14;
          for(let k=0;k<8;k++){
            const t0=2*pi*k/8, t1=2*pi*(k+1)/8;
            beam(body,ironRail,
              e.pt(cx+cr*Math.cos(t0),ym+cr*Math.sin(t0),-0.22),
              e.pt(cx+cr*Math.cos(t1),ym+cr*Math.sin(t1),-0.22),
              0.022,0.022
            );
          }
        }
      }
    }
    // Apply to all 5 Shanghai St West verandah bays
    for(let i=0;i<5;i++){
      const bz=(pierZs[i]+pierZs[i+1])/2;
      const uBay=(-16.82)-bz; // along rWest (+u goes toward -Z)
      verandahBayDetails(rWest,uBay,R_GF+0.06,5.90,1.76,false);
    }
    // Apply to North & South wrap-around verandah end bays
    verandahBayDetails(rNorth,3.45,R_GF+0.06,5.90,1.42,true);
    verandahBayDetails(rSouth,-3.45,R_GF+0.06,5.90,1.42,true);

    // 2. Red Brick Building 1/F Verandah Inner Wall Shaded Doors/Shutters & Exposed Timber Ceiling Joists (22 & 26!)
    const verInner=ctx.rWest; // recessed inward by R_VER_D (2.05 m) — dark shaded interior doors, zero bright sky reflection!
    for(const iu of [-3.50,0.00,3.50]){
      verInner.panel(body,woodDoor,iu,5.08,-R_VER_D+0.03,1.12,2.24,0.08);
      verInner.panel(body,innerDark,iu,5.12,-R_VER_D+0.06,0.90,1.92,0.04);
      verInner.panel(body,granite,iu,6.32,-R_VER_D+0.04,1.38,0.20,0.14);
    }
    for(let j=0;j<12;j++){
      const ju=-5.5+j*1.0;
      verInner.panel(body,woodDoor,ju,6.88,-R_VER_D/2,0.12,0.16,R_VER_D-0.12);
    }
    // Historic stepped brick corbel frieze courses on North Red Brick boundary wall (verified in 25!)
    for(const by of [1.86,1.96]) box(body,redBrickDark,-18.18,by,-5.46,0.40,0.06,3.34);
    for(const pz of [-6.25,-4.65]) box(body,redBrickDark,-18.33,1.12,pz,0.08,1.25,1.25);

    // 3. Red Brick Building Heritage Plaques & South Basement Hatch (verified in 20, 23, 27, 30!)
    // East courtyard wall dark bronze plaque: "油麻地戲院辦事處 / Administration Office of Yau Ma Tei Theatre" (23!)
    signPlate(base,rEast,0.98,1.52,0.04,0.78,0.42,(c,W,H)=>{
      c.fillStyle="#242724";c.fillRect(0,0,W,H);
      c.strokeStyle="#b8985d";c.lineWidth=6;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle="#eadcb8";c.textAlign="center";c.textBaseline="middle";
      c.font='700 40px "Noto Serif TC",serif';c.fillText("油麻地戲院辦事處",W/2,H*0.38);
      c.font='600 18px sans-serif';c.fillText("Administration Office of Yau Ma Tei Theatre",W/2,H*0.72);
    },.38,.36,0.03,384);
    // East courtyard G/F wrought-iron sliding gate beside left doorway (23!)
    for(let k=0;k<7;k++) rEast.panel(base,darkMetal,-0.98-0.48+k*0.16,1.18,0.08,0.026,2.32,0.03);
    for(const hy of [0.22,1.18,2.22]) rEast.panel(base,darkMetal,-0.98,hy,0.08,1.02,0.035,0.03);
    // North facade AMO white heritage plaque ("前水務署抽水站工程師辦公室 / Red Brick House", 20 & 30!)
    signPlate(base,rNorth,2.32,1.55,0.04,0.64,0.48,(c,W,H)=>{
      c.fillStyle="#eceae2";c.fillRect(0,0,W,H);
      c.strokeStyle="#2a4052";c.lineWidth=6;c.strokeRect(8,8,W-16,H-16);
      c.fillStyle="#1a2835";c.textAlign="center";c.textBaseline="middle";
      c.font='700 32px "Noto Serif TC",serif';c.fillText("紅磚屋",W/2,H*0.26);
      c.font='600 18px "Noto Serif TC",serif';c.fillText("前水務署抽水站工程師辦公室",W/2,H*0.52);
      c.font='600 15px sans-serif';c.fillText("Engineer's Office of the Former Pumping Station",W/2,H*0.74);
    },.50,.05,0.03,384);
    // South gable SW granite-framed meter hatch below west-most barred window (verified in 27!)
    rSouth.panel(body,granite,-3.05,0.44,0.03,0.92,0.72,0.10);
    rSouth.panel(body,woodWhite,-3.05,0.44,0.06,0.78,0.58,0.06);

    // =========================================================================
    // D. VERIFIED HONG KONG STREETSCAPE FURNITURE (WATERLOO RD, RECLAMATION ST, SHANGHAI ST)
    // =========================================================================

    // 1. Waterloo Road / Reclamation Street corner: flush yellow-box criss-cross markings (seated on y=-0.04 road top, zero z-fighting!)
    // Outer yellow box border (X in [11.8 .. 31.0], Z in [27.7 .. 31.9])
    for(const yz of [27.7,31.9]) box(ground,yellowPaint,21.4,-0.036,yz,19.2,0.008,0.16);
    for(const yx of [11.8,31.0]) box(ground,yellowPaint,yx,-0.035,29.8,0.16,0.008,4.20);
    // Authentic HK 45-deg criss-cross diagonal yellow-box bars at distinct +1 mm heights so zero z-fighting!
    const diagLen=4.20*Math.SQRT2-0.18;
    for(let i=-3;i<=3;i++){
      const dx=21.4+i*2.35;
      box(ground,yellowPaint,dx,-0.035,29.8,0.14,0.008,diagLen,pi/4);
      box(ground,yellowPaint,dx,-0.033,29.8,0.14,0.008,diagLen,-pi/4);
    }
    // Pedestrian guardrails along Waterloo Rd curb (X = 12.6..27.5, Z = 26.85) & Reclamation St curb (X = 32.25)
    function guardRail(x0,z0,x1,z1){
      const len=Math.hypot(x1-x0,z1-z0);
      const nP=Math.max(2,Math.round(len/1.6));
      for(const hy of [0.96,0.22]) beam(ground,stainless,[x0,hy,z0],[x1,hy,z1],0.04,0.04);
      for(let i=0;i<=nP;i++){
        const f=i/nP;
        const px=x0+(x1-x0)*f, pz=z0+(z1-z0)*f;
        tube(ground,stainless,px,0.50,pz,0.024,1.00,0.024,8);
      }
      // Vertical infill bars
      const nBars=Math.round(len/0.24);
      for(let i=1;i<nBars;i++){
        const f=i/nBars;
        tube(ground,stainless,x0+(x1-x0)*f,0.58,z0+(z1-z0)*f,0.012,0.72,0.012,6);
      }
    }
    guardRail(13.2,26.85,26.8,26.85);
    guardRail(32.22,19.2,32.22,-20.2);

    // 2. Classic HK red cast-iron fire hydrant on Waterloo Rd west of Theatre entrance (04 & 08!)
    const hyX=T_CX+6.25, hyZ=T_ZN+2.55;
    tube(ground,redPaint,hyX,0.40,hyZ,0.12,0.78,0.11,12);
    tube(ground,redPaint,hyX,0.82,hyZ,0.14,0.12,0.06,12);
    box(ground,redPaint,hyX,0.56,hyZ,0.34,0.12,0.12);

    // 3. Waterloo Rd / Reclamation St Corner Traffic Signal, Twin "No Entry" Signs & HK Street Lamps (04, 08, 13!)
    // Corner traffic signal pole
    const sigX=31.55, sigZ=25.60;
    tube(ground,darkMetal,sigX,2.05,sigZ,0.065,4.10,0.065,10);
    box(ground,darkMetal,sigX,3.35,sigZ+0.12,0.34,1.02,0.28);
    tube(ground,redPaint,sigX,3.62,sigZ+0.26,0.09,0.06,0.09,10);
    // Two "No Entry" signs at Reclamation St junction (visible in 04 & 08)
    for(const [nx,nz] of [[29.65,26.15],[31.25,24.45]]){
      tube(ground,lampGrey,nx,1.35,nz,0.032,2.70,0.032,8);
      const disc=new T.Mesh(new T.CylinderGeometry(0.30,0.30,0.03,16),redPaint);
      disc.rotation.x=pi/2;disc.position.set(nx,2.55,nz);ground.add(disc);
      box(ground,woodWhite,nx,2.55,nz+0.02,0.42,0.10,0.02);
      box(ground,woodWhite,nx,2.55,nz-0.02,0.42,0.10,0.02);
    }
    // Tall HK street lamps along Reclamation St & SE corner of Red Brick Building (verified in 04, 13, 24!)
    for(const [lx,lz,dirX,dirZ] of [
      [31.85,22.8,-1,0],
      [31.85,4.5,-1,0],
      [31.85,-14.5,-1,0],
      [-26.90,-24.1,0,-1]
    ]){
      tube(ground,lampGrey,lx,4.20,lz,0.085,8.40,0.055,10);
      beam(ground,lampGrey,[lx,8.20,lz],[lx+dirX*1.65,8.65,lz+dirZ*1.65],0.05,0.05);
      box(ground,lampGrey,lx+dirX*1.75,8.66,lz+dirZ*1.75,0.46,0.14,0.28);
    }

    // 4. Blue Directional Road Sign "Hong Kong (W) 香港(西)" facing -Z (southbound oncoming Reclamation St traffic per 13!)
    tube(ground,lampGrey,32.05,1.45,-15.5,0.04,2.90,0.04,8);
    const dirTex=hk.canvas(256,160,(c,W,H)=>{
      c.fillStyle="#18508c";c.fillRect(0,0,W,H);
      c.strokeStyle="#ffffff";c.lineWidth=8;c.strokeRect(8,8,W-16,H-16);
      c.fillStyle="#ffffff";c.textAlign="center";
      c.font="700 32px sans-serif";c.fillText("Hong Kong (W)",W/2,58);
      c.font='700 38px "Noto Sans TC",sans-serif';c.fillText("香港(西)",W/2,114);
    });
    const dirSign=new T.Mesh(new T.BoxGeometry(1.15,0.72,0.05),new T.MeshStandardMaterial({map:dirTex,roughness:.44}));
    dirSign.position.set(31.78,2.62,-15.5);ground.add(dirSign);

    // Street Name Plaques mounted on Theatre corner walls ("窩打老道 Waterloo Road", "新填地街 Reclamation Street")
    signPlate(base,tFront,7.95,3.55,0.04,1.15,0.42,(c,W,H)=>{
      c.fillStyle="#f3f3ef";c.fillRect(0,0,W,H);
      c.strokeStyle="#1f2326";c.lineWidth=8;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle="#191c1e";c.textAlign="center";
      c.font='700 54px "Noto Sans TC",sans-serif';c.fillText("窩 打 老 道",W/2,H*0.38);
      c.font="700 32px sans-serif";c.fillText("WATERLOO ROAD",W/2,H*0.76);
    },.50,.04,0.03,384);
    signPlate(base,tWest,-20.95,3.55,0.04,1.15,0.42,(c,W,H)=>{
      c.fillStyle="#f3f3ef";c.fillRect(0,0,W,H);
      c.strokeStyle="#1f2326";c.lineWidth=8;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle="#191c1e";c.textAlign="center";
      c.font='700 54px "Noto Sans TC",sans-serif';c.fillText("新 填 地 街",W/2,H*0.38);
      c.font="700 28px sans-serif";c.fillText("RECLAMATION STREET",W/2,H*0.76);
    },.50,.04,0.03,384);

    // Subtle muted granite paving bands & low bollards structuring the linking open court between Theatre & Shanghai St
    for(const bz of [23.6,12.0,0.0,-12.0,-20.8]){
      box(ground,curbGrey,3.4,0.004,bz,17.2,0.008,0.34);
    }
    for(let i=0;i<7;i++){
      tube(ground,darkMetal,-4.85,0.42,-17.5+i*6.5,0.065,0.84,0.065,10);
    }
    // Pedestrian crossing tactile yellow strips seated flush on Waterloo Rd sidewalk (y = 0.0)
    for(const tx of [12.0,6.0,0.0,-4.5]) box(ground,yellowPaint,tx,0.005,26.35,1.80,0.010,0.42);
    // Double yellow road lines seated flush on Shanghai St asphalt top (y = -0.04, zero floating!)
    for(const yx of [-6.05,-6.28,-14.08,-14.31]) box(ground,yellowPaint,yx,-0.036,1.60,0.11,0.008,49.8);
    // 3 Galvanized U-hoop guardrails directly in front of Red Brick Building (verified in 22 & 26!)
    for(const hz of [-12.2,-16.8,-21.4]){
      tube(ground,stainless,-15.35,0.46,hz-0.95,0.026,0.92,0.026,8);
      tube(ground,stainless,-15.35,0.46,hz+0.95,0.026,0.92,0.026,8);
      beam(ground,stainless,[-15.35,0.92,hz-0.95],[-15.35,0.92,hz+0.95],0.052,0.052);
    }
    // Pedestrian steel fence north of Red Brick Building boundary wall (22 & 26!)
    guardRail(-15.35,-8.8,-15.35,-3.2);
    // Green Minibus Stop Pole ("3") at SW corner of Red Brick Building (22 & 26!)
    const mbX=-15.55, mbZ=-22.25;
    tube(ground,greenPole,mbX,0.22,mbZ,0.26,0.44,0.12,12);
    tube(ground,stainless,mbX,1.35,mbZ,0.028,2.30,0.028,8);
    box(ground,yellowPaint,mbX,1.88,mbZ,0.06,0.52,0.34);
    const mbDisc=new T.Mesh(new T.CylinderGeometry(0.19,0.19,0.04,16),greenPole);
    mbDisc.rotation.z=pi/2;mbDisc.position.set(mbX,2.38,mbZ);ground.add(mbDisc);
    // Shanghai Street name plaque on Red Brick Building north boundary stub wall (25 & 26, Z = -9.92 -> u = -6.90)
    signPlate(base,rWest,-6.90,1.65,0.04,0.88,0.34,(c,W,H)=>{
      c.fillStyle="#f3f3ef";c.fillRect(0,0,W,H);
      c.strokeStyle="#1f2326";c.lineWidth=8;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle="#191c1e";c.textAlign="center";
      c.font='700 48px "Noto Sans TC",sans-serif';c.fillText("上 海 街",W/2,H*0.38);
      c.font="700 28px sans-serif";c.fillText("SHANGHAI STREET",W/2,H*0.76);
    },.50,.04,0.03,384);
  }

  return {decorate};
};
