// 中環至半山自動扶梯 · Central–Mid-Levels Escalator (COMPLETE FULL-LENGTH ~800 m SYSTEM)
// Full route from Queen's Road Central (100QRC, south of Central Market) -> Stanley St -> Wellington St ->
// Cochrane St -> Lyndhurst Terrace -> Upper Cochrane St -> Hollywood Rd -> Shelley St (SoHo: Staunton St,
// Elgin St, Caine Rd, Rednaxela Terrace, Mosque St) -> Mosque Junction -> Peel St -> Robinson Rd ->
// Conduit Road Terminus (干德道終點, +135.0 m vertical climb!).
// Centered local metres with heading = 223.3° at [114.1526623, 22.2813648]:
//   Internal coordinates use exact OSM Cochrane-aligned (xOld, zOld) shifted by (OX = +2.5, OZ = +225.5)
//   so the 679 m ribbon spans Z_local in [-340.5, +338.3] symmetrically around (0, 0).
//   Zero overlap with Central Market (cm, zOld >= +113.9), Tai Kwun (taikwun, xOld <= -47.2), or LKF (xOld <= -228).
// Derived from OSM relation/21912378 (54 ways: 5T-7T, 8E-23E), HK LandsD basemap/orthophoto & 2012-2026 Wikimedia photos.
window.buildMidlevelsEscalator=detail=>{
  const kit=window.makeLandmarkParts("midlevels-escalator",detail);
  const {T,far,hk,glass,metal,mat,box,tube,face,body,base,roof,ground,done}=kit;
  const OX=2.5, OZ=225.5;
  const Lx=x=>x+OX, Lz=z=>z+OZ;

  // Wrapper helpers in exact OSM Cochrane-aligned (xOld, y, zOld) coordinates
  const bBox=(g,m,x,y,z,w,h,d)=>box(g,m,Lx(x),y,Lz(z),w,h,d);
  const bCyl=(g,m,x0,y0,z0,x1,y1,z1,r,n=far?7:12)=>{
    const h=Math.abs(y1-y0);
    if(h>0.001) tube(g,m,Lx((x0+x1)/2),(y0+y1)/2,Lz((z0+z1)/2),r,h,r,n);
  };
  const bFace=(g,m,a,b,c,d)=>face(g,m,[Lx(a[0]),a[1],Lz(a[2])],[Lx(b[0]),b[1],Lz(b[2])],[Lx(c[0]),c[1],Lz(c[2])],[Lx(d[0]),d[1],Lz(d[2])]);

  // =========================================================================
  // 1. CONTINUOUS 135 m HILLSIDE ELEVATION PROFILE (HK LandsD + Highways Dept)
  // =========================================================================
  // Ground climbs 0.00 m at Queen's Road Central (100QRC, zOld=+113) to 135.00 m at Conduit Road (zOld=-558.5).
  // Preserves exact +5.85 m Cochrane St slope (zOld=+46 -> -31) shifted +3.40 m above Queen's Rd Central.
  const G_KNOTS=[
    [ 113.0,   0.00], // Queen's Rd Central / 100QRC (~5.5 mPD)
    [  76.0,   1.60], // Stanley St
    [  46.0,   3.40], // Wellington St
    [ -31.0,   9.25], // Lyndhurst Terrace north (+5.85 m Cochrane climb)
    [ -39.0,   9.45], // Lyndhurst Terrace south
    [ -55.0,  11.29], // Upper Cochrane St
    [ -81.2,  17.50], // Old Bailey / Hollywood Rd corner
    [-103.5,  20.50], // Hollywood Rd / Shelley St
    [-123.2,  27.80], // Lower Shelley St (top of 8E/9E)
    [-145.6,  35.80], // Below Staunton St (top of 10E)
    [-164.5,  42.50], // Staunton St crossing (top of 11E)
    [-194.5,  51.50], // Mid Shelley St (top of 12E)
    [-229.0,  61.50], // Elgin St crossing (Swatow Church & 7-Eleven)
    [-258.5,  68.50], // Below Caine Rd (top of 14E)
    [-274.7,  69.00], // Caine Rd arterial roadway under 15E overpass
    [-314.7,  78.50], // Upper Shelley walkway above Caine Rd
    [-344.2,  86.50], // Rednaxela Terrace (top of 16E)
    [-371.5,  93.00], // Jamia Mosque (mid 17E)
    [-407.4, 100.50], // Mosque St crossing (top of 17E/18E)
    [-444.0, 107.00], // Mosque Junction / Peel St
    [-465.1, 111.50], // Fairview Height (top of 20E)
    [-485.0, 112.50], // North base of Robinson Rd stone retaining wall
    [-506.0, 114.50], // Robinson Rd roadway under high overpass
    [-530.0, 126.50], // Mid Robinson-Conduit climb (top of 22E)
    [-558.5, 135.00], // Conduit Rd Terminus (top of 23E) -> EXACT 135.0 m climb!
    [-566.0, 135.30], // Conduit Rd carriageway edge
  ];
  const Z_BREAKS=G_KNOTS.map(k=>k[0]).slice(1,-1).reverse();
  const gY=z=>{
    if(z>=G_KNOTS[0][0]) return G_KNOTS[0][1];
    const last=G_KNOTS[G_KNOTS.length-1];
    if(z<=last[0]) return last[1];
    for(let i=0;i<G_KNOTS.length-1;i++){
      const [z0,y0]=G_KNOTS[i],[z1,y1]=G_KNOTS[i+1];
      if(z>=z1&&z<=z0) return y0+(y1-y0)*(z0-z)/(z0-z1);
    }
    return 0;
  };
  const deckYMain=z=>{
    if(z>=37.7) return 9.05;
    if(z>=-30.85) return 9.05+(37.7-z)*(5.75/68.55);
    return 14.80;
  };

  // =========================================================================
  // 2. CALIBRATED MATERIALS (3 Authentic Escalator Zones + Flanking Heritage)
  // =========================================================================
  const girderGrey=mat(0xc9c3bc,.82,.04);      // Central concrete box girder
  const girderWarm=mat(0xd3c7b4,.80,.04);      // Mid-Levels cream-tiled girder
  const burgundy=mat(0x7c202c,.58,.08);        // Signature Central twin maroon/burgundy stripes
  const taupeStripe=mat(0x6e5d4b,.68,.06);     // Mid-Levels twin dark-taupe girder reveals
  const soffitGrey=mat(0xa8a5a0,.88,.02);
  const whiteTile=mat(0xe7e5df,.56,.06);
  const pierTile=mat(0xb8b8b4,.76,.05);        // Central grey mosaic-tiled piers
  const pierWarm=mat(0xc8bba4,.76,.05);        // Mid-Levels warm beige mosaic piers
  const pierBase=mat(0x8e867c,.84,.04);
  const tealTile=mat(0x4a776c,.68,.06);        // SoHo Shelley St teal-green mosaic entry piers
  const troughTaupe=mat(0x8a867c,.84,.03);     // SoHo Shelley St tiled concrete escalator trough walls
  const canopyEaves=metal(0x3a3f46,.34);       // Central charcoal-slate canopy eaves
  const eavesGreen=metal(0x2d5442,.36);        // SoHo heritage bottle-green canopy eaves & posts
  const eavesTan=metal(0xcbb48e,.38);          // Mid-Levels warm champagne-tan canopy eaves & posts
  const ribChampagne=metal(0x8f8a82,.32);      // Curved steel barrel-vault arch ribs
  const steelSatin=metal(0xb6bcc2,.52);
  const railBronze=metal(0x3c3a39,.34);
  const rubberBlack=mat(0x1b1e22,.82,.04);
  const deckSteel=metal(0x747a80,.48);
  const tileWalk=mat(0x9a8878,.86,.02);
  const tileTerra=mat(0x8c5f50,.84,.02);
  const yellowSafety=mat(0xe2b730,.72,.04);
  const polyRoof=mat(0xeaece9,.28,.04,{transparent:true,opacity:far?0.86:0.68,side:T.DoubleSide});

  // Streets, hillside terrain & masonry retaining walls
  const asphalt=mat(0x4a4e54,.94,.01);
  const concreteRd=mat(0x9b9890,.92,.01);
  const brickPave=mat(0xb4a48e,.90,.01);
  const redSidewalk=mat(0x9c5a4f,.88,.01);
  const granite=mat(0x868a8f,.88,.02);
  const retainStone=mat(0x747570,.90,.02);     // Mid-Levels granite ashlar retaining wall (Robinson Rd!)
  const kerbDark=mat(0x5a636a,.90,.02);        // Architectural warm-slate hillside base plinth
  const contourBand=mat(0x7a8389,.86,.02);     // Stepped 15 m Mid-Levels contour terrace ledges on plinth flanks
  const soilDark=mat(0x3a2f26,.96,.01);
  const leafDark=mat(0x2f5e34,.82,.02);
  const leafLight=mat(0x4b7f42,.80,.02);

  // Architectural facades (Central + SoHo + Mid-Levels)
  const plasterGrey=mat(0xb8b5ae,.86,.02);
  const plasterCream=mat(0xd7d0c2,.86,.02);
  const plasterSage=mat(0x6e9d68,.78,.03);
  const plasterMint=mat(0xadc0b9,.84,.02);
  const plasterBlue=mat(0x6d8aa6,.82,.03);
  const plasterLav=mat(0xb6aebc,.84,.02);
  const plasterPink=mat(0xd39e92,.82,.03);     // Swatow Christian Church rose-pink brick (Elgin St!)
  const plasterPeach=mat(0xd8b498,.84,.02);    // Fairview Height & Mid-Levels warm peach/terracotta
  const plasterTerra=mat(0xa86c5a,.84,.03);    // Mid-Levels red-brown podium & residential tower
  const mosqueGreen=mat(0x7fb59d,.76,.04);     // Jamia Mosque Grade I pale emerald-mint sanctuary
  const bronzeCross=metal(0x6c4c2e,.36);       // Swatow Church tall bronze cross
  const purpleFin=mat(0x664978,.72,.04);
  const limeGreen=mat(0x5eb348,.66,.05);
  const graniteBeige=mat(0xb8aa9a,.78,.04);
  const darkMetal=metal(0x2f353d,.38);
  const voronoiWhite=mat(0xeeeae3,.62,.05);
  const voronoiLouver=metal(0x3a4048,.42);
  const woodSign=mat(0x342116,.68,.06);
  const woodWarm=mat(0x9a6d45,.72,.04);
  const awningRed=mat(0x8e242a,.84,.02);
  const blue1F=mat(0x286fa8,.68,.04);
  const hoardingGrey=mat(0xbec2c6,.86,.02);
  const uraGround=mat(0x52575e,.94,.01);
  const roofDark=mat(0x52575e,.92,.02);
  const roofLight=mat(0x9ca1a7,.90,.02);
  const acWhite=mat(0xd4d8dc,.68,.08);
  const innerDark=mat(0x181c22,.94,.02);

  // Reflective glass (identical names in all 3 tiers; sky reflection dims in night mode)
  const balGlass=glass("mleBalGlass",0x6d8898,.38,14,1.6);
  if(!far){balGlass.transparent=true;balGlass.opacity=0.44;}
  const towerGlass=glass("mleTowerGlass",0x243b4d,.56,68,2.0);
  const winGlass=glass("mleWinGlass",0x283844,.44,36,1.8);
  const shopGlass=glass("mleShopGlass",0x243038,.14,8,1.5);
  if(!far){shopGlass.transparent=true;shopGlass.opacity=0.28;}
  const liftGlass=glass("mleLiftGlass",0x588ba6,.48,14,1.8);
  if(!far){liftGlass.transparent=true;liftGlass.opacity=0.52;}

  // Emissive lighting materials (controlled dynamically in "night" view!)
  const tubeGlow=mat(0xf8fbff,.18,0,{emissive:0xeaf4ff,emissiveIntensity:0.55});
  const soffitGlow=mat(0xfff0d0,.22,0,{emissive:0xffcf78,emissiveIntensity:0.45});
  const shopGlow=mat(0xf9dfb0,.30,0,{emissive:0xf4bc64,emissiveIntensity:0.52});
  const coolShopGlow=mat(0xeef7ff,.26,0,{emissive:0xd4eeff,emissiveIntensity:0.48});
  const lanternGlow=mat(0xffd270,.22,0,{emissive:0xff9c24,emissiveIntensity:0.85});
  const arrowGreen=mat(0x46ff88,.18,0,{emissive:0x18e860,emissiveIntensity:0.92});
  const lampAmber=mat(0xffebb8,.20,0,{emissive:0xffb848,emissiveIntensity:0.55});
  const towerWinGlow=mat(0xffe9bf,.32,0,{emissive:0xf0bd66,emissiveIntensity:0.0});

  // Metric surface textures (active in mapExterior & viewer)
  hk.masonry(pierTile,0.22,0.22,1);
  hk.masonry(pierWarm,0.22,0.22,1);
  hk.masonry(tealTile,0.20,0.20,1);
  hk.masonry(whiteTile,0.25,0.25,1);
  hk.masonry(graniteBeige,1.1,0.55,1);
  hk.masonry(retainStone,1.4,0.75,1);
  hk.masonry(brickPave,0.28,0.16,1);
  hk.masonry(redSidewalk,0.32,0.22,1);
  hk.masonry(plasterGrey,2.4,1.2,1);
  hk.masonry(plasterCream,2.4,1.2,1);
  hk.masonry(plasterBlue,2.2,1.1,1);
  hk.masonry(plasterPink,0.45,0.22,1);
  hk.masonry(tileTerra,0.30,0.30,1);

  const fine=far?null:window.mleDetails(kit,{
    OX,OZ,Lx,Lz,gY,deckYMain,girderGrey,girderWarm,burgundy,taupeStripe,soffitGrey,whiteTile,
    pierTile,pierWarm,pierBase,tealTile,troughTaupe,canopyEaves,eavesGreen,eavesTan,ribChampagne,
    steelSatin,railBronze,rubberBlack,deckSteel,tileWalk,tileTerra,yellowSafety,polyRoof,asphalt,
    concreteRd,brickPave,redSidewalk,granite,retainStone,kerbDark,soilDark,leafDark,leafLight,
    plasterGrey,plasterCream,plasterSage,plasterMint,plasterBlue,plasterLav,plasterPink,plasterPeach,
    plasterTerra,mosqueGreen,bronzeCross,purpleFin,limeGreen,graniteBeige,darkMetal,voronoiWhite,
    voronoiLouver,woodSign,woodWarm,awningRed,blue1F,hoardingGrey,roofDark,roofLight,acWhite,innerDark,
    balGlass,towerGlass,winGlass,shopGlass,liftGlass,tubeGlow,soffitGlow,shopGlow,coolShopGlow,
    lanternGlow,arrowGreen,lampAmber,towerWinGlow
  });

  // =========================================================================
  // 3. INSTANCED BATCHING & GEOMETRY HELPERS (Keeps 800 m map LOD super light!)
  // =========================================================================
  const dummy=new T.Object3D();
  const unitBox=new T.BoxGeometry(1,1,1);
  const unitCyl=new T.CylinderGeometry(1,1,1,far?6:10);
  const batchCols={central:[],soho:[],mid:[]};
  const batchFarRibs=[], batchFarPiers=[], batchFarCaps=[], batchWin=[], batchWinLit=[], batchWinTower=[], batchVaults=[], batchDomes=[];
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

  // Sloped terrain quad automatically subdivided across gY knots
  function slopedQuad(grp,m,x0,x1,z0,z1,dy=0){
    const cuts=[z0,...Z_BREAKS.filter(b=>b>z0+0.01&&b<z1-0.01),z1];
    for(let i=0;i<cuts.length-1;i++){
      const za=cuts[i],zb=cuts[i+1];
      const ya=gY(za)+dy,yb=gY(zb)+dy;
      bFace(grp,m,[x0,ya,za],[x1,ya,za],[x1,yb,zb],[x0,yb,zb]);
    }
  }
  function skirtWall(grp,m,x0,z0,x1,z1,dy=0){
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
      const ya=gY(za)+dy,yb=gY(zb)+dy;
      bFace(grp,m,[xa,0.0,za],[xb,0.0,zb],[xb,yb,zb],[xa,ya,za]);
      // Subtle stepped architectural topographic contour stringcourses every 18 m on tall hillside plinths!
      const hMax=Math.max(ya,yb);
      if(hMax>22&&Math.hypot(xb-xa,zb-za)>8){
        const nx=-(zb-za)/Math.hypot(xb-xa,zb-za), nz=(xb-xa)/Math.hypot(xb-xa,zb-za);
        for(let cy=18;cy<hMax-4;cy+=18){
          if(ya>cy&&yb>cy){
            spanBox(grp,contourBand,xa+nx*0.18,cy,za+nz*0.18,xb+nx*0.18,cy,zb+nz*0.18,0.34,0.45);
          }
        }
      }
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
    // Unit-span (halfSpan=1, rise=1, len=1) circular-arc barrel vault scaled cleanly per span -> batches into 1 draw call!
    const R=1.0, halfAng=Math.PI/2, pos=[], idx=[];
    for(let i=0;i<=segs;i++){
      const a=-halfAng+(2*halfAng)*(i/segs);
      const lx=Math.sin(a), ly=Math.cos(a);
      pos.push(lx,ly,-0.5, lx,ly,0.5);
    }
    for(let i=0;i<segs;i++){const a=i*2,b=a+1,c=a+2,d=a+3;idx.push(a,b,d,a,d,c);}
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setIndex(idx);geo.computeVertexNormals();
    vaultGeos[segs]=geo;
    return geo;
  }
  function barrelVaultRoof(grp,m,x0,y0,z0,x1,y1,z1,halfSpan=1.96,rise=0.52,segs=far?6:12){
    const dx=x1-x0,dy=y1-y0,dz=z1-z0;
    const horiz=Math.hypot(dx,dz),len=Math.hypot(dx,dy,dz);
    pushMat(batchVaults,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,-Math.atan2(dy,horiz),Math.atan2(dx,dz),0,halfSpan,rise,len);
  }
  const lQuad=(pts,dy,m)=>{
    const v=pts.map(([x,z])=>[x,gY(z)+dy,z]);
    bFace(ground,m,v[0],v[1],v[2],v[3]);
  };

  // =========================================================================
  // 4. CONTINUOUS 679 m STEPPED HILLSIDE TERRAIN RIBBON & CROSS STREETS
  // =========================================================================
  // Tight non-rectangular zones hugging the 800 m corridor with ZERO overlap against cm (zOld>=113.9) or taikwun (xOld<=-47.2)!
  // Each zone: [xMin, xMax, zMin, zMax] contiguous along Z from +112.8 down to -566.0
  const TERRAIN_ZONES=[
    [-25.5, 22.0,  53.5, 112.2],  // 100QRC & Stanley St approach (stops cleanly >1.5m south of cm!)
    [-25.5, 18.0, -27.0,  53.5],  // Wellington St & Cochrane St core
    [-39.5, 18.0, -55.0, -27.0],  // Lyndhurst Terrace bend (The Mood, 34-36, Lyndhurst Bldg)
    [-42.0, 21.0,-106.0, -55.0],  // Upper Cochrane & Hollywood Rd overpass (5.2m strictly clear of Tai Kwun!)
    [-28.0, 22.0,-276.0,-106.0],  // SoHo Shelley St climb (Staunton St, Elgin St, Swatow Church, Caine Rd)
    [-28.0, 22.0,-412.0,-276.0],  // Upper Shelley St (Rednaxela Terrace, Jamia Mosque, Mosque St)
    [-26.0, 38.0,-494.0,-412.0],  // Mosque Junction, Peel St bend & Fairview Height
    [-46.0, 30.0,-566.0,-494.0],  // Robinson Rd retaining terrace, 22E-23E climb & Conduit Rd Terminus!
  ];
  for(let i=0;i<TERRAIN_ZONES.length;i++){
    const [x0,x1,z0,z1]=TERRAIN_ZONES[i];
    slopedQuad(ground,granite,x0,x1,z0,z1,0.0);
    // Solid side perimeter skirts down to y = 0.0 (zero floating underside, zero negative Y!)
    skirtWall(ground,kerbDark,x1,z1,x1,z0,0.0);
    skirtWall(ground,kerbDark,x0,z0,x0,z1,0.0);
    if(i===0) skirtWall(ground,kerbDark,x0,z1,x1,z1,0.0);
    if(i===TERRAIN_ZONES.length-1) skirtWall(ground,kerbDark,x1,z0,x0,z0,0.0);
    // Connect step-width transitions cleanly between adjacent terrain zones
    if(i>0){
      const [px0,px1]=TERRAIN_ZONES[i-1];
      if(x0<px0) skirtWall(ground,kerbDark,x0,z1,px0,z1,0.0);
      if(px0<x0) skirtWall(ground,kerbDark,px0,z1,x0,z1,0.0);
      if(x1>px1) skirtWall(ground,kerbDark,px1,z1,x1,z1,0.0);
      if(px1>x1) skirtWall(ground,kerbDark,x1,z1,px1,z1,0.0);
    }
  }

  // --- Key Roadways & Sidewalks across the Full 800 m Corridor ---
  // Queen's Rd Central south sidewalk & Stanley St (z=72..79) & Wellington St (z=39.2..46.8)
  slopedQuad(ground,asphalt,-25.5,22.0,108.5,112.2,0.03);
  slopedQuad(ground,asphalt,-25.5,22.0,72.0,79.0,0.03);
  slopedQuad(ground,asphalt,-25.5,18.0,39.2,46.8,0.03);
  slopedQuad(ground,granite,-25.5,18.0,37.4,39.2,0.14);
  slopedQuad(ground,granite,-25.5,18.0,46.8,48.4,0.14);
  // Cochrane St full corridor (z=-29..109)
  slopedQuad(ground,asphalt,1.6,7.2,37.4,108.5,0.04);
  slopedQuad(ground,asphalt,1.8,7.4,-29.0,37.4,0.04);
  slopedQuad(ground,brickPave,-8.4,1.8,-26.0,108.5,0.13);
  // Gage St, Lyndhurst Terrace (diagonal), Upper Cochrane & Hollywood Road (diagonal)
  slopedQuad(ground,asphalt,4.5,18.0,-31.8,-26.8,0.04);
  lQuad([[-39.5,-25.0],[-39.5,-31.6],[18.0,-42.2],[18.0,-35.6]],0.05,concreteRd);
  lQuad([[-39.5,-23.0],[-39.5,-25.0],[18.0,-35.6],[18.0,-33.6]],0.17,redSidewalk);
  lQuad([[-39.5,-31.6],[-39.5,-33.8],[18.0,-44.4],[18.0,-42.2]],0.17,redSidewalk);
  lQuad([[-16.8,-44.5],[-41.5,-81.5],[-33.0,-85.5],[-7.8,-44.5]],0.06,brickPave);
  lQuad([[-42.0,-79.0],[-42.0,-87.5],[21.0,-105.5],[21.0,-97.0]],0.05,asphalt); // Hollywood Road!
  // Shelley Street steep pedestrian stair/alley alongside SoHo escalators (z=-410..-104)
  slopedQuad(ground,brickPave,-10.5,2.5,-409.0,-104.0,0.06);
  // SoHo Cross Streets: Staunton St (-168..-161), Elgin St (-234..-226), Caine Rd (-274..-261), Rednaxela Ter (-348..-342), Mosque St (-414..-406)
  slopedQuad(ground,asphalt,-28.0,22.0,-168.0,-161.5,0.05);
  slopedQuad(ground,asphalt,-28.0,22.0,-234.0,-226.5,0.05);
  slopedQuad(ground,asphalt,-28.0,22.0,-275.0,-261.0,0.05);
  slopedQuad(ground,concreteRd,-4.0,22.0,-347.5,-342.0,0.06);
  slopedQuad(ground,asphalt,-28.0,22.0,-413.5,-406.5,0.05);
  // Mosque Junction & Peel St (-450..-440), Robinson Rd (-507..-494), Conduit Rd (-566..-556)
  slopedQuad(ground,asphalt,-26.0,38.0,-450.0,-441.0,0.05);
  slopedQuad(ground,asphalt,-46.0,30.0,-507.5,-494.5,0.05);
  slopedQuad(ground,asphalt,-46.0,30.0,-566.0,-556.5,0.05);
  // Steep Mid-Levels open stepped pedestrian corridor alongside 22E & 23E
  lQuad([[-22.0,-506.0],[-39.0,-558.5],[-30.5,-558.5],[-14.0,-506.0]],0.08,brickPave);

  // Iconic Mid-Levels Granite Ashlar Retaining Walls (Robinson Road + Mosque Junction pocket rest plaza, 12/13_robinson!)
  // Massive granite stone retaining wall along south edge of Robinson Rd supporting the upper hillside & cascading staircase!
  bBox(ground,retainStone,-12.0,gY(-505.0)+3.8,-506.8,56.0,8.2,1.6);
  bBox(ground,granite,-12.0,gY(-505.0)+8.0,-506.8,56.4,0.35,1.9);
  // Landscaped pocket rest terrace tucked right beside Robinson Road bridge (12_robinson_bridge.jpg!)
  bBox(ground,retainStone,19.5,gY(-494.0)+2.6,-492.0,11.5,5.8,10.5);
  bBox(ground,brickPave,19.5,gY(-494.0)+5.58,-492.0,11.2,0.16,10.2);

  // =========================================================================
  // 5. FULL 800 m CONTINUOUS ESCALATOR, TRAVELATOR, VIADUCT & CANOPY SYSTEM
  // =========================================================================
  // All 29 sequential OSM segments from Queen's Rd Central (100QRC) to Conduit Road Terminus (23E):
  // [x0, y0, z0, x1, y1, z1, kind, zone, ref]
  //   kind: "bridge" | "travel" | "escal" | "cross" (open street-level zebra crosswalk)
  //   zone: "central" (burgundy/charcoal) | "soho" (bottle-green/taupe trough) | "mid" (champagne-tan/beige)
  const viaductSpans=[
    [  0.0,   5.60,  112.0,   -0.4,   5.65,  109.6, "bridge", "central", "QRC"],
    [ -0.4,   5.65,  109.6,   -0.2,   9.05,   47.4, "travel", "central", "5T"],
    [ -0.2,   9.05,   47.4,    0.0,   9.05,   37.7, "bridge", "central", "Well"],
    [  0.0,   9.05,   37.7,    0.0,  14.80,  -30.85,"travel", "central", "6T"],
    [  0.0,  14.80,  -30.85, -11.95, 15.08,  -44.84,"bridge", "central", "Lynd"],
    [-11.95, 15.08,  -44.84, -38.0,  23.20,  -81.2, "travel", "central", "7T"],
    [-38.0,  23.20,  -81.2,   -3.8,  25.80, -103.5, "bridge", "central", "Holly"],
    [ -3.8,  25.80, -103.5,   -4.8,  29.20, -123.2, "escal",  "soho",    "8E/9E"],
    [ -4.8,  29.20, -123.2,   -4.9,  36.80, -145.6, "escal",  "soho",    "10E"],
    [ -4.9,  36.80, -145.6,   -5.1,  42.08, -163.0, "escal",  "soho",    "11E"],
    [ -5.1,  42.08, -163.0,   -5.1,  43.38, -167.2, "cross",  "soho",    "Stau"],
    [ -5.1,  43.38, -167.2,   -6.0,  52.30, -193.5, "escal",  "soho",    "12E"],
    [ -6.0,  52.30, -193.5,   -6.7,  61.18, -227.6, "escal",  "soho",    "13E"],
    [ -6.7,  61.18, -227.6,   -6.7,  62.48, -232.8, "cross",  "soho",    "Elgn"],
    [ -6.7,  62.48, -232.8,   -8.6,  69.60, -256.5, "escal",  "soho",    "14E"],
    [ -8.6,  69.60, -256.5,   -7.3,  74.90, -274.7, "escal",  "soho",    "15E"],
    [ -7.3,  74.90, -274.7,   -4.5,  79.30, -314.7, "bridge", "soho",    "Caine"],
    [ -4.5,  79.30, -314.7,   -3.7,  87.30, -344.2, "escal",  "soho",    "16E"],
    [ -3.7,  87.30, -344.2,   -3.1,  93.80, -368.8, "escal",  "soho",    "17Ea"],
    [ -3.1,  93.80, -368.8,   -2.3, 100.46, -406.8, "escal",  "soho",    "17Eb"],
    [ -2.3, 100.46, -406.8,   -0.7, 101.48, -412.4, "cross",  "mid",     "Mosq"],
    [ -0.7, 101.48, -412.4,   15.9, 112.20, -440.2, "escal",  "mid",     "19E"],
    [ 15.9, 112.20, -440.2,   28.5, 113.20, -449.0, "bridge", "mid",     "MJct"],
    [ 28.5, 113.20, -449.0,   24.4, 116.50, -465.1, "escal",  "mid",     "20E"],
    [ 24.4, 116.50, -465.1,   18.2, 118.40, -485.0, "escal",  "mid",     "21E"],
    [ 18.2, 118.40, -485.0,   13.6, 118.80, -507.4, "bridge", "mid",     "RobN"],
    [ 13.6, 118.80, -507.4,  -19.6, 119.50, -505.5, "bridge", "mid",     "RobS"],
    [-19.6, 119.50, -505.5,  -26.6, 127.40, -530.0, "escal",  "mid",     "22E"],
    [-26.6, 127.40, -530.0,  -35.2, 135.20, -558.3, "escal",  "mid",     "23E"],
  ];

  // Build every viaduct / hillside escalator / crosswalk span with authentic zone colors & InstancedMesh columns!
  for(const [x0,y0,z0,x1,y1,z1,kind,zone,ref] of viaductSpans){
    const dx=x1-x0,dy=y1-y0,dz=z1-z0;
    const horiz=Math.hypot(dx,dz);
    const ux=dx/horiz,uz=dz/horiz,rx=-uz,rz=ux;
    const yaw=Math.atan2(dx,dz),pitch=-Math.atan2(dy,horiz);

    // Open street-level crosswalks (Staunton St, Elgin St, Mosque St) — tilted flush along hillside street slope!
    if(kind==="cross"){
      const xm=(x0+x1)/2, za=Math.max(z0,z1)-0.6, zb=Math.min(z0,z1)+0.6;
      const nBars=(ref==="Elgn")?7:5, xSpan=(ref==="Elgn")?8.2:4.6, xStart=(ref==="Elgn")?-9.8:xm-xSpan/2;
      for(let i=0;i<nBars;i++){
        const bx=xStart+(nBars>1?xSpan*(i/(nBars-1)):0);
        spanBox(ground,whiteTile,bx,gY(za)+0.09,za,bx,gY(zb)+0.09,zb,0.52,0.04);
      }
      continue;
    }

    const isCentral=(zone==="central"), isSoho=(zone==="soho"), isMid=(zone==="mid");
    const isViaduct=isCentral||ref==="15E"||ref==="Caine"||ref==="19E"||ref==="MJct"||ref==="20E"||ref==="21E"||ref==="RobN"||ref==="RobS";
    const halfW=isViaduct?2.06:1.38; // Elevated viaducts 4.12 m wide (escalator+walkway); hillside SoHo/22E-23E escalator bays 2.76 m wide alongside street steps!
    const gMat=isMid?girderWarm:girderGrey;
    const stripeMat=isMid?taupeStripe:burgundy;
    const eaveMat=isSoho?eavesGreen:(isMid?eavesTan:canopyEaves);
    const colBucket=batchCols[zone];

    if(isViaduct){
      // Elevated concrete box girder + recessed soffit + twin signature horizontal reveal stripes!
      spanBox(body,gMat,x0,y0-0.43,z0,x1,y1-0.43,z1,halfW*2,0.86);
      spanBox(body,soffitGrey,x0,y0-0.87,z0,x1,y1-0.87,z1,halfW*2-0.20,0.04);
      for(const side of [-1,1]){
        const ox=side*rx*(halfW+0.015),oz=side*rz*(halfW+0.015);
        spanBox(body,stripeMat,x0+ox,y0-0.19,z0+oz,x1+ox,y1-0.19,z1+oz,0.045,0.095);
        spanBox(body,stripeMat,x0+ox,y0-0.67,z0+oz,x1+ox,y1-0.67,z1+oz,0.045,0.095);
        const cx=side*rx*(halfW-0.08),cz=side*rz*(halfW-0.08);
        spanBox(body,whiteTile,x0+cx,y0+0.07,z0+cz,x1+cx,y1+0.07,z1+cz,0.20,0.14);
      }
    }else{
      // Street-grounded hillside escalator concrete trough (dynamically grounded down to gY(z) at EVERY metre — zero floating gaps!)
      const troughMat=isMid?girderWarm:troughTaupe;
      const g0=Math.max(0.0,gY(z0)-0.30), g1=Math.max(0.0,gY(z1)-0.30);
      const t0=y0+0.15, t1=y1+0.15;
      // Solid grounded trapezoidal trough stem wall matching exact hillside slope gY(z)
      for(const side of [-1,1]){
        const ox=side*rx*halfW, oz=side*rz*halfW;
        if(side>0) bFace(body,troughMat,[x0+ox,g0,z0+oz],[x1+ox,g1,z1+oz],[x1+ox,t1,z1+oz],[x0+ox,t0,z0+oz]);
        else bFace(body,troughMat,[x1+ox,g1,z1+oz],[x0+ox,g0,z0+oz],[x0+ox,t0,z0+oz],[x1+ox,t1,z1+oz]);
      }
      bFace(body,troughMat,[x0-rx*halfW,g0,z0-rz*halfW],[x0+rx*halfW,g0,z0+rz*halfW],[x0+rx*halfW,t0,z0+rz*halfW],[x0-rx*halfW,t0,z0-rz*halfW]);
      bFace(body,troughMat,[x1+rx*halfW,g1,z1+rz*halfW],[x1-rx*halfW,g1,z1-rz*halfW],[x1-rx*halfW,t1,z1-rz*halfW],[x1+rx*halfW,t1,z1+rz*halfW]);
      bFace(body,troughMat,[x0-rx*halfW,t0,z0-rz*halfW],[x0+rx*halfW,t0,z0+rz*halfW],[x1+rx*halfW,t1,z1+rz*halfW],[x1-rx*halfW,t1,z1-rz*halfW]);
      for(const side of [-1,1]){
        const cx=side*rx*(halfW-0.09),cz=side*rz*(halfW-0.09);
        spanBox(body,troughMat,x0+cx,y0+0.54,z0+cz,x1+cx,y1+0.54,z1+cz,0.22,0.96);
        spanBox(body,whiteTile,x0+cx,y0+1.04,z0+cz,x1+cx,y1+1.04,z1+cz,0.25,0.08);
      }
    }

    // Longitudinal canopy eaves beams & outer guardrails
    const eOff=halfW-0.08;
    for(const side of [-1,1]){
      const ex=side*rx*eOff,ez=side*rz*eOff;
      spanBox(body,eaveMat,x0+ex,y0+2.54,z0+ez,x1+ex,y1+2.54,z1+ez,0.18,0.34);
      if(isViaduct){
        const gx=side*rx*(halfW-0.16),gz=side*rz*(halfW-0.16);
        spanBox(body,steelSatin,x0+gx,y0+1.12,z0+gz,x1+gx,y1+1.12,z1+gz,0.07,0.06);
        spanBox(body,railBronze,x0+gx,y0+0.62,z0+gz,x1+gx,y1+0.62,z1+gz,0.05,0.08);
        if(far) spanBox(body,railBronze,x0+gx,y0+0.86,z0+gz,x1+gx,y1+0.86,z1+gz,0.04,0.44);
      }
    }

    // Deck surface: bridge walkway vs dual-lane viaduct vs single-lane hillside escalator
    if(kind==="bridge"){
      spanBox(body,tileWalk,x0,y0+0.02,z0,x1,y1+0.02,z1,halfW*2-0.42,0.04);
      for(const side of [-1,1]){
        spanBox(body,tileTerra,x0+side*rx*(halfW-0.41),y0+0.03,z0+side*rz*(halfW-0.41),x1+side*rx*(halfW-0.41),y1+0.03,z1+side*rz*(halfW-0.41),0.32,0.04);
      }
    }else if(isViaduct){
      spanBox(body,tileWalk,x0+rx*0.95,y0+0.03,z0+rz*0.95,x1+rx*0.95,y1+0.03,z1+rz*0.95,1.76,0.06);
      spanBox(body,tileTerra,x0+rx*1.68,y0+0.045,z0+rz*1.68,x1+rx*1.68,y1+0.045,z1+rz*1.68,0.28,0.05);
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
      // Single-lane hillside escalator deck inside concrete trough (Shelley St & 22E-23E)
      spanBox(body,deckSteel,x0,y0+0.12,z0,x1,y1+0.12,z1,1.18,0.22);
      for(const bOff of [-0.62,0.62]){
        const bx=rx*bOff,bz=rz*bOff;
        spanBox(body,steelSatin,x0+bx,y0+0.24,z0+bz,x1+bx,y1+0.24,z1+bz,0.14,0.28);
        spanBox(body,balGlass,x0+bx,y0+0.64,z0+bz,x1+bx,y1+0.64,z1+bz,0.04,0.48);
        spanBox(body,rubberBlack,x0+bx,y0+0.94,z0+bz,x1+bx,y1+0.94,z1+bz,0.09,0.06);
      }
    }

    // Translucent curved barrel-vault polycarbonate skylight canopy + central lighting spine!
    const vaultSpan=isViaduct?1.98:1.32, vaultRise=isViaduct?0.52:0.38;
    barrelVaultRoof(roof,polyRoof,x0,y0+2.64,z0,x1,y1+2.64,z1,vaultSpan,vaultRise,far?5:12);
    spanBox(roof,eaveMat,x0,y0+2.64+vaultRise-0.16,z0,x1,y1+2.64+vaultRise-0.16,z1,0.26,0.14);
    spanBox(roof,tubeGlow,x0,y0+2.64+vaultRise-0.24,z0,x1,y1+2.64+vaultRise-0.24,z1,0.14,0.05);

    // Instanced canopy columns + far-LOD transverse arch bars (massive draw-call savings across 800 m!)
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

    // Teal-green mosaic entrance piers at SoHo street portals (06_shelley_elgin_2023.jpg & 07_shelley_church_2025.jpg!)
    if(isSoho&&!isViaduct&&(ref==="11E"||ref==="12E"||ref==="13E"||ref==="14E"||ref==="16E"||ref==="17Eb")){
      for(const side of [-1,1]){
        for(const endT of [0,1]){
          const ex=x0+dx*endT+side*rx*(halfW-0.08),ey=y0+dy*endT,ez=z0+dz*endT+side*rz*(halfW-0.08);
          bCyl(body,tealTile,ex,Math.max(0.0,gY(ez)-0.2),ez,ex,ey+2.42,ez,0.17,far?6:10);
        }
      }
    }
  }

  // Smooth corner hub domes at ALL major bends along the 800 m ribbon!
  const hubDomeGeo=new T.SphereGeometry(2.04,far?8:16,far?4:8,0,Math.PI*2,0,Math.PI/2);
  const hubNodes=[
    [  0.0,  5.62, 109.6, "central", 2.60], // 100QRC Queen's Rd Central Octagonal Arrival Atrium Dome (01_qrc_entrance.jpg!)
    [  0.0, 14.80, -30.85,"central", 2.04], // Lyndhurst Terrace north bend
    [-11.95,15.08, -44.84,"central", 2.04], // Lyndhurst Terrace south bend
    [-38.0, 23.20, -81.2, "central", 2.10], // Hollywood Rd / Old Bailey corner bend
    [ -3.8, 25.80,-103.5, "central", 2.04], // Hollywood Rd / Shelley St entry hub
    [ 15.9,112.20,-440.2, "mid",     2.04], // Mosque Junction bend
    [ 28.5,113.20,-449.0, "mid",     2.04], // Peel St / Mosque Junction bend
    [ 13.6,118.80,-507.4, "mid",     2.08], // Robinson Rd high overpass west corner
    [-19.6,119.50,-505.5, "mid",     2.08], // Robinson Rd high overpass east corner
  ];
  for(const [hx,hy,hz,zone,rad] of hubNodes){
    const gm=zone==="mid"?girderWarm:girderGrey, em=zone==="mid"?eavesTan:canopyEaves;
    const sc=rad/2.04;
    bCyl(body,gm,hx,hy-0.86,hz,hx,hy,hz,rad+0.06,far?8:16);
    bCyl(body,tileWalk,hx,hy,hz,hx,hy+0.04,hz,rad-0.06,far?8:16);
    bCyl(roof,em,hx,hy+2.42,hz,hx,hy+2.68,hz,rad+0.04,far?8:16);
    pushMat(batchDomes,hx,hy+2.65,hz,0,0,0,sc,0.28*sc,sc);
  }
  // 100QRC arrival atrium perimeter steel columns (01_qrc_entrance.jpg!)
  for(let k=0;k<6;k++){
    const a=k*Math.PI/3;
    pushMat(batchCols.central,Math.cos(a)*2.48,5.62+1.26,109.6+Math.sin(a)*2.48,0,0,0,0.085,2.45,0.085);
  }

  // Far-LOD Conduit Road Terminus Portal placeholder (replaced by Blender mleConduitPortal in close/viewer!)
  if(far){
    const cx=-35.2,cy=135.0,cz=-558.3;
    bBox(body,pierWarm,cx-1.15,cy+1.35,cz,0.48,2.70,0.48);
    bBox(body,pierWarm,cx+1.15,cy+1.35,cz,0.48,2.70,0.48);
    bBox(roof,eavesTan,cx,cy+2.85,cz,2.80,0.46,1.25);
  }

  // =========================================================================
  // 6. VIADUCT SUPPORT PIERS (Instanced far-LOD + Blender mleViaductPier in close!)
  // =========================================================================
  // [xOld, pyTop (girder soffit Y), zOld, yaw, zone]
  const pierCoords=[
    // Lower Central (100QRC -> Stanley St -> Wellington St)
    [ -0.2,  5.68-0.86, 108.2, 0.0,  "central"],
    [ -0.3,  6.40-0.86,  93.0, 0.0,  "central"],
    [ -0.3,  7.25-0.86,  79.8, 0.0,  "central"], // North of Stanley St
    [ -0.3,  7.70-0.86,  70.5, 0.0,  "central"], // South of Stanley St (04_stanley_2025.jpg!)
    [ -0.2,  8.45-0.86,  57.5, 0.0,  "central"],
    // Cochrane St & Lyndhurst Terrace Core (exact preserved positions!)
    [  0.0,  9.05-0.86,  48.2, 0.0,  "central"],
    [  0.0,  9.05-0.86,  37.2, 0.0,  "central"],
    [  0.0,  deckYMain(24.0)-0.86,  24.0, 0.0, "central"],
    [  0.0,  deckYMain(10.0)-0.86,  10.0, 0.0, "central"],
    [  0.0,  deckYMain(-4.5)-0.86,  -4.5, 0.0, "central"],
    [  0.0,  deckYMain(-18.5)-0.86,-18.5, 0.0, "central"],
    [  0.0,  14.80-0.86, -30.2, 0.35, "central"],
    [-11.95, 15.08-0.86, -44.5, 0.68, "central"],
    // Upper Cochrane & Hollywood Road Overpass (7T & Holly)
    [-21.0,  17.90-0.86, -57.5, 0.62, "central"],
    [-31.5,  21.20-0.86, -72.0, 0.62, "central"],
    [-37.8,  23.20-0.86, -81.2, 1.00, "central"], // Hollywood Rd / Old Bailey corner pier
    [-22.0,  24.40-0.86, -91.5, 1.00, "central"], // Hollywood Rd north side pier
    [ -6.5,  25.60-0.86,-101.8, 1.00, "central"], // Hollywood Rd / Shelley St corner pier
    // Caine Road High Overpass (15E / Caine)
    [ -7.4,  74.90-0.86,-274.2, 0.06, "central"],
    [ -6.1,  77.00-0.86,-294.0, 0.06, "central"],
    // Mid-Levels Elevated Spans (Mosque Junction, Peel St, Fairview Height, Robinson Rd Overpass!)
    [ 15.9, 112.20-0.86,-440.2, 0.55, "mid"],
    [ 28.2, 113.20-0.86,-449.0, 0.95, "mid"],
    [ 18.2, 118.40-0.86,-485.0, 0.28, "mid"],
    [ 13.6, 118.80-0.86,-507.0, 1.50, "mid"], // Robinson Rd west pier
    [ -3.0, 119.15-0.86,-506.3, 1.50, "mid"], // Robinson Rd mid pier
    [-19.2, 119.50-0.86,-505.5, 1.50, "mid"], // Robinson Rd east pier
  ];
  for(const [px,pyTop,pz,yaw,zone] of pierCoords){
    const yg=gY(pz), yColBot=Math.max(0.0,yg-0.08);
    // Grounded pedestal extending up to meet Blender mleViaductPier shaft (-4.72 m below soffit) cleanly!
    const pedTop=Math.max(yg+1.08,pyTop-4.55);
    bCyl(base,pierBase,px,yColBot,pz,px,pedTop,pz,0.60,far?7:14);
    bCyl(base,whiteTile,px,yg+1.08,pz,px,yg+1.17,pz,0.64,far?7:14);
    if(far){
      const shH=Math.max(0.6,pyTop-yg-0.95);
      pushMat(batchFarPiers,px,yg+0.95+shH/2,pz,0,yaw,0,0.52,shH,0.52);
      pushMat(batchFarCaps,px,pyTop-0.38,pz,0,yaw,0,2.20,0.76,1.28);
    }
  }

  // =========================================================================
  // 7. COVERED EXIT STAIRCASES & ACCESSIBLE GLASS ELEVATOR (Full System!)
  // =========================================================================
  function buildExitStair(x0,y0,z0,x1,y1,z1,zone,nStepsFar=6,nStepsClose=16){
    const gm=zone==="mid"?girderWarm:girderGrey;
    const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz),rx=-dz/len,rz=dx/len;
    spanBox(body,gm,x0,y0-0.32,z0,x1,y1-0.22,z1,2.20,0.62);
    for(const side of [-1,1]){
      const ox=side*rx*1.04,oz=side*rz*1.04;
      spanBox(body,steelSatin,x0+ox,y0+1.00,z0+oz,x1+ox,y1+1.06,z1+oz,0.07,0.07);
      spanBox(body,railBronze,x0+ox,y0+0.52,z0+oz,x1+ox,y1+0.56,z1+oz,0.05,0.54);
    }
    barrelVaultRoof(roof,polyRoof,x0,y0+2.30,z0,x1,y1+2.48,z1,1.12,0.34,far?5:10);
    for(const t of [0.12,0.50,0.88]){
      const cx=x0+dx*t,cz=z0+dz*t,cy=y0+(y1-y0)*t;
      for(const side of [-1,1]){
        const px=cx+side*rx*1.02,pz=cz+side*rz*1.02;
        bCyl(body,steelSatin,px,Math.max(0.0,gY(pz)-0.05),pz,px,cy+2.42,pz,0.06,far?6:10);
      }
    }
    const ns=far?nStepsFar:nStepsClose;
    for(let i=0;i<ns;i++){
      const t=(i+0.5)/ns;
      bBox(body,tileTerra,x0+dx*t,y0+(y1-y0)*t+0.06,z0+dz*t,1.94,0.16,0.52);
    }
  }
  // A. 100QRC / Stanley St lower exit staircase (east side of 100QRC atrium)
  spanBox(body,girderGrey,0.0,5.10,109.8,3.6,5.10,109.8,2.20,0.72);
  buildExitStair(3.6,5.50,109.2, 4.2,gY(96.5),96.5,"central",6,16);
  // B. Wellington St SE exit staircase (Ser Wong Fun view!)
  spanBox(body,girderGrey,0.0,8.65,37.7,-4.6,8.65,37.7,2.45,0.78);
  spanBox(body,tileWalk,0.0,9.06,37.7,-4.6,9.06,37.7,2.20,0.05);
  spanBox(roof,polyRoof,0.0,11.75,37.7,-4.6,11.75,37.7,2.30,0.14);
  buildExitStair(-3.6,9.05,36.8, -3.6,gY(23.5),23.5,"central",7,20);
  // C. Lyndhurst Terrace exit staircase & accessible glass elevator
  buildExitStair(-2.6,14.80,-30.5, -5.2,gY(-23.0),-21.8,"central",6,16);
  {
    const yElBot=gY(-42.2);
    bBox(body,girderGrey,-14.6,yElBot+3.05,-42.2,2.30,6.1,2.30);
    bBox(body,liftGlass,-14.6,yElBot+3.4,-41.02,1.60,3.1,0.08);
    bBox(body,liftGlass,-14.6,yElBot+3.4,-43.38,1.60,3.1,0.08);
    bBox(body,liftGlass,-13.42,yElBot+3.4,-42.2,0.08,3.1,1.60);
    bBox(body,liftGlass,-15.78,yElBot+3.4,-42.2,0.08,3.1,1.60);
    bBox(body,darkMetal,-14.6,yElBot+5.3,-41.02,1.68,1.10,0.10);
    bBox(body,darkMetal,-13.41,yElBot+5.3,-42.2,0.10,1.10,1.68);
    bBox(body,steelSatin,-14.6,yElBot+1.15,-40.98,1.15,2.20,0.08);
    bBox(body,steelSatin,-14.6,yElBot+2.65,-40.32,2.15,0.12,1.30);
    bBox(body,liftGlass,-14.6,yElBot+2.72,-40.32,2.04,0.04,1.20);
    spanBox(body,girderGrey,-11.95,14.65,-44.4,-14.6,14.65,-42.2,2.10,0.74);
  }
  // D. Caine Road covered exit staircase descending from 15E overpass down to Caine Road
  buildExitStair(-9.8,74.80,-274.2, -13.5,gY(-263.0),-263.0,"soho",5,14);
  // E. Iconic Robinson Road cascading stone-wall covered exit staircase (way/817778696, 13_robinson_stairs.jpg!)
  buildExitStair(-16.5,119.40,-502.5, 3.2,gY(-502.0),-501.5,"mid",7,20);

  // =========================================================================
  // 8. FLANKING ARCHITECTURE: COCHRANE CORE + LOWER CENTRAL + SOHO + MID-LEVELS
  // =========================================================================
  function buildBlock(x0,x1,z0,z1,yBase,h,wallMat,roofMat,parapetH=0.85){
    const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,yTop=yBase+h;
    // Ground cleanly below lowest slope corner so ZERO corners ever float!
    const yBot=Math.max(0.0,Math.min(yBase,gY(z0),gY(z1))-0.65),hTot=yTop-yBot;
    bBox(body,wallMat,cx,yBot+hTot/2,cz,w,hTot,d);
    bBox(roof,roofMat,cx,yTop+0.05,cz,Math.max(0.5,w-0.45),0.10,Math.max(0.5,d-0.45));
    const pt=0.26;
    bBox(roof,wallMat,cx,yTop+parapetH/2,cz+d/2-pt/2,w,parapetH,pt);
    bBox(roof,wallMat,cx,yTop+parapetH/2,cz-d/2+pt/2,w,parapetH,pt);
    bBox(roof,wallMat,cx-w/2+pt/2,yTop+parapetH/2,cz,pt,parapetH,d);
    bBox(roof,wallMat,cx+w/2-pt/2,yTop+parapetH/2,cz,pt,parapetH,d);
    return {cx,cz,w,d,yBase,yTop};
  }

  // Instanced ribbon window row (zero draw-call bloat across 800 m!)
  function winRow(faceDir,a0,a1,fixedCoord,yBot,wH,cols,frameMat,gType="win"){
    const span=a1-a0,yc=yBot+wH/2,step=span/cols;
    const isZ=(faceDir==="Z+"||faceDir==="Z-"), sgn=(faceDir==="Z+"||faceDir==="X+")?1:-1;
    const bucket=gType==="lit"?batchWinLit:(gType==="tower"?batchWinTower:batchWin);
    for(let i=0;i<cols;i++){
      const c=a0+(i+0.5)*step,ww=step*0.72;
      if(isZ){
        pushMat(bucket,c,yc,fixedCoord+sgn*0.045,0,0,0,ww,wH,0.06);
        if(!far&&frameMat){
          bBox(body,frameMat,c,yBot+wH+0.04,fixedCoord+sgn*0.075,ww+0.08,0.07,0.10);
          bBox(body,frameMat,c,yBot-0.04,fixedCoord+sgn*0.085,ww+0.10,0.07,0.12);
        }
      }else{
        pushMat(bucket,fixedCoord+sgn*0.045,yc,c,0,0,0,0.06,wH,ww);
        if(!far&&frameMat){
          bBox(body,frameMat,fixedCoord+sgn*0.075,yBot+wH+0.04,c,0.10,0.07,ww+0.08);
          bBox(body,frameMat,fixedCoord+sgn*0.085,yBot-0.04,c,0.12,0.07,ww+0.10);
        }
      }
    }
  }

  // Glowing ground-floor shopfront with authentic mullions, transom & recessed interior
  function shopFront(faceDir,a0,a1,fixedCoord,yBot,h,frameMat,glowMat=shopGlow,gMat=shopGlass){
    const span=a1-a0,mid=(a0+a1)/2,yc=yBot+h/2;
    const isZ=(faceDir==="Z+"||faceDir==="Z-"), sgn=(faceDir==="Z+"||faceDir==="X+")?1:-1;
    const cols=Math.max(2,Math.round(span/1.75));
    if(isZ){
      bBox(body,glowMat,mid,yc,fixedCoord+sgn*0.025,span-0.18,h-0.16,0.04);
      if(!far){
        bBox(body,woodWarm,mid,yBot+0.68,fixedCoord+sgn*0.055,span-0.30,0.72,0.03);
        bBox(body,innerDark,mid,yBot+h*0.84,fixedCoord+sgn*0.05,span-0.22,h*0.24,0.03);
      }
      bBox(body,gMat,mid,yc,fixedCoord+sgn*0.095,span-0.14,h-0.12,0.03);
      bBox(body,frameMat,mid,yBot+h-0.04,fixedCoord+sgn*0.12,span+0.04,0.12,0.14);
      bBox(body,frameMat,mid,yBot+0.05,fixedCoord+sgn*0.11,span+0.04,0.10,0.12);
      if(!far){
        bBox(body,frameMat,mid,yBot+h*0.72,fixedCoord+sgn*0.115,span-0.08,0.07,0.08);
        for(let i=0;i<=cols;i++){
          const mx=a0+span*(i/cols);
          bBox(body,frameMat,mx,yc,fixedCoord+sgn*0.115,(i===0||i===cols)?0.12:0.07,h,0.10);
        }
      }
    }else{
      bBox(body,glowMat,fixedCoord+sgn*0.025,yc,mid,0.04,h-0.16,span-0.18);
      if(!far){
        bBox(body,woodWarm,fixedCoord+sgn*0.055,yBot+0.68,mid,0.03,0.72,span-0.30);
        bBox(body,innerDark,fixedCoord+sgn*0.05,yBot+h*0.84,mid,0.03,h*0.24,span-0.22);
      }
      bBox(body,gMat,fixedCoord+sgn*0.095,yc,mid,0.03,h-0.12,span-0.14);
      bBox(body,frameMat,fixedCoord+sgn*0.12,yBot+h-0.04,mid,0.14,0.12,span+0.04);
      bBox(body,frameMat,fixedCoord+sgn*0.11,yBot+0.05,mid,0.12,0.10,span+0.04);
      if(!far){
        bBox(body,frameMat,fixedCoord+sgn*0.115,yBot+h*0.72,mid,0.08,0.07,span-0.08);
        for(let i=0;i<=cols;i++){
          const mz=a0+span*(i/cols);
          bBox(body,frameMat,fixedCoord+sgn*0.115,yc,mz,0.10,h,(i===0||i===cols)?0.12:0.07);
        }
      }
    }
  }

  // --- SECTION I: LOWER CENTRAL (Queen's Rd Central 100QRC & Stanley Street, zOld = +53..+112) ---
  {
    // 100QRC (100 Queen's Road Central — sleek dark-glass/granite commercial podium + 22F tower east of QRC atrium!)
    const y100=gY(96.0);
    buildBlock(-24.8,-8.5,80.0,109.5,y100,13.5,darkMetal,roofDark,0.85);
    shopFront("X+",82.0,108.0,-8.5,y100+0.15,4.2,darkMetal,coolShopGlow);
    shopFront("Z+",-23.5,-9.5,109.5,y100+0.15,4.2,darkMetal,coolShopGlow);
    buildBlock(-24.2,-9.5,82.0,107.5,y100+13.5,58.0,darkMetal,roofDark,1.2);
    for(let fl=0;fl<16;fl++){
      const fy=y100+15.0+fl*3.4, gt=(fl%3===1)?"lit":"tower";
      winRow("X+",83.5,106.0,-9.5,fy,2.1,5,null,gt);
      winRow("Z+",-23.2,-10.5,107.5,fy,2.1,4,null,gt);
      winRow("Z-",-23.2,-10.5,82.0,fy,2.1,4,null,"tower");
      winRow("X-",83.5,106.0,-24.2,fy,2.1,5,null,"tower");
    }
    // Wings Building (west of 100QRC atrium, 12F warm cream commercial block)
    const yWg=gY(98.0);
    buildBlock(7.8,21.5,83.5,107.0,yWg,38.0,plasterCream,roofLight,0.9);
    shopFront("X-",85.0,105.5,7.8,yWg+0.15,3.8,darkMetal,shopGlow);
    for(let fl=1;fl<=10;fl++){
      const fy=yWg+fl*3.4+1.2;
      winRow("X-",85.0,105.5,7.8,fy,1.8,5,null,fl%3===0?"lit":"win");
      winRow("Z+",8.8,20.5,107.0,fy,1.8,3,null,"win");
      winRow("X+",85.0,105.5,21.5,fy,1.8,5,null,"win");
    }
    // Winning House / Good Spring Company 春回堂藥行 corner (SE of Stanley St, 04_stanley_2025.jpg!)
    const yWin=gY(62.0);
    buildBlock(-18.5,-6.2,54.0,70.5,yWin,24.5,plasterCream,roofLight,0.8);
    shopFront("X+",55.2,69.5,-6.2,yWin+0.15,3.7,woodSign,shopGlow);
    shopFront("Z+",-17.5,-7.0,70.5,yWin+0.15,3.7,woodSign,shopGlow);
    for(let fl=1;fl<=6;fl++){
      const fy=yWin+fl*3.3+1.1;
      winRow("X+",55.2,69.5,-6.2,fy,1.6,4,null,fl%2===0?"lit":"win");
      winRow("Z+",-17.5,-7.0,70.5,fy,1.6,3,null,"win");
      winRow("X-",55.2,69.5,-18.5,fy,1.6,4,null,"win");
    }
    // Cochrane Commercial House & Khuan Ying Bldg (NW of Stanley St, 7-Eleven corner in 04_stanley_2025.jpg!)
    const yCC=gY(64.0);
    buildBlock(5.2,20.5,53.8,71.2,yCC,34.0,plasterGrey,roofLight,0.85);
    shopFront("X-",55.0,70.0,5.2,yCC+0.15,3.6,darkMetal,coolShopGlow);
    shopFront("Z+",6.2,19.5,71.2,yCC+0.15,3.6,darkMetal,shopGlow);
    for(let fl=1;fl<=9;fl++){
      const fy=yCC+fl*3.3+1.1;
      winRow("X-",55.0,70.0,5.2,fy,1.7,4,null,fl%3===1?"lit":"win");
      winRow("Z+",6.2,19.5,71.2,fy,1.7,3,null,"win");
      winRow("X+",55.0,70.0,20.5,fy,1.7,4,null,"win");
    }
  }

  // --- SECTION II: BELOVED COCHRANE ST & LYNDHURST TERRACE CORE (15 Iconic Buildings, zOld = -55..+53) ---
  // A. 18 Cochrane St (Alice Pizza + Fox Optical + Kam Bong)
  {
    const y0=gY(49.5);
    buildBlock(-20.0,-8.6,47.4,52.8,y0,17.2,plasterGrey,roofLight,0.8);
    bBox(body,plasterSage,-11.0,y0+3.2,50.1,4.9,6.4,5.5);
    bBox(body,darkMetal,-11.0,y0+8.2,50.1,4.95,3.8,5.55);
    shopFront("Z-",-13.2,-8.8,47.4,y0+0.15,3.5,plasterSage,shopGlow);
    shopFront("X+",47.6,52.6,-8.6,y0+0.15,3.5,plasterSage,shopGlow);
    shopFront("Z+",-13.2,-8.8,52.8,y0+0.15,3.5,plasterSage,shopGlow);
    shopFront("Z-",-16.8,-13.6,47.4,y0+0.15,3.4,darkMetal,coolShopGlow);
    shopFront("Z-",-19.7,-17.0,47.4,y0+0.15,3.4,leafDark,shopGlow);
    for(let fl=1;fl<=4;fl++){
      if(fl>=2){winRow("Z-",-19.4,-13.6,47.4,y0+fl*3.2+0.6,1.55,3,darkMetal);winRow("X+",48.0,52.2,-8.6,y0+fl*3.2+0.6,1.55,2,darkMetal);}
      winRow("Z+",-19.4,-9.2,52.8,y0+fl*3.2+0.6,1.55,4,darkMetal);
      winRow("X-",48.0,52.2,-20.0,y0+fl*3.2+0.6,1.55,2,darkMetal);
    }
  }
  // B. Jade Centre 翡翠中心 (98 Wellington St, 21F)
  {
    const y0=gY(27.5);
    buildBlock(-24.6,-11.8,19.2,35.8,y0,14.5,graniteBeige,roofDark,0.85);
    bBox(body,darkMetal,-11.72,y0+2.6,27.2,0.28,5.0,4.2);
    bBox(body,shopGlow,-11.78,y0+2.1,27.2,0.16,3.8,3.0);
    shopFront("X+",29.8,35.2,-11.8,y0+0.15,3.8,darkMetal,shopGlow);
    shopFront("Z+",-23.8,-12.6,35.8,y0+0.15,3.8,darkMetal,shopGlow);
    for(let fl=1;fl<=3;fl++){
      winRow("X+",20.0,35.2,-11.8,y0+fl*3.4+1.0,2.2,5,darkMetal,"tower");
      winRow("Z+",-23.8,-12.6,35.8,y0+fl*3.4+1.0,2.2,4,darkMetal,"tower");
      winRow("X-",20.0,35.2,-24.6,y0+fl*3.4+1.0,2.0,5,null,"win");
      winRow("Z-",-23.8,-12.6,19.2,y0+fl*3.4+1.0,2.0,4,null,"win");
    }
    buildBlock(-24.4,-13.4,20.2,34.8,y0+14.5,48.5,graniteBeige,roofDark,1.2);
    bBox(roof,darkMetal,-18.9,y0+64.6,27.5,8.2,3.2,9.4);
    for(let fl=0;fl<15;fl++){
      const fy=y0+15.8+fl*3.15, gt=(fl%4===1)?"lit":"tower";
      winRow("X+",21.0,34.0,-13.4,fy,1.85,4,null,gt);
      winRow("Z+",-23.6,-14.2,34.8,fy,1.85,3,null,gt);
      winRow("Z-",-23.6,-14.2,20.2,fy,1.85,3,null,"tower");
      winRow("X-",21.0,34.0,-24.4,fy,1.85,4,null,"tower");
    }
  }
  // C. 26 & 28 Cochrane St
  for(const [x0,x1,z0,z1,h,m,flLit] of [[-19.0,-9.5,11.9,16.5,18.6,plasterCream,2],[-19.6,-9.4,7.4,11.9,18.2,plasterGrey,3]]){
    const y0=gY((z0+z1)/2);
    buildBlock(x0,x1,z0,z1,y0,h,m,roofLight,0.75);
    shopFront("X+",z0+0.4,z1-0.4,x1,y0+0.12,3.5,darkMetal,shopGlow);
    for(let fl=1;fl<=4;fl++){
      const gt=(fl===flLit)?"lit":"win";
      winRow("X+",z0+0.4,z1-0.4,x1,y0+fl*3.2+1.2,1.6,2,darkMetal,gt);
      winRow("X-",z0+0.4,z1-0.4,x0,y0+fl*3.2+1.2,1.6,2,null,"win");
    }
  }
  // D. Merlin Building 美輪樓 (30-34 Cochrane St — SER WONG FUN 蛇王芬飯店!)
  {
    const y0=gY(1.0);
    buildBlock(-20.8,-9.2,-5.4,7.4,y0,19.8,plasterGrey,roofLight,0.85);
    bBox(body,blue1F,-9.14,y0+5.7,0.8,0.14,3.1,12.4);
    winRow("X+",-4.6,6.6,-9.10,y0+4.5,2.2,4,steelSatin,"win");
    shopFront("X+",2.6,7.0,-9.2,y0+0.12,3.6,woodSign,shopGlow);
    bBox(body,woodSign,-9.05,y0+3.55,4.8,0.22,0.95,4.5);
    spanBox(body,awningRed,-9.1,y0+4.15,4.8,-7.8,y0+3.72,4.8,4.6,0.10);
    shopFront("X+",-1.4,2.3,-9.2,y0+0.12,3.6,darkMetal,shopGlow);
    shopFront("X+",-5.1,-1.7,-9.2,y0+0.12,3.6,woodWarm,shopGlow);
    for(let fl=2;fl<=5;fl++){
      const fy=y0+fl*3.05+1.4, gt=(fl===2||fl===4)?"lit":"win";
      bBox(body,plasterGrey,-9.08,fy+1.65,1.0,0.22,0.14,12.7);
      winRow("X+",-4.8,6.8,-9.2,fy,1.55,5,darkMetal,gt);
      winRow("X-",-4.8,6.8,-20.8,fy,1.55,5,null,"win");
      winRow("Z-",-20.0,-9.8,-5.4,fy,1.55,4,null,"win");
    }
  }
  // E. 36 & 38 Cochrane St
  for(const [x0,x1,z0,z1,h,m,flLit] of [[-21.2,-7.9,-11.7,-6.3,18.8,plasterCream,2],[-18.2,-7.7,-16.8,-11.7,18.6,plasterGrey,3]]){
    const y0=gY((z0+z1)/2);
    buildBlock(x0,x1,z0,z1,y0,h,m,roofLight,0.75);
    shopFront("X+",z0+0.4,z1-0.4,x1,y0+0.12,3.5,darkMetal,shopGlow);
    for(let fl=1;fl<=4;fl++){
      const gt=(fl===flLit)?"lit":"win";
      winRow("X+",z0+0.4,z1-0.4,x1,y0+fl*3.2+1.2,1.6,2,darkMetal,gt);
      winRow("X-",z0+0.4,z1-0.4,x0,y0+fl*3.2+1.2,1.6,2,null,"win");
    }
  }
  // F. Soho Square (21 Lyndhurst Terrace — LUSH & 22F curtain-wall tower)
  {
    const y0=gY(-21.0);
    buildBlock(-19.6,-7.0,-24.9,-17.0,y0,14.8,darkMetal,roofDark,0.8);
    shopFront("X+",-24.3,-17.6,-7.0,y0+0.12,4.1,darkMetal,shopGlow);
    shopFront("Z-",-18.8,-7.6,-24.9,y0+0.12,4.1,darkMetal,shopGlow);
    winRow("X+",-24.2,-17.8,-7.0,y0+5.0,2.8,3,darkMetal,"tower");
    winRow("Z-",-18.8,-7.6,-24.9,y0+5.0,2.8,4,darkMetal,"tower");
    winRow("X+",-24.2,-17.8,-7.0,y0+8.8,2.6,3,darkMetal,"tower");
    buildBlock(-19.2,-7.8,-24.5,-17.4,y0+14.8,51.2,darkMetal,roofDark,1.2);
    bBox(roof,darkMetal,-13.5,y0+67.6,-20.95,7.4,3.2,5.2);
    for(let fl=0;fl<16;fl++){
      const fy=y0+16.0+fl*3.1, gt=(fl%3===0)?"lit":"tower";
      winRow("X+",-24.0,-17.9,-7.8,fy,2.05,3,null,gt);
      winRow("Z-",-18.7,-8.3,-24.5,fy,2.05,4,null,gt);
      winRow("Z+",-18.7,-8.3,-17.4,fy,2.05,4,null,"tower");
      winRow("X-",-24.0,-17.9,-19.2,fy,2.05,3,null,"tower");
    }
  }
  // G. The Mood Lyndhurst (38 Lyndhurst Terrace — white Voronoi exoskeleton) & 34-36 Lyndhurst
  {
    const y0=gY(-44.0),w=11.6,d=13.2;
    const g=new T.Group();g.position.set(Lx(-24.6),0,Lz(-45.2));g.rotation.y=-0.58;body.add(g);
    box(g,darkMetal,0,(y0+11.2)/2,0,w,y0+11.2,d);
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

    const y36=gY(-37.0);
    const g2=new T.Group();g2.position.set(Lx(-32.0),0,Lz(-37.4));g2.rotation.y=-0.58;body.add(g2);
    box(g2,plasterMint,0,(y36+20.4)/2,0,8.2,y36+20.4,10.6);
    box(g2,roofLight,0,y36+20.45,0,7.8,0.12,10.2);
    box(g2,shopGlow,0,y36+1.9,5.33,7.2,3.3,0.06);
    box(g2,shopGlass,0,y36+1.9,5.38,7.2,3.3,0.04);
    for(let fl=1;fl<=4;fl++){
      const fy=y36+fl*3.25+1.3;
      box(g2,plasterCream,0,fy+1.5,5.38,8.3,0.18,0.24);
      box(g2,winGlass,0,fy+0.6,5.34,7.0,1.5,0.06);
      box(g2,winGlass,0,fy+0.6,-5.34,7.0,1.5,0.06);
    }
  }
  // H. Cheung Hing Commercial Bldg (7-Eleven) & Lyndhurst Bldg (LINLEE + One Dim Sum) & Wellington NW corners
  {
    const y0=gY(-21.5);
    buildBlock(4.9,11.8,-30.4,-12.6,y0,14.6,plasterBlue,roofLight,0.75);
    shopFront("X-",-29.8,-21.4,4.9,y0+0.12,3.5,darkMetal,coolShopGlow);
    shopFront("Z-",5.4,11.3,-30.4,y0+0.12,3.5,darkMetal,coolShopGlow);
    shopFront("X-",-20.6,-13.2,4.9,y0+0.12,3.5,darkMetal,shopGlow);
    for(let fl=1;fl<=3;fl++){
      const fy=y0+fl*3.3+1.2, gt=fl===2?"lit":"win";
      winRow("X-",-29.8,-13.2,4.9,fy,1.75,4,steelSatin,gt);
      winRow("Z-",5.5,11.2,-30.4,fy,1.75,2,steelSatin,gt);
      winRow("X+",-29.8,-13.2,11.8,fy,1.75,4,null,"win");
    }
    buildBlock(11.4,17.6,-29.8,-14.0,y0,32.5,plasterBlue,roofLight,0.9);
    for(let fl=4;fl<=9;fl++){
      const fy=y0+fl*3.2+1.0, gt=(fl===6||fl===8)?"lit":"win";
      winRow("X-",-29.0,-14.8,11.4,fy,1.65,4,null,gt);
      winRow("Z-",12.0,17.0,-29.8,fy,1.65,2,null,gt);
      winRow("X+",-29.0,-14.8,17.6,fy,1.65,4,null,"win");
    }
    // Lyndhurst Bldg + LINLEE corner kiosk
    const yL=gY(-41.0);
    buildBlock(2.6,8.2,-45.2,-39.8,yL,4.8,limeGreen,roofDark,0.55);
    bBox(body,purpleFin,5.4,yL+5.05,-42.5,5.78,0.48,5.58);
    bBox(body,darkMetal,2.56,yL+1.55,-42.5,0.10,2.85,2.70);
    bBox(body,steelSatin,2.52,yL+1.55,-42.5,0.06,2.65,2.46);
    bBox(body,innerDark,5.4,yL+2.1,-39.74,1.35,1.85,0.16);
    buildBlock(6.2,17.6,-53.8,-40.2,yL,23.8,plasterLav,roofLight,0.85);
    for(const fx of [7.2,11.0,14.8,17.2]) bBox(body,purpleFin,fx,yL+13.8,-40.12,0.34,19.2,0.24);
    shopFront("Z+",9.0,17.0,-40.2,yL+0.12,3.7,plasterCream,shopGlow);
    for(let fl=1;fl<=6;fl++){
      const fy=yL+fl*3.2+1.2;
      winRow("Z+",6.8,17.0,-40.2,fy,1.65,4,null,fl%3===0?"lit":"win");
      winRow("X-",-53.0,-41.0,6.2,fy,1.65,4,null,"win");
      winRow("X+",-53.0,-41.0,17.6,fy,1.65,4,null,"win");
    }
    const yCF=gY(-51.5);
    buildBlock(-8.2,0.2,-54.5,-48.5,yCF,21.5,plasterCream,roofLight,0.8);
    shopFront("X-",-54.0,-49.0,-8.2,yCF+0.12,3.6,darkMetal,shopGlow);
    for(let fl=1;fl<=5;fl++) winRow("X-",-54.0,-49.0,-8.2,yCF+fl*3.25+1.1,1.6,2,null,"win");
    // 108-110 & 83 Wellington St + URA Site C hoarding
    const y108=gY(34.0);
    buildBlock(8.4,17.4,26.5,41.5,y108,20.4,plasterGrey,roofLight,0.8);
    shopFront("Z+",9.0,16.8,41.5,y108+0.12,3.6,darkMetal,shopGlow);
    shopFront("X-",27.2,40.8,8.4,y108+0.12,3.6,darkMetal,shopGlow);
    for(let fl=1;fl<=5;fl++){
      const fy=y108+fl*3.2+1.2;
      winRow("Z+",9.0,16.8,41.5,fy,1.6,3,null,"win");
      winRow("X-",27.2,40.8,8.4,fy,1.6,4,null,"win");
    }
    const y83=gY(51.0);
    buildBlock(4.9,14.8,48.8,53.2,y83,16.8,plasterCream,roofLight,0.75);
    shopFront("Z-",5.4,14.2,48.8,y83+0.12,3.6,woodWarm,shopGlow);
    shopFront("X-",49.2,52.8,4.9,y83+0.12,3.6,woodWarm,shopGlow);
    for(let fl=1;fl<=4;fl++) winRow("Z-",5.4,14.2,48.8,y83+fl*3.15+1.1,1.55,3,null,"win");
    const cuts=[-12.0,-4.0,4.0,12.0,20.0,26.0];
    for(let i=0;i<cuts.length-1;i++){
      const za=cuts[i],zb=cuts[i+1];
      spanBox(body,hoardingGrey,8.2,gY(za)+1.45,za,8.2,gY(zb)+1.45,zb,0.22,3.1);
      spanBox(body,canopyEaves,8.2,gY(za)+3.02,za,8.2,gY(zb)+3.02,zb,0.32,0.12);
    }
    slopedQuad(ground,uraGround,8.2,17.8,-12.0,26.5,0.03);
  }

  // --- SECTION III: HERO SOHO & MID-LEVELS LANDMARK BUILDINGS (Verified 2023-2025 Photos + OSM!) ---
  // 1. HONG KONG SWATOW CHRISTIAN CHURCH 基督教香港潮人生命堂 (East of Shelley St at Elgin St, 06_shelley_elgin_2023.jpg!)
  {
    const y0=gY(-218.0);
    // Iconic rose-pink brick sanctuary block (X=-23.0..-9.8, Z=-226.0..-204.5, ~24 m tall)
    buildBlock(-23.0,-9.8,-226.0,-204.5,y0,23.8,plasterPink,roofLight,0.95);
    // Signature vertical white pointed-arch fin window bays across upper church hall (+X facing Shelley St!)
    for(let k=0;k<8;k++){
      const fz=-224.2+k*2.45;
      bBox(body,voronoiWhite,-9.68,y0+15.6,fz,0.36,7.6,0.28);
      pushMat(batchWin,-9.76,y0+15.6,fz+1.15,0,0,0,0.08,6.8,1.55);
    }
    bBox(body,voronoiWhite,-9.68,y0+19.5,-215.2,0.38,0.42,20.2);
    bBox(body,voronoiWhite,-9.68,y0+11.7,-215.2,0.38,0.42,20.2);
    // Iconic tall bronze Christian Cross mounted prominently on south gable wall facing Elgin Street (-Z, 06_shelley_elgin_2023.jpg!)
    bBox(body,bronzeCross,-13.2,y0+13.8,-226.15,0.44,6.4,0.22);
    bBox(body,bronzeCross,-13.2,y0+15.6,-226.15,3.6,0.44,0.22);
    // Lower arched windows along Shelley St
    for(let fl=0;fl<2;fl++) winRow("X+",-224.5,-206.0,-9.8,y0+fl*3.6+2.2,1.9,5,darkMetal,"lit");
  }
  // 2. SOHO ELGIN STREET 7-ELEVEN ("urban:") CORNER SHOPHOUSE (West of Shelley St directly across from Swatow Church, 07_shelley_church_2025.jpg!)
  {
    const y0=gY(-218.0);
    buildBlock(-1.6,12.2,-225.5,-206.5,y0,13.8,voronoiWhite,roofLight,0.80);
    shopFront("Z-",-1.0,9.5,-225.5,y0+0.15,3.5,darkMetal,coolShopGlow);
    shopFront("X-",-224.8,-207.5,-1.6,y0+0.15,3.5,darkMetal,shopGlow);
    for(let fl=1;fl<=3;fl++){
      const fy=y0+fl*3.2+1.2;
      winRow("Z-",-0.8,11.2,-225.5,fy,1.7,3,darkMetal,fl===1?"lit":"win");
      winRow("X-",-224.5,-207.5,-1.6,fy,1.7,4,darkMetal,fl===2?"lit":"win");
      winRow("X+",-224.5,-207.5,12.2,fy,1.7,4,null,"win");
    }
  }
  // 3. JAMIA MOSQUE 回教清真禮拜總堂 (1915 Grade I Heritage, East of Upper Shelley St at zOld = -362..-379, 15_jamia_mosque.jpg!)
  {
    const y0=gY(-370.0);
    // Emerald-mint plastered Islamic sanctuary hall + raised minaret/cupola dome + dark wrought-iron street gate!
    buildBlock(-24.5,-8.6,-381.0,-360.0,y0,14.2,mosqueGreen,roofLight,1.0);
    // Rooftop bulbous heritage green dome & central arched lantern
    const domeM=new T.Mesh(new T.SphereGeometry(3.2,far?8:16,far?5:10,0,Math.PI*2,0,Math.PI/2),mosqueGreen);
    domeM.scale.set(1,1.15,1);
    domeM.position.set(Lx(-16.5),y0+15.0,Lz(-370.5));
    roof.add(domeM);
    bCyl(roof,bronzeCross,-16.5,y0+18.5,-370.5,-16.5,y0+20.2,-370.5,0.09,8);
    // Arched perimeter boundary wall & ornate wrought-iron gate facing Shelley St (+X)
    bBox(body,mosqueGreen,-7.6,y0+1.8,-370.5,0.45,3.6,19.5);
    bBox(body,darkMetal,-7.5,y0+2.1,-370.5,0.52,4.1,3.6);
    for(let fl=0;fl<2;fl++){
      winRow("X+",-379.0,-362.0,-8.6,y0+fl*4.8+2.4,2.6,4,voronoiWhite,"lit");
      winRow("Z+",-23.0,-10.0,-360.0,y0+fl*4.8+2.4,2.4,3,null,"win");
    }
  }
  // 4. DATA-DRIVEN VERIFIED FLANKING CORRIDOR BLOCKS (Hollywood Rd -> SoHo -> Mosque Junction -> Robinson Rd -> Conduit Rd!)
  // [x0, x1, z0, z1, height, mat, shopSide, floors, glassStyle]
  // Keep west (+X) context blocks as authentic stepped 3-5F SoHo shophouse terraces & Mid-Levels podium bases
  // so the ENTIRE 800 m continuous glowing barrel-vault escalator ribbon stays unobstructed from end to end!
  const CORRIDOR_BLOCKS=[
    // Hollywood Rd & Lower SoHo (zOld = -160..-60)
    [-23.5,-11.5, -84.0, -68.0, 22.0, plasterCream, "Z-", 6, "win"],   // Hollywood House (strictly clear of 7T & Holly!)
    [ -4.0, 15.0, -96.5, -80.0, 16.0, plasterGrey,  "Z-", 5, "win"],   // On Lok House / C Wisdom Centre podium
    [-25.5,-10.0,-122.0,-106.5, 22.0, plasterCream, "X+", 6, "win"],   // Al-Aqmar House / Winning House (Hollywood/Shelley)
    [  2.8, 19.5,-142.0,-108.0, 17.5, darkMetal,    "X-", 5, "tower"], // Kinwick Centre sleek podium (keeps SoHo ribbon open!)
    [-25.5,-10.0,-148.0,-124.0, 28.0, plasterPeach, "X+", 8, "win"],   // LL Tower (east backdrop of 10E)
    [-24.5,-10.0,-161.0,-150.0, 22.0, plasterMint,  "X+", 6, "win"],   // Villa Serene / Asiarich Court (Staunton corner)
    [  0.6, 15.5,-160.5,-149.5, 13.5, plasterCream, "X-", 4, "win"],   // Chui Man House / Shalom SoHo shophouse
    // Mid SoHo (Staunton St -> Elgin St -> Caine Rd, zOld = -260..-169)
    [-25.5,-10.2,-202.0,-169.5, 22.0, plasterGrey,  "X+", 6, "win"],   // Staunton-Elgin east shophouse terrace
    [  0.2, 15.5,-202.0,-171.0, 15.0, plasterPeach, "X-", 4, "win"],   // Treasure View Soho podium (west of 12E)
    [-24.5,-11.5,-258.5,-235.5, 28.0, plasterLav,   "X+", 8, "win"],   // The Elgin & Ho Shing House (strictly clear of 15E!)
    [ -0.4, 16.5,-259.5,-236.0, 14.5, plasterCream, "X-", 4, "win"],   // 宜昌樓 & Caine/Elgin west walk-up
    // Upper Shelley St (Caine Rd -> Rednaxela Terrace -> Mosque St, zOld = -406..-276)
    [-25.5,-10.2,-314.0,-280.0, 32.0, plasterGrey,  "X+", 9, "win"],   // Upper Caine Rd east residential block
    [  1.2, 17.0,-340.0,-282.0, 14.5, plasterCream, "X-", 4, "win"],   // Sung Tak Mansion / Bonito Casa podium
    [-25.5,-10.0,-357.0,-319.0, 34.0, plasterPeach, "X+",10, "win"],   // Upper Shelley east tower (above Caine Rd)
    [  2.4, 17.5,-404.5,-348.5, 14.5, plasterGrey,  "X-", 4, "win"],   // Lijiang House & Shelley Court podium
    [-25.0,-10.2,-405.0,-384.0, 24.0, plasterCream, "X+", 7, "win"],   // Mosque St east corner walk-up
    // Mosque Junction -> Peel St -> Fairview Height -> Robinson Rd (zOld = -494..-414)
    [-24.0, -5.0,-439.5,-415.0, 32.0, plasterCream, "X+", 9, "win"],   // Mosque St south residential block
    [ 16.5, 34.5,-437.5,-414.5, 16.0, plasterGrey,  "X-", 5, "win"],   // Mosque Junction north podium
    [ 30.2, 37.5,-482.0,-454.0, 22.0, plasterPeach, "X-", 6, "win"],   // Fairview Height 輝煌豪園 warm terracotta podium (strictly clear of 20E!)
    [-22.0,  6.5,-488.0,-454.0, 34.0, plasterTerra, "Z-",10, "win"],   // Wise Mansion / Robinson terrace backdrop (13_robinson.jpg!)
    // Upper Mid-Levels Climb (22E-23E) & Conduit Road Terminus (zOld = -556..-508)
    [-44.5,-28.6,-526.0,-509.0, 28.0, plasterCream, "X+", 8, "win"],   // East Sun Mansion (strictly clear of 22E!)
    [-14.5, 12.0,-550.0,-510.0, 22.0, voronoiWhite, "X-", 6, "tower"], // Vantage Park 殷榮閣 white-and-taupe podium (18_conduit_2023.jpg!)
    [-45.0,-38.5,-554.0,-531.0, 26.0, plasterPeach, "X+", 7, "win"],   // Conduit 18 east residential anchor block
  ];
  for(const [x0,x1,z0,z1,h,m,shopSide,floors,gStyle] of CORRIDOR_BLOCKS){
    const y0=gY((z0+z1)/2);
    buildBlock(x0,x1,z0,z1,y0,h,m,gStyle==="tower"?roofDark:roofLight,0.9);
    // Warm ground-level shopfront or residential lobby facing escalator
    if(shopSide==="X+") shopFront("X+",z0+1.2,z1-1.2,x1,y0+0.15,3.5,darkMetal,shopGlow);
    else if(shopSide==="X-") shopFront("X-",z0+1.2,z1-1.2,x0,y0+0.15,3.5,darkMetal,shopGlow);
    else if(shopSide==="Z-") shopFront("Z-",x0+1.2,x1-1.2,z0,y0+0.15,3.5,darkMetal,shopGlow);
    // Crisp instanced window rows on all 4 facades (capped step in far LOD for lean map tris!)
    const fStep=far?Math.max(2,Math.ceil(floors/7)):1;
    const colsX=Math.max(2,Math.min(5,Math.round((x1-x0)/3.8)));
    const colsZ=Math.max(2,Math.min(6,Math.round((z1-z0)/4.2)));
    for(let fl=1;fl<floors;fl+=fStep){
      const fy=y0+fl*(h/floors)+0.8;
      if(fy>y0+h-2.0) break;
      const gt=(fl%3===1)?"lit":gStyle;
      winRow("X+",z0+1.0,z1-1.0,x1,fy,1.65,colsZ,null,gt);
      winRow("X-",z0+1.0,z1-1.0,x0,fy,1.65,colsZ,null,gt);
      winRow("Z+",x0+1.0,x1-1.0,z1,fy,1.65,colsX,null,gStyle);
      winRow("Z-",x0+1.0,x1-1.0,z0,fy,1.65,colsX,null,gStyle);
    }
  }

  // Commit ALL instanced batches (single draw call per material across the ENTIRE 800 m system!)
  flushIM(roof,getVaultGeo(far?6:12),polyRoof,batchVaults);
  flushIM(roof,hubDomeGeo,polyRoof,batchDomes);
  flushIM(body,unitCyl,steelSatin,batchCols.central);
  flushIM(body,unitCyl,eavesGreen,batchCols.soho);
  flushIM(body,unitCyl,eavesTan,batchCols.mid);
  flushIM(roof,unitBox,ribChampagne,batchFarRibs);
  flushIM(base,unitCyl,pierTile,batchFarPiers);
  flushIM(base,unitBox,pierTile,batchFarCaps);
  flushIM(body,unitBox,winGlass,batchWin);
  flushIM(body,unitBox,towerWinGlow,batchWinLit);
  flushIM(body,unitBox,towerGlass,batchWinTower);

  // =========================================================================
  // 9. CLOSE-DETAIL & 7 BLENDER SCULPTED COMPONENTS (mapExterior & viewer ONLY!)
  // =========================================================================
  if(fine){
    fine.build(viaductSpans,pierCoords);
  }

  // =========================================================================
  // 10. CAMERA VIEWS (Full 800 m Orbit, Cochrane, Deck, Lyndhurst, SoHo, Upper, Roofs & Night!)
  // =========================================================================
  const nightGroup=fine?fine.nightGroup:null;
  const views={
    orbit:{
      target:[0,74,0],theta:0.78,phi:0.86,span:535,frameWidth:790,
      mobile:{target:[0,74,0],theta:0.78,phi:0.88,span:610,frameWidth:650},
      note:"中環至半山自動扶梯全段 800 米鳥瞰：自皇后大道中 100QRC 凌空攀升 135 米直達干德道終點"
    },
    cochrane:{
      target:[Lx(-1.4),12.0,Lz(-12.0)],theta:0.13,phi:1.575,distance:41,fieldOfView:48,
      mobile:{target:[Lx(-1.4),12.0,Lz(-10.0)],theta:0.13,phi:1.575,distance:44,fieldOfView:52},
      note:"閣麟街高架段：雙酒紅飾帶混凝土箱樑、外張承柱、蛇王芬飯店與半圓弧天幕"
    },
    deck:{
      target:[Lx(-0.25),14.85,Lz(-18.0)],theta:0.02,phi:1.650,distance:34,fieldOfView:52,
      mobile:{target:[Lx(-0.25),14.85,Lz(-16.0)],theta:0.02,phi:1.650,distance:33,fieldOfView:56},
      note:"步入半山扶梯弧頂天幕通道：自動行人道、不鏽鋼扶手端頭、綠箭燈箱與階梯步行道"
    },
    lyndhurst:{
      target:[Lx(0.4),15.2,Lz(-27.5)],theta:-3.02,phi:1.75,distance:17.5,fieldOfView:58,
      mobile:{target:[Lx(0.4),15.2,Lz(-27.5)],theta:-3.02,phi:1.75,distance:19.0,fieldOfView:62},
      note:"擺花街天橋交界：外張承柱、雙箭路牌、港鐵特惠站、LINLEE、7-Eleven、LUSH 與 The Mood"
    },
    soho:{
      target:[Lx(-6.6),65.2,Lz(-218.0)],theta:3.12,phi:1.28,distance:26.5,fieldOfView:58,
      mobile:{target:[Lx(-6.6),65.2,Lz(-218.0)],theta:3.12,phi:1.28,distance:28.5,fieldOfView:62},
      note:"蘇豪區些利街斜坡段：墨綠天幕扶梯、依利近街斑馬線與路牌、潮人生命堂紅磚大銅十字架與蘇豪 7-Eleven"
    },
    upper:{
      target:[Lx(-35.2),136.8,Lz(-556.0)],theta:2.86,phi:1.50,distance:12.5,fieldOfView:60,
      mobile:{target:[Lx(-35.2),136.8,Lz(-556.0)],theta:2.86,phi:1.50,distance:14.2,fieldOfView:64},
      note:"半山干德道終點站（23E）：雙圓米磚柱曲頂拱門、下坡折彎簷口、石球門柱、半山紫紅路標與黃格防停線"
    },
    roofs:{
      target:[0,64,0],theta:0.86,phi:0.48,span:540,frameWidth:710,
      mobile:{target:[0,64,0],theta:0.86,phi:0.50,span:600,frameWidth:580},
      note:"全線 800 米俯瞰：追蹤弧頂天幕由皇后大道中經閣麟街、荷李活道、些利街與羅便臣道蜿蜒上山"
    },
    night:{
      target:[0,74,0],theta:0.78,phi:0.86,span:535,frameWidth:790,
      mobile:{target:[0,74,0],theta:0.78,phi:0.88,span:610,frameWidth:650},
      exposure:1.15,lightScale:[0.14,0.10,0.18],
      note:"中環半山夜景：800 米連續發光弧頂天幕光帶蜿蜒攀升 135 米山坡，映照中環、蘇豪與半山燈火"
    }
  };

  const root=done(views);
  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.12:1.0;
    tubeGlow.emissiveIntensity=isNight?3.6:0.55;
    soffitGlow.emissiveIntensity=isNight?3.0:0.45;
    shopGlow.emissiveIntensity=isNight?2.6:0.52;
    coolShopGlow.emissiveIntensity=isNight?2.7:0.48;
    lanternGlow.emissiveIntensity=isNight?3.6:0.85;
    arrowGreen.emissiveIntensity=isNight?3.0:0.92;
    lampAmber.emissiveIntensity=isNight?3.8:0.55;
    towerWinGlow.emissiveIntensity=isNight?2.10:0.0;
    polyRoof.emissive.setHex(isNight?0x7eb8ee:0x000000);
    polyRoof.emissiveIntensity=isNight?1.45:0.0;
    if(nightGroup) nightGroup.visible=isNight;
  };
  return root;
};
