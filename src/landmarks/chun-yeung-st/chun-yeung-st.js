// 春秧街電車街市 · Chun Yeung Street Market (North Point, Hong Kong, 1933 / 1964-1965 / 2025-2026 state)
// Local metres with heading=257.31° anchored at [114.1983188, 22.2913874]:
//   -Z points WSW (257.31°) down Chun Yeung Street toward North Point Road
//   +Z points ENE (77.31°) along Chun Yeung Street toward Tong Shui Road & Tong Shui Rd Flyover
//   +X points NNW (347.31°) toward North row: Ming Sau Bldg (91E-91H, 1965) & Yen Dack Bldg (93-113, 1964)
//   -X points SSE (167.31°) toward South row & North Point Tram Terminus along Tong Shui Road toward King's Rd:
//      SW 7F Pink Tong Lau, M1 Hotel (112, 8-daisy flank), Tung Fook (114-124), Glory Rise (128),
//      East Corner (130-138), and Tong Shui Road Tram Terminus (2025 refurbished white steel canopy & kiosk).
// Footprints derived from OSM ways & LandsD Z19 orthophoto; state calibrated to 2021-2026 dated photos.
window.buildChunYeungSt=detail=>{
  const kit=window.makeLandmarkParts("chun-yeung-st",detail);
  const {T,far,hk,pi,glass,metal,mat,box,tube,beam,slab,edge,body,base,roof,ground,done}=kit;
  const atlas=detail==="mapExterior";

  // Heritage HK Tramways No. 120 & specular burnished steel rail palette
  const tramGreen=mat(0x165239,.34,.14);
  const tramCream=mat(0xebe2c8,.46,.05);
  const tramTeak=mat(0x9a5c24,.44,.08);
  const tramSteel=metal(0x2c3238,.36);
  const railSteel=metal(0xb0b8c0,.20);        // Burnished specular steel rail top (13/16.jpg!)
  const wireSteel=metal(0x363b40,.32);

  // Muted, realistic Hong Kong weathered North Point material palette (calibrated to 07/13/22/2026 photos!)
  const mingWall=mat(0xc2b6a4,.90,.02);       // 明秀大廈 (91E-91H, 1965) weathered warm sand-beige concrete
  const mingTrim=mat(0xa59987,.90,.02);       // Weathered concrete floor ledges, eyebrow hoods & soffits
  const yenMint=mat(0x9cb0a5,.88,.02);        // 仁德大廈 (93-113, 1964) muted weathered mint-green bays
  const yenBeige=mat(0xc4b5a0,.89,.02);       // 仁德大廈 warm aged ochre-cream bays
  const yenRose=mat(0xbd9d94,.89,.02);        // 仁德大廈 muted dusty salmon-rose bays
  const yenSalmon=mat(0xc69f8c,.89,.02);      // 仁德大廈 east Tong Shui Rd weathered salmon-peach wall (07.jpg)
  const firePipeRed=mat(0x7c1d20,.34,.46);    // 仁德大廈 & 明秀 twin crimson metallic under-colonnade fire pipes (13/29.jpg)
  const pipeDark=mat(0x2e2a28,.54,.30);       // Cast-iron exterior soil/drainage pipe stacks (07.jpg, 01.jpg)
  const blackGranite=mat(0x232629,.28,.22);   // 雙喜粉麵廠 polished dark speckled black granite shop piers (23.jpg!)
  const pinkTong=mat(0xbfa1a8,.90,.02);       // SW 7F dusty-pink weathered 1960s Tong Lau (13.jpg, 14.jpg)
  const s1Slate=mat(0x5a6b78,.84,.04);        // S1 backing tower muted slate-blue accent strip (07.jpg, 13.jpg)
  const m1Ochre=mat(0x93725c,.86,.02);        // M1 Hotel (112) warm weathered taupe-brown mosaic east flank (13/22.jpg!)
  const m1MintCap=mat(0x8ca89a,.84,.02);      // M1 Hotel pale mint-green angled roof coping cap (07.jpg)
  const m1Grey=mat(0x636567,.86,.04);         // M1 Hotel dark charcoal-stone front facade
  const towerWhite=mat(0xc9c3b6,.88,.02);     // Aged warm cream-grey HK residential towers (S1, S3, S5 — muted per 07.jpg!)
  const s3Spandrel=mat(0x464a4e,.84,.05);     // S3 (114-124) dark charcoal horizontal spandrel bands (01.jpg)
  const gloryPeach=mat(0xbd8565,.84,.03);     // 港逸軒 Glory Rise (128) weathered warm terracotta-peach podium & tower (01.jpg)
  const gloryTrim=mat(0xd2cfc7,.82,.02);      // 港逸軒 weathered off-white pilasters, 2/F pergola & 4-bar balcony louvres (01.jpg)
  const gloryPipeWell=mat(0x543c2e,.94,.02);  // 港逸軒 deep shadowed central vertical pipewell interior (01.jpg)
  const gloryGlass=glass("gloryBay",0x244c50,.32,68,3.0); // 港逸軒 distinctive teal-green tinted bay windows (01.jpg, 22.jpg)
  const cornerGrey=mat(0xb5b0a5,.90,.02);     // S5 East Corner weathered grey concrete low parapet (22.jpg)
  const cornerPink=mat(0xb68c92,.90,.02);     // S5 West half weathered dusty-pink concrete parapet & tower bands (20/22.jpg)
  const darkConcrete=mat(0x626568,.93,.02);   // Weathered concrete soffits, flyover crash barriers & base plinths
  const flyoverWall=mat(0x827f78,.93,.02);    // Tong Shui Road Flyover fluted concrete retaining ramp wall (07.jpg)
  const roofDeck=mat(0x83817a,.94,.01);       // Flat Hong Kong concrete roofs
  const roofPent=mat(0xb2afa6,.90,.02);       // Rooftop stair/lift penthouses & elevated water tanks
  const darkSteel=metal(0x282e34,.28);        // Window casements, grilles, awning trusses & dark frames
  const galvSteel=metal(0xa4acb2,.32);        // Guardrails, tram traction poles, AC cages & sign poles (improved sheen!)
  const shutterGrey=metal(0x6a7278,.30);      // Rolled steel shopfront shutters
  const acWhite=mat(0xd0d3d0,.66,.08);        // Window & split AC units
  const shopDark=mat(0x221e1b,.90,.04);       // Recessed wet-market shop interior shell
  const shopFloor=mat(0x625e59,.86,.02);      // Damp tiled wet-market floor
  const winGlass=glass("windows",0x243846,.34,48,3.0);
  const shopGlass=glass("shopfront",0x2a4554,.24,6,2.4);

  // Streetscape, 2025 terminus & market palette
  const tarmac=mat(0x3a3d42,.95,.01);         // Darker worn asphalt carriageway (clear contrast vs pale tram bed, 13/16.jpg!)
  const tramBed=mat(0x888985,.91,.01);        // Pale-grey grooved concrete tramway trackbed (13/16.jpg!)
  const walkConc=mat(0x888680,.91,.01);
  const kerbGrey=mat(0x989c9e,.88,.02);
  const laneConc=mat(0x646769,.93,.01);
  const yellowPaint=mat(0xdab032,.74,.02);
  const whitePaint=mat(0xe2e5e6,.72,.02);
  const canopyWhite=mat(0xdadbd4,.42,.26);    // 2025 North Point Terminus white steel I-beam shelter (12.jpg!)
  const regBeige=mat(0xb4aa9e,.50,.28);       // 2025 Terminus warm grey-brown horizontal ribbed metal kiosk (12.jpg!)
  const regWindowBrown=mat(0x3a2e28,.38,.32); // 2025 Terminus dark-brown 7-slat horizontal security window (12.jpg!)
  const plinthGreen=mat(0x1b7340,.66,.04);    // 2025 Terminus chamfered dark-green concrete column plinths (12.jpg!)
  const planterSoil=mat(0x362c22,.96,.01);
  const mapShrub=mat(0x2e5430,.90,.01);

  // Luminous market & tram lighting materials (boosted in "night" view)
  const warmShop=mat(0xffe1a8,.30,0,{emissive:0xffc668,emissiveIntensity:.58});
  const butcherGlow=mat(0xff5238,.28,.04,{emissive:0xff2e14,emissiveIntensity:.82});
  const fluoroTube=mat(0xf8fcff,.16,0,{emissive:0xe6f6ff,emissiveIntensity:1.15});
  const tramGlow=mat(0xfff0c8,.22,0,{emissive:0xffd888,emissiveIntensity:.82});
  const lampRed=mat(0xd8281c,.36,.08,{emissive:0xc4180c,emissiveIntensity:.52});

  // Wet-market awning & umbrella fabric palettes (striped GLSL shaders in close/details.js)
  const awningMats=[
    mat(0xb82428,.84,.02),  // 0: Red-white-blue classic HK striped awning
    mat(0xa8262b,.84,.02),  // 1: Crimson-white striped market awning
    mat(0x1f5596,.84,.02),  // 2: Kai Bo / cobalt blue market awning
    mat(0x881e24,.86,.02),  // 3: Deep wet-market burgundy / maroon canvas
    mat(0xc88d24,.84,.02),  // 4: Tong Shui Rd warm ochre-yellow market tarpaulin
  ];
  const umbrellaMats=[
    mat(0x245aa8,.82,.02),  // 0: Cobalt blue hawker umbrella
    mat(0x9a89ba,.82,.02),  // 1: Lavender-purple hawker umbrella
    mat(0xb2242a,.82,.02),  // 2: Crimson / maroon market umbrella
    mat(0x286f58,.82,.02),  // 3: Emerald green hawker umbrella
    mat(0xb8282c,.82,.02),  // 4: Red-white-blue striped hawker canopy
  ];

  // Shared metre-calibrated surface shaders (active in !far)
  hk.masonry(roofDeck,1.8,1.8,1);

  // Structured data collections handed cleanly to close/facades.js & close/details.js
  const northShopSpecs=[];
  const southShopSpecs=[];
  const cornerShopSpecs=[];
  const signSpecs=[];
  const nightWindows=[];
  const acSpecs=[];
  const cageSpecs=[];
  const laundrySpecs=[];
  const pipeSpecs=[];
  const facadeWindows=[];

  // ============================================================================
  // 1. EXACT OSM TRAMWAY TRACK CURVE (1,067 mm gauge, extended cleanly along Tong Shui Rd!)
  // ============================================================================
  const tramPath=[
    [3.58,-41.5],[3.58,-34.0],[3.58,-22.0],[3.58,-10.0],[3.58,2.0],[3.58,14.0],[3.58,23.30],
    [3.46,24.55],[3.22,25.85],[2.78,27.25],[2.20,28.65],[1.42,30.15],
    [0.45,31.55],[-0.62,32.90],[-1.85,34.18],[-3.25,35.32],[-4.82,36.28],
    [-6.55,37.08],[-8.38,37.62],[-10.25,37.88],[-16.0,37.89],[-24.0,37.89],[-35.8,37.89]
  ];
  const HALF_G=0.5335; // 1,067 mm HK Tramways gauge

  function addPolylineRibbon(group,m,pts,offset,width,y,thick){
    for(let i=0;i<pts.length-1;i++){
      const [x0,z0]=pts[i],[x1,z1]=pts[i+1];
      const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz);
      if(len<1e-4)continue;
      const nx=-dz/len,nz=dx/len;
      const cx=(x0+x1)/2+nx*offset,cz=(z0+z1)/2+nz*offset;
      const ang=Math.atan2(dx,dz);
      const mesh=new T.Mesh(new T.BoxGeometry(width,thick,len+width*0.35),m);
      mesh.position.set(cx,y,cz);
      mesh.rotation.y=ang;
      group.add(mesh);
    }
  }

  const trackPts=far?tramPath.slice(1,-1):tramPath;
  if(far) addPolylineRibbon(ground,tramBed,trackPts,0,1.94,0.008,0.016);
  addPolylineRibbon(ground,railSteel,trackPts,-HALF_G,0.068,0.026,0.020);
  addPolylineRibbon(ground,railSteel,trackPts, HALF_G,0.068,0.026,0.020);
  if(!far){
    addPolylineRibbon(ground,darkSteel,trackPts,-HALF_G+0.044,0.026,0.022,0.014);
    addPolylineRibbon(ground,darkSteel,trackPts, HALF_G-0.044,0.026,0.022,0.014);
  }
  // Overhead catenary contact wire (y = 5.65 m) directly above tram rail centerline
  for(let i=0;i<trackPts.length-1;i++){
    const [x0,z0]=trackPts[i],[x1,z1]=trackPts[i+1];
    beam(body,wireSteel,[x0,5.65,z0],[x1,5.65,z1],0.018);
  }
  // Transverse wall-to-wall steel span wires across Chun Yeung Street (anchored to cantilevered north facades x=6.6!)
  for(const sz of [-34,-21,-8,5,18,27]){
    beam(body,wireSteel,[-6.7,5.74,sz],[6.6,5.74,sz],0.012);
    box(body,darkSteel,3.58,5.69,sz,0.08,0.12,0.18);
  }

  // ============================================================================
  // 2. HERO CENTERPIECE: CLASSIC GREEN/CREAM HONG KONG TRAMWAYS NO. 120
  //    Seated squarely on straight tramway rails at x = +3.58 m, z = +10.5 m, heading +Z!
  // ============================================================================
  const TRAM_X=3.58,TRAM_Z=10.5;
  if(far){
    box(body,tramSteel,TRAM_X,0.34,TRAM_Z,1.42,0.52,3.40);
    box(body,tramGreen,TRAM_X,1.06,TRAM_Z,1.98,0.78,8.86);
    box(body,winGlass, TRAM_X,1.82,TRAM_Z,1.94,0.82,8.76);
    box(body,tramGreen,TRAM_X,2.70,TRAM_Z,1.98,0.92,8.86);
    box(body,winGlass, TRAM_X,3.62,TRAM_Z,1.94,0.92,8.76);
    box(body,tramGreen,TRAM_X,4.22,TRAM_Z,1.98,0.28,8.86);
    box(body,tramCream,TRAM_X,4.46,TRAM_Z,1.92,0.22,8.72);
    box(body,tramCream,TRAM_X,4.72,TRAM_Z+3.82,0.74,0.32,1.02);
    box(body,tramCream,TRAM_X,4.72,TRAM_Z-3.82,0.74,0.32,1.02);
    box(body,tramGlow, TRAM_X,0.94,TRAM_Z+4.46,0.28,0.28,0.06);
    box(body,tramSteel,TRAM_X,0.18,TRAM_Z+4.52,1.56,0.08,0.46);
    beam(body,tramSteel,[TRAM_X,4.68,TRAM_Z-0.45],[TRAM_X,5.65,TRAM_Z-2.62],0.025);
  }

  // ============================================================================
  // 3. ARCHITECTURAL HELPERS (recessed market bays, recessed verandahs, bay windows, rear alleys, roofs)
  // ============================================================================
  function buildMarketShop(e,uCenter,bayW,gfH,info){
    const dep=info.dep||3.30,openH=info.openH||3.18,pierW=info.pierW??0.36;
    const clearW=bayW-pierW;
    // Recessed wet-market tiled floor & interior ceiling strictly inside [-dep, 0]
    e.panel(ground,shopFloor,uCenter,0.14,-dep/2,clearW,0.16,dep+0.16);
    e.panel(body,shopDark,uCenter,openH+0.14,-dep/2,clearW,0.24,dep-0.06);
    e.panel(body,shopDark,uCenter,gfH/2,-dep-0.14,clearW,gfH-0.04,0.22);
    if(pierW>0.05){
      const hw=pierW*0.46;
      for(const s of [-1,1]){
        e.panel(body,info.pierMat||mingWall,uCenter+s*(bayW/2-hw/2-0.015),gfH/2,-dep/2,hw,gfH-0.04,dep-0.04);
      }
    }
    e.panel(body,info.pierMat||mingWall,uCenter,(openH+gfH)/2,-0.16,bayW,gfH-openH,0.34);
    if(info.kind!=="lobby"&&info.kind!=="mingEntry"){
      e.panel(base,shutterGrey,uCenter,openH-0.12,-0.12,clearW,0.24,0.24);
    }

    const glowMat=info.kind==="butcher"?butcherGlow:warmShop;
    if(far){
      e.panel(base,glowMat,uCenter,1.65,-dep+0.24,clearW-0.20,2.15,0.20);
      e.panel(base,fluoroTube,uCenter,openH-0.28,-0.32,clearW-0.26,0.08,0.10);
      if(info.kind!=="lobby"){
        e.panel(base,info.fasciaMat||warmShop,uCenter,gfH-0.34,0.12,bayW-0.14,0.68,0.12);
      }
      if(info.awning!==undefined&&info.awning>=0){
        const am=awningMats[info.awning%awningMats.length];
        const aOut=info.side==="N"?2.35:0.86;
        e.panel(base,am,uCenter,info.side==="N"?3.28:openH-0.08,aOut,bayW-0.16,0.14,1.58);
      }
    }else{
      const arr=info.side==="N"?northShopSpecs:(info.side==="C"?cornerShopSpecs:southShopSpecs);
      arr.push({e,uCenter,bayW,clearW,dep,openH,gfH,glowMat,...info});
    }
  }

  function addWindow(e,u,yBot,w,h,t,opts={}){
    const yc=yBot+h/2;
    if(far){
      e.panel(body,opts.glassMat||winGlass,u,yc,t,w,h,0.06);
      return;
    }
    facadeWindows.push({
      e,u,yc,t,w,h,
      kind:opts.kind||"tenement",
      seed:opts.seed||1,
      glassMat:opts.glassMat||winGlass
    });
    const lit=opts.lit??((Math.abs(Math.sin((opts.seed||1)*17.3+u*3.1+yBot*2.7))>0.62)&&opts.kind!=="rear");
    if(lit) nightWindows.push({e,uc:u,yc,t:t+0.025,w:w-0.12,h:h-0.12});
  }

  // Articulated outer rear/side alley ground floor: plinth, rolled shutters, service doors & ventilation louvers (Finding #15!)
  function buildOuterGroundAlley(e,u0,u1,gfH,seed){
    const span=u1-u0;
    // Weathered dark concrete plinth & stringcourse band
    e.panel(body,darkConcrete,(u0+u1)/2,0.24,0.04,span,0.48,0.08);
    e.panel(body,mingTrim,(u0+u1)/2,gfH-0.12,0.06,span,0.20,0.12);
    const nBays=Math.max(1,Math.round(span/4.2)),bw=span/nBays;
    for(let i=0;i<nBays;i++){
      const uc=u0+(i+0.5)*bw;
      const mode=(seed+i)%3;
      if(mode===0){
        // Recessed rolled-steel back-street shop shutter (clear > 0.03 m step between frame and shutter: zero flicker!)
        e.panel(body,darkSteel,uc,1.52,0.03,Math.min(2.6,bw*0.64),2.45,0.06);
        e.panel(body,shutterGrey,uc,1.48,0.068,Math.min(2.44,bw*0.60),2.30,0.06);
        e.panel(body,darkSteel,uc,2.78,0.09,Math.min(2.65,bw*0.66),0.22,0.14);
      }else if(mode===1){
        // Twin metal back-alley service doors + high louvered vent grille
        e.panel(body,darkSteel,uc-0.55,1.32,0.03,1.02,2.14,0.06);
        e.panel(body,shutterGrey,uc-0.55,1.32,0.068,0.92,2.04,0.06);
        e.panel(body,darkSteel,uc+0.78,2.62,0.035,1.15,0.72,0.06);
        if(!far){
          for(let k=0;k<4;k++) e.panel(body,galvSteel,uc+0.78,2.38+k*0.16,0.09,1.05,0.04,0.04);
        }
      }else{
        // Wide dark louvered plant/transformer room grille
        e.panel(body,darkSteel,uc,1.95,0.035,Math.min(2.2,bw*0.56),1.65,0.06);
        if(!far){
          for(let k=0;k<7;k++) e.panel(body,galvSteel,uc,1.25+k*0.23,0.09,Math.min(2.08,bw*0.52),0.045,0.04);
        }
      }
    }
  }

  // 1960s Hong Kong Recessed Verandah Bay Builder (Ming Sau & Yen Dack front/east!)
  function buildTenementFloor(e,u0,u1,yBot,yTop,wallMat,trimMat,opts={}){
    const span=u1-u0,nBays=opts.bays||Math.max(1,Math.round(span/3.4));
    const bw=span/nBays,flH=yTop-yBot;
    const seed0=opts.seed||1;
    const finProj=opts.finProj??0.34;
    const ledgeProj=opts.ledgeProj??0.26;
    const isDense=Boolean(opts.dense);
    const recess=opts.recess??0.0;

    e.panel(body,trimMat,(u0+u1)/2,yBot+0.08,ledgeProj/2+0.02,span-0.06,0.16,ledgeProj+0.12);
    if(finProj>0.05){
      for(let i=0;i<=nBays;i++){
        // Inset boundary fins slightly inward so adjacent differently-coloured building bays never coplanar-overlap!
        const uf=i===0?(u0+0.16):(i===nBays?(u1-0.16):(u0+i*bw));
        e.panel(body,wallMat,uf,yBot+flH/2,finProj/2,0.26,flH-0.02,finProj+0.08);
      }
    }
    for(let i=0;i<nBays;i++){
      const uc=u0+(i+0.5)*bw;
      const winW=Math.min(bw-0.46,2.85);
      const winH=flH-1.26;
      const yWin=yBot+0.94;
      const h1=Math.abs(Math.sin(seed0*13.7+i*7.3+yBot*1.9));
      const h2=Math.abs(Math.sin(seed0*29.1+i*11.7+yBot*3.1));

      e.panel(body,wallMat,uc,yBot+0.50,recess+0.06,bw-0.26,0.88,0.18);
      e.panel(body,trimMat,uc,yWin-0.03,recess+0.14,winW+0.14,0.07,0.22);
      if(opts.eyebrow&&!far){
        e.panel(body,trimMat,uc,yWin+winH+0.06,recess+0.20,winW+0.22,0.09,0.34);
      }
      addWindow(e,uc,yWin,winW,winH,recess+0.04,{kind:"tenement",seed:seed0+i*13+Math.round(yBot*3)});

      if(!far){
        // Protruding 3D galvanized metal window cages (花籠) — dense per 13.jpg & 29.jpg!
        if(isDense&&h2>0.38&&yBot>4.5){
          cageSpecs.push({e,u:uc,y:yWin+winH*0.44,t:recess+0.26,w:winW*0.78,h:winH*0.80});
        }
        // Dense staggered window AC units on galvanized brackets!
        if(isDense?h1>0.10:h1>0.38){
          const side=h1>0.55?1:-1;
          acSpecs.push({e,u:uc+side*(winW*0.30),y:yWin+0.24,t:recess+0.24});
          if(isDense&&h2>0.64){
            acSpecs.push({e,u:uc-side*(winW*0.28),y:yWin+0.24,t:recess+0.24});
          }
        }
        // Iconic dense HK metal/bamboo laundry racks & garments overhanging Chun Yeung St (13/29.jpg!)
        if(isDense&&yBot>5.0&&yBot<48.0&&((i+Math.floor(yBot*0.4))%2===0||h2>0.55)){
          laundrySpecs.push({e,u:uc+(h1-0.5)*0.26,y:yWin-0.08,t:recess+0.52,w:Math.min(1.85,winW*0.72),seed:seed0+i*19+Math.floor(yBot)});
        }
      }
    }
  }

  // Articulated Projecting Bay-Window Builder (Glory Rise with 4-bar white balcony louvres, S3, S5 towers!)
  function buildBayWindowCol(e,uCenter,bayW,y0,nFloors,flH,wallMat,trimMat,opts={}){
    const proj=opts.proj??0.48;
    const gMat=opts.glassMat||winGlass;
    const seed0=opts.seed||50;
    for(let fl=0;fl<nFloors;fl++){
      const yb=y0+fl*flH;
      const winH=flH*0.54;
      const yWin=yb+flH*0.30;
      const spandrelMat=(opts.bandMat&&opts.bandEvery&&fl%opts.bandEvery===0)?opts.bandMat:wallMat;

      e.panel(body,spandrelMat,uCenter,yb+flH*0.15,proj/2,bayW,flH*0.30,proj);
      e.panel(body,trimMat,uCenter,yWin+winH+0.10,proj/2+0.03,bayW+0.08,0.18,proj+0.08);
      for(const s of [-1,1]){
        e.panel(body,spandrelMat,uCenter+s*(bayW/2-0.11),yWin+winH/2,proj/2,0.22,winH,proj);
      }
      if(opts.darkBand){
        e.panel(body,opts.darkBand,uCenter,yb+flH*0.24,proj+0.02,bayW-0.18,0.26,0.06);
      }
      // 4-bar white horizontal balcony louver railings (Glory Rise twin towers in 01.jpg! Finding #9)
      if(opts.louvre4&&!far){
        for(let s=0;s<4;s++){
          e.panel(body,gloryTrim,uCenter,yb+0.18+s*0.21,proj+0.14,bayW-0.10,0.055,0.16);
        }
        for(const side of [-1,1]){
          e.panel(body,gloryTrim,uCenter+side*(bayW/2-0.07),yb+0.50,proj+0.14,0.06,0.72,0.16);
        }
      }
      addWindow(e,uCenter,yWin,bayW-0.44,winH,proj-0.02,{kind:"bay",glassMat:gMat,seed:seed0+fl*11});
      if(!far&&opts.sideAC&&Math.abs(Math.sin(seed0*7.1+fl*5.3))>0.38){
        acSpecs.push({e,u:uCenter+(fl%2?1:-1)*(bayW/2+0.34),y:yWin+0.22,t:0.24});
      }
    }
  }

  function buildRearFloor(e,u0,u1,yBot,yTop,trimMat,opts={}){
    const span=u1-u0,nBays=opts.bays||Math.max(1,Math.round(span/3.8));
    const bw=span/nBays,seed0=opts.seed||1;
    for(let i=0;i<nBays;i++){
      const uc=u0+(i+0.5)*bw;
      const winW=Math.min(1.55,bw*0.48),winH=1.28,yWin=yBot+0.92;
      e.panel(body,trimMat,uc,yWin-0.04,0.07,winW+0.14,0.08,0.15);
      addWindow(e,uc,yWin,winW,winH,0.04,{kind:"rear",seed:seed0+i*17+Math.round(yBot)});
    }
  }

  function buildRoof(x0,x1,z0,z1,topY,wallMat,trimMat,opts={}){
    const cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0;
    const pH=opts.parapet||1.05,pT=0.28;
    box(roof,roofDeck,cx,topY+0.02,cz,w-0.1,0.16,d-0.1);
    box(roof,wallMat,cx,topY+pH/2,z0+pT/2,w,pH,pT);
    box(roof,wallMat,cx,topY+pH/2,z1-pT/2,w,pH,pT);
    box(roof,wallMat,x0+pT/2,topY+pH/2,cz,pT,pH,d);
    box(roof,wallMat,x1-pT/2,topY+pH/2,cz,pT,pH,d);
    box(roof,trimMat,cx,topY+pH+0.04,z0+pT/2,w+0.08,0.09,pT+0.08);
    box(roof,trimMat,cx,topY+pH+0.04,z1-pT/2,w+0.08,0.09,pT+0.08);
    box(roof,trimMat,x0+pT/2,topY+pH+0.04,cz,pT+0.08,0.09,d+0.08);
    box(roof,trimMat,x1-pT/2,topY+pH+0.04,cz,pT+0.08,0.09,d+0.08);
    const pw=Math.min(w*0.36,4.8),pd=Math.min(d*0.34,5.2),ph=opts.pentH||3.1;
    const px=cx+(opts.pentDx||0),pz=cz+(opts.pentDz||0);
    box(roof,roofPent,px,topY+ph/2,pz,pw,ph,pd);
    box(roof,darkConcrete,px,topY+ph+0.06,pz,pw+0.26,0.14,pd+0.26);
    const tx=px+(opts.tankDx??(-pw*0.55)),tz=pz+(opts.tankDz||0);
    box(roof,roofPent,tx,topY+1.65,tz,1.9,1.9,1.6);
    if(!far){
      for(const dx of [-0.65,0.65])for(const dz of [-0.55,0.55]){
        box(roof,darkConcrete,tx+dx,topY+0.36,tz+dz,0.22,0.72,0.22);
      }
      box(roof,darkSteel,px+pw/2+0.02,topY+1.05,pz,0.06,1.95,0.92);
    }
  }

  // ============================================================================
  // 4. NORTH ROW (+X): MING SAU BLDG (91E-91H, 1965) & YEN DACK BLDG (93-113, 1964)
  //    TRUE 1/F CANTILEVERED COLONNADE (騎樓底: upper stories overhang sidewalk 1.65 m! Finding #6!)
  // ============================================================================
  function buildMingSauUnit(z0,z1,seed,shops,projSigns){
    const xF=8.10,xRec=6.50,xB=21.90,gfH=3.98,flH=3.00,floors=11,topY=gfH+(floors-1)*flH;
    const zMid=(z0+z1)/2,span=z1-z0;
    const lwZ0=zMid-1.08,lwZ1=zMid+1.08;
    const rearLwZ0=zMid-2.9,rearLwZ1=zMid+2.9;

    const fEdge=edge([xF,z0],[xF,z1]); // outward -X (recessed ground shop plane!)
    let uCur=-span/2;
    for(const sp of shops){
      const bw=sp.w??(span/shops.length);
      buildMarketShop(fEdge,uCur+bw/2,bw,gfH,{...sp,side:"N",pierMat:sp.pierMat||mingWall});
      uCur+=bw;
    }
    box(body,mingWall,(11.45+xB)/2,gfH/2,zMid,xB-11.45,gfH,span);

    // REAL SHADED 1/F CANTILEVERED COLONNADE SOFFIT (x = 6.32 .. 8.12 m, y = 3.92 .. 4.18 m, Finding #6!)
    box(body,darkConcrete,7.22,3.96,zMid,1.86,0.20,span+0.04);
    if(!far){
      for(let k=0;k<=3;k++) box(body,mingTrim,7.22,3.84,z0+k*(span/3),1.78,0.14,0.24);
      // Dark-red metallic fire/water horizontal pipes under colonnade ceiling (Finding #6 & #20!)
      beam(body,firePipeRed,[6.82,3.76,z0+0.15],[6.82,3.76,z1-0.15],0.058);
      beam(body,firePipeRed,[7.06,3.78,z0+0.15],[7.06,3.78,z1-0.15],0.048);
    }

    // Upper 10 storeys CANTILEVERED OUTWARD at xRec = 6.50 m (TRUE HK 騎樓!) with central lightwell
    const upH=topY-gfH,upYc=gfH+upH/2;
    box(body,mingWall,(xRec+12.26)/2,upYc,(z0+lwZ0)/2,12.26-xRec,upH,lwZ0-z0);
    box(body,mingWall,(xRec+12.26)/2,upYc,(lwZ1+z1)/2,12.26-xRec,upH,z1-lwZ1);
    box(body,mingTrim,10.05,upYc,zMid,4.40,upH,lwZ1-lwZ0); // Recessed central lightwell
    box(body,mingWall,15.16,upYc,(z0+rearLwZ0)/2,5.80,upH,rearLwZ0-z0);
    box(body,mingWall,15.16,upYc,(rearLwZ1+z1)/2,5.80,upH,z1-rearLwZ1);
    box(body,mingWall,19.98,upYc,zMid,3.84,upH,8.40);

    const fEdgeW=edge([xRec,z0],[xRec,lwZ0]);       // outward -X (cantilevered verandah face!)
    const fEdgeE=edge([xRec,lwZ1],[xRec,z1]);       // outward -X
    const rEdge=edge([xB,zMid+4.2],[xB,zMid-4.2]);  // outward +X (rear alley)
    const rGfEdge=edge([xB,z1],[xB,z0]);            // outward +X ground floor rear alley!
    buildOuterGroundAlley(rGfEdge,-span/2,span/2,gfH,seed);
    for(let fl=1;fl<floors;fl++){
      const yb=gfH+(fl-1)*flH,yt=yb+flH;
      buildTenementFloor(fEdgeW,-(lwZ0-z0)/2,(lwZ0-z0)/2,yb,yt,mingWall,mingTrim,{bays:2,seed:seed+fl*3,dense:true,eyebrow:true,finProj:0.36,ledgeProj:0.24});
      buildTenementFloor(fEdgeE,-(z1-lwZ1)/2,(z1-lwZ1)/2,yb,yt,mingWall,mingTrim,{bays:2,seed:seed+fl*3+7,dense:true,eyebrow:true,finProj:0.36,ledgeProj:0.24});
      buildRearFloor(rEdge,-4.1,4.1,yb,yt,mingTrim,{bays:3,seed:seed+fl*5});
    }
    if(!far){
      pipeSpecs.push([7.85,gfH,topY-0.5,zMid-0.55,0.06],[7.85,gfH,topY-0.5,zMid+0.55,0.05]);
      // Seated on solid masonry pier between rear ground-floor bays (u = +2.20, ZERO louver overlap in 302°!)
      pipeSpecs.push([xB+0.08,0.0,topY-0.5,zMid-2.20,0.065]);
    }
    if(z0<-35){
      const wSide=edge([18.0,z0],[xRec,z0]); // outward -Z
      buildOuterGroundAlley(edge([xB,z0],[xF,z0]),-(xB-xF)/2,(xB-xF)/2,gfH,seed+17);
      for(let fl=1;fl<floors;fl++){
        const yb=gfH+(fl-1)*flH;
        buildRearFloor(wSide,-5.4,5.4,yb,yb+flH,mingTrim,{bays:3,seed:seed+99+fl});
      }
    }
    buildRoof(xRec,12.26,z0,z1,topY,mingWall,mingTrim,{pentDx:0.8,pentDz:0,tankDx:0,tankDz:-3.2});
    buildRoof(18.06,xB,zMid-4.2,zMid+4.2,topY,mingWall,mingTrim,{pentH:2.4,tankDx:0.4});

    for(const ps of projSigns){
      if(far) box(base,ps.farMat||butcherGlow,5.20,ps.y,ps.z,2.05,ps.h||0.95,0.18);
      else signSpecs.push({e:edge([xRec-0.08,ps.z-0.5],[xRec-0.08,ps.z+0.5]),u:0,...ps});
    }
  }

  // N1: 明秀大廈 E-F座 (91E-91F, z = -39.15 .. -25.93 m, span 13.22 m) — 02.jpg (Jan 2026, Finding #5!)
  // Wide open walk-in Kai Bo supermarket (2 bays) + split Ming Sau 91E-F (left fresh stall + 興源 / right open stair doorway!)
  buildMingSauUnit(-39.15,-25.93,101,[
    {w:4.10,name:"",en:"",bg:"#1b559e",fg:"#ffffff",kind:"grocery",awning:2,fasciaMat:awningMats[2],noCounter:true,truss:true},
    {w:4.30,name:"佳宝食品超級市場",en:"KAI BO FOOD|SUPERMARKET",bg:"#1b559e",fg:"#ffffff",kind:"grocery",awning:2,fasciaMat:awningMats[2],kaibo:true,noCounter:true,truss:true},
    {w:4.82,name:"廈大|秀明",en:"春秧街91號E-F座",bg:"#b82022",fg:"#ffffff",kind:"mingEntry",awning:0,fasciaMat:awningMats[0],subTop:"興源",noCounter:true}
  ],[]);

  // N2: 明秀大廈 G-H座 (91G-91H, z = -25.93 .. -12.76 m) — 23.jpg & 36.jpg (Findings #2, #14, #22!)
  buildMingSauUnit(-25.93,-12.76,201,[
    {name:"",en:"",bg:"#465c4c",fg:"#ffffff",kind:"butcher",awning:1,fasciaMat:mingTrim},
    {name:"司公限有廠麵粉喜雙",en:"",bg:"#9e181e",fg:"#f4cb58",kind:"noodle",awning:0,fasciaMat:awningMats[0],pierMat:blackGranite,noCounter:true,sheungHei:true},
    {name:"",en:"",bg:"#6a3838",fg:"#ffffff",kind:"drygoods",awning:3,fasciaMat:mingTrim}
  ],[
    {z:-18.2,y:5.85,title:"雙喜粉麵廠",sub:"",bg:"#9c161c",fg:"#f7d256",w:2.25,h:0.92,tiles5:true,farMat:awningMats[0]},
    {z:-22.2,y:5.15,title:"富麗華髮型",sub:"",bg:"#d8a822",fg:"#8e1616",w:2.05,h:0.86,barber:true,farMat:awningMats[4]},
    {z:-25.0,y:4.75,title:"真光",sub:"髮型",bg:"#ece8df",fg:"#8e1c1a",w:1.88,h:0.86,vertSub:true,farMat:towerWhite}
  ]);

  // N3: 仁德大廈 YEN DACK BUILDING (93-113 Chun Yeung St, 1964) — UNIFIED 17-STOREY WIDE FLAT-ROOFED SLAB!
  // Calibrated directly to 03.jpg, 06.jpg, 07.jpg, 13.jpg, 29.jpg (Findings #1, #3, #6, #8, #13, #14, #15!)
  {
    const xF=8.22,xRec=6.55,xB=23.90,z0=-12.75,z1=36.15,span=z1-z0;
    const gfH=4.05,flH=2.94,floors=17,topY=gfH+(floors-1)*flH; // ~51.1 m unified wide flat-roofed 17F block (07.jpg!)

    // Ground shops: 本港海鮮 spans 2 bright bays (03.jpg!); deleted 2012 滙泰豐 (Finding #13!)
    const ydShops=[
      {name:"",en:"",bg:"#5a4842",fg:"#ffffff",kind:"produce",awning:0,fasciaMat:mingTrim},
      {name:"本港海鮮",en:"",bg:"#f0cf18",fg:"#16181a",kind:"seafood",awning:2,fasciaMat:awningMats[4],seafoodSpan:1,noCounter:true},
      {name:"本港海鮮",en:"信用",bg:"#f0cf18",fg:"#16181a",kind:"seafood",awning:2,fasciaMat:awningMats[4],seafoodSpan:2,noCounter:true},
      {name:"",en:"",bg:"#6e3534",fg:"#ffffff",kind:"butcher",awning:0,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#7b5838",fg:"#ffffff",kind:"fruit",awning:1,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#633838",fg:"#ffffff",kind:"drygoods",awning:3,fasciaMat:mingTrim},
      {name:"名豐大藥房",en:"MING FUNG DISPENSARY",bg:"#eceae2",fg:"#157038",kind:"dispensary",awning:0,fasciaMat:towerWhite,mingFung:true},
      {name:"",en:"",bg:"#355064",fg:"#ffffff",kind:"seafood",awning:2,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#6e3534",fg:"#ffffff",kind:"butcher",awning:1,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#564c46",fg:"#ffffff",kind:"drygoods",awning:3,fasciaMat:mingTrim}
    ];
    const fEdge=edge([xF,z0],[xF,z1]); // outward -X (ground shops stay at xF=8.22 -> Ray 3 = 7.99 m!)
    const bw=span/ydShops.length;
    for(let i=0;i<ydShops.length;i++){
      const pm=[yenMint,yenBeige,yenRose][i%3];
      buildMarketShop(fEdge,-span/2+(i+0.5)*bw,bw,gfH,{...ydShops[i],side:"N",pierMat:pm,dep:3.35,openH:3.24});
    }
    // Ground-floor core stops at z=34.55 to leave REAL 1.60 m deep east-facing 7A lobby & 富輝燒臘 recess (06.jpg!)
    box(body,yenBeige,(11.65+xB)/2,gfH/2,(z0+34.55)/2,xB-11.65,gfH,34.55-z0);
    // East Tong Shui Rd ground-floor piers framing 富輝燒臘 (x=12.6..16.1) & 仁德大廈 7A recessed lobby (x=16.4..18.7) (06.jpg!)
    box(body,yenBeige,12.12,gfH/2,35.35,1.02,gfH,1.60);
    box(body,yenBeige,16.25,gfH/2,35.35,0.34,gfH,1.60);
    box(body,yenBeige,21.30,gfH/2,35.35,5.20,gfH,1.60);
    box(body,mat(0x787c76,.88,.02),17.55,gfH/2,34.62,2.45,gfH,0.22); // Brighter recessed lobby back wall (06.jpg!)
    box(body,mingTrim,17.55,0.14,35.38,2.40,0.14,1.55); // Lobby floor
    box(body,darkConcrete,17.55,3.88,35.38,2.45,0.20,1.55); // Lobby ceiling
    box(body,fluoroTube,17.55,3.74,35.10,1.45,0.06,0.12); // Lit fluorescent lobby ceiling light (visible through stainless grille, 06.jpg!)
    // Ascending interior lobby steps inside 7A entrance (visible through open transom & grille!)
    if(!far){
      for(let st=0;st<5;st++) box(body,mingTrim,17.55,0.26+st*0.18,34.82+st*0.09,2.10,0.16,0.24);
    }
    // 富輝燒臘 recessed showcase shell immediately left of 7A gate (x=12.65..16.08, 06.jpg!)
    box(body,shopDark,14.36,gfH/2,34.80,3.45,gfH,0.30);
    box(body,shutterGrey,21.40,1.56,36.18,4.10,2.75,0.10);

    // REAL SHADED 1/F CANTILEVERED COLONNADE SOFFIT along entire 仁德大廈 (x = 6.38 .. 8.24 m, Finding #6!)
    box(body,darkConcrete,7.31,3.96,(z0+z1)/2,1.92,0.22,span+0.08);
    if(!far){
      for(let k=0;k<=10;k++) box(body,mingTrim,7.31,3.82,z0+k*bw,1.84,0.16,0.28);
      // Twin glossy dark-crimson horizontal fire/water metallic pipes under colonnade soffit (13/29.jpg, Finding #6 & #20!)
      beam(body,firePipeRed,[6.84,3.74,z0+0.25],[6.84,3.74,z1-0.25],0.068);
      beam(body,firePipeRed,[7.12,3.76,z0+0.25],[7.12,3.76,z1-0.25],0.056);
    }

    // UNIFIED 17-STOREY FRONT CANTILEVERED BLOCK (x = 6.55 .. 16.40) + REAR WINGS TO xB = 23.90 (ZERO 5F setback tower, ZERO coplanar overlap!)
    const segs=[
      [z0,-2.8,yenBeige],
      [-2.8,7.4,yenMint],
      [7.4,17.2,yenRose],
      [17.2,26.8,yenBeige],
      [26.8,z1-0.06,yenMint]
    ];
    for(let si=0;si<segs.length;si++){
      const [sz0,sz1,wm]=segs[si];
      box(body,wm,(xRec+16.40)/2,(gfH+topY)/2,(sz0+sz1)/2,16.40-xRec,topY-gfH,sz1-sz0-0.04);
      const se=edge([xRec,sz0],[xRec,sz1]); // outward -X (cantilevered verandah face!)
      const sw=sz1-sz0,nb=Math.max(3,Math.round(sw/3.30));
      for(let fl=1;fl<floors;fl++){
        const yb=gfH+(fl-1)*flH;
        const floorMat=(si===4&&fl%5===2)?yenRose:((si===2&&fl%4===1)?yenBeige:wm);
        buildTenementFloor(se,-sw/2,sw/2,yb,yb+flH,floorMat,mingTrim,{bays:nb,seed:300+si*41+fl*7,dense:true,finProj:0.38,ledgeProj:0.26});
      }
      if(!far&&si>0) pipeSpecs.push([xRec-0.22,gfH+0.4,topY-0.4,sz0,0.065]);
    }

    // Articulated ground-floor rear alley directly on the TRUE outer rear wall x = xB (23.90) spanning z0..z1 (fixes 347° blank wall & 32° louver clearance!)
    buildOuterGroundAlley(edge([xB,z1],[xB,z0]),-span/2,span/2,gfH,415);
    // Rear wings carrying full unified 17F roof height with 2 real rear lightwells (start cleanly at x=16.44, stop before east cladding z=36.06!)
    for(const [wz0,wz1,wx1,wm] of [
      [-12.75,3.42,23.20,yenBeige],
      [8.43,16.65,21.40,yenMint],
      [21.52,36.04,xB,yenSalmon]
    ]){
      box(body,wm,(16.44+wx1)/2,(gfH+topY)/2,(wz0+wz1)/2,wx1-16.44,topY-gfH,wz1-wz0);
      const rEdge=edge([wx1,wz1],[wx1,wz0]); // outward +X
      const rw=wz1-wz0;
      for(let fl=1;fl<floors;fl++){
        const yb=gfH+(fl-1)*flH;
        buildRearFloor(rEdge,-rw/2+0.3,rw/2-0.3,yb,yb+flH,mingTrim,{bays:Math.max(2,Math.round(rw/3.8)),seed:450+fl+Math.round(wz0)});
      }
      // Wing 3 (flush with xB) pipe seated on exact bay pier z = 28.00 (k=10 of 12 bays, ZERO vent overlap in 32°!); inset wings start cleanly on podium slab y = gfH!
      if(!far){
        if(wx1>=xB-0.05) pipeSpecs.push([wx1+0.08,0.0,topY-0.5,28.00,0.068]);
        else pipeSpecs.push([wx1+0.08,gfH,topY-0.5,(wz0+wz1)/2,0.065]);
      }
    }

    // EAST TONG SHUI ROAD FACADE of 仁德大廈 (z = +36.15 m, unified 17F flat-topped silhouette calibrated to 07.jpg!)
    // Non-overlapping exterior east facade skin: salmon-peach main block (x=6.55..17.56, z=36.08..36.22) + projecting mint/pink NE wing (x=17.60..23.90, z=36.08..36.44)!
    box(body,yenSalmon,(xRec+17.56)/2,(gfH+topY)/2,36.15,17.56-xRec,topY-gfH,0.14);
    box(body,yenMint,(17.60+xB)/2,(gfH+topY)/2,36.26,xB-17.60,topY-gfH,0.36);
    const eastMainEdge=edge([xRec,z1+0.07],[17.56,z1+0.07]); // outward +Z
    const eastWingEdge=edge([17.60,z1+0.29],[xB,z1+0.29]);   // projecting broad NE wing outward +Z (07.jpg!)
    for(let fl=1;fl<floors;fl++){
      const yb=gfH+(fl-1)*flH;
      buildTenementFloor(eastMainEdge,-5.48,5.48,yb,yb+flH,yenSalmon,mingTrim,{bays:4,seed:510+fl*3,dense:true,finProj:0.28,ledgeProj:0.20});
      // Broad pale mint-green & dusty-pink horizontal tile zones on right NE wing matching 07.jpg!
      const wingMat=(fl<=3||(fl>=7&&fl<=9)||fl>=14)?yenMint:((fl===4||fl===5||fl===10||fl===11)?yenRose:yenBeige);
      buildTenementFloor(eastWingEdge,-3.12,3.12,yb,yb+flH,wingMat,mingTrim,{bays:2,seed:550+fl*5,dense:false,finProj:0.26,ledgeProj:0.18});
    }
    // Dense vertical dark cast-iron plumbing/soil pipe clusters climbing the salmon-peach east facade (07.jpg!)
    if(!far){
      for(const px of [10.4,13.6,13.9,16.8,17.2]){
        pipeSpecs.push([px,gfH+0.4,topY-0.3,z1+0.18,0.068]);
      }
    }

    // Unified flat roof at topY (~51.1 m) with modest stair penthouse & elevated water tanks (07.jpg, Finding #8!)
    buildRoof(xRec,22.8,z0,z1,topY,yenSalmon,mingTrim,{parapet:1.05,pentH:3.1,pentDx:1.8,pentDz:5.0,tankDz:-9.0});
    box(roof,roofPent,14.5,topY+1.65,-5.5,3.8,3.1,4.2);

    // Verified hanging colonnade signs mounted cleanly UNDER 1/F soffit & ABOVE lower Yen Dack awnings (13.jpg! ZERO awning clip!)
    const ydProj=[
      {z:27.5,y:3.50,title:"鈔坑同鄉會",sub:"仁德大廈1樓F-G室",bg:"#194ba0",fg:"#e83024",subFg:"#ffe858",w:1.82,h:0.80,colonnade:true,chauHang:true,farMat:awningMats[2]},
      {z:18.2,y:3.48,title:"名豐大藥房",sub:"MING FUNG DISPENSARY",bg:"#f2f0e8",fg:"#147038",subFg:"#147038",w:1.72,h:0.74,colonnade:true,mingFung:true,farMat:towerWhite}
    ];
    for(const ps of ydProj){
      if(far) box(base,ps.farMat,5.40,ps.y,ps.z,1.80,ps.h,0.16);
      else signSpecs.push({e:edge([xRec-0.06,ps.z-0.5],[xRec-0.06,ps.z+0.5]),u:0,...ps});
    }
  }

  // ============================================================================
  // 5. SOUTH ROW (-X): DUSTY-PINK TONG LAU, M1 HOTEL (TAUPE 8-DAISY WALL!), TUNG FOOK,
  //    GLORY RISE (6-BAY G/F + INDO MARKET + LOBBY + 4-BAR LOUVRES), S5 LOW PARAPET & TOWER
  // ============================================================================
  // S1: SW Dusty-Pink 7-Storey 1960s Tong Lau + 24F Slate-Accented Backing Tower (13.jpg, 14.jpg, 07.jpg)
  {
    const z0=-40.2,z1=-25.9,span=z1-z0,gfH=3.90,flH=3.12,floors=7,topY=gfH+(floors-1)*flH;
    const fEdge=edge([-6.70,z1],[-6.70,z0]); // outward +X facing Chun Yeung Street
    const s1Shops=[
      {name:"",en:"",bg:"#6b4e4c",fg:"#ffffff",kind:"drygoods",awning:0,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#4c5e52",fg:"#ffffff",kind:"produce",awning:1,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#7b4244",fg:"#ffffff",kind:"drygoods",awning:4,fasciaMat:mingTrim}
    ];
    const bw=span/s1Shops.length;
    for(let i=0;i<s1Shops.length;i++){
      buildMarketShop(fEdge,-span/2+(i+0.5)*bw,bw,gfH,{...s1Shops[i],side:"S",pierMat:pinkTong,dep:3.0,openH:3.10});
    }
    // SOLID west gable closure spanning full x = -11.40..-6.70 at z0 = -40.2 (eliminates cut-off dark gap in 257°! Finding #15)
    box(body,pinkTong,-9.05,gfH/2,z0+0.25,4.72,gfH,0.52);
    box(body,pinkTong,-10.65,gfH/2,(z0+z1)/2,1.65,gfH,span);
    box(body,pinkTong,-9.15,(gfH+topY)/2,(z0+z1)/2,4.50,topY-gfH,span);
    const fRecEdge=edge([-6.90,z1],[-6.90,z0]);
    const wGableEdge=edge([-6.90,z0],[-11.40,z0]); // outward -Z west gable!
    buildOuterGroundAlley(wGableEdge,-2.1,2.1,gfH,601);
    for(let fl=1;fl<floors;fl++){
      const yb=gfH+(fl-1)*flH;
      buildTenementFloor(fRecEdge,-span/2,span/2,yb,yb+flH,pinkTong,mingTrim,{bays:4,seed:610+fl*3,dense:true,eyebrow:true,finProj:0.22,ledgeProj:0.24});
      buildRearFloor(wGableEdge,-2.0,2.0,yb,yb+flH,mingTrim,{bays:1,seed:618+fl});
    }
    box(body,pinkTong,-9.05,(gfH+topY)/2,z1-0.1,4.6,topY-gfH,0.22);
    buildRoof(-11.40,-6.90,z0,z1,topY,pinkTong,mingTrim,{parapet:0.95,pentH:2.2});

    // Backing 24F tower with muted slate-blue vertical accent strip (07.jpg & 13.jpg!)
    const twH=70.5;
    box(body,towerWhite,-17.30,twH/2,(z0+z1)/2,11.80,twH,span);
    box(body,s1Slate,-12.30,(topY+twH)/2,z1-1.35,2.20,twH-topY,2.50);
    const tEdge=edge([-11.40,z1],[-11.40,z0]); // outward +X
    const bEdge=edge([-23.20,z0],[-23.20,z1]); // outward -X
    const wEdge=edge([-11.40,z0],[-23.20,z0]); // outward -Z
    buildOuterGroundAlley(bEdge,-span/2,span/2,gfH,625);
    buildOuterGroundAlley(wEdge,-5.6,5.6,gfH,629);
    buildBayWindowCol(tEdge,-2.8,2.6,topY+0.6,15,2.98,towerWhite,gloryTrim,{proj:0.36,seed:640});
    buildBayWindowCol(tEdge, 2.8,2.6,topY+0.6,15,2.98,towerWhite,gloryTrim,{proj:0.36,seed:655});
    for(let fl=2;fl<23;fl++){
      const yb=fl*2.96;
      buildRearFloor(bEdge,-span/2+0.5,span/2-0.5,yb,yb+2.9,gloryTrim,{bays:4,seed:660+fl});
      buildRearFloor(wEdge,-5.2,5.2,yb,yb+2.9,gloryTrim,{bays:3,seed:680+fl});
    }
    if(!far) pipeSpecs.push([-23.28,0.0,twH-0.6,-30.65,0.065]);
    buildRoof(-23.20,-11.40,z0,z1,twH,towerWhite,gloryTrim,{pentH:3.4});
  }

  // S2: M1 HOTEL NORTH POINT (112 Chun Yeung St, 25F, H=72.5 m) — 07.jpg, 13.jpg, 22.jpg (Finding #11 & #14!)
  {
    const xF=-6.70,xB=-21.48,z0=-25.73,z1=-16.08,span=z1-z0,gfH=4.20,twH=72.5;
    const fEdge=edge([xF,z1],[xF,z0]); // outward +X
    buildMarketShop(fEdge,-span*0.24,span*0.48,gfH,{name:"",en:"",bg:"#282a2e",fg:"#f2e6c8",kind:"hotel",awning:-1,side:"S",pierMat:m1Grey,dep:2.8,openH:3.3,noCounter:true});
    buildMarketShop(fEdge, span*0.24,span*0.48,gfH,{name:"",en:"",bg:"#42464c",fg:"#e6e2d8",kind:"drygoods",awning:2,side:"S",pierMat:m1Grey,dep:2.8,openH:3.3});
    box(body,darkSteel,xF+0.55,3.55,z1-span*0.24,1.20,0.18,span*0.46);
    box(body,m1Grey,(xB-9.7)/2,gfH/2,(z0+z1)/2,Math.abs(xB)-9.7,gfH,span);
    box(body,m1Grey,(xF+xB)/2,(gfH+twH)/2,(z0+z1)/2,Math.abs(xB-xF),twH-gfH,span);

    // FULL-HEIGHT weathered warm taupe-brown east flank wall (mural rendered in close/facades.js with TRUE circular daisies!)
    box(body,m1Ochre,-10.0,(gfH+twH)/2,z1+0.04,5.20,twH-gfH,0.14);
    box(body,winGlass,-7.05,(gfH+twH)/2,z1+0.05,0.68,twH-gfH-1.2,0.10);
    // Narrow off-white cream structural divider bands matching 13.jpg & 22.jpg (Finding #11!)
    for(let bi=0;bi<8;bi++){
      const wy=6.2+bi*8.15;
      box(body,gloryTrim,-10.0,wy,z1+0.10,5.26,0.22,0.06);
    }
    box(roof,m1MintCap,-9.6,twH+0.85,z1-0.25,5.9,1.7,1.2);

    const bEdge=edge([xB,z0],[xB,z1]); // outward -X
    buildOuterGroundAlley(bEdge,-span/2,span/2,gfH,705);
    for(let fl=1;fl<24;fl++){
      const yb=gfH+(fl-1)*2.84;
      if(yb+2.6<twH){
        fEdge.panel(body,gloryTrim,0,yb+0.06,0.12,span+0.04,0.12,0.24);
        for(const du of [-2.9,0,2.9]){
          addWindow(fEdge,du,yb+0.78,2.25,1.62,0.04,{kind:"hotel",seed:701+fl*7+du});
        }
        buildRearFloor(bEdge,-span/2+0.4,span/2-0.4,yb,yb+2.84,gloryTrim,{bays:3,seed:721+fl});
      }
    }
    buildRoof(xB,xF,z0,z1,twH,m1Ochre,gloryTrim,{pentH:3.4});
    // Iconic projecting black "M1 Hotel north point hong kong" sign with cursive M1 logo on left (13.jpg, Finding #14!)
    if(far) box(base,darkSteel,xF+1.10,9.8,z1-0.25,2.05,1.05,0.18);
    else signSpecs.push({
      e:edge([xF,z1+0.25],[xF,z1-0.75]),u:0,y:9.8,z:z1-0.25,
      title:"M1 Hotel",sub:"north point|hong kong",bg:"#1d2024",fg:"#f4f0e4",subFg:"#cbc4b6",w:2.25,h:1.05,m1Logo:true
    });
  }

  // S3: 同福南貨 LOW PODIUM (114-124) & 24F ARTICULATED BAY-WINDOW BACKING TOWER (01.jpg right, 35.jpg!)
  // Deleted unverified 永明公司 (Finding #13); authentic RIGHT-TO-LEFT 號貨南福同 & 行藥生仁 (Finding #14!)
  {
    const xF=-6.70,xSet=-12.25,xB=-23.20,z0=-15.2,z1=1.6,span=z1-z0,gfH=4.65;
    const fEdge=edge([xF,z1],[xF,z0]); // outward +X
    const s3Shops=[
      {name:"",en:"",bg:"#5a3634",fg:"#ffffff",kind:"drygoods",awning:3,fasciaMat:mingTrim},
      {name:"號貨南福同",en:"",bg:"#ece7dc",fg:"#8a181b",kind:"drygoods",awning:0,fasciaMat:towerWhite,parapetSign:true},
      {name:"行藥生仁",en:"",bg:"#e8ded8",fg:"#a41c20",kind:"dispensary",awning:1,fasciaMat:towerWhite}
    ];
    const bw=span/s3Shops.length;
    for(let i=0;i<s3Shops.length;i++){
      buildMarketShop(fEdge,-span/2+(i+0.5)*bw,bw,gfH,{...s3Shops[i],side:"S",pierMat:mingWall,dep:3.1,openH:3.2});
    }
    box(body,mingWall,(xSet-9.9)/2,gfH/2,(z0+z1)/2,Math.abs(xSet)-9.9,gfH,span);
    box(roof,roofDeck,(xF+xSet)/2,gfH+0.02,(z0+z1)/2,Math.abs(xSet-xF),0.14,span);
    box(roof,mingTrim,xF-0.16,gfH+0.36,(z0+z1)/2,0.30,0.64,span);

    // Keep center slot u=0 (z=-6.8..-7.2) flush at x=-12.25 so spatial Ray #5 stays dead-on 12.25 m!
    const twH=70.5;
    box(body,towerWhite,(xSet+xB)/2,twH/2,(z0+z1)/2,Math.abs(xB-xSet),twH,span-0.6);
    const tEdge=edge([xSet,z1-0.3],[xSet,z0+0.3]); // outward +X
    const bEdge=edge([xB,z0+0.3],[xB,z1-0.3]);     // outward -X
    buildOuterGroundAlley(bEdge,-(span-0.8)/2,(span-0.8)/2,gfH,755);
    for(const uCol of [-5.4,-2.4,2.4,5.4]){
      buildBayWindowCol(tEdge,uCol,2.25,gfH+1.2,21,2.98,towerWhite,gloryTrim,{proj:0.42,darkBand:s3Spandrel,sideAC:true,seed:760+uCol*9});
    }
    for(let fl=2;fl<23;fl++){
      const yb=gfH+0.8+(fl-2)*2.94;
      if(yb+2.6<twH) buildRearFloor(bEdge,-(span-1.0)/2,(span-1.0)/2,yb,yb+2.9,gloryTrim,{bays:4,seed:780+fl*3});
    }
    if(!far) pipeSpecs.push([-23.28,0.0,twH-0.6,-6.8,0.065]);
    buildRoof(xB,xSet,z0+0.3,z1-0.3,twH,towerWhite,gloryTrim,{pentH:3.4});
  }

  // S4: 港逸軒 GLORY RISE (128 Chun Yeung St, 26F, H=75.5 m) — calibrated directly to 01.jpg (Findings #4, #9, #21!)
  {
    const xF=-6.72,xMid=-12.00,xB=-21.90,z0=2.28,z1=20.72,span=z1-z0,gfH=4.05,podH=8.60,twH=75.5;
    const fEdge=edge([xF,z1],[xF,z0]); // outward +X facing street (u<0 is East z1, u>0 is West z0 -> matches 01.jpg left-to-right!)
    // ALL 6 verified ground openings from 01.jpg (Jan 2026!): 阿環 -> Indo Market -> 福興 -> Recessed Lobby -> 城寨墨魚丸大王 -> 百利家品
    const s4Shops=[
      {w:3.28,name:"阿環特色小食",en:"閩南風味",bg:"#c42220",fg:"#ffe84a",kind:"noodle",awning:1,fasciaMat:awningMats[0],ahWaan:true},
      {w:3.16,name:"Indo Market",en:"",bg:"#f0dc3a",fg:"#202226",kind:"drygoods",awning:-1,fasciaMat:awningMats[4],indo:true},
      {w:3.20,name:"福興",en:"",bg:"#881b20",fg:"#f4ce56",kind:"drygoods",awning:3,fasciaMat:awningMats[3]},
      {w:2.04,name:"",en:"",bg:"#362b24",fg:"#ffffff",kind:"lobby",awning:-1,fasciaMat:gloryPeach,dep:2.85,pierW:0.24,noCounter:true},
      {w:3.12,name:"城寨墨魚丸大王",en:"香港製造 自設工場",bg:"#d6a224",fg:"#1e1a16",kind:"noodle",awning:-1,fasciaMat:awningMats[4]},
      {w:3.64,name:"百利家品百貨直銷市場",en:"Pak Lee Houseware",bg:"#c42220",fg:"#fff268",kind:"houseware",awning:0,fasciaMat:awningMats[0]}
    ];
    let uCur=-span/2;
    for(const sp of s4Shops){
      buildMarketShop(fEdge,uCur+sp.w/2,sp.w,gfH,{...sp,side:"S",pierMat:gloryPeach,dep:sp.dep||3.0,openH:3.18});
      uCur+=sp.w;
    }
    box(body,gloryPeach,(xB-9.8)/2,gfH/2,(z0+z1)/2,Math.abs(xB)-9.8,gfH,span);
    // 1/F podium recessed behind church glazing (x = -7.35 .. xB) to provide REAL lit room depth behind 福恩堂 glass (Finding #21!)
    box(body,gloryPeach,(-7.40+xB)/2,(gfH+podH)/2,(z0+z1)/2,Math.abs(xB)-7.40,podH-gfH,span);
    box(body,gloryPeach,xF-0.36,4.55,(z0+z1)/2,0.72,1.02,span);   // 1/F lower terracotta sill wall
    box(body,gloryPeach,xF-0.36,8.12,(z0+z1)/2,0.72,1.05,span);   // 1/F upper terracotta spandrel wall
    box(body,gloryPeach,xF+0.12,4.36,(z0+z1)/2,0.28,0.68,span+0.10);
    if(far) box(body,shopGlass,xF+0.04,6.35,(z0+z1)/2,0.08,2.65,span-1.2);

    const pilZs=[z0+0.65,z0+6.55,z0+12.35,z1-0.65];
    for(const pz of pilZs){
      box(body,gloryTrim,xF+0.16,6.45,pz,0.34,4.25,0.62);
      box(body,gloryTrim,xF+0.26,6.45,pz,0.16,3.95,0.34);
      box(body,gloryTrim,xF+0.18,9.95,pz,0.42,2.65,0.42);
    }
    // 2/F open white pergola beam + terracotta terrace parapet
    box(body,gloryTrim,xF+0.34,11.35,(z0+z1)/2,0.78,0.46,span+0.24);
    box(body,gloryPeach,xF-0.08,9.08,(z0+z1)/2,0.92,0.96,span-0.3);
    box(body,planterSoil,xF-0.96,9.46,(z0+z1)/2,0.82,0.10,span-1.4);
    if(!far){
      for(let k=0;k<5;k++) acSpecs.push({e:fEdge,u:3.4+k*1.12,y:5.18,t:0.28});
    }
    if(far){
      for(const tz of [z0+3.5,z0+9.4,z0+15.4]) box(body,mapShrub,xF-0.85,10.15,tz,1.0,1.25,2.4);
    }

    // 26F SCULPTURAL TERRACOTTA TOWER: twin central projecting wings + DEEP DARK central pipewell + outer bay wings (Finding #9!)
    box(body,gloryPeach,-9.55,(podH+twH)/2,8.55,4.90,twH-podH,2.95);
    box(body,gloryPeach,-9.55,(podH+twH)/2,14.12,4.90,twH-podH,2.75);
    box(body,gloryPeach,-17.30,(podH+twH)/2,(z0+z1)/2,9.20,twH-podH,span);
    // Deep shadowed central vertical utility pipewell wall recessed at x = -12.70 (01.jpg! Finding #9)
    box(body,gloryPipeWell,-12.70,(podH+twH)/2,11.35,0.28,twH-podH,2.72);
    // Transfer cornice at 5/F NEATLY FLUSH to twin wings (x = -9.45, w = 4.90, d = 8.40 -> ZERO stray beam poking out in 22-r1.jpg!)
    box(body,gloryTrim,-9.45,20.85,11.35,4.95,0.42,8.45);

    if(!far){
      for(const pz of [10.45,11.02,11.60,12.18]) pipeSpecs.push([-12.38,10.2,twH-1.0,pz,0.072]);
      for(let fl=0;fl<18;fl+=2){
        acSpecs.push({e:edge([-12.52,12.7],[-12.52,10.1]),u:(fl%4===0?-0.55:0.55),y:12.0+fl*2.96,t:0.24});
      }
    }

    // Twin central projecting wings with CRISP 4-BAR WHITE HORIZONTAL BALCONY LOUVRES (01.jpg, Finding #9!)
    const fWing1=edge([-7.08,10.0],[-7.08,7.10]);
    const fWing2=edge([-7.08,15.48],[-7.08,12.75]);
    const fBackL=edge([xMid,7.0],[xMid,z0+0.3]);
    const fBackR=edge([xMid,z1-0.3],[xMid,15.6]);
    const bEdge=edge([xB,z0+0.3],[xB,z1-0.3]);
    buildOuterGroundAlley(bEdge,-span/2+0.4,span/2-0.4,gfH,805);
    buildBayWindowCol(fWing1,0,2.55,10.8,21,2.96,gloryPeach,gloryTrim,{proj:0.44,glassMat:gloryGlass,louvre4:true,seed:801});
    buildBayWindowCol(fWing2,0,2.45,10.8,21,2.96,gloryPeach,gloryTrim,{proj:0.44,glassMat:gloryGlass,louvre4:true,seed:841});
    // Outer projecting corner teal-green bay windows (proj: 0.62 m per 01.jpg!)
    buildBayWindowCol(fBackL,-1.05,2.20,10.8,21,2.96,gloryPeach,gloryTrim,{proj:0.62,glassMat:gloryGlass,seed:881});
    buildBayWindowCol(fBackR, 1.05,2.20,10.8,21,2.96,gloryPeach,gloryTrim,{proj:0.62,glassMat:gloryGlass,seed:921});
    for(let fl=0;fl<21;fl++){
      const yb=10.8+fl*2.96;
      if(yb+2.6>twH)break;
      fBackL.panel(body,gloryTrim,1.15,yb+0.55,0.28,1.95,0.95,0.42);
      fBackR.panel(body,gloryTrim,-1.15,yb+0.55,0.28,1.95,0.95,0.42);
      buildRearFloor(bEdge,-span/2+0.5,span/2-0.5,yb,yb+2.9,gloryTrim,{bays:4,seed:935+fl});
    }
    if(!far) pipeSpecs.push([-21.98,0.0,twH-0.6,11.5,0.068]);
    buildRoof(xB,xMid,z0,z1,twH,gloryPeach,gloryTrim,{pentH:3.8});
    buildRoof(xMid,-7.10,7.1,15.5,twH-1.2,gloryPeach,gloryTrim,{parapet:0.9,pentH:2.6});
    box(roof,gloryPeach,-15.2,twH+2.6,6.8,4.2,5.2,4.4);
    box(roof,gloryPeach,-15.2,twH+2.1,15.8,4.0,4.2,4.2);
  }

  // S5: EAST CORNER LOW WEATHERED PARAPET PODIUM (130-138 & Tong Shui Rd Curve) + 25F PINK-BANDED TOWER
  // Rebuilt directly from 22.jpg (ZERO tall white-tile floor or giant black-frame windows above KS ASIA! Finding #7!)
  {
    const xF=-6.75,xSet=-12.20,xB=-22.80,z0=21.44,z1=34.50,span=z1-z0,gfH=4.05,podH=6.15,twH=73.0;
    const cysZ1=31.40,cysSpan=cysZ1-z0;
    const fEdge=edge([xF,cysZ1],[xF,z0]); // outward +X facing Chun Yeung St
    const cysCornerShops=[
      {name:"KS ASIA",en:"",bg:"#c22220",fg:"#ffe04c",kind:"drygoods",awning:4,fasciaMat:awningMats[0]},
      {name:"金滙收金",en:"",bg:"#e0b422",fg:"#a81818",kind:"houseware",awning:0,fasciaMat:awningMats[4]}
    ];
    const bw=cysSpan/cysCornerShops.length;
    for(let i=0;i<cysCornerShops.length;i++){
      buildMarketShop(fEdge,-cysSpan/2+(i+0.5)*bw,bw,gfH,{...cysCornerShops[i],side:"S",pierMat:cornerGrey,dep:2.9,openH:3.18});
    }
    // Solid architectural corner masonry pier anchoring 90-deg Tong Shui Rd turn
    box(body,cornerGrey,-8.32,gfH/2,32.95,3.15,gfH,3.10);
    box(body,shutterGrey,-8.32,1.62,34.52,2.20,2.75,0.08);
    box(body,shutterGrey,-6.73,1.62,32.95,0.08,2.75,2.20);

    // Tong Shui Rd facing tram-curve shops (15.jpg & 16.jpg: 行興德 hung VERTICALLY under awning in details.js, NOT on wall!)
    const tsX1=-9.90,tsSpan=Math.abs(tsX1-xB);
    const tsEdge=edge([xB,z1],[tsX1,z1]); // outward +Z
    const tsShops=[
      {name:"",en:"",bg:"#4e555c",fg:"#ffffff",kind:"drygoods",awning:1,fasciaMat:mingTrim,truss:true},
      {name:"",en:"",bg:"#682628",fg:"#ffe05c",kind:"pawn",awning:0,fasciaMat:mingTrim,truss:true},
      {name:"",en:"",bg:"#5a4e46",fg:"#ffffff",kind:"drygoods",awning:1,fasciaMat:mingTrim,takHing:true,truss:true}
    ];
    const tsbw=tsSpan/tsShops.length;
    for(let i=0;i<tsShops.length;i++){
      buildMarketShop(tsEdge,-tsSpan/2+(i+0.5)*tsbw,tsbw,gfH,{...tsShops[i],side:"C",pierMat:cornerGrey,dep:2.8,openH:3.18});
    }
    box(body,cornerGrey,-16.35,gfH/2,26.5,12.9,gfH,10.2);

    // LOW WEATHERED CONCRETE PARAPET ABOVE KS ASIA / 金滙收金 (y = 4.05..6.15 m, exact 22.jpg proportions! Finding #7!)
    // East corner half: weathered pale-grey concrete (z=27.6..34.5); West half: dusty old-pink concrete with low stepped peak (z=21.44..27.6)!
    box(body,cornerGrey,(xF+xB)/2,(gfH+podH)/2,31.05,Math.abs(xB-xF),podH-gfH,6.90);
    box(body,cornerPink,(xF+xB)/2,(gfH+podH)/2,24.52,Math.abs(xB-xF),podH-gfH,6.16);
    // Concrete overhanging canopy drip lip right above ground shop signs (22.jpg!)
    box(body,mingTrim,xF+0.12,4.16,(z0+z1)/2,0.42,0.22,span+0.12);
    box(body,mingTrim,(xF+xB)/2,4.16,z1+0.12,Math.abs(xB-xF)+0.12,0.22,0.42);
    // Low stepped old-pink gable accent peak at mid-podium (22.jpg!)
    box(body,cornerPink,xF-0.16,podH+0.34,26.6,0.34,0.70,2.50);
    box(body,cornerGrey,xF-0.16,podH+0.38,31.2,0.34,0.78,6.40);
    // Small authentic inset square parapet windows & tucked AC units (ZERO giant floor-to-ceiling black glass!)
    const fullFEdge=edge([xF,z1],[xF,z0]);
    const fullTsEdge=edge([xB,z1],[xF,z1]);
    for(const u of [-4.6,-2.4,0.4,2.8,4.9]){
      addWindow(fullFEdge,u,4.62,0.82,0.88,0.03,{kind:"rear",seed:951+Math.round(u*10)});
      if(!far&&u>-1) acSpecs.push({e:fullFEdge,u:u+0.68,y:4.80,t:0.22});
    }
    for(const u of [-6.0,-2.6,0.8,4.2]){
      addWindow(fullTsEdge,u,4.62,0.92,0.88,0.03,{kind:"rear",seed:961+Math.round(u*10)});
    }
    box(roof,roofDeck,(xF+xSet)/2,podH+0.05,(z0+z1)/2,Math.abs(xSet-xF),0.14,span);
    if(far) box(body,mapShrub,xF-1.2,podH+0.58,28.2,1.4,1.0,8.5);

    // 25F ARTICULATED TOWER: aged warm cream concrete with horizontal dusty-pink bands every 3 floors (20.jpg, 22.jpg!)
    box(body,towerWhite,(xSet+xB)/2,(podH+twH)/2,(z0+z1)/2,Math.abs(xB-xSet),twH-podH,span);
    for(let fl=0;fl<22;fl+=3){
      const yb=podH+0.8+fl*3.02;
      if(yb+1.2<twH) box(body,cornerPink,(xSet+xB)/2,yb+0.55,(z0+z1)/2,Math.abs(xB-xSet)+0.08,0.85,span+0.08);
    }
    const tN=edge([xSet,z1-0.3],[xSet,z0+0.3]); // outward +X
    const tE=edge([xB,z1],[xSet,z1]);          // outward +Z
    const tB=edge([xB,z0+0.3],[xB,z1-0.3]);    // outward -X
    buildOuterGroundAlley(tB,-span/2+0.4,span/2-0.4,gfH,970);
    for(const du of [-4.0,0,4.0]){
      buildBayWindowCol(tN,du,2.55,podH+0.6,22,3.02,towerWhite,gloryTrim,{proj:0.46,bandMat:cornerPink,bandEvery:3,sideAC:true,seed:980+du*7});
    }
    for(const du of [-3.3,0.4,3.6]){
      buildBayWindowCol(tE,du,2.30,podH+0.6,22,3.02,towerWhite,gloryTrim,{proj:0.38,bandMat:cornerPink,bandEvery:3,sideAC:true,seed:995+du*9});
    }
    for(let fl=0;fl<22;fl++){
      const yb=podH+0.6+fl*3.02;
      if(yb+2.6<twH) buildRearFloor(tB,-span/2+0.5,span/2-0.5,yb,yb+2.95,gloryTrim,{bays:3,seed:1015+fl});
    }
    if(!far) pipeSpecs.push([-14.6,podH+0.4,twH-0.5,z1+0.18,0.068],[-14.9,podH+0.4,twH-0.5,z1+0.18,0.055],[-22.88,0.0,twH-0.6,25.92,0.068]);
    buildRoof(xB,xSet,z0,z1,twH,towerWhite,gloryTrim,{pentH:3.6});

    // Iconic Hong Kong Bat-and-Coin Pawnshop Sign "榮華押" projecting outward (+Z) over Tong Shui Rd (15.jpg, 16.jpg!)
    if(far) box(base,butcherGlow,-16.8,6.0,z1+1.15,0.20,1.25,1.25);
    else signSpecs.push({
      e:edge([-17.3,z1],[-16.3,z1]),u:0,y:6.05,z:z1,
      title:"榮華押",sub:"",bg:"#9a181e",fg:"#ffe04c",w:1.35,h:1.35,pawn:true
    });
  }

  // ============================================================================
  // 6. 2025-2026 RENOVATED NORTH POINT TRAM TERMINUS, REGULATOR KIOSK, MATURE TREE
  //    & TAPERED TONG SHUI ROAD FLYOVER (Findings #16, #17, #19, #20, #23!)
  // ============================================================================
  {
    const shZ=40.85,shX0=-34.8,shX1=-10.2,shLen=shX1-shX0,shCx=(shX0+shX1)/2;
    box(ground,walkConc,shCx,0.08,shZ+0.48,shLen+1.8,0.16,3.84);
    box(ground,kerbGrey,shCx,0.11,39.18,shLen+1.8,0.22,0.22);

    // 2025 Refurbished White Steel Flat-Roofed Platform Canopy with exposed underside I-beam ribs & bolted gussets (12.jpg! Finding #16 & #20)
    box(body,canopyWhite,shCx,3.40,shZ-0.25,shLen,0.12,3.18);      // Roof deck plate
    box(body,canopyWhite,shCx,3.28,shZ-1.82,shLen,0.28,0.10);      // Outer deep fascia C-channel
    box(body,canopyWhite,shCx,3.28,shZ+1.30,shLen,0.28,0.10);      // Inner longitudinal edge I-beam
    box(body,canopyWhite,shCx,3.28,shZ-0.25,shLen,0.16,0.12);      // Central longitudinal purlin
    const colXs=[-32.0,-27.4,-22.8,-18.2,-13.6,-10.6];
    for(const cx of colXs){
      // White cylindrical steel column seated in CHAMFERED DARK-GREEN CONCRETE BUMPER PLINTH (12.jpg!)
      tube(body,canopyWhite,cx,1.76,shZ+0.55,0.10,3.16,0.10,12);
      if(!far){
        box(body,plinthGreen,cx,0.64,shZ+0.55,0.40,0.88,0.40);
        // Chamfered pale concrete bevel cap on top of green bumper plinth (12.jpg!)
        box(body,canopyWhite,cx,1.12,shZ+0.55,0.38,0.10,0.38);
        box(body,canopyWhite,cx,1.19,shZ+0.55,0.28,0.06,0.28);
      }
      if(cx>-21.5) tube(body,canopyWhite,cx,1.76,39.42,0.075,3.16,0.075,10);
      // Exposed underside transverse steel I-beam cross-rib + lower flange + triangular gusset haunches (12.jpg!)
      box(body,canopyWhite,cx,3.24,shZ-0.25,0.08,0.22,3.10);       // I-beam web
      box(body,canopyWhite,cx,3.13,shZ-0.25,0.18,0.04,3.10);       // I-beam lower flange
      if(!far){
        for(const gz of [shZ+0.30,shZ-0.85,shZ-1.62]){
          box(body,canopyWhite,cx,3.22,gz,0.22,0.18,0.05);         // Transverse stiffener gussets
        }
        // Bolted diagonal haunch gusset bracket at column-to-beam knee (12.jpg!)
        beam(body,canopyWhite,[cx,2.82,shZ+0.55],[cx,3.16,shZ+0.12],0.048);
        if(cx<-11.5) box(body,fluoroTube,cx+2.2,3.26,shZ-0.45,1.8,0.04,0.10);
      }
    }

    // 2025 RENOVATED WARM GREY-BROWN HORIZONTAL RIBBED METAL REGULATOR KIOSK (12.jpg, Finding #16!)
    // Positioned at x = -31.8..-23.8, z = 41.90..44.70; SOUTH face (x = -31.8, facing -X toward King's Rd!) carries
    // the dark-brown 7-slat horizontal security window on left-center + brushed stainless service door on right!
    box(body,regBeige,-27.8,1.66,43.30,8.0,2.92,2.80);
    box(body,canopyWhite,-27.8,3.22,43.30,8.45,0.14,3.20);         // Crisp cantilevered white kiosk roof overhang
    if(!far){
      // Under-eave white steel bracket ribs along south & west kiosk roof overhang (12.jpg!)
      for(const kz of [42.15,43.05,43.95,44.65]) box(body,canopyWhite,-31.92,3.10,kz,0.28,0.14,0.05);
      // Dark-brown 7-slat horizontal security window on SOUTH face (x = -31.8, facing -X toward King's Rd! 12.jpg!)
      const regGlass=mat(0x465b68,.20,.28);
      const regSlat=mat(0x4a3b32,.32,.38);
      box(body,regWindowBrown,-31.82,1.92,42.98,0.08,1.16,1.52);   // Outer dark-brown perimeter frame
      box(body,regGlass,-31.80,1.92,42.98,0.04,1.02,1.38);         // Reflective teal-grey recessed glass pane
      for(let k=0;k<6;k++) box(body,regSlat,-31.88,1.46+k*0.18,42.98,0.05,0.044,1.44);
      // Brushed stainless steel service door + frame + lever handle on RIGHT side of SOUTH face (z = 44.32, 12.jpg!)
      box(body,darkSteel,-31.82,1.24,44.32,0.06,2.14,0.92);
      box(body,galvSteel,-31.86,1.24,44.32,0.04,2.04,0.84);
      box(body,darkSteel,-31.90,1.14,44.02,0.05,0.04,0.16);        // Stainless door lever handle
      // Small wall-mounted CCTV dome camera & white junction box on SOUTH facade (12.jpg!)
      tube(body,darkSteel,-31.84,2.78,42.38,0.09,0.08,0.09,10);
      box(body,canopyWhite,-31.84,2.62,43.88,0.06,0.12,0.12);
    }

    // Platform waiting benches (east open half of canopy)
    for(const bx of [-18.2,-13.6]){
      box(base,tramTeak,bx,0.52,shZ+0.35,2.3,0.08,0.46);
      tube(base,darkSteel,bx-0.9,0.28,shZ+0.35,0.04,0.46,0.04,6);
      tube(base,darkSteel,bx+0.9,0.28,shZ+0.35,0.04,0.46,0.04,6);
    }

    // TALL (4-5 STOREYS) DARK-BARKED LEANING KERBSIDE URBAN STREET TREE (21.jpg, 17.jpg, 16.jpg!)
    // Compact flush granite-rimmed tree pit right beside the kerb (z = 40.25) leaving wide-open walkable sidewalk!
    // Close-tier pinnate-leaf canopy & dark fissured single trunk are sculpted via HK_PROPS.garden in close/facades.js.
    box(ground,planterSoil,-7.40,0.145,40.25,1.16,0.02,1.16);
    box(ground,kerbGrey,-7.40,0.148,39.65,1.32,0.03,0.12);
    box(ground,kerbGrey,-7.40,0.148,40.85,1.32,0.03,0.12);
    box(ground,kerbGrey,-8.00,0.148,40.25,0.12,0.03,1.32);
    box(ground,kerbGrey,-6.80,0.148,40.25,0.12,0.03,1.32);
    if(far){
      const farBark=mat(0x28231e,.94,.02),farLeaf=mat(0x2b4a28,.92,.01);
      beam(body,farBark,[-7.40,0.14,40.25],[-7.90,9.8,42.10],0.26);
      beam(body,farBark,[-7.90,9.8,42.10],[-7.65,14.2,41.75],0.16);
      const lobe=new T.SphereGeometry(1,10,7);
      for(const [cx,cy,cz,rx,ry,rz] of [
        [-7.7,13.6,41.6,3.4,2.4,3.1],
        [-9.2,11.8,41.2,2.8,2.0,2.5],
        [-6.0,12.4,42.0,2.6,1.9,2.4],
        [-7.8,15.0,41.7,2.4,1.6,2.2],
        [-9.4,7.6,41.4,2.1,1.6,1.9]
      ]){
        const m=new T.Mesh(lobe,farLeaf);
        m.position.set(cx,cy,cz);m.scale.set(rx,ry,rz);
        m.castShadow=true;m.receiveShadow=true;body.add(m);
      }
    }

    // TONG SHUI ROAD FLYOVER CONTINUOUS SLOPED CONCRETE RAMP WALL (糖水道天橋, z = 45.2..52.1, 07.jpg, Finding #19!)
    // Smoothly tapers & terminates cleanly between x = -19.5 (leaving open sky over regulator kiosk in 12.jpg and ZERO
    // abrupt wedge sticking into King's Rd on map-close.png!) and x = +22.8 (full height along Tong Shui Rd north, 07.jpg!)
    {
      const rampBox=(m,x0,x1,y0,y1,zMin,zMax,topThick)=>{
        const shape=new T.Shape();
        if(topThick>0){
          shape.moveTo(x0,y0-topThick);shape.lineTo(x1,y1-topThick);
          shape.lineTo(x1,y1);shape.lineTo(x0,y0);
        }else{
          shape.moveTo(x0,0);shape.lineTo(x1,0);
          shape.lineTo(x1,y1);shape.lineTo(x0,y0);
        }
        shape.closePath();
        const geo=new T.ExtrudeGeometry(shape,{depth:zMax-zMin,bevelEnabled:false});
        geo.translate(0,0,zMin);
        const mesh=new T.Mesh(geo,m);
        mesh.castShadow=true;mesh.receiveShadow=true;
        ground.add(mesh);
      };
      rampBox(flyoverWall,-20.0,-15.5,0.10,1.65,45.50,51.60,0);
      rampBox(flyoverWall,-15.5, 22.8,1.65,4.10,45.50,51.60,0);
      rampBox(darkConcrete,-15.5,22.8,2.55,5.02,45.14,45.58,1.10);
      rampBox(darkConcrete,-15.5,22.8,2.55,5.02,51.52,51.96,1.10);
      beam(ground,galvSteel,[-15.5,2.95,45.36],[22.8,5.42,45.36],0.038);
      if(!far){
        for(let px=-14;px<=21;px+=3.5){
          const frac=(px+15.5)/38.3;
          const py=2.55+frac*2.47;
          tube(ground,galvSteel,px,py+0.20,45.36,0.024,0.42,0.024,6);
        }
      }
    }
    // NOTE: Removed misplaced 16-12 Tong Shui Rd brick planter & 6 shrubs (11.jpg is across the road! Finding #17!)
  }

  // ============================================================================
  // 7. BOUNDED STREETSCAPE (far map tier uses clean bounded slabs; close/details.js
  //    replaces with alpha-feathered & dusk-blended asphalt/sidewalks/kerbs/herringbone!)
  // ============================================================================
  if(far){
    box(ground,tarmac,0.35,-0.08,-2.8,10.50,0.16,76.4);
    box(ground,tarmac,-5.8,-0.08,39.2,61.0,0.16,12.2);
    box(ground,laneConc,16.2,-0.07,-2.2,16.4,0.14,77.2);
    box(ground,laneConc,-15.5,-0.07,-3.2,17.8,0.14,75.4);
    box(ground,walkConc,6.92,0.06,-2.2,2.68,0.16,77.2);
    box(ground,walkConc,-5.82,0.06,-3.2,1.88,0.16,75.4);
    box(ground,walkConc,-20.2,0.06,35.42,27.2,0.16,1.90);
    box(ground,kerbGrey,5.58,0.08,-2.2,0.20,0.18,77.2);
    box(ground,kerbGrey,-4.88,0.08,-3.2,0.20,0.18,75.4);
    box(ground,kerbGrey,-20.2,0.08,36.38,27.2,0.18,0.20);
    for(const ox of [1.72,1.94]) addPolylineRibbon(ground,yellowPaint,trackPts.slice(0,14),ox,0.10,0.012,0.014);
    for(let zz=-38;zz<=24;zz+=5.2) box(ground,whitePaint,4.90,0.012,zz,0.12,0.014,2.4);
    for(let i=0;i<14;i++){
      const sz=-36.5+i*4.6;
      const um=umbrellaMats[i%umbrellaMats.length];
      box(base,um,-1.85,2.42,sz,2.60,0.22,2.60);
      box(base,mingTrim,-1.85,0.65,sz,1.80,0.85,2.20);
    }
  }

  // Hand off to close/facades.js & close/details.js in close detail (mapExterior & viewer)
  const sharedCtx={
    tramGreen,tramCream,tramTeak,tramSteel,railSteel,wireSteel,
    mingWall,mingTrim,yenMint,yenBeige,yenRose,yenSalmon,firePipeRed,pipeDark,blackGranite,
    pinkTong,s1Slate,m1Ochre,m1MintCap,m1Grey,towerWhite,s3Spandrel,
    gloryPeach,gloryTrim,gloryPipeWell,gloryGlass,cornerGrey,cornerPink,darkConcrete,
    flyoverWall,roofDeck,roofPent,darkSteel,galvSteel,shutterGrey,
    acWhite,shopDark,shopFloor,winGlass,shopGlass,tarmac,tramBed,walkConc,kerbGrey,
    laneConc,yellowPaint,whitePaint,canopyWhite,regBeige,regWindowBrown,plinthGreen,planterSoil,
    warmShop,butcherGlow,fluoroTube,tramGlow,lampRed,awningMats,umbrellaMats,
    tramPath,TRAM_X,TRAM_Z,
    northShopSpecs,southShopSpecs,cornerShopSpecs,signSpecs,nightWindows,
    acSpecs,cageSpecs,laundrySpecs,pipeSpecs,facadeWindows,atlas
  };
  let facadeCtrl=null,closeCtrl=null;
  if(!far){
    facadeCtrl=window.chunYeungFacades(kit,sharedCtx);
    closeCtrl=window.chunYeungDetails(kit,sharedCtx);
  }

  // Curated viewer camera presets (all strictly inside open canyon sightlines; lowered pedestrian heights per Round 1 feedback!)
  const views={
    tram:{target:[2.8,2.5,10.5],theta:-0.14,phi:1.52,distance:13.8,fieldOfView:50,mobile:{distance:17.2,fieldOfView:55}},
    corridor:{target:[1.2,2.4,-4.0],theta:0.01,phi:1.55,distance:36.5,fieldOfView:52,mobile:{distance:41.5,fieldOfView:56}},
    market:{target:[6.8,2.0,19.5],theta:-0.82,phi:1.54,distance:9.0,fieldOfView:54,mobile:{distance:11.0,fieldOfView:58}},
    terminus:{target:[-17.2,2.1,37.8],theta:1.54,phi:1.53,distance:16.0,fieldOfView:52,mobile:{distance:18.8,fieldOfView:56}},
    orbit:{target:[-2.0,34.0,3.0],theta:0.38,phi:1.06,span:118,frameWidth:176,mobile:{span:130,frameWidth:186}},
    roofs:{target:[-2.0,28.0,3.0],theta:-0.48,phi:0.62,span:118,frameWidth:168,mobile:{span:130,frameWidth:178}},
    night:{target:[2.4,2.8,8.5],theta:-0.08,phi:1.53,distance:19.0,fieldOfView:52,exposure:1.22,lightScale:[0.14,0.12,0.22],mobile:{distance:23.5,fieldOfView:56}}
  };

  const root=done(views);

  root.userData.setPreviewView=view=>{
    const isNight=view==="night";
    hk.strength.value=isNight?0.15:1.0;
    warmShop.emissiveIntensity=isNight?1.35:0.58;
    butcherGlow.emissiveIntensity=isNight?1.75:0.82;
    fluoroTube.emissiveIntensity=isNight?2.10:1.15;
    tramGlow.emissiveIntensity=isNight?1.85:0.82;
    lampRed.emissiveIntensity=isNight?1.55:0.52;
    facadeCtrl?.setNight?.(isNight);
    closeCtrl?.setNight?.(isNight);
  };

  return root;
};
