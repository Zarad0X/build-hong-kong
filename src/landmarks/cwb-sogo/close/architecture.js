// Tower architecture, flush twin-tower unified skyline, slim silver-blue mirror curtain-wall ribbons,
// shallow 3D folded origami diamonds + lowered 3-row 45° checkerboard belt, narrow 1-bay West MEP annex,
// shallow New Wing north setback + 2-storey north crown louver belt & square rooftop cooling cells (Round 2).
window.cwbSogoArchitecture=(S)=>{
  const {kit,Y,EW_POLY,EW_ANNEX_POLY,WW_POLY,WW_NORTH_POLY,COOLING_POS,m,box}=S;
  const {T,emit,slab,edge,tube,beam,body,roof}=kit;

  // =========================================================================
  // 1. FLUSH TWIN-TOWER MIRROR CURTAIN-WALL CORES & SLEEK HORIZONTAL RIBBONS
  //    Findings #1 & #2: Flush south Hennessy Rd facade + unified 87.5 m skyline (17.jpg, 19.jpg);
  //    Slim white vertical curtain-wall mullions on Old Wing (glass covers ~78% width in sleek horizontal bands, 04.jpg!)
  // =========================================================================
  slab(body,m.towerGlass,EW_POLY,41.0,Y.ewWinTop-41.0);
  slab(body,m.towerGlass,WW_POLY,41.0,Y.wwWinTop-41.0);
  slab(body,m.towerGlass,EW_ANNEX_POLY,21.0,47.0-21.0);
  slab(body,m.towerGlass,WW_NORTH_POLY,14.0,38.0-14.0);

  // Subtle warm-grey backing behind the shallow 3D folded origami diamond band
  slab(body,m.alumDark,EW_POLY,10.6,41.0-10.6);
  slab(body,m.alumDark,WW_POLY,10.6,41.0-10.6);
  slab(body,m.alumDark,EW_ANNEX_POLY,10.8,21.0-10.8);
  slab(body,m.alumWhite,WW_NORTH_POLY,10.8,14.0-10.8);
  // Flush backing bridging the 4.0 m central zone behind the south diamond band & giant LED screen
  box(body,m.alumDark,4.4,30.4,2.4,-0.8,25.8,16.45);

  // Recessed lower north wall glazing on East Wing between Annex & central expansion seam (y = 11.7..41.0 m)
  box(body,m.towerGlass,15.6,29.5,0.4,8.9,26.35,-4.45);

  // Sleek curtain-wall ribbon cladding generator:
  // East Wing (Old Wing): shallow 0.18 m reveal + SLIM white vertical mullions (0.20 m wide @ 2.15 m bay -> ~78% glass!)
  // West Wing (New Wing): continuous crisp white horizontal spandrels + slim dark vertical ribbon mullions (15.jpg!)
  function cladRibbon(p0,p1,y0,nF,fH,sH,mullW,mullStep,isWhiteMull){
    const e=edge(p0,p1);
    const totalH=nF*fH;
    const revD=isWhiteMull?0.18:0.22;
    for(let f=0;f<=nF;f++){
      const sy=y0+f*fH;
      e.panel(body,m.alumWhite,0,sy,revD*0.5,e.w+revD,sH,revD);
      if(f<nF) e.panel(body,m.alumDark,0,sy+sH*0.5+0.028,revD*0.32,e.w+0.04,0.055,revD*0.64);
      if(f>0)  e.panel(body,m.alumDark,0,sy-sH*0.5-0.028,revD*0.32,e.w+0.04,0.055,revD*0.64);
    }
    const nB=Math.max(1,Math.round(e.w/mullStep)),st=e.w/nB;
    if(isWhiteMull){
      // Slim crisp white curtain-wall vertical mullions (Finding #2: NEVER chunky thick piers! 04.jpg, 13.jpg, 17.jpg)
      for(let i=0;i<=nB;i++){
        const u=-e.w*0.5+i*st;
        const w=(i===0||i===nB)?0.36:mullW;
        e.panel(body,m.alumWhite,u,y0+totalH*0.5,revD*0.46,w,totalH+sH,revD*0.92);
        if(i<nB) e.panel(body,m.alumDark,u+st*0.5,y0+totalH*0.5,0.045,0.05,totalH,0.09);
      }
    }else{
      // West Wing continuous ribbon windows with slim dark mullions + crisp white corner pilasters (15.jpg!)
      e.panel(body,m.alumWhite,-e.w*0.5,y0+totalH*0.5,revD*0.5,0.42,totalH+sH,revD);
      e.panel(body,m.alumWhite, e.w*0.5,y0+totalH*0.5,revD*0.5,0.42,totalH+sH,revD);
      for(let i=1;i<nB;i++){
        e.panel(body,m.alumDark,-e.w*0.5+i*st,y0+totalH*0.5,0.055,0.08,totalH,0.11);
      }
    }
  }

  // East Wing (Old Wing): 14 upper storeys (y = 41.0..83.84 m, fH = 3.06 m, slim 0.20 m white mullions!)
  // Skip edge 5 (west inner face [1.2,-4.5]->[1.2,17.64]) which joins flush to central glazed strip!
  for(let i=0;i<EW_POLY.length-1;i++){
    cladRibbon(EW_POLY[i],EW_POLY[i+1],41.0,14,3.06,1.02,0.20,2.15,true);
  }
  // East Wing lower North recessed back wall between Annex & central expansion seam (y = 11.7..41.0 m)
  cladRibbon([16.5,-4.5],[1.2,-4.5],11.75,9,3.25,1.02,0.20,2.15,true);

  // East Wing 12-storey projecting North Annex (y = 21.0..47.0 m, 8 storeys, slim white mullions, 13.jpg!)
  for(let i=1;i<EW_ANNEX_POLY.length;i++){
    cladRibbon(EW_ANNEX_POLY[i],EW_ANNEX_POLY[(i+1)%EW_ANNEX_POLY.length],21.0,8,3.25,1.02,0.20,2.15,true);
  }

  // West Wing (New Wing): 14 storeys on South (+Z), North (-Z, lower 12 storeys below 2-storey MEP louver belt!),
  // and full West (-X) face! Skip east inner face [-2.8,17.62]->[-2.8,-8.5] joining flush central glass strip!
  cladRibbon(WW_POLY[0],WW_POLY[1],41.0,14,3.06,1.08,0,1.45,false); // South Hennessy Rd
  cladRibbon(WW_POLY[3],WW_POLY[0],41.0,14,3.06,1.08,0,1.45,false); // West (-X) face (15.jpg!)
  // North (-Z) face of West Wing: 12 office storeys (y = 41.0..77.72 m) topped by prominent 2-storey grey vertical louver belt! (19.jpg!)
  cladRibbon(WW_POLY[2],WW_POLY[3],41.0,12,3.06,1.08,0,1.45,false);

  // West Wing shallow 9-storey North Setback (y = 14.0..38.0 m, 8 ribbon storeys across full New Wing width, 19.jpg!)
  for(let i=1;i<WW_NORTH_POLY.length;i++){
    cladRibbon(WW_NORTH_POLY[i],WW_NORTH_POLY[(i+1)%WW_NORTH_POLY.length],14.0,8,3.00,1.10,0,1.50,false);
  }

  // =========================================================================
  // 2. UNIFIED LEVEL 87.5 m HOLLOW CROWN PARAPETS & NEW WING 2-STOREY NORTH MEP LOUVER BELT (17.jpg, 19.jpg!)
  // =========================================================================
  // East Wing crown parapet (y = 83.84..87.50 m)
  for(let i=0;i<EW_POLY.length;i++){
    const e=edge(EW_POLY[i],EW_POLY[(i+1)%EW_POLY.length]);
    e.panel(body,m.alumWhite,0,85.67,-0.28,e.w+0.36,3.66,0.88);
    e.panel(body,m.alumDark,0,87.56,-0.26,e.w+0.44,0.12,0.96);
  }
  // East Wing North Annex parapet (y = 47.0..49.0 m) + deck
  for(let i=0;i<EW_ANNEX_POLY.length;i++){
    const e=edge(EW_ANNEX_POLY[i],EW_ANNEX_POLY[(i+1)%EW_ANNEX_POLY.length]);
    e.panel(body,m.alumWhite,0,48.0,-0.20,e.w+0.34,2.0,0.68);
    e.panel(body,m.alumDark,0,49.05,-0.20,e.w+0.40,0.10,0.76);
  }
  slab(roof,m.roofDeck,EW_ANNEX_POLY.map(([x,z])=>[x*0.95+1.4,z*0.92-0.8]),47.3,0.22);
  box(roof,m.roofLight,5.4,1.6,4.2,29.5,48.3,-9.8);
  box(roof,m.louverDark,4.4,1.1,0.18,29.5,48.3,-11.92);

  // West Wing unified level crown parapet (y = 83.84..87.50 m!) + prominent 2-storey North grey vertical MEP louver belt (19.jpg!)
  for(let i=0;i<WW_POLY.length;i++){
    const e=edge(WW_POLY[i],WW_POLY[(i+1)%WW_POLY.length]);
    if(i===2){
      // North (-Z) face of New Wing: prominent 2-storey tall grey vertical MEP louver belt (y = 77.8..85.2 m, 19.jpg!)
      e.panel(body,m.alumWhite,0,86.35,-0.26,e.w+0.36,2.30,0.88);
      e.panel(body,m.alumWhite,-e.w*0.5+0.8,81.5,-0.20,1.8,7.6,0.72);
      e.panel(body,m.alumWhite, e.w*0.5-0.8,81.5,-0.20,1.8,7.6,0.72);
      e.panel(body,m.louverVert,0,81.5,-0.12,e.w-3.2,7.1,0.42);
      // Horizontal aluminum mid-divider + vertical pilasters articulating the 2-storey louver band (19.jpg)
      e.panel(body,m.alumWhite,0,81.5,0.04,e.w-2.8,0.42,0.36);
      for(let u=-e.w*0.30;u<=e.w*0.31;u+=e.w*0.20) e.panel(body,m.alumWhite,u,81.5,0.02,0.38,7.3,0.34);
    }else if(i===3){
      // West (-X) crown parapet with recessed vertical mechanical louvers (15.jpg)
      e.panel(body,m.alumWhite,0,84.35,-0.26,e.w+0.36,1.02,0.88);
      e.panel(body,m.alumWhite,0,87.05,-0.26,e.w+0.36,0.90,0.88);
      e.panel(body,m.alumWhite,-e.w*0.5+0.9,85.70,-0.26,2.0,2.2,0.88);
      e.panel(body,m.alumWhite, e.w*0.5-0.9,85.70,-0.26,2.0,2.2,0.88);
      e.panel(body,m.louverVert,0,85.70,-0.28,e.w-3.6,1.85,0.42);
    }else{
      e.panel(body,m.alumWhite,0,85.67,-0.26,e.w+0.36,3.66,0.88);
    }
    e.panel(body,m.alumDark,0,87.56,-0.26,e.w+0.44,0.12,0.96);
  }
  // West Wing shallow North Setback roof parapet (y = 38.0..39.5 m) & terrace deck (19.jpg)
  for(let i=0;i<WW_NORTH_POLY.length;i++){
    const e=edge(WW_NORTH_POLY[i],WW_NORTH_POLY[(i+1)%WW_NORTH_POLY.length]);
    e.panel(body,m.alumWhite,0,38.75,-0.18,e.w+0.30,1.50,0.58);
    e.panel(body,m.alumDark,0,39.55,-0.18,e.w+0.36,0.09,0.66);
  }
  box(roof,m.roofDeck,32.8,0.22,3.0,-19.6,38.2,-10.1);

  // =========================================================================
  // 3. FLUSH CENTRAL GLAZED VERTICAL STRIP (SOUTH) & NARROW 1.4 m NORTH EXPANSION SEAM (17.jpg, 15.jpg, 19.jpg!)
  //    ZERO 6 m deep canyon! South glass sits FLUSH with both towers at z = 17.58 m!
  // =========================================================================
  box(body,m.seamGlass,4.2,76.7,22.2,-0.8,49.15,6.48);
  // Flush south horizontal spandrel transoms & vertical curtain-wall mullions connecting both wings seamlessly!
  for(let fy=41.0;fy<=84.0;fy+=3.06){
    box(body,m.alumDark,4.15,0.12,0.14,-0.8,fy,17.64);
  }
  for(const mx of [-2.15,-0.80,0.55]){
    box(body,m.alumDark,0.09,43.0,0.14,mx,62.5,17.64);
  }
  // Continuous unified crown parapet bridging FLUSH across the central glazed strip on South (level 87.5 m skyline!)
  box(body,m.alumWhite,4.4,3.66,0.92,-0.8,85.67,17.26);
  box(body,m.alumDark,4.5,0.12,1.00,-0.8,87.56,17.26);
  // Narrow ~1.4 m clean expansion seam on North (-Z) side (19.jpg & 13.jpg!)
  for(let fy=14.0;fy<=86.0;fy+=3.06){
    box(body,m.alumDark,4.15,0.12,0.14,-0.8,fy,-4.65);
  }
  for(const mx of [-1.50,-0.10]){
    box(body,m.alumDark,0.09,75.5,0.14,mx,49.2,-4.65);
  }
  box(body,m.alumWhite,4.4,0.55,22.4,-0.8,87.35,6.45);

  // =========================================================================
  // 4. BLENDER BESPOKE #1: SHALLOW CLEAN WARM-WHITE 3D FOLDED ORIGAMI DIAMONDS + LOWERED 3-ROW CHECKERBOARD BELT!
  //    Verified from 04.jpg, 09.jpg, 15.jpg, 17.jpg:
  //    Uniform 1.98 m vertical pitch (15 rows = 11.30..41.00 m).
  //    Checkerboard band at y = 28.55..34.10 m aligns cleanly with giant LED top (y = 29.80 m),
  //    leaving 3.5 full pure warm-white diamond rows above it (y = 34.10..41.00 m) and ~6-7 pure white rows below!
  // =========================================================================
  const geoDiamond=window.sogoDiamondTile(T);
  function tileDiamonds(p0,p1,yBot,nRows,{tileW=2.10,tileH=1.98,insetU=0.06,offsetT=0.08}={}){
    const e=edge(p0,p1);
    const usable=Math.max(0.5,e.w-insetU*2);
    const cols=Math.max(1,Math.round(usable/tileW));
    const sx=usable/(cols*3.40);
    const sy=tileH/3.40;
    const step=usable/cols;
    for(let r=0;r<nRows;r++){
      const cy=yBot+(r+0.5)*tileH;
      for(let c=0;c<cols;c++){
        const u=-usable*0.5+(c+0.5)*step;
        const [px,py,pz]=e.pt(u,cy,offsetT);
        emit(body,m.diamondMat,geoDiamond,px,py,pz,sx,sy,1.0,e.r);
      }
    }
  }
  const DH=1.98;
  // South Hennessy Rd: 6 rows above lowered LED top (y = 29.12..41.00 m -> bottom ~2.5 rows checkerboard + 3.5 pure white rows above!)
  tileDiamonds([-36.5,17.55],[39.8,17.65],29.12,6,{tileW:2.10,tileH:DH,insetU:0.08,offsetT:0.09});
  // SE 45° Chamfer: full 15 rows (y = 11.30..41.00 m)
  tileDiamonds([39.8,17.65],[44.5,12.95],11.30,15,{tileW:2.12,tileH:DH,insetU:0.04,offsetT:0.09});
  // East Point Rd Main Flank: full 15 rows (y = 11.30..41.00 m)
  tileDiamonds([44.5,12.95],[44.5,0.0],11.30,15,{tileW:2.12,tileH:DH,insetU:0.04,offsetT:0.09});
  // East Wing NE Chamfer: full 15 rows (y = 11.30..41.00 m)
  tileDiamonds([44.5,0.0],[40.0,-4.5],11.30,15,{tileW:2.10,tileH:DH,insetU:0.04,offsetT:0.09});
  // Full West Wing (-X) Flank (15.jpg): full 15 rows (y = 11.30..41.00 m)
  tileDiamonds([-36.5,-8.5],[-36.5,17.55],11.30,15,{tileW:2.14,tileH:DH,insetU:0.06,offsetT:0.09});
  // East Wing North Annex lower 5 pure-white rows (y = 11.10..21.00 m, all 4 exposed faces, 13.jpg!)
  tileDiamonds([42.4,-4.4],[41.5,-13.0],11.10,5,{tileW:2.12,tileH:DH,insetU:0.04,offsetT:0.09});
  tileDiamonds([41.5,-13.0],[38.2,-15.8],11.10,5,{tileW:2.12,tileH:DH,insetU:0.04,offsetT:0.09});
  tileDiamonds([38.2,-15.8],[19.5,-15.8],11.10,5,{tileW:2.08,tileH:DH,insetU:0.06,offsetT:0.09});
  tileDiamonds([19.5,-15.8],[16.5,-12.8],11.10,5,{tileW:2.12,tileH:DH,insetU:0.04,offsetT:0.09});

  // =========================================================================
  // 5. UNIFIED ROOFTOPS, SQUARE COOLING CELL HOUSINGS, DENSE GREEN CHILLER PIPING & NARROW WEST MEP ANNEX (15.jpg, 19.jpg)
  // =========================================================================
  // East Wing (Old Wing) roof deck & penthouses (y = 84.5 m)
  slab(roof,m.roofDeck,EW_POLY.map(([x,z])=>[x*0.955+1.0,z*0.91+0.6]),Y.ewDeck,0.28);
  box(roof,m.roofLight,11.6,4.5,12.6,8.8,Y.ewDeck+2.25,8.2);
  box(roof,m.alumDark,11.9,0.16,12.9,8.8,Y.ewDeck+4.55,8.2);
  box(roof,m.louverDark,8.8,2.2,0.18,8.8,Y.ewDeck+2.4,14.55);
  box(roof,m.louverDark,8.8,2.2,0.18,8.8,Y.ewDeck+2.4,1.85);
  box(roof,m.louverDark,0.18,2.2,8.4,14.65,Y.ewDeck+2.4,8.2);
  box(roof,m.roofLight,6.2,3.5,13.0,37.4,Y.ewDeck+1.75,6.2);
  box(roof,m.alumDark,6.5,0.14,13.3,37.4,Y.ewDeck+3.55,6.2);
  box(roof,m.louverDark,0.18,1.8,9.6,34.25,Y.ewDeck+1.9,6.2);
  for(const [sx,sz] of [[21.5,11.2],[26.8,11.2],[21.5,2.0],[26.8,2.0]]){
    box(roof,m.roofLight,3.8,0.85,4.5,sx,Y.ewDeck+0.42,sz);
    box(roof,m.towerGlass,3.4,0.12,4.1,sx,Y.ewDeck+0.88,sz);
    box(roof,m.alumDark,3.5,0.08,0.08,sx,Y.ewDeck+0.95,sz);
  }
  tube(roof,m.steelMat,24.2,Y.ewDeck+1.1,15.2,0.12,2.2,0.12,8);
  beam(roof,m.steelMat,[24.2,Y.ewDeck+2.1,15.2],[24.2,Y.ewDeck+2.5,16.8],0.09);

  // West Wing (New Wing) roof deck (y = 84.5 m, level with East Wing!)
  box(roof,m.roofDeck,31.2,0.28,24.2,-19.8,Y.wwDeck,4.5);
  box(roof,m.roofLight,8.8,4.0,14.8,-10.2,Y.wwDeck+2.0,3.5);
  box(roof,m.alumDark,9.1,0.14,15.1,-10.2,Y.wwDeck+4.05,3.5);
  box(roof,m.louverDark,0.18,2.1,11.6,-14.65,Y.wwDeck+2.1,3.5);
  box(roof,m.louverDark,6.2,2.0,0.18,-10.2,Y.wwDeck+2.1,10.95);

  // Dense emerald-green chilled-water header manifold array (Finding #18 — matches dense green rooftop piping in 19.jpg!)
  for(const px of [-22.6,-21.7,-20.8,-19.9,-19.0]){
    beam(roof,m.chillerGreen,[px,Y.wwDeck+1.55,-5.2],[px,Y.wwDeck+1.55,12.8],0.16);
    beam(roof,m.chillerGreen,[px,Y.wwDeck+2.15,-5.2],[px,Y.wwDeck+2.15,12.8],0.13);
  }
  for(const pz of [-3.8,1.2,6.2,11.2]){
    beam(roof,m.chillerGreen,[-25.4,Y.wwDeck+1.55,pz],[-18.2,Y.wwDeck+1.55,pz],0.14);
    beam(roof,m.chillerGreen,[-25.4,Y.wwDeck+2.15,pz],[-18.2,Y.wwDeck+2.15,pz],0.12);
    for(const sx of [-22.8,-18.8]) tube(roof,m.steelMat,sx,Y.wwDeck+1.10,pz,0.055,2.20,0.055,6);
    beam(roof,m.steelMat,[-22.9,Y.wwDeck+1.35,pz],[-18.7,Y.wwDeck+1.35,pz],0.06);
    beam(roof,m.steelMat,[-22.9,Y.wwDeck+1.95,pz],[-18.7,Y.wwDeck+1.95,pz],0.06);
  }

  // Square industrial louvered cooling tower cell enclosures around the 4 West Wing cooling stacks (19.jpg!)
  // PLUS all 6 Blender sogoCoolingTower stacks (4 West + 2 East) mounted cleanly inside/atop for hybrid parity!
  box(roof,m.roofLight,5.2,2.5,20.2,-27.2,Y.wwDeck+1.25,3.7);
  box(roof,m.louverDark,0.16,1.6,18.8,-24.55,Y.wwDeck+1.25,3.7);
  box(roof,m.louverDark,0.16,1.6,18.8,-29.85,Y.wwDeck+1.25,3.7);
  box(roof,m.chillerGreen,5.4,0.22,20.4,-27.2,Y.wwDeck+2.56,3.7);
  const geoCooler=window.sogoCoolingTower(T);
  for(const [cx,cy,cz] of COOLING_POS){
    emit(roof,m.frpGrey,geoCooler,cx,cy,cz,1,1,1,0);
  }

  // Lockhart Rd 2/F Podium Terrace (y = 10.8 m): waterproof deck, perimeter parapet & twin skylights (19.jpg!)
  box(roof,m.roofDeck,72.0,0.20,10.0,-6.0,Y.podNorth+0.02,-13.2);
  box(roof,m.mosaicBuff,73.5,1.10,0.52,-5.5,Y.podNorth+0.55,-18.0);
  box(roof,m.alumDark,73.7,0.12,0.62,-5.5,Y.podNorth+1.15,-18.0);
  for(const sx of [-24.0,7.5]){
    box(roof,m.roofLight,12.4,0.85,4.2,sx,Y.podNorth+0.45,-13.8);
    box(roof,m.towerGlass,11.6,0.45,3.4,sx,Y.podNorth+1.05,-13.8);
    for(let ux=-5.5;ux<=5.5;ux+=1.85) box(roof,m.alumDark,0.08,0.52,3.5,sx+ux,Y.podNorth+1.08,-13.8);
  }

  // Narrow 1-Bay West Low-Level MEP Annex (x = -41.8..-36.5, ~5.3 m wide hugging New Wing west wall, Finding #17 / 15.jpg!)
  box(roof,m.roofDeck,5.1,0.22,19.4,-39.15,Y.podSouth+0.02,7.6);
  box(roof,m.alumWhite,5.3,1.05,0.42,-39.15,Y.podSouth+0.52,17.36);
  box(roof,m.alumWhite,0.42,1.05,19.8,-41.58,Y.podSouth+0.52,7.6);
  box(roof,m.alumDark,0.52,0.12,20.0,-41.58,Y.podSouth+1.10,7.6);
  // Compact twin light-blue rooftop chiller units & galvanized ducts (exact match to 15.jpg!)
  box(roof,m.chillerBlue,3.4,2.8,6.2,-39.1,Y.podSouth+1.45,9.6);
  box(roof,m.chillerBlue,3.4,2.4,5.4,-39.1,Y.podSouth+1.25,2.4);
  box(roof,m.alumDark,3.6,0.12,6.4,-39.1,Y.podSouth+2.90,9.6);
  box(roof,m.louverDark,0.16,1.7,4.8,-40.85,Y.podSouth+1.55,9.6);
  box(roof,m.steelMat,2.2,0.75,0.85,-37.4,Y.podSouth+1.40,6.2);
  box(roof,m.steelMat,2.2,0.75,0.85,-37.4,Y.podSouth+1.40,12.2);
  // Rear NW narrow low podium roof (x = -42.1..-36.5, z = -18.2..-2.3)
  box(roof,m.roofDeck,5.4,0.22,15.4,-39.3,Y.podNorth+0.22,-10.2);
  box(roof,m.roofLight,3.4,1.9,5.4,-39.3,Y.podNorth+1.20,-10.0);
  box(roof,m.louverDark,0.16,1.2,4.2,-41.05,Y.podNorth+1.25,-10.0);
};
