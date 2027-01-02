// 美利樓及赤柱卜公碼頭 · Murray House (1846 / rebuilt 2000) & Blake Pier at Stanley (1900 / 1909 canopy / 2007)
// Local metres with heading = -86.08° (OSM way/96843417, way/155231234, way/1232203248):
//   +Z faces  94° E (Stanley Bay waterfront, East 17-bay colonnade, grand staircase & granite riprap)
//   -Z faces 274° W (Ma Hang Park wooded hillside & 2/F cable-stayed footbridge)
//   +X faces   4° N (Stanley Plaza forecourt & NE granite steps / heritage sign)
//   -X faces 184° S (Wooded headland & Blake Pier projecting SSE into Stanley Bay)
// Vertical datum: Y = 0.00 m is Stanley Bay sea waterline; Blake Pier deck = 3.95 m; promenade = 4.10 m; podium = 4.80 m.
window.buildMurrayHouse=detail=>{
  const kit=window.makeLandmarkParts("murray-house",detail);
  const {T,far,hk,pi,glass,metal,mat,box,tube,beam,face,slab,edge,emit,body,base,roof,ground,done}=kit;
  const onMap=far||hk.atlas;

  // Dedicated scenery water group (planar reflective sea in viewer; on MapLibre map the basemap ocean shows directly)
  const waterG=new T.Group();
  waterG.name="murray-house_water";
  kit.root.add(waterG);

  // Palette calibrated to 2021–2026 dated photos (01.jpg 2025-02 cool weathered grey-beige granite; 38.jpg & 36.jpg warm beige boulders)
  const graniteAshlar=mat(0xa09f99,.90,.02);      // cool weathered grey-beige Hong Kong granite ashlar (01.jpg!)
  const graniteCol=mat(0x9b9a94,.88,.02);         // weathered grey-beige granite columns & urns (01.jpg, 32.jpg!)
  const graniteTrim=mat(0xa3a29c,.88,.02);        // weathered grey-beige granite cornices, steps & chimneys
  const graniteDark=mat(0x73736e,.90,.03);
  const plasterWall=mat(0xdad5ca,.88,.01);        // soft warm-cream interior plaster (never glaring white)
  const plasterVault=mat(0xddd8ce,.84,.01);       // vaulted G/F colonnade ceiling plaster (30.jpg)
  const verandaSoffit=mat(0x7c7a74,.88,.01);      // authentic shadowed warm-grey 1/F & 2/F veranda ceiling soffit (01.jpg!)
  const mahogany=mat(0x462218,.58,.05);
  const frameBrown=mat(0x322017,.62,.05);         // deep dark walnut-brown veranda French window timber framing (01.jpg!)
  const timberDark=mat(0x251711,.66,.05);
  const ironDark=mat(0x222628,.44,.40);
  const tileRoof=mat(0x50453d,.86,.02);           // weathered dark grey-brown Chinese barrel-tile roof (35.jpg 2026-01, 28.jpg!)
  const tileHip=mat(0x3a3d40,.80,.05);
  const ridgeBuff=mat(0xada699,.80,.02);
  const promPave=mat(0xa19f98,.92,.02);           // cool weathered grey-beige granite promenade (01.jpg, 02.jpg!)
  const promFade=mat(onMap?0x505c61:0xa19f98,.92,.02,{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
  const promDark=mat(0x52575a,.88,.03);
  const checkerFloor=mat(0x8e8d87,.24,.08);       // glossy polished black & grey diamond granite veranda floor (30.jpg, 29.jpg!)
  const bpIron=mat(0x272d2c,.32,.62);             // 1909 satin-painted dark charcoal-bronze cast iron catching sky specular (39.jpg!)
  const bpSteel=mat(0x3e4448,.42,.56);            // dark-grey metallic steel I-beam girders under connecting walkway (21.jpg!)
  const bpRoofMat=mat(0x33383d,.66,.12);          // deep barrel-ribbed dark charcoal Edwardian canopy roof (17.jpg, 21.jpg!)
  const bpGableLight=mat(0xc0c4bc,.82,.02);       // crisp light-grey stone Dutch-gable end triangles (21.jpg, 17.jpg!)
  const bpCeiling=mat(0xdca85c,.74,.02);          // warm sunlit golden-honey wood plank ceiling (39.jpg, 40.jpg!)
  const bpDeck=mat(0xa49c8c,.92,.02);             // warm buff-grey weathered granite pier deck paving (02.jpg, 40.jpg!)
  const bpFender=mat(0x383e42,.86,.05);           // open vertical marine pier piles with tidal weathering (17.jpg, 33.jpg!)
  const bpGranite=mat(0xc2b6a0,.90,.02);          // warm beige speckled granite Blake Pier entrance monoliths (02.jpg!)
  const bpCorridorWall=mat(0xbab09b,.90,.02);     // warm beige fine horizontal-strip granite parapet walls (02.jpg, 38.jpg!)
  const concreteDark=mat(0x5f6466,.92,.02);
  const steelLight=metal(0xc2c8cc,.40);
  const winGlass=glass("windows",0x3a5469,.62,16,1.45);
  winGlass.transparent=true;winGlass.opacity=0.56;winGlass.depthWrite=false;
  const curtainMat=mat(0xb8b3a8,.90,.01);         // full-width softly shaded light-cream pleated sheer curtains behind 1/F & 2/F glazing (01.jpg!)
  const innerRoom=mat(0x1f1b18,.94,.02);          // deep shaded interior depth behind continuous colonnade glazing
  const innerDark=mat(0x181c1f,.94,.02);
  const hillGreen=mat(onMap?0x1f3426:0x2b3e24,.97,.01,{transparent:onMap,depthWrite:!onMap}); // opaque solid hill in viewer, seamless alpha-feathered slope on map
  const hillSkirt=mat(0x2b3e24,.97,.01,{transparent:true,depthWrite:false}); // viewer-only ground-hugging outer grass apron dissolving into backdrop
  const rockBedMat=mat(0x827158,.96,.02);         // shadowed warm granite rubble backing under boulders
  const rockBedFade=mat(0x827158,.96,.02,{transparent:true,depthWrite:false}); // seamlessly fading North embankment nose into Stanley Bay
  // Unified warm beige-tan coastal Hong Kong granite shades (38.jpg 2023-12 & 36.jpg 2021-02 — cohesive warm beige stone family!)
  const rockBuff=mat(0xbca584,.91,.02);
  const rockOchre=mat(0xb59b77,.90,.02);
  const rockPale=mat(0xc2ad8d,.90,.02);
  const rockGrey=mat(0xae9776,.91,.02);
  const rockDark=mat(0xa58e6d,.92,.02);
  const warmGlow=mat(0xfbe2a2,.32,0,{emissive:0xf4c468,emissiveIntensity:0.55});
  const nightGlowMat=mat(0xfde19d,.34,0,{emissive:0xffc45a,emissiveIntensity:0.0});
  const nightDimGlow=mat(0xd6ae68,.40,0,{emissive:0xdba24c,emissiveIntensity:0.0});
  const nightLampGlass=mat(0xf2efe4,.28,0,{emissive:0xffe4a8,emissiveIntensity:0.35});

  // Vertical elevations (metres above Stanley Bay sea waterline Y = 0.00)
  // Blake Pier deck raised to 3.95 m so visible open pile height (~3.65 m) matches cast-iron column height (3.82 m) in 17.jpg & 33.jpg!
  const Y={
    sea:0.00,
    pierDeck:3.95,      // Blake Pier wide pier head deck (matches 17.jpg & 33.jpg open pile height ratio!)
    prom:4.10,          // Stanley Waterfront Promenade stone terrace
    podium:4.80,        // Murray House G/F raised granite podium (5 steps above promenade)
    gfLintel:7.65,      // G/F rectangular doorway lintels (2.85 m tall)
    f1Deck:8.75,        // 1/F Doric colonnade deck & central stair landing
    f1Soffit:12.55,     // 1/F Doric capital top (3.80 m column)
    f2Deck:13.55,       // 2/F Ionic colonnade deck & West Ma Hang Park footbridge level
    f2Soffit:17.30,     // 2/F Ionic capital top (3.75 m column)
    cornice:18.45,      // Monumental classical granite roof cornice
    parapet:19.20,      // Solid granite blocking-course parapet top
    ridge:23.45,        // Weathered dark grey-brown Chinese barrel-tiled hipped roof ridge
    bpColTop:7.77,      // Blake Pier cast-iron column capital top (3.82 m above pierDeck)
    bpEaves:8.42,       // Blake Pier concave canopy eaves lip
    bpRidge:12.00,      // Blake Pier Dutch-gable canopy roof ridge
    bpSpire:13.70       // Twin lightning finial spires at both ends of Blake Pier ridge
  };

  // Exact Murray House footprint (OSM way/96843417: 62.88 m along X × 21.00 m along Z)
  const mhX0=-31.44,mhX1=31.44,mhZ0=-10.50,mhZ1=10.50;
  const mhW=mhX1-mhX0,mhD=mhZ1-mhZ0;
  const projZ=0.62; // central 3-bay pavilion projects +0.62 m proud on East (+Z) & West (-Z)

  // Verified 17-bay (7 + 3 + 7) East & West column X positions (18 columns, 0..17)
  const eastCols=[];
  const cX0=-31.04,cXm0=-5.88,cXm1=5.88,cX1=31.04;
  for(let i=0;i<=7;i++) eastCols.push(cX0+(cXm0-cX0)*i/7);
  eastCols.push(-1.96, 1.96);
  for(let i=0;i<=7;i++) eastCols.push(cXm1+(cX1-cXm1)*i/7);

  // Verified 5-bay short North (+X) & South (-X) column Z positions (6 columns, 0..5 — 26.jpg, 01.jpg, 18.jpg, 38.jpg!)
  const endCols=[];
  for(let j=0;j<=5;j++) endCols.push(-10.10+20.20*j/5);

  // Exact Blake Pier transform from OSM way/155231234 & way/1232203248
  const bpOrigin=[-86.99, 55.91];
  const uL=[-0.8474, 0.5310];
  const uW=[ 0.5310, 0.8474];
  const bpAngle=Math.atan2(-uL[1],uL[0]);
  const bpPt=(s,w,y=0)=>[bpOrigin[0]+s*uL[0]+w*uW[0], y, bpOrigin[1]+s*uL[1]+w*uW[1]];

  // Close-detail helper (ONLY loaded in mapExterior & viewer, ZERO distant leakage!)
  const fine=far?null:window.murrayHouseDetails(kit,{
    onMap,atlas:hk.atlas,
    graniteAshlar,graniteCol,graniteTrim,graniteDark,plasterWall,plasterVault,verandaSoffit,mahogany,frameBrown,timberDark,ironDark,
    tileRoof,tileHip,ridgeBuff,promPave,promFade,promDark,checkerFloor,concreteDark,steelLight,
    bpIron,bpSteel,bpRoofMat,bpGableLight,bpCeiling,bpDeck,bpFender,bpGranite,bpCorridorWall,
    winGlass,curtainMat,innerRoom,
    hillGreen,hillSkirt,rockBedMat,rockBedFade,rockMats:[rockBuff,rockOchre,rockPale,rockGrey,rockDark],
    warmGlow,nightGlowMat,nightDimGlow,nightLampGlass,waterG,Y,
    mhX0,mhX1,mhZ0,mhZ1,eastCols,endCols,bpOrigin,bpAngle,bpPt,uL,uW
  });
  // Lightweight landward alpha fade on distant map model so map.png & map-top.png have zero hard-cut edges too!
  if(far){
    hk.shader(promFade,"mh-far-prom-fade",`
      float fx=1.-smoothstep(39.5,53.5,hkPos.x);
      float fz=1.-smoothstep(22.5,27.5,hkPos.z)*step(35.0,hkPos.x);
      outgoingLight=mix(outgoingLight,vec3(.009,.028,.042),smoothstep(39.0,51.0,hkPos.x)*.96);
      diffuseColor.a*=fx*fz;
    `);
    hk.shader(hillGreen,"mh-far-hill-fade",`
      float fw=smoothstep(-26.0,-17.5,hkPos.z);
      float fn=1.-smoothstep(36.0,46.0,hkPos.x);
      float fs=smoothstep(-56.0,-48.0,hkPos.x);
      outgoingLight=mix(outgoingLight,vec3(.009,.028,.042),(1.-fw*fn*fs)*.96);
      diffuseColor.a*=fw*fn*fs;
    `);
  }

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
    }else if(Math.abs(rotZ)<1e-4){
      box(parent,ironDark,x,y+1.04,z,span,0.08,0.10,rotY);
      box(parent,ironDark,x,y+0.52,z,span,0.88,0.05,rotY);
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

  // Helper: Continuous dark-brown timber-framed floor-to-ceiling French windows + pleated light curtains + top louver transoms (1/F & 2/F, 01.jpg!)
  //         and continuous reddish-mahogany louvered double shutter doors (G/F, 30.jpg!). Non-overlapping layers -> ZERO coplanar flicker!
  function mhBayWall(parent,e,u,yBot,bayW,h,glazed=true,seed=0){
    const yc=yBot+h/2;
    if(glazed){
      // Layer 0 (z = -0.02): deep recessed dark interior room backing (separated 0.08 m from curtains -> ZERO flicker!)
      e.panel(parent,innerRoom,u,yc,-0.02,bayW-0.02,h-0.02,0.03);
      // Layer 1 (z = +0.065): full-width soft light-colored pleated sheer curtains clearly legible behind glass (01.jpg!)
      const mode=Math.abs(Math.round(seed*17+u*3))%5;
      const cw=mode===0?bayW*0.86:mode===1?bayW*0.92:mode===2?bayW*0.78:mode===3?bayW*0.88:bayW*0.72;
      const ox=mode===2?-bayW*0.06:mode===4?bayW*0.08:0;
      e.panel(parent,curtainMat,u+ox,yBot+h*0.39,0.065,cw,h*0.74,0.014);
      // Layer 2 (z = +0.145): large sky-reflecting French glass pane letting light curtains softly show through (01.jpg!)
      e.panel(parent,winGlass,u,yBot+h*0.39,0.145,bayW-0.14,h*0.74,0.014);
      // Layer 3 (z = +0.15): rich dark chestnut-brown timber framing + top horizontal louver transom band (01.jpg!)
      e.panel(parent,frameBrown,u,yBot+h*0.88,0.125,bayW+0.02,h*0.24,0.09);
      if(!far){
        for(let k=0;k<4;k++)
          e.panel(parent,timberDark,u,yBot+h*(0.79+k*0.052),0.175,bayW-0.16,0.024,0.024);
      }
      // Prominent horizontal transom rail, sill, middle muntin & 3-pane vertical dark-brown window mullions
      e.panel(parent,frameBrown,u,yBot+h*0.76,0.155,bayW+0.02,0.095,0.10);
      e.panel(parent,frameBrown,u,yBot+0.08,0.155,bayW+0.02,0.16,0.10);
      e.panel(parent,frameBrown,u,yBot+h*0.38,0.155,bayW-0.12,0.045,0.06);
      for(const du of [-bayW*0.48, -bayW*0.16, bayW*0.16, bayW*0.48])
        e.panel(parent,frameBrown,u+du,yc,0.155,Math.abs(du)>bayW*0.4?0.17:0.085,h,0.10);
    }else{
      // Ground floor full-height reddish-mahogany louvered double shutter doors (30.jpg!)
      const dw=Math.min(bayW-0.68, 2.25);
      e.panel(parent,mahogany,u,yc,0.065,dw,h-0.06,0.08);
      e.panel(parent,timberDark,u,yc,0.088,0.07,h-0.06,0.05);
      for(const s of [-1,1]) e.panel(parent,timberDark,u+s*(dw/2-0.04),yc,0.088,0.09,h,0.09);
      e.panel(parent,timberDark,u,yBot+h-0.05,0.088,dw+0.08,0.10,0.09);
      e.panel(parent,timberDark,u,yBot+h*0.46,0.088,dw-0.06,0.08,0.06);
      if(!far){
        for(let yy=yBot+0.24;yy<yBot+h-0.20;yy+=0.14)
          e.panel(parent,timberDark,u,yy,0.102,dw-0.22,0.028,0.026);
      }
    }
  }

  // ============================================================================
  // 1. MURRAY HOUSE (美利樓, 1846 / RECONSTRUCTED 2000)
  // ============================================================================

  // (a) Raised granite podium + WIDE NE WALKABLE TERRACE & 5 DIAGONALLY 45°-CHAMFERED STEPS JOINING URN BALUSTRADE (01.jpg!)
  //     Non-overlapping podium & step tiers -> ZERO coplanar flicker!
  box(base,graniteAshlar,0,Y.prom+(Y.podium-Y.prom)/2,0,mhW,Y.podium-Y.prom,mhD);
  // Narrow outer plinth collars strictly outside the NE terrace zone (x < 16.67 on East; South/West/NW collars)
  box(base,graniteAshlar,(-32.04+16.66)/2,Y.prom+(Y.podium-Y.prom)/2,mhZ1+0.30,16.66+32.04,Y.podium-Y.prom,0.60);
  box(base,graniteAshlar,0,Y.prom+(Y.podium-Y.prom)/2,mhZ0-0.30,mhW+1.20,Y.podium-Y.prom,0.60);
  box(base,graniteAshlar,mhX0-0.30,Y.prom+(Y.podium-Y.prom)/2,0,0.60,Y.podium-Y.prom,mhD);
  box(base,graniteAshlar,mhX1+0.30,Y.prom+(Y.podium-Y.prom)/2,(-mhZ1+3.78)/2,0.60,Y.podium-Y.prom,3.78+mhZ1);
  for(const sz of [-1,1])
    box(base,graniteAshlar,0,Y.prom+(Y.podium-Y.prom)/2,sz*(mhZ1+projZ/2+0.60),cXm1-cXm0+1.1,Y.podium-Y.prom,projZ+0.02);

  // Authentic NE Corner Wide Raised Granite Terrace (z = 10.50..13.70, joining urn balustrade at x = 16.68)
  // + 5 diagonally 45°-chamfered steps flaring cleanly out to the NE hydrangea planter front-left corner (01.jpg!)
  {
    const addPolyTier=(poly,y0,y1,m)=>{
      const pts=poly.map(([x,z])=>new T.Vector2(x,z));
      for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts,[]))
        face(base,m,[poly[c][0],y1,poly[c][1]],[poly[b][0],y1,poly[b][1]],[poly[a][0],y1,poly[a][1]]);
      for(let i=0;i<poly.length;i++){
        const [x0,z0]=poly[i], [x1,z1]=poly[(i+1)%poly.length];
        face(base,m,[x0,y0,z0],[x1,y0,z1],[x1,y1,z1],[x0,y1,z0]);
      }
    };
    const sh=0.14;
    // Top walkable terrace platform (y = 4.662..4.80) flush with Murray House podium, 3.20 m deep in front of East wall,
    // chamfered 45° at NE corner and wrapping behind the NE hydrangea planter (x = 33.46, z = 3.80..10.40)!
    const topPoly=[
      [16.68,mhZ1+0.01],[31.45,mhZ1+0.01],[31.45,3.80],[33.45,3.80],
      [33.45,10.40],[33.07,10.40],[29.77,13.70],[16.68,13.70]
    ];
    addPolyTier(topPoly,Y.prom+4*sh+0.002,Y.podium,graniteTrim);
    // 4 stacked non-overlapping 45°-chamfered step tiers beneath topPoly (= 5 crisp equal risers × 0.14 m, 0.44 m treads!)
    // Bottom step meets z=15.46 (aligning flush with 23 plaque pier!) and flares diagonally to (35.56,10.40) at NE hydrangea planter!
    for(let st=0;st<4;st++){
      const y0=Y.prom+st*sh+0.004, y1=Y.prom+(st+1)*sh-0.002;
      const pad=(4-st)*0.44;
      const zOut=13.70+pad;
      const C=43.47+pad*Math.SQRT2;
      const xDiagZ=C-zOut;
      const xDiagPlanter=C-10.40;
      const stepPoly=[
        [16.68,mhZ1+0.01],[31.45,mhZ1+0.01],[31.45,3.80],[33.45,3.80],
        [33.45,10.40],[xDiagPlanter,10.40],[xDiagZ,zOut],[16.68,zOut]
      ];
      addPolyTier(stepPoly,y0,y1,graniteTrim);
    }
  }

  // (b) Veranda glossy dark checkerboard floor decks & shadowed 1/F-2/F soffits / G/F vaulted ceiling (30.jpg, 01.jpg!)
  const verD=3.15;
  const coreX0=mhX0+verD,coreX1=mhX1-verD,coreZ0=mhZ0+verD,coreZ1=mhZ1-verD;
  const glazeX=mhX1-0.90, glazeZ=mhZ1-0.90;
  box(body,checkerFloor,0,Y.podium+0.018,0,mhW-0.2,0.032,mhD-0.2);
  for(const fy of [Y.f1Deck, Y.f2Deck]){
    const isF1=(fy===Y.f1Deck);
    // Clean vertical separation: graniteTrim slab & lip top strictly at fy - 0.02, checkerFloor at fy..fy+0.03 -> ZERO flicker!
    box(body,graniteTrim,0,fy-0.25,0,mhW+0.26,0.46,mhD+0.26);
    box(body,checkerFloor,0,fy+0.015,0,mhW-0.3,0.03,mhD-0.3);
    // G/F corridor keeps bright plasterVault ceiling (30.jpg); 1/F exterior soffit uses shadowed warm-grey verandaSoffit (01.jpg!)
    box(body,isF1?plasterVault:verandaSoffit,0,fy-0.50,0,mhW-0.96,0.04,mhD-0.96);
    box(body,graniteTrim,0,fy-0.09,0,mhW+0.52,0.14,mhD+0.52);
    box(body,graniteDark,0,fy-0.43,0,mhW+0.38,0.09,mhD+0.38);
    for(const sz of [-1,1]){
      const pz=sz*(mhZ1+projZ/2);
      box(body,graniteTrim,0,fy-0.25,pz,cXm1-cXm0+0.96,0.46,projZ+0.36);
      box(body,graniteTrim,0,fy-0.09,pz,cXm1-cXm0+1.16,0.14,projZ+0.56);
    }
  }
  // Sculpted white groin/barrel vault coves inside G/F colonnade corridor (30.jpg!) — 1/F veranda enclosed behind glass (01.jpg)
  if(!far){
    for(const [fy,hV] of [[Y.f1Deck-0.52, 0.44]]){
      for(const sz of [-1,1]){
        const zIn=sz*coreZ1, zOut=sz*(mhZ1-0.84);
        const zMid=(zIn+zOut)/2, spanZ=Math.abs(zOut-zIn);
        box(body,plasterVault,0,fy-hV,zIn+sz*0.12,coreX1-coreX0,0.14,0.24);
        box(body,plasterVault,0,fy-hV,zOut-sz*0.12,coreX1-coreX0,0.14,0.24);
        const r=hV*0.84;
        for(const s of [-1,1]){
          const zA=zMid+s*(spanZ*0.5-0.10), zB=zMid+s*(spanZ*0.24);
          const p0=[coreX0,fy-r,zA], p1=[coreX1,fy-r,zA], p2=[coreX1,fy-0.01,zB], p3=[coreX0,fy-0.01,zB];
          if(s*sz>0) face(body,plasterVault,p0,p1,p2,p3);
          else face(body,plasterVault,p1,p0,p3,p2);
        }
        for(let i=2;i<eastCols.length-2;i++){
          box(body,plasterVault,eastCols[i],fy-0.09,zMid,0.20,0.16,spanZ-0.12);
        }
      }
    }
  }

  // 2/F shadowed veranda ceiling soffit + Monumental classical granite roof entablature & solid parapet (Y = 17.30..19.20 m)
  // Parapet graniteCol ends cleanly at 19.07 strictly below graniteTrim coping (19.09..19.21) -> ZERO 608 m² flicker!
  box(body,verandaSoffit,0,Y.f2Soffit+0.06,0,mhW-0.8,0.12,mhD-0.8);
  box(body,graniteCol,0,Y.f2Soffit+0.55,0,mhW+0.22,0.88,mhD+0.22);
  box(body,graniteTrim,0,Y.cornice-0.15,0,mhW+0.78,0.26,mhD+0.78);
  box(body,graniteTrim,0,Y.cornice+0.06,0,mhW+1.06,0.16,mhD+1.06);
  box(body,graniteCol,0,Y.cornice+0.39,0,mhW+0.28,0.46,mhD+0.28);
  box(body,graniteTrim,0,Y.parapet-0.05,0,mhW+0.48,0.12,mhD+0.48);
  for(const sz of [-1,1]){
    const pz=sz*(mhZ1+projZ/2);
    const pw=cXm1-cXm0+0.96;
    box(body,graniteCol,0,Y.f2Soffit+0.55,pz,pw,0.88,projZ+0.34);
    box(body,graniteTrim,0,Y.cornice-0.15,pz,pw+0.54,0.26,projZ+0.88);
    box(body,graniteTrim,0,Y.cornice+0.06,pz,pw+0.82,0.16,projZ+1.12);
    box(body,graniteCol,0,Y.cornice+0.39,pz,pw+0.08,0.46,projZ+0.38);
    box(body,graniteTrim,0,Y.parapet-0.05,pz,pw+0.26,0.12,projZ+0.56);
  }

  // (c) G/F OPEN VAULTED COLONNADE CORE + 1/F & 2/F CONTINUOUS VERANDA GLAZING RIGHT BEHIND RAILINGS (01.jpg 2025-02!)
  {
    const gfCoreH=Y.f1Deck-0.50-Y.podium;
    const upCoreH=Y.f2Soffit-Y.f1Deck;
    const coreW=coreX1-coreX0, coreD=coreZ1-coreZ0;
    // G/F warm plaster core + dark stone skirting baseboard (keeps full 3.15 m deep open vaulted corridor for 30.jpg!)
    box(body,plasterWall,0,Y.podium+gfCoreH/2,0,coreW,gfCoreH,coreD);
    box(body,graniteDark,0,Y.podium+0.12,0,coreW+0.06,0.24,coreD+0.06);
    // Recessed dark interior room volume cleanly inside veranda glazing (ZERO overlap with mhBayWall!)
    box(body,innerRoom,0,Y.f1Deck+upCoreH/2,0,coreW-0.4,upCoreH-0.1,coreD-0.4);

    // G/F mahogany louvered double shutter doors along recessed interior core
    for(const sz of [-1,1]){
      const eLongGF=sz>0?edge([coreX0,coreZ1],[coreX1,coreZ1]):edge([coreX1,coreZ0],[coreX0,coreZ0]);
      for(let i=0;i<eastCols.length-1;i++){
        const mx=(eastCols[i]+eastCols[i+1])/2;
        if(mx<coreX0+0.6||mx>coreX1-0.6) continue;
        const bayW=eastCols[i+1]-eastCols[i];
        mhBayWall(body,eLongGF,sz>0?mx:-mx,Y.podium,bayW,2.95,false,i);
      }
    }
    for(const sx of [-1,1]){
      const eShortGF=sx>0?edge([coreX1,coreZ1],[coreX1,coreZ0]):edge([coreX0,coreZ0],[coreX0,coreZ1]);
      for(let j=0;j<endCols.length-1;j++){
        const mz=(endCols[j]+endCols[j+1])/2;
        if(mz<coreZ0+0.6||mz>coreZ1-0.6) continue;
        const bayW=endCols[j+1]-endCols[j];
        mhBayWall(body,eShortGF,sx>0?-mz:mz,Y.podium,bayW,2.95,false,j+50);
      }
    }

    // 1/F & 2/F CONTINUOUS DARK-BROWN FRAMED FRENCH WINDOWS & LIGHT PLEATED CURTAINS RIGHT BEHIND RAILINGS (ALL 4 CORNERS!)
    for(const sz of [-1,1]){
      const eWing=sz>0?edge([-glazeX,glazeZ],[glazeX,glazeZ]):edge([glazeX,-glazeZ],[-glazeX,-glazeZ]);
      const eCen=sz>0?edge([-5.88,glazeZ+projZ],[5.88,glazeZ+projZ]):edge([5.88,-(glazeZ+projZ)],[-5.88,-(glazeZ+projZ)]);
      const eRec=sz>0?edge([-5.88,coreZ1],[5.88,coreZ1]):edge([5.88,coreZ0],[-5.88,coreZ0]);
      for(let i=0;i<eastCols.length-1;i++){
        const xA=Math.max(-glazeX,eastCols[i]), xB=Math.min(glazeX,eastCols[i+1]);
        const mx=(xA+xB)/2, bayW=xB-xA;
        if(bayW<0.5) continue;
        const inCen=(i>=7&&i<=9);
        const u=sz>0?mx:-mx;
        // 1/F: central East landing (sz>0, i=7..9) steps back to coreZ1 for staircase entry; ALL other bays sit right behind railings!
        if(inCen&&sz>0){
          mhBayWall(body,eRec,u,Y.f1Deck+0.03,bayW,3.26,true,i+10);
        }else{
          mhBayWall(body,inCen?eCen:eWing,u,Y.f1Deck+0.03,bayW,3.26,true,i+10);
        }
        // 2/F: ALL 17 bays continuous right behind columns & railings!
        mhBayWall(body,inCen?eCen:eWing,u,Y.f2Deck+0.03,bayW,3.24,true,i+30);
      }
      // Return cheeks where central 3-bay landing steps in on 1/F East & steps out on 2/F
      if(sz>0){
        for(const sx of [-1,1]){
          box(body,frameBrown,sx*5.88,Y.f1Deck+1.66,(coreZ1+glazeZ)/2,0.14,3.26,glazeZ-coreZ1);
          box(body,frameBrown,sx*5.88,Y.f2Deck+1.65,glazeZ+projZ/2,0.14,3.24,projZ);
        }
      }else{
        for(const sx of [-1,1]){
          box(body,frameBrown,sx*5.88,Y.f1Deck+1.66,-(glazeZ+projZ/2),0.14,3.26,projZ);
          box(body,frameBrown,sx*5.88,Y.f2Deck+1.65,-(glazeZ+projZ/2),0.14,3.24,projZ);
        }
      }
    }
    // North (+X) & South (-X) ALL 5 bays continuous right behind columns & railings — wrapping cleanly around ALL 4 CORNERS!
    for(const sx of [-1,1]){
      const eEnd=sx>0?edge([glazeX,glazeZ],[glazeX,-glazeZ]):edge([-glazeX,-glazeZ],[-glazeX,glazeZ]);
      for(let j=0;j<endCols.length-1;j++){
        const zA=Math.max(-glazeZ,endCols[j]), zB=Math.min(glazeZ,endCols[j+1]);
        const mz=(zA+zB)/2, bayW=zB-zA;
        if(bayW<0.5) continue;
        const u=sx>0?-mz:mz;
        mhBayWall(body,eEnd,u,Y.f1Deck+0.03,bayW,3.26,true,j+60);
        mhBayWall(body,eEnd,u,Y.f2Deck+0.03,bayW,3.24,true,j+70);
      }
    }
    // Solid dark-brown timber corner posts joining East/West & North/South veranda glazing cleanly at all 4 corners!
    for(const sx of [-1,1]) for(const sz of [-1,1]){
      box(body,frameBrown,sx*(glazeX+0.12),Y.f1Deck+1.66,sz*(glazeZ+0.12),0.26,3.28,0.26);
      box(body,frameBrown,sx*(glazeX+0.12),Y.f2Deck+1.65,sz*(glazeZ+0.12),0.26,3.26,0.26);
    }
  }

  // (d) GROUND FLOOR THICK RUSTICATED GRANITE ASHLAR WALLS, NARROW SQUARE DOORWAYS & MASSIVE CORNER BLOCKS (01.jpg!)
  //     Verified against Exterior_of_Murray_House.jpg (2025-02): doorways (~1.34-1.40 m) are clearly narrower than flanking
  //     thick granite piers (~2.0-2.6 m), with massive ~2.1 m solid granite wall blocks wrapping every building corner!
  const gfH=Y.f1Deck-0.48-Y.podium;
  const lintelH=Y.f1Deck-0.48-Y.gfLintel;
  const doorH=Y.gfLintel-Y.podium;
  const wallT=0.96;

  // East (+Z) & West (-Z) thick G/F granite ashlar walls: 17 narrow doorways framed by wide piers + massive corner wall blocks!
  for(const sz of [-1,1]){
    // Wing openings (7 per wing): center openings neatly under bays, shifting end bays slightly inward for massive ~2.0 m corners
    const wingOpenings=[];
    for(const sgn of [-1,1]){
      for(let k=0;k<7;k++){
        const i0=sgn<0?k:(10+k);
        const bc=(eastCols[i0]+eastCols[i0+1])/2;
        const isEnd=(i0===0||i0===16);
        const cx=bc+(isEnd?(i0===0?0.34:-0.34):0);
        wingOpenings.push([cx-0.67, cx+0.67]);
      }
    }
    wingOpenings.sort((a,b)=>a[0]-b[0]);
    const leftEdge=mhX0, rightEdge=mhX1;
    // Build solid masonry piers on both wings (-31.44..-5.88 and +5.88..+31.44)
    const buildWallSeg=(xA,xB,wz)=>{
      if(xB-xA<0.05) return;
      box(body,graniteAshlar,(xA+xB)/2,Y.podium+doorH/2,wz,xB-xA,doorH,wallT);
    };
    const wzWing=sz*(mhZ1-wallT/2);
    // South wing (-31.44 .. -5.88)
    let cur=leftEdge;
    for(const [oa,ob] of wingOpenings.slice(0,7)){ buildWallSeg(cur,oa,wzWing); cur=ob; }
    buildWallSeg(cur,cXm0+0.64,wzWing);
    // North wing (+5.88 .. +31.44)
    cur=cXm1-0.64;
    for(const [oa,ob] of wingOpenings.slice(7)){ buildWallSeg(cur,oa,wzWing); cur=ob; }
    buildWallSeg(cur,rightEdge,wzWing);
    // Continuous flat-arch lintel course above wing openings
    box(body,graniteAshlar,(leftEdge+cXm0)/2,Y.gfLintel+lintelH/2,wzWing,cXm0-leftEdge+0.12,lintelH,wallT);
    box(body,graniteAshlar,(cXm1+rightEdge)/2,Y.gfLintel+lintelH/2,wzWing,rightEdge-cXm1+0.12,lintelH,wallT);

    // Central projecting 3-bay pavilion (x = -6.52 .. +6.52, projecting +0.62 m proud)
    const wzCen=sz*(mhZ1-wallT/2+projZ);
    const cenOpens=[[-3.92-0.78,-3.92+0.78],[-0.78,0.78],[3.92-0.78,3.92+0.78]];
    cur=cXm0-0.64;
    for(const [oa,ob] of cenOpens){ buildWallSeg(cur,oa,wzCen); cur=ob; }
    buildWallSeg(cur,cXm1+0.64,wzCen);
    box(body,graniteAshlar,0,Y.gfLintel+lintelH/2,wzCen,cXm1-cXm0+1.28,lintelH,wallT);
    // Solid granite return cheeks tying central pavilion cleanly back to wings
    for(const sx of [-1,1])
      box(body,graniteAshlar,sx*(cXm1+0.34),Y.podium+gfH/2,sz*(mhZ1-wallT/2+projZ/2),0.68,gfH,projZ+wallT);
  }
  // North (+X) & South (-X) thick G/F granite ashlar walls: 5 narrow doorways framed by wide piers + massive ~2.18 m solid corners!
  for(const sx of [-1,1]){
    const wx=sx*(mhX1-wallT/2);
    const shortOpens=[];
    for(let j=0;j<5;j++){
      const bc=(endCols[j]+endCols[j+1])/2;
      const isEnd=(j===0||j===4);
      const cz=bc+(isEnd?(j===0?0.40:-0.40):0);
      shortOpens.push([cz-0.70, cz+0.70]);
    }
    let cur=mhZ0;
    for(const [oa,ob] of shortOpens){
      box(body,graniteAshlar,wx,Y.podium+doorH/2,(cur+oa)/2,wallT,doorH,oa-cur);
      cur=ob;
    }
    box(body,graniteAshlar,wx,Y.podium+doorH/2,(cur+mhZ1)/2,wallT,doorH,mhZ1-cur);
    box(body,graniteAshlar,wx,Y.gfLintel+lintelH/2,0,wallT,lintelH,mhD);
  }

  // (e) 1/F DORIC & 2/F 4-WAY IONIC COLONNADES + GEOMETRIC X-LATTICE RAILINGS (17 × 5 BAYS!)
  for(const sz of [-1,1]){
    for(let i=0;i<eastCols.length;i++){
      const x=eastCols[i];
      const inCenter=(i>=7&&i<=10);
      const cz=sz*(mhZ1-0.42+(inCenter?projZ:0));
      placeDoric(body,graniteCol,x,Y.f1Deck,cz,1.0,Y.f1Soffit-Y.f1Deck);
      placeIonic(body,graniteCol,x,Y.f2Deck,cz,1.0,Y.f2Soffit-Y.f2Deck);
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
        if(!(sz>0&&bayInCenter)) placeRailing(body,bx,Y.f1Deck,rz,span,0);
        if(!(sz<0&&i===9)) placeRailing(body,bx,Y.f2Deck,rz,span,0);
      }
    }
  }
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

  // (f) WEATHERED DARK GREY-BROWN CONCAVE CHINESE BARREL-TILED HIPPED ROOF, EAVES GUTTER & 8 CHIMNEYS (28.jpg, 35.jpg!)
  {
    const rx0=mhX0+0.95,rx1=mhX1-0.95,rz0=mhZ0+0.95,rz1=mhZ1-0.95;
    const ridgeX0=rx0+9.8,ridgeX1=rx1-9.8;
    const yBase=Y.parapet-0.38, yTop=Y.ridge;
    const strips=far?2:7;
    const pt=u=>yBase+(yTop-yBase)*Math.pow(u,1.28);
    for(let k=0;k<strips;k++){
      const u0=k/strips, u1=(k+1)/strips;
      const y0=pt(u0), y1=pt(u1);
      const ex0=rx0+(ridgeX0-rx0)*u0, ex1=rx1+(ridgeX1-rx1)*u0;
      const fx0=rx0+(ridgeX0-rx0)*u1, fx1=rx1+(ridgeX1-rx1)*u1;
      const ez0=rz0*(1-u0), ez1=rz1*(1-u0);
      const fz0=rz0*(1-u1), fz1=rz1*(1-u1);
      face(roof,tileRoof,[ex0,y0,ez1],[ex1,y0,ez1],[fx1,y1,fz1],[fx0,y1,fz1]);
      face(roof,tileRoof,[ex1,y0,ez0],[ex0,y0,ez0],[fx0,y1,fz0],[fx1,y1,fz0]);
      face(roof,tileRoof,[ex1,y0,ez1],[ex1,y0,ez0],[fx1,y1,fz0],[fx1,y1,fz1]);
      face(roof,tileRoof,[ex0,y0,ez0],[ex0,y0,ez1],[fx0,y1,fz1],[fx0,y1,fz0]);
      beam(roof,tileHip,[ex0,y0+0.05,ez1],[fx0,y1+0.05,fz1],0.32,0.18);
      beam(roof,tileHip,[ex1,y0+0.05,ez1],[fx1,y1+0.05,fz1],0.32,0.18);
      beam(roof,tileHip,[ex0,y0+0.05,ez0],[fx0,y1+0.05,fz0],0.32,0.18);
      beam(roof,tileHip,[ex1,y0+0.05,ez0],[fx1,y1+0.05,fz0],0.32,0.18);
    }
    beam(roof,ridgeBuff,[ridgeX0,yTop+0.06,0],[ridgeX1,yTop+0.06,0],0.38,0.28);
    // Dark charcoal-grey perimeter eaves gutter tray inside parapet (28.jpg, 26.jpg!)
    box(roof,tileHip,0,yBase+0.02,rz1+0.26,mhW-1.2,0.16,0.42);
    box(roof,tileHip,0,yBase+0.02,rz0-0.26,mhW-1.2,0.16,0.42);
    box(roof,tileHip,rx1+0.26,yBase+0.02,0,0.42,0.16,mhD-1.2);
    box(roof,tileHip,rx0-0.26,yBase+0.02,0,0.42,0.16,mhD-1.2);
    box(roof,graniteDark,0,yBase-0.06,0,mhW-0.4,0.14,mhD-0.4);
  }
  for(const cx of [-16.6, -9.8, 9.8, 16.6]){
    for(const cz of [-2.15, 2.15]) placeChimney(roof,cx,Y.ridge-1.35,cz,0);
  }

  // (g) GRAND EAST WATERFRONT DOUBLE IMPERIAL STAIRCASE, 7-BALUSTER VASE TERRACE, URNS & 6 MONUMENT COLUMNS
  {
    const landX0=-6.25, landX1=6.25, landW=landX1-landX0;
    const landZ0=mhZ1+projZ, landZ1=mhZ1+4.55, landD=landZ1-landZ0;
    const landZC=(landZ0+landZ1)/2;
    const landH=Y.f1Deck-Y.prom;
    box(base,graniteTrim,0,Y.f1Deck-0.25,landZC,landW+0.36,0.46,landD+0.36);
    box(base,checkerFloor,0,Y.f1Deck+0.015,landZC,landW-0.2,0.03,landD-0.2);
    const lDoorH=2.85;
    for(const px of [-5.80, -1.96, 1.96, 5.80])
      box(base,graniteAshlar,px,Y.podium+lDoorH/2,landZ1-0.38,1.15,lDoorH,0.76);
    box(base,graniteAshlar,0,Y.podium+lDoorH+(Y.f1Deck-0.48-Y.podium-lDoorH)/2,landZ1-0.38,landW,Y.f1Deck-0.48-Y.podium-lDoorH,0.76);
    for(const sx of [-1,1])
      box(base,graniteAshlar,sx*(landX1-0.38),Y.prom+landH/2,landZC,0.76,landH,landD);
    for(let k=0;k<3;k++) placeRailing(base,-3.92+k*3.92,Y.f1Deck,landZ1-0.16,3.78,0);

    const flightLen=8.90, stairW=2.95, stairZ=landZC+0.35;
    const nSteps=far?8:22;
    for(const sx of [-1,1]){
      const xTop=sx*landX1, xBot=sx*(landX1+flightLen);
      const yTop=Y.f1Deck, yBot=Y.podium;
      for(let s=0;s<nSteps;s++){
        const f0=s/nSteps, f1=(s+1)/nSteps;
        const stepX=xTop+(xBot-xTop)*((f0+f1)/2);
        const stepY=yTop+(yBot-yTop)*f1;
        const stepH=stepY-Y.prom;
        if(stepH>0.10) box(base,graniteAshlar,stepX,Y.prom+(stepH-0.08)/2,stairZ,flightLen/nSteps+0.06,stepH-0.08,stairW);
        box(base,graniteTrim,stepX,stepY-0.035,stairZ,flightLen/nSteps+0.12,0.07,stairW+0.14);
      }
      const slopeAng=Math.atan2(yBot-yTop,flightLen)*(sx>0?1:-1);
      const diagLen=Math.hypot(flightLen,yTop-yBot);
      for(const dz of [-stairW/2+0.12, stairW/2-0.12]){
        if(far){
          beam(base,ironDark,[xTop,yTop+1.02,stairZ+dz],[xBot,yBot+1.02,stairZ+dz],0.09,0.09);
        }else{
          for(let seg=0;seg<3;seg++){
            const sf=(seg+0.5)/3;
            const px=xTop+(xBot-xTop)*sf, py=yTop+(yBot-yTop)*sf-0.14;
            placeRailing(base,px,py,stairZ+dz,diagLen/3+0.04,0,slopeAng);
          }
        }
        box(base,ironDark,xTop,yTop+0.56,stairZ+dz,0.12,1.12,0.12);
        box(base,ironDark,xBot,yBot+0.56,stairZ+dz,0.12,1.12,0.12);
      }

      // Granite balustrade low terrace wall with 7 finely turned classical vase balusters & fluted urns (32.jpg!)
      const bPierX=sx*(landX1+flightLen+1.0);
      box(base,graniteAshlar,bPierX,Y.prom+0.88,landZ1+0.02,1.05,1.76,1.10);
      placeUrn(base,bPierX,Y.prom+1.76,landZ1+0.02,1.05);
      box(base,graniteAshlar,bPierX,Y.prom+0.88,landZ1-3.10,1.05,1.76,1.10);
      placeUrn(base,bPierX,Y.prom+1.76,landZ1-3.10,1.05);
      box(base,graniteTrim,bPierX,Y.prom+1.52,landZ1-1.54,0.34,0.16,2.20);
      box(base,graniteTrim,bPierX,Y.prom+0.68,landZ1-1.54,0.34,0.18,2.20);
      if(!far){
        for(let bi=0;bi<7;bi++){
          const bz=landZ1-0.66-bi*0.292;
          if(fine) fine.addVaseBaluster(base,graniteCol,bPierX,Y.prom+0.77,bz,0.67);
          else tube(base,graniteCol,bPierX,Y.prom+1.10,bz,0.085,0.68,0.068,8);
        }
      }
      box(base,graniteAshlar,sx*10.4,Y.prom+0.80,landZ1+0.90,0.92,1.60,0.92);
      placeUrn(base,sx*10.4,Y.prom+1.60,landZ1+0.90,0.92);
    }

    // 6 Freestanding Original 1846 Heritage Granite Columns lined along central East waterfront terrace (28.jpg)
    for(const colX of [-11.5, -8.5, -5.5, -2.5, 0.5, 3.5]){
      const colZ=mhZ1+7.6;
      box(base,graniteAshlar,colX,Y.prom+0.42,colZ,0.92,0.84,0.92);
      placeIonic(base,graniteCol,colX,Y.prom+0.84,colZ,0.98,3.85);
    }
    box(base,graniteTrim,-2.0,Y.prom+0.96,mhZ1+7.6,29.0,0.14,0.36);
    box(base,graniteAshlar,-2.0,Y.prom+0.44,mhZ1+7.6,29.0,0.88,0.28);
  }

  // (h) West Side (-Z) Elevated Ma Hang Park Cable-Stayed Footbridge embedded cleanly INTO solid wooded hillside (26.jpg, 319°!)
  {
    const fbX=3.2, fbZ0=mhZ0-projZ, fbZ1=-20.6, fbW=3.4;
    const fbLen=Math.abs(fbZ1-fbZ0), fbZC=(fbZ0+fbZ1)/2;
    box(body,steelLight,fbX,Y.f2Deck-0.22,fbZC,fbW,0.44,fbLen);
    for(const sx of [-fbW/2+0.08, fbW/2-0.08]){
      box(body,ironDark,fbX+sx,Y.f2Deck+1.05,fbZC,0.08,0.08,fbLen);
      box(body,ironDark,fbX+sx,Y.f2Deck+0.52,fbZC,0.04,0.92,fbLen);
    }
    const mastZ=-18.8;
    for(const sx of [-1.85, 1.85]){
      tube(body,steelLight,fbX+sx,Y.prom+7.5,mastZ,0.16,15.0,0.12,10);
      beam(body,steelLight,[fbX+sx,Y.prom+14.8,mastZ],[fbX+sx,Y.f2Deck+0.2,fbZ0-1.5],0.05,0.05);
      beam(body,steelLight,[fbX+sx,Y.prom+14.8,mastZ],[fbX+sx,Y.f2Deck+0.2,fbZ0-5.0],0.05,0.05);
    }
    box(body,steelLight,fbX,Y.prom+14.6,mastZ,3.8,0.18,0.18);
    // Dressed granite hillside abutment landing solidly inside the wooded embankment (ZERO mid-water concrete dock!)
    box(body,graniteAshlar,fbX,(Y.prom+Y.f2Deck)/2,-21.4,4.6,Y.f2Deck-Y.prom+1.4,2.4);
    box(body,graniteTrim,fbX,Y.f2Deck-0.18,-21.4,4.9,0.36,2.7);
    box(body,graniteAshlar,fbX,Y.f2Deck+0.54,-22.5,4.6,1.08,0.28);
    for(const sx of [-2.16, 2.16])
      box(body,graniteAshlar,fbX+sx,Y.f2Deck+0.54,-21.4,0.28,1.08,2.4);
  }

  // White colonial naval yardarm flagpole at SE corner beside Murray House (28.jpg, 36.jpg, 38.jpg)
  {
    const fx=-34.2, fz=mhZ1+2.2;
    box(ground,graniteAshlar,fx,Y.prom+0.35,fz,0.85,0.70,0.85);
    tube(ground,plasterWall,fx,Y.prom+8.2,fz,0.12,15.4,0.055,10);
    box(ground,plasterWall,fx,Y.prom+11.2,fz,4.4,0.075,0.075);
    const truck=new T.Mesh(new T.SphereGeometry(0.14,8,6),warmGlow);
    truck.position.set(fx,Y.prom+15.95,fz);
    ground.add(truck);
  }

  // ============================================================================
  // 2. BLAKE PIER AT STANLEY (赤柱卜公碼頭, 1900 / 1909 CANOPY / 2007)
  // ============================================================================

  // (a) Gently Sloping Approach Pier Walkway, Detailed Steel I-Beams & Carved 4-Slot Granite Walls (s = -59.5..-19.2 m)
  {
    const s0=-59.5, sMid=-39.2, s1=-19.2;
    const walkW=4.80;
    const nSeg=far?4:10;
    for(let k=0;k<nSeg;k++){
      const sa=s0+(s1-s0)*(k/nSeg), sb=s0+(s1-s0)*((k+1)/nSeg);
      const sm=(sa+sb)/2, segL=sb-sa;
      const ym=(Y.prom+0.05)+(Y.pierDeck-(Y.prom+0.05))*((sm-s0)/(s1-s0));
      const p=bpPt(sm,0,ym-0.25);
      // Deck slab cleanly above promenade plane (ZERO coplanar flicker with promPave!)
      box(base,bpDeck,p[0],p[1],p[2],segL+0.12,0.50,walkW,bpAngle);
      if(sm>sMid){
        for(const side of [-1,1]){
          // Detailed dark-grey metallic steel I-beam girder under connecting walkway (top flange, recessed web, bottom flange — 21.jpg, 139°!)
          const gTop=bpPt(sm,side*1.98,ym-0.54);
          const gWeb=bpPt(sm,side*1.98,ym-0.88);
          const gBot=bpPt(sm,side*1.98,ym-1.22);
          box(base,bpSteel,gTop[0],gTop[1],gTop[2],segL+0.14,0.10,0.40,bpAngle);
          box(base,bpSteel,gWeb[0],gWeb[1],gWeb[2],segL+0.14,0.60,0.16,bpAngle);
          box(base,bpSteel,gBot[0],gBot[1],gBot[2],segL+0.14,0.10,0.40,bpAngle);
          if(!far){
            const stf=bpPt(sa,side*1.98,ym-0.88);
            box(base,bpSteel,stf[0],stf[1],stf[2],0.08,0.60,0.36,bpAngle);
          }
          // 5-bar dark steel bridge railing
          const rp=bpPt(sm,side*(walkW/2-0.14),ym+1.06);
          box(base,bpIron,rp[0],rp[1],rp[2],segL+0.06,0.06,0.06,bpAngle);
          if(!far){
            for(const rh of [0.24,0.48,0.72,0.92]){
              const rb=bpPt(sm,side*(walkW/2-0.14),ym+rh);
              box(base,bpIron,rb[0],rb[1],rb[2],segL+0.04,0.028,0.028,bpAngle);
            }
          }
          const postP=bpPt(sa,side*(walkW/2-0.14),ym+0.55);
          box(base,bpIron,postP[0],postP[1],postP[2],0.06,1.10,0.06,bpAngle);
        }
        // Transverse steel floor cross-beams beneath open bridge span
        if(!far){
          const xb=bpPt(sm,0,ym-0.82);
          box(base,bpSteel,xb[0],xb[1],xb[2],0.22,0.42,3.80,bpAngle);
        }
      }
    }
    // Pair of slim open twin cylindrical piers supporting the open connecting walkway (21.jpg!)
    for(const sp of [-34.5, -26.5]){
      const yp=Y.prom+(Y.pierDeck-Y.prom)*((sp-s0)/(s1-s0));
      for(const sw of [-1.65, 1.65]){
        const cp=bpPt(sp,sw,(yp-1.2)/2-0.15);
        tube(base,concreteDark,cp[0],cp[1],cp[2],0.34,yp-0.95,0.36,10);
      }
      const cap=bpPt(sp,0,yp-1.10);
      box(base,concreteDark,cap[0],cap[1],cap[2],0.75,0.48,4.10,bpAngle);
    }

    // Twin Horizontally-Coursed Speckled Granite Entrance Monoliths & TRUE CARVED 4-SLOT Corridor Parapet Walls (02.jpg, 33.jpg, 38.jpg!)
    for(const side of [-1,1]){
      const mH=2.85;
      const mp=bpPt(-59.4, side*4.35, Y.prom+mH/2-2.15);
      box(base,bpGranite,mp[0],mp[1],mp[2],3.30,mH+4.30,3.60,bpAngle);
      const capP=bpPt(-59.4, side*4.35, Y.prom+mH+0.048);
      box(base,graniteTrim,capP[0],capP[1],capP[2],3.46,0.09,3.76,bpAngle);

      // Corridor parapet wall from s = -57.8 to -39.2 with 4 REAL OPEN PASS-THROUGH VERTICAL SLOTS (38.jpg, 33.jpg, 184°!)
      const wOff=side*(walkW/2+0.42);
      const yTop=Y.prom+1.32;
      if(far){
        const wp=bpPt(-48.5,wOff,yTop/2);
        box(base,bpCorridorWall,wp[0],wp[1],wp[2],18.6,yTop,0.84,bpAngle);
      }else{
        const slotY0=Y.prom-0.55, slotY1=Y.prom+1.02;
        // Solid lower wall beneath slots (y = 0..slotY0) & continuous lintel band above slots (y = slotY1..yTop)
        const pLow=bpPt(-48.5,wOff,slotY0/2);
        box(base,bpCorridorWall,pLow[0],pLow[1],pLow[2],18.6,slotY0,0.84,bpAngle);
        const pHi=bpPt(-48.5,wOff,(slotY1+yTop)/2);
        box(base,bpCorridorWall,pHi[0],pHi[1],pHi[2],18.6,yTop-slotY1,0.84,bpAngle);
        // Solid pier segments leaving 4 crisp OPEN pass-through vertical slots (width 0.38 m, height 1.57 m — 38.jpg, 33.jpg!)
        const segs=[[-57.8,-47.19],[-46.81,-45.59],[-45.21,-43.99],[-43.61,-42.39],[-42.01,-39.2]];
        for(const [a,b] of segs){
          const pm=bpPt((a+b)/2,wOff,(slotY0+slotY1)/2);
          box(base,bpCorridorWall,pm[0],pm[1],pm[2],b-a,slotY1-slotY0,0.84,bpAngle);
        }
      }
      const wCap=bpPt(-48.5, wOff, yTop+0.04);
      box(base,graniteDark,wCap[0],wCap[1],wCap[2],18.72,0.09,0.92,bpAngle);

      // Interior 3-bar black steel handrail running along the granite corridor parapet walls (02.jpg!)
      const hrY0=Y.prom, hrY1=Y.prom+(Y.pierDeck-Y.prom)*((sMid-s0)/(s1-s0));
      for(const dy of far?[0.98]:[0.38,0.68,0.98]){
        beam(base,bpIron,bpPt(s0+2.5,side*(walkW/2-0.16),hrY0+dy),bpPt(sMid,side*(walkW/2-0.16),hrY1+dy),dy>0.9?0.055:0.032,dy>0.9?0.055:0.032);
      }
      for(let pi2=0;pi2<7;pi2++){
        const ps=s0+3.0+pi2*2.65;
        const py=Y.prom+(Y.pierDeck-Y.prom)*((ps-s0)/(s1-s0));
        const pp=bpPt(ps, side*(walkW/2-0.16), py+0.50);
        box(base,bpIron,pp[0],pp[1],pp[2],0.05,1.00,0.05,bpAngle);
      }
    }
  }

  // (b) Wide Concrete Pier Head (37.4 m × 13.90 m), REAL OPEN CLOSELY-SPACED PILES & OPEN LANDING STEPS (17.jpg, 21.jpg, 33.jpg!)
  {
    const hLen=37.40, hW=13.90, hS=-0.50;
    const dp=bpPt(hS,0,Y.pierDeck-0.28);
    box(body,bpDeck,dp[0],dp[1],dp[2],hLen,0.56,hW,bpAngle);
    box(body,bpIron,dp[0],Y.pierDeck-0.30,dp[2],hLen+0.18,0.48,hW+0.18,bpAngle);
    // Concrete perimeter edge fascia beam beneath deck (keeps underside completely OPEN so sea/sky shine between every pile!)
    for(const side of [-1,1]){
      const fb=bpPt(hS,side*(hW/2-0.35),Y.pierDeck-0.78);
      box(body,concreteDark,fb[0],fb[1],fb[2],hLen-0.4,0.48,0.50,bpAngle);
    }
    for(const endS of [-18.9, 17.9]){
      const fb=bpPt(endS,0,Y.pierDeck-0.78);
      box(body,concreteDark,fb[0],fb[1],fb[2],0.50,0.48,hW-0.4,bpAngle);
    }

    // REAL OPEN INDIVIDUAL PIER PILES — ZERO solid caisson box! Sea & sky shine clearly between piles (17.jpg, 21.jpg, 33.jpg!)
    const pileH=Y.pierDeck-0.15;
    const pileY=pileH/2-0.32;
    const stepP=far?1.45:0.78;
    for(const side of [-1,1]){
      // Closely-spaced perimeter vertical marine fender piles
      for(let s=-18.8;s<=17.8;s+=stepP){
        if(s>-14.8&&s<-9.2) continue;
        const pp=bpPt(s, side*(hW/2-0.20), pileY);
        box(body,bpFender,pp[0],pp[1],pp[2],0.26,pileH+0.42,0.28,bpAngle);
      }
      // Two dark marine horizontal timber/steel bracing walers running across open perimeter piles (17.jpg!)
      for(const wy of [1.55, 3.05]){
        const wp=bpPt(3.0, side*(hW/2-0.06), wy);
        box(body,bpIron,wp[0],wp[1],wp[2],29.6,0.16,0.14,bpAngle);
      }
      // OPEN CONCRETE LANDING STAIRCASE with open individual steps, sloped side stringers & twin stainless handrails (17.jpg!)
      const nLS=far?5:12;
      const sTop=-9.2, sBot=-14.6, yTopS=Y.pierDeck-0.12, yBotS=0.68;
      for(let k=0;k<nLS;k++){
        const f=(k+0.5)/nLS;
        const ls=sTop+(sBot-sTop)*f;
        const ly=yTopS+(yBotS-yTopS)*f;
        const sp=bpPt(ls, side*(hW/2-0.75), ly);
        box(body,concreteDark,sp[0],sp[1],sp[2],0.46,0.16,1.42,bpAngle);
      }
      // Sloped concrete side stringers carrying the open stair treads (open sea visible underneath!)
      for(const dw of [-0.66, 0.66]){
        beam(body,concreteDark,bpPt(sTop,side*(hW/2-0.75)+dw,yTopS-0.14),bpPt(sBot,side*(hW/2-0.75)+dw,yBotS-0.14),0.14,0.28);
      }
      // Lower open water-level concrete landing platform on 2 slim legs
      const lp=bpPt(-15.5, side*(hW/2-0.75), yBotS-0.08);
      box(body,concreteDark,lp[0],lp[1],lp[2],2.0,0.24,1.52,bpAngle);
      for(const ls of [-14.7, -16.2]){
        const leg=bpPt(ls,side*(hW/2-0.75),yBotS/2-0.2);
        box(body,bpFender,leg[0],leg[1],leg[2],0.26,yBotS+0.4,0.26,bpAngle);
      }
    }
    // End perimeter fender piles
    for(const endS of [-19.0, 18.0]){
      for(let w=-hW/2+0.4;w<=hW/2-0.4;w+=stepP){
        const pp=bpPt(endS, w, pileY);
        box(body,bpFender,pp[0],pp[1],pp[2],0.26,pileH+0.42,0.28,bpAngle);
      }
    }
    // Interior structural cylindrical concrete piles & transverse concrete cross-beams (completely open sea between rows!)
    for(let s=-15.5;s<=15.5;s+=4.4){
      const xb=bpPt(s,0,Y.pierDeck-0.76);
      box(body,concreteDark,xb[0],xb[1],xb[2],0.36,0.44,hW-0.8,bpAngle);
      for(const iw of [-4.2, 0.0, 4.2]){
        const ip=bpPt(s,iw,pileY);
        tube(body,bpFender,ip[0],ip[1],ip[2],0.23,pileH+0.35,0.25,far?6:10);
      }
      if(!far){
        const br=bpPt(s,0,1.65);
        box(body,concreteDark,br[0],br[1],br[2],0.22,0.24,9.2,bpAngle);
      }
    }

    // Perimeter 5-bar charcoal steel safety railing all around pier head (40.jpg!)
    const railH=1.08;
    const addPierRail=(sA,wA,sB,wB)=>{
      const pA=bpPt(sA,wA,0), pB=bpPt(sB,wB,0);
      const re=edge([pA[0],pA[2]],[pB[0],pB[2]]);
      re.panel(body,bpIron,0,Y.pierDeck+railH,0,re.w,0.065,0.065);
      if(!far){
        for(const h of [0.22,0.44,0.66,0.88]) re.panel(body,bpIron,0,Y.pierDeck+h,0,re.w,0.028,0.028);
        const np=Math.max(2,Math.round(re.w/1.8));
        for(let i=0;i<=np;i++) re.panel(body,bpIron,-re.w/2+re.w*i/np,Y.pierDeck+railH/2,0,0.052,railH,0.052);
      }
    };
    for(const side of [-1,1]){
      addPierRail(-19.0, side*6.82, -14.8, side*6.82);
      addPierRail( -9.2, side*6.82,  18.0, side*6.82);
      addPierRail(-19.0, side*2.38, -19.0, side*6.82);
    }
    addPierRail(18.0, -6.82, 18.0, 6.82);
  }

  // (c) 1909 EDWARDIAN CAST-IRON ARCHED CANOPY PAVILION (12 bents = 11 bays × 3.10 m = 34.10 m, width 9.00 m)
  {
    const nBays=11, bayS=3.10;
    const sStart=-nBays*bayS/2;
    const halfW=4.50;
    const archY=Y.bpColTop-1.10;

    for(let i=0;i<=nBays;i++){
      const s=sStart+i*bayS;
      for(const side of [-1,1]){
        const cp=bpPt(s, side*halfW, Y.pierDeck);
        placeBpCol(body,cp[0],cp[1],cp[2],Y.bpColTop-Y.pierDeck);
      }
      if(i<nBays){
        const sm=s+bayS/2;
        for(const side of [-1,1]){
          const ap=bpPt(sm, side*halfW, archY);
          placeBpArch(body,ap[0],ap[1],ap[2],bayS,bpAngle,1.0);
        }
      }
      // Sculpted Blender open-web riveted steel roof trusses at bents i = 1..10 (39.jpg, 40.jpg!)
      if(i>=1&&i<=nBays-1){
        const isHipEnd=(i===1||i===nBays-1);
        if(fine){
          const tp=bpPt(s,0,Y.bpColTop);
          fine.addBpTruss(roof,bpIron,tp[0],tp[1],tp[2],bpAngle+pi/2,isHipEnd?0.48:1.0);
        }else{
          const trPts=5, hipCap=Y.bpColTop+(isHipEnd?1.53:99);
          for(let t=0;t<trPts;t++){
            const w0=-halfW+(2*halfW)*(t/trPts), w1=-halfW+(2*halfW)*((t+1)/trPts);
            const f0=1-(w0/halfW)*(w0/halfW), f1=1-(w1/halfW)*(w1/halfW);
            const yL0=Math.min(hipCap,Y.bpColTop-0.30+2.15*Math.pow(Math.max(0,f0),0.65));
            const yL1=Math.min(hipCap,Y.bpColTop-0.30+2.15*Math.pow(Math.max(0,f1),0.65));
            beam(roof,bpIron,bpPt(s,w0,yL0),bpPt(s,w1,yL1),0.09,0.11);
          }
        }
      }
    }

    // Longitudinal cast-iron ceiling purlins & secondary transverse rafters framing golden timber coffers (39.jpg!)
    if(!far){
      const dH=Y.pierDeck-3.25;
      for(const [pw,py] of [[0,10.95+dH],[1.30,10.18+dH],[-1.30,10.18+dH],[2.55,9.44+dH],[-2.55,9.44+dH],[3.65,8.38+dH],[-3.65,8.38+dH]]){
        beam(roof,bpIron,bpPt(-12.6,pw,py),bpPt(12.6,pw,py),0.08,0.10);
      }
      // Mid-bay transverse rafters matching the dense dark iron ceiling grid in 39.jpg
      for(let i=2;i<nBays-2;i++){
        const sm=sStart+(i+0.5)*bayS;
        for(const sgn of [-1,1]){
          beam(roof,bpIron,bpPt(sm,0,10.96+dH),bpPt(sm,sgn*2.55,9.45+dH),0.055,0.065);
          beam(roof,bpIron,bpPt(sm,sgn*2.55,9.45+dH),bpPt(sm,sgn*4.45,7.95+dH),0.055,0.065);
        }
      }
    }

    // Both Gable Ends: 2 intermediate portal columns at w = ±1.70 m + 3 lacy spandrel arches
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

    for(const side of [-1,1]){
      const fp=bpPt(0, side*(halfW+0.05), Y.bpColTop+0.20);
      box(roof,bpIron,fp[0],fp[1],fp[2],nBays*bayS+0.8,0.28,0.24,bpAngle);
    }
    for(const endS of [sStart, -sStart]){
      const fp=bpPt(endS, 0, Y.bpColTop+0.20);
      box(roof,bpIron,fp[0],fp[1],fp[2],0.24,0.28,halfW*2+0.4,bpAngle);
    }

    // Sweeping Concave Chinese-Edwardian Dutch-Gable (歇山頂) Canopy Roof & Light-Grey Gable Triangles (17.jpg, 21.jpg!)
    const rS0=-18.18, rS1=18.18, rW=5.225;
    const gableS=12.45;
    const yEave=Y.bpEaves-0.12, yBreak=Y.bpEaves+1.82, yRidge=Y.bpRidge;

    const skirtSteps=far?2:6;
    for(let k=0;k<skirtSteps;k++){
      const t0=k/skirtSteps, t1=(k+1)/skirtSteps;
      const y0=yEave+(yBreak-yEave)*Math.pow(t0,1.55);
      const y1=yEave+(yBreak-yEave)*Math.pow(t1,1.55);
      const sA0=rS0+(-gableS-rS0)*t0, sB0=rS1+(gableS-rS1)*t0;
      const sA1=rS0+(-gableS-rS0)*t1, sB1=rS1+(gableS-rS1)*t1;
      const w0=rW+(2.75-rW)*t0, w1=rW+(2.75-rW)*t1;
      const quadRoof=(a,b,c,d)=>{
        face(roof,bpRoofMat,a,b,c,d);
        if(!far) face(roof,bpCeiling,[a[0],a[1]-0.16,a[2]],[d[0],d[1]-0.16,d[2]],[c[0],c[1]-0.16,c[2]],[b[0],b[1]-0.16,b[2]]);
      };
      quadRoof(bpPt(sA0,w0,y0), bpPt(sB0,w0,y0), bpPt(sB1,w1,y1), bpPt(sA1,w1,y1));
      quadRoof(bpPt(sB0,-w0,y0),bpPt(sA0,-w0,y0),bpPt(sA1,-w1,y1),bpPt(sB1,-w1,y1));
      quadRoof(bpPt(sA0,-w0,y0),bpPt(sA0,w0,y0), bpPt(sA1,w1,y1), bpPt(sA1,-w1,y1));
      quadRoof(bpPt(sB0,w0,y0), bpPt(sB0,-w0,y0),bpPt(sB1,-w1,y1),bpPt(sB1,w1,y1));
      for(const [ss0,ww0,ss1,ww1] of [[sA0,w0,sA1,w1],[sA0,-w0,sA1,-w1],[sB0,w0,sB1,w1],[sB0,-w0,sB1,-w1]])
        beam(roof,bpIron,bpPt(ss0,ww0,y0+0.07),bpPt(ss1,ww1,y1+0.07),0.22,0.18);
    }
    const uNE0=bpPt(-gableS,2.75,yBreak), uNE1=bpPt(gableS,2.75,yBreak);
    const uSW0=bpPt(-gableS,-2.75,yBreak),uSW1=bpPt(gableS,-2.75,yBreak);
    const rP0=bpPt(-gableS,0,yRidge),     rP1=bpPt(gableS,0,yRidge);
    face(roof,bpRoofMat,uNE0,uNE1,rP1,rP0);
    face(roof,bpRoofMat,uSW1,uSW0,rP0,rP1);
    if(!far){
      face(roof,bpCeiling,[uNE0[0],uNE0[1]-0.16,uNE0[2]],[rP0[0],rP0[1]-0.16,rP0[2]],[rP1[0],rP1[1]-0.16,rP1[2]],[uNE1[0],uNE1[1]-0.16,uNE1[2]]);
      face(roof,bpCeiling,[uSW1[0],uSW1[1]-0.16,uSW1[2]],[rP1[0],rP1[1]-0.16,rP1[2]],[rP0[0],rP0[1]-0.16,rP0[2]],[uSW0[0],uSW0[1]-0.16,uSW0[2]]);
    }
    // Bright light-grey stone Dutch-gable triangular end walls contrasting crisply against dark charcoal roof (21.jpg, 17.jpg!)
    face(roof,bpGableLight,uSW0,uNE0,rP0);
    face(roof,bpGableLight,uNE1,uSW1,rP1);
    const gIn=gableS-0.14;
    face(roof,bpCeiling,bpPt(-gIn,2.72,yBreak-0.20),bpPt(-gIn,-2.72,yBreak-0.20),bpPt(-gIn,0,yRidge-0.14));
    face(roof,bpCeiling,bpPt( gIn,-2.72,yBreak-0.20),bpPt( gIn,2.72,yBreak-0.20),bpPt( gIn,0,yRidge-0.14));
    // Crisp dark ridge beam, gable bargeboards & eaves fascia
    beam(roof,ridgeBuff,rP0,rP1,0.28,0.26);
    for(const [a,b] of [[uSW0,rP0],[uNE0,rP0],[uNE1,rP1],[uSW1,rP1]]) beam(roof,bpIron,a,b,0.22,0.20);
    for(const [a,b] of [[uSW0,uNE0],[uNE1,uSW1]]) beam(roof,bpIron,a,b,0.18,0.16);
    for(const [a,b] of [[bpPt(rS0,rW,yEave),bpPt(rS1,rW,yEave)],[bpPt(rS0,-rW,yEave),bpPt(rS1,-rW,yEave)],
                        [bpPt(rS0,-rW,yEave),bpPt(rS0,rW,yEave)],[bpPt(rS1,-rW,yEave),bpPt(rS1,rW,yEave)]])
      beam(roof,bpIron,a,b,0.22,0.24);

    for(const endS of [-gableS, gableS]){
      const sp=bpPt(endS,0,yRidge);
      tube(roof,steelLight,sp[0],sp[1]+(Y.bpSpire-yRidge)/2,sp[2],0.036,Y.bpSpire-yRidge,0.014,8);
      tube(roof,bpIron,sp[0],sp[1]+0.16,sp[2],0.095,0.32,0.06,8);
    }
  }

  // ============================================================================
  // 3. STANLEY WATERFRONT PROMENADE (FEATHERED LANDWARD EDGES!), ANGULAR GRANITE RIPRAP & WOODLAND
  // ============================================================================

  // (a) Waterfront granite promenade: flat top terrace + SEA-SIDE-ONLY seawall (ZERO thick cut-slab wall on North/West!)
  {
    const promPoly=[
      [-46.0,-15.5],[39.5,-15.5],[39.5,23.2],[36.2,24.4],[27.0,22.2],
      [16.0,21.2],[-29.2,21.2],[-33.2,27.0],[-41.2,21.2],[-48.0,14.5]
    ];
    // Top paved terrace deck ONLY (no vertical slab walls on North +X or West -Z landward sides!)
    const pts=promPoly.map(([x,z])=>new T.Vector2(x,z));
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts,[])){
      face(ground,promPave,[promPoly[c][0],Y.prom,promPoly[c][1]],[promPoly[b][0],Y.prom,promPoly[b][1]],[promPoly[a][0],Y.prom,promPoly[a][1]]);
    }
    // Sea-facing-ONLY concrete seawall & upper stone edge fascia (keeps Stanley Bay sea edge untouched!)
    const seaWallLoop=[[36.2,24.4],[27.0,22.2],[16.0,21.2],[-29.2,21.2],[-33.2,27.0],[-41.2,21.2],[-48.0,14.5]];
    for(let i=0;i<seaWallLoop.length-1;i++){
      const [x0,z0]=seaWallLoop[i], [x1,z1]=seaWallLoop[i+1];
      face(ground,promPave,[x0,Y.prom-0.65,z0],[x1,Y.prom-0.65,z1],[x1,Y.prom,z1],[x0,Y.prom,z0]);
      face(ground,concreteDark,[x0,0.0,z0],[x1,0.0,z1],[x1,Y.prom-0.65,z1],[x0,Y.prom-0.65,z0]);
    }
  }

  // Seamless alpha-faded North (+X) Stanley Plaza continuation apron & West (-Z) wooded slope (BOTH viewer AND map!)
  // Eliminates EVERY thick hard-cut slab edge in Northeast Entry, Night view, Viewer, and Map!
  {
    const apronG=new T.Group();
    apronG.name="studio_only_road_extension";
    ground.add(apronG);
    // North Stanley Plaza paved apron extending smoothly from x = 39.5 out to x = 56.0, fading cleanly to alpha = 0!
    // On map: slopes gently from Y.prom to 0.02; in viewer: stays flat/gently rolled and dissolves cleanly into dark backdrop!
    const yOut=onMap?0.02:(Y.prom-0.85);
    const nRows=5, xA=39.5, xB=56.0;
    for(let i=0;i<nRows;i++){
      const t0=i/nRows, t1=(i+1)/nRows;
      const x0=xA+(xB-xA)*t0, x1=xA+(xB-xA)*t1;
      const y0=Y.prom+(yOut-Y.prom)*Math.pow(t0,1.25);
      const y1=Y.prom+(yOut-Y.prom)*Math.pow(t1,1.25);
      const zS0=23.2+t0*2.4, zS1=23.2+t1*2.4;
      const zN0=-15.5-t0*3.5, zN1=-15.5-t1*3.5;
      face(apronG,promFade,[x0,y0,zN0],[x0,y0,zS0],[x1,y1,zS1],[x1,y1,zN1]);
    }
    // Small triangular wedge closing [39.5, 23.2] -> [36.2, 24.4] -> [44.5, 25.0] seamlessly into North fade
    face(apronG,promFade,[39.5,Y.prom,23.2],[36.2,Y.prom,24.4],[46.0,Y.prom+(yOut-Y.prom)*0.30,25.2]);
  }

  // Feathered Ma Hang Park coastal woodland embankment behind Murray House (-Z West & -X SW):
  // On map: slopes smoothly to y=0.02 & alpha-feathers into basemap. In viewer: 100% solid opaque wooded slope down to ground +
  // flat ground-hugging faded outer grass skirt (studio_only_road_extension) so eye-level 274°/319° is solid & orbit/north melts cleanly!
  if(onMap){
    face(ground,hillGreen,[-46.0,Y.prom,-15.5],[39.5,Y.prom,-15.5],[45.5,0.02,-26.5],[-52.0,0.02,-26.5]);
    face(ground,hillGreen,[-48.0,Y.prom,14.5],[-46.0,Y.prom,-15.5],[-52.0,0.02,-26.5],[-56.5,0.02,11.0]);
  }else{
    const P0=[-46.0,Y.prom,-15.5], P1=[34.5,Y.prom,-15.5], P2=[39.5,Y.prom,-15.5], PSW=[-48.0,Y.prom,14.5];
    const T0=[-45.5,Y.prom+1.75,-18.2], T1=[29.0,Y.prom+1.75,-18.2];
    const R0=[-45.5,Y.prom+1.75,-22.2], R1=[28.0,Y.prom+1.75,-22.2];
    const B0=[-51.5,-0.02,-26.8], B1=[35.5,-0.02,-26.8], B2=[39.5,Y.prom,-15.5];
    const B3=[-53.0,-0.02,-13.0], B4=[-53.0,-0.02,11.5], B5=[-48.0,-0.02,14.5];
    // 100% OPAQUE solid wooded hillside down to ground (ZERO see-through ghosting in 274°/319° eye-level views!)
    face(ground,hillGreen,P0,P1,T1,T0);
    face(ground,hillGreen,T0,T1,R1,R0);
    face(ground,hillGreen,R1,B1,B0,R0);
    face(ground,hillGreen,P1,P2,T1);
    face(ground,hillGreen,P2,R1,T1);
    face(ground,hillGreen,P2,B1,R1);
    face(ground,hillGreen,R0,B0,B3);
    face(ground,hillGreen,T0,R0,B3);
    face(ground,hillGreen,P0,T0,B3);
    face(ground,hillGreen,P0,B3,B4,PSW);
    face(ground,hillGreen,PSW,B4,B5);
    // Ground-hugging alpha-faded outer grass skirt dissolving seamlessly outward into dark viewer backdrop
    const skirtG=new T.Group();
    skirtG.name="studio_only_road_extension";
    ground.add(skirtG);
    const S0=[-59.5,-0.04,-34.5], S1=[43.5,-0.04,-34.5], S2=[46.0,-0.04,-17.5];
    const S3=[-60.5,-0.04,-13.0], S4=[-60.0,-0.04,11.0];
    face(skirtG,hillSkirt,B1,S1,S0,B0);
    face(skirtG,hillSkirt,B2,S2,S1,B1);
    face(skirtG,hillSkirt,B0,S0,S3,B3);
    face(skirtG,hillSkirt,B3,S3,S4,B4);
  }

  // Promenade seawall low granite parapet & brushed stainless coastal railing STRICTLY on sea-facing edges!
  // Starts at [36.2, 24.4] — ZERO nonexistent grey railing across the open North Stanley Plaza forecourt (01.jpg, 18.jpg!)
  const seaEdgePts=[[36.2,24.4],[27.0,22.2],[16.0,21.2],[-29.2,21.2],[-33.2,26.8]];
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
  // Subtle storm-drain concrete culvert outfall nestled mid-revetment (28.jpg!)
  if(!far){
    box(ground,concreteDark,-1.8,1.75,26.2,1.45,1.25,1.60);
    box(ground,innerDark,-1.8,1.68,27.02,0.72,0.78,0.08);
  }

  // (b) SOLID-BACKED DENSE MULTI-SCALE NATURAL GRANITE RIPRAP SEAWALL & CAPE OUTCROPS (38.jpg, 33.jpg, 28.jpg, 21.jpg!)
  //     Continuous sloped granite rubble embankment seals 100% beneath all boulders -> ZERO water gaps, ZERO floating rocks!
  {
    const rng=hk.rng(18462026);
    const farBlock=new T.OctahedronGeometry(1,0);
    const farWedge=new T.TetrahedronGeometry(1,0);
    const rockMats=[rockBuff,rockOchre,rockPale,rockGrey,rockDark];
    const qRot=new T.Quaternion(), eu=new T.Euler();
    const coastZ=x=>21.3+Math.exp(-Math.pow((x+33)/13,2))*7.4+(x>22?(x-22)*0.16:0);
    // Exact seawall polyline Z matching seaWallLoop so rock embankment tucks INSIDE seawall everywhere -> ZERO ground hole at x=-27.2, z=24.5!
    const seawallZ=x=>{
      if(x>=36.2) return 24.4+(x-36.2)*0.15;
      if(x>=27.0) return 22.2+(x-27.0)/(36.2-27.0)*(24.4-22.2);
      if(x>=16.0) return 21.2+(x-16.0)/(27.0-16.0)*(22.2-21.2);
      if(x>=-29.2) return 21.2;
      if(x>=-33.2) return 27.0+(x+33.2)/4.0*(21.2-27.0);
      // Follow Blake Pier NE corridor wall line [-33.2,27.0] -> [-36.5,27.6] -> [-46.0,33.55] so embankment NEVER crosses SW side!
      if(x>=-36.5) return 27.0+(x+33.2)/(-3.3)*0.6;
      return 27.6+(-36.5-x)*0.6269;
    };

    // Continuous sloped granite rubble revetment embankment sealing 100% from seawall & Blake Pier NE wall out into Stanley Bay (x = -46.0..+45.4)
    // seamlessly bridging into BOTH the SW cape headland AND a softly tapering North nose covered in descending boulders (ZERO cut face!)
    {
      const xs=[-46.0,-41.0,-36.5,-33.2,-29.2,-25.5,-21.5,-17.5,-13.5,-9.5,-5.5,-1.5,2.5,6.5,10.5,14.5,16.0,19.8,23.5,27.0,30.2,33.2,36.2];
      for(let i=0;i<xs.length-1;i++){
        const x0=xs[i], x1=xs[i+1];
        const yA0=x0<-36.5?Math.max(2.05,3.25+(x0+36.5)*0.12):3.25;
        const yA1=x1<-36.5?Math.max(2.05,3.25+(x1+36.5)*0.12):3.25;
        const zA0=seawallZ(x0)-0.55, zA1=seawallZ(x1)-0.55;
        const zM0=Math.max(zA0+3.0,coastZ(x0)+5.5), zM1=Math.max(zA1+3.0,coastZ(x1)+5.5);
        const zB0=Math.max(zM0+4.5,coastZ(x0)+11.4), zB1=Math.max(zM1+4.5,coastZ(x1)+11.4);
        face(ground,rockBedMat,[x0,yA0,zA0],[x0,1.45,zM0],[x1,1.45,zM1],[x1,yA1,zA1]);
        face(ground,rockBedMat,[x0,1.45,zM0],[x0,-0.35,zB0],[x1,-0.35,zB1],[x1,1.45,zM1]);
      }
      // Smoothly tapered North embankment nose (x = 36.2 -> 45.4) alpha-fading cleanly into Stanley Bay (ZERO brown cut edge!)
      const nRings=[
        [36.2, 3.25, 1.45, -0.35, seawallZ(36.2)-0.55, coastZ(36.2)+5.5, coastZ(36.2)+11.4],
        [39.5, 2.25, 0.95, -0.35, seawallZ(39.5)-0.45, coastZ(39.5)+4.2, coastZ(39.5)+8.8],
        [42.6, 1.05, 0.35, -0.35, seawallZ(42.6)-0.35, coastZ(42.6)+2.6, coastZ(42.6)+5.6],
        [45.4,-0.35,-0.35, -0.35, seawallZ(45.4)-0.25, seawallZ(45.4)+1.2, seawallZ(45.4)+2.8]
      ];
      for(let i=0;i<nRings.length-1;i++){
        const [x0,yA0,yM0,yB0,zA0,zM0,zB0]=nRings[i];
        const [x1,yA1,yM1,yB1,zA1,zM1,zB1]=nRings[i+1];
        const rm=i===0?rockBedMat:rockBedFade;
        face(ground,rm,[x0,yA0,zA0],[x0,yM0,zM0],[x1,yM1,zM1],[x1,yA1,zA1]);
        face(ground,rm,[x0,yM0,zM0],[x0,yB0,zB0],[x1,yB1,zB1],[x1,yM1,zM1]);
      }
      // Solid sloped granite rubble core mound beneath the NE cape outcrop headland seamlessly meeting East seawall!
      const capeTop=[[-39.0,1.95,33.0],[-51.5,1.95,37.5],[-55.5,1.45,42.5],[-48.5,1.25,44.5],[-38.0,1.35,39.5]];
      const capeBot=[[-36.5,-0.35,31.0],[-53.0,-0.35,34.5],[-60.5,-0.35,41.5],[-52.5,-0.35,48.5],[-36.0,-0.35,42.5]];
      face(ground,rockBedMat,capeTop[0],capeTop[1],capeTop[2],capeTop[3]);
      face(ground,rockBedMat,capeTop[0],capeTop[3],capeTop[4]);
      for(let i=0;i<5;i++){
        const j=(i+1)%5;
        face(ground,rockBedMat,capeTop[i],capeBot[i],capeBot[j],capeTop[j]);
      }
    }

    const putRock=(kind,x,y,z,sx,sy,sz,rx,ry,rz,mi)=>{
      const dx=x-bpOrigin[0], dz=z-bpOrigin[1];
      const ps=dx*uL[0]+dz*uL[1], pw=dx*uW[0]+dz*uW[1];
      // Keep pier walkway & entrance monoliths clear while allowing rocks to pack cleanly beside corridor outer wall!
      if(ps>-62.5 && ps<-15.5 && Math.abs(pw)<(ps<-57.2?6.2:3.55)) return;
      const m=rockMats[mi%rockMats.length];
      eu.set(rx,ry,rz,"YXZ");
      qRot.setFromEuler(eu);
      const safeY=Math.max(y, Math.max(sx,sy,sz)*0.88-1.10);
      if(fine) fine.addRock(ground,kind,m,x,safeY,z,sx,sy,sz,qRot);
      else emit(ground,m,kind===1?farWedge:farBlock,x,safeY,z,sx*0.88,sy*0.72,sz*0.88,qRot);
    };

    // Exact embankment slope elevation helper matching seawallZ..coastZ+11.4 (ZERO floating rocks anywhere!)
    const slopeY=(x,z)=>{
      const zA=seawallZ(x)-0.55, zM=coastZ(x)+5.5, zB=coastZ(x)+11.4;
      const baseH=z<=zM?(3.25-Math.max(0,(z-zA)/Math.max(zM-zA,0.5))*1.80):Math.max(0.18,1.45-((z-zM)/Math.max(zB-zM,0.5))*1.55);
      const nTap=x>36.2?Math.max(0.05,1-(x-36.2)/9.2):1;
      return baseH*nTap;
    };

    // Tier A: Upper inner seawall armor stones — SMALLER densely packed angular warm-beige granite blocks hugging seawall!
    const nCrest=far?24:102;
    for(let i=0;i<nCrest;i++){
      const x=-32.5+68.8*(i/nCrest)+(rng()-0.5)*1.0;
      const z=seawallZ(x)+0.45+rng()*2.6;
      const headBias=Math.max(0,(-20-x)/22);
      const sc=(0.52+rng()*0.40)*(1+headBias*0.36);
      const y=slopeY(x,z)+sc*0.04;
      const kind=rng()<0.52?1:0;
      const cr=rng(), mi=cr<0.32?0:cr<0.58?1:cr<0.78?2:cr<0.92?3:4;
      putRock(kind,x,y,z,sc*(0.90+rng()*0.42),sc*(0.64+rng()*0.34),sc*(0.86+rng()*0.40),(rng()-0.5)*0.68,rng()*pi*2,(rng()-0.5)*0.68,mi);
    }
    // Tier B: Mid-to-lower angular granite riprap slope — densely packed smaller stones behind & north, stepping up toward headland!
    const nMid=far?48:218;
    for(let i=0;i<nMid;i++){
      const x=-34.5+70.5*(i/nMid)+(rng()-0.5)*1.5;
      const frac=0.14+rng()*0.80;
      const zA=seawallZ(x)+0.6, zEnd=coastZ(x)+10.2;
      const z=zA+frac*(zEnd-zA)+(rng()-0.5)*0.9;
      const headBias=Math.max(0,(-16-x)/26)*0.55 + frac*0.35;
      const roll=rng();
      const baseSc=roll<0.40?(0.52+rng()*0.32):roll<0.85?(0.78+rng()*0.42):(1.10+rng()*0.44);
      const sc=baseSc*(0.80+headBias*0.64);
      const y=slopeY(x,z)+sc*0.03;
      const kind=rng()<0.48?1:0;
      const cr=rng(), mi=cr<0.32?0:cr<0.58?1:cr<0.78?2:cr<0.92?3:4;
      putRock(kind,x,y,z,sc*(0.88+rng()*0.44),sc*(0.62+rng()*0.34),sc*(0.84+rng()*0.42),(rng()-0.5)*0.75+frac*0.18,rng()*pi*2,(rng()-0.5)*0.72,mi);
    }
    // Tier C: Waterline tidal angular rocks turning dark yellow-brown near sea level (38.jpg, 36.jpg!)
    const nEdge=far?18:64;
    for(let i=0;i<nEdge;i++){
      const x=-34.0+70.2*(i/nEdge)+(rng()-0.5)*1.5;
      const z=coastZ(x)+9.3+rng()*2.6;
      const headBias=Math.max(0,(-16-x)/26);
      const sc=(0.56+rng()*0.68)*(0.84+headBias*0.64);
      const y=0.28+rng()*0.46;
      const kind=rng()<0.52?1:0;
      putRock(kind,x,y,z,sc*(0.90+rng()*0.44),sc*(0.54+rng()*0.34),sc*(0.86+rng()*0.42),(rng()-0.5)*0.54,rng()*pi*2,(rng()-0.5)*0.54,Math.floor(rng()*5));
    }
    // Dedicated dense boulder packing sealing the SE seawall / Blake Pier entrance corner (x = -38..-16.0, z = 21.6..33.0 — ground-hole fix!)
    // AND cascading boulders covering the tapered North nose (x = 35.0..44.8) stepping naturally down into Stanley Bay (rocks-north fix!)
    if(!far){
      for(let k=0;k<42;k++){
        const inWallPocket=k>=22&&k<30;
        const inInnerGap=k>=30;
        const bx=inWallPocket?(-33.5-rng()*6.5):(inInnerGap?(-33.0+rng()*15.0):(-32.5+rng()*16.5));
        const zLo=inWallPocket?28.5:(seawallZ(bx)+0.35);
        const zHi=inWallPocket?35.0:(inInnerGap?(seawallZ(bx)+5.2):(coastZ(bx)+2.4));
        const bz=zLo+rng()*Math.max(1.2,zHi-zLo);
        const sc=inInnerGap?(0.78+rng()*0.55):(0.72+rng()*0.62);
        putRock(inInnerGap?1:(k%2),bx,slopeY(bx,bz)+0.02,bz,sc*(0.90+rng()*0.38),sc*(0.60+rng()*0.30),sc*(0.86+rng()*0.38),(rng()-0.5)*0.55,rng()*pi*2,(rng()-0.5)*0.55,k%5);
      }
      for(let k=0;k<54;k++){
        const onCrest=k>=40;
        const t=onCrest?((k-40)/13):(k/39);
        const bx=onCrest?(35.4+t*8.4+(rng()-0.5)*0.45):(35.0+t*9.8+(rng()-0.5)*0.65);
        const maxZ=onCrest?(seawallZ(bx)+2.4*(1-t*0.45)):(coastZ(36.2)+10.8*(1-t*0.74));
        const minZ=seawallZ(bx)+(onCrest?-0.05:0.15);
        const bz=minZ+rng()*Math.max(1.0,maxZ-minZ);
        const sc=(onCrest?(0.86-t*0.36):(0.98-t*0.46))*(0.82+rng()*0.36);
        const by=Math.max(0.06,slopeY(bx,bz)*(1-t*0.22)+0.03);
        putRock(onCrest?1:(k%2),bx,by,bz,sc*(0.92+rng()*0.40),sc*(0.58+rng()*0.32),sc*(0.88+rng()*0.40),(rng()-0.5)*0.60,rng()*pi*2,(rng()-0.5)*0.60,k%5);
      }
    }

    // MASSIVE ANGULAR GRANITE BOULDERS CONCENTRATED ON THE HEADLAND POINT jutting into Stanley Bay (38.jpg, 36.jpg!)
    // Dramatic bold angular granite blocks seated deeply in the water at the cape tip, with smaller fractured rubble behind them!
    const capeOutcrops=[
      [-48.0, 1.92, 38.2, 2.55, 1.85, 2.25,  0.14, 0.62, -0.16, 0],
      [-52.6, 1.66, 41.6, 2.85, 1.95, 2.50, -0.16, 2.15,  0.12, 1],
      [-43.2, 1.52, 39.8, 2.35, 1.70, 2.05,  0.18, 4.10, -0.14, 2],
      [-56.4, 1.24, 44.8, 2.30, 1.55, 2.05, -0.12, 1.25,  0.16, 0],
      [-50.4, 1.30, 34.8, 2.20, 1.50, 1.95,  0.14, 3.45, -0.14, 1],
      [-58.4, 1.10, 39.8, 2.35, 1.45, 2.05, -0.14, 5.12,  0.12, 3],
      [-45.8, 0.96, 43.8, 2.05, 1.28, 1.80,  0.18, 0.95,  0.14, 4],
      [-53.8, 0.88, 47.4, 1.90, 1.18, 1.68, -0.12, 2.85, -0.18, 1],
      // Extra prominent seaward headland point boulders matching 38.jpg's bold jutting granite cape!
      [-40.2, 1.25, 37.6, 2.15, 1.45, 1.90,  0.14, 1.95, -0.12, 0],
      [-49.5, 0.98, 46.2, 2.10, 1.25, 1.85, -0.15, 3.70,  0.14, 2],
      // SW rocky headland boulders anchored cleanly beside Blake Pier approach
      [-51.8, 1.35, 13.8, 2.10, 1.45, 1.90,  0.12, 1.72, -0.10, 1],
      [-55.2, 1.05, 16.5, 2.20, 1.35, 1.90, -0.12, 4.42,  0.12, 0],
      [-58.0, 0.88, 20.0, 2.00, 1.22, 1.80,  0.10, 0.35, -0.12, 3],
      [-53.8, 1.00, 22.4, 1.90, 1.25, 1.70, -0.14, 3.12,  0.10, 2],
    ];
    for(const [rx,ry,rz,sx,sy,sz,ax,ay,az,mi] of capeOutcrops){
      putRock(2,rx,ry,rz,sx,sy,sz,ax,ay,az,mi);
    }
    // Angular headland chinking blocks + smaller fractured inner granite stones bridging cape to seawall & Blake Pier wall corner (38.jpg!)
    if(!far){
      for(let k=0;k<78;k++){
        const onSW=k>=64;
        const onCorner=k>=54&&k<64;
        const onBridge=k>=36&&k<54;
        const bx=onSW?(-49.5-rng()*8.8):(onCorner?(-31.0-rng()*9.0):(onBridge?(-34.0-rng()*12.0):(-41.0-rng()*18.5)));
        const bz=onSW?(11.8+rng()*11.0):(onCorner?(25.2+rng()*7.2):(onBridge?(29.5+rng()*10.5):(34.0+rng()*13.0)));
        const by=onSW?(0.45+rng()*0.72):(onCorner?(slopeY(bx,bz)-0.08):(onBridge?(0.62+rng()*1.25):(0.58+rng()*1.30)));
        const sc=onCorner?(0.62+rng()*0.52):(onBridge?(0.55+rng()*0.65):(0.72+rng()*0.92));
        putRock(k%2,bx,by,bz,sc*(0.88+rng()*0.45),sc*(0.58+rng()*0.36),sc*(0.84+rng()*0.42),(rng()-0.5)*0.68,rng()*pi*2,(rng()-0.5)*0.68,k%5);
      }
    }
  }

  // (c) MATURE HONG KONG TREES via OFFICIAL HK_PROPS.tree (far=434 tris, close=Blender trunk + leaf cards!)
  //     1. Tall, full round-crowned SE hero tree reaching 2/F eaves (35.jpg, 38.jpg — NOT squat wide bonsai!)
  //     2. 3 Ma Hang Park headland banyans seated DEEPLY inside the broad wooded hillside plateau (ZERO floating roots at 319°!)
  {
    const P=window.HK_PROPS;
    const banyans=[
      // Tall full round-crowned SE waterfront hero tree rising up to 2/F eaves (verified in 35.jpg, 38.jpg, 26.jpg!)
      {x:-15.6, y:Y.prom-0.18, z:16.2, height:14.7, spread:11.6, form:"dome",      aerialRoots:0.02, lean:0.01, seed:1846},
      // Mature Ma Hang Park coastal woodland banyans sunk -0.55 m into the solid plateau (ZERO dangling roots!)
      {x:-43.5, y:Y.prom-0.35, z:-3.2, height:12.6, spread:15.2, form:"dome",      aerialRoots:0.40, lean:-0.02, seed:2001},
      {x:-21.5, y:onMap?Y.prom*0.50:(Y.prom+1.18), z:-19.2, height:13.2, spread:15.4, form:"spreading", aerialRoots:0.25, lean:0.01, seed:2007},
      {x: 13.5, y:onMap?Y.prom*0.50:(Y.prom+1.18), z:-19.2, height:12.6, spread:14.8, form:"tiered",    aerialRoots:0.25, lean:-0.02, seed:2026}
    ];
    for(const b of banyans){
      const bt=P.tree({species:"banyan",height:b.height,spread:b.spread,form:b.form,aerialRoots:b.aerialRoots,lean:b.lean,seed:b.seed},detail);
      bt.position.set(b.x,b.y,b.z);
      ground.add(bt);
    }
  }

  // Far-tier lightweight canopy proxies ONLY for woodland, north conifers & palms (close renders HK_PROPS.garden + 3D pinnate palms!)
  if(far){
    const crownMat=mat(0x315229,.95,0);
    const coniferMat=mat(0x234122,.94,0);
    const palmMat=mat(0x3f652e,.92,0);
    const barkMat=mat(0x7d766b,.94,0);
    const domeGeo=new T.SphereGeometry(1,8,5,0,pi*2,0,pi*0.65);
    const coneGeo=new T.ConeGeometry(1,1,7,1,true);
    for(const [tx,ty,tz,rx,ry] of [
      [-37,Y.prom,4,4.2,5.5],[-47,Y.prom,6,4.0,5.2],[-46,Y.prom,-12,4.8,6.0],
      [-34,Y.prom+1,-20,4.8,6.2],[-6,Y.prom+1,-20,5.2,6.4],[24,Y.prom+1,-20,4.5,5.8]
    ]){
      emit(ground,crownMat,domeGeo,tx,ty+ry*0.42,tz,rx,ry*0.72,rx,tx);
    }
    // North-wall dark conical conifers (01.jpg, 26.jpg)
    for(const [cx,cz,ch] of [[34.8,1.8,8.6],[35.2,-3.4,9.6],[34.9,-8.4,7.8]]){
      emit(ground,coniferMat,coneGeo,cx,Y.prom+ch/2+0.6,cz,2.0,ch,2.0,cx);
    }
    for(const [px,pz,ph] of [
      [16.2,19.3,9.6],[18.8,19.5,9.1],[21.6,19.1,8.5],[-23.5,19.2,8.4],[-26.8,19.0,7.9],[-40.5,12.2,8.0]
    ]){
      tube(ground,barkMat,px,Y.prom+ph/2,pz,0.16,ph,0.11,6);
      emit(ground,palmMat,coneGeo,px,Y.prom+ph+0.3,pz,2.2,1.5,2.2,px);
    }
  }

  // ============================================================================
  // 4. NIGHT VIEW ARCHITECTURAL FLOODLIGHTING (18.jpg, 41.jpg, 25.jpg!)
  //    Authentic varied lit/dim/unlit window interiors + golden column-base uplighting (ZERO flat yellow grid!)
  // ============================================================================
  const nightGroup=new T.Group();
  nightGroup.name="murray-house_night_glow";
  nightGroup.visible=false;
  body.add(nightGroup);
  for(let i=0;i<eastCols.length-1;i++){
    const mx=(eastCols[i]+eastCols[i+1])/2;
    const h1=(i*7+3)%5, h2=(i*11+2)%5;
    const inCen=(i>=7&&i<=9);
    const z1=inCen?(coreZ1+0.105):(glazeZ+0.105);
    const z2=glazeZ+(inCen?projZ:0)+0.105;
    // Realistic varied interior occupancy between veranda curtains (+0.065) & French glass (+0.145) (18.jpg!)
    if(h1<2) box(nightGroup,h1===0?nightGlowMat:nightDimGlow,mx,Y.f1Deck+1.45,z1,2.45,2.25,0.03);
    if(h2<3) box(nightGroup,h2===0?nightGlowMat:nightDimGlow,mx,Y.f2Deck+1.45,z2,2.45,2.25,0.03);
    if(mx>coreX0+0.6&&mx<coreX1-0.6&&i%3===1) box(nightGroup,nightDimGlow,mx,Y.podium+1.45,coreZ1+0.03,1.45,2.20,0.03);
  }
  for(let j=0;j<endCols.length-1;j++){
    const mz=(endCols[j]+endCols[j+1])/2;
    if(j!==2) box(nightGroup,j%2===0?nightGlowMat:nightDimGlow,glazeX+0.105,Y.f1Deck+1.45,mz,0.03,2.25,2.45);
    if(j!==1) box(nightGroup,j%2===1?nightGlowMat:nightDimGlow,glazeX+0.105,Y.f2Deck+1.45,mz,0.03,2.25,2.45);
  }
  for(const s of [-10.85,-6.50,-2.15,2.15,6.50,10.85]){
    const gp=bpPt(s,0,Y.bpRidge-1.8);
    box(nightGroup,nightGlowMat,gp[0],gp[1],gp[2],1.4,0.10,0.9,bpAngle);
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
      target:[-86.5, 6.8, 55.5],
      theta:0.55,phi:1.38,distance:46,fieldOfView:38
    },
    "pier-inside":{
      target:[-89.5, 6.2, 57.5],
      theta:bpAngle-pi/2,phi:1.52,distance:21,fieldOfView:48
    },
    "pier-entry":{
      target:[-42.0, 6.0, 25.0],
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
    nightGlowMat.emissiveIntensity=isNight?0.48:0.0;
    nightDimGlow.emissiveIntensity=isNight?0.20:0.0;
    warmGlow.emissiveIntensity=isNight?1.35:0.55;
    nightLampGlass.emissiveIntensity=isNight?1.45:0.35;
    waterG.visible=!onMap;
    if(fine) fine.setNight(isNight);
    if(hk.strength) hk.strength.value=isNight?0.18:1.0;
  };
  return root;
};
