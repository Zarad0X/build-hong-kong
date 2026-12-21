// 藍屋建築群 · Blue House Cluster (72-74A Stone Nullah Lane, 2-8 Hing Wan St, 8 King Sing St, Wan Chai)
// Local metres with heading=111.06°, origin [114.1742583, 22.2739097]:
//   +Z faces 291° WNW onto Stone Nullah Lane (Blue House 4-bay balcony front),
//   -Z faces 111° ESE toward the rear courtyard, elevated link bridges, Yellow House & Orange House,
//   -X faces 21° NNE onto King Sing Street (No. 72 Wah To Hospital entrance & courtyard entry),
//   +X faces 201° SSW onto Hing Wan Street (No. 74A grey-white wing & Yellow House 2-8).
// Footprints derived from OSM ways 405793051, 742102542, 742102543, 742102533..541 and LandsD Z20 ortho.
window.buildBlueHouse=detail=>{
  const kit=window.makeLandmarkParts("blue-house",detail);
  const {T,far,hk,pi,glass,metal,mat,box,tube,beam,face,slab,edge,tree,body,base,roof,ground,done}=kit;
  const atlas=detail==="mapExterior";

  // Palette calibrated directly to 2018-2026 Wikimedia Commons photographs
  const blueWall=mat(0x1f6fa3,.82,.02);       // Iconic Blue House 72/72A/74 vivid cerulean-cobalt limewash
  const blueDeep=mat(0x175a88,.80,.03);       // Shaded blue mullions, shutter frames & balcony trim
  const blueShutter=mat(0x247bb0,.76,.03);    // Louvered timber French shutters on 72/72A/74
  const whiteWall=mat(0xdcdbd4,.84,.02);      // Authentic pale warm grey-white exterior of No. 74A
  const whiteTrim=mat(0xebeae3,.76,.02);      // White balcony soffits, corbel brackets, string courses & hoods
  const heritageGreen=mat(0x1f5741,.74,.04);  // Deep heritage green shutters & shopfront of 74A & Yellow House
  const darkWood=mat(0x4b2e22,.78,.04);       // Timber handrails, 72A HK House of Stories doors & staircase door
  const warmWood=mat(0x7c5438,.76,.04);       // Warm timber shop interiors, benches & tables
  const ironBlue=metal(0x1f6494,.30);         // Blue-painted wrought-iron balustrades & slender balcony posts (72-74)
  const ironDark=metal(0x282d32,.34);         // Charcoal wrought-iron railings (74A), downpipes, accordion gates & steel bridges
  const steelBridge=metal(0x3a4046,.38);      // Revitalisation steel H-beam columns & girders in rear courtyard
  const rawConcrete=mat(0xc2c0b8,.88,.02);    // Fair-faced concrete zigzag stairs, lift shaft & walkway slabs
  const stoneGranite=mat(0xa8a49c,.88,.02);   // Granite steps, column plinths & Stone Nullah kerb
  const clayTile=mat(0x6e594d,.88,.02);       // Traditional weathered dark brown-terracotta Chinese clay roof tiles
  const clayRidge=mat(0x887d74,.86,.02);      // Cemented Cantonese roof ridge beams & coping
  const greenGlaze=mat(0x1c694a,.28,.16);     // Emerald-green glazed ceramic barrel tiles on Wah To Hospital canopy
  const ceramicGlaze=mat(0x264f44,.26,.18);   // Shiwan glazed ceramic ridge ornaments

  const yellowWall=mat(0xe0d5aa,.85,.02);     // Yellow House 2-8 Hing Wan St warm pale custard-yellow plaster
  const yellowTrim=mat(0xeee8d2,.78,.02);     // Yellow House raised Art Deco stucco reliefs, pediments & parapet caps
  const redBrick=mat(0x8f483a,.90,.02);       // Yellow House Nos. 6 & 8 exposed Cantonese red brick G/F piers
  const orangeWall=mat(0xdc8b72,.84,.02);     // Orange House 8 King Sing St salmon-terracotta stucco
  const ghostWall=mat(0xc7c6be,.90,.01);      // Orange House preserved grey cement "Ghost Wall" imprint
  const orangeWhite=mat(0xe2e1da,.84,.02);    // Orange House G/F white shop base & vertical staircase band

  const tarmac=mat(0x52565c,.94,.01);         // Concrete/asphalt street carriageway
  const footpath=mat(0xa4a29a,.92,.01);       // Concrete sidewalk slabs
  const courtPaver=mat(0x9a9f90,.92,.01);     // Permeable grass-paver courtyard blocks (refined by GLSL in !far)
  const yellowLine=mat(0xdcb432,.74,.02);     // Single/double yellow roadside markings
  const redPaint=mat(0xb83028,.54,.08);       // No-entry sign & postbox accent

  const winGlass=glass("windows",0x1c2b36,.38,17,3.2);
  const shopGlass=glass("shops",0x24333d,.24,5,2.6);
  const clearShopGlass=mat(0x9cc0cf,.14,.12,{transparent:true,opacity:.26,depthWrite:false});
  const innerDark=mat(0x161c22,.95,.02);
  const warmGlow=mat(0xf2d29b,.38,0,{emissive:0xeeb968,emissiveIntensity:.58});
  const softLamp=mat(0xffebc2,.28,0,{emissive:0xffd27d,emissiveIntensity:.82});
  const nightWin=mat(0xffd78c,.30,0,{emissive:0xffba52,emissiveIntensity:0.0,transparent:true,opacity:0.0,depthWrite:false});

  hk.masonry(footpath,1.0,1.0,1);
  hk.masonry(rawConcrete,1.4,0.7,1);

  // Subtle realistic Wan Chai hillside datum: rises gently from NW corner [-1.92, 16.81] (y=0)
  // uphill toward Hing Wan St (+X) and East rear (-Z), matching real street gradients in photos.
  const gY=(x,z)=>Math.max(0,0.028*(x+1.92)+0.024*(16.81-z));

  // Shared key edges (all directed so +t points OUTWARD from building onto street/courtyard)
  const bhFront=edge([-1.92,16.81],[14.91,16.81]);          // Blue House Stone Nullah Lane front (16.83 m, +t = +Z)
  const bhKingSing=edge([-7.55,2.07],[-1.92,16.81]);        // Blue House No. 72 King Sing St flank (15.77 m, +t = WNW/NNE)
  const bhHingWan=edge([14.91,16.81],[14.86,6.49]);         // Blue House No. 74A Hing Wan St flank (10.32 m, +t = +X)
  const yhFront=edge([14.49,1.07],[14.84,-15.85]);          // Yellow House Hing Wan St front (16.92 m, +t = +X)
  const yhEast=edge([14.84,-15.85],[7.31,-16.04]);          // Yellow House east gable flank (7.53 m, +t = -Z)
  const yhWest=edge([6.98,0.88],[14.49,1.07]);              // Yellow House west flank facing Blue House gap (+t = +Z)
  const ohCourt=edge([-13.24,-12.21],[-3.69,-12.04]);       // Orange House courtyard Ghost Wall (9.55 m, +t = +Z)
  const ohKingSing=edge([-14.91,-16.81],[-13.24,-12.21]);   // Orange House narrow King Sing St front (4.89 m, +t = -X)
  const ohEast=edge([-3.82,-16.52],[-14.91,-16.81]);        // Orange House rear east lane wall (11.09 m, +t = -Z)

  // Blueprint registrations for close/details.js (Blender meshes + crisp signage + streetscape)
  const corbelSpecs=[];
  const balustradeSpecs=[];
  const yellowPedimentSpecs=[];
  const yellowSpandrelSpecs=[];
  const nightLitMeshes=[];

  // Helper: pitched Lingnan clay-tile roof over rectangle [x0..x1, z0..z1] with ridge along Z
  function pitchedRoofZ(x0,x1,z0,z1,yEave,yRidge,wallMat,gableEnds=true){
    const xm=(x0+x1)/2,w=x1-x0,d=z1-z0;
    // Two sloped clay tile planes
    face(roof,clayTile,[x0,yEave,z0],[x0,yEave,z1],[xm,yRidge,z1],[xm,yRidge,z0]);
    face(roof,clayTile,[xm,yRidge,z0],[xm,yRidge,z1],[x1,yEave,z1],[x1,yEave,z0]);
    // Ridge beam
    box(roof,clayRidge,xm,yRidge+0.06,(z0+z1)/2,0.22,0.16,d+0.12);
    // Party-wall parapet cheeks along x0 & x1 (stepped above roof slope)
    if(gableEnds){
      face(roof,wallMat,[x0,yEave,z1],[x1,yEave,z1],[xm,yRidge,z1]);
      face(roof,wallMat,[x1,yEave,z0],[x0,yEave,z0],[xm,yRidge,z0]);
    }
    // Subtle sloped tile ribs in !far
    if(!far){
      const nRib=Math.max(4,Math.round(d/0.55));
      for(let i=0;i<=nRib;i++){
        const zz=z0+d*i/nRib;
        beam(roof,clayRidge,[x0+0.08,yEave+0.03,zz],[xm,yRidge+0.03,zz],0.04,0.04);
        beam(roof,clayRidge,[x1-0.08,yEave+0.03,zz],[xm,yRidge+0.03,zz],0.04,0.04);
      }
    }
  }

  // Helper: pitched Lingnan clay-tile roof with ridge along X (for Yellow House)
  function pitchedRoofX(x0,x1,z0,z1,yEave,yRidge,wallMat){
    const zm=(z0+z1)/2,d=z1-z0;
    face(roof,clayTile,[x0,yEave,z0],[x1,yEave,z0],[x1,yRidge,zm],[x0,yRidge,zm]);
    face(roof,clayTile,[x0,yRidge,zm],[x1,yRidge,zm],[x1,yEave,z1],[x0,yEave,z1]);
    box(roof,clayRidge,(x0+x1)/2,yRidge+0.06,zm,x1-x0+0.12,0.16,0.22);
    face(roof,wallMat,[x0,yEave,z0],[x0,yRidge,zm],[x0,yEave,z1]);
    face(roof,wallMat,[x1,yEave,z1],[x1,yRidge,zm],[x1,yEave,z0]);
    if(!far){
      const nRib=Math.max(4,Math.round((x1-x0)/0.55));
      for(let i=0;i<=nRib;i++){
        const xx=x0+(x1-x0)*i/nRib;
        beam(roof,clayRidge,[xx,yEave+0.03,z0+0.08],[xx,yRidge+0.03,zm],0.04,0.04);
        beam(roof,clayRidge,[xx,yEave+0.03,z1-0.08],[xx,yRidge+0.03,zm],0.04,0.04);
      }
    }
  }

  // Helper: framed multi-pane Tong Lau casement window on edge e
  function casementWin(e,u,yBot,w,h,frameMat,wallT=0,cols=2,rows=4,withHood=true,hoodMat=whiteTrim,archTop=false,litNight=false){
    const yc=yBot+h/2;
    // Recessed dark interior + reflective glass + optional warm night overlay
    e.panel(body,innerDark,u,yc,wallT-0.06,w-0.06,h-0.06,0.12);
    e.panel(body,winGlass,u,yc,wallT+0.02,w-0.08,h-0.08,0.025);
    if(litNight) e.panel(body,nightWin,u,yc,wallT+0.036,w-0.12,h-0.12,0.012);
    // Projecting concrete window sill
    e.panel(body,whiteTrim,u,yBot-0.055,wallT+0.08,w+0.20,0.10,0.20);
    // Optional sloped projecting sun-hood (drip lintel)
    if(withHood){
      e.panel(body,hoodMat,u,yBot+h+0.06,wallT+0.12,w+0.26,0.09,0.28);
      if(!far){
        for(const s of [-1,1]) e.panel(body,hoodMat,u+s*(w/2+0.07),yBot+h-0.02,wallT+0.07,0.07,0.12,0.14);
      }
    }
    // Optional segmental arch eyebrow for Yellow House Nos. 6 & 8 2/F
    if(archTop){
      const nSeg=far?4:8;
      for(let i=0;i<nSeg;i++){
        const a0=-0.38+0.76*i/nSeg,a1=-0.38+0.76*(i+1)/nSeg,am=(a0+a1)/2;
        const ux=u+Math.sin(am)*(w*0.66),yy=yBot+h-0.08+Math.cos(am)*0.22;
        e.panel(body,frameMat,ux,yy,wallT+0.045,w/nSeg+0.04,0.08,0.07);
      }
    }
    // Outer window perimeter frame
    for(const s of [-1,1]){
      e.panel(body,frameMat,u+s*(w/2-0.035),yc,wallT+0.045,0.07,h,0.07);
      e.panel(body,frameMat,u,yc+s*(h/2-0.035),wallT+0.045,w,0.07,0.07);
    }
    if(far){
      e.panel(body,frameMat,u,yc,wallT+0.05,0.05,h,0.04);
      e.panel(body,frameMat,u,yc,wallT+0.05,w,0.05,0.04);
      return;
    }
    for(let i=1;i<cols;i++)
      e.panel(body,frameMat,u-w/2+w*i/cols,yc,wallT+0.05,0.042,h-0.08,0.05);
    for(let j=1;j<rows;j++)
      e.panel(body,frameMat,u,yBot+h*j/rows,wallT+0.05,w-0.08,0.034,0.045);
  }

  // Helper: tall louvered French balcony door with folding timber shutters (Blue House 1/F-3/F!)
  function frenchDoor(e,u,yFloor,w,h,shutterMat,wallT=0,litNight=false){
    const yc=yFloor+h/2;
    const transomH=0.52,doorH=h-transomH;
    // Recessed room opening & glass
    e.panel(body,innerDark,u,yc,wallT-0.09,w-0.06,h-0.06,0.16);
    e.panel(body,winGlass,u,yc,wallT+0.02,w-0.08,h-0.08,0.025);
    if(litNight) e.panel(body,nightWin,u,yFloor+doorH*0.66,wallT+0.036,w-0.14,doorH*0.54,0.012);
    // Outer frame & transom divider bar
    for(const s of [-1,1]) e.panel(body,shutterMat,u+s*(w/2-0.04),yc,wallT+0.05,0.08,h,0.09);
    e.panel(body,shutterMat,u,yFloor+h-0.04,wallT+0.05,w,0.08,0.09);
    e.panel(body,shutterMat,u,yFloor+doorH,wallT+0.05,w,0.07,0.09);
    // Center meeting stile & lower louvered/paneled wooden kick-door section (authentic 1920s Tong Lau!)
    e.panel(body,shutterMat,u,yFloor+doorH/2,wallT+0.055,0.065,doorH,0.07);
    e.panel(body,shutterMat,u,yFloor+0.48,wallT+0.042,w-0.10,0.96,0.045);
    if(!far){
      // Upper glazed door muntins & transom panes
      for(const my of [1.34,1.76]) e.panel(body,shutterMat,u,yFloor+my,wallT+0.052,w-0.12,0.035,0.045);
      for(let i=1;i<=2;i++) e.panel(body,shutterMat,u-w/2+w*i/3,yFloor+doorH+transomH/2,wallT+0.05,0.032,transomH,0.05);
      // Pair of louvered wooden shutter leaves hinged cleanly at the sides (folded open!)
      for(const s of [-1,1]){
        const leafU=u+s*(w/2+0.13);
        e.panel(body,shutterMat,leafU,yFloor+doorH/2,wallT+0.10,0.28,doorH-0.06,0.045);
        for(let ly=0.22;ly<doorH-0.25;ly+=0.18){
          e.panel(body,shutterMat,leafU,yFloor+ly,wallT+0.13,0.22,0.035,0.035);
        }
      }
    }
  }

  // ============================================================================
  // 1. BLUE HOUSE (藍屋 · 72, 72A, 74, 74A Stone Nullah Lane, OSM way/405793051)
  // ============================================================================
  // Exact stepped elevations: Lower pair (72 & 72A) vs Upper pair (74 & 74A, +0.56 m higher!)
  const BH_LO={y0:0.00,y1:4.25,y2:7.80,y3:11.35,y4:14.90,parapet:15.48,ridge:16.45,balD:1.22};
  const BH_HI={y0:0.42,y1:4.81,y2:8.36,y3:11.91,y4:15.46,parapet:16.06,ridge:17.02,balD:1.48};

  // --- 1A. Structural massing shells matching exact OSM polygon way/405793051 ---
  // No. 72 (trapezoidal King Sing St corner block, blueWall)
  const poly72=[[-7.55,2.07],[-2.99,2.43],[-1.70,6.17],[2.30,6.17],[2.30,16.81],[-1.92,16.81]];
  slab(body,blueWall,poly72,0.0,BH_LO.parapet);
  // No. 72A (main block X=2.30..6.50, Z=6.58..16.81 + rear kitchen annex X=2.29..4.56, Z=3.75..6.58)
  // Note: G/F front bay of 72A is recessed for Hong Kong House of Stories shopfront!
  box(body,blueWall,4.40,BH_LO.y1/2,11.00,4.20,BH_LO.y1,8.84); // 72A G/F core recessed 1.39m behind Z=16.81
  box(body,blueWall,4.40,(BH_LO.y1+BH_LO.parapet)/2,11.69,4.20,BH_LO.parapet-BH_LO.y1,10.24);
  // 72A G/F flanking shopfront piers & header lintel
  box(body,blueWall,2.48,BH_LO.y1/2,16.12,0.38,BH_LO.y1,1.38);
  box(body,blueWall,6.12,BH_LO.y1/2,16.12,0.78,BH_LO.y1,1.38);
  box(body,blueWall,4.40,BH_LO.y1-0.44,16.12,4.20,0.88,1.38);
  // 72A rear kitchen annex protruding to Z=3.75
  box(body,blueWall,3.43,(BH_LO.parapet-0.4)/2,5.17,2.27,BH_LO.parapet-0.4,2.84);

  // No. 74 (blueWall, stepped UP +0.56 m! X=6.50..10.70, Z=6.58..16.81 + shared rear annex X=7.40..11.78, Z=3.72..6.58)
  box(body,blueWall,8.60,BH_HI.y1/2,10.90,4.20,BH_HI.y1,8.64); // 74 G/F core recessed 1.59m behind Z=16.81
  box(body,blueWall,8.60,(BH_HI.y1+BH_HI.parapet)/2,11.69,4.20,BH_HI.parapet-BH_HI.y1,10.24);
  box(body,blueWall,6.73,BH_HI.y1/2,16.02,0.46,BH_HI.y1,1.58);
  box(body,blueWall,10.47,BH_HI.y1/2,16.02,0.46,BH_HI.y1,1.58);
  box(body,blueWall,8.60,BH_HI.y1-0.55,16.02,4.20,1.10,1.58);
  // 74 rear kitchen annex (blue half X=7.40..10.70, white half X=10.70..11.78)
  box(body,blueWall,9.05,(BH_HI.parapet-0.5)/2,5.15,3.30,BH_HI.parapet-0.5,2.86);
  box(body,whiteWall,11.24,(BH_HI.parapet-0.5)/2,5.15,1.08,BH_HI.parapet-0.5,2.86);

  // No. 74A (ICONIC PALE GREY-WHITE WALL!, X=10.70..14.91, Z=6.49..16.81, stepped UP +0.56 m!)
  box(body,whiteWall,12.80,BH_HI.y1/2,10.86,4.21,BH_HI.y1,8.74); // 74A G/F core recessed 1.58m for 土作坊 shop
  box(body,whiteWall,12.80,(BH_HI.y1+BH_HI.parapet)/2,11.65,4.21,BH_HI.parapet-BH_HI.y1,10.32);
  box(body,whiteWall,10.90,BH_HI.y1/2,16.02,0.40,BH_HI.y1,1.58);
  box(body,whiteWall,14.63,BH_HI.y1/2,16.02,0.56,BH_HI.y1,1.58);
  box(body,whiteWall,12.80,BH_HI.y1-0.46,16.02,4.21,0.92,1.58);

  // --- 1B. Blue House Pitched Cantonese Clay-Tile Roofs (ridges parallel to Stone Nullah Lane along X!) ---
  // Verified from 02_exterior_2023.jpg, 03_blue_2020.jpg, 04_blue_2018.jpg & LandsD Z20 ortho:
  // Clean horizontal stepped front parapets (NO pointy triangles poking over Stone Nullah Lane!),
  // double-pitched clay-tile roofs sloping toward front balcony eave (+Z) & rear courtyard (-Z),
  // separated by raised party-wall coping ribs between units 72, 72A, 74, and 74A!
  // Lower pair (Nos. 72 & 72A) main pitched roof (X=-1.86..6.48, Z=6.62..16.58)
  pitchedRoofX(-1.86,6.48,6.62,16.58,BH_LO.parapet-0.10,BH_LO.ridge,blueWall);
  // Trapezoidal King Sing St north wing roof deck (weathered grey flat concrete deck inside blue parapet!)
  slab(roof,rawConcrete,[[-7.32,2.24],[-3.06,2.58],[-1.84,6.24],[-1.84,16.56]],BH_LO.parapet-0.18,0.22);
  // Raised parapet wall enclosing the north King Sing wing edge (matching 02_exterior_2023 & 03_blue_2020!)
  bhKingSing.panel(roof,blueWall,0,BH_LO.parapet+0.08,-0.14,bhKingSing.w,0.48,0.28);
  bhKingSing.panel(roof,whiteTrim,0,BH_LO.parapet+0.34,-0.14,bhKingSing.w+0.06,0.08,0.34);
  // Upper pair (Nos. 74 & 74A, stepped UP +0.56 m!) main pitched roof (X=6.52..14.84, Z=6.58..16.58)
  pitchedRoofX(6.52,14.84,6.58,16.58,BH_HI.parapet-0.10,BH_HI.ridge,whiteWall);
  // Subtle party-wall divider parapets between units 72 / 72A / 74 / 74A (following the roof profile cleanly)
  for(const [px,yP,wm] of [[-1.88,BH_LO.parapet,blueWall],[2.30,BH_LO.parapet,blueWall],[6.50,BH_HI.parapet,blueWall],[10.70,BH_HI.parapet,whiteWall],[14.84,BH_HI.parapet,whiteWall]]){
    box(roof,wm,px,yP+0.04,11.60,0.26,0.52,10.05);
    box(roof,whiteTrim,px,yP+0.32,11.60,0.32,0.08,10.12);
  }
  // Small pale-grey rooftop stair bulkhead peeking behind 72A/74 (verified 02_exterior_2023.jpg!)
  box(roof,rawConcrete,5.35,BH_HI.parapet+0.88,7.90,2.35,1.80,2.45);
  box(roof,whiteTrim,5.35,BH_HI.parapet+1.82,7.90,2.46,0.10,2.56);
  // Flat concrete roof coping on rear annexes
  box(roof,rawConcrete,3.43,BH_LO.parapet-0.38,5.17,2.24,0.12,2.80);
  box(roof,rawConcrete,9.59,BH_HI.parapet-0.48,5.15,4.34,0.12,2.82);
  // Crisp horizontal stepped front parapet wall & white coping above 3/F eaves
  bhFront.panel(roof,blueWall,-4.21,BH_LO.parapet+0.08,-0.12,8.46,0.42,0.26);
  bhFront.panel(roof,whiteTrim,-4.21,BH_LO.parapet+0.32,-0.12,8.50,0.09,0.32);
  bhFront.panel(roof,blueWall,2.10,BH_HI.parapet+0.08,-0.12,4.24,0.42,0.26);
  bhFront.panel(roof,whiteWall,6.31,BH_HI.parapet+0.08,-0.12,4.22,0.42,0.26);
  bhFront.panel(roof,whiteTrim,4.21,BH_HI.parapet+0.32,-0.12,8.50,0.09,0.32);

  // --- 1C. Iconic Cantilevered Balconies, Corbel Brackets, Iron Posts & French Doors (1/F, 2/F, 3/F) ---
  // Note: bhFront runs X=-1.92..+14.91 (midX = +6.495, w = 16.83 m), so u = X - 6.495!
  const uFromX=x=>x-6.495;
  const pairs=[
    {x0:-1.92,x1:6.50,Y:BH_LO,isHi:false,units:[
      {x0:-1.92,x1:2.30,shutter:blueShutter,railMat:ironBlue,postMat:ironBlue},
      {x0:2.30,x1:6.50,shutter:blueShutter,railMat:ironBlue,postMat:ironBlue},
    ]},
    {x0:6.50,x1:14.91,Y:BH_HI,isHi:true,units:[
      {x0:6.50,x1:10.70,shutter:blueShutter,railMat:ironBlue,postMat:ironBlue},
      {x0:10.70,x1:14.91,shutter:heritageGreen,railMat:ironDark,postMat:ironDark},
    ]},
  ];

  for(const pair of pairs){
    const uA=uFromX(pair.x0),uB=uFromX(pair.x1),uMid=(uA+uB)/2,pairW=pair.x1-pair.x0;
    const D=pair.Y.balD;
    const floors=[pair.Y.y1,pair.Y.y2,pair.Y.y3];
    // 3 cantilevered balcony slabs + 4th-level cantilevered roof eave canopy!
    for(let fi=0;fi<4;fi++){
      const yf=fi<3?floors[fi]:pair.Y.y4;
      const slabH=fi<3?0.18:0.16;
      // Crisp white cantilevered balcony floor slab (projects from t=0 to t=D!)
      bhFront.panel(body,whiteTrim,uMid,yf-slabH/2,D/2,pairW+0.04,slabH,D);
      // Thin shadow drip molding on front fascia edge
      bhFront.panel(body,whiteTrim,uMid,yf-slabH-0.02,D-0.04,pairW+0.08,0.05,0.10);
      // 5 bracket lines per pair (every ~2.10 m across the 8.41 m pair!)
      for(let bi=0;bi<=4;bi++){
        const bx=pair.x0+0.12+(pairW-0.24)*bi/4;
        const bu=uFromX(bx);
        if(far){
          // Clean stepped bracket silhouette for distant map LOD
          bhFront.panel(body,whiteTrim,bu,yf-slabH-0.14,D*0.44,0.16,0.26,D*0.86);
        }else{
          // Register exact Blender sculpted ogee concrete corbel bracket!
          corbelSpecs.push({e:bhFront,u:bu,y:yf-slabH,t:0.0,scaleD:D/1.18});
        }
      }
      // Roof overhang slanted white ceiling soffit on fi===3
      if(fi===3){
        bhFront.panel(roof,whiteTrim,uMid,yf+0.10,D*0.48,pairW+0.06,0.10,D+0.04);
      }
    }

    // Slender vertical round iron support columns rising between balcony slabs
    for(let ui=0;ui<pair.units.length;ui++){
      const unit=pair.units[ui];
      const ux0=uFromX(unit.x0),ux1=uFromX(unit.x1),uw=unit.x1-unit.x0;
      const postUs=[ux0+0.10,(ux0+ux1)/2,ux1-0.10];
      for(let fi=0;fi<3;fi++){
        const yf=floors[fi],hCol=(fi<2?floors[fi+1]:pair.Y.y4)-yf-0.16;
        // 2 tall louvered French doors per unit per floor! (select rooms glow warmly at night)
        for(let di=0;di<2;di++){
          const du=di===0?-uw*0.24:+uw*0.24;
          const lit=((fi+ui+di)%2===0);
          frenchDoor(bhFront,(ux0+ux1)/2+du,yf,1.16,2.74,unit.shutter,0.0,lit);
        }
        // Slender vertical iron support posts along balcony outer edge
        for(const pu of postUs){
          const [px,,pz]=bhFront.pt(pu,0,D-0.08);
          tube(body,unit.postMat,px,yf+hCol/2,pz,0.028,hCol,0.028,far?6:10);
        }
        // Dark timber top handrail along outer edge of wrought-iron balustrade
        bhFront.panel(body,darkWood,(ux0+ux1)/2,yf+0.96,D-0.08,uw+0.02,0.055,0.075);
        // Balustrade panels: simplified rails in far, sculpted Blender filigree in !far!
        for(const half of [-1,1]){
          const panelU=(ux0+ux1)/2+half*(uw*0.25);
          if(far){
            bhFront.panel(body,unit.railMat,panelU,yf+0.50,D-0.08,uw*0.48,0.82,0.035);
          }else{
            balustradeSpecs.push({e:bhFront,u:panelU,y:yf,t:D-0.08,mat:unit.railMat,sx:(uw*0.49)/2.02});
          }
        }
      }
    }
    // Open vertical-bar end-return balustrades & dark timber handrails at outer sides of each pair (uA & uB)
    for(const endSide of [-1,1]){
      const endU=endSide<0?(uA+0.08):(uB-0.08);
      const rMat=endSide>0&&pair.isHi?ironDark:ironBlue;
      for(let fi=0;fi<3;fi++){
        const yf=floors[fi];
        bhFront.panel(body,darkWood,endU,yf+0.96,D/2,0.07,0.055,D);
        bhFront.panel(body,rMat,endU,yf+0.88,D/2,0.032,0.032,D-0.06);
        bhFront.panel(body,rMat,endU,yf+0.09,D/2,0.032,0.032,D-0.06);
        const nSide=far?3:6;
        for(let k=0;k<=nSide;k++){
          bhFront.panel(body,rMat,endU,yf+0.49,0.08+(D-0.16)*k/nSide,0.022,0.80,0.022);
        }
      }
    }
  }

  // --- 1D. Blue House G/F Stone Nullah Lane Authentic Shopfronts (72, 72A, 74, 74A) ---
  // No. 72 G/F: narrow recessed dark timber staircase entrance door (X=+0.15 -> u=-6.34) + 3 granite steps!
  const u72Door=uFromX(0.18);
  bhFront.panel(base,innerDark,u72Door,1.52,-0.14,1.06,2.60,0.34);
  bhFront.panel(base,darkWood,u72Door,1.52,-0.04,0.96,2.52,0.10);
  // 3 granite steps leading up to No. 72 staircase door (verified 14_kingsing_aug2022.jpg!)
  for(let s=0;s<3;s++){
    bhFront.panel(base,stoneGranite,u72Door,0.09+s*0.14,0.48-s*0.16,1.22,0.14,0.32);
  }
  // Vertical white signboard base hint on left corner (full calligraphy in close/details.js!)
  if(far) bhFront.panel(base,whiteTrim,uFromX(-1.38),1.92,0.06,0.84,2.85,0.06);

  // No. 72A G/F: 香港故事館 Hong Kong House of Stories (X=2.68..5.74, u=-3.81..-0.75, center u=-2.28, w=3.06 m!)
  const u72a=uFromX(4.21);
  // Recessed museum floor, dark brown 4-leaf folding timber doors & warm lit exhibition room behind clear glass
  bhFront.panel(base,stoneGranite,u72a,0.18,-0.25,3.14,0.36,1.60);
  bhFront.panel(base,stoneGranite,u72a,0.08,0.44,3.10,0.16,0.42);
  bhFront.panel(base,warmWood,u72a,1.72,-1.18,2.94,2.85,0.12);
  bhFront.panel(base,warmGlow,u72a,2.30,-1.06,2.55,1.20,0.06); // warm lit exhibition display wall inside 72A
  bhFront.panel(base,clearShopGlass,u72a,2.15,-0.16,2.98,1.50,0.03);
  // Dark espresso 4-leaf wooden door stiles & lower kick panels (verified 09_shop_ss2_2021.jpg!)
  bhFront.panel(base,darkWood,u72a,0.96,-0.12,3.02,1.15,0.08);
  for(let k=-2;k<=2;k++) bhFront.panel(base,darkWood,u72a+k*0.74,1.85,-0.11,0.09,2.92,0.09);
  bhFront.panel(base,darkWood,u72a,3.08,-0.02,3.08,0.68,0.12); // fascia backing for 香港故事館 plaque
  if(!far){
    for(let b=-12;b<=12;b++) bhFront.panel(base,ironDark,u72a+b*0.12,2.15,-0.14,0.018,1.18,0.018);
  }

  // No. 74 G/F: Wide open recessed timber-framed community shopfront (X=6.96..10.24, u=+2.10, w=3.28 m!)
  const u74=uFromX(8.60);
  bhFront.panel(base,stoneGranite,u74,0.32,-0.40,3.34,0.64,1.95);
  bhFront.panel(base,stoneGranite,u74,0.16,0.52,1.95,0.32,0.62); // concrete bench/step block seen in 02_exterior_2023!
  bhFront.panel(base,warmWood,u74,2.05,-1.48,3.16,2.95,0.14);
  bhFront.panel(base,warmGlow,u74,2.22,-1.36,2.70,1.75,0.06); // warm timber cafe interior glow visible from street!
  bhFront.panel(base,warmWood,u74-0.85,1.55,-0.95,0.95,1.20,0.55); // wooden shop counter inside
  bhFront.panel(base,clearShopGlass,u74,2.02,-0.16,3.18,2.85,0.03);
  for(const s of [-1,1]) bhFront.panel(base,darkWood,u74+s*1.58,2.08,-0.08,0.14,3.10,0.18);
  for(const mu of [-0.72,0.72]) bhFront.panel(base,darkWood,u74+mu,2.02,-0.10,0.07,2.85,0.08);
  bhFront.panel(base,darkWood,u74,3.55,-0.02,3.26,0.48,0.16);
  // Warm illuminated transom lightbox above No. 74 (verified 02_exterior_2023.jpg!)
  bhFront.panel(base,softLamp,u74,3.55,0.07,2.88,0.34,0.06);

  // No. 74A G/F: Deep heritage-green multi-pane timber shopfront (土作坊, X=11.10..14.35, u=+6.23, w=3.25 m!)
  const u74a=uFromX(12.73);
  bhFront.panel(base,stoneGranite,u74a,0.38,-0.40,3.30,0.72,1.95);
  bhFront.panel(base,warmWood,u74a,2.10,-1.46,3.12,3.00,0.14);
  bhFront.panel(base,warmGlow,u74a,1.88,-1.34,2.65,1.85,0.06); // warm open shop interior
  bhFront.panel(base,clearShopGlass,u74a,3.36,-0.12,3.14,0.96,0.03);
  // Iconic dark heritage-green upper grid transom (6 cols x 3 rows!) & open green timber shopfront side panels
  bhFront.panel(base,heritageGreen,u74a,3.84,-0.04,3.24,0.12,0.14);
  bhFront.panel(base,heritageGreen,u74a,2.88,-0.04,3.24,0.12,0.14);
  for(const s of [-1,1]) bhFront.panel(base,heritageGreen,u74a+s*1.58,2.24,-0.04,0.12,3.34,0.14);
  for(let k=-2;k<=2;k++) bhFront.panel(base,heritageGreen,u74a+k*0.54,3.36,-0.04,0.045,0.96,0.08);
  if(!far){
    for(const ty of [3.12,3.36,3.60]) bhFront.panel(base,heritageGreen,u74a,ty,-0.04,3.20,0.04,0.07);
    for(const s of [-1,1]) bhFront.panel(base,heritageGreen,u74a+s*1.12,1.78,-0.06,0.78,2.15,0.08);
    // Warm traditional green-and-gold carved wooden mezzanine loft glimpse inside 74A (verified 10_no74a_2019.jpg!)
    bhFront.panel(base,heritageGreen,u74a,2.55,-1.18,2.90,0.22,0.36);
    bhFront.panel(base,mat(0xa83226,.70,.05),u74a+0.25,3.15,-1.25,1.45,0.95,0.18);
  }
  // Black cast-iron vertical rainwater downpipe right on the blue/white seam between 74 and 74A (verified 04_blue_2018.jpg!)
  {
    const [dx,,dz]=bhFront.pt(uFromX(10.68),0,0.08);
    tube(body,ironDark,dx,7.6,dz,0.055,15.2,0.055,far?6:10);
  }

  // --- 1E. Blue House King Sing Street Angled Flank (No. 72: Wah To Hospital Entrance & 連窗!) ---
  // bhKingSing runs from [-7.55, 2.07] (u=-7.885, courtyard end) to [-1.92, 16.81] (u=+7.885, Stone Nullah corner!)
  // Wah To Hospital ceremonial entrance sits near the front half: center u = +3.35 m (3.2..6.8 m from corner)!
  const uHT=3.45;
  // Twin square plastered granite-plinth columns flanking 4 granite steps & recessed temple doors + accordion gate!
  // Mounted proud of t=0 blueWall (t=+0.02..+0.12), recessed cleanly behind the projecting columns (front face t=+0.26)!
  bhKingSing.panel(base,innerDark,uHT,1.82,0.02,1.94,2.92,0.03);
  bhKingSing.panel(base,darkWood,uHT,1.76,0.055,1.76,2.76,0.05);
  // Raised mahogany double-door vertical panels & brass door handles (verified 08_huatuo_ss2_2021!)
  bhKingSing.panel(base,warmWood,uHT-0.44,1.66,0.085,0.68,2.24,0.025);
  bhKingSing.panel(base,warmWood,uHT+0.44,1.66,0.085,0.68,2.24,0.025);
  bhKingSing.panel(base,ironDark,uHT,1.76,0.09,0.04,2.74,0.03); // center door seam
  const brassMat=metal(0xd4b05c,.45);
  for(const hs of [-0.09,0.09]) bhKingSing.panel(base,brassMat,uHT+hs,1.42,0.105,0.025,0.22,0.025);
  bhKingSing.panel(base,softLamp,uHT,3.12,0.06,1.68,0.12,0.04); // subtle warm doorway transom light
  // 4 granite entrance steps ascending into Wah To Hospital doorway
  for(let s=0;s<4;s++){
    bhKingSing.panel(base,stoneGranite,uHT,0.10+s*0.16,0.52-s*0.14,1.98,0.16,0.28);
  }
  // Twin flanking square classical columns (front face at t=+0.26) & side barred windows proud of t=0
  for(const s of [-1,1]){
    bhKingSing.panel(base,ironDark,uHT+s*1.12,0.38,0.13,0.48,0.76,0.34);
    bhKingSing.panel(base,whiteTrim,uHT+s*1.12,2.04,0.11,0.42,2.62,0.30);
    // Flanking dark timber barred windows beside the columns (uHT ± 1.72 m, proud of t=0!)
    bhKingSing.panel(base,stoneGranite,uHT+s*1.72,0.44,0.08,0.76,0.88,0.18);
    bhKingSing.panel(base,innerDark,uHT+s*1.72,1.72,0.025,0.72,1.68,0.04);
    bhKingSing.panel(base,darkWood,uHT+s*1.72,1.72,0.055,0.68,1.62,0.04);
    bhKingSing.panel(base,warmWood,uHT+s*1.72,1.72,0.08,0.52,1.42,0.02);
    if(!far){
      for(let kb=-2;kb<=2;kb++) bhKingSing.panel(base,ironDark,uHT+s*1.72+kb*0.14,1.72,0.10,0.018,1.58,0.018);
      for(const hy of [1.22,1.72,2.22]) bhKingSing.panel(base,ironDark,uHT+s*1.72,hy,0.10,0.68,0.018,0.018);
    }
    bhKingSing.panel(base,whiteTrim,uHT+s*1.72,2.66,0.08,0.76,0.14,0.18);
    // Transom opening above each side window (carved Blender urn sits here in !far!)
    bhKingSing.panel(base,innerDark,uHT+s*1.72,3.02,0.025,0.72,0.58,0.04);
  }
  // Stone plaque backing lintel (華陀醫院) & stepped white timber brackets under green canopy
  bhKingSing.panel(base,stoneGranite,uHT,3.62,0.08,2.52,0.72,0.14);
  for(const s of [-1,1]){
    bhKingSing.panel(base,whiteTrim,uHT+s*1.58,3.88,0.28,0.24,0.44,0.54);
  }
  // Distant LOD simplified green canopy; close/details.js mounts sculpted Blender huatuoCanopy + ridgeOrnaments + transomUrns!
  if(far){
    bhKingSing.panel(base,greenGlaze,uHT,4.28,0.46,4.85,0.48,0.92);
    bhKingSing.panel(base,whiteTrim,uHT+2.95,1.92,0.06,1.42,2.85,0.06); // 林鎮顯醫館 hint
    bhKingSing.panel(base,whiteTrim,uHT-2.62,1.92,0.06,0.80,2.85,0.06); // 陸麗燕跌打 hint
  }else{
    // Black wrought-iron accordion folding gate (伸縮鐵閘) cleanly visible at t=+0.13 in front of dark wood doors!
    bhKingSing.panel(base,ironDark,uHT,3.22,0.13,1.82,0.045,0.04);
    bhKingSing.panel(base,ironDark,uHT,0.72,0.13,1.82,0.035,0.035);
    for(let b=-5;b<=5;b++) bhKingSing.panel(base,ironDark,uHT+b*0.175,1.97,0.13,0.022,2.52,0.022);
    // Diagonal scissor lattice strips across the accordion gate (verified 08_huatuo_ss2_2021!)
    for(const yRow of [1.10,1.72,2.34]){
      for(let b=-4;b<=4;b+=2){
        const pA=bhKingSing.pt(uHT+b*0.175,yRow-0.28,0.13);
        const pB=bhKingSing.pt(uHT+(b+2)*0.175,yRow+0.28,0.13);
        const pC=bhKingSing.pt(uHT+b*0.175,yRow+0.28,0.13);
        const pD=bhKingSing.pt(uHT+(b+2)*0.175,yRow-0.28,0.13);
        beam(base,ironDark,pA,pB,0.015,0.015);
        beam(base,ironDark,pC,pD,0.015,0.015);
      }
    }
  }
  // Horizontal string-course mouldings along King Sing St flank (only 1/F ledge & roof cornice are white in 02/03 photos!)
  bhKingSing.panel(body,whiteTrim,0,4.24,0.05,bhKingSing.w+0.04,0.12,0.14);
  bhKingSing.panel(body,whiteTrim,0,14.88,0.05,bhKingSing.w+0.04,0.14,0.16);
  // Subtle blue-painted cornice bands on 2/F & 3/F
  for(const yStr of [7.78,11.33]) bhKingSing.panel(body,blueDeep,0,yStr,0.03,bhKingSing.w,0.08,0.08);
  // 1/F ICONIC 6-BAY CONTINUOUS TIMBER WINDOW BAND (連窗!) directly above the Wah To canopy!
  casementWin(bhKingSing,uHT,4.85,4.15,1.95,blueShutter,0.0,6,3,true,blueDeep);
  // Rear bay windows along King Sing St (east half toward courtyard, u = -3.45 m)
  casementWin(bhKingSing,-3.35,1.05,1.18,2.15,darkWood,0.0,2,4,false);
  casementWin(bhKingSing,-3.35,4.85,1.18,2.05,blueShutter,0.0,2,4,true,blueDeep);
  // 2/F & 3/F paired casement windows along King Sing St (verified 02_exterior_2023 & 03_blue_2020!)
  for(const yFl of [8.48,12.02]){
    for(const wu of [uHT+1.35,uHT-1.35,-3.35]){
      casementWin(bhKingSing,wu,yFl,1.18,2.05,blueShutter,0.0,2,4,true,blueDeep);
    }
  }

  // --- 1F. Blue House No. 74A Hing Wan Street Pale-White Flank (verified 04_blue_2018 & 18_hingwan_2026!) ---
  // bhHingWan length = 10.32 m: 3 crisp vertical columns of deep heritage-green casement windows × 4 storeys!
  for(const yStr of [4.80,8.35,11.90,15.44]){
    bhHingWan.panel(body,whiteTrim,0,yStr,0.04,bhHingWan.w+0.04,0.12,0.12);
  }
  const hwCols=[-3.15,0.10,3.25];
  for(const wu of hwCols){
    // G/F tall barred heritage-green windows (verified 18_hingwan_2026.jpg!)
    casementWin(bhHingWan,wu,1.35,1.22,2.45,heritageGreen,0.0,2,5,false);
    // 1/F, 2/F, 3/F deep heritage-green windows with projecting white concrete drip hoods
    for(const yFl of [5.52,9.08,12.62]){
      casementWin(bhHingWan,wu,yFl,1.18,2.02,heritageGreen,0.0,2,4,true,whiteTrim);
    }
  }
  // Low white perimeter courtyard garden wall & gate closing the 5.4 m gap between 74A and Yellow House No. 2!
  box(body,whiteWall,14.68,2.15,3.78,0.34,2.85,5.44);
  box(body,whiteTrim,14.68,3.62,3.78,0.42,0.10,5.50);
  box(base,heritageGreen,14.84,1.90,3.78,0.08,2.25,1.65);

  // --- 1G. Blue House Rear Courtyard Facades (facing -Z toward courtyard & link bridges!) ---
  const bhRear72=edge([2.30,6.17],[-1.70,6.17]);
  const bhRear72a=edge([4.56,3.75],[2.29,3.76]);
  const bhRear74=edge([11.78,3.72],[7.40,3.72]);
  const bhRear74a=edge([14.86,6.49],[11.80,6.48]);
  for(const yFl of [4.55,8.10,11.65]){
    casementWin(bhRear72,0,yFl+0.3,1.25,1.95,blueShutter,0,2,3,false);
    casementWin(bhRear72a,0,yFl+0.3,1.10,1.95,blueShutter,0,2,3,false);
    casementWin(bhRear74,-0.9,yFl+0.5,1.15,1.95,blueShutter,0,2,3,false);
    casementWin(bhRear74,1.1,yFl+0.5,1.15,1.95,heritageGreen,0,2,3,false);
    casementWin(bhRear74a,0,yFl+0.5,1.15,1.95,heritageGreen,0,2,3,false);
  }

  // ============================================================================
  // 2. YELLOW HOUSE (黃屋 · 2-8 Hing Wan Street, 3-Storey Art Deco Tong Lau, way/742102542)
  // ============================================================================
  // 4 bays along Hing Wan St (Z=+1.07 to -15.85, len=16.92 m), stepped UP +0.48 m between 2-4 and 6-8!
  const YH_LO={y0:0.90,y1:4.65,y2:8.20,y3:11.75,parapet:12.88,ridge:13.95};
  const YH_HI={y0:1.25,y1:5.13,y2:8.68,y3:12.23,parapet:13.38,ridge:14.48};

  // Main front blocks (West pair 2-4: Z=-7.39..+1.07; East pair 6-8: Z=-15.85..-7.39)
  const yhPolyLo=[[14.49,1.07],[14.66,-7.39],[7.13,-7.39],[6.98,0.88]];
  const yhPolyHi=[[14.66,-7.39],[14.84,-15.85],[7.31,-16.04],[7.13,-7.39]];
  slab(body,yellowWall,yhPolyLo,0.0,YH_LO.y3);
  slab(body,yellowWall,yhPolyHi,0.0,YH_HI.y3);
  // Two twin rear kitchen/annex wings protruding into courtyard (exact OSM way/742102542!)
  slab(body,yellowWall,[[7.03,-1.10],[3.10,-1.19],[3.19,-5.60],[7.09,-5.50]],0.0,YH_LO.y3-0.35);
  slab(body,yellowWall,[[7.17,-9.53],[3.22,-9.63],[3.32,-14.04],[7.26,-13.94]],0.0,YH_HI.y3-0.35);

  // Pitched Cantonese clay-tile roofs on Yellow House (ridges PARALLEL to Hing Wan St along Z -> pitchedRoofZ!)
  // Matches 17_yellow_2021.jpg & LandsD Z20 ortho: clean horizontal Hing Wan St parapet + solid east/west gable triangles!
  pitchedRoofZ(7.04,14.34,-7.39,0.96,YH_LO.y3-0.02,YH_LO.ridge,yellowWall,true);
  pitchedRoofZ(7.24,14.66,-15.88,-7.39,YH_HI.y3-0.02,YH_HI.ridge,yellowWall,true);
  // Solid thick east & west gable end walls directly supporting the sloped clay-tile gable coping (ZERO hollow V-frame!)
  {
    const xL=7.26,xR=14.78,xM=(xL+xR)/2,zOut=-15.96,zIn=-15.70;
    const yB=YH_HI.y3-0.04,yT=YH_HI.ridge+0.14;
    // Outer face, inner face & sloped coping edges of solid East gable parapet wall
    face(roof,yellowWall,[xL,yB,zOut],[xR,yB,zOut],[xM,yT,zOut]);
    face(roof,yellowWall,[xR,yB,zIn],[xL,yB,zIn],[xM,yT,zIn]);
    face(roof,clayRidge,[xL,yB,zOut],[xM,yT,zOut],[xM,yT,zIn],[xL,yB,zIn]);
    face(roof,clayRidge,[xM,yT,zOut],[xR,yB,zOut],[xR,yB,zIn],[xM,yT,zIn]);
    // Sloped weathered coping trim seated directly atop the solid east gable wall
    beam(roof,clayRidge,[xR,yB+0.08,zOut],[xM,yT+0.08,zOut],0.26,0.30);
    beam(roof,clayRidge,[xL,yB+0.08,zOut],[xM,yT+0.08,zOut],0.26,0.30);
    // Solid West gable end wall at Z=+0.96 (Nos. 2-4 west flank)
    const wL=7.02,wR=14.42,wM=(wL+wR)/2,wzOut=1.02,wzIn=0.78,wyB=YH_LO.y3-0.04,wyT=YH_LO.ridge+0.10;
    face(roof,yellowWall,[wR,wyB,wzOut],[wL,wyB,wzOut],[wM,wyT,wzOut]);
    face(roof,yellowWall,[wL,wyB,wzIn],[wR,wyB,wzIn],[wM,wyT,wzIn]);
    face(roof,clayRidge,[wL,wyB,wzIn],[wM,wyT,wzIn],[wM,wyT,wzOut],[wL,wyB,wzOut]);
    face(roof,clayRidge,[wM,wyT,wzIn],[wR,wyB,wzIn],[wR,wyB,wzOut],[wM,wyT,wzOut]);
  }
  // Flat concrete roofs over the twin rear kitchen annexes
  slab(roof,rawConcrete,[[7.03,-1.10],[3.10,-1.19],[3.19,-5.60],[7.09,-5.50]],YH_LO.y3-0.36,0.14);
  slab(roof,rawConcrete,[[7.17,-9.53],[3.22,-9.63],[3.32,-14.04],[7.26,-13.94]],YH_HI.y3-0.36,0.14);

  // Yellow House Hing Wan Street Facade: 4 distinct shophouse bays (Nos. 2, 4, 6, 8) verified 17_yellow_2021.jpg!
  const yhBayW=yhFront.w/4; // 4.23 m per bay
  for(let bi=0;bi<4;bi++){
    const uBay=-yhFront.w/2+yhBayW*(bi+0.5);
    const isEastPair=bi>=2; // Nos. 6 & 8 have exposed red brick G/F piers, triangular pediments & arched 2/F windows!
    const Y=isEastPair?YH_HI:YH_LO;

    // Vertical pilasters framing each shophouse bay (pale cream stucco)
    for(const s of [-1,1]){
      yhFront.panel(body,yellowTrim,uBay+s*(yhBayW/2-0.18),(Y.y1+Y.parapet)/2,0.06,0.34,Y.parapet-Y.y1,0.14);
    }

    // Ground floor portals: exposed red Cantonese brickwork on Nos. 6 & 8, cream stucco on Nos. 2 & 4!
    const gPierMat=isEastPair?redBrick:yellowWall;
    for(const s of [-1,1]){
      yhFront.panel(body,gPierMat,uBay+s*(yhBayW/2-0.34),(Y.y0+Y.y1)/2,0.05,0.68,Y.y1-Y.y0,0.16);
    }
    // Recessed G/F warm paneled multi-leaf timber doors, glass transom & warm shop glow (verified 17_yellow_2021!)
    yhFront.panel(base,innerDark,uBay,Y.y0+1.52,-0.10,2.85,3.04,0.10);
    yhFront.panel(base,darkWood,uBay,Y.y0+1.45,0.01,2.82,2.92,0.08);
    yhFront.panel(base,warmGlow,uBay,Y.y0+2.18,0.04,2.46,0.88,0.04);
    for(let k=-2;k<=2;k++) yhFront.panel(base,darkWood,uBay+k*0.64,Y.y0+1.45,0.06,0.09,2.88,0.07);
    yhFront.panel(base,warmWood,uBay,Y.y0+0.96,0.06,2.62,1.15,0.05);
    yhFront.panel(base,clearShopGlass,uBay,Y.y0+2.18,0.07,2.56,0.92,0.03);
    if(!far){
      for(let b=-8;b<=8;b++) yhFront.panel(base,ironDark,uBay+b*0.16,Y.y0+2.18,0.08,0.02,0.90,0.02);
    }

    // G/F entrance hood: sculpted Blender triangular gable pediment on Nos. 6 & 8; flat band on Nos. 2 & 4!
    if(isEastPair){
      if(far){
        yhFront.panel(body,yellowTrim,uBay,Y.y1+0.30,0.16,3.60,0.68,0.28);
      }else{
        yellowPedimentSpecs.push({e:yhFront,u:uBay,y:Y.y1-0.06,t:0.02});
      }
    }else{
      yhFront.panel(body,yellowTrim,uBay,Y.y1+0.02,0.10,yhBayW-0.12,0.24,0.22);
      // 1/F lower decorative balustrade spandrel frieze on Nos. 2 & 4 (O-bar pattern seen in 17_yellow_2021!)
      yhFront.panel(body,yellowTrim,uBay,Y.y1+0.55,0.07,3.45,0.72,0.10);
      if(!far){
        for(let k=-2;k<=2;k++) yhFront.panel(body,yellowWall,uBay+k*0.64,Y.y1+0.55,0.11,0.34,0.44,0.05);
      }
    }

    // 1/F wide deep heritage-green timber casement window (3-bay on 2-4, 4-bay on 6-8!)
    const w1Top=isEastPair?Y.y1+1.06:Y.y1+0.98;
    casementWin(yhFront,uBay,w1Top,3.28,2.10,heritageGreen,0.0,isEastPair?4:3,3,false);

    // 2/F Art Deco raised X-DIAMOND-X / X-O-X stucco spandrel panel beneath 2/F window!
    if(far){
      yhFront.panel(body,yellowTrim,uBay,Y.y2+0.44,0.06,3.55,0.82,0.10);
    }else{
      yellowSpandrelSpecs.push({e:yhFront,u:uBay,y:Y.y2+0.46,t:0.01});
    }

    // 2/F wide deep heritage-green casement window (SEGMENTAL ARCHED TOP on Nos. 6 & 8!)
    casementWin(yhFront,uBay,Y.y2+0.94,3.28,2.22,heritageGreen,0.0,isEastPair?4:3,3,false,yellowTrim,isEastPair);

    // Fluted Art Deco balustrade roof parapet with raised corner piers & stepped central gable on Nos. 2-4!
    yhFront.panel(roof,yellowWall,uBay,(Y.y3+Y.parapet)/2,-0.06,yhBayW-0.06,Y.parapet-Y.y3,0.28);
    yhFront.panel(roof,yellowTrim,uBay,Y.parapet+0.05,0.02,yhBayW+0.06,0.14,0.38);
    if(!far){
      const nSlots=9;
      for(let s=0;s<nSlots;s++){
        const su=uBay-1.52+3.04*s/(nSlots-1);
        yhFront.panel(roof,yellowTrim,su,(Y.y3+Y.parapet)/2,0.11,0.12,Y.parapet-Y.y3-0.24,0.09);
      }
    }
    // Raised Art Deco pilaster finial piers at bay dividers
    if(bi===0||bi===2||bi===3){
      const pu=bi===3?(uBay+yhBayW/2-0.18):(uBay-yhBayW/2+0.18);
      yhFront.panel(roof,yellowTrim,pu,Y.parapet+0.26,0.02,0.52,0.44,0.36);
    }
  }
  // Black vertical cast-iron rainwater downpipes on Yellow House Hing Wan facade (verified 17_yellow_2021.jpg!)
  for(const du of [-yhFront.w/2+4.23,yhFront.w/2-0.20]){
    const [dx,,dz]=yhFront.pt(du,0,0.16);
    tube(body,ironDark,dx,6.6,dz,0.055,12.2,0.055,far?6:10);
  }
  // Yellow House East Gable Flank (Z=-15.85, verified 17_yellow_2021.jpg: 2 vertical cols × 3 storeys of green casements!)
  for(const wu of [-1.72,1.65]){
    casementWin(yhEast,wu,YH_HI.y0+0.60,0.92,2.10,heritageGreen,0,2,4,false);
    casementWin(yhEast,wu,YH_HI.y1+0.90,0.92,2.10,heritageGreen,0,2,4,false);
    casementWin(yhEast,wu,YH_HI.y2+0.95,0.92,2.10,heritageGreen,0,2,4,false);
  }
  // Yellow House West flank facing Blue House gap & Rear Courtyard windows
  casementWin(yhWest,0,YH_LO.y1+1.0,1.15,1.95,heritageGreen,0,2,3,false);
  casementWin(yhWest,0,YH_LO.y2+1.0,1.15,1.95,heritageGreen,0,2,3,false);
  const yhRear=edge([3.22,-14.04],[3.10,-1.19]); // courtyard face of rear annexes (+t = -X toward courtyard)
  for(const ru of [-4.2,4.2]){
    for(const yf of [5.0,8.55]){
      casementWin(yhRear,ru,yf,1.35,1.85,heritageGreen,0,2,3,false);
    }
  }

  // ============================================================================
  // 3. ORANGE HOUSE (橙屋 · 8 King Sing Street, 4-Storey 1957-58 Tenement, way/742102543)
  // ============================================================================
  const OH={y0:0.65,y1:4.20,y2:7.30,y3:10.40,y4:13.50,parapet:14.32,pent:15.55};
  const ohPoly=[[-3.69,-12.04],[-13.24,-12.21],[-14.91,-16.81],[-3.82,-16.52]];
  // Lower G/F slab (white front base on courtyard side + salmon-orange elsewhere)
  slab(body,orangeWall,ohPoly,0.0,OH.parapet);
  // Flat concrete roof deck & stepped rooftop stair penthouse at King Sing St corner (verified 15_orange_2021!)
  slab(roof,rawConcrete,ohPoly,OH.y4,0.18);
  slab(roof,orangeWall,[[-11.0,-12.18],[-13.24,-12.21],[-14.60,-15.95],[-11.0,-15.95]],OH.parapet,OH.pent-OH.parapet);
  slab(roof,rawConcrete,[[-11.0,-12.18],[-13.24,-12.21],[-14.60,-15.95],[-11.0,-15.95]],OH.pent,0.14);

  // Orange House Courtyard Wall ("GHOST WALL" — verified 15_orange_2021.jpg!)
  // Ground floor clean white wall with open warm community shop entrance + wide framed display window + south door!
  ohCourt.panel(body,orangeWhite,0,(OH.y0+OH.y1)/2,0.04,ohCourt.w-0.08,OH.y1-OH.y0,0.08);
  // Open community shop doorway (u = +0.55) with warm interior wooden display walls & door frame
  ohCourt.panel(base,darkWood,0.55,OH.y0+1.42,0.09,1.72,2.78,0.06);
  ohCourt.panel(base,warmWood,0.55,OH.y0+1.40,0.10,1.54,2.62,0.05);
  ohCourt.panel(base,warmGlow,0.55,OH.y0+1.65,0.125,1.30,1.88,0.03);
  // Wide dark-framed community display window (u = +2.55) with warm lit interior behind clear glass
  ohCourt.panel(base,ironDark,2.55,OH.y0+1.70,0.09,1.54,1.66,0.06);
  ohCourt.panel(base,warmGlow,2.55,OH.y0+1.70,0.11,1.38,1.50,0.04);
  ohCourt.panel(base,clearShopGlass,2.55,OH.y0+1.70,0.13,1.40,1.52,0.02);
  // Dark service door at far south end next to lift shaft (u = +4.12)
  ohCourt.panel(base,ironDark,4.12,OH.y0+1.35,0.09,0.92,2.55,0.06);
  // Iconic light-grey cement "Ghost Wall" pitched-roof joist imprint covering 1/F & 2/F (inset right of stair windows!)
  if(far) ohCourt.panel(body,ghostWall,0.52,(OH.y1+OH.y3)/2-0.15,0.07,ohCourt.w-1.26,OH.y3-OH.y1-0.25,0.10);
  // 3/F exposed salmon-orange wall above ghost imprint: 2 square multi-pane dark steel windows!
  casementWin(ohCourt,0.75,OH.y3+0.55,1.08,1.55,ironDark,0.02,3,4,false,whiteTrim,false,true);
  casementWin(ohCourt,2.85,OH.y3+0.55,0.92,1.45,ironDark,0.02,2,3,false);

  // Orange House Narrow King Sing Street Front Facade (width 4.89 m, verified 15_orange_2021.jpg!)
  // Bold vertical white-grey chamfered staircase band along right (courtyard) edge!
  ohKingSing.panel(body,orangeWhite,ohKingSing.w/2-0.55,(OH.y1+OH.pent)/2,0.04,1.05,OH.pent-OH.y1,0.12);
  // Stacked thin cantilevered white-underside concrete canopies at 1/F, 2/F, 3/F & roof!
  for(const yc of [OH.y1,OH.y2,OH.y3,OH.y4]){
    ohKingSing.panel(body,whiteTrim,-0.35,yc,0.34,3.85,0.15,0.68);
  }
  // G/F No. 8 entrance door (right) + square 4x4 steel window (left)
  ohKingSing.panel(base,ironDark,1.28,OH.y0+1.32,0.02,0.96,2.45,0.14);
  casementWin(ohKingSing,-0.75,OH.y0+1.05,1.45,1.42,ironDark,0.0,4,4,false);
  // 1/F, 2/F, 3/F steel windows on King Sing front & corner stairwell windows on west return
  for(const yf of [OH.y1+0.95,OH.y2+0.95,OH.y3+0.95]){
    casementWin(ohKingSing,-0.55,yf,2.15,1.45,ironDark,0.0,3,3,false);
    // Corner stairwell windows on the stepped vertical band
    ohCourt.panel(body,innerDark,-ohCourt.w/2+0.55,yf+0.35,0.04,0.68,1.05,0.12);
    ohCourt.panel(body,winGlass,-ohCourt.w/2+0.55,yf+0.35,0.08,0.62,0.98,0.04);
  }
  // Rear east lane windows on Orange House
  for(const yf of [OH.y1+0.95,OH.y2+0.95,OH.y3+0.95]){
    for(const wu of [-2.4,0.8,3.4]) casementWin(ohEast,wu,yf,1.15,1.45,ironDark,0,2,3,false);
  }

  // ============================================================================
  // 4. REVITALISATION REAR COURTYARD LINK BRIDGES, ZIGZAG STAIR & LIFT TOWER
  //    (Exact OSM ways 742102534..541, verified 11_courtyard_2019 & 15_orange_2021!)
  // ============================================================================
  const bridgeLevels=[4.55,8.10,11.65];

  // Helper: multi-level dark-steel & concrete walkway span between 2D points a & b
  function linkBridge(a,b,levels,w=1.48,colsAtEnds=true){
    const e=edge(a,b);
    for(const y of levels){
      // Concrete/timber deck slab + dark charcoal steel I-beam edge girders
      e.panel(body,rawConcrete,0,y-0.10,0,e.w+0.12,0.20,w);
      for(const s of [-1,1]){
        e.panel(body,steelBridge,0,y-0.14,s*(w/2-0.04),e.w+0.12,0.26,0.10);
        // Continuous dark-bronze top handrail & bottom curb rail
        e.panel(body,ironDark,0,y+1.06,s*(w/2-0.05),e.w+0.08,0.06,0.06);
        e.panel(body,ironDark,0,y+0.12,s*(w/2-0.05),e.w+0.08,0.04,0.04);
        // Vertical iron balustrade pickets (in !far) or translucent screen line (in far)
        if(!far){
          const nP=Math.max(4,Math.round(e.w/0.24));
          for(let i=0;i<=nP;i++){
            e.panel(body,ironDark,-e.w/2+e.w*i/nP,y+0.59,s*(w/2-0.05),0.022,0.92,0.022);
          }
        }else{
          const nP=Math.max(3,Math.round(e.w/1.4));
          for(let i=0;i<=nP;i++) e.panel(body,ironDark,-e.w/2+e.w*i/nP,y+0.59,s*(w/2-0.05),0.04,0.92,0.04);
        }
      }
    }
    // Full-height dark charcoal steel H-beam structural columns along bridge line (verified 11_courtyard_2019!)
    if(colsAtEnds){
      const topY=levels[levels.length-1]+0.10;
      const nCols=Math.max(2,Math.round(e.w/5.2)+1);
      for(let i=0;i<nCols;i++){
        const uCol=-e.w/2+0.15+(e.w-0.30)*i/(nCols-1);
        for(const s of [-1,1]){
          const [cx,,cz]=e.pt(uCol,0,s*(w/2-0.06));
          const gy=gY(cx,cz);
          box(body,steelBridge,cx,(gy+topY)/2,cz,0.18,topY-gy,0.18);
        }
      }
    }
  }

  // 4A. Blue House Rear Spine Bridge (way/742102541: X=-3.10 to +13.57 along Z≈1.75) + Spurs into 72, 72A, 74, 74A!
  linkBridge([-3.10,1.63],[13.57,1.92],bridgeLevels,1.50,true);
  // Spurs connecting rear spine directly into Blue House rear walls (ways 742102538..540)
  linkBridge([0.42,1.66],[0.36,6.16],bridgeLevels,1.35,false);
  linkBridge([5.92,1.77],[5.87,4.58],bridgeLevels,1.35,false);
  linkBridge([13.57,1.92],[13.49,6.49],bridgeLevels,1.42,false);

  // 4B. Main Courtyard Link Bridge along Yellow House rear (way/742102537: [2.33, 1.69] -> [2.59, -15.25])
  linkBridge([2.33,1.69],[2.59,-15.25],bridgeLevels,1.56,true);

  // 4C. East-South Link Bridge connecting Yellow House East rear -> Lift Tower -> Orange House (way/742102536!)
  linkBridge([-3.78,-15.48],[7.29,-15.16],bridgeLevels,1.48,true);

  // 4D. 4-Storey Fair-Faced Concrete Lift Shaft Tower (behind Orange House, verified 15_orange_2021 right edge!)
  box(body,rawConcrete,-2.55,7.45,-14.25,2.45,14.90,2.35);
  box(roof,rawConcrete,-2.55,15.00,-14.25,2.55,0.24,2.45);
  // Dark steel lift-lobby openings on each floor facing courtyard (+Z)
  for(const yL of [0.85,...bridgeLevels]){
    box(base,ironDark,-2.55,yL+1.15,-13.06,1.18,2.24,0.12);
    box(base,warmGlow,-2.55,yL+1.15,-13.10,1.02,2.10,0.06);
  }

  // 4E. Iconic Blue House NE Rear External Fair-Faced Concrete Zigzag Staircase (way/742102534, verified 11_courtyard_2019!)
  // Rises right in front of the blue rear wall of No. 72 from courtyard G/F to 1/F, 2/F, 3/F landings!
  const stairLevels=[0.45,4.55,8.10,11.65];
  for(let i=0;i<stairLevels.length-1;i++){
    const yA=stairLevels[i],yB=stairLevels[i+1],yMid=(yA+yB)/2;
    // Intermediate concrete half-landing on King Sing St side (X=-6.85) & main landing on bridge side (X=-3.25)
    box(body,rawConcrete,-6.75,yMid-0.10,0.28,1.55,0.22,2.30);
    box(body,rawConcrete,-3.35,yB-0.10,0.95,1.65,0.22,1.65);
    // Lower flight: courtyard side (Z=-0.35) ascending from X=-3.6 to X=-6.1
    beam(body,rawConcrete,[-3.6,yA,-0.32],[-6.1,yMid,-0.32],0.32,1.10);
    // Upper flight: Blue House wall side (Z=+0.88) ascending from X=-6.1 to X=-3.6
    beam(body,rawConcrete,[-6.1,yMid,0.88],[-3.6,yB,0.88],0.32,1.10);
    // Dark bronze angled stair handrails & OPEN vertical-bar landing guardrails (verified 11_courtyard_2019!)
    beam(body,ironDark,[-3.6,yA+1.02,-0.82],[-6.1,yMid+1.02,-0.82],0.05,0.05);
    beam(body,ironDark,[-6.1,yMid+1.02,1.38],[-3.6,yB+1.02,1.38],0.05,0.05);
    // Outer west landing open railing (X = -7.48, Z = -0.84..+1.40)
    box(body,ironDark,-7.48,yMid+1.04,0.28,0.05,0.05,2.28);
    box(body,ironDark,-7.48,yMid+0.12,0.28,0.04,0.04,2.28);
    // Courtyard-side landing open railing (Z = -0.84, X = -7.48..-6.00)
    box(body,ironDark,-6.75,yMid+1.04,-0.84,1.50,0.05,0.05);
    box(body,ironDark,-6.75,yMid+0.12,-0.84,1.50,0.04,0.04);
    const nL=far?4:10;
    for(let k=0;k<=nL;k++){
      box(body,ironDark,-7.48,yMid+0.58,-0.84+2.24*k/nL,0.024,0.94,0.024);
    }
    const nS=far?3:6;
    for(let k=0;k<=nS;k++){
      box(body,ironDark,-7.48+1.48*k/nS,yMid+0.58,-0.84,0.024,0.94,0.024);
    }
    if(!far){
      for(let s=1;s<=7;s++){
        const f=s/8;
        box(body,ironDark,-3.6-2.5*f,yA+(yMid-yA)*f+0.52,-0.82,0.025,0.98,0.025);
        box(body,ironDark,-6.1+2.5*f,yMid+(yB-yMid)*f+0.52,1.38,0.025,0.98,0.025);
      }
    }
  }
  // Structural concrete stair support columns anchored cleanly into courtyard ground
  for(const [sx,sz] of [[-7.35,-0.72],[-7.35,1.25],[-3.35,1.55]]){
    box(body,rawConcrete,sx,5.90,sz,0.28,11.80,0.28);
  }

  // ============================================================================
  // 5. GROUND, COURTYARD PLAZA, REAL TREES & SURROUNDING STREETS (scenery!)
  // ============================================================================
  // Ground plinth tightly bounded to the cluster & immediate fronting sidewalks/lanes
  // (keeps clickable bounding box strictly on the cluster buildings!)
  // Main base apron anchored at y=0 (zero floating gap on flat MapLibre base map!)
  const sitePoly=[
    [-6.2,21.5],[18.8,21.5],[19.6,-19.2],[-18.2,-19.2]
  ];
  slab(ground,tarmac,sitePoly,-0.12,0.16);

  // Sloped cluster island footpath & courtyard terrace matching the real hillside slope!
  const islandPoly=[
    [-2.7,18.9],[16.6,18.9],[16.7,-17.3],[-16.0,-17.5],[-9.6,-0.5]
  ];
  // Build clean gently sloped surface mesh over the cluster island + perimeter skirt down to y=0
  {
    const topPts=islandPoly.map(([x,z])=>[x,gY(x,z),z]);
    const botPts=islandPoly.map(([x,z])=>[x,-0.06,z]);
    const v2=islandPoly.map(([x,z])=>new T.Vector2(x,z));
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(v2,[])){
      face(ground,footpath,topPts[c],topPts[b],topPts[a]);
    }
    for(let i=0;i<islandPoly.length;i++){
      const j=(i+1)%islandPoly.length;
      face(ground,stoneGranite,botPts[i],botPts[j],topPts[j],topPts[i]);
    }
  }

  // Open Community Courtyard permeable grass-paver surface (OSM way/742102533!)
  const courtPoly=[[-8.34,0.08],[-13.20,-12.15],[-3.69,-12.00],[1.55,-11.90],[1.40,0.35]];
  {
    const topC=courtPoly.map(([x,z])=>[x,gY(x,z)+0.04,z]);
    const v2=courtPoly.map(([x,z])=>new T.Vector2(x,z));
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(v2,[])){
      face(ground,courtPaver,topC[c],topC[b],topC[a]);
    }
  }

  // Single yellow roadside line along King Sing Street & Stone Nullah Lane curb (verified 11_courtyard & 14_kingsing!)
  {
    const ksRoad=edge([-15.8,-17.6],[-3.4,19.4]);
    ksRoad.panel(ground,yellowLine,0,0.055,-0.55,ksRoad.w,0.02,0.12);
    const snRoad=edge([-3.4,19.4],[17.4,19.4]);
    snRoad.panel(ground,yellowLine,0,0.055,0.55,snRoad.w,0.02,0.12);
  }

  // Real mature courtyard trees verified in 11_courtyard_2019.jpg & 14_kingsing_aug2022.jpg!
  // Tree 1: Tall slender deciduous tree rising inside courtyard right beside staircase & link bridge
  tree(ground,-1.25,gY(-1.25,-2.10),-2.10,10.2);
  // Tree 2: Smaller leafy courtyard tree beside staircase entrance along King Sing Street
  tree(ground,-7.45,gY(-7.45,-1.65),-1.65,6.2);

  // ============================================================================
  // 6. CLOSE-DETAIL ASSEMBLY (mapExterior & viewer ONLY — NEVER in distant "map"!)
  // ============================================================================
  const closeCtrl=far?null:window.blueHouseDetails(kit,{
    blueWall,blueDeep,blueShutter,whiteWall,whiteTrim,heritageGreen,darkWood,warmWood,
    ironBlue,ironDark,steelBridge,rawConcrete,stoneGranite,clayTile,clayRidge,greenGlaze,
    ceramicGlaze,yellowWall,yellowTrim,redBrick,orangeWall,ghostWall,orangeWhite,
    tarmac,footpath,courtPaver,yellowLine,redPaint,winGlass,shopGlass,innerDark,
    warmGlow,softLamp,nightWin,gY,uFromX,BH_LO,BH_HI,YH_LO,YH_HI,OH,
    bhFront,bhKingSing,bhHingWan,yhFront,yhEast,ohCourt,ohKingSing,
    corbelSpecs,balustradeSpecs,yellowPedimentSpecs,yellowSpandrelSpecs,nightLitMeshes,atlas
  });

  // Curated viewer camera presets covering every facade, courtyard, roof & night view
  const views={
    orbit:{target:[0.8,6.8,1.2],theta:-0.62,phi:1.12,span:36,frameWidth:58,mobile:{span:44,frameWidth:66}},
    facade:{target:[5.8,7.4,16.5],theta:-0.26,phi:1.42,distance:24.5,fieldOfView:50,mobile:{distance:30.0,fieldOfView:55}},
    huatuo:{target:[-3.6,3.4,11.8],theta:-1.20,phi:1.48,distance:9.8,fieldOfView:52,mobile:{distance:12.2,fieldOfView:56}},
    balcony:{target:[6.2,8.4,17.4],theta:0.52,phi:1.38,distance:13.5,fieldOfView:48,mobile:{distance:16.5,fieldOfView:54}},
    yellow:{target:[13.8,6.6,-6.8],theta:1.92,phi:1.40,distance:19.5,fieldOfView:50,mobile:{distance:24.0,fieldOfView:55}},
    courtyard:{target:[-1.8,5.8,-5.2],theta:-1.38,phi:1.34,distance:16.8,fieldOfView:54,mobile:{distance:20.5,fieldOfView:58}},
    orange:{target:[-8.8,6.5,-13.4],theta:-0.58,phi:1.38,distance:15.2,fieldOfView:52,mobile:{distance:18.8,fieldOfView:56}},
    roofs:{target:[0.5,11.0,-1.0],theta:-0.42,phi:0.56,span:42,frameWidth:62,mobile:{span:50,frameWidth:70}},
    night:{target:[4.8,6.8,14.2],theta:-0.48,phi:1.42,distance:25.0,fieldOfView:52,exposure:1.22,lightScale:[0.16,0.14,0.24],mobile:{distance:30.5,fieldOfView:56}}
  };

  const root=done(views);

  // Night view toggle (reduces daytime sky glass reflection per docs/architecture.md & warms shop/window glow!)
  root.userData.setPreviewView=view=>{
    const isNight=view==="night";
    hk.strength.value=isNight?0.15:1.0;
    warmGlow.emissiveIntensity=isNight?1.55:0.58;
    softLamp.emissiveIntensity=isNight?2.20:0.82;
    nightWin.emissiveIntensity=isNight?1.15:0.0;
    nightWin.opacity=isNight?0.84:0.0;
    nightWin.needsUpdate=true;
    closeCtrl?.setNight(isNight);
  };

  return root;
};
