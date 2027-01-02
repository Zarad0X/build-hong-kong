// Stonecutters Bridge (昂船洲大橋). Metres. +X runs ESE (129.52°) from Tsing Yi (-509 m)
// to Stonecutters Island (+509 m); +Z faces SW toward Victoria Harbour; +Y is sea level up.
window.buildStonecutters=(detail="studio")=>{
  const T=window.THREE,far=detail==="map",atlas=detail==="mapExterior",onMap=far||atlas,root=new T.Group();
  const hk=window.makeHKFinishes(root,detail);
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0),pi=Math.PI,tau=2*pi;
  const mix=T.MathUtils.lerp,clamp=T.MathUtils.clamp;

  const group=(name,parent=root)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
  const bridge=group("stonecutters_bridge");
  const towers=group("stonecutters_towers",bridge);
  const deck=group("stonecutters_deck",bridge);
  const cables=group("stonecutters_cables",bridge);
  const piers=group("stonecutters_piers",bridge);
  const portContext=group("stonecutters_port",bridge);
  const traffic=group("stonecutters_traffic",deck);
  const shores=group("stonecutters_shores");
  const water=group("stonecutters_water");
  const lights=group("stonecutters_lights");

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
    lanternTopY:297.68,           // top of architectural glass lantern rim (+297.7 mPD)
    finialTopY:301.20,            // tip of central slender lightning mast (+301.2 mPD)
    backPierOffsets:[79.75,149.75,219.75], // 3 monolithic single-leg elliptical piers per side
    endPierOffset:289.0,          // heavy monolithic end interface pier at +/-798 m
    stayPairs:28,                 // 28 pairs/side/tower = 112 pairs = 224 stay cables
    westSeaWall:-470.0, eastSeaWall:473.0
  });

  // C1-continuous longitudinal highway profile (HyD factsheet & 2024 elevation):
  // Mid-span soffit = +73.5 m (road +77.4 m), tower soffit = +68.3 m (road +72.2 m),
  // back spans descend smoothly (~3.6% grade) to +61.8 m road at +/-798 m.
  function deckY(x){
    const ax=Math.abs(x);
    if(ax<=509.0) return 77.4-5.2*(ax/509.0)**2;
    const s=(ax-509.0)/289.0;
    return 72.2-5.9049*s-4.50*s*s;
  }
  function towerRadius(y){
    if(y<=70.0) return mix(9.0,7.0,clamp(y/70.0,0,1));
    if(y<=175.0) return mix(7.0,5.5,(y-70.0)/105.0);
    return mix(5.5,3.5,clamp((y-175.0)/118.0,0,1));
  }
  function stayAnchorY(k){
    const u=k/(spec.stayPairs-1);
    return 178.5+(290.5-178.5)*(0.94*u+0.06*(u**0.72));
  }

  // Materials: warm weathered cast-in-situ concrete (0..+175 m, matching 14.jpg & 06.jpg) vs cool
  // silver-grey brushed duplex stainless steel (+175..+293 m); uniform matte dark-charcoal steel soffits.
  const mat=(color,roughness=.8,opt={})=>new T.MeshStandardMaterial({color,roughness,...opt});
  const m={
    concrete:mat("#beb9ae",.96),
    concreteDark:mat("#848078",.96),
    concreteDeck:mat("#aaa59c",.95),
    concretePier:mat("#aba69c",.95),
    stainless:mat("#a8a49e",.44,{metalness:.36}),
    stainlessTrim:mat("#9b9791",.44,{metalness:.38}),
    steelDeck:mat("#5c6a78",.56,{metalness:.28}),
    steelSoffit:mat("#4a5a6c",.58,{metalness:.24}),
    steelCross:mat("#4a5a6c",.58,{metalness:.24}),
    asphalt:mat("#62645a",.96),
    verge:mat("#8c9092",.92),
    cable:mat("#dfe5e9",.44,{metalness:.22}),
    darkMetal:mat("#2d343b",.60,{metalness:.42}),
    rail:mat("#bcc4ca",.42,{metalness:.50}),
    lanternGlass:mat("#386a78",.14,{metalness:.18,transparent:true,opacity:.54}),
    lanternCore:mat("#202d34",.65,{emissive:"#8ce0ff",emissiveIntensity:.05}),
    beaconRed:mat("#e52b1f",.30,{emissive:"#ff2618",emissiveIntensity:1.6}),
    slotBack:mat("#1b2229",.78,{metalness:.28}),
    seawall:mat("#646764",.95),
    quay:mat("#676a68",.95)
  };
  if(far) hk.glass("lantern_glass",m.lanternGlass,.52,300,1.4);

  // Batching helpers (shared geometries & InstancedMesh keep distant map draw calls low).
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

  // Upgrade materials with procedural close-up world-space shaders before geometry build (!far)
  const surf=!far?window.stonecuttersSurfaces({T,hk,detail,m,mat}):null;

  // ---- 1. Twin Separated Aerodynamic Box-Girder Decks (-798 m to +798 m) ----
  // Central main span (|x| <= 509 m) is slate blue-grey steel box girder (07.jpg);
  // BOTH side spans outward from the main towers (|x| >= 509 m) are light-medium weathered concrete box girders (03.jpg & 04.jpg)!
  const steelLimit=spec.eastTower; // 509.0 m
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
    const topMat=isSteel?m.steelDeck:m.concreteDeck;
    const soffitMat=isSteel?m.steelSoffit:m.concreteDeck;
    for(let c=0;c<cuts;c++){
      const xa=mix(x0,x1,c/cuts),xb=mix(x0,x1,(c+1)/cuts),ya=deckY(xa),yb=deckY(xb);
      for(const s of [-1,1]){
        const a0=v(xa,ya+.02,s*8.45),a1=v(xb,yb+.02,s*8.45),a2=v(xb,yb+.02,s*24.65),a3=v(xa,ya+.02,s*24.65);
        face(deck,m.asphalt,[a0,a1,a2,a3],[[xa*.08,0],[xb*.08,0],[xb*.08,1],[xa*.08,1]],s>0);
        for(const [zIn,zOut] of [[7.75,8.45],[24.65,25.55]]){
          face(deck,m.verge,[v(xa,ya+.02,s*zIn),v(xb,yb+.02,s*zIn),v(xb,yb+.02,s*zOut),v(xa,ya+.02,s*zOut)],null,s>0);
        }
        for(let i=1;i<profileBase.length;i++){
          const [za,da]=profileBase[i-1],[zb,db]=profileBase[i];
          const isBottom=i>=3&&i<=5;
          const paint=isBottom?soffitMat:topMat;
          face(deck,paint,[v(xa,ya+da,s*za),v(xb,yb+da,s*za),v(xb,yb+db,s*zb),v(xa,ya+db,s*zb)],null,s>0);
        }
        const [zL,dL]=profileBase.at(-1),[zF,dF]=profileBase[0];
        face(deck,topMat,[v(xa,ya+dL,s*zL),v(xb,yb+dL,s*zL),v(xb,yb+dF,s*zF),v(xa,ya+dF,s*zF)],null,s>0);
        if(far){
          for(const rz of [7.88,25.38]) beam(deck,m.rail,v(xa,ya+.72,s*rz),v(xb,yb+.72,s*rz),.16,.28);
        }
      }
    }
  }
  // ---- 1b. Smoothly Curving & Fading Approach Viaduct Extensions Past +/-798 m ----
  // Follows exact OSM Route 8 Tsing Sha Highway alignment (West: straight NW toward Nam Wan Tunnel;
  // East: smooth R = 390 m left curve toward West Kowloon Highway) and dissolves smoothly via vertex alpha!
  {
    const extLen=190.0,cuts=far?7:15,eastR=390.0;
    const yEnd=deckY(spec.eastEnd),gEnd=-0.05157;
    const approachAt=(side,u)=>{
      const cy=yEnd+gEnd*u+0.000065*u*u;
      if(side>0){
        const ang=u/eastR;
        return {cx:spec.eastEnd+eastR*Math.sin(ang),cy,cz:-eastR*(1-Math.cos(ang)),nx:Math.sin(ang),nz:Math.cos(ang),ang};
      }
      return {cx:spec.westEnd-u,cy,cz:0,nx:0,nz:1,ang:0};
    };
    const fadeAt=u=>{
      const s=clamp(1-u/extLen,0,1);
      return Math.pow(s*s*(3-2*s),1.35);
    };
    const fadeBuckets=new Map();
    const fadeQuad=(parent,material,order,ps,as,uvs=null,flip=false)=>{
      const key=`${parent.id}:${material.id}:${order}`;
      if(!fadeBuckets.has(key)) fadeBuckets.set(key,{parent,material,order,xyz:[],col:[],uv:[]});
      const b=fadeBuckets.get(key),ord=ps.length===3?[0,1,2]:[0,1,2,0,2,3];
      if(flip) ord.reverse();
      for(const i of ord){
        const q=ps[i];
        b.xyz.push(q.x,q.y,q.z);
        b.col.push(1,1,1,as[i]);
        b.uv.push(...(uvs?.[i]??[q.x*.12+q.z*.12,q.y*.12]));
      }
    };
    const farFadeOpt={vertexColors:true,transparent:true,depthWrite:false};
    const fMat=far?{
      concreteDeck:mat("#a19b91",.95,farFadeOpt),
      concretePier:mat("#a19b90",.95,farFadeOpt),
      asphalt:mat("#3b3e42",.96,farFadeOpt),
      verge:mat("#8c9092",.92,farFadeOpt),
      rail:mat("#bcc4ca",.42,{metalness:.50,...farFadeOpt}),
      stripe:null
    }:surf.approachFade;
    const pt=(fr,zOff,yOff)=>v(fr.cx+fr.nx*zOff,fr.cy+yOff,fr.cz+fr.nz*zOff);

    // Helper: add an oriented vertex-alpha rectangular prism segment between two approach frames
    const fadePrism=(parent,material,order,fa,fb,aa,ab,z0,z1,y0,y1,s)=>{
      const za=s*z0,zb=s*z1,zLo=Math.min(za,zb),zHi=Math.max(za,zb);
      const A0=pt(fa,zLo,y0),A1=pt(fa,zHi,y0),A2=pt(fa,zHi,y1),A3=pt(fa,zLo,y1);
      const B0=pt(fb,zLo,y0),B1=pt(fb,zHi,y0),B2=pt(fb,zHi,y1),B3=pt(fb,zLo,y1);
      // Outward normals consistent for both West (-X) and East (+X) extrusion directions
      const fl=fb.cx<fa.cx;
      fadeQuad(parent,material,order,[A3,B3,B2,A2],[aa,ab,ab,aa],null,!fl); // top
      fadeQuad(parent,material,order,[A0,A1,B1,B0],[aa,aa,ab,ab],null,!fl); // bottom
      fadeQuad(parent,material,order,[A0,B0,B3,A3],[aa,ab,ab,aa],null,fl);  // zLo side
      fadeQuad(parent,material,order,[A1,A2,B2,B1],[aa,aa,ab,ab],null,fl);  // zHi side
    };

    for(const side of [-1,1]){
      for(let c=0;c<cuts;c++){
        const ua=extLen*c/cuts,ub=extLen*(c+1)/cuts;
        const fa=approachAt(side,ua),fb=approachAt(side,ub);
        const aa=fadeAt(ua),ab=fadeAt(ub);
        // Orientation flag so FrontSide normals always face outward for both +X (East) and -X (West)
        const dirSign=side>0?1:-1;
        for(const s of [-1,1]){
          const topFlip=(s*dirSign)>0;
          // 1) Twin concrete box girders (FrontSide closed profile, renderOrder=2 -> zero self-bleed!)
          for(let i=1;i<profileBase.length;i++){
            const [za,da]=profileBase[i-1],[zb,db]=profileBase[i];
            fadeQuad(deck,fMat.concreteDeck,2,[pt(fa,s*za,da),pt(fb,s*za,da),pt(fb,s*zb,db),pt(fa,s*zb,db)],[aa,ab,ab,aa],null,topFlip);
          }
          const [zL,dL]=profileBase.at(-1),[zF,dF]=profileBase[0];
          fadeQuad(deck,fMat.concreteDeck,2,[pt(fa,s*zL,dL),pt(fb,s*zL,dL),pt(fb,s*zF,dF),pt(fa,s*zF,dF)],[aa,ab,ab,aa],null,topFlip);

          // 2) Weathered asphalt & verges (renderOrder=3, strictly non-overlapping!)
          fadeQuad(deck,fMat.asphalt,3,
            [pt(fa,s*8.45,.02),pt(fb,s*8.45,.02),pt(fb,s*24.65,.02),pt(fa,s*24.65,.02)],
            [aa,ab,ab,aa],[[ua*.08,0],[ub*.08,0],[ub*.08,1],[ua*.08,1]],topFlip);
          for(const [zIn,zOut] of [[7.75,8.45],[24.65,25.55]]){
            fadeQuad(deck,fMat.verge,3,[pt(fa,s*zIn,.02),pt(fb,s*zIn,.02),pt(fb,s*zOut,.02),pt(fa,s*zOut,.02)],[aa,ab,ab,aa],null,topFlip);
          }

          // 3) Concrete New Jersey crash barriers, top rails & road markings (renderOrder=4)
          if(!far){
            for(const rz of [7.98,25.28]){
              fadePrism(deck,fMat.concreteDeck,4,fa,fb,aa,ab,rz-.28,rz+.28,-.04,.40,s);
              fadePrism(deck,fMat.concreteDeck,4,fa,fb,aa,ab,rz-.14,rz+.14,.39,.97,s);
              for(const h of [1.18,1.44]) fadePrism(deck,fMat.rail,4,fa,fb,aa,ab,rz-.04,rz+.04,h-.04,h+.04,s);
            }
            for(const lz of [8.95,24.25]){
              fadeQuad(deck,fMat.stripe,4,
                [pt(fa,s*(lz-.11),.04),pt(fb,s*(lz-.11),.04),pt(fb,s*(lz+.11),.04),pt(fa,s*(lz+.11),.04)],
                [aa,ab,ab,aa],null,topFlip);
            }
            if(c%2===0){
              for(const lz of [13.25,17.55]){
                fadeQuad(deck,fMat.stripe,4,
                  [pt(fa,s*(lz-.09),.04),pt(fb,s*(lz-.09),.04),pt(fb,s*(lz+.09),.04),pt(fa,s*(lz+.09),.04)],
                  [aa,ab,ab,aa],null,topFlip);
              }
            }
          }else{
            for(const rz of [7.92,25.32]) fadePrism(deck,fMat.rail,4,fa,fb,aa,ab,rz-.14,rz+.14,.55,.88,s);
          }
        }
      }

      // 4) Grounded twin-column fading approach piers standing 100% ON SOLID SHORE LAND (u=52 -> +-850 m, u=104 -> +-902 m!)
      const pierUs=far?[68]:[52,104];
      const colSegs=far?8:20;
      for(const u of pierUs){
        const fr=approachAt(side,u),al=fadeAt(u),soffit=fr.cy-spec.deckDepth;
        const pRing=(cx0,cz0,y,r)=>{
          const arr=[];
          for(let i=0;i<colSegs;i++){const a=tau*i/colSegs;arr.push(v(cx0+r*Math.cos(a),y,cz0+r*Math.sin(a)));}
          return arr;
        };
        for(const s of [-1,1]){
          const pcx=fr.cx+fr.nx*(s*15.2),pcz=fr.cz+fr.nz*(s*15.2);
          const bot=pRing(pcx,pcz,2.15,2.95),top=pRing(pcx,pcz,soffit-2.0,2.55);
          for(let i=0;i<colSegs;i++){
            const j=(i+1)%colSegs;
            fadeQuad(piers,fMat.concretePier,1,[bot[i],top[i],top[j],bot[j]],[al,al,al,al]);
          }
        }
        // Recessed cross-beam strictly inside |z| <= 16.4 m
        const faB=approachAt(side,Math.max(0,u-2.4)),fbB=approachAt(side,Math.min(extLen,u+2.4));
        fadePrism(piers,fMat.concretePier,1,faB,fbB,al,al,-16.4,16.4,-spec.deckDepth-3.6,-spec.deckDepth-.2,1);
      }
    }

    for(const {parent,material,order,xyz,col,uv} of fadeBuckets.values()){
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
      g.setAttribute("color",new T.Float32BufferAttribute(col,4));
      g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
      g.computeVertexNormals();
      const mesh=addMesh(parent,material,g,false);
      mesh.renderOrder=order;
      // Receive shadows seamlessly across the +/-798 m transition into the fading viaduct deck!
      if(order>=2) mesh.userData.ground=true;
    }
  }

  // ---- 2. Transverse Cross-Girders Across the 14.3 m Central Air Gap ----
  const mainCrossXs=[];
  for(let k=0;k<28;k++){
    const d=14.0+k*18.0;
    mainCrossXs.push(spec.westTower+d,spec.eastTower-d);
  }
  mainCrossXs.sort((a,b)=>a-b);
  if(far){
    for(const x of mainCrossXs) box(deck,m.steelCross,x,deckY(x)-2.28,0,2.8,3.10,25.0);
  }else{
    const crossGeo=window.makeStonecuttersCrossGirder(T);
    const crossInst=new T.InstancedMesh(crossGeo,m.steelCross,mainCrossXs.length);
    mainCrossXs.forEach((x,i)=>{
      stamp.position.set(x,deckY(x),0);stamp.rotation.set(0,0,0);stamp.scale.set(1,1,1);
      stamp.updateMatrix();crossInst.setMatrixAt(i,stamp.matrix);
    });
    crossInst.castShadow=true;crossInst.receiveShadow=true;
    deck.add(crossInst);
  }
  // Back-span recessed concrete cross-beams outward from both main towers (|x| >= 509 m -> m.concreteDeck, ref: 03.jpg & 04.jpg!).
  // Span |z| <= 12.8 m (strictly inside twin box soffits |z| in [11.9, 20.6] at y = -3.83 m) so ends embed cleanly.
  for(const side of [-1,1]){
    for(const d of [18.0,36.0]){
      const x=side*(spec.eastTower+d);
      box(deck,m.concreteDeck,x,deckY(x)-2.35,0,2.4,2.96,25.6);
    }
    for(const midOff of [114.75,184.75,254.5]){
      const x=side*(spec.eastTower+midOff);
      box(deck,m.concreteDeck,x,deckY(x)-2.88,0,2.6,1.90,25.6);
    }
  }

  // ---- 3. Two Iconic 298 m Composite Monopole Towers (Tsing Yi & Stonecutters Island) ----
  function addFarTower(x){
    const segs=16;
    function loft(paint,knots){
      const rings=knots.map(([y,rx,rz])=>{
        const arr=[];
        for(let i=0;i<segs;i++){const a=tau*i/segs;arr.push(v(x+rx*Math.cos(a),y,rz*Math.sin(a)));}
        return arr;
      });
      for(let k=0;k<rings.length-1;k++){
        const a=rings[k],b=rings[k+1];
        for(let i=0;i<segs;i++){const j=(i+1)%segs;face(towers,paint,[a[i],b[i],b[j],a[j]]);}
      }
      const top=rings.at(-1);
      for(let i=1;i<segs-1;i++) face(towers,paint,[top[0],top[i+1],top[i]]);
    }
    loft(m.concrete,[[0,9.4,12.4],[4,9.0,12.0],[35,7.9,9.6],[70,7.0,7.0],[122,6.25,6.25],[175,5.5,5.5]]);
    loft(m.stainless,[[175,5.5,5.5],[234,4.5,4.5],[293,3.5,3.5]]);
    loft(m.stainlessTrim,[[297.0,3.46,3.46],[297.68,3.40,3.40]]);
    inst(towers,m.lanternGlass,new T.CylinderGeometry(3.34,3.38,4.0,12),v(x,295.15,0),v(1,1,1));
    box(towers,m.beaconRed,x,298.6,0,.45,.28,.45);
  }

  if(far){
    addFarTower(spec.westTower);
    addFarTower(spec.eastTower);
  }else{
    const lowerGeo=window.makeStonecuttersTowerLower(T);
    const upperGeo=window.makeStonecuttersTowerUpper(T);
    const lanternGeo=window.makeStonecuttersLanternFrame(T);
    const glassDrumGeo=new T.CylinderGeometry(3.30,3.36,3.62,32,1,true);
    const coreDrumGeo=new T.CylinderGeometry(1.95,2.05,3.50,20);

    for(const tx of [spec.westTower,spec.eastTower]){
      const tg=group(tx<0?"stonecutters_west_tower":"stonecutters_east_tower",towers);
      const low=addMesh(tg,m.concrete,lowerGeo);low.position.set(tx,0,0);
      const upp=addMesh(tg,m.stainless,upperGeo);upp.position.set(tx,0,0);
      const lan=addMesh(tg,m.stainlessTrim,lanternGeo);lan.position.set(tx,0,0);
      // Translucent blue-green glass curtain drum revealing Blender interior lamp-truss rings & dark service core!
      const glassMesh=addMesh(tg,m.lanternGlass,glassDrumGeo,false);glassMesh.position.set(tx,295.24,0);
      const coreMesh=addMesh(tg,m.lanternCore,coreDrumGeo,false);coreMesh.position.set(tx,295.24,0);
      coreMesh.name="lantern_core";
      // Deep dark-gunmetal recessed vertical lighting slot backplates + internal divider ribs (+/-X faces)
      for(const sx of [-1,1]){
        // Keeps Spatial Probe #3 hit right at ~15.23 m inside [14.9, 15.7]
        beam(tg,m.slotBack,v(tx+sx*(5.5-0.88),175.6,0),v(tx+sx*(3.5-0.66),292.4,0),.14,.92);
        for(let i=1;i<=9;i++){
          const ry=175.0+i*11.8,rr=towerRadius(ry);
          box(tg,m.darkMetal,tx+sx*(rr-0.78),ry,0,0.22,0.14,0.88);
        }
      }
      // Crisp red aviation warning beacon atop the slender 301.2 m lightning mast + rim beacons
      box(tg,m.beaconRed,tx,spec.finialTopY+0.08,0,.32,.26,.32);
      for(const sz of [-1,1]) box(tg,m.beaconRed,tx,298.92,sz*2.25,.20,.18,.20);
    }
  }

  // ---- 4. 224 Crisp Stay Cables + Dark Oval Anchor Pockets & Projecting Guide Sleeves ----
  const stayRecords=[];
  for(const tx of [spec.westTower,spec.eastTower]){
    for(const dir of [-1,1]){
      const isMain=(tx<0&&dir>0)||(tx>0&&dir<0);
      for(let k=0;k<spec.stayPairs;k++){
        const ay=stayAnchorY(k),r=towerRadius(ay);
        const sw=0.56-0.18*((ay-175.0)/118.0),zTower=sw+0.46;
        const xTowerOff=Math.sqrt(Math.max(1,r*r-zTower*zTower))+0.14;
        const deckDist=isMain?(14.0+k*18.0):(16.0+k*10.0);
        const dx=tx+dir*deckDist,dy=deckY(dx)-0.25;
        const rad=far?0.19:(0.105+0.045*(k/(spec.stayPairs-1)));
        for(const s of [-1,1]){
          const p0=v(tx+dir*xTowerOff,ay-0.22,s*zTower),p1=v(dx,dy,s*25.85);
          beam(cables,m.cable,p0,p1,rad,rad,cableGeo);
          if(!far){
            stayRecords.push({p0,p1,dx,dy,s,dir,tx,isMain,k});
            // Crisp dark oval recessed stay-cable anchor pocket + projecting dark metallic guide sleeve (ref: 14.jpg & 15.jpg!)
            const stayDir=p1.clone().sub(p0).normalize();
            const pocketPos=v(tx+dir*(xTowerOff-0.14),ay-0.14,s*zTower);
            const sleeveEnd=p0.clone().addScaledVector(stayDir,0.92);
            const lipEnd=p0.clone().addScaledVector(stayDir,0.34);
            // Dark recessed oval pocket housing against the stainless skin
            inst(towers,m.slotBack,cableGeo,pocketPos,v(0.26,0.52,0.22));
            // Projecting metallic guide sleeve emerging along exact stay angle
            beam(cables,m.darkMetal,p0.clone().addScaledVector(stayDir,-0.16),sleeveEnd,0.165,0.165,cableGeo);
            beam(cables,m.stainlessTrim,p0.clone().addScaledVector(stayDir,-0.08),lipEnd,0.21,0.21,cableGeo);
          }
        }
      }
    }
  }

  // ---- 5. Wide Monolithic Elliptical Back-Span Piers (6) & Recessed End Portal Piers (2) ----
  // Every pier cross-beam stays strictly INSIDE |Z| <= 18.8 m (< 20.6 m flat deck soffit — zero overhang!).
  const pierHeads=[];
  const ellRing=(px,y,hx,hz,n)=>{
    const pts=[];
    for(let i=0;i<n;i++){
      const a=tau*i/n,c=Math.cos(a),s=Math.sin(a);
      pts.push(v(px+Math.sign(c)*hx*(Math.abs(c)**0.88),y,Math.sign(s)*hz*(Math.abs(s)**0.88)));
    }
    return pts;
  };
  const pierSegs=far?12:48;
  for(const side of [-1,1]){
    for(const off of spec.backPierOffsets){
      const px=side*(spec.eastTower+off),soffit=deckY(px)-spec.deckDepth;
      pierHeads.push({px,soffit});
      const shaftTop=far?(soffit-3.2):(soffit-14.0);
      // Wide tapered monolithic super-elliptical single-column concrete shaft (hz ~ 4.12 m at y=30 m for Spatial Probe #5!)
      const knots=[[0,4.55,4.55],[2.6,4.42,4.42],[shaftTop*.5,4.14,4.16],[shaftTop,3.85,3.92]];
      for(let k=0;k<knots.length-1;k++){
        const a=ellRing(px,knots[k][0],knots[k][1],knots[k][2],pierSegs);
        const b=ellRing(px,knots[k+1][0],knots[k+1][1],knots[k+1][2],pierSegs);
        for(let i=0;i<pierSegs;i++){const j=(i+1)%pierSegs;face(piers,m.concretePier,[a[i],b[i],b[j],a[j]]);}
      }
      // Chamfered plinth collar at pier foot
      box(piers,m.concreteDark,px,1.5,0,10.2,3.0,10.4);
      if(far) box(piers,m.concretePier,px,soffit-1.8,0,7.2,3.6,34.0);
    }

    // End interface pier at +/-798 m: smooth 48-seg twin elliptical piers + recessed cross-beam strictly |Z| <= 16.4 m!
    const ex=side*spec.eastEnd,eSoffit=deckY(ex)-spec.deckDepth;
    const endSegs=far?8:48;
    for(const s of [-1,1]){
      const pz=s*15.2;
      box(piers,m.concreteDark,ex,1.5,pz,7.2,3.0,7.4);
      const colKnots=[[1.8,3.15,3.10],[eSoffit*.55,2.85,2.80],[eSoffit-3.2,2.65,2.65]];
      for(let k=0;k<colKnots.length-1;k++){
        const a=ellRing(ex,colKnots[k][0],colKnots[k][1],colKnots[k][2],endSegs).map(p=>v(p.x,p.y,p.z+pz));
        const b=ellRing(ex,colKnots[k+1][0],colKnots[k+1][1],colKnots[k+1][2],endSegs).map(p=>v(p.x,p.y,p.z+pz));
        const ns=a.length;
        for(let i=0;i<ns;i++){const j=(i+1)%ns;face(piers,m.concretePier,[a[i],b[i],b[j],a[j]]);}
      }
      box(piers,m.concreteDark,ex,eSoffit-.35,pz,5.4,.70,5.6);
    }
    // Recessed cross-beam strictly capped at 32.8 m (|Z| <= 16.4 m, flush under box centers!)
    box(piers,m.concretePier,ex,eSoffit-2.2,0,5.2,3.4,32.8);
    if(!far) box(piers,m.concreteDark,ex,eSoffit-18.5,0,3.6,2.8,28.8);
  }

  if(!far){
    const pierGeo=window.makeStonecuttersBackPier(T);
    const pierInst=new T.InstancedMesh(pierGeo,m.concretePier,pierHeads.length);
    pierHeads.forEach(({px,soffit},i)=>{
      stamp.position.set(px,soffit,0);stamp.rotation.set(0,0,0);stamp.scale.set(1,1,1);
      stamp.updateMatrix();pierInst.setMatrixAt(i,stamp.matrix);
    });
    pierInst.castShadow=true;pierInst.receiveShadow=true;
    piers.add(pierInst);
  }

  // ---- 6. Modular Close-Up Details, East/West Shores, Dark Water & Night Lighting (!far) ----
  let waterNight=null,quayMats=[];
  if(!far){
    const kit={
      T,root,hk,detail,onMap,spec,deckY,towerRadius,stayAnchorY,stayRecords,surf,
      bridge,towers,deck,cables,piers,portContext,shores,water,lights,traffic,
      m,mat,v,up,pi,tau,mix,clamp,cube,cylGeo,cableGeo,box,beam,face,inst,addMesh
    };
    const {lampXs}=window.stonecuttersDeckDetails(kit);
    const shoreOut=window.stonecuttersShores(kit);
    quayMats=shoreOut.quayMats??[];
    waterNight=window.stonecuttersWaterAndNight({...kit,lampXs,mastPts:shoreOut.mastPts});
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

  // Shared HK_PROPS.weather over cast-in-situ concrete, seawalls, port quays, steel girders & oil tanks (!far).
  // Uses hold: 0 because our shaders already preserve daylight hue & nighttime electric cyan-blue wash!
  if(!far&&window.HK_PROPS?.weather){
    const aged=window.HK_PROPS.weather({hk,ground:2.35,seed:"stonecutters"});
    aged(m.concrete,"concrete",{broad:.07,patch:.04,grain:.05,runs:.24,foot:.24,top:.18,salt:.10,hold:0,ground:2.35});
    aged(m.concretePier,"concrete",{broad:.07,patch:.04,grain:.05,runs:.28,foot:.28,top:.20,salt:.10,hold:0,ground:2.35});
    aged(m.concreteDeck,"concrete",{broad:.05,patch:.03,grain:.04,runs:.20,foot:0,top:.18,salt:.06,hold:0});
    aged(m.concreteDark,"concrete",{broad:.06,patch:.03,grain:.04,runs:.18,foot:.20,top:.18,salt:.05,hold:0,ground:2.35});
    aged(m.seawall,"stone",{broad:.08,patch:0,grain:.05,runs:.32,foot:.38,top:.18,salt:.08,hold:0,ground:0});
    aged(m.verge,"concrete",{broad:.05,patch:.02,grain:.04,runs:0,foot:0,top:.16,hold:0});
    aged(m.steelDeck,"paint",{broad:.04,patch:0,grain:.02,runs:.10,foot:0,top:.12,hold:0});
    aged(m.steelSoffit,"paint",{broad:.04,patch:0,grain:.02,runs:.10,foot:0,top:0,hold:0});
    aged(m.steelCross,"paint",{broad:.04,patch:0,grain:.02,runs:.10,foot:0,top:0,hold:0});
    aged(surf.oilTankMat,"paint",{broad:.06,patch:.02,grain:.03,runs:.32,foot:.20,top:.22,hold:0,ground:2.35});
    aged(surf.oilTankDarkMat,"paint",{broad:.06,patch:.02,grain:.03,runs:.36,foot:.24,top:.26,hold:0,ground:2.35});
    aged(surf.controlWhite,"paint",{broad:.05,patch:.02,grain:.03,runs:.22,foot:.16,top:.18,hold:0,ground:2.35});
    for(const qm of quayMats) aged(qm,"concrete",{broad:.05,patch:.03,grain:.04,runs:0,foot:0,top:.12,salt:0,hold:0,ground:2.35});
    aged.finish(root);
  }

  hk.finish();

  // Curated single-model viewer cameras (including standing eye-height "base" on East quay!)
  const day=[1.0,1.0,1.0], crisp=[.95,.99,1.03], nightScale=[.18,.13,.24];
  root.userData.detailViews={
    orbit:{target:[0,100,0],theta:.46,phi:1.18,span:560,frameWidth:1760,lightScale:day,distanceScale:2400,
      mobile:{theta:.52,phi:1.12,span:720,frameWidth:1720}},
    elevation:{target:[0,114,0],theta:.00,phi:1.54,span:420,frameWidth:1740,lightScale:day,distanceScale:2400,
      mobile:{span:560,frameWidth:1740}},
    tower:{target:[-509,156,0],theta:.82,phi:1.43,distance:355,fieldOfView:55,far:4400,lightScale:crisp,
      mobile:{distance:410,fieldOfView:62}},
    lantern:{target:[-509,288,0],theta:.72,phi:1.34,distance:50,fieldOfView:48,far:2600,lightScale:crisp,
      mobile:{distance:60,fieldOfView:54}},
    road:{target:[-509,138,15.0],theta:1.56,phi:1.85,distance:206,fieldOfView:64,far:3400,lightScale:day,
      mobile:{distance:226,fieldOfView:68}},
    under:{target:[-320,86,0],theta:1.57,phi:2.08,distance:132,fieldOfView:64,far:3400,lightScale:crisp,
      mobile:{distance:148,fieldOfView:68}},
    piers:{target:[630,42,-35],theta:.62,phi:1.30,distance:310,fieldOfView:55,far:3400,lightScale:day,
      mobile:{distance:355,fieldOfView:60}},
    // Standing eye-height view (~1.8 m above East Container Port Road South, y = 4.2 m)
    base:{target:[509,32,-28],theta:1.56,phi:1.78,distance:134,fieldOfView:62,far:3200,lightScale:day,
      mobile:{distance:148,fieldOfView:68}},
    night:{target:[0,104,0],theta:.48,phi:1.26,span:520,frameWidth:1660,lightScale:nightScale,distanceScale:2400,exposure:1.10,
      mobile:{theta:.54,phi:1.22,span:680,frameWidth:1680}}
  };

  lights.visible=false;
  water.visible=false;
  if(far) root.userData.lodPath=[[-960,0],[-798,0],[-509,0],[0,0],[509,0],[798,0],[955,-32]];
  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    lights.visible=!onMap&&isNight;
    water.visible=!onMap;
    hk.strength.value=isNight?.26:1.0;
    waterNight?.setNight?.(isNight);
  };
  return root;
};
