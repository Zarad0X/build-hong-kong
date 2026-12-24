// Close exterior ("mapExterior") and single-model viewer share identical Blender classical
// meshes, GLSL stucco/tile weathering, signage, arcade doors and verified corner streetscape.
window.ymtPoliceDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,edge,body,base,roof,ground}=kit;
  const {
    stucco,stuccoShade,trim,dado,darkMetal,tiles,
    newWall,newTrim,paving,tarmac,winGlass,doorGlass,
    innerDark,warmGlow,Y,eWing,nWing,frontBay,CX,CZ
  }=ctx;

  // Instantiate all 6 reproducible Blender classical mesh factories
  const porticoGeo=window.ymtPortico(T);
  const columnGeo=window.ymtColumn(T);
  const endArchGeo=window.ymtEndArch(T);
  const tripleArchGeo=window.ymtTripleArch(T);
  const doorArchGeo=window.ymtDoorArch(T);
  const crestGeo=window.ymtCrest(T);

  const stainless=metal(0xd5dade,.58);
  const policeBlue=mat(0x4c90c2,.42,.18);
  const poleBlue=metal(0x3f7fb3,.38);
  const crestBronze=metal(0x283647,.36);
  const gateBlue=metal(0x2d6296,.34);
  const fanAmber=mat(0x9a7b44,.32,.08,{emissive:0x66491c,emissiveIntensity:.24});
  const totPurple=mat(0x885c75,.64,.04);
  const redSign=mat(0xc82b27,.52,.08);
  const whitePaint=mat(0xedeff0,.65,.04);
  const yellowLine=mat(0xd7b33a,.78,.02);

  // Metre-scale procedural GLSL finishes (stable in both map and viewer coordinates)
  const noise=`float hkNoise(vec2 p);
  float ymtGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;
  for(const m of [stucco,stuccoShade,trim]){
    hk.shader(m,"ymt-stucco",`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float grit=ymtGrain(q*64.)*.18+ymtGrain(q*16.)*.08;
      float rain=.5+ymtGrain(q*vec2(5.2,.45))+.25*ymtGrain(q*vec2(19.,.7));
      float damp=exp(-max(q.y-1.35,0.)*1.1);
      float ledge=min(abs(q.y-4.85),min(abs(q.y-9.25),abs(q.y-13.55)));
      outgoingLight*=1.+grit-.05*rain-.12*damp*rain-.16*exp(-ledge*4.5)*rain;
    `,{},noise);
  }
  hk.shader(dado,"ymt-dado",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float sc=ymtGrain(q*34.)*.10+ymtGrain(q*7.)*.06;
    float baseWear=exp(-max(q.y,0.)*3.5)*.14;
    outgoingLight*=1.+sc-baseWear;
  `,{},noise);
  hk.shader(tiles,"ymt-tiles",`
    vec2 q=hkPos.xz;
    float flute=sin((q.x*1.1+q.y*1.1)*22.)*.06;
    float mott=ymtGrain(q*3.5)*.14+ymtGrain(q*14.)*.10;
    outgoingLight*=.96+flute+mott;
  `,{},noise);
  for(const m of [newWall,newTrim]){
    hk.shader(m,"ymt-1950s",`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float form=ymtGrain(q*28.)*.12+ymtGrain(q*vec2(3.5,.5))*.09;
      outgoingLight*=.98+form;
    `,{},noise);
  }
  hk.shader(tarmac,"ymt-tarmac",`
    vec2 q=hkPos.xz;
    float agg=ymtGrain(q*45.)*.18+ymtGrain(q*2.2)*.08;
    outgoingLight*=.96+agg;
  `,{},noise);

  // Canvas-painted crisp heritage signage mounted as textured panels
  function signPlate(parent,e,u,y,t,w,h,paint,rough=.46,metalness=.08,dep=0.04){
    const tex=hk.canvas(512,Math.max(128,Math.round(512*h/w)),paint);
    const m=new T.MeshStandardMaterial({map:tex,roughness:rough,metalness});
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,dep),m);
    mesh.position.set(...e.pt(u,y,t));
    mesh.rotation.y=e.r;
    mesh.castShadow=mesh.receiveShadow=true;
    parent.add(mesh);
    return mesh;
  }

  // 1. Blender Sculpted Segmental Arcade End-Arch Surrounds (4 instances)
  function arcadeEndArch(arcEdge){
    emit(body,trim,endArchGeo,...arcEdge.pt(0,0,0.01),1,1,1,arcEdge.r);
  }

  // 2. Blender Sculpted Corner Pavilion Triple Narrow Arches (3 instances)
  function pavilionTripleArch(e,pu){
    emit(body,trim,tripleArchGeo,...e.pt(pu,0,0.01),1,1,1,e.r);
    for(const px of [-0.81,0.81])
      e.panel(body,dado,pu+px,Y.dado/2,-Y.pierD/2,0.59,Y.dado,Y.pierD+0.05);
  }

  // 3. Blender Sculpted Classical Tuscan Verandah Columns (12 instances)
  function pavilionColumns(e,pu){
    for(const cx of [-0.81,0.81]){
      emit(body,trim,columnGeo,...e.pt(pu+cx,Y.gfTop+0.64,-0.02),0.96,0.95,0.96,e.r);
      emit(body,trim,columnGeo,...e.pt(pu+cx,Y.f1Top+0.64,-0.02),0.92,0.91,0.92,e.r);
    }
  }

  // 4. Historic Arcade Inner-Wall Bays: Blue-mesh security windows, Blender arched doors & Reporting Centre
  function arcadeInnerBay(e,uc,bayW,idx,isNorth){
    const wt=-Y.arcD+0.01;
    e.panel(body,stuccoShade,uc-bayW/2,Y.arcClear-0.06,-Y.arcD/2,0.34,0.16,Y.arcD-0.1);
    e.panel(body,warmGlow,uc,Y.arcClear+0.01,-Y.arcD/2,1.25,0.05,0.14);

    const hasDoor=(!isNorth&&(idx===2||idx===5))||(isNorth&&(idx===1||idx===3));
    if(hasDoor){
      emit(base,trim,doorArchGeo,...e.pt(uc,0,wt+0.02),1,1,1,e.r);
      e.panel(base,fanAmber,uc,2.78,wt-0.02,1.22,0.58,0.04);
      for(let b=-3;b<=3;b++) e.panel(base,gateBlue,uc+b*0.17,2.76,wt+0.03,0.03,0.62,0.03);
      if(isNorth&&idx===3){
        e.panel(base,doorGlass,uc,1.12,wt-0.02,1.26,2.24,0.05);
        e.panel(base,stainless,uc,1.12,wt+0.04,0.05,2.24,0.05);
        for(const s of [-1,1]) e.panel(base,stainless,uc+s*0.64,1.12,wt+0.04,0.08,2.24,0.08);
        signPlate(base,e,uc,2.38,wt+0.14,1.42,0.62,(c,W,H)=>{
          const g=c.createLinearGradient(0,0,W,H);
          g.addColorStop(0,"#dde1e5");g.addColorStop(0.5,"#bfc5cb");g.addColorStop(1,"#d5dae0");
          c.fillStyle=g;c.fillRect(0,0,W,H);
          c.strokeStyle="#263b52";c.lineWidth=7;
          c.beginPath();c.arc(W/2,H*0.48,H*0.28,0,Math.PI*2);c.stroke();
          c.fillStyle="#263b52";c.font="bold 22px sans-serif";c.textAlign="center";
          c.fillText("HONG KONG POLICE",W/2,H*0.86);
        },.28,.65,0.16);
        signPlate(base,e,uc-1.52,1.88,wt+0.04,1.32,0.88,(c,W,H)=>{
          c.fillStyle="#bec5cb";c.fillRect(0,0,W,H);
          c.fillStyle="#23374c";c.textAlign="center";
          c.font="bold 54px sans-serif";c.fillText("油麻地",W/2,H*0.28);
          c.fillText("報案中心",W/2,H*0.50);
          c.font="bold 30px sans-serif";c.fillText("YAU MA TEI",W/2,H*0.69);
          c.fillText("REPORTING CENTRE",W/2,H*0.83);
          c.font="20px sans-serif";c.fillText("廣東道627號 · 627 Canton Road",W/2,H*0.95);
        },.78,.04,0.03);
      }else{
        e.panel(base,innerDark,uc,1.12,wt-0.02,1.26,2.24,0.06);
        for(let p=-4;p<=4;p++) e.panel(base,gateBlue,uc+p*0.145,1.12,wt+0.04,0.028,2.22,0.03);
        e.panel(base,gateBlue,uc,2.18,wt+0.045,1.30,0.05,0.04);
        for(let r=0;r<4;r++){
          const y0=0.22+r*0.48;
          beam(base,gateBlue,e.pt(uc-0.58,y0,wt+0.045),e.pt(uc+0.58,y0+0.44,wt+0.045),0.02);
          beam(base,gateBlue,e.pt(uc+0.58,y0,wt+0.045),e.pt(uc-0.58,y0+0.44,wt+0.045),0.02);
        }
      }
    }else{
      for(const s of [-1,1]){
        const wu=uc+s*1.08;
        e.panel(body,innerDark,wu,2.42,wt-0.02,1.16,2.04,0.06);
        e.panel(body,winGlass,wu,2.42,wt+0.01,1.10,1.98,0.03);
        for(const k of [-1,1]){
          e.panel(body,gateBlue,wu+k*0.58,2.42,wt+0.04,0.07,2.12,0.06);
          e.panel(body,gateBlue,wu,2.42+k*1.02,wt+0.04,1.22,0.07,0.06);
        }
        e.panel(body,gateBlue,wu,2.88,wt+0.04,1.16,0.06,0.05);
      }
    }
  }

  // 5. Main NE Corner Semi-Circular Portico (Blender ymtPortico + ymtCrest + Clear Doorway & Signage + Flagpole)
  function porticoAssembly(){
    // Sculpted Blender semi-circular portico canopy (y = 3.92..4.88 m)
    emit(base,trim,porticoGeo,CX,3.92,CZ,1,1,1,0);

    // Light-blue cut-out metal lightbox "POLICE" mounted proud on curved portico fascia (08_jan2026_30.jpg)
    signPlate(base,frontBay,0,4.10,2.84,1.68,0.42,(c,W,H)=>{
      c.fillStyle="#579cd0";c.fillRect(0,0,W,H);
      c.strokeStyle="#3d79a8";c.lineWidth=10;c.strokeRect(5,5,W-10,H-10);
      c.fillStyle="#1a2c3d";c.font="bold 110px sans-serif";c.textAlign="center";c.textBaseline="middle";
      c.fillText("POLICE",W/2,H*0.53);
    },.38,.22,0.14);
    frontBay.panel(base,policeBlue,0,4.10,2.76,1.70,0.44,0.10);

    // Recessed brushed stainless steel entrance portal (2.56 m wide, 100% unobstructed between piers at ±1.62!)
    for(const s of [-1,1]){
      frontBay.panel(base,doorGlass,s*0.60,1.26,0.02,1.12,2.48,0.04);
      frontBay.panel(base,stainless,s*0.09,1.22,0.06,0.035,0.90,0.06);
      frontBay.panel(base,stainless,s*1.24,1.26,0.04,0.09,2.52,0.10);
    }
    frontBay.panel(base,stainless,0,2.54,0.04,2.58,0.08,0.10);
    signPlate(base,frontBay,0,2.96,0.07,2.60,0.74,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,0);
      g.addColorStop(0,"#cfd5da");g.addColorStop(0.5,"#e6eaed");g.addColorStop(1,"#c4cbd1");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      c.fillStyle="#181c20";c.font="bold 76px serif";c.textAlign="center";c.textBaseline="middle";
      c.fillText("油  蔴  地  警  署",W/2,H*0.52);
    },.30,.62,0.06);

    // Left cheek wall inside portico: Blender 3D Hong Kong Police Crest (ymtCrest) + "627 Canton Road" plaque
    frontBay.panel(base,stucco,-2.22,2.35,0.06,1.42,3.62,0.18);
    frontBay.panel(base,dado,-2.22,Y.dado/2,0.08,1.44,Y.dado,0.20);
    emit(base,crestBronze,crestGeo,...frontBay.pt(-2.22,2.52,0.18),1.05,1.05,1.05,0);
    signPlate(base,frontBay,-2.22,1.78,0.19,0.76,0.44,(c,W,H)=>{
      c.fillStyle="#e2e6e9";c.fillRect(0,0,W,H);
      c.strokeStyle="#aeb5bc";c.lineWidth=6;c.strokeRect(4,4,W-8,H-8);
      c.fillStyle="#222830";c.textAlign="center";
      c.font="bold 64px serif";c.fillText("廣 東 道 六 二 七 號",W/2,H*0.38);
      c.font="bold 56px sans-serif";c.fillText("627 Canton Road",W/2,H*0.76);
    },.32,.55,0.03);

    // Right cheek wall inside portico: raised dark lettering "油蔴地 警署 / YAU MA TEI POLICE STATION"
    frontBay.panel(base,stucco,2.22,2.35,0.06,1.42,3.62,0.18);
    frontBay.panel(base,dado,2.22,Y.dado/2,0.08,1.44,Y.dado,0.20);
    signPlate(base,frontBay,2.24,2.28,0.19,1.12,1.58,(c,W,H)=>{
      c.fillStyle="#bec5cb";c.fillRect(0,0,W,H);
      c.fillStyle="#1e2730";c.textAlign="center";
      c.font="bold 116px serif";
      c.fillText("油 蔴 地",W/2,H*0.18);
      c.fillText("警  署",W/2,H*0.37);
      c.font="bold 72px sans-serif";
      c.fillText("YAU MA TEI",W/2,H*0.58);
      c.fillText("POLICE",W/2,H*0.74);
      c.fillText("STATION",W/2,H*0.90);
    },.80,.04,0.03);

    // Blue tripod flagpole rising on top of the portico canopy slab (35_jan2026_46.jpg)
    tube(base,poleBlue,...frontBay.pt(0,7.25,2.42),0.048,4.95,0.032,10);
    for(const a of [-0.6,0.6,pi]){
      beam(base,poleBlue,frontBay.pt(Math.sin(a)*0.48,4.78,2.42+Math.cos(a)*0.36),frontBay.pt(0,5.48,2.42),0.032);
    }
    tube(base,trim,...frontBay.pt(0,9.78,2.42),0.075,0.12,0.075,10);

    frontBay.panel(ground,paving,0,0.02,1.45,6.40,0.06,2.95);
    hk.contact(ground,CX,0.03,CZ+1.6,6.8,3.6,.35);
  }

  // 6. Verified exterior details: street signs, AMO plaque, HKTB purple totem, guardrail, floodlights & downpipes
  function finishDetails(){
    signPlate(base,eWing,eWing.w/2-0.42,4.36,0.12,0.72,0.34,(c,W,H)=>{
      c.fillStyle="#f1f3f4";c.fillRect(0,0,W,H);
      c.strokeStyle="#20252a";c.lineWidth=14;c.strokeRect(8,8,W-16,H-16);
      c.fillStyle="#181c20";c.textAlign="center";
      c.font="bold 46px sans-serif";c.fillText("Canton Road",W/2,H*0.42);
      c.font="bold 62px serif";c.fillText("廣 東 道",W/2,H*0.80);
    },.55,.06,0.03);

    signPlate(base,nWing,-nWing.w/2+0.42,1.95,0.12,0.66,0.48,(c,W,H)=>{
      c.fillStyle="#d7c9a6";c.fillRect(0,0,W,H);
      c.strokeStyle="#5b5040";c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);
      c.fillStyle="#22201c";c.font="bold 30px serif";c.textAlign="center";
      c.fillText("舊油麻地警署 · Old Yau Ma Tei Police Station",W/2,H*0.24);
      c.font="20px sans-serif";
      c.fillText("二級歷史建築 · Grade 2 Historic Building (1922)",W/2,H*0.56);
      c.fillText("古物古蹟辦事處 · Antiquities and Monuments Office",W/2,H*0.80);
    },.42,.22,0.03);

    for(const dp of [[-2.05,39.45],[-1.88,39.58],[-7.88,39.20]]){
      tube(body,trim,dp[0],6.8,dp[1],0.055,13.4,0.055,8);
    }

    for(const u of [-21,-13,-4,5,14,21]){
      const a=eWing.pt(u,Y.parapet+0.02,-0.10),b=eWing.pt(u,Y.parapet+0.95,0.55);
      beam(roof,darkMetal,a,b,0.05);
      eWing.panel(roof,darkMetal,u,Y.parapet+0.92,0.62,0.28,0.18,0.22);
    }
    for(const u of [-15,-8,-1,6,13]){
      const a=nWing.pt(u,Y.parapet+0.02,-0.10),b=nWing.pt(u,Y.parapet+0.95,0.55);
      beam(roof,darkMetal,a,b,0.05);
      nWing.panel(roof,darkMetal,u,Y.parapet+0.92,0.62,0.28,0.18,0.22);
    }

    // Purple-mauve Hong Kong Tourism Board heritage totem clear of the Public Sq arcade arch (34_jan2026_44.jpg)
    const totE=edge([-2.25,41.35],[-1.52,41.22]);
    totE.panel(ground,totPurple,0,1.22,0,0.74,2.44,0.14);
    totE.panel(ground,dado,0,0.12,0,0.78,0.24,0.18);
    signPlate(ground,totE,0,1.35,0.08,0.68,2.10,(c,W,H)=>{
      c.fillStyle="#8e5e78";c.fillRect(0,0,W,H);
      c.fillStyle="#ece7eb";c.font="bold 115px serif";c.textAlign="center";
      for(const [i,ch] of [..."油麻地警署"].entries()) c.fillText(ch,W*0.30,H*(0.16+i*0.14));
      c.font="bold 38px sans-serif";c.textAlign="left";
      c.fillText("Yau Ma Tei",W*0.12,H*0.86);
      c.fillText("Police Station",W*0.12,H*0.92);
    },.58,.04,0.02);

    // Curved corner pedestrian guardrail & twin No-Entry signs (35_jan2026_46.jpg)
    const railPts=[[-8.6,41.6],[-6.8,42.3],[-4.8,42.5],[-2.9,42.2]];
    for(let i=0;i<railPts.length-1;i++){
      const re=edge(railPts[i],railPts[i+1]);
      re.panel(ground,stainless,0,1.02,0,re.w,0.055,0.055);
      re.panel(ground,stainless,0,0.18,0,re.w,0.045,0.045);
      const np=Math.max(3,Math.round(re.w/0.24));
      for(let j=0;j<=np;j++) re.panel(ground,stainless,-re.w/2+re.w*j/np,0.58,0,0.026,0.96,0.026);
    }
    for(const sx of [-6.85,-5.70]){
      tube(ground,stainless,sx,1.22,42.30,0.036,2.44,0.036,8);
      const disc=new T.Mesh(new T.CylinderGeometry(0.28,0.28,0.04,18),redSign);
      disc.position.set(sx,2.28,42.36);disc.rotation.x=pi/2;ground.add(disc);
      box(ground,whitePaint,sx,2.28,42.39,0.40,0.085,0.02);
    }
    tube(ground,stainless,0.45,5.6,42.65,0.095,11.2,0.058,10);
    beam(ground,stainless,[0.45,11.0,42.65],[1.65,11.35,43.45],0.06);

    for(let k=0;k<4;k++) box(ground,yellowLine,-8.5+k*3.2,0.03,-8.0,0.12,0.02,5.2,0.5);
  }

  return {arcadeEndArch,pavilionTripleArch,pavilionColumns,arcadeInnerBay,porticoAssembly,finishDetails};
};
