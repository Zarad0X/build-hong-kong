// Close exterior ("mapExterior") and single-model viewer share identical Blender sculpted
// heritage meshes, weathered Cantonese plaster/brick/tile shaders (materials.js), feathered
// Wan Chai streets & HK_PROPS.roadside (street.js), detailed G/F shops & HK_PROPS.garden
// courtyard foliage (shops.js), and verbatim photo-verified permanent calligraphy signage.
window.blueHouseDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,face,edge,body,base,roof,ground}=kit;
  const {
    whiteTrim,yellowTrim,ghostWall,greenGlaze,ceramicGlaze,redPaint,
    ironDark,steelBridge,gY,uFromX,BH_LO,BH_HI,
    bhFront,bhKingSing,ohCourt,
    corbelSpecs,balustradeSpecs,yellowPedimentSpecs,yellowSpandrelSpecs
  }=ctx;

  // Traditional HK Kai calligraphy stack (AR PL UKai HK on Linux + Kaiti TC supplied by loader.js kai.woff everywhere!)
  const KAI='"AR PL UKai HK","AR PL UKai TW","Kaiti TC","STKaiti","DFKai-SB","Noto Serif TC",serif';

  // ============================================================================
  // 1. APPLY WEATHERED GLSL FINISHES FIRST (before geometry/meshes compile!)
  // ============================================================================
  const matCtrl=window.blueHouseMaterials(kit,ctx);

  // ============================================================================
  // 2. INSTANTIATE ALL 7 REPRODUCIBLE BLENDER 5.2 HERITAGE MESH FACTORIES
  //    Mounted identically in BOTH mapExterior and viewer!
  // ============================================================================
  const huatuoCanopyGeo=window.blueHouseHuatuoCanopy(T);
  const ridgeOrnGeo=window.blueHouseRidgeOrnaments(T);
  const corbelGeo=window.blueHouseCorbelBracket(T);
  const balustradeGeo=window.blueHouseBalustrade(T);
  const transomUrnGeo=window.blueHouseTransomUrn(T);
  const yellowPedGeo=window.blueHouseYellowPediment(T);
  const yellowSpanGeo=window.blueHouseYellowSpandrel(T);

  // 2A. Wah To Hospital emerald-green glazed barrel-tile canopy + smooth curved white lime-plaster cove soffit +
  //     polychrome Shiwan ceramic ridge ornaments + twin transom vase urns!
  //     Mounted at yCanopy = 3.38 so green ridge top (3.96) sits cleanly 0.24 m BELOW y=4.26 white string course (01.jpg, 51.jpg & 52.jpg!)
  const uHT=3.45;
  const yCanopy=3.38;
  emit(base,greenGlaze,huatuoCanopyGeo,...bhKingSing.pt(uHT,yCanopy,0.02),1,1,1,bhKingSing.r);
  emit(base,ceramicGlaze,ridgeOrnGeo,...bhKingSing.pt(uHT,yCanopy,0.02),1,1,1,bhKingSing.r);
  // Smooth multi-segment curved white lime-plaster cove soffit tucked cleanly beneath the scalloped green drip tiles (51.jpg & 01.jpg!)
  {
    const coveProfile=[
      [0.02, yCanopy-0.14, 2.58],  // wall attachment above lintel
      [0.14, yCanopy-0.06, 2.68],  // inner concave plaster cove curve
      [0.32, yCanopy-0.01, 2.78],
      [0.58, yCanopy+0.005, 2.92], // smooth gently rising plaster underside
      [0.825, yCanopy+0.010, 3.02],// rounded bottom front corner of soffit (tucked just behind drip tiles!)
      [0.840, yCanopy+0.065, 3.03],// smooth vertical white lime-plaster eave fascia
      [0.835, yCanopy+0.140, 3.02],// top lip tucked snugly inside green tile deck
      [0.02, yCanopy+0.26, 2.55],  // upper hidden roof backing line
    ];
    const nP=coveProfile.length;
    const pos=[],idx=[];
    // Left & right profile loops along splayed hip width
    for(const side of [-1,1]){
      for(const [d,y,hw] of coveProfile){
        pos.push(...bhKingSing.pt(uHT+side*hw,y,d));
      }
    }
    // Smooth continuous swept cove surface across canopy width
    for(let i=0;i<nP;i++){
      const j=(i+1)%nP;
      idx.push(i,j,nP+j, i,nP+j,nP+i);
    }
    // Smooth plastered splayed end caps (visible right beside T-sign in 51.jpg!)
    const v2=coveProfile.map(([d,y])=>new T.Vector2(d,y));
    const capTris=T.ShapeUtils.triangulateShape(v2,[]);
    for(const [a,b,c] of capTris){
      idx.push(a,c,b);               // left cap
      idx.push(nP+a,nP+b,nP+c);      // right cap
    }
    const coveGeo=new T.BufferGeometry();
    coveGeo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    coveGeo.setIndex(idx);
    coveGeo.computeVertexNormals();
    const coveMesh=new T.Mesh(coveGeo,whiteTrim);
    coveMesh.castShadow=coveMesh.receiveShadow=true;
    base.add(coveMesh);
  }
  // Twin carved white vase balusters centered cleanly in front of the bright glazed transoms (01.jpg!)
  for(const s of [-1,1]){
    emit(base,whiteTrim,transomUrnGeo,...bhKingSing.pt(uHT+s*1.72,2.18,0.10),1,1,1,bhKingSing.r);
  }

  // 2B. Cantilevered concrete balcony ogee corbel brackets (40 instances across all 4 tiers!)
  for(const sp of corbelSpecs){
    emit(body,whiteTrim,corbelGeo,...sp.e.pt(sp.u,sp.y,sp.t),1,1,sp.scaleD,sp.e.r);
  }

  // 2C. Grade I wrought-iron geometric balcony balustrades (24 instances across 1/F-3/F!)
  for(const sp of balustradeSpecs){
    emit(body,sp.mat,balustradeGeo,...sp.e.pt(sp.u,sp.y,sp.t),sp.sx,1,1,sp.e.r);
  }

  // 2D. Yellow House Nos. 6 & 8 triangular gabled entrance pediments (2 instances) & 2/F Art Deco spandrels (4 instances)
  for(const sp of yellowPedimentSpecs){
    emit(body,yellowTrim,yellowPedGeo,...sp.e.pt(sp.u,sp.y,sp.t),1,1,1,sp.e.r);
  }
  for(const sp of yellowSpandrelSpecs){
    emit(body,yellowTrim,yellowSpanGeo,...sp.e.pt(sp.u,sp.y,sp.t),1,1,1,sp.e.r);
  }

  // ============================================================================
  // 3. FEATHERED STREETS, ROADSIDE FURNITURE, G/F SHOPS & HK_PROPS.garden FOLIAGE
  // ============================================================================
  const streetCtrl=window.blueHouseStreet(kit,ctx);
  window.blueHouseShops(kit,ctx);

  // ============================================================================
  // 4. CANVAS-PAINTED REAL PERMANENT SIGNAGE, PLAQUES & HISTORIC T-SHAPED STREET SIGN
  //    Every single character verified verbatim in 2018-2026 dated photographs!
  //    Bold Kai calligraphy composited from single-pass offscreen render (ZERO duplicate fillText!)
  // ============================================================================
  function signPlate(parent,e,u,y,t,w,h,paint,rough=.50,metalness=.05,dep=0.042,cw=512){
    const ch=Math.max(128,Math.min(1024,Math.round(cw*h/w)));
    const tex=hk.canvas(cw,ch,paint);tex.anisotropy=8;
    const m=new T.MeshStandardMaterial({map:tex,roughness:rough,metalness});
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,dep),m);
    mesh.position.set(...e.pt(u,y,t));
    mesh.rotation.y=e.r;
    mesh.castShadow=mesh.receiveShadow=true;
    parent.add(mesh);
    return mesh;
  }

  // Render Kai text ONCE onto an offscreen canvas, then stamp onto target canvas at slight radial
  // offsets to give authentic bold brush stroke weight (keeps wording() extraction 100% clean!).
  function stampBoldText(c,W,H,drawOnce,rad=2.2,offsets=null){
    const tmp=document.createElement("canvas");tmp.width=W;tmp.height=H;
    drawOnce(tmp.getContext("2d"),W,H);
    const pts=offsets||[[-rad,0],[rad,0],[0,-rad],[0,rad],[-rad*.7,-rad*.7],[rad*.7,rad*.7],[-rad*.7,rad*.7],[rad*.7,-rad*.7],[0,0]];
    for(const [dx,dy] of pts) c.drawImage(tmp,dx,dy);
  }

  function drawVertText(c,chars,cx,y0,y1,font,color="#141414"){
    c.fillStyle=color;c.font=font;c.textAlign="center";c.textBaseline="middle";
    const step=(y1-y0)/Math.max(1,chars.length-1);
    for(let i=0;i<chars.length;i++) c.fillText(chars[i],cx,y0+i*step);
  }

  // --- 4A. Wah To Hospital Pinkish Granite Stone Lintel: 院醫陀華 (reads right-to-left, 01.jpg 2021 & 52.jpg 2025!) ---
  // Warm pinkish-rose Hong Kong granite tablet (帶粉紅的麻石) framed in warm cream surround; unverifiable tiny margin marks as stone flecks!
  signPlate(base,bhKingSing,uHT,3.06,0.165,2.42,0.54,(c,W,H)=>{
    c.fillStyle="#ddd5c8";c.fillRect(0,0,W,H);
    c.strokeStyle="#e7e0d4";c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);
    // Distinct warm pinkish-rose weathered Hong Kong granite tablet (01.jpg!)
    c.fillStyle="#c49d90";c.fillRect(16,16,W-32,H-32);
    const q=hk.rng(11);
    for(let i=0;i<520;i++){
      const pick=i%4;
      c.fillStyle=pick===0?`rgba(156,102,88,${0.08+q()*0.10})`:(pick===1?`rgba(232,202,190,${0.08+q()*0.10})`:(pick===2?`rgba(182,132,118,${0.08+q()*0.10})`:`rgba(72,54,48,${0.05+q()*0.07})`));
      c.fillRect(16+q()*(W-32),16+q()*(H-32),4+q()*14,3+q()*7);
    }
    // Subtle dark rainwater shading across top of pinkish granite slab
    const gr=c.createLinearGradient(0,16,0,H*0.44);
    gr.addColorStop(0,"rgba(76,52,46,.20)");gr.addColorStop(1,"rgba(76,52,46,0)");
    c.fillStyle=gr;c.fillRect(16,16,W-32,H*0.44);
    // Bold traditional Kai carved calligraphy: 院 醫 陀 華 (verified verbatim in 01.jpg!)
    stampBoldText(c,W,H,g=>{
      g.fillStyle="#1a1614";g.font=`900 84px ${KAI}`;g.textAlign="center";g.textBaseline="middle";
      ["院","醫","陀","華"].forEach((ch,i)=>g.fillText(ch,W*(0.175+i*0.215),H*0.53));
    },2.8);
    // Subtle non-text weathered vertical inscription flecks on right margin & faded left colophon mark (matches 01.jpg!)
    c.fillStyle="rgba(48,36,32,.46)";
    for(let k=0;k<9;k++){
      c.fillRect(W*0.922+(q()-0.5)*3,H*(0.17+k*0.074),7+q()*5,5+q()*4);
      c.fillRect(W*0.928+(q()-0.5)*4,H*(0.185+k*0.074),4+q()*4,4+q()*3);
    }
    c.fillStyle="rgba(78,46,38,.44)";
    for(let k=0;k<3;k++) c.fillRect(W*0.048,H*(0.52+k*0.085),9,6);
  },.76,.02,0.05,768);

  // --- 4B. Twin Carved Stone Column Couplets flanking Wah To Hospital with warm REDDISH-BROWN ground & red bat capitals (01.jpg!) ---
  for(const cp of [
    {u:uHT-1.12,text:"香江崇永祀惠及南天"},
    {u:uHT+1.12,text:"譙縣表良醫名高東漢"},
  ]){
    signPlate(base,bhKingSing,cp.u,1.72,0.275,0.28,2.08,(c,W,H)=>{
      c.fillStyle="#ddd4c6";c.fillRect(0,0,W,H);
      // Bold deep reddish-brown / mahogany-maroon recessed border (01.jpg!)
      c.strokeStyle="#6e231c";c.lineWidth=18;c.strokeRect(9,9,W-18,H-18);
      // Warm weathered reddish-brown / dusty terracotta-rose stone ground (紅褐色底, 01.jpg!)
      c.fillStyle="#ae7b6c";c.fillRect(18,18,W-36,H-36);
      const q=hk.rng(cp.u>3.45?22:23);
      for(let i=0;i<260;i++){
        const p=i%3;
        c.fillStyle=p===0?`rgba(128,58,44,${0.10+q()*0.12})`:(p===1?`rgba(206,162,146,${0.09+q()*0.10})`:`rgba(94,42,32,${0.08+q()*0.10})`);
        c.fillRect(18+q()*(W-36),18+q()*(H-36),14+q()*16,10+q()*14);
      }
      // Richer reddish-brown inner edge vignette along the couplet tablet perimeter (01.jpg!)
      c.strokeStyle="rgba(116,44,34,.42)";c.lineWidth=12;c.strokeRect(24,24,W-48,H-48);
      // Intricate traditional dark-red painted auspicious bat & cloud-scroll capital motif (柱頭蝙蝠卷草紋, 01.jpg!)
      c.fillStyle="#7c2820";c.fillRect(22,22,W-44,H*0.096);
      c.strokeStyle="#5c1a14";c.lineWidth=5;c.strokeRect(22,22,W-44,H*0.096);
      c.fillStyle="#982c22";
      const bx=W/2, by=H*0.070;
      c.beginPath();
      c.moveTo(bx,by-H*0.018);
      c.quadraticCurveTo(bx+W*0.18,by-H*0.036,bx+W*0.36,by-H*0.014);
      c.quadraticCurveTo(bx+W*0.32,by+H*0.022,bx+W*0.20,by+H*0.012);
      c.quadraticCurveTo(bx+W*0.12,by+H*0.028,bx,by+H*0.018);
      c.quadraticCurveTo(bx-W*0.12,by+H*0.028,bx-W*0.20,by+H*0.012);
      c.quadraticCurveTo(bx-W*0.32,by+H*0.022,bx-W*0.36,by-H*0.014);
      c.quadraticCurveTo(bx-W*0.18,by-H*0.036,bx,by-H*0.018);
      c.closePath();c.fill();
      c.strokeStyle="#e0be7c";c.lineWidth=3.5;
      for(const s of [-1,1]){
        c.beginPath();c.arc(bx+s*W*0.18,by-H*0.004,W*0.06,0,pi*1.5);c.stroke();
        c.beginPath();c.arc(bx+s*W*0.30,by+H*0.024,W*0.04,0,pi*2);c.stroke();
      }
      c.fillStyle="#6e231c";c.fillRect(22,H*0.120,W-44,5);
      // Engraved crisp dark-ink Kai calligraphy couplet text
      stampBoldText(c,W,H,g=>{
        drawVertText(g,cp.text.split(""),W/2,H*0.175,H*0.925,`700 86px ${KAI}`,"#181310");
      },2.0);
    },.74,.02,0.03);
  }

  // --- 4C. Vertical Calligraphy Signboard: 林鎮顯醫館 (林祖授男) grounded to sidewalk & mitered FLUSH to corner arris (01.jpg, 51.jpg, 52.jpg!) ---
  // Mounted flush (t=0.016, dep=0.026) at u=7.00, w=1.82 -> right edge at u=7.91 wraps right to exact [-1.92, 16.81] arris with ZERO blue gap!
  signPlate(base,bhKingSing,7.00,1.41,0.016,1.82,2.90,(c,W,H)=>{
    // Lower charcoal-grey painted plinth base extends solidly all the way down to the sidewalk (01.jpg & 52.jpg!)
    c.fillStyle="#242628";c.fillRect(0,0,W,H);
    const q=hk.rng(41);
    for(let i=0;i<140;i++){c.fillStyle=`rgba(135,130,120,${q()*0.09})`;c.fillRect(q()*W,H*0.78+q()*H*0.22,18,10);}
    // White lime-painted signboard upper field (y=0..79% of height)
    c.fillStyle="#ece7dc";c.fillRect(14,14,W-28,H*0.77);
    c.strokeStyle="#19191b";c.lineWidth=14;c.strokeRect(14,14,W-28,H*0.77);
    for(let i=0;i<200;i++){c.fillStyle=`rgba(115,106,94,${q()*0.07})`;c.fillRect(14+q()*(W-28),14+q()*(H*0.77),18,12);}
    // Bold heavy traditional brush Kai calligraphy: 林鎮顯醫館 & 林祖授男 (01.jpg & 52.jpg!)
    stampBoldText(c,W,H,g=>{
      drawVertText(g,"林鎮顯醫館".split(""),W*0.44,H*0.135,H*0.70,`900 112px ${KAI}`,"#151412");
      drawVertText(g,"林祖授男".split(""),W*0.80,H*0.28,H*0.46,`700 38px ${KAI}`,"#1a1816");
    },3.0);
    // Authentic HOLLOW red-outlined triangular/diamond seal emblem with inner archaic seal strokes (51.jpg!)
    const sx=W*0.80, sy=H*0.175, sr=W*0.068;
    c.strokeStyle="#9a2620";c.lineWidth=5;
    c.beginPath();
    c.moveTo(sx,sy-sr*1.15);c.lineTo(sx+sr,sy+sr*0.85);c.lineTo(sx-sr,sy+sr*0.85);c.closePath();c.stroke();
    c.lineWidth=3;
    c.beginPath();
    c.moveTo(sx,sy-sr*0.65);c.lineTo(sx,sy+sr*0.65);
    c.moveTo(sx-sr*0.45,sy+sr*0.05);c.lineTo(sx+sr*0.45,sy+sr*0.05);
    c.moveTo(sx-sr*0.62,sy+sr*0.48);c.lineTo(sx+sr*0.62,sy+sr*0.48);
    c.stroke();
  },.58,.02,0.026,512);

  // --- 4D. Vertical Calligraphy Signboard: 陸麗燕跌打 grounded to sidewalk (01.jpg 2021!) ---
  signPlate(base,bhKingSing,uHT-2.66,1.41,0.018,0.86,2.90,(c,W,H)=>{
    c.fillStyle="#242628";c.fillRect(0,0,W,H);
    const q=hk.rng(42);
    for(let i=0;i<100;i++){c.fillStyle=`rgba(135,130,120,${q()*0.09})`;c.fillRect(q()*W,H*0.78+q()*H*0.22,18,10);}
    c.fillStyle="#ece7dc";c.fillRect(14,14,W-28,H*0.77);
    c.strokeStyle="#19191b";c.lineWidth=14;c.strokeRect(14,14,W-28,H*0.77);
    for(let i=0;i<160;i++){c.fillStyle=`rgba(115,106,94,${q()*0.07})`;c.fillRect(14+q()*(W-28),14+q()*(H*0.77),18,12);}
    stampBoldText(c,W,H,g=>{
      drawVertText(g,"陸麗燕跌打".split(""),W*0.50,H*0.135,H*0.70,`900 132px ${KAI}`,"#151412");
    },3.2);
  },.58,.02,0.05,512);

  // --- 4E. AUTHENTIC ONE-PIECE T-SHAPED CAST-IRON COLONIAL STREET SIGN: KING SING ST / 街星景 (49.jpg & 51.jpg!) ---
  // Single extruded T-shaped cast-iron plaque with continuous notched inner black border, 4 round bolts & rust patina!
  // Mounted at u=6.96, y=3.34 — cleanly BELOW the white canopy soffit & y=4.26 white string course!
  {
    const W_TOP=0.88, H_TOP=0.22, W_BOT=0.46, H_BOT=0.18;
    const hTot=H_TOP+H_BOT; // 0.40 m total height
    const xL=-W_TOP/2, xR=W_TOP/2, xbL=-W_BOT/2, xbR=W_BOT/2;
    const yT=hTot/2, yM=hTot/2-H_TOP, yB=-hTot/2;
    const tShape=new T.Shape();
    tShape.moveTo(xL,yT);
    tShape.lineTo(xR,yT);
    tShape.lineTo(xR,yM);
    tShape.lineTo(xbR,yM);
    tShape.lineTo(xbR,yB);
    tShape.lineTo(xbL,yB);
    tShape.lineTo(xbL,yM);
    tShape.lineTo(xL,yM);
    tShape.closePath();
    const tGeo=new T.ExtrudeGeometry(tShape,{depth:0.022,bevelEnabled:true,bevelThickness:0.004,bevelSize:0.004,bevelSegments:1});
    // Map planar front UVs cleanly onto [0..1] across full bounding box [xL..xR, yB..yT]
    const pos=tGeo.attributes.position, uvArr=new Float32Array(pos.count*2);
    for(let i=0;i<pos.count;i++){
      uvArr[i*2]=(pos.getX(i)-xL)/W_TOP;
      uvArr[i*2+1]=(pos.getY(i)-yB)/hTot;
    }
    tGeo.setAttribute("uv",new T.BufferAttribute(uvArr,2));
    const tTex=hk.canvas(512,256,(c,W,H)=>{
      const q=hk.rng(49);
      const ySplit=H*(H_TOP/hTot); // ~141 px
      const xSL=W*(0.5-W_BOT/(2*W_TOP)), xSR=W*(0.5+W_BOT/(2*W_TOP));
      // Aged ivory enamel background across the entire T shape
      c.fillStyle="#ebe4d2";c.fillRect(0,0,W,H);
      // Organic warm weathering & mottled enamel patina
      for(let i=0;i<320;i++){
        c.fillStyle=i%3?`rgba(135,105,65,${0.04+q()*0.07})`:`rgba(248,244,234,${0.06+q()*0.08})`;
        c.fillRect(q()*W,q()*H,8+q()*24,4+q()*14);
      }
      // Fine organic flaking iron-oxide rust strictly hugging the T outer cast-iron perimeter (49.jpg & 51.jpg!)
      const rustEdge=(rx,ry,rw,rh,n)=>{
        c.fillStyle="rgba(136,78,24,.38)";
        c.fillRect(rx,ry,rw,rh);
        for(let i=0;i<n;i++){
          const px=rx+q()*rw, py=ry+q()*rh, rw0=2+q()*6, rh0=1.5+q()*4.5;
          c.fillStyle=q()<0.50?`rgba(154,88,26,${0.28+q()*0.46})`:`rgba(88,46,16,${0.26+q()*0.44})`;
          c.fillRect(px-rw0/2,py-rh0/2,rw0,rh0);
        }
      };
      rustEdge(0,0,W,11,110);                  // top bar upper edge rust
      rustEdge(0,0,12,ySplit,70);              // left wing rust
      rustEdge(W-12,0,12,ySplit,70);           // right wing rust
      rustEdge(0,ySplit-11,xSL+10,12,70);      // left bottom wing rust
      rustEdge(xSR-10,ySplit-11,W-xSR+10,12,70);// right bottom wing rust
      rustEdge(xSL-2,ySplit,12,H-ySplit,65);   // stem left rust
      rustEdge(xSR-10,ySplit,12,H-ySplit,65);  // stem right rust
      rustEdge(xSL,H-11,xSR-xSL,11,75);        // stem bottom rust
      // ONE continuous stepped black inner border WITH notched concave quarter-circle corners (缺角內黑框, 49.jpg!)
      const p=18, r=12;
      c.strokeStyle="#1b1a18";c.lineWidth=11;c.lineJoin="miter";
      c.beginPath();
      c.moveTo(p+r,p);c.lineTo(W-p-r,p);
      c.quadraticCurveTo(W-p-r,p+r,W-p,p+r);
      c.lineTo(W-p,ySplit-p-r);
      c.quadraticCurveTo(W-p-r,ySplit-p-r,W-p-r,ySplit-p);
      c.lineTo(xSR-p+r,ySplit-p);
      c.lineTo(xSR-p,ySplit-p+r);
      c.lineTo(xSR-p,H-p-r);
      c.quadraticCurveTo(xSR-p-r,H-p-r,xSR-p-r,H-p);
      c.lineTo(xSL+p+r,H-p);
      c.quadraticCurveTo(xSL+p+r,H-p-r,xSL+p,H-p-r);
      c.lineTo(xSL+p,ySplit-p+r);
      c.lineTo(xSL+p-r,ySplit-p);
      c.lineTo(p+r,ySplit-p);
      c.quadraticCurveTo(p+r,ySplit-p-r,p,ySplit-p-r);
      c.lineTo(p,p+r);
      c.quadraticCurveTo(p+r,p+r,p+r,p);
      c.closePath();c.stroke();
      // Bold raised cast-iron lettering: KING SING ST + traditional Kai 街 星 景 (49.jpg!)
      c.fillStyle="#181715";c.textAlign="center";c.textBaseline="middle";
      c.font='800 66px "Helvetica Neue",Arial,sans-serif';
      c.fillText("KING SING ST",W*0.50,ySplit*0.54);
      // Small characteristic dot beneath "T" in "ST" (visible in 49.jpg & 51.jpg!)
      c.fillRect(W*0.865,ySplit*0.76,8,7);
      stampBoldText(c,W,H,g=>{
        g.fillStyle="#181715";g.font=`800 50px ${KAI}`;g.textAlign="center";g.textBaseline="middle";
        g.fillText("街 星 景",W*0.50,ySplit+(H-ySplit)*0.43);
      },1.5);
      // Four round metallic bolt heads with rust halos at exact 49.jpg bolt positions!
      for(const [bx,by] of [[W*0.30,26],[W*0.72,26],[xSL+16,ySplit-12],[xSR-16,ySplit-12]]){
        c.fillStyle="rgba(128,72,24,.55)";c.beginPath();c.arc(bx,by,11,0,pi*2);c.fill();
        c.fillStyle="#9c9484";c.beginPath();c.arc(bx,by,7,0,pi*2);c.fill();
        c.strokeStyle="#4a4034";c.lineWidth=2;c.stroke();
        c.fillStyle="#e2dcd0";c.beginPath();c.arc(bx-2,by-2,2.5,0,pi*2);c.fill();
      }
    });
    tTex.anisotropy=8;
    const tSideMat=metal(0x6e4a28,.62,.45); // rusted cast-iron rim
    const tFaceMat=new T.MeshStandardMaterial({map:tTex,roughness:.44,metalness:.26});
    const tMesh=new T.Mesh(tGeo,[tFaceMat,tSideMat]);
    tMesh.position.set(...bhKingSing.pt(6.92,3.08,0.042));
    tMesh.rotation.y=bhKingSing.r;
    tMesh.castShadow=tMesh.receiveShadow=true;
    base.add(tMesh);

    // Historic enamel address plate above 陸麗燕跌打 (01.jpg 2021!)
    signPlate(base,bhKingSing,uHT-2.66,3.08,0.045,0.84,0.25,(c,W,H)=>{
      c.fillStyle="#e8e2d4";c.fillRect(0,0,W,H);
      c.strokeStyle="#262422";c.lineWidth=10;c.strokeRect(10,10,W-20,H-20);
      c.fillStyle="#1c1c1c";c.textAlign="center";c.textBaseline="middle";
      c.font=`700 40px ${KAI}`;c.fillText("· 石水渠街七十二號 ·",W/2,H*0.34);
      c.font='700 32px "Helvetica Neue",Arial,sans-serif';c.fillText("72 STONE NULLAH LANE",W/2,H*0.72);
    },.44,.14,0.03);
  }

  // --- 4F. Stone Nullah Lane Corner Vertical Signboard: 林鎮顯健身院 mitered FLUSH at corner arris with 林鎮顯醫館 (48.jpg, 51.jpg & 52.jpg!) ---
  // Mounted flush (t=0.016, dep=0.026) at x=-1.48, w=0.92 -> left edge at x=-1.94 meets [-1.92, 16.81] seamlessly with ZERO royal-blue wall gap!
  signPlate(base,bhFront,uFromX(-1.48),1.41,0.016,0.92,2.90,(c,W,H)=>{
    c.fillStyle="#242628";c.fillRect(0,0,W,H);
    c.fillStyle="#ece7dc";c.fillRect(14,14,W-28,H*0.77);
    const q=hk.rng(48);
    for(let i=0;i<160;i++){c.fillStyle=`rgba(115,106,94,${q()*0.07})`;c.fillRect(14+q()*(W-28),14+q()*(H*0.77),18,12);}
    c.strokeStyle="#171719";c.lineWidth=22;c.strokeRect(11,11,W-22,H*0.77);
    stampBoldText(c,W,H,g=>{
      drawVertText(g,"林鎮顯健身院".split(""),W/2,H*0.105,H*0.71,`900 120px ${KAI}`,"#141312");
    },3.2);
  },.54,.02,0.026,512);
  // Crisp black corner-arris miter seam sealing the 111° junction between 林鎮顯醫館 & 林鎮顯健身院 (51.jpg & 48.jpg!)
  box(base,ironDark,-1.926,1.41,16.818,0.044,2.90,0.044,0.36);

  // Two detailed weathered white-grey metal utility/letterbox cabinets + aged dark brick-red utility box beside No. 72 (48.jpg!)
  {
    const boxPaint=(seed)=>(c,W,H)=>{
      const q=hk.rng(seed);
      c.fillStyle="#d4d2cb";c.fillRect(0,0,W,H);
      for(let i=0;i<90;i++){c.fillStyle=`rgba(110,108,100,${q()*0.10})`;c.fillRect(q()*W,q()*H,24,14);}
      // Recessed cabinet door seam & hinges
      c.strokeStyle="#6a6862";c.lineWidth=6;c.strokeRect(16,14,W-32,H-28);
      // Mail slot & silver key cylinder
      c.fillStyle="#3c3e40";c.fillRect(W*0.16,H*0.24,W*0.68,H*0.09);
      c.fillStyle="#8a8e92";c.beginPath();c.arc(W*0.80,H*0.62,14,0,pi*2);c.fill();
      c.strokeStyle="#444648";c.lineWidth=3;c.stroke();
      // Small weathered notice sticker patch (pure graphic lines, zero fake text!)
      c.fillStyle="#eceae2";c.fillRect(W*0.18,H*0.48,W*0.44,H*0.30);
      c.fillStyle="#54585c";
      for(let r=0;r<4;r++) c.fillRect(W*0.22,H*(0.53+r*0.055),W*(0.34-(r%2)*0.08),5);
    };
    signPlate(base,bhFront,uFromX(1.38),1.48,0.09,0.34,0.24,boxPaint(721),.56,.16,0.14,256);
    signPlate(base,bhFront,uFromX(1.38),1.16,0.09,0.34,0.24,boxPaint(722),.56,.16,0.14,256);
    // Aged muted dark brick-red metal box with overhanging lid cap, door seam & latch (48.jpg!)
    const yBox=gY(1.76,16.81);
    bhFront.panel(base,redPaint,uFromX(1.76),yBox+0.44,0.12,0.30,0.88,0.24);
    bhFront.panel(base,redPaint,uFromX(1.76),yBox+0.89,0.13,0.34,0.05,0.28); // overhanging top lid
    bhFront.panel(base,ironDark,uFromX(1.76),yBox+0.46,0.242,0.24,0.68,0.012); // recessed seam outline
    bhFront.panel(base,redPaint,uFromX(1.76),yBox+0.46,0.248,0.21,0.64,0.012); // inner door leaf
    bhFront.panel(base,metal(0x888c90,.42,.45),uFromX(1.84),yBox+0.52,0.258,0.025,0.08,0.02); // metal latch
    // Black rainwater downpipe tucked beside No. 72 door & letterboxes (48.jpg!)
    const [dx,,dz]=bhFront.pt(uFromX(1.12),0,0.07);
    tube(body,ironDark,dx,2.1,dz,0.048,4.1,0.048,8);
  }

  // --- 4G. No. 72A Fascia Plaque: 香港故事館 / Hong Kong House Of Stories (45.jpg 2021 & 59.jpg 2025!) ---
  // Mounted flush with top of recess (y=3.16), authentic brush Kai calligraphy & tiny bottom-right address tag!
  signPlate(base,bhFront,uFromX(4.21),3.16,0.06,3.06,0.68,(c,W,H)=>{
    // Rich weathered dark walnut timber board grain
    c.fillStyle="#4c3123";c.fillRect(0,0,W,H);
    const q=hk.rng(720);
    for(let y=0;y<H;y+=4){
      c.fillStyle=y%8?`rgba(32,18,10,${0.06+q()*0.08})`:`rgba(105,72,50,${0.05+q()*0.07})`;
      c.fillRect(0,y,W,3);
    }
    // White brush calligraphy 香港故事館 (45.jpg!)
    stampBoldText(c,W,H,g=>{
      g.fillStyle="#efeae0";g.textAlign="center";g.textBaseline="middle";
      g.font=`700 62px ${KAI}`;g.fillText("香  港  故  事  館",W/2,H*0.38);
    },1.4);
    c.fillStyle="#ebe6dc";c.textAlign="center";c.textBaseline="middle";
    c.font='500 22px "Helvetica Neue",Arial,sans-serif';c.fillText("Hong Kong House Of Stories",W/2,H*0.74);
    // Tiny realistic white address plaque tucked snugly into lower-right corner (45.jpg!)
    c.fillStyle="#f0eee8";c.fillRect(W*0.885,H*0.865,W*0.105,H*0.105);
    c.fillStyle="#1a1a1a";c.font='700 9px "PingFang TC","Noto Sans CJK TC",sans-serif';
    c.fillText("石水渠街72號A",W*0.937,H*0.92);
  },.58,.03,0.04,768);

  // Twin Official Heritage Plaques on blue pier between 72A & 74 (45.jpg 2021!)
  signPlate(base,bhFront,uFromX(5.96),1.62,0.04,0.40,0.56,(c,W,H)=>{
    c.fillStyle="#eef1f2";c.fillRect(0,0,W,H);
    c.fillStyle="#1e5c8c";c.font=`700 48px ${KAI}`;c.textAlign="center";c.fillText("藍屋",W/2,H*0.13);
    c.font='600 18px "Helvetica Neue",Arial,sans-serif';c.fillText("BLUE HOUSE",W/2,H*0.19);
    for(let i=0;i<3;i++){
      c.fillStyle=i===0?"#246ea0":i===1?"#5b6862":"#bfb698";
      c.fillRect(W*0.35,H*(0.26+i*0.21),W*0.30,H*0.17);
      c.fillStyle="#d8d4c8";c.fillRect(W*0.37,H*(0.28+i*0.21),W*0.26,H*0.04);
    }
    c.fillStyle="#3a4046";
    for(let r=0;r<13;r++){
      c.fillRect(W*0.07,H*(0.27+r*0.05),W*0.24,H*0.014);
      c.fillRect(W*0.69,H*(0.27+r*0.05),W*0.24,H*0.014);
    }
  },.44,.06,0.03);
  signPlate(base,bhFront,uFromX(6.42),1.64,0.04,0.44,0.58,(c,W,H)=>{
    c.fillStyle="#c4a272";c.fillRect(0,0,W,H);
    c.strokeStyle="#6a2e22";c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);
    c.fillStyle="#1e5884";c.font=`700 36px ${KAI}`;c.textAlign="center";c.fillText("藍屋建築群",W/2,H*0.20);
    c.font='600 19px "Helvetica Neue",Arial,sans-serif';c.fillText("Blue House Cluster",W/2,H*0.27);
    c.fillStyle="#34261c";
    for(let r=0;r<11;r++) c.fillRect(W*0.11,H*(0.35+r*0.048),W*0.78,H*0.013);
  },.38,.20,0.03);

  // --- 4H. No. 74A Corner Vertical Wooden Plaque: 土作坊 (42.jpg 2018 & 59.jpg 2025!) ---
  signPlate(base,bhFront,uFromX(14.66),2.12,0.05,0.34,0.92,(c,W,H)=>{
    c.fillStyle="#be9d6e";c.fillRect(0,0,W,H);
    const q=hk.rng(741);
    for(let x=0;x<W;x+=6){c.fillStyle=`rgba(82,56,28,${q()*0.09})`;c.fillRect(x,0,3,H);}
    c.strokeStyle="#6e502c";c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);
    stampBoldText(c,W,H,g=>{
      drawVertText(g,"土作坊".split(""),W/2,H*0.22,H*0.80,`700 112px ${KAI}`,"#281a10");
    },2.2);
  },.66,.02,0.04);

  // ============================================================================
  // 5. ORANGE HOUSE ORGANIC WEATHERED "GHOST WALL" & COURTYARD COMMUNITY MURAL
  //    (Verified 47.jpg Oct 2021 & 43.jpg Apr 2019!)
  // ============================================================================
  {
    const gL=-ohCourt.w/2+1.12,gR=ohCourt.w/2-0.09,gW=gR-gL,gC=(gL+gR)/2;
    signPlate(body,ohCourt,gC,6.42,0.085,gW,4.58,(c,W,H)=>{
      const q=hk.rng(88);
      c.fillStyle="#b6b5ac";c.fillRect(0,0,W,H);
      // Organic hand-troweled cement rendering patches & subtle limewash mottling (47.jpg!)
      for(let i=0;i<520;i++){
        const v=152+Math.round((q()-0.5)*48);
        c.fillStyle=`rgba(${v},${v-2},${v-8},${0.08+q()*0.10})`;
        c.fillRect(q()*W,q()*H,14+q()*56,8+q()*34);
      }
      // Two authentic rough demolished floor-slab scar bands (1/F & 2/F of former Nos. 2-6, NOT a regular grid!)
      for(const yf of [0.22,0.68]){
        const y0=H*yf;
        // Rough uneven mortar patch scar band
        c.fillStyle="rgba(128,125,116,.52)";c.fillRect(0,y0-10,W,26);
        for(let x=0;x<W;x+=12){
          c.fillStyle=`rgba(98,95,86,${0.25+q()*0.35})`;
          c.fillRect(x,y0-12+(q()-0.5)*8,10+q()*14,10+q()*14);
        }
        // Irregularly weathered patched timber-joist pockets beneath each demolished floor slab
        for(let x=18;x<W-20;x+=36+Math.round(q()*14)){
          if(q()<0.15) continue;
          const jw=12+q()*8, jh=14+q()*8;
          c.fillStyle=`rgba(104,100,90,${0.32+q()*0.26})`;
          c.fillRect(x,y0+14+(q()-0.5)*4,jw,jh);
          c.strokeStyle="rgba(195,192,184,.35)";c.lineWidth=2;
          c.strokeRect(x-1,y0+13,jw+2,jh+2);
        }
      }
      // Two faint vertical demolished party-wall scar bands (irregular organic masonry scars, NOT graph paper!)
      for(const xf of [0.33,0.67]){
        const x0=W*xf;
        for(let y=0;y<H;y+=16){
          c.fillStyle=`rgba(116,113,104,${0.18+q()*0.22})`;
          c.fillRect(x0-8+(q()-0.5)*6,y,14+q()*8,14+q()*10);
        }
      }
      // Heavy vertical monsoon rain stains cascading down from sloped top flashing ledge (prominent in 47.jpg!)
      for(let x=0;x<W;x+=8){
        const len=H*(0.18+q()*0.72);
        const rg=c.createLinearGradient(0,0,0,len);
        rg.addColorStop(0,`rgba(82,80,68,${0.12+q()*0.18})`);
        rg.addColorStop(1,"rgba(82,80,68,0)");
        c.fillStyle=rg;c.fillRect(x,0,4+q()*7,len);
      }
    },.92,.01,0.04,1024);
    const gMid=gL+gW*0.34;
    const pA=ohCourt.pt(gL,8.71,0.10),pB=ohCourt.pt(gR,8.71,0.10);
    const pC=ohCourt.pt(gR,9.08,0.10),pD=ohCourt.pt(gMid,10.22,0.10),pE=ohCourt.pt(gL,10.22,0.10);
    face(body,ghostWall,pA,pB,pC,pD);
    face(body,ghostWall,pA,pD,pE);
  }

  // Yellow House Rear Community Map Mural (社區現況) facing Courtyard G/F (rich illustrated map, 43.jpg Apr 2019!)
  {
    const yhMuralE=edge([3.19,-5.60],[3.10,-1.19]); // +t points -X into courtyard!
    signPlate(base,yhMuralE,0,2.55,0.06,2.85,1.48,(c,W,H)=>{
      const q=hk.rng(430);
      // Warm cream hand-painted wall mural backing
      c.fillStyle="#e8e1d0";c.fillRect(0,0,W,H);
      // Subtle illustrated street grid of Wan Chai Stone Nullah Lane neighbourhood (curving lanes + blocks!)
      c.fillStyle="#d7d0be";c.fillRect(W*0.17,H*0.06,W*0.80,H*0.88);
      c.strokeStyle="#f3efe4";c.lineWidth=14;
      c.beginPath();c.moveTo(W*0.18,H*0.24);c.quadraticCurveTo(W*0.56,H*0.22,W*0.95,H*0.30);c.stroke();
      c.beginPath();c.moveTo(W*0.20,H*0.72);c.quadraticCurveTo(W*0.58,H*0.66,W*0.95,H*0.78);c.stroke();
      c.lineWidth=10;
      for(const rx of [0.34,0.52,0.72,0.86]){
        c.beginPath();c.moveTo(W*rx,H*0.08);c.lineTo(W*(rx+0.04),H*0.92);c.stroke();
      }
      // Colourful miniature Wan Chai heritage buildings, parks & trees across the hand-drawn map
      const bCols=["#2876b0","#d6c47c","#cc7f64","#629264","#a89c8c","#c4a678","#5c8ca4"];
      for(let i=0;i<26;i++){
        const bx=W*(0.20+q()*0.72), by=H*(0.12+q()*0.74);
        const bw=16+q()*34, bh=12+q()*22;
        c.fillStyle=bCols[i%bCols.length];c.fillRect(bx,by,bw,bh);
        c.strokeStyle="rgba(55,48,42,.45)";c.lineWidth=2;c.strokeRect(bx,by,bw,bh);
      }
      // Highlighted Blue House Cluster trio in center + red walking-route loop (43.jpg!)
      c.fillStyle="#1f76b4";c.fillRect(W*0.42,H*0.34,W*0.12,H*0.22);
      c.fillStyle="#d8ca88";c.fillRect(W*0.56,H*0.42,W*0.13,H*0.18);
      c.fillStyle="#cc8068";c.fillRect(W*0.57,H*0.24,W*0.09,H*0.13);
      for(let t=0;t<14;t++){
        c.fillStyle="#467a48";c.beginPath();c.arc(W*(0.22+q()*0.70),H*(0.14+q()*0.72),5+q()*6,0,pi*2);c.fill();
      }
      c.strokeStyle="#c04232";c.lineWidth=5;c.setLineDash([12,8]);
      c.strokeRect(W*0.36,H*0.20,W*0.40,H*0.50);c.setLineDash([]);
      // Top-left dark blue title banner: 社區現況 (verified verbatim in 43.jpg!)
      c.fillStyle="#214870";c.fillRect(0,0,W*0.16,H*0.54);
      c.fillStyle="#f2f0e8";c.font=`700 34px ${KAI}`;c.textAlign="center";c.textBaseline="middle";
      c.fillText("社",W*0.052,H*0.18);c.fillText("區",W*0.112,H*0.18);
      c.fillText("現",W*0.052,H*0.38);c.fillText("況",W*0.112,H*0.38);
    },.70,.02,0.04,768);
  }

  // Courtyard Blue Wayfinding Sign Post (藍屋, beside zigzag stairs, verified 43.jpg Apr 2019!)
  {
    const wx=-5.25,wz=-1.65,wy=gY(wx,wz)+0.04;
    tube(ground,ironDark,wx,wy+1.15,wz,0.035,2.30,0.035,8);
    const signE=edge([wx-0.22,wz],[wx+0.22,wz]);
    signPlate(ground,signE,0,wy+1.82,0,0.42,0.92,(c,W,H)=>{
      c.fillStyle="#246ea4";c.fillRect(0,0,W,H);
      c.fillStyle="#f0f4f8";
      for(let r=0;r<3;r++) for(let k=0;k<3;k++) c.fillRect(W*(0.24+k*0.14),H*(0.06+r*0.045),W*0.09,H*0.032);
      c.font=`700 68px ${KAI}`;c.textAlign="center";c.fillText("藍屋",W/2,H*0.30);
      c.fillStyle="#dbe6ee";c.fillRect(W*0.14,H*0.44,W*0.72,H*0.46);
    },.42,.08,0.04);
  }

  // ============================================================================
  // 6. NIGHT-ONLY SOFFIT & COURTYARD WALKWAY WARM DOWNLIGHTS
  //    Subtle dark recessed fixture by day (NEVER a yellow square in 45.jpg!), glows warm at night!
  // ============================================================================
  const soffitGlow=mat(0x2a2d30,.50,.20,{emissive:0xffc864,emissiveIntensity:0.0});
  for(const zL of [-1.5,-6.5,-11.5]){
    box(body,soffitGlow,2.46,4.42,zL,0.18,0.03,0.32);
    box(body,soffitGlow,2.46,7.98,zL,0.18,0.03,0.32);
  }
  // Recessed round soffit downlights under the cantilevered concrete zigzag staircase landings (43.jpg!)
  for(const yL of [2.35,6.15,9.75]){
    tube(body,soffitGlow,-6.75,yL,0.28,0.09,0.025,0.09,10);
  }

  return {
    after(root){
      streetCtrl?.after?.(root);
    },
    setNight(isNight){
      hk.strength.value=isNight?0.15:1.0;
      soffitGlow.emissiveIntensity=isNight?1.9:0.0;
      matCtrl.setNight(isNight);
    }
  };
};
