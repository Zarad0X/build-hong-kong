// Hong Kong Science Museum, close-tier main building — Round 2 overhaul:
// - NW vertical pale slate-blue structural pilasters flush with horizontal beams (01.jpg, 26.jpg)
// - 7-column high-reflection NW portal curtain wall, slim smooth mirror halo ring (NO grooves!),
//   curved mirror-stainless fascia with centered red emblem ABOVE bilingual text, clean clear canopy
// - Two-tier flanking white square-frame pavilions (lower slab + roof posts + spotlights + small clear
//   glass pyramid) & pink-tiled rear wall with twin exhibition display cases behind left pavilion
// - Clear cylindrical stairwell glass revealing real white horizontal floor slabs inside (01.jpg, 26.jpg)
// - Deep recessed 3-storey curved brick-red perforated waffle wall at SW corner & NO detached front cage
// - Deep recessed dark-granite Granville Road drop-off colonnade & gleaming mirror barrel-arch canopy
//   on 48-segment smooth mirror stainless columns (ZERO jagged reflection artifacts!)
// - Authentic NE facade: ONLY 1 recessed square grey louver (5 fabricated windows removed!), deep SE
//   structural corner well, extended corrugated transformer enclosure with top frame
// - Exact NE Granville Rd tall narrow charcoal vertical louvers + double service doors (13.jpg)
// - Taller slender smooth rooftop pink cone topped with bright silver-grey metallic spire cap
window.scienceMuseumBuilding=L=>{
  const {T,hk,m,pi,TAU,Y1,YROOF,box,cyl,rod,beam,addMesh,building,entrance,crown,nightGroup,makeSignPlane,drawMuseumLogo}=L;

  // ---- Helper: abstract non-text science exhibition artwork (strictly ZERO invented text!) ----
  function makePosterMat(seed,palette){
    const tex=hk.canvas(256,512,(ctx,W,H)=>{
      const r=hk.rng(seed);
      const g=ctx.createLinearGradient(0,0,0,H);
      g.addColorStop(0,palette[0]);g.addColorStop(1,palette[1]);
      ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
      ctx.strokeStyle=palette[2];ctx.lineWidth=7;
      ctx.beginPath();ctx.arc(W*.52,H*.38,W*.34,0,TAU);ctx.stroke();
      ctx.beginPath();ctx.ellipse(W*.52,H*.38,W*.42,W*.16,.42,0,TAU);ctx.stroke();
      ctx.fillStyle=palette[3];
      ctx.beginPath();ctx.arc(W*.52,H*.38,W*.14,0,TAU);ctx.fill();
      for(let i=0;i<6;i++){
        ctx.fillStyle=i%2?palette[2]:palette[3];
        ctx.globalAlpha=.72;
        ctx.beginPath();ctx.arc(W*(.18+r()*.64),H*(.14+r()*.56),W*(.03+r()*.05),0,TAU);ctx.fill();
      }
      ctx.globalAlpha=1;
      ctx.fillStyle="rgba(255,255,255,0.82)";
      ctx.fillRect(W*.14,H*.74,W*.72,H*.025);
      ctx.fillStyle="rgba(255,255,255,0.55)";
      ctx.fillRect(W*.22,H*.80,W*.56,H*.018);
      ctx.fillRect(W*.28,H*.85,W*.44,H*.014);
    });
    tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
    return new T.MeshStandardMaterial({map:tex,roughness:.42,metalness:.05,side:T.DoubleSide});
  }
  const bannerMats=[
    makePosterMat(101,["#1b4c73","#3a88a8","#f2c24b","#e66248"]),
    makePosterMat(202,["#6f2438","#c9525e","#f5d77f","#82c8d8"]),
    makePosterMat(303,["#1c5c4a","#46967a","#f0b844","#e8e4d4"]),
    makePosterMat(404,["#2c386e","#5c74b8","#f2a248","#7ad2c4"]),
  ];

  // =========================================================================
  // 1. CENTRAL MAIN EXHIBITION BLOCK (x: -18.0 .. +22.5, z: -20.1 .. +20.1)
  // =========================================================================
  box(building,m.lobbyWall,2.25,13.6,-.5,39.6,17.2,29.0);
  box(building,m.roofDeck,2.25,YROOF-.35,0,40.5,.70,40.2);

  // ---- NW (+Z = +20.1) 1/F MAIN ENTRANCE LOBBY, DEEP CHARCOAL CEILING, DOWNLIGHTS, COUNTERS, BANNERS & RESOURCE CENTRE (16.jpg, 26.jpg!) ----
  // Deep architectural lobby shell (z = 10.6..20.0) with dark exposed-grid ceiling, slate-blue carpet & recessed walls
  box(building,m.lobbyFloor,2.25,Y1+.06,15.3,40.0,.14,9.6);
  box(building,m.lobbyCeiling,2.25,Y1+4.65,15.3,40.0,.14,9.6);
  box(building,m.lobbyWall,2.25,Y1+2.35,10.5,40.0,4.6,.32);
  // Exposed dark architectural ceiling beams & glowing warm-white recessed spotlight rows visible through entrance doors (16.jpg!)
  for(let cz=11.6;cz<=19.2;cz+=1.90){
    box(building,m.darkFrame,10.5,Y1+4.52,cz,25.0,.14,.14);
    for(let lx=1.5;lx<=21.5;lx+=2.2){
      cyl(building,m.warmLamp,lx,Y1+4.48,cz,.12,.05,undefined,8);
    }
  }
  // Structural lobby columns standing on carpet up to dark ceiling grid
  for(let lx=-14;lx<=19;lx+=6.5){
    cyl(building,m.darkFrame,lx,Y1+2.35,17.2,.30,4.55,undefined,14);
  }
  // Information / Reception & Ticketing Counters anchored firmly to lobby floor (visible right through front glass & doors!)
  box(building,m.darkGranite,-8.0,Y1+.58,15.8,6.8,1.16,1.2);
  box(building,m.brushedSteel,-8.0,Y1+1.18,15.8,7.0,.06,1.3);
  // Main central-right reception & enquiry desk inside entrance bay (x = 15.8..20.8, z = 14.8, visible in 318° & view-portal!)
  box(building,m.darkGranite,18.2,Y1+.58,14.8,5.2,1.16,1.25);
  box(building,m.brushedSteel,18.2,Y1+1.19,14.8,5.4,.07,1.38);
  box(building,m.lobbyWarmRoom,18.2,Y1+2.10,13.6,4.8,1.65,.12);
  box(building,m.darkFrame,18.2,Y1+1.25,13.6,4.9,2.40,.08);
  // Warm illuminated glazed Resource Centre partition on inner left side of main lobby (x = 5.4..8.4, z = 11.2..16.2, matches 16.jpg!)
  box(building,m.lobbyWarmRoom,6.2,Y1+2.05,13.6,2.4,3.8,4.6);
  box(building,m.brushedSteel,6.9,Y1+4.05,13.6,3.2,.56,5.2);
  box(building,m.stairGlass,7.55,Y1+1.95,13.6,.08,3.7,5.0);
  for(let rz=11.4;rz<=15.8;rz+=1.1)box(building,m.darkFrame,7.60,Y1+1.95,rz,.06,3.7,.06);
  // Floor-standing architectural lobby exhibition display kiosks / information panels (attached to floor -> ZERO floating!)
  for(let bi=0;bi<3;bi++){
    const px=8.6+bi*3.0;
    box(building,m.brushedSteel,px,Y1+2.40,10.74,1.68,2.48,.08);
    box(building,m.darkFrame,px,Y1+1.22,10.74,.20,2.44,.12);
    const bp=new T.Mesh(new T.PlaneGeometry(1.52,2.30),bannerMats[bi]);
    bp.position.set(px,Y1+2.40,10.80);
    building.add(bp);
  }
  // 4 colourful hanging vertical exhibition banners suspended cleanly by twin steel ceiling rods from Y1+4.65 (16.jpg! ZERO floating!)
  for(let bi=0;bi<4;bi++){
    const bx=8.2+bi*2.35,bz=15.4+(bi%2)*1.5;
    box(building,m.brushedSteel,bx,Y1+3.95,bz,1.32,.05,.05);
    box(building,m.brushedSteel,bx,Y1+2.15,bz,1.32,.05,.05);
    for(const ox of [-.58,.58])box(building,m.brushedSteel,bx+ox,Y1+4.32,bz,.03,.76,.03);
    const hb=new T.Mesh(new T.PlaneGeometry(1.24,1.76),bannerMats[(bi+1)%4]);
    hb.position.set(bx,Y1+3.05,bz);
    building.add(hb);
  }
  // Interior queue stanchions & barrier rails inside main entrance lobby (16.jpg right!)
  for(let qx=13.4;qx<=16.4;qx+=1.0){
    cyl(building,m.brushedSteel,qx,Y1+.48,17.6,.028,.96,undefined,8);
    cyl(building,m.darkFrame,qx,Y1+.03,17.6,.14,.06,undefined,8);
  }
  box(building,m.darkFrame,14.9,Y1+.82,17.6,3.0,.03,.03);

  // NW 1/F Facade Plane (z = 19.75):
  // Left & Left-Pavilion back wall (-18.0..-6.0 and -1.8..+4.4 behind left pavilion at x=1.5!):
  // Authentic dusty salmon-pink tiled walls with twin glass-fronted exhibition display cases (26.jpg left!)
  box(building,m.pinkWall,-15.2,Y1+2.35,19.72,5.6,4.7,.36);
  box(building,m.lobbyGlass,-10.2,Y1+2.35,19.72,4.4,4.7,.12);
  box(building,m.pinkWall,-6.4,Y1+2.35,19.72,3.4,4.7,.36);
  // Pink-tiled back wall directly behind the left pavilion (x = -1.2..+4.2, replaces black box in 26-r1.jpg!)
  box(building,m.pinkWall,1.5,Y1+2.35,19.72,5.4,4.7,.36);
  // Twin glass-fronted brushed-steel exhibition display cases set in the pink wall (cleanly stepped >= 3.5 cm -> ZERO flicker!)
  for(const [dx,piIdx] of [[0.45,0],[2.35,1]]){
    box(building,m.brushedSteel,dx,Y1+2.20,19.91,1.55,1.45,.08);
    box(building,m.lobbyWall,dx,Y1+2.20,19.975,1.38,1.28,.04);
    const dp=new T.Mesh(new T.PlaneGeometry(1.22,1.12),bannerMats[piIdx]);
    dp.position.set(dx,Y1+2.20,20.035);
    building.add(dp);
    box(building,m.stairGlass,dx,Y1+2.20,20.06,1.40,1.30,.02);
  }
  // Framed notice board inset in far-left pink bay (-15.2, cleanly stepped -> ZERO flicker!)
  box(building,m.brushedSteel,-15.2,Y1+2.20,19.91,3.0,1.65,.08);
  box(building,m.lobbyWall,-15.2,Y1+2.20,19.975,2.8,1.48,.04);
  box(building,m.stairGlass,-15.2,Y1+2.20,20.03,2.82,1.50,.02);

  // Clear illuminated glazed lobby bays (-4.7..-1.2 & +4.2..+22.5) with frames & automatic doors
  box(building,m.lobbyGlass,-2.95,Y1+2.35,19.72,3.5,4.7,.12);
  box(building,m.lobbyGlass,13.35,Y1+2.35,19.72,18.3,4.7,.14);
  for(let mx=-4.7;mx<=22.5;mx+=1.85){
    if(mx>-1.1&&mx<4.1)continue;
    box(building,m.darkFrame,mx,Y1+2.35,19.82,.075,4.7,.14);
  }
  for(const my of [Y1+2.65,Y1+3.75,Y1+4.68]){
    box(building,m.darkFrame,13.35,my,19.82,18.3,.075,.14);
    box(building,m.darkFrame,-2.95,my,19.82,3.5,.075,.14);
  }
  // Main automatic double glass lobby doors aligned behind portal (x = +11.5)
  box(building,m.brushedSteel,11.5,Y1+3.12,19.92,6.4,.12,.22);
  for(const dx of [8.35,9.9,11.5,13.1,14.65]){
    box(building,m.brushedSteel,dx,Y1+1.52,19.98,.07,3.04,.12);
  }
  // Stainless queue stanchions beside secondary lobby bay
  for(let qx=5.0;qx<=7.6;qx+=.85){
    cyl(entrance,m.brushedSteel,qx,Y1+.48,21.1,.026,.96,undefined,8);
    cyl(entrance,m.darkFrame,qx,Y1+.03,21.1,.13,.06,undefined,10);
  }

  // NW Horizontal weathered slate-blue concrete beams & dusty salmon/blush tiled upper bands (01.jpg, 26.jpg!)
  for(const [by,bh] of [[10.65,1.20],[16.30,1.25],[22.05,1.45]]){
    box(building,m.steelBlue,2.25,by,19.92,40.6,bh,.72);
  }
  box(building,m.blushWall,2.25,13.48,19.85,40.4,4.52,.45);
  box(building,m.pinkWall,2.25,19.12,19.85,40.4,4.46,.45);
  // Solid pale slate-blue VERTICAL STRUCTURAL PILASTERS protruding cleanly proud of beams (01.jpg, 26.jpg, ZERO flicker!)
  for(const vx of [-11.5,-3.2,5.0,13.5]){
    box(building,m.frameBlue,vx,14.20,20.02,.82,17.40,.80);
  }
  // Roof safety guardrail
  box(building,m.brushedSteel,2.25,YROOF+.96,19.95,40.4,.055,.055);
  box(building,m.brushedSteel,2.25,YROOF+.50,19.95,40.4,.04,.04);
  for(let rx=-17.5;rx<=22.0;rx+=2.4)box(building,m.brushedSteel,rx,YROOF+.48,19.95,.045,.96,.045);

  // ---- SE (-Z = -20.1) GRANVILLE ROAD DEEP RECESSED DARK-GRANITE DROP-OFF COLONNADE (05.jpg!) ----
  // Deep recessed 4.5 m covered drop-off zone spanning x = -18.0 .. +22.5 (ZERO brick walls/fake windows!)
  box(building,m.darkGranite,2.25,2.45,-15.5,40.6,4.9,.45);
  box(building,m.darkGranite,2.25,4.75,-17.8,40.6,.32,4.8);
  // Recessed warm soffit downlights running along the dark-granite colonnade ceiling (05.jpg!)
  for(let lx=-14.5;lx<=20.0;lx+=4.2){
    cyl(building,m.warmLamp,lx,4.58,-18.0,.14,.04,undefined,10);
  }
  // Deep illuminated G/F entrance vestibule behind mirror barrel-arch canopy (x = +1.4..+8.6, z = -19.35..-13.4)
  // Interior cream walls strictly recessed behind glass; outer door jambs in dark bronze/granite (NO pure-white frame!)
  box(building,m.lobbyFloor,5.0,.08,-16.4,9.2,.14,6.2);
  box(building,m.lobbyCeiling,5.0,4.28,-16.4,9.2,.14,6.2);
  box(building,m.lobbyWall,5.0,2.15,-13.4,9.2,4.3,.28);
  box(building,m.lobbyWall,9.2,2.15,-16.1,.28,4.3,5.4);
  box(building,m.lobbyWall,0.8,2.15,-16.1,.28,4.3,5.4);
  // Dark bronze-charcoal exterior entrance jambs & granite returns harmonizing with dark-granite colonnade (05.jpg!)
  box(building,m.darkBronzeFrame,8.56,2.15,-19.35,.28,4.32,.46);
  box(building,m.darkBronzeFrame,1.44,2.15,-19.35,.28,4.32,.46);
  box(building,m.darkGranite,9.32,2.45,-19.15,1.25,4.9,.90);
  // Illuminated lobby reception wall accent inside Granville Rd entrance
  const grPoster=new T.Mesh(new T.PlaneGeometry(2.6,2.1),bannerMats[1]);
  grPoster.position.set(5.0,2.25,-13.56);grPoster.rotation.y=pi;
  building.add(grPoster);
  // Clear automatic sliding glass doors & sleek mirror-stainless mullions (z = -19.35, ray-verified!)
  box(building,m.lobbyGlass,5.0,2.12,-19.35,6.8,4.15,.12);
  for(const mx of [1.65,3.3,5.0,6.7,8.35])box(building,m.mirrorSteel,mx,2.12,-19.44,.075,4.15,.14);
  box(building,m.mirrorSteel,5.0,3.18,-19.44,6.8,.09,.14);
  box(building,m.darkGranite,5.0,4.55,-19.55,7.4,.68,.95);
  // Bright glazed lobby window right of barrel canopy (x = -3.0..+1.3, framed in dark bronze!)
  box(building,m.lobbyWall,-0.85,2.05,-14.6,4.4,4.0,.28);
  box(building,m.lobbyCeiling,-0.85,4.05,-16.8,4.4,.14,4.4);
  box(building,m.lobbyFloor,-0.85,.08,-16.8,4.4,.14,4.4);
  box(building,m.lobbyGlass,-0.85,2.05,-18.9,4.3,4.0,.10);
  for(const wx of [-3.0,-1.55,-0.1,1.3])box(building,m.darkBronzeFrame,wx,2.05,-18.96,.085,4.05,.12);
  box(building,m.darkBronzeFrame,-0.85,4.08,-18.96,4.45,.12,.14);
  // Recessed dark-granite structural colonnade piers set back along the open drop-off apron (05.jpg!)
  for(const px of [-16.2,-9.5,-3.6,10.2,16.4,21.8]){
    box(building,m.darkGranite,px,2.45,-17.8,.84,4.9,.84);
  }
  // Subtle recessed service doors & vents on deep colonnade back wall
  box(building,m.darkLouver,-13.0,2.20,-15.78,2.6,3.2,.14);
  box(building,m.darkFrame,-6.6,1.45,-15.76,1.9,2.8,.12);
  box(building,m.darkLouver,13.6,2.20,-15.78,2.4,3.2,.14);
  box(building,m.darkFrame,18.8,1.45,-15.76,1.8,2.8,.12);

  // SE Upper weathered slate-blue spandrels & dusty terracotta-salmon tile bands (05.jpg, 13.jpg!)
  for(const [by,bh] of [[5.25,1.20],[10.80,1.20],[16.35,1.22],[22.05,1.45]]){
    box(building,m.steelBlue,2.25,by,-19.92,40.6,bh,.72);
  }
  box(building,m.sePinkWall,2.25,8.02,-19.85,40.4,4.42,.45);
  box(building,m.sePinkWall,2.25,13.58,-19.85,40.4,4.42,.45);
  box(building,m.sePinkWall,2.25,19.15,-19.85,40.4,4.42,.45);
  for(let rx=-13.5;rx<=18.0;rx+=4.5){
    for(const cy of [8.02,13.58,19.15]){
      box(building,m.darkFrame,rx,cy,-20.09,.035,4.36,.035);
    }
  }
  box(building,m.brushedSteel,2.25,YROOF+.96,-19.95,40.4,.055,.055);
  for(let rx=-17.5;rx<=22.0;rx+=2.8)box(building,m.brushedSteel,rx,YROOF+.48,-19.95,.045,.96,.045);

  // =========================================================================
  // 2. TWIN EXPOSED STRUCTURAL PORTAL FRAMES (x=-22.5..-18.0 & x=+22.5..+27.5)
  // =========================================================================
  // ---- NE Portal Frame Zone (x: -22.5 .. -18.0) ----
  box(building,m.gfConcrete,-20.25,10.9,0,4.5,21.8,35.6);
  box(building,m.roofDeck,-20.25,YROOF-.35,0,4.5,.70,40.0);
  for(const px of [-22.15,-18.35]){
    box(building,m.frameBlue,px,13.8,19.85,.92,27.6,1.05);
    box(building,m.frameBlue,px,13.8,-19.85,.92,27.6,1.05);
    box(building,m.frameBlue,px,27.0,15.5,.88,1.15,9.6);
    box(building,m.frameBlue,px,27.0,-15.5,.88,1.15,9.6);
    box(building,m.frameBlue,px,24.8,11.1,.85,4.6,.95);
    box(building,m.frameBlue,px,24.8,-11.1,.85,4.6,.95);
  }
  for(const pz of [19.85,-19.85]){
    box(building,m.frameBlue,-20.25,27.0,pz,4.72,1.18,1.05);
    for(const fy of [5.25,10.75,16.30,22.05]){
      box(building,m.frameBlue,-20.25,fy,pz,3.60,1.10,.92);
    }
  }
  // NW clear recessed stairwell glazing inside NE portal frame revealing internal slabs!
  box(building,m.lobbyWall,-20.25,14.2,17.2,3.4,15.6,.35);
  for(const sy of [8.2,11.1,14.0,16.8,19.6,22.2]){
    box(building,m.waveWhite,-20.25,sy,18.0,3.4,.26,1.6);
  }
  box(building,m.stairGlass,-20.25,14.2,18.85,3.4,15.5,.10);
  for(const mx of [-21.1,-20.25,-19.4])box(building,m.brushedSteel,mx,14.2,18.92,.06,15.5,.10);
  // SE twin gleaming brushed-stainless vertical exhaust flues + recessed dark granite well (05.jpg right & 13.jpg!)
  box(building,m.darkGranite,-20.25,11.0,-17.8,3.6,21.6,.80);
  for(const fx of [-21.0,-19.5]){
    const flueMesh=new T.Mesh(new T.CylinderGeometry(.46,.46,20.8,32),m.brushedSteel);
    flueMesh.position.set(fx,14.4,-19.25);
    building.add(flueMesh);
    for(let cy=6.5;cy<=23.5;cy+=3.2)cyl(building,m.darkFrame,fx,cy,-19.25,.50,.10,undefined,18);
  }

  // ---- SW Portal Frame, Clear Cylindrical Stairwell Drum & Sawtooth Skylight (x: +22.5 .. +27.5) ----
  box(building,m.gfConcrete,25.0,10.9,-2.0,5.0,21.8,32.5);
  box(building,m.roofDeck,25.0,YROOF-.35,0,5.0,.70,39.8);
  for(const px of [22.85,27.15]){
    box(building,m.frameBlue,px,14.1,19.85,.95,28.2,1.08);
    box(building,m.frameBlue,px,13.6,-19.85,.95,27.2,1.08);
    box(building,m.frameBlue,px,27.55,15.2,.92,1.22,10.2);
    box(building,m.frameBlue,px,25.0,10.5,.90,5.2,.96);
  }
  box(building,m.frameBlue,25.0,27.55,19.85,5.25,1.25,1.08);
  box(building,m.frameBlue,25.0,26.8,-19.85,5.25,1.15,1.08);
  for(const fy of [5.25,10.75,16.30,22.05]){
    box(building,m.frameBlue,25.0,fy,19.85,4.20,1.12,.92);
    box(building,m.frameBlue,25.0,fy,-19.85,4.20,1.12,.92);
  }
  // CLEAR Cylindrical Glass Stairwell Drum revealing REAL WHITE HORIZONTAL FLOOR SLABS inside (01.jpg, 26.jpg!)
  // Inner recessed stairwell core wall & real floor slabs + stair landings visible through m.stairGlass!
  cyl(building,m.lobbyWall,25.0,15.8,17.4,1.18,15.0,undefined,20);
  for(const sy of [8.6,11.15,13.85,16.65,19.45,22.15]){
    cyl(building,m.waveWhite,25.0,sy,18.2,2.04,.28,2.04,28);
  }
  // Subtle interior stair flights curving inside the tower
  for(let k=0;k<4;k++){
    const sy=9.9+k*2.75;
    box(building,m.graniteStep,25.0,sy,19.45,2.2,.18,.65,[0,0,.38]);
  }
  // Warm interior stairwell illumination for night view
  cyl(nightGroup,m.nightGlow,25.0,15.8,18.2,1.55,13.5,undefined,16);
  // Outer clear lightly-reflective glass drum (open-ended cylinder so interior slabs gleam right through!)
  const drumGlass=new T.Mesh(new T.CylinderGeometry(2.15,2.15,15.2,36,1,true),m.stairGlass);
  drumGlass.position.set(25.0,15.8,18.2);
  building.add(drumGlass);
  // Pink-tiled upper drum drumhead & blue cap
  cyl(building,m.pinkCurved,25.0,24.4,18.2,2.22,2.2,undefined,28);
  cyl(building,m.frameBlue,25.0,25.6,18.2,2.28,.32,undefined,28);
  // Slim metallic curtain mullions around the clear glass drum (NOT opaque black stripes!)
  for(const gy of [11.15,13.85,16.65,19.45,22.15]){
    cyl(building,m.brushedSteel,25.0,gy,18.2,2.18,.08,undefined,28);
  }
  for(let a=-0.85;a<=0.86;a+=0.34){
    box(building,m.brushedSteel,25.0+Math.sin(a)*2.17,15.8,18.2+Math.cos(a)*2.17,.055,15.2,.07,a);
  }
  // SE face of SW portal: recessed glazed stair windows & louvers
  box(building,m.windowGlass,25.0,13.6,-18.8,3.6,15.8,.16);
  for(const mx of [23.9,25.0,26.1])box(building,m.darkFrame,mx,13.6,-18.92,.07,15.8,.12);
  // 7-Bay Sawtooth Glazed Skylight Gallery (aerial-z19.jpg)
  box(building,m.frameBlue,25.0,YROOF+.35,-8.2,5.0,.72,21.6);
  box(building,m.roofDark,25.0,YROOF+.74,-8.2,4.4,.08,21.0);
  for(let sz=-17.2;sz<=0.8;sz+=3.0){
    box(building,m.skylightGlass,25.0,YROOF+1.32,sz,4.2,1.15,1.65,[.48,0,0]);
    box(building,m.frameBlue,25.0,YROOF+1.75,sz+.48,4.3,.18,.82,0);
    for(const rx of [23.6,25.0,26.4])box(building,m.darkFrame,rx,YROOF+1.35,sz,.06,1.18,1.68,[.48,0,0]);
  }

  // =========================================================================
  // 3. NE MECHANICAL & SERVICE WING (x: -45.2 .. -22.5, z: -20.1 .. +20.1)
  //    Strictly calibrated to 10.jpg & 13.jpg (ZERO fabricated NE windows!)
  // =========================================================================
  box(building,m.gfConcrete,-33.85,10.5,0,21.4,21.0,38.0);
  box(building,m.neRoofDeck,-33.85,21.55,0,22.7,.70,40.0);

  // NW (+Z) of NE wing: authentic light concrete & glazed ground/1F bays (stepped clear -> ZERO flicker!)
  box(building,m.gfConcrete,-33.85,2.45,19.35,22.6,4.9,1.10);
  box(building,m.pinkWall,-38.0,2.45,19.95,12.0,4.6,.24);
  box(building,m.windowGlass,-38.0,2.60,20.12,8.4,2.4,.10);
  for(let wx=-42.0;wx<=-34.0;wx+=1.6)box(building,m.darkFrame,wx,2.60,20.18,.06,2.4,.10);
  box(building,m.lobbyWall,-27.2,2.30,18.4,5.4,4.4,.28);
  box(building,m.lobbyGlass,-27.2,2.10,19.55,4.8,4.0,.12);
  for(const dx of [-29.4,-27.2,-25.0])box(building,m.brushedSteel,dx,2.10,19.65,.06,4.0,.10);
  box(building,m.steelBlue,-33.85,5.25,19.92,22.8,1.20,.72);
  box(building,m.windowGlass,-33.85,Y1+2.35,19.55,22.6,4.7,.18);
  for(let mx=-44.5;mx<=-23;mx+=2.25)box(building,m.darkFrame,mx,Y1+2.35,19.68,.08,4.7,.14);
  box(building,m.blushWall,-33.85,13.52,19.85,22.6,4.45,.45);
  box(building,m.pinkWall,-33.85,19.15,19.85,22.6,4.45,.45);
  // NW vertical pilasters on NE wing (proud of steelBlue -> ZERO flicker!)
  for(const vx of [-37.5,-30.0])box(building,m.frameBlue,vx,14.20,20.02,.80,17.40,.80);

  // SE (-Z) of NE wing: SALMON-PINK TILED G/F WALL + EXACT TALL NARROW CHARCOAL LOUVERS & DOUBLE DOORS (13.jpg!!)
  box(building,m.sePinkWall,-33.85,2.45,-19.82,22.6,4.65,.48);
  box(building,m.gfConcrete,-33.85,.28,-19.90,22.6,.56,.44);
  // Exact 13.jpg arrangement along Granville Road NE pink G/F wall:
  // 1) Low wide dark-charcoal louver near SW/NE portal end (x = -26.5)
  box(building,m.darkLouver,-26.5,1.45,-20.08,2.45,2.20,.14);
  box(building,m.darkFrame,-26.5,2.58,-20.12,2.55,.08,.10);
  // 2) Tall narrow dark charcoal/bronze vertical louver bay (x = -30.8)
  box(building,m.darkLouver,-30.8,2.42,-20.08,.96,3.95,.14);
  // 3) Dark metal recessed double service doors with kickplate & slim stainless handles (x = -33.4)
  box(building,m.darkFrame,-33.4,1.65,-20.06,1.88,2.65,.12);
  box(building,m.darkLouver,-33.4,1.65,-20.12,1.72,2.52,.06);
  box(building,m.brushedSteel,-33.4,1.65,-20.16,.04,2.52,.04);
  box(building,m.brushedSteel,-33.4,.52,-20.16,1.72,.22,.04);
  // 4) Second tall narrow dark charcoal/bronze vertical louver bay (x = -36.0)
  box(building,m.darkLouver,-36.0,2.42,-20.08,.96,3.95,.14);
  // 5) Pair of tall narrow vertical louvers toward NE corner (x = -39.8 & -42.4)
  box(building,m.darkLouver,-39.8,2.42,-20.08,.92,3.85,.14);
  box(building,m.darkLouver,-42.4,2.42,-20.08,.92,3.85,.14);

  box(building,m.steelBlue,-33.85,5.25,-19.92,22.8,1.20,.72);
  box(building,m.sePinkWall,-33.85,8.02,-19.85,22.6,4.42,.45);
  box(building,m.sePinkWall,-33.85,13.52,-19.85,22.6,4.45,.45);
  box(building,m.sePinkWall,-33.85,19.15,-19.85,22.6,4.45,.45);

  for(const [zSide,dir] of [[19.85,1],[-19.85,-1]]){
    for(const [by,bh] of [[10.75,1.20],[16.35,1.22],[22.05,1.45]]){
      box(building,m.steelBlue,-33.85,by,zSide+dir*.08,22.8,bh,.72);
    }
    box(building,m.frameBlue,-45.06,11.44,zSide+dir*.10,.98,22.88,1.02);
  }

  // ---- NE (-X = -45.2) End Facade facing Car Park (10.jpg, Feb 2022!) ----
  // Deep recessed SE structural corner well (z = -19.8 .. -13.2, visible on left of 10.jpg!)
  box(building,m.gfConcrete,-42.2,11.4,-16.5,1.2,22.4,6.4);
  for(const fy of [5.25,10.78,16.35,22.05]){
    box(building,m.steelBlue,-43.8,fy,-16.5,3.2,1.22,6.6);
  }
  // Open corner shadow well inner pier on SE-NE corner (outer corner covered cleanly by line 339 -> ZERO flicker!)
  box(building,m.frameBlue,-45.08,11.44,-13.2,.98,22.88,1.04);
  box(building,m.windowGlass,-42.9,2.60,-16.5,.12,3.4,5.0);
  box(building,m.windowGlass,-42.9,8.10,-16.5,.12,3.4,5.0);
  box(building,m.windowGlass,-42.9,13.6,-16.5,.12,3.4,5.0);
  box(building,m.windowGlass,-42.9,19.1,-16.5,.12,3.4,5.0);

  // Main solid NE facade (z = -13.2 .. +19.8, 33.0 m wide):
  // Textured pale concrete G/F wall (m.gfConcrete-v2 with panel joints, tie holes & weathering -> eye-near 48°!)
  box(building,m.gfConcrete,-44.65,2.45,3.3,1.2,4.9,33.2);
  // Solid dusty salmon-pink tile bands on 1/F, 2/F, 3/F — ZERO fabricated reflective windows (10.jpg!)
  box(building,m.pinkWall,-44.92,8.02,3.3,.45,4.42,33.2);
  box(building,m.pinkWall,-44.92,13.58,3.3,.45,4.42,33.2);
  box(building,m.pinkWall,-44.92,19.15,3.3,.45,4.42,33.2);
  for(const [by,bh] of [[5.25,1.20],[10.78,1.20],[16.35,1.22],[22.05,1.45]]){
    box(building,m.steelBlue,-45.02,by,3.3,.72,bh,33.6);
  }
  box(building,m.frameBlue,-45.08,11.44,3.5,.98,22.88,1.02);
  // ONLY the single authentic recessed square grey louver opening in the lower pink band (10.jpg!)
  box(building,m.louver,-44.98,8.02,-3.2,.42,3.85,3.85);
  box(building,m.darkFrame,-45.22,9.96,-3.2,.32,.12,4.0);
  box(building,m.darkFrame,-45.22,6.08,-3.2,.32,.12,4.0);
  box(building,m.darkFrame,-45.22,8.02,-5.16,.32,3.96,.12);
  box(building,m.darkFrame,-45.22,8.02,-1.24,.32,3.96,.12);

  // Extended dark-grey corrugated metal ground transformer enclosure with top open steel cage frame (10.jpg!)
  box(building,m.corrugated,-47.15,1.65,-3.0,3.7,3.3,18.2);
  box(building,m.darkFrame,-47.15,3.34,-3.0,3.85,.12,18.4);
  // Open overhead tubular steel frame/cage atop corrugated enclosure (clearly seen in 10.jpg center, clear of gfConcrete!)
  box(building,m.darkFrame,-47.18,4.08,-12.0,3.72,.10,.10);
  box(building,m.darkFrame,-47.18,4.08,6.0,3.72,.10,.10);
  box(building,m.darkFrame,-49.0,4.08,-3.0,.10,.10,18.1);
  box(building,m.darkFrame,-45.36,4.08,-3.0,.10,.10,18.1);
  for(let tz=-12.0;tz<=6.01;tz+=2.25){
    box(building,m.darkFrame,-49.0,3.72,tz,.09,.74,.09);
    box(building,m.darkFrame,-45.36,3.72,tz,.09,.74,.09);
    box(building,m.darkFrame,-47.18,4.08,tz,3.72,.08,.08);
  }
  for(const lz of [-9.0,-4.5,0.0,4.0])box(building,m.darkLouver,-49.02,1.85,lz,.10,1.5,2.2);
  // Textured concrete service annex beside enclosure (z = 11.2, gives detail at 48° close-up!)
  box(building,m.gfConcrete,-46.6,1.65,11.6,2.8,3.3,9.2);
  box(building,m.frameBlue,-46.6,3.36,11.6,2.95,.14,9.4);
  box(building,m.darkLouver,-48.02,1.95,12.2,.10,1.75,3.2);
  box(building,m.darkFrame,-48.02,1.25,8.8,.10,2.4,1.3);
  box(building,m.brushedSteel,-48.08,1.25,8.8,.04,2.4,.04);

  // ---- NE Stepped Mechanical Rooftop (aerial-z19.jpg!) ----
  box(building,m.frameBlue,-42.2,23.25,0,5.2,3.1,5.4);
  box(building,m.roofDeck,-42.2,24.85,0,4.8,.16,5.0);
  cyl(building,m.frameBlue,-43.1,22.9,17.5,1.9,2.5,1.9,18);
  cyl(building,m.roofDeck,-43.1,24.18,17.5,1.75,.12,1.75,18);
  cyl(building,m.frameBlue,-43.1,22.9,-17.5,1.9,2.5,1.9,18);
  cyl(building,m.roofDeck,-43.1,24.18,-17.5,1.75,.12,1.75,18);
  for(const [cx,cz,cw,cd,fans] of [[-31.5,15.4,11.4,3.4,4],[-31.5,10.2,10.6,3.2,4],[-33.2,-14.0,13.4,3.6,5]]){
    box(building,m.corrugated,cx,22.65,cz,cw,1.7,cd);
    box(building,m.roofDark,cx,23.54,cz,cw-.4,.08,cd-.4);
    for(let i=0;i<fans;i++){
      const fx=cx-(fans-1)*1.15+i*2.3;
      cyl(building,m.brushedSteel,fx,23.72,cz,.74,.30,undefined,12);
      cyl(building,m.darkFrame,fx,23.88,cz,.54,.06,undefined,12);
    }
  }
  for(const pz of [5.4,3.2,-4.6,-6.8]){
    cyl(building,m.brushedSteel,-32.5,22.42,pz,.24,13.5,undefined,10,[0,0,pi/2]);
    for(const sx of [-38,-32.5,-27])box(building,m.darkFrame,sx,22.08,pz,.12,.58,.12);
  }
  box(building,m.roofDark,-33.5,21.96,-1.2,17.5,.06,1.2);
  box(building,m.brushedSteel,-45.0,YROOF+.92,0,.055,.055,39.6);
  for(let rz=-19;rz<=19;rz+=3.2)box(building,m.brushedSteel,-45.0,YROOF+.46,rz,.045,.92,.045);

  // =========================================================================
  // 4. SW CURVED LECTURE HALL / APSE WING (x: +27.5 .. +45.2, z: -20.1 .. +20.1)
  //    Restored deep 3-storey curved brick-red waffle wall at NW corner (01.jpg, 26.jpg)
  //    & REMOVED unverified detached outer 3-bay frame floating off SW front (06.jpg)!
  // =========================================================================
  function makeCurvedWallBand(yBot,yTop,radius,matChoice,zInset=0){
    const h=yTop-yBot;
    const shape=new T.Shape();
    const xL=27.3,xR=35.8,R=radius;
    const zSpan=19.2-zInset-R;
    shape.moveTo(xL,-(zSpan+R));
    shape.lineTo(xR,-(zSpan+R));
    shape.absarc(xR,-zSpan,R,-pi/2,0,false);
    shape.lineTo(xR+R,zSpan);
    shape.absarc(xR,zSpan,R,0,pi/2,false);
    shape.lineTo(xL,zSpan+R);
    shape.closePath();
    const geo=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false,curveSegments:28});
    geo.rotateX(-pi/2);
    const mesh=new T.Mesh(geo,matChoice);
    mesh.position.y=yBot;
    building.add(mesh);
    return mesh;
  }

  // G/F SW curved wing (06.jpg left!): open white-blue colonnade + salmon-pink recessed curved wall + lit showcase!
  makeCurvedWallBand(0.0,5.0,7.2,m.pinkCurved,1.3);
  // Real illuminated exhibition hallway & glazed showcase doors on SW G/F (06.jpg left & view-night!)
  box(building,m.lobbyFloor,42.6,.08,0,2.8,.14,16.4);
  box(building,m.lobbyCeiling,42.6,4.28,0,2.8,.14,16.4);
  box(building,m.lobbyWall,41.6,2.2,0,.35,4.2,16.4);
  box(building,m.lobbyGlass,43.05,2.2,0,.10,4.2,15.6);
  for(let mz=-7.5;mz<=7.5;mz+=1.88)box(building,m.frameBlue,43.14,2.2,mz,.09,4.2,.12);
  for(let si=0;si<2;si++){
    const sz=-5.8+si*11.6;
    box(building,m.brushedSteel,43.18,2.15,sz,.12,2.6,2.2);
    const sp=new T.Mesh(new T.PlaneGeometry(1.9,2.35),bannerMats[(si+2)%4]);
    sp.position.set(43.285,2.15,sz);sp.rotation.y=pi/2;
    building.add(sp);
  }
  // Open G/F colonnade outer columns along SW curved edge (06.jpg left!)
  for(const [cx,cz] of [[44.5,-10.0],[44.5,0.0],[44.5,10.0],[38.5,18.8],[32.5,18.8],[38.5,-18.8],[32.5,-18.8]]){
    box(building,m.frameBlue,cx,2.55,cz,.76,5.1,.76);
  }

  // 1/F & 2/F curved dusty salmon-pink tiled bands + recessed curved dark-framed ribbon windows (01.jpg, 06.jpg!)
  makeCurvedWallBand(4.9,11.2,8.1,m.pinkCurved,0.0);
  makeCurvedWallBand(11.2,13.6,7.65,m.windowGlass,0.45);
  makeCurvedWallBand(13.6,16.5,8.1,m.pinkCurved,0.0);
  // 3/F deeply recessed dark-glazed inner wall behind curved brick-red perforated grid (01.jpg, 26.jpg!)
  makeCurvedWallBand(16.5,22.2,6.85,m.darkGranite,1.25);
  makeCurvedWallBand(16.6,21.8,7.05,m.windowGlass,1.05);
  // Solid SW front & SE curved pink 3/F wall on the flat SW front (x > 36, |z| < 11) per 06.jpg upper left!
  box(building,m.pinkCurved,36.2,19.35,0,15.4,5.7,21.8);
  makeCurvedWallBand(22.2,22.75,8.15,m.roofDeck,0.0);

  // Curved rooftop railing & DEEPLY RECESSED 3-STOREY CURVED BRICK-RED PERFORATED WAFFLE WALL
  // wrapping the NW & SE corners right of the SW frame tower (01.jpg & 26.jpg right!)
  for(const zSign of [1,-1]){
    const segs=18;
    for(let i=0;i<segs;i++){
      const a0=(i/segs)*(pi/2),a1=((i+1)/segs)*(pi/2),r=8.05;
      const p0=[35.8+Math.cos(a0)*r,23.58,zSign*(11.0+Math.sin(a0)*r)];
      const p1=[35.8+Math.cos(a1)*r,23.58,zSign*(11.0+Math.sin(a1)*r)];
      rod(building,m.brushedSteel,p0,p1,.035,6);
      if(i%3===0)box(building,m.brushedSteel,p0[0],23.16,p0[2],.045,.86,.045);
    }
    // Deep perforated brick-red waffle grid across the full corner curve (a = 0.04..pi/2) AND straight bay (x=27.5..35.8)
    const rOuter=8.24;
    for(const wy of [16.85,18.65,20.45,22.15]){
      // Curved arc horizontal grid fins (deep 1.05 m shadow cells!)
      for(let i=0;i<6;i++){
        const a0=0.05+i*0.25,a1=a0+0.25;
        const xm=35.8+Math.cos((a0+a1)/2)*rOuter;
        const zm=zSign*(11.0+Math.sin((a0+a1)/2)*rOuter);
        box(building,m.sePinkWall,xm,wy,zm,2.15,.34,1.08,-zSign*((a0+a1)/2-pi/2));
      }
      // Straight NW/SE return horizontal grid beams joining SW portal tower (x = 27.6..35.8)
      box(building,m.sePinkWall,31.7,wy,zSign*19.15,8.4,.34,1.08);
    }
    // Curved arc vertical waffle fins
    for(let i=0;i<=6;i++){
      const a=0.05+i*0.25;
      const xm=35.8+Math.cos(a)*rOuter;
      const zm=zSign*(11.0+Math.sin(a)*rOuter);
      box(building,m.sePinkWall,xm,19.5,zm,.34,5.6,1.08,-zSign*(a-pi/2));
    }
    // Straight NW/SE vertical waffle fins (4 open perforated square bays matching 01.jpg & 26.jpg!)
    for(const gx of [29.4,31.5,33.6]){
      box(building,m.sePinkWall,gx,19.5,zSign*19.15,.34,5.6,1.08);
    }
  }
  // SW flat center end ribbon windows (06.jpg upper left — flush with facade, NO detached outer cage!)
  box(building,m.windowGlass,43.96,12.4,0,.14,2.15,17.8);
  box(building,m.windowGlass,43.96,18.1,0,.14,2.15,17.8);
  for(let mz=-8;mz<=8;mz+=2.0){
    box(building,m.darkFrame,44.04,12.4,mz,.08,2.15,.08);
    box(building,m.darkFrame,44.04,18.1,mz,.08,2.15,.08);
  }
  // Flush horizontal slate-blue spandrel bands wrapping SW curved wing cleanly (matching 01.jpg & 06.jpg!)
  // (Removed the unverified detached 3-bay outer frame cage at x = 44.95!)
  for(const [by,bh] of [[5.25,1.15],[11.15,1.22],[16.65,1.22],[22.10,1.40]]){
    box(building,m.steelBlue,36.0,by,19.55,16.8,bh,.92);
    box(building,m.steelBlue,36.0,by,-19.55,16.8,bh,.92);
    // Flush SW flat front horizontal spandrel bands hugging the facade at x = 44.02 (06.jpg upper left!)
    box(building,m.steelBlue,44.02,by,0,.62,bh,22.4);
  }
  // Authentic corner structural piers ONLY at the NW/SE ends of the SW beams (proud of steelBlue -> ZERO flicker!)
  for(const [cx,cz] of [[44.22,19.55],[44.22,-19.55],[36.2,19.55],[36.2,-19.55]]){
    box(building,m.frameBlue,cx,11.45,cz,1.06,22.90,1.06);
  }
  // Flush vertical corner pilaster seen on far left of 06.jpg (proud of steelBlue -> ZERO flicker!)
  box(building,m.frameBlue,44.22,11.45,9.8,.66,22.90,.82);
  box(building,m.frameBlue,44.22,11.45,-9.8,.66,22.90,.82);

  // ---- SW Wing Detailed Rooftop (aerial-z19.jpg!) ----
  {
    const arcSegs=14,rArc=5.8,cx=32.8,cz=12.8;
    for(let i=0;i<arcSegs;i++){
      const a0=-pi*.95+i*(pi*.95/arcSegs),a1=-pi*.95+(i+1)*(pi*.95/arcSegs);
      const am=(a0+a1)/2,len=rArc*(a1-a0)+.12;
      box(building,m.pinkCurved,cx+Math.cos(am)*rArc,YROOF+.62,cz+Math.sin(am)*rArc,len,1.05,.55,-am+pi/2);
      box(building,m.frameBlue,cx+Math.cos(am)*rArc,YROOF+1.18,cz+Math.sin(am)*rArc,len+.04,.12,.62,-am+pi/2);
    }
  }
  box(building,m.louver,35.6,23.55,-2.5,7.4,1.9,11.6);
  box(building,m.frameBlue,35.6,24.54,-2.5,7.6,.16,11.8);
  box(building,m.roofDeck,35.6,24.48,-2.5,6.8,.12,10.8);
  for(const cz of [-5.8,-2.5,0.8])box(building,m.corrugated,35.6,24.85,cz,4.6,.72,2.2);

  // =========================================================================
  // 5. ICONIC ROOFTOP GEOMETRIC TOWERS & CENTRAL ROOF EQUIPMENT
  // =========================================================================
  for(const rx of [-18.0,0.0,18.0])box(crown,m.frameBlue,rx,YROOF+.20,0,.58,.40,39.6);
  box(crown,m.frameBlue,2.25,YROOF+.20,0,40.0,.40,.58);

  box(crown,m.frameBlue,-9.2,YROOF+.85,-1.2,6.4,1.65,3.2);
  box(crown,m.skylightGlass,-9.2,YROOF+1.72,-1.2,5.8,.16,2.6);
  box(crown,m.corrugated,-15.2,YROOF+.95,-2.5,4.2,1.85,11.0);
  box(crown,m.roofDark,-15.2,YROOF+1.92,-2.5,3.8,.08,10.4);
  box(crown,m.corrugated,14.5,YROOF+.75,-6.5,5.2,1.45,11.8);
  box(crown,m.roofDark,14.5,YROOF+1.52,-6.5,4.6,.08,11.2);
  for(const dz of [-14.2,14.2])cyl(crown,m.brushedSteel,6.0,YROOF+.42,dz,.26,14.0,undefined,10,[0,0,pi/2]);

  // Taller, Slender, Smooth Pink Conical Rooftop Tower + Bright Silver-Grey Metallic Cap (01.jpg, 27.jpg!)
  const CONE_X=-8.5,CONE_Z=11.2;
  addMesh(crown,window.makeScienceRoofCone(T),m.conePink,CONE_X,YROOF,CONE_Z);
  // Bright silver-grey 8-faceted metallic spire cap (NOT black!) with delicate metallic radiating seams
  const spireGeo=new T.ConeGeometry(0.90,2.75,8);
  addMesh(crown,spireGeo,m.spireSilver,CONE_X,YROOF+11.15+1.375,CONE_Z);
  for(let i=0;i<8;i++){
    const a=i*pi/4+pi/8;
    beam(crown,m.brushedSteel,[CONE_X+Math.cos(a)*.89,YROOF+11.16,CONE_Z+Math.sin(a)*.89],[CONE_X,YROOF+13.90,CONE_Z],.018);
  }
  cyl(crown,m.brushedSteel,CONE_X,YROOF+11.15,CONE_Z,0.92,.09,0.90,24);
  cyl(crown,m.brushedSteel,CONE_X,YROOF+14.12,CONE_Z,.025,.55,.010,8);

  // Iconic Hemispherical Oculus Rooftop Dome (x=-8.5, z=-10.5)
  const DOME_X=-8.5,DOME_Z=-10.5;
  addMesh(crown,window.makeScienceRoofDome(T),m.domeWhite,DOME_X,YROOF,DOME_Z);
  const oculusGeo=new T.SphereGeometry(1.92,28,12,0,TAU,0,pi*.35);
  addMesh(crown,oculusGeo,m.oculusGlass,DOME_X,YROOF+4.75,DOME_Z);
  for(let i=0;i<8;i++){
    const a=i*pi/4;
    beam(crown,m.darkFrame,[DOME_X,YROOF+6.15,DOME_Z],[DOME_X+Math.cos(a)*1.95,YROOF+5.65,DOME_Z+Math.sin(a)*1.95],.065);
  }

  // =========================================================================
  // 6. MONUMENTAL 7-COLUMN NW PORTAL + SLIM MIRROR HALO RING + CURVED MIRROR FASCIA
  //    Strictly matching Nov 2017 close-ups (26.jpg, 27.jpg) & dhk01.jpg!
  // =========================================================================
  const PORT_X=11.5,PORT_Z=29.0;
  // Exact 7 glass columns (each 1.38 m wide -> total 9.66 m: 2 left, 3 over entrance, 2 right!)
  const COL_W=1.38;
  for(const side of [-1,1]){
    // 2 columns on left (-4.83..-2.07) and 2 columns on right (+2.07..+4.83), height 7.80 m
    const wx=PORT_X+side*(COL_W*2.5); // +/- 3.45 m
    box(entrance,m.portalGlass,wx,Y1+3.9,PORT_Z,COL_W*2,7.80,.10);
    for(const ox of [-COL_W,0,COL_W]){
      box(entrance,m.darkFrame,wx+ox,Y1+3.9,PORT_Z,.045,7.84,.12);
    }
    for(let r=0;r<=7;r++){
      box(entrance,m.darkFrame,wx,Y1+r*1.11,PORT_Z,COL_W*2+.04,.042,.12);
    }
    // Tapered triangular silver steel-truss side fins behind portal screen (27.jpg!)
    const sx=PORT_X+side*(COL_W*3.5+.04); // +/- 4.87 m
    rod(entrance,m.silverPaint,[sx,Y1,PORT_Z-.10],[sx,Y1+7.82,PORT_Z-.10],.075,10);
    rod(entrance,m.silverPaint,[sx,Y1,PORT_Z-1.75],[sx,Y1+7.82,PORT_Z-.28],.075,10);
    for(let k=0;k<6;k++){
      const y0=Y1+k*1.25,y1=y0+1.25;
      const z0=PORT_Z-1.75+(k/6)*1.47,z1=PORT_Z-1.75+((k+1)/6)*1.47;
      rod(entrance,m.silverPaint,[sx,y0,PORT_Z-.10],[sx,y0,z0],.05,8);
      rod(entrance,m.silverPaint,[sx,y0,PORT_Z-.10],[sx,y1,z1],.045,8);
    }
    // Clean dark reflective glass return side panel inside truss fin
    box(entrance,m.portalGlass,sx,Y1+2.8,PORT_Z-.65,.05,5.4,1.1);
  }
  // 3 glass columns spanning over the entrance opening (-2.07..+2.07, y = Y1+4.44 .. Y1+7.80)
  box(entrance,m.portalGlass,PORT_X,Y1+6.12,PORT_Z,COL_W*3,3.36,.10);
  for(const ox of [-COL_W*.5,COL_W*.5])box(entrance,m.darkFrame,PORT_X+ox,Y1+6.12,PORT_Z,.045,3.38,.12);
  for(const ry of [Y1+4.44,Y1+5.55,Y1+6.66,Y1+7.80])box(entrance,m.darkFrame,PORT_X,ry,PORT_Z,COL_W*3+.04,.045,.12);
  box(entrance,m.mirrorSteel,PORT_X,Y1+7.84,PORT_Z,COL_W*7+.14,.10,.20);

  // Slim Smooth Cantilevered MIRROR-POLISHED Halo Ring (NO horizontal grooves! 27.jpg!)
  const RING_Y=Y1+4.48;
  addMesh(entrance,window.makeScienceEntranceRing(T),m.mirrorSteel,PORT_X,RING_Y,PORT_Z);

  // Authentic CURVED MIRROR-STAINLESS FASCIA BAND pulled back & solidly attached to BOTH vertical
  // steel portal truss posts at x = PORT_X +/- 2.04, z = PORT_Z (ZERO floating gap, gleaming metallic back!)
  const FASCIA_Y=Y1+3.96,FASCIA_R=4.95,FASCIA_SPAN=0.425,FASCIA_CZ=PORT_Z-4.51;
  const fasciaOuter=new T.CylinderGeometry(FASCIA_R,FASCIA_R,.74,48,1,true,-FASCIA_SPAN,FASCIA_SPAN*2);
  const fasciaInner=new T.CylinderGeometry(FASCIA_R-.18,FASCIA_R-.18,.74,48,1,true,-FASCIA_SPAN,FASCIA_SPAN*2);
  addMesh(entrance,fasciaOuter,m.mirrorSteelDouble,PORT_X,FASCIA_Y,FASCIA_CZ);
  addMesh(entrance,fasciaInner,m.mirrorSteelDouble,PORT_X,FASCIA_Y,FASCIA_CZ);
  // Solid curved mirror-stainless top & bottom cap plates + side bracket connections to ladder truss posts
  const capRing=new T.RingGeometry(FASCIA_R-.18,FASCIA_R,48,1,pi/2-FASCIA_SPAN,FASCIA_SPAN*2);
  capRing.rotateX(-pi/2);
  addMesh(entrance,capRing,m.mirrorSteelDouble,PORT_X,FASCIA_Y+.37,FASCIA_CZ);
  addMesh(entrance,capRing,m.mirrorSteelDouble,PORT_X,FASCIA_Y-.37,FASCIA_CZ);
  for(const side of [-1,1]){
    // Solid brushed-steel side attachment brackets joining fascia ends directly to vertical truss posts!
    box(entrance,m.brushedSteel,PORT_X+side*2.04,FASCIA_Y,PORT_Z-.10,.16,.74,.28);
    rod(entrance,m.silverPaint,[PORT_X+side*2.04,FASCIA_Y,PORT_Z-.12],[PORT_X+side*2.04,FASCIA_Y,PORT_Z-1.25],.05,8);
  }
  // Transparent lettering overlay hugging the front curved mirror-stainless fascia (FrontSide only!)
  const portalFasciaTex=hk.canvas(1024,256,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    // Arc length = 0.85 * 4.97 = 4.22 m, H = 0.72 m -> world aspect 5.86 vs canvas aspect 4.0 -> scaleX = 0.682
    ctx.save();
    ctx.translate(W/2,H/2);
    ctx.scale(4.0/5.86,1.0);
    // Red museum triangle emblem centered ABOVE the bilingual lettering (26.jpg, 27.jpg, dhk01.jpg!)
    drawMuseumLogo(ctx,0,-H*.25,H*.34);
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 64px 'Noto Sans TC','PingFang HK','Microsoft JhengHei',sans-serif";
    ctx.fillStyle="#420c14";ctx.fillText("香港科學館",2,H*.14+2);
    ctx.fillStyle="#a81e30";ctx.fillText("香港科學館",0,H*.14);
    ctx.font="700 32px 'Helvetica Neue',Arial,sans-serif";
    ctx.fillStyle="#3a0e14";ctx.fillText("Hong Kong Science Museum",1.5,H*.38+1.5);
    ctx.fillStyle="#8a1b2a";ctx.fillText("Hong Kong Science Museum",0,H*.38);
    ctx.restore();
  });
  const portalFasciaSign=new T.Mesh(
    new T.CylinderGeometry(FASCIA_R+.022,FASCIA_R+.022,.72,48,1,true,-FASCIA_SPAN,FASCIA_SPAN*2),
    new T.MeshBasicMaterial({map:portalFasciaTex,transparent:true,alphaTest:.05,side:T.FrontSide,depthWrite:false,toneMapped:false})
  );
  portalFasciaSign.position.set(PORT_X,FASCIA_Y,FASCIA_CZ);
  entrance.add(portalFasciaSign);

  // Silver-grey tubular steel ladder columns & clean CLEAR glass space-frame canopy behind portal (27.jpg!)
  for(const side of [-1,1]){
    const cx=PORT_X+side*2.04;
    rod(entrance,m.silverPaint,[cx,Y1,PORT_Z-.15],[cx,RING_Y+.05,PORT_Z-.15],.07,8);
    rod(entrance,m.silverPaint,[cx,Y1,PORT_Z-1.25],[cx,RING_Y+.72,PORT_Z-1.25],.07,8);
    for(let s=0;s<4;s++){
      const y0=Y1+s*.98,y1=y0+.98;
      rod(entrance,m.silverPaint,[cx,y0,PORT_Z-.15],[cx,y1,PORT_Z-1.25],.042,6);
      rod(entrance,m.silverPaint,[cx,y1,PORT_Z-.15],[cx,y1,PORT_Z-1.25],.042,6);
    }
    rod(entrance,m.silverPaint,[PORT_X+side*4.68,Y1+5.35,PORT_Z-.15],[PORT_X+side*4.68,Y1+3.95,20.05],.072,8);
    rod(entrance,m.silverPaint,[PORT_X+side*4.68,Y1+4.55,PORT_Z-.15],[PORT_X+side*4.68,Y1+3.45,20.05],.062,8);
    for(let k=0;k<6;k++){
      const tz=PORT_Z-.6-k*1.35;
      const yTop=Y1+5.30-k*.21,yBot=Y1+4.50-k*.17;
      rod(entrance,m.silverPaint,[PORT_X+side*4.68,yTop,tz],[PORT_X+side*4.68,yBot,tz-.68],.04,6);
      rod(entrance,m.silverPaint,[PORT_X+side*4.68,yBot,tz-.68],[PORT_X+side*4.68,yTop-.21,tz-1.35],.04,6);
    }
  }
  // Clean transparent single glass sheet resting cleanly ABOVE the space-frame purlins (ZERO grey clipping patches!)
  const canopyTilt=Math.atan2(1.4,8.9);
  const canopyGlass=new T.Mesh(new T.BoxGeometry(9.4,.04,8.8),m.stairGlass);
  canopyGlass.position.set(PORT_X,Y1+4.58,24.45);
  canopyGlass.rotation.x=canopyTilt;
  entrance.add(canopyGlass);
  for(let gx=PORT_X-4.5;gx<=PORT_X+4.51;gx+=1.5){
    rod(entrance,m.silverPaint,[gx,Y1+5.12,28.85],[gx,Y1+3.72,20.05],.052,6);
  }
  for(let gz=21.2;gz<=28.4;gz+=1.45){
    const yt=Y1+3.70+(gz-20.05)/8.8*1.40;
    rod(entrance,m.silverPaint,[PORT_X-4.68,yt,gz],[PORT_X+4.68,yt,gz],.048,6);
  }

  // =========================================================================
  // 7. NW COVERED COLONNADE WALKWAY & TWO-TIER GLASS-PYRAMID PAVILIONS (26.jpg, 08.jpg!)
  // =========================================================================
  for(const [x0,x1] of [[-26.5,6.4],[16.6,27.5]]){
    const w=x1-x0,xc=(x0+x1)/2;
    box(entrance,m.silverPaint,xc,Y1+3.30,23.1,w,.40,5.9);
    box(entrance,m.frameBlue,xc,Y1+3.52,26.05,w,.20,.20);
    const nCol=Math.max(2,Math.round(w/5.2));
    for(let i=0;i<=nCol;i++){
      const cx=x0+i*w/nCol;
      box(entrance,m.silverPaint,cx,Y1+1.65,25.75,.34,3.30,.34);
      cyl(entrance,m.brushedSteel,cx,Y1+4.18,25.75,.035,1.25,undefined,8);
    }
  }
  // Vertical hanging abstract non-text exhibition banners along NW colonnade (08.jpg right!)
  for(let bi=0;bi<4;bi++){
    const bx=-21.0+bi*5.2;
    const bMesh=new T.Mesh(new T.PlaneGeometry(.92,1.95),bannerMats[bi%4]);
    bMesh.position.set(bx,Y1+2.25,26.18);
    entrance.add(bMesh);
    box(entrance,m.darkFrame,bx,Y1+3.25,26.18,.98,.05,.05);
    box(entrance,m.darkFrame,bx,Y1+1.26,26.18,.98,.05,.05);
  }
  // Three TWO-TIER white square-frame skylight pavilions (26.jpg left & right, 08.jpg!):
  // Solid lower white canopy deck slab + slender silver vertical roof posts + upper square frame
  // + 4 corner spotlights + smaller CLEAR transparent 4-slope glass pyramid!
  const pyrGeo=new T.ConeGeometry(1.52,1.02,4);
  pyrGeo.rotateY(pi/4);
  for(const px of [-20.0,1.5,24.0]){
    const pz=27.2,half=2.35;
    // 4 main white-silver corner columns
    for(const sx of [-1,1])for(const sz of [-1,1]){
      box(entrance,m.silverPaint,px+sx*half,Y1+2.62,pz+sz*half,.38,5.25,.38);
    }
    // Lower continuous SOLID white canopy deck slab (replaces empty hollow ring in 26-r1.jpg!)
    box(entrance,m.silverPaint,px,Y1+3.32,pz,half*2+.46,.40,half*2+.46);
    // Warm recessed soffit light centered under pavilion deck
    box(entrance,m.warmLamp,px,Y1+3.10,pz,1.2,.04,1.2);
    // Slender silver vertical roof posts standing on top of the lower deck slab (26.jpg left!)
    for(const off of [-0.95,0.95]){
      cyl(entrance,m.brushedSteel,px+off,Y1+4.26,pz+half,.036,1.56,undefined,8);
      cyl(entrance,m.brushedSteel,px+off,Y1+4.26,pz-half,.036,1.56,undefined,8);
      cyl(entrance,m.brushedSteel,px-half,Y1+4.26,pz+off,.036,1.56,undefined,8);
      cyl(entrance,m.brushedSteel,px+half,Y1+4.26,pz+off,.036,1.56,undefined,8);
    }
    // Upper open white square perimeter beam frame
    for(const sz of [-1,1])box(entrance,m.silverPaint,px,Y1+5.15,pz+sz*half,half*2+.38,.36,.36);
    for(const sx of [-1,1])box(entrance,m.silverPaint,px+sx*half,Y1+5.15,pz,.36,.36,half*2+.38);
    // Smaller inset clear 4-slope glass pyramid skylight + thin steel hip ribs
    box(entrance,m.silverPaint,px,Y1+5.20,pz,2.24,.14,2.24);
    const pyrMesh=new T.Mesh(pyrGeo,m.stairGlass);
    pyrMesh.position.set(px,Y1+5.25+.51,pz);
    entrance.add(pyrMesh);
    for(let i=0;i<4;i++){
      const a=i*pi/2+pi/4;
      rod(entrance,m.brushedSteel,[px+Math.cos(a)*1.52,Y1+5.24,pz+Math.sin(a)*1.52],[px,Y1+6.28,pz],.038,6);
    }
    // 4 corner roof spotlights mounted on upper pavilion frame (26.jpg left!)
    for(const ox of [-1.45,1.45]){
      for(const oz of [-half,half]){
        box(entrance,m.darkFrame,px+ox,Y1+5.44,pz+oz,.26,.22,.22);
      }
    }
  }

  // =========================================================================
  // 8. GRANVILLE ROAD (-Z) MIRROR-STAINLESS BARREL-ARCH ENTRANCE CANOPY (05.jpg!)
  //    High-gloss mirror stainless + 48-segment smooth columns (ZERO jagged reflections!)
  // =========================================================================
  const CAN_X=5.0,CAN_Z=-20.1,CAN_Y=3.22;
  addMesh(entrance,window.makeScienceStreetCanopy(T),m.mirrorSteel,CAN_X,CAN_Y,CAN_Z);
  // 4 smooth 48-segment mirror-stainless circular columns (individual meshes, ZERO instanced sawtooth!)
  const colGeo=new T.CylinderGeometry(.34,.34,CAN_Y,48);
  for(const sx of [-1,1]){
    for(const cz of [-20.55,-23.15]){
      const colMesh=new T.Mesh(colGeo,m.mirrorSteel);
      colMesh.position.set(CAN_X+sx*3.08,CAN_Y/2,cz);
      entrance.add(colMesh);
      cyl(entrance,m.darkFrame,CAN_X+sx*3.08,.10,cz,.40,.20,undefined,24);
    }
  }
  // Recessed dark mirror-steel arch tympanum + crisp transparent lettering overlay (05.jpg!)
  const tympShape=new T.Shape();
  tympShape.moveTo(-3.16,0.06);
  for(let i=0;i<=32;i++){
    const a=pi*(1-i/32);
    tympShape.lineTo(3.16*Math.cos(a),Math.max(0.06,1.25*Math.sin(a)));
  }
  tympShape.closePath();
  const tympMesh=new T.Mesh(new T.ShapeGeometry(tympShape),m.mirrorDarkSteel);
  tympMesh.position.set(CAN_X,CAN_Y,CAN_Z-3.24);
  tympMesh.rotation.y=pi;
  entrance.add(tympMesh);

  makeSignPlane(entrance,5.6,1.18,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    drawMuseumLogo(ctx,W/2,H*.24,H*.34);
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 74px 'Noto Sans TC','PingFang HK','Microsoft JhengHei',sans-serif";
    ctx.fillStyle="#240b0e";ctx.fillText("香港科學館",W/2+2,H*.60+2);
    ctx.fillStyle="#c93842";ctx.fillText("香港科學館",W/2,H*.60);
    ctx.font="700 44px 'Helvetica Neue',Arial,sans-serif";
    ctx.fillStyle="#240b0e";ctx.fillText("Hong Kong Science Museum",W/2+2,H*.87+2);
    ctx.fillStyle="#d4b8b0";ctx.fillText("Hong Kong Science Museum",W/2,H*.87);
  },CAN_X,CAN_Y+.64,CAN_Z-3.27,pi);

  // =========================================================================
  // 9. NIGHT ARCHITECTURAL LIGHTING ELEMENTS (bright lobbies & glowing accents!)
  // =========================================================================
  const coneGlowGeo=new T.ConeGeometry(4.70,11.4,28,1,true);
  addMesh(nightGroup,coneGlowGeo,m.nightConeGlow,CONE_X,YROOF+5.7,CONE_Z);
  cyl(nightGroup,m.nightGlow,DOME_X,YROOF+5.8,DOME_Z,1.9,.35,1.8,20);
  // Illuminated lobby glass glows across NW, SW & SE Granville Road entrances (rich warm golden night museum lobby!)
  box(nightGroup,m.nightGlow,13.35,Y1+2.2,19.60,18.0,4.2,.08);
  box(nightGroup,m.nightGlow,11.5,Y1+2.0,22.8,7.8,.04,5.6);
  box(nightGroup,m.nightGlow,-2.95,Y1+2.2,19.60,3.2,4.1,.08);
  box(nightGroup,m.nightGlow,-10.2,Y1+2.2,19.60,4.0,4.1,.08);
  box(nightGroup,m.nightBeam,PORT_X,RING_Y-.08,PORT_Z+.12,4.3,.14,.32);
  box(nightGroup,m.nightGlow,CAN_X,1.95,-19.22,6.4,3.7,.08);
  box(nightGroup,m.nightGlow,-0.85,1.95,-18.80,4.1,3.7,.08);
  box(nightGroup,m.nightGlow,42.9,2.15,0,.08,3.8,14.8);
  for(const px of [-20.0,1.5,24.0])box(nightGroup,m.nightGlow,px,Y1+5.18,27.2,2.2,.08,2.2);

  const addNightLight=(col,power,dist,x,y,z)=>{
    const pt=new T.PointLight(col,power,dist,1.6);
    pt.position.set(x,y,z);
    nightGroup.add(pt);
  };
  addNightLight(0xffcdb8,260,34,CONE_X+4,YROOF+5.5,CONE_Z+5);
  addNightLight(0xbbe4ff,180,28,DOME_X,YROOF+7.5,DOME_Z);
  addNightLight(0xffd288,360,36,PORT_X,Y1+3.2,23.0);
  addNightLight(0xffcb78,320,32,PORT_X,Y1+3.6,15.5);
  addNightLight(0xffd894,240,32,PORT_X,Y1+5.2,PORT_Z+2.5);
  addNightLight(0xffdfb0,220,30,CAN_X,3.6,CAN_Z-4.5);
  addNightLight(0xffda9e,150,28,-11.5,Y1+4.5,45.5);
  addNightLight(0xffd296,130,26,34.8,6.2,38.6);
  addNightLight(0xffe0aa,140,26,44.5,3.4,0);
};
