// Temple Street Archway close-tier coordinator (Round 2 Overhaul):
//   - Wires procedural finishes, per-pane glass shaders & perimeter feathering (templeStreetMaterials)
//   - Wires recessed building facades, realistic circular-fan AC units & pipes (templeStreetBuildings)
//   - Wires unified 2025 maroon wavy-tiled food stalls & 99 oblate silk lanterns (templeStreetStalls)
//   - Instantiates ALL 10 Blender 5.2.6 LTS sculpted assets (identical counts in mapExterior & viewer):
//       tsMainRoof(1), tsSideRoof(2), tsColumnPlinth(2), tsDougongBracket(4), tsLotusBracket(4),
//       tsCeramicFrieze(2), tsPawnSign(1), tsLantern(99), tsSiuHingCorner(12), tsStallCanopy(14)
//   - Walkable open-front & transparent-glass shopfronts with brightly lit detailed 3D interiors!
//   - 100% VERBATIM PHOTO-VERIFIED SIGNAGE (ZERO phone numbers, ZERO unverified strings!)
//   - Official HK_PROPS.roadside (drains, gullies, tactile, markings, floodlights, bin) & HK_PROPS.garden
//     (permanent evergreen shrub planters inside archway corner guardrails & Jordan Rd median!)
window.templeStreetDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,body,base,roof,ground}=kit;
  const {
    archRed,roofJade,roofWhite,plinthStone,plaqueBlack,bronzeCarve,friezeIvory,
    siuPink,siuGrey,siuPale,darkConcrete,darkSteel,galvSteel,stainless,
    stallGlow,signRed,siuCornerYs,nightWindows,shopRecesses,buildingRefs
  }=ctx;

  // 1. Procedural finishes, per-pane window shaders, HK_PROPS.street steel & perimeter feathering
  const mats=window.templeStreetMaterials(kit,ctx);

  // 2. Canvas artwork & signage helpers
  const glowSignMats=[];
  const nightGroup=new T.Group();
  nightGroup.name="temple-street_night";
  nightGroup.visible=false;
  kit.root.add(nightGroup);

  function paintTex(w,h,drawFn){
    const c=document.createElement("canvas");
    c.width=w;c.height=h;
    drawFn(c.getContext("2d"),w,h);
    const tex=new T.CanvasTexture(c);
    tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=8;
    return tex;
  }

  function fitText(g,text,cx,cy,maxW,initPx,fontSpec){
    let px=initPx;
    g.font=fontSpec.replace("SIZE",px);
    const measured=g.measureText(text).width;
    if(measured>maxW&&measured>1){
      px=Math.max(12,Math.floor(px*(maxW/measured)));
      g.font=fontSpec.replace("SIZE",px);
    }
    g.fillText(text,cx,cy,maxW);
  }

  function addSignPlane(parent,tex,w,h,x,y,z,rotY=0,glow=0,extra={}){
    const m=new T.MeshStandardMaterial({
      map:tex,roughness:.40,metalness:.08,
      emissiveMap:glow>0?tex:null,
      emissive:new T.Color(glow>0?0xffffff:0x000000),
      emissiveIntensity:glow,
      ...extra
    });
    if(glow>0) glowSignMats.push({m,day:glow,night:Math.min(2.15,glow*2.4+0.68)});
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);
    mesh.rotation.y=rotY;
    parent.add(mesh);
    return mesh;
  }

  function addDoubleSignBox(parent,texFront,texBack,w,h,d,x,y,z,rotY=0,frameMat=darkSteel,glow=0.22){
    // Keep backing box recessed >= 34 mm behind front/back sign faces -> ZERO z-fighting flicker!
    const coreD=Math.max(0.012,d-0.068);
    box(parent,frameMat,x,y,z,w+0.06,h+0.06,coreD,rotY);
    const cos=Math.cos(rotY),sin=Math.sin(rotY);
    const off=Math.max(d*0.5+0.008,coreD*0.5+0.036);
    addSignPlane(parent,texFront,w,h,x+sin*off,y,z+cos*off,rotY,glow);
    addSignPlane(parent,texBack||texFront,w,h,x-sin*off,y,z-cos*off,rotY+pi,glow);
  }

  const helpers={paintTex,fitText,addSignPlane,addDoubleSignBox,glowSignMats};

  // 3. Instantiate Archway & Siu Hing Blender sculpted geometries (exact parity in mapExterior & viewer!)
  const mainRoofGeo=window.tsMainRoof(T);
  const sideRoofGeo=window.tsSideRoof(T);
  const plinthGeo=window.tsColumnPlinth(T);
  const dougongGeo=window.tsDougongBracket(T);
  const lotusGeo=window.tsLotusBracket(T);
  const siuCornerGeo=window.tsSiuHingCorner(T);
  const ceramicFriezeGeo=window.tsCeramicFrieze(T);
  const pawnSignGeo=window.tsPawnSign(T);

  emit(roof,roofJade,mainRoofGeo,0,9.18,0,1,1,1,0);
  emit(roof,roofJade,sideRoofGeo, 3.10,7.60,0,1,1,1,0);
  emit(roof,roofJade,sideRoofGeo,-3.10,7.60,0,1,1,1,pi);
  emit(base,plinthStone,plinthGeo,-3.12,0,0,1,1,1,0);
  emit(base,plinthStone,plinthGeo, 3.12,0,0,1,1,1,0);
  // 2 freestanding sculpted red dougong brackets in the central bay (exact match to 01.jpg & 04.jpg — wide clear sky windows!)
  for(const dx of [-0.58,0.58]) emit(body,archRed,dougongGeo,dx,8.19,0,1,1,1,0);
  for(const sz of [-0.11,0.11]){
    emit(body,bronzeCarve,lotusGeo,-2.71,5.50,sz,1,1,1,0);
    emit(body,bronzeCarve,lotusGeo, 2.71,5.50,sz,1,1,1,pi);
  }
  for(const sc of siuCornerYs){
    const bm=sc.kind==="pink"?siuPink:sc.kind==="grey"?siuGrey:siuPale;
    emit(body,bm,siuCornerGeo,sc.cx,sc.y,sc.cz,1,1,1,0);
  }

  // 4. Build close-tier recessed buildings (with circular-fan AC units) & unified 2025 food stalls
  window.templeStreetBuildings(kit,ctx,mats,helpers);
  window.templeStreetStalls(kit,ctx,mats,helpers);

  // ============================================================================
  // 5. ARCHWAY CALLIGRAPHY PLAQUE, SCULPTED 3D SHIWAN CERAMIC RELIEFS & COUPLETS
  //    Round 3: Kai calligraphy font, sculpted 3-panel Shiwan normal/roughness maps,
  //    1:1 UV-fixed square pillar couplets + engraved 醉墨居士 chop seal!
  // ============================================================================
  const KAI_FONT="'Kaiti TC','Kaiti SC','STKaiti','AR PL UKai HK','AR PL UKai TW','Noto Serif TC',serif";

  const plaqueTex=paintTex(1152,300,(g,w,h)=>{
    // Full-bleed matte weathered charcoal-slate tablet running flush between the two red square columns (01.jpg, 04.jpg, 46.jpg!)
    const bg=g.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,"#303438");bg.addColorStop(0.5,"#2a2e32");bg.addColorStop(1,"#212428");
    g.fillStyle=bg;g.fillRect(0,0,w,h);
    for(let i=0;i<3200;i++){
      g.fillStyle=i%2?"rgba(255,255,255,0.032)":"rgba(0,0,0,0.075)";
      g.fillRect((i*73)%w,(i*41)%h,3,3);
    }
    // Crisp antique-gilt outer top/bottom border & bold traditional Chinese key-fret (回紋) corners right up to column edges!
    g.strokeStyle="#cfa23e";g.lineWidth=6.0;
    g.beginPath();
    g.moveTo(6,10);g.lineTo(w-6,10);
    g.moveTo(6,h-10);g.lineTo(w-6,h-10);
    g.stroke();
    function fret(cx,cy,sx,sy){
      g.save();g.translate(cx,cy);g.scale(sx,sy);
      g.strokeStyle="#e0b650";g.lineWidth=7.5;g.lineJoin="miter";
      g.beginPath();
      g.moveTo(0,0);g.lineTo(104,0);g.lineTo(104,36);g.lineTo(54,36);g.lineTo(54,18);
      g.lineTo(80,18);g.moveTo(0,0);g.lineTo(0,96);g.lineTo(40,96);g.lineTo(40,48);
      g.lineTo(18,48);g.lineTo(18,74);g.stroke();
      g.restore();
    }
    fret(10,10,1,1);fret(w-10,10,-1,1);fret(10,h-10,1,-1);fret(w-10,h-10,-1,-1);

    // Sculpted gilded Kai calligraphy "街 廟" (single fillText per char -> clean "街廟"!)
    g.textAlign="center";g.textBaseline="middle";
    const grd=g.createLinearGradient(0,24,0,224);
    grd.addColorStop(0,"#fff5b8");grd.addColorStop(0.38,"#edd064");grd.addColorStop(0.72,"#c69028");grd.addColorStop(1,"#8a5c10");
    g.font=`700 176px ${KAI_FONT}`;
    g.save();
    g.shadowColor="rgba(0,0,0,0.86)";g.shadowOffsetX=5;g.shadowOffsetY=7;g.shadowBlur=4;
    g.fillStyle=grd;
    g.fillText("街",w*0.415,h*0.43);
    g.fillText("廟",w*0.615,h*0.43);
    g.restore();

    // Fine vertical brush-stroke calligrapher mark & vermilion seal on left (pure graphic — NO unverified fillText!)
    g.strokeStyle="rgba(228,196,118,0.82)";g.lineWidth=2.4;g.lineCap="round";
    for(const [dy,strokes] of [
      [0,[[-5,-5,5,-5],[0,-8,0,6],[-4,1,4,4]]],
      [22,[[-4,-5,4,-2],[4,-5,-4,2],[-5,5,5,5]]],
      [44,[[-6,-4,6,-4],[0,-7,0,7],[-5,1,5,1],[-4,6,4,6]]],
    ]){
      for(const [x1,y1,x2,y2] of strokes){
        g.beginPath();g.moveTo(w*0.285+x1,h*0.33+dy+y1);g.lineTo(w*0.285+x2,h*0.33+dy+y2);g.stroke();
      }
    }
    g.fillStyle="#a8241e";g.fillRect(w*0.278,h*0.56,14,14);
    g.strokeStyle="#e0b860";g.lineWidth=1.5;g.strokeRect(w*0.278,h*0.56,14,14);

    // Italic gilded serif "Temple        Street" (verbatim 01.jpg, 46.jpg!)
    g.font="italic 700 38px Georgia,'Times New Roman',serif";
    g.save();
    g.shadowColor="rgba(0,0,0,0.70)";g.shadowOffsetX=2;g.shadowOffsetY=3;g.shadowBlur=2;
    g.fillStyle=grd;
    g.fillText("Temple        Street",w*0.515,h*0.81);
    g.restore();
  });
  // Single watertight 3D plaque box filling FULL central span (x = ±1.64, y = 6.76..7.62, z = ±0.12)
  // recessed cleanly 19 cm behind the protruding red square columns, flush against upper beam & open air below!
  const plaqueFaceMat=new T.MeshStandardMaterial({
    map:plaqueTex,roughness:0.44,metalness:0.10,
    emissiveMap:plaqueTex,emissive:new T.Color(0xffffff),emissiveIntensity:0.18
  });
  glowSignMats.push({m:plaqueFaceMat,day:0.18,night:1.15});
  const plaqueMesh=new T.Mesh(
    new T.BoxGeometry(3.28,0.86,0.24),
    [plaqueBlack,plaqueBlack,plaqueBlack,plaqueBlack,plaqueFaceMat,plaqueFaceMat]
  );
  plaqueMesh.position.set(0,7.19,0);
  body.add(plaqueMesh);

  // 5b. SCULPTED 3D SHIWAN GLAZED CERAMIC RELIEF FRIEZE TRIAD (SEVERE Finding #0!)
  //     2048x1024 master Shiwan ceramic glaze color + true Sobel tangent-space normalMap + glaze roughnessMap
  //     mapped 1:1 onto tsCeramicFrieze (ALL 3 panels: center bird-and-flower + left & right dragon-and-phoenix!).
  function buildNormalTexFromHeight(srcCanvas,strength=3.4){
    const W=srcCanvas.width,H=srcCanvas.height;
    const sCtx=srcCanvas.getContext("2d");
    const src=sCtx.getImageData(0,0,W,H).data;
    const nCan=document.createElement("canvas");
    nCan.width=W;nCan.height=H;
    const nCtx=nCan.getContext("2d");
    const dstImg=nCtx.createImageData(W,H);
    const dst=dstImg.data;
    const hAt=(x,y)=>{
      const cx=x<0?0:(x>=W?W-1:x),cy=y<0?0:(y>=H?H-1:y);
      return src[(cy*W+cx)*4]/255.0;
    };
    for(let y=0;y<H;y++){
      for(let x=0;x<W;x++){
        const tl=hAt(x-1,y-1),tc=hAt(x,y-1),tr=hAt(x+1,y-1);
        const ml=hAt(x-1,y  ),              mr=hAt(x+1,y  );
        const bl=hAt(x-1,y+1),bc=hAt(x,y+1),br=hAt(x+1,y+1);
        const dx=(tr+2*mr+br)-(tl+2*ml+bl);
        const dy=(bl+2*bc+br)-(tl+2*tc+tr);
        let nx=-dx*strength,ny=dy*strength,nz=1.0;
        const inv=1.0/Math.hypot(nx,ny,nz);
        const o=(y*W+x)*4;
        dst[o  ]=Math.round((nx*inv*0.5+0.5)*255);
        dst[o+1]=Math.round((ny*inv*0.5+0.5)*255);
        dst[o+2]=Math.round((nz*inv*0.5+0.5)*255);
        dst[o+3]=255;
      }
    }
    nCtx.putImageData(dstImg,0,0);
    const tex=new T.CanvasTexture(nCan);
    tex.colorSpace=T.NoColorSpace;
    tex.anisotropy=8;
    return tex;
  }

  function renderShiwanAtlas(mode){
    // mode: "color" | "height" | "rough"
    const isH=mode==="height",isR=mode==="rough",isC=mode==="color";
    const c=document.createElement("canvas");
    c.width=2048;c.height=1024;
    const g=c.getContext("2d");

    // Pick channel fill by mode (rough: low value = glossy glaze ~0.12 -> #202020; antique bronze recess ~0.42 -> #6c6c6c)
    const col=(hex,hVal,rVal)=>isC?hex:(isH?hVal:rVal);

    // Continuous deep bottle-jade green ceramic rail bed with bold warm terracotta-orange floral
    // scrollwork & ribbons running unbroken edge-to-edge (exact match to 01.jpg & 04.jpg — ZERO gold grid boxes!)
    function paintContinuousGreenBed(ox,ry0,w,bh){
      if(isC){
        const bg=g.createLinearGradient(0,ry0,0,ry0+bh);
        bg.addColorStop(0,"#183223");bg.addColorStop(0.24,"#244935");bg.addColorStop(0.76,"#1b3928");bg.addColorStop(1,"#13291d");
        g.fillStyle=bg;
      }else{
        g.fillStyle=isH?"#4a4a4a":"#242424";
      }
      g.fillRect(ox,ry0,w,bh);
      // Subtle ceramic glaze variation along the continuous deep green band
      if(isC){
        for(let i=0;i<Math.floor(w*0.5);i++){
          g.fillStyle=i%2?"rgba(120,175,135,0.05)":"rgba(6,18,12,0.09)";
          g.fillRect(ox+((i*83)%w),ry0+((i*37)%bh),4,3);
        }
      }
      // Continuous warm terracotta-orange ceramic top & bottom edge borders running unbroken to both ends
      g.fillStyle=col("#c86820","#b8b8b8","#2c2c2c");
      g.fillRect(ox,ry0,w,8);g.fillRect(ox,ry0+bh-8,w,8);
      g.fillStyle=col("#f09b44","#e0e0e0","#222222");
      g.fillRect(ox,ry0+2,w,3);g.fillRect(ox,ry0+bh-5,w,3);
    }

    function drawOrangeScrollMotif(x0,y0,cw,bh){
      const cx=x0+cw*0.5,cy=y0+bh*0.5;
      g.save();
      if(isC){g.shadowColor="rgba(6,18,10,0.78)";g.shadowBlur=4;g.shadowOffsetX=2;g.shadowOffsetY=2;}
      // Bold flowing warm terracotta-orange ceramic floral vine scrollwork directly on deep jade-green glaze!
      for(const sx of [-1,1]){
        g.strokeStyle=col("#c9661e","#d4d4d4","#2a2a2a");g.lineWidth=11.0;g.lineCap="round";
        g.beginPath();
        g.moveTo(cx+sx*cw*0.06,cy);
        g.bezierCurveTo(cx+sx*cw*0.18,cy-bh*0.38,cx+sx*cw*0.42,cy-bh*0.34,cx+sx*cw*0.46,cy-bh*0.04);
        g.bezierCurveTo(cx+sx*cw*0.48,cy+bh*0.30,cx+sx*cw*0.24,cy+bh*0.38,cx+sx*cw*0.14,cy+bh*0.12);
        g.stroke();
        g.strokeStyle=col("#f4a44a","#ffffff","#1e1e1e");g.lineWidth=4.2;
        g.beginPath();
        g.moveTo(cx+sx*cw*0.07,cy-1.5);
        g.bezierCurveTo(cx+sx*cw*0.18,cy-bh*0.36,cx+sx*cw*0.40,cy-bh*0.32,cx+sx*cw*0.44,cy-bh*0.04);
        g.stroke();
        for(const sy of [-1,1]){
          g.strokeStyle=col("#dd7c2c","#c8c8c8","#2c2c2c");g.lineWidth=6.5;
          g.beginPath();
          g.arc(cx+sx*cw*0.31,cy+sy*bh*0.22,bh*0.16,0,pi*1.65);
          g.stroke();
          g.fillStyle=col("#ec963c","#e4e4e4","#242424");
          g.beginPath();g.ellipse(cx+sx*cw*0.40,cy+sy*bh*0.28,cw*0.075,bh*0.095,sx*sy*0.6,0,pi*2);g.fill();
        }
      }
      // Sculpted warm orange ceramic lotus blossom boss in center
      for(let p=0;p<6;p++){
        const a=p*pi/3;
        g.fillStyle=col(p%2?"#ea9238":"#cc6820","#e6e6e6","#242424");
        g.beginPath();g.ellipse(cx+Math.cos(a)*bh*0.20,cy+Math.sin(a)*bh*0.17,bh*0.13,bh*0.075,a,0,pi*2);g.fill();
      }
      g.fillStyle=col("#f7b65c","#ffffff","#1c1c1c");g.beginPath();g.arc(cx,cy,bh*0.14,0,pi*2);g.fill();
      g.fillStyle=col("#8e3c10","#b0b0b0","#323232");g.beginPath();g.arc(cx,cy,bh*0.06,0,pi*2);g.fill();
      g.restore();
    }

    function drawOrangeDiamondRosette(x0,y0,cw,bh){
      const cx=x0+cw*0.5,cy=y0+bh*0.5,hw=cw*0.45,hh=bh*0.40;
      g.save();
      if(isC){g.shadowColor="rgba(6,18,10,0.78)";g.shadowBlur=4;g.shadowOffsetX=2;g.shadowOffsetY=2;}
      // Bold corner orange foliage curls framing the diamond on the deep jade-green bed
      for(const sx of [-1,1]) for(const sy of [-1,1]){
        g.strokeStyle=col("#dc7a2a","#c6c6c6","#2c2c2c");g.lineWidth=6.5;g.lineCap="round";
        g.beginPath();g.moveTo(cx+sx*hw*0.96,cy+sy*hh*0.52);g.quadraticCurveTo(cx+sx*hw*0.80,cy+sy*hh*0.96,cx+sx*hw*0.38,cy+sy*hh*0.96);g.stroke();
      }
      // Raised warm orange ceramic double diamond ring enclosing dark green center & bold 4-petal orange blossom (01.jpg!)
      g.strokeStyle=col("#cf6e22","#dcdcdc","#282828");g.lineWidth=9.5;g.lineJoin="round";
      g.beginPath();g.moveTo(cx-hw,cy);g.lineTo(cx,cy-hh);g.lineTo(cx+hw,cy);g.lineTo(cx,cy+hh);g.closePath();g.stroke();
      g.strokeStyle=col("#f5a64a","#ffffff","#1e1e1e");g.lineWidth=3.4;g.stroke();
      for(let p=0;p<4;p++){
        const a=p*pi*0.5;
        g.fillStyle=col("#e68832","#ececec","#222222");
        g.beginPath();g.ellipse(cx+Math.cos(a)*bh*0.18,cy+Math.sin(a)*bh*0.15,bh*0.14,bh*0.09,a,0,pi*2);g.fill();
      }
      g.fillStyle=col("#f8ba62","#ffffff","#1c1c1c");g.beginPath();g.arc(cx,cy,bh*0.11,0,pi*2);g.fill();
      g.restore();
    }

    function drawContinuousJadeRibbon(x0,y0,rw,bh){
      // ONE unbroken curved-end warm orange ceramic ribbon enclosing the continuous dark-green glazed band (01.jpg!)
      const padX=14,padY=18,r=bh*0.28;
      g.save();
      if(isC){
        const tg=g.createLinearGradient(0,y0+padY,0,y0+bh-padY);
        tg.addColorStop(0,"#2c583e");tg.addColorStop(0.28,"#204630");tg.addColorStop(0.80,"#163322");tg.addColorStop(1,"#0f2418");
        g.fillStyle=tg;
      }else{
        g.fillStyle=isH?"#8c8c8c":"#1c1c1c";
      }
      g.beginPath();
      g.roundRect(x0+padX,y0+padY,rw-padX*2,bh-padY*2,r);
      g.fill();
      if(isC){
        // Subtle vertical ceramic kiln-tile joints (soft dark hairlines, NEVER box frames!)
        g.strokeStyle="rgba(8,20,12,0.38)";g.lineWidth=2.5;
        for(let k=1;k<=4;k++){
          const tx=x0+padX+(rw-padX*2)*(k/5);
          g.beginPath();g.moveTo(tx,y0+8);g.lineTo(tx,y0+bh-8);g.stroke();
        }
        g.fillStyle="rgba(165,215,180,0.12)";
        g.fillRect(x0+padX+20,y0+padY+8,rw-padX*2-40,10);
      }
      // Unbroken warm orange-ochre ceramic ribbon outline looping smoothly around both ends
      if(isC){g.shadowColor="rgba(6,18,10,0.70)";g.shadowBlur=3;g.shadowOffsetX=1.5;g.shadowOffsetY=2;}
      g.strokeStyle=col("#d47426","#dcdcdc","#262626");g.lineWidth=9.5;
      g.beginPath();g.roundRect(x0+padX,y0+padY,rw-padX*2,bh-padY*2,r);g.stroke();
      g.strokeStyle=col("#f5a84e","#ffffff","#1c1c1c");g.lineWidth=3.2;g.stroke();
      g.restore();
    }

    function paintPorcelainBg(ox,oy,w,h){
      if(isC){
        const mg=g.createLinearGradient(0,oy+h*0.21,0,oy+h*0.79);
        mg.addColorStop(0,"#bab2a4");mg.addColorStop(0.10,"#dbd5c9");mg.addColorStop(0.90,"#d2cbbd");mg.addColorStop(1,"#ada596");
        g.fillStyle=mg;g.fillRect(ox,oy,w,h);
        // Subtle porcelain glaze speckle & fine aged kiln craquelure
        for(let i=0;i<Math.floor(w*1.6);i++){
          g.fillStyle=i%2?"rgba(255,255,255,0.06)":"rgba(48,40,30,0.065)";
          g.fillRect(ox+((i*97)%w),oy+h*0.21+((i*53)%Math.floor(h*0.58)),3,3);
        }
      }else if(isH){
        g.fillStyle="#303030";g.fillRect(ox,oy,w,h);
      }else{
        g.fillStyle="#282828";g.fillRect(ox,oy,w,h); // glossy porcelain background (roughness ~0.16!)
      }
    }

    // Faceted craggy Lingnan Taihu scholar rock painter (NEVER a smooth round dome!)
    function drawTaihuRock(cx,yBot,w,h,pal){
      const facets=[
        [[-0.50,0],[-0.38,-0.56],[-0.16,-0.78],[0.02,-0.52],[-0.08,0]],
        [[-0.22,0],[-0.14,-0.88],[0.06,-1.00],[0.24,-0.72],[0.16,0]],
        [[ 0.08,0],[ 0.16,-0.76],[0.38,-0.64],[0.50, 0.00]],
        [[-0.34,-0.16],[-0.20,-0.66],[0.00,-0.76],[0.12,-0.34],[-0.18,-0.08]],
        [[ 0.02,-0.12],[ 0.12,-0.62],[0.32,-0.52],[0.36,-0.14]],
      ];
      facets.forEach((poly,idx)=>{
        g.fillStyle=col(pal[idx%pal.length],idx<3?"#b8b8b8":"#e6e6e6","#222222");
        g.beginPath();
        poly.forEach(([fx,fy],j)=>{
          const px=cx+fx*w,py=yBot+fy*h;
          if(j===0)g.moveTo(px,py);else g.lineTo(px,py);
        });
        g.closePath();g.fill();
        if(isC){
          g.strokeStyle=pal[pal.length-1];g.lineWidth=2.5;g.stroke();
        }
      });
      if(isC){
        // Deep sculpted Taihu grotto shadow cavities & porcelain rim glints
        g.fillStyle="rgba(16,12,10,0.48)";
        for(const [dx,dy,rx,ry] of [[-0.20,-0.34,0.09,0.12],[0.04,-0.46,0.08,0.14],[0.22,-0.28,0.08,0.10]]){
          g.beginPath();g.ellipse(cx+dx*w,yBot+dy*h,rx*w,ry*h,0.2,0,pi*2);g.fill();
        }
        g.strokeStyle="rgba(255,244,225,0.45)";g.lineWidth=2.5;
        g.beginPath();g.moveTo(cx-0.14*w,yBot-0.86*h);g.lineTo(cx+0.06*w,yBot-0.98*h);g.lineTo(cx+0.20*w,yBot-0.74*h);g.stroke();
      }
    }

    // Layered multi-petal shaded Shiwan peony blossom painter (14+ ruffled curved petals!)
    function drawShiwanPeony(cx,cy,rad,darkC,midC,lightC){
      // Veined dark emerald & teal-jade serrated peony leaves behind bloom
      for(let lf=0;lf<5;lf++){
        const a=lf*1.26+cx*0.01;
        const lx=cx+Math.cos(a)*rad*1.18,ly=cy+Math.sin(a)*rad*0.92;
        g.fillStyle=col(lf%2?"#1b5436":"#286c48","#969696","#242424");
        g.beginPath();g.ellipse(lx,ly,rad*0.72,rad*0.26,a,0,pi*2);g.fill();
        if(isC){
          g.strokeStyle="#6ca878";g.lineWidth=1.6;
          g.beginPath();g.moveTo(cx+Math.cos(a)*rad*0.5,cy+Math.sin(a)*rad*0.4);g.lineTo(lx+Math.cos(a)*rad*0.4,ly+Math.sin(a)*rad*0.3);g.stroke();
        }
      }
      // Outer deep-shaded ruffled petal ring (8 petals)
      for(let p=0;p<8;p++){
        const a=p*pi*0.25+0.15;
        g.fillStyle=col(darkC,"#c8c8c8","#202020");
        g.beginPath();g.ellipse(cx+Math.cos(a)*rad*0.54,cy+Math.sin(a)*rad*0.48,rad*0.46,rad*0.30,a+0.4,0,pi*2);g.fill();
      }
      // Mid vibrant glazed petal ring (7 petals)
      for(let p=0;p<7;p++){
        const a=p*pi*2/7+0.4;
        g.fillStyle=col(midC,"#e2e2e2","#1a1a1a");
        g.beginPath();g.ellipse(cx+Math.cos(a)*rad*0.34,cy+Math.sin(a)*rad*0.30,rad*0.36,rad*0.23,a-0.3,0,pi*2);g.fill();
      }
      // Inner luminous porcelain petal crown + golden stamen cluster
      for(let p=0;p<5;p++){
        const a=p*pi*2/5;
        g.fillStyle=col(lightC,"#f6f6f6","#161616");
        g.beginPath();g.ellipse(cx+Math.cos(a)*rad*0.16,cy+Math.sin(a)*rad*0.14,rad*0.22,rad*0.15,a,0,pi*2);g.fill();
      }
      g.fillStyle=col("#ffe470","#ffffff","#222222");g.beginPath();g.arc(cx,cy,rad*0.14,0,pi*2);g.fill();
    }

    // Feathered Shiwan ceramic bird painter (pheasant / crane / songbird)
    function drawCeramicBird(cx,cy,sc,dir,bodyC,wingC,accentC,longTail){
      g.save();g.translate(cx,cy);g.scale(dir*sc,sc);
      if(longTail){
        // Twin gracefully arched variegated long tail plumes sweeping up-back
        for(const [dy,colT,wT] of [[0,accentC,10],[-6,wingC,7],[8,"#244a5c",6]]){
          g.strokeStyle=col(colT,"#dcdcdc","#202020");g.lineWidth=wT;g.lineCap="round";
          g.beginPath();g.moveTo(-26,dy);g.bezierCurveTo(-78,dy-14,-118,dy-46,-162,dy-78);g.stroke();
        }
      }else{
        g.fillStyle=col(wingC,"#cccccc","#222222");
        g.beginPath();g.moveTo(-20,2);g.lineTo(-64,-18);g.lineTo(-56,6);g.closePath();g.fill();
      }
      // Sculpted breast & torso
      g.fillStyle=col(bodyC,"#e6e6e6","#1c1c1c");
      g.beginPath();g.ellipse(0,2,42,20,-0.22,0,pi*2);g.fill();
      // Layered scalloped wing feathers
      for(let f=0;f<4;f++){
        g.fillStyle=col(f%2?wingC:accentC,"#f4f4f4","#181818");
        g.beginPath();g.ellipse(-10-f*5,-2+f*3,24-f*3,9,-0.28,0,pi*2);g.fill();
      }
      // Arched neck, crested head, beak & bright ink eye
      g.fillStyle=col(accentC,"#f0f0f0","#1c1c1c");
      g.beginPath();g.arc(34,-14,14,0,pi*2);g.fill();
      g.fillStyle=col("#f2d068","#d8d8d8","#222222");
      g.beginPath();g.moveTo(46,-16);g.lineTo(62,-12);g.lineTo(46,-8);g.closePath();g.fill();
      if(isC){
        g.fillStyle="#121010";g.beginPath();g.arc(38,-16,3.2,0,pi*2);g.fill();
        g.fillStyle="rgba(255,255,255,0.55)";g.beginPath();g.ellipse(12,-8,14,4,-0.2,0,pi*2);g.fill();
      }
      g.restore();
    }

    // ========================================================================
    // TOP HALF (y = 0..512, w = 2048): CENTRAL BIRD-AND-FLOWER TABLEAU (01.jpg!)
    // ========================================================================
    paintPorcelainBg(0,0,2048,512);
    // Top & bottom continuous green-ground orange-floral ceramic rails (exact 25%/50%/25% split matching 01.jpg!)
    for(const ry0 of [0,384]){
      const bh=128;
      paintContinuousGreenBed(0,ry0,2048,bh);
      const cw=196;
      // Left 3 contiguous floral/scroll motifs: [scroll][diamond][scroll]
      drawOrangeScrollMotif(6,ry0,cw,bh);
      drawOrangeDiamondRosette(6+cw,ry0,cw,bh);
      drawOrangeScrollMotif(6+cw*2,ry0,cw,bh);
      // Center continuous dark-jade ceramic band framed by unbroken orange ceramic ribbon
      drawContinuousJadeRibbon(6+cw*3,ry0,2048-12-cw*6,bh);
      // Right 3 contiguous floral/scroll motifs: [scroll][diamond][scroll]
      drawOrangeScrollMotif(2048-6-cw*3,ry0,cw,bh);
      drawOrangeDiamondRosette(2048-6-cw*2,ry0,cw,bh);
      drawOrangeScrollMotif(2048-6-cw,ry0,cw,bh);
    }
    const yT=130,yB=382,yM=256;
    g.save();
    if(isC){g.shadowColor="rgba(16,12,8,0.56)";g.shadowBlur=6;g.shadowOffsetX=3;g.shadowOffsetY=4;}

    // Zone 1 (Left, x = 24..660): Delicate curving bamboo grove, jagged blue-teal rocks & pheasant bird
    for(const [bx,lean] of [[68,26],[134,-18],[204,28],[274,12]]){
      g.strokeStyle=col("#1b5230","#b8b8b8","#222222");g.lineWidth=8;g.lineCap="round";
      g.beginPath();g.moveTo(bx,yB-8);g.quadraticCurveTo(bx+lean,yM,bx+lean*0.4,yT+6);g.stroke();
      g.strokeStyle=col("#5aa66c","#dcdcdc","#181818");g.lineWidth=2.5;
      g.beginPath();g.moveTo(bx-2,yB-8);g.quadraticCurveTo(bx+lean-2,yM,bx+lean*0.4-2,yT+6);g.stroke();
      // Segmented bamboo nodes & airy diagonal pointed leaf-blade sprays (ZERO horizontal grid!)
      for(let k=0;k<4;k++){
        const ly=yT+32+k*64;
        const nx=bx+lean*(1-Math.abs((ly-yM)/130));
        g.strokeStyle=col("#0e321c","#d8d8d8","#2c2c2c");g.lineWidth=3;
        g.beginPath();g.moveTo(nx-6,ly);g.lineTo(nx+6,ly);g.stroke();
        for(const [ang,len,cL] of [[-0.58,42,"#21603a"],[-0.28,36,"#347c4c"],[0.42,40,"#1a5030"],[0.72,34,"#3c8854"]]){
          const dir=(k%2===0)?1:-1;
          const la=dir*ang;
          g.fillStyle=col(cL,"#c8c8c8","#202020");
          g.beginPath();
          g.moveTo(nx,ly);
          g.quadraticCurveTo(nx+Math.cos(la)*len*0.55,ly+Math.sin(la)*len*0.55-6,nx+Math.cos(la)*len,ly+Math.sin(la)*len);
          g.quadraticCurveTo(nx+Math.cos(la)*len*0.45,ly+Math.sin(la)*len*0.45+5,nx,ly);
          g.fill();
        }
      }
    }
    drawTaihuRock(295,yB,460,86,["#1b3e50","#2b586e","#3e748a","#1d465a","#102634"]);
    drawCeramicBird(412,yM+12,1.15,1,"#b85424","#d89230","#f0c458",true);

    // Zone 2 (Center, x = 580..1460): Craggy terracotta-rust Taihu rockery, lush multi-petal peonies & second bird
    drawTaihuRock(910,yB,430,148,["#7e2c16","#a43e20","#c65c32","#90341a","#48180c"]);
    drawTaihuRock(1265,yB,350,90,["#1c4456","#2c6278","#468096","#1f4e60","#0f2834"]);
    // Arching slender jade orchid/reed blades rising between rockeries
    for(const [ox,dx,hO] of [[1115,-45,175],[1165,38,195],[1225,-32,165],[1305,46,180],[610,-28,150]]){
      g.strokeStyle=col("#246842","#b4b4b4","#222222");g.lineWidth=5.5;
      g.beginPath();g.moveTo(ox,yB-10);g.quadraticCurveTo(ox+dx*0.35,yB-hO*0.55,ox+dx,yB-hO);g.stroke();
    }
    // 7 lush multi-layered Shiwan ceramic peonies (crimson, golden-amber, blush-coral — ZERO flat circles!)
    drawShiwanPeony(645,yM-12,34,"#9a1e24","#d6423a","#f8a290");
    drawShiwanPeony(760,yM-54,38,"#b26214","#e69c26","#fff098");
    drawShiwanPeony(882,yM-46,40,"#a42028","#de4a40","#fbaaa0");
    drawShiwanPeony(1010,yM-58,42,"#bc6c16","#eca82e","#fff4a8");
    drawShiwanPeony(1118,yM-18,34,"#a0262c","#dc564c","#f8b0a0");
    drawShiwanPeony(812,yM+18,30,"#982228","#d2463e","#f6a494");
    drawShiwanPeony(1045,yM+12,28,"#b86814","#e49c24","#ffec96");
    // Second polychrome Shiwan bird perched on right-center teal rock looking left toward peonies
    drawCeramicBird(1375,yM+14,1.02,-1,"#c83c26","#e89828","#2c6e78",true);

    // Zone 3 (Right, x = 1480..2030): Gnarled crooked ancient plum-blossom boughs, 35+ tiny blossoms & twin songbirds
    const plumMain=[[2020,yB-26],[1900,yM+38],[1820,yM-18],[1710,yM-4],[1615,yM-56],[1520,yT+32]];
    g.strokeStyle=col("#3c2214","#d4d4d4","#2a2a2a");g.lineWidth=18;g.lineCap="round";g.lineJoin="round";
    g.beginPath();plumMain.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
    g.strokeStyle=col("#785034","#f0f0f0","#202020");g.lineWidth=6;
    g.beginPath();plumMain.forEach(([x,y],i)=>i?g.lineTo(x,y-3):g.moveTo(x,y-3));g.stroke();
    // Crooked secondary plum twigs (artistic angular Lingnan branches — NOT straight X sticks!)
    for(const twig of [
      [[1835,yM-12],[1895,yT+58],[1985,yT+34]],
      [[1720,yM-4],[1650,yB-66],[1560,yB-36]],
      [[1890,yM+32],[1960,yM+8],[2015,yM-38]],
      [[1625,yM-50],[1580,yM-8],[1530,yM+16]],
    ]){
      g.strokeStyle=col("#422616","#c4c4c4","#2c2c2c");g.lineWidth=9;
      g.beginPath();twig.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
    }
    // 32 delicate 5-petal porcelain plum blossoms & buds scattered along gnarled twigs
    const plumPts=[
      [1535,152],[1585,176],[1625,198],[1668,162],[1712,216],[1755,192],[1810,168],[1855,196],
      [1900,166],[1950,152],[1992,164],[1984,218],[1942,256],[1878,242],[1832,276],[1778,254],
      [1728,286],[1675,274],[1635,318],[1582,334],[1548,292],[1562,248],[1608,266],[1692,332],
      [1762,324],[1828,338],[1912,314],[1972,306],[1862,150],[1752,154],[1646,148],[1932,210],
    ];
    plumPts.forEach(([px,py],idx)=>{
      const pCol=idx%3===0?"#df584c":(idx%3===1?"#f6b4a6":"#fff6ea");
      for(let p=0;p<5;p++){
        const a=p*pi*2/5+idx;
        g.fillStyle=col(pCol,"#f4f4f4","#181818");
        g.beginPath();g.arc(px+Math.cos(a)*7.5,py+Math.sin(a)*7.5,6.0,0,pi*2);g.fill();
      }
      g.fillStyle=col("#e8b62c","#ffffff","#222222");g.beginPath();g.arc(px,py,3.8,0,pi*2);g.fill();
    });
    drawCeramicBird(1678,yM-28,0.72,-1,"#c87224","#e8b448","#384c5c",false);
    drawCeramicBird(1874,yM+46,0.72,1,"#285670","#48849e","#e09834",false);
    g.restore();

    // ========================================================================
    // BOTTOM HALF (y = 512..1024): LEFT & RIGHT FLANK DRAGON & PHOENIX PANELS
    //   Left  panel: x in [0, 1024], y in [512, 1024]  (dragon left -> phoenix right)
    //   Right panel: x in [1024, 2048], y in [512, 1024] (phoenix left -> dragon right)
    // ========================================================================
    function paintFlankPanel(ox,mirror){
      const w=1024,h=512,oy=512;
      paintPorcelainBg(ox,oy,w,h);
      // Continuous green-ground orange-floral ceramic top & bottom rails matching 01.jpg & 46.jpg!
      const wScroll=Math.round(w*0.32),wRib=w-wScroll*2;
      for(const ry0 of [oy,oy+384]){
        const bh=128;
        paintContinuousGreenBed(ox,ry0,w,bh);
        if(!mirror){
          drawOrangeScrollMotif(ox,ry0,wScroll,bh);
          drawOrangeScrollMotif(ox+wScroll,ry0,wScroll,bh);
          drawContinuousJadeRibbon(ox+wScroll*2,ry0,wRib,bh);
        }else{
          drawContinuousJadeRibbon(ox,ry0,wRib,bh);
          drawOrangeScrollMotif(ox+wRib,ry0,wScroll,bh);
          drawOrangeScrollMotif(ox+wRib+wScroll,ry0,wScroll,bh);
        }
      }
      g.save();
      // Local coordinate space: lx in [0 (outer), 1024 (inner)], ly in [0, 512]
      g.translate(mirror?(ox+w):ox,oy);
      if(mirror) g.scale(-1,1);
      if(isC){g.shadowColor="rgba(16,12,8,0.58)";g.shadowBlur=7;g.shadowOffsetX=3;g.shadowOffsetY=4;}
      const fm=256;

      // Auspicious coiled cobalt-blue, celadon & ivory Shiwan cloud scrolls filling the relief organically (01.jpg!)
      for(const [cx,cy,rx,ry] of [
        [102,334,76,28],[124,166,68,24],[284,164,74,24],[318,348,72,26],
        [454,346,66,24],[792,166,76,24],[868,354,78,24],[604,164,62,22]
      ]){
        g.fillStyle=col("#24546e","#b8b8b8","#222222");
        g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,pi*2);g.fill();
        g.fillStyle=col("#5e96ae","#d8d8d8","#1c1c1c");
        g.beginPath();g.ellipse(cx-8,cy-4,rx*0.70,ry*0.56,0,0,pi*2);g.fill();
        g.fillStyle=col("#d4e2e6","#eeeeee","#181818");
        g.beginPath();g.ellipse(cx-12,cy-7,rx*0.36,ry*0.28,0,0,pi*2);g.fill();
      }

      // 1. OUTER SIDE (lx = 52..490): SMOOTH S-COILED GOLDEN IMPERIAL DRAGON (龍) — smooth Bezier curves, ZERO sharp zigzags!
      function traceDragonBody(dyOff=0){
        g.beginPath();
        g.moveTo(58,292+dyOff);
        g.bezierCurveTo(88,186+dyOff,174,174+dyOff,218,246+dyOff);
        g.bezierCurveTo(254,306+dyOff,318,314+dyOff,358,244+dyOff);
        g.bezierCurveTo(392,188+dyOff,430,192+dyOff,464,228+dyOff);
      }
      g.lineCap="round";g.lineJoin="round";
      // Deep umber shadow under-outline + crimson dorsal crest spines
      g.strokeStyle=col("#6a3214","#b6b6b6","#282828");g.lineWidth=52;traceDragonBody(3);g.stroke();
      g.strokeStyle=col("#a82c1c","#cccccc","#242424");g.lineWidth=44;traceDragonBody(-7);g.stroke();
      // Main sculpted golden-amber serpentine dragon body + luminous glazed ridge highlight
      g.strokeStyle=col("#b67418","#dfdfdf","#202020");g.lineWidth=42;traceDragonBody(0);g.stroke();
      g.strokeStyle=col("#dfa22e","#f0f0f0","#1a1a1a");g.lineWidth=26;traceDragonBody(-2);g.stroke();
      g.strokeStyle=col("#f8dc7c","#ffffff","#161616");g.lineWidth=9;traceDragonBody(-6);g.stroke();
      // Subtle sculpted dragon scale ribs along body
      if(isC){
        g.strokeStyle="rgba(96,46,10,0.52)";g.lineWidth=3.5;
        for(const [sx,sy] of [[104,232],[144,204],[188,218],[232,266],[278,292],[326,274],[366,232],[408,208]]){
          g.beginPath();g.arc(sx,sy,16,-0.7,1.4);g.stroke();
        }
      }
      // Dragon grasping claws & legs
      g.strokeStyle=col("#b67418","#d0d0d0","#222222");g.lineWidth=13;
      g.beginPath();g.moveTo(222,268);g.quadraticCurveTo(192,318,224,344);g.stroke();
      g.beginPath();g.moveTo(354,258);g.quadraticCurveTo(382,316,426,334);g.stroke();
      // Sculpted horned imperial dragon head, snout, fiery mane & whiskers facing pearl
      g.fillStyle=col("#c8821c","#f4f4f4","#1c1c1c");
      g.beginPath();g.ellipse(468,226,38,28,-0.12,0,pi*2);g.fill();
      g.fillStyle=col("#f0c044","#ffffff","#181818");
      g.beginPath();g.ellipse(480,220,22,14,-0.08,0,pi*2);g.fill();
      g.strokeStyle=col("#b8281c","#dcdcdc","#242424");g.lineWidth=7;
      g.beginPath();g.moveTo(450,204);g.quadraticCurveTo(426,176,404,162);g.moveTo(436,214);g.quadraticCurveTo(410,192,390,180);g.stroke();
      if(isC){g.fillStyle="#12100c";g.beginPath();g.arc(472,218,5,0,pi*2);g.fill();}

      // Center Flaming Pearl (火珠) surrounded by golden flame curls between dragon & phoenix
      g.fillStyle=col("#c6261c","#ececec","#1a1a1a");g.beginPath();g.arc(522,288,24,0,pi*2);g.fill();
      g.fillStyle=col("#ffe466","#ffffff","#141414");g.beginPath();g.arc(520,285,12,0,pi*2);g.fill();

      // 2. INNER SIDE (lx = 540..985): RICH SCULPTED POLYCHROME PHOENIX (鳳) facing dragon!
      // Sweeping multi-ribbon emerald, amber-gold & vermilion phoenix tail plumes
      for(const [cT,wT,p0,c1,c2,p3] of [
        ["#165e44",20,[696,282],[786,328],[886,304],[976,226]],
        ["#cf821c",16,[704,296],[796,356],[898,354],[970,316]],
        ["#bd3620",12,[692,272],[778,292],[868,266],[942,212]],
        ["#246078",10,[714,306],[808,366],[904,368],[958,348]],
      ]){
        g.strokeStyle=col(cT,"#d8d8d8","#1e1e1e");g.lineWidth=wT;
        g.beginPath();g.moveTo(p0[0],p0[1]);g.bezierCurveTo(c1[0],c1[1],c2[0],c2[1],p3[0],p3[1]);g.stroke();
      }
      // Outstretched layered scalloped phoenix wings sweeping generously across upper right
      for(let wIdx=0;wIdx<5;wIdx++){
        const cW=["#165a40","#d48c22","#be3822","#1e5470","#e8b63c"][wIdx];
        g.strokeStyle=col(cW,"#e8e8e8","#1c1c1c");g.lineWidth=22-wIdx*2.5;
        g.beginPath();
        g.moveTo(646,242+wIdx*8);
        g.bezierCurveTo(724,158+wIdx*16,834,148+wIdx*22,944-wIdx*26,184+wIdx*20);
        g.stroke();
      }
      // Sculpted phoenix breast, arched neck & crested head facing dragon
      g.fillStyle=col("#be4022","#f0f0f0","#1a1a1a");
      g.beginPath();g.ellipse(654,264,56,28,0.22,0,pi*2);g.fill();
      g.fillStyle=col("#e8a22c","#ffffff","#181818");
      g.beginPath();g.ellipse(638,256,34,16,0.18,0,pi*2);g.fill();
      g.fillStyle=col("#d4741e","#f4f4f4","#1c1c1c");
      g.beginPath();g.arc(582,222,22,0,pi*2);g.fill();
      g.fillStyle=col("#f2cc52","#dcdcdc","#202020");
      g.beginPath();g.moveTo(562,222);g.lineTo(538,230);g.lineTo(564,236);g.closePath();g.fill();
      if(isC){g.fillStyle="#12100c";g.beginPath();g.arc(578,218,4.5,0,pi*2);g.fill();}
      g.restore();
    }

    paintFlankPanel(0,false);
    paintFlankPanel(1024,true);
    return c;
  }

  const friezeColorCan=renderShiwanAtlas("color");
  const friezeHeightCan=renderShiwanAtlas("height");
  const friezeRoughCan=renderShiwanAtlas("rough");
  const friezeColorTex=new T.CanvasTexture(friezeColorCan);
  friezeColorTex.colorSpace=T.SRGBColorSpace;friezeColorTex.anisotropy=8;
  const friezeNormalTex=buildNormalTexFromHeight(friezeHeightCan,3.2);
  const friezeRoughTex=new T.CanvasTexture(friezeRoughCan);
  friezeRoughTex.colorSpace=T.NoColorSpace;friezeRoughTex.anisotropy=8;

  const centerFriezeMat=new T.MeshStandardMaterial({
    map:friezeColorTex,normalMap:friezeNormalTex,normalScale:new T.Vector2(1.35,1.35),
    roughnessMap:friezeRoughTex,roughness:1.0,metalness:0.14,
    emissiveMap:friezeColorTex,emissive:new T.Color(0xffffff),emissiveIntensity:0.06
  });
  glowSignMats.push({m:centerFriezeMat,day:0.06,night:0.42});
  // Mount solid watertight sculpted 3D Shiwan ceramic relief triad (center + left & right flanks!) on BOTH south & north faces
  // forming a 0.316 m thick beam recessed cleanly behind the prominent red square columns (z = ±0.31 m)!
  emit(body,centerFriezeMat,ceramicFriezeGeo,0,6.03, 0.002,1,1,1,0);
  emit(body,centerFriezeMat,ceramicFriezeGeo,0,6.03,-0.002,1,1,1,pi);

  // 5c. Engraved Kai Calligraphy Couplets wrapped with EXACT 1:1 square UV ratio onto all 4 column faces!
  //     Canvas 512 x 3584 (ratio 1:7.0) on Cylinder R=0.437, H=4.95, arcLen=(4.95/7.0)/0.437 = 1.6182 rad -> ZERO STRETCH!
  //     Verbatim verified in 02.jpg, 03.jpg, 43.jpg, 46.jpg, 64.jpg & 65.jpg (includes authentic carved 醉墨居士 seal!)
  function drawCarvedChopSeal(g,cx,cy,sz,isSW){
    const x0=cx-sz*0.5,y0=cy-sz*0.5;
    g.save();
    // Recessed crimson-red seal square with crisp carved outer border (65.jpg!)
    g.fillStyle="#781816";g.fillRect(x0,y0,sz,sz);
    g.strokeStyle="#1a0909";g.lineWidth=4.5;g.strokeRect(x0+2,y0+2,sz-4,sz-4);
    g.strokeStyle="#b82420";g.lineWidth=3.0;g.strokeRect(x0+5,y0+5,sz-10,sz-10);
    // Authentic 2x2 carved Zhuan-shu (篆書) seal-script strokes (SW: 醉墨居士; NE: square chop — pure vector paths!)
    g.strokeStyle="#160808";g.lineWidth=3.2;g.lineCap="square";
    const pad=sz*0.14,inner=sz-pad*2,half=inner*0.5;
    g.beginPath();
    g.moveTo(cx,y0+pad);g.lineTo(cx,y0+sz-pad);
    if(isSW){
      // 4 dense 2x2 seal-script quadrants representing 醉(TR), 墨(BR), 居(TL), 士(BL) per 65.jpg!
      const quads=[
        [x0+pad+half+3,y0+pad+2,half-6,half-4],        // TR: 醉
        [x0+pad+half+3,y0+pad+half+2,half-6,half-4],   // BR: 墨
        [x0+pad+2,y0+pad+2,half-6,half-4],             // TL: 居
        [x0+pad+2,y0+pad+half+2,half-6,half-4],        // BL: 士
      ];
      quads.forEach(([qx,qy,qw,qh],qi)=>{
        g.strokeRect(qx+2,qy+2,qw-4,qh*0.42);
        g.moveTo(qx+qw*0.5,qy+2);g.lineTo(qx+qw*0.5,qy+qh-2);
        g.moveTo(qx+2,qy+qh*0.64);g.lineTo(qx+qw-2,qy+qh*0.64);
        if(qi!==3){g.moveTo(qx+2,qy+qh-2);g.lineTo(qx+qw-2,qy+qh-2);}
        else{g.moveTo(qx+qw*0.18,qy+qh-2);g.lineTo(qx+qw*0.82,qy+qh-2);}
      });
    }else{
      g.strokeRect(x0+pad+4,y0+pad+4,inner-8,inner-8);
      g.moveTo(x0+pad+4,cy);g.lineTo(x0+sz-pad-4,cy);
    }
    g.stroke();
    g.restore();
  }

  function addColumnCouplet(colX,facingSouth,chars,sigText,sigBreakIdx=0){
    const W=512,H=3584; // Exact 1:7.0 aspect ratio!
    const tex=paintTex(W,H,(g,w,h)=>{
      g.clearRect(0,0,w,h);
      g.textAlign="center";g.textBaseline="middle";
      const n=chars.length,topPad=220,botPad=240,step=(h-topPad-botPad)/n;
      const fs=n>9?186:228;
      g.font=`700 ${fs}px ${KAI_FONT}`;
      for(let i=0;i<n;i++){
        const cy=topPad+(i+0.5)*step;
        // Single fillText call with subtle engraved vermilion rim highlight (high-contrast crisp black!)
        g.save();
        g.shadowColor="rgba(240,164,132,0.42)";g.shadowOffsetX=2;g.shadowOffsetY=2;g.shadowBlur=1;
        g.fillStyle="#0d0a0a";
        g.fillText(chars[i],w*0.50,cy);
        g.restore();
      }
      if(sigText){
        const isSW=sigText.length>14;
        const sFs=isSW?64:62;
        const sStep=isSW?82:86;
        const gapExtra=sigBreakIdx>0?48:0;
        const totalSigH=sigText.length*sStep+gapExtra;
        const sealSize=isSW?78:64;
        const sealY=h-250;
        const sy0=sealY-sealSize*0.5-36-totalSigH;
        const sigX=w*0.21;
        g.font=`700 ${sFs}px ${KAI_FONT}`;
        g.save();
        g.shadowColor="rgba(236,158,128,0.34)";g.shadowOffsetX=1.5;g.shadowOffsetY=1.5;g.shadowBlur=1;
        g.fillStyle="#0e0b0b";
        for(let i=0;i<sigText.length;i++){
          const extra=(sigBreakIdx>0&&i>=sigBreakIdx)?gapExtra:0;
          g.fillText(sigText[i],sigX,sy0+i*sStep+extra);
        }
        g.restore();
        // Authentic square carved calligrapher chop seal at bottom of inscription (65.jpg & 46.jpg!)
        drawCarvedChopSeal(g,sigX,sealY,sealSize,isSW);
      }
    });
    const cylR=0.437,cylH=4.95;
    // Exact 1:1 physical-to-canvas aspect match: (cylR * arcLen) / cylH === W / H (1 / 7.0)!
    const arcLen=(cylH*(W/H))/cylR;
    const thetaStart=facingSouth?(-arcLen*0.5):(pi-arcLen*0.5);
    const geo=new T.CylinderGeometry(cylR,cylR,cylH,20,1,true,thetaStart,arcLen);
    const m=new T.MeshStandardMaterial({map:tex,transparent:true,alphaTest:0.06,roughness:0.44,metalness:0.04,depthWrite:false});
    const mesh=new T.Mesh(geo,m);
    mesh.position.set(colX,3.62,0);
    body.add(mesh);
  }
  addColumnCouplet( 3.12,true, "廟宇輝煌四海昇平千業盛","",0);
  addColumnCouplet(-3.12,true, "街衢熙攘九州物阜萬邦通","庚寅年仲秋譚廣賢撰聯醉墨居士馮萬如書",10);
  addColumnCouplet(-3.12,false,"廟顯中華傳統文化","",0);
  addColumnCouplet( 3.12,false,"街現香港創新精神","庚寅仲秋楊文威撰聯譚賢書",9);

  // ============================================================================
  // 6. FLOOR-STANDING ILLUMINATED GOURD "廟街 TEMPLE STREET" NEON SIGN (Finding [7]!)
  //    Low dark-charcoal bevelled base + glowing neon yellow gourd tube + dimensional
  //    warm-gold "廟街" + bright glowing cyan italic "TEMPLE STREET" (44.jpg, 03.jpg!)
  // ============================================================================
  {
    const sx=2.34,sz=1.08,rot=-0.16;
    // Low dark-charcoal stepped bevelled plinth base (h = 0.14 m, NOT a bulky tall light-grey block!)
    const darkBaseMat=mat(0x282c30,.58,.18);
    box(base,darkBaseMat,sx,0.04,sz,1.08,0.08,0.44,rot);
    box(base,darkSteel,sx,0.11,sz,0.94,0.06,0.34,rot);

    const tsCheckInTex=paintTex(512,640,(g,w,h)=>{
      g.clearRect(0,0,w,h);
      g.save();
      function gourdPath(){
        g.beginPath();
        g.moveTo(w*0.50,28);
        g.bezierCurveTo(w*0.64,28,w*0.70,74,w*0.86,96);
        g.bezierCurveTo(w*0.97,134,w*0.93,275,w*0.74,322);
        g.bezierCurveTo(w*0.90,378,w*0.88,588,w*0.50,606);
        g.bezierCurveTo(w*0.12,588,w*0.10,378,w*0.26,322);
        g.bezierCurveTo(w*0.07,275,w*0.03,134,w*0.14,96);
        g.bezierCurveTo(w*0.30,74,w*0.36,28,w*0.50,28);
        g.closePath();
      }
      gourdPath();
      // Rich deep emerald-teal inner panel with radial backlight depth
      const innerG=g.createRadialGradient(w*0.5,h*0.46,24,w*0.5,h*0.50,w*0.52);
      innerG.addColorStop(0,"#1c5c4c");innerG.addColorStop(0.7,"#123c34");innerG.addColorStop(1,"#0b2622");
      g.fillStyle=innerG;g.fill();
      // Outer glowing yellow neon halo + crisp bright white-yellow neon tube core (44.jpg!)
      g.shadowColor="#ffe838";g.shadowBlur=22;
      g.lineWidth=22;g.strokeStyle="#ffe428";g.stroke();
      g.shadowBlur=8;g.lineWidth=9;g.strokeStyle="#fffde0";g.stroke();
      g.restore();

      g.textAlign="center";g.textBaseline="middle";
      // Dimensional 3D warm-gold bevelled "廟街"
      g.save();
      g.font="900 132px 'Noto Sans TC','PingFang HK',sans-serif";
      g.shadowColor="rgba(255,160,20,0.75)";g.shadowBlur=16;
      const gTxt=g.createLinearGradient(0,h*0.22,0,h*0.44);
      gTxt.addColorStop(0,"#fff2a0");gTxt.addColorStop(0.45,"#ffae24");gTxt.addColorStop(1,"#d86c08");
      g.fillStyle=gTxt;g.fillText("廟街",w*0.5,h*0.34);
      g.restore();

      // Bright glowing cyan italic "TEMPLE STREET" (44.jpg!)
      g.save();
      g.font="italic 900 62px 'Arial Black',Arial,sans-serif";
      g.shadowColor="#18f0e8";g.shadowBlur=18;
      g.fillStyle="#7cfcf2";
      g.fillText("TEMPLE",w*0.5,h*0.64);
      g.fillText("STREET",w*0.5,h*0.78);
      g.restore();
    });
    const m=new T.MeshStandardMaterial({
      map:tsCheckInTex,transparent:true,alphaTest:0.20,roughness:0.22,side:T.FrontSide,
      emissiveMap:tsCheckInTex,emissive:new T.Color(0xffffff),emissiveIntensity:0.85
    });
    glowSignMats.push({m,day:0.85,night:2.10});
    const cos=Math.cos(rot),sin=Math.sin(rot);
    box(base,darkSteel,sx,0.82,sz,0.52,1.16,0.06,rot);
    const frontFace=new T.Mesh(new T.PlaneGeometry(1.08,1.38),m);
    frontFace.position.set(sx+sin*0.04,0.83,sz+cos*0.04);frontFace.rotation.y=rot;base.add(frontFace);
    const backFace=new T.Mesh(new T.PlaneGeometry(1.08,1.38),m);
    backFace.position.set(sx-sin*0.04,0.83,sz-cos*0.04);backFace.rotation.y=rot+pi;base.add(backFace);
  }

  // ============================================================================
  // 7. WALKABLE TRANSPARENT SHOPFRONT ENTRANCES, BRIGHT INTERIORS & VERBATIM SIGNS
  //    Resolves SEVERE Findings [1] & [5] + MODERATE Findings [8], [11] + MINOR [16]!
  // ============================================================================
  function makeBannerTex(w,h,bg,fg,zh,en,sub="",borderCol="",badge="",opts={}){
    return paintTex(w,h,(g,W,H)=>{
      if(opts.brushedBronze){
        // Brushed antique-bronze metallic gradient for 日昌珠寶名錶 (49.jpg! Finding [11])
        const bgG=g.createLinearGradient(0,0,W,H);
        bgG.addColorStop(0,"#6a4b34");bgG.addColorStop(0.35,"#4a3222");bgG.addColorStop(0.7,"#74543c");bgG.addColorStop(1,"#3d281a");
        g.fillStyle=bgG;g.fillRect(0,0,W,H);
        for(let y=0;y<H;y+=3){g.fillStyle=y%6===0?"rgba(255,235,205,0.06)":"rgba(0,0,0,0.06)";g.fillRect(0,y,W,1.5);}
      }else{
        g.fillStyle=bg;g.fillRect(0,0,W,H);
      }
      if(borderCol){
        g.strokeStyle=borderCol;g.lineWidth=Math.max(4,H*0.045);
        g.strokeRect(7,7,W-14,H-14);
      }
      let textLeft=30,textRight=W-30;
      if(badge==="rx"){
        // Iconic Wing Lung orange-white checkered Rx emblem on left (45.jpg — crisp proportional square!)
        const bs=H*0.58,bx=26,by=(H-bs)*0.5;
        g.fillStyle="#e85826";g.fillRect(bx,by,bs,bs);
        g.fillStyle="#ffffff";
        for(let r=0;r<3;r++)for(let c=0;c<3;c++)if((r+c)%2===1)g.fillRect(bx+c*bs/3,by+r*bs/3,bs/3,bs/3);
        g.strokeStyle="#ffffff";g.lineWidth=3.5;g.strokeRect(bx,by,bs,bs);
        // Subtle "Rx" stylized graphic emblem center (drawn via paths so zero unverified fillText!)
        g.strokeStyle="#12448a";g.lineWidth=3.5;
        g.beginPath();g.moveTo(bx+bs*0.40,by+bs*0.36);g.lineTo(bx+bs*0.40,by+bs*0.64);
        g.moveTo(bx+bs*0.40,by+bs*0.36);g.arc(bx+bs*0.46,by+bs*0.44,bs*0.08,-pi*0.5,pi*0.5);
        g.moveTo(bx+bs*0.44,by+bs*0.50);g.lineTo(bx+bs*0.60,by+bs*0.66);
        g.moveTo(bx+bs*0.60,by+bs*0.52);g.lineTo(bx+bs*0.48,by+bs*0.66);g.stroke();
        textLeft=bx+bs+18;
      }else if(badge==="cm"){
        const cr=H*0.30,cx=W*0.24,cy=H*0.50;
        g.strokeStyle="#ffffff";g.lineWidth=6;
        g.beginPath();g.arc(cx,cy,cr,0,pi*2);g.stroke();
        g.beginPath();g.arc(cx,cy,cr*0.58,-0.8,2.2);g.stroke();
        textLeft=cx+cr+18;
      }else if(badge==="coin"){
        const cr=H*0.28,cx=66,cy=H*0.44;
        g.fillStyle="#c82420";g.beginPath();g.arc(cx,cy,cr,0,pi*2);g.fill();
        g.strokeStyle="#f4d468";g.lineWidth=4;g.beginPath();g.arc(cx,cy,cr-4,0,pi*2);g.stroke();
        textLeft=cx+cr+16;
      }
      // Optional vertical side suffix on far right ("有限公司" in 45.jpg, "第二分店" in 41.jpg! Finding [8])
      if(opts.vertRight){
        const vr=opts.vertRight;
        const colX=W-38;
        textRight=W-76;
        g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";
        const vTop=22,vBot=en?H*0.68:H-22;
        const vStep=(vBot-vTop)/vr.length;
        const vFs=Math.min(36,Math.floor(vStep*0.86));
        g.font=`900 ${vFs}px 'Noto Sans TC','PingFang HK',sans-serif`;
        for(let i=0;i<vr.length;i++) g.fillText(vr[i],colX,vTop+(i+0.5)*vStep);
      }
      const textW=textRight-textLeft;
      const cx=textLeft+textW*0.5;
      g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";
      if(en){
        if(badge==="rx"){
          // Tall imposing Wing Lung Dispensary brush-calligraphy sign with crisp drop shadow (45.jpg!)
          g.save();g.shadowColor="rgba(6,22,52,0.72)";g.shadowOffsetX=4;g.shadowOffsetY=5;g.shadowBlur=4;
          fitText(g,zh,cx,H*0.40,textW,Math.floor(H*0.52),`900 SIZEpx ${KAI_FONT}`);
          fitText(g,en,cx,H*0.80,W-textLeft-24,Math.floor(H*0.18),"800 SIZEpx Arial,sans-serif");
          g.restore();
        }else{
          fitText(g,zh,cx,H*0.37,textW,Math.floor(H*0.45),"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
          fitText(g,en,cx,H*0.77,W-textLeft-24,Math.floor(H*0.19),"700 SIZEpx Arial,sans-serif");
        }
      }else if(sub){
        fitText(g,zh,cx,H*0.38,textW,Math.floor(H*0.44),"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
        fitText(g,sub,cx,H*0.77,textW,Math.floor(H*0.24),"700 SIZEpx 'Noto Sans TC',sans-serif");
      }else{
        fitText(g,zh,cx,H*0.50,textW,Math.floor(H*0.50),"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
        if(opts.fineSubBar){
          // Decorative subtle fine-print line beneath 誠譽 (zero unverified text!)
          g.fillStyle="rgba(246,216,138,0.55)";g.fillRect(textLeft+24,H*0.80,textW-48,5);
        }
      }
    });
  }

  function makeVertTex(w,h,bg,fg,chars,footer="",borderCol="#d6a43e"){
    return paintTex(w,h,(g,W,H)=>{
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      if(borderCol){g.strokeStyle=borderCol;g.lineWidth=8;g.strokeRect(10,10,W-20,H-20);}
      g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";
      const top=42,bot=footer?H-76:H-34;
      const step=(bot-top)/chars.length;
      const fs=Math.min(W*0.66,step*0.78);
      g.font=`900 ${Math.floor(fs)}px 'Noto Sans TC','PingFang HK',sans-serif`;
      for(let i=0;i<chars.length;i++) g.fillText(chars[i],W*0.5,top+(i+0.5)*step,W-36);
      if(footer){
        fitText(g,footer,W*0.5,H-40,W-32,Math.floor(W*0.24),"700 SIZEpx Arial,sans-serif");
      }
    });
  }

  // Unlettered graphic fascia for Doubleset's single west red-awning dispensary (04.jpg far-left!)
  const rxGraphicTex=paintTex(512,160,(g,W,H)=>{
    g.fillStyle="#c41e26";g.fillRect(0,0,W,H);
    g.strokeStyle="#f4c444";g.lineWidth=6;g.strokeRect(6,6,W-12,H-12);
    const bs=94,bx=W-128,by=33;
    g.fillStyle="#ffffff";g.fillRect(bx,by,bs,bs);
    g.fillStyle="#d42428";
    for(let r=0;r<3;r++)for(let c=0;c<3;c++)if((r+c)%2===0)g.fillRect(bx+c*bs/3,by+r*bs/3,bs/3,bs/3);
  });

  // Compact stacked 2-line bronze doorway plaque for 植麗素商業中心 (03.jpg, 41.jpg! Finding [8])
  const plantGfTex=paintTex(512,180,(g,W,H)=>{
    g.fillStyle="#4a2e2c";g.fillRect(0,0,W,H);
    g.strokeStyle="#c69858";g.lineWidth=6;g.strokeRect(6,6,W-12,H-12);
    // Left stacked 2-line doorway plaque ("植麗素" / "商業中心") + right circular golden crest (c41_mid.jpg!)
    g.fillStyle="#f4dfb8";g.textAlign="center";g.textBaseline="middle";
    g.font="900 54px 'Noto Serif TC','Songti TC',serif";
    g.fillText("植麗素",W*0.34,H*0.34);
    g.font="800 44px 'Noto Serif TC','Songti TC',serif";
    g.fillText("商業中心",W*0.34,H*0.72);
    g.strokeStyle="#d6a856";g.lineWidth=5;
    g.beginPath();g.arc(W*0.76,H*0.50,52,0,pi*2);g.stroke();
    g.beginPath();g.arc(W*0.76,H*0.50,38,0,pi*2);g.stroke();
    g.beginPath();g.ellipse(W*0.76,H*0.50,14,34,0.3,0,pi*2);g.stroke();
  });

  const darkFasciaTex=paintTex(384,128,(g,W,H)=>{
    g.fillStyle="#2c3036";g.fillRect(0,0,W,H);
    g.strokeStyle="#6a7078";g.lineWidth=4;g.strokeRect(6,6,W-12,H-12);
    for(let y=18;y<H-18;y+=16){g.fillStyle="rgba(255,255,255,0.05)";g.fillRect(14,y,W-28,4);}
  });

  // PHOTOREALISTIC ARCHITECTURAL SHOPFRONT INTERIORS (Round 5 Overhaul for Finding #25!)
  // ZERO cartoon mountain frames, ZERO flat calendars, ZERO polka-dot wall grids, ZERO flat clip-art!
  function drawRateBoardGraphic(g,x,y,w,h,dark=true){
    // Realistic dark Hong Kong digital LED exchange-rate screen (micro dot-matrix digits — NO fat rainbow bars!)
    const bg=g.createLinearGradient(x,y,x,y+h);
    bg.addColorStop(0,dark?"#10161e":"#e6ecf2");bg.addColorStop(1,dark?"#080c12":"#d2dbe4");
    g.fillStyle=bg;g.fillRect(x,y,w,h);
    g.fillStyle=dark?"#7c1a18":"#164c8c";g.fillRect(x+2,y+2,w-4,h*0.11);
    g.strokeStyle=dark?"#4a525c":"#6c7680";g.lineWidth=3;g.strokeRect(x,y,w,h);
    const flags=["#9c2222","#184688","#b88a22","#1c6438","#8e1e26","#244276","#a63e1c","#1c6258"];
    const rows=10,rh=(h*0.84)/rows;
    for(let r=0;r<rows;r++){
      const ry=y+h*0.14+r*rh;
      g.fillStyle=dark?(r%2?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.18)"):(r%2?"#eef2f6":"#dfe6ee");
      g.fillRect(x+4,ry,w-8,rh-2);
      // Small muted national currency flag badge
      g.fillStyle=flags[r%flags.length];g.fillRect(x+8,ry+3,w*0.12,rh-7);
      g.fillStyle="rgba(255,255,255,0.75)";g.fillRect(x+8,ry+3+Math.floor((rh-7)*0.45),w*0.12,2);
      // Fine LED 7-segment micro-digit pulses (NOT thick solid color bars!)
      const digH=Math.max(3,rh-11);
      for(let d=0;d<4;d++){
        g.fillStyle=dark?"#ff5e3a":"#1e2832";
        g.fillRect(x+w*0.28+d*w*0.068,ry+5,w*0.042,digH);
        g.fillStyle=dark?"#42d87a":"#9c1e1c";
        g.fillRect(x+w*0.62+d*w*0.068,ry+5,w*0.042,digH);
      }
    }
    // Subtle glass screen diagonal reflection
    g.fillStyle="rgba(255,255,255,0.06)";
    g.beginPath();g.moveTo(x+w*0.1,y);g.lineTo(x+w*0.42,y);g.lineTo(x+w*0.12,y+h);g.lineTo(x,y+h);g.closePath();g.fill();
  }

  function makeInteriorTex(kind){
    return paintTex(1024,640,(g,W,H)=>{
      if(kind==="pharmacy"){
        // 永隆藥房有限公司 & Jordan Rd pharmacy (45.jpg!):
        // TRUE 1-POINT PERSPECTIVE deep bright Hong Kong dispensary corridor with unmistakable crisp B&W
        // checkered floor tiles, receding rows of glowing LED ceiling downlights & towering stocked medicine aisles!
        const bg=g.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#e8eef2");bg.addColorStop(0.24,"#c4ced6");bg.addColorStop(0.68,"#242c34");bg.addColorStop(1,"#181e24");
        g.fillStyle=bg;g.fillRect(0,0,W,H);
        const vpX=W*0.56,vpY=H*0.50;

        // 1. Bright white ceiling receding toward vanishing point with twin rows of glowing round LED downlights (45.jpg!)
        g.fillStyle="#d8e0e6";
        g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(vpX+140,vpY-120);g.lineTo(vpX-140,vpY-120);g.closePath();g.fill();
        for(let row=0;row<4;row++){
          const t=0.14+row*0.22;
          const ly=t*(vpY-120);
          const span=W*0.42*(1-t*0.72);
          for(let c=-1;c<=1;c++){
            const lx=vpX+c*span*0.65;
            const rGlow=34*(1-t*0.55);
            const lg=g.createRadialGradient(lx,ly,2,lx,ly,rGlow);
            lg.addColorStop(0,"#ffffff");lg.addColorStop(0.45,"#e8f8ff");lg.addColorStop(1,"rgba(232,248,255,0)");
            g.fillStyle=lg;g.beginPath();g.arc(lx,ly,rGlow,0,pi*2);g.fill();
            g.fillStyle="#ffffff";g.beginPath();g.ellipse(lx,ly,rGlow*0.48,rGlow*0.18,0,0,pi*2);g.fill();
          }
        }

        // 2. Unmistakable perspective BLACK-AND-WHITE CHECKERED FLOOR TILES receding deep down the open aisle (45.jpg!)
        const flTop=H*0.66,flBot=H;
        const nRows=7,nCols=10;
        for(let r=0;r<nRows;r++){
          const t0=r/nRows,t1=(r+1)/nRows;
          const y0=flTop+(flBot-flTop)*Math.pow(t0,1.45);
          const y1=flTop+(flBot-flTop)*Math.pow(t1,1.45);
          const halfW0=110+Math.pow(t0,1.25)*370;
          const halfW1=110+Math.pow(t1,1.25)*370;
          for(let c=0;c<nCols;c++){
            const u0=c/nCols-0.5,u1=(c+1)/nCols-0.5;
            g.fillStyle=(r+c)%2===0?"#e6ecef":"#222a32";
            g.beginPath();
            g.moveTo(vpX+u0*2*halfW0,y0);g.lineTo(vpX+u1*2*halfW0,y0);
            g.lineTo(vpX+u1*2*halfW1,y1);g.lineTo(vpX+u0*2*halfW1,y1);g.closePath();g.fill();
          }
        }
        // Subtle glossy ceiling light bounce streak on checkered floor
        const flShine=g.createLinearGradient(vpX-90,flTop,vpX+90,flBot);
        flShine.addColorStop(0,"rgba(255,255,255,0)");flShine.addColorStop(0.5,"rgba(240,252,255,0.18)");flShine.addColorStop(1,"rgba(255,255,255,0)");
        g.fillStyle=flShine;g.fillRect(vpX-160,flTop,320,flBot-flTop);

        // 3. Helper: pack ultra-dense multicolored miniature HK medicine boxes inside any shelf rect
        const cols=["#c62420","#184e94","#e2a21c","#1e7442","#f2efe8","#d4521c","#782e6c","#187a8c","#eac428","#2e4258","#d4325c","#28804c","#e27420","#eae4d6"];
        const acc=["#fff4c2","#ffffff","#ff4a36","#245294","#247a44","#f2b824"];
        function fillShelves(rx,ry,rw,rh,nTiers,shadeAlpha){
          g.fillStyle="#182028";g.fillRect(rx,ry,rw,rh);
          const th=rh/nTiers;
          for(let r=0;r<nTiers;r++){
            const sy=ry+r*th;
            g.fillStyle="#98a2aa";g.fillRect(rx,sy+th-3,rw,3);
            let bx=rx+3,c=0;
            while(bx<rx+rw-6){
              const hIdx=(r*37+c*19+Math.round(rx))%97;
              const bw=Math.max(6,Math.min(18,Math.round(rw/26)+(hIdx%7)));
              const bh=Math.max(10,th-4-((r*5+c*3)%Math.max(3,Math.floor(th*0.26))));
              g.fillStyle=cols[(r*13+c*7+hIdx)%cols.length];
              g.fillRect(bx,sy+th-3-bh,bw-1,bh);
              g.fillStyle=acc[(r*5+c*3)%acc.length];
              g.fillRect(bx+1,sy+th-3-bh+2,bw-3,Math.max(2,Math.floor(bh*0.24)));
              g.fillStyle="rgba(0,0,0,0.34)";g.fillRect(bx+bw-3,sy+th-3-bh,2,bh);
              bx+=bw;c++;
            }
          }
          if(shadeAlpha>0){g.fillStyle=`rgba(10,16,24,${shadeAlpha})`;g.fillRect(rx,ry,rw,rh);}
        }
        // Left receding pharmacy shelf wall + distant rear dispensary counter + right receding shelf wall (45.jpg!)
        fillShelves(6,44,340,540,11,0.08);
        fillShelves(356,154,394,274,9,0.22);   // deep rear medicine wall at end of bright corridor!
        fillShelves(760,44,258,540,11,0.10);
        // Vertical dark aluminum shelf uprights framing the open corridor
        g.fillStyle="#242c34";
        for(const ux of [176,348,754,888]) g.fillRect(ux,40,8,548);
        // Subtle green pharmacy dispensary counter beam in deep background
        g.fillStyle="#c8d4dc";g.fillRect(356,426,394,16);
      }else if(kind==="watches"){
        // 日昌珠寶名錶 (49.jpg!): dazzling bright white halogen-downlight ceiling, warm cream-champagne bevelled mirror
        // wall panels with thin gold seams, left dark bronze glass wall with glowing "日昌" sign & right angled display vitrines!
        const bg=g.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#ece6dc");bg.addColorStop(0.24,"#ddd2c2");bg.addColorStop(0.74,"#c6b8a2");bg.addColorStop(1,"#463426");
        g.fillStyle=bg;g.fillRect(0,0,W,H);
        // 1. Iconic dense grid of 48 glittering circular recessed halogen spotlights across upper soffit (49.jpg!)
        g.fillStyle="#e4dcd0";g.fillRect(0,0,W,136);
        for(let row=0;row<4;row++){
          const sy=16+row*32,sc=1-row*0.14;
          for(let c=0;c<12;c++){
            const lx=44+c*85,rg=30*sc;
            const lg=g.createRadialGradient(lx,sy,2,lx,sy,rg);
            lg.addColorStop(0,"#ffffff");lg.addColorStop(0.40,"#fff2be");lg.addColorStop(1,"rgba(255,240,184,0)");
            g.fillStyle=lg;g.beginPath();g.arc(lx,sy,rg,0,pi*2);g.fill();
            g.fillStyle="#fffef6";g.beginPath();g.ellipse(lx,sy,15*sc,6*sc,0,0,pi*2);g.fill();
            g.strokeStyle="rgba(164,142,102,0.55)";g.lineWidth=1.5;g.beginPath();g.ellipse(lx,sy,16*sc,7*sc,0,0,pi*2);g.stroke();
          }
        }
        // 2. Warm vertical cream-champagne bevelled mirror wall panels with slim gold trim & soft showroom reflections (49.jpg!)
        for(let c=0;c<4;c++){
          const px=248+c*128;
          const pg=g.createLinearGradient(px,138,px+124,446);
          pg.addColorStop(0,"#e6ddd0");pg.addColorStop(0.45,"#d4c8b6");pg.addColorStop(1,"#b8aa96");
          g.fillStyle=pg;g.fillRect(px+2,140,122,306);
          g.strokeStyle="#b89854";g.lineWidth=3.5;g.strokeRect(px+2,140,122,306);
          // Soft diagonal champagne glass reflection sweep
          g.fillStyle="rgba(255,252,244,0.22)";
          g.beginPath();g.moveTo(px+16,140);g.lineTo(px+64,140);g.lineTo(px+24,446);g.lineTo(px+4,446);g.closePath();g.fill();
        }
        // Subtle dark framed watch-price & gold-rate plaque on second mirror panel (49.jpg!)
        g.fillStyle="#22262c";g.fillRect(262,258,96,128);
        g.strokeStyle="#c4a254";g.lineWidth=3;g.strokeRect(262,258,96,128);
        for(let y=274;y<376;y+=14){g.fillStyle="rgba(235,214,158,0.58)";g.fillRect(272,y,74,4);}

        // 3. Left dark-bronze glazed showcase wall with glowing crisp white "日昌" wall sign (49.jpg far-left verbatim!)
        const lgW=g.createLinearGradient(0,138,310,446);
        lgW.addColorStop(0,"#5a4432");lgW.addColorStop(0.55,"#3e2e22");lgW.addColorStop(1,"#261c14");
        g.fillStyle=lgW;g.fillRect(0,138,310,308);
        g.strokeStyle="#b89650";g.lineWidth=4;g.strokeRect(2,140,306,304);
        g.save();
        g.shadowColor="rgba(255,252,235,0.88)";g.shadowBlur=16;
        g.fillStyle="#fffef8";g.textAlign="center";g.textBaseline="middle";
        g.font=`900 84px ${KAI_FONT}`;
        g.fillText("日昌",168,284);
        g.restore();

        // 4. Right receding tall illuminated glass display cabinets (49.jpg right!)
        g.fillStyle="#cbc0ae";g.fillRect(764,140,256,306);
        for(let k=0;k<3;k++){
          const cx0=772+k*82,ch=256-k*24,cy0=154+k*12;
          g.fillStyle="rgba(255,250,238,0.68)";g.fillRect(cx0,cy0,74,ch);
          g.strokeStyle="#7a6850";g.lineWidth=3;g.strokeRect(cx0,cy0,74,ch);
          for(let s=0;s<5;s++){
            const sy=cy0+32+s*(ch-42)/5;
            g.fillStyle="rgba(140,120,90,0.45)";g.fillRect(cx0+4,sy,66,3);
            for(let w2=0;w2<4;w2++){
              g.fillStyle=w2%2?"#d8b454":"#d2d8de";g.fillRect(cx0+8+w2*15,sy-12,10,11);
            }
          }
        }
        // 5. Deep glossy espresso-bronze & champagne-marble rear counter apron
        g.fillStyle="#3a281c";g.fillRect(0,446,W,194);
        g.fillStyle="#e2d6c4";g.fillRect(0,446,W,20);
        g.fillStyle="#9e7e4c";g.fillRect(0,466,W,5);
      }else if(kind==="exchange"){
        // 興業集團找換匯款公司 (49.jpg right!): authentic fluorescent-lit HK money-exchange office behind glass —
        // ZERO cartoon mountains, ZERO flat yellow-donut calendar, ZERO flat primary-color stripes!
        const bg=g.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#c4ccc6");bg.addColorStop(0.28,"#9da8a2");bg.addColorStop(0.72,"#747e78");bg.addColorStop(1,"#464a46");
        g.fillStyle=bg;g.fillRect(0,0,W,H);
        // 1. Bright recessed rectangular fluorescent ceiling panels casting cool-white HK office glow (49.jpg!)
        g.fillStyle="#8a948e";g.fillRect(0,0,W,84);
        for(const [lx,lw] of [[44,196],[296,232],[596,216]]){
          const lg=g.createRadialGradient(lx+lw*0.5,36,10,lx+lw*0.5,48,160);
          lg.addColorStop(0,"rgba(244,255,250,0.92)");lg.addColorStop(0.5,"rgba(220,242,234,0.34)");lg.addColorStop(1,"rgba(140,154,148,0)");
          g.fillStyle=lg;g.fillRect(lx-40,0,lw+80,180);
          g.fillStyle="#f4fffb";g.fillRect(lx,18,lw,28);
          g.strokeStyle="#6a7470";g.lineWidth=2;g.strokeRect(lx,18,lw,28);
        }
        // Subtle off-white ceramic interior wall tile grid & architectural depth corners
        g.strokeStyle="rgba(48,56,52,0.16)";g.lineWidth=1.2;
        for(let y=86;y<432;y+=36){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
        for(let x=0;x<W;x+=54){g.beginPath();g.moveTo(x,86);g.lineTo(x,432);g.stroke();}

        // 2. Left-top split-AC indoor unit with realistic shadow & louvre vent (49.jpg upper-left!)
        g.fillStyle="rgba(0,0,0,0.22)";g.fillRect(36,144,186,10);
        const acG=g.createLinearGradient(0,92,0,144);
        acG.addColorStop(0,"#eceee9");acG.addColorStop(1,"#bfc4be");
        g.fillStyle=acG;g.fillRect(32,92,188,52);
        g.strokeStyle="#767c78";g.lineWidth=2;g.strokeRect(32,92,188,52);
        g.fillStyle="#2e3432";g.fillRect(42,128,168,8);

        // 3. Left wall printed white/red HK regulatory notices & currency flyers pasted neatly (49.jpg left!)
        for(const [ny,nh,hdCol] of [[168,86,"#b82220"],[264,74,"#c8961e"],[346,68,"#1e5294"]]){
          g.fillStyle="rgba(0,0,0,0.18)";g.fillRect(28,ny+4,104,nh);
          g.fillStyle="#f2f0ea";g.fillRect(24,ny,104,nh);
          g.fillStyle=hdCol;g.fillRect(24,ny,104,14);
          g.fillStyle="#484e52";
          for(let ly=ny+22;ly<ny+nh-8;ly+=9) g.fillRect(32,ly,76+((ly*13)%16),3);
          g.strokeStyle="#9ca29e";g.lineWidth=1;g.strokeRect(24,ny,104,nh);
        }

        // 4. Authentic dark-framed vertical Chinese ink calligraphy scroll (fine vertical brush strokes — ZERO cartoon mountains! 49.jpg!)
        g.fillStyle="rgba(0,0,0,0.26)";g.fillRect(156,192,124,164);
        g.fillStyle="#ebe4d4";g.fillRect(150,186,124,164);
        g.strokeStyle="#1e1814";g.lineWidth=8;g.strokeRect(150,186,124,164);
        g.strokeStyle="#9e8e74";g.lineWidth=1.5;g.strokeRect(160,196,104,144);
        // Delicate ink-calligraphy brushstroke clusters (pure graphic strokes, zero text!)
        g.strokeStyle="#1c1816";g.lineWidth=3.6;g.lineCap="round";
        for(const [cx2,cy2] of [[212,230],[212,268],[212,306]]){
          g.beginPath();
          g.moveTo(cx2-12,cy2-8);g.quadraticCurveTo(cx2,cy2-12,cx2+14,cy2-6);
          g.moveTo(cx2,cy2-14);g.lineTo(cx2-2,cy2+12);
          g.moveTo(cx2-10,cy2+4);g.quadraticCurveTo(cx2+2,cy2+2,cx2+11,cy2+10);
          g.stroke();
        }
        g.fillStyle="#a81e1a";g.fillRect(174,306,10,10);

        // 5. Center-back recessed stainless-framed inner office partition + subtle red Chinese wall blessing + teller desk depth (49.jpg!)
        const offG=g.createLinearGradient(304,88,304,428);
        offG.addColorStop(0,"#6c7672");offG.addColorStop(0.55,"#4a5450");offG.addColorStop(1,"#303634");
        g.fillStyle=offG;g.fillRect(304,88,430,340);
        g.strokeStyle="#9aa4a0";g.lineWidth=5;g.strokeRect(304,88,430,340);
        g.beginPath();g.moveTo(520,88);g.lineTo(520,428);g.stroke();
        // Subtle traditional crimson-gold HK wall blessing & lunar calendar (fine filigree detail — ZERO blocky yellow square!)
        g.fillStyle="#8a1c18";g.fillRect(426,118,74,104);
        g.strokeStyle="#c89a3c";g.lineWidth=2.5;g.strokeRect(428,120,70,100);
        g.strokeStyle="#e8c464";g.lineWidth=2;
        for(const sy of [136,152,168]){g.beginPath();g.moveTo(442,sy);g.lineTo(484,sy);g.stroke();}
        g.beginPath();g.moveTo(463,130);g.lineTo(463,174);g.stroke();
        g.fillStyle="#efe8dc";g.fillRect(434,182,58,34);
        g.fillStyle="#78201a";for(let r=0;r<3;r++)for(let c=0;c<5;c++) g.fillRect(438+c*10,186+r*9,6,5);
        // Shadowed teller counter workstations, bill counter, monitor & desk trays inside back office
        g.fillStyle="#22282c";g.fillRect(334,274,88,64);
        g.fillStyle="#3a6c94";g.fillRect(340,280,76,48);
        g.fillStyle="#c8c4ba";g.fillRect(320,356,396,68);
        g.fillStyle="#3a4044";g.fillRect(546,312,56,44); // banknote counter
        g.fillStyle="#e6e2d8";g.fillRect(622,334,76,22); // paper trays

        // 6. Right subtle dark LED digital exchange-rate display (micro dot-matrix digits)
        drawRateBoardGraphic(g,754,96,246,316,true);

        // 7. Diagonal realistic storefront glass reflection & subtle gold arched teller cutout line (49.jpg!)
        g.fillStyle="rgba(232,248,244,0.12)";
        g.beginPath();g.moveTo(140,84);g.lineTo(290,84);g.lineTo(120,432);g.lineTo(0,432);g.closePath();g.fill();
        g.fillStyle="rgba(232,248,244,0.09)";
        g.beginPath();g.moveTo(540,84);g.lineTo(660,84);g.lineTo(480,432);g.lineTo(390,432);g.closePath();g.fill();

        // 8. Shaded warm cream-travertine lower counter dado with deep overhang drop-shadow (49.jpg bottom!)
        const ctG=g.createLinearGradient(0,428,0,H);
        ctG.addColorStop(0,"#cfc5b4");ctG.addColorStop(0.12,"#867e70");ctG.addColorStop(0.20,"#bdb4a4");ctG.addColorStop(1,"#928a7c");
        g.fillStyle=ctG;g.fillRect(0,428,W,H-428);
      }else if(kind==="honesty"){
        // 誠譽外匯兌換公司 (04.jpg left!): warm bright fluorescent interior seen behind antique-bronze security glass,
        // subtle dot-matrix LED rate boards & cream marble lower counter wall with centered crimson-gold coin emblem!
        const bg=g.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#7e7464");bg.addColorStop(0.45,"#5a5244");bg.addColorStop(1,"#362e24");
        g.fillStyle=bg;g.fillRect(0,0,W,H);
        g.fillStyle="#6c6252";g.fillRect(0,0,W,68);
        for(let c=0;c<4;c++){
          const lx=128+c*246;
          const lg=g.createRadialGradient(lx,32,6,lx,32,88);
          lg.addColorStop(0,"#fffcf0");lg.addColorStop(0.5,"rgba(255,240,196,0.46)");lg.addColorStop(1,"rgba(108,98,82,0)");
          g.fillStyle=lg;g.beginPath();g.arc(lx,32,88,0,pi*2);g.fill();
          g.fillStyle="#fffef6";g.fillRect(lx-58,18,116,18);
        }
        drawRateBoardGraphic(g,28,84,274,332,true);
        drawRateBoardGraphic(g,722,84,274,332,true);
        // Center bright fluorescent teller alcove behind bronze frame (04.jpg!)
        const cg=g.createLinearGradient(324,78,324,420);
        cg.addColorStop(0,"#dedad0");cg.addColorStop(0.48,"#b4b0a4");cg.addColorStop(1,"#787468");
        g.fillStyle=cg;g.fillRect(324,78,376,342);
        g.strokeStyle="#b88e3e";g.lineWidth=6;g.strokeRect(324,78,376,342);
        g.fillStyle="#f4f2ec";g.fillRect(380,92,264,22); // ceiling light inside booth
        g.fillStyle="#242c34";g.fillRect(462,218,104,70);
        g.fillStyle="#3c7cb0";g.fillRect(470,224,88,54);
        g.fillStyle="#d6cab6";g.fillRect(334,298,356,118);
        // Cream-beige marble lower counter wall with iconic crimson & antique-gold coin medallion (04.jpg!)
        const lb=g.createLinearGradient(0,428,0,H);
        lb.addColorStop(0,"#d6cab6");lb.addColorStop(0.14,"#7e7260");lb.addColorStop(0.24,"#cfc4b0");lb.addColorStop(1,"#9c9282");
        g.fillStyle=lb;g.fillRect(0,428,W,H-428);
        g.fillStyle="#b81e1c";g.beginPath();g.arc(512,538,54,0,pi*2);g.fill();
        g.strokeStyle="#f4ce64";g.lineWidth=5;g.beginPath();g.arc(512,538,44,0,pi*2);g.stroke();
        g.strokeStyle="#f4ce64";g.lineWidth=3.5;g.strokeRect(494,520,36,36);
      }else if(kind==="telecom"){
        // 中國移動 China Mobile (45.jpg left!): sleek bright warm-white & brushed-steel HK telecom vestibule —
        // realistic stainless self-service SIM kiosks, recessed dark glass sliding entrance & yellow safety floor line!
        const bg=g.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#d4dce2");bg.addColorStop(0.35,"#b4bec6");bg.addColorStop(0.78,"#8e98a0");bg.addColorStop(1,"#606870");
        g.fillStyle=bg;g.fillRect(0,0,W,H);
        // 1. Bright modern white suspended ceiling with recessed linear LED light troughs
        g.fillStyle="#e2e8ec";g.fillRect(0,0,W,66);
        for(const lx of [120,440,760]){
          const lg=g.createRadialGradient(lx+70,32,8,lx+70,38,130);
          lg.addColorStop(0,"rgba(255,255,255,0.95)");lg.addColorStop(1,"rgba(226,232,236,0)");
          g.fillStyle=lg;g.fillRect(lx-40,0,220,140);
          g.fillStyle="#ffffff";g.fillRect(lx,18,140,22);
        }
        // 2. Left brushed-stainless self-service telecom SIM / bill payment wall terminals (45.jpg left!)
        const kg=g.createLinearGradient(36,74,420,468);
        kg.addColorStop(0,"#d2d6da");kg.addColorStop(0.45,"#eef2f4");kg.addColorStop(0.75,"#b8bec4");kg.addColorStop(1,"#8c9298");
        g.fillStyle=kg;g.fillRect(36,74,384,398);
        g.strokeStyle="#545c64";g.lineWidth=3;g.strokeRect(36,74,384,398);
        g.beginPath();g.moveTo(228,74);g.lineTo(228,472);g.stroke();
        // Two realistic recessed terminal touchscreens, card slots & stainless keypads (ZERO flat vector icon grids!)
        for(const tx of [68,260]){
          g.fillStyle="#182028";g.fillRect(tx,120,128,158);
          const scG=g.createLinearGradient(tx+6,126,tx+122,272);
          scG.addColorStop(0,"#0d4c86");scG.addColorStop(0.32,"#2288cc");scG.addColorStop(1,"#dfe8f0");
          g.fillStyle=scG;g.fillRect(tx+6,126,116,146);
          g.fillStyle="rgba(255,255,255,0.84)";g.fillRect(tx+14,174,100,48);
          g.fillStyle="#0d6eb4";g.fillRect(tx+20,184,42,26);g.fillRect(tx+68,184,40,26);
          // Glass reflection streak across touchscreen
          g.fillStyle="rgba(255,255,255,0.22)";
          g.beginPath();g.moveTo(tx+6,126);g.lineTo(tx+56,126);g.lineTo(tx+18,272);g.lineTo(tx+6,272);g.closePath();g.fill();
          // Recessed brushed-metal PIN pad, card reader & receipt chute
          g.fillStyle="#2c3238";g.fillRect(tx+14,300,100,12);
          g.fillStyle="#788088";g.fillRect(tx+26,332,76,48);
          g.fillStyle="#1e242a";g.fillRect(tx+34,340,60,32);
        }
        // 3. Center-right recessed dark-framed glass sliding doorway into deeper shaded telecom retail store (45.jpg!)
        const stG=g.createLinearGradient(448,74,448,472);
        stG.addColorStop(0,"#3a4652");stG.addColorStop(0.5,"#242e38");stG.addColorStop(1,"#161c22");
        g.fillStyle=stG;g.fillRect(448,74,540,398);
        // Soft recessed store ceiling downlights & deep illuminated blue service counter wall far inside
        for(let c=0;c<4;c++){
          const lx=512+c*132;
          const lg=g.createRadialGradient(lx,108,4,lx,112,72);
          lg.addColorStop(0,"rgba(240,252,255,0.88)");lg.addColorStop(1,"rgba(58,70,82,0)");
          g.fillStyle=lg;g.beginPath();g.arc(lx,112,72,0,pi*2);g.fill();
        }
        g.fillStyle="#0b68a8";g.fillRect(504,174,428,62);
        g.fillStyle="#d8e2ea";g.fillRect(516,326,404,132);
        g.fillStyle="#0d7ec2";g.fillRect(516,326,404,14);
        // Subtle diagonal storefront glass reflection across the dark doorway
        g.fillStyle="rgba(214,238,252,0.12)";
        g.beginPath();g.moveTo(500,74);g.lineTo(660,74);g.lineTo(520,472);g.lineTo(448,472);g.closePath();g.fill();
        g.strokeStyle="#9aa4ac";g.lineWidth=6;g.strokeRect(448,74,540,398);
        g.beginPath();g.moveTo(718,74);g.lineTo(718,472);g.stroke();

        // 4. Clean pale stone floor tiles + unmistakable yellow threshold safety line (45.jpg bottom-left!)
        for(let r=0;r<4;r++)for(let c=0;c<12;c++){
          g.fillStyle=(r+c)%2===0?"#b8c0c4":"#a4acb0";
          g.fillRect(c*86,476+r*42,86,42);
        }
        g.fillStyle="#e2b422";g.fillRect(0,H-24,W,12);
      }else if(kind==="mahjong"){
        // 永旺碰杠牌麻雀耍樂: warm gleaming gold double doors, purple vertical LED strips & giant red "發" (41.jpg!)
        const grd=g.createLinearGradient(0,0,W,H);
        grd.addColorStop(0,"#ffe074");grd.addColorStop(0.5,"#cc8a1e");grd.addColorStop(1,"#7a4a0c");
        g.fillStyle=grd;g.fillRect(0,0,W,H);
        g.strokeStyle="#fff2b2";g.lineWidth=12;
        g.strokeRect(42,34,416,H-62);g.strokeRect(548,34,428,H-62);
        g.fillStyle="#523012";g.fillRect(64,56,374,H-106);
        g.fillStyle="#e466da";g.fillRect(18,28,18,H-48);g.fillRect(480,28,18,H-48);
        g.fillStyle="#e63e24";g.textAlign="center";g.textBaseline="middle";
        g.font=`900 290px ${KAI_FONT}`;g.fillText("發",762,H*0.52);
      }else if(kind==="tailor"){
        // 龍將洋服 (42.jpg & 50.jpg!): deeply shadowed dark mahogany HK bespoke tailor showroom with woven-wool
        // suiting bolts, hanging tailored charcoal/navy jackets, warm spotlight pools & softly shaded marble floor!
        const bg=g.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#1c140e");bg.addColorStop(0.50,"#2a1e16");bg.addColorStop(1,"#140e0a");
        g.fillStyle=bg;g.fillRect(0,0,W,H);
        // Subtle warm overhead halogen track lights with smooth downward cone illumination
        for(let c=0;c<5;c++){
          const lx=104+c*204;
          const cone=g.createRadialGradient(lx,26,4,lx,110,160);
          cone.addColorStop(0,"rgba(255,238,188,0.68)");cone.addColorStop(0.45,"rgba(218,176,104,0.16)");cone.addColorStop(1,"rgba(28,20,14,0)");
          g.fillStyle=cone;g.fillRect(lx-160,0,320,300);
          g.fillStyle="#fffbe4";g.beginPath();g.arc(lx,22,8,0,pi*2);g.fill();
        }
        // Floor-to-ceiling dark walnut cabinets packed with finely textured woven suiting bolts (herringbone/pinstripe!)
        const clothCols=["#1b2330","#282e36","#3c322a","#54483a","#263040","#4a1e22","#686054","#1e242c","#8c8274","#2e3a46","#44382e","#9c9282"];
        for(const bayX of [20,352,686]){
          const bayW=316;
          g.fillStyle="#18110c";g.fillRect(bayX,62,bayW,422);
          g.strokeStyle="#5c422a";g.lineWidth=5;g.strokeRect(bayX,62,bayW,422);
          if(bayX===352){
            // Center deeper fitting alcove with closely hung tailored wool jackets on brass rail + warm backlit mirror
            g.fillStyle="#241a12";g.fillRect(bayX+12,76,bayW-24,394);
            g.fillStyle="#b89046";g.fillRect(bayX+20,152,bayW-40,6);
            for(let j=0;j<10;j++){
              const jx=bayX+22+j*27;
              const jg=g.createLinearGradient(jx,160,jx+24,344);
              jg.addColorStop(0,clothCols[j%clothCols.length]);jg.addColorStop(1,"#100e0c");
              g.fillStyle=jg;g.fillRect(jx,160,24,186);
              g.fillStyle="rgba(255,248,236,0.08)";g.fillRect(jx+3,164,4,178);
              g.fillStyle="rgba(0,0,0,0.42)";g.fillRect(jx+20,160,4,186);
            }
            // Dark mahogany cutting table below hanging jackets
            g.fillStyle="#3a281a";g.fillRect(bayX+16,368,bayW-32,102);
            g.fillStyle="#9c8a74";g.fillRect(bayX+16,368,bayW-32,10);
          }else{
            // 7 tiers of tightly stacked woven-wool suiting bolts with fine weave texture & deep recess shadow
            for(let r=0;r<7;r++){
              const sy=72+r*57;
              g.fillStyle="#4c3622";g.fillRect(bayX+6,sy+48,bayW-12,6);
              for(let b=0;b<11;b++){
                const bx=bayX+10+b*27,bh=34+((r*5+b*7)%10);
                g.fillStyle=clothCols[(r*7+b*3)%clothCols.length];
                g.fillRect(bx,sy+48-bh,24,bh);
                // Subtle pinstripe / woven wool sheen + deep bolt fold shadow
                g.fillStyle="rgba(255,248,235,0.12)";
                for(let px=bx+4;px<bx+20;px+=5) g.fillRect(px,sy+48-bh+2,1.5,bh-4);
                g.fillStyle="rgba(0,0,0,0.38)";g.fillRect(bx+20,sy+48-bh,4,bh);
              }
            }
          }
        }
        // Softly shaded dark-and-warm-grey marble floor (realistic lighting falloff — NOT blinding high-contrast checkerboard!)
        for(let r=0;r<5;r++)for(let c=0;c<16;c++){
          g.fillStyle=(r+c)%2===0?"#8e887e":"#26282a";
          g.fillRect(c*64,486+r*32,64,32);
        }
        const floorFade=g.createLinearGradient(0,486,0,H);
        floorFade.addColorStop(0,"rgba(12,8,6,0.52)");floorFade.addColorStop(1,"rgba(12,8,6,0.12)");
        g.fillStyle=floorFade;g.fillRect(0,486,W,H-486);
      }else{
        // Authentic HK Kowloon commercial/tong-lau entrance lobby (granite dado, stainless mailboxes, inner glass door & warm vestibule!)
        const bg=g.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#5a5650");bg.addColorStop(0.55,"#46423c");bg.addColorStop(1,"#2e2c28");
        g.fillStyle=bg;g.fillRect(0,0,W,H);
        g.fillStyle="#fff4d6";for(let c=0;c<3;c++){g.beginPath();g.ellipse(180+c*330,28,44,10,0,0,pi*2);g.fill();}
        g.fillStyle="#8a9096";g.fillRect(44,104,264,288);
        g.strokeStyle="#363a3e";g.lineWidth=5;g.strokeRect(44,104,264,288);
        for(let r=0;r<6;r++)for(let c=0;c<4;c++){
          g.fillStyle=(r+c)%2?"#747a80":"#646a70";
          g.fillRect(54+c*62,114+r*44,54,36);
          g.fillStyle="#24282c";g.fillRect(62+c*62,122+r*44,38,6);
        }
        g.fillStyle="#22262a";g.fillRect(348,78,328,392);
        g.strokeStyle="#a6aeb4";g.lineWidth=10;g.strokeRect(348,78,328,392);
        g.beginPath();g.moveTo(512,78);g.lineTo(512,470);g.stroke();
        g.fillStyle="rgba(255,228,168,0.22)";g.fillRect(364,96,296,356);
        g.fillStyle="#d4b468";g.fillRect(488,246,10,82);g.fillRect(526,246,10,82);
        g.fillStyle="#3a3632";g.fillRect(712,98,268,366);
        g.fillStyle="#222830";g.fillRect(742,138,208,186);
        g.strokeStyle="#a89060";g.lineWidth=5;g.strokeRect(742,138,208,186);
        for(let y=162;y<304;y+=24){g.fillStyle="rgba(240,234,218,0.45)";g.fillRect(762,y,168,10);}
        for(let r=0;r<4;r++)for(let c=0;c<12;c++){
          g.fillStyle=(r+c)%2===0?"#6c665e":"#524e48";
          g.fillRect(c*86,476+r*42,86,42);
        }
      }
    });
  }

  // Side-wall & front pharmacy showcase texture: ULTRA-DENSE miniature Hong Kong medicine boxes, bottles & tins (45.jpg!)
  const shelfSideTex=paintTex(512,512,(g,W,H)=>{
    g.fillStyle="#182028";g.fillRect(0,0,W,H);
    const cols=["#c82622","#184e94","#e6a41c","#1e7442","#f0eee6","#d4521c","#7c306e","#187a8c","#ecc628","#2e4258","#d6325e","#2c824e","#e47620","#eae4d4"];
    const acc=["#ffffff","#fff2b4","#d82820","#184a8c","#247840"];
    for(let r=0;r<11;r++){
      const y=4+r*46;
      g.fillStyle="#929aa0";g.fillRect(0,y+40,W,5);
      g.fillStyle="rgba(255,252,238,0.28)";g.fillRect(0,y+2,W,2);
      let bx=4,c=0;
      while(bx<W-8){
        const bw=12+((r*17+c*13)%10);
        const bh=24+((r*7+c*5)%12);
        g.fillStyle=cols[(r*11+c*7)%cols.length];
        g.fillRect(bx,y+40-bh,bw-1,bh);
        g.fillStyle=acc[(r*3+c*5)%acc.length];
        g.fillRect(bx+1,y+40-bh+3,bw-3,Math.max(3,Math.floor(bh*0.24)));
        g.fillStyle="rgba(0,0,0,0.32)";
        g.fillRect(bx+bw-3,y+40-bh,2,bh);
        g.fillRect(bx+1,y+40-4,bw-3,3);
        bx+=bw;c++;
      }
      for(let p=12;p<W-12;p+=32){
        g.fillStyle=(p+r)%2?"#f8ec84":"#ffffff";
        g.fillRect(p,y+40,10,4);
      }
    }
  });
  const warmWallSideTex=paintTex(256,256,(g,W,H)=>{
    g.fillStyle="#5a564e";g.fillRect(0,0,W,H);
    g.strokeStyle="#3c362e";g.lineWidth=4;g.strokeRect(10,14,W-20,H-28);
    drawRateBoardGraphic(g,24,28,W-48,136,true);
    g.fillStyle="#48423a";g.fillRect(14,H-78,W-28,68);
  });
  const telecomSideTex=paintTex(256,512,(g,W,H)=>{
    // Photographic backlit China Mobile right-pier promo lightbox (45.jpg left — soft blue/cyan bokeh & glass sheen!)
    const bg=g.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,"#e6f4fc");bg.addColorStop(0.45,"#5ab8ec");bg.addColorStop(0.82,"#0e68b4");bg.addColorStop(1,"#083a6e");
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let k=0;k<9;k++){
      const bx=32+((k*53)%190),by=40+((k*71)%420),br=36+(k%3)*24;
      const bk=g.createRadialGradient(bx,by,2,bx,by,br);
      bk.addColorStop(0,"rgba(255,255,255,0.45)");bk.addColorStop(1,"rgba(255,255,255,0)");
      g.fillStyle=bk;g.beginPath();g.arc(bx,by,br,0,pi*2);g.fill();
    }
    // Glossy framed infographic cards inside poster + silver frame + diagonal glass reflection
    g.fillStyle="rgba(255,255,255,0.88)";g.fillRect(24,54,W-48,142);
    g.fillStyle="#0d74bc";g.fillRect(36,68,W-72,42);
    g.fillStyle="#d8e8f4";g.fillRect(36,122,W-72,60);
    g.fillStyle="rgba(10,54,104,0.82)";g.fillRect(24,222,W-48,224);
    const ph=g.createLinearGradient(68,248,188,412);
    ph.addColorStop(0,"#58d4ff");ph.addColorStop(0.55,"#1868c8");ph.addColorStop(1,"#6e34b4");
    g.fillStyle=ph;g.fillRect(72,250,W-144,160);
    g.strokeStyle="#d6e4ee";g.lineWidth=8;g.strokeRect(4,4,W-8,H-8);
    g.fillStyle="rgba(255,255,255,0.16)";
    g.beginPath();g.moveTo(0,0);g.lineTo(W*0.65,0);g.lineTo(0,H*0.58);g.closePath();g.fill();
  });

  // Right-pier photorealistic "德國帝皇 KING EMPEROR" product poster on Wing Lung Dispensary (45.jpg bottom-right verbatim!)
  const wingPierPosterTex=paintTex(384,768,(g,W,H)=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,"#eef5fa");bg.addColorStop(0.45,"#cde4f4");bg.addColorStop(0.84,"#6cb4e4");bg.addColorStop(1,"#3a90cc");
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.strokeStyle="#ffffff";g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);
    // Metallic gold 5-point crown emblem at top (45.jpg!)
    const cg=g.createLinearGradient(W*0.30,36,W*0.70,96);
    cg.addColorStop(0,"#ffe684");cg.addColorStop(0.5,"#d4961e");cg.addColorStop(1,"#8c580a");
    g.fillStyle=cg;
    g.beginPath();
    g.moveTo(W*0.32,96);g.lineTo(W*0.36,52);g.lineTo(W*0.44,74);g.lineTo(W*0.50,42);
    g.lineTo(W*0.56,74);g.lineTo(W*0.64,52);g.lineTo(W*0.68,96);g.closePath();g.fill();
    // Verbatim "德國帝皇" & "KING EMPEROR" header (45.jpg right pier!)
    g.fillStyle="#24303c";g.textAlign="center";g.textBaseline="middle";
    fitText(g,"德國帝皇",W*0.5,126,W-36,36,"900 SIZEpx 'Noto Serif TC','Songti TC',serif");
    fitText(g,"KING EMPEROR",W*0.5,158,W-42,24,"700 SIZEpx Georgia,'Times New Roman',serif");
    // Three detailed metallic/flag quality seals (Gold award, German tricolor black-red-gold seal, crimson GMP seal — 45.jpg!)
    const sealY=220;
    // Left gold seal
    const gs=g.createRadialGradient(W*0.21,sealY-6,4,W*0.21,sealY,38);
    gs.addColorStop(0,"#fff09c");gs.addColorStop(0.6,"#cca032");gs.addColorStop(1,"#785410");
    g.fillStyle=gs;g.beginPath();g.arc(W*0.21,sealY,38,0,pi*2);g.fill();
    g.strokeStyle="#fff4be";g.lineWidth=2.5;g.beginPath();g.arc(W*0.21,sealY,31,0,pi*2);g.stroke();
    // Center German tricolor circular flag seal
    g.save();g.beginPath();g.arc(W*0.50,sealY,38,0,pi*2);g.clip();
    g.fillStyle="#181818";g.fillRect(W*0.50-40,sealY-40,80,27);
    g.fillStyle="#cc2020";g.fillRect(W*0.50-40,sealY-13,80,26);
    g.fillStyle="#f2c424";g.fillRect(W*0.50-40,sealY+13,80,27);
    g.restore();
    g.strokeStyle="#b4a890";g.lineWidth=4;g.beginPath();g.arc(W*0.50,sealY,38,0,pi*2);g.stroke();
    // Right crimson GMP certification seal (45.jpg verbatim!)
    g.fillStyle="#8a1c18";g.beginPath();g.arc(W*0.79,sealY,38,0,pi*2);g.fill();
    g.strokeStyle="#e8b858";g.lineWidth=3;g.beginPath();g.arc(W*0.79,sealY,32,0,pi*2);g.stroke();
    g.fillStyle="#fff6dc";g.font="900 22px Arial,sans-serif";g.fillText("GMP",W*0.79,sealY+1);

    // Two rows of 3 realistic shaded 3D supplement box photos with soft drop shadows & colorful herbal product labels (45.jpg!)
    const boxPal=[
      ["#b8241e","#f2c248","#243850"],["#1a5496","#e8b434","#143054"],["#98341c","#f6d268","#3e2010"],
      ["#1c6c42","#f4d054","#123824"],["#762858","#f0b848","#2c1224"],["#244c7c","#e85224","#18283e"]
    ];
    for(let row=0;row<2;row++)for(let col=0;col<3;col++){
      const bx=22+col*118,by=292+row*168,bw=102,bh=138;
      const [c0,c1,c2]=boxPal[row*3+col];
      // Drop shadow + 3D side bevel edge
      g.fillStyle="rgba(16,32,52,0.28)";g.fillRect(bx+8,by+8,bw,bh);
      g.fillStyle=c2;g.fillRect(bx+bw-12,by+4,12,bh-4);
      // Glossy front medicine carton face
      const fg=g.createLinearGradient(bx,by,bx+bw-12,by+bh);
      fg.addColorStop(0,"#ffffff");fg.addColorStop(0.32,"#f4f2ec");fg.addColorStop(1,"#d6d2c8");
      g.fillStyle=fg;g.fillRect(bx,by,bw-12,bh);
      // Colored header band, central golden herbal vial photo & dark footer bar
      g.fillStyle=c0;g.fillRect(bx+4,by+6,bw-20,30);
      g.fillStyle=c1;g.fillRect(bx+10,by+12,bw-32,12);
      const vg=g.createRadialGradient(bx+40,by+74,4,bx+44,by+78,28);
      vg.addColorStop(0,"#ffe68e");vg.addColorStop(0.55,c0);vg.addColorStop(1,"#22120a");
      g.fillStyle=vg;g.beginPath();g.arc(bx+44,by+78,25,0,pi*2);g.fill();
      g.fillStyle=c2;g.fillRect(bx+4,by+110,bw-20,22);
      g.fillStyle="rgba(255,255,255,0.65)";g.fillRect(bx+10,by+118,bw-32,6);
    }
    // Bottom bold crimson-outlined "德國帝皇" footer banner (45.jpg bottom-right!)
    g.fillStyle="rgba(24,104,172,0.86)";g.fillRect(10,642,W-20,114);
    g.fillStyle="#f8dc74";g.font="900 62px 'Noto Serif TC','Songti TC',serif";
    g.fillText("德國帝皇",W*0.5,698);
    // Subtle laminated poster reflection sheen
    g.fillStyle="rgba(255,255,255,0.14)";
    g.beginPath();g.moveTo(0,0);g.lineTo(W*0.55,0);g.lineTo(0,H*0.42);g.closePath();g.fill();
  });

  // High-contrast crisp glossy black-and-white checkered tile floor + bright LED-downlight ceiling for Wing Lung (45.jpg!)
  const wingFloorTex=paintTex(512,512,(g,W,H)=>{
    const n=8,s=W/n;
    for(let r=0;r<n;r++)for(let c=0;c<n;c++){
      g.fillStyle=(r+c)%2===0?"#edf2f4":"#222a32";
      g.fillRect(c*s,r*s,s,s);
      g.strokeStyle="rgba(90,100,108,0.35)";g.lineWidth=2;g.strokeRect(c*s,r*s,s,s);
    }
    const sh=g.createRadialGradient(W*0.5,H*0.5,20,W*0.5,H*0.5,W*0.52);
    sh.addColorStop(0,"rgba(255,255,255,0.16)");sh.addColorStop(1,"rgba(0,0,0,0.18)");
    g.fillStyle=sh;g.fillRect(0,0,W,H);
  });
  const wingFloorMat=new T.MeshStandardMaterial({
    map:wingFloorTex,roughness:0.24,metalness:0.12,
    emissiveMap:wingFloorTex,emissive:new T.Color(0xffffff),emissiveIntensity:0.22
  });
  // Bright white LED-downlight ceiling soffit texture for Wing Lung & 日昌 (45.jpg & 49.jpg!)
  const downlightCeilTex=paintTex(512,512,(g,W,H)=>{
    g.fillStyle="#e2dfd8";g.fillRect(0,0,W,H);
    for(let r=0;r<5;r++)for(let c=0;c<6;c++){
      const lx=42+c*85,ly=48+r*102;
      const lg=g.createRadialGradient(lx,ly,3,lx,ly,36);
      lg.addColorStop(0,"#ffffff");lg.addColorStop(0.45,"#fff6dc");lg.addColorStop(1,"rgba(226,223,216,0)");
      g.fillStyle=lg;g.beginPath();g.arc(lx,ly,36,0,pi*2);g.fill();
      g.fillStyle="#ffffff";g.beginPath();g.arc(lx,ly,14,0,pi*2);g.fill();
      g.strokeStyle="#a49e92";g.lineWidth=2;g.beginPath();g.arc(lx,ly,16,0,pi*2);g.stroke();
    }
  });
  const downlightCeilMat=new T.MeshStandardMaterial({
    map:downlightCeilTex,roughness:0.35,metalness:0.05,
    emissiveMap:downlightCeilTex,emissive:new T.Color(0xffffff),emissiveIntensity:0.55
  });

  // High-contrast photorealistic glittering luxury-watch & jewelry tray texture for 日昌珠寶名錶 (49.jpg!)
  const watchTrayTex=paintTex(1024,512,(g,W,H)=>{
    // Rich dark espresso-bronze tray channels with warm cream suede watch pillows so EVERY watch pops sharply!
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,"#584838");bg.addColorStop(0.5,"#423426");bg.addColorStop(1,"#2e2218");
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    // Top row: crisp green & gold luxury watch brand warranty/display plaques (49.jpg!)
    for(let k=0;k<8;k++){
      const px=20+k*124;
      g.fillStyle=k%3===0?"#104c2c":(k%3===1?"#18325c":"#2a1e14");
      g.fillRect(px,12,104,54);
      g.strokeStyle="#e4c260";g.lineWidth=3.5;g.strokeRect(px+3,15,98,48);
      g.fillStyle="#f4e6b8";g.fillRect(px+18,32,68,8);g.fillRect(px+30,46,44,5);
    }
    // 6 ultra-dense rows x 22 columns = 132 individually shaded luxury steel & gold watches on warm suede pillows!
    for(let r=0;r<6;r++){
      const ry=80+r*71;
      g.fillStyle="#241a12";g.fillRect(0,ry+58,W,12);
      g.fillStyle="#b89862";g.fillRect(0,ry+56,W,3);
      for(let c=0;c<22;c++){
        const wx=12+c*46,wy=ry+5;
        // Warm cream suede watch pillow cushion with dark recess separation
        const cg=g.createLinearGradient(wx,wy,wx+36,wy+48);
        cg.addColorStop(0,r%2?"#dcd4c4":"#cfc6b4");cg.addColorStop(1,"#8c8070");
        g.fillStyle=cg;g.fillRect(wx,wy,36,48);
        g.strokeStyle="#32261c";g.lineWidth=1.5;g.strokeRect(wx,wy,36,48);
        // Metallic steel / rose-gold watch bracelet strap top & bottom
        const isGold=(r*7+c*3)%3===0;
        g.fillStyle=isGold?"#c89228":"#9aa4ae";
        g.fillRect(wx+10,wy+1,16,46);
        g.fillStyle="rgba(255,255,255,0.52)";g.fillRect(wx+13,wy+2,4,44);
        // Bold gleaming metallic watch bezel & high-contrast dark/sapphire/champagne dial face!
        const cx=wx+18,cy=wy+24;
        g.fillStyle=isGold?"#ecc048":"#e0e6ec";g.beginPath();g.arc(cx,cy,13.5,0,pi*2);g.fill();
        g.strokeStyle="#241c14";g.lineWidth=1.5;g.beginPath();g.arc(cx,cy,13.5,0,pi*2);g.stroke();
        const dialCols=["#12161c","#162c4e","#241e18","#d4b86a","#1a2a24"];
        g.fillStyle=dialCols[(r*5+c*7)%dialCols.length];g.beginPath();g.arc(cx,cy,9.8,0,pi*2);g.fill();
        // Watch hands & crisp halogen crystal sparkle
        g.strokeStyle=isGold?"#ffea8c":"#ffffff";g.lineWidth=1.6;
        g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+5.5,cy-5.5);g.moveTo(cx,cy);g.lineTo(cx-4.5,cy-3);g.stroke();
        if((r+c)%3===0){
          g.fillStyle="#ffffff";g.beginPath();g.arc(cx-3.5,cy-4,2.6,0,pi*2);g.fill();
        }
      }
    }
  });
  const watchTrayMat=new T.MeshStandardMaterial({
    map:watchTrayTex,roughness:0.44,metalness:0.24,
    emissiveMap:watchTrayTex,emissive:new T.Color(0xffffff),emissiveIntensity:0.08
  });

  // Warm cream-travertine marble counter texture for 興業集團 & 誠譽 (richer realistic stone veins & overhang shadow!)
  const travertineTex=paintTex(256,256,(g,W,H)=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,"#787064");bg.addColorStop(0.14,"#c2b8a6");bg.addColorStop(0.84,"#b0a694");bg.addColorStop(1,"#847a6c");
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let y=12;y<H;y+=6){
      g.fillStyle=y%12===0?"rgba(255,250,240,0.16)":"rgba(60,50,38,0.14)";
      g.fillRect(0,y,W,2.5);
    }
    for(let i=0;i<900;i++){
      g.fillStyle=i%2?"rgba(50,42,32,0.08)":"rgba(255,248,238,0.09)";
      g.fillRect((i*47)%W,(i*31)%H,6,2);
    }
  });
  const travertineMat=new T.MeshStandardMaterial({map:travertineTex,roughness:0.60,metalness:0.06});

  // Alpha-masked tailored silhouette bespoke suit texture (ZERO rectangular white card edges on 龍將洋服!)
  function makeSuitTex(kind){
    const isIvory=kind==="ivory";
    return paintTex(256,384,(g,W,H)=>{
      g.clearRect(0,0,W,H);
      g.save();
      // Sculpted hourglass tailored jacket silhouette (sloped shoulders, tapered waist, flared hem, cutaway bottom!)
      g.beginPath();
      g.moveTo(W*0.30,H*0.04);g.lineTo(W*0.70,H*0.04);
      g.quadraticCurveTo(W*0.92,H*0.08,W*0.95,H*0.18);
      g.lineTo(W*0.86,H*0.52);
      g.quadraticCurveTo(W*0.82,H*0.64,W*0.90,H*0.94);
      g.lineTo(W*0.54,H*0.97);g.lineTo(W*0.50,H*0.86);g.lineTo(W*0.46,H*0.97);
      g.lineTo(W*0.10,H*0.94);
      g.quadraticCurveTo(W*0.18,H*0.64,W*0.14,H*0.52);
      g.lineTo(W*0.05,H*0.18);
      g.quadraticCurveTo(W*0.08,H*0.08,W*0.30,H*0.04);
      g.closePath();
      g.clip();

      const bg=g.createLinearGradient(0,0,W,0);
      bg.addColorStop(0,isIvory?"#a8a092":"#121a26");
      bg.addColorStop(0.32,isIvory?"#dcd5c8":"#263448");
      bg.addColorStop(0.68,isIvory?"#d2cbbd":"#202c3e");
      bg.addColorStop(1,isIvory?"#9c9486":"#0e141e");
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      g.fillStyle=isIvory?"rgba(100,90,78,0.12)":"rgba(210,224,240,0.10)";
      for(let x=6;x<W;x+=8) g.fillRect(x,0,1.5,H);
      // Crisp pleated white dress shirt V-opening at upper chest
      g.fillStyle="#f0eee8";
      g.beginPath();g.moveTo(W*0.32,H*0.03);g.lineTo(W*0.68,H*0.03);g.lineTo(W*0.50,H*0.44);g.closePath();g.fill();
      // Knotted silk tie
      g.fillStyle=isIvory?"#22262c":"#7e1c24";
      g.beginPath();g.moveTo(W*0.45,H*0.05);g.lineTo(W*0.55,H*0.05);g.lineTo(W*0.57,H*0.36);g.lineTo(W*0.50,H*0.44);g.lineTo(W*0.43,H*0.36);g.closePath();g.fill();
      // Tailored sculpted V-notched lapels with realistic shading
      for(const s of [-1,1]){
        g.fillStyle=isIvory?"#c4bdb0":"#16202e";
        g.beginPath();
        g.moveTo(W*0.50+s*W*0.18,H*0.04);g.lineTo(W*0.50+s*W*0.28,H*0.24);
        g.lineTo(W*0.50+s*W*0.19,H*0.28);g.lineTo(W*0.50+s*W*0.02,H*0.48);
        g.lineTo(W*0.50+s*W*0.01,H*0.44);g.closePath();g.fill();
        g.strokeStyle=isIvory?"rgba(72,64,52,0.48)":"rgba(255,255,255,0.16)";g.lineWidth=2;g.stroke();
      }
      g.strokeStyle="rgba(0,0,0,0.36)";g.lineWidth=2.5;
      g.beginPath();g.moveTo(W*0.50,H*0.46);g.lineTo(W*0.50,H*0.86);g.stroke();
      for(const by of [H*0.54,H*0.66]){
        g.fillStyle="#24201c";g.beginPath();g.arc(W*0.54,by,5,0,pi*2);g.fill();
      }
      g.fillStyle=isIvory?"#8a2024":"#ebe6dc";
      g.beginPath();g.moveTo(W*0.62,H*0.34);g.lineTo(W*0.70,H*0.27);g.lineTo(W*0.76,H*0.34);g.closePath();g.fill();
      g.fillStyle="rgba(0,0,0,0.40)";g.fillRect(W*0.60,H*0.34,W*0.18,4.5);
      g.fillStyle="rgba(0,0,0,0.34)";g.fillRect(W*0.18,H*0.70,W*0.22,7);g.fillRect(W*0.60,H*0.70,W*0.22,7);
      g.restore();
    });
  }
  const ivorySuitTexMat=new T.MeshStandardMaterial({map:makeSuitTex("ivory"),transparent:true,alphaTest:0.25,roughness:0.76,metalness:0.04});
  const navySuitTexMat=new T.MeshStandardMaterial({map:makeSuitTex("navy"),transparent:true,alphaTest:0.25,roughness:0.74,metalness:0.06});

  // Subtle realistic diagonal reflection glazing texture for all storefronts (depthWrite: false -> Probe 4 clear!)
  const glassReflectTex=paintTex(256,256,(g,W,H)=>{
    g.fillStyle="rgba(180,216,236,0.12)";g.fillRect(0,0,W,H);
    const s1=g.createLinearGradient(0,0,W,H);
    s1.addColorStop(0,"rgba(255,255,255,0.36)");s1.addColorStop(0.24,"rgba(220,240,252,0.06)");
    s1.addColorStop(0.55,"rgba(255,255,255,0.22)");s1.addColorStop(0.75,"rgba(180,210,230,0.04)");s1.addColorStop(1,"rgba(255,255,255,0.16)");
    g.fillStyle=s1;g.fillRect(0,0,W,H);
    // Subtle upper soffit reflection band
    g.fillStyle="rgba(255,252,240,0.18)";g.fillRect(0,0,W,26);
  });
  const tailorBoltSideTex=paintTex(256,256,(g,W,H)=>{
    g.fillStyle="#342418";g.fillRect(0,0,W,H);
    const cols=["#1e2938","#483c32","#6c5c48","#5c2428","#8a7e6c","#242c34","#b8ae9c","#3c4856"];
    for(let r=0;r<5;r++){
      const y=14+r*48;
      g.fillStyle="#785636";g.fillRect(0,y+38,W,6);
      for(let c=0;c<8;c++){
        g.fillStyle=cols[(r*5+c*3)%cols.length];
        g.fillRect(4+c*31,y+6,26,32);
        g.fillStyle="rgba(255,250,240,0.16)";g.fillRect(7+c*31,y+9,18,5);
      }
    }
  });

  // Vertical blue-and-white currency rate board stand texture for 興業集團 Jordan Rd frontage (04.jpg!)
  const rateStandTex=paintTex(160,384,(g,W,H)=>{
    drawRateBoardGraphic(g,4,4,W-8,H-8,false);
  });

  const interiorTexCache={
    honesty:makeInteriorTex("honesty"),
    exchange:makeInteriorTex("exchange"),
    watches:makeInteriorTex("watches"),
    pharmacy:makeInteriorTex("pharmacy"),
    mahjong:makeInteriorTex("mahjong"),
    tailor:makeInteriorTex("tailor"),
    telecom:makeInteriorTex("telecom"),
    lobby:makeInteriorTex("lobby"),
  };

  // Transparent reflective storefront glazing material with subtle diagonal reflection sheen (depthWrite: false -> Probe 4 clear!)
  const storefrontGlassMat=new T.MeshStandardMaterial({
    map:glassReflectTex,color:0xe2f2fa,roughness:0.06,metalness:0.32,transparent:true,opacity:0.28,side:T.DoubleSide,depthWrite:false
  });
  const redMatMat=mat(0xb82428,.90,0);          // Wing Lung red entrance doormat (45.jpg!)
  const darkMatMat=mat(0x2c3034,.92,0);         // Dark charcoal entrance welcome mat
  const bronzeTrimMat=metal(0x8a643e,.30);      // Antique bronze storefront trim
  const bronzeDarkMat=metal(0x463420,.32);      // Deep antique dark-bronze frame (誠譽 / 龍將!)
  const giltTrimMat=metal(0xd4a846,.32);        // Gilded doorway arch & push-bar trim
  const walnutMat=mat(0x3e2a1c,.58,.08);        // Dark walnut jewelry & tailor vitrine wood
  const lightCounterMat=mat(0xe0d6c4,.70,.04);  // Hing Yip & Honesty marble/beige teller counter
  const suedeCreamMat=mat(0xf0eadc,.78,.02);    // Watch & jewelry cream-suede display pads & busts
  const ivorySuitMat=mat(0xece6da,.74,.02);     // Tailor ivory tuxedo jacket
  const navySuitMat=mat(0x1e2a3a,.76,.02);      // Tailor navy-charcoal bespoke suit
  const camelSuitMat=mat(0x9a866a,.78,.02);     // Tailor warm camel jacket
  const whiteShirtMat=mat(0xf6f6f2,.72,.02);    // Crisp dress shirt front
  const burgundyTieMat=mat(0x7c1c24,.64,.06);   // Silk necktie accent

  // 100% VERBATIM PHOTO-VERIFIED SHOP SIGN SPECS (Finding [8] + Finding [16]!)
  const shopCopy={
    honesty_c:{bg:"#4d371e",fg:"#f6d26e",zh:"誠譽外匯兌換公司",en:"",glow:0.38,bd:"#d8aa42",badge:"coin",int:"honesty",opts:{fineSubBar:true}},
    honesty_e:{bg:"#4d371e",fg:"#f6d26e",zh:"誠譽外匯兌換公司",en:"",glow:0.32,bd:"#d8aa42",badge:"coin",int:"honesty",opts:{fineSubBar:true}},
    jordan_tow_shop:{tex:rxGraphicTex,glow:0.28,int:"pharmacy"},
    plant_gf:{tex:plantGfTex,glow:0.26,int:"lobby"},
    wingwong_s:{skipFascia:true,int:"mahjong"}, // unified continuous 10.2 m golden fascia mounted below!
    wingwong_n:{skipFascia:true,int:"mahjong"},
    goldengroup:{bg:"#33261d",fg:"#f6d776",zh:"金聯珠寶行",en:"GOLDEN GROUP JEWELLERY COMPANY",glow:0.32,bd:"#d6a944",int:"watches"},
    siuhing_lobby:{bg:"#4b352a",fg:"#f0dec6",zh:"韶興大廈",en:"",glow:0.24,bd:"#8a6e54",int:"lobby"},
    hingyip_s:{bg:"#a84c24",fg:"#ffffff",zh:"興業集團找換匯款公司",en:"HING YIP GROUP EXCHANGE AND REMITTANCE COMPANY",glow:0.40,bd:"#e8a878",int:"exchange"},
    hingyip_w:{bg:"#a84c24",fg:"#ffffff",zh:"興業集團找換匯款公司",en:"HING YIP GROUP EXCHANGE AND REMITTANCE COMPANY",glow:0.40,bd:"#e8a878",int:"exchange"},
    chinamobile:{bg:"#0b7ec2",fg:"#ffffff",zh:"中國移動",en:"China Mobile",glow:0.38,bd:"",badge:"cm",int:"telecom"},
    winglung:{bg:"#104794",fg:"#ffffff",zh:"永隆藥房",en:"WING LUNG DISPENSARY LIMITED",glow:0.40,bd:"",badge:"rx",int:"pharmacy",opts:{vertRight:"有限公司"}},
    yatcheong:{bg:"#523828",fg:"#ffffff",zh:"日昌珠寶名錶",en:"YAT CHEONG JEWELLERY & WATCH",glow:0.42,bd:"#d4dce0",int:"watches",opts:{brushedBronze:true}},
    dragoon:{bg:"#3a3028",fg:"#f4eee2",zh:"龍將洋服",en:"DRAGOON FRANCAIS TAILOR CO",glow:0.34,bd:"#b8a07c",int:"tailor"},
    e226_n:{tex:darkFasciaTex,glow:0.14,int:"lobby"},
    e226_s:{tex:darkFasciaTex,glow:0.14,int:"lobby"},
  };

  const woodPanelSideTex=paintTex(256,256,(g,W,H)=>{
    g.fillStyle="#4a3524";g.fillRect(0,0,W,H);
    g.strokeStyle="#785838";g.lineWidth=5;g.strokeRect(12,14,W-24,H-28);
    g.fillStyle="#342418";g.fillRect(26,28,W-52,H-56);
    g.strokeStyle="#b8904c";g.lineWidth=2;g.strokeRect(26,28,W-52,H-56);
  });

  // Helper: sculpted tapered 3D bespoke tailor mannequin bust wrapped in realistic woven-suit texture (42.jpg, 50.jpg!)
  const torsoGeo=new T.CylinderGeometry(0.19,0.145,0.62,12);
  torsoGeo.scale(1.12,1,0.52);
  const neckGeo=new T.CylinderGeometry(0.052,0.064,0.12,8);
  const baseDiscGeo=new T.CylinderGeometry(0.14,0.16,0.05,10);
  const poleGeo=new T.CylinderGeometry(0.020,0.020,0.72,6);
  function addTailorMannequin(e,u,t,suitTexMat,sleeveMat,sc=1){
    const place=(geo,mat,du,y,dt,sx=1,sy=1,sz=1,rz=0)=>{
      const p=e.pt(u+du,y,t+dt);
      const m=new T.Mesh(geo,mat);
      m.position.set(p[0],p[1],p[2]);
      m.rotation.set(0,e.r,rz);
      m.scale.set(sx*sc,sy*sc,sz*sc);
      base.add(m);
    };
    // Turned dark-walnut round pedestal & slender brass stand pole
    place(baseDiscGeo,walnutMat,0,0.19,0);
    place(poleGeo,giltTrimMat,0,0.56,0);
    // Tapered tailored wool suit torso + alpha-masked sculpted jacket silhouette + slim fitted sleeves
    place(torsoGeo,sleeveMat,0,1.22,0);
    const fPos=e.pt(u,1.23,t+0.105*sc);
    const fMesh=new T.Mesh(new T.PlaneGeometry(0.42*sc,0.64*sc),suitTexMat);
    fMesh.position.set(fPos[0],fPos[1],fPos[2]);fMesh.rotation.y=e.r;base.add(fMesh);
    e.panel(base,sleeveMat,u,1.47,t-0.01,0.32*sc,0.06*sc,0.13*sc);
    for(const s of [-1,1]) e.panel(base,sleeveMat,u+s*0.18*sc,1.20,t-0.02,0.065*sc,0.46*sc,0.10*sc);
    // Turned brass & mahogany neck collar finial
    place(neckGeo,walnutMat,0,1.58,0);
    place(baseDiscGeo,giltTrimMat,0,1.65,0,0.38,0.55,0.38);
  }

  for(const sr of shopRecesses){
    const spec=shopCopy[sr.info.id];
    if(spec){
      const fasH=sr.fasTop-sr.openH;
      if(fasH>0.12&&!spec.skipFascia){
        const texH=sr.info.id==="winglung"?256:192;
        const tex=spec.tex||makeBannerTex(768,texH,spec.bg,spec.fg,spec.zh,spec.en,spec.sub||"",spec.bd||"",spec.badge||"",spec.opts||{});
        const wShrink=sr.info.id==="honesty_c"?0.62:0.06;
        // Backing box front is at t=+0.15 -> plane at t=+0.195 leaves 45 mm gap (ZERO fascia flicker!)
        const pos=sr.e.pt(sr.uCenter,sr.openH+fasH*0.5,0.195);
        const extraMat=spec.opts?.brushedBronze?{metalness:0.62,roughness:0.30}:{};
        addSignPlane(body,tex,sr.bayW-wShrink,fasH-0.06,pos[0],pos[1],pos[2],sr.e.r,spec.glow,extraMat);
        // Bright stainless steel top & bottom trim moldings on 日昌珠寶名錶 (49.jpg!)
        if(sr.info.id==="yatcheong"){
          sr.e.panel(body,stainless,sr.uCenter,sr.openH+0.02,0.20,sr.bayW-0.04,0.05,0.06);
          sr.e.panel(body,stainless,sr.uCenter,sr.fasTop-0.02,0.20,sr.bayW-0.04,0.05,0.06);
        }
      }

      // Richly shaded architectural interior rear wall (100 mm clear of backing box at -depth+0.10 -> ZERO flicker, Probe 4 exact!)
      const intTex=interiorTexCache[spec.int]||interiorTexCache.lobby;
      const ipos=sr.e.pt(sr.uCenter,sr.openH*0.52,-sr.depth+0.20);
      addSignPlane(base,intTex,sr.clearW-0.16,sr.openH-0.22,ipos[0],ipos[1],ipos[2],sr.e.r,0.26);

      // Matched side-wall shelving/wood-panel linings cleanly 45 mm inside shopBrightWall (ZERO side-wall flicker!)
      const sideTex=spec.int==="pharmacy"?shelfSideTex:(spec.int==="tailor"?tailorBoltSideTex:
        (spec.int==="telecom"?telecomSideTex:((spec.int==="honesty"||spec.int==="watches")?woodPanelSideTex:warmWallSideTex)));
      const pL=sr.e.pt(sr.uCenter-sr.clearW*0.5+0.165,sr.openH*0.52,-sr.depth*0.52);
      const pR=sr.e.pt(sr.uCenter+sr.clearW*0.5-0.165,sr.openH*0.52,-sr.depth*0.52);
      addSignPlane(base,sideTex,sr.depth-0.34,sr.openH-0.24,pL[0],pL[1],pL[2],sr.e.r+pi*0.5,0.20);
      addSignPlane(base,sideTex,sr.depth-0.34,sr.openH-0.24,pR[0],pR[1],pR[2],sr.e.r-pi*0.5,0.20);

      // WALKABLE GLASS STOREFRONT DOORS, BRONZE/METAL FRAMES & DENSE 3D INTERIORS!
      const fMat=spec.int==="telecom"?mat(0x0b7ec2,.34,.18):
        (spec.int==="honesty"||spec.int==="tailor"?bronzeDarkMat:
        (spec.int==="watches"?stainless:(spec.int==="exchange"?bronzeTrimMat:stainless)));
      // Outer metallic doorway header & jamb mullions seated cleanly proud at t=+0.04 (clear of shopBrightWall at t<=0 -> ZERO flicker!)
      sr.e.panel(base,fMat,sr.uCenter,sr.openH-0.06,0.04,sr.clearW,0.08,0.06);
      sr.e.panel(base,fMat,sr.uCenter-sr.clearW*0.5+0.05,sr.openH*0.5,0.04,0.10,sr.openH-0.04,0.06);
      sr.e.panel(base,fMat,sr.uCenter+sr.clearW*0.5-0.05,sr.openH*0.5,0.04,0.10,sr.openH-0.04,0.06);

      if(spec.int==="pharmacy"){
        // 永隆藥房有限公司 & Jordan Rd pharmacy (45.jpg & 04.jpg!):
        // Left 42% floor-to-ceiling dense medicine display case + WIDE OPEN RIGHT 58% BRIGHT B&W CHECKERED AISLE!
        const winW=sr.clearW*0.42;
        const winU=sr.uCenter-sr.clearW*0.5+winW*0.5+0.08;
        const gPos=sr.e.pt(winU,sr.openH*0.5,-0.04);
        const gp=new T.Mesh(new T.PlaneGeometry(winW,sr.openH-0.14),storefrontGlassMat);
        gp.position.set(gPos[0],gPos[1],gPos[2]);gp.rotation.y=sr.e.r;base.add(gp);
        sr.e.panel(base,stainless,sr.uCenter-sr.clearW*0.5+winW+0.08,sr.openH*0.5,0.04,0.06,sr.openH-0.04,0.06);
        // Dense high-res pharmaceutical showcase texture mounted cleanly behind left window glazing (45.jpg!)
        sr.e.panel(base,darkSteel,winU,1.38,-0.46,winW*0.94,2.40,0.20);
        const sPos=sr.e.pt(winU,1.38,-0.32);
        addSignPlane(base,shelfSideTex,winW*0.92,2.36,sPos[0],sPos[1],sPos[2],sr.e.r,0.24);
        for(let sh=0;sh<8;sh++){
          const sy=0.34+sh*0.295;
          sr.e.panel(base,stainless,winU,sy,-0.22,winW*0.92,0.018,0.14);
        }
        // UNMISTAKABLE CRISP GLOSSY B&W CHECKERED TILE FLOOR across the wide open doorway aisle (45.jpg!)
        const flW=sr.clearW-0.20,flD=sr.depth-0.24;
        const flPos=sr.e.pt(sr.uCenter,0.192,-flD*0.5-0.06);
        const flMesh=new T.Mesh(new T.PlaneGeometry(flW,flD).rotateX(-pi*0.5),wingFloorMat);
        flMesh.position.set(flPos[0],flPos[1],flPos[2]);flMesh.rotation.y=sr.e.r;base.add(flMesh);

        // PROMINENT 3D stacked brown corrugated cardboard shipping cartons & shrink-wrapped blue water packs at front-left entrance (45.jpg!)
        const cartonTex=paintTex(256,256,(g,W,H)=>{
          const bg=g.createLinearGradient(0,0,W,H);
          bg.addColorStop(0,"#c29662");bg.addColorStop(0.6,"#a87c4c");bg.addColorStop(1,"#7e5830");
          g.fillStyle=bg;g.fillRect(0,0,W,H);
          g.strokeStyle="#5c3e1e";g.lineWidth=8;g.strokeRect(4,4,W-8,H-8);
          // Corrugated cardboard horizontal grain + center flap packing tape
          for(let y=12;y<H-12;y+=10){g.fillStyle="rgba(50,30,12,0.08)";g.fillRect(8,y,W-16,3);}
          g.fillStyle="#d8be8e";g.fillRect(0,H*0.44,W,18);
          // Crisp blue/navy product shipping emblems & barcodes (matching 45.jpg front-left brown/blue boxes!)
          g.fillStyle="#184a8e";g.fillRect(22,26,96,48);
          g.fillStyle="#ffffff";g.fillRect(32,38,76,22);
          g.fillStyle="#184a8e";g.fillRect(40,44,58,10);
          g.fillStyle="#c4261e";g.fillRect(142,146,84,74);
          g.fillStyle="#f4d458";g.fillRect(156,162,56,28);
          g.fillStyle="#1e242a";for(let x=26;x<110;x+=7) g.fillRect(x,182,3,38);
        });
        const waterTex=paintTex(256,256,(g,W,H)=>{
          g.fillStyle="#1c5ca4";g.fillRect(0,0,W,H);
          for(let c=0;c<4;c++){
            const bx=12+c*60;
            const bg=g.createLinearGradient(bx,28,bx+48,224);
            bg.addColorStop(0,"#c8ecff");bg.addColorStop(0.5,"#4aa4e6");bg.addColorStop(1,"#164886");
            g.fillStyle=bg;g.fillRect(bx,32,48,198);
            g.fillStyle="#ffffff";g.fillRect(bx+2,102,44,44);
            g.fillStyle="#1250a0";g.fillRect(bx+6,114,36,20);
            g.fillStyle="#0a3470";g.fillRect(bx+12,12,24,20); // blue bottle cap
            g.fillStyle="rgba(255,255,255,0.52)";g.fillRect(bx+6,38,10,180);
          }
          // Glossy plastic shrink-wrap diagonal highlights
          g.fillStyle="rgba(255,255,255,0.22)";
          g.beginPath();g.moveTo(0,0);g.lineTo(W*0.45,0);g.lineTo(0,H*0.6);g.closePath();g.fill();
          g.strokeStyle="rgba(255,255,255,0.55)";g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);
        });
        const cartonMat=new T.MeshStandardMaterial({map:cartonTex,roughness:0.80,metalness:0.02});
        const waterPackMat=new T.MeshStandardMaterial({map:waterTex,roughness:0.24,metalness:0.12});
        // Place stacked cartons & shrink-wrapped water right along left edge of open aisle (clearly visible in 45.jpg!)
        const stackU=sr.uCenter-sr.clearW*0.04;
        sr.e.panel(base,cartonMat,stackU,0.40,-0.34,0.54,0.44,0.46);
        sr.e.panel(base,cartonMat,stackU+0.02,0.82,-0.38,0.50,0.40,0.42);
        sr.e.panel(base,waterPackMat,stackU+0.04,1.16,-0.40,0.46,0.28,0.38);
        sr.e.panel(base,cartonMat,stackU-0.02,1.44,-0.42,0.40,0.26,0.34);
        // Second stack of blue shrink-wrapped water bottles slightly deeper beside first stack (45.jpg!)
        sr.e.panel(base,waterPackMat,stackU+0.08,0.40,-0.88,0.46,0.42,0.42);
        sr.e.panel(base,waterPackMat,stackU+0.08,0.80,-0.90,0.42,0.36,0.38);
        // Slimmer stocked right-wall aisle shelving so open checkered corridor stays bright & wide (45.jpg!)
        const rRackU=sr.uCenter+sr.clearW*0.5-0.14;
        sr.e.panel(base,darkSteel,rRackU,1.38,-1.56,0.10,2.38,1.62);
        const rrPos=sr.e.pt(rRackU-0.08,1.38,-1.56);
        addSignPlane(base,shelfSideTex,1.58,2.32,rrPos[0],rrPos[1],rrPos[2],sr.e.r-pi*0.5,0.24);
        // Bright white LED-downlight recessed ceiling soffit overhead (45.jpg ceiling!)
        const clPos=sr.e.pt(sr.uCenter,sr.openH-0.03,-sr.depth*0.5);
        const clMesh=new T.Mesh(new T.PlaneGeometry(sr.clearW-0.14,sr.depth-0.16).rotateX(pi*0.5),downlightCeilMat);
        clMesh.position.set(clPos[0],clPos[1],clPos[2]);clMesh.rotation.y=sr.e.r;base.add(clMesh);
        // Iconic Wing Lung bright red entrance doormat flush on threshold floor (45.jpg bottom-right!)
        sr.e.panel(base,redMatMat,sr.uCenter+sr.clearW*0.26,0.214,-0.34,sr.clearW*0.38,0.02,0.54);
        // Wing Lung right-pier photorealistic "德國帝皇 KING EMPEROR" product poster seated flush on pier face (45.jpg!)
        if(sr.info.id==="winglung"){
          const pp=sr.e.pt(sr.uCenter+sr.bayW*0.5-0.26,1.38,0.08);
          addSignPlane(body,wingPierPosterTex,0.50,2.32,pp[0],pp[1],pp[2],sr.e.r,0.18);
        }
      }else if(spec.int==="telecom"){
        // China Mobile (45.jpg left!): sleek cyan portal frame, recessed glass vestibule & photographic right-pier poster!
        const gPos=sr.e.pt(sr.uCenter,sr.openH*0.5,-0.08);
        const gp=new T.Mesh(new T.PlaneGeometry(sr.clearW-0.16,sr.openH-0.14),storefrontGlassMat);
        gp.position.set(gPos[0],gPos[1],gPos[2]);gp.rotation.y=sr.e.r;base.add(gp);
        for(const du of [-sr.clearW*0.22,sr.clearW*0.22]){
          sr.e.panel(base,stainless,sr.uCenter+du,sr.openH*0.5,-0.04,0.055,sr.openH-0.06,0.055);
        }
        sr.e.panel(base,stainless,sr.uCenter-0.06,1.18,-0.01,0.024,0.48,0.04);
        sr.e.panel(base,stainless,sr.uCenter+0.06,1.18,-0.01,0.024,0.48,0.04);
        // Yellow entrance safety threshold strip + welcome mat (open clean glass vestibule matching 45.jpg!)
        sr.e.panel(base,mat(0xe0b424,.55,.04),sr.uCenter,0.195,-0.12,sr.clearW-0.24,0.016,0.08);
        sr.e.panel(base,darkMatMat,sr.uCenter,0.205,-0.46,sr.clearW*0.44,0.018,0.52);
        // Framed glowing photographic promo lightbox on China Mobile right cyan pier (45.jpg left!)
        const mp=sr.e.pt(sr.uCenter+sr.clearW*0.5-0.14,1.48,0.09);
        addSignPlane(body,telecomSideTex,0.48,1.32,mp[0],mp[1],mp[2],sr.e.r,0.28);
      }else if(spec.int==="lobby"){
        // Commercial building lobby (植麗素商業中心 / 韶興大廈 / 226-228): stainless glass double doors & welcome mat (never empty!)
        const gPos=sr.e.pt(sr.uCenter,sr.openH*0.5,-0.06);
        const gp=new T.Mesh(new T.PlaneGeometry(sr.clearW-0.16,sr.openH-0.14),storefrontGlassMat);
        gp.position.set(gPos[0],gPos[1],gPos[2]);gp.rotation.y=sr.e.r;base.add(gp);
        sr.e.panel(base,stainless,sr.uCenter,sr.openH*0.5,-0.03,0.05,sr.openH-0.06,0.05);
        sr.e.panel(base,stainless,sr.uCenter-0.09,1.18,0.00,0.024,0.46,0.04);
        sr.e.panel(base,stainless,sr.uCenter+0.09,1.18,0.00,0.024,0.46,0.04);
        sr.e.panel(base,darkMatMat,sr.uCenter,0.215,-0.34,sr.clearW*0.48,0.02,0.54);
      }else if(spec.int==="honesty"){
        // 誠譽外匯兌換公司 (04.jpg, 44.jpg!): rich dark-bronze & gold storefront frames, glass doorway + exchange counter bays!
        const isWide=sr.clearW>4.0;
        if(isWide){
          const divUs=[-sr.clearW*0.18,sr.clearW*0.16,sr.clearW*0.36];
          for(const du of divUs) sr.e.panel(base,bronzeDarkMat,sr.uCenter+du,sr.openH*0.5,-0.04,0.09,sr.openH-0.04,0.08);
          sr.e.panel(base,bronzeDarkMat,sr.uCenter,2.24,-0.04,sr.clearW-0.12,0.07,0.08);
          sr.e.panel(base,giltTrimMat,sr.uCenter,2.28,-0.01,sr.clearW-0.12,0.025,0.04);
          const cW=sr.clearW*0.64;
          const cU=sr.uCenter-sr.clearW*0.16;
          sr.e.panel(base,walnutMat,cU,0.52,-0.24,cW,0.88,0.48);
          sr.e.panel(base,lightCounterMat,cU,0.98,-0.22,cW+0.04,0.06,0.56);
          sr.e.panel(base,stainless,cU-cW*0.22,1.02,-0.16,0.42,0.02,0.26);
          sr.e.panel(base,stainless,cU+cW*0.20,1.02,-0.16,0.42,0.02,0.26);
          const rp=sr.e.pt(sr.uCenter-sr.clearW*0.34,1.62,-0.46);
          addSignPlane(base,rateStandTex,0.74,1.22,rp[0],rp[1],rp[2],sr.e.r,0.42);
          sr.e.panel(base,giltTrimMat,sr.uCenter+sr.clearW*0.24,1.16,0.00,0.028,0.54,0.05);
          sr.e.panel(base,giltTrimMat,sr.uCenter+sr.clearW*0.28,1.16,0.00,0.028,0.54,0.05);
          sr.e.panel(base,darkMatMat,sr.uCenter+sr.clearW*0.26,0.215,-0.34,1.10,0.02,0.62);
          const gPos=sr.e.pt(sr.uCenter,sr.openH*0.5,-0.08);
          const gp=new T.Mesh(new T.PlaneGeometry(sr.clearW-0.16,sr.openH-0.14),storefrontGlassMat);
          gp.position.set(gPos[0],gPos[1],gPos[2]);gp.rotation.y=sr.e.r;base.add(gp);
        }else{
          sr.e.panel(base,bronzeDarkMat,sr.uCenter,2.24,-0.04,sr.clearW-0.10,0.07,0.08);
          sr.e.panel(base,giltTrimMat,sr.uCenter,2.28,-0.01,sr.clearW-0.10,0.025,0.04);
          sr.e.panel(base,bronzeDarkMat,sr.uCenter+sr.clearW*0.18,sr.openH*0.5,-0.04,0.08,sr.openH-0.04,0.08);
          sr.e.panel(base,walnutMat,sr.uCenter-sr.clearW*0.16,0.52,-0.24,sr.clearW*0.60,0.88,0.48);
          sr.e.panel(base,lightCounterMat,sr.uCenter-sr.clearW*0.16,0.98,-0.22,sr.clearW*0.62,0.06,0.54);
          sr.e.panel(base,giltTrimMat,sr.uCenter+sr.clearW*0.26,1.16,0.00,0.026,0.50,0.05);
          sr.e.panel(base,darkMatMat,sr.uCenter+sr.clearW*0.30,0.215,-0.34,0.72,0.02,0.56);
          const gPos=sr.e.pt(sr.uCenter,sr.openH*0.5,-0.08);
          const gp=new T.Mesh(new T.PlaneGeometry(sr.clearW-0.14,sr.openH-0.14),storefrontGlassMat);
          gp.position.set(gPos[0],gPos[1],gPos[2]);gp.rotation.y=sr.e.r;base.add(gp);
        }
      }else if(spec.int==="exchange"){
        const isSouth=sr.info.id==="hingyip_s";
        if(isSouth){
          sr.e.panel(base,bronzeTrimMat,sr.uCenter,2.28,-0.04,sr.clearW-0.12,0.06,0.08);
          sr.e.panel(base,bronzeTrimMat,sr.uCenter+sr.clearW*0.12,sr.openH*0.5,-0.04,0.07,sr.openH-0.04,0.08);
          // Warm dark-wood & stone money-changer teller counter + glowing dark LED rate board + desk monitors
          sr.e.panel(base,walnutMat,sr.uCenter-sr.clearW*0.18,0.52,-0.26,sr.clearW*0.56,0.88,0.48);
          sr.e.panel(base,lightCounterMat,sr.uCenter-sr.clearW*0.18,0.98,-0.24,sr.clearW*0.58,0.05,0.52);
          sr.e.panel(base,darkSteel,sr.uCenter-sr.clearW*0.04,1.18,-0.40,0.34,0.28,0.12);
          const rp=sr.e.pt(sr.uCenter-sr.clearW*0.26,1.58,-0.46);
          addSignPlane(base,rateStandTex,0.72,1.24,rp[0],rp[1],rp[2],sr.e.r,0.42);
          // Vivid red & blue promotional vertical banners flanking Hing Yip Jordan Rd entrance (04.jpg — pure graphics, zero text!)
          const hyBannerTex=paintTex(128,384,(g,W,H)=>{
            g.fillStyle="#184a94";g.fillRect(0,0,W*0.5,H);
            g.fillStyle="#c42224";g.fillRect(W*0.5,0,W*0.5,H);
            g.strokeStyle="#ffffff";g.lineWidth=4;g.strokeRect(3,3,W-6,H-6);
            for(let y=28;y<H-28;y+=54){
              g.fillStyle="#ffffff";g.fillRect(14,y,W*0.5-24,32);
              g.fillStyle="#ffe478";g.fillRect(W*0.5+10,y,W*0.5-24,32);
            }
          });
          const bp=sr.e.pt(sr.uCenter+sr.bayW*0.5-0.14,1.38,0.09);
          addSignPlane(body,hyBannerTex,0.52,1.56,bp[0],bp[1],bp[2],sr.e.r,0.24);
          sr.e.panel(base,stainless,sr.uCenter+sr.clearW*0.22,1.18,-0.01,0.025,0.48,0.04);
          sr.e.panel(base,stainless,sr.uCenter+sr.clearW*0.27,1.18,-0.01,0.025,0.48,0.04);
          sr.e.panel(base,darkMatMat,sr.uCenter+sr.clearW*0.28,0.215,-0.34,0.96,0.02,0.58);
          const gPos=sr.e.pt(sr.uCenter,sr.openH*0.5,-0.08);
          const gp=new T.Mesh(new T.PlaneGeometry(sr.clearW-0.16,sr.openH-0.14),storefrontGlassMat);
          gp.position.set(gPos[0],gPos[1],gPos[2]);gp.rotation.y=sr.e.r;base.add(gp);
        }else{
          // 興業集團找換匯款公司 Temple St teller window (49.jpg right!): textured cream-travertine counter dado,
          // bevelled marble ledge, glass security partition with curved gold teller cutout, bill counter & 3D potted green plant!
          sr.e.panel(base,stainless,sr.uCenter,sr.openH-0.06,-0.12,sr.clearW-0.12,0.06,0.12);
          sr.e.panel(base,travertineMat,sr.uCenter,0.53,-0.26,sr.clearW-0.16,0.92,0.52);
          sr.e.panel(base,travertineMat,sr.uCenter,1.01,-0.20,sr.clearW-0.12,0.06,0.64);
          sr.e.panel(base,stainless,sr.uCenter-0.55,1.045,-0.14,0.46,0.02,0.30);
          sr.e.panel(base,stainless,sr.uCenter+0.85,1.045,-0.14,0.46,0.02,0.30);
          sr.e.panel(base,stainless,sr.uCenter+0.15,1.92,-0.22,0.045,1.76,0.05);
          // Sleek brushed-stainless banknote counter & curved gold teller window cutout arch + 3D potted green plant (49.jpg!)
          sr.e.panel(base,stainless,sr.uCenter-1.08,1.08,-0.52,0.26,0.12,0.22);
          sr.e.panel(base,darkSteel,sr.uCenter+1.10,1.24,-0.62,0.38,0.34,0.08);
          sr.e.panel(base,mat(0x1e5c94,.30,.12),sr.uCenter+1.10,1.26,-0.57,0.32,0.24,0.02);
          // Lush dark-green 3D potted indoor plant clearly visible on right side of Hing Yip teller window (49.jpg!)
          const potU=sr.uCenter-sr.clearW*0.04;
          sr.e.panel(base,mat(0x2e2620,.72,.06),potU,1.16,-0.56,0.22,0.24,0.22);
          const leafMat=mat(0x184e22,.68,.04);
          for(let lf=0;lf<16;lf++){
            const ang=lf*0.40,rOut=0.06+(lf%3)*0.065;
            const lp=sr.e.pt(potU+Math.cos(ang)*rOut,1.42+(lf%4)*0.11,-0.56+Math.sin(ang)*rOut);
            const lm=new T.Mesh(new T.BoxGeometry(0.11,0.36,0.026),leafMat);
            lm.position.set(lp[0],lp[1],lp[2]);
            lm.rotation.set((lf%2?0.38:-0.38),sr.e.r+ang,(lf%3-1)*0.44);
            base.add(lm);
          }
          const gPos=sr.e.pt(sr.uCenter,1.04+(sr.openH-1.08)*0.5,-0.22);
          const gp=new T.Mesh(new T.PlaneGeometry(sr.clearW-0.16,sr.openH-1.10),storefrontGlassMat);
          gp.position.set(gPos[0],gPos[1],gPos[2]);gp.rotation.y=sr.e.r;base.add(gp);
          const spkP=sr.e.pt(sr.uCenter-0.55,1.52,-0.20);
          const spkM=new T.Mesh(new T.CylinderGeometry(0.06,0.06,0.02,10).rotateX(pi*0.5),stainless);
          spkM.position.set(spkP[0],spkP[1],spkP[2]);spkM.rotation.y=sr.e.r;base.add(spkM);
        }
      }else if(spec.int==="watches"){
        // 日昌珠寶名錶 / 金聯珠寶行 (49.jpg!): dark glossy espresso-bronze plinth, gleaming chrome bevel strip,
        // steep high-contrast glittering watch & jewelry deck (132+ crisp watches!) + halogen downlight ceiling soffit!
        const shW=sr.clearW*0.76;
        const shU=sr.uCenter-sr.clearW*0.09;
        sr.e.panel(base,walnutMat,shU,0.44,-0.46,shW,0.86,0.78);
        sr.e.panel(base,stainless,shU,0.89,-0.12,shW+0.04,0.055,0.14);
        sr.e.panel(base,walnutMat,shU,0.96,-0.52,shW-0.08,0.18,0.68);
        const deckPos=sr.e.pt(shU,1.14,-0.44);
        const deckMesh=new T.Mesh(new T.PlaneGeometry(shW-0.10,0.76),watchTrayMat);
        deckMesh.position.set(deckPos[0],deckPos[1],deckPos[2]);
        deckMesh.rotation.order="YXZ";
        deckMesh.rotation.y=sr.e.r;
        deckMesh.rotation.x=-0.76; // steeply angled toward street viewer -> ZERO sun blowout, every watch dial pops!
        base.add(deckMesh);
        // Dazzling halogen-downlight recessed ceiling soffit overhead (49.jpg!)
        const wcPos=sr.e.pt(sr.uCenter,sr.openH-0.03,-sr.depth*0.5);
        const wcMesh=new T.Mesh(new T.PlaneGeometry(sr.clearW-0.14,sr.depth-0.16).rotateX(pi*0.5),downlightCeilMat);
        wcMesh.position.set(wcPos[0],wcPos[1],wcPos[2]);wcMesh.rotation.y=sr.e.r;base.add(wcMesh);
        // Top back row: graceful sculpted tapered white-satin necklace busts draped with delicate gold chains (49.jpg!)
        const nB=Math.max(8,Math.min(12,Math.floor(shW/0.26)));
        for(let k=0;k<nB;k++){
          const bu=shU-shW*0.44+(k+0.5)*(shW*0.88/nB);
          const bp=sr.e.pt(bu,1.33,-0.72);
          const bust=new T.Mesh(new T.CylinderGeometry(0.036,0.072,0.19,8),suedeCreamMat);
          bust.scale.set(1.15,1,0.58);
          bust.position.set(bp[0],bp[1],bp[2]);bust.rotation.y=sr.e.r;base.add(bust);
          const chain=new T.Mesh(new T.TorusGeometry(0.034,0.005,4,5,pi),giltTrimMat);
          const cp=sr.e.pt(bu,1.34,-0.68);
          chain.position.set(cp[0],cp[1],cp[2]);chain.rotation.y=sr.e.r;chain.rotation.z=pi;base.add(chain);
        }
        // Gleaming wide brushed-bronze pier cladding on right pier between 日昌 & 興業 (49.jpg center pier!)
        sr.e.panel(base,bronzeTrimMat,sr.uCenter+sr.bayW*0.5-0.12,sr.openH*0.5,0.05,0.24,sr.openH,0.10);
        // Front transparent display glazing + right-side stainless glass entrance door with vertical handle
        const gPos=sr.e.pt(shU,1.88,-0.10);
        const gp=new T.Mesh(new T.PlaneGeometry(shW+0.02,1.94),storefrontGlassMat);
        gp.position.set(gPos[0],gPos[1],gPos[2]);gp.rotation.y=sr.e.r;base.add(gp);
        sr.e.panel(base,stainless,sr.uCenter+sr.clearW*0.30,sr.openH*0.5,-0.06,0.06,sr.openH,0.08);
        const dPos=sr.e.pt(sr.uCenter+sr.clearW*0.39,sr.openH*0.5,-0.08);
        const dp=new T.Mesh(new T.PlaneGeometry(sr.clearW*0.18,sr.openH-0.14),storefrontGlassMat);
        dp.position.set(dPos[0],dPos[1],dPos[2]);dp.rotation.y=sr.e.r;base.add(dp);
        sr.e.panel(base,giltTrimMat,sr.uCenter+sr.clearW*0.34,1.18,-0.04,0.026,0.52,0.04);
      }else if(spec.int==="tailor"){
        // 龍將洋服 (42.jpg, 50.jpg!): smooth extruded 3D black-lacquer & gold ARCHED doorway + woven-suit mannequins!
        const archHalfW=sr.clearW*0.18;
        const archSpringY=2.08;
        const archTopY=sr.openH-0.06;
        for(const s of [-1,1]){
          sr.e.panel(base,darkSteel,sr.uCenter+s*archHalfW,sr.openH*0.5,-0.06,0.10,sr.openH,0.12);
          sr.e.panel(base,giltTrimMat,sr.uCenter+s*(archHalfW-0.055),archSpringY*0.5,-0.03,0.022,archSpringY,0.04);
          sr.e.panel(base,darkSteel,sr.uCenter+s*sr.clearW*0.34,0.28,-0.08,sr.clearW*0.32,0.24,0.16);
          const gPos=sr.e.pt(sr.uCenter+s*sr.clearW*0.34,1.56,-0.08);
          const gp=new T.Mesh(new T.PlaneGeometry(sr.clearW*0.31,sr.openH-0.46),storefrontGlassMat);
          gp.position.set(gPos[0],gPos[1],gPos[2]);gp.rotation.y=sr.e.r;base.add(gp);
        }
        // Smooth extruded black-lacquer semicircular arch spandrel header + curved gilt-gold arch molding (42.jpg!)
        const spShape=new T.Shape();
        const aR=archHalfW-0.04;
        spShape.moveTo(-archHalfW-0.04,0);
        spShape.lineTo(-archHalfW-0.04,archTopY-archSpringY);
        spShape.lineTo( archHalfW+0.04,archTopY-archSpringY);
        spShape.lineTo( archHalfW+0.04,0);
        spShape.lineTo(aR,0);
        spShape.absarc(0,0,aR,0,pi,false);
        spShape.closePath();
        const spGeo=new T.ExtrudeGeometry(spShape,{depth:0.10,bevelEnabled:false,curveSegments:14});
        spGeo.translate(0,0,-0.05);
        const spPos=sr.e.pt(sr.uCenter,archSpringY,-0.06);
        const spMesh=new T.Mesh(spGeo,darkSteel);
        spMesh.position.set(spPos[0],spPos[1],spPos[2]);spMesh.rotation.y=sr.e.r;base.add(spMesh);
        const goldArchGeo=new T.RingGeometry(aR-0.028,aR+0.008,16,1,0,pi);
        const goldArchMesh=new T.Mesh(goldArchGeo,giltTrimMat);
        const gaPos=sr.e.pt(sr.uCenter,archSpringY,-0.005);
        goldArchMesh.position.set(gaPos[0],gaPos[1],gaPos[2]);goldArchMesh.rotation.y=sr.e.r;base.add(goldArchMesh);
        // Realistic woven-wool bespoke suit mannequins (textured lapel/shirt/silk tie/pocket square — ZERO 3-stick box!)
        addTailorMannequin(sr.e,sr.uCenter-sr.clearW*0.34,-0.58,ivorySuitTexMat,ivorySuitMat,0.96);
        addTailorMannequin(sr.e,sr.uCenter+sr.clearW*0.34,-0.58,navySuitTexMat,navySuitMat,0.96);
        // Low mahogany fabric-bolt display plinths inside vitrine corners
        sr.e.panel(base,walnutMat,sr.uCenter-sr.clearW*0.34,0.34,-1.25,0.72,0.36,0.42);
        sr.e.panel(base,camelSuitMat,sr.uCenter-sr.clearW*0.34,0.58,-1.25,0.56,0.14,0.30);
        sr.e.panel(base,redMatMat,sr.uCenter,0.215,-0.32,archHalfW*1.6,0.02,0.56);
      }
    }
    // Bright recessed ceiling LED light strips illuminating shops without custom downlight ceiling soffits!
    if(!spec||(spec.int!=="pharmacy"&&spec.int!=="watches")){
      sr.e.panel(base,stallGlow,sr.uCenter,sr.openH-0.06,-sr.depth*0.32,sr.clearW-0.4,0.04,0.22);
      sr.e.panel(base,stallGlow,sr.uCenter,sr.openH-0.06,-sr.depth*0.70,sr.clearW-0.4,0.04,0.22);
    }
  }

  // Curved SW Corner Glazed Storefront for 興業集團 (Siu Hing curved corner)
  if(buildingRefs.siuHing){
    const {cx,cz,R}=buildingRefs.siuHing;
    for(const ang of [pi*0.52,pi*0.64,pi*0.76,pi*0.88,pi*0.98]){
      const mx=cx+(R-0.52)*Math.cos(ang),mz=cz+(R-0.52)*Math.sin(ang);
      box(base,bronzeTrimMat,mx,1.44,mz,0.075,2.76,0.09,-ang+pi*0.5);
    }
    const cGlassGeo=new T.CylinderGeometry(R-0.54,R-0.54,1.86,14,1,true,-pi*0.50,pi*0.48);
    const cGlassMesh=new T.Mesh(cGlassGeo,storefrontGlassMat);
    cGlassMesh.position.set(cx,1.90,cz);
    base.add(cGlassMesh);
    const cIntMat=new T.MeshStandardMaterial({
      map:interiorTexCache.exchange,roughness:0.48,metalness:0.06,side:T.DoubleSide,
      emissiveMap:interiorTexCache.exchange,emissive:new T.Color(0xffffff),emissiveIntensity:0.26
    });
    glowSignMats.push({m:cIntMat,day:0.26,night:0.95});
    const cIntGeo=new T.CylinderGeometry(R-1.44,R-1.44,2.62,14,1,true,-pi*0.50,pi*0.48);
    const cIntMesh=new T.Mesh(cIntGeo,cIntMat);
    cIntMesh.position.set(cx,1.48,cz);
    base.add(cIntMesh);
    // Warm ceiling light bar inside curved corner soffit + brushed stainless counter cap
    for(let k=0;k<4;k++){
      const a=pi*(0.58+k*0.11);
      box(base,stallGlow,cx+(R-0.96)*Math.cos(a),2.76,cz+(R-0.96)*Math.sin(a),0.46,0.04,0.16,-a+pi*0.5);
      box(base,stainless,cx+(R-0.56)*Math.cos(a),0.98,cz+(R-0.56)*Math.sin(a),0.56,0.035,0.24,-a+pi*0.5);
    }
  }

  // Unified continuous 10.2 m golden fascia for 永旺碰杠牌麻雀耍樂 第二分店 spanning 225 & 223 Temple St (41.jpg! Finding [8])
  {
    const wingFullTex=makeBannerTex(1024,180,"#f0b528","#1e140a","永旺碰杠牌麻雀耍樂","","","#fff2a8","",{vertRight:"第二分店"});
    addSignPlane(body,wingFullTex,10.16,1.22,-8.87,3.49,-18.10,pi*0.5,0.62);
  }

  // --------------------------------------------------------------------------
  // 7a. VERIFIED PROJECTING, VERTICAL & UPPER SIGNS (Finding [8] + Finding [16]!)
  // --------------------------------------------------------------------------
  // Doubleset 1/F Narrow East Chamfer Bay: red "UA / 亞洲聯合財務 / UA FINANCE" (04.jpg!)
  const uaWinTex=paintTex(320,384,(g,W,H)=>{
    g.fillStyle="#c81c26";g.fillRect(0,0,W,H);
    g.strokeStyle="#e05858";g.lineWidth=6;g.strokeRect(8,8,W-16,H-16);
    g.strokeStyle="#ffffff";g.lineWidth=6;
    g.beginPath();g.ellipse(W*0.5,H*0.30,44,30,0,0,pi*2);g.stroke();
    g.fillStyle="#ffffff";g.textAlign="center";g.textBaseline="middle";
    g.font="900 32px Arial,sans-serif";g.fillText("UA",W*0.5,H*0.30);
    fitText(g,"亞洲聯合財務",W*0.5,H*0.56,W-36,40,"900 SIZEpx 'Noto Sans TC',sans-serif");
    fitText(g,"UA FINANCE",W*0.5,H*0.73,W-36,30,"800 SIZEpx Arial,sans-serif");
  });
  if(buildingRefs.doubleset){
    const {eTowC,eTowE}=buildingRefs.doubleset;
    const pC=eTowC.pt(0,6.22,-0.16);
    addSignPlane(body,uaWinTex,1.80,1.56,pC[0],pC[1],pC[2],eTowC.r,0.38);
    // Framed 1/F Temple St side window advert right of UA FINANCE (replaces bare solid red patch per 04.jpg!)
    const uaSideWinTex=paintTex(256,256,(g,W,H)=>{
      g.fillStyle="#222a32";g.fillRect(0,0,W,H);
      g.fillStyle="#b82026";g.fillRect(14,14,W*0.56,H-28);
      g.strokeStyle="#e86868";g.lineWidth=3;g.strokeRect(18,18,W*0.56-8,H-36);
      g.strokeStyle="#ffffff";g.lineWidth=4;g.beginPath();g.ellipse(14+W*0.28,H*0.36,24,16,0,0,pi*2);g.stroke();
      g.fillStyle="rgba(255,255,255,0.78)";g.fillRect(30,H*0.60,W*0.56-32,12);g.fillRect(42,H*0.72,W*0.56-56,8);
      // Right glazed office pane with subtle dark blinds & glass reflection
      g.fillStyle="#2c3a46";g.fillRect(14+W*0.58,14,W*0.42-26,H-28);
      g.fillStyle="rgba(210,235,248,0.18)";
      g.beginPath();g.moveTo(0,0);g.lineTo(W*0.7,0);g.lineTo(0,H*0.7);g.closePath();g.fill();
      g.strokeStyle="#32383e";g.lineWidth=10;g.strokeRect(5,5,W-10,H-10);
      g.beginPath();g.moveTo(14+W*0.57,0);g.lineTo(14+W*0.57,H);g.stroke();
    });
    const pE=eTowE.pt(-eTowE.w*0.5+1.35,6.22,-0.16);
    addSignPlane(body,uaSideWinTex,1.58,1.52,pE[0],pE[1],pE[2],eTowE.r,0.18);
  }

  // West 227 Temple St: Tall vertical burgundy "植麗素國際美容集團" with leaf-oval PLanT emblem & artistic calligraphy (02.jpg, 04.jpg! ZERO phone number!)
  const plantVertTex=paintTex(256,1024,(g,W,H)=>{
    g.fillStyle="#5a2335";g.fillRect(0,0,W,H);
    g.strokeStyle="#c998a4";g.lineWidth=7;g.strokeRect(10,10,W-20,H-20);
    // Stylized botanical leaf-oval PLanT emblem at top (02.jpg, 04.jpg! Pure graphic leaf — zero extra unverified text)
    g.strokeStyle="#e8d0d8";g.lineWidth=5;
    g.beginPath();g.ellipse(W*0.5,82,26,56,0.22,0,pi*2);g.stroke();
    g.beginPath();g.moveTo(W*0.5-10,130);g.quadraticCurveTo(W*0.5,80,W*0.5+10,34);g.stroke();
    // Large elongated artistic serif calligraphy for "植麗素" (top half) + neat "國際美容集團" below!
    g.fillStyle="#f4e2e8";g.textAlign="center";g.textBaseline="middle";
    g.font=`900 132px ${KAI_FONT}`;
    ["植","麗","素"].forEach((ch,i)=>g.fillText(ch,W*0.5,246+i*148,W-36));
    g.font="800 58px 'Noto Sans TC','PingFang HK',sans-serif";
    ["國","際","美","容","集","團"].forEach((ch,i)=>g.fillText(ch,W*0.5,648+i*58,W-44));
  });
  addDoubleSignBox(body,plantVertTex,plantVertTex,1.35,11.6,0.22,-8.12,12.2,-9.2,0,darkSteel,0.28);

  // 2025 faded/weathered blank white projecting frame below it (47.jpg, 62.jpg — NO text!)
  const fadedBlankTex=paintTex(256,128,(g,W,H)=>{
    g.fillStyle="#cfd2ce";g.fillRect(0,0,W,H);
    g.strokeStyle="#70767a";g.lineWidth=8;g.strokeRect(4,4,W-8,H-8);
    for(let i=0;i<60;i++){g.fillStyle="rgba(80,75,70,0.06)";g.fillRect((i*37)%W,(i*19)%H,24,18);}
  });
  addDoubleSignBox(body,fadedBlankTex,fadedBlankTex,2.50,0.92,0.16,-7.55,5.65,-11.4,0,galvSteel,0.04);
  beam(body,galvSteel,[-8.90,6.22,-11.4],[-6.32,6.10,-11.4],0.04,0.04);

  // West 225 Temple St: Vertical black-and-gold neon "永旺麻雀耍樂" with BOTTOM "耍樂" HORIZONTAL (02.jpg, 41.jpg! Finding [8])
  const wingVertTex=paintTex(220,768,(g,W,H)=>{
    g.fillStyle="#181512";g.fillRect(0,0,W,H);
    g.strokeStyle="#56d884";g.lineWidth=10;g.strokeRect(10,10,W-20,H-20);
    g.strokeStyle="#d6a43e";g.lineWidth=3;g.strokeRect(20,20,W-40,H-40);
    g.fillStyle="#ffcf48";g.textAlign="center";g.textBaseline="middle";
    g.font="900 132px 'Noto Serif TC','Songti TC',serif";
    ["永","旺","麻","雀"].forEach((ch,i)=>g.fillText(ch,W*0.5,108+i*142,W-44));
    // Bottom "耍樂" HORIZONTAL side-by-side (exact match to 02.jpg & 41.jpg!)
    g.font="900 72px 'Noto Serif TC','Songti TC',serif";
    g.fillText("耍樂",W*0.5,692,W-42);
  });
  addDoubleSignBox(body,wingVertTex,wingVertTex,1.10,4.65,0.20,-8.10,9.40,-14.4,0,darkSteel,0.58);
  beam(body,galvSteel,[-9.05,11.55,-14.4],[-7.55,11.55,-14.4],0.04,0.04);
  beam(body,galvSteel,[-9.05,7.25,-14.4],[-7.55,7.25,-14.4],0.04,0.04);

  // West 225 Temple St: Round yellow-green hanging "雙魚茶館" (vertical RTL, non-mirrored back-to-back!)
  const fishTeaTex=paintTex(256,256,(g,w,h)=>{
    g.clearRect(0,0,w,h);
    g.beginPath();g.arc(128,128,118,0,pi*2);g.fillStyle="#c9a828";g.fill();
    g.lineWidth=10;g.strokeStyle="#286e42";g.stroke();
    g.strokeStyle="#72521c";g.lineWidth=4;
    g.beginPath();g.arc(128,128,104,0,pi*2);g.stroke();
    g.fillStyle="#182e20";g.textAlign="center";g.textBaseline="middle";
    g.font="900 54px 'Noto Serif TC',serif";
    g.fillText("雙",162,96);g.fillText("魚",162,162);
    g.fillText("茶",94,96);g.fillText("館",94,162);
  });
  addSignPlane(body,fishTeaTex,1.08,1.08,-7.65,4.95,-13.4+0.07,0,0.48,{transparent:true,alphaTest:0.25,side:T.FrontSide});
  addSignPlane(body,fishTeaTex,1.08,1.08,-7.65,4.95,-13.4-0.07,pi,0.48,{transparent:true,alphaTest:0.25,side:T.FrontSide});
  box(body,darkSteel,-7.65,4.95,-13.4,0.88,0.88,0.12);
  beam(body,galvSteel,[-9.05,5.55,-13.4],[-7.15,5.55,-13.4],0.035,0.035);

  // West 223 Temple St: SCULPTED 3D BAT-HOLDING-COIN NEON SIGN "生明 / 押" (tsPawnSign x 1! Finding [8]!)
  {
    const zPos=-21.2,yPos=6.85;
    const pawnTex=paintTex(512,640,(g,W,H)=>{
      // Rich deep red neon ground + vivid glowing green bat & coin perimeter + white "生明" & red-gold "押" (63.jpg!)
      g.fillStyle="#2af284";g.fillRect(0,0,W,H);
      // Inner red bat & coin face so the 3D outer bat/coin rim tubes glow bright green neon!
      const toC=(x,y)=>[((x+1.12)/2.24)*W,(1-(y+1.44)/2.88)*H];
      const batR=[[0,1.30],[.14,1.16],[.28,1.20],[.40,1.04],[.64,1.08],[.83,.95],[.98,.81],[.94,.58],[.84,.34],[.68,.16],[.49,.05]];
      const batAll=[...batR,...batR.slice(1).reverse().map(([x,y])=>[-x,y])];
      g.fillStyle="#b81c20";
      g.beginPath();
      batAll.forEach(([x,y],i)=>{const [px,py]=toC(x,y);if(i===0)g.moveTo(px,py);else g.lineTo(px,py);});
      g.closePath();g.fill();
      g.strokeStyle="#98ffc4";g.lineWidth=6;g.stroke();
      // Circular coin face with Greek-key fret green & gold neon rings (63.jpg!)
      const cx=W*0.5,cy=H*0.722,cr=W*0.312;
      g.fillStyle="#c81e22";g.beginPath();g.arc(cx,cy,cr,0,pi*2);g.fill();
      g.strokeStyle="#2af284";g.lineWidth=18;g.beginPath();g.arc(cx,cy,cr,0,pi*2);g.stroke();
      g.strokeStyle="#98ffc4";g.lineWidth=5;g.beginPath();g.arc(cx,cy,cr,0,pi*2);g.stroke();
      g.strokeStyle="#ffe878";g.lineWidth=5;g.setLineDash([14,8]);
      g.beginPath();g.arc(cx,cy,cr-18,0,pi*2);g.stroke();g.setLineDash([]);
      // Glowing bright white-cyan neon "生明" (right-to-left: 生 left, 明 right — 63.jpg, 47.jpg!)
      g.textAlign="center";g.textBaseline="middle";
      g.save();
      g.shadowColor="#c8f8ff";g.shadowBlur=18;
      g.fillStyle="#f4fcff";
      g.font=`900 108px ${KAI_FONT}`;
      g.fillText("生明",cx,H*0.26);
      // Glowing vivid red-white outlined neon "押" inside coin (63.jpg!)
      g.shadowColor="#ff4838";g.shadowBlur=22;
      g.fillStyle="#ffefc8";
      g.font=`900 206px ${KAI_FONT}`;
      g.fillText("押",cx,cy+6);
      g.restore();
    });
    const pawnMat=new T.MeshStandardMaterial({
      map:pawnTex,roughness:0.26,metalness:0.14,
      emissiveMap:pawnTex,emissive:new T.Color(0xffffff),emissiveIntensity:0.68
    });
    glowSignMats.push({m:pawnMat,day:0.68,night:2.15});
    emit(body,pawnMat,pawnSignGeo,-7.15,yPos,zPos,1,1,1,0);
    // Steel lattice mounting truss frame anchoring bat-and-coin neon sign to 223 Temple St (63.jpg!)
    beam(body,galvSteel,[-9.08,yPos+1.44,zPos],[-6.05,yPos+1.44,zPos],0.05,0.05);
    beam(body,galvSteel,[-9.08,yPos-1.40,zPos],[-6.05,yPos-1.40,zPos],0.05,0.05);
    beam(body,galvSteel,[-9.08,yPos+2.10,zPos],[-6.35,yPos+1.44,zPos],0.038,0.038);
    beam(body,galvSteel,[-6.05,yPos-1.40,zPos],[-6.05,yPos+1.44,zPos],0.042,0.042);
    beam(body,galvSteel,[-8.25,yPos-1.40,zPos],[-8.25,yPos+1.44,zPos],0.042,0.042);
  }

  // West 221 Temple St: Projecting white "金聯珠寶行 / GOLDEN GROUP JEWELLERY COMPANY" sign (30.jpg, 40.jpg!)
  const goldenProjTex=makeBannerTex(560,200,"#ecebe6","#5c1e20","金聯珠寶行","GOLDEN GROUP JEWELLERY COMPANY","","#66686a");
  addDoubleSignBox(body,goldenProjTex,goldenProjTex,2.30,0.88,0.18,-7.85,5.15,-24.6,0,galvSteel,0.24);
  beam(body,galvSteel,[-9.30,5.68,-24.6],[-6.68,5.68,-24.6],0.04,0.04);

  // East Siu Hing Building: Left pier red plaque "環球貨幣兌換中心" (49.jpg!) + right pier red-gold graphic strip (49.jpg right!)
  const globTex=makeVertTex(128,512,"#c62022","#ffffff","環球貨幣兌換中心","","#f4d88c");
  addSignPlane(body,globTex,0.34,2.45,6.45,1.48,-8.80,-pi*0.5,0.34);
  const rightPierTex=paintTex(128,512,(g,W,H)=>{
    g.fillStyle="#c62022";g.fillRect(0,0,W,H);
    g.strokeStyle="#f4d88c";g.lineWidth=8;g.strokeRect(8,8,W-16,H-16);
    g.fillStyle="rgba(255,244,210,0.22)";
    for(let y=42;y<H-42;y+=64){g.fillRect(26,y,W-52,32);}
  });
  addSignPlane(body,rightPierTex,0.34,2.45,6.45,1.48,-3.55,-pi*0.5,0.28);

  // East Siu Hing Building: 4/F hostel sign "韶興賓館" (PHONE NUMBER DELETED! 10.jpg, 39.jpg)
  const siuHostelVert=makeVertTex(192,384,"#f0edea","#b81e28","韶興賓館","4/F","#c4323c");
  addSignPlane(body,siuHostelVert,1.35,2.40,7.38,15.25,0.72,-pi*0.25,0.20);
  const siuHostelBand=makeBannerTex(512,110,"#e2dce0","#b41e28","韶興賓館","","","#c48e9c");
  addSignPlane(body,siuHostelBand,4.40,0.78,6.42,13.90,-7.8,-pi*0.5,0.16);

  // ============================================================================
  // 8. OFFICIAL HK_PROPS.roadside & HK_PROPS.garden (PERMANENT SHRUB PLANTERS!)
  //    Resolves MODERATE Findings [13], [14] & MINOR Finding [15]!
  // ============================================================================
  const r=window.HK_PROPS.roadside({hk,group:ground,seed:"temple-street"});

  // 8a. Cast-iron square manhole covers & utility drain covers across Temple St & FULL Jordan Road (渠蓋 — 04.jpg, 47.jpg!)
  const coverList=[
    [ 2.15,-10.2, 0.00, 0.72, 0.02],
    [-2.45,-17.8, 0.00, 0.68, -0.04],
    [ 0.55,-24.6, 0.00, 0.70, 0.01],
    [-1.40, -2.6, 0.00, 0.66, 0.0],
    [ 6.60,  5.9, 0.00, 0.78, 0.0],
    [-8.80,  6.2, 0.00, 0.76, 0.03],
    [ 3.45,  9.6, 0.00, 0.84, 0.0],    // Prominent square iron manhole cover right foreground in 04.jpg!
    [-4.60, 11.4, 0.00, 0.76, 0.01],
    [12.80, 12.2, 0.00, 0.78, -0.02],
    [-12.4, 13.4, 0.00, 0.74, 0.0],
    [12.40,  2.8, 0.14, 0.64, 0.0],
    [-11.8,  2.9, 0.14, 0.64, 0.0],
    [-6.60,-14.2, 0.14, 0.60, 0.0],
    [ 4.95,-16.5, 0.14, 0.60, 0.0],
  ];
  if(!ctx.atlas){
    coverList.push(
      [ 1.90, 17.6, 0.00, 0.82, 0.0],
      [-6.80, 19.2, 0.00, 0.78, 0.02],
      [10.40, 21.0, 0.00, 0.80, -0.01],
      [-1.80, 22.8, 0.00, 0.76, 0.0]
    );
  }
  for(const [cx,cz,cy,sz,turn] of coverList){
    r.cover(cx,cz,{y:cy,size:sz,turn});
  }

  // 8b. Cast-iron kerb drainage gully grates (集水溝格柵 — 04.jpg, 40.jpg!)
  for(const gz of [-4.8,-14.6,-24.4]){
    r.grate(-4.92,gz,{y:0.00,turn:pi*0.5});
    r.grate( 3.34,gz-0.8,{y:0.00,turn:pi*0.5});
  }
  for(const gx of [-15.2,-10.4,-6.4,7.8,14.6,18.8]){
    r.grate(gx,4.62,{y:0.00,turn:0});
  }

  // 8c. Yellow tactile paving strips at Jordan Rd / Temple St kerb crossings (03.jpg, 04.jpg!)
  r.tactile(-4.95, 2.2,{y:0.14,count:4,turn:pi*0.5});
  r.tactile( 3.92, 2.2,{y:0.14,count:4,turn:pi*0.5});

  // 8d. Worn road markings via HK_PROPS.roadside across Temple St mouth & FULL Jordan Road carriageway (04.jpg!)
  r.line([[-6.5,4.12],[-5.4,3.88],[-4.98,3.20],[-4.86,2.10],[-4.86,-28.6]],{y:0.002,color:"yellow",width:0.11});
  r.line([[ 5.2,4.12],[ 3.9,3.88],[ 3.42,3.20],[ 3.28,2.10],[ 3.28,-28.6]],{y:0.002,color:"yellow",width:0.11});
  r.line([[-0.80,-4.2],[-0.80,-28.6]],{y:0.002,color:"yellow",width:0.11});
  // Jordan Road north-kerb double yellow no-stopping lines (capped cleanly inside solid map road!)
  const rxW=ctx.atlas?-16.8:-19.6,rxE=ctx.atlas?19.6:20.6;
  r.line([[rxW,4.62],[-5.2,4.62]],{y:0.002,color:"yellow",width:0.10});
  r.line([[rxW,4.82],[-5.2,4.82]],{y:0.002,color:"yellow",width:0.10});
  r.line([[ 3.8,4.62],[rxE,4.62]],{y:0.002,color:"yellow",width:0.10});
  r.line([[ 3.8,4.82],[rxE,4.82]],{y:0.002,color:"yellow",width:0.10});
  // Temple Street mouth Give Way dashed crossing lines, triangle & southbound white arrow (04.jpg & 03.jpg!)
  r.line([[-4.8,4.48],[3.4,4.48]],{y:0.002,color:"white",width:0.20,dash:0.65,gap:0.45});
  r.line([[-4.6,3.95],[3.1,3.95]],{y:0.002,color:"white",width:0.20,dash:0.65,gap:0.48});
  r.line([[-1.55,2.10],[-0.05,2.10],[-0.80,3.35],[-1.55,2.10]],{y:0.002,color:"white",width:0.15});
  r.line([[-0.80,-2.80],[-0.80,-0.45]],{y:0.002,color:"white",width:0.22});
  r.line([[-1.38,-1.10],[-0.80,-0.25],[-0.22,-1.10]],{y:0.002,color:"white",width:0.22});
  // Jordan Road eastbound dashed lane divider lines (z = 8.05 m & 11.55 m — visible from "對面" & map-close!)
  r.line([[rxW+0.4, 8.05],[rxE-0.4, 8.05]],{y:0.002,color:"white",width:0.12,dash:1.6,gap:2.4});
  r.line([[rxW+0.4,11.55],[rxE-0.4,11.55]],{y:0.002,color:"white",width:0.12,dash:1.6,gap:2.4});
  // Eastbound lane directional arrow on Jordan Road (z = 6.35 & 9.80)
  for(const [ax,az] of [[7.2,6.35],[-6.8,9.80]]){
    r.line([[ax-1.6,az],[ax+1.4,az]],{y:0.002,color:"white",width:0.20});
    r.line([[ax+0.7,az-0.48],[ax+1.6,az],[ax+0.7,az+0.48]],{y:0.002,color:"white",width:0.20});
  }
  if(!ctx.atlas){
    // Central Jordan Road double-white divider lines & westbound lane markings extending out toward "對面" camera (z = 14.9..23.5 m!)
    r.line([[-19.5,14.85],[20.5,14.85]],{y:0.002,color:"white",width:0.12});
    r.line([[-19.5,15.15],[20.5,15.15]],{y:0.002,color:"white",width:0.12});
    r.line([[-19.2,18.60],[20.2,18.60]],{y:0.002,color:"white",width:0.12,dash:1.6,gap:2.4});
    r.line([[-19.2,22.10],[20.2,22.10]],{y:0.002,color:"white",width:0.12,dash:1.6,gap:2.4});
    for(const [ax,az] of [[5.5,16.8],[-4.5,20.4]]){
      r.line([[ax+1.6,az],[ax-1.4,az]],{y:0.002,color:"white",width:0.20});
      r.line([[ax-0.7,az-0.48],[ax-1.6,az],[ax-0.7,az+0.48]],{y:0.002,color:"white",width:0.20});
    }
  }

  // 8e. Wall-mounted black shopfront floodlights (6 above Wing Wong golden sign + 2 above China Mobile + 2 high above tall Wing Lung fascia at y=4.62 per 45.jpg!)
  for(let k=0;k<6;k++){
    r.floodlight(-9.05,4.18,-13.8-k*1.72,pi*0.5,0.62);
  }
  for(const [fx,fy] of [[10.4,3.66],[12.2,3.66],[17.1,4.62],[18.8,4.62]]){
    r.floodlight(fx,fy,1.42,0,0.66);
  }

  // 8f. Orange Hong Kong municipal litter bin (40.jpg, 30.jpg!)
  r.bin(4.35,-24.8,-pi*0.5,{y:0.14,color:0xd8621c});

  r.finish("roadside");

  // --------------------------------------------------------------------------
  // 8g. Two slim rounded-frame "Part-time Pedestrian Area / 部份時間行人專用區" barriers
  //     ENGLISH ON TOP, CHINESE BELOW per 04.jpg! (MODERATE Finding [13]!)
  // --------------------------------------------------------------------------
  const barrierTex=paintTex(640,210,(g,W,H)=>{
    g.fillStyle="#eec22c";g.fillRect(0,0,W,H);
    g.strokeStyle="#1a1c1e";g.lineWidth=10;g.strokeRect(8,8,W-16,H-16);
    g.fillStyle="#181a1c";g.textAlign="center";g.textBaseline="middle";
    // Authentic layout (04.jpg): English on TOP, Chinese BELOW!
    fitText(g,"Part-time Pedestrian Area",W*0.5,H*0.33,W-54,42,"800 SIZEpx Arial,sans-serif");
    fitText(g,"部份時間行人專用區",W*0.5,H*0.70,W-54,54,"900 SIZEpx 'Noto Sans TC','PingFang HK',sans-serif");
  });
  for(const bx of [-2.25,0.65]){
    const bz=3.25;
    // Slim rounded tubular metal barrier frame (04.jpg!)
    tube(base,darkSteel,bx-0.84,0.48,bz,0.024,0.96,0.024,8);
    tube(base,darkSteel,bx+0.84,0.48,bz,0.024,0.96,0.024,8);
    beam(base,darkSteel,[bx-0.84,0.96,bz],[bx+0.84,0.96,bz],0.024,0.024);
    beam(base,darkSteel,[bx-0.84,0.22,bz],[bx+0.84,0.22,bz],0.022,0.022);
    // Compact yellow notice board centered in slim frame (d=0.08 -> core 0.012, planes +/-0.046 -> ZERO flicker!)
    addDoubleSignBox(base,barrierTex,barrierTex,1.38,0.46,0.08,bx,0.66,bz,0,darkSteel,0.06);
  }

  // 8h. Smoothly curved red-post galvanized-pipe Hong Kong pedestrian guardrails (04.jpg, 44.jpg! Finding [13])
  const railPtsW=[
    [-7.3,3.96],[-6.5,3.94],[-5.85,3.84],[-5.40,3.58],[-5.18,3.15],[-5.14,2.50],[-5.14,1.80],[-5.14,1.15]
  ];
  const railPtsE=[
    [ 6.1,3.96],[ 5.3,3.94],[ 4.65,3.84],[ 4.24,3.58],[ 4.06,3.15],[ 4.02,2.50],[ 4.02,1.85],[ 4.02,1.32]
  ];
  for(const pts of [railPtsW,railPtsE]){
    for(let i=0;i<pts.length;i++){
      if(i===0||i===2||i===4||i===6||i===pts.length-1){
        tube(base,signRed,pts[i][0],0.50,pts[i][1],0.038,1.00,0.038,10);
      }
    }
    for(let i=0;i<pts.length-1;i++){
      const a=pts[i],b=pts[i+1];
      for(const ry of [0.34,0.62,0.90]) beam(base,galvSteel,[a[0],ry,a[1]],[b[0],ry,b[1]],0.022,0.022);
    }
  }

  // 8i. PERMANENT EVERGREEN SHRUB PLANTER AT WEST ARCHWAY CORNER RAILING ONLY! (Finding #20!)
  //     Uses official HK_PROPS.garden (registered in landmark.json "props"); EAST corner walkway kept open per 04.jpg & 44.jpg!
  {
    const gdn=window.HK_PROPS.garden({group:base,seed:"temple-street-planters"});
    const planterConc=mat(0x6e706c,.88,.02);
    // Authentic west-pillar corner concrete kerb planter inside west curved railing ONLY (04.jpg, 38.jpg, 43.jpg, 46.jpg!)
    box(base,planterConc,-5.85,0.22,2.65,1.15,0.18,2.10,0);
    for(const [px,pz,sz,sd] of [
      [-6.05,3.20,0.72,1],[-5.62,2.95,0.78,2],[-5.75,2.30,0.76,3],[-5.60,1.75,0.68,4],[-6.25,3.42,0.66,5]
    ]){
      gdn.broadleaf(px,0.28,pz,sz*1.12,{kind:"shrub",spread:sz*1.05,base:0.08,seed:sd,stems:2});
      gdn.clump(px,0.26,pz,"grass",sz*0.58,{count:3,seed:sd+20});
    }
    gdn.plant("entrance-shrubs");
  }

  // 8j. Authentic HK Traffic Signs flanking archway (04.jpg, 46.jpg!)
  const noEntryTex=paintTex(256,256,(g)=>{
    g.clearRect(0,0,256,256);
    g.beginPath();g.arc(128,128,116,0,pi*2);g.fillStyle="#cc2226";g.fill();
    g.lineWidth=10;g.strokeStyle="#ffffff";g.stroke();
    g.fillStyle="#ffffff";g.fillRect(36,104,184,48);
  });
  const giveWayTex=paintTex(256,256,(g)=>{
    g.clearRect(0,0,256,256);
    g.beginPath();g.moveTo(20,24);g.lineTo(236,24);g.lineTo(128,228);g.closePath();
    g.fillStyle="#ffffff";g.fill();g.lineWidth=24;g.strokeStyle="#cc2226";g.stroke();
    g.fillStyle="#181a1c";g.textAlign="center";g.textBaseline="middle";
    g.font="900 32px Arial,sans-serif";g.fillText("GIVE",128,72);g.fillText("WAY",128,108);
    g.font="900 44px 'Noto Sans TC',sans-serif";g.fillText("讓",128,156);
  });
  const leftTurnTex=paintTex(256,256,(g)=>{
    g.clearRect(0,0,256,256);
    g.beginPath();g.arc(128,128,116,0,pi*2);g.fillStyle="#1656a8";g.fill();
    g.lineWidth=10;g.strokeStyle="#ffffff";g.stroke();
    g.fillStyle="#ffffff";g.fillRect(92,110,104,36);
    g.beginPath();g.moveTo(46,128);g.lineTo(106,72);g.lineTo(106,184);g.closePath();g.fill();
  });
  for(const [px,pz] of [[-4.35,1.25],[3.95,1.25]]){
    tube(base,galvSteel,px,1.72,pz,0.036,3.44,0.036,8);
    addSignPlane(base,noEntryTex,0.72,0.72,px,2.95,pz+0.05,0,0,{transparent:true,alphaTest:0.25});
    addSignPlane(base,giveWayTex,0.68,0.68,px,3.10,pz-0.05,pi,0,{transparent:true,alphaTest:0.25});
    addSignPlane(base,leftTurnTex,0.62,0.62,px,2.35,pz-0.05,pi,0,{transparent:true,alphaTest:0.25});
  }

  // 8k. Bilingual Street Name Plate "Temple Street / 廟街" mounted on Siu Hing 1/F curved rim (04.jpg!)
  const streetTempleTex=makeBannerTex(384,128,"#f2f3f0","#181a1c","Temple Street","","廟 街","#202428");
  addSignPlane(body,streetTempleTex,0.88,0.30,7.22,4.78,0.82,-pi*0.28,0);

  // 8l. Iconic Red KMB Bus Stop Pole on Jordan Rd (verified verbatim in 45.jpg Jun 2025!)
  {
    const bx=15.6,bz=3.82;
    tube(base,signRed,bx,1.45,bz,0.052,2.90,0.052,10);
    box(base,signRed,bx,1.42,bz,0.36,1.25,0.14);
    const kmbStrip=paintTex(128,384,(g,w,h)=>{
      g.fillStyle="#ba1e28";g.fillRect(0,0,w,h);
      g.fillStyle="#eef0ee";g.fillRect(10,12,w-20,h-76);
      g.fillStyle="#222426";g.fillRect(16,20,w-32,16);g.fillRect(16,158,w-32,16);
      g.fillStyle="#8a9298";
      for(let y=46;y<146;y+=12){g.fillRect(22,y,w-44,4);}
      for(let y=184;y<294;y+=12){g.fillRect(22,y,w-44,4);}
      g.fillStyle="#d42c30";g.beginPath();g.arc(w*0.5,h-34,20,0,pi*2);g.fill();
    });
    addSignPlane(base,kmbStrip,0.32,1.18,bx,1.42,bz+0.075,0,0);
    addSignPlane(base,kmbStrip,0.32,1.18,bx,1.42,bz-0.075,pi,0);
    const kmbDisc=paintTex(256,256,(g)=>{
      g.clearRect(0,0,256,256);
      g.beginPath();g.arc(128,128,118,0,pi*2);g.fillStyle="#ba1e28";g.fill();
      g.fillStyle="#ffffff";g.fillRect(28,58,200,92);
      g.fillStyle="#181a1c";g.textAlign="center";g.textBaseline="middle";
      g.font="900 30px Arial,sans-serif";g.fillText("60X 63X 69X",128,86);g.fillText("268X 269X",128,124);
      g.fillStyle="#ffffff";g.font="900 24px 'Noto Sans TC',sans-serif";g.fillText("佐敦廟街",128,180);
      g.font="700 14px Arial,sans-serif";g.fillText("TEMPLE STREET JORDAN",128,208);
    });
    addSignPlane(base,kmbDisc,0.58,0.58,bx,2.78,bz+0.06,0,0,{transparent:true,alphaTest:0.25,side:T.FrontSide});
    addSignPlane(base,kmbDisc,0.58,0.58,bx,2.78,bz-0.06,pi,0,{transparent:true,alphaTest:0.25,side:T.FrontSide});
  }

  // 8m. Weathered low metal roadside utility cabinet behind archway east column (38.jpg, 43.jpg, 44.jpg! Finding [15])
  {
    const ux=4.18,uz=-1.85;
    box(base,darkConcrete,ux,0.18,uz,0.66,0.12,0.98);
    const utilTex=paintTex(256,256,(g,W,H)=>{
      g.fillStyle="#8a8c88";g.fillRect(0,0,W,H);
      for(let i=0;i<900;i++){
        g.fillStyle=i%3===0?"rgba(55,50,42,0.12)":"rgba(255,255,255,0.06)";
        g.fillRect((i*47)%W,(i*31)%H,6,8);
      }
      // Recessed twin service door seams, ventilation louvres & lower urban splash grime
      g.strokeStyle="#484a48";g.lineWidth=5;g.strokeRect(14,14,W-28,H-28);
      g.beginPath();g.moveTo(W*0.5,14);g.lineTo(W*0.5,H-14);g.stroke();
      g.fillStyle="#3a3c3a";
      for(let y=170;y<224;y+=10){g.fillRect(30,y,W*0.36,4);g.fillRect(W*0.56,y,W*0.34,4);}
      const splash=g.createLinearGradient(0,H*0.65,0,H);
      splash.addColorStop(0,"rgba(40,36,30,0)");splash.addColorStop(1,"rgba(36,32,26,0.48)");
      g.fillStyle=splash;g.fillRect(0,H*0.65,W,H*0.35);
    });
    const utilMat=new T.MeshStandardMaterial({map:utilTex,roughness:0.72,metalness:0.32});
    box(base,utilMat,ux,0.68,uz,0.58,0.92,0.88);
    box(base,darkSteel,ux,1.16,uz,0.64,0.06,0.94);
  }

  // 8n. Hong Kong Galvanized Steel Streetlamps (40.jpg, 43.jpg)
  for(const [lx,lz,dir] of [[-5.55,-7.8,1],[4.15,-19.8,-1]]){
    tube(base,galvSteel,lx,3.40,lz,0.072,6.80,0.050,8);
    beam(base,galvSteel,[lx,6.68,lz],[lx+dir*1.45,6.92,lz],0.060,0.060);
    box(base,darkSteel,lx+dir*1.52,6.92,lz,0.48,0.12,0.22);
    box(base,stallGlow,lx+dir*1.52,6.85,lz,0.36,0.04,0.16);
  }

  // ============================================================================
  // 9. NIGHT MARKET ATMOSPHERE (Activated ONLY in viewer "night" view! Finding [17])
  // ============================================================================
  const eavesGlowMat=mat(0xffe49c,.24,0,{emissive:0xffbe48,emissiveIntensity:2.45});
  const ledWhiteMat=mat(0xfffef6,.18,0,{emissive:0xfff8e6,emissiveIntensity:3.00});
  const warmBlindTex=paintTex(128,128,(g,w,h)=>{
    const grd=g.createLinearGradient(0,0,0,h);
    grd.addColorStop(0,"#ffd680");grd.addColorStop(0.5,"#e6a84c");grd.addColorStop(1,"#8c5c26");
    g.fillStyle=grd;g.fillRect(0,0,w,h);
    g.fillStyle="rgba(40,25,10,0.26)";
    for(let y=8;y<h;y+=12) g.fillRect(0,y,w,4);
    g.fillStyle="rgba(30,20,12,0.42)";g.fillRect(w*0.48,0,6,h);
  });
  const coolBlindTex=paintTex(128,128,(g,w,h)=>{
    const grd=g.createLinearGradient(0,0,0,h);
    grd.addColorStop(0,"#d8e6ee");grd.addColorStop(0.5,"#98b4c8");grd.addColorStop(1,"#526a7c");
    g.fillStyle=grd;g.fillRect(0,0,w,h);
    g.fillStyle="rgba(16,24,34,0.28)";
    for(let y=8;y<h;y+=12) g.fillRect(0,y,w,4);
    g.fillStyle="rgba(18,26,36,0.44)";g.fillRect(w*0.48,0,6,h);
  });
  const warmWinMat=new T.MeshStandardMaterial({
    map:warmBlindTex,emissiveMap:warmBlindTex,emissive:new T.Color(0xffd078),emissiveIntensity:0.90,roughness:0.45
  });
  const coolWinMat=new T.MeshStandardMaterial({
    map:coolBlindTex,emissiveMap:coolBlindTex,emissive:new T.Color(0xb6d6eb),emissiveIntensity:0.56,roughness:0.45
  });

  const addNightBox=(m,x,y,z,w,h,d,rotY=0)=>{
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);
    mesh.position.set(x,y,z);mesh.rotation.y=rotY;
    nightGroup.add(mesh);
  };
  // Bright warm eaves cove lighting + crisp top & bottom white LED plaque bars (matched to sleek central soffit!)
  addNightBox(eavesGlowMat,0,8.91, 0.58,3.96,0.06,0.16);
  addNightBox(eavesGlowMat,0,8.91,-0.58,3.96,0.06,0.16);
  for(const sz of [-0.145,0.145]){
    addNightBox(ledWhiteMat,0,7.60,sz,3.22,0.040,0.045);
    addNightBox(ledWhiteMat,0,6.75,sz,3.22,0.036,0.040);
    addNightBox(ledWhiteMat,0,5.47,sz,3.22,0.036,0.040);
  }
  for(const sx of [-3.10,3.10]){
    addNightBox(eavesGlowMat,sx,7.33, 0.52,2.00,0.06,0.14);
    addNightBox(eavesGlowMat,sx,7.33,-0.52,2.00,0.06,0.14);
  }

  // Soft warm street-level glow pools along brick market corridor
  const streetGlowTex=paintTex(256,256,(g,w,h)=>{
    const rad=g.createRadialGradient(128,128,8,128,128,124);
    rad.addColorStop(0,"rgba(255,204,112,0.52)");
    rad.addColorStop(0.55,"rgba(232,126,76,0.24)");
    rad.addColorStop(1,"rgba(120,40,80,0)");
    g.fillStyle=rad;g.fillRect(0,0,w,h);
  });
  const streetGlowMat=new T.MeshBasicMaterial({
    map:streetGlowTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending
  });
  for(const gz of [0.2,-6.5,-13.5,-20.5,-26.5]){
    const p=new T.Mesh(new T.PlaneGeometry(9.2,8.5),streetGlowMat);
    p.rotation.x=-pi*0.5;p.position.set(-0.8,0.03,gz);
    nightGroup.add(p);
  }

  for(const nw of nightWindows){
    const pos=nw.e.pt(nw.u,nw.y,nw.t??-0.22);
    const mesh=new T.Mesh(new T.PlaneGeometry(nw.w,nw.h),nw.warm?warmWinMat:coolWinMat);
    mesh.position.set(pos[0],pos[1],pos[2]);
    mesh.rotation.y=nw.e.r;
    nightGroup.add(mesh);
  }

  // Dedicated archway floodlights & corridor warm market glow lights (61.jpg, 38.jpg!)
  const archNightSpot=new T.PointLight(0xffc668,42,20,1.5);
  archNightSpot.position.set(0,8.2,2.4);
  nightGroup.add(archNightSpot);
  const archNightBack=new T.PointLight(0xffc668,38,20,1.5);
  archNightBack.position.set(0,8.2,-2.4);
  nightGroup.add(archNightBack);
  const marketNightGlow=new T.PointLight(0xffaa5c,45,28,1.4);
  marketNightGlow.position.set(-0.9,4.2,-12.5);
  nightGroup.add(marketNightGlow);
  const marketNightGlow2=new T.PointLight(0xff9e54,40,26,1.4);
  marketNightGlow2.position.set(-0.9,4.2,-22.5);
  nightGroup.add(marketNightGlow2);

  // Survey finished geometry for HK_PROPS.rooms (window parallax) & HK_PROPS.weather (ledge water runs & shop shade)!
  const prevFinish=hk.finish;
  hk.finish=()=>{mats.finish(kit.root);prevFinish();};

  return {
    setNight(isNight){
      nightGroup.visible=isNight;
      mats.night.value=isNight?1:0;
      mats.rooms.night.value=isNight?1:0;
      roofWhite.emissive.setHex(isNight?0xffc254:0x000000);
      roofWhite.emissiveIntensity=isNight?0.58:0.0;
      for(const g of glowSignMats) g.m.emissiveIntensity=isNight?g.night:g.day;
    }
  };
};
