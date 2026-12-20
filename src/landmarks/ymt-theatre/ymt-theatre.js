// 油麻地戲院及紅磚屋 · Yau Ma Tei Theatre & Red Brick Building (6 Waterloo Rd, 1930 / 344 Shanghai St, 1895)
// Local metres with heading=169.47°: +Z faces 349.47° NNW onto Waterloo Road (Theatre front facade),
// +X faces 259.47° WSW onto Reclamation Street, -X faces 79.47° ENE across Shanghai Street to the Red Brick Building,
// and -Z faces 169.47° SSE onto Shek Lung Street.
// Footprints derived from OSM ways 446811353, 694530940, 694530941 and HK LandsD Z20 orthophoto.
window.buildYmtTheatre=detail=>{
  const kit=window.makeLandmarkParts("ymt-theatre",detail);
  const {T,far,hk,pi,glass,metal,mat,emit,box,tube,beam,face,slab,edge,body,base,roof,ground,done}=kit;

  // Palette calibrated to 2012-2024 daylight photos (04/05/08/13/14/15/22/23/24/26/27/30)
  const stucco=mat(0xddd6c6,.86,.02);
  const stuccoTrim=mat(0xe7e1d4,.80,.02);
  const stuccoShade=mat(0xc3bba9,.88,.02);
  const plinth=mat(0x4c5055,.84,.04);
  const darkRoof=mat(0x272c31,.82,.06);
  const roofRib=mat(0x1f2429,.86,.08);
  const flatRoof=mat(0xb8b5ac,.92,.02);
  const darkMetal=metal(0x252a30,.30);
  const louverDark=mat(0x1a1e22,.74,.14);
  const bronzeMetal=metal(0x523f2a,.42);
  const whiteSteel=metal(0xe3e5e6,.32);
  const stainless=metal(0xcfd5da,.56);
  const doorGlass=far?glass("doors",0x1c2832,.36,5,2.4):mat(0x1e2c36,.22,.18,{transparent:true,opacity:.54,depthWrite:false});
  const canopyGlass=mat(0x9fb8c4,.16,.12,{transparent:true,opacity:.48,depthWrite:false});
  const rearGlass=glass("rearGable",0x7c8a92,.14,8,2.8);
  const innerDark=mat(0x14191e,.95,.02);
  const warmGlow=mat(0xf5dba4,.42,0,{emissive:0xf0be6e,emissiveIntensity:.62});

  // Red Brick Building 1895 palette (warm Victorian fair-faced red clay brick, dressed HK granite,
  // bright terracotta barrel tiles, weathered slate-grey cast iron, deep heritage-green shutters)
  const redBrick=mat(0xa85239,.88,.02);
  const redBrickDark=mat(0x883e2b,.90,.02);
  const granite=mat(0xb8b5ab,.82,.02);
  const terraRoof=mat(0x9e3f32,.84,.03);
  const terraRidge=mat(0x843328,.88,.03);
  const castIron=metal(0x5d6970,.34);
  const shutterDark=mat(0x232d29,.76,.05);
  const woodWhite=mat(0xdedcd3,.72,.02);
  const woodDoor=mat(0x2a2f2e,.78,.04);
  const ironRail=metal(0x3f524d,.32);
  const brickWinGlass=glass("brickWin",0x21303a,.46,8,2.2);

  // Streetscape & paving materials (calibrated to dark weathered HK asphalt & muted granite on map/viewer)
  const plazaPave=mat(0x787b7e,.92,.01);
  const redPave=mat(0x965746,.92,.01);
  const asphalt=mat(0x4a4f54,.95,.01);
  const concreteRd=mat(0x50555b,.94,.01);
  const curbGrey=mat(0x8a8d90,.88,.02);
  const rearSteel=metal(0x5c646c,.32);

  hk.masonry(plazaPave,.9,.9,1);
  hk.masonry(flatRoof,1.8,1.8,1);

  // Exact OSM-aligned site coordinates
  const T_CX=21.45, T_HW=9.02;                   // Theatre X in [12.43 .. 30.47] (18.04 m)
  const T_ZN=23.40, T_ZS=-21.40;                 // Theatre Z in [-21.40 .. 23.40] (44.80 m)
  const T_FOYER_Z=17.20;                         // North foyer block Z in [17.20 .. 23.40] (6.20 m)
  const T_BACK_Z=-16.00;                         // Main auditorium Z in [-16.00 .. 17.20] (33.20 m = 8 x 4.15 m)
  const T_EAVE=7.25, T_RIDGE=12.05;              // Auditorium eaves & 28 deg gable ridge calibrated to 04 & 08

  const R_CX=-22.62, R_HW=4.62;                  // Red Brick Building X in [-27.24 .. -18.00] (9.24 m)
  const R_ZN=-10.66, R_ZS=-22.98;                // Red Brick Building Z in [-22.98 .. -10.66] (12.32 m)
  const R_GF=3.65, R_EAVE=7.15, R_RIDGE=9.75;    // 2-storey Victorian office heights
  const R_VER_D=2.05;                            // 1/F open verandah depth along Shanghai St (X = -20.05..-18.00)

  // Key edge helpers (outward +t faces away from each building)
  const tFront=edge([T_CX-T_HW,T_ZN],[T_CX+T_HW,T_ZN]);     // Waterloo Rd (+Z)
  const tWest=edge([T_CX+T_HW,T_ZN],[T_CX+T_HW,T_ZS]);      // Reclamation St (+X)
  const tEast=edge([T_CX-T_HW,T_ZS],[T_CX-T_HW,T_ZN]);      // East side (-X)
  const tSouth=edge([T_CX+T_HW,T_ZS],[T_CX-T_HW,T_ZS]);     // Shek Lung St rear (-Z)

  const rWest=edge([R_CX+R_HW,R_ZN],[R_CX+R_HW,R_ZS]);      // Shanghai St 5-bay verandah (+X)
  const rEast=edge([R_CX-R_HW,R_ZS],[R_CX-R_HW,R_ZN]);      // East courtyard facade (-X)
  const rNorth=edge([R_CX-R_HW,R_ZN],[R_CX+R_HW,R_ZN]);     // North gable (+Z)
  const rSouth=edge([R_CX+R_HW,R_ZS],[R_CX-R_HW,R_ZS]);     // South gable Shek Lung St (-Z)

  // Close-detail module (only loaded in mapExterior & viewer, never in distant "map")
  const fine=far?null:window.ymtTheatreDetails(kit,{
    stucco,stuccoTrim,stuccoShade,plinth,darkRoof,roofRib,flatRoof,darkMetal,louverDark,
    bronzeMetal,whiteSteel,stainless,doorGlass,canopyGlass,rearGlass,innerDark,warmGlow,
    redBrick,redBrickDark,granite,terraRoof,terraRidge,castIron,shutterDark,woodWhite,
    woodDoor,ironRail,brickWinGlass,plazaPave,redPave,asphalt,concreteRd,curbGrey,
    T_CX,T_HW,T_ZN,T_ZS,T_FOYER_Z,T_BACK_Z,T_EAVE,T_RIDGE,
    R_CX,R_HW,R_ZN,R_ZS,R_GF,R_EAVE,R_RIDGE,R_VER_D,
    tFront,tWest,tEast,tSouth,rWest,rEast,rNorth,rSouth
  });

  // =========================================================================
  // 1. YAU MA TEI THEATRE (油麻地戲院, 6 Waterloo Road, 1930)
  // =========================================================================

  // 1A. Raised front foyer terrace & entrance portal (Z = 17.20 .. 23.40)
  // Solid plinth under flanking bays + open central portal (X in [18.50 .. 24.40], Y in [0.65 .. 4.50])
  const portHW=2.95; // 5.90 m wide portal opening
  const sideW=T_HW-portHW; // 6.07 m each side
  // Full raised foyer floor slab (Y = 0 .. 0.65)
  box(base,plinth,T_CX,0.325,(T_ZN+T_FOYER_Z)/2,2*T_HW,0.65,T_ZN-T_FOYER_Z);
  // Left & right foyer walls flanking the open central portal (front Z = 21.55..23.40)
  for(const s of [-1,1]){
    const sx=T_CX+s*(portHW+sideW/2);
    box(body,stucco,sx,3.10,22.48,sideW,4.90,1.84);
    // Horizontal Art Deco rustication grooves on front lower wall
    if(!far){
      for(const gy of [1.45,2.30,3.15,4.00,4.85])
        box(body,stuccoShade,sx,gy,T_ZN+0.004,sideW-0.08,0.035,0.03);
    }
    // Side walls of foyer block (east & west, Z = 17.20 .. 21.56)
    box(body,stucco,T_CX+s*(T_HW-0.55),3.10,19.38,1.10,4.90,4.36);
    // Raised corner stepped parapet block along sides of foyer (matches 04 NW corner)
    box(body,stuccoTrim,T_CX+s*(T_HW-0.30),5.78,20.30,0.68,0.62,6.28);
    box(body,stuccoTrim,T_CX+s*(T_HW-0.26),6.12,20.30,0.78,0.14,6.36);
    // Bold stepped cornice returning around the corner block
    box(body,stuccoTrim,T_CX+s*(T_HW-0.02),5.46,20.30,0.34,0.22,6.42);
  }
  // Central entrance lintel / stepped architrave above portal (Y = 4.50 .. 5.55)
  box(body,stucco,T_CX,5.02,22.48,2*portHW+0.24,1.05,1.84);
  box(body,stuccoTrim,T_CX,4.56,T_ZN+0.04,2*portHW+0.36,0.14,0.16);
  box(body,stuccoTrim,T_CX,4.82,T_ZN+0.06,2*portHW+0.44,0.12,0.18);
  box(body,stuccoTrim,T_CX,5.42,T_ZN+0.08,2*T_HW+0.16,0.24,0.22);

  // Recessed glazed entrance wall & warm illuminated lobby behind portal (Z = 21.65, lobby back at Z = 19.60)
  // Top foyer slab / projection room ceiling over recessed lobby (Y = 4.45 .. 5.45)
  box(body,stucco,T_CX,4.95,19.45,2*T_HW-0.20,1.00,4.50);
  box(body,flatRoof,T_CX,5.47,20.10,2*T_HW-0.80,0.06,5.60);
  // Warm illuminated lobby back wall + heritage ticket booth silhouette visible through glass doors!
  box(base,stuccoShade,T_CX,0.67,20.65,2*portHW+0.6,0.06,4.20);
  box(base,warmGlow,T_CX,2.55,19.40,2*portHW+0.2,3.70,0.20);
  if(!far){
    // Interior foyer ceiling soffit with warm recessed downlights & historic ticket counter silhouette
    box(base,stucco,T_CX,4.36,20.55,2*portHW,0.14,2.40);
    for(const lx of [-1.5,0,1.5]) box(base,warmGlow,T_CX+lx,4.28,20.65,0.42,0.04,0.42);
    box(base,bronzeMetal,T_CX,1.22,19.72,3.20,1.10,0.55); // foyer counter base
    box(base,woodWhite,T_CX,1.80,19.72,3.30,0.08,0.62);   // counter marble top
    box(base,bronzeMetal,T_CX-1.45,2.55,19.72,0.12,1.50,0.12);
    box(base,bronzeMetal,T_CX+1.45,2.55,19.72,0.12,1.50,0.12);
  }
  for(const s of [-1,1]) box(base,stuccoShade,T_CX+s*(portHW+0.02),2.55,21.55,0.22,3.85,4.10);
  // 4-bay dark charcoal steel-framed foyer entrance doors at Z = 21.65 (recessed 1.75 m inside front facade!)
  box(base,doorGlass,T_CX,2.45,21.65,5.15,3.55,0.06);
  box(base,darkMetal,T_CX,4.34,21.68,5.35,0.32,0.16);
  for(const dx of [-2.62,-1.32,0,1.32,2.62])
    box(base,darkMetal,T_CX+dx,2.45,21.69,0.11,3.62,0.14);
  for(const gy of [0.72,1.65,2.60,3.45,4.18])
    box(base,darkMetal,T_CX,gy,21.69,5.30,0.07,0.12);
  if(!far){
    for(const s of [-1,1]) box(base,stainless,T_CX+s*0.14,1.62,21.79,0.04,0.68,0.08);
  }
  // Distant fallback columns (close view mounts sculpted Blender Comedy/Tragedy mask columns!)
  if(far){
    for(const s of [-1,1]) tube(base,stuccoTrim,T_CX+s*2.62,2.58,23.08,0.27,3.85,0.26,12);
  }

  // Front entrance steps (4 granite steps descending from Y=0.65 down to Y=0) & flanking ramps
  for(let i=0;i<4;i++){
    const sh=0.65*(4-i)/4;
    box(base,plinth,T_CX,sh/2,T_ZN+0.34*i+0.17,5.80,sh,0.34);
  }
  // Symmetrical wheelchair access ramps flanking the steps (climbing from outer corners toward center)
  for(const s of [-1,1]){
    const xOut=T_CX+s*(T_HW-0.25), xIn=T_CX+s*(portHW+0.20);
    const z0=T_ZN+0.02, z1=T_ZN+1.18;
    // Sloped ramp solid wedge
    const xA=Math.min(xOut,xIn), xB=Math.max(xOut,xIn);
    const yA=s>0?0.64:0.06, yB=s>0?0.06:0.64;
    face(base,curbGrey,[xA,yA,z0],[xB,yB,z0],[xB,yB,z1],[xA,yA,z1]);
    face(base,plinth,[xA,0,z1],[xB,0,z1],[xB,yB,z1],[xA,yA,z1]);
    face(base,plinth,[xA,0,z0],[xA,yA,z0],[xA,yA,z1],[xA,0,z1]);
    face(base,plinth,[xB,0,z0],[xB,0,z1],[xB,yB,z1],[xB,yB,z0]);
  }

  // Suspended steel-and-glass front canopy (width 13.2 m, projecting 2.05 m forward at Y = 5.02 m)
  const canW=13.20, canD=2.05, canY=5.04;
  box(base,whiteSteel,T_CX,canY,T_ZN+canD,canW,0.16,0.14);
  box(base,whiteSteel,T_CX,canY,T_ZN+0.08,canW,0.16,0.16);
  for(let i=0;i<=6;i++){
    const cx=T_CX-canW/2+canW*i/6;
    box(base,whiteSteel,cx,canY,T_ZN+canD/2,0.11,0.15,canD);
  }
  box(base,canopyGlass,T_CX,canY+0.09,T_ZN+canD/2,canW-0.12,0.035,canD-0.12);
  // Two white diagonal steel tension tie-rods anchoring canopy up to front pediment
  for(const s of [-1,1]){
    beam(base,whiteSteel,[T_CX+s*4.10,canY+0.08,T_ZN+canD-0.18],[T_CX+s*4.38,8.85,T_ZN+0.04],0.065);
    box(base,darkMetal,T_CX+s*4.02,canY+0.22,T_ZN+canD-0.36,0.22,0.24,0.24); // floodlight uplight clear of signage
  }

  // Front Upper Stepped Art Deco / Dutch-Gable Pediment + Semicircular Diocletian Louvered Arch
  // Backing semicircular dark louvered blind arch (R = 2.42 m centered at Y = 5.30, Z = 23.06)
  const archR=2.42, archYC=5.30;
  const archPts=[];
  for(let i=0;i<=18;i++){
    const a=pi*i/18;
    archPts.push([T_CX+archR*Math.cos(a),archYC+archR*Math.sin(a)]);
  }
  for(let i=0;i<18;i++){
    const [x0,y0]=archPts[i],[x1,y1]=archPts[i+1];
    face(body,innerDark,[T_CX,archYC,T_ZN-0.36],[x0,y0,T_ZN-0.36],[x1,y1,T_ZN-0.36]);
  }
  // Horizontal dark metal louver slats filling the semicircular arch (clearly visible in 05 & 14)
  const nSlats=far?7:20;
  for(let i=1;i<nSlats;i++){
    const dy=(archR-0.08)*i/nSlats;
    const hw=Math.sqrt(Math.max(0,archR*archR-dy*dy))-0.04;
    if(hw>0.15) box(body,louverDark,T_CX,archYC+dy,T_ZN-0.20,2*hw,0.055,0.16);
  }
  // Distant fallback front pediment (close view replaces this with sculpted Blender ymtFrontPediment!)
  if(far){
    box(body,stucco,T_CX,7.60,T_ZN-0.28,10.20,4.35,0.56);
    for(const s of [-1,1]) box(body,stucco,T_CX+s*6.80,6.65,T_ZN-0.28,3.60,2.45,0.56);
    face(body,stucco,[T_CX-5.10,9.75,T_ZN-0.28],[T_CX+5.10,9.75,T_ZN-0.28],[T_CX,10.35,T_ZN-0.28]);
  }
  // Small rooftop chiller plant tucked low behind front pediment (matches ortho_z20.png)
  box(roof,flatRoof,T_CX+3.8,6.10,19.40,2.8,1.25,2.2);
  box(roof,flatRoof,T_CX-3.6,6.05,19.50,2.6,1.15,2.1);

  // 1B. Main Auditorium (Z = -16.00 .. +17.20, length 33.20 m = 8 bays x 4.15 m)
  const audLen=T_FOYER_Z-T_BACK_Z; // 33.20 m
  const audZC=(T_FOYER_Z+T_BACK_Z)/2; // +0.60 m
  // Core interior mass recessed 0.90 m on West & East to allow TRUE deep recessed loading/exit bays!
  box(body,stucco,T_CX,T_EAVE/2,audZC,2*T_HW-1.80,T_EAVE,audLen);
  // Solid plinth strip on East & West
  for(const s of [-1,1]){
    box(body,plinth,T_CX+s*(T_HW-0.22),0.28,audZC,0.46,0.56,audLen);
    // Multi-stepped Art Deco eaves cornice along both long side walls (Y = 6.32 .. 7.25)
    box(body,stucco,T_CX+s*(T_HW-0.45),6.55,audZC,0.96,0.95,audLen+0.12);
    box(body,stuccoTrim,T_CX+s*(T_HW+0.04),6.58,audZC,0.22,0.16,audLen+0.20);
    box(body,stuccoTrim,T_CX+s*(T_HW+0.11),6.84,audZC,0.34,0.18,audLen+0.26);
    box(body,stuccoTrim,T_CX+s*(T_HW+0.18),7.12,audZC,0.44,0.22,audLen+0.34);
  }

  // 9 vertical pilasters & 8 structural bays along BOTH West (Reclamation St) and East sides
  const nBays=8, bayW=audLen/nBays; // 4.15 m
  for(let i=0;i<=nBays;i++){
    const pz=T_FOYER_Z-i*bayW;
    for(const s of [-1,1]){
      box(body,stuccoTrim,T_CX+s*(T_HW-0.18),3.35,pz,0.62,6.45,0.68);
      box(body,plinth,T_CX+s*(T_HW-0.14),0.32,pz,0.68,0.64,0.74);
    }
  }
  // Fill each of the 8 auditorium wall bays — with authentic recessed fire exit alcoves & Bay 7 tall 3.50m loading door!
  for(let bIdx=0;bIdx<nBays;bIdx++){
    const bz=T_FOYER_Z-(bIdx+0.5)*bayW;
    // West facade (Reclamation St, +X): verified bay-by-bay against 04, 13, 15
    // Bay 2 (idx 1), Bay 4 (idx 3), Bay 6 (idx 5) = recessed exit doors; Bay 7 (idx 6) = tall 3.50 m stage loading door!
    const isLoading=(bIdx===6);
    const isExit=(bIdx===1||bIdx===3||bIdx===5);
    if(isLoading||isExit){
      const dw=isLoading?2.10:1.85;
      const dh=isLoading?3.50:2.48;
      const rec=isLoading?0.85:0.65;
      const wallX=T_CX+T_HW-0.28;
      const sideW2=(bayW-0.68-dw)/2;
      // Upper wall lintel above opening
      box(body,stucco,wallX,(dh+6.35)/2,bz,0.56,6.35-dh,bayW-0.62);
      // Left & right wall cheeks flanking opening
      for(const ds of [-1,1])
        box(body,stucco,wallX,dh/2,bz+ds*(dw/2+sideW2/2),0.56,dh,sideW2+0.04);
      // Recessed door jambs, lintel soffit & cream double steel doors
      box(body,stuccoTrim,wallX+0.26,dh+0.08,bz,0.16,0.16,dw+0.28);
      box(base,stuccoShade,T_CX+T_HW-rec-0.05,dh/2,bz,0.12,dh,dw);
      box(base,darkMetal,T_CX+T_HW-rec+0.02,dh/2,bz,0.05,dh-0.06,0.06); // center door split seam
      for(const ds of [-1,1])
        box(base,stuccoTrim,T_CX+T_HW-rec/2,dh/2,bz+ds*(dw/2+0.02),rec,dh,0.08);
      box(base,stuccoTrim,T_CX+T_HW-rec/2,dh-0.03,bz,rec,0.08,dw);
      if(!far){
        for(const ds of [-1,1]) box(base,stainless,T_CX+T_HW-rec+0.06,1.15,bz+ds*0.18,0.06,0.28,0.05);
      }
    } else {
      // Solid cream wall bay (poster boards mounted on Bays 1, 3, 5, 8 in close/details.js)
      box(body,stucco,T_CX+T_HW-0.28,3.25,bz,0.56,6.25,bayW-0.62);
    }

    // Symmetrical East facade (-X): solid pilastered bays with 2 muted emergency exits (Bays 3 & 6)
    if(bIdx===2||bIdx===5){
      const dw=1.80, dh=2.45, rec=0.55;
      const wallX=T_CX-T_HW+0.28;
      const sideW2=(bayW-0.68-dw)/2;
      box(body,stucco,wallX,(dh+6.35)/2,bz,0.56,6.35-dh,bayW-0.62);
      for(const ds of [-1,1])
        box(body,stucco,wallX,dh/2,bz+ds*(dw/2+sideW2/2),0.56,dh,sideW2+0.04);
      box(base,stuccoShade,T_CX-T_HW+rec+0.05,dh/2,bz,0.12,dh,dw);
      box(base,darkMetal,T_CX-T_HW+rec-0.02,dh/2,bz,0.05,dh-0.06,0.06);
    } else {
      box(body,stucco,T_CX-T_HW+0.28,3.25,bz,0.56,6.25,bayW-0.62);
    }
  }

  // North & South auditorium triangular gable walls + main dark charcoal pitched roof
  const gHalf=T_HW+0.08;
  // North auditorium gable wall at Z = T_FOYER_Z (17.20) with upper dark louvered ventilation arch visible in 04 & 08
  for(const dz of [0,-0.45]){
    face(body,stucco,[T_CX-gHalf,T_EAVE,T_FOYER_Z+dz],[T_CX+gHalf,T_EAVE,T_FOYER_Z+dz],[T_CX,T_RIDGE,T_FOYER_Z+dz]);
  }
  box(body,stucco,T_CX,6.35,T_FOYER_Z-0.22,2*gHalf,1.80,0.48);
  // Dark louvered upper auditorium gable opening peeking behind Dutch-gable shoulders (calibrated to 04 & 08!)
  // Trapezoidal/pentagonal shape hugging the pitched roof slope inside a clean cream stucco border
  box(body,louverDark,T_CX,7.15,T_FOYER_Z+0.05,10.20,1.60,0.14);
  face(body,louverDark,[T_CX-5.10,7.95,T_FOYER_Z+0.12],[T_CX+5.10,7.95,T_FOYER_Z+0.12],[T_CX,10.35,T_FOYER_Z+0.12]);
  if(!far){
    for(let i=0;i<14;i++){
      const ly=6.42+i*0.24;
      const lw=ly<=7.95?10.20:10.20*(10.35-ly)/(10.35-7.95);
      if(lw>0.5) box(body,darkMetal,T_CX,ly,T_FOYER_Z+0.14,lw,0.045,0.08);
    }
    // Flanking dark acoustic intake side baffles peeking neatly inside the Dutch-gable concave scoop (04 & 08!)
    for(const s of [-1,1]) box(body,darkMetal,T_CX+s*5.22,7.30,T_FOYER_Z+0.36,0.58,1.76,0.72);
  }
  // Raking gable coping trim along North auditorium gable slopes
  for(const s of [-1,1]){
    beam(roof,stuccoTrim,[T_CX,T_RIDGE+0.12,T_FOYER_Z-0.15],[T_CX+s*(gHalf+0.12),T_EAVE-0.05,T_FOYER_Z-0.15],0.34,0.68);
  }
  // South auditorium gable wall at Z = T_BACK_Z (-16.00)
  face(body,stucco,[T_CX+gHalf,T_EAVE,T_BACK_Z],[T_CX-gHalf,T_EAVE,T_BACK_Z],[T_CX,T_RIDGE,T_BACK_Z]);

  // Main dark charcoal pitched roof slopes (Z = -16.00 .. +17.20)
  const rOver=0.35;
  for(const s of [-1,1]){
    const xE=T_CX+s*(T_HW+rOver);
    const yE=T_EAVE-0.12;
    const xR=T_CX, yR=T_RIDGE+0.06;
    const lenS=Math.hypot(xE-xR,yR-yE);
    const midX=(xE+xR)/2, midY=(yE+yR)/2;
    const tilt=s*Math.atan2(yR-yE,Math.abs(xE-xR));
    const q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-tilt);
    emit(roof,darkRoof,new T.BoxGeometry(lenS,0.18,audLen+0.40),midX,midY,audZC,1,1,1,q);
    // Roof eaves gutters & subtle standing-seam pitch ribs
    box(roof,darkMetal,xE,yE-0.08,audZC,0.18,0.16,audLen+0.42);
    if(!far){
      for(let k=0;k<=16;k++){
        const rz=T_FOYER_Z-audLen*k/16;
        emit(roof,roofRib,new T.BoxGeometry(lenS-0.1,0.06,0.08),midX,midY+0.10,rz,1,1,1,q);
      }
    }
  }
  // Ridge cap beam along top of pitched roof
  box(roof,roofRib,T_CX,T_RIDGE+0.12,audZC,0.44,0.18,audLen+0.42);
  // Distant fallback for 6 rooftop ridge ventilators (close view replaces with Blender ymtRidgeVent!)
  const ventZs=[14.2,8.6,3.0,-2.6,-8.2,-13.4];
  if(far){
    for(const vz of ventZs){
      tube(roof,darkMetal,T_CX,T_RIDGE+0.36,vz,0.48,0.45,0.48,8);
      tube(roof,darkMetal,T_CX,T_RIDGE+0.78,vz,0.82,0.42,0.08,8);
    }
  }

  // 1C. South Backstage Annex & Iconic Gridded Steel-and-Glass Rear Gable (Z = -21.40 .. -16.00, verified in 13!)
  const bkLen=T_BACK_Z-T_ZS; // 5.40 m
  const bkZC=(T_BACK_Z+T_ZS)/2; // -18.70 m
  const bkH=5.45;
  box(body,stucco,T_CX,bkH/2,bkZC,2*T_HW,bkH,bkLen);
  box(body,plinth,T_CX,0.28,bkZC,2*T_HW+0.06,0.56,bkLen+0.06);
  box(body,stuccoTrim,T_CX,bkH-0.14,bkZC,2*T_HW+0.26,0.28,bkLen+0.22);
  box(body,flatRoof,T_CX,bkH+0.04,bkZC,2*T_HW-0.30,0.08,bkLen-0.20);
  // Protruding service/duct stair block on SW Reclamation St corner (clearly visible in 13!)
  box(body,stucco,T_CX+T_HW-0.85,2.55,-17.25,2.25,5.10,2.60);
  box(body,plinth,T_CX+T_HW-0.85,0.28,-17.25,2.30,0.56,2.65);
  // Small metal exit door & recessed louvered grille window on South Shek Lung St wall (readable steel grey in shadow, 13!)
  box(base,stuccoShade,T_CX+T_HW-1.45,1.32,T_ZS-0.02,1.28,2.28,0.12);
  box(base,rearSteel,T_CX+T_HW-1.45,1.32,T_ZS-0.06,1.10,2.12,0.06);
  if(!far){
    box(base,darkMetal,T_CX+T_HW-1.45,1.32,T_ZS-0.09,1.14,0.05,0.04);
    box(base,stainless,T_CX+T_HW-1.08,1.12,T_ZS-0.11,0.04,0.22,0.05);
  }
  box(body,stuccoTrim,T_CX+T_HW-4.35,1.95,T_ZS-0.01,2.80,1.90,0.14);
  box(body,darkMetal,T_CX+T_HW-4.35,1.95,T_ZS-0.04,2.60,1.70,0.10);
  if(!far){
    for(let i=0;i<8;i++) box(body,rearSteel,T_CX+T_HW-4.35,1.18+i*0.22,T_ZS-0.09,2.56,0.065,0.06);
    for(const gx of [-1.28,-0.42,0.42,1.28]) box(body,rearSteel,T_CX+T_HW-4.35+gx,1.95,T_ZS-0.10,0.06,1.72,0.06);
    for(const gy of [1.10,2.80]) box(body,rearSteel,T_CX+T_HW-4.35,gy,T_ZS-0.10,2.64,0.06,0.06);
  }
  // Rooftop HVAC ductwork tucked on backstage flat roof (visible behind rear parapet in 13)
  box(roof,stuccoShade,T_CX+4.2,bkH+0.68,-18.0,6.4,1.25,2.6);
  box(roof,stuccoShade,T_CX-3.5,bkH+0.55,-18.2,5.0,1.00,2.4);
  // Iconic Triangular Steel-and-Glass Gridded Rear Gable rising from Y = 5.45 to 12.05 at Z = -20.85 (13!)
  const rgZ=T_ZS+0.48, rgHW=7.65;
  // Smooth concave curved white stucco Dutch-gable haunch cheeks flanking rear glass gable (matching 13!)
  for(const s of [-1,1]){
    const nH=10, zF=rgZ-0.28, zB=rgZ+0.28;
    const xIn=T_CX+s*rgHW, xOut=T_CX+s*(rgHW+1.34);
    const yBot=bkH, yTop=8.35;
    const curve=[];
    for(let k=0;k<=nH;k++){
      const t=(pi/2)*k/nH;
      curve.push([xIn+s*1.34*(1-Math.cos(t)), yBot+0.42+(yTop-yBot-0.42)*(1-Math.sin(t))]);
    }
    for(let k=0;k<nH;k++){
      const [x0,y0]=curve[k],[x1,y1]=curve[k+1];
      const q0=[x0,yBot],q1=[x1,yBot];
      // Front & back faces + top smooth curved edge
      face(body,stucco,[x0,y0,zF],[x1,y1,zF],[q1[0],q1[1],zF],[q0[0],q0[1],zF]);
      face(body,stucco,[x1,y1,zB],[x0,y0,zB],[q0[0],q0[1],zB],[q1[0],q1[1],zB]);
      face(body,stuccoTrim,[x0,y0,zF],[x0,y0,zB],[x1,y1,zB],[x1,y1,zF]);
    }
    // Outer & inner vertical end caps of haunch
    face(body,stucco,[xOut,yBot,zF],[xOut,yBot+0.42,zF],[xOut,yBot+0.42,zB],[xOut,yBot,zB]);
    face(body,stucco,[xIn,yBot,zF],[xIn,yTop,zF],[xIn,yTop,zB],[xIn,yBot,zB]);
  }
  // Translucent gridded glass triangle filling the rear gable (front & back faces + structural dark steel grid)
  const rgBaseY=bkH+0.25, rgEaveY=7.55, rgPeakY=T_RIDGE+0.02;
  // Lower rectangle (rgBaseY .. rgEaveY) + upper triangle (rgEaveY .. rgPeakY)
  box(roof,rearGlass,T_CX,(rgBaseY+rgEaveY)/2,rgZ,2*rgHW,rgEaveY-rgBaseY,0.14);
  face(roof,rearGlass,[T_CX-rgHW,rgEaveY,rgZ-0.05],[T_CX+rgHW,rgEaveY,rgZ-0.05],[T_CX,rgPeakY,rgZ-0.05]);
  face(roof,rearGlass,[T_CX+rgHW,rgEaveY,rgZ+0.05],[T_CX-rgHW,rgEaveY,rgZ+0.05],[T_CX,rgPeakY,rgZ+0.05]);
  // Dark steel pitched gable outer frame + crisp grid mullions (matches 13 upper right!)
  for(const s of [-1,1]){
    beam(roof,darkMetal,[T_CX,rgPeakY,rgZ],[T_CX+s*rgHW,rgEaveY,rgZ],0.16,0.22);
    box(roof,darkMetal,T_CX+s*rgHW,(rgBaseY+rgEaveY)/2,rgZ,0.16,rgEaveY-rgBaseY,0.22);
  }
  box(roof,darkMetal,T_CX,rgBaseY,rgZ,2*rgHW+0.16,0.16,0.22);
  // Vertical & horizontal steel mullions clipped precisely inside the triangle
  const nRgCols=8;
  for(let i=1;i<nRgCols;i++){
    const ux=-rgHW+2*rgHW*i/nRgCols;
    const topY=rgEaveY+(rgPeakY-rgEaveY)*(1-Math.abs(ux)/rgHW);
    box(roof,darkMetal,T_CX+ux,(rgBaseY+topY)/2,rgZ,0.08,topY-rgBaseY,0.18);
  }
  for(const hy of [6.65,7.55,8.75,9.95]){
    const hw=hy<=rgEaveY?rgHW:rgHW*(rgPeakY-hy)/(rgPeakY-rgEaveY);
    if(hw>0.3) box(roof,darkMetal,T_CX,hy,rgZ,2*hw,0.08,0.18);
  }
  // Roof continuation deck linking auditorium ridge to rear gridded glass gable
  for(const s of [-1,1]){
    const xE=T_CX+s*rgHW, yE=rgEaveY, xR=T_CX, yR=rgPeakY;
    const lenS=Math.hypot(xE-xR,yR-yE);
    const tilt=s*Math.atan2(yR-yE,Math.abs(xE-xR));
    const q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-tilt);
    emit(roof,flatRoof,new T.BoxGeometry(lenS,0.16,bkLen-0.45),(xE+xR)/2,(yE+yR)/2,(T_BACK_Z+rgZ)/2,1,1,1,q);
  }

  // =========================================================================
  // 2. RED BRICK BUILDING (紅磚屋 · 前水務署抽水站工程師辦公室, 344 Shanghai St, 1895)
  // =========================================================================
  const rLen=R_ZN-R_ZS; // 12.32 m
  const rW=2*R_HW;      // 9.24 m
  const rZC=(R_ZN+R_ZS)/2; // -16.82 m

  // 2A. Ground floor solid red-brick mass (Y = 0 .. 3.65, full 9.24 x 12.32 m footprint)
  box(body,redBrick,R_CX,R_GF/2,rZC,rW,R_GF,rLen);
  // Subtle dark brick damp plinth along ground
  box(body,redBrickDark,R_CX,0.16,rZC,rW+0.03,0.32,rLen+0.03);

  // Dressed granite 1/F floor stringcourse band along Shanghai St (+X) wrapping round North & South verandah bays
  box(body,granite,R_CX+R_HW+0.03,R_GF,rZC,0.18,0.17,rLen+0.12);
  for(const zs of [R_ZN,R_ZS]){
    box(body,granite,R_CX+R_HW-R_VER_D/2-0.10,R_GF,zs+(zs===R_ZN?0.03:-0.03),R_VER_D+0.42,0.17,0.16);
  }

  // 2B. First floor enclosed brick office core (recessed behind West 2.05 m open verandah!)
  // Enclosed core runs X in [-27.24 .. -20.05] (width 7.19 m), Z in [-22.98 .. -10.66], Y in [3.65 .. 7.15]
  const coreW=rW-R_VER_D; // 7.19 m
  const coreCX=R_CX-R_VER_D/2; // -23.645 m
  box(body,redBrick,coreCX,(R_GF+R_EAVE)/2,rZC,coreW,R_EAVE-R_GF,rLen);
  // Open verandah floor slab & timber ceiling deck tucked cleanly inside N/S arch walls (X in [-20.05 .. -18.24])
  box(body,redPave,R_CX+R_HW-R_VER_D/2,R_GF+0.03,rZC,R_VER_D-0.12,0.08,rLen-0.56);
  box(body,woodDoor,R_CX+R_HW-R_VER_D/2-0.08,R_EAVE-0.22,rZC,R_VER_D-0.36,0.10,rLen-0.72);

  // 1/F 5-Bay Open Arched Verandah along Shanghai St (X = -18.00) + North/South wrap-around end bays!
  // 6 red-brick piers along West face (center-to-center 2.33 m, clear opening 1.76 m matching ymtBrickArch!)
  const pierZs=[-10.98,-13.31,-15.64,-17.97,-20.30,-22.63];
  const impY=5.82; // top of granite impost block (arch springs at y = 5.90 m)
  for(let i=0;i<pierZs.length;i++){
    const pz=pierZs[i];
    const pw=(i===0||i===5)?0.66:0.57;
    box(body,redBrick,R_CX+R_HW-0.23,(R_GF+impY)/2,pz,0.46,impY-R_GF,pw);
    // Dressed granite impost springing block at top of every brick pier (verified in 22, 25, 26, 27!)
    box(body,granite,R_CX+R_HW-0.22,impY+0.04,pz,0.52,0.18,pw+0.05);
  }
  // Inner brick end-piers at North & South verandah returns (X = -20.05) + granite impost blocks
  for(const zs of [R_ZN-0.23,R_ZS+0.23]){
    box(body,redBrick,R_CX+R_HW-R_VER_D-0.08,(R_GF+impY)/2,zs,0.52,impY-R_GF,0.46);
    box(body,granite,R_CX+R_HW-R_VER_D-0.08,impY+0.04,zs,0.56,0.18,0.52);
  }
  // Continuous solid red-brick spandrel header sealing top of all 7 verandah arches (y=6.60..6.86) watertight into eaves
  box(body,redBrick,R_CX+R_HW-0.23,6.73,rZC,0.46,0.28,rLen);
  for(const zs of [R_ZN-0.23,R_ZS+0.23])
    box(body,redBrick,R_CX+R_HW-R_VER_D/2,6.73,zs,R_VER_D,0.28,0.46);
  // Distant fallback verandah arch spandrels (close view replaces all 7 with sculpted Blender ymtBrickArch!)
  if(far){
    box(body,redBrick,R_CX+R_HW-0.23,6.54,rZC,0.46,1.24,rLen);
    for(const zs of [R_ZN-0.23,R_ZS+0.23])
      box(body,redBrick,R_CX+R_HW-R_VER_D/2,6.54,zs,R_VER_D,1.24,0.46);
  }
  // Continuous stepped red-brick corbelled dentil eaves cornice along West (+X) and East (-X)
  for(const s of [-1,1]){
    box(body,redBrick,R_CX+s*(R_HW-0.14),6.84,rZC,0.44,0.16,rLen+0.04);
    box(body,redBrickDark,R_CX+s*(R_HW-0.06),7.00,rZC,0.54,0.14,rLen+0.08);
    box(body,redBrick,R_CX+s*(R_HW+0.02),7.12,rZC,0.62,0.12,rLen+0.12);
  }

  // Verandah balustrade granite coping rails (all 5 West bays + North & South end bays)
  for(let i=0;i<5;i++){
    const bz=(pierZs[i]+pierZs[i+1])/2;
    box(body,granite,R_CX+R_HW-0.22,4.66,bz,0.34,0.10,1.80);
    // Distant simplified iron balustrade bar (close view adds full Victorian X-and-circle ironwork!)
    if(far) box(body,ironRail,R_CX+R_HW-0.22,4.18,bz,0.06,0.86,1.76);
  }
  for(const zs of [R_ZN-0.22,R_ZS+0.22]){
    box(body,granite,R_CX+R_HW-1.17,4.66,zs,1.44,0.10,0.34);
    if(far) box(body,ironRail,R_CX+R_HW-1.17,4.18,zs,1.40,0.86,0.06);
  }

  // 2C. North & South Triangular Red-Brick Gables + Stepped Granite Coping + Granite Skew Corbels (Kneelers!)
  for(const [zs,dir] of [[R_ZN,1],[R_ZS,-1]]){
    // Solid triangular red-brick gable wall (thickness 0.42 m)
    const zOut=zs, zIn=zs-dir*0.42;
    face(body,redBrick,[R_CX-R_HW,R_EAVE,zOut],[R_CX+R_HW,R_EAVE,zOut],[R_CX,R_RIDGE,zOut]);
    face(body,redBrick,[R_CX+R_HW,R_EAVE,zIn],[R_CX-R_HW,R_EAVE,zIn],[R_CX,R_RIDGE,zIn]);
    // Stepped granite gable coping slopes + granite skew corbel kneeler stones at eaves corners (22, 24, 27!)
    for(const sx of [-1,1]){
      beam(roof,granite,[R_CX,R_RIDGE+0.12,zs-dir*0.21],[R_CX+sx*(R_HW+0.18),R_EAVE-0.04,zs-dir*0.21],0.20,0.48);
      // Carved granite kneeler / skew corbel trimmed tightly to brick gable corner (matches 22/24/25/27!)
      box(roof,granite,R_CX+sx*(R_HW-0.06),R_EAVE-0.26,zs-dir*0.21,0.42,0.62,0.45);
      box(roof,granite,R_CX+sx*(R_HW+0.03),R_EAVE-0.02,zs-dir*0.21,0.24,0.24,0.46);
      // Flush stepped granite gable-verge tooth stones embedded cleanly into the brickwork (24 & 25!)
      if(!far){
        for(let step=1;step<=5;step++){
          const frac=step/6;
          const gx=R_CX+sx*(R_HW*(1-frac));
          const gy=R_EAVE+(R_RIDGE-R_EAVE)*frac-0.20;
          box(roof,granite,gx,gy,zs-dir*0.21,0.54,0.24,0.43);
        }
      }
    }
    // Granite apex pad stone at ridge peak
    box(roof,granite,R_CX,R_RIDGE+0.06,zs-dir*0.21,0.48,0.30,0.48);
  }

  // 2D. Red Brick Building Pitched Terracotta Chinese Barrel-Tile Roof + Ridge Chimney Stack (22, 23, 26!)
  for(const sx of [-1,1]){
    const xE=R_CX+sx*(R_HW+0.26), yE=R_EAVE-0.02;
    const xR=R_CX, yR=R_RIDGE+0.02;
    const lenS=Math.hypot(xE-xR,yR-yE);
    const tilt=sx*Math.atan2(yR-yE,Math.abs(xE-xR));
    const q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-tilt);
    emit(roof,terraRoof,new T.BoxGeometry(lenS,0.16,rLen-0.24),(xE+xR)/2,(yE+yR)/2,rZC,1,1,1,q);
    // Chinese terracotta barrel-tile rolls marching down the roof pitch (visible in 22, 23, 26!)
    if(!far){
      const nRolls=24;
      for(let i=0;i<=nRolls;i++){
        const rz=R_ZS+0.34+(rLen-0.68)*i/nRolls;
        emit(roof,terraRidge,new T.BoxGeometry(lenS-0.06,0.09,0.11),(xE+xR)/2,(yE+yR)/2+0.09,rz,1,1,1,q);
      }
    }
  }
  // Terracotta ridge roll cap
  box(roof,terraRidge,R_CX,R_RIDGE+0.12,rZC,0.36,0.22,rLen-0.20);

  // Historic Red-Brick Chimney Stack on roof ridge slightly north of center (Z = -15.30, Y = 9.40..11.15)
  const chZ=-15.30;
  box(roof,redBrick,R_CX,10.02,chZ,0.62,1.15,1.18);
  box(roof,redBrickDark,R_CX,10.56,chZ,0.70,0.14,1.26);
  // Twin side flue ventilation openings between 3 brick piers under granite cap (exact shape in 22, 23, 26!)
  for(const dz of [-0.46,0,0.46]) box(roof,redBrick,R_CX,10.80,chZ+dz,0.58,0.34,0.24);
  box(roof,granite,R_CX,11.04,chZ,0.74,0.16,1.32);

  // 2E. Historic Red-Brick Windows & Doors on ALL 4 Elevations of Red Brick Building (verified in 22/23/24/25/26/27/30)
  function brickOpening(e,u,yBot,w,h,kind="casement"){
    const yc=yBot+h/2;
    // Recessed dark interior + dressed granite lintel & sill + rough red-brick relieving arch
    e.panel(body,innerDark,u,yc,-0.02,w-0.04,h-0.04,0.10);
    e.panel(body,granite,u,yBot+h+0.11,0.03,w+0.36,0.22,0.18); // granite lintel
    if(kind!=="door") e.panel(body,granite,u,yBot-0.08,0.07,w+0.26,0.16,0.24); // granite sill
    // Shallow segmental rough-brick relieving arch above granite lintel
    if(!far){
      for(let k=-2;k<=2;k++){
        const ax=u+k*(w*0.21), ay=yBot+h+0.30-0.018*k*k;
        e.panel(body,redBrickDark,ax,ay,0.02,w*0.19,0.16,0.06);
      }
    }
    if(kind==="door"){
      e.panel(base,woodDoor,u,yc,0.01,w-0.06,h-0.04,0.08);
      if(!far){
        for(const s of [-1,1]) e.panel(base,darkMetal,u+s*(w/2-0.04),yc,0.04,0.06,h,0.06);
        e.panel(base,darkMetal,u,yBot+h-0.04,0.04,w,0.06,0.06);
      }
      return;
    }
    if(kind==="barred"){
      e.panel(body,brickWinGlass,u,yc,0.01,w-0.08,h-0.08,0.05);
      // Dark vertical wrought-iron security bars (seen on Shanghai St G/F & South Shek Lung St G/F in 24 & 27!)
      const nb=far?3:6;
      for(let i=0;i<nb;i++){
        const bx=u-w/2+w*(i+0.5)/nb;
        e.panel(body,darkMetal,bx,yc,0.05,0.03,h-0.06,0.035);
      }
      e.panel(body,darkMetal,u,yc,0.05,w-0.06,0.035,0.04);
      return;
    }
    // White-framed 6-pane Victorian wooden casement window + folded-open dark heritage-green louvered shutters!
    e.panel(body,brickWinGlass,u,yc,0.01,w-0.10,h-0.10,0.05);
    e.panel(body,woodWhite,u,yc,0.035,0.07,h-0.06,0.06);
    for(const s of [-1,1]){
      e.panel(body,woodWhite,u+s*(w/2-0.045),yc,0.035,0.08,h-0.04,0.06);
      e.panel(body,woodWhite,u,yc+s*(h/2-0.045),0.035,w-0.04,0.08,0.06);
    }
    if(!far){
      for(const ry of [-0.26,0.26]) e.panel(body,woodWhite,u,yc+ry*h,0.035,w-0.10,0.04,0.05);
      // Folded-open dark timber louvered shutters flanking left & right (verified in 22, 23, 24, 25, 27!)
      const shW=w*0.44;
      for(const s of [-1,1]){
        const sx=u+s*(w/2+shW/2+0.03);
        e.panel(body,shutterDark,sx,yc,0.055,shW,h-0.02,0.05);
        for(let j=0;j<8;j++) e.panel(body,darkMetal,sx,yBot+0.12+j*(h-0.24)/7,0.082,shW-0.08,0.025,0.02);
      }
    }
  }

  // West (Shanghai St) G/F single barred window at Bay 4 (u = +2.30 along rWest, Z = -19.12)
  brickOpening(rWest,2.30,1.15,0.96,1.52,"barred");

  // North Gable (+Z, Z = -10.66): 1/F 2 shuttered casement windows (East/Center) + G/F entrance door & shuttered window
  brickOpening(rNorth,-2.60,4.38,1.06,1.62,"casement");
  brickOpening(rNorth,-0.15,4.38,1.06,1.62,"casement");
  brickOpening(rNorth,-1.55,1.08,1.04,1.50,"barred");
  brickOpening(rNorth,1.25,0.02,1.12,2.38,"door");

  // South Gable (Shek Lung St, -Z, Z = -22.98): 1/F 1 shuttered casement window + G/F 3 barred windows
  brickOpening(rSouth,1.55,4.38,1.06,1.62,"casement");
  for(const su of [-3.05,0.00,3.05]) brickOpening(rSouth,su,1.05,0.96,1.50,"barred");

  // East Courtyard Wall (-X, X = -27.24): 1/F 3 shuttered casement windows + G/F 3 recessed doorways (verified in 23!)
  for(const eu of [-4.15,0.00,4.15]) brickOpening(rEast,eu,4.38,1.06,1.62,"casement");
  for(const eu of [-1.95,0.00,1.95]) brickOpening(rEast,eu,0.02,1.08,2.38,"door");

  // 2F. Historic L-Shaped Red-Brick Courtyard Boundary Wall & Twin Granite-Capped Gate Piers (North of Red Brick Bldg!)
  // Verified directly in 22, 25, 26: runs along Shanghai St (X = -18.18) with open 1.65 m courtyard gateway!
  const bwX=-18.18;
  // South stub wall connecting North wall of Red Brick Bldg to south gate pier (Z = -10.66 .. -9.18)
  box(body,redBrick,bwX,1.04,-9.92,0.34,2.08,1.48);
  box(body,granite,bwX,2.14,-9.92,0.44,0.14,1.52);
  // South gate pier (Z = -9.12) & North gate pier (Z = -7.32) — 1.40 m clear open gateway between them!
  for(const gpz of [-9.12,-7.32]){
    box(body,redBrick,bwX,1.18,gpz,0.52,2.36,0.52);
    box(body,granite,bwX,0.22,gpz,0.56,0.44,0.56);
    box(body,granite,bwX,2.44,gpz,0.64,0.18,0.64);
    box(body,granite,bwX,2.58,gpz,0.50,0.12,0.50);
  }
  // North boundary wall extending north from North gate pier (Z = -7.12 .. -3.80) with recessed brick panels
  box(body,redBrick,bwX,1.04,-5.46,0.34,2.08,3.32);
  box(body,granite,bwX,2.14,-5.46,0.44,0.14,3.42);
  if(!far){
    for(const pz of [-6.25,-4.65]) box(body,redBrickDark,bwX+0.15,1.12,pz,0.08,1.25,1.25);
  }

  // =========================================================================
  // 3. LINKING STREETSCAPE & GROUND APRON (non-overlapping slabs, zero z-fighting)
  // =========================================================================
  // Theatre sidewalk & linking granite heritage plaza (X = -5.5 .. 32.6, Z = -22.4 .. 27.2; top y = 0.0)
  box(ground,plazaPave,13.55,-0.04,2.40,38.10,0.08,49.60);
  // Waterloo Road asphalt carriageway (+Z, X = -14.8 .. 36.4, Z = 27.2 .. 32.5; top y = -0.04)
  box(ground,asphalt,10.80,-0.08,29.85,51.20,0.08,5.30);
  box(ground,curbGrey,13.55,-0.01,27.12,38.10,0.14,0.24);
  // Reclamation Street asphalt carriageway (+X, strictly between Z = -23.8 .. 27.2; ZERO overlap with Waterloo/Shek Lung!)
  box(ground,asphalt,34.50,-0.08,1.70,3.80,0.08,51.00);
  box(ground,curbGrey,32.52,-0.01,2.40,0.24,0.14,49.60);
  // Shek Lung Street asphalt carriageway (-Z, Z = -26.6 .. -23.8 across full width + Z = -23.8 .. -22.4 under Theatre!)
  box(ground,asphalt,3.30,-0.08,-25.20,66.20,0.08,2.80);
  box(ground,asphalt,13.55,-0.08,-23.10,38.10,0.08,1.40);
  box(ground,curbGrey,13.55,-0.01,-22.42,38.10,0.14,0.24);
  // Shanghai Street dark weathered asphalt carriageway (X = -14.8 .. -5.5, strictly between Z = -23.8 .. 27.2!)
  box(ground,concreteRd,-10.15,-0.08,1.70,9.30,0.08,51.00);
  box(ground,curbGrey,-5.58,-0.01,2.40,0.24,0.14,49.60);
  box(ground,curbGrey,-14.72,-0.01,-13.15,0.24,0.14,21.30);
  // Red-clay heritage brick sidewalk & courtyard paving wrapping Red Brick Building (X = -29.8 .. -14.8, Z = -23.8 .. -2.5)
  box(ground,redPave,-22.30,-0.04,-13.15,15.00,0.08,21.30);

  // Close-detail assembly (6 Blender sculpted assets, GLSL shaders, verified signs, shutters, street furniture)
  if(fine) fine.decorate();

  // Contact shadows grounding both historic buildings onto their sidewalks
  if(!far){
    hk.contact(ground,T_CX,0.015,1.0,20.5,47.0,.36);
    hk.contact(ground,R_CX,0.015,rZC,11.6,14.8,.38);
  }

  // Camera presets calibrated for clean unclipped framing on both desktop and mobile viewports
  const views={
    orbit:{target:[2,4.5,-2],theta:-0.44,phi:1.12,span:42,frameWidth:86,mobile:{theta:-0.40,phi:1.10,span:50,frameWidth:80}},
    front:{target:[T_CX,5.2,T_ZN],theta:0.28,phi:1.42,distance:28.5,fieldOfView:44,mobile:{theta:0.28,phi:1.40,distance:33,fieldOfView:48}},
    portal:{target:[T_CX,3.6,T_ZN-0.4],theta:0.08,phi:1.48,distance:14.2,fieldOfView:42,mobile:{distance:17,fieldOfView:46}},
    reclamation:{target:[T_CX+T_HW-1,5.2,-2],theta:1.18,phi:1.38,distance:36,fieldOfView:45,mobile:{distance:42,fieldOfView:48}},
    rear:{target:[T_CX,5.6,T_ZS],theta:2.55,phi:1.36,distance:26.5,fieldOfView:45,mobile:{distance:32,fieldOfView:48}},
    redbrick:{target:[R_CX+1.5,4.6,rZC+1.0],theta:0.86,phi:1.42,distance:20.5,fieldOfView:42,mobile:{distance:24,fieldOfView:46}},
    courtyard:{target:[R_CX-1.0,4.5,rZC],theta:-2.15,phi:1.40,distance:19.5,fieldOfView:44,mobile:{distance:23,fieldOfView:48}},
    roofs:{target:[1,4.5,-2],theta:0.48,phi:0.62,span:62,frameWidth:94,mobile:{span:66,frameWidth:84}}
  };

  return done(views);
};
