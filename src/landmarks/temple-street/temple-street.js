// 廟街牌樓 · Temple Street Archway (Jordan Road / Temple Street Entrance, Yau Ma Tei, 2010)
// Local metres with heading=15.57° (OSM way/880775624):
//   +Z faces 196° SSW out onto Jordan Road (front of archway)
//   -Z faces  16° NNE up Temple Street Night Market toward Nanking Street
//   +X faces 106° ESE toward Siu Hing Building (230-236 Temple St, 14F: G/F+13F) & 226-228 Temple St (6F/5F)
//   -X faces 286° WNW toward Doubleset Commercial Centre (37A-37B Jordan Rd, 18F narrow tower with 2 teal columns),
//      Plant Commercial Centre (227 Temple St, 6F), 225 (6F), 223 (7F) & 221 Temple St (6F).
// Archway dimensions: 10.5 m tall x 8.9 m outer roof span, inaugurated 18 Dec 2010.
window.buildTempleStreet=detail=>{
  const kit=window.makeLandmarkParts("temple-street",detail);
  const {T,far,hk,pi,glass,metal,mat,emit,box,tube,beam,face,slab,edge,body,base,roof,ground,done}=kit;
  const atlas=detail==="mapExterior";

  // Calibrated aged archway palette from 2024–2025 dated photos (01.jpg, 04.jpg, 46.jpg):
  // muted darker wine-red pillars (偏暗酒紅) & dusty greyish-dark jade ceramic roof tiles (偏灰暗綠)
  const archRed=mat(0x7c4a4c,.56,.04);         // weathered muted wine-red lacquer (low chroma matching 01.jpg & 04.jpg!)
  const archRedDark=mat(0x5c3337,.62,.04);     // shaded deeper wine-red recesses & drop caps
  const roofJade=mat(0x52665e,.32,.08);        // dusty greyish-dark jade glazed ceramic roof tiles (matches 01.jpg #667368!)
  const roofWhite=mat(0xdad5c8,.84,.01);       // weathered warm off-white plaster eaves soffits
  const plinthStone=mat(0xc6bfb0,.84,.02);     // weathered warm-grey granite drum column plinths
  const plaqueBlack=mat(0x23262a,.64,.08);     // matte charcoal-slate plaque body
  const goldTrim=metal(0xc69838,.48);          // antique gilt frames & calligraphy highlights
  const bronzeCarve=mat(0x826032,.48,.22);     // antique gilt-ochre carved lotus brackets (雀替)
  const friezeIvory=mat(0xe2dccb,.22,.08);     // glossy Shiwan ceramic glaze base
  const friezeGreen=mat(0x224230,.28,.08);     // far-LOD continuous dark jade-green ceramic frieze rail
  const friezeOrange=mat(0xd47628,.30,.10);    // far-LOD continuous warm orange ceramic floral trim band

  // Flanking building palettes calibrated from 2017–2025 photos (04, 10, 30, 39, 40, 41, 50)
  const siu1fPink=mat(0xd8bcc6,.88,.02);       // 韶興大廈 1/F dusty-pink peeling stucco wall
  const siuPink=mat(0xd2b4bf,.86,.02);         // 韶興大廈 upper dusty-pink spandrel bands
  const siuGrey=mat(0x8e969e,.86,.02);         // 韶興大廈 medium cool blue-grey spandrel bands
  const siuPale=mat(0xcaccc8,.86,.02);         // 韶興大廈 pale off-white/grey spandrel bands
  const siuTrim=mat(0xb4b8bb,.84,.02);         // 韶興大廈 projecting eyebrow slabs & drips
  const doublesetWall=mat(0xb6b2a9,.82,.02);   // 德寶城商業中心 light greyish-white small vertical ceramic tiles (04.jpg!)
  const doublesetTeal=mat(0x52828e,.58,.08);   // 德寶城商業中心 twin teal-blue ceramic tiled columns
  const plantGrey=mat(0x9a9b99,.86,.02);       // 227 植麗素商業中心 weathered pale grey plaster
  const tongWeathered=mat(0x8a7e72,.90,.02);   // 225 weathered dark taupe-brown Kowloon tong lau
  const tongPink=mat(0xb89c94,.88,.02);        // 223 faded dusty-terracotta/ochre 7F tong lau (30.jpg, 40.jpg)
  const tongMint=mat(0x9ab0a4,.88,.02);        // 221 weathered pale mint-green tong lau (30.jpg, 40.jpg!)
  const tong226=mat(0xa4a29a,.88,.02);         // 228 weathered warm grey balcony tong lau
  const tongEastGreen=mat(0x9ea89c,.88,.02);   // 226 weathered pastel sage-cream 5F balcony tong lau
  const darkConcrete=mat(0x5e6265,.92,.02);    // recessed structural backing & grounded wall plinths
  const roofDeck=mat(0x82817b,.92,.01);        // weathered HK flat roofs
  const roofPent=mat(0xb6b9b2,.86,.02);        // rooftop stair/lift penthouses & water tanks
  const roofGreenPent=mat(0x8ca69a,.86,.02);   // Siu Hing SW pale-green roof shed (CSDI Z20)
  const darkSteel=metal(0x2b3138,.30);         // window casements, shop frames, stall tubes
  const aluFrame=metal(0xaeb5bc,.36);          // HK silver aluminum casement window frames
  const greenGlass=glass("siu1f",0x246b56,.34,12,2.8); // Siu Hing 1/F iconic green-tinted panes (04.jpg!)
  const galvSteel=metal(0x9aa2a8,.36);         // railings, AC cages, lamp poles, sign trusses
  const rustySteel=mat(0x6e5e54,.76,.38);      // weathered corrugated canopies & rusty AC brackets
  const acWhite=mat(0xd4d6d2,.64,.10);         // window/split AC outer casings
  const shopBrightWall=mat(0x9a9890,.86,.02);  // shaded recessed shop interior side walls & ceilings (never stark white!)
  const shopDark=mat(0x3a4048,.84,.04);        // shaded recessed shop reveals (never pitch black!)
  const shopFloor=mat(0x8e8c86,.78,.04);       // realistic shaded tiled shop interior floor
  const winGlass=glass("windows",0x1c2b37,.40,48,2.9);
  const officeGlass=glass("office",0x243d50,.28,56,2.9); // Doubleset blue-grey reflective office glazing
  const shopGlass=glass("shopfront",0x8ab4c8,.14,6,2.4);

  // Streetscape & night-market palette
  const redBrick=mat(far?0x724b41:0x965e52,.92,.01);   // weathered Temple St herringbone brick carriageway
  const walkBrick=mat(far?0x7a5146:0x9b6558,.92,.01);  // weathered terracotta sidewalk pavers
  const jordanConc=mat(far?0x585752:0x969286,.94,.01); // Jordan Road weathered warm-grey concrete carriageway (04.jpg!)
  const kerbGrey=mat(0x8f918e,.88,.02);        // HK granite kerb blocks
  const laneConc=mat(0x6a6c6c,.92,.01);        // grounded perimeter pavement concrete
  const yellowPaint=mat(0xd4a82e,.76,.02);     // curb yellow lines & pedestrian barrier plates
  const whitePaint=mat(0xe0e2e0,.74,.02);      // road Give Way markings
  const stallBurgundy=mat(0x612227,.60,.16);   // 食聚廟街 maroon corrugated wavy-tile food stall roofs
  const stainless=metal(0xbec6cc,.36);         // food stall brushed stainless steel prep counters
  const warmShop=mat(0xdfd3bc,.42,0,{emissive:0xffdfa4,emissiveIntensity:.34});
  const stallGlow=mat(0xfff6dc,.22,0,{emissive:0xffdf94,emissiveIntensity:.95});
  // Soft translucent nearly-spherical ribbed silk lantern materials (subtle daylight shading so vertical ribs pop; brightly backlit at night!)
  const lanternPurple=mat(0x6e4e8e,.50,.04,{emissive:0x604086,emissiveIntensity:.09});
  const lanternGold=mat(0xd6a846,.46,.04,{emissive:0xd89c28,emissiveIntensity:.11});
  const lanternRed=mat(0xc24840,.48,.04,{emissive:0xc63628,emissiveIntensity:.10});
  const signRed=mat(0xc22228,.48,.06);
  const signBlue=mat(0x1656a8,.44,.06);

  const stallSpecs=[];
  const lanternRows=[];
  const siuCornerYs=[];
  const nightWindows=[];
  const windowBays=[];
  const shopRecesses=[];
  const buildingRefs={};

  function curvedBand(parent,material,cx,cz,rIn,rOut,y0,y1,a0,a1,segs=16){
    const pts=[];
    for(let i=0;i<=segs;i++){
      const a=a0+(a1-a0)*i/segs;
      pts.push([cx+rOut*Math.cos(a),cz+rOut*Math.sin(a)]);
    }
    for(let i=segs;i>=0;i--){
      const a=a0+(a1-a0)*i/segs;
      pts.push([cx+rIn*Math.cos(a),cz+rIn*Math.sin(a)]);
    }
    slab(parent,material,pts,y0,y1-y0);
  }

  // ============================================================================
  // 1. TEMPLE STREET ARCHWAY (牌樓, 2010 — 10.5 m tall x 8.9 m outer roof span)
  // ============================================================================
  for(const cx of [-3.12,3.12]){
    tube(body,archRed,cx,4.15,0,0.425,6.46,0.425,far?14:24);
    tube(body,archRedDark,cx,0.97,0,0.455,0.10,0.455,far?14:22);
    tube(body,archRedDark,cx,7.30,0,0.455,0.12,0.455,far?14:22);
    if(far){
      tube(base,plinthStone,cx,0.47,0,0.48,0.94,0.56,14);
      tube(base,plinthStone,cx,0.06,0,0.60,0.12,0.62,14);
    }
  }
  // Two prominent inner red square columns stand PROUD IN FRONT OF the upper crossbeam, plaque &
  // ceramic frieze (z = ±0.31 vs ±0.12..±0.17), running straight down from central soffit past lower beam (01.jpg & 04.jpg!)
  for(const px of [-1.80,1.80]){
    box(body,archRed,px,7.01,0,0.34,3.90,0.62);
    // Recessed compact inner & outer curved bracket ears high near the soffit (aligned with dougong arms, never breaking column faces!)
    const inDir=px<0?1:-1;
    box(body,archRed,px+inDir*0.24,8.46,0,0.20,0.20,0.24);
    box(body,archRed,px+inDir*0.31,8.57,0,0.09,0.12,0.24);
    box(body,archRed,px-inDir*0.22,8.46,0,0.16,0.20,0.24);
    box(body,archRed,px-inDir*0.28,8.57,0,0.08,0.12,0.24);
  }
  // Sleek recessed lower red support beam beneath ceramic frieze (y = 5.48..5.64, z = ±0.155 -> recessed behind square columns!)
  box(body,archRed,0,5.56,0,5.88,0.16,0.31);
  // Clean recessed upper red crossbeam directly above plaque (y = 7.62..8.20, z = ±0.17 -> recessed behind square columns!)
  box(body,archRed,0,7.91,0,3.32,0.58,0.34);
  // GENUINE OPEN-AIR VOIDS:
  //   - Between plaque bottom (y=6.76) & ceramic frieze top (y=6.42): 0.34 m clear open air seeing sky/buildings behind!
  //   - Between side ceramic friezes (y=6.42) & side mini-roof soffits (y=7.36): 0.94 m clear open air on both sides!

  // Far-LOD full-bleed plaque (edge-to-edge between square columns, flush against upper beam) & green/orange ceramic frieze
  // (In close-LOD, details.js mounts the airtight textured 3D plaque box & watertight sculpted tsCeramicFrieze triad!)
  if(far){
    box(body,plaqueBlack,0,7.19,0,3.28,0.86,0.24);
    for(const [fx,fw] of [[0,3.28],[-2.35,0.80],[2.35,0.80]]){
      box(body,friezeGreen,fx,6.34,0,fw,0.16,0.31);
      box(body,friezeOrange,fx,6.235,0,fw,0.05,0.31);
      box(body,friezeIvory,fx,6.03,0,fw,0.36,0.30);
      box(body,friezeOrange,fx,5.825,0,fw,0.05,0.31);
      box(body,friezeGreen,fx,5.72,0,fw,0.16,0.31);
    }
    for(const dx of [-0.58,0.58]) box(body,archRed,dx,8.57,0,0.22,0.76,0.32);
  }
  // Sleek stepped central white plaster soffit & side mini-roof soffits seated flush into square columns (zero eaves gaps!)
  box(roof,roofWhite,0,8.995,0,4.00,0.11,1.36);
  box(roof,roofWhite,0,9.115,0,4.22,0.13,1.50);
  for(const sx of [-1,1]){
    box(roof,roofWhite,sx*3.03,7.42,0,2.20,0.12,1.34);
    box(roof,roofWhite,sx*3.08,7.54,0,2.28,0.12,1.48);
  }
  if(far){
    box(roof,roofJade,0,9.34,0,4.62,0.28,1.80);
    box(roof,roofJade,0,9.62,0,4.18,0.28,1.26);
    box(roof,roofJade,0,9.88,0,3.74,0.26,0.70);
    box(roof,roofJade,0,10.06,0,3.62,0.16,0.20);
    for(const sx of [-1.80,1.80]) box(roof,roofJade,sx,10.26,0,0.30,0.34,0.18);
    for(const sx of [-3.10,3.10]){
      box(roof,roofJade,sx,7.72,0,2.42,0.24,1.68);
      box(roof,roofJade,sx,7.94,0,2.04,0.22,1.12);
      box(roof,roofJade,sx,8.14,0,1.72,0.20,0.54);
      box(roof,roofJade,sx+(sx>0?0.76:-0.76),8.48,0,0.30,0.38,0.18);
    }
  }

  // ============================================================================
  // 2. 2025 "TASTE THE TEMPLE STREET" (食聚廟街) UNIFIED FOOD STALLS & LANTERNS
  //    ALL 14 stalls (7 West at x=-4.15, 7 East at x=+2.28, z=-6.1..-25.66 m) are
  //    authentic 2025 maroon wavy-tiled pitched-roof food stalls (47.jpg, 62.jpg, 63.jpg)!
  //    Leaves generous ~4.4 m central pedestrian walkway around x = -0.94 m!
  // ============================================================================
  for(let i=0;i<7;i++){
    const zz=-6.1-i*3.26;
    for(const [sideIdx,sx] of [[0,-4.15],[1,2.28]]){
      const idx=i*2+sideIdx;
      const facing=sideIdx===0?1:-1;
      stallSpecs.push({x:sx,z:zz,facing,idx});

      // Slender tubular black steel corner posts
      for(const dx of [-0.78,0.78]){
        for(const dz of [-1.06,1.06]){
          box(base,darkSteel,sx+dx,1.15,zz+dz,0.042,2.30,0.042);
        }
      }
      if(far){
        box(base,stainless,sx,0.46,zz,1.42,0.84,2.04);
        box(base,stallBurgundy,sx,2.40,zz,1.94,0.20,2.34);
        box(base,stallBurgundy,sx,2.56,zz,1.08,0.16,2.36);
      }
    }
  }

  // Dense Overhead Temple Street Silk Lantern Canopy (11 rows x 9 lanterns = 99 lanterns — 01.jpg, 51.jpg!)
  for(let r=0;r<11;r++){
    const zz=-3.05-r*2.32;
    const baseY=4.72-(r%2)*0.06;
    const palette=r<6?[lanternPurple,lanternGold]:[lanternRed,lanternGold];
    lanternRows.push({z:zz,baseY,r,palette});
    beam(base,darkSteel,[-8.85,baseY+0.30,zz],[6.35,baseY+0.30,zz],0.016,0.016);
    if(far){
      for(let k=0;k<9;k++){
        const lx=-5.85+k*1.22;
        const sag=0.22*(1-Math.pow((k-4)/4,2));
        box(base,palette[(k+r)%2],lx,baseY-sag,zz,0.46,0.26,0.46);
      }
    }
  }

  // ============================================================================
  // 3. ARCHITECTURAL HELPERS (BRIGHT OPEN WALKABLE SHOPFRONTS & RECESSED WINDOWS!)
  // ============================================================================
  function buildRecessedShop(e,uCenter,bayW,gfH,depth,info){
    const pierW=0.32,clearW=bayW-pierW,openH=info.openH??2.96;
    const fasTop=info.fasTop??gfH;
    // Walkable shop floor at top y=0.18 (40 mm threshold step above y=0.14 sidewalk -> zero z-fighting!)
    e.panel(base,shopFloor,uCenter,0.09,-depth*0.5,clearW,0.18,depth);
    e.panel(base,shopBrightWall,uCenter,openH+0.08,-depth*0.5,clearW,0.16,depth);
    // Shaded side interior walls (sideTex panels sit 45 mm inward in close/details.js -> zero flicker!)
    e.panel(base,shopBrightWall,uCenter-clearW/2+0.06,openH/2,-depth*0.5,0.12,openH,depth);
    e.panel(base,shopBrightWall,uCenter+clearW/2-0.06,openH/2,-depth*0.5,0.12,openH,depth);
    // Recessed interior back wall (front at -depth+0.10 -> 100 mm clear behind intTex at -depth+0.20 -> zero flicker, Probe 4 exact!)
    e.panel(base,info.backMat||warmShop,uCenter,openH*0.52,far?-depth+0.10:-depth+0.05,clearW-0.16,openH-0.20,far?0.16:0.10);
    // Structural piers flanking shopfront
    e.panel(body,info.pierMat||darkConcrete,uCenter-bayW/2,gfH/2,-0.20,pierW,gfH,0.44);
    e.panel(body,info.pierMat||darkConcrete,uCenter+bayW/2,gfH/2,-0.20,pierW,gfH,0.44);
    // Upper signboard fascia backing box (front at t=+0.15 -> 45 mm clear behind fascia plane at t=+0.195 -> zero flicker!)
    const fasH=fasTop-openH;
    if(fasH>0.12){
      e.panel(body,info.fasciaMat||darkSteel,uCenter,openH+fasH/2,0.06,bayW+0.02,fasH,0.18);
    }
    // Optional glazed mezzanine / clerestory band above fascia (Siu Hing G/F under 1/F soffit)
    if(fasTop<gfH-0.15){
      const mezH=gfH-fasTop;
      e.panel(body,winGlass,uCenter,fasTop+mezH*0.5,-0.52,clearW,mezH-0.08,0.08);
      e.panel(body,darkConcrete,uCenter,gfH-0.06,-0.25,bayW,0.14,0.52);
    }
    shopRecesses.push({e,uCenter,bayW,clearW,openH,fasTop,gfH,depth,info});
  }

  function addRecessedStrip(e,u0,u1,yBot,winH,recess,opts){
    const span=u1-u0,uc=(u0+u1)*0.5;
    const gMat=opts.glassMat||winGlass;
    e.panel(body,gMat,uc,yBot+winH*0.5,-recess,span,winH,0.06);
    // Projecting window sill offset cleanly vertically & proud of spandrel (zero coplanar flicker!)
    e.panel(body,opts.sillMat||siuTrim,uc,yBot-0.015,-recess*0.30,span+0.08,0.08,recess+0.12);
    if(opts.headMat){
      e.panel(body,opts.headMat,uc,yBot+winH+0.06,-recess*0.30,span+0.08,0.10,recess+0.12);
    }
    if(!far){
      windowBays.push({e,u0,u1,yBot,winH,recess,...opts});
    }
    const cols=opts.cols||Math.max(2,Math.round(span/1.6));
    const step=span/cols;
    for(let c=0;c<cols;c++){
      const h=((opts.seed*31+c*17+Math.round(yBot*7))%11);
      if(h<4){
        nightWindows.push({
          e,u:u0+(c+0.5)*step,y:yBot+winH*0.5,
          w:step*0.86,h:winH*0.88,t:-recess+0.045,warm:h<3
        });
      }
    }
  }

  // Attached Kowloon Tong Lau builder (ZERO fake side alleys, ZERO floating gates, grounded weathered walls!)
  function buildTongLau(cfg){
    const {x0,x1,z0,z1,floors,gfH,flH,wallMat,trimMat,side,seed,shops,style}=cfg;
    const totH=gfH+(floors-1)*flH;
    const dep=2.60,rec=0.30;
    const isW=side==="W";
    // Inset inner core recessed `rec` from street & rear faces
    const ix0=x0+rec,ix1=x1-rec;
    box(body,darkConcrete,(ix0+ix1)/2,gfH+(totH-gfH)/2,(z0+z1)/2,ix1-ix0,totH-gfH,z1-z0-0.16);
    // Ground-floor recessed back core wrapped cleanly in weathered wallMat (NEVER raw dark concrete!)
    const coreX0=isW?x0:x0+dep;
    const coreX1=isW?x1-dep:x1;
    box(body,wallMat,(coreX0+coreX1)/2,gfH/2,(z0+z1)/2,coreX1-coreX0,gfH,z1-z0);

    const eStreet=isW?edge([x1,z1],[x1,z0]):edge([x0,z0],[x0,z1]);
    const eBack=isW?edge([x0,z0],[x0,z1]):edge([x1,z1],[x1,z0]);
    const eNorth=edge([x1,z0],[x0,z0]);
    const eSouth=edge([x0,z1],[x1,z1]);

    // Grounded masonry plinth skirting (y = 0 .. 0.56 m) along outer back & north boundary walls (NO floating gates!)
    eBack.panel(body,darkConcrete,0,0.28,0.03,eBack.w+0.02,0.56,0.08);
    if(cfg.openNorth){
      eNorth.panel(body,wallMat,0,gfH*0.5,-0.12,eNorth.w,gfH,0.26);
      eNorth.panel(body,darkConcrete,0,0.28,0.03,eNorth.w+0.02,0.56,0.08);
      // Corner piers on exposed north wall so upper recessed windows are genuinely open
      eNorth.panel(body,wallMat,-eNorth.w/2+0.6,gfH+(totH-gfH)/2,-rec*0.5,1.2,totH-gfH,rec+0.04);
      eNorth.panel(body,wallMat, eNorth.w/2-0.6,gfH+(totH-gfH)/2,-rec*0.5,1.2,totH-gfH,rec+0.04);
    }else{
      box(body,wallMat,(x0+x1)/2,gfH+(totH-gfH)/2,z0+0.18,x1-x0,totH-gfH,0.36);
    }
    box(body,wallMat,(x0+x1)/2,gfH+(totH-gfH)/2,z1-0.18,x1-x0,totH-gfH,0.36);
    // Corner structural masonry piers on street & back walls
    for(const e of [eStreet,eBack]){
      e.panel(body,wallMat,-e.w/2+0.26,gfH+(totH-gfH)/2,-rec*0.5,0.52,totH-gfH,rec+0.04);
      e.panel(body,wallMat, e.w/2-0.26,gfH+(totH-gfH)/2,-rec*0.5,0.52,totH-gfH,rec+0.04);
      if(e.w>8.5){
        e.panel(body,wallMat,0,gfH+(totH-gfH)/2,-rec*0.5,0.44,totH-gfH,rec+0.04);
      }
    }

    // Ground-floor recessed shops along Temple Street
    if(shops&&shops.length){
      const bayW=eStreet.w/shops.length;
      shops.forEach((sh,idx)=>{
        const uc=-eStreet.w/2+(idx+0.5)*bayW;
        buildRecessedShop(eStreet,uc,bayW,gfH,dep,sh);
      });
    }
    // Projecting G/F concrete canopy slab above shops
    eStreet.panel(body,trimMat,0,gfH+0.09,0.36,eStreet.w+0.06,0.20,0.82);

    // Upper floors: spandrels, drip ledges, cantilevered balconies, tin canopies & flower cages
    for(let f=1;f<floors;f++){
      const yf=gfH+(f-1)*flH;
      const isBalcony=style==="balcony";
      const isPlant=style==="plant";
      const spandrelH=isPlant?1.08:1.10;
      const winH=flH-spandrelH-0.22;

      if(isBalcony){
        eStreet.panel(body,trimMat,0,yf+0.09,0.44,eStreet.w-0.06,0.18,0.96);
        eStreet.panel(body,wallMat,0,yf+0.64,0.84,eStreet.w-0.10,0.96,0.16);
        eStreet.panel(body,wallMat,-eStreet.w/2+0.18,yf+flH*0.5,0.44,0.24,flH,0.92);
        eStreet.panel(body,wallMat, eStreet.w/2-0.18,yf+flH*0.5,0.44,0.24,flH,0.92);
        addRecessedStrip(eStreet,-eStreet.w/2+0.34,eStreet.w/2-0.34,yf+1.12,winH,0.18,{
          kind:"tong-balcony",cols:4,seed:seed+f*13,sillMat:trimMat,acRate:0.65,grilles:f<4,laundry:true
        });
      }else if(isPlant){
        eStreet.panel(body,wallMat,0,yf+spandrelH*0.5,-rec*0.5,eStreet.w,spandrelH,rec+0.04);
        eStreet.panel(body,wallMat,0,yf+flH-0.11,-rec*0.5,eStreet.w,0.22,rec+0.04);
        const bw=(eStreet.w-1.1)/3;
        for(let c=0;c<3;c++){
          const uc=-eStreet.w/2+0.55+(c+0.5)*bw;
          if(c>0) eStreet.panel(body,wallMat,uc-bw*0.5,yf+flH*0.5,-rec*0.5,0.38,flH,rec+0.04);
          addRecessedStrip(eStreet,uc-bw*0.38,uc+bw*0.38,yf+spandrelH,winH,rec,{
            kind:"plant",cols:2,seed:seed+f*11+c*3,sillMat:darkConcrete,acRate:0.35
          });
        }
      }else{
        eStreet.panel(body,wallMat,0,yf+spandrelH*0.5,-rec*0.5,eStreet.w,spandrelH,rec+0.04);
        eStreet.panel(body,wallMat,0,yf+flH-0.11,-rec*0.5,eStreet.w,0.22,rec+0.04);
        eStreet.panel(body,trimMat,0,yf+0.06,0.18,eStreet.w+0.04,0.14,0.42);
        addRecessedStrip(eStreet,-eStreet.w/2+0.48,eStreet.w/2-0.48,yf+spandrelH,winH,rec,{
          kind:style,cols:4,seed:seed+f*13,sillMat:trimMat,acRate:0.68,
          canopy:style==="old223"||style==="old225",grilles:true,laundry:true
        });
      }

      // Rear outer party/lane wall: subtle recessed service windows with real plaster weathering
      eBack.panel(body,wallMat,0,yf+spandrelH*0.5,-rec*0.5,eBack.w,spandrelH,rec+0.04);
      eBack.panel(body,wallMat,0,yf+flH-0.11,-rec*0.5,eBack.w,0.22,rec+0.04);
      addRecessedStrip(eBack,-eBack.w/2+0.56,eBack.w/2-0.56,yf+spandrelH,winH*0.86,rec,{
        kind:"rear",cols:Math.max(2,Math.round(eBack.w/2.8)),seed:seed+f*29+7,sillMat:darkConcrete,acRate:0.30
      });

      if(cfg.openNorth){
        eNorth.panel(body,wallMat,0,yf+spandrelH*0.5,-rec*0.5,eNorth.w,spandrelH,rec+0.04);
        eNorth.panel(body,wallMat,0,yf+flH-0.11,-rec*0.5,eNorth.w,0.22,rec+0.04);
        addRecessedStrip(eNorth,-eNorth.w/2+1.2,eNorth.w/2-1.2,yf+spandrelH,winH*0.86,rec,{
          kind:"rear",cols:3,seed:seed+f*19,sillMat:darkConcrete,acRate:0.25
        });
      }
    }

    // Flat weathered concrete roof deck + parapet + stair penthouse & water tank (CSDI Z20)
    const pw=0.28,ph=1.08;
    box(roof,roofDeck,(x0+x1)/2,totH+0.06,(z0+z1)/2,x1-x0-0.2,0.12,z1-z0-0.2);
    box(roof,wallMat,x0+pw/2,totH+ph/2,(z0+z1)/2,pw,ph,z1-z0);
    box(roof,wallMat,x1-pw/2,totH+ph/2,(z0+z1)/2,pw,ph,z1-z0);
    box(roof,wallMat,(x0+x1)/2,totH+ph/2,z0+pw/2,x1-x0,ph,pw);
    box(roof,wallMat,(x0+x1)/2,totH+ph/2,z1-pw/2,x1-x0,ph,pw);
    const rx=isW?x0+2.8:x1-3.2;
    box(roof,roofPent,rx,totH+1.40,(z0+z1)/2,2.8,2.6,Math.min(3.4,(z1-z0)*0.48));
    box(roof,roofPent,rx,totH+3.00,(z0+z1)/2+0.3,1.4,0.85,1.4);
    return {x0,x1,z0,z1,totH,eStreet,eBack};
  }

  // ============================================================================
  // 4. EAST SIDE BUILDINGS (OSM ways 493956662 & 496448655)
  // ============================================================================
  // E1. 韶興大廈 SIU HING BUILDING (230-236 Temple St, 1964, EXACT 14 STOREYS: G/F + 1/F + 2/F..13/F!)
  // Verified floor-by-floor colour sequence against 39.jpg (2017), 10.jpg (2021), 18.jpg, 04.jpg (2025)!
  {
    const x0=6.55,x1=20.05,z0=-19.20,z1=1.42;
    const cx=9.08,cz=-1.00,R=2.42;
    const gfH=4.35,f1H=3.50,flH=2.76,upperFloors=12; // G/F + 1/F + 12 curved floors = 14 physical storeys (~41.0 m)!
    const totH=gfH+f1H+upperFloors*flH; // 40.97 m + parapet -> 42.1 m
    const rec=0.30;

    const siuPoly=[[x0,cz],[x0,z0],[x1,z0],[x1,z1],[cx,z1],[cx,cz]];
    const siuCore=[[x0+rec,cz],[x0+rec,z0+rec],[x1-rec,z0+rec],[x1-rec,z1-rec],[cx,z1-rec],[cx,cz]];

    // Ground-floor recessed interior core wrapped in weathered siuPale (NEVER blank dark box!)
    const gfCore=[[x0+2.85,z0],[x1,z0],[x1,z1-2.85],[x0+2.85,z1-2.85]];
    slab(body,siuPale,gfCore,0,gfH);

    // Recessed G/F shops along Temple Street (West face, x = x0, z = -19.20 .. -3.42, total w = 15.78 m)
    const eSiuW=edge([x0,z0],[x0,cz-R]);
    buildRecessedShop(eSiuW,-6.74,2.30,gfH,2.75,{id:"siuhing_lobby",openH:2.74,fasTop:3.38,fasciaMat:mat(0x4b352a,.55,.1)});
    buildRecessedShop(eSiuW,-3.69,3.80,gfH,2.75,{id:"dragoon",openH:2.84,fasTop:3.52,fasciaMat:mat(0x42362a,.46,.18)});
    // Bay 3: 日昌珠寶名錶 (-1.79 .. +2.51, Probe 4 at z=-11.3 hits dead center!) — brushed antique bronze fascia!
    buildRecessedShop(eSiuW,0.36,4.30,gfH,2.75,{id:"yatcheong",openH:2.84,fasTop:3.58,fasciaMat:metal(0x6e4e34,.32)});
    buildRecessedShop(eSiuW,5.20,5.38,gfH,2.75,{id:"hingyip_w",openH:2.84,fasTop:3.58,fasciaMat:mat(0xa64e26,.48,.08)});

    // Recessed G/F shops along Jordan Road (South face, z = z1, x = cx .. x1, w = 10.97 m)
    // Wing Lung Dispensary fascia noticeably TALLER & WIDER than China Mobile per 45.jpg!
    const eSiuS=edge([cx,z1],[x1,z1]);
    const wHing=3.45,wCM=3.52,wWing=eSiuS.w-wHing-wCM; // 3.45 + 3.52 + 4.00 = 10.97 m
    buildRecessedShop(eSiuS,-eSiuS.w/2+wHing*0.5,wHing,gfH,2.75,{id:"hingyip_s",openH:2.84,fasTop:3.56,fasciaMat:mat(0xa64e26,.48,.08)});
    buildRecessedShop(eSiuS,-eSiuS.w/2+wHing+wCM*0.5,wCM,gfH,2.75,{id:"chinamobile",openH:2.86,fasTop:3.56,fasciaMat:mat(0x0b7ec2,.38,.10)});
    // Wing Lung Dispensary fascia ~2x taller & bigger than China Mobile per 45.jpg (1.88 m tall vs 0.70 m!)
    buildRecessedShop(eSiuS, eSiuS.w/2-wWing*0.5,wWing,gfH,2.75,{id:"winglung",openH:2.70,fasTop:4.58,fasciaMat:mat(0x104794,.38,.10)});

    // Curved SW corner G/F recessed shopfront (`興業集團找換匯款公司` — transparent glazed corner + bronze mullions in close/!)
    curvedBand(body,mat(0xa64e26,.48,.08),cx,cz,R-0.28,R+0.04,2.84,3.58,pi*0.5,pi,far?8:16);
    curvedBand(body,winGlass,cx,cz,R-0.64,R-0.56,3.58,gfH,pi*0.5,pi,far?6:12);
    curvedBand(base,shopBrightWall,cx,cz,R-1.68,R-1.52,0.18,2.84,pi*0.52,pi*0.98,far?6:12);
    curvedBand(base,shopBrightWall,cx,cz,0.0,R-0.28,2.78,2.86,pi*0.5,pi,far?6:12);
    curvedBand(base,mat(0xdcd3c4,.74,.04),cx,cz,R-0.68,R-0.46,0.18,0.96,pi*0.52,pi*0.98,far?6:12);
    if(far) curvedBand(base,shopGlass,cx,cz,R-0.62,R-0.56,0.96,2.84,pi*0.54,pi*0.96,6);
    curvedBand(base,shopFloor,cx,cz,0.0,R+0.04,0.0,0.18,pi*0.5,pi,far?6:12);

    // East ground-floor attached party/lane wall — grounded masonry + plinth skirting (ZERO floating metal gates!)
    const eSiuE=edge([x1,z1],[x1,z0]);
    const eSiuN=edge([x1,z0],[x0,z0]);
    eSiuE.panel(body,siuPale,0,gfH*0.5,-0.12,eSiuE.w,gfH,0.26);
    eSiuE.panel(body,darkConcrete,0,0.28,0.03,eSiuE.w+0.02,0.56,0.08);
    // Subtle vertical concrete pilaster bays breaking up the east G/F service wall cleanly down to y=0
    for(const u of [-7.5,-2.5,2.5,7.5]){
      eSiuE.panel(body,siuTrim,u,gfH*0.5,0.04,0.42,gfH,0.10);
    }

    // 1/F Iconic Pale-Grey Apron & Peeling Dusty-Pink Band with Recessed Green-Tinted Windows (04.jpg!)
    curvedBand(body,siuPale,cx,cz,0.0,R+0.14,gfH,gfH+1.05,pi*0.5,pi,far?8:18);
    slab(body,siuPale,siuPoly,gfH,1.05);
    slab(body,siu1fPink,siuCore,gfH+1.05,f1H-1.05);
    curvedBand(body,siu1fPink,cx,cz,R-0.26,R+0.12,gfH+1.05,gfH+f1H,pi*0.5,pi,far?8:18);
    eSiuW.panel(body,siu1fPink,0,gfH+1.25,-rec*0.5,eSiuW.w,0.40,rec+0.04);
    eSiuW.panel(body,siu1fPink,0,gfH+f1H-0.38,-rec*0.5,eSiuW.w,0.76,rec+0.04);
    eSiuS.panel(body,siu1fPink,0,gfH+1.25,-rec*0.5,eSiuS.w,0.40,rec+0.04);
    eSiuS.panel(body,siu1fPink,0,gfH+f1H-0.38,-rec*0.5,eSiuS.w,0.76,rec+0.04);
    eSiuE.panel(body,siu1fPink,0,gfH+1.05+(f1H-1.05)/2,-rec*0.5,eSiuE.w,f1H-1.05,rec+0.04);
    eSiuN.panel(body,siu1fPink,0,gfH+1.05+(f1H-1.05)/2,-rec*0.5,eSiuN.w,f1H-1.05,rec+0.04);
    for(const u of [-7.5,-4.4,-1.0,2.2,5.3,7.6]) eSiuW.panel(body,siu1fPink,u,gfH+2.25,-rec*0.5,0.68,1.70,rec+0.04);
    for(const u of [-5.1,-1.8,0.8,5.1]) eSiuS.panel(body,siu1fPink,u,gfH+2.25,-rec*0.5,0.76,1.70,rec+0.04);
    addRecessedStrip(eSiuW,-7.1,-4.7,gfH+1.44,1.32,rec,{kind:"siu1f",cols:2,seed:101,glassMat:greenGlass,sillMat:siuPale,acRate:0.6});
    addRecessedStrip(eSiuW,-4.0,-1.4,gfH+1.44,1.32,rec,{kind:"siu1f",cols:2,seed:102,glassMat:greenGlass,sillMat:siuPale,acRate:0.7});
    addRecessedStrip(eSiuW,-0.6,1.8,gfH+1.44,1.32,rec,{kind:"siu1f",cols:2,seed:103,glassMat:greenGlass,sillMat:siuPale,acRate:0.6});
    addRecessedStrip(eSiuW,2.6,4.9,gfH+1.44,1.32,rec,{kind:"siu1f",cols:2,seed:104,glassMat:greenGlass,sillMat:siuPale,acRate:0.6});
    addRecessedStrip(eSiuS,-4.7,-2.2,gfH+1.44,1.32,rec,{kind:"siu1f",cols:2,seed:105,glassMat:greenGlass,sillMat:siuPale,acRate:0.4});
    addRecessedStrip(eSiuS,-1.3,0.4,gfH+1.44,1.32,rec,{kind:"siu1f",cols:1,seed:106,glassMat:greenGlass,sillMat:siuPale,acRate:0.2});
    addRecessedStrip(eSiuS,1.2,4.7,gfH+1.44,1.32,rec,{kind:"siu1f",cols:3,seed:107,glassMat:greenGlass,sillMat:siuPale,acRate:0.3});
    for(const ang of [pi*0.64,pi*0.79]){
      const wx=cx+(R-0.02)*Math.cos(ang),wz=cz+(R-0.02)*Math.sin(ang);
      box(body,darkSteel,wx,gfH+2.10,wz,0.90,1.22,0.16,-ang+pi*0.5);
      box(body,greenGlass,wx+Math.cos(ang)*0.05,gfH+2.10,wz+Math.sin(ang)*0.05,0.78,1.10,0.06,-ang+pi*0.5);
      box(body,darkSteel,wx+Math.cos(ang)*0.08,gfH+2.36,wz+Math.sin(ang)*0.08,0.80,0.04,0.04,-ang+pi*0.5);
    }

    // 2/F .. 13/F (EXACT 12 upper curved tiers = 14 physical storeys total per 39.jpg, 10.jpg, 18.jpg!)
    slab(body,darkConcrete,siuCore,gfH+f1H,totH-(gfH+f1H));
    curvedBand(body,winGlass,cx,cz,R-0.28,R-0.14,gfH+f1H,totH,pi*0.5,pi,far?8:18);

    // Exact 12-floor sequence counted directly from 39.jpg & 10.jpg (2/F..13/F):
    // 2/F grey, 3/F pink, 4/F pale (韶興賓館 4/F), 5/F grey, 6/F pale, 7/F pink, 8/F grey, 9/F pale, 10/F pink, 11/F grey, 12/F pale, 13/F pink
    const bandKinds=["grey","pink","pale","grey","pale","pink","grey","pale","pink","grey","pale","pink"];
    const bandMatOf=k=>k==="pink"?siuPink:k==="grey"?siuGrey:siuPale;

    for(let f=0;f<upperFloors;f++){
      const yf=gfH+f1H+f*flH;
      const bKind=bandKinds[f];
      const bMat=bandMatOf(bKind);
      siuCornerYs.push({y:yf,kind:bKind,cx,cz});
      if(far){
        curvedBand(body,bMat,cx,cz,R-0.16,R+0.10,yf,yf+1.08,pi*0.5,pi,8);
        curvedBand(body,siuTrim,cx,cz,R-0.14,R+0.24,yf+2.58,yf+flH,pi*0.5,pi,8);
      }
      for(const [ed,sId,nCols] of [[eSiuW,200,8],[eSiuS,300,6],[eSiuE,400,6]]){
        // Spandrel sits cleanly between eyebrow top (yf) and sill bottom (yf+1.04) -> zero coplanar flicker!
        ed.panel(body,bMat,0,yf+0.54,-rec*0.5,ed.w+0.04,1.00,rec+0.08);
        ed.panel(body,siuTrim,0,yf+flH-0.08,0.15,ed.w+0.12,0.16,0.36);
        const pierH=flH-1.20;
        ed.panel(body,bMat,-ed.w/2+0.26,yf+1.04+pierH*0.5,-rec*0.5,0.52,pierH,rec+0.08);
        ed.panel(body,bMat, ed.w/2-0.26,yf+1.04+pierH*0.5,-rec*0.5,0.52,pierH,rec+0.08);
        addRecessedStrip(ed,-ed.w/2+0.52,ed.w/2-0.52,yf+1.08,1.50,rec,{
          kind:ed===eSiuE?"rear":"siu-upper",cols:nCols,seed:sId+f*7,sillMat:siuTrim,
          acRate:ed===eSiuE?0.30:0.58,grilles:ed===eSiuW&&f<6,laundry:f>=2&&ed!==eSiuE
        });
      }
      eSiuN.panel(body,bMat,0,yf+0.54,-rec*0.5,eSiuN.w+0.04,1.08,rec+0.06);
      if(yf>20.5){
        addRecessedStrip(eSiuN,-eSiuN.w/2+0.9,eSiuN.w/2-0.9,yf+1.08,1.38,rec,{
          kind:"rear",cols:4,seed:500+f*11,sillMat:siuTrim,acRate:0.25
        });
      }else{
        eSiuN.panel(body,bMat,0,yf+flH*0.5,-rec*0.5,eSiuN.w,flH,rec+0.04);
      }
    }

    // Siu Hing Rooftop (CSDI Z20 + 39.jpg: pink parapet + rooftop railing + NE white penthouse + SW green shed + lightwell)
    slab(roof,roofDeck,siuPoly,totH,0.14);
    curvedBand(roof,siuPink,cx,cz,R-0.18,R+0.12,totH,totH+1.12,pi*0.5,pi,far?8:16);
    eSiuW.panel(roof,siuPink,0,totH+0.56,-0.12,eSiuW.w,1.12,0.28);
    eSiuS.panel(roof,siuPink,0,totH+0.56,-0.12,eSiuS.w,1.12,0.28);
    eSiuE.panel(roof,siuPink,0,totH+0.56,-0.12,eSiuE.w,1.12,0.28);
    eSiuN.panel(roof,siuPink,0,totH+0.56,-0.12,eSiuN.w,1.12,0.28);
    box(roof,roofPent,16.4,totH+1.75,-12.5,5.2,3.4,5.6);
    box(roof,roofGreenPent,10.8,totH+1.35,-3.6,4.2,2.6,4.4);
    box(roof,darkConcrete,13.6,totH+0.24,-8.2,3.4,0.36,3.8);
    buildingRefs.siuHing={x0,x1,z0,z1,cx,cz,R,gfH,f1H,flH,totH,upperFloors,eSiuW,eSiuS,eSiuE,eSiuN};
  }

  // E2 & E3. 228 & 226 TEMPLE STREET (Varied 6F & 5F Balcony Tong Laus, FLUSH with Siu Hing at z = -19.20!)
  buildingRefs.e228=buildTongLau({
    x0:6.20,x1:19.95,z0:-24.10,z1:-19.20,floors:6,gfH:4.10,flH:3.22,
    wallMat:tong226,trimMat:siuTrim,side:"E",seed:620,style:"balcony",openNorth:false,
    shops:[{id:"e226_s",fasciaMat:mat(0x322d28,.5,.1)}]
  });
  buildingRefs.e226=buildTongLau({
    x0:6.20,x1:19.95,z0:-29.02,z1:-24.10,floors:5,gfH:4.10,flH:3.16,
    wallMat:tongEastGreen,trimMat:siuTrim,side:"E",seed:635,style:"balcony",openNorth:true,
    shops:[{id:"e226_n",fasciaMat:mat(0x282d32,.5,.1)}]
  });

  // ============================================================================
  // 5. WEST SIDE BUILDINGS (OSM way/496711408 + 496711410 + 496448654 + 496711412)
  // ============================================================================
  // W1. 德寶城商業中心 DOUBLESET COMMERCIAL CENTRE (37A-37B Jordan Rd, 1991 — 18F NARROW TOWER!)
  //     FIXED per Finding [4] (39.jpg, 10.jpg, 04.jpg):
  //     - ZERO fabricated west 4F/6F rectangular annex & ZERO duplicate unnamed red-awning shop!
  //     - ONLY TWO vertical teal-blue ceramic columns (SW corner & wide/narrow bay divider);
  //       SE Temple St corner is plain beige-grey ceramic tile (doublesetWall)!
  //     - Wide west bay = single red-awning dispensary; narrow east bay = 誠譽 (G/F) & UA FINANCE (1/F)!
  {
    const tx0=-16.80,tx1=-8.67,tz0=-7.84,tz1=1.50;
    const chX=-11.20,chZ=1.38,seZ=0.17;
    const gfH=4.35,flH=2.92,towerFloors=18; // G/F + 17 upper floors = 53.99 m + parapet/penthouse
    const totH=gfH+(towerFloors-1)*flH;
    const rec=0.26;

    const tPoly=[[tx0,tz1],[chX,chZ],[tx1,seZ],[tx1,tz0],[tx0,tz0]];
    const tCore=[[tx0+rec,tz1-rec],[chX-0.08,chZ-rec],[tx1-rec,seZ-0.10],[tx1-rec,tz0+rec],[tx0+rec,tz0+rec]];
    slab(body,darkConcrete,tCore,gfH,totH-gfH);
    slab(body,doublesetWall,[[tx0,tz1-2.5],[chX-0.2,chZ-2.4],[tx1-2.4,tz0],[tx0,tz0]],0,gfH);

    const eTowS=edge([tx0,tz1],[chX,chZ]);     // Wide Jordan Road bay (w = 5.60 m -> single red-awning shop!)
    const eTowC=edge([chX,chZ],[tx1,seZ]);     // Narrow SE Chamfer bay (w = 2.80 m -> 誠譽 G/F + UA 1/F!)
    const eTowE=edge([tx1,seZ],[tx1,tz0]);     // Temple Street East face (w = 8.01 m -> 誠譽 wrapping!)
    const eTowW=edge([tx0,tz0],[tx0,tz1]);     // West wall (carries iconic full-height vertical AC condenser stack!)
    const eTowN=edge([tx1,tz0],[tx0,tz0]);

    // Ground floor shops: ONE red-awning pharmacy in wide west bay + 誠譽外匯兌換公司 on chamfer & Temple St
    buildRecessedShop(eTowS,0,eTowS.w-0.46,gfH,2.45,{id:"jordan_tow_shop",openH:2.88,fasTop:3.85,fasciaMat:signRed});
    buildRecessedShop(eTowC,0,eTowC.w-0.18,gfH,2.15,{id:"honesty_c",openH:2.88,fasTop:4.12,fasciaMat:mat(0x5c4424,.46,.18)});
    buildRecessedShop(eTowE,0,eTowE.w-0.20,gfH,2.40,{id:"honesty_e",openH:2.88,fasTop:4.12,fasciaMat:mat(0x5c4424,.46,.18)});

    // EXACTLY TWO full-height Teal-Blue Ceramic-Tiled Vertical Columns (verified 04.jpg, 10.jpg, 39.jpg!):
    // 1) Left SW corner teal column at (tx0, tz1)
    box(body,doublesetTeal,tx0+0.26,totH*0.5,tz1+0.12,0.54,totH+0.9,0.42);
    // 2) Middle divider teal column between wide west bay & narrow east chamfer bay at (chX, chZ)
    box(body,doublesetTeal,chX,totH*0.5,chZ+0.12,0.56,totH+0.9,0.44,0.22);
    // 3) SE Temple St corner is PLAIN BEIGE-GREY CERAMIC TILE (doublesetWall — NO 3rd teal column!)
    box(body,doublesetWall,tx1+0.02,totH*0.5,seZ+0.06,0.46,totH+0.9,0.44,0.44);

    // Outer rear corner piers & grounded west party/AC wall (all the way down to y=0 + dark plinth!)
    box(body,doublesetWall,tx0+0.24,totH*0.5,tz0+0.24,0.48,totH,0.48);
    box(body,doublesetWall,tx1-0.24,totH*0.5,tz0+0.24,0.48,totH,0.48);
    eTowW.panel(body,doublesetWall,0,totH*0.5,-0.14,eTowW.w,totH,0.32);
    eTowW.panel(body,darkConcrete,0,0.28,0.03,eTowW.w+0.02,0.56,0.08);

    // 1/F .. 17/F Recessed Reflective Blue-Grey Office Ribbon Windows + Tiled Horizontal Spandrels
    for(let f=1;f<towerFloors;f++){
      const yf=gfH+(f-1)*flH;
      const spH=1.12,winH=flH-spH-0.14;
      eTowS.panel(body,doublesetWall,0,yf+spH*0.5,-rec*0.5,eTowS.w,spH,rec+0.04);
      eTowS.panel(body,doublesetWall,0,yf+flH-0.07,-rec*0.5,eTowS.w,0.14,rec+0.04);
      addRecessedStrip(eTowS,-eTowS.w/2+0.44,eTowS.w/2-0.36,yf+spH,winH,rec,{
        kind:"doubleset",cols:3,seed:720+f*7,glassMat:officeGlass,sillMat:doublesetWall,acRate:0
      });
      eTowC.panel(body,doublesetWall,0,yf+spH*0.5,-rec*0.5,eTowC.w,spH,rec+0.04);
      eTowC.panel(body,doublesetWall,0,yf+flH-0.07,-rec*0.5,eTowC.w,0.14,rec+0.04);
      addRecessedStrip(eTowC,-eTowC.w/2+0.30,eTowC.w/2-0.30,yf+spH,winH,rec,{
        kind:"doubleset",cols:f===1?1:2,seed:730+f*7,glassMat:officeGlass,sillMat:doublesetWall,acRate:0
      });
      eTowE.panel(body,doublesetWall,0,yf+spH*0.5,-rec*0.5,eTowE.w,spH,rec+0.04);
      eTowE.panel(body,doublesetWall,0,yf+flH-0.07,-rec*0.5,eTowE.w,0.14,rec+0.04);
      addRecessedStrip(eTowE,-eTowE.w/2+0.45,eTowE.w/2-0.45,yf+spH,winH,rec,{
        kind:"doubleset",cols:3,seed:740+f*7,glassMat:officeGlass,sillMat:doublesetWall,acRate:f>=2&&f%2===0?0.35:0
      });
      eTowN.panel(body,doublesetWall,0,yf+spH*0.5,-rec*0.5,eTowN.w,spH,rec+0.04);
      if(yf>21.0){
        addRecessedStrip(eTowN,-eTowN.w/2+0.8,eTowN.w/2-0.8,yf+spH,winH*0.88,rec,{
          kind:"rear",cols:3,seed:820+f*7,glassMat:officeGlass,sillMat:doublesetWall,acRate:0.25
        });
      }else{
        eTowN.panel(body,doublesetWall,0,yf+flH*0.5,-rec*0.5,eTowN.w,flH,rec+0.04);
      }
    }

    slab(roof,roofDeck,tPoly,totH,0.14);
    for(const ed of [eTowS,eTowC,eTowE,eTowW,eTowN]){
      ed.panel(roof,doublesetWall,0,totH+0.55,-0.12,ed.w,1.10,0.26);
    }
    box(roof,roofPent,-12.8,totH+1.65,-3.2,4.4,3.2,4.8);
    buildingRefs.doubleset={tx0,tx1,tz0,tz1,chX,chZ,seZ,gfH,flH,totH,eTowS,eTowC,eTowE,eTowW};
  }

  // W2. 植麗素商業中心 PLANT COMMERCIAL CENTRE (227 Temple St, 6F, FLUSH with Doubleset at z = -7.84!)
  buildingRefs.w227=buildTongLau({
    x0:-16.90,x1:-8.92,z0:-12.97,z1:-7.84,floors:6,gfH:4.20,flH:3.38,
    wallMat:plantGrey,trimMat:darkConcrete,side:"W",seed:810,style:"plant",
    shops:[{id:"plant_gf",openH:2.94,fasTop:3.90,fasciaMat:mat(0x463034,.55,.10)}]
  });

  // W3 & W4. 225 (6F dark taupe) & 223 (7F taller dusty-rose/ochre) — unified 永旺麻雀耍樂 G/F across both!
  buildingRefs.w225=buildTongLau({
    x0:-17.00,x1:-9.08,z0:-18.10,z1:-12.97,floors:6,gfH:4.25,flH:3.18,
    wallMat:tongWeathered,trimMat:darkConcrete,side:"W",seed:820,style:"old225",
    shops:[{id:"wingwong_s",openH:2.86,fasTop:4.12,fasciaMat:mat(0xd49622,.34,.14)}]
  });
  buildingRefs.w223=buildTongLau({
    x0:-17.00,x1:-9.08,z0:-23.23,z1:-18.10,floors:7,gfH:4.25,flH:3.10,
    wallMat:tongPink,trimMat:siuTrim,side:"W",seed:826,style:"old223",
    shops:[{id:"wingwong_n",openH:2.86,fasTop:4.12,fasciaMat:mat(0xd49622,.34,.14)}]
  });

  // W5. 221 TEMPLE STREET (6F Pale Mint-Green Tenement — 30.jpg & 40.jpg!, 金聯珠寶行)
  buildingRefs.w221=buildTongLau({
    x0:-17.10,x1:-9.32,z0:-28.36,z1:-23.23,floors:6,gfH:4.15,flH:3.08,
    wallMat:tongMint,trimMat:siuTrim,side:"W",seed:830,style:"old221",openNorth:true,
    shops:[{id:"goldengroup",openH:2.88,fasTop:3.96,fasciaMat:mat(0x3a2c22,.50,.12)}]
  });

  // ============================================================================
  // 6. CORE STREETSCAPE & GROUNDED PERIMETER PAVING (Solid core -> reliable raycasts
  //    & Probe 1; finished boundary slabs eliminate bare sky voids on +X/-X/-Z!)
  // ============================================================================
  // Red herringbone-brick Temple Street carriageway (solid core z = -29.2 .. +4.36)
  box(ground,redBrick,-0.80,-0.07,-12.42,8.90,0.14,33.56);
  // Grounded structural paving slab extending slightly beyond outer building edges (no sky void under walls!)
  box(ground,laneConc,-13.60,-0.08,-13.80,12.40,0.14,32.60);
  box(ground,laneConc, 13.80,-0.08,-14.00,16.80,0.14,33.20);
  // Raised terracotta-brick footpaths (West sidewalk, East sidewalk, Jordan Road frontages)
  box(ground,walkBrick,-7.25,0.06,-12.42,4.00,0.16,33.56);
  box(ground,walkBrick, 5.15,0.06,-12.42,3.00,0.16,33.56);
  box(ground,walkBrick,-12.20,0.06,2.92,13.60,0.16,2.86);
  box(ground,walkBrick, 13.45,0.06,2.92,13.90,0.16,2.86);
  // Granite kerbs flanking Temple Street carriageway & Jordan Road junction
  box(ground,kerbGrey,-5.22,0.08,-12.42,0.18,0.18,33.56);
  box(ground,kerbGrey, 3.64,0.08,-12.42,0.18,0.18,33.56);
  box(ground,kerbGrey,-12.00,0.08,4.36,13.40,0.18,0.18);
  box(ground,kerbGrey, 12.05,0.08,4.36,16.70,0.18,0.18);

  // Jordan Road concrete carriageway core (z = 4.36 .. 14.50 in both map & viewer; extended & faded out in close/materials.js!)
  if(far){
    box(ground,jordanConc,-0.20,-0.08,9.43,40.00,0.14,10.14);
    box(ground,yellowPaint,-0.80,0.015,-16.2,0.11,0.015,24.0);
  }else{
    // Solid opaque Jordan Road north carriageway (atlas fits building width -17.4..+20.2 so E/W wings fade smoothly into map!)
    const jW=atlas?37.60:40.80,jCx=atlas?1.40:0.40;
    box(ground,jordanConc,jCx,-0.07,9.43,jW,0.14,10.14);
  }

  // ============================================================================
  // 7. CLOSE-DETAIL ASSEMBLY (Identical in "mapExterior" & Viewer; NEVER in "map"!)
  // ============================================================================
  const closeCtrl=far?null:window.templeStreetDetails(kit,{
    archRed,archRedDark,roofJade,roofWhite,plinthStone,plaqueBlack,goldTrim,bronzeCarve,friezeIvory,
    siu1fPink,siuPink,siuGrey,siuPale,siuTrim,doublesetWall,doublesetTeal,plantGrey,tongWeathered,
    tongPink,tongMint,tong226,tongEastGreen,darkConcrete,roofDeck,roofPent,roofGreenPent,darkSteel,
    aluFrame,greenGlass,galvSteel,rustySteel,acWhite,shopBrightWall,shopDark,shopFloor,winGlass,
    officeGlass,shopGlass,redBrick,walkBrick,jordanConc,kerbGrey,laneConc,yellowPaint,whitePaint,
    stallBurgundy,stainless,warmShop,stallGlow,lanternPurple,lanternGold,lanternRed,signRed,signBlue,
    stallSpecs,lanternRows,siuCornerYs,nightWindows,windowBays,shopRecesses,buildingRefs,atlas
  });

  // Curated camera views (first view = hero opening view for viewer.png!)
  const views={
    archway:{target:[0.0,5.2,-0.5],theta:0.06,phi:1.49,distance:16.8,fieldOfView:52,mobile:{distance:20.5,fieldOfView:56}},
    roof:{target:[0.0,7.5,0.0],theta:0.18,phi:1.38,distance:9.6,fieldOfView:48,mobile:{distance:11.6,fieldOfView:52}},
    back:{target:[0.0,3.55,0.0],theta:3.11,phi:1.57,distance:12.2,fieldOfView:58,mobile:{distance:14.8,fieldOfView:62}},
    market:{target:[-0.9,3.0,-18.5],theta:0.04,phi:1.53,distance:13.2,fieldOfView:56,mobile:{distance:16.0,fieldOfView:60}},
    night:{target:[0.0,5.1,-1.2],theta:0.08,phi:1.49,distance:17.2,fieldOfView:52,exposure:1.22,lightScale:[0.13,0.10,0.20],mobile:{distance:21.0,fieldOfView:56}},
    orbit:{target:[0.5,24.5,-11.0],theta:0.32,phi:1.08,span:76,frameWidth:114,mobile:{span:84,frameWidth:124}},
    roofs:{target:[0.5,19.0,-12.0],theta:-0.42,phi:0.60,span:72,frameWidth:104,mobile:{span:80,frameWidth:114}}
  };

  const root=done(views);

  // Night market preview toggle: illuminates lanterns, archway LED bars & eaves, neon signs & food-stall lightboxes!
  root.userData.setPreviewView=view=>{
    const isNight=view==="night";
    hk.strength.value=isNight?0.14:1.0;
    warmShop.emissiveIntensity=isNight?1.10:0.34;
    stallGlow.emissiveIntensity=isNight?2.20:0.95;
    lanternPurple.emissiveIntensity=isNight?2.25:0.09;
    lanternGold.emissiveIntensity=isNight?2.45:0.11;
    lanternRed.emissiveIntensity=isNight?2.30:0.10;
    closeCtrl?.setNight(isNight);
  };

  return root;
};
