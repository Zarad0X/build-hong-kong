// 鶴咀燈塔 · Cape D'Aguilar Lighthouse (HK-158, 1875 Declared Monument, Shek O / Cape D'Aguilar)
// Local metres with heading=277°:
//   +Z faces 97° East (arched Gibbs granite doorway, 7 weathered steps, small cracked concrete apron, "158" window)
//   +X faces 7° North (craggy coastal granite sea cliff dropping toward Sheung Sze Mun)
//   -X faces 187° South (compact SW white-pointed polygonal rubble retaining terrace, wind turbine, weather mast, antenna)
//   -Z faces 277° West (coastal granite cliff, NW hooded lower vent & natural earthy hill slope)
// Vertical datum: y = 0.00 m at headland skirt toe; hilltop summit datum at Y0 = 2.10 m;
// 1875 masonry tower rises 9.70 m above Y0 (Y0..Y0+9.70 = 11.80 m, exact AMO official 9.7 m);
// 1975 automated Marine Dept Fresnel lantern rises to 13.83 m; SE 3-sphere lightning mast to 14.28 m.
window.buildCapeDaguilar=detail=>{
  const T=window.THREE;
  const kit=window.makeLandmarkParts("cape-daguilar",detail);
  const {far,hk,pi,glass,metal,mat,emit,box,tube,beam,slab,oval,body,base,roof,ground,done}=kit;

  const Y0=2.10; // hilltop summit datum above MapLibre ground plane (y=0)
  const shaftR=y=>2.835-(2.835-2.355)*(y-1.48)/(8.45-1.48);

  // Palette calibrated to latest 2021-11 & 2020 AMO photos:
  // textured warm whitewashed limewash, weathered grey-taupe HK granite, irregular white-pointed rubble
  const lime=mat(far?0xeae7df:0xe7e4dc,.89,.02,{side:T.DoubleSide});
  const corniceWhite=mat(far?0xece9e1:0xeae7df,.85,.02,{side:T.DoubleSide});
  const lanternWhite=mat(0xf0efe9,.40,.14);
  const granite=mat(0x888681,.93,.02);
  const rubble=mat(0x9c9282,.92,.02);
  const concrete=mat(0x9a9588,.93,.01);
  const stepStone=mat(0xbdb6a6,.92,.01);
  const doorPaint=mat(0xe3e2da,.58,.14);
  const fanlightIron=mat(0xe1ded5,.54,.18); // painted warm off-white matching door (02.jpg, 14.jpg)
  const steelPipe=metal(0xb2b6b8,.24);      // sky-reflective weathered galvanized/stainless railing
  const darkIron=metal(0x282d32,.30);
  const pvcWhite=mat(0xe7e5dd,.46,.05);
  const pvcClamp=mat(0x6c6558,.68,.26);
  const blackBox=mat(0x1b1f23,.52,.22);
  const innerDark=mat(0x06080a,.98,.00);    // deep pitch-black interior window/vent recess
  const soil=mat(far?0x3a372a:0x635036,.96,.01);

  // Low-poly 36-tri sphere for tiny hardware knobs (< 0.3 m) so small-dense share stays near 0%
  const knobGeo=new T.SphereGeometry(1,6,4);
  const knob=(g,m,x,y,z,r)=>emit(g,m,knobGeo,x,y,z,r,r,r);

  // Transparent catadioptric Fresnel glass drum + dark internal optical lamp housing + night beacon
  // FrontSide + depthWrite:true at renderOrder 2 blends cleanly over the opaque inner optical core AND writes solid glass depth!
  const fresnelGlass=new T.MeshStandardMaterial({
    color:0xd8e2e4,roughness:0.08,metalness:0.20,
    transparent:true,opacity:0.46,depthWrite:true,side:T.FrontSide
  });
  const fresnelOptic=mat(0x2c3438,.28,.62,{emissive:0xffdf92,emissiveIntensity:0.04});
  const beaconCore=mat(0xf6ecd0,.24,.12,{emissive:0xffe4a0,emissiveIntensity:0.16});
  const beaconLight=far?null:new T.PointLight(0xffe5a8,0,15,1.75);
  if(beaconLight){beaconLight.position.set(0,Y0+11.30,0);roof.add(beaconLight);}

  // Soft radial-gradient night glow billboard (invisible in daytime; raycast disabled for match.mjs!)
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
    glowSprite.position.set(0,Y0+11.30,0);
    glowSprite.scale.set(3.4,3.4,1);
    glowSprite.visible=false;
    glowSprite.raycast=()=>{};
    roof.add(glowSprite);
  }

  // Helper: upward-arching semicircular barrel-vault / rain-hood shell (axis along Z, arching +Y!)
  function upperArchGeo(radius,length,radSegs){
    const g=new T.CylinderGeometry(radius,radius,length,radSegs,1,true,0,pi);
    g.rotateZ(pi/2);
    g.rotateY(pi/2);
    return g;
  }

  // Helper: thick weathered stone/lime-cement entrance step with generous bullnose-rounded worn nosing,
  // rounded weathered end corners, foot-traffic center saddle wear & organic non-straight hand-laid edges (02.jpg, 06.jpg)
  function addWornStep(parent,material,yBot,yTop,zBack,zFront,w,seed){
    const h=yTop-yBot, d=zFront-zBack;
    if(far||d<0.08||h<0.06){
      box(parent,material,0,yBot+h/2,(zBack+zFront)/2,w,h,d);
      return;
    }
    const R=Math.min(0.054,h*0.30,d*0.24); // generous ~5.2 cm worn bullnose nosing radius!
    const hw=w*0.5;
    // Non-uniform X stations concentrated near rounded ends so end bevels & organic contour are smooth
    const ts=[0,0.012,0.036,0.08,0.15,0.23,0.32,0.41,0.50,0.59,0.68,0.77,0.85,0.92,0.964,0.988,1];
    const nX=ts.length;
    const zMid=zBack+(zFront-zBack-R)*0.52;
    const yMid=yBot+(yTop-R-yBot)*0.52;
    // Closed 11-point cross-section profile (z, y, zone: 0=back/bot, 1=tread, 2=nose, 3=riser)
    const profBase=[
      [zBack, yBot, 0],
      [zBack, yTop, 0],
      [zMid,  yTop, 1],
      [zFront-R, yTop, 2],
      [zFront-R+R*Math.sin(0.32), yTop-R+R*Math.cos(0.32), 2],
      [zFront-R+R*Math.sin(0.68), yTop-R+R*Math.cos(0.68), 2],
      [zFront-R+R*Math.sin(1.05), yTop-R+R*Math.cos(1.05), 2],
      [zFront-R+R*Math.sin(1.36), yTop-R+R*Math.cos(1.36), 2],
      [zFront, yTop-R, 2],
      [zFront+0.008, yMid, 3],
      [zFront+0.015, yBot, 0],
    ];
    const nP=profBase.length;
    const pos=[],uv=[],idx=[];
    // Loft stations from x = -hw to +hw
    for(let ix=0;ix<nX;ix++){
      const t=ts[ix];
      const uS=2*t-1; // -1..+1
      const endDist=Math.min(t,1-t);
      const endRound=Math.max(0,1-endDist/0.055); // smoothly rolls off outer ends
      const endSoft=endRound*endRound;
      // Hand-laid irregular stone/render waviness along X (breaks ruler-straight edges!)
      const waveZ=(0.012*Math.sin(t*9.2+seed*1.7)+0.0065*Math.cos(t*21.3+seed*3.1)+0.0035*Math.sin(t*37.0+seed*5.3))*(1-0.45*endSoft);
      const waveY=(0.006*Math.cos(t*10.8+seed*2.3)+0.0032*Math.sin(t*24.7+seed*4.1))*(1-0.4*endSoft);
      // Central foot-traffic saddle wear dipping ~1.1 cm in the middle of the step!
      const wearY=-0.011*Math.exp(-Math.pow((t-0.5)/0.30,2));
      // Slight organic bulge/taper on outer end walls
      const xRaw=uS*hw+(uS<0?-1:1)*0.005*Math.sin(seed*4.1+t*12.0)*endRound;
      for(let ip=0;ip<nP;ip++){
        const [pz0,py0,zone]=profBase[ip];
        let x=xRaw, y=py0, z=pz0;
        if(zone===1){
          y+=wearY+waveY*0.7-0.014*endSoft;
        }else if(zone===2){
          y+=wearY*0.85+waveY-0.020*endSoft;
          z+=waveZ-0.028*endSoft;
        }else if(zone===3){
          z+=waveZ*0.75-0.016*endSoft;
        }else if(ip===1){
          y-=0.010*endSoft;
        }
        // Subtle inward bevel on extreme end-cap ring for softly worn side edges
        if(ix===0||ix===nX-1){
          x-=(ix===0?-1:1)*0.012*(zone===2?1.2:0.5);
        }
        pos.push(x,y,z);
        uv.push(x*0.72,(z+y)*0.72);
      }
    }
    // Side/tread/riser/bottom quads around the closed profile loop
    for(let ix=0;ix<nX-1;ix++){
      const a0=ix*nP, b0=(ix+1)*nP;
      for(let ip=0;ip<nP;ip++){
        const ip2=(ip+1)%nP;
        // Outward winding: moving +X (a->b) crossed with profile +P (ip->ip2) points outward!
        idx.push(a0+ip,a0+ip2,b0+ip2, a0+ip,b0+ip2,b0+ip);
      }
    }
    // Solid end-cap fans at left (ix=0) and right (ix=nX-1)
    for(const [ix,flip] of [[0,true],[nX-1,false]]){
      const baseV=ix*nP;
      let cx=0,cy=0,cz=0;
      for(let ip=0;ip<nP;ip++){cx+=pos[(baseV+ip)*3];cy+=pos[(baseV+ip)*3+1];cz+=pos[(baseV+ip)*3+2];}
      cx/=nP;cy/=nP;cz/=nP;
      const cIdx=pos.length/3;
      pos.push(cx,cy,cz);
      uv.push(cz*0.72,cy*0.72);
      for(let ip=0;ip<nP;ip++){
        const ip2=(ip+1)%nP;
        if(flip) idx.push(cIdx,baseV+ip2,baseV+ip);
        else idx.push(cIdx,baseV+ip,baseV+ip2);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);
    g.computeVertexNormals();
    parent.add(new T.Mesh(g,material));
  }

  // ---------------------------------------------------------------------------
  // 1. TOWER SHAFT (y_loc = 1.48..8.48 m above Y0) — real open recesses at doorway & "158" window
  //    Watertight shared angular ring stations & continuous metric cylindrical UVs across ALL 4 bands!
  // ---------------------------------------------------------------------------
  const segs=far?20:64;
  function cylBand(parent,material,yA,yB,rA,rB,thetaStart=0,thetaLen=2*pi,openEnded=false){
    const g=new T.CylinderGeometry(rB,rA,yB-yA,segs,1,openEnded,thetaStart,thetaLen);
    const m=new T.Mesh(g,material);
    m.position.set(0,Y0+(yA+yB)/2,0);
    parent.add(m);
    return m;
  }

  // Seamless watertight tapered shaft band with continuous cylindrical UVs (u: 0..2 around circle, v: 0..1 over 7m height)
  // and exact shared base angles so Band 1/2/3/4 join with ZERO 1 mm chord pinholes and ZERO normal creases!
  function shaftBand(yA,yB,gap=0){
    const angs=[];
    const dTh=2*pi/segs;
    if(gap<=0){
      for(let i=0;i<=segs;i++) angs.push(i*dTh);
    }else{
      angs.push(gap);
      for(let i=1;i<segs;i++){
        const a=i*dTh;
        if(a>gap+1e-4&&a<2*pi-gap-1e-4) angs.push(a);
      }
      angs.push(2*pi-gap);
    }
    const ny=far?1:Math.max(2,Math.round((yB-yA)/0.55));
    const nA=angs.length;
    const dr=shaftR(1.48)-shaftR(8.48), dh=8.48-1.48, sl=Math.hypot(dr,dh);
    const cosS=dh/sl, sinS=dr/sl; // exact analytical outward slope normal of tapered tower
    const pos=[],norm=[],uv=[],idx=[];
    for(let iy=0;iy<=ny;iy++){
      const fy=iy/ny, yLoc=yA+(yB-yA)*fy, r=shaftR(yLoc), v=(yLoc-1.48)/7.0;
      for(let ia=0;ia<nA;ia++){
        const a=angs[ia], sa=Math.sin(a), ca=Math.cos(a);
        pos.push(r*sa,Y0+yLoc,r*ca);
        norm.push(sa*cosS,sinS,ca*cosS);
        uv.push((a/(2*pi))*2.0,v);
      }
    }
    for(let iy=0;iy<ny;iy++){
      const row0=iy*nA, row1=(iy+1)*nA;
      for(let ia=0;ia<nA-1;ia++){
        idx.push(row0+ia,row0+ia+1,row1+ia+1, row0+ia,row1+ia+1,row1+ia);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("normal",new T.Float32BufferAttribute(norm,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);
    const m=new T.Mesh(g,lime);
    body.add(m);
    return m;
  }

  // Band 1 (y_loc = 1.48..4.14): open along +Z doorway (±0.232 rad)
  const doorGap=0.232;
  shaftBand(1.48,4.14,doorGap);
  // Spandrel infill wall cleanly tucked behind outer granite arch voussoirs (y_loc = 3.55..4.26, clear of fanlight crown!)
  for(const s of [-1,1]) box(body,lime,s*0.66,Y0+3.86,2.40,0.34,0.62,0.44);
  box(body,lime,0,Y0+4.23,2.44,1.62,0.16,0.42);

  // Band 2 (y_loc = 4.14..6.96): continuous battered shaft carrying "158" stencil
  shaftBand(4.14,6.96,0);

  // Band 3 (y_loc = 6.96..7.52): open along +Z upper "158" window (±0.122 rad -> 0.59 m wide real flush recess!)
  const winGap=0.122;
  shaftBand(6.96,7.52,winGap);

  // Band 4 (y_loc = 7.52..8.48): continuous upper shaft neck meeting the softened 3-stepped cornice
  shaftBand(7.52,8.48,0);

  // ---------------------------------------------------------------------------
  // 2. RUSTICATED BASE PLINTH, GIBBS ARCHED DOORWAY, IRON DOUBLE DOOR, CONDUIT & 7 STEPS
  // ---------------------------------------------------------------------------
  if(far){
    cylBand(body,granite,-0.12,1.50,3.18,3.02,doorGap,2*pi-2*doorGap,false);
    for(const s of [-1,1]) box(base,granite,s*0.88,Y0+2.50,2.66,0.46,2.10,0.52);
    box(base,granite,0,Y0+3.96,2.60,2.20,0.64,0.48);
    cylBand(roof,corniceWhite,8.45,9.16,2.36,2.85);
    cylBand(roof,corniceWhite,9.16,9.70,2.86,2.86);
  }

  // Deep arched entrance tunnel lining (snug smooth-plastered arch meeting fanlight 100% FLUSH!)
  box(base,corniceWhite,0,Y0+2.84,2.14,1.50,2.92,0.08);
  for(const s of [-1,1]) box(base,corniceWhite,s*0.652,Y0+2.46,2.39,0.062,2.10,0.48);
  // Upward-curving plastered barrel-vault soffit hugging fanlight top curve (y_loc = 3.51 + 0.612 = 4.122 m!)
  const vaultGeo=upperArchGeo(0.622,0.48,far?10:28);
  vaultGeo.scale(1.0,0.612/0.622,1.0);
  const vault=new T.Mesh(vaultGeo,corniceWhite);
  vault.position.set(0,Y0+3.510,2.40);
  base.add(vault);

  // Heavy double-leaf whitewashed iron entrance doors (y_loc = 1.42..3.51 m, z = 2.195 m; 2021-11 clean painted leaves)
  box(base,doorPaint,0,Y0+2.465,2.192,1.24,2.09,0.036);
  for(const s of [-1,1]) box(base,doorPaint,s*0.612,Y0+2.465,2.210,0.052,2.11,0.028);
  box(base,doorPaint,0,Y0+3.515,2.212,1.26,0.052,0.036);
  // Crisp thin 4 mm center vertical meeting seam between left & right iron leaves (02.jpg)
  box(base,darkIron,0,Y0+2.465,2.212,0.0045,2.08,0.008);
  if(!far){
    // Refined authentic iron door hardware (02.jpg, 11.jpg) — obsolete 2020 left-leaf frame lines REMOVED!
    // Center horizontal locking bar + dual keeper staples + hanging black padlock with real curved U-shackle!
    beam(base,steelPipe,[-0.17,Y0+2.44,2.230],[0.21,Y0+2.44,2.230],0.016,0.016);
    for(const sx of [-0.12,0.16]) box(base,steelPipe,sx,Y0+2.44,2.224,0.022,0.034,0.024);
    // Curved U-shackle loop + black rectangular padlock body hanging cleanly from center hasp
    const shackleGeo=new T.TorusGeometry(0.017,0.0045,6,12,pi);
    const shackleM=new T.Mesh(shackleGeo,steelPipe);
    shackleM.position.set(0.048,Y0+2.406,2.232);
    base.add(shackleM);
    box(base,darkIron,0.048,Y0+2.370,2.232,0.052,0.062,0.024);
    // Upper vertical slide bolt + slim brackets + horizontal pull lever
    tube(base,steelPipe,0.046,Y0+3.31,2.226,0.008,0.34,0.008,8);
    for(const ky of [3.20,3.42]) box(base,steelPipe,0.046,Y0+ky,2.222,0.028,0.018,0.020);
    beam(base,steelPipe,[0.044,Y0+3.24,2.228],[0.122,Y0+3.24,2.228],0.013,0.013);
    // Lower vertical slide bolt + slim brackets + horizontal pull lever
    tube(base,steelPipe,0.046,Y0+1.64,2.226,0.008,0.32,0.008,8);
    for(const ky of [1.54,1.76]) box(base,steelPipe,0.046,Y0+ky,2.222,0.028,0.018,0.020);
    beam(base,steelPipe,[0.044,Y0+1.69,2.228],[0.122,Y0+1.69,2.228],0.013,0.013);
    // Inner right-jamb vertical electrical conduit inside doorway (01.jpg)
    tube(base,pvcWhite,0.580,Y0+2.56,2.245,0.022,1.92,0.022,8);
  }

  // Seven thick, weathered, bullnose-rounded entrance steps progressively widening toward the bottom (02.jpg, 06.jpg):
  // Lower 4 steps flare progressively wider (1.54 -> 1.68 -> 1.80 -> 1.94 m) cleanly in front of the right PVC pipe;
  // Upper 3 steps (1.34..1.36 m) tuck solidly between the rough-hewn granite plinth cheek piers.
  const stepSpecs=[
    [-0.06,0.215,4.22,4.68,1.94,11], // Step 1 (bottom): widest, thick chunky tread with rounded worn edges
    [-0.06,0.425,3.86,4.30,1.80,23], // Step 2: visibly wider than upper steps
    [-0.06,0.630,3.50,3.94,1.68,37], // Step 3: flared wider toward bottom
    [-0.06,0.835,2.98,3.58,1.54,49], // Step 4: wider mid-landing cleanly clear of right PVC pipe (x=0.89)
    [-0.06,1.030,2.72,3.12,1.36,61], // Step 5: upper 1 between granite plinth cheeks
    [-0.06,1.225,2.42,2.80,1.34,73], // Step 6: upper 2
    [-0.06,1.425,2.18,2.50,1.34,89], // Step 7: top door threshold landing
  ];
  for(const [yA,yB,zB,zF,w,sd] of stepSpecs){
    addWornStep(base,stepStone,Y0+yA,Y0+yB,zB,zF,w,sd);
  }

  // Right-side rigid white PVC electrical conduit cleanly exiting inner right doorway jamb,
  // making crisp 90-degree plumbing elbows tight against granite arch & hugging 3-tier plinth into earth (01.jpg, 02.jpg, 03.jpg)
  if(!far){
    const rPipe=0.036;
    const addPipeSeg=(a,b)=>{
      const va=new T.Vector3(...a),vb=new T.Vector3(...b),dir=vb.clone().sub(va),len=dir.length();
      const g=new T.CylinderGeometry(rPipe,rPipe,len,10);
      const m=new T.Mesh(g,pvcWhite);
      m.position.copy(va).add(vb).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());
      base.add(m);
    };
    const p0=[0.585,Y0+1.60,2.255];
    const p1=[0.595,Y0+1.67,3.145];
    const p2=[0.855,Y0+1.67,3.155];
    const p3=[0.925,Y0-0.14,3.325];
    addPipeSeg(p0,p1);
    addPipeSeg(p1,p2);
    addPipeSeg(p2,p3);
    // Crisp molded PVC 90-degree elbow fittings at both corners
    knob(base,pvcWhite,p1[0],p1[1],p1[2],0.043);
    knob(base,pvcWhite,p2[0],p2[1],p2[2],0.043);
    // Tidy weathered pipe-saddle clamps + rear standoff brackets anchoring pipe cleanly to outer granite plinth (02.jpg, 03.jpg)
    const vDir=new T.Vector3(p3[0]-p2[0],p3[1]-p2[1],p3[2]-p2[2]).normalize();
    for(const tCl of [0.24,0.62]){
      const cx=p2[0]+(p3[0]-p2[0])*tCl, cy=p2[1]+(p3[1]-p2[1])*tCl, cz=p2[2]+(p3[2]-p2[2])*tCl;
      const clampG=new T.CylinderGeometry(0.043,0.043,0.022,10);
      const clampM=new T.Mesh(clampG,pvcClamp);
      clampM.position.set(cx,cy,cz);
      clampM.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vDir);
      base.add(clampM);
      // Short horizontal bracket stem anchoring clamp directly into outer granite stone face (zero floating!)
      box(base,pvcClamp,cx,cy,cz-0.08,0.022,0.022,0.16);
    }
  }

  // ---------------------------------------------------------------------------
  // 3. UPPER FLUSH "158" RECESSED WINDOW + SOFT ARCHED HOOD, NW LOWER VENT & LEFT LIGHTNING TAPE
  // ---------------------------------------------------------------------------
  // Flush recessed dark opening (ZERO proud outer square frame, deep dark chamber right behind narrow 16 cm reveal! 01.jpg, 16.jpg)
  box(body,innerDark,0,Y0+7.24,1.84,0.68,0.62,0.08);
  // Deep pitch-black inner chamber walls (z = 1.88..2.26) so oblique upward views (16.jpg) read deep black!
  box(body,innerDark,0,Y0+6.95,2.06,0.64,0.05,0.40);
  box(body,innerDark,0,Y0+7.53,2.06,0.64,0.05,0.40);
  for(const s of [-1,1]) box(body,innerDark,s*0.305,Y0+7.24,2.06,0.05,0.58,0.40);
  // Narrow authentic 14 cm outer stone-wall limewash reveal edge strictly flush inside shaft radius (z = 2.26..2.40)
  box(body,lime,0,Y0+6.94,2.33,0.62,0.05,0.14);
  box(body,lime,0,Y0+7.54,2.33,0.62,0.05,0.14);
  for(const s of [-1,1]) box(body,lime,s*0.305,Y0+7.24,2.33,0.05,0.60,0.14);
  // Soft rounded semicircular white rain hood projecting cleanly right over the flush dark opening (01.jpg, 16.jpg)
  const hoodMesh=new T.Mesh(upperArchGeo(0.32,0.16,far?8:22),corniceWhite);
  hoodMesh.position.set(0,Y0+7.51,2.41);
  body.add(hoodMesh);
  const hoodFace=new T.Mesh(new T.CircleGeometry(0.32,far?8:22,0,pi),corniceWhite);
  hoodFace.position.set(0,Y0+7.51,2.49);
  body.add(hoodFace);
  // Subtle dark shadow underside directly beneath the protruding arched hood
  box(body,innerDark,0,Y0+7.50,2.42,0.60,0.02,0.12);

  // Lower NW hooded vent opening & sturdy dark vertical downpipe to ground (exact azimuth from AMO DM080_3 = 15.jpg!)
  const nwAng=3.04,nwS=Math.sin(nwAng),nwC=Math.cos(nwAng),nwR=shaftR(2.38);
  const nwGroup=new T.Group();
  nwGroup.position.set(nwR*nwS,Y0+2.38,nwR*nwC);
  nwGroup.rotation.y=nwAng;
  body.add(nwGroup);
  // Generous dark opening + proud curved white arched hood (15.jpg left third of tower!)
  box(nwGroup,innerDark,0,-0.02,0.02,0.56,0.58,0.10);
  const nwHood=new T.Mesh(upperArchGeo(0.34,0.22,far?8:20),corniceWhite);
  nwHood.position.set(0,0.26,0.08);
  nwGroup.add(nwHood);
  const nwHoodFace=new T.Mesh(new T.CircleGeometry(0.34,far?8:20,0,pi),corniceWhite);
  nwHoodFace.position.set(0,0.26,0.19);
  nwGroup.add(nwHoodFace);
  box(nwGroup,innerDark,0,0.25,0.10,0.64,0.025,0.16);
  if(!far){
    // Sturdy dark vertical downpipe hugging tower & stepping cleanly over the 3-tier plinth into earth (15.jpg!)
    const dpPts=[
      new T.Vector3(0,0.02,0.09),
      new T.Vector3(0,-0.78,0.13),
      new T.Vector3(0,-0.98,0.34),
      new T.Vector3(0,-1.48,0.44),
      new T.Vector3(0,-2.48,0.42),
    ];
    const dpCurve=new T.CatmullRomCurve3(dpPts,false,"catmullrom",0.15);
    nwGroup.add(new T.Mesh(new T.TubeGeometry(dpCurve,20,0.042,8,false),darkIron));
    for(const tB of [0.22,0.62]){
      const bp=dpCurve.getPoint(tB);
      box(nwGroup,darkIron,bp.x,bp.y,bp.z-0.05,0.11,0.03,0.12);
    }
  }

  // Left vertical white-painted lightning down-conductor aligned directly below the SE 3-sphere arrestor mast (01.jpg, 02.jpg, 16.jpg)
  // Bends tightly over the 3-tier granite plinth coping & courses straight into the ground (ZERO floating gap!)
  const ltAng=-0.68,ltS=Math.sin(ltAng),ltC=Math.cos(ltAng);
  if(!far){
    const ltPts=[
      new T.Vector3((shaftR(8.46)+0.022)*ltS,Y0+8.46,(shaftR(8.46)+0.022)*ltC),
      new T.Vector3((shaftR(5.00)+0.022)*ltS,Y0+5.00,(shaftR(5.00)+0.022)*ltC),
      new T.Vector3((shaftR(1.52)+0.022)*ltS,Y0+1.52,(shaftR(1.52)+0.022)*ltC),
      new T.Vector3(3.12*ltS,Y0+1.37,3.12*ltC),
      new T.Vector3(3.14*ltS,Y0+1.00,3.14*ltC),
      new T.Vector3(3.23*ltS,Y0+0.88,3.23*ltC),
      new T.Vector3(3.23*ltS,Y0+0.56,3.23*ltC),
      new T.Vector3(3.16*ltS,Y0+0.46,3.16*ltC),
      new T.Vector3(3.19*ltS,Y0-0.12,3.19*ltC),
    ];
    const ltCurve=new T.CatmullRomCurve3(ltPts,false,"catmullrom",0.08);
    body.add(new T.Mesh(new T.TubeGeometry(ltCurve,36,0.013,6,false),corniceWhite));
    for(let yy=2.0;yy<=8.0;yy+=0.95){
      const rl=shaftR(yy)+0.024;
      box(body,corniceWhite,rl*ltS,Y0+yy,rl*ltC,0.044,0.020,0.026,ltAng);
    }
  }

  // ---------------------------------------------------------------------------
  // 4. GALLERY BALUSTRADE, HATCH, 5 WIDE CURVED STEPS (FLAT RED STRIPE), FRESNEL LANTERN & MAST
  // ---------------------------------------------------------------------------
  const rRail=2.74,nPosts=12;
  for(const ry of [10.18,10.68]){
    const tor=new T.TorusGeometry(rRail,0.026,far?6:12,far?24:52);
    tor.rotateX(pi/2);
    const m=new T.Mesh(tor,steelPipe);
    m.position.set(0,Y0+ry,0);
    roof.add(m);
  }
  for(let i=0;i<nPosts;i++){
    const a=2*pi*i/nPosts+0.24;
    const px=rRail*Math.sin(a),pz=rRail*Math.cos(a);
    tube(roof,steelPipe,px,Y0+10.18,pz,0.024,1.02,0.024,far?6:10);
    if(!far){
      // Bolted deck mounting flange plate & 4 crisp hex bolt heads (17.jpg!)
      box(roof,steelPipe,px,Y0+9.69,pz,0.12,0.022,0.12,a);
      for(const dx of [-0.04,0.04]) for(const dz of [-0.04,0.04]){
        const bx=px+dx*Math.cos(a)+dz*Math.sin(a), bz=pz-dx*Math.sin(a)+dz*Math.cos(a);
        box(roof,darkIron,bx,Y0+9.706,bz,0.014,0.012,0.014,a);
      }
    }
  }

  // White rectangular stair access hatchway curb on NNE roof deck (bottom-left of 17.jpg, cleanly clear of Step 1!)
  box(roof,corniceWhite,1.62,Y0+9.88,1.38,0.92,0.44,0.74,-0.52);
  box(roof,lanternWhite,1.62,Y0+10.12,1.38,0.98,0.045,0.80,-0.52);

  // Central cylindrical whitewashed concrete lantern pedestal (r = 0.56 m, y_loc = 9.66..10.68 m)
  tube(roof,corniceWhite,0,Y0+10.17,0,0.56,1.02,0.56,far?16:40);
  tube(roof,lanternWhite,0,Y0+10.675,0,0.568,0.032,0.555,far?16:40);

  // Five WIDE, LOW-RISER sweeping curved fan steps wrapping smoothly around the circular pedestal (17.jpg!)
  // Flat crimson-red safety striping painted directly onto tread texture (ZERO raised 3D red boxes!)
  let stepTopMat=corniceWhite;
  if(!far){
    const treadTex=hk.canvas(512,512,(ctx,w,h)=>{
      ctx.fillStyle="#f1efe9";ctx.fillRect(0,0,w,h);
      const rg=hk.rng(187517);
      // Subtle weathered roof-deck white paint stipple & soft coastal wear
      for(let i=0;i<6000;i++){
        const v=rg()>0.5?248:214;
        ctx.fillStyle=`rgba(${v},${v-2},${v-7},0.18)`;
        ctx.fillRect(rg()*w,rg()*h,3+rg()*8,3+rg()*8);
      }
      // Crisp FLAT hand-painted crimson-red safety border inset ~3.5 cm along exposed front, outer & step edges (17.jpg!)
      // NOTE: Canvas y=0 maps to UV v=1 (back edge under next riser), y=h maps to UV v=0 (EXPOSED front step-up nosing!)
      ctx.strokeStyle="#b81c16";
      ctx.lineWidth=26;
      ctx.lineJoin="miter";
      ctx.beginPath();
      ctx.moveTo(24,h-26);      // front-inner corner beside pedestal (v=0 exposed front edge!)
      ctx.lineTo(w-24,h-26);    // front exposed step-up nosing
      ctx.lineTo(w-24,38);      // outer exposed curved edge (u=1)
      ctx.lineTo(24,38);        // back border just ahead of next riser
      ctx.stroke();
    });
    treadTex.anisotropy=8;
    stepTopMat=new T.MeshStandardMaterial({map:treadTex,roughness:0.84,metalness:0.02});
  }

  function addCurvedGalleryStep(a0,a1,rIn,rOut,yBot,yTop){
    const seg=far?4:10;
    // 1. Solid white step body (outer arc wall, front riser, back riser, inner arc)
    const pos=[],idx=[];
    const addQuad=(p0,p1,p2,p3)=>{
      const b=pos.length/3;
      pos.push(...p0,...p1,...p2,...p3);
      idx.push(b,b+1,b+2,b,b+2,b+3);
    };
    for(let i=0;i<seg;i++){
      const t0=a0+(a1-a0)*i/seg, t1=a0+(a1-a0)*(i+1)/seg;
      const s0=Math.sin(t0),c0=Math.cos(t0),s1=Math.sin(t1),c1=Math.cos(t1);
      // Outer curved vertical wall
      addQuad([rOut*s0,yBot,rOut*c0],[rOut*s1,yBot,rOut*c1],[rOut*s1,yTop,rOut*c1],[rOut*s0,yTop,rOut*c0]);
      // Inner vertical wall tucked cleanly inside pedestal
      addQuad([rIn*s1,yBot,rIn*c1],[rIn*s0,yBot,rIn*c0],[rIn*s0,yTop,rIn*c0],[rIn*s1,yTop,rIn*c1]);
    }
    // Front riser face (at a0) & back face (at a1)
    const sa0=Math.sin(a0),ca0=Math.cos(a0),sa1=Math.sin(a1),ca1=Math.cos(a1);
    addQuad([rIn*sa0,yBot,rIn*ca0],[rOut*sa0,yBot,rOut*ca0],[rOut*sa0,yTop,rOut*ca0],[rIn*sa0,yTop,rIn*ca0]);
    addQuad([rOut*sa1,yBot,rOut*ca1],[rIn*sa1,yBot,rIn*ca1],[rIn*sa1,yTop,rIn*ca1],[rOut*sa1,yTop,rOut*ca1]);
    const sideGeo=new T.BufferGeometry();
    sideGeo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    sideGeo.setIndex(idx);
    sideGeo.computeVertexNormals();
    const sideMesh=new T.Mesh(sideGeo,corniceWhite);
    roof.add(sideMesh);

    // 2. Flat curved tread top surface with exact metric [u=radial, v=angular] UVs carrying the flat painted red edge!
    const tPos=[],tUv=[],tIdx=[];
    for(let i=0;i<=seg;i++){
      const v=i/seg, th=a0+(a1-a0)*v;
      const st=Math.sin(th),ct=Math.cos(th);
      tPos.push(rIn*st,yTop,rIn*ct, rOut*st,yTop,rOut*ct);
      tUv.push(0,v, 1,v);
    }
    for(let i=0;i<seg;i++){
      const k=i*2;
      tIdx.push(k,k+2,k+3, k,k+3,k+1);
    }
    const topGeo=new T.BufferGeometry();
    topGeo.setAttribute("position",new T.Float32BufferAttribute(tPos,3));
    topGeo.setAttribute("uv",new T.Float32BufferAttribute(tUv,2));
    topGeo.setIndex(tIdx);
    topGeo.computeVertexNormals();
    const topMat=stepTopMat;
    topMat.side=T.DoubleSide;
    roof.add(new T.Mesh(topGeo,topMat));
  }

  // Sweep 5 generous curved steps from NNE (+1.06 rad) clockwise to SE (-0.64 rad), right up to the SE lightning mast!
  for(let s=0;s<5;s++){
    const a0=1.06-s*0.34;
    const a1=a0-0.36; // slight 0.02 rad overlap so consecutive curved risers seal cleanly with zero gap!
    const yTop=Y0+9.66+0.17*(s+1);
    addCurvedGalleryStep(a0,a1,0.52,1.42,Y0+9.65,yTop);
  }

  // 1975 Automated Marine Department Fresnel Lantern Optics (y_loc = 10.68..11.73 m; 17.jpg)
  if(far){
    tube(roof,lanternWhite,0,Y0+10.80,0,0.31,0.24,0.27,12);
    tube(roof,fresnelOptic,0,Y0+11.29,0,0.25,0.75,0.25,12);
    tube(roof,lanternWhite,0,Y0+11.70,0,0.28,0.06,0.22,12);
  }else{
    // 8 crisp metallic stainless hex bolts around the white lantern base flange (17.jpg!)
    for(let b=0;b<8;b++){
      const ba=2*pi*b/8+pi/8;
      tube(roof,steelPipe,0.298*Math.sin(ba),Y0+10.752,0.298*Math.cos(ba),0.011,0.024,0.011,6);
    }
    // Dark internal optical lamp cage & central emitter visible STRAIGHT THROUGH the translucent Fresnel glass drum!
    tube(roof,darkIron,0,Y0+11.02,0,0.145,0.16,0.145,16);          // dark internal optical base pedestal
    tube(roof,fresnelOptic,0,Y0+11.30,0,0.125,0.56,0.125,20);      // inner dark metallic catadioptric optical column
    tube(roof,beaconCore,0,Y0+11.30,0,0.068,0.42,0.068,14);        // luminous glass beacon core
    for(let s=0;s<3;s++){
      const sa=2*pi*s/3+0.5;
      tube(roof,darkIron,0.165*Math.sin(sa),Y0+11.30,0.165*Math.cos(sa),0.009,0.68,0.009,6);
    }
    for(const ry of [11.06,11.30,11.54]){
      const rt=new T.TorusGeometry(0.165,0.008,6,20);rt.rotateX(pi/2);
      const rm=new T.Mesh(rt,darkIron);rm.position.set(0,Y0+ry,0);roof.add(rm);
    }
    // Translucent multi-ring horizontal-prism Fresnel glass cylinder (17.jpg!)
    const glassBackMat=fresnelGlass.clone();
    glassBackMat.side=T.BackSide;glassBackMat.depthWrite=false;glassBackMat.opacity=0.22;
    const glassBack=new T.Mesh(new T.CylinderGeometry(0.244,0.244,0.74,28,1,true),glassBackMat);
    glassBack.position.set(0,Y0+11.30,0);glassBack.renderOrder=1;roof.add(glassBack);
    const glassMesh=new T.Mesh(new T.CylinderGeometry(0.250,0.250,0.74,32,1,true),fresnelGlass);
    glassMesh.position.set(0,Y0+11.30,0);
    glassMesh.renderOrder=2;
    roof.add(glassMesh);

    // Compact detailed black weatherproof junction box + tightly bundled multi-loop black cable on pedestal shoulder (17.jpg!)
    const jx=0.36,jz=0.06;
    const jGrp=new T.Group();
    jGrp.position.set(jx,Y0+10.75,jz);jGrp.rotation.y=0.95;
    roof.add(jGrp);
    box(jGrp,blackBox,0,0,0,0.17,0.12,0.11);
    box(jGrp,darkIron,0,0,0.056,0.155,0.105,0.008); // recessed front cover plate
    box(jGrp,steelPipe,0,-0.068,0,0.19,0.014,0.12); // steel mounting bracket foot
    for(const gx of [-0.04,0.04]) tube(jGrp,darkIron,gx,-0.072,0.01,0.012,0.026,0.012,6); // bottom cable glands
    // Tightly bundled oval multi-strand coiled black power cable strapped neatly beside junction box (NOT a fat donut!)
    const cGrp=new T.Group();
    cGrp.position.set(0.32,Y0+10.715,-0.16);cGrp.rotation.y=0.35;
    roof.add(cGrp);
    for(let l=0;l<4;l++){
      const rad=0.064+(l%2)*0.014, dy=(l>>1)*0.016;
      const cg=new T.TorusGeometry(rad,0.009,5,12);
      cg.scale(1.38,0.68,1.0);
      cg.rotateX(pi/2);
      const cm=new T.Mesh(cg,blackBox);
      cm.position.set(0,dy,0);
      cGrp.add(cm);
    }
    for(const tx of [-0.042,0.042]) box(cGrp,darkIron,tx,0.008,0,0.014,0.036,0.052); // tight bundle cable ties
  }

  // Tall SE 3-sphere lightning arrestor mast mounted directly behind the 5 gallery steps & above left down-conductor (01.jpg, 16.jpg, 17.jpg)
  const mx=rRail*ltS,mz=rRail*ltC;
  tube(roof,steelPipe,mx,Y0+10.88,mz,0.020,2.40,0.007,far?6:10);
  if(!far){
    box(roof,steelPipe,mx,Y0+9.69,mz,0.14,0.024,0.14,ltAng); // bolted mast base flange
    box(roof,darkIron,mx,Y0+11.20,mz,0.068,0.11,0.054,ltAng); // mid-mast coupler clamp (17.jpg)
    for(const sy of [11.46,11.61,11.76]) knob(roof,steelPipe,mx,Y0+sy,mz,0.036); // 3 signature lightning spheres
  }

  // ---------------------------------------------------------------------------
  // 5. COMPACT SW RANDOM-RUBBLE RETAINING TERRACE (15.jpg, 13.jpg) & SMALL CRACKED ENTRANCE APRON (06.jpg)
  //    NO fabricated 14x14 m concrete plaza, NO east front retaining wall, NO SE grand staircase!
  // ---------------------------------------------------------------------------
  // 5a. Small irregular cracked weathered concrete entrance pad at foot of 7 front steps (06.jpg, 02.jpg)
  const apronPoly=[
    [-1.50,4.28],[1.48,4.32],[1.58,5.55],[0.95,6.12],[-0.35,6.05],[-1.28,6.22],[-1.58,5.32]
  ];
  slab(ground,concrete,apronPoly,Y0-0.06,0.08);

  // 5b. Compact SW polygonal white-pointed rubble-stone retaining wall (wrapping ONLY SW wind turbine terrace: 15.jpg, 13.jpg!)
  const swWallPts=[
    [-1.05,-4.78],  // NW end tucked cleanly into natural sloping hillside (15.jpg left)
    [-7.08,-4.78],  // crisp SW corner facing camera (15.jpg right)
    [-7.08,0.88],   // South flank
    [-1.75,1.25],   // SE return tucked cleanly into natural southern slope
  ];
  // Compute outward battered toe (+0.26 m outward from terrace interior (-4.2, -1.9))
  const swFootPts=swWallPts.map(([x,z])=>{
    const dx=x-(-4.1),dz=z-(-1.9),ln=Math.hypot(dx,dz)||1;
    return [x+dx/ln*0.28,z+dz/ln*0.28];
  });
  {
    const pos=[],uv=[],idx=[];
    let dist=0;
    const wallBot=0.32,wallH=Y0-0.06; // toe buried cleanly inside sloped hillside (ZERO hanging wall below y=0 on sheet.png!)
    for(let i=0;i<swWallPts.length-1;i++){
      const [tx0,tz0]=swWallPts[i],[tx1,tz1]=swWallPts[i+1];
      const [bx0,bz0]=swFootPts[i],[bx1,bz1]=swFootPts[i+1];
      const len=Math.hypot(tx1-tx0,tz1-tz0);
      const u0=dist/2.35,u1=(dist+len)/2.35,v1=(wallH-wallBot)/1.45;
      const bV=pos.length/3;
      pos.push(bx0,wallBot,bz0, bx1,wallBot,bz1, tx1,wallH,tz1, tx0,wallH,tz0);
      uv.push(u0,0, u1,0, u1,v1, u0,v1);
      idx.push(bV,bV+1,bV+2, bV,bV+2,bV+3);
      dist+=len;
    }
    const wallGeo=new T.BufferGeometry();
    wallGeo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    wallGeo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    wallGeo.setIndex(idx);
    wallGeo.computeVertexNormals();
    rubble.side=T.DoubleSide;
    ground.add(new T.Mesh(wallGeo,rubble));
  }
  // Weathered patchy concrete coping strip ONLY along the exposed SW rubble wall crest (15.jpg!)
  for(let i=0;i<swWallPts.length-1;i++){
    const [x0,z0]=swWallPts[i],[x1,z1]=swWallPts[i+1];
    beam(ground,concrete,[x0,Y0-0.05,z0],[x1,Y0-0.05,z1],0.26,0.11);
  }
  // Natural reddish-brown earthy/grassy top of compact SW terrace (15.jpg — NO white concrete plaza!)
  const swSoilPoly=[[-0.95,-4.68],[-6.98,-4.68],[-6.98,0.80],[-1.70,1.18],[-0.95,-0.5]];
  slab(ground,soil,swSoilPoly,Y0-0.09,0.06);

  // Grounded weathered concrete hillside drainage curb embedded cleanly into NW slope left of SW rubble wall (15.jpg!)
  if(!far){
    beam(ground,concrete,[-1.40,Y0-0.22,-4.45],[-0.65,1.18,-5.95],0.16,0.34);
  }

  // ---------------------------------------------------------------------------
  // 6. SW TERRACE INSTALLATIONS (WIND TURBINE, SLIM WEATHER MAST, RIGHT-CORNER ANTENNA — NO SOLAR PANEL!)
  // ---------------------------------------------------------------------------
  // 6a. White Vertical-Axis Helical Wind Turbine on weathered concrete pad (13.jpg, 15.jpg)
  const wtX=-4.45,wtZ=-2.75;
  box(ground,concrete,wtX,Y0+0.18,wtZ,1.18,0.42,1.18);
  tube(ground,steelPipe,wtX,Y0+1.42,wtZ,0.050,2.08,0.040,far?6:12);
  if(!far){
    for(let k=0;k<3;k++){
      const a=k*2*pi/3+0.45;
      beam(ground,steelPipe,[wtX+0.48*Math.cos(a),Y0+0.36,wtZ+0.48*Math.sin(a)],[wtX,Y0+1.12,wtZ],0.032,0.032);
    }
    for(let k=0;k<3;k++){
      const a0=k*2*pi/3;
      const pts=[];
      for(let s=0;s<=8;s++){
        const t=s/8,ang=a0+t*0.95,rad=0.21*Math.sin(t*pi)+0.055;
        pts.push([wtX+rad*Math.cos(ang),Y0+1.22+t*1.28,wtZ+rad*Math.sin(ang)]);
      }
      for(let s=0;s<pts.length-1;s++) beam(ground,lanternWhite,pts[s],pts[s+1],0.10,0.028);
    }
  }

  // 6b. Slim dark guyed weather / telemetry pole beside SW flank of tower (15.jpg!)
  //     Compact side-mounted sensor box & fine slender guy wires (NOT thick black bars slicing eye-near!)
  if(!far){
    const antX=-1.68,antZ=-3.55;
    tube(ground,darkIron,antX,Y0+1.22,antZ,0.017,2.48,0.012,8);
    // Compact side-mounted sensor housing & slim arm (15.jpg!)
    box(ground,lanternWhite,antX+0.10,Y0+2.18,antZ-0.02,0.11,0.24,0.09);
    beam(ground,darkIron,[antX,Y0+2.16,antZ],[antX+0.11,Y0+2.16,antZ-0.02],0.014,0.014);
    beam(ground,darkIron,[antX-0.14,Y0+2.32,antZ],[antX+0.10,Y0+2.32,antZ],0.010,0.010);
    // Three very fine guy wires anchored cleanly close to base (radius ~1.0 m)
    for(const [gx,gz] of [[antX+0.88,antZ-0.62],[antX-0.86,antZ-0.65],[antX-0.05,antZ+0.96]]){
      beam(ground,darkIron,[antX,Y0+1.92,antZ],[gx,Y0-0.02,gz],0.0045,0.0045);
    }
  }

  // 6c. Thin dark vertical antenna pole at the SW right corner of terrace (verified in 15.jpg right edge!)
  if(!far){
    const rx=-6.35,rz=-3.75;
    tube(ground,darkIron,rx,Y0+1.55,rz,0.016,3.15,0.006,8);
    beam(ground,darkIron,[rx-0.28,Y0+1.58,rz-0.12],[rx+0.26,Y0+1.58,rz+0.12],0.012,0.012);
    beam(ground,darkIron,[rx-0.10,Y0+1.44,rz+0.16],[rx+0.12,Y0+1.44,rz-0.18],0.010,0.010);
  }

  // ---------------------------------------------------------------------------
  // 7. DISTANT ("map") NATURAL DARK COASTAL PROMONTORY & IRREGULAR SCRUB CUSHIONS
  //    Zero yellow halo, zero white square plaza, zero symmetrical green dots! (04.jpg, map.png)
  // ---------------------------------------------------------------------------
  if(far){
    const nA=36;
    const rads=[2.7,5.2,8.4,11.6,14.8];
    const pos=[],idx=[];
    for(let ri=0;ri<rads.length;ri++){
      const f=ri/(rads.length-1);
      for(let ai=0;ai<nA;ai++){
        const a=2*pi*ai/nA,ca=Math.cos(a),sa=Math.sin(a);
        const eastPull=Math.max(0,Math.min(1,(sa-0.15)/0.75));
        const reachScale=(0.90+0.16*Math.max(0,ca)+0.12*Math.max(0,-sa))*(1-0.28*eastPull)+0.68*eastPull;
        const r=ri===0?2.7:(2.7+(rads[ri]-2.7)*reachScale);
        let px=r*ca,pz=r*sa;
        if(pz>11.5)pz=11.5;
        let py=ri===rads.length-1?0.0:Y0*Math.pow(1-f,1.35);
        // Drop smoothly outside compact SW wall
        if(px<-1.4&&px>-8.2&&pz<-4.6&&pz>-7.5&&ri>0&&ri<rads.length-1) py*=0.48;
        pos.push(px,py,pz);
      }
    }
    for(let ri=0;ri<rads.length-1;ri++){
      for(let ai=0;ai<nA;ai++){
        const a0=ri*nA+ai,a1=ri*nA+(ai+1)%nA,b0=(ri+1)*nA+ai,b1=(ri+1)*nA+(ai+1)%nA;
        idx.push(a0,a1,b1,a0,b1,b0);
      }
    }
    const farGeo=new T.BufferGeometry();
    farGeo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    farGeo.setIndex(idx);
    farGeo.computeVertexNormals();
    // Deep weathered dark granite & dark coastal evergreen slope fading cleanly into dark navy map (ZERO halo!)
    const farRockMat=mat(0x232920,.96,0,{transparent:true,depthWrite:true});
    hk.shader(farRockMat,"cd-far-headland",`
      float nf=.5+.5*sin(hkPos.x*.46+sin(hkPos.z*.42)*1.6)*cos(hkPos.z*.48-hkPos.x*.30);
      float hFade=smoothstep(.24,1.15+.38*nf,hkPos.y);
      float a=clamp(hFade,0.,1.)*(1.-smoothstep(9.6,11.35,hkPos.z));
      vec3 darkRock=mix(vec3(.036,.040,.034),vec3(.072,.062,.044),smoothstep(.6,1.8,hkPos.y));
      vec3 darkTurf=vec3(.022,.042,.018);
      vec3 baseCol=mix(darkRock,darkTurf,smoothstep(.30,.74,nf));
      float lum=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
      vec3 lit=baseCol*lum*0.92;
      // Blend smoothly into exact dark navy MapLibre ground BEFORE alpha reaches zero -> ZERO halo!
      outgoingLight=mix(vec3(.011,.026,.036),lit,smoothstep(.32,.92,a));
      diffuseColor.a=smoothstep(.04,.82,a);
    `);
    ground.add(new T.Mesh(farGeo,farRockMat));

    // Continuous overlapping low-profile dark evergreen coastal shrub blankets (NO isolated symmetrical balls!)
    const scrubFar=[0x1c2c16,0x24361b,0x2c3c1f].map(c=>mat(c,.96,.01));
    for(const [sx,sy,sz,rx,ry,rz,rot,ci] of [
      [4.2,Y0-0.15,1.2,3.1,0.72,2.4,0.4,0],[4.6,Y0-0.25,-2.2,3.4,0.76,2.6,-0.3,1],
      [2.2,Y0-0.18,-4.6,3.2,0.74,2.3,0.7,0],[-2.6,Y0-0.08,3.2,2.4,0.76,1.9,-0.5,1],
      [-4.8,Y0-0.30,2.8,3.0,0.62,2.1,0.2,2],[-8.2,0.98,-2.4,2.8,0.58,3.2,0.1,0],
      [-4.8,0.85,-6.4,3.4,0.54,2.2,-0.4,1],[0.6,1.08,-6.5,3.5,0.60,2.3,0.3,0],
      [6.4,0.95,-2.6,3.1,0.52,2.8,0.8,2],[6.0,0.95,2.2,2.8,0.50,2.5,-0.2,1],
      [-1.0,1.05,6.8,2.6,0.46,1.9,0.5,0],[3.2,1.05,5.4,2.6,0.48,2.0,-0.6,2]
    ]){
      oval(ground,scrubFar[ci],sx,sy,sz,rx,ry,rz,rot);
    }
  }

  // ---------------------------------------------------------------------------
  // 8. ATTACH CLOSE-ONLY BLENDER SCULPTS, WEATHERED SHADERS, SIGNAGE & HK_PROPS.garden
  // ---------------------------------------------------------------------------
  let closeRes=null;
  if(!far&&window.cdCloseDetails){
    closeRes=window.cdCloseDetails(kit,{
      Y0,
      detail,
      mats:{
        lime,corniceWhite,lanternWhite,granite,rubble,concrete,stepStone,
        soil,doorPaint,fanlightIron,steelPipe,fresnelGlass,fresnelOptic
      }
    });
  }
  const headlandMesh=closeRes?.headland??closeRes;
  if(!far&&window.cdClosePlanting){
    window.cdClosePlanting(kit,{Y0,detail,headlandMesh,swWallPts});
  }

  // ---------------------------------------------------------------------------
  // 9. VIEWER CAMERAS & NIGHT BEACON TOGGLE
  // ---------------------------------------------------------------------------
  const views={
    orbit:{
      target:[0.0,6.6,0.4],theta:0.52,phi:1.18,distance:27,fieldOfView:38,
      mobile:{target:[0.0,6.4,0.4],theta:0.52,phi:1.18,distance:32,fieldOfView:42}
    },
    doorway:{
      target:[0.0,5.9,2.2],theta:0.06,phi:1.45,distance:12.5,fieldOfView:45,
      mobile:{target:[0.0,5.9,2.2],theta:0.06,phi:1.45,distance:14.8,fieldOfView:46}
    },
    fanlight:{
      target:[0.0,5.50,2.24],theta:0.03,phi:1.52,distance:2.80,fieldOfView:42,
      mobile:{target:[0.0,5.50,2.24],theta:0.03,phi:1.52,distance:3.25,fieldOfView:44}
    },
    lantern:{
      target:[-0.15,12.75,0.05],theta:2.22,phi:1.28,distance:6.4,fieldOfView:42,
      mobile:{target:[-0.15,12.75,0.05],theta:2.22,phi:1.28,distance:7.6,fieldOfView:44}
    },
    terrace:{
      target:[-2.2,6.4,-1.4],theta:-2.30,phi:1.40,distance:23.0,fieldOfView:40,
      mobile:{target:[-2.2,6.4,-1.4],theta:-2.30,phi:1.40,distance:27.5,fieldOfView:42}
    },
    headland:{
      target:[-0.6,6.4,-0.8],theta:2.28,phi:1.24,distance:29,fieldOfView:38,
      mobile:{target:[-0.6,6.4,-0.8],theta:2.28,phi:1.24,distance:34,fieldOfView:42}
    },
    roof:{
      target:[-1.0,4.0,0.0],theta:0.18,phi:0.18,distance:30,fieldOfView:40,
      mobile:{target:[-1.0,4.0,0.0],theta:0.18,phi:0.18,distance:35,fieldOfView:42}
    },
    night:{
      target:[0.0,7.4,0.4],theta:0.62,phi:1.22,distance:25,fieldOfView:38,
      lightScale:[0.32,0.38,0.54],exposure:1.12,
      note:"1975 年自動化海事 158 號白燈 · 拖曳旋轉",
      mobile:{target:[0.0,7.2,0.4],theta:0.62,phi:1.22,distance:30,fieldOfView:42}
    }
  };

  const out=done(views);
  if(closeRes?.weather) closeRes.weather(out);
  if(headlandMesh&&detail!=="mapExterior"&&!far){
    headlandMesh.receiveShadow=true;
  }
  out.userData.setPreviewView=id=>{
    const night=id==="night";
    beaconCore.emissiveIntensity=night?4.2:0.16;
    fresnelOptic.emissiveIntensity=night?1.2:0.04;
    if(beaconLight) beaconLight.intensity=night?28:0;
    if(glowSprite){glowSprite.visible=night;glowSprite.material.opacity=night?0.88:0.0;}
    if(hk.strength) hk.strength.value=night?0.16:1.0;
  };
  return out;
};
