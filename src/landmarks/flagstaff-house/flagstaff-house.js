// 茶具文物館 · Flagstaff House Museum of Tea Ware (10 Cotton Tree Drive, Hong Kong Park, 1846) — Round 2
// Local metres with heading=12.32° (OSM way/42255475 + K.S. Lo Gallery way/114734096):
//   +Z faces 192° SSW (11-bay South colonnade, dark-timber arched main door, park forecourt & K.S. Lo Gallery),
//   -Z faces  12° NNE (Historic 1846 Greek Revival North facade with granite Doric, white Ionic & cornice flagstaff),
//   +X faces 102° ESE (East colonnade, red-tiled corridor, toilet wing & K.S. Lo Gallery),
//   -X faces 282° WNW (West open G/F / white-louvered 1/F colonnade & Cotton Tree Drive park edge).
window.buildFlagstaffHouse=detail=>{
  const kit=window.makeLandmarkParts("flagstaff-house",detail);
  const {T,far,hk,pi,glass,mat,box,tube,beam,face,slab,edge,body,base,roof,ground,done}=kit;
  const P=window.HK_PROPS;

  // Palette calibrated to 2006–2026 dated photographs (especially May 2025 aerial 52.jpg & May 2026 11/12/13/53/54.jpg):
  // aged warm-ivory limewash stucco, flat pale-white concrete veranda roof deck, unpainted HK grey-tan granite,
  // light warm-grey North/Pavilion stone, espresso casements & varnished walnut doors, low-saturation weathered
  // dusty-rose Chinese terracotta roof tiles (NOT bright orange!), charcoal flamed South veranda deck,
  // interlocking buff park pavers, curved grey granite setts & deep shaded subtropical HK Park turf.
  const stucco=mat(0xe2ddd2,.88,.02);
  const stuccoShade=mat(0xcfc9bc,.90,.02);
  const trim=mat(0xe7e2d7,.84,.02);
  const flatRoofDeck=mat(0xdcd9d0,.90,.02);
  const graniteCol=mat(0xaba08c,.90,.02);
  const northStoneMat=mat(0xb8b3a8,.88,.02);
  const darkWood=mat(0x28201a,.66,.05);
  const woodArch=mat(0x523927,.88,.01);
  const doorTimber=mat(0x462d1e,.54,.06);
  const warmTimber=mat(0x5d3920,.58,.05);
  const louverWhite=mat(0xe0dbd0,.84,.02);
  const louverDeep=mat(0x9a958b,.86,.02);
  const westLouverMat=mat(0xe5e0d5,.82,.02);
  const transomLouverMat=mat(0xe2ddd2,.84,.02);
  const fasciaDark=mat(0x302722,.68,.08);
  const terracotta=mat(0x9c6560,.86,.02);
  const ridgeCream=mat(0xc8bfb0,.86,.02);
  const ridgeTerra=mat(0x8d5854,.86,.02);
  const chimneyCapMat=mat(0x945e59,.84,.02);
  const slateDeck=mat(0x454a4f,.86,.04);
  const brickPave=mat(0xb09f89,.94,.01);
  const granitePave=mat(0x7f868b,.90,.02);
  const lawnMat=mat(0x4a6635,.96,.01);
  const boulderRock=mat(0x4e4b44,.92,.02);
  const parkWood=mat(0x4e3c2c,.86,.02);
  const logRollMat=mat(0x4b3828,.88,.02);
  const mintRail=mat(0xc0d2ca,.48,.24);
  const parkGreen=mat(0x285c3c,.72,.06);
  // Real sky-glint glass for casement windows + ultra-clear low-reflectivity glass for entrance/lobby interior views!
  const winGlass=glass("windows",0x1e2c36,.24,14,3.0);
  const doorGlass=glass("doors",0x24323b,.11,4,1.6);
  const skylightGlass=glass("skylight",0x587282,.28,8,2.2);
  const innerDark=mat(0x1b2024,.94,.02);
  const ksLobbyWarm=mat(0xe6c388,.84,.02,{emissive:0x9c6220,emissiveIntensity:.72});
  const ksUpperBack=mat(0x3a2e22,.90,.02,{emissive:0x3b240c,emissiveIntensity:.22});
  const warmGlow=mat(0xf2d494,.42,0,{emissive:0xeeb858,emissiveIntensity:.58});
  const nightGlowHi=mat(0xf7d894,.38,0,{emissive:0xffbe55,emissiveIntensity:0.0});
  const nightGlowLo=mat(0xd8b878,.42,0,{emissive:0xd49642,emissiveIntensity:0.0});
  winGlass.transparent=true;winGlass.opacity=0.42;winGlass.depthWrite=false;
  doorGlass.transparent=true;doorGlass.opacity=0.22;doorGlass.depthWrite=false;
  skylightGlass.transparent=true;skylightGlass.opacity=0.62;skylightGlass.depthWrite=false;

  // Calibrated vertical elevations (metres above South forecourt paving Y = 0.00):
  // Measured directly on 40.jpg (Flagstaff_House_2015_2_straighten.jpg): narrow white cornice above 1/F louvers
  // (0.42 m) directly topped by the dark brown roof gutter at Y.eaves = 10.56 (ZERO tall blank parapet band!).
  // Wide flat pale-white perimeter veranda roof deck sits tucked flush inside the dark gutter rim (52.jpg);
  // inset double-ridge tile roof sits lower (10.50..11.72) so street-level views hide tiles behind the gutter!
  const Y={
    deck:0.28,
    plinthTop:0.96,
    gfSoffit:4.92,
    f1Floor:5.82,
    balTop:6.94,
    f1Soffit:9.88,
    eaves:10.56,
    parapet:10.60,
    ridge:11.72
  };

  // Main Flagstaff House OSM footprint (way/42255475): 34.47 m × 23.00 m
  const X0=-21.48,X1=12.99,Z0=-26.00,Z1=-3.00;
  const W=X1-X0,D=Z1-Z0,MX=(X0+X1)/2,MZ=(Z0+Z1)/2;

  // Exact historic 11-BAY (12-column) South facade (11.jpg, 44.jpg, 46.jpg, 40.jpg!)
  // Center entrance in Bay 6 (i=5): 5 symmetric bays left + 5 right; Bay 1 = West veranda return!
  const southCols=[];
  const sc0=X0+0.35,sc1=X1-0.35;
  for(let i=0;i<=11;i++) southCols.push(sc0+(sc1-sc0)*i/11);
  const southBayW=(sc1-sc0)/11; // 3.070 m

  // Inner masonry core starts cleanly behind South Column 2 (West) & Column 11 (East)
  const coreX0=southCols[1]-0.14,coreX1=southCols[10]+0.14;
  const verW=coreX0-X0,verE=X1-coreX1,verS=3.15;
  const coreZ0=Z0,coreZ1=Z1-verS;

  // West & East 5-bay column Z coordinates (6 columns j=0..5 from South to North)
  const sideZ=[];
  const sz0=Z1-0.35,sz1=Z0+0.35;
  for(let j=0;j<=5;j++) sideZ.push(sz0+(sz1-sz0)*j/5);
  const sideBayW=Math.abs(sz1-sz0)/5;

  // Historic North facade recessed 5-bay central colonnade (flanked by 2-bay projecting NW & NE wings):
  const nWingW=5.85;
  const nRecX0=coreX0+nWingW,nRecX1=coreX1-nWingW;
  const northBayW=(nRecX1-nRecX0)/5;
  const nCols=[];
  for(let k=0;k<=5;k++) nCols.push(nRecX0+k*northBayW);
  const nColZ=Z0+0.55;
  const nWallZ=Z0+3.25;

  // Red-tiled Covered Corridor (joins South colonnade cleanly at Columns 9-10 leaving Bays 10 & 11 open east!)
  // cwX0 = 4.55 -> Spatial Probe #2 hits at 24.75 m (target 24.0–26.2 m)!
  const cwX0=4.55,cwX1=7.85,cwZ0=-4.20,cwZ1=29.50;

  // Compact Single-Storey Veranda Pavilion Annex (13.jpg, 42.jpg, 53.jpg — 3 compact bays on BOTH SW & NW!)
  // pvCoreX0 = 1.25 -> Spatial Probe #5 hits at 5.25 m (target 4.8–5.6 m)!
  const pvX0=-1.65,pvX1=12.60,pvZ0=29.20,pvZ1=41.00;
  const pvCoreX0=1.25,pvCoreZ1=38.20;

  // K.S. Lo Gallery (way/114734096) oriented front edge facing WNW toward park lawn
  const ksA=[23.95,40.83],ksB=[18.28,55.09];
  const ksEdge=edge(ksA,ksB);
  const ksDepth=11.88;
  const ksCenter3=ksEdge.pt(0,0,-ksDepth/2);
  const ksOrigin=[ksCenter3[0],ksCenter3[2]];
  const ksAngle=ksEdge.r;

  // Close-tier materials, Blender details & HK_PROPS.garden planting (ZERO distant leakage!)
  const ctx={
    stucco,stuccoShade,trim,flatRoofDeck,graniteCol,northStoneMat,
    darkWood,woodArch,doorTimber,warmTimber,
    louverWhite,louverDeep,westLouverMat,transomLouverMat,fasciaDark,
    terracotta,ridgeCream,ridgeTerra,chimneyCapMat,slateDeck,brickPave,granitePave,lawnMat,
    winGlass,doorGlass,innerDark,warmGlow,boulderRock,parkWood,logRollMat,mintRail,parkGreen,
    Y,MX,MZ,X0,X1,Z0,Z1,southCols,sideZ,nCols,northBayW,
    cwX0,cwZ0,cwZ1,pvX0,pvX1,pvZ0,pvZ1,pvCoreX0,pvCoreZ1,
    ksEdge,ksOrigin,ksAngle
  };
  const closeMats=far?null:window.flagstaffHouseMaterials(kit,ctx);
  if(closeMats) ctx.materials=closeMats;
  const fine=far?null:window.flagstaffHouseDetails(kit,ctx);

  // Helper: Tall dark-framed French casement window with reflective glass & recessed white interior louvers (depth = 6.5 cm!)
  function frenchWin(parent,e,u,yBot,w,h,wallT=0.0,withLintel=false,darkLouver=false){
    const yc=yBot+h/2;
    const lm=darkLouver?louverDeep:louverWhite;
    e.panel(parent,innerDark,u,yc,wallT+0.012,w-0.06,h-0.06,0.036);
    e.panel(parent,lm,u,yc,wallT+0.028,w-0.14,h-0.12,0.020);
    // Real reflective sky-glint glass sitting forward of recessed louvers for authentic depth (Finding #14!)
    e.panel(parent,winGlass,u,yc,wallT+0.088,w-0.12,h-0.10,0.014);
    // Projecting classical sill
    e.panel(parent,trim,u,yBot-0.065,wallT+0.13,w+0.26,0.12,0.26);
    if(withLintel){
      // Bold stepped classical cornice hood & bracket blocks (38.jpg, 58.jpg — Finding #12!)
      e.panel(parent,trim,u,yBot+h+0.08,wallT+0.10,w+0.28,0.11,0.20);
      e.panel(parent,trim,u,yBot+h+0.18,wallT+0.15,w+0.40,0.11,0.28);
      for(const sx of [-1,1]) e.panel(parent,trim,u+sx*(w/2+0.07),yBot+h+0.01,wallT+0.09,0.09,0.16,0.14);
    }
    const fT=0.075,fD=0.11;
    e.panel(parent,darkWood,u-w/2+fT/2,yc,wallT+0.055,fT,h,fD);
    e.panel(parent,darkWood,u+w/2-fT/2,yc,wallT+0.055,fT,h,fD);
    e.panel(parent,darkWood,u,yBot+fT/2,wallT+0.055,w,fT,fD);
    e.panel(parent,darkWood,u,yBot+h-fT/2,wallT+0.055,w,fT,fD);
    if(!far){
      e.panel(parent,darkWood,u,yc,wallT+0.092,0.055,h-fT,0.065);
      for(let m=1;m<=3;m++)
        e.panel(parent,darkWood,u,yBot+h*m/4,wallT+0.092,w-fT,0.045,0.060);
    }
  }

  // Helper: 1/F horizontal white timber louver transom frieze (3 framed panels with GLSL slats, measured ~0.84 m on 40.jpg)
  function transomLouvers(parent,e,u,span){
    const y0=Y.f1Soffit-0.86,y1=Y.f1Soffit-0.02,h=y1-y0,yc=(y0+y1)/2;
    e.panel(parent,transomLouverMat,u,yc,0.0,span-0.04,h-0.04,0.06);
    e.panel(parent,trim,u,y0+0.035,0.0,span,0.07,0.14);
    e.panel(parent,trim,u,y1-0.035,0.0,span,0.07,0.14);
    if(!far){
      for(const s of [-0.165,0.165]) e.panel(parent,trim,u+s*span,yc,0.0,0.065,h,0.12);
    }
  }

  // Helper: West & East 1/F enclosed veranda screens — 3 vertical dark-wood frames holding BRIGHT WHITE horizontal louvers (58.jpg, 11.jpg!)
  function enclosedLouverBay(parent,e,u,span){
    const y0=Y.balTop+0.02,y1=Y.f1Soffit-0.86,h=y1-y0,yc=(y0+y1)/2;
    const bh=Y.balTop-Y.f1Floor;
    e.panel(parent,trim,u,Y.f1Floor+bh/2,0.0,span,bh,0.22);
    e.panel(parent,trim,u,Y.balTop-0.04,0.0,span+0.08,0.10,0.34);
    if(!far){
      for(const su of [-0.30,0,0.30])
        e.panel(parent,innerDark,u+su*span,Y.f1Floor+bh*0.52,0.0,0.09,0.44,0.24);
    }
    // Crisp dark espresso 3-panel timber frames enclosing bright white horizontal louver slats (58.jpg!)
    e.panel(parent,westLouverMat,u,yc,0.005,span-0.10,h-0.08,0.055);
    e.panel(parent,darkWood,u,y0+0.045,0.015,span-0.04,0.09,0.11);
    e.panel(parent,darkWood,u,y1-0.045,0.015,span-0.04,0.09,0.11);
    e.panel(parent,darkWood,u,yc,0.015,span-0.04,0.075,0.105);
    const nPanels=3;
    for(let p=0;p<=nPanels;p++){
      e.panel(parent,darkWood,u-span/2+span*p/nPanels,yc,0.015,0.08,h,0.115);
    }
    transomLouvers(parent,e,u,span);
  }

  function placeDoric(parent,material,x,y,z,scaleR,h,rotY=0){
    if(fine) fine.addDoric(parent,material,x,y,z,scaleR,h,rotY);
    else{
      tube(parent,material,x,y+h/2,z,0.225*scaleR,h,0.19*scaleR,10);
      box(parent,material,x,y+h-0.05,z,0.62*scaleR,0.10,0.62*scaleR,rotY);
    }
  }
  function placeIonic(parent,material,x,y,z,scaleR,h,rotY=0){
    if(fine) fine.addIonic(parent,material,x,y,z,scaleR,h,rotY);
    else{
      tube(parent,material,x,y+h/2,z,0.195*scaleR,h,0.17*scaleR,10);
      box(parent,material,x,y+h-0.08,z,0.58*scaleR,0.16,0.44*scaleR,rotY);
    }
  }
  function placeBalustrade(parent,x,y,z,span,rotY=0){
    if(fine) fine.addBalustrade(parent,x,y,z,span,rotY);
    else{
      box(parent,trim,x,y+0.56,z,span,1.12,0.22,rotY);
      box(parent,trim,x,y+1.06,z,span+0.06,0.10,0.32,rotY);
    }
  }

  // Helper: Pitched hipped rectangular roof prism with ridge & hip caps
  function hippedRoof(parent,x0,x1,z0,z1,yEaves,yRidge,matTile,matRidge,insetX=null,insetZ=null){
    const w=x1-x0,d=z1-z0;
    const rx=insetX??Math.min(w,d)*0.48;
    const rz=insetZ??Math.min(w,d)*0.48;
    const p0=[x0,yEaves,z0],p1=[x1,yEaves,z0],p2=[x1,yEaves,z1],p3=[x0,yEaves,z1];
    if(w>=d){
      const r0=[x0+rx,yRidge,(z0+z1)/2],r1=[x1-rx,yRidge,(z0+z1)/2];
      face(parent,matTile,p0,p1,r1,r0);
      face(parent,matTile,p2,p3,r0,r1);
      face(parent,matTile,p3,p0,r0);
      face(parent,matTile,p1,p2,r1);
      beam(parent,matRidge,r0,r1,0.20,0.16);
      for(const [a,b] of [[p0,r0],[p3,r0],[p1,r1],[p2,r1]]) beam(parent,matRidge,a,b,0.16,0.14);
    }else{
      const r0=[(x0+x1)/2,yRidge,z0+rz],r1=[(x0+x1)/2,yRidge,z1-rz];
      face(parent,matTile,p3,p0,r0,r1);
      face(parent,matTile,p1,p2,r1,r0);
      face(parent,matTile,p0,p1,r0);
      face(parent,matTile,p2,p3,r1);
      beam(parent,matRidge,r0,r1,0.20,0.16);
      for(const [a,b] of [[p0,r0],[p1,r0],[p2,r1],[p3,r1]]) beam(parent,matRidge,a,b,0.16,0.14);
    }
  }

  // ============================================================================
  // 1. FLAGSTAFF HOUSE MAIN BUILDING (1846) — EXACT 11-BAY SOUTH FACADE & FLAT PERIMETER VERANDA ROOF!
  // ============================================================================

  // (a) Raised charcoal-slate veranda terrace plinth (South/West/East) + light warm-grey stone North veranda floor (38.jpg!)
  box(base,slateDeck,MX,Y.deck/2,MZ+0.12,W+0.56,Y.deck,D+0.52);
  box(base,slateDeck,MX,0.07,Z1+0.36,W+0.68,0.14,0.34);
  // Light warm-grey dressed stone paving across North recessed veranda floor (38.jpg, Finding #12!)
  box(base,northStoneMat,MX,Y.deck+0.01,(Z0+nWallZ)/2,nRecX1-nRecX0+0.6,0.03,nWallZ-Z0+0.3);

  // (b) Main 2-storey solid masonry core (starting cleanly behind South Col 2 & Col 11 so West & East verandas wrap cleanly!)
  const mainZ0=nWallZ,mainZ1=coreZ1;
  const mainD=mainZ1-mainZ0,mainZC=(mainZ0+mainZ1)/2;
  const coreW=coreX1-coreX0,coreXC=(coreX0+coreX1)/2;
  const entCX=(southCols[5]+southCols[6])/2; // Exact Bay 6 center (= MX = -4.245)
  const entHalfW=1.35;
  const westCoreW=(entCX-entHalfW)-coreX0;
  const eastCoreW=coreX1-(entCX+entHalfW);
  box(body,stucco,coreX0+westCoreW/2,(Y.deck+Y.f1Floor)/2,mainZC,westCoreW,Y.f1Floor-Y.deck,mainD);
  box(body,stucco,entCX+entHalfW+eastCoreW/2,(Y.deck+Y.f1Floor)/2,mainZC,eastCoreW,Y.f1Floor-Y.deck,mainD);
  // Solid core behind recessed entrance vestibule (back at coreZ1 - 2.78) + upper spandrel wall above arch
  box(body,stucco,entCX,(Y.deck+Y.f1Floor)/2,(mainZ0+coreZ1-2.78)/2,entHalfW*2,Y.f1Floor-Y.deck,mainD-2.78);
  box(body,stucco,entCX,(Y.deck+4.46+Y.f1Floor)/2,coreZ1-1.39,entHalfW*2,Y.f1Floor-(Y.deck+4.46),2.78);
  box(body,stucco,coreXC,(Y.f1Floor+Y.eaves-0.08)/2,mainZC,coreW,Y.eaves-0.08-Y.f1Floor,mainD);

  // NW & NE protruding 2-bay North wings (top tucked 8 cm below flatRoofDeck to avoid coplanar roof flicker)
  const wingD=nWallZ-coreZ0,wingZC=(coreZ0+nWallZ)/2;
  box(body,stucco,coreX0+nWingW/2,(Y.deck+Y.eaves-0.08)/2,wingZC,nWingW,Y.eaves-0.08-Y.deck,wingD);
  box(body,stucco,coreX1-nWingW/2,(Y.deck+Y.eaves-0.08)/2,wingZC,nWingW,Y.eaves-0.08-Y.deck,wingD);

  // (c) Veranda floor slabs, entablatures, cornices & dark brown gutter fascias
  //     Veranda trim soffit slabs stop cleanly behind outer stucco architraves (ZERO coplanar overlap!)
  box(body,trim,MX,(Y.gfSoffit+Y.f1Floor-0.18)/2,Z1-verS/2-0.14,W-0.30,Y.f1Floor-0.18-Y.gfSoffit,verS-0.04);
  box(body,stucco,MX,Y.gfSoffit+0.36,Z1+0.02,W+0.20,0.72,0.30);
  box(body,trim,MX,Y.f1Floor-0.22,Z1+0.10,W+0.36,0.16,0.44);
  box(body,fasciaDark,MX,Y.f1Floor-0.06,Z1+0.16,W+0.44,0.18,0.52);
  for(const [sx,vx,vd] of [[-1,X0+verW/2,verW],[1,X1-verE/2,verE]]){
    const ex=sx<0?X0:X1;
    box(body,trim,vx-sx*0.14,(Y.gfSoffit+Y.f1Floor-0.18)/2,MZ,vd-0.04,Y.f1Floor-0.18-Y.gfSoffit,D-0.30);
    box(body,stucco,ex+sx*0.02,Y.gfSoffit+0.36,MZ,0.30,0.72,D+0.20);
    box(body,trim,ex+sx*0.10,Y.f1Floor-0.22,MZ,0.44,0.16,D+0.36);
    box(body,fasciaDark,ex+sx*0.16,Y.f1Floor-0.06,MZ,0.52,0.18,D+0.44);
  }
  box(body,trim,MX,(Y.gfSoffit+Y.f1Floor-0.14)/2,(Z0+0.14+nWallZ)/2,nRecX1-nRecX0-0.08,Y.f1Floor-0.14-Y.gfSoffit,nWallZ-Z0-0.14);
  box(body,trim,MX,Y.f1Floor-0.20,Z0-0.06,W+0.36,0.18,0.36);
  box(body,fasciaDark,MX,Y.f1Floor-0.05,Z0+0.18,nRecX1-nRecX0+0.3,0.16,0.52);
  for(const wx of [coreX0+nWingW/2,coreX1-nWingW/2]){
    box(body,trim,wx,Y.f1Floor-0.14,Z0-0.10,nWingW+0.16,0.22,0.26);
  }

  // Narrow upper entablature above 1/F louvers (0.42 m slim white architrave + stepped cornice, measured on 40.jpg!)
  // directly topped by the dark brown roof gutter at the top facade edge; wide flat pale-white veranda roof deck sits flush inside (52.jpg!)
  box(roof,stucco,MX,Y.f1Soffit+0.19,Z1-verS/2,W,0.38,verS+0.16);
  box(roof,stucco,X0+verW/2,Y.f1Soffit+0.19,MZ,verW+0.16,0.38,D);
  box(roof,stucco,X1-verE/2,Y.f1Soffit+0.19,MZ,verE+0.16,0.38,D);
  box(roof,stucco,MX,Y.f1Soffit+0.19,(Z0+nWallZ)/2,W,0.38,nWallZ-Z0+0.1);
  box(roof,trim,MX,Y.f1Soffit+0.34,MZ,W+0.36,0.12,D+0.36);
  box(roof,trim,MX,Y.f1Soffit+0.44,MZ,W+0.58,0.12,D+0.58);
  // Dark brown overhanging roof gutter & fascia ONLY along the 4 OUTER PERIMETER EDGES (never covering the flat white roof deck! 40.jpg + 52.jpg!)
  const gRim=0.40;
  box(roof,fasciaDark,MX,Y.eaves-0.02,Z1+0.16,W+0.70,0.22,gRim);
  box(roof,fasciaDark,MX,Y.eaves-0.02,Z0-0.16,W+0.70,0.22,gRim);
  box(roof,fasciaDark,X0-0.16,Y.eaves-0.02,MZ,gRim,0.22,D+0.70);
  box(roof,fasciaDark,X1+0.16,Y.eaves-0.02,MZ,gRim,0.22,D+0.70);
  // Crisp white interior parapet curb tucked FLUSH inside the dark outer gutter (bright white frame in 52.jpg aerial, hidden behind gutter from street!)
  box(roof,trim,MX,Y.eaves-0.02,Z1-0.22,W-0.08,0.18,0.38);
  box(roof,trim,MX,Y.eaves-0.02,Z0+0.22,W-0.08,0.18,0.38);
  box(roof,trim,X0+0.22,Y.eaves-0.02,MZ,0.38,0.18,D-0.08);
  box(roof,trim,X1-0.22,Y.eaves-0.02,MZ,0.38,0.18,D-0.08);
  // WIDE FLAT WHITE / PALE-GREY VERANDA PERIMETER ROOF DECK inside the gutter rim (clearly visible bright pale white in 52.jpg!)
  box(roof,flatRoofDeck,MX,Y.eaves-0.08,MZ,W-0.44,0.16,D-0.44);

  // (d) SOUTH FACADE — EXACT 11 BAYS (12 COLUMNS), MAIN DARK-TIMBER ARCHED ENTRANCE IN BAY 6 (11.jpg, 44.jpg, 46.jpg, 40.jpg!)
  const southWallEdge=edge([X0,coreZ1],[X1,coreZ1]);
  const southColEdge=edge([X0,Z1-0.35],[X1,Z1-0.35]);
  for(let i=0;i<=11;i++){
    const cx=southCols[i];
    box(body,trim,cx,(Y.deck+Y.plinthTop)/2,Z1-0.35,0.64,Y.plinthTop-Y.deck,0.64);
    placeDoric(body,trim,cx,Y.plinthTop,Z1-0.35,0.96,Y.gfSoffit-Y.plinthTop,0);
    box(body,trim,cx,(Y.f1Floor+Y.balTop)/2,Z1-0.35,0.52,Y.balTop-Y.f1Floor,0.46);
    placeDoric(body,trim,cx,Y.f1Floor,Z1-0.35,0.82,Y.f1Soffit-Y.f1Floor,0);
  }
  for(let i=0;i<11;i++){
    const cx=(southCols[i]+southCols[i+1])/2;
    const uCol=cx-MX;
    const clearW=southBayW-0.48;
    placeBalustrade(body,cx,Y.f1Floor,Z1-0.35,clearW,0);
    transomLouvers(body,southColEdge,uCol,clearW);

    if(i===5){
      // Bay 6: Main Arched Entrance (2022–2026 dark varnished solid timber double doors + recessed fanlight + chandelier lobby!)
      if(fine) fine.addEntrancePortal(cx,coreZ1);
      else{
        box(base,doorTimber,cx,Y.deck+1.6,coreZ1+0.02,2.60,3.2,0.12);
        box(base,doorGlass,cx,Y.deck+1.55,coreZ1+0.06,2.30,2.9,0.06);
      }
      // Bay 6 1/F window centered above entrance (deep-shaded dark interior louver!)
      frenchWin(body,southWallEdge,uCol,Y.f1Floor+0.70,1.44,2.80,0.0,false,true);
    }else if(i>=1&&i<=4){
      // Bays 2, 3, 4, 5 (4 tall G/F French casements left of main entrance — exact match to 11.jpg!)
      frenchWin(body,southWallEdge,uCol,Y.deck+0.80,1.42,2.98,0.0,false,false);
      frenchWin(body,southWallEdge,uCol,Y.f1Floor+0.70,1.42,2.80,0.0,false,true);
    }else if(i===6||i===7){
      // Bays 7 & 8 (2 tall G/F French casements right of main entrance before wheelchair ramp & corridor — 40.jpg!)
      frenchWin(body,southWallEdge,uCol,Y.deck+0.80,1.42,2.98,0.0,false,false);
      frenchWin(body,southWallEdge,uCol,Y.f1Floor+0.70,1.42,2.80,0.0,false,true);
    }else if(i===8||i===9){
      // Bays 9 & 10 (1/F veranda continues cleanly across the top of the red-tiled corridor to Bay 11!)
      frenchWin(body,southWallEdge,uCol,Y.f1Floor+0.70,1.42,2.80,0.0,false,true);
    }
  }

  // (e) WEST & EAST 5-BAY FACADES (6 columns; open G/F veranda + BRIGHT WHITE horizontal louvers in 3 dark frames on 1/F! 58.jpg, 11.jpg)
  const westColEdge=edge([X0+0.35,Z0],[X0+0.35,Z1]);
  const westWallEdge=edge([coreX0,Z0],[coreX0,Z1]);
  const eastColEdge=edge([X1-0.35,Z1],[X1-0.35,Z0]);
  const eastWallEdge=edge([coreX1,Z1],[coreX1,Z0]);
  for(let j=1;j<=5;j++){
    const cz=sideZ[j];
    for(const cx of [X0+0.35,X1-0.35]){
      box(body,trim,cx,(Y.deck+Y.plinthTop)/2,cz,0.64,Y.plinthTop-Y.deck,0.64);
      placeDoric(body,trim,cx,Y.plinthTop,cz,0.96,Y.gfSoffit-Y.plinthTop,pi/2);
      box(body,trim,cx,(Y.f1Floor+Y.balTop)/2,cz,0.46,Y.balTop-Y.f1Floor,0.52);
      placeDoric(body,trim,cx,Y.f1Floor,cz,0.82,Y.f1Soffit-Y.f1Floor,pi/2);
    }
  }
  for(let j=0;j<5;j++){
    const cz=(sideZ[j]+sideZ[j+1])/2;
    const clearW=sideBayW-0.56;
    enclosedLouverBay(body,westColEdge,MZ-cz,clearW);
    enclosedLouverBay(body,eastColEdge,cz-MZ,clearW);
  }
  // West & East G/F walls start cleanly behind SW/SE Column 2 -> 4 tall white-louvered windows (NO 5th corner window or half-open shutter! Finding #13)
  for(const cz of [-8.8,-13.2,-17.6,-22.0]){
    frenchWin(body,westWallEdge,MZ-cz,Y.deck+0.80,1.46,2.98,0.0,false,false);
    frenchWin(body,eastWallEdge,cz-MZ,Y.deck+0.80,1.46,2.98,0.0,false,false);
  }
  // North return bays of West & East 1/F enclosed white-louvered verandas with 3-slot solid parapets (58.jpg!)
  const nEndWest=edge([X0+verW,Z0+0.35],[X0,Z0+0.35]);
  const nEndEast=edge([X1,Z0+0.35],[X1-verE,Z0+0.35]);
  enclosedLouverBay(body,nEndWest,0,verW-0.46);
  enclosedLouverBay(body,nEndEast,0,verE-0.46);

  // (f) HISTORIC 1846 NORTH FACADE (2-5-2 layout: Granite G/F Doric + White 1/F Ionic + Wing Window Hoods + Bay 4 White Glazed Door! 38.jpg, 58.jpg)
  const northWingEdge=edge([X1,Z0],[X0,Z0]);
  const northInnerEdge=edge([X1,nWallZ],[X0,nWallZ]);
  const northColEdge=edge([X1,nColZ],[X0,nColZ]);
  for(const baseX of [coreX0,coreX1-nWingW]){
    for(const f of [0.28,0.72]){
      const wx=baseX+nWingW*f;
      frenchWin(body,northWingEdge,MX-wx,Y.deck+0.80,1.44,2.98,0.0,true,false);
      frenchWin(body,northWingEdge,MX-wx,Y.f1Floor+0.72,1.44,2.80,0.0,true,false);
    }
  }
  for(let k=0;k<=5;k++){
    const cx=nCols[k];
    const isPilaster=(k===0||k===5);
    placeDoric(body,isPilaster?trim:graniteCol,cx,Y.deck,nColZ,isPilaster?0.90:0.98,Y.gfSoffit-Y.deck,pi);
    box(body,trim,cx,(Y.f1Floor+Y.balTop)/2,nColZ,0.52,Y.balTop-Y.f1Floor,0.44);
    placeIonic(body,trim,cx,Y.f1Floor,nColZ,0.88,Y.f1Soffit-Y.f1Floor,pi);
  }
  for(let k=0;k<5;k++){
    const cx=(nCols[k]+nCols[k+1])/2;
    const uN=MX-cx;
    const clearW=northBayW-0.48;
    placeBalustrade(body,cx,Y.f1Floor,nColZ,clearW,pi);
    transomLouvers(body,northColEdge,uN,clearW);
    if(k===1){
      // Bay 4 from left in 38.jpg (= 2nd bay from West in 58.jpg): WHITE-PAINTED MULTI-PANE GLAZED FRENCH DOOR! (Finding #12)
      const dw=1.52,dh=3.48,dy=Y.deck+dh/2;
      northInnerEdge.panel(body,innerDark,uN,dy,0.015,dw-0.06,dh-0.06,0.04);
      northInnerEdge.panel(body,winGlass,uN,dy,0.055,dw-0.14,dh-0.14,0.02);
      // White painted double-leaf French door frame, kick panel & crisp multi-pane grid (38.jpg!)
      northInnerEdge.panel(body,trim,uN-dw/2+0.045,dy,0.06,0.09,dh,0.08);
      northInnerEdge.panel(body,trim,uN+dw/2-0.045,dy,0.06,0.09,dh,0.08);
      northInnerEdge.panel(body,trim,uN,Y.deck+dh-0.045,0.06,dw,0.09,0.08);
      northInnerEdge.panel(body,trim,uN,Y.deck+0.44,0.06,dw-0.08,0.88,0.07);
      northInnerEdge.panel(body,trim,uN,dy,0.065,0.075,dh-0.08,0.075);
      for(const sx of [-0.36,0.36]) northInnerEdge.panel(body,trim,uN+sx,Y.deck+2.14,0.065,0.036,2.54,0.055);
      for(let r=0;r<4;r++) northInnerEdge.panel(body,trim,uN,Y.deck+1.26+r*0.52,0.065,dw-0.14,0.036,0.055);
    }else{
      frenchWin(body,northInnerEdge,uN,Y.deck+0.20,1.48,3.44,0.0,false,false);
    }
    frenchWin(body,northInnerEdge,uN,Y.f1Floor+0.72,1.44,2.80,0.0,false,true);
  }

  // (g) INSET LOWER-PROFILE DOUBLE-RIDGE (M-VALLEY) DUSTY-ROSE TILE ROOF + 4 TALL WHITE CHIMNEYS (52.jpg, 40.jpg!)
  //     Strictly inset over inner core -> wide flat white veranda roof deck wraps all 4 sides!
  const rx0=coreX0+0.25,rx1=coreX1-0.25,rz0=Z0+3.10,rz1=coreZ1;
  const rMidZ=(rz0+rz1)/2;
  // Subtle white roof curb ring supporting the inset double-ridge pitched roof (proud by 5 cm of flatRoofDeck)
  box(roof,trim,(rx0+rx1)/2,Y.eaves-0.03,rMidZ,rx1-rx0+0.22,0.16,rz1-rz0+0.22);
  hippedRoof(roof,rx0,rx1,rz0,rMidZ,Y.eaves-0.06,Y.ridge,terracotta,ridgeCream,3.9,null);
  hippedRoof(roof,rx0,rx1,rMidZ,rz1,Y.eaves-0.06,Y.ridge,terracotta,ridgeCream,3.9,null);
  const crX=2.20,crW=1.55;
  face(roof,terracotta,[crX,Y.ridge,rz0+(rMidZ-rz0)/2],[crX,Y.ridge,rMidZ+(rz1-rMidZ)/2],[crX-crW,Y.eaves-0.06,rMidZ]);
  face(roof,terracotta,[crX,Y.ridge,rMidZ+(rz1-rMidZ)/2],[crX,Y.ridge,rz0+(rMidZ-rz0)/2],[crX+crW,Y.eaves-0.06,rMidZ]);
  beam(roof,ridgeCream,[crX,Y.ridge+0.01,rz0+(rMidZ-rz0)/2],[crX,Y.ridge+0.01,rMidZ+(rz1-rMidZ)/2],0.18,0.16);
  // 4 tall sculptural neoclassical stucco chimneys rising cleanly ~2.8 m above the dark gutter (40.jpg, 52.jpg!)
  const chimneyPos=[
    [-11.8,Y.eaves-0.16,-18.75],
    [  3.6,Y.eaves-0.16,-18.75],
    [ -9.4,Y.eaves-0.16,-10.35],
    [  3.4,Y.eaves-0.16,-10.35]
  ];
  if(fine) fine.addChimneys(chimneyPos);
  else{
    for(const [cx,cy,cz] of chimneyPos){
      box(roof,stucco,cx,cy+1.45,cz,1.48,2.72,0.92);
      box(roof,chimneyCapMat,cx,cy+2.86,cz,1.84,0.22,1.24);
    }
  }

  // ============================================================================
  // 2. RED-TILED COVERED WALKWAY, TOILET WING & COMPACT SINGLE-STOREY VERANDA PAVILION
  //    Low-saturation dusty-rose terracotta tiles, tall vertical corridor louvers, East rear plinth skirting!
  // ============================================================================
  const cwW=cwX1-cwX0,cwL=cwZ1-cwZ0,cwXC=(cwX0+cwX1)/2,cwZC=(cwZ0+cwZ1)/2;
  box(body,stucco,cwXC,1.55,cwZC,cwW,3.10,cwL);
  // Grey stucco plinth skirting along Corridor East rear wall so zero bare white slab meets grass (Finding #15!)
  box(base,stuccoShade,cwX1+0.03,0.19,cwZC,0.08,0.38,cwL);
  box(base,northStoneMat,cwX1+0.24,0.03,cwZC,0.42,0.06,cwL);
  hippedRoof(roof,cwX0-0.45,cwX1+0.45,cwZ0-0.25,cwZ1+0.35,3.06,4.22,terracotta,ridgeTerra,null,1.8);
  const cwWestE=edge([cwX0,cwZ0],[cwX0,cwZ1]);
  // Narrow white service door right beside wheelchair ramp (40.jpg!) — perimeter dark frame, zero backing overlap
  cwWestE.panel(body,trim,-cwL/2+1.65,1.20,0.035,0.88,2.28,0.05);
  cwWestE.panel(body,darkWood,-cwL/2+1.65-0.465,1.20,0.04,0.055,2.38,0.07);
  cwWestE.panel(body,darkWood,-cwL/2+1.65+0.465,1.20,0.04,0.055,2.38,0.07);
  cwWestE.panel(body,darkWood,-cwL/2+1.65,2.365,0.04,0.985,0.055,0.07);
  // Tall vertical rectangular recessed white louver windows along Corridor West wall (40.jpg, 11.jpg — crisp white slats inside slim dark frame!)
  for(const zWin of [1.4,5.4,10.0,14.8,19.6,24.4]){
    const u=zWin-cwZC;
    cwWestE.panel(body,innerDark,u,1.76,0.014,0.92,1.58,0.024);
    cwWestE.panel(body,louverWhite,u,1.76,0.044,0.90,1.56,0.032);
    // 4 slim dark outer frame members framing the recessed white louvers (never covering the louvers!)
    cwWestE.panel(body,darkWood,u-0.48,1.76,0.056,0.065,1.68,0.065);
    cwWestE.panel(body,darkWood,u+0.48,1.76,0.056,0.065,1.68,0.065);
    cwWestE.panel(body,darkWood,u,2.57,0.056,1.02,0.065,0.065);
    cwWestE.panel(body,darkWood,u,0.95,0.056,1.02,0.065,0.065);
    cwWestE.panel(body,trim,u,0.88,0.08,1.12,0.08,0.16);
  }

  // (b) East projecting Toilet Wing (x = 7.6..15.8, z = 7.1..13.8) with East plinth skirting & windows
  box(body,stucco,11.70,1.55,10.45,8.20,3.10,6.70);
  box(base,stuccoShade,11.70,0.19,10.45,8.32,0.38,6.82);
  box(base,northStoneMat,11.70,0.03,10.45,8.80,0.06,7.30);
  hippedRoof(roof,7.40,16.25,6.65,14.25,3.06,4.42,terracotta,ridgeTerra,2.6,null);
  const twEastE=edge([15.8,13.8],[15.8,7.1]);
  for(const u of [-1.6,1.6]){
    twEastE.panel(body,louverWhite,u,1.86,0.040,0.80,1.26,0.035);
    twEastE.panel(body,darkWood,u-0.43,1.86,0.045,0.06,1.38,0.07);
    twEastE.panel(body,darkWood,u+0.43,1.86,0.045,0.06,1.38,0.07);
    twEastE.panel(body,darkWood,u,2.52,0.045,0.92,0.06,0.07);
    twEastE.panel(body,darkWood,u,1.20,0.045,0.92,0.06,0.07);
    twEastE.panel(body,trim,u,1.14,0.08,1.04,0.08,0.16);
  }

  // (c) Compact Single-Storey Red-Tiled Veranda Pavilion (13.jpg, 42.jpg, 53.jpg — Finding #6!)
  //     3 compact bays (4 slender white Tuscan columns) on BOTH SW & NW, near-flush pale-grey concrete floor,
  //     SW corner white paneled colonial door & deep-framed white louvered windows!
  const pvCoreW=pvX1-pvCoreX0,pvCoreD=pvCoreZ1-pvZ0;
  const pvCoreXC=(pvCoreX0+pvX1)/2,pvCoreZC=(pvZ0+pvCoreZ1)/2;
  // Near-flush pale warm-grey concrete veranda slab meeting brick paving seamlessly (NO thick dark stepped plinth!)
  box(base,northStoneMat,(pvX0+pvX1)/2,0.028,(pvZ0+pvZ1)/2,pvX1-pvX0+0.3,0.056,pvZ1-pvZ0+0.3);
  box(body,stucco,pvCoreXC,1.79,pvCoreZC,pvCoreW,3.58,pvCoreD);
  // Subtle stucco plinth skirting on East & North rear walls of Pavilion (Finding #15!)
  box(base,stuccoShade,pvX1+0.03,0.19,pvCoreZC,0.08,0.38,pvCoreD);
  box(body,trim,pvCoreXC,3.62,pvCoreZC,pvCoreW+0.24,0.14,pvCoreD+0.24);
  hippedRoof(roof,pvCoreX0-0.46,pvX1+0.46,pvZ0-0.40,pvCoreZ1+0.46,3.64,5.58,terracotta,ridgeTerra,3.4,null);
  // Central raised dusty-rose roof ridge vent box (13.jpg, 42.jpg, 53.jpg)
  box(roof,ridgeTerra,pvCoreXC,5.80,pvCoreZC,1.95,0.62,1.08);
  box(roof,chimneyCapMat,pvCoreXC,6.14,pvCoreZC,2.14,0.13,1.24);
  // Lower wraparound West & South dusty-rose lean-to veranda roofs with terracotta hip roll cap
  const vY0=2.66,vY1=3.28;
  face(roof,terracotta,[pvX0-0.35,vY0,pvZ0-0.25],[pvCoreX0,vY1,pvZ0-0.25],[pvCoreX0,vY1,pvCoreZ1],[pvX0-0.35,vY0,pvZ1+0.35]);
  face(roof,terracotta,[pvX0-0.35,vY0,pvZ1+0.35],[pvCoreX0,vY1,pvCoreZ1],[pvX1+0.35,vY1,pvCoreZ1],[pvX1+0.35,vY0,pvZ1+0.35]);
  beam(roof,ridgeTerra,[pvX0-0.35,vY0,pvZ1+0.35],[pvCoreX0,vY1,pvCoreZ1],0.18,0.16);
  box(roof,ridgeTerra,pvX0-0.32,vY0-0.01,(pvZ0+pvZ1)/2,0.10,0.10,pvZ1-pvZ0+0.6);
  box(roof,ridgeTerra,(pvX0+pvX1)/2,vY0-0.01,pvZ1+0.32,pvX1-pvX0+0.7,0.10,0.10);
  box(body,trim,pvX0+0.12,vY0-0.06,(pvZ0+pvZ1)/2,0.20,0.16,pvZ1-pvZ0);
  box(body,trim,(pvX0+pvX1)/2,vY0-0.06,pvZ1-0.12,pvX1-pvX0,0.16,0.20);
  // 7 slender white Tuscan columns forming 3 compact bays on West (NW) AND 3 compact bays on South (SW) (13.jpg, 42.jpg!)
  const pvCols=[
    [pvX0+0.12,29.6],[pvX0+0.12,33.3],[pvX0+0.12,37.0],[pvX0+0.12,pvZ1-0.12],
    [3.15,pvZ1-0.12],[7.80,pvZ1-0.12],[pvX1-0.15,pvZ1-0.12]
  ];
  for(const [cx,cz] of pvCols){
    tube(base,northStoneMat,cx,0.08,cz,0.22,0.08,0.24,10);
    placeDoric(body,trim,cx,0.10,cz,0.48,vY0-0.18,0);
  }
  const pvWestE=edge([pvCoreX0,pvZ0],[pvCoreX0,pvCoreZ1]);
  const pvSouthE=edge([pvCoreX0,pvCoreZ1],[pvX1,pvCoreZ1]);
  // West wall: 3 deep-framed white-louvered windows + SW corner recessed WHITE PANELED COLONIAL DOOR (13.jpg, 42.jpg!)
  for(const wu of [-3.3,-1.2,0.9]) frenchWin(body,pvWestE,wu,0.72,1.12,1.76,0.0,false,false);
  pvWestE.panel(body,trim,3.1,1.26,0.040,1.08,2.30,0.050);
  pvWestE.panel(body,darkWood,3.1-0.58,1.28,0.045,0.08,2.42,0.08);
  pvWestE.panel(body,darkWood,3.1+0.58,1.28,0.045,0.08,2.42,0.08);
  pvWestE.panel(body,darkWood,3.1,2.45,0.045,1.24,0.08,0.08);
  if(!far){
    // Crisp recessed door panels & stile relief on white colonial corner door (13.jpg!)
    pvWestE.panel(body,stuccoShade,3.1,1.72,0.092,0.72,0.88,0.014);
    pvWestE.panel(body,stuccoShade,3.1,0.74,0.092,0.72,0.76,0.014);
  }
  // South wall: 3 deep-framed white-louvered windows centered across the 3 compact SW bays (13.jpg, 53.jpg!)
  for(const su of [-3.4,0.1,3.5]) frenchWin(body,pvSouthE,su,0.72,1.12,1.76,0.0,false,false);

  // ============================================================================
  // 3. THE K.S. LO GALLERY (羅桂祥茶藝館, OSM way/114734096; 12.jpg, 41.jpg, 53.jpg, 56.jpg — Finding #5 & #7!)
  // ============================================================================
  const ksH=9.85,ksF1=4.55;
  ksEdge.panel(body,stucco,0,(ksH-0.12)/2,-ksDepth/2,ksEdge.w,ksH-0.12,ksDepth);
  // Bold 2-stepped projecting horizontal stringcourses & upper classical cornices wrapping the entire gallery (12.jpg, 56.jpg!)
  ksEdge.panel(body,trim,0,ksF1-0.08,-ksDepth/2,ksEdge.w+0.36,0.18,ksDepth+0.36);
  ksEdge.panel(body,trim,0,ksF1+0.08,-ksDepth/2,ksEdge.w+0.56,0.20,ksDepth+0.56);
  ksEdge.panel(body,trim,0,ksH-0.78,-ksDepth/2,ksEdge.w+0.36,0.18,ksDepth+0.36);
  ksEdge.panel(body,trim,0,ksH-0.58,-ksDepth/2,ksEdge.w+0.58,0.24,ksDepth+0.58);
  ksEdge.panel(body,trim,0,ksH-0.12,-ksDepth/2,ksEdge.w+0.30,0.26,ksDepth+0.30);
  const ksRoofG=new T.Group();
  ksRoofG.position.set(ksOrigin[0],0,ksOrigin[1]);
  ksRoofG.rotation.y=ksAngle;
  roof.add(ksRoofG);
  hippedRoof(ksRoofG,-ksEdge.w/2+0.8,ksEdge.w/2-0.8,-ksDepth/2+0.8,ksDepth/2-0.8,ksH-0.10,ksH+1.35,terracotta,ridgeTerra,3.4,null);

  // Central projecting neoclassical portico with bold stepped mouldings (12.jpg, 41.jpg, 56.jpg)
  const pW=5.20,pD=1.20;
  ksEdge.panel(body,stucco,-1.88,(ksF1-0.08)/2,pD/2,1.44,ksF1-0.08,pD);
  ksEdge.panel(body,stucco, 1.88,(ksF1-0.08)/2,pD/2,1.44,ksF1-0.08,pD);
  ksEdge.panel(body,stucco, 0.0, 3.84,  pD/2,pW,1.28,pD);
  ksEdge.panel(body,trim,0,3.46,pD+0.36,3.55,0.24,0.86);
  ksEdge.panel(body,trim,0,ksF1-0.06,pD/2+0.12,pW+0.38,0.18,pD+0.38);
  ksEdge.panel(body,trim,0,ksF1+0.10,pD/2+0.18,pW+0.62,0.22,pD+0.54);

  // Warm amber-lit interior K.S. Lo entrance lobby + DARK TIMBER DOUBLE 6-PANE GLASS DOORS + WIDE CLEAR TRANSOM (12.jpg, 56.jpg!)
  ksEdge.panel(base,ksLobbyWarm,0,1.72,-0.58,2.30,3.40,0.16);
  ksEdge.panel(base,ksLobbyWarm,-1.14,1.72,-0.25,0.10,3.40,0.68);
  ksEdge.panel(base,ksLobbyWarm, 1.14,1.72,-0.25,0.10,3.40,0.68);
  ksEdge.panel(base,doorGlass,0,1.66,0.06,2.20,3.26,0.03);
  // Dark warm-brown solid timber outer jambs, transom bar & twin multi-pane glass doors (NO single orange plank door!)
  ksEdge.panel(base,doorTimber,-1.12,1.68,0.08,0.14,3.34,0.12);
  ksEdge.panel(base,doorTimber, 1.12,1.68,0.08,0.14,3.34,0.12);
  ksEdge.panel(base,doorTimber, 0.00,3.28,0.08,2.38,0.14,0.12);
  ksEdge.panel(base,doorTimber, 0.00,2.50,0.09,2.24,0.12,0.11); // Crisp horizontal transom bar separating doors & wide clear transom!
  for(const s of [-1,1]){
    // Double door stiles, kick panels, 3-pane vertical glass mullions & pull bars (12.jpg, 56.jpg!)
    ksEdge.panel(base,doorTimber,s*0.045,1.25,0.09,0.075,2.48,0.08);
    ksEdge.panel(base,doorTimber,s*1.02,1.25,0.09,0.075,2.48,0.08);
    ksEdge.panel(base,doorTimber,s*0.53,0.26,0.09,0.92,0.52,0.075);
    ksEdge.panel(base,doorTimber,s*0.53,2.42,0.09,0.92,0.08,0.075);
    for(const my of [1.14,1.78]) ksEdge.panel(base,doorTimber,s*0.53,my,0.09,0.90,0.045,0.06);
    ksEdge.panel(base,doorTimber,s*0.53,1.46,0.09,0.045,1.92,0.06);
  }

  // 1/F Portico: TWO STOUT DORIC COLUMNS (scaleR 1.32) flanking COMPLETE SEMICIRCULAR RADIATING ARCH WINDOW (ZERO grey crescent gap! 12.jpg, 56.jpg!)
  for(const sx of [-1.84,1.84]){
    const cPt=ksEdge.pt(sx,ksF1+0.20,pD-0.36);
    placeDoric(body,trim,cPt[0],cPt[1],cPt[2],1.32,3.66,ksAngle);
  }
  ksEdge.panel(body,stucco,0,ksH-0.78,pD/2,pW+0.16,1.52,pD+0.12);
  ksEdge.panel(body,trim,0,ksH-0.58,pD/2+0.18,pW+0.64,0.26,pD+0.52);
  ksEdge.panel(body,trim,0,ksH-0.08,pD/2+0.10,pW+0.36,0.26,pD+0.34);
  // Rectangular lower half + seamless semicircular upper half backed with unified warm-dark interior (12.jpg, 56.jpg — ZERO split, ZERO flicker!)
  ksEdge.panel(body,ksUpperBack,0,6.32,0.025,1.88,2.22,0.03);
  ksEdge.panel(body,winGlass,0,6.32,0.075,1.76,2.14,0.020);
  ksEdge.panel(body,darkWood,-0.92,6.32,0.08,0.09,2.22,0.10);
  ksEdge.panel(body,darkWood, 0.92,6.32,0.08,0.09,2.22,0.10);
  ksEdge.panel(body,darkWood, 0.00,5.24,0.08,1.92,0.09,0.10);
  ksEdge.panel(body,darkWood, 0.00,7.42,0.085,1.88,0.075,0.09);
  for(const fx of [-0.46,0,0.46]) ksEdge.panel(body,darkWood,fx,6.32,0.088,0.045,2.16,0.04);
  for(const fy of [5.80,6.36,6.92]) ksEdge.panel(body,darkWood,0,fy,0.088,1.80,0.045,0.04);
  // Complete semicircular radiating arched top matching lower warm-dark interior seamlessly
  const ksArchY=7.42;
  const addKsArch=(geo,material,dz)=>{
    const pt=ksEdge.pt(0,ksArchY,dz);
    const m=new T.Mesh(geo,material);
    m.position.set(pt[0],pt[1],pt[2]);
    m.rotation.y=ksAngle;
    body.add(m);
  };
  addKsArch(new T.CircleGeometry(0.94,20,0,pi),ksUpperBack,0.04);
  addKsArch(new T.CircleGeometry(0.90,20,0,pi),winGlass,0.075);
  addKsArch(new T.RingGeometry(0.86,0.97,20,1,0,pi),darkWood,0.09);
  addKsArch(new T.RingGeometry(0.42,0.47,16,1,0,pi),darkWood,0.09);
  if(!far){
    for(let k=1;k<=5;k++){
      const a=pi*k/6;
      const p0=ksEdge.pt(0.10*Math.cos(a),ksArchY+0.10*Math.sin(a),0.088);
      const p1=ksEdge.pt(0.90*Math.cos(a),ksArchY+0.90*Math.sin(a),0.088);
      beam(body,darkWood,p0,p1,0.038);
    }
  }

  // Slender classical K.S. Lo front, South & East windows (narrowed w = 0.96 m matching 12.jpg & 56.jpg!)
  for(const u of [-5.85,-3.75,3.75,5.85]){
    frenchWin(body,ksEdge,u,0.92,0.96,2.68,0.0,false,false);
    frenchWin(body,ksEdge,u,ksF1+0.98,0.96,2.58,0.0,false,false);
  }
  const ksSouthE=edge(ksB,[29.35,59.22]);
  for(const u of [-3.6,-1.2,1.2,3.6]){
    frenchWin(body,ksSouthE,u,0.92,0.96,2.64,0.0,false,false);
    frenchWin(body,ksSouthE,u,ksF1+0.98,0.96,2.56,0.0,false,false);
  }
  const ksBackA=ksEdge.pt(ksEdge.w/2,0,-ksDepth),ksBackB=ksEdge.pt(-ksEdge.w/2,0,-ksDepth);
  const ksBackE=edge([ksBackA[0],ksBackA[2]],[ksBackB[0],ksBackB[2]]);
  for(const u of [-4.8,-1.6,1.6,4.8]){
    frenchWin(body,ksBackE,u,0.92,0.96,2.64,0.0,false,false);
    frenchWin(body,ksBackE,u,ksF1+0.98,0.96,2.56,0.0,false,false);
  }

  // NW Octagonal 2-Storey Corner Gallery Bay of K.S. Lo (12.jpg, 53.jpg, 56.jpg!)
  // Bold stepped mouldings, transparent warm-lit gallery windows, and glazed pyramidal skylight lantern peeking cleanly above parapet!
  const octX=23.7,octZ=36.9,octR=3.95,octH=9.25;
  tube(body,stucco,octX,(octH-0.12)/2,octZ,octR,octH-0.12,octR,8);
  tube(body,trim,octX,ksF1-0.06,octZ,octR+0.14,0.16,octR+0.14,8);
  tube(body,trim,octX,ksF1+0.09,octZ,octR+0.24,0.20,octR+0.24,8);
  tube(body,trim,octX,octH-0.55,octZ,octR+0.24,0.22,octR+0.24,8);
  tube(body,trim,octX,octH-0.14,octZ,octR+0.18,0.28,octR+0.18,8);
  tube(roof,flatRoofDeck,octX,octH+0.02,octZ,octR-0.20,0.12,octR-0.20,8);
  // Subtle glazed octagonal pyramidal skylight lantern peeking cleanly above parapet (56.jpg top-left!)
  tube(roof,trim,octX,octH+0.14,octZ,octR-1.05,0.18,octR-1.12,8);
  tube(roof,skylightGlass,octX,octH+0.68,octZ,octR-1.18,0.94,0.12,8);
  if(!far){
    for(let i=0;i<8;i++){
      const a=i*pi/4+pi/8;
      beam(roof,trim,[octX+Math.cos(a)*(octR-1.18),octH+0.22,octZ+Math.sin(a)*(octR-1.18)],[octX,octH+1.18,octZ],0.045);
    }
  }
  ksEdge.panel(body,stucco,-6.4,(octH-0.12)/2,-2.2,3.4,octH-0.12,4.4);
  for(let f=0;f<5;f++){
    const a=pi*0.72+f*pi/4;
    const nx=Math.cos(a),nz=Math.sin(a);
    const tx=-nz,tz=nx;
    const fx=octX+nx*(octR-0.08),fz=octZ+nz*(octR-0.08);
    const rot=Math.atan2(nx,nz);
    for(const [wy,wh] of [[2.45,2.75],[6.70,2.70]]){
      // Warm-dark gallery interior glimpsed through clear reflective octagonal windows + 4 perimeter dark frame bars (56.jpg, 12.jpg — ZERO overlap!)
      box(body,ksUpperBack,fx,wy,fz,1.02,wh-0.12,0.02,rot);
      box(body,winGlass,fx+nx*0.035,wy,fz+nz*0.035,1.00,wh-0.14,0.02,rot);
      // 4 crisp dark outer perimeter jamb/sill/head bars cleanly proud of the angled octagon wall
      box(body,darkWood,fx+nx*0.04+tx*0.54,wy,fz+nz*0.04+tz*0.54,0.08,wh,0.08,rot);
      box(body,darkWood,fx+nx*0.04-tx*0.54,wy,fz+nz*0.04-tz*0.54,0.08,wh,0.08,rot);
      box(body,darkWood,fx+nx*0.04,wy+wh/2-0.04,fz+nz*0.04,1.16,0.08,0.08,rot);
      box(body,darkWood,fx+nx*0.04,wy-wh/2+0.04,fz+nz*0.04,1.16,0.08,0.08,rot);
      if(!far){
        box(body,darkWood,fx+nx*0.05,wy,fz+nz*0.05,0.055,wh-0.10,0.03,rot);
        for(const dy of [-0.62,0,0.62])
          box(body,darkWood,fx+nx*0.05,wy+dy,fz+nz*0.05,1.04,0.048,0.03,rot);
      }
    }
  }
  if(fine) fine.addKSLoSignage();

  // ============================================================================
  // 4. FEATHERED HONG KONG PARK GROUNDS & WALKWAYS (ZERO hard-cut straight slab edges!)
  // ============================================================================
  const groundMeshes=[];
  if(far){
    const gx0=-30.0,gx1=41.0,gz0=-34.5,gz1=66.5;
    const gw=gx1-gx0,gd=gz1-gz0;
    const gTex=hk.canvas(512,720,(c,W0,H0)=>{
      const toX=x=>(x-gx0)/gw*W0,toY=z=>(z-gz0)/gd*H0;
      const rng=hk.rng(1846);
      c.clearRect(0,0,W0,H0);
      c.save();
      const poly=[
        [-25.4,-30.0],[18.2,-30.0],[23.0,-8.0],[34.0,33.0],[36.2,46.0],
        [32.5,60.2],[12.5,59.5],[-8.0,46.0],[-22.5,33.0],[-25.4,5.0]
      ];
      c.filter="blur(18px)";
      c.fillStyle="#2a401d";
      c.beginPath();
      poly.forEach(([x,z],i)=>i?c.lineTo(toX(x),toY(z)):c.moveTo(toX(x),toY(z)));
      c.closePath();c.fill();
      c.restore();
      c.save();
      c.globalCompositeOperation="source-atop";
      for(let i=0;i<240;i++){
        c.fillStyle=["rgba(28,48,19,0.40)","rgba(52,74,34,0.32)","rgba(72,76,40,0.22)","rgba(20,36,15,0.38)"][i%4];
        c.beginPath();c.ellipse(rng()*W0,rng()*H0,18+rng()*46,16+rng()*42,rng()*3,0,7);c.fill();
      }
      const pathPoly=(pts,col)=>{
        c.fillStyle=col;c.beginPath();
        pts.forEach(([x,z],i)=>i?c.lineTo(toX(x),toY(z)):c.moveTo(toX(x),toY(z)));
        c.closePath();c.fill();
      };
      pathPoly([[-25.4,-29.0],[-21.2,-29.0],[-21.2,-3.2],[-25.4,-3.2]],"#8c7d6a");
      pathPoly([[-25.4,-3.2],[4.4,-3.2],[4.4,3.8],[-9.0,5.2],[-15.2,4.8],[-16.8,6.5],[-24.2,4.8],[-25.4,4.8]],"#8c7d6a");
      pathPoly([
        [-24.2,4.8],[-16.8,6.5],[-16.6,10.2],[-15.6,14.2],[-14.2,18.4],[-12.4,22.4],[-10.0,26.2],[-6.8,29.4],
        [-1.8,29.0],[-1.8,41.2],[12.8,41.2],[15.8,44.5],[17.8,47.5],[16.4,52.0],[10.0,52.6],
        [-5.8,48.8],[-16.2,37.8],[-20.6,25.0],[-22.8,14.0]
      ],"#8c7d6a");
      const kw0=ksEdge.pt(-2.0,0,0),kw1=ksEdge.pt(2.0,0,0),kw2=ksEdge.pt(2.8,0,8.5),kw3=ksEdge.pt(-2.6,0,8.5);
      pathPoly([[kw0[0],kw0[2]],[kw1[0],kw1[2]],[kw2[0],kw2[2]],[kw3[0],kw3[2]]],"#5f666c");
      c.restore();
    });
    gTex.wrapS=gTex.wrapT=T.ClampToEdgeWrapping;
    const farGroundMat=new T.MeshStandardMaterial({map:gTex,roughness:0.96,metalness:0.0,transparent:true,depthWrite:false});
    const farPlane=new T.Mesh(new T.PlaneGeometry(gw,gd,1,1).rotateX(-pi/2),farGroundMat);
    farPlane.position.set((gx0+gx1)/2,0.01,(gz0+gz1)/2);
    farPlane.renderOrder=-1;
    ground.add(farPlane);
  }else{
    const gx0=-30.0,gx1=41.0,gz0=-34.5,gz1=66.5;
    const lawnMesh=new T.Mesh(new T.PlaneGeometry(gx1-gx0,gz1-gz0,1,1).rotateX(-pi/2),lawnMat);
    lawnMesh.position.set((gx0+gx1)/2,0.00,(gz0+gz1)/2);
    lawnMesh.renderOrder=-0.3;
    ground.add(lawnMesh);
    groundMeshes.push(lawnMesh);

    const flatPoly=(poly,material,y,order)=>{
      const pts=poly.map(([x,z])=>new T.Vector2(x,z));
      const p=[];
      for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts,[])){
        p.push(poly[c][0],y,poly[c][1],poly[b][0],y,poly[b][1],poly[a][0],y,poly[a][1]);
      }
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(p,3));
      g.computeVertexNormals();
      const mesh=new T.Mesh(g,material);
      mesh.renderOrder=order;
      ground.add(mesh);
      groundMeshes.push(mesh);
    };
    brickPave.polygonOffset=true;brickPave.polygonOffsetFactor=-1;brickPave.polygonOffsetUnits=-1;
    granitePave.polygonOffset=true;granitePave.polygonOffsetFactor=-2;granitePave.polygonOffsetUnits=-2;
    // Non-overlapping Hong Kong Park interlocking zigzag brick walkways hugging rope border & compact Pavilion veranda!
    flatPoly([[-25.4,-29.0],[-21.2,-29.0],[-21.2,-3.2],[-25.4,-3.2]],brickPave,0.014,-0.2);
    flatPoly([[-25.4,-3.2],[4.4,-3.2],[4.4,3.8],[-9.0,5.2],[-15.2,4.8],[-16.8,6.5],[-24.2,4.8],[-25.4,4.8]],brickPave,0.014,-0.2);
    flatPoly([
      [-24.2,4.8],[-16.8,6.5],[-16.6,10.2],[-15.6,14.2],[-14.2,18.4],[-12.4,22.4],[-10.0,26.2],[-6.8,29.4],
      [-1.8,29.0],[-1.8,41.2],[12.8,41.2],[15.8,44.5],[17.8,47.5],[16.4,52.0],[10.0,52.6],
      [-5.8,48.8],[-16.2,37.8],[-20.6,25.0],[-22.8,14.0]
    ],brickPave,0.014,-0.2);
    // Curved flared K.S. Lo grey granite sett entrance walk with feathered apron transition into brick main path (12.jpg, Finding #19!)
    const kw0=ksEdge.pt(-2.05,0,0.0),kw1=ksEdge.pt(2.05,0,0.0),kw2=ksEdge.pt(3.10,0,9.4),kw3=ksEdge.pt(-2.90,0,9.4);
    flatPoly([[kw0[0],kw0[2]],[kw1[0],kw1[2]],[kw2[0],kw2[2]],[kw3[0],kw3[2]]],granitePave,0.020,-0.1);
  }

  // ============================================================================
  // 5. OFFICIAL SHARED HONG KONG PARK TREES (HK_PROPS.tree + close HK_PROPS.garden)
  //    Monumental 25 m multi-tiered canopy behind red-tile annex merging into connected park forest (53.jpg, 13.jpg, 52.jpg!)
  // ============================================================================
  const putTree=(opts,x,z,rot=0)=>{
    const t=P.tree(opts,detail);
    t.position.set(x,0,z);
    t.rotation.y=rot;
    ground.add(t);
  };
  // 5 monumental full-density HK_PROPS.tree banyans (incl. 25.2 m tiered giant directly behind Red-Tile Pavilion!)
  // paired with lush connected HK_PROPS.garden canopy groves so crowns merge continuously while keeping close tris ~265k!
  putTree({species:"banyan",height:25.2,spread:26.0,form:"tiered",density:.95,aerialRoots:.24,seed:1846},    12.8, 35.6, 1.15);
  putTree({species:"banyan",height:19.6,spread:21.0,form:"spreading",density:.90,aerialRoots:.20,seed:1984}, 17.2, 20.5, 2.20);
  putTree({species:"banyan",height:21.2,spread:22.0,form:"dome",density:.90,aerialRoots:.18,seed:2026},     30.3, 34.5, 0.70);
  putTree({species:"banyan",height:17.2,spread:17.6,form:"spreading",density:.88,aerialRoots:.18,seed:1995},-26.6, 23.5, 2.35);
  putTree({species:"banyan",height:15.8,spread:16.8,form:"dome",density:.86,aerialRoots:.16,seed:1844},    -27.6,-28.4, 0.40);

  if(far){
    // Distant map tier matches 52.jpg continuous Hong Kong Park canopy blanket using ultra-light ~434-tri HK_PROPS.tree domes!
    const farCanopy=[
      [ 18.2,-27.4,16.2,17.2,19],[ 22.8,  4.5,17.0,18.5,21],
      [ 19.6,-17.5,16.5,14.2,23],[ 20.8, -7.0,16.2,14.0,29],[ 24.5, 14.0,16.8,14.4,37],[ 23.5, 25.5,17.0,14.5,41],
      [ -3.2, 27.6,15.8,12.6,43],[  2.8, 28.2,18.2,14.5,47],[  9.8, 31.8,20.8,16.2,51],[ 16.8, 35.2,18.8,15.2,53],
      [ 12.2, 23.5,16.5,13.8,57],[ 26.5, 25.0,17.5,14.5,59],[ 34.5, 44.5,19.2,15.8,61],[ 33.2, 55.2,18.6,15.4,67],
      [ 24.5, 61.0,17.8,15.0,71],[ 15.2, 60.2,15.2,12.6,73],[-26.8, 12.8,15.5,13.5,79],[-22.8, 35.8,16.2,14.2,83],
      [-17.8, 43.2,14.8,12.8,89],[-27.8, -1.5,14.2,11.8,97],[-14.5, 12.8, 8.6, 6.6,101],[-11.5, 21.2, 9.2, 7.0,103],
      [ -8.8, 21.8,13.8,10.6,107],[ -5.2, 24.8,13.2,10.8,109],[ -1.4, 22.6,12.6,10.2,113]
    ];
    for(const [tx,tz,th,ts,sd] of farCanopy) putTree({species:"banyan",height:th,spread:ts,seed:sd},tx,tz,sd*0.6);
  }else{
    window.flagstaffHousePlanting(kit,ctx);
  }

  // Warm varied night-view gallery interior glow (hidden in daytime; varied warm brightness per room!)
  const nightGroup=new T.Group();
  nightGroup.name="flagstaff-house_night_glow";
  nightGroup.visible=false;
  body.add(nightGroup);
  for(let i=1;i<=9;i++){
    const cx=(southCols[i]+southCols[i+1])/2;
    const m0=(i===3||i===6||i===7)?nightGlowHi:nightGlowLo;
    const m1=(i===2||i===5||i===6)?nightGlowHi:nightGlowLo;
    if(i!==5&&i<=7) box(nightGroup,m0,cx,Y.deck+2.28,coreZ1+0.07,1.34,2.80,0.03);
    box(nightGroup,m1,cx,Y.f1Floor+2.10,coreZ1+0.07,1.34,2.68,0.03);
  }
  box(nightGroup,nightGlowHi,entCX,Y.deck+1.62,coreZ1+0.03,2.42,2.98,0.04);
  for(let k=0;k<5;k++){
    const nx=(nCols[k]+nCols[k+1])/2;
    const mk=k%2===0?nightGlowHi:nightGlowLo;
    box(nightGroup,mk,nx,Y.deck+1.85,nWallZ-0.07,1.40,3.20,0.03);
    if(k===1||k===2||k===3) box(nightGroup,nightGlowLo,nx,Y.f1Floor+2.05,nWallZ-0.07,1.36,2.68,0.03);
  }
  ksEdge.panel(nightGroup,nightGlowHi,0,1.66,0.10,2.14,3.10,0.04);
  ksEdge.panel(nightGroup,nightGlowLo,0,6.32,0.10,1.72,2.14,0.04);
  for(const u of [-5.85,-3.75,3.75,5.85]){
    ksEdge.panel(nightGroup,u>0?nightGlowHi:nightGlowLo,u,2.24,0.07,0.88,2.52,0.03);
    ksEdge.panel(nightGroup,nightGlowLo,u,ksF1+2.24,0.07,0.88,2.42,0.03);
  }

  if(fine) fine.addSiteDetails();

  // Viewer preset cameras
  const views={
    orbit:{
      target:[MX+4,5.5,MZ+15],
      theta:-0.52,phi:1.08,distance:74,fieldOfView:34
    },
    south:{
      target:[MX,5.4,Z1-1.5],
      theta:0.0,phi:1.38,distance:21.5,fieldOfView:55
    },
    entrance:{
      target:[entCX,2.55,coreZ1],
      theta:0.0,phi:1.48,distance:7.8,fieldOfView:44
    },
    north:{
      target:[MX,6.4,Z0+1.2],
      theta:pi,phi:1.34,distance:35,fieldOfView:38
    },
    west:{
      target:[X0+1.5,5.2,MZ],
      theta:-pi/2,phi:1.38,distance:28,fieldOfView:38
    },
    pavilion:{
      target:[12.0,3.6,41.5],
      theta:-0.72,phi:1.24,distance:32,fieldOfView:42
    },
    roof:{
      target:[MX,11.6,MZ],
      theta:0.22,phi:0.62,distance:46,fieldOfView:38
    },
    night:{
      target:[MX,5.4,Z1-1.5],
      theta:0.0,phi:1.38,distance:22.0,fieldOfView:55,
      environment:"night"
    }
  };

  const root=done(views);

  // Restore shadow reception on feathered ground meshes (hk.finish disables receiveShadow on transparent materials)
  if(!far&&detail==="viewer"){
    for(const m of groundMeshes){m.receiveShadow=true;m.castShadow=false;}
  }

  // Night lighting hook
  const prevView=root.userData.setPreviewView;
  root.userData.setPreviewView=name=>{
    const isNight=name==="night";
    nightGroup.visible=isNight;
    nightGlowHi.emissiveIntensity=isNight?1.08:0.0;
    nightGlowLo.emissiveIntensity=isNight?0.48:0.0;
    if(closeMats) closeMats.setNight(isNight);
    if(fine) fine.setNight(isNight);
    if(prevView) prevView(name);
  };

  return root;
};
