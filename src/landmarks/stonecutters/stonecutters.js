// Stonecutters Bridge (昂船洲大橋). Metres. +X runs ESE (129.52°) from Tsing Yi (-509 m)
// to Stonecutters Island (+509 m); +Z faces SW toward Victoria Harbour; +Y is sea level up.
window.buildStonecutters=(detail="studio")=>{
  const T=window.THREE,far=detail==="map",root=new T.Group();
  const hk=window.makeHKFinishes(root,detail);
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0),pi=Math.PI,tau=2*pi;
  const mix=T.MathUtils.lerp,clamp=T.MathUtils.clamp;

  const group=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const bridge=group("stonecutters_bridge");
  const towers=group("stonecutters_towers",bridge);
  const deck=group("stonecutters_deck",bridge);
  const cables=group("stonecutters_cables",bridge);
  const piers=group("stonecutters_piers",bridge);
  const shores=group("stonecutters_shores");
  const water=group("stonecutters_water");
  const lights=group("stonecutters_lights");
  const traffic=group("stonecutters_traffic");

  // Verified engineering dimensions (HyD factsheet, Arup/COWI, OSM pylon nodes 5998384558 & 5998384557).
  const spec=Object.freeze({
    westTower:-509.0, eastTower:509.0,
    westEnd:-798.0, eastEnd:798.0,
    steelBack:49.75,              // steel deck extends 49.75 m into each 289 m back span
    halfWidth:26.65,              // 53.3 m total twin-box deck width
    gapHalf:7.15,                 // 14.3 m clear central air gap
    deckDepth:3.90,               // 3.9 m aerodynamic box depth
    transitionY:175.0,            // concrete-to-stainless-steel transition (+175 mPD)
    steelTopY:293.0,              // top of composite stainless-steel tower (+293 mPD)
    lanternTopY:298.0,            // top of architectural glass lantern & finial (+298 mPD)
    backPierOffsets:[79.75,149.75,219.75], // 3 monolithic intermediate single-leg piers per side
    endPierOffset:289.0,          // twin-column portal interface pier at +/-798 m
    stayPairs:28,                 // 28 pairs/side/tower = 112 pairs = 224 stay cables
    westSeaWall:-470.5, eastSeaWall:474.0
  });

  // Smooth symmetric parabolic vertical crest profile:
  // Mid-span soffit = +73.5 m (road +77.4 m), tower soffit = +68.5 m (road +72.4 m), end road = +65.1 m.
  function deckY(x){return 77.4-5.0*(x/509.0)**2;}
  function towerRadius(y){
    if(y<=70.0) return mix(9.0,7.0,clamp(y/70.0,0,1));
    if(y<=175.0) return mix(7.0,5.5,(y-70.0)/105.0);
    return mix(5.5,3.5,clamp((y-175.0)/118.0,0,1));
  }
  function stayAnchorY(k){
    const u=k/(spec.stayPairs-1);
    return 178.5+(290.5-178.5)*(0.94*u+0.06*(u**0.72));
  }

  // Materials (procedural finishes upgrade in mapExterior & viewer via makeHKFinishes).
  // Concrete shaft is warm architectural grey with formwork lift seams; upper stainless shell is
  // gleaming bright shot-peened duplex steel (ref: Stonecutter Bridge Tower-2.jpg).
  const mat=(color,roughness=.8,opt={})=>new T.MeshStandardMaterial({color,roughness,...opt});
  const m={
    concrete:mat("#b9b8af",.90),
    concreteDark:mat("#93948d",.93),
    concretePier:mat("#b5b4ac",.90),
    stainless:mat("#dfe6ec",.28,{metalness:.50}),
    stainlessTrim:mat("#d2dce4",.26,{metalness:.56}),
    steelDeck:mat("#b5bfc6",.44,{metalness:.42}),
    steelSoffit:mat("#849099",.58,{metalness:.38}),
    steelCross:mat("#98a4ad",.50,{metalness:.42}),
    asphalt:mat("#44484b",.95),
    verge:mat("#888c89",.89),
    cable:mat("#e2e7eb",.44,{metalness:.24}),
    darkMetal:mat("#394147",.62,{metalness:.46}),
    rail:mat("#bcc5cb",.40,{metalness:.54}),
    lanternGlass:mat("#9ec4d8",.18,{metalness:.22,transparent:true,opacity:.72}),
    lanternCore:mat("#dcf0f8",.30,{emissive:"#b8e4ff",emissiveIntensity:.18}),
    beaconRed:mat("#d83c2f",.38,{emissive:"#ff2c20",emissiveIntensity:1.1}),
    slotBack:mat("#38434d",.70,{metalness:.34}),
    seawall:mat("#6f716d",.94),
    quay:mat("#787a76",.94)
  };
  hk.masonry(m.concrete,4.2,4.2,0);
  hk.masonry(m.concretePier,3.6,3.6,0);
  hk.satin(m.stainless,.48);
  hk.satin(m.stainlessTrim,.52);
  hk.satin(m.steelDeck,.28);
  hk.glass("lantern_glass",m.lanternGlass,.55,300,1.4);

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

  // ---- 1. Twin Separated Aerodynamic Box-Girder Decks (-798 m to +798 m) ----
  // Steel twin-box across 1,018 m main span + 49.75 m into each back span (|x| <= 558.75 m);
  // prestressed concrete twin-box along remaining back spans (558.75 < |x| <= 798.0 m).
  const steelLimit=spec.eastTower+spec.steelBack; // 558.75 m
  const profileBase=[
    [7.75,-.08],[25.55,-.08],[26.65,-1.22],[26.65,-1.38],[20.6,-3.90],[11.9,-3.90],[7.15,-1.26],[7.15,-1.10]
  ];
  const segments=[
    [spec.westEnd,-steelLimit,false],
    [-steelLimit,steelLimit,true],
    [steelLimit,spec.eastEnd,false]
  ];
  for(const [x0,x1,isSteel] of segments){
    const step=far?36:18,cuts=Math.max(2,Math.ceil((x1-x0)/step));
    const topMat=isSteel?m.steelDeck:m.concrete;
    const soffitMat=isSteel?m.steelSoffit:m.concreteDark;
    for(let c=0;c<cuts;c++){
      const xa=mix(x0,x1,c/cuts),xb=mix(x0,x1,(c+1)/cuts),ya=deckY(xa),yb=deckY(xb);
      for(const s of [-1,1]){
        // Asphalt carriageway surface sitting cleanly atop each box girder (|z| = 8.45..24.65 m)
        const a0=v(xa,ya+.02,s*8.45),a1=v(xb,yb+.02,s*8.45),a2=v(xb,yb+.02,s*24.65),a3=v(xa,ya+.02,s*24.65);
        face(deck,m.asphalt,[a0,a1,a2,a3],[[xa*.08,0],[xb*.08,0],[xb*.08,1],[xa*.08,1]],s>0);
        // Inner and outer concrete/steel verges
        for(const [zIn,zOut] of [[7.75,8.48],[24.62,25.55]]){
          face(deck,m.verge,[v(xa,ya+.01,s*zIn),v(xb,yb+.01,s*zIn),v(xb,yb+.01,s*zOut),v(xa,ya+.01,s*zOut)],null,s>0);
        }
        // Aerodynamic outer shell walls + bottom soffit (outward-facing winding)
        for(let i=1;i<profileBase.length;i++){
          const [za,da]=profileBase[i-1],[zb,db]=profileBase[i];
          const isBottom=i>=3&&i<=5;
          const paint=isBottom?soffitMat:topMat;
          face(deck,paint,[v(xa,ya+da,s*za),v(xb,yb+da,s*za),v(xb,yb+db,s*zb),v(xa,ya+db,s*zb)],null,s>0);
        }
        // Close the very last wrap edge back to top verge
        const [zL,dL]=profileBase.at(-1),[zF,dF]=profileBase[0];
        face(deck,topMat,[v(xa,ya+dL,s*zL),v(xb,yb+dL,s*zL),v(xb,yb+dF,s*zF),v(xa,ya+dF,s*zF)],null,s>0);
        // Simple continuous low-cost guardrails in distant map (detailed multi-rail added in close/)
        if(far){
          for(const rz of [7.88,25.38]) beam(deck,m.rail,v(xa,ya+.72,s*rz),v(xb,yb+.72,s*rz),.16,.28);
        }
      }
    }
  }
  // End diaphragm caps at x = +/-798 m so deck ends are closed cleanly
  for(const endX of [spec.westEnd,spec.eastEnd]){
    const y=deckY(endX),flip=endX<0;
    for(const s of [-1,1]){
      const pts=profileBase.map(([z,d])=>new T.Vector2(s*z,d));
      for(const tri of T.ShapeUtils.triangulateShape(pts,[])){
        const ps=tri.map(i=>v(endX,y+profileBase[i][1],s*profileBase[i][0]));
        const n=ps[1].clone().sub(ps[0]).cross(ps[2].clone().sub(ps[0]));
        face(deck,m.concreteDark,ps,null,flip?n.x>0:n.x<0);
      }
    }
  }

  // ---- 2. Transverse Cross-Girders Across the 14.3 m Central Air Gap ----
  // 56 main-span steel cross-girders every 18 m (-495..+495 m) -> Blender mesh in close, box in map!
  const mainCrossXs=[];
  for(let k=0;k<28;k++){
    const d=14.0+k*18.0; // matches the 28 main-span stay anchor stations from each tower
    mainCrossXs.push(spec.westTower+d); // -495 .. -9
    mainCrossXs.push(spec.eastTower-d); // +495 .. +9
  }
  mainCrossXs.sort((a,b)=>a-b);
  if(far){
    for(const x of mainCrossXs){
      box(deck,m.steelCross,x,deckY(x)-2.15,0,3.2,3.45,15.6);
    }
  }else{
    const crossGeo=window.makeStonecuttersCrossGirder(T);
    const crossInst=new T.InstancedMesh(crossGeo,m.steelCross,mainCrossXs.length);
    mainCrossXs.forEach((x,i)=>{
      stamp.position.set(x,deckY(x),0);
      stamp.rotation.set(0,0,0);
      stamp.scale.set(1,1,1);
      stamp.updateMatrix();
      crossInst.setMatrixAt(i,stamp.matrix);
    });
    crossInst.castShadow=true;crossInst.receiveShadow=true;
    deck.add(crossInst);
  }
  // Back-span concrete transverse cross-beams every 10 m matching back-span stays
  for(const side of [-1,1]){
    for(let k=0;k<spec.stayPairs;k++){
      const x=side*(spec.eastTower+16.0+k*10.0);
      if(Math.abs(x)>spec.eastEnd-2) continue;
      // Skip exact pier locations where hammerhead cross-beams already sit
      if(spec.backPierOffsets.some(off=>Math.abs(Math.abs(x)-(spec.eastTower+off))<4.5)) continue;
      const isSteel=Math.abs(x)<=steelLimit;
      box(deck,isSteel?m.steelCross:m.concretePier,x,deckY(x)-2.15,0,2.4,3.35,15.6);
    }
  }

  // ---- 3. Two Iconic 298 m Single-Leg Tapered Towers (Tsing Yi & Stonecutters Island) ----
  function addFarTower(x){
    // Lightweight stadium-to-circle procedural tower loft for distant map tier only
    const segs=16;
    function loft(paint,knots){
      const rings=knots.map(([y,rx,rz])=>{
        const arr=[];
        for(let i=0;i<segs;i++){
          const a=tau*i/segs;
          arr.push(v(x+rx*Math.cos(a),y,rz*Math.sin(a)));
        }
        return arr;
      });
      for(let k=0;k<rings.length-1;k++){
        const a=rings[k],b=rings[k+1];
        for(let i=0;i<segs;i++){
          const j=(i+1)%segs;
          face(towers,paint,[a[i],b[i],b[j],a[j]]);
        }
      }
      const top=rings.at(-1);
      for(let i=1;i<segs-1;i++) face(towers,paint,[top[0],top[i+1],top[i]]);
    }
    // Lower concrete monopole (0..175 m): oval 18x24 m base -> 14 m circle at deck -> 11 m at +175 m
    loft(m.concrete,[[0,9.4,12.4],[4,9.0,12.0],[35,7.9,9.6],[70,7.0,7.0],[122,6.25,6.25],[175,5.5,5.5]]);
    // Upper brushed duplex stainless steel (175..293 m): 11 m -> 7 m
    loft(m.stainless,[[175,5.5,5.5],[234,4.5,4.5],[293,3.5,3.5]]);
    // Top stainless cap ring at 297.2..297.8 m
    loft(m.stainlessTrim,[[297.1,3.52,3.52],[297.8,3.45,3.45]]);
    // Luminous glass lantern drum (293..297.2 m)
    const gDrum=new T.CylinderGeometry(3.38,3.42,4.1,12);
    inst(towers,m.lanternGlass,gDrum,v(x,295.15,0),v(1,1,1));
    // Red aviation beacon tip at +298 m
    box(towers,m.beaconRed,x,297.92,0,.55,.22,.55);
  }

  if(far){
    addFarTower(spec.westTower);
    addFarTower(spec.eastTower);
  }else{
    // Mount Blender sculpted lower concrete monopole, stainless upper tower & 16-mullion lantern crown
    // identically in mapExterior and viewer (2 instances each).
    const lowerGeo=window.makeStonecuttersTowerLower(T);
    const upperGeo=window.makeStonecuttersTowerUpper(T);
    const lanternGeo=window.makeStonecuttersLanternFrame(T);
    const glassDrumGeo=new T.CylinderGeometry(3.26,3.30,3.85,28);
    const coreDrumGeo=new T.CylinderGeometry(2.85,2.90,3.60,24);

    for(const tx of [spec.westTower,spec.eastTower]){
      const tg=group(tx<0?"stonecutters_west_tower":"stonecutters_east_tower",towers);
      const low=addMesh(tg,m.concrete,lowerGeo);low.position.set(tx,0,0);
      const upp=addMesh(tg,m.stainless,upperGeo);upp.position.set(tx,0,0);
      const lan=addMesh(tg,m.stainlessTrim,lanternGeo);lan.position.set(tx,0,0);
      // Recessed glazed lantern cylinder + inner frosted lighting diffuser drum
      const glassMesh=addMesh(tg,m.lanternGlass,glassDrumGeo,false);
      glassMesh.position.set(tx,295.30,0);
      const coreMesh=addMesh(tg,m.lanternCore,coreDrumGeo,false);
      coreMesh.position.set(tx,295.30,0);
      coreMesh.name="lantern_core";
      // Subtle dark-backed vertical recess plates inside +/-X upper tower slots (daytime shadow depth)
      for(const sx of [-1,1]){
        const slotA=v(tx+sx*(5.5-.84),175.6,0),slotB=v(tx+sx*(3.5-.62),292.4,0);
        beam(tg,m.slotBack,slotA,slotB,.10,.62);
      }
      // Aviation warning red beacon right atop central finial at y = 298.0 m
      box(tg,m.beaconRed,tx,297.96,0,.36,.18,.36);
    }
  }

  // ---- 4. 224 Crisp Stay Cables (28 pairs/side/tower, twin outer planes) ----
  const stayRecords=[];
  for(const tx of [spec.westTower,spec.eastTower]){
    for(const dir of [-1,1]){
      const isMain=(tx<0&&dir>0)||(tx>0&&dir<0);
      for(let k=0;k<spec.stayPairs;k++){
        const ay=stayAnchorY(k);
        const r=towerRadius(ay);
        const sw=0.48-0.14*((ay-175.0)/118.0);
        const zTower=sw+0.44;
        const xTowerOff=Math.sqrt(Math.max(1,r*r-zTower*zTower))+0.18;
        const deckDist=isMain?(14.0+k*18.0):(16.0+k*10.0);
        const dx=tx+dir*deckDist;
        const dy=deckY(dx)-0.25;
        const rad=far?0.19:(0.105+0.045*(k/(spec.stayPairs-1)));
        for(const s of [-1,1]){
          const p0=v(tx+dir*xTowerOff,ay-0.22,s*zTower);
          const p1=v(dx,dy,s*25.85);
          beam(cables,m.cable,p0,p1,rad,rad,cableGeo);
          if(!far) stayRecords.push({p0,p1,dx,dy,s,dir,tx,isMain,k});
        }
      }
    }
  }

  // ---- 5. Back-Span Single-Leg Monolithic Piers (6) & Twin-Column End Portal Piers (2) ----
  const pierHeads=[];
  for(const side of [-1,1]){
    // 3 intermediate monolithic single-leg piers per side
    for(const off of spec.backPierOffsets){
      const px=side*(spec.eastTower+off);
      const soffit=deckY(px)-spec.deckDepth;
      pierHeads.push({px,soffit});
      const shaftTop=far?(soffit-3.2):(soffit-11.8);
      // Tapered chamfered monolithic concrete column shaft (y = 0 to shaftTop)
      const knots=[[0,3.25,4.65],[2.4,3.10,4.45],[shaftTop*.5,2.92,4.12],[shaftTop,2.75,3.80]];
      const ringOf=([y,hx,hz])=>{
        const c=.72;
        return [
          v(px+hx-c,y,-hz),v(px+hx,y,-hz+c),v(px+hx,y,hz-c),v(px+hx-c,y,hz),
          v(px-hx+c,y,hz),v(px-hx,y,hz-c),v(px-hx,y,-hz+c),v(px-hx+c,y,-hz)
        ];
      };
      for(let k=0;k<knots.length-1;k++){
        const a=ringOf(knots[k]),b=ringOf(knots[k+1]);
        for(let i=0;i<8;i++){
          const j=(i+1)%8;
          face(piers,m.concretePier,[a[i],b[i],b[j],a[j]]);
        }
      }
      // Concrete foundation plinth collar at ground level
      box(piers,m.concreteDark,px,1.0,0,7.8,2.0,10.6);
      if(far){
        // Lightweight cantilevered hammerhead cap in distant map
        box(piers,m.concretePier,px,soffit-1.8,0,5.6,3.6,44.0);
      }
    }

    // Twin-column portal interface end pier at x = +/-798.0 m
    const ex=side*spec.eastEnd,eSoffit=deckY(ex)-spec.deckDepth;
    for(const s of [-1,1]){
      const pz=s*16.8;
      box(piers,m.concreteDark,ex,1.0,pz,6.6,2.0,7.4);
      // Tapered rectangular concrete portal leg
      const colKnots=[[1.8,2.45,2.85],[eSoffit*.55,2.20,2.55],[eSoffit-3.4,2.00,2.35]];
      const colRing=([y,hx,hz])=>[
        v(ex+hx,y,pz-hz),v(ex+hx,y,pz+hz),v(ex-hx,y,pz+hz),v(ex-hx,y,pz-hz)
      ];
      for(let k=0;k<colKnots.length-1;k++){
        const a=colRing(colKnots[k]),b=colRing(colKnots[k+1]);
        for(let i=0;i<4;i++){const j=(i+1)%4;face(piers,m.concretePier,[a[i],b[i],b[j],a[j]]);}
      }
      // Bearing pedestal block
      box(piers,m.concreteDark,ex,eSoffit-.35,pz,4.8,.70,6.2);
    }
    // Portal tie cross-beam connecting the two legs under the deck
    box(piers,m.concretePier,ex,eSoffit-2.2,0,4.6,3.4,42.6);
    if(!far) box(piers,m.concreteDark,ex,eSoffit-19.5,0,3.4,2.6,32.0);
  }

  // Mount Blender sculpted monolithic hammerhead pier caps (6 instances identically in mapExterior & viewer)
  if(!far){
    const pierGeo=window.makeStonecuttersBackPier(T);
    const pierInst=new T.InstancedMesh(pierGeo,m.concretePier,pierHeads.length);
    pierHeads.forEach(({px,soffit},i)=>{
      stamp.position.set(px,soffit,0);
      stamp.rotation.set(0,0,0);
      stamp.scale.set(1,1,1);
      stamp.updateMatrix();
      pierInst.setMatrixAt(i,stamp.matrix);
    });
    pierInst.castShadow=true;pierInst.receiveShadow=true;
    piers.add(pierInst);
  }

  // ---- 6. Close-up Details, Shores, Water & Night Lighting (loaded from close/ only when !far) ----
  let detailApi=null;
  if(!far){
    detailApi=window.buildStonecuttersDetails({
      T,root,hk,spec,deckY,towerRadius,stayAnchorY,stayRecords,
      bridge,towers,deck,cables,piers,shores,water,lights,traffic,
      m,mat,v,up,pi,tau,mix,clamp,cube,cylGeo,box,beam,face,inst,addMesh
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

  // Lighting presets & curated single-model viewer cameras (all lightScale are 3-element [r,g,b] arrays!)
  const day=[1.0,1.0,1.0], crisp=[.94,.99,1.04], nightScale=[.20,.13,.26];
  root.userData.detailViews={
    orbit:{target:[0,104,0],theta:.46,phi:1.18,span:540,frameWidth:1760,lightScale:day,distanceScale:2400,
      mobile:{theta:.52,phi:1.12,span:700,frameWidth:1720}},
    elevation:{target:[0,118,0],theta:.00,phi:1.54,span:410,frameWidth:1740,lightScale:day,distanceScale:2400,
      mobile:{span:560,frameWidth:1740}},
    tower:{target:[-509,156,0],theta:.82,phi:1.43,distance:355,fieldOfView:55,far:4400,lightScale:crisp,
      mobile:{distance:410,fieldOfView:62}},
    lantern:{target:[-509,286,0],theta:.72,phi:1.34,distance:52,fieldOfView:48,far:2600,lightScale:crisp,
      mobile:{distance:62,fieldOfView:54}},
    road:{target:[-509,144,13.5],theta:1.54,phi:1.855,distance:218,fieldOfView:58,far:3400,lightScale:day,
      mobile:{distance:235,fieldOfView:64}},
    under:{target:[-320,86,0],theta:1.57,phi:2.08,distance:132,fieldOfView:64,far:3400,lightScale:crisp,
      mobile:{distance:148,fieldOfView:68}},
    piers:{target:[655,46,0],theta:.52,phi:1.36,distance:265,fieldOfView:54,far:3200,lightScale:day,
      mobile:{distance:305,fieldOfView:60}},
    night:{target:[0,106,0],theta:.48,phi:1.26,span:500,frameWidth:1660,lightScale:nightScale,distanceScale:2400,exposure:1.14,
      mobile:{theta:.54,phi:1.22,span:660,frameWidth:1680}}
  };

  lights.visible=false;
  water.visible=false;
  if(far) root.userData.lodPath=[[-798,0],[-509,0],[0,0],[509,0],[798,0]];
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
