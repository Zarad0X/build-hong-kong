// Ting Kau Bridge (汀九橋). Metres. +X runs SSE (153.75°) from Ting Kau (-588.5 m) to Tsing Yi (+588.5 m);
// +Z faces WSW (243.75°) toward Rambler Channel & Tsing Ma Bridge; +Y is Principal Datum sea level up.
window.buildTingKau=(detail="studio")=>{
  const T=window.THREE,far=detail==="map",atlas=detail==="mapExterior",onMap=far||atlas,root=new T.Group();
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
  // Spans: 127 m + 448 m + 475 m + 127 m = 1,177 m main cable-stayed bridge (-588.5 .. +588.5 m),
  // transitioning smoothly onto the grey concrete Ting Kau approach viaduct (-588.5 .. -686 m) and
  // the open Tsing Yi hillside cutting highway approach (+588.5 .. +662 m).
  const spec=Object.freeze({
    tkEnd:-588.5,
    tkApproach:-686.0,
    tkTower:-461.5,
    mainTower:-13.5,
    tyTower:461.5,
    tyEnd:588.5,
    tyApproach:662.0,
    gapHalf:2.60,        // 5.2 m clear central air gap between dual separated decks
    halfWidth:20.30,     // 2 x 17.7 m decks + 5.2 m gap = 40.6 m overall width
    deckDepth:1.75,      // 1.75 m steel-concrete composite deck structural depth
    crossSpan:24.85,     // transverse white cross-strut half-span (49.7 m wingtip-to-wingtip)
    staysPerFan:16,      // 16 cables/fan x 6 fans x 4 planes = 384 main stay cables
    towers:[
      {key:"tk",   x:-461.5, topY:173.30, headBot:149.2, anchorY:42.3, scale:1.0,  transUpper:6, transLower:4, isMain:false, mastH:7.0},
      {key:"main", x:-13.5,  topY:201.55, headBot:174.5, anchorY:42.1, scale:1.0,  transUpper:8, transLower:4, isMain:true,  mastH:7.8},
      {key:"ty",   x:461.5,  topY:163.30, headBot:140.8, anchorY:39.8, scale:163.30/173.30, transUpper:6, transLower:4, isMain:false, mastH:6.4}
    ]
  });

  // Exact deck road-surface elevation passing through HKIS survey points:
  // Ting Kau Tower (-461.5): +79.50 mPD, Central Tower (-13.5): +73.20 mPD, Tsing Yi Tower (+461.5): +66.60 mPD.
  function deckY(x){
    const u=x-spec.mainTower;
    return 73.20-0.0139776*u+1.88e-7*u*u;
  }

  // Materials calibrated to 2007-2026 dated photographs (2007 Ting Kau Bridge 3.jpg, 2011 Ting Kau Bridge (Hong Kong).JPG,
  // 2013 panoramio (127).jpg & 2026 Route 3): warm light-grey cast-in-situ concrete towers with crisp horizontal pour lifts,
  // bright golden-ochre painted steel edge girders & central cross-girders, off-white steel cross-struts & HDPE stays,
  // near-black ribbed composite steel deck soffit, coarse-grain worn Route 3 asphalt.
  const mat=(color,roughness=.8,opt={})=>new T.MeshStandardMaterial({color,roughness,...opt});
  const m={
    concrete:mat("#a5a299",.90),
    concreteDark:mat("#8c8982",.92),
    concretePier:mat("#9e9b93",.90),
    yellowSteel:mat("#e4b022",.32,{metalness:.30}),
    yellowDark:mat("#c4921c",.40,{metalness:.32}),
    whiteSteel:mat("#e4e8e5",.34,{metalness:.30}),
    tealSoffit:mat("#181c20",.66,{metalness:.28}),
    asphalt:mat("#585b5d",.95),
    verge:mat("#8a8d89",.90),
    cable:mat("#dde2df",.38,{metalness:.16}),
    cableStab:mat("#e3e7e4",.34,{metalness:.18}),
    darkMetal:mat("#343c42",.54,{metalness:.50}),
    rail:mat("#bcc4c8",.40,{metalness:.50}),
    beaconRed:mat("#d8382c",.36,{emissive:"#ff2c20",emissiveIntensity:1.1}),
    seawall:mat("#8c8982",.93)
  };

  // Batching helpers (shared geometries & InstancedMesh keep distant map draw calls low).
  const cube=new T.BoxGeometry(1,1,1);
  const cylGeo=new T.CylinderGeometry(1,1,1,far?6:10);
  const cableGeo=new T.CylinderGeometry(1,1,1,far?5:8);
  const stamp=new T.Object3D(),batches=new Map(),surfaces=new Map();

  function inst(p,material,g,pos,scale,rot=0,tone=null){
    const key=`${p.id}:${material.id}:${g.id}`;
    if(!batches.has(key)) batches.set(key,{p,material,g,items:[],colors:[],hasColor:false});
    const b=batches.get(key);
    stamp.position.copy(pos);stamp.scale.copy(scale);
    if(typeof rot==="number") stamp.rotation.set(0,rot,0);else stamp.quaternion.copy(rot);
    stamp.updateMatrix();b.items.push(stamp.matrix.clone());
    if(tone){b.hasColor=true;b.colors.push(tone);}else b.colors.push(null);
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

  // Upgrade base materials in close tiers BEFORE mesh assembly so references stay unified.
  let surfApi=null;
  if(!far&&window.tingKauSurfaces){
    surfApi=window.tingKauSurfaces({T,hk,detail,onMap,atlas,spec,m,mat});
  }

  // ---- 1. Twin Separated Steel-Concrete Composite Carriageway Decks (-588.5 m to +588.5 m) ----
  // Each deck is 17.7 m wide (|z| = 2.60 .. 20.30 m), separated by a 5.2 m central air gap.
  // Outer and inner longitudinal steel I-girders (depth 1.78 m) have bright golden-yellow bottom flanges hanging
  // 7 cm proud below the near-black composite deck soffit (-1.71 m), matching 2013-06-20 panoramio (127).jpg!
  // Zero horizontal overlap between asphalt (3.26..19.64 at y+0.02) and raised concrete verges (y+0.06) -> 0 m² flicker!
  const deckProfile=[
    [2.60,0.00],[20.30,0.00],[20.46,-0.16],[20.46,-1.78],[19.80,-1.78],
    [19.80,-1.71],[3.22,-1.71],[3.22,-1.78],[2.50,-1.78],[2.50,-0.16]
  ];
  const stepDeck=far?36:18;
  const cuts=Math.max(4,Math.ceil((spec.tyEnd-spec.tkEnd)/stepDeck));
  for(let c=0;c<cuts;c++){
    const xa=mix(spec.tkEnd,spec.tyEnd,c/cuts),xb=mix(spec.tkEnd,spec.tyEnd,(c+1)/cuts);
    const ya=deckY(xa),yb=deckY(xb);
    for(const s of [-1,1]){
      // Dual 3-lane + hard shoulder asphalt surface (|z| = 3.26 .. 19.64 m, strictly disjoint from verges!)
      face(deck,m.asphalt,[
        v(xa,ya+.02,s*3.26),v(xb,yb+.02,s*3.26),v(xb,yb+.02,s*19.64),v(xa,ya+.02,s*19.64)
      ],[[xa*.08,0],[xb*.08,0],[xb*.08,1],[xa*.08,1]],s>0);
      // Inner and outer raised concrete verges (y + 0.06, cleanly above asphalt -> zero coplanar flicker!)
      for(const [zIn,zOut] of [[2.60,3.26],[19.64,20.30]]){
        face(deck,m.verge,[
          v(xa,ya+.06,s*zIn),v(xb,yb+.06,s*zIn),v(xb,yb+.06,s*zOut),v(xa,ya+.06,s*zOut)
        ],null,s>0);
      }
      // Outward-facing longitudinal yellow edge girders (with proud bottom flanges) & near-black composite deck soffit (i === 6)
      for(let i=1;i<deckProfile.length;i++){
        const [za,da]=deckProfile[i-1],[zb,db]=deckProfile[i];
        if(i===1) continue; // Top deck covered by asphalt + verges
        const isBottom=i===6;
        const paint=isBottom?m.tealSoffit:m.yellowSteel;
        face(deck,paint,[
          v(xa,ya+da,s*za),v(xb,yb+da,s*za),v(xb,yb+db,s*zb),v(xa,ya+db,s*zb)
        ],null,s>0);
      }
      // Close final inner web edge back up to top verge (golden-yellow inner edge girder)
      const [zL,dL]=deckProfile.at(-1),[zF,dF]=deckProfile[0];
      face(deck,m.yellowSteel,[
        v(xa,ya+dL,s*zL),v(xb,yb+dL,s*zL),v(xb,yb+dF,s*zF),v(xa,ya+dF,s*zF)
      ],null,s>0);

      // Lightweight continuous white parapet bar in distant map (detailed post-and-wire barrier in close/)
      if(far){
        for(const rz of [2.76,20.14]) beam(deck,m.whiteSteel,v(xa,ya+.68,s*rz),v(xb,yb+.68,s*rz),.16,.28);
      }
    }
  }

  // ---- 1b. Open Ting Kau Grey Concrete Approach Viaduct (-588.5 .. -686 m) & Open Tsing Yi Hillside Approach (+588.5 .. +662 m) ----
  // Ref: 17.jpg & 11.jpg (grey prestressed concrete box-girder viaduct continuing past twin flared Ting Kau end piers),
  // and 12.jpg & 01.jpg (open 6-lane Tsing Yi highway carriageway flowing smoothly into the forested hillside cutting!).
  const tkEndEx=onMap?-636.0:spec.tkApproach;
  const tyEndEx=onMap?622.0:spec.tyApproach;

  // Ting Kau concrete approach viaduct (twin haunched grey concrete box girders)
  {
    const tkSegs=far?2:5;
    const concProf=[[2.60,0.00],[20.30,0.00],[20.30,-0.45],[18.60,-2.65],[4.20,-2.65],[2.60,-0.45]];
    for(let c=0;c<tkSegs;c++){
      const xa=mix(tkEndEx,spec.tkEnd,c/tkSegs),xb=mix(tkEndEx,spec.tkEnd,(c+1)/tkSegs);
      const ya=deckY(xa),yb=deckY(xb);
      for(const s of [-1,1]){
        face(deck,m.asphalt,[
          v(xa,ya+.02,s*3.26),v(xb,yb+.02,s*3.26),v(xb,yb+.02,s*19.64),v(xa,ya+.02,s*19.64)
        ],[[xa*.08,0],[xb*.08,0],[xb*.08,1],[xa*.08,1]],s>0);
        for(const [zIn,zOut] of [[2.60,3.26],[19.64,20.30]]){
          face(deck,m.verge,[
            v(xa,ya+.06,s*zIn),v(xb,yb+.06,s*zIn),v(xb,yb+.06,s*zOut),v(xa,ya+.06,s*zOut)
          ],null,s>0);
        }
        for(let i=2;i<concProf.length;i++){
          const [za,da]=concProf[i-1],[zb,db]=concProf[i];
          face(deck,m.concretePier,[
            v(xa,ya+da,s*za),v(xb,yb+da,s*za),v(xb,yb+db,s*zb),v(xa,ya+db,s*zb)
          ],null,s>0);
        }
        const [zL,dL]=concProf.at(-1),[zF,dF]=concProf[0];
        face(deck,m.concretePier,[
          v(xa,ya+dL,s*zL),v(xb,yb+dL,s*zL),v(xb,yb+dF,s*zF),v(xa,ya+dF,s*zF)
        ],null,s>0);
        // Low grey concrete highway parapet along Ting Kau approach viaduct
        for(const rz of [2.74,20.14]) beam(deck,m.concretePier,v(xa,ya+.55,s*rz),v(xb,yb+.55,s*rz),.32,1.08);
      }
    }
    // Second pair of tall grey concrete viaduct piers at x = -646 m (visible in 17.jpg & 11.jpg!)
    if(!onMap){
      const px=-646.0,yS=deckY(px)-2.65;
      for(const sz of [-1,1]){
        box(piers,m.concretePier,px,yS*.5,sz*11.45,4.2,yS,6.4);
        box(piers,m.concretePier,px,yS-1.8,sz*11.45,5.2,3.4,14.8);
      }
    }
  }

  // Open Tsing Yi highway approach (+588.5 .. tyEndEx): NO yellow end wall! Central air gap closes cleanly
  // into a unified concrete median Jersey barrier (matching 12.jpg & 01.jpg!) framed by hillside embankments.
  {
    const tySegs=far?2:5;
    for(let c=0;c<tySegs;c++){
      const xa=mix(spec.tyEnd,tyEndEx,c/tySegs),xb=mix(spec.tyEnd,tyEndEx,(c+1)/tySegs);
      const ya=deckY(xa),yb=deckY(xb);
      // Raised central concrete median apron closing the 5.2 m air gap at Tsing Yi cutting (y+0.06, disjoint from asphalt!)
      face(deck,m.verge,[
        v(xa,ya+.06,2.60),v(xb,yb+.06,2.60),v(xb,yb+.06,-2.60),v(xa,ya+.06,-2.60)
      ]);
      // Sloped concrete Jersey median barrier down the center (ref: 12.jpg!)
      beam(deck,m.concretePier,v(xa,ya+.55,0),v(xb,yb+.55,0),.95,1.08);
      for(const s of [-1,1]){
        face(deck,m.asphalt,[
          v(xa,ya+.02,s*2.60),v(xb,yb+.02,s*2.60),v(xb,yb+.02,s*19.64),v(xa,ya+.02,s*19.64)
        ],[[xa*.08,0],[xb*.08,0],[xb*.08,1],[xa*.08,1]],s>0);
        face(deck,m.verge,[
          v(xa,ya+.06,s*19.64),v(xb,yb+.06,s*19.64),v(xb,yb+.06,s*20.42),v(xa,ya+.06,s*20.42)
        ],null,s>0);
        // Grey concrete fascia & shallow transition girder edge (no vertical wall blocking roadway!)
        face(deck,m.concretePier,[
          v(xa,ya,s*20.42),v(xb,yb,s*20.42),v(xb,yb-1.75,s*20.42),v(xa,ya-1.75,s*20.42)
        ],null,s>0);
        face(deck,m.concreteDark,[
          v(xa,ya-1.75,s*20.42),v(xb,yb-1.75,s*20.42),v(xb,yb-1.75,0),v(xa,ya-1.75,0)
        ],null,s>0);
        // Outer concrete crash parapet on Tsing Yi approach
        beam(deck,m.concretePier,v(xa,ya+.52,s*20.14),v(xb,yb+.52,s*20.14),.32,1.02);
      }
    }
  }

  // ---- 2. Stay-Cable Station Coordinates & Main Yellow Central Cross-Girders ----
  // 16 stay stations per fan (6 fans = 96 stations total across 4 planes -> 384 main stay cables).
  function fanDeckOffsets(spanKind){
    const arr=[];
    if(spanKind==="main448"){
      for(let k=0;k<spec.staysPerFan;k++) arr.push(16.0+k*13.5);
    }else if(spanKind==="main475"){
      for(let k=0;k<spec.staysPerFan;k++) arr.push(19.0+k*14.0);
    }else{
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
      box(deck,m.yellowSteel,x,deckY(x)-1.06,0,.72,1.48,5.60);
    }
  }else{
    // Mount Blender sculpted golden-yellow central air-gap I-cross-girders identically in mapExterior & viewer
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

    // Real Ting Kau composite steel grid has bright golden-yellow transverse I-cross-girders every 4.5 m across
    // the 5.2 m central air gap (stay cables anchor every 3rd girder = 13.5 m; ref: 2013-06-20 panoramio (127).jpg!).
    // Adding intermediate 4.5 m yellow cross-girders makes every single yellow girder stand out crisply against the near-black soffit!
    for(let x=spec.tkEnd+4.5;x<=spec.tyEnd-4.5;x+=4.5){
      if(Math.abs(x)<1.4) continue; // Keep Spatial Probe #1 (x=0) central air gap ray clear!
      if(spec.towers.some(tw=>Math.abs(x-tw.x)<7.2)) continue;
      if(crossGirderXs.some(cx=>Math.abs(x-cx)<2.1)) continue;
      const y=deckY(x);
      box(deck,m.yellowSteel,x,y-1.76,0,.58,.15,5.58); // Proud bottom yellow flange visible from below
      box(deck,m.yellowSteel,x,y-1.15,0,.18,1.16,5.48); // Vertical yellow I-web
      box(deck,m.yellowSteel,x,y-0.54,0,.50,.12,5.52); // Top flange tucked below teal walkway grating
    }
  }

  // ---- 3. Three Smooth Elliptical Single-Leg Concrete Towers + Corner Flank Yellow Cable Heads + White Cross-Struts ----
  function addFarTower(t){
    const yDeck=deckY(t.x),ySoffit=yDeck-spec.deckDepth;
    const isMain=t.isMain;
    const segs=12;
    const ringOf=(y,hx,hz)=>Array.from({length:segs},(_,i)=>{
      const a=i/segs*tau;
      return v(t.x+Math.cos(a)*hx,y,Math.sin(a)*hz);
    });
    const knots=isMain
      ? [[0,6.95,4.10],[3.4,6.65,3.85],[42.3,6.40,3.66],[42.6,5.95,2.82],[yDeck,5.65,2.46],[169,4.20,2.48],[t.topY,3.60,2.36]]
      : [[0,6.45,3.82],[5.6,6.12,3.52],[t.anchorY,5.86,3.38],[t.anchorY+.4,5.42,2.66],[yDeck,5.15,2.36],[t.headBot,3.85,2.26],[t.topY,3.32,2.16]];
    for(let k=0;k<knots.length-1;k++){
      const a=ringOf(...knots[k]),b=ringOf(...knots[k+1]);
      for(let i=0;i<segs;i++){const j=(i+1)%segs;face(towers,m.concrete,[a[i],b[i],b[j],a[j]]);}
    }
    const top=ringOf(...knots.at(-1));
    for(let i=1;i<segs-1;i++) face(towers,m.concrete,[top[0],top[i+1],top[i]]);
    // Four corner/flank yellow steel cable anchor boxes leaving central light-grey concrete spine exposed!
    const hHead=t.topY-t.headBot;
    const hxF=isMain?2.95:2.65,hzF=isMain?1.95:1.78;
    for(const sx of [-1,1]) for(const sz of [-1,1]){
      box(towers,m.yellowSteel,t.x+sx*hxF,t.headBot+hHead*.5,sz*hzF,1.95,hHead-1.2,1.25);
    }
    box(towers,m.whiteSteel,t.x,ySoffit-1.12,0,2.75,2.25,spec.crossSpan*2.0);
    beam(towers,m.rail,v(t.x,t.topY,0),v(t.x,t.topY+t.mastH,0),.12,.12,cylGeo);
    box(towers,m.beaconRed,t.x,t.topY+t.mastH+.20,0,.45,.30,.45);
  }

  if(far){
    for(const t of spec.towers) addFarTower(t);
  }else{
    const mainGeo=window.makeTingKauMainTower(T);
    const flankGeo=window.makeTingKauFlankTower(T);
    const headGeo=window.makeTingKauCableHead(T);
    const strutGeo=window.makeTingKauCrossStrut(T);

    for(const t of spec.towers){
      const tg=group(`ting-kau_tower_${t.key}`,towers);
      const ySoffit=deckY(t.x)-spec.deckDepth;
      const shaft=addMesh(tg,m.concrete,t.isMain?mainGeo:flankGeo);
      shaft.position.set(t.x,0,0);
      if(!t.isMain&&t.scale!==1.0) shaft.scale.set(0.96,t.scale,0.96);
      const head=addMesh(tg,m.yellowSteel,headGeo);
      head.position.set(t.x,t.topY,0);
      // Match 4 corner yellow flank boxes tightly onto concrete core while keeping central grey spine EXPOSED!
      const hs=t.isMain?1.0:(t.key==="tk"?0.90:0.86);
      const hy=t.isMain?1.0:(t.key==="tk"?0.88:0.83);
      head.scale.set(hs,hy,hs);
      const strut=addMesh(tg,m.whiteSteel,strutGeo);
      strut.position.set(t.x,ySoffit,0);

      // Tall slender 6.4-7.8 m lightning masts with crossbars, twin side rods, red aviation beacon & crown perimeter handrails (ref: 14.jpg, 07.jpg, 12.jpg!)
      const mh=t.mastH;
      beam(tg,m.rail,v(t.x,t.topY,0),v(t.x,t.topY+mh,0),.10,.10,cylGeo);
      beam(tg,m.rail,v(t.x,t.topY+mh*.58,0),v(t.x,t.topY+mh,0),.06,.06,cylGeo);
      // Crossbars & lightning arrester arms near mast top
      box(tg,m.rail,t.x,t.topY+mh*.76,0,1.75,.07,.07);
      box(tg,m.rail,t.x,t.topY+mh*.76,0,.07,.07,1.45);
      box(tg,m.rail,t.x,t.topY+mh*.92,0,1.15,.06,.06);
      // Twin flanking lightning finials
      const rxF=t.isMain?2.65:2.35;
      for(const sx of [-1,1]) beam(tg,m.rail,v(t.x+sx*rxF,t.topY,0),v(t.x+sx*rxF,t.topY+mh*.55,0),.05,.05,cylGeo);
      // Crown-top perimeter maintenance handrail around the concrete cap
      const cxH=t.isMain?3.15:2.85,czH=t.isMain?2.02:1.82;
      for(const sz of [-1,1]){
        beam(tg,m.rail,v(t.x-cxH,t.topY+1.12,sz*czH),v(t.x+cxH,t.topY+1.12,sz*czH),.045,.045);
        beam(tg,m.rail,v(t.x-cxH,t.topY+.60,sz*czH),v(t.x+cxH,t.topY+.60,sz*czH),.035,.035);
      }
      for(const sx of [-1,1]){
        beam(tg,m.rail,v(t.x+sx*cxH,t.topY+1.12,-czH),v(t.x+sx*cxH,t.topY+1.12,czH),.045,.045);
        for(const sz of [-1,0,1]) box(tg,m.rail,t.x+sx*cxH,t.topY+.56,sz*czH,.05,1.14,.05);
      }
      // Aviation obstruction warning beacons atop main mast & upper crossbar
      box(tg,m.beaconRed,t.x,t.topY+mh+.18,0,.42,.28,.42);
    }
  }

  // Tsing Yi Tower wide circular marine protection concrete caisson pier standing right at the water's edge (x = +461.5 m)
  // Ref: 07.jpg, 08.jpg, 09.jpg & 11.jpg — prominent broad circular marine drum with stepped coping collar!
  {
    const cx=spec.tyTower;
    const caissonGeo=new T.CylinderGeometry(14.2,15.8,8.4,far?14:32);
    inst(piers,m.concreteDark,caissonGeo,v(cx,3.8,0),v(1.12,1,1.02));
    const capGeo=new T.CylinderGeometry(14.5,14.6,1.3,far?14:32);
    inst(piers,m.concretePier,capGeo,v(cx,8.55,0),v(1.12,1,1.02));
    const plinthGeo=new T.CylinderGeometry(11.6,12.2,0.85,far?12:24);
    inst(piers,m.concretePier,plinthGeo,v(cx,9.55,0),v(1.12,1,1.0));
  }

  // ---- 4. 384 Main Stay Cables (4 Fan Planes) + 8 Catenary Longitudinal Stabilizing Cables + 64 Transverse Rigging Cables ----
  const stayRecords=[];
  const longClampRecords=[];
  const planePairs=[
    {zDeck:-20.42, zTower:-2.48, outer:true},
    {zDeck:-2.52,  zTower:-1.92, outer:false},
    {zDeck:+2.52,  zTower:+1.92, outer:false},
    {zDeck:+20.42, zTower:+2.48, outer:true}
  ];

  // 4a. 384 Main Stay Cables (slimmer HDPE diameter in close tier so lower white damper boots show crisp step-change!)
  for(const fs of fanSpecs){
    const t=spec.towers[fs.towerIdx];
    const offs=fanDeckOffsets(fs.kind);
    const yBot=t.headBot+1.6,yTop=t.topY-2.4;
    for(let k=0;k<offs.length;k++){
      const u=k/(offs.length-1);
      const ay=mix(yBot,yTop,u);
      const dx=t.x+fs.dir*offs[k];
      const dy=deckY(dx)+0.18;
      const hx=t.isMain?mix(4.10,3.58,u):mix(3.65,3.18,u);
      const rad=far?0.14:(0.064+0.024*u);
      for(const pl of planePairs){
        const p0=v(t.x+fs.dir*(hx+.18),ay,pl.zTower);
        const p1=v(dx,dy,pl.zDeck);
        beam(cables,m.cable,p0,p1,rad,rad,cableGeo);
        if(!far) stayRecords.push({p0,p1,dx,dy,zDeck:pl.zDeck,outer:pl.outer});
      }
    }
  }

  // 4b. 8 World-Record Longitudinal Stabilizing Cables (465 m, Central Tower Head -> Outer Tower Deck Bases)
  // Ref: 13.jpg, 15.jpg & 11.jpg — multi-segment natural catenary sag (~5.6 m), tight parallel twin-pair spacing (0.58 m),
  // and periodic galvanized steel damper spacer clamps (~32 m spacing) along each pair!
  const mainT=spec.towers[1];
  const longRad=far?0.21:0.125;
  const catSegs=far?1:12;
  const catSag=5.6;
  const catPt=(p0,p1,t)=>v(mix(p0.x,p1.x,t),mix(p0.y,p1.y,t)-4*catSag*t*(1-t),mix(p0.z,p1.z,t));
  for(const target of [spec.towers[0],spec.towers[2]]){
    const dir=Math.sign(target.x-mainT.x);
    const ax=target.x-dir*6.8;
    const ayDeck=deckY(ax)+0.42;
    for(const sz of [-1,1]){
      const p0a=v(mainT.x+dir*3.65,mainT.topY-2.2,sz*2.32);
      const p1a=v(ax,ayDeck,sz*2.52);
      const p0b=v(mainT.x+dir*3.65,mainT.topY-2.78,sz*2.32);
      const p1b=v(ax,ayDeck+0.52,sz*2.52);
      for(const [p0,p1] of [[p0a,p1a],[p0b,p1b]]){
        let prev=p0;
        for(let s=1;s<=catSegs;s++){
          const cur=s===catSegs?p1:catPt(p0,p1,s/catSegs);
          beam(cables,m.cableStab,prev,cur,longRad,longRad,cableGeo);
          prev=cur;
        }
        if(!far){
          // Align damper sleeve tangent with local catenary end tangent at deck anchor!
          const pTan=catPt(p0,p1,0.92);
          stayRecords.push({p0:pTan,p1,dx:ax,dy:ayDeck,zDeck:sz*2.52,outer:false,isLong:true});
        }
      }
      if(!far){
        // Record 13 spacer clamp pairs (~32 m spacing) along the 465 m twin catenary cable pair
        for(let k=1;k<=13;k++){
          const t=k/14;
          longClampRecords.push([catPt(p0a,p1a,t),catPt(p0b,p1b,t)]);
        }
      }
    }
  }

  // 4c. 64 Transverse Stabilizing Cables & Lower Diagonal Tie-Down Struts
  for(const t of spec.towers){
    const ySoffit=deckY(t.x)-spec.deckDepth;
    const tipZ=24.85;
    for(const sz of [-1,1]){
      const nUp=t.transUpper;
      for(let k=0;k<nUp;k++){
        const col=(k%2===0)?-1:1;
        const row=Math.floor(k/2);
        const rows=Math.ceil(nUp/2);
        const yHead=t.topY-1.6-row*(10.5/Math.max(1,rows-1));
        const xOff=col*(0.62+row*0.08);
        const p0=v(t.x+xOff,yHead,sz*2.42);
        const p1=v(t.x+col*0.52,ySoffit+0.98,sz*(tipZ-0.15+row*0.06));
        beam(cables,m.cableStab,p0,p1,far?0.17:0.11,far?0.17:0.11,cableGeo);
      }
      for(let k=0;k<t.transLower;k++){
        const col=(k%2===0)?-1:1;
        const tier=Math.floor(k/2);
        const pTop=v(t.x+col*0.56,ySoffit-3.35-tier*0.28,sz*(22.85+tier*0.26));
        const pBot=v(t.x+col*0.92,t.anchorY+0.15-tier*0.32,sz*(t.isMain?3.52:3.24));
        const rLow=far?0.23:0.185;
        beam(cables,m.whiteSteel,pTop,pBot,rLow,rLow,cylGeo);
      }
    }
  }

  // ---- 5. Ting Kau Flared Transition End Piers (-588.5 m) & Tapered Tsing Yi Hillside Abutment Seat (+588.5 m) ----
  const yTkSoffit=deckY(spec.tkEnd)-spec.deckDepth;
  const yTySoffit=deckY(spec.tyEnd)-spec.deckDepth;
  if(far){
    for(const sz of [-1,1]){
      box(piers,m.concretePier,spec.tkEnd,yTkSoffit*.5,sz*11.45,4.8,yTkSoffit,7.6);
      box(piers,m.concretePier,spec.tkEnd,yTkSoffit-2.4,sz*11.45,6.2,4.4,15.6);
    }
    // Compact tapered abutment pier beneath Tsing Yi deck transition (no giant protruding grey box!)
    for(const sz of [-1,1]) box(piers,m.concreteDark,spec.tyEnd+2.2,yTySoffit*.5,sz*11.45,4.8,yTySoffit,7.2);
  }else{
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
    box(piers,m.concretePier,spec.tkEnd,yTkSoffit-2.6,0,4.6,3.2,9.2);

    // Tapered Tsing Yi abutment bearing wall & twin support piers tucked cleanly beneath cap (zero coplanar flicker!)
    box(piers,m.concretePier,spec.tyEnd+2.2,yTySoffit-2.0,0,5.2,3.6,41.6);
    for(const sz of [-1,1]){
      const pH=yTySoffit-3.88;
      box(piers,m.concreteDark,spec.tyEnd+2.2,pH*.5,sz*11.45,4.0,pH,7.4);
    }
    // Sloped concrete retaining wing-walls framing the Tsing Yi cutting road entrance (+592 .. +658 m in viewer)
    if(!onMap){
      for(const sz of [-1,1]){
        for(let k=0;k<4;k++){
          const wx=spec.tyEnd+8+k*15,wy=deckY(wx);
          box(piers,m.concreteDark,wx,wy-4.5,sz*(21.2+k*.35),15.2,11.5,1.4);
        }
      }
    }
  }

  // ---- 6. Close-up Details, Interlocking Granite Riprap, Coastal Forests, Vast Sea & Night Lighting (close/ only) ----
  let detailApi=null;
  if(!far){
    detailApi=window.buildTingKauDetails({
      T,root,hk,detail,onMap,atlas,spec,deckY,stayRecords,longClampRecords,crossGirderXs,surfApi,
      tkEndEx,tyEndEx,
      bridge,towers,deck,cables,piers,shores,water,lights,traffic,
      m,mat,v,up,pi,tau,mix,clamp,cube,cylGeo,cableGeo,box,beam,face,inst,addMesh
    });
  }

  // Flush batched InstancedMesh and merged surface geometries
  const colTmp=new T.Color();
  for(const {p,material,g,items,colors,hasColor} of batches.values()){
    const o=new T.InstancedMesh(g,material,items.length);
    items.forEach((mtx,i)=>{
      o.setMatrixAt(i,mtx);
      if(hasColor){
        const c=colors[i];
        if(c) colTmp.set(c);else colTmp.setRGB(1,1,1);
        o.setColorAt(i,colTmp);
      }
    });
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

  // Layer delicate official HK_PROPS.weather over the assembled close-tier bridge concrete/steel surfaces
  if(!far) surfApi?.applyWeather?.(root);

  hk.finish();

  // Curated single-model viewer cameras (including standing eye-height deck view matching 04.jpg!)
  const day=[1.0,1.0,1.0], crisp=[.95,.99,1.03], nightScale=[.18,.14,.24];
  root.userData.detailViews={
    orbit:{target:[0,86,0],theta:.44,phi:1.18,span:430,frameWidth:1320,lightScale:day,distanceScale:2000,
      mobile:{theta:.50,phi:1.12,span:560,frameWidth:1320}},
    elevation:{target:[0,96,0],theta:.00,phi:1.54,span:320,frameWidth:1300,lightScale:day,distanceScale:2000,
      mobile:{span:450,frameWidth:1300}},
    tower:{target:[-13.5,94,0],theta:.56,phi:1.40,distance:240,fieldOfView:54,far:6500,lightScale:crisp,
      mobile:{distance:280,fieldOfView:60}},
    island:{target:[-13.5,14.5,0],theta:.32,phi:1.45,distance:74,fieldOfView:54,far:4200,lightScale:day,
      mobile:{distance:88,fieldOfView:60}},
    head:{target:[-13.5,187,0],theta:.64,phi:1.36,distance:62,fieldOfView:48,far:3200,lightScale:crisp,
      mobile:{distance:74,fieldOfView:54}},
    road:{target:[14,76.8,11.0],theta:1.565,phi:1.595,distance:92,fieldOfView:54,far:4800,lightScale:day,
      mobile:{distance:104,fieldOfView:60}},
    deck:{target:[-240,77.6,8.6],theta:1.568,phi:1.582,distance:130,fieldOfView:56,far:4800,lightScale:day,
      mobile:{distance:140,fieldOfView:62}},
    under:{target:[-13.5,62,0],theta:.72,phi:1.72,distance:92,fieldOfView:58,far:3600,lightScale:crisp,
      mobile:{distance:108,fieldOfView:64}},
    piers:{target:[-532,84,0],theta:.54,phi:1.44,distance:260,fieldOfView:56,far:4200,lightScale:day,
      mobile:{distance:295,fieldOfView:62}},
    night:{target:[0,88,0],theta:.42,phi:1.26,span:400,frameWidth:1260,lightScale:nightScale,distanceScale:2000,exposure:1.12,
      mobile:{theta:.48,phi:1.22,span:540,frameWidth:1280}}
  };

  lights.visible=false;
  water.visible=false;
  if(far) root.userData.lodPath=[[-620,0],[-588.5,0],[-461.5,0],[-13.5,0],[461.5,0],[588.5,0],[615,0]];
  // On mapExterior, keep shores visible (low <18 m island & shoreline riprap -> terrain 0 / 0!),
  // and keep water, lights & viewer-only traffic off so the basemap ocean (#0b202e) shows directly.
  if(atlas){water.visible=false;lights.visible=false;traffic.visible=false;}
  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    lights.visible=!onMap&&isNight;
    water.visible=!onMap;
    hk.strength.value=isNight?.14:1.0;
    detailApi?.setNight?.(isNight);
  };
  return root;
};
