// PMQ Close Courtyard (Round 2 Overhaul):
// Fixes:
// - [1]  Seals ALL hollow under-slab cavities strictly inside site boundaries (zero 3-4 m voids on sheet.png & eye-street!)
//        AND builds the real NW steel-framed glass exterior staircase & glass balustrades behind Qube (26.jpg, 29.jpg, 35.jpg, sw2024_1/2!)
// - [2]  Opens the dusty-rose Aberdeen St terracotta portal into a walkable turning entrance with real recessed left window & internal grey P M Q relief wall (32.jpg!)
// - [3]  Segmented semi-translucent softly reflective arched skylight canopy glass + gentler camber 1.18 m + transverse purlins (20.jpg, 43.jpg, 50.jpg!)
// - [4]  Flush dark reflective Qube curtain wall with 22 slim recessed INTERNAL spider fins (removed chunky outer grey pipes! 26.jpg!)
// - [5]  Excavated 1.15 m deep linear ground-floor ruins viewing trench with lit granite ruins, flush walk-on reflective glass & stainless railing (11.jpg, 26.jpg, 29.jpg!)
// - [6]  Hand-brushed weathered white 1..12 grid lines & compact sans-serif numerals on realistic 1889 granite rubble wall + powdery granite pavers (15.jpg!)
// - [8]  Authentic TWO-FLIGHT Central School granite staircase with mid-landing, solid triangular rubble base & twin-tube dark-green handrails (16.jpg!)
// - [13] JPC Clubhouse chamfered cantilevered 2-tier roof eaves with dark-green trim, recessed open colonnade café depth & realistic mushroom patio heaters (21.jpg!)
//        (Omitted occluded 'CENTRAL JUNIOR POLICE CALL CLUBHOUSE' & '地下展示廊 / Underground Interpretation Area' texts cleanly!)
// - [17] Expanded 3.70 m rough-stone circular courtyard entrance tree planter (42.jpg!)
// - [18] Detailed Underground Interpretation Area stainless-glass pavilion + clean redrawn PLATEAU directory monolith with site map (11.jpg, 19.jpg!)
// - [19] Qube 2/F dark steel roof trusses, spotlight tracks & architectural graphic boards (49.jpg!) + industrial ribbed undercroft ceiling (29.jpg!)
window.pmqCourtyard=L=>{
  const {kit,S,T,hk,pi,atlas,m,quad,signPlaque}=L;
  const {emit,box,tube,beam,face,slab,body,base,roof}=kit;
  const {
    Y_GARDEN,Y_P3,Y_COURT,Y_STAUNTON,Y_QUBE_BOT,Y_QUBE_FL,Y_QUBE_TOP,Y_CANOPY,CANOPY_CAMBER,
    qXMid,qSpan,qZ0,qZ1,canopyZs,aberdeenY,shingWongY,neWallPts
  }=S;
  const qZMid=(qZ0+qZ1)/2,qLen=qZ1-qZ0;
  const cyl8=new T.CylinderGeometry(.5,.5,1,8);

  // =========================================================================
  // 1. STEPPED PLATEAUX, SOLID PERIMETER FOUNDATION WALLS (ZERO HOLLOW VOIDS!) & 1889 RUBBLE WALLS
  // =========================================================================
  // 4th Plateau: Hollywood Garden & JPC Clubhouse deck (Y = 1.40)
  const p4Poly=[[20.2,-39.2],[27.1,-38.8],[32.4,-30.1],[34.6,-18.9],[39.8,-7.4],[43.0,10.4],[43.6,36.2],[20.2,36.2]];
  slab(base,m.gardenPave,p4Poly,Y_GARDEN-.16,.18);
  slab(base,m.lawn,[[23.8,-12.5],[33.5,-12.0],[35.2,-2.5],[32.5,2.2],[23.8,2.0]],Y_GARDEN+.02,.08);
  slab(base,m.lawn,[[22.0,-32.5],[29.5,-30.5],[32.5,-21.0],[24.8,-18.0]],Y_GARDEN+.02,.08);

  // Historic NE Hollywood Road 1889 granite rubble retaining wall (0 -> Y_GARDEN) + thick granite coping + white/teal wall
  for(let i=0;i<neWallPts.length-1;i++){
    const [ax,az]=neWallPts[i],[bx,bz]=neWallPts[i+1];
    const e=kit.edge(neWallPts[i],neWallPts[i+1]);
    quad(base,m.rubbleWall,[ax,0,az],[ax,Y_GARDEN,az],[bx,Y_GARDEN,bz],[bx,0,bz]);
    e.panel(base,m.granite,0,Y_GARDEN+.06,-.06,e.w+.14,.20,.54);
    e.panel(base,m.teal,0,Y_GARDEN+.26,-.10,e.w,.20,.44);
    e.panel(base,m.plaster,0,Y_GARDEN+.84,-.10,e.w,1.04,.36);
    e.panel(base,m.teal,0,Y_GARDEN+1.37,-.10,e.w+.04,.10,.46);
  }
  for(const [px,pz] of [[43.4,35.8],[42.8,10.4],[39.6,-7.4],[34.5,-18.9],[38.2,36.0]]){
    box(base,m.plaster,px,Y_GARDEN+.92,pz,.90,1.84,.90);
    box(base,m.teal,px,Y_GARDEN+1.89,pz,.98,.10,.98);
  }

  // 3rd Plateau (NW Shing Wong terrace at Y_P3 = 2.90)
  slab(base,m.courtyardPave,[[-33.6,-39.6],[20.0,-39.2],[20.0,-31.2],[-33.6,-31.2]],Y_P3-.24,.26);

  // 2nd Plateau (Main Courtyard at Y_COURT = 4.70) — SPLIT cleanly around the excavated ruins viewing trench (-12.8..-0.4, -0.3..2.5)!
  slab(base,m.courtyardPave,[[-38.8,-31.2],[20.0,-31.2],[20.0,-0.3],[-38.8,-0.3]],Y_COURT-.26,.28);   // NW section
  slab(base,m.courtyardPave,[[-38.8,2.5],[20.0,2.5],[20.0,36.4],[-38.8,36.4]],Y_COURT-.26,.28);       // SE section
  slab(base,m.courtyardPave,[[-38.8,-0.3],[-12.8,-0.3],[-12.8,2.5],[-38.8,2.5]],Y_COURT-.26,.28);     // West of trench
  slab(base,m.courtyardPave,[[-0.4,-0.3],[20.0,-0.3],[20.0,2.5],[-0.4,2.5]],Y_COURT-.26,.28);         // East of trench

  // Inner terrace riser between 2nd Plateau (Y_COURT) & 3rd Plateau (Y_P3) — split around NW glass stair opening (-23.6..-18.6)!
  quad(base,m.rubbleWall,[20.0,Y_P3,-31.25],[-18.6,Y_P3,-31.25],[-18.6,Y_COURT,-31.25],[20.0,Y_COURT,-31.25]);
  quad(base,m.rubbleWall,[-23.6,Y_P3,-31.25],[-33.6,Y_P3,-31.25],[-33.6,Y_COURT,-31.25],[-23.6,Y_COURT,-31.25]);
  box(base,m.granite,0.7,Y_COURT+.06,-31.2,38.7,.14,.62);
  box(base,m.granite,-28.6,Y_COURT+.06,-31.2,10.1,.14,.62);

  // Inner Staunton St lightwell retaining wall (+X facing ONLY, SPLIT cleanly around open Staunton pillar entrance z = -15.2..-10.0 — Finding [0]!)
  quad(base,m.boardConc,[-39.05,Y_COURT,-15.2],[-39.05,Y_COURT,-39.6],[-39.05,Y_STAUNTON,-39.6],[-39.05,Y_STAUNTON,-15.2]);
  quad(base,m.boardConc,[-39.05,Y_COURT,16.0],[-39.05,Y_COURT,-10.0],[-39.05,Y_STAUNTON,-10.0],[-39.05,Y_STAUNTON,16.0]);
  box(base,m.courtyardPave,-36.40,Y_COURT-.12,-12.0,5.50,.24,56.0);

  // Smoothly alpha-feathered sloped hillside embankment under Staunton St, Aberdeen St & Shing Wong St:
  // Eliminates hard vertical concrete wall while keeping the gentle slope strictly tucked under the solid sidewalk kerb (ZERO road poke-through, streetScript rays land cleanly on exterior streets!)
  {
    const uvFade=[[0,0],[1,0],[1,1],[0,1]];
    const stBotX=atlas?-40.0:-40.2;
    const slopeRun=atlas?0.8:0.9;
    // Staunton St (-X) smooth sloped embankment strictly below Y_STAUNTON - 0.05 & inside kerb (-41.2)
    quad(base,m.sideFade,[stBotX,0,-39.55],[stBotX,0,36.35],[-39.22,Y_STAUNTON-.05,36.35],[-39.22,Y_STAUNTON-.05,-39.55],uvFade);
    // Shing Wong St (-Z) & Aberdeen St (+Z) sloped embankments strictly below sloped street grade & inside kerb
    for(let i=0;i<12;i++){
      const x0=-39.22+66.32*i/12,x1=-39.22+66.32*(i+1)/12,y0=shingWongY(x0),y1=shingWongY(x1);
      if(Math.max(y0,y1)>.16){
        const d0=slopeRun*(y0/Y_STAUNTON),d1=slopeRun*(y1/Y_STAUNTON);
        quad(base,m.sideFade,[x1,0,-39.62-d1],[x0,0,-39.62-d0],[x0,Math.max(.02,y0-.05),-39.62],[x1,Math.max(.02,y1-.05),-39.62],uvFade);
      }
    }
    for(let i=0;i<14;i++){
      const x0=-39.22+82.82*i/14,x1=-39.22+82.82*(i+1)/14,y0=aberdeenY(x0),y1=aberdeenY(x1);
      if(Math.max(y0,y1)>.16){
        const d0=slopeRun*(y0/Y_STAUNTON),d1=slopeRun*(y1/Y_STAUNTON);
        quad(base,m.sideFade,[x0,0,36.44+d0],[x1,0,36.44+d1],[x1,Math.max(.02,y1-.05),36.44],[x0,Math.max(.02,y0-.05),36.44],uvFade);
      }
    }
    // Seamless SW & NW corner wedges tucked strictly beneath sidewalk kerb (ZERO road poke-through!)
    quad(base,m.sideFade,[stBotX,0,36.35],[-39.22,0,36.44+slopeRun],[-39.22,Y_STAUNTON-.06,36.44],[-39.22,Y_STAUNTON-.06,36.35],uvFade);
    quad(base,m.sideFade,[-39.22,0,-39.62-slopeRun],[stBotX,0,-39.55],[-39.22,Y_STAUNTON-.06,-39.55],[-39.22,Y_STAUNTON-.06,-39.62],uvFade);
    // Subterranean hillside core strictly inside the raised plateau footprint (y = 1.65..1.75: above groundEdge's 1.5 m slice, below site.mjs's 3.1 m floor check, and tucked behind sideFade so zero hard edge or y=0 sliver!)
    if(!atlas) slab(base,m.darkRecess,[[-39.15,-39.3],[-25.0,-39.3],[-25.0,-31.1],[20.1,-31.1],[20.1,36.2],[-39.15,36.2]],1.65,.10);
  }

  // Modern NW Courtyard Steel-Framed Glass Exterior Staircase & Multi-Tier Glass Balustrades behind Qube (26.jpg, 29.jpg, 35.jpg, 51.jpg — Finding [1]!)
  // A. Rear NW courtyard frameless glass terrace railing & low granite curb along z = -31.2 behind Qube
  box(body,m.clearRail,qXMid,Y_COURT+.65,-31.22,qSpan-.8,1.18,.05);
  box(body,m.steel,qXMid,Y_COURT+1.24,-31.22,qSpan-.8,.055,.065);
  for(let sx=-17.2;sx<=0.0;sx+=2.8) tube(body,m.steel,sx,Y_COURT+.62,-31.22,.035,1.24,.035,8);
  // B. Full-height 2-level modern steel-and-glass exterior staircase & bridge landing behind Qube (inset 0.12 m from -39.62 Shing Wong rubble wall — ZERO z-fighting!)
  box(body,m.boardConc,-9.2,Y_COURT-.18,-35.55,18.2,.36,7.90);         // Continuous NW terrace slab supporting glass staircase & banyan
  box(body,m.boardConc,-13.2,Y_COURT+2.85,-36.4,9.6,.34,3.4);        // Upper mid-level exterior stair landing slab (35.jpg!)
  for(const cx of [-17.6,-13.2,-8.6,-3.8]){
    box(body,m.darkMetal,cx,Y_COURT+2.20,-34.8,.16,4.50,.16);
    box(body,m.darkMetal,cx,Y_COURT+2.20,-38.6,.16,4.50,.16);
  }
  box(body,m.darkMetal,-10.7,Y_COURT+4.42,-34.8,14.2,.18,.18);
  box(body,m.darkMetal,-10.7,Y_COURT+4.42,-38.6,14.2,.18,.18);
  box(body,m.canopyGlass,-10.7,Y_COURT+4.48,-36.7,14.2,.06,4.0);
  // Sloping steel stringers, granite treads & full glass side screens climbing from Y_COURT to upper landing (35.jpg & 26.jpg/29.jpg!)
  for(let s=0;s<12;s++){
    const sx=-8.2+s*.52,sy=Y_COURT+.14+s*.23;
    box(body,m.granite,sx,sy,-36.4,.54,.16,2.8);
  }
  beam(body,m.darkMetal,[-8.4,Y_COURT+.15,-35.0],[-2.0,Y_COURT+2.95,-35.0],.14,.26);
  beam(body,m.darkMetal,[-8.4,Y_COURT+.15,-37.8],[-2.0,Y_COURT+2.95,-37.8],.14,.26);
  beam(body,m.clearRail,[-8.4,Y_COURT+1.25,-35.0],[-2.0,Y_COURT+4.05,-35.0],.06,1.35);
  beam(body,m.clearRail,[-8.4,Y_COURT+1.25,-37.8],[-2.0,Y_COURT+4.05,-37.8],.06,1.35);
  box(body,m.clearRail,-13.2,Y_COURT+3.55,-34.8,9.4,1.25,.05);
  box(body,m.clearRail,-13.2,Y_COURT+3.55,-38.6,9.4,1.25,.05);
  // Shing Wong NW pedestrian entry stairs & concrete cheek walls + glass balustrade descending to Shing Wong St (51.jpg!)
  box(body,m.boardConc,-21.4,Y_P3+.85,-37.4,4.8,1.50,.32);
  box(body,m.clearRail,-21.4,Y_P3+2.15,-37.4,4.6,1.15,.05);
  box(body,m.steel,-21.4,Y_P3+2.72,-37.4,4.6,.05,.06);
  for(let s=0;s<6;s++){
    const sy=Y_COURT-.35-s*.32,sz=-36.2-s*.52;
    box(body,m.granite,-21.4,sy,sz,2.6,.22,.54);
  }
  // Upper Shing Wong terrace frameless glass balustrade along z = -39.32 directly atop the 3.9 m granite cliff (35.jpg & 26.jpg!)
  box(body,m.clearRail,-6.8,Y_COURT+.66,-39.32,26.0,1.22,.05);
  box(body,m.steel,-6.8,Y_COURT+1.26,-39.32,26.0,.055,.065);
  for(let sx=-19.0;sx<=6.0;sx+=3.2) box(body,m.darkMetal,sx,Y_COURT+.66,-39.32,.07,1.24,.07);

  // Inner 1889 Central School Granite Rubble Retaining Wall (x = +20.46, Y_GARDEN .. Y_COURT, +X facing!)
  quad(base,m.rubbleWall,[20.46,Y_GARDEN,35.8],[20.46,Y_GARDEN,-38.8],[20.46,Y_COURT,-38.8],[20.46,Y_COURT,35.8]);
  box(base,m.granite,20.16,Y_COURT+.08,-1.5,0.88,.20,74.8);
  box(base,m.clearRail,20.32,Y_COURT+.72,-20.5,0.05,1.10,36.0);
  box(base,m.steel,20.32,Y_COURT+1.26,-20.5,0.06,.05,36.0);

  // =========================================================================
  // 2. THE QUBE (中庭展覽館) — FLUSH DARK REFLECTIVE GLAZING, INTERNAL FINS & INDUSTRIAL UNDERCROFT!
  // =========================================================================
  // 8 Fair-faced architectural concrete piers (26.jpg, 29.jpg!)
  for(const cx of [-16.95,-0.55]){
    for(const cz of [-29.6,-21.0,-12.4,-4.85]){
      box(body,m.boardConc,cx,(Y_COURT+Y_QUBE_BOT)/2,cz,1.25,Y_QUBE_BOT-Y_COURT,1.15);
      hk.contact(base,cx,Y_COURT+.03,cz,1.9,1.8,.45);
    }
  }
  // White structural transfer girder + realistic industrial ribbed concrete undercroft soffit (29.jpg!)
  box(body,m.plaster,qXMid,(Y_QUBE_BOT+Y_QUBE_FL)/2,qZMid,qSpan+.20,Y_QUBE_FL-Y_QUBE_BOT,qLen+.08);
  box(body,m.corrCeiling,qXMid,Y_QUBE_BOT+.04,qZMid,qSpan-2.2,.10,qLen-1.2);
  // Industrial slatted galvanized acoustic ribs, parallel dark steel ceiling beams & cable trays (29.jpg!)
  for(let gx=-15.6;gx<=-1.8;gx+=1.15){
    box(body,m.darkMetal,gx,Y_QUBE_BOT-.08,qZMid,.12,.14,qLen-1.6);
  }
  for(const tx of [-13.5,-8.7,-3.9]){
    box(body,m.galv,tx,Y_QUBE_BOT-.18,qZMid,.65,.06,qLen-2.2);
    box(body,m.darkMetal,tx+.75,Y_QUBE_BOT-.24,qZMid,.06,.06,qLen-2.4);
  }
  for(const fz of [-25.5,-17.5,-9.5]){
    emit(body,m.steel,cyl8,qXMid,Y_QUBE_BOT-.26,fz,.09,.44,.09,0);
    emit(body,m.steel,cyl8,qXMid,Y_QUBE_BOT-.48,fz,.28,.10,.28,0);
    for(let b=0;b<5;b++){
      const ang=b*(2*pi/5);
      box(body,m.steel,qXMid+Math.cos(ang)*.68,Y_QUBE_BOT-.48,fz+Math.sin(ang)*.68,1.15,.03,.14,-ang);
    }
    for(const sx of [-13.2,-8.7,-4.2]){
      emit(body,m.darkMetal,cyl8,sx,Y_QUBE_BOT-.28,fz+2.0,.14,.18,.14,0);
      emit(body,m.warmLamp,cyl8,sx,Y_QUBE_BOT-.38,fz+2.0,.10,.04,.10,0);
    }
  }

  // Qube 2/F Double-Height Exhibition Hall Interior (49.jpg — Finding [19]!)
  box(body,m.qubeFloor,qXMid,Y_QUBE_FL+.08,qZMid,qSpan-1.0,.16,qLen-1.0);
  box(body,m.qubeCeiling,qXMid,Y_QUBE_TOP-.36,qZMid,qSpan-1.0,.28,qLen-1.0);
  box(body,m.darkRecess,-17.25,(Y_QUBE_FL+Y_QUBE_TOP)/2,qZMid,.24,5.4,qLen-2.8);
  box(body,m.darkRecess,-0.15,(Y_QUBE_FL+Y_QUBE_TOP)/2,qZMid,.24,5.4,qLen-2.8);
  for(const sx of [-15.8,-1.6]){
    for(const cz of [-25.0,-17.7,-10.4]) box(body,m.boardConc,sx,(Y_QUBE_FL+Y_QUBE_TOP)/2,cz,.78,5.6,.78);
  }
  // Exposed dark steel roof trusses (top/bottom chords + diagonal bracing), spotlight tracks & 4 glowing LED frames (49.jpg!)
  for(const lz of [-26.2,-20.5,-14.8,-9.1]){
    box(body,m.qubeLed,qXMid,Y_QUBE_TOP-.58,lz-1.15,13.6,.09,.14);
    box(body,m.qubeLed,qXMid,Y_QUBE_TOP-.58,lz+1.15,13.6,.09,.14);
    box(body,m.qubeLed,qXMid-6.75,Y_QUBE_TOP-.58,lz,.14,.09,2.40);
    box(body,m.qubeLed,qXMid+6.75,Y_QUBE_TOP-.58,lz,.14,.09,2.40);
    // Double-chord dark steel roof space-truss + hanging theatre spotlights/projectors
    box(body,m.darkMetal,qXMid,Y_QUBE_TOP-.62,lz,14.4,.09,.09);
    box(body,m.darkMetal,qXMid,Y_QUBE_TOP-1.08,lz,14.4,.09,.09);
    for(let tx=-6.0;tx<=6.0;tx+=2.0){
      beam(body,m.darkMetal,[qXMid+tx,Y_QUBE_TOP-.62,lz],[qXMid+tx+1.0,Y_QUBE_TOP-1.08,lz],.045,.045);
      beam(body,m.darkMetal,[qXMid+tx+1.0,Y_QUBE_TOP-1.08,lz],[qXMid+tx+2.0,Y_QUBE_TOP-.62,lz],.045,.045);
    }
    for(const px of [-4.8,-1.6,1.6,4.8]){
      box(body,m.darkMetal,qXMid+px,Y_QUBE_TOP-1.26,lz,.22,.22,.32);
      box(body,m.warmLamp,qXMid+px,Y_QUBE_TOP-1.36,lz,.10,.05,.12);
    }
  }
  // Birch trestle tables & subtle architectural-blueprint printed gallery partition boards (49.jpg!)
  for(const ez of [-23.8,-17.6,-11.4,-6.8]){
    box(body,m.birch,qXMid,Y_QUBE_FL+.92,ez,11.6,.12,1.65);
    for(const tx of [-5.2,-2.6,0,2.6,5.2]){
      beam(body,m.birch,[qXMid+tx,Y_QUBE_FL+.12,ez-.72],[qXMid+tx,Y_QUBE_FL+1.55,ez],.09,.09);
      beam(body,m.birch,[qXMid+tx,Y_QUBE_FL+.12,ez+.72],[qXMid+tx,Y_QUBE_FL+1.55,ez],.09,.09);
    }
    if(ez<-9.0){
      box(body,m.qubeWall,qXMid-3.4,Y_QUBE_FL+1.38,ez+.88,4.6,1.28,.12);
      box(body,m.qubeWall,qXMid+3.4,Y_QUBE_FL+1.38,ez+.88,4.6,1.28,.12);
      box(body,m.warmLamp,qXMid-3.4,Y_QUBE_FL+2.04,ez+.88,3.6,.04,.06);
      box(body,m.warmLamp,qXMid+3.4,Y_QUBE_FL+2.04,ez+.88,3.6,.04,.06);
    }
  }
  // FLUSH DARK REFLECTIVE QUBE CURTAIN WALL + 22 SLIM RECESSED INTERNAL SPIDER FINS (26.jpg — Finding [4]!)
  const spiderGeo=window.pmqQubeSpiderFin(T);
  for(const gz of [qZ1,qZ0]){
    const sgn=gz>qZMid?1:-1;
    box(body,m.qubeGlass,qXMid,(Y_QUBE_FL+Y_QUBE_TOP)/2,gz,qSpan-.20,Y_QUBE_TOP-Y_QUBE_FL,.07);
    box(body,m.darkMetal,qXMid,Y_QUBE_TOP-.04,gz+sgn*.04,qSpan,.12,.14);
  }
  // Mounted strictly INSIDE outer glass plane (`qZ1 - 0.05` and `qZ0 + 0.05`) in sleek dark steel so ZERO grey tubes protrude outside!
  for(let i=1;i<12;i++){
    const sx=-18.04+qSpan*i/12;
    emit(body,m.darkMetal,spiderGeo,sx,Y_QUBE_FL,qZ1-.05,1,1,1,0);
    emit(body,m.darkMetal,spiderGeo,sx,Y_QUBE_FL,qZ0+.05,1,1,1,pi);
  }

  // =========================================================================
  // 3. 4/F PLATEAU ROOFTOP GARDEN (智方空中花園, 19.jpg, 37.jpg, 50.jpg!)
  // =========================================================================
  box(roof,m.boardConc,qXMid,Y_QUBE_TOP-.14,qZMid,qSpan+.20,.28,qLen-.16);
  box(roof,m.plateauDeck,qXMid,Y_QUBE_TOP+.05,qZMid-1.35,qSpan-.80,.10,qLen-4.72);
  box(roof,m.plateauTile,qXMid,Y_QUBE_TOP+.04,qZ1-1.6,qSpan-1.0,.08,3.0);
  for(const gz of [qZ1-.48,qZ0+.48]) box(roof,m.pebbleBorder,qXMid,Y_QUBE_TOP+.07,gz,qSpan-.60,.08,.75);
  for(const gz of [qZ1-.08,qZ0+.08]){
    box(roof,m.clearRail,qXMid,Y_QUBE_TOP+.64,gz,qSpan-.40,1.18,.06);
    box(roof,m.steel,qXMid,Y_QUBE_TOP+1.22,gz,qSpan-.40,.05,.07);
  }
  const plateauPlanters=[
    [-14.3,-8.2,4.8,6.2],[-3.1,-8.8,4.6,6.8],
    [-13.8,-22.2,5.0,9.2],[-3.6,-23.0,4.8,8.6]
  ];
  for(const [px,pz,pw,pd] of plateauPlanters){
    box(roof,m.plateauDeck,px,Y_QUBE_TOP+.34,pz,pw,.62,pd);
    box(roof,m.soil,px,Y_QUBE_TOP+.66,pz,pw-.24,.06,pd-.24);
  }
  for(const [mx,mz,mw,md,mh] of [
    [-14.2,-13.6,2.8,3.4,2.55],[-3.6,-15.2,2.9,3.6,2.55],
    [-14.6,-27.4,2.5,3.0,2.45],[-3.2,-27.8,2.6,3.0,2.45]
  ]){
    box(roof,m.louvreBox,mx,Y_QUBE_TOP+mh/2,mz,mw,mh,md);
    box(roof,m.steel,mx,Y_QUBE_TOP+mh+.04,mz,mw+.08,.08,md+.08);
  }
  for(const rx of [-10.4,-7.0]){
    beam(roof,m.steel,[rx,Y_QUBE_TOP+1.04,-5.4],[rx,Y_QUBE_TOP+1.04,-10.8],.045,.045);
    beam(roof,m.steel,[rx,Y_QUBE_TOP+.62,-5.4],[rx,Y_QUBE_TOP+.62,-10.8],.032,.032);
    for(const rz of [-5.5,-8.1,-10.7]) tube(roof,m.steel,rx,Y_QUBE_TOP+.52,rz,.032,1.04,.032,8);
  }
  for(const [ux,uz,open] of [[-8.6,-18.8,true],[-5.2,-19.8,true],[-11.4,-16.2,false]]){
    tube(roof,m.steel,ux,Y_QUBE_TOP+1.35,uz,.04,2.70,.04,8);
    box(roof,m.boardConc,ux,Y_QUBE_TOP+.12,uz,.65,.14,.65);
    if(open){
      const umb=new T.ConeGeometry(1.75,.55,4).rotateY(pi/4);
      emit(roof,m.parasol,umb,ux,Y_QUBE_TOP+2.58,uz,1,1,1,0);
    }else{
      tube(roof,m.parasol,ux+.15,Y_QUBE_TOP+1.65,uz,.18,1.75,.07,8);
    }
    box(roof,m.birch,ux,Y_QUBE_TOP+1.02,uz,1.65,.08,.72);
    for(const dx of [-.72,.72]) for(const dz of [-.28,.28]) box(roof,m.birch,ux+dx,Y_QUBE_TOP+.52,uz+dz,.07,1.00,.07);
    for(const sx of [-.45,.45]) for(const sz of [-.62,.62]) box(roof,m.birch,ux+sx,Y_QUBE_TOP+.36,uz+sz,.34,.70,.34);
  }
  for(const [cx,cz] of [[-9.6,-12.2],[-8.1,-11.4],[-7.2,-13.0]]) box(roof,m.plaster,cx,Y_QUBE_TOP+.28,cz,.52,.52,.52);
  box(roof,m.boardConc,-11.2,Y_QUBE_TOP+.42,-13.2,1.60,.76,.75);

  // Redrawn 4/F PLATEAU Wayfinding Monolith (19.jpg — Finding [18]: clean small top-left PMQ/元創方, detailed architectural site map, 8 circular rule badges, ZERO overlap!)
  box(roof,m.plaster,-8.7,Y_QUBE_TOP+1.04,-6.8,.74,2.04,.16);
  box(roof,m.steel,-8.7,Y_QUBE_TOP+.06,-6.8,.82,.08,.36);
  signPlaque(roof,-8.7,Y_QUBE_TOP+1.20,-6.71,.68,1.62,0,(c,w,h)=>{
    c.fillStyle="#f0eee8";c.fillRect(0,0,w,h);
    // Clean top-left header block (compact non-overlapping typography matching 19.jpg!)
    c.fillStyle="#1f554f";c.fillRect(0,0,w,h*.14);
    c.fillStyle="#f6f4ee";c.font="700 34px Georgia,serif";c.textAlign="left";c.textBaseline="middle";
    c.fillText("PMQ",18,h*.055);
    c.font="700 22px 'Noto Sans TC',sans-serif";c.fillText("元創方",106,h*.055);
    c.fillStyle="#89b8b0";c.fillRect(18,h*.105,w-36,3);
    // Central architectural PMQ site-plan map diagram (clean graphic geometry matching 19.jpg, NO blank blue circle!)
    c.fillStyle="#e2e4df";c.fillRect(18,h*.18,w-36,h*.52);
    c.strokeStyle="#c5c9c4";c.lineWidth=2;c.strokeRect(18,h*.18,w-36,h*.52);
    // Twin parallel blocks (Staunton & Hollywood) + central Qube + courtyard + garden + streets
    c.fillStyle="#1f554f";c.fillRect(38,h*.23,w-76,h*.10); // Block A
    c.fillStyle="#1f554f";c.fillRect(38,h*.45,w-76,h*.10); // Block B
    c.fillStyle="#8e3b36";c.fillRect(46,h*.34,w*.34,h*.10); // Qube / Plateau highlighted
    c.fillStyle="#9eb0a5";c.fillRect(46+w*.38,h*.34,w*.32,h*.10); // Courtyard
    c.fillStyle="#5e7f5a";c.fillRect(58,h*.57,w-116,h*.09); // Hollywood Garden
    // Bottom 2 rows x 4 circular park-rules pictogram icons (19.jpg!)
    for(let row=0;row<2;row++){
      for(let col=0;col<4;col++){
        const ix=44+col*56,iy=h*.79+row*54;
        c.fillStyle="#2b3438";c.beginPath();c.arc(ix,iy,17,0,Math.PI*2);c.fill();
        c.strokeStyle="#f0eee8";c.lineWidth=2.5;
        c.beginPath();c.arc(ix,iy,9,0,Math.PI*2);c.stroke();
        if((row+col)%2===0){c.beginPath();c.moveTo(ix-10,iy-10);c.lineTo(ix+10,iy+10);c.stroke();}
      }
    }
  },256,512);

  // =========================================================================
  // 4. SEGMENTED ARCHED GLASS COURTYARD SKYLIGHT CANOPY (6 REBUILT BLENDER TRUSSES, Finding [3]!)
  // =========================================================================
  const N_ARCH=12;
  for(let i=0;i<N_ARCH;i++){
    const t0=-1+2*i/N_ARCH,t1=-1+2*(i+1)/N_ARCH;
    const x0=qXMid+t0*(qSpan/2),x1=qXMid+t1*(qSpan/2);
    const y0=Y_CANOPY+CANOPY_CAMBER*(1-t0*t0)+.18,y1=Y_CANOPY+CANOPY_CAMBER*(1-t1*t1)+.18;
    // Clearly visible segmented semi-translucent softly reflective glass deck (20.jpg, 43.jpg, 50.jpg!)
    face(roof,m.canopyGlass,[x0,y0,-3.6],[x1,y1,-3.6],[x1,y1,26.8],[x0,y0,26.8]);
    // Longitudinal aluminum glazing purlin along each panel seam (outer edges inset 0.09 m clear of Block A/B plaster walls!)
    const px0=i===0?x0+.09:x0;
    beam(roof,m.steel,[px0,y0-.04,-3.6],[px0,y0-.04,26.8],.065,.085);
    // Transverse aluminum skylight transom bars every 2.90 m (43.jpg & 50.jpg grid!)
    for(let tz=-3.6;tz<=26.85;tz+=2.90){
      beam(roof,m.steel,[x0,y0-.03,tz],[x1,y1-.03,tz],.045,.06);
    }
  }
  beam(roof,m.steel,[qXMid+qSpan/2-.09,Y_CANOPY+.14,-3.6],[qXMid+qSpan/2-.09,Y_CANOPY+.14,26.8],.065,.085);
  const trussGeo=window.pmqCourtyardTruss(T);
  for(const cz of canopyZs) emit(roof,m.steel,trussGeo,qXMid,Y_CANOPY,cz,1.006,1,1,0);

  // =========================================================================
  // 5. UNDERGROUND INTERPRETATION AREA PAVILION & EXCAVATED RUINS VIEWING TRENCH (Findings [5] & [18]!)
  // =========================================================================
  const kX=-13.60,kZ=4.60,kW=3.80,kH=2.78,kD=2.75;
  box(body,m.darkRecess,kX,Y_COURT+.05,kZ,kW-.50,.10,kD-.50);
  for(let s=0;s<6;s++) box(body,m.granite,kX-1.05+s*.36,Y_COURT+.10+s*.10,kZ,.32,.14,1.65);
  box(body,m.rubbleWall,kX+1.0,Y_COURT+.85,kZ,.45,1.45,1.80); // Illuminated heritage wall inside pavilion
  box(body,m.warmLamp,kX+.55,Y_COURT+2.42,kZ,1.70,.08,.95);
  // Reflective clear glass panels with slender stainless mullions & architectural frosted teal graphic band (11.jpg — occluded words omitted!)
  for(const sz of [-1,1]){
    box(body,m.qubeGlass,kX,Y_COURT+kH/2,kZ+sz*(kD/2-.04),kW-.14,kH-.18,.05);
    box(body,m.frostedGreen,kX,Y_COURT+2.16,kZ+sz*(kD/2-.01),kW-.24,.58,.03);
    for(const mx of [-1.0,0,1.0]) box(body,m.steel,kX+mx,Y_COURT+kH/2,kZ+sz*(kD/2-.03),.055,kH-.10,.065);
  }
  for(const sx of [-1,1]){
    box(body,m.qubeGlass,kX+sx*(kW/2-.04),Y_COURT+kH/2,kZ,.05,kH-.18,kD-.14);
    box(body,m.frostedGreen,kX+sx*(kW/2-.01),Y_COURT+2.16,kZ,.03,.58,kD-.24);
    box(body,m.steel,kX+sx*(kW/2-.03),Y_COURT+kH/2,kZ,.065,kH-.10,.055);
  }
  for(const sx of [-1,1]) for(const sz of [-1,1]) box(body,m.steel,kX+sx*(kW/2-.05),Y_COURT+kH/2,kZ+sz*(kD/2-.05),.095,kH,.095);
  for(const ky of [.06,kH-.05]){
    box(body,m.steel,kX,Y_COURT+ky,kZ+kD/2-.04,kW,.09,.09);
    box(body,m.steel,kX,Y_COURT+ky,kZ-kD/2+.04,kW,.09,.09);
    box(body,m.steel,kX+kW/2-.04,Y_COURT+ky,kZ,.09,.09,kD);
    box(body,m.steel,kX-kW/2+.04,Y_COURT+ky,kZ,.09,.09,kD);
  }
  // Sleek slim stainless-framed glass skylight roof (NOT bulky pure-white top slab per 11.jpg!)
  box(body,m.steel,kX,Y_COURT+kH+.04,kZ,kW+.10,.08,kD+.10);
  box(body,m.canopyGlass,kX,Y_COURT+kH+.09,kZ,kW-.18,.04,kD-.18);
  // Architectural deep-teal frosted graphic strip on east glass facade (clean graphic bars matching 11.jpg, zero occluded/unverified lettering!)
  signPlaque(body,kX+kW/2+.01,Y_COURT+2.16,kZ,2.40,.54,pi/2,(c,w,h)=>{
    c.fillStyle="rgba(26,78,74,0.86)";c.fillRect(0,0,w,h);
    c.fillStyle="rgba(244,242,234,0.82)";
    c.fillRect(26,24,w*.18,8);c.fillRect(26,46,w*.32,6);
    c.strokeStyle="rgba(244,242,234,0.45)";c.lineWidth=3;
    c.strokeRect(14,14,w-28,h-28);
  },384,96,{transparent:true,glow:.12,after:.72});

  // EXCAVATED 1.15 m DEEP LINEAR RUINS VIEWING TRENCH IN FRONT OF QUBE (-12.8..-0.4, -0.3..2.5 — 11.jpg, 26.jpg, 29.jpg, Finding [5]!)
  const trXMid=-6.6,trW=12.4,trZMid=1.10,trD=2.80,trDepth=1.15;
  // Pit dark concrete liner walls & gravel bed at bottom
  box(base,m.soil,trXMid,Y_COURT-trDepth,trZMid,trW,.10,trD);
  box(base,m.boardConc,trXMid,Y_COURT-trDepth/2,trZMid-trD/2+.08,trW,trDepth,.16);
  box(base,m.boardConc,trXMid,Y_COURT-trDepth/2,trZMid+trD/2-.08,trW,trDepth,.16);
  box(base,m.boardConc,trXMid-trW/2+.08,Y_COURT-trDepth/2,trZMid,.16,trDepth,trD);
  box(base,m.boardConc,trXMid+trW/2-.08,Y_COURT-trDepth/2,trZMid,.16,trDepth,trD);
  // Warmly-illuminated 1889 Central School rough granite foundation wall ruins running along pit floor!
  box(base,m.rubbleWall,trXMid,Y_COURT-trDepth+.42,trZMid-.24,trW-1.0,.76,.92);
  box(base,m.granite,trXMid-3.0,Y_COURT-trDepth+.56,trZMid+.54,2.4,.50,.72);
  box(base,m.granite,trXMid+2.8,Y_COURT-trDepth+.54,trZMid+.48,2.8,.46,.76);
  box(base,m.granite,trXMid,Y_COURT-trDepth+.60,trZMid-.22,trW-1.2,.14,.98);
  // Warm golden linear uplights along pit floor & rim washing the 1889 stone foundations clearly through the glass!
  for(const lz of [trZMid-trD/2+.22,trZMid+trD/2-.22]){
    box(base,m.warmLamp,trXMid,Y_COURT-.26,lz,trW-.8,.09,.09);
  }
  for(let k=0;k<6;k++) box(base,m.warmLamp,-11.6+k*2.0,Y_COURT-trDepth+.84,trZMid+.20,.55,.08,.35);
  // 7 Segmented flush walk-on reflective glass panels + brushed stainless perimeter frame & cross mullions
  const N_TR=7,panW=trW/N_TR;
  box(base,m.steel,trXMid,Y_COURT+.02,trZMid-trD/2,trW+.16,.05,.12);
  box(base,m.steel,trXMid,Y_COURT+.02,trZMid+trD/2,trW+.16,.05,.12);
  for(let k=0;k<N_TR;k++){
    const px=-12.8+(k+.5)*panW;
    box(base,m.trenchGlass,px,Y_COURT+.01,trZMid,panW-.08,.04,trD-.16);
    box(base,m.steel,-12.8+k*panW,Y_COURT+.02,trZMid,.08,.05,trD);
  }
  box(base,m.steel,-0.4,Y_COURT+.02,trZMid,.08,.05,trD);
  // Short stainless steel stanchion posts & twin horizontal tension rails around trench (11.jpg, 26.jpg, 29.jpg!)
  for(const sz of [-0.52,2.72]){
    for(let k=0;k<=6;k++) tube(base,m.steel,-12.8+k*(trW/6),Y_COURT+.46,sz,.032,.92,.032,8);
    beam(base,m.steel,[-12.8,Y_COURT+.86,sz],[-0.4,Y_COURT+.86,sz],.028,.028);
    beam(base,m.steel,[-12.8,Y_COURT+.50,sz],[-0.4,Y_COURT+.50,sz],.018,.018);
  }
  for(const sx of [-12.8,-0.4]){
    beam(base,m.steel,[sx,Y_COURT+.86,-0.52],[sx,Y_COURT+.86,2.72],.028,.028);
    beam(base,m.steel,[sx,Y_COURT+.50,-0.52],[sx,Y_COURT+.50,2.72],.018,.018);
  }

  // Courtyard perimeter bollard lights
  for(const bz of [-2.0,4.0,11.0,18.0,25.0,32.0]){
    for(const bx of [-17.45,0.02]){
      tube(base,m.darkMetal,bx,Y_COURT+.40,bz,.09,.80,.09,10);
      tube(base,m.warmLamp,bx,Y_COURT+.84,bz,.08,.12,.08,10);
    }
  }
  // EXPANDED Courtyard rough-stone circular heritage tree planter bed (radius 3.70 m — 42.jpg, 02.jpg, Finding [17]!)
  tube(base,m.rubbleWall,-12.6,Y_COURT+.26,30.8,3.70,.52,3.70,22);
  tube(base,m.granite,-12.6,Y_COURT+.54,30.8,3.78,.10,3.78,22);
  tube(base,m.soil,-12.6,Y_COURT+.50,30.8,3.44,.06,3.44,20);

  // =========================================================================
  // 6. FORMER CENTRAL JPC CLUBHOUSE (21.jpg, 22.jpg, 16.jpg — Finding [13]!)
  // =========================================================================
  const Y_JPC0=Y_GARDEN,JPC_H1=3.60,JPC_H2=3.60,Y_JPC_TOP=Y_JPC0+JPC_H1+JPC_H2;
  // Main 2-storey body recessed to x = 29.2 at ground floor along café bay to create genuine open colonnade depth!
  box(body,m.plaster,25.40,Y_JPC0+3.60,15.0,7.80,7.20,25.0);        // Core body x = 21.5..29.3
  box(body,m.plaster,30.15,Y_JPC0+3.60,5.60,1.70,7.20,6.20);        // NW shuttered flank bay x = 29.3..31.0
  box(body,m.plaster,30.15,Y_JPC0+3.60,24.40,1.70,7.20,6.20);       // SE shuttered flank bay x = 29.3..31.0
  box(body,m.plaster,24.00,Y_JPC0+3.60,30.4,4.20,7.20,6.2);         // SE stairwell wing
  box(roof,m.roofConc,26.25,Y_JPC_TOP+.05,15.0,9.10,.12,24.6);
  for(const sx of [-1,1]){
    box(roof,m.plaster,26.25+sx*4.60,Y_JPC_TOP+.28,15.0,.32,.56,25.1);
    box(roof,m.teal,26.25+sx*4.60,Y_JPC_TOP+.58,15.0,.38,.09,25.2);
  }
  for(const sz of [-1,1]){
    box(roof,m.plaster,26.25,Y_JPC_TOP+.28,15.0+sz*12.40,9.50,.56,.32);
    box(roof,m.teal,26.25,Y_JPC_TOP+.58,15.0+sz*12.40,9.58,.09,.38);
  }
  box(roof,m.roofConc,24.00,Y_JPC_TOP+.05,30.4,3.80,.12,5.8);
  box(roof,m.louvreBox,25.6,Y_JPC_TOP+.78,10.5,3.2,1.25,4.2);
  box(roof,m.galv,25.6,Y_JPC_TOP+.55,20.0,2.4,.85,3.2);

  // Iconic CHAMFERED CANTILEVERED 2-TIER WHITE ROOF EAVES & 1/F BALCONY SLAB with bold deep-teal trim + white ceiling beams (21.jpg!)
  const chamfBal=[[29.2,8.6],[33.9,8.6],[34.4,9.8],[34.4,20.0],[33.9,21.2],[29.2,21.2]];
  const chamfRoof=[[29.2,8.2],[34.2,8.2],[34.8,9.6],[34.8,20.2],[34.2,21.6],[29.2,21.6]];
  slab(body,m.plaster,chamfBal,Y_JPC0+JPC_H1-.34,.34);
  slab(body,m.plaster,chamfRoof,Y_JPC_TOP-.36,.36);
  // Dedicated downward-facing (-Y, FrontSide) bright shaded white plaster soffits under BOTH 1/F balcony & 2/F roof overhang (21.jpg — Fix #31, ZERO flicker!)
  {
    const yB=Y_JPC0+JPC_H1-.346,yR=Y_JPC_TOP-.366;
    quad(body,m.jpcSoffit,[29.25,yB,8.65],[33.85,yB,8.65],[33.85,yB,21.15],[29.25,yB,21.15]);
    quad(body,m.jpcSoffit,[33.85,yB,8.65],[34.35,yB,9.80],[34.35,yB,20.00],[33.85,yB,21.15]);
    quad(body,m.jpcSoffit,[29.25,yR,8.25],[34.15,yR,8.25],[34.15,yR,21.55],[29.25,yR,21.55]);
    quad(body,m.jpcSoffit,[34.15,yR,8.25],[34.75,yR,9.60],[34.75,yR,20.20],[34.15,yR,21.55]);
  }
  // Crisp near-black charcoal-green fascia band wrapping the chamfered balcony & top roof canopy edges (proud of plaster — ZERO flicker!)
  for(const [pts,y0,h] of [[chamfBal,Y_JPC0+JPC_H1-.34,.34],[chamfRoof,Y_JPC_TOP-.36,.36]]){
    for(let i=0;i<pts.length-1;i++){
      if(i===pts.length-1) continue;
      const e=kit.edge(pts[i],pts[i+1]);
      e.panel(body,m.teal,0,y0+h/2,.06,e.w+.10,h+.08,.10);
    }
  }
  // Exposed white transverse ceiling beams under BOTH cantilevered eaves & 1/F balcony + square colonnade columns (21.jpg!)
  for(const bz of [9.6,12.2,14.9,17.6,20.2]){
    box(body,m.jpcSoffit,31.6,Y_JPC0+JPC_H1-.46,bz,4.4,.22,.24);
    box(body,m.jpcSoffit,31.8,Y_JPC_TOP-.48,bz,4.8,.22,.24);
    box(body,m.plaster,31.35,Y_JPC0+JPC_H1/2,bz,.34,JPC_H1-.36,.34); // Crisp square white ground colonnade columns!
  }
  // Frameless glass balustrade following chamfered 1/F balcony edge
  for(let i=1;i<=3;i++){
    const e=kit.edge(chamfBal[i],chamfBal[i+1]);
    e.panel(body,m.clearRail,0,Y_JPC0+JPC_H1+.56,-.08,e.w-.04,1.12,.05);
    e.panel(body,m.steel,0,Y_JPC0+JPC_H1+1.12,-.08,e.w-.02,.04,.06);
  }
  // Warm dining interiors deeply RECESSED at x = 29.35 behind multi-pane deep-teal French doors (21.jpg!)
  const planeGeo=new T.PlaneGeometry(1,1);
  for(const [fy,fh,stIdx] of [[Y_JPC0+1.75,2.75,4],[Y_JPC0+JPC_H1+1.75,2.60,0]]){
    emit(body,m.studios[stIdx],planeGeo,29.36,fy,14.9,11.0,fh,1,pi/2);
    box(body,m.studioGlass,29.42,fy,14.9,.05,fh+.06,11.2);
    box(body,m.teal,29.46,fy+fh/2,14.9,.08,.10,11.2);
    box(body,m.teal,29.46,fy-fh/2+.05,14.9,.08,.10,11.2);
    for(const dy of [-.45,.45]) box(body,m.teal,29.46,fy+dy,14.9,.06,.045,11.1);
    for(let dz=-5.4;dz<=5.45;dz+=1.20) box(body,m.teal,29.46,fy,14.9+dz,.08,fh+.06,.07);
  }
  // Realistic stainless mushroom patio heaters (conical base, slender stem, glowing cage, wide saucer hood) + café tables (21.jpg!)
  for(const hz of [11.6,14.9,18.2]){
    for(const [hy,hx] of [[Y_JPC0,32.75],[Y_JPC0+JPC_H1,33.15]]){
      // Conical stainless LPG base cylinder
      const baseGeo=new T.CylinderGeometry(.14,.26,.78,12);
      emit(body,m.steel,baseGeo,hx,hy+.39,hz,1,1,1,0);
      tube(body,m.steel,hx,hy+1.35,hz,.04,1.18,.04,8);
      tube(body,m.warmLamp,hx,hy+1.98,hz,.11,.24,.11,10);
      const hoodGeo=new T.ConeGeometry(.44,.14,14);
      emit(body,m.steel,hoodGeo,hx,hy+2.18,hz,1,1,1,0);
      // Warm shaded wooden café table + 2 chairs inside colonnade
      box(body,m.birch,hx-1.25,hy+.74,hz+.75,.88,.05,.88);
      tube(body,m.darkMetal,hx-1.25,hy+.37,hz+.75,.04,.74,.04,8);
      box(body,m.darkMetal,hx-1.85,hy+.42,hz+.75,.38,.46,.38);
    }
  }
  // Near-black louvered shutters on NW (-Z) & NE (+X) flank bays (clear of plaster faces — ZERO flicker!)
  for(const wy of [Y_JPC0+1.75,Y_JPC0+JPC_H1+1.75]){
    box(body,m.teal,26.2,wy,2.39,3.45,2.05,.16);
    for(let k=-6;k<=6;k++) box(body,m.darkMetal,26.2,wy+k*.14,2.29,3.30,.04,.06);
    for(const sz of [5.6,24.4]){
      box(body,m.teal,31.11,wy,sz,.16,2.05,3.20);
      for(let k=-6;k<=6;k++) box(body,m.darkMetal,31.21,wy+k*.14,sz,.06,.04,3.05);
    }
  }
  // Note: 'CENTRAL JUNIOR POLICE CALL CLUBHOUSE' sign intentionally omitted (occluded in all available Commons photos!).

  // =========================================================================
  // 7. OPEN WALK-THROUGH DUSTY-PINK TERRACOTTA PORTAL + RED DISPLAY PANEL INSIDE (22.jpg 2015-10 & 32.jpg 2025-02 — Zarad0X Fix #4!)
  // =========================================================================
  const pY0=aberdeenY(35.0);
  // Sleek, light open walk-through terracotta portal frame (NOT a sealed solid pink cube!):
  // Left wall has an OPEN sunlit upper cutout window above the crimson-red PMQ exhibition panel so daylight & greenery shine straight through (22.jpg & 32.jpg!)
  box(base,m.terracotta,32.02,pY0+1.30,34.6,.70,2.60,3.45);            // Lower left cheek (supports street directory board & inner crimson display board)
  box(base,m.terracotta,32.02,pY0+3.55,35.84,.70,1.95,.96);            // Front-left corner pillar
  box(base,m.terracotta,32.02,pY0+3.55,33.26,.70,1.95,.80);            // Rear-left corner pillar (leaves wide 1.65 m x 1.65 m OPEN glazed window cutout!)
  box(base,m.wingGlass,32.10,pY0+3.45,34.55,.05,1.64,1.68);            // Real transparent see-through upper cutout glass (22.jpg & 32.jpg!)
  box(base,m.darkMetal,32.10,pY0+2.64,34.55,.12,.08,1.72);
  box(base,m.darkMetal,32.10,pY0+4.26,34.55,.12,.08,1.72);
  // Slim right corner pier (depth 1.62 m — NOT a giant 3.4 m solid pink slab!) + cantilevered roof slab with crisp bright white underside soffit
  box(base,m.terracotta,37.88,pY0+2.52,35.52,.68,5.04,1.62);
  box(base,m.terracotta,35.00,pY0+4.68,34.62,6.48,.74,3.58);
  box(base,m.plaster,35.00,pY0+4.28,34.62,5.16,.08,3.42);
  // Open walkable concrete entrance steps ascending smoothly straight through the open portal into sunlit Hollywood Garden (ZERO sealed back wall!)
  for(let s=0;s<5;s++){
    const sy=pY0+.12+s*(Math.max(.14,(Y_GARDEN-pY0)/5));
    box(base,m.granite,34.35,sy,35.9-s*.55,3.55,.22,.58);
  }
  // Low dusty-rose side stair cheek & grounded stainless handrail
  box(base,m.terracotta,36.12,pY0+.48,34.8,.22,.96,2.10);
  beam(base,m.steel,[32.92,pY0+1.02,36.0],[32.92,Y_GARDEN+1.02,33.4],.045,.045);
  for(const [pz,py] of [[35.9,pY0+.16],[34.7,(pY0+Y_GARDEN)/2+.10],[33.5,Y_GARDEN+.04]]){
    tube(base,m.steel,32.92,py+.48,pz,.035,.96,.035,8);
  }
  // Recessed architectural grey concrete portal lintel connecting left wall & right grey P/M door frame (32.jpg — grounded, clean, NO floating black bar!)
  box(base,m.boardConc,34.45,pY0+3.46,33.42,4.28,.24,.26);
  // Iconic recessed architectural grey P/M doorway on right edge of steps (clearly visible in 32.jpg through the open portal while keeping a generous 2.7 m walk-through left passage!)
  box(base,m.boardConc,35.88,pY0+1.68,33.40,1.48,3.36,.26);
  signPlaque(base,35.88,pY0+1.68,33.56,1.42,3.24,0,(c,w,h)=>{
    c.fillStyle="#787977";c.fillRect(0,0,w,h);
    c.fillStyle="#454746";c.fillRect(w*.50-3,0,6,h);
    c.strokeStyle="#4d4f4e";c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
    c.fillStyle="#d8d7d2";c.textAlign="center";c.textBaseline="middle";
    c.font="700 240px Georgia,serif";
    c.fillText("P",w*.50,h*.23);
    c.fillText("M",w*.50,h*.82);
  },256,512);
  // Iconic CRIMSON-RED PMQ DISPLAY BOARD INSIDE left walk-through wall (facing +X into open portal & clearly visible from 22.jpg — rich deep crimson red with refined modest info graphics!)
  signPlaque(base,32.42,pY0+1.52,34.55,3.15,2.05,pi/2,(c,w,h)=>{
    c.fillStyle="#9c1922";c.fillRect(0,0,w,h);
    c.strokeStyle="#6a1117";c.lineWidth=6;c.strokeRect(3,3,w-6,h-6);
    c.fillStyle="#f4f0e8";c.font="700 36px Georgia,serif";c.textAlign="left";
    c.fillText("PMQ",24,46);
    c.fillStyle="rgba(255,255,255,0.18)";c.fillRect(24,62,w-48,2);
    // Refined understated crimson-toned exhibition panels with subtle light photo cards matching 22.jpg (NO loud white calendar grid!)
    for(let col=0;col<4;col++){
      const bx=24+col*118;
      c.fillStyle="#86141c";c.fillRect(bx,78,104,h*.64);
      c.fillStyle="rgba(242,235,226,0.58)";c.fillRect(bx+10,90,col===0?52:84,col===0?56:44);
      c.fillStyle="rgba(255,244,236,0.28)";
      for(let row=0;row<4;row++) c.fillRect(bx+10,162+row*18,col===3&&row===3?46:78,5);
    }
    c.fillStyle="#b4242c";c.fillRect(24,h*.82,w-48,18);
  },512,320);
  // Verified PMQ Directory Board flush on portal street-facing left cheek ("PMQ / 元創方 / 鴨巴甸街 35 Aberdeen Street", 22.jpg & 32.jpg!)
  signPlaque(base,32.04,pY0+1.98,36.40,.84,1.95,0,(c,w,h)=>{
    c.fillStyle="#eae7e0";c.fillRect(0,0,w,h);
    c.fillStyle="#981b22";c.fillRect(w*.44,0,w*.56,h*.52);
    c.fillStyle="#1d2823";c.fillRect(w*.44,h*.52,w*.56,h*.48);
    c.fillStyle="#1f2528";c.font="700 54px Georgia,serif";c.textAlign="left";
    c.fillText("PMQ",16,78);
    c.font="700 38px 'Noto Sans TC',sans-serif";c.fillText("元創方",16,136);
    c.font="600 24px 'Noto Sans TC',sans-serif";c.fillText("鴨巴甸街",16,248);
    c.font="700 42px Arial,sans-serif";c.fillText("35",16,306);
    c.font="500 22px Arial,sans-serif";c.fillText("Aberdeen",16,348);
    c.fillText("Street",16,378);
    c.fillStyle="rgba(255,255,255,0.78)";
    for(let row=0;row<6;row++) c.fillRect(w*.49,48+row*32,w*.42,14);
    for(let row=0;row<5;row++) c.fillRect(w*.49,290+row*32,w*.42,14);
  },360,512);

  // =========================================================================
  // 8. 1889 NUMBERED RUBBLE WALL (1..12), TWO-FLIGHT GRAND GRANITE STAIRS & LIFT TOWER (Findings [6] & [8]!)
  // =========================================================================
  // Continuous weathered hand-brushed white 4x3 grid & compact sans-serif 1..12 numerals on rough 1889 granite rubble wall (15.jpg — Finding [6]!)
  signPlaque(base,20.51,Y_GARDEN+1.45,-16.8,5.60,2.55,pi/2,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    const rr=hk.rng(188912);
    function brushLine(x0,y0,x1,y1){
      // Continuous organic hand-brushed white paint stroke (no broken dash gaps!)
      for(let pass=0;pass<2;pass++){
        c.strokeStyle=pass===0?"rgba(232,230,222,0.78)":"rgba(244,242,235,0.45)";
        c.lineWidth=pass===0?8:4;
        c.lineCap="round";c.lineJoin="round";
        c.beginPath();
        const steps=32;
        for(let s=0;s<=steps;s++){
          const t=s/steps;
          const px=x0+(x1-x0)*t+(rr()-.5)*1.4,py=y0+(y1-y0)*t+(rr()-.5)*1.4;
          if(s===0) c.moveTo(px,py); else c.lineTo(px,py);
        }
        c.stroke();
      }
    }
    const padX=22,padY=18,gw=w-padX*2,gh=h-padY*2;
    for(let col=0;col<=4;col++) brushLine(padX+gw*col/4,padY,padX+gw*col/4,padY+gh);
    for(let row=0;row<=3;row++) brushLine(padX,padY+gh*row/3,padX+gw,padY+gh*row/3);
    c.fillStyle="rgba(236,234,226,0.90)";c.font="600 30px Arial,Helvetica,sans-serif";c.textAlign="center";c.textBaseline="middle";
    const nums=[[1,4,7,10],[2,5,8,11],[3,6,9,12]];
    for(let r=0;r<3;r++) for(let col=0;col<4;col++){
      c.fillText(String(nums[r][col]),padX+gw*(col+.5)/4,padY+gh*(r+.5)/3);
    }
  },640,300,{transparent:true});
  // Bench, dark grey monolith left of grid & black heritage lectern right of grid (15.jpg!)
  box(base,m.birch,21.05,Y_GARDEN+.46,-16.8,.45,.07,1.45);
  for(const dz of [-.55,.55]) box(base,m.birch,21.05,Y_GARDEN+.23,-16.8+dz,.38,.44,.07);
  box(base,m.concreteDark,21.05,Y_GARDEN+.96,-14.3,.14,1.88,.54);
  box(base,m.plaster,21.05,Y_GARDEN+.04,-14.3,.28,.08,.62);
  box(base,m.darkMetal,21.0,Y_GARDEN+.58,-20.2,.35,1.10,.72);
  box(base,m.plaster,21.2,Y_GARDEN+1.02,-12.6,.16,2.04,.68);
  box(base,m.teal,21.2,Y_GARDEN+1.68,-12.6,.24,.52,.60);

  // AUTHENTIC TWO-FLIGHT 1889 CENTRAL SCHOOL GRANITE STAIRCASE WITH MID-LANDING & SOLID TRIANGULAR RUBBLE WALL (16.jpg — Finding [8]!)
  // Lower flight: z = -14.2..-8.2 (11 steps, Y_GARDEN=1.40 -> Y_MID=3.05)
  // Flat mid-landing: z = -8.2..-5.8 (Y_MID=3.05)
  // Upper flight: z = -5.8..-0.2 (11 steps, Y_MID=3.05 -> Y_COURT=4.70)
  const Y_MID=(Y_GARDEN+Y_COURT)/2;
  for(let i=0;i<11;i++){
    const t=(i+.5)/11,sz=-14.2+6.0*t,sy=Y_GARDEN+(Y_MID-Y_GARDEN)*t;
    box(base,m.granite,22.15,(Y_GARDEN+sy)/2,sz,3.25,sy-Y_GARDEN,.58);
  }
  // Solid flat mid-landing deck + solid granite rubble base beneath it
  box(base,m.granite,22.15,Y_MID-.12,-7.0,3.30,.24,2.46);
  box(base,m.rubbleWall,22.15,(Y_GARDEN+Y_MID-.24)/2,-7.0,3.26,Y_MID-Y_GARDEN-.24,2.42);
  for(let i=0;i<11;i++){
    const t=(i+.5)/11,sz=-5.8+5.6*t,sy=Y_MID+(Y_COURT-Y_MID)*t;
    box(base,m.granite,22.15,(Y_GARDEN+sy)/2,sz,3.25,sy-Y_GARDEN,.54);
  }
  // Top landing slab connecting to courtyard at z = -0.2..2.2
  box(base,m.granite,22.15,Y_COURT-.16,1.0,3.35,.32,2.5);
  // SOLID triangular/stepped 1889 granite rubble retaining cheek wall supporting BOTH flights & landings on +X side (16.jpg!)
  quad(base,m.rubbleWall,[23.82,Y_GARDEN,-8.2],[23.82,Y_GARDEN,-14.2],[23.82,Y_GARDEN+.28,-14.2],[23.82,Y_MID+.18,-8.2]);
  quad(base,m.rubbleWall,[23.82,Y_GARDEN,-5.8],[23.82,Y_GARDEN,-8.2],[23.82,Y_MID+.18,-8.2],[23.82,Y_MID+.18,-5.8]);
  quad(base,m.rubbleWall,[23.82,Y_GARDEN,-0.2],[23.82,Y_GARDEN,-5.8],[23.82,Y_MID+.18,-5.8],[23.82,Y_COURT+.18,-0.2]);
  quad(base,m.rubbleWall,[23.82,Y_GARDEN,2.2],[23.82,Y_GARDEN,-0.2],[23.82,Y_COURT+.18,-0.2],[23.82,Y_COURT+.18,2.2]);
  // Dressed granite stringer coping capping the rubble wall on BOTH flights & mid-landing (16.jpg!)
  beam(base,m.granite,[23.76,Y_GARDEN+.30,-14.2],[23.76,Y_MID+.18,-8.2],.36,.42);
  box(base,m.granite,23.76,Y_MID+.18,-7.0,.38,.36,2.45);
  beam(base,m.granite,[23.76,Y_MID+.18,-5.8],[23.76,Y_COURT+.18,-0.2],.36,.42);
  box(base,m.granite,23.76,Y_COURT+.18,1.0,.38,.36,2.45);
  // Outer DEEP-TEAL TWIN-TUBE METAL HANDRAILS + vertical posts following lower flight, mid-landing & upper flight (16.jpg!)
  for(const [p0,p1] of [
    [[23.76,Y_GARDEN+.34,-14.2],[23.76,Y_MID+.24,-8.2]],
    [[23.76,Y_MID+.24,-8.2],[23.76,Y_MID+.24,-5.8]],
    [[23.76,Y_MID+.24,-5.8],[23.76,Y_COURT+.24,-0.2]],
    [[23.76,Y_COURT+.24,-0.2],[23.76,Y_COURT+.24,2.2]]
  ]){
    for(const dy of [.96,.64,.34]){
      beam(base,m.teal,[p0[0],p0[1]+dy,p0[2]],[p1[0],p1[1]+dy,p1[2]],dy>.8?.06:.035,dy>.8?.06:.035);
    }
    for(let k=0;k<=3;k++){
      const t=k/3,px=p0[0],py=p0[1]+(p1[1]-p0[1])*t,pz=p0[2]+(p1[2]-p0[2])*t;
      box(base,m.teal,px,py+.48,pz,.05,.98,.05);
    }
  }
  // Wall-mounted brushed stainless handrail along inner rubble wall (x = 20.65, 16.jpg!)
  beam(base,m.steel,[20.65,Y_GARDEN+1.02,-14.2],[20.65,Y_MID+.96,-8.2],.045,.045);
  beam(base,m.steel,[20.65,Y_MID+.96,-8.2],[20.65,Y_MID+.96,-5.8],.045,.045);
  beam(base,m.steel,[20.65,Y_MID+.96,-5.8],[20.65,Y_COURT+.96,-0.2],.045,.045);
  // 5 Cylindrical warm-capped stair bollards along steps
  for(const [bz,by] of [[-13.0,Y_GARDEN+.32],[-10.2,Y_GARDEN+1.10],[-7.0,Y_MID],[-3.6,Y_MID+.68],[-1.0,Y_COURT-.18]]){
    tube(base,m.darkMetal,23.38,by+.42,bz,.10,.84,.10,10);
    tube(base,m.warmLamp,23.38,by+.88,bz,.09,.14,.09,10);
  }
  // Clean upper concrete bridge canopy & diagonal glass-balustrade outdoor staircase to Hollywood 1/F (16.jpg!)
  box(body,m.plaster,20.8,Y_COURT+3.25,1.2,7.2,.44,3.4);
  box(body,m.boardConc,18.2,Y_COURT+1.65,1.2,.40,3.2,.40);
  box(body,m.boardConc,23.4,Y_COURT+1.65,1.2,.40,3.2,.40);
  beam(body,m.plaster,[18.6,Y_COURT+.30,-1.2],[18.6,Y_COURT+3.80,-11.5],1.85,.35);
  beam(body,m.frostedGreen,[19.55,Y_COURT+1.20,-1.2],[19.55,Y_COURT+4.70,-11.5],.06,1.25);
  beam(body,m.steel,[19.55,Y_COURT+1.82,-1.2],[19.55,Y_COURT+5.32,-11.5],.06,.06);

  // Standalone Glazed Lift Tower (x = 22.8, z = -22.9) + Elevated Pedestrian Bridges
  const ltX=22.80,ltZ=-22.90,ltH=12.40,ltW=3.35,ltD=3.30;
  box(body,m.concreteDark,ltX,Y_GARDEN+ltH/2,ltZ,1.55,ltH-.8,1.45);
  box(body,m.warmLamp,ltX,Y_GARDEN+5.80,ltZ,1.62,1.60,1.52);
  box(body,m.qubeGlass,ltX,Y_GARDEN+ltH/2,ltZ+ltD/2-.04,ltW-.18,ltH-.30,.07);
  box(body,m.qubeGlass,ltX,Y_GARDEN+ltH/2,ltZ-ltD/2+.04,ltW-.18,ltH-.30,.07);
  box(body,m.qubeGlass,ltX+ltW/2-.04,Y_GARDEN+ltH/2,ltZ,.07,ltH-.30,ltD-.18);
  box(body,m.qubeGlass,ltX-ltW/2+.04,Y_GARDEN+ltH/2,ltZ,.07,ltH-.30,ltD-.18);
  for(const sx of [-1,1]) for(const sz of [-1,1]) box(body,m.steel,ltX+sx*(ltW/2-.07),Y_GARDEN+ltH/2,ltZ+sz*(ltD/2-.07),.14,ltH,.14);
  for(let ly=0.2;ly<=ltH;ly+=3.10){
    box(body,m.steel,ltX,Y_GARDEN+ly,ltZ+ltD/2-.05,ltW,.12,.12);
    box(body,m.steel,ltX,Y_GARDEN+ly,ltZ-ltD/2+.05,ltW,.12,.12);
    box(body,m.steel,ltX+ltW/2-.05,Y_GARDEN+ly,ltZ,.12,.12,ltD);
    box(body,m.steel,ltX-ltW/2+.05,Y_GARDEN+ly,ltZ,.12,.12,ltD);
  }
  box(body,m.plaster,ltX,Y_GARDEN+ltH+.20,ltZ,ltW+.18,.40,ltD+.18);
  for(const by of [Y_COURT+3.80,Y_COURT+7.00]){
    box(body,m.plaster,18.65,by-.18,-22.70,5.20,.36,2.20);
    box(body,m.clearRail,18.65,by+.62,-21.62,5.00,1.20,.06);
    box(body,m.clearRail,18.65,by+.62,-23.78,5.00,1.20,.06);
  }
};
