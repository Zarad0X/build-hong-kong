// Hong Kong Stadium (香港大球場), 55 Eastern Hospital Road, So Kon Po.
// Metres, heading 180 deg (+Z North Main Entrance on Eastern Hospital Rd, -Z South Stand & Scoreboards,
// +X West Grandstand, -X East Grandstand). Origin (0,0,0) at pitch center, pitch & Eastern Hospital Rd datum y=0.
// Plan & footprints: OpenStreetMap way/230843881 (site), way/230843882 (west roof), way/230843885 (east roof),
// way/230843887 (pitch), way/26468111 (Eastern Hospital Road).
// Roof span 240m arc, 12 deg outward arch tilt, dense under-roof space-frame grid, open pierced concrete rakers,
// 3-tier 40,000-seat dark forest-green bowl, continuous glazed Executive Suites, rounded south scoreboards +
// cream-beige south plant buildings, continuous red turnstile concourse, open-upper Red Rotunda, translucent NW
// Glass Pavilion, sage-grey/terracotta grand stairs & sunken Box Office arcade verified from dated photos.
window.buildHkStadium=detail=>{
  const T=window.THREE;
  const root=new T.Group();
  root.name="hk_stadium";
  const hk=window.makeHKFinishes(root,detail);
  const far=hk.far,atlas=hk.atlas,onMap=far||atlas;

  const grp=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const pitchGrp=grp("hk_stadium_pitch");
  const bowlGrp=grp("hk_stadium_seating_bowl");
  const concourseGrp=grp("hk_stadium_concourse_and_entries");
  const roofGrp=grp("hk_stadium_ptfe_roof_arches");
  const scoreGrp=grp("hk_stadium_south_scoreboards");
  const nightGrp=grp("hk_stadium_night_lighting");
  const valleyGrp=grp("hk_stadium_valley_context");
  const roadGrp=grp("hk_stadium_road_context");
  nightGrp.visible=false;

  // ---- Shared Materials (upgraded with metric procedural shaders in close/surfaces.js!) ----
  const mat=(color,roughness=.8,metalness=0,rest={})=>new T.MeshStandardMaterial({color,roughness,metalness,...rest});
  const M={
    ptfe:mat(0xf0f2ec,.54,.04,{emissive:0xdde8f2,emissiveIntensity:0.0,side:T.DoubleSide}),
    archSteel:mat(0xedf1f4,.32,.36),
    subTruss:mat(0xdce2e6,.38,.36),
    darkSteel:mat(0x282e34,.48,.46),
    galvSteel:mat(0xa0a8b0,.38,.56),
    concrete:mat(0xb8b7ae,.90,.02),
    concreteDark:mat(0x888a84,.92,.02),
    concreteWhite:mat(0xdcdcd5,.86,.02),
    concreteThrust:mat(0xbcb9af,.90,.02),
    beigePlant:mat(0xded2b5,.88,.02),
    canopyDark:mat(0x52575c,.74,.16,{side:T.DoubleSide}),
    stairCenter:mat(0x744d3e,.88,.02),
    stairCenterRiser:mat(0x5b3c30,.90,.02),
    stairWing:mat(0x6c756f,.88,.02),
    stairWingRiser:mat(0x7d8680,.90,.02),
    graniteLanding:mat(0x9a9c95,.90,.02),
    brickWalk:mat(0x8a6453,.92,.02),
    asphalt:mat(0x42474d,.94,0),
    turf:mat(0x507639,.92,0),
    pitchLine:mat(0xf2f5ee,.82,0,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
    apronDark:mat(0x34393e,.94,0),
    seatGreen:mat(0x1b3729,.82,.05),
    seatGreenDark:mat(0x162e22,.84,.05),
    aisleGrey:mat(0x828781,.90,.02),
    stadiumRed:mat(0xc02026,.42,.14),
    signGreen:mat(0x1c4f33,.56,.08),
    glassTeal:new T.MeshPhysicalMaterial({color:0x3b6f78,roughness:.12,metalness:.18,transparent:true,opacity:far?.88:.44,depthWrite:far,side:T.DoubleSide,emissive:0x142c33,emissiveIntensity:.08}),
    glassExec:new T.MeshPhysicalMaterial({color:0x23444e,roughness:.14,metalness:.22,transparent:true,opacity:far?.88:.50,depthWrite:far,emissive:0xd99b42,emissiveIntensity:0.0}),
    execLounge:mat(0x4a4338,.82,.05,{emissive:0xffc773,emissiveIntensity:.08}),
    scoreHousing:mat(0xc4c9ce,.42,.34),
    scoreBack:mat(0x707880,.62,.28),
    scoreScreenA:mat(0x242a30,.48,.16,{emissive:0x1a2634,emissiveIntensity:0.0}),
    scoreScreenB:mat(0x262c32,.48,.16,{emissive:0x1c2836,emissiveIntensity:0.0}),
    linearScreen:mat(0x181d22,.44,.14,{emissive:0xd48a34,emissiveIntensity:0.0}),
    lampLens:mat(0xeaf2fa,.18,.15,{emissive:0xf4f9ff,emissiveIntensity:.12}),
    warmLamp:mat(0xfff0cc,.24,.10,{emissive:0xffd88a,emissiveIntensity:.18}),
    hillGrass:mat(0x2b4a26,.96,0),
    goldBronze:mat(0x9c8244,.40,.52),
    tactileYellow:mat(0xa8925a,.88,0,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
  };

  // ---- Geometry & Instancing Helpers ----
  const boxGeo=new T.BoxGeometry(1,1,1);
  const cylGeo=new T.CylinderGeometry(1,1,1,12);
  const thinCyl=new T.CylinderGeometry(1,1,1,5,1,true);
  const addBox=(p,m,x,y,z,w,h,d,ry=0,rx=0,rz=0)=>{
    const o=new T.Mesh(boxGeo,m);
    o.position.set(x,y,z);o.scale.set(w,h,d);
    if(ry||rx||rz)o.rotation.set(rx,ry,rz);
    p.add(o);return o;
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
  const rodMat=(a,b,r)=>{
    const d=b.clone().sub(a),L=d.length();
    if(L<1e-4)return M4(a.x,a.y,a.z,r,.001,r);
    const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.multiplyScalar(1/L));
    return new T.Matrix4().compose(a.clone().lerp(b,.5),q,new T.Vector3(r,L,r));
  };

  // Master arch & roof plan functions (100% synced with studio/tools/hk-stadium/*.py!)
  const TILT_TAN=Math.tan(12*Math.PI/180);
  const U_MAX=0.79;
  const N_BAYS=12;
  const archCenter=(u,side=1)=>{
    const z=112.0*u;
    const h=43.0*(1-u*u*(0.88+0.12*u*u));
    const y=7.4+h;
    const x=side*(29.8+h*TILT_TAN);
    return new T.Vector3(x,y,z);
  };
  const roofEave=(s,side=1)=>new T.Vector3(side*(89.2-25.8*s*s),31.0-10.0*s*s,112.0*U_MAX*s);
  const roofCurvePt=(s,v,side=1)=>{
    const u=s*U_MAX;
    const a=archCenter(u,side);
    const xIn=a.x+side*1.35,yIn=a.y-.55;
    const e=roofEave(s,side);
    const x=xIn+(e.x-xIn)*v;
    const camber=(5.9-1.5*s*s)*4*v*(1-v);
    const y=yIn+(e.y+.42-yIn)*v+camber;
    return new T.Vector3(x,y,a.z);
  };

  function addLoft(parent,material,rings,closed=false,withUV=false){
    const pos=[],uvs=[],idx=[];
    const m=rings[0].length,n=rings.length;
    for(let i=0;i<n;i++){
      const r=rings[i];
      for(let j=0;j<m;j++){
        const p=r[j];
        pos.push(p[0],p[1],p[2]);
        if(withUV)uvs.push(i/(n-1)*8,j/(m-1)*6);
      }
    }
    const segs=closed?n:n-1;
    for(let i=0;i<segs;i++){
      const i1=(i+1)%n;
      for(let j=0;j<m-1;j++){
        const a=i*m+j,b=i*m+j+1,c=i1*m+j+1,d=i1*m+j;
        idx.push(a,b,c,a,c,d);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    if(withUV)g.setAttribute("uv",new T.Float32BufferAttribute(uvs,2));
    g.setIndex(idx);g.computeVertexNormals();
    const mesh=new T.Mesh(g,material);
    parent.add(mesh);return mesh;
  }

  // =========================================================================
  // 1. NATURAL TURF PITCH (105m x 68m inside 78m x 132m grass + dark tarmac track apron)
  // =========================================================================
  const baseApron=new T.Mesh(new T.CylinderGeometry(84,86,.16,40),M.apronDark);
  baseApron.scale.set(.96,1,1.16);baseApron.position.set(0,.08,0);
  pitchGrp.add(baseApron);

  const turfMesh=new T.Mesh(new T.BoxGeometry(78,.14,132),M.turf);
  turfMesh.position.set(0,.16,0);pitchGrp.add(turfMesh);

  const PW=68,PL=105,hl=PL/2,hw=PW/2,ly=.258;
  const pitchLineMats=[
    M4(-hw,ly,0,.20,.018,PL),M4(hw,ly,0,.20,.018,PL),
    M4(0,ly,-hl,PW,.018,.20),M4(0,ly,hl,PW,.018,.20),M4(0,ly,0,PW,.018,.20),
  ];
  for(const s of [-1,1]){
    pitchLineMats.push(M4(0,ly,s*(hl-16.5),40.32,.018,.18));
    pitchLineMats.push(M4(-20.16,ly,s*(hl-8.25),.18,.018,16.5));
    pitchLineMats.push(M4(20.16,ly,s*(hl-8.25),.18,.018,16.5));
    pitchLineMats.push(M4(0,ly,s*(hl-5.5),18.32,.018,.16));
    pitchLineMats.push(M4(-9.16,ly,s*(hl-2.75),.16,.018,5.5));
    pitchLineMats.push(M4(9.16,ly,s*(hl-2.75),.16,.018,5.5));
  }
  makeInst(pitchGrp,boxGeo,M.pitchLine,pitchLineMats);
  const centerCircle=new T.Mesh(new T.RingGeometry(9.06,9.24,40),M.pitchLine);
  centerCircle.rotation.x=-Math.PI/2;centerCircle.position.y=ly+.008;
  pitchGrp.add(centerCircle);

  const barrierMats=[
    M4(-39.4,.70,0,.55,1.12,134),M4(39.4,.70,0,.55,1.12,134),
    M4(0,.70,-67.5,79.2,1.12,.55),M4(0,.70,67.5,79.2,1.12,.55),
  ];
  makeInst(pitchGrp,boxGeo,M.concreteDark,barrierMats);

  // =========================================================================
  // 2. THREE-TIER DARK FOREST-GREEN SEATING BOWL, OPEN STEPPED UPPER SOFFITS
  //    & CONTINUOUS RECESSED GLAZED EXECUTIVE SUITES (10.jpg, 24.jpg, 31.jpg, 35.jpg)
  // =========================================================================
  const N_BOWL_SEG=24;
  const execMullMats=[],execRailMats=[];
  for(const side of [1,-1]){
    const lowerRings=[],lowerServiceWall=[],upperRings=[],upperSoffitRings=[];
    for(let i=0;i<=N_BOWL_SEG;i++){
      const s=-1+2*i/N_BOWL_SEG;
      // West lower stand terminates cleanly at z=+68.0 to open the authentic NW Pavilion ground breezeway (34.jpg!)
      const z=side>0?(-78.0+(68.0-(-78.0))*(i/N_BOWL_SEG)):(s*78.0);
      const sl=z/78.0;
      const belly=1-0.28*sl*sl;
      const x0=side*(39.5+3.5*(1-belly));
      const x1=side*(59.0-6.5*sl*sl);
      const y0=1.25,y1=10.6-1.4*sl*sl;
      const ring=[
        [x0,0,z],[x0,y0,z],
        [x0+(x1-x0)*.34,y0+(y1-y0)*.34,z],
        [x0+(x1-x0)*.68,y0+(y1-y0)*.68,z],
        [x1,y1,z],[x1,y1-1.2,z],[x1,0,z]
      ];
      lowerRings.push(side<0?ring:[...ring].reverse());

      const zU=s*84.0;
      const eOut=89.2-25.8*s*s;
      const xU0=side*(52.5-5.2*s*s);
      const xU1=side*(eOut-4.4);
      const yU0=15.6-1.8*s*s;
      const yU1=28.8-10.4*s*s;
      const uRing=[
        [xU0,yU0-.9,zU],[xU0,yU0,zU],
        [xU0+(xU1-xU0)*.34,yU0+(yU1-yU0)*.34,zU],
        [xU0+(xU1-xU0)*.68,yU0+(yU1-yU0)*.68,zU],
        [xU1,yU1,zU],[xU1+side*.6,yU1+.25,zU]
      ];
      upperRings.push(side<0?uRing:[...uRing].reverse());

      // Recessed lower ground-level concrete service wall STRICTLY BELOW y=6.2m (closed 4-sided volume!)
      // West side (side>0) stops cleanly at z=+68.0 matching lowerRings so ZERO uncapped wall intrudes into 27.jpg or 34.jpg!
      const zSvc=side>0?(-84.0+(68.0-(-84.0))*(i/N_BOWL_SEG)):zU;
      const sSvc=zSvc/84.0,eOutSvc=89.2-25.8*sSvc*sSvc;
      const xSvc=side*(eOutSvc-19.2);
      const svcR=[[xSvc,0,zSvc],[xSvc,6.2,zSvc],[xSvc-side*2.2,6.2,zSvc],[xSvc-side*2.2,0,zSvc],[xSvc,0,zSvc]];
      lowerServiceWall.push(side>0?svcR:[...svcR].reverse());

      // Authentic stepped structural concrete soffit directly under cantilevered upper tier (exposed cleanly between open rakers in 35.jpg!)
      // Includes continuous rear concrete windbreak parapet rising to yU1+1.85+0.35*s^2 so ZERO raker tips poke over rim in 24/31.jpg!
      const yParapet=yU1+1.85+0.35*s*s;
      const fRing=[[xU0,yU0-.85,zU]];
      const nStep=5;
      for(let st=0;st<nStep;st++){
        const t0=st/nStep,t1=(st+1)/nStep;
        const xs0=xU0+(xU1-xU0)*t0,ys0=yU0+(yU1-yU0)*t0-1.15;
        const xs1=xU0+(xU1-xU0)*t1,ys1=yU0+(yU1-yU0)*t1-1.15;
        fRing.push([xs0,ys0,zU],[xs1,ys0+.25,zU],[xs1,ys1,zU]);
      }
      fRing.push(
        [xU1+side*1.2,yU1-.6,zU],
        [xU1+side*1.2,yParapet,zU],
        [xU1+side*.55,yParapet,zU],
        [xU1+side*.55,yU1+.20,zU]
      );
      // Winding faces OUTWARD/DOWNWARD toward rakers so stepped concrete soffit & top parapet render 100% solid!
      upperSoffitRings.push(side>0?fRing:[...fRing].reverse());
    }
    addLoft(bowlGrp,M.seatGreen,lowerRings,false,true);
    addLoft(bowlGrp,M.seatGreen,upperRings,false,true);
    addLoft(bowlGrp,M.concreteDark,lowerServiceWall,false);
    addLoft(bowlGrp,M.concrete,upperSoffitRings,false);

    // Solid thick concrete North & South gable end closures sealing upper-tier soffits & lower stand ends cleanly
    for(const endS of [-1,1]){
      const zE=endS*84.0,eOut=89.2-25.8;
      const xU0=side*(52.5-5.2),xU1=side*(eOut-4.4);
      const yU0=15.6-1.8,yU1=28.8-10.4,yPar=yU1+2.20;
      const sh=new T.Shape();
      sh.moveTo(Math.min(xU0,xU1),yU0-1.3);sh.lineTo(Math.max(xU0,xU1),yU0-1.3);
      if(side>0){sh.lineTo(xU1+1.2,yPar);sh.lineTo(xU1+.55,yPar);sh.lineTo(xU0,yU0);}
      else{sh.lineTo(xU0,yU0);sh.lineTo(xU1-.55,yPar);sh.lineTo(xU1-1.2,yPar);}
      sh.closePath();
      const eg=new T.ExtrudeGeometry(sh,{depth:.95,bevelEnabled:false});
      const em=new T.Mesh(eg,M.concrete);
      em.position.z=endS>0?zE-.95:zE;
      bowlGrp.add(em);

      // Seal North/South end gables of lower seating stand cleanly (hides raw green underside in 27.jpg!)
      const zL=(side>0&&endS>0)?68.0:(endS*78.0);
      const sl=zL/78.0,belly=1-0.28*sl*sl;
      const xL0=side*(39.5+3.5*(1-belly)),xL1=side*(59.0-6.5*sl*sl),yL0=1.25,yL1=10.6-1.4*sl*sl;
      const lsh=new T.Shape();
      lsh.moveTo(Math.min(xL0,xL1),0);lsh.lineTo(Math.max(xL0,xL1),0);
      if(side>0){lsh.lineTo(xL1,yL1-.08);lsh.lineTo(xL0,yL0-.08);}
      else{lsh.lineTo(xL0,yL0-.08);lsh.lineTo(xL1,yL1-.08);}
      lsh.closePath();
      const leg=new T.ExtrudeGeometry(lsh,{depth:.75,bevelEnabled:false});
      const lem=new T.Mesh(leg,M.concrete);
      lem.position.z=endS>0?zL-.75:zL;
      bowlGrp.add(lem);
    }

    // Continuous Recessed Glazed Executive Suites + Warm Backlit Interior Lounge + Solid Concrete Exterior Rear Enclosure (10.jpg, 24.jpg, 35.jpg!)
    const execGlassRings=[],execLoungeRings=[],execBackConcRings=[],execBalcRings=[],execFasciaRings=[],execLowerFasciaRings=[];
    for(let i=0;i<=20;i++){
      const s=-1+2*i/20,z=s*75.0;
      const xB=side*(52.6-5.2*s*s);
      const xG=side*(57.4-5.4*s*s);
      const xL=side*(61.0-5.4*s*s);
      const yB=10.8-1.0*s*s;
      const gR=[[xG,yB+.8,z],[xG,yB+4.4,z]];
      const lR=[[xL,yB+.6,z],[xL,yB+4.5,z],[xG,yB+4.5,z],[xG,yB+4.2,z],[xL-side*.3,yB+4.2,z],[xL-side*.3,yB+.6,z]];
      const bcR=[[xL+side*.35,yB-1.6,z],[xL+side*.35,yB+5.2,z]];
      const bR=[[xB,yB-.7,z],[xB,yB+.6,z],[xG,yB+2.2,z],[xG,yB-.7,z],[xB,yB-.7,z]];
      const fR=[[xB-side*.35,yB+3.9,z],[xB-side*.35,yB+4.85,z],[xB+side*1.2,yB+4.85,z],[xB+side*1.2,yB+3.9,z],[xB-side*.35,yB+3.9,z]];
      const lfR=[[xB-side*.35,yB-1.15,z],[xB-side*.35,yB+.05,z],[xB+side*.65,yB+.05,z],[xB+side*.65,yB-1.15,z],[xB-side*.35,yB-1.15,z]];
      execGlassRings.push(side>0?gR:[...gR].reverse());
      execLoungeRings.push(side>0?lR:[...lR].reverse());
      execBackConcRings.push(side>0?bcR:[...bcR].reverse());
      execBalcRings.push(side<0?bR:[...bR].reverse());
      execFasciaRings.push(side<0?fR:[...fR].reverse());
      execLowerFasciaRings.push(side<0?lfR:[...lfR].reverse());
      if(i>0&&i<20){
        execMullMats.push(M4(xG-side*.06,yB+2.6,z,.14,3.7,.14));
        execRailMats.push(M4(xB-side*.12,yB+1.05,z,.07,.92,.07));
      }
    }
    addLoft(bowlGrp,M.glassExec,execGlassRings,false);
    addLoft(bowlGrp,M.execLounge,execLoungeRings,false);
    addLoft(bowlGrp,M.concrete,execBackConcRings,false);
    addLoft(bowlGrp,M.seatGreenDark,execBalcRings,false,true);
    addLoft(bowlGrp,M.concrete,execFasciaRings,false);
    addLoft(bowlGrp,M.concrete,execLowerFasciaRings,false);

    // Flush-integrated Midfield Linear Electronic Scoreboard (replaces jarring white box!)
    addBox(bowlGrp,M.darkSteel,side*52.0,15.15,0,.55,1.25,22.0);
    addBox(bowlGrp,M.linearScreen,side*51.70,15.15,0,.14,.98,21.2);
  }
  makeInst(bowlGrp,boxGeo,M.darkSteel,execMullMats);
  makeInst(bowlGrp,boxGeo,M.darkSteel,execRailMats);

  // 2b. Iconic Open South Stand (-Z, 24-row stand)
  const southRings=[],southBackRings=[];
  for(let i=0;i<=16;i++){
    const s=-1+2*i/16;
    const x=s*48.0;
    const curve=8.5*s*s;
    const z0=-68.0+curve,z1=-91.5+curve*.85;
    const y0=1.25,y1=14.4-2.4*s*s;
    southRings.push([[x,0,z1],[x,y1-1.2,z1],[x,y1,z1],[x,y0+(y1-y0)*.5,(z0+z1)*.5],[x,y0,z0],[x,0,z0]]);
    southBackRings.push([[x,0,z1+.08],[x,y1+.8,z1+.08],[x,y1+.8,z1-3.2],[x,0,z1-3.2]]);
  }
  addLoft(bowlGrp,M.seatGreen,southRings,false,true);
  addLoft(bowlGrp,M.concrete,southBackRings,false);

  // 2c. Open North Stand (+Z, lower 14-row horseshoe opening wide to NW Pavilion breezeway at x=+24.0!)
  const northRings=[],northConcourseRings=[];
  for(let i=0;i<=16;i++){
    const x=-48.0+(24.0-(-48.0))*(i/16);
    const s=x/48.0;
    const curve=9.5*s*s;
    const z0=68.0-curve,z1=87.5-curve*.75;
    const y0=1.25,y1=6.1;
    northRings.push([[x,0,z0],[x,y0,z0],[x,(y0+y1)*.5,(z0+z1)*.5],[x,y1,z1],[x,0,z1]]);
    // Outward-facing top (+Y) & vertical walls sealing north concourse cleanly (3.5 cm step above top stair tread -> zero coplanar flicker!)
    northConcourseRings.push([[x,0,z1],[x,6.035,z1],[x,6.035,z1+10.5],[x,0,z1+10.5]]);
  }
  addLoft(bowlGrp,M.seatGreen,northRings,false,true);
  addLoft(concourseGrp,M.graniteLanding,northConcourseRings,false);
  // Solid weathered concrete end-gable capping the West end of North Stand at x=+24.0 (opens 34.jpg breezeway cleanly into bowl!)
  {
    const s=24.0/48.0,curve=9.5*s*s,z0=68.0-curve,z1=87.5-curve*.75;
    const nsh=new T.Shape();
    nsh.moveTo(z0,0);nsh.lineTo(z1+10.5,0);nsh.lineTo(z1+10.5,6.035);nsh.lineTo(z1,6.02);nsh.lineTo(z0,1.17);nsh.closePath();
    const neg=new T.ExtrudeGeometry(nsh,{depth:.65,bevelEnabled:false});
    neg.rotateY(-Math.PI/2);
    const nem=new T.Mesh(neg,M.concrete);
    nem.position.set(24.0,0,0);
    bowlGrp.add(nem);
  }

  // 2d. Flush-embedded radial weathered-grey concrete stepped aisles across all 4 stands
  const aisleMats=[];
  for(const side of [1,-1]){
    for(let k=-5;k<=5;k++){
      const z=k*13.6,s=z/84.0,eOut=89.2-25.8*s*s;
      const xU0=52.5-5.2*s*s,xU1=eOut-4.6;
      const yU0=15.6-1.8*s*s,yU1=28.8-10.4*s*s;
      const dx=xU1-xU0,dy=yU1-yU0;
      aisleMats.push(M4(side*(xU0+xU1)*.5,(yU0+yU1)*.5+.02,z,Math.hypot(dx,dy)-.4,.22,1.12,0,0,side*Math.atan2(dy,dx)));
      if(Math.abs(k)<=4){
        const sl=z/78.0,belly=1-0.28*sl*sl;
        const xL0=39.5+3.5*(1-belly),xL1=59.0-6.5*sl*sl;
        const yL0=1.25,yL1=10.6-1.4*sl*sl;
        const ldx=xL1-xL0,ldy=yL1-yL0;
        aisleMats.push(M4(side*(xL0+xL1)*.5,(yL0+yL1)*.5+.02,z,Math.hypot(ldx,ldy)-.3,.20,1.04,0,0,side*Math.atan2(ldy,ldx)));
      }
    }
  }
  for(let k=-3;k<=3;k++){
    const x=k*11.2,s=x/48,curve=8.5*s*s;
    const z0=-68.0+curve,z1=-91.5+curve*.85,y1=14.4-2.4*s*s;
    const dz=z0-z1,dy=y1-1.25;
    aisleMats.push(M4(x,(1.25+y1)*.5+.02,(z0+z1)*.5,1.10,.20,Math.hypot(dz,dy)-.3,0,Math.atan2(dy,dz),0));
    const nCurve=9.5*s*s,nz0=68.0-nCurve,nz1=87.5-nCurve*.75;
    const ndz=nz1-nz0,ndy=6.1-1.25;
    if(x<=23.0)aisleMats.push(M4(x,(1.25+6.1)*.5+.02,(nz0+nz1)*.5,1.02,.20,Math.hypot(ndz,ndy)-.3,0,-Math.atan2(ndy,ndz),0));
  }
  makeInst(bowlGrp,boxGeo,M.aisleGrey,aisleMats);

  // =========================================================================
  // 3. TWIN SWEEPING PTFE ROOFS, DENSE UNDER-ROOF SPACE-FRAME GRID, CONTINUOUS
  //    WHITE OUTER EAVES BOX BEAM, GROUNDED OPEN RAKERS & ARCH-MOUNTED FLOODLIGHTS
  // =========================================================================
  const rakerSlots=[];
  const floodSlots=[];
  const subTrussMats=[],eavePipeMats=[],farRakerMats=[],farFloodMats=[],rakerPierMats=[];

  for(const side of [1,-1]){
    // 3a. Continuous white outer eaves box gutter beam landing squarely atop all concrete rakers (outward-wound + capped ends!)
    const eaveBeamRings=[];
    for(let b=0;b<=N_BAYS;b++){
      const s=-1+2*b/N_BAYS;
      const e=roofEave(s,side);
      const r=[[e.x-side*1.35,e.y-.65,e.z],[e.x-side*1.35,e.y+.75,e.z],[e.x+side*.35,e.y+.75,e.z],[e.x+side*.35,e.y-.65,e.z],[e.x-side*1.35,e.y-.65,e.z]];
      eaveBeamRings.push(side<0?r:[...r].reverse());
    }
    addLoft(roofGrp,M.concreteWhite,eaveBeamRings,false);
    for(const endS of [-1,1]){
      const e=roofEave(endS,side);
      addBox(roofGrp,M.concreteWhite,e.x-side*.50,e.y+.05,e.z,1.72,1.42,.36);
    }

    // 3b. Open sculpted closed-Y concrete rakers — EVERY SINGLE RAKER grounded cleanly on a full-height pier to y=-0.5!
    //     Downpipe follows the exact curved outer concrete spine (ZERO oblique floating rod across open cutouts — 35.jpg!)
    const pipeSpine=[[15.10,17.30],[14.12,16.02],[11.92,14.10],[9.52,11.95],[7.52,10.05],[5.82,8.25],[4.22,6.10],[2.92,3.88],[1.98,1.80],[1.42,0.0]];
    for(let b=0;b<=N_BAYS;b++){
      const s=-1+2*b/N_BAYS;
      const e=roofEave(s,side);
      const radialAng=Math.atan2(51.6*s,112.0*U_MAX);
      const yaw=side>0?-radialAng:Math.PI+radialAng;
      const skipNwPav=side>0&&b===N_BAYS;
      const yScale=1.0-0.18*s*s;
      const baseX=e.x-side*15.2*Math.cos(radialAng);
      const baseZ=e.z-15.2*Math.sin(radialAng);
      const baseY=Math.max(5.4,e.y-18.0*yScale);
      if(!skipNwPav){
        rakerSlots.push({x:baseX,y:baseY,z:baseZ,ry:yaw,yScale,side,s,eave:e});
        // Full-height grounded square concrete structural pier directly beneath raker foot (ZERO floating stubs!)
        rakerPierMats.push(M4(baseX,baseY*.5-.25,baseZ,1.75,baseY+.6,1.65,yaw));
        // Flush rainwater downpipe tucked tightly 0.09 m outside the raker curved outer concrete spine (35.jpg!)
        if(!far){
          const cR=Math.cos(radialAng),sR=Math.sin(radialAng);
          const toW=(lx,ly)=>new T.Vector3(baseX+side*lx*cR,baseY+ly*yScale,baseZ+lx*sR);
          const pts=pipeSpine.map(([lx,ly])=>toW(lx+.09,ly));
          pts.push(new T.Vector3(baseX+side*1.12*cR,baseY-.65,baseZ+1.12*sR));
          pts.push(new T.Vector3(baseX+side*1.12*cR,0.0,baseZ+1.12*sR));
          for(let k=0;k<pts.length-1;k++)eavePipeMats.push(rodMat(pts[k],pts[k+1],.095));
        }
        if(far){
          farRakerMats.push(M4(e.x-side*7.2,baseY+8.8*yScale,e.z,14.5,1.5,.95,yaw,0,side*.76));
        }
      }
    }

    // 3c. Dense under-roof tubular steel space-frame lattice: 25 radial curved trusses, 6 purlin runs & bay cross-bracing (01.jpg, 10.jpg, 31.jpg!)
    const nRad=far?N_BAYS:N_BAYS*2;
    const radTop=[],radBot=[];
    for(let i=0;i<=nRad;i++){
      const s=-1+2*i/nRad;
      const isMain=far||(i%2===0);
      const nSeg=far?4:8;
      const rowT=[],rowB=[];
      for(let k=0;k<=nSeg;k++){
        const v=k/nSeg;
        const pTop=roofCurvePt(s,v,side);
        // Tuck entire under-roof space-frame cleanly BELOW deepest PTFE valley soffit (ZERO steel lines poking through top membrane!)
        const valleyClear=1.22+0.28*Math.sin(Math.PI*v);
        pTop.y-=valleyClear;
        const depth=isMain?(1.35*Math.sin(Math.PI*(.12+.76*v))+.52):.82;
        const pBot=pTop.clone();pBot.y-=depth;
        rowT.push(pTop);rowB.push(pBot);
        if(k>0){
          subTrussMats.push(rodMat(rowT[k-1],pTop,isMain?.16:.11));
          if(!far){
            subTrussMats.push(rodMat(rowB[k-1],pBot,isMain?.13:.09));
            if(isMain){
              subTrussMats.push(rodMat(rowT[k-1],pBot,.085));
              subTrussMats.push(rodMat(pTop,pBot,.08));
            }
          }
        }
      }
      radTop.push(rowT);radBot.push(rowB);
    }
    if(!far){
      // 6 continuous longitudinal purlin rows + alternating X-diagonals across all 24 half-bays
      const purlinIdx=[1,2,3,4,5,6,7,8];
      for(let i=0;i<nRad;i++){
        for(const ki of purlinIdx){
          const r=ki===8?.15:.10;
          subTrussMats.push(rodMat(radTop[i][ki],radTop[i+1][ki],r));
          if(ki===2||ki===4||ki===6||ki===8)subTrussMats.push(rodMat(radBot[i][ki],radBot[i+1][ki],.095));
        }
        // Crisp X-bracing diagonals in roof plane (unmistakable space-frame grid seen in 01.jpg, 10.jpg, 29.jpg, 31.jpg!)
        for(const [k0,k1] of [[1,3],[3,5],[5,7],[7,8]]){
          if((i+k0)%2===0)subTrussMats.push(rodMat(radTop[i][k0],radTop[i+1][k1],.07));
          else subTrussMats.push(rodMat(radTop[i][k1],radTop[i+1][k0],.07));
        }
        // Outer eave side triangular truss joining PTFE lip to continuous white eaves box beam (35.jpg!)
        const s0=-1+2*i/nRad,s1=-1+2*(i+1)/nRad;
        const e0=roofEave(s0,side),e1=roofEave(s1,side);
        subTrussMats.push(rodMat(radTop[i][8],e0,.11),rodMat(radTop[i][8],e1,.095));
      }
    }

    // 3d. 10 Floodlight Banks mounted DIRECTLY onto main arch lower chords & inner truss with brackets (ZERO floating black bars!)
    for(let f=0;f<10;f++){
      const s=-0.72+2*0.72*(f/9);
      const u=s*U_MAX;
      const a=archCenter(u,side);
      // Positioned snugly right beneath main arch lower chord (arch depth 3.5m -> lower chord at y = a.y - 1.75)
      const fx=a.x+side*.75,fy=a.y-1.65,fz=a.z;
      const ry=side>0?0:Math.PI;
      floodSlots.push({x:fx,y:fy,z:fz,ry,side,s});
      if(!far){
        // Heavy twin tubular mounting brackets tying floodlight rack directly up to main arch chords!
        for(const dz of [-3.2,0,3.2]){
          subTrussMats.push(rodMat(new T.Vector3(a.x,a.y-1.2,fz+dz),new T.Vector3(fx,fy-1.0,fz+dz),.11));
        }
      }else{
        farFloodMats.push(M4(fx,fy-1.0,fz,1.1,1.1,7.8,ry));
      }
    }
  }
  makeInst(roofGrp,thinCyl,M.subTruss,subTrussMats);
  if(eavePipeMats.length)makeInst(concourseGrp,thinCyl,M.darkSteel,eavePipeMats);
  makeInst(concourseGrp,boxGeo,M.concrete,rakerPierMats);

  if(far){
    for(const side of [1,-1]){
      const rRings=[];
      for(let b=0;b<=12;b++){
        const s=-1+2*b/12;
        const row=[];
        for(let k=0;k<=5;k++){
          const p=roofCurvePt(s,k/5,side);
          row.push([p.x,p.y,p.z]);
        }
        rRings.push(side<0?row:[...row].reverse());
      }
      addLoft(roofGrp,M.ptfe,rRings,false);
      const archSegMats=[];
      let prevA=null;
      for(let i=0;i<=18;i++){
        const u=-1+2*i/18;
        const pt=archCenter(u,side);
        if(prevA)archSegMats.push(rodMat(prevA,pt,1.55));
        prevA=pt;
      }
      makeInst(roofGrp,cylGeo,M.archSteel,archSegMats);
    }
    makeInst(concourseGrp,boxGeo,M.concrete,farRakerMats);
    makeInst(roofGrp,boxGeo,M.lampLens,farFloodMats);
    for(const sx of [-1,1])for(const sz of [-1,1]){
      addBox(concourseGrp,M.concreteThrust,sx*29.8,3.6,sz*113.0,3.2,6.2,7.0,0,sz*-.42,0);
    }
  }

  // =========================================================================
  // 4. CHUNKY ROUNDED-CORNER SILVER-GREY SOUTH SCOREBOARDS & CREAM-BEIGE SOUTH
  //    PLANT / ANCILLARY BUILDINGS (13.jpg, 05.jpg, 10.jpg, 24.jpg)
  // =========================================================================
  const makeRoundedBox=(w,h,d,r=.85)=>{
    const s=new T.Shape(),hw=w/2,hh=h/2;
    s.moveTo(-hw+r,-hh);s.lineTo(hw-r,-hh);s.quadraticCurveTo(hw,-hh,hw,-hh+r);
    s.lineTo(hw,hh-r);s.quadraticCurveTo(hw,hh,hw-r,hh);
    s.lineTo(-hw+r,hh);s.quadraticCurveTo(-hw,hh,-hw,hh-r);
    s.lineTo(-hw,-hh+r);s.quadraticCurveTo(-hw,-hh,-hw+r,-hh);
    const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:.18,bevelSize:.16,bevelSegments:2});
    g.translate(0,0,-d/2);
    return g;
  };
  const scoreSpecs=[
    {id:"east",x:-8.2,w:12.6,h:9.2,sw:10.0,sh:6.8,mat:M.scoreScreenA},
    {id:"west",x:8.4,w:15.2,h:9.8,sw:12.8,sh:7.6,mat:M.scoreScreenB},
  ];
  const scoreFaces={};
  for(const sc of scoreSpecs){
    addBox(scoreGrp,M.concrete,sc.x-sc.w*.27,9.8,-97.2,2.4,19.6,3.0);
    addBox(scoreGrp,M.concrete,sc.x+sc.w*.27,9.8,-97.2,2.4,19.6,3.0);
    const body=new T.Mesh(makeRoundedBox(sc.w,sc.h,2.4,.92),M.scoreHousing);
    body.position.set(sc.x,22.4,-97.0);scoreGrp.add(body);
    // Deep recessed dark bezel + projecting top & side sun-visor hood (10.jpg, 13.jpg, 24.jpg!)
    addBox(scoreGrp,M.darkSteel,sc.x,22.4,-95.72,sc.sw+.65,sc.sh+.65,.32);
    addBox(scoreGrp,M.scoreBack,sc.x,22.4+sc.sh*.5+.38,-95.25,sc.sw+.90,.28,1.10);
    addBox(scoreGrp,M.scoreBack,sc.x-sc.sw*.5-.38,22.4,-95.35,.26,sc.sh+.80,.85);
    addBox(scoreGrp,M.scoreBack,sc.x+sc.sw*.5+.38,22.4,-95.35,.26,sc.sh+.80,.85);
    addBox(scoreGrp,M.scoreBack,sc.x,22.4,-98.35,sc.w-1.4,sc.h-1.4,.55);
    const face=addBox(scoreGrp,sc.mat,sc.x,22.4,-95.55,sc.sw,sc.sh,.12);
    face.name=`scoreboard_screen_${sc.id}`;
    scoreFaces[sc.id]=face;
  }
  addBox(scoreGrp,M.concrete,0,9.0,-96.2,6.4,18.0,3.2);
  addBox(scoreGrp,M.darkSteel,0,15.2,-94.4,9.8,3.2,2.2);

  // Prominent pale cream-beige multi-storey plant & ancillary buildings directly behind South Stand (13.jpg & 05.jpg!)
  const southPlant=grp("south_plant_buildings",concourseGrp);
  // Main 3-storey cream-beige block behind scoreboards
  addBox(southPlant,M.beigePlant,-2.0,5.6,-112.5,36.0,11.2,13.5);
  addBox(southPlant,M.concrete,-2.0,11.45,-112.5,36.6,.55,14.1);
  // Recessed dark horizontal mechanical louver bands & concrete pilasters on cream-beige block (13.jpg, 05.jpg)
  for(const ly0 of [3.2,6.6,9.2]){
    addBox(southPlant,M.darkSteel,-2.0,ly0,-119.32,31.5,1.25,.18);
    addBox(southPlant,M.darkSteel,-20.08,ly0,-112.5,.18,1.25,10.5);
    addBox(southPlant,M.darkSteel,16.08,ly0,-112.5,.18,1.25,10.5);
  }
  for(const px of [-16,-8,0,8,14])addBox(southPlant,M.beigePlant,px,5.6,-119.4,.95,11.2,.45);
  // Stepped lower cream-beige south-east annex + white-roofed east chiller house (05.jpg & 13.jpg!)
  addBox(southPlant,M.beigePlant,-11.5,4.2,-123.5,17.5,8.4,9.5);
  addBox(southPlant,M.concrete,-11.5,8.55,-123.5,18.0,.45,10.0);
  addBox(southPlant,M.beigePlant,12.5,3.8,-122.0,16.0,7.6,10.5);
  addBox(southPlant,M.concreteWhite,12.5,7.75,-122.0,16.4,.42,10.9);
  // Rooftop AHU chillers & exhaust stacks on South plant roof (visible in 05.jpg & 13.jpg!)
  for(const [ax,az,aw,ah,ad] of [[-12,-112,5.5,2.2,3.4],[2,-113,7.2,2.5,4.2],[12,-121,4.6,1.8,3.2]]){
    addBox(southPlant,M.scoreHousing,ax,11.7+ah*.5-(az<-118?3.9:0),az,aw,ah,ad);
  }

  // =========================================================================
  // 5. NORTH MAIN ENTRANCE: SAGE-GREY & CENTRAL TERRACOTTA GRAND STAIRS,
  //    CONTINUOUS RED TURNSTILE ARC, OPEN-UPPER RED ROTUNDA, SUNKEN BOX OFFICE
  //    ARCADE WITH OPEN STAIR PORTALS, & OPEN-BASE NW GLAZED PAVILION
  // =========================================================================
  // 5a. Concentric Curved Tiled Amphitheater Grand Stairs (03.jpg, 28.jpg, 30.jpg, 32.jpg):
  //     Uniform sage-grey small tiles across East & West wings (|ang| >= 0.085pi);
  //     Muted dark terracotta-brown ONLY on central Red Rotunda axis (|ang| < 0.085pi)!
  //     West wing trims cleanly at +0.34pi before NW Pavilion flat concourse!
  const nTiers=far?9:20;
  const landingTier=Math.floor(nTiers*.65);
  const buildStairSector=(ang0,ang1,nSeg,treadMat,riserMat)=>{
    for(let t=0;t<nTiers;t++){
      const f0=t/nTiers,f1=(t+1)/nTiers;
      const isLanding=t===landingTier;
      const landShift0=t>landingTier?2.6:0;
      const landShift1=t>=landingTier?2.6:0;
      const yTop=6.0*(1-f0);
      const yBot=Math.max(0,yTop-(6.0/nTiers)-.04);
      const rXIn=55.5+f0*19.2+landShift0,rZIn=33.5+f0*24.2+landShift0;
      const rXOut=55.5+f1*19.2+landShift1,rZOut=33.5+f1*24.2+landShift1;
      const treadRings=[],riserRings=[];
      for(let i=0;i<=nSeg;i++){
        const ang=ang0+(ang1-ang0)*(i/nSeg);
        const ca=Math.cos(ang),sa=Math.sin(ang);
        treadRings.push([[sa*rXIn,yTop,64+ca*rZIn],[sa*rXOut,yTop,64+ca*rZOut]]);
        riserRings.push([[sa*rXOut,yTop,64+ca*rZOut],[sa*rXOut,yBot,64+ca*rZOut]]);
      }
      addLoft(concourseGrp,isLanding?M.graniteLanding:treadMat,treadRings,false);
      addLoft(concourseGrp,riserMat,riserRings,false);
    }
  };
  buildStairSector(-0.40*Math.PI,-0.085*Math.PI,far?4:11,M.stairWing,M.stairWingRiser);
  buildStairSector(-0.085*Math.PI,0.085*Math.PI,far?3:6,M.stairCenter,M.stairCenterRiser);
  // West wing grand stairs terminate cleanly at 0.190*PI (34.2 deg) — 3.6 m clear behind 27.jpg camera & completely clear of NW Pavilion!
  buildStairSector(0.085*Math.PI,0.190*Math.PI,far?3:7,M.stairWing,M.stairWingRiser);
  // Grounded concrete west stair-end retaining cheek wall neatly bounding the stairs well outside NW Pavilion & 27.jpg
  {
    const ang=0.190*Math.PI,ca=Math.cos(ang),sa=Math.sin(ang);
    const x0=sa*55.5,z0=64+ca*33.5,x1=sa*77.3,z1=64+ca*60.3;
    const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz);
    const sh=new T.Shape();
    sh.moveTo(0,0);sh.lineTo(L,0);sh.lineTo(L,.38);sh.lineTo(0,6.05);sh.closePath();
    const g=new T.ExtrudeGeometry(sh,{depth:.65,bevelEnabled:false});
    g.translate(0,0,-.325);
    const m=new T.Mesh(g,M.concrete);
    m.position.set(x0,0,z0);
    m.rotation.y=-Math.atan2(dz,dx);
    concourseGrp.add(m);
  }

  // Under-stair structural wall (openEnded=true so NO stray flat cap pokes through the North Stand seats in map-top/sheet!)
  const stairUnder=new T.Mesh(new T.CylinderGeometry(39,50,5.0,18,1,true,-Math.PI*.40,Math.PI*.55),M.concrete);
  stairUnder.scale.set(1.0,1,.58);stairUnder.position.set(0,2.5,64.0);
  concourseGrp.add(stairUnder);

  // 5b. Continuous Arc of Crimson-Red Slatted Turnstile Gates, Open-Air Red Grid Transoms
  //     & Single Continuous Dark Cantilevered Arc Canopy (33.jpg, 01.jpg, 03.jpg — ZERO detached kiosks!)
  const gateMats=[],gatePostMats=[],redTransomMats=[],wayfindMats=[];
  const buildGateWing=(a0,a1,nSeg)=>{
    const canRings=[];
    for(let i=0;i<=nSeg;i++){
      const ang=a0+(a1-a0)*(i/nSeg);
      const ca=Math.cos(ang),sa=Math.sin(ang);
      const gx=sa*55.5,gz=63.2+ca*33.5;
      // Continuous dark cantilevered arc canopy loft (closed 4-sided 0.34 m thick volume!)
      canRings.push([
        [gx-sa*.55,9.32,gz-ca*.55],
        [gx+sa*2.45,9.88,gz+ca*2.45],
        [gx+sa*2.45,10.22,gz+ca*2.45],
        [gx-sa*.55,9.66,gz-ca*.55],
        [gx-sa*.55,9.32,gz-ca*.55]
      ]);
      // Slim dark-grey structural column integrated cleanly inside gate frame plane
      gatePostMats.push(M4(gx,7.75,gz,.18,3.5,.18,ang));
      if(i<nSeg){
        const am=a0+(a1-a0)*((i+.5)/nSeg);
        const mx=Math.sin(am)*55.5,mz=63.2+Math.cos(am)*33.5;
        const x0=Math.sin(ang)*55.5,z0=63.2+Math.cos(ang)*33.5;
        const an=a0+(a1-a0)*((i+1)/nSeg);
        const x1=Math.sin(an)*55.5,z1=63.2+Math.cos(an)*33.5;
        const bayW=Math.hypot(x1-x0,z1-z0)+.08;
        // Continuous lower crimson-red horizontal slatted metal gate (y=6.0..8.15m)
        gateMats.push(M4(mx,7.08,mz,bayW,2.16,.24,am));
        // Genuine OPEN-AIR upper red metal transom grid bars (sky/bowl visible through gaps — 03.jpg & 33.jpg!)
        for(const dy of [8.35,8.65,8.95,9.25])redTransomMats.push(M4(mx,dy,mz,bayW,.065,.07,am));
        for(const f of [-.25,.25]){
          const vx=x0+(x1-x0)*(.5+f),vz=z0+(z1-z0)*(.5+f);
          redTransomMats.push(M4(vx,8.75,vz,.065,1.20,.07,am));
        }
        // Compact recessed dark-green wayfinding frieze strip directly under canopy eaves
        wayfindMats.push(M4(mx+Math.sin(am)*.42,9.42,mz+Math.cos(am)*.42,bayW*.92,.36,.12,am));
      }
    }
    addLoft(concourseGrp,M.canopyDark,canRings,false);
  };
  buildGateWing(-0.39*Math.PI,-0.128,12);
  buildGateWing(0.128,0.190*Math.PI,6);
  makeInst(concourseGrp,boxGeo,M.stadiumRed,gateMats);
  makeInst(concourseGrp,boxGeo,M.stadiumRed,redTransomMats);
  makeInst(concourseGrp,boxGeo,M.darkSteel,gatePostMats);
  makeInst(concourseGrp,boxGeo,M.signGreen,wayfindMats);

  // 5c. Open-Upper 12-Sided Central Red Turnstile Rotunda Pavilion (04.jpg, 32.jpg, 33.jpg, 36.jpg, 40.jpg)
  const rotunda=grp("north_gate_rotunda",concourseGrp);
  rotunda.position.set(0,6.0,96.8);
  // Lower 2/3 crimson-red horizontal louvered metal base
  const rotBase=new T.Mesh(new T.CylinderGeometry(6.55,6.70,2.85,12),M.stadiumRed);
  rotBase.position.y=1.42;rotunda.add(rotBase);
  // Upper 1/3 GENUINELY OPEN-AIR red metal horizontal & vertical lattice bars (NO opaque black wall!)
  const rotPostMats=[],rotGridMats=[],rotPetalMats=[];
  for(let k=0;k<12;k++){
    const a0=(k/12)*Math.PI*2,a1=((k+1)/12)*Math.PI*2,am=(a0+a1)*.5;
    const x0=Math.sin(a0)*6.62,z0=Math.cos(a0)*6.62;
    const x1=Math.sin(a1)*6.62,z1=Math.cos(a1)*6.62;
    const xm=(x0+x1)*.5,zm=(z0+z1)*.5,fw=Math.hypot(x1-x0,z1-z0);
    // Slim dark-grey structural corner post (replaces bulky white exterior columns!)
    rotPostMats.push(M4(x0,2.45,z0,.12,4.95,.12));
    // 5 horizontal open red transom bars + 2 vertical mullions per facet (matches 04.jpg & 40.jpg!)
    for(const ry of [3.08,3.38,3.68,3.98,4.28,4.55]){
      rotGridMats.push(M4(xm,ry,zm,fw,.065,.07,am));
    }
    for(const f of [-.18,.18]){
      rotGridMats.push(M4(x0+(x1-x0)*(.5+f),3.75,z0+(z1-z0)*(.5+f),.065,1.72,.07,am));
    }
    // 12 Segmented radial cantilevered canopy eaves petals (33.jpg, 29.jpg!)
    rotPetalMats.push(M4(Math.sin(am)*7.3,4.88,Math.cos(am)*7.3,3.85,.18,4.2,am,.14,0));
    // Radial underside roof strut
    rotPostMats.push(M4(Math.sin(am)*6.2,4.66,Math.cos(am)*6.2,.12,.14,5.4,am,.14,0));
  }
  makeInst(rotunda,boxGeo,M.darkSteel,rotPostMats);
  makeInst(rotunda,boxGeo,M.stadiumRed,rotGridMats);
  makeInst(rotunda,boxGeo,M.canopyDark,rotPetalMats);
  const rotInnerDeck=new T.Mesh(new T.CylinderGeometry(5.8,6.0,.28,12),M.canopyDark);
  rotInnerDeck.position.y=5.12;rotunda.add(rotInnerDeck);

  // 5d. Sculptural Lower White Concrete Entrance Bridge, Deep Shadowed Box Office Arcade,
  //     Open Left/Right Sunken Stair Passages & Folding Wing Walls (32.jpg, 01.jpg, 33.jpg, 18.jpg)
  const bridgeGrp=grp("north_entrance_bridge",concourseGrp);
  bridgeGrp.position.set(0,0,126.5);
  // Central inverted-V concrete fascia bridge beam spanning cleanly OVER deep shadowed Box Office arcade (x=-8.8..+8.8)
  const makeArchBeam=()=>{
    const s=new T.Shape();
    s.moveTo(-8.8,2.55);s.lineTo(0,4.35);s.lineTo(8.8,2.55);
    s.lineTo(8.8,1.55);s.lineTo(4.0,2.45);s.lineTo(-4.0,2.45);s.lineTo(-8.8,1.55);
    s.closePath();
    const g=new T.ExtrudeGeometry(s,{depth:2.6,bevelEnabled:false});
    g.translate(0,0,-1.3);
    return g;
  };
  bridgeGrp.add(new T.Mesh(makeArchBeam(),M.concreteWhite));
  // Structural piers flanking central portal (x=+-8.8) and outer stair openings (x=+-17.4)
  for(const sx of [-1,1]){
    addBox(bridgeGrp,M.concreteWhite,sx*8.8,1.95,0,1.4,3.9,2.8);
    // Upper horizontal fascia beam bridging OVER open sunken left/right stair passages (x=+-9.5..+-17.4, y=2.15..3.75!)
    addBox(bridgeGrp,M.concreteWhite,sx*13.1,2.95,0,7.8,1.60,2.6);
    addBox(bridgeGrp,M.concreteWhite,sx*17.4,1.90,0,1.4,3.8,2.6);
    // Deep shadowed open stairwell interior walls & descending concrete steps inside left/right portals (32.jpg, 01.jpg, 18.jpg!)
    addBox(bridgeGrp,M.concreteDark,sx*13.1,1.15,-3.6,7.6,2.5,.45);
    addBox(bridgeGrp,M.darkSteel,sx*13.1,2.18,-1.8,7.6,.24,3.8);
    for(let st=0;st<5;st++){
      addBox(bridgeGrp,M.stairCenter,sx*13.1,.16-st*.02,-1.1-st*.42,6.6,.18,.44);
    }
    // Outer folding-down white concrete stair wing wall stepping down to forecourt (32.jpg, 18.jpg!)
    const ws=new T.Shape();
    ws.moveTo(sx*18.0,0);ws.lineTo(sx*29.5,0);ws.lineTo(sx*29.5,1.65);ws.lineTo(sx*18.0,3.75);ws.closePath();
    const wg=new T.ExtrudeGeometry(ws,{depth:2.2,bevelEnabled:false});
    wg.translate(0,0,-1.0);
    bridgeGrp.add(new T.Mesh(wg,M.concreteWhite));
    // Forward-folding stair cheek stub on outer wing end (visible in 32.jpg & 18.jpg!)
    addBox(bridgeGrp,M.concreteWhite,sx*29.2,.85,1.25,1.2,1.70,2.4);
  }
  // Deep dark shadowed central Box Office arcade recess (6.5m deep — ZERO bright cartoon blue strip windows!)
  addBox(bridgeGrp,M.darkSteel,0,1.45,-5.8,16.8,3.1,.45);
  addBox(bridgeGrp,M.darkSteel,0,2.65,-3.2,16.8,.32,5.6);
  addBox(bridgeGrp,M.concreteDark,0,.04,-3.2,16.6,.12,5.4);
  for(const bx of [-4.4,4.4])addBox(bridgeGrp,M.concreteDark,bx,1.35,-2.4,.55,2.7,.55);

  // Bold glossy RED tubular handrail mounted cleanly above entire bridge & folding wings + hemispherical end-caps (32.jpg, 33.jpg!)
  const redRailPts=[
    [-29.5,2.08,1.05],[-17.6,4.12,1.05],[-8.8,4.12,1.05],[0,4.78,1.05],[8.8,4.12,1.05],[17.6,4.12,1.05],[29.5,2.08,1.05]
  ].map(([x,y,z])=>new T.Vector3(x,y,z));
  const redRailMats=[],redPostMats=[];
  for(let i=0;i<redRailPts.length-1;i++)redRailMats.push(rodMat(redRailPts[i],redRailPts[i+1],.21));
  for(const p of redRailPts)redPostMats.push(M4(p.x,p.y-.22,p.z,.11,.44,.11));
  for(const sx of [-1,1])redPostMats.push(M4(sx*23.5,3.05,1.05,.11,.44,.11));
  makeInst(bridgeGrp,cylGeo,M.stadiumRed,redRailMats);
  makeInst(bridgeGrp,cylGeo,M.stadiumRed,redPostMats);
  // Smooth hemispherical rounded red end-caps terminating outer wing handrails (32.jpg!)
  const capGeo=new T.SphereGeometry(.22,10,8);
  for(const sx of [-1,1]){
    const cap=new T.Mesh(capGeo,M.stadiumRed);
    cap.position.set(sx*29.5,2.08,1.05);bridgeGrp.add(cap);
  }

  // 5e. NW Curved Translucent Blue-Green Glazed Pavilion with Heavy Weathered Concrete Ring Beam,
  //     Thick Square Piers & Open Level Concourse Looking Into Bowl (28.jpg, 03.jpg, 34.jpg!)
  const nwPav=grp("nw_glazed_pavilion",concourseGrp);
  nwPav.position.set(48.5,6.0,88.5);
  // Translucent blue-green glass drum (ZERO fake skyscraper reflection; open atrium visible inside!)
  const pavGlass=new T.Mesh(new T.CylinderGeometry(12.15,12.15,9.0,28,1,true),M.glassTeal);
  pavGlass.position.y=4.5;nwPav.add(pavGlass);
  const pavCrown=new T.Mesh(new T.CylinderGeometry(12.6,12.6,2.2,28),M.concreteWhite);
  pavCrown.position.y=10.1;nwPav.add(pavCrown);
  // Heavy bevelled weathered fair-faced concrete circular bottom ring beam with high walk-in soffit clearance (matches 34.jpg!)
  const pavRingTop=new T.Mesh(new T.CylinderGeometry(12.65,12.40,1.08,28),M.concrete);
  pavRingTop.position.y=-.54;nwPav.add(pavRingTop);
  const pavRingCh=new T.Mesh(new T.CylinderGeometry(12.40,11.85,.34,28),M.concrete);
  pavRingCh.position.y=-1.24;nwPav.add(pavRingCh);
  // Clean light concrete soffit underside ceiling + continuous curved inner concrete ring beam tying columns together (34.jpg!)
  const pavSoffit=new T.Mesh(new T.CylinderGeometry(11.82,11.82,.14,28),M.concreteWhite);
  pavSoffit.position.y=-1.36;nwPav.add(pavSoffit);
  // Continuous curved inner concrete transfer ring beam resting directly atop all 8 square columns (ZERO floating radial beam ends!)
  const ringSh=new T.Shape();ringSh.absarc(0,0,10.72,0,Math.PI*2,false);
  const ringHole=new T.Path();ringHole.absarc(0,0,9.62,0,Math.PI*2,true);ringSh.holes.push(ringHole);
  const ringGeo=new T.ExtrudeGeometry(ringSh,{depth:.56,bevelEnabled:false,curveSegments:28});
  ringGeo.rotateX(Math.PI/2);
  const pavInnerRing=new T.Mesh(ringGeo,M.concrete);
  pavInnerRing.position.y=-1.38;nwPav.add(pavInnerRing);
  // Wide flat level tiled ground concourse terrace under & around NW Pavilion opening cleanly into stadium bowl (34.jpg!)
  const pavTerrace=new T.Mesh(new T.CylinderGeometry(23.5,24.0,.24,32),M.graniteLanding);
  pavTerrace.position.y=-5.90;nwPav.add(pavTerrace);
  // 8 Thick chamfered square weathered concrete structural piers supporting open flat concourse colonnade (34.jpg!)
  const pavColMats=[];
  for(let k=0;k<8;k++){
    const a=(k/8)*Math.PI*2+.22;
    pavColMats.push(M4(Math.cos(a)*10.2,-3.65,Math.sin(a)*10.2,1.26,4.65,1.26,-a));
  }
  makeInst(nwPav,boxGeo,M.concrete,pavColMats);

  // 5f. NE & NW Diagonal Upper-Level Escalator Access Girders ("東翼高層 UPPER LEVEL EAST", 02.jpg, 32.jpg)
  const neEsc=grp("ne_upper_escalator",concourseGrp);
  neEsc.position.set(-49.5,11.2,85.5);
  addBox(neEsc,M.concrete,-4.5,-5.2,0,10.5,12.0,14.0);
  addBox(neEsc,M.concreteWhite,-1.0,2.2,-1.2,23.0,2.4,3.0,.42,0,-.45);

  const nwEsc=grp("nw_upper_escalator",concourseGrp);
  nwEsc.position.set(57.5,11.8,68.5);
  addBox(nwEsc,M.concrete,4.2,-5.8,0,9.5,12.0,13.5);
  addBox(nwEsc,M.concreteWhite,1.0,2.2,-1.0,21.0,2.4,3.0,-.28,0,.44);

  // 5g. Curved East & West Outer Concourse Perimeter Beam Deck & Curving Pedestrian Ramps (35.jpg)
  //     Outward-wound + solid capped ends + cleanly trimmed into NW/NE stair towers (ZERO paper-thin corner lip at 315 deg or floating half-wall in 27.jpg!)
  for(const side of [1,-1]){
    const deckRings=[],rampRings=[];
    const maxDeckB=side>0?N_BAYS-1:N_BAYS;
    const maxRampB=N_BAYS-1;
    for(let b=0;b<=maxDeckB;b++){
      const s=-1+2*b/N_BAYS;
      const e=roofEave(s,side);
      const yScale=1.0-0.18*s*s;
      const xIn=e.x-side*19.0,xOut=e.x-side*13.6;
      const yDeck=Math.max(5.4,e.y-18.0*yScale);
      const r=[[xIn,yDeck-1.5,e.z],[xIn,yDeck+.1,e.z],[xOut,yDeck+.1,e.z],[xOut,yDeck-1.5,e.z],[xIn,yDeck-1.5,e.z]];
      deckRings.push(side<0?r:[...r].reverse());
      if(b<=maxRampB){
        // Lower concrete curved perimeter ramp running outside concourse piers (35.jpg, outward-wound closed solid!)
        const rx=e.x-side*11.0;
        const ry=Math.max(1.2,yDeck*(.48+.30*Math.cos(s*Math.PI*.8)));
        const rr=[[rx-side*1.8,0,e.z],[rx-side*1.8,ry,e.z],[rx+side*1.8,ry,e.z],[rx+side*1.8,0,e.z],[rx-side*1.8,0,e.z]];
        rampRings.push(side<0?rr:[...rr].reverse());
      }
    }
    addLoft(concourseGrp,M.concrete,deckRings,false);
    addLoft(concourseGrp,M.concreteDark,rampRings,false);
    // Solid end caps sealing deck & ramp tubes cleanly at both North & South ends
    for(const b of [0,maxDeckB]){
      const s=-1+2*b/N_BAYS,e=roofEave(s,side),yScale=1.0-0.18*s*s;
      const yDeck=Math.max(5.4,e.y-18.0*yScale);
      addBox(concourseGrp,M.concrete,e.x-side*16.3,yDeck-.70,e.z,5.42,1.62,.45);
    }
    for(const b of [0,maxRampB]){
      const s=-1+2*b/N_BAYS,e=roofEave(s,side),yScale=1.0-0.18*s*s;
      const yDeck=Math.max(5.4,e.y-18.0*yScale),ry=Math.max(1.2,yDeck*(.48+.30*Math.cos(s*Math.PI*.8)));
      addBox(concourseGrp,M.concreteDark,e.x-side*11.0,ry*.5,e.z,3.62,ry,.45);
    }
  }

  // =========================================================================
  // 6. EASTERN HOSPITAL ROAD (ALIGNED TO BASEMAP!), RING SERVICE ROAD &
  //    FORECOURT BRICK PAVEMENT (ZERO WHITE WING TRIANGLES, ZERO KERB GAP!)
  // =========================================================================
  const makePoly=(parent,material,pts,h,y0=0)=>{
    const sh=new T.Shape();
    sh.moveTo(pts[0][0],-pts[0][1]);
    for(let i=1;i<pts.length;i++)sh.lineTo(pts[i][0],-pts[i][1]);
    sh.closePath();
    const g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});
    g.rotateX(-Math.PI/2);
    const m=new T.Mesh(g,material);m.position.y=y0;
    parent.add(m);return m;
  };
  // Tight stadium & ring service road concrete apron extending seamlessly underneath outer kerb & hill toe (ZERO sky slit!)
  const promApronPts=[
    [-92,76],[-97,38],[-99,0],[-95,-52],[-82,-100],[-38,-135],[0,-138],[38,-135],[82,-100],[95,-52],[98,0],[96,38],[90,76],[74,102],[-74,102]
  ];
  const promMesh=makePoly(roadGrp,M.graniteLanding,promApronPts,.04,-.02);
  promMesh.name="hk_stadium_promenade";

  // Continuous paved asphalt perimeter ring service road around East, South & West flanks (35.jpg, 13.jpg!)
  const ringRoadPts=[
    [-84,72],[-88,36],[-90,0],[-86,-48],[-72,-92],[-34,-124],[0,-130],[34,-124],[72,-92],[86,-48],[88,0],[86,36],[80,72]
  ];
  // Eastern Hospital Road aligned accurately to dark basemap curve (map-top.png!)
  const ehrPts=[
    [-64,152],[-44,144.5],[-22,140.0],[0,138.8],[22,140.0],[44,145.5],[64,154.5]
  ];
  const addRibbon=(parent,material,pts,width,yTop,withUV=false)=>{
    const n=pts.length,pos=[],uvs=[],idx=[];
    let dist=0;
    for(let i=0;i<n;i++){
      const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[Math.min(n-1,i+1)];
      if(i>0)dist+=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);
      let dx1=p1[0]-p0[0],dz1=p1[1]-p0[1],l1=Math.hypot(dx1,dz1)||1;
      let dx2=p2[0]-p1[0],dz2=p2[1]-p1[1],l2=Math.hypot(dx2,dz2)||1;
      dx1/=l1;dz1/=l1;dx2/=l2;dz2/=l2;
      let nx=-(dz1+dz2),nz=(dx1+dx2),nl=Math.hypot(nx,nz)||1;
      nx/=nl;nz/=nl;
      const hw=width*.5;
      pos.push(p1[0]-nx*hw,yTop,p1[1]-nz*hw,p1[0]+nx*hw,yTop,p1[1]+nz*hw);
      if(withUV)uvs.push(dist,0,dist,width);
    }
    for(let i=0;i<n-1;i++){
      const a=i*2,b=(i+1)*2;
      const ny=(pos[b*3+2]-pos[a*3+2])*(pos[(a+1)*3]-pos[a*3])-(pos[b*3]-pos[a*3])*(pos[(a+1)*3+2]-pos[a*3+2]);
      if(ny>=0)idx.push(a,b,a+1,a+1,b,b+1);
      else idx.push(a,a+1,b,a+1,b+1,b);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    if(withUV)g.setAttribute("uv",new T.Float32BufferAttribute(uvs,2));
    g.setIndex(idx);g.computeVertexNormals();
    const m=new T.Mesh(g,material);parent.add(m);return m;
  };

  // Forecourt red-grey brick pavement extending FLUSH RIGHT UP TO Eastern Hospital Rd south kerb (ZERO pale blue-grey gap beside bus bay!)
  const plazaPts=[
    [-68,94],[-64,146.5],[-44,139.0],[-22,134.5],[0,133.3],[22,134.5],[44,140.0],[64,149.0],[68,94]
  ];
  const plazaMesh=makePoly(roadGrp,M.brickWalk,plazaPts,.125,0);
  plazaMesh.name="hk_stadium_forecourt_brick";

  const ringRoadMesh=addRibbon(roadGrp,M.asphalt,ringRoadPts,7.8,.090,true);
  ringRoadMesh.name="hk_stadium_ring_road";
  // Continuous weathered concrete outer kerb & verge border stitching ring road cleanly into hillside toe (ZERO sky gap in 35.jpg & eye-near 270/90!)
  const ringKerbBase=addRibbon(roadGrp,M.concreteDark,ringRoadPts,10.6,.055,true);
  ringKerbBase.name="hk_stadium_ring_kerb";

  const roadMesh=addRibbon(roadGrp,M.asphalt,ehrPts,11.2,.090,true);
  roadMesh.name="hk_stadium_ehr_asphalt";
  // Narrow muted grey kerb strip snugly framing asphalt (no wide bright white kerb strips!)
  const kerbMesh=addRibbon(roadGrp,M.concreteDark,ehrPts,12.2,.055,true);
  kerbMesh.name="hk_stadium_ehr_kerb";

  // =========================================================================
  // 7. WATERTIGHT SO KON PO WOODED VALLEY EMBANKMENT (STITCHED FLUSH INTO RING ROAD
  //    KERB — ZERO SKY GAP; SOFT SMOOTH WOODED PERIMETER — ZERO POLYGONAL SKIRT!)
  // =========================================================================
  // Control points sit snugly RIGHT ALONG outer kerb of ringRoadPts so hill toe overlaps underneath road!
  const hillCtrl=[
    [-87.5,72,4.2],[-91.2,36,6.0],[-93.2,0,7.8],[-89.5,-48,9.8],
    [-75.2,-92,11.5],[-36.0,-126,13.2],[0,-133.0,14.0],[36.0,-126,13.0],
    [75.2,-92,11.2],[89.5,-48,9.2],[91.5,0,7.4],[89.5,36,5.8],[83.5,72,4.0],
  ];
  // Smooth Catmull-Rom interpolation (36 smooth curved segments — ZERO polygonal straight edges!)
  const hillCurve=new T.CatmullRomCurve3(hillCtrl.map(([x,z,h])=>new T.Vector3(x,h,z)),false,"centripetal");
  const N_HILL=36;
  const hillSpine=[];
  for(let i=0;i<=N_HILL;i++){
    const t=i/N_HILL;
    const p=hillCurve.getPoint(t);
    const tg=hillCurve.getTangent(t);
    // Outward horizontal normal (pointing away from stadium center!)
    let nx=tg.z,nz=-tg.x;
    const nl=Math.hypot(nx,nz)||1;
    nx/=nl;nz/=nl;
    if(nx*p.x+nz*(p.z+16)<0){nx=-nx;nz=-nz;}
    hillSpine.push([p.x,p.z,nx,nz,p.y]);
  }
  // Raised continuous concrete retaining kerb lip (y=0.05..0.34) right along hill toe beside ring road (35.jpg!)
  const kerbWallRings=[];
  const hillRings=[];
  // Compact 11.2 m wooded slope skirt tucked tightly UNDER overhanging dense multi-tier tree canopy (ZERO exposed polygonal skirt in 05/13/viewer!)
  const outerOff=onMap?10.5:11.2;
  for(let i=0;i<hillSpine.length;i++){
    const [x,z,nx,nz,hRaw]=hillSpine[i];
    const wave=onMap?1.0:(0.92+0.12*Math.sin(i*1.35)+0.06*Math.cos(i*2.7));
    const effOff=outerOff*wave;
    const h=onMap?Math.min(.32,hRaw*.028):Math.min(3.4,hRaw*.25);
    // Raised 0.28 m retaining kerb border hugging ring road outer edge (outward/upward wound, eliminates any micro-crack!)
    kerbWallRings.push([
      [x+nx*.55,.04,z+nz*.55],[x+nx*.55,.32,z+nz*.55],
      [x-nx*.35,.32,z-nz*.35],[x-nx*.35,.04,z-nz*.35],
    ]);
    // Inner skirt tucks 2.8 m UNDERNEATH the ring road at y=-0.18 -> ZERO sky gap from ANY angle!
    // Outer rim stays compact (11.2 m) & softly tapers to y=0 directly under dense overhanging woodland canopy!
    hillRings.push([
      [x+nx*effOff,-.65,z+nz*effOff],
      [x+nx*effOff,.0,z+nz*effOff],
      [x+nx*effOff*.76,onMap?0:h*.55,z+nz*effOff*.76],
      [x+nx*effOff*.46,h,z+nz*effOff*.46],
      [x+nx*effOff*.18,onMap?h*.5:Math.max(.50,h*.52),z+nz*effOff*.18],
      [x+nx*.15,.22,z+nz*.15],
      [x-nx*2.8,-.18,z-nz*2.8],
    ]);
  }
  addLoft(roadGrp,M.concreteDark,kerbWallRings,false);
  const hillMesh=addLoft(valleyGrp,M.hillGrass,hillRings,false,true);
  hillMesh.name="hk_stadium_valley_ground";

  // Distant map tier: lightweight HK_PROPS.tree banyans (ZERO single-color blobs!) + natural muted dark-map tones
  if(far){
    const P=window.HK_PROPS;
    if(P?.tree){
      const farTrees=[
        [-54,0,137,11,14,1],[-44,0,133,10,12,2],[30,0,132,10.5,13,3],[50,0,137,11,14,4],
        [-64,0,114,10.5,13,17],[64,0,114,10.5,13,18],
        [-96,0,42,12,15,5],[-98,0,2,13,16,6],[-94,0,-44,13,16,7],[-78,0,-96,14,17,8],
        [-48,0,-124,14,18,9],[-14,0,-136,14.5,18,10],[18,0,-136,14.5,18,11],[50,0,-124,14,17,12],
        [78,0,-96,13,16,13],[94,0,-44,12.5,15,14],[98,0,2,12,15,15],[94,0,42,11,13,16],
      ];
      for(const [tx,ty,tz,h,sp,seed] of farTrees){
        const tr=P.tree({species:"banyan",height:h,spread:sp,seed},"map");
        tr.position.set(tx,ty,tz);
        valleyGrp.add(tr);
      }
    }
    M.hillGrass.color.setHex(0x16291a);
    M.graniteLanding.color.setHex(0x3a4347);
    M.brickWalk.color.setHex(0x524038);
    M.asphalt.color.setHex(0x1d292f);
    M.concreteDark.color.setHex(0x222d33);
    M.turf.color.setHex(0x456634);
  }

  // =========================================================================
  // 8. CLOSE-DETAIL SURFACES, BLENDER HYBRID ASSETS, PLAZA & NATURAL PLANTING
  // =========================================================================
  let closeHooks=null;
  if(!far){
    const ctx={
      T,root,hk,M,detail,atlas,onMap,
      groups:{pitchGrp,bowlGrp,concourseGrp,roofGrp,scoreGrp,nightGrp,valleyGrp,roadGrp,rotunda,bridgeGrp,nwPav},
      helpers:{boxGeo,cylGeo,thinCyl,addBox,makeInst,M4,rodMat,archCenter,roofCurvePt,addLoft},
      data:{rakerSlots,floodSlots,scoreFaces,ehrPts,hillSpine,landingTier,nTiers}
    };
    const surfHooks=typeof window.hkStadiumSurfaces==="function"?window.hkStadiumSurfaces(ctx):null;
    const detHooks=typeof window.hkStadiumCloseDetails==="function"?window.hkStadiumCloseDetails(ctx):null;
    const plantHooks=typeof window.hkStadiumPlanting==="function"?window.hkStadiumPlanting(ctx):null;
    closeHooks={
      setNight(isNight){
        surfHooks?.setNight?.(isNight);
        detHooks?.setNight?.(isNight);
        plantHooks?.setNight?.(isNight);
      }
    };
  }

  // =========================================================================
  // 9. DYNAMIC VIEW HOOK (Crisp Night Match Lighting + Continuous Warm Executive Suites Glow!)
  // =========================================================================
  root.userData.setPreviewView=viewId=>{
    const isNight=viewId==="night";
    nightGrp.visible=isNight;
    if(hk.strength)hk.strength.value=isNight?.14:1.0;
    M.ptfe.emissiveIntensity=isNight?.42:0.0;
    M.lampLens.emissiveIntensity=isNight?3.2:.12;
    M.warmLamp.emissiveIntensity=isNight?2.2:.18;
    M.glassExec.emissiveIntensity=isNight?.72:0.0;
    M.execLounge.emissiveIntensity=isNight?1.35:.08;
    M.glassTeal.emissiveIntensity=isNight?.48:.08;
    M.scoreScreenA.emissiveIntensity=isNight?.55:0.0;
    M.scoreScreenB.emissiveIntensity=isNight?.55:0.0;
    M.linearScreen.emissiveIntensity=isNight?1.15:0.0;
    M.turf.emissive.setHex(isNight?0x183d14:0x000000);
    M.turf.emissiveIntensity=isNight?.28:0.0;
    closeHooks?.setNight?.(isNight);
  };

  // =========================================================================
  // 10. CURATED VIEWER CAMERAS (9 views)
  // =========================================================================
  root.userData.detailViews={
    orbit:{target:[0,18,4],theta:0.62,phi:1.10,span:185,frameWidth:295,mobile:{span:225,frameWidth:285}},
    entrance:{target:[0,12,110],theta:0.18,phi:1.38,distance:82,fieldOfView:48,mobile:{distance:104,fieldOfView:52}},
    bowl:{target:[0,12,-24],theta:0.08,phi:1.33,distance:98,fieldOfView:50,mobile:{distance:116,fieldOfView:54}},
    night:{
      target:[0,16,-24],theta:0.14,phi:1.24,distance:150,fieldOfView:48,
      lightScale:[0.16,0.16,0.24],exposure:1.06,
      note:"夜賽泛光燈示意 · 主拱懸吊泛光燈組、半透發光 PTFE 雙拱膜頂、連續暖光廂房層與南看台雙聯大銀幕",
      mobile:{distance:185,fieldOfView:52}
    },
    "arch-foot":{target:[29.8,7.2,113],theta:0.52,phi:1.40,distance:32,fieldOfView:44,mobile:{distance:42,fieldOfView:48}},
    "south-stand":{target:[0,16,-78],theta:0.16,phi:1.36,distance:116,fieldOfView:44,mobile:{distance:142,fieldOfView:48}},
    rakers:{target:[76,16,-8],theta:1.96,phi:1.36,distance:56,fieldOfView:46,mobile:{distance:72,fieldOfView:50}},
    pavilion:{target:[48,11,88],theta:0.80,phi:1.36,distance:46,fieldOfView:44,mobile:{distance:58,fieldOfView:48}},
    roof:{target:[0,12,4],theta:0.0,phi:.06,span:280,frameWidth:260,mobile:{span:320,frameWidth:280}}
  };

  hk.finish();
  return root;
};
