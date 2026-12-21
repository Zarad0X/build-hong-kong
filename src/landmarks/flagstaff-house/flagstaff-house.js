// 茶具文物館 · Flagstaff House Museum of Tea Ware (10 Cotton Tree Drive, Hong Kong Park, 1846)
// Local metres with heading=12.32° (OSM way/42255475 + K.S. Lo Gallery way/114734096):
//   +Z faces 192° SSW (Main public South entrance colonnade, park forecourt & K.S. Lo Gallery),
//   -Z faces  12° NNE (Historic 1846 Greek Revival North facade with granite Doric & white Ionic colonnade),
//   +X faces 102° ESE (East colonnade, red-tiled corridor, toilet wing & K.S. Lo Gallery),
//   -X faces 282° WNW (West open G/F / shuttered 1/F colonnade & Cotton Tree Drive park edge).
window.buildFlagstaffHouse=detail=>{
  const kit=window.makeLandmarkParts("flagstaff-house",detail);
  const {T,far,hk,pi,glass,metal,mat,box,tube,beam,face,slab,edge,tree,oval,body,base,roof,ground,done}=kit;

  // Palette calibrated to 2009–2026 photos & LandsD Z20 orthophoto:
  // warm cream-white lime stucco, exposed HK grey-tan granite (North G/F columns),
  // espresso-dark timber casements with crisp white louvers, coral-terracotta Chinese pan-and-roll
  // clay tiles with cream hip ridges, dark-slate veranda deck & buff brick park paths.
  const stucco=mat(0xefebe0,.84,.02);
  const stuccoShade=mat(0xd7d1c3,.87,.02);
  const trim=mat(0xf5f2e8,.76,.02);
  const graniteCol=mat(0xb8ad98,.88,.02);
  const darkWood=mat(0x281f1a,.62,.06);
  const louverWhite=mat(0xeae6dc,.80,.02);
  const fasciaDark=mat(0x2e2520,.64,.10);
  const terracotta=mat(0xb05b4d,.84,.02);
  const ridgeCream=mat(0xe8e0d0,.78,.02);
  const slateDeck=mat(0x464b50,.86,.04);
  const brickPave=mat(0xb2a28d,.94,.01);
  const granitePave=mat(0x888f94,.90,.02);
  const lawnMat=mat(0x567b3c,.96,.01);
  const hedgeDark=mat(0x2e4e27,.95,.01);
  const warmTimber=mat(0x7c4b2b,.60,.04);
  const winGlass=glass("windows",0x22303a,.18,14,3.0);
  const doorGlass=glass("doors",0x26343e,.18,5,2.5);
  const innerDark=mat(0x1b2024,.94,.02);
  const warmGlow=mat(0xf6dda4,.38,0,{emissive:0xf4c268,emissiveIntensity:.62});
  const nightGlowMat=mat(0xfbe0a2,.35,0,{emissive:0xffc966,emissiveIntensity:0.0});
  const nightLights=[];
  // Transparent low-glare panes so white interior louvers read crisply behind espresso timber muntins!
  winGlass.transparent=true;winGlass.opacity=0.32;winGlass.depthWrite=false;
  doorGlass.transparent=true;doorGlass.opacity=0.38;doorGlass.depthWrite=false;

  hk.masonry(granitePave,0.9,0.55,1);

  // Calibrated vertical elevations (metres above South forecourt paving Y = 0.00):
  // Cross-checked against 1844 Royal Engineers section (14'-0" clear storeys) & 2015 straightened photo.
  const Y={
    deck:0.28,          // raised dark-slate veranda terrace
    plinthTop:0.76,     // top of G/F square column plinths (0.48 m tall)
    gfSoffit:4.92,      // G/F column capital top / architrave soffit (4.16 m column)
    f1Floor:5.82,       // 1/F veranda deck / dark drip fascia top
    balTop:6.94,        // 1/F balustrade coping top (1.12 m tall)
    louverBot:9.04,     // bottom of 1/F horizontal timber transom louver frieze
    f1Soffit:9.88,      // 1/F column capital top (4.06 m column)
    eaves:11.15,        // roof cornice / dark outer gutter fascia top
    parapet:11.38,      // cream parapet wall framing double-ridge roof
    ridge:13.05         // terracotta hipped roof peak
  };

  // Exact OSM way/42255475 main Flagstaff House bounds:
  // X in [-21.48, +12.99] (34.47 m E–W), Z in [-26.00, -3.00] (23.00 m N–S)
  const X0=-21.48,X1=12.99,Z0=-26.00,Z1=-3.00;
  const MX=(X0+X1)/2,MZ=(Z0+Z1)/2; // (-4.245, -14.50)
  const W=X1-X0,D=Z1-Z0;

  // Inner masonry building core (inset behind wrap-around South, West, and East verandas):
  const verS=3.05,verW=2.85,verE=2.85;
  const coreX0=X0+verW,coreX1=X1-verE; // [-18.63, +10.14] = 28.77 m (matches 1844 core!)
  const coreZ1=Z1-verS;                // -6.05 m (South inner masonry wall)
  const coreZ0=Z0;                     // -26.00 m (North wings flush to Z0)

  // South 9-bay column X coordinates (10 columns i=0..9)
  const southCols=[];
  const sc0=X0+0.35,sc1=X1-0.35;
  for(let i=0;i<=9;i++) southCols.push(sc0+(sc1-sc0)*i/9);
  const southBayW=(sc1-sc0)/9; // 3.752 m

  // West & East 5-bay column Z coordinates (6 columns j=0..5 from South to North)
  const sideZ=[];
  const sz0=Z1-0.35,sz1=Z0+0.35;
  for(let j=0;j<=5;j++) sideZ.push(sz0+(sz1-sz0)*j/5);
  const sideBayW=Math.abs(sz1-sz0)/5; // 4.46 m

  // Historic North facade recessed 5-bay central colonnade (flanked by 2-bay East & West wings):
  const nWingW=5.85;
  const nRecX0=coreX0+nWingW,nRecX1=coreX1-nWingW; // [-12.78, +4.29] = 17.07 m
  const northBayW=(nRecX1-nRecX0)/5;                // 3.414 m
  const nCols=[];
  for(let k=0;k<=5;k++) nCols.push(nRecX0+k*northBayW);
  const nColZ=Z0+0.55;      // recessed colonnade column line
  const nWallZ=Z0+3.25;     // recessed central North inner wall

  // K.S. Lo Gallery (way/114734096) oriented front edge facing WNW toward park lawn
  const ksA=[23.95,40.83],ksB=[18.28,55.09];
  const ksEdge=edge(ksA,ksB); // +t points WNW out toward approach path!
  const ksDepth=11.88;
  const ksCenter3=ksEdge.pt(0,0,-ksDepth/2);
  const ksOrigin=[ksCenter3[0],ksCenter3[2]];
  const ksAngle=ksEdge.r;

  // Close-detail helper (only loaded in mapExterior & viewer, ZERO distant leakage)
  const fine=far?null:window.flagstaffHouseDetails(kit,{
    stucco,stuccoShade,trim,graniteCol,darkWood,louverWhite,fasciaDark,
    terracotta,ridgeCream,slateDeck,brickPave,granitePave,lawnMat,
    winGlass,doorGlass,innerDark,warmGlow,nightLights,
    Y,MX,MZ,X0,X1,Z0,Z1,southCols,sideZ,nCols,northBayW,
    ksEdge,ksOrigin,ksAngle
  });

  // Helper: Tall dark-framed French casement window with crisp white interior louvers (04_, 06_, 08_, 54_)
  function frenchWin(parent,e,u,yBot,w,h,wallT=0.0,withLintel=false,extShutters=false){
    const yc=yBot+h/2;
    e.panel(parent,innerDark,u,yc,wallT+0.015,w-0.06,h-0.06,0.04);
    e.panel(parent,louverWhite,u,yc,wallT+0.042,w-0.14,h-0.12,0.024);
    e.panel(parent,winGlass,u,yc,wallT+0.064,w-0.12,h-0.10,0.016);
    // Projecting cream sill
    e.panel(parent,trim,u,yBot-0.06,wallT+0.12,w+0.24,0.11,0.24);
    if(withLintel){
      e.panel(parent,trim,u,yBot+h+0.14,wallT+0.14,w+0.34,0.14,0.28);
      e.panel(parent,stuccoShade,u,yBot+h+0.04,wallT+0.07,w+0.22,0.09,0.14);
    }
    // Espresso-dark timber outer frame + 3-column × 4-row French muntins
    for(const s of [-1,1]){
      e.panel(parent,darkWood,u+s*(w/2-0.045),yc,wallT+0.082,0.09,h,0.08);
      e.panel(parent,darkWood,u,yc+s*(h/2-0.045),wallT+0.082,w,0.09,0.08);
    }
    e.panel(parent,darkWood,u,yc,wallT+0.084,0.075,h-0.08,0.07);
    if(!far){
      e.panel(parent,darkWood,u,yBot+h*0.42,wallT+0.084,w-0.08,0.075,0.07);
      for(const f of [0.19,0.63,0.82])
        e.panel(parent,darkWood,u,yBot+h*f,wallT+0.080,w-0.08,0.036,0.05);
      // Crisp horizontal white louver slat shadow bands visible right through the glazing (06_, 08_, 54_)
      for(let yy=yBot+0.15;yy<yBot+h-0.14;yy+=0.12)
        e.panel(parent,stuccoShade,u,yy,wallT+0.056,w-0.16,0.034,0.014);
    }
    if(extShutters&&!far){
      // Open folded white wooden exterior shutters flanking the window (08_ Bay 8 1/F)
      for(const s of [-1,1]){
        e.panel(parent,trim,u+s*(w/2+0.32),yc,wallT+0.08,0.58,h-0.04,0.05);
        e.panel(parent,stuccoShade,u+s*(w/2+0.32),yc,wallT+0.09,0.46,h-0.20,0.03);
      }
    }
  }

  // Helper: 3-panel white horizontal timber louver transom frieze between 1/F columns (04_, 06_, 08_, 54_)
  function transomLouvers(parent,e,u,span){
    const yc=(Y.louverBot+Y.f1Soffit)/2,h=Y.f1Soffit-Y.louverBot;
    e.panel(parent,trim,u,Y.louverBot+0.035,0.0,span,0.07,0.14);
    e.panel(parent,trim,u,Y.f1Soffit-0.035,0.0,span,0.07,0.14);
    // Two vertical stile dividers splitting into 3 sub-panels per bay
    for(const sx of [-1,1]) e.panel(parent,trim,u+sx*span/6,yc,0.0,0.065,h,0.13);
    if(far){
      e.panel(parent,louverWhite,u,yc,0.0,span-0.08,h-0.10,0.08);
    }else{
      const slats=6;
      for(let s=0;s<slats;s++){
        const sy=Y.louverBot+0.11+s*(h-0.22)/(slats-1);
        e.panel(parent,louverWhite,u,sy,0.0,span-0.08,0.045,0.11);
        e.panel(parent,stuccoShade,u,sy-0.032,0.0,span-0.08,0.024,0.06);
      }
    }
  }

  // Helper: Enclosed dark-framed 1/F louvered jalousie shutters on West & East verandas (56_, 57_, 58_)
  function enclosedSideBay(parent,e,u,span){
    const y0=Y.balTop,y1=Y.louverBot,yc=(y0+y1)/2,h=y1-y0;
    // Solid white parapet below with 3 narrow vertical slots (56_ bottom-right!)
    const bh=Y.balTop-Y.f1Floor;
    e.panel(parent,trim,u,Y.f1Floor+bh/2,0.0,span,bh,0.22);
    e.panel(parent,trim,u,Y.balTop-0.04,0.0,span+0.08,0.10,0.34);
    if(!far){
      for(const su of [-0.30,0,0.30])
        e.panel(parent,innerDark,u+su*span,Y.f1Floor+bh*0.52,0.0,0.09,0.44,0.24);
    }
    // 4 espresso-framed louvered jalousie shutter panels with clean cream-white interior backing
    // (eliminating dark reverse-face void visible through the SE/SW 1/F veranda corners!)
    e.panel(parent,louverWhite,u,yc,-0.02,span-0.08,h-0.04,0.07);
    e.panel(parent,darkWood,u,y0+0.04,0.02,span-0.04,0.08,0.11);
    e.panel(parent,darkWood,u,y1-0.04,0.02,span-0.04,0.08,0.11);
    e.panel(parent,darkWood,u,yc,0.02,span-0.04,0.07,0.10);
    const nPanels=4;
    for(let p=0;p<=nPanels;p++){
      e.panel(parent,darkWood,u-span/2+span*p/nPanels,yc,0.02,0.075,h,0.11);
    }
    if(!far){
      // Crisp horizontal dark-brown louvered jalousie slats on BOTH outer and inner faces (56_, 57_, 58_)
      for(let yy=y0+0.13;yy<y1-0.12;yy+=0.11)
        e.panel(parent,darkWood,u,yy,0.02,span-0.14,0.042,0.09);
    }
    transomLouvers(parent,e,u,span);
  }

  // Helper: Column placement (Blender fhDoricColumn in close/viewer, tapered cylinder in far map)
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

  // Helper: Pitched hipped rectangular roof prism with raised cream hip & ridge caps
  function hippedRoof(parent,x0,x1,z0,z1,yEaves,yRidge,matTile,matRidge,insetX=null,insetZ=null){
    const w=x1-x0,d=z1-z0;
    const rx=insetX??Math.min(w,d)*0.48;
    const rz=insetZ??Math.min(w,d)*0.48;
    const p0=[x0,yEaves,z0],p1=[x1,yEaves,z0],p2=[x1,yEaves,z1],p3=[x0,yEaves,z1];
    if(w>=d){
      const r0=[x0+rx,yRidge,(z0+z1)/2],r1=[x1-rx,yRidge,(z0+z1)/2];
      face(parent,matTile,p0,p1,r1,r0); // North slope
      face(parent,matTile,p2,p3,r0,r1); // South slope
      face(parent,matTile,p3,p0,r0);    // West hip
      face(parent,matTile,p1,p2,r1);    // East hip
      beam(parent,matRidge,r0,r1,0.26,0.22);
      for(const [a,b] of [[p0,r0],[p3,r0],[p1,r1],[p2,r1]]) beam(parent,matRidge,a,b,0.20,0.18);
    }else{
      const r0=[(x0+x1)/2,yRidge,z0+rz],r1=[(x0+x1)/2,yRidge,z1-rz];
      face(parent,matTile,p3,p0,r0,r1); // West slope
      face(parent,matTile,p1,p2,r1,r0); // East slope
      face(parent,matTile,p0,p1,r0);    // North hip
      face(parent,matTile,p2,p3,r1);    // South hip
      beam(parent,matRidge,r0,r1,0.26,0.22);
      for(const [a,b] of [[p0,r0],[p1,r0],[p2,r1],[p3,r1]]) beam(parent,matRidge,a,b,0.20,0.18);
    }
  }

  // ============================================================================
  // 1. FLAGSTAFF HOUSE MAIN BUILDING (1846)
  // ============================================================================

  // (a) Raised dark-slate veranda terrace plinth (wrapping South, West, East, plus North recessed porch)
  box(base,slateDeck,MX,Y.deck/2,MZ+0.12,W+0.56,Y.deck,D+0.52);
  // Subtle lower step nosing along South public entrance frontage
  box(base,slateDeck,MX,0.07,Z1+0.36,W+0.68,0.14,0.34);

  // (b) Main 2-storey solid masonry core:
  //     Split cleanly into:
  //     - South + central main block (z = nWallZ..coreZ1, full core width coreX0..coreX1)
  //     - Flanking NW & NE 2-bay projecting wings (z = coreZ0..nWallZ)
  //     Leaving the South, West, East, and central recessed North verandas 100% OPEN and traversable!
  const mainZ0=nWallZ,mainZ1=coreZ1;
  const mainD=mainZ1-mainZ0,mainZC=(mainZ0+mainZ1)/2;
  const coreW=coreX1-coreX0,coreXC=(coreX0+coreX1)/2;
  // G/F core (recessed open entrance bay at Bay 5 so doorway opens cleanly into vestibule!)
  const entCX=(southCols[4]+southCols[5])/2; // -4.245 m (= MX!)
  const entHalfW=1.35;
  // West half of G/F core & East half of G/F core, plus rear block behind vestibule
  const westCoreW=(entCX-entHalfW)-coreX0;
  const eastCoreW=coreX1-(entCX+entHalfW);
  box(body,stucco,coreX0+westCoreW/2,(Y.deck+Y.f1Floor)/2,mainZC,westCoreW,Y.f1Floor-Y.deck,mainD);
  box(body,stucco,entCX+entHalfW+eastCoreW/2,(Y.deck+Y.f1Floor)/2,mainZC,eastCoreW,Y.f1Floor-Y.deck,mainD);
  // Rear masonry wall behind vestibule & transom wall above arched doorway
  box(body,stucco,entCX,(Y.deck+Y.f1Floor)/2,(mainZ0+coreZ1-2.9)/2,entHalfW*2+0.12,Y.f1Floor-Y.deck,mainD-2.9);
  box(body,stucco,entCX,(Y.deck+4.46+Y.f1Floor)/2,coreZ1-1.45,entHalfW*2+0.12,Y.f1Floor-(Y.deck+4.46),2.9);
  // 1/F core solid volume
  box(body,stucco,coreXC,(Y.f1Floor+Y.eaves)/2,mainZC,coreW,Y.eaves-Y.f1Floor,mainD);

  // NW & NE protruding 2-bay North wings (full 2 storeys, z = coreZ0..nWallZ)
  const wingD=nWallZ-coreZ0,wingZC=(coreZ0+nWallZ)/2;
  box(body,stucco,coreX0+nWingW/2,(Y.deck+Y.eaves)/2,wingZC,nWingW,Y.eaves-Y.deck,wingD);
  box(body,stucco,coreX1-nWingW/2,(Y.deck+Y.eaves)/2,wingZC,nWingW,Y.eaves-Y.deck,wingD);

  // (c) Veranda floor slabs, entablatures, cornices & dark brown gutter fascias around full perimeter
  // 1/F floor / G/F entablature deck (South, West, East wraparound + North central colonnade)
  // South veranda slab & entablature
  box(body,trim,MX,(Y.gfSoffit+Y.f1Floor-0.18)/2,Z1-verS/2,W,Y.f1Floor-0.18-Y.gfSoffit,verS+0.16);
  box(body,stucco,MX,Y.gfSoffit+0.36,Z1+0.02,W+0.20,0.72,0.30);
  box(body,trim,MX,Y.f1Floor-0.22,Z1+0.10,W+0.36,0.16,0.44);
  box(body,fasciaDark,MX,Y.f1Floor-0.06,Z1+0.16,W+0.44,0.18,0.52);
  // West & East veranda slabs & entablatures
  for(const [sx,vx,vd] of [[-1,X0+verW/2,verW],[1,X1-verE/2,verE]]){
    const ex=sx<0?X0:X1;
    box(body,trim,vx,(Y.gfSoffit+Y.f1Floor-0.18)/2,MZ,vd+0.16,Y.f1Floor-0.18-Y.gfSoffit,D);
    box(body,stucco,ex+sx*0.02,Y.gfSoffit+0.36,MZ,0.30,0.72,D+0.20);
    box(body,trim,ex+sx*0.10,Y.f1Floor-0.22,MZ,0.44,0.16,D+0.36);
    box(body,fasciaDark,ex+sx*0.16,Y.f1Floor-0.06,MZ,0.52,0.18,D+0.44);
  }
  // North facade continuous stringcourse & central recessed veranda deck
  box(body,trim,MX,(Y.gfSoffit+Y.f1Floor-0.14)/2,(Z0+nWallZ)/2,nRecX1-nRecX0+0.2,Y.f1Floor-0.14-Y.gfSoffit,nWallZ-Z0);
  box(body,trim,MX,Y.f1Floor-0.20,Z0-0.06,W+0.36,0.18,0.36);
  box(body,fasciaDark,MX,Y.f1Floor-0.05,Z0+0.18,nRecX1-nRecX0+0.3,0.16,0.52);
  // North flanking wings intermediate horizontal cornice bands
  for(const wx of [coreX0+nWingW/2,coreX1-nWingW/2]){
    box(body,trim,wx,Y.f1Floor-0.14,Z0-0.10,nWingW+0.16,0.22,0.26);
  }

  // Upper roof entablature, deep projecting classical cornice, dark roof fascia & parapet (all 4 sides)
  const entH=Y.eaves-Y.f1Soffit; // 1.27 m
  // Continuous perimeter entablature beam & flat soffit over all verandas
  box(roof,stucco,MX,Y.f1Soffit+entH*0.38,Z1-verS/2,W,entH*0.76,verS+0.16);
  box(roof,stucco,X0+verW/2,Y.f1Soffit+entH*0.38,MZ,verW+0.16,entH*0.76,D);
  box(roof,stucco,X1-verE/2,Y.f1Soffit+entH*0.38,MZ,verE+0.16,entH*0.76,D);
  box(roof,stucco,MX,Y.f1Soffit+entH*0.38,(Z0+nWallZ)/2,W,entH*0.76,nWallZ-Z0+0.1);
  // Stepped classical cornice crown moulding + dark brown gutter fascia around whole roof
  box(roof,trim,MX,Y.eaves-0.36,MZ,W+0.44,0.20,D+0.44);
  box(roof,trim,MX,Y.eaves-0.18,MZ,W+0.68,0.18,D+0.68);
  box(roof,fasciaDark,MX,Y.eaves-0.03,MZ,W+0.78,0.16,D+0.78);
  // Cream perimeter parapet rim walls enclosing roof basin
  box(roof,trim,MX,Y.parapet-0.12,Z1-0.20,W-0.1,0.32,0.42);
  box(roof,trim,MX,Y.parapet-0.12,Z0+0.20,W-0.1,0.32,0.42);
  box(roof,trim,X0+0.20,Y.parapet-0.12,MZ,0.42,0.32,D-0.1);
  box(roof,trim,X1-0.20,Y.parapet-0.12,MZ,0.42,0.32,D-0.1);
  // Dark waterproof roof deck tray underneath the pitched tiles
  box(roof,slateDeck,MX,Y.eaves+0.04,MZ,W-0.6,0.12,D-0.6);

  // (d) SOUTH FACADE (9 bays, 10 columns, main arched entrance in Bay 5)
  const southWallEdge=edge([X0,coreZ1],[X1,coreZ1]);      // +t points +Z (South)
  const southColEdge=edge([X0,Z1-0.35],[X1,Z1-0.35]);     // +t points +Z (South)
  for(let i=0;i<=9;i++){
    const cx=southCols[i];
    // G/F square plinth + Doric column
    box(body,trim,cx,(Y.deck+Y.plinthTop)/2,Z1-0.35,0.68,Y.plinthTop-Y.deck,0.68);
    placeDoric(body,trim,cx,Y.plinthTop,Z1-0.35,1.0,Y.gfSoffit-Y.plinthTop,0);
    // 1/F pedestal die + slightly slenderer Doric column
    box(body,trim,cx,(Y.f1Floor+Y.balTop)/2,Z1-0.35,0.56,Y.balTop-Y.f1Floor,0.48);
    placeDoric(body,trim,cx,Y.f1Floor,Z1-0.35,0.86,Y.f1Soffit-Y.f1Floor,0);
  }
  for(let i=0;i<9;i++){
    const cx=(southCols[i]+southCols[i+1])/2;
    const uCol=cx-MX;
    const clearW=southBayW-0.54;
    // 1/F pierced circle-and-slot balustrade + 3-panel white horizontal transom louvers
    placeBalustrade(body,cx,Y.f1Floor,Z1-0.35,clearW,0);
    transomLouvers(body,southColEdge,uCol,clearW);

    // G/F South inner wall openings:
    if(i===4){
      // Bay 5 = MAIN ARCHED ENTRANCE (Blender fanlight + 4 carved acanthus scroll corbels + plaques!)
      if(fine){
        fine.addEntrancePortal(cx,coreZ1);
      }else{
        box(base,darkWood,cx,Y.deck+1.6,coreZ1+0.02,2.60,3.2,0.12);
        box(base,doorGlass,cx,Y.deck+1.55,coreZ1+0.06,2.30,2.9,0.06);
      }
    }else if(i===0){
      // Bay 1: right of West inner masonry wall corner -> Window 1
      frenchWin(body,southWallEdge,cx+0.55-MX,Y.deck+0.82,1.56,2.94,0.0,false,false);
    }else if(i>=1&&i<=6&&i!==4){
      // Bays 2, 3, 4 (west of entrance) & Bays 6, 7 (east of entrance): tall French windows
      frenchWin(body,southWallEdge,cx-MX,Y.deck+0.82,1.58,2.94,0.0,false,false);
    }
    // 1/F South inner wall windows (centered in Bays 1..9, Bay 8 with open white shutters per 08_)
    if(i>=1){
      frenchWin(body,southWallEdge,cx-MX,Y.f1Floor+0.68,1.56,2.82,0.0,false,i===7);
    }else{
      frenchWin(body,southWallEdge,cx+0.55-MX,Y.f1Floor+0.68,1.52,2.82,0.0,false,false);
    }
  }

  // (e) WEST & EAST WRAPAROUND VERANDAS (5 bays, 6 columns each; open G/F, shuttered 1/F)
  const westColEdge=edge([X0+0.35,Z0],[X0+0.35,Z1]);     // +t points -X (West)
  const eastColEdge=edge([X1-0.35,Z1],[X1-0.35,Z0]);     // +t points +X (East)
  const westWallEdge=edge([coreX0,Z0],[coreX0,Z1]);      // +t points -X (West)
  const eastWallEdge=edge([coreX1,Z1],[coreX1,Z0]);      // +t points +X (East)
  for(const [isWest,colX,colE,wallE,rotY] of [
    [true,X0+0.35,westColEdge,westWallEdge,-pi/2],
    [false,X1-0.35,eastColEdge,eastWallEdge,pi/2]
  ]){
    // Columns j=1..5 (j=0 already placed as South corner columns!)
    for(let j=1;j<=5;j++){
      const cz=sideZ[j];
      box(body,trim,colX,(Y.deck+Y.plinthTop)/2,cz,0.68,Y.plinthTop-Y.deck,0.68);
      placeDoric(body,trim,colX,Y.plinthTop,cz,1.0,Y.gfSoffit-Y.plinthTop,rotY);
      box(body,trim,colX,(Y.f1Floor+Y.balTop)/2,cz,0.48,Y.balTop-Y.f1Floor,0.56);
      placeDoric(body,trim,colX,Y.f1Floor,cz,0.86,Y.f1Soffit-Y.f1Floor,rotY);
    }
    // 5 enclosed 1/F louvered shutter bays + G/F inner wall French windows
    for(let j=0;j<5;j++){
      const cz=(sideZ[j]+sideZ[j+1])/2;
      const u=isWest?(cz-MZ):(MZ-cz);
      enclosedSideBay(body,colE,u,sideBayW-0.52);
      // Inner masonry wall windows on G/F (avoiding South corner return on j=0)
      if(j>=1){
        frenchWin(body,wallE,u,Y.deck+0.82,1.52,2.92,0.0,false,false);
      }else{
        const uShift=isWest?(cz-0.65-MZ):(MZ-(cz-0.65));
        frenchWin(body,wallE,uShift,Y.deck+0.82,1.50,2.92,0.0,false,false);
      }
    }
  }

  // (f) HISTORIC 1846 NORTH FACADE (-Z facing 12° NNE):
  //     - Flanking West & East wrap-around veranda end portals (open G/F, shuttered 1/F w/ 3 slots)
  //     - Flanking NW & NE 2-bay solid wings (2 French windows per floor w/ projecting lintels)
  //     - Central recessed 5-bay colonnade: 4 UNPAINTED GRANITE Doric G/F columns + 4 WHITE IONIC 1/F volute columns!
  const northEdge=edge([X1,Z0],[X0,Z0]);            // +t points -Z (North)
  const northColEdge=edge([X1,nColZ],[X0,nColZ]);   // +t points -Z (North)
  const northInnerEdge=edge([X1,nWallZ],[X0,nWallZ]);
  // North ends of West & East wrap-around verandas (1/F enclosed shuttered portal, open G/F!)
  for(const [vx0,vx1] of [[X0+0.35,coreX0],[coreX1,X1-0.35]]){
    const vx=(vx0+vx1)/2,vw=Math.abs(vx1-vx0)-0.36;
    const uN=MX-vx;
    enclosedSideBay(body,northEdge,uN,vw);
  }
  // Flanking NW & NE 2-bay protruding solid wings (2 windows per floor w/ projecting cream lintels, 06_ & 56_)
  for(const [wx0,wx1] of [[coreX0,nRecX0],[nRecX1,coreX1]]){
    for(const f of [0.28,0.72]){
      const wx=wx0+(wx1-wx0)*f;
      const uN=MX-wx;
      frenchWin(body,northEdge,uN,Y.deck+0.78,1.54,2.98,0.0,true,false);
      frenchWin(body,northEdge,uN,Y.f1Floor+0.68,1.54,2.86,0.0,true,false);
    }
  }
  // Central recessed 5-bay North colonnade:
  // G/F: 4 unpainted HK granite Doric columns (k=1..4) + 2 white engaged end columns (k=0,5)
  // 1/F: 4 white Ionic spiral-volute columns (k=1..4) + 2 white engaged Ionic end columns (k=0,5)
  for(let k=0;k<=5;k++){
    const nx=nCols[k];
    const isEnd=(k===0||k===5);
    const matGF=isEnd?trim:graniteCol;
    const colX=isEnd?(k===0?nx+0.28:nx-0.28):nx;
    // G/F granite/white Doric column (note: North granite columns stand directly on low deck without tall square plinths, 06_!)
    placeDoric(body,matGF,colX,Y.deck,nColZ,1.04,Y.gfSoffit-Y.deck,pi);
    // 1/F Ionic spiral volute column on pedestal
    box(body,trim,colX,(Y.f1Floor+Y.balTop)/2,nColZ,0.52,Y.balTop-Y.f1Floor,0.44);
    placeIonic(body,trim,colX,Y.f1Floor,nColZ,0.96,Y.f1Soffit-Y.f1Floor,pi);
  }
  for(let k=0;k<5;k++){
    const nx=(nCols[k]+nCols[k+1])/2;
    const uN=MX-nx;
    const clearW=northBayW-0.50;
    placeBalustrade(body,nx,Y.f1Floor,nColZ,clearW,pi);
    transomLouvers(body,northColEdge,uN,clearW);
    // 5 recessed tall French doors on G/F + 5 windows on 1/F (06_)
    frenchWin(body,northInnerEdge,uN,Y.deck+0.12,1.56,3.45,0.0,false,false);
    frenchWin(body,northInnerEdge,uN,Y.f1Floor+0.68,1.54,2.82,0.0,false,false);
  }

  // (g) DOUBLE-RIDGE (M-VALLEY) TERRACOTTA HIPPED TILED ROOF + 4 NEOCLASSICAL CHIMNEYS
  //     Directly verified from LandsD Z20 orthophoto (grid_ortho.png) & 31_ / 08_!
  // North E-W hipped wing: X in [-20.9, +12.4], Z in [-25.4, -14.5]
  hippedRoof(roof,X0+0.55,X1-0.55,Z0+0.55,MZ,Y.eaves+0.10,Y.ridge,terracotta,ridgeCream,5.4,null);
  // South E-W hipped wing: X in [-20.9, +12.4], Z in [-14.5, -3.6]
  hippedRoof(roof,X0+0.55,X1-0.55,MZ,Z1-0.55,Y.eaves+0.10,Y.ridge,terracotta,ridgeCream,5.4,null);
  // East N-S cross-ridge saddle joining North ridge (-19.95) & South ridge (-9.05) cleanly at x = +1.85 (ortho_crop.png!)
  // Two crisp pitched roof slopes meeting both main ridges seamlessly with a single straight cream ridge cap
  const crX=1.85,crW=1.75;
  face(roof,terracotta,[crX,Y.ridge,-19.95],[crX,Y.ridge,-9.05],[crX-crW,Y.eaves+0.10,-14.50]);
  face(roof,terracotta,[crX,Y.ridge,-9.05],[crX,Y.ridge,-19.95],[crX+crW,Y.eaves+0.10,-14.50]);
  beam(roof,ridgeCream,[crX,Y.ridge+0.01,-19.95],[crX,Y.ridge+0.01,-9.05],0.24,0.20);
  // 4 Chimneys at exact ortho_crop positions
  const chimneyPos=[
    [-12.6,Y.eaves+0.68,-19.95],  // NW chimney
    [  4.8,Y.eaves+0.68,-19.95],  // NE chimney
    [ -9.8,Y.eaves+0.68, -9.05],  // SW chimney
    [  4.4,Y.eaves+0.68, -9.05]   // SE chimney
  ];
  if(fine){
    fine.addChimneys(chimneyPos);
  }else{
    for(const [cx,cy,cz] of chimneyPos){
      box(roof,stucco,cx,cy+1.15,cz,1.48,2.20,0.90);
      box(roof,terracotta,cx,cy+2.30,cz,1.76,0.22,1.16);
    }
  }

  // ============================================================================
  // 2. RED-TILED COVERED WALKWAY, TOILET WING & SINGLE-STOREY VERANDA PAVILION (way/42255475)
  // ============================================================================
  // (a) Covered walkway joining Bay 8 of South facade down to pavilion (x = 4.95..8.40, z = -4.2..+28.4)
  //     Aligned right behind South Col 7 (x=+5.14) to match 2015 straightened South photo!
  const cwX0=4.95,cwX1=8.40,cwZ0=-4.20,cwZ1=28.40;
  const cwW=cwX1-cwX0,cwL=cwZ1-cwZ0,cwXC=(cwX0+cwX1)/2,cwZC=(cwZ0+cwZ1)/2;
  box(body,stucco,cwXC,1.55,cwZC,cwW,3.10,cwL);
  hippedRoof(roof,cwX0-0.45,cwX1+0.45,cwZ0-0.25,cwZ1+0.35,3.06,4.22,terracotta,ridgeCream,null,1.8);
  // West wall louvered windows & white door visible in 08_Flagstaff_House_2015_2_straighten.jpg!
  const cwWestE=edge([cwX0,cwZ0],[cwX0,cwZ1]);
  cwWestE.panel(body,darkWood,-cwL/2+1.6,1.25,0.02,1.12,2.46,0.06);
  cwWestE.panel(body,trim,-cwL/2+1.6,1.25,0.04,1.00,2.36,0.05);
  for(const zWin of [1.2,4.8,9.4,14.2,19.0,23.8]){
    const u=zWin-cwZC;
    cwWestE.panel(body,darkWood,u,1.72,0.03,1.38,1.58,0.07);
    cwWestE.panel(body,louverWhite,u,1.72,0.055,1.24,1.44,0.035);
    if(!far){
      for(let ly=1.06;ly<=2.38;ly+=0.11)
        cwWestE.panel(body,stuccoShade,u,ly,0.072,1.22,0.032,0.02);
    }
  }

  // (b) East projecting Toilet Wing (x = 8.1..16.8, z = 7.1..13.8)
  box(body,stucco,12.45,1.55,10.45,8.70,3.10,6.70);
  hippedRoof(roof,7.80,17.25,6.65,14.25,3.06,4.45,terracotta,ridgeCream,2.8,null);

  // (c) Single-Storey Red-Tiled Veranda Pavilion (x = -1.8..+16.5, z = 28.2..42.4, verified in 02_, 03_, 53_!)
  const pvX0=-1.80,pvX1=16.50,pvZ0=28.20,pvZ1=42.40;
  const pvCoreX0=1.20,pvCoreZ1=39.40;
  const pvCoreW=pvX1-pvCoreX0,pvCoreD=pvCoreZ1-pvZ0;
  const pvCoreXC=(pvCoreX0+pvX1)/2,pvCoreZC=(pvZ0+pvCoreZ1)/2;
  // Veranda floor pad & white-stucco pavilion core
  box(base,slateDeck,(pvX0+pvX1)/2,0.08,(pvZ0+pvZ1)/2,pvX1-pvX0+0.4,0.16,pvZ1-pvZ0+0.4);
  box(body,stucco,pvCoreXC,1.75,pvCoreZC,pvCoreW,3.50,pvCoreD);
  // Upper main red-terracotta hipped roof + terracotta ridge vent chimney (02_, 03_, 53_)
  hippedRoof(roof,pvCoreX0-0.55,pvX1+0.55,pvZ0-0.45,pvCoreZ1+0.55,3.42,5.55,terracotta,ridgeCream,4.2,null);
  box(roof,terracotta,pvCoreXC,5.78,pvCoreZC,2.10,0.68,1.15);
  box(roof,terracotta,pvCoreXC,6.16,pvCoreZC,2.28,0.14,1.32);
  // Lower wraparound West & South red-terracotta lean-to veranda roofs (eaves 2.68 -> wall 3.35)
  const vY0=2.66,vY1=3.34;
  // West lean-to roof slope (x = pvX0..pvCoreX0, z = pvZ0..pvZ1)
  face(roof,terracotta,[pvX0-0.35,vY0,pvZ0-0.25],[pvCoreX0,vY1,pvZ0-0.25],[pvCoreX0,vY1,pvCoreZ1],[pvX0-0.35,vY0,pvZ1+0.35]);
  // South lean-to roof slope (x = pvX0..pvX1, z = pvCoreZ1..pvZ1)
  face(roof,terracotta,[pvX0-0.35,vY0,pvZ1+0.35],[pvCoreX0,vY1,pvCoreZ1],[pvX1+0.35,vY1,pvCoreZ1],[pvX1+0.35,vY0,pvZ1+0.35]);
  // Hip roll cap along SW veranda corner miter
  beam(roof,ridgeCream,[pvX0-0.35,vY0,pvZ1+0.35],[pvCoreX0,vY1,pvCoreZ1],0.18,0.16);
  // White veranda soffit beams & 7 slender white Blender Tuscan columns (4 West + 3 South, 02_ & 53_)
  box(body,trim,pvX0+0.12,vY0-0.06,(pvZ0+pvZ1)/2,0.22,0.18,pvZ1-pvZ0);
  box(body,trim,(pvX0+pvX1)/2,vY0-0.06,pvZ1-0.12,pvX1-pvX0,0.18,0.22);
  const pvCols=[
    [pvX0+0.12,pvZ0+0.6],[pvX0+0.12,32.7],[pvX0+0.12,37.4],[pvX0+0.12,pvZ1-0.12],
    [4.2,pvZ1-0.12],[10.2,pvZ1-0.12],[pvX1-0.25,pvZ1-0.12]
  ];
  for(const [cx,cz] of pvCols){
    placeDoric(body,trim,cx,0.16,cz,0.52,vY0-0.26,0);
  }
  // Pavilion West & South facade doors & dark-framed white-louvered windows (53_)
  const pvWestE=edge([pvCoreX0,pvZ0],[pvCoreX0,pvCoreZ1]);
  const pvSouthE=edge([pvCoreX0,pvCoreZ1],[pvX1,pvCoreZ1]);
  frenchWin(body,pvWestE,-3.6,0.75,1.25,1.88,0.0,false,false);
  frenchWin(body,pvWestE,-1.2,0.75,1.25,1.88,0.0,false,false);
  // White paneled door on West side near SW corner (02_, 53_)
  pvWestE.panel(body,darkWood,2.1,1.38,0.03,1.42,2.44,0.08);
  pvWestE.panel(body,trim,2.1,1.34,0.055,1.24,2.32,0.05);
  frenchWin(body,pvWestE,4.2,0.75,1.22,1.88,0.0,false,false);
  for(const su of [-4.5,-1.5,1.8,4.8]) frenchWin(body,pvSouthE,su,0.75,1.25,1.88,0.0,false,false);

  // ============================================================================
  // 3. THE K.S. LO GALLERY (羅桂祥茶藝館, OSM way/114734096, verified 01_, 15_, 16_, 52_, 53_, 55_)
  // ============================================================================
  const ksH=9.85,ksF1=4.55;
  // Main 2-storey neoclassical block (aligned to ksEdge, width 15.35 m, depth 11.88 m)
  ksEdge.panel(body,stucco,0,ksH/2,-ksDepth/2,ksEdge.w,ksH,ksDepth);
  // Continuous classical stringcourse, upper cornice & parapet
  ksEdge.panel(body,trim,0,ksF1,-ksDepth/2,ksEdge.w+0.36,0.28,ksDepth+0.36);
  ksEdge.panel(body,trim,0,ksH-0.65,-ksDepth/2,ksEdge.w+0.42,0.24,ksDepth+0.42);
  ksEdge.panel(body,trim,0,ksH-0.12,-ksDepth/2,ksEdge.w+0.26,0.24,ksDepth+0.26);
  // Recessed terracotta hipped roof behind white parapet (visible in 53_!)
  const ksRoofG=new T.Group();
  ksRoofG.position.set(ksOrigin[0],0,ksOrigin[1]);
  ksRoofG.rotation.y=ksAngle;
  roof.add(ksRoofG);
  hippedRoof(ksRoofG,-ksEdge.w/2+0.8,ksEdge.w/2-0.8,-ksDepth/2+0.8,ksDepth/2-0.8,ksH-0.10,ksH+1.35,terracotta,ridgeCream,3.4,null);

  // Central projecting neoclassical portico (width 5.10 m, projection 1.15 m, verified 01_, 52_, 55_!)
  const pW=5.10,pD=1.15;
  // G/F left & right piers flanking recessed wooden double entrance doors
  ksEdge.panel(body,stucco,-1.85,ksF1/2,pD/2,1.40,ksF1,pD);
  ksEdge.panel(body,stucco, 1.85,ksF1/2,pD/2,1.40,ksF1,pD);
  ksEdge.panel(body,stucco, 0.0, 3.85,  pD/2,pW,1.40,pD);
  // Flat projecting entrance canopy above doors (bearing "羅桂祥茶藝館 / THE K.S. LO GALLERY")
  ksEdge.panel(body,trim,0,3.52,pD+0.35,3.55,0.24,0.85);
  ksEdge.panel(body,trim,0,ksF1,pD/2+0.12,pW+0.44,0.32,pD+0.40);
  // Recessed timber-and-glass double entrance doors (16_, 52_)
  ksEdge.panel(base,innerDark,0,1.72,-0.12,2.30,3.40,0.16);
  ksEdge.panel(base,warmGlow,0,2.55,-0.02,1.80,0.45,0.06);
  ksEdge.panel(base,doorGlass,0,1.48,0.06,2.14,2.88,0.05);
  for(const s of [-1,1]){
    ksEdge.panel(base,warmTimber,s*0.54,1.48,0.10,0.96,0.10,0.08);
    ksEdge.panel(base,warmTimber,s*1.06,1.48,0.10,0.14,2.94,0.10);
    ksEdge.panel(base,warmTimber,s*0.05,1.48,0.10,0.10,2.94,0.10);
    ksEdge.panel(base,warmTimber,s*0.54,0.42,0.10,0.96,0.78,0.08);
  }
  ksEdge.panel(base,warmTimber,0,3.05,0.10,2.24,0.42,0.10);

  // 1/F Portico: TWO MASSIVE WHITE BLENDER DORIC COLUMNS flanking tall round-arched window (01_, 52_, 55_!)
  for(const sx of [-1.80,1.80]){
    const cPt=ksEdge.pt(sx,ksF1+0.16,pD-0.38);
    placeDoric(body,trim,cPt[0],cPt[1],cPt[2],1.06,3.72,ksAngle);
  }
  // Upper portico entablature & projecting cornice
  ksEdge.panel(body,stucco,0,ksH-0.78,pD/2,pW+0.16,1.52,pD+0.12);
  ksEdge.panel(body,trim,0,ksH-0.55,pD/2+0.14,pW+0.52,0.26,pD+0.44);
  ksEdge.panel(body,trim,0,ksH-0.08,pD/2+0.08,pW+0.34,0.26,pD+0.32);
  // 1/F tall round-arched window between the two portico columns
  ksEdge.panel(body,innerDark,0,6.45,0.02,1.88,2.60,0.08);
  ksEdge.panel(body,winGlass,0,6.45,0.06,1.76,2.48,0.04);
  ksEdge.panel(body,darkWood,0,6.45,0.09,0.08,2.50,0.06);
  for(const fy of [5.65,6.25,6.85,7.35]) ksEdge.panel(body,darkWood,0,fy,0.09,1.78,0.06,0.06);
  const ksArchTop=ksEdge.pt(0,7.55,0.08);
  const archDisc=new T.Mesh(new T.CircleGeometry(0.92,20,0,pi),winGlass);
  archDisc.position.set(ksArchTop[0],ksArchTop[1],ksArchTop[2]);
  archDisc.rotation.y=ksAngle;
  body.add(archDisc);
  const archRing=new T.Mesh(new T.RingGeometry(0.86,0.98,20,1,0,pi),darkWood);
  archRing.position.set(ksArchTop[0]+Math.sin(ksAngle)*0.02,ksArchTop[1],ksArchTop[2]+Math.cos(ksAngle)*0.02);
  archRing.rotation.y=ksAngle;
  body.add(archRing);

  // Flanking K.S. Lo front windows (2 per side on G/F & 1/F) + South end elevation windows (01_, 52_)
  for(const u of [-5.85,-3.65,3.65,5.85]){
    frenchWin(body,ksEdge,u,0.92,1.22,2.65,0.0,false,false);
    frenchWin(body,ksEdge,u,ksF1+0.96,1.22,2.56,0.0,false,false);
  }
  const ksSouthE=edge(ksB,[29.35,59.22]);
  for(const u of [-3.6,-1.2,1.2,3.6]){
    frenchWin(body,ksSouthE,u,0.92,1.18,2.60,0.0,false,false);
    frenchWin(body,ksSouthE,u,ksF1+0.96,1.18,2.52,0.0,false,false);
  }

  // NW Octagonal / Rounded 2-Storey Corner Gallery Bay of K.S. Lo (centre [23.7, 36.9], 52_ & 53_!)
  const octX=23.7,octZ=36.9,octR=3.95,octH=9.25;
  tube(body,stucco,octX,octH/2,octZ,octR,octH,octR,8);
  tube(body,trim,octX,ksF1,octZ,octR+0.14,0.26,octR+0.14,8);
  tube(body,trim,octX,octH-0.16,octZ,octR+0.20,0.34,octR+0.20,8);
  tube(roof,slateDeck,octX,octH+0.02,octZ,octR-0.22,0.10,octR-0.22,8);
  // Connecting white stucco neck linking octagonal gallery bay into K.S. Lo main block (52_, 53_)
  ksEdge.panel(body,stucco,-6.4,octH/2,-2.2,3.4,octH,4.4);
  // Tall multi-pane windows around the NW visible facets of the octagonal bay (52_, 53_)
  for(let f=0;f<5;f++){
    const a=pi*0.72+f*pi/4;
    const fx=octX+Math.cos(a)*(octR-0.10),fz=octZ+Math.sin(a)*(octR-0.10);
    const rot=Math.atan2(Math.cos(a),Math.sin(a));
    box(body,darkWood,fx,2.45,fz,1.35,2.65,0.12,rot);
    box(body,louverWhite,fx+Math.cos(a)*0.03,2.45,fz+Math.sin(a)*0.03,1.18,2.48,0.05,rot);
    box(body,winGlass,fx+Math.cos(a)*0.06,2.45,fz+Math.sin(a)*0.06,1.18,2.48,0.04,rot);
    box(body,darkWood,fx,6.65,fz,1.35,2.55,0.12,rot);
    box(body,louverWhite,fx+Math.cos(a)*0.03,6.65,fz+Math.sin(a)*0.03,1.18,2.38,0.05,rot);
    box(body,winGlass,fx+Math.cos(a)*0.06,6.65,fz+Math.sin(a)*0.06,1.18,2.38,0.04,rot);
  }
  if(fine) fine.addKSLoSignage();

  // ============================================================================
  // 4. HONG KONG PARK TERRACED LAWNS, WALKWAYS, HEDGES & SUBTROPICAL TREES (scenery)
  // ============================================================================
  // Ground pad neatly enclosing Flagstaff House + south lawn + K.S. Lo Gallery (zero overlap with neighbors!)
  const parkPoly=[
    [-25.5,-30.5],[17.0,-30.5],[21.5,-10.0],[33.0,32.0],[37.5,45.0],
    [32.5,62.5],[12.0,61.0],[-8.0,46.0],[-22.0,34.0],[-26.0,6.0]
  ];
  slab(ground,lawnMat,parkPoly,-0.28,0.28);

  // Herringbone warm-buff brick pedestrian plaza & park paths (South forecourt, West side path, SE path to K.S. Lo)
  // South forecourt directly fronting Flagstaff House entrance (38_, 50_, 54_)
  slab(ground,brickPave,[[-23.5,-3.2],[4.4,-3.2],[4.4,3.8],[-9.0,5.2],[-23.5,3.2]],0.0,0.04);
  // West walkway running alongside West veranda past the red fire hydrant
  slab(ground,brickPave,[[-24.2,-27.0],[-21.2,-27.0],[-21.2,3.2],[-24.2,3.2]],0.0,0.04);
  // Sweeping park walkway curving South from SW forecourt down past the South lawn & red-tiled pavilion to K.S. Lo (33_, 53_)
  slab(ground,brickPave,[
    [-22.2,3.0],[-17.5,3.0],[-15.5,24.0],[-11.5,37.0],[-2.5,44.5],
    [14.5,46.5],[16.8,51.0],[11.5,52.5],[-5.5,49.5],[-15.5,40.5],[-20.5,24.0]
  ],0.0,0.04);
  // Curved grey fan-laid granite block entrance walk into K.S. Lo Gallery (01_, 52_, 55_)
  const ksWalk0=ksEdge.pt(0,0.025,0.0),ksWalk1=ksEdge.pt(0,0.025,7.2);
  const ksW=edge([ksWalk0[0],ksWalk0[2]],[ksWalk1[0],ksWalk1[2]]);
  ksW.panel(ground,granitePave,0,0.03,0,ksW.w,0.06,3.6);

  // Lush organic multi-tuft Hong Kong Park shrub beds (natural icosahedron foliage clusters + pink camellias, 08_, 09_, 52_)
  const shrubMid=mat(0x365b29,.95,.01);
  const shrubBright=mat(0x4a7434,.94,.01);
  const camelliaPink=mat(0xc9526e,.78,.02);
  const bushTuft=new T.IcosahedronGeometry(1,far?0:1);
  function shrubBed(x0,z0,x1,z1,rY=0.52,wSide=1.0,withFlowers=false){
    const len=Math.hypot(x1-x0,z1-z0),n=Math.max(5,Math.round(len/0.68));
    const rng=hk.rng(Math.round((x0+100)*37+(z0+100)*91));
    // Subtle dark earth/mulch ground skirt grounding every shrub cluster
    const se=edge([x0,z0],[x1,z1]);
    se.panel(ground,hedgeDark,0,0.16,0,len+0.6,0.32,1.15*wSide);
    for(let i=0;i<=n;i++){
      const f=i/n,px=x0+(x1-x0)*f,pz=z0+(z1-z0)*f;
      for(let k=0;k<(far?1:3);k++){
        const ox=(rng()-.5)*0.85*wSide,oz=(rng()-.5)*0.85*wSide;
        const sc=0.44+rng()*0.38;
        const m=k===0?hedgeDark:(k===1?shrubMid:shrubBright);
        kit.emit(ground,m,bushTuft,px+ox,rY*(0.48+rng()*0.38),pz+oz,sc*wSide,rY*(0.65+rng()*0.45),sc*wSide,rng()*pi);
      }
      if(withFlowers&&!far&&i%2===0){
        kit.emit(ground,camelliaPink,bushTuft,px+(rng()-.5)*0.6,rY*0.92,pz+(rng()-.5)*0.6,0.09,0.08,0.09,rng()*pi);
      }
    }
  }
  shrubBed(-13.8, 5.2, -6.8, 5.5, 0.56, 1.05, true);    // South forecourt flowering camellia bed (08_, 09_)
  shrubBed(  1.2, 6.6,  3.4, 7.6, 0.48, 0.92, false);   // East corner garden shrub cluster (08_)
  shrubBed( 15.2,39.4, 18.8,41.6, 0.46, 0.90, false);   // K.S. Lo NW hedge bed (52_)
  shrubBed( 13.8,50.0, 17.8,53.8, 0.48, 1.00, false);   // K.S. Lo front boulder hedge bed (52_, 55_)

  // Verified Hong Kong Park lush subtropical trees framing perimeter slopes (landsd_ortho_z20.png)
  // Kept clear of North colonnade lawn, West 5-bay shuttered facade, South forecourt, and K.S. Lo portico!
  const treeSpecs=[
    [-24.8,-27.8,10.8],[ 16.5,-28.2,11.4],                                                           // NW & NE hillside flanks
    [ 17.8,-17.5,11.2],[ 18.5, -7.5,10.6],[ 20.5,  5.5,10.2],[ 21.8, 20.5,11.0],                     // East park slope trees
    [-23.6, 12.0, 9.2],[-20.5, 25.5,10.2],                                                           // SW Cotton Tree Dr edge (West facade 100% open!)
    [  0.6, 22.5, 9.8],                                                                              // Lawn shade tree beside corridor
    [ 16.8, 35.5,12.0],[ 29.0, 31.2,11.0],[ 35.0, 56.5,10.5],[ 24.5, 60.8,10.2]                      // Pavilion / K.S. Lo majestic banyans (53_!)
  ];
  for(const [tx,tz,th] of treeSpecs) tree(ground,tx,0,tz,th);

  // Warm night-view museum interior glow behind windows, entrance & veranda soffits (hidden in daytime)
  const nightGroup=new T.Group();
  nightGroup.name="flagstaff-house_night_glow";
  nightGroup.visible=false;
  body.add(nightGroup);
  for(let i=0;i<=7;i++){
    const cx=(southCols[i]+southCols[i+1])/2+(i===0?0.55:0);
    if(i!==4&&i<=6) box(nightGroup,nightGlowMat,cx,Y.deck+2.28,coreZ1+0.07,1.46,2.80,0.03);
    box(nightGroup,nightGlowMat,cx,Y.f1Floor+2.08,coreZ1+0.07,1.44,2.68,0.03);
  }
  box(nightGroup,nightGlowMat,entCX,Y.deck+1.62,coreZ1+0.04,2.45,3.02,0.04);
  for(let k=0;k<5;k++){
    const nx=(nCols[k]+nCols[k+1])/2;
    box(nightGroup,nightGlowMat,nx,Y.deck+1.85,nWallZ-0.07,1.44,3.20,0.03);
    box(nightGroup,nightGlowMat,nx,Y.f1Floor+2.05,nWallZ-0.07,1.42,2.68,0.03);
  }
  ksEdge.panel(nightGroup,nightGlowMat,0,1.60,0.12,2.15,2.95,0.04);
  ksEdge.panel(nightGroup,nightGlowMat,0,6.50,0.12,1.76,2.45,0.04);
  for(const u of [-5.85,-3.65,3.65,5.85]){
    ksEdge.panel(nightGroup,nightGlowMat,u,2.24,0.07,1.10,2.50,0.03);
    ksEdge.panel(nightGroup,nightGlowMat,u,ksF1+2.24,0.07,1.10,2.42,0.03);
  }

  if(fine) fine.addSiteDetails();

  // Viewer preset cameras (calibrated to showcase every architectural & heritage detail cleanly)
  const views={
    orbit:{
      target:[MX+4,5.5,MZ+15],
      theta:-0.52,phi:1.08,distance:74,fieldOfView:34
    },
    south:{
      target:[MX,5.4,Z1-1.5],
      theta:-0.28,phi:1.43,distance:34,fieldOfView:38
    },
    entrance:{
      target:[entCX,2.55,coreZ1+0.3],
      theta:0.05,phi:1.50,distance:10.2,fieldOfView:40
    },
    north:{
      target:[MX,6.4,Z0+0.8],
      theta:pi-0.28,phi:1.42,distance:34,fieldOfView:38
    },
    west:{
      target:[X0+1.2,5.4,MZ+1.0],
      theta:-pi/2+0.34,phi:1.43,distance:28,fieldOfView:38
    },
    pavilion:{
      target:[15.5,4.2,43.0],
      theta:-0.92,phi:1.38,distance:34,fieldOfView:40
    },
    roof:{
      target:[MX,11.5,MZ],
      theta:0.35,phi:0.62,distance:44,fieldOfView:36
    },
    night:{
      target:[MX,5.4,Z1-1.5],
      theta:-0.28,phi:1.43,distance:35,fieldOfView:38,
      lightScale:[0.24,0.28,0.38],exposure:0.98,
      note:"香港公園夜色 · 柱廊暖燈與茶具文物館正門"
    }
  };

  const root=done(views);
  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    nightGroup.visible=isNight;
    nightGlowMat.emissiveIntensity=isNight?0.82:0.0;
    warmGlow.emissiveIntensity=isNight?1.25:0.62;
    if(hk.strength) hk.strength.value=isNight?0.16:1.0;
  };
  return root;
};
