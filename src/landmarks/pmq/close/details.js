// PMQ (元創方) Close-Detail Assembly — mounted identically in BOTH "mapExterior" and "viewer".
// NEVER loaded in distant "map". Mounts all 5 Blender 5.2 bespoke components (InstancedMesh),
// procedural heritage textures (1889 rubble granite wall with police numbered 1-12 grid, louvered
// shutters, timber Plateau deck), authentic permanent PMQ / HK street signage, and close furnishings.
window.pmqDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,emit,box,tube,beam,body,base,roof,ground}=kit;
  const {
    Y_GARDEN,Y_P3,Y_COURT,Y_STAUNTON,Y_QUBE_FL,Y_QUBE_TOP,Y_CANOPY,
    qXMid,qSpan,qZ0,qZ1,canopyZs,aberdeenY,
    plaster,teal,tealBright,concrete,granite,graniteWall,
    terracotta,steel,darkMetal,timber,bambooMat,warmLamp,darkRecess
  }=ctx;

  // =========================================================================
  // 1. PROCEDURAL HIGH-RES SURFACE TEXTURES (close-only!)
  // =========================================================================
  const rand=hk.rng(19512014);

  // A. Historic 1889 Central School Granite Rubble Wall Texture (warm weathered multi-tone ashlar/rubble!)
  const rubbleTex=hk.canvas(512,512,(c,w,h)=>{
    c.fillStyle="#5d584d";c.fillRect(0,0,w,h);
    const rows=12,rh=h/rows;
    for(let r=0;r<rows;r++){
      let x=-(r%2)*28;
      while(x<w){
        const bw=34+rand()*38,bh=rh-4;
        const tone=95+Math.floor(rand()*48);
        const warm=Math.floor((rand()-.3)*18);
        c.fillStyle=`rgb(${tone+warm},${tone+Math.floor(warm*.6)},${tone-8})`;
        c.beginPath();
        c.moveTo(x+3,r*rh+2);c.lineTo(x+bw-3,r*rh+3);
        c.lineTo(x+bw-2,r*rh+bh);c.lineTo(x+2,r*rh+bh-1);
        c.closePath();c.fill();
        // Subtle moss / weathering streaks
        if(rand()<.28){
          c.fillStyle="rgba(68,78,52,0.22)";
          c.fillRect(x+4,r*rh+4,bw-8,bh*.45);
        }
        x+=bw;
      }
    }
    for(let i=0;i<5000;i++){
      c.fillStyle=rand()<.5?"rgba(30,26,20,0.12)":"rgba(235,226,205,0.10)";
      c.fillRect(rand()*w,rand()*h,2,2);
    }
  });
  rubbleTex.wrapS=rubbleTex.wrapT=T.RepeatWrapping;
  rubbleTex.repeat.set(8,1.5);
  graniteWall.map=rubbleTex;
  graniteWall.color.setHex(0xffffff);
  graniteWall.needsUpdate=true;

  // B. Slatted Timber Decking Texture for 4/F PLATEAU Rooftop Garden
  const deckTex=hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#6c4529";c.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=16){
      const v=Math.floor((rand()-.5)*18);
      c.fillStyle=`rgb(${144+v},${96+v},${62+v})`;
      c.fillRect(0,y+1.5,w,13);
      c.fillStyle="rgba(42,24,12,0.45)";c.fillRect(0,y,w,1.8);
    }
  });
  deckTex.wrapS=deckTex.wrapT=T.RepeatWrapping;
  deckTex.repeat.set(6,8);
  timber.map=deckTex;timber.color.setHex(0xffffff);timber.needsUpdate=true;

  // Helper: crisp canvas sign plaque with exact orientation
  function signPlaque(parent,x,y,z,w,h,rotY,drawFn,wPx=512,hPx=256){
    const tex=hk.canvas(wPx,hPx,drawFn);
    tex.anisotropy=8;
    const m=new T.MeshStandardMaterial({map:tex,roughness:.58,metalness:.06});
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);
    mesh.rotation.y=rotY;
    parent.add(mesh);
    return mesh;
  }

  // =========================================================================
  // 2. MOUNT ALL 5 BLENDER 5.2 BESPOKE COMPONENTS (IDENTICAL IN mapExterior & viewer!)
  // =========================================================================

  // --- BLENDER COMPONENT 1: Arched 3-Chord Tubular Steel Courtyard Canopy Trusses (6 instances) ---
  const trussGeo=window.pmqCourtyardTruss(T);
  for(const cz of canopyZs){
    emit(roof,steel,trussGeo,qXMid,Y_CANOPY,cz,1,1,1,0);
  }

  // --- BLENDER COMPONENT 2: 1951 Streamline Moderne Circular Porthole Windows (24 instances) ---
  // Mounted 5 cm proud on ALL FOUR inner courtyard-corner stair towers (+ dark recessed backing disc)!
  // Staunton SE/NW: zStep = +31.40 / -33.80 -> mount at +31.46 / -33.86
  // Hollywood SE/NW: zStep = +31.40 / -33.80 -> mount at +31.46 / -33.86
  const portholeGeo=window.pmqPortholeWindow(T);
  const discGeo=new T.CylinderGeometry(.38,.38,.04,20);
  discGeo.rotateX(pi/2);
  const portholeTowers=[
    {x:-19.40,z:31.46,rot:0,floors:6,dir:1},    // Staunton SE corner tower (facing Aberdeen St)
    {x:-19.40,z:-33.86,rot:pi,floors:6,dir:-1}, // Staunton NW corner tower (facing Shing Wong St)
    {x:1.94,  z:31.46,rot:0,floors:5,dir:1},    // Hollywood SE corner tower (facing Aberdeen St)
    {x:1.94,  z:-33.86,rot:pi,floors:5,dir:-1}, // Hollywood NW corner tower (facing Shing Wong St)
  ];
  for(const tw of portholeTowers){
    for(let f=0;f<tw.floors;f++){
      const py=Y_COURT+3.80+f*3.20+1.75;
      emit(body,darkRecess,discGeo,tw.x,py,tw.z-tw.dir*.03,1,1,1,0);
      emit(body,teal,portholeGeo,tw.x,py,tw.z,1,1,1,tw.rot);
    }
  }

  // --- BLENDER COMPONENT 3: 1889 Central School Carved Granite Gate Pillars (4 instances) ---
  // Flanking Staunton St historic entrance (06.jpg) & lower Aberdeen/Hollywood corner (ext_aberdeen_2025_01.jpg)
  const pillarGeo=window.pmqGranitePillar(T);
  const pillarSites=[
    [-39.25,Y_STAUNTON,-15.10,0],       // Staunton St north gate pillar
    [-39.25,Y_STAUNTON,-10.05,0],       // Staunton St south gate pillar
    [38.35, aberdeenY(38.35)+.04,35.95,0], // Lower Aberdeen St terracotta portal pillar
    [43.45, Y_GARDEN-.04,35.95,0],      // Hollywood Rd / Aberdeen St corner granite pier
  ];
  for(const [px,py,pz,rot] of pillarSites){
    emit(base,granite,pillarGeo,px,py,pz,1,1,1,rot);
  }

  // --- BLENDER COMPONENT 4: Sculpted 3D Cutout 'PMQ' Monumental Gate Typography (3 instances) ---
  // Mounted on Staunton Street heritage gate (06.jpg) and flanking the 35 Aberdeen St Courtyard gates!
  const gateLogoGeo=window.pmqGateLogo(T);
  // Staunton Street open gate leaf (facing -X onto Staunton Street, rotated slightly open just like 06.jpg!)
  emit(base,tealBright,gateLogoGeo,-39.15,Y_STAUNTON+.25,-12.55,1.0,1.0,1.0,-pi/2+.22);
  // Main 35 Aberdeen Street courtyard folding gates (mounted on right half of left leaf beside plaque, plus right leaf!)
  emit(base,tealBright,gateLogoGeo,-13.70,Y_COURT+.22,36.92,1.02,1.05,1.0,0);
  emit(base,tealBright,gateLogoGeo,-2.20, Y_COURT+.22,36.92,1.10,1.08,1.0,0);

  // --- BLENDER COMPONENT 5: The Qube Structural Glass-Fin & 4-Point Stainless Spider Brackets (22 instances) ---
  // Mounted cleanly across both the SE (+Z Courtyard) and NW (-Z Shing Wong) faces of The Qube!
  const spiderGeo=window.pmqQubeSpiderFin(T);
  for(let i=1;i<12;i++){
    const sx=-18.04+qSpan*i/12;
    emit(body,steel,spiderGeo,sx,Y_QUBE_FL,qZ1,1,1,1,0);      // SE Courtyard face (+Z)
    emit(body,steel,spiderGeo,sx,Y_QUBE_FL,qZ0,1,1,1,pi);     // NW Shing Wong face (-Z)
  }

  // =========================================================================
  // 3. AUTHENTIC PERMANENT SIGNAGE, HERITAGE FEATURES & CLOSE DETAILS
  // =========================================================================

  // A. Historic White-Painted Numbered Grid (1..12) on the 1889 Rubble Retaining Wall (ext_rubble_wall.jpg!)
  signPlaque(base,20.50,Y_GARDEN+1.52,-16.8,5.60,2.70,pi/2,(c,w,h)=>{
    // Semi-weathered rubble granite backdrop matching retaining wall
    c.fillStyle="#666054";c.fillRect(0,0,w,h);
    for(let i=0;i<600;i++){
      const tone=80+Math.floor(rand()*55);
      c.fillStyle=`rgb(${tone},${tone-4},${tone-10})`;
      c.fillRect(rand()*w,rand()*h,16+rand()*26,12+rand()*18);
    }
    // Crisp white painted 4x3 numbered police parking/game grid (1-3, 4-6, 7-9, 10-12 per ext_rubble_wall.jpg!)
    c.strokeStyle="#eeece4";c.lineWidth=11;
    c.strokeRect(18,16,w-36,h-32);
    for(let col=1;col<4;col++){
      const cx=18+(w-36)*col/4;
      c.beginPath();c.moveTo(cx,16);c.lineTo(cx,h-16);c.stroke();
    }
    for(let row=1;row<3;row++){
      const ry=16+(h-32)*row/3;
      c.beginPath();c.moveTo(18,ry);c.lineTo(w-18,ry);c.stroke();
    }
    c.fillStyle="#f2f0e8";c.font="700 44px Georgia,serif";c.textAlign="center";c.textBaseline="middle";
    const nums=[[1,4,7,10],[2,5,8,11],[3,6,9,12]];
    for(let r=0;r<3;r++) for(let col=0;col<4;col++){
      c.fillText(String(nums[r][col]),18+(w-36)*(col+.5)/4,16+(h-32)*(r+.5)/3);
    }
  },640,320);

  // B. Main 35 Aberdeen Street Address Plaque ("鴨巴甸街35號 / 35, Aberdeen Street", ref ext_aberdeen_sign_2022.jpg!)
  // Mounted on the plain vertical-slat left bay beside (ZERO overlap with!) the 3D 'PMQ' cutout letters at x = -13.70!
  signPlaque(base,-16.12,Y_COURT+1.32,36.98,1.65,.95,0,(c,w,h)=>{
    c.fillStyle="#181a1b";c.fillRect(0,0,w,h);
    c.strokeStyle="#404648";c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
    c.fillStyle="#f4f3ee";c.textAlign="center";c.textBaseline="middle";
    c.font="600 68px 'Noto Sans TC',sans-serif";
    c.fillText("鴨 巴 甸 街 35 號",w/2,h*.36);
    c.font="500 50px 'Trebuchet MS',sans-serif";
    c.fillText("35, Aberdeen Street",w/2,h*.70);
  },512,288);

  // C. Lower Aberdeen St Terracotta Portal Directory Sign ("PMQ 元創方 · 35 Aberdeen Street", ext_aberdeen_2025_01.jpg!)
  const pY0=aberdeenY(35.0);
  signPlaque(base,32.60,pY0+2.10,36.54,1.65,2.20,0,(c,w,h)=>{
    c.fillStyle="#f2efe8";c.fillRect(0,0,w,h);
    c.fillStyle="#c02832";c.fillRect(w*.42,0,w*.58,h);
    c.fillStyle="#1f5954";c.fillRect(w*.42,h*.48,w*.58,h*.52);
    c.fillStyle="#1f2528";c.font="700 64px Georgia,serif";c.textAlign="left";
    c.fillText("PMQ",24,84);
    c.font="700 44px 'Noto Sans TC',sans-serif";c.fillText("元創方",24,148);
    c.font="600 28px sans-serif";c.fillText("鴨巴甸街",24,260);
    c.font="700 42px sans-serif";c.fillText("35",24,316);
    c.font="500 24px sans-serif";c.fillText("Aberdeen",24,358);
    c.fillText("Street",24,388);
    c.fillStyle="#f6f4ee";c.font="600 24px sans-serif";
    c.fillText("HOLLYWOOD",w*.47,96);
    c.fillText("STAUNTON",w*.47,140);
    c.fillText("COURTYARD",w*.47,184);
    c.fillText("THE QUBE",w*.47,300);
    c.fillText("PLATEAU 4/F",w*.47,344);
  },384,512);
  // Creeping ivy foliage cascading over top & flank of terracotta portal (ext_overview_2015.jpg)
  for(const [ix,iy,iz,iw,ih,id] of [
    [35.2,pY0+5.18,34.4,6.4,.42,3.8],[37.9,pY0+3.60,36.4,1.3,2.8,.35],[37.6,pY0+3.20,32.5,1.2,2.4,.35]
  ]) box(base,bambooMat,ix,iy,iz,iw,ih,id);

  // D. Official Hong Kong Street Nameplates (ext_overview_2015.jpg, ext_aberdeen_2025_01.jpg!)
  function hkStreetSign(x,y,z,rotY,en,zh){
    signPlaque(base,x,y,z,1.55,.46,rotY,(c,w,h)=>{
      c.fillStyle="#f4f2ea";c.fillRect(0,0,w,h);
      c.strokeStyle="#1b1d1e";c.lineWidth=10;c.strokeRect(10,10,w-20,h-20);
      c.fillStyle="#181a1b";c.textAlign="center";c.textBaseline="middle";
      c.font="700 44px Arial,sans-serif";c.fillText(en,w/2,h*.36);
      c.font="700 44px 'Noto Sans TC',sans-serif";c.fillText(zh,w/2,h*.72);
    },512,160);
  }
  hkStreetSign(41.5,Y_GARDEN+1.05,36.42,0,"ABERDEEN STREET","鴨 巴 甸 街");
  hkStreetSign(43.76,Y_GARDEN+1.05,32.5,pi/2,"HOLLYWOOD ROAD","荷 李 活 道");
  hkStreetSign(-39.56,Y_STAUNTON+1.35,28.5,-pi/2,"STAUNTON STREET","士 丹 頓 街");
  hkStreetSign(-24.0,Y_P3+1.45,-40.05,pi,"SHING WONG STREET","城 皇 街");

  // E. Permanent Block & Heritage Signs ("B BLOCK HOLLYWOOD", "A BLOCK STAUNTON", JPC Clubhouse, Glimpse PMQ)
  signPlaque(body,0.44,Y_COURT+2.20,29.5,1.85,.62,-pi/2,(c,w,h)=>{
    c.fillStyle="#e8e5dc";c.fillRect(0,0,w,h);
    c.fillStyle="#1c2224";c.fillRect(28,34,90,90);
    c.fillStyle="#ffffff";c.font="700 66px Arial,sans-serif";c.textAlign="center";c.textBaseline="middle";
    c.fillText("B",73,82);
    c.fillStyle="#1f5954";c.textAlign="left";c.font="700 52px Arial,sans-serif";
    c.fillText("HOLLYWOOD",140,72);
    c.fillStyle="#3a4244";c.font="600 32px sans-serif";c.fillText("BLOCK B · H 座",140,122);
  },512,160);
  signPlaque(body,-17.90,Y_COURT+2.20,29.5,1.85,.62,pi/2,(c,w,h)=>{
    c.fillStyle="#e8e5dc";c.fillRect(0,0,w,h);
    c.fillStyle="#1c2224";c.fillRect(28,34,90,90);
    c.fillStyle="#ffffff";c.font="700 66px Arial,sans-serif";c.textAlign="center";c.textBaseline="middle";
    c.fillText("A",73,82);
    c.fillStyle="#1f5954";c.textAlign="left";c.font="700 52px Arial,sans-serif";
    c.fillText("STAUNTON",140,72);
    c.fillStyle="#3a4244";c.font="600 32px sans-serif";c.fillText("BLOCK A · S 座",140,122);
  },512,160);
  // Underground Interpretation Area sign band on Courtyard glazed pavilion (ref ext_void_2022_01.jpg!)
  signPlaque(body,-11.68,Y_COURT+2.18,4.60,2.45,.62,pi/2,(c,w,h)=>{
    c.fillStyle="#1f5954";c.fillRect(0,0,w,h);
    c.fillStyle="#f4f2ea";c.textAlign="center";c.textBaseline="middle";
    c.font="700 44px 'Noto Sans TC',sans-serif";c.fillText("地下展示廊",w/2,h*.36);
    c.font="500 28px Arial,sans-serif";c.fillText("Underground Interpretation Area",w/2,h*.74);
  },512,128);
  // Former Central JPC Clubhouse facade lettering (ref ext_overview_2015.jpg)
  signPlaque(body,24.0,Y_GARDEN+6.60,33.58,3.60,.68,0,(c,w,h)=>{
    c.fillStyle="#eae8e1";c.fillRect(0,0,w,h);
    c.fillStyle="#223032";c.textAlign="center";c.textBaseline="middle";
    c.font="700 26px Arial,sans-serif";c.fillText("CENTRAL JUNIOR POLICE CALL CLUBHOUSE",w/2,h*.36);
    c.font="700 34px 'Noto Sans TC',sans-serif";c.fillText("前 中 區 少 年 警 訊 會 所",w/2,h*.74);
  },640,128);

  // F. PMQ White-and-Teal Wayfinding Directory Monoliths (ref ext_plateau.jpg & ext_rubble_wall.jpg!)
  function monolith(parent,x,y,z,rotY){
    box(parent,plaster,x,y+1.02,z,.68,2.04,.16,rotY);
    box(parent,teal,x,y+1.68,z,.64,.52,.18,rotY);
    box(parent,steel,x,y+.04,z,.76,.08,.36,rotY);
  }
  monolith(base,21.2,Y_GARDEN,-14.6,pi/2);    // Hollywood Garden directory monolith beside grand stairs
  monolith(roof,-8.8,Y_QUBE_TOP,-8.5,0);      // 4/F Plateau rooftop garden directory monolith
  monolith(base,-4.5,Y_COURT,34.5,0);         // Courtyard Aberdeen St entrance directory monolith

  // G. Close-Only Architectural Refinements:
  // 1) Vertical aluminum louver slats on the 35 Aberdeen St main folding entrance gates (ext_aberdeen_sign_2022.jpg)
  for(const [gx,nHalf] of [[-14.90,9],[-2.20,7]]){
    for(let i=-nHalf;i<=nHalf;i++) box(base,steel,gx+i*.24,Y_COURT+1.35,36.8,.055,2.55,.12);
  }
  // 2) Staunton Street tubular steel pergola bars atop sidewalk canopy (ref 06.jpg)
  for(let z=-32;z<=14;z+=1.35){
    beam(body,steel,[-39.25,Y_STAUNTON+2.58,z],[-35.45,Y_STAUNTON+2.58,z],.075,.075);
  }
  // 3) Grand Granite Staircase cylindrical glowing bollard lights (ref ext_retaining_steps.jpg!)
  const bollards=[];
  for(let i=0;i<6;i++){
    const t=(i+.5)/6;
    const bz=-13.2+11.2*t,by=Y_GARDEN+(Y_COURT-Y_GARDEN)*t;
    tube(base,darkMetal,23.35,by+.42,bz,.11,.84,.11,12);
    tube(base,warmLamp,23.35,by+.88,bz,.10,.14,.10,12);
    bollards.push([23.35,by+.88,bz]);
  }
  // 4) Courtyard perimeter warm floodlight bollards + corridor ceiling linear tubes (glowing warmly at night!)
  for(const bz of [-2.0,4.0,11.0,18.0,25.0,32.0]){
    for(const bx of [-17.45,0.02]){
      tube(base,darkMetal,bx,Y_COURT+.40,bz,.09,.80,.09,10);
      tube(base,warmLamp,bx,Y_COURT+.84,bz,.08,.12,.08,10);
    }
  }
  // Open-air corridor ceiling linear light strips inside both Staunton & Hollywood corridors (ref ext_night_2017.jpg!)
  for(let b=0;b<7;b++){
    const lz=-31.0+(b+.65)*(58.2/7);
    for(let f=0;f<6;f++) box(body,warmLamp,-19.15,Y_COURT+3.80+f*3.20+2.92,lz,.14,.06,2.20);
    for(let f=0;f<5;f++) box(body,warmLamp,1.65,Y_COURT+3.80+f*3.20+2.92,lz,.14,.06,2.20);
  }
  // 5) 4/F PLATEAU Organic Bamboo Groves & Lush Fern/Palm Fronds (ref 07.jpg & ext_terrace_2018_01.jpg!)
  const bambooCulm=mat(0x6c8848,.82,.02);
  const bambooCanopy=mat(0x4c7838,.90,.01,{vertexColors:true,side:T.DoubleSide});
  const bambooSpray=hk.spray(19514,42);
  const fernTuft=new T.IcosahedronGeometry(1,1);
  for(const [bx,bz] of [[-15.2,-7.0],[-13.5,-9.5],[-4.2,-8.0],[-2.5,-11.0],[-14.5,-21.0],[-12.8,-25.0],[-4.8,-22.0],[-3.0,-26.0]]){
    // Low rounded fern/palm shrub mounds in planter
    emit(roof,bambooMat,fernTuft,bx,Y_QUBE_TOP+1.15,bz,1.15,.55,1.10,rand()*pi);
    // Slender multi-culm bamboo stalks with feathery leafy foliage sprays (ZERO blocky cubes!)
    for(let c=0;c<4;c++){
      const ox=(rand()-.5)*1.8,oz=(rand()-.5)*1.8,bh=3.4+rand()*2.4;
      tube(roof,bambooCulm,bx+ox,Y_QUBE_TOP+.70+bh/2,bz+oz,.028,bh,.018,6);
      emit(roof,bambooCanopy,bambooSpray,bx+ox,Y_QUBE_TOP+.70+bh*.78,bz+oz,.95,1.25,.95,rand()*pi);
      emit(roof,bambooCanopy,bambooSpray,bx+ox,Y_QUBE_TOP+.70+bh*.96,bz+oz,.80,1.05,.80,rand()*pi);
    }
  }
  // Timber ramp & brushed stainless handrails on 4/F Plateau (ref ext_plateau.jpg!)
  for(const rx of [-10.8,-6.8]){
    beam(roof,steel,[rx,Y_QUBE_TOP+1.05,-5.5],[rx,Y_QUBE_TOP+1.05,-29.0],.045,.045);
    for(let rz=-6;rz>=-28;rz-=4.4) tube(roof,steel,rx,Y_QUBE_TOP+.52,rz,.032,1.04,.032,8);
  }
  // 6) JPC Clubhouse deep-teal horizontal louver slats & patio heater umbrellas (ext_clubhouse.jpg)
  for(const wy of [Y_GARDEN+1.75,Y_GARDEN+5.35]){
    for(let k=-6;k<=6;k++) box(body,darkMetal,26.6,wy+k*.14,2.35,3.30,.04,.06);
    for(const sz of [5.8,23.8]){
      for(let k=-6;k<=6;k++) box(body,darkMetal,31.12,wy+k*.14,sz,.06,.04,3.05);
    }
  }
  // 7) Shing Wong Street granite step handrails (black-and-red heritage railings per 39.jpg!)
  const redPost=mat(0x9e2524,.55,.20);
  beam(ground,darkMetal,[27.5,1.05,-40.5],[-43.0,Y_STAUNTON+1.05,-40.5],.06,.06);
  beam(ground,darkMetal,[27.5,1.05,-45.0],[-43.0,Y_STAUNTON+1.05,-45.0],.06,.06);
  for(let i=0;i<=14;i++){
    const t=i/14,px=27.5-70.5*t,py=Y_STAUNTON*t;
    box(ground,redPost,px,py+.55,-40.5,.07,1.10,.07);
    box(ground,redPost,px,py+.55,-45.0,.07,1.10,.07);
  }
  // 8) Hong Kong Street Lamps along Aberdeen St, Staunton St outer curb & Hollywood Rd (clear of gate, canopy & annex!)
  const lampSites=[
    [-41.05,Y_STAUNTON,18.0],[-41.05,Y_STAUNTON,-22.5],
    [10.0,aberdeenY(10.0),38.0],[38.0,aberdeenY(38.0),38.0],
    [45.5,0.05,12.0],[38.0,0.05,-16.0]
  ];
  for(const [lx,ly,lz] of lampSites){
    tube(ground,steel,lx,ly+3.4,lz,.075,6.8,.055,8);
    box(ground,warmLamp,lx,ly+6.85,lz,.55,.14,.22);
  }

  return {
    setNight(isNight){
      // Hook for any future night-only toggles
      void isNight;
    }
  };
};
