// 金魚街（通菜街北段 · Goldfish Market, Tung Choi Street North, Mong Kok, state: 2025-08)
// Local metres with heading=349.44°: -Z points north along Tung Choi Street toward Nullah Rd,
// +Z points south toward Bute Street, -X is the West row (45-49 Bute St & 175A-187 Tung Choi St),
// +X is the East row (51-55 Bute St Ming Fat Mansion & 160-168 Tung Choi St).
// Footprints derived from OSM ways 388818440, 388818446, 388818455, 388818475,
// 388818457, 746310399, 746310398, 746310400 and Hong Kong LandsD Z20 orthophoto.
window.buildGoldfishMarket=detail=>{
  const kit=window.makeLandmarkParts("goldfish",detail);
  const {T,far,hk,pi,glass,metal,mat,box,tube,face,edge,body,base,roof,ground,done}=kit;
  const atlas=detail==="mapExterior";

  // Building wall palettes calibrated to dated photos (2021-2025: 01, 02, 03, 04, 09, 16, 17, 20)
  const pinkTong=mat(0xe6d4d2,.87,.02);       // 49 Bute St luminous pale dusty rose-blush weathered stucco (calibrated to 09.jpg #cec7c9!)
  const pinkBand=mat(0xc8aeab,.85,.02);       // 49 Bute St deeper dusty rose horizontal reveal band
  const pinkTrim=mat(0xebe4e0,.82,.02);       // 49 Bute St warm off-white bullnose cornice & 1/F curved band
  const peachWall=mat(0xcab09c,.88,.02);      // 45-47 Bute St dusty apricot-peach weathered stucco
  const creamWall=mat(0xc8c3b8,.88,.02);      // 177-179 Tung Choi St rain-streaked off-white concrete
  const sageWall=mat(0xb4bcb4,.86,.02);       // 181-187 Wing Ying Bldg weathered sage-grey mosaic
  const ochreWall=mat(0xc5baa5,.88,.02);      // 51-55 Ming Fat Mansion heavily weathered warm-grey concrete (04.jpg)
  const ochreAccent=mat(0x8c8d82,.86,.03);    // Ming Fat weathered muted grey-olive spandrel & trim (non-mirror!)
  const butterWall=mat(0xc9bc9a,.88,.02);     // 160 Tung Choi St muted butter-ochre tong lau stucco
  const greenTrim=mat(0x5a7364,.84,.03);      // 160 Tung Choi St muted green window trim
  const salmonWall=mat(0xc69d8c,.86,.02);     // 162-164 Kwok Kai Bldg salmon-terracotta mosaic (03.jpg 2024-07)
  const creamLedge=mat(0xdad1c2,.83,.02);     // Kwok Kai crisp pale-cream horizontal floor ledges
  const blueGreyWall=mat(0xa9b3b8,.86,.02);   // 166-168 Tung Choi St weathered blue-grey mosaic
  const darkConcrete=mat(0x737574,.92,.02);   // weathered concrete rear/parapet/soffit slabs
  const roofDeck=mat(0x8c8b85,.94,.01);       // stained weathered concrete flat roof
  const roofTank=mat(0xb0ada5,.88,.02);       // rooftop water tanks & stair penthouses
  const darkSteel=metal(0x282d32,.30);        // window casements, grilles & steel frames
  const galvSteel=metal(0x8e969c,.42);        // galvanized frames, rails, poles & pipes
  const shutterGrey=metal(0x646b71,.36);      // rolled shopfront shutters
  const shopWall=mat(0x7c8284,.88,.02,{emissive:0x222628,emissiveIntensity:.35}); // weathered painted concrete shop interior walls
  const shopCeiling=mat(0xa8aca8,.88,.01,{emissive:0x525858,emissiveIntensity:.42}); // fluorescent-lit off-white shop ceiling (never crushed black under occlusion!)
  const shopFloor=mat(0x947264,.72,.04,{emissive:0x46342a,emissiveIntensity:.38});   // warm lit damp terracotta-tiled aquarium shop floor (20.jpg!)
  const acWhite=mat(0xcacdc8,.72,.06);        // weathered off-white AC housings
  const winGlass=glass("windows",0x1c2830,.36,36,2.4);
  const shopGlass=glass("shopfront",0x24343e,.28,6,2.0);

  // Distant-tier streetscape materials (narrow 7.8 m 2-lane carriageway matching OSM & 01/02/08.jpg!)
  const tarmac=mat(0x3f4348,.94,.01);
  const brickWalk=mat(0x985e52,.90,.01);
  const kerbGrey=mat(0x969a9c,.88,.02);
  const laneConc=mat(0x6b6e70,.92,.01);
  const yellowPaint=mat(0xd8ae32,.78,.02);
  const whitePaint=mat(0xe0e3e4,.78,.02);

  // Glowing aquarium & lighting materials (boosted in "night" view)
  const tankAqua=mat(0x22c4e4,.24,.06,{emissive:0x14b0dc,emissiveIntensity:.82});
  const tankCobalt=mat(0x247ee4,.24,.06,{emissive:0x1b66dc,emissiveIntensity:.80});
  const tankEmerald=mat(0x22bc86,.26,.05,{emissive:0x16a270,emissiveIntensity:.72});
  const tankViolet=mat(0x7868e4,.26,.06,{emissive:0x5e48dc,emissiveIntensity:.76});
  const fluoroTube=mat(0xf5fbff,.18,0,{emissive:0xdbf4ff,emissiveIntensity:1.15});
  const warmShop=mat(0xffe0a4,.32,0,{emissive:0xffc668,emissiveIntensity:.58});
  const fishOrange=mat(0xff4a08,.26,.04,{emissive:0xf03d00,emissiveIntensity:.65});
  const bagPlastic=mat(0xe8f6ff,.08,.10,{transparent:true,opacity:.58,depthWrite:false});

  // Authentic gritty Mong Kok corrugated-iron & weathered dark canopy palette (ZERO candy beach stripes!)
  const awningMats=[
    mat(0x3a4147,.72,.28),  // weathered dark slate-grey corrugated iron
    mat(0x2e423b,.76,.22),  // faded Mong Kok dark forest-green metal canopy
    mat(0x4c433d,.78,.24),  // oxidized rust-brown iron roof sheet
    mat(0x2e3b49,.74,.24),  // dark charcoal-navy iron canopy
    mat(0x52575a,.68,.32),  // aged galvanized corrugated steel
  ];

  // Quarter-circle curved wall/slab segment (for 49 Bute St SE corner & Ming Fat SW corner)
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

  // Specs passed cleanly into close/details.js -> close/{materials,facades,shops,street}.js
  const shopSpecs=[];
  const buteShopSpecs=[];
  const signSpecs=[];
  const cornerBalconies=[];
  const facadeSpecs=[];
  const roofSpecs=[];
  const pipeSpecs=[];
  const nightWindows=[];

  // Ground-floor open recessed aquarium shopfront along a street edge e (+t faces Tung Choi St!)
  // Recesses cleanly from t=0 inward to t=-3.40 m, NEVER obstructed by any solid core!
  function buildAquariumShop(e,uCenter,bayW,gfH,shopInfo){
    const dep=3.40,openH=3.08,pierW=0.38;
    const clearW=bayW-pierW;
    e.panel(ground,shopFloor,uCenter,0.12,-dep/2,bayW,0.16,dep+0.20);
    e.panel(body,shopCeiling,uCenter,openH+0.14,-dep/2,bayW,0.28,dep);
    e.panel(body,shopWall,uCenter,gfH/2,-dep-0.16,clearW-0.06,gfH-0.12,0.24);
    for(const s of [-1,1]){
      e.panel(body,shopInfo.pierMat||creamWall,uCenter+s*(bayW/2),gfH/2,-dep/2,pierW,gfH,dep);
    }
    e.panel(body,shopInfo.pierMat||creamWall,uCenter,(openH+gfH)/2,-0.16,bayW,gfH-openH,0.34);

    const tMat=[tankAqua,tankCobalt,tankEmerald,tankViolet][shopInfo.theme%4];
    const tMat2=[tankCobalt,tankAqua,tankViolet,tankEmerald][shopInfo.theme%4];
    if(far){
      const shU=shopInfo.hasStairLeft?(uCenter+0.59):uCenter;
      const shW=shopInfo.hasStairLeft?(clearW-1.32):clearW;
      e.panel(base,shutterGrey,shU,openH-0.10,-0.12,shW,0.28,0.26);
      if(shopInfo.isPharmacy){
        e.panel(base,warmShop,uCenter,1.52,-dep+0.26,clearW-0.24,2.14,0.22);
      }else{
        e.panel(base,tMat,uCenter,1.52,-dep+0.26,clearW-0.24,2.08,0.22);
        for(const s of [-1,1]){
          e.panel(base,tMat2,uCenter+s*(clearW/2-0.22),1.52,-dep*0.56,0.20,1.90,dep*0.64);
        }
        for(const s of [-1,1]){
          e.panel(base,fishOrange,uCenter+s*(clearW/2-0.46),1.48,0.06,0.72,1.42,0.12);
        }
      }
      e.panel(base,fluoroTube,uCenter,openH-0.26,-0.25,clearW-0.3,0.08,0.10);
      if(!shopInfo.noAwning){
        const aMat=awningMats[shopInfo.awning%awningMats.length];
        e.panel(base,aMat,uCenter,openH+0.02,0.58,bayW-0.14,0.10,1.18);
      }
      e.panel(base,shopInfo.fasciaColor||warmShop,uCenter,gfH-0.24,0.16,bayW-0.16,0.66,0.12);
    }else{
      shopSpecs.push({e,uCenter,bayW,clearW,dep,openH,gfH,tMat,tMat2,...shopInfo});
    }
  }

  // Register upper-floor facade strip
  function addFacadeBand(e,u0,u1,yBot,yTop,wallMat,trimMat,opts={}){
    if(far){
      const span=u1-u0,nBays=opts.bays||Math.max(1,Math.round(span/3.4));
      const bw=span/nBays,isRear=Boolean(opts.rear);
      if(!isRear) e.panel(body,trimMat,(u0+u1)/2,yBot+0.08,opts.balcony?0.22:0.12,span+0.06,0.16,opts.balcony?0.46:0.24);
      for(let i=0;i<nBays;i++){
        const uc=u0+(i+0.5)*bw;
        const winW=isRear?Math.min(1.35,bw*0.46):Math.min(bw-0.42,2.75);
        const winH=isRear?1.20:1.52;
        const yc=yBot+(isRear?1.0:1.05)+winH/2;
        e.panel(body,winGlass,uc,yc,0.04,winW,winH,0.04);
        e.panel(body,darkSteel,uc,yc,0.065,winW,0.05,0.04);
      }
    }else{
      facadeSpecs.push({e,u0,u1,yBot,yTop,wallMat,trimMat,...opts});
    }
  }

  // Helper: build a mid-century Mong Kok composite tenement block (distinct architectural style per block!)
  function buildTenementBlock(cfg){
    const {
      id,x0,x1,z0,z1,floors,gfH,flH,wallMat,trimMat,side,shops,seed,style,
      lightwellZ=null,roofHut=true,openSouth=false,openNorth=false,
      stairSlot=false,fins=false,eyebrows=false,rearNotchNE=false
    }=cfg;
    const totalH=gfH+(floors-1)*flH;
    const paraH=1.08;
    const wX=x1-x0,lZ=z1-z0;
    const midX=(x0+x1)/2,midZ=(z0+z1)/2;
    const shopDep=3.40;

    // 1. Structural Core: full-height rear core + upper cantilevered bay above 3.40 m recessed shops
    if(side==="W"){
      const coreX1=x1-shopDep;
      if(lightwellZ){
        const [lw0,lw1]=lightwellZ;
        const backX1=x1-5.8;
        box(body,wallMat,(x0+backX1)/2,totalH/2,midZ,backX1-x0,totalH,lZ);
        box(body,wallMat,(backX1+coreX1)/2,totalH/2,(z0+lw0)/2,coreX1-backX1,totalH,lw0-z0);
        box(body,wallMat,(backX1+coreX1)/2,totalH/2,(lw1+z1)/2,coreX1-backX1,totalH,z1-lw1);
        box(body,wallMat,(backX1+coreX1)/2,gfH/2,(lw0+lw1)/2,coreX1-backX1,gfH,lw1-lw0);
        box(body,wallMat,(coreX1+x1)/2,gfH+(totalH-gfH)/2,(z0+lw0)/2,shopDep,totalH-gfH,lw0-z0);
        box(body,wallMat,(coreX1+x1)/2,gfH+(totalH-gfH)/2,(lw1+z1)/2,shopDep,totalH-gfH,z1-lw1);
      }else{
        box(body,wallMat,(x0+coreX1)/2,totalH/2,midZ,coreX1-x0,totalH,lZ);
        box(body,wallMat,(coreX1+x1)/2,gfH+(totalH-gfH)/2,midZ,shopDep,totalH-gfH,lZ);
      }
    }else if(rearNotchNE){
      // Exact OSM way/746310400 stepped NE rear lightwell notch for 166-168 Tung Choi St!
      // Front block (x = 8.91..17.56) runs full z0..z1 (-22.36..-12.47);
      // Rear east wing (x = 17.56..23.54) runs z = -19.95..-14.87, leaving authentic NE notch!
      const coreX0=x0+shopDep;
      const stepX=17.56,rnZ0=-19.95,rnZ1=-14.87;
      box(body,wallMat,(coreX0+stepX)/2,totalH/2,midZ,stepX-coreX0,totalH,lZ);
      box(body,wallMat,(x0+coreX0)/2,gfH+(totalH-gfH)/2,midZ,shopDep,totalH-gfH,lZ);
      box(body,wallMat,(stepX+x1)/2,totalH/2,(rnZ0+rnZ1)/2,x1-stepX,totalH,rnZ1-rnZ0);
      // Close north-end ground-floor flank cleanly with wallMat (never exposing dark shopWall!)
      box(body,wallMat,(x0+coreX0)/2,gfH/2,z0+0.18,shopDep,gfH,0.36);
    }else{
      const coreX0=x0+shopDep;
      box(body,wallMat,(coreX0+x1)/2,totalH/2,midZ,x1-coreX0,totalH,lZ);
      box(body,wallMat,(x0+coreX0)/2,gfH+(totalH-gfH)/2,midZ,shopDep,totalH-gfH,lZ);
    }

    const frontE=side==="W"?edge([x1,z1],[x1,z0]):edge([x0,z0],[x0,z1]);
    const backE=rearNotchNE
      ?edge([x1,-14.87],[x1,-19.95])
      :(side==="W"?edge([x0,z0],[x0,z1]):edge([x1,z1],[x1,z0]));
    const southE=edge([x0,z1],[x1,z1]);
    const northE=rearNotchNE?edge([17.56,z0],[x0,z0]):edge([x1,z0],[x0,z0]);
    const neNotchE=rearNotchNE?edge([x1,-19.95],[17.56,-19.95]):null;
    const neStepE=rearNotchNE?edge([17.56,-19.95],[17.56,z0]):null;
    const seNotchE=rearNotchNE?edge([17.56,-14.87],[x1,-14.87]):null;

    // Ground-floor recessed aquarium shopfronts
    const nShops=shops.length;
    const bayW=frontE.w/nShops;
    for(let s=0;s<nShops;s++){
      const uc=-frontE.w/2+(s+0.5)*bayW;
      buildAquariumShop(frontE,uc,bayW,gfH,{...shops[s],pierMat:wallMat,side});
    }

    // Upper floor front, rear & exposed flank facades
    for(let f=1;f<floors;f++){
      const yb=gfH+(f-1)*flH,yt=yb+flH;
      if(lightwellZ&&side==="W"){
        const uLw0=midZ-lightwellZ[1],uLw1=midZ-lightwellZ[0];
        addFacadeBand(frontE,-frontE.w/2+0.25,uLw0-0.12,yb,yt,wallMat,trimMat,{
          bays:2,balcony:true,style,floor:f,floors,seed:seed+f*13,fins,eyebrows
        });
        addFacadeBand(frontE,uLw1+0.12,frontE.w/2-0.25,yb,yt,wallMat,trimMat,{
          bays:2,balcony:true,style,floor:f,floors,seed:seed+f*19,fins,eyebrows
        });
      }else{
        addFacadeBand(frontE,-frontE.w/2+0.22,frontE.w/2-0.22,yb,yt,wallMat,trimMat,{
          bays:cfg.frontBays||Math.max(2,Math.round(frontE.w/3.2)),balcony:cfg.balcony!==false,
          style,floor:f,floors,seed:seed+f*11,stairSlot,fins,eyebrows
        });
      }
      addFacadeBand(backE,-backE.w/2+0.55,backE.w/2-0.55,yb,yt,wallMat,darkConcrete,{
        bays:Math.max(2,Math.round(backE.w/3.4)),rear:true,style,floor:f,floors,seed:seed+f*23
      });
      if(openSouth){
        addFacadeBand(southE,-southE.w/2+1.0,southE.w/2-1.0,yb,yt,wallMat,darkConcrete,{
          bays:3,rear:true,style,floor:f,floors,seed:seed+f*29
        });
      }else if(cfg.upperSouthFrom&&yb>=cfg.upperSouthFrom){
        addFacadeBand(southE,-southE.w/2+1.4,southE.w/2-1.4,yb,yt,wallMat,darkConcrete,{
          bays:3,rear:true,style,floor:f,floors,seed:seed+f*29
        });
      }
      if(openNorth){
        addFacadeBand(northE,-northE.w/2+1.0,northE.w/2-1.0,yb,yt,wallMat,darkConcrete,{
          bays:rearNotchNE?2:3,rear:true,style,floor:f,floors,seed:seed+f*31
        });
        if(neNotchE){
          addFacadeBand(neNotchE,-neNotchE.w/2+0.6,neNotchE.w/2-0.6,yb,yt,wallMat,darkConcrete,{
            bays:2,rear:true,style,floor:f,floors,seed:seed+f*37
          });
        }
        if(neStepE){
          addFacadeBand(neStepE,-neStepE.w/2+0.4,neStepE.w/2-0.4,yb,yt,wallMat,darkConcrete,{
            bays:1,rear:true,style,floor:f,floors,seed:seed+f*41
          });
        }
        if(seNotchE){
          addFacadeBand(seNotchE,-seNotchE.w/2+0.6,seNotchE.w/2-0.6,yb,yt,wallMat,darkConcrete,{
            bays:2,rear:true,style,floor:f,floors,seed:seed+f*43
          });
        }
      }else if(cfg.upperNorthFrom&&yb>=cfg.upperNorthFrom){
        addFacadeBand(northE,-northE.w/2+1.4,northE.w/2-1.4,yb,yt,wallMat,darkConcrete,{
          bays:3,rear:true,style,floor:f,floors,seed:seed+f*31
        });
      }
    }

    // Exposed vertical drainage / soil pipe stacks on front party edges & rear alley
    if(!far){
      pipeSpecs.push({e:frontE,u:-frontE.w/2+0.20,y0:gfH+0.1,y1:totalH+0.3,r:0.055,rust:seed%2===0});
      pipeSpecs.push({e:frontE,u:frontE.w/2-0.20,y0:gfH+0.1,y1:totalH+0.3,r:0.048,rust:seed%2===1});
      for(const uPipe of [-backE.w*0.34,0.0,backE.w*0.34]){
        pipeSpecs.push({e:backE,u:uPipe,y0:0.0,y1:totalH+0.2,r:0.062,rust:uPipe<0,rearDoor:uPipe===0});
      }
      if(neNotchE){
        pipeSpecs.push({e:neNotchE,u:-1.6,y0:0.0,y1:totalH+0.2,r:0.058,rust:true,rearDoor:true});
        pipeSpecs.push({e:neNotchE,u:1.8,y0:0.0,y1:totalH+0.2,r:0.050,rust:false});
      }
      if(lightwellZ&&side==="W"){
        const lwE=edge([x1-5.8,lightwellZ[1]],[x1-5.8,lightwellZ[0]]);
        pipeSpecs.push({e:lwE,u:-0.55,y0:gfH,y1:totalH+0.2,r:0.065,rust:true});
        pipeSpecs.push({e:lwE,u:0.55,y0:gfH,y1:totalH+0.2,r:0.055,rust:false});
      }
    }

    // 3. Rooftop deck, perimeter parapet walls & rooftop water-tank / stair penthouse
    if(rearNotchNE){
      const stepX=17.56,rnZ0=-19.95,rnZ1=-14.87;
      box(roof,roofDeck,(x0+stepX)/2,totalH+0.06,midZ,stepX-x0-0.25,0.12,lZ-0.25);
      box(roof,roofDeck,(stepX+x1)/2,totalH+0.06,(rnZ0+rnZ1)/2,x1-stepX-0.2,0.12,rnZ1-rnZ0-0.2);
      frontE.panel(roof,wallMat,0,totalH+paraH/2,-0.16,frontE.w,paraH,0.32);
      frontE.panel(roof,trimMat,0,totalH+paraH+0.06,-0.14,frontE.w+0.10,0.12,0.40);
      backE.panel(roof,darkConcrete,0,totalH+paraH/2,-0.16,backE.w,paraH,0.32);
      northE.panel(roof,darkConcrete,0,totalH+paraH/2,-0.16,northE.w-0.68,paraH,0.32);
      neNotchE.panel(roof,darkConcrete,0,totalH+paraH/2,-0.16,neNotchE.w-0.68,paraH,0.32);
      neStepE.panel(roof,darkConcrete,0,totalH+paraH/2,-0.16,neStepE.w-0.68,paraH,0.32);
      seNotchE.panel(roof,darkConcrete,0,totalH+paraH/2,-0.16,seNotchE.w-0.68,paraH,0.32);
      box(roof,darkConcrete,(x0+stepX)/2,totalH+paraH/2,z1-0.16,stepX-x0-0.68,paraH,0.32);
    }else{
      box(roof,roofDeck,midX,totalH+0.06,midZ,wX-0.72,0.12,lZ-0.72);
      frontE.panel(roof,wallMat,0,totalH+paraH/2,-0.16,frontE.w,paraH,0.32);
      frontE.panel(roof,trimMat,0,totalH+paraH+0.06,-0.14,frontE.w+0.10,0.12,0.40);
      backE.panel(roof,darkConcrete,0,totalH+paraH/2,-0.16,backE.w,paraH,0.32);
      southE.panel(roof,darkConcrete,0,totalH+paraH/2,-0.16,southE.w-0.68,paraH,0.32);
      northE.panel(roof,darkConcrete,0,totalH+paraH/2,-0.16,northE.w-0.68,paraH,0.32);
    }
    if(roofHut){
      const hx=side==="W"?(x0+wX*0.36):(x0+5.2);
      const hw=Math.min(4.4,wX*0.32),hl=Math.min(4.4,lZ*0.42);
      box(roof,roofTank,hx,totalH+1.40,midZ,hw,2.8,hl);
      box(roof,darkConcrete,hx,totalH+2.85,midZ,hw+0.24,0.14,hl+0.24);
      box(roof,roofTank,hx+(side==="W"?2.0:-1.8),totalH+1.00,midZ+(lZ>12?3.0:0),2.0,2.0,2.1);
    }
    if(!far) roofSpecs.push({id,x0,x1:rearNotchNE?17.5:x1,z0,z1,y:totalH+0.12,paraH,seed,side});
  }

  // ============================================================================
  // WEST SIDE ROW (x = -9.00 m facing East onto Tung Choi St — continuous party-wall streetwall!)
  // ============================================================================

  // W1. 49 BUTE STREET / 175A TUNG CHOI STREET (1960 Streamline Moderne 6-Storey Rounded Corner Tong Lau!)
  // Verified verbatim from 09.jpg (2021-09-02), 16.jpg (2018-09-07), 20.jpg (2017-07-23) & OSM way/388818440
  // Extends north cleanly to z0 = 4.40 m to form a continuous party-wall streetwall with 177-179 Tung Choi St!
  {
    const x0=-14.70,x1=-9.00,z0=4.40,z1=25.08;
    const R=2.25,cx=x1-R,cz=z1-R; // corner arc center = (-11.25, 22.83)
    const gfH=3.70,mH=3.05,flH=3.15;
    const totalH=19.40;

    // Recessed G/F core (keeps 175A Tung Choi St shops recessed 3.40 m & clears shopWall by 6 cm — zero flicker!)
    box(body,pinkTong,-13.72,gfH/2,13.65,1.96,gfH,18.50);
    box(body,pinkTong,-13.30,gfH/2,22.90,2.80,gfH,1.80);

    // G/F SE SOLID NATURAL STONE-MOSAIC CORNER PIER (distant fallback only; close/shops.js builds isotropic cornerMosaicMat!)
    const mosaicPier=mat(0x7a6552,.78,.06);
    if(far){
      box(base,mosaicPier,-9.48,gfH/2,24.60,0.96,gfH,0.96);
      box(base,mosaicPier,-9.28,gfH/2,22.86,0.56,gfH,0.52);
    }

    // Bute St south-facing recessed G/F shop bay of 49 Bute St: 北京同仁堂 TONG REN TANG (arched black-gold entrance!)
    const w1SouthGF=edge([x0,z1],[-9.96,z1]);
    if(far) w1SouthGF.panel(base,mosaicPier,-w1SouthGF.w/2+0.30,gfH/2,-0.52,0.60,gfH,1.10);
    w1SouthGF.panel(base,shopWall,0.22,gfH/2,-1.65,w1SouthGF.w-0.60,gfH,0.24);
    w1SouthGF.panel(base,pinkTong,0.22,3.44,-0.80,w1SouthGF.w-0.56,0.52,1.64);
    w1SouthGF.panel(ground,shopFloor,0.22,0.12,-0.82,w1SouthGF.w-0.56,0.16,1.68);
    buteShopSpecs.push({
      e:w1SouthGF,uc:0.22,w:w1SouthGF.w-0.64,gfH,
      name:"北京同仁堂",en:"TONG REN TANG",theme:0,dep:1.55,
      fasciaStyle:"tongrentang_arch",mosaicPier
    });

    // Tung Choi St East-facing G/F bay of 北京同仁堂 (z = 22.86..24.22, right beside the corner stone pier, 09.jpg & 16.jpg!)
    const w1TrtEast=edge([x1,24.22],[x1,22.86]);
    w1TrtEast.panel(base,shopWall,0,gfH/2,-1.40,w1TrtEast.w,gfH,0.24);
    w1TrtEast.panel(ground,shopFloor,0,0.12,-0.72,w1TrtEast.w,0.16,1.44);
    buteShopSpecs.push({
      e:w1TrtEast,uc:0,w:w1TrtEast.w-0.06,gfH,
      name:"北京同仁堂",theme:0,dep:1.30,fasciaStyle:"tongrentang_side"
    });

    // Tung Choi St East-facing G/F KOI kiosk bay (z = 21.65..22.86, 09.jpg & 16.jpg!)
    const w1KoiEast=edge([x1,22.86],[x1,21.65]);
    w1KoiEast.panel(base,shopWall,0,gfH/2,-1.35,w1KoiEast.w,gfH,0.24);
    w1KoiEast.panel(ground,shopFloor,0,0.12,-0.68,w1KoiEast.w,0.16,1.36);
    buteShopSpecs.push({
      e:w1KoiEast,uc:0,w:w1KoiEast.w-0.06,gfH,
      name:"KOI",theme:2,dep:1.25,fasciaStyle:"koi_bay"
    });

    // G/F 175A Tung Choi St aquarium shopfronts (z = 4.40..21.65: 4 recessed bays + 49 Bute St recessed residential lobby!)
    // Bay 0 spans z = 16.20..21.65 (5.45 m) so spatial probe at z=19.2 shoots unobstructed into 175A 恆輝水族!
    // 100% photo-verified verbatim signage from 20.jpg (恆輝水族 / 專業水族設計 / 水草3送1), 05.jpg & 10.jpg (海霸水族 / 創興水族)!
    const w1East=edge([x1,21.65],[x1,z0]);
    const w1BaySpecs=[
      {w:5.45,name:"恆輝水族",num:"175A",theme:0,awning:0,noAwning:true,hasStairLeft:true,heroShop:true,fasciaStyle:"hangfai",fasciaColor:whitePaint},
      {w:3.94,name:"專業水族設計",sub:"水草3送1",theme:2,awning:1,heroShop:true,fasciaStyle:"proaqua",fasciaColor:whitePaint},
      {w:3.93,name:"海霸水族",theme:1,awning:2,heroShop:true,fasciaStyle:"haiba",fasciaColor:whitePaint},
      {w:3.93,name:"創興水族",theme:3,awning:3,heroShop:true,fasciaStyle:"chonghing",fasciaColor:mat(0x285694,.55,.04)},
    ];
    let curU=-w1East.w/2;
    for(const bs of w1BaySpecs){
      buildAquariumShop(w1East,curU+bs.w/2,bs.w,gfH,{...bs,pierMat:pinkTong,side:"W"});
      curU+=bs.w;
    }

    // 1/F Curved Commercial Mezzanine (y = 3.70..6.75: iconic seamless curved white Z-ONE HAIR SALON fascia + clear wrap glass!)
    // Non-overlapping Y stacks (pinkTrim fascia y=3.70..4.54, pinkTong upper 1/F y=4.56..6.75) eliminate coplanar z-fighting!
    box(body,pinkTrim,-11.08,gfH+0.42,21.20,4.16,0.84,3.26);
    box(body,pinkTrim,-13.00,gfH+0.42,23.95,3.44,0.84,2.34);
    curvedBand(body,pinkTrim,cx,cz,1.88,2.38,gfH,gfH+0.84,0,pi/2,18);
    // Warm recessed 1/F salon core behind clear wrap glass (close/shops.js adds salon interior, chandelier & posters!)
    curvedBand(body,warmShop,cx,cz,0,1.42,gfH+0.86,gfH+mH-0.18,0,pi/2,12);
    curvedBand(body,pinkTrim,cx,cz,1.85,2.36,gfH+mH-0.18,gfH+mH+0.02,0,pi/2,18);
    box(body,pinkTong,-11.20,gfH+0.86+(mH-0.86)/2,21.20,3.90,mH-0.86,3.20);
    box(body,pinkTong,-13.00,gfH+0.86+(mH-0.86)/2,23.20,3.34,mH-0.86,1.40);
    // Recessed 1/F behind lightwell notch (z = 13.80..19.60, recessed to x = -11.30!)
    box(body,pinkTong,-12.60,gfH+mH/2,16.70,2.60,mH,5.80);
    // North wing 1/F glazed commercial mezzanine (z = 4.40..13.80, projecting to x = -9.00, 16.jpg bottom right!)
    box(body,pinkTrim,-11.08,gfH+0.34,9.10,4.20,0.68,9.40);
    box(body,pinkTong,-11.20,gfH+0.70+(mH-0.70)/2,9.10,4.40,mH-0.70,9.40);
    if(far){
      curvedBand(body,shopGlass,cx,cz,1.92,1.98,gfH+0.86,gfH+mH-0.16,0,pi/2,14);
      w1SouthGF.panel(body,shopGlass,0.08,gfH+1.88,-0.10,w1SouthGF.w-0.24,1.92,0.06);
    }
    // Straight 1/F top cornice on Bute St terminating cleanly at curve tangent x = cx (-11.25)!
    const w1SouthCornice=edge([x0,z1],[cx,z1]);
    w1SouthCornice.panel(body,pinkTrim,0.0,gfH+mH-0.08,0.08,w1SouthCornice.w+0.04,0.20,0.44);
    addFacadeBand(edge([x1,13.80],[x1,z0]),-4.5,4.5,gfH+0.70,gfH+mH,pinkTong,pinkTrim,{
      bays:3,balcony:false,style:"ribbon",floor:1,floors:6,seed:41
    });

    // 2/F–5/F Streamline Moderne Curved Corner Tong Lau WITH DEEP 2.30 m RECESSED LIGHTWELL & 4-STOREY PROJECTING BALCONY WING!
    // Exact match to 09.jpg (2021-09-02) & 16.jpg (2018-09-07):
    //   1) Front curved corner wing: z = 19.60..22.83 + corner arc (cx=-11.25, cz=22.83)
    //   2) Deep recessed lightwell notch: z = 13.80..19.60, recessed 2.30 m inward to x = -11.30!
    //   3) North 4-storey projecting cantilevered balcony wing: z = 4.40..13.80, projecting back out to x = -9.00!
    box(body,pinkTong,-11.08,(gfH+mH+totalH)/2,21.21,4.16,totalH-gfH-mH,3.23);
    box(body,pinkTong,-12.50,(gfH+mH+totalH)/2,16.70,2.40,totalH-gfH-mH,5.80); // 2.30 m deep lightwell notch!
    box(body,pinkTong,-11.15,(gfH+mH+totalH)/2,9.10,4.30,totalH-gfH-mH,9.40);  // 4-storey projecting north wing!
    box(body,pinkTong,-12.98,(gfH+mH+totalH)/2,23.95,3.44,totalH-gfH-mH,2.26);

    // Continuous flat top roofline beam & soffit bridging across the lightwell notch (non-overlapping x/z -> zero flicker!)
    box(body,pinkTrim,-10.36,totalH-0.24,16.70,1.76,0.44,5.76);
    box(body,pinkTong,-9.22,totalH-0.14,16.70,0.44,0.66,5.80);

    // Curved inner wall drum behind the 4 cantilevered balconies (close/facades.js adds 14-pane curved windows & 3/F-4/F iron cages!)
    if(far) curvedBand(body,winGlass,cx,cz,1.94,2.04,gfH+mH,totalH,0,pi/2,14);
    curvedBand(body,pinkTong,cx,cz,0,1.90,gfH+mH,totalH,0,pi/2,12);

    const w1EastFront=edge([x1,22.83],[x1,19.60]);
    const w1NotchSouthCheek=edge([-11.30,19.60],[x1,19.60]); // facing north into lightwell
    const w1EastNotch=edge([-11.30,19.60],[-11.30,13.80]);   // recessed lightwell back wall
    const w1NorthWingSouth=edge([-11.30,13.80],[x1,13.80]);  // south cheek of north projecting balcony wing (09.jpg!)
    const w1EastNorth=edge([x1,13.80],[x1,z0]);              // east face of north projecting balcony wing
    const w1SouthUp=edge([x0,z1],[cx,z1]);
    const w1West=edge([-13.15,z0],[-13.15,21.16]);

    for(let f=0;f<4;f++){
      const yb=gfH+mH+f*flH,yt=yb+flH;
      if(far){
        curvedBand(body,pinkTong,cx,cz,2.04,2.35,yb,yb+1.16,0,pi/2,12);
        curvedBand(body,pinkTrim,cx,cz,2.04,2.54,yt-0.18,yt,0,pi/2,12);
      }else{
        cornerBalconies.push({cx,y:yb,cz,r:0,mat:pinkTong,floor:f+2,bldg:"w1"});
      }
      addFacadeBand(w1EastFront,-w1EastFront.w/2+0.08,w1EastFront.w/2-0.08,yb,yt,pinkTong,pinkTrim,{
        bays:1,balcony:true,style:"streamline",floor:f+2,floors:6,seed:101+f*7
      });
      addFacadeBand(w1EastNotch,-w1EastNotch.w/2+0.30,w1EastNotch.w/2-0.30,yb,yt,pinkTong,pinkBand,{
        bays:2,balcony:false,style:"notch",floor:f+2,floors:6,seed:118+f*11
      });
      // North projecting 4-storey balcony wing: crisp stacked cantilevered slabs wrapping BOTH south cheek & east face (09.jpg & 16.jpg!)
      addFacadeBand(w1NorthWingSouth,-w1NorthWingSouth.w/2+0.10,w1NorthWingSouth.w/2-0.10,yb,yt,pinkTong,pinkTrim,{
        bays:1,balcony:true,style:"streamline_wing",floor:f+2,floors:6,seed:126+f*13
      });
      addFacadeBand(w1EastNorth,-w1EastNorth.w/2+0.12,w1EastNorth.w/2-0.12,yb,yt,pinkTong,pinkTrim,{
        bays:3,balcony:true,style:"streamline_wing",floor:f+2,floors:6,seed:131+f*9
      });
      addFacadeBand(w1SouthUp,-w1SouthUp.w/2+0.12,w1SouthUp.w/2-0.12,yb,yt,pinkTong,pinkTrim,{
        bays:1,balcony:true,style:"streamline",floor:f+2,floors:6,seed:141+f*5
      });
      addFacadeBand(w1West,-w1West.w/2+0.8,w1West.w/2-0.8,yb,yt,pinkTong,darkConcrete,{
        bays:3,rear:true,style:"rear",floor:f+2,floors:6,seed:191+f*3
      });
      // Subtle recessed cheek overhang lip on south cheek of lightwell
      w1NotchSouthCheek.panel(body,pinkBand,0,yb+0.08,0.06,w1NotchSouthCheek.w,0.14,0.14);
    }
    if(!far){
      // Iconic rust-brown vertical soil pipe running straight down the 49 Bute St lightwell south lip (09.jpg & 16.jpg!)
      const w1NotchLip=edge([x1-0.08,19.65],[x1-0.08,13.80]);
      pipeSpecs.push({e:w1NotchLip,u:-2.82,y0:gfH+0.1,y1:totalH+0.2,r:0.072,rust:true});
      pipeSpecs.push({e:w1EastNotch,u:-1.95,y0:gfH+0.1,y1:totalH+0.2,r:0.050,rust:false});
      pipeSpecs.push({e:w1EastNotch,u:1.95,y0:gfH+0.1,y1:totalH+0.2,r:0.048,rust:true});
      pipeSpecs.push({e:w1West,u:-2.8,y0:0.0,y1:totalH+0.2,r:0.06,rust:true,rearDoor:true});
      pipeSpecs.push({e:w1West,u:3.4,y0:0.0,y1:totalH+0.2,r:0.055,rust:false});
    }

    // Curved Streamline Moderne top cornice, roof deck & complete perimeter parapet (ZERO rooftop shrubs!)
    curvedBand(roof,pinkTrim,cx,cz,0,2.44,totalH,totalH+0.34,0,pi/2,16);
    curvedBand(roof,pinkTong,cx,cz,1.95,2.28,totalH+0.34,totalH+1.05,0,pi/2,16);
    box(roof,roofDeck,-11.15,totalH+0.12,13.65,4.1,0.24,18.4);
    box(roof,roofDeck,-12.98,totalH+0.12,23.95,3.40,0.24,2.16);
    box(roof,pinkTong,-9.16,totalH+0.68,13.65,0.32,1.02,18.5);
    box(roof,darkConcrete,-13.0,totalH+0.68,13.65,0.32,1.02,18.5);
    box(roof,pinkTong,-12.98,totalH+0.68,24.92,3.44,1.02,0.32);
    box(roof,pinkTrim,-12.98,totalH+1.26,24.94,3.50,0.12,0.40);
    box(roof,darkConcrete,-14.54,totalH+0.68,23.95,0.32,1.02,2.24);
    box(roof,roofTank,-11.5,totalH+1.30,9.5,2.6,2.3,3.4);
    if(!far) roofSpecs.push({id:"w1",x0:-13.1,x1:-9.1,z0:4.6,z1:22.6,y:totalH+0.24,paraH:1.02,seed:11,side:"W"});
  }

  // W0. 45–47 BUTE STREET (1960s 6-Storey Warm Apricot-Peach Tong Lau, west of 49 Bute St!)
  // Verified from 09.jpg (2021-09-02), 16.jpg (2018-09-07), 19.jpg (2018-03-17) & OSM way/388818446
  // Authentic deep recessed dark concrete arcade (騎樓底) with hanging spotlights — ZERO striped beach awnings, ZERO misplaced 館賓城金!
  {
    const x0=-26.10,x1=-14.70,z0=4.40,z1=25.08;
    const gfH=3.70,flH=3.14,floors=6,totalH=gfH+5*flH;
    box(body,peachWall,(x0+x1)/2,totalH/2,20.50,x1-x0,totalH,5.60);
    box(body,peachWall,(x0+x1)/2,gfH+(totalH-gfH)/2,24.18,x1-x0,totalH-gfH,1.80); // overhangs deep 1.80 m arcade!
    box(body,peachWall,-20.42,totalH/2,11.10,4.82,totalH,13.40);

    // Bute Street deep recessed ground-floor arcade shops (16.jpg & 19.jpg — ONLY verbatim verified 45-47 Bute St signs!)
    // 47 Bute St 金華冰廳 sits directly adjacent to 49 Bute St (北京同仁堂), with 45 Bute St 明昇找換店 immediately west — ZERO placeholder bays!
    const w0South=edge([x0,z1],[x1,z1]);
    const w0ButeShops=[
      {w:4.60,name:"明昇",sub:"找換店",theme:1,fasciaStyle:"mingshing"},
      {w:6.80,name:"金華冰廳",theme:0,fasciaStyle:"kamwah"},
    ];
    let curW0=-w0South.w/2;
    for(const bs of w0ButeShops){
      const bw=bs.w,uc=curW0+bw/2;
      curW0+=bw;
      for(const s of [-1,1]) w0South.panel(body,peachWall,uc+s*(bw/2),gfH/2,-0.90,0.38,gfH,1.80);
      w0South.panel(body,darkConcrete,uc,3.34,-0.92,bw-0.44,0.48,1.66); // deep solid arcade ceiling soffit (inset cleanly -> zero flicker!)
      w0South.panel(ground,shopFloor,uc,0.12,-0.90,bw,0.16,1.86);
      // Hanging black arcade spotlights under the recessed soffit (16.jpg & 09.jpg!)
      if(!far){
        const spots=bw>5.5?[-bw*0.33,0,bw*0.33]:[-bw*0.28,bw*0.28];
        for(const lu of spots){
          w0South.panel(base,darkSteel,uc+lu,3.04,-0.22,0.16,0.14,0.16);
          w0South.panel(base,warmShop,uc+lu,2.95,-0.22,0.12,0.03,0.12);
        }
      }
      buteShopSpecs.push({e:w0South,uc,w:bw-0.42,gfH,dep:1.70,...bs});
    }
    // Note: ALL 2018 demolished giant projecting neon signs (館賓城金 — which was on Bute St SOUTH side anyway! —
    // and demolished projecting 金華冰廳 / 明昇 signs) are REMOVED to match state 2025-08 (09.jpg & 02.jpg)!

    const w0West=edge([x0,17.70],[x0,z1]);
    const w0WestRear=edge([-22.84,z0],[-22.84,17.48]);
    const w0North=edge([-18.0,z0],[-22.84,z0]);
    for(let f=1;f<floors;f++){
      const yb=gfH+(f-1)*flH,yt=yb+flH;
      addFacadeBand(w0South,-w0South.w/2+0.25,w0South.w/2-0.25,yb,yt,peachWall,pinkTrim,{
        bays:4,balcony:true,style:"caged_tonglau",floor:f,floors,seed:201+f*7,eyebrows:true
      });
      addFacadeBand(w0West,-w0West.w/2+0.5,w0West.w/2-0.5,yb,yt,peachWall,darkConcrete,{
        bays:2,rear:true,style:"rear",floor:f,floors,seed:221+f*3
      });
      addFacadeBand(w0WestRear,-w0WestRear.w/2+0.6,w0WestRear.w/2-0.6,yb,yt,peachWall,darkConcrete,{
        bays:3,rear:true,style:"rear",floor:f,floors,seed:231+f*9
      });
      addFacadeBand(w0North,-w0North.w/2+0.4,w0North.w/2-0.4,yb,yt,peachWall,darkConcrete,{
        bays:2,rear:true,style:"rear",floor:f,floors,seed:241+f*5
      });
    }
    if(!far){
      pipeSpecs.push({e:w0South,u:-5.4,y0:gfH,y1:totalH+0.2,r:0.055,rust:true});
      pipeSpecs.push({e:w0South,u:5.45,y0:gfH,y1:totalH+0.2,r:0.052,rust:false});
      pipeSpecs.push({e:w0West,u:0.0,y0:0.0,y1:totalH+0.2,r:0.06,rust:true,rearDoor:true});
    }
    box(roof,roofDeck,(x0+x1)/2,totalH+0.06,21.35,x1-x0-0.3,0.12,7.2);
    w0South.panel(roof,peachWall,0,totalH+0.52,-0.16,w0South.w,1.04,0.32);
    w0South.panel(roof,pinkTrim,0,totalH+1.08,-0.14,w0South.w+0.10,0.12,0.40);
    w0West.panel(roof,darkConcrete,0,totalH+0.52,-0.16,w0West.w,1.04,0.32);
    box(roof,darkConcrete,-24.45,totalH+0.52,17.85,3.30,1.04,0.32);
    box(roof,darkConcrete,-16.35,totalH+0.52,17.85,3.30,1.04,0.32);
    box(roof,roofDeck,-20.42,totalH+0.06,11.10,4.46,0.12,13.20);
    box(roof,darkConcrete,-22.68,totalH+0.52,11.10,0.30,1.04,13.40);
    box(roof,darkConcrete,-18.16,totalH+0.52,11.10,0.30,1.04,13.40);
    box(roof,darkConcrete,-20.42,totalH+0.52,4.56,4.82,1.04,0.30);
    box(roof,roofTank,-20.4,totalH+1.25,19.8,3.6,2.5,3.2);
    if(!far) roofSpecs.push({id:"w0",x0,x1,z0:17.9,z1:24.9,y:totalH+0.12,paraH:1.04,seed:22,side:"W"});
  }

  // W2. 177–179 TUNG CHOI STREET (8-Storey Stained Off-White Tenement, OSM way/388818455)
  // Abuts 49 Bute St seamlessly at z1 = 4.40 m (continuous Mong Kok party-wall streetwall, matching 09.jpg & 02.jpg!)
  buildTenementBlock({
    id:"w2",x0:-24.07,x1:-9.03,z0:-6.82,z1:4.40,floors:8,gfH:3.75,flH:3.04,
    wallMat:creamWall,trimMat:darkConcrete,side:"W",seed:301,openSouth:false,upperSouthFrom:19.6,
    style:"verandah_stained",frontBays:3,eyebrows:true,
    shops:[
      {name:"水族天地",theme:1,awning:0,fasciaStyle:"aquaworld",fasciaColor:mat(0xe6e4da,.55,.04)},
      {name:"水族專門店",theme:0,awning:1,fasciaStyle:"aquashop",fasciaColor:mat(0xb8dc54,.55,.04)},
      {name:"奇珍屋",en:"MONSTER HOUSE",theme:2,awning:4,noAwning:true,fasciaStyle:"monsterhouse",fasciaColor:mat(0x88b482,.55,.04)},
    ]
  });

  // W3. 榮英樓 WING YING BUILDING (181–187 Tung Choi St, 1970, 10-Storey Sage-Grey Mosaic with Central Lightwell!)
  // OSM way/388818475 — ALL 2018 demolished projecting signs removed for 2025-08 state!
  buildTenementBlock({
    id:"w3",x0:-24.54,x1:-9.05,z0:-25.11,z1:-6.81,floors:10,gfH:3.80,flH:3.02,
    wallMat:sageWall,trimMat:creamLedge,side:"W",seed:401,openNorth:true,upperSouthFrom:25.2,
    style:"composite_mosaic",lightwellZ:[-17.06,-14.86],
    shops:[
      {name:"海洋物語",theme:0,awning:1,fasciaStyle:"oceanstory",fasciaColor:mat(0x2868b0,.55,.04)},
      {name:"水族物語",theme:3,awning:3,fasciaStyle:"aquastory",fasciaColor:mat(0xd87a32,.55,.04)},
      {name:"專業水草造景",en:"AQUAHOME",theme:2,awning:2,fasciaStyle:"aquahome",fasciaColor:mat(0xeceee8,.55,.04)},
      {name:"專業水族設計",sub:"水草3送1",theme:1,awning:0,fasciaStyle:"proaqua_emerald",fasciaColor:mat(0x205844,.55,.04)},
    ]
  });

  // ============================================================================
  // EAST SIDE ROW (x = +8.95 m facing West onto Tung Choi St — continuous party-wall streetwall!)
  // ============================================================================

  // E1. 明發大廈 MING FAT MANSION (51–55 Bute St / 156–158 Tung Choi St, 1959, weathered 10-storey composite tenement!)
  // Verified from 04.jpg (2024-07-03), 17.jpg (2018-03-17), 02.jpg (2025-08-02) & OSM way/388818457
  // Lowered & heavily weathered non-mirror facade + richly furnished Bute St ground-floor shops!
  {
    const x0=8.96,x1=23.52,z0=5.32,z1=25.12;
    const R=1.95,cx=x0+R,cz=z1-R;
    const gfH=3.65,mH=2.85,flH=2.80,floors=10;
    const totalH=gfH+mH+(floors-2)*flH; // 28.90 m — authentic gritty 1959 East-side massing!

    // Full-height rear structural core
    box(body,ochreWall,17.94,totalH/2,14.60,11.16,totalH,18.56);

    // G/F SW Corner Shopfront (solid corner piers + warm lit corner retail display!)
    curvedBand(base,shopWall,cx,cz,0,1.10,0,gfH,pi/2,pi,10);
    curvedBand(base,warmShop,cx,cz,1.12,1.20,0.30,2.65,pi/2+0.12,pi-0.12,10);
    curvedBand(base,darkSteel,cx,cz,1.45,1.60,2.68,3.22,pi/2+0.06,pi-0.06,10);
    for(const a of [pi/2+0.28,pi/2+0.78,pi-0.28]){
      tube(base,darkSteel,cx+1.52*Math.cos(a),1.45,cz+1.52*Math.sin(a),0.036,2.68,0.036,6);
    }
    for(const a of [pi/2+0.08,pi-0.08]){
      box(base,ochreAccent,cx+1.82*Math.cos(a),gfH/2,cz+1.82*Math.sin(a),0.58,gfH,0.58);
    }

    // G/F West frontage along Tung Choi St (4 recessed bays; verified 三英大藥行 is an authentic HK PHARMACY, NOT a fish shop!)
    const e1West=edge([x0,z0],[x0,22.80]);
    const e1Shops=[
      {name:"三英大藥行",en:"SAM YING MEDICINE CO.",isPharmacy:true,theme:3,awning:0,fasciaStyle:"samying",fasciaColor:whitePaint},
      {name:"批發中心",sub:"水族",theme:0,awning:2,fasciaStyle:"wholesale",fasciaColor:mat(0xe8eae2,.55,.04)},
      {name:"海港錦鯉中心",theme:1,awning:1,noAwning:true,fasciaStyle:"harbourkoi",fasciaColor:mat(0x1f5278,.55,.04)},
      {name:"美人魚",sub:"錦鯉中心",theme:2,awning:4,fasciaStyle:"mermaidkoi",fasciaColor:mat(0x4ca4d4,.55,.04)},
    ];
    const bwe=e1West.w/4;
    for(let i=0;i<4;i++) buildAquariumShop(e1West,-e1West.w/2+(i+0.5)*bwe,bwe,gfH,{...e1Shops[i],pierMat:ochreWall,side:"E"});

    // Bute Street South recessed framed ground shops on Ming Fat Mansion (clean weathered architectural transoms — ZERO O=== placeholders or unverified numbers!)
    const e1South=edge([cx,z1],[x1,z1]);
    const e1ButeFascias=["bute_transom_bronze","bute_transom_alum","bute_transom_slate"];
    for(let i=0;i<3;i++){
      const bw=e1South.w/3,uc=-e1South.w/2+(i+0.5)*bw;
      for(const s of [-1,1]) e1South.panel(body,ochreWall,uc+s*(bw/2),gfH/2,-0.80,0.40,gfH,1.60);
      e1South.panel(body,darkConcrete,uc,3.30,-0.84,bw-0.44,0.48,1.44); // inset cleanly inside arcade (zero flicker!)
      e1South.panel(ground,shopFloor,uc,0.12,-0.80,bw,0.16,1.66);
      buteShopSpecs.push({
        e:e1South,uc,w:bw-0.44,gfH,dep:1.50,
        theme:i+1,fasciaStyle:e1ButeFascias[i]
      });
    }

    // 1/F–9/F Upper Cantilevered Overhangs (weathered grey-ochre concrete, dense old windows, non-mirror!)
    box(body,ochreWall,17.365,(gfH+totalH)/2,24.32,12.31,totalH-gfH,1.60);
    box(body,ochreWall,10.66,(gfH+totalH)/2,14.095,3.40,totalH-gfH,17.55);
    curvedBand(body,ochreAccent,cx,cz,1.62,2.06,gfH,gfH+0.82,pi/2,pi,14);
    curvedBand(body,ochreWall,cx,cz,0,1.64,gfH,totalH,pi/2,pi,10);
    if(far){
      curvedBand(body,shopGlass,cx,cz,1.64,1.72,gfH+0.82,gfH+mH-0.16,pi/2,pi,12);
      curvedBand(body,winGlass,cx,cz,1.66,1.76,gfH+mH,totalH,pi/2,pi,12);
    }

    const e1WestUp=edge([x0,z0],[x0,cz]);
    const e1EastBack=edge([x1,z1],[x1,z0]);
    const e1NorthLane=edge([x1,z0],[x0,z0]);
    addFacadeBand(e1WestUp,-e1WestUp.w/2+0.25,e1WestUp.w/2-0.25,gfH+0.82,gfH+mH,ochreWall,ochreAccent,{
      bays:5,balcony:false,style:"ribbon",floor:1,floors,seed:501
    });
    addFacadeBand(e1South,-e1South.w/2+0.25,e1South.w/2-0.25,gfH+0.82,gfH+mH,ochreWall,ochreAccent,{
      bays:4,balcony:false,style:"ribbon",floor:1,floors,seed:505
    });

    for(let f=0;f<floors-2;f++){
      const yb=gfH+mH+f*flH,yt=yb+flH;
      if(far){
        curvedBand(body,ochreWall,cx,cz,1.76,2.04,yb,yb+1.08,pi/2,pi,10);
        curvedBand(body,ochreAccent,cx,cz,1.76,2.14,yt-0.16,yt,pi/2,pi,10);
      }else{
        cornerBalconies.push({
          cx,y:yb,cz,r:-pi/2,mat:f%2===0?ochreWall:ochreAccent,
          sx:R/2.25,sy:flH/3.15,sz:R/2.25,floor:f+2,bldg:"e1",R
        });
      }
      addFacadeBand(e1WestUp,-e1WestUp.w/2+0.25,e1WestUp.w/2-0.25,yb,yt,ochreWall,ochreAccent,{
        bays:5,balcony:true,style:"mingfat_teal",floor:f+2,floors,seed:510+f*7
      });
      addFacadeBand(e1South,-e1South.w/2+0.25,e1South.w/2-0.25,yb,yt,ochreWall,ochreAccent,{
        bays:4,balcony:true,style:"mingfat_teal",floor:f+2,floors,seed:540+f*5
      });
      addFacadeBand(e1EastBack,-e1EastBack.w/2+0.8,e1EastBack.w/2-0.8,yb,yt,ochreWall,darkConcrete,{
        bays:4,rear:true,style:"rear",floor:f+2,floors,seed:570+f*3
      });
      // North wall abuts 160 Tung Choi St up to y = 19.0 m; only place rear windows above 160's roof!
      if(yb>=19.0){
        addFacadeBand(e1NorthLane,-e1NorthLane.w/2+0.8,e1NorthLane.w/2-0.8,yb,yt,ochreWall,darkConcrete,{
          bays:3,rear:true,style:"rear",floor:f+2,floors,seed:590+f*11
        });
      }
    }
    if(!far){
      pipeSpecs.push({e:e1WestUp,u:-e1WestUp.w/2+0.22,y0:gfH+0.1,y1:totalH+0.2,r:0.06,rust:false});
      pipeSpecs.push({e:e1WestUp,u:0.45,y0:gfH+0.1,y1:totalH+0.2,r:0.048,rust:true});
      pipeSpecs.push({e:e1EastBack,u:-4.2,y0:0.0,y1:totalH+0.2,r:0.065,rust:true,rearDoor:true});
      pipeSpecs.push({e:e1EastBack,u:4.2,y0:0.0,y1:totalH+0.2,r:0.060,rust:false});
    }
    curvedBand(roof,ochreAccent,cx,cz,0,2.08,totalH,totalH+0.30,pi/2,pi,14);
    curvedBand(roof,ochreWall,cx,cz,1.68,1.98,totalH+0.30,totalH+1.06,pi/2,pi,14);
    box(roof,roofDeck,17.2,totalH+0.08,15.2,12.0,0.16,19.4);
    e1WestUp.panel(roof,ochreWall,0,totalH+0.53,-0.16,e1WestUp.w,1.06,0.32);
    e1South.panel(roof,ochreWall,0,totalH+0.53,-0.16,e1South.w,1.06,0.32);
    e1EastBack.panel(roof,darkConcrete,0,totalH+0.53,-0.16,e1EastBack.w,1.06,0.32);
    e1NorthLane.panel(roof,darkConcrete,0,totalH+0.53,-0.16,e1NorthLane.w,1.06,0.32);
    box(roof,roofTank,18.2,totalH+1.45,14.5,5.0,2.9,6.2);
    box(roof,darkConcrete,18.2,totalH+2.95,14.5,5.3,0.16,6.5);
    if(!far) roofSpecs.push({id:"e1",x0:10.5,x1:23.3,z0:5.5,z1:24.8,y:totalH+0.16,paraH:1.06,seed:55,side:"E"});
  }

  // E2. 160 TUNG CHOI STREET (6-Storey Butter-Ochre Tong Lau with Green Trims, OSM way/746310399)
  // Extends south to z1 = 5.32 m to abut Ming Fat Mansion seamlessly as continuous Mong Kok party-wall streetwall!
  buildTenementBlock({
    id:"e2",x0:8.95,x1:23.97,z0:-2.59,z1:5.32,floors:6,gfH:3.72,flH:3.04,
    wallMat:butterWall,trimMat:greenTrim,side:"E",seed:601,openSouth:false,
    style:"narrow_green_tonglau",frontBays:3,balcony:false,eyebrows:true,
    shops:[
      {name:"水族專門店",theme:0,awning:3,fasciaStyle:"aquashop_marine",fasciaColor:mat(0x1d4a72,.55,.04)},
      {name:"海洋物語",theme:2,awning:1,fasciaStyle:"oceanstory",fasciaColor:mat(0x2868b0,.55,.04)},
    ]
  });

  // E3. 國佳大廈 KWOK KAI BUILDING (162–164 Tung Choi St, 1965, 12-Storey Salmon-Terracotta Mosaic, OSM way/746310398)
  buildTenementBlock({
    id:"e3",x0:8.94,x1:23.54,z0:-12.48,z1:-2.59,floors:12,gfH:3.80,flH:2.96,
    wallMat:salmonWall,trimMat:creamLedge,side:"E",seed:701,upperSouthFrom:19.0,upperNorthFrom:27.5,
    style:"kwokkai_salmon",frontBays:3,stairSlot:true,
    shops:[
      {name:"專業水草造景",theme:2,awning:1,fasciaStyle:"aquahome_teal",fasciaColor:mat(0x1d5852,.55,.04)},
      {name:"水族天地",theme:1,awning:0,fasciaStyle:"aquaworld_dark",fasciaColor:mat(0x283644,.55,.04)},
    ]
  });

  // E4. 166–168 TUNG CHOI STREET (9-Storey Pale Blue-Grey Mosaic with Concrete Sun-Fins + REAL OSM NE Notch, way/746310400!)
  buildTenementBlock({
    id:"e4",x0:8.91,x1:23.54,z0:-22.36,z1:-12.47,floors:9,gfH:3.76,flH:3.00,
    wallMat:blueGreyWall,trimMat:creamLedge,side:"E",seed:801,openNorth:true,rearNotchNE:true,
    style:"bluegrey_fins",frontBays:3,fins:true,
    shops:[
      {name:"批發中心",sub:"水草3送1",theme:0,awning:2,fasciaStyle:"wholesale_warm",fasciaColor:mat(0xebe3d2,.55,.04)},
      {name:"專業水族設計",theme:3,awning:4,fasciaStyle:"proaqua_navy",fasciaColor:mat(0x1a385c,.55,.04)},
    ]
  });

  // ============================================================================
  // DISTANT-ONLY STREETSCAPE (7.80 m 2-lane carriageway + wide red-brick footpaths matching OSM!)
  // ============================================================================
  if(far){
    box(ground,tarmac,0,-0.08,1.35,7.80,0.16,53.60);
    box(ground,laneConc,-17.50,-0.06,0.00,17.40,0.14,50.80);
    box(ground,laneConc,16.40,-0.06,1.30,15.30,0.14,48.20);
    box(ground,brickWalk,-6.45,0.06,1.35,5.10,0.16,53.60);
    box(ground,brickWalk,6.43,0.06,1.35,5.06,0.16,53.60);
    box(ground,brickWalk,-17.60,0.06,26.62,17.20,0.16,3.06);
    box(ground,brickWalk,16.50,0.06,26.62,15.06,0.16,3.06);
    for(const sx of [-3.90,3.90]) box(ground,kerbGrey,sx,0.08,1.35,0.20,0.18,53.60);
    box(ground,kerbGrey,-15.0,0.08,28.12,22.2,0.18,0.20);
    box(ground,kerbGrey,13.8,0.08,28.12,19.8,0.18,0.20);
    for(const bs of buteShopSpecs){
      bs.e.panel(base,warmShop,bs.uc,1.52,-bs.dep+0.12,bs.w-0.10,2.56,0.16);
      bs.e.panel(base,darkSteel,bs.uc,2.78,-0.06,bs.w,0.14,0.14);
    }
    // Authentic narrow 2-lane markings: double yellow on east kerb + west metered parking line (NO 3-lane centre dash!)
    for(const sx of [3.48,3.68]) box(ground,yellowPaint,sx,0.012,0.20,0.10,0.015,50.6);
    box(ground,whitePaint,-1.65,0.012,0.0,0.10,0.015,32.0);
  }

  // Close-detail assembly (NEVER runs in distant "map"; identical in "mapExterior" and viewer!)
  const closeCtrl=far?null:window.goldfishDetails(kit,{
    pinkTong,pinkBand,pinkTrim,peachWall,creamWall,sageWall,ochreWall,ochreAccent,butterWall,
    greenTrim,salmonWall,creamLedge,blueGreyWall,darkConcrete,roofDeck,roofTank,darkSteel,
    galvSteel,shutterGrey,shopWall,shopCeiling,shopFloor,acWhite,winGlass,shopGlass,tarmac,brickWalk,
    kerbGrey,laneConc,yellowPaint,whitePaint,tankAqua,tankCobalt,tankEmerald,tankViolet,
    fluoroTube,warmShop,fishOrange,bagPlastic,awningMats,
    shopSpecs,buteShopSpecs,signSpecs,cornerBalconies,facadeSpecs,roofSpecs,pipeSpecs,
    nightWindows,atlas,detail
  });

  const views={
    orbit:{target:[-1.0,14.0,1.5],theta:0.32,phi:1.08,span:58,frameWidth:98,mobile:{span:66,frameWidth:108}},
    corridor:{target:[-0.3,4.2,-5.0],theta:0.04,phi:1.54,distance:30.5,fieldOfView:54,mobile:{distance:36.5,fieldOfView:58}},
    corner:{target:[-13.0,9.4,20.2],theta:0.46,phi:1.45,distance:27.5,fieldOfView:52,mobile:{distance:33.5,fieldOfView:56}},
    shopfront:{target:[-10.2,1.68,18.2],theta:1.42,phi:1.56,distance:6.4,fieldOfView:54,mobile:{distance:7.6,fieldOfView:58}},
    eastside:{target:[9.6,3.3,8.0],theta:-1.18,phi:1.48,distance:13.8,fieldOfView:54,mobile:{distance:16.8,fieldOfView:58}},
    roofs:{target:[-1.0,14.5,0.0],theta:-0.52,phi:0.62,span:64,frameWidth:96,mobile:{span:72,frameWidth:106}},
    night:{target:[-0.4,4.2,-4.5],theta:0.05,phi:1.54,distance:29.5,fieldOfView:52,exposure:1.22,lightScale:[0.14,0.11,0.22],mobile:{distance:35.5,fieldOfView:56}}
  };

  const root=done(views);

  root.userData.setPreviewView=view=>{
    const isNight=view==="night";
    hk.strength.value=isNight?0.15:1.0;
    tankAqua.emissiveIntensity=isNight?1.75:0.82;
    tankCobalt.emissiveIntensity=isNight?1.70:0.80;
    tankEmerald.emissiveIntensity=isNight?1.55:0.72;
    tankViolet.emissiveIntensity=isNight?1.65:0.76;
    fluoroTube.emissiveIntensity=isNight?2.20:1.15;
    warmShop.emissiveIntensity=isNight?1.35:0.58;
    fishOrange.emissiveIntensity=isNight?1.15:0.65;
    closeCtrl?.setNight(isNight);
  };

  return root;
};
