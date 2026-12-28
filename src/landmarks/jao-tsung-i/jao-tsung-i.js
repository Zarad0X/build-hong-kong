// 饒宗頤文化館 · Jao Tsung-I Academy (800 Castle Peak Road, Lai Chi Kok, 1910–1924 / revitalized 2014)
// Local metres about [114.14218, 22.33818] with heading = 47.8°:
//   +Z faces 227.8° SW (Castle Peak Road, Lower Zone Art Gallery & Main Entrance steps)
//   -Z faces  47.8° NE (Uphill across Middle Zone F–K & Upper Zone Heritage Lodge A–E)
//   +X faces 137.8° SE (Parallel to Art Gallery, Heritage Hall, Lotus Pond & Old Guard Room Block N)
//   -X faces 317.8° NW (NW Main Entrance monolith & Upper Zone Block E)
// Map tiers ("map", "mapExterior") sit flat near street level (terrain 0/0);
// Single-model viewer (detail === undefined) models the full contoured 3-tier Lai Chi Kok hillside.
window.buildJaoTsungI=detail=>{
  const kit=window.makeLandmarkParts("jao-tsung-i",detail);
  const {T,far,hk,pi,metal,mat,emit,box,tube,beam,face,slab,edge,body,base,roof,ground,done}=kit;
  const viewer=detail===undefined;
  const D2R=pi/180;

  // Historically calibrated material palette (photo-matched & CIELAB-measured to 2012–2019 dated Wikimedia refs):
  const redBrick=mat(0xb48a78,.93,.02);          // 1910s dusty weathered multi-tone hand-laid English-bond red brick (20/21/22.jpg — restrained saturation!)
  const atriumBrick=mat(0xb86a4b,.89,.02);       // Middle Zone Skylight Atrium brighter warm orange-red fair-faced brickwork (12.jpg!)
  const liftBrick=mat(0xb4836e,.90,.02);         // 2012 revitalized red-brick lift shaft (06.jpg, 10.jpg)
  const whitePlaster=mat(0xe2d4ae,.90,.02);      // Middle & Upper Zone warm cream-ivory painted brickwork (16.jpg, 17.jpg, 18.jpg — CIELAB matched!)
  const plasterShade=mat(0xc8bc9a,.90,.02);      // Warm weathered cornice soffits, belt courses & shaded mouldings
  const graniteWall=mat(0x646258,.95,.02);       // Coarse dark mossy rough-hewn granite rubble retaining walls (麻石護土牆, 05.jpg, 17.jpg)
  const graniteLight=mat(0xb0ada3,.88,.02);      // Dressed pale-grey granite windowsills, lintels, steps, quoins & kerbs (21.jpg!)
  const concreteMat=mat(0xb8b3a6,.90,.02);       // Weathered architectural warm-grey concrete stairs, lift bands, retaining wall & skybridges
  const midPaveMat=mat(viewer?0x949188:0x76756f,.91,.02);        // Middle Zone restrained weathered stone-grey promenade slabs (harmonious on dark map!)
  const upPaveMat=mat(viewer?0x8e8b82:0x72716b,.90,.02);         // Upper Zone Heritage Lodge restrained stone-grey courtyard slabs
  const darkMetal=mat(0x212628,.48,.32);         // Matte charcoal-black wrought-iron railings, gutters, downpipes & gates
  const verandaSoffit=mat(0x2d2822,.92,.02);     // Dark weathered timber underside of Heritage Hall verandah eaves (03.jpg, 14.jpg!)
  const greenWood=mat(0x1b2b22,.64,.05);         // Historic deep forest-green timber casement window frames
  const blackDoorWood=mat(0x171b1a,.62,.06);     // Deep matte charcoal-black heritage double timber doors (21.jpg, 22.jpg!)
  const brassMat=metal(0xb89652,.32);            // Vertical polished brass door pull handles (21.jpg!)
  const shutterRecess=mat(0xc2c4be,.86,.02);     // Pale warm-grey horizontal interior venetian blinds behind glass (06.jpg, 21.jpg!)
  const paleTile=mat(0xaf9983,.94,.02);          // Lower Zone matte weathered pale-terracotta Chinese double-barrel clay tiles (07.jpg, 10.jpg!)
  const charcoalTile=mat(0x3a3c3d,.92,.03);      // Middle & Upper Zone matte neutral dark-charcoal Chinese clay barrel tiles (16.jpg, 18.jpg!)
  const paleSlateTile=mat(0x73716b,.91,.03);     // Block C weathered pale-charcoal clay roof tiles
  const ridgeCream=mat(0xa2907c,.90,.02);        // Weathered buff-terracotta ridge caps (Lower Zone)
  const ridgeDark=mat(0x3a3d41,.88,.04);         // Continuous matte charcoal-grey roof ridge & fascia caps (Middle/Upper Zones)
  const herringPave=mat(0x7d7b74,.91,.02);       // Lower Zone weathered neutral warm-grey 2:1 herringbone clay brick paving (03.jpg, 11.jpg, 14.jpg!)
  const drainGrateMat=mat(0x98968e,.86,.04);     // Pale-grey slotted drainage channel cover slabs dividing herringbone courtyard (03.jpg!)
  const slateDark=mat(0x24282c,.58,.12);         // Lotus Pond honed dark charcoal granite coping & statue plinth
  const pondWater=mat(0x0b1414,.06,.32);         // "天光雲影" deep mirror-black reflective pond water (11.jpg, 14.jpg!)
  const asphaltMat=mat(viewer?0x767570:0x223038,.93,.02);        // Castle Peak Road weathered grey concrete carriageway (dusk slate on dark map!)
  const lawnMat=mat(0x42562f,.95,.01);           // Natural muted Hong Kong turf & courtyard grass patches
  const hillGrass=mat(0x324624,.96,.01);         // Subtropical hillside woodland & scrub slope base
  const mapGroundMat=mat(0x1b271c,.96,.01);      // Deep restrained dark-olive woodland ground for seamless flat map integration
  const earthSlope=mat(0x747065,.95,.01);        // Weathered moss-streaked shotcrete embankment below Art Gallery (02.jpg!)
  const warmWood=mat(0x523b28,.78,.04);          // Courtyard benches, timber sun trellis, woven bamboo screen & slim signpost
  const bronzeMat=mat(0x6e5942,.60,.36);         // Weathered patinated antique cast-bronze statue of Prof. Jao Tsung-I (readable sculptural contrast!)
  const barkMat=mat(0x5c5244,.94,.02);           // Gnarled ancient banyan bark for wall-clasping root buttresses (05.jpg!)
  const ochreBoulder=mat(0x98784e,.92,.02);      // Smooth natural weathered ochre-tan courtyard boulders (天光雲影三石, 03.jpg!)
  const lotusLeaf=mat(0x3d622d,.82,.02);         // Botanical lotus leaves, floating lily pads & wispy papyrus tufts
  const lotusPink=mat(0xdba1ab,.72,.02);         // Blush-pink lotus blossoms
  const railGrey=mat(0xc4c2b9,.55,.22);          // Pale-grey painted steel balusters on Middle/Upper Zone exterior stairs (15.jpg!)
  const whiteSteel=mat(0xe6e4dc,.48,.22);        // Skylight Atrium crisp white painted steel I-beam portal frames (12.jpg!)
  // Custom non-city-envmap hillside window glass (ZERO skyscraper reflections! 06.jpg, 21.jpg)
  const glassMat=new T.MeshStandardMaterial({color:0x1b2b2c,roughness:0.16,metalness:0.24,transparent:true,opacity:0.42,depthWrite:false});
  // Translucent milky frosted glass canopy (bright soft daylight inside Atrium in viewer; calm stone-glass on dark map so no pure-white glare!)
  const skylightGlass=viewer
    ? new T.MeshStandardMaterial({color:0xd8e0dc,emissive:0xc6d0ca,emissiveIntensity:0.14,roughness:0.60,metalness:0.04,transparent:true,opacity:0.74,depthWrite:false,side:T.DoubleSide})
    : new T.MeshStandardMaterial({color:0x4e5b61,roughness:0.68,metalness:0.08,transparent:true,opacity:0.56,depthWrite:false,side:T.DoubleSide});
  // Warm interior amber glow behind glazed café/atrium doors & Old Guard Room window (05.jpg, 12.jpg!)
  const warmDoorGlass=new T.MeshStandardMaterial({color:0xd8a86a,emissive:0xc88a42,emissiveIntensity:0.55,roughness:0.25,metalness:0.08});
  // Bright warm-white illuminated gallery interior plaster & exposed rafters inside Heritage Hall open door (22.jpg!)
  const galleryIntWall=new T.MeshStandardMaterial({color:0xf2ece0,emissive:0xe6dcc8,emissiveIntensity:0.52,roughness:0.86,metalness:0.02});
  const innerDark=mat(0x121618,.96,.02);
  const warmGlow=mat(0xf7dfaa,.32,0,{emissive:0xf4c46a,emissiveIntensity:0.65});
  const spotWhite=mat(0xf2f0e8,.40,.12,{emissive:0xeee8d8,emissiveIntensity:0.25});
  const nightGlowMat=mat(0xfadca0,.34,0,{emissive:0xffc258,emissiveIntensity:0.0});
  const umbrellaGreen=mat(0x2d5136,.86,.02);     // Upper Zone & Atrium patio garden parasols

  // Flat-map datum vs. full contoured 3-tier hillside viewer datum:
  // On the map ("map" & "mapExterior"), all 3 zones stay levelled at Y = 2.0 m (terrain = 0/0!)
  // while Lower Zone stays at identical Y = 2.0 m across both mapExterior and viewer!
  const Y=viewer
    ? {road:0.0,lower:2.0,middle:12.2,upper:22.8}
    : {road:0.0,lower:2.0,middle:2.0,upper:2.0};

  // True Castle Peak Road (青山道) centreline from OSM context:
  // Runs at ~14.5° SE across +Z front, cleanly clearing Old Guard Room & Block N!
  const ROAD_SLOPE=0.259;
  const roadZ=x=>59.1+ROAD_SLOPE*x;      // carriageway centreline
  const kerbNorthZ=x=>roadZ(x)-5.7;      // campus-side kerb line
  const kerbSouthZ=x=>roadZ(x)+5.7;      // opposite-side kerb line
  const ROAD_ANG=-Math.atan(ROAD_SLOPE); // Three.js Y rotation aligning +X along road

  // Exact surveyed building registry (LandsD Z20 1:1000 basemap + OSM way/186494535)
  const blocks={
    // Lower Zone (Y = 2.0 m)
    P:{x:  5.92,z: 38.03,L:35.76,W: 7.99,rot:  0.0*D2R},   // 藝術館 The Gallery (11 bays!)
    Q:{x:  9.08,z: 25.55,L:19.60,W: 6.40,rot:  0.0*D2R},   // 保育館 Heritage Hall (7 colonnade bays)
    W:{x: -6.66,z: 26.20,L: 8.96,W: 3.40,rot: 63.9*D2R},   // 接待處 Reception & Souvenir Corner
    N:{x: 62.24,z: 54.90,L:15.56,W: 4.00,rot: -8.8*D2R},   // N座 / 舊更亭南翼
    // Middle Zone (Y = 12.2 m in viewer, 2.0 m on flat map)
    F:{x:  7.08,z:-36.34,L:30.32,W:12.93,rot: 43.6*D2R},   // F座 展覽館
    G:{x: 17.69,z:-19.87,L:23.40,W:10.50,rot: 43.5*D2R},   // G座 博雅堂
    H:{x: 31.31,z: -5.82,L:23.40,W:10.60,rot: 43.5*D2R},   // H座 餐廳 (銀杏館)
    I:{x: 45.10,z:  8.44,L:23.40,W:10.50,rot: 43.7*D2R},   // I座 演藝廳
    J:{x: 58.59,z: 22.57,L:23.40,W:10.60,rot: 43.5*D2R},   // J座 修學精舍 / 文化講堂
    K:{x: 70.60,z: 36.10,L:25.30,W:11.00,rot: 44.5*D2R},   // K座 藝術工房、辦公室
    L:{x: 28.38,z:-53.78,L:14.80,W:10.80,rot: 43.6*D2R},   // L座 東翼附樓
    atrium:{x:38.20,z:1.31,L:21.20,W:9.60,rot:43.6*D2R},   // 中庭 Skylight Atrium (between H & I)
    // Upper Zone — 翠雅山房 Heritage Lodge (Y = 22.8 m in viewer, 2.0 m on flat map)
    A:{x:-41.72,z:-69.65,L:24.99,W:10.41,rot:-21.7*D2R},   // A座 琴
    B:{x:-48.43,z:-54.63,L:24.99,W:10.25,rot:-21.7*D2R},   // B座 棋
    C:{x:-54.43,z:-39.33,L:25.06,W:10.32,rot:-21.8*D2R},   // C座 詩
    D:{x:-60.19,z:-24.48,L:25.07,W:10.50,rot:-21.5*D2R},   // D座 書
    E:{x:-69.19,z: -6.19,L:24.97,W:10.46,rot:-38.5*D2R},   // E座 畫
  };

  // ============================================================================
  // ANALYTICAL CONTOURED HILLSIDE HEIGHTFIELD (viewer only; flat Y = 2.0 on map)
  // ============================================================================
  const clamp01=v=>v<0?0:v>1?1:v;
  const smoothstep=(a,b,x)=>{const t=clamp01((x-a)/(b-a));return t*t*(3-2*t);};
  const mix=(a,b,t)=>a+(b-a)*t;

  function sdPoly(x,z,poly){
    let minD2=1e9,inside=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const [ax,az]=poly[i],[bx,bz]=poly[j];
      const dx=bx-ax,dz=bz-az;
      const t=clamp01(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1));
      const ex=x-(ax+dx*t),ez=z-(az+dz*t);
      const d2=ex*ex+ez*ez;
      if(d2<minD2) minD2=d2;
      if(((az>z)!==(bz>z))&&(x<(bx-ax)*(z-az)/(bz-az+1e-9)+ax)) inside=!inside;
    }
    return (inside?-1:1)*Math.sqrt(minD2);
  }

  function fbm2(x,z){
    const s1=Math.sin(x*0.055+0.4)*Math.cos(z*0.052-0.7);
    const s2=Math.sin((x*0.095-z*0.082)+1.9)*0.55;
    const s3=Math.cos((x*0.17+z*0.15)-0.6)*0.25;
    const s4=Math.sin(x*0.31-z*0.27+2.2)*0.11;
    return s1+s2+s3+s4;
  }

  const polyLower=[[-15.5,44.2],[27.8,44.2],[27.8,20.0],[17.5,14.8],[-12.5,19.5],[-15.5,32.0]];
  const polyMid=[[-7.5,-45.5],[28.0,-62.5],[41.0,-52.0],[85.5,33.5],[74.5,50.0],[48.5,39.0],[24.0,12.5],[12.5,-4.0],[-3.0,-25.0]];
  const polyUp=[[-80.5,7.0],[-75.5,-44.0],[-51.0,-80.5],[-25.5,-75.5],[-24.0,-44.0],[-34.0,-15.5],[-46.0,1.5],[-67.5,12.5]];
  const polyCrest=[[-42.0,-81.5],[-14.0,-83.5],[14.0,-76.5],[22.0,-64.0],[4.0,-57.5],[-22.0,-61.0]];
  const polyCampus=[[-94,-38],[-64,-92],[42,-90],[90,32],[79,64],[44,64],[-14,50],[-48,30],[-88,10]];

  function hillY(x,z){
    if(!viewer){
      const dRd=z-kerbNorthZ(x);
      if(dRd>0) return 0.0;
      const dLow=sdPoly(x,z,polyLower);
      if(dLow<=1.5) return 2.0;
      const ramp=smoothstep(0.0,-4.5,dRd);
      const dCamp=sdPoly(x,z,polyCampus);
      const edgeFade=1.0-smoothstep(0.0,10.0,dCamp);
      return 2.0*ramp*edgeFade;
    }
    const dKerb=z-kerbNorthZ(x);
    if(dKerb>0.6) return 0.0;

    const dLow=sdPoly(x,z,polyLower);
    const dMid=sdPoly(x,z,polyMid);
    const dUp=sdPoly(x,z,polyUp);
    const dCrest=sdPoly(x,z,polyCrest);
    const dCamp=sdPoly(x,z,polyCampus);

    const tLow=1.0-smoothstep(-0.4,5.0,dLow);
    const tMid=1.0-smoothstep(-0.4,15.5,dMid);
    const tUp=1.0-smoothstep(-0.4,18.5,dUp);
    const tCrest=1.0-smoothstep(-1.0,18.0,dCrest);

    const roadRamp=smoothstep(0.6,-4.2,dKerb);
    let h=2.0*roadRamp;
    const hMid=mix(h,12.2,Math.pow(tMid,0.88));
    const hUp=mix(hMid,22.8,Math.pow(tUp,0.86));
    const hAll=mix(hUp,25.6+1.1*Math.sin(x*0.04)*Math.cos(z*0.04),tCrest*0.72);
    h=Math.max(hMid,hAll);

    const flatLow=1.0-smoothstep(-1.2,1.6,dLow);
    const flatMid=1.0-smoothstep(-1.2,1.8,dMid);
    const flatUp=1.0-smoothstep(-1.2,2.0,dUp);

    const unbuilt=clamp01(1.0-Math.max(flatLow,flatMid,flatUp))*(1.0-smoothstep(-5.0,0.0,dKerb));
    h+=fbm2(x,z)*1.15*unbuilt;

    if(flatLow>0) h=mix(h,2.0,flatLow);
    if(flatMid>0) h=mix(h,12.2,flatMid);
    if(flatUp>0)  h=mix(h,22.8,flatUp);

    // Expose Middle Zone SW rough-hewn granite retaining wall (11.jpg, 14.jpg, 17.jpg):
    const wallLine=(x+4.0)*1.18-(z+26.0);
    if(wallLine<2.5&&wallLine>-14.0&&x>-8.0&&x<56.0&&z>-28.0&&z<44.0&&dLow>0.0){
      const frontT=smoothstep(2.2,-1.5,wallLine)*(1.0-smoothstep(-6.0,-14.0,wallLine));
      const dropWall=mix(h,Math.min(h,6.4+fbm2(x,z)*0.75),frontT*0.78);
      h=Math.min(h,dropWall);
    }

    // Softly roll outer hill flanks gently down to y = 0.0 across a broad wooded apron (<= 1.4m by dCamp=12.2 so opaque core seals y=1.6m cleanly!)
    const outerSkirt=1.0-smoothstep(-8.0,14.5,dCamp);
    h=mix(0.0,h,Math.pow(outerSkirt,0.85));
    if(dKerb>-2.6){
      const kRamp=smoothstep(0.4,-2.6,dKerb);
      h=Math.min(h,2.0*kRamp+Math.max(0,h-2.0)*smoothstep(-2.6,-6.5,dKerb));
    }
    return h;
  }

  function meshHillY(x,z){
    let y=hillY(x,z);
    if(!viewer) return y;
    const dLow=sdPoly(x,z,polyLower);
    const dMid=sdPoly(x,z,polyMid);
    const dUp=sdPoly(x,z,polyUp);
    if(dLow<1.4) y=Math.min(y,1.72);
    if(dMid<0.6) y=Math.min(y,12.02);
    if(dUp<0.6)  y=Math.min(y,22.62);
    // Clear wedge drop-off bay, NW entrance monolith plaza, NW granite steps & SE road retaining wall cleanly!
    if(z>43.2&&x>-20.5&&x<46.5){
      const tClear=smoothstep(43.2,44.8,z)*smoothstep(-20.5,-18.4,x)*(1.0-smoothstep(43.5,46.5,x));
      y=mix(y,-0.16,tClear);
    }
    return y;
  }

  // Close-detail helper (only loaded in mapExterior & viewer, ZERO distant leakage!)
  const fine=far?null:window.jaoTsungIDetails(kit,{
    redBrick,atriumBrick,liftBrick,whitePlaster,plasterShade,graniteWall,graniteLight,concreteMat,
    midPaveMat,upPaveMat,darkMetal,verandaSoffit,greenWood,blackDoorWood,brassMat,shutterRecess,
    paleTile,charcoalTile,paleSlateTile,ridgeCream,ridgeDark,herringPave,drainGrateMat,slateDark,
    pondWater,asphaltMat,lawnMat,hillGrass,mapGroundMat,earthSlope,warmWood,bronzeMat,ochreBoulder,
    lotusLeaf,lotusPink,glassMat,warmDoorGlass,galleryIntWall,warmGlow,railGrey,Y,blocks,viewer,
    hillY,roadZ,kerbNorthZ,kerbSouthZ,ROAD_ANG
  });

  // Night-view interior warm window glow group (hidden in daytime)
  const nightGroup=new T.Group();
  nightGroup.name="jao-tsung-i_night_glow";
  nightGroup.visible=false;
  body.add(nightGroup);

  // ============================================================================
  // GEOMETRY HELPERS: ORIENTED PAVILIONS, DENSE CHINESE BARREL-TILE ROOFS,
  // ARCHED RECESSED WINDOWS WITH GRANITE SILLS, SMOOTH EXTERIOR STAIRS & WALLS
  // ============================================================================
  function frame(cx,cz,rot){
    const c=Math.cos(rot),s=Math.sin(rot);
    const pt=(u,y,v)=>[cx+u*c+v*s,y,cz-u*s+v*c];
    const put=(g,m,u,y,v,l,h,w)=>box(g,m,...pt(u,y,v),l,h,w,rot);
    const putR=(g,m,u,y,v,l,h,w,dr)=>box(g,m,...pt(u,y,v),l,h,w,rot+dr);
    return {pt,put,putR,c,s,rot};
  }

  // Double-pitched Chinese clay double-barrel tiled roof (雙筒瓦):
  // Zero coarse standing-seam ribs -> zero eave zebra stripes!
  // Supports per-side overhang (flush against Atrium), per-end gable vents/niches, & Lower Zone scalloped drip tiles!
  function pitchedRoof(f,yEaves,L,W,rise,wallMat,tileMat,ridgeMat,overL=0.32,overW=0.48,gableExtra=null,opts={}){
    const hL=L/2,hW=W/2,oL=hL+overL;
    const overPos=opts.overPos!==undefined?opts.overPos:overW;
    const overNeg=opts.overNeg!==undefined?opts.overNeg:overW;
    const soffitMat=opts.soffitMat||plasterShade;
    const gutterMat=opts.gutterMat||darkMetal;
    const dripEave=!!opts.dripEave;
    const skipGablePos=!!opts.skipGablePos;
    const skipGableNeg=!!opts.skipGableNeg;
    const plasterArchEnds=opts.plasterArchEnds||[]; // [-1] or [1] for 16.jpg recessed moulded plaster arch WITHOUT louvers!

    for(const sx of [-1,1]){
      const ux=sx*(hL-0.14);
      face(body,wallMat,f.pt(ux,yEaves,-hW),f.pt(ux,yEaves,hW),f.pt(ux,yEaves+rise,0));
      const ux2=sx*(hL-0.01);
      face(body,wallMat,f.pt(ux2,yEaves,-hW),f.pt(ux2,yEaves,hW),f.pt(ux2,yEaves+rise,0));
      for(const sv of [-1,1]){
        const ov=sv>0?overPos:overNeg;
        const dr=ov*(rise/hW);
        beam(roof,gutterMat,f.pt(sx*(oL+0.02),yEaves-dr-0.04,sv*(hW+ov)),f.pt(sx*(oL+0.02),yEaves+rise+0.09,0),0.13,0.16);
      }
      const skip=(sx>0&&skipGablePos)||(sx<0&&skipGableNeg);
      if(gableExtra!=="none"&&!skip){
        const vy=yEaves+rise*0.36;
        const [vx,vyy,vz]=f.pt(sx*(hL+0.02),vy,0);
        const ventRot=f.rot+(sx>0?pi/2:-pi/2);
        const isPlasterNiche=plasterArchEnds.includes(sx);
        const ventMat=gableExtra==="brick"?redBrick:whitePlaster;
        if(isPlasterNiche){
          // 16.jpg authentic recessed moulded cream-plaster semicircular arch niche WITHOUT louver slats!
          if(fine) fine.addArchVent(body,whitePlaster,vx,vyy,vz,ventRot,W>9?1.08:0.86);
          const scN=W>9?1.08:0.86;
          const nicheDisc=new T.Mesh(new T.CircleGeometry(0.50*scN,18,0,pi),plasterShade);
          const [nx,ny,nz]=f.pt(sx*(hL+0.072),vy+0.085*scN,0);
          nicheDisc.position.set(nx,ny,nz);
          nicheDisc.rotation.y=ventRot;
          body.add(nicheDisc);
        }else{
          if(fine) fine.addArchVent(body,ventMat,vx,vyy,vz,ventRot,W>9?1.08:0.86);
          else f.put(body,innerDark,sx*(hL+0.05),vy+0.26,0,0.08,0.48,0.88);
          f.put(body,innerDark,sx*(hL+0.01),vy+0.26,0,0.05,0.42,0.82);
          // Pale dressed-granite semicircular vent sill on Lower Zone red-brick gables (21.jpg!)
          if(gableExtra==="brick") f.put(body,graniteLight,sx*(hL+0.06),vy+0.02,0,0.14,0.09,1.22);
        }
      }
    }

    for(const sv of [-1,1]){
      const ov=sv>0?overPos:overNeg;
      const oW=hW+ov;
      const drop=ov*(rise/hW);
      // Clean continuous pitched tile roof plane (dense 0.19m double-barrel clay tiles rendered by slope-aligned GLSL!)
      face(roof,tileMat,
        f.pt(-oL,yEaves-drop,sv*oW),f.pt(oL,yEaves-drop,sv*oW),
        f.pt(oL,yEaves+rise+0.08,0),f.pt(-oL,yEaves+rise+0.08,0));
      // Clean soffit tucked strictly behind fascia/gutter (ZERO poking through eave -> ZERO white-black zebra stripes!)
      if(ov>0.18){
        face(roof,soffitMat,
          f.pt(-oL+0.04,yEaves-drop-0.11,sv*(oW-0.12)),f.pt(oL-0.04,yEaves-drop-0.11,sv*(oW-0.12)),
          f.pt(oL-0.04,yEaves-0.06,sv*hW),f.pt(-oL+0.04,yEaves-0.06,sv*hW));
      }
      // Crisp continuous matte charcoal-grey gutter & fascia board tucked cleanly clear of drip-tile eave (zero flicker!)
      f.put(roof,gutterMat,0,yEaves-drop-0.07,sv*(oW+0.065),oL*2+0.12,0.14,0.13);
      // Lower Zone scalloped terracotta wave drip-tile eave edge (滴水瓦當, 03.jpg, 11.jpg!)
      if(dripEave&&!far){
        f.put(roof,tileMat,0,yEaves-drop+0.035,sv*(oW-0.04),oL*2+0.04,0.08,0.09);
      }
    }
    // Crisp continuous double-stepped Chinese roof ridge cap (no white gaps!)
    f.put(roof,ridgeMat,0,yEaves+rise+0.18,0,oL*2+0.12,0.23,0.26);
    f.put(roof,gutterMat,0,yEaves+rise+0.07,0,oL*2+0.08,0.10,0.32);
  }

  // Recessed dark-framed 6-pane colonial casement window with pale horizontal blinds,
  // soft hillside sky-reflection glass (ZERO skyscraper reflections!) & projecting pale-grey granite sill!
  function colonialWin(f,u,yBot,vFace,signV,w,h,style="rect",opts={}){
    const yc=yBot+h/2,t=signV;
    const isWarm=!!opts.warm;
    // Cleanly recessed opaque blinds/warm interior backing (>=36mm proud of wall -> zero flicker against wall!)
    f.put(body,isWarm?warmDoorGlass:shutterRecess,u,yc,vFace+t*0.044,w-0.06,h-0.06,0.016);
    f.put(body,glassMat,u,yc,vFace+t*0.064,w-0.10,h-0.10,0.012);
    f.put(nightGroup,nightGlowMat,u,yc,vFace+t*0.056,w-0.14,h-0.14,0.014);
    // Dark forest-green timber casement frame (2 cols x 3 panes; or 2x2 if compact)
    const rows=opts.panes===4?[0.50]:[0.33,0.67];
    for(const s of [-1,1]){
      f.put(body,greenWood,u+s*(w/2-0.048),yc,vFace+t*0.070,0.092,h,0.085);
      f.put(body,greenWood,u,yc+s*(h/2-0.048),vFace+t*0.070,w,0.092,0.085);
    }
    f.put(body,greenWood,u,yc,vFace+t*0.072,0.072,h-0.08,0.072);
    if(!far){
      for(const frac of rows)
        f.put(body,greenWood,u,yBot+h*frac,vFace+t*0.072,w-0.10,0.045,0.058);
    }
    if(style==="brickArch"){
      // Thick projecting pale-grey dressed granite windowsill under Lower Zone arched windows (skipped if opts.noSill, e.g. Old Guard Room 05.jpg!)
      if(!opts.noSill) f.put(body,graniteLight,u,yBot-0.065,vFace+t*0.095,w+0.30,0.14,0.22);
      if(fine){
        const [wx,wy,wz]=f.pt(u,yBot,vFace);
        fine.addArchWindow(body,wx,wy,wz,f.rot+(t>0?0:pi),w/1.24,h/2.14);
      }else{
        f.put(body,redBrick,u,yBot+h+0.09,vFace+t*0.06,w+0.24,0.18,0.14);
      }
    }else{
      f.put(body,graniteLight,u,yBot-0.06,vFace+t*0.095,w+0.24,0.12,0.21);
      f.put(body,graniteLight,u,yBot+h+0.08,vFace+t*0.06,w+0.28,0.16,0.14);
    }
  }

  // Deep recessed heritage double timber door (charcoal-black timber + brass pulls + curved segmental brick arch!)
  // Supports multi-pane glazed café/atrium doors (glazed:true, 12.jpg) and open gallery doors (open:true, 22.jpg)!
  function heritageDoor(f,u,yBot,vFace,signV,w,h,doorMat=blackDoorWood,arched=false,opts={}){
    const yc=yBot+h/2,t=signV;
    const glazed=!!opts.glazed;
    const openDoor=!!opts.open;
    if(openDoor){
      // Open Heritage Hall entrance: thin dark timber frame strictly RECESSED inside the brick arch (ZERO proud black box outside arch! 22.jpg!)
      f.put(body,blackDoorWood,u-w/2+0.035,yc-0.03,vFace-t*0.10,0.06,h-0.06,0.10);
      f.put(body,blackDoorWood,u+w/2-0.035,yc-0.03,vFace-t*0.10,0.06,h-0.06,0.10);
      f.put(body,blackDoorWood,u,yBot+h-0.06,vFace-t*0.10,w-0.04,0.055,0.10);
      // Right door leaf swung cleanly inward (~62°) revealing bright warm-white gallery interior!
      const leafW=w*0.46;
      const [lx,ly,lz]=f.pt(u+w/2-0.12-leafW*0.30,yc-0.03,vFace-t*0.42);
      box(body,blackDoorWood,lx,ly,lz,leafW,h-0.10,0.055,f.rot-t*1.08);
    }else if(glazed){
      // Multi-pane black glazed French entrance door with warm interior glow (Middle Zone Skylight Atrium 12.jpg — zero coplanar innerDark!)
      f.put(body,warmDoorGlass,u,yc+0.12,vFace+t*0.044,w-0.12,h-0.44,0.016);
      f.put(body,blackDoorWood,u,yBot+0.26,vFace+t*0.054,w,0.52,0.048);
      for(const s of [-1,1]) f.put(body,blackDoorWood,u+s*(w/2-0.055),yc,vFace+t*0.068,0.11,h,0.072);
      f.put(body,blackDoorWood,u,yBot+h-0.055,vFace+t*0.068,w,0.11,0.072);
      f.put(body,blackDoorWood,u,yc,vFace+t*0.070,0.075,h-0.08,0.062);
      if(!far){
        for(const frac of [0.42,0.62,0.82])
          f.put(body,blackDoorWood,u,yBot+h*frac,vFace+t*0.070,w-0.12,0.045,0.050);
        for(const s of [-0.09,0.09]) f.put(body,brassMat,u+s,yBot+h*0.44,vFace+t*0.094,0.024,0.22,0.032);
      }
    }else{
      // Deeply recessed charcoal-black panelled double timber door with vertical brass pull handles (21.jpg — cleanly >=30mm clear of wall!)
      f.put(body,doorMat,u,yc,vFace+t*0.044,w-0.02,h-0.02,0.028);
      f.put(body,darkMetal,u,yc,vFace+t*0.074,0.032,h-0.08,0.022);
      // Recessed timber frame jambs & curved segmental arch reveal hood
      for(const s of [-1,1]) f.put(body,redBrick,u+s*(w/2+0.055),yc,vFace+t*0.045,0.11,h,0.09);
      if(!far){
        // Twin polished brass door handles (21.jpg!)
        for(const s of [-0.09,0.09]) f.put(body,brassMat,u+s,yBot+h*0.44,vFace+t*0.088,0.024,0.28,0.034);
      }
    }
    if(arched){
      // Authentic segmental red-brick voussoir arch curving cleanly over doorway head (21.jpg, 22.jpg — ZERO corner ears!)
      const nV=far?3:9,rArch=w*0.56,archSpan=0.56;
      f.put(body,innerDark,u,yBot+h+0.02,vFace+t*0.008,w-0.36,0.09,0.07);
      for(let k=0;k<nV;k++){
        const a=-archSpan+2*archSpan*(k+0.5)/nV;
        const au=u+Math.sin(a)*rArch*1.18;
        const ay=yBot+h+0.10+(Math.cos(a)-Math.cos(archSpan))*0.24;
        const vw=(w+0.26)/nV*1.04;
        const m=new T.Mesh(new T.BoxGeometry(vw,0.22,0.14),redBrick);
        const [px,py,pz]=f.pt(au,ay,vFace+t*0.040);
        m.position.set(px,py,pz);
        m.rotation.order="YXZ";m.rotation.y=f.rot;m.rotation.z=-a*0.52;
        m.castShadow=m.receiveShadow=true;body.add(m);
      }
    }else{
      f.put(body,graniteLight,u,yBot+h+0.10,vFace+t*0.07,w+0.30,0.20,0.16);
    }
  }

  // External concrete staircase & 1/F open landing projecting from gable end (15.jpg, 17.jpg!):
  // Smooth sloped concrete waist slab soffit (NO sawtooth underside!) + dense pale-grey vertical balusters!
  function externalStair(f,endSign,yFloor,h1,L,W){
    const s=endSign;
    const uWall=s*(L/2),uLand=s*(L/2+1.25),vMid=-W*0.12;
    const landW=2.45,landD=2.55;
    // 1/F landing deck & 2 clean square concrete support piers
    f.put(body,concreteMat,uLand,yFloor+h1-0.12,vMid,landD,0.24,landW);
    for(const sv of [-1,1])
      f.put(body,concreteMat,uLand+s*1.05,yFloor+(h1-0.24)/2,vMid+sv*(landW/2-0.16),0.26,h1-0.24,0.26);
    // 1/F landing entrance door on gable wall (cleanly >=35mm proud of wall -> zero flicker!)
    const fEnd=frame(...f.pt(uWall,0,vMid).filter((_,i)=>i!==1),f.rot+(s>0?pi/2:-pi/2));
    fEnd.put(body,blackDoorWood,0,yFloor+h1+1.15,0.055,1.22,2.30,0.04);
    // Dense pale-grey vertical steel balustrades around landing (15.jpg!)
    const rH=1.08;
    f.put(body,railGrey,uLand+s*(landD/2-0.06),yFloor+h1+rH,vMid,0.065,0.065,landW);
    f.put(body,railGrey,uLand+s*(landD/2-0.06),yFloor+h1+0.12,vMid,0.05,0.05,landW);
    f.put(body,railGrey,uLand,yFloor+h1+rH,vMid-landW/2+0.06,landD,0.065,0.065);
    f.put(body,railGrey,uLand,yFloor+h1+0.12,vMid-landW/2+0.06,landD,0.05,0.05);
    if(!far){
      for(let k=0;k<=14;k++)
        f.put(body,railGrey,uLand+s*(landD/2-0.06),yFloor+h1+rH/2,vMid-landW/2+0.08+(landW-0.16)*k/14,0.026,rH,0.026);
      for(let k=0;k<=14;k++)
        f.put(body,railGrey,uWall+s*(0.12+2.30*k/14),yFloor+h1+rH/2,vMid-landW/2+0.06,0.026,rH,0.026);
    }else{
      f.put(body,plasterShade,uLand+s*(landD/2-0.06),yFloor+h1+rH/2,vMid,0.05,rH,landW);
    }
    // Smooth sloped concrete waist slab underneath steps (ZERO sawtooth underside! 15.jpg & 17.jpg!)
    const flightLen=4.55,vStart=vMid+landW/2,vEnd=vStart+flightLen;
    beam(body,concreteMat,f.pt(uLand+s*0.32,yFloor+h1-0.22,vStart-0.05),f.pt(uLand+s*0.32,yFloor+0.10,vEnd+0.05),1.38,0.28);
    // Clean upper step treads nestled cleanly ON TOP of smooth sloped waist slab
    const steps=far?6:14;
    for(let i=0;i<steps;i++){
      const t0=(i+0.5)/steps;
      const yy=yFloor+h1*(1-t0),vv=vStart+flightLen*t0;
      f.put(body,concreteMat,uLand+s*0.32,yy-0.06,vv,1.34,0.16,flightLen/steps+0.04);
    }
    // Smooth concrete side stringer curb & dense pale-grey sloped vertical railing
    beam(body,concreteMat,f.pt(uLand+s*0.97,yFloor+h1-0.14,vStart),f.pt(uLand+s*0.97,yFloor+0.18,vEnd),0.12,0.34);
    beam(body,railGrey,f.pt(uLand+s*0.97,yFloor+h1+rH,vStart),f.pt(uLand+s*0.97,yFloor+rH,vEnd),0.06,0.06);
    beam(body,railGrey,f.pt(uLand+s*0.97,yFloor+h1+0.14,vStart),f.pt(uLand+s*0.97,yFloor+0.14,vEnd),0.045,0.045);
    if(!far){
      for(let k=0;k<=20;k++){
        const fk=k/20;
        f.put(body,railGrey,uLand+s*0.97,yFloor+h1*(1-fk)+rH/2,vStart+flightLen*fk,0.025,rH,0.025);
      }
    }
  }

  // Battered rough-hewn granite rubble retaining wall (麻石護土牆) with stone coping, buttresses & weep holes
  function rubbleWall(pts,yTop,depth=6.0,coping=true){
    for(let i=0;i<pts.length-1;i++){
      const e=edge(pts[i],pts[i+1]);
      e.panel(ground,graniteWall,0,yTop-depth/2,0.35,e.w+0.5,depth,1.25);
      e.panel(ground,graniteWall,0,yTop-depth*0.72,0.52,e.w+0.5,depth*0.56,1.55);
      if(coping) e.panel(ground,graniteWall,0,yTop+0.06,0.35,e.w+0.55,0.16,1.38);
      if(!far){
        const nButt=Math.max(1,Math.floor(e.w/7.5));
        for(let k=1;k<nButt;k++){
          const bu=-e.w/2+e.w*k/nButt;
          e.panel(ground,graniteWall,bu,yTop-depth*0.52,0.92,0.68,depth*0.94,0.44);
        }
        const nWeep=Math.max(2,Math.floor(e.w/3.2));
        for(let k=0;k<nWeep;k++){
          const wu=-e.w/2+e.w*(k+0.5)/nWeep;
          const wy=yTop-Math.min(depth*0.55,1.8+(k%2)*1.1);
          e.panel(ground,innerDark,wu,wy,1.02,0.09,0.09,0.06);
        }
      }
    }
  }

  // ============================================================================
  // 1. LOWER ZONE (下區, Y = 2.0 m): ART GALLERY (11 BAYS), HERITAGE HALL,
  //    RECEPTION, LOTUS POND COURTYARD, RED-BRICK LIFT TOWER & OLD GUARD ROOM
  // ============================================================================
  const yL=Y.lower;

  // --- 1A. Block P: 藝術館 The Gallery (35.76 × 7.99 m, 11 bays verified on 02.jpg & 07.jpg!) ---
  {
    const b=blocks.P,f=frame(b.x,b.z,b.rot);
    const H=3.68,rise=1.96;
    // Split low granite base plinth cleanly around SE gable main entrance doorway (ZERO white bar across SE door! 21.jpg!)
    f.put(body,graniteLight,-0.6,yL+0.12,0,b.L-0.96,0.24,b.W+0.20);
    for(const sv of [-2.55,2.55]) f.put(body,graniteLight,b.L/2-0.24,yL+0.12,sv,0.68,0.24,3.05);
    f.put(body,redBrick,0,yL+0.24+(H-0.24)/2,0,b.L,H-0.24,b.W);
    pitchedRoof(f,yL+H,b.L,b.W,rise,redBrick,paleTile,ridgeCream,0.36,0.52,"brick",{dripEave:true,soffitMat:verandaSoffit});
    // 11 rhythmic bays along BOTH Courtyard (-v) and Castle Peak Road (+v), counted on 02.jpg & 07.jpg!
    const nBays=11,span=b.L-3.2;
    for(let i=0;i<nBays;i++){
      const u=-span/2+span*i/(nBays-1);
      if(i===3) heritageDoor(f,u,yL+0.04,-b.W/2,-1,1.38,2.54,blackDoorWood,true);
      else if(i===2) heritageDoor(f,u,yL+0.04,-b.W/2,-1,1.22,2.50,blackDoorWood,true);
      else colonialWin(f,u,yL+0.92,-b.W/2,-1,1.18,2.06,"brickArch");
      if(i===3||i===8) heritageDoor(f,u,yL+0.12,b.W/2,1,1.34,2.46,blackDoorWood,true);
      else colonialWin(f,u,yL+0.92,b.W/2,1,1.18,2.06,"brickArch");
    }
    // Black vertical cast-iron rainwater downpipes with collar straps (03.jpg, 11.jpg, 14.jpg!)
    for(const sv of [-1,1])for(const u of [-15.2,-7.6,0.0,7.6,15.2])
      tube(body,darkMetal,...f.pt(u,yL+H/2,sv*(b.W/2+0.09)),0.052,H,0.052,8);
    // Both NW & SE Gable ends: [window with pale granite sill, deep charcoal-black arched double door flush with paving, window] (06.jpg, 21.jpg!)
    for(const sx of [-1,1]){
      const fEnd=frame(...f.pt(sx*b.L/2,0,0).filter((_,i)=>i!==1),f.rot+(sx>0?pi/2:-pi/2));
      heritageDoor(fEnd,0,yL+0.02,0,1,1.40,2.56,blackDoorWood,true);
      for(const su of [-2.35,2.35]) colonialWin(fEnd,su,yL+0.92,0,1,1.18,2.02,"brickArch");
    }
    f.put(roof,darkMetal,-7.2,yL+H+rise+0.48,-0.6,0.48,0.88,0.48);
  }

  // --- 1B. Block Q: 保育館 Heritage Hall (19.6 × 6.4 m, aged red brick + 8 slender cast-iron veranda columns!) ---
  {
    const b=blocks.Q,f=frame(b.x,b.z,b.rot);
    const H=3.22,rise=1.98,verD=2.15,coreW=b.W-verD,coreOff=-verD/2;
    // Flush dark-grey herringbone verandah paving (nearly flush with courtyard! NO bright raised white slab! 03.jpg, 14.jpg!)
    f.put(body,herringPave,0,yL+0.02,0,b.L+0.12,0.05,b.W+0.10);
    // Split main brick core well west (u <= +5.60) so SE open entrance door i=6 (u=7.80) opens directly into a WIDE bright all-white gallery room (ZERO exterior red brick cutting interior! 22.jpg!)
    const doorU=7.80,doorHW=0.58,doorH=2.40,frontV=coreOff+coreW/2-0.18;
    f.put(body,redBrick,-2.10,yL+0.04+(H-0.04)/2,coreOff,15.40,H-0.04,coreW);
    f.put(body,redBrick,7.70,yL+0.04+(H-0.04)/2,coreOff-coreW*0.42,4.20,H-0.04,coreW*0.16);
    f.put(body,redBrick,b.L/2-0.18,yL+0.04+(H-0.04)/2,coreOff,0.36,H-0.04,coreW);
    // Realistic 34cm thick front brick masonry piers & lintel framing open doorway (22.jpg!)
    f.put(body,redBrick,doorU-doorHW-0.81,yL+0.04+(H-0.04)/2,frontV,1.62,H-0.04,0.34);
    f.put(body,redBrick,doorU+doorHW+0.71,yL+0.04+(H-0.04)/2,frontV,1.42,H-0.04,0.34);
    f.put(body,redBrick,doorU,yL+doorH+(H-doorH)/2,frontV,doorHW*2+0.04,H-doorH,0.34);
    // Bright ALL-WHITE illuminated Heritage Hall exhibition gallery interior immediately behind doorway (22.jpg!)
    if(!far){
      // Inner whitewashed plaster doorway jamb liners (hides brick cut inside room!)
      f.put(body,galleryIntWall,doorU-doorHW+0.015,yL+doorH/2,frontV-0.10,0.03,doorH-0.04,0.22);
      f.put(body,galleryIntWall,doorU+doorHW-0.015,yL+doorH/2,frontV-0.10,0.03,doorH-0.04,0.22);
      // Full bright warm-white gallery back, left, right walls, ceiling & pale stone gallery floor
      f.put(body,galleryIntWall,7.55,yL+1.52,coreOff-coreW*0.30,3.85,2.96,0.08);
      f.put(body,galleryIntWall,5.66,yL+1.52,coreOff+0.12,0.08,2.96,coreW-0.55);
      f.put(body,galleryIntWall,9.38,yL+1.52,coreOff+0.12,0.08,2.96,coreW-0.55);
      f.put(body,galleryIntWall,7.55,yL+2.94,coreOff+0.12,3.80,0.08,coreW-0.55);
      f.put(body,midPaveMat,7.55,yL+0.055,coreOff+0.12,3.80,0.04,coreW-0.55);
      // Exposed whitewashed Chinese timber roof rafters, purlins & glowing track spotlight rail (22.jpg!)
      for(let r=0;r<6;r++) f.put(body,plasterShade,5.95+r*0.62,yL+2.82,coreOff+0.15,0.08,0.14,coreW-0.75);
      for(const pv of [-0.55,0.25,1.05]) f.put(body,galleryIntWall,7.55,yL+2.72,coreOff+pv,3.70,0.09,0.09);
      f.put(body,warmGlow,7.40,yL+2.64,coreOff+0.45,1.80,0.055,0.07);
      // Dark widescreen exhibition monitor & timeline display board clearly visible on left & rear white walls (22.jpg!)
      f.put(body,darkMetal,5.74,yL+1.38,coreOff+0.52,0.06,0.92,1.38);
      f.put(body,darkMetal,6.65,yL+1.36,coreOff-coreW*0.24,1.18,0.72,0.05);
      f.put(body,plasterShade,8.05,yL+1.36,coreOff-coreW*0.24,1.35,0.96,0.04);
    }
    // Skip semicircular vent on Heritage Hall SE gable (skipGablePos:true — verified solid brick on 07.jpg & 10.jpg!)
    pitchedRoof(f,yL+H,b.L,b.W,rise,redBrick,paleTile,ridgeCream,0.32,0.44,"brick",{
      dripEave:true,soffitMat:verandaSoffit,skipGablePos:true
    });
    const vCol=b.W/2-0.16;
    f.put(body,darkMetal,0,yL+3.08,vCol,b.L+0.30,0.28,0.20);
    // 8 sleek turned Blender cast-iron veranda columns (low pad plinth, 03.jpg, 11.jpg, 14.jpg!)
    const nCol=8;
    for(let i=0;i<nCol;i++){
      const u=-(b.L/2-0.35)+(b.L-0.70)*i/(nCol-1);
      const [cx,cy,cz]=f.pt(u,yL+0.04,vCol);
      if(fine) fine.addVerandaPost(body,cx,cy,cz,f.rot,2.94);
      else tube(body,darkMetal,cx,cy+1.47,cz,0.052,2.94,0.044,10);
    }
    // Black cast-iron rainwater downpipes tucked beside columns & corners (03.jpg, 14.jpg!)
    for(const u of [-9.45,-3.65,2.25,8.95])
      tube(body,darkMetal,...f.pt(u,yL+1.54,vCol-0.12),0.042,3.02,0.042,8);
    const vWall=coreOff+coreW/2;
    for(let i=0;i<7;i++){
      const u=-7.8+i*2.60;
      if(i===6) heritageDoor(f,u,yL+0.04,vWall,1,1.16,2.38,blackDoorWood,true,{open:true});
      else if(i%2===0) heritageDoor(f,u,yL+0.04,vWall,1,1.14,2.38,blackDoorWood,true);
      else colonialWin(f,u,yL+0.88,vWall,1,1.18,1.98,"brickArch");
    }
    for(let i=0;i<5;i++) colonialWin(f,-6.8+i*3.4,yL+0.90,coreOff-coreW/2,-1,1.16,1.92,"brickArch");
    // SE gable entrance with timber/bamboo sun-trellis awning (10.jpg) & woven bamboo screen (07.jpg)
    const fSE=frame(...f.pt(b.L/2,0,coreOff).filter((_,i)=>i!==1),f.rot+pi/2);
    heritageDoor(fSE,-0.8,yL+0.04,0,1,1.15,2.36,blackDoorWood,false);
    heritageDoor(fSE, 1.1,yL+0.04,0,1,1.10,2.36,blackDoorWood,false);
    for(const sv of [-1.65,1.65]){
      f.put(body,warmWood,b.L/2+1.65,yL+1.26,coreOff+sv,0.075,2.52,0.075);
      beam(body,warmWood,f.pt(b.L/2,yL+2.96,coreOff+sv),f.pt(b.L/2+1.78,yL+2.48,coreOff+sv),0.07,0.07);
    }
    const nSlats=far?4:12;
    for(let s=0;s<nSlats;s++){
      const ft=s/(nSlats-1);
      f.put(body,warmWood,b.L/2+0.12+ft*1.62,yL+2.94-ft*0.46,coreOff,0.06,0.042,3.60);
    }
    if(!far) f.put(body,warmWood,b.L/2+1.45,yL+1.06,coreOff-0.55,0.06,1.88,2.05);
  }

  // --- 1C. Block W: 接待處 Reception (-6.66, 26.20) + Rear Utility Annex (4.33, 17.64) ---
  {
    const b=blocks.W,f=frame(b.x,b.z,b.rot);
    f.put(body,graniteLight,0,yL+0.10,0,b.L+0.14,0.20,b.W+0.14);
    f.put(body,redBrick,0,yL+1.70,0,b.L,3.00,b.W);
    pitchedRoof(f,yL+3.20,b.L,b.W,1.35,redBrick,paleTile,ridgeCream,0.24,0.34,"none",{dripEave:true,soffitMat:verandaSoffit});
    for(const u of [-2.4,0.0,2.4]) heritageDoor(f,u,yL+0.04,b.W/2,1,1.12,2.28,blackDoorWood,true);
    const fT=frame(4.33,17.64,42.0*D2R);
    fT.put(body,redBrick,0,yL+1.65,0,7.2,3.3,6.2);
    pitchedRoof(fT,yL+3.3,7.2,6.2,1.45,redBrick,paleTile,ridgeCream,0.22,0.30,"none",{dripEave:true,soffitMat:verandaSoffit});
  }

  // --- 1D. Lower-to-Middle Red-Brick Lift Tower & Concrete Skybridge (06.jpg, 10.jpg) ---
  {
    const fL=frame(14.83,18.14,48.1*D2R);
    const topY=Y.middle+4.2;
    const shaftH=topY-yL;
    fL.put(body,liftBrick,0,yL+shaftH/2,0,3.65,shaftH,3.45);
    const bands=viewer?[yL+4.8,yL+9.2,topY-0.28]:[yL+2.6,topY-0.28];
    for(const by of bands) fL.put(body,concreteMat,0,by,0,3.76,0.44,3.56);
    fL.put(body,darkMetal,0,yL+1.22,1.76,1.35,2.44,0.10);
    fL.put(body,glassMat,0,yL+1.22,1.80,1.20,2.30,0.04);
    const br=edge([14.83,18.14],[24.8,8.8]);
    const brY=viewer?Y.middle:(Y.middle-0.05);
    br.panel(body,concreteMat,0,brY-0.26,0,br.w,0.52,2.75);
    for(const side of [-1.28,1.28]) br.panel(body,railGrey,0,brY+0.55,side,br.w,1.10,0.10);
    br.panel(roof,concreteMat,0,brY+2.95,0,br.w+0.4,0.14,2.95);
    for(let k=-2;k<=2;k++)for(const side of [-1.28,1.28])
      br.panel(body,railGrey,k*br.w/5,brY+1.50,side,0.09,2.85,0.09);
  }

  // --- 1E. Lower Zone Courtyard Herringbone Paving, Slotted Drainage Channels, Lotus Pond & Lattice Fence ---
  {
    const courtPoly=[[-15.2,44.2],[27.8,44.2],[27.8,22.0],[18.0,16.0],[-12.5,20.5],[-15.2,32.0]];
    slab(ground,herringPave,courtPoly,yL-0.24,0.24);
    slab(ground,lawnMat,[[19.2,43.5],[27.4,43.5],[27.4,39.2],[23.8,39.2],[23.8,41.8],[19.2,41.8]],yL-0.04,0.08);
    // Slotted pale-grey concrete drainage channel grates (03.jpg, 11.jpg, 14.jpg — 34mm proud of paving -> zero flicker!)
    box(ground,drainGrateMat,6.0,yL+0.017,33.7,34.0,0.034,0.32);
    box(ground,drainGrateMat,8.5,yL+0.017,29.1,23.0,0.034,0.30);
    for(const gx of [-1.5,11.0,18.6]) box(ground,drainGrateMat,gx,yL+0.017,31.4,0.30,0.034,4.8);
    // "天光雲影" Lotus Reflecting Pond (dark honed granite raised coping + deep mirror-black reflecting water)
    const px=6.2,pz=31.4,pL=5.40,pW=2.55,pH=0.36;
    box(ground,slateDark,px,yL+pH/2,pz-pW/2+0.11,pL,pH,0.22);
    box(ground,slateDark,px,yL+pH/2,pz+pW/2-0.11,pL,pH,0.22);
    box(ground,slateDark,px-pL/2+0.11,yL+pH/2,pz,0.22,pH,pW-0.44);
    box(ground,slateDark,px+pL/2-0.11,yL+pH/2,pz,0.22,pH,pW-0.44);
    box(ground,pondWater,px,yL+pH-0.05,pz,pL-0.42,0.08,pW-0.42);
    // Open white wooden picket/lattice garden fence backing Prof. Jao Bronze Statue (11.jpg, 14.jpg!)
    box(ground,whitePlaster,22.8,yL+0.64,31.4,0.05,0.05,11.2);
    box(ground,whitePlaster,22.8,yL+0.14,31.4,0.05,0.05,11.2);
    const nPicket=far?12:36;
    for(let k=0;k<=nPicket;k++){
      const fz=25.8+11.2*k/nPicket;
      box(ground,whitePlaster,22.8,yL+0.36,fz,0.04,0.70,0.06);
    }
    if(far) box(ground,lawnMat,23.8,yL+0.55,31.4,1.25,1.05,11.0);
    // Open black wrought-iron perimeter fence along Castle Peak Road terrace (02.jpg, 13.jpg)
    for(const ry of [yL+0.12,yL+1.26]) box(ground,darkMetal,6.2,ry,43.85,37.2,0.05,0.05);
    for(let gx=-12.2;gx<=24.8;gx+=1.48) box(ground,darkMetal,gx,yL+0.68,43.85,0.045,1.22,0.045);
    if(!far){
      for(let gx=-11.8;gx<=24.5;gx+=0.37) box(ground,darkMetal,gx,yL+0.68,43.85,0.02,1.14,0.02);
    }
    // Open wrought-iron SE gate leaves beside Art Gallery SE gable (07.jpg)
    for(const ry of [yL+0.14,yL+1.15,yL+2.18]) box(ground,darkMetal,25.2,ry,42.8,3.6,0.06,0.06);
    for(let gx=23.5;gx<=27.0;gx+=0.35) box(ground,darkMetal,gx,yL+1.16,42.8,0.03,2.10,0.03);
  }

  // --- 1F. Old Guard Room (舊更亭, 05.jpg!) & Block N South Wing ---
  // Rebuilt strictly matching 05.jpg: FLAT PARAPETED CONCRETE-COPED ROOF (NO gable!),
  // coarse dark mossy granite ashlar retaining wall below, alternating rough grey granite corner quoins,
  // warm-glowing 4-pane slightly arched window & bricked-up left opening facing road!
  {
    const b=blocks.N,f=frame(b.x,b.z,b.rot);
    const yN=viewer?yL+1.8:yL;
    f.put(body,graniteWall,0,yN-1.4,0,b.L+1.2,3.2,b.W+1.2);
    f.put(body,whitePlaster,0,yN+1.65,0,b.L,3.3,b.W);
    pitchedRoof(f,yN+3.3,b.L,b.W,1.25,whitePlaster,paleTile,ridgeCream,0.24,0.34,"none");
    for(let i=-2;i<=2;i++) colonialWin(f,i*2.8,yN+0.85,b.W/2,1,1.10,1.65,"rect");

    // Iconic Flat-Roofed Red-Brick Old Guard House (05.jpg!)
    // Oriented so -u face (x~38.2..41.2, z~56..58) faces NW/SW toward Castle Peak Rd camera [33.5, 2.2, 62.5]!
    const fG=frame(40.71,56.00,-11.8*D2R);
    // Coarse dark mossy granite ashlar retaining wall base (y = 0.06..2.56 m on map -> zero flicker with flatCampus y=0!)
    const gBase=viewer?0.0:0.06;
    fG.put(body,graniteWall,0,gBase+(2.56-gBase)/2,0,5.6,2.56-gBase,4.5);
    fG.put(body,graniteWall,0,gBase+(1.36-gBase)/2,0.18,5.8,1.36-gBase,4.7); // subtle battered base stone course
    // Red-brick flat-roofed guardhouse walls (y = 2.55..5.10 m)
    fG.put(body,redBrick,0,3.82,0,5.2,2.55,4.1);
    // Flat concrete parapet coping cap & stepped cornice molding (NO pitched gable roof! 05.jpg!)
    fG.put(body,concreteMat,0,5.16,0,5.42,0.16,4.32);
    fG.put(body,concreteMat,0,5.28,0,5.34,0.12,4.24);
    fG.put(body,slateDark,0,5.22,0,4.85,0.08,3.75);
    // Alternating rough-hewn grey granite corner quoins on all 4 corners (長短交錯花崗石隅石, 05.jpg!)
    for(let q=0;q<6;q++){
      const qy=2.76+q*0.41;
      const longX=(q%2===0)?0.62:0.38;
      const longZ=(q%2===0)?0.38:0.62;
      for(const sx of [-1,1])for(const sz of [-1,1])
        fG.put(body,graniteWall,sx*(2.60-longX/2+0.04),qy,sz*(2.05-longZ/2+0.04),longX,0.36,longZ);
    }
    // Road-facing (+v, SW) wall (05.jpg): warm-lit 4-pane arched window DIRECTLY in red brick (NO projecting white sill!) + flush pale bricked-up left opening (NO white frame!)
    colonialWin(fG,0.65,3.22,2.05,1,1.02,1.34,"brickArch",{warm:true,panes:4,noSill:true});
    // Flush pale weathered-brick infill patch on left (05.jpg — zero protruding bright white picture frame!)
    fG.put(body,liftBrick,-1.05,3.96,2.056,1.02,0.58,0.02);
    // Side window on +u face
    const fGSide=frame(...fG.pt(2.60,0,0).filter((_,i)=>i!==1),fG.rot+pi/2);
    colonialWin(fGSide,0,3.22,0,1,0.98,1.30,"brickArch",{noSill:true});
    // Smooth rounded organic banyan root buttresses clasping snugly down the NW rough granite retaining wall corner (05.jpg — smooth cylinders, ZERO boxy planks!)
    if(!far){
      const cylRoot=new T.CylinderGeometry(0.085,0.145,1.0,10);
      const upV=new T.Vector3(0,1,0);
      const addRoot=(a,b,sc=1)=>{
        const va=new T.Vector3(...a),vb=new T.Vector3(...b),d=vb.clone().sub(va),l=d.length();
        const q=new T.Quaternion().setFromUnitVectors(upV,d.normalize());
        emit(ground,barkMat,cylRoot,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,sc,l,sc,q);
      };
      // Smooth curved multi-segment aerial roots hugging tightly from trunk base down into the stone wall base
      const chains=[
        [[37.45,2.45,57.20],[37.95,1.45,57.75],[38.35,0.05,58.18]],
        [[37.55,2.25,57.10],[38.25,1.30,57.88],[38.72,0.05,58.26]],
        [[37.35,2.60,57.30],[37.75,1.35,57.95],[38.05,0.05,58.38]],
        [[37.62,2.05,57.25],[38.45,1.08,58.02],[39.02,0.05,58.28]],
        [[37.50,1.90,57.45],[38.12,0.92,58.18],[38.58,0.05,58.42]]
      ];
      for(let c=0;c<chains.length;c++){
        const ch=chains[c],sc=1.05-c*0.10;
        addRoot(ch[0],ch[1],sc);
        addRoot(ch[1],ch[2],sc*0.92);
      }
    }
  }

  // ============================================================================
  // 2. MIDDLE ZONE (中區): BLOCKS F, G, H, I, J, K, L + SKYLIGHT ATRIUM
  //    + MIDDLE-TO-UPPER LIFT TOWER & COVERED SKYBRIDGE
  // ============================================================================
  const yM=Y.middle;

  function buildTwoStoreyWard(blk,yBase,opts={}){
    const {
      wallMat=whitePlaster,northMat=wallMat,southMat=wallMat,
      stairEnd=-1,nBays=7,h0=3.65,h1=3.50,rise=2.65,tileMat=charcoalTile,
      atriumSouth=false,atriumNorth=false,
      gableMode="middle" // differentiates 11.jpg/14.jpg/16.jpg/17.jpg real gables!
    }=opts;
    const f=frame(blk.x,blk.z,blk.rot);
    const H=h0+h1;
    f.put(body,graniteLight,0,yBase+0.18,0,blk.L+0.18,0.36,blk.W+0.18);
    f.put(body,wallMat,0,yBase+0.36+(H-0.36)/2,0,blk.L,H-0.36,blk.W);
    // Atrium-facing warm orange-red fair-faced brick walls with crisp white vertical concrete pilasters (12.jpg — >=30mm clear of plaster core!)
    if(southMat!==wallMat){
      f.put(body,southMat,0,yBase+0.36+(H-0.36)/2,blk.W/2+0.045,blk.L-0.08,H-0.36,0.03);
      for(let i=0;i<=nBays;i++){
        const u=-(blk.L/2-0.45)+(blk.L-0.90)*i/nBays;
        f.put(body,whiteSteel,u,yBase+H/2,blk.W/2+0.095,0.36,H-0.16,0.16);
      }
    }
    if(northMat!==wallMat){
      f.put(body,northMat,0,yBase+0.36+(H-0.36)/2,-blk.W/2-0.045,blk.L-0.08,H-0.36,0.03);
      for(let i=0;i<=nBays;i++){
        const u=-(blk.L/2-0.45)+(blk.L-0.90)*i/nBays;
        f.put(body,whiteSteel,u,yBase+H/2,-blk.W/2-0.095,0.36,H-0.16,0.16);
      }
    }
    // Top eave cornice tucked safely below tile plane (ZERO white strip poking through roof in 18.jpg!)
    f.put(body,plasterShade,0,yBase+H-0.24,0,blk.L+0.12,0.20,blk.W+(atriumSouth||atriumNorth?0.02:0.14));
    if(!atriumSouth&&!atriumNorth){
      f.put(body,plasterShade,0,yBase+h0,0,blk.L+0.10,0.14,blk.W+0.10);
    }else{
      // Put belt course ONLY on the non-atrium plaster side, NEVER across the continuous red brick atrium face!
      const beltV=atriumSouth?(-blk.W/2-0.02):(blk.W/2+0.02);
      f.put(body,plasterShade,0,yBase+h0,beltV,blk.L+0.08,0.14,0.08);
    }

    // Flush roof overhang on atrium-facing edge eliminates stray black side beams inside Skylight Atrium (12.jpg!)
    // Differentiated gable arch treatments: SW gables skip black louvered vent (11.jpg/14.jpg/17.jpg), NE gables use cream plaster moulded niche (16.jpg!)
    const roofOpts={
      overPos:atriumSouth?0.08:0.52,
      overNeg:atriumNorth?0.08:0.52,
      gutterMat:ridgeDark,
      skipGableNeg:gableMode==="middle",
      plasterArchEnds:gableMode==="middle"?[1]:[-1,1]
    };
    pitchedRoof(f,yBase+H,blk.L,blk.W,rise,wallMat,tileMat,ridgeDark,0.36,0.52,"white",roofOpts);

    const span=blk.L-3.8;
    for(let i=0;i<nBays;i++){
      const u=-span/2+span*i/(nBays-1);
      for(const sv of [-1,1]){
        const isAtr=(sv>0&&atriumSouth)||(sv<0&&atriumNorth);
        const vFace=sv*(blk.W/2+(isAtr?0.05:0));
        // On Atrium sides (12.jpg!), foreground & central bays have tall warm-lit multi-pane black glass doors!
        if(isAtr&&(i===0||i===1||i===3||i===5||i===6)){
          heritageDoor(f,u,yBase+0.10,vFace,sv,1.38,2.56,blackDoorWood,false,{glazed:true});
        }else if(i===Math.floor(nBays/2)){
          heritageDoor(f,u,yBase+0.36,vFace,sv,1.35,2.45,blackDoorWood,false);
        }else{
          colonialWin(f,u,yBase+0.96,vFace,sv,1.16,1.92,"rect");
        }
        colonialWin(f,u,yBase+h0+0.86,vFace,sv,1.16,1.86,"rect");
      }
    }
    // Asymmetric, realistic gable windows (11.jpg, 14.jpg, 15.jpg, 17.jpg — NOT identical stamped symmetric twins!)
    for(const sx of [-1,1]){
      const fEnd=frame(...f.pt(sx*blk.L/2,0,0).filter((_,i)=>i!==1),f.rot+(sx>0?pi/2:-pi/2));
      if(sx===stairEnd){
        // Stair-end gable: ground door tucked under landing + single offset upper window beside stair door (15.jpg, 17.jpg!)
        heritageDoor(fEnd,1.9,yBase+0.20,0,1,1.15,2.35,blackDoorWood,false);
        colonialWin(fEnd,-2.5,yBase+0.98,0,1,1.12,1.84,"rect");
        colonialWin(fEnd,2.4,yBase+h0+0.88,0,1,1.12,1.80,"rect");
      }else{
        colonialWin(fEnd,-2.2,yBase+0.98,0,1,1.12,1.86,"rect");
        colonialWin(fEnd, 2.2,yBase+0.98,0,1,1.12,1.86,"rect");
        colonialWin(fEnd,-2.2,yBase+h0+0.88,0,1,1.12,1.80,"rect");
        colonialWin(fEnd, 2.2,yBase+h0+0.88,0,1,1.12,1.80,"rect");
      }
    }
    if(stairEnd!==0) externalStair(f,stairEnd,yBase,h0,blk.L,blk.W);
  }

  buildTwoStoreyWard(blocks.F,yM,{nBays:8,stairEnd:-1,h0:3.75,h1:3.65,rise:2.95,gableMode:"middle"});
  buildTwoStoreyWard(blocks.G,yM,{nBays:7,stairEnd:-1,gableMode:"middle"});
  buildTwoStoreyWard(blocks.H,yM,{nBays:7,stairEnd:-1,southMat:atriumBrick,atriumSouth:true,gableMode:"middle"});
  buildTwoStoreyWard(blocks.I,yM,{nBays:7,stairEnd:-1,northMat:atriumBrick,atriumNorth:true,gableMode:"middle"});
  buildTwoStoreyWard(blocks.J,yM,{nBays:7,stairEnd:-1,gableMode:"middle"});
  buildTwoStoreyWard(blocks.K,yM,{nBays:7,stairEnd:-1,gableMode:"middle"});
  buildTwoStoreyWard(blocks.L,yM,{nBays:4,stairEnd:0,h0:3.45,h1:3.30,rise:2.30,gableMode:"upper"});
  {
    const fKA=frame(82.0,26.8,44.5*D2R);
    fKA.put(body,whitePlaster,0,yM+1.85,0,7.5,3.7,6.2);
    fKA.put(body,ridgeDark,0,yM+3.78,0,7.7,0.16,6.4);
  }

  // --- 2B. Middle Zone Skylight Atrium (中庭, between Block H & Block I, 12.jpg!) ---
  // Milky frosted glass skylight, 7 white I-beams with 4 white cylindrical spotlights each, ZERO black crossbars!
  {
    const a=blocks.atrium,f=frame(a.x,a.z,a.rot);
    const roofY=yM+6.88;
    const nFrames=7;
    for(let i=0;i<nFrames;i++){
      const u=-a.L/2+a.L*i/(nFrames-1);
      for(const sv of [-1,1]) f.put(body,whiteSteel,u,yM+3.44,sv*(a.W/2-0.22),0.22,6.88,0.22);
      // Crisp white painted steel I-beam cross-girder spanning cleanly between pilasters
      f.put(roof,whiteSteel,u,roofY,0,0.22,0.34,a.W-0.08);
      f.put(roof,whiteSteel,u,roofY-0.16,0,0.30,0.05,a.W-0.08);
      if(!far){
        // Exactly 4 crisp white cylindrical spotlights evenly suspended under each white beam (12.jpg!)
        for(const sv of [-3.10,-1.05,1.05,3.10]){
          tube(roof,spotWhite,...f.pt(u,roofY-0.31,sv),0.075,0.26,0.075,8);
          tube(roof,warmGlow,...f.pt(u,roofY-0.445,sv),0.068,0.03,0.068,8);
        }
      }
    }
    // White longitudinal skylight purlins supporting milky frosted glass roof panels
    for(const sv of [-3.6,-1.2,1.2,3.6]) f.put(roof,whiteSteel,0,roofY+0.14,sv,a.L+0.2,0.16,0.14);
    f.put(roof,skylightGlass,0,roofY+0.25,0,a.L+0.2,0.05,a.W-0.12);
    f.put(nightGroup,nightGlowMat,0,roofY-0.18,0,a.L-1.0,0.08,a.W-1.2);
    // Open patio garden umbrella & view out SW mouth toward neighboring white exterior stair (12.jpg!)
    const [umx,umz]=[a.x-15.2*Math.cos(a.rot),a.z+15.2*Math.sin(a.rot)];
    tube(ground,darkMetal,umx,yM+1.25,umz,0.035,2.50,0.035,8);
    tube(ground,whitePlaster,umx,yM+2.42,umz,1.35,0.40,0.12,10);
    // East rear covered walkway behind Middle Zone blocks
    const cw=edge([19.2,-42.5],[52.5,-2.5]);
    cw.panel(roof,darkMetal,0,yM+3.15,0,cw.w,0.14,2.6);
    for(let k=0;k<=10;k++)
      cw.panel(body,darkMetal,-cw.w/2+cw.w*k/10,yM+1.55,1.15,0.12,3.10,0.12);
  }

  // --- 2C. Middle-to-Upper Lift Tower & Covered Skybridge (爬山廊) ---
  {
    const fU=frame(-4.60,-36.93,43.6*D2R);
    const liftH=(Y.upper+3.4)-yM;
    fU.put(body,whitePlaster,0,yM+liftH/2,0,3.45,liftH,3.25);
    fU.put(body,concreteMat,0,Y.upper+3.35,0,3.65,0.32,3.45);
    const ew=edge([-4.60,-36.93],[-40.0,-18.25]);
    ew.panel(body,concreteMat,0,Y.upper-0.30,0,ew.w+0.6,0.60,2.75);
    for(const s of [-1.28,1.28]){
      ew.panel(body,darkMetal,0,Y.upper+1.06,s,ew.w,0.07,0.07);
      ew.panel(body,railGrey,0,Y.upper+0.55,s,ew.w,0.05,0.05);
      for(let k=0;k<=14;k++)
        ew.panel(body,darkMetal,-ew.w/2+ew.w*k/14,Y.upper+1.42,s,0.08,2.84,0.08);
    }
    ew.panel(roof,darkMetal,0,Y.upper+2.85,0,ew.w+0.6,0.14,2.95);
    if(viewer){
      const pierH=Y.upper-0.30;
      box(body,concreteMat,-14.5,pierH/2,-31.7,0.72,pierH,0.72);
      box(body,concreteMat,-26.5,pierH/2,-25.4,0.72,pierH,0.72);
    }
  }

  // ============================================================================
  // 3. UPPER ZONE — 翠雅山房 HERITAGE LODGE (上區): BLOCKS A, B, C, D, E
  // ============================================================================
  const yU=Y.upper;
  for(const k of ["A","B","C","D","E"]){
    buildTwoStoreyWard(blocks[k],yU,{
      wallMat:whitePlaster,nBays:6,stairEnd:1,h0:3.45,h1:3.35,rise:2.55,
      tileMat:k==="C"?paleSlateTile:charcoalTile,gableMode:"upper"
    });
  }
  {
    const fR=frame(-44.23,-10.79,53.4*D2R);
    fR.put(body,whitePlaster,0,yU+1.85,0,12.4,3.7,4.5);
    pitchedRoof(fR,yU+3.7,12.4,4.5,1.35,whitePlaster,charcoalTile,ridgeDark,0.22,0.32,"none");
    for(let i=-2;i<=2;i++) colonialWin(fR,i*2.1,yU+0.92,2.25,1,1.10,1.72,"rect");
    const sBot=viewer?0.0:0.12;
    box(body,whitePlaster,-40.00,sBot+(yU+3.4-sBot)/2,-18.25,3.2,yU+3.4-sBot,3.1);
    box(body,concreteMat,-40.00,yU+3.45,-18.25,3.4,0.28,3.3);
    box(body,concreteMat,-40.0,yU-0.24,-18.25,6.8,0.48,6.0);
    const fD2=frame(-76.83,-30.43,63.8*D2R);
    fD2.put(body,whitePlaster,0,yU+1.65,0,10.0,3.3,4.8);
    pitchedRoof(fD2,yU+3.3,10.0,4.8,1.25,whitePlaster,charcoalTile,ridgeDark,0.20,0.28,"none");
    box(body,whitePlaster,-33.88,yU+3.8,-55.02,2.6,7.6,2.6);
  }
  for(const [ux,uz] of [[-45.0,-62.0],[-51.5,-47.0],[-57.3,-31.8],[-64.2,-15.5]]){
    tube(ground,darkMetal,ux,yU+1.15,uz,0.035,2.30,0.035,8);
    tube(ground,umbrellaGreen,ux,yU+2.28,uz,1.18,0.38,0.12,10);
    tube(ground,warmWood,ux,yU+0.72,uz,0.52,0.06,0.52,10);
  }

  // ============================================================================
  // 4. ORGANIC CONTOURED HILLSIDE TERRAIN (viewer) vs. FLAT CAMPUS (map)
  //    + GRANITE RETAINING WALLS + TRUE-ANGLE CASTLE PEAK RD & SE HOSPITAL WALL
  // ============================================================================
  // Lower Zone rough-hewn granite top retaining wall (0.85m visible above moss-streaked shotcrete bank, 02.jpg & 13.jpg — strictly south of courtPoly z>=44.22 -> zero flicker!)
  slab(ground,graniteWall,[[-11.8,44.22],[32.0,44.22],[32.0,45.0],[-11.8,45.0]],0.06,1.92);
  box(ground,graniteLight,10.1,2.04,44.75,44.0,0.12,0.54);
  // Moss-streaked weathered shotcrete slope below rough granite low top wall (02.jpg, 13.jpg — ZERO chunky black squares!)
  face(ground,earthSlope,[-11.8,0.06,48.6],[32.0,0.06,48.6],[32.0,1.42,45.0],[-11.8,1.42,45.0]);
  if(!far){
    // Subtle small circular drainage weep pipes flush along lower bank
    for(let wx=-9.0;wx<=29.5;wx+=3.6)
      tube(ground,innerDark,wx,0.72,46.84,0.032,0.04,0.032,6);
  }

  // SE Tall Stepped Weathered Concrete Retaining Wall right along Castle Peak Road kerb + rear steps & rails (08.jpg!)
  // Starts at x=33.2 (sloped ramp -> tall wall at x=38.8..51.5) so BOTH 08.jpg AND 05.jpg Old Guard Room sightlines stay crystal clear!
  {
    const seg1=edge([33.2,kerbNorthZ(33.2)-1.20],[38.8,kerbNorthZ(38.8)-1.05]);
    const rPts=[
      [33.2,0.0,kerbNorthZ(33.2)-1.20],[38.8,0.0,kerbNorthZ(38.8)-1.05],
      [38.8,3.10,kerbNorthZ(38.8)-1.05],[33.2,0.95,kerbNorthZ(33.2)-1.20]
    ];
    face(ground,concreteMat,rPts[0],rPts[1],rPts[2],rPts[3]);
    seg1.panel(ground,concreteMat,0,0.95,-0.55,seg1.w,1.90,1.10);
    const rwMain=edge([38.6,kerbNorthZ(38.6)-1.05],[51.5,kerbNorthZ(51.5)-1.05]);
    rwMain.panel(ground,concreteMat,0,1.58,-0.62,rwMain.w,3.16,1.25);
    rwMain.panel(ground,graniteLight,0,3.20,-0.62,rwMain.w+0.12,0.14,1.36);
    rwMain.panel(ground,railGrey,0,4.22,-0.15,rwMain.w,0.05,0.05);
    rwMain.panel(ground,railGrey,0,3.42,-0.15,rwMain.w,0.04,0.04);
    const nRP=far?6:22;
    for(let k=0;k<=nRP;k++)
      rwMain.panel(ground,railGrey,-rwMain.w/2+rwMain.w*k/nRP,3.74,-0.15,0.025,1.00,0.025);
    for(let s=0;s<10;s++){
      const fx=33.5+s*0.56,fz=kerbNorthZ(fx)-2.25;
      const sy=0.25+s*0.26;
      box(ground,concreteMat,fx,sy/2,fz,0.62,sy,1.55,ROAD_ANG);
    }
    beam(ground,railGrey,[33.2,1.15,kerbNorthZ(33.2)-1.35],[38.8,3.95,kerbNorthZ(38.8)-1.15],0.05,0.05);
  }

  // NW Main Entrance Wide Granite Steps & Full Vertical-Bar Dark-Grey Steel Railings (Y = 0.0 -> 2.0 m, 09.jpg!)
  for(let s=0;s<9;s++){
    const sy=(s+0.5)*2.0/9,sz=48.4-s*0.48;
    box(ground,graniteLight,-13.8,sy/2,sz,4.2,sy,0.52);
  }
  for(const sx of [-15.85,-13.8,-11.75]){
    beam(ground,darkMetal,[sx,1.04,48.6],[sx,3.04,44.1],0.055,0.055);
    beam(ground,darkMetal,[sx,0.22,48.6],[sx,2.22,44.1],0.04,0.04);
    const nBal=far?4:14;
    for(let k=0;k<=nBal;k++){
      const t=k/nBal;
      const by=t*2.0+0.52,bz=48.6-t*4.5;
      box(ground,darkMetal,sx,by,bz,k%4===0?0.045:0.022,1.02,k%4===0?0.045:0.022);
    }
  }
  // Stone-clad retaining planter wall behind NW entrance monolith & ramp (09.jpg — starts at 0.06m on map -> zero flicker!)
  const pBot=viewer?0.0:0.06;
  box(ground,graniteWall,-17.8,pBot+(2.50-pBot)/2,43.0,5.2,2.50-pBot,1.65,0.08);
  box(ground,graniteLight,-17.8,2.54,43.0,5.3,0.12,1.72,0.08);

  // Narrow Weathered Grey Concrete Vehicle Drop-Off Lane + Crisp Raised White Kerb (02.jpg, 13.jpg)
  // On dark map (!viewer), uses soft dusk/alpha-feathered edge material so it blends smoothly into the dark map road!
  const dropOffPoly=[[-16.0,48.4],[33.5,48.4],[33.5,kerbNorthZ(33.5)],[-16.0,kerbNorthZ(-16.0)]];
  slab(ground,fine?fine.dropOffMat:asphaltMat,dropOffPoly,0.0,0.08);
  if(viewer){
    const dk=edge([-15.8,kerbNorthZ(-15.8)-0.12],[33.2,kerbNorthZ(33.2)-0.12]);
    dk.panel(ground,whitePlaster,0,0.14,0,dk.w,0.24,0.28);
  }

  // Middle Zone & Upper Zone weathered stone-grey courtyard paving slabs
  const midPave=[[-8,-44],[24,-58],[38,-48],[80,28],[74,48],[50,38],[26,14],[14,-4],[-2,-24]];
  slab(ground,midPaveMat,midPave,yM-0.08,0.10);
  const upPave=[[-75,4],[-70,-38],[-46,-76],[-28,-66],[-32,-20],[-44,-4],[-64,8]];
  slab(ground,upPaveMat,upPave,yU-0.04,0.08);

  // Middle Zone west promenade black vertical-picket safety fence (open cleanly at Atrium mouth so 12.jpg has ZERO crossbar!)
  const promSegs=[
    [[54,42],[44,30],[35,20]],
    [[23,6],[14,-4],[6,-14],[-4,-28]]
  ];
  for(const pts of promSegs){
    for(let i=0;i<pts.length-1;i++){
      const e=edge(pts[i],pts[i+1]);
      e.panel(ground,darkMetal,0,yM+1.06,0,e.w,0.06,0.06);
      e.panel(ground,darkMetal,0,yM+0.16,0,e.w,0.045,0.045);
      const nPosts=Math.ceil(e.w/2.0);
      for(let k=0;k<=nPosts;k++)
        e.panel(ground,darkMetal,-e.w/2+e.w*k/nPosts,yM+0.54,0,0.045,1.06,0.045);
      if(!far){
        const nBars=Math.ceil(e.w/0.45);
        for(let k=1;k<nBars;k++)
          e.panel(ground,darkMetal,-e.w/2+e.w*k/nBars,yM+0.60,0,0.018,0.88,0.018);
      }
    }
  }

  if(viewer){
    // ---- CONTINUOUS SCULPTED 76x76 ORGANIC CONTOURED HILLSIDE HEIGHTFIELD (viewer only!) ----
    // Rolls smoothly to y = 0.0 across a soft alpha-feathered 15.5m outer wooded apron (ZERO hard-cut thick slab in viewer.png or groundEdge!)
    const NX=76,NZ=76,x0=-126,x1=122,z0=-122,z1=72;
    const pos=[],col=[],uv=[],idx=[];
    const gridX=new Float32Array((NX+1)*(NZ+1));
    const gridZ=new Float32Array((NX+1)*(NZ+1));
    const gridY=new Float32Array((NX+1)*(NZ+1));
    const gridIn=new Uint8Array((NX+1)*(NZ+1));
    for(let iz=0;iz<=NZ;iz++){
      const vz0=z0+(z1-z0)*iz/NZ;
      for(let ix=0;ix<=NX;ix++){
        const vx0=x0+(x1-x0)*ix/NX;
        const k=iz*(NX+1)+ix;
        let vx=vx0,vz=vz0;
        const dCamp=sdPoly(vx,vz,polyCampus);
        const onRoadSpan=(vx>-41.0&&vx<65.0);
        const zLim=onRoadSpan?(kerbNorthZ(vx)+0.35):1e6;
        const inside=(dCamp<=26.5&&vz<=zLim);
        gridIn[k]=inside?1:0;
        if(!inside&&dCamp<31.0&&(!onRoadSpan||vz<zLim+5.5)){
          if(onRoadSpan&&vz>zLim) vz=zLim;
          if(dCamp>26.5){
            const cx=0,cz=-15,dd=Math.hypot(vx-cx,vz-cz)||1;
            const pull=Math.min(dCamp-26.5,5.5);
            vx-=(vx-cx)/dd*pull;vz-=(vz-cz)/dd*pull;
          }
        }
        gridX[k]=vx;gridZ[k]=vz;
        gridY[k]=meshHillY(vx,vz);
      }
    }
    const vertMap=new Int32Array((NX+1)*(NZ+1)).fill(-1);
    const dx=(x1-x0)/NX,dz=(z1-z0)/NZ;
    // Deep rich Hong Kong subtropical woodland understory LINEAR RGB biome colours (zero bare olive mud!)
    const lin=(r,g,b)=>[Math.pow(r,2.2),Math.pow(g,2.2),Math.pow(b,2.2)];
    const cLowGrass=lin(0.19,0.30,0.13);   // deep subtropical hillside foliage green
    const cScrub   =lin(0.28,0.29,0.16);   // natural mossy-olive scrub undergrowth
    const cRock    =lin(0.32,0.30,0.24);   // mossy weathered granite earth
    const cShade   =lin(0.11,0.18,0.08);   // dense shaded woodland floor
    const cCrest   =lin(0.16,0.27,0.11);   // lush hilltop forest floor
    const addVert=(ix,iz)=>{
      const k=iz*(NX+1)+ix;
      if(vertMap[k]>=0) return vertMap[k];
      const vx=gridX[k],vz=gridZ[k],vy=gridY[k];
      const yL0=gridY[iz*(NX+1)+Math.max(0,ix-1)],yR0=gridY[iz*(NX+1)+Math.min(NX,ix+1)];
      const yD0=gridY[Math.max(0,iz-1)*(NX+1)+ix],yU0=gridY[Math.min(NZ,iz+1)*(NX+1)+ix];
      const gx=(yR0-yL0)/(2*dx),gz=(yU0-yD0)/(2*dz);
      const ny=1.0/Math.hypot(gx,1.0,gz);
      const slope=clamp01((1.0-ny)*3.8);
      const n1=0.5+0.5*Math.sin(vx*0.14+vz*0.12+fbm2(vx,vz)*1.6);
      const n2=0.5+0.5*Math.cos(vx*0.26-vz*0.21+0.8);
      const elevT=clamp01(vy/25.0);
      let r=mix(cLowGrass[0],cCrest[0],elevT);
      let g=mix(cLowGrass[1],cCrest[1],elevT);
      let b=mix(cLowGrass[2],cCrest[2],elevT);
      const scrubW=clamp01(slope*0.65+n1*0.26-0.12);
      r=mix(r,cScrub[0],scrubW*0.72);
      g=mix(g,cScrub[1],scrubW*0.72);
      b=mix(b,cScrub[2],scrubW*0.72);
      const rockW=smoothstep(0.42,0.85,slope)*(0.40+0.60*n2);
      r=mix(r,cRock[0],rockW*0.58);
      g=mix(g,cRock[1],rockW*0.58);
      b=mix(b,cRock[2],rockW*0.58);
      const dCamp=sdPoly(vx,vz,polyCampus);
      const skirtShade=mix(1.0,0.48,smoothstep(4.0,15.5,dCamp));
      const woodShade=mix(1.0,0.62,smoothstep(0.46,0.88,n2));
      r=mix(cShade[0],r,woodShade)*skirtShade;
      g=mix(cShade[1],g,woodShade)*skirtShade;
      b=mix(cShade[2],b,woodShade)*skirtShade;
      const id=pos.length/3;
      pos.push(vx,vy,vz);
      col.push(r,g,b);
      uv.push((vx-x0)/10.0,(vz-z0)/10.0);
      vertMap[k]=id;
      return id;
    };
    const idxCore=[],idxSkirt=[];
    for(let iz=0;iz<NZ;iz++){
      for(let ix=0;ix<NX;ix++){
        const k00=iz*(NX+1)+ix,k10=k00+1,k01=k00+(NX+1),k11=k01+1;
        const cnt=gridIn[k00]+gridIn[k10]+gridIn[k01]+gridIn[k11];
        if(cnt<2) continue;
        const a=addVert(ix,iz),b=addVert(ix+1,iz),c=addVert(ix+1,iz+1),d=addVert(ix,iz+1);
        const maxD=Math.max(
          sdPoly(gridX[k00],gridZ[k00],polyCampus),sdPoly(gridX[k10],gridZ[k10],polyCampus),
          sdPoly(gridX[k01],gridZ[k01],polyCampus),sdPoly(gridX[k11],gridZ[k11],polyCampus)
        );
        const dst=maxD<=12.2?idxCore:idxSkirt;
        dst.push(a,d,b,b,d,c);
      }
    }
    const basePos=new T.Float32BufferAttribute(pos,3);
    const baseCol=new T.Float32BufferAttribute(col,3);
    const baseUv=new T.Float32BufferAttribute(uv,2);
    // Compute unified smooth normals across core+skirt so the split boundary is 100% invisible!
    const fullGeo=new T.BufferGeometry();
    fullGeo.setAttribute("position",basePos);
    fullGeo.setIndex([...idxCore,...idxSkirt]);
    fullGeo.computeVertexNormals();
    const baseNrm=fullGeo.getAttribute("normal");
    // 1. Opaque inner hillside core (seals y >= 1.4m solidly -> site: 0 no-floor, crisp shadows & depth!)
    const coreGeo=new T.BufferGeometry();
    coreGeo.setAttribute("position",basePos);
    coreGeo.setAttribute("normal",baseNrm);
    coreGeo.setAttribute("color",baseCol);
    coreGeo.setAttribute("uv",baseUv);
    coreGeo.setIndex(idxCore);
    const hillCoreMat=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:0.97,metalness:0.01});
    if(fine) fine.applyHillTerrainShader(hillCoreMat,false);
    const hillCoreMesh=new T.Mesh(coreGeo,hillCoreMat);
    hillCoreMesh.name="jao-tsung-i_hillside";
    hillCoreMesh.receiveShadow=true;
    ground.add(hillCoreMesh);
    // 2. Soft alpha-feathered 13.2m outer wooded apron dissolving smoothly into dark background (groundEdge 3%!)
    const skirtGeo=new T.BufferGeometry();
    skirtGeo.setAttribute("position",basePos);
    skirtGeo.setAttribute("normal",baseNrm);
    skirtGeo.setAttribute("color",baseCol);
    skirtGeo.setAttribute("uv",baseUv);
    skirtGeo.setIndex(idxSkirt);
    const hillSkirtMat=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:0.97,metalness:0.01,transparent:true,depthWrite:true});
    if(fine) fine.applyHillTerrainShader(hillSkirtMat,true);
    const hillSkirtMesh=new T.Mesh(skirtGeo,hillSkirtMat);
    hillSkirtMesh.name="jao-tsung-i_hillside_skirt";
    hillSkirtMesh.renderOrder=-1;
    hillSkirtMesh.receiveShadow=true;
    ground.add(hillSkirtMesh);

    // Bold rough-hewn mossy granite retaining walls (麻石護土牆, 11.jpg, 14.jpg, 17.jpg!)
    rubbleWall([[54,41],[42,29],[30,16],[18,2],[6,-12],[-4,-26]],yM,8.8,true);
    rubbleWall([[36,24],[27,19],[19,15]],yM-4.6,5.2,true); // mid-slope terraced stone retaining wall below Middle Zone (17.jpg!)
    rubbleWall([[-72,11],[-50,5],[-38,-14],[-26,-38]],yU,6.8,true);

    // Grounded Stepped Granite Hillside Stairways with full vertical balusters!
    function stoneStair(pts,y0,y1,w=2.4){
      let total=0;const segs=[];
      for(let i=0;i<pts.length-1;i++){
        const d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);
        segs.push({a:pts[i],b:pts[i+1],d});total+=d;
      }
      let acc=0;
      for(const seg of segs){
        const e=edge(seg.a,seg.b);
        const n=Math.max(4,Math.round(seg.d/(far?1.5:0.75)));
        for(let k=0;k<n;k++){
          const f0=(acc+seg.d*(k+0.5)/n)/total;
          const yy=y0+(y1-y0)*f0;
          const baseD=Math.min(yy+0.8,4.6);
          e.panel(ground,graniteWall,-e.w/2+e.w*(k+0.5)/n,yy-baseD/2-0.14,0,e.w/n+0.20,baseD,w+0.26);
          e.panel(ground,midPaveMat,-e.w/2+e.w*(k+0.5)/n,yy-0.10,0,e.w/n+0.18,0.22,w);
        }
        const ya=y0+(y1-y0)*(acc/total),yb=y0+(y1-y0)*((acc+seg.d)/total);
        for(const sv of [-w/2+0.08,w/2-0.08]){
          beam(ground,darkMetal,e.pt(-e.w/2,ya+1.02,sv),e.pt(e.w/2,yb+1.02,sv),0.052,0.052);
          if(!far){
            const np=Math.max(2,Math.round(seg.d/1.6));
            for(let p=0;p<=np;p++){
              const ft=p/np;
              const py=ya+(yb-ya)*ft+0.50;
              e.panel(ground,darkMetal,-e.w/2+e.w*ft,py,sv,0.032,1.02,0.032);
            }
          }
        }
        acc+=seg.d;
      }
    }
    // Iconic Middle-to-Lower Zone switchback stone stairway with black railings cleanly linking Middle promenade (yM) -> Lower courtyard (yL) (17.jpg! Zero stub stairs in view-middle.png!)
    stoneStair([[33.0,19.2],[27.5,22.2],[31.0,27.0],[25.5,31.2]],yM-0.1,yL+0.1,1.9);
    // Middle-to-Upper hillside stone stairway
    stoneStair([[0,-16],[-12,-18],[-24,-22],[-34,-28],[-40,-34]],yM,yU,2.4);
  }else{
    // ---- FLAT LEVELLED MAP GROUND (map & mapExterior): terrain = 0 / 0! ----
    // Inner plinth + continuous mitered alpha-feathered sloped wooded bank melting seamlessly into dark OpenFreeMap (both map & mapExterior!)
    const flatCampus=[
      [-76,10],[-73,-44],[-50,-77],[-18,-75],[32,-65],[78,30],[68,51],[42,53],[28,44],[-16,44],[-50,22]
    ];
    slab(ground,mapGroundMat,flatCampus,0.0,1.86);
    const mapBankMat=new T.MeshStandardMaterial({color:0x1b271c,roughness:0.97,metalness:0.01,transparent:true,depthWrite:false,side:T.DoubleSide});
    hk.shader(mapBankMat,"jt-mapbank-fade",`
      float hFade=smoothstep(0.06,1.60,hkPos.y);
      vec3 dusk=vec3(0.014,0.030,0.039);
      outgoingLight=mix(dusk,outgoingLight,hFade);
      diffuseColor.a*=hFade;
    `);
    const nP=flatCampus.length;
    const edgeOut=i=>{
      const a=flatCampus[i],b=flatCampus[(i+1)%nP];
      const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)||1;
      let nx=-dz/len,nz=dx/len;
      if(((a[0]+b[0])/2+4)*nx+((a[1]+b[1])/2+12)*nz<0){nx=-nx;nz=-nz;}
      return [nx,nz];
    };
    const vertOut=i=>{
      const u=edgeOut((i+nP-1)%nP),v=edgeOut(i);
      const k=1/Math.max(0.55,1+u[0]*v[0]+u[1]*v[1]);
      return [(u[0]+v[0])*k,(u[1]+v[1])*k];
    };
    const Wb=13.5;
    for(let i=0;i<nP;i++){
      const j=(i+1)%nP,a=flatCampus[i],b=flatCampus[j];
      // Skip Castle Peak Road south front edge (between [28,44] and [-16,44]) where drop-off & shotcrete sit
      if(a[1]===44&&b[1]===44) continue;
      const na=vertOut(i),nb=vertOut(j);
      const aOut=[a[0]+na[0]*Wb,0.02,a[1]+na[1]*Wb];
      const bOut=[b[0]+nb[0]*Wb,0.02,b[1]+nb[1]*Wb];
      face(ground,mapBankMat,[a[0],1.86,a[1]],[b[0],1.86,b[1]],bOut,aOut);
    }
    rubbleWall([[54,41],[42,29],[30,16],[18,2],[6,-12],[-4,-26]],yM,1.88,true);
  }

  // ============================================================================
  // 5. HERO HISTORIC BANYAN TREES (HK_PROPS.tree) & MULTI-SPECIES HILLSIDE WOODLAND (HK_PROPS.grove)
  // ============================================================================
  const P=window.HK_PROPS;
  // 4 iconic documented historic old banyan trees (02.jpg, 05.jpg, 07.jpg, 13.jpg) via HK_PROPS.tree!
  const heroBanyans=[
    {x:-6.2, z:47.2, y:0.08, height:13.6, spread:13.2, form:"spreading", aerialRoots:0.65, seed:8451}, // Castle Peak Rd / Art Gallery front banyan (02.jpg, 13.jpg!)
    {x:37.5, z:57.1, y:0.15, height:13.4, spread:15.4, form:"lopsided",  aerialRoots:0.98, seed:8452}, // Old Guard Room ancient banyan clasping NW granite wall (05.jpg!)
    {x:-20.5,z:34.2, y:null, height:12.6, spread:15.0, form:"dome",      aerialRoots:0.60, seed:8453}, // NW Main Entrance hillside banyan (02.jpg, 07.jpg)
    {x:31.5, z:45.4, y:null, height:12.4, spread:13.8, form:"tiered",    aerialRoots:0.70, seed:8454}, // SE Art Gallery / Courtyard banyan (06.jpg, 13.jpg)
  ];
  for(const b of heroBanyans){
    const by=b.y!==null?b.y:Math.max(0.0,hillY(b.x,b.z)-0.25);
    const t=P.tree({species:"banyan",height:b.height,spread:b.spread,form:b.form,aerialRoots:b.aerialRoots,seed:b.seed},detail);
    t.position.set(b.x,by,b.z);
    ground.add(t);
  }

  // Multi-species Hong Kong subtropical hillside woodland & organic understory clumps via HK_PROPS.grove
  // (Works cleanly in "map", "mapExterior" & viewer — true-sized leaf cards -> 0% oversized, ZERO clipped caterpillar hedges!)
  {
    const gr=P.grove({group:ground,seed:"jao-tsung-i-hills"},detail);
    const gy=(x,z)=>Math.max(0.0,hillY(x,z));
    // Natural subtropical Hong Kong hillside foliage palette (varied forest depth instead of uniform lime green)
    const treeTints=[
      [0.64,0.78,0.58],
      [0.74,0.84,0.62],
      [0.84,0.86,0.58],
      [0.58,0.72,0.54]
    ];
    const groveTrees=[
      // Lower Zone perimeter, NW entrance left backdrop (09.jpg — clear of bronze plaque!) & Castle Peak Rd SE embankment (02.jpg, 08.jpg)
      [-23.2,45.6,10.2,"camphor",7.6,11],[-26.4,41.8,11.6,"camphor",8.4,64],[-19.6,39.2,10.2,"acacia",7.2,65],
      [-15.5,19.5,10.6,"acacia",7.4,12],[18.5,11.5,9.8,"acacia",6.4,13],
      [35.8,43.5,11.4,"camphor",7.8,14],[46.5,58.5,11.8,"camphor",8.4,15],[54.5,61.5,11.2,"acacia",7.8,16],
      [39.5,49.5,11.0,"camphor",7.8,59],[45.5,52.0,11.4,"terminalia",7.8,60],[52.0,55.0,11.2,"camphor",7.6,61],
      [-28.5,28.0,11.6,"camphor",8.0,17],[-18.0,12.0,10.8,"camphor",7.4,18],[2.0,9.5,10.2,"acacia",7.0,19],
      [-8.5,-2.5,11.4,"camphor",7.8,20],[-26.0,14.5,11.8,"terminalia",8.0,21],[-42.0,20.5,12.0,"camphor",8.2,22],
      [-56.0,22.0,11.8,"acacia",7.8,23],[-68.0,20.5,11.4,"camphor",7.8,24],[-35.0,33.0,11.4,"camphor",8.0,62],
      [-48.0,32.0,11.4,"acacia",7.8,63],
      // SW slope directly below Upper Zone Blocks D & E (fills bare left hillside in viewer.png & view-entrance.png!)
      [-58.0,11.5,10.6,"camphor",8.0,101],[-46.0,9.0,10.2,"acacia",7.6,102],[-68.0,13.0,9.8,"camphor",7.6,103],
      [-37.5,22.5,9.6,"acacia",7.4,104],[-56.0,29.5,9.4,"camphor",7.6,105],
      // Middle Zone verdant east, north & Old Incinerator dense woodland frame (19.jpg — lush green backdrop right behind chimney!)
      [34.0,-36.0,12.0,"camphor",8.4,25],[46.0,-24.0,12.2,"camphor",8.4,26],[58.0,-10.0,11.6,"acacia",8.0,27],
      [70.0,4.0,11.4,"camphor",8.0,28],[80.0,18.0,11.2,"camphor",7.8,29],[82.0,32.5,11.0,"acacia",7.6,30],
      [12.0,-54.0,12.2,"camphor",8.4,31],[36.2,-70.0,13.8,"camphor",8.6,32],[42.8,-70.2,14.0,"camphor",8.6,85],
      [52.0,-40.0,12.2,"camphor",8.4,33],[64.0,-24.0,11.6,"terminalia",8.0,34],[72.0,-8.0,11.2,"camphor",7.6,35],
      [47.0,-64.2,12.4,"acacia",7.6,36],[32.8,-66.5,11.8,"acacia",7.4,37],
      [66.0,46.0,11.6,"camphor",8.2,66],[76.0,48.0,11.2,"camphor",8.0,67],[59.0,52.0,10.8,"acacia",7.8,68],
      // Lower-to-Middle SW cliff embankment woodland (11.jpg, 14.jpg, 17.jpg — blankets bare olive hill!)
      [29.5,27.5,7.2,"camphor",6.0,56],[25.5,22.5,7.0,"acacia",5.6,57],[34.5,33.0,7.0,"camphor",5.8,86],
      [48.5,39.5,7.6,"camphor",6.0,58],[14.0,11.5,8.6,"camphor",6.4,69],[4.0,4.5,9.0,"acacia",6.8,70],[-4.0,12.5,9.2,"camphor",6.8,71],
      // Low natural wild saplings & scrub trees clothing central embankment (11.jpg, 14.jpg, 17.jpg — strictly clear of retaining wall copings & stairs!)
      [33.2,27.8,5.6,"acacia",4.8,114],[37.8,33.4,5.8,"acacia",5.0,115],[41.8,37.4,6.0,"camphor",5.2,116],
      [28.0,32.6,5.2,"acacia",4.6,117],[23.8,26.8,5.4,"camphor",4.6,118],
      // Wooded ravine between Middle & Upper Zones
      [-21.0,-5.5,11.4,"camphor",8.2,38],[-31.5,4.0,11.6,"acacia",8.0,39],[-15.5,-48.0,11.8,"camphor",8.2,40],
      [-7.5,-58.0,11.8,"camphor",8.2,41],[-24.5,-34.0,10.6,"terminalia",7.4,42],[-12.5,-24.0,10.2,"acacia",7.0,43],
      [-16.0,-14.0,10.8,"camphor",7.8,72],[-26.0,-22.0,10.6,"camphor",7.4,73],
      // Upper Zone Heritage Lodge hilltop crown + mid/lower outer slopes on -Z, -X & +X (sheet.png & eye-street/near!)
      [-34.0,-78.5,12.6,"camphor",9.6,44],[-54.0,-81.5,12.8,"camphor",9.8,45],[-70.0,-66.0,12.2,"camphor",9.6,46],
      [-80.0,-44.0,12.0,"camphor",9.6,47],[-87.0,-18.0,11.8,"camphor",9.6,48],[-82.0,6.0,11.6,"acacia",9.4,49],
      [-16.0,-72.0,12.4,"camphor",9.8,51],[8.0,-76.0,12.6,"camphor",9.8,52],[28.0,-72.0,12.0,"acacia",9.6,54],
      [-74.0,20.0,11.6,"camphor",9.4,84],[54.0,-52.0,12.2,"camphor",9.6,80],[74.0,-22.0,12.0,"camphor",9.6,81],
      [86.0,12.0,11.8,"acacia",9.4,82],
      // Key mid-slope outer skirt woodland cloaking -Z, -X and +X flanks on viewer.png, sheet.png & eye-street/near!
      [-92.0,-32.0,11.6,"camphor",9.4,87],[-64.0,-86.0,11.8,"camphor",9.4,89],[-24.0,-90.0,11.8,"camphor",9.4,90],
      [14.0,-86.0,11.6,"acacia",9.2,92],[-84.0,12.0,11.2,"camphor",9.0,93],[86.0,28.0,11.2,"camphor",9.0,94],
      // Additional organic outer flank trees replacing artificial outer hedge bands on viewer (strictly inside soft feather & clear of 19.jpg incinerator path!)
      [-90.0,-56.0,10.8,"acacia",8.8,106],[-44.0,-89.0,11.0,"camphor",9.0,107],[-4.0,-86.0,10.6,"camphor",8.6,108],
      [53.0,-58.0,11.0,"acacia",8.6,109],[66.0,-38.0,10.8,"camphor",8.8,110],[84.0,-6.0,10.6,"camphor",8.6,111],
      [78.0,42.0,10.4,"acacia",8.4,112],[-74.0,26.0,10.2,"camphor",8.2,113],
      // Mid-slope hillside saplings & canopy framing 183°, 138°, 93°, 48°, 3° & 318° outer flanks (viewer only!)
      [64.0,62.0,8.2,"acacia",7.2,120],[82.0,54.0,8.8,"camphor",7.6,121],[92.0,24.0,8.6,"acacia",7.4,122],
      [88.0,4.0,8.4,"camphor",7.4,123],[76.0,-28.0,8.8,"terminalia",7.6,124],[58.0,-56.0,8.6,"camphor",7.4,125],
      [26.0,-88.0,8.8,"camphor",7.6,126],[2.0,-92.0,8.6,"acacia",7.4,127],[-26.0,-93.0,8.8,"camphor",7.6,128],
      [-52.0,-91.0,8.4,"acacia",7.4,129],[-78.0,-72.0,8.6,"camphor",7.6,130],[-94.0,-44.0,8.4,"acacia",7.4,131],
      [-94.0,-14.0,8.6,"camphor",7.6,132],[-88.0,16.0,8.2,"acacia",7.2,133]
    ];
    for(let i=0;i<groveTrees.length;i++){
      const [tx,tz,th,kind,sp,sd]=groveTrees[i];
      // On flat map (!viewer), skip far outer viewer-only skirt trees beyond the feathered map bank
      if(!viewer&&sd>=106) continue;
      gr.tree(tx,gy(tx,tz)-0.25,tz,th,{kind,spread:sp,tint:treeTints[sd%treeTints.length],seed:sd});
    }
    // Natural scattered individual wild-slope bush mounds (NO continuous clipped caterpillar hedges! Strictly clear of retaining wall copings z > x - 9.0 & NW bronze plaque!)
    if(!far){
      const bushMounds=[
        // Central slope directly behind Prof. Jao statue & below Middle Zone granite wall (11.jpg, 14.jpg, 17.jpg — dense organic wild scrub!)
        [25.6,33.4,2.3,3.8,"dark"],[27.4,31.2,2.5,4.0,"light"],[29.2,29.2,2.4,3.8,"green"],
        [31.4,26.8,2.5,4.0,"light"],[33.4,29.2,2.6,4.0,"green"],[35.4,30.2,2.5,4.0,"light"],
        [37.4,32.0,2.4,3.8,"green"],[39.2,33.8,2.4,3.8,"dark"],[41.4,35.8,2.3,3.6,"green"],[43.4,37.8,2.2,3.6,"light"],
        [25.0,24.4,2.2,3.6,"green"],[27.8,26.6,2.5,3.8,"dark"],[30.2,29.8,2.5,4.0,"light"],
        [32.6,32.4,2.5,4.0,"green"],[35.6,34.8,2.4,3.8,"light"],[38.4,37.2,2.3,3.6,"dark"],[41.0,39.4,2.2,3.6,"green"],
        [23.2,28.8,2.2,3.4,"dark"],[24.4,30.8,2.3,3.6,"green"],[26.2,35.6,2.1,3.4,"light"],[29.6,35.4,2.4,3.8,"green"],
        [33.2,36.8,2.3,3.6,"dark"],[36.8,39.2,2.2,3.6,"light"],
        // Natural wild scrub carpeting trough immediately below Middle Zone granite retaining wall (17.jpg — strictly below wall coping!)
        [33.8,24.4,2.0,3.2,"light"],[36.6,27.6,2.1,3.4,"green"],[39.8,30.8,2.0,3.2,"light"],[43.0,34.0,2.0,3.2,"green"],
        [21.5,18.5,2.3,3.6,"dark"],[17.5,14.8,2.4,3.8,"green"],[14.2,11.6,2.4,3.8,"light"],
        [9.5,9.2,2.3,3.6,"green"],[5.0,7.2,2.2,3.6,"light"],[-1.5,11.0,2.3,3.6,"dark"],[-6.2,14.2,2.3,3.8,"green"],
        // NW Entrance left/rear slope (09.jpg — strictly x <= -21.8!) & SE slope above hospital wall (08.jpg)
        [-22.8,46.6,1.9,2.8,"dark"],[-25.0,43.8,2.2,3.4,"green"],[-27.2,39.8,2.3,3.4,"dark"],
        [34.8,45.2,2.1,3.4,"green"],[41.8,48.2,2.2,3.4,"dark"],[48.8,52.4,2.1,3.4,"green"],
        // Old Incinerator hillside backdrop & slope flanking footpath (19.jpg)
        [33.8,-61.6,2.0,3.2,"dark"],[35.2,-67.6,2.3,3.6,"green"],[39.8,-71.6,2.4,3.8,"dark"],
        [45.6,-71.2,2.3,3.6,"green"],[47.4,-65.4,2.1,3.2,"light"],
        // Scattered organic understory clumps on viewer outer slopes (viewer only — ZERO perimeter snake on map-top/map-close!)
        ...(viewer?[
          [-64,18,2.1,3.4,"dark"],[-48,24,2.0,3.2,"green"],[-38,16,2.2,3.4,"dark"],[-78,12,2.0,3.2,"green"],
          [-88,-24,2.2,3.6,"dark"],[-94,-38,2.0,3.2,"green"],[-92,-6,2.1,3.4,"dark"],[-86,-66,2.1,3.4,"dark"],[-78,-62,2.2,3.6,"green"],
          [-72,-78,2.1,3.4,"light"],[-56,-84,2.1,3.4,"green"],[-42,-84,2.3,3.6,"dark"],[-30,-91,2.0,3.2,"green"],
          [-22,-86,2.1,3.4,"light"],[-8,-82,2.2,3.6,"green"],[4,-90,2.1,3.4,"dark"],[12,-82,2.1,3.4,"dark"],
          [24,-78,2.1,3.4,"dark"],[34,-86,2.0,3.2,"green"],[58,-48,2.1,3.4,"dark"],[66,-42,2.2,3.6,"green"],
          [74,-30,2.1,3.4,"dark"],[76,-22,2.0,3.2,"light"],[82,-12,2.1,3.4,"dark"],[86,8,2.1,3.4,"green"],
          [88,18,2.1,3.4,"dark"],[84,22,2.2,3.4,"green"],[86,32,2.0,3.2,"light"],[82,38,2.0,3.2,"light"],
          [78,48,2.1,3.4,"dark"],[72,48,2.0,3.2,"dark"],[68,58,2.1,3.4,"green"],[62,56,2.0,3.2,"green"]
        ]:[])
      ];
      for(let sIdx=0;sIdx<bushMounds.length;sIdx++){
        const [bx,bz,bh,bw,bkind]=bushMounds[sIdx];
        gr.shrubs([[bx,gy(bx,bz)-0.14,bz]],{height:bh,width:bw,kind:bkind,tint:treeTints[(sIdx+1)%treeTints.length],seed:400+sIdx});
      }
    }
    gr.plant("hills");
  }

  // Distant "map" tier ONLY: lightweight smooth Norfolk pine crowns matching HK_PROPS.garden pines
  if(far){
    const farPineMat=mat(0x243e22,.94,.01);
    const farTrunkMat=mat(0x4a3d30,.94,.01);
    const smoothBall=new T.SphereGeometry(1,10,8);
    for(const [nx,nz,nh] of [[37.2,20.4,14.8],[42.8,25.8,16.0]]){
      const ny=yM;
      tube(ground,farTrunkMat,nx,ny+nh*0.48,nz,0.22,nh*0.95,0.08,6);
      emit(ground,farPineMat,smoothBall,nx,ny+nh*0.60,nz,2.2,nh*0.42,2.2,0);
    }
  }

  // Mount close-exterior & viewer heritage sculptures, GLSL shaders, HK_PROPS.garden/roadside/street & verified signage!
  if(fine) fine.addCampusDetails();

  // ============================================================================
  // 6. VIEWER PRESET CAMERAS
  // ============================================================================
  const views={
    orbit:{
      target:[-4,12.0,-6],
      theta:0.14,phi:1.04,distance:182,fieldOfView:36
    },
    entrance:{
      target:[1.0,4.5,38.0],
      theta:-0.42,phi:1.38,distance:46,fieldOfView:40
    },
    courtyard:{
      target:[5.2,3.4,31.3],
      theta:1.59,phi:1.45,distance:16.8,fieldOfView:48
    },
    middle:{
      target:[34.0,17.0,2.0],
      theta:-0.62,phi:1.18,distance:74,fieldOfView:38
    },
    atrium:{
      target:[38.2,13.9,1.3],
      theta:2.36,phi:1.54,distance:9.8,fieldOfView:52
    },
    upper:{
      target:[-54.0,26.8,-34.0],
      theta:0.28,phi:1.18,distance:68,fieldOfView:38
    },
    roofs:{
      target:[-2,12.0,-6],
      theta:0.08,phi:0.44,distance:226,fieldOfView:40
    },
    night:{
      target:[3.0,6.0,34.0],
      theta:-0.42,phi:1.36,distance:44.0,fieldOfView:42,
      lightScale:[0.22,0.26,0.36],exposure:1.05,
      note:"荔枝角山崗夜色 · 青山道入口、下區紅磚藝術館與中區瓦屋群暖燈"
    }
  };

  const root=done(views);
  if(fine) fine.finishWeather(root);
  root.userData.onTime=t=>{
    const glow=t>0.5?Math.min(1,(t-0.5)*2.4):0;
    nightGroup.visible=glow>0.02;
    nightGlowMat.emissiveIntensity=glow*1.35;
  };
  return root;
};
