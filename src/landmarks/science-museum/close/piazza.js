// Hong Kong Science Museum, close-tier plazas & streets — Round 2 overhaul:
// - Flat shared Upper Piazza connecting cleanly toward HK Museum of History (NO NW 3-tier brick wall!)
// - Three distinct low-reflectance fine-tile paving zones (Upper Piazza, Lower Piazza, SW Forecourt)
// - Rebuilt covered outdoor escalator (curved silver-white aluminum barrel canopy, dark soffit + warm
//   downlights, real inclined steps & glass balustrades + 4 stepped pink-tiled planter tiers, 15.jpg)
// - Lowered brushed-stainless Forecourt circular sign ring with 4 chamfered dividing posts & crisp
//   aspect-corrected bilingual lettering (NO truncation, NO squashing, calligraphic History Museum title!)
// - SW Forecourt dual yellow automatic barriers, driveway arrows, traffic cones & dark-green guardhouse
// - Open Granville Road drop-off apron (NO blocking planters/guardrails/trees) + NE classical 6-vase
//   balustrade with dinosaur plaques (NO tubular roadside guardrails!)
// - Continuous dark-grey-fascia Lower Piazza covered pedestrian walkway & low red-brick planters
window.scienceMuseumPiazza=L=>{
  const {T,hk,m,pi,TAU,Y1,atlas,box,cyl,rod,addMesh,piazza,ground,nightGroup,drawMuseumLogo}=L;

  // =========================================================================
  // 1. UPPER PIAZZA DECK (Y = 5.50 m) DROPPING SMOOTHLY TO STREET LEVEL (Y = 0) & FADING OUT!
  //    ZERO floating slab edge, ZERO black podium cliff wall, ZERO visible underside!
  // =========================================================================
  // Flush top surface of flat Upper Piazza (x = -26.5..24.42, z = 20.1..52.88, y = Y1)
  // Stops cleanly at x = 24.42 right where Step 0 of the Grand Staircase begins (ZERO overlap on top treads!)
  {
    const flatDeck=new T.Mesh(new T.PlaneGeometry(50.92,32.78,1,1).rotateX(-pi/2),m.upperPave);
    flatDeck.position.set(-1.04,Y1,36.49);
    flatDeck.receiveShadow=true;
    piazza.add(flatDeck);
    // Fully enclosed structural foundation strictly underneath flat Upper Piazza (z = 20.2..36.0, invisible externally!)
    // Keeps standing-height 318° rays grounded ON the flat Upper Piazza (y=7.1 m) instead of ducking under the deck!
    box(piazza,m.podiumShadow,-0.5,Y1/2-.06,28.1,48.0,Y1-.12,15.8);
    // Crisp granite coping rim strictly along NE edge above the NE colonnade (z = 20.1..52.88)
    box(piazza,m.graniteCurb,-26.55,Y1+.08,36.49,.32,.18,32.78);
  }
  // Seamless continuous NW sloped ground mesh starting STRICTLY AT the outer face of the left brick cheek wall (z0 = 52.88 -> z1 = 60.8)
  // Follows the exact stepped outer staircase profile along x = 24.4..45.6 strictly outside z = 52.88 -> ZERO stair/cheek clipping!
  {
    const xs=[-26.5,-20,-12,-4,4,12,20,24.4,27.2,30.0,32.0,34.8,37.6,39.6,42.4,45.2,46.4];
    const z0=52.88,z1=60.8,nz=14;
    const stairH=x=>{
      if(x<=24.4)return Y1;
      if(x<=30.0)return 5.50-(x-24.4)/5.6*(5.50-3.68);
      if(x<=32.0)return 3.68;
      if(x<=37.6)return 3.68-(x-32.0)/5.6*(3.68-1.84);
      if(x<=39.6)return 1.84;
      if(x<=45.2)return 1.84-(x-39.6)/5.6*1.84;
      return 0;
    };
    const pos=[],idx=[];
    for(let iz=0;iz<=nz;iz++){
      const tz=iz/nz,z=z0+(z1-z0)*tz;
      const drop=0.5+0.5*Math.cos(pi*tz); // smooth cosine S-curve 1 -> 0
      for(let ix=0;ix<xs.length;ix++){
        const x=xs[ix],y=stairH(x)*drop;
        pos.push(x,y,z);
      }
    }
    const stride=xs.length;
    for(let iz=0;iz<nz;iz++)for(let ix=0;ix<stride-1;ix++){
      const a=iz*stride+ix,b=a+1,c=a+stride,d=c+1;
      idx.push(a,c,b,b,c,d);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setIndex(idx);g.computeVertexNormals();
    const slopeMesh=new T.Mesh(g,m.upperPaveSlope);
    slopeMesh.name="studio_only_road_extension";
    slopeMesh.receiveShadow=true;
    piazza.add(slopeMesh);

    // Clean flush NE tapered side cheek along x = -26.5 closing the NE end of the slope down to y = 0.00
    const cheek=new T.Shape();
    cheek.moveTo(z0,0);cheek.lineTo(z1,0);
    for(let iz=nz;iz>=0;iz--){
      const tz=iz/nz;
      cheek.lineTo(z0+(z1-z0)*tz,Y1*(0.5+0.5*Math.cos(pi*tz)));
    }
    cheek.closePath();
    const cheekGeo=new T.ShapeGeometry(cheek);
    cheekGeo.rotateY(-pi/2);
    const cheekMesh=new T.Mesh(cheekGeo,m.gfConcrete);
    cheekMesh.position.set(-26.5,0,0);
    cheekMesh.name="studio_only_road_extension";
    piazza.add(cheekMesh);

    // Flat street-level outward fade skirt (y = 0.005 m, z = 60.65..66.2/68.4) seamlessly matching slope foot colour!
    const fZ1=atlas?66.2:68.6,fZ0=60.65,fX0=atlas?-35.8:-38.5,fX1=atlas?47.8:50.8;
    const fadeSkirt=new T.Mesh(new T.PlaneGeometry(fX1-fX0,fZ1-fZ0,1,1).rotateX(-pi/2),m.upperPaveFade);
    fadeSkirt.position.set((fX0+fX1)/2,0.005,(fZ0+fZ1)/2);
    fadeSkirt.name="studio_only_road_extension";
    fadeSkirt.renderOrder=-.12;
    piazza.add(fadeSkirt);
  }

  // ---- NE Edge of Upper Piazza (x = -26.5): Clean G/F service colonnade + exterior stair to street ----
  box(piazza,m.gfConcrete,-24.75,Y1/2,36.55,3.55,Y1-.08,32.9);
  for(let cz=24.0;cz<=50.0;cz+=5.2)box(piazza,m.frameBlue,-26.35,Y1/2,cz,.52,Y1,.52);
  // Corner closure pier cleanly sealing NE colonnade wall into the NW sloped cheek at z = 52.85 (ZERO standing crack!)
  box(piazza,m.frameBlue,-26.35,Y1/2,52.82,.54,Y1,.54);
  for(const sz of [31.8,37.0,42.2]){
    box(piazza,m.windowGlass,-26.36,2.25,sz,.12,3.1,3.2);
    box(piazza,m.darkFrame,-26.44,2.25,sz,.06,3.1,.08);
  }
  // Low stainless safety rail strictly along the NE side drop-off (x = -26.52, NOT along shared NW plaza!)
  rod(piazza,m.brushedSteel,[-26.52,Y1+1.02,24.6],[-26.52,Y1+1.02,52.2],.036,6);
  rod(piazza,m.brushedSteel,[-26.52,Y1+.54,24.6],[-26.52,Y1+.54,52.2],.024,6);
  for(let rz=25.0;rz<=52.0;rz+=2.7)box(piazza,m.brushedSteel,-26.52,Y1+.52,rz,.042,1.02,.042);

  // Exterior pedestrian staircase connecting Upper Piazza (Y=5.5) down to NE ground apron (Y=0.0)
  {
    const zStair=22.8,wStair=3.2;
    const neFlights=[
      {x0:-26.5,x1:-31.5,y0:5.50,y1:2.75,steps:15},
      {x0:-33.3,x1:-38.3,y0:2.75,y1:0.00,steps:15},
    ];
    box(piazza,m.graniteStep,-32.4,2.75/2,zStair,1.9,2.75,wStair);
    for(const fl of neFlights){
      const dx=(fl.x1-fl.x0)/fl.steps,dy=(fl.y0-fl.y1)/fl.steps;
      for(let i=0;i<fl.steps;i++){
        const sx=fl.x0+(i+.5)*dx,sy=fl.y0-(i+.5)*dy;
        box(piazza,m.graniteStep,sx,sy/2,zStair,Math.abs(dx)+.04,sy,wStair);
      }
    }
    for(const rz of [zStair-wStair/2+.12,zStair+wStair/2-.12]){
      rod(piazza,m.brushedSteel,[-26.5,Y1+.95,rz],[-38.3,.95,rz],.035,6);
      for(let k=0;k<=4;k++){
        const rx=-26.5-k*2.95,ry=Y1*(1-k/4);
        box(piazza,m.brushedSteel,rx,ry+.48,rz,.04,.96,.04);
      }
    }
  }
  // Low street-level planter strip neatly edging the NE podium foot (x = -27.4, stops cleanly at z = 52.2)
  box(piazza,m.piazzaBrick,-27.4,.35,39.2,1.15,.70,25.4);
  box(piazza,m.soil,-27.4,.71,39.2,.92,.06,25.0);

  // ---- Signature Circular Raised Terracotta-Tiled Planter Mound in Upper Piazza (08.jpg!) ----
  const PL_X=-11.5,PL_Z=42.6;
  cyl(piazza,m.piazzaBrick,PL_X,Y1+.56,PL_Z,7.75,1.12,6.75,44);
  cyl(piazza,m.graniteStep,PL_X,Y1+1.14,PL_Z,6.82,.08,6.72,44);
  cyl(piazza,m.soil,PL_X,Y1+1.18,PL_Z,6.62,.18,6.15,36);
  for(let i=0;i<8;i++){
    const a=i*TAU/8+0.3;
    const bx=PL_X+Math.cos(a)*6.45,bz=PL_Z+Math.sin(a)*6.45;
    cyl(piazza,m.darkFrame,bx,Y1+1.62,bz,.11,.90,undefined,8);
    cyl(nightGroup,m.nightGlow,bx,Y1+1.96,bz,.115,.16,undefined,8);
  }

  // ---- REBUILT COVERED OUTDOOR ESCALATOR + 4 STEPPED PINK-TILED PLANTERS (15.jpg, 11.jpg!) ----
  {
    const escX0=44.6,escY0=0.35,escX1=25.1,escY1=Y1;
    const escDX=escX0-escX1,escDY=escY1-escY0;
    const escLen=Math.hypot(escDX,escDY),escAng=Math.atan2(escDY,escDX);
    const escCX=(escX0+escX1)/2,escCY=(escY0+escY1)/2;
    const escY=x=>escY0+(escX0-x)*(escDY/escDX);
    // 1) Solid pink-tiled inclined structural wall supporting escalator cleanly BELOW the steps (15.jpg right!)
    const escWallShape=new T.Shape();
    escWallShape.moveTo(24.6,0);escWallShape.lineTo(44.8,0);escWallShape.lineTo(44.8,0.32);
    escWallShape.lineTo(25.1,Y1-.04);escWallShape.lineTo(24.6,Y1-.04);escWallShape.closePath();
    addMesh(piazza,new T.ExtrudeGeometry(escWallShape,{depth:2.85,bevelEnabled:false}),m.pinkCurved,0,0,20.25);
    // 2) Inclined escalator truss bed + 28 prominent visible metallic escalator steps & glass balustrades (15.jpg!)
    box(piazza,m.darkFrame,escCX,escCY+.08,21.68,escLen,.28,2.15,[0,0,-escAng]);
    const nSteps=28;
    for(let i=0;i<nSteps;i++){
      const t=(i+.5)/nSteps;
      const sx=44.1-t*18.6,sy=escY(sx)+.24;
      box(piazza,m.brushedSteel,sx,sy+.09,21.68,.58,.10,1.72);
      box(piazza,m.darkFrame,sx+.27,sy+.02,21.68,.06,.22,1.70);
    }
    // Clear glass escalator balustrades + dark moving rubber handrails + brushed steel deck skirting (15.jpg!)
    for(const ez of [20.78,22.58]){
      box(piazza,m.brushedSteel,escCX,escCY+.32,ez,escLen,.24,.14,[0,0,-escAng]);
      box(piazza,m.stairGlass,escCX,escCY+.88,ez,escLen,.88,.05,[0,0,-escAng]);
      box(piazza,m.darkFrame,escCX,escCY+1.36,ez,escLen+.3,.10,.12,[0,0,-escAng]);
    }
    // 3) BRUSHED SATIN SILVER-GREY ALUMINUM BARREL CANOPY + DARK RECESSED SOFFIT + GLOWING DOWNLIGHTS (15.jpg!)
    const archW=1.84,archH=0.72,archT=0.16,archSegs=16;
    const roofProfile=new T.Shape();
    for(let i=0;i<=archSegs;i++){
      const a=pi*(1-i/archSegs);
      const px=archW*Math.cos(a),py=archH*Math.sin(a);
      if(i===0)roofProfile.moveTo(px,py);else roofProfile.lineTo(px,py);
    }
    for(let i=archSegs;i>=0;i--){
      const a=pi*(1-i/archSegs);
      roofProfile.lineTo((archW-archT)*Math.cos(a),Math.max(0,(archH-archT)*Math.sin(a)));
    }
    roofProfile.closePath();
    const barrelLen=escLen+2.2;
    const barrelGeo=new T.ExtrudeGeometry(roofProfile,{depth:barrelLen,bevelEnabled:false});
    barrelGeo.translate(0,0,-barrelLen/2);
    barrelGeo.rotateY(pi/2);
    const barrelMesh=new T.Mesh(barrelGeo,m.brushedAlum);
    barrelMesh.position.set(escCX,escCY+3.22,21.68);
    barrelMesh.rotation.z=-escAng;
    piazza.add(barrelMesh);
    // Dark recessed soffit underside panel + 16 warm glowing recessed downlights cleanly proud below soffit (15.jpg!)
    box(piazza,m.darkFrame,escCX,escCY+3.16,21.68,barrelLen-.15,.14,3.44,[0,0,-escAng]);
    for(let k=0;k<8;k++){
      const t=(k+.45)/8;
      const lx=44.2-t*19.0,ly=escY(lx)+3.04;
      for(const lz of [20.46,22.94]){
        cyl(piazza,m.darkFrame,lx,ly+.03,lz,.19,.05,undefined,10);
        cyl(piazza,m.warmLamp,lx,ly-.01,lz,.15,.06,undefined,10);
      }
    }
    // Brushed aluminum canopy support posts flanking the escalator balustrades
    for(let k=0;k<=4;k++){
      const px=25.4+k*4.6,py=escY(px);
      for(const pz of [20.38,23.00]){
        box(piazza,m.brushedAlum,px,py+1.62,pz,.14,3.10,.14);
      }
    }
    // 4) FOUR STEPPED PINK-TILED PLANTER TIERS + UPPER LANDING PLANTER TERRACE (closes site hole at x=30.7, z=24.1 & matches 15.jpg!)
    // Helper: 4 perimeter coping bars framing recessed soil cleanly (ZERO soil/curb Z-fighting!)
    const rimCurb=(cx,yTop,cz,w,d,t=.14,h=.08)=>{
      box(piazza,m.graniteCurb,cx,yTop-h/2,cz-d/2+t/2,w,h,t);
      box(piazza,m.graniteCurb,cx,yTop-h/2,cz+d/2-t/2,w,h,t);
      box(piazza,m.graniteCurb,cx-w/2+t/2,yTop-h/2,cz,t,h,d-t*2);
      box(piazza,m.graniteCurb,cx+w/2-t/2,yTop-h/2,cz,t,h,d-t*2);
    };
    // Tall pink-tiled upper planter terrace closing x = 24.5..32.5, z = 23.02..24.68 (seen carrying top palms/ferns in 15.jpg!)
    box(piazza,m.pinkCurved,28.5,2.62,23.85,8.0,5.24,1.66);
    rimCurb(28.5,5.32,23.85,8.06,1.72,.14,.08);
    box(piazza,m.soil,28.5,5.24,23.85,7.72,.08,1.38);
    for(let s=0;s<4;s++){
      const sx=33.6+s*2.65,sh=3.05-s*.62;
      box(piazza,m.pinkCurved,sx,sh/2,23.85,2.62,sh,1.64);
      rimCurb(sx,sh+.08,23.85,2.68,1.70,.14,.08);
      box(piazza,m.soil,sx,sh+.01,23.85,2.34,.08,1.36);
    }
  }

  // =========================================================================
  // 2. LONG GRAND TERRACED PIAZZA STAIRS, STEPPED ORANGE-RED BRICK CURBS & 2 BLENDER SCULPTURES (11.jpg, 01.jpg!)
  // =========================================================================
  function buildGrandStaircase(zCenter,width){
    const flights=[
      {x0:24.4,x1:30.0,y0:5.50,y1:3.68,steps:12},
      {x0:32.0,x1:37.6,y0:3.68,y1:1.84,steps:12},
      {x0:39.6,x1:45.2,y0:1.84,y1:0.00,steps:12},
    ];
    box(piazza,m.graniteStep,24.46,5.48/2,zCenter,.08,5.48,width);
    box(piazza,m.graniteStep,31.0,3.68/2,zCenter,2.05,3.68,width);
    box(piazza,m.graniteStep,38.6,1.84/2,zCenter,2.05,1.84,width);
    for(const fl of flights){
      const dx=(fl.x1-fl.x0)/fl.steps,dy=(fl.y0-fl.y1)/fl.steps;
      for(let i=0;i<fl.steps;i++){
        const x=fl.x0+(i+.5)*dx,yTop=fl.y0-(i+.5)*dy;
        box(piazza,m.graniteStep,x,yTop/2,zCenter,dx+.04,yTop,width);
      }
    }
    const railOffsets=[-width/2+.22,-width/6,width/6,width/2-.22];
    for(const rz of railOffsets){
      rod(piazza,m.brushedSteel,[24.6,5.5+1.0,zCenter+rz],[45.2,1.0,zCenter+rz],.038,6);
      for(let rx=24.8;rx<=45.0;rx+=3.3){
        const ry=5.5*(1-(rx-24.4)/20.8);
        box(piazza,m.brushedSteel,rx,ry+.5,zCenter+rz,.042,1.0,.042);
      }
    }
  }
  buildGrandStaircase(28.0,6.8);
  buildGrandStaircase(48.6,7.4);

  // Long landscaped slope (21.2 m long!) cleanly tucked INSIDE both stepped orange-red brick retaining walls
  const slopeShape=new T.Shape();
  slopeShape.moveTo(23.8,0);slopeShape.lineTo(45.5,0);slopeShape.lineTo(45.5,0.34);
  slopeShape.lineTo(39.6,1.74);slopeShape.lineTo(32.0,3.56);
  slopeShape.lineTo(24.4,5.32);slopeShape.lineTo(23.8,5.32);slopeShape.closePath();
  addMesh(piazza,new T.ExtrudeGeometry(slopeShape,{depth:11.4,bevelEnabled:false}),m.grass,0,0,32.40);

  // Bold wide MUTED REDDISH-BROWN tiled stepped brick curbs with INWARD-SLOPING TOP COPING (11.jpg, 25.jpg!)
  // Stepping down flight-by-flight & landing-by-landing alongside EVERY staircase flight!
  {
    const prof=[[23.4,6.18],[24.4,6.18],[30.0,4.38],[32.0,4.38],[37.6,2.54],[39.6,2.54],[45.2,0.88],[46.5,0.88]];
    const pushQ=(pos,idx,a,b,c,d)=>{const i0=pos.length/3;pos.push(...a,...b,...c,...d);idx.push(i0,i0+1,i0+2,i0,i0+2,i0+3);};
    for(const [zOut,zIn,isSouth] of [[31.11,32.39,true],[45.09,43.81,false]]){
      const pos=[],idx=[];
      const yInAt=y=>Math.max(.32,y-.44);
      for(let i=0;i<prof.length-1;i++){
        const [x0,yo0]=prof[i],[x1,yo1]=prof[i+1],yi0=yInAt(yo0),yi1=yInAt(yo1);
        if(isSouth){
          // Inward-sloping top face (high stair side zOut -> slopes down 0.44 m toward garden zIn!)
          pushQ(pos,idx,[x0,yo0,zOut],[x0,yi0,zIn],[x1,yi1,zIn],[x1,yo1,zOut]);
          // Outer stair-side vertical face (-Z) & inner garden-side vertical face (+Z)
          pushQ(pos,idx,[x0,0,zOut],[x0,yo0,zOut],[x1,yo1,zOut],[x1,0,zOut]);
          pushQ(pos,idx,[x0,0,zIn],[x1,0,zIn],[x1,yi1,zIn],[x0,yi0,zIn]);
        }else{
          // Inward-sloping top face (high stair side zOut -> slopes down 0.44 m toward garden zIn!)
          pushQ(pos,idx,[x0,yi0,zIn],[x0,yo0,zOut],[x1,yo1,zOut],[x1,yi1,zIn]);
          // Outer stair-side vertical face (+Z) & inner garden-side vertical face (-Z)
          pushQ(pos,idx,[x0,0,zOut],[x1,0,zOut],[x1,yo1,zOut],[x0,yo0,zOut]);
          pushQ(pos,idx,[x0,0,zIn],[x0,yi0,zIn],[x1,yi1,zIn],[x1,0,zIn]);
        }
      }
      // End caps at top (x=23.4) & bottom (x=46.5)
      const [xa,ya]=prof[0],[xb,yb]=prof[prof.length-1];
      if(isSouth){
        pushQ(pos,idx,[xa,0,zIn],[xa,yInAt(ya),zIn],[xa,ya,zOut],[xa,0,zOut]);
        pushQ(pos,idx,[xb,0,zOut],[xb,yb,zOut],[xb,yInAt(yb),zIn],[xb,0,zIn]);
      }else{
        pushQ(pos,idx,[xa,0,zOut],[xa,ya,zOut],[xa,yInAt(ya),zIn],[xa,0,zIn]);
        pushQ(pos,idx,[xb,0,zIn],[xb,yInAt(yb),zIn],[xb,yb,zOut],[xb,0,zOut]);
      }
      const cg=new T.BufferGeometry();
      cg.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      cg.setIndex(idx);cg.computeVertexNormals();
      const cm=new T.Mesh(cg,m.piazzaBrick);cm.castShadow=cm.receiveShadow=true;
      piazza.add(cm);
    }
    // Bottom wrap curb at x = 45.35..46.55 also sloping inward toward the planted slope (25.jpg foreground!)
    const bPos=[],bIdx=[];
    pushQ(bPos,bIdx,[45.35,.48,31.11],[45.35,.48,45.09],[46.55,.88,45.09],[46.55,.88,31.11]);
    pushQ(bPos,bIdx,[46.55,0,31.11],[46.55,.88,31.11],[46.55,.88,45.09],[46.55,0,45.09]);
    pushQ(bPos,bIdx,[45.35,0,45.09],[45.35,.48,45.09],[45.35,.48,31.11],[45.35,0,31.11]);
    const bg=new T.BufferGeometry();
    bg.setAttribute("position",new T.Float32BufferAttribute(bPos,3));
    bg.setIndex(bIdx);bg.computeVertexNormals();
    const bm=new T.Mesh(bg,m.piazzaBrick);bm.castShadow=bm.receiveShadow=true;
    piazza.add(bm);

    // Clean stepped brick LEFT cheek wall framing the North Grand Staircase (z = 52.26..52.88, x = 23.8..45.8!)
    // Separates every stair tread & handrail cleanly from the NW transition slope (ZERO diagonal slope clipping!)
    const nPos=[],nIdx=[];
    const zNIn=52.26,zNOut=52.88;
    const nProf=[[23.8,6.18],[24.4,6.18],[30.0,4.38],[32.0,4.38],[37.6,2.54],[39.6,2.54],[45.2,0.88],[45.8,0.88]];
    for(let i=0;i<nProf.length-1;i++){
      const [x0,y0]=nProf[i],[x1,y1]=nProf[i+1];
      pushQ(nPos,nIdx,[x0,y0,zNIn],[x0,y0,zNOut],[x1,y1,zNOut],[x1,y1,zNIn]);
      pushQ(nPos,nIdx,[x0,0,zNIn],[x0,y0,zNIn],[x1,y1,zNIn],[x1,0,zNIn]);
      pushQ(nPos,nIdx,[x0,0,zNOut],[x1,0,zNOut],[x1,y1,zNOut],[x0,y0,zNOut]);
    }
    pushQ(nPos,nIdx,[23.8,0,zNOut],[23.8,6.18,zNOut],[23.8,6.18,zNIn],[23.8,0,zNIn]);
    pushQ(nPos,nIdx,[45.8,0,zNIn],[45.8,0.88,zNIn],[45.8,0.88,zNOut],[45.8,0,zNOut]);
    const ng=new T.BufferGeometry();
    ng.setAttribute("position",new T.Float32BufferAttribute(nPos,3));
    ng.setIndex(nIdx);ng.computeVertexNormals();
    const nm=new T.Mesh(ng,m.piazzaBrick);nm.castShadow=nm.receiveShadow=true;
    piazza.add(nm);
  }
  // Wooden bench & terracotta planter rim in Upper Piazza foreground (26.jpg bottom-right!)
  box(piazza,m.woodBench,22.6,Y1+.44,35.6,.58,.08,2.4);
  box(piazza,m.woodBench,22.85,Y1+.76,35.6,.08,.45,2.4);
  for(const bz of [34.6,36.6])box(piazza,m.darkFrame,22.6,Y1+.22,bz,.48,.44,.08);
  box(piazza,m.brushedSteel,33.5,4.42,45.08,.48,.32,.04);
  // Dark cylindrical bollard lamps stepping down along the landscaped slope (11.jpg & 25.jpg!)
  for(const [bx,bz] of [[27.6,32.6],[34.2,32.6],[41.0,32.6],[30.6,43.6],[37.6,43.6],[44.4,43.6]]){
    const by=Math.max(.22,5.5*(1-(bx-24.4)/21.2));
    cyl(piazza,m.darkFrame,bx,by+.46,bz,.11,.92,undefined,8);
    cyl(nightGroup,m.nightGlow,bx,by+.80,bz,.115,.16,undefined,8);
  }

  // ---- BLENDER SCULPTURE #1: Slender Dark-Bronze 3-Blade Kinetic Wind Sculpture on Raised Square Brick Plinth (11.jpg!) ----
  const SC1_X=34.8,SC1_Z=38.6,SC1_Y=3.48;
  box(piazza,m.piazzaBrick,SC1_X,SC1_Y/2,SC1_Z,2.85,SC1_Y,2.85);
  box(piazza,m.copperBronze,SC1_X,SC1_Y+.09,SC1_Z,3.02,.18,3.02);
  box(piazza,m.darkFrame,SC1_X,SC1_Y+.22,SC1_Z,.68,.10,.68);
  addMesh(piazza,window.makeSciencePiazzaSculpture(T),m.copperBronze,SC1_X,SC1_Y+.22,SC1_Z,0.35);

  // ---- BLENDER SCULPTURE #2: Sculpted Curved-Ribbed White Wave Shell (11.jpg bottom-left, 25.jpg!) ----
  const SC2_X=43.2,SC2_Z=35.4,SC2_Y=0.72;
  box(piazza,m.graniteStep,SC2_X,SC2_Y/2,SC2_Z,3.8,SC2_Y,2.2);
  addMesh(piazza,window.makeScienceWaveSculpture(T),m.waveWhite,SC2_X,SC2_Y,SC2_Z,-0.62);

  // =========================================================================
  // 3. LOWER PIAZZA CONTINUOUS DARK-FASCIA COVERED WALKWAY, SW FORECOURT RING & BARRIERS
  // =========================================================================
  // Continuous covered pedestrian walkway enclosing BOTH NW & SW edges of Lower Piazza (25.jpg!)
  {
    // NW continuous arm along z = 53.6 (x = 44.5..66.8)
    box(piazza,m.silverPaint,55.65,3.05,53.6,22.4,.22,3.1);
    box(piazza,m.darkFrame,55.65,3.22,52.05,22.5,.28,.16);
    box(piazza,m.darkFrame,55.65,3.22,55.15,22.5,.28,.16);
    box(piazza,m.steelBlue,55.65,3.38,52.05,22.5,.08,.20);
    // SW continuous arm along x = 65.4 (z = 14.0..54.5)
    box(piazza,m.silverPaint,65.4,3.05,34.2,3.1,.22,40.8);
    box(piazza,m.darkFrame,63.85,3.22,34.2,.16,.28,40.9);
    box(piazza,m.darkFrame,66.95,3.22,34.2,.16,.28,40.9);
    box(piazza,m.steelBlue,63.85,3.38,34.2,.20,.08,40.9);
    // Slender pale-grey walkway structural columns every 3.5 m
    for(let wx=45.0;wx<=66.2;wx+=3.5){
      for(const wz of [52.3,54.9])box(piazza,m.silverPaint,wx,1.52,wz,.20,3.05,.20);
      box(piazza,m.darkFrame,wx,2.92,53.6,.08,.08,2.6);
    }
    for(let wz=15.0;wz<=50.5;wz+=3.9){
      for(const wx of [64.1,66.7])box(piazza,m.silverPaint,wx,1.52,wz,.20,3.05,.20);
      box(piazza,m.darkFrame,65.4,2.92,wz,2.6,.08,.08);
    }
    // Continuous low slanted red-brick planter curb fronting the NW & SW covered walkway (25.jpg!)
    box(piazza,m.piazzaBrick,54.5,.29,51.2,18.2,.58,1.10);
    box(piazza,m.soil,54.5,.59,51.2,17.8,.04,.85);
    box(piazza,m.piazzaBrick,62.9,.29,34.5,1.10,.58,32.5);
    box(piazza,m.soil,62.9,.59,34.5,.85,.04,32.1);
  }
  // Square recessed granite-framed tree pits for the 12 towering Paperbark trees (4 perimeter curb bars -> ZERO flicker!)
  for(const [tx,tz] of [
    [48.0,22.8],[48.2,29.6],[52.4,22.4],[52.6,29.0],
    [58.6,21.8],[61.2,27.0],[61.6,33.8],[61.6,40.6],[61.0,47.2],
    [49.6,49.4],[55.2,49.4],[59.8,49.2]
  ]){
    const ow=2.08,t=.18,h=.06;
    box(piazza,m.graniteCurb,tx,h/2,tz-ow/2+t/2,ow,h,t);
    box(piazza,m.graniteCurb,tx,h/2,tz+ow/2-t/2,ow,h,t);
    box(piazza,m.graniteCurb,tx-ow/2+t/2,h/2,tz,t,h,ow-t*2);
    box(piazza,m.graniteCurb,tx+ow/2-t/2,h/2,tz,t,h,ow-t*2);
    box(piazza,m.soil,tx,.02,tz,ow-t*2-.02,.04,ow-t*2-.02);
  }

  // ---- SW Forecourt Circular White-Small-Tile Bench Planter + Curved Brushed Stainless Inner Wall (06.jpg, 12.jpg!) ----
  const FT_X=60.5,FT_Z=5.5;
  // Outer vertical white-small-tile drum + wide horizontal circular bench seat (R = 3.98..4.64 m, y = 0.46 m!)
  addMesh(piazza,new T.CylinderGeometry(4.62,4.62,.46,48,1,true),m.whiteTile,FT_X,.23,FT_Z);
  addMesh(piazza,new T.CylinderGeometry(3.98,3.98,.24,48,1,true),m.whiteTile,FT_X,.34,FT_Z);
  const benchSeat=new T.RingGeometry(3.96,4.64,48);benchSeat.rotateX(-pi/2);
  addMesh(piazza,benchSeat,m.whiteTile,FT_X,.46,FT_Z);
  // Recessed soil bed inside circular white-tile bench
  cyl(piazza,m.soil,FT_X,.24,FT_Z,3.98,.08,3.98,40);
  cyl(piazza,m.soil,FT_X,.44,FT_Z,3.22,.10,3.22,36);
  // Iconic curved brushed stainless steel inner wall rising cleanly inside the planter (y = 0.44..1.14 m, H = 0.70 m!)
  const RING_H=0.70,RING_Y=0.79;
  addMesh(piazza,new T.CylinderGeometry(3.32,3.32,RING_H,48,1,true),m.brushedRingSteel,FT_X,RING_Y,FT_Z);
  addMesh(piazza,new T.CylinderGeometry(3.22,3.22,RING_H,48,1,true),m.brushedRingSteel,FT_X,RING_Y,FT_Z);
  const ringTop=new T.RingGeometry(3.22,3.33,48);ringTop.rotateX(-pi/2);
  addMesh(piazza,ringTop,m.brushedRingSteel,FT_X,RING_Y+RING_H/2,FT_Z);
  // 4 authentic square brushed-stainless dividing posts with angled chamfered caps & mini plaques (06.jpg, 12.jpg!)
  const pierA0=-0.24;
  for(let i=0;i<4;i++){
    const a=pierA0+i*pi/2;
    const px=FT_X+Math.sin(a)*3.30,pz=FT_Z+Math.cos(a)*3.30;
    box(piazza,m.brushedRingSteel,px,.84,pz,.36,.78,.36,a);
    box(piazza,m.mirrorSteel,px,1.25,pz,.38,.08,.38,[0,a,0]);
    box(piazza,m.darkFrame,FT_X+Math.sin(a)*3.49,.86,FT_Z+Math.cos(a)*3.49,.16,.16,.02,a);
  }
  // Ultra-HD 4096x256 aspect-corrected transparent lettering overlay (centered cleanly above outer shrubs!)
  const signRingTex=hk.canvas(4096,256,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    const sx=16.0/(2*pi*3.338/0.54);
    // Quadrant 0 center at u = 0.125 (dead center in 12.jpg, left in 06.jpg!): Science Museum
    ctx.save();
    ctx.translate(W*0.125,H*0.50);
    ctx.scale(sx,1.0);
    drawMuseumLogo(ctx,-520,0,H*.56);
    ctx.textAlign="left";ctx.textBaseline="middle";
    ctx.font="700 106px 'Noto Sans TC','PingFang HK','Microsoft JhengHei',sans-serif";
    ctx.fillStyle="#8a1222";ctx.fillText("香港科學館",-360,-H*.13);
    ctx.font="700 46px 'Helvetica Neue',Arial,sans-serif";
    ctx.fillStyle="#6c101e";ctx.fillText("HONG KONG SCIENCE MUSEUM",-360,H*.26);
    ctx.restore();

    // Quadrant 1 center at u = 0.375 (right in 06.jpg!): Hong Kong Museum of History (high-contrast calligraphy!)
    ctx.save();
    ctx.translate(W*0.375,H*0.50);
    ctx.scale(sx,1.0);
    ctx.save();ctx.translate(-560,0);
    ctx.fillStyle="#18608c";ctx.fillRect(-72,-62,144,124);
    ctx.fillStyle="#f2f6f8";ctx.beginPath();ctx.moveTo(-72,28);ctx.quadraticCurveTo(0,-48,72,28);ctx.lineTo(72,62);ctx.lineTo(-72,62);ctx.closePath();ctx.fill();
    ctx.restore();
    ctx.textAlign="left";ctx.textBaseline="middle";
    ctx.font="italic 700 102px 'Noto Serif TC','STKaiti','Kaiti TC','DFKai-SB','PMingLiU',serif";
    ctx.fillStyle="rgba(255,255,255,0.45)";ctx.fillText("香港歷史博物館",-428,-H*.13+2);
    ctx.fillStyle="#0d1720";ctx.fillText("香港歷史博物館",-430,-H*.13);
    ctx.font="700 44px 'Helvetica Neue',Arial,sans-serif";
    ctx.fillStyle="#14222c";ctx.fillText("HONG KONG MUSEUM OF HISTORY",-430,H*.26);
    ctx.restore();
  });
  const signRingMesh=new T.Mesh(
    new T.CylinderGeometry(3.338,3.338,.54,48,1,true),
    new T.MeshBasicMaterial({map:signRingTex,transparent:true,alphaTest:.05,side:T.FrontSide,depthWrite:false,toneMapped:false})
  );
  signRingMesh.position.set(FT_X,0.86,FT_Z);
  signRingMesh.rotation.y=-1.8108;
  piazza.add(signRingMesh);

  // ---- SW Forecourt Vehicle Entrance: Dual Yellow Automatic Barriers, Arrows, Cones & Guardhouse (06.jpg!) ----
  // Yellow-black safety kerbs framing the SW Forecourt driveway edge (06.jpg left & right!)
  for(let i=0;i<10;i++){
    box(piazza,i%2?m.safetyYellow:m.darkFrame,48.2+i*1.45,.045,-13.6,1.42,.08,.22);
  }
  for(let i=0;i<5;i++){
    box(piazza,i%2?m.safetyYellow:m.darkFrame,61.6+i*1.45,.045,-14.8,1.42,.08,.22,-.22);
  }
  // Yellow painted directional driveway arrows on the vehicle entrance apron (06.jpg!)
  for(const [ax,az,rot] of [[57.5,-9.8,pi/2],[62.2,-12.2,-pi/2]]){
    box(piazza,m.safetyYellow,ax,.02,az,1.8,.015,.22,rot);
    box(piazza,m.safetyYellow,ax+(rot>0?.7:-.7),.02,az-.25,.65,.015,.18,rot+.65);
    box(piazza,m.safetyYellow,ax+(rot>0?.7:-.7),.02,az+.25,.65,.015,.18,rot-.65);
  }
  // DUAL yellow automatic drop-arm barrier gates (entry + exit lanes seen in 06.jpg right & 12.jpg!)
  for(const [bx,bz,armLen,armDir] of [[56.6,-10.8,4.2,1],[64.6,-13.2,4.4,-1]]){
    box(piazza,m.safetyYellow,bx,.58,bz,.46,1.16,.40);
    box(piazza,m.darkFrame,bx,1.18,bz,.48,.06,.42);
    // Red-white striped barrier arm
    for(let s=0;s<6;s++){
      const sx=bx+armDir*(.55+s*(armLen/6));
      box(piazza,s%2?m.coneOrange:m.waveWhite,sx,.92,bz,armLen/6-.02,.09,.07);
    }
    // Protective yellow safety bollard beside each barrier unit
    cyl(piazza,m.safetyYellow,bx-.45,.45,bz+.45,.07,.90,undefined,8);
  }
  // 3 orange-white safety traffic cones near the driveway center (06.jpg!)
  for(const [cx,cz] of [[59.2,-9.2],[61.2,-10.6],[63.8,-11.0]]){
    box(piazza,m.darkFrame,cx,.03,cz,.34,.05,.34);
    cyl(piazza,m.coneOrange,cx,.34,cz,.14,.62,.03,10);
    cyl(piazza,m.waveWhite,cx,.38,cz,.095,.14,.07,10);
  }
  // Refined dark-green louvered security guardhouse (06.jpg far right!)
  {
    const GX=67.2,GZ=-14.2;
    box(piazza,m.boothGreen,GX,1.22,GZ,1.85,2.44,1.75);
    // Recessed sliding glazed windows revealing warm lit interior booth!
    box(piazza,m.lobbyWall,GX,1.45,GZ,1.45,1.25,1.35);
    box(piazza,m.lobbyGlass,GX-.93,1.48,GZ,.06,1.05,1.32);
    box(piazza,m.lobbyGlass,GX,1.48,GZ+.88,1.40,1.05,.06);
    box(piazza,m.darkFrame,GX-.96,1.48,GZ,.04,1.08,.05);
    box(piazza,m.darkFrame,GX,1.48,GZ+.91,.05,1.08,.04);
    // White louvered side ventilation door & dark-green pitched overhanging cornice roof
    box(piazza,m.louver,GX-.94,.52,GZ+.35,.06,.72,.58);
    box(piazza,m.boothGreen,GX,2.50,GZ,2.12,.16,2.02);
    box(piazza,m.darkFrame,GX,2.62,GZ,1.85,.10,1.75);
    cyl(piazza,m.warmLamp,GX,2.18,GZ,.18,.04,undefined,8);
  }

  // =========================================================================
  // 4. THREE DISTINCT FEATHERED GROUND ZONES, NE CARPARK & GRANVILLE ROAD
  // =========================================================================
  function groundPlane(mat,w,d,x,y,z,ext=false){
    const mesh=new T.Mesh(new T.PlaneGeometry(w,d,1,1).rotateX(-pi/2),mat);
    mesh.position.set(x,y,z);
    if(ext)mesh.name="studio_only_road_extension";
    mesh.renderOrder=-.15;
    ground.add(mesh);
    return mesh;
  }
  const padOut=atlas?0:7.5;
  // 1) Lower Piazza (z = 19.5..61.8, x = 44.5..70.5): pale-grey fine grid + dark bands + pink diagonal stripes (25.jpg!)
  groundPlane(m.lowerPave,26.0+padOut,42.3+padOut*.4,57.5+padOut*.4,0.00,40.65+padOut*.2,false);
  // 2) SW Forecourt (z = -19.8..19.6, x = 45.5..71.5): rich warm terracotta RED-BRICK diamond grid + dark-grey criss-cross bands (06.jpg, 12.jpg!)
  groundPlane(m.forecourtPave,26.0+padOut,39.5,58.5+padOut*.4,0.002,-0.1,false);
  // 2b) SW Curved Lecture Hall & Colonnade crisp cool-grey fine-tile ground paving (x = 19.0..45.5, z = -20.6..+20.6)
  //     Cleanly meets the Forecourt at x = 45.5 with ZERO overlap/Z-fighting & ZERO sky-blue void!
  box(ground,m.colonnadePave,32.25,-0.04,0.0,26.5,.08,41.2);
  // 2c) Continuous ground sub-base beneath Piazza Stairs, Escalator & Slope (x = 24.2..46.2, z = 20.1..52.5 -> ZERO site holes!)
  box(ground,m.graniteStep,35.2,-0.07,36.3,22.0,.10,32.4);
  // 3) NE Carpark & building service yard (extends smoothly under NW fade skirt at z = 61.8 so ZERO crack at z = 57.7!)
  groundPlane(m.neCarpark,72.0+padOut,82.6,-15.5-padOut*.3,0.00,20.6,false);
  // 4) Open paved Granville Road drop-off apron & brick sidewalk (z = -15.2..-26.4, y = 0.08..0.14 m)
  // Wide open drop-off apron across central Granville Rd (-19.2..+26.0) connecting seamlessly to colonnade!
  groundPlane(m.sidewalk,45.5,11.2,3.4,0.06,-20.8,false);
  // NE & SW brick sidewalks at authentic kerb height y = 0.14 m
  groundPlane(m.sidewalk,31.0+padOut*.5,6.4,-34.7-padOut*.25,0.14,-23.25,false);
  groundPlane(m.sidewalk,24.0,6.4,37.5,0.14,-23.25,false);
  // Granite kerb edge stepping down cleanly to Granville Road asphalt (wide flush dropped kerb at drop-off!)
  box(ground,m.graniteCurb,-34.5,.05,-26.38,29.5,.18,.22);
  box(ground,m.graniteCurb,3.4,.01,-26.38,46.0,.10,.24);
  box(ground,m.graniteCurb,36.8,.05,-26.38,20.5,.18,.22);
  // Solid sidewalk step-riser kerbs closing ALL perimeter edges of the y=0.14/0.06 sidewalks down to y=-0.04 (ZERO street-level cracks!)
  box(ground,m.graniteCurb,-19.22,.05,-23.25,.20,.18,6.50);
  box(ground,m.graniteCurb,25.52,.05,-23.25,.20,.18,6.50);
  box(ground,m.graniteCurb,-34.7-padOut*.25,.05,-20.05,31.2+padOut*.5,.18,.20);
  box(ground,m.graniteCurb,37.5,.05,-20.05,24.2,.18,.20);
  box(ground,m.graniteCurb,-50.15-padOut*.5,.05,-23.25,.22,.18,6.50);
  box(ground,m.graniteCurb,49.45,.05,-23.25,.22,.18,6.50);
  // Continuous opaque subterranean base slab beneath main building & Granville Rd perimeter (top at y=-0.03 -> ZERO flicker, ZERO sky cracks!)
  box(ground,m.podiumShadow,2.0,-0.08,-4.0,104.0,.10,48.0);
  // 5) Granville Road 2-lane worn asphalt carriageway + SW Forecourt driveway link (y = 0.0 m, feathered!)
  const roadDepth=atlas?7.5:13.5;
  groundPlane(m.road,120.0+padOut*1.6,roadDepth,8.0,-0.01,-26.4-roadDepth/2,true);
  // Driveway asphalt link feeding into SW Forecourt barriers (06.jpg!)
  groundPlane(m.road,19.0,11.5,58.5,0.005,-20.8,false);
  if(!atlas){
    box(ground,m.graniteCurb,4.0,.07,-33.2,110.0,.14,.22);
    groundPlane(m.sidewalk,118.0,5.2,4.0,0.14,-35.8,true);
  }
  // Yellow pedestrian refuge island & glowing bollard on Granville Road NE corner (10.jpg foreground!)
  box(ground,m.graniteCurb,-43.5,.08,-29.7,3.2,.16,1.3);
  cyl(ground,m.safetyYellow,-44.4,.58,-29.7,.18,.95,.16,12);
  box(ground,m.darkFrame,-44.4,.72,-29.7,.38,.12,.38);

  // =========================================================================
  // 5. GRANVILLE ROAD NE & SW CLASSICAL 6-VASE BALUSTRADE WALL (10.jpg, 13.jpg!)
  //    OPEN drop-off zone (-19.2..+26.0) has ZERO balustrade wall!
  //    Each bay has EXACTLY 6 sculpted classical cream-beige vase balusters (LatheGeometry)!
  // =========================================================================
  const dinoTex=hk.canvas(256,256,(ctx,W,H)=>{
    ctx.fillStyle="#d8cebe";ctx.fillRect(0,0,W,H);
    ctx.strokeStyle="#8a7a68";ctx.lineWidth=12;ctx.strokeRect(14,14,W-28,H-28);
    ctx.fillStyle="#786c5c";
    ctx.beginPath();ctx.ellipse(W*.48,H*.56,W*.22,H*.13,0,0,TAU);ctx.fill();
    ctx.beginPath();
    ctx.moveTo(W*.66,H*.50);ctx.quadraticCurveTo(W*.82,H*.30,W*.86,H*.24);
    ctx.lineTo(W*.78,H*.22);ctx.quadraticCurveTo(W*.68,H*.36,W*.58,H*.48);ctx.fill();
    ctx.beginPath();
    ctx.moveTo(W*.30,H*.54);ctx.quadraticCurveTo(W*.14,H*.62,W*.10,H*.72);
    ctx.lineTo(W*.22,H*.68);ctx.lineTo(W*.34,H*.60);ctx.fill();
    for(const lx of [.36,.44,.54,.62])ctx.fillRect(W*lx,H*.64,W*.05,H*.18);
  });
  const dinoMat=new T.MeshStandardMaterial({map:dinoTex,roughness:.78,metalness:.02});

  // Sculpted classical turned vase baluster geometry (height 0.56 m > 0.30 m -> 0% small-dense, classic curve!)
  const vasePts=[
    [0.085,0.00],[0.085,0.07],[0.052,0.11],[0.098,0.22],
    [0.102,0.29],[0.056,0.40],[0.046,0.46],[0.080,0.51],[0.082,0.56]
  ].map(([r,y])=>new T.Vector2(r,y));
  const vaseGeo=new T.LatheGeometry(vasePts,8);

  // ONLY NE section (-46.2..-19.6) and SW corner (26.2..44.8) — central drop-off is COMPLETELY OPEN (05.jpg!)
  for(const [bx0,bx1] of [[-46.2,-19.6],[26.2,44.8]]){
    const bw=bx1-bx0,bc=(bx0+bx1)/2;
    box(piazza,m.balusterBase,bc,.35,-24.4,bw,.42,.44);
    box(piazza,m.balusterBase,bc,1.20,-24.4,bw,.18,.42);
    box(piazza,m.soil,bc,.42,-23.1,bw-.4,.55,2.1);
    const nPier=Math.max(2,Math.round(bw/3.32));
    for(let i=0;i<=nPier;i++){
      const px=bx0+i*bw/nPier;
      box(piazza,m.balusterBase,px,.74,-24.4,.56,1.24,.56);
      box(piazza,m.balusterBase,px,1.40,-24.4,.64,.10,.64);
      box(piazza,dinoMat,px,.78,-24.70,.38,.44,.04);
    }
    // EXACTLY 6 sculpted classical cream-beige vase balusters per bay (10.jpg, 13.jpg!)
    for(let i=0;i<nPier;i++){
      const p0=bx0+i*bw/nPier,p1=bx0+(i+1)*bw/nPier;
      for(let k=1;k<=6;k++){
        const ux=p0+(p1-p0)*k/7;
        L.emit(piazza,m.balusterCream,vaseGeo,ux,.56,-24.4,1,1,1,0);
      }
    }
  }

  // =========================================================================
  // 6. OFFICIAL HK_PROPS.roadside STREET FURNITURE (ZERO FABRICATED GUARDRAILS!)
  // =========================================================================
  const r=window.HK_PROPS.roadside({hk,group:ground,seed:"science-museum"});
  // Drainage trench grates across the bottom of both Grand Piazza Staircases (15.jpg!)
  for(let gz=25.0;gz<=31.0;gz+=.62)r.grate(44.55,gz,{y:0.0,turn:pi/2});
  for(let gz=45.4;gz<=51.8;gz+=.62)r.grate(44.55,gz,{y:0.0,turn:pi/2});
  // Yellow tactile paving at NE pedestrian crossing (10.jpg!)
  r.tactile(-45.5,-25.75,{y:0.14,count:6,turn:0});
  // Roadside gully grates & iron utility covers along Granville Road & forecourt
  for(const gx of [-38,-22,-8,14,32])r.grate(gx,-26.62,{y:0.0,turn:0});
  for(const [cx,cz,cy] of [[-30,-25.2,0.14],[22,-25.2,0.06],[52,18.0,0.0],[56,34.0,0.0]]){
    r.cover(cx,cz,{y:cy,size:.65});
  }
  // NOTE: Removed fabricated grey tubular guardrails along Granville Rd NE & drop-off per 05.jpg, 10.jpg, 13.jpg!
  // HK Street lighting columns along Granville Road (clear of barrel canopy & drop-off!)
  for(const lx of [-42.5,-21.5,24.5,42.5])r.lamp(lx,-25.9,pi,{y:0.14,height:8.8,reach:1.6});
  if(!atlas){
    for(const lx of [-34.0,-10.0,26.0])r.lamp(lx,-33.8,0,{y:0.14,height:8.8,reach:1.6});
  }
  // 3-colour recycling bins under NW colonnade (08.jpg bottom right!)
  r.bin(-23.2,24.8,0,{y:Y1,color:0xc89a22});
  r.bin(-22.5,24.8,0,{y:Y1,color:0x2b5e96});
  r.bin(-21.8,24.8,0,{y:Y1,color:0x7c4a30});
  r.hydrant(-46.8,-25.3,{y:0.14,color:"red"});
  r.finish("roadside");
};
