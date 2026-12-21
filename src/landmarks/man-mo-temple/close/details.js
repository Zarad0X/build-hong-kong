// 文武廟組群近景細節 · Man Mo Temple Compound Close-Detail Module (loaded ONLY in mapExterior & viewer)
// Mounts all 7 Blender 5.2.6 LTS sculpted geometries identically in mapExterior & viewer,
// plus meter-calibrated Lingnan textures, 3D emerald-green glazed barrel-tile ribs, real permanent plaques,
// couplets, street signs, green bamboo balusters, iron spear-head fences, and courtyard spiral incense interior.
window.manMoTempleDetails=function(kit,C){
  const {T,hk,pi,mat,metal,emit,box,tube,beam,body,base,roof,ground}=kit;
  const {
    FORE_Y,PORCH_Y,REAR_Y,vcNorm,
    plasterWhite,plasterCream,qingBrick,granite,graniteDark,tileGreen,tileGreenBright,tileRidge,
    crimsonWood,darkWood,goldLacquer,brassMat,bronzeDark,ironDark,redIron,whiteIron,
    stonePlaque,darkInterior,lanternGlow,amberGlow,redTagMat,asphalt,paveStone,roofSpecs,tierSpecs
  }=C;

  // =========================================================================
  // 1. METER-CALIBRATED PROCEDURAL CANVAS TEXTURES (NO double-darkening!)
  // =========================================================================
  const rng=hk.rng(1847096);
  function makeTex(w,h,paint,rx=1,ry=1){
    const c=document.createElement("canvas");c.width=w;c.height=h;
    paint(c.getContext("2d"),w,h);
    const t=new T.CanvasTexture(c);
    t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
    t.wrapS=t.wrapT=T.RepeatWrapping;
    t.repeat.set(rx,ry);
    return t;
  }

  // Emerald-turquoise glazed ceramic barrel roof tiles (綠琉璃筒瓦) — calibrated to 02_facade_2022_01.jpg & 12_roofs_2011.jpg
  // IMPORTANT: tileGreen.color is set to white (0xffffff) when map is applied so colors stay rich emerald-turquoise!
  const tileTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#1d6652";g.fillRect(0,0,w,h);
    const cols=16,cw=w/cols;
    for(let i=0;i<cols;i++){
      const x=i*cw;
      const grad=g.createLinearGradient(x,0,x+cw,0);
      grad.addColorStop(0,"#123c31");
      grad.addColorStop(.16,"#22775f");
      grad.addColorStop(.44,"#3da687");
      grad.addColorStop(.60,"#68c9ac");
      grad.addColorStop(.82,"#267c63");
      grad.addColorStop(1,"#133f33");
      g.fillStyle=grad;g.fillRect(x,0,cw,h);
      for(let r=0;r<12;r++){
        const y=r*(h/12);
        const shift=(rng()-.5)*18;
        g.fillStyle=`rgba(${34+shift},${132+shift},${105+shift},0.22)`;
        g.fillRect(x+2,y,cw-4,h/12-2);
        g.fillStyle="rgba(12,40,32,0.44)";
        g.fillRect(x,y,cw,2.8);
        g.fillStyle="rgba(180,242,222,0.28)";
        g.fillRect(x+cw*.30,y+3,cw*.30,2.2);
      }
    }
    for(let k=0;k<1800;k++){
      g.fillStyle=k%3?"rgba(18,45,38,0.10)":"rgba(195,235,218,0.12)";
      g.fillRect(rng()*w,rng()*h,2+rng()*3,2+rng()*4);
    }
  },1,1);
  tileGreen.color.setHex(0xffffff);
  tileGreen.map=tileTex;tileGreen.bumpMap=tileTex;tileGreen.bumpScale=.045;
  tileGreen.roughness=.34;tileGreen.metalness=.08;tileGreen.needsUpdate=true;

  // Cantonese Qing grey-blue brick (青磚) — neutral-bright texture with white material tint (no double-darkening!)
  const brickTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#c0beb6";g.fillRect(0,0,w,h);
    const rows=20,cols=8,rh=h/rows,cw=w/cols;
    for(let r=0;r<rows;r++){
      for(let c=-1;c<=cols;c++){
        const x=(c+(r%2)*.5)*cw,y=r*rh;
        const v=116+Math.round((rng()-.5)*28);
        g.fillStyle=`rgb(${v-3},${v+2},${v+6})`;
        g.fillRect(x+1.5,y+1.5,cw-2.5,rh-2.5);
      }
    }
  },3,3);
  qingBrick.color.setHex(0xffffff);
  qingBrick.map=brickTex;qingBrick.bumpMap=brickTex;qingBrick.bumpScale=.026;qingBrick.needsUpdate=true;

  // Dressed Hong Kong grey granite ashlar & paving texture (white base tint so it stays true warm-grey!)
  const granTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#9b988f";g.fillRect(0,0,w,h);
    const rows=6,cols=4,rh=h/rows,cw=w/cols;
    for(let r=0;r<rows;r++)for(let c=-1;c<=cols;c++){
      const x=(c+(r%2)*.5)*cw,y=r*rh,v=178+Math.round((rng()-.5)*18);
      g.fillStyle=`rgb(${v},${v-2},${v-7})`;
      g.fillRect(x+2,y+2,cw-4,rh-4);
    }
    for(let k=0;k<4800;k++){
      const v=rng()<.5?92:228;
      g.fillStyle=`rgba(${v},${v},${v-4},0.20)`;
      g.fillRect(rng()*w,rng()*h,1.6,1.6);
    }
  },3,3);
  granite.color.setHex(0xffffff);
  granite.map=granTex;granite.bumpMap=granTex;granite.bumpScale=.022;granite.needsUpdate=true;
  hk.masonry(paveStone,1.1,1.1,1);
  hk.masonry(plasterWhite,2.4,2.4,0);
  hk.masonry(plasterCream,2.4,2.4,0);

  // =========================================================================
  // 1B. PHYSICAL 3D EMERALD-GREEN GLAZED BARREL-TILE RIBS (綠琉璃筒瓦) ON ALL PITCHED ROOFS!
  //     Uses 1 shared InstancedMesh so every roof slope shows crisp 3D bamboo-flute ceramic ribs & sunlight sheen!
  // =========================================================================
  const ribGeo=new T.CylinderGeometry(.058,.058,1,7,1,false);
  const ribMat=mat(0x369b7c,.30,.10);
  const ribMatrices=[];
  const dObj=new T.Object3D();
  const upV=new T.Vector3(0,1,0);
  for(const spec of roofSpecs){
    if(spec.isSlate)continue;
    const {xl,xr,zf,zb,zm,yEave,yRidge}=spec;
    const spanX=xr-xl-.28;
    const nCols=Math.max(4,Math.round(spanX/.28));
    for(let i=0;i<=nCols;i++){
      const rx=xl+.14+spanX*i/nCols;
      for(const [zA,zB] of [[zf,zm],[zb,zm]]){
        const p0=new T.Vector3(rx,yEave+.045,zA);
        const p1=new T.Vector3(rx,yRidge+.045,zB);
        const dir=p1.clone().sub(p0);
        const len=dir.length();
        dObj.position.copy(p0).lerp(p1,.5);
        dObj.quaternion.setFromUnitVectors(upV,dir.normalize());
        dObj.scale.set(1,len,1);
        dObj.updateMatrix();
        ribMatrices.push(dObj.matrix.clone());
      }
    }
  }
  // Also add 3D glazed ceramic barrel-tile ribs along Virtue Court's 4 cascading Ladder Street stepped eaves!
  for(const ts of tierSpecs||[]){
    const nT=Math.max(5,Math.round(ts.len/.26));
    for(let i=0;i<=nT;i++){
      const f=i/nT;
      const p0=new T.Vector3(ts.eaveOutX0+(ts.eaveOutX1-ts.eaveOutX0)*f,ts.yLo+.04,ts.eaveOutZ0+(ts.eaveOutZ1-ts.eaveOutZ0)*f);
      const p1=new T.Vector3(ts.eaveInX0+(ts.eaveInX1-ts.eaveInX0)*f,ts.yHi+.04,ts.eaveInZ0+(ts.eaveInZ1-ts.eaveInZ0)*f);
      const dir=p1.clone().sub(p0);
      dObj.position.copy(p0).lerp(p1,.5);
      dObj.quaternion.setFromUnitVectors(upV,dir.normalize());
      dObj.scale.set(1,dir.length(),1);
      dObj.updateMatrix();
      ribMatrices.push(dObj.matrix.clone());
    }
  }
  const ribInst=new T.InstancedMesh(ribGeo,ribMat,ribMatrices.length);
  ribMatrices.forEach((m,i)=>ribInst.setMatrixAt(i,m));
  ribInst.computeBoundingBox();ribInst.computeBoundingSphere();
  roof.add(ribInst);

  // =========================================================================
  // 2. CANVAS SIGNAGE & MURAL FACTORY (100% REAL EVIDENCE-BACKED TEXT ONLY)
  // =========================================================================
  function signPlane(group,w,h,x,y,z,rotY,paint,cw=512,ch=256,opts={}){
    const c=document.createElement("canvas");c.width=cw;c.height=ch;
    paint(c.getContext("2d"),cw,ch);
    const tex=new T.CanvasTexture(c);
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
    const m=new T.MeshStandardMaterial({
      map:tex,roughness:opts.rough??.62,metalness:opts.metal??.06,
      emissive:opts.emissive??0x000000,emissiveIntensity:opts.emissiveIntensity??0,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
    });
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);mesh.rotation.y=rotY;
    group.add(mesh);
    return mesh;
  }

  // Granite carved horizontal plaque (traditional right-to-left characters!)
  function granitePlaque(group,w,h,x,y,z,rotY,bgColor,borderColor,textColor,chars,subRight="",subLeft=""){
    const sn=Math.sin(rotY),cn=Math.cos(rotY);
    box(group,stonePlaque,x-.04*sn,y,z-.04*cn,w+.14,h+.14,.10,rotY);
    signPlane(group,w,h,x+.018*sn,y,z+.018*cn,rotY,(g,cw,ch)=>{
      g.fillStyle=bgColor;g.fillRect(0,0,cw,ch);
      for(let k=0;k<1400;k++){
        g.fillStyle=k%2?"rgba(26,24,20,0.12)":"rgba(235,230,218,0.10)";
        g.fillRect(rng()*cw,rng()*ch,2.2,2.2);
      }
      g.strokeStyle=borderColor;g.lineWidth=11;g.strokeRect(10,10,cw-20,ch-20);
      const n=chars.length;
      g.textAlign="center";g.textBaseline="middle";
      const fs=Math.round(ch*(n<=2?.66:.60));
      g.font=`700 ${fs}px "Noto Serif TC","Songti TC","PMingLiU","STSong",serif`;
      const padX=cw*(subRight?.19:.16);
      const span=cw-2*padX;
      for(let i=0;i<n;i++){
        const cx=n===1?cw/2:cw-padX-(span*i/(n-1));
        g.fillStyle="rgba(18,14,10,0.62)";g.fillText(chars[i],cx+4,ch/2+5);
        g.fillStyle=textColor;g.fillText(chars[i],cx,ch/2+2);
      }
      if(subRight){
        g.fillStyle="#8e2824";g.fillRect(cw-56,24,30,ch-48);
        g.fillStyle="#ead08c";g.font=`600 17px "Noto Serif TC",serif`;
        [...subRight].forEach((ch0,k)=>g.fillText(ch0,cw-41,42+k*21));
      }
      if(subLeft){
        g.fillStyle="#8e2824";g.fillRect(26,ch*.30,26,ch*.56);
        g.fillStyle="#ead08c";g.font=`600 15px "Noto Serif TC",serif`;
        [...subLeft].forEach((ch0,k)=>g.fillText(ch0,39,ch*.40+k*20));
      }
    },640,240,{rough:.64,metal:.16});
  }

  // Vertical gate pier stone couplet (red incised characters on pale stone tablet, ref 05_facade_2025.jpg)
  function pierCouplet(x,y,z,text,subText=""){
    box(base,granite,x,y,z+.015,.46,1.72,.05);
    signPlane(base,.40,1.62,x,y,z+.046,0,(g,cw,ch)=>{
      g.fillStyle="#eae4d7";g.fillRect(0,0,cw,ch);
      for(let k=0;k<600;k++){
        g.fillStyle=k%2?"rgba(90,84,74,0.08)":"rgba(255,252,244,0.12)";
        g.fillRect(rng()*cw,rng()*ch,2,2);
      }
      g.strokeStyle="#8b8478";g.lineWidth=6;g.strokeRect(8,8,cw-16,ch-16);
      g.fillStyle="#731614";g.textAlign="center";g.textBaseline="middle";
      g.font=`700 54px "Noto Serif TC","Songti TC","PMingLiU",serif`;
      const chars=[...text];
      const step=(ch-90)/chars.length;
      chars.forEach((ch0,i)=>g.fillText(ch0,cw/2,58+i*step+step*.45));
      if(subText){
        g.fillStyle="#453e38";g.font=`600 14px "Noto Serif TC",serif`;
        [...subText].forEach((ch0,i)=>g.fillText(ch0,cw-24,56+i*18));
      }
    },160,640,{rough:.72,metal:.02});
  }

  // Traditional ink-wash landscape mural frieze under temple eaves (ref 10_lit_shing_2015.jpg, 26_lit_shing_2012.jpg)
  function muralFrieze(group,w,h,x,y,z){
    signPlane(group,w,h,x,y,z,0,(g,cw,ch)=>{
      g.fillStyle="#7c7a70";g.fillRect(0,0,cw,ch);
      g.strokeStyle="#2a2d2f";g.lineWidth=10;g.strokeRect(5,5,cw-10,ch-10);
      const sky=g.createLinearGradient(0,0,0,ch);
      sky.addColorStop(0,"#8d8c80");sky.addColorStop(1,"#5f6158");
      g.fillStyle=sky;g.fillRect(10,10,cw-20,ch-20);
      g.fillStyle="rgba(42,48,44,0.48)";
      g.beginPath();g.moveTo(10,ch-10);
      for(let i=0;i<=12;i++){
        const px=10+(cw-20)*i/12;
        const py=ch*(.34+.22*Math.sin(i*1.15)+.14*Math.cos(i*2.3));
        g.lineTo(px,py);
      }
      g.lineTo(cw-10,ch-10);g.closePath();g.fill();
      g.fillStyle="rgba(26,30,27,0.56)";
      g.beginPath();g.moveTo(10,ch-10);g.lineTo(10,ch*.62);
      g.quadraticCurveTo(cw*.28,ch*.48,cw*.52,ch*.78);
      g.quadraticCurveTo(cw*.78,ch*.52,cw-10,ch*.66);
      g.lineTo(cw-10,ch-10);g.closePath();g.fill();
      g.fillStyle="rgba(154,76,60,0.42)";
      g.beginPath();g.arc(cw*.16,ch*.52,18,0,pi*2);g.fill();
      g.beginPath();g.arc(cw*.84,ch*.54,16,0,pi*2);g.fill();
    },512,160,{rough:.84,metal:.01});
  }

  // =========================================================================
  // 3. MOUNT ALL 7 BLENDER 5.2.6 LTS SCULPTED ARCHITECTURAL COMPONENTS
  //    Mounted identically in mapExterior & viewer via visible Mesh / InstancedMesh!
  // =========================================================================
  const ridgeCeramicMat=mat(0x5c6d65,.54,.06);    // Weathered Shiwan ceramic & limestone frieze
  const gableStuccoMat=mat(0xe2ddd0,.82,.02);     // Cantonese white-grey plastered wok-ear gable
  const pierCapGreenMat=mat(0x2f8f70,.28,.08);    // Glossy emerald glazed ceramic pier cap
  const lionGraniteMat=mat(0xcfc9bc,.76,.03);     // Carved pale Cantonese granite stone lion
  const corbelWhiteMat=mat(0xe8e2d4,.70,.04);     // Sculpted white-and-cream eaves corbel bracket
  const incenseCoilMat=mat(0xb27e48,.74,.04);     // Warm sandalwood brown spiral incense coil
  const cauldronBrassMat=metal(0xc29a48,.54);     // Burnished Qing ceremonial brass incense cauldron

  const geoPierCap=window.manMoGatePierCap(T);
  const geoWokEar=window.manMoWokEarGable(T);
  const geoShiwan=window.manMoShiwanRidge(T);
  const geoLion=window.manMoGuardianLion(T);
  const geoCoil=window.manMoIncenseCoil(T);
  const geoBurner=window.manMoIncenseBurner(T);
  const geoCorbel=window.manMoCorbelBracket(T);

  function addSculpt(group,geo,material,x,y,z,sx=1,sy=1,sz=1,ry=0){
    const m=new T.Mesh(geo,material);
    m.position.set(x,y,z);
    m.scale.set(sx,sy,sz);
    m.rotation.y=ry;
    group.add(m);
    return m;
  }

  // 3A. Four Monumental Gate Pier Green-Glazed Pyramidal Caps + Bottle Finials (x4)
  for(const px of [-9.45,-7.05,2.45,4.90]){
    addSculpt(base,geoPierCap,pierCapGreenMat,px,FORE_Y+2.30,16.58,1.04,1.02,1.04,0);
  }

  // 3B. Curvilinear Wok-Ear Gable Walls (鑊耳山牆) on Man Mo Temple Front & Rear Halls (x4)
  addSculpt(roof,geoWokEar,gableStuccoMat,-15.10,5.15,6.63,1.0,0.78,1.01,0);
  addSculpt(roof,geoWokEar,gableStuccoMat,-1.38,5.15,6.63,1.0,0.78,1.01,0);
  addSculpt(roof,geoWokEar,gableStuccoMat,-15.80,5.75,-8.02,1.05,0.92,1.26,0);
  addSculpt(roof,geoWokEar,gableStuccoMat,-1.44,5.75,-8.02,1.05,0.92,1.26,0);

  // 3C. 1893 Shiwan Pottery Roof Ridge Crests (石灣陶塑博古花脊) across all primary hall ridges (x6)
  addSculpt(roof,geoShiwan,ridgeCeramicMat,-8.24,7.65,6.63,2.20,0.96,1.0,0);
  addSculpt(roof,geoShiwan,ridgeCeramicMat,-8.24,10.22,-0.13,0.88,0.86,0.92,0);
  addSculpt(roof,geoShiwan,ridgeCeramicMat,-8.62,8.75,-8.02,2.28,1.04,1.04,0);
  addSculpt(roof,geoShiwan,ridgeCeramicMat,3.62,7.08,6.92,0.96,0.90,0.95,0);
  addSculpt(roof,geoShiwan,ridgeCeramicMat,3.20,7.92,-10.35,0.96,0.90,0.95,0);
  addSculpt(roof,geoShiwan,pierCapGreenMat,10.95,7.22,7.35,0.96,0.88,0.94,0);

  // 3D. Pair of Carved Cantonese Granite Guardian Lions (石獅子) flanking Man Mo Front Portico (x2)
  for(const [lx,rot] of [[-13.85,0.12],[-2.65,-0.12]]){
    box(base,granite,lx,FORE_Y+.08,12.25,.98,.16,1.06,rot);
    box(base,granite,lx,FORE_Y+.60,12.25,.84,.90,.92,rot);
    box(base,granite,lx,FORE_Y+1.10,12.25,.96,.12,1.04,rot);
    signPlane(base,.22,.78,lx+.47*Math.sin(rot),FORE_Y+.60,12.25+.47*Math.cos(rot),rot,(g,cw,ch)=>{
      g.fillStyle="#c0bab0";g.fillRect(0,0,cw,ch);
      g.fillStyle="#8e1b18";g.textAlign="center";g.textBaseline="middle";
      g.font=`700 32px "Noto Serif TC",serif`;
      [..."上中三市豬肉行敬送"].forEach((ch0,i)=>g.fillText(ch0,cw/2,28+i*42));
    },96,420,{rough:.80,metal:.01});
    addSculpt(base,geoLion,lionGraniteMat,lx,FORE_Y+1.16,12.25,1.02,1.02,1.02,rot);
    box(base,redTagMat,lx+.18*Math.sin(rot),FORE_Y+1.78,12.25+.18*Math.cos(rot),.22,.16,.14,rot);
  }

  // 3E. Sculpted Eaves Corbel Brackets (木雕獅子雀替) under Front Porch Roofs (x6)
  for(const cx of [-13.45,-10.75,-5.75,-3.05]){
    addSculpt(body,geoCorbel,corbelWhiteMat,cx,5.02,10.55,1.05,1.05,1.05,0);
  }
  for(const cx of [1.45,5.80]){
    addSculpt(body,geoCorbel,corbelWhiteMat,cx,4.96,10.55,0.88,0.88,0.88,0);
  }

  // 3F. Qing Ceremonial Brass Tripod Incense Burners (銅香爐) (x2)
  addSculpt(base,geoBurner,cauldronBrassMat,-8.24,PORCH_Y,0.20,1.08,1.08,1.08,0);
  addSculpt(base,geoBurner,cauldronBrassMat,3.62,PORCH_Y,7.45,0.84,0.84,0.84,0);

  // 3G. Giant Hanging Conical Spiral Incense Coils (巨型塔香) suspended in Man Mo Temple Courtyard (x24)
  const dummy=new T.Object3D();
  for(const pz of [-1.7,-0.75,0.20,1.15,1.95]){
    beam(body,ironDark,[-11.1,5.15,pz],[-5.4,5.15,pz],.045,.045);
  }
  for(const px of [-10.4,-9.3,-8.24,-7.18,-6.08]){
    beam(body,ironDark,[px,5.19,-2.1],[px,5.19,2.15],.04,.04);
  }
  const coilCoords=[];
  for(let r=0;r<4;r++){
    for(let col=0;col<5;col++){
      const cx=-10.35+col*1.06+(r%2)*.14;
      const cz=-1.65+r*1.12;
      const cy=5.12-((r+col)%3)*.22;
      const sc=0.92+((r*5+col)%3)*.08;
      coilCoords.push([cx,cy,cz,sc]);
    }
  }
  for(const [cx,cz] of [[-9.6,4.8],[-8.6,5.0],[-7.8,5.0],[-6.8,4.8]]){
    coilCoords.push([cx,4.92,cz,0.86]);
  }
  const coilInst=new T.InstancedMesh(geoCoil,incenseCoilMat,coilCoords.length);
  coilCoords.forEach(([cx,cy,cz,sc],i)=>{
    dummy.position.set(cx,cy,cz);
    dummy.rotation.set(0,i*0.7,0);
    dummy.scale.set(sc,sc,sc);
    dummy.updateMatrix();
    coilInst.setMatrixAt(i,dummy.matrix);
    box(base,redTagMat,cx,cy-0.78*sc,cz,.11,.24,.014,(i%3-.5)*.4);
  });
  coilInst.computeBoundingBox();coilInst.computeBoundingSphere();
  base.add(coilInst);

  // =========================================================================
  // 4. REAL PERMANENT TEMPLE PLAQUES, GATE COUPLETS, MURALS & HERITAGE SIGNS
  // =========================================================================
  // 4A. Four Monumental Forecourt Gate Pier Vertical Couplets (ref 02_facade_2022_01.jpg & 05_facade_2025.jpg)
  pierCouplet(-9.45,FORE_Y+1.22,16.95,"神恩聖澤五環安");
  pierCouplet(-7.05,FORE_Y+1.22,16.95,"文德武功雙帝祀","庚子孟春");
  pierCouplet(2.45,FORE_Y+1.22,16.95,"千祥百福祐羣生");
  pierCouplet(4.90,FORE_Y+1.22,16.95,"列聖諸神崇一體");

  // 4B. Main Carved Stone Hall Plaques — proud of front porch walls & clearly visible above red iron spearheads!
  // 1) 文武廟 (Man Mo Temple, front wall outer face z=9.52 -> plaque at z=9.60, ref 05_facade_2025.jpg & 25_facade_2010.jpg)
  granitePlaque(body,3.30,1.08,-8.24,4.02,9.60,0,"#7e7569","#544d44","#dfb34a","文武廟","道光二十七年","庚申重建");
  // 2) 列聖宮 (Lit Shing Kung, front wall outer face z=9.63 -> plaque at z=9.71, ref 10_lit_shing_2015.jpg)
  granitePlaque(body,2.70,0.92,3.62,3.92,9.71,0,"#787268","#524d46","#e0b54e","列聖宮");
  // 3) 公所 (Kung Sor, front wall outer face z=9.70 -> plaque at z=9.78, muted slate-blue/teal incised calligraphy, ref 07_ladder_corner_2020.jpg)
  granitePlaque(body,2.50,0.90,10.95,3.90,9.78,0,"#989286","#6f6a60","#3f6870","公所");
  // 4) 善德宮 (Virtue Court Ladder Street side entrance, clearly proud of west wall at t=0.40, ref 13_virtue_court_2017.jpg)
  const snV=Math.sin(vcNorm),cnV=Math.cos(vcNorm);
  granitePlaque(body,1.88,0.64,17.02+.38*snV,4.12,1.68+.38*cnV,vcNorm,"#c4bdb2","#8e887e","#b88a30","善德宮");

  // 4C. Alley Gateway Plaques: 步月 (Alley 1, ref 10_lit_shing_2015.jpg) & 履中 (Alley 2, ref 21_compound_2014.jpg)
  granitePlaque(body,1.18,0.44,-0.38,3.48,11.12,0,"#e6e2d8","#9a968c","#232524","步月");
  granitePlaque(body,0.80,0.36,7.31,3.36,11.04,0,"#e6e2d8","#9a968c","#232524","履中");

  // 4D. Traditional Ink-Wash Landscape Mural Friezes under Front Porch Eaves (proud of wall faces!)
  muralFrieze(body,4.65,0.72,3.62,4.78,9.66);
  muralFrieze(body,4.45,0.70,10.95,4.72,9.73);
  muralFrieze(body,4.90,0.72,-8.24,4.92,9.56);

  // 4E. Declared Monument Official Bronze Plaque (法定古蹟 文武廟, ref 22_monument_sign_2012.jpg & 05_facade_2025.jpg)
  box(base,brassMat,-6.32,2.38,10.22,.76,.56,.04);
  signPlane(base,.70,.50,-6.32,2.38,10.245,0,(g,cw,ch)=>{
    g.fillStyle="#9b7b48";g.fillRect(0,0,cw,ch);
    g.strokeStyle="#5c431f";g.lineWidth=8;g.strokeRect(8,8,cw-16,ch-16);
    g.fillStyle="#241a0d";g.textAlign="center";
    g.font="700 22px system-ui,sans-serif";g.fillText("DECLARED MONUMENT",cw*.36,44);
    g.font="700 18px system-ui,sans-serif";g.fillText("MAN MO TEMPLE COMPOUND",cw*.36,70);
    g.font=`700 26px "Noto Serif TC",serif`;
    [..."法定古蹟 文武廟"].forEach((ch0,i)=>g.fillText(ch0,cw*.84,38+i*28));
    g.fillStyle="rgba(36,26,13,0.68)";
    for(let r=0;r<9;r++)g.fillRect(28,92+r*18,cw*.52,4);
  },360,260,{rough:.44,metal:.46});

  // 4F. TWGHs Heritage Info Stand beside East Stone Lion (東華三院 服務跨世紀, ref 15_lion_2017.jpg)
  for(const sx of [-12.65,-11.75])tube(base,metal(0x888e92,.45),sx,FORE_Y+.82,12.20,.032,1.64);
  box(base,mat(0x6e4742,.52,.18),-12.20,FORE_Y+1.54,12.20,.96,.22,.06);
  signPlane(base,.86,1.02,-12.20,FORE_Y+.94,12.235,0,(g,cw,ch)=>{
    g.fillStyle="#dfd7c6";g.fillRect(0,0,cw,ch);
    g.fillStyle="#6c2a26";g.fillRect(0,0,cw,54);
    g.fillStyle="#f4e6c8";g.font=`700 26px "Noto Serif TC",serif`;g.textAlign="center";
    g.fillText("東華三院",cw/2,36);
    g.fillStyle="#42362c";for(let r=0;r<10;r++)g.fillRect(24,78+r*22,cw-48,5);
  },256,320,{rough:.52,metal:.08});

  // =========================================================================
  // 5. FORECOURT BAMBOO BALUSTERS, GREEN TILE COPING, IRON FRETWORK GATES & PORCH FENCES
  // =========================================================================
  const bambooKnuckle=mat(0x226852,.32,.08);
  function bambooBay(x0,z0,x1,z1,yBot,yTop,count){
    const dx=x1-x0,dz=z1-z0;
    for(let i=0;i<count;i++){
      const t=(i+.5)/count;
      const bx=x0+dx*t,bz=z0+dz*t;
      tube(base,tileGreenBright,bx,(yBot+yTop)/2,bz,.044,yTop-yBot);
      for(const f of [.28,.52,.76])tube(base,bambooKnuckle,bx,yBot+(yTop-yBot)*f,bz,.054,.04);
    }
  }
  bambooBay(-14.75,16.58,-12.65,16.58,FORE_Y+.60,FORE_Y+1.50,7);
  bambooBay(-12.25,16.58,-10.15,16.58,FORE_Y+.60,FORE_Y+1.50,7);
  for(let b=0;b<4;b++){
    const bx0=-6.28+b*2.02;
    bambooBay(bx0,16.56,bx0+1.74,16.56,FORE_Y+.60,FORE_Y+1.50,6);
  }
  bambooBay(5.68,16.50,7.62,16.46,FORE_Y+.60,FORE_Y+1.50,6);
  bambooBay(8.02,16.44,9.96,16.38,FORE_Y+.60,FORE_Y+1.50,6);
  bambooBay(10.42,15.88,11.02,14.12,FORE_Y+.60,FORE_Y+1.50,5);
  bambooBay(11.42,13.56,13.02,13.12,FORE_Y+.60,FORE_Y+1.50,5);

  function copingTiles(x0,z0,x1,z1,y){
    const len=Math.hypot(x1-x0,z1-z0),n=Math.max(4,Math.round(len/.26));
    const ang=Math.atan2(z0-z1,x1-x0);
    for(let i=0;i<=n;i++){
      const t=i/n,tx=x0+(x1-x0)*t,tz=z0+(z1-z0)*t;
      box(base,tileGreenBright,tx,y,tz,.14,.12,.64,ang);
    }
  }
  copingTiles(-15.25,16.58,-9.90,16.58,FORE_Y+1.86);
  copingTiles(-6.60,16.56,2.00,16.52,FORE_Y+1.86);
  copingTiles(5.35,16.48,10.22,16.35,FORE_Y+1.86);
  copingTiles(10.22,16.35,11.16,13.69,FORE_Y+1.86);
  copingTiles(11.16,13.69,13.29,13.05,FORE_Y+1.86);

  function openFretGate(px,pz,side){
    const gw=.96,gh=2.05,ang=side>0?-1.22:1.22;
    const gx=px+side*(.08+Math.cos(ang)*gw/2),gz=pz-Math.abs(Math.sin(ang))*gw/2;
    box(base,redIron,gx,FORE_Y+gh/2+.06,gz,gw,.06,.05,ang);
    box(base,redIron,gx,FORE_Y+gh+.04,gz,gw,.06,.05,ang);
    box(base,redIron,gx,FORE_Y+.08,gz,gw,.06,.05,ang);
    for(const u of [-.42,-.18,0,.18,.42]){
      const ux=gx+Math.cos(ang)*u,uz=gz-Math.sin(ang)*u;
      box(base,redIron,ux,FORE_Y+gh/2+.05,uz,.035,gh,.04,ang);
    }
    box(base,goldLacquer,gx,FORE_Y+gh*.55,gz,.48,.48,.055,ang);
  }
  openFretGate(-9.05,16.55,1); openFretGate(-7.45,16.55,-1);
  openFretGate(2.85,16.52,1);  openFretGate(4.50,16.52,-1);

  // Red Ornate Iron Spear-Head Porch Fences (calibrated so spear tips sit neatly BELOW the plaques!)
  function porchFence(xL,xR,z,gapL,gapR){
    box(base,whiteIron,(xL+xR)/2,PORCH_Y+1.94,z,xR-xL,.07,.06);
    const nSpears=Math.round((xR-xL)/.18);
    for(let i=0;i<=nSpears;i++){
      const sx=xL+(xR-xL)*i/nSpears;
      box(base,redIron,sx,PORCH_Y+2.12,z,.042,.30,.042);
      box(base,redIron,sx,PORCH_Y+2.30,z,.022,.09,.022);
    }
    for(const [a,b] of [[xL,gapL],[gapR,xR]]){
      if(b-a<.25)continue;
      box(base,whiteIron,(a+b)/2,PORCH_Y+.14,z,b-a,.08,.06);
      const nb=Math.max(3,Math.round((b-a)/.18));
      for(let j=0;j<=nb;j++)box(base,whiteIron,a+(b-a)*j/nb,PORCH_Y+1.04,z,.032,1.82,.032);
    }
  }
  porchFence(-12.60,-3.90,10.22,-9.35,-7.15);
  porchFence(1.05,6.20,10.28,2.60,4.65);
  porchFence(8.40,13.50,10.32,9.95,11.95);

  function eaveTrim(x0,x1,y,z){
    const w=x1-x0,cx=(x0+x1)/2;
    box(roof,crimsonWood,cx,y-.18,z-.10,w,.26,.09);
    const n=Math.round(w/.28);
    for(let i=0;i<=n;i++){
      const tx=x0+w*i/n;
      box(roof,tileGreenBright,tx,y+.02,z,.14,.14,.22);
    }
  }
  eaveTrim(-15.05,-1.40,5.12,11.42);
  eaveTrim(-15.65,-1.55,5.72,-13.85);
  eaveTrim(0.60,6.68,4.94,11.32);
  eaveTrim(7.92,14.12,4.92,11.30);

  // =========================================================================
  // 6. MAN MO TEMPLE OPEN INTERIOR: 擋中 SCREEN DOOR, PLAQUES, LANTERNS, BELL & DETAILED MAIN ALTAR
  // =========================================================================
  box(body,crimsonWood,-8.24,PORCH_Y+1.65,6.20,2.50,3.30,.14);
  for(const s of [-1,1]){
    box(body,goldLacquer,-8.24+s*.56,PORCH_Y+2.05,6.28,.88,1.52,.04);
    box(body,goldLacquer,-8.24+s*.56,PORCH_Y+.78,6.28,.88,.84,.04);
    box(body,goldLacquer,-8.24+s*.56,PORCH_Y+2.05,6.12,.88,1.52,.04);
  }
  const colGreen=mat(0x18563f,.50,.08);
  for(const s of [-1,1]){
    tube(body,colGreen,-8.24+s*1.58,PORCH_Y+2.10,6.35,.20,4.20);
    tube(body,granite,-8.24+s*1.58,PORCH_Y+.16,6.35,.28,.32);
    box(body,goldLacquer,-8.24+s*1.32,PORCH_Y+1.72,6.44,.32,2.75,.06);
  }
  // Famous Interior Plaques above 擋中 Screen Door (visible from front doorway & interior!)
  signPlane(body,2.35,0.72,-8.24,PORCH_Y+3.64,6.34,0,(g,cw,ch)=>{
    g.fillStyle="#8a1b1d";g.fillRect(0,0,cw,ch);
    g.strokeStyle="#cfa244";g.lineWidth=14;g.strokeRect(10,10,cw-20,ch-20);
    g.fillStyle="#18120e";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 84px "Noto Serif TC",serif`;
    [..."帝德同沾"].forEach((ch0,i)=>g.fillText(ch0,cw-100-i*145,ch/2+4));
  },640,200,{rough:.46,metal:.18});
  signPlane(body,2.65,0.74,-8.24,PORCH_Y+4.46,6.36,0,(g,cw,ch)=>{
    g.fillStyle="#9b7832";g.fillRect(0,0,cw,ch);
    g.strokeStyle="#d9b456";g.lineWidth=14;g.strokeRect(10,10,cw-20,ch-20);
    g.fillStyle="#1a140d";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 82px "Noto Serif TC",serif`;
    [..."神威普佑"].forEach((ch0,i)=>g.fillText(ch0,cw-105-i*145,ch/2+4));
  },640,200,{rough:.42,metal:.34});

  for(const cx of [-11.35,-5.15])for(const cz of [-2.25,2.00]){
    tube(body,granite,cx,PORCH_Y+.22,cz,.30,.44);
    tube(body,colGreen,cx,PORCH_Y+2.75,cz,.22,4.70);
  }

  // Two Tiers of Glowing Amber Hanging Temple Lanterns (長明燈)
  const nightGlowMeshes=[];
  function addLantern(x,y,z,r=.14,h=.26){
    const m=new T.Mesh(new T.CylinderGeometry(r*.88,r*.78,h,10),lanternGlow);
    m.position.set(x,y,z);base.add(m);nightGlowMeshes.push(m);
    box(base,crimsonWood,x,y+h/2+.02,z,r*1.8,.04,r*1.8);
    box(base,crimsonWood,x,y-h/2-.02,z,r*1.6,.04,r*1.6);
    box(base,redTagMat,x,y-h/2-.16,z,.05,.22,.015);
  }
  for(const lx of [-10.55,-5.95]){
    box(base,crimsonWood,lx,PORCH_Y+1.65,-.10,.16,.08,3.60);
    box(base,crimsonWood,lx,PORCH_Y+1.05,-.10,.16,.08,3.60);
    for(const lz of [-1.5,-0.9,-0.3,0.3,0.9,1.5]){
      addLantern(lx,PORCH_Y+1.45,lz,.10,.20);
      addLantern(lx,PORCH_Y+0.86,lz,.10,.20);
    }
  }
  for(const [lx,lz] of [[-10.1,10.5],[-6.4,10.5],[2.1,10.5],[5.1,10.5],[9.5,10.5],[12.4,10.5]]){
    addLantern(lx,4.35,lz,.19,.34);
  }

  // Historic 1847 Bronze Bell & Drum Frame in Front Hall East Alcove (ref 20_2026_08.jpg)
  box(base,darkWood,-12.5,PORCH_Y+1.20,5.2,.12,2.40,.12);
  box(base,darkWood,-11.3,PORCH_Y+1.20,5.2,.12,2.40,.12);
  box(base,darkWood,-11.9,PORCH_Y+2.36,5.2,1.45,.14,.16);
  tube(base,bronzeDark,-11.9,PORCH_Y+1.55,5.2,.30,.72,.20);
  const drum=new T.Mesh(new T.CylinderGeometry(.42,.42,.52,16),crimsonWood);
  drum.rotation.x=pi/2;drum.position.set(-10.5,PORCH_Y+1.62,5.2);base.add(drum);
  box(base,darkWood,-10.5,PORCH_Y+.65,5.2,.82,1.25,.60);

  // Rich Ornate Rear Main Altar Shrine (文昌帝君 / 關聖帝君神龕, visible in courtyard view!)
  box(base,crimsonWood,-8.62,REAR_Y+1.85,-11.2,8.40,3.70,1.45);
  // Gilded carved shrine pilasters & triple arched altar niches
  for(const sx of [-11.8,-9.9,-7.3,-5.4]){
    box(base,goldLacquer,sx,REAR_Y+1.85,-10.42,.26,3.45,.20);
  }
  box(base,goldLacquer,-8.62,REAR_Y+3.45,-10.38,7.20,.32,.26);
  box(base,crimsonWood,-8.62,REAR_Y+3.12,-10.36,6.80,.36,.20);
  // Rich painted gilded altar backdrop canvas inside the shrine niches (replaces plain yellow box!)
  signPlane(base,6.20,2.45,-8.62,REAR_Y+1.92,-10.34,0,(g,cw,ch)=>{
    const bg=g.createLinearGradient(0,0,0,ch);
    bg.addColorStop(0,"#5e1416");bg.addColorStop(.55,"#7e1d1c");bg.addColorStop(1,"#3e0e10");
    g.fillStyle=bg;g.fillRect(0,0,cw,ch);
    // Ornate carved golden shrine screen frame & triple bay partitions
    g.strokeStyle="#dfb24c";g.lineWidth=12;g.strokeRect(10,10,cw-20,ch-20);
    g.lineWidth=8;
    for(const bx of [cw*.33,cw*.67]){
      g.beginPath();g.moveTo(bx,10);g.lineTo(bx,ch-10);g.stroke();
    }
    // Gilded deity canopy silhouette & golden horizontal altar plaque "文謨武烈" (authentic historical plaque in 22_monument_sign_2012.jpg!)
    g.fillStyle="#8a1a1c";g.fillRect(cw*.28,22,cw*.44,58);
    g.strokeStyle="#e5be58";g.lineWidth=5;g.strokeRect(cw*.28,22,cw*.44,58);
    g.fillStyle="#f2d276";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 40px "Noto Serif TC",serif`;
    [..."文謨武烈"].forEach((ch0,i)=>g.fillText(ch0,cw*.66-i*cw*.105,52));
    // Two solemn gold-framed deity niches (Man Cheong & Mo Tai)
    for(const nx of [cw*.26,cw*.74]){
      g.fillStyle="#d8a944";
      g.beginPath();g.arc(nx,ch*.52,36,pi,0);g.lineTo(nx+36,ch*.88);g.lineTo(nx-36,ch*.88);g.closePath();g.fill();
      g.fillStyle="#78191a";g.fillRect(nx-24,ch*.50,48,ch*.34);
    }
  },640,280,{rough:.44,metal:.24,emissive:0x6e3610,emissiveIntensity:.45});
  // Main offering table with carved gold apron, red candlesticks & small brass censer
  box(base,crimsonWood,-8.62,REAR_Y+.58,-7.8,5.20,1.16,1.20);
  box(base,goldLacquer,-8.62,REAR_Y+1.18,-7.8,5.32,.10,1.28);
  box(base,goldLacquer,-8.62,REAR_Y+.72,-7.18,4.60,.52,.06);
  for(const cx of [-10.4,-6.8]){
    tube(base,brassMat,cx,REAR_Y+1.46,-7.6,.07,.48,.05);
    box(base,lanternGlow,cx,REAR_Y+1.78,-7.6,.06,.16,.06);
  }
  // Hanging ceremonial gilded altar lanterns flanking the rear hall
  for(const lx of [-10.8,-6.4]) addLantern(lx,REAR_Y+3.35,-6.2,.20,.36);

  // =========================================================================
  // 7. VIRTUE COURT LADDER STREET WINDOWS & SIGNATURE RED OCTAGONAL WINDOW
  //    Mounted cleanly proud of Ladder Street walls & in exact lantern tower frame!
  // =========================================================================
  // 7A. Iconic Red-Framed Octagonal Mullioned Clerestory Window (ref 12_roofs_2011.jpg & 13_virtue_court_2017.jpg)
  const octGrp=new T.Group();
  octGrp.position.set(14.55,8.72,-3.45);
  octGrp.rotation.y=vcNorm-pi/2; // +X faces directly out toward Ladder Street!
  const fX=2.84; // proud of the white gable face (half-width 2.80 m)!
  // Dark interior octagonal window recess plate
  const octPlate=new T.Mesh(new T.CylinderGeometry(1.00,1.00,.08,8),darkInterior);
  octPlate.rotation.z=pi/2;octPlate.rotation.x=pi/8;
  octPlate.position.set(fX,0,0);
  octGrp.add(octPlate);
  // Crisp crimson-red outer octagonal frame (8 segments) + 2 vertical & 2 horizontal mullions (3x3 grille!)
  const oR=1.02;
  const oPts=Array.from({length:8},(_,i)=>[oR*Math.cos(pi/8+i*pi/4),oR*Math.sin(pi/8+i*pi/4)]);
  function octBar(y0,z0,y1,z1,th=.12){
    const p0=new T.Vector3(fX+.06,y0,z0),p1=new T.Vector3(fX+.06,y1,z1);
    const dir=p1.clone().sub(p0);
    const bar=new T.Mesh(new T.BoxGeometry(.14,dir.length(),th),crimsonWood);
    bar.position.copy(p0).lerp(p1,.5);
    bar.quaternion.setFromUnitVectors(upV,dir.normalize());
    octGrp.add(bar);
  }
  for(let i=0;i<8;i++)octBar(oPts[i][1],oPts[i][0],oPts[(i+1)%8][1],oPts[(i+1)%8][0],.12);
  for(const o of [-.34,.34]){
    octBar(-.92,o,.92,o,.075);
    octBar(o,-.92,o,.92,.075);
  }
  body.add(octGrp);

  // 7B. Chamfered-Corner Green Bamboo-Baluster Windows along Virtue Court's Stepped Ladder Street Wall (ref 12_roofs_2011.jpg!)
  const wU_x=Math.cos(vcNorm),wU_z=-Math.sin(vcNorm);
  for(const [wx,wy,wz,ww,wh] of [
    [18.20,4.25,-2.35,1.65,1.02],
    [19.55,6.10,-6.95,2.20,1.22],
  ]){
    // Project cleanly proud of stepped white parapet wall (outward +0.28 m along vcNorm!)
    const px=wx+.28*snV,pz=wz+.28*cnV;
    box(body,graniteDark,px,wy,pz,ww+.22,wh+.22,.20,vcNorm);
    box(body,darkInterior,px+.06*snV,wy,pz+.06*cnV,ww,wh,.14,vcNorm);
    const dx=wU_x*ww*.44,dz=wU_z*ww*.44;
    bambooBay(px-dx+.12*snV,pz-dz+.12*cnV,px+dx+.12*snV,pz+dz+.12*cnV,wy-wh/2+.06,wy+wh/2-.06,Math.round(ww*4.5));
  }

  // =========================================================================
  // 8. REAL EVIDENCE-BACKED HOLLYWOOD ROAD & LADDER STREET PERMANENT SIGNAGE (in scenery group!)
  // =========================================================================
  function hkStreetSign(x,y,z,rotY,en,zh,nums=""){
    tube(ground,metal(0x6c7276,.35),x,y/2,z,.032,y);
    box(ground,mat(0x282b2d,.55,.2),x,y+.18,z,1.18,.44,.045,rotY);
    signPlane(ground,1.12,.38,x+.028*Math.sin(rotY),y+.18,z+.028*Math.cos(rotY),rotY,(g,cw,ch)=>{
      g.fillStyle="#f1f0ea";g.fillRect(0,0,cw,ch);
      g.strokeStyle="#1a1c1d";g.lineWidth=10;g.strokeRect(8,8,cw-16,ch-16);
      g.fillStyle="#151718";g.textAlign="center";
      g.font="700 42px system-ui,sans-serif";g.fillText(en,cw/2,58);
      g.font=`700 56px "Noto Sans TC","PingFang HK",sans-serif`;g.fillText(zh,cw/2,126);
      if(nums){g.font="600 24px system-ui,sans-serif";g.fillText(nums,cw*.15,126);}
    },512,176,{rough:.42,metal:.05});
  }
  hkStreetSign(13.65,2.45,15.85,0.42,"Ladder Street","樓梯街");
  hkStreetSign(-15.8,2.55,20.30,0.0,"Hollywood Road","荷李活道","124-130");

  // Purple Central & Western Heritage Trail Monolith (古董街 荷李活道, ref 02 & 07)
  box(ground,mat(0x6d3559,.56,.12),10.25,1.22,19.35,.52,2.20,.14,0.12);
  signPlane(ground,.46,1.90,10.25+.076*Math.sin(0.12),1.28,19.35+.076*Math.cos(0.12),0.12,(g,cw,ch)=>{
    g.fillStyle="#73345b";g.fillRect(0,0,cw,ch);
    g.fillStyle="#e8dce3";g.font=`700 32px "Noto Serif TC",serif`;g.textAlign="center";
    [..."荷李活道"].forEach((ch0,i)=>g.fillText(ch0,cw*.66,64+i*42));
    [..."古董街"].forEach((ch0,i)=>g.fillText(ch0,cw*.34,80+i*42));
    g.fillStyle="rgba(232,220,227,0.5)";for(let r=0;r<6;r++)g.fillRect(24,280+r*20,cw-48,4);
  },180,480,{rough:.48,metal:.08});

  // Classic Hong Kong Red Cast-Iron Fire Hydrant at NW Steps Corner (ref 07_ladder_corner_2020.jpg)
  const hydRed=mat(0x9a1e1c,.44,.22);
  tube(ground,hydRed,12.15,.50,18.95,.14,.82);
  tube(ground,hydRed,12.15,.94,18.95,.16,.12);
  const hydCap=new T.Mesh(new T.SphereGeometry(.14,12,8),hydRed);
  hydCap.position.set(12.15,1.00,18.95);ground.add(hydCap);
  box(ground,hydRed,12.15,.68,18.95,.36,.12,.12);

  // One-Way Blue Arrow & 7m Length-Limit Traffic Sign (with authentic truck + 7m glyph, ref 02 & 08)
  tube(ground,metal(0x7c8286,.38),10.85,1.72,20.55,.04,3.40);
  signPlane(ground,.52,.66,10.85,2.45,20.60,0.08,(g,cw,ch)=>{
    g.fillStyle="#1859a8";g.fillRect(0,0,cw,ch);
    g.strokeStyle="#ffffff";g.lineWidth=10;g.strokeRect(8,8,cw-16,ch-16);
    g.fillStyle="#ffffff";
    g.beginPath();g.moveTo(cw/2,26);g.lineTo(cw*.78,92);g.lineTo(cw*.60,92);g.lineTo(cw*.60,ch-28);
    g.lineTo(cw*.40,ch-28);g.lineTo(cw*.40,92);g.lineTo(cw*.22,92);g.closePath();g.fill();
  },160,200,{rough:.38,metal:.08});
  signPlane(ground,.66,.66,10.85,3.16,20.60,0.08,(g,cw,ch)=>{
    g.clearRect(0,0,cw,ch);
    g.fillStyle="#f2f1eb";g.beginPath();g.arc(cw/2,ch/2,cw*.46,0,pi*2);g.fill();
    g.strokeStyle="#c4211e";g.lineWidth=24;g.beginPath();g.arc(cw/2,ch/2,cw*.40,0,pi*2);g.stroke();
    // Truck silhouette + "← 7 m →" restriction marking (ref 02_facade_2022_01.jpg)
    g.fillStyle="#1a1c1e";
    g.fillRect(cw*.26,ch*.34,cw*.34,ch*.16);g.fillRect(cw*.60,ch*.40,cw*.14,ch*.10);
    g.beginPath();g.arc(cw*.35,ch*.52,10,0,pi*2);g.arc(cw*.65,ch*.52,10,0,pi*2);g.fill();
    g.font="700 34px system-ui,sans-serif";g.textAlign="center";g.fillText("7m",cw/2,ch*.76);
  },192,192,{rough:.42,metal:.06});
  // Make the circular 7m traffic sign transparent outside circle
  const sign7=ground.children[ground.children.length-1];
  if(sign7?.material){sign7.material.transparent=true;sign7.material.alphaTest=0.5;}

  // Street Lamp Post at NW corner (ref 07_ladder_corner_2020.jpg)
  tube(ground,metal(0x6b7278,.40),13.35,3.45,16.85,.08,6.90,.055);
  beam(ground,metal(0x6b7278,.40),[13.35,6.75,16.85],[12.35,6.95,18.05],.07,.07);
  box(ground,metal(0x555c62,.36),12.25,6.96,18.18,.44,.14,.24,.6);

  // Hollywood Road Road Markings (white dashed centerline & yellow double lines)
  for(let x=-22;x<=16;x+=4.2){
    box(ground,mat(0xdad8cf,.88,.01),x,.02,25.2,2.1,.015,.16,-.06);
  }
  for(const off of [0,.18]){
    beam(ground,mat(0xd8b236,.85,.01),[11.5,.025,21.5+off],[17.8,.95,8.0+off],.10,.02);
  }

  return {nightGlowMeshes};
};
