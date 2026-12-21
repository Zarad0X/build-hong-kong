// Ting Kau Bridge (汀九橋). Metres. +X runs SSE (153.75°) from Ting Kau (-588.5 m) to Tsing Yi (+588.5 m);
// +Z faces WSW (243.75°) toward Rambler Channel & Tsing Ma Bridge; +Y is Principal Datum sea level up.
window.buildTingKau=(detail="studio")=>{
  const T=window.THREE,far=detail==="map",root=new T.Group();
  const hk=window.makeHKFinishes(root,detail);
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0),pi=Math.PI,tau=2*pi;
  const mix=T.MathUtils.lerp,clamp=T.MathUtils.clamp;

  const group=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const bridge=group("ting-kau_bridge");
  const towers=group("ting-kau_towers",bridge);
  const deck=group("ting-kau_deck",bridge);
  const cables=group("ting-kau_cables",bridge);
  const piers=group("ting-kau_piers",bridge);
  const shores=group("ting-kau_shores");
  const water=group("ting-kau_water");
  const lights=group("ting-kau_lights");
  const traffic=group("ting-kau_traffic");

  // Verified engineering dimensions (HyD factsheet, sbp.de, HKIS surveyor datum, OSM ways 157812462 & 157175881).
  // Spans: 127 m + 448 m + 475 m + 127 m = 1,177 m total (-588.5 .. +588.5 m).
  const spec=Object.freeze({
    tkEnd:-588.5,
    tkTower:-461.5,
    mainTower:-13.5,
    tyTower:461.5,
    tyEnd:588.5,
    gapHalf:2.60,        // 5.2 m clear central air gap between dual separated decks
    halfWidth:20.30,     // 2 x 17.7 m decks + 5.2 m gap = 40.6 m overall width
    deckDepth:1.75,      // 1.75 m steel-concrete composite deck structural depth
    crossSpan:24.85,     // transverse white cross-strut half-span (49.7 m wingtip-to-wingtip)
    staysPerFan:16,      // 16 cables/fan x 6 fans x 4 planes = 384 main stay cables
    towers:[
      {key:"tk",   x:-461.5, topY:173.30, headBot:149.2, anchorY:42.3, scale:1.0,  transUpper:6, transLower:4, isMain:false},
      {key:"main", x:-13.5,  topY:201.55, headBot:174.5, anchorY:42.1, scale:1.0,  transUpper:8, transLower:4, isMain:true},
      {key:"ty",   x:461.5,  topY:163.30, headBot:140.8, anchorY:39.8, scale:163.30/173.30, transUpper:6, transLower:4, isMain:false}
    ]
  });

  // Exact deck road-surface elevation passing through HKIS survey points:
  // Ting Kau Tower (-461.5): +79.50 mPD, Central Tower (-13.5): +73.20 mPD, Tsing Yi Tower (+461.5): +66.60 mPD.
  function deckY(x){
    const u=x-spec.mainTower;
    return 73.20-0.0139776*u+1.88e-7*u*u;
  }

  // Materials (signature chromatic scheme from Ting Kau Bridge photos: crisp light concrete pylons,
  // bright golden-yellow edge girders & tower cable-head fairings, stark white cross-struts & HDPE stays,
  // dark teal-green composite deck soffit).
  const mat=(color,roughness=.8,opt={})=>new T.MeshStandardMaterial({color,roughness,...opt});
  const m={
    concrete:mat("#b6bab4",.89),
    concreteDark:mat("#919690",.93),
    concretePier:mat("#b1b5af",.90),
    yellowSteel:mat("#e5b626",.38,{metalness:.26}),
    yellowDark:mat("#c4961c",.48,{metalness:.28}),
    whiteSteel:mat("#eff3f0",.34,{metalness:.22}),
    tealSoffit:mat("#2b5850",.58,{metalness:.28}),
    asphalt:mat("#44484b",.95),
    verge:mat("#8d928f",.88),
    cable:mat("#f1f4f0",.38,{metalness:.18}),
    cableStab:mat("#f6f8f5",.32,{metalness:.20}),
    darkMetal:mat("#394248",.62,{metalness:.46}),
    rail:mat("#d2d8da",.42,{metalness:.44}),
    beaconRed:mat("#d8382c",.38,{emissive:"#ff2c20",emissiveIntensity:1.1}),
    seawall:mat("#767872",.94)
  };
  hk.masonry(m.concrete,4.0,4.0,0);
  hk.masonry(m.concretePier,3.6,3.6,0);
  hk.satin(m.yellowSteel,.30);
  hk.satin(m.whiteSteel,.34);

  // Batching helpers (shared geometries & InstancedMesh keep distant map draw calls super low).
  const cube=new T.BoxGeometry(1,1,1);
  const cylGeo=new T.CylinderGeometry(1,1,1,far?6:12);
  const cableGeo=new T.CylinderGeometry(1,1,1,far?5:8);
  const stamp=new T.Object3D(),batches=new Map(),surfaces=new Map();

  function inst(p,material,g,pos,scale,rot=0){
    const key=`${p.id}:${material.id}:${g.id}`;
    if(!batches.has(key)) batches.set(key,{p,material,g,items:[]});
    stamp.position.copy(pos);stamp.scale.copy(scale);
    if(typeof rot==="number") stamp.rotation.set(0,rot,0);else stamp.quaternion.copy(rot);
    stamp.updateMatrix();batches.get(key).items.push(stamp.matrix.clone());
  }
  function box(p,material,x,y,z,w,h,d,rot=0){
    if(Math.min(w,h,d)>.0005) inst(p,material,cube,v(x,y,z),v(w,h,d),rot);
  }
  function beam(p,material,a,b,rx,rz=rx,g=cube){
    const d=b.clone().sub(a),len=d.length();
    if(len>.001) inst(p,material,g,a.clone().lerp(b,.5),v(rx,len,rz),new T.Quaternion().setFromUnitVectors(up,d.divideScalar(len)));
  }
  function face(p,material,ps,uv=null,flip=false){
    const key=`${p.id}:${material.id}`;
    if(!surfaces.has(key)) surfaces.set(key,{p,material,xyz:[],uv:[]});
    const r=surfaces.get(key),ord=ps.length===3?[0,1,2]:[0,1,2,0,2,3];
    if(flip) ord.reverse();
    for(const i of ord){
      const q=ps[i];r.xyz.push(q.x,q.y,q.z);
      r.uv.push(...(uv?.[i]??[q.x*.12+q.z*.12,q.y*.12]));
    }
  }
  function addMesh(p,material,g,cast=true){
    const o=new T.Mesh(g,material);
    o.castShadow=!far&&cast&&!material.transparent;
    o.receiveShadow=!far;
    p.add(o);return o;
  }

  // ---- 1. Twin Separated Steel-Concrete Composite Carriageway Decks (-588.5 m to +588.5 m) ----
  // Each deck is 17.7 m wide (|z| = 2.60 .. 20.30 m), separated by a 5.2 m central air gap.
  // Outer and inner longitudinal steel I-girders (depth 1.75 m) are painted iconic golden yellow (#e2b328);
  // underside composite floor soffit is dark teal-green (#2d5a53).
  const deckProfile=[
    [2.60,0.00],[20.30,0.00],[20.42,-0.16],[20.42,-1.68],[20.16,-1.75],
    [2.76,-1.75],[2.54,-1.68],[2.54,-0.16]
  ];
  const stepDeck=far?36:18;
  const cuts=Math.max(4,Math.ceil((spec.tyEnd-spec.tkEnd)/stepDeck));
  for(let c=0;c<cuts;c++){
    const xa=mix(spec.tkEnd,spec.tyEnd,c/cuts),xb=mix(spec.tkEnd,spec.tyEnd,(c+1)/cuts);
    const ya=deckY(xa),yb=deckY(xb);
    for(const s of [-1,1]){
      // Dual 3-lane + hard shoulder asphalt surface (|z| = 3.25 .. 19.65 m)
      face(deck,m.asphalt,[
        v(xa,ya+.02,s*3.25),v(xb,yb+.02,s*3.25),v(xb,yb+.02,s*19.65),v(xa,ya+.02,s*19.65)
      ],[[xa*.08,0],[xb*.08,0],[xb*.08,1],[xa*.08,1]],s>0);
      // Inner and outer raised verges
      for(const [zIn,zOut] of [[2.60,3.28],[19.62,20.30]]){
        face(deck,m.verge,[
          v(xa,ya+.012,s*zIn),v(xb,yb+.012,s*zIn),v(xb,yb+.012,s*zOut),v(xa,ya+.012,s*zOut)
        ],null,s>0);
      }
      // Outward-facing longitudinal yellow edge girders & teal-green soffit shell
      for(let i=1;i<deckProfile.length;i++){
        const [za,da]=deckProfile[i-1],[zb,db]=deckProfile[i];
        const isBottom=i===4;
        const paint=isBottom?m.tealSoffit:m.yellowSteel;
        face(deck,paint,[
          v(xa,ya+da,s*za),v(xb,yb+da,s*za),v(xb,yb+db,s*zb),v(xa,ya+db,s*zb)
        ],null,s>0);
      }
      // Close final inner web edge back up to top verge (golden yellow inner edge girder)
      const [zL,dL]=deckProfile.at(-1),[zF,dF]=deckProfile[0];
      face(deck,m.yellowSteel,[
        v(xa,ya+dL,s*zL),v(xb,yb+dL,s*zL),v(xb,yb+dF,s*zF),v(xa,ya+dF,s*zF)
      ],null,s>0);

      // Lightweight continuous white parapet bar in distant map (detailed white post-and-cable barrier in close/)
      if(far){
        for(const rz of [2.76,20.14]) beam(deck,m.whiteSteel,v(xa,ya+.68,s*rz),v(xb,yb+.68,s*rz),.16,.28);
      }
    }
  }
  // End diaphragm caps at x = -588.5 m and +588.5 m
  for(const endX of [spec.tkEnd,spec.tyEnd]){
    const y=deckY(endX),flip=endX<0;
    for(const s of [-1,1]){
      const pts=deckProfile.map(([z,d])=>new T.Vector2(s*z,d));
      for(const tri of T.ShapeUtils.triangulateShape(pts,[])){
        const ps=tri.map(i=>v(endX,y+deckProfile[i][1],s*deckProfile[i][0]));
        const n=ps[1].clone().sub(ps[0]).cross(ps[2].clone().sub(ps[0]));
        face(deck,m.yellowDark,ps,null,flip?n.x>0:n.x<0);
      }
    }
  }

  // ---- 2. Stay-Cable Station Coordinates & Main Yellow Central Cross-Girders ----
  // 16 stay stations per fan (6 fans = 96 stations total across 4 planes -> 384 main stay cables).
  // Main span 448 m (TK -461.5 to Main -13.5): 16 cables @ 13.5 m centres (16.0 .. 218.5 m from each tower).
  // Main span 475 m (Main -13.5 to TY +461.5): 16 cables @ 14.0 m centres (19.0 .. 229.0 m from each tower).
  // Side spans 127 m (TK & TY outer fans): 10 deck stays + 6 tighter anchor back-stays near end pier/abutment.
  function fanDeckOffsets(spanKind){
    const arr=[];
    if(spanKind==="main448"){
      for(let k=0;k<spec.staysPerFan;k++) arr.push(16.0+k*13.5);
    }else if(spanKind==="main475"){
      for(let k=0;k<spec.staysPerFan;k++) arr.push(19.0+k*14.0);
    }else{
      // 127 m side span: 10 regular stays (15.5..96.5 @ 9.0 m) + 6 dense back-stay tie-downs (102.0..124.5 @ 4.5 m)
      for(let k=0;k<10;k++) arr.push(15.5+k*9.0);
      for(let k=0;k<6;k++) arr.push(102.0+k*4.5);
    }
    return arr;
  }

  const fanSpecs=[
    {towerIdx:0, dir:-1, kind:"side127"},
    {towerIdx:0, dir:+1, kind:"main448"},
    {towerIdx:1, dir:-1, kind:"main448"},
    {towerIdx:1, dir:+1, kind:"main475"},
    {towerIdx:2, dir:-1, kind:"main475"},
    {towerIdx:2, dir:+1, kind:"side127"}
  ];

  // Collect all unique cross-girder X stations (skip exact tower locations where white cross-struts sit)
  const crossGirderXs=[];
  for(const fs of fanSpecs){
    const t=spec.towers[fs.towerIdx];
    for(const d of fanDeckOffsets(fs.kind)){
      const x=t.x+fs.dir*d;
      if(spec.towers.some(tw=>Math.abs(x-tw.x)<6.0)) continue;
      crossGirderXs.push(x);
    }
  }
  crossGirderXs.sort((a,b)=>a-b);

  if(far){
    for(const x of crossGirderXs){
      box(deck,m.yellowSteel,x,deckY(x)-1.02,0,.62,1.42,5.55);
    }
  }else{
    // Mount Blender sculpted golden-yellow central air-gap I-cross-girders & stay anchor saddles identically in mapExterior & viewer
    const cgGeo=window.makeTingKauDeckCrossGirder(T);
    const cgInst=new T.InstancedMesh(cgGeo,m.yellowSteel,crossGirderXs.length);
    crossGirderXs.forEach((x,i)=>{
      stamp.position.set(x,deckY(x),0);
      stamp.rotation.set(0,0,0);
      stamp.scale.set(1,1,1);
      stamp.updateMatrix();
      cgInst.setMatrixAt(i,stamp.matrix);
    });
    cgInst.castShadow=true;cgInst.receiveShadow=true;
    deck.add(cgInst);
  }

  // ---- 3. Three Slender Single-Leg Monoleg Concrete Towers + Yellow Cable Heads + White Cross-Struts ----
  function addFarTower(t){
    const yDeck=deckY(t.x),ySoffit=yDeck-spec.deckDepth;
    const isMain=t.isMain;
    // Chamfered 8-point octagonal/rectangular loft for lightweight distant map silhouette
    const ringOf=(y,hx,hz)=>{
      const c=Math.min(hx,hz)*.28;
      return [
        v(t.x+hx-c,y,-hz),v(t.x+hx,y,-hz+c),v(t.x+hx,y,hz-c),v(t.x+hx-c,y,hz),
        v(t.x-hx+c,y,hz),v(t.x-hx,y,hz-c),v(t.x-hx,y,-hz+c),v(t.x-hx+c,y,-hz)
      ];
    };
    const knots=isMain
      ? [[0,7.4,3.8],[5,6.3,3.0],[42.1,5.7,2.85],[42.8,5.15,2.46],[yDeck,4.95,2.34],[169,3.65,1.92],[t.topY,3.15,1.72]]
      : [[0,6.6,3.5],[5,5.7,2.8],[t.anchorY,5.2,2.7],[t.anchorY+.6,4.7,2.34],[yDeck,4.45,2.20],[t.headBot,3.35,1.82],[t.topY,2.92,1.64]];
    for(let k=0;k<knots.length-1;k++){
      const a=ringOf(...knots[k]),b=ringOf(...knots[k+1]);
      for(let i=0;i<8;i++){const j=(i+1)%8;face(towers,m.concrete,[a[i],b[i],b[j],a[j]]);}
    }
    const top=ringOf(...knots.at(-1));
    for(let i=1;i<7;i++) face(towers,m.concrete,[top[0],top[i+1],top[i]]);
    // Iconic golden-yellow upper cable-anchor side fairings
    const hHead=t.topY-t.headBot;
    for(const sz of [-1,1]){
      box(towers,m.yellowSteel,t.x,t.headBot+hHead*.5,sz*2.28,5.6,hHead-1.2,.95);
    }
    // Iconic 49 m white horizontal transverse steel cross-strut wing directly under the dual decks
    box(towers,m.whiteSteel,t.x,ySoffit-1.18,0,2.55,2.15,spec.crossSpan*2.0);
    // Red aviation warning beacon at tip
    box(towers,m.beaconRed,t.x,t.topY+.45,0,.45,.30,.45);
  }

  if(far){
    for(const t of spec.towers) addFarTower(t);
  }else{
    // Mount Blender sculpted concrete monoleg towers, golden-yellow cable heads & 49 m white transverse
    // cross-struts identically in mapExterior and viewer!
    const mainGeo=window.makeTingKauMainTower(T);
    const flankGeo=window.makeTingKauFlankTower(T);
    const headGeo=window.makeTingKauCableHead(T);
    const strutGeo=window.makeTingKauCrossStrut(T);

    for(const t of spec.towers){
      const tg=group(`ting-kau_tower_${t.key}`,towers);
      const ySoffit=deckY(t.x)-spec.deckDepth;
      // 1) Concrete monoleg shaft
      const shaft=addMesh(tg,m.concrete,t.isMain?mainGeo:flankGeo);
      shaft.position.set(t.x,0,0);
      if(!t.isMain&&t.scale!==1.0) shaft.scale.set(0.96,t.scale,0.96);
      // 2) Bright golden-yellow upper cable-anchorage steel fairing casings (matched tightly to photo ratio)
      const head=addMesh(tg,m.yellowSteel,headGeo);
      head.position.set(t.x,t.topY,0);
      const hs=t.isMain?1.04:(t.key==="tk"?0.96:0.92);
      const hy=t.isMain?0.98:(t.key==="tk"?0.88:0.83);
      head.scale.set(hs,hy,hs);
      // 3) 49-metre white horizontal transverse steel cross-strut wing & sculpted spreader wingtips
      const strut=addMesh(tg,m.whiteSteel,strutGeo);
      strut.position.set(t.x,ySoffit,0);
      // 4) Tower-top maintenance masts, twin lightning finials & red aviation beacon
      // Tsing Yi finial extends 1.0 m above +163.3 m concrete crown to +164.3 mPD!
      const mastH=t.key==="ty"?1.05:1.65;
      beam(tg,m.rail,v(t.x,t.topY,0),v(t.x,t.topY+mastH,0),.10,.10,cylGeo);
      for(const sx of [-1.45,1.45]) beam(tg,m.rail,v(t.x+sx,t.topY,0),v(t.x+sx,t.topY+mastH*.78,0),.06,.06,cylGeo);
      box(tg,m.beaconRed,t.x,t.topY+mastH+.12,0,.38,.24,.38);
    }
  }

  // Tsing Yi Tower concrete marine protection caisson sitting at the shoreline water's edge (x = +461.5 m)
  // Visible in ref-overview-2020-gps.jpg (large stepped cylindrical/oval seawall drum at tower foot).
  {
    const cx=spec.tyTower;
    const caissonGeo=new T.CylinderGeometry(11.8,13.0,7.8,far?12:28);
    inst(piers,m.concreteDark,caissonGeo,v(cx,3.8,0),v(1.18,1,1.0));
    const capGeo=new T.CylinderGeometry(11.2,11.6,1.2,far?12:28);
    inst(piers,m.concretePier,capGeo,v(cx,8.2,0),v(1.16,1,0.98));
  }

  // ---- 4. 384 Main Stay Cables (4 Fan Planes) + 8 Longitudinal Stabilizing Cables + 64 Transverse Rigging Cables ----
  const stayRecords=[];
  const planePairs=[
    {zDeck:-20.42, zTower:-2.48, outer:true},
    {zDeck:-2.52,  zTower:-1.88, outer:false},
    {zDeck:+2.52,  zTower:+1.88, outer:false},
    {zDeck:+20.42, zTower:+2.48, outer:true}
  ];

  // 4a. 384 Main Stay Cables
  for(const fs of fanSpecs){
    const t=spec.towers[fs.towerIdx];
    const offs=fanDeckOffsets(fs.kind);
    const yBot=t.headBot+1.6,yTop=t.topY-2.4;
    for(let k=0;k<offs.length;k++){
      const u=k/(offs.length-1);
      const ay=mix(yBot,yTop,u);
      const dx=t.x+fs.dir*offs[k];
      const dy=deckY(dx)+0.18;
      const hx=t.isMain?mix(3.45,2.90,u):mix(3.15,2.65,u);
      const rad=far?0.15:(0.088+0.036*u);
      for(const pl of planePairs){
        const p0=v(t.x+fs.dir*(hx+.12),ay,pl.zTower);
        const p1=v(dx,dy,pl.zDeck);
        beam(cables,m.cable,p0,p1,rad,rad,cableGeo);
        if(!far) stayRecords.push({p0,p1,dx,dy,zDeck:pl.zDeck,outer:pl.outer});
      }
    }
  }

  // 4b. 8 World-Record Longitudinal Stabilizing Cables (465 m, Central Tower Head -> Outer Tower Deck Bases!)
  // Two vertically stacked pairs on each side of the central gap (z = +/-2.42 m), going NW to Ting Kau Tower
  // and SE to Tsing Yi Tower (Ref: File:Ting Kau Bridge 201811.jpg & File:Ting Kau Bridge 2020.jpg!).
  const mainT=spec.towers[1];
  const longRad=far?0.23:0.165;
  for(const target of [spec.towers[0],spec.towers[2]]){
    const dir=Math.sign(target.x-mainT.x);
    const ax=target.x-dir*6.8;
    const ayDeck=deckY(ax)+0.42;
    for(const sz of [-1,1]){
      for(let j=0;j<2;j++){
        const p0=v(mainT.x+dir*3.05,mainT.topY-2.0-j*1.55,sz*2.32);
        const p1=v(ax,ayDeck+j*0.55,sz*2.50);
        beam(cables,m.cableStab,p0,p1,longRad,longRad,cableGeo);
        if(!far) stayRecords.push({p0,p1,dx:ax,dy:ayDeck,zDeck:sz*2.50,outer:false,isLong:true});
      }
    }
  }

  // 4c. 64 Transverse Stabilizing Cables & Lower Diagonal Tie-Down Struts (Sailboat Mast Rigging!)
  // Ref: File:Ting Kau Bridge 3.jpg & HyD factsheet (64 transverse cables total: 20 TK + 24 Main + 20 TY).
  for(const t of spec.towers){
    const ySoffit=deckY(t.x)-spec.deckDepth;
    const tipZ=24.85;
    for(const sz of [-1,1]){
      // Upper transverse stays descending from tower head down to sculpted white outer spreader wingtip horn
      const nUp=t.transUpper;
      for(let k=0;k<nUp;k++){
        const col=(k%2===0)?-1:1;
        const row=Math.floor(k/2);
        const rows=Math.ceil(nUp/2);
        const yHead=t.topY-1.6-row*(10.5/Math.max(1,rows-1));
        const xOff=col*(0.62+row*0.08);
        const p0=v(t.x+xOff,yHead,sz*2.32);
        const p1=v(t.x+col*0.52,ySoffit+0.95,sz*(tipZ-0.15+row*0.06));
        beam(cables,m.cableStab,p0,p1,far?0.19:0.135,far?0.19:0.135,cableGeo);
      }
      // Lower diagonal white tie-down struts/cables plunging from wingtip throat down to +42 mPD anchor step!
      // 4 per side (2 twin bundles visible in ref-pylon-rigging.jpg!)
      for(let k=0;k<t.transLower;k++){
        const col=(k%2===0)?-1:1;
        const tier=Math.floor(k/2);
        const pTop=v(t.x+col*0.56,ySoffit-3.35-tier*0.28,sz*(22.85+tier*0.26));
        const pBot=v(t.x+col*0.86,t.anchorY+0.15-tier*0.32,sz*2.96);
        const rLow=far?0.24:0.19;
        beam(cables,m.whiteSteel,pTop,pBot,rLow,rLow,cylGeo);
      }
    }
  }

  // ---- 5. Ting Kau Flared Transition End Piers (-588.5 m) & Tsing Yi Hillside Abutment (+588.5 m) ----
  const yTkSoffit=deckY(spec.tkEnd)-spec.deckDepth;
  const yTySoffit=deckY(spec.tyEnd)-spec.deckDepth;
  if(far){
    for(const sz of [-1,1]){
      box(piers,m.concretePier,spec.tkEnd,yTkSoffit*.5,sz*11.45,4.8,yTkSoffit,7.6);
      box(piers,m.concretePier,spec.tkEnd,yTkSoffit-2.4,sz*11.45,6.2,4.4,15.6);
    }
    box(piers,m.concretePier,spec.tyEnd+4.5,yTySoffit*.5,0,12,yTySoffit,42);
  }else{
    // Mount Blender sculpted flared-capital concrete end piers identically in mapExterior & viewer (2 instances)
    const pierGeo=window.makeTingKauApproachPier(T);
    const pierInst=new T.InstancedMesh(pierGeo,m.concretePier,2);
    [-11.45,11.45].forEach((pz,i)=>{
      stamp.position.set(spec.tkEnd,yTkSoffit,pz);
      stamp.rotation.set(0,0,0);
      stamp.scale.set(1,1,1);
      stamp.updateMatrix();
      pierInst.setMatrixAt(i,stamp.matrix);
    });
    pierInst.castShadow=true;pierInst.receiveShadow=true;
    piers.add(pierInst);
    // Clean concrete portal cross-tie beam uniting the twin Ting Kau End Piers beneath the central air gap
    box(piers,m.concretePier,spec.tkEnd,yTkSoffit-2.6,0,4.6,3.2,9.2);
    // Tsing Yi concrete abutment wall, stepped bearing shelf & wingwalls grounded cleanly to y = 0 (+588.5 m)
    box(piers,m.concretePier,spec.tyEnd+4.8,yTySoffit*.5,0,11.5,yTySoffit,42.8);
    box(piers,m.concreteDark,spec.tyEnd+4.8,1.0,0,13.5,2.0,44.8);
    box(piers,m.concreteDark,spec.tyEnd+1.2,yTySoffit-1.6,0,5.2,3.2,43.8);
    for(const sz of [-1,1]){
      box(piers,m.concretePier,spec.tyEnd+11.5,yTySoffit*.5,sz*20.5,14.0,yTySoffit,1.8);
    }
  }

  // ---- 6. Close-up Details, Shores/Island, Water & Night Lighting (loaded from close/ only when !far) ----
  let detailApi=null;
  if(!far){
    detailApi=window.buildTingKauDetails({
      T,root,hk,spec,deckY,stayRecords,crossGirderXs,
      bridge,towers,deck,cables,piers,shores,water,lights,traffic,
      m,mat,v,up,pi,tau,mix,clamp,cube,cylGeo,cableGeo,box,beam,face,inst,addMesh
    });
  }

  // Flush batched InstancedMesh and merged surface geometries
  for(const {p,material,g,items} of batches.values()){
    const o=new T.InstancedMesh(g,material,items.length);
    items.forEach((mtx,i)=>o.setMatrixAt(i,mtx));
    o.castShadow=!far&&!material.transparent;
    o.receiveShadow=!far;
    p.add(o);
  }
  for(const {p,material,xyz,uv} of surfaces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    addMesh(p,material,g);
  }

  hk.finish();

  // Curated single-model viewer cameras (all lightScale are 3-element [r,g,b] arrays!)
  const day=[1.0,1.0,1.0], crisp=[.95,.99,1.03], nightScale=[.18,.14,.24];
  root.userData.detailViews={
    orbit:{target:[0,86,0],theta:.44,phi:1.18,span:430,frameWidth:1320,lightScale:day,distanceScale:2000,
      mobile:{theta:.50,phi:1.12,span:560,frameWidth:1320}},
    elevation:{target:[0,96,0],theta:.00,phi:1.54,span:320,frameWidth:1300,lightScale:day,distanceScale:2000,
      mobile:{span:450,frameWidth:1300}},
    tower:{target:[-13.5,98,0],theta:.58,phi:1.42,distance:242,fieldOfView:54,far:3800,lightScale:crisp,
      mobile:{distance:282,fieldOfView:60}},
    head:{target:[-13.5,187,0],theta:.64,phi:1.36,distance:60,fieldOfView:48,far:2600,lightScale:crisp,
      mobile:{distance:72,fieldOfView:54}},
    road:{target:[-13.5,104,6.4],theta:1.545,phi:1.705,distance:202,fieldOfView:58,far:3400,lightScale:day,
      mobile:{distance:218,fieldOfView:64}},
    under:{target:[-13.5,64,0],theta:.72,phi:1.72,distance:92,fieldOfView:58,far:2800,lightScale:crisp,
      mobile:{distance:108,fieldOfView:64}},
    piers:{target:[-518,86,0],theta:.56,phi:1.44,distance:238,fieldOfView:56,far:3200,lightScale:day,
      mobile:{distance:275,fieldOfView:62}},
    night:{target:[0,88,0],theta:.42,phi:1.26,span:400,frameWidth:1260,lightScale:nightScale,distanceScale:2000,exposure:1.12,
      mobile:{theta:.48,phi:1.22,span:540,frameWidth:1280}}
  };

  lights.visible=false;
  water.visible=false;
  if(far) root.userData.lodPath=[[-588.5,0],[-461.5,0],[-13.5,0],[461.5,0],[588.5,0]];
  if(detail==="mapExterior") shores.visible=false;
  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    lights.visible=isNight;
    water.visible=true;
    hk.strength.value=isNight?.14:1.0;
    detailApi?.setNight?.(isNight);
  };
  return root;
};
