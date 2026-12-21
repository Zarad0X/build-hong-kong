// 春秧街電車街市 · Chun Yeung Street Market (North Point, Hong Kong, 1933 / 1964-1965)
// Local metres with heading=257.31° anchored at [114.1983188, 22.2913874]:
//   -Z points WSW (257.31°) down Chun Yeung Street toward North Point Road
//   +Z points ENE (77.31°) along Chun Yeung Street toward Tong Shui Road & North Point Tram Terminus
//   +X points NNW (347.31°) toward North row: Ming Sau Bldg (91E-91H, 1965) & Yen Dack Bldg (93-113, 1964)
//   -X points SSE (167.31°) toward South row: SW Tong Lau, M1 Hotel (112), Tung Fook (114-124),
//      Glory Rise (128), East corner shops & Tong Shui Road 90-deg tram terminus curve.
// Footprints derived from OSM ways 427345004, 427345005, 427345183, 427345155, 427345254,
// 427345241, 427345244, 427345136, 427345256, tramways 308826993 & 84759522, and LandsD orthophoto.
window.buildChunYeungSt=detail=>{
  const kit=window.makeLandmarkParts("chun-yeung-st",detail);
  const {T,far,hk,pi,glass,metal,mat,emit,box,tube,beam,face,slab,edge,tree,body,base,roof,ground,done}=kit;
  const atlas=detail==="mapExterior";

  // Palette calibrated to North Point real-world photos (01_sign, 04_tram_120, 06_cys_2023, 18_wet_2026, 20_wet_2026)
  const tramGreen=mat(0x165239,.34,.14);       // Iconic HK Tramways No. 120 deep heritage emerald green
  const tramCream=mat(0xeee6d0,.48,.05);       // Classic vintage tram warm cream belt & roof trim
  const tramTeak=mat(0x9a5c24,.46,.08);        // Tram #120 varnished teak wood window sash frames
  const tramSteel=metal(0x2d3236,.44);         // Underbody Brill bogie, cowcatcher fender & trolley pole
  const railSteel=metal(0x6e757b,.55);         // Gleaming grooved 1,067 mm tramway steel rails
  const wireSteel=metal(0x363b40,.34);         // Overhead catenary wire & span cables

  // Flanking North Point tenement & composite tower materials
  const mingWall=mat(0xcfc2ae,.86,.02);        // 明秀大廈 (91E-91H, 1965) weathered warm sand-beige concrete
  const mingTrim=mat(0xb8ab98,.86,.02);        // 明秀大廈 weathered slab ledges & canopy underside
  const yenMint=mat(0xb3c1b8,.85,.02);         // 仁德大廈 (93-113, 1964) iconic weathered pale-mint stucco/tile
  const yenBeige=mat(0xd0c2b0,.86,.02);        // 仁德大廈 warm ochre-cream alternating bay strips
  const yenRose=mat(0xc9b5ae,.86,.02);         // 仁德大廈 faded dusty terracotta-rose bay strips
  const pinkTong=mat(0xcfb5bb,.86,.02);        // South-west 7F dusty-pink weathered Tong Lau (05/06_2023)
  const m1Ochre=mat(0xb68663,.82,.02);         // M1 Hotel (112) iconic brown-ochre east daisy flank wall
  const m1Grey=mat(0x7c7b78,.84,.03);          // M1 Hotel front modern charcoal-stone facade
  const towerWhite=mat(0xd7d5cf,.84,.02);      // Set-back white-cream North Point residential towers
  const gloryPeach=mat(0xcf9a7c,.82,.03);      // 港逸軒 Glory Rise (128) warm terracotta-peach tiled podium & tower
  const gloryTrim=mat(0xdedbd4,.78,.02);       // 港逸軒 crisp off-white projecting balcony/window bands
  const cornerCream=mat(0xd4cab9,.86,.02);     // East corner Tong Shui Rd 2F market podium & tower
  const darkConcrete=mat(0x727476,.90,.02);    // Weathered concrete overhangs, parapets & soffits
  const roofDeck=mat(0x8e8d87,.92,.01);        // Flat Hong Kong concrete roofs
  const roofPent=mat(0xb9b8b1,.86,.02);        // Rooftop stair/lift penthouses & water tanks
  const darkSteel=metal(0x282e34,.30);         // Window casements, grilles, stall frames & shop trims
  const galvSteel=metal(0x9ca4aa,.42);         // Guardrails, tram traction poles, AC cages & sign poles
  const shutterGrey=metal(0x6d747a,.32);       // Rolled steel shopfront shutters
  const acWhite=mat(0xd6d9d8,.66,.08);         // Window AC units
  const shopDark=mat(0x23201e,.88,.04);        // Recessed wet-market shop interior wall/ceiling
  const shopFloor=mat(0x66625d,.84,.02);       // Damp tiled wet-market floor
  const winGlass=glass("windows",0x1d2d3a,.46,48,3.0);
  const shopGlass=glass("shopfront",0x243b4a,.38,6,2.4);

  // Streetscape & market palette
  const tarmac=mat(0x4b4f54,.94,.01);          // Chun Yeung Street dark asphalt roadbed
  const tramBed=mat(0x7c7d7a,.92,.01);         // Brushed pale-grey concrete tramway track bed
  const walkConc=mat(0x8c8a85,.90,.01);        // North Point concrete paving slabs
  const kerbGrey=mat(0x9ea2a4,.88,.02);        // Granite kerbs
  const laneConc=mat(0x6d7072,.92,.01);        // Rear alley & base slab concrete
  const yellowPaint=mat(0xe0b434,.72,.02);     // Double yellow no-stopping lines
  const whitePaint=mat(0xe8ebec,.70,.02);      // Dashed lane divider & TRAM LANE lettering
  const canopyGrey=mat(0xc5c9cc,.62,.16);      // North Point Terminus steel shelter canopy
  const foliageMat=mat(0x2f5e32,.84,.01);

  // Luminous market & tram lighting materials (boosted in "night" view!)
  const warmShop=mat(0xffe1a8,.30,0,{emissive:0xffc668,emissiveIntensity:.62});
  const butcherGlow=mat(0xff5238,.28,.04,{emissive:0xff2e14,emissiveIntensity:.85});
  const fluoroTube=mat(0xf4fbff,.18,0,{emissive:0xdbf3ff,emissiveIntensity:1.10});
  const tramGlow=mat(0xfff0c8,.22,0,{emissive:0xffd888,emissiveIntensity:.82});
  const lampRed=mat(0xd8281c,.36,.08,{emissive:0xc4180c,emissiveIntensity:.52});

  // Wet-market awning & umbrella fabric palettes (wired to red-white-blue & striped GLSL shaders in !far!)
  const awningMats=[
    mat(0xb82428,.84,.02),  // 0: Red-white-blue classic HK striped awning (GLSL RWB stripes!)
    mat(0xa8262b,.84,.02),  // 1: Crimson-white striped market awning
    mat(0x1f5596,.84,.02),  // 2: Kai Bo / cobalt blue market awning
    mat(0x912228,.86,.02),  // 3: Deep wet-market burgundy canvas
    mat(0xc88d24,.84,.02),  // 4: Tong Shui Rd warm ochre-yellow market tarpaulin
  ];
  const umbrellaMats=[
    mat(0x245aa8,.82,.02),  // 0: Cobalt blue hawker umbrella
    mat(0x9a89ba,.82,.02),  // 1: Lavender-purple hawker umbrella (05/06_2023 iconic!)
    mat(0xb82e34,.82,.02),  // 2: Crimson red hawker umbrella
    mat(0x286f58,.82,.02),  // 3: Emerald green hawker umbrella
    mat(0xb8282c,.82,.02),  // 4: Red-white-blue striped hawker canopy
  ];

  // Shared metre-calibrated surface paving shaders (active in !far)
  hk.masonry(walkConc,.60,.60,1);
  hk.masonry(roofDeck,1.8,1.8,1);

  // Collections passed cleanly to close/details.js
  const northShopSpecs=[];
  const southShopSpecs=[];
  const cornerShopSpecs=[];
  const signSpecs=[];
  const nightWindows=[];
  const acSpecs=[];
  const laundrySpecs=[];

  // ============================================================================
  // 1. EXACT OSM TRAMWAY TRACK CURVE (way/308826993 + way/84759522, 1,067 mm gauge)
  // ============================================================================
  const tramPath=[
    [3.58,-40.8],[3.58,-28.0],[3.58,-14.0],[3.58,0.0],[3.58,14.0],[3.58,23.30],
    [3.46,24.55],[3.22,25.85],[2.78,27.25],[2.20,28.65],[1.42,30.15],
    [0.45,31.55],[-0.62,32.90],[-1.85,34.18],[-3.25,35.32],[-4.82,36.28],
    [-6.55,37.08],[-8.38,37.62],[-10.25,37.88],[-14.50,37.89],[-24.20,37.89]
  ];
  const HALF_G=0.5335; // 1,067 mm exact HK Tramways gauge!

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

  // Brushed concrete tramway slab strip (1.94 m wide) + twin gleaming grooved steel rails
  addPolylineRibbon(ground,tramBed,tramPath,0,1.94,0.008,0.016);
  addPolylineRibbon(ground,railSteel,tramPath,-HALF_G,0.068,0.020,0.020);
  addPolylineRibbon(ground,railSteel,tramPath, HALF_G,0.068,0.020,0.020);
  if(!far){
    addPolylineRibbon(ground,darkSteel,tramPath,-HALF_G+0.042,0.026,0.017,0.012);
    addPolylineRibbon(ground,darkSteel,tramPath, HALF_G-0.042,0.026,0.017,0.012);
  }
  // Overhead catenary contact wire (y = 5.65 m) directly above tram rail centerline!
  for(let i=0;i<tramPath.length-1;i++){
    const [x0,z0]=tramPath[i],[x1,z1]=tramPath[i+1];
    beam(body,wireSteel,[x0,5.65,z0],[x1,5.65,z1],0.018);
  }
  // Transverse wall-to-wall steel span wires suspending the overhead contact wire across Chun Yeung St
  for(const sz of [-34,-21,-8,5,18,27]){
    beam(body,wireSteel,[-6.7,5.74,sz],[8.2,5.74,sz],0.012);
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
    box(body,tramCream,TRAM_X,2.40,TRAM_Z,2.00,0.30,8.90);
    box(body,tramGreen,TRAM_X,2.85,TRAM_Z,1.98,0.62,8.86);
    box(body,winGlass, TRAM_X,3.62,TRAM_Z,1.94,0.92,8.76);
    box(body,tramGreen,TRAM_X,4.22,TRAM_Z,1.98,0.28,8.86);
    box(body,tramCream,TRAM_X,4.46,TRAM_Z,1.92,0.22,8.72);
    box(body,tramCream,TRAM_X,4.72,TRAM_Z+3.88,0.74,0.30,0.48);
    box(body,tramCream,TRAM_X,4.72,TRAM_Z-3.88,0.74,0.30,0.48);
    box(body,tramGlow, TRAM_X,0.94,TRAM_Z+4.46,0.28,0.28,0.06);
    box(body,tramSteel,TRAM_X,0.18,TRAM_Z+4.52,1.56,0.08,0.46);
    beam(body,tramSteel,[TRAM_X,4.68,TRAM_Z-0.45],[TRAM_X,5.65,TRAM_Z-2.62],0.025);
  }

  // ============================================================================
  // 3. ARCHITECTURAL BUILDERS (edge(a,b) outward +t = (sin r, cos r) with r=atan2(b-d,c-a))
  //    North street face (-X outward): edge([x, z0], [x, z1]) where z0 < z1
  //    South street face (+X outward): edge([x, z1], [x, z0]) where z1 > z0
  //    East Tong Shui face (+Z outward): edge([x0, z], [x1, z]) where x0 < x1
  //    West flank face (-Z outward): edge([x1, z], [x0, z]) where x1 > x0
  // ============================================================================
  function buildMarketShop(e,uCenter,bayW,gfH,info){
    const dep=info.dep||3.30,openH=info.openH||3.18,pierW=0.38;
    const clearW=bayW-pierW;
    // Recessed wet-market tiled floor & interior ceiling (strictly INSIDE t in [-dep, 0]!)
    e.panel(ground,shopFloor,uCenter,0.14,-dep/2,bayW,0.16,dep+0.20);
    e.panel(body,shopDark,uCenter,openH+0.14,-dep/2,bayW,0.24,dep);
    // Solid recessed back wall (at t = -dep)
    e.panel(body,shopDark,uCenter,gfH/2,-dep-0.14,bayW,gfH,0.28);
    // Dividing piers separating adjacent market bays
    for(const s of [-1,1]){
      e.panel(body,info.pierMat||mingWall,uCenter+s*(bayW/2),gfH/2,-dep/2,pierW,gfH,dep);
    }
    // Upper transom lintel & rolled steel shutter box
    e.panel(body,info.pierMat||mingWall,uCenter,(openH+gfH)/2,-0.16,bayW,gfH-openH,0.34);
    e.panel(base,shutterGrey,uCenter,openH-0.12,-0.12,clearW,0.26,0.26);

    const glowMat=info.kind==="butcher"?butcherGlow:warmShop;
    if(far){
      e.panel(base,glowMat,uCenter,1.65,-dep+0.24,clearW-0.24,2.15,0.20);
      e.panel(base,fluoroTube,uCenter,openH-0.28,-0.32,clearW-0.30,0.08,0.10);
      e.panel(base,info.fasciaMat||warmShop,uCenter,gfH-0.32,0.12,bayW-0.14,0.68,0.12);
      if(info.awning!==undefined&&info.awning>=0){
        const am=awningMats[info.awning%awningMats.length];
        const aOut=info.side==="N"?2.55:0.86;
        e.panel(base,am,uCenter,info.side==="N"?3.30:openH-0.08,aOut,bayW-0.16,0.14,1.62);
      }
    }else{
      const arr=info.side==="N"?northShopSpecs:(info.side==="C"?cornerShopSpecs:southShopSpecs);
      arr.push({e,uCenter,bayW,clearW,dep,openH,gfH,glowMat,...info});
    }
  }

  function buildUpperFloor(e,u0,u1,yBot,yTop,wallMat,trimMat,opts={}){
    const span=u1-u0,nBays=opts.bays||Math.max(1,Math.round(span/3.4));
    const bw=span/nBays;
    const isRear=Boolean(opts.rear);
    const seed0=opts.seed||1;
    const isDense=Boolean(opts.dense);

    if(!isRear){
      e.panel(body,trimMat,(u0+u1)/2,yBot+0.07,opts.ledgeProj||0.16,span+0.06,0.15,opts.ledgeDep||0.30);
    }
    for(let i=0;i<nBays;i++){
      const uc=u0+(i+0.5)*bw;
      const winW=isRear?Math.min(1.45,bw*0.48):Math.min(bw-0.44,2.75);
      const winH=isRear?1.22:1.54;
      const yWin=yBot+0.96;
      const yc=yWin+winH/2;
      const lit=(Math.abs(Math.sin(seed0*17.3+i*5.1+yBot*2.7))>0.60)&&!isRear;

      e.panel(body,winGlass,uc,yc,0.035,winW,winH,0.04);
      if(lit&&!far) nightWindows.push({e,uc,yc,t:0.062,w:winW-0.12,h:winH-0.12});
      e.panel(body,darkSteel,uc,yWin+winH+0.03,0.055,winW+0.08,0.06,0.07);
      e.panel(body,trimMat,uc,yWin-0.04,0.088,winW+0.12,0.08,0.16);

      if(!far){
        for(const s of [-1,1]) e.panel(body,darkSteel,uc+s*(winW/2-0.02),yc,0.055,0.045,winH,0.06);
        const panes=isRear?2:(winW>2.0?4:3);
        for(let p=1;p<panes;p++) e.panel(body,darkSteel,uc-winW/2+winW*p/panes,yc,0.055,0.032,winH,0.05);
        e.panel(body,darkSteel,uc,yc+0.12,0.055,winW,0.032,0.05);
        const h1=Math.abs(Math.sin(seed0*13.7+i*7.3+yBot*1.9));
        if(!isRear&&(isDense?h1>0.16:h1>0.46)){
          const acSide=h1>0.58?1:-1;
          acSpecs.push({e,u:uc+acSide*(winW*0.30),y:yWin+0.26,t:0.24});
        }
        if(isDense&&!isRear&&yBot>5.5&&yBot<39.0&&((i+Math.floor(yBot))%2===0)){
          laundrySpecs.push({e,u:uc,y:yWin-0.08,t:0.46,w:Math.min(1.6,winW*0.65),seed:seed0+i*19+Math.floor(yBot)});
        }
      }
    }
  }

  function buildRoof(x0,x1,z0,z1,topY,wallMat,trimMat,opts={}){
    const cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0;
    const pH=opts.parapet||1.05,pT=0.28;
    box(roof,roofDeck,cx,topY-0.06,cz,w-0.1,0.16,d-0.1);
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
    box(roof,darkConcrete,px,topY+ph+0.06,pz,pw+0.24,0.14,pd+0.24);
    box(roof,roofPent,px+(opts.tankDx||(-pw*0.55)),topY+1.45,pz+(opts.tankDz||0),1.8,2.2,1.6);
  }

  // ============================================================================
  // 4. NORTH ROW (+X): MING SAU BLDG (91E-91H, 1965) & YEN DACK BLDG (93-113, 1964)
  // ============================================================================
  function buildMingSauUnit(z0,z1,unitLabel,seed,shops,projSigns){
    const xF=8.10,xB=21.90,gfH=3.95,flH=3.00,floors=11,topY=gfH+(floors-1)*flH;
    const zMid=(z0+z1)/2,span=z1-z0;
    const lwZ0=zMid-1.05,lwZ1=zMid+1.05;
    const rearLwZ0=zMid-2.9,rearLwZ1=zMid+2.9;

    // Front street edge facing -X outward into Chun Yeung Street: edge([xF, z0], [xF, z1])!
    const fEdge=edge([xF,z0],[xF,z1]);
    const nS=shops.length,bw=span/nS;
    for(let i=0;i<nS;i++){
      buildMarketShop(fEdge,-span/2+(i+0.5)*bw,bw,gfH,{...shops[i],side:"N",pierMat:mingWall});
    }
    box(body,mingWall,(11.50+xB)/2,gfH/2,zMid,xB-11.50,gfH,span);

    // Continuous 1/F cantilevered concrete sidewalk canopy (x = 5.65 .. 8.12 m, y = 3.90 .. 4.25 m!)
    box(body,mingTrim,6.88,4.06,zMid,2.48,0.34,span+0.04);
    box(body,mingWall,5.66,4.16,zMid,0.16,0.52,span+0.04);

    // Upper 10 storeys: TRUE U-shaped lightwell plan matching OSM way/427345004 & 427345005
    const upH=topY-gfH,upYc=gfH+upH/2;
    box(body,mingWall,10.18,upYc,(z0+lwZ0)/2,4.16,upH,lwZ0-z0);
    box(body,mingWall,10.18,upYc,(lwZ1+z1)/2,4.16,upH,z1-lwZ1);
    box(body,mingTrim,10.60,upYc,zMid,3.30,upH,lwZ1-lwZ0);
    box(body,mingWall,15.16,upYc,(z0+rearLwZ0)/2,5.80,upH,rearLwZ0-z0);
    box(body,mingWall,15.16,upYc,(rearLwZ1+z1)/2,5.80,upH,z1-rearLwZ1);
    box(body,mingWall,19.98,upYc,zMid,3.84,upH,8.40);

    const fEdgeW=edge([xF,z0],[xF,lwZ0]);         // outward -X
    const fEdgeE=edge([xF,lwZ1],[xF,z1]);         // outward -X
    const rEdge=edge([xB,zMid+4.2],[xB,zMid-4.2]); // outward +X (rear alley)
    for(let fl=1;fl<floors;fl++){
      const yb=gfH+(fl-1)*flH,yt=yb+flH;
      buildUpperFloor(fEdgeW,-(lwZ0-z0)/2,(lwZ0-z0)/2,yb,yt,mingWall,mingTrim,{bays:2,seed:seed+fl*3,dense:true});
      buildUpperFloor(fEdgeE,-(z1-lwZ1)/2,(z1-lwZ1)/2,yb,yt,mingWall,mingTrim,{bays:2,seed:seed+fl*3+7,dense:true});
      buildUpperFloor(rEdge,-4.1,4.1,yb,yt,mingWall,mingTrim,{bays:3,seed:seed+fl*5,rear:true});
    }
    if(z0<-35){
      const wSide=edge([18.0,z0],[xF,z0]);        // outward -Z
      for(let fl=1;fl<floors;fl++){
        const yb=gfH+(fl-1)*flH;
        buildUpperFloor(wSide,-4.6,4.6,yb,yb+flH,mingWall,mingTrim,{bays:3,seed:seed+99+fl,rear:true});
      }
    }
    buildRoof(xF,12.26,z0,z1,topY,mingWall,mingTrim,{pentDx:1.0,pentDz:0,tankDx:0,tankDz:-3.2});
    buildRoof(18.06,xB,zMid-4.2,zMid+4.2,topY,mingWall,mingTrim,{pentH:2.4,tankDx:0.4});

    // Projecting signs mounted prominently from the 1/F canopy outer fascia (x = 5.75 m) overhanging the street!
    for(const ps of projSigns){
      if(far){
        box(base,ps.farMat||butcherGlow,4.65,ps.y,ps.z,2.10,ps.h||0.95,0.18);
      }else{
        signSpecs.push({e:edge([5.75,ps.z-0.5],[5.75,ps.z+0.5]),u:0,...ps});
      }
    }
  }

  // N1: 明秀大廈 E-F座 (91E-91F, z = -39.15 .. -25.93 m)
  buildMingSauUnit(-39.15,-25.93,"91E-91F",101,[
    {name:"佳宝食品超級市場",en:"KAI BO FOOD SUPERMARKET",bg:"#1b559e",fg:"#ffffff",kind:"grocery",awning:2,fasciaMat:awningMats[2]},
    {name:"佳宝食品超級市場",en:"FRESH PRODUCE & FROZEN",bg:"#1b559e",fg:"#ffe84a",kind:"produce",awning:2,fasciaMat:awningMats[2]},
    {name:"興源 · 明秀大廈91E-F",en:"春秧街91號E-F座",bg:"#b82022",fg:"#ffffff",kind:"drygoods",awning:0,fasciaMat:awningMats[0]}
  ],[
    {z:-31.5,y:5.55,title:"佳宝食品",sub:"KAI BO FOOD",bg:"#164f96",fg:"#ffffff",w:2.0,h:0.92,northCanopy:true,farMat:awningMats[2]}
  ]);

  // N2: 明秀大廈 G-H座 (91G-91H, z = -25.93 .. -12.76 m)
  buildMingSauUnit(-25.93,-12.76,"91G-91H",201,[
    {name:"成發 優質冰鮮肉店",en:"CHILLED MEAT",bg:"#1c7a42",fg:"#ffe84c",kind:"butcher",awning:1,fasciaMat:umbrellaMats[3]},
    {name:"雙喜粉麵廠有限公司",en:"SHONG HEI NOODLE FACTORY · 91G",bg:"#9e181e",fg:"#f4cb58",kind:"noodle",awning:0,fasciaMat:awningMats[0]},
    {name:"明秀大廈",en:"春秧街91號G-H座",bg:"#b22224",fg:"#fff6d4",kind:"drygoods",awning:3,fasciaMat:awningMats[3]}
  ],[
    {z:-20.4,y:5.85,title:"雙喜粉麵廠",sub:"SHONG HEI NOODLE",bg:"#9c161c",fg:"#f7d256",w:2.25,h:0.92,tiles5:true,northCanopy:true,farMat:awningMats[0]},
    {z:-15.6,y:5.15,title:"富麗華髮型",sub:"BARBER SALON",bg:"#d8a822",fg:"#8e1616",w:2.05,h:0.86,barber:true,northCanopy:true,farMat:awningMats[4]},
    {z:-13.2,y:4.75,title:"真光髮型",sub:"CHUN KWONG",bg:"#e8e4dc",fg:"#88221e",w:1.72,h:0.76,northCanopy:true,farMat:towerWhite}
  ]);

  // N3: 仁德大廈 YEN DACK BUILDING (93-113 Chun Yeung St, 1964, OSM way/427345183 + way/427345155)
  {
    const xF=8.22,xMid=10.65,xB=24.15,z0=-12.75,z1=36.15,span=z1-z0;
    const gfH=4.05,flH=2.98,frontFloors=15,rearFloors=20;
    const frontTop=gfH+(frontFloors-1)*flH;
    const rearTopY=58.2;

    const ydShops=[
      {name:"龍華蔬菜",en:"Quality Food Market",bg:"#d63022",fg:"#ffe95a",kind:"produce",awning:0,fasciaMat:awningMats[0]},
      {name:"",en:"",bg:"#44584c",fg:"#ffffff",kind:"produce",awning:1,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#355064",fg:"#ffffff",kind:"seafood",awning:2,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#6e3534",fg:"#ffffff",kind:"butcher",awning:0,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#7b5838",fg:"#ffffff",kind:"fruit",awning:1,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#633838",fg:"#ffffff",kind:"drygoods",awning:3,fasciaMat:mingTrim},
      {name:"名豐大藥房",en:"MING FUNG DISPENSARY",bg:"#eae6dc",fg:"#b21e22",kind:"dispensary",awning:0,fasciaMat:towerWhite},
      {name:"",en:"",bg:"#355064",fg:"#ffffff",kind:"seafood",awning:2,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#6e3534",fg:"#ffffff",kind:"butcher",awning:1,fasciaMat:mingTrim},
      {name:"滙泰豐",en:"燕窩 · 參茸 · 海味 · 批發",bg:"#781518",fg:"#f0ca5c",kind:"drygoods",awning:3,fasciaMat:awningMats[3]}
    ];
    // Front edge facing -X outward into Chun Yeung Street: edge([xF, z0], [xF, z1])!
    const fEdge=edge([xF,z0],[xF,z1]);
    const bw=span/ydShops.length;
    for(let i=0;i<ydShops.length;i++){
      const pm=[yenMint,yenBeige,yenRose][i%3];
      buildMarketShop(fEdge,-span/2+(i+0.5)*bw,bw,gfH,{...ydShops[i],side:"N",pierMat:pm,dep:3.35,openH:3.24});
    }
    box(body,yenBeige,(11.70+xB)/2,gfH/2,(z0+z1)/2,xB-11.70,gfH,span);

    // ICONIC continuous cantilevered 1/F concrete sidewalk canopy along 仁德大廈!
    box(body,darkConcrete,6.84,4.06,(z0+z1)/2,2.76,0.28,span+0.08);
    box(body,yenMint,5.50,4.28,(z0+z1)/2,0.22,0.68,span+0.08);
    if(!far){
      for(let k=0;k<=10;k++){
        const rz=z0+k*bw;
        box(body,mingTrim,6.88,3.88,rz,2.62,0.16,0.28);
      }
    }

    const segs=[[z0,-1.5,yenBeige],[-1.5,12.5,yenMint],[12.5,24.8,yenRose],[24.8,z1,yenMint]];
    for(let si=0;si<segs.length;si++){
      const [sz0,sz1,wm]=segs[si];
      box(body,wm,(xF+xMid)/2,(gfH+frontTop)/2,(sz0+sz1)/2,xMid-xF,frontTop-gfH,sz1-sz0);
      const se=edge([xF,sz0],[xF,sz1]); // outward -X
      const sw=sz1-sz0,nb=Math.max(3,Math.round(sw/3.35));
      for(let fl=1;fl<frontFloors;fl++){
        const yb=gfH+(fl-1)*flH;
        buildUpperFloor(se,-sw/2,sw/2,yb,yb+flH,wm,mingTrim,{bays:nb,seed:300+si*41+fl*7,dense:true,ledgeProj:0.18});
      }
    }

    // Stepped 20-storey rear/upper slab with 2 deep rear lightwells (OSM way/427345155)
    box(body,yenBeige,13.60,(gfH+rearTopY)/2,(z0+33.32)/2,5.95,rearTopY-gfH,33.32-z0);
    for(const [wz0,wz1,wx1,wm] of [
      [-12.75,3.42,23.10,yenBeige],
      [8.43,16.65,21.05,yenMint],
      [21.52,33.32,24.15,yenRose]
    ]){
      box(body,wm,(16.50+wx1)/2,(gfH+rearTopY)/2,(wz0+wz1)/2,wx1-16.50,rearTopY-gfH,wz1-wz0);
      const rEdge=edge([wx1,wz1],[wx1,wz0]); // outward +X
      const rw=wz1-wz0;
      for(let fl=2;fl<rearFloors;fl+=2){
        const yb=gfH+(fl-1)*2.72;
        if(yb+2.6<rearTopY) buildUpperFloor(rEdge,-rw/2,rw/2,yb,yb+2.7,wm,mingTrim,{bays:Math.max(2,Math.round(rw/3.8)),seed:450+fl,rear:true});
      }
    }
    // East Tong Shui Road facade of 仁德大廈 (z = +36.15 m, outward +Z!)
    box(body,yenMint,(xMid+24.15)/2,(gfH+frontTop)/2,34.72,24.15-xMid,frontTop-gfH,2.88);
    const eastEdge=edge([xF,z1],[24.0,z1]); // outward +Z
    for(let fl=1;fl<frontFloors;fl++){
      const yb=gfH+(fl-1)*flH;
      buildUpperFloor(eastEdge,-7.5,7.5,yb,yb+flH,yenMint,mingTrim,{bays:4,seed:510+fl*3,dense:false});
    }
    // East Tong Shui Rd ground-floor shopfront shutters on 仁德大廈 east side
    ePanelBox(body,shutterGrey,16.0,1.6,36.16,12.8,2.8,0.12);
    // Stepped upper front face visible above 15F front terrace (y = 45.8 .. 58.2 m, outward -X!)
    const upFEdge=edge([xMid,z0],[xMid,33.3]);
    for(let fl=0;fl<4;fl++){
      const yb=frontTop+0.4+fl*2.95;
      buildUpperFloor(upFEdge,-22.5,22.5,yb,yb+2.95,yenBeige,mingTrim,{bays:12,seed:590+fl*5,rear:true});
    }
    buildRoof(xF,xMid+0.4,z0,z1,frontTop,yenMint,mingTrim,{parapet:0.95,pentH:2.0,pentDz:-8});
    buildRoof(xMid,22.8,z0,33.3,rearTopY,yenBeige,mingTrim,{parapet:1.15,pentH:3.6,pentDx:2.2,pentDz:6.0,tankDz:-10.0});
    box(roof,roofPent,14.5,rearTopY+1.8,-5.5,4.2,3.4,4.8);

    // Verified projecting signboards mounted from 仁德大廈 1/F canopy fascia (anchored to canopy & x=8.22 wall!)
    const ydProj=[
      {z:27.5,y:5.55,title:"鈔坑同鄉會",sub:"仁德大廈1樓F-G室",bg:"#194ba0",fg:"#ff5038",subFg:"#ffe858",w:2.25,h:1.10,northCanopy:true,farMat:awningMats[2]},
      {z:19.5,y:4.85,title:"名豐大藥房",sub:"MING FUNG DISPENSARY",bg:"#f4f2ec",fg:"#b81c20",subFg:"#1a3f7a",w:1.90,h:0.85,northCanopy:true,farMat:towerWhite}
    ];
    for(const ps of ydProj){
      if(far) box(base,ps.farMat,4.55,ps.y,ps.z,2.10,ps.h,0.18);
      else signSpecs.push({e:edge([5.60,ps.z-0.5],[5.60,ps.z+0.5]),u:0,...ps});
    }
  }
  function ePanelBox(g,m,x,y,z,w,h,d){box(g,m,x,y,z,w,h,d);}

  // ============================================================================
  // 5. SOUTH ROW (-X): DUSTY-PINK TONG LAU, M1 HOTEL (DAISY WALL!), TUNG FOOK,
  //    GLORY RISE (福恩堂), EAST CORNER MARKET & TONG SHUI RD TRAM CURVE
  // ============================================================================
  // S1: SW Dusty-Pink 7-Storey 1960s Tong Lau + 24F Backing Tower (way/427345254)
  {
    const z0=-40.2,z1=-25.9,span=z1-z0,gfH=3.90,flH=3.12,floors=7,topY=gfH+(floors-1)*flH;
    const fEdge=edge([-6.70,z1],[-6.70,z0]); // outward +X facing Chun Yeung Street!
    const s1Shops=[
      {name:"",en:"",bg:"#6b4e4c",fg:"#ffffff",kind:"drygoods",awning:0,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#4c5e52",fg:"#ffffff",kind:"produce",awning:1,fasciaMat:mingTrim},
      {name:"光大參茸海味",en:"KWONG TAI",bg:"#9c1c1e",fg:"#ffe066",kind:"drygoods",awning:4,fasciaMat:awningMats[0]}
    ];
    const bw=span/s1Shops.length;
    for(let i=0;i<s1Shops.length;i++){
      buildMarketShop(fEdge,-span/2+(i+0.5)*bw,bw,gfH,{...s1Shops[i],side:"S",pierMat:pinkTong,dep:3.0,openH:3.10});
    }
    box(body,pinkTong,-10.65,gfH/2,(z0+z1)/2,1.6,gfH,span);
    box(body,pinkTong,-9.05,(gfH+topY)/2,(z0+z1)/2,4.70,topY-gfH,span);
    for(let fl=1;fl<floors;fl++){
      const yb=gfH+(fl-1)*flH;
      buildUpperFloor(fEdge,-span/2,span/2,yb,yb+flH,pinkTong,mingTrim,{bays:4,seed:610+fl*3,dense:true});
    }
    buildRoof(-11.40,-6.70,z0,z1,topY,pinkTong,mingTrim,{parapet:0.95,pentH:2.2});
    // Backing 24F tower with front, rear (-X) and west (-Z) window bays!
    const twH=70.5;
    box(body,towerWhite,-17.30,twH/2,(z0+z1)/2,11.80,twH,span);
    const tEdge=edge([-11.40,z1],[-11.40,z0]);  // outward +X
    const bEdge=edge([-23.20,z0],[-23.20,z1]);  // outward -X (back)
    const wEdge=edge([-11.40,z0],[-23.20,z0]);  // outward -Z (west end)
    for(let fl=3;fl<23;fl+=2){
      const yb=fl*2.96;
      if(fl>=8) buildUpperFloor(tEdge,-span/2+0.4,span/2-0.4,yb,yb+2.9,towerWhite,gloryTrim,{bays:4,seed:640+fl,rear:true});
      buildUpperFloor(bEdge,-span/2+0.5,span/2-0.5,yb,yb+2.9,towerWhite,gloryTrim,{bays:4,seed:660+fl,rear:true});
      buildUpperFloor(wEdge,-5.2,5.2,yb,yb+2.9,towerWhite,gloryTrim,{bays:3,seed:680+fl,rear:true});
    }
    buildRoof(-23.20,-11.40,z0,z1,twH,towerWhite,gloryTrim,{pentH:3.4});
  }

  // S2: M1 HOTEL NORTH POINT (112 Chun Yeung St, OSM way/427345241, z=-25.73..-16.08, 25F, H=72.5 m)
  {
    const xF=-6.70,xB=-21.48,z0=-25.73,z1=-16.08,span=z1-z0,gfH=4.20,twH=72.5;
    const fEdge=edge([xF,z1],[xF,z0]); // outward +X facing street!
    buildMarketShop(fEdge,-span*0.24,span*0.48,gfH,{name:"M1 Hotel",en:"NORTH POINT HONG KONG · 112",bg:"#282a2e",fg:"#f2e6c8",kind:"hotel",awning:-1,side:"S",pierMat:m1Grey,dep:2.8,openH:3.3});
    buildMarketShop(fEdge, span*0.24,span*0.48,gfH,{name:"",en:"",bg:"#42464c",fg:"#e6e2d8",kind:"drygoods",awning:2,side:"S",pierMat:m1Grey,dep:2.8,openH:3.3});
    box(body,m1Grey,(xB-9.7)/2,gfH/2,(z0+z1)/2,Math.abs(xB)-9.7,gfH,span);
    box(body,m1Grey,(xF+xB)/2,(gfH+twH)/2,(z0+z1)/2,Math.abs(xB-xF),twH-gfH,span);
    // Iconic brown-ochre east flank wall (z = -16.08 m, x = -12.4 .. -6.70 m)
    box(body,m1Ochre,-9.55,(gfH+twH)/2,z1+0.04,5.72,twH-gfH,0.12);
    for(const wy of [9.6,15.6,21.6,27.6,33.6,39.6,45.6,51.6,57.6,63.6]){
      box(body,gloryTrim,-9.55,wy,z1+0.11,5.78,0.42,0.08);
    }
    const bEdge=edge([xB,z0],[xB,z1]); // outward -X (back)
    for(let fl=1;fl<24;fl++){
      const yb=gfH+(fl-1)*2.84;
      if(yb+2.6<twH){
        buildUpperFloor(fEdge,-span/2+0.3,span/2-0.3,yb,yb+2.84,m1Grey,gloryTrim,{bays:3,seed:701+fl});
        if(fl%2===1) buildUpperFloor(bEdge,-span/2+0.4,span/2-0.4,yb,yb+2.84,m1Grey,gloryTrim,{bays:3,seed:721+fl,rear:true});
      }
    }
    buildRoof(xB,xF,z0,z1,twH,m1Ochre,gloryTrim,{pentH:3.4});
    // Iconic projecting charcoal-black "M1 Hotel north point hong kong" sign (outward +X!)
    if(far){
      box(base,darkSteel,xF+1.10,9.8,z1-0.25,2.05,1.05,0.18);
    }else{
      signSpecs.push({
        e:edge([xF,z1+0.25],[xF,z1-0.75]),u:0,y:9.8,z:z1-0.25,
        title:"M1 Hotel",sub:"north point hong kong",bg:"#202326",fg:"#f4f0e4",subFg:"#c9c2b2",w:2.05,h:1.05
      });
    }
  }

  // S3: 同福南貨 LOW PODIUM & REAR TOWER (114-124 Chun Yeung St, OSM way/427345244, z=-15.2..+1.6)
  {
    const xF=-6.70,xSet=-12.25,xB=-23.20,z0=-15.2,z1=1.6,span=z1-z0,gfH=4.65;
    const fEdge=edge([xF,z1],[xF,z0]); // outward +X facing street! u<0 is East (z1), u>0 is West (z0)
    const s3Shops=[
      {name:"永明公司",en:"WING MING CO.",bg:"#9a1d20",fg:"#f6d668",kind:"drygoods",awning:3,fasciaMat:awningMats[3]},
      {name:"同福南貨號",en:"TUNG FOOK SHANGHAI GROCERY",bg:"#f0ece2",fg:"#a8181b",kind:"drygoods",awning:0,fasciaMat:towerWhite},
      {name:"仁生藥行",en:"YAN SANG HERBS",bg:"#ece8dc",fg:"#b21d20",kind:"dispensary",awning:1,fasciaMat:towerWhite}
    ];
    const bw=span/s3Shops.length;
    for(let i=0;i<s3Shops.length;i++){
      buildMarketShop(fEdge,-span/2+(i+0.5)*bw,bw,gfH,{...s3Shops[i],side:"S",pierMat:mingWall,dep:3.1,openH:3.2});
    }
    box(body,mingWall,(xSet-9.9)/2,gfH/2,(z0+z1)/2,Math.abs(xSet)-9.9,gfH,span);
    box(roof,roofDeck,(xF+xSet)/2,gfH+0.02,(z0+z1)/2,Math.abs(xSet-xF),0.14,span);
    box(roof,mingTrim,xF-0.16,gfH+0.36,(z0+z1)/2,0.30,0.64,span);
    const twH=70.5;
    box(body,towerWhite,(xSet+xB)/2,twH/2,(z0+z1)/2,Math.abs(xB-xSet),twH,span-0.6);
    const tEdge=edge([xSet,z1-0.3],[xSet,z0+0.3]); // outward +X
    const bEdge=edge([xB,z0+0.3],[xB,z1-0.3]);     // outward -X
    for(let fl=2;fl<23;fl++){
      const yb=gfH+0.8+(fl-2)*2.94;
      if(yb+2.6<twH){
        buildUpperFloor(tEdge,-(span-1.0)/2,(span-1.0)/2,yb,yb+2.9,towerWhite,gloryTrim,{bays:4,seed:760+fl*3});
        if(fl%2===0) buildUpperFloor(bEdge,-(span-1.0)/2,(span-1.0)/2,yb,yb+2.9,towerWhite,gloryTrim,{bays:4,seed:780+fl*3,rear:true});
      }
    }
    buildRoof(xB,xSet,z0+0.3,z1-0.3,twH,towerWhite,gloryTrim,{pentH:3.4});
  }

  // S4: 港逸軒 GLORY RISE (128 Chun Yeung St, OSM way/427345136, z=+2.28..+20.72, 26F, H=75.5 m)
  {
    const xF=-6.72,xMid=-12.00,xB=-21.90,z0=2.28,z1=20.72,span=z1-z0,gfH=4.05,podH=8.60,twH=75.5;
    const fEdge=edge([xF,z1],[xF,z0]); // outward +X facing street! u<0 is East (z1), u>0 is West (z0)
    // 4 verified permanent ground-floor shops from 18_wet_2026_03.jpg (incl. Indo Market + 福興)!
    const s4Shops=[
      {name:"阿環特色小食",en:"閩南風味",bg:"#c42220",fg:"#ffe84a",kind:"noodle",awning:1,fasciaMat:awningMats[0]},
      {name:"Indo Market · 福興",en:"傳統雜貨",bg:"#8e1d20",fg:"#f6d25a",kind:"drygoods",awning:3,fasciaMat:awningMats[3]},
      {name:"城寨墨魚丸大王",en:"香港製造 自設工場",bg:"#d6a224",fg:"#201a16",kind:"noodle",awning:-1,fasciaMat:awningMats[4]},
      {name:"百利家品百貨直銷市場",en:"Pak Lee Houseware",bg:"#c82422",fg:"#fff268",kind:"houseware",awning:0,fasciaMat:awningMats[0]}
    ];
    const bw=span/s4Shops.length;
    for(let i=0;i<s4Shops.length;i++){
      buildMarketShop(fEdge,-span/2+(i+0.5)*bw,bw,gfH,{...s4Shops[i],side:"S",pierMat:gloryPeach,dep:3.0,openH:3.18});
    }
    box(body,gloryPeach,(xB-9.8)/2,gfH/2,(z0+z1)/2,Math.abs(xB)-9.8,gfH,span);
    box(body,gloryPeach,(xF+xB)/2,(gfH+podH)/2,(z0+z1)/2,Math.abs(xB-xF),podH-gfH,span);
    box(body,shopGlass,xF+0.04,6.35,(z0+z1)/2,0.08,2.65,span-1.2);
    for(const pz of [z0+0.6,z0+6.6,z0+12.4,z1-0.6]){
      box(body,gloryTrim,xF+0.09,6.45,pz,0.18,3.6,0.52);
    }
    box(body,gloryTrim,xF+0.28,8.75,(z0+z1)/2,0.58,0.42,span+0.2);
    box(body,gloryTrim,xF+0.20,10.65,(z0+z1)/2,0.42,0.28,span+0.1);
    // Grounded 2/F masonry planter curb behind cornice edge + natural multi-lobe terrace trees (01_sign_cys, 06_cys_2023!)
    box(body,gloryPeach,xF-0.24,9.06,(z0+z1)/2,0.88,0.68,span-1.6);
    box(body,gloryTrim,xF+0.18,9.38,(z0+z1)/2,0.14,0.12,span-1.5);
    box(body,mat(0x3e3228,.95,.01),xF-0.28,9.38,(z0+z1)/2,0.68,0.08,span-1.8);
    for(const tz of [z0+3.5,z0+9.5,z0+15.5]){
      tree(body,xF-0.28,9.35,tz,3.4);
    }

    box(body,gloryPeach,-9.40,(podH+twH)/2,8.55,5.30,twH-podH,2.95);
    box(body,gloryPeach,-9.40,(podH+twH)/2,14.12,5.30,twH-podH,2.75);
    box(body,gloryPeach,-16.95,(podH+twH)/2,(z0+z1)/2,9.90,twH-podH,span);
    const fWing1=edge([-6.74,10.0],[-6.74,7.10]);  // outward +X
    const fWing2=edge([-6.74,15.48],[-6.74,12.75]); // outward +X
    const fBackL=edge([xMid,7.1],[xMid,z0+0.3]);   // outward +X
    const fBackR=edge([xMid,z1-0.3],[xMid,15.5]);  // outward +X
    const bEdge=edge([xB,z0+0.3],[xB,z1-0.3]);     // outward -X (back)
    for(let fl=0;fl<22;fl++){
      const yb=podH+0.6+fl*2.96;
      if(yb+2.6>twH)break;
      buildUpperFloor(fWing1,-1.4,1.4,yb,yb+2.9,gloryPeach,gloryTrim,{bays:1,seed:801+fl,ledgeProj:0.24});
      buildUpperFloor(fWing2,-1.3,1.3,yb,yb+2.9,gloryPeach,gloryTrim,{bays:1,seed:841+fl,ledgeProj:0.24});
      buildUpperFloor(fBackL,-2.2,2.2,yb,yb+2.9,gloryPeach,gloryTrim,{bays:2,seed:881+fl});
      buildUpperFloor(fBackR,-2.3,2.3,yb,yb+2.9,gloryPeach,gloryTrim,{bays:2,seed:921+fl});
      if(fl%2===0) buildUpperFloor(bEdge,-span/2+0.5,span/2-0.5,yb,yb+2.9,gloryPeach,gloryTrim,{bays:4,seed:935+fl,rear:true});
    }
    buildRoof(xB,xMid,z0,z1,twH,gloryPeach,gloryTrim,{pentH:3.8});
    buildRoof(xMid,-6.74,7.1,15.5,twH-1.2,gloryPeach,gloryTrim,{parapet:0.9,pentH:1.8});
  }

  // S5: EAST CORNER 2F MARKET PODIUM (130-138 Chun Yeung St & Tong Shui Rd curve) + 25F TOWER (way/427345256)
  // Trimmed cleanly at a solid corner masonry block (x in [-9.90,-6.75], z in [31.40,34.50]) so perpendicular rows NEVER collide!
  {
    const xF=-6.75,xSet=-12.62,xB=-23.40,z0=21.44,z1=34.50,span=z1-z0,gfH=4.05,podH=7.40,twH=73.0;
    const cysZ1=31.40,cysSpan=cysZ1-z0;
    const fEdge=edge([xF,cysZ1],[xF,z0]); // outward +X facing Chun Yeung Street (trimmed clear of corner pier!)
    const cysCornerShops=[
      {name:"",en:"",bg:"#5a5650",fg:"#ffffff",kind:"drygoods",awning:4,fasciaMat:mingTrim},
      {name:"",en:"",bg:"#465664",fg:"#ffffff",kind:"houseware",awning:0,fasciaMat:mingTrim}
    ];
    const bw=cysSpan/cysCornerShops.length;
    for(let i=0;i<cysCornerShops.length;i++){
      buildMarketShop(fEdge,-cysSpan/2+(i+0.5)*bw,bw,gfH,{...cysCornerShops[i],side:"S",pierMat:cornerCream,dep:2.9,openH:3.18});
    }
    // Solid architectural corner masonry pier anchoring the 90-deg Tong Shui Rd turn (ZERO overlap!)
    box(body,cornerCream,-8.32,gfH/2,32.95,3.15,gfH,3.10);
    box(body,shutterGrey,-8.32,1.62,34.52,2.20,2.75,0.08);
    box(body,shutterGrey,-6.73,1.62,32.95,0.08,2.75,2.20);
    // Tong Shui Rd facing tram-curve shops (z = +34.50 m, x = -23.40 .. -9.90 m, trimmed clear of corner pier!)
    const tsX1=-9.90,tsSpan=Math.abs(tsX1-xB);
    const tsEdge=edge([xB,z1],[tsX1,z1]);
    const tsShops=[
      {name:"",en:"",bg:"#4e555c",fg:"#ffffff",kind:"drygoods",awning:1,fasciaMat:mingTrim},
      {name:"榮華押",en:"",bg:"#8a181e",fg:"#ffe05c",kind:"pawn",awning:0,fasciaMat:awningMats[0]},
      {name:"德興行",en:"燕窩 · 參茸 · 海味",bg:"#ebe4d2",fg:"#9a1d1c",kind:"drygoods",awning:1,fasciaMat:towerWhite}
    ];
    const tsbw=tsSpan/tsShops.length;
    for(let i=0;i<tsShops.length;i++){
      buildMarketShop(tsEdge,-tsSpan/2+(i+0.5)*tsbw,tsbw,gfH,{...tsShops[i],side:"C",pierMat:cornerCream,dep:2.8,openH:3.18});
    }
    box(body,cornerCream,-16.65,gfH/2,26.5,13.5,gfH,10.2);
    box(body,cornerCream,(xF+xB)/2,(gfH+podH)/2,(z0+z1)/2,Math.abs(xB-xF),podH-gfH,span);
    const fullFEdge=edge([xF,z1],[xF,z0]);
    const fullTsEdge=edge([xB,z1],[xF,z1]);
    buildUpperFloor(fullFEdge,-span/2+0.3,span/2-0.3,gfH,podH,cornerCream,mingTrim,{bays:4,seed:951});
    buildUpperFloor(fullTsEdge,-Math.abs(xB-xF)/2+0.3,Math.abs(xB-xF)/2-0.3,gfH,podH,cornerCream,mingTrim,{bays:5,seed:961});
    box(roof,roofDeck,(xF+xSet)/2,podH+0.02,(z0+z1)/2,Math.abs(xSet-xF),0.14,span);
    box(roof,cornerCream,xF-0.16,podH+0.42,(z0+z1)/2,0.28,0.78,span);

    box(body,towerWhite,(xSet+xB)/2,(podH+twH)/2,(z0+z1)/2,Math.abs(xB-xSet),twH-podH,span);
    const tN=edge([xSet,z1-0.3],[xSet,z0+0.3]); // outward +X
    const tE=edge([xB,z1],[xSet,z1]);          // outward +Z
    const tB=edge([xB,z0+0.3],[xB,z1-0.3]);    // outward -X (back)
    for(let fl=0;fl<21;fl++){
      const yb=podH+0.6+fl*3.05;
      if(yb+2.6>twH)break;
      buildUpperFloor(tN,-span/2+0.5,span/2-0.5,yb,yb+3.0,towerWhite,gloryTrim,{bays:3,seed:980+fl});
      buildUpperFloor(tE,-5.0,5.0,yb,yb+3.0,towerWhite,gloryTrim,{bays:3,seed:995+fl});
      if(fl%2===0) buildUpperFloor(tB,-span/2+0.5,span/2-0.5,yb,yb+3.0,towerWhite,gloryTrim,{bays:3,seed:1015+fl,rear:true});
    }
    buildRoof(xB,xSet,z0,z1,twH,towerWhite,gloryTrim,{pentH:3.6});

    // Iconic Hong Kong bat-and-coin pawnshop neon sign "榮華押" projecting outward (+Z) over Tong Shui Rd!
    if(far){
      box(base,butcherGlow,-16.8,5.8,z1+1.15,0.20,1.25,1.25);
    }else{
      signSpecs.push({
        e:edge([-17.3,z1],[-16.3,z1]),u:0,y:5.85,z:z1,
        title:"榮華押",sub:"PAWN",bg:"#9a181e",fg:"#ffe04c",w:1.35,h:1.35,pawn:true
      });
    }
  }

  // ============================================================================
  // 6. NORTH POINT TRAM TERMINUS (北角總站) COVERED PLATFORM SHELTER (Tong Shui Rd!)
  // ============================================================================
  {
    const shZ=40.85,shX0=-23.5,shX1=-9.5,shLen=shX1-shX0,shCx=(shX0+shX1)/2;
    box(ground,walkConc,shCx,0.10,shZ,shLen,0.20,3.40);
    box(ground,kerbGrey,shCx,0.11,39.20,shLen,0.22,0.22);
    box(body,canopyGrey,shCx,3.26,shZ-0.25,shLen,0.18,2.90);
    box(body,darkSteel,shCx,3.16,shZ-1.66,shLen,0.12,0.08);
    // Twin rows of grounded steel shelter columns (back row z=shZ+0.75 & front row z=39.42 matching 17_terminus_2023_2.jpg!)
    for(const cx of [-22.6,-18.8,-15.0,-11.2]){
      box(body,galvSteel,cx,1.68,shZ+0.75,0.16,3.12,0.16);
      if(cx>-21.0) box(body,galvSteel,cx,1.68,39.42,0.14,3.12,0.14);
      beam(body,galvSteel,[cx,3.14,shZ+0.75],[cx,3.18,shZ-1.58],0.065);
    }
    box(body,mingTrim,-21.8,1.58,shZ+0.25,3.2,2.96,2.10);
    box(body,darkSteel,-21.8,1.72,shZ-0.82,1.6,1.15,0.08);
    box(base,tramTeak,-14.8,0.52,shZ+0.35,2.4,0.08,0.48);
    tube(base,darkSteel,-15.8,0.28,shZ+0.35,0.04,0.46,0.04,6);
    tube(base,darkSteel,-13.8,0.28,shZ+0.35,0.04,0.46,0.04,6);
    // Natural multi-branch shade banyan tree on the Tong Shui Rd island beside the tram curve (24_bldg_2021_08.jpg!)
    tree(body,-7.6,0.10,40.8,7.4);
  }

  // ============================================================================
  // 7. BOUNDED STREETSCAPE & GROUND SLAB (chun-yeung-st_ground, scenery!)
  // ============================================================================
  box(ground,tarmac,0.35,-0.08,-2.8,10.50,0.16,76.4);
  box(ground,tarmac,-0.2,-0.08,38.6,48.4,0.16,8.4);
  box(ground,laneConc,16.2,-0.07,-2.2,16.4,0.14,77.2);
  box(ground,laneConc,-15.5,-0.07,-3.2,17.8,0.14,75.4);
  box(ground,walkConc,6.92,0.06,-2.2,2.68,0.16,77.2);
  box(ground,walkConc,-5.82,0.06,-3.2,1.88,0.16,75.4);
  box(ground,walkConc,-15.4,0.06,35.42,17.6,0.16,1.90);
  box(ground,kerbGrey,5.58,0.08,-2.2,0.20,0.18,77.2);
  box(ground,kerbGrey,-4.88,0.08,-3.2,0.20,0.18,75.4);
  box(ground,kerbGrey,-15.4,0.08,36.38,17.6,0.18,0.20);
  for(const ox of [1.72,1.94]){
    addPolylineRibbon(ground,yellowPaint,tramPath.slice(0,14),ox,0.10,0.012,0.014);
  }
  for(let zz=-38;zz<=24;zz+=5.2){
    box(ground,whitePaint,4.90,0.012,zz,0.12,0.014,2.4);
  }
  if(far){
    for(let i=0;i<14;i++){
      const sz=-36.5+i*4.6;
      const um=umbrellaMats[i%umbrellaMats.length];
      box(base,um,-1.85,2.42,sz,2.60,0.22,2.60);
      box(base,mingTrim,-1.85,0.65,sz,1.80,0.85,2.20);
    }
  }

  const closeCtrl=far?null:window.chunYeungDetails(kit,{
    tramGreen,tramCream,tramTeak,tramSteel,railSteel,wireSteel,
    mingWall,mingTrim,yenMint,yenBeige,yenRose,pinkTong,m1Ochre,m1Grey,
    towerWhite,gloryPeach,gloryTrim,cornerCream,darkConcrete,darkSteel,galvSteel,
    shutterGrey,acWhite,shopDark,winGlass,shopGlass,tarmac,tramBed,walkConc,
    yellowPaint,whitePaint,canopyGrey,foliageMat,warmShop,butcherGlow,fluoroTube,
    tramGlow,lampRed,awningMats,umbrellaMats,tramPath,TRAM_X,TRAM_Z,
    northShopSpecs,southShopSpecs,cornerShopSpecs,signSpecs,nightWindows,acSpecs,laundrySpecs,atlas
  });

  // Curated viewer camera presets (all strictly inside open canyon sightlines with generous headroom!)
  const views={
    tram:{target:[2.8,2.6,10.5],theta:-0.14,phi:1.50,distance:14.2,fieldOfView:52,mobile:{distance:17.5,fieldOfView:56}},
    corridor:{target:[1.6,3.4,-4.0],theta:0.01,phi:1.55,distance:37.5,fieldOfView:54,mobile:{distance:42.5,fieldOfView:58}},
    market:{target:[6.8,2.2,19.5],theta:-0.82,phi:1.52,distance:9.2,fieldOfView:54,mobile:{distance:11.2,fieldOfView:58}},
    terminus:{target:[-11.0,2.7,36.8],theta:1.50,phi:1.50,distance:14.8,fieldOfView:54,mobile:{distance:18.0,fieldOfView:58}},
    orbit:{target:[-1.0,36.0,0.0],theta:0.34,phi:1.06,span:108,frameWidth:162,mobile:{span:120,frameWidth:174}},
    roofs:{target:[-1.0,30.0,0.0],theta:-0.48,phi:0.62,span:108,frameWidth:156,mobile:{span:120,frameWidth:168}},
    night:{target:[2.4,3.1,8.5],theta:-0.08,phi:1.52,distance:19.5,fieldOfView:52,exposure:1.22,lightScale:[0.14,0.12,0.22],mobile:{distance:24.0,fieldOfView:56}}
  };

  const root=done(views);

  root.userData.setPreviewView=view=>{
    const isNight=view==="night";
    hk.strength.value=isNight?0.15:1.0;
    warmShop.emissiveIntensity=isNight?1.35:0.62;
    butcherGlow.emissiveIntensity=isNight?1.75:0.85;
    fluoroTube.emissiveIntensity=isNight?2.10:1.10;
    tramGlow.emissiveIntensity=isNight?1.85:0.82;
    lampRed.emissiveIntensity=isNight?1.55:0.52;
    closeCtrl?.setNight(isNight);
  };

  return root;
};
