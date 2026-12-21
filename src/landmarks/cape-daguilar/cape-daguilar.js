// 鶴咀燈塔 · Cape D'Aguilar Lighthouse (HK-158, 1875 Declared Monument, Shek O / Cape D'Aguilar)
// Local metres with heading=277°:
//   +Z faces 97° East (arched Gibbs granite doorway, 7 front steps, "158" upper window, E walkway)
//   +X faces 7° North (steep coastal granite cliff dropping toward Sheung Sze Mun sea)
//   -X faces 187° South (rubble-stone retaining wall terrace, wind turbine, solar panel, S walkway)
//   -Z faces 277° West (coastal granite cliff & western retaining wall toward Cable Station)
// Vertical datum: y = 0.00 m at headland rock/retaining wall toe; compound terrace deck at Y0 = 2.10 m;
// 1875 masonry tower rises 9.70 m above terrace (Y0..Y0+9.70 = 11.80 m, exact AMO official 9.7 m);
// 1975 automated Marine Dept Fresnel lantern rises to 13.90 m; SE 3-sphere lightning mast to 14.05 m.
window.buildCapeDaguilar=detail=>{
  const T=window.THREE;
  const kit=window.makeLandmarkParts("cape-daguilar",detail);
  const {far,hk,pi,glass,metal,mat,box,tube,beam,slab,oval,body,base,roof,ground,done}=kit;

  const Y0=2.10; // compound terrace elevation above MapLibre ground datum (y=0)
  const shaftR=y=>2.835-(2.835-2.355)*(y-1.48)/(8.45-1.48);

  // Palette calibrated directly to 2020-2021 Commons & AMO official photos
  const lime=mat(0xf0efe9,.84,.02);
  const corniceWhite=mat(0xf2f1eb,.80,.02);
  const lanternWhite=mat(0xf3f3ef,.42,.18);
  const granite=mat(0xb2aba0,.88,.02);
  const rubble=mat(0xa89f90,.90,.02);
  const rock=mat(0x9e8f77,.94,.01);
  const concrete=mat(0xc0bcb0,.90,.01);
  const stepStone=mat(0xcac4b6,.88,.01);
  const doorPaint=mat(0xe2e2db,.62,.16);
  const fanlightIron=mat(0xd2cfc4,.48,.34);
  const steelPipe=metal(0xa9b0b4,.36);
  const darkIron=metal(0x30363c,.28);
  const blackBox=mat(0x1f2428,.55,.22);
  const redStripe=mat(0xa82620,.58,.04);
  const solarBlue=glass("solar",0x1d3147,.52,2.4,1.2);
  const innerDark=mat(0x15191d,.96,.02);
  const soil=mat(0x73644c,.96,.01);
  const scrubCores=[0x355029,0x456232,0x556f38].map(c=>mat(c,.96,.01));
  const scrubLeaf=mat(0x4a6b31,.90,.01,{vertexColors:true,side:T.DoubleSide});

  // Dioptric Fresnel lantern optical drum & inner glowing beacon emitter (lights up softly in night view!)
  const fresnelGlass=glass("lantern",0xdbe8ef,.62,1.0,0.6);
  fresnelGlass.transparent=true;
  fresnelGlass.opacity=0.68;
  const beaconCore=mat(0xf6eed6,.30,.08,{emissive:0xffe4a0,emissiveIntensity:0.18});
  const beaconLight=far?null:new T.PointLight(0xffe5a8,0,14,1.8);
  if(beaconLight){beaconLight.position.set(0,Y0+11.40,0);roof.add(beaconLight);}

  // Soft radial-gradient night glow billboard (invisible in daytime; smooth beacon flare in night view!)
  let glowSprite=null;
  if(!far){
    const glowTex=hk.canvas(128,128,(ctx,w,h)=>{
      const g=ctx.createRadialGradient(w/2,h/2,2,w/2,h/2,w/2);
      g.addColorStop(0,"rgba(255,248,215,0.95)");
      g.addColorStop(0.22,"rgba(255,232,162,0.58)");
      g.addColorStop(0.55,"rgba(255,212,120,0.18)");
      g.addColorStop(1,"rgba(255,200,100,0.0)");
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    });
    const glowMat=new T.SpriteMaterial({
      map:glowTex,transparent:true,opacity:0.0,depthWrite:false,blending:T.AdditiveBlending
    });
    glowSprite=new T.Sprite(glowMat);
    glowSprite.position.set(0,Y0+11.38,0);
    glowSprite.scale.set(3.2,3.2,1);
    roof.add(glowSprite);
  }

  // Helper: upward-arching semicircular barrel-vault / rain-hood shell (axis along Z, arching +Y!)
  function upperArchGeo(radius,length,radSegs){
    const g=new T.CylinderGeometry(radius,radius,length,radSegs,1,true,0,pi);
    g.rotateZ(pi/2); // maps +X (sin >= 0) -> +Y (UPWARD arch!) and Y -> -X
    g.rotateY(pi/2); // maps -X -> +Z (axis along Z!) and Z -> +X (span along X!)
    return g;
  }

  // ---------------------------------------------------------------------------
  // 1. TOWER SHAFT (y_loc = 1.48..8.48 m above Y0) — real open recesses at doorway & "158" window
  // ---------------------------------------------------------------------------
  const segs=far?20:56;
  function cylBand(parent,material,yA,yB,rA,rB,thetaStart=0,thetaLen=2*pi,openEnded=false){
    const g=new T.CylinderGeometry(rB,rA,yB-yA,segs,1,openEnded,thetaStart,thetaLen);
    const m=new T.Mesh(g,material);
    m.position.set(0,Y0+(yA+yB)/2,0);
    parent.add(m);
    return m;
  }

  // Band 1 (y_loc = 1.48..4.24): open along +Z doorway (±0.236 rad) so arched recess is genuinely open!
  const doorGap=0.236;
  cylBand(body,lime,1.48,4.24,shaftR(1.48),shaftR(4.24),doorGap,2*pi-2*doorGap,false);
  // Spandrel infill wall cleanly tucked behind outer granite arch voussoirs (y_loc = 3.60..4.26)
  for(const s of [-1,1]) box(body,lime,s*0.68,Y0+3.92,2.40,0.34,0.68,0.44);
  box(body,lime,0,Y0+4.26,2.44,1.62,0.16,0.42);

  // Band 2 (y_loc = 4.24..6.96): continuous battered shaft carrying "158" stencil
  cylBand(body,lime,4.24,6.96,shaftR(4.24),shaftR(6.96));

  // Band 3 (y_loc = 6.96..7.56): open along +Z upper "158" window (±0.130 rad -> 0.63 m wide real recess!)
  const winGap=0.130;
  cylBand(body,lime,6.96,7.56,shaftR(6.96),shaftR(7.56),winGap,2*pi-2*winGap,false);

  // Band 4 (y_loc = 7.56..8.48): continuous upper shaft neck meeting the corbeled cornice
  cylBand(body,lime,7.56,8.48,shaftR(7.56),shaftR(8.48));

  // ---------------------------------------------------------------------------
  // 2. RUSTICATED BASE PLINTH, GIBBS ARCHED DOORWAY, IRON DOUBLE DOOR & STEPS
  // ---------------------------------------------------------------------------
  if(far){
    cylBand(body,granite,-0.08,1.48,3.14,2.98,doorGap,2*pi-2*doorGap,false);
    for(const s of [-1,1]) box(base,granite,s*0.84,Y0+2.54,2.66,0.42,2.14,0.52);
    box(base,granite,0,Y0+4.04,2.60,2.08,0.66,0.48);
    cylBand(roof,corniceWhite,8.45,9.08,2.36,2.98);
    cylBand(roof,corniceWhite,9.08,9.70,3.01,3.01);
  }

  // Deep arched entrance tunnel lining (z = 2.16..2.70 m, genuinely recessed behind granite arch!)
  box(base,lime,0,Y0+2.85,2.13,1.52,2.92,0.10);
  for(const s of [-1,1]) box(base,lime,s*0.665,Y0+2.52,2.39,0.06,2.24,0.54);
  // Upward-curving plastered barrel-vault soffit ceiling cleanly overhead (y_loc = 3.57..4.20 m!)
  const vaultMat=lime.clone();vaultMat.side=T.DoubleSide;
  const vault=new T.Mesh(upperArchGeo(0.635,0.54,far?10:24),vaultMat);
  vault.position.set(0,Y0+3.57,2.42);
  base.add(vault);

  // Heavy double-leaf whitewashed iron entrance doors (y_loc = 1.42..3.54 m, z = 2.19 m)
  box(base,doorPaint,0,Y0+2.48,2.185,1.24,2.12,0.036);
  for(const s of [-1,1]) box(base,doorPaint,s*0.61,Y0+2.48,2.205,0.055,2.14,0.03);
  box(base,doorPaint,0,Y0+3.54,2.205,1.26,0.06,0.04);
  box(base,darkIron,0,Y0+2.48,2.205,0.012,2.10,0.010);
  if(!far){
    for(const dy of [-0.11,0.11]) box(base,doorPaint,-0.32,Y0+3.24+dy,2.208,0.34,0.022,0.016);
    for(const dx of [-0.16,0.16]) box(base,doorPaint,-0.32+dx,Y0+3.24,2.208,0.022,0.24,0.016);
    box(base,steelPipe,0.02,Y0+2.45,2.228,0.38,0.020,0.022);
    box(base,darkIron,0.045,Y0+2.37,2.230,0.068,0.082,0.032);
    box(base,steelPipe,0.045,Y0+2.43,2.230,0.042,0.048,0.014);
    tube(base,steelPipe,0.055,Y0+3.36,2.226,0.010,0.34,0.010,8);
    box(base,steelPipe,0.085,Y0+3.26,2.228,0.075,0.018,0.022);
    tube(base,steelPipe,0.055,Y0+1.64,2.226,0.010,0.32,0.010,8);
    box(base,steelPipe,0.085,Y0+1.70,2.228,0.075,0.018,0.022);
  }

  // Seven front entrance concrete/granite steps (y_loc = 0.00..1.42 m, 03.jpg & 14.jpg)
  for(let i=0;i<7;i++){
    const hStep=(i+1)*0.203;
    const zFront=4.52-i*0.31;
    const zBack=i<4?2.50:2.20;
    const wStep=i<4?1.64:1.34;
    box(base,stepStone,0,Y0+hStep/2,(zFront+zBack)/2,wStep,hStep,zFront-zBack);
  }
  for(const s of [-1,1]) box(base,concrete,s*0.87,Y0+0.26,3.92,0.12,0.52,1.26);

  // White painted electrical conduit rising along right (+X) side of steps & elbowing into door jamb
  if(!far){
    tube(base,corniceWhite,0.78,Y0+0.92,3.46,0.046,1.84,0.046,10);
    oval(base,corniceWhite,0.78,Y0+1.84,3.46,0.056,0.056,0.056);
    beam(base,corniceWhite,[0.78,Y0+1.84,3.46],[0.78,Y0+1.84,2.80],0.092,0.092);
    oval(base,corniceWhite,0.78,Y0+1.84,2.80,0.056,0.056,0.056);
    beam(base,corniceWhite,[0.78,Y0+1.84,2.80],[0.60,Y0+1.80,2.28],0.072,0.072);
    for(const py of [0.55,1.28,1.70]) tube(base,darkIron,0.78,Y0+py,3.46,0.054,0.025,0.054,10);
  }

  // ---------------------------------------------------------------------------
  // 3. UPPER "158" RECESSED WINDOW + UPWARD CURVED RAIN HOOD, LOWER NW VENT & LIGHTNING STRIP
  // ---------------------------------------------------------------------------
  box(body,innerDark,0,Y0+7.26,1.84,0.72,0.68,0.08);
  box(body,lime,0,Y0+6.93,2.18,0.72,0.06,0.62);
  box(body,lime,0,Y0+7.59,2.18,0.72,0.06,0.62);
  for(const s of [-1,1]) box(body,lime,s*0.34,Y0+7.26,2.18,0.06,0.64,0.62);
  // Upward-curving white arched rain hood crowning upper "158" window (amo_4_upper.jpg, 02.jpg)
  const hoodCapMat=corniceWhite.clone();hoodCapMat.side=T.DoubleSide;
  const hoodMesh=new T.Mesh(upperArchGeo(0.35,0.24,far?8:20),hoodCapMat);
  hoodMesh.position.set(0,Y0+7.55,2.45);
  body.add(hoodMesh);
  // Crisp semicircular front face filling the arched hood lunette above the square opening
  const hoodFace=new T.Mesh(new T.CircleGeometry(0.35,far?8:20,0,pi),corniceWhite);
  hoodFace.position.set(0,Y0+7.55,2.57);
  body.add(hoodFace);

  // Lower NW hooded vent opening & vertical conduits (verified on left flank in amo_3_side.jpg)
  const nwAng=2.48,nwS=Math.sin(nwAng),nwC=Math.cos(nwAng),nwR=shaftR(2.18);
  const nwGroup=new T.Group();
  nwGroup.position.set(nwR*nwS,Y0+2.18,nwR*nwC);
  nwGroup.rotation.y=nwAng;
  body.add(nwGroup);
  box(nwGroup,innerDark,0,0,0.01,0.50,0.54,0.08);
  box(nwGroup,lime,0,-0.29,0.04,0.58,0.06,0.12);
  const nwHood=new T.Mesh(upperArchGeo(0.29,0.20,far?8:16),hoodCapMat);
  nwHood.position.set(0,0.27,0.07);
  nwGroup.add(nwHood);
  const nwHoodFace=new T.Mesh(new T.CircleGeometry(0.29,far?8:16,0,pi),corniceWhite);
  nwHoodFace.position.set(0,0.27,0.17);
  nwGroup.add(nwHoodFace);
  if(!far){
    for(const sx of [-0.08,0.08]) tube(nwGroup,steelPipe,sx,-1.10,0.08,0.022,2.20,0.022,8);
  }

  // Vertical white-painted copper lightning conductor strip running up the SE flank (-43° from +Z)
  const ltAng=-0.75,ltS=Math.sin(ltAng),ltC=Math.cos(ltAng);
  if(!far){
    const rBotL=shaftR(1.48)+0.03,rTopL=shaftR(8.45)+0.03;
    beam(body,corniceWhite,
      [rBotL*ltS,Y0+1.48,rBotL*ltC],
      [rTopL*ltS,Y0+8.45,rTopL*ltC],0.032,0.020);
    for(let yy=2.1;yy<=8.1;yy+=1.0){
      const rl=shaftR(yy)+0.032;
      box(body,corniceWhite,rl*ltS,Y0+yy,rl*ltC,0.055,0.025,0.035,ltAng);
    }
    beam(body,corniceWhite,[3.15*ltS,Y0,3.15*ltC],[3.07*ltS,Y0+1.48,3.07*ltC],0.032,0.020);
  }

  // ---------------------------------------------------------------------------
  // 4. GALLERY BALUSTRADE, ROOF HATCH, 5 RED-TRIMMED STEPS, PEDESTAL, FRESNEL LANTERN & MAST
  // ---------------------------------------------------------------------------
  const rRail=2.86,nPosts=12;
  for(const ry of [10.22,10.72]){
    const tor=new T.TorusGeometry(rRail,0.026,far?6:10,far?24:48);
    tor.rotateX(pi/2);
    const m=new T.Mesh(tor,steelPipe);
    m.position.set(0,Y0+ry,0);
    roof.add(m);
  }
  for(let i=0;i<nPosts;i++){
    const a=2*pi*i/nPosts+0.26;
    const px=rRail*Math.sin(a),pz=rRail*Math.cos(a);
    tube(roof,steelPipe,px,Y0+10.21,pz,0.025,1.04,0.025,far?6:10);
    if(!far) tube(roof,steelPipe,px,Y0+9.71,pz,0.065,0.03,0.065,8);
  }

  // White rectangular stair access hatchway curb on NW side of roof deck (amo_1_overview.jpg)
  box(roof,corniceWhite,0.82,Y0+9.92,-1.18,1.18,0.48,0.88,0.35);
  box(roof,lanternWhite,0.82,Y0+10.18,-1.18,1.24,0.05,0.94,0.35);

  // Central cylindrical whitewashed concrete lantern pedestal (r = 0.58 m, y_loc = 9.68..10.72 m)
  tube(roof,corniceWhite,0,Y0+10.20,0,0.58,1.04,0.58,far?16:36);
  tube(roof,lanternWhite,0,Y0+10.71,0,0.59,0.035,0.56,far?16:36);

  // Five curved whitewashed concrete roof steps with crisp crimson-red edge borders (amo_5_lantern.jpg)
  for(let s=0;s<5;s++){
    const stepH=0.19*(s+1);
    const ang=-1.78+s*0.30;
    const rc=0.80;
    const sx=rc*Math.sin(ang),sz=rc*Math.cos(ang);
    box(roof,corniceWhite,sx,Y0+9.68+stepH/2,sz,0.62,stepH,0.42,ang);
    if(!far){
      const ty=Y0+9.68+stepH+0.004;
      const gStep=new T.Group();
      gStep.position.set(sx,ty,sz);gStep.rotation.y=ang;
      roof.add(gStep);
      for(const ez of [-0.17,0.17]) box(gStep,redStripe,0,0,ez,0.52,0.008,0.026);
      for(const ex of [-0.245,0.245]) box(gStep,redStripe,ex,0,0,0.026,0.008,0.36);
    }
  }

  // 1975 Automated Marine Department Fresnel Lantern Optics (y_loc = 10.72..11.80 m)
  if(far){
    tube(roof,lanternWhite,0,Y0+10.84,0,0.32,0.24,0.28,12);
    tube(roof,fresnelGlass,0,Y0+11.34,0,0.26,0.78,0.26,12);
    tube(roof,lanternWhite,0,Y0+11.76,0,0.29,0.08,0.24,12);
  }else{
    tube(roof,fresnelGlass,0,Y0+11.35,0,0.242,0.75,0.242,28);
    tube(roof,beaconCore,0,Y0+11.35,0,0.130,0.56,0.130,20);
    box(roof,blackBox,-0.32,Y0+10.81,0.34,0.22,0.15,0.15,0.4);
    const coil=new T.TorusGeometry(0.085,0.022,8,18);
    coil.rotateX(pi/2);
    const coilM=new T.Mesh(coil,blackBox);
    coilM.position.set(-0.14,Y0+10.75,0.42);
    roof.add(coilM);
  }

  // Tall SE 3-sphere lightning arrestor mast mounted on SE gallery rim (y_loc = 9.70..11.95 m)
  const mx=rRail*ltS,mz=rRail*ltC;
  tube(roof,steelPipe,mx,Y0+10.82,mz,0.022,2.24,0.011,far?6:10);
  if(!far){
    for(const sy of [11.40,11.55,11.69]) oval(roof,steelPipe,mx,Y0+sy,mz,0.044,0.044,0.044);
    box(roof,darkIron,mx,Y0+11.20,mz,0.08,0.10,0.06,ltAng);
  }

  // ---------------------------------------------------------------------------
  // 5. LANDSD-SURVEYED WHITE-POINTED RUBBLE-STONE RETAINING WALL COMPOUND & EAST STAIRS
  // ---------------------------------------------------------------------------
  const polyTop=[
    [5.4,-1.4],[5.4,8.6],[-9.8,8.6],[-9.8,-7.6],[-1.4,-7.6],[1.2,-6.8],[4.2,-4.6]
  ];
  const polyFoot=polyTop.map(([x,z])=>[x+(x>0?0.28:-0.28),z+(z>0?0.28:-0.28)]);
  const polyCap=polyTop.map(([x,z])=>[x+(x>0?0.07:-0.07),z+(z>0?0.07:-0.07)]);

  // Build battered perimeter rubble-stone retaining wall with exact metric UVs (1 tile = 2.8m x 1.9m)
  // so every white-pointed grey-brown granite rubble stone (amo_3_side.jpg) displays razor-sharp!
  {
    const pos=[],uv=[],idx=[];
    let dist=0;
    const wallH=Y0-0.08;
    for(let i=0;i<polyTop.length;i++){
      const j=(i+1)%polyTop.length;
      const [tx0,tz0]=polyTop[i],[tx1,tz1]=polyTop[j];
      const [bx0,bz0]=polyFoot[i],[bx1,bz1]=polyFoot[j];
      const len=Math.hypot(tx1-tx0,tz1-tz0);
      const u0=dist/2.8,u1=(dist+len)/2.8,v1=wallH/1.9;
      const baseV=pos.length/3;
      pos.push(bx0,0,bz0, bx1,0,bz1, tx1,wallH,tz1, tx0,wallH,tz0);
      uv.push(u0,0, u1,0, u1,v1, u0,v1);
      // Outward-facing quad (double-checked for CW polyTop in XZ)
      idx.push(baseV,baseV+1,baseV+2, baseV,baseV+2,baseV+3);
      dist+=len;
    }
    const wallGeo=new T.BufferGeometry();
    wallGeo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    wallGeo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    wallGeo.setIndex(idx);
    wallGeo.computeVertexNormals();
    const wallMat=rubble;wallMat.side=T.DoubleSide;
    ground.add(new T.Mesh(wallGeo,wallMat));
  }
  // Concrete coping rim & solid compound top cap
  slab(ground,concrete,polyCap,Y0-0.10,0.12);
  slab(ground,soil,[[4.9,-1.2],[4.9,4.6],[-9.3,4.6],[-9.3,-7.1],[-1.4,-7.1],[1.1,-6.4],[3.8,-4.3]],Y0-0.01,0.04);

  // East Entrance Concrete Apron + L-Shaped Paved Walkway (basemap_crop.png & ortho_crop.png)
  box(ground,concrete,0.0,Y0+0.02,4.45,3.8,0.08,3.6);
  box(ground,concrete,-4.5,Y0+0.02,5.55,10.6,0.08,1.65);
  box(ground,concrete,-8.9,Y0+0.02,7.10,1.75,0.08,2.95);
  if(!far){
    box(ground,stepStone,-4.5,Y0+0.09,4.68,10.4,0.12,0.12);
    box(ground,stepStone,-4.1,Y0+0.09,6.42,9.2,0.12,0.12);
    box(ground,concrete,-5.8,Y0+0.03,-4.5,5.6,0.08,4.6);
  }

  // East Access Stepped Concrete Staircase with SOLID stepped stone stringer side walls (zero hollow gap!)
  const nEastSteps=10;
  for(let i=0;i<nEastSteps;i++){
    const sy=Y0*(1-(i+1)/nEastSteps);
    const sz=8.55+i*0.24;
    if(sy>0.02){
      box(ground,stepStone,-8.9,sy/2,sz,1.55,sy,0.26);
      // Solid stepped stone cheek walls grounded to y = 0
      for(const s of [-1,1]) box(ground,concrete,-8.9+s*0.84,(sy+0.30)/2,sz,0.16,sy+0.30,0.28);
    }
  }
  box(ground,concrete,-8.9,0.04,10.85,1.84,0.08,0.75);

  // ---------------------------------------------------------------------------
  // 6. SW TERRACE INSTALLATIONS (WIND TURBINE, SOLAR ARRAY, ANTENNA) & ORGANIC COASTAL SCRUB
  // ---------------------------------------------------------------------------
  // 6a. White Vertical-Axis Helical Wind Turbine on concrete pad (amo_1_overview.jpg, amo_3_side.jpg)
  const wtX=-5.2,wtZ=-3.3;
  box(ground,concrete,wtX,Y0+0.20,wtZ,1.25,0.40,1.25);
  tube(ground,steelPipe,wtX,Y0+1.45,wtZ,0.055,2.10,0.045,far?6:12);
  if(!far){
    for(let k=0;k<3;k++){
      const a=k*2*pi/3+0.4;
      beam(ground,steelPipe,[wtX+0.52*Math.cos(a),Y0+0.38,wtZ+0.52*Math.sin(a)],[wtX,Y0+1.15,wtZ],0.036,0.036);
    }
    for(let k=0;k<3;k++){
      const a0=k*2*pi/3;
      const pts=[];
      for(let s=0;s<=8;s++){
        const t=s/8,ang=a0+t*0.95,rad=0.22*Math.sin(t*pi)+0.06;
        pts.push([wtX+rad*Math.cos(ang),Y0+1.25+t*1.32,wtZ+rad*Math.sin(ang)]);
      }
      for(let s=0;s<pts.length-1;s++) beam(ground,lanternWhite,pts[s],pts[s+1],0.11,0.032);
    }
  }

  // 6b. Tilted Solar Panel Collector Array on SW terrace (ortho_crop.png)
  const spX=-7.1,spZ=-5.5;
  box(ground,concrete,spX,Y0+0.14,spZ,1.55,0.28,2.35);
  const spGroup=new T.Group();
  spGroup.position.set(spX,Y0+0.64,spZ);
  spGroup.rotation.z=0.36;
  ground.add(spGroup);
  box(spGroup,steelPipe,0,-0.04,0,1.34,0.05,2.14);
  box(spGroup,solarBlue,0,0.01,0,1.26,0.03,2.06);
  if(!far){
    for(let g=-0.8;g<=0.81;g+=0.4) box(spGroup,steelPipe,0,0.028,g,1.26,0.01,0.018);
    box(spGroup,steelPipe,0,0.028,0,0.022,0.01,2.06);
    for(const dz of [-0.75,0.75]){
      tube(ground,steelPipe,spX-0.42,Y0+0.36,spZ+dz,0.026,0.34,0.026,6);
      tube(ground,steelPipe,spX+0.42,Y0+0.54,spZ+dz,0.026,0.68,0.026,6);
    }
  }

  // 6c. Slender Marine Dept VHF / Telemetry Antenna Mast beside SW flank (amo_3_side.jpg)
  if(!far){
    const antX=-2.4,antZ=-4.1;
    tube(ground,steelPipe,antX,Y0+1.65,antZ,0.028,3.30,0.016,8);
    box(ground,lanternWhite,antX+0.12,Y0+2.35,antZ,0.22,0.36,0.16);
    for(const [gx,gz] of [[-1.1,-5.4],[-3.8,-5.2],[-2.4,-2.6]]){
      beam(ground,darkIron,[antX,Y0+2.15,antZ],[gx,Y0+0.04,gz],0.010,0.010);
    }
  }

  // 6d. Simplified rock shoulders for distant "map" tier (close tiers use Blender cdHeadland)
  if(far){
    for(const [rx,rz,sx,sy,sz] of [
      [7.0,-2.0,3.4,1.6,5.2],[7.0,4.5,3.0,1.4,4.0],
      [-1.0,-9.5,5.8,1.6,3.2],[-7.5,-8.5,3.6,1.3,3.2],
      [-11.0,-1.5,2.6,1.1,5.0],[0.0,9.5,4.8,1.2,2.0]
    ]){
      oval(ground,rock,rx,sy*0.48,rz,sx,sy*0.72,sz);
    }
  }

  // 6e. Organic wind-sculpted coastal shrubs using faceted cores + real multi-blade hk.spray foliage!
  //     (Replaces smooth spherical ovals with lush botanical Hong Kong coastal scrub from 05.jpg & amo_3_side.jpg)
  const rngS=hk.rng(18758);
  const bushCoreGeo=new T.IcosahedronGeometry(1,0);
  const bushSprayGeo=far?null:hk.spray(18759,54);
  const coreMatrices=[[],[],[]],sprayMatrices=[];
  const dummy=new T.Object3D();

  function shrub(x,yBase,z,r,h){
    const n=far?3:7;
    for(let i=0;i<n;i++){
      const a=i*2.35+rngS()*0.7;
      const d=i===0?0:r*(0.30+rngS()*0.46);
      const cr=r*(0.42+rngS()*0.26),ch=h*(0.45+rngS()*0.34);
      const bx=x+Math.cos(a)*d,by=yBase+ch*0.44,bz=z+Math.sin(a)*d;
      dummy.position.set(bx,by,bz);
      dummy.rotation.set(rngS()*0.5,a,rngS()*0.4);
      dummy.scale.set(cr,ch*0.78,cr*0.92);
      dummy.updateMatrix();
      coreMatrices[(i+Math.floor(rngS()*3))%3].push(dummy.matrix.clone());
      if(!far){
        dummy.position.set(bx,by+ch*0.08,bz);
        dummy.rotation.set(0,a+1.1,0);
        dummy.scale.set(cr*1.28,ch*1.12,cr*1.24);
        dummy.updateMatrix();
        sprayMatrices.push(dummy.matrix.clone());
      }
    }
  }

  for(const [sx,sy,sz,sr,sh] of [
    [3.8,Y0-0.02,2.8,1.45,1.22],
    [3.4,Y0-0.02,6.8,1.35,1.10],
    [4.1,Y0-0.02,-2.2,1.45,1.18],
    [2.6,Y0-0.02,-5.4,1.30,1.02],
    [-3.6,Y0-0.02,2.4,1.22,0.96],
    [-7.4,Y0-0.02,2.6,1.18,0.90],
    [-8.6,0.40,-8.8,1.55,1.12],
    [7.2,1.15,-4.5,1.65,1.05],
    [7.4,1.18,2.2,1.55,1.00],
    [0.8,0.92,-9.6,1.50,1.02],
    [-4.8,0.82,-9.8,1.45,0.92],
    [-11.2,0.58,-3.6,1.42,0.88],
    [-11.0,0.48,2.0,1.38,0.82],
  ]){
    shrub(sx,sy,sz,sr,sh);
  }
  coreMatrices.forEach((list,ci)=>{
    if(!list.length) return;
    const im=new T.InstancedMesh(bushCoreGeo,scrubCores[ci],list.length);
    list.forEach((m,i)=>im.setMatrixAt(i,m));
    ground.add(im);
  });
  if(!far&&sprayMatrices.length){
    const im=new T.InstancedMesh(bushSprayGeo,scrubLeaf,sprayMatrices.length);
    sprayMatrices.forEach((m,i)=>im.setMatrixAt(i,m));
    ground.add(im);
  }

  // ---------------------------------------------------------------------------
  // 7. ATTACH CLOSE-ONLY BLENDER SCULPTS, PROCEDURAL TEXTURES & VERIFIED SIGNAGE
  // ---------------------------------------------------------------------------
  if(!far&&window.cdCloseDetails){
    window.cdCloseDetails(kit,{
      Y0,
      mats:{lime,corniceWhite,lanternWhite,granite,rubble,rock,concrete,fanlightIron}
    });
  }

  // ---------------------------------------------------------------------------
  // 8. VIEWER CAMERAS & NIGHT BEACON TOGGLE
  // ---------------------------------------------------------------------------
  const views={
    orbit:{
      target:[0.0,6.6,0.4],theta:0.52,phi:1.18,distance:27,fieldOfView:38,
      mobile:{target:[0.0,6.4,0.4],theta:0.52,phi:1.18,distance:32,fieldOfView:42}
    },
    doorway:{
      target:[0.0,5.9,2.2],theta:0.06,phi:1.45,distance:13.0,fieldOfView:45,
      mobile:{target:[0.0,5.9,2.2],theta:0.06,phi:1.45,distance:15.2,fieldOfView:46}
    },
    fanlight:{
      target:[0.0,5.55,2.22],theta:0.03,phi:1.52,distance:2.85,fieldOfView:42,
      mobile:{target:[0.0,5.55,2.22],theta:0.03,phi:1.52,distance:3.3,fieldOfView:44}
    },
    lantern:{
      target:[0.0,12.55,0.0],theta:-1.18,phi:1.24,distance:7.8,fieldOfView:40,
      mobile:{target:[0.0,12.55,0.0],theta:-1.18,phi:1.24,distance:9.2,fieldOfView:42}
    },
    terrace:{
      target:[-2.2,6.6,-1.6],theta:-2.28,phi:1.40,distance:25.0,fieldOfView:40,
      mobile:{target:[-2.2,6.6,-1.6],theta:-2.28,phi:1.40,distance:29.5,fieldOfView:42}
    },
    headland:{
      target:[-0.6,6.4,-0.8],theta:2.28,phi:1.24,distance:29,fieldOfView:38,
      mobile:{target:[-0.6,6.4,-0.8],theta:2.28,phi:1.24,distance:34,fieldOfView:42}
    },
    roof:{
      target:[-1.2,4.0,0.4],theta:0.18,phi:0.18,distance:31,fieldOfView:40,
      mobile:{target:[-1.2,4.0,0.4],theta:0.18,phi:0.18,distance:36,fieldOfView:42}
    },
    night:{
      target:[0.0,7.4,0.4],theta:0.62,phi:1.22,distance:25,fieldOfView:38,
      lightScale:[0.32,0.38,0.54],exposure:1.12,
      note:"1975 年自動化海事 158 號白燈 · 拖曳旋轉",
      mobile:{target:[0.0,7.2,0.4],theta:0.62,phi:1.22,distance:30,fieldOfView:42}
    }
  };

  const out=done(views);
  out.userData.setPreviewView=id=>{
    const night=id==="night";
    beaconCore.emissiveIntensity=night?3.6:0.18;
    if(beaconLight) beaconLight.intensity=night?26:0;
    if(glowSprite) glowSprite.material.opacity=night?0.88:0.0;
    if(hk.strength) hk.strength.value=night?0.16:1.0;
  };
  return out;
};
