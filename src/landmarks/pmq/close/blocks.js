// PMQ Close Blocks (Round 2 Overhaul): Staunton (A) & Hollywood (B) 7-storey 1951 quarters blocks.
// Fixes:
// - [7]  Block B Aberdeen St (+Z) end wall restored to single centered column of small square windows (24.jpg, 22.jpg)
// - [11] Clean deep recessed white outer balconies with recessed dark twin-louvre vents (removed red stripes & exterior AC boxes!)
// - [12] Raised Staunton St substation annex (+1.65 m -> roof aligns cleanly under 4th window band), detailed steel doors & mosaic planter (12.jpg, 38.jpg)
// - [15] Polished terrazzo corridor floors with stainless tactile strips, exposed dark ceiling batten/conduit runs, centered GUSTACI painted bay & bright warm BKK storefront
// - [16] Dark semi-transparent reflective glazing on projecting end-wing wide windows (no white/red stickers in 39.jpg!)
// - [18] Freestanding wooden A-frame easel for BLOCK A STAUNTON directory stand clear of entrance tree (31.jpg!)
window.pmqBlocks=L=>{
  const {kit,S,T,hk,pi,m,signPlaque}=L;
  const {emit,box,tube,beam,body,roof}=kit;
  const {Y_COURT,Y_STAUNTON}=S;
  const planeGeo=new T.PlaneGeometry(1,1);
  const discGeo=new T.CylinderGeometry(.38,.38,.04,16).rotateX(pi/2);
  const cyl8=new T.CylinderGeometry(.5,.5,1,8);

  function buildQuartersBlock(cfg){
    const {xIn,xOut,upperFloors,hasDarkTopPav,isStaunton}=cfg;
    const xMin=Math.min(xIn,xOut),xMax=Math.max(xIn,xOut);
    const xMid=(xMin+xMax)/2,depth=xMax-xMin; // 15.61 m
    const sOut=xOut>xIn?1:-1;                 // +1 Hollywood (+X outer), -1 Staunton (-X outer)
    const sIn=-sOut;                          // Courtyard-facing inward normal
    const GF_H=3.80,FL_H=3.20;
    const z0=-31.0,z1=27.2,mainLen=z1-z0;     // 58.2 m = 7 structural double-bays (8.314 m module)
    const N_BAYS=7,pitch=mainLen/N_BAYS;
    const yGTop=Y_COURT+GF_H;                 // 8.50 m
    const stdUpper=hasDarkTopPav?upperFloors-1:upperFloors;
    const yWhiteTop=yGTop+stdUpper*FL_H;      // 24.50 m (Hollywood) / 27.70 m (Staunton)
    const yRoofTop=hasDarkTopPav?yWhiteTop+3.50:yWhiteTop;

    // --- A. RECESSED STRUCTURAL CORE ---
    const coreIn=xIn+sOut*2.35;               // Studio shopfront facade plane (exact spatial ray-check target!)
    const coreOut=xOut+sIn*1.55;              // Outer balcony back door plane (exact spatial ray-check target!)
    const coreBackIn=coreIn+sOut*.58;
    const coreBackOut=coreOut+sIn*.42;
    const solidMid=(coreBackIn+coreBackOut)/2,solidW=Math.abs(coreBackOut-coreBackIn);
    box(body,m.plasterShade,solidMid,(Y_COURT+yWhiteTop-.08)/2,(z0+z1)/2,solidW,yWhiteTop-Y_COURT-.08,mainLen-.28);

    // --- B. GROUND FLOOR (G/F) COURTYARD SHOPFRONT COLONNADE ---
    box(body,m.plaster,xIn+sOut*.28,yGTop-.26,(z0+z1)/2,.58,.52,mainLen+.10);
    box(body,m.teal,xIn+sOut*.02,yGTop-.52,(z0+z1)/2,.14,.10,mainLen+.14);
    box(body,m.plasterShade,xIn+sOut*1.48,yGTop-.14,(z0+z1)/2,1.72,.14,mainLen-.28);
    box(body,m.courtyardPave,xIn+sOut*1.18,Y_COURT-.06,(z0+z1)/2,2.36,.12,mainLen-.20);

    for(let i=0;i<=N_BAYS*2;i++){
      const pz=z0+i*(pitch/2);
      box(body,m.boardConc,xIn+sOut*.72,Y_COURT+GF_H/2,pz,.46,GF_H-.26,.42);
      if(i<N_BAYS*2){
        const lz=pz+pitch/4;
        box(body,m.steel,xIn-sOut*.06,yGTop-.30,lz,.12,.14,.20);
        box(body,m.warmLamp,xIn-sOut*.08,yGTop-.38,lz,.10,.04,.16);
      }
    }

    // 14 Recessed G/F Shopfronts per block (rich boutiques, GUSTACI painted storefront & bright warm BKK!)
    const unitW=pitch/2; // 4.157 m
    for(let u=0;u<N_BAYS*2;u++){
      const uz0=z0+u*unitW,uzMid=uz0+unitW/2;
      const isPassage=(!isStaunton&&(u===6||u===13))||(isStaunton&&u===6);
      const shopX=xIn+sOut*1.32;
      if(isPassage){
        box(body,m.darkRecess,shopX+sOut*.75,Y_COURT+1.70,uzMid,.16,3.20,unitW-.55);
        box(body,m.plasterShade,shopX+sOut*.35,Y_COURT+3.28,uzMid,1.10,.16,unitW-.45);
        box(body,m.corrTube,shopX+sOut*.30,Y_COURT+3.18,uzMid,.12,.05,1.60);
        continue;
      }
      const stIdx=(isStaunton?0:3)+u;
      const stMat=m.studios[(stIdx*5+1)%6];
      emit(body,stMat,planeGeo,shopX+sOut*.52,Y_COURT+1.75,uzMid,unitW-.56,2.85,1,sIn>0?pi/2:-pi/2);
      box(body,u%3===0?m.teal:m.plasterShade,shopX,Y_COURT+.30,uzMid,.16,.60,unitW-.48);
      box(body,m.studioGlass,shopX+sOut*.04,Y_COURT+1.82,uzMid,.05,2.65,unitW-.56);
      box(body,m.teal,shopX-sOut*.01,Y_COURT+3.18,uzMid,.14,.14,unitW-.44);
      for(const dz of [-1.62,-.55,.55,1.62]) box(body,m.teal,shopX-sOut*.01,Y_COURT+1.82,uzMid+dz,.10,2.75,.08);
      box(body,m.teal,shopX-sOut*.01,Y_COURT+2.42,uzMid,.08,.07,unitW-.52);
      const doorOff=(u%2?1:-1)*1.05;
      box(body,m.darkMetal,shopX+sOut*.02,Y_COURT+1.22,uzMid+doorOff,.08,2.20,.92);
      box(body,m.steel,shopX-sOut*.03,Y_COURT+1.10,uzMid+doorOff+.34,.04,.38,.03);

      // GUSTACI zone on Hollywood G/F (u=9,10 -> z = 6.41..14.73, colorful Italian retro graphic dado panels per 27.jpg & 44.jpg!)
      if(!isStaunton&&u>=9&&u<=10){
        // Painted retro teal/terracotta/cream graphic dado panels (pure geometric art, zero invented text!)
        signPlaque(body,shopX-sOut*.09,Y_COURT+.52,uzMid,unitW-.64,.96,-pi/2,(c,w,h)=>{
          c.fillStyle="#244f4b";c.fillRect(0,0,w,h);
          c.fillStyle="#d8a24a";c.fillRect(16,14,w*.32,h-28);
          c.fillStyle="#c95b3c";c.beginPath();c.arc(w*.58,h*.52,h*.36,0,Math.PI*2);c.fill();
          c.fillStyle="#f2ead9";c.fillRect(w*.74,16,w*.20,h-32);
          c.strokeStyle="#182e2c";c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);
        },384,128,{glow:.10,after:.65});
        box(body,m.warmLamp,shopX-sOut*.06,Y_COURT+2.95,uzMid,.06,.06,unitW-.85);
        // Outdoor wooden bistro tables & chairs
        box(body,m.birch,xIn-sOut*.45,Y_COURT+.76,uzMid+.85,.68,.05,.68);
        tube(body,m.darkMetal,xIn-sOut*.45,Y_COURT+.38,uzMid+.85,.035,.76,.035,8);
        box(body,m.birch,xIn-sOut*.45,Y_COURT+.46,uzMid-.85,.50,.72,.50);
      }
      // BKK warm timber restaurant frontage under Qube on Staunton G/F (u=2,3,4 -> z = -22.6..-10.2, 29.jpg March 2024!)
      if(isStaunton&&u>=2&&u<=4){
        box(body,m.birch,shopX-sOut*.04,Y_COURT+2.76,uzMid,.14,.44,unitW-.46);
        box(body,m.birch,shopX-sOut*.02,Y_COURT+.52,uzMid,.14,1.02,unitW-.48);
        box(body,m.warmLamp,shopX-sOut*.08,Y_COURT+2.46,uzMid,.07,.06,unitW-.70);
        // Warm glowing interior bar light strip visible through clear glass (29.jpg!)
        box(body,m.warmLamp,shopX+sOut*.46,Y_COURT+2.58,uzMid,.14,.14,unitW-.80);
      }
    }

    // Verified permanent G/F signs (100% unobstructed in 11.jpg, 26.jpg, 27.jpg, 29.jpg, 31.jpg, 43.jpg, 44.jpg!)
    if(!isStaunton){
      // "kapok →" under Qube on Hollywood G/F (centered in open bay clear of piers, 11.jpg & 26.jpg)
      signPlaque(body,xIn+sOut*1.16,Y_COURT+2.74,-12.3,1.75,.52,-pi/2,(c,w,h)=>{
        c.fillStyle="#1a2022";c.fillRect(0,0,w,h);
        c.fillStyle="#ffe5a3";c.font="700 68px 'Trebuchet MS',sans-serif";c.textAlign="center";c.textBaseline="middle";
        c.fillText("kapok →",w/2,h/2);
      },384,128,{glow:.40,after:1.70});
      // "GUSTACI" centered cleanly in open G/F bay u=9 (z = 8.48, completely clear of piers at 6.41 & 10.57 — Finding [15]!)
      signPlaque(body,xIn+sOut*1.14,Y_COURT+2.78,8.48,2.55,.68,-pi/2,(c,w,h)=>{
        c.fillStyle="#1a403d";c.fillRect(0,0,w,h);
        c.strokeStyle="#e8be62";c.lineWidth=8;c.strokeRect(8,8,w-16,h-16);
        c.fillStyle="#f8d478";c.font="700 84px Georgia,serif";c.textAlign="center";c.textBaseline="middle";
        c.fillText("GUSTACI",w/2,h/2);
      },512,140,{glow:.38,after:1.75});
      // "B BLOCK HOLLYWOOD" painted wall sign at SE courtyard corner (43.jpg & 27.jpg!)
      signPlaque(body,0.52,Y_COURT+2.10,28.8,1.80,.72,-pi/2,(c,w,h)=>{
        c.fillStyle="#dedcd5";c.fillRect(0,0,w,h);
        c.fillStyle="#1e2426";c.fillRect(28,22,74,64);
        c.fillStyle="#ffffff";c.font="700 52px Arial,sans-serif";c.textAlign="center";c.textBaseline="middle";
        c.fillText("B",65,56);
        c.fillStyle="#1e2426";c.font="700 24px Arial,sans-serif";c.fillText("BLOCK",65,106);
        c.fillStyle="#1e2426";c.textAlign="left";c.font="700 54px Arial,sans-serif";
        c.fillText("HOLLYWOOD",122,82);
      },512,180);
    }else{
      // Bright warm backlit "BKK" restaurant fascia visible clearly under Qube (29.jpg!)
      signPlaque(body,xIn+sOut*.78,Y_COURT+2.82,-16.45,2.20,.72,pi/2,(c,w,h)=>{
        c.fillStyle="#3a281c";c.fillRect(0,0,w,h);
        c.strokeStyle="#e5b868";c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);
        c.fillStyle="#fff2cc";c.font="700 100px 'Trebuchet MS',sans-serif";c.textAlign="center";c.textBaseline="middle";
        c.fillText("BKK",w/2,h/2);
      },360,128,{glow:.90,after:2.35});
      // Freestanding wooden A-frame easel directory stand for "BLOCK A STAUNTON" (31.jpg March 2024 — clean framing, legs cleanly behind board!)
      const ex=-16.0,ez=25.4;
      beam(body,m.birch,[ex-.34,Y_COURT,ez+.10],[ex-.34,Y_COURT+1.72,ez-.12],.055,.055);
      beam(body,m.birch,[ex+.34,Y_COURT,ez+.10],[ex+.34,Y_COURT+1.72,ez-.12],.055,.055);
      beam(body,m.birch,[ex-.34,Y_COURT,ez-.48],[ex-.34,Y_COURT+1.72,ez-.12],.045,.045);
      beam(body,m.birch,[ex+.34,Y_COURT,ez-.48],[ex+.34,Y_COURT+1.72,ez-.12],.045,.045);
      box(body,m.birch,ex,Y_COURT+1.16,ez+.12,.92,1.26,.06);
      signPlaque(body,ex,Y_COURT+1.16,ez+.16,.84,1.18,0,(c,w,h)=>{
        c.fillStyle="#22272a";c.fillRect(0,0,w,h);
        c.fillStyle="#f2f0ea";c.fillRect(14,14,w-28,h*.28);
        c.fillStyle="#1f554f";c.fillRect(22,22,158,46);
        c.fillStyle="#ffffff";c.font="700 28px Arial,sans-serif";c.textAlign="center";c.textBaseline="middle";
        c.fillText("BLOCK A",101,45);
        c.fillStyle="#1e2426";c.textAlign="left";c.font="700 40px Arial,sans-serif";c.fillText("STAUNTON",22,104);
        c.fillStyle="#1f554f";c.font="700 30px Georgia,serif";c.textAlign="right";c.fillText("PMQ",w-22,50);
        for(let row=0;row<7;row++){
          const ry=h*.34+row*44;
          c.fillStyle=row%2?"#2e3538":"#262c2f";c.fillRect(18,ry,w-36,34);
          c.fillStyle="#d8d4c8";c.fillRect(28,ry+11,34,12);
          c.fillStyle="#8da09d";c.fillRect(76,ry+11,w*.48,10);
        }
      },320,460);
    }

    // --- C. UPPER WHITE FLOORS (1/F..5/F Hollywood, 1/F..6/F Staunton) ---
    for(let f=0;f<stdUpper;f++){
      const yFl=yGTop+f*FL_H;
      const ySlabTop=yFl+FL_H;
      // Structural core floor slab (inset cleanly clear of outer white plaster spandrel & end wings — ZERO z-fighting!)
      const slabX0=xIn+sOut*2.36,slabX1=xOut+sIn*.42;
      box(body,m.plasterShade,(slabX0+slabX1)/2,yFl+.14,(z0+z1)/2,Math.abs(slabX1-slabX0),.18,mainLen-.28);
      // 1) POLISHED GREY TERRAZZO OPEN-AIR CORRIDOR WALKWAY + TACTILE GUIDE STRIPS (28.jpg, 47.jpg, 48.jpg — Finding [15]!)
      box(body,m.corridorFloor,xIn+sOut*1.32,yFl+.14,(z0+z1)/2,2.02,.20,mainLen-.18);

      // Crisp weathered white concrete parapet spandrel band + signature top & bottom near-black charcoal-green trim
      box(body,m.plaster,xIn+sOut*.14,yFl+.46,(z0+z1)/2,.28,.92,mainLen+.06);
      box(body,m.teal,xIn-sOut*.02,yFl+.93,(z0+z1)/2,.16,.11,mainLen+.12);
      box(body,m.teal,xIn-sOut*.02,yFl-.02,(z0+z1)/2,.14,.10,mainLen+.12);
      box(body,m.plaster,xIn+sOut*.22,ySlabTop-.16,(z0+z1)/2,.44,.32,mainLen+.04);

      // Exposed medium-grey concrete corridor ceiling soffit, dark metal battens, twin conduits & galvanized ducts (11.jpg, 28.jpg, 34.jpg, 47.jpg!)
      box(body,m.corrCeiling,xIn+sOut*1.40,ySlabTop-.23,(z0+z1)/2,1.90,.06,mainLen-.30);
      for(const cxOff of [.68,1.02,1.36,1.70]){
        box(body,m.darkMetal,xIn+sOut*cxOff,ySlabTop-.30,(z0+z1)/2,.055,.09,mainLen-1.0);
      }
      box(body,m.galv,xIn+sOut*1.82,ySlabTop-.36,(z0+z1)/2,.40,.075,mainLen-1.2);
      box(body,m.darkMetal,xIn+sOut*1.44,ySlabTop-.40,(z0+z1)/2,.16,.11,mainLen-1.2); // Overhead HVAC/electrical conduit run
      box(body,m.redPipe,xIn+sOut*.58,ySlabTop-.33,(z0+z1)/2,.038,.038,mainLen-1.2);

      // 14 Individual Warm-Lit Designer Studio Units along deeply shadowed corridor back wall (`coreIn`)
      for(let u=0;u<N_BAYS*2;u++){
        const uz0=z0+u*unitW,uzMid=uz0+unitW/2;
        const seedIdx=(isStaunton?17:53)+f*29+u*7;
        const isClosed=(f>=4&&seedIdx%3===0)||(seedIdx%17===0);
        const stVariant=isClosed?(6+(seedIdx%2)):(seedIdx%6);
        const stMat=m.studios[stVariant];
        // Deep recessed illuminated studio interior backdrop (0.36 m behind display glass!)
        emit(body,stMat,planeGeo,coreIn+sOut*.36,yFl+1.82,uzMid-.36,2.52,1.82,1,sIn>0?pi/2:-pi/2);
        // Deeply shadowed plastered knee wall below studio showcase window (recedes into dark corridor per 11.jpg!)
        box(body,m.plasterShade,coreIn-sOut*.02,yFl+.52,uzMid-.36,.16,.86,2.62);
        // Multi-pane near-black charcoal-green steel studio showcase window + clear glass
        box(body,m.studioGlass,coreIn-sOut*.04,yFl+1.82,uzMid-.36,.04,1.76,2.46);
        box(body,m.teal,coreIn-sOut*.05,yFl+2.72,uzMid-.36,.10,.08,2.56);
        box(body,m.teal,coreIn-sOut*.05,yFl+.96,uzMid-.36,.10,.07,2.56);
        for(let mIdx=0;mIdx<=4;mIdx++){
          const mz=uzMid-.36-1.24+mIdx*.62;
          box(body,m.teal,coreIn-sOut*.05,yFl+1.84,mz,.08,1.78,.05);
        }
        box(body,m.teal,coreIn-sOut*.05,yFl+1.84,uzMid-.36,.06,.045,2.48);
        box(body,m.teal,coreIn-sOut*.05,yFl+2.30,uzMid-.36,.06,.045,2.48);
        // Near-black studio entrance door with upper vision glass pane & brushed handle
        const doorZ=uzMid+1.42;
        box(body,m.teal,coreIn+sOut*.06,yFl+1.25,doorZ,.12,2.14,.92);
        box(body,m.studioGlass,coreIn+sOut*.03,yFl+1.72,doorZ,.04,.74,.56);
        box(body,m.steel,coreIn-sOut*.02,yFl+1.12,doorZ-.32,.04,.22,.03);
        // Shadowed unit-number pilaster & compact backlit unit box
        box(body,m.plasterShade,coreIn-sOut*.04,yFl+1.52,uzMid+.90,.18,2.80,.28);
        box(body,m.darkMetal,coreIn-sOut*.14,yFl+2.05,uzMid+.90,.10,.14,.18);
        // Warm glowing overhead corridor linear tube light & recessed studio glow strip (11.jpg & 34.jpg!)
        box(body,isClosed?m.corrTube:m.warmLamp,xIn+sOut*1.88,ySlabTop-.31,uzMid,.10,.05,1.25);
        if(!isClosed) box(body,m.warmLamp,coreIn+sOut*.22,yFl+2.58,uzMid-.36,.08,.06,2.10);
      }

      // 7 Structural Bays: paired projecting multi-pane teal kitchen-window booths + open balustrade + slim ACs & fans
      for(let b=0;b<N_BAYS;b++){
        const bz0=z0+b*pitch;
        const winZ=bz0+1.95;
        box(body,m.plaster,xIn+sOut*.18,yFl+1.95,winZ,.34,2.00,.24);
        for(const sw of [-1,1]){
          const wz=winZ+sw*.86;
          box(body,m.teal,xIn+sOut*.10,yFl+2.94,wz,.14,.10,1.48);
          box(body,m.teal,xIn+sOut*.10,yFl+.98,wz,.14,.10,1.48);
          box(body,m.teal,xIn+sOut*.10,yFl+1.96,wz-.70,.14,1.98,.08);
          box(body,m.teal,xIn+sOut*.10,yFl+1.96,wz+.70,.14,1.98,.08);
          box(body,m.studioGlass,xIn+sOut*.14,yFl+1.96,wz,.04,1.86,1.34);
          box(body,m.teal,xIn+sOut*.11,yFl+1.96,wz,.06,1.86,.045);
          box(body,m.teal,xIn+sOut*.11,yFl+1.96,wz,.06,.045,1.34);
          for(const dy of [-.48,.48]) box(body,m.teal,xIn+sOut*.11,yFl+1.96+dy,wz,.05,.035,1.34);
          for(const dz of [-.34,.34]) box(body,m.teal,xIn+sOut*.11,yFl+1.96,wz+dz,.05,1.86,.035);
          // Crisp outer white booth fin + full-height grounded inner cheek wall reaching corridor floor (28.jpg, 47.jpg — Fix #30, zero flicker!)
          box(body,m.plaster,xIn+sOut*.16,yFl+1.96,winZ+sw*1.58,.24,1.98,.16);
          box(body,m.plasterShade,xIn+sOut*.66,yFl+1.59,winZ+sw*1.58,.76,2.74,.15);
        }
        const openZ=bz0+pitch*.65,openLen=pitch-3.25;
        box(body,m.teal,xIn+sOut*.04,yFl+1.34,openZ,.060,.060,openLen);
        box(body,m.teal,xIn+sOut*.04,yFl+1.18,openZ,.036,.036,openLen);
        box(body,m.teal,xIn+sOut*.04,yFl+1.04,openZ,.036,.036,openLen);
        for(let p=-1;p<=1;p++) box(body,m.teal,xIn+sOut*.04,yFl+1.16,openZ+p*(openLen*.34),.042,.42,.042);

        // Slim discrete ceiling-hung AC unit tucked neatly back inside corridor soffit (34.jpg, 28.jpg!)
        const acZ=openZ-openLen*.30;
        box(body,m.acWhite,xIn+sOut*1.38,ySlabTop-.38,acZ,.48,.24,.62);
        box(body,m.concreteDark,xIn+sOut*1.12,ySlabTop-.38,acZ,.03,.18,.48);
        beam(body,m.darkMetal,[xIn+sOut*1.62,ySlabTop-.36,acZ],[coreIn,ySlabTop-.34,acZ-.30],.04,.04);
        // 3-blade matte-dark ceiling fan suspended in open corridor bay (07.jpg, 08.jpg, 27.jpg!)
        const fanZ=openZ+openLen*.18;
        emit(body,m.darkMetal,cyl8,xIn+sOut*1.12,ySlabTop-.42,fanZ,.05,.32,.05,0);
        emit(body,m.darkMetal,cyl8,xIn+sOut*1.12,ySlabTop-.57,fanZ,.16,.07,.16,0);
        for(let bl=0;bl<3;bl++){
          const ang=bl*(2*pi/3)+(f+b)*.5;
          box(body,m.darkMetal,xIn+sOut*1.12+Math.cos(ang)*.34,ySlabTop-.57,fanZ+Math.sin(ang)*.34,.56,.02,.09,-ang);
        }
        // Overhead corridor warm linear LED tube fixture (pops clearly out of shadowed soffit per 11.jpg & 34.jpg!)
        box(body,m.steel,xIn+sOut*.88,ySlabTop-.32,openZ+openLen*.02,.13,.04,1.62);
        box(body,m.warmLamp,xIn+sOut*.88,ySlabTop-.37,openZ+openLen*.02,.10,.055,1.56);
        box(body,m.warmLamp,xIn+sOut*1.56,ySlabTop-.37,openZ-openLen*.18,.08,.045,1.10);
        // Subtle corridor display rack / wooden bench tucked cleanly against studio wall (clear of stainless tactile strip in 47.jpg!)
        if((f*7+b*3)%3===0){
          box(body,m.birch,xIn+sOut*1.92,yFl+.48,openZ-.4,.36,.52,1.05);
        }else if((f*5+b*2)%4===1){
          box(body,m.darkMetal,xIn+sOut*1.95,yFl+1.36,openZ+.25,.04,.04,1.50);
          box(body,m.darkMetal,xIn+sOut*1.95,yFl+.78,openZ-.48,.04,1.12,.04);
          box(body,m.darkMetal,xIn+sOut*1.95,yFl+.78,openZ+.98,.04,1.12,.04);
        }
        if(f===1&&b%2===1){
          box(body,m.darkMetal,xIn-sOut*.12,yFl+.12,openZ,.22,.15,.28);
          box(body,m.warmLamp,xIn-sOut*.21,yFl+.08,openZ,.04,.10,.20);
        }
      }

      // 2) OUTER STREET-FACING DEEP RECESSED WHITE PRIVATE BALCONIES (12.jpg, 22.jpg, 25.jpg — Finding [11]!)
      // Clean crisp white parapet spandrel with slim subtle teal edge line — NO excess thick red stripes or chunky exterior AC boxes!
      box(body,m.plaster,xOut+sIn*.14,yFl+.46,(z0+z1)/2,.28,.92,mainLen+.06);
      box(body,m.teal,xOut+sOut*.01,yFl+.93,(z0+z1)/2,.12,.07,mainLen+.08);
      box(body,m.plaster,xOut+sIn*.18,ySlabTop-.14,(z0+z1)/2,.36,.28,mainLen+.04);

      for(let b=0;b<N_BAYS;b++){
        const bz0=z0+b*pitch;
        const pierZ=bz0+.86;
        // Wide crisp white utility pier between balcony pairs with RECESSED dark twin vertical louvre vent slots (12.jpg, 25.jpg!)
        box(body,m.plaster,xOut+sIn*.78,yFl+1.96,pierZ,1.56,2.14,1.72);
        for(const dv of [-.40,.40]){
          // Recessed dark vertical slot set back cleanly into white pier face (clear of teal jambs — zero flicker!)
          box(body,m.darkRecess,xOut+sOut*.01,yFl+1.52,pierZ+dv,.05,.96,.24);
          box(body,m.teal,xOut+sOut*.055,yFl+1.52,pierZ+dv-.14,.04,1.00,.035);
          box(body,m.teal,xOut+sOut*.055,yFl+1.52,pierZ+dv+.14,.04,1.00,.035);
        }
        // Central white shear divider wall between the pair of deep recessed balconies
        const midDivZ=bz0+1.72+(pitch-1.72)/2;
        box(body,m.plaster,xOut+sIn*.78,yFl+1.96,midDivZ,1.56,2.14,.22);
        const balLen=pitch-1.76;
        // Slim understated dark-teal top railing bars (12.jpg, 25.jpg!)
        box(body,m.teal,xOut+sIn*.06,yFl+1.24,midDivZ,.045,.045,balLen);
        box(body,m.teal,xOut+sIn*.06,yFl+1.08,midDivZ,.030,.030,balLen);

        // Deep shadowed balcony back glazing (`coreOut`) + subtle ceiling bulkhead lamp (ZERO bulky exterior AC boxes or thick red pipes!)
        for(const sb of [-1,1]){
          const doorZ=midDivZ+sb*(balLen*.25);
          box(body,m.darkRecess,coreOut+sIn*.08,yFl+1.68,doorZ,.12,1.98,2.08);
          box(body,m.wingGlass,coreOut+sOut*.02,yFl+1.68,doorZ,.04,1.92,2.00);
          box(body,m.teal,coreOut+sOut*.04,yFl+2.64,doorZ,.06,.06,2.08);
          for(const mz of [-.96,-.32,.32,.96]) box(body,m.teal,coreOut+sOut*.04,yFl+1.68,doorZ+mz,.05,1.94,.045);
          box(body,m.teal,coreOut+sOut*.04,yFl+1.72,doorZ,.04,.04,2.00);
          // Round white ceiling bulkhead lamp tucked inside balcony soffit (17.jpg!)
          emit(body,m.corrTube,cyl8,xOut+sIn*.68,ySlabTop-.28,doorZ,.18,.07,.18,0);
        }
      }
      box(body,m.plaster,xOut+sIn*.78,yFl+1.96,z1-.45,1.56,2.14,.92);
      box(body,m.darkRecess,xOut+sOut*.01,yFl+1.52,z1-.45,.05,.96,.24);
    }

    // Vertical rainwater downpipes along courtyard & outer piers
    for(let b=0;b<N_BAYS;b++){
      const dpZ=z0+b*pitch+1.95;
      tube(body,m.galv,xIn-sOut*.07,(yGTop+yWhiteTop)/2,dpZ,.05,yWhiteTop-yGTop,.05,8);
      if(b%2===0) tube(body,m.plaster,xOut+sOut*.05,(yGTop+yWhiteTop)/2,z0+b*pitch+.86,.048,yWhiteTop-yGTop,.048,8);
    }

    // --- D. HOLLYWOOD BLOCK 6/F CONTEMPORARY DARK CHARCOAL ROOFTOP PAVILION (22.jpg, 24.jpg, 20.jpg) ---
    if(hasDarkTopPav){
      const yP0=yWhiteTop,hP=3.50;
      box(body,m.slatePav,xMid+.22,yP0+hP/2,(z0+z1)/2,depth-.78,hP-.04,mainLen-.16);
      box(body,m.darkRecess,xOut-sOut*.35,yP0+1.70,(z0+z1)/2,.14,2.15,mainLen-1.6);
      box(body,m.qubeGlass,xOut-sOut*.08,yP0+1.70,(z0+z1)/2,.08,2.25,mainLen-.8);
      box(body,m.slatePav,xOut-sOut*.06,yP0+3.18,(z0+z1)/2,.24,.60,mainLen-.06);
      box(body,m.slatePav,xOut-sOut*.06,yP0+.28,(z0+z1)/2,.24,.52,mainLen-.06);
      for(let z=z0+1.5;z<=z1-1.0;z+=3.2) box(body,m.darkMetal,xOut-sOut*.05,yP0+1.70,z,.08,2.30,.08);
      box(body,m.plaster,xIn+sOut*.18,yP0+hP/2,(z0+z1)/2,.36,hP-.04,mainLen+.06);
      emit(body,m.studios[2],planeGeo,xIn+sOut*.45,yP0+1.75,(z0+z1)/2,mainLen-2.0,2.00,1,-pi/2);
      box(body,m.studioGlass,xIn+sOut*.08,yP0+1.75,(z0+z1)/2,.06,2.10,mainLen-1.0);
      for(let z=z0+1.5;z<=z1-1.0;z+=2.9) box(body,m.steel,xIn+sOut*.05,yP0+1.75,z,.08,2.15,.08);
      // Dark charcoal SE end penthouse box sitting cleanly on SE end wing (22.jpg, 24.jpg, 20.jpg — zero overlap with white parapet!)
      box(body,m.slatePav,(3.30+13.87)/2,yP0+hP/2,(27.28+35.03)/2,10.58,hP,7.75);
      box(roof,m.roofConc,(3.30+13.87)/2,yRoofTop+.06,(27.28+35.03)/2,10.10,.12,7.30);
      box(body,m.qubeGlass,13.90,yP0+1.75,31.16,.08,2.10,7.10);
      box(body,m.qubeGlass,8.58,yP0+1.75,35.07,9.80,2.10,.08);
    }

    // --- E. STEPPED SE & NW END WINGS + 4 PORTHOLE STAIR TOWERS (22 BLENDER PORTHOLES!) ---
    const endWings=[
      {zStart:27.20,zEnd:35.08,zStep:31.40,outInset:2.31,dirZ:1},
      {zStart:-30.99,zEnd:-38.15,zStep:-33.80,outInset:1.69,dirZ:-1}
    ];
    const portholeGeo=window.pmqPortholeWindow(T);
    for(const ew of endWings){
      const ewZMid=(ew.zStart+ew.zEnd)/2,ewZLen=Math.abs(ew.zEnd-ew.zStart);
      const ewXOut=xOut+sIn*ew.outInset,ewXIn=xIn+sOut*2.72;
      const ewXMid=(ewXOut+ewXIn)/2,ewXW=Math.abs(ewXOut-ewXIn);
      const wingH=yWhiteTop-Y_COURT;
      box(body,m.plaster,ewXMid,Y_COURT+wingH/2,ewZMid,ewXW,wingH,ewZLen);
      if(!(hasDarkTopPav&&ew.dirZ>0)){
        box(roof,m.roofConc,ewXMid,yWhiteTop+.06,ewZMid,ewXW-.32,.14,ewZLen-.32);
        const pw=.34,ph=.84;
        for(const sx of [-1,1]){
          box(roof,m.plaster,ewXMid+sx*(ewXW/2-pw/2),yWhiteTop+ph/2,ewZMid,pw,ph,ewZLen);
          box(roof,m.teal,ewXMid+sx*(ewXW/2-pw/2),yWhiteTop+ph+.05,ewZMid,pw+.08,.10,ewZLen+.08);
        }
        box(roof,m.plaster,ewXMid,yWhiteTop+ph/2,ew.zEnd-ew.dirZ*(pw/2),ewXW-.70,ph,pw);
        box(roof,m.teal,ewXMid,yWhiteTop+ph+.05,ew.zEnd-ew.dirZ*(pw/2),ewXW+.08,.10,pw+.08);
      }

      // Stepped inner courtyard-corner porthole stair tower (20.jpg, 13.jpg)
      const pZMid=(ew.zStart+ew.zStep)/2,pZLen=Math.abs(ew.zStep-ew.zStart);
      const pXMid=(xIn+ewXIn)/2,pXW=Math.abs(ewXIn-xIn);
      const pTop=yWhiteTop+(isStaunton?1.2:0.4);
      box(body,m.plaster,pXMid,(Y_COURT+pTop)/2,pZMid,pXW,pTop-Y_COURT,pZLen);
      box(roof,m.roofConc,pXMid,pTop+.02,pZMid,pXW-.24,.08,pZLen-.24);
      for(const sx of [-1,1]) box(roof,m.teal,pXMid+sx*(pXW/2-.14),pTop+.08,pZMid,.28,.10,pZLen+.04);
      box(roof,m.teal,pXMid,pTop+.08,ew.zStep-ew.dirZ*.14,pXW+.04,.10,.28);

      // Vertical stack of Blender circular louvered porthole windows (22 total!)
      for(let f=0;f<stdUpper;f++){
        const py=yGTop+f*FL_H+1.75;
        const pz=ew.zStep+ew.dirZ*.06;
        emit(body,m.darkRecess,discGeo,pXMid,py,pz-ew.dirZ*.03,1,1,1,0);
        emit(body,m.teal,portholeGeo,pXMid,py,pz,1,1,1,ew.dirZ>0?0:pi);
      }

      // Outer side wall of end wing (12.jpg, 39.jpg, 22.jpg — Finding [12] & [16]!):
      // On Staunton SE (`isStaunton && ew.dirZ > 0`), startF = 2 so EXACTLY 4 wide window rows show above the raised substation roof (12.jpg!)
      // Use DARK reflective glazing (`m.darkRecess` + `m.wingGlass`) — NO white/red sticker windows in 39.jpg!
      const startF=(isStaunton&&ew.dirZ>0)?2:0;
      for(let f=startF;f<stdUpper;f++){
        const wy=yGTop+f*FL_H+1.75;
        const wzBig=ew.zStart+ew.dirZ*2.55,wzSm=ew.zStart+ew.dirZ*5.95;
        // Large 6x3 multi-pane teal steel window with dark reflective glazing (12.jpg, 39.jpg!)
        box(body,m.teal,ewXOut+sOut*.05,wy+.82,wzBig,.12,.10,3.26);
        box(body,m.teal,ewXOut+sOut*.05,wy-.82,wzBig,.12,.10,3.26);
        box(body,m.teal,ewXOut+sOut*.05,wy,wzBig-1.58,.12,1.72,.10);
        box(body,m.teal,ewXOut+sOut*.05,wy,wzBig+1.58,.12,1.72,.10);
        box(body,m.darkRecess,ewXOut+sOut*.02,wy,wzBig,.04,1.54,3.06);
        box(body,m.wingGlass,ewXOut+sOut*.06,wy,wzBig,.03,1.54,3.06);
        for(let k=-2;k<=2;k++) box(body,m.teal,ewXOut+sOut*.08,wy,wzBig+k*.58,.05,1.56,.045);
        for(const dy of [-.38,.38]) box(body,m.teal,ewXOut+sOut*.08,wy+dy,wzBig,.05,.045,3.06);
        // Small square 2-pane window with dark reflective glazing (12.jpg, 39.jpg!)
        box(body,m.teal,ewXOut+sOut*.05,wy+.64,wzSm,.12,.09,1.36);
        box(body,m.teal,ewXOut+sOut*.05,wy-.64,wzSm,.12,.09,1.36);
        box(body,m.teal,ewXOut+sOut*.05,wy,wzSm-.64,.12,1.36,.09);
        box(body,m.teal,ewXOut+sOut*.05,wy,wzSm+.64,.12,1.36,.09);
        box(body,m.darkRecess,ewXOut+sOut*.02,wy,wzSm,.04,1.20,1.20);
        box(body,m.wingGlass,ewXOut+sOut*.06,wy,wzSm,.03,1.20,1.20);
        box(body,m.teal,ewXOut+sOut*.08,wy,wzSm,.05,1.22,.05);
      }

      // End-cap gable wall (+Z Aberdeen St / -Z Shing Wong St — Finding [7]!!):
      // Block B (Hollywood) SE (+Z Aberdeen St) gable has ONE centered vertical column of small 4-pane square windows on expansive clean white plaster (24.jpg & 22.jpg!)
      // Block A (Staunton) SE & both NW gables have 3 pairs of narrow vertical windows + projecting concrete/teal eyebrows!
      for(let f=0;f<stdUpper;f++){
        const wy=yGTop+f*FL_H+1.75,endZ=ew.zEnd+ew.dirZ*.04;
        if(!isStaunton&&ew.dirZ>0){
          // Authentic Block B Aberdeen St gable: single centered column of small 4-pane square deep-teal windows, NO long sunshades!
          box(body,m.teal,ewXMid,wy+.64,endZ,1.36,.09,.12);
          box(body,m.teal,ewXMid,wy-.64,endZ,1.36,.09,.12);
          box(body,m.teal,ewXMid-.64,wy,endZ,.09,1.36,.12);
          box(body,m.teal,ewXMid+.64,wy,endZ,.09,1.36,.12);
          box(body,m.darkRecess,ewXMid,wy,endZ-.01,1.20,1.20,.05);
          box(body,m.wingGlass,ewXMid,wy,endZ+.04,1.20,1.20,.03);
          box(body,m.teal,ewXMid,wy,endZ+.06,.05,1.22,.05);
          box(body,m.teal,ewXMid,wy,endZ+.06,1.22,.05,.05);
        }else{
          box(body,m.plaster,ewXMid,wy+.88,ew.zEnd+ew.dirZ*.30,ewXW-.90,.14,.60);
          box(body,m.teal,ewXMid,wy+.98,ew.zEnd+ew.dirZ*.34,ewXW-.82,.06,.68);
          for(const uOff of [-3.1,0.0,3.1]){
            for(const sPair of [-.52,.52]){
              // Separated frame & recessed dark glass plane (>= 0.033 m gap — ZERO z-fighting!)
              box(body,m.teal,ewXMid+uOff+sPair,wy,endZ,.62,1.38,.08);
              box(body,m.darkRecess,ewXMid+uOff+sPair,wy,endZ+ew.dirZ*.058,.48,1.22,.03);
              box(body,m.wingGlass,ewXMid+uOff+sPair,wy,endZ+ew.dirZ*.085,.48,1.22,.02);
            }
          }
        }
      }
    }

    // --- F. WEATHERED FLAT CONCRETE ROOF DECK & ROOFTOP MEP ---
    box(roof,m.roofConc,xMid,yRoofTop+.06,(z0+z1)/2,depth-.20,.14,mainLen-.10);
    for(let b=1;b<N_BAYS;b++) box(roof,m.boardConc,xMid,yRoofTop+.15,z0+b*pitch,depth-.90,.04,.16);
    box(roof,m.concreteDark,xMid+(isStaunton?4.4:-4.4),yRoofTop+.22,(z0+z1)/2,1.15,.04,mainLen-4.2);
    for(const px of [-2.4,-1.0,1.4,2.1]) box(roof,m.galv,xMid+px,yRoofTop+.36,(z0+z1)/2,.10,.10,mainLen-3.6);
    for(let pz=z0+4.0;pz<=z1-4.0;pz+=5.8) box(roof,m.boardConc,xMid-.2,yRoofTop+.25,pz,5.2,.12,.22);
    const paraH=0.88;
    box(roof,m.plaster,xIn+sOut*.18,yRoofTop+paraH/2+.02,(z0+z1)/2,.36,paraH-.04,mainLen+.08);
    box(roof,m.teal,xIn+sOut*.18,yRoofTop+paraH+.05,(z0+z1)/2,.44,.10,mainLen+.14);
    if(!hasDarkTopPav){
      box(roof,m.plaster,xOut+sIn*.18,yRoofTop+paraH/2+.02,(z0+z1)/2,.36,paraH-.04,mainLen+.08);
      box(roof,m.teal,xOut+sIn*.18,yRoofTop+paraH+.05,(z0+z1)/2,.44,.10,mainLen+.14);
    }else{
      box(roof,m.slatePav,xOut+sIn*.18,yRoofTop+paraH/2+.02,(z0+z1)/2,.36,paraH-.04,mainLen+.08);
      box(roof,m.teal,xOut+sIn*.18,yRoofTop+paraH+.05,(z0+z1)/2,.44,.10,mainLen+.14);
    }

    if(isStaunton){
      for(const rz of [29.8,-32.5]){
        box(roof,m.plaster,xMid+sIn*1.5,yRoofTop+1.30,rz,8.4,2.60,5.2);
        box(roof,m.roofConc,xMid+sIn*1.5,yRoofTop+2.62,rz,8.0,.08,4.8);
        box(roof,m.teal,xMid+sIn*1.5,yRoofTop+2.65,rz+2.52,8.5,.10,.22);
        box(roof,m.teal,xMid+sIn*1.5,yRoofTop+2.65,rz-2.52,8.5,.10,.22);
        box(roof,m.teal,xMid+sIn*1.5+4.12,yRoofTop+2.65,rz,.22,.10,5.2);
        box(roof,m.teal,xMid+sIn*1.5-4.12,yRoofTop+2.65,rz,.22,.10,5.2);
        box(roof,m.concreteDark,xMid+sIn*1.5,yRoofTop+1.15,rz+(rz>0?-2.62:2.62),1.2,2.1,.10);
      }
      for(const hz of [-20.0,-6.0,9.5,20.5]){
        box(roof,m.louvreBox,xMid-.8,yRoofTop+1.15,hz,4.2,1.95,3.4);
        box(roof,m.steel,xMid-.8,yRoofTop+2.16,hz,4.3,.08,3.5);
        box(roof,m.galv,xMid+2.5,yRoofTop+.65,hz,1.8,.95,2.2);
        for(const dz of [-2.4,2.4]){
          box(roof,m.acWhite,xMid-.8,yRoofTop+.62,hz+dz,1.15,.92,.78);
          box(roof,m.concreteDark,xMid-.8,yRoofTop+1.10,hz+dz,.82,.05,.62);
        }
        tube(roof,m.galv,xMid-3.8,yRoofTop+.75,hz,.32,1.10,.32,10);
        tube(roof,m.steel,xMid-3.8,yRoofTop+1.34,hz,.46,.14,.46,10);
      }
      box(roof,m.galv,xMid-3.2,yRoofTop+1.10,-27.2,2.6,1.85,2.4);
      box(roof,m.galv,xMid-3.2,yRoofTop+1.10,25.5,2.4,1.65,2.2);
    }else{
      box(roof,m.plaster,xMid-1.0,yRoofTop+1.15,-32.5,7.8,2.30,5.0);
      box(roof,m.roofConc,xMid-1.0,yRoofTop+2.32,-32.5,7.5,.08,4.7);
      box(roof,m.slatePav,xMid-1.0,yRoofTop+1.15,30.2,8.2,2.30,5.4);
      box(roof,m.roofConc,xMid-1.0,yRoofTop+2.32,30.2,7.8,.08,5.0);
      for(const hz of [-19.5,-4.0,11.0,21.5]){
        box(roof,m.louvreBox,xMid+.6,yRoofTop+1.05,hz,4.6,1.80,3.8);
        box(roof,m.steel,xMid+.6,yRoofTop+1.98,hz,4.7,.08,3.9);
        box(roof,m.galv,xMid-3.0,yRoofTop+.62,hz,1.7,.90,2.4);
        for(const dz of [-2.6,2.6]){
          box(roof,m.acWhite,xMid+.6,yRoofTop+.58,hz+dz,1.10,.88,.76);
          box(roof,m.concreteDark,xMid+.6,yRoofTop+1.04,hz+dz,.78,.05,.60);
        }
        tube(roof,m.galv,xMid+3.8,yRoofTop+.72,hz,.30,1.05,.30,10);
        tube(roof,m.steel,xMid+3.8,yRoofTop+1.28,hz,.44,.14,.44,10);
      }
      box(roof,m.steel,xMid-.4,yRoofTop+.55,3.5,3.6,.65,7.8);
      box(roof,m.canopyGlass,xMid-.4,yRoofTop+.90,3.5,3.4,.08,7.6);
    }
  }

  buildQuartersBlock({xIn:-18.04,xOut:-33.65,upperFloors:6,hasDarkTopPav:false,isStaunton:true});
  buildQuartersBlock({xIn:0.58,  xOut:16.19, upperFloors:6,hasDarkTopPav:true, isStaunton:false});

  // --- G. RAISED STAUNTON STREET SE SUBSTATION ANNEX (+1 STOREY -> 6.35 m, Finding [12], 12.jpg & 38.jpg!) ---
  const subH=6.35; // Aligns cleanly under the 4th window band from top (leaving 4 wide window bands visible per 12.jpg!)
  box(body,m.plaster,-36.42,Y_STAUNTON+subH/2,26.2,5.55,subH,20.4);
  box(body,m.roofConc,-36.42,Y_STAUNTON+subH+.04,26.2,5.30,.12,20.1);
  // Crisp white coping parapet & deep-teal cap edge
  box(body,m.plaster,-36.42,Y_STAUNTON+subH+.26,16.1,5.55,.42,.26);
  box(body,m.plaster,-36.42,Y_STAUNTON+subH+.26,36.3,5.55,.42,.26);
  box(body,m.plaster,-39.10,Y_STAUNTON+subH+.26,26.2,.26,.42,20.4);
  box(body,m.teal,-39.10,Y_STAUNTON+subH+.50,26.2,.32,.07,20.48);
  // Vertical architectural pilaster reveals flanking the steel doors (38.jpg!)
  for(const pz of [19.4,24.0,28.8,34.4]) box(body,m.plaster,-39.24,Y_STAUNTON+subH/2,pz,.14,subH,.48);
  // Detailed weathered brownish-grey double steel substation doors: recessed jambs, center stile, handles, ventilation louvres & drip hoods (12.jpg & 38.jpg!)
  for(const [dz,dw,dh,dbl] of [[20.8,1.20,2.75,false],[26.0,2.55,3.35,true],[32.0,3.15,3.45,true]]){
    // Recessed steel outer jamb & header frame (clean depth stepping — ZERO z-fighting!)
    box(body,m.darkMetal,-39.18,Y_STAUNTON+dh/2+.05,dz,.10,dh+.10,dw+.16);
    // Door leaves proud of outer frame jamb in authentic weathered steel grey (`m.concreteDark`)
    box(body,m.concreteDark,-39.24,Y_STAUNTON+dh/2+.05,dz,.08,dh-.06,dw-.06);
    if(dbl){
      box(body,m.darkMetal,-39.305,Y_STAUNTON+dh/2+.05,dz,.04,dh-.04,.055); // Meeting stile seam
      for(const sh of [-.14,.14]) box(body,m.steel,-39.345,Y_STAUNTON+1.15,dz+sh,.05,.24,.035); // Twin steel handles
      // Subtle recessed upper & lower louvered vents
      for(const sl of [-dw*.24,dw*.24]){
        box(body,m.darkMetal,-39.315,Y_STAUNTON+dh*.72,dz+sl,.03,.54,dw*.32);
        box(body,m.darkMetal,-39.315,Y_STAUNTON+dh*.24,dz+sl,.03,.48,dw*.32);
      }
    }else{
      box(body,m.steel,-39.345,Y_STAUNTON+1.15,dz+.38,.05,.22,.035);
    }
    // Projecting concrete/steel rain drip lintel & large upper intake louvre bank
    box(body,m.steel,-39.30,Y_STAUNTON+dh+.12,dz,.20,.12,dw+.28);
    box(body,m.darkMetal,-39.24,Y_STAUNTON+dh+.95,dz,.10,1.08,dw*.82);
    for(let lv=-3;lv<=3;lv++) box(body,m.steel,-39.29,Y_STAUNTON+dh+.95+lv*.13,dz,.04,.04,dw*.76);
  }
  // Tall vertical intake louver slots between doors (12.jpg & 38.jpg!)
  for(const lz of [22.3,23.2]){
    box(body,m.darkMetal,-39.23,Y_STAUNTON+2.45,lz,.10,3.40,.56);
    for(let lv=-8;lv<=8;lv++) box(body,m.steel,-39.28,Y_STAUNTON+2.45+lv*.18,lz,.04,.04,.48);
  }
  // Exposed overhead drainage pipe on substation NW return wall (38.jpg!)
  beam(body,m.plaster,[-39.18,Y_STAUNTON+4.80,16.05],[-37.20,Y_STAUNTON+4.35,16.05],.16,.16);
  // Authentic stepped exposed-aggregate mosaic planter bench along Staunton/Aberdeen corner (24.jpg, 38.jpg!)
  for(const [pz,pw,ph] of [[17.6,2.6,1.35],[19.6,1.8,0.95],[21.2,1.6,0.62]]){
    box(body,m.pebbleWall,-39.55,Y_STAUNTON+ph/2,pz,1.05,ph,pw);
    box(body,m.granite,-39.55,Y_STAUNTON+ph+.06,pz,1.16,.12,pw+.08);
    box(body,m.soil,-39.55,Y_STAUNTON+ph+.04,pz,.82,.08,pw-.24);
  }
};
