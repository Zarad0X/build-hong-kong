// Hong Kong Stadium (香港大球場), 55 Eastern Hospital Road, So Kon Po.
// Metres, heading 180 deg (+Z North Main Entrance on Eastern Hospital Rd, -Z South Stand & Scoreboards,
// +X West Grandstand, -X East Grandstand). Origin (0,0,0) at pitch center, pitch & Eastern Hospital Rd datum y=0.
// Plan & footprints: OpenStreetMap way/230843881 (site), way/230843882 (west roof), way/230843885 (east roof),
// way/230843887 (pitch), way/26468111 (Eastern Hospital Road).
// Roof span 240m arc, 12 deg outward arch tilt, 3-tier 40,000-seat forest-green bowl, twin south scoreboards &
// pierced raker colonnade verified from LCSD, TensiNet & Wikimedia Commons photography.
window.buildHkStadium=detail=>{
  const T=window.THREE;
  const root=new T.Group();
  root.name="hk_stadium";
  const hk=window.makeHKFinishes(root,detail);
  const far=hk.far;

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

  // ---- Shared Materials (calibrated to Wikimedia Commons photos 02, 03, 05, 10, 2026, night_light, WestPlatform) ----
  const mat=(color,roughness=.8,metalness=0,rest={})=>new T.MeshStandardMaterial({color,roughness,metalness,...rest});
  const M={
    ptfe:mat(0xf2f4f0,.54,.04,{emissive:0xdde8f2,emissiveIntensity:0.0,side:T.DoubleSide}),
    archSteel:mat(0xedf1f4,.38,.32),
    subTruss:mat(0xdce2e6,.44,.34),
    darkSteel:mat(0x303840,.48,.48),
    galvSteel:mat(0x9ca5ad,.42,.52),
    concrete:mat(0xd0cfc8,.88,.02),
    concreteDark:mat(0xa4a6a0,.90,.02),
    concreteWhite:mat(0xe6e7e2,.84,.02),
    graniteStair:mat(0x7e837c,.90,.02),
    graniteTread:mat(0xa2a69e,.86,.02),
    graniteLanding:mat(0xb8bbb3,.88,.02),
    brickWalk:mat(0xb27a5b,.92,.02),
    asphalt:mat(0x4a4e54,.93,0),
    turf:mat(0x3a8c36,.92,0),
    pitchLine:mat(0xf5f8f2,.82,0),
    apronDark:mat(0x3b4046,.92,0),
    seatGreen:mat(0x234332,.78,.05),
    seatGreenDark:mat(0x1b3527,.82,.05),
    aisleGrey:mat(0xbcc0b9,.88,.02),
    stadiumRed:mat(0xc22026,.40,.14),
    signGreen:mat(0x1f5c3a,.56,.08),
    glassTeal:mat(0x2d5860,.16,.34,{emissive:0x14262b,emissiveIntensity:.10}),
    glassExec:mat(0x213c46,.18,.32,{emissive:0xd99b42,emissiveIntensity:0.0}),
    scoreHousing:mat(0xd8dce0,.50,.22),
    scoreBack:mat(0x7c848c,.64,.26),
    scoreScreenA:mat(0x182330,.36,.12,{emissive:0x1a2838,emissiveIntensity:.22}),
    scoreScreenB:mat(0x1b2632,.36,.12,{emissive:0x1e2c3a,emissiveIntensity:.22}),
    linearScreen:mat(0x141a20,.38,.12,{emissive:0xd87c24,emissiveIntensity:.45}),
    lampLens:mat(0xeaf2fa,.18,.15,{emissive:0xf4f9ff,emissiveIntensity:.12}),
    warmLamp:mat(0xfff0cc,.24,.10,{emissive:0xffd88a,emissiveIntensity:.18}),
    hillGrass:mat(0x366430,.95,0,{side:T.DoubleSide}),
    foliageDeep:mat(0x275425,.94,0),
    foliageMid:mat(0x356b2f,.92,0),
    foliageBright:mat(0x47823a,.90,0),
    palmGreen:mat(0x3c7634,.86,0,{side:T.DoubleSide}),
    bark:mat(0x5c4c3c,.95,0),
    goldBronze:mat(0xa8863c,.42,.48),
  };
  hk.glass("hks_pavilion_glass",M.glassTeal,.44,24,2.8);
  hk.glass("hks_exec_glass",M.glassExec,.34,20,3.2);
  hk.satin(M.archSteel,.30);
  hk.satin(M.scoreHousing,.26);
  hk.satin(M.galvSteel,.38);
  hk.masonry(M.concrete,2.6,1.3,"concrete");
  hk.masonry(M.concreteWhite,2.8,1.4,"concrete");

  // ---- Geometry & Instancing Helpers ----
  const boxGeo=new T.BoxGeometry(1,1,1);
  const cylGeo=new T.CylinderGeometry(1,1,1,12);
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
  const roofEave=(s,side=1)=>new T.Vector3(side*(90.0-26.5*s*s),31.2-10.2*s*s,112.0*U_MAX*s);
  const roofCurvePt=(s,v,side=1)=>{
    const u=s*U_MAX;
    const a=archCenter(u,side);
    const xIn=a.x+side*1.35,yIn=a.y-.55;
    const e=roofEave(s,side);
    const x=xIn+(e.x-xIn)*v;
    const camber=(6.2-1.6*s*s)*4*v*(1-v);
    const y=yIn+(e.y+1.45-yIn)*v+camber;
    return new T.Vector3(x,y,a.z);
  };

  // Helper: loft a quad strip between 2D profile rings (with optional UV generation for stepped seat tiers!)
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
  // 1. VIVID EMERALD TURF PITCH (105m x 68m inside 78m x 132m grass + dark apron)
  // =========================================================================
  // Continuous ground datum slab grounded cleanly at y = 0.0
  const baseApron=new T.Mesh(new T.CylinderGeometry(84,86,.16,40),M.apronDark);
  baseApron.scale.set(.96,1,1.16);baseApron.position.set(0,.08,0);
  pitchGrp.add(baseApron);

  // Grassed playing turf (78 m x 132 m matching OSM way/230843887 + run-off)
  const turfMesh=new T.Mesh(new T.BoxGeometry(78,.14,132),M.turf);
  turfMesh.position.set(0,.16,0);pitchGrp.add(turfMesh);
  if(!far){
    const tc=hk.canvas(512,512,(ctx,w,h)=>{
      ctx.fillStyle="#3a8c36";ctx.fillRect(0,0,w,h);
      for(let i=0;i<22;i++){
        ctx.fillStyle=i%2?"rgba(125,205,92,.26)":"rgba(24,78,24,.18)";
        ctx.fillRect(0,i*(h/22),w,h/22);
      }
      for(let i=0;i<1400;i++){
        ctx.fillStyle=i%3?"rgba(255,255,210,.04)":"rgba(15,48,18,.06)";
        ctx.fillRect((i*83)%w,(i*131)%h,3,3);
      }
    });
    tc.wrapS=tc.wrapT=T.RepeatWrapping;tc.repeat.set(1,1);
    M.turf.map=tc;M.turf.color.setHex(0xffffff);M.turf.needsUpdate=true;
  }

  // Crisp official 105 m x 68 m pitch lines (touchlines, halfway, penalty boxes, goal boxes)
  const PW=68,PL=105,hl=PL/2,hw=PW/2,ly=.245;
  const pitchLineMats=[
    M4(-hw,ly,0,.22,.02,PL),M4(hw,ly,0,.22,.02,PL),
    M4(0,ly,-hl,PW,.02,.22),M4(0,ly,hl,PW,.02,.22),M4(0,ly,0,PW,.02,.22),
  ];
  for(const s of [-1,1]){
    pitchLineMats.push(M4(0,ly,s*(hl-16.5),40.32,.02,.20));
    pitchLineMats.push(M4(-20.16,ly,s*(hl-8.25),.20,.02,16.5));
    pitchLineMats.push(M4(20.16,ly,s*(hl-8.25),.20,.02,16.5));
    pitchLineMats.push(M4(0,ly,s*(hl-5.5),18.32,.02,.18));
    pitchLineMats.push(M4(-9.16,ly,s*(hl-2.75),.18,.02,5.5));
    pitchLineMats.push(M4(9.16,ly,s*(hl-2.75),.18,.02,5.5));
  }
  makeInst(pitchGrp,boxGeo,M.pitchLine,pitchLineMats);
  const centerCircle=new T.Mesh(new T.RingGeometry(9.05,9.25,36),M.pitchLine);
  centerCircle.rotation.x=-Math.PI/2;centerCircle.position.y=ly+.01;
  pitchGrp.add(centerCircle);

  // Low dark pitchside perimeter barrier wall (y=0.16 to 1.28m)
  const barrierMats=[
    M4(-39.4,.72,0,.55,1.15,134),M4(39.4,.72,0,.55,1.15,134),
    M4(0,.72,-67.5,79.2,1.15,.55),M4(0,.72,67.5,79.2,1.15,.55),
  ];
  makeInst(pitchGrp,boxGeo,M.darkSteel,barrierMats);

  // =========================================================================
  // 2. THREE-TIER FOREST-GREEN SEATING BOWL (Main Level, Executive Level, Upper Level)
  // =========================================================================
  const N_BOWL_SEG=24;
  for(const side of [1,-1]){
    const lowerRings=[],lowerBackRings=[],upperRings=[],upperSoffitRings=[];
    for(let i=0;i<=N_BOWL_SEG;i++){
      const s=-1+2*i/N_BOWL_SEG;
      const z=s*78.0;
      const belly=1-0.28*s*s;
      const x0=side*(39.5+3.5*(1-belly));
      const x1=side*(59.0-6.5*s*s);
      const y0=1.25,y1=10.6-1.4*s*s;
      const ring=[
        [x0,0,z],[x0,y0,z],[x0+(x1-x0)*.34,y0+(y1-y0)*.34,z],[x0+(x1-x0)*.68,y0+(y1-y0)*.68,z],[x1,y1,z],[x1,y1-1.2,z],[x1,0,z]
      ];
      lowerRings.push(side>0?ring:[...ring].reverse());

      const zU=s*84.0;
      const eOut=90.0-26.5*s*s;
      const xU0=side*(52.5-5.2*s*s);
      const xU1=side*(eOut-4.6);
      const yU0=15.6-1.8*s*s;
      const yU1=28.8-10.6*s*s; // clears lowest PTFE roof valley (21.4m at s=+-1) by >=3.2m everywhere!
      const uRing=[
        [xU0,yU0-.9,zU],[xU0,yU0,zU],
        [xU0+(xU1-xU0)*.34,yU0+(yU1-yU0)*.34,zU],
        [xU0+(xU1-xU0)*.68,yU0+(yU1-yU0)*.68,zU],
        [xU1,yU1,zU],[xU1+side*1.2,yU1+.5,zU],[xU1+side*1.2,yU1-1.6,zU],
        [xU0+(xU1-xU0)*.48,yU0+(yU1-yU0)*.42-2.4,zU],[xU0,yU0-1.5,zU]
      ];
      upperRings.push(side>0?uRing:[...uRing].reverse());

      const xWall=side*(eOut-16.5);
      const bRing=[
        [xWall,0,zU],[xWall,yU0+1.5,zU],[xU1+side*.8,yU1-1.4,zU],[xU1+side*.8,yU1-2.6,zU],[xWall+side*1.2,6.0,zU],[xWall+side*1.2,0,zU]
      ];
      lowerBackRings.push(side>0?bRing:[...bRing].reverse());

      const fRing=[
        [xU1+side*.5,yU1-1.6,zU],[xU1+side*.5,yU1+.75,zU],[xU1+side*2.1,yU1+.75,zU],[xU1+side*2.1,yU1-1.6,zU]
      ];
      upperSoffitRings.push(side>0?fRing:[...fRing].reverse());
    }
    addLoft(bowlGrp,M.seatGreen,lowerRings,false,true);
    addLoft(bowlGrp,M.seatGreen,upperRings,false,true);
    addLoft(bowlGrp,M.concrete,lowerBackRings,false);
    addLoft(bowlGrp,M.concreteWhite,upperSoffitRings,false);

    // Executive Level glass-fronted VIP boxes & cantilevered balcony seating
    const execGlassRings=[],execBalcRings=[],execFasciaRings=[];
    for(let i=0;i<=18;i++){
      const s=-1+2*i/18,z=s*73.0;
      const xB=side*(53.0-5.4*s*s);
      const xG=side*(59.5-5.6*s*s);
      const yB=11.0-1.0*s*s;
      const gR=[[xG,yB-.2,z],[xG,yB+4.4,z],[xG+side*3.2,yB+4.4,z],[xG+side*3.2,yB-.2,z]];
      const bR=[[xB,yB-.8,z],[xB,yB+.8,z],[xG,yB+2.4,z],[xG,yB-.8,z]];
      const fR=[[xB-side*.3,yB+3.6,z],[xB-side*.3,yB+4.9,z],[xB+side*.8,yB+4.9,z],[xB+side*.8,yB+3.6,z]];
      execGlassRings.push(side>0?gR:[...gR].reverse());
      execBalcRings.push(side>0?bR:[...bR].reverse());
      execFasciaRings.push(side>0?fR:[...fR].reverse());
    }
    addLoft(bowlGrp,M.glassExec,execGlassRings,false);
    addLoft(bowlGrp,M.seatGreenDark,execBalcRings,false,true);
    addLoft(bowlGrp,M.concreteWhite,execFasciaRings,false);

    // East & West Linear Electronic Scoreboards mounted on center upper fascia (int_1.jpg & night_light.jpg!)
    addBox(bowlGrp,M.darkSteel,side*51.9,15.3,0,.7,1.45,22.0);
    addBox(bowlGrp,M.linearScreen,side*51.5,15.3,0,.18,1.12,21.2);
  }

  // 2b. Iconic Open South Stand (-Z, 24-row Sevens stand: z=-68m -> -91.5m, y=1.25m -> 14.4m)
  const southRings=[],southBackRings=[];
  for(let i=0;i<=16;i++){
    const s=-1+2*i/16;
    const x=s*48.0;
    const curve=8.5*s*s;
    const z0=-68.0+curve,z1=-91.5+curve*.85;
    const y0=1.25,y1=14.4-2.4*s*s;
    southRings.push([[x,0,z0],[x,y0,z0],[x,y0+(y1-y0)*.5,(z0+z1)*.5],[x,y1,z1],[x,y1-1.2,z1],[x,0,z1]]);
    southBackRings.push([[x,0,z1],[x,y1+.8,z1],[x,y1+.8,z1-3.2],[x,0,z1-3.2]]);
  }
  addLoft(bowlGrp,M.seatGreen,southRings,false,true);
  addLoft(bowlGrp,M.concrete,southBackRings,false);

  // 2c. Open North Stand (+Z, lower 14-row horseshoe opening to concourse & red gates: z=+68m -> +87.5m, y=1.25m -> 6.1m)
  const northRings=[],northConcourseRings=[];
  for(let i=0;i<=16;i++){
    const s=-1+2*i/16;
    const x=s*48.0;
    const curve=9.5*s*s;
    const z0=68.0-curve,z1=87.5-curve*.75;
    const y0=1.25,y1=6.1;
    northRings.push([[x,0,z1],[x,y1,z1],[x,(y0+y1)*.5,(z0+z1)*.5],[x,y0,z0],[x,0,z0]]);
    northConcourseRings.push([[x,0,z1+10.5],[x,6.0,z1+10.5],[x,6.0,z1],[x,0,z1]]);
  }
  addLoft(bowlGrp,M.seatGreen,northRings,false,true);
  addLoft(concourseGrp,M.concrete,northConcourseRings,false);

  // 2d. Flush-embedded radial light-grey concrete stairs across all 4 stands (zero floating gaps!)
  const aisleMats=[];
  for(const side of [1,-1]){
    for(let k=-5;k<=5;k++){
      const z=k*13.6;
      const s=z/84.0;
      const eOut=90.0-26.5*s*s;
      const xU0=52.5-5.2*s*s,xU1=eOut-4.8;
      const yU0=15.6-1.8*s*s,yU1=28.8-10.6*s*s;
      const dx=xU1-xU0,dy=yU1-yU0,len=Math.hypot(dx,dy);
      const ang=Math.atan2(dy,dx);
      // Embedded flush inside the green bowl rake (only +0.08m proud, zero floating skis!)
      aisleMats.push(M4(side*(xU0+xU1)*.5,(yU0+yU1)*.5+.02,z,len-.4,.24,1.12,0,0,side*ang));
      if(Math.abs(k)<=4){
        const sl=z/78.0,belly=1-0.28*sl*sl;
        const xL0=39.5+3.5*(1-belly),xL1=59.0-6.5*sl*sl;
        const yL0=1.25,yL1=10.6-1.4*sl*sl;
        const ldx=xL1-xL0,ldy=yL1-yL0;
        aisleMats.push(M4(side*(xL0+xL1)*.5,(yL0+yL1)*.5+.02,z,Math.hypot(ldx,ldy)-.3,.22,1.05,0,0,side*Math.atan2(ldy,ldx)));
      }
    }
  }
  for(let k=-3;k<=3;k++){
    const x=k*11.2,s=x/48,curve=8.5*s*s;
    const z0=-68.0+curve,z1=-91.5+curve*.85,y1=14.4-2.4*s*s;
    const dz=z0-z1,dy=y1-1.25;
    aisleMats.push(M4(x,(1.25+y1)*.5+.02,(z0+z1)*.5,1.12,.22,Math.hypot(dz,dy)-.3,0,Math.atan2(dy,dz),0));
  }
  makeInst(bowlGrp,boxGeo,M.aisleGrey,aisleMats);

  // =========================================================================
  // 3. TWIN SWEEPING SADDLE WHITE PTFE ROOF ARCHES, SECONDARY TRUSSES & SCULPTURAL RAKERS
  // =========================================================================
  const rakerSlots=[];
  const floodSlots=[];
  const subTrussMats=[],cableMats=[],farRakerMats=[],farFloodMats=[];

  for(const side of [1,-1]){
    for(let b=0;b<=N_BAYS;b++){
      const s=-1+2*b/N_BAYS;
      const e=roofEave(s,side);
      // Correct outward radial yaw in Three.js XZ plane (+X rotated by ry moves toward -Z, so negate for West!)
      const radialAng=Math.atan2(53.0*s,112.0*U_MAX);
      const yaw=side>0?-radialAng:Math.PI+radialAng;
      // Place sculpted concrete raker fins along curved flank (skip b=12 on West where NW Glazed Pavilion stands!)
      const skipNwPav=side>0&&b===N_BAYS;
      const baseX=e.x-side*14.6*Math.cos(radialAng);
      const baseZ=e.z-14.6*Math.sin(radialAng);
      const baseY=Math.max(7.2,e.y-17.2);
      if(!skipNwPav){
        rakerSlots.push({x:baseX,y:baseY,z:baseZ,ry:yaw,side,s,eave:e});
        if(far){
          farRakerMats.push(M4(e.x-side*7.2,baseY+8.6,e.z,14.5,1.5,.95,yaw,0,side*.78));
        }
      }
      // Secondary curved tubular roof trusses nestled cleanly UNDERNEATH the white PTFE shell (zero poke-through!)
      const N_SEG=far?4:8;
      let prev=null;
      const endDrop=(b===0||b===N_BAYS)?2.15:1.65;
      for(let k=0;k<=N_SEG;k++){
        const v=k/N_SEG;
        const pt=roofCurvePt(s,v,side);
        pt.y-=endDrop+0.35*v;
        if(prev)subTrussMats.push(rodMat(prev,pt,.21));
        prev=pt;
      }
      if(!far&&b<N_BAYS){
        const sm=-1+2*(b+.5)/N_BAYS;
        let prevC=null;
        for(let k=0;k<=6;k++){
          const v=k/6;
          const pt=roofCurvePt(sm,v,side);
          // Match exact scalloped outer inward pull (-3.6*v) & valley dip so cable hugs soffit cleanly from below!
          pt.x-=side*3.6*v;
          pt.y-=2.45*Math.sin(Math.PI*(.12+.88*v))+2.25*v+1.45;
          if(prevC)cableMats.push(rodMat(prevC,pt,.08));
          prevC=pt;
        }
        // 2 longitudinal curved purlin arcs cleanly tucked below deepest valley soffit
        const sn=-1+2*(b+1)/N_BAYS;
        for(const pv of [.26,.52]){
          const p0=roofCurvePt(s,pv,side),p1=roofCurvePt(sn,pv,side);
          p0.y-=3.45;p1.y-=3.45;
          subTrussMats.push(rodMat(p0,p1,.13));
        }
      }
    }

    // 10 suspended stadium floodlight catwalk banks curving cleanly beneath each PTFE canopy (zero roof pierce!)
    for(let f=0;f<10;f++){
      const s=-0.72+2*0.72*(f/9);
      const pt=roofCurvePt(s,0.22,side);
      // Drop smoothly deeper toward steep canopy ends so every corner of the 8.6m bank clears the PTFE soffit by >=1m!
      pt.y-=3.25+1.95*s*s;
      const ry=side>0?0:Math.PI;
      floodSlots.push({x:pt.x,y:pt.y,z:pt.z,ry,side,s});
      if(far){
        farFloodMats.push(M4(pt.x,pt.y-1.1,pt.z,1.1,1.1,7.8,ry));
      }
    }
  }
  makeInst(roofGrp,cylGeo,M.subTruss,subTrussMats);
  if(cableMats.length)makeInst(roofGrp,cylGeo,M.galvSteel,cableMats);
  if(far){
    // Lightweight distant "map" PTFE roof shells (M.ptfe is DoubleSide + upward-facing normals -> crisp bright white from above!)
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
      addBox(concourseGrp,M.concreteWhite,sx*29.8,3.6,sz*113.5,3.2,6.2,7.2,0,sz*-.42,0);
    }
  }

  // =========================================================================
  // 4. TWIN GIANT SOUTH STAND SCOREBOARDS & SOUTH SERVICE BUILDINGS (ext_2026.jpg, 05.jpg, int_1.jpg)
  // =========================================================================
  const scoreSpecs=[
    {id:"east",x:-8.0,w:12.2,h:9.0,sw:9.6,sh:6.72,mat:M.scoreScreenA},
    {id:"west",x:8.2,w:14.8,h:9.6,sw:12.8,sh:7.68,mat:M.scoreScreenB},
  ];
  const scoreFaces={};
  for(const sc of scoreSpecs){
    addBox(scoreGrp,M.concrete,sc.x-sc.w*.28,9.8,-97.2,2.2,19.6,2.8);
    addBox(scoreGrp,M.concrete,sc.x+sc.w*.28,9.8,-97.2,2.2,19.6,2.8);
    addBox(scoreGrp,M.scoreHousing,sc.x,22.4,-97.0,sc.w,sc.h,2.2);
    addBox(scoreGrp,M.scoreBack,sc.x,22.4,-98.2,sc.w-.8,sc.h-.8,.6);
    addBox(scoreGrp,M.darkSteel,sc.x,22.4,-95.85,sc.sw+.6,sc.sh+.6,.25);
    const face=addBox(scoreGrp,sc.mat,sc.x,22.4,-95.68,sc.sw,sc.sh,.12);
    face.name=`scoreboard_screen_${sc.id}`;
    scoreFaces[sc.id]=face;
  }
  addBox(scoreGrp,M.concrete,0,9.0,-96.2,6.2,18.0,3.2);
  addBox(scoreGrp,M.darkSteel,0,15.2,-94.4,9.8,3.2,2.2);

  addBox(concourseGrp,M.concrete,0,5.2,-113.5,38.0,10.4,12.5);
  addBox(concourseGrp,M.concreteWhite,-8.5,3.8,-122.5,14.5,7.6,10.0);
  addBox(concourseGrp,M.concreteWhite,11.5,3.2,-121.0,16.5,6.4,11.0);

  // =========================================================================
  // 5. NORTH MAIN ENTRANCE, GRAND CURVED STAIRS, RED TURNSTILE ROTUNDA,
  //    NW GLAZED PAVILION, NE UPPER ESCALATOR & EAST/WEST OUTER COLONNADE
  // =========================================================================
  // 5a. Sweeping Concentric Curved Granite Grand Amphitheater Stairs (z=+96m -> +124m, y=6.0m down to 0.0m!)
  // Crisp stepped alternating granite treads & risers with mid-landing at y=1.6m (where thrust blocks land!)
  const nTiers=far?9:20;
  for(let t=0;t<nTiers;t++){
    const f0=t/nTiers,f1=(t+1)/nTiers;
    const isLanding=t===Math.floor(nTiers*.68); // wider granite mid-landing at y=1.8m around thrust block base!
    const yTop=6.0*(1-f0);
    const yBot=Math.max(0,yTop-(6.0/nTiers)-.04);
    const rXIn=55.5+f0*21.0,rZIn=33.5+f0*26.0;
    const rXOut=55.5+f1*21.0+(isLanding?1.6:0),rZOut=33.5+f1*26.0+(isLanding?1.8:0);
    const nSeg=far?12:22;
    const treadRings=[],riserRings=[];
    for(let i=0;i<=nSeg;i++){
      const ang=(-0.43+0.86*(i/nSeg))*Math.PI;
      const ca=Math.cos(ang),sa=Math.sin(ang);
      treadRings.push([[sa*rXIn,yTop,64+ca*rZIn],[sa*rXOut,yTop,64+ca*rZOut]]);
      riserRings.push([[sa*rXOut,yTop,64+ca*rZOut],[sa*rXOut,yBot,64+ca*rZOut]]);
    }
    addLoft(concourseGrp,isLanding?M.graniteLanding:M.graniteTread,treadRings,false);
    addLoft(concourseGrp,M.graniteStair,riserRings,false);
  }
  // Underside core strictly tucked BELOW the curved steps (never swallowing steps or thrust blocks!)
  const stairUnder=new T.Mesh(new T.CylinderGeometry(54,74,5.6,22,1,false,-Math.PI*.43,Math.PI*.86),M.concrete);
  stairUnder.scale.set(1.0,1,.78);stairUnder.position.set(0,2.8,64.0);
  concourseGrp.add(stairUnder);

  // 5b. Continuous Arc of Bright RED Slatted Turnstile Gates & Cantilevered White Canopies on Main Concourse (y=6.0m)
  const gateMats=[],canopyMats=[],gatePostMats=[],wayfindMats=[];
  const N_GATES=18;
  for(let i=0;i<=N_GATES;i++){
    const ang=(-0.41+0.82*(i/N_GATES))*Math.PI;
    if(Math.abs(ang)<0.095)continue;
    const gx=Math.sin(ang)*55.5,gz=63.0+Math.cos(ang)*33.5;
    const ry=ang;
    gateMats.push(M4(gx,7.65,gz,4.8,3.3,.45,ry));
    wayfindMats.push(M4(gx+Math.sin(ang)*.28,9.55,gz+Math.cos(ang)*.28,5.0,.52,.16,ry));
    canopyMats.push(M4(gx+Math.sin(ang)*1.2,9.95,gz+Math.cos(ang)*1.2,5.3,.26,3.4,ry,-.10,0));
    gatePostMats.push(M4(gx+Math.sin(ang)*1.9,7.9,gz+Math.cos(ang)*1.9,.22,3.8,.22,ry));
  }
  makeInst(concourseGrp,boxGeo,M.stadiumRed,gateMats);
  makeInst(concourseGrp,boxGeo,M.signGreen,wayfindMats);
  makeInst(concourseGrp,boxGeo,M.concreteWhite,canopyMats);
  makeInst(concourseGrp,boxGeo,M.galvSteel,gatePostMats);

  // 5c. Iconic Circular/12-Sided North Center Red Turnstile Rotunda Pavilion with Scalloped Umbrella Roof (ext_maingate.jpg)
  const rotunda=grp("north_gate_rotunda",concourseGrp);
  rotunda.position.set(0,6.0,96.8);
  const rotBase=new T.Mesh(new T.CylinderGeometry(6.6,6.8,3.8,12),M.stadiumRed);
  rotBase.position.y=1.9;rotunda.add(rotBase);
  const rotTransom=new T.Mesh(new T.CylinderGeometry(6.55,6.55,1.45,12),M.darkSteel);
  rotTransom.position.y=4.5;rotunda.add(rotTransom);
  const rotRoof=new T.Mesh(new T.CylinderGeometry(8.9,9.2,.42,12),M.concreteWhite);
  rotRoof.position.y=5.45;rotunda.add(rotRoof);
  const rotCap=new T.Mesh(new T.CylinderGeometry(4.2,8.4,.85,12),M.galvSteel);
  rotCap.position.y=6.05;rotunda.add(rotCap);

  // 5d. Sculptural Lower White Concrete Entrance Bridge Parapet with Bold Glossy RED Tubular Handrail & Box Office (z=+126.5m)
  const bridgeGrp=grp("north_entrance_bridge",concourseGrp);
  bridgeGrp.position.set(0,0,126.5);
  addBox(bridgeGrp,M.concreteWhite,-12.5,2.05,0,11.5,4.1,3.0);
  addBox(bridgeGrp,M.concreteWhite,12.5,2.05,0,11.5,4.1,3.0);
  // Extruded trapezoidal sloped white concrete wing walls (y=4.10 at x=+-18.25 sloping cleanly down to y=2.15 at x=+-31.0!)
  for(const sx of [-1,1]){
    const ws=new T.Shape();
    ws.moveTo(sx*18.1,0);ws.lineTo(sx*31.0,0);ws.lineTo(sx*31.0,2.15);ws.lineTo(sx*18.1,4.10);ws.closePath();
    const wg=new T.ExtrudeGeometry(ws,{depth:2.4,bevelEnabled:false});
    wg.translate(0,0,-1.0);
    const wm=new T.Mesh(wg,M.concreteWhite);
    bridgeGrp.add(wm);
  }
  addBox(bridgeGrp,M.concreteWhite,-4.2,3.55,0,9.4,2.2,2.6,0,0,.22);
  addBox(bridgeGrp,M.concreteWhite,4.2,3.55,0,9.4,2.2,2.6,0,0,-.22);
  addBox(bridgeGrp,M.concreteWhite,0,4.25,0,5.2,1.5,2.6);
  addBox(bridgeGrp,M.darkSteel,0,1.65,-1.4,14.5,3.3,2.4);
  // Signature glossy RED tubular handrail mounted PROUDLY +0.36m ABOVE the entire parapet & wing-wall crest (zero concrete dip!)
  const redRailPts=[
    [-31.0,2.52,1.15],[-18.25,4.46,1.15],[-8.2,4.46,1.15],[0,5.36,1.15],[8.2,4.46,1.15],[18.25,4.46,1.15],[31.0,2.52,1.15]
  ].map(([x,y,z])=>new T.Vector3(x,y,z));
  const redRailMats=[],redPostMats=[];
  for(let i=0;i<redRailPts.length-1;i++)redRailMats.push(rodMat(redRailPts[i],redRailPts[i+1],.22));
  for(const p of redRailPts)redPostMats.push(M4(p.x,p.y-.24,p.z,.12,.48,.12));
  // Intermediate stanchions along sloped wing walls
  for(const sx of [-1,1])redPostMats.push(M4(sx*24.6,3.25,1.15,.12,.48,.12));
  makeInst(bridgeGrp,cylGeo,M.stadiumRed,redRailMats);
  makeInst(bridgeGrp,cylGeo,M.stadiumRed,redPostMats);

  // 5e. NW Curved Glazed Cylindrical Executive/Media Staircase Drum Pavilion (x=+48.5, z=+88.5 — 03.jpg, 2014(1)/(2))
  const nwPav=grp("nw_glazed_pavilion",concourseGrp);
  nwPav.position.set(48.5,6.0,88.5);
  const pavGlass=new T.Mesh(new T.CylinderGeometry(12.2,12.2,9.2,24),M.glassTeal);
  pavGlass.position.y=4.6;nwPav.add(pavGlass);
  const pavCore=new T.Mesh(new T.CylinderGeometry(10.8,10.8,8.8,18),M.concreteDark);
  pavCore.position.y=4.4;nwPav.add(pavCore);
  const pavCrown=new T.Mesh(new T.CylinderGeometry(12.8,12.8,2.4,24),M.concreteWhite);
  pavCrown.position.y=10.4;nwPav.add(pavCrown);
  const pavBase=new T.Mesh(new T.CylinderGeometry(12.6,12.9,6.0,24),M.concrete);
  pavBase.position.y=-3.0;nwPav.add(pavBase);

  // 5f. NE Diagonal Upper-Level Escalator Access Girder ("東翼高層 UPPER LEVEL EAST", ext_eastplat.jpg, ext_roofsup.jpg)
  // On West side, upper access connects cleanly behind NW Glazed Pavilion without clipping through its glass!
  const neEsc=grp("ne_upper_escalator",concourseGrp);
  neEsc.position.set(-49.5,11.2,85.5);
  addBox(neEsc,M.concrete,-4.5,-5.2,0,10.5,12.0,14.0);
  addBox(neEsc,M.concreteWhite,-1.0,2.2,-1.2,23.0,2.4,3.0,.42,0,-.45);

  const nwEsc=grp("nw_upper_escalator",concourseGrp);
  nwEsc.position.set(57.5,11.8,68.5);
  addBox(nwEsc,M.concrete,4.2,-5.8,0,9.5,12.0,13.5);
  addBox(nwEsc,M.concreteWhite,1.0,2.2,-1.0,21.0,2.4,3.0,-.28,0,.44);

  // 5g. Curved East & West Perimeter Concourse Colonnade Deck & Sculpted Curving Pedestrian Ramps
  const colMats=[];
  for(const side of [1,-1]){
    const deckRings=[],rampRings=[];
    for(let b=0;b<=12;b++){
      const s=-1+2*b/12;
      const e=roofEave(s,side);
      const xIn=e.x-side*20.5,xOut=e.x-side*11.2;
      const yDeck=Math.max(7.2,e.y-17.2);
      const r=[[xIn,yDeck-1.4,e.z],[xIn,yDeck,e.z],[xOut,yDeck,e.z],[xOut,yDeck-1.4,e.z]];
      deckRings.push(side>0?r:[...r].reverse());
      colMats.push(M4(xOut-side*1.2,yDeck*.5,e.z,.72,yDeck,.72));
      const rx=xOut+side*3.2;
      const ry=Math.max(1.2,yDeck*(.55+.35*Math.cos(s*Math.PI*.8)));
      const rr=[[rx-side*2.2,0,e.z],[rx-side*2.2,ry,e.z],[rx+side*2.2,ry,e.z],[rx+side*2.2,0,e.z]];
      rampRings.push(side>0?rr:[...rr].reverse());
    }
    addLoft(concourseGrp,M.concreteWhite,deckRings,false);
    addLoft(concourseGrp,M.concrete,rampRings,false);
  }
  makeInst(concourseGrp,cylGeo,M.concrete,colMats);

  // =========================================================================
  // 6. EASTERN HOSPITAL ROAD & NORTH PLAZA FORECOURT (in roadGrp scenery)
  // =========================================================================
  // Continuous grounded perimeter promenade apron beneath full North Grand Stairs, NW Pavilion, East/West concourse & ALL walkway lamps
  // Strictly clears Olympic House (way/230843879 at x >= +87.9, z >= +48.4)!
  const promApronPts=[
    [-82,92],[-86,44],[-90,0],[-86,-52],[-72,-92],[0,-116],[72,-92],[86,-52],[86,0],[82,42],[80,92],[70,126],[-72,126]
  ];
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
  makePoly(roadGrp,M.graniteLanding,promApronPts,.08,0);
  const plazaPts=[
    [-78,108],[-68,140],[-34,137],[0,136],[34,138],[64,145],[75,126],[78,94],[-78,94]
  ];
  makePoly(roadGrp,M.brickWalk,plazaPts,.11,0);

  const ehrPts=[
    [-58,154],[-36,147],[-18,142],[-4,140.5],[12,141.5],[28,146.5],[48,156.5],[68,171]
  ];
  const addRibbon=(parent,material,pts,width,yTop)=>{
    const n=pts.length,pos=[],idx=[];
    for(let i=0;i<n;i++){
      const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[Math.min(n-1,i+1)];
      let dx1=p1[0]-p0[0],dz1=p1[1]-p0[1],l1=Math.hypot(dx1,dz1)||1;
      let dx2=p2[0]-p1[0],dz2=p2[1]-p1[1],l2=Math.hypot(dx2,dz2)||1;
      dx1/=l1;dz1/=l1;dx2/=l2;dz2/=l2;
      let nx=-(dz1+dz2),nz=(dx1+dx2),nl=Math.hypot(nx,nz)||1;
      nx/=nl;nz/=nl;
      const hw=width*.5;
      pos.push(p1[0]-nx*hw,yTop,p1[1]-nz*hw,p1[0]+nx*hw,yTop,p1[1]+nz*hw);
    }
    for(let i=0;i<n-1;i++){
      const a=i*2,b=(i+1)*2;
      const ny=(pos[b*3+2]-pos[a*3+2])*(pos[(a+1)*3]-pos[a*3])-(pos[b*3]-pos[a*3])*(pos[(a+1)*3+2]-pos[a*3+2]);
      if(ny>=0)idx.push(a,b,a+1,a+1,b,b+1);
      else idx.push(a,a+1,b,a+1,b+1,b);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setIndex(idx);g.computeVertexNormals();
    const m=new T.Mesh(g,material);parent.add(m);return m;
  };
  addRibbon(roadGrp,M.asphalt,ehrPts,11.5,.11);
  addRibbon(roadGrp,M.graniteTread,ehrPts,15.5,.06);

  // =========================================================================
  // 7. LUSH WOODED SO KON PO VALLEY EMBANKMENT SKIRTS (in valleyGrp scenery — clears Olympic House!)
  // =========================================================================
  const buildHillSkirt=(sidePts,outerOff,peakH)=>{
    const rings=[];
    for(let i=0;i<sidePts.length;i++){
      const [x,z,nx,nz,h]=sidePts[i];
      rings.push([
        [x,0,z],
        [x+nx*outerOff*.36,h*.55,z+nz*outerOff*.36],
        [x+nx*outerOff*.76,h*peakH,z+nz*outerOff*.76],
        [x+nx*outerOff*1.06,h*.28,z+nz*outerOff*1.06],
        [x+nx*outerOff*1.12,0,z+nz*outerOff*1.12],
      ]);
    }
    addLoft(valleyGrp,M.hillGrass,rings,false);
  };
  // Single seamless wrap-around U-shaped wooded So Kon Po valley embankment skirt (East -> South -> West, ZERO corner gaps, clears Olympic House!)
  buildHillSkirt([
    [-86,46,-1.0,0.0,8],[-91,18,-1.0,0.0,11],[-92,-12,-1.0,0.0,13],[-86,-42,-0.96,-0.28,12],
    [-82,-64,-0.88,-0.46,12],[-72,-90,-0.74,-0.67,14],[-48,-112,-0.42,-0.90,17],
    [-16,-124,-0.12,-0.99,18],[16,-124,0.12,-0.99,18],[48,-112,0.42,-0.90,16],
    [72,-90,0.74,-0.67,13],[82,-64,0.88,-0.46,11],[84,-42,0.96,-0.28,11],
    [88,-12,1.0,0.0,9],[87,18,1.0,0.0,8],[78,36,0.95,0.28,6],
  ],17,1.0);

  // =========================================================================
  // 8. CLOSE-DETAIL & BLENDER 5.2.6 LTS SCULPTED HYBRID ASSETS (NEVER loaded/invoked in distant "map"!)
  // =========================================================================
  let closeHooks=null;
  if(!far&&typeof window.hkStadiumCloseDetails==="function"){
    closeHooks=window.hkStadiumCloseDetails({
      T,root,hk,M,
      groups:{pitchGrp,bowlGrp,concourseGrp,roofGrp,scoreGrp,nightGrp,valleyGrp,roadGrp,rotunda,bridgeGrp,nwPav},
      helpers:{boxGeo,cylGeo,addBox,makeInst,M4,rodMat,archCenter,roofCurvePt},
      data:{rakerSlots,floodSlots,scoreFaces,ehrPts}
    });
  }

  // =========================================================================
  // 9. DYNAMIC VIEW HOOK (Crisp Night Match Lighting with Translucent Glowing PTFE Roofs!)
  // =========================================================================
  root.userData.setPreviewView=viewId=>{
    const isNight=viewId==="night";
    nightGrp.visible=isNight;
    if(hk.strength)hk.strength.value=isNight?.12:1.0;
    M.ptfe.emissiveIntensity=isNight?.42:0.0;
    M.lampLens.emissiveIntensity=isNight?3.2:.12;
    M.warmLamp.emissiveIntensity=isNight?2.2:.18;
    M.glassExec.emissiveIntensity=isNight?.88:0.0;
    M.glassTeal.emissiveIntensity=isNight?.62:.10;
    M.scoreScreenA.emissiveIntensity=isNight?1.15:.24;
    M.scoreScreenB.emissiveIntensity=isNight?1.20:.24;
    M.linearScreen.emissiveIntensity=isNight?1.35:.45;
    M.turf.emissive.setHex(isNight?0x184c14:0x000000);
    M.turf.emissiveIntensity=isNight?.32:0.0;
    if(closeHooks?.setNight)closeHooks.setNight(isNight);
  };

  // =========================================================================
  // 10. CURATED VIEWER CAMERAS (9 views — every single angle unobstructed & iconic!)
  // =========================================================================
  root.userData.detailViews={
    orbit:{target:[0,18,4],theta:0.62,phi:1.10,span:185,frameWidth:295,mobile:{span:225,frameWidth:285}},
    entrance:{target:[0,14,104],theta:0.20,phi:1.36,distance:92,fieldOfView:46,mobile:{distance:114,fieldOfView:50}},
    bowl:{target:[0,12,-24],theta:0.08,phi:1.33,distance:98,fieldOfView:50,mobile:{distance:116,fieldOfView:54}},
    night:{
      target:[0,16,-24],theta:0.14,phi:1.24,distance:150,fieldOfView:48,
      lightScale:[0.16,0.16,0.24],exposure:1.06,
      note:"夜賽泛光燈示意 · 20 組膜頂懸吊泛光燈組、半透發光 PTFE 雙拱膜頂與南看台雙聯大銀幕",
      mobile:{distance:185,fieldOfView:52}
    },
    "arch-foot":{target:[29.8,7.5,113],theta:0.52,phi:1.40,distance:32,fieldOfView:44,mobile:{distance:42,fieldOfView:48}},
    "south-stand":{target:[0,16,-78],theta:0.16,phi:1.36,distance:116,fieldOfView:44,mobile:{distance:142,fieldOfView:48}},
    rakers:{target:[76,18,-8],theta:1.96,phi:1.36,distance:56,fieldOfView:46,mobile:{distance:72,fieldOfView:50}},
    pavilion:{target:[48,12,88],theta:0.80,phi:1.36,distance:46,fieldOfView:44,mobile:{distance:58,fieldOfView:48}},
    roof:{target:[0,12,4],theta:0.0,phi:.06,span:280,frameWidth:260,mobile:{span:320,frameWidth:280}}
  };

  hk.finish();
  return root;
};
