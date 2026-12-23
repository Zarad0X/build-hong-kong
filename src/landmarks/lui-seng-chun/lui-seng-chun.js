// 雷生春 · Lui Seng Chun (119 Lai Chi Kok Road, Mong Kok — W. H. Bourne, 1931; HKBU 2012; Declared Monument 2022)
// Local metres with heading=149.16°, origin [114.1650446, 22.3248441]:
//   +Z faces 329.16° NNW (flat central prow & curved corner facing Lai Chi Kok Rd / Tong Mi Rd junction),
//   -Z faces 149.16° SSE (rear courtyard, 2012 external staircase/lift annex & party boundary with Lai Po Bldg),
//   -X faces 59.16° ENE (Lai Chi Kok Road 3-bay verandah facade, bearing 129.16° SE),
//   +X faces 239.16° WSW (Tong Mi Road 2-bay verandah facade & courtyard portal, bearing 169.16° SSE).
// Footprint aligned to LandsD Z19 topographic basemap, AMO Declared Monument Plan KM10792 (214 m²),
// LandsD Z20 orthophoto, and OSM way/746293594 (zero overlap with Lai Po Bldg way/746293593).
window.buildLuiSengChun=detail=>{
  const kit=window.makeLandmarkParts("lui-seng-chun",detail);
  const {T,far,hk,pi,glass,metal,mat,box,tube,beam,face,slab,edge,tree,body,base,roof,ground,done}=kit;
  const atlas=detail==="mapExterior";

  // ============================================================================
  // 1. CALIBRATED HERITAGE PALETTE (2018–2023 Wikimedia Commons photographs)
  // ============================================================================
  const creamWall=mat(0xe0d8c2,.84,.02);       // Signature 1931 warm ivory-cream stucco facade
  const creamTrim=mat(0xeae3cf,.78,.02);       // Moulded cornices, capitals, pediments & architraves
  const creamShade=mat(0xcbc2ab,.86,.02);      // Recessed panels, soffits & weathered coping edges
  const granitePier=mat(0xa89f90,.88,.02);     // 8 ground-floor square weathered granite/terrazzo columns
  const graniteBase=mat(0x80796d,.90,.02);     // Darker weathered granite column plinth bases
  const greenTerrazzo=mat(0x3a5648,.70,.05);   // Authentic green-white speckled Shanghai terrazzo shopfront piers & dado
  const darkWood=mat(0x462b1f,.76,.04);        // 1931 dark teak/mahogany doors, plank shutters, transom frames & verandah benches
  const warmWood=mat(0x6c462e,.74,.05);        // Interior herbal tea counter cabinetry & shelves
  const ironDark=metal(0x25282c,.34);          // Black wrought-iron transom grilles, accordion gates, downpipes & rear railings
  const bronzeSteel=metal(0x3d3834,.36);       // 2012 revitalisation dark-bronze steel external staircase, louvres & door frames
  const steelPole=metal(0x9ea5ad,.32);         // Street sign poles, guardrails & rooftop handrail
  const whiteFlag=mat(0xebece8,.46,.14);       // Tall tapered rooftop white metal flagpole
  const annexWall=mat(0xcfd0cc,.84,.02);       // 2012 revitalised light-grey concrete lift tower & courtyard portal wall
  const brickPaver=mat(0x9c6d5d,.90,.02);      // Red-terracotta herringbone sidewalk & covered arcade brick pavers
  const verFloor=mat(0x947364,.88,.02);        // Upper verandah muted terracotta-clay hexagonal floor tiles
  const roofTile=mat(0xa4664e,.88,.02);        // Rooftop Canton red-terracotta square clay tiles (大階磚)
  const marbleTop=mat(0x52453c,.38,.12);       // Brown veined marble herbal tea counter slab
  const bronzeUrn=metal(0x7c5e3c,.26);         // Twin double-gourd bronze herbal tea urns (雙葫蘆涼茶銅鼎)
  const creamPlaster=mat(0xf0eadb,.82,.02);    // Illuminated verandah interiors & exhibition walls
  const blindCream=mat(0xdcd4be,.88,.01);      // Subtle interior roller shades (partially lowered on select bays)
  const terracottaPot=mat(0xb25f3c,.86,.02);   // Rooftop Chinese Herbs Garden clay pots
  const herbLeaf=mat(0x3b6e35,.84,.02);        // Medicinal herb foliage in rooftop garden
  const tarmac=mat(0x565b62,.94,.01);          // Lai Chi Kok Rd & Tong Mi Rd asphalt carriageway
  const kerbStone=mat(0xa6a39a,.90,.02);       // Granite street kerb & pedestrian refuge island
  const yellowPaint=mat(0xdcb432,.72,.02);     // Yellow zebra crossing bars & single yellow roadside line
  const innerDark=mat(0x1b1f24,.95,.02);

  // Revitalised clear curved & flat verandah enclosure glass + frosted external staircase glass
  const verGlass=far
    ?glass("windows",0x243440,.34,15,3.6)
    :mat(0x96b8c9,.10,.16,{transparent:true,opacity:.26,depthWrite:false});
  const shopGlass=far
    ?glass("shops",0x22303a,.28,4,2.8)
    :mat(0xb0cdd9,.10,.12,{transparent:true,opacity:.18,depthWrite:false});
  const frostGlass=mat(0xb9c7cd,.30,.08,{transparent:true,opacity:.46,depthWrite:false});
  const winGlass=glass("windows",0x22313b,.36,15,3.2);

  // Warm interior architectural lighting (enhanced in night view!)
  const coveGlow=mat(0xf9e1ad,.34,0,{emissive:0xf4c46a,emissiveIntensity:.65});
  const shopGlow=mat(0xfbe6b8,.32,0,{emissive:0xf2be64,emissiveIntensity:.82});
  const spotLamp=mat(0xfff1cf,.24,0,{emissive:0xffd888,emissiveIntensity:.90});

  hk.masonry(granitePier,0.58,0.85,1);
  hk.masonry(kerbStone,1.0,0.5,1);

  // ============================================================================
  // 2. MASTER SURVEY GEOMETRY CONSTANTS (Exact LandsD / AMO Plan KM10792 match)
  // ============================================================================
  const A20=20*pi/180,C20=Math.cos(A20),S20=Math.sin(A20);
  const C_OUT=6.26;
  const HW=1.48;         // Flat central prow half-width (2.96 m pier-to-pier)
  const R=2.38;          // 70° curved corner arc radius (2.91 m arc length)
  const ZF=(C_OUT-HW*C20-R*(1-S20))/S20; // +9.66 m
  const ZC=ZF-R;         // +7.28 m (arc center Z)
  const LT=[-HW-R*C20,ZC+R*S20];         // [-3.72, +8.09] Lai Chi Kok tangent
  const RT=[ HW+R*C20,ZC+R*S20];         // [+3.72, +8.09] Tong Mi tangent

  const LCK_BAYS=[4.65,4.55,4.35];       // 3 straight bays on Lai Chi Kok Rd (total 13.55 m)
  const TM_BAYS=[3.30,3.45];             // 2 straight bays on Tong Mi Rd (total 6.75 m)
  const L_LCK=13.55,L_TM=6.75,D_ARC=2.68;

  // Direction vectors along straight wings (going away from prow)
  const D_LCK=[-S20,-C20],N_LCK=[-C20,S20]; // LCK SE dir & ENE outward normal
  const D_TM=[S20,-C20],N_TM=[C20,S20];     // TM SSE dir & WSW outward normal

  const lckPt=(s,off=0)=>[LT[0]+D_LCK[0]*s+N_LCK[0]*off,LT[1]+D_LCK[1]*s+N_LCK[1]*off];
  const tmPt=(s,off=0)=>[RT[0]+D_TM[0]*s+N_TM[0]*off,RT[1]+D_TM[1]*s+N_TM[1]*off];

  const LCK_END=lckPt(L_LCK,0);          // [-8.35, -4.64]
  const TM_END=tmPt(L_TM,0);             // [+6.03, +1.75]

  // Inner core boundary (offset inward D_ARC = 2.68 m)
  const C_IN=C_OUT-D_ARC;
  const ZF_IN=ZF-2.95;                   // +6.71 m
  const X_IN_PROW=(C_IN-ZF_IN*S20)/C20;  // 1.37 m
  const LCK_IN_END=lckPt(L_LCK,-D_ARC);  // [-5.83, -5.56]
  const TM_IN_END=tmPt(L_TM,-D_ARC);     // [+3.51, +0.83]

  // Rear SE party wall & Tong Mi courtyard gate corner
  const P_SE=LCK_END[0]*S20+LCK_END[1]*C20; // -7.22 m (Lai Po Bldg is at -8.18 m -> ZERO overlap!)
  const DET=C20*C20-S20*S20;
  const SE_GATE=[(C_IN*C20-P_SE*S20)/DET,(P_SE*C20-C_IN*S20)/DET]; // [+7.61, -10.45]

  // Rear recessed verandah & south kitchen turret geometry
  const C_REAR=C_OUT-7.15;
  const Q_TM=-TM_IN_END[0]*S20+TM_IN_END[1]*C20;
  const TM_RET_IN=[(Q_TM*S20-C_REAR*C20)/DET,(Q_TM*C20-C_REAR*S20)/DET]; // [+0.91, -0.11]
  const P_TURRET=P_SE+3.05;
  const TURRET_IN=[-C_REAR*C20+P_TURRET*S20,C_REAR*S20+P_TURRET*C20];    // [-0.59, -4.22]
  // Rear verandah inner wall (recessed 1.25 m behind rear verandah railing so 1/F-3/F galleries are truly open!)
  const TM_RET_WALL=[TM_RET_IN[0]-1.25*C20,TM_RET_IN[1]+1.25*S20];
  const TURRET_WALL=[TURRET_IN[0]-1.25*C20,TURRET_IN[1]+1.25*S20];
  const SE_REAR_CORNER=[LCK_END[0]+9.45*C20,LCK_END[1]-9.45*S20];

  // Storey datum elevations (sidewalk top = +0.10 m; tarmac = +0.02 m above MapLibre y=0 plane!)
  const Y0=0.10;   // Red-brick arcade & sidewalk top (8 cm kerb above tarmac!)
  const Y1=4.30;   // 1/F slab deck
  const Y2=8.05;   // 2/F slab deck
  const Y3=11.85;  // 3/F slab deck (grand overhanging cornice!)
  const Y4=15.40;  // R/F roof deck
  const Y_PARA=16.48; // Continuous curved & straight parapet top

  // Helper: sample smooth outer perimeter polyline at radial offset `dr` (+dr outward, -dr inward)
  const ARC_SEGS=far?8:16;
  function outerContour(dr=0,includeEnds=true){
    const pts=[];
    if(includeEnds) pts.push(lckPt(L_LCK,dr));
    for(let i=0;i<=ARC_SEGS;i++){
      const th=(-70+70*i/ARC_SEGS)*pi/180;
      pts.push([-HW+(R+dr)*Math.sin(th),ZC+(R+dr)*Math.cos(th)]);
    }
    for(let i=0;i<=ARC_SEGS;i++){
      const th=(70*i/ARC_SEGS)*pi/180;
      pts.push([HW+(R+dr)*Math.sin(th),ZC+(R+dr)*Math.cos(th)]);
    }
    if(includeEnds) pts.push(tmPt(L_TM,dr));
    return pts;
  }

  // Helper: extrude a smooth ribbon/band along any 2D polyline
  function contourBand(g,m,ptsIn,ptsOut,y0,y1){
    const n=ptsIn.length;
    for(let i=0;i<n-1;i++){
      const [ax,az]=ptsOut[i],[bx,bz]=ptsOut[i+1];
      const [cx,cz]=ptsIn[i+1],[dx,dz]=ptsIn[i];
      face(g,m,[ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az]);
      face(g,m,[cx,y0,cz],[dx,y0,dz],[dx,y1,dz],[cx,y1,cz]);
      face(g,m,[ax,y1,az],[bx,y1,bz],[cx,y1,cz],[dx,y1,dz]);
      face(g,m,[dx,y0,dz],[cx,y0,cz],[bx,y0,bz],[ax,y0,az]);
    }
    face(g,m,[ptsIn[0][0],y0,ptsIn[0][1]],[ptsOut[0][0],y0,ptsOut[0][1]],[ptsOut[0][0],y1,ptsOut[0][1]],[ptsIn[0][0],y1,ptsIn[0][1]]);
    face(g,m,[ptsOut[n-1][0],y0,ptsOut[n-1][1]],[ptsIn[n-1][0],y0,ptsIn[n-1][1]],[ptsIn[n-1][0],y1,ptsIn[n-1][1]],[ptsOut[n-1][0],y1,ptsOut[n-1][1]]);
  }

  function outerWithReturn(dr=0){
    const pts=outerContour(dr,true);
    pts.push([TM_IN_END[0]+D_TM[0]*dr,TM_IN_END[1]+D_TM[1]*dr]);
    return pts;
  }

  function orientedBox(g,m,x,y,z,w,h,d,rotY){
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);
    mesh.position.set(x,y,z);
    mesh.rotation.y=rotY;
    g.add(mesh);
    return mesh;
  }

  // Pier station coordinates
  const ROT_LCK=-70*pi/180,ROT_TM=70*pi/180,ROT_PROW=0;
  // All 8 real ground-floor granite columns (verified by AMO appraisal + photos!)
  const gfPiers=[
    {p:lckPt(L_LCK,0),r:ROT_LCK,tag:"lck3"},
    {p:lckPt(9.20,0), r:ROT_LCK,tag:"lck2"},
    {p:lckPt(4.65,0), r:ROT_LCK,tag:"lck1"},
    {p:lckPt(0.00,0), r:ROT_LCK,tag:"lck0"},
    {p:[-HW,ZF],      r:ROT_PROW,tag:"prowL"},
    {p:[ HW,ZF],      r:ROT_PROW,tag:"prowR"},
    {p:tmPt(0.00,0),  r:ROT_TM,tag:"tm0"},
    {p:tmPt(L_TM,0),  r:ROT_TM,tag:"tm2"},
  ];
  // All 9 upper-floor pilasters (adds Tong Mi middle pier at s=3.30 sitting on G/F transfer beam!)
  const upperPiers=[
    ...gfPiers.slice(0,7),
    {p:tmPt(TM_BAYS[0],0),r:ROT_TM,tag:"tm1"},
    gfPiers[7],
  ];

  // Registrations passed to close/details.js
  const balusterSpecs=[];
  const pierCapSpecs=[];
  const pilasterCapSpecs=[];

  // ============================================================================
  // 3. FLOOR SLABS, OVERHANGING CORNICES & SOLID MAIN BUILDING CORE
  // ============================================================================
  function upperSlabPoly(dr=0){
    const pts=outerContour(dr,true);
    pts.push([TM_IN_END[0],TM_IN_END[1]]);
    pts.push(TM_RET_IN);
    pts.push(TURRET_IN);
    pts.push([TURRET_IN[0]+3.10*C20,TURRET_IN[1]-3.10*S20]);
    pts.push(SE_REAR_CORNER);
    return pts;
  }

  // Structural floor slabs (1/F, 2/F, 3/F, R/F)
  slab(body,creamShade,upperSlabPoly(0.04),Y1-0.36,0.38);
  slab(body,creamShade,upperSlabPoly(0.04),Y2-0.30,0.32);
  slab(body,creamShade,upperSlabPoly(0.04),Y3-0.28,0.30);
  slab(body,creamShade,upperSlabPoly(0.04),Y4-0.28,0.32);

  // Subtle muted terracotta-grey hexagon verandah floors (visible through clear glass without pink bleed!)
  if(!far){
    for(const yf of [Y1+0.025,Y2+0.025,Y3+0.025]){
      slab(body,verFloor,upperSlabPoly(-0.24),yf,0.03);
    }
  }
  // Rooftop Canton red-terracotta square tile deck (19_rooftop_2021.jpg!)
  slab(roof,roofTile,upperSlabPoly(-0.22),Y4+0.04,0.04);

  // Stepped horizontal projecting cornices wrapping smoothly around the entire curved facade
  // G/F crowning cornice & entablature band
  contourBand(body,creamTrim,outerWithReturn(-0.34),outerWithReturn(0.08),Y1-0.38,Y1-0.14);
  contourBand(body,creamTrim,outerWithReturn(-0.20),outerWithReturn(0.22),Y1-0.14,Y1-0.02);
  contourBand(body,creamTrim,outerWithReturn(-0.20),outerWithReturn(0.32),Y1-0.02,Y1+0.10);

  // 1/F -> 2/F intermediate belt cornice & string course
  contourBand(body,creamTrim,outerWithReturn(-0.26),outerWithReturn(0.10),Y2-0.31,Y2-0.09);
  contourBand(body,creamTrim,outerWithReturn(-0.20),outerWithReturn(0.24),Y2-0.09,Y2+0.10);

  // 2/F -> 3/F GRAND DEEP-PROJECTING MAIN CORNICE (+0.52 m overhang!)
  contourBand(body,creamTrim,outerWithReturn(-0.36),outerWithReturn(0.14),Y3-0.29,Y3-0.13);
  contourBand(body,creamTrim,outerWithReturn(-0.26),outerWithReturn(0.34),Y3-0.13,Y3+0.01);
  contourBand(body,creamTrim,outerWithReturn(-0.22),outerWithReturn(0.52),Y3+0.01,Y3+0.17);

  // 3/F -> R/F GRAND ROOF CORNICE (+0.46 m overhang!)
  contourBand(body,creamTrim,outerWithReturn(-0.34),outerWithReturn(0.12),Y4-0.26,Y4-0.10);
  contourBand(body,creamTrim,outerWithReturn(-0.24),outerWithReturn(0.32),Y4-0.10,Y4+0.02);
  contourBand(body,creamTrim,outerWithReturn(-0.22),outerWithReturn(0.46),Y4+0.02,Y4+0.16);

  // Continuous smooth cream rooftop parapet wall & weathered coping cap
  contourBand(roof,creamWall,outerWithReturn(-0.28),outerWithReturn(0.06),Y4+0.14,Y_PARA-0.04);
  contourBand(roof,creamShade,outerWithReturn(-0.32),outerWithReturn(0.12),Y_PARA-0.04,Y_PARA+0.06);

  // 3/F SOLID LOW CREAM PARAPET WALL (NO bottle balusters on 3/F — verified 02_april2022_p2 & 26_ss2_05!)
  contourBand(body,creamWall,outerWithReturn(-0.22),outerWithReturn(0.04),Y3+0.15,Y3+0.92);
  contourBand(body,creamTrim,outerWithReturn(-0.26),outerWithReturn(0.09),Y3+0.92,Y3+1.00);

  // SE party wall edge (oriented from SE_REAR_CORNER -> LCK_END so +t points OUTWARD toward SE!)
  const seWall=edge(SE_REAR_CORNER,LCK_END);
  seWall.panel(roof,creamWall,0,Y4+0.58,-0.14,seWall.w,0.92,0.28);
  seWall.panel(roof,creamShade,0,Y4+1.08,-0.14,seWall.w+0.08,0.10,0.34);
  const rearPara=edge(TURRET_IN,TM_RET_IN);
  rearPara.panel(roof,creamWall,0,Y4+0.52,-0.14,rearPara.w+0.3,0.88,0.26);
  rearPara.panel(roof,creamShade,0,Y4+1.00,-0.14,rearPara.w+0.36,0.10,0.32);

  // ============================================================================
  // 4. EIGHT GROUND-FLOOR GRANITE COLUMNS & UPPER-FLOOR GIANT PILASTERS
  // ============================================================================
  // 4A. EXACTLY 8 Ground-Floor Square Granite Columns (seated solidly into sidewalk at y=0!)
  for(const st of gfPiers){
    const [px,pz]=st.p;
    orientedBox(base,graniteBase,px,Y0+0.14,pz,0.68,0.38,0.68,st.r);
    orientedBox(base,graniteBase,px,Y0+0.40,pz,0.63,0.16,0.63,st.r);
    orientedBox(base,granitePier,px,Y0+1.87,pz,0.58,2.78,0.58,st.r);
    if(far){
      orientedBox(base,granitePier,px,Y0+3.55,pz,0.64,0.58,0.64,st.r);
      orientedBox(base,creamTrim,px,Y0+3.78,pz,0.74,0.14,0.74,st.r);
    }else{
      pierCapSpecs.push({x:px,y:Y0+3.26,z:pz,r:st.r});
    }
  }

  // 4B. 1/F–2/F GIANT ORDER SQUARE PILASTERS (all 9 stations rising 2 full storeys!)
  for(const st of upperPiers){
    const [px,pz]=st.p;
    orientedBox(body,creamTrim,px,Y1+0.22,pz,0.62,0.32,0.54,st.r);
    orientedBox(body,creamWall,px,Y1+3.52,pz,0.56,6.68,0.48,st.r);
    if(!far){
      const dx=Math.sin(st.r)*0.245,dz=Math.cos(st.r)*0.245;
      orientedBox(body,creamShade,px+dx,Y1+3.54,pz+dz,0.32,5.90,0.025,st.r);
      orientedBox(body,creamTrim,px+dx*1.04,Y1+3.54,pz+dz*1.04,0.22,5.68,0.02,st.r);
      pilasterCapSpecs.push({x:px,y:Y1+6.86,z:pz,r:st.r});
    }else{
      orientedBox(body,creamTrim,px,Y1+7.08,pz,0.68,0.42,0.60,st.r);
    }
    // 3/F single-storey square pier
    orientedBox(body,creamWall,px,Y3+1.73,pz,0.50,3.16,0.44,st.r);
    orientedBox(body,creamTrim,px,Y3+3.19,pz,0.60,0.24,0.54,st.r);
    if(!far){
      const dx=Math.sin(st.r)*0.225,dz=Math.cos(st.r)*0.225;
      orientedBox(body,creamShade,px+dx,Y3+1.67,pz+dz,0.26,2.50,0.02,st.r);
    }
  }

  // Distant-LOD simplified prow arch pediment & twin rooftop '雷生春' pediments
  if(far){
    orientedBox(body,creamTrim,0,Y1+0.45,ZF+0.12,3.10,1.05,0.28,0);
    orientedBox(roof,creamTrim,0,Y4+1.75,ZF-0.06,3.40,1.55,0.34,0);
    const lckMid=lckPt(6.925,-0.06);
    orientedBox(roof,creamTrim,lckMid[0],Y4+1.75,lckMid[1],3.40,1.55,0.34,ROT_LCK);
  }

  // 2/F Central Flat Prow Bay dentil frieze band beneath 2/F balustrade (02_april2022_p2.jpg!)
  orientedBox(body,creamTrim,0,Y2-0.15,ZF+0.06,2.44,0.26,0.20,0);
  if(!far){
    for(let i=-10;i<=10;i++){
      orientedBox(body,creamShade,i*0.105,Y2-0.15,ZF+0.165,0.045,0.20,0.045,0);
    }
  }

  // ============================================================================
  // 5. 1/F & 2/F BOTTLE-SHAPED BALUSTRADES & REVITALISED CLEAR GLASS ENCLOSURE
  // ============================================================================
  function addStraightBalustrade(p0,p1,yFloor,count,rotY){
    const dx=p1[0]-p0[0],dz=p1[1]-p0[1],len=Math.hypot(dx,dz);
    const mx=(p0[0]+p1[0])/2,mz=(p0[1]+p1[1])/2;
    const clearLen=len-0.56;
    orientedBox(body,creamTrim,mx,yFloor+0.11,mz,clearLen,0.14,0.20,rotY);
    orientedBox(body,creamShade,mx,yFloor+0.96,mz,clearLen+0.04,0.10,0.24,rotY);
    if(far){
      orientedBox(body,creamWall,mx,yFloor+0.54,mz,clearLen,0.72,0.12,rotY);
    }else{
      for(let i=0;i<count;i++){
        const t=(i+0.5)/count;
        const margin=0.34/len;
        const s=margin+(1-2*margin)*t;
        balusterSpecs.push({x:p0[0]+dx*s,y:yFloor+0.18,z:p0[1]+dz*s,r:rotY});
      }
    }
  }

  function addCurvedBalustrade(side,yFloor,count){
    const cx=side*HW;
    const aStart=side<0?-70*pi/180:0;
    const aEnd=side<0?0:70*pi/180;
    const segs=far?6:14;
    const pIn=[],pOut=[];
    for(let i=0;i<=segs;i++){
      const t=0.06+0.88*i/segs;
      const th=aStart+(aEnd-aStart)*t;
      pIn.push([cx+(R-0.11)*Math.sin(th),ZC+(R-0.11)*Math.cos(th)]);
      pOut.push([cx+(R+0.11)*Math.sin(th),ZC+(R+0.11)*Math.cos(th)]);
    }
    contourBand(body,creamTrim,pIn,pOut,yFloor+0.04,yFloor+0.18);
    contourBand(body,creamShade,pIn,pOut,yFloor+0.91,yFloor+1.01);
    if(far){
      contourBand(body,creamWall,pIn,pOut,yFloor+0.18,yFloor+0.91);
    }else{
      for(let i=0;i<count;i++){
        const t=0.11+0.78*(i+0.5)/count;
        const th=aStart+(aEnd-aStart)*t;
        balusterSpecs.push({x:cx+R*Math.sin(th),y:yFloor+0.18,z:ZC+R*Math.cos(th),r:th});
      }
    }
  }

  for(const [yFloor,isFirst] of [[Y1,true],[Y2,false]]){
    addStraightBalustrade(lckPt(0),lckPt(4.65),yFloor,10,ROT_LCK);
    addStraightBalustrade(lckPt(4.65),lckPt(9.20),yFloor,10,ROT_LCK);
    addStraightBalustrade(lckPt(9.20),lckPt(L_LCK),yFloor,8,ROT_LCK);
    addCurvedBalustrade(-1,yFloor,9);
    addCurvedBalustrade( 1,yFloor,9);
    if(!isFirst){
      addStraightBalustrade([-HW,ZF],[HW,ZF],yFloor,9,ROT_PROW);
    }
    addStraightBalustrade(tmPt(0),tmPt(TM_BAYS[0]),yFloor,7,ROT_TM);
    addStraightBalustrade(tmPt(TM_BAYS[0]),tmPt(L_TM),yFloor,8,ROT_TM);
    addStraightBalustrade(TM_END,TM_IN_END,yFloor,6,ROT_TM+pi/2);
  }

  // 2012 Revitalised transparent curved & flat glass enclosure set cleanly behind balustrades & piers
  function addVerandahGlass(yBot,yTop){
    const gOut=outerWithReturn(-0.22);
    const gIn=outerWithReturn(-0.26);
    contourBand(body,verGlass,gIn,gOut,yBot,yTop);
    if(!far){
      contourBand(body,bronzeSteel,gIn,gOut,yBot-0.02,yBot+0.04);
      contourBand(body,bronzeSteel,gIn,gOut,yTop-0.04,yTop+0.02);
      // Hairline dark-bronze vertical glass joints along curved & straight bays (04_2018_corner & 26_ss2_05!)
      const ym=(yBot+yTop)/2,gh=yTop-yBot;
      for(const s of [1.55,3.10,6.15,7.70,10.65,12.15]){
        const p=lckPt(s,-0.24);
        orientedBox(body,bronzeSteel,p[0],ym,p[1],0.020,gh,0.032,ROT_LCK);
      }
      for(const s of [1.65,5.02]){
        const p=tmPt(s,-0.24);
        orientedBox(body,bronzeSteel,p[0],ym,p[1],0.020,gh,0.032,ROT_TM);
      }
      for(const side of [-1,1]){
        const th=side*35*pi/180;
        orientedBox(body,bronzeSteel,side*HW+(R-0.24)*Math.sin(th),ym,ZC+(R-0.24)*Math.cos(th),0.020,gh,0.032,th);
      }
      // Warm glowing interior night wash (cleanly off during day; glass stays crystal-clear at night!)
      // (Replaced milky nightWindow veil with authentic warm interior plaster/cove/uplight illumination in setPreviewView!)
    }
  }
  addVerandahGlass(Y1+0.96,Y2-0.30);
  addVerandahGlass(Y2+0.96,Y3-0.28);
  addVerandahGlass(Y3+0.98,Y4-0.28);

  // Subtle cream roller shades partially lowered on select bays (as seen in 02_april2022_p2 & 28_ss2_24!)
  if(!far){
    orientedBox(body,blindCream,-0.55,Y1+2.20,ZF-0.38,1.02,2.45,0.03,0);
    const tmShade=tmPt(5.00,-0.38);
    orientedBox(body,blindCream,tmShade[0],Y1+2.22,tmShade[1],2.40,2.35,0.03,ROT_TM);
    const lckShade=lckPt(11.38,-0.38);
    orientedBox(body,blindCream,lckShade[0],Y1+2.25,lckShade[1],3.45,2.30,0.03,ROT_LCK);
    orientedBox(body,blindCream,lckShade[0],Y2+2.25,lckShade[1],3.45,2.30,0.03,ROT_LCK);
  }

  // ============================================================================
  // 6. INNER BUILDING CORE, GROUND-FLOOR SHOPFRONT & VISIBLE VERANDAH INTERIORS
  // ============================================================================
  // Upper-floor core rooms (recessed cleanly behind BOTH street verandahs AND the 1.25 m open rear courtyard verandah!)
  const innerCorePoly=[
    LCK_IN_END,
    [-X_IN_PROW,ZF_IN],
    [ X_IN_PROW,ZF_IN],
    TM_IN_END,
    TM_RET_WALL,
    TURRET_WALL,
    [TURRET_IN[0]+3.10*C20,TURRET_IN[1]-3.10*S20],
    SE_REAR_CORNER,
  ];
  slab(body,creamPlaster,innerCorePoly,Y1,Y4-Y1);

  const prowWall=edge([-X_IN_PROW,ZF_IN],[X_IN_PROW,ZF_IN]); // +t points +Z (outward onto prow arcade)
  const lckWall=edge(LCK_IN_END,[-X_IN_PROW,ZF_IN]);         // +t points ENE (outward onto LCK arcade)
  const tmWall=edge([X_IN_PROW,ZF_IN],TM_IN_END);            // +t points WSW (outward onto TM arcade)

  // Upper-floor tall dark-brown Chinese timber French doors visible through clear revitalised glass
  function verandahDoor(e,u,yFloor,w=1.18,h=2.72){
    e.panel(body,darkWood,u,yFloor+h/2,0.03,w,h,0.06);
    e.panel(body,innerDark,u,yFloor+h*0.58,0.045,w-0.18,h*0.66,0.03);
    e.panel(body,winGlass,u,yFloor+h*0.58,0.062,w-0.20,h*0.64,0.015);
    if(!far){
      e.panel(body,darkWood,u,yFloor+h*0.58,0.072,0.055,h*0.64,0.025);
      for(let j=1;j<=3;j++) e.panel(body,darkWood,u,yFloor+h*0.26+h*0.16*j,0.072,w-0.18,0.035,0.025);
      e.panel(body,coveGlow,u,yFloor+h*0.76,0.048,w-0.28,0.16,0.01);
    }
  }
  for(const yf of [Y1,Y2,Y3]){
    verandahDoor(prowWall,0,yf,1.34,2.78);
    for(const u of [-4.6,-2.1,0.5,3.0,5.0]) verandahDoor(lckWall,u,yf,1.15,2.70);
    for(const u of [-1.8,0.3,2.2]) verandahDoor(tmWall,u,yf,1.12,2.70);
  }

  // Visible verandah interior features (coffered glowing ceilings + recessed walnut benches!)
  if(!far){
    for(const yf of [Y1,Y2,Y3]){
      const yCeil=yf+(yf===Y3?3.22:3.44);
      orientedBox(body,coveGlow,0,yCeil,ZF-1.30,2.50,0.08,1.10,0);
      for(const s of [2.3,6.8,11.2]){
        const cp=lckPt(s,-1.35);
        orientedBox(body,coveGlow,cp[0],yCeil,cp[1],3.10,0.08,1.05,ROT_LCK);
      }
      for(const s of [1.8,5.1]){
        const cp=tmPt(s,-1.35);
        orientedBox(body,coveGlow,cp[0],yCeil,cp[1],2.40,0.08,1.05,ROT_TM);
      }
      if(yf<Y3){
        for(const s of [2.3,6.8]){
          // Grounded dark-walnut verandah bench (seat + 3 floor-seated leg frames + glass-side backrest + vertical stiles!)
          const bp=lckPt(s,-1.25);
          orientedBox(body,darkWood,bp[0],yf+0.44,bp[1],2.40,0.055,0.42,ROT_LCK);
          const br=lckPt(s,-1.06); // Backrest cleanly on outer/glass edge of seat!
          orientedBox(body,darkWood,br[0],yf+0.74,br[1],2.40,0.32,0.045,ROT_LCK);
          for(const uOff of [-1.02,0.0,1.02]){
            const lp=lckPt(s+uOff,-1.25);
            const st=lckPt(s+uOff,-1.06);
            orientedBox(body,darkWood,lp[0],yf+0.23,lp[1],0.06,0.42,0.38,ROT_LCK);
            orientedBox(body,darkWood,st[0],yf+0.64,st[1],0.055,0.44,0.055,ROT_LCK);
          }
        }
      }
    }
  }

  // 6B. GROUND-FLOOR RECESSED SHOPFRONT + CRYSTAL-CLEAR HERBAL TEA COUNTER INTERIOR!
  // Inset Lai Chi Kok side by 2.40 m so the middle herbal tea hall & twin bronze urns are 100% open & unblocked!
  const gfRoomPoly=[
    [LCK_IN_END[0]+2.40*C20,LCK_IN_END[1]-2.40*S20],
    [-X_IN_PROW+1.25,ZF_IN-2.45],
    [ X_IN_PROW-0.55,ZF_IN-1.15],
    [TM_IN_END[0]-0.85*C20,TM_IN_END[1]-0.85*S20],
    TM_RET_WALL,
    TURRET_WALL,
    [TURRET_IN[0]+3.10*C20,TURRET_IN[1]-3.10*S20],
    SE_REAR_CORNER,
  ];
  slab(base,creamPlaster,gfRoomPoly,Y0,Y1-Y0-0.36);

  function gfTransomGrille(e,u,w,yBot=Y0+2.92,h=0.68){
    e.panel(base,innerDark,u,yBot+h/2,-0.04,w,h,0.08);
    e.panel(base,ironDark,u,yBot+h/2,0.02,w,0.05,0.05);
    e.panel(base,ironDark,u,yBot+0.025,0.02,w,0.05,0.05);
    e.panel(base,ironDark,u,yBot+h-0.025,0.02,w,0.05,0.05);
    if(!far){
      const nBar=Math.max(4,Math.round(w/0.38));
      for(let i=0;i<=nBar;i++){
        const ux=u-w/2+w*i/nBar;
        e.panel(base,ironDark,ux,yBot+h/2,0.025,0.032,h,0.04);
      }
      const nDiag=Math.max(3,Math.round(w/0.55));
      for(let i=0;i<nDiag;i++){
        const u0=u-w/2+w*i/nDiag,u1=u-w/2+w*(i+1)/nDiag;
        const pA=e.pt(u0,yBot+0.04,0.028),pB=e.pt(u1,yBot+h-0.04,0.028);
        const pC=e.pt(u1,yBot+0.04,0.028),pD=e.pt(u0,yBot+h-0.04,0.028);
        beam(base,ironDark,pA,pB,0.022,0.022);
        beam(base,ironDark,pC,pD,0.022,0.022);
      }
    }
  }

  // (i) NNW Flat Prow G/F Shopfront Wall
  prowWall.panel(base,creamWall,0,Y0+3.26,-0.06,prowWall.w+0.12,1.16,0.20);
  prowWall.panel(base,creamTrim,0,Y0+2.80,0.06,prowWall.w+0.20,0.16,0.22);
  for(const s of [-1,1]){
    prowWall.panel(base,greenTerrazzo,s*1.04,Y0+1.36,0.01,0.68,2.72,0.24);
  }
  prowWall.panel(base,darkWood,0,Y0+1.34,-0.16,1.44,2.68,0.10);
  if(!far){
    for(const s of [-1,1]){
      prowWall.panel(base,warmWood,s*0.34,Y0+1.76,-0.10,0.46,1.18,0.04);
      prowWall.panel(base,warmWood,s*0.34,Y0+0.66,-0.10,0.46,0.72,0.04);
    }
    prowWall.panel(base,bronzeUrn,0.08,Y0+1.22,-0.08,0.03,0.24,0.05);
    prowWall.panel(base,bronzeUrn,-0.08,Y0+1.22,-0.08,0.03,0.24,0.05);
  }
  gfTransomGrille(prowWall,0,1.56);

  // (ii) Lai Chi Kok Road G/F Shopfront Wall (3 authentic bays from SE u=-6.53 to NW u=+6.53!)
  lckWall.panel(base,creamWall,0,Y0+3.30,-0.06,lckWall.w+0.1,1.10,0.20);
  lckWall.panel(base,creamTrim,0,Y0+2.80,0.06,lckWall.w+0.16,0.16,0.24);
  for(const [uP,wP] of [[-6.15,0.84],[-2.68,0.92],[1.78,0.96],[6.12,0.88]]){
    lckWall.panel(base,greenTerrazzo,uP,Y0+1.36,0.01,wP,2.72,0.24);
  }

  // Bay 1 (NW, center +3.97): 1931 preserved timber plank shutters + black diamond accordion gate!
  lckWall.panel(base,greenTerrazzo,3.97,Y0+0.28,0.01,3.44,0.56,0.22);
  lckWall.panel(base,darkWood,3.97,Y0+1.62,-0.02,3.42,2.14,0.10);
  lckWall.panel(base,creamPlaster,3.97,Y0+1.55,-0.58,1.50,1.88,0.08);
  lckWall.panel(base,shopGlow,3.97,Y0+2.40,-0.34,1.30,0.12,0.18);
  lckWall.panel(base,shopGlass,3.97,Y0+1.55,-0.04,1.42,1.84,0.02);
  if(!far){
    for(const s of [-1,1]){
      for(let k=0;k<3;k++) lckWall.panel(base,warmWood,3.97+s*(0.88+k*0.26),Y0+1.55,0.035,0.22,1.88,0.02);
    }
    lckWall.panel(base,darkWood,3.97,Y0+0.82,0.055,3.25,0.06,0.04);
    for(let i=0;i<6;i++){
      const u0=3.30+i*0.26,u1=u0+0.26;
      lckWall.panel(base,ironDark,u0,Y0+1.55,0.02,0.024,1.82,0.03);
      beam(base,ironDark,lckWall.pt(u0,Y0+0.68,0.025),lckWall.pt(u1,Y0+2.42,0.025),0.018,0.018);
      beam(base,ironDark,lckWall.pt(u1,Y0+0.68,0.025),lckWall.pt(u0,Y0+2.42,0.025),0.018,0.018);
    }
  }
  gfTransomGrille(lckWall,3.97,3.30);

  // Bay 2 (Middle, center -0.46): HKBU Main Entrance & Visible Herbal Tea Hall + Counter + Twin Urns!
  lckWall.panel(base,creamPlaster,-0.46,Y0+1.45,-2.28,3.60,2.90,0.12);     // interior back wall
  lckWall.panel(base,creamPlaster,-2.24,Y0+1.45,-1.14,0.10,2.90,2.28);     // interior left partition
  lckWall.panel(base,creamPlaster, 1.32,Y0+1.45,-1.14,0.10,2.90,2.28);     // interior right partition
  lckWall.panel(base,roofTile,-0.46,Y0+0.04,-1.14,3.60,0.08,2.28);         // warm red-diamond interior floor
  lckWall.panel(base,creamPlaster,-0.46,Y0+2.85,-1.14,3.60,0.12,2.28);     // interior ceiling
  lckWall.panel(base,shopGlow,-0.46,Y0+2.74,-1.05,2.80,0.08,0.65);         // warm interior ceiling glow
  // Herbal tea counter cabinet + brown veined marble counter slab (twin Blender bronze urns sit at y = Y0+1.02!)
  lckWall.panel(base,warmWood,-0.46,Y0+0.50,-1.16,2.55,0.92,0.72);
  lckWall.panel(base,marbleTop,-0.46,Y0+0.99,-1.16,2.64,0.07,0.80);
  // Dark-bronze 4-panel glass entrance frame + clear transparent glass doors
  lckWall.panel(base,shopGlass,-0.46,Y0+1.36,0.00,3.44,2.68,0.025);
  for(const uM of [-2.18,-1.32,-0.48,-0.44,0.40,1.26]){
    lckWall.panel(base,bronzeSteel,uM,Y0+1.36,0.02,0.065,2.72,0.08);
  }
  lckWall.panel(base,bronzeSteel,-0.46,Y0+2.68,0.02,3.52,0.08,0.09);
  lckWall.panel(base,bronzeSteel,-0.46,Y0+0.06,0.02,3.52,0.09,0.09);
  lckWall.panel(base,yellowPaint,-0.46,Y0+0.02,0.14,3.48,0.025,0.12);
  gfTransomGrille(lckWall,-0.46,3.40);

  // Bay 3 (SE, center -4.44): Apothecary display cabinet ('百子櫃 雷生春堂') + side glazed entrance
  lckWall.panel(base,creamPlaster,-4.44,Y0+1.36,-0.78,2.58,2.72,0.10);
  lckWall.panel(base,shopGlass,-4.44,Y0+1.36,0.00,2.54,2.68,0.025);
  for(const uM of [-5.70,-4.48,-3.18]){
    lckWall.panel(base,bronzeSteel,uM,Y0+1.36,0.02,0.065,2.72,0.08);
  }
  gfTransomGrille(lckWall,-4.44,2.50);

  // (iii) Tong Mi Road G/F Shopfront Wall
  tmWall.panel(base,creamWall,0,Y0+3.30,-0.06,tmWall.w+0.1,1.10,0.20);
  tmWall.panel(base,creamTrim,0,Y0+2.80,0.06,tmWall.w+0.16,0.16,0.24);
  tmWall.panel(base,greenTerrazzo,0,Y0+0.52,0.01,tmWall.w,1.04,0.22);
  for(const uP of [-2.88,1.52,2.92]){
    tmWall.panel(base,greenTerrazzo,uP,Y0+1.36,0.01,0.52,2.72,0.24);
  }
  if(!far){
    for(const uD of [-1.85,-0.75,0.35]){
      tmWall.panel(base,creamTrim,uD,Y0+0.46,0.125,0.82,0.54,0.02);
      tmWall.panel(base,roofTile,uD,Y0+0.46,0.138,0.72,0.44,0.02);
    }
  }
  tmWall.panel(base,darkWood,-0.75,Y0+1.88,-0.02,3.60,1.68,0.12);
  tmWall.panel(base,winGlass,-0.75,Y0+1.88,0.045,3.32,1.46,0.02);
  if(!far){
    for(let i=-3;i<=3;i++) tmWall.panel(base,darkWood,-0.75+i*0.48,Y0+1.88,0.06,0.045,1.48,0.04);
    for(const yy of [Y0+1.45,Y0+1.88,Y0+2.30]) tmWall.panel(base,darkWood,-0.75,yy,0.06,3.36,0.04,0.04);
  }
  tmWall.panel(base,darkWood,2.22,Y0+1.34,-0.04,0.96,2.68,0.10);
  gfTransomGrille(tmWall,-0.75,3.55);
  gfTransomGrille(tmWall,2.22,0.94);

  // ============================================================================
  // 7. REAR COURTYARD VERANDAHS, 2012 STEEL-GLASS STAIRCASE & LIFT TOWER
  // ============================================================================
  // 7A. Historic 1931 Rear Concave Open Verandahs (recessed 1.25 m deep open balconies! Verified 28_ss2_24 & 37_lsc1!)
  const rearFace=edge(TM_RET_IN,TURRET_IN);
  for(const [idx,yf] of [[0,Y0],[1,Y1],[2,Y2],[3,Y3]]){
    const hF=idx===0?Y1-Y0:idx===3?Y4-Y3:3.75;
    rearFace.panel(body,creamWall,0,yf+hF/2,-1.22,rearFace.w+0.35,hF,0.22);
    for(const uD of [-1.05,1.05]){
      if(idx===0){
        rearFace.panel(body,darkWood,uD,yf+1.85,-1.08,1.26,1.24,0.08);
        rearFace.panel(body,winGlass,uD,yf+1.85,-1.03,1.12,1.08,0.02);
      }else{
        rearFace.panel(body,darkWood,uD,yf+1.45,-1.08,1.12,2.76,0.08);
        rearFace.panel(body,winGlass,uD,yf+1.65,-1.03,0.92,2.10,0.02);
      }
    }
    if(idx>0){
      rearFace.panel(body,creamTrim,0,yf-0.12,-0.55,rearFace.w+0.3,0.24,1.35);
      for(const uC of [-rearFace.w/2+0.18,0,rearFace.w/2-0.18]){
        rearFace.panel(body,creamTrim,uC,yf+hF/2,0.04,0.22,hF,0.22);
      }
      rearFace.panel(body,darkWood,0,yf+0.96,0.06,rearFace.w-0.1,0.06,0.08);
      rearFace.panel(body,ironDark,0,yf+0.82,0.06,rearFace.w-0.1,0.035,0.04);
      rearFace.panel(body,ironDark,0,yf+0.12,0.06,rearFace.w-0.1,0.035,0.04);
      if(!far){
        const nP=Math.round(rearFace.w/0.22);
        for(let i=0;i<=nP;i++){
          const up=-rearFace.w/2+0.12+(rearFace.w-0.24)*i/nP;
          rearFace.panel(body,ironDark,up,yf+0.50,0.06,0.022,0.82,0.022);
        }
        for(const uL of [-1.05,1.05]){
          rearFace.panel(body,spotLamp,uL,yf+hF-0.18,-0.52,0.22,0.06,0.22);
        }
      }
    }
  }

  // 7B. SE Party Wall & Historic Rear Kitchen Turret (outward +t faces SE!)
  seWall.panel(body,creamWall,0,Y0+(Y4-Y0)/2,-0.14,seWall.w,Y4-Y0,0.26);
  if(!far){
    for(const yf of [Y1,Y2,Y3,Y4]){
      seWall.panel(body,creamTrim,0,yf-0.10,0.02,seWall.w+0.08,0.16,0.12);
    }
    for(const yf of [Y1,Y2,Y3]){
      for(const uW of [-1.6,1.4]){
        seWall.panel(body,darkWood,uW,yf+1.85,0.02,0.92,1.35,0.08);
        seWall.panel(body,winGlass,uW,yf+1.85,0.065,0.78,1.20,0.02);
      }
    }
  }

  // 7C. 2012 HKBU REVITALISATION LIFT TOWER & CANTILEVERED BRONZE-STEEL + FROSTED-GLASS ZIGZAG STAIRCASE!
  // Verified from 18_px3_20.jpg, 28_ss2_24.jpg, 30_ss2_37.jpg & 34_ss2_07.jpg!
  // Tucked cleanly inside the rear courtyard BEHIND the portal wall & trees (zero sign clipping!)
  const annexWallEdge=edge(
    [SE_GATE[0]-4.6*C20,SE_GATE[1]+4.6*S20],
    [SE_GATE[0]-0.25*C20,SE_GATE[1]+0.25*S20]
  );
  // Light-grey lift shaft rising along SE party boundary (seated solidly down to y=0.0!)
  annexWallEdge.panel(body,annexWall,0.72,8.80,0.95,2.70,17.60,1.90);
  annexWallEdge.panel(body,bronzeSteel,0.72,Y0+17.56,0.95,2.80,0.14,2.00);
  // Glazed lift lobby windows facing courtyard (+t) on G/F–3/F
  for(const yf of [Y0+1.6,Y1+1.8,Y2+1.8,Y3+1.8]){
    annexWallEdge.panel(body,bronzeSteel,0.72,yf,1.91,1.65,2.05,0.08);
    annexWallEdge.panel(body,frostGlass,0.72,yf,1.94,1.52,1.90,0.03);
  }
  // 2012 cantilevered bronze-steel & frosted-glass zigzag external fire staircase (4 tiers, cleanly clear of portal wall!)
  for(let lvl=0;lvl<4;lvl++){
    const yb=lvl===0?Y0:[Y1,Y2,Y3][lvl-1];
    const yt=[Y1,Y2,Y3,Y4][lvl];
    const ym=(yb+yt)/2;
    annexWallEdge.panel(body,bronzeSteel,-1.45,yt-0.14,1.65,2.45,0.26,1.65);
    annexWallEdge.panel(body,bronzeSteel,-0.15,ym-0.12,2.25,1.65,0.22,1.25);
    annexWallEdge.panel(body,frostGlass,-1.45,yt+0.55,2.46,2.40,1.10,0.04);
    annexWallEdge.panel(body,bronzeSteel,-1.45,yt+1.10,2.46,2.46,0.06,0.07);
    annexWallEdge.panel(body,frostGlass,-0.15,ym+0.55,2.86,1.60,1.08,0.04);
    annexWallEdge.panel(body,bronzeSteel,-0.15,ym+1.08,2.86,1.66,0.06,0.07);
    annexWallEdge.panel(body,frostGlass, 0.66,ym+0.55,2.22,0.04,1.08,1.22);
    annexWallEdge.panel(body,bronzeSteel, 0.66,ym+1.08,2.22,0.07,0.06,1.28);
    const pA=annexWallEdge.pt(-1.30,yb+0.10,1.60);
    const pB=annexWallEdge.pt(-0.20,ym-0.10,2.22);
    const pC=annexWallEdge.pt(-1.30,yt-0.10,1.60);
    beam(body,bronzeSteel,pA,pB,0.86,0.20);
    beam(body,bronzeSteel,pB,pC,0.86,0.20);
    if(!far){
      annexWallEdge.panel(body,spotLamp,-0.15,ym-0.24,2.25,0.24,0.04,0.24);
      annexWallEdge.panel(body,spotLamp,-1.45,yt-0.28,1.65,0.24,0.04,0.24);
    }
  }

  // 7D. Tong Mi Road Rear Courtyard Boundary Fence, HKBU Entrance Portal Wall & Two Real Trees!
  const gateEdge=edge(TM_IN_END,SE_GATE); // +t faces WSW onto Tong Mi sidewalk!
  const fHalf=gateEdge.w*0.48;
  gateEdge.panel(base,annexWall,-gateEdge.w/2+fHalf/2,Y0+0.16,0.0,fHalf,0.32,0.24);
  gateEdge.panel(base,bronzeSteel,-gateEdge.w/2+fHalf/2,Y0+2.72,0.0,fHalf,0.14,0.18);
  gateEdge.panel(base,bronzeSteel,-gateEdge.w/2+fHalf/2,Y0+0.34,0.0,fHalf,0.06,0.10);
  if(!far){
    const nBars=Math.round(fHalf/0.16);
    for(let i=0;i<=nBars;i++){
      const ub=-gateEdge.w/2+0.08+(fHalf-0.16)*i/nBars;
      gateEdge.panel(base,bronzeSteel,ub,Y0+1.52,0.0,0.03,2.34,0.03);
    }
  }
  const pW=gateEdge.w-fHalf;
  const pCenter=gateEdge.w/2-pW/2;
  gateEdge.panel(base,annexWall,pCenter,Y0+2.54,0.0,pW,0.82,0.28);
  gateEdge.panel(base,annexWall,pCenter-pW/2+0.34,Y0+1.08,0.0,0.68,2.16,0.28);
  gateEdge.panel(base,annexWall,pCenter+pW/2-1.15,Y0+1.08,0.0,2.30,2.16,0.28);
  gateEdge.panel(base,bronzeSteel,pCenter-0.46,Y0+1.08,-0.04,1.65,0.05,0.05);
  if(!far){
    for(let i=0;i<=10;i++){
      gateEdge.panel(base,bronzeSteel,pCenter-1.26+i*0.16,Y0+1.08,-0.04,0.025,2.10,0.025);
    }
  }
  // Two real lush broadleaf courtyard trees inside rear garden (verified 18_px3_20, 28_ss2_24 & 30_ss2_37!)
  const tree1=gateEdge.pt(-gateEdge.w*0.24,Y0,-1.35);
  const tree2=gateEdge.pt( gateEdge.w*0.16,Y0,-1.25);
  tree(ground,tree1[0],Y0,tree1[2],6.6);
  tree(ground,tree2[0],Y0,tree2[2],5.9);

  // ============================================================================
  // 8. ROOFTOP HERBS GARDEN, FLAGPOLE, STAIRHOUSE, LOUVRE SCREEN & 3-FLUE CHIMNEY
  // ============================================================================
  // 8A. Iconic Tall Tapered White Metal Flagpole behind NNW prow pediment (01_june2023 & 20_flagpole_2021!)
  // NOTE: tube(g, m, x, yCenter, z, rBot, height, rTop, segs)!
  const FLAG_H=5.10,FLAG_Z=ZF-1.30;
  box(roof,creamShade,0,Y4+0.26,FLAG_Z,0.44,0.42,0.44);
  tube(roof,whiteFlag,0,Y4+0.08+FLAG_H/2,FLAG_Z,0.072,FLAG_H,0.034,12);
  const ball=new T.Mesh(new T.SphereGeometry(0.082,12,10),whiteFlag);
  ball.position.set(0,Y4+0.08+FLAG_H+0.06,FLAG_Z);
  roof.add(ball);

  // 8B. Cream Rooftop Staircase Penthouse (19_rooftop_2021.jpg!)
  const stHouseC=lckPt(8.2,-4.45);
  orientedBox(roof,creamWall,stHouseC[0],Y4+1.22,stHouseC[1],4.20,2.44,2.80,ROT_LCK);
  orientedBox(roof,creamTrim,stHouseC[0],Y4+2.50,stHouseC[1],4.42,0.16,3.02,ROT_LCK);

  // 8C. Dark-Bronze Slatted Mechanical / Solar / Fire-Water-Tank Louvre Screen (19_rooftop_2021 & 28_ss2_24!)
  const louvreC=lckPt(4.8,-2.15);
  orientedBox(roof,bronzeSteel,louvreC[0],Y4+1.02,louvreC[1],5.20,2.04,1.90,ROT_LCK);
  const rearPlantC=lckPt(10.8,-5.45);
  orientedBox(roof,bronzeSteel,rearPlantC[0],Y4+1.65,rearPlantC[1],3.40,3.20,2.45,ROT_LCK);
  if(!far){
    for(let k=0;k<9;k++){
      orientedBox(roof,ironDark,louvreC[0],Y4+0.22+k*0.21,louvreC[1],5.28,0.04,1.98,ROT_LCK);
    }
  }

  // 8D. Historic 3-Flue Cantonese Rooftop Kitchen Chimney at SE rear corner (21_chimney_2021.jpg!)
  const chimC=lckPt(12.2,-3.20);
  orientedBox(roof,creamWall,chimC[0],Y4+0.78,chimC[1],1.22,1.56,0.56,ROT_LCK);
  orientedBox(roof,creamTrim,chimC[0],Y4+1.58,chimC[1],1.34,0.12,0.68,ROT_LCK);
  orientedBox(roof,creamWall,chimC[0],Y4+1.90,chimC[1],1.18,0.52,0.50,ROT_LCK);
  orientedBox(roof,creamTrim,chimC[0],Y4+2.20,chimC[1],1.34,0.14,0.68,ROT_LCK);
  if(!far){
    for(const o of [-0.34,0,0.34]){
      const fx=chimC[0]+D_LCK[0]*o,fz=chimC[1]+D_LCK[1]*o;
      orientedBox(roof,innerDark,fx,Y4+1.90,fz,0.20,0.32,0.54,ROT_LCK);
    }
  }

  // 8E. Rooftop Chinese Herbs Garden (中草藥園圃) — terracotta herb pots & safety rails (19_rooftop_2021.jpg!)
  if(!far){
    const potPts=[
      [0.0,ZF-2.3],[-1.5,ZF-2.6],[1.5,ZF-2.6],
      [-0.8,5.4],[1.2,4.8],[2.4,3.1],[1.8,1.5],
      [-1.8,3.6],[-2.6,1.6],[0.6,2.8],[-0.6,0.6]
    ];
    for(const [px,pz] of potPts){
      tube(roof,terracottaPot,px,Y4+0.08+0.18,pz,0.16,0.36,0.23,10);
      const bush=new T.Mesh(new T.DodecahedronGeometry(0.32,0),herbLeaf);
      bush.position.set(px,Y4+0.58,pz);
      bush.scale.set(1.05,0.90,1.05);
      roof.add(bush);
    }
    // Rooftop metal safety guardrail along the Herbs Garden walkway (19_rooftop_2021.jpg!)
    const railP0=lckPt(1.8,-3.3),railP1=lckPt(6.5,-3.3);
    beam(roof,steelPole,[railP0[0],Y4+1.05,railP0[1]],[railP1[0],Y4+1.05,railP1[1]],0.04,0.04);
    beam(roof,steelPole,[railP0[0],Y4+0.56,railP0[1]],[railP1[0],Y4+0.56,railP1[1]],0.03,0.03);
    for(let i=0;i<=3;i++){
      const rp=lckPt(1.8+4.7*i/3,-3.3);
      tube(roof,steelPole,rp[0],Y4+0.55,rp[1],0.025,1.04,0.025,6);
    }
  }

  // ============================================================================
  // 9. GROUND, RED-BRICK ARCADE PAVEMENT, STREET JUNCTION & ZEBRA CROSSINGS (scenery!)
  // ============================================================================
  // Tight tarmac road apron raised cleanly above MapLibre y=0 (top at y=+0.02 m, zero z-fighting!)
  const tarmacPoly=[
    lckPt(L_LCK,2.6),
    lckPt(-3.6,2.6),
    [0,ZF+6.0],
    tmPt(-3.4,2.6),
    [SE_GATE[0]+2.6*C20,SE_GATE[1]+2.6*S20],
    [LCK_END[0]+9.6*C20,LCK_END[1]-9.6*S20],
  ];
  slab(ground,tarmac,tarmacPoly,-0.08,0.10); // top = +0.02 m

  // Raised triangular pedestrian sidewalk island + red-brick arcade pavement + rear courtyard (top = Y0 = +0.10 m!)
  // Extended slightly at SE corner so the entire 2012 lift shaft base sits 100% solidly inside the kerb!
  const islandPoly=[
    lckPt(L_LCK,0.42),
    ...outerContour(0.42,false),
    tmPt(L_TM,0.42),
    [SE_GATE[0]+1.15*C20,SE_GATE[1]+1.15*S20],
    [SE_REAR_CORNER[0]+0.25*S20,SE_REAR_CORNER[1]+0.25*C20],
  ];
  slab(ground,kerbStone,islandPoly,0.00,0.085);
  slab(ground,brickPaver,islandPoly,0.082,0.020); // crisp red-terracotta brick sidewalk at y=+0.102 m!

  // Pointed triangular pedestrian refuge nose extending NNW into the Lai Chi Kok Rd / Tong Mi Rd junction
  const nosePoly=[
    [-2.45,ZF+0.25],
    [ 0.00,ZF+5.05],
    [ 2.45,ZF+0.25],
  ];
  slab(ground,kerbStone,nosePoly,0.00,0.085);
  slab(ground,brickPaver,[[-2.05,ZF+0.35],[0.0,ZF+4.60],[2.05,ZF+0.35]],0.082,0.020);

  // Iconic Hong Kong yellow pedestrian crossing stripes & single yellow kerb lines (at y=+0.028 m above tarmac!)
  if(!far){
    for(let i=0;i<5;i++){
      const zS=ZF+0.55+i*0.80;
      orientedBox(ground,yellowPaint, 3.25+i*0.16,0.028,zS-1.3,1.85,0.014,0.40,ROT_TM);
      orientedBox(ground,yellowPaint,-3.25-i*0.16,0.028,zS-1.3,1.85,0.014,0.40,ROT_LCK);
    }
    const lckCurb=edge(lckPt(L_LCK,0.72),lckPt(-0.6,0.72));
    lckCurb.panel(ground,yellowPaint,0,0.028,0,lckCurb.w,0.014,0.12);
    const tmCurb=edge(tmPt(-0.6,0.72),tmPt(L_TM+5.2,0.72));
    tmCurb.panel(ground,yellowPaint,0,0.028,0,tmCurb.w,0.014,0.12);
  }

  // ============================================================================
  // 10. CLOSE-DETAIL ASSEMBLY (mapExterior & viewer ONLY — NEVER in distant "map"!)
  // ============================================================================
  const closeCtrl=far?null:window.luiSengChunDetails(kit,{
    creamWall,creamTrim,creamShade,granitePier,graniteBase,greenTerrazzo,
    darkWood,warmWood,ironDark,bronzeSteel,steelPole,annexWall,brickPaver,
    verFloor,roofTile,bronzeUrn,creamPlaster,yellowPaint,innerDark,
    coveGlow,shopGlow,spotLamp,
    A20,C20,S20,HW,R,ZF,ZC,L_LCK,L_TM,D_ARC,ROT_LCK,ROT_TM,ROT_PROW,
    Y0,Y1,Y2,Y3,Y4,Y_PARA,
    lckPt,tmPt,LCK_END,TM_END,TM_IN_END,SE_GATE,
    prowWall,lckWall,tmWall,gateEdge,annexWallEdge,
    balusterSpecs,pierCapSpecs,pilasterCapSpecs,atlas
  });

  // Curated viewer camera presets showcasing every signature angle & heritage component (zero edge clipping!)
  const views={
    orbit:{target:[-0.3,9.6,0.2],theta:-0.35,phi:1.14,span:30,frameWidth:44,mobile:{span:36,frameWidth:50}},
    prow:{target:[0.0,10.0,4.6],theta:0.06,phi:1.42,distance:28.2,fieldOfView:48,mobile:{distance:33.5,fieldOfView:54}},
    laichikok:{target:[-3.4,9.6,1.2],theta:-1.14,phi:1.42,distance:27.0,fieldOfView:50,mobile:{distance:32.5,fieldOfView:55}},
    tongmi:{target:[3.2,9.5,-2.0],theta:1.28,phi:1.40,distance:26.5,fieldOfView:52,mobile:{distance:31.5,fieldOfView:56}},
    shopfront:{target:[-2.8,2.1,2.5],theta:-1.12,phi:1.49,distance:8.4,fieldOfView:52,mobile:{distance:10.5,fieldOfView:56}},
    balcony:{target:[0.2,10.0,7.4],theta:-0.42,phi:1.38,distance:13.2,fieldOfView:48,mobile:{distance:16.2,fieldOfView:54}},
    rooftop:{target:[-0.5,14.8,0.4],theta:-0.52,phi:0.58,span:29,frameWidth:40,mobile:{span:35,frameWidth:46}},
    night:{target:[0.0,9.9,3.8],theta:-0.32,phi:1.40,distance:29.2,fieldOfView:50,exposure:1.36,lightScale:[0.16,0.14,0.24],mobile:{distance:34.5,fieldOfView:55}}
  };

  const root=done(views);

  root.userData.setPreviewView=view=>{
    const isNight=view==="night";
    hk.strength.value=isNight?0.12:1.0;
    // Authentic warm amber interior glow inside verandahs & G/F herbal tea hall while keeping glass crystal clear!
    creamPlaster.emissive.setHex(isNight?0xffb547:0x000000);
    creamPlaster.emissiveIntensity=isNight?0.78:0.0;
    verFloor.emissive.setHex(isNight?0xc47328:0x000000);
    verFloor.emissiveIntensity=isNight?0.26:0.0;
    verGlass.color.setHex(isNight?0xe8d5b8:0x96b8c9);
    verGlass.opacity=isNight?0.16:0.26;
    verGlass.needsUpdate=true;
    shopGlass.color.setHex(isNight?0xf0dbb8:0xb0cdd9);
    shopGlass.opacity=isNight?0.12:0.18;
    shopGlass.needsUpdate=true;
    coveGlow.emissive.setHex(isNight?0xffc65c:0xf4c46a);
    coveGlow.emissiveIntensity=isNight?3.20:0.65;
    shopGlow.emissive.setHex(isNight?0xffba48:0xf2be64);
    shopGlow.emissiveIntensity=isNight?3.50:0.82;
    spotLamp.emissive.setHex(isNight?0xffd278:0xffd888);
    spotLamp.emissiveIntensity=isNight?3.80:0.90;
    closeCtrl?.setNight(isNight);
  };

  return root;
};
