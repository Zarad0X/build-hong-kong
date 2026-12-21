/* Close-exterior & viewer architectural detailing for Tsz Shan Monastery (慈山寺).
 * Mounts ALL 7 Blender 5.2.6 LTS sculpted assets identically in mapExterior and viewer,
 * plus Tang barrel tile ribs & exposed rafter ends, Seven-Bell granite water-offering troughs,
 * Compassion Path stone lanterns, authentic calligraphy plaques, and serene night illumination. */
window.buildTszShanCloseDetails=function buildTszShanCloseDetails(k){
  const {T,arch,lights,hk,m,v,PI,box,col,beam,mesh,inst,tileCyl,cyl,localFrame,closeQueue,
    AX,GY_X,GY_Z,GY_YAW,UG_X,UG_Z,POND_X,POND_Z,BOWL_X,BOWL_Z,LANTERN_Z,
    Y_LOWER,Y_UPPER,Y_MAIN,Y_BOWL,Y_PODIUM,Y_LOTUS_TOP}=k;
  const dummy=new T.Object3D();

  // 1. Mount Blender sculpted 61.2 m White Bronze Standing Guan Yin Statue (觀音聖像)
  if(typeof window.tszShanGuanYin==="function"){
    const gy=mesh(arch,m.whiteBronze,window.tszShanGuanYin(T),true);
    gy.position.set(closeQueue.guanYin.x,closeQueue.guanYin.lotusTop,closeQueue.guanYin.z);
    gy.rotation.y=closeQueue.guanYin.yaw;
  }

  // 2. Mount Blender sculpted 26.8 m 3-Tier White Bronze Lotus Pedestal (三層青銅蓮台)
  if(typeof window.tszShanLotusPedestal==="function"){
    const lp=mesh(arch,m.whiteLotus,window.tszShanLotusPedestal(T),true);
    lp.position.set(closeQueue.guanYin.x,closeQueue.guanYin.y,closeQueue.guanYin.z);
    lp.rotation.y=closeQueue.guanYin.yaw;
  }

  // 3. Mount Blender sculpted Silver-Grey Ceramic Tang Chiwen (鴟尾) — 8 instances
  //    (Grand Buddha Hall ×2, Maitreya Hall ×2, Universal Gate ×2, Tripitaka Library / Zen Hall ×2)
  if(closeQueue.chiwens.length&&typeof window.tszShanChiwen==="function"){
    const geo=window.tszShanChiwen(T);
    const im=new T.InstancedMesh(geo,m.chiwen,closeQueue.chiwens.length);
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

  // 4. Mount Blender sculpted Grand Courtyard Bronze Tang Eternal Lantern (長明燈)
  if(typeof window.tszShanEternalLantern==="function"){
    const el=mesh(arch,m.bronze,window.tszShanEternalLantern(T),true);
    el.position.set(closeQueue.eternalLantern.x,closeQueue.eternalLantern.y,closeQueue.eternalLantern.z);
  }

  // 5. Mount Blender sculpted 'Thousand-Response' Bronze Water Bowl (千處應供水盂)
  if(typeof window.tszShanWaterBowl==="function"){
    const wb=mesh(arch,m.bronze,window.tszShanWaterBowl(T),true);
    wb.position.set(closeQueue.waterBowl.x,closeQueue.waterBowl.y,closeQueue.waterBowl.z);
    wb.rotation.y=closeQueue.waterBowl.yaw;
  }

  // 6. Mount Blender sculpted Tang Ceramic Lotus-Stupa Roof Finials (寶頂) on Bell & Drum Towers — 2 instances
  if(closeQueue.finials.length&&typeof window.tszShanTowerFinial==="function"){
    const geo=window.tszShanTowerFinial(T);
    const im=new T.InstancedMesh(geo,m.chiwen,closeQueue.finials.length);
    closeQueue.finials.forEach((fn,i)=>{
      dummy.position.set(fn.x,fn.y,fn.z);
      dummy.rotation.set(0,0,0);
      dummy.scale.setScalar(fn.scale);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // 7. Mount Blender sculpted Twin Main Gate Bronze Vajra Guardians (金剛力士) — 2 instances
  if(closeQueue.vajras.length&&typeof window.tszShanVajraGuardian==="function"){
    const geo=window.tszShanVajraGuardian(T);
    const im=new T.InstancedMesh(geo,m.bronzeGuardian,closeQueue.vajras.length);
    closeQueue.vajras.forEach((vg,i)=>{
      dummy.position.set(vg.x,vg.y,vg.z);
      dummy.rotation.set(0,vg.yaw,0);
      dummy.scale.set(vg.mirror?-1:1,1,1);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // Warm eternal lantern interior flame core
  for(const g of closeQueue.lanternGlows){
    col(arch,m.lanternGlow,g.x,g.y,g.z,g.r,g.h);
  }

  // 8. Barrel ceramic tile ribs (筒瓦), silver-grey lotus eave-end medallions (瓦當) & copper-tipped rafters
  for(const {f,ptFn,spanW,isSide,rafters,eaveEnd=true} of closeQueue.roofRibs){
    const pitch=isSide?.85:.68;
    const nTiles=Math.max(4,Math.round(spanW/pitch));
    const segs=eaveEnd?3:2;
    for(let i=0;i<=nTiles;i++){
      const u=i/nTiles;
      for(let j=0;j<segs;j++){
        const a=ptFn(u,j/segs).add(v(0,.050,0));
        const b=ptFn(u,(j+1)/segs).add(v(0,.050,0));
        f.beam(i%4===0?m.tileRidge:m.tile,a,b,.048,.048,tileCyl);
      }
      if(eaveEnd){
        const e0=ptFn(u,0).add(v(0,.046,0)),e1=ptFn(u,.055).add(v(0,.046,0));
        f.beam(m.tileRim,e0,e1,.070,.070,cyl);
      }
      if(rafters&&i%2===0){
        const r0=ptFn(u,.015).add(v(0,-.11,0)),r1=ptFn(u,.18).add(v(0,-.11,0));
        f.beam(m.timberDark,r0,r1,.066,.082);
        f.beam(m.rafterTip,r0,ptFn(u,.035).add(v(0,-.11,0)),.068,.084);
      }
    }
  }

  // 9. Authentic gold-on-ebony / dark-bronze Tang calligraphy plaques (verified from Commons photos)
  const plaqueCache=new Map();
  function buildPlaqueMat(p){
    const key=[p.text,p.layout,p.bg,p.ink].join("|");
    if(plaqueCache.has(key))return plaqueCache.get(key);
    const isVert=p.layout==="vert",is2Col=p.layout==="2col";
    const W=isVert?240:(is2Col?360:580),H=isVert?520:(is2Col?340:220);
    const tex=hk.canvas(W,H,(c,w,h)=>{
      c.fillStyle=p.bg;c.fillRect(0,0,w,h);
      c.strokeStyle=p.ink;c.lineWidth=isVert?5:6;c.strokeRect(14,14,w-28,h-28);
      c.globalAlpha=.38;c.lineWidth=2;c.strokeRect(22,22,w-44,h-44);c.globalAlpha=1;
      c.fillStyle=p.ink;c.textAlign="center";c.textBaseline="middle";
      const chars=Array.from(p.text);
      if(isVert){
        const step=(h-86)/chars.length;
        const fsz=Math.min(Math.round(step*.74),116);
        c.font=`700 ${fsz}px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif`;
        chars.forEach((ch,i)=>c.fillText(ch,w*.5,46+step*(i+.5),w-54));
      }else if(is2Col&&chars.length===4){
        // Traditional right-to-left 2-column temple plaque (e.g. 大雄 / 寶殿, 一生 / 補處, 入解 / 脫門)
        c.font=`700 112px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif`;
        c.fillText(chars[0],w*.68,h*.32,w*.42);
        c.fillText(chars[1],w*.68,h*.70,w*.42);
        c.fillText(chars[2],w*.32,h*.32,w*.42);
        c.fillText(chars[3],w*.32,h*.70,w*.42);
      }else{
        const shown=chars.reverse().join(" ");
        const fsz=chars.length<=2?118:106;
        c.font=`700 ${fsz}px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif`;
        c.fillText(shown,w*.5,h*.53,w-68);
      }
    });
    tex.wrapS=T.ClampToEdgeWrapping;tex.wrapT=T.ClampToEdgeWrapping;
    const pm=new T.MeshBasicMaterial({map:tex});
    plaqueCache.set(key,pm);
    return pm;
  }
  for(const p of closeQueue.plaques){
    box(arch,m.bronzeDark,p.x,p.y,p.z,p.w+.22,p.h+.22,.14,p.yaw);
    const face=mesh(arch,buildPlaqueMat(p),new T.PlaneGeometry(p.w,p.h),false);
    const off=.078;
    face.position.set(p.x+Math.sin(p.yaw)*off,p.y,p.z+Math.cos(p.yaw)*off);
    face.rotation.y=p.yaw;
  }

  // 10. Iconic Seven-Bell Granite Water-Offering Troughs (供水台 — upper_16.jpg, upper_19.jpg, compassion_bowl.jpg!)
  for(const tr of closeQueue.troughs){
    const tf=localFrame(arch,tr.x,tr.y,tr.z,tr.yaw);
    // 4-tier stepped rough granite water trough block (length 4.4 m, height 1.05 m)
    tf.box(m.granite,0,.18,0,4.5,.36,1.26);
    tf.box(m.granite,0,.48,0,4.35,.26,1.18);
    tf.box(m.graniteLight,0,.74,0,4.20,.26,1.10);
    tf.box(m.graniteLight,0,.96,0,4.05,.20,1.02);
    tf.box(m.water,0,1.07,0,3.82,.04,.74);
    // Verdigris-patina bronze portal frame + 7 suspended bronze bells
    tf.box(m.verdigris,-1.85,1.58,0,.10,1.08,.10);
    tf.box(m.verdigris, 1.85,1.58,0,.10,1.08,.10);
    tf.box(m.verdigris,0,2.08,0,3.82,.10,.10);
    for(let i=0;i<7;i++){
      const bx=-1.44+i*.48;
      tf.col(m.bronzeDark,bx,1.88,0,.018,.34);
      tf.col(m.bronze,bx,1.62,0,.095,.24);
    }
  }

  // 11. Low Square Grey Granite Tang Garden Lanterns lining Compassion Path (guanyin_01.jpg, guanyin_04.jpg!)
  //     Open 4-corner mullioned light box cleanly exposing the warm glowing lantern core
  for(const sl of closeQueue.stoneLanterns){
    const sf=localFrame(arch,sl.x,sl.y,sl.z,sl.yaw);
    sf.box(m.granite,0,.12,0,.56,.24,.56);
    sf.box(m.graniteLight,0,.42,0,.34,.38,.34);
    for(const sx of [-.17,.17])for(const sz of [-.17,.17]){
      sf.box(m.graniteDark,sx,.70,sz,.08,.22,.08);
    }
    sf.box(m.lanternGlow,0,.70,0,.26,.16,.26);
    sf.box(m.graniteLight,0,.90,0,.64,.18,.64);
    sf.box(m.granite,0,1.04,0,.22,.12,.22);
  }

  // 12. Serene Architectural Night Uplighting (Guan Yin statue halo, Compassion Path, Grand Buddha Hall, Brilliance Pond)
  function addLight(x,y,z,intensity,color,dist){
    const l=new T.PointLight(color,intensity,dist,1.5);
    l.position.set(x,y,z);lights.add(l);
  }
  addLight(GY_X-10,Y_PODIUM+22,GY_Z+16,240,"#fff4dc",95);   // uplighting Guan Yin lower robes & lotus pedestal
  addLight(GY_X-12,Y_PODIUM+52,GY_Z+18,220,"#eef5ff",95);   // serene moonlight wash on Guan Yin face & pearl
  addLight(BOWL_X,Y_BOWL+3.2,BOWL_Z,55,"#ffd27a",28);       // Compassion Path water bowl
  addLight(POND_X,Y_UPPER+3.8,POND_Z,65,"#ffe0a2",32);      // Brilliance Pond & Universal Gate
  addLight(UG_X,Y_UPPER+6.5,UG_Z+6,75,"#ffc974",36);        // Universal Gate facade
  addLight(AX,Y_MAIN+7.5,-22,125,"#ffc972",48);             // Grand Buddha Hall sanctuary & terrace
  addLight(AX,Y_UPPER+3.2,LANTERN_Z,65,"#ffbe60",34);       // Grand Courtyard eternal lantern
  addLight(AX,Y_UPPER+5.5,58,72,"#ffc66e",34);              // Maitreya Hall
  addLight(AX-24.8,Y_UPPER+7.2,56.8,45,"#ffbe60",24);       // Drum Tower belfry
  addLight(AX+24.8,Y_UPPER+7.2,56.8,45,"#ffbe60",24);       // Bell Tower belfry
  addLight(AX,Y_LOWER+4.5,88,62,"#ffbe64",28);              // Main Gate & Vajra Guardians
};
