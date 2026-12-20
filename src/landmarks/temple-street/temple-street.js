// 廟街牌樓 · Temple Street Archway (Jordan Road / Temple Street Entrance, Yau Ma Tei, 2010)
// Local metres with heading=15.57° (OSM way/880775624):
//   +Z faces 196° SSW out onto Jordan Road (front of archway)
//   -Z faces  16° NNE up Temple Street Night Market toward Nanking Street
//   +X faces 106° ESE toward Siu Hing Building (230-236 Temple St) & 226-228 Temple St
//   -X faces 286° WNW toward Doubleset Commercial Centre (37A-37B Jordan Rd), Plant Commercial
//      Centre (227 Temple St), 223-225 Temple St & 221 Temple St.
// Archway dimensions: 10.5 m tall x 8.9 m outer roof span, inaugurated 18 Dec 2010.
window.buildTempleStreet=detail=>{
  const kit=window.makeLandmarkParts("temple-street",detail);
  const {T,far,hk,pi,glass,metal,mat,emit,box,tube,beam,face,slab,edge,body,base,roof,ground,done}=kit;
  const atlas=detail==="mapExterior";

  // Calibrated palette from 2018-2025 Jordan Rd & Temple St photographs
  const archRed=mat(0x8e242c,.54,.06);         // deep regal crimson-burgundy paifang lacquer
  const archRedDark=mat(0x6e1a21,.62,.05);     // shaded crimson recesses & drop caps
  const roofJade=mat(0x1e6650,.28,.14);        // glazed emerald/jade-green ceramic roof tiles
  const roofWhite=mat(0xe7e5dc,.82,.01);       // crisp white stepped plaster eaves soffits
  const plinthStone=mat(0xdfd8c9,.80,.02);     // cream-stone molded drum column plinths
  const plaqueBlack=mat(0x232629,.58,.12);     // dark charcoal-slate name plaque body
  const goldTrim=metal(0xcfa13e,.52);          // brushed gilt frames & calligraphy highlights
  const bronzeCarve=mat(0x7e5a2b,.50,.24);     // carved bronze-wood lotus brackets (雀替)
  const friezeIvory=mat(0xe8e4d8,.76,.02);     // ceramic relief frieze ground

  // Flanking building palettes verified from 05_2025, 15_2018, 16_2018, 17_2017, 18_2017
  const siuPink=mat(0xd7bbc5,.84,.02);         // 韶興大廈 dusty-pink painted bands
  const siuGrey=mat(0xa0a8b0,.84,.02);         // 韶興大廈 cool blue-grey horizontal bands
  const siuTrim=mat(0xd5d8dc,.78,.02);         // 韶興大廈 pale cornice & corner lintels
  const doublesetWall=mat(0x8b867d,.86,.02);   // 德寶城商業中心 weathered concrete-beige tile
  const doublesetTeal=mat(0x4b7f86,.62,.08);   // 德寶城商業中心 iconic twin vertical teal pilasters
  const plantGrey=mat(0x9a9c9e,.84,.02);       // 227 植麗素商業中心 cool commercial grey
  const tongWeathered=mat(0x9e978e,.88,.02);   // 223-225 & 226-228 weathered 1960s Kowloon stucco
  const tongCream=mat(0xcbc0ab,.86,.02);       // 221 Temple St pale warm ochre-cream tong lau
  const darkConcrete=mat(0x767879,.90,.02);    // recessed concrete & parapet backs
  const roofDeck=mat(0x8f8e88,.92,.01);        // weathered HK flat roofs
  const roofPent=mat(0xc2c5be,.84,.02);        // rooftop stair/lift penthouses & tanks
  const roofGreenPent=mat(0x95b3a6,.84,.02);   // Siu Hing SW pale-green roof shed (CSDI Z20)
  const darkSteel=metal(0x282f35,.30);         // window casements, shop frames, stall posts
  const greenFrame=mat(0x2c6e5c,.62,.08);      // Siu Hing 1/F green steel window frames (05_2025!)
  const galvSteel=metal(0x9ca4aa,.42);         // railings, AC cages, lamp poles, sign trusses
  const acWhite=mat(0xd8dbda,.66,.08);         // window AC boxes
  const shopDark=mat(0x22272e,.86,.04);        // recessed shopfront ceiling/walls
  const shopFloor=mat(0x635b55,.84,.02);       // shop interior tile floor
  const winGlass=glass("windows",0x1d2d3a,.46,48,3.0);
  const shopGlass=glass("shopfront",0x243b4a,.38,6,2.4);

  // Streetscape & night-market palette
  const redBrick=mat(0x9b5a4d,.90,.01);        // Temple Street interlocking red brick carriageway & footpaths
  const walkBrick=mat(0xa8685a,.90,.01);       // slightly lighter sidewalk brick tone
  const jordanConc=mat(0x6e7173,.92,.01);      // Jordan Road concrete carriageway
  const kerbGrey=mat(0x9fa3a5,.88,.02);        // HK granite kerb blocks
  const laneConc=mat(0x6c6e70,.92,.01);        // rear/under-building concrete slab
  const yellowPaint=mat(0xe0b434,.72,.02);     // curb yellow lines & pedestrian barrier plates
  const whitePaint=mat(0xe9ecee,.70,.02);      // road arrows & Give Way triangles
  const stallBurgundy=mat(0x6b282b,.62,.14);   // 食聚廟街 corrugated pitched canopy roofs
  const stainless=metal(0xb9c0c6,.52);         // food stall stainless steel counters
  const warmShop=mat(0xffe1a8,.32,0,{emissive:0xffc76e,emissiveIntensity:.58});
  const stallGlow=mat(0xfff0cc,.28,0,{emissive:0xffd482,emissiveIntensity:.75});
  const lanternPurple=mat(0x743fb5,.44,.04,{emissive:0x6029a8,emissiveIntensity:.30});
  const lanternGold=mat(0xebb02a,.42,.04,{emissive:0xe69818,emissiveIntensity:.34});
  const lanternRed=mat(0xd12c2c,.44,.04,{emissive:0xc21e1e,emissiveIntensity:.32});
  const neonYellow=mat(0xffe54c,.24,.04,{emissive:0xffd824,emissiveIntensity:.90});
  const neonGreen=mat(0x30d878,.28,.04,{emissive:0x1ec868,emissiveIntensity:.75});
  const signRed=mat(0xc22a24,.50,.08);
  const signBlue=mat(0x1b58a2,.48,.10);

  // Shared surface masonry shaders (active in !far)
  hk.masonry(redBrick,.22,.11,1);
  hk.masonry(walkBrick,.24,.12,1);
  hk.masonry(roofDeck,1.8,1.8,1);

  // Helper: smooth quarter-circle curved wall band around (cx, cz)
  function curvedBand(g,m,cx,cz,rIn,rOut,y0,y1,a0,a1,segs){
    for(let i=0;i<segs;i++){
      const t0=a0+(a1-a0)*i/segs,t1=a0+(a1-a0)*(i+1)/segs;
      const c0=Math.cos(t0),s0=Math.sin(t0),c1=Math.cos(t1),s1=Math.sin(t1);
      const o00=[cx+rOut*c0,y0,cz+rOut*s0],o10=[cx+rOut*c1,y0,cz+rOut*s1];
      const o01=[cx+rOut*c0,y1,cz+rOut*s0],o11=[cx+rOut*c1,y1,cz+rOut*s1];
      const i00=[cx+rIn*c0,y0,cz+rIn*s0],i10=[cx+rIn*c1,y0,cz+rIn*s1];
      const i01=[cx+rIn*c0,y1,cz+rIn*s0],i11=[cx+rIn*c1,y1,cz+rIn*s1];
      face(g,m,o00,o10,o11,o01);
      if(rIn>0.01){
        face(g,m,i10,i00,i01,i11);
        face(g,m,i01,o01,o11,i11);
        face(g,m,o00,i00,i10,o10);
      }else{
        face(g,m,[cx,y1,cz],o01,o11);
        face(g,m,[cx,y0,cz],o10,o00);
      }
    }
  }

  // Collections handed to close/details.js
  const stallSpecs=[];
  const lanternRows=[];
  const siuCornerYs=[];
  const nightWindows=[];
  const acSpecs=[];
  const shopRecesses=[];

  // ============================================================================
  // 1. HERO LANDMARK: 廟街牌樓 · TEMPLE STREET ARCHWAY (z = 0, 10.5 m x 8.9 m)
  // ============================================================================
  // Main twin crimson cylindrical columns at x = -3.12 and +3.12 m
  for(const sx of [-3.12,3.12]){
    // Distant stone drum base fallback (replaced by Blender tsColumnPlinth in !far!)
    if(far){
      tube(base,plinthStone,sx,0.47,0,0.52,0.94,0.47,12);
    }
    // Crimson cylindrical column shaft (y = 0.92 .. 7.08 m, r = 0.43 m)
    tube(body,archRed,sx,4.00,0,0.43,6.16,0.43,far?12:28);
    // Flared crimson capital necking & collar meeting side roof soffit (y = 7.08 .. 7.36 m)
    tube(body,archRed,sx,7.22,0,0.45,0.28,0.51,far?12:24);
  }

  // Two inner rectangular hanging posts (垂柱) at x = +/-1.78 m (y = 4.95 .. 8.95 m)
  for(const sx of [-1.78,1.78]){
    box(body,archRed,sx,6.95,0,0.36,4.00,0.56);
    // Stepped square drop finial cap at bottom of hanging post (y = 4.89 .. 4.97 m)
    box(body,archRedDark,sx,4.93,0,0.30,0.08,0.48);
  }

  // Lower main structural crossbeam (下額枋, y = 5.45 .. 5.65 m)
  box(body,archRed,0,5.55,0,6.24,0.20,0.52);
  box(body,archRedDark,0,5.44,0,6.10,0.04,0.42);

  // Polychrome ceramic relief frieze backing panels (y = 5.65 .. 6.45 m)
  // NOTE: leaves TRUE open sky slot y = 6.45 .. 6.68 m between frieze and plaque (verified in crop_arch_top.jpg!)
  box(body,friezeIvory,0,6.05,0,3.20,0.80,0.34);        // Central bay (花鳥松竹)
  box(body,friezeIvory,-2.36,6.05,0,0.82,0.80,0.34);    // West side bay (龍鳳呈祥)
  box(body,friezeIvory, 2.36,6.05,0,0.82,0.80,0.34);    // East side bay (龍鳳呈祥)
  // Green glazed ceramic frame strips top & bottom of friezes (visible even in far!)
  for(const fy of [5.71,6.39]){
    box(body,roofJade,0,fy,0,3.22,0.10,0.38);
    box(body,roofJade,-2.36,fy,0,0.84,0.10,0.38);
    box(body,roofJade, 2.36,fy,0,0.84,0.10,0.38);
  }

  // Central dark charcoal-slate name plaque (廟街 Temple Street, y = 6.68 .. 7.62 m)
  box(body,plaqueBlack,0,7.15,0,3.20,0.94,0.26);
  // Subtle gold trim rails around plaque perimeter
  box(body,goldTrim,0,7.59,0,3.18,0.04,0.28);
  box(body,goldTrim,0,6.71,0,3.18,0.04,0.28);

  // Upper main crimson crossbeam (上額枋, y = 7.62 .. 8.25 m)
  box(body,archRed,0,7.935,0,3.24,0.63,0.48);

  // Distant simplified brackets above upper beam & under side friezes (replaced by Blender meshes in !far!)
  if(far){
    for(const dx of [-1.42,-0.56,0.56,1.42]) box(body,archRed,dx,8.56,0,0.34,0.62,0.46);
    for(const lx of [-2.42,2.42]) box(body,bronzeCarve,lx,5.30,0,0.52,0.28,0.18);
  }

  // Stepped white plaster eaves soffits (白灰挑簷底板) under all 3 roofs
  // Central soffit (y = 8.86 .. 9.24 m)
  box(roof,roofWhite,0,8.94,0,4.52,0.16,1.88);
  box(roof,roofWhite,0,9.13,0,4.88,0.22,2.14);
  // Left & Right side soffits (y = 7.30 .. 7.62 m)
  for(const sx of [-3.10,3.10]){
    box(roof,roofWhite,sx,7.38,0,2.10,0.15,1.56);
    box(roof,roofWhite,sx,7.54,0,2.30,0.17,1.76);
  }

  // Distant simplified jade-green 3-tier paifang roofs (replaced by Blender tsMainRoof & tsSideRoof in !far!)
  if(far){
    // Central hipped roof silhouette
    box(roof,roofJade,0,9.40,0,5.20,0.28,2.40);
    box(roof,roofJade,0,9.68,0,4.68,0.28,1.64);
    box(roof,roofJade,0,9.94,0,4.16,0.26,0.88);
    box(roof,roofJade,0,10.12,0,4.10,0.16,0.24);
    for(const sx of [-2.12,2.12]) box(roof,roofJade,sx,10.34,0,0.34,0.36,0.20);
    // Flanking side roofs
    for(const sx of [-3.10,3.10]){
      box(roof,roofJade,sx,7.74,0,2.46,0.24,1.94);
      box(roof,roofJade,sx,7.96,0,2.08,0.22,1.26);
      box(roof,roofJade,sx,8.16,0,1.76,0.20,0.62);
      box(roof,roofJade,sx+(sx>0?0.78:-0.78),8.56,0,0.32,0.44,0.20);
    }
  }

  // ============================================================================
  // 2. TEMPLE STREET NIGHT MARKET CORRIDOR (Stalls & Overhead Lantern Canopy)
  //    Stalls: 7 West (x = -4.25) + 7 East (x = +2.35), z = -6.5 .. -26.3 m
  //    Leaves a generous 4.4 m central pedestrian walkway around x = -0.95 m!
  // ============================================================================
  const stallThemes=[
    {zh:"廟街小食",en:"TEMPLE ST SNACKS",bg:"#9c1f24",fg:"#ffe89a"},
    {zh:"魚蛋燒賣",en:"FISHBALL & SIU MAI",bg:"#1f4e78",fg:"#fff2b2"},
    {zh:"港式牛雜",en:"BEEF OFFAL NOODLE",bg:"#7c3214",fg:"#ffe49e"},
    {zh:"煎釀三寶",en:"STUFFED THREE TREASURES",bg:"#1d6146",fg:"#fff4c4"},
    {zh:"炭燒海鮮",en:"CHARCOAL SEAFOOD",bg:"#5e246e",fg:"#ffe6a8"},
    {zh:"瓦煲仔飯",en:"CLAYPOT RICE",bg:"#8a2018",fg:"#ffd878"},
    {zh:"港式雞蛋仔",en:"HK EGG WAFFLE",bg:"#9c5a12",fg:"#fff8d8"},
    {zh:"懷舊糖水",en:"SWEET DESSERT",bg:"#284b6e",fg:"#ffe8a6"},
    {zh:"串燒小食",en:"GRILLED SKEWERS",bg:"#8f232c",fg:"#ffe598"},
    {zh:"手工涼茶",en:"HERBAL TEA",bg:"#1e5c42",fg:"#f4f0c0"},
    {zh:"香脆臭豆腐",en:"CRISPY STINKY TOFU",bg:"#783816",fg:"#ffe6a2"},
    {zh:"生滾明火粥",en:"CANTONESE CONGEE",bg:"#26486e",fg:"#fff2c6"},
    {zh:"地道碗仔翅",en:"IMITATION SHARK FIN",bg:"#7c2228",fg:"#ffe6a0"},
    {zh:"廟街夜市",en:"NIGHT MARKET",bg:"#5c2468",fg:"#ffe89e"},
  ];
  for(let i=0;i<7;i++){
    const zz=-6.4-i*3.28;
    for(const [sideIdx,sx] of [[0,-4.25],[1,2.35]]){
      const facing=sideIdx===0?1:-1; // faces inward toward central pedestrian aisle x = -0.95
      const theme=stallThemes[(i*2+sideIdx)%stallThemes.length];
      stallSpecs.push({x:sx,z:zz,facing,theme,idx:i*2+sideIdx});
      // Four slender steel corner posts (height 2.28 m)
      for(const dx of [-0.76,0.76]){
        for(const dz of [-1.05,1.05]){
          box(base,darkSteel,sx+dx,1.14,zz+dz,0.055,2.28,0.055);
        }
      }
      // Lower stall counter cabinet & stainless steel prep bench (height 0.94 m)
      box(base,darkSteel,sx,0.44,zz,1.50,0.88,2.08);
      box(base,stainless,sx+facing*0.04,0.92,zz,1.56,0.08,2.14);
      // Glowing warm food display showcase on aisle-facing edge
      box(base,stallGlow,sx+facing*0.58,1.16,zz,0.34,0.40,1.76);
      // Distant pitched stall canopy fallback (replaced by Blender tsStallCanopy in !far!)
      if(far){
        box(base,stallBurgundy,sx,2.40,zz,1.92,0.22,2.36);
        box(base,stallBurgundy,sx,2.58,zz,1.12,0.18,2.38);
      }
    }
  }

  // Overhead cross-street Temple Street lantern canopy (10 rows x 8 lanterns = 80 lanterns!)
  // Matching 04_2025_food_stalls.jpg & 05_2025_looking_from_jordan.jpg: dense floating purple/gold/red canopy!
  for(let r=0;r<10;r++){
    const zz=-2.85-r*2.55;
    const baseY=4.56-(r%2)*0.07;
    const palette=r<6?[lanternPurple,lanternGold]:[lanternRed,lanternGold];
    lanternRows.push({z:zz,baseY,r,palette});
    // Cross-street suspension cable spanning between West (-8.8) and East (+6.3) facades
    beam(base,darkSteel,[-8.85,baseY+0.34,zz],[6.35,baseY+0.34,zz],0.020,0.020);
    if(far){
      for(let k=0;k<8;k++){
        const lx=-5.45+k*1.28;
        const sag=0.22*(1-Math.pow((k-3.5)/3.5,2));
        const lm=palette[(k+r)%2];
        box(base,lm,lx,baseY-sag,zz,0.44,0.30,0.44);
      }
    }
  }

  // ============================================================================
  // 3. REUSABLE FACADE & BUILDING HELPERS (True Recessed Shopfronts + Full 4 Sides)
  // ============================================================================
  function buildRecessedShop(e,uCenter,bayW,gfH,depth,info){
    const pierW=0.36,clearW=bayW-pierW,openH=3.02;
    // Recessed floor & dark ceiling slab
    e.panel(base,shopFloor,uCenter,0.08,-depth*0.5,clearW,0.16,depth);
    e.panel(base,shopDark,uCenter,openH+0.12,-depth*0.5,clearW,0.18,depth);
    // Left/right recessed reveal side walls
    e.panel(base,shopDark,uCenter-clearW/2+0.06,openH/2,-depth*0.5,0.12,openH,depth);
    e.panel(base,shopDark,uCenter+clearW/2-0.06,openH/2,-depth*0.5,0.12,openH,depth);
    // Recessed glowing interior back wall (visible from outside & measured by spatial probes!)
    e.panel(base,warmShop,uCenter,openH*0.52,-depth+0.10,clearW-0.16,openH-0.22,0.16);
    // Display counter or vitrine inside recessed bay
    e.panel(base,darkSteel,uCenter,0.52,-depth*0.42,clearW-0.36,0.92,0.48);
    // Structural piers flanking shopfront
    e.panel(body,info.pierMat||darkConcrete,uCenter-bayW/2,gfH/2,-0.22,pierW,gfH,0.46);
    e.panel(body,info.pierMat||darkConcrete,uCenter+bayW/2,gfH/2,-0.22,pierW,gfH,0.46);
    // Upper signboard fascia band (y = openH .. gfH)
    const fasH=gfH-openH;
    e.panel(body,info.fasciaMat||darkSteel,uCenter,openH+fasH/2,0.06,bayW+0.04,fasH,0.22);
    shopRecesses.push({e,uCenter,bayW,clearW,openH,gfH,depth,info});
  }

  function addWindows(e,u0,u1,yBot,winH,cols,insetMat,seed){
    const span=u1-u0,step=span/cols;
    for(let c=0;c<cols;c++){
      const uc=u0+(c+0.5)*step;
      const ww=Math.min(step*0.66,2.15);
      e.panel(body,darkSteel,uc,yBot+winH/2,0.02,ww+0.12,winH+0.10,0.12);
      e.panel(body,insetMat||winGlass,uc,yBot+winH/2,0.05,ww,winH,0.06);
      // Night lit window candidate
      const h=((seed*31+c*17+Math.round(yBot*7))%11);
      if(h<4) nightWindows.push({e,u:uc,y:yBot+winH/2,w:ww-0.08,h:winH-0.08,warm:h<3});
      // Window AC unit on representative bays
      if(!far&&((seed+c*3+Math.round(yBot))%4===0)){
        acSpecs.push({e,u:uc+ww*0.26,y:yBot+0.24});
      }
    }
  }

  // Helper: build classic 6-storey Hong Kong Tong Lau on exact OSM footprint
  function buildTongLau(cfg){
    const {x0,x1,z0,z1,floors,gfH,flH,wallMat,trimMat,side,seed,shops,balconies}=cfg;
    const totH=gfH+(floors-1)*flH;
    const dep=2.60;
    const isW=side==="W";
    // Upper structural core (above G/F, y = gfH .. totH)
    box(body,wallMat,(x0+x1)/2,gfH+(totH-gfH)/2,(z0+z1)/2,x1-x0,totH-gfH,z1-z0);
    // Ground-floor recessed back structural core (pulled back dep from street edge!)
    const coreX0=isW?x0:x0+dep;
    const coreX1=isW?x1-dep:x1;
    box(body,darkConcrete,(coreX0+coreX1)/2,gfH/2,(z0+z1)/2,coreX1-coreX0,gfH,z1-z0);

    // Street-facing edge (outward normal +t points into Temple Street!)
    const eStreet=isW?edge([x1,z1],[x1,z0]):edge([x0,z0],[x0,z1]);
    // Rear alley / back wall edge (outward away from Temple Street)
    const eBack=isW?edge([x0,z0],[x0,z1]):edge([x1,z1],[x1,z0]);
    const eNorth=edge([x1,z0],[x0,z0]);
    const eSouth=edge([x0,z1],[x1,z1]);

    // Ground-floor rear service door / shutter on back wall so -X/+X sheet views are never blank
    eBack.panel(body,darkSteel,0,1.45,0.03,Math.min(2.6,eBack.w*0.35),2.65,0.10);
    eBack.panel(body,galvSteel,0,1.45,0.06,Math.min(2.4,eBack.w*0.35-0.2),2.45,0.06);
    // Ground floor recessed shops along Temple Street
    const bayW=eStreet.w/shops.length;
    shops.forEach((sh,idx)=>{
      const uc=-eStreet.w/2+(idx+0.5)*bayW;
      buildRecessedShop(eStreet,uc,bayW,gfH,dep,sh);
    });
    // Ground floor canopy / drip slab overhang above shops
    eStreet.panel(body,trimMat,0,gfH+0.08,0.28,eStreet.w+0.08,0.18,0.62);

    // Upper floors along Temple Street (balconies or recessed window bays)
    for(let f=1;f<floors;f++){
      const yf=gfH+(f-1)*flH;
      if(balconies){
        // Classic 1960s HK projecting enclosed verandah/balcony slab + parapet
        eStreet.panel(body,trimMat,0,yf+0.08,0.26,eStreet.w-0.16,0.16,0.56);
        eStreet.panel(body,wallMat,0,yf+0.58,0.44,eStreet.w-0.20,0.86,0.14);
        addWindows(eStreet,-eStreet.w/2+0.35,eStreet.w/2-0.35,yf+1.02,1.52,Math.max(2,Math.round(eStreet.w/2.3)),winGlass,seed+f*13);
      }else{
        eStreet.panel(body,trimMat,0,yf+0.06,0.06,eStreet.w+0.04,0.12,0.16);
        addWindows(eStreet,-eStreet.w/2+0.35,eStreet.w/2-0.35,yf+0.92,1.62,Math.max(2,Math.round(eStreet.w/2.2)),winGlass,seed+f*13);
      }
      // Rear wall windows (never blank!)
      addWindows(eBack,-eBack.w/2+0.6,eBack.w/2-0.6,yf+0.95,1.35,Math.max(2,Math.round(eBack.w/3.2)),winGlass,seed+f*29+7);
      // Exposed north/south gable walls if specified
      if(cfg.openNorth) addWindows(eNorth,-eNorth.w/2+1.2,eNorth.w/2-1.2,yf+0.95,1.30,3,winGlass,seed+f*19);
      if(cfg.openSouth) addWindows(eSouth,-eSouth.w/2+1.2,eSouth.w/2-1.2,yf+0.95,1.30,3,winGlass,seed+f*23);
    }

    // Flat concrete roof deck + full perimeter parapet + stair penthouse (verified CSDI Z20!)
    const pw=0.28,ph=1.05;
    box(roof,roofDeck,(x0+x1)/2,totH+0.06,(z0+z1)/2,x1-x0-0.2,0.12,z1-z0-0.2);
    box(roof,wallMat,x0+pw/2,totH+ph/2,(z0+z1)/2,pw,ph,z1-z0);
    box(roof,wallMat,x1-pw/2,totH+ph/2,(z0+z1)/2,pw,ph,z1-z0);
    box(roof,wallMat,(x0+x1)/2,totH+ph/2,z0+pw/2,x1-x0,ph,pw);
    box(roof,wallMat,(x0+x1)/2,totH+ph/2,z1-pw/2,x1-x0,ph,pw);
    // Rooftop stair house & water tank
    const rx=isW?x0+3.4:x1-3.4;
    box(roof,roofPent,rx,totH+1.45,(z0+z1)/2,3.4,2.8,Math.min(3.8,(z1-z0)*0.45));
    box(roof,roofPent,rx,totH+3.15,(z0+z1)/2+0.4,1.6,0.9,1.6);
  }

  // ============================================================================
  // 4. EAST SIDE BUILDINGS (OSM ways 493956662 & 496448655)
  // ============================================================================
  // E1. 韶興大廈 SIU HING BUILDING (230-236 Temple St, 1964, 13F / HK 14F, 41.0 m)
  // Exact OSM bounds: x in [+6.50, +20.10], z in [-19.20, +1.45], rounded SW corner centered at (9.15, -0.95), R = 2.42 m
  {
    const x0=6.55,x1=20.05,z0=-19.20,z1=1.42;
    const cx=9.08,cz=-1.00,R=2.42;
    const gfH=4.35,f1H=3.60,flH=2.95,upperFloors=11; // G/F + 1/F + 2/F..12/F = 13 physical storeys
    const totH=gfH+f1H+upperFloors*flH; // 40.40 m + parapet -> ~41.5 m

    // Chamfered/notched floor polygon for main rectangular wings (excluding rounded SW corner quadrant)
    const siuPoly=[
      [x0,cz],[x0,z0],[x1,z0],[x1,z1],[cx,z1],[cx,cz]
    ];
    // Ground-floor recessed interior core (set back 2.8 m from Temple St & Jordan Rd!)
    const gfCore=[[x0+2.85,z0],[x1,z0],[x1,z1-2.85],[x0+2.85,z1-2.85]];
    slab(body,darkConcrete,gfCore,0,gfH);

    // Recessed G/F shops along Temple Street (West face, x = x0, z = -19.2 .. -3.4)
    const eSiuW=edge([x0,z0],[x0,cz-R+0.2]);
    // 3 bays: 龍將洋服 (north), 日昌珠寶名錶 (middle, probed by spatial ray!), 興業集團 side (south)
    const bwW=eSiuW.w/3;
    buildRecessedShop(eSiuW,-eSiuW.w/2+bwW*0.5,bwW,gfH,2.75,{id:"dragoon",fasciaMat:mat(0x1f2226,.5,.1)});
    buildRecessedShop(eSiuW,0,bwW,gfH,2.75,{id:"yatcheong",fasciaMat:mat(0x523424,.45,.15)});
    buildRecessedShop(eSiuW,eSiuW.w/2-bwW*0.5,bwW,gfH,2.75,{id:"hingyip_w",fasciaMat:mat(0x9a4824,.5,.08)});

    // Recessed G/F shops along Jordan Road (South face, z = z1, x = cx+R-0.2 .. x1)
    const eSiuS=edge([cx,z1],[x1,z1]);
    const bwS=eSiuS.w/3;
    buildRecessedShop(eSiuS,-eSiuS.w/2+bwS*0.5,bwS,gfH,2.75,{id:"hingyip_s",fasciaMat:mat(0x9a4824,.5,.08)});
    buildRecessedShop(eSiuS,0,bwS,gfH,2.75,{id:"chinamobile",fasciaMat:mat(0x0c78b8,.4,.1)});
    buildRecessedShop(eSiuS,eSiuS.w/2-bwS*0.5,bwS,gfH,2.75,{id:"winglung",fasciaMat:mat(0x144b96,.4,.1)});

    // Curved corner G/F recessed shopfront (興業集團 corner kiosk under curved canopy!)
    curvedBand(body,mat(0x9a4824,.52,.08),cx,cz,R-0.24,R+0.10,3.02,gfH,pi*0.5,pi,far?8:16);
    curvedBand(base,warmShop,cx,cz,R-1.45,R-1.30,0.16,3.02,pi*0.52,pi*0.98,far?6:12);
    curvedBand(base,shopFloor,cx,cz,0.0,R+0.04,0.0,0.16,pi*0.5,pi,far?6:12);
    // Corner crimson-red vertical pillar (`環球貨幣兌換中心`)
    box(body,signRed,cx-R*0.72,1.52,cz+R*0.72,0.42,3.04,0.42,pi*0.25);

    // East & North ground-floor rear service shutters (so side/back sheet elevations have realistic detail)
    const eSiuE_gf=edge([x1,z1],[x1,z0]);
    for(const u of [-6.0,-1.5,3.5,7.2]){
      eSiuE_gf.panel(body,darkSteel,u,1.55,0.03,2.30,2.85,0.10);
      eSiuE_gf.panel(body,galvSteel,u,1.55,0.06,2.10,2.65,0.06);
    }
    // 1/F Iconic Pale-Pink Mezzanine Band (y = 4.35 .. 7.95 m, square green-framed windows — 05_2025!)
    slab(body,siuPink,siuPoly,gfH,f1H);
    curvedBand(body,siuPink,cx,cz,0.0,R+0.12,gfH,gfH+f1H,pi*0.5,pi,far?8:16);
    // Projecting floor cornice between G/F and 1/F
    curvedBand(body,siuTrim,cx,cz,R-0.1,R+0.26,gfH-0.06,gfH+0.18,pi*0.5,pi,far?8:16);
    eSiuW.panel(body,siuTrim,0,gfH+0.06,0.18,eSiuW.w+0.1,0.22,0.40);
    eSiuS.panel(body,siuTrim,0,gfH+0.06,0.18,eSiuS.w+0.1,0.22,0.40);
    // Square green-framed windows on 1/F pink band (verified in 05_2025_looking_from_jordan.jpg!)
    for(const ang of [pi*0.62,pi*0.82]){
      const wx=cx+(R+0.11)*Math.cos(ang),wz=cz+(R+0.11)*Math.sin(ang);
      box(body,greenFrame,wx,gfH+1.85,wz,1.10,1.24,0.14,-ang+pi*0.5);
      box(body,winGlass,wx+Math.cos(ang)*0.04,gfH+1.85,wz+Math.sin(ang)*0.04,0.92,1.06,0.08,-ang+pi*0.5);
    }
    addWindows(eSiuW,-eSiuW.w/2+0.6,eSiuW.w/2-0.6,gfH+1.25,1.24,5,winGlass,101);
    addWindows(eSiuS,-eSiuS.w/2+0.6,eSiuS.w/2-0.6,gfH+1.25,1.24,4,winGlass,102);

    // 2/F .. 12/F (11 alternating pink & blue-grey horizontal bands + curved SW corner!)
    const eSiuE=edge([x1,z1],[x1,z0]);
    const eSiuN=edge([x1,z0],[x0,z0]);
    // Full-height curved dark glass drum behind the rounded SW corner window bays
    curvedBand(body,winGlass,cx,cz,R-0.24,R-0.05,gfH+f1H,totH,pi*0.5,pi,far?8:18);

    // Pattern matched from crop_towers.jpg (18_2017_hk124.jpg):
    // 2/F grey, 3/F pink, 4/F grey, 5/F pink, 6/F grey, 7/F pink, 8/F grey, 9/F pink, 10/F grey, 11/F grey, 12/F pink
    const isPink=[false,true,false,true,false,true,false,true,false,false,true];
    for(let f=0;f<upperFloors;f++){
      const yf=gfH+f1H+f*flH;
      const bandMat=isPink[f]?siuPink:siuGrey;
      // Main rectangular wing spandrel + upper slab
      slab(body,bandMat,siuPoly,yf,flH);
      // Curved SW corner: distant fallback vs Blender tsSiuHingCorner in !far!
      siuCornerYs.push({y:yf,pink:isPink[f],cx,cz});
      if(far){
        curvedBand(body,bandMat,cx,cz,R-0.14,R+0.12,yf,yf+1.16,pi*0.5,pi,8);
        curvedBand(body,siuTrim,cx,cz,R-0.12,R+0.22,yf+2.74,yf+flH,pi*0.5,pi,8);
      }
      // Horizontal cornice ribs & ribbon windows along Temple St (West) & Jordan Rd (South)
      eSiuW.panel(body,siuTrim,0,yf+flH-0.10,0.16,eSiuW.w+0.2,0.18,0.34);
      eSiuS.panel(body,siuTrim,0,yf+flH-0.10,0.16,eSiuS.w+0.2,0.18,0.34);
      addWindows(eSiuW,-eSiuW.w/2+0.5,eSiuW.w/2-0.5,yf+1.18,1.46,6,winGlass,200+f*7);
      addWindows(eSiuS,-eSiuS.w/2+0.5,eSiuS.w/2-0.5,yf+1.18,1.46,4,winGlass,300+f*7);
      // East party/side wall & North wall windows (above 226-228 roof height y = 20.2 m)
      addWindows(eSiuE,-eSiuE.w/2+1.2,eSiuE.w/2-1.2,yf+1.15,1.35,4,winGlass,400+f*11);
      if(yf>20.5) addWindows(eSiuN,-eSiuN.w/2+1.2,eSiuN.w/2-1.2,yf+1.15,1.35,3,winGlass,500+f*11);
    }

    // Siu Hing Rooftop (verified CSDI Z20: perimeter pink parapet + lightwell + white NE penthouse + pale-green SW shed!)
    slab(roof,roofDeck,siuPoly,totH,0.14);
    curvedBand(roof,siuPink,cx,cz,R-0.18,R+0.14,totH,totH+1.15,pi*0.5,pi,far?8:16);
    eSiuW.panel(roof,siuPink,0,totH+0.58,-0.12,eSiuW.w,1.15,0.28);
    eSiuS.panel(roof,siuPink,0,totH+0.58,-0.12,eSiuS.w,1.15,0.28);
    eSiuE.panel(roof,siuPink,0,totH+0.58,-0.12,eSiuE.w,1.15,0.28);
    eSiuN.panel(roof,siuPink,0,totH+0.58,-0.12,eSiuN.w,1.15,0.28);
    // White NE stair/lift penthouse + pale-green SW roof shed + central dark lightwell recess
    box(roof,roofPent,16.4,totH+1.75,-12.5,5.2,3.4,5.6);
    box(roof,roofGreenPent,10.8,totH+1.35,-3.6,4.2,2.6,4.4);
    box(roof,darkConcrete,13.6,totH+0.24,-8.2,3.4,0.36,3.8);
  }

  // E2. 226–228 TEMPLE STREET (6-Storey Weathered 1960s Tong Lau, OSM way/496448655)
  buildTongLau({
    x0:6.20,x1:19.60,z0:-29.05,z1:-19.15,floors:6,gfH:4.10,flH:3.18,
    wallMat:tongWeathered,trimMat:siuTrim,side:"E",seed:620,balconies:true,openNorth:true,
    shops:[
      {id:"cityhair",fasciaMat:mat(0x282b30,.5,.1)},
      {id:"gokee",fasciaMat:mat(0x7c2c24,.5,.1)},
    ]
  });

  // ============================================================================
  // 5. WEST SIDE BUILDINGS (OSM ways 493956661, 496711408, 496711410, 496448654, 496711412)
  // ============================================================================
  // W1. 德寶城商業中心 DOUBLESET COMMERCIAL CENTRE (37A-37B Jordan Rd, 1991)
  //     4-storey west podium (14.5 m) + slender 18-storey corner tower (54.5 m) with twin teal pilasters!
  {
    const px0=-22.35,px1=-16.75,pz0=-7.65,pz1=1.55,podH=14.4;
    const tx0=-16.80,tx1=-8.75,tz0=-7.80,tz1=1.42;
    const gfH=4.35,flH=2.94,towerFloors=18; // G/F + 17 upper floors = 54.33 m
    const totH=gfH+(towerFloors-1)*flH;

    // West 4-storey podium (37B Jordan Rd)
    box(body,doublesetWall,(px0+px1)/2,gfH+(podH-gfH)/2,(pz0+pz1)/2,px1-px0,podH-gfH,pz1-pz0);
    box(body,darkConcrete,(px0+px1)/2,gfH/2,(pz0+pz1-2.5)/2,px1-px0,gfH,pz1-pz0-2.5);
    const ePodS=edge([px0,pz1],[px1,pz1]);
    const ePodW=edge([px0,pz0],[px0,pz1]);
    buildRecessedShop(ePodS,0,ePodS.w,gfH,2.5,{id:"jordan_w_shop",fasciaMat:signRed});
    for(let f=1;f<4;f++){
      const yf=gfH+(f-1)*3.30;
      ePodS.panel(body,darkSteel,0,yf+1.65,0.03,ePodS.w-0.4,1.65,0.10);
      ePodS.panel(body,winGlass,0,yf+1.65,0.06,ePodS.w-0.55,1.50,0.06);
      addWindows(ePodW,-ePodW.w/2+0.8,ePodW.w/2-0.8,yf+1.0,1.4,3,winGlass,710+f*7);
    }
    box(roof,roofDeck,(px0+px1)/2,podH+0.06,(pz0+pz1)/2,px1-px0-0.2,0.12,pz1-pz0-0.2);
    box(roof,doublesetWall,(px0+px1)/2,podH+0.52,pz1-0.14,px1-px0,1.0,0.28);
    box(roof,doublesetWall,px0+0.14,podH+0.52,(pz0+pz1)/2,0.28,1.0,pz1-pz0);
    box(roof,doublesetWall,(px0+px1)/2,podH+0.52,pz0+0.14,px1-px0,1.0,0.28);

    // Corner 18-storey narrow tower (37A Jordan Rd) with chamfered SE corner [-11.10, 1.42] -> [-8.75, 0.15]
    const tPoly=[[tx0,tz1],[-11.10,tz1],[tx1,0.15],[tx1,tz0],[tx0,tz0]];
    slab(body,doublesetWall,tPoly,gfH,totH-gfH);
    // Ground floor back core (recessed behind Honesty Money Exchange corner shop!)
    slab(body,darkConcrete,[[tx0,tz1-2.5],[-11.2,tz1-2.5],[tx1-2.4,tz0],[tx0,tz0]],0,gfH);

    const eTowS=edge([tx0,tz1],[-11.10,tz1]);
    const eTowC=edge([-11.10,tz1],[tx1,0.15]); // Chamfered corner facing SE toward Archway!
    const eTowE=edge([tx1,0.15],[tx1,tz0]);    // Facing Temple Street!
    const eTowW=edge([tx0,tz0],[tx0,tz1]);
    const eTowN=edge([tx1,tz0],[tx0,tz0]);

    // Ground floor corner shop (`誠譽外匯兌換公司 HONESTY MONEY EXCHANGE`)
    // Narrow Jordan Rd fascia slightly so it fits cleanly BETWEEN the twin teal pilasters (x=-16.45..-11.25)!
    buildRecessedShop(eTowS,0,eTowS.w-1.08,gfH,2.45,{id:"honesty_s",fasciaMat:mat(0x5a4326,.48,.16)});
    buildRecessedShop(eTowC,0,eTowC.w-0.24,gfH,2.10,{id:"honesty_c",fasciaMat:mat(0x5a4326,.48,.16)});
    buildRecessedShop(eTowE,0,eTowE.w-0.20,gfH,2.40,{id:"honesty_e",fasciaMat:mat(0x5a4326,.48,.16)});

    // Iconic twin full-height teal-green rounded pilasters flanking Jordan Rd facade (05_2025 & 18_2017!)
    for(const ux of [tx0+0.35,-11.25]){
      box(body,doublesetTeal,ux,totH/2,tz1+0.14,0.52,totH,0.34);
    }
    // Matching teal corner accent rib on Temple St face
    box(body,doublesetTeal,tx1+0.10,totH/2,0.08,0.28,totH,0.44);

    // 1/F .. 17/F dark tinted office ribbon windows across Jordan Rd, chamfer, and Temple St faces!
    for(let f=1;f<towerFloors;f++){
      const yf=gfH+(f-1)*flH;
      // Jordan Road ribbon window
      eTowS.panel(body,darkSteel,0,yf+1.65,0.03,eTowS.w-0.95,1.56,0.10);
      eTowS.panel(body,winGlass,0,yf+1.65,0.06,eTowS.w-1.10,1.42,0.06);
      // Chamfered SE corner bay window (1/F has UA Finance red/yellow sign!)
      eTowC.panel(body,darkSteel,0,yf+1.65,0.03,eTowC.w-0.45,1.56,0.10);
      eTowC.panel(body,winGlass,0,yf+1.65,0.06,eTowC.w-0.60,1.42,0.06);
      // Temple Street east facade windows
      addWindows(eTowE,-eTowE.w/2+0.55,eTowE.w/2-0.55,yf+0.98,1.48,3,winGlass,740+f*7);
      // Upper west & north faces (above adjacent 4F podium / 6F Plant Bldg)
      if(yf>podH-1.0) addWindows(eTowW,-eTowW.w/2+0.9,eTowW.w/2-0.9,yf+1.0,1.35,3,winGlass,780+f*7);
      if(yf>21.0) addWindows(eTowN,-eTowN.w/2+0.9,eTowN.w/2-0.9,yf+1.0,1.35,3,winGlass,820+f*7);
      // Night lit office windows
      if((f*5+1)%4===0) nightWindows.push({e:eTowS,u:0,y:yf+1.65,w:eTowS.w-1.2,h:1.30,warm:f%2===0});
    }

    // Tower roof parapet & white rooftop mechanical/lift penthouse (CSDI Z20!)
    slab(roof,roofDeck,tPoly,totH,0.14);
    eTowS.panel(roof,doublesetWall,0,totH+0.55,-0.12,eTowS.w,1.10,0.26);
    eTowC.panel(roof,doublesetWall,0,totH+0.55,-0.12,eTowC.w,1.10,0.26);
    eTowE.panel(roof,doublesetWall,0,totH+0.55,-0.12,eTowE.w,1.10,0.26);
    eTowW.panel(roof,doublesetWall,0,totH+0.55,-0.12,eTowW.w,1.10,0.26);
    eTowN.panel(roof,doublesetWall,0,totH+0.55,-0.12,eTowN.w,1.10,0.26);
    box(roof,roofPent,-13.0,totH+1.65,-3.2,4.4,3.2,4.8);
  }

  // W2. 植麗素商業中心 PLANT COMMERCIAL CENTRE (227 Temple St, 6F, 21.2 m, OSM way/496711410)
  buildTongLau({
    x0:-22.50,x1:-8.92,z0:-13.00,z1:-7.72,floors:6,gfH:4.20,flH:3.38,
    wallMat:plantGrey,trimMat:darkConcrete,side:"W",seed:810,balconies:false,
    shops:[
      {id:"plant_gf",fasciaMat:mat(0x4a3538,.55,.10)}
    ]
  });

  // W3. 223–225 TEMPLE STREET (6F Classic Kowloon Tong Lau, 永旺麻雀耍樂 & 昌明押, OSM way/496448654)
  buildTongLau({
    x0:-22.80,x1:-9.08,z0:-23.32,z1:-12.95,floors:6,gfH:4.25,flH:3.22,
    wallMat:tongWeathered,trimMat:darkConcrete,side:"W",seed:820,balconies:false,
    shops:[
      {id:"wingwong_n",fasciaMat:mat(0xc88a1e,.35,.15)},
      {id:"wingwong_s",fasciaMat:mat(0xc88a1e,.35,.15)},
    ]
  });

  // W4. 221 TEMPLE STREET (6F Warm Cream Tong Lau, 金聯珠寶行 & 明生大押, OSM way/496711412)
  buildTongLau({
    x0:-23.00,x1:-9.32,z0:-28.50,z1:-23.25,floors:6,gfH:4.15,flH:3.12,
    wallMat:tongCream,trimMat:siuTrim,side:"W",seed:830,balconies:false,openNorth:true,
    shops:[
      {id:"goldengroup",fasciaMat:mat(0x3a2d24,.50,.12)}
    ]
  });

  // ============================================================================
  // 6. TIGHTLY BOUNDED STREETSCAPE & GROUND SLAB (temple-street_ground, scenery!)
  // ============================================================================
  // Red interlocking-brick Temple Street pedestrianized carriageway (x = -5.25 .. +3.65, z = -29.2 .. +4.35)
  box(ground,redBrick,-0.80,-0.06,-12.42,8.90,0.14,33.55);
  // Jordan Road concrete carriageway strip along southern edge (z = +4.35 .. +6.25)
  box(ground,jordanConc,-1.50,-0.08,5.30,43.80,0.14,1.90);
  // Concrete base slabs beneath flanking building footprints
  box(ground,laneConc,-16.00,-0.08,-13.45,14.80,0.14,30.60);
  box(ground,laneConc,13.20,-0.08,-13.85,14.40,0.14,31.00);
  // Raised terracotta-brick footpaths (West sidewalk, East sidewalk, Jordan Road frontages)
  box(ground,walkBrick,-7.25,0.06,-12.42,4.00,0.16,33.55);
  box(ground,walkBrick, 5.15,0.06,-12.42,3.00,0.16,33.55);
  box(ground,walkBrick,-15.80,0.06,2.92,13.50,0.16,2.85);
  box(ground,walkBrick, 13.40,0.06,2.92,13.80,0.16,2.85);
  // Granite kerbs flanking Temple Street carriageway & Jordan Road junction
  box(ground,kerbGrey,-5.22,0.08,-12.42,0.18,0.18,33.55);
  box(ground,kerbGrey, 3.64,0.08,-12.42,0.18,0.18,33.55);
  box(ground,kerbGrey,-14.00,0.08,4.36,17.40,0.18,0.18);
  box(ground,kerbGrey, 12.00,0.08,4.36,16.60,0.18,0.18);
  // Yellow no-parking curb lines along Temple Street (verified 08_2024 & 10_2018!)
  box(ground,yellowPaint,-4.86,0.015,-12.6,0.11,0.015,32.0);
  box(ground,yellowPaint, 3.28,0.015,-12.6,0.11,0.015,32.0);
  // Central yellow pedestrian divider strip deeper inside Temple St (04_2025 & 15_2018)
  box(ground,yellowPaint,-0.80,0.015,-15.5,0.11,0.015,24.0);
  // White Give Way stop dashed line at Jordan Road mouth (z = +3.95)
  for(let wx=-4.4;wx<=2.8;wx+=1.15){
    box(ground,whitePaint,wx,0.015,3.95,0.68,0.015,0.22);
  }
  // White Give Way triangle outline on Temple Street exit (verified in 10_2018 & 11_2013!)
  beam(ground,whitePaint,[-1.55,0.016,2.10],[-0.05,0.016,2.10],0.16,0.02);
  beam(ground,whitePaint,[-1.55,0.016,2.10],[-0.80,0.016,3.35],0.16,0.02);
  beam(ground,whitePaint,[-0.05,0.016,2.10],[-0.80,0.016,3.35],0.16,0.02);

  // ============================================================================
  // 7. CLOSE-DETAIL ASSEMBLY (Identical in "mapExterior" & Viewer; NEVER in "map"!)
  // ============================================================================
  const closeCtrl=far?null:window.templeStreetDetails(kit,{
    archRed,archRedDark,roofJade,roofWhite,plinthStone,plaqueBlack,goldTrim,bronzeCarve,friezeIvory,
    siuPink,siuGrey,siuTrim,doublesetWall,doublesetTeal,plantGrey,tongWeathered,tongCream,
    darkConcrete,roofDeck,darkSteel,greenFrame,galvSteel,acWhite,winGlass,shopGlass,
    redBrick,walkBrick,jordanConc,yellowPaint,whitePaint,stallBurgundy,stainless,
    warmShop,stallGlow,lanternPurple,lanternGold,lanternRed,neonYellow,neonGreen,signRed,signBlue,
    stallSpecs,lanternRows,siuCornerYs,nightWindows,acSpecs,shopRecesses,atlas
  });

  // Curated camera views (first view = hero opening view for viewer.png!)
  const views={
    archway:{target:[0.0,5.2,-0.5],theta:0.06,phi:1.49,distance:16.8,fieldOfView:52,mobile:{distance:20.5,fieldOfView:56}},
    roof:{target:[0.0,7.5,0.0],theta:0.18,phi:1.38,distance:9.6,fieldOfView:48,mobile:{distance:11.6,fieldOfView:52}},
    back:{target:[0.0,3.55,0.0],theta:3.11,phi:1.57,distance:12.2,fieldOfView:58,mobile:{distance:14.8,fieldOfView:62}},
    market:{target:[-0.9,3.1,-18.5],theta:0.04,phi:1.53,distance:13.2,fieldOfView:56,mobile:{distance:16.0,fieldOfView:60}},
    night:{target:[0.0,5.1,-1.2],theta:0.08,phi:1.49,distance:17.2,fieldOfView:52,exposure:1.18,lightScale:[0.13,0.10,0.20],mobile:{distance:21.0,fieldOfView:56}},
    orbit:{target:[-1.0,24.8,-11.0],theta:0.32,phi:1.08,span:76,frameWidth:114,mobile:{span:84,frameWidth:124}},
    roofs:{target:[-1.0,19.0,-12.0],theta:-0.42,phi:0.60,span:72,frameWidth:104,mobile:{span:80,frameWidth:114}}
  };

  const root=done(views);

  // Night market preview toggle (lowers daytime sky reflection per docs/architecture.md & lights up lanterns/signs!)
  root.userData.setPreviewView=view=>{
    const isNight=view==="night";
    hk.strength.value=isNight?0.14:1.0;
    warmShop.emissiveIntensity=isNight?1.45:0.58;
    stallGlow.emissiveIntensity=isNight?1.95:0.75;
    lanternPurple.emissiveIntensity=isNight?1.65:0.30;
    lanternGold.emissiveIntensity=isNight?1.85:0.34;
    lanternRed.emissiveIntensity=isNight?1.75:0.32;
    neonYellow.emissiveIntensity=isNight?2.10:0.90;
    neonGreen.emissiveIntensity=isNight?1.85:0.75;
    closeCtrl?.setNight(isNight);
  };

  return root;
};
