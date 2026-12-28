// PMQ Close Streets (Round 2 Overhaul):
// Fixes:
// - [0]  Opens the Staunton St 1889 granite pillar entrance into a real walkable timber deck + descending 8-step stair,
//        builds the real hinged brushed-steel vertical-bar gate leaf holding the teal PMQ letters (ZERO floating letters!),
//        and rebuilds the dark charcoal steel portal frame + circular-tube louvred translucent glass canopy (17.jpg, 01.jpg, 25.jpg!)
// - [1]  Continuous Shing Wong St 1889 granite rubble retaining wall + stepped Staunton corner white/teal wall (sw2024_1/2, 35.jpg!)
// - [2]  Granite rubble retaining wall solidly supporting the white garden entrance wall right of terracotta portal (32.jpg!)
// - [14] Compact traditional right-to-left Aberdeen St plate ("街 甸 巴 鴨") + 2025 pink peony floral mural on white garden wall (32.jpg!)
// - [18] Hand-lettered brush-style 35 Aberdeen St plaque + front/back staggered vertical steel gate bars (13.jpg!)
// - [20] Authentic red + blue twin HK fire hydrants, clear corner yellow-box markings, clean Shing Wong handrails clear of stone wall & zero floating black bar in 35.jpg!
window.pmqStreets=L=>{
  const {kit,S,T,hk,pi,atlas,m,quad,signPlaque}=L;
  const {emit,box,tube,beam,base,body,ground}=kit;
  const {Y_GARDEN,Y_P3,Y_COURT,Y_STAUNTON,aberdeenY,shingWongY,neWallPts}=S;

  // =========================================================================
  // 1. STAUNTON STREET OPEN 1889 PILLAR ENTRANCE, HINGED PMQ GATE & CHARCOAL GLASS CANOPY (Findings [0] & [12]!)
  // =========================================================================
  // Low white/teal Staunton boundary walls flanking the OPEN granite pillar passage (z = -15.10..-10.05 completely open!)
  for(const [z0,z1] of [[-38.5,-15.5],[-9.6,15.8]]){
    const len=z1-z0,zc=(z0+z1)/2;
    box(base,m.plaster,-39.25,Y_STAUNTON+.50,zc,.34,1.00,len);
    box(base,m.teal,-39.25,Y_STAUNTON+1.05,zc,.44,.08,len+.04);
    box(base,m.clearRail,-39.25,Y_STAUNTON+1.52,zc,.05,.86,len-.4);
    const np=Math.max(2,Math.round(len/6.5));
    for(let i=0;i<=np;i++){
      const pz=z0+len*i/np;
      box(base,m.plaster,-39.25,Y_STAUNTON+.92,pz,.60,1.84,.60);
      box(base,m.teal,-39.25,Y_STAUNTON+1.89,pz,.68,.10,.68);
    }
  }
  // Open walkable timber threshold deck & 8 dressed granite steps descending cleanly from Y_STAUNTON (5.85) to Y_COURT (4.70) (17.jpg!)
  box(base,m.plateauDeck,-38.65,Y_STAUNTON+.02,-12.58,1.50,.10,4.65);
  for(let s=0;s<8;s++){
    const sx=-37.75+s*.42,sy=Y_STAUNTON-(s+.5)*((Y_STAUNTON-Y_COURT)/8);
    box(base,m.granite,sx,Y_COURT+(sy-Y_COURT)/2,-12.58,.46,Math.max(.14,sy-Y_COURT),4.30);
  }
  // Grounded dark-teal stair handrails with vertical stanchions anchored cleanly into the granite steps (NO stray diagonal green rods!)
  for(const rz of [-10.50,-14.65]){
    beam(base,m.teal,[-37.8,Y_STAUNTON+.92,rz],[-34.4,Y_COURT+.92,rz],.045,.045);
    beam(base,m.teal,[-37.8,Y_STAUNTON+.54,rz],[-34.4,Y_COURT+.54,rz],.030,.030);
    for(let k=0;k<=3;k++){
      const t=k/3,px=-37.8+3.4*t,py=Y_STAUNTON-(Y_STAUNTON-Y_COURT)*t;
      box(base,m.teal,px,py+.46,rz,.045,.94,.045);
    }
  }

  // Real HINGED brushed-aluminum vertical-bar steel gate leaf hinged to north granite pillar (-14.70) & swung ~24 deg open (17.jpg!)
  // The sculpted Blender PMQ letters bolt directly onto this vertical-bar gate leaf (ZERO floating letters!)
  {
    const pivot=new T.Group();
    pivot.position.set(-39.12,Y_STAUNTON+.08,-14.62);
    pivot.rotation.y=-pi/2+0.26; // Swung gracefully open toward courtyard just like 17.jpg!
    const leafW=3.20,leafH=2.50;
    const mkBar=(matObj,x,y,z,w,h,d)=>{
      const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),matObj);
      mesh.position.set(x,y,z);
      pivot.add(mesh);
    };
    // Outer brushed-steel gate perimeter frame + mid horizontal bracing rail
    mkBar(m.steel,leafW/2,leafH-.06,0,leafW,.11,.10);
    mkBar(m.steel,leafW/2,.06,0,leafW,.11,.10);
    mkBar(m.steel,.06,leafH/2,0,.11,leafH,.10);
    mkBar(m.steel,leafW-.06,leafH/2,0,.11,leafH,.10);
    mkBar(m.steel,leafW/2,1.25,0,leafW,.05,.06);
    // 13 vertical brushed-steel picket bars spanning the gate leaf
    for(let i=1;i<=13;i++) mkBar(m.steel,leafW*i/14,leafH/2,0,.042,leafH-.18,.07);
    // Mount Blender 3D cutout teal PMQ letters bolted directly onto the vertical bars of the hinged leaf!
    const gateLogoGeo=window.pmqGateLogo(T);
    const logoMesh=new T.Mesh(gateLogoGeo,m.tealBright);
    logoMesh.position.set(leafW*.50,.18,.04);
    pivot.add(logoMesh);
    base.add(pivot);
  }

  // Dark Charcoal Steel Portal Frame + Circular-Tube Louvred Translucent Glass Canopy along Staunton St (17.jpg, 01.jpg, 25.jpg — Findings [0] & [12]!)
  // Tall dark charcoal I-beam portal frame directly framing the 1889 granite pillar entrance (17.jpg!)
  for(const pz of [-15.65,-9.55]) box(body,m.darkMetal,-38.55,Y_STAUNTON+1.62,pz,.20,3.24,.20);
  box(body,m.darkMetal,-38.55,Y_STAUNTON+3.20,-12.60,.24,.22,6.30);
  // Continuous cantilevered dark charcoal steel canopy frame + translucent glass roof (`m.stauntonCanopyGlass`) along Staunton St
  box(body,m.darkMetal,-39.20,Y_STAUNTON+2.42,-9.5,.18,.22,48.5);
  box(body,m.darkMetal,-35.60,Y_STAUNTON+2.74,-9.5,.16,.20,48.5);
  // Slanted translucent glass canopy roof (tilted slightly upward toward building wall per 01.jpg & 25.jpg!)
  quad(body,m.stauntonCanopyGlass,[-39.30,Y_STAUNTON+2.54,14.75],[-35.50,Y_STAUNTON+2.84,14.75],[-35.50,Y_STAUNTON+2.84,-33.75],[-39.30,Y_STAUNTON+2.54,-33.75]);
  for(let z=-32.0;z<=14.0;z+=5.6){
    box(body,m.darkMetal,-38.65,Y_STAUNTON+1.26,z,.14,2.52,.14);
    beam(body,m.darkMetal,[-39.25,Y_STAUNTON+2.44,z],[-33.70,Y_STAUNTON+2.84,z],.12,.18);
  }
  // Dense circular-tube steel louvre purlins beneath the glass canopy (17.jpg!)
  for(let z=-33.0;z<=14.4;z+=1.15){
    beam(body,m.darkMetal,[-39.25,Y_STAUNTON+2.48,z],[-35.55,Y_STAUNTON+2.78,z],.055,.055);
  }

  // =========================================================================
  // 2. ABERDEEN STREET STEPPED WALLS, STAGGERED 35 ABERDEEN ST GATES & BLENDER PILLARS/LOGOS
  // =========================================================================
  for(let s=0;s<6;s++){
    const sx=-37.5+s*3.2,sy=aberdeenY(sx);
    // Cleanly embedded vertical transitions + full footing down to courtyard slab (seals under-wall gap, ZERO flicker!)
    const yFoot=Math.min(sy,Y_COURT-.12),hPlinth=sy+.24-yFoot;
    box(base,m.teal,sx,yFoot+hPlinth/2,36.8,3.18,hPlinth,.46);
    box(base,m.plaster,sx,sy+.90,36.8,3.14,1.40,.40);
    box(base,m.teal,sx,sy+1.61,36.8,3.22,.10,.48);
  }
  for(let s=0;s<5;s++){
    const sx=4.0+s*5.2,sy=aberdeenY(sx);
    const yBase=sy-.15,hRubble=Math.max(.2,Y_COURT-yBase-3.2);
    if(sx>22.0) box(base,m.rubbleWall,sx,yBase+hRubble/2,36.6,5.16,hRubble,.46);
    box(base,m.teal,sx,sy+.12,36.6,5.14,.24,.46);
    box(base,m.plaster,sx,sy+.90,36.6,5.10,1.40,.40);
    box(base,m.teal,sx,sy+1.61,36.6,5.16,.10,.48);
  }
  // Lower Aberdeen St 1889 granite rubble retaining wall solidly supporting white garden entrance wall right of terracotta portal (32.jpg — Finding [2]!)
  quad(base,m.rubbleWall,[38.2,aberdeenY(38.2)-.06,36.33],[43.6,0,36.33],[43.6,Y_GARDEN,36.33],[38.2,Y_GARDEN,36.33]);
  box(base,m.granite,40.9,Y_GARDEN+.06,36.12,5.5,.20,.56);
  box(base,m.teal,40.9,Y_GARDEN+.27,36.12,5.3,.22,.46);
  box(base,m.plaster,40.9,Y_GARDEN+.88,36.12,5.3,1.08,.38);
  box(base,m.teal,40.9,Y_GARDEN+1.43,36.12,5.4,.10,.48);

  // Authentic STAGGERED-DEPTH brushed-aluminum vertical-slat gates at 35 Aberdeen St (13.jpg & 42.jpg — Finding [18]!)
  for(const [gx,gw,nHalf] of [[-14.90,4.60,9],[-2.20,3.80,7]]){
    box(base,m.steel,gx,Y_COURT+2.64,36.8,gw,.14,.16);
    box(base,m.steel,gx,Y_COURT+.12,36.8,gw,.12,.16);
    box(base,m.steel,gx-gw/2+.06,Y_COURT+1.38,36.8,.12,2.60,.16);
    box(base,m.steel,gx+gw/2-.06,Y_COURT+1.38,36.8,.12,2.60,.16);
    for(let i=-nHalf;i<=nHalf;i++){
      const zOff=(i%2===0)?0.055:-0.055; // Front/back alternating depth stagger matching 13.jpg!
      const barW=(Math.abs(i)%3===1)?0.085:0.048;
      box(base,m.steel,gx+i*.24,Y_COURT+1.35,36.8+zOff,barW,2.55,.065);
    }
  }
  for(let k=0;k<4;k++){
    const gx=-10.0+k*2.5,gy=aberdeenY(gx);
    if(Y_COURT>gy+.08) box(base,m.granite,gx,(Y_COURT+gy)/2,36.9,2.55,Y_COURT-gy,.65);
  }

  // Mount Blender 1889 Central School Granite Gate Pillars (4 instances!)
  const pillarGeo=window.pmqGranitePillar(T);
  for(const [px,py,pz,rot] of [
    [-39.25,Y_STAUNTON,-15.10,0],
    [-39.25,Y_STAUNTON,-10.05,0],
    [38.35, aberdeenY(38.35)+.04,36.05,0],
    [43.45, Y_GARDEN-.04,35.95,0]
  ]) emit(base,m.granite,pillarGeo,px,py,pz,1,1,1,rot);

  // Mount Blender 3D Cutout 'PMQ' Monumental Gate Logos on 35 Aberdeen St folding gates (2 instances + 1 on Staunton hinged gate = 3!)
  const gateLogoGeo=window.pmqGateLogo(T);
  emit(base,m.tealBright,gateLogoGeo,-13.70,Y_COURT+.22,36.92,1.02,1.05,1.0,0);
  emit(base,m.tealBright,gateLogoGeo,-2.20, Y_COURT+.22,36.92,1.10,1.08,1.0,0);

  // =========================================================================
  // 3. VERIFIED PERMANENT STREET PLAQUES & 2025 FLORAL MURAL (Findings [14] & [18]!)
  // =========================================================================
  // A. Stylized hand-lettered brush-script "鴨巴甸街 35 號 / 35, Aberdeen Street" black plaque on 35 Aberdeen St gate (13.jpg — Finding [18]!)
  signPlaque(base,-16.12,Y_COURT+1.32,36.98,1.65,.95,0,(c,w,h)=>{
    c.fillStyle="#181a1b";c.fillRect(0,0,w,h);
    c.strokeStyle="#3e4446";c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
    c.fillStyle="#f4f3ee";c.textAlign="center";c.textBaseline="middle";
    c.font="italic 600 62px 'Kaiti TC','KaiTi','DFKai-SB','Noto Serif TC',Georgia,serif";
    c.fillText("鴨巴甸街 35 號",w/2,h*.37);
    c.font="italic 500 46px 'Brush Script MT','Segoe Script',Georgia,serif";
    c.fillText("35, Aberdeen Street",w/2,h*.70);
  },512,288);

  // B. Compact traditional right-to-left "ABERDEEN STREET / 街 甸 巴 鴨" HK street plate (proud of floral mural — ZERO clipping!)
  signPlaque(base,41.6,Y_GARDEN+1.16,36.365,1.16,.34,0,(c,w,h)=>{
    c.fillStyle="#f0eee6";c.fillRect(0,0,w,h);
    c.strokeStyle="#1b1d1e";c.lineWidth=8;c.strokeRect(8,8,w-16,h-16);
    c.fillStyle="#181a1b";c.textAlign="center";c.textBaseline="middle";
    c.font="700 42px Arial,sans-serif";c.fillText("ABERDEEN STREET",w/2,h*.35);
    c.font="700 44px 'Noto Sans TC',sans-serif";c.fillText("街 甸 巴 鴨",w/2,h*.73);
  },512,160);

  // C. Detailed 2025 Large Pink Peony & Dark-Teal Botanical Mural filling the white garden entrance wall richly (32.jpg Feb 2025!)
  signPlaque(base,40.9,Y_GARDEN+.88,36.335,5.15,1.04,0,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    // Soft pale-pink botanical circle on the right half (matching 32.jpg!)
    c.fillStyle="rgba(232,152,174,0.86)";
    c.beginPath();c.arc(w*.74,h*.62,h*.48,0,Math.PI*2);c.fill();
    // Large sweeping dark-teal veined botanical leaves flanking the oversized peony blossom (32.jpg!)
    const leaves=[[52,124,-.65,78,28],[98,38,.45,74,26],[286,34,-.35,80,26],[344,132,.52,86,28],[432,118,-.58,76,26],[534,42,.38,84,26],[596,124,-.48,80,26],[468,36,.68,68,24],[145,142,-.25,68,24]];
    for(const [lx,ly,rot,rx,ry] of leaves){
      c.save();c.translate(lx,ly);c.rotate(rot);
      c.fillStyle="#1f5852";c.beginPath();c.ellipse(0,0,rx,ry,0,0,Math.PI*2);c.fill();
      c.strokeStyle="#eef2ee";c.lineWidth=2.4;
      c.beginPath();c.moveTo(-rx*.82,0);c.lineTo(rx*.82,0);c.stroke();
      for(let v=-2;v<=2;v++){c.beginPath();c.moveTo(v*rx*.28,0);c.lineTo(v*rx*.28+14,ry*.74);c.moveTo(v*rx*.28,0);c.lineTo(v*rx*.28+14,-ry*.74);c.stroke();}
      c.restore();
    }
    // Iconic oversized lush layered pink & white peony blossom spanning nearly full wall height (32.jpg!)
    const cx=196,cy=86;
    const rings=[[96,10,"#f5e4ea","#263030"],[74,9,"#ea95ae","#263030"],[52,8,"#de6c8e","#263030"],[30,7,"#f4a8be","#263030"]];
    for(const [rad,nP,fill,stk] of rings){
      for(let p=0;p<nP;p++){
        const a=p*(Math.PI*2/nP)+(rad*.03);
        c.fillStyle=fill;c.strokeStyle=stk;c.lineWidth=2.4;
        c.beginPath();c.ellipse(cx+Math.cos(a)*rad*.46,cy+Math.sin(a)*rad*.46,rad*.44,rad*.32,a,0,Math.PI*2);c.fill();c.stroke();
      }
    }
    c.fillStyle="#f4d06e";c.beginPath();c.arc(cx,cy,12,0,Math.PI*2);c.fill();
  },640,176,{transparent:true});

  // D. "Shing Wong Street / 城皇街 2-14" chevron street sign on twin rear poles (39.jpg, sw2024_1.jpg!)
  const swAng=-pi*.75,swCx=Math.cos(swAng),swSz=-Math.sin(swAng),swBx=-Math.sin(swAng),swBz=-Math.cos(swAng);
  for(const ox of [-.36,.36]) box(ground,m.galv,-39.6+swCx*ox+swBx*.06,Y_STAUNTON+1.4,-38.8+swSz*ox+swBz*.06,.055,2.8,.055);
  signPlaque(ground,-39.6,Y_STAUNTON+2.45,-38.8,1.18,.42,swAng,(c,w,h)=>{
    c.fillStyle="#1c1e20";c.fillRect(0,0,w,h);
    c.fillStyle="#e8e6de";
    c.beginPath();c.moveTo(16,h/2);c.lineTo(70,12);c.lineTo(w-70,12);c.lineTo(w-16,h/2);c.lineTo(w-70,h-12);c.lineTo(70,h-12);c.fill();
    c.fillStyle="#181a1b";c.textAlign="center";c.textBaseline="middle";
    c.font="600 46px Arial,sans-serif";c.fillText("Shing Wong Street",w/2,h*.34);
    c.font="700 48px 'Noto Sans TC',sans-serif";c.fillText("城 皇 街  2-14",w/2,h*.70);
  },512,180);

  // =========================================================================
  // 4. NATURAL 4-SIDE ALPHA-FEATHERED STREETS & STEPPED GRANITE STAIRS (ZERO HARD PLINTH, ZERO CORNER OVERLAP!)
  // =========================================================================
  const abOutZ=atlas?42.6:48.2;
  const stOutX=atlas?-46.0:-54.0;
  const swOutZ=atlas?-44.6:-48.2;
  const hwOutOff=atlas?6.0:12.6;
  const uvFade=[[0,0],[1,0],[1,1],[0,1]];

  // --- A. Sloped 鴨巴甸街 Aberdeen Street (+Z front) — exact vertex break at x = 43.6 (where aberdeenY reaches 0.00) so ZERO wedge gap at Hollywood Rd junction! ---
  const abXs=[];
  for(let i=0;i<=15;i++) abXs.push(stOutX+(43.6-stOutX)*i/15);
  abXs.push(45.9,43.7+hwOutOff);
  for(let i=0;i<abXs.length-1;i++){
    const x0=abXs[i],x1=abXs[i+1];
    const y0=aberdeenY(x0),y1=aberdeenY(x1);
    if(x1>-41.2&&x0<43.7){
      const sx0=Math.max(-41.2,x0),sx1=Math.min(43.7,x1),sy0=aberdeenY(sx0),sy1=aberdeenY(sx1);
      const sy0Top=Math.min(5.94,sy0+.14),sy1Top=Math.min(5.94,sy1+.14);
      quad(ground,m.walkFade,[sx0,sy0Top,38.6],[sx1,sy1Top,38.6],[sx1,sy1Top,36.4],[sx0,sy0Top,36.4]);
    }
    if(x1>-41.2&&x0<45.9){
      const kx0=Math.max(-41.2,x0),kx1=Math.min(45.9,x1),ky0=aberdeenY(kx0),ky1=aberdeenY(kx1);
      const ky0Top=Math.min(5.94,ky0+.14),ky1Top=Math.min(5.94,ky1+.14);
      quad(ground,m.granite,[kx0,ky0,38.6],[kx1,ky1,38.6],[kx1,ky1Top,38.6],[kx0,ky0Top,38.6]);
    }
    quad(ground,m.roadFade,[x0,y0,abOutZ],[x1,y1,abOutZ],[x1,y1,38.6],[x0,y0,38.6]);
    if(x1>-41.2&&x0<45.9){
      const lx0=Math.max(-41.2,x0),lx1=Math.min(45.9,x1),ly0=aberdeenY(lx0),ly1=aberdeenY(lx1);
      for(const yz of [38.92,39.14]){
        quad(ground,m.yellowLine,[lx0,ly0+.02,yz+.045],[lx1,ly1+.02,yz+.045],[lx1,ly1+.02,yz-.045],[lx0,ly0+.02,yz-.045]);
      }
    }
    if(i%2===0&&x0>-38&&x1<42){
      quad(ground,m.whiteLine,[x0,y0+.02,41.65],[x1,y1+.02,41.65],[x1,y1+.02,41.53],[x0,y0+.02,41.53]);
    }
  }
  // Painted white "STOP" road marking at lower Aberdeen St approaching Hollywood Rd (32.jpg & 22.jpg!)
  {
    const sx=41.5,sy=aberdeenY(sx);
    const slopeAng=Math.atan2(aberdeenY(43.5)-aberdeenY(39.5),4.0);
    const stopTex=hk.canvas(256,128,(c,w,h)=>{
      c.clearRect(0,0,w,h);
      c.fillStyle="rgba(225,222,212,0.82)";
      c.font="700 76px Arial,sans-serif";c.textAlign="center";c.textBaseline="middle";
      c.fillText("STOP",w/2,h/2);
    });
    const sm=new T.MeshStandardMaterial({map:stopTex,transparent:true,depthWrite:false,roughness:.92,polygonOffset:true,polygonOffsetFactor:-4});
    const mesh=new T.Mesh(new T.PlaneGeometry(2.1,1.05).rotateX(-pi/2),sm);
    mesh.position.set(sx,sy+.03,40.4);
    mesh.rotation.z=slopeAng;
    mesh.rotation.y=pi/2;
    ground.add(mesh);
  }

  // --- B. Level Hilltop 士丹頓街 Staunton Street (-X left, Y = 5.85 — opaque full carriageway + silky outward alpha-fade, ZERO corner overlap!) ---
  const stZ0=-39.6,stZ1=36.4;
  quad(ground,m.walkFade,[-41.2,Y_STAUNTON+.09,stZ1],[-39.2,Y_STAUNTON+.09,stZ1],[-39.2,Y_STAUNTON+.09,stZ0],[-41.2,Y_STAUNTON+.09,stZ0]);
  quad(ground,m.granite,[-41.2,Y_STAUNTON,stZ0],[-41.2,Y_STAUNTON,38.6],[-41.2,Y_STAUNTON+.09,38.6],[-41.2,Y_STAUNTON+.09,stZ0]);
  quad(ground,m.roadFade,[stOutX,Y_STAUNTON,38.6],[-41.2,Y_STAUNTON,38.6],[-41.2,Y_STAUNTON,swOutZ],[stOutX,Y_STAUNTON,swOutZ]);
  for(const yx of [-41.52,-41.74]){
    quad(ground,m.yellowLine,[yx-.045,Y_STAUNTON+.02,38.0],[yx+.045,Y_STAUNTON+.02,38.0],[yx+.045,Y_STAUNTON+.02,-39.5],[yx-.045,Y_STAUNTON+.02,-39.5]);
  }
  for(let z=-36;z<=34;z+=5.5){
    quad(ground,m.whiteLine,[-44.2,Y_STAUNTON+.02,z+2.6],[-44.08,Y_STAUNTON+.02,z+2.6],[-44.08,Y_STAUNTON+.02,z],[-44.2,Y_STAUNTON+.02,z]);
  }

  // --- C. Curving 荷李活道 Hollywood Road (+X right, Y = 0.0) + Outward-Facing Kerb + Smooth NE Corner Continuation + Corner Yellow-Box Junction (46.jpg!) ---
  const hwPts=[[27.1,-39.6],...neWallPts,[43.7,38.6]];
  for(let i=0;i<hwPts.length-1;i++){
    const [x0,z0]=hwPts[i],[x1,z1]=hwPts[i+1];
    const w0=x0+2.2,w1=x1+2.2,r0=x0+hwOutOff,r1=x1+hwOutOff;
    quad(ground,m.walkFade,[x0,.14,z0],[x1,.14,z1],[w1,.14,z1],[w0,.14,z0]);
    // Outward (+X) facing granite kerb (closes sky-through level crack along Hollywood Rd!)
    quad(ground,m.granite,[w1,0,z1],[w0,0,z0],[w0,.14,z0],[w1,.14,z1]);
    quad(ground,m.roadFade,[w0,0,z0],[w1,0,z1],[r1,0,z1],[r0,0,z0]);
    for(const dy of [.30,.52]){
      quad(ground,m.yellowLine,[w0+dy,.02,z0],[w1+dy,.02,z1],[w1+dy+.09,.02,z1],[w0+dy+.09,.02,z0]);
    }
  }
  // Smooth NE corner Hollywood Rd / Shing Wong junction continuation out to swOutZ (eliminates sharp NE cut in view-hollywood.png & seals kerb end!)
  quad(ground,m.granite,[29.3,0,-39.6],[27.1,0,-39.6],[27.1,.14,-39.6],[29.3,.14,-39.6]);
  quad(ground,m.roadFade,[27.1,0,swOutZ],[27.1,0,-39.6],[27.1+hwOutOff,0,-39.6],[27.1+hwOutOff,0,swOutZ]);
  // Crisp Hollywood Rd / Aberdeen St corner yellow-box junction perimeter + hatched cross grid (46.jpg!)
  {
    const bx0=46.1,bx1=51.8,bz0=33.5,bz1=42.8;
    quad(ground,m.yellowLine,[bx0,.025,bz0],[bx1,.025,bz0],[bx1,.025,bz0+.16],[bx0,.025,bz0+.16]);
    quad(ground,m.yellowLine,[bx0,.025,bz1-.16],[bx1,.025,bz1-.16],[bx1,.025,bz1],[bx0,.025,bz1]);
    quad(ground,m.yellowLine,[bx0,.025,bz0],[bx0+.16,.025,bz0],[bx0+.16,.025,bz1],[bx0,.025,bz1]);
    quad(ground,m.yellowLine,[bx1-.16,.025,bz0],[bx1,.025,bz0],[bx1,.025,bz1],[bx1-.16,.025,bz1]);
    for(let k=0;k<5;k++){
      const zA=bz0+k*1.85;
      quad(ground,m.yellowLine,[bx0,.024,zA],[bx1,.024,Math.min(bz1,zA+3.6)],[bx1,.024,Math.min(bz1,zA+3.76)],[bx0,.024,zA+.16]);
      quad(ground,m.yellowLine,[bx0,.024,Math.min(bz1,zA+3.6)],[bx1,.024,zA],[bx1,.024,zA+.16],[bx0,.024,Math.min(bz1,zA+3.76)]);
    }
  }

  // --- D. Multi-Flight Granite Staircase 城皇街 Shing Wong Street (-Z back, 51.jpg, 35.jpg, 39.jpg!) ---
  // Continuous 3.9 m tall 1889 granite rubble retaining wall from shingWongY(x) up to Y_COURT / Y_STAUNTON coping + stepped white/teal Staunton corner wall!
  const N_SW_WALL=16;
  for(let i=0;i<N_SW_WALL;i++){
    const x0=-39.2+66.4*i/N_SW_WALL,x1=-39.2+66.4*(i+1)/N_SW_WALL,xm=(x0+x1)/2;
    const yBot0=Math.max(0,shingWongY(x0)-.06),yBot1=Math.max(0,shingWongY(x1)-.06);
    const yTop=xm<-24.0?Y_STAUNTON-.25:xm<20.2?Y_COURT+.05:Y_GARDEN+1.1;
    if(yTop>Math.min(yBot0,yBot1)+.12){
      quad(base,m.rubbleWall,[x1,Math.min(yBot1,yTop),-39.62],[x0,Math.min(yBot0,yTop),-39.62],[x0,yTop,-39.62],[x1,yTop,-39.62]);
      box(base,m.granite,xm,yTop+.10,-39.50,x1-x0+.10,.22,.62);
    }
  }
  box(base,m.plaster,-31.8,Y_STAUNTON+.72,-39.48,14.6,1.64,.38);
  box(base,m.teal,-31.8,Y_STAUNTON+1.60,-39.48,14.7,.12,.48);

  // Multi-flight stepped granite treads & landings along Shing Wong Street — UPWARD (+Y) tread normal & OUTWARD (+X) riser normal, ZERO corner overlap!
  const N_SW=34;
  // Bottom step outward (+X) closure riser at x = 27.1 meeting Hollywood Rd cleanly at y = 0 (closes 9 cm bottom stair crack!)
  quad(ground,m.stepFade,[27.1,0,swOutZ],[27.1,.08,swOutZ],[27.1,.08,-39.6],[27.1,0,-39.6]);
  for(let i=0;i<N_SW;i++){
    const x0=27.1-68.3*i/N_SW,x1=27.1-68.3*(i+1)/N_SW;
    const isLanding=(i%7===3);
    const y0=shingWongY(x0);
    const y1=isLanding?y0:shingWongY(x1);
    const stepTop=Math.max(.08,(y0+y1)/2);
    // Upward-facing tread (+Y normal!) + outward-facing (+X) vertical granite riser
    quad(ground,m.stepFade,[x0,stepTop,swOutZ],[x1,stepTop,swOutZ],[x1,stepTop,-39.6],[x0,stepTop,-39.6]);
    if(!isLanding) quad(ground,m.stepFade,[x1,y0,swOutZ],[x1,stepTop,swOutZ],[x1,stepTop,-39.6],[x1,y0,-39.6]);
  }
  // Authentic Shing Wong St black vertical-picket handrails with RED vertical posts placed cleanly along outer stair edge (z = -43.4)
  const redPost=m.redPipe;
  for(const rz of [-43.4]){
    for(let i=0;i<14;i++){
      const x0=27.0-65.4*i/14,x1=27.0-65.4*(i+1)/14;
      const y0=shingWongY(x0),y1=shingWongY(x1);
      beam(ground,m.darkMetal,[x0,y0+1.02,rz],[x1,y1+1.02,rz],.05,.05);
      beam(ground,m.darkMetal,[x0,y0+.22,rz],[x1,y1+.22,rz],.035,.035);
      box(ground,redPost,x0,y0+.52,rz,.065,1.04,.065);
      for(let p=1;p<4;p++){
        const t=p/4,px=x0+(x1-x0)*t,py=y0+(y1-y0)*t;
        box(ground,m.darkMetal,px,py+.60,rz,.028,.82,.028);
      }
    }
    box(ground,redPost,-38.4,shingWongY(-38.4)+.52,rz,.065,1.04,.065);
  }
  for(let i=0;i<4;i++){
    const x0=-25.0-13.4*i/4,x1=-25.0-13.4*(i+1)/4;
    const y0=shingWongY(x0),y1=shingWongY(x1);
    beam(ground,m.darkMetal,[x0,y0+1.02,-41.4],[x1,y1+1.02,-41.4],.05,.05);
    box(ground,redPost,x0,y0+.52,-41.4,.065,1.04,.065);
  }

  // Tall galvanized vertical drainage & conduit pipes hugging the full 3.9 m 1889 Shing Wong granite cliff beside stone-wall banyan (35.jpg — Finding [9]!)
  for(const [px,rad] of [[-16.4,.075],[-15.9,.065],[-15.5,.055],[-8.2,.065]]){
    const y0=shingWongY(px);
    box(base,m.galv,px,(y0+Y_COURT+.05)/2,-39.68,rad*2,Math.max(.5,Y_COURT+.05-y0),rad*2);
  }

  // =========================================================================
  // 5. OFFICIAL HK_PROPS.roadside STREET FURNITURE + AUTHENTIC RED & BLUE TWIN HYDRANTS (Finding [20]!)
  // =========================================================================
  const r=window.HK_PROPS.roadside({hk,group:ground,seed:"pmq-central"});
  r.lamp(-40.8,10.2,pi/2,{y:Y_STAUNTON+.09,height:7.6,reach:1.4});
  r.lamp(-40.8,-22.5,pi/2,{y:Y_STAUNTON+.09,height:7.6,reach:1.4});
  r.lamp(-23.8,38.1,0,{y:aberdeenY(-23.8)+.14,height:7.4,reach:1.3});
  r.lamp(0.2,38.1,0,{y:aberdeenY(0.2)+.14,height:7.4,reach:1.3});
  r.lamp(29.8,38.0,0,{y:aberdeenY(29.8)+.14,height:7.2,reach:1.2});
  r.lamp(45.2,10.5,-pi/2,{y:.14,height:7.8,reach:1.5});
  r.lamp(42.2,-12.1,-pi/2,{y:.14,height:7.8,reach:1.5});
  r.lamp(34.3,-30.0,-pi/2,{y:.14,height:7.8,reach:1.5});
  r.lamp(-10.0,-42.1,pi,{y:shingWongY(-10.0),height:5.4,reach:.8});
  r.lamp(12.0,-42.1,pi,{y:shingWongY(12.0),height:5.4,reach:.8});

  // Authentic RED fresh-water + BLUE salt-water twin fire hydrants on Hollywood Road corner sidewalk (46.jpg — Finding [20]!)
  r.hydrant(44.8,31.2,{y:.14,color:"red"});
  {
    const bh=new T.Group();
    bh.position.set(44.8,.14,29.2);
    const pts=[[.14,0],[.14,.10],[.105,.16],[.105,.62],[.125,.66],[.11,.74],[.06,.80],[0,.82]].map(([x,y])=>new T.Vector2(x,y));
    bh.add(new T.Mesh(new T.LatheGeometry(pts,12),m.blueHydrant));
    const cap=new T.Mesh(new T.CylinderGeometry(.045,.045,.26,10).rotateZ(pi/2),m.blueHydrant);
    cap.position.set(0,.52,0);
    bh.add(cap);
    ground.add(bh);
  }

  r.rail([[-40.95,12.0],[-40.95,17.5]],{y:Y_STAUNTON+.09});
  r.rail([[-40.95,-35.0],[-40.95,-20.0]],{y:Y_STAUNTON+.09});

  for(const [mx,mz] of [[39.8,39.5],[36.2,39.2],[-12.0,39.6],[45.0,18.0],[-40.2,6.0]]){
    const my=mz>36?aberdeenY(mx):mx<-38?Y_STAUNTON+.09:.14;
    r.cover(mx,mz,{y:my,size:.68});
  }
  for(const gx of [38.0,40.4,20.0,-14.0]) r.grate(gx,38.8,{y:aberdeenY(gx),turn:0});
  r.grate(46.0,22.0,{y:0,turn:pi/2});
  r.grate(-41.4,14.0,{y:Y_STAUNTON,turn:pi/2});

  r.bin(44.2,18.5,pi/2,{y:.14,color:0x78502c});
  r.bin(-4.5,-42.2,pi,{y:shingWongY(-4.5),color:0x2b5e8f});
  r.bin(-16.8,24.5,pi/2,{y:Y_COURT,color:0x4a5256});
  r.bin(-0.2,24.5,-pi/2,{y:Y_COURT,color:0x4a5256});

  // Circular HK No-Right-Turn road traffic sign at lower Aberdeen/Hollywood corner (32.jpg & 22.jpg!)
  box(ground,m.galv,39.8,Y_GARDEN+1.4,36.8,.055,2.4,.055);
  signPlaque(ground,39.8,Y_GARDEN+2.3,36.88,.66,.66,0,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.fillStyle="#f4f2ec";c.beginPath();c.arc(w/2,h/2,w*.46,0,Math.PI*2);c.fill();
    c.strokeStyle="#b82422";c.lineWidth=w*.11;c.beginPath();c.arc(w/2,h/2,w*.41,0,Math.PI*2);c.stroke();
    c.strokeStyle="#1b1d1e";c.fillStyle="#1b1d1e";c.lineWidth=w*.09;c.lineCap="butt";
    c.beginPath();c.moveTo(w*.40,h*.74);c.lineTo(w*.40,h*.44);c.quadraticCurveTo(w*.40,h*.34,w*.52,h*.34);c.lineTo(w*.66,h*.34);c.stroke();
    c.beginPath();c.moveTo(w*.74,h*.34);c.lineTo(w*.58,h*.23);c.lineTo(w*.58,h*.45);c.closePath();c.fill();
    c.strokeStyle="#b82422";c.lineWidth=w*.09;
    c.beginPath();c.moveTo(w*.23,h*.23);c.lineTo(w*.77,h*.77);c.stroke();
  },256,256,{transparent:true});

  r.finish("pmq_roadside");
};
