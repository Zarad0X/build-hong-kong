/* Close-exterior & viewer architectural detailing for Kowloon Walled City Park (九龍寨城公園).
 * Mounts all seven Blender 5.2.6 LTS sculpted assets identically in mapExterior and viewer,
 * plus authentic permanent plaques, Walled City cutaway mural, South Gate Remnants stone
 * plaques, Yamen litters & interior desk, barrel tile ribs, lotus pads, chessboards & night lights. */
window.buildKwcParkCloseDetails=function buildKwcParkCloseDetails(k){
  const {T,arch,ground,planting,lights,hk,m,greens,v,PI,TAU,mix,rand,
    box,col,beam,mesh,inst,tileCyl,cyl,tuftGeo,localFrame,closeQueue,
    SOUTH_POND,UPPER_POND,Y_POND_S,Y_POND_U,Y_PLAZA,Y_RUINS,Y_YAMEN_FORE,Y_YAMEN_1,Y_YAMEN_2,Y_YAMEN_3}=k;
  const dummy=new T.Object3D();

  // =========================================================================
  // 1. MOUNT ALL SEVEN BLENDER 5.2.6 LTS SCULPTED ASSETS (Identical mapExterior & viewer)
  // =========================================================================

  // (1) Historic 1802 Qing Coastal Defense Cannons (嘉慶七年古炮 × 2 flanking Yamen forecourt)
  if(typeof window.kwcParkCannon==="function"){
    const geo=window.kwcParkCannon(T);
    const im=new T.InstancedMesh(geo,m.cannonIron,2);
    [13.5,26.8].forEach((cx,i)=>{
      dummy.position.set(cx,Y_YAMEN_FORE+1.18,24.8);
      dummy.rotation.set(0,PI,0); // muzzle aims SSE (+Z) out across forecourt
      dummy.scale.setScalar(1.08);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
      // Small bronze heritage nameplate on the wooden carriage cheek (yamen_cannon.jpg)
      box(arch,m.bronze,cx+.46,Y_YAMEN_FORE+.96,24.6,.04,.16,.28);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // (2) Yamen Lingnan Boat-Shaped Grey-Plaster Roof Ridges (嶺南灰塑船脊 × 3 halls)
  if(typeof window.kwcParkYamenRidge==="function"){
    const geo=window.kwcParkYamenRidge(T);
    const specs=[
      {x:20.05,y:Y_YAMEN_1+6.22,z:18.10,sx:1.00},
      {x:20.34,y:Y_YAMEN_2+6.84,z:-2.69,sx:1.10},
      {x:20.39,y:Y_YAMEN_3+6.32,z:-22.59,sx:1.00},
    ];
    const im=new T.InstancedMesh(geo,m.granite,specs.length);
    specs.forEach((s,i)=>{
      dummy.position.set(s.x,s.y,s.z);
      dummy.rotation.set(0,0,0);
      dummy.scale.set(s.sx,1,1);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // (3) 1:200 Cast Bronze Scale Model of Kowloon Walled City (九龍寨城銅鑄模型 × 1)
  if(typeof window.kwcParkBronzeModel==="function"){
    const modelMesh=mesh(arch,m.bronze,window.kwcParkBronzeModel(T),true);
    modelMesh.position.set(19.74,Y_PLAZA+1.02,48.50);
    modelMesh.rotation.y=-.06;
  }

  // (4) Kuixing Half-Pavilion Soaring Flying-Eave Roof (魁星半亭飛簷翹角屋頂 × 1)
  if(typeof window.kwcParkKuixingRoof==="function"){
    const kRoof=mesh(arch,m.tile,window.kwcParkKuixingRoof(T),true);
    kRoof.position.set(1.22,Y_PLAZA+3.36,45.20);
  }

  // (5) Guibi Taihu Scholar's Rock Monolith (歸璧石太湖石峯 × 1)
  if(typeof window.kwcParkGuibiRock==="function"){
    const gRock=mesh(arch,m.taihuRock,window.kwcParkGuibiRock(T),true);
    gRock.position.set(-6.44,Y_PLAZA+.08,45.52);
  }

  // (6) Sculpted Taihu Limestone Rockeries (太湖石疊山群 — instanced across park scenic zones)
  if(closeQueue.taihuRocks.length&&typeof window.kwcParkTaihuRock==="function"){
    const geo=window.kwcParkTaihuRock(T);
    const im=new T.InstancedMesh(geo,m.taihuRock,closeQueue.taihuRocks.length);
    closeQueue.taihuRocks.forEach((r,i)=>{
      dummy.position.set(r.x,r.y,r.z);
      dummy.rotation.set(0,r.yaw,0);
      dummy.scale.setScalar(r.s);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // (7) Jiangnan Lotus-Gourd Pavilion Roof Finial Spires (江南寶瓶尖頂屋剎)
  if(closeQueue.finials.length&&typeof window.kwcParkPavilionFinial==="function"){
    const geo=window.kwcParkPavilionFinial(T);
    const im=new T.InstancedMesh(geo,m.tileRidge,closeQueue.finials.length);
    closeQueue.finials.forEach((f,i)=>{
      dummy.position.set(f.x,f.y,f.z);
      dummy.rotation.set(0,0,0);
      dummy.scale.setScalar(f.scale);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    });
    im.castShadow=true;im.receiveShadow=true;
    arch.add(im);
  }

  // =========================================================================
  // 2. SOUTH GATE SPIRIT WALL: PARK STELE (南面碑記) & WALLED CITY CUTAWAY MURAL (北面剖面圖)
  // =========================================================================
  {
    const fStele=localFrame(arch,19.6,Y_PLAZA,51.7,-.06);
    // South Face: Dark polished granite stele "九龍寨城公園碑記" (garden_tablet.jpg & r12s_106.jpg!)
    const steleTex=hk.canvas(768,320,(c,w,h)=>{
      c.fillStyle="#242926";c.fillRect(0,0,w,h);
      c.strokeStyle="#8b9088";c.lineWidth=6;c.strokeRect(10,10,w-20,h-20);
      c.fillStyle="#c5c9be";c.textAlign="center";c.textBaseline="middle";
      const title=Array.from("九龍寨城公園碑記");
      c.font="700 26px 'STKaiti','KaiTi','Noto Serif CJK TC',serif";
      title.forEach((ch,i)=>c.fillText(ch,w-46,38+i*33));
      // Fine incised historical essay columns right-to-left
      c.fillStyle="#9da297";c.font="400 10px 'Noto Serif CJK TC',serif";
      const lines=[
        "九龍寨城依山臨海地平土堅與香港之紅香爐山",
        "隔海對峙扼維港咽喉風景佳勝東望鯉魚門直出",
        "大洋西臨尖沙咀內通虎門海闊灣長形勢險要",
        "自香港割讓以後清廷遣大鵬協副將及九龍司",
        "巡檢進駐九龍駐寨捕盜緝私保境安民道光廿",
        "六年肇建一八四七年落成城內建武帝廟龍津",
        "義學重兵操練移民實邊海濱鄒魯振興文教",
        "一九八七年中英同意宣佈清拆九龍寨城一九",
        "九四年清拆完成香港政府乃於原址興建九龍",
        "寨城公園依清初江南園林風格保存古蹟衙門",
        "南門遺蹟石額古炮廣蔭庭六藝台魁星半亭歸",
        "璧石邀山樓龍南榭竹桐軒弈園童樂苑八徑異",
        "趣疊石成山鑿池引水亭台相映綠蔭重重成香",
        "港市民遊賞懷古之勝境謹勒石以誌其源流云"
      ];
      lines.forEach((ln,colIdx)=>{
        const x=w-92-colIdx*44;
        if(x<32)return;
        Array.from(ln).forEach((ch,rIdx)=>{
          if(30+rIdx*14<h-22)c.fillText(ch,x,32+rIdx*14);
        });
      });
    });
    steleTex.wrapS=T.ClampToEdgeWrapping;steleTex.wrapT=T.ClampToEdgeWrapping;
    const sFace=mesh(arch,new T.MeshBasicMaterial({map:steleTex}),new T.PlaneGeometry(5.1,2.05),false);
    const sp=fStele.toW(0,1.68,.46);
    sFace.position.copy(sp);sFace.rotation.y=-.06;

    // North Face: Iconic Panoramic Kowloon Walled City Cutaway Cross-Section Mural (main_exhibit.jpg!)
    const muralTex=hk.canvas(1024,320,(c,w,h)=>{
      const r=hk.rng(1993);
      c.fillStyle="#0d1012";c.fillRect(0,0,w,h);
      // Ground street slab base
      c.fillStyle="#6c7574";c.fillRect(20,h-28,w-40,14);
      // Dense 14-storey Kowloon Walled City tenement cutaway skyline
      let x=38;
      while(x<w-52){
        const bw=28+Math.round(r()*36);
        const floors=8+Math.round(r()*7);
        const fh=14,bh=floors*fh,y0=h-28-bh;
        c.fillStyle="#24292b";c.fillRect(x,y0,bw-2,bh);
        c.strokeStyle="#c7d0cc";c.lineWidth=1.4;c.strokeRect(x,y0,bw-2,bh);
        for(let f=0;f<floors;f++){
          const fy=y0+f*fh;
          c.strokeStyle="#aeb8b4";c.lineWidth=1.0;
          c.beginPath();c.moveTo(x,fy);c.lineTo(x+bw-2,fy);c.stroke();
          // Tiny interior room partitions, ladders & warm lit cubicles
          const rooms=2+Math.floor(bw/16);
          for(let k=0;k<rooms;k++){
            const rx=x+k*(bw-2)/rooms;
            c.beginPath();c.moveTo(rx,fy);c.lineTo(rx,fy+fh);c.stroke();
            if(r()>.58){
              c.fillStyle=r()>.82?"#d9a58b":"#8f9b98";
              c.fillRect(rx+2,fy+4,(bw-2)/rooms-4,fh-6);
            }
          }
        }
        // Rooftop TV aerials, water tanks & illegal shacks
        c.strokeStyle="#d2dbd7";c.lineWidth=1.1;
        c.fillStyle="#9da8a4";c.fillRect(x+4,y0-10,bw*.45,10);
        for(let a=0;a<3;a++){
          const ax=x+6+r()*(bw-12);
          c.beginPath();c.moveTo(ax,y0);c.lineTo(ax,y0-16-r()*12);c.stroke();
          c.beginPath();c.moveTo(ax-4,y0-13);c.lineTo(ax+4,y0-13);c.stroke();
        }
        x+=bw;
      }
      c.strokeStyle="#5c6361";c.lineWidth=5;c.strokeRect(4,4,w-8,h-8);
    });
    muralTex.wrapS=T.ClampToEdgeWrapping;muralTex.wrapT=T.ClampToEdgeWrapping;
    const nFace=mesh(arch,new T.MeshBasicMaterial({map:muralTex}),new T.PlaneGeometry(6.35,2.05),false);
    const np=fStele.toW(0,1.98,-.46);
    nFace.position.copy(np);nFace.rotation.y=PI-.06;
  }

  // =========================================================================
  // 3. SOUTH GATE REMNANTS SUNKEN PIT: UNEARTHED STONE PLAQUES & WALL TILES
  // =========================================================================
  {
    const fRuins=localFrame(arch,44.75,Y_RUINS,53.50,.08);
    // Cast-iron slotted perimeter drainage trench lining all 4 inner edges (south_gate_plaques.jpg!)
    const rw=11.4,rd=11.7;
    for(const sz of [-1,1])fRuins.box(m.darkMetal,0,.02,sz*(rd*.5-.26),rw-.3,.04,.34);
    for(const sx of [-1,1])fRuins.box(m.darkMetal,sx*(rw*.5-.26),.02,0,.34,.04,rd-.3);

    // Unearthed carved granite plaque "南門" (left smaller tablet lying on lawn!)
    function carvedStonePlaque(cx,cz,pw,pd,yaw,text,brokenBottom=false){
      const tex=hk.canvas(256,512,(c,w,h)=>{
        c.fillStyle="#c9c7bc";c.fillRect(0,0,w,h);
        c.strokeStyle="#8b8a80";c.lineWidth=14;c.strokeRect(18,18,w-36,h-36);
        c.strokeStyle="#e5e3d8";c.lineWidth=4;c.strokeRect(28,28,w-56,h-56);
        c.fillStyle="#575952";c.textAlign="center";c.textBaseline="middle";
        const chars=Array.from(text);
        const step=(h-96)/chars.length;
        c.font=`700 ${Math.min(108,Math.round(step*.80))}px 'STKaiti','KaiTi','Noto Serif CJK TC',serif`;
        chars.forEach((ch,i)=>c.fillText(ch,w*.5,52+step*(i+.5)));
        if(brokenBottom){
          c.strokeStyle="#42443e";c.lineWidth=9;
          c.beginPath();c.moveTo(0,h*.68);c.lineTo(w*.45,h*.62);c.lineTo(w,h*.74);c.stroke();
        }
      });
      tex.wrapS=T.ClampToEdgeWrapping;tex.wrapT=T.ClampToEdgeWrapping;
      const pf=localFrame(arch,fRuins.toW(cx,.16,cz).x,Y_RUINS+.14,fRuins.toW(cx,.16,cz).z,.08+yaw);
      pf.box(m.granite,0,0,0,pw,.26,pd);
      const top=mesh(arch,new T.MeshBasicMaterial({map:tex}),new T.PlaneGeometry(pw*.94,pd*.94),false);
      const wp=pf.toW(0,.138,0);
      top.position.copy(wp);top.rotation.set(-PI*.5,0,.08+yaw,"YXZ");
    }
    // Faithful diagonal placement matching south_gate_plaques.jpg & south_gate_old.jpg!
    carvedStonePlaque(-3.45,2.45,1.12,1.80,-.42,"南門",false);
    carvedStonePlaque(-1.05,2.25,1.32,3.45,-.38,"九龍寨城",true);
    // Offset fractured lower tip of "九龍寨城" stone tablet resting slightly rotated
    fRuins.box(m.graniteLight,-1.85,.13,3.95,1.18,.24,.94,-.24);

    // Four white ceramic tiles "南 門 懷 古" (R-to-L) mounted on north-east inner grey-brick wall!
    const tileChars=["南","門","懷","古"];
    tileChars.forEach((ch,idx)=>{
      const wp=fRuins.toW(4.0-idx*.92,1.12,-5.76);
      closeQueue.plaques.push({
        x:wp.x,y:wp.y,z:wp.z,yaw:.08,w:.52,h:.52,
        text:ch,vertical:false,reverse:false,bg:"#ecebe6",ink:"#2f3538"
      });
    });
  }

  // =========================================================================
  // 4. YAMEN VERANDA SEDANS (八人大轎), POTTED BONSAI & MIDDLE HALL INTERIOR
  // =========================================================================
  {
    const fFront=localFrame(arch,20.05,Y_YAMEN_1,18.1,0);
    // Two carved black-wood Qing sedan chairs (litters) tucked inside left & right veranda bays (r12s_329.jpg!)
    for(const sx of [-1,1]){
      const lx=sx*4.55,lz=2.35;
      fFront.box(m.darkMetal,lx,.58,lz,1.28,1.16,1.18);
      fFront.box(m.timberDark,lx,1.52,lz,1.22,.72,1.12);
      fFront.box(m.doorShadow,lx,1.48,lz+.58,.72,.52,.06);
      fFront.box(m.tile,lx,1.98,lz,1.54,.24,1.42);
      fFront.col(m.darkMetal,lx,2.16,lz,.12,.14);
      // Glazed ceramic bonsai pot flanking each front granite pillar (yamen_front.jpg!)
      fFront.col(m.timberDark,sx*3.25,.28,3.38,.36,.52);
      const bp=fFront.toW(sx*3.25,.65,3.38);
      col(planting,m.bark,bp.x,bp.y+.25,bp.z,.07,.55);
      inst(planting,greens[1],tuftGeo,bp.x,bp.y+.85,bp.z,.62,.42,.56,sx);
      inst(planting,greens[0],tuftGeo,bp.x+sx*.18,bp.y+1.18,bp.z-.1,.45,.32,.42,0);
    }

    // Middle Hall interior official magistrate's desk, chair & "墨緣" calligraphy plaque (yamen_middle.jpg!)
    const fMid=localFrame(arch,20.34,Y_YAMEN_2,-2.69,0);
    fMid.box(m.timberWarm,0,.46,2.15,2.05,.86,.82);
    fMid.box(m.timber,0,.55,1.55,.72,1.02,.56);
    const inkP=fMid.toW(-4.2,2.10,1.32);
    closeQueue.plaques.push({x:inkP.x,y:inkP.y,z:inkP.z,yaw:0,w:.62,h:1.45,text:"墨緣",vertical:true,reverse:false,bg:"#252320",ink:"#c22820"});
  }

  // =========================================================================
  // 5. AUTHENTIC PERMANENT HERITAGE PLAQUES & COUPLETS
  // =========================================================================
  const plaqueCache=new Map();
  function buildPlaqueMat(p){
    const key=[p.text,p.vertical,p.reverse,p.bg,p.ink,p.latin,p.stone].join("|");
    if(plaqueCache.has(key))return plaqueCache.get(key);
    const W=p.vertical?180:520,H=p.vertical?640:200;
    const tex=hk.canvas(W,H,(c,w,h)=>{
      c.fillStyle=p.bg;c.fillRect(0,0,w,h);
      if(!p.latin){
        c.strokeStyle=p.stone?"#7e8078":p.ink;
        c.lineWidth=p.vertical?4:5;c.strokeRect(10,10,w-20,h-20);
      }
      c.fillStyle=p.ink;c.textAlign="center";c.textBaseline="middle";
      if(p.latin){
        c.font="700 72px 'Helvetica Neue','Arial',sans-serif";
        c.fillText(p.text,w*.5,h*.54,w-32);
      }else if(p.vertical){
        const chars=Array.from(p.text);
        const step=(h-44)/chars.length;
        const fsz=Math.min(Math.round(step*.84),84);
        c.font=`700 ${fsz}px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif`;
        chars.forEach((ch,i)=>c.fillText(ch,w*.5,24+step*(i+.5),w-28));
      }else{
        const chars=Array.from(p.text);
        const shown=p.reverse?chars.reverse().join(" "):chars.join(" ");
        const fsz=chars.length<=1?118:(chars.length<=2?102:(chars.length<=3?88:72));
        c.font=`700 ${fsz}px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif`;
        c.fillText(shown,w*.5,h*.53,w-46);
      }
    });
    tex.wrapS=T.ClampToEdgeWrapping;tex.wrapT=T.ClampToEdgeWrapping;
    const pm=new T.MeshBasicMaterial({map:tex});
    plaqueCache.set(key,pm);
    return pm;
  }
  for(const p of closeQueue.plaques){
    if(!p.latin&&!p.stone)box(arch,m.timberDark,p.x,p.y,p.z,p.w+.14,p.h+.14,.10,p.yaw);
    const face=mesh(arch,buildPlaqueMat(p),new T.PlaneGeometry(p.w,p.h),false);
    const off=p.latin||p.stone?.02:.058;
    face.position.set(p.x+Math.sin(p.yaw)*off,p.y,p.z+Math.cos(p.yaw)*off);
    face.rotation.y=p.yaw;
  }

  // =========================================================================
  // 6. CHESS GARDEN INLAID PEBBLE XIANGQI BOARDS (象棋盤 × 4, chess_garden.jpg!)
  // =========================================================================
  {
    const chessTex=hk.canvas(512,384,(c,w,h)=>{
      c.fillStyle="#d5ccb8";c.fillRect(0,0,w,h);
      c.strokeStyle="#3d4240";c.lineWidth=4;
      const mrg=28,gw=w-mrg*2,gh=h-mrg*2,dx=gw/9,dy=gh/8;
      c.strokeRect(mrg,mrg,gw,gh);
      for(let i=1;i<9;i++){
        c.beginPath();c.moveTo(mrg+i*dx,mrg);c.lineTo(mrg+i*dx,mrg+gh);c.stroke();
      }
      for(let j=1;j<8;j++){
        c.beginPath();c.moveTo(mrg,mrg+j*dy);c.lineTo(mrg+4*dx,mrg+j*dy);c.stroke();
        c.beginPath();c.moveTo(mrg+5*dx,mrg+j*dy);c.lineTo(mrg+gw,mrg+j*dy);c.stroke();
      }
      // Nine-palace diagonal crosses on both sides
      for(const ox of [mrg,mrg+7*dx]){
        c.beginPath();c.moveTo(ox,mrg+3*dy);c.lineTo(ox+2*dx,mrg+5*dy);c.stroke();
        c.beginPath();c.moveTo(ox+2*dx,mrg+3*dy);c.lineTo(ox,mrg+5*dy);c.stroke();
      }
    });
    const chessMat=new T.MeshBasicMaterial({map:chessTex});
    const fCh=localFrame(arch,42.6,3.50,-50.1,-.38);
    for(const cx of [-3.9,3.9])for(const cz of [-2.8,2.8]){
      const b=mesh(ground,chessMat,new T.PlaneGeometry(4.75,3.35),false);
      const wp=fCh.toW(cx,.155,cz);
      b.position.copy(wp);b.rotation.set(-PI*.5,0,-.38,"YXZ");
    }
  }

  // =========================================================================
  // 7. BARREL CERAMIC ROOF TILE RIBS (筒瓦), FLOATING LOTUS & HANGING RED LANTERNS
  // =========================================================================
  for(const {f,ptFn,spanW} of closeQueue.roofRibs){
    const nTiles=Math.max(6,Math.round(spanW/.62));
    for(let i=0;i<=nTiles;i++){
      const u=i/nTiles;
      for(let j=0;j<3;j++){
        const a=ptFn(u,j/3).add(v(0,.045,0));
        const b=ptFn(u,(j+1)/3).add(v(0,.045,0));
        f.beam(i%3===0?m.tileRidge:m.tile,a,b,.044,.044,tileCyl);
      }
      const e0=ptFn(u,0).add(v(0,.040,0)),e1=ptFn(u,.055).add(v(0,.040,0));
      f.beam(m.tileRim,e0,e1,.064,.064,cyl);
    }
  }

  // Hanging red silk lanterns (Yamen porches, Bamboo Pavilion & Lung Nam Pavilion)
  for(const rl of closeQueue.redLanterns){
    col(arch,m.darkMetal,rl.x,rl.y+.24,rl.z,.018,.26);
    col(arch,m.lanternRed,rl.x,rl.y,rl.z,rl.r,rl.h);
    col(arch,m.lanternGlow,rl.x,rl.y-.19,rl.z,.03,.12);
  }

  // Floating emerald lotus lily pads & pink/white lotus blossoms on Southern & Upper Ponds!
  const padGeo=new T.CylinderGeometry(1,1,.025,10);
  const clusters=[
    [-64,Y_POND_S,42,5.5],[-57,Y_POND_S,49,5.0],[-68,Y_POND_S,35,4.8],[-86,Y_POND_S,44,4.6],
    [-85,Y_POND_U,16,4.2],[-64,Y_POND_U,6,3.8],[-94,Y_POND_U,-13,4.2]
  ];
  for(const [kx,ky,kz,rad] of clusters){
    for(let j=0;j<16;j++){
      const ang=rand()*TAU,dist=rand()*rad;
      const px=kx+Math.cos(ang)*dist,pz=kz+Math.sin(ang)*dist;
      const r=.28+rand()*.28;
      inst(planting,m.lotusPad,padGeo,px,ky+.02,pz,r,1,r,ang);
      if(j<5){
        inst(planting,j%2?m.lotusPink:m.lotusWhite,tuftGeo,px,ky+.14,pz,.13,.15,.13,ang);
      }
    }
  }

  // =========================================================================
  // 8. WARM ARCHITECTURAL EVENING NIGHT LIGHTING (Visible only in "night" view!)
  // =========================================================================
  function addLight(x,y,z,intensity,color,dist){
    const l=new T.PointLight(color,intensity,dist,1.5);
    l.position.set(x,y,z);lights.add(l);
  }
  addLight(20.1,Y_YAMEN_1+3.4,22.2,85,"#ffbe66",34);    // Yamen front facade & cannons
  addLight(20.3,Y_YAMEN_2+3.6,3.5,68,"#ffae52",28);     // Yamen front courtyard & Middle Hall
  addLight(19.7,Y_PLAZA+3.2,48.5,64,"#ffd084",26);      // Bronze scale model & cutaway mural
  addLight(44.7,Y_PLAZA+2.6,53.5,72,"#ffe09c",28);      // South Gate Remnants sunken pit uplight
  addLight(-1.2,Y_PLAZA+3.4,45.2,58,"#ffc474",24);      // Kuixing Half-Pavilion & Guibi Rock
  addLight(-15.5,Y_PLAZA+3.8,16.5,56,"#ffba62",26);     // Bamboo Pavilion & Six Arts Terrace
  addLight(-76.0,4.2,50.5,72,"#ffc876",32);             // Lung Nam Pavilion & lotus pond reflection
  addLight(54.0,9.5,-5.3,76,"#ffc472",32);              // Mountain View Pavilion 2nd-storey glow
  for(const lp of closeQueue.wallLamps.slice(0,6)){
    addLight(lp.x,lp.y,lp.z,22,"#ffe4a8",16);
  }
};
