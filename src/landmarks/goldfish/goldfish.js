// 金魚街（通菜街北段 · Goldfish Market, Tung Choi Street North, Mong Kok, 1970s)
// Local metres with heading=349.44°: -Z points north along Tung Choi Street toward Nullah Rd,
// +Z points south toward Bute Street, -X is the West row (45-49 Bute St & 175A-187 Tung Choi St),
// +X is the East row (51-55 Bute St Ming Fat Mansion & 160-168 Tung Choi St).
// Footprints derived from OSM ways 388818440, 388818446, 388818455, 388818475,
// 388818457, 746310399, 746310398, 746310400 and Hong Kong LandsD Z20 orthophoto.
window.buildGoldfishMarket=detail=>{
  const kit=window.makeLandmarkParts("goldfish",detail);
  const {T,far,hk,pi,glass,metal,mat,emit,box,tube,beam,face,slab,edge,body,base,roof,ground,done}=kit;
  const atlas=detail==="mapExterior";

  // Palette calibrated to Mong Kok real-world photos (16_bute_corner_2018, 04_tc_2025, 15_goldfish_shop_2017)
  const pinkTong=mat(0xc9b0b7,.84,.02);       // 49 Bute St dusty rose-lavender Streamline concrete
  const pinkTrim=mat(0xddd0d4,.78,.02);       // 49 Bute St cream-rose bullnose cornice
  const peachWall=mat(0xcfbcac,.86,.02);      // 45-47 Bute St warm sandy-peach tong lau
  const creamWall=mat(0xcfc8bc,.86,.02);      // 177-179 Tung Choi St weathered off-white concrete
  const sageWall=mat(0xc0c8c3,.85,.02);       // 181-187 Wing Ying Bldg pale mint-grey mosaic
  const ochreWall=mat(0xcec3ae,.85,.02);      // 51-55 Ming Fat Mansion ochre-cream mosaic
  const ochreAccent=mat(0x88999e,.82,.03);    // Ming Fat teal-grey spandrel trim
  const butterWall=mat(0xd5cab0,.86,.02);     // 160 Tung Choi St pale butter-cream tong lau
  const blueGreyWall=mat(0xbac2c8,.85,.02);   // 162-164 Kwok Kai Bldg pale blue-grey terrazzo
  const roseWall=mat(0xcab4ab,.86,.02);       // 166-168 Tung Choi St pale terracotta-rose mosaic
  const darkConcrete=mat(0x7c7d7c,.90,.02);   // weathered concrete slabs & parapet backs
  const roofDeck=mat(0x9a9994,.92,.01);       // weathered concrete flat roof
  const roofTank=mat(0xb8b5ae,.86,.02);       // rooftop water tanks & stair penthouses
  const darkSteel=metal(0x282e34,.28);        // window casements, grilles & steel frames
  const galvSteel=metal(0x9aa2a8,.42);        // railings, AC brackets, clotheslines, sign poles
  const shutterGrey=metal(0x6d747a,.32);      // rolled shopfront shutters
  const shopWall=mat(0x1f2b36,.88,.04);       // dark recessed aquarium shop interior walls
  const shopFloor=mat(0x5d5752,.84,.02);      // damp tiled aquarium shop interior floor
  const acWhite=mat(0xd7dad9,.66,.08);        // window AC units
  const winGlass=glass("windows",0x1c2b38,.44,36,2.8);
  const shopGlass=glass("shopfront",0x244254,.36,6,2.4);

  // Streetscape materials
  const tarmac=mat(0x464a4f,.94,.01);
  const brickWalk=mat(0x9e6357,.90,.01);      // iconic HK terracotta-red brick footpath
  const kerbGrey=mat(0x9ea2a4,.88,.02);
  const laneConc=mat(0x6f7274,.92,.01);       // rear service lane concrete
  const yellowPaint=mat(0xe0b636,.72,.02);
  const whitePaint=mat(0xe8ebec,.70,.02);

  // Glowing aquarium & lighting materials (boosted in "night" view!)
  const tankAqua=mat(0x22c8e8,.26,.06,{emissive:0x14b4e0,emissiveIntensity:.82});
  const tankCobalt=mat(0x2582e8,.26,.06,{emissive:0x1b6ae0,emissiveIntensity:.80});
  const tankEmerald=mat(0x25c48a,.28,.05,{emissive:0x16a874,emissiveIntensity:.72});
  const tankViolet=mat(0x7d6ce8,.28,.06,{emissive:0x624be0,emissiveIntensity:.76});
  const fluoroTube=mat(0xf5fbff,.18,0,{emissive:0xdbf4ff,emissiveIntensity:1.15});
  const warmShop=mat(0xffe4b0,.30,0,{emissive:0xffcf78,emissiveIntensity:.62});
  const fishOrange=mat(0xff4a08,.26,.04,{emissive:0xf03d00,emissiveIntensity:.65});
  const bagPlastic=mat(0xe6f8ff,.08,.10,{transparent:true,opacity:.34,depthWrite:false});

  // Awning fabric palette
  const awningMats=[
    mat(0x285d8f,.84,.02),  // Mong Kok cobalt blue
    mat(0x1f7673,.84,.02),  // aqua teal
    mat(0xb84838,.84,.02),  // terracotta crimson
    mat(0xc98c2b,.84,.02),  // warm ochre yellow
    mat(0x2e6b4f,.84,.02),  // jade green
  ];

  // Shared surface masonry/paving shaders (only active in !far)
  hk.masonry(brickWalk,.22,.11,1);
  hk.masonry(roofDeck,1.8,1.8,1);

  // Helper: quarter-circle curved wall/slab segment (for 49 Bute St SE corner & Ming Fat SW corner)
  // Angle a0..a1 in (X, Z) plane around (cx, cz): x = cx + r*cos(a), z = cz + r*sin(a)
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

  // Register shopfront specs, Bute St ground shops, signs & curved corner balconies for close/details.js
  const shopSpecs=[];
  const buteShopSpecs=[];
  const signSpecs=[];
  const cornerBalconies=[];
  const nightWindows=[];

  // Ground-floor open recessed aquarium shopfront along a street edge e (outward +t faces Tung Choi St!)
  // Recesses cleanly from t=0 inward to t=-depth (3.40 m), NEVER obstructed by any solid core!
  function buildAquariumShop(e,uCenter,bayW,gfH,shopInfo){
    const dep=3.40,openH=3.08,pierW=0.38;
    const clearW=bayW-pierW;
    // Recessed tiled shop floor & dark painted ceiling
    e.panel(ground,shopFloor,uCenter,0.12,-dep/2,bayW,0.16,dep+0.20);
    e.panel(body,shopWall,uCenter,openH+0.14,-dep/2,bayW,0.28,dep);
    // Recessed back structural wall (at t = -dep)
    e.panel(body,shopWall,uCenter,gfH/2,-dep-0.14,bayW,gfH,0.28);
    // Party-wall piers separating adjacent shops (full depth)
    for(const s of [-1,1]){
      e.panel(body,shopInfo.pierMat||creamWall,uCenter+s*(bayW/2),gfH/2,-dep/2,pierW,gfH,dep);
    }
    // Upper transom lintel & rolled steel shutter box (exclude left staircase width if hasStairLeft!)
    e.panel(body,shopInfo.pierMat||creamWall,uCenter,(openH+gfH)/2,-0.16,bayW,gfH-openH,0.34);
    const shU=shopInfo.hasStairLeft?(uCenter+0.59):uCenter;
    const shW=shopInfo.hasStairLeft?(clearW-1.32):clearW;
    e.panel(base,shutterGrey,shU,openH-0.10,-0.12,shW,0.28,0.26);

    // Glowing stacked aquarium tank back wall & inner side walls (visible in ALL 3 LODs!)
    const tMat=[tankAqua,tankCobalt,tankEmerald,tankViolet][shopInfo.theme%4];
    const tMat2=[tankCobalt,tankAqua,tankViolet,tankEmerald][shopInfo.theme%4];
    if(far){
      // Distant LOD: crisp luminous back tank panel + side glow + simplified awning & bag rack hint
      e.panel(base,tMat,uCenter,1.52,-dep+0.26,clearW-0.24,2.08,0.22);
      for(const s of [-1,1]){
        e.panel(base,tMat2,uCenter+s*(clearW/2-0.22),1.52,-dep*0.56,0.20,1.90,dep*0.64);
      }
      e.panel(base,fluoroTube,uCenter,openH-0.26,-0.25,clearW-0.3,0.08,0.10);
      // Distant overhanging shop awning silhouette
      const aMat=awningMats[shopInfo.awning%awningMats.length];
      e.panel(base,aMat,uCenter,openH+0.02,0.68,bayW-0.14,0.12,1.38);
      // Distant fascia board
      e.panel(base,shopInfo.fasciaColor||warmShop,uCenter,gfH-0.24,0.16,bayW-0.16,0.66,0.12);
      // Distant subtle fish-bag display hint at shopfront piers
      for(const s of [-1,1]){
        e.panel(base,fishOrange,uCenter+s*(clearW/2-0.46),1.48,0.06,0.72,1.42,0.12);
      }
    }else{
      // Close LOD (mapExterior & viewer): handed to close/details.js for sculpted bags, goldfish,
      // textured 3-tier aquarium tank walls, Blender scalloped awnings & crisp HK shop signage!
      shopSpecs.push({e,uCenter,bayW,clearW,dep,openH,gfH,tMat,tMat2,...shopInfo});
    }
  }

  // Standard Hong Kong tong lau upper residential floor bay (openings, sills, grilles, AC boxes, balcony recesses)
  function buildUpperBays(e,u0,u1,yBot,yTop,wallMat,trimMat,opts={}){
    const span=u1-u0,nBays=opts.bays||Math.max(1,Math.round(span/3.4));
    const bw=span/nBays,h=yTop-yBot;
    const isRear=Boolean(opts.rear);
    const hasBalc=Boolean(opts.balcony)&&!isRear;
    const seed0=opts.seed||1;

    // Continuous floor slab string course / drip eyebrow
    if(!isRear){
      e.panel(body,trimMat, (u0+u1)/2, yBot+0.08, hasBalc?0.24:0.14, span+0.06, 0.16, hasBalc?0.52:0.28);
    }
    for(let i=0;i<nBays;i++){
      const uc=u0+(i+0.5)*bw;
      const winW=isRear?Math.min(1.45,bw*0.48):Math.min(bw-0.46,2.85);
      const winH=isRear?1.25:1.58;
      const yWin=yBot+(hasBalc?1.08:0.98);
      const wt=hasBalc?0.02:0.0;

      // Balcony solid apron parapet or vertical mullion piers
      if(hasBalc){
        e.panel(body,wallMat,uc,yBot+0.56,0.12,bw-0.12,0.92,0.22);
        e.panel(body,trimMat,uc,yBot+1.03,0.16,bw-0.08,0.08,0.28);
        e.panel(body,wallMat,u0+i*bw,yBot+h/2,0.08,0.34,h,0.28);
        if(i===nBays-1)e.panel(body,wallMat,u1,yBot+h/2,0.08,0.34,h,0.28);
      }

      // Window opening (proud of wall face so never buried!)
      const yc=yWin+winH/2;
      const lit=(Math.abs(Math.sin(seed0*17.3+i*5.1+yBot*2.7))>0.62)&&!isRear;
      e.panel(body,winGlass,uc,yc,wt+0.03,winW,winH,0.04);
      if(lit&&!far){
        nightWindows.push({e,uc,yc,t:wt+0.055,w:winW-0.12,h:winH-0.12});
      }
      // Window frame & sill
      e.panel(body,darkSteel,uc,yWin+winH+0.03,wt+0.055,winW+0.08,0.06,0.08);
      e.panel(body,trimMat,uc,yWin-0.04,wt+0.09,winW+0.14,0.08,0.18);
      if(!far){
        for(const s of [-1,1]) e.panel(body,darkSteel,uc+s*(winW/2-0.02),yc,wt+0.055,0.05,winH,0.07);
        const panes=isRear?2:(winW>2.1?4:3);
        for(let p=1;p<panes;p++) e.panel(body,darkSteel,uc-winW/2+winW*p/panes,yc,wt+0.055,0.04,winH,0.06);
        e.panel(body,darkSteel,uc,yc+0.16,wt+0.055,winW,0.04,0.06);
        // Authentic Mong Kok window AC unit & exterior drying rack on alternating bays!
        const hash=Math.abs(Math.sin(seed0*31.7+i*11.3+yBot*4.1));
        if(hash>0.32){
          const acSide=(hash>0.64?1:-1)*(winW*0.28);
          const acY=isRear?(yWin+0.26):(yWin+winH-0.24);
          e.panel(body,acWhite,uc+acSide,acY,wt+0.26,0.58,0.38,0.44);
          e.panel(body,darkSteel,uc+acSide,acY,wt+0.485,0.46,0.28,0.02);
        }
        if(!isRear&&hash<0.45){
          // Projecting galvanized steel drying rack bar
          e.panel(body,galvSteel,uc,yWin-0.10,wt+0.44,winW*0.72,0.03,0.03);
          for(const s of [-1,1]) e.panel(body,galvSteel,uc+s*(winW*0.34),yWin-0.10,wt+0.24,0.03,0.03,0.42);
        }
      }else{
        e.panel(body,darkSteel,uc,yc,wt+0.055,winW,0.05,0.05);
      }
    }
  }

  // Helper: build a standard mid-century Mong Kok composite tenement block (with recessed G/F aquarium shops!)
  function buildTenementBlock(cfg){
    const {
      x0,x1,z0,z1,floors,gfH,flH,wallMat,trimMat,side,shops,seed,
      lightwellZ=null,rearNotch=null,roofHut=true,bldgSign=null
    }=cfg;
    const totalH=gfH+(floors-1)*flH;
    const paraH=1.05;
    const wX=x1-x0,lZ=z1-z0;
    const midX=(x0+x1)/2,midZ=(z0+z1)/2;
    const shopDep=3.40;

    // 1. G/F Solid Rear Core (set back 3.40 m from Tung Choi St frontage so shops are truly open & recessed!)
    if(side==="W"){
      // Front faces East (+X at x1), rear is x0
      const coreX1=x1-shopDep;
      box(body,wallMat,(x0+coreX1)/2,gfH/2,midZ,coreX1-x0,gfH,lZ);
      // Upper floors full footprint (overhanging recessed G/F shops!)
      if(lightwellZ){
        const [lw0,lw1]=lightwellZ;
        // South wing + North wing + recessed rear connector around front lightwell (Wing Ying Building!)
        box(body,wallMat,midX,gfH+(totalH-gfH)/2,(z0+lw0)/2,wX,totalH-gfH,lw0-z0);
        box(body,wallMat,midX,gfH+(totalH-gfH)/2,(lw1+z1)/2,wX,totalH-gfH,z1-lw1);
        const backX1=x1-5.8;
        box(body,wallMat,(x0+backX1)/2,gfH+(totalH-gfH)/2,(lw0+lw1)/2,backX1-x0,totalH-gfH,lw1-lw0);
      }else{
        box(body,wallMat,midX,gfH+(totalH-gfH)/2,midZ,wX,totalH-gfH,lZ);
      }
    }else{
      // Front faces West (-X at x0), rear is x1
      const coreX0=x0+shopDep;
      box(body,wallMat,(coreX0+x1)/2,gfH/2,midZ,x1-coreX0,gfH,lZ);
      box(body,wallMat,midX,gfH+(totalH-gfH)/2,midZ,wX,totalH-gfH,lZ);
    }

    // 2. Street-facing edge along Tung Choi Street (+t points into the street!)
    const frontE=side==="W"?edge([x1,z1],[x1,z0]):edge([x0,z0],[x0,z1]);
    const backE=side==="W"?edge([x0,z0],[x0,z1]):edge([x1,z1],[x1,z0]);
    const southE=edge([x0,z1],[x1,z1]);
    const northE=edge([x1,z0],[x0,z0]);

    // Ground-floor recessed aquarium shopfronts
    const nShops=shops.length;
    const bayW=frontE.w/nShops;
    for(let s=0;s<nShops;s++){
      const uc=-frontE.w/2+(s+0.5)*bayW;
      buildAquariumShop(frontE,uc,bayW,gfH,{...shops[s],pierMat:wallMat,side});
    }

    // Permanent building name sign & projecting HK signboards registered along street face
    if(bldgSign) signSpecs.push({e:frontE,...bldgSign,gfH});

    // Upper floor front facade bays
    for(let f=1;f<floors;f++){
      const yb=gfH+(f-1)*flH,yt=yb+flH;
      if(lightwellZ&&side==="W"){
        // Split front facade around central 2.2 m lightwell slit
        const uLw0=midZ-lightwellZ[1],uLw1=midZ-lightwellZ[0];
        buildUpperBays(frontE,-frontE.w/2+0.3,uLw0-0.15,yb,yt,wallMat,trimMat,{bays:2,balcony:true,seed:seed+f*3});
        buildUpperBays(frontE,uLw1+0.15,frontE.w/2-0.3,yb,yt,wallMat,trimMat,{bays:2,balcony:true,seed:seed+f*7});
      }else{
        buildUpperBays(frontE,-frontE.w/2+0.25,frontE.w/2-0.25,yb,yt,wallMat,trimMat,{bays:Math.max(2,Math.round(frontE.w/3.2)),balcony:true,seed:seed+f*5});
      }
      // Rear & lane-side windows (so zero blank back/side walls!)
      buildUpperBays(backE,-backE.w/2+0.6,backE.w/2-0.6,yb,yt,wallMat,darkConcrete,{bays:Math.max(2,Math.round(backE.w/4.2)),rear:true,seed:seed+f*11});
      if(cfg.openSouth){
        buildUpperBays(southE,-southE.w/2+1.2,southE.w/2-1.2,yb,yt,wallMat,darkConcrete,{bays:3,rear:true,seed:seed+f*13});
      }
      if(cfg.openNorth){
        buildUpperBays(northE,-northE.w/2+1.2,northE.w/2-1.2,yb,yt,wallMat,darkConcrete,{bays:3,rear:true,seed:seed+f*17});
      }
    }

    // Rear notch / concrete drainage pipes on back alley
    if(!far){
      for(const uPipe of [-backE.w*0.32,backE.w*0.32]){
        const p=backE.pt(uPipe,totalH/2,0.08);
        tube(body,galvSteel,p[0],p[1],p[2],0.06,totalH-0.4,0.06,8);
      }
    }

    // 3. Rooftop deck, perimeter parapet walls & rooftop water-tank / stair penthouse
    box(roof,roofDeck,midX,totalH+0.06,midZ,wX-0.3,0.12,lZ-0.3);
    frontE.panel(roof,wallMat,0,totalH+paraH/2,-0.16,frontE.w,paraH,0.32);
    frontE.panel(roof,trimMat,0,totalH+paraH+0.05,-0.14,frontE.w+0.12,0.12,0.40);
    backE.panel(roof,darkConcrete,0,totalH+paraH/2,-0.16,backE.w,paraH,0.32);
    southE.panel(roof,darkConcrete,0,totalH+paraH/2,-0.16,southE.w,paraH,0.32);
    northE.panel(roof,darkConcrete,0,totalH+paraH/2,-0.16,northE.w,paraH,0.32);
    if(roofHut){
      const hx=side==="W"?(x0+wX*0.36):(x1-wX*0.36);
      const hw=Math.min(4.8,wX*0.34),hl=Math.min(4.6,lZ*0.42);
      box(roof,roofTank,hx,totalH+1.45,midZ,hw,2.9,hl);
      box(roof,darkConcrete,hx,totalH+2.95,midZ,hw+0.24,0.14,hl+0.24);
      // Secondary concrete water cistern tank
      box(roof,roofTank,hx+(side==="W"?2.2:-2.2),totalH+1.05,midZ+(lZ>12?3.2:0),2.1,2.1,2.2);
    }
  }

  // ============================================================================
  // WEST SIDE ROW (x = -9.00 m facing East onto Tung Choi St)
  // ============================================================================

  // W1. 49 BUTE STREET / 175A TUNG CHOI STREET (1960 Streamline Moderne 6-Storey Rounded Corner Tong Lau!)
  // Verified from 16_bute_corner_2018.jpg, 15_goldfish_shop_2017.jpg & OSM way/388818440
  {
    const x0=-14.70,x1=-9.00,z0=6.52,z1=25.08;
    const R=2.25,cx=x1-R,cz=z1-R; // corner arc center = (-11.25, 22.83)
    const gfH=3.70,mH=3.05,flH=3.15; // G/F 0..3.70, 1/F mezz 3.70..6.75, 2/F..5/F 6.75..19.35, roof 19.65
    const totalH=19.40;

    // Recessed G/F core (keeps Tung Choi St side 175A shops recessed 3.40 m & Bute St corner/south shop recessed 1.4 m!)
    box(body,pinkTong,-13.60,gfH/2,14.65,2.20,gfH,16.26);
    box(body,pinkTong,-13.30,gfH/2,22.90,2.80,gfH,1.80);

    // G/F SE Rounded Corner Shopfront + recessed Bute St G/F shop bay (verified 16_bute_corner_2018.jpg!)
    const mosaicPier=mat(0x7c6a5a,.76,.08);
    curvedBand(base,shopWall,cx,cz,0,1.22,0,gfH,0,pi/2,10);
    curvedBand(base,warmShop,cx,cz,1.24,1.30,0.22,2.72,0.10,pi/2-0.10,10);
    // Curved dark bronze transom & doorway framing around the recessed corner entrance
    curvedBand(base,darkSteel,cx,cz,1.60,1.76,2.68,3.26,0.06,pi/2-0.06,10);
    curvedBand(base,darkSteel,cx,cz,1.60,1.72,0.02,0.22,0.08,pi/2-0.08,8);
    for(const a of [0.28,0.58,0.98,1.28]){
      tube(base,darkSteel,cx+1.66*Math.cos(a),1.45,cz+1.66*Math.sin(a),0.036,2.70,0.036,6);
    }
    curvedBand(base,fluoroTube,cx,cz,1.50,1.58,2.62,2.68,0.12,pi/2-0.12,8);
    // Two mosaic-clad curved structural corner piers framing the corner entrance
    for(const a of [0.06,pi/2-0.06]){
      const px=cx+2.06*Math.cos(a),pz=cz+2.06*Math.sin(a);
      box(base,mosaicPier,px,gfH/2,pz,0.62,gfH,0.62,0);
    }
    // Bute St south-facing recessed G/F shop bay of 49 Bute St (framed glazing, doorway & fascia!)
    const w1SouthGF=edge([x0,z1],[cx,z1]);
    w1SouthGF.panel(base,mosaicPier,-w1SouthGF.w/2+0.26,gfH/2,-0.55,0.52,gfH,1.15);
    w1SouthGF.panel(base,shopWall,0.16,gfH/2,-1.18,w1SouthGF.w-0.64,gfH,0.22);
    w1SouthGF.panel(base,pinkTong,0.16,3.38,-0.55,w1SouthGF.w-0.52,0.64,1.15);
    w1SouthGF.panel(ground,shopFloor,0.16,0.12,-0.58,w1SouthGF.w-0.52,0.16,1.25);
    buteShopSpecs.push({e:w1SouthGF,uc:0.16,w:w1SouthGF.w-0.70,gfH,name:"北京同仁堂",en:"BEIJING TONG REN TANG",theme:0,dep:1.05});

    // G/F 175A Tung Choi Street aquarium shopfronts (z = +6.52 .. +22.40, 3 bays + 49 Bute St staircase portal!)
    // Permanent shop signs verified from 15_goldfish_shop_2017.jpg (恆輝水族 175A, 金湖水族 175B) & 29_bute_173_sign_2012.jpg
    const w1East=edge([x1,22.40],[x1,z0]); // 15.88 m facing East (+X) onto Tung Choi St
    const w1Shops=[
      {name:"恆輝水族",en:"HANG FAI AQUARIUM",addr:"通菜街175A地下",theme:0,awning:0,hasStairLeft:true,fasciaColor:whitePaint},
      {name:"金湖水族",en:"KAM WU AQUARIUM",addr:"通菜街175B地下",theme:2,awning:1,fasciaColor:mat(0xdff2f0,.55,.04)},
      {name:"水族天地",en:"AQUA WORLD",addr:"通菜街175C地下",theme:1,awning:2,fasciaColor:mat(0xf5e598,.55,.04)},
    ];
    const bw1=w1East.w/3;
    for(let i=0;i<3;i++) buildAquariumShop(w1East,-w1East.w/2+(i+0.5)*bw1,bw1,gfH,{...w1Shops[i],pierMat:pinkTong,side:"W"});

    // 1/F Curved Commercial Mezzanine (y = 3.70..6.75: iconic continuous white curved fascia + wrap showcase glass!)
    // Verified 16_bute_corner_2018.jpg: 1/F glass wraps seamlessly along Bute St & Tung Choi St!
    box(body,pinkTrim,-11.08,gfH+0.42,14.68,4.16,0.84,16.30);
    box(body,pinkTrim,-13.00,gfH+0.42,23.95,3.44,0.84,2.34);
    curvedBand(body,pinkTrim,cx,cz,1.88,2.38,gfH,gfH+0.88,0,pi/2,16);
    // 1/F recessed curved glass showcase (warm lit interior + curved steel mullions!)
    curvedBand(body,warmShop,cx,cz,0,1.82,gfH+0.88,gfH+mH-0.18,0,pi/2,12);
    curvedBand(body,shopGlass,cx,cz,1.92,1.98,gfH+0.88,gfH+mH-0.16,0,pi/2,14);
    for(const a of [0.32,0.78,1.25]) tube(body,darkSteel,cx+2.01*Math.cos(a),gfH+1.88,cz+2.01*Math.sin(a),0.028,1.95,0.028,6);
    curvedBand(body,pinkTrim,cx,cz,1.85,2.36,gfH+mH-0.18,gfH+mH+0.02,0,pi/2,16);
    // 1/F straight continuation along Tung Choi St & Bute St (with full wrap-around Bute St showcase glass!)
    box(body,pinkTong,-11.20,gfH+mH/2,14.68,3.90,mH,16.30);
    box(body,pinkTong,-13.00,gfH+mH/2,23.60,3.40,mH,1.60);
    w1SouthGF.panel(body,shopGlass,0.08,gfH+1.88,-0.10,w1SouthGF.w-0.24,1.92,0.06);
    w1SouthGF.panel(body,darkSteel,0.08,gfH+1.88,-0.04,0.05,1.92,0.06);
    w1SouthGF.panel(body,pinkTrim,0.0,gfH+mH-0.08,0.08,w1SouthGF.w+0.12,0.20,0.44);
    buildUpperBays(edge([x1,22.80],[x1,z0]),-7.8,7.8,gfH+0.85,gfH+mH,pinkTong,pinkTrim,{bays:4,balcony:false,seed:41});
    // West flank windows on 49 Bute St rear wall (x=-13.15) so zero blank side walls
    const w1West=edge([-13.15,z0],[-13.15,21.16]);
    for(let f=0;f<4;f++) buildUpperBays(w1West,-w1West.w/2+0.8,w1West.w/2-0.8,gfH+mH+f*flH,gfH+mH+(f+1)*flH,pinkTong,darkConcrete,{bays:3,rear:true,seed:191+f*3});

    // 2/F–5/F Streamline Moderne Curved Corner Tong Lau (y = 6.75 .. 19.35 m, 4 upper floors!)
    box(body,pinkTong,-11.08,(gfH+mH+totalH)/2,14.68,4.16,totalH-gfH-mH,16.32);
    box(body,pinkTong,-12.98,(gfH+mH+totalH)/2,23.95,3.44,totalH-gfH-mH,2.26);
    // Recessed curved glass drum behind the 4 cantilevered balconies
    curvedBand(body,winGlass,cx,cz,1.92,2.04,gfH+mH,totalH,0,pi/2,16);
    curvedBand(body,pinkTong,cx,cz,0,1.92,gfH+mH,totalH,0,pi/2,12);

    const w1EastUp=edge([x1,22.83],[x1,z0]);
    const w1SouthUp=edge([x0,z1],[cx,z1]);
    const w1North=edge([x1,z0],[x0+1.55,z0]);
    for(let f=0;f<4;f++){
      const yb=gfH+mH+f*flH,yt=yb+flH;
      if(far){
        curvedBand(body,pinkTong,cx,cz,2.04,2.35,yb,yb+1.20,0,pi/2,12);
        curvedBand(body,pinkTrim,cx,cz,2.04,2.52,yt-0.18,yt,0,pi/2,12);
      }else{
        // Attach Blender sculpted Streamline Moderne curved balcony tier (gfCornerBalcony)!
        cornerBalconies.push({cx,y:yb,cz,r:0,mat:f===3?pinkTrim:pinkTong});
      }
      buildUpperBays(w1EastUp,-w1EastUp.w/2+0.3,w1EastUp.w/2-0.3,yb,yt,pinkTong,pinkTrim,{bays:4,balcony:true,seed:101+f*7});
      buildUpperBays(w1SouthUp,-w1SouthUp.w/2+0.2,w1SouthUp.w/2-0.2,yb,yt,pinkTong,pinkTrim,{bays:1,balcony:true,seed:141+f*5});
      buildUpperBays(w1North,-w1North.w/2+0.4,w1North.w/2-0.4,yb,yt,pinkTong,darkConcrete,{bays:1,rear:true,seed:181+f*3});
    }
    // Curved Streamline Moderne top cornice, roof deck & south strip parapet (complete roof envelope!)
    curvedBand(roof,pinkTrim,cx,cz,0,2.42,totalH,totalH+0.34,0,pi/2,16);
    curvedBand(roof,pinkTong,cx,cz,1.95,2.28,totalH+0.34,totalH+1.05,0,pi/2,16);
    box(roof,roofDeck,-11.15,totalH+0.12,14.70,4.0,0.24,16.2);
    box(roof,roofDeck,-12.98,totalH+0.12,23.95,3.40,0.24,2.16);
    box(roof,pinkTong,-9.16,totalH+0.68,14.68,0.32,1.02,16.3);
    box(roof,darkConcrete,-13.0,totalH+0.68,14.68,0.32,1.02,16.3);
    box(roof,pinkTong,-12.98,totalH+0.68,24.92,3.44,1.02,0.32);
    box(roof,pinkTrim,-12.98,totalH+1.16,24.94,3.50,0.10,0.40);
    box(roof,darkConcrete,-14.54,totalH+0.68,23.95,0.32,1.02,2.24);
    box(roof,roofTank,-11.5,totalH+1.35,10.5,2.6,2.4,3.4);
  }

  // W0. 45–47 BUTE STREET (1960s 6-Storey Warm Peach-Cream Tong Lau, immediately west of 49 Bute St!)
  // Verified from 16_bute_corner_2018.jpg & OSM way/388818446
  {
    const x0=-26.10,x1=-14.70,z0=6.12,z1=25.08;
    const gfH=3.70,flH=3.14,floors=6,totalH=gfH+5*flH;
    // G/F set back 1.25 m from Bute St for genuinely recessed framed shopfronts; upper floors full depth!
    box(body,peachWall,(x0+x1)/2,gfH/2,20.88,x1-x0,gfH,5.92);
    box(body,peachWall,(x0+x1)/2,gfH+(totalH-gfH)/2,21.50,x1-x0,totalH-gfH,7.16);
    box(body,peachWall,-20.42,totalH/2,12.02,4.82,totalH,11.80);
    // Bute Street recessed framed ground-floor shops (doorways, glazing mullions, fascias & striped awnings!)
    const w0South=edge([x0,z1],[x1,z1]);
    const w0ButeNames=[
      {name:"明昇找換店",en:"MING SHING EXCHANGE",theme:1},
      {name:"金華冰廳",en:"KAM WAH CAFE",theme:0},
      {name:"金華餅店",en:"KAM WAH BAKERY",theme:2},
    ];
    for(let i=0;i<3;i++){
      const bw=w0South.w/3,uc=-w0South.w/2+(i+0.5)*bw;
      for(const s of [-1,1]) w0South.panel(body,peachWall,uc+s*(bw/2),gfH/2,-0.62,0.36,gfH,1.24);
      w0South.panel(body,peachWall,uc,3.38,-0.62,bw,0.64,1.24);
      w0South.panel(ground,shopFloor,uc,0.12,-0.62,bw,0.16,1.30);
      w0South.panel(base,awningMats[(i+2)%5],uc,3.04,0.68,bw-0.14,0.10,1.22);
      buteShopSpecs.push({e:w0South,uc,w:bw-0.42,gfH,dep:1.12,...w0ButeNames[i]});
    }
    // Bute St projecting vintage signboards verified from 16_bute_corner_2018.jpg (金華冰廳 & 金城賓館!)
    signSpecs.push({e:w0South,u:2.6,y:5.6,title:"金華冰廳",sub:"KAM WAH CAFE",theme:1,proj:2.2});
    signSpecs.push({e:w0South,u:-2.2,y:6.8,title:"金城賓館",sub:"KAM SHING HOTEL",theme:2,proj:2.2});
    const w0West=edge([x0,17.92],[x0,z1]);
    const w0WestRear=edge([-22.84,6.12],[-22.84,17.48]);
    const w0North=edge([-18.0,6.12],[-22.84,6.12]);
    for(let f=1;f<floors;f++){
      const yb=gfH+(f-1)*flH,yt=yb+flH;
      buildUpperBays(w0South,-w0South.w/2+0.3,w0South.w/2-0.3,yb,yt,peachWall,pinkTrim,{bays:4,balcony:true,seed:201+f*7});
      buildUpperBays(w0West,-w0West.w/2+0.5,w0West.w/2-0.5,yb,yt,peachWall,darkConcrete,{bays:2,rear:true,seed:221+f*3});
      buildUpperBays(w0WestRear,-w0WestRear.w/2+0.6,w0WestRear.w/2-0.6,yb,yt,peachWall,darkConcrete,{bays:3,rear:true,seed:231+f*9});
      buildUpperBays(w0North,-w0North.w/2+0.4,w0North.w/2-0.4,yb,yt,peachWall,darkConcrete,{bays:2,rear:true,seed:241+f*5});
    }
    // Complete roof deck & perimeter parapets on BOTH main front block AND rear narrow wing!
    box(roof,roofDeck,(x0+x1)/2,totalH+0.06,21.50,x1-x0-0.3,0.12,6.9);
    w0South.panel(roof,peachWall,0,totalH+0.52,-0.16,w0South.w,1.04,0.32);
    w0South.panel(roof,pinkTrim,0,totalH+1.08,-0.14,w0South.w+0.10,0.12,0.40);
    w0West.panel(roof,darkConcrete,0,totalH+0.52,-0.16,w0West.w,1.04,0.32);
    box(roof,darkConcrete,-24.45,totalH+0.52,18.08,3.30,1.04,0.32);
    box(roof,darkConcrete,-16.35,totalH+0.52,18.08,3.30,1.04,0.32);
    // Rear narrow wing roof deck + perimeter parapets (fixes naked peach slab on roof plan!)
    box(roof,roofDeck,-20.42,totalH+0.06,12.02,4.46,0.12,11.60);
    box(roof,darkConcrete,-22.68,totalH+0.52,12.02,0.30,1.04,11.80);
    box(roof,darkConcrete,-18.16,totalH+0.52,12.02,0.30,1.04,11.80);
    box(roof,darkConcrete,-20.42,totalH+0.52,6.28,4.82,1.04,0.30);
    box(roof,roofTank,-20.4,totalH+1.25,19.8,3.6,2.5,3.2);
  }

  // W2. 177–179 TUNG CHOI STREET (8-Storey Cream-Grey Composite Tenement, OSM way/388818455)
  buildTenementBlock({
    x0:-24.07,x1:-9.03,z0:-6.82,z1:2.33,floors:8,gfH:3.75,flH:3.04,
    wallMat:creamWall,trimMat:pinkTrim,side:"W",seed:301,openSouth:true,
    shops:[
      {name:"創興水族",en:"CHONG HING AQUARIUM",addr:"通菜街177號地下",theme:1,awning:3,fasciaColor:mat(0xeef5ff,.55,.04)},
      {name:"海霸水族",en:"HOI BA AQUARIUM",addr:"通菜街179號地下",theme:0,awning:4,fasciaColor:mat(0xfff0d4,.55,.04)},
    ],
    bldgSign:{u:-0.2,y:5.5,title:"創興水族",sub:"CHONG HING AQUA",theme:1,proj:2.2}
  });

  // W3. 榮英樓 WING YING BUILDING (181–187 Tung Choi St, 1970, 10-Storey Sage-Cream with Central Lightwell!)
  // OSM way/388818475
  buildTenementBlock({
    x0:-24.54,x1:-9.05,z0:-25.11,z1:-6.81,floors:10,gfH:3.80,flH:3.02,
    wallMat:sageWall,trimMat:pinkTrim,side:"W",seed:401,openNorth:true,
    lightwellZ:[-17.06,-14.86],
    shops:[
      {name:"海洋物語",en:"CG OCEAN STORY",addr:"通菜街181號地下",theme:0,awning:1,fasciaColor:mat(0xd9f5ee,.55,.04)},
      {name:"水族物語",en:"AQUARIUM STORY",addr:"通菜街183號地下",theme:3,awning:0,fasciaColor:mat(0xfff6dc,.55,.04)},
      {name:"富麗水族",en:"FU LAI AQUARIUM",addr:"通菜街185號地下",theme:2,awning:2,fasciaColor:mat(0xe4f2ff,.55,.04)},
      {name:"雷強水族",en:"LUI KEUNG AQUA",addr:"通菜街187號地下",theme:1,awning:3,fasciaColor:mat(0xe9f7df,.55,.04)},
    ],
    bldgSign:{u:3.4,y:6.2,title:"海洋物語",sub:"CG OCEAN STORY",theme:0,proj:2.2,bldgPlaque:"榮英樓 WING YING BLDG"}
  });

  // ============================================================================
  // EAST SIDE ROW (x = +8.95 m facing West onto Tung Choi St)
  // ============================================================================

  // E1. 明發大廈 MING FAT MANSION (51–55 Bute St / 156–158 Tung Choi St, 1959, 11 Storeys, SW Rounded Corner!)
  // Verified from OSM way/388818457 & LandsD Z20 orthophoto
  {
    const x0=8.96,x1=23.52,z0=5.32,z1=25.12;
    const R=2.25,cx=x0+R,cz=z1-R; // SW corner arc center = (+11.21, +22.87)
    const gfH=3.80,mH=3.05,flH=3.00,floors=11; // G/F + 1/F + 9 upper floors -> totalH = 33.85 m
    const totalH=gfH+mH+(floors-2)*flH;

    // G/F Recessed core (set back 3.40 m from Tung Choi St x0=8.96 & 1.25 m from Bute St z1=25.12!)
    box(body,ochreWall,17.94,gfH/2,14.60,11.16,gfH,18.55);

    // G/F SW Rounded Corner Shopfront (mirroring 49 Bute St across the intersection!)
    curvedBand(base,shopWall,cx,cz,0,1.25,0,gfH,pi/2,pi,10);
    curvedBand(base,tankAqua,cx,cz,1.28,1.35,0.35,2.68,pi/2+0.10,pi-0.10,10);
    curvedBand(base,darkSteel,cx,cz,1.60,1.76,2.70,3.26,pi/2+0.06,pi-0.06,10);
    for(const a of [pi/2+0.28,pi/2+0.78,pi-0.28]){
      tube(base,darkSteel,cx+1.66*Math.cos(a),1.45,cz+1.66*Math.sin(a),0.036,2.70,0.036,6);
    }
    for(const a of [pi/2+0.08,pi-0.08]){
      box(base,ochreAccent,cx+2.06*Math.cos(a),gfH/2,cz+2.06*Math.sin(a),0.62,gfH,0.62);
    }

    // G/F West frontage along Tung Choi St (z = +5.32 .. +22.50, 4 glowing aquarium shop bays!)
    const e1West=edge([x0,z0],[x0,22.50]);
    const e1Shops=[
      {name:"美人魚錦鯉中心",en:"MERMAID KOI CENTRE",addr:"通菜街158A地下",theme:3,awning:0,fasciaColor:mat(0xe0ecff,.55,.04)},
      {name:"賞魚軒",en:"FISH VIEW AQUARIUM",addr:"通菜街158B地下",theme:0,awning:2,fasciaColor:mat(0xfff1d6,.55,.04)},
      {name:"海港錦鯉中心",en:"HARBOUR KOI CENTRE",addr:"通菜街156A地下",theme:1,awning:1,fasciaColor:mat(0xdaf6f0,.55,.04)},
      {name:"卡一水族批發",en:"KAI YAT AQUARIUM",addr:"通菜街156B地下",theme:2,awning:4,fasciaColor:mat(0xf2f7db,.55,.04)},
    ];
    const bwe=e1West.w/4;
    for(let i=0;i<4;i++) buildAquariumShop(e1West,-e1West.w/2+(i+0.5)*bwe,bwe,gfH,{...e1Shops[i],pierMat:ochreWall,side:"E"});
    signSpecs.push({e:e1West,u:1.5,y:5.8,title:"美人魚錦鯉",sub:"MERMAID KOI",theme:0,proj:2.2,bldgPlaque:"明發大廈 MING FAT MANSION"});
    signSpecs.push({e:e1West,u:-4.2,y:6.6,title:"卡一水族",sub:"KAI YAT AQUA",theme:1,proj:2.2});

    // Bute Street South recessed framed ground shops on Ming Fat Mansion (x = 11.21 .. 23.52)
    const e1South=edge([cx,z1],[x1,z1]);
    const e1ButeNames=[
      {name:"三英大藥行",en:"SAM YING MEDICINE CO.",theme:2},
      {name:"香港冰室",en:"HONG KONG CAFE",theme:1},
      {name:"水族天地",en:"AQUA WORLD SUPPLIES",theme:3},
    ];
    for(let i=0;i<3;i++){
      const bw=e1South.w/3,uc=-e1South.w/2+(i+0.5)*bw;
      for(const s of [-1,1]) e1South.panel(body,ochreWall,uc+s*(bw/2),gfH/2,-0.62,0.38,gfH,1.24);
      e1South.panel(body,ochreWall,uc,3.44,-0.62,bw,0.72,1.24);
      e1South.panel(ground,shopFloor,uc,0.12,-0.62,bw,0.16,1.30);
      buteShopSpecs.push({e:e1South,uc,w:bw-0.44,gfH,dep:1.12,...e1ButeNames[i]});
    }

    // 1/F–10/F Upper Structural Massing (clear of SW corner quadrant!)
    box(body,ochreWall,17.36,(gfH+totalH)/2,15.22,12.30,totalH-gfH,19.80);
    box(body,ochreWall,10.08,(gfH+totalH)/2,14.10,2.25,totalH-gfH,17.55);
    // Curved SW corner drum (1/F fascia + upper curved glass drum)
    curvedBand(body,ochreAccent,cx,cz,1.88,2.38,gfH,gfH+0.88,pi/2,pi,16);
    curvedBand(body,shopGlass,cx,cz,1.90,1.98,gfH+0.88,gfH+mH-0.16,pi/2,pi,14);
    curvedBand(body,ochreWall,cx,cz,0,1.90,gfH,totalH,pi/2,pi,12);
    curvedBand(body,winGlass,cx,cz,1.92,2.04,gfH+mH,totalH,pi/2,pi,14);

    const e1WestUp=edge([x0,z0],[x0,cz]);
    const e1EastBack=edge([x1,z1],[x1,z0]);
    const e1NorthLane=edge([x1,z0],[x0,z0]);
    buildUpperBays(e1WestUp,-e1WestUp.w/2+0.3,e1WestUp.w/2-0.3,gfH+0.85,gfH+mH,ochreWall,ochreAccent,{bays:5,balcony:false,seed:501});
    buildUpperBays(e1South,-e1South.w/2+0.3,e1South.w/2-0.3,gfH+0.85,gfH+mH,ochreWall,ochreAccent,{bays:4,balcony:false,seed:505});

    for(let f=0;f<floors-2;f++){
      const yb=gfH+mH+f*flH,yt=yb+flH;
      if(far){
        curvedBand(body,ochreWall,cx,cz,2.04,2.34,yb,yb+1.16,pi/2,pi,10);
        curvedBand(body,ochreAccent,cx,cz,2.04,2.48,yt-0.16,yt,pi/2,pi,10);
      }else{
        // Mirrored SW corner balcony via -pi/2 Y rotation (zero negative scale!)
        cornerBalconies.push({cx,y:yb,cz,r:-pi/2,mat:f%3===0?ochreAccent:ochreWall,sy:flH/3.15});
      }
      buildUpperBays(e1WestUp,-e1WestUp.w/2+0.3,e1WestUp.w/2-0.3,yb,yt,ochreWall,ochreAccent,{bays:5,balcony:true,seed:510+f*7});
      buildUpperBays(e1South,-e1South.w/2+0.3,e1South.w/2-0.3,yb,yt,ochreWall,ochreAccent,{bays:4,balcony:true,seed:540+f*5});
      buildUpperBays(e1EastBack,-e1EastBack.w/2+0.8,e1EastBack.w/2-0.8,yb,yt,ochreWall,darkConcrete,{bays:4,rear:true,seed:570+f*3});
      buildUpperBays(e1NorthLane,-e1NorthLane.w/2+0.8,e1NorthLane.w/2-0.8,yb,yt,ochreWall,darkConcrete,{bays:3,rear:true,seed:590+f*11});
    }
    // Ming Fat Mansion roof parapet & twin rooftop structures
    curvedBand(roof,ochreAccent,cx,cz,0,2.38,totalH,totalH+0.32,pi/2,pi,14);
    curvedBand(roof,ochreWall,cx,cz,1.95,2.28,totalH+0.32,totalH+1.10,pi/2,pi,14);
    box(roof,roofDeck,17.2,totalH+0.08,15.2,12.0,0.16,19.4);
    e1WestUp.panel(roof,ochreWall,0,totalH+0.55,-0.16,e1WestUp.w,1.10,0.32);
    e1South.panel(roof,ochreWall,0,totalH+0.55,-0.16,e1South.w,1.10,0.32);
    e1EastBack.panel(roof,darkConcrete,0,totalH+0.55,-0.16,e1EastBack.w,1.10,0.32);
    e1NorthLane.panel(roof,darkConcrete,0,totalH+0.55,-0.16,e1NorthLane.w,1.10,0.32);
    box(roof,roofTank,18.2,totalH+1.55,14.5,5.2,3.1,6.4);
    box(roof,darkConcrete,18.2,totalH+3.15,14.5,5.5,0.16,6.7);
  }

  // E2. 160 TUNG CHOI STREET (6-Storey Narrow Single-Lot Butter-Yellow Tong Lau, OSM way/746310399)
  buildTenementBlock({
    x0:8.95,x1:23.97,z0:-2.59,z1:2.37,floors:6,gfH:3.72,flH:3.04,
    wallMat:butterWall,trimMat:pinkTrim,side:"E",seed:601,openSouth:true,
    shops:[
      {name:"台灣水族專門店",en:"TAIWAN AQUARIUM",addr:"通菜街160號地下",theme:0,awning:3,fasciaColor:mat(0xfff5d4,.55,.04)},
    ],
    bldgSign:{u:0.0,y:5.4,title:"台灣水族",sub:"TAIWAN AQUARIUM",theme:2,proj:2.2}
  });

  // E3. 國佳大廈 KWOK KAI BUILDING (162–164 Tung Choi St, 1965, 12-Storey Blue-Grey Terrazzo, OSM way/746310398)
  buildTenementBlock({
    x0:8.94,x1:23.54,z0:-12.48,z1:-2.59,floors:12,gfH:3.80,flH:2.96,
    wallMat:blueGreyWall,trimMat:ochreAccent,side:"E",seed:701,
    shops:[
      {name:"海景水族",en:"SEA VIEW AQUARIUM",addr:"通菜街162號地下",theme:2,awning:1,fasciaColor:mat(0xdcf5ec,.55,.04)},
      {name:"海港錦鯉",en:"HARBOUR KOI SHOP",addr:"通菜街164號地下",theme:1,awning:0,fasciaColor:mat(0xe0efff,.55,.04)},
    ],
    bldgSign:{u:0.2,y:6.4,title:"海景水族",sub:"SEA VIEW AQUA",theme:0,proj:2.2,bldgPlaque:"國佳大廈 KWOK KAI BLDG"}
  });

  // E4. 166–168 TUNG CHOI STREET (9-Storey Pale Rose-Terracotta Tenement, OSM way/746310400)
  buildTenementBlock({
    x0:8.91,x1:23.54,z0:-22.36,z1:-12.47,floors:9,gfH:3.76,flH:3.00,
    wallMat:roseWall,trimMat:pinkTrim,side:"E",seed:801,openNorth:true,
    shops:[
      {name:"魚樂水族",en:"AQUA FUN GOLDFISH",addr:"通菜街166號地下",theme:0,awning:2,fasciaColor:mat(0xfff0e2,.55,.04)},
      {name:"水族物語",en:"AQUA STORY SHOP",addr:"通菜街168號地下",theme:3,awning:4,fasciaColor:mat(0xe6f0ff,.55,.04)},
    ],
    bldgSign:{u:-0.4,y:5.6,title:"賞魚軒",sub:"FISH VIEW AQUA",theme:1,proj:2.2}
  });

  // ============================================================================
  // TIGHTLY BOUNDED STREETSCAPE & GROUND SLAB (goldfish_ground, scenery!)
  // Bounds strictly inside x in [-26.4, +24.2], z in [-25.4, +28.2]
  // ============================================================================
  // Continuous asphalt roadway along Tung Choi Street (x in [-5.85, +5.85]) + Bute St kerb margin
  box(ground,tarmac,0,-0.08,1.35,11.70,0.16,53.60);
  // Concrete base under buildings & rear service lanes (後巷!)
  box(ground,laneConc,-17.50,-0.06,0.00,17.40,0.14,50.80);
  box(ground,laneConc,16.40,-0.06,1.30,15.30,0.14,48.20);
  // Raised terracotta-red Hong Kong brick footpaths (West & East sidewalks + non-overlapping Bute St returns!)
  box(ground,brickWalk,-7.42,0.06,1.35,3.16,0.16,53.60);
  box(ground,brickWalk,7.40,0.06,1.35,3.14,0.16,53.60);
  box(ground,brickWalk,-17.60,0.06,26.62,17.20,0.16,3.06);
  box(ground,brickWalk,16.50,0.06,26.62,15.06,0.16,3.06);
  // Granite kerb strips along both sides of Tung Choi St & Bute St frontage
  for(const sx of [-5.84,5.84]) box(ground,kerbGrey,sx,0.08,1.35,0.20,0.18,53.60);
  box(ground,kerbGrey,-16.0,0.08,28.12,20.4,0.18,0.20);
  box(ground,kerbGrey,14.8,0.08,28.12,18.2,0.18,0.20);
  // Distant Bute St shopfront glow hints (close/details.js builds full recessed framed shops & fascias!)
  if(far){
    for(const bs of buteShopSpecs){
      bs.e.panel(base,warmShop,bs.uc,1.52,-bs.dep+0.12,bs.w-0.10,2.56,0.16);
      bs.e.panel(base,darkSteel,bs.uc,2.78,-0.06,bs.w,0.14,0.14);
    }
  }
  // Double yellow no-stopping lines along both kerbs of Tung Choi St (verified 04_tc_2025.jpg!)
  for(const sx of [-5.45,-5.22,5.22,5.45]){
    box(ground,yellowPaint,sx,0.012,0.20,0.10,0.015,50.6);
  }
  // Dashed center lane divider along Tung Choi St
  for(let zz=-22;zz<=22;zz+=5.5){
    box(ground,whitePaint,0,0.012,zz,0.14,0.015,2.6);
  }

  // Close-detail assembly (NEVER runs in distant "map"; identical in "mapExterior" and viewer!)
  const closeCtrl=far?null:window.goldfishDetails(kit,{
    pinkTong,pinkTrim,peachWall,creamWall,sageWall,ochreWall,ochreAccent,butterWall,
    blueGreyWall,roseWall,darkConcrete,roofDeck,roofTank,darkSteel,galvSteel,shutterGrey,
    shopWall,shopFloor,acWhite,winGlass,shopGlass,tarmac,brickWalk,kerbGrey,yellowPaint,
    whitePaint,tankAqua,tankCobalt,tankEmerald,tankViolet,fluoroTube,warmShop,fishOrange,
    bagPlastic,awningMats,shopSpecs,buteShopSpecs,signSpecs,cornerBalconies,nightWindows,atlas
  });

  const views={
    orbit:{target:[-1.0,14.8,1.5],theta:0.32,phi:1.08,span:58,frameWidth:98,mobile:{span:66,frameWidth:108}},
    corridor:{target:[-0.4,4.5,-6.0],theta:0.04,phi:1.54,distance:32.0,fieldOfView:52,mobile:{distance:38.0,fieldOfView:56}},
    corner:{target:[-13.2,9.4,20.2],theta:0.46,phi:1.45,distance:28.5,fieldOfView:52,mobile:{distance:34.5,fieldOfView:56}},
    shopfront:{target:[-10.1,1.72,15.8],theta:1.38,phi:1.56,distance:6.6,fieldOfView:54,mobile:{distance:7.8,fieldOfView:58}},
    eastside:{target:[9.6,3.2,8.0],theta:-1.18,phi:1.48,distance:13.8,fieldOfView:54,mobile:{distance:16.8,fieldOfView:58}},
    roofs:{target:[-1.0,15.0,0.0],theta:-0.52,phi:0.62,span:64,frameWidth:96,mobile:{span:72,frameWidth:106}},
    night:{target:[-0.5,4.2,-5.0],theta:0.06,phi:1.54,distance:30.5,fieldOfView:52,exposure:1.22,lightScale:[0.14,0.11,0.22],mobile:{distance:36.5,fieldOfView:56}}
  };

  const root=done(views);

  // Night view toggling (lowers daytime sky reflections per docs/architecture.md & lights up aquariums/signs!)
  root.userData.setPreviewView=view=>{
    const isNight=view==="night";
    hk.strength.value=isNight?0.15:1.0;
    tankAqua.emissiveIntensity=isNight?1.75:0.82;
    tankCobalt.emissiveIntensity=isNight?1.70:0.80;
    tankEmerald.emissiveIntensity=isNight?1.55:0.72;
    tankViolet.emissiveIntensity=isNight?1.65:0.76;
    fluoroTube.emissiveIntensity=isNight?2.20:1.15;
    warmShop.emissiveIntensity=isNight?1.35:0.62;
    fishOrange.emissiveIntensity=isNight?1.15:0.65;
    closeCtrl?.setNight(isNight);
  };

  return root;
};
