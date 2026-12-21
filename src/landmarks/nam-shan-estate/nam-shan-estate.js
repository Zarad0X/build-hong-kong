// Nam Shan Estate (南山邨), Shek Kip Mei — 1977 Hong Kong Housing Authority public housing estate.
// Footprints and elevations surveyed from LandsD CSDI Building WFS & OpenStreetMap (way/122268230).
// Local metres, datum y = 0.0 m === 10.8 mPD (Tai Hang Tung Road / shopping centre ground level).
// heading = 26°: +X ESE toward Tai Hang Tung Rd, +Z SSW toward Nam Shan Shopping Centre front pavilion.
window.buildNamShanEstate=(detail="studio")=>{
  const kit=window.makeLandmarkParts("nam-shan-estate",detail);
  const {T,hk,root,far,pi,mat,metal,glass,emit,box,tube,beam,face,slab,edge,tree,body,base,roof,ground,done}=kit;
  const rng=hk.rng(197704);

  // =========================================================================
  // 1. MATERIALS — Verified 2021–24 Nam Shan Estate pastel mint/sage/ice-blue palette
  // =========================================================================
  function mkTex(w,h,paint,repeat=false){
    const tx=hk.canvas(w,h,paint);
    if(repeat){tx.wrapS=tx.wrapT=T.RepeatWrapping;}
    return tx;
  }

  // Painted concrete stucco palette matching 2021–24 photos (Nam Lok, Nam Fung, Nam On, Nam Yiu, Nam Tai, Nam Ming)
  const iceBlue    = mat("#bfd9de",0.86,0.02); // Upper sky-mint / pastel ice-blue wall
  const mintWall   = mat("#9bd29b",0.86,0.02); // Signature pastel mint-green band
  const limeWall   = mat("#8bd05f",0.85,0.02); // Bright lime-mint mid band & retaining walls
  const sageWall   = mat("#6f9971",0.86,0.02); // Medium sage-green lower/mountain band
  const forestWall = mat("#24523b",0.84,0.03); // Dark forest-green lower band (Nam On / stair tower)
  const peachWall  = mat("#ebb37c",0.86,0.02); // Warm peach-apricot mountain mural band (Nam Fung S)
  const creamWall  = mat("#eae6dc",0.88,0.02); // Corridor interior walls & slab soffits
  const warmWhite  = mat("#dde3df",0.86,0.02); // Slab edges, concrete frames, octagonal pavilion plaster
  const terraBase  = mat("#945540",0.88,0.02); // Terracotta ground-floor plinth (Nam On / footbridges)
  const bridgeRib  = mat("#b9845d",0.85,0.03); // Footbridge warm terracotta ribbed parapet fascia
  const pebbleDado = mat("#7b807a",0.94,0.02); // Textured grey-sage pebble-dash corridor dado (3F–8F)
  const carparkBg  = mat("#90a1ae",0.86,0.03); // Multi-storey carpark blue-grey horizontal spandrels
  const carparkRed = mat("#9e4e3c",0.84,0.04); // Carpark SE stairwell terracotta-red louvers
  const roofDeck   = mat("#686c67",0.94,0.02); // Weathered concrete tower roofs
  const roofParap  = mat("#cfd7d3",0.88,0.02); // Tower roof parapet & machine room walls
  const courtDark  = mat("#434643",0.92,0.03); // Weathered dark concrete Market Roof Playground court
  const courtLine  = mat("#dcded8",0.82,0.02); // Crisp white painted court geometry lines
  const limeRib    = mat("#7cc254",0.78,0.08); // Bright lime-green corrugated market fascia & parapet
  const archGreen  = mat("#1e4b36",0.44,0.34); // Large climbing arch dark forest-green painted steel
  const archOchre  = mat("#d68d43",0.46,0.28); // Medium climbing arch warm ochre-orange painted steel
  const archWhite  = mat("#e8ece8",0.46,0.22); // Small climbing arch cream-white painted steel
  const tileEmerald= mat("#186c52",0.26,0.18); // Glazed emerald-green Chinese roof tiles (pavilion & dai pai dong)
  const canopyDark = mat("#36413e",0.64,0.22); // Dark metal-ribbed entrance canopy (南山商場 stair canopy)
  const awningGreen= mat("#216b52",0.82,0.04); // Dai pai dong cantilevered dark emerald canvas awning
  const railSilver = metal("#adb5b2",0.30);    // Tall silver tubular security fence & stainless handrails
  const railMint   = mat("#78ba55",0.54,0.24); // Corridor railing middle floors (6F–8F bright mint-green)
  const railSage   = mat("#607368",0.58,0.24); // Corridor railing lower floors (3F–5F dark sage-grey)
  const railPale   = mat("#c3d5d8",0.52,0.22); // Corridor railing upper floors (9F–11F pale ice-blue)
  const pipeGreen  = mat("#5f9c4f",0.52,0.24); // Slender vertical mint-green downpipes across canyon
  const darkMetal  = mat("#323a38",0.54,0.36); // Window grilles, shutters, lamp poles
  const lampGreen  = mat("#254a39",0.46,0.34); // Dark estate green swan-neck lamp posts & litter bins
  const winDark    = mat("#2c3837",0.42,0.18); // Recessed dark apartment interior behind balconies
  const winGlass   = glass("Win","#475f61",0.46,24,1.2);
  const shopGlass  = glass("Shop","#536a6c",0.36,6,0.6);
  const asphalt    = mat("#505352",0.94,0.02); // Tai Hang Tung Rd & Nam Shan Chuen Rd carriageway
  const sidewalk   = mat("#b9b2a4",0.92,0.02); // Concrete pavement & estate pathways
  const curbGrey   = mat("#8d8b84",0.90,0.02); // Street curbs & steps
  const grassMat   = mat("#5e8049",0.95,0.01); // Hillside slopes & garden beds
  const courtRed   = mat("#a65a49",0.90,0.02); // Central estate basketball court terracotta surface
  const courtBlue  = mat("#4a7788",0.90,0.02); // Central estate basketball court key / surround
  const yellowLine = mat("#e3b843",0.78,0.02); // Zebra crossing & tactile strips
  const puddleMat  = mat("#2d393a",0.06,0.72,{transparent:true,opacity:0.52,depthWrite:false}); // Post-rain sheen
  const nightCorr  = mat("#eef4e8",0.35,0.02,{emissive:"#fff3d4",emissiveIntensity:0.22}); // Corridor strip lights
  const nightLamp  = mat("#fff0c4",0.25,0.02,{emissive:"#ffbe5c",emissiveIntensity:0.35}); // Swan-neck sodium/LED bulbs
  const nightWarm  = mat("#3e5456",0.30,0.16,{emissive:"#ffcb7d",emissiveIntensity:0.0});  // Dark glass in day, warm glow at night
  const nightCool  = mat("#42585c",0.30,0.16,{emissive:"#a6dcf8",emissiveIntensity:0.0});  // Dark glass in day, cool glow at night
  const shopGlow   = mat("#d8c8aa",0.48,0.02,{emissive:"#ffd588",emissiveIntensity:0.25}); // Podium shopfronts & dai pai dong

  // Podium Level 1 terracotta-ochre quarry-tile paving texture (seen in 15_shopping_1.jpg & 21_market_1.jpg)
  const podiumTileMat=far?mat("#c7a285",0.90,0.02):mat("#d4b196",0.88,0.03,{map:mkTex(256,256,(g,W,H)=>{
    g.fillStyle="#b89275";g.fillRect(0,0,W,H);
    const cols=["#c9a487","#c29b7e","#cea98c","#bc9679","#c6a183"];
    for(let y=0;y<16;y++)for(let x=0;x<16;x++){
      g.fillStyle=cols[(x*7+y*13)%cols.length];
      g.fillRect(x*16+1,y*16+1,14,14);
    }
    g.fillStyle="rgba(68,54,44,0.22)";
    for(let i=0;i<16;i++){g.fillRect(i*16,0,1,H);g.fillRect(0,i*16,W,1);}
  },true)});
  if(podiumTileMat.map)podiumTileMat.map.repeat.set(16,12);

  // Market roof dark-green & slate-blue checkered rubber safety mat texture (06_playground_5.jpg & 31_playground_6.jpg)
  const rubberMat=far?mat("#385441",0.94,0.02):mat("#ffffff",0.94,0.02,{map:mkTex(256,256,(g,W,H)=>{
    g.fillStyle="#3a523e";g.fillRect(0,0,W,H);
    const n=10,s=W/n;
    for(let r=0;r<n;r++)for(let c=0;c<n;c++){
      const blue=(r>=1&&r<=n-2&&c>=1&&c<=n-2)&&((r+c)%2===0);
      g.fillStyle=blue?"#688496":"#3c5440";
      g.fillRect(c*s+1,r*s+1,s-2,s-2);
    }
    // Rubber EPDM speckle
    const pr=hk.rng(7711);
    for(let i=0;i<2200;i++){
      g.fillStyle=i%3===0?"rgba(220,230,222,0.16)":"rgba(20,28,22,0.18)";
      g.fillRect(pr()*W,pr()*H,2,2);
    }
  },false)});

  // Masonry subtle joint relief on close tiers
  hk.masonry(warmWhite,3.2,2.6);
  hk.masonry(iceBlue,3.6,2.6);
  hk.masonry(mintWall,3.6,2.6);
  hk.masonry(limeWall,3.6,2.6);

  // =========================================================================
  // 2. NAM FUNG HOUSE SOUTH MOUNTAIN MURAL FACADE TEXTURE (2021–24 real paint)
  // =========================================================================
  // Exact 4-zone landscape silhouette seen in 03_playground_1.jpg, 04_playground_2.jpg, 06_playground_5.jpg, 24_estate_2021.jpg:
  // Sky = pastel ice-blue (#bfd9de), Mid peaks = warm peach (#ebb37c), Lower peaks = lime-green (#8bd05f) & sage-green (#6f9971)
  function mountainColorAt(uFrac,fFrac){
    // uFrac in [0,1] from West (-58.1) to East (+33.3); fFrac in [0,1] from 3F (0) to 11F (1)
    const sageH  = 0.14 + 0.17*Math.sin(uFrac*pi*3.1+0.4) + 0.08*Math.cos(uFrac*pi*7.2);
    const limeH  = 0.30 + 0.18*Math.sin(uFrac*pi*2.8+1.1) + 0.11*Math.sin(uFrac*pi*6.5-0.4);
    const peachH = 0.50 + 0.17*Math.sin(uFrac*pi*2.6+0.6) + 0.09*Math.cos(uFrac*pi*5.8+0.7);
    if(fFrac<sageH)  return sageWall;
    if(fFrac<limeH)  return limeWall;
    if(fFrac<peachH) return peachWall;
    return iceBlue;
  }

  // Helper for painted slab balcony elevation (used on Nam Fung, Nam Lok outer, Nam On, Nam Yiu, Nam Wai, Nam Yat, Nam Tai, Nam Ming)
  function addBalconyElevation(g,x0,z0,x1,z1,yBase,floors,flH,colorFn,{
    bayW=4.8,recess=0.85,hasGroundPlinth=false,plinthMat=terraBase,isHero=false
  }={}){
    const {w,pt,panel}=edge([x0,z0],[x1,z1]);
    const nBays=Math.max(2,Math.round(w/bayW));
    const bw=w/nBays;
    const totalH=floors*flH;
    // Continuous recessed dark interior backing behind all balconies
    panel(g,winDark,0,yBase+totalH*0.5,-recess-0.08,w-0.4,totalH-0.2,0.16);

    for(let f=0;f<floors;f++){
      const fy=yBase+f*flH;
      const fFrac=(f+0.5)/floors;
      // Continuous horizontal floor slab edge (crisp white concrete line)
      panel(g,warmWhite,0,fy+0.09,0.02,w+0.06,0.18,0.22);
      if(f===0&&hasGroundPlinth){
        panel(g,plinthMat,0,fy+flH*0.5,-0.12,w-0.1,flH-0.16,0.36);
        continue;
      }
      for(let b=0;b<nBays;b++){
        const u=(b+0.5)*bw-w*0.5;
        const uFrac=(b+0.5)/nBays;
        const cm=colorFn(uFrac,fFrac,f,b,nBays);
        // Vertical concrete party wall pier between bays
        panel(g,cm,u-bw*0.5+0.20,fy+flH*0.5,-recess*0.42,0.40,flH,recess*0.92);
        if(b===nBays-1) panel(g,cm,u+bw*0.5-0.20,fy+flH*0.5,-recess*0.42,0.40,flH,recess*0.92);
        // Balcony balustrade: solid lower curb + slotted vertical concrete fins (iconic 1970s HK Old Slab!)
        const clearW=bw-0.44;
        if(far){
          // Lightweight far-tier balustrade band (keeps distant "map" lean under 80k tris!)
          panel(g,cm,u,fy+0.56,-0.04,clearW,0.92,0.16);
        }else{
          // Solid painted apron + top rail + slotted vertical fins (seen clearly in 03_playground_1.jpg & 11_estate_2024_4.jpg)
          panel(g,cm,u,fy+0.30,-0.04,clearW,0.42,0.16);
          panel(g,cm,u,fy+0.98,-0.04,clearW,0.16,0.18);
          const nFins=7;
          for(let k=1;k<nFins;k++){
            panel(g,cm,u+(k/nFins-0.5)*clearW,fy+0.70,-0.04,0.11,0.46,0.14);
          }
          // Recessed window glass + occasional AC box & glowing night pane
          const paneW=clearW*0.82;
          const isLit=rng()<0.26;
          const pMat=isLit?(rng()<0.62?nightWarm:nightCool):winGlass;
          panel(g,pMat,u,fy+1.66,-recess*0.76,paneW,1.15,0.06);
          // Window horizontal mullion bar + steel grille frame
          panel(g,darkMetal,u,fy+1.66,-recess*0.66,paneW,0.04,0.04);
          panel(g,darkMetal,u,fy+2.24,-recess*0.66,paneW,0.05,0.06);
          // Window AC unit on ~55% of flats
          if(rng()<0.55){
            const ax=u+(rng()<0.5?-0.28:0.28)*clearW;
            panel(g,warmWhite,ax,fy+1.26,-0.08,0.58,0.38,0.42);
            panel(g,darkMetal,ax,fy+1.26,0.14,0.32,0.24,0.03);
          }
        }
      }
    }
    // Roof top overhang slab & parapet
    panel(g,warmWhite,0,yBase+totalH+0.12,0.18,w+0.36,0.24,0.58);
  }

  // Helper to build a full Old Slab residential block from clean rectangular wing specs
  function buildOldSlabWing(spec){
    const {x0,x1,z0,z1,y0,y1,floors,axis,palette,hasPlinth=false,isHero=false,roofTank=true,openEnds=true}=spec;
    const cx=(x0+x1)*0.5,cz=(z0+z1)*0.5,wx=x1-x0,wz=z1-z0;
    const h=y1-y0,flH=h/floors;
    const recess=0.82;
    // Inner solid structural core (recessed from both main facades so balconies have true 3D depth)
    if(axis==="x"){
      box(body,creamWall,cx,y0+h*0.5,cz,wx-0.16,h-0.1,wz-recess*2);
      // South facade (+Z) & North facade (-Z)
      addBalconyElevation(body,x0,z1,x1,z1,y0,floors,flH,palette.front||palette,{hasGroundPlinth:hasPlinth,isHero});
      addBalconyElevation(body,x1,z0,x0,z0,y0,floors,flH,palette.back||palette,{hasGroundPlinth:hasPlinth,isHero:false});
      // East (+X) and West (-X) gable walls with horizontal color bands + recessed open stair end bays
      for(const sx of [-1,1]){
        const gx=sx<0?x0:x1;
        for(let f=0;f<floors;f++){
          const fy=y0+(f+0.5)*flH;
          const cm=(f===0&&hasPlinth)?terraBase:(palette.gable||palette)(sx<0?0.05:0.95,(f+0.5)/floors,f,0,1);
          box(body,cm,gx-sx*0.22,fy,cz,0.44,flH-0.02,wz-0.1);
          if(openEnds&&!far){
            // Recessed ventilated end-stair/balcony slot seen in 11_estate_2024_4.jpg & 13_nam_ming.jpg
            box(body,winDark,gx+sx*0.01,fy,cz+wz*0.24,0.08,flH*0.72,2.2);
            box(body,railPale,gx+sx*0.04,fy-flH*0.18,cz+wz*0.24,0.06,0.88,2.2);
          }
        }
      }
    }else{
      box(body,creamWall,cx,y0+h*0.5,cz,wx-recess*2,h-0.1,wz-0.16);
      // East facade (+X) & West facade (-X)
      addBalconyElevation(body,x1,z1,x1,z0,y0,floors,flH,palette.front||palette,{hasGroundPlinth:hasPlinth,isHero});
      addBalconyElevation(body,x0,z0,x0,z1,y0,floors,flH,palette.back||palette,{hasGroundPlinth:hasPlinth,isHero:false});
      // South (+Z) and North (-Z) gable walls
      for(const sz of [-1,1]){
        const gz=sz<0?z0:z1;
        for(let f=0;f<floors;f++){
          const fy=y0+(f+0.5)*flH;
          const cm=(f===0&&hasPlinth)?terraBase:(palette.gable||palette)(0.5,(f+0.5)/floors,f,0,1);
          box(body,cm,cx,fy,gz-sz*0.22,wx-0.1,flH-0.02,0.44);
          if(openEnds&&!far){
            // Iconic vertical end-corridor & stair slot seen clearly on Nam On (11_estate_2024_4.jpg) & Nam Ming (13_nam_ming.jpg)
            box(body,winDark,cx-wx*0.28,fy,gz+sz*0.01,3.2,flH*0.72,0.08);
            box(body,cm,cx-wx*0.28,fy-flH*0.20,gz+sz*0.04,3.2,0.85,0.08);
            box(body,winDark,cx+wx*0.22,fy,gz+sz*0.01,1.65,flH*0.72,0.08);
          }
        }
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
      // Secondary stairhead bulkhead
      const off=axis==="x"?wx*0.30:wz*0.30;
      const sx=axis==="x"?cx+off:cx,sz=axis==="x"?cz:cz+off;
      box(roof,roofParap,sx,y1+1.22,sz,4.2,2.1,4.2);
      box(roof,roofDeck,sx,y1+2.32,sz,4.4,0.16,4.4);
    }
  }

  // =========================================================================
  // 3. ZONE A — NAM SHAN SHOPPING CENTRE PODIUM (298048) & MARKET ROOF PLAYGROUND (245228)
  // =========================================================================
  // Podium footprint from CSDI 298048: Base y=0.0 m (10.8 mPD), Deck y=5.1 m (15.9 mPD)
  const PODIUM_POLY=[
    [-58.1,148.0],[-58.0,154.8],[-38.2,159.5],[-22.0,163.5],[-17.6,166.9],
    [34.0,167.1],[34.0,164.5],[43.2,164.5],[43.2,158.2],[44.6,158.2],
    [44.3,93.5],[33.1,93.5],[33.1,103.4],[-58.1,103.5]
  ];
  // Main podium concrete structural volume (y=0.0 → 4.92) + terracotta-ochre tiled top plaza slab (4.92 → 5.10)
  slab(base,warmWhite,PODIUM_POLY,0.0,4.90);
  slab(base,podiumTileMat,PODIUM_POLY,4.90,0.20);

  // Recessed ground-floor street shopfronts along East (Tai Hang Tung Rd, X=44.5) & South (Z=167.1)
  box(base,winDark,44.45,2.15,127.0,0.35,3.7,62.0);
  for(let z=97;z<=156;z+=5.6){
    box(base,warmWhite,44.58,2.45,z,0.55,4.9,0.58);
    box(base,shopGlass,44.36,1.85,z+2.8,0.12,2.9,4.7);
    if(!far) box(base,shopGlow,44.15,2.20,z+2.8,0.08,1.8,4.1);
  }
  // South street-facing colonnade bays under Nam Lok House (Z=167.1)
  box(base,winDark,10.5,2.15,166.95,44.0,3.7,0.35);
  for(let x=-10;x<=32;x+=5.2){
    box(base,warmWhite,x,2.45,167.12,0.55,4.9,0.55);
    box(base,shopGlass,x+2.6,1.85,166.88,4.4,2.9,0.12);
  }
  // West access stairs descending from Podium Level 1 (y=5.1) toward Tai Hang Sai St (15_shopping_1.jpg)
  for(let s=0;s<14;s++){
    const sy=0.18+s*0.35,sz=167.8-s*0.42;
    box(base,curbGrey,-20.2,sy,sz,5.6,0.36,0.48);
  }
  box(base,railSilver,-23.0,3.4,164.8,0.08,1.0,6.2);
  box(base,railSilver,-17.4,3.4,164.8,0.08,1.0,6.2);

  // Dark-tiled pitched entrance canopy above west podium stairs (15_shopping_1.jpg: "南山商場" plaque)
  const CANOPY_X=-20.2,CANOPY_Z=156.6;
  for(const sx of [-1.45,1.45]) tube(base,railSilver,CANOPY_X+sx,5.1+1.78,CANOPY_Z,0.11,3.56,0.11,far?8:16);
  // Dual pitched metal-ribbed canopy roof planes (raised slightly so brushed-steel "南山商場" plaque is 100% clear)
  {
    const cy=8.62,hw=2.25,hd=1.45,peak=1.05;
    face(base,canopyDark,[CANOPY_X-hw,cy,CANOPY_Z-hd],[CANOPY_X+hw,cy,CANOPY_Z-hd],[CANOPY_X+hw*0.6,cy+peak,CANOPY_Z],[CANOPY_X-hw*0.6,cy+peak,CANOPY_Z]);
    face(base,canopyDark,[CANOPY_X+hw,cy,CANOPY_Z+hd],[CANOPY_X-hw,cy,CANOPY_Z+hd],[CANOPY_X-hw*0.6,cy+peak,CANOPY_Z],[CANOPY_X+hw*0.6,cy+peak,CANOPY_Z]);
    face(base,canopyDark,[CANOPY_X-hw,cy,CANOPY_Z+hd],[CANOPY_X-hw,cy,CANOPY_Z-hd],[CANOPY_X-hw*0.6,cy+peak,CANOPY_Z]);
    face(base,canopyDark,[CANOPY_X+hw,cy,CANOPY_Z-hd],[CANOPY_X+hw,cy,CANOPY_Z+hd],[CANOPY_X+hw*0.6,cy+peak,CANOPY_Z]);
  }

  // MARKET ROOFTOP PODIUM PLAYGROUND (CSDI 245228: X [-14.0, 28.75], Z [127.2, 152.1], Y 5.1 → 8.8 m)
  // Exact notched polygon preserving NE & SE corner stair cutouts seen in 01_podium_2015.jpg & 02_podium_night.jpg!
  const MARKET_POLY=[
    [-13.9,152.1],[25.1,152.1],[25.1,149.2],[28.75,149.2],
    [28.75,130.5],[25.05,130.5],[25.05,127.2],[-13.9,127.2]
  ];
  // Lower market hall body (5.1 → 7.4 m, dark recessed market stalls) + bright lime-green upper corrugated fascia (7.3 → 8.82 m)
  slab(body,winDark,MARKET_POLY,5.10,2.28);
  slab(body,limeRib,MARKET_POLY,7.38,1.40);
  // Dark weathered concrete rooftop playground deck top at y = 8.80 m
  slab(body,courtDark,MARKET_POLY,8.76,0.06);

  // Market stalls roller-shutter bays around west, north & south podium facades (21_market_1.jpg)
  for(let x=-11.5;x<=22.5;x+=3.4){
    box(base,curbGrey,x,6.25,127.12,3.0,2.25,0.12);
    box(base,curbGrey,x,6.25,152.18,3.0,2.25,0.12);
  }
  for(let z=129.5;z<=150.0;z+=3.4){
    box(base,curbGrey,-13.98,6.25,z,0.12,2.25,3.0);
  }

  // Perimeter lime-green corrugated parapet walls + tall silver vertical security fences on rooftop deck (y = 8.82 m)
  // East edge (X=28.75, between NE & SE stair openings) & West edge (X=-13.9) — bright lime-green corrugated parapet (h=1.08 m)
  box(body,limeRib,28.68,9.36,139.85,0.20,1.08,18.7);
  box(body,limeRib,-13.84,9.36,139.65,0.20,1.08,24.9);
  // North edge (Z=127.25) & South edge (Z=152.05) — lime-green base parapet + tall silver security fence (h=2.1 m, 03/04/06/08 photos!)
  box(body,limeRib,5.6,9.28,127.26,39.0,0.92,0.20);
  box(body,limeRib,5.6,9.28,152.04,39.0,0.92,0.20);
  // East stair return parapets (leaving clear 2.8 m walkable openings at Z=128.8 & Z=150.6)
  box(body,limeRib,26.9,9.36,130.52,3.7,1.08,0.18);
  box(body,limeRib,26.9,9.36,149.18,3.7,1.08,0.18);
  // Tall silver tubular security fence screens along North & South edges (seen behind arches in 03_playground_1.jpg & 08_estate_2024_1.jpg)
  for(const fz of [127.32,151.98]){
    box(body,railSilver,5.6,10.82,fz,37.8,0.08,0.08);
    box(body,railSilver,5.6,9.76,fz,37.8,0.06,0.06);
    const step=far?1.4:0.45;
    for(let x=-13.0;x<=24.2;x+=step) box(body,railSilver,x,9.86,fz,0.036,1.98,0.036);
  }
  // Corner concrete staircases ascending from Podium Level 1 (y=5.1) to Playground Roof (y=8.8) at NE & SE notches + SW side
  for(const sz of [128.85,150.65]){
    for(let s=0;s<12;s++){
      box(base,curbGrey,25.2+s*0.30,5.25+s*0.30,sz,0.34,0.30,2.5);
    }
    box(base,railSilver,26.9,8.1,sz-1.2,3.4,0.95,0.06);
    box(base,railSilver,26.9,8.1,sz+1.2,3.4,0.95,0.06);
  }

  // Crisp white painted court geometry lines on playground rooftop (01_podium_2015.jpg, 04_playground_2.jpg, 07_playground_7.jpg)
  const Y_DECK=8.83;
  box(body,courtLine,6.2,Y_DECK,139.65,41.6,0.014,0.11); // Central E-W axis line
  box(body,courtLine,6.2,Y_DECK,139.65,0.11,0.014,23.6); // Central N-S transverse line
  // Diagonal X lines radiating from court center (6.2, 139.65)
  beam(body,courtLine,[-12.8,Y_DECK,128.0],[24.4,Y_DECK,151.3],0.09,0.014);
  beam(body,courtLine,[-12.8,Y_DECK,151.3],[24.4,Y_DECK,128.0],0.09,0.014);

  // TWO checkered dark-green & slate-blue rubber safety-tile mats (East & West sets of 3 climbing arches!)
  const ARCH_SETS=[
    {cx:18.5, cz:139.65, dir:1},   // East set (facing Nam Lok House East Wing): large at 16.5, mid at 18.6, small at 20.5
    {cx:-5.8, cz:139.65, dir:-1}   // West set (facing Dai Pai Dong & Carpark): large at -3.8, mid at -5.9, small at -7.8
  ];
  for(const s of ARCH_SETS){
    box(body,rubberMat,s.cx,Y_DECK+0.03,s.cz,6.4,0.045,5.4);
  }

  // Distant-map simplified arch silhouettes ONLY when far===true (close/details.js mounts exact 6 Blender arches!)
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
  // Exact CSDI 262716: sits atop podium (y=5.1 → 31.7 m, 10 storeys above podium: 2/F shops + 3/F–11/F residential galleries!)
  // East Wing: X [33.25, 44.50], Z [93.5, 164.5] (71.0 m long × 11.25 m deep)
  // South Wing: X [-12.45, 43.20], Z [156.75, 167.15] (55.65 m long × 10.40 m deep)
  // External Switchback Stair Tower: X [-6.66, -0.18], Z [152.95, 156.84] (exact CSDI bump-out seen in 08_estate_2024_1.jpg!)
  const NL_Y0=5.10,NL_Y1=31.70,NL_FLOORS=10,NL_FLH=(NL_Y1-NL_Y0)/NL_FLOORS; // 2.66 m/floor

  // Helper for Nam Lok House iconic single-loaded open-air corridor gallery canyon (01_podium_2015, 02_podium_night, 08/09/32/33!)
  function addCorridorGallery(g,x0,z0,x1,z1,y0,floors,flH){
    const {w,pt,panel}=edge([x0,z0],[x1,z1]);
    const corrD=1.55; // True 1.55 m deep open walkable gallery corridor!
    const totalH=floors*flH;
    // Recessed cream corridor inner apartment wall
    panel(g,creamWall,0,y0+totalH*0.5,-corrD-0.12,w,totalH,0.24);
    const nFlats=Math.max(4,Math.round(w/4.45));
    const fw=w/nFlats;

    for(let f=0;f<floors;f++){
      const fy=y0+f*flH;
      // Floor gallery cantilever slab (crisp white concrete underside & edge)
      panel(g,warmWhite,0,fy+0.09,-corrD*0.48,w+0.08,0.18,corrD+0.12);
      // Floor 0 is Podium Level 1 arcade (2/F shops), floors 1..9 are residential 3/F..11/F!
      if(f===0){
        panel(g,winDark,0,fy+flH*0.5,-corrD*0.85,w-0.4,flH-0.2,0.14);
        continue;
      }
      // Authentic 2021–24 corridor railing color progression (08_estate_2024_1.jpg & 09_estate_2024_2.jpg):
      // 3F–5F (f=1..3): dark sage-grey rail + pebble-dash dado
      // 6F–8F (f=4..6): signature bright mint/lime-green rail + pebble-dash dado
      // 9F–11F (f=7..9): pale mint-white / ice-blue rail
      const rMat=f<=3?railSage:f<=6?railMint:railPale;
      // Lower textured pebble-dash dado parapet (f<=6) + top horizontal handrail
      if(f<=6){
        panel(g,pebbleDado,0,fy+0.42,0.01,w,0.52,0.11);
      }else{
        panel(g,warmWhite,0,fy+0.26,0.01,w,0.22,0.11);
      }
      panel(g,rMat,0,fy+1.06,0.02,w,0.06,0.07);
      panel(g,rMat,0,fy+0.68,0.02,w,0.04,0.05);

      if(!far){
        // Crisp vertical metal railing bars along gallery edge
        const barStep=0.46;
        for(let u=-w*0.5+0.25;u<=w*0.5-0.25;u+=barStep){
          panel(g,rMat,u,fy+0.86,0.02,0.024,0.42,0.024);
        }
        // Each flat's accordion metal gate (鐵閘), twin louvered corridor windows & ceiling fluorescent light strip!
        for(let i=0;i<nFlats;i++){
          const u=(i+0.5)*fw-w*0.5;
          // Accordion metal gate (鐵閘) left side of flat
          panel(g,darkMetal,u-fw*0.24,fy+1.16,-corrD+0.03,0.92,2.08,0.06);
          panel(g,railSilver,u-fw*0.24,fy+1.16,-corrD+0.07,0.84,1.98,0.03);
          // Twin corridor windows right of flat gate
          const lit=rng()<0.34;
          const wMat=lit?(rng()<0.58?nightWarm:nightCool):winGlass;
          panel(g,wMat,u+fw*0.18,fy+1.52,-corrD+0.03,1.55,0.96,0.05);
          panel(g,darkMetal,u+fw*0.18,fy+1.52,-corrD+0.06,1.58,0.04,0.04);
          // Ceiling fluorescent corridor lamp strip clearly visible along every gallery (02_podium_night.jpg!)
          panel(g,nightCorr,u,fy+flH-0.14,-corrD*0.36,1.15,0.10,0.18);
        }
      }else{
        // Far-tier representative doorway/window rhythm & light strip
        for(let i=0;i<nFlats;i++){
          const u=(i+0.5)*fw-w*0.5;
          panel(g,darkMetal,u-fw*0.20,fy+1.20,-corrD+0.05,0.95,2.0,0.06);
          panel(g,winGlass,u+fw*0.18,fy+1.52,-corrD+0.05,1.5,0.95,0.05);
        }
      }
    }
    // Iconic continuous vertical slender mint-green drainage pipes dividing the canyon into crisp bays (01/02/08/09/32/33!)
    const pipeStep=4.6;
    for(let u=-w*0.5+2.3;u<=w*0.5-1.5;u+=pipeStep){
      panel(g,pipeGreen,u,y0+totalH*0.52,0.10,0.085,totalH-0.4,0.085);
    }
    // Top roof cornice slab overhang
    panel(g,warmWhite,0,y0+totalH+0.12,0.22,w+0.3,0.24,corrD+0.55);
  }

  // Nam Lok East Wing structural core (recessed from inner -X gallery & outer +X balcony)
  box(body,creamWall,39.4,NL_Y0+13.3,129.0,7.4,26.5,70.6);
  // Nam Lok East Wing INNER WEST GALLERY facing playground (-X face, from Z=156.8 to Z=103.5)
  addCorridorGallery(body,33.30,103.5,33.30,156.8,NL_Y0,NL_FLOORS,NL_FLH);
  // Nam Lok East Wing OUTER EAST BALCONY FACADE facing Tai Hang Tung Road (+X face, Z=164.5 → 93.5)
  const namLokOuterColor=(u,f)=>{
    if(f<0.24) return (u>0.25&&u<0.75)?sageWall:forestWall;
    if(f<0.48) return (u>0.18&&u<0.82)?limeWall:sageWall;
    if(f<0.68) return (u>0.30&&u<0.72)?mintWall:iceBlue;
    return iceBlue;
  };
  addBalconyElevation(body,44.50,164.5,44.50,93.5,NL_Y0,NL_FLOORS,NL_FLH,namLokOuterColor,{isHero:true});
  // East Wing north gable & roof
  box(body,iceBlue,38.9,NL_Y0+13.3,93.75,11.2,26.6,0.5);
  box(roof,roofDeck,38.9,NL_Y1+0.12,129.0,10.8,0.24,70.4);
  box(roof,roofParap,38.9,NL_Y1+0.58,93.7,11.3,0.92,0.38);
  box(roof,roofParap,44.32,NL_Y1+0.58,129.0,0.38,0.92,71.0);
  box(roof,roofParap,33.48,NL_Y1+0.58,129.0,0.38,0.92,71.0);
  box(roof,roofParap,38.9,NL_Y1+1.55,128.0,6.5,2.7,8.8);
  box(roof,roofDeck,38.9,NL_Y1+2.96,128.0,6.8,0.18,9.1);

  // Nam Lok South Wing structural core (X: -12.45..34.8, Z: 156.75..167.15)
  box(body,creamWall,11.2,NL_Y0+13.3,162.4,47.0,26.5,7.2);
  // Nam Lok South Wing INNER NORTH GALLERY facing playground (-Z face, X=33.3 → -12.4)
  addCorridorGallery(body,33.30,156.80,-12.40,156.80,NL_Y0,NL_FLOORS,NL_FLH);
  // Nam Lok South Wing OUTER SOUTH BALCONY FACADE facing Octagonal Pavilion (+Z face, X=-12.45 → 43.2)
  // Seen directly behind the octagonal pavilion in 14_shopping_blue.jpg, 16_shopping_2.jpg, 25_estate_2024_0215.jpg!
  const namLokSouthColor=(u,f)=>{
    // Open-balcony right (east) corner stack + bright lime-green & sky-blue vertical bands (16_shopping_2.jpg!)
    if(u>0.82) return f<0.55?limeWall:iceBlue;
    if(f<0.32) return (u>0.28&&u<0.74)?sageWall:mintWall;
    if(f<0.58) return (u>0.22&&u<0.78)?limeWall:iceBlue;
    return iceBlue;
  };
  addBalconyElevation(body,-12.45,167.10,43.20,167.10,NL_Y0,NL_FLOORS,NL_FLH,namLokSouthColor,{isHero:true});
  // South Wing west gable & roof
  for(let f=0;f<NL_FLOORS;f++){
    const cm=f<3?sageWall:f<6?limeWall:iceBlue;
    box(body,cm,-12.22,NL_Y0+(f+0.5)*NL_FLH,161.95,0.46,NL_FLH-0.02,10.35);
  }
  box(roof,roofDeck,15.4,NL_Y1+0.12,161.95,55.2,0.24,9.8);
  box(roof,roofParap,15.4,NL_Y1+0.58,166.95,55.8,0.92,0.38);
  box(roof,roofParap,11.2,NL_Y1+0.58,156.95,47.4,0.92,0.38);
  box(roof,roofParap,-12.25,NL_Y1+0.58,161.95,0.38,0.92,10.4);
  box(roof,roofParap,16.0,NL_Y1+1.55,161.95,7.4,2.7,5.8);
  box(roof,roofDeck,16.0,NL_Y1+2.96,161.95,7.7,0.18,6.1);

  // ICONIC EXTERNAL OPEN-AIR SWITCHBACK STAIRCASE TOWER on Nam Lok South Wing (X [-6.66, -0.18], Z [152.95, 156.84], 08_estate_2024_1.jpg!)
  {
    const stX0=-6.66,stX1=-0.18,stZ0=152.95,stZ1=156.84,stCx=(stX0+stX1)*0.5,stCz=(stZ0+stZ1)*0.5;
    // Solid East shear wall painted in 3 bold vertical color blocks: dark forest-green (low), sage-lime (mid), sky-blue (top)!
    box(body,forestWall,stX1-0.22,NL_Y0+4.6,stCz,0.44,9.2,stZ1-stZ0);
    box(body,sageWall,  stX1-0.22,NL_Y0+13.8,stCz,0.44,9.2,stZ1-stZ0);
    box(body,iceBlue,   stX1-0.22,NL_Y0+24.6,stCz,0.44,12.4,stZ1-stZ0);
    // West slim structural column & back frame
    box(body,warmWhite,stX0+0.22,NL_Y0+14.8,stZ0+0.25,0.44,29.6,0.50);
    box(body,warmWhite,stX0+0.22,NL_Y0+14.8,stZ1-0.25,0.44,29.6,0.50);
    // Rooftop crown frame + radio/TV masts (08_estate_2024_1.jpg!)
    box(roof,warmWhite,stCx,NL_Y1+3.1,stCz,stX1-stX0,0.40,stZ1-stZ0);
    for(const mx of [-5.8,-1.8,-0.8]) tube(roof,railSilver,mx,NL_Y1+4.9,stZ0+0.8,0.04,3.4,0.03,6);
    // Open-air concrete switchback flights & zig-zag green railings on every floor!
    for(let f=0;f<NL_FLOORS;f++){
      const fy=NL_Y0+f*NL_FLH;
      // Floor landing slab & mid-landing slab
      box(body,warmWhite,stX0+1.1,fy+0.12,stCz,2.2,0.22,stZ1-stZ0-0.2);
      box(body,warmWhite,stX1-1.3,fy+NL_FLH*0.5,stCz,2.2,0.20,stZ1-stZ0-0.2);
      // Diagonal stair stringers up & back
      beam(body,warmWhite,[stX0+1.6,fy+0.14,stZ0+0.95],[stX1-1.5,fy+NL_FLH*0.5,stZ0+0.95],0.26,1.35);
      beam(body,warmWhite,[stX1-1.5,fy+NL_FLH*0.5,stZ1-0.95],[stX0+1.6,fy+NL_FLH+0.12,stZ1-0.95],0.26,1.35);
      if(!far){
        const rm=f<6?railMint:railPale;
        beam(body,rm,[stX0+1.6,fy+1.05,stZ0+0.30],[stX1-1.5,fy+NL_FLH*0.5+0.92,stZ0+0.30],0.06,0.06);
        box(body,rm,stX0+1.1,fy+1.02,stZ0+0.26,2.1,0.06,0.06);
        box(body,rm,stX1-1.3,fy+NL_FLH*0.5+0.92,stZ0+0.26,2.1,0.06,0.06);
      }
    }
  }

  // =========================================================================
  // 5. ZONE A — NAM FUNG HOUSE (262715) — NORTH WING OF U-CANYON WITH MOUNTAIN MURAL
  // =========================================================================
  // Exact CSDI 262715: X [-58.1, 33.3], Z [103.45, 120.85], Y [5.1, 31.7] (10 residential floors above podium!)
  buildOldSlabWing({
    x0:-58.1,x1:33.3,z0:103.45,z1:120.85,y0:5.10,y1:31.70,floors:10,axis:"x",
    palette:{
      front:mountainColorAt, // Iconic south-facing Lion Rock green/peach/sky-blue mountain mural!
      back:(u,f)=>f<0.25?forestWall:f<0.55?limeWall:iceBlue,
      gable:(u,f)=>f<0.30?sageWall:f<0.55?limeWall:iceBlue
    },
    isHero:true,roofTank:true,openEnds:true
  });
  // Podium Level 1 south shopfront colonnade recessed along Nam Fung House (Z=120.85, Y=5.1→7.8 m: 品香樓, 海星快餐店, OK便利店)
  box(base,winDark,-12.4,6.45,120.65,90.8,2.65,0.40);
  for(let x=-55.0;x<=31.0;x+=4.8){
    box(base,warmWhite,x,6.45,120.92,0.48,2.72,0.52);
    box(base,shopGlass,x+2.4,6.25,120.58,4.1,2.25,0.10);
    if(!far) box(base,shopGlow,x+2.4,6.45,120.38,3.6,1.65,0.08);
  }
  // Open-air pedestrian link corridor on North side of Nam Fung House (OSM way/1279356847, Y=5.1)
  box(base,warmWhite,7.0,5.0,101.6,54.0,0.28,3.4);
  box(base,railSage,7.0,6.0,100.0,54.0,0.08,0.08);

  // =========================================================================
  // 6. ZONE B — COOKED-FOOD DAI PAI DONG PAVILION (262717), OCTAGONAL ENTRANCE PAVILION & CARPARK (256658)
  // =========================================================================
  // 6A. Cooked-Food Dai Pai Dong Pavilion (CSDI 262717: X [-47.2, -24.2], Z [137.6, 151.1], Y 5.1 → 10.7 m)
  // Twin parallel cooked-food stall kitchen cores with mosaic walls, shutters, green drop awnings & Chinese tiled roofs!
  for(const pz of [141.0,147.8]){
    // Recessed mosaic-tiled stall kitchen blocks
    box(body,pebbleDado,-35.7,6.78,pz,20.8,3.36,4.2);
    // Stainless roller shutters & warm illuminated stall serving bays
    for(let x=-44.0;x<=-27.5;x+=3.3){
      box(body,curbGrey,x,6.20,pz-2.14,2.6,2.15,0.08);
      box(body,shopGlow,x,6.40,pz+2.14,2.5,1.95,0.08);
    }
    // Cantilevered deep emerald-green canvas drop awnings sheltering outdoor tables (17/18/19_daipaidong!)
    for(const sz of [-1,1]){
      const az=pz+sz*3.35;
      box(body,awningGreen,-35.7,7.72,az,21.6,0.12,2.6);
      box(body,awningGreen,-35.7,7.25,az+sz*1.28,21.6,0.88,0.06); // Canvas drop valance
      for(let x=-45.8;x<=-25.5;x+=4.0) tube(body,railSilver,x,6.40,az+sz*1.15,0.04,2.60,0.04,6);
    }
    // Far-tier simplified pitched green roof (close/details.js mounts 2x Blender nseDaiPaiDongRoof!)
    if(far){
      box(body,tileEmerald,-35.7,9.0,pz,22.4,0.85,6.6);
      box(body,tileEmerald,-35.7,9.75,pz,19.0,0.65,4.0);
    }
  }

  // 6B. Iconic 2-Storey Octagonal Nam Shan Shopping Centre Entrance Pavilion (X=26.5, Z=178.5, Y=0.0 → 10.6 m, 14/16/25/38!)
  const PAV_X=26.5,PAV_Z=178.5,PAV_R=6.75;
  {
    const octPoly=[];
    for(let k=0;k<8;k++){
      const a=pi/8+k*pi/4;
      octPoly.push([PAV_X+Math.cos(a)*PAV_R,PAV_Z+Math.sin(a)*PAV_R]);
    }
    // Raised street-entry podium steps (0.0 → 0.85 m)
    const stepPoly=octPoly.map(([x,z])=>[PAV_X+(x-PAV_X)*1.08,PAV_Z+(z-PAV_Z)*1.08]);
    slab(base,curbGrey,stepPoly,0.0,0.45);
    slab(base,podiumTileMat,octPoly,0.45,0.40);
    // 1/F Mezzanine slab (y=3.15) & 2/F Footbridge deck slab (y=5.45) + thick white plastered octagonal ring beams!
    slab(base,warmWhite,octPoly,3.05,0.52);
    slab(base,warmWhite,octPoly,5.35,0.58);
    // Eaves ring beam supporting the green octagonal roof at y=8.10 → 8.55
    const eavePoly=octPoly.map(([x,z])=>[PAV_X+(x-PAV_X)*1.04,PAV_Z+(z-PAV_Z)*1.04]);
    slab(base,warmWhite,eavePoly,8.10,0.42);
    // 8 sturdy octagonal-perimeter white cylindrical concrete columns + central stairwell core
    for(let k=0;k<8;k++){
      const a=pi/8+k*pi/4;
      const cx=PAV_X+Math.cos(a)*(PAV_R-0.42),cz=PAV_Z+Math.sin(a)*(PAV_R-0.42);
      tube(base,warmWhite,cx,4.45,cz,0.34,7.8,0.34,far?8:14);
    }
    // Internal octagonal stairwell column core (open concourse around it)
    tube(base,creamWall,PAV_X,4.45,PAV_Z,2.15,7.6,2.15,8);
    // Horizontal lime-green tubular railings along all 8 open faces on 1/F & 2/F (14_shopping_blue.jpg & 16_shopping_2.jpg!)
    for(let k=0;k<8;k++){
      const p0=octPoly[k],p1=octPoly[(k+1)%8];
      const {w,panel}=edge(p0,p1);
      for(const ry of [3.95,4.30,6.25,6.60]) panel(base,railMint,0,ry,-0.32,w-0.8,0.06,0.06);
      // Warm soffit downlights visible at night (25_estate_2024_0215.jpg)
      if(!far) panel(base,nightCorr,0,5.28,-1.4,1.2,0.06,0.22);
    }
    // Far-tier simplified octagonal green roof (close/details.js mounts sculpted Blender nsePavilionRoof!)
    if(far){
      tube(roof,tileEmerald,PAV_X,9.45,PAV_Z,7.6,1.95,2.5,8);
    }
  }

  // 6C. Two Elevated Covered Pedestrian Footbridges radiating from Octagonal Pavilion (14/16/25/38 & OSM ways!)
  function addCoveredBridge(a,b,yDeck=5.35,w=3.4){
    const {w:len,panel}=edge(a,b);
    // Concrete structural bridge deck + warm terracotta ribbed side parapets + emerald-green ribbed roof fascia!
    panel(base,warmWhite,0,yDeck-0.25,0,len+0.6,0.50,w);
    for(const s of [-1,1]){
      const z=s*(w*0.5-0.12);
      panel(base,bridgeRib,0,yDeck+0.68,z,len+0.3,1.22,0.18);
      panel(base,railMint, 0,yDeck+1.52,z,len+0.2,0.08,0.08);
      panel(base,tileEmerald,0,yDeck+2.95,z,len+0.4,0.72,0.16);
      const nPosts=Math.max(2,Math.round(len/4.8));
      for(let i=0;i<=nPosts;i++) panel(base,warmWhite,(i/nPosts-0.5)*len,yDeck+1.85,z,0.20,2.5,0.20);
    }
    panel(base,roofDeck,0,yDeck+3.28,0,len+0.4,0.14,w+0.2);
    if(!far) panel(base,nightCorr,0,yDeck+3.12,0,len*0.8,0.06,0.28);
  }
  // North connector from Octagonal Pavilion straight into Nam Lok House / Podium Level 1 (way/1275481430)
  addCoveredBridge([28.5,171.8],[30.5,166.8],5.15,4.2);
  // SW bridge across Tai Hang Sai St + iconic dogleg covered staircase (14_shopping_blue.jpg & 38_commercial.jpg!)
  addCoveredBridge([19.8,180.6],[10.5,193.2],5.35,3.2);
  box(base,warmWhite,11.2,2.55,192.5,0.95,5.1,1.8); // Bridge concrete pier
  // Dogleg covered stair descending cleanly from [10.5, 193.2] to street sidewalk at [14.5, 200.8]
  {
    const stA=[10.5,193.2],stB=[14.5,200.8];
    const {w:slen,panel,pt}=edge(stA,stB);
    const stairW=2.7;
    // Stepped concrete stair treads inside the smooth sloped covered gallery
    for(let s=0;s<14;s++){
      const f=s/13;
      panel(base,curbGrey,(f-0.5)*slen,5.0*(1-f)+0.15,0,slen/12+0.12,0.34,stairW);
    }
    // Smooth sloped terracotta side parapets, emerald roof fascia & solid sloped roof deck (14_shopping_blue.jpg!)
    const aL=pt(-slen*0.5,0,-stairW*0.5),bL=pt(slen*0.5,0,-stairW*0.5);
    const aR=pt(-slen*0.5,0, stairW*0.5),bR=pt(slen*0.5,0, stairW*0.5);
    const aC=pt(-slen*0.5,0,0),          bC=pt(slen*0.5,0,0);
    beam(base,bridgeRib,  [aL[0],5.95,aL[2]],[bL[0],1.10,bL[2]],0.20,1.22);
    beam(base,bridgeRib,  [aR[0],5.95,aR[2]],[bR[0],1.10,bR[2]],0.20,1.22);
    beam(base,tileEmerald,[aL[0],7.92,aL[2]],[bL[0],3.08,bL[2]],0.20,0.58);
    beam(base,tileEmerald,[aR[0],7.92,aR[2]],[bR[0],3.08,bR[2]],0.20,0.58);
    // Solid continuous sloped roof plane spanning cleanly between left & right green fascia beams
    face(base,roofDeck,[aL[0],8.18,aL[2]],[aR[0],8.18,aR[2]],[bR[0],3.34,bR[2]],[bL[0],3.34,bL[2]]);
    face(base,warmWhite,[aR[0],8.02,aR[2]],[aL[0],8.02,aL[2]],[bL[0],3.18,bL[2]],[bR[0],3.18,bR[2]]);
    // Intermediate roof support posts along the sloped stair
    for(const f of [0.25,0.55,0.82]){
      const sy=5.0*(1-f);
      panel(base,warmWhite,(f-0.5)*slen,sy+1.85,-stairW*0.5,0.18,2.2,0.18);
      panel(base,warmWhite,(f-0.5)*slen,sy+1.85, stairW*0.5,0.18,2.2,0.18);
    }
    // Diagonal stair entry portal arch frame aligned cleanly to the stair axis at stB ("南山商場" in 14_shopping_blue.jpg)
    panel(base,bridgeRib,slen*0.5,1.45,-stairW*0.5,0.45,2.9,0.48);
    panel(base,bridgeRib,slen*0.5,1.45, stairW*0.5,0.45,2.9,0.48);
    panel(base,bridgeRib,slen*0.5,2.85,0,0.48,0.68,stairW+0.50);
  }
  // SE bridge across Tai Hang Tung Road toward Tai Hang Tung Estate (16_shopping_2.jpg, way/296167623)
  addCoveredBridge([33.1,176.6],[54.5,188.5],5.35,3.4);
  box(base,warmWhite,42.5,2.55,181.8,0.95,5.1,2.2); // Concrete bridge pier near road curb
  box(base,warmWhite,54.8,2.55,188.6,0.95,5.1,2.2);

  // 6D. Nam Shan Estate Multi-Storey Carpark (CSDI 256658: X [-89.6, -58.0], Z [91.4, 148.0], Y 0.0 → 25.9 m, 7 storeys!)
  // Seen in 04_playground_2.jpg, 05_playground_3.jpg, 18_daipaidong_3.jpg, 34_daipaidong_2.jpg & ortho19_podium.png (hollow central lightwell!)
  {
    const cx0=-89.5,cx1=-58.1,cz0=91.4,cz1=147.9,cFloors=7,cH=25.9,cFlH=cH/cFloors;
    // Four perimeter wings enclosing the true open hollow central lightwell (X [-79.5, -68.1], Z [105.0, 134.0])!
    const wings=[
      [cx0,cx1,cz0,105.0],       // North wing
      [cx0,cx1,134.0,cz1],       // South wing
      [cx0,-79.5,105.0,134.0],   // West wing
      [-68.1,cx1,105.0,134.0]    // East wing (facing Dai Pai Dong & Playground!)
    ];
    for(let f=0;f<cFloors;f++){
      const fy=f*cFlH;
      for(const [ax0,ax1,az0,az1] of wings){
        // Structural floor slab
        box(body,warmWhite,(ax0+ax1)*0.5,fy+0.20,(az0+az1)*0.5,ax1-ax0,0.40,az1-az0);
        // Dark interior recessed parking deck shadow
        box(body,winDark,(ax0+ax1)*0.5,fy+cFlH*0.52,(az0+az1)*0.5,(ax1-ax0)-0.9,cFlH-0.55,(az1-az0)-0.9);
      }
      // Perimeter blue-grey horizontal spandrel panels (upper 5 levels) & open balustrade rails (lower 2 levels, 04_playground_2.jpg!)
      const spMat=f>=2?carparkBg:warmWhite;
      const spH=f>=2?1.55:0.95;
      box(body,spMat,(cx0+cx1)*0.5,fy+spH*0.5+0.3,cz1-0.14,cx1-cx0,spH,0.28);
      box(body,spMat,(cx0+cx1)*0.5,fy+spH*0.5+0.3,cz0+0.14,cx1-cx0,spH,0.28);
      box(body,spMat,cx1-0.14,fy+spH*0.5+0.3,(cz0+cz1)*0.5,0.28,spH,cz1-cz0);
      box(body,spMat,cx0+0.14,fy+spH*0.5+0.3,(cz0+cz1)*0.5,0.28,spH,cz1-cz0);
      // Perimeter structural concrete columns
      for(let z=cz0+2;z<=cz1-2;z+=7.5){
        box(body,warmWhite,cx1-0.25,fy+cFlH*0.5,z,0.52,cFlH,0.52);
        box(body,warmWhite,cx0+0.25,fy+cFlH*0.5,z,0.52,cFlH,0.52);
      }
      for(let x=cx0+3;x<=cx1-3;x+=7.5){
        box(body,warmWhite,x,fy+cFlH*0.5,cz1-0.25,0.52,cFlH,0.52);
        box(body,warmWhite,x,fy+cFlH*0.5,cz0+0.25,0.52,cFlH,0.52);
      }
    }
    // Iconic SE terracotta-red vertical louvered stairwell tower (04_playground_2.jpg, 18_daipaidong_3.jpg, 34_daipaidong_2.jpg!)
    const lx=cx1-0.02,lz=141.6;
    box(body,warmWhite,cx1-3.2,cH*0.5+1.1,lz,6.4,cH+2.2,9.2);
    const nLouv=far?8:18;
    for(let i=0;i<nLouv;i++){
      const uz=lz-3.8+i*(7.6/(nLouv-1));
      box(body,carparkRed,lx+0.12,cH*0.52,uz,0.26,cH-1.2,0.14);
    }
    // Carpark top roof deck + parapet + rooftop trees/planter (seen above carpark in 04_playground_2.jpg!)
    for(const [ax0,ax1,az0,az1] of wings) box(roof,roofDeck,(ax0+ax1)*0.5,cH+0.12,(az0+az1)*0.5,ax1-ax0-0.4,0.24,az1-az0-0.4);
    box(roof,roofParap,(cx0+cx1)*0.5,cH+0.62,cz1-0.2,cx1-cx0,1.0,0.4);
    box(roof,roofParap,(cx0+cx1)*0.5,cH+0.62,cz0+0.2,cx1-cx0,1.0,0.4);
    box(roof,roofParap,cx1-0.2,cH+0.62,(cz0+cz1)*0.5,0.4,1.0,cz1-cz0);
    box(roof,roofParap,cx0+0.2,cH+0.62,(cz0+cz1)*0.5,0.4,1.0,cz1-cz0);
  }

  // =========================================================================
  // 7. ZONE C — THE SIX OTHER RESIDENTIAL OLD SLAB BLOCKS (CSDI SURVEYED)
  // =========================================================================
  // 7A. Nam On House (南安樓, CSDI 91801: X [21.6, 39.3], Z [-12.9, 77.9], Y 0.0 → 32.1 m, 12F, 11_estate_2024_4.jpg!)
  buildOldSlabWing({
    x0:21.6,x1:39.3,z0:-12.9,z1:77.9,y0:0.0,y1:32.1,floors:12,axis:"z",hasPlinth:true,isHero:true,
    palette:{
      // Exact 11_estate_2024_4.jpg band sequence: 1F terracotta, 2F forest-green, 3–4F sage, 5F pale-blue, 6–7F bright lime, 8–12F ice-blue
      front:(u,f,fl)=>fl===1?forestWall:fl<=3?sageWall:fl===4?iceBlue:fl<=6?limeWall:iceBlue,
      back: (u,f,fl)=>fl===1?forestWall:fl<=3?sageWall:(u>0.38&&u<0.55&&fl>=5)?peachWall:fl<=6?limeWall:iceBlue,
      gable:(u,f,fl)=>fl===1?forestWall:fl<=3?sageWall:fl===4?iceBlue:fl<=6?limeWall:iceBlue
    }
  });

  // 7B. Nam Yiu House (南堯樓, CSDI 74762: X [-58.4, -40.6], Z [-52.6, 77.8], Y 5.3 → 31.5 m, 10F, 10_estate_2024_3.jpg!)
  // Triple-section 130 m hillside Old Slab with two protruding pale-blue central stair/lift towers!
  buildOldSlabWing({
    x0:-58.3,x1:-42.2,z0:-52.6,z1:77.8,y0:5.3,y1:31.5,floors:10,axis:"z",isHero:true,
    palette:(u,f,fl)=>fl<=1?forestWall:fl<=4?limeWall:fl===5?mintWall:iceBlue
  });
  // Two iconic protruding pale ice-blue stair/lift towers on East face of Nam Yiu House (Z=-8.9 & Z=34.0, exact CSDI bumps, 10_estate_2024_3.jpg!)
  for(const tz of [-8.9,34.0]){
    box(body,limeWall,-41.4,5.3+5.4,tz,2.4,10.8,7.1);
    box(body,iceBlue, -41.4,5.3+19.2,tz,2.4,17.2,7.1);
    box(roof,iceBlue, -41.4,33.1,tz,2.4,2.8,7.1);
    if(!far){
      for(let fy=8.2;fy<31.0;fy+=2.4) box(body,winDark,-40.15,fy,tz,0.12,0.72,3.4);
    }
  }

  // 7C. Nam Wai House (南偉樓, CSDI 75493: X [-70.1, 20.0], Z [-84.9, -67.0], Y 2.5 → 32.0 m, 11F)
  buildOldSlabWing({
    x0:-70.0,x1:19.9,z0:-84.8,z1:-67.1,y0:2.5,y1:32.0,floors:11,axis:"x",
    palette:(u,f,fl)=>fl<=1?forestWall:fl<=4?limeWall:fl===5?sageWall:iceBlue
  });

  // 7D. Nam Yat House (南逸樓, CSDI 78017: L-shaped upper hillside block, Y 5.4 → 31.4 m, 10F, 12_overlook.jpg!)
  buildOldSlabWing({
    x0:-76.4,x1:17.5,z0:-129.0,z1:-112.2,y0:5.4,y1:31.4,floors:10,axis:"x",
    palette:(u,f,fl)=>fl<=1?sageWall:fl<=4?limeWall:iceBlue
  });
  buildOldSlabWing({
    x0:5.8,x1:23.0,z0:-169.3,z1:-128.0,y0:5.4,y1:31.4,floors:10,axis:"z",
    palette:(u,f,fl)=>fl<=1?sageWall:fl<=4?limeWall:iceBlue
  });

  // 7E. Nam Tai House (南泰樓, CSDI 74767: stepped twin slab along Tai Hang Tung Rd, Y 0.0 → 31.9 m, 12F, 26_estate_2015.jpg!)
  buildOldSlabWing({
    x0:36.9,x1:51.8,z0:-71.6,z1:-24.8,y0:0.0,y1:31.9,floors:12,axis:"z",hasPlinth:false,
    palette:(u,f,fl)=>fl<=2?sageWall:fl<=5?limeWall:fl<=7?mintWall:iceBlue
  });
  buildOldSlabWing({
    x0:45.1,x1:59.6,z0:-113.0,z1:-68.0,y0:0.0,y1:31.9,floors:12,axis:"z",hasPlinth:false,
    palette:(u,f,fl)=>fl<=2?forestWall:fl<=5?mintWall:fl<=7?limeWall:iceBlue
  });

  // 7F. Nam Ming House (南明樓, CSDI 77757: stepped twin slab at NE end, Y 0.0 → 32.0 m, 12F, 13_nam_ming.jpg & 12_overlook.jpg!)
  buildOldSlabWing({
    x0:53.0,x1:68.2,z0:-164.8,z1:-119.3,y0:0.0,y1:32.0,floors:12,axis:"z",
    palette:(u,f,fl)=>fl<=2?sageWall:fl<=5?limeWall:fl<=7?mintWall:iceBlue
  });
  buildOldSlabWing({
    x0:44.4,x1:59.2,z0:-207.7,z1:-161.1,y0:0.0,y1:32.0,floors:12,axis:"z",
    palette:(u,f,fl)=>fl<=2?forestWall:fl<=5?mintWall:fl<=7?limeWall:iceBlue
  });

  // Estate Substations (CSDI 76391, 256667, 77113 — crisp pale mint-green concrete utility pavilions, seen in 10_estate_2024_3.jpg!)
  box(body,mintWall, 15.1,2.10,-49.0,5.7,4.2,10.5);
  box(body,warmWhite,15.1,4.32,-49.0,5.9,0.24,10.7);
  box(body,mintWall, -0.75,2.15,49.8,6.0,4.3,11.0); // Nam Shan Ext Art Ctr Substation (10_estate_2024_3.jpg right foreground!)
  box(body,railSage, -0.75,4.70,49.8,5.8,0.85,10.8);
  box(body,mintWall,-42.7,7.35,-138.5,11.2,3.9,5.8);

  // =========================================================================
  // 8. SITE TOPOGRAPHY, TERRACED COURTYARDS, BASKETBALL COURT, ROADS & TREES (scenery)
  // =========================================================================
  // Lower main estate base ground plane (y = -0.30 → 0.0 m)
  const SITE_POLY=[
    [-106,-218],[82,-218],[86,-100],[74,40],[70,160],[60,206],[12,208],[-106,162]
  ];
  slab(ground,sidewalk,SITE_POLY,-0.35,0.35);

  // Mid terrace supporting Nam Wai House & central courtyard ramp (y = 0.0 → 2.5 m)
  const MID_TERRACE=[[-98,-112],[28,-112],[28,-60],[-34,-60],[-34,82],[-98,82]];
  slab(ground,limeWall,MID_TERRACE,0.0,2.35);
  slab(ground,sidewalk,MID_TERRACE,2.35,0.15);

  // Upper hillside terrace supporting Nam Yiu House, Nam Yat House & Nam Shan Chuen Rd (y = 2.5 → 5.3 m, 10_estate_2024_3.jpg!)
  const UPPER_TERRACE=[[-104,-178],[28,-178],[28,-108],[-37,-108],[-37,84],[-104,84]];
  slab(ground,limeWall,UPPER_TERRACE,2.50,2.65);
  slab(ground,sidewalk,UPPER_TERRACE,5.15,0.15);
  // Green hillside planting slope west of Nam Yiu / Nam Yat
  slab(ground,grassMat,[[-106,-200],[-68,-200],[-68,84],[-106,84]],5.28,0.18);

  // Iconic green concrete pedestrian ramp descending along Nam Yiu House retaining wall (10_estate_2024_3.jpg!)
  beam(ground,sidewalk,[-34.5,5.15,64.0],[-34.5,0.15,16.0],3.2,0.32);
  beam(ground,railSage,[-32.9,6.05,64.0],[-32.9,1.05,16.0],0.08,0.08);
  box(ground,limeWall,-34.5,2.45,40.0,3.2,4.9,48.0);

  // Central Estate Open Courtyard & Diagonal Basketball Court (OSM way/443917837, center (-9.8, -29.0))
  {
    const bcx=-9.8,bcz=-29.0,bang=pi*0.25;
    box(ground,courtBlue,bcx,0.04,bcz,28.5,0.08,18.0,bang);
    box(ground,courtRed, bcx,0.09,bcz,25.6,0.04,15.0,bang);
    box(ground,courtLine,bcx,0.12,bcz,0.12,0.02,14.8,bang);
    // Two basketball hoops at court ends
    for(const s of [-1,1]){
      const hx=bcx+s*Math.cos(bang)*12.2,hz=bcz-s*Math.sin(bang)*12.2;
      tube(ground,railSilver,hx,1.65,hz,0.07,3.3,0.07,8);
      box(ground,warmWhite,hx-s*Math.cos(bang)*0.55,3.20,hz+s*Math.sin(bang)*0.55,0.08,1.05,1.65,bang);
    }
  }
  // Central estate open garden plaza & planter beds (OSM way/449859080, Z [-5, 52], X [-5, 13])
  box(ground,grassMat,4.0,0.32,22.0,14.0,0.58,42.0);
  box(ground,curbGrey,4.0,0.34,22.0,14.6,0.62,42.6);
  box(ground,grassMat,4.0,0.66,22.0,13.6,0.06,41.6);

  // Covered estate walkways connecting Nam On / Nam Tai / central court (OSM shelters)
  for(const [wx,wz,wl,wa] of [[18.0,-16.0,22.0,0],[35.0,-82.0,18.0,0],[51.5,90.0,56.0,0]]){
    box(ground,tileEmerald,wx,3.05,wz,2.8,0.18,wl,wa);
    for(let d=-wl*0.45;d<=wl*0.45;d+=5.5){
      tube(ground,lampGreen,wx-1.1,1.5,wz+d,0.07,3.0,0.07,6);
      tube(ground,lampGreen,wx+1.1,1.5,wz+d,0.07,3.0,0.07,6);
    }
  }

  // TAI HANG TUNG ROAD (East frontage, OSM ways 186761972 / 186761964 / 493767595 / 78516536) & TAI HANG SAI ST
  const ROAD_SEGS=[
    [[78,-82],[68,-19],[62,18],[58,58],[59,106],[62,140],[58,155],[47,170],[34,191],[26,204]], // Tai Hang Tung Rd
    [[26,200],[3,186],[-26,174],[-94,156]],                                                     // Tai Hang Sai St
    [[-99,74],[-101,-19],[-104,-112],[-98,-148],[-76,-172],[-20,-196],[35,-216]]                // Nam Shan Chuen Rd (upper terrace)
  ];
  for(let ri=0;ri<ROAD_SEGS.length;ri++){
    const pts=ROAD_SEGS[ri],rw=ri===0?14.5:ri===1?11.5:10.5;
    const ry=ri===2?5.25:0.04;
    for(let i=0;i<pts.length-1;i++){
      const {w:len,panel}=edge(pts[i],pts[i+1]);
      panel(ground,asphalt,0,ry,0,len+1.5,0.10,rw);
      panel(ground,courtLine,0,ry+0.06,0,len*0.86,0.02,0.16);
    }
  }
  // Sloped Nam Shan Chuen Rd ramp connecting Tai Hang Sai St (y=0.04 at [-94,156]) smoothly up to upper terrace (y=5.25 at [-99,74])
  for(let k=0;k<12;k++){
    const f0=k/12,f1=(k+1)/12,fm=(f0+f1)*0.5;
    const x0=-94-5*f0,z0=156-82*f0,x1=-94-5*f1,z1=156-82*f1;
    const {w:len,panel}=edge([x0,z0],[x1,z1]);
    panel(ground,asphalt,0,0.04+5.21*fm,0,len+0.6,0.18,10.5);
  }
  // Yellow/white zebra pedestrian crossing strips directly in front of Octagonal Pavilion (14/16/25_estate_2024_0215.jpg!)
  for(let i=-3;i<=3;i++){
    box(ground,yellowLine,38.0+i*1.15,0.11,185.0-i*0.65,0.48,0.02,3.8,0.52);
    box(ground,yellowLine,24.5+i*1.05,0.11,194.2+i*0.55,0.48,0.02,3.4,-0.48);
  }
  // Verified KMB/CTB Bus Stops along Tai Hang Tung Road (OSM: 南山邨南安樓 & 南山邨南泰樓)
  for(const [bx,bz] of [[54.5,2.0],[71.0,-104.0]]){
    box(ground,darkMetal,bx,1.45,bz,1.3,2.9,5.4);
    box(ground,warmWhite,bx-0.65,2.85,bz,1.8,0.16,5.8);
    tube(ground,railSilver,bx+0.4,1.5,bz+3.2,0.05,3.0,0.05,6);
    box(ground,yellowLine,bx+0.4,2.55,bz+3.2,0.12,0.65,0.45);
  }

  // Mature Tropical Banyan & Flame Trees — EVERY coordinate strictly verified on solid terrain/terrace (ZERO floating!)
  const TREES=[
    // Ground-level trees (y=0.0) along Tai Hang Tung Rd, Octagonal Pavilion & Central Court
    [13.5,0.0,174.5,11.5], // Iconic giant banyan tree left of Octagonal Pavilion (14/16/25/38 photos!)
    [4.5, 0.0,173.5, 9.8],
    [49.0,0.0,132.0, 9.2],
    [49.0,0.0, 72.0, 9.5],
    [49.5,0.0, 26.0,10.2], // Trees along Nam On House street front (11_estate_2024_4.jpg)
    [51.5,0.0,-18.0,10.5], // Trees along Nam Tai House (26_estate_2015.jpg)
    [64.0,0.0,-76.0, 9.8],
    [71.0,0.0,-132.0,9.5], // Trees along Nam Ming House (13_nam_ming.jpg)
    [71.0,0.0,-168.0,9.2],
    [4.0, 0.6, 36.0, 9.4], // Central courtyard garden trees (10_estate_2024_3.jpg)
    [4.0, 0.6, 10.0, 9.8],
    [11.0,0.0,-12.0, 9.0],
    [26.0,0.0,-44.0, 9.5],
    [-18.0,0.0, 22.0,9.2],
    [-20.0,0.0, 62.0,8.8],
    // Podium Level 1 trees (y=5.1) near Dai Pai Dong & West Plaza (04/18/19_daipaidong photos!)
    [-51.5,5.1,152.5,10.2], // Flame tree overhanging Dai Pai Dong west side (18_daipaidong_3.jpg & 19_daipaidong_5.jpg!)
    [-53.5,5.1,132.0, 8.6], // Tree between Carpark & Nam Fung House (04_playground_2.jpg!)
    // Mid-terrace trees (y=2.5) south of Nam Wai House
    [-18.0,2.5,-63.0, 9.0],
    [-46.0,2.5,-63.0, 8.8],
    // Upper-terrace hillside trees (y=5.3) along Nam Yiu & Nam Yat Houses
    [-67.0,5.3, 40.0, 9.6],
    [-67.0,5.3,-15.0, 9.8],
    [-82.0,5.3,-78.0,10.0],
    [-82.0,5.3,-132.0,9.8],
    [-34.0,5.3,-145.0,9.4],
    [-12.0,5.3,-152.0,9.2]
  ];
  for(const [tx,ty,tz,th] of TREES) tree(ground,tx,ty,tz,th);

  // =========================================================================
  // 9. CLOSE-UP DETAILS & ALL 6 BLENDER 5.2.6 ASSETS (mapExterior & viewer ONLY!)
  // =========================================================================
  let closeRefs=null;
  if(!far&&window.namShanEstateDetails){
    closeRefs=window.namShanEstateDetails(kit,{
      ARCH_SETS,Y_DECK,PAV_X,PAV_Z,NL_Y0,NL_FLH,NL_FLOORS,CANOPY_X,CANOPY_Z,
      archGreen,archOchre,archWhite,tileEmerald,lampGreen,nightLamp,nightCorr,
      puddleMat,railSilver,railMint,darkMetal,warmWhite,creamWall,curbGrey,
      awningGreen,limeRib,terraBase,pebbleDado,shopGlow,grassMat,yellowLine,
      iceBlue,limeWall,sageWall,forestWall
    });
  }

  // Dynamic view hook: night view lights up all 9 corridor fluorescent strips, warm swan-neck lamps & dai pai dong!
  root.userData.setPreviewView=viewId=>{
    const isNight=(viewId==="night");
    hk.strength.value=isNight?0.16:1.0;
    nightCorr.emissiveIntensity=isNight?2.45:0.22;
    nightLamp.emissiveIntensity=isNight?2.80:0.35;
    nightWarm.emissiveIntensity=isNight?1.05:0.0;
    nightCool.emissiveIntensity=isNight?0.90:0.0;
    shopGlow.emissiveIntensity=isNight?1.55:0.25;
    if(closeRefs&&closeRefs.setNight) closeRefs.setNight(isNight);
  };

  // =========================================================================
  // 10. VIEWER CAMERAS (all 8 registered views in landmark.json)
  // =========================================================================
  return done({
    orbit:      {target:[-8,16,-14],       theta:-0.52, phi:1.06, span:246, frameWidth:460},
    courtyard:  {target:[33.2,16.4,139.65],theta:-1.5708,phi:1.75,distance:30.2,fieldOfView:66,
                 note:"街市天台平台遊樂場人眼視角望向南樂樓三面薄荷綠開放走廊峽谷與三色半圓攀爬鐵架"},
    arches:     {target:[18.5,10.2,139.65],theta:0.56,  phi:1.40, distance:11.6, fieldOfView:54,
                 note:"三色半圓拱形攀爬鐵架（深綠／橙黃／素白）配綠藍格仔安全地墊與南豐樓山嶺壁畫"},
    pavilion:   {target:[26.5,7.6,177.0],  theta:0.28,  phi:1.46, distance:34.5, fieldOfView:52,
                 note:"大坑東道望向南山商場兩層八角綠琉璃瓦涼亭、行人天橋與南樂樓"},
    daipaidong: {target:[-31.5,8.2,144.5], theta:0.62,  phi:1.44, distance:28.0, fieldOfView:54,
                 note:"一樓平台熟食大排檔綠琉璃瓦亭、帆布帳篷、摺檯膠凳、南山商場牌匾與街市檔口"},
    blocks:     {target:[-4,18,-25],       theta:0.78,  phi:1.18, distance:178.0,fieldOfView:50,
                 note:"南安樓、南堯樓、南偉樓、南逸樓、南泰樓與南明樓舊長型粉綠公屋群及中央球場"},
    roofs:      {target:[-10,18,-10],      theta:1.5708,phi:0.18, span:225, frameWidth:445},
    night:      {target:[33.2,16.2,139.65],theta:-1.5708,phi:1.76,distance:29.5,fieldOfView:66,
                 lightScale:[0.20,0.24,0.18], exposure:1.30,
                 note:"平台遊樂場夜色 · 九層開放走廊光管帶、鵝頸街燈、雨後水窪微光與三色攀爬鐵架"}
  });
};
