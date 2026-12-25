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

  // 1. ELEVATION PROFILE: FLAT y=0 ON MAP, 2.6 m CLOSED HILLSIDE RI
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
  // Lower Central podium (z >= -55, 0..11.3 m) grounded cleanly to 
  const slabBot=z=>flatMap?0.0:(z>=-55.0?0.0:Math.max(0.0,gYHill(z)-5.8));
  const deckYMain=z=>{
    if(flatMap) return 5.65;
    if(z>=37.7) return 9.05;
    if(z>=-30.85) return 9.05+(37.7-z)*(5.75/68.55);
    return 14.80;
  };
  const conduitBaseY=flatMap?0.90:135.00;

  // 2. CALIBRATED PBR & PROCEDURAL CANVAS MATERIALS (Verified 2006-
  const satinMetal=(color,roughness,metalness,weight,extra={})=>{
    const m=mat(color,roughness,metalness,extra);
    hk.satin(m,weight);
    return m;
  };
  const repeatTex=(tex,rx,ry)=>{tex.wrapS=T.RepeatWrapping;tex.wrapT=T.RepeatWrapping;tex.repeat.set(rx,ry);return tex;};

  // A. Pale desaturated 2021 sage-green narrow vertical-ribbed glaz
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

  // Close-only high-res weathered/roadside/street/facade maps live 
  const cm=(!far&&window.mleMakeCloseMats)?window.mleMakeCloseMats(T,hk,mat,repeatTex,detail):null;
  const fac=cm?cm.fac:null;

  // C. Warm glowing butter-yellow translucent polycarbonate barrel-va
  const polyVaultTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,0);
    g.addColorStop(0,"#dfd092");g.addColorStop(0.18,"#f7eab0");g.addColorStop(0.5,"#fdf5c8");
    g.addColorStop(0.82,"#f7eab0");g.addColorStop(1,"#dfd092");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=24){
      c.fillStyle="rgba(78,70,52,0.44)";c.fillRect(0,y,w,3);
      c.fillStyle="rgba(255,250,220,0.58)";c.fillRect(0,y+3,w,2);
    }
  }),1,8);

  // D. Stair tile texture (close tier replaces street paving with o
  const stairTileTex=repeatTex(hk.canvas(128,128,(c,w,h)=>{
    c.fillStyle="#8b7666";c.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=32){c.fillStyle="#5c4c40";c.fillRect(x,0,2,h);}
    for(let y=0;y<h;y+=16){c.fillStyle="#6c5a4c";c.fillRect(0,y,w,2);c.fillStyle="#a89482";c.fillRect(0,y+2,w,2);}
    c.fillStyle="#dad4c8";c.fillRect(0,0,w,7);
  }),2,1);

  // E. Varied deeply-recessed HK architectural window styles (casem
  const makeWinTex=(seed,mode)=>{
    return hk.canvas(256,256,(c,w,h)=>{
      const rng=hk.rng(seed), isStrip=(mode==="strip"), warm=(mode==="lit");
      const bg=c.createLinearGradient(0,0,0,h);
      bg.addColorStop(0,warm?"#1c2329":"#0d161e");bg.addColorStop(0.45,warm?"#344248":"#1c2c38");bg.addColorStop(1,"#111b22");
      c.fillStyle=bg;c.fillRect(0,0,w,h);
      const panes=isStrip?5:3;
      for(let p=0;p<panes;p++){
        const px=12+p*((w-24)/panes), pw=(w-24)/panes-6, r=rng();
        if(r<0.42){
          // Drawn venetian blinds / curtains at varied heights
          const bh=h*(0.20+rng()*0.52);
          c.fillStyle=warm?"rgba(242,216,166,0.38)":"rgba(198,210,218,0.28)";
          c.fillRect(px+2,20,pw-4,bh);
          c.fillStyle="rgba(40,46,52,0.22)";
          for(let by=24;by<20+bh;by+=8) c.fillRect(px+2,by,pw-4,2);
        }else if(r<0.74){
          // Warm interior fluorescent ceiling tube & room glow
          c.fillStyle=warm?"rgba(255,222,150,0.44)":"rgba(246,232,196,0.28)";
          c.fillRect(px+4,26,pw-8,14);
          c.fillStyle=warm?"rgba(220,176,112,0.20)":"rgba(140,165,180,0.14)";
          c.fillRect(px+2,44,pw-4,h*0.42);
        }else{
          // Dark tilted-open casement vent shadow
          c.fillStyle="rgba(4,8,12,0.68)";
          c.fillRect(px+2,h*0.36,pw-4,h*0.50);
        }
      }
      // Deep recessed reveal AO shadow (top + sides) so windows loo
      const topAO=c.createLinearGradient(0,0,0,46);
      topAO.addColorStop(0,"rgba(4,6,10,0.82)");topAO.addColorStop(1,"rgba(4,6,10,0)");
      c.fillStyle=topAO;c.fillRect(0,0,w,46);
      const leftAO=c.createLinearGradient(0,0,28,0);
      leftAO.addColorStop(0,"rgba(4,6,10,0.62)");leftAO.addColorStop(1,"rgba(4,6,10,0)");
      c.fillStyle=leftAO;c.fillRect(0,0,28,h);
      // Outer dark bronze/aluminum frame & uneven HK mullions + bur
      c.strokeStyle=isStrip?"#626c74":"#444b52";c.lineWidth=14;c.strokeRect(7,7,w-14,h-14);
      c.fillStyle=isStrip?"#78828a":"#545c64";
      for(let p=1;p<panes;p++){const mx=12+p*((w-24)/panes);c.fillRect(mx-4,0,8,h);}
      c.fillRect(0,isStrip?h*0.26:h*0.32,w,8);
      if(!isStrip){
        c.fillStyle="rgba(34,38,42,0.45)";
        for(let y=h*0.48;y<h-16;y+=22) c.fillRect(14,y,w-28,3); // subtle iron grille bars
      }
    });
  };
  const winPaneTex=makeWinTex(101,"win");
  const winStripTex=makeWinTex(317,"strip");
  const winPaneTexAlt=makeWinTex(209,"lit");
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

  // Escalator structural materials (2025 pale pinkish-grey concrete
  const girderGrey=mat(cm?0xffffff:0xdad0cc,.84,.04,cm?{map:cm.weatheredGirderTex}:{});
  const girderWarm=mat(0xe4d7c2,.82,.04,cm?{map:cm.weatheredGirderTex}:{});
  const burgundy=satinMetal(0x9b2c3a,.40,.24,.24);
  const taupeStripe=satinMetal(0x6e5d4b,.38,.32,.32);
  const soffitGrey=mat(0xd2c9c5,.86,.02,cm?{map:cm.soffitPanelTex}:{});
  const whiteTile=mat(0xebe9e3,.50,.06);
  const pierTile=mat(0xffffff,.54,.08,{map:ribTileTex});
  const pierConcrete=mat(0xd8cbc7,.84,.04,cm?{map:cm.weatheredGirderTex}:{});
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
  if(cm&&cm.applySteel) cm.applySteel(steelSatin);
  const galvSteel=satinMetal(0xa4abb0,.46,.52,.34);
  const railBronze=satinMetal(0x3e4244,.34,.48,.40);
  const rubberBlack=mat(0x1b1e22,.82,.04);
  const deckSteel=satinMetal(0x848c94,.30,.68,.58,{map:deckGrooveTex});
  const tileWalk=mat(0x9a8878,.82,.02,{map:stairTileTex});
  const tileTerra=mat(0x8c5f50,.82,.02);
  const yellowSafety=mat(0xe8bc26,.70,.04);
  const polyRoof=mat(0xfaf0bc,.48,.03,{map:polyVaultTex,transparent:true,opacity:far?0.94:0.88,emissive:0xffe074,emissiveIntensity:0.56,side:T.DoubleSide});
  hk.glass("mlePolyRoof",polyRoof,0.08,16,1.0);

  // Streets, contour base & retaining walls (close tier uses offici
  const asphalt=cm?cm.asphaltX:mat(0x494d52,.92,.02);
  const asphaltZ=cm?cm.asphaltZ:asphalt;
  const concreteRd=cm?mat(0xffffff,.90,.01,{map:cm.conSlopeTex}):mat(0x7c7972,.90,.01);
  const brickPave=cm?cm.bricksGrey:mat(0xbeb6a8,.86,.02);
  const boxPave=cm?mat(0xd8d6d0,.88,.02,{map:cm.underBoxPaveTex}):mat(0x888680,.88,.02);
  const redSidewalk=cm?cm.bricksRed:mat(0x9c5a4f,.86,.01);
  const granite=cm?cm.pavingGranite:mat(0x94989c,.84,.02);
  const kerbGranite=cm?cm.graniteStone:granite;
  const retainStone=mat(0x7c7d78,.88,.02);
  const kerbDark=mat(0x787c7e,.88,.02);
  const soilDark=mat(0x3a2f26,.96,.01);
  const leafDark=mat(0x2f5e34,.82,.02);
  const leafLight=mat(0x4b7f42,.80,.02);

  // Architectural facades (close tier uses world-space rainwater-st
  const plasterGrey=fac?fac.grey:mat(0xbcb9b2,.86,.02);
  const plasterGrimy=fac?fac.grimyGrey:plasterGrey;
  const plasterCream=fac?fac.cream:mat(0xd8d1c3,.86,.02);
  const plasterOchre=fac?fac.ochre:plasterCream;
  const qrcGranite=mat(0xbab8b0,.48,.10);                         // Warm-grey polished 100 QRC arcade granite (04/06.jpg!)
  const qrcTowerMat=satinMetal(0x9299a0,.42,.34,.32);              // 100 QRC silver-grey anodized aluminum & stone tower
  const sohoStoneMat=mat(0x88847c,.78,.04);                        // Soho Square weathered slate-taupe stone tower
  const concreteHood=mat(0xb8b3a8,.88,.02);
  const plasterSage=mat(0x6e9d68,.78,.03);
  const plasterMint=fac?fac.mint:mat(0xadc0b9,.84,.02);
  const plasterBlue=fac?fac.blue:mat(0x748fa8,.82,.03);
  const plasterLav=fac?fac.lav:mat(0xb6aebc,.84,.02);
  const plasterMoss=fac?fac.mossGreen:plasterMint;
  const plasterPink=fac?fac.churchPink:mat(0xd49c90,.82,.03);      // Swatow Christian Church rose-pink weathered mosaic tile
  const plasterPeach=fac?fac.coral:mat(0xd8b498,.84,.02);
  const plasterTerra=fac?fac.terra:mat(0xb06c58,.84,.03);          // SoHo terracotta bistro & Hollywood Rd red-brick podium
  const mosqueGreen=mat(0x7fb59d,.76,.04);
  const bronzeCross=satinMetal(0x523620,.38,.52,.40);
  const purpleFin=mat(0x664978,.72,.04);
  const limeGreen=mat(0x5eb348,.66,.05);
  const graniteBeige=fac?fac.jadeGranite:mat(0xbcb09e,.76,.04);
  const mosaicWhite=fac?fac.mosaicWhite:plasterCream;
  const tongWhite=fac?fac.whiteTile:mat(0xeeeae3,.62,.05);
  const darkMetal=satinMetal(0x444a52,.32,.48,.42);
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
  const roofLight=mat(0x8c9094,.90,.02);
  const acWhite=satinMetal(0xd4d8dc,.52,.22,.24);
  const innerDark=mat(0x1c2026,.94,.02);

  // Reflective glass (ALL 3 tiers including map!)
  const balGlass=mat(0x7ca2a6,.14,.16,{transparent:!far,opacity:0.42});
  hk.glass("mleBalGlass",balGlass,.56,18,1.5);
  const towerGlass=mat(0x2c4356,.22,.20,{map:towerPaneTex});
  hk.glass("mleTowerGlass",towerGlass,.54,68,2.0);
  const mapBaseMat=mat(0x28323c,.95,.01);
  const ctxPaleA=mat(0xdfdacf,.90,.02);
  const ctxPaleB=mat(0xd5d0c5,.90,.02);
  const ctxPaleC=mat(0xe5e1d8,.90,.02);
  const winStripGlass=mat(0x2a3c48,.22,.18,{map:winStripTex});
  hk.glass("mleWinStripGlass",winStripGlass,.34,40,1.8);
  const winGlass=mat(0x2e404e,.24,.18,{map:winPaneTex});
  hk.glass("mleWinGlass",winGlass,.36,36,1.8);
  const towerWinGlow=mat(0x364958,.24,.18,{map:winPaneTexAlt,emissive:0xffc468,emissiveIntensity:0.0});
  hk.glass("mleWinLitGlass",towerWinGlow,.38,48,1.8);
  const shopGlass=glass("mleShopGlass",0x5c7280,.28,12,1.5);
  if(!far){shopGlass.transparent=true;shopGlass.opacity=0.26;}
  const lushGlass=mat(0x0a0d11,.28,.15,{transparent:!far,opacity:0.85,envMapIntensity:0.16});
  hk.glass("mleLushGlass",lushGlass,.045,14,1.8);
  const liftGlass=glass("mleLiftGlass",0x588ba6,.52,14,1.8);
  if(!far){liftGlass.transparent=true;liftGlass.opacity=0.52;}

  // Emissive lighting
  const tubeGlow=mat(0xfffaf0,.18,0,{emissive:0xfff0cc,emissiveIntensity:1.10});
  const soffitGlow=mat(0xfff6e0,.18,0,{emissive:0xffdf90,emissiveIntensity:1.45});
  const lanternGlow=mat(0xffd270,.22,0,{emissive:0xff9c24,emissiveIntensity:0.85});
  const arrowGreen=mat(0x46ff88,.18,0,{emissive:0x18e860,emissiveIntensity:1.10});
  const stopRed=mat(0xff3838,.18,0,{emissive:0xf02020,emissiveIntensity:1.05});
  const lampAmber=mat(0xffebb8,.20,0,{emissive:0xffb848,emissiveIntensity:0.65});

  // Metric surface textures & architectural weathering (skip shader
  hk.masonry(pierWarm,0.22,0.22,1);
  hk.masonry(whiteTile,0.22,0.22,1);
  hk.masonry(tileTerra,0.30,0.30,1);
  if(!cm){
    hk.weathered(asphalt,1.2,2.4);
    hk.weathered(concreteRd,1.2,2.2);
    hk.masonry(brickPave,0.45,0.25,1);
    hk.masonry(boxPave,0.65,0.65,1);
    hk.masonry(granite,0.85,0.55,1);
    hk.masonry(redSidewalk,0.32,0.22,1);
    hk.masonry(graniteBeige,1.1,0.55,1);
    hk.masonry(plasterGrey,2.4,1.2,1);
    hk.masonry(plasterCream,2.4,1.2,1);
    hk.masonry(plasterBlue,2.2,1.1,1);
    hk.masonry(plasterPink,0.45,0.22,1);
    hk.masonry(plasterTerra,0.42,0.22,1);
    hk.weathered(plasterPeach,2.0,2.8);
    hk.weathered(plasterLav,2.0,2.8);
    hk.weathered(plasterMint,2.0,2.8);
  }
  hk.masonry(qrcGranite,1.4,0.85,1);
  hk.masonry(sohoStoneMat,1.6,0.9,1);
  hk.masonry(retainStone,1.4,0.75,1);
  hk.masonry(kerbDark,1.6,0.75,1);
  hk.masonry(voronoiWhite,0.42,0.42,1);
  hk.weathered(pierBase,0.7,1.4);
  hk.weathered(uraGround,0.6,2.4);
  hk.weathered(roofDark,0.8,2.5);
  hk.weathered(roofLight,0.8,2.5);
  hk.weathered(concreteHood,0.8,1.8);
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
  hk.weathered(mapBaseMat,1.0,2.4);
  hk.weathered(ctxPaleA,1.8,2.6);
  hk.weathered(ctxPaleB,1.8,2.6);
  hk.weathered(ctxPaleC,1.8,2.6);

  const fine=far?null:window.mleDetails(kit,{
    flatMap,OX,OZ,Lx,Lz,gY,gYHill,deckYMain,conduitBaseY,girderGrey,girderWarm,burgundy,taupeStripe,
    soffitGrey,whiteTile,pierTile,pierConcrete,pierWarm,pierBase,tealTile,troughTaupe,canopyEaves,eavesGreen,
    railGreen,railPicketMat,eavesTan,ribChampagne,spineGrey,steelSatin,galvSteel,railBronze,rubberBlack,deckSteel,
    tileWalk,tileTerra,yellowSafety,polyRoof,asphalt,asphaltZ,concreteRd,brickPave,boxPave,redSidewalk,granite,kerbGranite,qrcGranite,
    retainStone,kerbDark,soilDark,leafDark,leafLight,plasterGrey,plasterGrimy,plasterCream,plasterOchre,concreteHood,plasterSage,plasterMint,
    plasterBlue,plasterLav,plasterMoss,plasterPink,plasterPeach,plasterTerra,mosqueGreen,bronzeCross,purpleFin,limeGreen,
    graniteBeige,mosaicWhite,tongWhite,darkMetal,frameMetal,voronoiWhite,voronoiLouver,woodSign,woodWarm,awningRed,awningGreen,blue1F,
    hoardingGrey,roofDark,roofLight,acWhite,innerDark,balGlass,towerGlass,winGlass,shopGlass,liftGlass,tubeGlow,
    soffitGlow,shopGlow,coolShopGlow,lanternGlow,arrowGreen,stopRed,lampAmber,towerWinGlow,fac
  });

  // 3. INSTANCED BATCHING & GEOMETRY HELPERS
  const dummy=new T.Object3D();
  const unitBox=new T.BoxGeometry(1,1,1);
  const unitCyl=new T.CylinderGeometry(1,1,1,far?6:10);
  const batchCols={central:[],soho:[],mid:[]};
  const batchFarRibs=[], batchFarPiers=[], batchFarCaps=[];
  const batchWin=[], batchWinStrip=[], batchWinLit=[], batchWinTower=[], batchVaults=[], batchDomes=[];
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
      // Top surface: +Y upward normal so groundAt() & lighting hit 
      if(useBot) bFace(grp,m,[x0,ya,za],[x1,ya,za],[x1,yb,zb],[x0,yb,zb]);
      else bFace(grp,m,[x0,ya,za],[x0,yb,zb],[x1,yb,zb],[x1,ya,za]);
    }
  }
  // Metric UV-mapped sloped road/pavement strip (so patterned Cochr
  function uvSlopedQuad(grp,m,x0,x1,z0,z1,dy=0,tileU=4.0,tileV=4.0){
    const cuts=flatMap?[z0,z1]:[z0,...Z_BREAKS.filter(b=>b>z0+0.01&&b<z1-0.01),z1];
    const pos=[], uvs=[], idx=[];
    for(let i=0;i<cuts.length-1;i++){
      const za=cuts[i],zb=cuts[i+1],ya=(flatMap?0:gY(za))+dy,yb=(flatMap?0:gY(zb))+dy;
      const base=i*4;
      // Winding: [x0,za] -> [x0,zb] -> [x1,zb] -> [x1,za] yields tr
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
  // Clean 2.6 m sculpted granite terrace rim (NEVER drops 135 m str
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
  // Vertical metric UV-mapped sloped wall / railing ribbon (ensures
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

  // 4. CORRIDOR PAVING & GROUNDED CENTRAL PODIUM + 5.8 m CLOSED HIL
  const TERRAIN_ZONES=flatMap?[
    [-25.0, 21.8,  53.5, 113.0],  // 100QRC & Stanley St (tight map footprint clear of cm!)
    [-24.8, 21.0, -27.0,  53.5],  // Wellington St & Cochrane St core
    [-36.0, 26.2, -55.0, -27.0],  // Lyndhurst Terrace bend
    [-36.2, 18.2, -86.0, -55.0],  // Upper Cochrane & Hollywood Rd (+10m clear of Tai Kwun!)
    [-25.5, 20.0,-106.0, -86.0],  // Hollywood Rd / Shelley St transition
    [-24.0, 17.5,-276.0,-106.0],  // SoHo Shelley St (tight corridor hug)
    [-24.0, 17.5,-412.0,-276.0],  // Upper Shelley St
    [-24.0, 32.0,-494.0,-412.0],  // Mosque Junction & Peel St
    [-37.5, 26.0,-564.0,-494.0],  // Robinson Rd & Conduit Rd Terminus
  ]:[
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
    // On flatMap, blend outer base cleanly into dark basemap (ZERO bright cut-slab halo!)
    const zMat=flatMap?mapBaseMat:((z1<=-275.0)?retainStone:granite);
    slopedQuad(ground,zMat,x0,x1,z0,z1,0.0,false);
    if(!flatMap){
      slopedQuad(ground,zMat,x0,x1,z0,z1,0.0,true);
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
  // Sculpted ashlar granite retaining terrace wall at z = -55 + gro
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
    // Grounded granite apron directly under the z=-55 retaining wal
    bBox(ground,granite,-9.0,0.06,-60.5,56.0,0.12,11.0);
    hk.contact(ground,Lx(-9.0),0.13,Lz(-55.6),56.0,1.4,0.45);
    // Standalone viewer-only Queen's Road Central foreground road &
    uvSlopedQuad(ground,asphalt,-25.5,22.0,113.2,118.2,0.03,4.2,4.2);
    slopedQuad(ground,granite,-25.5,22.0,118.2,122.2,0.14);
    // Right-edge granite parapet closing Conduit Rd terminus edge i
    bBox(ground,retainStone,-38.0,gY(-562.2)+0.60,-562.2,0.45,1.20,4.0);
    bBox(ground,granite,-38.0,gY(-562.2)+1.24,-562.2,0.56,0.14,4.1);
  }

  // --- Zone-Authentic Worn HK Asphalt Carriageways, Interlocking B
  // Cross streets cleanly interrupt longitudinal sidewalks & slopes
  uvSlopedQuad(ground,asphalt,-25.5,22.0,107.8,112.4,0.04,4.2,4.2); // Full QRC asphalt carriageway (29.jpg!)
  slopedQuad(ground,brickPave,-25.5,22.0,112.4,113.2,0.14);         // Opposite QRC brick sidewalk
  uvSlopedQuad(ground,asphalt,-25.5,22.0,72.0,79.0,0.06,4.0,4.0);   // Stanley St dark worn asphalt (33_cochrane_2025_02.jpg!)
  bBox(ground,kerbGranite,-14.0,gY(72.0)+0.10,71.9,16.0,0.16,0.24);
  bBox(ground,kerbGranite, 13.0,gY(72.0)+0.10,71.9,14.0,0.16,0.24);
  uvSlopedQuad(ground,asphalt,-25.5,26.5,39.2,46.8,0.06,4.0,4.0);   // Wellington St
  slopedQuad(ground,brickPave,-25.5,26.5,37.4,39.2,0.14);
  slopedQuad(ground,brickPave,-25.5,26.5,46.8,48.4,0.14);
  uvSlopedQuad(ground,asphaltZ,2.1,7.8,79.0,107.8,0.05,3.8,4.0);    // Worn Cochrane St Z-direction asphalt (north of Stanley)
  uvSlopedQuad(ground,asphaltZ,2.1,7.8,46.8,72.0,0.05,3.8,4.0);     // Worn Cochrane St Z-direction asphalt (Stanley to Wellington)
  uvSlopedQuad(ground,asphaltZ,2.1,7.8,-29.0,39.2,0.05,3.8,4.0);
  // Crisp raised granite sidewalk kerbs along Cochrane St east & we
  spanBox(ground,kerbGranite,2.05,gY(107.8)+0.09,107.8,2.05,gY(79.0)+0.09,79.0,0.24,0.16);
  spanBox(ground,kerbGranite,2.05,gY(72.0)+0.09,72.0,2.05,gY(48.4)+0.09,48.4,0.24,0.16);
  spanBox(ground,kerbGranite,2.05,gY(37.4)+0.09,37.4,2.05,gY(-26.0)+0.09,-26.0,0.24,0.16);
  spanBox(ground,kerbGranite,7.85,gY(107.8)+0.09,107.8,7.85,gY(79.0)+0.09,79.0,0.24,0.16);
  spanBox(ground,kerbGranite,7.85,gY(72.0)+0.09,72.0,7.85,gY(48.4)+0.09,48.4,0.24,0.16);
  // Interlocking worn brick Cochrane St pedestrian walkway (broken 
  uvSlopedQuad(ground,brickPave,-8.4,2.0,79.0,107.8,0.13,5.2,3.8);
  uvSlopedQuad(ground,brickPave,-8.4,2.0,48.4,72.0,0.13,5.2,3.8);
  uvSlopedQuad(ground,boxPave,-8.4,2.0,-26.0,37.4,0.13,3.2,3.2);
  uvSlopedQuad(ground,asphalt,4.5,26.5,-32.5,-26.8,0.06,4.0,4.0);   // Gage St
  // Lyndhurst Terrace weathered dark asphalt carriageway + foregrou
  lQuad([[-37.0,-25.0],[-37.0,-31.6],[26.5,-43.2],[26.5,-36.2]],0.06,asphalt);
  uvSlopedQuad(ground,asphalt,-16.0,12.0,-49.2,-37.5,0.065,3.8,3.8);
  lQuad([[-37.0,-23.0],[-37.0,-25.0],[26.5,-36.2],[26.5,-34.2]],0.16,redSidewalk);
  lQuad([[-37.0,-31.6],[-37.0,-33.8],[26.5,-45.4],[26.5,-43.2]],0.16,redSidewalk);
  lQuad([[-16.5,-44.5],[-36.8,-81.5],[-29.2,-85.0],[-7.8,-44.5]],0.06,boxPave);
  lQuad([[-37.0,-78.8],[-37.0,-85.8],[21.0,-105.0],[21.0,-97.0]],0.06,asphalt); // Hollywood Road
  // SoHo Shelley Street dark broom-swept weathered concrete pedestr
  uvSlopedQuad(ground,concreteRd,-10.5,2.5,-161.5,-104.0,0.07,3.4,3.4);
  uvSlopedQuad(ground,concreteRd,-10.5,2.5,-226.5,-168.0,0.07,3.4,3.4);
  uvSlopedQuad(ground,concreteRd,-10.5,2.5,-261.0,-234.0,0.07,3.4,3.4);
  uvSlopedQuad(ground,boxPave,-10.5,2.5,-406.5,-275.0,0.07,3.2,3.2);
  uvSlopedQuad(ground,asphalt,-26.5,21.0,-168.0,-161.5,0.06,4.0,4.0); // Staunton St
  uvSlopedQuad(ground,asphalt,-26.5,21.0,-234.0,-226.5,0.06,4.0,4.0); // Elgin St pure worn asphalt (39/40/43!)
  slopedQuad(ground,brickPave,-26.5,21.0,-226.5,-224.8,0.14);
  slopedQuad(ground,brickPave,-26.5,21.0,-236.0,-234.0,0.14);
  bBox(ground,kerbGranite,-6.0,gY(-226.5)+0.10,-226.4,18.0,0.16,0.26);
  bBox(ground,kerbGranite,-6.0,gY(-234.0)+0.10,-234.1,18.0,0.16,0.26);
  uvSlopedQuad(ground,asphalt,-26.5,21.0,-275.0,-261.0,0.07,4.0,4.0); // Caine Rd pure continuous worn asphalt (32_caine_shelley.jpg!)
  slopedQuad(ground,brickPave,-26.5,21.0,-261.0,-258.5,0.15);         // Caine Rd north brick sidewalk (32!)
  slopedQuad(ground,brickPave,-26.5,21.0,-277.8,-275.0,0.15);         // Caine Rd south brick sidewalk (32!)
  bBox(ground,kerbGranite,-3.0,gY(-261.0)+0.10,-261.0,46.0,0.16,0.26);
  bBox(ground,kerbGranite,-3.0,gY(-275.0)+0.10,-275.0,46.0,0.16,0.26);
  uvSlopedQuad(ground,concreteRd,-4.0,21.0,-347.5,-342.0,0.06,3.4,3.4);// Rednaxela Terrace
  uvSlopedQuad(ground,asphalt,-26.5,21.0,-413.5,-406.5,0.05,4.0,4.0); // Mosque St
  uvSlopedQuad(ground,asphalt,-25.5,38.0,-450.0,-441.0,0.05,4.0,4.0); // Mosque Junction / Peel St
  // Gently curved Robinson Road arterial carriageway + raised grani
  lQuad([[-38.2,-495.5],[-38.2,-504.4],[-6.0,-505.8],[-6.0,-496.5]],0.05,asphalt);
  lQuad([[-6.0,-496.5],[-6.0,-505.8],[30.0,-504.0],[30.0,-494.2]],0.05,asphalt);
  // Raised north & south granite sidewalks along Robinson Rd (exitS
  slopedQuad(ground,granite,-38.2,30.0,-507.6,-504.6,0.18);
  slopedQuad(ground,granite,-38.2,30.0,-496.2,-493.8,0.16);
  uvSlopedQuad(ground,asphalt,-38.2,30.0,-564.0,-559.5,0.05,4.0,4.0); // Conduit Rd carriageway (19.jpg!)
  slopedQuad(ground,granite,-38.2,30.0,-564.0,-563.1,0.14);           // Opposite Conduit Rd kerb
  lQuad([[-22.0,-506.0],[-37.8,-558.5],[-30.2,-558.5],[-14.0,-506.0]],0.08,boxPave);

  // Robinson Road granite retaining wall & pocket rest terrace (vie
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

  // 5. FULL 800 m CONTINUOUS ESCALATOR, TRAVELATOR, VIADUCT & CANOP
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
      // Align Elgin St & Staunton St zebra stripes cleanly within c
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
      // Lower weathered concrete box girder (UV-mapped sides for ra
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
      // 2021 SoHo / Mid-Levels grounded NARROW VERTICAL-RIBBED cera
      const troughMat=isMid?girderWarm:troughTaupe;
      const g0=Math.max(0.0,gY(z0)-0.06), g1=Math.max(0.0,gY(z1)-0.06);
      const t0=y0+1.02, t1=y1+1.02;
      for(const side of [-1,1]){
        const ox=side*rx*halfW, oz=side*rz*halfW;
        // True metric vertical UV wall from ground up to coping til
        if(side>0) uvWallQuad(body,troughMat,x0+ox,g0,t0,z0+oz,x1+ox,g1,t1,z1+oz,1.5,1.5);
        else uvWallQuad(body,troughMat,x1+ox,g1,t1,z1+oz,x0+ox,g0,t0,z0+oz,1.5,1.5);
        const cx=side*rx*(halfW-0.10),cz=side*rz*(halfW-0.10);
        if(side>0) uvWallQuad(body,troughMat,x1+cx,g1,t1,z1+cz,x0+cx,g0,t0,z0+cz,1.5,1.5);
        else uvWallQuad(body,troughMat,x0+cx,g0,t0,z0+cz,x1+cx,g1,t1,z1+cz,1.5,1.5);
        spanBox(body,whiteTile,x0+cx,y0+1.04,z0+cz,x1+cx,y1+1.04,z1+cz,0.26,0.08);
      }
      // Leave open street-level entry mouths (11E, 12E, 14E) comple
      if(ref!=="11E"&&ref!=="12E"&&ref!=="14E"){
        bFace(body,troughMat,[x0-rx*halfW,g0,z0-rz*halfW],[x0+rx*halfW,g0,z0+rz*halfW],[x0+rx*halfW,y0+0.15,z0+rz*halfW],[x0-rx*halfW,y0+0.15,z0-rz*halfW]);
      }
      bFace(body,troughMat,[x1+rx*halfW,g1,z1+rz*halfW],[x1-rx*halfW,g1,z1-rz*halfW],[x1-rx*halfW,y1+0.15,z1-rz*halfW],[x1+rx*halfW,y1+0.15,z1+rz*halfW]);
    }

    // Longitudinal eaves fascia + balustrades (clear tempered glass
    const eOff=halfW-0.08;
    for(const side of [-1,1]){
      const ex=side*rx*eOff,ez=side*rz*eOff;
      spanBox(body,eaveMat,x0+ex,y0+2.54,z0+ez,x1+ex,y1+2.54,z1+ez,0.18,0.36);
      if(isViaduct){
        const gx=side*rx*(halfW-0.16),gz=side*rz*(halfW-0.16);
        spanBox(body,steelSatin,x0+gx,y0+1.12,z0+gz,x1+gx,y1+1.12,z1+gz,0.07,0.06);
        // Right parallel pedestrian staircase side (side === +1 on 
        if(isCentral&&kind!=="bridge"&&side===1){
          uvWallQuad(body,railPicketMat,x0+gx,y0+0.16,y0+1.08,z0+gz,x1+gx,y1+0.16,y1+1.08,z1+gz,1.2,0.92);
        }else if(isCentral){
          spanBox(body,balGlass,x0+gx,y0+0.64,z0+gz,x1+gx,y1+0.64,z1+gz,0.035,0.82);
          spanBox(body,railBronze,x0+gx,y0+0.62,z0+gz,x1+gx,y1+0.62,z1+gz,0.05,0.07);
        }else{
          uvWallQuad(body,railPicketMat,x0+gx,y0+0.18,y0+1.08,z0+gz,x1+gx,y1+0.18,y1+1.08,z1+gz,1.2,0.90);
        }
      }else if(isSoho){
        // 2021 SoHo dense dark-green vertical-picket iron railings 
        const gx=side*rx*(halfW-0.12),gz=side*rz*(halfW-0.12);
        spanBox(body,railGreen,x0+gx,y0+1.52,z0+gz,x1+gx,y1+1.52,z1+gz,0.05,0.05);
        uvWallQuad(body,railPicketMat,x0+gx,y0+1.06,y0+1.52,z0+gz,x1+gx,y1+1.06,y1+1.52,z1+gz,1.15,0.46);
      }
    }

    // Deck surface: bridge walkway vs dual-lane viaduct (escalator 
    if(kind==="bridge"){
      spanBox(body,tileWalk,x0,y0+0.02,z0,x1,y1+0.02,z1,halfW*2-0.42,0.04);
      for(const side of [-1,1]){
        spanBox(body,tileTerra,x0+side*rx*(halfW-0.41),y0+0.03,z0+side*rz*(halfW-0.41),x1+side*rx*(halfW-0.41),y1+0.03,z1+side*rz*(halfW-0.41),0.32,0.04);
      }
    }else if(isViaduct){
      spanBox(body,tileWalk,x0+rx*0.95,y0+0.03,z0+rz*0.95,x1+rx*0.95,y1+0.03,z1+rz*0.95,1.76,0.06);
      spanBox(body,tileTerra,x0+rx*1.68,y0+0.045,z0+rz*1.68,x1+rx*1.68,y1+0.045,z1+rz*1.68,0.28,0.05);
      // Parallel continuous stepped pedestrian staircase treads bes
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

    // Warm milky-white frosted polycarbonate vault + central grey l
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

    // 2021 SoHo stout cylindrical vertical-ribbed pale sage-green c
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

  // Smooth corner hub domes + 100 QRC WIDE WARM MILKY-WHITE RADIAL 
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
    // Clean corner hub dome ONLY — NO circular hoop ring cutting in
    pushMat(batchDomes,hx,hy+2.65,hz,0,0,0,sc,0.28*sc,sc);
  }
  flushIM(roof,openRingGeo,ribChampagne,batchRingsCentral);

  if(far){
    const cx=-35.2,cy=conduitBaseY,cz=-558.3;
    bBox(body,pierWarm,cx-1.15,cy+1.35,cz,0.48,2.70,0.48);
    bBox(body,pierWarm,cx+1.15,cy+1.35,cz,0.48,2.70,0.48);
    bBox(roof,eavesTan,cx,cy+2.85,cz,2.80,0.46,1.25);
  }

  // 6. SLENDER VIADUCT PIERS (Consistent Cochrane pale sage-green t
  // [xOld, pyTopHill, zOld, yaw, style, pyTopFlat]  style: "tiled" 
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
    [ -7.3,  74.90-0.86,-275.8, 0.06, "concrete", 5.65-0.86], // Caine Rd south-sidewalk concrete T-pier (off asphalt!)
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
      // Clean chamfered square weathered concrete road T-pier (11.j
      const shH=Math.max(0.8,pyTop-yColBot-0.55);
      const pg=new T.Group();pg.position.set(Lx(px),0,Lz(pz));pg.rotation.y=yaw;base.add(pg);
      box(pg,pierConcrete,0,yColBot+shH/2,0,0.88,shH,0.88);
      box(pg,pierBase,0,yColBot+0.32,0,0.96,0.64,0.96);
      box(pg,pierConcrete,0,pyTop-0.28,0,1.98,0.56,0.94);
    }else{
      // Smooth round weathered concrete plinth (NO crude white hexa
      bCyl(base,pierBase,px,yColBot,pz,px,pedTop,pz,0.44,far?8:20);
      if(far){
        const shH=Math.max(0.6,pyTop-yg-0.80);
        pushMat(batchFarPiers,px,yg+0.80+shH/2,pz,0,yaw,0,0.41,shH,0.41);
        pushMat(batchFarCaps,px,pyTop-0.30,pz,0,yaw,0,1.56,0.56,0.96);
      }
    }
    hk.contact(ground,Lx(px),yg+0.03,Lz(pz),2.0,2.0,0.48);
  }

  // 7. 2021 QRC DOGLEG STEEL LANDING STAIRCASE, COVERED EXIT STAIRS
  function buildExitStair(x0,y0,z0,x1,y1,z1,zone,nStepsFar=6,nStepsClose=16,steel2021=false){
    const gm=steel2021?canopyEaves:(zone==="mid"?girderWarm:girderGrey);
    const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz),rx=-dz/len,rz=dx/len;
    const ys1=steel2021?-0.02:Math.max(0.24,y1-0.28);
    spanBox(body,steel2021?whiteTile:gm,x0,y0-0.38,z0,x1,ys1,z1,2.20,0.48);
    if(flatMap) bBox(body,gm,x1,0.12,z1,2.24,0.24,1.20);
    for(const side of [-1,1]){
      const ox=side*rx*1.04,oz=side*rz*1.04;
      spanBox(body,steelSatin,x0+ox,y0+1.02,z0+oz,x1+ox,y1+1.06,z1+oz,0.07,0.07);
      if(steel2021){
        // 2021 QRC clear tempered glass stair balustrade + bold dar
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
        // 2021 QRC steel staircase spans cleanly open above street 
        const postBot=steel2021?(cy-0.18):Math.max(0.0,gY(pz));
        bCyl(body,steel2021?canopyEaves:steelSatin,px,postBot,pz,px,cy+2.44,pz,steel2021?0.068:0.06,far?6:10);
      }
    }
    const ns=far?nStepsFar:nStepsClose;
    const alongX=Math.abs(dx)>Math.abs(dz), stepRun=Math.min(0.62,Math.max(0.38,(len/ns)*0.96));
    const tw=alongX?stepRun:1.94, td=alongX?1.94:stepRun;
    for(let i=0;i<ns;i++){
      const t=(i+0.5)/ns;
      bBox(body,tileWalk,x0+dx*t,y0+(y1-y0)*t+0.12,z0+dz*t,tw,0.14,td);
    }
    hk.contact(ground,Lx(x1),gY(z1)+0.03,Lz(z1),2.8,2.6,0.45);
  }
  const yQrcDeck=spanByRef["QRC"][4], yWellDeck=spanByRef["Well"][4], yLyndDeck=spanByRef["6T"][4];
  const yCaineDeck=spanByRef["15E"][4], yRobDeck=spanByRef["RobS"][4];
  // exitStairs[0] descends continuously ALL THE WAY to y=0 QRC side
  const exitStairs=[
    [  1.8, yQrcDeck-0.06, 108.6,  8.8, 0.06,         108.6, "central", 4, 7, 18, true ],
    [ -3.6, yWellDeck,      36.8, -3.6, gY(23.5),      23.5, "central", 6, 7, 20, false],
    [ -2.6, yLyndDeck,     -30.5, -5.2, gY(-23.0),    -21.8, "central", 4, 6, 16, false],
    [ -3.6, yCaineDeck-0.1,-276.6, -3.2,gY(-288.0)+0.16,-288.0, "soho", 4, 5, 14, false],
    [-16.5, yRobDeck-0.1, -506.0,  3.2, gY(-506.0)+0.22,-506.0,"mid",   7, 7, 20, false],
  ];
  // 2021 QRC white-clad footbridge landing + glazed parapet + verti
  spanBox(body,whiteTile,-0.6,yQrcDeck-0.46,108.6,2.6,yQrcDeck-0.46,108.6,2.80,0.74);
  spanBox(body,balGlass,-0.2,yQrcDeck+0.62,109.9,2.6,yQrcDeck+0.62,109.9,0.05,1.05);
  spanBox(body,steelSatin,-0.2,yQrcDeck+1.16,109.9,2.6,yQrcDeck+1.16,109.9,0.07,0.06);
  spanBox(body,canopyEaves,-0.6,yQrcDeck+2.54,109.9,2.6,yQrcDeck+2.54,109.9,0.20,0.32);
  bCyl(base,pierTile,1.5,0.0,108.6,1.5,yQrcDeck-0.80,108.6,0.44,far?8:20);
  hk.contact(ground,Lx(1.5),0.03,Lz(108.6),1.8,1.8,0.46);
  // Grounded concrete waist pier & granite bottom landing plinth so
  bBox(base,pierConcrete,5.8,1.12,108.6,0.82,2.24,1.86);
  bBox(body,granite,9.1,0.12,108.6,1.55,0.24,2.40);
  bBox(body,granite,9.7,0.06,108.6,0.85,0.12,2.40);
  hk.contact(ground,Lx(5.8),0.03,Lz(108.6),1.6,2.4,0.45);
  hk.contact(ground,Lx(9.2),0.03,Lz(108.6),2.4,2.8,0.44);
  // Wellington St & Caine Rd south-sidewalk side landings
  spanBox(body,girderGrey,0.0,yWellDeck-0.40,37.7,-4.6,yWellDeck-0.40,37.7,2.45,0.78);
  spanBox(body,tileWalk,0.0,yWellDeck+0.01,37.7,-4.6,yWellDeck+0.01,37.7,2.20,0.05);
  spanBox(roof,polyRoof,0.0,yWellDeck+2.70,37.7,-4.6,yWellDeck+2.70,37.7,2.30,0.14);
  spanBox(body,girderGrey,-7.0,yCaineDeck-0.42,-276.6,-3.4,yCaineDeck-0.42,-276.6,2.25,0.70);
  spanBox(body,tileWalk,-7.0,yCaineDeck-0.02,-276.6,-3.4,yCaineDeck-0.02,-276.6,2.05,0.05);
  for(const [x0,y0,z0,x1,y1,z1,zone,,nf,nc,st21] of exitStairs) buildExitStair(x0,y0,z0,x1,y1,z1,zone,nf,nc,st21);
  // Lyndhurst Terrace accessible glass elevator (door canopy tucked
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

  // 8. VARIED HONG KONG SKYLINE (3-5F Tong Lau + Tall Slender Mid-L
  function buildBlock(x0,x1,z0,z1,yBase,h,wallMat,roofMat,parapetH=0.85,addRoofGear=false){
    const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,yTop=yBase+h;
    // Ground cleanly inside the 5.8 m solid hillside slab — NEVER p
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

  function winRow(faceDir,a0,a1,fixedCoord,yBot,wH,cols,hasHood=true,gType="win",framed=hasHood,wFill=0.72){
    const span=a1-a0,yc=yBot+wH/2,step=span/cols;
    const isZ=(faceDir==="Z+"||faceDir==="Z-"), sgn=(faceDir==="Z+"||faceDir==="X+")?1:-1;
    const bucket=gType==="lit"?batchWinLit:(gType==="tower"?batchWinTower:(gType==="strip"?batchWinStrip:batchWin));
    for(let i=0;i<cols;i++){
      const c=a0+(i+0.5)*step,ww=step*wFill;
      if(isZ){
        pushMat(bucket,c,yc,fixedCoord+sgn*0.035,0,0,0,ww,wH,0.05);
        if(!far&&framed){
          pushMat(batchFrame,c,yBot+wH+0.04,fixedCoord+sgn*0.12,0,0,0,ww+0.16,0.10,0.22);
          pushMat(batchFrame,c,yBot-0.05,fixedCoord+sgn*0.14,0,0,0,ww+0.20,0.11,0.26);
          pushMat(batchFrame,c-ww*0.5-0.05,yc,fixedCoord+sgn*0.10,0,0,0,0.10,wH+0.14,0.18);
          pushMat(batchFrame,c+ww*0.5+0.05,yc,fixedCoord+sgn*0.10,0,0,0,0.10,wH+0.14,0.18);
          if(hasHood) pushMat(batchHood,c,yBot+wH+0.15,fixedCoord+sgn*0.24,0,0,0,ww+0.30,0.12,0.44);
        }
      }else{
        pushMat(bucket,fixedCoord+sgn*0.035,yc,c,0,0,0,0.05,wH,ww);
        if(!far&&framed){
          pushMat(batchFrame,fixedCoord+sgn*0.12,yBot+wH+0.04,c,0,0,0,0.22,0.10,ww+0.16);
          pushMat(batchFrame,fixedCoord+sgn*0.14,yBot-0.05,c,0,0,0,0.26,0.11,ww+0.20);
          pushMat(batchFrame,fixedCoord+sgn*0.10,yc,c-ww*0.5-0.05,0,0,0,0.18,wH+0.14,0.10);
          pushMat(batchFrame,fixedCoord+sgn*0.10,yc,c+ww*0.5+0.05,0,0,0,0.18,wH+0.14,0.10);
          if(hasHood) pushMat(batchHood,fixedCoord+sgn*0.24,yBot+wH+0.15,c,0,0,0,0.44,0.12,ww+0.30);
        }
      }
    }
  }

  function addBalcony(faceDir,a0,a1,fixedCoord,yBot){
    if(far) return;
    const span=a1-a0,mid=(a0+a1)/2,depth=0.86;
    const isZ=(faceDir==="Z+"||faceDir==="Z-"), sgn=(faceDir==="Z+"||faceDir==="X+")?1:-1;
    // Open slender tubular metal railings + corner posts (NEVER sol
    if(isZ){
      pushMat(batchHood,mid,yBot,fixedCoord+sgn*depth*0.5,0,0,0,span,0.14,depth);
      pushMat(batchBalRail,mid,yBot+0.96,fixedCoord+sgn*(depth-0.04),0,0,0,span,0.05,0.05);
      pushMat(batchBalRail,mid,yBot+0.50,fixedCoord+sgn*(depth-0.04),0,0,0,span,0.04,0.04);
      for(const ae of [a0+0.04,a1-0.04]){
        pushMat(batchBalRail,ae,yBot+0.96,fixedCoord+sgn*depth*0.5,0,0,0,0.05,0.05,depth);
        pushMat(batchBalRail,ae,yBot+0.50,fixedCoord+sgn*depth*0.5,0,0,0,0.04,0.04,depth);
        pushMat(batchBalRail,ae,yBot+0.50,fixedCoord+sgn*(depth-0.04),0,0,0,0.05,0.96,0.05);
      }
    }else{
      pushMat(batchHood,fixedCoord+sgn*depth*0.5,yBot,mid,0,0,0,depth,0.14,span);
      pushMat(batchBalRail,fixedCoord+sgn*(depth-0.04),yBot+0.96,mid,0,0,0,0.05,0.05,span);
      pushMat(batchBalRail,fixedCoord+sgn*(depth-0.04),yBot+0.50,mid,0,0,0,0.04,0.04,span);
      for(const ae of [a0+0.04,a1-0.04]){
        pushMat(batchBalRail,fixedCoord+sgn*depth*0.5,yBot+0.96,ae,0,0,0,depth,0.05,0.05);
        pushMat(batchBalRail,fixedCoord+sgn*depth*0.5,yBot+0.50,ae,0,0,0,depth,0.04,0.04);
        pushMat(batchBalRail,fixedCoord+sgn*(depth-0.04),yBot+0.50,ae,0,0,0,0.05,0.96,0.05);
      }
    }
  }

  // Deeply recessed (0.62 m) HK ground-floor shopfront with distinc
  let shopSeq=0;
  function shopFront(faceDir,a0,a1,fixedCoord,yBot,h,frameMat,glowMat=null,gMat=shopGlass,awning="none"){
    const span=a1-a0,mid=(a0+a1)/2,yc=yBot+h/2;
    const isZ=(faceDir==="Z+"||faceDir==="Z-"), sgn=(faceDir==="Z+"||faceDir==="X+")?1:-1;
    const cols=Math.max(2,Math.round(span/1.85));
    const rec=far?0.14:0.62;
    const matInt=(glowMat&&shopMats.includes(glowMat))?glowMat:((glowMat===coolShopGlow)?shopMats[5]:shopMats[(shopSeq++)%5]);
    const counterMat=(gMat===lushGlass)?darkMetal:woodWarm;
    const doorC=a0+Math.min(1.22,span*0.26), doorW=1.18, winA=doorC+doorW*0.5+0.12;
    if(isZ){
      bBox(body,matInt,mid,yc,fixedCoord+sgn*0.04,span-0.24,h-0.22,0.05);
      if(far||gMat===lushGlass||winA>=a1-0.4) bBox(body,gMat,mid,yc,fixedCoord+sgn*0.28,span-0.20,h-0.16,0.03);
      else bBox(body,gMat,(winA+a1)*0.5,yc,fixedCoord+sgn*0.28,a1-winA-0.08,h-0.16,0.03);
      bBox(body,frameMat,mid,yBot+h-0.08,fixedCoord+sgn*(rec*0.54),span+0.16,0.26,rec+0.12);
      bBox(body,granite,mid,yBot+0.06,fixedCoord+sgn*(rec*0.68),span+0.20,0.12,rec+0.34);
      bBox(body,granite,mid,yBot+0.17,fixedCoord+sgn*(rec*0.36),span+0.10,0.10,rec+0.08);
      if(!far){
        bBox(body,frameMat,a0-0.04,yc,fixedCoord+sgn*(rec*0.52),0.22,h,rec+0.08);
        bBox(body,frameMat,a1+0.04,yc,fixedCoord+sgn*(rec*0.52),0.22,h,rec+0.08);
        // Deep 0.62 m recessed doorway alcove with dark reveal chee
        bBox(body,innerDark,doorC,yBot+1.26,fixedCoord+sgn*0.09,doorW,2.34,0.12);
        bBox(body,frameMat,doorC-doorW*0.5-0.06,yBot+1.26,fixedCoord+sgn*(rec*0.52),0.12,2.46,rec+0.06);
        bBox(body,frameMat,doorC+doorW*0.5+0.06,yBot+1.26,fixedCoord+sgn*(rec*0.52),0.12,2.46,rec+0.06);
        bBox(body,frameMat,doorC,yBot+2.46,fixedCoord+sgn*(rec*0.52),doorW+0.24,0.14,rec+0.06);
        bBox(body,soffitGlow,doorC,yBot+2.38,fixedCoord+sgn*(rec*0.48),0.24,0.04,0.24);
        bBox(body,steelSatin,doorC+0.34,yBot+1.16,fixedCoord+sgn*0.22,0.045,0.58,0.06);
        bBox(body,whiteTile,doorC,yBot+2.64,fixedCoord+sgn*(rec+0.04),0.44,0.20,0.05);
        bBox(body,frameMat,mid,yBot+h*0.74,fixedCoord+sgn*0.28,span-0.10,0.08,0.14);
        // Roller-shutter pelmet box + lit interior counter shelf inside recess (no empty boxes!)
        bBox(body,frameMat,mid,yBot+h-0.28,fixedCoord+sgn*0.36,span-0.22,0.28,0.34);
        if(gMat!==lushGlass) bBox(body,soffitGlow,mid,yBot+h-0.44,fixedCoord+sgn*0.20,span-0.44,0.03,0.10);
        if(winA<a1-0.6) bBox(body,counterMat,(winA+a1)*0.5,yBot+0.68,fixedCoord+sgn*0.16,a1-winA-0.20,0.82,0.24);
        for(let i=1;i<cols;i++){
          const mx=a0+span*(i/cols);
          if(Math.abs(mx-doorC)>doorW*0.55) bBox(body,frameMat,mx,yc,fixedCoord+sgn*0.26,0.08,h-0.10,0.16);
        }
        if(awning!=="none"){
          const arr=awning==="red"?batchAwningR:batchAwningG;
          pushMat(arr,mid,yBot+h-0.16,fixedCoord+sgn*(rec+0.54),sgn*0.28,0,0,span-0.10,0.08,1.20);
          pushMat(batchBalRail,a0+0.25,yBot+h-0.36,fixedCoord+sgn*(rec+0.42),sgn*0.55,0,0,0.04,0.04,0.92);
          pushMat(batchBalRail,a1-0.25,yBot+h-0.36,fixedCoord+sgn*(rec+0.42),sgn*0.55,0,0,0.04,0.04,0.92);
        }
      }
    }else{
      bBox(body,matInt,fixedCoord+sgn*0.04,yc,mid,0.05,h-0.22,span-0.24);
      if(far||gMat===lushGlass||winA>=a1-0.4) bBox(body,gMat,fixedCoord+sgn*0.28,yc,mid,0.03,h-0.16,span-0.20);
      else bBox(body,gMat,fixedCoord+sgn*0.28,yc,(winA+a1)*0.5,0.03,h-0.16,a1-winA-0.08);
      bBox(body,frameMat,fixedCoord+sgn*(rec*0.54),yBot+h-0.08,mid,rec+0.12,0.26,span+0.16);
      bBox(body,granite,fixedCoord+sgn*(rec*0.68),yBot+0.06,mid,rec+0.34,0.12,span+0.20);
      bBox(body,granite,fixedCoord+sgn*(rec*0.36),yBot+0.17,mid,rec+0.08,0.10,span+0.10);
      if(!flatMap){
        const ySkBot=Math.min(gY(a0),gY(a1))-0.18;
        if(yBot-ySkBot>0.04) bBox(body,kerbGranite,fixedCoord+sgn*(rec*0.68),(ySkBot+yBot+0.04)*0.5,mid,rec+0.34,yBot+0.04-ySkBot,span+0.20);
      }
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
        bBox(body,frameMat,fixedCoord+sgn*0.36,yBot+h-0.28,mid,0.34,0.28,span-0.22);
        if(gMat!==lushGlass) bBox(body,soffitGlow,fixedCoord+sgn*0.20,yBot+h-0.44,mid,0.10,0.03,span-0.44);
        if(winA<a1-0.6) bBox(body,counterMat,fixedCoord+sgn*0.16,yBot+0.68,(winA+a1)*0.5,0.24,0.82,a1-winA-0.20);
        for(let i=1;i<cols;i++){
          const mz=a0+span*(i/cols);
          if(Math.abs(mz-doorC)>doorW*0.55) bBox(body,frameMat,fixedCoord+sgn*0.26,yc,mz,0.16,h-0.10,0.08);
        }
        if(awning!=="none"){
          const arr=awning==="red"?batchAwningR:batchAwningG;
          pushMat(arr,fixedCoord+sgn*(rec+0.54),yBot+h-0.16,mid,0,0,-sgn*0.28,1.20,0.08,span-0.10);
          pushMat(batchBalRail,fixedCoord+sgn*(rec+0.42),yBot+h-0.36,a0+0.25,0,0,-sgn*0.55,0.92,0.04,0.04);
          pushMat(batchBalRail,fixedCoord+sgn*(rec+0.42),yBot+h-0.36,a1-0.25,0,0,-sgn*0.55,0.92,0.04,0.04);
        }
      }
    }
  }

  // --- SECTION I: 100 QRC STEPPED ARCADE PODIUM & LOWER CENTRAL (0
  {
    const y100=gY(96.0);
    // 100 QRC warm-grey stone arcade colonnade + wide brushed-metal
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
    // 100 QRC weathered silver-grey aluminum & reflective glass tow
    buildBlock(-24.4,-11.2,82.0,107.0,y100+13.5,60.0,qrcTowerMat,roofDark,1.2,true);
    for(let fl=0;fl<16;fl++){
      const fy=y100+15.0+fl*3.5, gt=(fl%3===1)?"lit":"tower";
      winRow("X+",83.5,105.5,-11.2,fy,2.2,5,false,gt);
      winRow("Z+",-23.2,-12.0,107.0,fy,2.2,4,false,gt);
      winRow("Z-",-23.2,-12.0,82.0,fy,2.2,4,false,"tower");
      winRow("X-",83.5,105.5,-24.4,fy,2.2,5,false,"tower");
    }
    // Wings Building (west of QRC landing — split into 3 distinct i
    const yWg=gY(98.0);
    buildBlock(9.2,21.5,84.0,105.8,yWg,8.8,graniteBeige,roofLight,0.75);
    shopFront("X-",85.0,91.4,9.2,yWg+0.15,3.8,darkMetal,shopGlow,shopGlass,"green");
    shopFront("X-",92.0,98.2,9.2,yWg+0.15,3.8,woodSign,shopMats[1],shopGlass,"red");
    shopFront("X-",98.8,104.8,9.2,yWg+0.15,3.8,frameMetal,coolShopGlow);
    shopFront("Z+",10.0,20.5,105.8,yWg+0.15,3.8,darkMetal,shopGlow);
    buildBlock(10.6,21.2,85.0,104.5,yWg+8.8,34.0,plasterCream,roofLight,0.9,true);
    for(let fl=0;fl<9;fl++){
      const fy=yWg+10.2+fl*3.5;
      winRow("X-",86.2,103.5,10.6,fy,1.8,4,true,fl%3===0?"lit":"win");
      winRow("Z+",11.4,20.4,104.5,fy,1.8,3,true,"win");
      winRow("X+",86.2,103.5,21.2,fy,1.8,4,false,"win");
    }
    // Winning House / Good Spring Company 春回堂藥行 (SE Stanley St — varied casement/bay heights + floor drip bands!)
    const yWin=gY(62.0);
    buildBlock(-18.5,-6.2,54.0,70.5,yWin,18.2,mosaicWhite,roofLight,0.8,true);
    shopFront("X+",63.4,69.8,-6.2,yWin+0.15,3.7,woodSign,shopMats[1],shopGlass,"none");
    shopFront("X+",54.6,62.8,-6.2,yWin+0.15,3.6,darkMetal,shopMats[3],shopGlass,"none");
    shopFront("Z+",-17.5,-7.0,70.5,yWin+0.15,3.7,woodSign,shopMats[1]);
    for(let fl=1;fl<=4;fl++){
      const fy=yWin+fl*3.4+1.1;
      bBox(body,concreteHood,-6.10,fy-0.22,62.2,0.28,0.18,16.5);
      winRow("X+",55.0,63.2,-6.2,fy,1.50,3,true,fl===2?"lit":"win",true,0.68);
      winRow("X+",63.8,69.8,-6.2,fy,1.82,2,true,fl===1?"strip":"win",true,0.82); // Wider 1F+ windows above Good Spring (33_cochrane_2025_02.jpg!)
      winRow("Z+",-17.5,-7.0,70.5,fy,1.65,3,true,"win",true,0.70);
      winRow("X-",55.2,69.5,-18.5,fy,1.65,4,false,"win");
    }
    // Cochrane Bldg 閣麟大廈 (NW Stanley St — 7-Eleven orange corner + wide commercial strip windows + vertical yellow accent fin!)
    const yCC=gY(64.0);
    buildBlock(5.8,20.5,53.8,71.2,yCC,11.5,plasterGrey,roofLight,0.8);
    shopFront("X-",65.2,70.8,5.8,yCC+0.15,3.6,darkMetal,coolShopGlow,shopGlass,"none");
    shopFront("X-",59.8,64.8,5.8,yCC+0.15,3.6,woodSign,shopMats[2],shopGlass,"none");
    shopFront("X-",54.2,59.4,5.8,yCC+0.15,3.6,frameMetal,shopMats[4],shopGlass,"green");
    shopFront("Z+",6.6,19.5,71.2,yCC+0.15,3.6,darkMetal,shopMats[0]);
    buildBlock(8.2,20.2,55.0,70.0,yCC+11.5,32.0,plasterGrimy,roofLight,0.9,true);
    bBox(body,yellowSafety,8.14,yCC+27.5,69.6,0.34,30.0,0.85); // Iconic yellow vertical commercial accent fin (33_cochrane_2025_02.jpg!)
    bBox(body,concreteHood,5.72,yCC+4.65,62.5,0.34,0.22,17.4);
    bBox(body,concreteHood,5.72,yCC+8.15,62.5,0.34,0.22,17.4);
    winRow("X-",54.6,70.4,5.8,yCC+4.95,2.10,3,true,"strip",true,0.88); // Wide commercial 1F display windows (33!)
    winRow("X-",54.6,70.4,5.8,yCC+8.45,1.65,5,true,"strip",true,0.84); // 2F multi-pane ribbon window (33!)
    for(let fl=0;fl<9;fl++){
      const fy=yCC+12.8+fl*3.3;
      if(!far&&fl%2===0) bBox(body,concreteHood,8.12,fy-0.18,62.5,0.24,0.16,15.0);
      winRow("X-",55.8,69.0,8.2,fy,1.58,fl%2===0?3:5,true,fl%3===1?"lit":"strip",true,0.86);
      winRow("Z+",9.0,19.4,70.0,fy,1.65,3,true,"strip",true,0.82);
    }
  }

  // --- SECTION II: COCHRANE ST & LYNDHURST TERRACE HERO SEGMENT A 
  {
    const y0=gY(49.5);
    buildBlock(-20.0,-8.6,47.4,52.8,y0,16.5,plasterGrimy,roofLight,0.8);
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
  // Jade Centre 翡翠中心 (21F tower + arched dark-metal lobby + Silk. &
  {
    const y0=gY(27.5);
    buildBlock(-24.6,-11.8,19.2,35.8,y0,14.5,graniteBeige,roofDark,0.85);
    // Warm granite lobby arch + dark-metal cantilevered arched entr
    bBox(body,darkMetal,-11.72,y0+2.6,27.8,0.28,5.0,4.4);
    bBox(body,shopGlow,-11.78,y0+2.1,27.8,0.16,3.8,3.2);
    bBox(body,darkMetal,-11.05,y0+4.55,27.8,1.55,0.28,4.6); // cantilevered lobby canopy
    // Cantilevered glossy dark curtain-wall 1F-3F bay overhanging C
    bBox(body,darkMetal,-11.45,y0+9.4,27.5,0.92,8.4,16.2);
    bBox(body,towerGlass,-10.97,y0+9.4,27.5,0.08,7.8,15.4);
    shopFront("X+",30.2,35.4,-11.8,y0+0.15,3.8,plasterMint,shopMats[4]);  // Silk. tea shop (36_cochrane_2024_07.jpg!)
    shopFront("X+",19.6,25.2,-11.8,y0+0.15,3.8,woodWarm,shopMats[0],shopGlass,"red"); // Tommy Yummy (36_cochrane_2024_07.jpg!)
    shopFront("Z+",-23.8,-12.6,35.8,y0+0.15,3.8,darkMetal,shopGlow);
    for(let fl=1;fl<=3;fl++){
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
  // Low old Cochrane St walk-ups (individually varied weathered fac
  for(const [x0,x1,z0,z1,h,m,flLit,shF,aw] of [
    [-19.0,-9.5,11.9,16.5,14.8,plasterOchre,2,woodSign,"green"],
    [-19.6,-9.4, 7.4,11.9,16.4,plasterGrimy,3,darkMetal,"red"],
  ]){
    const y0=gY((z0+z1)/2);
    buildBlock(x0,x1,z0,z1,y0,h,m,roofLight,0.75);
    shopFront("X+",z0+0.35,z1-0.35,x1,y0+0.12,3.5,shF,shopGlow,shopGlass,aw);
    const nf=Math.round((h-4.0)/3.2);
    for(let fl=1;fl<=nf;fl++){
      const fy=y0+fl*3.15+1.2, gt=(fl===flLit)?"lit":"win";
      winRow("X+",z0+0.4,z1-0.4,x1,fy,1.6,2,true,gt);
      if(fl>=2) addBalcony("X+",z0+0.5,z1-0.5,x1,fy-0.18);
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
    shopFront("X+",-1.4,2.3,-9.2,y0+0.12,3.6,darkMetal,shopMats[2],shopGlass,"green");
    shopFront("X+",-5.1,-1.7,-9.2,y0+0.12,3.6,woodWarm,shopMats[4],shopGlass,"red");
    for(let fl=2;fl<=4;fl++){
      const fy=y0+fl*3.1+1.4, gt=(fl===2||fl===4)?"lit":"win";
      bBox(body,concreteHood,-9.02,fy+1.68,1.0,0.34,0.14,12.7);
      winRow("X+",-4.8,6.8,-9.2,fy,1.55,5,true,gt);
      winRow("X-",-4.8,6.8,-20.8,fy,1.55,5,false,"win");
      winRow("Z-",-20.0,-9.8,-5.4,fy,1.55,4,true,"win");
    }
  }
  for(const [x0,x1,z0,z1,h,m,flLit,shF,aw] of [
    [-21.2,-7.9,-11.7,-6.3,15.4,plasterMint, 2,darkMetal,"green"],
    [-18.2,-7.7,-16.8,-11.7,13.6,plasterPeach,3,woodSign,"red"],
  ]){
    const y0=gY((z0+z1)/2);
    buildBlock(x0,x1,z0,z1,y0,h,m,roofLight,0.75);
    shopFront("X+",z0+0.35,z1-0.35,x1,y0+0.12,3.5,shF,shopGlow,shopGlass,aw);
    const nf=Math.round((h-4.0)/3.2);
    for(let fl=1;fl<=nf;fl++){
      const fy=y0+fl*3.15+1.2, gt=(fl===flLit)?"lit":"win";
      winRow("X+",z0+0.4,z1-0.4,x1,fy,1.6,2,true,gt);
      if(fl>=2) addBalcony("X+",z0+0.5,z1-0.5,x1,fy-0.18);
      winRow("X-",z0+0.4,z1-0.4,x0,fy,1.6,2,false,"win");
    }
  }
  // Soho Square (22F weathered warm slate-taupe granite tower — NO 
  {
    const y0=gY(-21.0);
    buildBlock(-19.6,-7.0,-24.9,-17.0,y0,14.8,sohoStoneMat,roofDark,0.8);
    shopFront("X+",-24.3,-17.6,-7.0,y0+0.12,4.1,darkMetal,shopMats[2],lushGlass);
    shopFront("Z-",-18.8,-7.6,-24.9,y0+0.12,4.1,darkMetal,shopMats[2],lushGlass);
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
  // The Mood Lyndhurst (tall white Voronoi tower) & 34-36 Lyndhurst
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
  // Cheung Hing Commercial Bldg (7-Eleven) & Lyndhurst Bldg (LINLEE
  {
    // Cheung Hing Commercial Bldg (narrow blue 8F walk-up with horizontal strip windows above 7-Eleven, 42_lyndhurst_2025_02.jpg!)
    const y0=gY(-21.5);
    buildBlock(4.9,11.8,-30.4,-12.6,y0,14.6,plasterBlue,roofLight,0.75);
    shopFront("X-",-29.8,-21.4,4.9,y0+0.12,3.5,darkMetal,coolShopGlow);
    shopFront("Z-",5.4,11.3,-30.4,y0+0.12,3.5,darkMetal,coolShopGlow);
    shopFront("X-",-20.6,-13.2,4.9,y0+0.12,3.5,darkMetal,shopGlow,shopGlass,"green");
    for(let fl=1;fl<=3;fl++){
      const fy=y0+fl*3.3+1.2, gt=fl===2?"lit":"strip";
      bBox(body,concreteHood,8.35,fy-0.18,-30.46,7.0,0.18,0.28);
      winRow("X-",-29.8,-13.2,4.9,fy,1.65,4,true,gt,true,0.84);
      winRow("Z-",5.3,11.4,-30.4,fy,1.65,2,true,gt,true,0.88);
      winRow("Z+",5.6,11.0,-12.6,fy,1.65,2,true,gt,true,0.84);
      winRow("X+",-29.8,-13.2,11.8,fy,1.75,4,false,"strip");
    }
    buildBlock(11.4,17.6,-29.8,-14.0,y0,36.5,plasterBlue,roofLight,0.9,true);
    for(let fl=4;fl<=10;fl++){
      const fy=y0+fl*3.2+1.0, gt=(fl===6||fl===8)?"lit":"strip";
      winRow("X-",-29.0,-14.8,11.4,fy,1.52,3,true,gt,true,0.86);
      winRow("Z-",11.8,17.2,-29.8,fy,1.52,2,true,gt,true,0.88);
      winRow("Z+",12.0,17.0,-14.0,fy,1.52,2,true,gt,true,0.84);
      winRow("X+",-29.0,-14.8,17.6,fy,1.65,4,false,"strip");
    }
    // LYNDHURST CORNER (42_lyndhurst_2025_02.jpg!): ONLY bottom 2 storeys (G/F + 1/F, 5.4 m) are green (LINLEE corner + muted sage-green adjacent shop),
    // topped DIRECTLY by the older weathered pale-lavender 6-storey Lyndhurst Bldg with purple vertical pilaster ribs & recessed varied windows!
    const yL=gY(-41.0);
    // (a) LINLEE corner 2-storey bright green shopfront bay (x=2.8..7.8, z=-45.0..-39.8, h=5.4 m ONLY!)
    buildBlock(2.8,7.8,-45.0,-39.8,yL,5.4,limeGreen,roofDark,0.36);
    bBox(body,purpleFin,5.3,yL+5.58,-42.4,5.28,0.48,5.44); // Bold dark-purple cornice crown above 2F green bay (42!)
    // Deep recessed shutter openings on BOTH street-facing sides of LINLEE (Z- facing camera & X- facing Cochrane)
    bBox(body,innerDark,5.3,yL+1.65,-45.02,3.10,2.95,0.22);
    bBox(body,darkMetal,5.3,yL+3.18,-45.06,3.30,0.18,0.26);
    bBox(body,innerDark,2.78,yL+1.65,-42.4,0.22,2.95,2.90);
    bBox(body,darkMetal,2.74,yL+3.18,-42.4,0.26,0.18,3.10);
    // (b) Adjacent 2-storey muted sage-green shopfront bay under the pale-lavender building (x=7.8..17.6, z=-45.4..-39.8, h=5.4 m ONLY!)
    buildBlock(7.8,17.6,-45.4,-39.8,yL,5.4,plasterSage,roofDark,0.25);
    shopFront("Z-",8.2,13.0,-45.4,yL+0.12,3.6,darkMetal,shopMats[2],shopGlass,"none"); // Rusty dark shuttered bay behind Lyndhurst sign (42!)
    shopFront("Z-",13.4,17.2,-45.4,yL+0.12,3.6,woodSign,shopMats[4],shopGlass,"none");
    shopFront("Z+",8.6,17.0,-39.8,yL+0.12,3.6,darkMetal,shopGlow);
    // (c) Older weathered pale-lavender upper building (2/F..7/F: yL+5.4 .. yL+28.2!) rising DIRECTLY ABOVE the 2-storey green podium!
    buildBlock(5.8,17.6,-45.4,-39.8,yL+5.4,22.8,plasterLav,roofLight,0.85,true);
    buildBlock(7.8,17.6,-52.2,-45.4,yL,28.2,plasterLav,roofLight,0.85,false); // Grounded rear wing behind lower shops
    // Iconic narrow purple vertical pilaster ribs & concrete horizontal floor ledges on Z- (camera face!), X-, and Z+ (42!)
    for(const fx of [6.1,9.0,12.2,15.4,17.4]){
      bBox(body,purpleFin,fx,yL+16.8,-45.48,0.30,22.6,0.24);
      bBox(body,purpleFin,fx,yL+16.8,-39.72,0.30,22.6,0.24);
    }
    for(const fz of [-45.1,-42.4,-40.0]) bBox(body,purpleFin,5.74,yL+16.8,fz,0.24,22.6,0.28);
    // Rooftop rusty red iron terrace rail on corner setback (42_lyndhurst_2025_02.jpg top-left!)
    if(!far) addBalcony("Z-",6.0,11.6,-45.4,yL+25.4);
    for(let fl=0;fl<6;fl++){
      const fy=yL+6.6+fl*3.4;
      bBox(body,concreteHood,11.7,fy-0.22,-45.52,12.0,0.18,0.30);
      winRow("Z-",6.4,17.1,-45.4,fy,1.62,fl%2===0?3:4,true,fl===1?"lit":(fl%2===0?"strip":"win"),true,0.80);
      winRow("Z+",6.4,17.1,-39.8,fy,1.62,4,true,fl%3===0?"lit":"win",true,0.78);
      if(fl===0||fl>=4) winRow("X-",-44.8,-40.4,5.8,fy,1.58,2,true,"win",true,0.74); // Keep fl 1..3 clear for side billboard (42!)
      winRow("X+",-51.4,-40.4,17.6,fy,1.62,4,false,"win");
    }
    const yCF=gY(-51.5);
    buildBlock(-8.2,0.2,-54.5,-48.5,yCF,15.5,plasterTerra,roofLight,0.8,true); // Red-brick podium (11.jpg!)
    shopFront("X-",-54.0,-49.0,-8.2,yCF+0.12,3.6,darkMetal,shopMats[0],shopGlass,"green");
    for(let fl=1;fl<=3;fl++) winRow("X-",-54.0,-49.0,-8.2,yCF+fl*3.4+1.1,1.6,2,true,"win");
    // Lyndhurst east horizon commercial block (closes blank sky gap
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

  // --- SECTION III: FOCUSED SCOPE — HOLLYWOOD RD CORNER (HERO END) + CLEAN PALE SIMPLIFIED CONTEXT MASSING ABOVE HOLLYWOOD RD (z < -106) ---
  // Hero Detailed End Blocks along Upper Cochrane / Hollywood Rd (z = -96.5 .. -68.0)
  const CORRIDOR_BLOCKS=[
    [-23.5,-11.5, -84.0, -68.0, 14.5, plasterTerra, "Z-", 4, "win",   true,  0, 2], // Hollywood Rd red-brick podium (11/44!)
    [ -4.0, 15.0, -96.5, -80.0, 13.5, plasterGrimy, "Z-", 4, "strip", true,  0, 3], // Low Hollywood weathered tong lau
  ];
  for(let bi=0;bi<CORRIDOR_BLOCKS.length;bi++){
    const [x0,x1,z0,z1,h,m,shopSide,floors,gStyle,hasBal,towerH,nShops=2]=CORRIDOR_BLOCKS[bi];
    const y0=gY((z0+z1)/2);
    buildBlock(x0,x1,z0,z1,y0,h,m,gStyle==="tower"?roofDark:roofLight,0.85,towerH===0);
    const fMats=[darkMetal,woodSign,woodWarm,frameMetal];
    const aws=["green","red","none"];
    const aStart=(shopSide==="Z-")?x0+0.6:z0+0.6, aEnd=(shopSide==="Z-")?x1-0.6:z1-0.6;
    const fCoord=(shopSide==="X+")?x1:((shopSide==="X-")?x0:z0);
    const bayStep=(aEnd-aStart)/nShops;
    for(let si=0;si<nShops;si++){
      const s0=aStart+si*bayStep+0.18, s1=aStart+(si+1)*bayStep-0.18;
      const yShop=(shopSide==="Z-")?y0+0.15:(Math.min(y0,gY((s0+s1)*0.5))+0.12);
      if(s1-s0>1.8) shopFront(shopSide,s0,s1,fCoord,yShop,3.5,fMats[(bi+si)%4],shopMats[(bi*2+si)%6],shopGlass,aws[(bi+si)%3]);
    }
    const fStep=far?Math.max(2,Math.ceil(floors/5)):1;
    const colsX=Math.max(2,Math.min(5,Math.round((x1-x0)/3.8)));
    const colsZ=Math.max(2,Math.min(6,Math.round((z1-z0)/3.6)));
    for(let fl=1;fl<floors;fl+=fStep){
      const fy=y0+fl*(h/floors)+0.75;
      if(fy>y0+h-1.9) break;
      const gt=(fl%3===1)?"lit":gStyle;
      winRow("X+",z0+0.8,z1-0.8,x1,fy,1.60,colsZ,shopSide==="X+",gt,shopSide==="X+");
      winRow("X-",z0+0.8,z1-0.8,x0,fy,1.60,colsZ,shopSide==="X-",gt,shopSide==="X-");
      winRow("Z+",x0+0.8,x1-0.8,z1,fy,1.60,colsX,shopSide==="Z+",gStyle,shopSide==="Z+");
      winRow("Z-",x0+0.8,x1-0.8,z0,fy,1.60,colsX,shopSide==="Z-",gStyle,shopSide==="Z-");
      if(hasBal&&fl%2===1&&fl<floors) addBalcony("Z-",(x0+x1)/2-2.6,(x0+x1)/2+2.6,z0,fy-0.16);
    }
  }
  // Clean Pale Simplified Context Massing Blocks ABOVE Hollywood Rd (z = -106 .. -556):
  // Follows maintainer guidance — cohesive pale Mid-Levels massing silhouette with ZERO half-finished windows/clutter & ZERO empty upper corridor!
  const ctxMats=[ctxPaleA,ctxPaleB,ctxPaleC];
  const UPPER_CONTEXT_MASSING=[
    // Shelley St (Hollywood Rd -> Staunton St, z=-106..-161) — strictly clear of escalator & Tai Kwun!
    [-23.5,-10.2,-124.0,-107.0, 15.0, 0,  0], [  2.4, 17.5,-126.0,-108.0, 16.5, 1, 24],
    [-23.5,-10.2,-142.0,-125.0, 17.5, 2, 22], [  2.4, 17.5,-144.0,-127.0, 14.5, 0,  0],
    [-23.5,-10.2,-160.5,-143.0, 15.5, 1,  0], [  1.2, 16.5,-160.5,-149.2, 12.8, 2,  0],
    // Shelley St (Staunton St -> Elgin St, z=-169..-225)
    [-23.5,-10.4,-186.0,-169.0, 16.0, 0,  0], [  0.4, 16.5,-186.0,-169.5, 14.2, 1,  0],
    [-23.5,-10.4,-204.0,-187.0, 19.5, 2, 26], [  0.4, 16.5,-204.0,-187.0, 16.8, 0,  0],
    [-23.0,-10.0,-225.5,-205.0, 23.0, 1,  0], [ -1.4, 15.0,-225.5,-205.5, 14.8, 2,  0],
    // Shelley St (Elgin St -> Caine Rd, z=-235..-259)
    [-23.5,-11.5,-259.0,-235.5, 17.5, 0, 28], [ -0.2, 17.0,-259.0,-235.5, 18.2, 1,  0],
    // Caine Rd South -> Rednaxela Terrace -> Mosque St (z=-277..-406)
    [-23.5,-10.2,-298.0,-277.2, 19.0, 2, 26], [  2.4, 17.5,-298.0,-277.2, 17.5, 0, 22],
    [-23.5,-10.2,-324.0,-299.5, 21.5, 1,  0], [  2.4, 17.5,-324.0,-299.5, 16.0, 2, 28],
    [-23.5,-10.2,-341.5,-325.5, 18.0, 0,  0], [  2.4, 17.5,-341.5,-325.5, 20.5, 1,  0],
    [-23.5, -9.2,-378.0,-349.0, 15.5, 2,  0], [  2.4, 17.5,-374.0,-349.0, 22.0, 0, 26],
    [-23.5, -9.2,-405.5,-379.5, 19.5, 1, 24], [  2.4, 17.5,-405.5,-376.0, 17.5, 2,  0],
    // Mosque St -> Peel St -> Mosque Junction -> North of Robinson Rd (z=-414..-492)
    [-23.5, -6.5,-439.5,-414.5, 20.0, 0, 24], [ 14.5, 29.0,-436.0,-415.0, 22.5, 1,  0],
    [-23.5, -5.0,-470.0,-451.5, 21.0, 2, 26], [ -4.0, 11.5,-474.0,-451.5, 18.5, 0,  0],
    [-23.5, -8.0,-491.5,-472.0, 19.0, 1,  0], [ -6.5, 11.5,-491.5,-476.0, 24.0, 2,  0],
    // South of Robinson Rd -> Conduit Rd Terminus (z=-510..-558 — flanks 22E/23E & closes 18/19 views cleanly!)
    [-12.5,  6.0,-534.0,-510.5, 24.0, 0, 24], [  7.5, 25.0,-534.0,-510.5, 28.0, 1,  0],
    [-25.5,-13.5,-556.5,-536.0, 26.0, 2,  0], [-12.0,  8.0,-556.5,-536.0, 22.0, 1, 22],
    [  9.5, 25.0,-556.5,-536.0, 25.0, 0,  0],
  ];
  for(const [x0,x1,z0,z1,h,mi,tH] of UPPER_CONTEXT_MASSING){
    const y0=gY((z0+z1)*0.5), m=ctxMats[mi];
    buildBlock(x0,x1,z0,z1,y0,h,m,roofLight,0.75,false);
    if(tH>0){
      const tx0=x0+2.2, tx1=x1-2.2, tz0=z0+2.4, tz1=z1-2.4;
      if(tx1-tx0>=4.8&&tz1-tz0>=5.2) buildBlock(tx0,tx1,tz0,tz1,y0+h,tH,ctxMats[(mi+1)%3],roofLight,0.85,false);
    }
  }

  // 8b. SHARED HK_PROPS NATURAL OPEN-BRANCHED TREES (ZERO LOLLIPOP 
  if(window.HK_PROPS){
    const P=window.HK_PROPS;
    const seat=window.mleSeatTreeInPit;
    // 1. Natural irregular-canopy broadleaf street tree (column tru
    bBox(ground,granite,-5.0,gY(108.4)+0.18,108.4,2.20,0.36,2.20);
    bBox(ground,soilDark,-5.0,gY(108.4)+0.35,108.4,1.92,0.06,1.92);
    const treeQrc=P.tree({species:"banyan",height:8.8,spread:6.6,aerialRoots:0,form:"lopsided",density:0.80,seed:3},detail);
    if(seat&&!far) seat(treeQrc,0.74);
    treeQrc.position.set(Lx(-5.0),gY(108.4)+0.16,Lz(108.4));
    ground.add(treeQrc);
    hk.contact(ground,Lx(-5.0),gY(108.4)+0.03,Lz(108.4),3.6,3.6,0.38);

    // 2. Iconic Shelley Street pale sage-green tiled-planter natura
    const shBot=Math.max(0.0,gY(-144.8)-0.18), shTop=gY(-148.1)+0.78;
    bBox(ground,tealTile,-0.1,(shBot+shTop)*0.5,-146.5,2.0,shTop-shBot,3.2);
    bBox(ground,granite,-0.1,shTop+0.03,-146.5,2.08,0.08,3.28);
    bBox(ground,soilDark,-0.1,shTop+0.04,-146.5,1.76,0.05,2.94);
    const banyanSoho=P.tree({species:"banyan",height:8.4,spread:6.8,aerialRoots:0,form:"spreading",density:0.82,seed:27},detail);
    if(seat&&!far) seat(banyanSoho,0.72);
    banyanSoho.position.set(Lx(-0.1),shTop-0.14,Lz(-146.5));
    ground.add(banyanSoho);
    hk.contact(ground,Lx(-0.1),gY(-146.5)+0.03,Lz(-146.5),2.8,3.8,0.40);

    // 3. Natural open-branched street tree at Cochrane St / Welling
    bBox(ground,granite,-7.0,gY(44.0)+0.18,44.0,1.95,0.36,1.95);
    bBox(ground,soilDark,-7.0,gY(44.0)+0.35,44.0,1.68,0.06,1.68);
    const treeCochrane=P.tree({species:"banyan",height:7.8,spread:5.8,aerialRoots:0,form:"lopsided",density:0.76,seed:31},detail);
    if(seat&&!far) seat(treeCochrane,0.68);
    treeCochrane.position.set(Lx(-7.0),gY(44.0)+0.16,Lz(44.0));
    ground.add(treeCochrane);
    hk.contact(ground,Lx(-7.0),gY(44.0)+0.03,Lz(44.0),3.2,3.2,0.36);

    // 4. Mature Chinese Banyan on Robinson Road Pocket Rest Terrace
    const robTy=gY(-494.0)+(flatMap?0.30:5.65);
    const banyanRob=P.tree({species:"banyan",height:9.6,spread:10.6,aerialRoots:0.45,form:"spreading",density:0.86,seed:19},detail);
    banyanRob.position.set(Lx(22.4),robTy,Lz(-491.2));
    ground.add(banyanRob);
    hk.contact(ground,Lx(22.4),robTy+0.03,Lz(-491.2),6.0,6.0,0.42);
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
  flushIM(body,unitBox,winStripGlass,batchWinStrip);
  flushIM(body,unitBox,towerWinGlow,batchWinLit);
  flushIM(body,unitBox,towerGlass,batchWinTower);
  flushIM(body,unitBox,frameMetal,batchFrame);
  flushIM(body,unitBox,concreteHood,batchHood);
  flushIM(body,unitBox,railBronze,batchBalRail);
  flushIM(body,unitBox,awningGreen,batchAwningG);
  flushIM(body,unitBox,awningRed,batchAwningR);
  flushIM(body,unitBox,tileWalk,batchWalkSteps);

  // 9. CLOSE-DETAIL & 7 BLENDER SCULPTED COMPONENTS (mapExterior & 
  if(fine){
    fine.build(viaductSpans,pierCoords,exitStairs,spanByRef);
  }

  // 10. CAMERA VIEWS (Including Calibrated Street-Level Eye=1.6 m P
  const nightGroup=fine?fine.nightGroup:null;
  const camV=(t,th,ph,d,fv,note,dm=+(d*1.09).toFixed(1),fvm=fv+4)=>({target:t,theta:th,phi:ph,distance:d,fieldOfView:fv,mobile:{target:t,theta:th,phi:ph,distance:dm,fieldOfView:fvm},note});
  const views={
    orbit:{target:[0,76,0],theta:0.78,phi:0.86,span:540,frameWidth:790,mobile:{target:[0,76,0],theta:0.78,phi:0.88,span:610,frameWidth:650},note:"全段 800 米鳥瞰：自皇后大道中 100QRC 攀升 135 米至干德道"},
    qrc2021:camV([Lx(3.0),3.4,Lz(108.0)],0.36,1.69,12.6,64,"皇后大道中 2021 入口天橋與落地鋼梯",13.8,68),
    qrcAtrium:camV([Lx(-0.2),6.95,Lz(101.0)],0.09,1.54,7.6,74,"100QRC 起點扇形拱頂大廳",8.2,76),
    stanley:camV([Lx(-0.8),5.8,Lz(54.0)],-0.03,1.67,22.2,60,"閣麟街與士丹利街口（2025-02）：春回堂、閣麟大廈 7-Eleven／King's Tailor、磨損柏油與路邊設施",24.0,64),
    cochrane:camV([Lx(-0.5),7.8,Lz(60.0)],-0.158,1.669,32.5,56,"閣麟街高架段（2024–2025）：100QRC 柱廊、雙酒紅箱樑與沿街差異化舊唐樓",34.5,60),
    viaductUnder:camV([Lx(-4.2),9.0,Lz(17.5)],-0.11,1.65,23.0,62,"閣麟街橋底街景（2024-09）：翡翠中心拱門與玻璃幕牆、Silk.／Tommy Yummy／蛇王芬、棕櫚花槽、喉管與冷氣機",25.0,66),
    deck:camV([Lx(-0.2),13.8,Lz(-12.0)],0.01,1.62,22.0,56,"扶梯長廊內部：磨砂乳白弧頂、中樑光管、LED 屏與並行步行梯",24.0,60),
    lyndhurst:camV([Lx(2.2),16.5,Lz(-32.0)],-2.76,1.79,21.2,66,"擺花街折角高架橋（2025-02）：擺花街路牌、兩層綠舖 LINLEE＋淺紫舊樓擺花大廈、藍色祥興 7-Eleven、粉灰紅線天橋透黃頂篷與 LUSH",22.8,70),
    sohoEntry:camV([Lx(-5.2),38.4,Lz(-146.5)],0.470,1.948,7.6,62,"2021 蘇豪些利街 11E 入口正面與守則牌",8.4,66),
    sohoStreet:camV([Lx(-5.0),39.2,Lz(-156.0)],0.14,1.74,13.6,62,"蘇豪些利街斜道（扶梯本體＋淡色簡化周邊體量）",15.0,66),
    soho:camV([Lx(-5.6),64.4,Lz(-218.0)],3.08,1.28,31.2,62,"蘇豪伊利近街與些利街（荷李活道以上採淡色簡化體量帶過）",33.4,66),
    caine:camV([Lx(-8.0),73.2,Lz(-267.8)],1.57,1.53,27.5,62,"堅道跨街扶梯天橋與淡色簡化周邊體量",29.5,66),
    robinson:camV([Lx(-5.0),118.2,Lz(-506.0)],1.24,1.33,21.0,60,"羅便臣道高架天橋、花崗岩擋土牆與老榕休憩平台",22.8,64),
    upper:camV([Lx(-35.2),136.6,Lz(-556.8)],2.82,1.56,9.8,60,"干德道終點站（23E）：米色弧頂拱門與半山綠化",11.0,64),
    roofs:{target:[0,64,0],theta:0.86,phi:0.48,span:540,frameWidth:710,mobile:{target:[0,64,0],theta:0.86,phi:0.50,span:600,frameWidth:580},note:"全線 800 米俯瞰"},
    night:{target:[0,76,0],theta:0.78,phi:0.86,span:540,frameWidth:790,mobile:{target:[0,76,0],theta:0.78,phi:0.88,span:610,frameWidth:650},exposure:1.15,lightScale:[0.14,0.10,0.18],note:"中環半山夜景：800 米連續發光弧頂天幕"}
  };

  const root=done(views);
  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.12:1.0;
    tubeGlow.emissiveIntensity=isNight?3.6:0.85;
    soffitGlow.emissiveIntensity=isNight?3.2:1.45;
    for(const sm of shopMats) sm.emissiveIntensity=isNight?2.2:0.74;
    lanternGlow.emissiveIntensity=isNight?3.6:0.85;
    arrowGreen.emissiveIntensity=isNight?3.2:1.10;
    stopRed.emissiveIntensity=isNight?3.0:1.05;
    lampAmber.emissiveIntensity=isNight?3.8:0.65;
    towerWinGlow.emissiveIntensity=isNight?1.85:0.0;
    polyRoof.emissive.setHex(isNight?0xffe490:0xffe074);
    polyRoof.emissiveIntensity=isNight?1.55:0.56;
    if(nightGroup) nightGroup.visible=isNight;
  };
  return root;
};
