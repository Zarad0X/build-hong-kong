// Hong Kong Stadium close-tier planting, Eastern Hospital Road heritage streetscape & Citybus 5B bus bay.
// Uses official shared props HK_PROPS.tree (5 hero Chinese banyans in granite-rimmed tree pits & south ridge),
// HK_PROPS.grove (lush multi-lobe So Kon Po camphor/acacia woodland & unbroken evergreen curb shrub walls),
// HK_PROPS.garden (wall-hugging Executive Level climbing ivy tufts & slope ferns),
// HK_PROPS.roadside (aligned road markings, pedestrian guardrails behind bus stop & kerb, grates,
// covers, hydrant & tactile blocks) and HK_PROPS.bus (ad:0, verbatim title-case "Kennedy Town",
// transparent cabin windows & 25.jpg navy-blue/yellow electric Citybus livery).
// ZERO single-color sphere blobs! ZERO floating leaf specks! ZERO palms piercing steps! Terrain strictly 0 / 0!
window.hkStadiumPlanting=({T,hk,M,atlas,groups,helpers,data})=>{
  const {valleyGrp,roadGrp}=groups;
  const {boxGeo,cylGeo,makeInst,M4}=helpers;
  const {ehrPts,hillSpine}=data;
  const P=window.HK_PROPS;
  const tier=atlas?"mapExterior":"viewer";
  const rng=hk.rng(8055);
  const PI=Math.PI,TAU=PI*2,v=(x,y,z)=>new T.Vector3(x,y,z);

  // =========================================================================
  // 1. 3 HERO MATURE HONG KONG BANYANS IN RECESSED GRANITE TREE PITS (HK_PROPS.tree)
  //    Solidly seated >= 3.5 m inside brick pavement (ZERO roots overhanging road kerb — 18.jpg, 25.jpg, 38.jpg!)
  // =========================================================================
  const soilMat=new T.MeshStandardMaterial({color:0x2d261e,roughness:.96});
  const pitSoilMats=[],pitKerbMats=[];
  const heroBanyans=[
    {x:-49,z:136.5,h:11.2,sp:14.0,form:"spreading",roots:.45,season:"summer",seed:11},
    {x:28,z:131.5,h:10.5,sp:13.0,form:"dome",roots:.40,season:"spring",seed:23},
    {x:49,z:137.0,h:11.2,sp:13.8,form:"lopsided",roots:.42,season:"summer",seed:37},
  ];
  for(const b of heroBanyans){
    const tr=P.tree({
      species:"banyan",height:b.h,spread:b.sp,form:b.form,
      aerialRoots:b.roots,season:b.season,seed:b.seed
    },tier);
    tr.position.set(b.x,0,b.z);
    valleyGrp.add(tr);
    // Recessed dark-soil tree pit with low granite kerb frame grounding roots cleanly inside pavement (18.jpg, 38.jpg!)
    pitSoilMats.push(M4(b.x,.15,b.z,3.0,.06,3.0));
    for(const [dx,dz,w,d] of [[0,-1.55,3.3,.18],[0,1.55,3.3,.18],[-1.55,0,.18,3.0],[1.55,0,.18,3.0]]){
      pitKerbMats.push(M4(b.x+dx,.17,b.z+dz,w,.14,d));
    }
  }

  // 1b. 2 Sculptural South-Ridge Broadleaf Banyans flanking 180 deg standing cameras cleanly
  //     (replaces sparse garden leaf-card canopies directly over 180 deg camera -> ZERO floating square cards in eye-street/near 180 deg!)
  for(const sb of [
    {x:-16.5,y:atlas?0:1.2,z:-140.5,h:11.6,sp:15.0,form:"spreading",roots:.25,season:"summer",seed:181},
    {x:16.5,y:atlas?0:1.2,z:-140.5,h:11.4,sp:14.8,form:"dome",roots:.25,season:"spring",seed:182},
  ]){
    const tr=P.tree({
      species:"banyan",height:sb.h,spread:sb.sp,form:sb.form,
      aerialRoots:sb.roots,season:sb.season,seed:sb.seed
    },tier);
    tr.position.set(sb.x,sb.y,sb.z);
    valleyGrp.add(tr);
  }

  // =========================================================================
  // 2. LUSH MULTI-TIER SO KON PO BROADLEAF WOODLAND & CONTINUOUS CURB SHRUB WALLS (HK_PROPS.grove)
  //    Multi-lobe camphor & acacia crowns + core-filled continuous evergreen shrub banks:
  //    ZERO detached floating leaf cards, ZERO bare twigs, ZERO sky gap along 35.jpg right curb,
  //    and dense interlocking subtropical valley canopy sealing 13.jpg & 05.jpg rim!
  // =========================================================================
  const g=P.grove({group:valleyGrp,seed:"hk-stadium-woodland"},tier);
  // Helper computing hillside surface elevation at distance d outside hillSpine (matches hillRings in hk-stadium.js!)
  const hillY=(d,hRaw)=>{
    if(atlas)return 0;
    const h=Math.min(3.4,hRaw*.25),f=d/11.2;
    let y;
    if(f<=.18)y=.22+(Math.max(.50,h*.52)-.22)*(f/.18);
    else if(f<=.46)y=Math.max(.50,h*.52)+(h-Math.max(.50,h*.52))*((f-.18)/.28);
    else if(f<=.76)y=h+(h*.55-h)*((f-.46)/.30);
    else y=h*.55*Math.max(0,1-(f-.76)/.24);
    return Math.max(0,y-.18);
  };
  const spinePt=(i,d)=>{
    const [x0,z0,nX,nZ,hRaw]=hillSpine[i];
    return [x0+nX*d,hillY(d,hRaw),z0+nZ*d];
  };

  // 2a. Continuous Evergreen Curb & Mid-Slope Shrub Walls along West Flank (35.jpg!)
  //     Split cleanly around the narrow 270 deg standing-camera window (z in [-4, 13]) so 270 deg stays framed cleanly while 35.jpg shows an unbroken multi-tier green wall!
  const westIdx=[];
  for(let i=0;i<hillSpine.length;i++)if(hillSpine[i][0]>72&&hillSpine[i][1]>-70&&hillSpine[i][1]<52)westIdx.push(i);
  const westSouth=westIdx.filter(i=>hillSpine[i][1]<=2);
  const westMid270=westIdx.filter(i=>hillSpine[i][1]>=-2&&hillSpine[i][1]<=13);
  const westNorth=westIdx.filter(i=>hillSpine[i][1]>=10);
  if(westSouth.length>=2){
    g.shrubs(westSouth.map(i=>spinePt(i,2.1)),{height:3.0,width:3.8,kind:"dark",seed:201});
    g.shrubs(westSouth.map(i=>spinePt(i,4.6)),{height:4.6,width:5.0,kind:"green",seed:202});
  }
  if(westMid270.length>=2){
    g.shrubs(westMid270.map(i=>spinePt(i,2.0)),{height:2.10,width:3.2,kind:"dark",seed:203});
  }
  if(westNorth.length>=2){
    g.shrubs(westNorth.map(i=>spinePt(i,2.1)),{height:3.0,width:3.8,kind:"dark",seed:204});
    g.shrubs(westNorth.map(i=>spinePt(i,4.6)),{height:4.5,width:5.0,kind:"green",seed:205});
  }

  // 2b. Continuous Evergreen Rim Undergrowth sealing South (5:00-7:30) & East Flanks (05/13.jpg!)
  const eastIdx=[];
  for(let i=0;i<hillSpine.length;i++)if(hillSpine[i][0]<-72&&hillSpine[i][1]>-70&&hillSpine[i][1]<52)eastIdx.push(i);
  const eastSouth=eastIdx.filter(i=>hillSpine[i][1]<=-2);
  const eastMid90=eastIdx.filter(i=>hillSpine[i][1]>=-5&&hillSpine[i][1]<=15);
  const eastNorth=eastIdx.filter(i=>hillSpine[i][1]>=12);
  if(eastSouth.length>=2){
    g.shrubs(eastSouth.map(i=>spinePt(i,2.2)),{height:2.4,width:3.4,kind:"dark",seed:211});
    g.shrubs(eastSouth.map(i=>spinePt(i,7.8)),{height:2.8,width:4.2,kind:"green",seed:212});
  }
  if(eastMid90.length>=2){
    g.shrubs(eastMid90.map(i=>spinePt(i,2.1)),{height:1.65,width:2.8,kind:"dark",seed:213});
  }
  if(eastNorth.length>=2){
    g.shrubs(eastNorth.map(i=>spinePt(i,2.2)),{height:2.4,width:3.4,kind:"dark",seed:214});
    g.shrubs(eastNorth.map(i=>spinePt(i,7.8)),{height:2.8,width:4.0,kind:"green",seed:215});
  }
  const southWestRim=[],southCenterRim=[],southEastRim=[];
  for(let i=0;i<hillSpine.length;i++){
    const [x0,z0]=hillSpine[i];
    if(z0<-52){
      if(x0>11)southWestRim.push(i);
      else if(x0<-11)southEastRim.push(i);
      else southCenterRim.push(i);
    }
  }
  if(southWestRim.length>=2)g.shrubs(southWestRim.map(i=>spinePt(i,8.2)),{height:2.7,width:4.2,kind:"dark",seed:221});
  if(southEastRim.length>=2)g.shrubs(southEastRim.map(i=>spinePt(i,8.2)),{height:2.7,width:4.2,kind:"dark",seed:222});
  if(southCenterRim.length>=2)g.shrubs(southCenterRim.map(i=>spinePt(i,8.6)),{height:1.45,width:3.4,kind:"dark",seed:223});

  // 2c. Dense Interlocking Multi-Lobe Subtropical Broadleaf Woodland Canopy (camphor & acacia)
  //     Covers EVERY hillSpine step with staggered inner & outer rows -> ZERO bare hillside strip in 13.jpg/05.jpg,
  //     ZERO detached leaf specks, and strictly clear of all 8 eye-street/eye-near camera cones!
  for(let i=0;i<hillSpine.length;i++){
    const [x0,z0,nX,nZ,hRaw]=hillSpine[i];
    const inSouth180=Math.abs(x0)<14.5&&z0<-124;
    const inSideEye=Math.abs(z0-5.5)<11.5&&Math.abs(x0)>84;
    const inDiagEye=Math.abs(x0)>64&&z0<-48&&z0>-88;
    const onWest35=x0>74&&z0>-64&&z0<48;
    const kind1=i%3===0?"acacia":"camphor";
    const kind2=i%3===1?"acacia":"camphor";
    const tint1=i%2===0?[.92,.98,.92]:[1.02,1.00,.90];
    const tint2=i%2===0?[1.00,1.02,.92]:[.86,.94,.88];

    // Row 1: Inner slope canopy (every step except camera windows)
    if(!inSouth180&&!inSideEye&&z0<54){
      const d1=inDiagEye?(6.2+rng()*1.0):(onWest35?(5.2+rng()*1.0):(4.6+rng()*1.4));
      const h1=atlas?(8.6+rng()*1.8):(onWest35?(10.2+rng()*2.2):(9.4+rng()*2.2));
      g.tree(x0+nX*d1,hillY(d1,hRaw),z0+nZ*d1,h1,{
        kind:kind1,spread:h1*(.88+rng()*.14),tint:tint1,seed:300+i*7
      });
    }
    // Row 2: Staggered outer woodland canopy ringing the entire slope rim (midpoints between hillSpine nodes!)
    if(i+1<hillSpine.length){
      const [xN,zN,nxN,nzN,hN]=hillSpine[i+1];
      const mx=(x0+xN)*.5,mz=(z0+zN)*.5,mnx=(nX+nxN)*.5,mnz=(nZ+nzN)*.5,mh=(hRaw+hN)*.5;
      const mSouth180=Math.abs(mx)<13.5&&mz<-124;
      const mSideEye=Math.abs(mz-5.5)<8.5&&Math.abs(mx)>84;
      if(!mSouth180&&!mSideEye&&mz<58){
        const d2=8.0+rng()*1.4;
        const h2=atlas?(8.8+rng()*1.8):(mz<-48?(10.4+rng()*2.2):(9.8+rng()*2.0));
        g.tree(mx+mnx*d2,hillY(d2,mh),mz+mnz*d2,h2,{
          kind:kind2,spread:h2*(.92+rng()*.14),tint:tint2,seed:500+i*11
        });
      }
    }
  }

  // 2d. Lush Eastern Hospital Road Sidewalk Groves & NE/NW Forecourt Wing Woodland Belts (camphor/acacia + shrubs!)
  //     Replaces detached olive cards so 28.jpg lower-right & 315 deg show rich interlocking multi-lobe crowns!
  const avenueTrees=[
    [-64,128,8.8,"camphor",7.6],[-58,136,8.4,"acacia",7.2],[-41,134,8.2,"camphor",7.0],
    [-68,112,9.0,"camphor",7.8],[-72,96,8.8,"acacia",7.6],[-78,86,9.0,"camphor",7.8],
    [39,134,8.2,"camphor",7.0],[57,136,8.4,"acacia",7.2],[64,126,8.6,"camphor",7.4],
    [68,110,8.6,"camphor",7.2],[73,98,8.8,"acacia",7.4],[80,90,9.0,"camphor",7.8],
  ];
  avenueTrees.forEach(([x,z,h,kind,sp],idx)=>{
    g.tree(x,0,z,h,{kind,spread:sp,seed:700+idx*13});
  });
  // Low evergreen understory flank beds bordering Royal Palm beds (strictly outside stairs!)
  g.shrubs([[-67,.12,104],[-64,.12,118],[-55,.12,127]],{height:1.7,width:2.6,kind:"dark",seed:751});
  g.shrubs([[67,.12,104],[64,.12,118],[55,.12,127]],{height:1.7,width:2.6,kind:"dark",seed:752});
  g.plant("valley_woodland");

  // 2e. Wall-hugging botanical leaf clusters reinforcing Executive Level ivy decal (37.jpg — UNCHANGED!)
  //     + subtle hillside ferns along non-west slope toe (HK_PROPS.garden)
  const k=P.garden({group:valleyGrp,seed:"hk-stadium-valley"});
  for(const side of [-1,1]){
    const xFace=side*83.2;
    const zPil=side>0?19.35:28.55;
    const vr=k.near("exec-ivy-"+side);
    const outN=v(side,0,0),upV=v(0,1,0);
    // Lush flush climbing ivy tufts tightly hugging right pilaster & right wall seam (37.jpg!)
    for(let vi=0;vi<22;vi++){
      const t=vi/21;
      const vy=.45+t*5.8+(vr()-.5)*.25;
      const vz=zPil+side*(.22+vr()*.95);
      const vx=xFace+side*(Math.abs(vz-zPil)<.42?.37:.055);
      const sz=.38+vr()*.34;
      k.card(v(vx,vy,vz),outN,upV,sz,sz*1.12,"box",outN,[.86+vr()*.24,.96+vr()*.18,.82+vr()*.16],vr);
    }
    // Dense low shrub border hugging the ground corner at the base of the right pilaster (37.jpg!)
    k.clump(xFace+side*.58,.125,zPil+side*.15,"box",.95,{count:4,tint:[.88,1.0,.82],seed:370+side});
  }
  for(let i=0;i<18;i++){
    const idx=Math.min(hillSpine.length-1,Math.round((i+.5)/18*(hillSpine.length-1)));
    const [sx,sz,nx,nz,hRaw]=hillSpine[idx];
    const d=2.4+rng()*2.5;
    const cx=sx+nx*d,cz=sz+nz*d;
    if(sx>72&&sz>-65&&sz<48)continue;
    k.fern(cx,atlas?.02:hillY(d,hRaw)+.12,cz,1.1+rng()*.5,{fronds:6,seed:900+i});
  }
  k.plant("valley_ivy_ferns");

  // =========================================================================
  // 3. 14 AUTHENTIC RINGED ROYAL PALMS (Roystonea regia) IN BORDERED FLANK GARDEN BEDS
  //    Swollen ringed grey trunks, glossy bright-green crownshafts & 18 feathery arched fronds!
  //    100% OUTSIDE stair arc ((x/77.3)^2 + ((z-64)/60.3)^2 >= 1.11) — ZERO step piercing!
  // =========================================================================
  function makePinnateFrond(){
    const pos=[],col=[],idx=[],L=3.7,n=18;
    const mid=t=>v(0,L*(.44*t-.92*t*t),L*(.94*t-.16*t*t));
    const push=(q,c)=>{pos.push(q.x,q.y,q.z);col.push(...c);return pos.length/3-1;};
    for(let i=0;i<n;i++){
      const t=.08+.90*i/n,c=mid(t),w=.72*Math.sin(PI*(.08+.88*t))+.08;
      const e=mid(Math.min(1,t+.045)).sub(c).normalize();
      for(const s of [-1,1]){
        const jig=((i*37+s*11)%17)/17;
        const out=v(s*(.80+.14*jig),-.28-.44*t-.18*jig,0).addScaledVector(e,.48).normalize();
        const tip=c.clone().addScaledVector(out,w),half=e.clone().multiplyScalar(.032);
        const g=.66+.40*jig;
        const a=push(c.clone().sub(half),[g*.74,g*.86,g*.62]);
        const b=push(c.clone().add(half),[g*.74,g*.86,g*.62]);
        const q=c.clone().lerp(tip,.58).add(v(0,.04,0));
        const x=push(q.clone().add(half),[g*.92,g*1.0,g*.76]);
        const y=push(q.clone().sub(half),[g*.92,g*1.0,g*.76]);
        const z=push(tip.add(v(0,-.14,0)),[g*1.04,g*1.05,g*.72]);
        idx.push(a,b,x,a,x,y,y,x,z);
      }
    }
    for(let i=0;i<7;i++){
      const a=mid(i/7),b=mid((i+1)/7),w=.045*(1-i/8);
      const q=[a.clone().add(v(-w,0,0)),a.clone().add(v(w,0,0)),b.clone().add(v(w,0,0)),b.clone().add(v(-w,0,0))].map(o=>push(o,[.88,.98,.58]));
      idx.push(q[0],q[1],q[2],q[0],q[2],q[3]);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("color",new T.Float32BufferAttribute(col,3));
    g.setIndex(idx);g.computeVertexNormals();
    return g;
  }
  const frondGeo=makePinnateFrond();
  // Authentic Roystonea regia swollen lower bole tapering gracefully up to crownshaft
  const boleGeo=new T.LatheGeometry([[.32,0],[.25,.06],[.22,.18],[.26,.36],[.25,.54],[.20,.76],[.165,1]].map(([a,b])=>new T.Vector2(a,b)),12);
  // Glossy bright-green swollen cylindrical crownshaft (signature Royal Palm silhouette in 28.jpg & 30.jpg!)
  const shaftGeo=new T.LatheGeometry([[.165,0],[.205,.18],[.195,.62],[.14,.92],[.11,1]].map(([a,b])=>new T.Vector2(a,b)),12);
  const palmBarkMat=new T.MeshStandardMaterial({color:0xa8a397,roughness:.92});
  hk.shader(palmBarkMat,"hks-palm-bark",`
    float ring=abs(fract(hkPos.y/.24)-.5)*2.;
    float scar=1.-smoothstep(.08,.28,ring);
    float mottle=.90+.12*sin(hkPos.y*3.7+hkPos.x*2.1)*cos(hkPos.z*2.3-hkPos.y*1.9);
    outgoingLight*=mottle*(1.-.18*scar);`,{});
  const palmShaftMat=new T.MeshStandardMaterial({color:0x3f7832,roughness:.44,metalness:.06});
  hk.satin(palmShaftMat,.24);
  const palmFrondMat=new T.MeshStandardMaterial({color:0x39682e,roughness:.74,side:T.DoubleSide,vertexColors:true});

  // All 14 Royal Palms tucked squarely inside bordered raised garden beds WELL OUTSIDE the pulled-back stairs & pavilion (ZERO step overlap!)
  const palmLocs=[
    // West flank garden bed (every palm tucked cleanly inside concrete-kerbed soil bed!)
    [55,126],[60,122],[63,116],[65,113],[61,130],[66,123],[70,116],
    // East flank garden bed (mirror outside East stairs & clear of bus bay!)
    [-55,126],[-60,122],[-63,116],[-65,113],[-61,130],[-66,123],[-70,116],
  ];
  // Raised concrete-kerbed planted earth garden beds cradling East & West Royal Palm groves (top y=0.30, 8 cm above pavTerrace -> zero flicker!)
  for(const sx of [-1,1]){
    pitSoilMats.push(M4(sx*62.5,.18,119.5,20.0,.24,26.0,sx*-.24));
    pitKerbMats.push(M4(sx*52.5,.21,117.5,.45,.36,25.5,sx*-.24));
    pitKerbMats.push(M4(sx*62.5,.21,132.2,20.4,.36,.45,sx*-.24));
  }
  const boleMats=[],shaftMats=[],frondMats=[];
  const qObj=new T.Object3D();
  palmLocs.forEach(([px,pz],idx)=>{
    const h=8.8+rng()*3.6,turn=idx*1.7;
    boleMats.push(M4(px,0,pz,1,h,1,turn));
    shaftMats.push(M4(px,h-.05,pz,1,2.05,1,turn));
    // Individual raised concrete-rimmed tree pit base under every Royal Palm (top y=0.35 cleanly above 0.30 soil bed!)
    pitKerbMats.push(M4(px,.31,pz-.95,2.0,.10,.14),M4(px,.31,pz+.95,2.0,.10,.14));
    // 18 multi-tier arching feathery fronds (upright inner crown + spreading mid + drooping outer!)
    for(let j=0;j<18;j++){
      const tierF=j/17;
      const a=j*2.39996+turn+.22*Math.sin(j*5+idx*3);
      const up=.78-1.45*tierF+.14*Math.sin(j*7+idx);
      const sc=.86+.26*((j*7+idx*3)%5)/5;
      qObj.position.set(px,h+1.78-.24*tierF,pz);
      qObj.rotation.set(-up,a,0,"YXZ");
      qObj.scale.set(sc,sc,sc);
      qObj.updateMatrix();
      frondMats.push(qObj.matrix.clone());
    }
  });
  makeInst(valleyGrp,boleGeo,palmBarkMat,boleMats);
  makeInst(valleyGrp,shaftGeo,palmShaftMat,shaftMats);
  makeInst(valleyGrp,frondGeo,palmFrondMat,frondMats);
  makeInst(roadGrp,boxGeo,soilMat,pitSoilMats);
  makeInst(roadGrp,boxGeo,M.concrete,pitKerbMats);

  // =========================================================================
  // 4. EASTERN HOSPITAL ROAD FURNITURE, GUARDRAILS BEHIND BUS STOP,
  //    VINTAGE CURVED-ARM STREET LAMPS & DOMED ORANGE HK LITTER BINS (18.jpg, 25.jpg, 38.jpg, 39.jpg)
  // =========================================================================
  const r=P.roadside({hk,group:roadGrp,seed:"hk-stadium-ehr"});

  // 4a. Galvanized pedestrian crowd guardrails around sunken Box Office portals, BEHIND bus stop (25.jpg, 38.jpg!) & opposite North kerb
  r.rail([[-17.0,129.0],[-8.8,129.0]],{y:.125,height:1.04});
  r.rail([[8.8,129.0],[17.0,129.0]],{y:.125,height:1.04});
  // Silver pedestrian guardrails directly behind Eastern Hospital Rd 55 bus stop (clearly visible in 25.jpg & 38.jpg!)
  r.rail([[-44,132.5],[-32,130.0],[-22,128.5]],{y:.125,height:1.05});
  const northKerbPts=ehrPts.map(([x,z])=>[x,z+6.1]);
  r.rail(northKerbPts.slice(0,4),{y:.09,height:1.06});
  r.rail(northKerbPts.slice(4),{y:.09,height:1.06});

  // 4b. Road markings aligned accurately to new Eastern Hospital Road centerline (above y=0.090 asphalt!)
  r.line(ehrPts,{y:.098,color:"white",width:.12,dash:2.4,gap:4.2});
  r.line(ehrPts.map(([x,z])=>[x,z-5.0]),{y:.098,color:"yellow",width:.11});
  r.line(ehrPts.map(([x,z])=>[x,z+5.0]),{y:.098,color:"yellow",width:.11});
  // White bus-bay box outside Eastern Hospital Rd 55 bus bay (25.jpg, 38.jpg)
  r.line([[-39,138.8],[-22,135.4],[-22,138.6],[-39,142.0],[-39,138.8]],{y:.099,color:"white",width:.12});

  // 4c. Fire hydrant, manhole covers, drainage grates & tactile blocks along aligned kerb
  r.hydrant(37.5,137.0,{y:.125,color:"red"});
  for(const [cx,cz] of [[-12,131.5],[12,131.5],[-28,139.0],[4,138.5],[24,142.5]])r.cover(cx,cz,{y:cz>134?.096:.130});
  for(const [gx,gz] of [[-36,138.2],[-16,134.8],[16,134.8],[36,139.2]])r.grate(gx,gz,{y:.094});
  r.tactile(-14,132.6,{y:.128,count:12,turn:0,size:.40});
  r.tactile(8,132.6,{y:.128,count:12,turn:0,size:.40});
  r.tactile(-35,136.8,{y:.128,count:10,turn:-.20,size:.40});
  r.finish("ehr_furniture");

  // 4d. Heritage Dark Curved-Arm Street Lamps with Classic Pendant Globe Lanterns & Yellow Band (18.jpg, 38.jpg, 39.jpg!)
  const lampDarkMat=new T.MeshStandardMaterial({color:0x222926,roughness:.44,metalness:.48});
  const lampYellowMat=new T.MeshStandardMaterial({color:0xd8a81e,roughness:.48,metalness:.14});
  const lampArmCurve=new T.CatmullRomCurve3([v(0,7.6,0),v(0,8.45,.15),v(0,8.75,.72),v(0,8.52,1.26),v(0,8.18,1.38)]);
  const lampArmGeo=new T.TubeGeometry(lampArmCurve,12,.042,6,false);
  const lampHeadGeo=new T.LatheGeometry([[0,.24],[.16,.22],[.26,.14],[.28,.08],[.20,0],[0,0]].map(([a,b])=>new T.Vector2(a,b)),12);
  const lampColMats=[],lampBandMats=[],lampArmMats=[],lampHeadMats=[],lampDiffMats=[];
  const lampLocs=[
    [-46,140.2,0],[-18,134.6,0],[18,134.6,0],[46,141.0,0],
    [-32,148.2,PI],[12,145.6,PI]
  ];
  for(const [lx,lz,hd] of lampLocs){
    lampColMats.push(M4(lx,3.85,lz,.075,7.7,.075,hd));
    lampColMats.push(M4(lx,.55,lz,.11,1.1,.11,hd));
    lampBandMats.push(M4(lx,2.05,lz,.095,.26,.095,hd));
    lampArmMats.push(M4(lx,0,lz,1,1,1,hd));
    const hx=lx+Math.sin(hd)*1.38,hz=lz+Math.cos(hd)*1.38;
    lampHeadMats.push(M4(hx,8.02,hz,1,1,1,hd));
    lampDiffMats.push(M4(hx,7.96,hz,.18,.14,.18,hd));
  }
  makeInst(roadGrp,cylGeo,lampDarkMat,lampColMats);
  makeInst(roadGrp,cylGeo,lampYellowMat,lampBandMats);
  makeInst(roadGrp,lampArmGeo,lampDarkMat,lampArmMats);
  makeInst(roadGrp,lampHeadGeo,lampDarkMat,lampHeadMats);
  makeInst(roadGrp,new T.SphereGeometry(1,8,6),M.warmLamp,lampDiffMats);

  // 4e. Authentic Round Domed Cylindrical Hong Kong Litter Bins (Orange at bus stop 25.jpg; Dark charcoal at Box Office 32.jpg!)
  const binBodyGeo=new T.LatheGeometry([[0,0],[.27,0],[.28,.76],[.26,.92],[.20,1.02],[.11,1.06],[0,1.06]].map(([a,b])=>new T.Vector2(a,b)),14);
  const orangeBinMat=new T.MeshStandardMaterial({color:0xe25818,roughness:.44,metalness:.08});
  const darkBinMat=new T.MeshStandardMaterial({color:0x323940,roughness:.50,metalness:.14});
  const orangeBinMats=[],darkBinMats=[],binMouthMats=[];
  for(const [bx,bz,ry] of [[-24.2,135.4,-.20],[28.0,135.6,.18]]){
    orangeBinMats.push(M4(bx,.125,bz,1,1,1,ry));
    binMouthMats.push(M4(bx+Math.sin(ry)*.26,.795,bz+Math.cos(ry)*.26,.22,.20,.08,ry));
  }
  for(const [bx,bz,ry] of [[-19.5,129.6,0],[19.5,129.6,0]]){
    darkBinMats.push(M4(bx,.125,bz,1,1,1,ry));
    binMouthMats.push(M4(bx,.795,bz+.26,.22,.20,.08,ry));
  }
  makeInst(roadGrp,binBodyGeo,orangeBinMat,orangeBinMats);
  makeInst(roadGrp,binBodyGeo,darkBinMat,darkBinMats);
  makeInst(roadGrp,boxGeo,M.darkSteel,binMouthMats);

  // =========================================================================
  // 5. VERIFIED CITYBUS ROUTE 5B AT EASTERN HOSPITAL ROAD 55 BUS BAY (HK_PROPS.bus, ad: 0)
  //    Verbatim title-case "Kennedy Town" + "堅尼地城" + "5B" + plate "HR 3878" from 25.jpg (2022-06-19)!
  //    Custom navy-blue/yellow electric Citybus livery & transparent windows revealing cabin seats/poles!
  // =========================================================================
  if(P?.bus){
    // Pass empty English string to P.bus so shared bus.js NEVER calls fillText("KENNEDY TOWN")!
    const bus=P.bus({
      model:"e500mmc-12",
      livery:"citybus",
      routeNumber:"5B",
      destination:["堅尼地城",""],
      plate:"HR 3878",
      ad:0,
      passengers:.38,
      dirt:.16,
      seed:55
    },tier);

    // 5a. Replace front LED band with verbatim title-case "Kennedy Town" + "堅尼地城" + "5B" (25.jpg, 38.jpg!)
    const makeExactLedTex=()=>hk.canvas(1024,344,(c,W,H)=>{
      c.fillStyle="#060606";c.fillRect(0,0,W,H);
      const cols=172,rows=38;
      const m=document.createElement("canvas");m.width=cols;m.height=rows;
      const g=m.getContext("2d");
      g.fillStyle="#000";g.fillRect(0,0,cols,rows);
      g.fillStyle="#fff";g.textBaseline="middle";
      g.font="700 22px 'PingFang HK','Noto Sans CJK TC','Microsoft JhengHei',sans-serif";
      g.textAlign="right";
      g.fillText("堅尼地城",cols*.60,12,cols*.58);
      g.font="700 10px Arial, sans-serif";
      g.fillText("Kennedy Town",cols*.60,29,cols*.58);
      g.font="700 34px 'Arial Narrow', Arial, sans-serif";
      g.textAlign="left";
      g.fillText("5B",cols*.64,19,cols*.34);
      const data=g.getImageData(0,0,cols,rows).data;
      const ox=W*.08,oy=H*.21,bw=W*.84,bh=H*.56,px=bw/cols,py=bh/rows;
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
        const val=data[(y*cols+x)*4]/255;
        c.fillStyle=val>.42?"#ffad1f":"#181105";
        c.beginPath();c.arc(ox+(x+.5)*px,oy+(y+.5)*py,Math.min(px,py)*.36,0,TAU);c.fill();
      }
    });

    // 5b. Recolor cloned body atlas to 25.jpg's navy-blue + bright-yellow lower skirt electric Citybus (ZERO brand text!)
    const recolorToElectricCitybus=origMap=>{
      const img=origMap?.image;
      if(!img)return origMap;
      const t=hk.canvas(img.width,img.height,(c,w,h)=>{
        c.drawImage(img,0,0);
        const id=c.getImageData(0,0,w,h),d=id.data;
        for(let i=0;i<d.length;i+=4){
          if(d[i+3]<128)continue;
          const r0=d[i],g0=d[i+1],b0=d[i+2];
          // Yellow upper/mid body -> authentic 25.jpg deep navy-indigo (#3b4c88)
          if(r0>185&&g0>145&&b0<85){
            d[i]=59;d[i+1]=76;d[i+2]=136;
          // Cream roof -> matching navy-indigo roof
          }else if(r0>215&&g0>210&&b0>190&&b0<225){
            d[i]=62;d[i+1]=78;d[i+2]=138;
          // Red belt stripe -> bright sky-blue electric accent stripe
          }else if(r0>165&&g0<85&&b0<85){
            d[i]=34;d[i+1]=150;d[i+2]=222;
          // Dark blue skirt -> bright yellow lower skirt (exact 25.jpg silhouette!)
          }else if(b0>115&&r0<75&&g0<110){
            d[i]=240;d[i+1]=196;d[i+2]=18;
          }
        }
        c.putImageData(id,0,0);
      });
      return t;
    };

    bus.traverse(o=>{
      if(!o.isMesh||!o.material)return;
      if(o.name==="prop_bus_band"){
        const ledTex=makeExactLedTex();
        o.material=o.material.clone();
        o.material.map=ledTex;
        o.material.emissiveMap=ledTex;
        o.material.needsUpdate=true;
      }else if(o.name==="prop_bus_body"&&o.material.map){
        const evMap=recolorToElectricCitybus(o.material.map);
        o.material=o.material.clone();
        o.material.map=evMap;
        o.material.color.setHex(0xffffff);
        o.material.needsUpdate=true;
      }else if(o.name==="prop_bus_glass"||o.name==="prop_bus_upper_screen"||o.name==="prop_bus_lower_screen"||o.name==="prop_bus_rear_screen"){
        // Increase daylight glass transparency so cabin seats, yellow grab poles & passengers show clearly (25.jpg!)
        o.material=o.material.clone();
        o.material.opacity=o.name==="prop_bus_glass"?.42:.36;
        o.material.envMapIntensity=.60;
        o.material.needsUpdate=true;
      }else if(o.name==="prop_bus_seats"||o.name==="prop_bus_ceiling_up"||o.name==="prop_bus_ceiling_low"||o.name==="prop_bus_lining"){
        o.material=o.material.clone();
        o.material.color.multiplyScalar(1.85);
        o.material.needsUpdate=true;
      }
    });

    // Positioned cleanly inside aligned Eastern Hospital Rd 55 bus bay, nearside doors flush with brick pavement!
    bus.position.set(-30.5,.095,138.7);
    bus.rotation.y=.20;
    roadGrp.add(bus);
  }

  return {};
};
