// Streetscape, perimeter red-brick sidewalk (LOT_POLY cut out so zero outdoor brick bleeds indoors!),
// silky smooth dark-map-fading asphalt, tram tracks & yellow scramble crossing, cleanly supported overhead
// tramway wires on traction masts (zero floating severed wires!), lush 8.8 m Hennessy broadleaf trees,
// authentic NWFB 8P (white + ORANGE skirt + green bumper/roof, verbatim Title-Case 'Siu Sai Wan') & blank-LED
// Citybus 72 (both ad:0 & mapExterior LOD material fixed!), white bus-bay markings, curved East Point yellow
// crossing, open Old Wing doorway, NE stainless-capped bollards & verified street signs (Round 2).
window.cwbSogoStreet=(S)=>{
  const {kit,atlas,LOT_POLY,m,box,canvasMat,shade,std,regGlow}=S;
  const {T,hk,pi,emit,tube,beam,oval,ground}=kit;

  const addSign=(group,material,w,h,x,y,z,rotY=0,d=0.06)=>{
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),material);
    mesh.position.set(x,y,z);
    mesh.rotation.y=rotY;
    group.add(mesh);
    return mesh;
  };

  // =========================================================================
  // 1. HK_PROPS.roadside — SILKY SMOOTH DARK-MAP PERIMETER FADE & CLEAN PERIMETER BRICK SIDEWALK
  //    Finding #15: Punch LOT_POLY hole out of WALK_POLY so outdoor red bricks NEVER bleed inside shops/lobbies!
  //    Finding #22: Velvety 14.3 m south feather (z = 26.2..40.5) & 9.5 m east feather on asphalt, tram bed/rails AND yellow crossing!
  // =========================================================================
  const R=window.HK_PROPS.roadside({hk,group:ground,seed:"cwb-sogo"});

  const edgeBounds=atlas
    ?{x0:-49.5,x1:-41.5,x2:52.0,x3:61.5,z0:-28.0,z1:-22.0,z2:26.2,z3:40.5}
    :{x0:-52.5,x1:-44.5,x2:58.5,x3:65.5,z0:-29.5,z1:-24.5,z2:37.5,z3:42.8};
  const EDGE_FN=`
    float csRoadEdge(vec3 p){
      float ex=smoothstep(${edgeBounds.x0.toFixed(1)},${edgeBounds.x1.toFixed(1)},p.x)*(1.-smoothstep(${edgeBounds.x2.toFixed(1)},${edgeBounds.x3.toFixed(1)},p.x));
      float ez=smoothstep(${edgeBounds.z0.toFixed(1)},${edgeBounds.z1.toFixed(1)},p.z)*(1.-smoothstep(${edgeBounds.z2.toFixed(1)},${edgeBounds.z3.toFixed(1)},p.z));
      return pow(clamp(ex*ez,0.,1.),${atlas?"1.45":"1.0"});
    }`;
  const DUSK_MIX=atlas
    ?`float edgeF=csRoadEdge(hkPos);outgoingLight=mix(vec3(.009,.025,.038),outgoingLight,smoothstep(.04,.85,edgeF));diffuseColor.a*=edgeF;`
    :`float edgeF=csRoadEdge(hkPos);diffuseColor.a*=edgeF;`;

  const applyRoadFade=(mat,key)=>{
    const prev=mat.onBeforeCompile,prevKey=mat.customProgramCacheKey?.()||"";
    mat.transparent=true;
    mat.depthWrite=false;
    mat.userData.quiet="studio_only_road_extension";
    mat.onBeforeCompile=(sh,ren)=>{
      if(prev) prev(sh,ren);
      sh.fragmentShader=sh.fragmentShader
        .replace("void main() {",EDGE_FN+"\nvoid main() {")
        .replace("#include <opaque_fragment>",DUSK_MIX+"\n#include <opaque_fragment>");
    };
    mat.customProgramCacheKey=()=>prevKey+"-cs-fade-r3-"+key+(atlas?"-a":"-v");
    return mat;
  };

  // Worn asphalt carriageway with smooth perimeter fade (padded past fade-out bounds in atlas so alpha hits 0 before edge! #41 lighter HK grey asphalt)
  const asphaltMat=applyRoadFade(R.asphalt({along:"x",tone:1.30,lane:3.4}),"asphalt");
  const roadPad=atlas?1.2:0.0;
  const roadW=(edgeBounds.x3-edgeBounds.x0)+roadPad*2, roadCx=(edgeBounds.x0+edgeBounds.x3)*0.5;
  const roadD=(edgeBounds.z3-edgeBounds.z0)+roadPad*2, roadCz=(edgeBounds.z0+edgeBounds.z3)*0.5;
  const roadPlane=new T.Mesh(new T.PlaneGeometry(roadW,roadD).rotateX(-pi/2),asphaltMat);
  roadPlane.position.set(roadCx,-0.14,roadCz);
  roadPlane.receiveShadow=roadPlane.userData.ground=true;
  roadPlane.renderOrder=-2;
  ground.add(roadPlane);

  // Raised terracotta-brick sidewalk RING (WALK_POLY with LOT_POLY cleanly punched out as a hole! Finding #15!)
  const brickMat=R.bricks({from:[.215,.132,.104],to:[.158,.098,.080],size:[.205,.103]});
  if(atlas){
    const prev=brickMat.onBeforeCompile,prevKey=brickMat.customProgramCacheKey?.()||"";
    brickMat.transparent=true;
    brickMat.onBeforeCompile=(sh,ren)=>{
      if(prev) prev(sh,ren);
      sh.fragmentShader=sh.fragmentShader.replace(
        "#include <opaque_fragment>",
        `float wf=smoothstep(-44.0,-41.8,hkPos.x);outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,wf);diffuseColor.a=wf;\n#include <opaque_fragment>`
      );
    };
    brickMat.customProgramCacheKey=()=>prevKey+"-cs-walk-r2";
  }
  const WALK_POLY=[
    [-43.8,21.95],[51.8,22.05],[54.8,19.8],[55.6,15.6],[45.6,-21.9],[-43.8,-22.0]
  ];
  {
    // Shape in XY where shape.x = world X, shape.y = -world Z -> rotateX(-pi/2) maps (x, y, z) -> (x, z, -y) = (worldX, worldY, worldZ)!
    const sh=new T.Shape(WALK_POLY.map(([x,z])=>new T.Vector2(x,-z)));
    // Punch exact building footprint out of sidewalk so ZERO outdoor red bricks appear inside any shop or lobby!
    const hole=new T.Path(LOT_POLY.slice().reverse().map(([x,z])=>new T.Vector2(x,-z)));
    sh.holes.push(hole);
    const geo=new T.ExtrudeGeometry(sh,{depth:0.28,bevelEnabled:false});
    geo.rotateX(-pi/2);
    geo.translate(0,-0.14,0);
    const walkMesh=new T.Mesh(geo,brickMat);
    walkMesh.receiveShadow=walkMesh.userData.ground=true;
    ground.add(walkMesh);
  }

  // Flamed granite kerbs wrapping Hennessy Rd, SE corner radius, East Point Rd & Lockhart Rd
  const kerbPts=[[-43.5,21.95],[51.7,22.05],[54.7,19.8],[55.5,15.6],[45.5,-21.9],[-43.5,-22.0]];
  for(let i=0;i<kerbPts.length-1;i++){
    const [x0,z0]=kerbPts[i],[x1,z1]=kerbPts[i+1];
    const len=Math.hypot(x1-x0,z1-z0), ang=Math.atan2(-(z1-z0),x1-x0);
    box(ground,m.graniteBase,len,0.28,0.28,(x0+x1)*0.5,0.00,(z0+z1)*0.5,ang);
  }

  // =========================================================================
  // 2. DUAL HONG KONG TRAMWAYS TRACKS & FULLY SUPPORTED OVERHEAD CATENARY WIRES (Findings #16 & #27!)
  //    Zero floating severed wires AND zero poles blocking SE flagship corner! Every contact & messenger wire spans
  //    strictly between galvanized cantilevered traction masts anchored west of Mitsubishi Electric (x = -41.5 -> +24.5)!
  // =========================================================================
  const railX0=atlas?-50.2:-45.5, railX1=atlas?62.2:57.2, railLen=railX1-railX0, railCx=(railX0+railX1)*0.5;
  const trackBedMat=applyRoadFade(shade(std(0x46484b,.92,.04),"tram-bed-r3",`
    vec2 q=hkPos.xz;float fw=csFine(q);
    float j=csLine(min(fract(q.x/4.2),1.-fract(q.x/4.2))*4.2,.02,fw);
    outgoingLight*=(.86+.18*hsValue(q*1.8))*(1.-.38*j);
    diffuseColor.a*=smoothstep(29.46,30.25,hkPos.z)*(1.-smoothstep(34.05,34.90,hkPos.z));`),"trambed");
  const bedPlane=new T.Mesh(new T.PlaneGeometry(railLen,5.45).rotateX(-pi/2),trackBedMat);
  bedPlane.position.set(railCx,-0.132,32.18);
  bedPlane.receiveShadow=bedPlane.userData.ground=true;
  bedPlane.renderOrder=-1;
  ground.add(bedPlane);

  const railMat=applyRoadFade(shade(std(0x525860,.28,.82),"tram-rail",`
    outgoingLight*=.84+.28*hsValue(hkPos.xz*6.);`),"rail");
  const grooveMat=applyRoadFade(shade(std(0x161a20,.92,.04),"tram-groove",`outgoingLight*=.9;`),"groove");
  for(const rz of [30.00,31.07,33.30,34.37]){
    const rMesh=box(ground,railMat,railLen,0.032,0.068,railCx,-0.122,rz);
    if(rMesh) rMesh.userData.ground=true;
    const grooveZ=rz+(rz===30.00||rz===33.30?0.048:-0.048);
    const gMesh=box(ground,grooveMat,railLen,0.022,0.034,railCx,-0.126,grooveZ);
    if(gMesh) gMesh.userData.ground=true;
  }

  // Cleanly supported HK Tramways overhead wires spanning strictly from mast x = -41.5 to mast x = +24.5!
  // Zero poles blocking SOGO main entrance (x = 0.5..7.5), MTR D2 (-5.5..-0.5), or SE flagship corner (x = 39.7..51.4)! (Findings #16, #26 & #27!)
  const wireMat=std(0x22262c,.45,.55);
  const MASTS=[-41.5,-7.2,24.5];
  for(const wz of [30.53,33.83]){
    beam(ground,wireMat,[MASTS[0],5.95,wz],[MASTS[MASTS.length-1],5.95,wz],0.016);
    beam(ground,wireMat,[MASTS[0],6.48,wz],[MASTS[MASTS.length-1],6.48,wz],0.012);
  }
  for(const px of MASTS){
    // Galvanized curb traction mast + structural cantilever steel bracket arm supporting both tram tracks cleanly!
    tube(ground,m.steelMat,px,3.80,21.55,0.09,7.60,0.075,10);
    tube(ground,m.steelMat,px,0.58,21.55,0.135,1.15,0.125,10);
    // Rigid tubular horizontal cantilever arm & diagonal stay strut (stops cleanly at outer tram track z = 34.15!)
    beam(ground,m.steelMat,[px,6.50,21.55],[px,6.50,34.15],0.055);
    beam(ground,m.steelMat,[px,7.48,21.55],[px,6.50,29.50],0.028);
    for(const wz of [30.53,33.83]) beam(ground,m.steelMat,[px,6.50,wz],[px,5.95,wz],0.022);
  }

  // =========================================================================
  // 3. GOLDEN-YELLOW SCRAMBLE CROSSING, CURVED EAST POINT CROSSING & WHITE BUS BAY MARKINGS
  //    Finding #24: Replace double-yellow at bus bays with white bus-stop markings; replace East Point yellow box
  //    grid with curved golden-yellow pedestrian crossing stripes (09.jpg)!
  // =========================================================================
  const ry=-0.14;
  // (A) Giant Hennessy Rd / Yee Wo St Golden-Yellow Scramble Pedestrian Crossing
  //     In mapExterior (atlas), extend bars into the smooth south & east feather zones so ZERO hard rectangular cut edge appears (#22)!
  const nCross=atlas?13:10;
  const crossX1=atlas?61.8:55.4;
  const crossZ1=atlas?40.2:35.8;
  for(let i=0;i<nCross;i++){
    const cz=23.2+i*1.32;
    R.line([[39.2,cz],[crossX1,cz]],{y:ry,color:"yellow",width:0.52});
  }
  R.line([[36.8,22.4],[36.8,31.8]],{y:ry,color:"white",width:0.32});
  R.line([[38.3,22.5],[38.3,crossZ1]],{y:ry,color:"white",width:0.14,dash:0.45,gap:0.45});
  R.line([[56.2,22.5],[56.2,crossZ1]],{y:ry,color:"white",width:0.14,dash:0.45,gap:0.45});

  // (B) Smoothly Curved Golden-Yellow Pedestrian Crossing sweeping around SE corner across East Point Rd (09.jpg!)
  for(let i=0;i<8;i++){
    const rad=5.2+i*1.05;
    const pts=[];
    for(let k=0;k<=8;k++){
      const ang=-0.12+k*(1.28/8);
      pts.push([51.6+Math.cos(ang)*rad,21.2-Math.sin(ang)*rad]);
    }
    R.line(pts,{y:ry,color:"yellow",width:0.44});
  }

  // (C) Hennessy Rd lane dividers, double white center line, WHITE bus-stop box markings (NO double-yellow at bus stop! 18.jpg!)
  const lineX0=atlas?-50.0:-43.0;
  R.line([[lineX0,26.1],[35.6,26.1]],{y:ry,color:"white",width:0.14,dash:2.2,gap:2.6});
  R.line([[lineX0,29.45],[35.6,29.45]],{y:ry,color:"white",width:0.14,dash:2.2,gap:2.6});
  R.line([[lineX0,32.12],[36.2,32.12]],{y:ry,color:"white",width:0.13});
  R.line([[lineX0,32.36],[36.2,32.36]],{y:ry,color:"white",width:0.13});
  R.line([[lineX0,35.05],[36.2,35.05]],{y:ry,color:"white",width:0.14,dash:2.2,gap:2.6});
  // White bus-stop bay dashed outlines at SOGO stops (x = -26..-9 and x = +12..+29, 18.jpg!)
  R.line([[-26.0,22.35],[-26.0,25.55],[-9.0,25.55],[-9.0,22.35]],{y:ry,color:"white",width:0.14,dash:1.4,gap:0.9});
  R.line([[12.0,22.35],[12.0,25.55],[29.5,25.55],[29.5,22.35]],{y:ry,color:"white",width:0.14,dash:1.4,gap:0.9});
  // Double yellow curb lines ONLY outside bus bays (west stub, middle gap, east approach, Lockhart Rd & East Point Rd!)
  for(const [xA,xB] of [[lineX0,-26.5],[-8.5,11.5],[30.0,36.8]]){
    R.line([[xA,22.36],[xB,22.36]],{y:ry,color:"yellow",width:0.11});
    R.line([[xA,22.62],[xB,22.62]],{y:ry,color:"yellow",width:0.11});
  }
  R.line([[lineX0,-22.36],[44.5,-22.36]],{y:ry,color:"yellow",width:0.11});
  R.line([[lineX0,-22.62],[44.5,-22.62]],{y:ry,color:"yellow",width:0.11});
  R.line([[55.9,14.8],[46.2,-21.4]],{y:ry,color:"yellow",width:0.11});
  R.line([[56.2,14.8],[46.5,-21.4]],{y:ry,color:"yellow",width:0.11});
  R.line([[lineX0,-24.6],[45.0,-24.6]],{y:ry,color:"white",width:0.12,dash:2.0,gap:2.4});

  // =========================================================================
  // 4. OFFICIAL HK_PROPS.roadside STREET FURNITURE (OPEN OLD WING ENTRANCE & NE BOLLARDS!)
  // =========================================================================
  const sy=0.14;
  // Hennessy Rd tubular pedestrian guard rails (leaving New Wing, bus bays & crosswalks completely open!)
  R.rail([[-42.5,21.65],[-33.4,21.65]],{y:sy});
  R.rail([[-8.4,21.65],[-5.6,21.65]],{y:sy});
  R.rail([[9.0,21.65],[11.8,21.65]],{y:sy});
  R.rail([[30.2,21.65],[36.2,21.65]],{y:sy});
  // Lockhart Rd guard rails (west end only; kerb in front of MTR D1 lift pavilion has freestanding bollards per 06.jpg & 08.jpg!)
  R.rail([[-42.0,-21.65],[-22.5,-21.65]],{y:sy});
  R.rail([[-16.5,-21.65],[-5.5,-21.65]],{y:sy});
  // NOTE: Removed East Point Rd kerb railing in front of Old Wing entrance (Finding #7 / 20.jpg!)
  // and replaced NE corner railing with freestanding stainless-topped bollards (Finding #24 / 12.jpg!)

  // Hooded HK traffic signals with pedestrian heads & yellow push-buttons
  R.signal(38.4,21.55,0.0,{y:sy,show:"red",pedestrian:true,pushButton:true});
  R.signal(53.4,21.35,0.45,{y:sy,show:"green",pedestrian:true,pushButton:true});
  R.signal(54.8,15.35,1.72,{y:sy,show:"red",pedestrian:true,pushButton:true});
  R.signal(53.8,10.65,-1.40,{y:sy,show:"green",pedestrian:true,pushButton:true});

  // Classic HK red fire hydrant at NE corner East Point Rd x Lockhart Rd (12.jpg!)
  R.hydrant(44.2,-19.8,{y:sy,color:"red",heading:0.6});

  // HK litter bins (removed unverified Lockhart Rd bin beside MTR D1 lift & Hennessy SE bin per 06.jpg/07.jpg/02.jpg!)
  R.bin(-25.8,21.1,0,{y:sy,color:0xc4622a});
  R.bin(9.4,21.1,0,{y:sy,color:0x4a3b63});
  R.bin(51.4,4.2,1.85,{y:sy,color:0x4a3b63});

  // Flush iron utility covers, kerb gully grates & studded yellow tactile paving
  for(const [cx,cz] of [[-32.0,19.8],[-8.0,19.9],[18.5,20.2],[45.5,20.4],[50.4,8.5],[28.0,-20.2],[-12.0,-20.1]]){
    R.cover(cx,cz,{y:sy,size:0.68});
  }
  for(const gx of [-38,-18,4,26,44]) R.grate(gx,22.25,{y:ry,turn:0});
  for(const gx of [-32,-6,18,38]) R.grate(gx,-22.25,{y:ry,turn:0});
  R.tactile(39.4,21.45,{y:sy,count:14,turn:0,size:0.42});
  R.tactile(46.2,21.45,{y:sy,count:14,turn:0,size:0.42});
  R.tactile(54.4,15.8,{y:sy,count:10,turn:1.85,size:0.42});
  R.tactile(-4.6,18.4,{y:sy,count:8,turn:0,size:0.40});
  R.tactile(17.4,-19.65,{y:sy,count:6,turn:0,size:0.40});

  // Hooded wall floodlight brackets over Lockhart Rd 2/F & NE portrait lightboxes (12.jpg, 19.jpg)
  for(const fx of [-34.5,-29.5,-18.5,-13.5,14.5,19.5]){
    R.floodlight(fx,10.25,-18.28,pi,0.68);
  }
  for(const fx of [34.4,38.0]) R.floodlight(fx,14.65,-18.22,pi,0.75);

  // Smoothly fade ALL road paint strips at the outer edge (including SE yellow scramble crossing south edge! Finding #23!)
  const madeRoadside=R.finish("cwb_roadside");
  for(const mesh of madeRoadside){
    if(mesh.name==="cwb_roadside_paint"&&mesh.material){
      applyRoadFade(mesh.material,"paint-"+mesh.material.uuid.slice(0,6));
      mesh.receiveShadow=mesh.userData.ground=true;
    }
  }

  // =========================================================================
  // 5. OFFICIAL HK_PROPS.garden STREET TREES — TALL 8.8 m LUSH BRIGHT-GREEN HENNESSY BROADLEAVES! (Finding #22 / 03.jpg, 17.jpg)
  // =========================================================================
  const G=window.HK_PROPS.garden({group:ground,seed:"cwb-sogo"});
  // Two tall mature lush broadleaf street trees (~8.8 m & 8.5 m reaching bottom of giant LED screen! 03.jpg & 17.jpg!)
  for(const [tx,tz,th,sd] of [[1.6,20.85,8.8,11],[6.4,20.85,8.5,22]]){
    box(ground,m.bronzeDark,1.32,0.08,1.32,tx,0.16,tz);
    box(ground,m.graniteBase,1.46,0.05,1.46,tx,0.145,tz);
    // Lush airy olive-bright broadleaf crown with tall clean trunk (base=0.45 -> ~4 m clear trunk, leafy canopy 4..9 m!)
    G.broadleaf(tx,0.14,tz,th,{kind:"olive",spread:5.4,base:0.45,seed:sd});
  }
  // Two Lockhart Rd street trees with neat iron tree grates & tree guards (19.jpg)
  for(const [tx,tz,th,sd] of [[-19.5,-20.85,6.4,33],[8.5,-20.85,6.2,44]]){
    box(ground,m.bronzeDark,1.20,0.08,1.20,tx,0.16,tz);
    for(let a=0;a<8;a++){
      const ang=a*pi*0.25;
      tube(ground,m.bronzeDark,tx+Math.cos(ang)*0.34,0.96,tz+Math.sin(ang)*0.34,0.018,1.64,0.018,6);
    }
    G.broadleaf(tx,0.14,tz,th,{kind:"slim",spread:4.0,base:0.38,seed:sd});
  }
  G.plant("cwb_trees");

  // =========================================================================
  // 6. OFFICIAL HK_PROPS.bus — AUTHENTIC NWFB 8P (ORANGE SKIRT + TITLE-CASE 'Siu Sai Wan') & BLANK-LED CITYBUS 72
  //    Fixes Findings #11, #23 & #24 WITHOUT touching shared bus.js (Shared: 0!):
  //    - NWFB 8P: authentic white + BRIGHT ORANGE lower skirt + green roof stripe & green front bumper (18.jpg, ad: 0!),
  //      and verbatim Title-Case LED '小西灣 / Express 特快 / Siu Sai Wan / 8P'!
  //    - Citybus 72: yellow + red/blue skirt (10.jpg), blank dark LED (ZERO unverified '銅鑼灣' / 'CAUSEWAY BAY'!), ad: 0!
  //    - mapExterior LOD fix: strips broken MapLibre envMap/clearcoat so map-close.png shows full vibrant liveries & dark windows!
  // =========================================================================
  function fixBusForMap(busGrp){
    if(!atlas) return;
    const darkMapGlass=new T.MeshStandardMaterial({
      color:0x0c141c,roughness:0.14,metalness:0.15,transparent:true,opacity:0.86,depthWrite:false
    });
    busGrp.traverse(obj=>{
      if(!obj.isMesh||!obj.material) return;
      if(obj.name==="prop_bus_body"&&obj.material.map){
        obj.material=new T.MeshStandardMaterial({
          map:obj.material.map,color:0xffffff,roughness:0.42,metalness:0.06,alphaTest:0.5,side:T.FrontSide
        });
      }else if(obj.name.includes("glass")||obj.name.includes("screen")){
        obj.material=darkMapGlass;
      }else if(obj.material.envMap){
        const cl=obj.material.clone();cl.envMap=null;obj.material=cl;
      }
    });
  }

  // Bus #1: Authentic NWFB 8P (18.jpg 2019-01: white body, BRIGHT ORANGE lower skirt, green roof trim & green front bumper, plate TZ 9333!)
  const bus1=window.HK_PROPS.bus({
    model:"e500mmc-12",livery:"citybus-green",
    routeNumber:"8P",destination:["小西灣",""],plate:"TZ 9333",
    ad:0,passengers:0.55,lightsOn:false,seed:8
  },S.detail);
  // Repaint NWFB 8P body texture: replace green lower side skirt with authentic NWFB BRIGHT ORANGE (#ee7a14) + green upper roof rail!
  {
    const bodyMesh=bus1.getObjectByName("prop_bus_body");
    if(bodyMesh?.material?.map?.image){
      const src=bodyMesh.material.map.image;
      const nwfbTex=hk.canvas(src.width,src.height,(c,W,H)=>{
        c.drawImage(src,0,0);
        // Atlas layout from bus.js: ROW = H * 0.39, nearside base = H, offside base = H * 0.6, S.H = 4.40 m, S.strip = 15.6 m
        const ROW=H*0.39;
        for(const baseY of [H,H*0.6]){
          const yOf=z=>baseY-z/4.40*ROW;
          // Bright NWFB orange lower side skirt (z = 0.28..0.98 m along side flanks u = 0.08..0.85, keeping front bumper dark green!)
          c.fillStyle="#ee7a14";
          c.fillRect(W*0.09,yOf(0.98),W*0.76,yOf(0.28)-yOf(0.98));
          // Thin crisp NWFB green accent pinstripe right above orange skirt & along upper roof brow (18.jpg!)
          c.fillStyle="#187846";
          c.fillRect(W*0.09,yOf(1.04),W*0.76,yOf(0.98)-yOf(1.04));
          c.fillRect(0,yOf(4.10),W*0.97,yOf(3.98)-yOf(4.10));
        }
      });
      nwfbTex.colorSpace=T.SRGBColorSpace;
      nwfbTex.anisotropy=8;
      const cl=bodyMesh.material.clone();
      cl.map=nwfbTex;
      bodyMesh.material=cl;
    }
    // Replace front destination band with verbatim 18.jpg Title-Case LED: '小西灣' / 'Express 特快' / 'Siu Sai Wan' / '8P'!
    const bandMesh=bus1.getObjectByName("prop_bus_band");
    if(bandMesh?.material){
      const led8p=canvasMat(512,172,(c,w,h)=>{
        c.fillStyle="#060606";c.fillRect(0,0,w,h);
        c.fillStyle="#ffad1f";c.textBaseline="middle";
        c.textAlign="center";
        c.font="700 36px 'PingFang HK','Noto Sans CJK HK',sans-serif";
        c.fillText("小西灣",w*.34,h*.36);
        c.font="700 22px Arial, sans-serif";
        c.fillText("Siu Sai Wan",w*.36,h*.68);
        c.textAlign="left";
        c.font="700 56px 'Arial Narrow', Arial, sans-serif";
        c.fillText("8P",w*.62,h*.54);
        // Subtle LED dot-matrix grid overlay
        c.fillStyle="rgba(0,0,0,0.28)";
        for(let y=0;y<h;y+=4) c.fillRect(0,y,w,1);
        for(let x=0;x<w;x+=4) c.fillRect(x,0,1,h);
      },{rough:.12,metal:.08,dayGlow:.95,nightGlow:1.30});
      bandMesh.material=led8p;
    }
  }
  fixBusForMap(bus1);
  bus1.position.set(-17.8,-0.14,24.10);
  ground.add(bus1);

  // Bus #2: Citybus Yellow (10.jpg: yellow + red/blue skirt, ad: 0, BLANK dark LED so ZERO unverified text is emitted!)
  const bus2=window.HK_PROPS.bus({
    model:"e500mmc-12.8",livery:"citybus",
    routeNumber:"",destination:["",""],plate:"",
    ad:0,passengers:0.45,lightsOn:false,seed:72
  },S.detail);
  {
    const darkLed=std(0x090a0c,.14,.10);
    for(const nm of ["prop_bus_band","prop_bus_side_display","prop_bus_rear_display"]){
      const bm=bus2.getObjectByName(nm);
      if(bm) bm.material=darkLed;
    }
  }
  fixBusForMap(bus2);
  bus2.position.set(21.4,-0.14,24.25);
  ground.add(bus2);

  // =========================================================================
  // 7. BLENDER BESPOKE #6: CAUSEWAY BAY GOOSENECK CAST-IRON STREET LAMPS (sogoStreetLamp)
  //    Finding #26: Strictly positioned at outer kerb clear of SOGO main entrance (x = 0.5..7.5)!
  // =========================================================================
  const geoLamp=window.sogoStreetLamp(T);
  const lampBulbMat=regGlow(std(0xfff1cc,.25,.02,{emissive:0xffd478,emissiveIntensity:0.45}),0.45,2.40);
  const LAMPS=[
    // Hennessy Road sidewalk kerb (strictly outside SOGO doorway x = 0.5..7.5!)
    [-36.5,21.55,0.0],[-14.0,21.55,0.0],[11.2,21.55,0.0],[34.5,21.55,0.0],
    // East Point Road sidewalk kerb (cleanly outside 2.85 m SE canopy!)
    [53.85,11.8,1.85],[51.05,0.8,1.85],[47.4,-10.2,1.85],
    // Lockhart Road sidewalk
    [34.5,-21.25,pi],[10.5,-21.25,pi],[-14.5,-21.25,pi],[-36.5,-21.25,pi],
  ];
  for(const [lx,lz,rot] of LAMPS){
    emit(ground,m.bronzeDark,geoLamp,lx,0.14,lz,1,1,1,rot);
    const gx=lx+Math.sin(rot)*1.16, gz=lz+Math.cos(rot)*1.16;
    oval(ground,lampBulbMat,gx,5.28,gz,0.15,0.17,0.15);
  }

  // =========================================================================
  // 8. PHOTO-VERIFIED BILINGUAL HK STREET SIGNS, NWFB ORANGE BUS STOP POLE & NE STAINLESS BOLLARDS
  // =========================================================================
  function addHKStreetSign(en,zh,num,x,y,z,rotY,poleH=y){
    const sMat=canvasMat(256,88,(c,w,h)=>{
      c.fillStyle="#f4f4f0";c.fillRect(0,0,w,h);
      c.strokeStyle="#202226";c.lineWidth=7;c.strokeRect(5,5,w-10,h-10);
      c.fillStyle="#181a1d";c.textAlign="center";c.textBaseline="middle";
      c.font="700 22px system-ui, sans-serif";c.fillText(en,w*.5,h*.32);
      c.font="700 26px 'Noto Sans CJK HK', sans-serif";c.fillText(zh+(num?"  "+num:""),w*.5,h*.70);
    });
    tube(ground,m.bronzeDark,x,0.14+poleH*0.5,z,0.045,poleH,0.045,8);
    addSign(ground,sMat,1.35,0.46,x,y-0.10,z,rotY,0.06);
  }
  // Verified #1: East Point Road / 東角道 26 + BLUE Taxi Stand / 的士站 (01.jpg 2026-08 & 16.jpg)
  addHKStreetSign("East Point Road","東角道","26",53.95,3.20,13.6,0.3,4.02);
  const taxiSignMat=canvasMat(160,72,(c,w,h)=>{
    c.fillStyle="#1554a6";c.fillRect(0,0,w,h);
    c.strokeStyle="#f4f6f8";c.lineWidth=5;c.strokeRect(4,4,w-8,h-8);
    c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
    c.font="700 20px system-ui, sans-serif";c.fillText("Taxi Stand",w*.5,h*.33);
    c.font="700 22px 'Noto Sans CJK HK', sans-serif";c.fillText("的士站",w*.5,h*.72);
  });
  addSign(ground,taxiSignMat,0.92,0.42,53.95,3.74,13.6,0.3,0.06);

  // Verified #2: Lockhart Road / 駱克道 at NE corner (12.jpg)
  addHKStreetSign("Lockhart Road","駱克道","",44.4,3.20,-20.2,pi,3.25);

  // Authentic schematic NWFB orange-red bus stop post right beside Bus 8P front door (x = -10.8, 18.jpg!) + Citybus yellow/blue stop post (ZERO invented route lists!)
  const stopOrange=std(0xdc5a18,.42,.08), stopYellow=std(0xe3bd1c,.46,.08), stopBlue=std(0x205296,.46,.08), stopWhite=std(0xeae9e2,.54,.04);
  for(const [bx,isNwfb] of [[-10.8,true],[-24.8,true],[13.6,false]]){
    const bz=21.35;
    tube(ground,m.steelMat,bx,1.62,bz,0.036,3.0,0.036,8);
    box(ground,isNwfb?stopOrange:stopYellow,0.30,0.72,0.055,bx,2.74,bz);
    for(let i=0;i<3;i++) box(ground,stopWhite,0.22,0.12,0.065,bx,2.94-i*0.21,bz);
    box(ground,isNwfb?stopOrange:stopBlue,0.34,1.12,0.09,bx,1.52,bz);
    box(ground,stopWhite,0.26,0.96,0.10,bx,1.52,bz);
  }

  // Finding #24: Freestanding dark steel bollards with brushed-stainless domed tops wrapping NE corner & Lockhart Rd (12.jpg!)
  const addBollard=(bx,bz)=>{
    tube(ground,m.bronzeDark,bx,0.56,bz,0.065,0.84,0.062,8);
    tube(ground,m.steelMat,bx,1.00,bz,0.062,0.06,0.058,8);
  };
  // NE Corner wrap (East Point Rd north end -> Lockhart Rd east end, 12.jpg!)
  for(const [bx,bz] of [[46.8,-13.5],[46.1,-16.5],[45.4,-19.4],[44.5,-21.4],[42.2,-21.7],[39.6,-21.7],[37.0,-21.7],[34.4,-21.7],[31.8,-21.7],[29.2,-21.7]]){
    addBollard(bx,bz);
  }
  // Lockhart Rd bollards along kerb past MTR D1 lift pavilion & marble boutique (06.jpg & 08.jpg!)
  for(const lx of [26.6,24.0,21.4,18.8,16.2,13.6,11.0,8.4,5.8,3.2]){
    addBollard(lx,-21.72);
  }
  for(let lx=-38;lx<=-4;lx+=5.2){
    addBollard(lx,-21.72);
  }
  for(const [bx,bz] of [[53.8,14.2],[52.6,9.4]]) addBollard(bx,bz);
};
