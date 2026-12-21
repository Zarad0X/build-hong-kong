// Happy Valley Racecourse (跑馬地馬場). Metres, heading 65° (+Z faces Wong Nai Chung Rd WSW, -Z faces track & infield ENE).
// Plan & footprints: OpenStreetMap relation/8049451 & grandstands ways 494027781, 1356276114–1356276119, 1056788255, 1056788253.
// Elevations, roof cantilevers, Parade Ring, Tote Screen, floodlight pylons & entrances: HKJC & Wikimedia Commons photography.
window.buildHappyValley=detail=>{
  const T=window.THREE;
  const root=new T.Group();
  root.name="happy_valley_racecourse";
  const hk=window.makeHKFinishes(root,detail);
  const far=hk.far;

  const grp=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const grandstands=grp("happy_valley_grandstands");
  const roofGrp=grp("happy_valley_cantilever_roof");
  const paradeGrp=grp("happy_valley_parade_and_paddock");
  const toteGrp=grp("happy_valley_tote_screen");
  const floodGrp=grp("happy_valley_floodlights");
  const pavGrp=grp("happy_valley_infield_pavilions");
  const nightGrp=grp("happy_valley_night_lighting");
  const trackGround=grp("happy_valley_track_ground");
  const infieldGround=grp("happy_valley_infield_ground");
  const streetGround=grp("happy_valley_street_context");
  nightGrp.visible=false;

  // ---- Shared Materials (calibrated against Wikimedia Commons photos 01-20 & 34) ----
  const mat=(color,roughness=.8,metalness=0,rest={})=>new T.MeshStandardMaterial({color,roughness,metalness,...rest});
  const M={
    creamWall:mat(0xd5c299,.86,.02),
    buffConcrete:mat(0xc7b188,.88,.02),
    terracottaTrim:mat(0x966b4e,.82,.04),
    silverClad:mat(0xcfd5da,.44,.40),
    whiteAlu:mat(0xe6eaed,.46,.30),
    darkSteel:mat(0x363f48,.48,.52),
    galvSteel:mat(0x9aa4ad,.42,.58),
    roofWhite:mat(0xe3e7ea,.58,.18),
    roofSoffit:mat(0x6c747c,.82,.14),
    roofRib:mat(0xd7dde2,.48,.28),
    metalRoof:mat(0x889199,.58,.36),
    glassStand:mat(0x1f3545,.18,.34,{emissive:0x101e28,emissiveIntensity:.10}),
    glassCanopy:mat(0x88b4be,.18,.22,{transparent:true,opacity:.52,depthWrite:false,side:T.DoubleSide}),
    glassAtrium:mat(0x3c5e72,.16,.38,{emissive:0x162936,emissiveIntensity:.14}),
    balconyRail:mat(0x4b6270,.28,.36),
    seatBlue:mat(0x224788,.72,.08),
    seatGold:mat(0xc6943a,.66,.16),
    hkjcBlue:mat(0x16316e,.54,.12),
    hkjcGold:mat(0xe5b524,.36,.38,{emissive:0x7a5600,emissiveIntensity:.10}),
    heritageCream:mat(0xe2d6b6,.86,.02),
    heritageRoof:mat(0xa84c35,.82,.04),
    granite:mat(0x8c8982,.90,.02),
    turfTrack:mat(0x2f8636,.90,0),
    infieldGrass:mat(0x4d8946,.94,0),
    pitchArtificial:mat(0x27773f,.88,0),
    pitchNatural:mat(0x458e40,.92,0),
    pitchLine:mat(0xf2f6f0,.82,0),
    jogRed:mat(0xb85236,.84,0),
    paradeOrange:mat(0xc95a2a,.82,0),
    paradeGreen:mat(0x369a58,.86,0),
    asphalt:mat(0x52565c,.92,0),
    paving:mat(0xb4b1a8,.90,0),
    streetPad:mat(0x9a9992,.92,0),
    whiteRail:mat(0xf2f4f5,.42,.12),
    hedge:mat(0x2b5c2a,.94,0),
    flowerRed:mat(0x8e2630,.92,0),
    bark:mat(0x5a4939,.95,0),
    foliage:mat(0x346b32,.92,0),
    foliageLight:mat(0x447e3c,.90,0),
    nightWarmGlass:mat(0x213747,.20,.28,{emissive:0xd99238,emissiveIntensity:.0}),
    lampLens:mat(0xe8f0f6,.20,.15,{emissive:0xf4f9ff,emissiveIntensity:.08}),
    roofFloodStrip:mat(0xe8f0f6,.26,.18,{emissive:0xffecc8,emissiveIntensity:.05}),
    toteFrame:mat(0x384048,.52,.44),
    toteScreenDay:mat(0x1b2b3d,.36,.10,{emissive:0x1b2d42,emissiveIntensity:.22}),
  };
  hk.glass("hv_stand_glass",M.glassStand,.34,32,4.2);
  hk.glass("hv_atrium_glass",M.glassAtrium,.52,18,3.2);
  hk.glass("hv_warm_glass",M.nightWarmGlass,.32,28,3.8);
  hk.satin(M.silverClad,.35);
  hk.satin(M.whiteAlu,.28);
  hk.satin(M.galvSteel,.42);
  hk.masonry(M.creamWall,2.4,1.2,"stone");
  hk.masonry(M.buffConcrete,2.8,1.4,"concrete");

  // ---- Geometry helpers ----
  const boxGeo=new T.BoxGeometry(1,1,1);
  const cylGeo=new T.CylinderGeometry(1,1,1,12);
  const addBox=(p,m,x,y,z,w,h,d,ry=0,rx=0,rz=0)=>{
    const o=new T.Mesh(boxGeo,m);
    o.position.set(x,y,z);o.scale.set(w,h,d);
    if(ry||rx||rz)o.rotation.set(rx,ry,rz);
    p.add(o);return o;
  };
  const polyShape=pts=>{
    const s=new T.Shape();
    s.moveTo(pts[0][0],-pts[0][1]);
    for(let i=1;i<pts.length;i++)s.lineTo(pts[i][0],-pts[i][1]);
    s.closePath();return s;
  };
  const extrudePoly=(p,m,pts,h,y0=0)=>{
    const g=new T.ExtrudeGeometry(polyShape(pts),{depth:h,bevelEnabled:false});
    g.rotateX(-Math.PI/2);
    const o=new T.Mesh(g,m);
    o.position.y=y0;p.add(o);return o;
  };
  const flatPoly=(p,m,pts,y=0)=>{
    const g=new T.ShapeGeometry(polyShape(pts));
    g.rotateX(-Math.PI/2);
    const o=new T.Mesh(g,m);
    o.position.y=y;p.add(o);return o;
  };
  const makeInst=(p,geo,m,mats)=>{
    if(!mats.length)return null;
    const im=new T.InstancedMesh(geo,m,mats.length);
    for(let i=0;i<mats.length;i++)im.setMatrixAt(i,mats[i]);
    im.instanceMatrix.needsUpdate=true;
    p.add(im);return im;
  };
  const M4=(x,y,z,sx=1,sy=1,sz=1,ry=0,rx=0,rz=0)=>{
    const o=new T.Object3D();
    o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,ry,rz);
    o.updateMatrix();return o.matrix.clone();
  };

  // ---- Exact OSM footprints (metres in heading=65° local frame) ----
  // OUTER pulled cleanly inside the grandstand street walls so turf NEVER leaks onto Wong Nai Chung Rd!
  const OUTER=[[-312.0,74.0],[-296.0,92.0],[-284.0,94.0],[-240.0,136.0],[-196.0,162.0],[-126.0,166.0],[-78.0,171.0],[-12.0,171.0],[40.0,154.0],[146.0,94.0],[162.0,78.0],[211.3,61.3],[298.5,19.9],[315.5,7.9],[325.7,-2.5],[323.8,-7.7],[318.2,-5.6],[311.7,-22.9],[320.1,-53.4],[321.8,-77.5],[318.4,-99.7],[303.1,-137.2],[287.2,-156.1],[273.4,-168.9],[232.5,-189.4],[181.9,-191.0],[-213.7,-184.7],[-240.5,-179.3],[-242.0,-144.8],[-324.0,24.6],[-325.7,63.8],[-321.9,73.4]];
  const INNER=[[-135.7,103.3],[-93.5,98.9],[79.1,34.2],[139.0,28.2],[230.8,4.1],[256.3,-9.7],[260.1,-17.2],[246.5,-67.8],[284.7,-79.6],[283.7,-92.5],[279.2,-105.0],[265.6,-124.6],[252.3,-138.7],[239.8,-146.8],[223.7,-153.2],[206.6,-155.5],[-145.5,-150.6],[-172.1,-145.5],[-183.2,-140.1],[-194.8,-133.7],[-210.7,-120.0],[-228.8,-94.1],[-254.3,-34.6],[-258.6,-19.2],[-258.8,-7.6],[-249.3,-3.7],[-251.6,5.8],[-248.6,32.2],[-240.1,58.3],[-240.3,63.0],[-234.5,75.3],[-223.1,80.7],[-216.1,88.6],[-207.4,93.4],[-169.8,109.0],[-154.6,109.2],[-148.4,106.5],[-146.0,101.4]];
  const JOG=[[-56.8,-114.8],[-76.9,-70.0],[-77.4,-45.5],[-117.4,50.5],[-115.4,80.7],[-110.3,90.6],[-103.7,95.6],[-92.3,95.0],[67.2,33.9],[126.6,28.4],[185.6,13.1],[251.2,-13.0],[254.3,-16.7],[242.6,-66.9],[257.6,-71.9],[259.9,-76.7],[254.2,-87.2],[250.8,-135.1],[243.4,-142.0],[203.1,-146.9],[185.4,-144.5],[168.1,-138.1],[78.8,-139.1],[37.9,-142.4],[16.4,-148.0],[-53.5,-146.8],[-59.8,-142.2],[-56.3,-129.2]];
  const TOTE_PAV=[[44.8,59.9],[47.9,59.3],[51.3,68.0],[71.2,54.5],[80.2,50.8],[79.1,48.8],[88.4,45.9],[109.9,45.9],[110.5,40.0],[116.1,40.2],[116.5,32.1],[79.6,35.2],[41.2,49.4]];
  const PUMP=[[-59.6,-30.5],[-46.8,-47.6],[-51.1,-51.7],[-51.5,-118.4],[-55.4,-112.4],[-56.4,-98.5],[-67.6,-74.8],[-67.5,-35.1],[-63.7,-30.8]];
  const CHANGE=[[-71.0,-19.4],[-69.9,-14.7],[-46.9,-20.0],[-44.6,-11.7],[-31.5,-14.4],[-31.1,-12.5],[7.8,-21.2],[3.3,-39.5],[-48.7,-27.5],[-48.4,-25.2]];
  const TOIL1=[[-99.8,89.8],[-95.5,91.7],[-70.6,82.2],[-73.9,62.0],[-89.0,65.0],[-94.6,85.5],[-97.7,85.0]];
  const TOIL2=[[-89.0,65.0],[-94.0,66.1],[-97.4,56.4],[-94.3,56.0],[-96.7,49.2],[-94.5,48.9],[-96.1,43.5],[-94.7,42.6],[-95.7,40.3],[-92.0,38.6],[-94.3,31.9],[-90.9,31.1],[-93.0,23.6],[-84.2,20.5],[-73.9,62.0]];

  // Guaranteed +Y-facing ribbon strip helper
  function addRibbon(parent,material,pts,width,yTop,closed=true){
    const n=pts.length;
    const pos=[],idx=[];
    for(let i=0;i<n;i++){
      const prev=closed?pts[(i-1+n)%n]:pts[Math.max(0,i-1)];
      const curr=pts[i];
      const next=closed?pts[(i+1)%n]:pts[Math.min(n-1,i+1)];
      let dx1=curr[0]-prev[0],dz1=curr[1]-prev[1];
      let dx2=next[0]-curr[0],dz2=next[1]-curr[1];
      const l1=Math.hypot(dx1,dz1),l2=Math.hypot(dx2,dz2);
      if(l1>1e-4){dx1/=l1;dz1/=l1;}
      if(l2>1e-4){dx2/=l2;dz2/=l2;}
      let nx=-(dz1+dz2),nz=(dx1+dx2);
      const nl=Math.hypot(nx,nz)||1;
      nx/=nl;nz/=nl;
      const hw=width*.5;
      pos.push(curr[0]-nx*hw,yTop,curr[1]-nz*hw);
      pos.push(curr[0]+nx*hw,yTop,curr[1]+nz*hw);
    }
    const segs=closed?n:n-1;
    for(let i=0;i<segs;i++){
      const a=i*2,b=((i+1)%n)*2;
      const ax=pos[a*3],az=pos[a*3+2],bx=pos[b*3],bz=pos[b*3+2],cx=pos[(a+1)*3],cz=pos[(a+1)*3+2];
      const ny=(bz-az)*(cx-ax)-(bx-ax)*(cz-az);
      if(ny>=0)idx.push(a,b,a+1,a+1,b,b+1);
      else idx.push(a,a+1,b,a+1,b+1,b);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setIndex(idx);g.computeVertexNormals();
    const o=new T.Mesh(g,material);
    parent.add(o);return o;
  }

  // ---- 1. Ground: Turf Racing Track, Continuous Street Apron, Inner Service Road, Forecourt, Jogging Track & 14 Pitches ----
  // Continuous paved Wong Nai Chung Rd apron & sidewalk spanning cleanly beneath all 6 stands, pubEntry, NW driveway & tramway!
  const STREET_APRON=[
    [-312,78],[-309,126],[-292,162],[-246,194],[-196,204],[-124,209],[-52,213],
    [16,214],[62,196],[146,144],[186,106],[186,74],[158,76],[142,96],
    [38,154],[-14,171],[-78,171],[-126,166],[-196,162],[-242,136],[-286,94]
  ];
  extrudePoly(streetGround,M.streetPad,STREET_APRON,.07,0);

  // Base oval turf slab grounded at y=0
  extrudePoly(trackGround,M.turfTrack,OUTER,.08,0);
  if(!far){
    const tc=hk.canvas(512,512,(ctx,w,h)=>{
      ctx.fillStyle="#2f8535";ctx.fillRect(0,0,w,h);
      for(let i=0;i<32;i++){
        ctx.fillStyle=i%2?"rgba(95,185,82,.28)":"rgba(28,85,32,.20)";
        ctx.fillRect(0,i*16,w,16);
      }
      for(let i=0;i<1600;i++){
        const rx=(i*73)%w,ry=(i*139)%h;
        ctx.fillStyle=i%3?"rgba(255,255,210,.05)":"rgba(18,52,20,.07)";
        ctx.fillRect(rx,ry,3,3);
      }
    });
    tc.wrapS=tc.wrapT=T.RepeatWrapping;tc.repeat.set(.045,.045);
    M.turfTrack.map=tc;M.turfTrack.color.setHex(0xffffff);M.turfTrack.needsUpdate=true;
  }

  flatPoly(infieldGround,M.infieldGrass,INNER,.11);
  addRibbon(trackGround,M.asphalt,INNER,6.2,.145,true);

  // Grandstand & Beer Garden paved trackside forecourt apron between home straight outer rail & stands
  const FORECOURT=[[-212,138],[-130,140],[-70,134],[20,120],[100,102],[152,80],[182,76],[182,102],[154,116],[40,174],[3,190],[-78,186],[-198,176],[-245,152]];
  flatPoly(trackGround,M.paving,FORECOURT,.125);

  // Continuous white PVC inner & outer track running rails
  function addRailLoop(pts,yTop=1.08){
    const n=pts.length;
    const pos=[],idx=[];
    const w=.20,h=.15;
    for(let i=0;i<n;i++){
      const p0=pts[i],p1=pts[(i+1)%n];
      const dx=p1[0]-p0[0],dz=p1[1]-p0[1];
      const L=Math.hypot(dx,dz)||1;
      const nx=-dz/L*w*.5,nz=dx/L*w*.5;
      const base=pos.length/3;
      pos.push(
        p0[0]-nx,yTop,p0[1]-nz, p0[0]+nx,yTop,p0[1]+nz,
        p1[0]-nx,yTop,p1[1]-nz, p1[0]+nx,yTop,p1[1]+nz,
        p0[0]-nx,yTop-h,p0[1]-nz, p1[0]-nx,yTop-h,p1[1]-nz,
        p0[0]+nx,yTop-h,p0[1]+nz, p1[0]+nx,yTop-h,p1[1]+nz
      );
      idx.push(
        base,base+2,base+1, base+1,base+2,base+3,
        base,base+4,base+2, base+2,base+4,base+5,
        base+1,base+3,base+6, base+6,base+3,base+7
      );
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setIndex(idx);g.computeVertexNormals();
    trackGround.add(new T.Mesh(g,M.whiteRail));
  }
  const offsetLoop=(pts,dist)=>{
    const n=pts.length,out=[];
    for(let i=0;i<n;i++){
      const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n];
      let dx1=p1[0]-p0[0],dz1=p1[1]-p0[1],l1=Math.hypot(dx1,dz1)||1;
      let dx2=p2[0]-p1[0],dz2=p2[1]-p1[1],l2=Math.hypot(dx2,dz2)||1;
      dx1/=l1;dz1/=l1;dx2/=l2;dz2/=l2;
      let nx=-(dz1+dz2),nz=(dx1+dx2),nl=Math.hypot(nx,nz)||1;
      nx/=nl;nz/=nl;
      const sign=(p1[0]*nx+p1[1]*nz)>=0?1:-1;
      out.push([p1[0]+nx*dist*sign,p1[1]+nz*dist*sign]);
    }
    return out;
  };
  const innerRailPts=offsetLoop(INNER,3.4);
  addRailLoop(innerRailPts,1.05);
  const outerHomeRail=[[-248,108],[-220,126],[-175,140],[-118,134],[-42,122],[34,102],[108,82],[152,70],[214,52],[292,14],[312,-24],[312,-85],[290,-138],[236,-178],[160,-182],[-206,-176],[-234,-152],[-298,-20],[-308,58],[-286,88]];
  addRailLoop(outerHomeRail,1.08);

  // 1,050m Terracotta-red rubber Jogging Track loop inside Infield
  addRibbon(infieldGround,M.jogRed,JOG,4.0,.205,true);

  // 14 Sports Pitches on exact OSM centers, sizes & orientations [cx, cz, len, wid, deg, kind]
  const PITCHES=[
    [-201.8,-49.3,112,67,114.0,"soccer"],
    [-185.5,58.9,89,53,23.5,"hockey"],
    [-128.6,-13.3,89,57,-66.2,"soccer"],
    [-16.8,-99.6,88,58,-90.8,"soccer"],
    [41.6,-97.1,81,43,-90.8,"soccer"],
    [94.2,-91.6,88,45,89.2,"soccer"],
    [6.2,18.2,88,56,-14.5,"grass"],
    [190.1,-102.6,96,61,-4.1,"rugby"],
    [-57.8,40.6,59,35,-104.4,"grass"],
    [-97.5,-96.2,66,47,-66.2,"soccer"],
    [78.6,-0.2,62,48,76.0,"soccer"],
    [128.6,-13.0,62,51,76.0,"soccer"],
    [198.6,-30.4,89,53,166.4,"soccer"],
    [-144.2,-119.6,42,37,113.7,"soccer"],
  ];
  const pitchMatsA=[],pitchMatsN=[];
  for(const [cx,cz,L,W,deg,kind] of PITCHES){
    const ry=-deg*Math.PI/180;
    const mat4=M4(cx,.16,cz,L,.06,W,ry);
    if(kind==="grass")pitchMatsN.push(mat4);else pitchMatsA.push(mat4);
  }
  makeInst(infieldGround,boxGeo,M.pitchArtificial,pitchMatsA);
  makeInst(infieldGround,boxGeo,M.pitchNatural,pitchMatsN);

  // ---- 2. The Sweeping 6-Part Grandstand Complex (exact OSM NW->SE chain) ----
  const STAND_SEGMENTS=[
    {id:"hv_a",name:"Happy Valley Stand NW",a:[-286,92],b:[-242,134],depth:19.0,h:26.5,floors:6,cantilever:0,roofStyle:"flat",streetWhite:true},
    {id:"hv_b",name:"Happy Valley Stand",a:[-242,134],b:[-197.4,160.6],depth:20.5,h:30.0,floors:7,cantilever:10,roofStyle:"stepped",streetWhite:false},
    {id:"pav",name:"Pavilion Stand",a:[-197.4,160.6],b:[-126.3,164.7],depth:18.0,h:36.8,floors:9,cantilever:8,roofStyle:"pavilion",streetWhite:false},
    {id:"m3",name:"Members Stand III",a:[-126.3,164.7],b:[-78.4,169.3],depth:18.0,h:32.2,floors:7,cantilever:22.5,roofStyle:"curved",streetWhite:false},
    {id:"m2",name:"Members Stand II",a:[-78.4,169.3],b:[-12.7,168.9],depth:20.0,h:32.2,floors:7,cantilever:22.5,roofStyle:"curved",streetWhite:false},
    {id:"m1",name:"Members Stand I",a:[-12.7,168.9],b:[40.0,152.2],depth:23.0,h:32.2,floors:7,cantilever:22.5,roofStyle:"curved",streetWhite:false,hasMembersEntry:true},
    {id:"pub",name:"Public Grandstand",a:[40.0,152.2],b:[147.3,92.2],depth:23.0,h:31.8,floors:7,cantilever:23.0,roofStyle:"curved",streetWhite:false,hasPublicEnd:true},
  ];

  const ribSlots=[];
  const roofLightMats=[];
  const standMeta=[];

  for(const seg of STAND_SEGMENTS){
    const dx=seg.b[0]-seg.a[0],dz=seg.b[1]-seg.a[1];
    const L=Math.hypot(dx,dz);
    const tx=dx/L,tz=dz/L;
    const ry=Math.atan2(-tz,tx);
    const ox=-tz,oz=tx;
    const mx=(seg.a[0]+seg.b[0])*.5+ox*seg.depth*.5;
    const mz=(seg.a[1]+seg.b[1])*.5+oz*seg.depth*.5;

    const sg=new T.Group();
    sg.name=`stand_${seg.id}`;
    sg.position.set(mx,0,mz);
    sg.rotation.y=ry;
    grandstands.add(sg);
    standMeta.push({seg,L,mx,mz,ry,ox,oz,group:sg});

    const D=seg.depth,H=seg.h;
    const rearWallMat=seg.streetWhite?M.whiteAlu:M.creamWall;

    addBox(sg,rearWallMat,0,H*.5,D*.16,L+2.6,H,D*.68);

    if(!seg.streetWhite){
      if(seg.hasMembersEntry){
        const ex=L*.14;
        const leftLen=(ex-11.2)-(-L*.5-1.0),rightLen=(L*.5+1.0)-(ex+11.2);
        if(leftLen>1)addBox(sg,M.buffConcrete,-L*.5-1.0+leftLen*.5,5.2,D*.5+1.1,leftLen,1.05,2.3);
        if(rightLen>1)addBox(sg,M.buffConcrete,ex+11.2+rightLen*.5,5.2,D*.5+1.1,rightLen,1.05,2.3);
      }else{
        addBox(sg,M.buffConcrete,0,5.2,D*.5+1.1,L+2.0,1.05,2.3);
      }
      const nFins=Math.max(4,Math.round(L/11));
      const finMats=[];
      for(let i=0;i<=nFins;i++){
        const fx=-L*.48+i*(L*.96/nFins);
        if(seg.hasMembersEntry&&Math.abs(fx-L*.14)<11.5)continue;
        finMats.push(M4(fx,H*.56,D*.5+.35,.9,H*.82,.85));
      }
      makeInst(sg,boxGeo,M.buffConcrete,finMats);
    }else{
      addBox(sg,M.darkSteel,0,H-2.2,D*.5+.12,L*.88,2.2,.25);
      addBox(sg,M.silverClad,0,5.6,D*.5+.45,L+1.0,1.1,1.4);
      addBox(sg,M.darkSteel,-L*.22,2.5,D*.42,L*.38,5.0,4.2);
      for(let k=0;k<4;k++)addBox(sg,M.whiteAlu,L*.04+k*6.5,2.6,D*.5+.65,.55,5.2,.55);
    }

    const tiers=seg.floors;
    const tierH=(H-4.2)/tiers;
    for(let f=0;f<tiers;f++){
      const yBase=3.8+f*tierH;
      const stepOut=f===0?8.8:f===1?6.2:f===2?4.0:2.2+(f-2)*.35;
      const zFront=-D*.5-stepOut;
      const slabMat=seg.roofStyle==="pavilion"&&f===tiers-1?M.terracottaTrim:M.creamWall;
      addBox(sg,slabMat,0,yBase,zFront+stepOut*.5+1.2,L+1.2,.92,stepOut+2.8);
      addBox(sg,slabMat,0,yBase+.82,zFront+.25,L+1.2,.92,.44);
      const gMat=(f>=2)?M.nightWarmGlass:M.glassStand;
      addBox(sg,gMat,0,yBase+tierH*.52,zFront+1.35,L+.2,tierH-.92,.34);
      if(f===1&&(seg.id==="pub"||seg.id==="m1"||seg.id==="m2")){
        addBox(sg,M.hkjcBlue,0,yBase+1.08,zFront-1.15,L+.6,.52,3.0);
      }
    }

    if(seg.id==="pub"||seg.id==="m1"||seg.id==="m2"||seg.id==="m3"){
      for(let s=0;s<4;s++){
        addBox(sg,s%2?M.seatBlue:M.seatGold,0,.72+s*.70,-D*.5-10.6+s*1.5,L-1.0,.52,1.45);
      }
    }

    if(seg.roofStyle==="pavilion"){
      addBox(sg,M.terracottaTrim,0,H+.9,0,L+1.8,1.8,D+4.4);
      addBox(sg,M.terracottaTrim,-L*.48,H*.5,-D*.5-1.6,2.8,H,3.4);
      addBox(sg,M.terracottaTrim,L*.48,H*.5,-D*.5-1.6,2.8,H,3.4);
    }

    if(seg.roofStyle==="curved"){
      const rSpan=seg.cantilever;
      const yRoof=H+.4;
      const nArc=5;
      for(let k=0;k<nArc;k++){
        const t0=k/nArc,t1=(k+1)/nArc;
        const z0=-D*.25-t0*rSpan,z1=-D*.25-t1*rSpan;
        const y0=yRoof+1.15*t0+1.65*(t0**1.75);
        const y1=yRoof+1.15*t1+1.65*(t1**1.75);
        const segLen=Math.hypot(z1-z0,y1-y0)+.28;
        const slope=Math.atan2(y1-y0,z0-z1);
        addBox(sg,M.roofWhite,0,(y0+y1)*.5,(z0+z1)*.5,L+3.2,.55,segLen,0,slope,0);
        addBox(sg,M.roofSoffit,0,(y0+y1)*.5-.34,(z0+z1)*.5,L+2.4,.18,segLen*.96,0,slope,0);
      }
      const zProw=-D*.25-rSpan-.55,yProw=yRoof+2.85;
      addBox(sg,M.silverClad,0,yProw-.25,zProw,L+3.4,1.35,.55,0,.22,0);
      const stripLocal=new T.Vector3(0,yProw-.78,zProw-.28).applyAxisAngle(new T.Vector3(0,1,0),ry).add(new T.Vector3(mx,0,mz));
      roofLightMats.push(M4(stripLocal.x,stripLocal.y,stripLocal.z,L+2.2,.44,.44,ry));

      const nRibs=Math.max(5,Math.round(L/8.2));
      for(let i=0;i<nRibs;i++){
        const rx=-L*.46+i*(L*.92/Math.max(1,nRibs-1));
        const wp=new T.Vector3(rx,yRoof,-D*.25).applyAxisAngle(new T.Vector3(0,1,0),ry).add(new T.Vector3(mx,0,mz));
        ribSlots.push({x:wp.x,y:wp.y,z:wp.z,ry,scale:rSpan/23.5});
      }
    }else if(seg.roofStyle==="stepped"){
      addBox(sg,M.roofWhite,0,H+.6,-D*.25-5.5,L+2.0,.75,D+11.5);
    }else if(seg.roofStyle==="flat"){
      addBox(sg,M.roofWhite,0,H+.4,0,L+1.6,.8,D+1.2);
    }

    if(seg.hasPublicEnd){
      addBox(sg,M.silverClad,L*.5+2.6,17.2,D*.12,8.4,34.4,15.6);
      if(far)addBox(sg,M.hkjcBlue,L*.5+6.9,29.5,D*.12,.25,4.2,4.2);
      addBox(sg,M.creamWall,L*.5+1.8,13.5,-D*.32,5.6,27.0,11.2);
      addBox(sg,M.creamWall,L*.5+1.8,7.2,-D*.62,5.6,14.4,7.8);
      for(let k=0;k<4;k++)addBox(sg,M.galvSteel,L*.5+2.6,35.6,D*.12-4.2+k*2.8,.22,2.6,.22,0,0,.32);
    }

    if(seg.hasMembersEntry){
      const ex=L*.14,ez=D*.5;
      addBox(sg,M.silverClad,ex,10.8,ez+.45,22.4,19.4,1.2);
      addBox(sg,M.glassAtrium,ex,13.6,ez+1.08,13.2,10.6,.35);
      addBox(sg,M.silverClad,ex,13.2,ez+.55,11.4,.88,.88,0,0,.44);
      addBox(sg,M.silverClad,ex,14.2,ez+.45,11.4,.88,.88,0,0,-.44);
      for(let r=0;r<3;r++){
        for(let c=-3;c<=3;c++){
          addBox(sg,M.darkSteel,ex+c*2.9,22.8+r*3.0,ez+.28,1.55,1.45,.32);
        }
      }
      addBox(sg,M.darkSteel,ex,2.15,ez+.85,13.0,4.3,.6);
      addBox(sg,M.roofWhite,ex-8.6,2.25,ez+1.08,3.8,4.5,.32);
      addBox(sg,M.roofWhite,ex+8.6,2.25,ez+1.08,3.8,4.5,.32);
      addBox(sg,M.glassCanopy,ex,6.75,ez+2.65,16.8,.16,3.6,0,.06,0);
    }
  }

  // Seamless mitered corner-joint connector towers bridging every angle change between stands
  for(let i=0;i<standMeta.length-1;i++){
    const s0=standMeta[i],s1=standMeta[i+1];
    const jx=s0.seg.b[0],jz=s0.seg.b[1];
    const nx=(s0.ox+s1.ox)*.5,nz=(s0.oz+s1.oz)*.5;
    const nl=Math.hypot(nx,nz)||1;
    const avgD=(s0.seg.depth+s1.seg.depth)*.5;
    const minH=Math.min(s0.seg.h,s1.seg.h);
    const cx=jx+(nx/nl)*avgD*.56,cz=jz+(nz/nl)*avgD*.56;
    const cyl=new T.Mesh(new T.CylinderGeometry(avgD*.48,avgD*.48,minH,16),M.creamWall);
    cyl.position.set(cx,minH*.5,cz);
    grandstands.add(cyl);
    const gCyl=new T.Mesh(new T.CylinderGeometry(3.8,3.8,minH-2,12),M.glassStand);
    gCyl.position.set(jx+(nx/nl)*2.2,minH*.5,jz+(nz/nl)*2.2);
    grandstands.add(gCyl);
  }

  if(far){
    const farRibMats=ribSlots.map(r=>M4(r.x-Math.sin(r.ry)*11.5,r.y+1.1,r.z-Math.cos(r.ry)*11.5,.55,1.2,23.5*r.scale,r.ry,-.11,0));
    makeInst(roofGrp,boxGeo,M.roofRib,farRibMats);
  }
  makeInst(roofGrp,boxGeo,M.roofFloodStrip,roofLightMats);

  // ---- 3. Public Entrance Angled Glass Canopy (01.jpg, 02.jpg) — completely clear of SE End-Tower! ----
  const pubEntry=new T.Group();
  pubEntry.name="public_entrance_canopy";
  pubEntry.position.set(167.2,0,91.8);
  pubEntry.rotation.y=Math.atan2(0.488,0.873);
  grandstands.add(pubEntry);
  addBox(pubEntry,M.glassCanopy,0,7.45,0,17.2,.22,15.8,0,-.06,0);
  addBox(pubEntry,M.galvSteel,0,7.95,7.8,17.8,.62,.42);
  addBox(pubEntry,M.galvSteel,0,7.05,-7.8,17.8,.52,.38);
  addBox(pubEntry,M.galvSteel,-8.7,7.5,0,.38,.52,15.8);
  addBox(pubEntry,M.galvSteel,8.7,7.5,0,.38,.52,15.8);
  const rafterMats=[];
  for(let i=-3;i<=3;i++)rafterMats.push(M4(i*2.45,7.38,0,.22,.36,15.4,0,-.06,0));
  makeInst(pubEntry,boxGeo,M.darkSteel,rafterMats);
  addBox(pubEntry,M.darkSteel,-4.6,2.2,-4.4,7.8,4.4,3.8);
  addBox(pubEntry,M.paving,0,.12,0,24.0,.24,22.0);
  const canopyColLocs=[[-4.8,0,1.2],[0.0,0,1.2],[4.8,0,1.2]];
  if(far){
    for(const [cx,,cz] of canopyColLocs){
      const col=new T.Mesh(cylGeo,M.galvSteel);
      col.position.set(cx,3.6,cz);col.scale.set(.52,7.2,.52);
      pubEntry.add(col);
    }
  }

  // ---- 4. Parade Ring (馬匹亮相圈), Winning Post & Grounded Beer Garden Canopies (06.jpg, 09.jpg) ----
  const parade=new T.Group();
  parade.name="parade_ring";
  parade.position.set(-26.5,0,143.5);
  parade.rotation.y=Math.atan2(0.32,0.947);
  paradeGrp.add(parade);
  const roundedRectShape=(w,d,r)=>{
    const s=new T.Shape(),hw=w/2,hd=d/2;
    s.moveTo(-hw+r,-hd);s.lineTo(hw-r,-hd);s.absarc(hw-r,-hd+r,r,-Math.PI/2,0,false);
    s.lineTo(hw,hd-r);s.absarc(hw-r,hd-r,r,0,Math.PI/2,false);
    s.lineTo(-hw+r,hd);s.absarc(-hw+r,hd-r,r,Math.PI/2,Math.PI,false);
    s.lineTo(-hw,-hd+r);s.absarc(-hw+r,-hd+r,r,Math.PI,Math.PI*1.5,false);
    return s;
  };
  const prOuterG=new T.ExtrudeGeometry(roundedRectShape(66,14.8,7.0),{depth:.12,bevelEnabled:false});
  prOuterG.rotateX(-Math.PI/2);
  const prOuter=new T.Mesh(prOuterG,M.paradeOrange);prOuter.position.y=.13;parade.add(prOuter);
  const prInnerG=new T.ExtrudeGeometry(roundedRectShape(55,8.2,3.9),{depth:.10,bevelEnabled:false});
  prInnerG.rotateX(-Math.PI/2);
  const prInner=new T.Mesh(prInnerG,M.paradeGreen);prInner.position.y=.20;parade.add(prInner);
  addBox(parade,M.whiteRail,0,.68,-7.8,60,.92,.26);
  addBox(parade,M.whiteRail,0,.68,7.8,60,.92,.26);
  addBox(parade,M.hkjcBlue,0,.78,0,3.4,1.1,1.6);
  addBox(parade,M.whiteRail,0,1.42,0,4.8,.16,2.2);
  addBox(parade,M.whiteRail,-1.2,1.18,-1.4,3.8,.14,1.3);

  const winPos={x:26.5,y:.12,z:73.5,ry:Math.atan2(0.45,0.89)};
  if(far){
    const wg=new T.Group();wg.position.set(winPos.x,winPos.y,winPos.z);wg.rotation.y=winPos.ry;
    addBox(wg,M.hkjcGold,-2.4,3.5,0,.45,7.0,.45);
    addBox(wg,M.hkjcGold,2.4,3.5,0,.45,7.0,.45);
    addBox(wg,M.hkjcGold,0,7.1,0,5.3,.6,.45);
    paradeGrp.add(wg);
  }

  // Beer Garden trackside social canopies — each grounded with 4 steel corner posts & bar kiosk counter to y=0.12!
  const bgLocs=[[62,118],[72,113],[82,108],[92,103],[102,98],[112,93]];
  const tentCols=[0xc83232,0x2456a8,0x2a8f4c,0xe0a224];
  const tentPostMats=[],tentBaseMats=[];
  const tentAng=Math.atan2(0.488,0.873);
  bgLocs.forEach(([bx,bz],i)=>{
    const tm=mat(tentCols[i%tentCols.length],.72,.05);
    const roof=new T.Mesh(new T.ConeGeometry(3.2,1.8,4),tm);
    roof.position.set(bx,3.6,bz);roof.rotation.y=tentAng+Math.PI/4;
    paradeGrp.add(roof);
    // 4 grounded corner support posts connecting canopy eaves (y=2.72) straight to forecourt paving (y=0.12)
    const ca=Math.cos(tentAng),sa=Math.sin(tentAng);
    for(const [du,dv] of [[-2.0,-2.0],[2.0,-2.0],[-2.0,2.0],[2.0,2.0]]){
      tentPostMats.push(M4(bx+du*ca+dv*sa,1.42,bz-du*sa+dv*ca,.12,2.62,.12,tentAng));
    }
    // Grounded beverage/service counter kiosk beneath canopy
    tentBaseMats.push(M4(bx,.62,bz,2.1,1.0,2.1,tentAng));
  });
  makeInst(paradeGrp,boxGeo,M.galvSteel,tentPostMats);
  makeInst(paradeGrp,boxGeo,M.whiteRail,tentBaseMats);

  // ---- 5. Giant 53.76m × 6.08m Mitsubishi Diamond Vision Infield Tote Screen & Broadcast Pavilion (06.jpg) ----
  extrudePoly(toteGrp,M.silverClad,TOTE_PAV,4.4,.12);
  extrudePoly(toteGrp,M.metalRoof,TOTE_PAV,.45,4.52);
  const toteAng=Math.atan2(0.35,0.937);
  const toteRig=new T.Group();
  toteRig.name="diamond_vision_tote_screen";
  toteRig.position.set(80.5,0,53.2);
  toteRig.rotation.y=toteAng;
  toteGrp.add(toteRig);
  for(let i=-3;i<=3;i++){
    addBox(toteRig,M.galvSteel,i*8.2,5.8,-1.1,.55,11.6,.95);
    addBox(toteRig,M.galvSteel,i*8.2,3.4,-2.8,.35,6.8,.35,0,.38,0);
  }
  addBox(toteRig,M.galvSteel,0,7.8,-1.1,56.2,1.0,1.3);
  addBox(toteRig,M.galvSteel,0,14.6,-1.1,56.2,.90,1.2);
  addBox(toteRig,M.silverClad,0,11.2,-.55,55.2,6.8,.65);
  addBox(toteRig,M.toteFrame,0,11.2,.05,55.2,6.8,.55);
  const toteFace=addBox(toteRig,M.toteScreenDay,0,11.2,.40,53.76,6.08,.12);
  toteFace.name="tote_screen_face";
  addBox(toteRig,M.hedge,0,1.0,6.8,64.0,1.6,1.8);

  // ---- 6. Towering Stadium Floodlight Pylons (20 perimeter track pylons + 12 infield pitch masts — ALL solidly grounded!) ----
  const PYLON_POS=[
    [-242,42,-2.2],[-224,-66,-2.7],[-162,-142,-3.0],[-74,-146,3.14],
    [18,-146,3.14],[110,-148,3.14],[202,-148,2.95],[268,-112,2.2],
    [270,-58,1.7],[244,-6,1.05],[184,18,.45],[118,34,.35],
    [42,52,.42],[-28,76,.35],[-98,98,.25],[-168,108,-.35],
    // Outer perimeter high-masts ALL solidly grounded on STREET_APRON or OUTER turf!
    [-294,126,.78],[179,86,-.55],[298,-25,-1.55],[-235,-142,-.65],
  ];
  const mastBaseMats=[],mastShaftMats=[],farHeadMats=[],lampGlowMats=[];
  const mastGeo=new T.CylinderGeometry(.36,.78,38.0,10);
  for(const [px,pz,ang] of PYLON_POS){
    mastBaseMats.push(M4(px,1.2,pz,1.3,2.4,1.3));
    mastShaftMats.push(M4(px,19.2,pz,1,1,1));
    const lx=px-Math.sin(ang)*.95,lz=pz-Math.cos(ang)*.95;
    lampGlowMats.push(M4(lx,41.3,lz,2.9,3.3,.22,ang,-.34,0));
    if(far){
      farHeadMats.push(M4(px-Math.sin(ang)*.4,41.1,pz-Math.cos(ang)*.4,3.4,4.2,1.1,ang,-.24,0));
    }
  }
  makeInst(floodGrp,cylGeo,M.granite,mastBaseMats);
  makeInst(floodGrp,mastGeo,M.galvSteel,mastShaftMats);
  makeInst(floodGrp,boxGeo,M.lampLens,lampGlowMats);
  if(far)makeInst(floodGrp,boxGeo,M.darkSteel,farHeadMats);

  const INFIELD_LIGHTS=[
    [-58,-140],[-58,-62],[18,-140],[18,-62],[72,-138],[125,-138],
    [136,-62],[140,18],[58,42],[-34,42],[-125,-60],[-158,12]
  ];
  const inMastMats=[],inHeadMats=[];
  for(const [ix,iz] of INFIELD_LIGHTS){
    inMastMats.push(M4(ix,10.0,iz,.28,20.0,.28));
    inHeadMats.push(M4(ix,20.3,iz,2.2,.95,.65));
  }
  makeInst(floodGrp,cylGeo,M.galvSteel,inMastMats);
  makeInst(floodGrp,boxGeo,M.lampLens,inHeadMats);

  // ---- 7. Infield Recreation Ground Pavilions, Stormwater Pump House & Fan Room, HKFC Stands, & Grounded Infield Entrance ----
  extrudePoly(pavGrp,M.buffConcrete,CHANGE,4.4,.12);
  extrudePoly(pavGrp,M.darkSteel,CHANGE,.55,3.55);
  extrudePoly(pavGrp,M.metalRoof,CHANGE,.50,4.52);
  extrudePoly(pavGrp,M.buffConcrete,TOIL1,3.8,.12);
  extrudePoly(pavGrp,M.metalRoof,TOIL1,.45,3.92);
  extrudePoly(pavGrp,M.buffConcrete,TOIL2,3.8,.12);
  extrudePoly(pavGrp,M.metalRoof,TOIL2,.45,3.92);
  extrudePoly(pavGrp,M.granite,PUMP,4.2,.12);
  extrudePoly(pavGrp,M.infieldGrass,PUMP,.50,4.32);
  const fanRoom=new T.Mesh(new T.CylinderGeometry(5.9,5.9,5.4,24),M.silverClad);
  fanRoom.position.set(-16.3,2.8,-48.2);pavGrp.add(fanRoom);
  const fanLouv=new T.Mesh(new T.CylinderGeometry(6.05,6.05,1.8,24),M.darkSteel);
  fanLouv.position.set(-16.3,4.2,-48.2);pavGrp.add(fanLouv);
  const hkfcRot=-114.0*Math.PI/180;
  for(const [sx,sz,L,dir] of [[-240.6,-61.0,96,1],[-166.0,-33.3,104,-1]]){
    const g=new T.Group();g.position.set(sx,0,sz);g.rotation.y=hkfcRot;pavGrp.add(g);
    addBox(g,M.creamWall,0,4.2,-dir*1.4,L,8.4,5.0);
    addBox(g,M.glassStand,0,5.6,dir*1.2,L-4,2.8,.4);
    addBox(g,M.seatBlue,0,1.4,dir*2.6,L-4,1.2,2.4);
    addBox(g,M.seatBlue,0,2.6,dir*1.6,L-4,1.2,2.2);
    addBox(g,M.roofWhite,0,8.7,dir*1.2,L+2,.55,10.8);
  }

  // Historic Colonial Infield Entrance Arcade (04.jpg) grounded solidly on connected Wong Nai Chung Rd East apron pad!
  const inEnt=new T.Group();
  inEnt.name="infield_entrance_arcade";
  inEnt.position.set(-127.1,0,-193.6);
  inEnt.rotation.y=Math.PI-0.02;
  infieldGround.add(inEnt);
  // Grounded stone sidewalk & connecting walkway apron linking cleanly into OUTER turf edge
  addBox(inEnt,M.streetPad,0,.06,-1.8,44.0,.12,21.0);
  addBox(inEnt,M.heritageCream,0,2.7,0,34.0,5.4,6.2);
  addBox(inEnt,M.heritageRoof,0,6.1,0,34.8,1.5,6.8);
  addBox(inEnt,M.heritageCream,9.5,3.5,.35,7.4,7.0,6.6);
  addBox(inEnt,M.granite,9.5,2.2,3.7,4.2,4.4,.3);
  addBox(inEnt,M.darkSteel,9.5,2.0,3.88,3.2,4.0,.25);

  // ---- 8. Wong Nai Chung Road Street Context & Hong Kong Tramways Tracks (34.jpg, 03.jpg) ----
  const ROAD_PTS=[[-292,102],[-246,158],[-200,185],[-128,191],[-78,196],[6,200],[46,184],[164,114]];
  addRibbon(streetGround,M.paving,ROAD_PTS,14.0,.095,false);
  addRibbon(streetGround,M.asphalt,ROAD_PTS.map(([x,z])=>[x,z+8.5]),10.5,.11,false);

  // ---- 9. Close-detail & Blender Sculpted Hybrid Assets (NEVER loaded or invoked in distant "map"!) ----
  let closeHooks=null;
  if(!far&&typeof window.happyValleyCloseDetails==="function"){
    closeHooks=window.happyValleyCloseDetails({
      T,root,hk,M,
      groups:{grandstands,roofGrp,paradeGrp,toteGrp,floodGrp,pavGrp,nightGrp,trackGround,infieldGround,streetGround},
      helpers:{boxGeo,cylGeo,addBox,makeInst,M4},
      data:{standMeta,ribSlots,pubEntry,canopyColLocs,parade,winPos,toteRig,toteFace,PYLON_POS,INFIELD_LIGHTS,PITCHES,ROAD_PTS,innerRailPts,outerHomeRail}
    });
  }

  // ---- 10. Dynamic View Hook (balanced cinematic Happy Wednesday Night Racing lighting!) ----
  root.userData.setPreviewView=viewId=>{
    const isNight=viewId==="night";
    nightGrp.visible=isNight;
    if(hk.strength)hk.strength.value=isNight?.10:1.0;
    M.nightWarmGlass.emissiveIntensity=isNight?.88:0.0;
    M.lampLens.emissiveIntensity=isNight?2.8:.08;
    M.roofFloodStrip.emissiveIntensity=isNight?1.9:.05;
    M.hkjcGold.emissiveIntensity=isNight?.95:.10;
    M.toteScreenDay.emissiveIntensity=isNight?1.15:.22;
    if(closeHooks?.setNight)closeHooks.setNight(isNight);
  };

  // ---- 11. Curated Viewer Cameras (10 views including balanced unobstructed Happy Wednesday night view!) ----
  root.userData.detailViews={
    orbit:{target:[-15,18,15],theta:2.42,phi:1.14,span:240,frameWidth:590,mobile:{span:310,frameWidth:560}},
    grandstand:{target:[-20,18,132],theta:3.08,phi:1.38,distance:245,fieldOfView:44,mobile:{distance:300,fieldOfView:48}},
    night:{
      target:[-18,16,95],theta:2.72,phi:1.24,distance:265,fieldOfView:44,
      lightScale:[0.14,0.13,0.22],exposure:1.02,
      note:"快活週三夜賽燈光示意 · 20 座環場泛光燈塔、看台屋簷投光燈與中場大銀幕",
      mobile:{distance:320,fieldOfView:48}
    },
    parade:{target:[-24,8,144],theta:2.95,phi:1.22,distance:82,fieldOfView:44,mobile:{distance:102,fieldOfView:48}},
    tote:{target:[80,10,53],theta:0.42,phi:1.38,distance:56,fieldOfView:48,mobile:{distance:72,fieldOfView:52}},
    "public-entry":{target:[162,14,93],theta:1.18,phi:1.38,distance:54,fieldOfView:48,mobile:{distance:66,fieldOfView:52}},
    "members-entry":{target:[21,11,185],theta:0.28,phi:1.42,distance:42,fieldOfView:44,mobile:{distance:54,fieldOfView:48}},
    museum:{target:[-262,13,118],theta:-0.45,phi:1.40,distance:62,fieldOfView:44,mobile:{distance:78,fieldOfView:48}},
    infield:{target:[25,4,-38],theta:2.25,phi:1.05,distance:320,fieldOfView:46,mobile:{distance:385,fieldOfView:50}},
    roof:{target:[-10,10,5],theta:3.14,phi:.06,span:430,frameWidth:680,mobile:{span:520,frameWidth:660}}
  };

  hk.finish();
  return root;
};
