/* Close-exterior & viewer architectural detailing for Chi Lin Nunnery (志蓮淨苑).
 * Mounts all six Blender 5.2.6 LTS sculpted assets identically in mapExterior and viewer,
 * plus barrel roof tile ribs, lotus water lilies, dragon spouts, plaques and night uplights. */
window.buildChiLinCloseDetails=function buildChiLinCloseDetails(k){
  const {T,arch,planting,lights,hk,m,v,PI,TAU,mix,rand,box,col,beam,mesh,inst,tileCyl,cyl,tuftGeo,closeQueue,
    Y_L1,Y_L2,Y_L3}=k;
  const dummy=new T.Object3D();

  // 1. Mount Blender sculpted Gilded Tang Chiwen (鎏金鴟尾) — 4 instances (Tianwangdian ×2, Main Hall ×2)
  if(closeQueue.chiwens.length&&typeof window.chiLinChiwen==="function"){
    const geo=window.chiLinChiwen(T);
    const im=new T.InstancedMesh(geo,m.goldBright,closeQueue.chiwens.length);
    closeQueue.chiwens.forEach((c,i)=>{
      dummy.position.set(c.x,c.y,c.z);
      dummy.rotation.set(0,c.yaw,0);
      dummy.scale.set(c.scale*1.12,c.scale,c.scale*1.12);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // 2. Mount Blender sculpted Tang Multi-Tier Interlocking Dougong Brackets (唐式斗拱)
  if(closeQueue.dougongs.length&&typeof window.chiLinDougong==="function"){
    const geo=window.chiLinDougong(T);
    const im=new T.InstancedMesh(geo,m.timberWarm,closeQueue.dougongs.length);
    closeQueue.dougongs.forEach((d,i)=>{
      dummy.position.set(d.x,d.y,d.z);
      dummy.rotation.set(0,d.yaw,0);
      dummy.scale.setScalar(d.scale);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // 3. Mount Blender sculpted Central Bronze Tang Eternal Lantern (銅蓮花長明燈)
  if(typeof window.chiLinBronzeLantern==="function"){
    const lantern=mesh(arch,m.bronze,window.chiLinBronzeLantern(T),true);
    lantern.position.set(0,Y_L1+.24,41.5);
  }

  // 4. Mount Blender sculpted Twin White Granite Tang Pagoda Lanterns (白石燈籠)
  if(typeof window.chiLinStoneLantern==="function"){
    const geo=window.chiLinStoneLantern(T);
    const im=new T.InstancedMesh(geo,m.whiteStone,2);
    [-1,1].forEach((s,i)=>{
      dummy.position.set(s*7.8,Y_L1,25.0);
      dummy.rotation.set(0,0,0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // 5. Mount Blender sculpted Gilded Lotus-Stupa Roof Finials (鎏金寶頂)
  if(closeQueue.baodings.length&&typeof window.chiLinBaoDing==="function"){
    const geo=window.chiLinBaoDing(T);
    const im=new T.InstancedMesh(geo,m.goldBright,closeQueue.baodings.length);
    closeQueue.baodings.forEach((b,i)=>{
      dummy.position.set(b.x,b.y,b.z);
      dummy.rotation.set(0,0,0);
      dummy.scale.setScalar(b.scale);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // 6. Mount Blender sculpted Bronze Lotus Censer Lantern (銅蓮花寶燈)
  if(typeof window.chiLinLotusCenser==="function"){
    const censer=mesh(arch,m.bronze,window.chiLinLotusCenser(T),true);
    censer.position.set(0,Y_L2+.33,-10.5);
  }

  for(const g of closeQueue.lanternGlows){
    col(arch,m.lanternGlow,g.x,g.y,g.z,g.r,g.h);
  }

  // 7. Barrel ceramic tile ribs (筒瓦), lotus eave-end medallions (瓦當) & dark cypress rafters
  for(const {f,ptFn,spanW,isSide,rafters} of closeQueue.roofRibs){
    const pitch=isSide?.78:.62;
    const nTiles=Math.max(4,Math.round(spanW/pitch));
    const segs=3;
    for(let i=0;i<=nTiles;i++){
      const u=i/nTiles;
      for(let j=0;j<segs;j++){
        const a=ptFn(u,j/segs).add(v(0,.048,0));
        const b=ptFn(u,(j+1)/segs).add(v(0,.048,0));
        f.beam(i%4===0?m.tileRidge:m.tile,a,b,.046,.046,tileCyl);
      }
      const e0=ptFn(u,0).add(v(0,.044,0)),e1=ptFn(u,.055).add(v(0,.044,0));
      f.beam(m.tileRim,e0,e1,.068,.068,cyl);
      if(rafters&&i%2===0){
        const r0=ptFn(u,.02).add(v(0,-.11,0)),r1=ptFn(u,.18).add(v(0,-.11,0));
        f.beam(m.timberWarm,r0,r1,.062,.075);
      }
    }
  }

  // 8. Authentic gold-on-black Tang temple plaques with carved frames & red calligrapher seals
  const plaqueCache=new Map();
  function buildPlaqueMat(p){
    const key=[p.text,p.vertical,p.reverse,p.bg,p.ink].join("|");
    if(plaqueCache.has(key))return plaqueCache.get(key);
    const W=p.vertical?220:560,H=p.vertical?520:220;
    const tex=hk.canvas(W,H,(c,w,h)=>{
      c.fillStyle=p.bg;c.fillRect(0,0,w,h);
      c.strokeStyle=p.ink;c.lineWidth=p.vertical?5:6;c.strokeRect(14,14,w-28,h-28);
      c.globalAlpha=.42;c.lineWidth=2;c.strokeRect(22,22,w-44,h-44);c.globalAlpha=1;
      c.fillStyle=p.ink;c.textAlign="center";c.textBaseline="middle";
      const chars=Array.from(p.text);
      if(p.vertical){
        const step=(h-86)/chars.length;
        const fsz=Math.min(Math.round(step*.74),112);
        c.font=`700 ${fsz}px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif`;
        chars.forEach((ch,i)=>c.fillText(ch,w*.5,48+step*(i+.5),w-56));
      }else{
        const shown=p.reverse?chars.reverse().join(" "):chars.join(" ");
        const fsz=chars.length<=2?118:(chars.length<=3?104:86);
        c.font=`700 ${fsz}px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif`;
        c.fillText(shown,w*.5,h*.53,w-72);
        c.fillStyle="#9d2922";c.fillRect(34,h-64,16,24);
      }
    });
    tex.wrapS=T.ClampToEdgeWrapping;tex.wrapT=T.ClampToEdgeWrapping;
    const pm=new T.MeshBasicMaterial({map:tex});
    plaqueCache.set(key,pm);
    return pm;
  }
  for(const p of closeQueue.plaques){
    box(arch,m.bronzeDark,p.x,p.y,p.z,p.w+.24,p.h+.22,.14,p.yaw);
    const face=mesh(arch,buildPlaqueMat(p),new T.PlaneGeometry(p.w,p.h),false);
    const off=.078;
    face.position.set(p.x+Math.sin(p.yaw)*off,p.y,p.z+Math.cos(p.yaw)*off);
    face.rotation.y=p.yaw;
  }

  // 9. Carved stone dragon-head water spouts (石龍頭) & shimmering water arcs
  const waterJetMat=new T.MeshStandardMaterial({color:"#e2f5f2",roughness:.22,transparent:true,opacity:.72,depthWrite:false});
  for(const sp of closeQueue.spouts){
    const dirX=Math.sin(sp.yaw),dirZ=Math.cos(sp.yaw);
    box(arch,m.granite,sp.x+dirX*.16,sp.y,sp.z+dirZ*.16,.40,.34,.42,sp.yaw);
    box(arch,m.graniteDark,sp.x+dirX*.32,sp.y-.04,sp.z+dirZ*.32,.22,.16,.18,sp.yaw);
    for(let j=0;j<4;j++){
      const t0=j/4,t1=(j+1)/4;
      const a=v(sp.x+dirX*(.34+t0*.58),sp.y-.04-.20*t0*t0,sp.z+dirZ*(.34+t0*.58));
      const b=v(sp.x+dirX*(.34+t1*.58),sp.y-.04-.20*t1*t1,sp.z+dirZ*(.34+t1*.58));
      beam(arch,waterJetMat,a,b,.052,.052,tileCyl);
    }
  }

  // 10. Floating emerald lotus lily pads & pink / white / violet lotus blossoms across all 4 turquoise ponds
  const padGeo=new T.CylinderGeometry(1,1,.025,10);
  const blossomMats=[m.lotusPink,m.lotusWhite,m.lotusViolet];
  for(const pd of closeQueue.lotusPonds){
    const cx0=mix(pd.x0,pd.x1,.27),cx1=mix(pd.x0,pd.x1,.73);
    const cz0=mix(pd.z0,pd.z1,.30),cz1=mix(pd.z0,pd.z1,.70);
    for(const [kx,kz] of [[cx0,cz0],[cx1,cz0],[cx0,cz1],[cx1,cz1]]){
      for(let j=0;j<12;j++){
        const ang=rand()*TAU,dist=rand()*2.15;
        const px=kx+Math.cos(ang)*dist,pz=kz+Math.sin(ang)*dist;
        if(px<pd.x0+.7||px>pd.x1-.7||pz<pd.z0+.7||pz>pd.z1-.7)continue;
        const r=.26+rand()*.28;
        inst(planting,m.lotusPad,padGeo,px,pd.y+.02,pz,r,1,r,ang);
        if(j<4){
          const bm=blossomMats[(j+Math.round(Math.abs(kx+kz)))%blossomMats.length];
          inst(planting,bm,tuftGeo,px,pd.y+.14,pz,.13,.15,.13,ang);
        }
      }
    }
  }

  // 11. Warm architectural night uplighting
  function addLight(x,y,z,intensity,color,dist){
    const l=new T.PointLight(color,intensity,dist,1.6);
    l.position.set(x,y,z);lights.add(l);
  }
  addLight(0,Y_L1+2.6,41.5,52,"#ffbd62",26);
  addLight(-7.8,Y_L1+3.2,25.0,26,"#ffe1a8",18);
  addLight(7.8,Y_L1+3.2,25.0,26,"#ffe1a8",18);
  addLight(0,Y_L1+3.8,61.5,42,"#ffbe68",24);
  addLight(0,Y_L2+5.5,14.5,78,"#ffc470",34);
  addLight(-23.6,Y_L2+6.8,6.5,42,"#ffbe64",24);
  addLight(23.6,Y_L2+6.8,6.5,42,"#ffbe64",24);
  addLight(0,Y_L2+3.2,-10.5,52,"#ffc060",28);
  addLight(0,Y_L3+6.8,-26.5,95,"#ffc878",40);
};
