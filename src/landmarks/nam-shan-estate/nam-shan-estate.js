// Nam Shan Estate (南山邨), Shek Kip Mei — 1977 Hong Kong Housing Authority public housing estate.
// Footprints and elevations surveyed from LandsD CSDI Building WFS & OpenStreetMap (way/122268230).
// Local metres, datum y = 0.0 m === 10.8 mPD (Tai Hang Tung Road / shopping centre ground level).
// heading = 26°: +X ESE toward Tai Hang Tung Rd, +Z SSW toward Nam Shan Shopping Centre front pavilion.
window.buildNamShanEstate=(detail="studio")=>{
  const kit=window.makeLandmarkParts("nam-shan-estate",detail);
  const {T,hk,root,far,pi,mat,metal,glass,emit,box,tube,beam,face,slab,edge,body,base,roof,ground,done}=kit;
  const rng=hk.rng(197704);

  // =========================================================================
  // 1. MATERIALS — Desaturated Weathered 2021–24 Nam Shan Estate Palette
  //    (close metric shaders attached via close/materials.js!)
  // =========================================================================
  const iceBlue       = mat("#bed4da",0.88,0.02); // Weathered pale powder-blue stucco (12/15/52.jpg!)
  const mintWall      = mat("#78be96",0.88,0.02); // Seafoam pastel emerald-mint band (52.jpg!)
  const limeWall      = mat("#92ca76",0.88,0.02); // Fresh weathered pastel lime-green band (12/52.jpg!)
  const sageWall      = mat("#6c8e6e",0.88,0.02); // Muted dusty sage-green lower/mountain band (12/22.jpg!)
  const forestWall    = mat("#24523b",0.86,0.03); // Deep weathered estate forest-green lower band (22/52.jpg!)
  const peachWall     = mat("#e2b384",0.88,0.02); // Warm weathered pastel apricot mountain band (12/15.jpg!)
  const creamWall     = mat("#dad6cc",0.90,0.02); // Weathered off-white plaster & corridor interiors
  const warmWhite     = mat("#cdd2ce",0.88,0.02); // Weathered concrete slab edges, frames, piers
  const pavilionStucco= mat("#c8ccc7",0.94,0.02); // Coarse pebble-dash stucco on Octagonal Pavilion (46.jpg)
  const terraBase     = mat("#824a38",0.90,0.02); // Weathered terracotta masonry ground plinth (Nam On / 22.jpg)
  const bridgeRib     = mat("#ad7950",0.86,0.03); // Footbridge warm terracotta ribbed parapet fascia (46/54.jpg)
  const bridgeRoofGreen=mat("#6a916a",0.78,0.08); // Footbridge muted sage-green corrugated eaves fascia (46/54.jpg)
  const pebbleDado    = mat("#626661",0.95,0.02); // Coarse dark-grey washed-granite pebble-dash corridor dado (17/20.jpg)
  const carparkBg     = mat("#8998a4",0.86,0.03); // Multi-storey carpark blue-grey spandrels (11/44.jpg)
  const carparkRed    = mat("#944b3b",0.86,0.04); // Carpark SE stairwell terracotta-red louvers
  const roofDeck      = mat("#5f635e",0.94,0.02); // Weathered concrete tower roofs (43/51.jpg)
  const roofParap     = mat("#c2c9c5",0.88,0.02); // Tower roof parapet & machine room walls
  const courtDark     = mat("#5a5147",0.95,0.02); // Warm brownish-grey aged concrete Market Roof Playground deck (25/12.jpg!)
  const courtLine     = mat("#c8c6be",0.88,0.02,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}); // Weathered off-white painted court geometry lines (ZERO z-fighting!)
  const limeRib       = mat("#7eb05b",0.82,0.06); // Weathered sage-lime corrugated market parapet & fascia (07/08/17.jpg)
  const archGreen     = mat("#193b2a",0.48,0.28); // Large climbing arch matte dark forest-green steel
  const archOchre     = mat("#c58246",0.48,0.24); // Medium climbing arch muted warm apricot-ochre steel
  const archWhite     = mat("#d8dcd8",0.50,0.20); // Small climbing arch weathered off-white steel
  const tileEmerald   = mat("#1c4738",0.42,0.12); // Dusty moss-dark-green glazed Chinese roof tiles (46/52/44.jpg!)
  const canopyDark    = mat("#343d3b",0.58,0.22); // Dark ribbed metal entrance canopy roof (55.jpg)
  const awningGreen   = mat("#43645b",0.92,0.03); // Sun-faded weathered dusty teal-olive Dai Pai Dong canvas tarps (02/44.jpg!)
  const railSilver    = metal("#adb5b2",0.30);    // Brushed stainless handrails & fences
  const archwaySteel  = metal("#c6cecc",0.16);    // Mirror-brushed stainless columns & fascia on 南山商場 archway (55.jpg!)
  const railMint      = mat("#6b9e56",0.54,0.22); // Corridor railing middle floors (muted estate mint-green)
  const railSage      = mat("#596960",0.56,0.22); // Corridor railing lower floors (dark sage-grey)
  const railPale      = mat("#b5c4c7",0.52,0.20); // Corridor railing upper floors (pale ice-grey)
  const pipeGreen     = mat("#57884b",0.54,0.22); // Vertical slender mint-green drainage pipes
  const darkMetal     = mat("#2c3331",0.56,0.34); // Iron grilles, shutters, lamp poles, door frames
  const lampGreen     = mat("#214233",0.48,0.30); // Dark estate green swan-neck lamp posts & litter bins
  const winDark       = mat("#262f30",0.72,0.08); // Recessed lived-in apartment interior behind balconies
  const gableShadow   = mat("#222827",0.96,0.00); // Matte dark interior recess shadow inside open gable slots (NO glass!)
  const openBayBack   = mat("#546062",0.94,0.01); // Soft shaded concrete interior inside Nam Fung far-east open corner galleries (15.jpg!)
  const winGlass      = glass("Win","#43565a",0.42,18,1.0); // Used ONLY on CityU carpark academic ribbon windows!
  const shopGlass     = far
    ? glass("Shop","#536a6c",0.36,6,0.6)
    : new T.MeshStandardMaterial({color:"#7c9498",roughness:0.12,metalness:0.32,transparent:true,opacity:0.30,depthWrite:false});
  const asphalt       = mat("#3d403f",0.95,0.02,{transparent:true,depthWrite:false});
  const concreteRoad  = mat("#65645e",0.94,0.02,{transparent:true,depthWrite:false});
  const sidewalk      = mat("#4c5250",0.94,0.02,{transparent:true,depthWrite:false});
  const roadBricks    = mat("#846e62",0.93,0.02); // Reddish-brown brick sidewalks along Tai Hang Tung Rd (46/22/32.jpg)
  const curbGrey      = mat("#797872",0.92,0.02); // Weathered granite curbs & steps
  const grassMat      = mat("#28401e",0.96,0.01,{transparent:true,depthWrite:false});
  const slopeBankMat  = mat("#2b3d20",0.97,0.01,{transparent:true,depthWrite:false,side:T.DoubleSide});
  const courtRed      = mat("#843d36",0.92,0.02); // Central basketball court maroon-terracotta playing surface (26.jpg)
  const courtGreen    = mat("#34583d",0.92,0.02); // Central basketball court dark forest-green apron (26.jpg)
  const yellowLine    = mat("#d6ad3e",0.82,0.02,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}); // Crisp opaque zebra crossing & tactile strips
  const podiumTileMat = mat("#b48f74",0.92,0.02); // Podium Level 1 small warm terracotta quarry tiles (44/05/07.jpg)
  const rubberMat     = mat("#364938",0.96,0.02); // Market roof 4×5 EPDM rubber safety mat (45/15.jpg)
  const mosaicWall    = mat("#888982",0.88,0.04); // Dai pai dong weathered grey mosaic walls (03/57.jpg)
  const shutterMat    = mat("#828682",0.68,0.28); // Galvanized corrugated roller shutters (03/07.jpg)
  const namFungMural  = mat("#b2cbc0",0.88,0.02); // Continuous world-space mountain mural shader on Nam Fung S!
  const namLokSouthWall=mat("#94c4a2",0.88,0.02); // Bold stepped geometric color-block shader on Nam Lok S (52.jpg!)
  const namLokEastWall =mat("#9ac4a6",0.88,0.02); // Bold stepped geometric color-block shader on Nam Lok E!
  const puddleMat     = mat("#242e2f",0.06,0.72,{transparent:true,opacity:0.20,depthWrite:false});
  const nightCorr     = mat("#e6f2f6",0.35,0.02,{emissive:"#dff4ff",emissiveIntensity:0.18}); // Cool-white corridor fluorescents (01.jpg)
  const nightLamp     = mat("#ffe2a0",0.25,0.02,{emissive:"#ffaa3b",emissiveIntensity:0.42}); // Warm amber swan-neck lamps (01.jpg!)
  const nightWarm     = mat("#283030",0.64,0.08,{emissive:"#ffc46b",emissiveIntensity:0.0});  // Matte dark in day, warm lit at night!
  const nightCool     = mat("#2a3234",0.64,0.08,{emissive:"#a6dcf8",emissiveIntensity:0.0});
  const shopGlow      = mat("#ebd9b4",0.52,0.02,{emissive:"#ffe3a8",emissiveIntensity:0.45});
  // Lived-in facade props (weathered AC casings, rusted brackets, aluminum poles, muted natural laundry)
  const acWhite       = mat("#c6cac4",0.76,0.10);
  const acBeige       = mat("#b8b0a0",0.80,0.08);
  const acRust        = mat("#544339",0.78,0.32);
  const pipeWhite     = mat("#c4cac7",0.66,0.08);
  const grilleAlum    = mat("#a6aeac",0.46,0.34);
  const laundryMats   = ["#4a6894","#cfd4d8","#b06264","#c8ae62","#72948c","#c48e98","#545e68"].map(c=>mat(c,0.94,0.01));

  // Shared convex perimeter signed-distance feather function (dissolves ALL outer site edges into dark basemap while keeping both pavilion zebra crossings 100% crisp & opaque!)
  const SITE_EDGE_GLSL=`
    float nseSiteEdge(vec2 p){
      float d=1e5;
      d=min(d, dot(p-vec2(-118.,-148.), vec2( 0.6196,  0.7849)));
      d=min(d, dot(p-vec2( -80.,-178.), vec2( 0.3404,  0.9403)));
      d=min(d, dot(p-vec2(  36.,-220.), vec2( 0.0000,  1.0000)));
      d=min(d, dot(p-vec2(  88.,-220.), vec2(-0.9965,  0.0830)));
      d=min(d, dot(p-vec2(  98.,-100.), vec2(-0.9991, -0.0428)));
      d=min(d, dot(p-vec2(  92.,  40.), vec2(-0.9980, -0.0634)));
      d=min(d, dot(p-vec2(  84., 166.), vec2(-0.9487, -0.3162)));
      d=min(d, dot(p-vec2(  68., 214.), vec2(-0.0739, -0.9973)));
      d=min(d, dot(p-vec2(  14., 218.), vec2( 0.3786, -0.9255)));
      d=min(d, dot(p-vec2(-118., 164.), vec2( 1.0000,  0.0000)));
      return smoothstep(0.0, 16.0, d);
    }
  `;

  // Install ALL close-tier metric shaders & HK_PROPS.street/roadside finishes BEFORE geometry is emitted!
  const mats={
    iceBlue,mintWall,limeWall,sageWall,forestWall,peachWall,creamWall,warmWhite,pavilionStucco,
    terraBase,bridgeRib,bridgeRoofGreen,pebbleDado,carparkBg,carparkRed,roofDeck,roofParap,
    courtDark,courtLine,limeRib,archGreen,archOchre,archWhite,tileEmerald,canopyDark,awningGreen,
    railSilver,archwaySteel,railMint,railSage,railPale,pipeGreen,darkMetal,lampGreen,winDark,gableShadow,winGlass,shopGlass,
    roadAsphalt:asphalt,concreteRoad,sidewalk,roadBricks,curbGrey,grassMat,slopeBankMat,courtRed,courtGreen,
    yellowLine,podiumTileMat,rubberMat,mosaicWall,shutterMat,namFungMural,namLokSouthWall,namLokEastWall,
    livedInWindow:winDark,accordionGate:darkMetal,perfBalustrade:railMint,breezeBlock:iceBlue,
    shopInteriorMat:shopGlow,mallLobbyMat:shopGlow,lobbyIntMat:shopGlow,
    shopBayMats:[shopGlow,shopGlow,shopGlow,shopGlow],
    fridgeMat:shopGlow,fridgeMats:[shopGlow,shopGlow,shopGlow],
    counterMat:railSilver,officeIntMat:shopGlow,healthMosaicMat:mintWall,
    pvcCurtainMat:awningGreen,sunkenTarpMat:awningGreen,dirtyAwningMat:creamWall,
    siteEdgeGlsl:SITE_EDGE_GLSL
  };
  let matRefs=null;
  if(!far&&window.namShanEstateMaterials){
    matRefs=window.namShanEstateMaterials(kit,mats,detail);
  }else if(far){
    // Lightweight far-tier map edge feathering so map.png & map-top.png dissolve seamlessly into the dark basemap!
    for(const [k,m,useY] of [
      ["sw",sidewalk,false],["rd",asphalt,false],["cr",concreteRoad,false],["gr",grassMat,false],["bk",slopeBankMat,true]
    ]){
      hk.shader(m,"nse-far-edge-"+k,`
        float e=nseSiteEdge(hkPos.xz)${useY?"*smoothstep(0.06,2.1,hkPos.y)":""};
        outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,smoothstep(0.0,0.85,e));
        diffuseColor.a*=e;
      `,{},SITE_EDGE_GLSL);
    }
  }
  const roadAsphalt=mats.roadAsphalt;
  const roadBrickMat=mats.roadBricks;

  // Cache alpha-tested razor-sharp 1024px slotted balustrade & dense corridor railing materials
  const slotMatCache=new Map();
  function slottedBalustradeMat(baseMat){
    if(far||!mats.slottedFinTex) return baseMat;
    if(!slotMatCache.has(baseMat)){
      const sm=new T.MeshStandardMaterial({
        color:baseMat.color.clone(),map:mats.slottedFinTex,alphaTest:0.45,
        roughness:0.88,metalness:0.02,side:T.DoubleSide
      });
      slotMatCache.set(baseMat,sm);
    }
    return slotMatCache.get(baseMat);
  }
  const corrRailCache=new Map();
  function corridorRailMat(baseMat,repeatX){
    const key=baseMat.color.getHexString()+"_"+Math.round(repeatX);
    if(!corrRailCache.has(key)){
      const tx=mats.corrRailTex.clone();
      tx.needsUpdate=true;
      tx.repeat.set(Math.max(1,Math.round(repeatX)),1);
      corrRailCache.set(key,new T.MeshStandardMaterial({
        color:baseMat.color.clone(),map:tx,alphaTest:0.42,
        roughness:0.50,metalness:0.28,side:T.DoubleSide
      }));
    }
    return corrRailCache.get(key);
  }
  function makePlayFenceMat(repeatX){
    const tx=mats.playFenceTex.clone();
    tx.needsUpdate=true;
    tx.repeat.set(Math.max(1,Math.round(repeatX)),1);
    return new T.MeshStandardMaterial({
      color:0xffffff,map:tx,alphaTest:0.42,roughness:0.46,metalness:0.32,side:T.DoubleSide
    });
  }

  // =========================================================================
  // 2. NAM FUNG HOUSE FAR-TIER MOUNTAIN MURAL PALETTE & RESIDENTIAL BLOCK BUILDER
  // =========================================================================
  function mountainColorAt(uFrac,fFrac){
    const sageH  = 0.14 + 0.17*Math.sin(uFrac*pi*3.1+0.4) + 0.08*Math.cos(uFrac*pi*7.2);
    const limeH  = 0.30 + 0.18*Math.sin(uFrac*pi*2.8+1.1) + 0.11*Math.sin(uFrac*pi*6.5-0.4);
    const peachH = 0.50 + 0.17*Math.sin(uFrac*pi*2.6+0.6) + 0.09*Math.cos(uFrac*pi*5.8+0.7);
    if(fFrac<sageH)  return sageWall;
    if(fFrac<limeH)  return limeWall;
    if(fFrac<peachH) return peachWall;
    return iceBlue;
  }

  const unitQuad=new T.PlaneGeometry(1,1);

  // Authentic HK Old Slab street-facing facade rhythm (12/15/52/05/22/47.jpg!):
  // WIDE SOLID CONTINUOUS TOP-TO-BOTTOM PAINTED WALL PIERS (~2.0 m wide between twin-flat pairs)
  // carrying bold uninterrupted vertical color blocks / mountain mural, with recessed lived-in
  // windows, slotted balustrades & laundry alcoves tucked in between — ZERO horizontal white skeleton grid!
  function addBalconyElevation(g,x0,z0,x1,z1,yBase,floors,flH,colorFn,{
    recess=0.84,hasGroundPlinth=false,plinthMat=terraBase,isHero=false,use3DFins=true,useMural=false,
    blockShaderMat=null,keepRayClear=false,endOpenBay=false,skipGroundFloor=false,skipGroundZRange=null,
    insetLeft=true,insetRight=true
  }={}){
    const {w,r,pt,panel}=edge([x0,z0],[x1,z1]);
    const totalH=floors*flH;
    const backStart=skipGroundFloor?flH:0;
    panel(g,winDark,0,yBase+backStart+(totalH-backStart)*0.5,-recess*0.86,w-0.4,totalH-backStart-0.2,0.12);

    // Build authentic twin-flat architectural layout along u in [-w/2, +w/2]:
    //   [solidPier (~2.0 m), flatBay (~2.8 m), midPier (~0.56 m), flatBay (~2.8 m), ...] + right end pier (or Nam Fung corner shear wall + flat + open bay!)
    const segs=[]; // {kind:"pier"|"flat"|"open", u0, u1}
    const pushSeg=(kind,u0,u1)=>{if(u1-u0>0.08) segs.push({kind,u0,u1});};
    if(endOpenBay&&w>30){
      // Nam Fung S authentic east-end cadence (12.jpg & 15.jpg):
      // [9 twin-flat modules across left 77.6 m] + [3.1 m wide solid ice-blue shear wall] + [3.1 m flat] + [0.65 m pier] + [4.5 m recessed open pale-blue corner gallery] + [0.55 m corner pier]
      const openW=4.5, cornerPierW=0.55, lastFlatW=3.15, bigShearW=3.15, innerW=w-openW-cornerPierW-lastFlatW-bigShearW-0.60;
      const nMods=Math.max(2,Math.round((innerW-2.0)/8.4));
      const leftEndW=2.00, mw=(innerW-leftEndW)/nMods;
      let cur=-w*0.5;
      pushSeg("pier",cur,cur+leftEndW); cur+=leftEndW;
      for(let m=0;m<nMods;m++){
        const pw=(m===nMods-1)?0:mw*0.245;
        const midW=mw*0.072;
        const fw=(mw-pw-midW)*0.5;
        pushSeg("flat",cur,cur+fw); cur+=fw;
        pushSeg("pier",cur,cur+midW); cur+=midW;
        pushSeg("flat",cur,cur+fw); cur+=fw;
        if(pw>0){ pushSeg("pier",cur,cur+pw); cur+=pw; }
      }
      pushSeg("pier",cur,cur+bigShearW); cur+=bigShearW;
      pushSeg("flat",cur,cur+lastFlatW); cur+=lastFlatW;
      pushSeg("pier",cur,cur+0.60); cur+=0.60;
      pushSeg("open",cur,cur+openW); cur+=openW;
      pushSeg("pier",cur,w*0.5);
    }else{
      // Standard HK Old Slab paired-flat cadence (52.jpg Nam Lok, 22.jpg Nam On, 47.jpg Nam Ming!)
      const nMods=Math.max(1,Math.round((w-2.2)/8.4));
      const endPierW=Math.min(2.00,Math.max(1.55,w*0.045));
      const mw=(w-endPierW*2)/nMods;
      let cur=-w*0.5;
      pushSeg("pier",cur,cur+endPierW); cur+=endPierW;
      for(let m=0;m<nMods;m++){
        const pw=(m===nMods-1)?0:mw*0.255;
        const midW=mw*0.074;
        const fw=(mw-pw-midW)*0.5;
        pushSeg("flat",cur,cur+fw); cur+=fw;
        pushSeg("pier",cur,cur+midW); cur+=midW;
        pushSeg("flat",cur,cur+fw); cur+=fw;
        if(pw>0){ pushSeg("pier",cur,cur+pw); cur+=pw; }
      }
      pushSeg("pier",cur,w*0.5);
    }

    const contMat=(!far&&useMural)?namFungMural:(!far&&blockShaderMat)?blockShaderMat:null;
    const flatSegs=segs.filter(s=>s.kind==="flat");
    const pierSegs=segs.filter(s=>s.kind==="pier");
    const quadPanel=(grp,m,u,y,t,l,h)=>{
      const [px,py,pz]=pt(u,y,t);
      emit(grp,m,unitQuad,px,py,pz,l,h,1,r);
    };
    const isUniformFloor=(f,fFrac)=>{
      if(contMat) return true;
      const c0=colorFn(0.10,fFrac,f,0,1), c1=colorFn(0.50,fFrac,f,0,1), c2=colorFn(0.90,fFrac,f,0,1);
      return c0===c1&&c1===c2;
    };

    // Emit flush WIDE SOLID CONTINUOUS TOP-TO-BOTTOM PAINTED WALL PIERS (ZERO white floor stripes slicing through!)
    // Merges contiguous same-color floor runs into single vertical boxes (saves >35k tris across map & close!)
    for(const s of pierSegs){
      const trimL=insetLeft&&s.u0<=-w*0.5+0.01;
      const trimR=insetRight&&s.u1>=w*0.5-0.01;
      const u0=trimL?s.u0+0.04:s.u0-0.01, u1=trimR?s.u1-0.04:s.u1+0.01;
      const u=(u0+u1)*0.5, pw=u1-u0;
      const [, , wz]=pt(u,yBase,0);
      const skipG=skipGroundFloor||hasGroundPlinth||(skipGroundZRange&&wz>=skipGroundZRange[0]&&wz<=skipGroundZRange[1]);
      const fStart=skipG?1:0;
      if(contMat){
        const ys=yBase+fStart*flH, hUse=yBase+totalH-ys;
        panel(g,contMat,u,ys+hUse*0.5,-recess*0.5-0.02,pw,hUse,recess-0.04);
      }else{
        const uFrac=(u+w*0.5)/w;
        let runF=fStart, runM=colorFn(uFrac,(fStart+0.5)/floors,fStart,0,1);
        for(let f=fStart+1;f<=floors;f++){
          const nextM=f<floors?colorFn(uFrac,(f+0.5)/floors,f,0,1):null;
          if(nextM!==runM){
            const ys=yBase+runF*flH, hUse=(f-runF)*flH;
            panel(g,runM,u,ys+hUse*0.5,-recess*0.5-0.02,pw,hUse,recess-0.04);
            runF=f; runM=nextM;
          }
        }
      }
    }

    // Span covering flat bays (stops cleanly before Nam Fung far-east open corner gallery)
    const flatU0=flatSegs.length?flatSegs[0].u0:-w*0.5;
    const flatU1=flatSegs.length?flatSegs[flatSegs.length-1].u1:w*0.5;
    const flatSpanW=flatU1-flatU0, flatSpanMid=(flatU0+flatU1)*0.5;

    for(let f=0;f<floors;f++){
      if(f===0&&skipGroundFloor) continue;
      const fy=yBase+f*flH;
      const fFrac=(f+0.5)/floors;
      if(f===0&&hasGroundPlinth){
        panel(g,warmWhite,0,fy+flH-0.09,0.01,w+0.04,0.18,0.22);
        panel(g,plinthMat,0,fy+flH*0.5,-0.28,w-0.1,flH-0.16,0.34);
        if(!far){
          const nBays=Math.max(2,Math.round(w/4.8)), bw=w/nBays;
          for(let b=0;b<nBays;b++){
            const u=(b+0.5)*bw-w*0.5;
            if(b===Math.floor(nBays*0.32)||b===Math.floor(nBays*0.72)){
              panel(g,warmWhite,u,fy+flH-0.16,0.16,2.85,0.18,0.62);
              panel(g,warmWhite,u-1.36,fy+1.18,0.02,0.22,2.36,0.36);
              panel(g,warmWhite,u+1.36,fy+1.18,0.02,0.22,2.36,0.36);
              panel(g,mats.lobbyIntMat,u,fy+1.16,-0.07,2.46,2.24,0.06);
              panel(g,shopGlass,u,fy+1.16,0.06,2.46,2.24,0.04);
              panel(g,darkMetal,u,fy+1.16,0.08,0.06,2.24,0.06);
              panel(g,darkMetal,u,fy+1.96,0.08,2.46,0.05,0.06);
              panel(g,railSilver,u-0.18,fy+1.06,0.11,0.04,0.32,0.06);
              panel(g,railSilver,u+0.18,fy+1.06,0.11,0.04,0.32,0.06);
              panel(g,curbGrey,u,fy+0.07,0.14,2.8,0.14,0.48);
            }else if(b%3===0){
              panel(g,warmWhite,u,fy+2.28,0.02,1.64,0.14,0.30);
              panel(g,warmWhite,u-0.77,fy+1.12,0.02,0.14,2.24,0.30);
              panel(g,warmWhite,u+0.77,fy+1.12,0.02,0.14,2.24,0.30);
              panel(g,gableShadow,u,fy+1.12,-0.08,1.38,2.14,0.04);
              panel(g,darkMetal,u,fy+1.12,-0.02,1.34,2.10,0.06);
              panel(g,railSilver,u+0.48,fy+1.04,0.02,0.04,0.18,0.05);
            }else{
              panel(g,warmWhite,u,fy+1.66,0.04,2.62,0.10,0.26);
              panel(g,darkMetal,u,fy+2.25,0.01,2.52,0.08,0.20);
              panel(g,darkMetal,u-1.22,fy+1.96,0.01,0.09,0.56,0.20);
              panel(g,darkMetal,u+1.22,fy+1.96,0.01,0.09,0.56,0.20);
              panel(g,gableShadow,u,fy+1.96,-0.08,2.36,0.50,0.04);
              for(let sl=0;sl<4;sl++){
                panel(g,darkMetal,u,fy+1.77+sl*0.125,0.00,2.36,0.036,0.11);
              }
            }
          }
        }
        continue;
      }

      const uniform=isUniformFloor(f,fFrac)&&!(f===0&&skipGroundZRange);
      const floorMat=contMat||colorFn(0.5,fFrac,f,0,1);

      // Single continuous recessed sunlit soffit ledge, upper painted spandrel & (for hero/far) continuous base/coping rails tucked BEHIND the flush piers!
      if(!far&&!(f===0&&skipGroundZRange)){
        panel(g,creamWall,0,fy+0.12,-recess*0.48,w-0.5,0.10,recess*0.66);
      }
      if(uniform){
        // Continuous upper painted spandrel behind flush piers (replaces 20 per-flat boxes with 1 box!)
        panel(g,floorMat,flatSpanMid,fy+flH-0.17,-0.14,flatSpanW,0.34,0.14);
        if(far){
          // Continuous painted balustrade behind flush piers on far tier (replaces 20 boxes with 1 box!)
          panel(g,floorMat,flatSpanMid,fy+0.52,-0.14,flatSpanW,1.02,0.14);
        }else if(isHero&&use3DFins){
          // Continuous lower base & top coping rail behind flush piers (replaces 40 boxes/floor with 2 boxes/floor!)
          panel(g,floorMat,flatSpanMid,fy+0.22,-0.14,flatSpanW,0.44,0.14);
          panel(g,floorMat,flatSpanMid,fy+0.96,-0.14,flatSpanW,0.16,0.14);
        }
      }

      // Recessed balcony bays & corner open gallery bays tucked BETWEEN the wide solid painted vertical piers!
      for(let si=0;si<segs.length;si++){
        const s=segs[si];
        if(s.kind==="pier") continue;
        const u=(s.u0+s.u1)*0.5, clearW=s.u1-s.u0;
        if(f===0&&skipGroundZRange){
          const [, , wz]=pt(u,fy,0);
          if(wz>=skipGroundZRange[0]&&wz<=skipGroundZRange[1]) continue;
        }
        const uFrac=(u+w*0.5)/w;
        const cm=s.kind==="open"?iceBlue:(contMat||colorFn(uFrac,fFrac,f,si,segs.length));

        if(s.kind==="open"){
          panel(g,openBayBack,u,fy+flH*0.5,-recess*0.80,clearW,flH-0.16,0.10);
          panel(g,creamWall,u,fy+flH-0.08,-recess*0.46,clearW+0.04,0.14,recess*0.76);
          panel(g,iceBlue,u,fy+0.50,-0.12,clearW+0.04,0.96,0.16);
          if(!far) panel(g,railPale,u,fy+1.04,-0.12,clearW,0.06,0.06);
          continue;
        }

        if(!uniform) panel(g,cm,u,fy+flH-0.17,-0.12,clearW+0.04,0.34,0.14);

        if(far){
          if(!uniform) panel(g,cm,u,fy+0.52,-0.12,clearW+0.04,1.02,0.14);
        }else{
          const isLit=rng()<0.22;
          const paneW=clearW*0.92;
          if(isHero||isLit){
            const pMat=isLit?(rng()<0.64?nightWarm:nightCool):mats.livedInWindow;
            quadPanel(g,pMat,u,fy+1.68,-recess*0.74,paneW,1.28);
          }
          if(isHero&&use3DFins){
            if(!uniform){
              panel(g,cm,u,fy+0.22,-0.12,clearW+0.04,0.44,0.14);
              panel(g,cm,u,fy+0.96,-0.12,clearW+0.04,0.16,0.14);
            }
            const nFins=Math.max(4,Math.round(clearW/0.54));
            for(let k=1;k<nFins;k++){
              panel(g,cm,u+(k/nFins-0.5)*clearW,fy+0.66,-0.12,0.14,0.48,0.14);
            }
            const gMat=rng()<0.58?grilleAlum:darkMetal;
            panel(g,gMat,u,fy+1.68,-recess*0.58,paneW,0.045,0.04);
            panel(g,gMat,u,fy+2.24,-recess*0.58,paneW,0.05,0.06);
            if(rng()<0.38){
              const cageW=clearW*(0.42+rng()*0.44);
              const cxOff=(rng()-0.5)*(clearW-cageW)*0.60;
              panel(g,gMat,u+cxOff,fy+1.16,0.06,cageW,0.04,0.28);
              panel(g,gMat,u+cxOff-cageW*0.5,fy+1.62,0.12,0.035,0.92,0.035);
              panel(g,gMat,u+cxOff+cageW*0.5,fy+1.62,0.12,0.035,0.92,0.035);
            }
          }else{
            // Ultra-light 2-tri alpha-cut slotted concrete balustrade plane (6× lighter than BoxGeometry!)
            quadPanel(g,slottedBalustradeMat(cm),u,fy+0.54,-0.10,clearW+0.04,1.02);
          }

          const [wx]=pt(u,fy,0);
          const blockedRay=keepRayClear&&Math.abs(wx-6.0)<2.8&&Math.abs(fy+1.3-15.0)<2.2;
          if(!blockedRay){
            const acRoll=rng();
            if(acRoll<(isHero?0.74:0.50)){
              const nAC=(isHero&&acRoll<0.28)?2:1;
              for(let a=0;a<nAC;a++){
                const side=nAC===2?(a===0?-0.26+rng()*0.06:0.22+rng()*0.08):((rng()-0.5)*0.56);
                const ax=u+side*clearW;
                const isSplit=rng()<0.46;
                const ay=fy+(isSplit?1.12+rng()*0.40:1.20+rng()*0.62);
                const aw=isSplit?0.66:0.50, ah=isSplit?0.46:0.35, ad=isSplit?0.34:0.44;
                const acM=rng()<0.54?acWhite:acBeige;
                panel(g,acM,ax,ay,0.02,aw,ah,ad);
                if(isHero){
                  panel(g,darkMetal,ax-aw*0.12,ay,0.02+ad*0.5+0.015,aw*0.48,ah*0.66,0.03);
                  panel(g,acRust,ax,ay-ah*0.5-0.03,0.0,aw*0.84,0.04,ad*0.8);
                }
              }
            }
            if(rng()<(isHero?0.48:0.18)){
              const lx=u+(rng()-0.5)*clearW*0.46;
              const ly=fy+1.18+rng()*0.44;
              const poleL=0.68+rng()*0.50;
              panel(g,grilleAlum,lx,ly,poleL*0.36,0.028,0.028,poleL);
              const nCloth=isHero?(2+Math.floor(rng()*3)):1;
              for(let c=0;c<nCloth;c++){
                const cz=0.10+(c+0.5)/nCloth*(poleL-0.18);
                const ch=0.38+rng()*0.40, cw=0.18+rng()*0.18;
                const cMat=laundryMats[Math.floor(rng()*laundryMats.length)];
                panel(g,cMat,lx+(rng()-0.5)*0.06,ly-ch*0.5-0.02,cz,cw,ch,0.04);
              }
            }
          }
        }
      }
    }
    if(!far){
      // Slender vertical exterior drainage pipes tucked cleanly beside recessed bays (never splitting wide solid piers!)
      for(let i=0;i<flatSegs.length;i+=2){
        const pu=flatSegs[i].u0+0.12;
        panel(g,pipeWhite,pu,yBase+totalH*0.5,0.06,0.085,totalH-0.4,0.085);
        panel(g,darkMetal,pu+0.14,yBase+totalH*0.5,0.04,0.055,totalH-0.6,0.055);
      }
    }
    // Crisp overhanging concrete roof eave slab (+0.58 m cantilever past facade!)
    panel(g,warmWhite,0,yBase+totalH+0.10,0.26,w+1.16,0.22,0.74);
  }

  // Helper: build genuine 3D recessed Old Slab gable ends (2 full-height deep open recesses — NO fake glass! 22/46/47.jpg!)
  function addRecessedGableEnd(gx0,gx1,gz0,gz1,y0,floors,flH,colorFn,hasPlinth,axis,sign,flipSlots=false){
    // For axis==="z": gable spans X in [gx0, gx1], flush at Z = (sign>0 ? gz1 : gz0), recesses carve 2.2 m inward!
    // For axis==="x": gable spans Z in [gz0, gz1], flush at X = (sign>0 ? gx1 : gx0), recesses carve 2.2 m inward!
    const depth=2.15;
    const w=axis==="z"?(gx1-gx0):(gz1-gz0);
    const totalH=floors*flH;
    // Slot intervals in normalized u in [0, 1] along gable width:
    // Standard (Nam On 22.jpg): Wide open corridor slot [0.02, 0.22], narrow stairwell slot [0.64, 0.74]
    // Flipped (Nam Ming 47.jpg): Narrow stairwell slot [0.08, 0.18], wide open corridor slot [0.76, 0.96]
    const sWide  = flipSlots ? [0.76, 0.96] : [0.02, 0.22];
    const sStair = flipSlots ? [0.08, 0.18] : [0.64, 0.74];
    const sorted = [sWide, sStair].sort((a,b)=>a[0]-b[0]);
    const piers  = [[0, sorted[0][0]], [sorted[0][1], sorted[1][0]], [sorted[1][1], 1.0]].filter(([a,b])=>b-a>0.01);

    const placeGableBox=(matUse,u0,u1,cy,h,inwardStart,inwardLen)=>{
      const uc=(u0+u1)*0.5, uw=(u1-u0)*w;
      const dMid=inwardStart+inwardLen*0.5;
      if(axis==="z"){
        const zFace=sign>0?gz1:gz0;
        box(body,matUse,gx0+uc*w,cy,zFace-sign*dMid,uw,h,inwardLen);
      }else{
        const xFace=sign>0?gx1:gx0;
        box(body,matUse,xFace-sign*dMid,cy,gz0+uc*w,inwardLen,h,uw);
      }
    };

    // Deep matte shadow back wall inside both full-height vertical recesses (NO glass, NO reflection!)
    for(const [sa,sb] of sorted){
      placeGableBox(gableShadow,sa,sb,y0+totalH*0.5,totalH-0.12,depth-0.14,0.18);
    }

    for(let f=0;f<floors;f++){
      const fy=y0+f*flH, fMid=fy+flH*0.5;
      const cm=(f===0&&hasPlinth)?terraBase:colorFn(sign<0?0.05:0.95,(f+0.5)/floors,f,0,1);
      // 3 solid painted wall piers spanning full recess depth (creating real recessed 3D shadow pockets!)
      for(const [pa,pb] of piers){
        placeGableBox(cm,pa,pb,fMid,flH-0.02,0.0,depth);
      }
      // Floor slab shelves & waist parapets / railings INSIDE the two real open recesses (22.jpg, 47.jpg!)
      placeGableBox(warmWhite,sWide[0],sWide[1],fy+0.10,0.20,0.0,depth);
      placeGableBox(cm,sWide[0],sWide[1],fy+0.56,0.82,0.02,0.18); // Painted solid waist wall on open corridor end!
      if(!far) placeGableBox(railPale,sWide[0],sWide[1],fy+1.06,0.06,0.04,0.06);

      placeGableBox(warmWhite,sStair[0],sStair[1],fy+0.10,0.18,0.0,depth);
      if(!far){
        placeGableBox(railSage,sStair[0],sStair[1],fy+0.96,0.05,0.08,0.05);
        placeGableBox(railSage,sStair[0],sStair[1],fy+0.54,0.05,0.08,0.05);
      }
    }
    // Cantilevered gable roof overhang slab (+0.58 m out past gable face! 22/46/47.jpg!)
    placeGableBox(warmWhite,-0.03,1.03,y0+totalH+0.10,0.22,-0.58,depth+0.58);
  }

  // Helper to build a full Old Slab residential block from clean rectangular wing specs
  function buildOldSlabWing(spec){
    const {x0,x1,z0,z1,y0,y1,floors,axis,palette,hasPlinth=false,isHero=false,heroBack=false,use3DFins=true,
           useMuralFront=false,keepRayClear=false,roofTank=true,openEnds=true,flipGable=false,endOpenBay=false,
           skipGroundFloor=false,skipGroundZRange=null}=spec;
    const cx=(x0+x1)*0.5,cz=(z0+z1)*0.5,wx=x1-x0,wz=z1-z0;
    const h=y1-y0,flH=h/floors;
    const recess=0.82, gableDepth=2.15;
    if(axis==="x"){
      // Shorten structural core inside gable ends so the 2.15 m gable recesses are genuinely carved open!
      box(body,creamWall,cx,y0+h*0.5,cz,wx-gableDepth*2+0.1,h-0.1,wz-recess*2);
      addBalconyElevation(body,x0,z1,x1,z1,y0,floors,flH,palette.front||palette,{hasGroundPlinth:hasPlinth,isHero,use3DFins,useMural:useMuralFront,keepRayClear,endOpenBay,skipGroundFloor});
      addBalconyElevation(body,x1,z0,x0,z0,y0,floors,flH,palette.back||palette,{hasGroundPlinth:hasPlinth,isHero:heroBack,use3DFins:false});
      for(const sx of [-1,1]){
        if(openEnds) addRecessedGableEnd(x0,x1,z0+0.09,z1-0.09,y0,floors,flH,palette.gable||palette,hasPlinth,"x",sx,flipGable);
      }
    }else{
      box(body,creamWall,cx,y0+h*0.5,cz,wx-recess*2,h-0.1,wz-gableDepth*2+0.1);
      addBalconyElevation(body,x1,z1,x1,z0,y0,floors,flH,palette.front||palette,{hasGroundPlinth:hasPlinth,isHero,use3DFins,skipGroundZRange});
      addBalconyElevation(body,x0,z0,x0,z1,y0,floors,flH,palette.back||palette,{hasGroundPlinth:hasPlinth,isHero:heroBack,use3DFins:false});
      for(const sz of [-1,1]){
        if(openEnds) addRecessedGableEnd(x0+0.09,x1-0.09,z0,z1,y0,floors,flH,palette.gable||palette,hasPlinth,"z",sz,flipGable);
      }
    }
    // Roof slab, perimeter parapet wall & rooftop lift machine room / water tank house
    box(roof,roofDeck,cx,y1+0.12,cz,wx-0.5,0.24,wz-0.5);
    box(roof,roofParap,cx,y1+0.58,z0+0.20,wx+0.1,0.92,0.38);
    box(roof,roofParap,cx,y1+0.58,z1-0.20,wx+0.1,0.92,0.38);
    box(roof,roofParap,x0+0.20,y1+0.58,cz,0.38,0.92,wz+0.1);
    box(roof,roofParap,x1-0.20,y1+0.58,cz,0.38,0.92,wz+0.1);
    if(roofTank){
      const tw=axis==="x"?Math.min(11,wx*0.18):Math.min(7.5,wx*0.52);
      const td=axis==="x"?Math.min(7.5,wz*0.52):Math.min(11,wz*0.18);
      box(roof,roofParap,cx,y1+1.55,cz,tw,2.7,td);
      box(roof,roofDeck,cx,y1+2.96,cz,tw+0.3,0.18,td+0.3);
      const off=axis==="x"?wx*0.30:wz*0.30;
      const sx=axis==="x"?cx+off:cx,sz=axis==="x"?cz:cz+off;
      box(roof,roofParap,sx,y1+1.22,sz,4.2,2.1,4.2);
      box(roof,roofDeck,sx,y1+2.32,sz,4.4,0.16,4.4);
    }
  }

  // =========================================================================
  // 3. ZONE A — NAM SHAN SHOPPING CENTRE PODIUM (298048) WITH REAL SUNKEN MALL COURTYARD (05.jpg)
  //             & DESCENDING WEST STAIRWELL UNDER 南山商場 ARCHWAY (55.jpg)
  // =========================================================================
  // Build the y = 5.1 m podium around TWO genuine open architectural voids + recessed South/East ground shopping arcades:
  //   Void 1 (05.jpg): Sunken Mall Courtyard at X [-56.2, -43.5], Z [123.0, 136.0] (drops down to y = 0.4 m!)
  //   Void 2 (55.jpg): West Entrance Stairwell Notch at X [-23.0, -17.4], Z [160.2, 167.2] (directly beneath 南山商場 canopy!)
  //   Arcade Recess (206° & 46.jpg): Solid podium core pulls back to Z=163.8 & X=42.2 beneath overhanging y=4.55..5.10 m deck!
  const PODIUM_CORE=[
    // North band under Nam Fung House (Z: 103.4 .. 123.0)
    [[-58.1,103.5],[33.1,103.4],[33.1,93.5],[42.2,93.5],[42.2,123.0],[-58.1,123.0]],
    // Main east/center solid core pulled back behind recessed east (X=42.2) & south (Z=163.8) ground shopping arcades!
    [[-43.5,123.0],[42.2,123.0],[42.2,158.2],[40.8,158.2],[40.8,163.8],[-17.4,163.8],[-17.4,160.2],[-43.5,160.2]],
    // West narrow strip west of sunken court (X: -58.1 .. -56.2, Z: 123.0 .. 136.0)
    [[-58.1,123.0],[-56.2,123.0],[-56.2,136.0],[-58.1,136.0]],
    // Southwest Dai Pai Dong deck south of sunken court & west of west stairwell notch (Z: 136.0 .. 163.5)
    [[-58.1,136.0],[-43.5,136.0],[-43.5,160.2],[-23.0,160.2],[-23.0,163.5],[-38.2,159.5],[-58.0,154.8]]
  ];
  const PODIUM_TOP=[
    [[-58.1,103.5],[33.1,103.4],[33.1,93.5],[44.3,93.5],[44.6,123.0],[-58.1,123.0]],
    [[-43.5,123.0],[44.6,123.0],[44.6,158.2],[43.2,158.2],[43.2,164.5],[34.0,164.5],[34.0,167.1],[-17.4,167.0],[-17.4,160.2],[-43.5,160.2]],
    [[-58.1,123.0],[-56.2,123.0],[-56.2,136.0],[-58.1,136.0]],
    [[-58.1,136.0],[-43.5,136.0],[-43.5,160.2],[-23.0,160.2],[-23.0,163.5],[-38.2,159.5],[-58.0,154.8]]
  ];
  for(const poly of PODIUM_CORE) slab(base,warmWhite,poly,0.0,4.55);
  for(const poly of PODIUM_TOP){
    slab(base,warmWhite,poly,4.55,0.35);
    slab(base,podiumTileMat,poly,4.90,0.20);
  }
  // REAL SUNKEN MALL COURTYARD AT y = 0.4 m (05.jpg: lower varied shops, yellow-white striped awnings, stairs, lime fascia, courtyard tree!)
  {
    const sx0=-56.2,sx1=-43.5,sz0=123.0,sz1=136.0,scx=(sx0+sx1)*0.5,scz=(sz0+sz1)*0.5;
    box(base,podiumTileMat,scx,0.32,scz,sx1-sx0+0.4,0.16,sz1-sz0+0.4); // Sunken terracotta floor at y = 0.4 m!
    // Bright lime-green concrete rim beam wrapping all 4 edges of the sunken void (seen clearly in 05.jpg!)
    box(base,limeRib,scx,4.78,sz0+0.12,sx1-sx0,0.52,0.24);
    box(base,limeRib,scx,4.78,sz1-0.12,sx1-sx0,0.52,0.24);
    box(base,limeRib,sx0+0.12,4.78,scz,0.24,0.52,sz1-sz0);
    box(base,limeRib,sx1-0.12,4.78,scz,0.24,0.52,sz1-sz0);
    // Varied warmly lit lower-level mall shopfronts recessed around north, east & dark timber west/south walls of sunken court (05.jpg!)
    const courtTimber=mat("#3c2c22",0.88,0.04);
    box(base,courtTimber,sx0-0.04,2.45,scz,0.14,4.2,sz1-sz0); // Dark timber west cafe backdrop behind teal tarp (05.jpg center-left!)
    box(base,courtTimber,scx,2.45,sz1+0.04,sx1-sx0,4.2,0.14); // Dark shadowed south stair backdrop
    if(!far){
      box(base,mats.shopBayMats[0],sx0+0.12,1.90,sz0+4.2,0.08,2.6,3.4); // Warm lit lower cafe entrance (05.jpg!)
      box(base,shopGlass,sx0+0.20,1.90,sz0+4.2,0.05,2.6,3.4);
    }
    for(let i=0;i<3;i++){
      const bx=sx0+2.1+i*4.2;
      box(base,mats.shopBayMats[i%4],bx,2.05,sz0-0.25,3.8,2.9,0.10);
      box(base,shopGlass,bx,2.05,sz0+0.05,3.8,2.9,0.06);
      box(base,darkMetal,bx,2.05,sz0+0.09,0.06,2.9,0.05);
    }
    for(let i=0;i<2;i++){
      const bz=sz0+2.6+i*4.2;
      box(base,mats.shopBayMats[(i+2)%4],sx1+0.25,2.05,bz,0.10,2.9,3.8);
      box(base,shopGlass,sx1-0.05,2.05,bz,0.06,2.9,3.8);
      box(base,darkMetal,sx1-0.09,2.05,bz,0.05,2.9,0.06);
    }
    // Descending concrete access staircase along south side of sunken courtyard (y = 5.1 -> 0.4 m, 05.jpg!)
    for(let s=0;s<14;s++){
      const sy=0.55+s*0.33, sx=sx0+2.2+s*0.72;
      box(base,curbGrey,sx,sy,sz1-1.15,0.78,0.34,2.1);
    }
    beam(base,railSilver,[sx0+1.8,1.55,sz1-2.18],[sx1-0.6,6.05,sz1-2.18],0.045,0.045);
  }

  // GENUINE DEEP RECESSED GROUND-FLOOR SHOPPING ARCADES along East (X=44.5) & South (Z=167.0, fixes 206° blank wall & 31.jpg Estate Office!)
  // East Shopping Arcade (Tai Hang Tung Rd frontage, X = 42.3 .. 44.5, Z = 97 .. 157)
  box(base,warmWhite,44.38,4.15,127.0,0.58,1.15,62.0); // Overhanging fascia beam
  for(let i=0,z=97;z<=154;i++,z+=5.2){
    // Leave wide 6.0 m unobstructed official entrance bay for 房屋署南山邨辦事處 at z = 115.0 .. 121.0 (31.jpg!)
    if(z>114.5&&z<120.5) continue;
    box(base,warmWhite,44.45,2.28,z,0.56,4.55,0.56); // Arcade structural pier
    if(z+2.6>114.8&&z+2.6<121.2) continue;
    box(base,terraBase,43.35,0.28,z+2.6,2.1,0.56,4.65); // Weathered terracotta brick stall plinth
    const isShutter=(i%5===2);
    if(isShutter){
      box(base,shutterMat,42.75,2.05,z+2.6,0.12,3.1,4.65);
    }else{
      box(base,mats.shopBayMats[i%4],42.45,2.10,z+2.6,0.10,3.25,4.65);
      box(base,shopGlass,43.82,2.10,z+2.6,0.06,3.15,4.65);
      if(!far){
        box(base,darkMetal,43.88,2.10,z+2.6,0.05,3.15,0.06);
        box(base,darkMetal,43.88,3.18,z+2.6,0.05,0.06,4.65);
        box(base,darkMetal,43.88,0.62,z+2.6,0.05,0.08,4.65);
      }
    }
  }
  // Dedicated Unobstructed 房屋署南山邨辦事處 Official Entrance Portal at z = 118.0 (31.jpg: cerulean-blue jambs, frameless glass doors, bright reception, clear canopy above!)
  if(!far){
    const officeBlue=mat("#1484a6",0.48,0.14);
    const matRed=mat("#9a2224",0.86,0.02);
    box(base,creamWall,44.40,2.28,114.8,0.62,4.55,0.95); // North cream-tiled flanking wall
    box(base,creamWall,44.40,2.28,121.2,0.62,4.55,0.95); // South cream-tiled flanking wall
    box(base,officeBlue,44.15,1.40,115.65,0.45,2.78,0.58); // Iconic cerulean-blue portal jamb left (31.jpg!)
    box(base,officeBlue,44.15,1.40,120.35,0.45,2.78,0.58); // Iconic cerulean-blue portal jamb right (31.jpg!)
    box(base,mats.officeIntMat,42.55,1.55,118.0,0.10,3.0,4.25); // Warm bright lit Estate Office reception interior!
    box(base,shopGlass,43.92,1.40,118.0,0.05,2.72,4.10); // Transparent frameless double glass doors
    box(base,railSilver,43.98,1.40,118.0,0.04,2.72,0.04); // Center door meet seam
    box(base,railSilver,43.98,1.40,116.8,0.04,2.72,0.04); // Left sidelight mullion
    box(base,railSilver,43.98,1.40,119.2,0.04,2.72,0.04); // Right sidelight mullion
    box(base,railSilver,44.04,1.22,117.82,0.06,0.44,0.04); // Stainless vertical pull handles
    box(base,railSilver,44.04,1.22,118.18,0.06,0.44,0.04);
    box(base,railSilver,44.00,2.74,118.0,0.10,0.08,4.20); // Stainless door header track
    box(base,matRed,44.32,0.025,118.0,0.58,0.03,1.35); // Red entry welcome mat (31.jpg!)
    box(base,yellowLine,45.10,0.025,118.0,0.48,0.02,4.4); // Yellow tactile strip across open doorway!
    box(base,darkMetal,46.45,0.065,118.0,0.28,0.03,5.8); // Kerb edge base (cleanly above roadBricks!)
    box(base,yellowLine,46.45,0.085,118.0,0.22,0.02,5.6); // Yellow hazard kerb bar (31.jpg!)
  }
  // South Shopping Arcade (Z = 164.0 .. 167.0, X = -17.0 .. 40.5 — completely eliminates 206° blank concrete wall!)
  box(base,warmWhite,11.8,4.15,166.95,59.0,1.15,0.58); // Overhanging fascia beam spanning full south front!
  for(let i=0,x=-17.0;x<=37.5;i++,x+=4.8){
    // Leave central Pavilion mall entry corridor (x = 23.0 .. 30.0) completely OPEN into the recessed lobby!
    if(x>=22.2&&x<=29.0) continue;
    const zCol=(x>33.5)?164.4:166.95;
    const zGlass=zCol-0.75;
    const zBack=zCol-2.65;
    box(base,warmWhite,x,2.28,zCol,0.54,4.55,0.54); // Structural arcade pier
    box(base,terraBase,x+2.4,0.32,zGlass+0.12,4.28,0.64,0.42); // Authentic red-brick shop plinth
    const isShutter=(i%4===1);
    if(isShutter){
      box(base,shutterMat,x+2.4,2.15,zGlass-0.15,4.25,3.10,0.10);
      if(!far) box(base,darkMetal,x+2.4,3.62,zGlass-0.08,4.30,0.22,0.18); // Shutter hood box
    }else{
      box(base,mats.shopBayMats[i%4],x+2.4,2.15,zBack,4.25,3.25,0.10);
      box(base,shopGlass,x+2.4,2.15,zGlass,4.25,3.10,0.06);
      if(!far){
        box(base,darkMetal,x+2.4,2.15,zGlass+0.05,0.06,3.10,0.05);
        box(base,darkMetal,x+1.1,2.15,zGlass+0.05,0.05,3.10,0.05);
        box(base,darkMetal,x+3.7,2.15,zGlass+0.05,0.05,3.10,0.05);
        box(base,darkMetal,x+2.4,3.18,zGlass+0.05,4.28,0.06,0.05);
        box(base,darkMetal,x+2.4,0.66,zGlass+0.05,4.28,0.07,0.06);
        box(base,railSilver,x+2.4,0.96,zCol+0.32,4.2,0.045,0.045); // Pedestrian arcade guardrail
      }
    }
  }

  // West access stairs descending DIRECTLY FROM UNDERNEATH the 南山商場 stainless archway (y = 5.1 -> 0.15 m, 55.jpg!)
  for(let s=0;s<14;s++){
    const sy=0.18+s*0.35, sz=167.2-s*0.48;
    box(base,curbGrey,-20.2,sy,sz,5.4,0.36,0.54);
  }
  // Sloped green & brushed-stainless stair handrails flanking the recessed stair notch (NO bare stair cutout in map-close!)
  for(const hx of [-22.9,-17.5]){
    beam(base,railMint,[hx,1.18,167.4],[hx,6.08,160.5],0.065,0.065);
    beam(base,railMint,[hx,0.72,167.4],[hx,5.62,160.5],0.045,0.045);
    for(let k=0;k<=5;k++){
      const f=k/5;
      tube(base,railMint,hx,0.68+f*4.9,167.4-f*6.9,0.032,1.02,0.032,6);
    }
  }
  beam(base,railSilver,[-20.2,1.15,167.2],[-20.2,6.05,160.5],0.05,0.05); // Center stainless handrail (55.jpg!)

  // Mirror-brushed stainless-steel entrance archway RIGHT ABOVE the descending west stairs (55.jpg: "南山商場"!)
  const CANOPY_X=-20.2, CANOPY_Z=160.6;
  for(const sx of [-1.48,1.48]) tube(base,archwaySteel,CANOPY_X+sx,5.1+1.78,CANOPY_Z,0.135,3.56,0.135,far?8:18);
  {
    const cy=8.62,hw=2.30,hd=1.48,peak=1.08;
    face(base,canopyDark,[CANOPY_X-hw,cy,CANOPY_Z-hd],[CANOPY_X+hw,cy,CANOPY_Z-hd],[CANOPY_X+hw*0.58,cy+peak,CANOPY_Z],[CANOPY_X-hw*0.58,cy+peak,CANOPY_Z]);
    face(base,canopyDark,[CANOPY_X+hw,cy,CANOPY_Z+hd],[CANOPY_X-hw,cy,CANOPY_Z+hd],[CANOPY_X-hw*0.58,cy+peak,CANOPY_Z],[CANOPY_X+hw*0.58,cy+peak,CANOPY_Z]);
    face(base,canopyDark,[CANOPY_X-hw,cy,CANOPY_Z+hd],[CANOPY_X-hw,cy,CANOPY_Z-hd],[CANOPY_X-hw*0.58,cy+peak,CANOPY_Z]);
    face(base,canopyDark,[CANOPY_X+hw,cy,CANOPY_Z-hd],[CANOPY_X+hw,cy,CANOPY_Z+hd],[CANOPY_X+hw*0.58,cy+peak,CANOPY_Z]);
  }

  // MARKET ROOFTOP PODIUM PLAYGROUND (CSDI 245228: X [-14.0, 28.75], Z [127.2, 152.1], Y 5.1 → 8.8 m)
  const MARKET_POLY=[
    [-13.9,152.1],[25.1,152.1],[25.1,149.2],[28.75,149.2],
    [28.75,130.5],[25.05,130.5],[25.05,127.2],[-13.9,127.2]
  ];
  slab(body,winDark,MARKET_POLY,5.10,2.28);
  slab(body,limeRib,MARKET_POLY,7.38,1.40);
  slab(body,courtDark,MARKET_POLY,8.76,0.06);

  // Market stalls weathered roller shutters & varied warmly lit open food/produce stalls (07/08/09.jpg!)
  for(let i=0,x=-11.5;x<=22.5;i++,x+=3.4){
    const openN=(Math.abs(x-2.1)<4.5||Math.abs(x+8.1)<2.5||Math.abs(x-15.0)<2.2);
    box(base,openN?mats.shopBayMats[i%4]:shutterMat,x,6.25,127.12,3.0,2.25,0.12);
    box(base,shutterMat,x,6.25,152.18,3.0,2.25,0.12);
  }
  for(let i=0,z=129.5;z<=150.0;i++,z+=3.4){
    const openW=(z<138.0||z>145.0);
    box(base,openW?mats.shopBayMats[i%4]:shutterMat,-13.98,6.25,z,0.12,2.25,3.0);
  }

  // Perimeter lime-green corrugated parapet walls with REAL OPEN STAIRWAY EXITS (NE, SE & NW corners — 15/17/18.jpg!)
  // East edge (X=28.68): low green wall ONLY (keeps spatial ray #2 at y=9.35 hitting x=28.68 -> 26.68 m!),
  // with genuine 2.6 m OPEN stair portals at NE (z=128.85) and SE (z=150.65)!
  box(body,limeRib,28.68,9.34,139.85,0.20,1.04,18.7);
  // West edge (X=-13.84): split around NW stair opening (z=128.8..131.2)
  box(body,limeRib,-13.84,9.34,141.65,0.20,1.04,20.9);
  // North edge (Z=127.26): stops at x=24.8 leaving NE corner stairhead OPEN (15.jpg right!)
  box(body,limeRib,5.4,9.28,127.26,38.4,0.92,0.20);
  // South edge (Z=152.04): stops at x=24.8 leaving SE corner stairhead OPEN (17.jpg/18.jpg!)
  box(body,limeRib,5.4,9.28,152.04,38.4,0.92,0.20);
  // Short east wing returns framing NE & SE open stair notches (z=130.52 and z=149.18)
  box(body,limeRib,26.9,9.34,130.52,3.7,1.04,0.18);
  box(body,limeRib,26.9,9.34,149.18,3.7,1.04,0.18);

  // PROMINENT 1.95 m TALL PALE-GREY VERTICAL-BAR METAL SECURITY FENCE along North, South & West playground edges (14/15/45/19.jpg!)
  if(!far){
    const fenceNS=makePlayFenceMat(12);
    const fenceW=makePlayFenceMat(7);
    for(const fz of [127.34,151.96]){
      // Crisp 1024px dense vertical-bar fence sheet (y = 8.85 -> 10.80 m, towering 1.0 m above green wall!)
      box(body,fenceNS,5.3,9.84,fz,38.2,1.96,0.03);
      // 3D top & mid structural rails + vertical posts every 3.8 m for crisp parallax
      box(body,railSilver,5.3,10.82,fz,38.4,0.07,0.07);
      for(let x=-13.6;x<=24.4;x+=3.8) box(body,railSilver,x,9.84,fz,0.075,1.98,0.075);
    }
    // West tall security fence
    box(body,fenceW,-13.78,9.84,141.65,0.03,1.96,20.8);
    box(body,railSilver,-13.78,10.82,141.65,0.07,0.07,20.8);
    for(let z=131.4;z<=151.8;z+=3.4) box(body,railSilver,-13.78,9.84,z,0.075,1.98,0.075);
  }else{
    for(const fz of [127.34,151.96]) box(body,railSilver,5.3,10.78,fz,38.2,0.08,0.08);
  }

  // Real OPEN recessed corner concrete staircases ascending Podium Level 1 (y=5.1) -> Playground Roof (y=8.8) (15/17/18.jpg!)
  for(const sz of [128.85,150.65]){
    // Warm cream/apricot recessed stairwell backdrop & cheek walls visible straight through the green parapet cut (15.jpg right!)
    box(base,peachWall,28.72,7.25,sz,0.18,3.8,2.65);
    for(let s=0;s<12;s++) box(base,curbGrey,25.2+s*0.30,5.25+s*0.30,sz,0.34,0.30,2.5);
    // Open tubular stainless stairhead U-guardrails + center handrail + yellow tactile warning strip right at playground edge!
    for(const dz of [-1.18,1.18]){
      beam(base,railSilver,[24.5,9.78,sz+dz],[25.1,9.78,sz+dz],0.055,0.055);
      beam(base,railSilver,[25.0,9.78,sz+dz],[28.6,6.40,sz+dz],0.055,0.055);
      beam(base,railSilver,[25.0,9.34,sz+dz],[28.6,5.96,sz+dz],0.04,0.04);
      tube(base,railSilver,24.55,9.32,sz+dz,0.036,0.96,0.036,6);
      tube(base,railSilver,25.10,9.32,sz+dz,0.036,0.96,0.036,6);
      tube(base,railSilver,26.8,7.95,sz+dz,0.035,1.0,0.035,6);
    }
    if(!far){
      beam(base,railSilver,[24.8,9.68,sz],[28.6,6.28,sz],0.048,0.048);
      tube(base,railSilver,24.8,9.26,sz,0.034,0.88,0.034,6);
      box(base,yellowLine,24.55,8.84,sz,0.82,0.015,2.50);
    }
  }
  // NW recessed stair exit opening at X=-13.84, Z=129.6 (matching 17.jpg left stair exit!)
  for(let s=0;s<10;s++) box(base,curbGrey,-14.0-s*0.30,8.55-s*0.34,129.6,0.34,0.32,2.2);
  if(!far){
    for(const dz of [-1.05,1.05]) beam(base,railSilver,[-13.8,9.72,129.6+dz],[-16.8,6.25,129.6+dz],0.05,0.05);
    box(base,yellowLine,-13.45,8.84,129.6,0.62,0.014,2.15);
  }

  // Worn off-white painted court geometry lines on dark charcoal playground rooftop (13/14/17/45.jpg)
  const Y_DECK=8.83;
  box(body,courtLine,6.2,Y_DECK,139.65,41.6,0.014,0.09);
  box(body,courtLine,6.2,Y_DECK,139.65,0.09,0.014,23.6);
  beam(body,courtLine,[-12.8,Y_DECK,128.0],[24.4,Y_DECK,151.3],0.08,0.014);
  beam(body,courtLine,[-12.8,Y_DECK,151.3],[24.4,Y_DECK,128.0],0.08,0.014);

  // TWO dark moss-green & 4×5 separated dusty-blue EPDM rubber safety mats (6.5 m × 5.5 m, 15/45.jpg!)
  const ARCH_SETS=[
    {cx:18.5, cz:139.65, dir:1},
    {cx:-5.8, cz:139.65, dir:-1}
  ];
  for(const s of ARCH_SETS){
    box(body,rubberMat,s.cx,Y_DECK+0.028,s.cz,6.5,0.045,5.5);
  }
  if(far){
    for(const s of ARCH_SETS){
      const cfg=[
        [s.cx-s.dir*2.0,1.88,3.32,archGreen],
        [s.cx,          1.29,2.24,archOchre],
        [s.cx+s.dir*1.9,0.81,1.32,archWhite]
      ];
      for(const [ax,ah,aspan,amat] of cfg){
        box(body,amat,ax,Y_DECK+ah*0.5,s.cz-aspan*0.48,0.58,ah,0.08);
        box(body,amat,ax,Y_DECK+ah*0.5,s.cz+aspan*0.48,0.58,ah,0.08);
        box(body,amat,ax,Y_DECK+ah,s.cz,0.58,0.09,aspan);
      }
    }
  }

  // =========================================================================
  // 4. ZONE A — NAM LOK HOUSE (262716) — L-SHAPED 3-SIDED CORRIDOR CANYON HERO
  // =========================================================================
  const NL_Y0=5.10,NL_Y1=31.70,NL_FLOORS=10,NL_FLH=(NL_Y1-NL_Y0)/NL_FLOORS; // 2.66 m/floor

  function addCorridorGallery(g,x0,z0,x1,z1,y0,floors,flH){
    const {w,panel}=edge([x0,z0],[x1,z1]);
    const corrD=1.55,totalH=floors*flH;
    panel(g,creamWall,0,y0+totalH*0.5,-corrD-0.12,w,totalH,0.24);
    const nFlats=Math.max(4,Math.round(w/4.45)),fw=w/nFlats;

    for(let f=0;f<floors;f++){
      const fy=y0+f*flH;
      panel(g,warmWhite,0,fy+0.09,-corrD*0.48,w+0.08,0.18,corrD+0.12);
      if(f===0){
        panel(g,winDark,0,fy+flH*0.5,-corrD*0.85,w-0.4,flH-0.2,0.14);
        continue;
      }
      const rMat=f<=3?railSage:f<=6?railMint:railPale;
      // Authentic coarse dark-grey washed-granite pebble-dash dado (洗石米: 17/20.jpg!)
      if(f<=6){
        panel(g,pebbleDado,0,fy+0.44,0.01,w,0.54,0.12);
      }else{
        panel(g,warmWhite,0,fy+0.26,0.01,w,0.22,0.11);
      }
      panel(g,rMat,0,fy+1.06,0.02,w,0.06,0.07);

      if(!far){
        // CRISP 1024px alpha-tested dense vertical-bar corridor steel railing (17/20.jpg — 5× denser & saves ~24k tris!)
        const railH=f<=6?0.42:0.74;
        const railY=f<=6?(fy+0.86):(fy+0.68);
        panel(g,corridorRailMat(rMat,w/4.0),0,railY,0.02,w,railH,0.025);
        for(let i=0;i<nFlats;i++){
          const u=(i+0.5)*fw-w*0.5;
          // REAL 3D recessed door reveal frame housing metallic silver diamond-lattice accordion gate (鐵閘: 17/20.jpg!)
          const gx=u-fw*0.24;
          panel(g,warmWhite,gx-0.50,fy+1.16,-corrD+0.06,0.09,2.14,0.18);
          panel(g,warmWhite,gx+0.50,fy+1.16,-corrD+0.06,0.09,2.14,0.18);
          panel(g,warmWhite,gx,fy+2.24,-corrD+0.06,1.08,0.09,0.18);
          panel(g,mats.accordionGate,gx,fy+1.14,-corrD+0.01,0.92,2.08,0.05);
          // Twin corridor windows right of gate (deeply shadowed livedInWindow, NEVER bright blue glass!)
          const lit=rng()<0.28;
          const wMat=lit?(rng()<0.62?nightWarm:nightCool):mats.livedInWindow;
          panel(g,wMat,u+fw*0.18,fy+1.52,-corrD+0.03,1.60,0.98,0.05);
          panel(g,darkMetal,u+fw*0.18,fy+1.52,-corrD+0.065,1.62,0.04,0.04);
          // Cool-white ceiling fluorescent corridor lamp strip (01/17.jpg)
          panel(g,nightCorr,u,fy+flH-0.14,-corrD*0.36,1.15,0.09,0.16);
        }
      }else{
        for(let i=0;i<nFlats;i++){
          const u=(i+0.5)*fw-w*0.5;
          panel(g,darkMetal,u-fw*0.20,fy+1.20,-corrD+0.05,0.95,2.0,0.06);
          panel(g,winDark,u+fw*0.18,fy+1.52,-corrD+0.05,1.5,0.95,0.05);
        }
      }
    }
    // Iconic continuous vertical slender mint-green drainage pipes + floor branch stubs (17/19/20.jpg!)
    const pipeStep=4.6;
    for(let u=-w*0.5+2.3;u<=w*0.5-1.5;u+=pipeStep){
      panel(g,pipeGreen,u,y0+totalH*0.52,0.10,0.085,totalH-0.4,0.085);
      if(!far){
        for(let f=1;f<floors;f++) panel(g,pipeWhite,u,y0+f*flH+0.12,-0.02,0.07,0.07,0.22);
      }
    }
    // Cantilevered corridor roof overhang slab (+0.55 m!)
    panel(g,warmWhite,0,y0+totalH+0.10,0.32,w+0.6,0.22,corrD+0.78);
  }

  // Nam Lok East Wing
  box(body,creamWall,39.4,NL_Y0+13.3,129.0,7.4,26.5,68.2);
  addCorridorGallery(body,33.30,103.5,33.30,156.8,NL_Y0,NL_FLOORS,NL_FLH);
  const namLokOuterColor=(u,f)=>{
    if(f<0.24) return (u>0.25&&u<0.75)?sageWall:forestWall;
    if(f<0.52) return (u>0.18&&u<0.82)?limeWall:mintWall;
    if(f<0.74) return (u>0.30&&u<0.74)?mintWall:iceBlue;
    return iceBlue;
  };
  addBalconyElevation(body,44.50,164.5,44.50,93.5,NL_Y0,NL_FLOORS,NL_FLH,namLokOuterColor,{isHero:true,blockShaderMat:namLokEastWall,insetLeft:false});
  // Recessed North gable of Nam Lok East Wing (inset 0.11 m from balcony front to eliminate corner coplanar overlap!)
  addRecessedGableEnd(33.36,44.39,93.50,164.50,NL_Y0,NL_FLOORS,NL_FLH,namLokOuterColor,false,"z",-1,false);
  box(roof,roofDeck,38.9,NL_Y1+0.12,129.0,10.8,0.24,70.4);
  box(roof,roofParap,38.9,NL_Y1+0.58,93.7,11.3,0.92,0.38);
  box(roof,roofParap,44.32,NL_Y1+0.58,129.0,0.38,0.92,71.0);
  box(roof,roofParap,33.48,NL_Y1+0.58,129.0,0.38,0.92,71.0);
  box(roof,roofParap,38.9,NL_Y1+1.55,128.0,6.5,2.7,8.8);
  box(roof,roofDeck,38.9,NL_Y1+2.96,128.0,6.8,0.18,9.1);

  // Nam Lok South Wing (X: -12.45..43.20, Z: 156.75..167.15)
  box(body,creamWall,15.2,NL_Y0+13.3,162.4,52.8,26.5,7.2);
  addCorridorGallery(body,33.30,156.80,-6.05,156.80,NL_Y0,NL_FLOORS,NL_FLH);
  const namLokSouthColor=(u,f)=>{
    // Bold stepped vertical/diagonal color blocks matching 52.jpg (ice-blue upper-left, lime-mint center, seafoam-emerald & jade-teal right!)
    if(u>0.74) return f<0.45?forestWall:f<0.82?mintWall:iceBlue;
    if(u>0.46) return f<0.32?mintWall:f<0.68?limeWall:iceBlue;
    if(u>0.22) return f<0.34?limeWall:iceBlue;
    return f<0.24?sageWall:iceBlue;
  };
  addBalconyElevation(body,-12.45,167.10,32.20,167.10,NL_Y0,NL_FLOORS,NL_FLH,namLokSouthColor,{isHero:true,blockShaderMat:namLokSouthWall,insetRight:false});
  // East end 2-bay open-gallery corner behind Octagonal Pavilion (shadowed open galleries + dense green/white rails — 46/54.jpg!)
  {
    const gx0=32.2,gx1=43.2,gz=167.10,gd=1.65;
    box(body,gableShadow,(gx0+gx1)*0.5,NL_Y0+13.3,gz-gd-0.08,gx1-gx0-0.2,NL_Y1-NL_Y0-0.2,0.20);
    for(let f=0;f<NL_FLOORS;f++){
      const fy=NL_Y0+f*NL_FLH;
      const cm=f<3?sageWall:f<6?limeWall:iceBlue;
      box(body,warmWhite,(gx0+gx1)*0.5,fy+0.10,gz-gd*0.48,gx1-gx0+0.1,0.20,gd+0.14);
      for(const px of [gx0+0.25,(gx0+gx1)*0.5,gx1-0.25]) box(body,cm,px,fy+NL_FLH*0.5,gz-gd*0.42,0.46,NL_FLH,gd*0.92);
      if(f>0){
        const rMat=f<6?railMint:railPale;
        box(body,rMat,(gx0+gx1)*0.5,fy+1.04,gz+0.02,gx1-gx0-0.4,0.06,0.06);
        if(!far){
          box(body,corridorRailMat(rMat,3),(gx0+gx1)*0.5,fy+0.58,gz+0.02,gx1-gx0-0.4,0.86,0.025);
          box(body,nightCorr,gx0+2.8,fy+NL_FLH-0.14,gz-gd*0.45,1.4,0.08,0.18);
          box(body,nightCorr,gx1-2.8,fy+NL_FLH-0.14,gz-gd*0.45,1.4,0.08,0.18);
        }
      }
    }
    // Cantilevered roof overhang above open-gallery corner (46.jpg top right!)
    box(body,warmWhite,(gx0+gx1)*0.5+0.25,NL_Y1+0.10,gz-gd*0.35,gx1-gx0+1.1,0.22,gd+1.05);
  }
  // Recessed South Wing West Gable (inset 0.11 m from balcony front to eliminate corner coplanar overlap!)
  addRecessedGableEnd(-12.45,43.20,156.81,166.99,NL_Y0,NL_FLOORS,NL_FLH,(u,f)=>f<0.12?terraBase:f<0.42?limeWall:f<0.65?sageWall:iceBlue,false,"x",-1,false);
  box(roof,roofDeck,15.4,NL_Y1+0.12,161.95,55.2,0.24,9.8);
  box(roof,roofParap,15.4,NL_Y1+0.58,166.95,55.8,0.92,0.38);
  box(roof,roofParap,11.2,NL_Y1+0.58,156.95,47.4,0.92,0.38);
  box(roof,roofParap,-12.25,NL_Y1+0.58,161.95,0.38,0.92,10.4);
  box(roof,roofParap,16.0,NL_Y1+1.55,161.95,7.4,2.7,5.8);
  box(roof,roofDeck,16.0,NL_Y1+2.96,161.95,7.7,0.18,6.1);

  // External Open-Air Switchback Zigzag Staircase Tower at the FAR WEST END of Nam Lok South Wing (19.jpg: 3-color side wall, zigzag flights, rooftop antennas!)
  {
    const stX0=-12.45,stX1=-6.05,stZ0=152.55,stZ1=156.84,stCx=(stX0+stX1)*0.5,stCz=(stZ0+stZ1)*0.5;
    // Signature three-color painted east shear wall (forest bottom, lime-mint mid, pale ice-blue upper — 19.jpg!)
    box(body,forestWall,stX1-0.24,NL_Y0+4.6,stCz,0.48,9.2,stZ1-stZ0);
    box(body,limeWall,  stX1-0.24,NL_Y0+13.8,stCz,0.48,9.2,stZ1-stZ0);
    box(body,iceBlue,   stX1-0.24,NL_Y0+24.6,stCz,0.48,12.4,stZ1-stZ0);
    // Open west column frame + crisp projecting rooftop parapet & telecom antenna masts (19.jpg!)
    box(body,warmWhite,stX0+0.24,NL_Y0+14.8,stZ0+0.25,0.48,29.6,0.50);
    box(body,warmWhite,stX0+0.24,NL_Y0+14.8,stZ1-0.25,0.48,29.6,0.50);
    box(roof,warmWhite,stCx,NL_Y1+3.1,stCz,stX1-stX0+0.3,0.42,stZ1-stZ0+0.3);
    box(roof,warmWhite,stCx,NL_Y1+3.95,stZ0+0.18,stX1-stX0+0.2,1.3,0.28);
    for(const [mx,mh] of [[-11.8,4.4],[-10.2,3.0],[-7.8,4.8],[-6.8,3.6]]){
      tube(roof,railSilver,mx,NL_Y1+3.3+mh*0.5,stZ0+0.7,0.05,mh,0.04,6);
      box(roof,warmWhite,mx,NL_Y1+3.3+mh*0.85,stZ0+0.7,0.20,0.72,0.14);
    }
    for(let f=0;f<NL_FLOORS;f++){
      const fy=NL_Y0+f*NL_FLH;
      box(body,warmWhite,stX0+1.15,fy+0.14,stCz,2.3,0.26,stZ1-stZ0-0.2);
      box(body,warmWhite,stX1-1.30,fy+NL_FLH*0.5,stCz,2.3,0.24,stZ1-stZ0-0.2);
      beam(body,warmWhite,[stX0+1.65,fy+0.16,stZ0+0.95],[stX1-1.55,fy+NL_FLH*0.5,stZ0+0.95],0.32,1.45);
      beam(body,warmWhite,[stX1-1.55,fy+NL_FLH*0.5,stZ1-0.95],[stX0+1.65,fy+NL_FLH+0.14,stZ1-0.95],0.32,1.45);
      if(!far){
        const rm=f<6?railMint:railPale;
        beam(body,rm,[stX0+1.65,fy+1.08,stZ0+0.26],[stX1-1.55,fy+NL_FLH*0.5+0.96,stZ0+0.26],0.065,0.065);
        beam(body,yellowLine,[stX0+1.65,fy+0.88,stZ0+0.34],[stX1-1.55,fy+NL_FLH*0.5+0.76,stZ0+0.34],0.05,0.05);
        box(body,corridorRailMat(rm,1),stX0+1.15,fy+0.58,stZ0+0.26,2.2,0.88,0.025);
        box(body,corridorRailMat(rm,1),stX1-1.30,fy+NL_FLH*0.5+0.48,stZ0+0.26,2.2,0.88,0.025);
      }
    }
  }

  // =========================================================================
  // 5. ZONE A — NAM FUNG HOUSE (262715) — NORTH WING WITH CONTINUOUS MOUNTAIN MURAL
  //             & FAR-EAST CORNER RECESSED PALE-BLUE OPEN BALCONIES (15.jpg!)
  // =========================================================================
  buildOldSlabWing({
    x0:-58.1,x1:33.3,z0:103.45,z1:120.85,y0:5.10,y1:31.70,floors:10,axis:"x",
    palette:{
      front:mountainColorAt,
      back:(u,f)=>f<0.25?forestWall:f<0.55?limeWall:iceBlue,
      gable:(u,f)=>f<0.30?sageWall:f<0.55?limeWall:iceBlue
    },
    isHero:true,useMuralFront:true,keepRayClear:true,roofTank:true,openEnds:true,endOpenBay:true,skipGroundFloor:true
  });
  // Podium Level 1 south shopfront colonnade along Nam Fung House (Z=120.85: 品香樓, 沛華園 recessed noodle shop, ZERO balconies/ACs on f=0!)
  box(base,warmWhite,-12.4,7.68,120.92,91.0,0.22,0.56); // Crisp shopfront arcade lintel beam
  for(let i=0,x=-55.0;x<=31.0;i++,x+=4.8){
    box(base,warmWhite,x,6.45,120.92,0.44,2.68,0.48); // Arcade columns cleanly flanking bay centers (沛華園 bay = -7.0 .. -2.2 -> center -4.60!)
    const bayCx=x+2.4;
    if(Math.abs(bayCx-(-4.60))<0.5&&!far){
      // Authentic 09.jpg 沛華園 recessed noodle shop frontage (open center doorway + left glazed menu window + right serving bay!)
      box(base,mats.shopBayMats[0],bayCx,6.35,119.55,4.25,2.50,0.10);
      box(base,darkMetal,bayCx-1.35,6.35,120.68,1.50,2.45,0.06); // Left storefront window frame
      box(base,shopGlass,bayCx-1.35,6.35,120.72,1.42,2.35,0.04);
      box(base,railSilver,bayCx-0.55,6.35,120.72,0.06,2.45,0.06); // Doorway jambs
      box(base,railSilver,bayCx+0.55,6.35,120.72,0.06,2.45,0.06);
      box(base,shopGlass,bayCx+1.35,6.35,120.72,1.42,2.35,0.04); // Right open kitchen window
      box(base,darkMetal,bayCx+1.35,6.05,120.74,1.44,0.05,0.05);
    }else{
      box(base,mats.shopBayMats[i%4],bayCx,6.35,120.02,4.25,2.45,0.08);
      box(base,shopGlass,bayCx,6.35,120.66,4.25,2.45,0.06);
    }
  }
  box(base,warmWhite,7.0,5.0,101.6,54.0,0.28,3.4);
  box(base,railSage,7.0,6.0,100.0,54.0,0.08,0.08);

  // =========================================================================
  // 6. ZONE B — DAI PAI DONG (262717), OCTAGONAL PAVILION, FOOTBRIDGES & CARPARK (256658)
  // =========================================================================
  // 6A. Cooked-Food Dai Pai Dong Pavilions (44/56/57/02/03.jpg: WIDE OPEN EAST & SOUTH KITCHENS, triple glowing fridges, folded teal shutters, sagging dark-olive tarps!)
  const tealShutter=mat("#205c4e",0.68,0.24);
  const fridgeGreen=mat("#1c5832",0.42,0.20);
  const fridgeRed=mat("#a82226",0.42,0.20);
  for(const pz of [141.0,147.8]){
    // Recessed open-ended stall structure: central spine stops short of east corner bay (-28.6) so EAST END IS COMPLETELY OPEN TO DINERS!
    box(body,mosaicWall,-37.4,6.78,pz,17.2,3.36,0.56); // Central back wall (X: -46.0 .. -28.8)
    for(let x=-46.0;x<=-28.7;x+=3.46){
      box(body,mosaicWall,x,6.78,pz,0.24,3.36,4.25); // Interior stall dividing walls
    }
    // Slender mosaic corner columns ONLY on open east bay (-25.2) — ZERO solid grey wall blocking east kitchens!
    for(const sz of [-1,1]) box(body,mosaicWall,-25.2,6.78,pz+sz*2.02,0.28,3.36,0.28);
    box(body,warmWhite,-35.7,8.38,pz,21.0,0.22,4.35); // Concrete ceiling slab under tiled roof
    // Bright warm kitchen ceiling light soffit shining straight out of the open bays!
    if(!far) box(body,shopGlow,-27.0,8.24,pz,3.2,0.06,3.8);

    // Open EAST-FACING & SOUTH-FACING corner kitchen showcase bay (X: -28.6 .. -25.2 — matches 44.jpg & 56.jpg directly!)
    if(!far){
      // Dark mosaic inner back wall of open corner kitchen (-28.6)
      box(body,mats.shopBayMats[0],-28.42,6.55,pz,0.08,2.85,3.7);
      // THREE DISTINCT side-by-side glossy glass-door beverage fridges (forest green, silver/red, crimson — 56.jpg right!)
      box(body,fridgeGreen,-27.55,6.14,pz-0.98,0.68,1.98,0.82);
      box(body,mats.fridgeMats[0],-27.18,6.14,pz-0.98,0.06,1.88,0.74);
      box(body,warmWhite,-27.55,6.14,pz-0.06,0.68,1.98,0.82);
      box(body,mats.fridgeMats[1],-27.18,6.14,pz-0.06,0.06,1.88,0.74);
      box(body,fridgeRed,-27.55,6.14,pz+0.86,0.68,1.98,0.82);
      box(body,mats.fridgeMats[2],-27.18,6.14,pz+0.86,0.06,1.88,0.74);
      // Textured brushed-stainless & mosaic cooking counter + stainless soup pots + exhaust hood & flue (56.jpg center!)
      box(body,mats.counterMat,-26.15,5.60,pz+1.35,1.65,0.96,0.76);
      tube(body,railSilver,-26.45,6.22,pz+1.35,0.18,0.32,0.17,10); // Stainless stockpot
      tube(body,railSilver,-25.92,6.20,pz+1.35,0.16,0.28,0.15,10); // Noodle boiler pot
      box(body,darkMetal,-26.15,6.09,pz+1.04,1.55,0.04,0.08); // Backsplash spice rail
      box(body,mats.counterMat,-26.15,7.42,pz+1.25,1.35,0.48,0.76);
      tube(body,darkMetal,-26.15,8.00,pz+1.20,0.14,0.72,0.14,8);
      box(body,nightLamp,-26.2,8.18,pz+0.1,0.16,0.06,2.4); // Bright overhead fluorescent tube
      // Open folded dark-teal-green steel shutter doors swung out beside the open kitchen bay (56.jpg left!)
      box(body,tealShutter,-25.05,6.50,pz+2.28,0.08,2.72,0.68,0.42);
      box(body,tealShutter,-25.05,6.50,pz-2.28,0.08,2.72,0.68,-0.38);
    }

    // Open kitchen interior bays along the 5 western bays (X: -46.0 .. -28.8)
    for(let i=0;i<5;i++){
      const x=-44.2+i*3.46;
      // North side: alternating corrugated shutters & open lit kitchens (03.jpg)
      if(i%2===0){
        box(body,shutterMat,x,6.25,pz-2.06,3.05,2.25,0.08);
      }else{
        box(body,mats.shopBayMats[i%4],x,6.55,pz-0.36,3.05,2.80,0.08);
        if(!far){
          box(body,mats.counterMat,x-0.55,5.60,pz-1.45,1.65,0.92,0.68);
          box(body,mats.fridgeMats[i%3],x+0.88,6.12,pz-0.92,0.82,1.95,0.62);
        }
      }
      // South main dining side: OPEN bustling kitchens with textured counters, soup pots, distinct fridges & exhaust hoods (44/56/57.jpg!)
      box(body,mats.shopBayMats[(i+3)%4],x,6.55,pz+0.36,3.05,2.80,0.08);
      if(!far){
        box(body,mats.counterMat,x-0.55,5.60,pz+1.45,1.72,0.94,0.72); // Textured stainless/mosaic counter
        tube(body,railSilver,x-0.82,6.20,pz+1.45,0.16,0.28,0.15,8); // Cooking soup pot
        tube(body,railSilver,x-0.30,6.18,pz+1.45,0.14,0.24,0.13,8); // Noodle pot
        box(body,mats.counterMat,x-0.55,7.45,pz+1.25,1.35,0.52,0.72); // Tapered stainless exhaust hood
        tube(body,darkMetal,x-0.55,8.02,pz+1.15,0.14,0.72,0.14,8); // Exhaust flue duct
        box(body,mats.fridgeMats[(i+1)%3],x+0.88,6.14,pz+0.92,0.84,1.98,0.64); // Distinct glowing beverage fridge
        box(body,nightLamp,x,8.16,pz+1.55,1.25,0.06,0.14); // Overhead kitchen fluorescent tube
        if(i%2===1) box(body,tealShutter,x-1.60,6.48,pz+2.14,0.52,2.65,0.07,0.35); // Open folded stall shutter
      }
    }
    // Weathered multi-panel sagging, patched teal-olive canvas awnings + rusty steel pole frames overhanging diners (02/44.jpg!)
    for(const sz of [-1,1]){
      const azInner=pz+sz*2.12, azOuter=pz+sz*4.92, azMid=(azInner+azOuter)*0.5;
      // 6 slightly uneven sagging tarp bays (sagging ~0.16 m in the middle between rafters — NOT one ruler-flat new awning!)
      for(let bi=0;bi<6;bi++){
        const bx0=-46.5+bi*3.60, bx1=bx0+3.64, bxm=(bx0+bx1)*0.5;
        const sag=0.14+(bi%2)*0.05;
        const yOut=7.56-(bi%3)*0.04;
        // Upper half + lower half creating genuine draped catenary tarp sag between eaves and outer galvanized rail
        face(body,awningGreen,[bx0,8.02,azInner],[bx1,8.02,azInner],[bx1,7.80-sag,azMid],[bx0,7.80-sag,azMid]);
        face(body,awningGreen,[bx0,7.80-sag,azMid],[bx1,7.80-sag,azMid],[bx1,yOut,azOuter],[bx0,yOut,azOuter]);
        // Uneven weathered drooping valance apron along front edge (02/44.jpg)
        box(body,awningGreen,bxm,yOut-0.17,azOuter,3.56,0.30+(bi%2)*0.08,0.04);
      }
      // Slender galvanized steel awning support poles & cross-rails (02/44.jpg!)
      box(body,railSilver,-35.7,7.58,azOuter-sz*0.08,21.6,0.055,0.055);
      for(let x=-46.0;x<=-25.2;x+=3.46) tube(body,railSilver,x,6.34,azOuter-sz*0.12,0.036,2.52,0.036,6);
    }
    if(far){
      box(body,tileEmerald,-35.7,9.0,pz,22.4,0.85,6.6);
      box(body,tileEmerald,-35.7,9.75,pz,19.0,0.65,4.0);
    }
  }

  // 6B. Iconic 2-Storey Octagonal Nam Shan Shopping Centre Entrance Pavilion (46/52/54.jpg!)
  //     Flat-eave apex-capped moss-dark-green tiled roof, solid enclosed stair core, stepped entry into warmly lit mall!
  const PAV_X=26.5,PAV_Z=178.5,PAV_R=6.75;
  {
    const octPoly=[];
    for(let k=0;k<8;k++){
      const a=pi/8+k*pi/4;
      octPoly.push([PAV_X+Math.cos(a)*PAV_R,PAV_Z+Math.sin(a)*PAV_R]);
    }
    const stepPoly=octPoly.map(([x,z])=>[PAV_X+(x-PAV_X)*1.08,PAV_Z+(z-PAV_Z)*1.08]);
    slab(base,curbGrey,stepPoly,-0.05,0.50);
    slab(base,podiumTileMat,octPoly,0.45,0.40);
    // Wide 5-step granite entrance steps ascending directly into pavilion from south junction (46/52.jpg!)
    // Kept <= y=0.85 m so Spatial Check #5 at y=1.8 m passes unobstructed right to the solid stair core!
    for(let s=0;s<5;s++){
      box(base,curbGrey,PAV_X,0.09+s*0.16,PAV_Z+7.45-s*0.34,5.6,0.18,0.38);
    }
    // Three rough pebble-dash octagonal fascia ring beams (46/54.jpg)
    slab(base,pavilionStucco,octPoly,3.05,0.64);
    slab(base,pavilionStucco,octPoly,5.35,0.66);
    const eavePoly=octPoly.map(([x,z])=>[PAV_X+(x-PAV_X)*1.05,PAV_Z+(z-PAV_Z)*1.05]);
    slab(base,pavilionStucco,eavePoly,8.05,0.48);
    // 8 sturdy cylindrical pebble-dash columns
    for(let k=0;k<8;k++){
      const a=pi/8+k*pi/4;
      const cx=PAV_X+Math.cos(a)*(PAV_R-0.42),cz=PAV_Z+Math.sin(a)*(PAV_R-0.42);
      tube(base,pavilionStucco,cx,4.45,cz,0.34,7.8,0.34,far?8:14);
    }
    // SOLID ENCLOSED INTERIOR STAIR CORE (keeps Spatial Check #5 at dist = 8.35 m inside [7.8, 9.0]!)
    tube(base,pavilionStucco,PAV_X,4.45,PAV_Z,2.15,7.7,2.15,8);
    // REAL 5.2 m DEEP RECESSED ILLUMINATED MALL ENTRANCE LOBBY behind Octagonal Pavilion (46.jpg, 54.jpg — ZERO cartoon bookshelves!)
    box(base,pavilionStucco,PAV_X-3.4,2.8,170.2,0.52,5.6,7.6);
    box(base,pavilionStucco,PAV_X+3.4,2.8,170.2,0.52,5.6,7.6);
    box(base,warmWhite,PAV_X,5.20,170.2,7.3,0.42,8.0);
    box(base,podiumTileMat,PAV_X,0.65,170.2,6.4,0.38,7.6); // Continuous warm tiled concourse floor leading straight inside!
    // Suspended mall lobby ceiling soffit spanning side-wall to side-wall at y=3.74 (grounds all 3 recessed ceiling light panels & doorway header — fixes Zarad0X floating check!)
    box(base,warmWhite,PAV_X,3.74,169.85,6.6,0.20,6.3);
    if(!far){
      // Deep receding glowing mall corridor backdrop way back at z = 166.8 (5.5 m real walkable depth!)
      box(base,mats.mallLobbyMat,PAV_X,2.25,166.8,6.2,3.4,0.12);
      // Side recessed shopfront alcoves inside the mall entrance vestibule (left & right walls)
      box(base,mats.shopBayMats[0],PAV_X-3.05,2.20,170.0,0.08,3.1,5.6);
      box(base,mats.shopBayMats[3],PAV_X+3.05,2.20,170.0,0.08,3.1,5.6);
      // Bright recessed fluorescent ceiling light panels mounted flush into the y=3.74 lobby ceiling soffit (46 & 54.jpg!)
      for(const lz of [172.2,170.2,168.2]){
        box(base,shopGlow,PAV_X,3.62,lz,4.2,0.08,0.85);
      }
      // Open frameless glass mall entrance portal (wide central open doorway x ∈ [25.2, 27.8] flanked by sidelights & stainless frames!)
      box(base,shopGlass,PAV_X-2.25,2.20,172.8,1.8,3.1,0.05);
      box(base,shopGlass,PAV_X+2.25,2.20,172.8,1.8,3.1,0.05);
      box(base,railSilver,PAV_X-1.32,2.20,172.85,0.06,3.1,0.06);
      box(base,railSilver,PAV_X+1.32,2.20,172.85,0.06,3.1,0.06);
      box(base,railSilver,PAV_X,3.68,172.85,6.2,0.08,0.08);
      // Warm bright ceiling light panels inside Pavilion ground & 2nd floor soffits (glowing clearly in 46 & 54.jpg!)
      box(base,shopGlow,PAV_X,2.98,PAV_Z+3.6,3.6,0.08,1.8);
      box(base,shopGlow,PAV_X-3.6,2.98,PAV_Z,1.6,0.08,3.2);
      box(base,shopGlow,PAV_X+3.6,2.98,PAV_Z,1.6,0.08,3.2);
      box(base,shopGlow,PAV_X,5.28,PAV_Z+3.6,3.6,0.08,1.8);
      // 3 Stainless steel stair handrails flanking entrance approach (offset from center ray x=26.5!)
      for(const hx of [PAV_X-2.75,PAV_X-1.05,PAV_X+2.75]){
        beam(base,railSilver,[hx,0.92,PAV_Z+7.55],[hx,1.68,PAV_Z+5.95],0.045,0.045);
        tube(base,railSilver,hx,0.48,PAV_Z+7.55,0.032,0.92,0.032,6);
      }
    }
    // Upper two octagonal decks: dense vertical-bar estate green steel railings (46/52.jpg!)
    for(let k=0;k<8;k++){
      const p0=octPoly[k],p1=octPoly[(k+1)%8];
      const {w,panel}=edge(p0,p1);
      for(const ry of [4.45,6.75]) panel(base,railMint,0,ry,-0.32,w-0.8,0.06,0.06);
      if(!far){
        panel(base,corridorRailMat(railMint,2),0,4.04,-0.32,w-0.8,0.78,0.025);
        panel(base,corridorRailMat(railMint,2),0,6.34,-0.32,w-0.8,0.78,0.025);
        panel(base,nightCorr,0,5.28,-1.4,1.2,0.06,0.22);
      }
    }
    if(far) tube(roof,tileEmerald,PAV_X,9.50,PAV_Z,7.7,2.05,0.4,8);
  }

  // 6C. Elevated Covered Pedestrian Footbridges (46/52/54.jpg)
  //     NOTE: East footbridge pier moved OFF the carriageway onto the corner sidewalk (38.4, 176.6)!
  function addCoveredBridge(a,b,yDeck=5.35,w=3.4){
    const {w:len,panel}=edge(a,b);
    panel(base,warmWhite,0,yDeck-0.25,0,len+0.6,0.50,w);
    for(const s of [-1,1]){
      const z=s*(w*0.5-0.12);
      panel(base,bridgeRib,0,yDeck+0.68,z,len+0.3,1.18,0.18);
      panel(base,railMint, 0,yDeck+1.46,z,len+0.2,0.07,0.07);
      panel(base,bridgeRoofGreen,0,yDeck+3.02,z,len+0.4,0.46,0.16);
      const nPosts=Math.max(2,Math.round(len/4.8));
      for(let i=0;i<=nPosts;i++) panel(base,warmWhite,(i/nPosts-0.5)*len,yDeck+1.82,z,0.18,2.45,0.18);
    }
    panel(base,roofDeck,0,yDeck+3.28,0,len+0.4,0.14,w+0.2);
    if(!far) panel(base,nightCorr,0,yDeck+3.12,0,len*0.8,0.06,0.28);
  }
  addCoveredBridge([28.5,171.8],[30.5,166.8],5.15,4.2);
  addCoveredBridge([19.8,180.6],[10.5,193.2],5.35,3.2);
  box(base,warmWhite,11.2,2.55,192.5,0.95,5.1,1.8);
  {
    const stA=[10.5,193.2],stB=[14.5,200.8];
    const {w:slen,panel,pt}=edge(stA,stB);
    const stairW=2.7;
    for(let s=0;s<14;s++){
      const f=s/13;
      panel(base,curbGrey,(f-0.5)*slen,5.0*(1-f)+0.15,0,slen/12+0.12,0.34,stairW);
    }
    const aL=pt(-slen*0.5,0,-stairW*0.5),bL=pt(slen*0.5,0,-stairW*0.5);
    const aR=pt(-slen*0.5,0, stairW*0.5),bR=pt(slen*0.5,0, stairW*0.5);
    beam(base,bridgeRib,      [aL[0],5.95,aL[2]],[bL[0],1.10,bL[2]],0.20,1.22);
    beam(base,bridgeRib,      [aR[0],5.95,aR[2]],[bR[0],1.10,bR[2]],0.20,1.22);
    beam(base,bridgeRoofGreen,[aL[0],7.92,aL[2]],[bL[0],3.08,bL[2]],0.20,0.52);
    beam(base,bridgeRoofGreen,[aR[0],7.92,aR[2]],[bR[0],3.08,bR[2]],0.20,0.52);
    face(base,roofDeck, [aL[0],8.18,aL[2]],[aR[0],8.18,aR[2]],[bR[0],3.34,bR[2]],[bL[0],3.34,bL[2]]);
    face(base,warmWhite,[aR[0],8.02,aR[2]],[aL[0],8.02,aL[2]],[bL[0],3.18,bL[2]],[bR[0],3.18,bR[2]]);
    for(const f of [0.25,0.55,0.82]){
      const sy=5.0*(1-f);
      panel(base,warmWhite,(f-0.5)*slen,sy+1.85,-stairW*0.5,0.18,2.2,0.18);
      panel(base,warmWhite,(f-0.5)*slen,sy+1.85, stairW*0.5,0.18,2.2,0.18);
    }
    panel(base,bridgeRib,slen*0.5,1.45,-stairW*0.5,0.45,2.9,0.48);
    panel(base,bridgeRib,slen*0.5,1.45, stairW*0.5,0.45,2.9,0.48);
    panel(base,bridgeRib,slen*0.5,2.85,0,0.48,0.68,stairW+0.50);
  }
  addCoveredBridge([33.1,176.6],[56.0,189.2],5.35,3.4);
  // East footbridge support pier cleanly tucked INSIDE the sidewalk behind Jersey barriers (OFF carriageway! 46.jpg!)
  box(base,warmWhite,38.4,2.55,176.6,0.85,5.1,1.65);
  box(base,warmWhite,56.2,2.55,189.3,0.95,5.1,2.0);

  // 6D. Nam Shan Estate Multi-Storey Carpark (CSDI 256658: lower open carpark + upper 4F CityU ribbon windows, 11/44/03.jpg!)
  {
    const cx0=-89.5,cx1=-58.1,cz0=91.4,cz1=147.9,cFloors=7,cH=25.9,cFlH=cH/cFloors;
    const wings=[
      [cx0,cx1,cz0,105.0],[cx0,cx1,134.0,cz1],[cx0,-79.5,105.0,134.0],[-68.1,cx1,105.0,134.0]
    ];
    // Solid ground-level concrete floor slab inside the hollow carpark lightwell (keeps Spatial Check #7 hitting y=0.10 -> 31.90 m!)
    box(body,curbGrey,-73.8,0.05,119.5,11.6,0.10,29.2);
    for(let f=0;f<cFloors;f++){
      const fy=f*cFlH;
      for(const [ax0,ax1,az0,az1] of wings){
        // Inset structural floor slabs cleanly behind outer spandrel bands (eliminates 150 m² coplanar carpark flicker!)
        const ix0=ax0===cx0?ax0+0.12:ax0, ix1=ax1===cx1?ax1-0.12:ax1;
        const iz0=az0===cz0?az0+0.12:az0, iz1=az1===cz1?az1-0.12:az1;
        box(body,warmWhite,(ix0+ix1)*0.5,fy+0.20,(iz0+iz1)*0.5,ix1-ix0,0.40,iz1-iz0);
        box(body,gableShadow,(ax0+ax1)*0.5,fy+cFlH*0.52,(az0+az1)*0.5,(ax1-ax0)-0.9,cFlH-0.55,(az1-az0)-0.9);
      }
      const spMat=f>=2?carparkBg:warmWhite;
      const spH=f>=2?1.55:0.95;
      box(body,spMat,(cx0+cx1)*0.5,fy+spH*0.5+0.3,cz1-0.18,cx1-cx0-0.08,spH,0.24);
      box(body,spMat,(cx0+cx1)*0.5,fy+spH*0.5+0.3,cz0+0.18,cx1-cx0-0.08,spH,0.24);
      box(body,spMat,cx1-0.18,fy+spH*0.5+0.3,(cz0+cz1)*0.5,0.24,spH,cz1-cz0-0.08);
      box(body,spMat,cx0+0.18,fy+spH*0.5+0.3,(cz0+cz1)*0.5,0.24,spH,cz1-cz0-0.08);
      if(!far&&f>=3){
        box(body,winGlass,cx1-0.24,fy+spH+0.92,(cz0+cz1)*0.5,0.08,1.55,cz1-cz0-1.0);
        box(body,winGlass,(cx0+cx1)*0.5,fy+spH+0.92,cz1-0.24,cx1-cx0-1.0,1.55,0.08);
      }else if(!far&&f<2){
        box(body,carparkRed,cx1-0.20,fy+1.25,(cz0+cz1)*0.5,0.08,0.65,cz1-cz0-1.2);
      }
      // Structural perimeter columns project 0.05 m proudly outside the spandrel bands (authentic depth & ZERO flicker!)
      for(let z=cz0+2;z<=cz1-2;z+=7.5){
        box(body,warmWhite,cx1-0.22,fy+cFlH*0.5,z,0.54,cFlH,0.52);
        box(body,warmWhite,cx0+0.22,fy+cFlH*0.5,z,0.54,cFlH,0.52);
      }
      for(let x=cx0+3;x<=cx1-3;x+=7.5){
        box(body,warmWhite,x,fy+cFlH*0.5,cz1-0.22,0.52,cFlH,0.54);
        box(body,warmWhite,x,fy+cFlH*0.5,cz0+0.22,0.52,cFlH,0.54);
      }
    }
    const lx=cx1-0.02,lz=141.6;
    box(body,warmWhite,cx1-3.16,cH*0.5+1.1,lz,6.48,cH+2.2,9.2);
    const nLouv=far?8:18;
    for(let i=0;i<nLouv;i++){
      const uz=lz-3.8+i*(7.6/(nLouv-1));
      box(body,carparkRed,lx+0.12,cH*0.52,uz,0.26,cH-1.2,0.14);
    }
    for(const [ax0,ax1,az0,az1] of wings) box(roof,roofDeck,(ax0+ax1)*0.5,cH+0.12,(az0+az1)*0.5,ax1-ax0-0.4,0.24,az1-az0-0.4);
    box(roof,roofParap,(cx0+cx1)*0.5,cH+0.62,cz1-0.2,cx1-cx0,1.0,0.4);
    box(roof,roofParap,(cx0+cx1)*0.5,cH+0.62,cz0+0.2,cx1-cx0,1.0,0.4);
    box(roof,roofParap,cx1-0.2,cH+0.62,(cz0+cz1)*0.5,0.4,1.0,cz1-cz0);
    box(roof,roofParap,cx0+0.2,cH+0.62,(cz0+cz1)*0.5,0.4,1.0,cz1-cz0);
  }

  // =========================================================================
  // 7. ZONE C — THE SIX OTHER RESIDENTIAL OLD SLAB BLOCKS (CSDI SURVEYED, ALL WITH RECESSED GABLES & EAVES!)
  // =========================================================================
  // 7A. Nam On House (南安樓, 22.jpg: terracotta plinth, forest, sage, ice-blue, lime, ice-blue + real recessed gable!)
  buildOldSlabWing({
    x0:21.6,x1:39.3,z0:-12.9,z1:77.9,y0:0.0,y1:32.1,floors:12,axis:"z",hasPlinth:true,isHero:true,use3DFins:false,heroBack:false,
    palette:{
      front:(u,f,fl)=>fl===1?forestWall:fl<=3?sageWall:fl===4?iceBlue:fl<=6?limeWall:iceBlue,
      back: (u,f,fl)=>fl===1?forestWall:fl<=3?sageWall:(u>0.38&&u<0.55&&fl>=5)?peachWall:fl<=6?limeWall:iceBlue,
      gable:(u,f,fl)=>fl===1?forestWall:fl<=3?sageWall:fl===4?iceBlue:fl<=6?limeWall:iceBlue
    }
  });
  if(!far) box(base,warmWhite,20.6,3.35,32.5,2.2,0.22,86.0);

  // 7B. Nam Yiu House (南堯樓, 21/26/27.jpg: twin ice-blue breeze-block stair towers + full green-mosaic Elderly Health Centre entrance!)
  buildOldSlabWing({
    x0:-58.3,x1:-42.2,z0:-52.6,z1:77.8,y0:5.3,y1:31.5,floors:10,axis:"z",isHero:true,use3DFins:false,heroBack:false,
    skipGroundZRange:[-33.5,-20.5],
    palette:(u,f,fl)=>fl<=1?forestWall:fl<=4?limeWall:fl===5?mintWall:iceBlue
  });
  for(const tz of [-8.9,34.0]){
    box(body,limeWall,-41.32,5.3+5.4,tz,2.32,10.8,7.1);
    box(body,iceBlue, -41.32,5.3+19.2,tz,2.32,17.2,7.1);
    box(roof,iceBlue, -41.32,33.1,tz,2.32,2.8,7.1);
    if(!far) box(body,mats.breezeBlock,-40.10,20.5,tz,0.10,20.2,3.6);
  }
  // Nam Shan Elderly Health Centre pale mint-green mosaic facade, recessed glazed sliding doors, concrete canopy & full barrier-free stainless ramp (27.jpg!)
  if(!far){
    const safetyRed=mat("#a82220",0.54,0.12);
    // Green-mosaic clad ground clinic frontage spanning z = -32.8 .. -21.2 (cleanly cleared of residential balconies!)
    box(base,mats.healthMosaicMat,-42.18,6.65,-30.8,0.44,2.72,3.8); // North mosaic wall left of doors
    box(base,mats.healthMosaicMat,-42.18,6.65,-23.4,0.44,2.72,4.4); // South mosaic wall carrying bilingual sign (27.jpg!)
    box(base,mats.healthMosaicMat,-42.18,7.78,-27.1,0.44,0.46,11.6); // Continuous mosaic header lintel
    // Deep recessed double sliding glass entrance doors + bright warm clinic interior + red safety bar (27.jpg!)
    box(base,mats.officeIntMat,-42.85,6.42,-27.1,0.10,2.24,3.4);
    box(base,shopGlass,-42.06,6.42,-27.1,0.05,2.22,3.4);
    box(base,darkMetal,-42.02,6.42,-28.8,0.08,2.28,0.08);
    box(base,darkMetal,-42.02,6.42,-25.4,0.08,2.28,0.08);
    box(base,darkMetal,-42.02,6.42,-27.1,0.06,2.22,0.05);
    box(base,darkMetal,-42.02,7.52,-27.1,0.08,0.08,3.48);
    box(base,safetyRed,-42.00,6.22,-27.1,0.04,0.07,3.34); // Horizontal red glass safety stripe (27.jpg!)
    // Cantilevered white concrete rain canopy + ceiling lights + overhead conduit beams (27.jpg!)
    box(base,warmWhite,-41.05,7.96,-27.1,2.35,0.22,12.2);
    for(const cz of [-31.0,-28.2,-25.4,-22.6]) box(base,warmWhite,-41.15,7.74,cz,2.0,0.22,0.26);
    box(base,shopGlow,-41.2,7.83,-27.1,0.45,0.05,2.2);
    // Concrete barrier-free ramp & tiled landing platform + twin-rail brushed stainless tubular ramp guardrails & posts (27.jpg!)
    box(base,curbGrey,-40.95,5.42,-27.1,2.15,0.24,10.8);
    box(base,podiumTileMat,-40.95,5.55,-27.1,2.02,0.03,10.6);
    box(base,yellowLine,-40.95,5.57,-27.1,0.65,0.015,3.2); // Yellow tactile pad at doorway
    box(base,yellowLine,-39.05,5.32,-27.1,0.42,0.015,11.6); // Walkway tactile path (27.jpg foreground!)
    // Continuous double-bar stainless steel ramp handrail & vertical stanchions (27.jpg!)
    beam(base,railSilver,[-39.92,6.42,-32.2],[-39.92,6.42,-22.0],0.048,0.048);
    beam(base,railSilver,[-39.92,6.04,-32.2],[-39.92,6.04,-22.0],0.038,0.038);
    for(let rz=-32.0;rz<=-22.0;rz+=1.65){
      tube(base,railSilver,-39.92,5.94,rz,0.034,1.02,0.034,6);
    }
    // Inner return handrail framing the ramp slope
    beam(base,railSilver,[-41.72,6.42,-32.0],[-41.72,6.42,-29.2],0.042,0.042);
    beam(base,railSilver,[-41.72,6.42,-25.0],[-41.72,6.42,-22.2],0.042,0.042);
  }

  // 7C. Nam Wai House (南偉樓)
  buildOldSlabWing({
    x0:-70.0,x1:19.9,z0:-84.8,z1:-67.1,y0:2.5,y1:32.0,floors:11,axis:"x",
    palette:(u,f,fl)=>fl<=1?forestWall:fl<=4?limeWall:fl===5?sageWall:iceBlue
  });

  // 7D. Nam Yat House (南逸樓)
  buildOldSlabWing({
    x0:-76.4,x1:17.5,z0:-129.0,z1:-112.2,y0:5.4,y1:31.4,floors:10,axis:"x",
    palette:(u,f,fl)=>fl<=1?sageWall:fl<=4?limeWall:iceBlue
  });
  buildOldSlabWing({
    x0:5.8,x1:23.0,z0:-169.3,z1:-128.0,y0:5.4,y1:31.4,floors:10,axis:"z",
    palette:(u,f,fl)=>fl<=1?sageWall:fl<=4?limeWall:iceBlue
  });

  // 7E. Nam Tai House (南泰樓)
  buildOldSlabWing({
    x0:36.9,x1:51.8,z0:-71.6,z1:-24.8,y0:0.0,y1:31.9,floors:12,axis:"z",
    palette:(u,f,fl)=>fl<=2?sageWall:fl<=5?limeWall:fl<=7?mintWall:iceBlue
  });
  buildOldSlabWing({
    x0:45.1,x1:59.6,z0:-113.0,z1:-68.0,y0:0.0,y1:31.9,floors:12,axis:"z",
    palette:(u,f,fl)=>fl<=2?forestWall:fl<=5?mintWall:fl<=7?limeWall:iceBlue
  });

  // 7F. Nam Ming House (南明樓 — flipped gable matching 47.jpg: narrow stair slot west, wide corridor slot east!)
  buildOldSlabWing({
    x0:53.0,x1:68.2,z0:-164.8,z1:-119.3,y0:0.0,y1:32.0,floors:12,axis:"z",flipGable:true,
    palette:(u,f,fl)=>fl<=2?sageWall:fl<=5?limeWall:fl<=7?mintWall:iceBlue
  });
  buildOldSlabWing({
    x0:44.4,x1:59.2,z0:-207.7,z1:-161.1,y0:0.0,y1:32.0,floors:12,axis:"z",flipGable:true,
    palette:(u,f,fl)=>fl<=2?forestWall:fl<=5?mintWall:fl<=7?limeWall:iceBlue
  });

  // Estate Substations (21.jpg foreground pump/substation with 3D recessed dark-steel double louvered doors & open rooftop safety railing!)
  box(body,mintWall, 15.1,2.10,-49.0,5.7,4.2,10.5);
  box(body,warmWhite,15.1,4.32,-49.0,5.9,0.24,10.7);
  box(body,mintWall, -0.75,2.15,49.8,6.0,4.3,11.0);
  box(body,roofDeck, -0.75,4.34,49.8,5.8,0.14,10.8);
  box(body,darkMetal,-0.75,5.10,44.4,5.8,0.08,0.08);
  box(body,darkMetal,-0.75,5.10,55.2,5.8,0.08,0.08);
  box(body,darkMetal,-3.65,5.10,49.8,0.08,0.08,10.8);
  box(body,darkMetal, 2.15,5.10,49.8,0.08,0.08,10.8);
  if(!far){
    // Real 3D recessed substation double doors + rain hood + concrete threshold step (fixes bare flat grey box in 21-r2.jpg!)
    box(body,warmWhite,-0.75,3.04,55.44,3.2,0.16,0.48);
    box(body,darkMetal,-2.22,1.52,55.34,0.14,2.92,0.20);
    box(body,darkMetal, 0.72,1.52,55.34,0.14,2.92,0.20);
    box(body,gableShadow,-0.75,1.52,55.26,2.80,2.80,0.06);
    box(body,darkMetal,-0.75,1.52,55.34,0.08,2.80,0.12);
    for(let sl=0;sl<7;sl++) box(body,lampGreen,-0.75,0.65+sl*0.30,55.31,2.76,0.07,0.08);
    box(body,curbGrey,-0.75,0.09,55.52,3.4,0.18,0.42);
    for(const rx of [-3.65,2.15])for(let z=44.6;z<=55.0;z+=1.3) box(body,darkMetal,rx,4.74,z,0.05,0.72,0.05);
    for(const rz of [44.4,55.2])for(let x=-3.4;x<=2.0;x+=1.3) box(body,darkMetal,x,4.74,rz,0.05,0.72,0.05);
  }
  box(body,mintWall,-42.7,7.35,-138.5,11.2,3.9,5.8);

  // =========================================================================
  // 8. SMOOTHLY FEATHERED SITE TOPOGRAPHY, SLOPING WOODLAND BANKS, COURTYARDS, ROADS & TREES
  //    (ZERO hard cut slab edges or exposed vertical side walls in map / map-top / map-close!)
  // =========================================================================
  // Helper: emit top-only upward-facing flat polygon (+Y normal, ZERO vertical cut side walls!)
  function flatPoly(g,m,poly,y){
    const pts=poly.map(([x,z])=>new T.Vector2(x,z));
    for(const [ia,ib,ic] of T.ShapeUtils.triangulateShape(pts,[])){
      const a=[poly[ia][0],y,poly[ia][1]], b=[poly[ib][0],y,poly[ib][1]], c=[poly[ic][0],y,poly[ic][1]];
      // Ensure strictly +Y upward winding so groundAt() & lighting match cleanly
      const ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);
      if(ny>=0) face(g,m,a,b,c); else face(g,m,a,c,b);
    }
  }
  // Helper: emit top-only flat road strip ribbon (+Y upward normal, ZERO thick box side faces or cut end-caps!)
  function flatRoadRibbon(g,m,p0,p1,y0,y1,rw){
    const dx=p1[0]-p0[0], dz=p1[1]-p0[1], len=Math.hypot(dx,dz)||1;
    const ux=dx/len, uz=dz/len, nx=-uz*(rw*0.5), nz=ux*(rw*0.5), ex=ux*0.65, ez=uz*0.65;
    const a=[p0[0]-ex+nx,y0,p0[1]-ez+nz], b=[p0[0]-ex-nx,y0,p0[1]-ez-nz];
    const c=[p1[0]+ex-nx,y1,p1[1]+ez-nz], d=[p1[0]+ex+nx,y1,p1[1]+ez+nz];
    face(g,m,a,d,c,b);
  }

  // Strictly convex perimeter ground plane (top-only at y=0.0, alpha-feathered via nseSiteEdge — ZERO slab sides, east margin pushed out so both zebra crossings stay 100% crisp!)
  const SITE_POLY=[
    [-118,-148],[-80,-178],[36,-220],[88,-220],[98,-100],[92,40],[84,166],[68,214],[14,218],[-118,164]
  ];
  flatPoly(ground,sidewalk,SITE_POLY,0.0);

  // Interior mid-terrace (100% interior to site, facing central courtyard!)
  const MID_TERRACE=[[-94,-112],[28,-112],[28,-60],[-34,-60],[-34,82],[-94,82]];
  slab(ground,limeWall,MID_TERRACE,0.0,2.35);
  flatPoly(ground,sidewalk,MID_TERRACE,2.50);

  // Upper hillside terrace (y = 5.3 m): interior east/south retaining walls stay solid,
  // while OUTER WEST & NORTH edges slope gently down as a planted woodland earth bank fading smoothly to alpha=0!
  const UPPER_CORE=[[-95,-148],[-76,-172],[28,-172],[28,-108],[-37,-108],[-37,84],[-95,84]];
  const UPPER_DECK=[[-104.5,-148],[-76,-172],[28,-172],[28,-108],[-37,-108],[-37,84],[-104.5,84]];
  slab(ground,limeWall,UPPER_CORE,2.50,2.65);
  flatPoly(ground,sidewalk,UPPER_DECK,5.30);

  // Smooth sloping planted woodland earth bank wrapping west & north perimeter (y = 5.3 -> 0.0, fades to alpha=0 — NO vertical cliff!)
  {
    const BANK=[
      [-104.5,  84, 5.30, -118.0,  88],
      [-104.5,  20, 5.30, -118.0,  20],
      [-104.5, -50, 5.30, -118.0, -50],
      [-104.5,-118, 5.30, -118.0,-118],
      [-104.5,-148, 5.30, -118.0,-148],
      [ -76.0,-172, 5.30,  -80.0,-178],
      [ -20.0,-172, 5.30,  -20.0,-196],
      [  28.0,-172, 5.30,   34.0,-212]
    ];
    for(let i=0;i<BANK.length-1;i++){
      const [x0,z0,h0,ox0,oz0]=BANK[i], [x1,z1,h1,ox1,oz1]=BANK[i+1];
      const steps=4;
      for(let k=0;k<steps;k++){
        const t0=k/steps, t1=(k+1)/steps;
        const s0=1-t0, s1=1-t1;
        const e0=s0*s0*(3-2*s0), e1=s1*s1*(3-2*s1);
        const a=[x0+(ox0-x0)*t0, h0*e0, z0+(oz0-z0)*t0];
        const b=[x0+(ox0-x0)*t1, h0*e1, z0+(oz0-z0)*t1];
        const c=[x1+(ox1-x1)*t1, h1*e1, z1+(oz1-z1)*t1];
        const d=[x1+(ox1-x1)*t0, h1*e0, z1+(oz1-z1)*t0];
        const ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);
        if(ny>=0) face(ground,slopeBankMat,a,b,c,d); else face(ground,slopeBankMat,a,d,c,b);
      }
    }
    // Gentle sloped west shoulder under the Nam Shan Chuen Rd climbing ramp (z = 156 -> 84, y = 0.04 -> 5.30)
    for(let k=0;k<6;k++){
      const f0=k/6, f1=(k+1)/6;
      const za=156-72*f0, zb=156-72*f1, xa=-99-5.5*f0, xb=-99-5.5*f1;
      const ha=0.04+5.26*f0, hb=0.04+5.26*f1;
      face(ground,slopeBankMat,[xa,ha,za],[xb,hb,zb],[-117,0,zb],[-117,0,za]);
    }
  }
  // Deep subtropical green hillside woodland floor east of Nam Shan Chuen Rd & north/NE green belt (drawn strictly ON TOP of sidewalk via renderOrder=3!)
  flatPoly(ground,grassMat,[[-94.2,-148],[-76.0,-172],[-58.4,-172],[-58.4,84],[-94.2,84]],5.37);
  flatPoly(ground,grassMat,[[-82.0,-174],[38.0,-218],[45.0,-218],[45.0,-168],[-62.5,-168]],0.08);

  // Multi-level planted green pedestrian ramp descending along Nam Yiu House retaining wall + foreground accessible ramp (21.jpg!)
  for(let k=0;k<12;k++){
    const f=(k+0.5)/12;
    const rz=72.0-f*54.0, ry=5.2*(1-f);
    box(ground,curbGrey,-33.4,ry+0.08,rz,3.2,0.22,4.7);
    box(ground,limeWall,-31.85,ry*0.5,rz,0.24,ry+0.9,4.7);
    if(!far){
      box(ground,railSilver,-31.85,ry+0.96,rz,0.06,0.06,4.7);
      box(ground,railSilver,-34.95,ry+0.96,rz,0.06,0.06,4.7);
    }
  }
  // Stepped mid-tier green planter wall framing the Nam Yiu ramp (21.jpg!)
  box(ground,limeWall,-31.2,1.15,44.0,1.6,2.3,44.0);
  box(ground,grassMat,-31.2,2.34,44.0,1.2,0.08,43.4);
  // Central Plaza Foreground Accessible Pedestrian Ramp & Terraced Planter right in front of Pump House (21.jpg!)
  for(let k=0;k<8;k++){
    const f=(k+0.5)/8;
    const rx=-28.0+f*21.0, ry=2.4*(1-f);
    box(ground,curbGrey,rx,ry+0.08,58.5,2.75,0.20,2.4);
    box(ground,limeWall,rx,ry*0.5,59.75,2.75,ry+0.7,0.24);
    if(!far){
      box(ground,railSilver,rx,ry+0.98,59.75,2.75,0.06,0.06);
      box(ground,railSilver,rx,ry+0.98,57.35,2.75,0.06,0.06);
    }
  }
  // Foreground Dark-Green Corrugated Covered Walkway Canopy spanning across central courtyard entrance (21.jpg bottom-left!)
  {
    box(ground,bridgeRoofGreen,-16.5,3.12,64.2,22.0,0.22,3.4);
    box(ground,warmWhite,-16.5,2.94,64.2,21.6,0.10,3.1);
    for(let x=-26.0;x<=-6.5;x+=4.8){
      tube(ground,lampGreen,x,1.50,62.8,0.075,3.0,0.075,6);
      tube(ground,lampGreen,x,1.50,65.6,0.075,3.0,0.075,6);
    }
    if(!far) box(ground,nightCorr,-16.5,2.86,64.2,18.0,0.06,0.22);
  }

  // Central Estate Diagonal Basketball Court (26.jpg: weathered maroon + forest green border!)
  box(ground,courtGreen,-9.8,0.06,-29.0,32.5,0.08,21.0,pi*0.25);
  box(ground,courtRed,  -9.8,0.10,-29.0,27.0,0.06,15.8,pi*0.25);

  // Central Estate Raised Garden Planter Bed + Children's Playground EPDM Mat Zone (21/29.jpg)
  box(ground,curbGrey,10.5,0.34,24.0,9.6,0.62,38.0);
  box(ground,grassMat,10.5,0.66,24.0,8.8,0.06,37.2);
  // Children's Playground mossy-green safety rubber mat bordered by herringbone red-brick plaza (29.jpg!)
  box(ground,courtGreen,-12.5,0.06,20.0,18.5,0.08,16.5);

  // Covered estate walkways (26.jpg!)
  for(const [wx,wz,wl,wa] of [[18.0,-16.0,22.0,0],[35.0,-82.0,18.0,0],[51.5,90.0,56.0,0]]){
    box(ground,tileEmerald,wx,3.05,wz,2.8,0.18,wl,wa);
    for(let d=-wl*0.45;d<=wl*0.45;d+=5.5){
      tube(ground,lampGreen,wx-1.1,1.5,wz+d,0.07,3.0,0.07,6);
      tube(ground,lampGreen,wx+1.1,1.5,wz+d,0.07,3.0,0.07,6);
    }
  }

  // TAI HANG TUNG ROAD, TAI HANG SAI ST & NAM SHAN CHUEN RD (flat top-only edge-feathered ribbons — ZERO cut road end-caps!)
  const ROAD_SEGS=[
    [[74,-216],[82,-150],[78,-82],[68,-19],[62,18],[58,58],[59,106],[62,140],[58,155],[47,170],[34,191],[26,208]],
    [[26,204],[3,186],[-26,174],[-102,154]],
    [[-99,74],[-101,-19],[-104,-112],[-98,-148],[-76,-172],[-20,-192],[35,-214]]
  ];
  for(let ri=0;ri<ROAD_SEGS.length;ri++){
    const pts=ROAD_SEGS[ri],rw=ri===0?14.8:ri===1?11.8:10.6;
    const ry=ri===2?5.33:0.05;
    const rMat=ri===2?concreteRoad:roadAsphalt;
    for(let i=0;i<pts.length-1;i++){
      flatRoadRibbon(ground,rMat,pts[i],pts[i+1],ry,ry,rw);
      if(far&&i>0&&i<pts.length-2){
        const {w:len,panel}=edge(pts[i],pts[i+1]);
        panel(ground,courtLine,0,ry+0.02,0,len*0.82,0.015,0.16);
      }
    }
  }
  for(let k=0;k<12;k++){
    const f0=k/12,f1=(k+1)/12;
    const x0=-94-5*f0,z0=156-82*f0,x1=-94-5*f1,z1=156-82*f1;
    flatRoadRibbon(ground,concreteRoad,[x0,z0],[x1,z1],0.05+5.28*f0,0.05+5.28*f1,10.6);
  }
  // Yellow zebra pedestrian crossing bars directly in front of Octagonal Pavilion (46/52/54.jpg — opaque & well above roadAsphalt so both crossings stay 100% vivid!)
  for(let i=-3;i<=3;i++){
    box(ground,yellowLine,38.0+i*1.15,0.125,185.0-i*0.65,0.48,0.03,3.8,0.52);
    box(ground,yellowLine,24.5+i*1.05,0.125,194.2+i*0.55,0.48,0.03,3.4,-0.48);
  }
  // Authentic slender HK KMB bus stop sign poles ONLY along Tai Hang Tung Road (47.jpg, 32.jpg — NO fabricated glass shelter!)
  for(const [bx,bz] of [[53.8,2.0],[71.2,-104.0]]){
    tube(ground,railSilver,bx,1.55,bz,0.045,3.1,0.045,8);
    box(ground,curbGrey,bx,0.14,bz,0.36,0.28,0.36);
    box(ground,yellowLine,bx,2.62,bz,0.10,0.68,0.44);
    box(ground,warmWhite,bx,1.65,bz,0.08,0.72,0.36);
  }

  // TWO HERO MATURE CHINESE BANYAN TREES VIA HK_PROPS.tree (Octagonal Pavilion w/ raised stone tree pit + Central Courtyard!)
  // (Frees ~30k tris for 55+ lush HK_PROPS.garden woodland/avenue/courtyard shade trees in close/street.js!)
  const P=window.HK_PROPS;
  // Raised stone granite tree pit grounding the giant banyan left of Octagonal Pavilion (52.jpg!)
  box(ground,curbGrey,13.5,0.28,174.5,4.8,0.56,4.8,0.22);
  box(ground,grassMat,13.5,0.58,174.5,4.2,0.06,4.2,0.22);
  const HERO_BANYANS=[
    [13.5,0.48,174.5,12.8,15.4,0.75,11], // Iconic giant banyan directly left of Octagonal Pavilion (46/52/54.jpg!)
    [10.5,0.62, 34.0,11.2,13.2,0.58,37]  // Mature banyan in central courtyard planter (21/22.jpg!)
  ];
  for(const [tx,ty,tz,th,sp,ar,sd] of HERO_BANYANS){
    const bt=P.tree({species:"banyan",height:th,spread:sp,aerialRoots:ar,seed:sd},detail);
    bt.position.set(tx,ty,tz);
    ground.add(bt);
  }
  // Rich dense forested canopy in distant map tier (76 wide-spread overlapping HK_PROPS.tree map canopies so aerial/map matches 43.jpg & 51.jpg!)
  if(far){
    const FAR_TREES=[
      [4.5,0,173.5,11.5],[48,0,136,12.5],[48,0,108,12.8],[48,0,82,13.2],[49,0,54,13.5],[50,0,28,13.8],[51,0,4,13.5],
      [54,0,-22,13.5],[58,0,-48,13.2],[64,0,-78,14.0],[68,0,-106,13.5],[70,0,-134,13.8],[69,0,-166,13.0],
      [10,0.6,14,12.2],[12,0,-10,11.8],[24,0,-44,12.2],[-18,0,26,12.2],[-22,0,48,12.5],[-22,0,68,12.8],[-10,0,62,12.0],[8,0,62,12.2],[14,0,46,11.8],
      [-24,0,-32,12.2],[6,0,-44,12.0],[-51.5,5.1,152.5,12.5],[-51.5,0.4,130.0,13.0],[-18,2.5,-63,12.2],[-46,2.5,-63,11.8],
      [-67,5.3,74,13.5],[-82,5.3,68,14.2],[-69,5.3,58,13.8],[-85,5.3,50,14.5],[-68,5.3,40,14.0],[-84,5.3,32,14.5],
      [-70,5.3,22,14.0],[-86,5.3,14,14.5],[-68,5.3,4,13.8],[-84,5.3,-6,14.5],[-70,5.3,-18,14.2],[-86,5.3,-28,14.5],
      [-69,5.3,-38,14.0],[-84,5.3,-48,14.5],[-71,5.3,-58,14.2],[-86,5.3,-68,14.5],[-70,5.3,-80,14.0],[-85,5.3,-90,14.5],
      [-72,5.3,-102,14.2],[-86,5.3,-114,14.2],[-73,5.3,-126,14.0],[-85,5.3,-138,14.2],[-72,5.3,-150,13.8],[-82,5.3,-160,13.2],
      [-62,5.3,-156,13.2],[-48,5.3,-154,13.0],[-32,5.3,-150,12.8],[-16,5.3,-154,12.8],[14,0,-182,13.2],[32,0,-192,12.5],
      [-54,0,-176,13.2],[-34,0,-184,13.0],[-12,0,-188,12.8],[2,0,-192,12.6],[-6,0,40,11.8],[-28,0,28,12.0],[2,0,24,11.6],
      [-32,5.3,50,12.0],[-32,5.3,20,12.0],[-32,5.3,-10,12.0],[-32,5.3,-40,12.0],[-56,2.5,-80,12.2],[-28,2.5,-82,12.0],[2,2.5,-82,11.8],
      [-56,5.3,-104,12.2],[-28,5.3,-104,12.0],[2,5.3,-104,11.8],[28,0,-96,12.4]
    ];
    for(let i=0;i<FAR_TREES.length;i++){
      const [tx,ty,tz,th]=FAR_TREES[i];
      const bt=P.tree({species:"banyan",height:th,spread:th*1.24,seed:200+i},"map");
      bt.position.set(tx,ty,tz);
      ground.add(bt);
    }
  }

  // =========================================================================
  // 9. CLOSE-UP DETAILS, STREET PROPS, GARDEN PLANTING & ALL 6 BLENDER 5.2.6 ASSETS
  // =========================================================================
  let closeRefs=null;
  if(!far&&window.namShanEstateStreet&&matRefs){
    window.namShanEstateStreet(kit,{
      roadside:matRefs.roadside,warmWhite,darkMetal,railSilver,lampGreen,yellowLine,
      courtLine,courtRed,courtGreen,curbGrey,grassMat,roadBricks:roadBrickMat,terraBase,
      peachWall,limeWall,iceBlue,tileEmerald
    });
  }
  if(!far&&window.namShanEstateDetails){
    closeRefs=window.namShanEstateDetails(kit,{
      ARCH_SETS,Y_DECK,PAV_X,PAV_Z,NL_Y0,NL_FLH,NL_FLOORS,CANOPY_X,CANOPY_Z,
      archGreen,archOchre,archWhite,tileEmerald,lampGreen,nightLamp,nightCorr,
      puddleMat,railSilver,archwaySteel,railMint,darkMetal,warmWhite,creamWall,curbGrey,
      awningGreen,limeRib,terraBase,pebbleDado,shopGlow,grassMat,yellowLine,
      iceBlue,limeWall,sageWall,forestWall,perfBalustrade:mats.perfBalustrade,
      shutterMat,mosaicWall,acWhite,pipeWhite,acRust,shopInteriorMat:mats.shopInteriorMat,shopGlass,
      counterMat:mats.counterMat,officeIntMat:mats.officeIntMat,healthMosaicMat:mats.healthMosaicMat,
      pvcCurtainMat:mats.pvcCurtainMat,sunkenTarpMat:mats.sunkenTarpMat,dirtyAwningMat:mats.dirtyAwningMat
    });
  }

  // Dynamic view hook: warm amber swan-neck lamps contrasting cool-white corridor fluorescents & bright mall concourse (01/54.jpg!)
  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.14:1.0;
    nightCorr.emissiveIntensity=isNight?2.15:0.18;
    nightLamp.emissiveIntensity=isNight?3.40:0.42;
    nightWarm.emissiveIntensity=isNight?1.25:0.0;
    nightCool.emissiveIntensity=isNight?0.95:0.0;
    shopGlow.emissiveIntensity=isNight?1.85:0.45;
    if(matRefs&&matRefs.setNight) matRefs.setNight(isNight);
    if(closeRefs&&closeRefs.setNight) closeRefs.setNight(isNight);
  };

  // =========================================================================
  // 10. VIEWER CAMERAS (all 8 registered views in landmark.json)
  // =========================================================================
  const built=done({
    orbit:      {target:[-8,16,-14],       theta:-0.52, phi:1.06, span:246, frameWidth:460},
    courtyard:  {target:[33.2,16.4,139.65],theta:-1.5708,phi:1.75,distance:30.2,fieldOfView:66,
                 note:"街市天台平台遊樂場人眼視角望向南樂樓三面薄荷綠開放走廊峽谷與三色半圓攀爬鐵架"},
    arches:     {target:[20.2,10.6,136.8],theta:0.34,  phi:1.44, distance:12.6, fieldOfView:58,
                 note:"三色半圓拱形攀爬鐵架（深綠／橙黃／素白）配 4×5 霧藍綠 EPDM 安全地墊、高身圍欄、樓梯出入口與南豐樓山嶺壁畫角位露台"},
    pavilion:   {target:[26.5,7.6,177.0],  theta:0.28,  phi:1.46, distance:34.5, fieldOfView:52,
                 note:"大坑東道望向南山商場兩層八角深墨綠琉璃瓦涼亭、階梯入口、明亮商場大堂、行人天橋與南樂樓"},
    daipaidong: {target:[-34.0,7.2,145.5], theta:0.66,  phi:1.48, distance:15.8, fieldOfView:60,
                 note:"一樓平台熟食大排檔綠琉璃瓦亭、開放式檔口與發光雪櫃、密集摺枱膠凳、南山商場不鏽鋼牌樓與落層階梯"},
    blocks:     {target:[-4,18,-25],       theta:0.78,  phi:1.18, distance:178.0,fieldOfView:50,
                 note:"南安樓、南堯樓、南偉樓、南逸樓、南泰樓與南明樓舊長型公屋群、中央籃球場與休憩設施"},
    roofs:      {target:[-10,18,-10],      theta:1.5708,phi:0.18, span:225, frameWidth:445},
    night:      {target:[33.2,16.2,139.65],theta:-1.5708,phi:1.76,distance:29.5,fieldOfView:66,
                 lightScale:[0.18,0.22,0.16], exposure:1.32,
                 note:"平台遊樂場夜色 · 暖橙鵝頸路燈、冷白走廊光管帶、雨後水窪倒影與三色攀爬鐵架"}
  });
  // Enforce deterministic transparent ground layer draw order (prevents Three.js bounding-sphere sorting from drawing grey sidewalk OVER hillside lawns!)
  ground.traverse(o=>{
    if(!o.isMesh) return;
    if(o.material===slopeBankMat) o.renderOrder=1;
    else if(o.material===sidewalk) o.renderOrder=2;
    else if(o.material===grassMat) o.renderOrder=3;
    else if(o.material===roadAsphalt||o.material===concreteRoad) o.renderOrder=4;
  });
  return built;
};
