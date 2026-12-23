// 中環至半山自動扶梯 · Central–Mid-Levels Escalator (COMPLETE FULL-LENGTH ~800 m SYSTEM)
// Full route from Queen's Road Central (100QRC & 2021 QRC steel landing stairs, south of Central Market) ->
// Stanley St -> Wellington St -> Cochrane St -> Lyndhurst Terrace -> Upper Cochrane St -> Hollywood Rd ->
// Shelley St (SoHo 2021 sage-green canopy & vertical-ribbed tiled plinths: Staunton St, Elgin St, Caine Rd,
// Rednaxela Terrace, Mosque St) -> Mosque Junction -> Peel St -> Robinson Rd -> Conduit Road Terminus (23E).
// Standalone viewer (!flatMap): clean 2.6 m thick solid closed hillside contour ribbon climbing 135.0 m (NO sheer cliff!).
// Map & MapExterior (flatMap): 100% flat y=0 street plane (terrain = 0 m² / 0 m²), zero overlap with Tai Kwun or Central Market.
window.buildMidlevelsEscalator=detail=>{
  const kit=window.makeLandmarkParts("midlevels-escalator",detail);
  const {T,far,hk,glass,metal,mat,box,tube,face,body,base,roof,ground,done}=kit;
  const flatMap=(detail==="map"||detail==="mapExterior");
  const OX=2.5, OZ=225.5;
  const Lx=x=>x+OX, Lz=z=>z+OZ;

  const bBox=(g,m,x,y,z,w,h,d)=>box(g,m,Lx(x),y,Lz(z),w,h,d);
  const bCyl=(g,m,x0,y0,z0,x1,y1,z1,r,n=far?7:12)=>{
    const h=Math.abs(y1-y0);
    if(h>0.001) tube(g,m,Lx((x0+x1)/2),(y0+y1)/2,Lz((z0+z1)/2),r,h,r,n);
  };
  const bFace=(g,m,a,b,c,d)=>face(g,m,[Lx(a[0]),a[1],Lz(a[2])],[Lx(b[0]),b[1],Lz(b[2])],[Lx(c[0]),c[1],Lz(c[2])],[Lx(d[0]),d[1],Lz(d[2])]);

  // =========================================================================
  // 1. ELEVATION PROFILE: FLAT y=0 ON MAP, 2.6 m CLOSED HILLSIDE RIBBON IN VIEWER
  // =========================================================================
  const G_KNOTS=[
    [ 108.0,   0.00], // Queen's Rd Central / 100QRC flat apron (identical y=0 in viewer & mapExterior!)
    [  76.0,   1.60], // Stanley St
    [  46.0,   3.40], // Wellington St
    [ -31.0,   9.25], // Lyndhurst Terrace north
    [ -39.0,   9.45], // Lyndhurst Terrace south
    [ -55.0,  11.29], // Upper Cochrane St
    [ -81.2,  17.50], // Old Bailey / Hollywood Rd corner
    [-103.5,  20.50], // Hollywood Rd / Shelley St
    [-123.2,  27.80], // Lower Shelley St (top of 8E/9E)
    [-145.6,  35.80], // Below Staunton St (top of 10E)
    [-164.5,  42.50], // Staunton St crossing
    [-194.5,  51.50], // Mid Shelley St
    [-229.0,  61.50], // Elgin St crossing (Swatow Church & 7-Eleven)
    [-258.5,  68.50], // Below Caine Rd
    [-274.7,  69.00], // Caine Rd arterial roadway under 15E overpass
    [-314.7,  78.50], // Upper Shelley walkway above Caine Rd
    [-344.2,  86.50], // Rednaxela Terrace
    [-371.5,  93.00], // Jamia Mosque
    [-407.4, 100.50], // Mosque St crossing
    [-444.0, 107.00], // Mosque Junction / Peel St
    [-465.1, 111.50], // Fairview Height
    [-485.0, 112.50], // North base of Robinson Rd stone retaining wall
    [-506.0, 114.50], // Robinson Rd roadway under high overpass
    [-530.0, 126.50], // Mid Robinson-Conduit climb
    [-558.5, 135.00], // Conduit Rd Terminus (top of 23E)
    [-564.0, 135.20], // Conduit Rd carriageway edge
  ];
  const Z_BREAKS=G_KNOTS.map(k=>k[0]).slice(1,-1).reverse();
  const gYHill=z=>{
    if(z>=G_KNOTS[0][0]) return G_KNOTS[0][1];
    const last=G_KNOTS[G_KNOTS.length-1];
    if(z<=last[0]) return last[1];
    for(let i=0;i<G_KNOTS.length-1;i++){
      const [z0,y0]=G_KNOTS[i],[z1,y1]=G_KNOTS[i+1];
      if(z>=z1&&z<=z0) return y0+(y1-y0)*(z0-z)/(z0-z1);
    }
    return 0;
  };
  const gY=z=>flatMap?0.0:gYHill(z);
  // Lower Central podium (z >= -55, 0..11.3 m) grounded cleanly to y=0; upper hillside climbs as sleek 5.8 m closed ribbon (ZERO 100 m cliff, ZERO floating 223° underside!)
  const slabBot=z=>flatMap?0.0:(z>=-55.0?0.0:Math.max(0.0,gYHill(z)-5.8));
  const deckYMain=z=>{
    if(flatMap) return 5.65;
    if(z>=37.7) return 9.05;
    if(z>=-30.85) return 9.05+(37.7-z)*(5.75/68.55);
    return 14.80;
  };
  const conduitBaseY=flatMap?0.90:135.00;

  // =========================================================================
  // 2. CALIBRATED PBR & PROCEDURAL CANVAS MATERIALS (Verified 2006-2021 Photos)
  // =========================================================================
  const satinMetal=(color,roughness,metalness,weight,extra={})=>{
    const m=mat(color,roughness,metalness,extra);
    hk.satin(m,weight);
    return m;
  };
  const repeatTex=(tex,rx,ry)=>{tex.wrapS=T.RepeatWrapping;tex.wrapT=T.RepeatWrapping;tex.repeat.set(rx,ry);return tex;};

  // A. Pale desaturated 2021 sage-green narrow vertical-ribbed glazed ceramic tiles (03/08/09/14.jpg — ZERO dark/black double-tint!)
  const ribTileTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    const rng=hk.rng(30814);
    c.fillStyle="#c4cbc7";c.fillRect(0,0,w,h); // crisp pale cement mortar base
    const cols=20, rows=4, cw=w/cols, ch=h/rows;
    for(let r=0;r<rows;r++) for(let k=0;k<cols;k++){
      const v=Math.round((rng()-0.5)*14);
      const R=148+v,G=166+v,B=156+v;
      const g=c.createLinearGradient(k*cw,0,(k+1)*cw,0);
      g.addColorStop(0,`rgb(${R-16},${G-16},${B-16})`);
      g.addColorStop(0.45,`rgb(${R+14},${G+16},${B+14})`);
      g.addColorStop(1,`rgb(${R-18},${G-18},${B-18})`);
      c.fillStyle=g;c.fillRect(k*cw+1,r*ch+1.5,cw-2,ch-3);
    }
    // Subtle top/bottom rainwater grime along tile courses
    const stain=c.createLinearGradient(0,0,0,h);
    stain.addColorStop(0,"rgba(52,58,54,0.14)");stain.addColorStop(0.45,"rgba(0,0,0,0)");stain.addColorStop(1,"rgba(46,52,48,0.16)");
    c.fillStyle=stain;c.fillRect(0,0,w,h);
  }),1,1);

  // Close-only high-res weathered/brushed/shopfront procedural maps live in close/details.js (keeps distant map script <= 100 KB & low draw calls!)
  const cm=(!far&&window.mleMakeCloseMats)?window.mleMakeCloseMats(T,hk,mat,repeatTex):null;

  // C. Warm milky-white frosted translucent polycarbonate vault with crisp transverse panel ribs (02/06/10/20/22.jpg!)
  const polyVaultTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,0);
    g.addColorStop(0,"#ddd9cd");g.addColorStop(0.16,"#f4f0e4");g.addColorStop(0.5,"#fcf8ee");
    g.addColorStop(0.84,"#f4f0e4");g.addColorStop(1,"#ddd9cd");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=24){
      c.fillStyle="rgba(98,94,86,0.34)";c.fillRect(0,y,w,3);
      c.fillStyle="rgba(255,252,242,0.55)";c.fillRect(0,y+3,w,2);
    }
  }),1,8);

  // D. Zone-specific street paving textures (Cochrane geometric pavers 04.jpg, under-viaduct box grid 07.jpg, PRNG concrete slope 14.jpg, weathered asphalt 11.jpg!)
  const cochranePaveTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#d2c3aa";c.fillRect(0,0,w,h);
    c.fillStyle="#c0af95";c.fillRect(0,0,w*0.18,h);c.fillRect(w*0.82,0,w*0.18,h);
    c.fillStyle="#b8a58b";for(let y=0;y<h;y+=64) c.fillRect(0,y,w,4);
    c.strokeStyle="rgba(95,84,70,0.38)";c.lineWidth=2;
    for(let y=0;y<h;y+=32) for(let x=0;x<w;x+=32) c.strokeRect(x,y,32,32);
    c.fillStyle="#9c8a72";c.fillRect(w*0.48,0,w*0.04,h);
  }),1,1);
  const underBoxPaveTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#8a867e";c.fillRect(0,0,w,h);
    c.fillStyle="#5e6162";
    for(let r=0;r<2;r++) for(let k=0;k<2;k++) c.fillRect(k*128+18,r*128+18,92,92);
    c.strokeStyle="rgba(45,45,42,0.48)";c.lineWidth=2;
    for(let i=0;i<=w;i+=16){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(w,i);c.stroke();}
  }),1,1);
  const conSlopeTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    const rng=hk.rng(1408);
    c.fillStyle="#a09d95";c.fillRect(0,0,w,h);
    for(let i=0;i<900;i++){
      c.fillStyle=rng()<0.5?"rgba(68,66,60,0.12)":"rgba(222,220,212,0.12)";
      c.fillRect(rng()*w,rng()*h,2+rng()*5,2+rng()*4);
    }
    for(let i=0;i<30;i++){
      c.fillStyle="rgba(58,56,50,0.06)";
      c.fillRect(rng()*w,rng()*h,16+rng()*40,12+rng()*32);
    }
    c.strokeStyle="rgba(56,54,50,0.36)";c.lineWidth=2.5;
    c.strokeRect(1.5,1.5,w-3,h-3);
    c.beginPath();c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke();
  }),1,1);
  const stairTileTex=repeatTex(hk.canvas(128,128,(c,w,h)=>{
    c.fillStyle="#8b7666";c.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=32){c.fillStyle="#5c4c40";c.fillRect(x,0,2,h);}
    for(let y=0;y<h;y+=16){c.fillStyle="#6c5a4c";c.fillRect(0,y,w,2);c.fillStyle="#a89482";c.fillRect(0,y+2,w,2);}
    c.fillStyle="#dad4c8";c.fillRect(0,0,w,7);
  }),2,1);

  // E. Varied multi-pane HK casement windows, curtain walls & 6 DIVERSE warm-lit HK shopfront interiors (ZERO repeated cartoon shelves!)
  const makeWinTex=(seed,warm)=>{
    return hk.canvas(256,256,(c,w,h)=>{
      const rng=hk.rng(seed);
      const bg=c.createLinearGradient(0,0,0,h);
      bg.addColorStop(0,warm?"#18232d":"#101c26");bg.addColorStop(0.5,warm?"#2c3e48":"#1e3140");bg.addColorStop(1,"#16222a");
      c.fillStyle=bg;c.fillRect(0,0,w,h);
      // Individual per-pane blinds / ceiling slab / warm interior glow variation
      for(let p=0;p<3;p++){
        const px=p*(w/3)+10, pw=w/3-20;
        const r=rng();
        if(r<0.38){
          c.fillStyle=warm?"rgba(240,218,176,0.28)":"rgba(195,212,226,0.20)";
          c.fillRect(px,22,pw,h*(0.24+rng()*0.32)); // interior venetian blinds / curtain
        }else if(r<0.72){
          c.fillStyle="rgba(248,220,168,0.22)";
          c.fillRect(px+6,h*0.38,pw-12,16); // interior ceiling light bar
        }
      }
      c.fillStyle="rgba(8,14,20,0.48)";c.fillRect(0,0,w,24);
      c.strokeStyle="#8b959e";c.lineWidth=14;c.strokeRect(7,7,w-14,h-14);
      c.fillStyle="#7e8992";
      c.fillRect(w*0.33-4,0,8,h);c.fillRect(w*0.67-4,0,8,h);c.fillRect(0,h*0.30-4,w,8);
    });
  };
  const winPaneTex=makeWinTex(101,false);
  const winPaneTexAlt=makeWinTex(209,true);
  const towerPaneTex=hk.canvas(256,256,(c,w,h)=>{
    const bg=c.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,"#1c3040");bg.addColorStop(0.55,"#2e495e");bg.addColorStop(1,"#1c2e3c");
    c.fillStyle=bg;c.fillRect(0,0,w,h);
    c.fillStyle="rgba(240,236,222,0.24)";c.fillRect(16,28,w-32,12);c.fillRect(16,h*0.58,w-32,10);
    c.fillStyle="rgba(165,192,210,0.16)";c.fillRect(18,46,w*0.42,h*0.36);
    c.fillStyle="#52606c";
    c.fillRect(0,0,w,10);c.fillRect(0,h-10,w,10);c.fillRect(0,0,9,h);c.fillRect(w-9,0,9,h);
    c.fillRect(w*0.5-4,0,8,h);
  });
  const farWarmShop=mat(0xe6d6bc,.44,.04,{emissive:0xffd896,emissiveIntensity:0.42});
  const farCoolShop=mat(0xdce6ec,.44,.04,{emissive:0xd8ecff,emissiveIntensity:0.40});
  const shopMats=cm?cm.shopMats:[farWarmShop,farWarmShop,farWarmShop,farWarmShop,farWarmShop,farCoolShop];
  const shopGlow=shopMats[0], coolShopGlow=shopMats[5];
  const deckGrooveTex=repeatTex(hk.canvas(128,128,(c,w,h)=>{
    c.fillStyle="#737a82";c.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=8){c.fillStyle="#545a60";c.fillRect(x,0,3,h);c.fillStyle="#969ea6";c.fillRect(x+3,0,2,h);}
    c.fillStyle="#dfb42a";c.fillRect(0,0,7,h);c.fillRect(w-7,0,7,h);
  }),1,8);

  // Escalator structural materials (lower charcoal/maroon/brushed-stainless vs 2021 upper SoHo pale sage-green vs Mid-Levels tan)
  const girderGrey=mat(cm?0xffffff:0xcbc7bf,.84,.04,cm?{map:cm.weatheredGirderTex}:{});
  const girderWarm=mat(0xe4d7c2,.82,.04,cm?{map:cm.weatheredGirderTex}:{});
  const burgundy=satinMetal(0x761e2a,.34,.36,.36);
  const taupeStripe=satinMetal(0x6e5d4b,.38,.32,.32);
  const soffitGrey=mat(0xa8a6a0,.88,.02,cm?{map:cm.soffitPanelTex}:{});
  const whiteTile=mat(0xebe9e3,.50,.06);
  const pierTile=mat(0xffffff,.54,.08,{map:ribTileTex});
  const pierConcrete=mat(0xd8d5ce,.84,.04,cm?{map:cm.weatheredGirderTex}:{});
  const pierWarm=mat(0xd4c7b0,.74,.05);
  const pierBase=mat(0x908e88,.86,.04);
  const tealTile=mat(0xffffff,.54,.08,{map:ribTileTex});
  const troughTaupe=mat(0xf4f6f4,.58,.06,{map:ribTileTex});
  const canopyEaves=satinMetal(0x3a4048,.34,.48,.46);
  const eavesGreen=satinMetal(0x8ca496,.54,.24,.30);
  const railGreen=satinMetal(0x284738,.40,.42,.36);
  const railPicketMat=cm?new T.MeshStandardMaterial({map:cm.railPicketTex,alphaTest:0.38,side:T.DoubleSide,roughness:0.42,metalness:0.42}):railGreen;
  const eavesTan=satinMetal(0xd4be9a,.36,.38,.40);
  const ribChampagne=satinMetal(0xb4aca0,.28,.58,.54);
  const spineGrey=satinMetal(0x8f949a,.36,.44,.38);
  const steelSatin=satinMetal(cm?0xffffff:0xc4cbd2,.22,.88,.88,cm?{map:cm.brushedSteelTex}:{});
  const galvSteel=satinMetal(0xa4abb0,.46,.52,.34);
  const railBronze=satinMetal(0x3e4244,.34,.48,.40);
  const rubberBlack=mat(0x1b1e22,.82,.04);
  const deckSteel=satinMetal(0x848c94,.30,.68,.58,{map:deckGrooveTex});
  const tileWalk=mat(0x9a8878,.82,.02,{map:stairTileTex});
  const tileTerra=mat(0x8c5f50,.82,.02);
  const yellowSafety=mat(0xe8bc26,.70,.04);
  const polyRoof=mat(0xfaf6ec,.56,.04,{map:polyVaultTex,transparent:true,opacity:far?0.92:0.84,emissive:0xfff3d6,emissiveIntensity:0.34,side:T.DoubleSide});
  hk.glass("mlePolyRoof",polyRoof,0.14,24,1.1);

  // Streets, contour base & retaining walls
  const asphalt=mat(cm?0xffffff:0x494d52,.92,.02,cm?{map:cm.asphaltTex}:{});
  const concreteRd=mat(0xffffff,.90,.01,{map:conSlopeTex});
  const brickPave=mat(0xd8ccb8,.86,.02,{map:cochranePaveTex});
  const boxPave=mat(0xb2aea6,.88,.02,{map:underBoxPaveTex});
  const redSidewalk=mat(0x9c5a4f,.86,.01);
  const granite=mat(0x94989c,.84,.02);
  const retainStone=mat(0x7c7d78,.88,.02);
  const kerbDark=mat(0x787c7e,.88,.02);
  const soilDark=mat(0x3a2f26,.96,.01);
  const leafDark=mat(0x2f5e34,.82,.02);
  const leafLight=mat(0x4b7f42,.80,.02);

  // Architectural facades (varied old tong lau + realistic weathered HK residential/commercial towers — ZERO pure-black domino blocks!)
  const plasterGrey=mat(0xbcb9b2,.86,.02);
  const plasterCream=mat(0xd8d1c3,.86,.02);
  const qrcGranite=mat(0xbab8b0,.48,.10);                         // Warm-grey polished 100 QRC arcade granite (04/06.jpg!)
  const qrcTowerMat=satinMetal(0x9299a0,.42,.34,.32);              // 100 QRC silver-grey anodized aluminum & stone tower
  const sohoStoneMat=mat(0x88847c,.78,.04);                        // Soho Square weathered slate-taupe stone tower (NO black box!)
  const concreteHood=mat(0xc7c2b8,.86,.02);
  const plasterSage=mat(0x6e9d68,.78,.03);
  const plasterMint=mat(0xadc0b9,.84,.02);
  const plasterBlue=mat(0x748fa8,.82,.03);
  const plasterLav=mat(0xb6aebc,.84,.02);
  const plasterPink=mat(0xd49c90,.82,.03);                         // Swatow Christian Church rose-pink brick
  const plasterPeach=mat(0xd8b498,.84,.02);
  const plasterTerra=mat(0xb06c58,.84,.03);                        // SoHo terracotta bistro & Hollywood Rd red-brick podium
  const mosqueGreen=mat(0x7fb59d,.76,.04);
  const bronzeCross=satinMetal(0x523620,.38,.52,.40);
  const purpleFin=mat(0x664978,.72,.04);
  const limeGreen=mat(0x5eb348,.66,.05);
  const graniteBeige=mat(0xbcb09e,.76,.04);
  const darkMetal=satinMetal(0x444a52,.32,.48,.42);                // Satin dark charcoal shop & window metal (NEVER flat dead black!)
  const frameMetal=satinMetal(0x464c54,.32,.50,.42);
  const voronoiWhite=mat(0xeeeae3,.62,.05);
  const voronoiLouver=satinMetal(0x687078,.42,.38,.36);
  const woodSign=mat(0x3a2519,.68,.06);
  const woodWarm=mat(0x9a6d45,.72,.04);
  const awningRed=mat(0x8e242a,.84,.02);
  const awningGreen=mat(0x276246,.82,.02);
  const blue1F=mat(0x286fa8,.68,.04);
  const hoardingGrey=mat(0xbec2c6,.86,.02);
  const uraGround=mat(0x585d64,.94,.01);
  const roofDark=mat(0x5a5f66,.92,.02);
  const roofLight=mat(0x9ca1a7,.90,.02);
  const acWhite=satinMetal(0xd4d8dc,.52,.22,.24);
  const innerDark=mat(0x1c2026,.94,.02);

  // Reflective glass (ALL 3 tiers including map!)
  const balGlass=mat(0x7ca2a6,.14,.16,{transparent:!far,opacity:0.42});
  hk.glass("mleBalGlass",balGlass,.56,18,1.5);
  const towerGlass=mat(0x2c4356,.22,.20,{map:towerPaneTex});
  hk.glass("mleTowerGlass",towerGlass,.54,68,2.0);
  const winGlass=mat(0x2e404e,.24,.18,{map:winPaneTex});
  hk.glass("mleWinGlass",winGlass,.36,36,1.8);
  const towerWinGlow=mat(0x364958,.24,.18,{map:winPaneTexAlt,emissive:0xffc468,emissiveIntensity:0.0});
  hk.glass("mleWinLitGlass",towerWinGlow,.38,48,1.8);
  const shopGlass=glass("mleShopGlass",0x24343c,.28,10,1.5);
  if(!far){shopGlass.transparent=true;shopGlass.opacity=0.26;}
  const liftGlass=glass("mleLiftGlass",0x588ba6,.52,14,1.8);
  if(!far){liftGlass.transparent=true;liftGlass.opacity=0.52;}

  // Emissive lighting
  const tubeGlow=mat(0xfffaf0,.18,0,{emissive:0xfff0cc,emissiveIntensity:1.10});
  const soffitGlow=mat(0xfff6e0,.18,0,{emissive:0xffdf90,emissiveIntensity:1.45});
  const lanternGlow=mat(0xffd270,.22,0,{emissive:0xff9c24,emissiveIntensity:0.85});
  const arrowGreen=mat(0x46ff88,.18,0,{emissive:0x18e860,emissiveIntensity:1.10});
  const stopRed=mat(0xff3838,.18,0,{emissive:0xf02020,emissiveIntensity:1.05});
  const lampAmber=mat(0xffebb8,.20,0,{emissive:0xffb848,emissiveIntensity:0.65});

  // Metric surface textures & architectural weathering across all large surfaces
  hk.masonry(pierWarm,0.22,0.22,1);
  hk.masonry(whiteTile,0.22,0.22,1);
  hk.masonry(tileTerra,0.30,0.30,1);
  hk.masonry(granite,0.85,0.55,1);
  hk.masonry(qrcGranite,1.4,0.85,1);
  hk.masonry(sohoStoneMat,1.6,0.9,1);
  hk.masonry(graniteBeige,1.1,0.55,1);
  hk.masonry(retainStone,1.4,0.75,1);
  hk.masonry(kerbDark,1.6,0.75,1);
  hk.masonry(redSidewalk,0.32,0.22,1);
  hk.masonry(plasterGrey,2.4,1.2,1);
  hk.masonry(plasterCream,2.4,1.2,1);
  hk.masonry(plasterBlue,2.2,1.1,1);
  hk.masonry(plasterPink,0.45,0.22,1);
  hk.masonry(plasterTerra,0.42,0.22,1);
  hk.masonry(voronoiWhite,0.42,0.42,1);
  hk.weathered(pierBase,0.7,1.4);
  hk.weathered(uraGround,0.6,2.4);
  hk.weathered(roofDark,0.8,2.5);
  hk.weathered(roofLight,0.8,2.5);
  hk.weathered(concreteHood,0.8,1.8);
  hk.weathered(plasterPeach,2.0,2.8);
  hk.weathered(plasterLav,2.0,2.8);
  hk.weathered(plasterMint,2.0,2.8);
  hk.weathered(mosqueGreen,1.8,2.6);
  hk.weathered(plasterSage,1.6,2.2);
  hk.weathered(limeGreen,1.2,1.8);
  hk.weathered(hoardingGrey,0.8,2.2);
  hk.weathered(blue1F,1.2,2.0);
  hk.weathered(woodSign,0.6,1.4);
  hk.weathered(woodWarm,0.6,1.6);
  hk.weathered(awningRed,0.5,1.4);
  hk.weathered(awningGreen,0.5,1.4);
  hk.weathered(purpleFin,1.2,2.0);

  const fine=far?null:window.mleDetails(kit,{
    flatMap,OX,OZ,Lx,Lz,gY,gYHill,deckYMain,conduitBaseY,girderGrey,girderWarm,burgundy,taupeStripe,
    soffitGrey,whiteTile,pierTile,pierConcrete,pierWarm,pierBase,tealTile,troughTaupe,canopyEaves,eavesGreen,
    railGreen,railPicketMat,eavesTan,ribChampagne,spineGrey,steelSatin,galvSteel,railBronze,rubberBlack,deckSteel,
    tileWalk,tileTerra,yellowSafety,polyRoof,asphalt,concreteRd,brickPave,boxPave,redSidewalk,granite,qrcGranite,
    retainStone,kerbDark,soilDark,leafDark,leafLight,plasterGrey,plasterCream,concreteHood,plasterSage,plasterMint,
    plasterBlue,plasterLav,plasterPink,plasterPeach,plasterTerra,mosqueGreen,bronzeCross,purpleFin,limeGreen,
    graniteBeige,darkMetal,frameMetal,voronoiWhite,voronoiLouver,woodSign,woodWarm,awningRed,awningGreen,blue1F,
    hoardingGrey,roofDark,roofLight,acWhite,innerDark,balGlass,towerGlass,winGlass,shopGlass,liftGlass,tubeGlow,
    soffitGlow,shopGlow,coolShopGlow,lanternGlow,arrowGreen,stopRed,lampAmber,towerWinGlow
  });

  // =========================================================================
  // 3. INSTANCED BATCHING & GEOMETRY HELPERS
  // =========================================================================
  const dummy=new T.Object3D();
  const unitBox=new T.BoxGeometry(1,1,1);
  const unitCyl=new T.CylinderGeometry(1,1,1,far?6:10);
  const batchCols={central:[],soho:[],mid:[]};
  const batchFarRibs=[], batchFarPiers=[], batchFarCaps=[];
  const batchWin=[], batchWinLit=[], batchWinTower=[], batchVaults=[], batchDomes=[];
  const batchFrame=[], batchHood=[], batchBalRail=[], batchAwningG=[], batchAwningR=[], batchWalkSteps=[];
  const pushMat=(arr,x,y,z,rx,ry,rz,sx,sy,sz)=>{
    dummy.position.set(Lx(x),y,Lz(z));
    dummy.rotation.order="YXZ";
    dummy.rotation.set(rx,ry,rz);
    dummy.scale.set(sx,sy,sz);
    dummy.updateMatrix();
    arr.push(dummy.matrix.clone());
  };
  const flushIM=(parent,geo,m,arr)=>{
    if(!arr.length) return;
    const im=new T.InstancedMesh(geo,m,arr.length);
    for(let i=0;i<arr.length;i++) im.setMatrixAt(i,arr[i]);
    im.instanceMatrix.needsUpdate=true;
    parent.add(im);
  };

  function slopedQuad(grp,m,x0,x1,z0,z1,dy=0,useBot=false){
    const fn=useBot?slabBot:gY;
    if(flatMap){
      if(useBot) return;
      bFace(grp,m,[x0,dy,z0],[x0,dy,z1],[x1,dy,z1],[x1,dy,z0]); // +Y upward normal!
      return;
    }
    const cuts=[z0,...Z_BREAKS.filter(b=>b>z0+0.01&&b<z1-0.01),z1];
    for(let i=0;i<cuts.length-1;i++){
      const za=cuts[i],zb=cuts[i+1];
      const ya=fn(za)+dy,yb=fn(zb)+dy;
      // Top surface: +Y upward normal so groundAt() & lighting hit the real road; Bottom surface: -Y downward normal!
      if(useBot) bFace(grp,m,[x0,ya,za],[x1,ya,za],[x1,yb,zb],[x0,yb,zb]);
      else bFace(grp,m,[x0,ya,za],[x0,yb,zb],[x1,yb,zb],[x1,ya,za]);
    }
  }
  // Metric UV-mapped sloped road/pavement strip (so patterned Cochrane pavers, box pavers & concrete slope render crisply!)
  function uvSlopedQuad(grp,m,x0,x1,z0,z1,dy=0,tileU=4.0,tileV=4.0){
    const cuts=flatMap?[z0,z1]:[z0,...Z_BREAKS.filter(b=>b>z0+0.01&&b<z1-0.01),z1];
    const pos=[], uvs=[], idx=[];
    for(let i=0;i<cuts.length-1;i++){
      const za=cuts[i],zb=cuts[i+1],ya=(flatMap?0:gY(za))+dy,yb=(flatMap?0:gY(zb))+dy;
      const base=i*4;
      // Winding: [x0,za] -> [x0,zb] -> [x1,zb] -> [x1,za] yields true +Y upward normal!
      pos.push(Lx(x0),ya,Lz(za), Lx(x0),yb,Lz(zb), Lx(x1),yb,Lz(zb), Lx(x1),ya,Lz(za));
      uvs.push((x0-x0)/tileU,za/tileV, (x0-x0)/tileU,zb/tileV, (x1-x0)/tileU,zb/tileV, (x1-x0)/tileU,za/tileV);
      idx.push(base,base+1,base+2, base,base+2,base+3);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setAttribute("uv",new T.Float32BufferAttribute(uvs,2));
    geo.setIndex(idx);geo.computeVertexNormals();
    grp.add(new T.Mesh(geo,m));
  }
  // Clean 2.6 m sculpted granite terrace rim (NEVER drops 135 m straight down to y=0!)
  function rimWall(grp,m,x0,z0,x1,z1,dy=0){
    if(flatMap) return;
    const cuts=[0];
    if(Math.abs(z1-z0)>0.05){
      for(const b of Z_BREAKS){
        const t=(b-z0)/(z1-z0);
        if(t>0.01&&t<0.99) cuts.push(t);
      }
    }
    cuts.push(1);cuts.sort((a,b)=>a-b);
    for(let i=0;i<cuts.length-1;i++){
      const t0=cuts[i],t1=cuts[i+1];
      const xa=x0+(x1-x0)*t0,za=z0+(z1-z0)*t0;
      const xb=x0+(x1-x0)*t1,zb=z0+(z1-z0)*t1;
      const ytA=gY(za)+dy,ytB=gY(zb)+dy;
      const ybA=slabBot(za),ybB=slabBot(zb);
      if(ytA-ybA>0.02||ytB-ybB>0.02) bFace(grp,m,[xa,ybA,za],[xb,ybB,zb],[xb,ytB,zb],[xa,ytA,za]);
    }
  }
  function spanBox(grp,m,x0,y0,z0,x1,y1,z1,w,h){
    const dx=x1-x0,dy=y1-y0,dz=z1-z0;
    const len=Math.hypot(dx,dy,dz);
    if(len<0.01) return null;
    const mesh=new T.Mesh(unitBox,m);
    mesh.scale.set(w,h,len);
    mesh.position.set(Lx((x0+x1)/2),(y0+y1)/2,Lz((z0+z1)/2));
    mesh.rotation.order="YXZ";
    mesh.rotation.set(-Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(dx,dz),0);
    grp.add(mesh);
    return mesh;
  }
  const vaultGeos={};
  function getVaultGeo(segs){
    if(vaultGeos[segs]) return vaultGeos[segs];
    const halfAng=Math.PI/2, pos=[], uvs=[], idx=[];
    for(let i=0;i<=segs;i++){
      const u=i/segs, a=-halfAng+(2*halfAng)*u;
      const lx=Math.sin(a), ly=Math.cos(a);
      pos.push(lx,ly,-0.5, lx,ly,0.5);
      uvs.push(u,0, u,1);
    }
    for(let i=0;i<segs;i++){const a=i*2,b=a+1,c=a+2,d=a+3;idx.push(a,b,d,a,d,c);}
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setAttribute("uv",new T.Float32BufferAttribute(uvs,2));
    geo.setIndex(idx);geo.computeVertexNormals();
    vaultGeos[segs]=geo;
    return geo;
  }
  function barrelVaultRoof(x0,y0,z0,x1,y1,z1,halfSpan=1.96,rise=0.52){
    const dx=x1-x0,dy=y1-y0,dz=z1-z0;
    const horiz=Math.hypot(dx,dz),len=Math.hypot(dx,dy,dz);
    pushMat(batchVaults,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,-Math.atan2(dy,horiz),Math.atan2(dx,dz),0,halfSpan,rise,len);
  }
  // Vertical metric UV-mapped sloped wall / railing ribbon (ensures narrow vertical ceramic tiles & vertical picket railings NEVER stretch horizontally!)
  function uvWallQuad(grp,m,x0,y0b,y0t,z0,x1,y1b,y1t,z1,tileU=1.4,tileV=1.4){
    const len=Math.hypot(x1-x0,z1-z0), h0=y0t-y0b, h1=y1t-y1b;
    if(len<0.01||(h0<0.01&&h1<0.01)) return;
    const pos=[Lx(x0),y0b,Lz(z0), Lx(x1),y1b,Lz(z1), Lx(x1),y1t,Lz(z1), Lx(x0),y0t,Lz(z0)];
    const uvs=[0,0, len/tileU,0, len/tileU,h1/tileV, 0,h0/tileV];
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setAttribute("uv",new T.Float32BufferAttribute(uvs,2));
    geo.setIndex([0,1,2, 0,2,3]);geo.computeVertexNormals();
    grp.add(new T.Mesh(geo,m));
  }
  const lQuad=(pts,dy,m)=>{
    const v=pts.map(([x,z])=>[x,gY(z)+dy,z]);
    bFace(ground,m,v[0],v[3],v[2],v[1]); // +Y upward normal!
  };

  // =========================================================================
  // 4. CORRIDOR PAVING & GROUNDED CENTRAL PODIUM + 5.8 m CLOSED HILLSIDE RIBBON (0 m² raised on map!)
  // =========================================================================
  const TERRAIN_ZONES=[
    [-25.5, 22.0,  53.5, 113.2],  // 100QRC, Stanley St & full QRC carriageway (scenery ground strictly < 113.88 clear of cm!)
    [-25.5, 26.5, -27.0,  53.5],  // Wellington St & Cochrane St core
    [-37.0, 26.5, -55.0, -27.0],  // Lyndhurst Terrace bend + east street closure (closes 11-r3 sky gap!)
    [-37.2, 19.0, -86.0, -55.0],  // Upper Cochrane & Hollywood Rd north (+9.9 m clear of Tai Kwun!)
    [-26.5, 21.0,-106.0, -86.0],  // Hollywood Rd / Shelley St transition (+20.6 m clear of Tai Kwun!)
    [-26.5, 21.0,-276.0,-106.0],  // SoHo Shelley St
    [-26.5, 21.0,-412.0,-276.0],  // Upper Shelley St
    [-25.5, 38.0,-494.0,-412.0],  // Mosque Junction & Peel St
    [-38.2, 30.0,-564.0,-494.0],  // Robinson Rd & Conduit Rd Terminus
  ];
  for(let i=0;i<TERRAIN_ZONES.length;i++){
    const [x0,x1,z0,z1]=TERRAIN_ZONES[i];
    slopedQuad(ground,granite,x0,x1,z0,z1,0.0,false);
    if(!flatMap){
      slopedQuad(ground,granite,x0,x1,z0,z1,0.0,true);
      rimWall(ground,retainStone,x1,z1,x1,z0,0.0);
      rimWall(ground,retainStone,x0,z0,x0,z1,0.0);
      if(i===0) rimWall(ground,retainStone,x0,z1,x1,z1,0.0);
      if(i===TERRAIN_ZONES.length-1) rimWall(ground,retainStone,x1,z0,x0,z0,0.0);
      if(i>0){
        const [px0,px1]=TERRAIN_ZONES[i-1];
        if(x0<px0) rimWall(ground,retainStone,x0,z1,px0,z1,0.0);
        if(px0<x0) rimWall(ground,retainStone,px0,z1,x0,z1,0.0);
        if(x1>px1) rimWall(ground,retainStone,px1,z1,x1,z1,0.0);
        if(px1>x1) rimWall(ground,retainStone,x1,z1,px1,z1,0.0);
      }
    }
  }
  // Sculpted ashlar granite retaining terrace wall at z = -55 + grounded foot apron & viewer-only QRC foreground road apron (ZERO effect on flatMap!)
  if(!flatMap){
    const y55=gY(-55.0);
    bBox(ground,retainStone,-9.0,y55*0.5,-55.0,56.0,y55,0.60);
    bBox(ground,granite,-9.0,0.45,-55.32,56.2,0.90,0.34);     // granite plinth curb at base
    bBox(ground,granite,-9.0,4.20,-55.32,56.2,0.30,0.38);     // mid-height stringcourse cornice band
    bBox(ground,granite,-9.0,y55+0.12,-55.0,56.4,0.28,0.85);  // top terrace coping
    for(let px=-34.0;px<=16.0;px+=5.0){
      bBox(ground,granite,px,y55*0.5,-55.42,0.82,y55,0.52);   // proud stone pilasters
      bBox(ground,kerbDark,px+2.5,2.30,-55.34,3.4,2.60,0.12); // recessed stone drainage bay panel
    }
    // Grounded granite apron directly under the z=-55 retaining wall so 223° street/near views stand on solid paving (tucked strictly under hillside slab!)
    bBox(ground,granite,-9.0,0.06,-60.5,56.0,0.12,11.0);
    hk.contact(ground,Lx(-9.0),0.13,Lz(-55.6),56.0,1.4,0.45);
    // Standalone viewer-only Queen's Road Central foreground road & opposite sidewalk apron (closes 29-r3 bottom; flatMap stays strictly <= 113.2 clear of cm!)
    uvSlopedQuad(ground,asphalt,-25.5,22.0,113.2,118.2,0.03,4.2,4.2);
    slopedQuad(ground,granite,-25.5,22.0,118.2,122.2,0.14);
    // Right-edge granite parapet closing Conduit Rd terminus edge in 19-r3!
    bBox(ground,retainStone,-38.0,gY(-562.2)+0.60,-562.2,0.45,1.20,4.0);
    bBox(ground,granite,-38.0,gY(-562.2)+1.24,-562.2,0.56,0.14,4.1);
  }

  // --- Zone-Authentic UV-Mapped Street Paving, Asphalt Carriageways, Sidewalks & Raised Granite Curbs ---
  uvSlopedQuad(ground,asphalt,-25.5,22.0,107.8,112.4,0.03,4.2,4.2); // Full QRC asphalt carriageway (29.jpg!)
  slopedQuad(ground,granite,-25.5,22.0,112.4,113.2,0.14);           // Opposite QRC raised granite kerb (closes 29-r3 bottom!)
  uvSlopedQuad(ground,asphalt,-25.5,22.0,72.0,79.0,0.03,4.0,4.0);   // Stanley St
  uvSlopedQuad(ground,asphalt,-25.5,26.5,39.2,46.8,0.03,4.0,4.0);   // Wellington St
  slopedQuad(ground,granite,-25.5,26.5,37.4,39.2,0.14);
  slopedQuad(ground,granite,-25.5,26.5,46.8,48.4,0.14);
  uvSlopedQuad(ground,asphalt,2.1,7.8,37.4,107.8,0.04,3.8,4.0);     // Textured Cochrane St asphalt carriageway (04/43°!)
  uvSlopedQuad(ground,asphalt,2.1,7.8,-29.0,37.4,0.04,3.8,4.0);
  // Crisp raised granite sidewalk kerbs along Cochrane St east & west edges (04/43°!)
  spanBox(ground,granite,2.05,gY(107.8)+0.09,107.8,2.05,gY(48.4)+0.09,48.4,0.24,0.16);
  spanBox(ground,granite,2.05,gY(37.4)+0.09,37.4,2.05,gY(-26.0)+0.09,-26.0,0.24,0.16);
  spanBox(ground,granite,7.85,gY(107.8)+0.09,107.8,7.85,gY(48.4)+0.09,48.4,0.24,0.16);
  // Patterned Cochrane St granite pedestrian pavers (04.jpg!) + under-viaduct box pavers (07.jpg!) with real metric UVs!
  uvSlopedQuad(ground,brickPave,-8.4,2.0,48.4,107.8,0.13,5.2,3.8);
  uvSlopedQuad(ground,boxPave,-8.4,2.0,-26.0,37.4,0.13,3.2,3.2);
  uvSlopedQuad(ground,asphalt,4.5,26.5,-32.5,-26.8,0.04,4.0,4.0);   // Gage St
  // Lyndhurst Terrace weathered dark asphalt carriageway + foreground road deck + red-brick sidewalks (11.jpg!)
  lQuad([[-37.0,-25.0],[-37.0,-31.6],[26.5,-43.2],[26.5,-36.2]],0.05,asphalt);
  uvSlopedQuad(ground,asphalt,-16.0,12.0,-49.2,-37.5,0.055,3.8,3.8);
  lQuad([[-37.0,-23.0],[-37.0,-25.0],[26.5,-36.2],[26.5,-34.2]],0.16,redSidewalk);
  lQuad([[-37.0,-31.6],[-37.0,-33.8],[26.5,-45.4],[26.5,-43.2]],0.16,redSidewalk);
  lQuad([[-16.5,-44.5],[-36.8,-81.5],[-29.2,-85.0],[-7.8,-44.5]],0.06,boxPave);
  lQuad([[-37.0,-78.8],[-37.0,-85.8],[21.0,-105.0],[21.0,-97.0]],0.05,asphalt); // Hollywood Road
  // SoHo Shelley Street steep concrete & brick-paved pedestrian slope (08/14/17.jpg — PRNG grain, zero moiré!)
  uvSlopedQuad(ground,concreteRd,-10.5,2.5,-276.0,-104.0,0.07,3.4,3.4);
  uvSlopedQuad(ground,boxPave,-10.5,2.5,-409.0,-276.0,0.07,3.2,3.2);
  uvSlopedQuad(ground,asphalt,-26.5,21.0,-168.0,-161.5,0.05,4.0,4.0); // Staunton St
  uvSlopedQuad(ground,asphalt,-26.5,21.0,-234.0,-226.5,0.05,4.0,4.0); // Elgin St
  // Crisp Elgin St granite sidewalk kerbs bounding zebra crossing (13.jpg!)
  bBox(ground,granite,-6.0,gY(-226.5)+0.10,-226.4,10.0,0.16,0.26);
  bBox(ground,granite,-6.0,gY(-234.0)+0.10,-234.1,10.0,0.16,0.26);
  uvSlopedQuad(ground,asphalt,-26.5,21.0,-275.0,-261.0,0.05,4.0,4.0); // Caine Rd
  uvSlopedQuad(ground,concreteRd,-4.0,21.0,-347.5,-342.0,0.06,3.4,3.4);// Rednaxela Terrace
  uvSlopedQuad(ground,asphalt,-26.5,21.0,-413.5,-406.5,0.05,4.0,4.0); // Mosque St
  uvSlopedQuad(ground,asphalt,-25.5,38.0,-450.0,-441.0,0.05,4.0,4.0); // Mosque Junction / Peel St
  // Gently curved Robinson Road arterial carriageway + raised granite pedestrian sidewalk terraces on both sides (18.jpg!)
  lQuad([[-38.2,-495.5],[-38.2,-504.4],[-6.0,-505.8],[-6.0,-496.5]],0.05,asphalt);
  lQuad([[-6.0,-496.5],[-6.0,-505.8],[30.0,-504.0],[30.0,-494.2]],0.05,asphalt);
  // Raised north & south granite sidewalks along Robinson Rd (exitStairs[4] lands cleanly on the south retaining-wall terrace, NEVER in the road!)
  slopedQuad(ground,granite,-38.2,30.0,-507.6,-504.6,0.18);
  slopedQuad(ground,granite,-38.2,30.0,-496.2,-493.8,0.16);
  uvSlopedQuad(ground,asphalt,-38.2,30.0,-564.0,-559.5,0.05,4.0,4.0); // Conduit Rd carriageway (19.jpg!)
  slopedQuad(ground,granite,-38.2,30.0,-564.0,-563.1,0.14);           // Opposite Conduit Rd kerb
  lQuad([[-22.0,-506.0],[-37.8,-558.5],[-30.2,-558.5],[-14.0,-506.0]],0.08,boxPave);

  // Robinson Road granite retaining wall & pocket rest terrace (viewer hillside vs flat map street plinth)
  if(!flatMap){
    bBox(ground,retainStone,-10.0,gY(-505.0)+3.8,-507.8,54.0,8.2,1.6);
    bBox(ground,granite,-10.0,gY(-505.0)+8.0,-507.8,54.4,0.35,1.9);
    bBox(ground,retainStone,19.5,gY(-494.0)+2.6,-492.0,11.5,5.8,10.5);
    bBox(ground,brickPave,19.5,gY(-494.0)+5.58,-492.0,11.2,0.16,10.2);
  }else{
    bBox(ground,retainStone,-10.0,0.55,-507.8,54.0,1.10,1.4);
    bBox(ground,granite,-10.0,1.15,-507.8,54.4,0.18,1.6);
    bBox(ground,retainStone,19.5,0.12,-492.0,11.5,0.24,10.5);
    bBox(ground,brickPave,19.5,0.26,-492.0,11.2,0.08,10.2);
    bBox(ground,granite,-35.0,0.45,-558.6,6.8,0.90,4.2);
    for(let s=0;s<4;s++) bBox(ground,granite,-35.0,0.11+s*0.22,-561.2+s*0.28,6.8,0.22,0.34);
  }

  // =========================================================================
  // 5. FULL 800 m CONTINUOUS ESCALATOR, TRAVELATOR, VIADUCT & CANOPY SYSTEM
  // =========================================================================
  const RAW_SPANS=[
    [  0.0,   5.60,  110.6,   -0.4,   5.62,  108.8, "bridge", "central", "QRC",    5.60, 5.62],
    [ -0.4,   5.62,  108.8,   -0.2,   9.05,   47.4, "travel", "central", "5T",     5.62, 5.65],
    [ -0.2,   9.05,   47.4,    0.0,   9.05,   37.7, "bridge", "central", "Well",   5.65, 5.65],
    [  0.0,   9.05,   37.7,    0.0,  14.80,  -30.85,"travel", "central", "6T",     5.65, 5.65],
    [  0.0,  14.80,  -30.85, -11.95, 15.08,  -44.84,"bridge", "central", "Lynd",   5.65, 5.65],
    [-11.95, 15.08,  -44.84, -34.6,  23.20,  -81.2, "travel", "central", "7T",     5.65, 5.65],
    [-34.6,  23.20,  -81.2,   -3.8,  25.80, -103.5, "bridge", "central", "Holly",  5.65, 5.62],
    [ -3.8,  25.80, -103.5,   -4.8,  29.20, -123.2, "escal",  "soho",    "8E/9E",  5.62, 0.48],
    [ -4.8,  29.20, -123.2,   -4.9,  34.82, -139.6, "escal",  "soho",    "10E",    0.48, 0.30],
    [ -4.9,  35.98, -145.6,   -5.1,  42.08, -163.0, "escal",  "soho",    "11E",    0.16, 0.14],
    [ -5.1,  42.08, -163.0,   -5.1,  43.38, -167.2, "cross",  "soho",    "Stau",   0.00, 0.00],
    [ -5.1,  43.38, -167.2,   -6.0,  52.30, -193.5, "escal",  "soho",    "12E",    0.14, 0.36],
    [ -6.0,  52.30, -193.5,   -6.7,  61.18, -227.6, "escal",  "soho",    "13E",    0.36, 0.14],
    [ -6.7,  61.18, -227.6,   -6.7,  62.48, -232.8, "cross",  "soho",    "Elgn",   0.00, 0.00],
    [ -6.7,  62.48, -232.8,   -8.6,  69.60, -256.5, "escal",  "soho",    "14E",    0.14, 1.80],
    [ -8.6,  69.60, -256.5,   -7.3,  74.90, -274.7, "escal",  "soho",    "15E",    1.80, 5.65],
    [ -7.3,  74.90, -274.7,   -4.5,  79.30, -314.7, "bridge", "soho",    "Caine",  5.65, 0.92],
    [ -4.5,  79.30, -314.7,   -3.7,  87.30, -344.2, "escal",  "soho",    "16E",    0.92, 0.42],
    [ -3.7,  87.30, -344.2,   -3.1,  93.80, -368.8, "escal",  "soho",    "17Ea",   0.42, 0.28],
    [ -3.1,  93.80, -368.8,   -2.3, 100.46, -406.8, "escal",  "soho",    "17Eb",   0.28, 0.14],
    [ -2.3, 100.46, -406.8,   -0.7, 101.48, -412.4, "cross",  "mid",     "Mosq",   0.00, 0.00],
    [ -0.7, 101.48, -412.4,   15.9, 112.20, -440.2, "escal",  "mid",     "19E",    0.92, 5.62],
    [ 15.9, 112.20, -440.2,   28.5, 113.20, -449.0, "bridge", "mid",     "MJct",   5.62, 5.62],
    [ 28.5, 113.20, -449.0,   24.4, 116.50, -465.1, "escal",  "mid",     "20E",    5.62, 5.64],
    [ 24.4, 116.50, -465.1,   18.2, 118.40, -485.0, "escal",  "mid",     "21E",    5.64, 5.65],
    [ 18.2, 118.40, -485.0,   13.6, 118.80, -507.4, "bridge", "mid",     "RobN",   5.65, 5.65],
    [ 13.6, 118.80, -507.4,  -19.6, 119.50, -505.5, "bridge", "mid",     "RobS",   5.65, 5.65],
    [-19.6, 119.50, -505.5,  -26.6, 127.40, -530.0, "escal",  "mid",     "22E",    5.65, 2.85],
    [-26.6, 127.40, -530.0,  -35.2, 135.20, -558.3, "escal",  "mid",     "23E",    2.85, 0.92],
  ];
  const viaductSpans=RAW_SPANS.map(s=>[s[0],flatMap?s[9]:s[1],s[2],s[3],flatMap?s[10]:s[4],s[5],s[6],s[7],s[8]]);
  const spanByRef=Object.fromEntries(viaductSpans.map(s=>[s[8],s]));

  for(const [x0,y0,z0,x1,y1,z1,kind,zone,ref] of viaductSpans){
    const dx=x1-x0,dy=y1-y0,dz=z1-z0;
    const horiz=Math.hypot(dx,dz);
    const ux=dx/horiz,uz=dz/horiz,rx=-uz,rz=ux;
    const yaw=Math.atan2(dx,dz),pitch=-Math.atan2(dy,horiz);

    if(kind==="cross"){
      // Align Elgin St & Staunton St zebra stripes cleanly within carriageway kerbs (13.jpg!)
      const xm=(x0+x1)/2, za=Math.max(z0,z1)-0.55, zb=Math.min(z0,z1)+0.55;
      const nBars=(ref==="Elgn")?7:5, xSpan=(ref==="Elgn")?7.2:4.6, xStart=(ref==="Elgn")?-9.4:xm-xSpan/2;
      for(let i=0;i<nBars;i++){
        const bx=xStart+(nBars>1?xSpan*(i/(nBars-1)):0);
        spanBox(ground,whiteTile,bx,gY(za)+0.08,za,bx,gY(zb)+0.08,zb,0.48,0.03);
      }
      continue;
    }

    const isCentral=(zone==="central"), isSoho=(zone==="soho"), isMid=(zone==="mid");
    const isViaduct=isCentral||ref==="15E"||ref==="Caine"||ref==="19E"||ref==="MJct"||ref==="20E"||ref==="21E"||ref==="RobN"||ref==="RobS";
    const halfW=isViaduct?2.06:1.38;
    const gMat=isMid?girderWarm:girderGrey;
    const stripeMat=isMid?taupeStripe:burgundy;
    const eaveMat=isSoho?eavesGreen:(isMid?eavesTan:canopyEaves);
    const colBucket=batchCols[zone];

    if(isViaduct){
      // Lower weathered concrete box girder (UV-mapped sides for rainwater streaks) + precast panelled soffit + twin maroon stripes + white coping tiles!
      spanBox(body,gMat,x0,y0-0.43,z0,x1,y1-0.43,z1,halfW*2,0.86);
      spanBox(body,soffitGrey,x0,y0-0.87,z0,x1,y1-0.87,z1,halfW*2-0.18,0.04);
      for(const side of [-1,1]){
        const ox=side*rx*(halfW+0.015),oz=side*rz*(halfW+0.015);
        spanBox(body,stripeMat,x0+ox,y0-0.20,z0+oz,x1+ox,y1-0.20,z1+oz,0.045,0.09);
        spanBox(body,stripeMat,x0+ox,y0-0.66,z0+oz,x1+ox,y1-0.66,z1+oz,0.045,0.09);
        const cx=side*rx*(halfW-0.09),cz=side*rz*(halfW-0.09);
        spanBox(body,whiteTile,x0+cx,y0+0.075,z0+cz,x1+cx,y1+0.075,z1+cz,0.22,0.15);
      }
    }else{
      // 2021 SoHo / Mid-Levels grounded NARROW VERTICAL-RIBBED ceramic tiled trough plinth wall (metric vertical UVs — ZERO horizontal bands! 08/14.jpg!)
      const troughMat=isMid?girderWarm:troughTaupe;
      const g0=Math.max(0.0,gY(z0)-0.06), g1=Math.max(0.0,gY(z1)-0.06);
      const t0=y0+1.02, t1=y1+1.02;
      for(const side of [-1,1]){
        const ox=side*rx*halfW, oz=side*rz*halfW;
        // True metric vertical UV wall from ground up to coping tile!
        if(side>0) uvWallQuad(body,troughMat,x0+ox,g0,t0,z0+oz,x1+ox,g1,t1,z1+oz,1.5,1.5);
        else uvWallQuad(body,troughMat,x1+ox,g1,t1,z1+oz,x0+ox,g0,t0,z0+oz,1.5,1.5);
        const cx=side*rx*(halfW-0.10),cz=side*rz*(halfW-0.10);
        if(side>0) uvWallQuad(body,troughMat,x1+cx,g1,t1,z1+cz,x0+cx,g0,t0,z0+cz,1.5,1.5);
        else uvWallQuad(body,troughMat,x0+cx,g0,t0,z0+cz,x1+cx,g1,t1,z1+cz,1.5,1.5);
        spanBox(body,whiteTile,x0+cx,y0+1.04,z0+cz,x1+cx,y1+1.04,z1+cz,0.26,0.08);
      }
      // Leave open street-level entry mouths (11E, 12E, 14E) completely walkable with ZERO solid blocker wall (03/08/14.jpg!)
      if(ref!=="11E"&&ref!=="12E"&&ref!=="14E"){
        bFace(body,troughMat,[x0-rx*halfW,g0,z0-rz*halfW],[x0+rx*halfW,g0,z0+rz*halfW],[x0+rx*halfW,y0+0.15,z0+rz*halfW],[x0-rx*halfW,y0+0.15,z0-rz*halfW]);
      }
      bFace(body,troughMat,[x1+rx*halfW,g1,z1+rz*halfW],[x1-rx*halfW,g1,z1-rz*halfW],[x1-rx*halfW,y1+0.15,z1-rz*halfW],[x1+rx*halfW,y1+0.15,z1+rz*halfW]);
    }

    // Longitudinal eaves fascia + balustrades (clear tempered glass on escalator side, dense dark vertical-picket railings on pedestrian stair & SoHo sides! 08/10/14.jpg!)
    const eOff=halfW-0.08;
    for(const side of [-1,1]){
      const ex=side*rx*eOff,ez=side*rz*eOff;
      spanBox(body,eaveMat,x0+ex,y0+2.54,z0+ez,x1+ex,y1+2.54,z1+ez,0.18,0.36);
      if(isViaduct){
        const gx=side*rx*(halfW-0.16),gz=side*rz*(halfW-0.16);
        spanBox(body,steelSatin,x0+gx,y0+1.12,z0+gz,x1+gx,y1+1.12,z1+gz,0.07,0.06);
        // Right parallel pedestrian staircase side (side === +1 on inclined Central viaducts) uses dense dark vertical-picket steel railings (10.jpg!); escalator side uses clear tempered glass (09.jpg!)
        if(isCentral&&kind!=="bridge"&&side===1){
          uvWallQuad(body,railPicketMat,x0+gx,y0+0.16,y0+1.08,z0+gz,x1+gx,y1+0.16,y1+1.08,z1+gz,1.2,0.92);
        }else if(isCentral){
          spanBox(body,balGlass,x0+gx,y0+0.64,z0+gz,x1+gx,y1+0.64,z1+gz,0.035,0.82);
          spanBox(body,railBronze,x0+gx,y0+0.62,z0+gz,x1+gx,y1+0.62,z1+gz,0.05,0.07);
        }else{
          uvWallQuad(body,railPicketMat,x0+gx,y0+0.18,y0+1.08,z0+gz,x1+gx,y1+0.18,y1+1.08,z1+gz,1.2,0.90);
        }
      }else if(isSoho){
        // 2021 SoHo dense dark-green vertical-picket iron railings above pale sage-green tiled plinth (08/14.jpg!)
        const gx=side*rx*(halfW-0.12),gz=side*rz*(halfW-0.12);
        spanBox(body,railGreen,x0+gx,y0+1.52,z0+gz,x1+gx,y1+1.52,z1+gz,0.05,0.05);
        uvWallQuad(body,railPicketMat,x0+gx,y0+1.06,y0+1.52,z0+gz,x1+gx,y1+1.06,y1+1.52,z1+gz,1.15,0.46);
      }
    }

    // Deck surface: bridge walkway vs dual-lane viaduct (escalator + stepped brown-tile pedestrian stairs 10.jpg!)
    if(kind==="bridge"){
      spanBox(body,tileWalk,x0,y0+0.02,z0,x1,y1+0.02,z1,halfW*2-0.42,0.04);
      for(const side of [-1,1]){
        spanBox(body,tileTerra,x0+side*rx*(halfW-0.41),y0+0.03,z0+side*rz*(halfW-0.41),x1+side*rx*(halfW-0.41),y1+0.03,z1+side*rz*(halfW-0.41),0.32,0.04);
      }
    }else if(isViaduct){
      spanBox(body,tileWalk,x0+rx*0.95,y0+0.03,z0+rz*0.95,x1+rx*0.95,y1+0.03,z1+rz*0.95,1.76,0.06);
      spanBox(body,tileTerra,x0+rx*1.68,y0+0.045,z0+rz*1.68,x1+rx*1.68,y1+0.045,z1+rz*1.68,0.28,0.05);
      // Parallel continuous stepped pedestrian staircase treads beside escalator on inclined Central viaducts (10.jpg!)
      if(!far&&Math.abs(dy)>1.8){
        const nW=Math.min(48,Math.max(14,Math.round(horiz*0.72)));
        const treadD=Math.min(1.85,horiz/nW+0.12);
        for(let i=0;i<nW;i++){
          const t=(i+0.5)/nW;
          pushMat(batchWalkSteps,x0+dx*t+rx*0.92,y0+dy*t+0.09,z0+dz*t+rz*0.92,0,yaw,0,1.56,0.14,treadD);
        }
      }
      spanBox(body,whiteTile,x0-rx*0.02,y0+0.12,z0-rz*0.02,x1-rx*0.02,y1+0.12,z1-rz*0.02,0.24,0.24);
      spanBox(body,steelSatin,x0-rx*0.02,y0+1.10,z0-rz*0.02,x1-rx*0.02,y1+1.10,z1-rz*0.02,0.06,0.06);
      spanBox(body,deckSteel,x0-rx*0.96,y0+0.12,z0-rz*0.96,x1-rx*0.96,y1+0.12,z1-rz*0.96,1.16,0.22);
      for(const bOff of [-0.34,-1.58]){
        const bx=rx*bOff,bz=rz*bOff;
        spanBox(body,steelSatin,x0+bx,y0+0.24,z0+bz,x1+bx,y1+0.24,z1+bz,0.16,0.30);
        spanBox(body,balGlass,x0+bx,y0+0.64,z0+bz,x1+bx,y1+0.64,z1+bz,0.04,0.52);
        spanBox(body,rubberBlack,x0+bx,y0+0.94,z0+bz,x1+bx,y1+0.94,z1+bz,0.09,0.06);
      }
    }else{
      spanBox(body,deckSteel,x0,y0+0.12,z0,x1,y1+0.12,z1,1.18,0.22);
      for(const bOff of [-0.62,0.62]){
        const bx=rx*bOff,bz=rz*bOff;
        spanBox(body,steelSatin,x0+bx,y0+0.24,z0+bz,x1+bx,y1+0.24,z1+bz,0.14,0.28);
        spanBox(body,balGlass,x0+bx,y0+0.64,z0+bz,x1+bx,y1+0.64,z1+bz,0.04,0.48);
        spanBox(body,rubberBlack,x0+bx,y0+0.94,z0+bz,x1+bx,y1+0.94,z1+bz,0.09,0.06);
      }
    }

    // Warm milky-white frosted polycarbonate vault + central grey lighting spine beam + twin warm-white strip lights (06/10/20/23.jpg!)
    const vaultSpan=isViaduct?1.98:1.32, vaultRise=isViaduct?0.52:0.38;
    barrelVaultRoof(x0,y0+2.64,z0,x1,y1+2.64,z1,vaultSpan,vaultRise);
    spanBox(roof,isViaduct?spineGrey:eaveMat,x0,y0+2.64+vaultRise-0.14,z0,x1,y1+2.64+vaultRise-0.14,z1,isViaduct?0.42:0.28,0.14);
    for(const lOff of (isViaduct?[-0.17,0.17]:[-0.10,0.10])){
      spanBox(roof,tubeGlow,x0+rx*lOff,y0+2.64+vaultRise-0.23,z0+rz*lOff,x1+rx*lOff,y1+2.64+vaultRise-0.23,z1+rz*lOff,0.08,0.045);
    }

    const bayStep=isViaduct?3.0:2.8;
    const nCols=Math.max(2,Math.round(horiz/bayStep));
    for(let i=0;i<=nCols;i++){
      const t=i/nCols,px=x0+dx*t,py=y0+dy*t,pz=z0+dz*t;
      for(const side of [-1,1]){
        pushMat(colBucket,px+side*rx*(halfW-0.14),py+1.26,pz+side*rz*(halfW-0.14),0,0,0,0.068,2.32,0.068);
      }
      if(far){
        pushMat(batchFarRibs,px,py+2.64+vaultRise-0.20,pz,pitch,yaw,0,vaultSpan*1.96,0.13,0.12);
      }
    }

    // 2021 SoHo stout cylindrical vertical-ribbed pale sage-green ceramic entry piers (03/08.jpg!)
    if(isSoho&&!isViaduct&&(ref==="11E"||ref==="12E"||ref==="13E"||ref==="14E"||ref==="16E"||ref==="17Eb")){
      for(const side of [-1,1]){
        for(const endT of [0,1]){
          const ex=x0+dx*endT+side*rx*(halfW-0.08),ey=y0+dy*endT,ez=z0+dz*endT+side*rz*(halfW-0.08);
          bCyl(body,tealTile,ex,Math.max(0.0,gY(ez)-0.04),ez,ex,ey+2.42,ez,0.27,far?6:16);
          bCyl(body,eavesGreen,ex,ey+2.40,ez,ex,ey+2.54,ez,0.29,far?6:16);
        }
      }
    }
  }

  // Smooth corner hub domes + 100 QRC WIDE WARM MILKY-WHITE RADIAL FAN SKYLIGHT ATRIUM (06.jpg!)
  const hubDomeGeo=new T.SphereGeometry(2.04,far?8:16,far?4:8,0,Math.PI*2,0,Math.PI/2);
  const openRingGeo=new T.CylinderGeometry(1,1,1,far?8:16,1,true);
  ribChampagne.side=T.DoubleSide; eavesTan.side=T.DoubleSide;
  const batchRingsCentral=[];
  const yQrcHub=spanByRef["QRC"][4];
  {
    const hx=0.0, hy=yQrcHub, hz=106.6, rad=3.95;
    bCyl(body,girderGrey,hx,hy-0.86,hz,hx,hy,hz,rad,far?8:16);
    bCyl(body,tileWalk,hx,hy,hz,hx,hy+0.05,hz,rad-0.12,far?8:16);
    pushMat(batchRingsCentral,hx,hy+2.74,hz,0,0,0,rad+0.08,0.22,rad+0.08);
    pushMat(batchDomes,hx,hy+2.74,hz,0,0,0,rad/2.04,0.44*(rad/2.04),rad/2.04);
    for(let k=0;k<8;k++){
      const a=(k+0.5)*Math.PI/4, rx1=hx+Math.cos(a)*rad, rz1=hz+Math.sin(a)*rad;
      spanBox(roof,ribChampagne,hx,hy+3.58,hz,rx1,hy+2.74,rz1,0.14,0.18);
      pushMat(batchCols.central,hx+Math.cos(a)*(rad-0.24),hy+1.36,hz+Math.sin(a)*(rad-0.24),0,0,0,0.09,2.62,0.09);
    }
    spanBox(roof,ribChampagne,hx,hy+3.18,hz+2.1,hx,hy+2.98,hz-2.4,0.34,0.38);
    spanBox(body,whiteTile,hx+2.4,hy+0.34,hz+2.2,hx+2.4,hy+0.34,hz-2.2,0.28,0.68);
    spanBox(body,steelSatin,hx+2.4,hy+1.22,hz+2.2,hx+2.4,hy+1.22,hz-2.2,0.08,0.07);
    uvWallQuad(body,railPicketMat,hx+2.4,hy+0.68,hy+1.20,hz+2.2,hx+2.4,hy+0.68,hy+1.20,hz-2.2,1.1,0.52);
  }
  const hubNodes=[
    [  0.0, spanByRef["6T"][4],   -30.85,"central", 2.04],
    [-11.95,spanByRef["Lynd"][4], -44.84,"central", 2.04],
    [-34.6, spanByRef["7T"][4],   -81.2, "central", 2.08],
    [ -3.8, spanByRef["Holly"][4],-103.5,"central", 2.04],
    [ 15.9, spanByRef["19E"][4],  -440.2,"mid",     2.04],
    [ 28.5, spanByRef["MJct"][4], -449.0,"mid",     2.04],
    [ 13.6, spanByRef["RobN"][4], -507.4,"mid",     2.08],
    [-19.6, spanByRef["RobS"][4], -505.5,"mid",     2.08],
  ];
  for(const [hx,hy,hz,zone,rad] of hubNodes){
    const gm=zone==="mid"?girderWarm:girderGrey;
    const sc=rad/2.04;
    bCyl(body,gm,hx,hy-0.86,hz,hx,hy,hz,rad+0.06,far?8:16);
    bCyl(body,tileWalk,hx,hy,hz,hx,hy+0.04,hz,rad-0.06,far?8:16);
    // Clean corner hub dome ONLY — NO circular hoop ring cutting inside canopy bends (eliminates 11-r3 warped oval rings!)
    pushMat(batchDomes,hx,hy+2.65,hz,0,0,0,sc,0.28*sc,sc);
  }
  flushIM(roof,openRingGeo,ribChampagne,batchRingsCentral);

  if(far){
    const cx=-35.2,cy=conduitBaseY,cz=-558.3;
    bBox(body,pierWarm,cx-1.15,cy+1.35,cz,0.48,2.70,0.48);
    bBox(body,pierWarm,cx+1.15,cy+1.35,cz,0.48,2.70,0.48);
    bBox(roof,eavesTan,cx,cy+2.85,cz,2.80,0.46,1.25);
  }

  // =========================================================================
  // 6. SLENDER VIADUCT PIERS (Consistent Cochrane pale sage-green tiled round piers vs road chamfered square/T concrete piers!)
  // =========================================================================
  // [xOld, pyTopHill, zOld, yaw, style, pyTopFlat]  style: "tiled" | "concrete" | "mid"
  const RAW_PIERS=[
    [ -0.2,  5.66-0.86, 108.0, 0.0,  "tiled",    5.62-0.86],
    [ -0.3,  6.40-0.86,  93.0, 0.0,  "tiled",    5.63-0.86],
    [ -0.3,  7.25-0.86,  79.8, 0.0,  "tiled",    5.64-0.86], // Consistent Cochrane pale sage-green vertical-ribbed tiled pier (04/09.jpg!)
    [ -0.3,  7.70-0.86,  70.5, 0.0,  "tiled",    5.64-0.86],
    [ -0.2,  8.45-0.86,  57.5, 0.0,  "tiled",    5.65-0.86],
    [  0.0,  9.05-0.86,  48.2, 0.0,  "tiled",    5.65-0.86],
    [  0.0,  9.05-0.86,  37.2, 0.0,  "tiled",    5.65-0.86],
    [  0.0,  9.05+(37.7-24.0)*(5.75/68.55)-0.86,  24.0, 0.0, "tiled", 5.65-0.86],
    [  0.0,  9.05+(37.7-10.0)*(5.75/68.55)-0.86,  10.0, 0.0, "tiled", 5.65-0.86],
    [  0.0,  9.05+(37.7+4.5)*(5.75/68.55)-0.86,   -4.5, 0.0, "tiled", 5.65-0.86],
    [  0.0,  9.05+(37.7+18.5)*(5.75/68.55)-0.86, -18.5, 0.0, "tiled", 5.65-0.86],
    [  0.0,  14.80-0.86, -30.2, 0.35, "concrete", 5.65-0.86], // Lyndhurst chamfered concrete road T-pier (11.jpg!)
    [-11.95, 15.08-0.86, -44.5, 0.68, "concrete", 5.65-0.86],
    [-19.8,  17.90-0.86, -57.5, 0.56, "tiled",    5.65-0.86],
    [-28.8,  21.20-0.86, -72.0, 0.56, "tiled",    5.65-0.86],
    [-34.6,  23.20-0.86, -81.2, 0.95, "concrete", 5.65-0.86], // Hollywood Rd corner concrete T-pier
    [-20.8,  24.40-0.86, -91.2, 0.95, "concrete", 5.64-0.86],
    [ -6.8,  25.60-0.86,-101.3, 0.95, "concrete", 5.62-0.86],
    [ -7.4,  74.90-0.86,-274.2, 0.06, "concrete", 5.65-0.86], // Caine Rd concrete T-pier
    [ -6.1,  77.00-0.86,-294.0, 0.06, "concrete", 5.65-0.86],
    [ 15.9, 112.20-0.86,-440.2, 0.55, "mid",      5.62-0.86],
    [ 28.2, 113.20-0.86,-449.0, 0.95, "mid",      5.62-0.86],
    [ 18.2, 118.40-0.86,-485.0, 0.28, "mid",      5.65-0.86],
    [ 13.6, 118.80-0.86,-507.0, 1.50, "mid",      5.65-0.86],
    [ -3.0, 119.15-0.86,-506.3, 1.50, "mid",      5.65-0.86],
    [-19.2, 119.50-0.86,-505.5, 1.50, "mid",      5.65-0.86],
  ];
  const pierCoords=RAW_PIERS.map(p=>[p[0],flatMap?p[5]:p[1],p[2],p[3],p[4]]);
  for(const [px,pyTop,pz,yaw,style] of pierCoords){
    const yg=gY(pz), yColBot=Math.max(0.0,yg);
    const pedTop=Math.max(yg+0.82,pyTop-4.55);
    if(style==="concrete"){
      // Clean chamfered square weathered concrete road T-pier (11.jpg — NO round white flare!)
      const shH=Math.max(0.8,pyTop-yColBot-0.55);
      const pg=new T.Group();pg.position.set(Lx(px),0,Lz(pz));pg.rotation.y=yaw;base.add(pg);
      box(pg,pierConcrete,0,yColBot+shH/2,0,0.88,shH,0.88);
      box(pg,pierBase,0,yColBot+0.32,0,0.96,0.64,0.96);
      box(pg,pierConcrete,0,pyTop-0.28,0,1.98,0.56,0.94);
    }else{
      // Smooth round weathered concrete plinth (NO crude white hexagonal collar ring!)
      bCyl(base,pierBase,px,yColBot,pz,px,pedTop,pz,0.44,far?8:20);
      if(far){
        const shH=Math.max(0.6,pyTop-yg-0.80);
        pushMat(batchFarPiers,px,yg+0.80+shH/2,pz,0,yaw,0,0.41,shH,0.41);
        pushMat(batchFarCaps,px,pyTop-0.30,pz,0,yaw,0,1.56,0.56,0.96);
      }
    }
    hk.contact(ground,Lx(px),yg+0.03,Lz(pz),2.0,2.0,0.48);
  }

  // =========================================================================
  // 7. 2021 QRC DOGLEG STEEL LANDING STAIRCASE, COVERED EXIT STAIRS & GLASS ELEVATOR (29.jpg!)
  // =========================================================================
  function buildExitStair(x0,y0,z0,x1,y1,z1,zone,nStepsFar=6,nStepsClose=16,steel2021=false){
    const gm=steel2021?canopyEaves:(zone==="mid"?girderWarm:girderGrey);
    const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz),rx=-dz/len,rz=dx/len;
    const ys1=steel2021?0.12:Math.max(0.32,y1-0.22);
    spanBox(body,steel2021?whiteTile:gm,x0,y0-0.32,z0,x1,ys1,z1,2.20,0.56);
    if(flatMap) bBox(body,gm,x1,0.12,z1,2.24,0.24,1.20);
    for(const side of [-1,1]){
      const ox=side*rx*1.04,oz=side*rz*1.04;
      spanBox(body,steelSatin,x0+ox,y0+1.02,z0+oz,x1+ox,y1+1.06,z1+oz,0.07,0.07);
      if(steel2021){
        // 2021 QRC clear tempered glass stair balustrade + bold dark-grey structural steel stringer & roof beams (29.jpg!)
        spanBox(body,balGlass,x0+ox,y0+0.58,z0+oz,x1+ox,y1+0.62,z1+oz,0.045,0.82);
        spanBox(body,canopyEaves,x0+ox,y0-0.28,z0+oz,x1+ox,ys1+0.04,z1+oz,0.16,0.52);
        spanBox(body,canopyEaves,x0+ox,y0+2.36,z0+oz,x1+ox,y1+2.52,z1+oz,0.16,0.28);
      }else{
        spanBox(body,railBronze,x0+ox,y0+0.52,z0+oz,x1+ox,y1+0.56,z1+oz,0.06,0.56);
      }
    }
    barrelVaultRoof(x0,y0+2.30,z0,x1,y1+2.48,z1,1.12,0.34);
    for(const t of [0.12,0.40,0.68,0.92]){
      const cx=x0+dx*t,cz=z0+dz*t,cy=y0+(y1-y0)*t;
      for(const side of [-1,1]){
        const px=cx+side*rx*1.02,pz=cz+side*rz*1.02;
        // 2021 QRC steel staircase spans cleanly open above street (posts rise from stringer to canopy eaves, NEVER prison bars to y=0! 29.jpg!)
        const postBot=steel2021?(cy-0.18):Math.max(0.0,gY(pz));
        bCyl(body,steel2021?canopyEaves:steelSatin,px,postBot,pz,px,cy+2.44,pz,steel2021?0.068:0.06,far?6:10);
      }
    }
    const ns=far?nStepsFar:nStepsClose;
    for(let i=0;i<ns;i++){
      const t=(i+0.5)/ns;
      bBox(body,tileWalk,x0+dx*t,y0+(y1-y0)*t+0.06,z0+dz*t,1.94,0.16,0.52);
    }
    hk.contact(ground,Lx(x1),gY(z1)+0.03,Lz(z1),2.8,2.6,0.45);
  }
  const yQrcDeck=spanByRef["QRC"][4], yWellDeck=spanByRef["Well"][4], yLyndDeck=spanByRef["6T"][4];
  const yCaineDeck=spanByRef["15E"][4], yRobDeck=spanByRef["RobS"][4];
  // exitStairs[0] descends continuously ALL THE WAY to y=0 QRC sidewalk (29.jpg!); exitStairs[4] lands on Robinson Rd south raised sidewalk!
  const exitStairs=[
    [  1.8, yQrcDeck-0.06, 108.6,  8.8, 0.06,         108.6, "central", 4, 7, 18, true ],
    [ -3.6, yWellDeck,      36.8, -3.6, gY(23.5),      23.5, "central", 6, 7, 20, false],
    [ -2.6, yLyndDeck,     -30.5, -5.2, gY(-23.0),    -21.8, "central", 4, 6, 16, false],
    [ -9.8, yCaineDeck-0.1,-274.2,-13.5,gY(-263.0),  -263.0, "soho",    4, 5, 14, false],
    [-16.5, yRobDeck-0.1, -506.0,  3.2, gY(-506.0)+0.22,-506.0,"mid",   7, 7, 20, false],
  ];
  // 2021 QRC white-clad footbridge landing + glazed parapet + vertical-ribbed tiled round column + solidly grounded waist pier & bottom steps (29.jpg!)
  spanBox(body,whiteTile,-0.6,yQrcDeck-0.46,108.6,2.6,yQrcDeck-0.46,108.6,2.80,0.74);
  spanBox(body,balGlass,-0.2,yQrcDeck+0.62,109.9,2.6,yQrcDeck+0.62,109.9,0.05,1.05);
  spanBox(body,steelSatin,-0.2,yQrcDeck+1.16,109.9,2.6,yQrcDeck+1.16,109.9,0.07,0.06);
  spanBox(body,canopyEaves,-0.6,yQrcDeck+2.54,109.9,2.6,yQrcDeck+2.54,109.9,0.20,0.32);
  bCyl(base,pierTile,1.5,0.0,108.6,1.5,yQrcDeck-0.80,108.6,0.44,far?8:20);
  hk.contact(ground,Lx(1.5),0.03,Lz(108.6),1.8,1.8,0.46);
  // Grounded concrete waist pier & granite bottom landing plinth solidly seated into y=0 QRC sidewalk (ZERO floating stair/base!)
  bBox(base,pierConcrete,5.8,1.12,108.6,0.82,2.24,1.86);
  bBox(body,granite,9.1,0.12,108.6,1.55,0.24,2.40);
  bBox(body,granite,9.7,0.06,108.6,0.85,0.12,2.40);
  hk.contact(ground,Lx(5.8),0.03,Lz(108.6),1.6,2.4,0.45);
  hk.contact(ground,Lx(9.2),0.03,Lz(108.6),2.4,2.8,0.44);
  // Wellington St side landing
  spanBox(body,girderGrey,0.0,yWellDeck-0.40,37.7,-4.6,yWellDeck-0.40,37.7,2.45,0.78);
  spanBox(body,tileWalk,0.0,yWellDeck+0.01,37.7,-4.6,yWellDeck+0.01,37.7,2.20,0.05);
  spanBox(roof,polyRoof,0.0,yWellDeck+2.70,37.7,-4.6,yWellDeck+2.70,37.7,2.30,0.14);
  for(const [x0,y0,z0,x1,y1,z1,zone,,nf,nc,st21] of exitStairs) buildExitStair(x0,y0,z0,x1,y1,z1,zone,nf,nc,st21);
  // Lyndhurst Terrace accessible glass elevator (door canopy tucked cleanly flush against shaft — ZERO stray floating slab in 11-r4!)
  {
    const yElBot=gY(-42.2), yElDeck=spanByRef["Lynd"][4], liftH=Math.max(5.8,yElDeck-yElBot+0.6);
    bBox(body,girderGrey,-14.6,yElBot+liftH/2,-42.2,2.30,liftH,2.30);
    bBox(body,liftGlass,-14.6,yElBot+3.3,-41.02,1.60,3.0,0.08);
    bBox(body,liftGlass,-14.6,yElBot+3.3,-43.38,1.60,3.0,0.08);
    bBox(body,liftGlass,-13.42,yElBot+3.3,-42.2,0.08,3.0,1.60);
    bBox(body,liftGlass,-15.78,yElBot+3.3,-42.2,0.08,3.0,1.60);
    bBox(body,darkMetal,-14.6,yElBot+liftH-0.75,-41.02,1.68,1.05,0.10);
    bBox(body,darkMetal,-13.41,yElBot+liftH-0.75,-42.2,0.10,1.05,1.68);
    bBox(body,steelSatin,-14.6,yElBot+1.15,-40.98,1.15,2.20,0.08);
    bBox(body,steelSatin,-14.6,yElBot+2.58,-40.82,1.72,0.10,0.42);
    spanBox(body,girderGrey,-11.95,yElDeck-0.43,-44.4,-14.6,yElDeck-0.43,-42.2,2.10,0.74);
    hk.contact(ground,Lx(-14.6),yElBot+0.03,Lz(-42.2),3.2,3.2,0.48);
  }

  // =========================================================================
  // 8. VARIED HONG KONG SKYLINE (3-5F Tong Lau + Tall Slender Mid-Levels Towers + Recessed Shopfronts!)
  // =========================================================================
  function buildBlock(x0,x1,z0,z1,yBase,h,wallMat,roofMat,parapetH=0.85,addRoofGear=false){
    const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,yTop=yBase+h;
    // Ground cleanly inside the 5.8 m solid hillside slab — NEVER pokes underneath and NEVER floats!
    const yBot=flatMap?0.0:Math.max(0.0,Math.min(yBase,gY(z0),gY(z1))-0.4),hTot=yTop-yBot;
    bBox(body,wallMat,cx,yBot+hTot/2,cz,w,hTot,d);
    bBox(roof,roofMat,cx,yTop+0.05,cz,Math.max(0.5,w-0.45),0.10,Math.max(0.5,d-0.45));
    const pt=0.26;
    bBox(roof,wallMat,cx,yTop+parapetH/2,cz+d/2-pt/2,w,parapetH,pt);
    bBox(roof,wallMat,cx,yTop+parapetH/2,cz-d/2+pt/2,w,parapetH,pt);
    bBox(roof,wallMat,cx-w/2+pt/2,yTop+parapetH/2,cz,pt,parapetH,d);
    bBox(roof,wallMat,cx+w/2-pt/2,yTop+parapetH/2,cz,pt,parapetH,d);
    if(!far){
      bBox(roof,concreteHood,cx,yTop+parapetH+0.06,cz+d/2-pt/2,w+0.08,0.10,pt+0.08);
      bBox(roof,concreteHood,cx,yTop+parapetH+0.06,cz-d/2+pt/2,w+0.08,0.10,pt+0.08);
      if(addRoofGear&&w>5.5&&d>6.5){
        const bw=Math.min(4.2,w*0.36),bd=Math.min(4.6,d*0.32),bh=2.5;
        bBox(roof,wallMat,cx-w*0.16,yTop+bh/2,cz-d*0.12,bw,bh,bd);
        bBox(roof,roofDark,cx-w*0.16,yTop+bh+0.06,cz-d*0.12,bw+0.14,0.12,bd+0.14);
        bBox(roof,acWhite,cx+w*0.20,yTop+0.80,cz+d*0.14,1.6,1.5,1.2); // rooftop water tank / chiller!
      }
    }
    return {cx,cz,w,d,yBase,yTop};
  }

  function winRow(faceDir,a0,a1,fixedCoord,yBot,wH,cols,hasHood=true,gType="win",framed=hasHood){
    const span=a1-a0,yc=yBot+wH/2,step=span/cols;
    const isZ=(faceDir==="Z+"||faceDir==="Z-"), sgn=(faceDir==="Z+"||faceDir==="X+")?1:-1;
    const bucket=gType==="lit"?batchWinLit:(gType==="tower"?batchWinTower:batchWin);
    for(let i=0;i<cols;i++){
      const c=a0+(i+0.5)*step,ww=step*0.72;
      if(isZ){
        pushMat(bucket,c,yc,fixedCoord+sgn*0.035,0,0,0,ww,wH,0.05);
        if(!far&&framed){
          pushMat(batchFrame,c,yBot+wH+0.03,fixedCoord+sgn*0.095,0,0,0,ww+0.12,0.08,0.14);
          pushMat(batchFrame,c,yBot-0.04,fixedCoord+sgn*0.105,0,0,0,ww+0.16,0.09,0.18);
          if(hasHood) pushMat(batchHood,c,yBot+wH+0.13,fixedCoord+sgn*0.20,0,0,0,ww+0.26,0.11,0.38);
        }
      }else{
        pushMat(bucket,fixedCoord+sgn*0.035,yc,c,0,0,0,0.05,wH,ww);
        if(!far&&framed){
          pushMat(batchFrame,fixedCoord+sgn*0.095,yBot+wH+0.03,c,0,0,0,0.14,0.08,ww+0.12);
          pushMat(batchFrame,fixedCoord+sgn*0.105,yBot-0.04,c,0,0,0,0.18,0.09,ww+0.16);
          if(hasHood) pushMat(batchHood,fixedCoord+sgn*0.20,yBot+wH+0.13,c,0,0,0,0.38,0.11,ww+0.26);
        }
      }
    }
  }

  function addBalcony(faceDir,a0,a1,fixedCoord,yBot){
    if(far) return;
    const span=a1-a0,mid=(a0+a1)/2,depth=0.92;
    const isZ=(faceDir==="Z+"||faceDir==="Z-"), sgn=(faceDir==="Z+"||faceDir==="X+")?1:-1;
    if(isZ){
      pushMat(batchHood,mid,yBot,fixedCoord+sgn*depth*0.5,0,0,0,span,0.14,depth);
      pushMat(batchBalRail,mid,yBot+0.96,fixedCoord+sgn*(depth-0.05),0,0,0,span,0.06,0.06);
      pushMat(batchBalRail,mid,yBot+0.48,fixedCoord+sgn*(depth-0.05),0,0,0,span,0.04,0.04);
      pushMat(batchBalRail,a0+0.05,yBot+0.50,fixedCoord+sgn*depth*0.5,0,0,0,0.06,0.96,depth);
      pushMat(batchBalRail,a1-0.05,yBot+0.50,fixedCoord+sgn*depth*0.5,0,0,0,0.06,0.96,depth);
    }else{
      pushMat(batchHood,fixedCoord+sgn*depth*0.5,yBot,mid,0,0,0,depth,0.14,span);
      pushMat(batchBalRail,fixedCoord+sgn*(depth-0.05),yBot+0.96,mid,0,0,0,0.06,0.06,span);
      pushMat(batchBalRail,fixedCoord+sgn*(depth-0.05),yBot+0.48,mid,0,0,0,0.04,0.04,span);
      pushMat(batchBalRail,fixedCoord+sgn*depth*0.5,yBot+0.50,a0+0.05,0,0,0,depth,0.96,0.06);
      pushMat(batchBalRail,fixedCoord+sgn*depth*0.5,yBot+0.50,a1-0.05,0,0,0,depth,0.96,0.06);
    }
  }

  // Deeply recessed (0.62 m) HK ground-floor shopfront with distinct doorway alcove cheeks, porch light, street-number transom & dual granite steps!
  let shopSeq=0;
  function shopFront(faceDir,a0,a1,fixedCoord,yBot,h,frameMat,glowMat=null,gMat=shopGlass,awning="none"){
    const span=a1-a0,mid=(a0+a1)/2,yc=yBot+h/2;
    const isZ=(faceDir==="Z+"||faceDir==="Z-"), sgn=(faceDir==="Z+"||faceDir==="X+")?1:-1;
    const cols=Math.max(2,Math.round(span/1.85));
    const rec=far?0.14:0.62;
    const matInt=(glowMat===coolShopGlow)?shopMats[5]:shopMats[(shopSeq++)%5];
    const doorC=a0+Math.min(1.22,span*0.26), doorW=1.18, winA=doorC+doorW*0.5+0.12;
    if(isZ){
      bBox(body,matInt,mid,yc,fixedCoord+sgn*0.04,span-0.24,h-0.22,0.05);
      if(far||winA>=a1-0.4) bBox(body,gMat,mid,yc,fixedCoord+sgn*0.24,span-0.20,h-0.16,0.03);
      else bBox(body,gMat,(winA+a1)*0.5,yc,fixedCoord+sgn*0.28,a1-winA-0.08,h-0.16,0.03);
      bBox(body,frameMat,mid,yBot+h-0.08,fixedCoord+sgn*(rec*0.54),span+0.16,0.26,rec+0.12);
      bBox(body,granite,mid,yBot+0.06,fixedCoord+sgn*(rec*0.68),span+0.20,0.12,rec+0.34);
      bBox(body,granite,mid,yBot+0.17,fixedCoord+sgn*(rec*0.36),span+0.10,0.10,rec+0.08);
      if(!far){
        bBox(body,frameMat,a0-0.04,yc,fixedCoord+sgn*(rec*0.52),0.22,h,rec+0.08);
        bBox(body,frameMat,a1+0.04,yc,fixedCoord+sgn*(rec*0.52),0.22,h,rec+0.08);
        // Deep 0.62 m recessed doorway alcove with dark reveal cheeks, porch soffit light, stainless pull & HK street-number plaque!
        bBox(body,innerDark,doorC,yBot+1.26,fixedCoord+sgn*0.09,doorW,2.34,0.12);
        bBox(body,frameMat,doorC-doorW*0.5-0.06,yBot+1.26,fixedCoord+sgn*(rec*0.52),0.12,2.46,rec+0.06);
        bBox(body,frameMat,doorC+doorW*0.5+0.06,yBot+1.26,fixedCoord+sgn*(rec*0.52),0.12,2.46,rec+0.06);
        bBox(body,frameMat,doorC,yBot+2.46,fixedCoord+sgn*(rec*0.52),doorW+0.24,0.14,rec+0.06);
        bBox(body,soffitGlow,doorC,yBot+2.38,fixedCoord+sgn*(rec*0.48),0.24,0.04,0.24);
        bBox(body,steelSatin,doorC+0.34,yBot+1.16,fixedCoord+sgn*0.22,0.045,0.58,0.06);
        bBox(body,whiteTile,doorC,yBot+2.64,fixedCoord+sgn*(rec+0.04),0.44,0.20,0.05);
        bBox(body,frameMat,mid,yBot+h*0.74,fixedCoord+sgn*0.28,span-0.10,0.08,0.14);
        for(let i=1;i<cols;i++){
          const mx=a0+span*(i/cols);
          if(Math.abs(mx-doorC)>doorW*0.55) bBox(body,frameMat,mx,yc,fixedCoord+sgn*0.26,0.08,h-0.10,0.16);
        }
        if(awning!=="none"){
          const arr=awning==="red"?batchAwningR:batchAwningG;
          pushMat(arr,mid,yBot+h-0.16,fixedCoord+sgn*(rec+0.54),sgn*0.28,0,0,span-0.10,0.08,1.20);
        }
      }
    }else{
      bBox(body,matInt,fixedCoord+sgn*0.04,yc,mid,0.05,h-0.22,span-0.24);
      if(far||winA>=a1-0.4) bBox(body,gMat,fixedCoord+sgn*0.24,yc,mid,0.03,h-0.16,span-0.20);
      else bBox(body,gMat,fixedCoord+sgn*0.28,yc,(winA+a1)*0.5,0.03,h-0.16,a1-winA-0.08);
      bBox(body,frameMat,fixedCoord+sgn*(rec*0.54),yBot+h-0.08,mid,rec+0.12,0.26,span+0.16);
      bBox(body,granite,fixedCoord+sgn*(rec*0.68),yBot+0.06,mid,rec+0.34,0.12,span+0.20);
      bBox(body,granite,fixedCoord+sgn*(rec*0.36),yBot+0.17,mid,rec+0.08,0.10,span+0.10);
      if(!far){
        bBox(body,frameMat,fixedCoord+sgn*(rec*0.52),yc,a0-0.04,rec+0.08,h,0.22);
        bBox(body,frameMat,fixedCoord+sgn*(rec*0.52),yc,a1+0.04,rec+0.08,h,0.22);
        bBox(body,innerDark,fixedCoord+sgn*0.09,yBot+1.26,doorC,0.12,2.34,doorW);
        bBox(body,frameMat,fixedCoord+sgn*(rec*0.52),yBot+1.26,doorC-doorW*0.5-0.06,rec+0.06,2.46,0.12);
        bBox(body,frameMat,fixedCoord+sgn*(rec*0.52),yBot+1.26,doorC+doorW*0.5+0.06,rec+0.06,2.46,0.12);
        bBox(body,frameMat,fixedCoord+sgn*(rec*0.52),yBot+2.46,doorC,rec+0.06,0.14,doorW+0.24);
        bBox(body,soffitGlow,fixedCoord+sgn*(rec*0.48),yBot+2.38,doorC,0.24,0.04,0.24);
        bBox(body,steelSatin,fixedCoord+sgn*0.22,yBot+1.16,doorC+0.34,0.06,0.58,0.045);
        bBox(body,whiteTile,fixedCoord+sgn*(rec+0.04),yBot+2.64,doorC,0.05,0.20,0.44);
        bBox(body,frameMat,fixedCoord+sgn*0.28,yBot+h*0.74,mid,0.14,0.08,span-0.10);
        for(let i=1;i<cols;i++){
          const mz=a0+span*(i/cols);
          if(Math.abs(mz-doorC)>doorW*0.55) bBox(body,frameMat,fixedCoord+sgn*0.26,yc,mz,0.16,h-0.10,0.08);
        }
        if(awning!=="none"){
          const arr=awning==="red"?batchAwningR:batchAwningG;
          pushMat(arr,fixedCoord+sgn*(rec+0.54),yBot+h-0.16,mid,0,0,-sgn*0.28,1.20,0.08,span-0.10);
        }
      }
    }
  }

  // --- SECTION I: 100 QRC STEPPED ARCADE PODIUM & LOWER CENTRAL (04/06/29.jpg!) ---
  {
    const y100=gY(96.0);
    // 100 QRC warm-grey stone arcade colonnade + wide brushed-metal sun-baffle soffit with glowing recessed round downlights + glass curtain wall (04.jpg!)
    buildBlock(-24.8,-10.4,80.0,108.5,y100,13.5,qrcGranite,roofDark,0.85);
    shopFront("X+",81.5,107.0,-10.4,y100+0.15,4.6,qrcGranite,coolShopGlow);
    shopFront("Z+",-23.5,-11.0,108.5,y100+0.15,4.6,qrcGranite,coolShopGlow);
    for(const pz of [81.5,86.8,92.1,97.4,102.7,108.0]){
      bBox(body,qrcGranite,-8.65,y100+6.6,pz,1.08,13.2,1.25);
    }
    bBox(body,qrcGranite,-8.60,y100+1.25,94.5,0.72,2.50,27.0); // lower stone podium balustrade (04.jpg!)
    if(!far) for(const lz of [84.2,89.5,94.8,100.1,105.4]) bBox(body,darkMetal,-8.22,y100+1.15,lz,0.06,1.25,3.2); // ventilation louver grilles (04.jpg!)
    bBox(body,balGlass,-8.60,y100+3.25,94.5,0.08,1.35,25.5);
    bBox(body,steelSatin,-7.45,y100+7.10,94.5,3.10,0.26,27.6);  // wide cantilevered metal sun-baffle soffit (04.jpg top-left!)
    if(!far) for(let kz=82.0;kz<=107.0;kz+=2.5){
      bCyl(body,steelSatin,-6.50,y100+6.76,kz,-6.50,y100+7.00,kz,0.16,8);
      bCyl(body,soffitGlow,-6.50,y100+6.72,kz,-6.50,y100+6.76,kz,0.12,8);
    }
    // 100 QRC weathered silver-grey aluminum & reflective glass tower (NO pure-black domino box!)
    buildBlock(-24.4,-11.2,82.0,107.0,y100+13.5,60.0,qrcTowerMat,roofDark,1.2,true);
    for(let fl=0;fl<16;fl++){
      const fy=y100+15.0+fl*3.5, gt=(fl%3===1)?"lit":"tower";
      winRow("X+",83.5,105.5,-11.2,fy,2.2,5,false,gt);
      winRow("Z+",-23.2,-12.0,107.0,fy,2.2,4,false,gt);
      winRow("Z-",-23.2,-12.0,82.0,fy,2.2,4,false,"tower");
      winRow("X-",83.5,105.5,-24.4,fy,2.2,5,false,"tower");
    }
    // Wings Building (west of QRC landing — stepped back cleanly to x=9.2 with granite colonnade + commercial tower!)
    const yWg=gY(98.0);
    buildBlock(9.2,21.5,84.0,105.8,yWg,8.8,graniteBeige,roofLight,0.75);
    shopFront("X-",85.5,104.5,9.2,yWg+0.15,3.8,darkMetal,shopGlow,shopGlass,"green");
    shopFront("Z+",10.0,20.5,105.8,yWg+0.15,3.8,darkMetal,shopGlow);
    buildBlock(10.6,21.2,85.0,104.5,yWg+8.8,34.0,plasterCream,roofLight,0.9,true);
    for(let fl=0;fl<9;fl++){
      const fy=yWg+10.2+fl*3.5;
      winRow("X-",86.2,103.5,10.6,fy,1.8,4,true,fl%3===0?"lit":"win");
      winRow("Z+",11.4,20.4,104.5,fy,1.8,3,true,"win");
      winRow("X+",86.2,103.5,21.2,fy,1.8,4,false,"win");
    }
    // Winning House / Good Spring Company 春回堂藥行 (SE Stanley St — low 5F old tong lau!)
    const yWin=gY(62.0);
    buildBlock(-18.5,-6.2,54.0,70.5,yWin,18.2,plasterCream,roofLight,0.8,true);
    shopFront("X+",55.2,69.5,-6.2,yWin+0.15,3.7,woodSign,shopGlow,shopGlass,"red");
    shopFront("Z+",-17.5,-7.0,70.5,yWin+0.15,3.7,woodSign,shopGlow);
    for(let fl=1;fl<=4;fl++){
      const fy=yWin+fl*3.4+1.1;
      winRow("X+",55.2,69.5,-6.2,fy,1.65,4,true,fl%2===0?"lit":"win");
      winRow("Z+",-17.5,-7.0,70.5,fy,1.65,3,true,"win");
      winRow("X-",55.2,69.5,-18.5,fy,1.65,4,false,"win");
    }
    // Cochrane Commercial House (NW Stanley St — 12F slender stepped tower behind 3F podium!)
    const yCC=gY(64.0);
    buildBlock(5.8,20.5,53.8,71.2,yCC,11.5,plasterGrey,roofLight,0.8);
    shopFront("X-",55.0,70.0,5.8,yCC+0.15,3.6,darkMetal,coolShopGlow,shopGlass,"red");
    shopFront("Z+",6.6,19.5,71.2,yCC+0.15,3.6,darkMetal,shopGlow);
    buildBlock(8.2,20.2,55.0,70.0,yCC+11.5,32.0,plasterGrey,roofLight,0.9,true);
    for(let fl=1;fl<=2;fl++) winRow("X-",55.5,69.5,5.8,yCC+fl*3.4+1.2,1.7,4,true,"win");
    for(let fl=0;fl<9;fl++){
      const fy=yCC+12.8+fl*3.3;
      winRow("X-",56.2,68.8,8.2,fy,1.7,4,true,fl%3===1?"lit":"win");
      winRow("Z+",9.0,19.4,70.0,fy,1.7,3,true,"win");
    }
  }

  // --- SECTION II: COCHRANE ST & LYNDHURST TERRACE CORE (zOld = -55..+53) ---
  {
    const y0=gY(49.5);
    buildBlock(-20.0,-8.6,47.4,52.8,y0,16.5,plasterGrey,roofLight,0.8);
    bBox(body,plasterSage,-11.0,y0+3.2,50.1,4.9,6.4,5.5);
    bBox(body,darkMetal,-11.0,y0+8.2,50.1,4.95,3.8,5.55);
    shopFront("Z-",-13.2,-8.8,47.4,y0+0.15,3.5,plasterSage,shopGlow);
    shopFront("X+",47.6,52.6,-8.6,y0+0.15,3.5,plasterSage,shopGlow);
    shopFront("Z+",-13.2,-8.8,52.8,y0+0.15,3.5,plasterSage,shopGlow);
    shopFront("Z-",-16.8,-13.6,47.4,y0+0.15,3.4,darkMetal,coolShopGlow);
    shopFront("Z-",-19.7,-17.0,47.4,y0+0.15,3.4,leafDark,shopGlow);
    for(let fl=1;fl<=4;fl++){
      if(fl>=2){winRow("Z-",-19.4,-13.6,47.4,y0+fl*3.1+0.6,1.55,3,true);winRow("X+",48.0,52.2,-8.6,y0+fl*3.1+0.6,1.55,2,true);}
      winRow("Z+",-19.4,-9.2,52.8,y0+fl*3.1+0.6,1.55,4,true);
      winRow("X-",48.0,52.2,-20.0,y0+fl*3.1+0.6,1.55,2,false);
    }
  }
  // Jade Centre 翡翠中心 (21F slender tower)
  {
    const y0=gY(27.5);
    buildBlock(-24.6,-11.8,19.2,35.8,y0,14.5,graniteBeige,roofDark,0.85);
    bBox(body,darkMetal,-11.72,y0+2.6,27.2,0.28,5.0,4.2);
    bBox(body,shopGlow,-11.78,y0+2.1,27.2,0.16,3.8,3.0);
    shopFront("X+",29.8,35.2,-11.8,y0+0.15,3.8,darkMetal,shopGlow);
    shopFront("Z+",-23.8,-12.6,35.8,y0+0.15,3.8,darkMetal,shopGlow);
    for(let fl=1;fl<=3;fl++){
      winRow("X+",20.0,35.2,-11.8,y0+fl*3.4+1.0,2.2,5,false,"tower");
      winRow("Z+",-23.8,-12.6,35.8,y0+fl*3.4+1.0,2.2,4,false,"tower");
      winRow("X-",20.0,35.2,-24.6,y0+fl*3.4+1.0,2.0,5,false,"win");
      winRow("Z-",-23.8,-12.6,19.2,y0+fl*3.4+1.0,2.0,4,false,"win");
    }
    buildBlock(-24.4,-13.4,20.2,34.8,y0+14.5,52.0,graniteBeige,roofDark,1.2,true);
    for(let fl=0;fl<16;fl++){
      const fy=y0+15.8+fl*3.15, gt=(fl%4===1)?"lit":"tower";
      winRow("X+",21.0,34.0,-13.4,fy,1.85,4,false,gt);
      winRow("Z+",-23.6,-14.2,34.8,fy,1.85,3,false,gt);
      winRow("Z-",-23.6,-14.2,20.2,fy,1.85,3,false,"tower");
      winRow("X-",21.0,34.0,-24.4,fy,1.85,4,false,"tower");
    }
  }
  // Low old Cochrane St walk-ups (26, 28, 30-34 Merlin Bldg / Ser Wong Fun, 36, 38)
  for(const [x0,x1,z0,z1,h,m,flLit] of [[-19.0,-9.5,11.9,16.5,14.8,plasterCream,2],[-19.6,-9.4,7.4,11.9,15.6,plasterGrey,3]]){
    const y0=gY((z0+z1)/2);
    buildBlock(x0,x1,z0,z1,y0,h,m,roofLight,0.75);
    shopFront("X+",z0+0.4,z1-0.4,x1,y0+0.12,3.5,darkMetal,shopGlow,shopGlass,"green");
    for(let fl=1;fl<=3;fl++){
      const fy=y0+fl*3.2+1.2, gt=(fl===flLit)?"lit":"win";
      winRow("X+",z0+0.4,z1-0.4,x1,fy,1.6,2,true,gt);
      if(fl>=2) addBalcony("X+",z0+0.6,z1-0.6,x1,fy-0.18);
      winRow("X-",z0+0.4,z1-0.4,x0,fy,1.6,2,false,"win");
    }
  }
  {
    const y0=gY(1.0);
    buildBlock(-20.8,-9.2,-5.4,7.4,y0,18.2,plasterGrey,roofLight,0.85);
    bBox(body,blue1F,-9.14,y0+5.7,0.8,0.14,3.1,12.4);
    winRow("X+",-4.6,6.6,-9.10,y0+4.5,2.2,4,false,"win");
    shopFront("X+",2.6,7.0,-9.2,y0+0.12,3.6,woodSign,shopGlow);
    bBox(body,woodSign,-9.05,y0+3.55,4.8,0.22,0.95,4.5);
    spanBox(body,awningRed,-9.1,y0+4.15,4.8,-7.8,y0+3.72,4.8,4.6,0.10);
    shopFront("X+",-1.4,2.3,-9.2,y0+0.12,3.6,darkMetal,shopGlow,shopGlass,"green");
    shopFront("X+",-5.1,-1.7,-9.2,y0+0.12,3.6,woodWarm,shopGlow,shopGlass,"red");
    for(let fl=2;fl<=4;fl++){
      const fy=y0+fl*3.1+1.4, gt=(fl===2||fl===4)?"lit":"win";
      bBox(body,concreteHood,-9.02,fy+1.68,1.0,0.34,0.14,12.7);
      winRow("X+",-4.8,6.8,-9.2,fy,1.55,5,true,gt);
      winRow("X-",-4.8,6.8,-20.8,fy,1.55,5,false,"win");
      winRow("Z-",-20.0,-9.8,-5.4,fy,1.55,4,true,"win");
    }
  }
  for(const [x0,x1,z0,z1,h,m,flLit] of [[-21.2,-7.9,-11.7,-6.3,15.2,plasterCream,2],[-18.2,-7.7,-16.8,-11.7,14.6,plasterPink,3]]){
    const y0=gY((z0+z1)/2);
    buildBlock(x0,x1,z0,z1,y0,h,m,roofLight,0.75);
    shopFront("X+",z0+0.4,z1-0.4,x1,y0+0.12,3.5,darkMetal,shopGlow,shopGlass,"red");
    for(let fl=1;fl<=3;fl++){
      const fy=y0+fl*3.2+1.2, gt=(fl===flLit)?"lit":"win";
      winRow("X+",z0+0.4,z1-0.4,x1,fy,1.6,2,true,gt);
      if(fl>=2) addBalcony("X+",z0+0.5,z1-0.5,x1,fy-0.18);
      winRow("X-",z0+0.4,z1-0.4,x0,fy,1.6,2,false,"win");
    }
  }
  // Soho Square (22F weathered warm slate-taupe granite tower — NO pure-black domino box!)
  {
    const y0=gY(-21.0);
    buildBlock(-19.6,-7.0,-24.9,-17.0,y0,14.8,sohoStoneMat,roofDark,0.8);
    shopFront("X+",-24.3,-17.6,-7.0,y0+0.12,4.1,darkMetal,shopMats[2]);
    shopFront("Z-",-18.8,-7.6,-24.9,y0+0.12,4.1,darkMetal,shopMats[3]);
    winRow("X+",-24.2,-17.8,-7.0,y0+5.0,2.8,3,false,"tower");
    winRow("Z-",-18.8,-7.6,-24.9,y0+5.0,2.8,4,false,"tower");
    winRow("X+",-24.2,-17.8,-7.0,y0+8.8,2.6,3,false,"tower");
    buildBlock(-19.2,-7.8,-24.5,-17.4,y0+14.8,54.0,sohoStoneMat,roofDark,1.2,true);
    for(let fl=0;fl<16;fl++){
      const fy=y0+16.0+fl*3.2, gt=(fl%3===0)?"lit":"tower";
      winRow("X+",-24.0,-17.9,-7.8,fy,2.05,3,false,gt);
      winRow("Z-",-18.7,-8.3,-24.5,fy,2.05,4,false,gt);
      winRow("Z+",-18.7,-8.3,-17.4,fy,2.05,4,false,"tower");
      winRow("X-",-24.0,-17.9,-19.2,fy,2.05,3,false,"tower");
    }
  }
  // The Mood Lyndhurst (tall white Voronoi tower) & 34-36 Lyndhurst (low 5F mint tong lau!)
  {
    const y0=gY(-44.0),y0Bot=flatMap?0.0:Math.max(0.0,y0-1.0),w=11.6,d=13.2;
    const g=new T.Group();g.position.set(Lx(-24.2),0,Lz(-45.2));g.rotation.y=-0.58;body.add(g);
    box(g,darkMetal,0,(y0Bot+y0+11.2)/2,0,w,y0+11.2-y0Bot,d);
    box(g,shopGlow,1.2,y0+2.2,d/2+0.03,w-3.2,3.8,0.06);
    box(g,shopGlass,1.2,y0+2.2,d/2+0.09,w-3.0,3.8,0.04);
    box(g,shopGlow,w/2+0.03,y0+2.4,0,0.06,3.8,d-2.6);
    box(g,shopGlass,w/2+0.09,y0+2.4,0,0.04,3.8,d-2.4);
    box(g,voronoiWhite,-w/2+1.25,y0+5.6,d/2+0.12,2.45,11.2,0.22);
    box(g,innerDark,-w/2+1.25,y0+1.8,d/2+0.20,1.25,3.2,0.12);
    box(g,voronoiLouver,0,y0+35.7,0,w-0.4,49.0,d-0.4);
    box(g,roofDark,0,y0+60.3,0,w-0.8,0.15,d-0.8);
    const nBands=far?8:14;
    for(let i=0;i<nBands;i++){
      const fy=y0+12.2+i*(47.0/nBands), gm=(i%3===1)?towerWinGlow:towerGlass;
      box(g,voronoiWhite,0,fy,d/2-0.06,w-0.1,0.32,0.34);
      box(g,voronoiWhite,w/2-0.06,fy,0,0.34,0.32,d-0.1);
      box(g,gm,0,fy+1.35,d/2-0.16,w-1.0,1.65,0.08);
      box(g,gm,w/2-0.16,fy+1.35,0,0.08,1.65,d-1.0);
    }
    for(const vx of [-w/2+0.2,-w/2+2.4,-0.8,2.2,w/2-0.2]) box(g,voronoiWhite,vx,y0+35.7,d/2-0.04,0.30,49.0,0.36);
    for(const vz of [-d/2+0.2,-2.2,2.2,d/2-0.2]) box(g,voronoiWhite,w/2-0.04,y0+35.7,vz,0.36,49.0,0.30);

    const y36=gY(-37.0),y36Bot=flatMap?0.0:Math.max(0.0,y36-1.0);
    const g2=new T.Group();g2.position.set(Lx(-30.4),0,Lz(-37.8));g2.rotation.y=-0.58;body.add(g2);
    box(g2,plasterMint,0,(y36Bot+y36+16.5)/2,0,7.8,y36+16.5-y36Bot,10.0);
    box(g2,roofLight,0,y36+16.55,0,7.4,0.12,9.6);
    box(g2,shopGlow,0,y36+1.9,5.03,6.8,3.3,0.06);
    box(g2,shopGlass,0,y36+1.9,5.08,6.8,3.3,0.04);
    for(let fl=1;fl<=3;fl++){
      const fy=y36+fl*3.3+1.3;
      box(g2,concreteHood,0,fy+1.5,5.16,8.0,0.18,0.34);
      box(g2,winGlass,0,fy+0.6,5.04,6.6,1.5,0.06);
      box(g2,winGlass,0,fy+0.6,-5.04,6.6,1.5,0.06);
    }
  }
  // Cheung Hing Commercial Bldg (7-Eleven) & Lyndhurst Bldg (LINLEE + One Dim Sum) & Wellington corners
  {
    const y0=gY(-21.5);
    buildBlock(4.9,11.8,-30.4,-12.6,y0,14.6,plasterBlue,roofLight,0.75);
    shopFront("X-",-29.8,-21.4,4.9,y0+0.12,3.5,darkMetal,coolShopGlow);
    shopFront("Z-",5.4,11.3,-30.4,y0+0.12,3.5,darkMetal,coolShopGlow);
    shopFront("X-",-20.6,-13.2,4.9,y0+0.12,3.5,darkMetal,shopGlow,shopGlass,"green");
    for(let fl=1;fl<=3;fl++){
      const fy=y0+fl*3.3+1.2, gt=fl===2?"lit":"win";
      winRow("X-",-29.8,-13.2,4.9,fy,1.75,4,true,gt);
      winRow("Z-",5.5,11.2,-30.4,fy,1.75,2,true,gt);
      winRow("Z+",5.6,11.0,-12.6,fy,1.65,2,true,gt);
      winRow("X+",-29.8,-13.2,11.8,fy,1.75,4,false,"win");
    }
    buildBlock(11.4,17.6,-29.8,-14.0,y0,36.5,plasterBlue,roofLight,0.9,true);
    for(let fl=4;fl<=10;fl++){
      const fy=y0+fl*3.2+1.0, gt=(fl===6||fl===8)?"lit":"win";
      winRow("X-",-29.0,-14.8,11.4,fy,1.65,4,true,gt);
      winRow("Z-",12.0,17.0,-29.8,fy,1.65,2,true,gt);
      winRow("Z+",12.0,17.0,-14.0,fy,1.65,2,true,gt);
      winRow("X+",-29.0,-14.8,17.6,fy,1.65,4,false,"win");
    }
    const yL=gY(-41.0);
    buildBlock(2.6,8.2,-45.2,-39.8,yL,4.8,limeGreen,roofDark,0.55);
    bBox(body,purpleFin,5.4,yL+5.05,-42.5,5.78,0.48,5.58);
    bBox(body,darkMetal,2.56,yL+1.55,-42.5,0.10,2.85,2.70);
    bBox(body,steelSatin,2.52,yL+1.55,-42.5,0.06,2.65,2.46);
    bBox(body,innerDark,5.4,yL+2.1,-39.74,1.35,1.85,0.16);
    buildBlock(6.2,17.6,-53.8,-40.2,yL,28.8,plasterLav,roofLight,0.85,true);
    for(const fx of [7.2,11.0,14.8,17.2]) bBox(body,purpleFin,fx,yL+16.2,-40.12,0.34,24.0,0.24);
    shopFront("Z+",9.0,17.0,-40.2,yL+0.12,3.7,plasterCream,shopGlow);
    for(let fl=1;fl<=7;fl++){
      const fy=yL+fl*3.3+1.2;
      winRow("Z+",6.8,17.0,-40.2,fy,1.65,4,true,fl%3===0?"lit":"win");
      winRow("X-",-53.0,-41.0,6.2,fy,1.65,4,true,"win");
      winRow("X+",-53.0,-41.0,17.6,fy,1.65,4,false,"win");
    }
    const yCF=gY(-51.5);
    buildBlock(-8.2,0.2,-54.5,-48.5,yCF,15.5,plasterTerra,roofLight,0.8,true); // Red-brick podium (11.jpg!)
    shopFront("X-",-54.0,-49.0,-8.2,yCF+0.12,3.6,darkMetal,shopMats[0],shopGlass,"green");
    for(let fl=1;fl<=3;fl++) winRow("X-",-54.0,-49.0,-8.2,yCF+fl*3.4+1.1,1.6,2,true,"win");
    // Lyndhurst east horizon commercial block (closes blank sky gap under bridge in 11-r3.jpg!)
    const yLyE=gY(-36.5);
    buildBlock(18.0,26.2,-42.5,-29.0,yLyE,24.0,plasterCream,roofLight,0.85,true);
    shopFront("X-",-41.8,-29.8,18.0,yLyE+0.12,3.7,darkMetal,shopMats[4],shopGlass,"red");
    for(let fl=1;fl<=6;fl++) winRow("X-",-41.5,-30.0,18.0,yLyE+fl*3.2+1.0,1.65,3,true,fl%2===0?"lit":"win");
    const y108=gY(34.0);
    buildBlock(8.4,17.4,26.5,41.5,y108,16.4,plasterGrey,roofLight,0.8);
    shopFront("Z+",9.0,16.8,41.5,y108+0.12,3.6,darkMetal,shopGlow,shopGlass,"red");
    shopFront("X-",27.2,40.8,8.4,y108+0.12,3.6,darkMetal,shopGlow,shopGlass,"green");
    for(let fl=1;fl<=4;fl++){
      const fy=y108+fl*3.1+1.2;
      winRow("Z+",9.0,16.8,41.5,fy,1.6,3,true,"win");
      winRow("X-",27.2,40.8,8.4,fy,1.6,4,true,"win");
    }
    const y83=gY(51.0);
    buildBlock(4.9,14.8,48.8,53.2,y83,14.2,plasterCream,roofLight,0.75);
    shopFront("Z-",5.4,14.2,48.8,y83+0.12,3.6,woodWarm,shopGlow);
    shopFront("X-",49.2,52.8,4.9,y83+0.12,3.6,woodWarm,shopGlow);
    for(let fl=1;fl<=3;fl++) winRow("Z-",5.4,14.2,48.8,y83+fl*3.2+1.1,1.55,3,true,"win");
    const cuts=[-12.0,-4.0,4.0,12.0,20.0,26.0];
    for(let i=0;i<cuts.length-1;i++){
      const za=cuts[i],zb=cuts[i+1];
      spanBox(body,hoardingGrey,8.2,gY(za)+1.56,za,8.2,gY(zb)+1.56,zb,0.22,3.1);
      spanBox(body,canopyEaves,8.2,gY(za)+3.14,za,8.2,gY(zb)+3.14,zb,0.32,0.12);
    }
    slopedQuad(ground,uraGround,8.2,17.8,-12.0,26.5,0.03);
  }

  // --- SECTION III: HERO SOHO & MID-LEVELS LANDMARKS + STAGGERED HONG KONG SKYLINE ---
  // 1. HONG KONG SWATOW CHRISTIAN CHURCH (rose-pink brick + white angular fins + prominent dark bronze wall cross + tall narrow recessed windows 13.jpg!)
  {
    const y0=gY(-218.0);
    buildBlock(-23.0,-9.8,-226.0,-204.5,y0,23.8,plasterPink,roofLight,0.95);
    for(let k=0;k<8;k++){
      const fz=-224.2+k*2.45;
      bBox(body,voronoiWhite,-9.62,y0+15.6,fz,0.44,7.6,0.28);
      pushMat(batchWin,-9.76,y0+15.6,fz+1.15,0,0,0,0.08,6.8,1.55);
      // Tall recessed narrow church vertical windows on lower sanctuary facade (13.jpg!)
      bBox(body,frameMetal,-9.70,y0+7.2,fz+1.15,0.24,3.4,1.15);
      pushMat(batchWin,-9.77,y0+7.2,fz+1.15,0,0,0,0.08,3.1,0.92);
    }
    bBox(body,voronoiWhite,-9.62,y0+19.5,-215.2,0.44,0.42,20.2);
    bBox(body,voronoiWhite,-9.62,y0+11.7,-215.2,0.44,0.42,20.2);
    // Prominent dark bronze cross shifted cleanly into 13-r3 frame on Elgin St south facade (13.jpg!)
    bBox(body,bronzeCross,-11.4,y0+13.8,-226.22,0.52,7.6,0.26);
    bBox(body,bronzeCross,-11.4,y0+15.8,-226.22,4.2,0.52,0.26);
    for(let fl=0;fl<2;fl++) winRow("X+",-224.5,-206.0,-9.8,y0+fl*3.6+2.2,1.9,5,true,"lit");
  }
  // 2. SOHO ELGIN ST 7-ELEVEN CORNER 4F OLD TONG LAU
  {
    const y0=gY(-218.0);
    buildBlock(-1.6,12.2,-225.5,-206.5,y0,13.5,voronoiWhite,roofLight,0.80,true);
    shopFront("Z-",-1.0,9.5,-225.5,y0+0.15,3.5,darkMetal,coolShopGlow);
    shopFront("X-",-224.8,-207.5,-1.6,y0+0.15,3.5,darkMetal,shopGlow,shopGlass,"green");
    for(let fl=1;fl<=3;fl++){
      const fy=y0+fl*3.1+1.2;
      winRow("Z-",-0.8,11.2,-225.5,fy,1.7,3,true,fl===1?"lit":"win");
      winRow("X-",-224.5,-207.5,-1.6,fy,1.7,4,true,fl===2?"lit":"win");
      if(fl>=2) addBalcony("X-",-221.0,-212.0,-1.6,fy-0.16);
      winRow("X+",-224.5,-207.5,12.2,fy,1.7,4,false,"win");
    }
  }
  // 3. JAMIA MOSQUE (1915 Grade I Heritage)
  {
    const y0=gY(-370.0);
    buildBlock(-24.5,-8.6,-381.0,-360.0,y0,14.2,mosqueGreen,roofLight,1.0);
    const domeM=new T.Mesh(new T.SphereGeometry(3.2,far?8:16,far?5:10,0,Math.PI*2,0,Math.PI/2),mosqueGreen);
    domeM.scale.set(1,1.15,1);
    domeM.position.set(Lx(-16.5),y0+15.0,Lz(-370.5));
    roof.add(domeM);
    bCyl(roof,bronzeCross,-16.5,y0+18.5,-370.5,-16.5,y0+20.2,-370.5,0.09,8);
    bBox(body,mosqueGreen,-7.6,y0+1.8,-370.5,0.45,3.6,19.5);
    bBox(body,darkMetal,-7.5,y0+2.1,-370.5,0.52,4.1,3.6);
    for(let fl=0;fl<2;fl++){
      winRow("X+",-379.0,-362.0,-8.6,y0+fl*4.8+2.4,2.6,4,true,"lit");
      winRow("Z+",-23.0,-10.0,-360.0,y0+fl*4.8+2.4,2.4,3,true,"win");
    }
  }
  // 4. VARIED HONG KONG CORRIDOR SKYLINE: Low 3-5F weathered Tong Lau (11-16 m) + Slender Tall Set-Back Mid-Levels Towers (38-54 m)!
  // [x0, x1, z0, z1, hBase, mat, shopSide, floors, gStyle, hasBal, towerH (0=tong lau, >0=slender upper tower!)]
  const CORRIDOR_BLOCKS=[
    [-23.5,-11.5, -84.0, -68.0, 14.5, plasterTerra, "Z-", 4, "win",   true,  0],  // Hollywood Rd red-brick MX podium (11.jpg!)
    [ -4.0, 15.0, -96.5, -80.0, 13.5, plasterGrey,  "Z-", 4, "win",   true,  0],  // Low On Lok tong lau
    [-25.5,-10.0,-122.0,-106.5, 13.8, plasterTerra, "X+", 4, "win",   true,  0],  // 10 Shelley St terracotta-arched bistro (08.jpg!)
    [  2.8, 19.5,-125.0,-108.0, 14.0, plasterGrey,  "X-", 4, "tower", false, 36], // Kinwick Centre pale grey commercial tower (NO pure black box!)
    [  2.8, 19.5,-142.0,-126.0, 13.5, plasterGrey,  "X-", 4, "win",   true,  0],  // Lower Shelley east shophouse
    [-25.5,-10.0,-148.0,-125.0, 13.5, plasterTerra, "X+", 4, "win",   true,  34], // Warm terracotta bistro podium (08.jpg!) + slender residential tower above!
    [-24.5,-10.0,-161.0,-150.0, 14.0, plasterMint,  "X+", 4, "win",   true,  0],  // Low Staunton St old tong lau
    [  0.6, 15.5,-160.5,-149.5, 11.8, plasterCream, "X-", 3, "win",   true,  0],  // 3F SoHo corner walk-up (02.jpg!)
    [-25.5,-10.2,-185.0,-169.5, 13.2, plasterGrey,  "X+", 4, "win",   true,  0],  // Low 4F Staunton tong lau
    [-25.5,-10.2,-202.0,-186.0, 14.2, plasterCream, "X+", 4, "win",   true,  0],  // Low 4F Elgin-north tong lau
    [  0.2, 15.5,-186.0,-171.0, 12.2, plasterPeach, "X-", 3, "win",   true,  0],  // Low 3F west walk-up (13.jpg left!)
    [  0.2, 15.5,-202.0,-187.0, 13.0, plasterMint,  "X-", 4, "win",   true,  0],  // Low 4F west walk-up
    [-24.5,-11.5,-258.5,-235.5, 14.5, plasterLav,   "X+", 4, "win",   true,  36], // The Elgin slender high-rise above 4F podium!
    [ -0.4, 16.5,-259.5,-236.0, 12.8, plasterCream, "X-", 4, "win",   true,  0],  // Low 4F Caine/Elgin walk-up
    [-25.5,-10.2,-297.0,-280.0, 15.0, plasterGrey,  "X+", 4, "win",   true,  38], // Upper Caine Rd slender residential tower!
    [-25.5,-10.2,-314.0,-298.0, 14.2, plasterCream, "X+", 4, "win",   true,  0],  // Upper Caine/Shelley walk-up
    [  1.2, 17.0,-301.0,-282.0, 12.6, plasterCream, "X-", 4, "win",   true,  0],  // Low Caine/Shelley shophouses (south)
    [  1.2, 17.0,-321.0,-302.0, 13.2, plasterPeach, "X-", 4, "win",   true,  0],  // Low Shelley shophouses (mid)
    [  1.2, 17.0,-340.0,-322.0, 12.8, plasterGrey,  "X-", 4, "win",   true,  0],  // Low Shelley shophouses (north)
    [-25.5,-10.0,-338.0,-319.0, 14.5, plasterPeach, "X+", 4, "win",   true,  32], // Upper Shelley slender residential tower
    [-25.5,-10.0,-357.0,-339.0, 14.0, plasterMint,  "X+", 4, "win",   true,  0],  // Rednaxela corner walk-up
    [  2.4, 17.5,-367.0,-348.5, 12.8, plasterGrey,  "X-", 4, "win",   true,  0],  // Low Shelley Court walk-ups (1)
    [  2.4, 17.5,-386.0,-368.0, 13.4, plasterCream, "X-", 4, "win",   true,  0],  // Low Shelley Court walk-ups (2)
    [  2.4, 17.5,-404.5,-387.0, 12.8, plasterLav,   "X-", 4, "win",   true,  0],  // Low Shelley Court walk-ups (3)
    [-25.0,-10.2,-405.0,-384.0, 15.5, plasterCream, "X+", 5, "win",   true,  0],  // Mosque St 5F walk-up
    [-24.0, -5.0,-439.5,-415.0, 14.8, plasterCream, "X+", 4, "win",   true,  30], // Mosque St south tower
    [ 16.5, 34.5,-437.5,-414.5, 13.8, plasterGrey,  "X-", 4, "win",   false, 0],  // Mosque Junction podium
    [ 30.2, 37.5,-482.0,-454.0, 15.0, plasterPeach, "X-", 4, "win",   true,  28], // Fairview Height tall slender residential tower
    [-22.0,  6.5,-471.0,-454.0, 15.5, plasterTerra, "Z-", 4, "win",   true,  32], // Wise Mansion terracotta tower backdrop (north)
    [-22.0,  6.5,-488.0,-472.0, 15.0, plasterTerra, "Z-", 4, "win",   true,  0],  // Wise Mansion podium (south)
    [-37.6,-22.5,-493.5,-476.0, 16.5, plasterCream, "Z-", 5, "win",   true,  0],  // Robinson Rd west corner residential block (closes 18-r3 left sky!)
    [-37.5,-28.6,-526.0,-509.0, 15.0, plasterCream, "X+", 4, "win",   true,  26], // East Sun Mansion (strictly >= -37.5!)
    [-14.5, 12.0,-529.0,-510.0, 14.5, voronoiWhite, "X-", 4, "tower", false, 30], // Vantage Park mosaic tower (19.jpg!)
    [-14.5, 12.0,-550.0,-530.0, 15.5, plasterCream, "X-", 5, "win",   false, 0],  // Upper Conduit podium
    [-37.8,-33.4,-555.5,-533.0, 32.0, voronoiWhite, "Z-", 9, "win",   false, 0],  // 19.jpg prominent right-side white tiled square-window residential tower!
  ];
  for(let bi=0;bi<CORRIDOR_BLOCKS.length;bi++){
    const [x0,x1,z0,z1,h,m,shopSide,floors,gStyle,hasBal,towerH]=CORRIDOR_BLOCKS[bi];
    const y0=gY((z0+z1)/2);
    buildBlock(x0,x1,z0,z1,y0,h,m,gStyle==="tower"?roofDark:roofLight,0.85,towerH===0);
    const aw=(bi%3===0)?"green":(bi%3===1?"red":"none");
    if(shopSide==="X+") shopFront("X+",z0+1.2,z1-1.2,x1,y0+0.15,3.5,darkMetal,shopGlow,shopGlass,aw);
    else if(shopSide==="X-") shopFront("X-",z0+1.2,z1-1.2,x0,y0+0.15,3.5,darkMetal,shopGlow,shopGlass,aw);
    else if(shopSide==="Z-") shopFront("Z-",x0+1.2,x1-1.2,z0,y0+0.15,3.5,darkMetal,shopGlow,shopGlass,aw);
    const fStep=far?Math.max(2,Math.ceil(floors/5)):1;
    const colsX=Math.max(2,Math.min(5,Math.round((x1-x0)/3.8)));
    const colsZ=Math.max(2,Math.min(6,Math.round((z1-z0)/4.2)));
    const useHood=(gStyle!=="tower");
    for(let fl=1;fl<floors;fl+=fStep){
      const fy=y0+fl*(h/floors)+0.75;
      if(fy>y0+h-1.9) break;
      const gt=(fl%3===1)?"lit":gStyle;
      winRow("X+",z0+1.0,z1-1.0,x1,fy,1.60,colsZ,useHood&&shopSide==="X+",gt,shopSide==="X+");
      winRow("X-",z0+1.0,z1-1.0,x0,fy,1.60,colsZ,useHood&&shopSide==="X-",gt,shopSide==="X-");
      winRow("Z+",x0+1.0,x1-1.0,z1,fy,1.60,colsX,useHood&&shopSide==="Z+",gStyle,shopSide==="Z+");
      winRow("Z-",x0+1.0,x1-1.0,z0,fy,1.60,colsX,useHood&&(shopSide==="Z-"||z0<-520),gStyle,shopSide==="Z-"||z0<-520);
      if(hasBal&&fl%2===1&&fl<floors){
        const bSpan=Math.min(4.8,(z1-z0)*0.40), bm=(z0+z1)/2;
        if(shopSide==="X+") addBalcony("X+",bm-bSpan/2,bm+bSpan/2,x1,fy-0.16);
        else if(shopSide==="X-") addBalcony("X-",bm-bSpan/2,bm+bSpan/2,x0,fy-0.16);
        else if(shopSide==="Z-") addBalcony("Z-",(x0+x1)/2-2.8,(x0+x1)/2+2.8,z0,fy-0.16);
      }
    }
    // Slender high-rise Mid-Levels residential tower set back behind the street shophouse podium (keeps escalator canyon wide open!)
    if(towerH>0){
      const setback=3.6;
      const tx0=(shopSide==="X-")?Math.min(x1-5.8,x0+setback):x0+1.0;
      const tx1=(shopSide==="X+")?Math.max(x0+5.8,x1-setback):x1-1.0;
      const tz0=z0+2.2, tz1=z1-2.2;
      if(tx1-tx0>=4.8&&tz1-tz0>=6.0){
        buildBlock(tx0,tx1,tz0,tz1,y0+h,towerH,m,roofDark,1.0,true);
        const tFloors=Math.round(towerH/3.2), tStep=far?3:2;
        const tColsX=Math.max(2,Math.min(4,Math.round((tx1-tx0)/3.4)));
        const tColsZ=Math.max(2,Math.min(5,Math.round((tz1-tz0)/3.8)));
        for(let fl=0;fl<tFloors;fl+=tStep){
          const fy=y0+h+1.2+fl*3.2;
          if(fy>y0+h+towerH-2.0) break;
          const gt=(fl%3===0)?"lit":gStyle;
          winRow("X+",tz0+0.8,tz1-0.8,tx1,fy,1.75,tColsZ,false,gt,false);
          winRow("X-",tz0+0.8,tz1-0.8,tx0,fy,1.75,tColsZ,false,gt,false);
          winRow("Z+",tx0+0.8,tx1-0.8,tz1,fy,1.75,tColsX,false,gStyle,false);
          winRow("Z-",tx0+0.8,tx1-0.8,tz0,fy,1.75,tColsX,false,gStyle,false);
        }
      }
    }
  }

  // =========================================================================
  // 8b. SHARED HK_PROPS NATURAL OPEN-BRANCHED TREES (ZERO LOLLIPOP BALLS, ZERO TRIPOD ROOTS!)
  // =========================================================================
  if(window.HK_PROPS){
    const P=window.HK_PROPS;
    const seat=window.mleSeatTreeInPit;
    // 1. Natural irregular-canopy broadleaf street tree (column trunk seed=3) cleanly seated inside LEFT granite soil tree pit at 2021 QRC (29.jpg!)
    bBox(ground,granite,-5.0,gY(108.4)+0.18,108.4,2.20,0.36,2.20);
    bBox(ground,soilDark,-5.0,gY(108.4)+0.35,108.4,1.92,0.06,1.92);
    const treeQrc=P.tree({species:"banyan",height:8.8,spread:6.6,aerialRoots:0,form:"lopsided",density:0.80,seed:3},detail);
    if(seat&&!far) seat(treeQrc,0.74);
    treeQrc.position.set(Lx(-5.0),gY(108.4)+0.16,Lz(108.4));
    ground.add(treeQrc);
    hk.contact(ground,Lx(-5.0),gY(108.4)+0.03,Lz(108.4),3.6,3.6,0.38);

    // 2. Iconic Shelley Street pale sage-green tiled-planter natural broadleaf tree (column trunk seed=27, open irregular canopy! 02/14.jpg)
    const shBot=Math.max(0.0,gY(-144.8)-0.18), shTop=gY(-148.1)+0.78;
    bBox(ground,tealTile,-0.1,(shBot+shTop)*0.5,-146.5,2.0,shTop-shBot,3.2);
    bBox(ground,granite,-0.1,shTop+0.03,-146.5,2.08,0.08,3.28);
    bBox(ground,soilDark,-0.1,shTop+0.04,-146.5,1.76,0.05,2.94);
    const banyanSoho=P.tree({species:"banyan",height:8.4,spread:6.8,aerialRoots:0,form:"spreading",density:0.82,seed:27},detail);
    if(seat&&!far) seat(banyanSoho,0.72);
    banyanSoho.position.set(Lx(-0.1),shTop-0.14,Lz(-146.5));
    ground.add(banyanSoho);
    hk.contact(ground,Lx(-0.1),gY(-146.5)+0.03,Lz(-146.5),2.8,3.8,0.40);

    // 3. Natural open-branched street tree at Cochrane St / Wellington corner inside granite tree pit (column trunk seed=31 — NO lollipop sphere in 43°!)
    bBox(ground,granite,-7.0,gY(44.0)+0.18,44.0,1.95,0.36,1.95);
    bBox(ground,soilDark,-7.0,gY(44.0)+0.35,44.0,1.68,0.06,1.68);
    const treeCochrane=P.tree({species:"banyan",height:7.8,spread:5.8,aerialRoots:0,form:"lopsided",density:0.76,seed:31},detail);
    if(seat&&!far) seat(treeCochrane,0.68);
    treeCochrane.position.set(Lx(-7.0),gY(44.0)+0.16,Lz(44.0));
    ground.add(treeCochrane);
    hk.contact(ground,Lx(-7.0),gY(44.0)+0.03,Lz(44.0),3.2,3.2,0.36);

    // 4. Mature Chinese Banyan on Robinson Road Pocket Rest Terrace (18.jpg!)
    const robTy=gY(-494.0)+(flatMap?0.30:5.65);
    const banyanRob=P.tree({species:"banyan",height:9.6,spread:10.6,aerialRoots:0.45,form:"spreading",density:0.86,seed:19},detail);
    banyanRob.position.set(Lx(22.4),robTy,Lz(-491.2));
    ground.add(banyanRob);
    hk.contact(ground,Lx(22.4),robTy+0.03,Lz(-491.2),6.0,6.0,0.42);

    // 5. Natural broadleaf tree beside Conduit Rd terminus (column trunk seed=9 — NO lollipop sphere in 19-r4!)
    const cTy=gY(-562.2)+(flatMap?0.20:0.06);
    const treeConduit=P.tree({species:"banyan",height:7.4,spread:5.6,aerialRoots:0,form:"lopsided",density:0.78,seed:9},detail);
    if(seat&&!far) seat(treeConduit,0.72);
    treeConduit.position.set(Lx(-37.8),cTy,Lz(-562.2));
    ground.add(treeConduit);
    hk.contact(ground,Lx(-37.8),cTy+0.03,Lz(-562.2),3.4,3.4,0.36);

    // 6. Mid-Levels clipped trees (HK_PROPS.topiary) at Hollywood, Jamia Mosque, Upper path (17.jpg) & Conduit east
    for(const [tx,tz,h,sp,seed] of [
      [ 14.5,-101.0, 6.2, 4.8, 101],
      [-11.5,-358.6, 6.8, 5.2, 203],
      [  2.2,-396.0, 7.2, 5.6, 171],
      [-23.5,-559.2, 6.0, 4.6, 409],
    ]){
      const ty=gY(tz)+(flatMap?0.20:0.06);
      const tr=P.topiary({form:"tree",height:h,spread:sp,fresh:0.16,bed:"none",seed},detail);
      tr.position.set(Lx(tx),ty,Lz(tz));
      ground.add(tr);
      hk.contact(ground,Lx(tx),ty+0.03,Lz(tz),3.8,3.8,0.38);
    }
  }

  // Commit ALL instanced batches
  flushIM(roof,getVaultGeo(far?6:12),polyRoof,batchVaults);
  flushIM(roof,hubDomeGeo,polyRoof,batchDomes);
  flushIM(body,unitCyl,steelSatin,batchCols.central);
  flushIM(body,unitCyl,eavesGreen,batchCols.soho);
  flushIM(body,unitCyl,eavesTan,batchCols.mid);
  flushIM(roof,unitBox,ribChampagne,batchFarRibs);
  flushIM(base,unitCyl,pierTile,batchFarPiers);
  flushIM(base,unitBox,pierConcrete,batchFarCaps);
  flushIM(body,unitBox,winGlass,batchWin);
  flushIM(body,unitBox,towerWinGlow,batchWinLit);
  flushIM(body,unitBox,towerGlass,batchWinTower);
  flushIM(body,unitBox,frameMetal,batchFrame);
  flushIM(body,unitBox,concreteHood,batchHood);
  flushIM(body,unitBox,railBronze,batchBalRail);
  flushIM(body,unitBox,awningGreen,batchAwningG);
  flushIM(body,unitBox,awningRed,batchAwningR);
  flushIM(body,unitBox,tileWalk,batchWalkSteps);

  // =========================================================================
  // 9. CLOSE-DETAIL & 7 BLENDER SCULPTED COMPONENTS (mapExterior & viewer ONLY!)
  // =========================================================================
  if(fine){
    fine.build(viaductSpans,pierCoords,exitStairs,spanByRef);
  }

  // =========================================================================
  // 10. CAMERA VIEWS (Including Calibrated Street-Level Eye=1.6 m Photo-Match Views!)
  // =========================================================================
  const nightGroup=fine?fine.nightGroup:null;
  const views={
    orbit:{
      target:[0,76,0],theta:0.78,phi:0.86,span:540,frameWidth:790,
      mobile:{target:[0,76,0],theta:0.78,phi:0.88,span:610,frameWidth:650},
      note:"中環至半山自動扶梯全段 800 米鳥瞰：自皇后大道中 100QRC 凌空攀升 135 米直達干德道終點"
    },
    qrc2021:{
      target:[Lx(3.0),3.4,Lz(108.0)],theta:0.36,phi:1.69,distance:12.6,fieldOfView:64,
      mobile:{target:[Lx(3.0),3.4,Lz(108.0)],theta:0.36,phi:1.69,distance:13.8,fieldOfView:68},
      note:"皇后大道中 2021 起點天橋與落地深灰鋼樓梯：玻璃護欄天橋、連貫落地鋼梯與磚石支座、灰綠瓷磚柱、交通燈與左側闊葉街樹"
    },
    qrcAtrium:{
      target:[Lx(-0.2),6.95,Lz(101.0)],theta:0.09,phi:1.54,distance:7.6,fieldOfView:74,
      mobile:{target:[Lx(-0.2),6.95,Lz(101.0)],theta:0.09,phi:1.54,distance:8.2,fieldOfView:76},
      note:"100 QRC 起點扇形拱頂大廳：寬闊暖乳白半透明放射扇形拱頂、大面積黃色交叉斜紋安全平台、白磚直欄與 5T 入口"
    },
    cochrane:{
      target:[Lx(-0.5),7.8,Lz(60.0)],theta:-0.158,phi:1.669,distance:32.5,fieldOfView:56,
      mobile:{target:[Lx(-0.5),7.8,Lz(60.0)],theta:-0.158,phi:1.669,distance:34.5,fieldOfView:60},
      note:"閣麟街高架段：100 QRC 暖灰石材柱廊與圓燈挑簷、帶雨漬雙酒紅混凝土箱樑、拉絲不鏽鋼圓柱與灰綠瓷磚柱"
    },
    viaductUnder:{
      target:[Lx(-1.4),9.6,Lz(2.0)],theta:-0.070,phi:1.705,distance:20.2,fieldOfView:60,
      mobile:{target:[Lx(-1.4),9.6,Lz(2.0)],theta:-0.070,phi:1.705,distance:22.0,fieldOfView:64},
      note:"閣麟街高架橋底街景：預製混凝土底板縫與方形嵌入底燈、灰綠垂直瓷磚柱、羽葉熱帶棕櫚花槽、框格磚與內凹商舖"
    },
    deck:{
      target:[Lx(-0.2),13.8,Lz(-12.0)],theta:0.01,phi:1.62,distance:22.0,fieldOfView:56,
      mobile:{target:[Lx(-0.2),13.8,Lz(-12.0)],theta:0.01,phi:1.62,distance:24.0,fieldOfView:60},
      note:"扶梯長廊內部通道：暖乳白磨砂聚碳酸酯弧頂、灰底中央燈樑與暖白光管及閉路電視、點陣 LED 牌與深色直欄棕磚步行梯"
    },
    lyndhurst:{
      target:[Lx(-8.2),14.4,Lz(-37.5)],theta:2.58,phi:1.71,distance:11.4,fieldOfView:62,
      mobile:{target:[Lx(-8.2),14.4,Lz(-37.5)],theta:2.58,phi:1.71,distance:12.6,fieldOfView:66},
      note:"擺花街／荷李活道折角高架橋：倒角方形混凝土橋墩、雙棗紅飾線轉角箱樑、瀝青車道箭頭、16-30 擺花街商廈與港鐵特惠站"
    },
    sohoEntry:{
      target:[Lx(-5.2),38.4,Lz(-146.5)],theta:0.470,phi:1.948,distance:7.6,fieldOfView:62,
      mobile:{target:[Lx(-5.2),38.4,Lz(-146.5)],theta:0.470,phi:1.948,distance:8.4,fieldOfView:66},
      note:"2021 蘇豪些利街 11E 入口正面：淺灰綠折線封簷與圓柱、窄條垂直肋紋淺灰綠瓷磚柱、柱身正面雙語守則牌與深綠密集直欄"
    },
    sohoStreet:{
      target:[Lx(-4.8),39.2,Lz(-152.0)],theta:0.177,phi:1.786,distance:14.6,fieldOfView:62,
      mobile:{target:[Lx(-4.8),39.2,Lz(-152.0)],theta:0.177,phi:1.786,distance:16.0,fieldOfView:66},
      note:"2021 蘇豪些利街行人斜道：淺灰綠垂直肋紋瓷磚矮牆、分段無穿插鍍鋅護欄、金屬井蓋與排水篦、紫色垃圾桶與行道樹"
    },
    soho:{
      target:[Lx(-6.6),64.6,Lz(-218.0)],theta:3.12,phi:1.30,distance:24.5,fieldOfView:58,
      mobile:{target:[Lx(-6.6),64.6,Lz(-218.0)],theta:3.12,phi:1.30,distance:26.5,fieldOfView:62},
      note:"蘇豪區依利近街與些利街：淺灰綠弧頂扶梯分段門廊、對齊路緣斑馬線與黃格地貼、潮人生命堂大銅十字架與 7-Eleven"
    },
    robinson:{
      target:[Lx(-5.0),118.2,Lz(-506.0)],theta:1.24,phi:1.33,distance:21.0,fieldOfView:60,
      mobile:{target:[Lx(-5.0),118.2,Lz(-506.0)],theta:1.24,phi:1.33,distance:22.8,fieldOfView:64},
      note:"羅便臣道彎道與高架天橋：香檳米色弧頂跨橋、簷下小花籃、靠牆行人平台樓梯、花崗岩擋土牆與老榕休憩平台"
    },
    upper:{
      target:[Lx(-35.2),136.6,Lz(-556.8)],theta:2.82,phi:1.56,distance:9.8,fieldOfView:60,
      mobile:{target:[Lx(-35.2),136.6,Lz(-556.8)],theta:2.82,phi:1.56,distance:11.0,fieldOfView:64},
      note:"干德道終點站（23E）：敞開式黃色交叉斜紋入口、米色弧形拱棚與雙圓磚柱、右側白色方窗住宅樓與半山路標"
    },
    roofs:{
      target:[0,64,0],theta:0.86,phi:0.48,span:540,frameWidth:710,
      mobile:{target:[0,64,0],theta:0.86,phi:0.50,span:600,frameWidth:580},
      note:"全線 800 米俯瞰：追蹤乳白弧頂天幕由皇后大道中經閣麟街、荷李活道、些利街與羅便臣道蜿蜒上山"
    },
    night:{
      target:[0,76,0],theta:0.78,phi:0.86,span:540,frameWidth:790,
      mobile:{target:[0,76,0],theta:0.78,phi:0.88,span:610,frameWidth:650},
      exposure:1.15,lightScale:[0.14,0.10,0.18],
      note:"中環半山夜景：800 米連續發光弧頂天幕光帶蜿蜒攀升 135 米山坡，映照中環、蘇豪與半山燈火"
    }
  };

  const root=done(views);
  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.12:1.0;
    tubeGlow.emissiveIntensity=isNight?3.6:0.85;
    soffitGlow.emissiveIntensity=isNight?3.2:1.45;
    for(const sm of shopMats) sm.emissiveIntensity=isNight?2.2:0.52;
    lanternGlow.emissiveIntensity=isNight?3.6:0.85;
    arrowGreen.emissiveIntensity=isNight?3.2:1.10;
    stopRed.emissiveIntensity=isNight?3.0:1.05;
    lampAmber.emissiveIntensity=isNight?3.8:0.65;
    towerWinGlow.emissiveIntensity=isNight?1.85:0.0;
    polyRoof.emissive.setHex(isNight?0x7eb8ee:0xfff3d6);
    polyRoof.emissiveIntensity=isNight?1.45:0.34;
    if(nightGroup) nightGroup.visible=isNight;
  };
  return root;
};
