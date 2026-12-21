/* Hong Kong Science Museum (香港科學館), 2 Science Museum Road, Tsim Sha Tsui East.
 * Designed by Palmer & Turner (P&T Group), completed Nov 1990, opened 18 Apr 1991.
 * Local metres, Y up from Granville Road / Lower Piazza datum (0.0 m).
 * Upper Piazza main entrance deck sits at Y = 5.5 m (1/F).
 * With heading 138.29 deg:
 *   +Z faces 318 deg NW (Main Upper Piazza entrance portal & colonnade)
 *   -Z faces 138 deg SE (Granville Road facade & barrel-arch street entrance)
 *   +X faces 228 deg SW (Curved Lecture Hall drum, Piazza Stairs, Lower Piazza & SW Forecourt)
 *   -X faces  48 deg NE (Mechanical/service wing facing carpark & Science Museum Road)
 * Footprint verified from OSM way 56752303 & LandsD z19 orthophoto/basemap.
 */
window.buildScienceMuseum=function buildScienceMuseum(detail){
  const T=window.THREE;
  const root=new T.Group();
  const hk=window.makeHKFinishes(root,detail);
  const far=hk.far;
  const pi=Math.PI,TAU=pi*2;
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const up=v(0,1,0);
  const rand=hk.rng(19910418);

  function makeGroup(name,parent=root){
    const g=new T.Group();g.name=name;parent.add(g);return g;
  }
  const building=makeGroup("science_museum_building");
  const entrance=makeGroup("science_museum_entrance");
  const crown=makeGroup("science_museum_crown");
  const piazza=makeGroup("science_museum_piazza");
  const ground=makeGroup("science_museum_ground");
  const trees=makeGroup("science_museum_trees");
  const nightGroup=makeGroup("science_museum_night");
  nightGroup.visible=false;

  // ---- Shared unit geometries & instanced batcher ----
  const unitBox=new T.BoxGeometry(1,1,1);
  const cylCache=new Map();
  const batches=new Map();
  const dummy=new T.Object3D();

  function emit(g,m,geo,x,y,z,sx,sy,sz,rot=0){
    if(!batches.has(g))batches.set(g,new Map());
    const byM=batches.get(g);
    if(!byM.has(m))byM.set(m,new Map());
    const byG=byM.get(m);
    if(!byG.has(geo))byG.set(geo,[]);
    dummy.position.set(x,y,z);
    dummy.scale.set(sx,sy,sz);
    if(typeof rot==="number")dummy.rotation.set(0,rot,0);
    else if(rot&&rot.isQuaternion)dummy.quaternion.copy(rot);
    else if(Array.isArray(rot))dummy.rotation.set(rot[0],rot[1],rot[2]);
    dummy.updateMatrix();
    byG.get(geo).push(dummy.matrix.clone());
  }
  const box=(g,m,x,y,z,w,h,d,rot=0)=>emit(g,m,unitBox,x,y,z,w,h,d,rot);
  function cyl(g,m,x,y,z,r,h,rTop=r,segs=far?12:24,rot=0){
    const ratio=r>1e-5?(rTop/r):1;
    const key=`${segs}/${ratio.toFixed(4)}`;
    if(!cylCache.has(key))cylCache.set(key,new T.CylinderGeometry(ratio,1,1,segs));
    emit(g,m,cylCache.get(key),x,y,z,r,h,r,rot);
  }
  function rod(g,m,a,b,r,segs=far?6:10){
    const pa=v(...a),pb=v(...b),dir=pb.clone().sub(pa),len=dir.length();
    if(len<1e-4)return;
    const key=`${segs}/1.0000`;
    if(!cylCache.has(key))cylCache.set(key,new T.CylinderGeometry(1,1,1,segs));
    const q=new T.Quaternion().setFromUnitVectors(up,dir.normalize());
    emit(g,m,cylCache.get(key),(pa.x+pb.x)/2,(pa.y+pb.y)/2,(pa.z+pb.z)/2,r,len,r,q);
  }
  function beam(g,m,a,b,w,d=w){
    const pa=v(...a),pb=v(...b),dir=pb.clone().sub(pa),len=dir.length();
    if(len<1e-4)return;
    const q=new T.Quaternion().setFromUnitVectors(up,dir.normalize());
    emit(g,m,unitBox,(pa.x+pb.x)/2,(pa.y+pb.y)/2,(pa.z+pb.z)/2,w,len,d,q);
  }
  function addMesh(g,geo,m,x=0,y=0,z=0,ry=0){
    const mesh=new T.Mesh(geo,m);
    mesh.position.set(x,y,z);
    if(ry)mesh.rotation.y=ry;
    g.add(mesh);
    return mesh;
  }

  // ---- Procedural metric textures & materials ----
  const mat=(color,roughness=.78,metalness=.04,extra={})=>
    new T.MeshStandardMaterial({color,roughness,metalness,...extra});

  function mosaicTex(baseRGB,groutHex,panelHex,tileStep,panelCols,panelRows,jitter){
    return hk.canvas(512,512,(ctx,w,h)=>{
      ctx.fillStyle=groutHex;ctx.fillRect(0,0,w,h);
      const r=hk.rng(baseRGB[0]*1009+baseRGB[1]*37+tileStep);
      for(let y=0;y<h;y+=tileStep){
        for(let x=0;x<w;x+=tileStep){
          const d=(r()-.5)*jitter;
          ctx.fillStyle=`rgb(${Math.round(baseRGB[0]+d)},${Math.round(baseRGB[1]+d*.9)},${Math.round(baseRGB[2]+d*.95)})`;
          ctx.fillRect(x+.8,y+.8,tileStep-1.5,tileStep-1.5);
        }
      }
      ctx.strokeStyle=panelHex;ctx.lineWidth=3.2;
      for(let i=0;i<=panelCols;i++){
        const px=Math.round(i*w/panelCols)+.5;
        ctx.beginPath();ctx.moveTo(px,0);ctx.lineTo(px,h);ctx.stroke();
      }
      for(let j=0;j<=panelRows;j++){
        const py=Math.round(j*h/panelRows)+.5;
        ctx.beginPath();ctx.moveTo(0,py);ctx.lineTo(w,py);ctx.stroke();
      }
    });
  }

  function worldTileMat(color,tex,roughness,sx,sy,bump=.012){
    const m=mat(color,roughness,.03,far?{}:{map:tex,bumpMap:tex,bumpScale:bump});
    if(far)return m;
    tex.wrapS=tex.wrapT=T.RepeatWrapping;
    m.customProgramCacheKey=()=>`sci-tile:${sx}:${sy}`;
    m.userData.mergeable=true;
    m.onBeforeCompile=s=>{
      s.vertexShader=s.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        vec3 dim=vec3(1.0);
        #ifdef USE_INSTANCING
          dim=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        #endif
        vec3 q=position*dim;
        vec2 pl=abs(normal.y)>.58?q.xz:(abs(normal.x)>.65?q.zy:q.xy);
        vMapUv=pl/vec2(${sx.toFixed(3)},${sy.toFixed(3)});
        vBumpMapUv=vMapUv;
      `);
    };
    return m;
  }

  const pinkTileTex=far?null:mosaicTex([204,137,145],"#8f5b62","#634147",16,2,3,16);
  const sePinkTileTex=far?null:mosaicTex([193,112,116],"#7b4a4f","#523236",16,2,3,18);
  const blushTileTex=far?null:mosaicTex([230,215,219],"#b8a5aa","#7d6f74",16,2,3,12);
  const piazzaBrickTex=far?null:mosaicTex([162,113,97],"#6f4c41","#4d362e",16,4,4,16);

  const piazzaPaveTex=far?null:hk.canvas(512,512,(ctx,w,h)=>{
    ctx.fillStyle="#c9c6bf";ctx.fillRect(0,0,w,h);
    const r=hk.rng(8821);
    const cell=128;
    for(let gy=0;gy<4;gy++)for(let gx=0;gx<4;gx++){
      const x0=gx*cell,y0=gy*cell;
      const isWarm=(gx+gy)%2===0;
      ctx.fillStyle=isWarm?"#c09d93":"#cbc9c2";
      ctx.fillRect(x0+7,y0+7,cell-14,cell-14);
      ctx.strokeStyle=isWarm?"rgba(95,68,60,.28)":"rgba(90,94,96,.25)";
      ctx.lineWidth=1;
      for(let k=1;k<8;k++){
        const p=k*(cell-14)/8;
        ctx.beginPath();ctx.moveTo(x0+7+p,y0+7);ctx.lineTo(x0+7+p,y0+cell-7);ctx.stroke();
        ctx.beginPath();ctx.moveTo(x0+7,y0+7+p);ctx.lineTo(x0+cell-7,y0+7+p);ctx.stroke();
      }
      for(let i=0;i<60;i++){
        ctx.fillStyle=r()>.5?"rgba(255,255,255,.06)":"rgba(40,36,34,.06)";
        ctx.fillRect(x0+8+r()*(cell-16),y0+8+r()*(cell-16),4,4);
      }
      ctx.fillStyle="#52575b";
      ctx.fillRect(x0,y0,cell,7);ctx.fillRect(x0,y0,7,cell);
    }
  });
  if(piazzaPaveTex){piazzaPaveTex.wrapS=piazzaPaveTex.wrapT=T.RepeatWrapping;}
  const piazzaPaveMat=worldTileMat(0xe5e0d9,piazzaPaveTex,.86,10.0,10.0,.010);

  const M={
    pinkWall:worldTileMat(0xecd4d7,pinkTileTex,.76,4.5,4.4,.012),
    pinkCurved:mat(0xc9848c,.74,.03),
    sePinkWall:worldTileMat(0xead0d2,sePinkTileTex,.78,4.5,4.4,.014),
    blushWall:worldTileMat(0xf4ecee,blushTileTex,.72,4.5,4.4,.010),
    steelBlue:mat(0x638a9e,.70,.05),
    frameBlue:mat(0xa0bac7,.66,.06),
    trussBlue:mat(0x69a6c9,.40,.28),
    conePink:mat(0xedc5ca,.50,.05),
    domeWhite:mat(0xe9e4df,.58,.05),
    roofDeck:mat(0xd7d5cf,.86,.02),
    neRoofDeck:mat(0xb8b7b0,.88,.02),
    roofDark:mat(0x7c8185,.82,.06),
    plinthDark:mat(0x4a5054,.84,.05),
    darkFrame:mat(0x363d42,.50,.30),
    louver:mat(0x575f65,.60,.28),
    // Bright gleaming brushed/mirror stainless steel that reads luminous silver in both daylight & studio viewer
    chrome:mat(0xe6edf2,.22,.46),
    stainless:mat(0xd5dde3,.30,.42),
    silverRail:mat(0xdce2e7,.30,.40),
    copperBronze:mat(0xa8764f,.36,.52),
    waveWhite:mat(0xf1eee8,.46,.06),
    portalGlass:mat(0x729ab0,.18,.22,{transparent:true,opacity:.66}),
    lobbyGlass:mat(0x284350,.22,.20),
    skylightGlass:mat(0x5d8599,.20,.20),
    oculusGlass:mat(0x2b4554,.20,.22),
    interiorDark:mat(0x242b30,.90,.02),
    interiorWarm:mat(0xebd8b4,.62,.02,{emissive:0xffd596,emissiveIntensity:.38}),
    piazzaBrick:worldTileMat(0xe6cfc6,piazzaBrickTex,.84,2.8,2.2,.016),
    piazzaPave:piazzaPaveMat,
    podiumEdge:mat(0x9a9992,.82,.03),
    graniteStep:mat(0xc2c1bb,.84,.02),
    graniteCurb:mat(0x6f7376,.82,.03),
    creamCurb:mat(0xdcd5c8,.80,.02),
    balusterCream:mat(0xdcd0be,.78,.02),
    balusterBase:mat(0x7e4a3f,.84,.02),
    asphalt:mat(0x4b5154,.94,.02),
    roadMark:mat(0xd6d3c8,.82,.01),
    grass:mat(0x59793d,.92,.01),
    hedgeBright:mat(0x82a740,.86,.01),
    hedgeMid:mat(0x5d8339,.88,.01),
    hedgeDark:mat(0x3f6132,.90,.01),
    crotonRed:mat(0x954630,.86,.01),
    bark:mat(0x645242,.94,.01),
    paperbark:mat(0xc2b29d,.90,.01),
    foliage:[0x426635,0x587f3d,0x6e9144,0x355832].map(c=>mat(c,.88,.01)),
    canopySpray:mat(0x567c3a,.88,.01,{vertexColors:true,side:T.DoubleSide}),
    yellowCollar:mat(0xd1a73b,.48,.22),
    nightGlow:new T.MeshBasicMaterial({color:0xffe4b0,transparent:true,opacity:.86,depthWrite:false}),
    nightConeGlow:new T.MeshBasicMaterial({color:0xffd4c8,transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide}),
    nightBeam:new T.MeshBasicMaterial({color:0xa8deff,transparent:true,opacity:.45,depthWrite:false}),
  };

  hk.glass("portal",M.portalGlass,.60,22,1.45);
  hk.glass("lobby",M.lobbyGlass,.50,24,1.65);
  hk.glass("skylight",M.skylightGlass,.56,24,1.50);
  hk.glass("oculus",M.oculusGlass,.58,30,1.40);
  hk.satin(M.chrome,.44);
  hk.satin(M.stainless,.36);
  hk.satin(M.silverRail,.30);
  hk.satin(M.copperBronze,.34);
  hk.satin(M.trussBlue,.22);
  hk.masonry(M.steelBlue,2.25,1.2,1);
  hk.masonry(M.frameBlue,2.25,1.4,1);
  hk.masonry(M.pinkCurved,.9,.6,1);
  hk.masonry(M.graniteStep,1.2,.45,1);
  hk.masonry(M.podiumEdge,1.8,1.1,1);

  // ---- Vector signage helpers ----
  function makeSignPlane(parent,w,h,paint,x,y,z,ry=0){
    const tex=hk.canvas(1024,Math.max(128,Math.round(1024*h/w)),paint);
    tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
    const plane=new T.Mesh(
      new T.PlaneGeometry(w,h),
      new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false})
    );
    plane.position.set(x,y,z);
    plane.rotation.y=ry;
    parent.add(plane);
    return plane;
  }

  function drawMuseumLogo(ctx,cx,cy,size){
    ctx.save();
    ctx.translate(cx,cy);
    ctx.fillStyle="#c92e36";
    ctx.beginPath();
    ctx.moveTo(0,-size*.55);
    ctx.lineTo(size*.54,size*.42);
    ctx.lineTo(-size*.54,size*.42);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle="#eef2f4";
    ctx.beginPath();
    ctx.arc(0,size*.42,size*.27,pi,0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle="#e97e24";ctx.lineWidth=size*.09;ctx.lineCap="round";
    ctx.beginPath();ctx.arc(0,size*.08,size*.44,-0.35,1.65);ctx.stroke();
    ctx.fillStyle="#d82b33";
    ctx.beginPath();ctx.arc(-size*.32,-size*.22,size*.10,0,TAU);ctx.fill();
    ctx.restore();
  }

  const Y1=5.50;      // 1/F Upper Piazza deck & Main Entrance floor
  const YROOF=22.60;  // Main roof parapet level (22m Energy Machine fits inside)

  // =========================================================================
  // 1. CENTRAL MAIN EXHIBITION BLOCK (x: -18.0 .. +22.5, z: -20.1 .. +20.1)
  // =========================================================================
  box(building,M.interiorDark,2.25,11.0,0,40.0,22.0,37.8);
  box(building,M.roofDeck,2.25,YROOF-.35,0,40.5,.7,40.2);

  // ---- NW (+Z = +20.1) Main Upper Piazza Facade ----
  box(building,M.interiorWarm,2.25,Y1+2.35,18.2,39.6,4.4,1.2);
  if(!far){
    for(let lx=-14;lx<=19;lx+=6.5){
      cyl(building,M.frameBlue,lx,Y1+2.35,18.9,.32,4.5,undefined,12);
    }
    for(const tx of [2.5,7.5]){
      box(building,M.silverRail,tx,Y1+2.5,17.2,1.6,4.2,1.6);
    }
  }
  box(building,M.lobbyGlass,2.25,Y1+2.35,19.65,40.2,4.7,.16);
  for(let mx=-18;mx<=22.5;mx+=2.25){
    box(building,M.darkFrame,mx,Y1+2.35,19.76,.09,4.7,.14);
  }
  for(const my of [Y1+2.5,Y1+3.7,Y1+4.65]){
    box(building,M.darkFrame,2.25,my,19.76,40.5,.09,.14);
  }
  // Automatic glass lobby entrance doors centered behind the Main Portal (x=+11.5)
  box(building,M.darkFrame,11.5,Y1+1.55,19.86,6.4,3.1,.22);
  box(building,M.interiorWarm,11.5,Y1+1.45,19.4,5.6,2.8,.4);
  for(const dx of [9.6,11.5,13.4])box(building,M.chrome,dx,Y1+1.45,19.95,.07,2.85,.12);

  // Horizontal steel-blue concrete structural spandrel beams on NW facade (01.jpg & dhk01.jpg)
  for(const [by,bh] of [[10.65,1.15],[16.30,1.20],[22.05,1.45]]){
    box(building,M.steelBlue,2.25,by,19.92,40.6,bh,.68);
  }
  // 2/F Pale blush-cream tiled band & 3/F Warm dusty rose-pink tiled band
  box(building,M.blushWall,2.25,13.48,19.85,40.4,4.52,.45);
  box(building,M.pinkWall,2.25,19.12,19.85,40.4,4.46,.45);
  if(!far){
    for(let rx=-13.5;rx<=18.0;rx+=4.5){
      box(building,M.darkFrame,rx,13.48,20.09,.05,4.45,.06);
      box(building,M.darkFrame,rx,19.12,20.09,.05,4.42,.06);
    }
    box(building,M.silverRail,2.25,YROOF+.95,19.95,40.4,.06,.06);
    box(building,M.silverRail,2.25,YROOF+.50,19.95,40.4,.04,.04);
    for(let rx=-17.5;rx<=22.0;rx+=2.4)box(building,M.silverRail,rx,YROOF+.48,19.95,.05,.96,.05);
  }

  // ---- SE (-Z = -20.1) Granville Road Facade (05.jpg & 13.jpg) ----
  // Split G/F charcoal plinth around the real open 6.8m recessed entrance vestibule (x=+1.6..+8.4)
  box(building,M.plinthDark,-8.2,2.45,-19.1,19.6,4.9,1.8);
  box(building,M.plinthDark,15.45,2.45,-19.1,14.1,4.9,1.8);
  box(building,M.plinthDark,5.0,4.55,-19.1,6.8,.70,1.8);
  // G/F street entrance recessed glazed lobby behind barrel-arch canopy (x=+5.0, genuine depth to z=-19.35!)
  box(building,M.interiorWarm,5.0,2.1,-18.3,6.6,4.0,.8);
  box(building,M.lobbyGlass,5.0,2.1,-19.35,6.8,4.1,.16);
  for(let mx=2.0;mx<=8.0;mx+=1.5)box(building,M.chrome,mx,2.1,-19.44,.08,4.1,.14);
  for(const px of [-15.5,-9.5,-3.5,11.5,17.5]){
    box(building,M.plinthDark,px,2.45,-19.75,.95,4.9,.95);
  }
  for(const lx of [-13.0,-7.0,14.5]){
    box(building,M.louver,lx,2.1,-19.95,1.8,3.6,.22);
    if(!far)for(let ly=.6;ly<=3.6;ly+=.24)box(building,M.darkFrame,lx,ly,-20.08,1.7,.05,.08);
  }
  for(const [by,bh] of [[5.25,1.15],[10.80,1.15],[16.35,1.18],[22.05,1.45]]){
    box(building,M.steelBlue,2.25,by,-19.92,40.6,bh,.68);
  }
  box(building,M.sePinkWall,2.25,8.02,-19.85,40.4,4.42,.45);
  box(building,M.sePinkWall,2.25,13.58,-19.85,40.4,4.42,.45);
  box(building,M.sePinkWall,2.25,19.15,-19.85,40.4,4.42,.45);
  if(!far){
    for(let rx=-13.5;rx<=18.0;rx+=4.5){
      for(const cy of [8.02,13.58,19.15]){
        box(building,M.darkFrame,rx,cy,-20.09,.05,4.36,.06);
      }
    }
  }

  // =========================================================================
  // 2. TWIN EXPOSED STRUCTURAL PORTAL FRAMES (x=-22.5..-18.0 & x=+22.5..+27.5)
  // =========================================================================
  // ---- NE Portal Frame Zone (x: -22.5 .. -18.0) ----
  box(building,M.interiorDark,-20.25,10.9,0,4.5,21.8,37.2);
  box(building,M.roofDeck,-20.25,YROOF-.35,0,4.5,.7,40.0);
  for(const px of [-22.15,-18.35]){
    box(building,M.frameBlue,px,13.8,19.85,.92,27.6,1.05);
    box(building,M.frameBlue,px,13.8,-19.85,.92,27.6,1.05);
    box(building,M.frameBlue,px,27.0,15.5,.88,1.15,9.6);
    box(building,M.frameBlue,px,27.0,-15.5,.88,1.15,9.6);
    box(building,M.frameBlue,px,24.8,11.1,.85,4.6,.95);
    box(building,M.frameBlue,px,24.8,-11.1,.85,4.6,.95);
  }
  for(const pz of [19.85,-19.85]){
    box(building,M.frameBlue,-20.25,27.0,pz,4.72,1.18,1.05);
    for(const fy of [5.25,10.75,16.30,22.05]){
      box(building,M.frameBlue,-20.25,fy,pz,4.72,1.10,.92);
    }
  }
  box(building,M.lobbyGlass,-20.25,14.2,18.75,3.4,15.5,.18);
  for(const mx of [-21.1,-20.25,-19.4])box(building,M.darkFrame,mx,14.2,18.88,.08,15.5,.14);
  // Twin gleaming vertical stainless exhaust flues on SE side (05.jpg right & 13.jpg!)
  box(building,M.plinthDark,-20.25,11.0,-18.2,3.6,21.6,.8);
  for(const fx of [-21.0,-19.5]){
    cyl(building,M.chrome,fx,14.4,-19.4,.46,20.4,undefined,far?10:18);
    if(!far){
      for(let cy=6.5;cy<=23.5;cy+=3.2)cyl(building,M.darkFrame,fx,cy,-19.4,.50,.10,undefined,14);
    }
  }

  // ---- SW Portal Frame & Sawtooth Skylight Zone (x: +22.5 .. +27.5) ----
  box(building,M.interiorDark,25.0,10.9,0,5.0,21.8,37.0);
  box(building,M.roofDeck,25.0,YROOF-.35,0,5.0,.7,39.8);
  for(const px of [22.85,27.15]){
    box(building,M.frameBlue,px,14.1,19.85,.95,28.2,1.08);
    box(building,M.frameBlue,px,13.6,-19.85,.95,27.2,1.08);
    box(building,M.frameBlue,px,27.55,15.2,.92,1.22,10.2);
    box(building,M.frameBlue,px,25.0,10.5,.90,5.2,.96);
  }
  box(building,M.frameBlue,25.0,27.55,19.85,5.25,1.25,1.08);
  box(building,M.frameBlue,25.0,26.8,-19.85,5.25,1.15,1.08);
  for(const fy of [10.75,16.30,22.05]){
    box(building,M.frameBlue,25.0,fy,19.85,5.25,1.12,.92);
    box(building,M.frameBlue,25.0,fy,-19.85,5.25,1.12,.92);
  }
  // Curved cylindrical glass stairwell drum tucked inside SW NW portal frame (01.jpg right!)
  cyl(building,M.lobbyGlass,25.0,15.8,18.2,2.15,15.2,undefined,far?14:28);
  cyl(building,M.pinkCurved,25.0,24.4,18.2,2.22,2.2,undefined,far?14:28);
  cyl(building,M.frameBlue,25.0,25.6,18.2,2.28,.32,undefined,far?14:28);
  if(!far){
    for(const gy of [11.0,13.8,16.6,19.4,22.0]){
      cyl(building,M.darkFrame,25.0,gy,18.2,2.20,.14,undefined,24);
    }
    for(let a=-0.8;a<=0.85;a+=0.32){
      box(building,M.darkFrame,25.0+Math.sin(a)*2.19,15.8,18.2+Math.cos(a)*2.19,.08,15.2,.10,a);
    }
  }
  // Crisp framed Sawtooth Glazed Skylight Gallery (ortho-imagery.png x=+22.5..+27.5, z=-19..+2.5!)
  box(building,M.frameBlue,25.0,YROOF+.35,-8.2,5.0,.72,21.6);
  box(building,M.roofDark,25.0,YROOF+.74,-8.2,4.4,.08,21.0);
  for(let sz=-17.2;sz<=0.8;sz+=3.0){
    box(building,M.skylightGlass,25.0,YROOF+1.32,sz,4.2,1.15,1.65,[.48,0,0]);
    box(building,M.frameBlue,25.0,YROOF+1.75,sz+.48,4.3,.18,.82,0);
    if(!far){
      for(const rx of [23.6,25.0,26.4])box(building,M.darkFrame,rx,YROOF+1.35,sz,.06,1.18,1.68,[.48,0,0]);
    }
  }

  // =========================================================================
  // 3. NE MECHANICAL & SERVICE WING (x: -45.2 .. -22.5, z: -20.1 .. +20.1)
  //    Fixed: interiorDark stays cleanly BELOW recessed weathered concrete roof deck (Y=21.6)!
  // =========================================================================
  box(building,M.interiorDark,-33.85,10.5,0,22.3,21.0,38.8);
  box(building,M.neRoofDeck,-33.85,21.55,0,22.7,.7,40.0);

  for(const [zSide,wallM,blush2F] of [[19.85,M.pinkWall,true],[-19.85,M.sePinkWall,false]]){
    const dir=zSide>0?1:-1;
    if(dir>0){
      box(building,M.lobbyGlass,-33.85,Y1+2.35,19.55,22.6,4.7,.18);
      for(let mx=-44.5;mx<=-23;mx+=2.25)box(building,M.darkFrame,mx,Y1+2.35,19.68,.09,4.7,.14);
    }else{
      box(building,M.plinthDark,-33.85,2.45,-19.3,22.6,4.9,1.4);
      for(const lx of [-41.0,-35.5,-30.0,-25.5]){
        box(building,M.louver,lx,2.2,-19.95,2.2,3.6,.22);
      }
      box(building,M.sePinkWall,-33.85,8.02,-19.85,22.6,4.42,.45);
      box(building,M.steelBlue,-33.85,5.25,-19.92,22.8,1.15,.68);
    }
    box(building,blush2F?M.blushWall:wallM,-33.85,13.52,zSide,22.6,4.45,.45);
    box(building,wallM,-33.85,19.15,zSide,22.6,4.45,.45);
    for(const [by,bh] of [[10.75,1.15],[16.35,1.18],[22.05,1.45]]){
      box(building,M.steelBlue,-33.85,by,zSide+dir*.08,22.8,bh,.68);
    }
    box(building,M.frameBlue,-44.95,11.4,zSide+dir*.1,.85,22.8,.92);
  }

  // NE (-X = -45.2) End Facade (09.jpg)
  box(building,M.plinthDark,-44.5,2.45,0,1.4,4.9,39.6);
  box(building,M.pinkWall,-44.92,8.02,0,.45,4.42,39.6);
  box(building,M.pinkWall,-44.92,13.58,0,.45,4.42,39.6);
  box(building,M.pinkWall,-44.92,19.15,0,.45,4.42,39.6);
  for(const [by,bh] of [[5.25,1.15],[10.78,1.15],[16.35,1.18],[22.05,1.45]]){
    box(building,M.steelBlue,-45.02,by,0,.68,bh,40.3);
  }
  for(const pz of [-19.8,-7.2,7.2,19.8]){
    box(building,M.frameBlue,-45.05,11.4,pz,.92,22.8,.95);
  }
  for(const [ly,lz] of [[8.0,-13.5],[8.0,0],[13.6,0],[19.1,-13.5],[19.1,13.5]]){
    box(building,M.louver,-45.12,ly,lz,.26,3.4,3.8);
    if(!far)for(let s=-1.3;s<=1.3;s+=.28)box(building,M.darkFrame,-45.22,ly+s,lz,.06,.05,3.7);
  }
  // NE Rooftop Plant: weathered concrete service curbs, square vent core & 3 galvanized chiller banks (ortho-imagery.png!)
  box(building,M.frameBlue,-42.4,23.3,0,5.2,3.1,5.4);
  box(building,M.roofDeck,-42.4,24.9,0,4.6,.18,4.8);
  for(const cz of [15.5,10.5,-10.5]){
    box(building,M.stainless,-34.2,22.55,cz,11.2,1.5,3.3);
    box(building,M.roofDark,-34.2,23.32,cz,10.6,.08,2.9);
    if(!far){
      for(let cx=-38.6;cx<=-29.8;cx+=2.2){
        cyl(building,M.chrome,cx,23.48,cz,.74,.28,undefined,12);
        cyl(building,M.darkFrame,cx,23.63,cz,.54,.06,undefined,12);
      }
    }
  }
  // Rooftop galvanized piping ducts connecting chillers (ortho-imagery.png)
  if(!far){
    for(const pz of [5.5,3.0,-4.5]){
      cyl(building,M.stainless,-31.0,22.35,pz,.28,12.0,undefined,8,[0,0,pi/2]);
    }
  }

  // =========================================================================
  // 4. SW CURVED LECTURE HALL / APSE WING (x: +27.5 .. +45.2, z: -20.1 .. +20.1)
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
    const geo=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false,curveSegments:far?14:28});
    geo.rotateX(-pi/2);
    const mesh=new T.Mesh(geo,matChoice);
    mesh.position.y=yBot;
    building.add(mesh);
    return mesh;
  }

  makeCurvedWallBand(0.0,4.9,7.4,M.plinthDark,1.2);
  box(building,M.lobbyGlass,43.2,2.2,0,.18,4.0,16.0);
  makeCurvedWallBand(4.9,11.2,8.1,M.pinkCurved,0.0);
  makeCurvedWallBand(11.2,13.6,7.85,M.lobbyGlass,0.2);
  makeCurvedWallBand(13.6,16.5,8.1,M.pinkCurved,0.0);
  // 3/F curved recessed dark shadow cavity behind the deep waffle-grid brise-soleil
  makeCurvedWallBand(16.5,22.3,7.55,M.interiorDark,0.55);
  // Straight SW end & straight NW/SE transition flanks (x=+27.3..+35.8) closed cleanly in pink cladding
  box(building,M.pinkCurved,35.6,19.4,0,16.6,5.8,22.0);
  box(building,M.pinkCurved,31.55,19.4,18.95,8.5,5.8,.55);
  box(building,M.pinkCurved,31.55,19.4,-18.95,8.5,5.8,.55);
  makeCurvedWallBand(22.2,22.75,8.15,M.roofDeck,0.0);

  if(!far){
    for(const zSign of [1,-1]){
      const segs=18;
      for(let i=0;i<segs;i++){
        const a0=(i/segs)*(pi/2),a1=((i+1)/segs)*(pi/2);
        const r=8.05;
        const p0=[35.8+Math.cos(a0)*r,23.55,zSign*(11.0+Math.sin(a0)*r)];
        const p1=[35.8+Math.cos(a1)*r,23.55,zSign*(11.0+Math.sin(a1)*r)];
        rod(building,M.silverRail,p0,p1,.035,6);
        if(i%3===0)box(building,M.silverRail,p0[0],23.15,p0[2],.05,.85,.05);
      }
    }
    // Deep recessed curved WAFFLE-GRID BRISE-SOLEIL on NW & SE apse corners (01.jpg far right!)
    for(const zSign of [1,-1]){
      const rOuter=8.22;
      for(const wy of [16.9,18.7,20.5,22.15]){
        for(let i=0;i<6;i++){
          const a0=0.06+i*0.24,a1=a0+0.24;
          const xm=35.8+Math.cos((a0+a1)/2)*rOuter;
          const zm=zSign*(11.0+Math.sin((a0+a1)/2)*rOuter);
          box(building,M.pinkCurved,xm,wy,zm,2.05,.30,.88,-zSign*((a0+a1)/2-pi/2));
        }
      }
      for(let i=0;i<=6;i++){
        const a=0.06+i*0.24;
        const xm=35.8+Math.cos(a)*rOuter;
        const zm=zSign*(11.0+Math.sin(a)*rOuter);
        box(building,M.pinkCurved,xm,19.5,zm,.30,5.5,.88,-zSign*(a-pi/2));
      }
    }
  }
  box(building,M.lobbyGlass,43.96,12.5,0,.14,2.1,17.5);
  box(building,M.lobbyGlass,43.96,18.2,0,.14,2.1,17.5);
  for(let mz=-8;mz<=8;mz+=2.0){
    box(building,M.darkFrame,44.04,12.5,mz,.08,2.1,.08);
    box(building,M.darkFrame,44.04,18.2,mz,.08,2.1,.08);
  }
  // Orthogonal pale blue-grey outer structural cage wrapping SW curved drum (01.jpg, e16.jpg!)
  for(const [by,bh] of [[5.25,1.10],[11.15,1.25],[16.65,1.25],[22.10,1.40]]){
    box(building,M.steelBlue,36.2,by,19.85,18.0,bh,.95);
    box(building,M.steelBlue,36.2,by,-19.85,18.0,bh,.95);
    box(building,M.frameBlue,44.95,by,0,.95,bh,40.4);
  }
  for(const [cx,cz] of [[44.95,19.85],[44.95,-19.85],[44.95,10.0],[44.95,-10.0],[44.95,0.0],[36.2,19.85],[36.2,-19.85]]){
    box(building,M.frameBlue,cx,11.4,cz,.95,22.8,.95);
  }
  // SW rooftop plant screen with crisp slatted louvered enclosure (ortho-imagery.png!)
  box(building,M.frameBlue,35.5,23.5,0,7.2,1.8,11.5);
  box(building,M.roofDeck,35.5,24.45,0,6.6,.12,10.8);
  if(!far){
    for(const cz of [-3.2,0.0,3.2]){
      box(building,M.stainless,35.5,24.75,cz,4.2,.55,2.0);
    }
  }

  // =========================================================================
  // 5. ICONIC ROOFTOP GEOMETRIC TOWERS (crown group — Blender 5.2 in close/viewer!)
  // =========================================================================
  for(const rx of [-18.0,0.0,18.0])box(crown,M.frameBlue,rx,YROOF+.18,0,.55,.36,39.6);
  box(crown,M.frameBlue,2.25,YROOF+.18,0,40.0,.36,.55);
  box(crown,M.frameBlue,-11.5,YROOF+.85,-1.5,4.2,1.7,3.0);
  box(crown,M.skylightGlass,-11.5,YROOF+1.75,-1.5,3.8,.18,2.6);

  const CONE_X=-8.5,CONE_Z=11.2;
  if(far){
    cyl(crown,M.conePink,CONE_X,YROOF+4.8,CONE_Z,4.85,9.6,0.92,18);
    cyl(crown,M.chrome,CONE_X,YROOF+10.75,CONE_Z,0.95,2.45,0.02,16);
  }else{
    addMesh(crown,window.makeScienceRoofCone(T),M.conePink,CONE_X,YROOF,CONE_Z);
    const spireGeo=new T.ConeGeometry(0.96,2.45,36);
    addMesh(crown,spireGeo,M.chrome,CONE_X,YROOF+9.54+1.225,CONE_Z);
    cyl(crown,M.darkFrame,CONE_X,YROOF+9.54,CONE_Z,0.98,.10,0.96,32);
    cyl(crown,M.silverRail,CONE_X,YROOF+12.05,CONE_Z,.035,.65,.012,8);
  }

  const DOME_X=-8.5,DOME_Z=-10.5;
  if(far){
    const farDome=new T.SphereGeometry(5.05,18,10,0,TAU,0,pi*.48);
    addMesh(crown,farDome,M.domeWhite,DOME_X,YROOF+.35,DOME_Z);
    cyl(crown,M.oculusGlass,DOME_X,YROOF+5.4,DOME_Z,2.2,.45,2.0,16);
  }else{
    addMesh(crown,window.makeScienceRoofDome(T),M.domeWhite,DOME_X,YROOF,DOME_Z);
    const oculusGeo=new T.SphereGeometry(1.92,28,12,0,TAU,0,pi*.35);
    addMesh(crown,oculusGeo,M.oculusGlass,DOME_X,YROOF+4.75,DOME_Z);
    for(let i=0;i<8;i++){
      const a=i*pi/4;
      beam(crown,M.darkFrame,[DOME_X,YROOF+6.15,DOME_Z],[DOME_X+Math.cos(a)*1.95,YROOF+5.65,DOME_Z+Math.sin(a)*1.95],.07);
    }
  }

  // =========================================================================
  // 6. MONUMENTAL NW MAIN ENTRANCE PORTAL + HALO RING + SPACE-FRAME CANOPY
  // =========================================================================
  const PORT_X=11.5,PORT_Z=29.0;
  for(const side of [-1,1]){
    const wx=PORT_X+side*3.6;
    box(entrance,M.portalGlass,wx,Y1+3.9,PORT_Z,3.0,7.8,.12);
    for(const ox of [-1.5,-0.5,0.5,1.5]){
      box(entrance,M.stainless,wx+ox,Y1+3.9,PORT_Z,.08,7.85,.18);
    }
    for(let r=0;r<=7;r++){
      box(entrance,M.stainless,wx,Y1+r*1.11,PORT_Z,3.04,.07,.17);
    }
  }
  box(entrance,M.portalGlass,PORT_X,Y1+6.35,PORT_Z,4.2,2.9,.12);
  for(const ox of [-1.05,0,1.05])box(entrance,M.stainless,PORT_X+ox,Y1+6.35,PORT_Z,.07,2.92,.18);
  for(const ry of [Y1+5.55,Y1+6.66,Y1+7.80])box(entrance,M.stainless,PORT_X,ry,PORT_Z,4.24,.08,.18);
  box(entrance,M.chrome,PORT_X,Y1+7.84,PORT_Z,10.28,.12,.22);

  // Cantilevered mirror-stainless halo ring mounted cleanly above the bilingual signage lintel (dhk01.jpg!)
  const RING_Y=Y1+4.28;
  if(far){
    const ringFar=new T.TorusGeometry(2.85,.42,8,20);
    ringFar.rotateX(pi/2);
    addMesh(entrance,ringFar,M.chrome,PORT_X,RING_Y+.52,PORT_Z);
  }else{
    addMesh(entrance,window.makeScienceEntranceRing(T),M.chrome,PORT_X,RING_Y,PORT_Z);
  }
  // Brushed stainless signage fascia lintel right below the cantilevered halo ring so bilingual text reads clearly!
  const SIGN_Y=Y1+3.72;
  box(entrance,M.stainless,PORT_X,SIGN_Y,PORT_Z+.06,4.34,.98,.20);
  makeSignPlane(entrance,4.24,.94,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle="rgba(226,232,238,0.94)";ctx.fillRect(0,0,W,H);
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 88px 'Noto Sans TC','PingFang HK','Microsoft JhengHei',sans-serif";
    ctx.fillStyle="#3a131a";ctx.fillText("香港科學館",W/2+3,H*.34+3);
    ctx.fillStyle="#a82a3c";ctx.fillText("香港科學館",W/2,H*.34);
    ctx.font="800 54px 'Helvetica Neue',Arial,sans-serif";
    ctx.fillStyle="#3a131a";ctx.fillText("HONG KONG SCIENCE MUSEUM",W/2+2,H*.75+2);
    ctx.fillStyle="#982536";ctx.fillText("HONG KONG SCIENCE MUSEUM",W/2,H*.75);
  },PORT_X,SIGN_Y,PORT_Z+.18,0);

  // Sky-blue tubular steel ladder columns & space-frame canopy (dhk01.jpg!)
  for(const side of [-1,1]){
    const cx=PORT_X+side*2.02;
    rod(entrance,M.trussBlue,[cx,Y1,PORT_Z-.15],[cx,RING_Y+.1,PORT_Z-.15],.075);
    rod(entrance,M.trussBlue,[cx,Y1,PORT_Z-1.25],[cx,RING_Y+.85,PORT_Z-1.25],.075);
    if(!far){
      for(let s=0;s<4;s++){
        const y0=Y1+s*.98,y1=y0+.98;
        rod(entrance,M.trussBlue,[cx,y0,PORT_Z-.15],[cx,y1,PORT_Z-1.25],.045,6);
        rod(entrance,M.trussBlue,[cx,y1,PORT_Z-.15],[cx,y1,PORT_Z-1.25],.045,6);
      }
    }
    rod(entrance,M.trussBlue,[PORT_X+side*4.85,Y1+5.4,PORT_Z-.1],[PORT_X+side*4.85,Y1+3.95,20.05],.075);
    rod(entrance,M.trussBlue,[PORT_X+side*4.85,Y1+4.6,PORT_Z-.1],[PORT_X+side*4.85,Y1+3.45,20.05],.065);
    if(!far){
      for(let k=0;k<6;k++){
        const tz=PORT_Z-.6-k*1.35;
        const yTop=Y1+5.35-k*.22,yBot=Y1+4.55-k*.18;
        rod(entrance,M.trussBlue,[PORT_X+side*4.85,yTop,tz],[PORT_X+side*4.85,yBot,tz-.68],.042,6);
        rod(entrance,M.trussBlue,[PORT_X+side*4.85,yBot,tz-.68],[PORT_X+side*4.85,yTop-.22,tz-1.35],.042,6);
      }
    }
  }
  const canopyTilt=Math.atan2(1.4,8.9);
  box(entrance,M.skylightGlass,PORT_X,Y1+4.65,24.5,10.0,.08,9.0,[canopyTilt,0,0]);
  for(let gx=PORT_X-4.5;gx<=PORT_X+4.51;gx+=1.5){
    rod(entrance,M.trussBlue,[gx,Y1+5.15,28.9],[gx,Y1+3.75,20.1],.055,6);
  }
  for(let gz=21.2;gz<=28.4;gz+=1.45){
    const yt=Y1+3.75+(gz-20.1)/8.8*1.40;
    rod(entrance,M.trussBlue,[PORT_X-4.85,yt,gz],[PORT_X+4.85,yt,gz],.052,6);
  }

  // =========================================================================
  // 7. NW COVERED COLONNADE WALKWAY & THREE GLASS-PYRAMID SKYLIGHT PAVILIONS
  // =========================================================================
  for(const [x0,x1] of [[-28.0,6.4],[16.6,27.5]]){
    const w=x1-x0,xc=(x0+x1)/2;
    box(entrance,M.frameBlue,xc,Y1+3.35,23.1,w,.42,5.9);
    box(entrance,M.steelBlue,xc,Y1+3.58,26.05,w,.22,.22);
    const nCol=Math.max(2,Math.round(w/5.2));
    for(let i=0;i<=nCol;i++){
      const cx=x0+i*w/nCol;
      box(entrance,M.frameBlue,cx,Y1+1.65,25.75,.34,3.30,.34);
      if(!far)box(entrance,M.yellowCollar,cx,Y1+2.98,25.75,.38,.20,.38);
    }
  }
  const pyrGeo=new T.ConeGeometry(2.35,1.55,4);
  pyrGeo.rotateY(pi/4);
  for(const px of [-21.0,1.5,24.0]){
    const pz=27.2,half=2.35;
    for(const sx of [-1,1])for(const sz of [-1,1]){
      box(entrance,M.frameBlue,px+sx*half,Y1+2.62,pz+sz*half,.38,5.25,.38);
    }
    for(const ry of [Y1+3.35,Y1+5.15]){
      for(const sz of [-1,1])box(entrance,M.frameBlue,px,ry,pz+sz*half,half*2+.38,.36,.36);
      for(const sx of [-1,1])box(entrance,M.frameBlue,px+sx*half,ry,pz,.36,.36,half*2+.38);
    }
    addMesh(entrance,pyrGeo,M.skylightGlass,px,Y1+5.25+0.78,pz);
    if(!far){
      for(let i=0;i<4;i++){
        const a=i*pi/2+pi/4;
        rod(entrance,M.chrome,[px+Math.cos(a)*2.35,Y1+5.25,pz+Math.sin(a)*2.35],[px,Y1+6.82,pz],.045,6);
      }
    }
  }

  // =========================================================================
  // 8. GRANVILLE ROAD (-Z) CURVED BARREL-ARCH STAINLESS STREET ENTRANCE CANOPY
  // =========================================================================
  const CAN_X=5.0,CAN_Z=-20.1,CAN_Y=3.22;
  if(far){
    const archFar=new T.CylinderGeometry(3.35,3.35,3.5,14,1,false,0,pi);
    archFar.rotateZ(pi/2);archFar.rotateY(pi/2);
    addMesh(entrance,archFar,M.chrome,CAN_X,CAN_Y,CAN_Z-1.75);
  }else{
    addMesh(entrance,window.makeScienceStreetCanopy(T),M.chrome,CAN_X,CAN_Y,CAN_Z);
  }
  for(const sx of [-1,1]){
    for(const cz of [-20.55,-23.15]){
      cyl(entrance,M.chrome,CAN_X+sx*3.08,CAN_Y/2,cz,.34,CAN_Y,undefined,far?10:20);
      cyl(entrance,M.darkFrame,CAN_X+sx*3.08,.12,cz,.40,.24,undefined,far?10:18);
    }
  }
  // Crisp luminous brushed fascia crescent with permanent bilingual signage + museum emblem (05.jpg!)
  makeSignPlane(entrance,5.5,1.22,(ctx,W,H)=>{
    ctx.clearRect(0,0,W,H);
    // Arch-cropped light metallic sheen panel
    ctx.fillStyle="rgba(224,230,234,0.92)";
    ctx.beginPath();ctx.moveTo(W*.06,H);ctx.quadraticCurveTo(W/2,-H*.18,W*.94,H);ctx.closePath();ctx.fill();
    drawMuseumLogo(ctx,W/2,H*.24,H*.34);
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 72px 'Noto Sans TC','PingFang HK','Microsoft JhengHei',sans-serif";
    ctx.fillStyle="#782830";ctx.fillText("香港科學館",W/2,H*.59);
    ctx.font="700 44px 'Helvetica Neue',Arial,sans-serif";
    ctx.fillStyle="#612329";ctx.fillText("Hong Kong Science Museum",W/2,H*.86);
  },CAN_X,CAN_Y+.66,CAN_Z-3.26,pi);

  // =========================================================================
  // 9. UPPER PIAZZA, CIRCULAR PLANTER, GRAND PIAZZA STAIRS, OUTDOOR ESCALATOR,
  //    LANDSCAPED SLOPE SCULPTURES, LOWER PIAZZA & SW FORECOURT (scenery groups)
  //    Strictly clear of HK Museum of History east wing (no paving in x<-29, z>+21!)
  // =========================================================================
  // Upper Piazza Deck (Y = 5.5m, x = -29.0 .. +25.0, z = +20.1 .. +54.5)
  box(piazza,M.piazzaPave,-2.0,Y1-.25,37.3,54.0,.50,34.4);
  // Clean architectural granite podium fascia edges (replaces harsh brick cliff!)
  box(piazza,M.podiumEdge,-2.0,Y1/2-.25,54.32,54.0,Y1-.5,.36);
  box(piazza,M.podiumEdge,-28.82,Y1/2-.25,37.3,.36,Y1-.5,34.4);
  box(piazza,M.graniteCurb,-2.0,Y1+.12,54.40,54.1,.24,.28);
  box(piazza,M.graniteCurb,-28.90,Y1+.12,37.3,.28,.24,34.5);

  // Signature Circular Raised Planter Mound in Upper Piazza (x=-11.5, z=+45.5, R=8.2m!)
  const PL_X=-11.5,PL_Z=45.5;
  cyl(piazza,M.piazzaBrick,PL_X,Y1+.58,PL_Z,8.25,1.16,7.15,far?22:44);
  cyl(piazza,M.creamCurb,PL_X,Y1+1.18,PL_Z,7.22,.08,7.12,far?22:44);
  cyl(piazza,M.grass,PL_X,Y1+1.22,PL_Z,7.05,.24,6.45,far?20:36);
  if(!far){
    for(let i=0;i<22;i++){
      const a=i*TAU/22+0.15,r=4.8+(i%3)*0.75;
      const sx=PL_X+Math.cos(a)*r,sz=PL_Z+Math.sin(a)*r;
      const sm=i%3===0?M.crotonRed:(i%2===0?M.hedgeBright:M.hedgeDark);
      cyl(trees,sm,sx,Y1+1.48,sz,1.05,.58,.68,8);
    }
    for(let i=0;i<8;i++){
      const a=i*TAU/8+0.3;
      const bx=PL_X+Math.cos(a)*6.8,bz=PL_Z+Math.sin(a)*6.8;
      cyl(piazza,M.darkFrame,bx,Y1+1.65,bz,.11,.92,undefined,10);
      cyl(nightGroup,M.nightGlow,bx,Y1+2.00,bz,.12,.16,undefined,10);
    }
  }

  // ---- Covered Outdoor Escalator alongside SW wing NW wall (01.jpg, 11.jpg, w04.jpg!) ----
  const escLen=Math.hypot(19.5,Y1),escAng=Math.atan2(Y1,19.5);
  const escWallShape=new T.Shape();
  escWallShape.moveTo(24.8,0);escWallShape.lineTo(45.0,0);escWallShape.lineTo(45.0,1.2);
  escWallShape.lineTo(29.0,Y1+.2);escWallShape.lineTo(24.8,Y1+.2);escWallShape.closePath();
  const escWallGeo=new T.ExtrudeGeometry(escWallShape,{depth:2.9,bevelEnabled:false});
  addMesh(piazza,escWallGeo,M.pinkCurved,0,0,20.2);
  box(piazza,M.plinthDark,34.75,Y1/2+.25,21.75,escLen,.45,2.2,[0,0,-escAng]);
  for(const ez of [20.75,22.75]){
    box(piazza,M.stainless,34.75,Y1/2+1.0,ez,escLen,.92,.14,[0,0,-escAng]);
  }
  box(piazza,M.chrome,34.75,Y1/2+3.05,21.75,escLen+1.6,.34,3.1,[0,0,-escAng]);
  box(piazza,M.darkFrame,34.75,Y1/2+2.82,21.75,escLen+1.2,.16,2.7,[0,0,-escAng]);
  for(let s=0;s<4;s++){
    const sx=35.0+s*2.6,sh=2.7-s*.58;
    box(piazza,M.pinkCurved,sx,sh/2,23.6,2.4,sh,1.1);
    box(trees,M.hedgeDark,sx,sh+.22,23.6,2.1,.42,.85);
  }

  // ---- Grand Terraced Piazza Stairs ----
  function buildGrandStaircase(zCenter,width){
    const flights=[
      {x0:25.0,x1:30.2,y0:5.50,y1:3.68,steps:11},
      {x0:32.0,x1:37.2,y0:3.68,y1:1.84,steps:11},
      {x0:39.0,x1:44.2,y0:1.84,y1:0.00,steps:11},
    ];
    box(piazza,M.graniteStep,31.1,3.68/2,zCenter,2.0,3.68,width);
    box(piazza,M.graniteStep,38.1,1.84/2,zCenter,2.0,1.84,width);
    for(const fl of flights){
      const dx=(fl.x1-fl.x0)/fl.steps,dy=(fl.y0-fl.y1)/fl.steps;
      if(far){
        const len=Math.hypot(fl.x1-fl.x0,fl.y0-fl.y1),ang=Math.atan2(fl.y0-fl.y1,fl.x1-fl.x0);
        box(piazza,M.graniteStep,(fl.x0+fl.x1)/2,(fl.y0+fl.y1)/4,zCenter,fl.x1-fl.x0,(fl.y0+fl.y1)/2,width);
        box(piazza,M.graniteStep,(fl.x0+fl.x1)/2,(fl.y0+fl.y1)/2-.1,zCenter,len,.24,width,[0,0,-ang]);
      }else{
        for(let i=0;i<fl.steps;i++){
          const x=fl.x0+(i+.5)*dx,yTop=fl.y0-(i+.5)*dy;
          box(piazza,M.graniteStep,x,yTop/2,zCenter,dx+.04,yTop,width);
        }
      }
    }
    const railOffsets=far?[-width/2+.2,width/2-.2]:[-width/2+.2,-width/6,width/6,width/2-.2];
    for(const rz of railOffsets){
      rod(piazza,M.silverRail,[25.2,5.5+1.0,zCenter+rz],[44.2,1.0,zCenter+rz],.04,6);
      if(!far){
        for(let rx=25.4;rx<=44.0;rx+=3.1){
          const ry=5.5*(1-(rx-25.0)/19.5);
          box(piazza,M.silverRail,rx,ry+.5,zCenter+rz,.045,1.0,.045);
        }
      }
    }
  }
  buildGrandStaircase(28.0,6.8);
  buildGrandStaircase(48.6,7.4);

  // ---- Center Landscaped Green Slope + Zigzag Terracotta Walls + Organic Hedge Bands + 2 BLENDER SCULPTURES ----
  const slopeShape=new T.Shape();
  slopeShape.moveTo(23.5,0);slopeShape.lineTo(45.5,0);slopeShape.lineTo(45.5,0.45);
  slopeShape.lineTo(24.5,5.55);slopeShape.lineTo(23.5,5.55);slopeShape.closePath();
  const slopeGeo=new T.ExtrudeGeometry(slopeShape,{depth:13.0,bevelEnabled:false});
  addMesh(piazza,slopeGeo,M.grass,0,0,31.6);

  for(const wallZ of [31.75,44.45]){
    const wShape=new T.Shape();
    wShape.moveTo(24.2,0);wShape.lineTo(45.8,0);wShape.lineTo(45.8,0.85);
    wShape.lineTo(40.5,2.25);wShape.lineTo(38.0,2.25);wShape.lineTo(32.5,4.15);
    wShape.lineTo(30.0,4.15);wShape.lineTo(24.8,6.05);wShape.lineTo(24.2,6.05);wShape.closePath();
    const wGeo=new T.ExtrudeGeometry(wShape,{depth:1.15,bevelEnabled:false});
    addMesh(piazza,wGeo,M.piazzaBrick,0,0,wallZ-.58);
  }
  box(piazza,M.piazzaBrick,45.6,.42,38.1,1.1,.84,13.6);

  // Flowing sculpted chartreuse & deep-green terraced hedge waves (replacing dotted cylinders! Matches 01.jpg & w05.jpg!)
  if(!far){
    const slopeTilt=Math.atan2(5.1,21.0);
    const waveBands=[
      {x:26.8,z0:32.6,z1:43.4,w:1.8,h:.55,m:M.hedgeBright},
      {x:29.5,z0:32.8,z1:43.2,w:1.6,h:.48,m:M.hedgeDark},
      {x:32.0,z0:32.8,z1:36.4,w:1.7,h:.52,m:M.hedgeBright},
      {x:32.0,z0:40.6,z1:43.4,w:1.7,h:.52,m:M.hedgeBright},
      {x:37.4,z0:32.8,z1:43.4,w:1.9,h:.55,m:M.hedgeMid},
      {x:40.0,z0:38.2,z1:43.4,w:1.8,h:.52,m:M.hedgeBright},
    ];
    for(const b of waveBands){
      const sy=5.5*(1-(b.x-24.5)/21.0)+.15;
      box(trees,b.m,b.x,sy,(.5*(b.z0+b.z1)),b.w,b.h,b.z1-b.z0,[0,0,-slopeTilt]);
    }
    // Rounded specimen bushes (as seen in 01.jpg & w05.jpg!)
    const bushGeo=new T.IcosahedronGeometry(1,1);
    for(const [sx,sz,sr] of [[28.2,34.4,1.05],[38.8,41.6,1.15],[31.2,41.8,0.95]]){
      const sy=5.5*(1-(sx-24.5)/21.0)+sr*.62;
      emit(trees,M.hedgeBright,bushGeo,sx,sy,sz,sr,sr*.95,sr,sx);
    }
    for(const [bx,bz] of [[28.0,32.5],[34.5,32.5],[41.0,32.5],[31.0,43.6],[38.0,43.6],[44.5,43.6]]){
      const by=Math.max(.2,5.5*(1-(bx-24.5)/21.0));
      cyl(piazza,M.darkFrame,bx,by+.48,bz,.11,.95,undefined,8);
      cyl(nightGroup,M.nightGlow,bx,by+.84,bz,.12,.16,undefined,8);
    }
  }

  // ---- BLENDER SCULPTURE #1: Kinetic Bronze Leaf-Disc Column (11.jpg!) ----
  const SC1_X=34.8,SC1_Z=38.6,SC1_Y=2.82;
  box(piazza,M.piazzaBrick,SC1_X,SC1_Y/2,SC1_Z,2.7,SC1_Y,2.7);
  box(piazza,M.copperBronze,SC1_X,SC1_Y+.08,SC1_Z,2.85,.16,2.85);
  if(far){
    cyl(piazza,M.copperBronze,SC1_X,SC1_Y+1.6,SC1_Z,.14,3.1,undefined,8);
    box(piazza,M.copperBronze,SC1_X+.4,SC1_Y+2.4,SC1_Z,.9,.65,.12);
  }else{
    addMesh(piazza,window.makeSciencePiazzaSculpture(T),M.copperBronze,SC1_X,SC1_Y+.16,SC1_Z,0.35);
  }

  // ---- BLENDER SCULPTURE #2: White Slatted Wave Sculpture (w05.jpg!) ----
  const SC2_X=42.8,SC2_Z=35.4,SC2_Y=0.78;
  box(piazza,M.graniteStep,SC2_X,SC2_Y/2,SC2_Z,3.9,SC2_Y,2.3);
  if(far){
    box(piazza,M.waveWhite,SC2_X,SC2_Y+.65,SC2_Z,3.4,1.2,1.3);
  }else{
    addMesh(piazza,window.makeScienceWaveSculpture(T),M.waveWhite,SC2_X,SC2_Y,SC2_Z,0.22);
  }

  // ---- SITE-ACCURATE GROUND APRON (ZERO overlap onto HK Museum of History east wing x<-29, z>+21!) ----
  // 1) Main building footprint + SE sidewalk apron (x = -46.5..+46.5, z = -26.8..+21.2)
  box(ground,M.graniteStep,0.0,-.15,-2.8,93.0,.30,48.0);
  // 2) Lower Piazza + SW Forecourt paved apron (x = +24.8..+68.5, z = -22.8..+54.5)
  box(ground,M.piazzaPave,46.65,-.16,15.85,43.7,.32,77.3);
  // 3) Granville Road asphalt strip cleanly aligned with main building SE frontage (x = -46.5..+46.5, z = -27.0..-33.0)
  box(ground,M.asphalt,0.0,-.24,-30.0,93.0,.20,6.2);
  box(ground,M.graniteCurb,0.0,-.08,-26.85,93.0,.28,.30);
  if(!far){
    for(let rx=-42;rx<=42;rx+=9.0)box(ground,M.roadMark,rx,-.13,-30.0,4.2,.02,.18);
  }

  // ---- GRANVILLE ROAD DINOSAUR-RELIEF BALUSTRADE WALL (09.jpg & 13.jpg!) ----
  for(const [bx0,bx1] of [[-45.5,0.5],[9.5,45.5]]){
    const bw=bx1-bx0,bc=(bx0+bx1)/2;
    box(piazza,M.balusterBase,bc,.24,-24.4,bw,.48,.46);
    box(piazza,M.balusterBase,bc,1.08,-24.4,bw,.18,.42);
    box(trees,M.hedgeDark,bc,.72,-23.2,bw-.6,1.25,1.25);
    const nPier=Math.max(2,Math.round(bw/3.6));
    for(let i=0;i<=nPier;i++){
      const px=bx0+i*bw/nPier;
      box(piazza,M.balusterBase,px,.62,-24.4,.54,1.24,.54);
      box(piazza,M.balusterCream,px,.68,-24.68,.32,.44,.04);
    }
    if(!far){
      for(let i=0;i<nPier;i++){
        const p0=bx0+i*bw/nPier,p1=bx0+(i+1)*bw/nPier;
        for(let k=1;k<=6;k++){
          const ux=p0+(p1-p0)*k/7;
          cyl(piazza,M.balusterCream,ux,.73,-24.4,.07,.54,.055,8);
        }
      }
    }
  }

  // ---- SW FORECOURT CIRCULAR PHOENIX-TREE SIGN PLANTER (e16.jpg & ortho-basemap.png!) ----
  const FT_X=60.5,FT_Z=5.5;
  cyl(piazza,M.creamCurb,FT_X,.22,FT_Z,4.25,.44,4.05,far?20:36);
  cyl(piazza,M.hedgeBright,FT_X,.46,FT_Z,3.65,.34,3.40,far?16:28);
  const ringBand=new T.CylinderGeometry(3.22,3.22,.84,far?20:40,1,true);
  addMesh(piazza,ringBand,M.stainless,FT_X,.98,FT_Z);
  for(let i=0;i<4;i++){
    const a=i*pi/2+0.35;
    box(piazza,M.chrome,FT_X+Math.cos(a)*3.26,1.04,FT_Z+Math.sin(a)*3.26,.22,.98,.22,-a);
  }
  if(!far){
    const signRingTex=hk.canvas(2048,256,(ctx,W,H)=>{
      ctx.fillStyle="#cfd7dd";ctx.fillRect(0,0,W,H);
      drawMuseumLogo(ctx,W*.20,H*.50,H*.58);
      ctx.textAlign="left";ctx.textBaseline="middle";
      ctx.font="700 72px 'Noto Sans TC','PingFang HK',sans-serif";
      ctx.fillStyle="#982838";ctx.fillText("香港科學館",W*.25,H*.38);
      ctx.font="700 36px Arial,sans-serif";
      ctx.fillStyle="#6c222d";ctx.fillText("HONG KONG SCIENCE MUSEUM",W*.25,H*.74);
      ctx.font="700 64px 'Noto Sans TC','PingFang HK',sans-serif";
      ctx.fillStyle="#2e3f49";ctx.fillText("香港歷史博物館",W*.66,H*.38);
      ctx.font="700 34px Arial,sans-serif";
      ctx.fillStyle="#3a4c56";ctx.fillText("HONG KONG MUSEUM OF HISTORY",W*.66,H*.74);
    });
    const signRingMesh=new T.Mesh(
      new T.CylinderGeometry(3.25,3.25,.82,40,1,true),
      new T.MeshBasicMaterial({map:signRingTex,side:T.DoubleSide,toneMapped:false})
    );
    signRingMesh.position.set(FT_X,.98,FT_Z);
    signRingMesh.rotation.y=0.95;
    piazza.add(signRingMesh);
  }

  // =========================================================================
  // 10. EVIDENCE-BACKED TREES (with clear sightlines to sculptures & signage!)
  // =========================================================================
  const tuftGeo=new T.IcosahedronGeometry(1,0);
  const sprayGeo=far?null:hk.spray(199104,42);

  function addTree(x,y,z,h,spread,trunkMat,leafShift=0,canopyLift=0.62){
    const r=spread;
    cyl(trees,trunkMat,x,y+h*canopyLift*.5,z,h*.030,h*canopyLift,h*.018,far?6:9);
    const nLobes=far?6:10;
    for(let i=0;i<nLobes;i++){
      const a=i*2.399+leafShift,rad=i===nLobes-1?0:r*(.42+rand()*.56);
      const tx=x+Math.cos(a)*rad,tz=z+Math.sin(a)*rad;
      const ty=y+h*(i===nLobes-1?.90:canopyLift+rand()*.22);
      if(!far)beam(trees,trunkMat,[x,y+h*(canopyLift-.18),z],[tx,ty-.3,tz],h*.018);
      emit(trees,M.foliage[(i+leafShift)%4],tuftGeo,tx,ty,tz,r*.52,r*.36,r*.50,a);
      if(!far)emit(trees,M.canopySpray,sprayGeo,tx,ty,tz,r*.66,r*.50,r*.64,a);
    }
    hk.contact(trees,x,y+.04,z,r*2.2,r*2.0,.40);
  }

  // High-crowned Phoenix tree (鳳凰木) in SW Forecourt planter so the bilingual sign ring gleams cleanly below (e16.jpg!)
  addTree(FT_X,.42,FT_Z,8.8,4.6,M.bark,1,0.68);
  // Bauhinia courtyard trees inside Upper Piazza circular planter (07.jpg!)
  for(const [dx,dz,th] of [[-2.6,-1.8,6.8],[2.4,-2.2,7.2],[-1.5,2.8,6.5],[3.0,2.1,7.0],[0.2,0.1,7.8]]){
    addTree(PL_X+dx,Y1+1.25,PL_Z+dz,th,2.3,M.paperbark,2,0.60);
  }
  // Upper Piazza flanking trees in front of NW colonnade (01.jpg!)
  for(const [tx,tz,th] of [[-12.5,31.2,7.0],[-4.5,31.4,6.6],[20.5,32.5,6.4]]){
    addTree(tx,Y1,tz,th,2.2,M.paperbark,0,0.62);
  }
  // Tall white-barked Melaleuca (白千層) framing the outer Lower Piazza edges (keeping slope sculptures 100% clear! 10.jpg, w05.jpg)
  for(const [tx,tz,th] of [[54.5,24.5,11.5],[55.5,48.5,12.2],[62.5,35.5,11.2],[62.0,47.5,11.4]]){
    addTree(tx,0,tz,th,2.9,M.paperbark,3,0.66);
  }
  // Lush street trees along Granville Road (09.jpg & 13.jpg!)
  for(const [tx,tz,th] of [[-38.0,-22.6,10.5],[-28.0,-22.8,11.2],[-14.5,-22.6,10.2],[14.0,-22.8,10.8],[26.5,-22.6,11.4],[38.5,-22.8,10.6]]){
    addTree(tx,0,tz,th,3.3,M.bark,1,0.60);
  }

  // =========================================================================
  // 11. NIGHT ARCHITECTURAL LIGHTING (PointLights + emissive halos in night view!)
  // =========================================================================
  const coneGlowGeo=new T.ConeGeometry(5.15,10.2,24,1,true);
  addMesh(nightGroup,coneGlowGeo,M.nightConeGlow,CONE_X,YROOF+5.1,CONE_Z);
  cyl(nightGroup,M.nightGlow,DOME_X,YROOF+5.8,DOME_Z,1.9,.35,1.8,20);
  box(nightGroup,M.nightGlow,PORT_X,Y1+2.2,19.72,11.5,4.1,.08);
  box(nightGroup,M.nightBeam,PORT_X,RING_Y-.08,PORT_Z+.12,4.3,.14,.32);
  box(nightGroup,M.nightGlow,CAN_X,1.9,-19.42,6.4,3.6,.08);
  // Illuminated escalator soffit strip
  box(nightGroup,M.nightGlow,34.75,Y1/2+2.72,21.75,escLen,.08,1.2,[0,0,-escAng]);
  for(const px of [-21.0,1.5,24.0]){
    box(nightGroup,M.nightGlow,px,Y1+5.18,27.2,2.6,.08,2.6);
  }
  if(!far){
    const addNightLight=(col,power,dist,x,y,z)=>{
      const pt=new T.PointLight(col,power,dist,1.6);
      pt.position.set(x,y,z);
      nightGroup.add(pt);
    };
    addNightLight(0xffcdb8,260,34,CONE_X+4,YROOF+5.5,CONE_Z+5);
    addNightLight(0xbbe4ff,180,28,DOME_X,YROOF+7.5,DOME_Z);
    addNightLight(0xffe1a8,220,32,PORT_X,Y1+5.2,PORT_Z+2.5);
    addNightLight(0xffdfb0,140,26,CAN_X,3.6,CAN_Z-4.5);
    addNightLight(0xffda9e,140,28,PL_X,Y1+4.5,PL_Z);
    addNightLight(0xffd296,120,24,SC1_X,SC1_Y+3.5,SC1_Z);
  }

  // =========================================================================
  // 12. FLUSH ALL INSTANCED BATCHES, SET DETAIL VIEWS & NIGHT SWITCHER
  // =========================================================================
  for(const [g,byM] of batches){
    for(const [m,byG] of byM){
      for(const [geo,mats] of byG){
        const inst=new T.InstancedMesh(geo,m,mats.length);
        for(let i=0;i<mats.length;i++)inst.setMatrixAt(i,mats[i]);
        inst.computeBoundingBox();inst.computeBoundingSphere();
        g.add(inst);
      }
    }
  }

  root.userData.detailViews={
    orbit:{
      theta:0.62,phi:1.12,target:[4,12,8],span:68,frameWidth:118,
      mobile:{theta:0.56,phi:1.10,target:[6,12,8],span:80,frameWidth:106}
    },
    portal:{
      theta:0.24,phi:1.66,target:[11.4,10.2,27.0],distance:15.5,fieldOfView:54,
      mobile:{theta:0.22,phi:1.64,target:[11.4,10.2,27.0],distance:19.5,fieldOfView:58}
    },
    rooftop:{
      theta:-0.52,phi:0.96,target:[-6,24.5,2],span:42,frameWidth:76,
      mobile:{theta:-0.48,phi:0.94,target:[-6,24.5,2],span:50,frameWidth:68}
    },
    stairs:{
      theta:1.02,phi:1.30,target:[31,8.0,28],distance:43,fieldOfView:52,
      mobile:{theta:1.00,phi:1.28,target:[31,8.0,28],distance:51,fieldOfView:56}
    },
    granville:{
      theta:3.22,phi:1.45,target:[0,11.5,-20],distance:44,fieldOfView:52,
      mobile:{theta:3.20,phi:1.43,target:[0,11.5,-20],distance:54,fieldOfView:56}
    },
    lecture:{
      theta:1.68,phi:1.36,target:[46,9.0,3.5],distance:38,fieldOfView:54,
      mobile:{theta:1.66,phi:1.34,target:[46,9.0,3.5],distance:46,fieldOfView:56}
    },
    east:{
      theta:-1.38,phi:1.20,target:[-32,12.5,0],span:48,frameWidth:76,
      mobile:{theta:-1.36,phi:1.18,target:[-32,12.5,0],span:56,frameWidth:70}
    },
    night:{
      theta:0.54,phi:1.16,target:[4,13,10],span:64,frameWidth:112,
      lightScale:[0.28,0.32,0.48],exposure:1.08,
      mobile:{theta:0.50,phi:1.14,target:[6,13,10],span:76,frameWidth:102}
    }
  };

  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    nightGroup.visible=isNight;
    hk.strength.value=isNight?0.15:1.0;
  };

  hk.finish();
  return root;
};
