// 元創方 PMQ · Former Police Married Quarters on Hollywood Road (35 Aberdeen St, Central, 1951 / 2014)
// Coordinates: [114.1518636, 22.2834103], heading: -46.85 deg:
//   +Z faces 133.15 deg SE -> 鴨巴甸街 Aberdeen Street (main entrance, sloping downhill from -X to +X)
//   -Z faces 313.15 deg NW -> 城皇街 Shing Wong Street (granite steps & banyan wall)
//   +X faces  43.15 deg NE -> 荷李活道 Hollywood Road (4th Plateau 38.5 mPD, datum Y = 0.0)
//   -X faces 223.15 deg SW -> 士丹頓街 Staunton Street (1st Plateau 46.3 mPD, Y = 7.80)
// Twin blocks, Qube, JPC Clubhouse, lift tower & retaining walls surveyed from OSM ways 242554453,
// 295407296, 295407306, 295407303, 295407285, 295407333, 295407486, 295407412 & 2014–2026 photos.
window.buildPmq=detail=>{
  const kit=window.makeLandmarkParts("pmq",detail);
  const {T,far,hk,pi,mat,metal,glass,box,tube,beam,face,slab,tree,body,base,roof,ground,done}=kit;

  // =========================================================================
  // 1. MATERIAL PALETTE (calibrated to 2014–2026 daylight & night photographs)
  // =========================================================================
  const plaster=mat(0xeae8e1,.84,.02);       // Crisp modernist white-cream concrete render
  const plasterShade=mat(0xd7d4cb,.88,.02);  // Recessed soffit & balcony shade render
  const teal=mat(0x1f5954,.44,.14);          // Signature 1951 PMQ deep teal-turquoise metal & trim
  const tealBright=mat(0x2d746e,.42,.12);    // Cutout PMQ gate lettering & accent teal
  const concrete=mat(0x9a978e,.90,.02);      // Board-formed raw concrete piers & columns
  const concreteDark=mat(0x6d6b65,.92,.02);  // Service doors, plinth recesses
  const granite=mat(0xaba496,.88,.02);       // Dressed 1889 Central School granite blocks & steps
  const graniteWall=mat(0x7c7669,.93,.02);   // Historic granite rubble retaining walls (UV-mapped boxes)
  const siteSkirt=mat(0x8a8478,.93,.02);     // Sloped stone retaining skirts (uses world-space hk.masonry)
  const roofConc=mat(0x9b9990,.92,.02);      // Weathered flat concrete roof decks (ref ext_aerial_2009.jpg)
  const paving=mat(0xc2bdb2,.90,.01);        // Courtyard light-grey granite paver slabs
  const courtyardWarm=mat(0xb8a995,.91,.01); // Hollywood Garden warm beige-pink granite pavers
  const terracotta=mat(0xb77d75,.86,.02);    // Lower Aberdeen St ivy-draped terracotta portal
  const slatePav=mat(0x3a4752,.42,.34);      // Hollywood Block 6/F contemporary dark slate-grey penthouse
  const steel=metal(0x8c9499,.38);           // Brushed stainless steel trusses, canopies & gates
  const darkMetal=metal(0x343a3e,.30);       // Window frames, louvered MEP boxes, bollards
  const timber=mat(0x8d5e3c,.78,.02);        // 4/F Plateau timber deck & planters
  const asphalt=mat(0x474c51,.95,.01);       // Street roadways
  const lawn=mat(0x5b7c42,.96,.01);          // Hollywood Garden lawn & shrub beds
  const bambooMat=mat(0x4f783b,.88,.01);     // 4/F Plateau bamboo & fern foliage
  const studioGlow=mat(0xf7e7c2,.48,.01,{emissive:0xffcf82,emissiveIntensity:.45});
  const warmLamp=mat(0xfff1cc,.32,.01,{emissive:0xffd07a,emissiveIntensity:1.05});
  const darkRecess=mat(0x232a2c,.90,.04);    // Interior shadow backing
  const qubeGlass=glass("qube",0x6e8b92,.44,24,1.55);
  qubeGlass.transparent=true;qubeGlass.opacity=.46;qubeGlass.side=T.DoubleSide;
  const canopyGlass=glass("canopy",0xaec3c7,.30,28,1.8);
  canopyGlass.transparent=true;canopyGlass.opacity=.36;canopyGlass.side=T.DoubleSide;canopyGlass.depthWrite=false;
  const clearRail=mat(0x9fb8bc,.22,.10,{transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false});
  const studioGlass=glass("studio",0x3d5b61,.42,18,1.4);
  studioGlass.emissive=new T.Color(0xffc970);
  studioGlass.emissiveIntensity=.12;
  const qubeBackGlow=mat(0x4c4842,.72,.02,{emissive:0xffd38a,emissiveIntensity:.18});

  // Subtle metre-calibrated masonry joints in mapExterior & viewer (inert in distant "map")
  hk.masonry(granite,.85,.34,1);
  hk.masonry(siteSkirt,.95,.38,1);
  hk.masonry(roofConc,3.20,3.20,1);
  hk.masonry(paving,.90,.90,1);
  hk.masonry(courtyardWarm,.75,.75,1);
  hk.satin(teal,.18);
  hk.satin(slatePav,.28);

  // =========================================================================
  // 2. SITE TOPOGRAPHY, 4 STEPPED PLATEAUX & 1889 GRANITE RETAINING WALLS
  // =========================================================================
  const Y_HOLLYWOOD=0.00;  // 38.5 mPD Hollywood Road datum
  const Y_GARDEN=1.60;     // 4th Plateau: Hollywood Garden & JPC Clubhouse (40.1 mPD)
  const Y_P3=3.20;         // 3rd Plateau: NW Shing Wong terrace (41.7 mPD)
  const Y_COURT=5.60;      // 2nd Plateau: Main Courtyard & Marketplace, G/F of both blocks (44.1 mPD)
  const Y_STAUNTON=7.80;   // 1st Plateau: Staunton Street upper level (46.3 mPD)

  // Helper: sloped Aberdeen Street surface elevation as a function of x in [-45 .. +48]
  const aberdeenY=x=>{
    if(x<=-39.0) return Y_STAUNTON;
    if(x<=-16.0) return Y_STAUNTON+(Y_COURT-Y_STAUNTON)*((x+39.0)/23.0);
    if(x<=6.0)   return Y_COURT+(Y_COURT-.60-Y_COURT)*((x+16.0)/22.0);
    if(x<=36.0)  return (Y_COURT-.60)+(Y_GARDEN+.20-(Y_COURT-.60))*((x-6.0)/30.0);
    if(x<=46.0)  return (Y_GARDEN+.20)*(1-(x-36.0)/10.0);
    return 0.0;
  };

  // 4th Plateau (Hollywood Garden & JPC Clubhouse deck at Y = 1.60, skirted to Y = 0 on NE)
  const p4Poly=[
    [20.2,-39.2],[27.1,-38.8],[32.4,-30.1],[34.6,-18.9],[39.8,-7.4],
    [43.0,10.4],[43.6,36.2],[20.2,36.2]
  ];
  slab(base,siteSkirt,p4Poly,0.0,Y_GARDEN);
  slab(base,courtyardWarm,p4Poly,Y_GARDEN-.04,.06);
  // Hollywood Garden central elliptical lawn & planted borders (ref ext_central_steps.jpg)
  slab(base,lawn,[[23.8,-12.5],[33.5,-12.0],[35.2,-2.5],[32.5,2.2],[23.8,2.0]],Y_GARDEN+.02,.08);
  slab(base,lawn,[[22.0,-32.5],[29.5,-30.5],[32.5,-21.0],[24.8,-18.0]],Y_GARDEN+.02,.08);

  // Historic NE Hollywood Road perimeter rubble wall (UV-mapped box panels!) + white boundary wall with teal trim
  const neWallPts=[[27.1,-38.8],[32.4,-30.1],[34.6,-18.9],[39.8,-7.4],[43.0,10.4],[43.6,36.2]];
  for(let i=0;i<neWallPts.length-1;i++){
    const e=kit.edge(neWallPts[i],neWallPts[i+1]);
    e.panel(base,graniteWall,0,Y_GARDEN*.5,-.04,e.w+.10,Y_GARDEN,.22);
    e.panel(base,granite,0,Y_GARDEN+.05,-.06,e.w+.15,.16,.52);
    e.panel(base,teal,0,Y_GARDEN+.26,-.10,e.w,.26,.42);
    e.panel(base,plaster,0,Y_GARDEN+.86,-.10,e.w,.96,.38);
    e.panel(base,teal,0,Y_GARDEN+1.38,-.10,e.w+.04,.10,.44);
  }
  // Corner piers along Hollywood Road / Aberdeen St boundary (ref ext_overview_2015.jpg)
  for(const [px,pz] of [[43.4,35.8],[42.8,10.4],[39.6,-7.4],[34.5,-18.9],[41.5,35.9],[38.2,36.0]]){
    box(base,plaster,px,Y_GARDEN+.92,pz,.92,1.84,.92);
    box(base,teal,px,Y_GARDEN+1.88,pz,1.02,.12,1.02);
  }

  // 3rd Plateau (NW Shing Wong terrace at Y = 3.20, skirted to Y = 0)
  slab(base,siteSkirt,[[-38.8,-40.1],[20.2,-39.5],[20.2,-31.2],[-38.8,-31.2]],0.0,Y_P3);
  slab(base,paving,[[-38.6,-39.9],[20.0,-39.3],[20.0,-31.2],[-38.6,-31.2]],Y_P3-.04,.06);

  // 2nd Plateau (Main Courtyard, Marketplace & twin blocks foundation at Y = 5.60, solidly grounded to Y = 0)
  slab(base,siteSkirt,[[-39.0,-31.4],[20.2,-31.4],[20.2,36.6],[-39.0,36.6]],0.0,Y_COURT);
  slab(base,paving,[[-38.8,-31.2],[20.0,-31.2],[20.0,36.5],[-38.8,36.5]],Y_COURT-.05,.07);

  // Inner 1889 Central School Granite Rubble Retaining Wall (way/295407486, x = +20.2, Y = 1.60 .. 5.65)
  box(base,graniteWall,20.10,Y_GARDEN+2.00,-1.5,0.72,4.00,74.5);
  box(base,granite,20.16,Y_COURT+.08,-1.5,0.86,.18,74.8);
  // Glass safety balustrade atop inner retaining wall (ref ext_central_steps.jpg)
  box(base,clearRail,20.32,Y_COURT+.72,-20.5,0.05,1.10,36.0);
  box(base,steel,20.32,Y_COURT+1.26,-20.5,0.06,.05,36.0);

  // 1st Plateau (Staunton Street upper shelf & lightwell along -X, Y = 7.80)
  slab(base,concrete,[[-39.4,-39.8],[-33.65,-39.8],[-33.65,36.8],[-39.4,36.8]],0.0,Y_COURT);
  // Low Staunton Street white boundary wall with teal coping piers (ref 01.jpg & 06.jpg)
  for(const [z0,z1] of [[-38.5,-15.5],[-9.8,15.8]]){
    const len=z1-z0,zc=(z0+z1)/2;
    box(base,plaster,-39.25,Y_STAUNTON+.52,zc,.34,1.04,len);
    box(base,teal,-39.25,Y_STAUNTON+1.06,zc,.40,.08,len+.04);
    box(base,clearRail,-39.25,Y_STAUNTON+1.52,zc,.05,.86,len-.4);
    const np=Math.max(2,Math.round(len/6.5));
    for(let i=0;i<=np;i++){
      const pz=z0+len*i/np;
      box(base,plaster,-39.25,Y_STAUNTON+.92,pz,.56,1.84,.56);
      box(base,teal,-39.25,Y_STAUNTON+1.88,pz,.64,.10,.64);
    }
  }
  // Staunton St SE Ground-Floor Service/Substation Annex (ref ext_2024_08.jpg, x=-39.2..-33.65, z=+16.0..+36.4)
  box(body,plaster,-36.42,Y_STAUNTON+2.35,26.2,5.55,4.70,20.4);
  box(body,plasterShade,-36.42,Y_STAUNTON+4.72,26.2,5.65,.12,20.5);
  // Large dark-grey substation steel doors & louvre grilles on Staunton St annex (ref ext_2024_08.jpg)
  for(const [dz,dw,dh] of [[21.2,1.10,2.50],[25.8,2.50,3.20],[32.2,3.10,3.30]]){
    box(body,concreteDark,-39.21,Y_STAUNTON+dh/2+.05,dz,.10,dh,dw);
    box(body,darkMetal,-39.24,Y_STAUNTON+dh+.48,dz,.08,.78,dw*.65);
  }
  // Staunton Street heritage entrance granite steps descending from Y = 7.80 to Courtyard Y = 5.60 (z = -15.2 .. -10.0)
  for(let s=0;s<11;s++){
    const sx=-38.8+s*.42,sy=Y_STAUNTON-(s+.5)*.20;
    box(base,granite,sx,sy/2,-12.6,.46,sy,4.2);
  }
  // Cantilevered steel-and-glass Staunton Street sidewalk rain canopy (ref 01.jpg & 06.jpg, z = -34 .. +15)
  box(body,steel,-37.4,Y_STAUNTON+2.35,-9.5,3.8,.16,48.5);
  box(body,canopyGlass,-37.4,Y_STAUNTON+2.48,-9.5,3.9,.05,48.5);
  for(let z=-32;z<=14;z+=5.8){
    box(body,steel,-38.6,Y_STAUNTON+1.20,z,.14,2.40,.14);
    beam(body,steel,[-38.6,Y_STAUNTON+2.35,z],[-33.7,Y_STAUNTON+2.75,z],.12,.16);
  }

  // =========================================================================
  // 3. HELPER: 1951 MODERNIST RESIDENTIAL BLOCK BUILDER (STAUNTON & HOLLYWOOD)
  // =========================================================================
  // Verified from OSM ways 295407306 (Staunton, 8 levels) & 295407296 (Hollywood, 7 levels)
  // and photos ext_2024_08.jpg, ext_balconies_2026.jpg, ext_overview_2015.jpg, ext_aberdeen_2017.jpg.
  function buildQuartersBlock(cfg){
    const {
      xIn,xOut,upperFloors,hasDarkTopPav,isStaunton
    }=cfg;
    const xMin=Math.min(xIn,xOut),xMax=Math.max(xIn,xOut);
    const xMid=(xMin+xMax)/2,depth=xMax-xMin; // 15.61 m
    const sOut=xOut>xIn?1:-1;                 // +1 for Hollywood (+X outer), -1 for Staunton (-X outer)
    const sIn=-sOut;                          // Courtyard-facing inward normal direction
    const GF_H=3.80,FL_H=3.20;
    const z0=-31.0,z1=27.2,mainLen=z1-z0;     // 58.2 m = 7 structural double-bays (8.314 m module)
    const N_BAYS=7,pitch=mainLen/N_BAYS;
    const yGTop=Y_COURT+GF_H;                 // 9.40 m
    const stdUpper=hasDarkTopPav?upperFloors-1:upperFloors; // 5 white upper floors on Hollywood, 7 on Staunton
    const yWhiteTop=yGTop+stdUpper*FL_H;      // 25.40 m (Hollywood) / 31.80 m (Staunton)
    const yRoofTop=hasDarkTopPav?yWhiteTop+3.50:yWhiteTop;  // 28.90 m (Hollywood) / 31.80 m (Staunton)

    // --- A. STRUCTURAL INTERIOR CORE (recessed behind open courtyard corridors & outer private balconies!) ---
    // Corridor depth on courtyard side = 2.35 m; Private balcony recess on street side = 1.55 m
    const coreIn=xIn+sOut*2.35;
    const coreOut=xOut+sIn*1.55;
    const coreMid=(coreIn+coreOut)/2,coreW=Math.abs(coreOut-coreIn); // ~11.71 m solid studio core
    box(body,plasterShade,coreMid,(Y_COURT+yWhiteTop)/2,(z0+z1)/2,coreW,yWhiteTop-Y_COURT,mainLen-.10);

    // --- B. GROUND FLOOR (G/F, Y = 5.60 .. 9.40) COURTYARD SHOPFRONT COLONNADE ---
    // Continuous recessed glass studio shopfronts + warm interior glow + concrete structural piers
    box(body,darkRecess,xIn+sOut*1.65,Y_COURT+GF_H/2,(z0+z1)/2,.18,GF_H-.30,mainLen-.4);
    box(body,studioGlow,xIn+sOut*1.55,Y_COURT+1.90,(z0+z1)/2,.08,2.50,mainLen-1.6);
    box(body,studioGlass,xIn+sOut*1.32,Y_COURT+1.90,(z0+z1)/2,.07,3.10,mainLen-.6);
    // Ground floor structural piers & teal shopfront transom frame
    box(body,plaster,xIn+sOut*.28,yGTop-.26,(z0+z1)/2,.58,.52,mainLen+.10);
    box(body,teal,xIn+sOut*.02,yGTop-.52,(z0+z1)/2,.14,.10,mainLen+.14);
    for(let i=0;i<=N_BAYS*2;i++){
      const pz=z0+i*(pitch/2);
      box(body,concrete,xIn+sOut*.75,Y_COURT+GF_H/2,pz,.48,GF_H-.25,.42);
      box(body,teal,xIn+sOut*1.28,Y_COURT+1.90,pz,.12,3.10,.10);
    }

    // --- C. UPPER WHITE FLOORS (1/F..5/F Hollywood, 1/F..7/F Staunton) ---
    for(let f=0;f<stdUpper;f++){
      const yFl=yGTop+f*FL_H;
      const ySlabTop=yFl+FL_H;
      // Full-depth structural floor slab spanning corridor to outer balcony
      box(body,plasterShade,xMid,yFl+.12,(z0+z1)/2,depth-.08,.24,mainLen);

      // 1) COURTYARD-FACING OPEN-AIR CORRIDOR FACADE (ref ext_balconies_2026.jpg, ext_2022_2.jpg)
      // White concrete parapet / spandrel band + signature top & bottom deep-teal edge mouldings!
      box(body,plaster,xIn+sOut*.14,yFl+.46,(z0+z1)/2,.28,.92,mainLen+.06);
      box(body,teal,xIn-sOut*.02,yFl+.93,(z0+z1)/2,.16,.11,mainLen+.12);  // Upper teal coping rim
      box(body,teal,xIn-sOut*.02,yFl-.02,(z0+z1)/2,.14,.10,mainLen+.12);  // Lower teal drip moulding
      // Corridor ceiling fascia beam under slab above
      box(body,plaster,xIn+sOut*.22,ySlabTop-.16,(z0+z1)/2,.44,.32,mainLen+.04);

      // Recessed studio shopfront wall along corridor back (warm glowing windows + teal doors!)
      box(body,studioGlow,coreIn-sOut*.03,yFl+1.65,(z0+z1)/2,.06,1.75,mainLen-1.0);
      box(body,studioGlass,coreIn-sOut*.08,yFl+1.65,(z0+z1)/2,.05,1.85,mainLen-1.0);

      for(let b=0;b<N_BAYS;b++){
        const bz0=z0+b*pitch,bMid=bz0+pitch/2;
        // Paired projecting multi-pane teal kitchen-window module (~3.10 m wide at bay center-start)
        const winZ=bz0+1.95;
        // Central white mullion pier between the pair of multi-pane windows
        box(body,plaster,xIn+sOut*.18,yFl+1.95,winZ,.36,2.08,.24);
        // Two teal multi-pane steel window bays flanking the white pier
        for(const sw of [-1,1]){
          const wz=winZ+sw*.86;
          // Outer teal frame & recessed glazed pane
          box(body,teal,xIn+sOut*.10,yFl+2.94,wz,.14,.10,1.48);
          box(body,teal,xIn+sOut*.10,yFl+.98,wz,.14,.10,1.48);
          box(body,teal,xIn+sOut*.10,yFl+1.96,wz-.70,.14,1.98,.08);
          box(body,teal,xIn+sOut*.10,yFl+1.96,wz+.70,.14,1.98,.08);
          box(body,studioGlass,xIn+sOut*.14,yFl+1.96,wz,.04,1.86,1.34);
          // Interior multi-pane steel muntin grid (3×4 grid in close, clean cross in far!)
          box(body,teal,xIn+sOut*.11,yFl+1.96,wz,.06,1.86,.045);
          box(body,teal,xIn+sOut*.11,yFl+1.96,wz,.06,.045,1.34);
          if(!far){
            for(const dy of [-.48,.48]) box(body,teal,xIn+sOut*.11,yFl+1.96+dy,wz,.05,.035,1.34);
            for(const dz of [-.34,.34]) box(body,teal,xIn+sOut*.11,yFl+1.96,wz+dz,.05,1.86,.035);
          }
          // Partition wing returning into corridor (former kitchen booth cheek)
          box(body,plaster,xIn+sOut*1.15,yFl+1.96,winZ+sw*1.58,2.10,2.10,.16);
        }
        // Open-air corridor railing opening (~5.20 m clear span between paired window modules!)
        const openZ=bz0+pitch*.65,openLen=pitch-3.25;
        // 3 horizontal tubular deep-teal balustrade rails above white parapet (ref ext_balconies_2026.jpg)
        box(body,teal,xIn+sOut*.04,yFl+1.34,openZ,.065,.065,openLen);
        if(!far){
          box(body,teal,xIn+sOut*.04,yFl+1.18,openZ,.04,.04,openLen);
          box(body,teal,xIn+sOut*.04,yFl+1.04,openZ,.04,.04,openLen);
          for(let p=-1;p<=1;p++) box(body,teal,xIn+sOut*.04,yFl+1.16,openZ+p*(openLen*.34),.045,.42,.045);
        }
        // Structural recessed corridor ceiling cross-beam & studio doorway pier
        box(body,plaster,coreIn-sOut*.12,yFl+1.65,bz0+pitch*.5,.22,2.95,.36);
      }

      // 2) OUTER STREET-FACING FACADE (14 RECESSED PRIVATE BALCONIES IN 7 PAIRS + TWIN TEAL VENTS!)
      // Ref: 01.jpg, ext_2022_1.jpg, ext_2024_08.jpg, ext_overview_2015.jpg
      // Continuous white horizontal balcony spandrel fascia + dark-teal horizontal trim groove
      box(body,plaster,xOut+sIn*.14,yFl+.46,(z0+z1)/2,.28,.92,mainLen+.06);
      box(body,teal,xOut+sOut*.02,yFl+.93,(z0+z1)/2,.14,.10,mainLen+.10);
      box(body,teal,xOut+sOut*.02,yFl-.02,(z0+z1)/2,.12,.09,mainLen+.10);
      box(body,plaster,xOut+sIn*.18,ySlabTop-.14,(z0+z1)/2,.36,.28,mainLen+.04);

      for(let b=0;b<N_BAYS;b++){
        const bz0=z0+b*pitch;
        // Solid white utility pier between balcony pairs (width ~1.72 m) with TWO narrow vertical teal louver vents!
        const pierZ=bz0+.86;
        box(body,plaster,xOut+sIn*.78,yFl+1.96,pierZ,1.56,2.14,1.72);
        for(const dv of [-.42,.42]){
          box(body,teal,xOut+sOut*.01,yFl+1.45,pierZ+dv,.08,1.02,.34);
          box(body,darkRecess,xOut+sOut*.03,yFl+1.45,pierZ+dv,.04,.92,.26);
        }
        // Pair of recessed private balconies (each ~3.10 m wide, separated by a crisp 0.22 m white shear wall!)
        const midDivZ=bz0+1.72+(pitch-1.72)/2;
        box(body,plaster,xOut+sIn*.78,yFl+1.96,midDivZ,1.56,2.14,.22);
        // Balcony tubular teal handrail across the double balcony span
        const balZ=midDivZ,balLen=pitch-1.76;
        box(body,teal,xOut+sIn*.04,yFl+1.28,balZ,.055,.055,balLen);
        if(!far) box(body,teal,xOut+sIn*.04,yFl+1.10,balZ,.035,.035,balLen);
        // Recessed glazed studio balcony doors at back of balcony loggia
        for(const sb of [-1,1]){
          const doorZ=midDivZ+sb*(balLen*.25);
          box(body,studioGlow,coreOut+sOut*.04,yFl+1.75,doorZ,.06,1.85,1.80);
          box(body,studioGlass,coreOut+sOut*.08,yFl+1.75,doorZ,.05,1.95,1.90);
          box(body,teal,coreOut+sOut*.10,yFl+1.75,doorZ,.06,1.95,.08);
        }
      }
      // Closing utility pier at z = +27.2
      box(body,plaster,xOut+sIn*.78,yFl+1.96,z1-.45,1.56,2.14,.92);
      box(body,teal,xOut+sOut*.01,yFl+1.45,z1-.45,.08,1.02,.34);
    }

    // --- D. HOLLYWOOD BLOCK 6/F CONTEMPORARY DARK SLATE-GREY ROOFTOP PAVILION (ext_overview_2015.jpg) ---
    if(hasDarkTopPav){
      const yP0=yWhiteTop,hP=3.50;
      // Main pavilion volume spanning full Hollywood main body + SE end wing
      box(body,slatePav,xMid,yP0+hP/2,(z0+z1)/2,depth-.30,hP,mainLen+.10);
      // Reflective glazed horizontal ribbon on NE Hollywood Road side (+X)
      box(body,qubeGlass,xOut-sOut*.10,yP0+1.70,(z0+z1)/2,.10,2.25,mainLen-.8);
      box(body,slatePav,xOut-sOut*.06,yP0+3.18,(z0+z1)/2,.24,.64,mainLen+.16);
      box(body,slatePav,xOut-sOut*.06,yP0+.28,(z0+z1)/2,.24,.56,mainLen+.16);
      // Courtyard-side (-X) continuous pale clerestory glazing behind skylight canopy (ref ext_void_2022_01.jpg)
      box(body,plaster,xIn+sOut*.18,yP0+hP/2,(z0+z1)/2,.36,hP,mainLen+.06);
      box(body,studioGlass,xIn+sOut*.08,yP0+1.75,(z0+z1)/2,.08,2.10,mainLen-1.0);
      for(let z=z0+1.5;z<=z1-1.0;z+=2.9) box(body,steel,xIn+sOut*.05,yP0+1.75,z,.08,2.15,.08);
      // Bold dark-grey perforated/glazed SE end penthouse box (ref ext_overview_2015.jpg & ext_aberdeen_2017.jpg!)
      box(body,slatePav,(3.30+13.87)/2,yP0+hP/2,(27.20+35.03)/2,10.58,hP,7.84);
      box(body,qubeGlass,13.90,yP0+1.75,31.12,.08,2.10,7.20);
      box(body,qubeGlass,8.58,yP0+1.75,35.06,9.80,2.10,.08);
    }

    // --- E. STEPPED SE (+Z, ABERDEEN ST) & NW (-Z, SHING WONG ST) END WINGS + PORTHOLE TOWERS ---
    // Exact OSM dimensions:
    //   SE end wing: z in [27.20 .. 35.08], outer recessed 2.31 m from xOut, inner recessed 2.72 m from xIn
    //   NW end wing: z in [-38.15 .. -30.99], outer recessed 1.69 m from xOut, inner recessed 2.70 m from xIn
    const endWings=[
      {zStart:27.20,zEnd:35.08,zStep:31.40,outInset:2.31,dirZ:1},
      {zStart:-30.99,zEnd:-38.15,zStep:-33.80,outInset:1.69,dirZ:-1}
    ];
    for(const ew of endWings){
      const ewZMid=(ew.zStart+ew.zEnd)/2,ewZLen=Math.abs(ew.zEnd-ew.zStart);
      const ewXOut=xOut+sIn*ew.outInset;
      const ewXIn=xIn+sOut*2.72;
      const ewXMid=(ewXOut+ewXIn)/2,ewXW=Math.abs(ewXOut-ewXIn);
      const wingH=yWhiteTop-Y_COURT;
      // Main end wing body
      box(body,plaster,ewXMid,Y_COURT+wingH/2,ewZMid,ewXW,wingH,ewZLen);
      // Weathered flat concrete roof slab + thin white perimeter parapet walls with teal coping edge ONLY!
      box(roof,roofConc,ewXMid,yWhiteTop+.06,ewZMid,ewXW-.32,.14,ewZLen-.32);
      const pw=.34,ph=.84;
      for(const sx of [-1,1]){
        box(roof,plaster,ewXMid+sx*(ewXW/2-pw/2),yWhiteTop+ph/2,ewZMid,pw,ph,ewZLen);
        box(roof,teal,ewXMid+sx*(ewXW/2-pw/2),yWhiteTop+ph+.05,ewZMid,pw+.06,.10,ewZLen+.06);
      }
      box(roof,plaster,ewXMid,yWhiteTop+ph/2,ew.zEnd-ew.dirZ*(pw/2),ewXW,ph,pw);
      box(roof,teal,ewXMid,yWhiteTop+ph+.05,ew.zEnd-ew.dirZ*(pw/2),ewXW+.06,.10,pw+.06);

      // Stepped inner courtyard-corner porthole stair tower (2.72 m wide × ~4.0 m long, ref ext_glass_ceiling.jpg!)
      const pZMid=(ew.zStart+ew.zStep)/2,pZLen=Math.abs(ew.zStep-ew.zStart);
      const pXMid=(xIn+ewXIn)/2,pXW=Math.abs(ewXIn-xIn);
      const pTop=yWhiteTop+(isStaunton?1.2:0.4);
      box(body,plaster,pXMid,(Y_COURT+pTop)/2,pZMid,pXW,pTop-Y_COURT,pZLen);
      box(roof,roofConc,pXMid,pTop+.02,pZMid,pXW-.24,.08,pZLen-.24);
      for(const sx of [-1,1]) box(roof,teal,pXMid+sx*(pXW/2-.14),pTop+.08,pZMid,.28,.10,pZLen+.04);
      box(roof,teal,pXMid,pTop+.08,ew.zStep-ew.dirZ*.14,pXW+.04,.10,.28);

      // Vertical stack of circular louvered porthole windows on outer +Z/-Z face of porthole tower!
      // (Simple dark teal cylinders in "map"; exact Blender pmqPortholeWindow mounted in close/details.js!)
      if(far){
        for(let f=0;f<stdUpper;f++){
          const py=yGTop+f*FL_H+1.75;
          const pz=ew.zStep+ew.dirZ*.05;
          box(body,teal,pXMid,py,pz,.88,.88,.14);
        }
      }

      // Outer side wall of end wing (facing Staunton St or Hollywood Rd): large 6x3 teal window + small 2-pane window
      // (On Staunton SE end wing above substation annex roof Y=12.50, start immediately at f=1 so zero blank band!)
      const startF=(isStaunton&&ew.dirZ>0)?1:0;
      for(let f=startF;f<stdUpper;f++){
        const wy=yGTop+f*FL_H+1.75;
        const wzBig=ew.zStart+ew.dirZ*2.55;
        const wzSm=ew.zStart+ew.dirZ*5.95;
        // Wide multi-pane window
        box(body,teal,ewXOut+sOut*.04,wy,wzBig,.12,1.68,3.25);
        box(body,studioGlass,ewXOut+sOut*.06,wy,wzBig,.05,1.48,3.05);
        // Small square 2-pane window
        box(body,teal,ewXOut+sOut*.04,wy,wzSm,.12,1.34,1.34);
        box(body,studioGlass,ewXOut+sOut*.06,wy,wzSm,.05,1.14,1.14);
      }
      // End-cap gable wall (+Z Aberdeen St / -Z Shing Wong St): 3 pairs of narrow vertical windows + teal sun-visor eyebrow!
      for(let f=0;f<stdUpper;f++){
        const wy=yGTop+f*FL_H+1.75;
        const endZ=ew.zEnd+ew.dirZ*.04;
        box(body,plaster,ewXMid,wy+.88,ew.zEnd+ew.dirZ*.30,ewXW-.90,.14,.62);
        box(body,teal,ewXMid,wy+.96,ew.zEnd+ew.dirZ*.32,ewXW-.86,.06,.64);
        for(const uOff of [-3.1,0.0,3.1]){
          for(const sPair of [-.52,.52]){
            box(body,teal,ewXMid+uOff+sPair,wy,endZ,.62,1.38,.12);
            box(body,studioGlass,ewXMid+uOff+sPair,wy,endZ+ew.dirZ*.02,.48,1.22,.05);
          }
        }
      }
    }

    // --- F. FLAT ROOF SLAB, PERIMETER PARAPETS & ROOFTOP STAIR/LIFT PENTHOUSES (ref ext_aerial_2009.jpg) ---
    box(roof,roofConc,xMid,yRoofTop+.08,(z0+z1)/2,depth-.20,.18,mainLen-.10);
    // Rooftop expansion-joint ribs dividing the 7 structural bays + slender conduit runs (ref ext_aerial_2009.jpg!)
    for(let b=1;b<N_BAYS;b++){
      box(roof,concrete,xMid,yRoofTop+.20,z0+b*pitch,depth-.90,.06,.16);
    }
    if(!far){
      box(roof,steel,xMid-1.6,yRoofTop+.28,(z0+z1)/2,.10,.10,mainLen-4.0);
      box(roof,steel,xMid+1.6,yRoofTop+.28,(z0+z1)/2,.10,.10,mainLen-4.0);
    }
    // Crisp white perimeter roof parapet walls around main slab
    const paraH=0.88;
    box(roof,plaster,xIn+sOut*.18,yRoofTop+paraH/2,(z0+z1)/2,.36,paraH,mainLen+.08);
    box(roof,teal,xIn+sOut*.18,yRoofTop+paraH+.05,(z0+z1)/2,.42,.10,mainLen+.14);
    box(roof,plaster,xOut+sIn*.18,yRoofTop+paraH/2,(z0+z1)/2,.36,paraH,mainLen+.08);
    box(roof,teal,xOut+sIn*.18,yRoofTop+paraH+.05,(z0+z1)/2,.42,.10,mainLen+.14);
    // Rooftop lift/stair bulkheads at SE & NW ends (ref ext_aerial_2009.jpg & 07.jpg)
    if(isStaunton){
      for(const rz of [29.8,-32.5]){
        box(roof,plaster,xMid+sIn*1.5,yRoofTop+1.30,rz,8.4,2.60,5.2);
        box(roof,roofConc,xMid+sIn*1.5,yRoofTop+2.62,rz,8.0,.08,4.8);
        box(roof,teal,xMid+sIn*1.5,yRoofTop+2.65,rz+2.52,8.5,.10,.22);
        box(roof,teal,xMid+sIn*1.5,yRoofTop+2.65,rz-2.52,8.5,.10,.22);
        box(roof,teal,xMid+sIn*1.5+4.12,yRoofTop+2.65,rz,.22,.10,5.2);
        box(roof,teal,xMid+sIn*1.5-4.12,yRoofTop+2.65,rz,.22,.10,5.2);
      }
    }else{
      box(roof,plaster,xMid-1.0,yRoofTop+1.15,-32.5,7.8,2.30,5.0);
      box(roof,roofConc,xMid-1.0,yRoofTop+2.32,-32.5,7.5,.08,4.7);
      box(roof,slatePav,xMid-1.0,yRoofTop+1.15,30.2,8.2,2.30,5.4);
      box(roof,roofConc,xMid-1.0,yRoofTop+2.32,30.2,7.8,.08,5.0);
    }
  }

  // Build both twin 1951 blocks on their exact OSM coordinates (both 7 storeys G/F..6/F above Courtyard, calibrated to 2015–2024 photos!)
  buildQuartersBlock({xIn:-18.04,xOut:-33.65,upperFloors:6,hasDarkTopPav:false,isStaunton:true});  // Staunton Block (A座, 7 storeys G/F..6/F)
  buildQuartersBlock({xIn:0.58,  xOut:16.19, upperFloors:6,hasDarkTopPav:true, isStaunton:false}); // Hollywood Block (B座, 7 storeys G/F..6/F + dark slate top floor)

  // =========================================================================
  // 4. THE QUBE (中庭展覽館, way/295407303) & 4/F PLATEAU ROOFTOP GARDEN
  // =========================================================================
  // Spans x in [-18.04 .. +0.58] (18.62 m clear span), z in [-31.55 .. -3.83] (27.72 m length)
  // Undercroft Y = 5.60 .. 11.40 (5.80 m open passage!), White transfer girder Y = 11.40 .. 12.90,
  // Double-height structural glass hall Y = 12.90 .. 19.00, 4/F Plateau deck Y = 19.00!
  const qXMid=(-18.04+0.58)/2,qSpan=18.62;
  const qZ0=-31.55,qZ1=-3.83,qZMid=(qZ0+qZ1)/2,qLen=qZ1-qZ0;
  const Y_QUBE_BOT=11.40,Y_QUBE_FL=12.90,Y_QUBE_TOP=19.00;

  // 8 massive board-formed raw concrete structural columns supporting The Qube along courtyard edges
  // (Leaving center x in [-15.8 .. -1.6] 100% open and traversable underneath!)
  for(const cx of [-16.95,-0.55]){
    for(const cz of [-29.6,-21.0,-12.4,-4.85]){
      box(body,concrete,cx,(Y_COURT+Y_QUBE_BOT)/2,cz,1.25,Y_QUBE_BOT-Y_COURT,1.15);
    }
  }
  // Bold white cantilevered transfer box-girder floor slab (Y = 11.40 .. 12.90)
  box(body,plaster,qXMid,(Y_QUBE_BOT+Y_QUBE_FL)/2,qZMid,qSpan+.20,Y_QUBE_FL-Y_QUBE_BOT,qLen+.08);
  // Subtle recessed dark-grey structural ceiling soffit inside undercroft
  box(body,plasterShade,qXMid,Y_QUBE_BOT+.04,qZMid,qSpan-2.4,.08,qLen-1.6);

  // Illuminated Qube Exhibition Hall interior (visible through clear structural glazing!)
  box(body,timber,qXMid,Y_QUBE_FL+.08,qZMid,qSpan-1.2,.14,qLen-1.2);           // Warm pale gallery floor
  box(body,darkRecess,qXMid,Y_QUBE_TOP-.42,qZMid,qSpan-1.2,.30,qLen-1.2);       // Dark acoustic hall ceiling
  // Illuminated exhibition partitions inside The Qube (ref ext_qube_int.jpg & ext_night_2017.jpg)
  for(const pz of [-22.5,-13.5]){
    box(body,qubeBackGlow,qXMid-3.2,Y_QUBE_FL+1.65,pz,4.2,3.1,.18);
    box(body,qubeBackGlow,qXMid+3.2,Y_QUBE_FL+1.65,pz,4.2,3.1,.18);
  }
  // Glowing sleek rectangular LED linear lighting bands on Qube ceiling (ref ext_qube_int.jpg)
  for(const lz of [-26.5,-21.0,-15.5,-10.0,-6.5]){
    box(body,warmLamp,qXMid,Y_QUBE_TOP-.60,lz,12.4,.10,.26);
  }
  // Interior structural gallery columns & exhibition wall screens inside The Qube
  for(const sx of [-15.4,-2.0]){
    for(const cz of [-24.0,-17.5,-11.0]) box(body,concrete,sx,(Y_QUBE_FL+Y_QUBE_TOP)/2,cz,.78,5.6,.78);
  }
  // Double-height frameless structural glass curtain walls on SE (+Z) & NW (-Z) faces
  for(const gz of [qZ1,qZ0]){
    box(body,qubeGlass,qXMid,(Y_QUBE_FL+Y_QUBE_TOP)/2,gz,qSpan-.20,Y_QUBE_TOP-Y_QUBE_FL,.09);
    // Top stainless steel roof edge channel
    box(body,steel,qXMid,Y_QUBE_TOP-.04,gz,qSpan,.14,.18);
    // Distant-only vertical glass mullion lines (close mode mounts 24 Blender pmqQubeSpiderFin assemblies!)
    if(far){
      for(let i=1;i<12;i++){
        const mx=-18.04+qSpan*i/12;
        box(body,steel,mx,(Y_QUBE_FL+Y_QUBE_TOP)/2,gz,.07,Y_QUBE_TOP-Y_QUBE_FL,.14);
      }
    }
  }

  // 4/F PLATEAU ROOFTOP GARDEN (智方空中花園 on top of The Qube, Y = 19.00, ref 07.jpg & ext_plateau.jpg)
  box(roof,concrete,qXMid,Y_QUBE_TOP-.14,qZMid,qSpan+.20,.28,qLen+.10);
  box(roof,timber,qXMid,Y_QUBE_TOP+.05,qZMid,qSpan-.60,.10,qLen-.60); // Warm slatted timber deck
  // Perimeter frameless glass balustrades along SE & NW edges of Plateau
  for(const gz of [qZ1-.08,qZ0+.08]){
    box(roof,clearRail,qXMid,Y_QUBE_TOP+.64,gz,qSpan-.40,1.18,.06);
    box(roof,steel,qXMid,Y_QUBE_TOP+1.22,gz,qSpan-.40,.05,.07);
  }
  // Raised timber garden planters & silver-grey horizontal louvered MEP screen boxes (ref ext_terrace_2018_01.jpg)
  for(const [px,pz,pw,pd] of [[-14.2,-8.0,4.8,6.2],[-3.2,-9.0,4.6,7.0],[-13.5,-22.5,5.2,9.0],[-4.0,-23.5,5.0,8.2]]){
    box(roof,timber,px,Y_QUBE_TOP+.36,pz,pw,.68,pd);
    box(roof,bambooMat,px,Y_QUBE_TOP+.92,pz,pw-.3,.55,pd-.3);
  }
  for(const [mx,mz,mw,md] of [[-13.8,-13.5,2.6,3.2],[-4.2,-15.5,2.8,3.6],[-14.4,-27.2,2.4,2.8]]){
    box(roof,darkMetal,mx,Y_QUBE_TOP+1.35,mz,mw,2.55,md);
    box(roof,steel,mx,Y_QUBE_TOP+2.64,mz,mw+.08,.08,md+.08);
  }

  // =========================================================================
  // 5. ARCHED TUBULAR-STEEL GLASS COURTYARD SKYLIGHT CANOPY (z = -3.8 .. +26.5)
  // =========================================================================
  // Ref: ext_glass_ceiling.jpg, ext_void_2022_01.jpg, ext_void_2022_10.jpg
  const Y_CANOPY=26.15,CANOPY_CAMBER=1.68;
  const canopyZs=[-2.8,3.0,8.8,14.6,20.4,26.2];
  // Curved UV-protective glass skylight roof shell built as 8 smooth arch facets spanning z in [-3.6 .. +26.8]
  const N_ARCH=8;
  for(let i=0;i<N_ARCH;i++){
    const t0=-1+2*i/N_ARCH,t1=-1+2*(i+1)/N_ARCH;
    const x0=qXMid+t0*(qSpan/2),x1=qXMid+t1*(qSpan/2);
    const y0=Y_CANOPY+CANOPY_CAMBER*(1-t0*t0)+.18;
    const y1=Y_CANOPY+CANOPY_CAMBER*(1-t1*t1)+.18;
    face(roof,canopyGlass,[x0,y0,-3.6],[x1,y1,-3.6],[x1,y1,26.8],[x0,y0,26.8]);
    // Longitudinal stainless steel skylight purlins along arch ribs
    beam(roof,steel,[x0,y0-.05,-3.6],[x0,y0-.05,26.8],.08,.10);
  }
  // Distant-only simplified arch ribs (close mode mounts 6 Blender pmqCourtyardTruss 3-chord space-frame trusses!)
  if(far){
    for(const cz of canopyZs){
      for(let i=0;i<6;i++){
        const t0=-1+2*i/6,t1=-1+2*(i+1)/6;
        beam(roof,steel,
          [qXMid+t0*(qSpan/2),Y_CANOPY+CANOPY_CAMBER*(1-t0*t0)-.25,cz],
          [qXMid+t1*(qSpan/2),Y_CANOPY+CANOPY_CAMBER*(1-t1*t1)-.25,cz],
          .14,.18);
      }
    }
  }

  // =========================================================================
  // 6. FORMER CENTRAL JUNIOR POLICE CALL CLUBHOUSE (way/295407285, 2 storeys)
  // =========================================================================
  // Exact OSM footprint on 4th Plateau (Y = 1.60 .. 8.80): x in [+21.41 .. +33.79], z in [+2.45 .. +33.56]
  // Ref: ext_clubhouse.jpg, ext_central_steps.jpg, ext_overview_2015.jpg
  const Y_JPC0=Y_GARDEN,JPC_H1=3.60,JPC_H2=3.60,Y_JPC_TOP=Y_JPC0+JPC_H1+JPC_H2; // 8.80 m
  // Main 2-storey white modernist block
  box(body,plaster,26.25,Y_JPC0+3.60,15.0,9.50,7.20,25.0);
  // SE (+Z) slightly recessed wing reaching toward terracotta portal (z = 27.3 .. 33.5)
  box(body,plaster,24.00,Y_JPC0+3.60,30.4,4.20,7.20,6.2);
  // Roof flat concrete slab + perimeter white parapet with thin teal edge trim (ref ext_roof_2009.jpg!)
  box(roof,roofConc,26.25,Y_JPC_TOP+.05,15.0,9.10,.12,24.6);
  for(const sx of [-1,1]){
    box(roof,plaster,26.25+sx*4.60,Y_JPC_TOP+.28,15.0,.32,.56,25.1);
    box(roof,teal,26.25+sx*4.60,Y_JPC_TOP+.58,15.0,.38,.09,25.2);
  }
  for(const sz of [-1,1]){
    box(roof,plaster,26.25,Y_JPC_TOP+.28,15.0+sz*12.40,9.50,.56,.32);
    box(roof,teal,26.25,Y_JPC_TOP+.58,15.0+sz*12.40,9.58,.09,.38);
  }
  box(roof,roofConc,24.00,Y_JPC_TOP+.05,30.4,3.80,.12,5.8);
  // Iconic cantilevered 1/F balcony terrace & flat roof canopy facing NE Hollywood Rd (ref ext_clubhouse.jpg!)
  // Projecting bay at x = +31.0 .. +33.8, z = +9.4 .. +20.4
  box(body,plaster,32.35,Y_JPC0+JPC_H1-.16,14.9,2.85,.34,11.0);
  box(body,teal,33.76,Y_JPC0+JPC_H1-.14,14.9,.14,.38,11.08);       // Signature bold teal balcony fascia!
  box(body,plaster,32.45,Y_JPC_TOP-.18,14.9,3.05,.32,11.2);
  box(body,teal,33.96,Y_JPC_TOP-.16,14.9,.14,.36,11.28);            // Signature bold teal roof-canopy fascia!
  box(body,clearRail,33.68,Y_JPC0+JPC_H1+.56,14.9,.05,1.12,10.8);   // Frameless glass terrace balustrade
  // Warm illuminated dining terrace glazed shopfronts on G/F & 1/F under cantilever
  box(body,studioGlow,31.02,Y_JPC0+1.75,14.9,.08,2.70,9.6);
  box(body,studioGlass,31.08,Y_JPC0+1.75,14.9,.06,2.80,9.8);
  box(body,studioGlow,31.02,Y_JPC0+JPC_H1+1.75,14.9,.08,2.60,9.6);
  box(body,studioGlass,31.08,Y_JPC0+JPC_H1+1.75,14.9,.06,2.70,9.8);
  // Deep-teal multi-panel louvered shutters on NW (-Z, facing grand stairs!) & NE (+X) faces (ext_clubhouse.jpg & ext_central_steps.jpg)
  for(const wy of [Y_JPC0+1.75,Y_JPC0+JPC_H1+1.75]){
    // NW gable wall facing Hollywood Garden & Grand Stairs
    box(body,teal,26.6,wy,2.44,3.45,2.05,.16);
    // NE facade shutters flanking the cantilevered terrace
    for(const sz of [5.8,23.8]){
      box(body,teal,31.04,wy,sz,.16,2.05,3.20);
    }
  }

  // =========================================================================
  // 7. TERRACOTTA CORNER PORTAL, GRAND GRANITE STAIRS, LIFT TOWER & COURTYARD KIOSK
  // =========================================================================
  // A. Terracotta-pinkish architectural corner portal at lower Aberdeen St / Hollywood Garden (ext_overview_2015.jpg)
  const pY0=aberdeenY(35.0);
  box(base,terracotta,32.6,pY0+2.50,34.4,1.35,5.00,4.20);
  box(base,terracotta,37.8,pY0+2.50,34.4,1.35,5.00,4.20);
  box(base,terracotta,35.2,pY0+4.65,34.4,6.60,.95,4.25);

  // B. Grand Stepped Granite Staircase along inner retaining wall (way/295407412, z = -13.7 .. -1.7, Y = 1.60 -> 5.60)
  const N_GSTEPS=22;
  for(let i=0;i<N_GSTEPS;i++){
    const t=(i+.5)/N_GSTEPS;
    const sz=-13.7+12.0*t;
    const sy=Y_GARDEN+(Y_COURT-Y_GARDEN)*t;
    box(base,granite,22.15,(Y_GARDEN+sy)/2,sz,3.20,sy-Y_GARDEN,.58);
  }
  // Dressed granite cheek wall & teal tubular handrails along grand staircase (ref ext_central_steps.jpg)
  beam(base,granite,[23.75,Y_GARDEN+.45,-13.7],[23.75,Y_COURT+.45,-1.7],.32,.85);
  beam(base,teal,[23.75,Y_GARDEN+1.18,-13.7],[23.75,Y_COURT+1.18,-1.7],.065,.065);
  beam(base,teal,[23.75,Y_GARDEN+.84,-13.7],[23.75,Y_COURT+.84,-1.7],.045,.045);
  // Top landing slab linking grand stairs to Hollywood Block & JPC upper walk
  box(base,granite,22.15,Y_COURT-.18,0.1,3.30,.36,3.8);

  // C. Standalone Glazed Lift Tower (way/295407333, x = +21.1 .. +24.5, z = -24.6 .. -21.3) + Footbridge (way/295407429)
  // True open steel mullion frame enclosing exposed transparent qubeGlass panels + visible lift core inside!
  const ltX=22.80,ltZ=-22.90,ltH=12.80,ltW=3.35,ltD=3.30;
  // Inner lift guide shaft & cab core (visible through clear glass shaft!)
  box(body,concreteDark,ltX,Y_GARDEN+ltH/2,ltZ,1.55,ltH-.8,1.45);
  box(body,warmLamp,ltX,Y_GARDEN+6.20,ltZ,1.62,1.60,1.52);
  // Exposed reflective glazed shaft walls on all 4 sides
  box(body,qubeGlass,ltX,Y_GARDEN+ltH/2,ltZ+ltD/2-.04,ltW-.18,ltH-.30,.07);
  box(body,qubeGlass,ltX,Y_GARDEN+ltH/2,ltZ-ltD/2+.04,ltW-.18,ltH-.30,.07);
  box(body,qubeGlass,ltX+ltW/2-.04,Y_GARDEN+ltH/2,ltZ,.07,ltH-.30,ltD-.18);
  box(body,qubeGlass,ltX-ltW/2+.04,Y_GARDEN+ltH/2,ltZ,.07,ltH-.30,ltD-.18);
  // 4 slender steel corner posts + horizontal transom rings every 3.2 m
  for(const sx of [-1,1]) for(const sz of [-1,1]){
    box(body,steel,ltX+sx*(ltW/2-.07),Y_GARDEN+ltH/2,ltZ+sz*(ltD/2-.07),.14,ltH,.14);
  }
  for(let ly=0.2;ly<=ltH;ly+=3.15){
    box(body,steel,ltX,Y_GARDEN+ly,ltZ+ltD/2-.05,ltW,.12,.12);
    box(body,steel,ltX,Y_GARDEN+ly,ltZ-ltD/2+.05,ltW,.12,.12);
    box(body,steel,ltX+ltW/2-.05,Y_GARDEN+ly,ltZ,.12,.12,ltD);
    box(body,steel,ltX-ltW/2+.05,Y_GARDEN+ly,ltZ,.12,.12,ltD);
  }
  box(body,plaster,ltX,Y_GARDEN+ltH+.20,ltZ,ltW+.18,.40,ltD+.18);
  // Elevated glazed pedestrian bridge linking Lift Tower to Hollywood Block 1/F & 2/F
  for(const by of [Y_COURT+3.80,Y_COURT+7.00]){
    box(body,plaster,18.65,by-.18,-22.70,5.20,.36,2.20);
    box(body,clearRail,18.65,by+.62,-21.62,5.00,1.20,.06);
    box(body,clearRail,18.65,by+.62,-23.78,5.00,1.20,.06);
  }

  // D. Underground Interpretation Area (地下展示廊 Glimpse PMQ) Glazed Pavilion & Floor Skylights (ext_void_2022_01.jpg)
  // True open steel-frame glass pavilion on Staunton side of Courtyard (x = -13.60, z = +4.60, Y = 5.60)
  const kX=-13.60,kZ=4.60,kW=3.80,kH=2.76,kD=2.75;
  // Illuminated recessed stairwell opening & granite footing wall visible inside glass pavilion
  box(body,darkRecess,kX,Y_COURT+.06,kZ,kW-.55,.10,kD-.55);
  box(body,granite,kX-.55,Y_COURT+.55,kZ,1.45,.90,1.50);
  box(body,warmLamp,kX+.65,Y_COURT+2.42,kZ,1.60,.08,.90);
  // Exposed clear/reflective glass walls on all 4 sides
  box(body,qubeGlass,kX,Y_COURT+kH/2,kZ+kD/2-.04,kW-.18,kH-.22,.06);
  box(body,qubeGlass,kX,Y_COURT+kH/2,kZ-kD/2+.04,kW-.18,kH-.22,.06);
  box(body,qubeGlass,kX+kW/2-.04,Y_COURT+kH/2,kZ,.06,kH-.22,kD-.18);
  box(body,qubeGlass,kX-kW/2+.04,Y_COURT+kH/2,kZ,.06,kH-.22,kD-.18);
  // Slender 4 corner posts + top/bottom/mid steel mullions (ZERO solid opaque enclosing box!)
  for(const sx of [-1,1]) for(const sz of [-1,1]){
    box(body,steel,kX+sx*(kW/2-.06),Y_COURT+kH/2,kZ+sz*(kD/2-.06),.11,kH,.11);
  }
  for(const ky of [0.08,kH-.06]){
    box(body,steel,kX,Y_COURT+ky,kZ+kD/2-.05,kW,.10,.10);
    box(body,steel,kX,Y_COURT+ky,kZ-kD/2+.05,kW,.10,.10);
    box(body,steel,kX+kW/2-.05,Y_COURT+ky,kZ,.10,.10,kD);
    box(body,steel,kX-kW/2+.05,Y_COURT+ky,kZ,.10,.10,kD);
  }
  box(body,steel,kX,Y_COURT+kH/2,kZ+kD/2-.05,.07,kH,.09);
  box(body,steel,kX,Y_COURT+kH/2,kZ-kD/2+.05,.07,kH,.09);
  box(body,plaster,kX,Y_COURT+kH+.09,kZ,kW+.16,.18,kD+.16);
  // Flush walk-on floor skylights over illuminated 1889 Central School granite foundations (ext_2022_3.jpg)
  for(let k=0;k<5;k++){
    const sx=-10.8+k*2.15;
    box(base,darkRecess,sx,Y_COURT-.06,1.2,1.65,.14,2.80);
    box(base,granite,sx,Y_COURT-.04,1.2,1.20,.08,2.20); // Visible illuminated foundation stones below glass!
    box(base,qubeGlass,sx,Y_COURT+.03,1.2,1.72,.04,2.86);
    box(base,steel,sx,Y_COURT+.05,1.2,1.76,.03,.08);
  }

  // E. Main 35 Aberdeen Street Courtyard Entrance Gateway (z = +36.8, x = -18.0 .. +0.6)
  // Flanking stepped white-and-teal boundary walls cascading down Aberdeen Street (ref ext_aberdeen_2017.jpg)
  for(let s=0;s<6;s++){
    const sx=-37.5+s*3.2,sy=aberdeenY(sx);
    box(base,plaster,sx,sy+.78,36.8,3.15,1.56,.40);
    box(base,teal,sx,sy+1.58,36.8,3.22,.10,.46);
  }
  for(let s=0;s<5;s++){
    const sx=4.0+s*5.2,sy=aberdeenY(sx);
    box(base,plaster,sx,sy+.78,36.6,5.10,1.56,.40);
    box(base,teal,sx,sy+1.58,36.6,5.16,.10,.46);
  }
  // Open brushed-aluminum entrance gate frames at 35 Aberdeen Street (open slat frame; left leaf widened for adjacent plaque + PMQ!)
  for(const [gx,gw] of [[-14.90,4.60],[-2.20,3.80]]){
    box(base,steel,gx,Y_COURT+2.64,36.8,gw,.14,.14);
    box(base,steel,gx,Y_COURT+.12,36.8,gw,.12,.14);
    box(base,steel,gx-gw/2+.06,Y_COURT+1.38,36.8,.12,2.60,.14);
    box(base,steel,gx+gw/2-.06,Y_COURT+1.38,36.8,.12,2.60,.14);
  }
  // Distant placeholders for 1889 granite pillars (close mode mounts true Blender pmqGranitePillar!)
  if(far){
    for(const [px,py,pz] of [[-39.25,Y_STAUNTON,-15.1],[-39.25,Y_STAUNTON,-10.1],[38.2,Y_GARDEN+.2,36.0]]){
      box(base,granite,px,py+1.15,pz,.88,2.30,.88);
    }
  }

  // =========================================================================
  // 8. BOUNDING STREETS & ICONIC HERITAGE TREES (SCENERY GROUP: pmq_ground)
  // =========================================================================
  // 1) Sloped 鴨巴甸街 Aberdeen Street (+Z front, z = +37.0 .. +44.2, descending smoothly from -X to +X)
  const N_AB=12;
  for(let i=0;i<N_AB;i++){
    const x0=-45.5+95.5*i/N_AB,x1=-45.5+95.5*(i+1)/N_AB;
    const y0=aberdeenY(x0),y1=aberdeenY(x1);
    // Sidewalk & asphalt roadway deck
    face(ground,paving,[x0,y0+.06,36.6],[x1,y1+.06,36.6],[x1,y1+.06,38.4],[x0,y0+.06,38.4]);
    face(ground,asphalt,[x0,y0,38.4],[x1,y1,38.4],[x1,y1,44.4],[x0,y0,44.4]);
    // Solid retaining skirt down to Y = 0 along outer edge so ZERO floating undersides!
    face(ground,siteSkirt,[x0,0,44.4],[x1,0,44.4],[x1,y1,44.4],[x0,y0,44.4]);
    face(ground,siteSkirt,[x0,0,36.6],[x0,y0+.06,36.6],[x1,y1+.06,36.6],[x1,0,36.6]);
  }
  // 2) 士丹頓街 Staunton Street (-X left, x = -46.2 .. -39.2, Y = 7.80, skirted to Y = 0)
  slab(ground,siteSkirt,[[-46.2,-42.5],[-39.2,-42.5],[-39.2,44.4],[-46.2,44.4]],0.0,Y_STAUNTON);
  slab(ground,paving,[[-41.2,-42.2],[-39.2,-42.2],[-39.2,38.2],[-41.2,38.2]],Y_STAUNTON-.04,.08);
  slab(ground,asphalt,[[-46.2,-42.5],[-41.2,-42.5],[-41.2,44.4],[-46.2,44.4]],Y_STAUNTON-.05,.06);

  // 3) 荷李活道 Hollywood Road (+X right, curving smoothly at Y = 0.0 datum)
  slab(ground,paving,[[27.0,-39.0],[32.6,-30.3],[34.8,-19.1],[40.0,-7.5],[43.2,10.3],[43.8,36.5],[46.2,36.5],[45.6,10.0],[42.4,-8.2],[37.2,-20.0],[35.0,-31.2],[29.4,-40.2]],-.04,.10);
  slab(ground,asphalt,[[29.4,-40.2],[35.0,-31.2],[37.2,-20.0],[42.4,-8.2],[45.6,10.0],[46.2,44.4],[52.2,44.4],[51.6,9.5],[48.2,-9.5],[43.0,-21.8],[40.5,-33.2],[34.8,-42.5]],-.06,.06);

  // 4) 城皇街 Shing Wong Street (-Z back, stepped granite staircase climbing from Hollywood Rd to Staunton St!)
  const N_SW=28;
  for(let i=0;i<N_SW;i++){
    const t=(i+.5)/N_SW;
    const sx=27.5-70.5*t; // Climbs from x = +27.5 (Y=0) up to x = -43.0 (Y=7.80)
    const sy=Math.max(.18,Y_STAUNTON*t);
    box(ground,granite,sx,sy/2,-42.8,2.62,sy,5.20);
  }

  // 5) Iconic Mature Heritage Trees (grounded solidly in granite planters — ZERO floating trunks!)
  // Famous gnarled Courtyard Banyan Tree in salvaged-granite planter near Aberdeen St entrance (02.jpg, ext_plateau.jpg!)
  box(base,granite,-12.8,Y_COURT+.34,31.4,4.20,.68,4.00);
  box(base,lawn,-12.8,Y_COURT+.70,31.4,3.70,.08,3.50);
  tree(ground,-12.8,Y_COURT+.68,31.4,12.2);

  // Hollywood Road granite retaining wall banyan trees (ref ext_overview_2015.jpg & ext_hollywood_rd.jpg!)
  for(const [tx,tz,th] of [[38.4,28.5,11.0],[39.8,14.5,10.2],[36.2,-8.0,10.4],[31.8,-25.5,9.6],[29.0,-33.5,9.0]]){
    box(base,granite,tx,Y_GARDEN+.25,tz,2.40,.50,2.40);
    tree(ground,tx,Y_GARDEN+.45,tz,th);
  }
  // Shing Wong Street granite stone-wall banyan trees (ref 39.jpg!)
  for(const [tx,tz,th] of [[-12.0,-38.8,9.8],[-27.5,-38.8,9.2]]){
    box(base,granite,tx,Y_P3+.25,tz,2.20,.50,2.20);
    tree(ground,tx,Y_P3+.45,tz,th);
  }

  // =========================================================================
  // 9. ATTACH CLOSE-DETAIL MODULE (ONLY in mapExterior & viewer — ZERO in "map"!)
  // =========================================================================
  const fine=far?null:window.pmqDetails(kit,{
    Y_HOLLYWOOD,Y_GARDEN,Y_P3,Y_COURT,Y_STAUNTON,Y_QUBE_BOT,Y_QUBE_FL,Y_QUBE_TOP,Y_CANOPY,
    qXMid,qSpan,qZ0,qZ1,canopyZs,aberdeenY,
    plaster,plasterShade,teal,tealBright,concrete,concreteDark,granite,graniteWall,
    paving,courtyardWarm,terracotta,slatePav,steel,darkMetal,timber,lawn,bambooMat,
    studioGlow,warmLamp,darkRecess,qubeGlass,canopyGlass,clearRail,studioGlass
  });

  // =========================================================================
  // 10. VIEWER CAMERA ANGLES & DAY/NIGHT LIGHTING SWITCHING
  // =========================================================================
  const views={
    orbit:{theta:.58,phi:1.04,target:[2.0,13.0,-1.0],span:78,frameWidth:126,mobile:{span:84,frameWidth:124}},
    courtyard:{theta:.04,phi:1.44,target:[-8.7,13.2,-8.0],distance:34,fieldOfView:52,mobile:{distance:42,fieldOfView:58}},
    hollywood:{theta:1.38,phi:1.30,target:[23.0,11.0,-2.0],distance:62,fieldOfView:46,mobile:{distance:74,fieldOfView:50}},
    staunton:{theta:-1.44,phi:1.36,target:[-32.5,15.0,-3.0],distance:48,fieldOfView:48,mobile:{distance:60,fieldOfView:52}},
    qube:{theta:.06,phi:1.28,target:[-8.7,16.8,-9.5],distance:23,fieldOfView:54,mobile:{distance:28,fieldOfView:60}},
    aberdeen:{theta:.14,phi:1.45,target:[-8.2,12.5,24.0],distance:36,fieldOfView:48,mobile:{distance:46,fieldOfView:54}},
    roofs:{theta:.42,phi:.56,target:[1.0,13.0,-1.5],span:98,frameWidth:132,mobile:{span:104,frameWidth:132}},
    night:{theta:.06,phi:1.40,target:[-8.7,13.8,-6.5],distance:40,fieldOfView:52,lightScale:[0.34,0.34,0.48],exposure:1.08,mobile:{distance:48,fieldOfView:56}}
  };

  const root=done(views);
  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    studioGlow.emissiveIntensity=isNight?2.60:.45;
    studioGlass.emissiveIntensity=isNight?1.15:.12;
    qubeBackGlow.emissiveIntensity=isNight?1.35:.18;
    warmLamp.emissiveIntensity=isNight?3.20:1.05;
    if(hk.strength) hk.strength.value=isNight?.14:1.0;
    if(fine&&fine.setNight) fine.setNight(isNight);
  };
  return root;
};
