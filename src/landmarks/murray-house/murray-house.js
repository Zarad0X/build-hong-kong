// 美利樓及赤柱卜公碼頭 · Murray House (1846 / rebuilt 2000) & Blake Pier at Stanley (1900 / 1909 canopy / 2007)
// Local metres with heading = -86.08° (OSM way/96843417, way/155231234, way/1232203248):
//   +Z faces  94° E (Stanley Bay waterfront, East 17-bay colonnade, grand staircase & boulder riprap)
//   -Z faces 274° W (Ma Hang Park hillside & 2/F cable-stayed footbridge)
//   +X faces   4° N (Stanley Plaza forecourt & NE granite steps / heritage sign)
//   -X faces 184° S (Headland & Blake Pier projecting SSE into Stanley Bay)
// Vertical datum: Y = 0.00 m is Stanley Bay sea waterline; promenade = 4.10 m; Murray House G/F podium = 4.80 m.
window.buildMurrayHouse=detail=>{
  const kit=window.makeLandmarkParts("murray-house",detail);
  const {T,far,hk,pi,glass,metal,mat,box,tube,beam,face,slab,edge,tree,emit,body,base,roof,ground,done}=kit;
  const staticMap=far||hk.atlas;

  // Dedicated scenery water group (shown in 3D viewer, hidden on MapLibre map so real sea shows seamlessly)
  const waterG=new T.Group();
  waterG.name="murray-house_water";
  kit.root.add(waterG);

  // Palette calibrated to 2015–2026 Stanley waterfront photos, compare overlays & LandsD Z20 orthophoto
  const graniteAshlar=mat(0xbfb7a6,.88,.02);
  const graniteCol=mat(0xbbb2a0,.84,.02);
  const graniteTrim=mat(0xcac2b1,.82,.02);
  const graniteDark=mat(0x948d80,.88,.03);
  const plasterWall=mat(0xebe7dd,.86,.01);
  const mahogany=mat(0x4a2319,.62,.05);
  const timberDark=mat(0x2d1d16,.66,.06);
  const ironDark=mat(0x212426,.48,.36);
  const tileRoof=mat(0x5f3c33,.84,.02);
  const tileHip=mat(0x383a3d,.82,.04);
  const ridgeBuff=mat(0xc4bdb0,.78,.02);
  const promPave=mat(0xc8c2b4,.90,.02);
  const promDark=mat(0x6c7175,.88,.03);
  const checkerFloor=mat(0xe6e2d8,.82,.03);
  const bpIron=mat(0x1f2825,.42,.42);          // 1909 charcoal-green-black cast iron
  const bpRoofMat=mat(0x32363a,.78,.08);       // dark charcoal ribbed Edwardian canopy tiles
  const bpCeiling=mat(0x9b7042,.80,.02);       // warm honey-ochre timber soffit boarding
  const bpDeck=mat(0xb8b5ab,.88,.02);          // light grey concrete/granite pier paving
  const bpFender=mat(0x3a3f42,.86,.06);        // vertical dark grey-charcoal marine fender piles
  const bpGranite=mat(0xc0b8aa,.88,.02);       // horizontally-coursed buff granite entrance walls
  const concreteDark=mat(0x6b6f70,.90,.02);
  const steelLight=metal(0xc2c8cc,.44);
  const winGlass=glass("windows",0x243440,.22,12,2.8);
  winGlass.transparent=true;winGlass.opacity=0.38;winGlass.depthWrite=false;
  const innerDark=mat(0x181c20,.94,.02);
  const hillGreen=mat(0x3a5a2d,.96,.01);
  const rockBedMat=mat(0x766c5e,.95,.02);
  const boulderMat=mat(0xab967b,.92,.02);
  const boulderMid=mat(0x8c7f6c,.93,.02);
  const boulderWarm=mat(0xbca586,.91,.02);
  const palmBark=mat(0x887f72,.92,.01);
  const palmLeaf=mat(0x3e682c,.86,.01,{side:T.DoubleSide});
  const palmLeafLit=mat(0x52803a,.86,.01,{side:T.DoubleSide});
  const seaMat=mat(0x286b74,.28,.12,{transparent:true,opacity:0.94});
  const warmGlow=mat(0xfbe2a2,.35,0,{emissive:0xf4c468,emissiveIntensity:0.55});
  const nightGlowMat=mat(0xfde19d,.34,0,{emissive:0xffc65c,emissiveIntensity:0.0});

  // Vertical elevations (metres above Stanley Bay sea waterline Y = 0.00)
  const Y={
    sea:0.00,
    pierDeck:3.25,      // Blake Pier wide pier head deck
    prom:4.10,          // Stanley Waterfront Promenade stone terrace
    podium:4.80,        // Murray House G/F raised granite podium (5 steps above promenade)
    gfLintel:7.65,      // G/F rectangular doorway lintels (2.85 m tall)
    f1Deck:8.75,        // 1/F Doric colonnade deck & central stair landing
    f1Soffit:12.55,     // 1/F Doric capital top (3.80 m column)
    f2Deck:13.55,       // 2/F Ionic colonnade deck & West Ma Hang Park footbridge level
    f2Soffit:17.30,     // 2/F Ionic capital top (3.75 m column)
    cornice:18.45,      // Monumental classical granite roof cornice
    parapet:19.20,      // Solid granite blocking-course parapet top
    ridge:23.45,        // Chinese pan-and-roll tiled hipped roof ridge
    bpColTop:7.07,      // Blake Pier cast-iron column capital top (3.82 m above pierDeck)
    bpEaves:7.72,       // Blake Pier concave canopy eaves lip
    bpRidge:11.30,      // Blake Pier Dutch-gable canopy roof ridge
    bpSpire:13.00       // Twin lightning finial spires at both ends of Blake Pier ridge
  };

  // Exact Murray House footprint (OSM way/96843417: 62.88 m along X × 21.00 m along Z)
  const mhX0=-31.44,mhX1=31.44,mhZ0=-10.50,mhZ1=10.50;
  const mhW=mhX1-mhX0,mhD=mhZ1-mhZ0;
  const projZ=0.62; // central 3-bay pavilion projects +0.62 m proud on East (+Z) & West (-Z)

  // Verified 17-bay (7 + 3 + 7) East & West column X positions (18 columns, 0..17)
  const eastCols=[];
  const cX0=-31.04,cXm0=-5.88,cXm1=5.88,cX1=31.04;
  for(let i=0;i<=7;i++) eastCols.push(cX0+(cXm0-cX0)*i/7);          // 0..7 (7 South bays, 3.594 m)
  eastCols.push(-1.96, 1.96);                                        // 8, 9 (3 Central bays, 3.92 m)
  for(let i=0;i<=7;i++) eastCols.push(cXm1+(cX1-cXm1)*i/7);          // 10..17 (7 North bays, 3.594 m)

  // Verified 6-bay short North (+X) & South (-X) column Z positions (7 columns, 0..6)
  const endCols=[];
  for(let j=0;j<=6;j++) endCols.push(-10.10+20.20*j/6);              // 3.367 m per bay

  // Exact Blake Pier transform from OSM way/155231234 & way/1232203248
  const bpOrigin=[-86.99, 55.91]; // center of Blake Pier cast-iron canopy pavilion
  const uL=[-0.8474, 0.5310];     // unit vector pointing SEAWARD along pier length (SSE 152°)
  const uW=[ 0.5310, 0.8474];     // unit vector pointing NE (left when walking seaward)
  const bpAngle=Math.atan2(-uL[1],uL[0]); // Three.js rotY aligning local +X -> uL, local +Z -> -uW
  const bpPt=(s,w,y=0)=>[bpOrigin[0]+s*uL[0]+w*uW[0], y, bpOrigin[1]+s*uL[1]+w*uW[1]];

  // Close-detail helper (ONLY loaded in mapExterior & viewer, ZERO distant leakage!)
  const fine=far?null:window.murrayHouseDetails(kit,{
    graniteAshlar,graniteCol,graniteTrim,graniteDark,plasterWall,mahogany,ironDark,
    tileRoof,tileHip,ridgeBuff,promPave,promDark,checkerFloor,
    bpIron,bpRoofMat,bpCeiling,bpDeck,bpGranite,seaMat,boulderMat,boulderMid,boulderWarm,
    warmGlow,nightGlowMat,waterG,Y,
    mhX0,mhX1,mhZ0,mhZ1,eastCols,bpOrigin,bpAngle,bpPt
  });

  // Helper wrappers switching cleanly between Blender sculpted assets (close/viewer) & lean proxies (far map)
  function placeDoric(parent,material,x,y,z,scaleR=1,h=3.80,rotY=0){
    if(fine) fine.addDoric(parent,material,x,y,z,scaleR,h,rotY);
    else{
      tube(parent,material,x,y+h/2,z,0.22*scaleR,h,0.185*scaleR,8);
      box(parent,material,x,y+h-0.06,z,0.62*scaleR,0.12,0.62*scaleR,rotY);
    }
  }
  function placeIonic(parent,material,x,y,z,scaleR=1,h=3.75,rotY=0){
    if(fine) fine.addIonic(parent,material,x,y,z,scaleR,h,rotY);
    else{
      tube(parent,material,x,y+h/2,z,0.195*scaleR,h,0.165*scaleR,8);
      box(parent,material,x,y+h-0.08,z,0.60*scaleR,0.16,0.60*scaleR,rotY);
    }
  }
  function placeRailing(parent,x,y,z,span,rotY=0,rotZ=0){
    if(fine){
      if(Math.abs(rotZ)<1e-4) fine.addRailingInst(parent,ironDark,x,y,z,span,rotY);
      else fine.addRailing(parent,ironDark,x,y,z,span,rotY,rotZ);
    }else{
      if(Math.abs(rotZ)<1e-4){
        box(parent,ironDark,x,y+1.04,z,span,0.08,0.10,rotY);
        box(parent,ironDark,x,y+0.52,z,span,0.88,0.05,rotY);
      }
    }
  }
  function placeChimney(parent,x,y,z,rotY=0){
    if(fine) fine.addChimney(parent,graniteTrim,x,y,z,rotY,1.0);
    else{
      box(parent,graniteTrim,x,y+1.10,z,1.65,2.20,1.00,rotY);
      box(parent,graniteTrim,x,y+2.55,z,1.30,0.65,0.65,rotY);
    }
  }
  function placeUrn(parent,x,y,z,scale=1.0){
    if(fine) fine.addUrn(parent,graniteCol,x,y,z,scale,true);
    else tube(parent,graniteCol,x,y+0.38*scale,z,0.44*scale,0.72*scale,0.28*scale,8);
  }
  function placeBpCol(parent,x,y,z,h=3.82){
    if(fine) fine.addBpCol(parent,bpIron,x,y,z,h,bpAngle);
    else tube(parent,bpIron,x,y+h/2,z,0.13,h,0.11,8);
  }
  function placeBpArch(parent,x,y,z,span,rotY,scaleY=1.0){
    if(fine) fine.addBpArch(parent,bpIron,x,y,z,span,rotY,scaleY);
    else box(parent,bpIron,x,y+0.96*scaleY,z,span,0.34*scaleY,0.14,rotY);
  }

  // Helper: Tall Murray House mahogany shutter / glazed French door + dark horizontal slatted transom
  function mhDoor(parent,e,u,yBot,w,h,glazed=true){
    const yc=yBot+h/2;
    e.panel(parent,innerDark,u,yc,0.02,w-0.06,h-0.06,0.04);
    if(glazed){
      e.panel(parent,winGlass,u,yBot+h*0.44,0.055,w-0.22,h*0.66,0.02);
      // Dark brown horizontal slatted transom frieze across upper 26% of bay (15.jpg, mh_2025_dec.jpg)
      e.panel(parent,timberDark,u,yBot+h*0.86,0.065,w+0.04,h*0.24,0.07);
      for(const s of [-1,1]){
        e.panel(parent,mahogany,u+s*(w/2-0.06),yc,0.075,0.12,h,0.09);
        // Open folded mahogany louver shutter leaves flanking French doors
        e.panel(parent,mahogany,u+s*(w/2+0.24),yBot+h*0.42,0.085,0.34,h*0.76,0.05);
      }
      e.panel(parent,mahogany,u,yBot+h*0.74,0.075,w,0.09,0.09);
      e.panel(parent,mahogany,u,yBot+h*0.38,0.075,0.08,h*0.74,0.08);
    }else{
      // Ground floor full-height reddish-mahogany louvered double shutter doors (mh_gf_corridor.jpg)
      e.panel(parent,mahogany,u,yc,0.065,w-0.06,h-0.06,0.07);
      e.panel(parent,timberDark,u,yc,0.082,0.06,h-0.06,0.04);
      if(!far){
        for(let yy=yBot+0.22;yy<yBot+h-0.18;yy+=0.14)
          e.panel(parent,timberDark,u,yy,0.085,w-0.24,0.032,0.03);
      }
    }
  }

  // ============================================================================
  // 1. MURRAY HOUSE (美利樓, 1846 / RECONSTRUCTED 2000)
  // ============================================================================

  // (a) Raised granite podium & 5-step NE/East entrance plinth (Y = 4.10..4.80 m)
  box(base,graniteTrim,0,Y.prom+(Y.podium-Y.prom)/2,0,mhW+1.20,Y.podium-Y.prom,mhD+1.20);
  // Central projecting pavilion plinth pad (East & West)
  for(const sz of [-1,1])
    box(base,graniteTrim,0,Y.prom+(Y.podium-Y.prom)/2,sz*(mhZ1+projZ/2+0.3),cXm1-cXm0+1.1,Y.podium-Y.prom,projZ+0.7);

  // Sweeping 5 granite steps around NE corner forecourt (15.jpg, mh_2025_dec.jpg, mh_beach.jpg)
  for(let st=0;st<5;st++){
    const sh=0.14, sy=Y.prom+(st+0.5)*sh, pad=(5-st)*0.44;
    // Wide North-East corner terrace steps on East & North sides of the NE corner
    box(base,graniteTrim,mhX1+pad*0.5,sy,mhZ1-2.5+pad*0.3,pad+3.8,sh,6.8+pad*1.1);
    box(base,graniteTrim,23.0,sy,mhZ1+1.5+pad*0.5,16.5+pad,sh,pad+1.8);
  }

  // (b) Veranda checkerboard floor decks & white vaulted ceilings (G/F, 1/F, 2/F)
  const verD=3.05; // deep 3.05 m colonial wrap-around veranda all 4 sides
  const coreX0=mhX0+verD,coreX1=mhX1-verD,coreZ0=mhZ0+verD,coreZ1=mhZ1-verD;
  // G/F checkerboard arcade floor
  box(body,checkerFloor,0,Y.podium+0.02,0,mhW-0.2,0.04,mhD-0.2);
  // 1/F & 2/F floor slabs + projecting stone stringcourse belt mouldings
  for(const fy of [Y.f1Deck, Y.f2Deck]){
    // Main deck slab + checkerboard top + plaster ceiling soffit below
    box(body,graniteTrim,0,fy-0.26,0,mhW+0.26,0.52,mhD+0.26);
    box(body,checkerFloor,0,fy+0.02,0,mhW-0.3,0.04,mhD-0.3);
    box(body,plasterWall,0,fy-0.55,0,mhW-1.2,0.08,mhD-1.2);
    // Projecting classical stone stringcourse drip band
    box(body,graniteTrim,0,fy-0.06,0,mhW+0.52,0.16,mhD+0.52);
    box(body,graniteDark,0,fy-0.46,0,mhW+0.38,0.12,mhD+0.38);
    // Central 3-bay pavilion projecting slab & stringcourse on BOTH East (+Z) & West (-Z)
    for(const sz of [-1,1]){
      const pz=sz*(mhZ1+projZ/2);
      box(body,graniteTrim,0,fy-0.26,pz,cXm1-cXm0+0.96,0.52,projZ+0.36);
      box(body,graniteTrim,0,fy-0.06,pz,cXm1-cXm0+1.16,0.16,projZ+0.56);
    }
  }
  // 2/F ceiling soffit + Monumental classical granite roof entablature & solid parapet (Y = 17.30..19.20 m)
  box(body,plasterWall,0,Y.f2Soffit+0.06,0,mhW-0.8,0.12,mhD-0.8);
  box(body,graniteCol,0,Y.f2Soffit+0.56,0,mhW+0.22,0.92,mhD+0.22);          // architrave + plain frieze
  box(body,graniteTrim,0,Y.cornice-0.14,0,mhW+0.78,0.28,mhD+0.78);          // stepped classical cornice
  box(body,graniteTrim,0,Y.cornice+0.04,0,mhW+1.06,0.16,mhD+1.06);          // overhanging crown corona
  box(body,graniteCol,0,Y.cornice+0.44,0,mhW+0.28,0.68,mhD+0.28);           // solid granite parapet wall
  box(body,graniteTrim,0,Y.parapet-0.05,0,mhW+0.48,0.12,mhD+0.48);          // moulded parapet coping cap
  // Projecting entablature & parapet over central 3-bay East & West pavilions (mh_east_zoom.jpg!)
  for(const sz of [-1,1]){
    const pz=sz*(mhZ1+projZ/2);
    const pw=cXm1-cXm0+0.96;
    box(body,graniteCol,0,Y.f2Soffit+0.56,pz,pw,0.92,projZ+0.34);
    box(body,graniteTrim,0,Y.cornice-0.14,pz,pw+0.54,0.28,projZ+0.88);
    box(body,graniteTrim,0,Y.cornice+0.04,pz,pw+0.82,0.16,projZ+1.12);
    box(body,graniteCol,0,Y.cornice+0.44,pz,pw+0.08,0.68,projZ+0.38);
    box(body,graniteTrim,0,Y.parapet-0.05,pz,pw+0.26,0.12,projZ+0.56);
  }

  // (c) Inner recessed solid building core walls (with central open 3-bay through-atrium recess!)
  //     Left (South) core block: X in [coreX0, -5.88], Right (North) core block: X in [+5.88, coreX1]
  //     Central hall core set back deeper (Z in [-4.5, +4.5]) so you see deep into the central atrium (mh_east_zoom.jpg!)
  const coreH=Y.f2Soffit-Y.podium;
  const coreYC=(Y.podium+Y.f2Soffit)/2;
  const wingLen=cXm0-coreX0; // 22.51 m each wing
  box(body,plasterWall,(coreX0+cXm0)/2,coreYC,0,wingLen,coreH,coreZ1-coreZ0);
  box(body,plasterWall,(cXm1+coreX1)/2,coreYC,0,wingLen,coreH,coreZ1-coreZ0);
  // Central core (recessed deep behind open central gallery bays 8–10 on 1/F & 2/F!)
  box(body,plasterWall,0,coreYC,0,cXm1-cXm0+0.2,coreH,9.0);
  // Warm classical recessed atrium portal bays with French glazed doors inside the central 3 bays (mh_east_zoom.jpg!)
  for(const sz of [-1,1]){
    const eAtrium=sz>0?edge([-5.8,4.52],[5.8,4.52]):edge([5.8,-4.52],[-5.8,-4.52]);
    for(const au of [-3.7, 0.0, 3.7]){
      mhDoor(body,eAtrium,au,Y.f1Deck,2.20,3.45,true);
      mhDoor(body,eAtrium,au,Y.f2Deck,2.20,3.40,true);
    }
  }

  // Doors & mahogany louvers along ALL 4 inner core walls (G/F shutters, 1/F & 2/F glazed French doors)
  for(const sz of [-1,1]){
    const eLong=sz>0?edge([coreX0,coreZ1],[coreX1,coreZ1]):edge([coreX1,coreZ0],[coreX0,coreZ0]);
    for(let i=0;i<eastCols.length-1;i++){
      const mx=(eastCols[i]+eastCols[i+1])/2;
      if(mx<coreX0+0.8||mx>coreX1-0.8) continue;
      if(Math.abs(mx)<5.8) continue; // central atrium recessed deeper
      const u=sz>0?mx:-mx;
      mhDoor(body,eLong,u,Y.podium,1.88,2.95,false);
      mhDoor(body,eLong,u,Y.f1Deck,1.92,3.45,true);
      mhDoor(body,eLong,u,Y.f2Deck,1.92,3.40,true);
    }
  }
  for(const sx of [-1,1]){
    const eShort=sx>0?edge([coreX1,coreZ1],[coreX1,coreZ0]):edge([coreX0,coreZ0],[coreX0,coreZ1]);
    for(let j=0;j<endCols.length-1;j++){
      const mz=(endCols[j]+endCols[j+1])/2;
      if(mz<coreZ0+0.8||mz>coreZ1-0.8) continue;
      const u=sx>0?-mz:mz;
      mhDoor(body,eShort,u,Y.podium,1.76,2.95,false);
      mhDoor(body,eShort,u,Y.f1Deck,1.80,3.45,true);
      mhDoor(body,eShort,u,Y.f2Deck,1.80,3.40,true);
    }
  }

  // (d) GROUND FLOOR RUSTICATED GRANITE ASHLAR ARCADE PIERS & FLAT LINTELS (ALL 4 FACADES — TRUE PIERCED OPENINGS!)
  const gfH=Y.f1Deck-0.52-Y.podium; // 3.43 m clear rusticated wall height below 1/F cornice
  const lintelH=Y.f1Deck-0.52-Y.gfLintel; // 0.58 m continuous flat granite lintel above doorways
  const doorH=Y.gfLintel-Y.podium; // 2.85 m crisp square-headed granite doorway opening
  const wallT=0.78; // monumental 0.78 m thick ashlar granite outer arcade wall (mh_gf_corridor.jpg!)

  // East (+Z) & West (-Z) 17-bay rusticated granite arcades
  for(const sz of [-1,1]){
    for(let i=0;i<eastCols.length;i++){
      const x=eastCols[i];
      const inCenter=(i>=7&&i<=10);
      const wz=sz*(mhZ1-wallT/2+(inCenter?projZ:0));
      const pw=(i===0||i===17)?1.18:((i===7||i===10)?1.28:1.58);
      // Heavy rusticated granite pier between openings
      box(body,graniteAshlar,x,Y.podium+doorH/2,wz,pw,doorH,wallT);
      // Side return pier closing the central 3-bay projection step at i=7 and i=10
      if(i===7||i===10){
        box(body,graniteAshlar,x+(i===7?-0.38:0.38),Y.podium+gfH/2,sz*(mhZ1-wallT/2+projZ/2),0.55,gfH,projZ+wallT);
      }
      // Continuous flat granite lintel spandrel spanning above each bay opening
      if(i<eastCols.length-1){
        const bayCenter=(eastCols[i]+eastCols[i+1])/2;
        const baySpan=eastCols[i+1]-eastCols[i];
        const bayInCenter=(i>=7&&i<=9);
        const lz=sz*(mhZ1-wallT/2+(bayInCenter?projZ:0));
        box(body,graniteAshlar,bayCenter,Y.gfLintel+lintelH/2,lz,baySpan+0.12,lintelH,wallT);
      }
    }
  }
  // North (+X) & South (-X) 6-bay rusticated granite arcades
  for(const sx of [-1,1]){
    const wx=sx*(mhX1-wallT/2);
    for(let j=0;j<endCols.length;j++){
      const z=endCols[j];
      const pz=(j===0||j===6)?1.18:1.48;
      box(body,graniteAshlar,wx,Y.podium+doorH/2,z,wallT,doorH,pz);
      if(j<endCols.length-1){
        const bz=(endCols[j]+endCols[j+1])/2;
        const bspan=endCols[j+1]-endCols[j];
        box(body,graniteAshlar,wx,Y.gfLintel+lintelH/2,bz,wallT,lintelH,bspan+0.12);
      }
    }
  }

  // (e) 1/F DORIC & 2/F 4-WAY IONIC COLONNADES + GEOMETRIC X-LATTICE RAILINGS (ALL 4 FACADES!)
  // East (+Z) & West (-Z) 17 bays (18 columns per floor + return columns at central pavilion steps)
  for(const sz of [-1,1]){
    for(let i=0;i<eastCols.length;i++){
      const x=eastCols[i];
      const inCenter=(i>=7&&i<=10);
      const cz=sz*(mhZ1-0.42+(inCenter?projZ:0));
      placeDoric(body,graniteCol,x,Y.f1Deck,cz,1.0,Y.f1Soffit-Y.f1Deck);
      placeIonic(body,graniteCol,x,Y.f2Deck,cz,1.0,Y.f2Soffit-Y.f2Deck);
      // Recessed companion corner return column at central pavilion projection step (mh_west_or_side4.jpg!)
      if(i===7||i===10){
        const rx=x+(i===7?-0.52:0.52);
        const rz=sz*(mhZ1-0.42);
        placeDoric(body,graniteCol,rx,Y.f1Deck,rz,0.96,Y.f1Soffit-Y.f1Deck);
        placeIonic(body,graniteCol,rx,Y.f2Deck,rz,0.96,Y.f2Soffit-Y.f2Deck);
      }
      if(i<eastCols.length-1){
        const bx=(eastCols[i]+eastCols[i+1])/2;
        const span=eastCols[i+1]-eastCols[i]-0.52;
        const bayInCenter=(i>=7&&i<=9);
        const rz=sz*(mhZ1-0.42+(bayInCenter?projZ:0));
        // On East 1/F central 3 bays (i=7,8,9), leave open onto the projecting grand staircase landing!
        if(!(sz>0&&bayInCenter)){
          placeRailing(body,bx,Y.f1Deck,rz,span,0);
        }
        // On West 2/F bay 10 (near x=+3.0), leave opening for the Ma Hang Park footbridge!
        if(!(sz<0&&i===9)){
          placeRailing(body,bx,Y.f2Deck,rz,span,0);
        }
      }
    }
  }
  // North (+X) & South (-X) 6 bays (5 intermediate columns + 6 railing spans per floor)
  for(const sx of [-1,1]){
    const cx=sx*(mhX1-0.42);
    for(let j=1;j<endCols.length-1;j++){
      placeDoric(body,graniteCol,cx,Y.f1Deck,endCols[j],1.0,Y.f1Soffit-Y.f1Deck);
      placeIonic(body,graniteCol,cx,Y.f2Deck,endCols[j],1.0,Y.f2Soffit-Y.f2Deck);
    }
    for(let j=0;j<endCols.length-1;j++){
      const bz=(endCols[j]+endCols[j+1])/2;
      const span=endCols[j+1]-endCols[j]-0.52;
      placeRailing(body,cx,Y.f1Deck,bz,span,pi/2);
      placeRailing(body,cx,Y.f2Deck,bz,span,pi/2);
    }
  }

  // (f) CONCAVE-CURVED CHINESE PAN-AND-ROLL TILED HIPPED ROOF & 8 TWIN-POT CLASSICAL CHIMNEYS
  //     Smooth multi-strip concave sweep matching mh_high.jpg & mh_side2.jpg!
  {
    const rx0=mhX0+0.95,rx1=mhX1-0.95,rz0=mhZ0+0.95,rz1=mhZ1-0.95;
    const ridgeX0=rx0+9.8,ridgeX1=rx1-9.8; // 45° hip miters from ends
    const yBase=Y.parapet-0.38, yTop=Y.ridge;
    const strips=far?2:7;
    const pt=(u,v)=>{
      // u in [0,1] from eaves to ridge; concave Chinese tile roof droop curve
      const curve=Math.pow(u,1.28);
      const y=yBase+(yTop-yBase)*curve;
      return y;
    };
    for(let k=0;k<strips;k++){
      const u0=k/strips, u1=(k+1)/strips;
      const y0=pt(u0), y1=pt(u1);
      const ex0=rx0+(ridgeX0-rx0)*u0, ex1=rx1+(ridgeX1-rx1)*u0;
      const fx0=rx0+(ridgeX0-rx0)*u1, fx1=rx1+(ridgeX1-rx1)*u1;
      const ez0=rz0*(1-u0), ez1=rz1*(1-u0);
      const fz0=rz0*(1-u1), fz1=rz1*(1-u1);
      // East slope (+Z), West slope (-Z), North hip (+X), South hip (-X)
      face(roof,tileRoof,[ex0,y0,ez1],[ex1,y0,ez1],[fx1,y1,fz1],[fx0,y1,fz1]);
      face(roof,tileRoof,[ex1,y0,ez0],[ex0,y0,ez0],[fx0,y1,fz0],[fx1,y1,fz0]);
      face(roof,tileRoof,[ex1,y0,ez1],[ex1,y0,ez0],[fx1,y1,fz0],[fx1,y1,fz1]);
      face(roof,tileRoof,[ex0,y0,ez0],[ex0,y0,ez1],[fx0,y1,fz1],[fx0,y1,fz0]);
      // Subtle dark hip border edge strips along the 4 diagonal hips (mh_front_zoom.jpg!)
      beam(roof,tileHip,[ex0,y0+0.05,ez1],[fx0,y1+0.05,fz1],0.30,0.16);
      beam(roof,tileHip,[ex1,y0+0.05,ez1],[fx1,y1+0.05,fz1],0.30,0.16);
      beam(roof,tileHip,[ex0,y0+0.05,ez0],[fx0,y1+0.05,fz0],0.30,0.16);
      beam(roof,tileHip,[ex1,y0+0.05,ez0],[fx1,y1+0.05,fz0],0.30,0.16);
    }
    // Main cream-buff central roof ridge cap
    beam(roof,ridgeBuff,[ridgeX0,yTop+0.06,0],[ridgeX1,yTop+0.06,0],0.36,0.28);
    // Flat gutter roof deck inside parapet so no light leaks under eaves
    box(roof,graniteDark,0,yBase-0.06,0,mhW-0.4,0.14,mhD-0.4);
  }

  // 8 Classical Twin-Pot Granite Chimney Stacks in 4 symmetrical pairs straddling the ridge (landsd_ortho_z20.png!)
  for(const cx of [-16.6, -9.8, 9.8, 16.6]){
    for(const cz of [-2.15, 2.15]){
      placeChimney(roof,cx,Y.ridge-1.35,cz,0);
    }
  }

  // (g) GRAND EAST WATERFRONT DOUBLE IMPERIAL STAIRCASE, TERRACE BALUSTRADE, URNS & 6 MONUMENT COLUMNS
  {
    const landX0=-6.25, landX1=6.25, landW=landX1-landX0;
    const landZ0=mhZ1+projZ, landZ1=mhZ1+4.55, landD=landZ1-landZ0;
    const landZC=(landZ0+landZ1)/2;
    const landH=Y.f1Deck-Y.prom;
    // Central 1/F granite landing deck & cornice
    box(base,graniteTrim,0,Y.f1Deck-0.24,landZC,landW+0.36,0.48,landD+0.36);
    box(base,checkerFloor,0,Y.f1Deck+0.02,landZC,landW-0.2,0.04,landD-0.2);
    // Rusticated piers underneath central landing forming 3 pierced rectangular portals into G/F!
    const lDoorH=2.85;
    for(const px of [-5.80, -1.96, 1.96, 5.80])
      box(base,graniteAshlar,px,Y.podium+lDoorH/2,landZ1-0.38,1.15,lDoorH,0.76);
    box(base,graniteAshlar,0,Y.podium+lDoorH+(Y.f1Deck-0.48-Y.podium-lDoorH)/2,landZ1-0.38,landW,Y.f1Deck-0.48-Y.podium-lDoorH,0.76);
    // Side closing walls under landing
    for(const sx of [-1,1])
      box(base,graniteAshlar,sx*(landX1-0.38),Y.prom+landH/2,landZC,0.76,landH,landD);
    // Geometric X-lattice iron railing across the front of the 1/F landing (3 spans)
    for(let k=0;k<3;k++){
      const rx=-3.92+k*3.92;
      placeRailing(base,rx,Y.f1Deck,landZ1-0.16,3.78,0);
    }

    // Symmetrical North (+X) and South (-X) grand exterior granite stair flights (15.jpg, mh_east_zoom.jpg, mh_west_or_side4.jpg!)
    const flightLen=8.90, stairW=2.95, stairZ=landZC+0.35;
    const nSteps=far?8:22;
    for(const sx of [-1,1]){
      const xTop=sx*landX1, xBot=sx*(landX1+flightLen);
      const yTop=Y.f1Deck, yBot=Y.podium;
      // Stepped solid granite stair carriage & real individual granite treads
      for(let s=0;s<nSteps;s++){
        const f0=s/nSteps, f1=(s+1)/nSteps;
        const stepX=xTop+(xBot-xTop)*((f0+f1)/2);
        const stepY=yTop+(yBot-yTop)*f1;
        const stepH=stepY-Y.prom;
        box(base,graniteAshlar,stepX,Y.prom+stepH/2,stairZ,flightLen/nSteps+0.08,stepH,stairW);
        box(base,graniteTrim,stepX,stepY-0.04,stairZ,flightLen/nSteps+0.12,0.08,stairW+0.14);
      }
      // Sloped dark geometric X-lattice stair handrails on BOTH sides of each flight
      const slopeAng=Math.atan2(yBot-yTop,flightLen)*(sx>0?1:-1);
      const diagLen=Math.hypot(flightLen,yTop-yBot);
      const mx=(xTop+xBot)/2, my=(yTop+yBot)/2;
      for(const dz of [-stairW/2+0.12, stairW/2-0.12]){
        if(far){
          beam(base,ironDark,[xTop,yTop+1.02,stairZ+dz],[xBot,yBot+1.02,stairZ+dz],0.09,0.09);
        }else{
          // Split sloped rail into 3 sculpted Blender sections seated cleanly on stair stringers
          for(let seg=0;seg<3;seg++){
            const sf=(seg+0.5)/3;
            const px=xTop+(xBot-xTop)*sf, py=yTop+(yBot-yTop)*sf-0.14;
            placeRailing(base,px,py,stairZ+dz,diagLen/3+0.04,0,slopeAng);
          }
        }
        // Newel posts at top & bottom of flight
        box(base,ironDark,xTop,yTop+0.56,stairZ+dz,0.12,1.12,0.12);
        box(base,ironDark,xBot,yBot+0.56,stairZ+dz,0.12,1.12,0.12);
      }

      // Granite balustrade low terrace wall & fluted classical urn planters flanking stair foot (15.jpg, mh_west_or_side4.jpg!)
      const bPierX=sx*(landX1+flightLen+1.0);
      box(base,graniteAshlar,bPierX,Y.prom+0.88,landZ1+0.02,1.05,1.76,1.10);
      placeUrn(base,bPierX,Y.prom+1.76,landZ1+0.02,1.05);
      // Inner return balustrade pier + urn (exact composition of mh_west_or_side4.jpg!)
      box(base,graniteAshlar,bPierX,Y.prom+0.88,landZ1-3.10,1.05,1.76,1.10);
      placeUrn(base,bPierX,Y.prom+1.76,landZ1-3.10,1.05);
      // Turned classical granite balustrade rail between piers
      box(base,graniteTrim,bPierX,Y.prom+1.52,landZ1-1.54,0.34,0.16,2.20);
      box(base,graniteTrim,bPierX,Y.prom+0.68,landZ1-1.54,0.34,0.18,2.20);
      if(!far){
        for(let bi=0;bi<7;bi++){
          const bz=landZ1-0.68-bi*0.285;
          tube(base,graniteCol,bPierX,Y.prom+1.10,bz,0.085,0.68,0.068,10);
        }
      }
      // Mid-terrace urn pedestals along the East balustrade front
      box(base,graniteAshlar,sx*10.4,Y.prom+0.80,landZ1+0.90,0.92,1.60,0.92);
      placeUrn(base,sx*10.4,Y.prom+1.60,landZ1+0.90,0.92);
    }

    // 6 Freestanding Original 1846 Heritage Granite Columns lined along the central East waterfront terrace (mh_front_zoom.jpg!)
    for(const colX of [-11.5, -8.5, -5.5, -2.5, 0.5, 3.5]){
      const colZ=mhZ1+7.6;
      box(base,graniteAshlar,colX,Y.prom+0.42,colZ,0.92,0.84,0.92);
      placeIonic(base,graniteCol,colX,Y.prom+0.84,colZ,0.98,3.85);
    }
    // Low stone terrace balustrade connecting the waterfront promenade line in front of Murray House
    box(base,graniteTrim,-2.0,Y.prom+0.96,mhZ1+7.6,29.0,0.14,0.36);
    box(base,graniteAshlar,-2.0,Y.prom+0.44,mhZ1+7.6,29.0,0.88,0.28);
  }

  // (h) West Side (-Z) Elevated Ma Hang Park Cable-Stayed Footbridge (2/F level, mh_high.jpg & landsd_ortho_z20.png!)
  {
    const fbX=3.2, fbZ0=mhZ0-projZ, fbZ1=-22.5, fbW=3.4;
    const fbLen=Math.abs(fbZ1-fbZ0), fbZC=(fbZ0+fbZ1)/2;
    box(body,steelLight,fbX,Y.f2Deck-0.22,fbZC,fbW,0.44,fbLen);
    for(const sx of [-fbW/2+0.08, fbW/2-0.08]){
      box(body,ironDark,fbX+sx,Y.f2Deck+1.05,fbZC,0.08,0.08,fbLen);
      box(body,ironDark,fbX+sx,Y.f2Deck+0.52,fbZC,0.04,0.92,fbLen);
    }
    // Twin slender white-grey bridge mast & diagonal stay cables (mh_high.jpg far right!)
    const mastZ=-19.8;
    for(const sx of [-1.85, 1.85]){
      tube(body,steelLight,fbX+sx,Y.prom+7.5,mastZ,0.16,15.0,0.12,10);
      beam(body,steelLight,[fbX+sx,Y.prom+14.8,mastZ],[fbX+sx,Y.f2Deck+0.2,fbZ0-1.5],0.05,0.05);
      beam(body,steelLight,[fbX+sx,Y.prom+14.8,mastZ],[fbX+sx,Y.f2Deck+0.2,fbZ0-5.2],0.05,0.05);
    }
    box(body,steelLight,fbX,Y.prom+14.6,mastZ,3.8,0.18,0.18);
    // Grounded Ma Hang Park hillside concrete abutment & retaining landing pier (y = 0.0..13.55 m, zero floating end!)
    box(body,concreteDark,fbX,Y.f2Deck/2,-23.65,4.8,Y.f2Deck,2.8);
    box(body,graniteTrim,fbX,Y.f2Deck-0.18,-23.65,5.1,0.36,3.1);
    box(body,graniteAshlar,fbX,Y.f2Deck+0.54,-24.95,4.8,1.08,0.28);
    for(const sx of [-2.26, 2.26])
      box(body,graniteAshlar,fbX+sx,Y.f2Deck+0.54,-23.65,0.28,1.08,2.8);
    // Flanking stepped hillside wing walls tying abutment cleanly into the green embankment
    for(const sx of [-3.4, 3.4])
      box(ground,concreteDark,fbX+sx,(Y.prom+6.8)/2,-23.8,2.2,Y.prom+6.8,2.4);
  }

  // White colonial naval yardarm flagpole at SE corner beside Murray House (mh_front_full.jpg, mh_pano.jpg — clear of Blake Pier entrance!)
  {
    const fx=-34.2, fz=mhZ1+2.2;
    box(ground,graniteAshlar,fx,Y.prom+0.35,fz,0.85,0.70,0.85);
    tube(ground,plasterWall,fx,Y.prom+8.2,fz,0.12,15.4,0.055,10);
    // Horizontal cross-yardarm
    box(ground,plasterWall,fx,Y.prom+11.2,fz,4.4,0.075,0.075);
    // Gold finial truck
    const truck=new T.Mesh(new T.SphereGeometry(0.14,8,6),warmGlow);
    truck.position.set(fx,Y.prom+15.95,fz);
    ground.add(truck);
  }

  // ============================================================================
  // 2. BLAKE PIER AT STANLEY (赤柱卜公碼頭, 1900 / 1909 CANOPY / 2007)
  // ============================================================================

  // (a) Sloping Approach Pier Walkway & Twin Granite Entrance Monolith Walls (s = -61.5..-19.2 m)
  {
    const s0=-61.2, sMid=-39.2, s1=-19.2;
    const walkW=4.80;
    // Landward walled granite gateway stretch (s0..sMid, 22.0 m long, sloping smoothly from Y.prom to Y = 3.66 m)
    const nSeg=far?4:10;
    for(let k=0;k<nSeg;k++){
      const sa=s0+(s1-s0)*(k/nSeg), sb=s0+(s1-s0)*((k+1)/nSeg);
      const sm=(sa+sb)/2, segL=sb-sa;
      const ym=Y.prom+(Y.pierDeck-Y.prom)*((sm-s0)/(s1-s0));
      const p=bpPt(sm,0,ym-0.25);
      // Buff granite paved approach walkway deck with dark transverse alignment strip
      box(base,bpDeck,p[0],p[1],p[2],segL+0.12,0.50,walkW,bpAngle);
      if(!far){
        const bd=bpPt(sm,0,ym+0.02);
        box(base,promDark,bd[0],bd[1],bd[2],0.55,0.04,walkW-0.2,bpAngle);
      }
      // Seaward open bridge steel girders & concrete pier trestles under sMid..s1 (19.jpg, bp_dec2017.jpg)
      if(sm>sMid){
        for(const side of [-1,1]){
          const gp=bpPt(sm,side*1.95,ym-0.88);
          box(base,bpIron,gp[0],gp[1],gp[2],segL+0.15,0.78,0.34,bpAngle);
          // 4-rail charcoal steel safety railing on open bridge stretch
          const rp=bpPt(sm,side*(walkW/2-0.14),ym+1.06);
          box(base,bpIron,rp[0],rp[1],rp[2],segL+0.06,0.06,0.06,bpAngle);
          if(!far){
            for(const rh of [0.28,0.54,0.80]){
              const rb=bpPt(sm,side*(walkW/2-0.14),ym+rh);
              box(base,bpIron,rb[0],rb[1],rb[2],segL+0.04,0.03,0.03,bpAngle);
            }
          }
          const postP=bpPt(sa,side*(walkW/2-0.14),ym+0.55);
          box(base,bpIron,postP[0],postP[1],postP[2],0.06,1.10,0.06,bpAngle);
        }
      }
    }
    // Concrete support pier bents under the open approach bridge
    for(const sp of [-34.5, -26.5]){
      const yp=Y.prom+(Y.pierDeck-Y.prom)*((sp-s0)/(s1-s0));
      const cp=bpPt(sp,0,(yp-0.9)/2);
      box(base,concreteDark,cp[0],cp[1],cp[2],1.40,yp-0.9+0.3,4.20,bpAngle);
    }

    // Twin Horizontally-Coursed Buff Granite Entrance Monoliths & Flank Parapet Walls (16.jpg, bp_entry_2015.jpg, bp_dec2017.jpg!)
    // Entrance monoliths at s = -61.0..-57.8 (right side SW carries permanent "赤柱卜公碼頭 BLAKE PIER AT STANLEY" sign!)
    for(const side of [-1,1]){
      const mH=2.85;
      const mp=bpPt(-59.4, side*4.35, Y.prom+mH/2-1.8);
      box(base,bpGranite,mp[0],Y.prom+mH/2-0.65,mp[2],3.30,mH+1.30,3.60,bpAngle);
      // Stepped stone coping lid on top of monolith
      const capP=bpPt(-59.4, side*4.35, Y.prom+mH-0.02);
      box(base,graniteTrim,capP[0],capP[1],capP[2],3.46,0.10,3.76,bpAngle);

      // Sloped horizontally-coursed granite parapet flank walls running s = -57.8..-39.2 (16.jpg & bp_entry_2015.jpg!)
      // Includes solid lower seawall base with 4 vertical rectangular slit windows visible from the sea (bp_dec2017.jpg!)
      const wallL=18.6, wMid=-48.5;
      const wp=bpPt(wMid, side*(walkW/2+0.42), (Y.prom+1.35)/2);
      box(base,bpGranite,wp[0],(Y.prom+1.32)/2,wp[2],wallL,Y.prom+1.32,0.84,bpAngle);
      const wCap=bpPt(wMid, side*(walkW/2+0.42), Y.prom+1.36);
      box(base,graniteTrim,wCap[0],wCap[1],wCap[2],wallL+0.12,0.09,0.92,bpAngle);
      // 4 narrow dark vertical architectural slits near seawall end (bp_dec2017.jpg far right!)
      if(!far){
        for(let si=0;si<4;si++){
          const slP=bpPt(-42.5-si*1.65, side*(walkW/2+0.86), Y.prom+0.25);
          box(base,innerDark,slP[0],slP[1],slP[2],0.30,1.45,0.08,bpAngle);
        }
      }
      // Interior black tubular steel handrail running inside the granite corridor walls (16.jpg!)
      const hr0=bpPt(s0+2.5, side*(walkW/2-0.16), Y.prom+0.98);
      const hr1=bpPt(sMid, side*(walkW/2-0.16), Y.prom+(Y.pierDeck-Y.prom)*((sMid-s0)/(s1-s0))+0.98);
      beam(base,bpIron,hr0,hr1,0.055,0.055);
      for(let pi2=0;pi2<7;pi2++){
        const ps=s0+3.0+pi2*2.65;
        const py=Y.prom+(Y.pierDeck-Y.prom)*((ps-s0)/(s1-s0));
        const pp=bpPt(ps, side*(walkW/2-0.16), py+0.50);
        box(base,bpIron,pp[0],pp[1],pp[2],0.05,1.00,0.05,bpAngle);
      }
    }
  }

  // (b) Wide Concrete Pier Head (37.4 m × 13.90 m), Vertical Fender Pile Curtain & Recessed Landing Steps
  {
    const hLen=37.40, hW=13.90, hS=-0.50; // spans s = -19.2..+18.2 m
    const dp=bpPt(hS,0,Y.pierDeck-0.28);
    // Main pier concrete deck + dark steel/timber edge fender beam
    box(body,bpDeck,dp[0],dp[1],dp[2],hLen,0.56,hW,bpAngle);
    box(body,bpIron,dp[0],Y.pierDeck-0.30,dp[2],hLen+0.18,0.48,hW+0.18,bpAngle);
    // Charcoal transverse granite accent stripes across pier floor (bp_inside.jpg!)
    if(!far){
      for(let s=-16.5;s<=16.5;s+=3.10){
        const st=bpPt(s,0,Y.pierDeck+0.015);
        box(body,promDark,st[0],st[1],st[2],0.56,0.03,hW-0.3,bpAngle);
      }
    }

    // Inner submerged concrete core piers supporting deck
    for(const cs of [-12.0, 0.0, 12.0]){
      const cp=bpPt(cs,0,(Y.pierDeck-0.55)/2);
      box(body,concreteDark,cp[0],cp[1],cp[2],5.2,Y.pierDeck-0.35,10.6,bpAngle);
    }

    // Dense Perimeter Curtain of Vertical Charcoal Marine Fender Piles (19.jpg, 21.jpg, bp_dec2017.jpg!)
    const pileH=Y.pierDeck-0.15; // reaches from Y = -0.30 m straight up to edge beam!
    const pileY=pileH/2-0.20;
    const stepP=far?1.45:0.78;
    // Along BOTH long sides (leaving recessed opening at s = -14.8..-9.2 for the public marine landing steps!)
    for(const side of [-1,1]){
      for(let s=-18.8;s<=17.8;s+=stepP){
        if(s>-14.8&&s<-9.2) continue; // recessed public landing steps bay!
        const pp=bpPt(s, side*(hW/2-0.18), pileY);
        box(body,bpFender,pp[0],pp[1],pp[2],0.32,pileH+0.2,0.32,bpAngle);
      }
      // Horizontal dark rubber/timber waling beams lacing fender piles together
      for(const wy of [0.95, 2.35]){
        const wp=bpPt(3.0, side*(hW/2-0.06), wy);
        box(body,bpIron,wp[0],wp[1],wp[2],29.6,0.16,0.14,bpAngle);
      }
      // Recessed concrete marine landing steps descending to waterline (21.jpg right side!)
      const nLS=far?4:11;
      for(let k=0;k<nLS;k++){
        const f=k/nLS;
        const ls=-9.4-f*5.2;
        const ly=Y.pierDeck-0.25-f*(Y.pierDeck-0.65);
        const sp=bpPt(ls, side*(hW/2-0.75), ly/2);
        box(body,concreteDark,sp[0],sp[1],sp[2],0.56,ly+0.25,1.45,bpAngle);
      }
      // Lower landing platform just above waterline
      const lp=bpPt(-15.5, side*(hW/2-0.65), 0.35);
      box(body,concreteDark,lp[0],lp[1],lp[2],2.2,0.80,1.65,bpAngle);
    }
    // Across BOTH short ends (landward end s=-19.0 & seaward end s=+18.0)
    for(const endS of [-19.0, 18.0]){
      for(let w=-hW/2+0.4;w<=hW/2-0.4;w+=stepP){
        const pp=bpPt(endS, w, pileY);
        box(body,bpFender,pp[0],pp[1],pp[2],0.32,pileH+0.2,0.32,bpAngle);
      }
    }

    // Perimeter 4-rail charcoal steel safety railing all around pier head (leaving approach entry open!)
    const railH=1.08;
    const addPierRail=(sA,wA,sB,wB)=>{
      const pA=bpPt(sA,wA,0), pB=bpPt(sB,wB,0);
      const re=edge([pA[0],pA[2]],[pB[0],pB[2]]);
      re.panel(body,bpIron,0,Y.pierDeck+railH,0,re.w,0.065,0.065);
      if(!far){
        for(const h of [0.24,0.52,0.80]) re.panel(body,bpIron,0,Y.pierDeck+h,0,re.w,0.032,0.032);
        const np=Math.max(2,Math.round(re.w/2.2));
        for(let i=0;i<=np;i++) re.panel(body,bpIron,-re.w/2+re.w*i/np,Y.pierDeck+railH/2,0,0.055,railH,0.055);
      }
    };
    // NE & SW long edges (with gap at recessed landing steps s=-14.8..-9.2)
    for(const side of [-1,1]){
      addPierRail(-19.0, side*6.82, -14.8, side*6.82);
      addPierRail( -9.2, side*6.82,  18.0, side*6.82);
      // Landward flank rails on either side of the 4.8 m approach walkway
      addPierRail(-19.0, side*2.38, -19.0, side*6.82);
    }
    // Seaward end edge
    addPierRail(18.0, -6.82, 18.0, 6.82);
  }

  // (c) 1909 EDWARDIAN CAST-IRON ARCHED CANOPY PAVILION (12 bents = 11 bays × 3.10 m = 34.10 m, width 9.00 m!)
  {
    const nBays=11, bayS=3.10;
    const sStart=-nBays*bayS/2; // -17.05..+17.05 m (34.10 m column span inside 36.36 m roof eaves!)
    const halfW=4.50;           // 9.00 m column-free clear central span inside 10.45 m roof eaves!
    const archY=Y.bpColTop-1.10; // springing line of curved spandrel arches (y = 5.97 -> 7.21 m)

    // 12 structural bents: 24 outer columns (12 per long side) + 22 longitudinal lacy spandrel arches + 12 curved interior arch trusses!
    for(let i=0;i<=nBays;i++){
      const s=sStart+i*bayS;
      for(const side of [-1,1]){
        const cp=bpPt(s, side*halfW, Y.pierDeck);
        placeBpCol(body,cp[0],cp[1],cp[2],Y.bpColTop-Y.pierDeck);
      }
      // Longitudinal arched cast-iron filigree spandrel bracket spanning each of the 11 side bays
      if(i<nBays){
        const sm=s+bayS/2;
        for(const side of [-1,1]){
          const ap=bpPt(sm, side*halfW, archY);
          placeBpArch(body,ap[0],ap[1],ap[2],bayS,bpAngle,1.0);
        }
      }

      // Open-web curved Edwardian steel arch roof truss spanning the 9.0 m column-free interior vault (bp_inside.jpg!)
      // Only inside the gable-roof main span (bents i = 1..10, clamped strictly below the hipped roof surface — zero roof poking!)
      if(i>=1&&i<=nBays-1){
        const gableS=12.90, rS1=18.18;
        // Hip ceiling clearance cap at station s so end bents i=1,10 tuck cleanly under the curved hip slope!
        const hipCap=(Math.abs(s)<=gableS)?99.0:(Y.bpEaves-0.12+1.98*Math.pow(Math.max(0,(rS1-Math.abs(s))/(rS1-gableS)),1.55)-0.28);
        const trPts=far?5:10;
        for(let t=0;t<trPts;t++){
          const w0=-halfW+(2*halfW)*(t/trPts), w1=-halfW+(2*halfW)*((t+1)/trPts);
          const f0=1-(w0/halfW)*(w0/halfW), f1=1-(w1/halfW)*(w1/halfW);
          const yL0=Math.min(hipCap-0.25, Y.bpColTop-0.30+2.15*Math.pow(Math.max(0,f0),0.65));
          const yL1=Math.min(hipCap-0.25, Y.bpColTop-0.30+2.15*Math.pow(Math.max(0,f1),0.65));
          const yU0=Math.min(hipCap, Y.bpEaves-0.22+(Y.bpRidge-Y.bpEaves-0.55)*(1-Math.abs(w0)/halfW));
          const yU1=Math.min(hipCap, Y.bpEaves-0.22+(Y.bpRidge-Y.bpEaves-0.55)*(1-Math.abs(w1)/halfW));
          beam(roof,bpIron,bpPt(s,w0,yL0),bpPt(s,w1,yL1),0.09,0.11);
          if(!far){
            beam(roof,bpIron,bpPt(s,w0,yU0),bpPt(s,w1,yU1),0.08,0.09);
            if(t>0&&t<trPts&&yU0-yL0>0.12) beam(roof,bpIron,bpPt(s,w0,yL0),bpPt(s,w0,yU0),0.05,0.05);
          }
        }
      }
    }

    // Both Gable Ends (s = sStart & s = -sStart): 2 intermediate portal columns at w = ±1.70 m + 3 lacy spandrel arches across!
    const endW=[-halfW, -1.70, 1.70, halfW];
    for(const endS of [sStart, -sStart]){
      for(const w of [-1.70, 1.70]){
        const cp=bpPt(endS, w, Y.pierDeck);
        placeBpCol(body,cp[0],cp[1],cp[2],Y.bpColTop-Y.pierDeck);
      }
      for(let k=0;k<3;k++){
        const wm=(endW[k]+endW[k+1])/2;
        const wsp=endW[k+1]-endW[k];
        const ap=bpPt(endS, wm, archY);
        placeBpArch(body,ap[0],ap[1],ap[2],wsp,bpAngle+pi/2,1.0);
      }
    }

    // Continuous dark cast-iron eaves fascia beam & gutter framing the entire canopy perimeter
    for(const side of [-1,1]){
      const fp=bpPt(0, side*(halfW+0.05), Y.bpColTop+0.20);
      box(roof,bpIron,fp[0],fp[1],fp[2],nBays*bayS+0.8,0.28,0.24,bpAngle);
    }
    for(const endS of [sStart, -sStart]){
      const fp=bpPt(endS, 0, Y.bpColTop+0.20);
      box(roof,bpIron,fp[0],fp[1],fp[2],0.24,0.28,halfW*2+0.4,bpAngle);
    }

    // Sweeping Concave-Curved Chinese-Edwardian Dutch-Gable (歇山頂) Canopy Roof (17.jpg, 19.jpg, 21.jpg!)
    // Exact OSM roof footprint: length = 36.36 m (s ∈ [-18.18, +18.18]), width = 10.45 m (w ∈ [-5.225, +5.225])!
    const rS0=-18.18, rS1=18.18, rW=5.225;
    const gableS=12.90; // upper Dutch gable peaks sit at s = ±12.90 m (ridge length = 25.80 m!)
    const yEave=Y.bpEaves-0.12, yBreak=Y.bpEaves+1.98, yRidge=Y.bpRidge;

    // Lower concave-flared sweeping hipped skirt (from wide eaves yEave up to upper gable base yBreak)
    const skirtSteps=far?2:6;
    for(let k=0;k<skirtSteps;k++){
      const t0=k/skirtSteps, t1=(k+1)/skirtSteps;
      // Graceful upturned concave Chinese-Edwardian eave curve
      const y0=yEave+(yBreak-yEave)*Math.pow(t0,1.55);
      const y1=yEave+(yBreak-yEave)*Math.pow(t1,1.55);
      const sA0=rS0+(-gableS-rS0)*t0, sB0=rS1+(gableS-rS1)*t0;
      const sA1=rS0+(-gableS-rS0)*t1, sB1=rS1+(gableS-rS1)*t1;
      const w0=rW+(2.55-rW)*t0, w1=rW+(2.55-rW)*t1;
      // 4 slopes (NE, SW, landward hip, seaward hip) + warm honey timber ceiling underside
      const quadRoof=(a,b,c,d)=>{
        face(roof,bpRoofMat,a,b,c,d);
        if(!far) face(roof,bpCeiling,[a[0],a[1]-0.16,a[2]],[d[0],d[1]-0.16,d[2]],[c[0],c[1]-0.16,c[2]],[b[0],b[1]-0.16,b[2]]);
      };
      quadRoof(bpPt(sA0,w0,y0), bpPt(sB0,w0,y0), bpPt(sB1,w1,y1), bpPt(sA1,w1,y1));
      quadRoof(bpPt(sB0,-w0,y0),bpPt(sA0,-w0,y0),bpPt(sA1,-w1,y1),bpPt(sB1,-w1,y1));
      quadRoof(bpPt(sA0,-w0,y0),bpPt(sA0,w0,y0), bpPt(sA1,w1,y1), bpPt(sA1,-w1,y1));
      quadRoof(bpPt(sB0,w0,y0), bpPt(sB0,-w0,y0),bpPt(sB1,-w1,y1),bpPt(sB1,w1,y1));
      // Raised charcoal hip ridge ribs curving gracefully up the 4 corners!
      for(const [ss0,ww0,ss1,ww1] of [[sA0,w0,sA1,w1],[sA0,-w0,sA1,-w1],[sB0,w0,sB1,w1],[sB0,-w0,sB1,-w1]])
        beam(roof,bpIron,bpPt(ss0,ww0,y0+0.07),bpPt(ss1,ww1,y1+0.07),0.20,0.16);
    }
    // Upper steeper double-pitched gable roof (from yBreak up to main ridge yRidge)
    const uNE0=bpPt(-gableS,2.55,yBreak), uNE1=bpPt(gableS,2.55,yBreak);
    const uSW0=bpPt(-gableS,-2.55,yBreak),uSW1=bpPt(gableS,-2.55,yBreak);
    const rP0=bpPt(-gableS,0,yRidge),     rP1=bpPt(gableS,0,yRidge);
    face(roof,bpRoofMat,uNE0,uNE1,rP1,rP0);
    face(roof,bpRoofMat,uSW1,uSW0,rP0,rP1);
    if(!far){
      face(roof,bpCeiling,[uNE0[0],uNE0[1]-0.16,uNE0[2]],[rP0[0],rP0[1]-0.16,rP0[2]],[rP1[0],rP1[1]-0.16,rP1[2]],[uNE1[0],uNE1[1]-0.16,uNE1[2]]);
      face(roof,bpCeiling,[uSW1[0],uSW1[1]-0.16,uSW1[2]],[rP1[0],rP1[1]-0.16,rP1[2]],[rP0[0],rP0[1]-0.16,rP0[2]],[uSW0[0],uSW0[1]-0.16,uSW0[2]]);
    }
    // Triangular recessed plastered/grey Dutch gable infill panels at BOTH ends (outer face + sealed warm timber inner face!)
    face(roof,graniteDark,uSW0,uNE0,rP0);
    face(roof,graniteDark,uNE1,uSW1,rP1);
    // Seal both Dutch gables cleanly from inside the pier pavilion with warm honey-ochre timber triangles (zero sky bleed!)
    const gIn=gableS-0.14;
    face(roof,bpCeiling,bpPt(-gIn,2.62,yBreak-0.22),bpPt(-gIn,-2.62,yBreak-0.22),bpPt(-gIn,0,yRidge-0.14));
    face(roof,bpCeiling,bpPt( gIn,-2.62,yBreak-0.22),bpPt( gIn,2.62,yBreak-0.22),bpPt( gIn,0,yRidge-0.14));
    // Bold dark gable bargeboards & main ridge spine
    beam(roof,bpIron,rP0,rP1,0.24,0.24);
    for(const [a,b] of [[uSW0,rP0],[uNE0,rP0],[uNE1,rP1],[uSW1,rP1]]) beam(roof,bpIron,a,b,0.18,0.18);
    // Moulded upturned eaves fascia border all around
    for(const [a,b] of [[bpPt(rS0,rW,yEave),bpPt(rS1,rW,yEave)],[bpPt(rS0,-rW,yEave),bpPt(rS1,-rW,yEave)],
                        [bpPt(rS0,-rW,yEave),bpPt(rS0,rW,yEave)],[bpPt(rS1,-rW,yEave),bpPt(rS1,rW,yEave)]])
      beam(roof,bpIron,a,b,0.22,0.24);

    // Twin tall slender vertical white-silver lightning finial spires rising from both gable peaks (17.jpg, 19.jpg, 21.jpg!)
    for(const endS of [-gableS, gableS]){
      const sp=bpPt(endS,0,yRidge);
      tube(roof,steelLight,sp[0],sp[1]+(Y.bpSpire-yRidge)/2,sp[2],0.036,Y.bpSpire-yRidge,0.014,8);
      tube(roof,bpIron,sp[0],sp[1]+0.16,sp[2],0.095,0.32,0.06,8);
    }
  }

  // ============================================================================
  // 3. STANLEY WATERFRONT PROMENADE, GRANITE BOULDER RIPRAP, PALMS & STANLEY BAY WATER
  // ============================================================================

  // (a) Waterfront granite stone promenade terrace & NE viewing bastion (landsd_ortho_z20.png, mh_front_full.jpg!)
  const promPoly=[
    [-46.0,-16.5],[41.5,-16.5],[45.0,15.5],[36.5,24.8],[27.0,22.5],
    [16.0,21.5],[-29.5,21.5],[-33.5,27.8],[-41.5,21.5],[-48.5,14.5]
  ];
  slab(ground,promPave,promPoly,Y.prom-0.65,0.65);
  // Concrete seawall retaining fascia below promenade edge down to boulder toe (Y = 0.0..3.45 m)
  slab(ground,concreteDark,promPoly,0.0,Y.prom-0.65);

  // Decorative dark charcoal granite promenade grid runner bands (15.jpg, landsd_ortho_z20.png)
  if(!far){
    for(let gx=-30;gx<=34;gx+=8.0) box(ground,promDark,gx,Y.prom+0.015,15.8,0.48,0.03,9.6);
    for(const gz of [13.2, 17.5, 20.6]) box(ground,promDark,0,Y.prom+0.015,gz,66.0,0.03,0.48);
  }
  // Promenade seawall low parapet & stainless coastal railing along the Stanley Bay front (mh_front_full.jpg!)
  const seaEdgePts=[[42.5,15.5],[36.2,24.4],[27.0,22.2],[16.0,21.2],[-29.2,21.2],[-33.2,26.8]];
  for(let i=0;i<seaEdgePts.length-1;i++){
    const se=edge(seaEdgePts[i],seaEdgePts[i+1]);
    se.panel(ground,graniteTrim,0,Y.prom+0.26,0,se.w+0.2,0.52,0.44);
    se.panel(ground,steelLight,0,Y.prom+0.96,0,se.w,0.055,0.055);
    if(!far){
      se.panel(ground,steelLight,0,Y.prom+0.72,0,se.w,0.03,0.03);
      const np=Math.max(2,Math.round(se.w/2.4));
      for(let k=0;k<=np;k++) se.panel(ground,steelLight,-se.w/2+se.w*k/np,Y.prom+0.74,0,0.045,0.48,0.045);
    }
  }

  // (b) Natural Hong Kong Coastal Granite Boulder Riprap Seawall Revetment (landsd_ortho_z20.png, mh_front_full.jpg, bp_dec2017.jpg!)
  //     Sloped rocky rubble core embankment underneath + multi-tone angular cleft granite armor boulders (ZERO hollow water gaps!)
  {
    const rng=hk.rng(18462007);
    const rockProxy=new T.DodecahedronGeometry(1,0);
    const rockMats=[boulderMat,boulderMid,boulderWarm];
    const putRock=(x,y,z,sx,sy,sz,ry,mi=0)=>{
      // Keep Blake Pier approach corridor & entrance gateway 100% clear of protruding rocks!
      const dx=x-bpOrigin[0], dz=z-bpOrigin[1];
      const ps=dx*uL[0]+dz*uL[1], pw=dx*uW[0]+dz*uW[1];
      if(ps>-64.5 && ps<-16.0 && Math.abs(pw)<5.6) return;
      const m=rockMats[mi%3];
      if(fine) fine.addBoulder(ground,m,x,y,z,sx,sy,sz,ry);
      else emit(ground,m,rockProxy,x,y,z,sx*0.85,sy*0.72,sz*0.85,ry);
    };
    // Solid stepped rocky rubble core submerged cleanly beneath the boulder armor bank (no straight flat edge exposed!)
    slab(ground,rockBedMat,[
      [-55,16.5],[-48,20.5],[-33,27.0],[-29,21.2],[16,21.2],[28,22.2],[36,24.4],
      [35,28.5],[24,29.5],[12,29.5],[-22,31.5],[-38,37.0],[-52,35.0],[-58,24.5]
    ],0.0,1.95);
    slab(ground,rockBedMat,[
      [-52,18.5],[-31,26.0],[33,24.2],[31,26.2],[-24,27.2],[-43,31.0],[-53,22.5]
    ],1.65,1.05);

    // Dense staggered tiers of angular cleft Hong Kong granite boulders in 3 natural granite mineral shades
    const nRows=far?2:5;
    for(let row=0;row<nRows;row++){
      const f=row/(nRows-1);
      const stepX=far?4.2:2.15;
      for(let x=-53;x<=35;x+=stepX){
        const capeBulge=Math.exp(-Math.pow((x+33)/15,2))*8.0;
        const zBase=21.2+capeBulge+f*11.2+(rng()-0.5)*1.6;
        const yBase=3.35*(1-f)+0.45+(rng()-0.5)*0.40;
        const sc=1.35+rng()*1.05+(f*0.35);
        putRock(x+(rng()-0.5)*1.2, yBase, zBase, sc*(0.95+rng()*0.40), sc*(0.68+rng()*0.32), sc*(0.90+rng()*0.38), rng()*pi*2, Math.floor(rng()*3));
      }
    }
    // Iconic dramatic coastal granite boulders jutting NE of Blake Pier's approach bridge (bp_dec2017.jpg & landsd_ortho_z20.png!)
    const capeRocks=[
      [-47, 2.3, 39.0, 3.2, 2.1, 2.8, 2],[-52, 1.9, 42.8, 3.6, 2.4, 3.1, 0],
      [-56, 1.4, 46.2, 2.9, 1.7, 2.5, 1],[-43, 1.8, 41.2, 2.8, 1.9, 2.4, 1],
      [-50, 1.2, 35.0, 2.6, 1.7, 2.3, 2],[-58, 1.2, 40.5, 2.7, 1.6, 2.3, 0],
      [-54, 2.3, 15.2, 2.6, 1.8, 2.3, 1],[-60, 1.7, 18.8, 2.9, 1.9, 2.5, 2],
      [-64, 1.2, 23.0, 2.7, 1.6, 2.4, 0],[-57, 1.5, 27.5, 2.5, 1.7, 2.2, 1]
    ];
    for(const [rx,ry,rz,sx,sy,sz,mi] of capeRocks) putRock(rx,ry,rz,sx,sy,sz,rng()*pi*2,mi);
  }

  // (c) Ma Hang Park Organic Wooded Coastal Headland Slope on West/SW Side (-Z, softly terraced & rocky shoreline!)
  const hillPoly=[
    [-52.0,-26.5],[34.0,-26.5],[40.5,-16.5],[-46.0,-16.5],[-48.5,14.5],[-58.0,10.5],[-60.0,-14.0]
  ];
  slab(ground,rockBedMat,hillPoly,0.0,1.90);
  slab(ground,hillGreen,[
    [-50.5,-25.0],[33.0,-25.0],[40.0,-16.5],[-46.0,-16.5],[-48.0,13.5],[-56.0,9.5],[-57.5,-13.0]
  ],1.85,Y.prom-1.60);
  // Higher wooded hillside terrace behind the West Ma Hang Park footbridge abutment (Z < -20)
  slab(ground,hillGreen,[[-46,-25.0],[24,-25.0],[24,-20.2],[-42,-20.2]],Y.prom,5.2);

  // (d) Verified Stanley Waterfront Arching Palms, Banyan Tree & Lush Headland Woodland
  //     Graceful 3-segment curved arching royal/fan palm fronds (15.jpg, mh_beach.jpg!)
  const frondSeg=new T.BoxGeometry(0.46,0.04,1.25);
  const frondTip=new T.BoxGeometry(0.28,0.03,1.15);
  function palmTree(x,y,z,h){
    tube(ground,palmBark,x,y+h/2,z,0.20,h,0.12,8);
    // Subtle dark-green crownshaft collar at top of trunk
    tube(ground,palmLeaf,x,y+h-0.45,z,0.15,0.95,0.13,8);
    const nFronds=far?6:11;
    for(let k=0;k<nFronds;k++){
      const a=k*2*pi/nFronds+(x*0.37);
      const ca=Math.sin(a), sa=Math.cos(a);
      const tier=k%2;
      const fm=tier?palmLeafLit:palmLeaf;
      // Inner rising frond segment
      const p1=-0.28+tier*0.24;
      emit(ground,fm,frondSeg,x+ca*0.72,y+h+0.12-tier*0.18,z+sa*0.72,1,1,1,new T.Quaternion().setFromEuler(new T.Euler(p1,a,0,"YXZ")));
      // Mid arching frond segment
      const p2=0.18+tier*0.28;
      emit(ground,fm,frondSeg,x+ca*1.75,y+h+0.02-tier*0.42,z+sa*1.75,0.92,1,1,new T.Quaternion().setFromEuler(new T.Euler(p2,a,0,"YXZ")));
      // Drooping outer feather tip
      if(!far){
        const p3=0.68+tier*0.22;
        emit(ground,fm,frondTip,x+ca*2.58,y+h-0.55-tier*0.58,z+sa*2.58,0.85,1,1,new T.Quaternion().setFromEuler(new T.Euler(p3,a,0,"YXZ")));
      }
    }
  }
  // Tall coastal palms lining the East promenade north & south of the grand staircase (NE corner kept open matching 15.jpg!)
  for(const [px,pz,ph] of [
    [22.5,17.8,9.8],[19.5,18.2,9.2],[16.8,17.6,8.6],
    [-19.5,17.8,9.0],[-22.5,18.2,8.4],[-25.5,17.6,8.8]
  ]) palmTree(px,Y.prom,pz,ph);

  // Iconic large spreading waterfront banyan tree near SE promenade (landsd_ortho_z20.png, mh_2026_both.jpg!)
  tree(ground,-15.5,Y.prom,19.4,10.2);

  // Dense lush Ma Hang Park woodland canopy softening the entire West & SW headland embankment
  for(const [tx,ty,tz,th] of [
    [-38.0,Y.prom, 4.0, 9.5],[-43.5,Y.prom,-2.5,10.8],[-48.5,Y.prom, 5.5, 9.2],
    [-46.0,Y.prom,-12.0,11.2],[-52.0,Y.prom,-8.0,10.0],[-36.0,Y.prom,-15.5, 9.8],
    [-38.0,Y.prom+5.0,-22.5,10.8],[-26.0,Y.prom+5.0,-22.8,11.2],[-14.0,Y.prom+5.0,-23.0,10.8],
    [ -3.0,Y.prom+5.0,-23.2,11.0],[ 10.0,Y.prom+5.0,-22.5,10.4],[ 20.0,Y.prom+5.0,-22.2,10.0],
    [ 34.5,Y.prom,-14.5, 9.4],[ 28.5,Y.prom,-20.5, 9.8]
  ]) tree(ground,tx,ty,tz,th);

  // (e) Sparkling Stanley Bay Coastal Water Plane (Y = 0.0 m; tightly framed so sheet.png stays crisp & zoomed in!)
  {
    const seaGeo=new T.PlaneGeometry(190,155);
    seaGeo.rotateX(-pi/2);
    const seaMesh=new T.Mesh(seaGeo,seaMat);
    seaMesh.position.set(-34,Y.sea+0.02,28);
    seaMesh.receiveShadow=true;
    waterG.add(seaMesh);
    waterG.visible=!staticMap;
  }

  // ============================================================================
  // 4. NIGHT VIEW ARCHITECTURAL FLOODLIGHTING (mh_2025_dec.jpg, mh_2026_aug.jpg!)
  // ============================================================================
  const nightGroup=new T.Group();
  nightGroup.name="murray-house_night_glow";
  nightGroup.visible=false;
  body.add(nightGroup);
  // Warm golden colonial floodlight glow inside Murray House 1/F & 2/F verandas & G/F arcade portals
  // Seated flush against the recessed central 3-bay atrium wall (z=4.62) whenever |mx| < 5.8!
  for(let i=0;i<eastCols.length-1;i++){
    const mx=(eastCols[i]+eastCols[i+1])/2;
    if(mx<coreX0+0.8||mx>coreX1-0.8) continue;
    const gz=Math.abs(mx)<5.8?4.62:coreZ1+0.12;
    box(nightGroup,nightGlowMat,mx,Y.podium+1.55,gz,1.65,2.50,0.04);
    box(nightGroup,nightGlowMat,mx,Y.f1Deck+1.85,gz,1.72,2.85,0.04);
    box(nightGroup,nightGlowMat,mx,Y.f2Deck+1.85,gz,1.72,2.80,0.04);
  }
  // North end glowing verandas
  for(let j=0;j<endCols.length-1;j++){
    const mz=(endCols[j]+endCols[j+1])/2;
    if(mz<coreZ0+0.8||mz>coreZ1-0.8) continue;
    box(nightGroup,nightGlowMat,coreX1+0.12,Y.f1Deck+1.85,mz,0.04,2.85,1.65);
    box(nightGroup,nightGlowMat,coreX1+0.12,Y.f2Deck+1.85,mz,0.04,2.80,1.65);
  }
  // Subtle warm downlight glow under Blake Pier's arched iron pavilion ridge (strictly inside gable main span!)
  for(const s of [-10.5,-5.25,0.0,5.25,10.5]){
    const gp=bpPt(s,0,Y.bpRidge-1.6);
    box(nightGroup,nightGlowMat,gp[0],gp[1],gp[2],2.2,0.12,1.2,bpAngle);
  }

  if(fine) fine.addSiteDetails();

  // ============================================================================
  // 5. CURATED VIEWER CAMERA PRESETS (all 9 registered views in landmark.json)
  // ============================================================================
  const views={
    orbit:{
      target:[-32, 9.2, 22],
      theta:0.58,phi:1.10,distance:138,fieldOfView:34,
      mobile:{target:[-36, 9.0, 26],theta:0.42,phi:1.08,distance:168,fieldOfView:36}
    },
    waterfront:{
      target:[0, 11.8, 8.0],
      theta:0.12,phi:1.42,distance:68,fieldOfView:38
    },
    staircase:{
      target:[2.5, 9.5, 13.5],
      theta:0.46,phi:1.40,distance:32,fieldOfView:40
    },
    north:{
      target:[22.5, 11.2, 6.5],
      theta:0.86,phi:1.42,distance:38,fieldOfView:40
    },
    pier:{
      target:[-86.5, 6.2, 55.5],
      theta:0.55,phi:1.38,distance:46,fieldOfView:38
    },
    "pier-inside":{
      target:[-89.5, 5.5, 57.5],
      theta:bpAngle-pi/2,phi:1.52,distance:21,fieldOfView:48
    },
    "pier-entry":{
      target:[-42.0, 5.8, 25.0],
      theta:bpAngle-pi/2-0.06,phi:1.49,distance:13.2,fieldOfView:50
    },
    roof:{
      target:[-24, 15.0, 14.0],
      theta:0.48,phi:0.68,distance:118,fieldOfView:36
    },
    night:{
      target:[22.0, 11.5, 8.5],
      theta:0.78,phi:1.42,distance:44,fieldOfView:40,
      lightScale:[0.22,0.27,0.40],exposure:1.05,
      note:"赤柱海濱夜色 · 暖光映照美利樓柱廊與卜公碼頭"
    }
  };

  const root=done(views);
  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    nightGroup.visible=isNight;
    nightGlowMat.emissiveIntensity=isNight?0.95:0.0;
    warmGlow.emissiveIntensity=isNight?1.35:0.55;
    waterG.visible=!staticMap;
    if(hk.strength) hk.strength.value=isNight?0.18:1.0;
  };
  return root;
};
