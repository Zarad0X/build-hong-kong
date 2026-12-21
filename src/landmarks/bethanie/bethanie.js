// 伯大尼修院 · Béthanie (139 Pok Fu Lam Road, 1875; Declared Monument 2013; HKAPA Landmark Heritage Campus)
// Local metres with heading=-13.17° (OSM way/342540425 + Old Dairy Farm Cowsheds way/342540429):
//   +Z faces 166.8° SSE (Main 7-bay South Neo-Gothic facade, Porte-Cochère, forecourt & Wellcome Theatre cowsheds)
//   -Z faces 346.8° NNW (George C. Tso Memorial Chapel semi-circular apse, U-shaped Service Wing & Pok Fu Lam Rd gate)
//   +X faces  76.8° ENE (8-bay East veranda colonnade, double-flight side stair, glass lift & Pok Fu Lam Rd slope)
//   -X faces 256.8° WSW (8-bay West veranda colonnade, coastal walkway & South China Sea / Lamma Channel view)
window.buildBethanie=detail=>{
  const kit=window.makeLandmarkParts("bethanie",detail);
  const {T,hk,root,far,pi,mat,metal,glass,box,tube,beam,face,slab,edge,tree,body,base,roof,ground,done}=kit;

  // Palette calibrated to 2009–2026 Commons photos & LandsD Z20 orthophoto:
  // warm ivory-cream roughcast lime stucco, deep warm shaded veranda recesses, HK granite rubble plinths,
  // dark charcoal Sir Y.K. Pao Studio glazed roof & cowshed pyramidal roofs, white painted Chapel roof,
  // warm chestnut-teak cowshed casement windows, terracotta brick driveway coping & checkerboard lower plaza.
  const stucco=mat(0xe9e0c8,.86,.02);
  const stuccoShade=mat(0xc6bba0,.90,.02);
  const trim=mat(0xf2ebd8,.80,.02);
  const chapelRoof=mat(0xf0eadc,.78,.02);
  const granitePlinth=mat(0x6c675e,.92,.02);
  const graniteAshlar=mat(0xb2a895,.86,.02);
  const verandaTile=mat(0xd0c8b5,.84,.02);
  const darkCharcoal=mat(0x2b3036,.68,.12);
  const studioFrame=metal(0x363d45,.36);
  const teakWood=mat(0x6d3f22,.62,.05);
  const barnRed=mat(0x6d3026,.72,.04);
  const terracottaCap=mat(0xa95842,.85,.02);
  const slateRoof=mat(0x3a4046,.82,.04);
  const pavePlaza=mat(0xc9c4b9,.88,.02);
  const paveBrick=mat(0x88796c,.92,.01);
  const checkerPlaza=mat(0xc9a17a,.90,.02);
  const roadAsphalt=mat(0x70757a,.92,.02);
  const lawnMat=mat(0x4d7335,.96,.01);
  const hedgeDark=mat(0x284722,.95,.01);
  const bronzeDark=metal(0x25292d,.42);
  const innerDark=mat(0x1f2428,.94,.02);
  const studioGlass=glass("studio",0x243442,.36,16,3.5);
  const winGlass=glass("windows",0x2e4354,.26,10,2.5);
  const liftGlass=glass("lift",0x7da4a8,.30,10,2.5);
  liftGlass.transparent=true;liftGlass.opacity=0.58;
  const railGlass=mat(0xcfdce0,.14,.10,{transparent:true,opacity:0.34,depthWrite:false});
  const stainedGlass=mat(0x335a9c,.36,.08,{emissive:0x1b3460,emissiveIntensity:0.24});
  const warmGlow=mat(0xfbe2a6,.32,0,{emissive:0xffca66,emissiveIntensity:0.45});
  const nightWash=mat(0xc6bba0,.88,.02,{emissive:0xffb852,emissiveIntensity:0.0});
  const nightStudioCeil=mat(0x262b30,.72,.08,{emissive:0xffbf66,emissiveIntensity:0.0});
  const nightLights=[];

  // Vertical elevation datum (metres above lower Wellcome Theatre terrace Y = 0.00):
  // Survey spot heights (AMO Plan HKM9387a): Wellcome Theatre 153.5 m, Béthanie forecourt 159.9 m.
  // Terraced hillside rises 4.50 m via two landscaped stone-retained tiers & smooth curved approach ramp.
  const Y={
    lower:0.12,        // lower terrace plaza (Wellcome Theatre octagons & Pok Fu Lam Rd gate)
    midTerrace:2.35,   // mid landscaped retaining terrace between cowsheds & forecourt
    chapelCourt:2.75,  // sunken Chapel ambulatory courtyard level (refs 17_, 22_)
    plaza:4.50,        // Béthanie main forecourt plaza (refs 16_, 18_, 23_, 24_)
    gfFloor:6.00,      // G/F veranda deck atop 1.50 m granite rubble plinth (9 granite steps)
    gfBalTop:7.02,     // G/F pierced balustrade coping
    gfSpring:9.00,     // G/F arch springing line
    f1Floor:10.70,     // 1/F veranda deck & Porte-Cochère upper terrace deck
    f1BalTop:11.72,    // 1/F pierced balustrade coping
    f1Spring:13.55,    // 1/F Gothic pointed arch springing line
    f1Apex:15.65,      // 1/F Gothic pointed arch apex
    cornice:16.45,     // main cornice moulding
    parapet:17.35,     // top of pierced quatrefoil roof parapet frieze
    pinnacle:18.85,    // main corner gabled pinnacle cap top
    studioEaves:18.15, // Sir Y.K. Pao Studio glazed clerestory top
    ridge:23.50        // Sir Y.K. Pao Studio gable & pitched glass roof ridge (calibrated to 2010/2011 compare!)
  };

  // Exact OSM way/342540425 Main Sanatorium bounds:
  // X in [-13.90, +11.75] (25.65 m E–W), Z in [+5.05, +34.34] (29.29 m N–S)
  const X0=-13.90,X1=11.75,Z0=5.05,Z1=34.34;
  const MX=(X0+X1)/2,MZ=(Z0+Z1)/2; // (-1.075, +19.695)
  const VER=2.85;                   // wrap-around veranda depth matching narrow corner bay width
  const coreX0=X0+VER,coreX1=X1-VER; // [-11.05, +8.90] = 19.95 m
  const coreZ0=Z0,coreZ1=Z1-VER;     // [+5.05, +31.49] = 26.44 m

  // South 7-bay (1 + 5 + 1) pier X coordinates (verified in 18_, 23_, 24_)
  const sXs=[X0,coreX0];
  for(let i=1;i<=4;i++)sXs.push(coreX0+(coreX1-coreX0)*i/5);
  sXs.push(coreX1,X1);

  // East & West 8-bay (1 + 6 + 1) pier Z coordinates from South Z1 to North Z0 (verified in crop_east18)
  const sideZs=[Z1,Z1-VER];
  for(let j=1;j<=5;j++)sideZs.push((Z1-VER)-((Z1-VER)-(Z0+VER))*j/6);
  sideZs.push(Z0+VER,Z0);

  // Chapel parameters (centered on main block symmetry axis MX = -1.075, projecting North -Z)
  const CHAPEL_X=MX;
  const CHAPEL_Z1=Z0;       // +5.05 m (meets North wall of main sanatorium)
  const CHAPEL_Z0=-9.05;    // 3 nave bays × 4.70 m = 14.10 m straight nave
  const APSE_R=4.55;        // semi-circular North apse reaching Z = -13.60 m

  // Old Dairy Farm Octagonal Cowsheds (The Wellcome Theatre, OSM way/342540429)
  const COW_W={x:7.35,z:75.25,r:8.45};
  const COW_E={x:27.45,z:81.20,r:8.35};

  // Load close-detail Blender & texture module ONLY in mapExterior & viewer (ZERO distant leakage)
  const fine=far?null:window.bethanieDetails(kit,{
    stucco,stuccoShade,trim,granitePlinth,graniteAshlar,verandaTile,darkCharcoal,
    teakWood,terracottaCap,slateRoof,pavePlaza,paveBrick,checkerPlaza,lawnMat,
    winGlass,stainedGlass,innerDark,bronzeDark,warmGlow,nightLights,
    Y,MX,X0,X1,Z0,Z1,sXs,eZs:sideZs,wZs:sideZs,
    CHAPEL_X,CHAPEL_Z0,CHAPEL_Z1,APSE_R,COW_W,COW_E
  });

  // --- Geometry Helpers ---
  function archCurve(uMid,ySpring,hw,rise,pointed,segs){
    const pts=[];
    if(pointed){
      const r=(hw*hw+rise*rise)/(2*hw);
      const cxL=uMid+(r-hw),cxR=uMid-(r-hw);
      const aMax=Math.acos(Math.max(-1,Math.min(1,(r-hw)/r)));
      for(let i=0;i<segs;i++){
        const a=pi-aMax*(i/segs);
        pts.push([cxL+r*Math.cos(a),ySpring+r*Math.sin(a)]);
      }
      pts.push([uMid,ySpring+rise]);
      for(let i=1;i<=segs;i++){
        const a=aMax*(1-i/segs);
        pts.push([cxR+r*Math.cos(a),ySpring+r*Math.sin(a)]);
      }
    }else{
      const r=(hw*hw+rise*rise)/(2*rise);
      const cy=ySpring+rise-r;
      const aSpan=Math.asin(Math.min(1,hw/r));
      const n=segs*2;
      for(let i=0;i<=n;i++){
        const a=pi/2+aSpan-2*aSpan*(i/n);
        pts.push([uMid+r*Math.cos(a),cy+r*Math.sin(a)]);
      }
    }
    return pts;
  }

  // True 3D pierced arched colonnade bay (real open archways, curved soffits, exterior pilasters)
  function buildArchBay(parent,e,u0,u1,yFloor,ySpring,yTop,rise,pointed,th,pierW=0.58){
    const oa=u0+pierW/2,ob=u1-pierW/2;
    const uMid=(oa+ob)/2,hw=(ob-oa)/2;
    const segs=far?4:8;
    const pts=archCurve(uMid,ySpring,hw,rise,pointed,segs);
    const ht=th/2;
    for(let i=0;i<pts.length-1;i++){
      const [ua,ya]=pts[i],[ub,yb]=pts[i+1];
      face(parent,stucco,e.pt(ua,ya,ht),e.pt(ub,yb,ht),e.pt(ub,yTop,ht),e.pt(ua,yTop,ht));
      face(parent,stuccoShade,e.pt(ub,yb,-ht),e.pt(ua,ya,-ht),e.pt(ua,yTop,-ht),e.pt(ub,yTop,-ht));
      face(parent,stuccoShade,e.pt(ua,ya,ht),e.pt(ua,ya,-ht),e.pt(ub,yb,-ht),e.pt(ub,yb,ht));
    }
    e.panel(parent,trim,uMid,yTop-0.06,0,u1-u0,0.12,th+0.08);
    const hPier=yTop-yFloor;
    for(const pu of [u0,u1]){
      e.panel(parent,stucco,pu,yFloor+hPier/2,0,pierW,hPier,th);
      e.panel(parent,trim,pu,yFloor+hPier/2,ht+0.055,pierW*0.78,hPier,0.11);
    }
  }

  function placeBalustrade(parent,e,uMid,yBase,span,tOff=0,scaleY=1){
    const p=e.pt(uMid,yBase,tOff);
    if(fine){
      fine.addBalustrade(p[0],p[1],p[2],e.r,span,scaleY);
    }else{
      const h=1.02*scaleY;
      e.panel(parent,trim,uMid,yBase+0.12,tOff,span,0.20,0.22);
      e.panel(parent,stuccoShade,uMid,yBase+h*0.52,tOff,span-0.06,h*0.56,0.16);
      e.panel(parent,trim,uMid,yBase+h-0.06,tOff,span+0.04,0.12,0.26);
    }
  }

  function placeFrieze(parent,e,uMid,yBase,span,tOff=0){
    const p=e.pt(uMid,yBase,tOff);
    if(fine){
      fine.addFrieze(p[0],p[1],p[2],e.r,span);
    }else{
      e.panel(parent,trim,uMid,yBase+0.10,tOff,span+0.06,0.18,0.34);
      e.panel(parent,stuccoShade,uMid,yBase+0.46,tOff,span,0.56,0.22);
      e.panel(parent,trim,uMid,yBase+0.82,tOff,span+0.06,0.14,0.32);
    }
  }

  function mainCornerPinnacle(x,z,yBase,tall=1.45,w=0.68){
    box(roof,trim,x,yBase+tall*0.38,z,w,tall*0.76,w);
    box(roof,trim,x,yBase+0.08,z,w+0.14,0.16,w+0.14);
    const y0=yBase+tall*0.76,y1=yBase+tall,hw=w/2;
    const tip=[x,y1,z];
    const c=[[x-hw,y0,z-hw],[x+hw,y0,z-hw],[x+hw,y0,z+hw],[x-hw,y0,z+hw]];
    for(let i=0;i<4;i++)face(roof,trim,c[i],c[(i+1)%4],tip);
  }

  function verandaDoor(e,u,yBot,w,h,wallT=0){
    if(fine){
      fine.addLouverDoor(body,e,u,yBot,w,h,wallT);
    }else{
      e.panel(body,trim,u,yBot+h/2,wallT+0.03,w,h,0.05);
      e.panel(body,stuccoShade,u,yBot+h/2,wallT+0.055,w-0.18,h-0.18,0.03);
    }
  }

  // =========================================================================
  // 1. MAIN NEO-GOTHIC SANATORIUM BUILDING (1875)
  // =========================================================================
  const plH=Y.gfFloor-Y.plaza;
  box(body,granitePlinth,MX,Y.plaza+plH/2,MZ,X1-X0-0.12,plH,Z1-Z0-0.12);
  box(body,graniteAshlar,MX,Y.gfFloor-0.08,MZ,X1-X0+0.18,0.16,Z1-Z0+0.18);
  for(const cx of [X0+0.15,X1-0.15])for(const cz of [Z0+0.15,Z1-0.15]){
    box(body,graniteAshlar,cx,Y.plaza+plH/2,cz,0.92,plH,0.92);
  }

  // Veranda floor slabs + horizontal band mouldings
  box(body,verandaTile,MX,Y.gfFloor+0.04,MZ,X1-X0-0.08,0.08,Z1-Z0-0.08);
  box(body,verandaTile,MX,Y.f1Floor-0.14,MZ,X1-X0-0.10,0.28,Z1-Z0-0.10);
  box(body,stuccoShade,MX,Y.cornice-0.16,MZ,X1-X0-0.10,0.32,Z1-Z0-0.10);
  box(body,trim,MX,Y.f1Floor-0.04,MZ,X1-X0+0.34,0.22,Z1-Z0+0.34);
  box(body,trim,MX,Y.cornice-0.02,MZ,X1-X0+0.44,0.26,Z1-Z0+0.44);

  // Shaded Inner Masonry Sanatorium Core Walls (warmer night-washable recessed stucco so Gothic arches pop!)
  const coreW=coreX1-coreX0,coreD=coreZ1-coreZ0,coreMZ=(coreZ0+coreZ1)/2;
  const coreH=Y.cornice-Y.gfFloor;
  box(body,nightWash,MX,Y.gfFloor+coreH/2,coreMZ,coreW,coreH,coreD);

  // Inner core doors & windows behind South, East & West verandas
  const coreS=edge([coreX0,coreZ1],[coreX1,coreZ1]);
  for(let i=0;i<5;i++){
    const u=((sXs[i+1]+sXs[i+2])/2)-MX;
    if(i!==2)verandaDoor(coreS,u,Y.gfFloor+0.08,1.72,3.10,0.02);
    verandaDoor(coreS,u,Y.f1Floor+0.08,1.72,3.15,0.02);
  }
  const coreE=edge([coreX1,coreZ1],[coreX1,coreZ0]);
  const coreW_e=edge([coreX0,coreZ0],[coreX0,coreZ1]);
  for(let j=0;j<6;j++){
    const zMid=(sideZs[j+1]+sideZs[j+2])/2;
    verandaDoor(coreE,coreMZ-zMid,Y.gfFloor+0.08,1.68,3.05,0.02);
    verandaDoor(coreE,coreMZ-zMid,Y.f1Floor+0.08,1.68,3.10,0.02);
    verandaDoor(coreW_e,zMid-coreMZ,Y.gfFloor+0.08,1.68,3.05,0.02);
    verandaDoor(coreW_e,zMid-coreMZ,Y.f1Floor+0.08,1.68,3.10,0.02);
  }

  // South Front 7-Bay Colonnaded Veranda (+Z face, Z = Z1 = +34.34)
  const southE=edge([X0,Z1-0.24],[X1,Z1-0.24]);
  for(let i=0;i<7;i++){
    const u0=sXs[i]-MX,u1=sXs[i+1]-MX,uMid=(u0+u1)/2,span=u1-u0;
    const isCorner=(i===0||i===6);
    const isCenter=(i===3);
    buildArchBay(body,southE,u0,u1,Y.gfFloor,Y.gfSpring,Y.f1Floor-0.14,isCorner?1.12:0.82,isCorner,0.48);
    if(!isCenter)placeBalustrade(body,southE,uMid,Y.gfFloor+0.02,span-0.56,0.0);
    buildArchBay(body,southE,u0,u1,Y.f1Floor,Y.f1Spring,Y.cornice-0.14,isCorner?1.65:2.05,true,0.48);
    if(!isCenter){
      placeBalustrade(body,southE,uMid,Y.f1Floor+0.02,span-0.56,0.0);
      if(!far)southE.panel(body,railGlass,uMid,Y.f1BalTop+0.20,-0.08,span-0.64,0.34,0.025);
    }
    placeFrieze(roof,southE,uMid,Y.cornice,span-0.10,0.0);
    if(fine&&!isCenter){
      const sp=southE.pt(uMid,Y.gfFloor+2.85,-1.40);
      fine.addWallSconce(sp[0],sp[1],sp[2]);
    }
  }

  // East & West 8-Bay Colonnaded Verandas (+X face X = X1, -X face X = X0)
  const eastE=edge([X1-0.24,Z1],[X1-0.24,Z0]);
  const westE=edge([X0+0.24,Z0],[X0+0.24,Z1]);
  for(let j=0;j<8;j++){
    const zA=sideZs[j],zB=sideZs[j+1],span=zA-zB;
    const uE0=MZ-zA,uE1=MZ-zB,uEm=(uE0+uE1)/2;
    const uW0=zB-MZ,uW1=zA-MZ,uWm=(uW0+uW1)/2;
    const isCorner=(j===0||j===7);
    const isEastStairBay=(j===4||j===5);

    buildArchBay(body,eastE,uE0,uE1,Y.gfFloor,Y.gfSpring,Y.f1Floor-0.14,isCorner?1.12:0.82,isCorner,0.48);
    if(!isEastStairBay)placeBalustrade(body,eastE,uEm,Y.gfFloor+0.02,span-0.56,0.0);
    buildArchBay(body,eastE,uE0,uE1,Y.f1Floor,Y.f1Spring,Y.cornice-0.14,isCorner?1.65:2.05,true,0.48);
    placeBalustrade(body,eastE,uEm,Y.f1Floor+0.02,span-0.56,0.0);
    if(!far)eastE.panel(body,railGlass,uEm,Y.f1BalTop+0.20,-0.08,span-0.64,0.34,0.025);
    placeFrieze(roof,eastE,uEm,Y.cornice,span-0.10,0.0);

    buildArchBay(body,westE,uW0,uW1,Y.gfFloor,Y.gfSpring,Y.f1Floor-0.14,isCorner?1.12:0.82,isCorner,0.48);
    placeBalustrade(body,westE,uWm,Y.gfFloor+0.02,span-0.56,0.0);
    buildArchBay(body,westE,uW0,uW1,Y.f1Floor,Y.f1Spring,Y.cornice-0.14,isCorner?1.65:2.05,true,0.48);
    placeBalustrade(body,westE,uWm,Y.f1Floor+0.02,span-0.56,0.0);
    if(!far)westE.panel(body,railGlass,uWm,Y.f1BalTop+0.20,-0.08,span-0.64,0.34,0.025);
    placeFrieze(roof,westE,uWm,Y.cornice,span-0.10,0.0);
  }

  // Transverse veranda ceiling arches dividing bays inside the walk-through verandas
  for(const zt of sideZs.slice(1,8)){
    for(const cx of [X0+VER/2,X1-VER/2]){
      box(body,stuccoShade,cx,Y.f1Floor-0.58,zt,VER-0.3,0.62,0.36);
      box(body,stuccoShade,cx,Y.cornice-0.62,zt,VER-0.3,0.68,0.36);
    }
  }
  for(const xt of sXs.slice(1,7)){
    box(body,stuccoShade,xt,Y.f1Floor-0.58,Z1-VER/2,0.36,0.62,VER-0.3);
    box(body,stuccoShade,xt,Y.cornice-0.62,Z1-VER/2,0.36,0.68,VER-0.3);
  }

  // Main Sanatorium Corner & Inner Veranda Gabled Pinnacles (exact 4 per South/East/West face, refs 18_, 23_)
  for(const px of [X0+0.22,coreX0,coreX1,X1-0.22])mainCornerPinnacle(px,Z1-0.22,Y.parapet-0.08,px===X0+0.22||px===X1-0.22?1.52:1.22);
  for(const pz of [Z1-VER,Z0+VER,Z0+0.22]){
    mainCornerPinnacle(X0+0.22,pz,Y.parapet-0.08,pz===Z0+0.22?1.45:1.18);
    mainCornerPinnacle(X1-0.22,pz,Y.parapet-0.08,pz===Z0+0.22?1.45:1.18);
  }

  // 1f. Iconic Two-Storey Projecting South Porte-Cochère & Grand Granite Entrance Stair (10_, 18_, 23_, 24_, 27_)
  const pcW=5.28,pcProj=6.75;
  const pcX0=MX-pcW/2,pcX1=MX+pcW/2;
  const pcZ0=Z1-0.10,pcZ1=Z1+pcProj;
  const pcTop=Y.f1Floor+0.32;        // 11.02 m upper balcony terrace
  const pcPara=pcTop+1.06;           // 12.08 m crisp front parapet matching ref 24_!
  const pcArchSpring=Y.plaza+3.05;   // 7.55 m — lower spring for soaring narrow Gothic arch!

  const pcFront=edge([pcX0,pcZ1-0.30],[pcX1,pcZ1-0.30]);
  buildArchBay(base,pcFront,-pcW/2,pcW/2,Y.plaza,pcArchSpring,pcTop,2.90,true,0.62,0.96);
  const pcEast=edge([pcX1-0.30,pcZ1],[pcX1-0.30,pcZ0]);
  const pcWest=edge([pcX0+0.30,pcZ0],[pcX0+0.30,pcZ1]);
  buildArchBay(base,pcEast,-pcProj/2,pcProj/2,Y.plaza,pcArchSpring+0.10,pcTop,2.75,true,0.58,1.32);
  buildArchBay(base,pcWest,-pcProj/2,pcProj/2,Y.plaza,pcArchSpring+0.10,pcTop,2.75,true,0.58,1.32);

  // 3-tier stepped corner Gothic buttresses & grey granite plinth boots (exact ref 24_!)
  for(const sx of [-1,1]){
    const bx=MX+sx*(pcW/2-0.22);
    box(base,graniteAshlar,bx,Y.plaza+0.36,pcZ1-0.08,1.14,0.72,1.14);
    box(base,graniteAshlar,bx,Y.plaza+0.36,pcZ0+0.44,1.00,0.72,1.00);
    box(base,stucco,bx,Y.plaza+2.35,pcZ1+0.14,0.82,4.70,0.46);
    box(base,stucco,bx,Y.plaza+5.20,pcZ1+0.07,0.74,2.40,0.34);
    box(base,stucco,bx,Y.plaza+6.75,pcZ1+0.02,0.66,1.65,0.22);
    box(base,trim,bx,pcTop+0.52,(pcZ0+pcZ1)/2,0.38,1.04,pcProj);
  }
  box(base,verandaTile,MX,pcTop-0.16,(pcZ0+pcZ1)/2,pcW-0.12,0.32,pcProj);
  box(base,trim,MX,pcTop+0.53,pcZ1-0.18,pcW+0.16,1.06,0.38);
  box(base,trim,MX,pcPara+0.04,pcZ1-0.18,pcW+0.28,0.12,0.48);
  if(!far){
    // Glass safety railings seated flush atop the front & both side Porte-Cochère parapets (ZERO mid-air floating!)
    box(base,railGlass,MX,pcPara+0.24,pcZ1-0.18,pcW-0.28,0.34,0.03);
    for(const sx of [-1,1])box(base,railGlass,MX+sx*(pcW/2-0.22),pcTop+1.20,(pcZ0+pcZ1)/2,0.03,0.34,pcProj-0.42);
  }

  // Grand 9-step granite entrance staircase ascending inside Porte-Cochère to G/F veranda (refs 10_, 24_, 27_)
  const nSteps=9,stZStart=Z1+3.15,stZEnd=Z1+0.15;
  for(let s=0;s<nSteps;s++){
    const f0=s/nSteps,f1=(s+1)/nSteps;
    const sz=stZStart+(stZEnd-stZStart)*(f0+f1)/2;
    const sh=(Y.gfFloor-Y.plaza)*f1;
    box(base,graniteAshlar,MX,Y.plaza+sh/2,sz,3.20,sh,(stZStart-stZEnd)/nSteps+0.06);
  }
  for(const sx of [-1,1]){
    const wx=MX+sx*1.76;
    face(base,trim,[wx-0.12,Y.plaza,stZStart],[wx-0.12,Y.plaza+1.10,stZStart],[wx-0.12,Y.gfFloor+1.02,stZEnd],[wx-0.12,Y.plaza,stZEnd]);
    face(base,trim,[wx+0.12,Y.plaza,stZEnd],[wx+0.12,Y.gfFloor+1.02,stZEnd],[wx+0.12,Y.plaza+1.10,stZStart],[wx+0.12,Y.plaza,stZStart]);
    beam(base,graniteAshlar,[wx,Y.plaza+1.14,stZStart],[wx,Y.gfFloor+1.06,stZEnd],0.30,0.12);
    beam(base,bronzeDark,[wx-sx*0.20,Y.plaza+1.02,stZStart],[wx-sx*0.20,Y.gfFloor+0.96,stZEnd],0.055,0.055);
  }

  // Main Entrance Granite Doorway Surround, Semi-Circular Fanlight & Recessed Foyer (refs 10_, 24_)
  const doorZ=coreZ1;
  box(body,innerDark,MX,Y.gfFloor+1.65,doorZ-1.40,2.50,3.30,2.80);
  if(!far){
    const foyerLamp=new T.Mesh(new T.SphereGeometry(0.22,8,6),warmGlow);
    foyerLamp.position.set(MX,Y.gfFloor+2.85,doorZ-0.95);body.add(foyerLamp);nightLights.push(foyerLamp);
  }
  for(const sx of [-1,1])box(body,graniteAshlar,MX+sx*0.95,Y.gfFloor+1.45,doorZ+0.05,0.22,2.90,0.22);
  box(body,graniteAshlar,MX,Y.gfFloor+2.86,doorZ+0.05,2.14,0.26,0.22);
  const fanR=0.88,fanY=Y.gfFloor+2.99;
  const fanSegs=far?6:12;
  for(let i=0;i<fanSegs;i++){
    const a0=pi*i/fanSegs,a1=pi*(i+1)/fanSegs;
    face(body,innerDark,[MX,fanY,doorZ+0.03],[MX+fanR*Math.cos(a0),fanY+fanR*Math.sin(a0),doorZ+0.03],[MX+fanR*Math.cos(a1),fanY+fanR*Math.sin(a1),doorZ+0.03]);
    beam(body,trim,[MX+(fanR+0.06)*Math.cos(a0),fanY+(fanR+0.06)*Math.sin(a0),doorZ+0.07],[MX+(fanR+0.06)*Math.cos(a1),fanY+(fanR+0.06)*Math.sin(a1),doorZ+0.07],0.09,0.09);
  }
  for(const ang of [pi/3,2*pi/3])beam(body,trim,[MX,fanY,doorZ+0.07],[MX+fanR*Math.cos(ang),fanY+fanR*Math.sin(ang),doorZ+0.07],0.05,0.06);
  if(far)box(body,trim,MX,Y.gfFloor+1.36,doorZ+0.04,1.62,2.68,0.08);

  // 1g. Sir Y.K. Pao Studio White Triangular Gables & Double-Glazed Pitched Glass Roof (13_, 18_, 23_, 24_, 30_)
  const stZ0=Z0+2.10,stZ1=coreZ1;
  const stMZ=(stZ0+stZ1)/2,stLen=stZ1-stZ0;
  const clH=Y.studioEaves-Y.cornice;
  box(roof,studioFrame,MX,Y.cornice+clH/2,stMZ,coreW-0.10,clH,stLen-0.24);
  for(const sx of [-1,1]){
    box(roof,studioGlass,MX+sx*(coreW/2-0.02),Y.cornice+clH/2+0.12,stMZ,0.08,clH-0.36,stLen-0.45);
    if(!far){
      for(let z=stZ0+1.2;z<stZ1-0.8;z+=2.0)box(roof,studioFrame,MX+sx*(coreW/2+0.01),Y.cornice+clH/2+0.12,z,0.10,clH-0.20,0.09);
    }
  }
  for(const gz of [stZ1,stZ0]){
    const sg=gz===stZ1?1:-1;
    box(roof,stucco,MX,(Y.cornice+Y.studioEaves)/2,gz,coreW,Y.studioEaves-Y.cornice,0.42);
    for(const t of [-0.21,0.21]){
      face(roof,stucco,[coreX0,Y.studioEaves,gz+t],[coreX1,Y.studioEaves,gz+t],[MX,Y.ridge,gz+t]);
    }
    beam(roof,darkCharcoal,[coreX0-0.18,Y.studioEaves-0.06,gz+sg*0.04],[MX,Y.ridge+0.10,gz+sg*0.04],0.26,0.52);
    beam(roof,darkCharcoal,[coreX1+0.18,Y.studioEaves-0.06,gz+sg*0.04],[MX,Y.ridge+0.10,gz+sg*0.04],0.26,0.52);
    // Warm shaded quatrefoil circular gable oculi (NOT pitch-black holes! Verified in 18_ & 24_!)
    const vz=gz+sg*0.23;
    const ocY=Y.studioEaves+0.82;
    for(const sx of [-1,1]){
      const ox=MX+sx*3.65;
      const rO=0.50,os=far?8:16;
      for(let k=0;k<os;k++){
        const a0=2*pi*k/os,a1=2*pi*(k+1)/os;
        face(roof,stuccoShade,[ox,ocY,vz],[ox+rO*Math.cos(a0),ocY+rO*Math.sin(a0),vz],[ox+rO*Math.cos(a1),ocY+rO*Math.sin(a1),vz]);
        beam(roof,trim,[ox+rO*Math.cos(a0),ocY+rO*Math.sin(a0),vz+sg*0.05],[ox+rO*Math.cos(a1),ocY+rO*Math.sin(a1),vz+sg*0.05],0.09,0.10);
      }
      if(!far){
        box(roof,trim,ox,ocY,vz+sg*0.04,rO*1.85,0.07,0.07);
        box(roof,trim,ox,ocY,vz+sg*0.04,0.07,rO*1.85,0.07);
      }
    }
    // Central pointed Gothic gable vent window
    const cpPts=archCurve(MX,Y.parapet+0.02,0.82,1.12,true,far?4:8);
    for(let k=0;k<cpPts.length-1;k++){
      face(roof,winGlass,[MX,Y.parapet+0.02,vz],[cpPts[k][0],cpPts[k][1],vz],[cpPts[k+1][0],cpPts[k+1][1],vz]);
      beam(roof,trim,[cpPts[k][0],cpPts[k][1],vz+sg*0.05],[cpPts[k+1][0],cpPts[k+1][1],vz+sg*0.05],0.09,0.10);
    }
  }
  for(const sx of [-1,1]){
    const xEave=MX+sx*(coreW/2);
    face(roof,nightStudioCeil,[xEave,Y.studioEaves-0.14,stZ0+0.15],[xEave,Y.studioEaves-0.14,stZ1-0.15],[MX,Y.ridge-0.14,stZ1-0.15],[MX,Y.ridge-0.14,stZ0+0.15]);
    face(roof,studioGlass,[xEave,Y.studioEaves,stZ0+0.10],[xEave,Y.studioEaves,stZ1-0.10],[MX,Y.ridge,stZ1-0.10],[MX,Y.ridge,stZ0+0.10]);
    const nRafters=far?6:13;
    for(let i=0;i<=nRafters;i++){
      const rz=stZ0+0.15+(stLen-0.30)*i/nRafters;
      beam(roof,studioFrame,[xEave,Y.studioEaves+0.05,rz],[MX,Y.ridge+0.05,rz],0.12,0.12);
    }
    const nPurlins=far?4:9;
    for(let p=1;p<nPurlins;p++){
      const f=p/nPurlins;
      const px=xEave+(MX-xEave)*f,py=Y.studioEaves+(Y.ridge-Y.studioEaves)*f+0.07;
      box(roof,studioFrame,px,py,stMZ,0.08,0.10,stLen-0.25);
    }
  }
  box(roof,darkCharcoal,MX,Y.ridge+0.10,stMZ,0.28,0.22,stLen+0.20);

  // 1h. East Double-Flight Side Staircase & Pale-Cyan Glass External Lift Shaft (refs 18_, 28_, crop_east18)
  const stX0=X1,stX1=X1+2.20,stZMid=16.80;
  box(body,stucco,stX0+1.10,Y.plaza+(Y.gfFloor-Y.plaza)/2,stZMid,2.20,Y.gfFloor-Y.plaza,3.40);
  box(body,graniteAshlar,stX0+1.10,Y.gfFloor+0.02,stZMid,2.24,0.12,3.44);
  placeBalustrade(body,edge([stX1-0.12,stZMid+1.65],[stX1-0.12,stZMid-1.65]),0,Y.gfFloor+0.04,3.20,0,0.98);
  for(const szDir of [-1,1]){
    const zNear=stZMid+szDir*1.72,zFar=stZMid+szDir*4.35;
    for(let k=0;k<8;k++){
      const f=(k+1)/8;
      const sz=zFar+(zNear-zFar)*(k+0.5)/8;
      const sh=(Y.gfFloor-Y.plaza)*f;
      box(body,graniteAshlar,stX0+1.10,Y.plaza+sh/2,sz,2.05,sh,Math.abs(zFar-zNear)/8+0.04);
    }
    const wx=stX1-0.10;
    face(body,trim,[wx,Y.plaza,zFar],[wx,Y.plaza+0.98,zFar],[wx,Y.gfFloor+0.98,zNear],[wx,Y.plaza,zNear]);
    beam(body,graniteAshlar,[wx,Y.plaza+1.02,zFar],[wx,Y.gfFloor+1.02,zNear],0.24,0.12);
    beam(body,bronzeDark,[wx-0.20,Y.plaza+0.94,zFar],[wx-0.20,Y.gfFloor+0.94,zNear],0.045,0.045);
  }
  // Modern Pale-Cyan Glass External Lift Shaft with steel diagonal bracing (ref crop_east18!)
  const liftX=X1+1.35,liftZ=Z0-1.15;
  box(body,studioFrame,liftX,Y.plaza+4.40,liftZ,2.40,8.80,2.30);
  box(body,liftGlass,liftX,Y.plaza+4.40,liftZ,2.24,8.40,2.42);
  box(body,liftGlass,liftX,Y.plaza+4.40,liftZ,2.46,8.40,2.24);
  if(!far){
    for(const ly of [Y.plaza+3.2,Y.plaza+6.4])box(body,studioFrame,liftX,ly,liftZ,2.50,0.12,2.44);
  }

  // 1i. NW & NE 3-Storey Corner Stair Towers flanking the Chapel junction (ref 22__B_thanie.JPG!)
  for(const sx of [-1,1]){
    const tx=sx<0?X0+2.55:X1-2.55;
    const tw=5.10,td=4.40,tz=Z0+1.40;
    const th=Y.parapet+1.65-Y.plaza;
    box(body,stucco,tx,Y.plaza+th/2,tz,tw,th,td);
    box(body,trim,tx,Y.parapet+1.65,tz,tw+0.32,0.24,td+0.32);
    const nfZ=tz-td/2-0.03;
    for(const wx of [-1.25,1.25]){
      box(body,innerDark,tx+wx,Y.gfFloor+2.10,nfZ,1.05,2.20,0.08);
      box(body,trim,tx+wx,Y.gfFloor+2.10,nfZ-0.02,1.18,2.34,0.06);
      box(body,winGlass,tx+wx,Y.gfFloor+2.10,nfZ-0.04,0.92,2.05,0.04);
      box(body,innerDark,tx+wx,Y.f1Floor+2.15,nfZ,1.05,2.20,0.08);
      box(body,trim,tx+wx,Y.f1Floor+2.15,nfZ-0.02,1.18,2.34,0.06);
      box(body,winGlass,tx+wx,Y.f1Floor+2.15,nfZ-0.04,0.92,2.05,0.04);
    }
    for(const ax of [-1.35,0,1.35]){
      box(body,stuccoShade,tx+ax,Y.parapet+0.78,nfZ,0.52,0.72,0.08);
      box(body,trim,tx+ax,Y.parapet+0.78,nfZ-0.02,0.62,0.82,0.05);
    }
    if(fine)fine.addPinnacle(tx+sx*(tw/2-0.38),Y.parapet+1.68,tz-td/2+0.38,0,0.68);
  }

  // =========================================================================
  // 2. GEORGE C. TSO MEMORIAL CHAPEL (車家騏紀念堂 · Neo-Gothic Apse & Flying Buttresses)
  // =========================================================================
  const chNaveLen=CHAPEL_Z1-CHAPEL_Z0; // 14.10 m (3 bays × 4.70 m)
  const chMZ=(CHAPEL_Z0+CHAPEL_Z1)/2;  // -2.00 m
  const chHalfW=4.55;
  const chAisleW=5.35;
  const chOutButt=7.15;
  const chDeckY=Y.gfFloor-0.10;        // 5.90 m
  const chAisleEave=12.10;
  const chGablePeak=14.05;
  const chClerTop=16.55;
  const chRidge=20.65;

  box(ground,paveBrick,CHAPEL_X,Y.chapelCourt-0.12,chMZ-2.2,22.0,0.24,24.0);
  box(body,granitePlinth,CHAPEL_X,Y.chapelCourt+0.70,chMZ,chHalfW*2-0.3,1.40,chNaveLen);
  box(body,stuccoShade,CHAPEL_X,(Y.chapelCourt+1.40+chDeckY)/2,chMZ,chHalfW*2-0.5,chDeckY-(Y.chapelCourt+1.40),chNaveLen);
  box(body,trim,CHAPEL_X,chDeckY-0.14,chMZ,chOutButt*2+0.95,0.28,chNaveLen+0.40);

  box(body,stucco,CHAPEL_X,(chDeckY+chClerTop)/2,chMZ,chHalfW*2,chClerTop-chDeckY,chNaveLen);
  box(body,stucco,CHAPEL_X,(chDeckY+chAisleEave)/2,chMZ,chAisleW*2,chAisleEave-chDeckY,chNaveLen-0.20);
  for(const sx of [-1,1]){
    const xo=CHAPEL_X+sx*chAisleW,xi=CHAPEL_X+sx*chHalfW;
    face(roof,chapelRoof,[xo,chAisleEave,CHAPEL_Z0],[xo,chAisleEave,CHAPEL_Z1],[xi,chAisleEave+1.35,CHAPEL_Z1],[xi,chAisleEave+1.35,CHAPEL_Z0]);
  }
  for(const sx of [-1,1]){
    const xe=CHAPEL_X+sx*(chHalfW+0.12);
    face(roof,chapelRoof,[xe,chClerTop+0.25,CHAPEL_Z0],[xe,chClerTop+0.25,CHAPEL_Z1],[CHAPEL_X,chRidge,CHAPEL_Z1],[CHAPEL_X,chRidge,CHAPEL_Z0]);
  }
  box(roof,trim,CHAPEL_X,chRidge+0.08,chMZ,0.26,0.22,chNaveLen+0.10);

  const chBayZs=[CHAPEL_Z1-0.05,CHAPEL_Z1-4.75,CHAPEL_Z1-9.45,CHAPEL_Z0+0.05];
  for(const sx of [-1,1]){
    const ryOut=sx>0?pi/2:-pi/2;
    const xAisle=CHAPEL_X+sx*chAisleW;
    const xOut=CHAPEL_X+sx*chOutButt;
    const xCler=CHAPEL_X+sx*chHalfW;

    for(let k=0;k<4;k++){
      const bz=chBayZs[k];
      box(body,granitePlinth,xOut,Y.chapelCourt+0.55,bz,0.92,1.10,0.92);
      box(body,stucco,xOut,(Y.chapelCourt+1.10+chDeckY)/2,bz,0.82,chDeckY-(Y.chapelCourt+1.10),0.82);

      // Heightened soaring Chapel Flying Buttress Arch + Gabled Outer Pier (refs 16_, 17_, 22_!)
      if(fine){
        fine.addFlyingButtress(xOut,chDeckY,bz,ryOut,1.0);
      }else{
        box(body,stucco,xOut,chDeckY+1.70,bz,0.76,3.40,0.76);
        beam(body,stucco,[xOut,chDeckY+2.65,bz],[xAisle,chDeckY+4.90,bz],0.48,0.52);
      }

      box(body,stucco,xAisle+sx*0.20,(chDeckY+chAisleEave+0.65)/2,bz,0.78,chAisleEave+0.65-chDeckY,0.78);
      if(fine){
        fine.addPinnacle(xAisle+sx*0.20,chAisleEave+0.60,bz,ryOut,0.86);
      }else{
        tube(roof,trim,xAisle+sx*0.20,chAisleEave+1.55,bz,0.28,1.90,0.04,4);
      }

      beam(body,stucco,[xAisle+sx*0.10,chAisleEave+0.30,bz],[xCler,chClerTop-0.55,bz],0.42,0.46);
      box(body,stucco,xCler+sx*0.18,(chAisleEave+chClerTop)/2,bz,0.60,chClerTop-chAisleEave,0.64);
      if(fine){
        fine.addPinnacle(xCler+sx*0.16,chClerTop+0.78,bz,ryOut,0.72);
      }else{
        tube(roof,trim,xCler+sx*0.16,chClerTop+1.50,bz,0.22,1.40,0.03,4);
      }
    }

    for(let bIdx=0;bIdx<3;bIdx++){
      const zA=chBayZs[bIdx],zB=chBayZs[bIdx+1],zMid=(zA+zB)/2,bayL=zA-zB;
      for(const off of [-0.14,0.14]){
        face(body,stucco,[xAisle+off,chAisleEave-0.05,zB+0.25],[xAisle+off,chAisleEave-0.05,zA-0.25],[xAisle+off,chGablePeak,zMid]);
      }
      beam(body,trim,[xAisle+sx*0.08,chAisleEave-0.05,zB+0.20],[xAisle+sx*0.08,chGablePeak+0.08,zMid],0.18,0.26);
      beam(body,trim,[xAisle+sx*0.08,chAisleEave-0.05,zA-0.20],[xAisle+sx*0.08,chGablePeak+0.08,zMid],0.18,0.26);
      box(body,trim,xAisle+sx*0.05,chGablePeak+0.30,zMid,0.12,0.52,0.12);
      box(body,trim,xAisle+sx*0.05,chGablePeak+0.34,zMid,0.12,0.10,0.34);
      tube(body,stuccoShade,xAisle+sx*0.08,chGablePeak-0.88,zMid,0.16,0.24,0.16,10);

      const winBot=chDeckY+0.72;
      const sgPlane=new T.Mesh(new T.PlaneGeometry(2.26,3.75),stainedGlass);
      sgPlane.position.set(xAisle+sx*0.04,winBot+1.98,zMid);
      sgPlane.rotation.y=ryOut;
      body.add(sgPlane);
      if(fine){
        fine.addChapelWindow(xAisle+sx*0.06,winBot,zMid,ryOut,1.0,1.0);
      }else{
        box(body,trim,xAisle+sx*0.10,winBot+1.95,zMid,0.16,3.95,2.40);
        box(body,stainedGlass,xAisle+sx*0.14,winBot+1.95,zMid,0.10,3.60,2.10);
      }

      // Clean non-overlapping clerestory Gothic window (dark glass + crisp outer trim bars, ZERO Z-fighting!)
      const clY=chClerTop-1.65;
      box(body,winGlass,xCler+sx*0.05,clY,zMid,0.08,1.16,1.12);
      for(const sy of [-0.62,0.62])box(body,trim,xCler+sx*0.09,clY+sy,zMid,0.12,0.11,1.32);
      for(const sz of [-0.60,0.60])box(body,trim,xCler+sx*0.09,clY,zMid+sz,0.12,1.28,0.11);
      if(!far)box(body,trim,xCler+sx*0.10,clY,zMid,0.06,1.16,0.06);
      const clE=sx>0?edge([xCler,zA],[xCler,zB]):edge([xCler,zB],[xCler,zA]);
      placeFrieze(roof,clE,0,chClerTop,bayL-0.30,0.0);
    }
  }

  // Semi-Circular North Apse (5 tall pointed stained-glass lancets + radial buttresses + white half-cone roof!)
  const apseSegs=10;
  tube(body,granitePlinth,CHAPEL_X,Y.chapelCourt+0.70,CHAPEL_Z0,APSE_R-0.1,1.40,APSE_R-0.1,apseSegs*2);
  tube(body,trim,CHAPEL_X,chDeckY-0.14,CHAPEL_Z0,APSE_R+1.65,0.28,APSE_R+1.65,apseSegs*2);
  for(let i=0;i<apseSegs;i++){
    const a0=pi+pi*i/apseSegs,a1=pi+pi*(i+1)/apseSegs;
    const xA=CHAPEL_X+APSE_R*Math.cos(a0),zA=CHAPEL_Z0+APSE_R*Math.sin(a0);
    const xB=CHAPEL_X+APSE_R*Math.cos(a1),zB=CHAPEL_Z0+APSE_R*Math.sin(a1);
    face(body,stucco,[xA,chDeckY,zA],[xB,chDeckY,zB],[xB,chClerTop+0.25,zB],[xA,chClerTop+0.25,zA]);
    const rRoof=APSE_R+0.18;
    const rxA=CHAPEL_X+rRoof*Math.cos(a0),rzA=CHAPEL_Z0+rRoof*Math.sin(a0);
    const rxB=CHAPEL_X+rRoof*Math.cos(a1),rzB=CHAPEL_Z0+rRoof*Math.sin(a1);
    face(roof,chapelRoof,[rxA,chClerTop+0.25,rzA],[rxB,chClerTop+0.25,rzB],[CHAPEL_X,chRidge,CHAPEL_Z0]);
  }
  for(let k=0;k<=5;k++){
    const ang=pi+pi*k/5;
    const bx=CHAPEL_X+(APSE_R+0.35)*Math.cos(ang),bz=CHAPEL_Z0+(APSE_R+0.35)*Math.sin(ang);
    const rotY=Math.atan2(Math.cos(ang),Math.sin(ang));
    box(body,stucco,bx,(chDeckY+chClerTop+0.35)/2,bz,0.58,chClerTop+0.35-chDeckY,0.72,rotY);
    if(fine){
      fine.addPinnacle(bx,chClerTop+0.35,bz,rotY,0.68);
    }else{
      tube(roof,trim,bx,chClerTop+1.10,bz,0.20,1.40,0.03,4);
    }
    if(k<5){
      const aMid=pi+pi*(k+0.5)/5;
      const nx=Math.cos(aMid),nz=Math.sin(aMid);
      const tx=-nz,tz=nx;
      const wx=CHAPEL_X+(APSE_R+0.08)*nx,wz=CHAPEL_Z0+(APSE_R+0.08)*nz;
      const wRot=Math.atan2(nx,nz);
      // Tall pointed stained-glass lancet positioned high on apse drum (Y = 8.4..14.0 m) with pointed arch crown!
      const apY0=chDeckY+2.45,apH=4.45,apW=1.42;
      const apSg=new T.Mesh(new T.PlaneGeometry(apW,apH),stainedGlass);
      apSg.position.set(wx,apY0+apH/2,wz);apSg.rotation.y=wRot;body.add(apSg);
      // Sill, flanking jambs & pointed Gothic arch hood over each apse lancet
      box(body,trim,wx,apY0-0.08,wz,apW+0.34,0.16,0.26,wRot);
      for(const s of [-1,1]){
        box(body,trim,wx+s*(apW/2+0.06)*tx,apY0+apH/2,wz+s*(apW/2+0.06)*tz,0.13,apH,0.22,wRot);
      }
      // Pointed arch crown hood + delicate white tracery mullions on each apse lancet
      const apTop=apY0+apH;
      const pL=[wx-(apW/2+0.06)*tx,apTop,wz-(apW/2+0.06)*tz];
      const pR=[wx+(apW/2+0.06)*tx,apTop,wz+(apW/2+0.06)*tz];
      const pApex=[wx,apTop+0.85,wz];
      beam(body,trim,pL,pApex,0.14,0.22);
      beam(body,trim,pR,pApex,0.14,0.22);
      face(body,stainedGlass,pL,pR,pApex);
      if(!far){
        box(body,trim,wx+0.05*nx,apY0+apH/2+0.35,wz+0.05*nz,0.06,apH+0.62,0.08,wRot);
        for(const ty of [apY0+1.4,apY0+2.9,apTop-0.02])box(body,trim,wx+0.05*nx,ty,wz+0.05*nz,apW,0.06,0.08,wRot);
      }
      box(roof,trim,CHAPEL_X+(APSE_R+0.12)*nx,chClerTop+0.42,CHAPEL_Z0+(APSE_R+0.12)*nz,2.65,0.78,0.22,wRot);
    }
  }
  box(roof,trim,CHAPEL_X,chRidge+1.15,CHAPEL_Z0,0.14,2.20,0.14);
  box(roof,trim,CHAPEL_X,chRidge+1.55,CHAPEL_Z0,0.92,0.14,0.14);

  // =========================================================================
  // 3. NORTH & EAST U-SHAPED SERVICE WING (僱工區 · School of Film & Television)
  // =========================================================================
  const swBase=Y.plaza;
  const swRoofY=Y.plaza+8.90;
  const swRoofMat=mat(0xa8aca9,.86,.02);

  // East Service Wing
  box(body,granitePlinth,13.25,Y.lower+(swBase-Y.lower)/2,-5.50,8.75,swBase-Y.lower,21.05);
  box(body,stucco,13.25,(swBase+swRoofY)/2,-5.50,8.80,swRoofY-swBase,21.10);
  box(roof,trim,13.25,swRoofY+0.48,-5.50,8.95,0.92,21.25);
  box(roof,swRoofMat,13.25,swRoofY+0.48,-5.50,8.10,0.96,20.40);
  for(let wz=-13.5;wz<=3.0;wz+=3.2){
    for(const wy of [swBase+2.15,swBase+6.25]){
      for(const wx of [17.68,8.82]){
        box(body,trim,wx,wy,wz,0.12,2.05,1.85);
        box(body,winGlass,wx+(wx>12?0.04:-0.04),wy,wz,0.06,1.80,1.62);
      }
    }
  }

  // North Bar of Service Wing
  const nbCX=(-17.50+12.60)/2,nbW=12.60-(-17.50);
  const nbCZ=(-31.62-23.20)/2,nbD=8.42;
  box(body,granitePlinth,nbCX,Y.lower+(swBase-Y.lower)/2,nbCZ,nbW-0.1,swBase-Y.lower,nbD-0.1);
  box(body,stucco,nbCX,(swBase+swRoofY)/2,nbCZ,nbW,swRoofY-swBase,nbD);
  box(roof,trim,nbCX,swRoofY+0.45,nbCZ,nbW+0.40,0.88,nbD+0.40);
  box(roof,swRoofMat,nbCX,swRoofY+0.50,nbCZ,nbW-0.80,0.86,nbD-0.80);
  for(let wx=-14.5;wx<=10.0;wx+=3.8){
    for(const wy of [swBase+2.15,swBase+6.30]){
      for(const wz of [-31.65,-23.17]){
        box(body,trim,wx,wy,wz,2.10,1.95,0.12);
        box(body,winGlass,wx,wy,wz+(wz<-27?-0.04:0.04),1.88,1.72,0.06);
      }
    }
  }

  // East & West Return Arms framing the Chapel Apse Courtyard (with REAL open West pedestrian portal, ref 15_!)
  box(body,stucco,10.40,(swBase+swRoofY)/2,-19.62,4.40,swRoofY-swBase,7.15);
  box(roof,trim,10.40,swRoofY+0.45,-19.62,4.60,0.88,7.35);
  box(roof,swRoofMat,10.40,swRoofY+0.50,-19.62,3.80,0.86,6.55);

  // West arm: open pedestrian passage portal underneath (ref 15_) + pale light-grey membrane roof matching ortho!
  box(body,stucco,-11.52,(swBase+swRoofY)/2,-17.82,4.15,swRoofY-swBase,10.75);
  const wpCX=-15.55,wpW=3.90;
  box(body,stucco,wpCX,(swBase+3.85+swRoofY)/2,-17.82,wpW,swRoofY-(swBase+3.85),10.75);
  for(const px of [-17.32,-13.78])box(body,stucco,px,swBase+1.92,-17.82,0.36,3.85,10.75);
  box(roof,trim,-13.48,swRoofY+0.12,-17.82,8.55,0.24,11.40);
  box(roof,swRoofMat,-13.48,swRoofY+0.26,-17.82,8.10,0.10,10.90);
  for(const wz of [-12.42,-23.22]){
    const sg=wz>-15?1:-1;
    box(body,trim,wpCX,swBase+6.35,wz+sg*0.04,2.85,1.72,0.12);
    box(body,winGlass,wpCX,swBase+6.35,wz+sg*0.07,2.60,1.48,0.06);
    if(!far){
      for(let mx=-0.85;mx<=0.86;mx+=0.85)box(body,trim,wpCX+mx,swBase+6.35,wz+sg*0.09,0.06,1.52,0.05);
      box(body,trim,wpCX,swBase+6.35,wz+sg*0.09,2.65,0.06,0.05);
    }
  }

  // =========================================================================
  // 4. LOWER SOUTH TERRACE — TWO HISTORIC 1887 OCTAGONAL DAIRY FARM COWSHEDS
  // (惠康劇院 The Wellcome Theatre / Béthanie Theatre, OSM way/342540429, ref 31_)
  // =========================================================================
  function buildOctagonalCowshed(cx,cz,R){
    const y0=Y.lower;
    const hWall=4.35;
    const yEave=y0+hWall;
    const yPeak=yEave+2.85;
    const phase=pi/8;

    const poly=[];
    for(let k=0;k<8;k++){
      const a=phase+2*pi*k/8;
      poly.push([cx+R*Math.cos(a),cz+R*Math.sin(a)]);
    }
    slab(body,stucco,poly,y0,hWall);
    const polyOut=poly.map(([px,pz])=>[cx+(px-cx)*1.045,cz+(pz-cz)*1.045]);
    slab(body,trim,polyOut,yEave-0.28,0.28);
    slab(body,trim,polyOut,yEave-0.55,0.10);

    for(let k=0;k<8;k++){
      const a0=phase+2*pi*k/8,a1=phase+2*pi*(k+1)/8;
      const vx=cx+R*Math.cos(a0),vz=cz+R*Math.sin(a0);
      box(body,trim,vx,y0+hWall/2,vz,0.72,hWall,0.72,-a0);
      box(body,trim,vx,y0+0.38,vz,0.84,0.76,0.84,-a0);

      const pA=poly[k],pB=poly[(k+1)%8];
      const fe=edge(pB,pA);
      fe.panel(body,trim,0,y0+3.35,0.04,fe.w-0.95,0.14,0.10);
      if(k%2===0){
        const wy=y0+2.18,ww=1.74,wh=1.68;
        fe.panel(body,trim,0,wy-wh/2-0.08,0.08,ww+0.32,0.14,0.20);
        fe.panel(body,teakWood,0,wy,0.04,ww,wh,0.10);
        fe.panel(body,winGlass,0,wy,0.06,ww-0.18,wh-0.18,0.06);
        if(!far){
          for(const sx of [-0.30,0.30])fe.panel(body,teakWood,sx,wy,0.085,0.055,wh-0.12,0.04);
          for(const sy of [-0.28,0.28])fe.panel(body,teakWood,0,wy+sy,0.085,ww-0.12,0.055,0.04);
        }
      }else{
        const wy=y0+2.05,ww=0.72,wh=1.54;
        for(const s of [-1,1]){
          const u=s*0.48;
          fe.panel(body,trim,u,wy-wh/2-0.07,0.08,ww+0.20,0.12,0.18);
          fe.panel(body,teakWood,u,wy,0.04,ww,wh,0.10);
          fe.panel(body,winGlass,u,wy,0.06,ww-0.14,wh-0.14,0.06);
          if(!far)fe.panel(body,teakWood,u,wy,0.085,ww-0.10,0.05,0.04);
        }
      }
      if(!far)fe.panel(body,innerDark,0,y0+0.55,0.03,0.18,0.18,0.06);

      const rIn=R*0.97;
      const rx0=cx+rIn*Math.cos(a0),rz0=cz+rIn*Math.sin(a0);
      const rx1=cx+rIn*Math.cos(a1),rz1=cz+rIn*Math.sin(a1);
      const topR=1.35;
      const tx0=cx+topR*Math.cos(a0),tz0=cz+topR*Math.sin(a0);
      const tx1=cx+topR*Math.cos(a1),tz1=cz+topR*Math.sin(a1);
      face(roof,slateRoof,[rx0,yEave-0.02,rz0],[rx1,yEave-0.02,rz1],[tx1,yPeak,tz1],[tx0,yPeak,tz0]);
      beam(roof,graniteAshlar,[rx0,yEave+0.02,rz0],[tx0,yPeak+0.03,tz0],0.09,0.09);
    }

    if(fine){
      fine.addCupola(cx,yPeak-0.06,cz,0,0.86);
    }else{
      tube(roof,trim,cx,yPeak+0.42,cz,1.28,0.82,1.28,8);
      tube(roof,trim,cx,yPeak+1.00,cz,1.40,0.38,0.10,8);
    }
  }

  buildOctagonalCowshed(COW_W.x,COW_W.z,COW_W.r);
  buildOctagonalCowshed(COW_E.x,COW_E.z,COW_E.r);

  // Connecting Single-Storey White Foyer & Skylight Wing between the two octagons
  box(body,stucco,22.2,Y.lower+1.95,71.8,14.5,3.90,6.2);
  box(body,trim,22.2,Y.lower+3.95,71.8,14.8,0.22,6.5);
  box(body,stucco,27.8,Y.lower+1.95,68.8,23.2,3.90,4.8);
  box(roof,studioGlass,28.5,Y.lower+4.05,68.8,21.5,0.18,3.6);
  if(!far){
    for(let sx=18.5;sx<=38.5;sx+=2.0)box(roof,trim,sx,Y.lower+4.16,68.8,0.12,0.14,3.8);
  }
  box(body,barnRed,16.8,Y.lower+1.55,75.0,3.8,2.80,0.16);
  box(body,teakWood,20.2,Y.lower+1.45,75.0,2.2,2.60,0.16);

  // =========================================================================
  // 5. HILLTOP STONE RETAINING TERRACES, SMOOTH CURVED APPROACH RAMP & LANDSCAPING
  // (Placed in `ground` -> scenery group so clickable bbox stays cleanly on buildings!)
  // =========================================================================
  // Organic contoured hillside skirt following Pok Fu Lam Road on East & coastal slope on West (all Y >= 0.00!)
  slab(ground,lawnMat,[[-22,-49.5],[22,-49.5],[30,-10],[38,44],[45,94],[-10,94],[-20,68],[-23,24]],0.0,0.06);
  // Terracotta & cream diagonal checkerboard plaza around West Octagon (ref 31_ & ortho)
  slab(ground,checkerPlaza,[[-3,66],[16,65],[22,86],[11,92],[-2,84]],0.04,0.10);
  slab(ground,pavePlaza,[[14,74],[41.5,72],[41.5,91.5],[12,91.5]],0.04,0.09);
  // White retaining parapet wall fronting lower Wellcome Theatre driveway (exact ref 31_!)
  for(const [a,b] of [[[11.5,87.5],[17.8,90.8]],[[17.8,90.8],[38.5,91.2]]]){
    const re=edge(a,b);
    re.panel(ground,stucco,0,Y.lower+0.78,0,re.w,1.56,0.28);
    re.panel(ground,trim,0,Y.lower+1.60,0,re.w+0.06,0.12,0.36);
  }

  // Upper Béthanie Hilltop Stone-Retained Plateau (Y = 0.06..4.50 m)
  const upperPoly=[[-18.8,-34.5],[19.5,-34.5],[21.0,49.5],[15.5,53.2],[-15.5,53.2],[-18.8,36.5]];
  slab(ground,granitePlinth,upperPoly,0.06,Y.plaza-0.18);
  slab(ground,paveBrick,[[-16.5,33.5],[19.5,33.5],[20.0,49.0],[14.8,52.8],[-14.2,52.8],[-16.5,37.0]],Y.plaza-0.12,0.12);
  // Ceremonial pale grey-white striped plaza directly in front of Porte-Cochère (exact ref 24_!)
  box(ground,pavePlaza,MX,Y.plaza-0.02,Z1+6.20,16.5,0.08,8.40);
  if(!far){
    for(const dx of [-6.0,-2.6,2.6,6.0])box(ground,paveBrick,MX+dx,Y.plaza+0.025,Z1+6.20,0.42,0.02,8.40);
  }
  // West coastal brick promenade walkway alongside Béthanie & under NW Service Wing portal
  slab(ground,paveBrick,[[-18.6,-33.5],[-13.9,-33.5],[-13.9,36.0],[-18.6,36.0]],Y.plaza-0.12,0.12);
  const westEdge=edge([-18.4,35.5],[-18.4,-31.5]);
  const nWestBal=18;
  for(let i=0;i<nWestBal;i++){
    const u0=-westEdge.w/2+westEdge.w*i/nWestBal,u1=-westEdge.w/2+westEdge.w*(i+1)/nWestBal;
    placeBalustrade(ground,westEdge,(u0+u1)/2,Y.plaza,u1-u0-0.08,0,0.96);
    westEdge.panel(ground,terracottaCap,(u0+u1)/2,Y.plaza+1.00,0,u1-u0,0.09,0.28);
  }

  // Two parallel green planted garden terraces stepping down between Béthanie forecourt & Wellcome Theatre
  slab(ground,granitePlinth,[[-2.0,53.2],[23.5,53.2],[26.5,63.5],[-2.0,63.5]],0.06,Y.midTerrace);
  slab(ground,lawnMat,[[-1.4,53.8],[23.0,53.8],[25.8,63.0],[-1.4,63.0]],Y.midTerrace+0.04,0.10);
  // Forecourt edge parapet overlooking terraced garden (stops cleanly east of the ramp mouth at X = -2.2!)
  for(const [a,b] of [[[-2.2,52.8],[15.2,52.8]],[[15.2,52.8],[20.0,49.0]],[[20.0,49.0],[19.5,24.0]]]){
    const fe=edge(a,b);
    fe.panel(ground,stucco,0,Y.plaza+0.55,0,fe.w,1.10,0.26);
    fe.panel(ground,terracottaCap,0,Y.plaza+1.12,0,fe.w+0.06,0.09,0.34);
  }

  // Smooth Continuous Curved Approach Driveway Ramp (ZERO sawtooth steps, ZERO forecourt overlap!)
  // Stops cleanly right at the forecourt mouth (Z = 52.8, Y = 4.50 m)!
  const rampPts=[
    [6.5,93.5,0.14],[4.2,87.5,0.45],[-1.5,82.0,1.02],[-7.2,75.8,1.72],
    [-10.6,68.8,2.46],[-11.0,61.6,3.22],[-8.6,55.8,3.96],[-5.6,52.6,4.50]
  ];
  const rampHW=2.75;
  // Compute continuous left/right edge vertices at each waypoint along averaged tangents
  const leftV=[],rightV=[];
  for(let i=0;i<rampPts.length;i++){
    const prev=rampPts[Math.max(0,i-1)],next=rampPts[Math.min(rampPts.length-1,i+1)];
    const dx=next[0]-prev[0],dz=next[1]-prev[1],dl=Math.hypot(dx,dz)||1;
    // Right-hand normal pointing East/inner (+X when heading North -Z)
    const nx=-dz/dl,nz=dx/dl;
    leftV.push([rampPts[i][0]-nx*rampHW,rampPts[i][2],rampPts[i][1]-nz*rampHW]);
    rightV.push([rampPts[i][0]+nx*rampHW,rampPts[i][2],rampPts[i][1]+nz*rampHW]);
  }
  for(let i=0;i<rampPts.length-1;i++){
    const L0=leftV[i],L1=leftV[i+1],R0=rightV[i],R1=rightV[i+1];
    // Continuous smooth asphalt ramp surface
    face(ground,roadAsphalt,L0,R0,R1,L1);
    // Continuous granite retaining skirt walls dropping cleanly to Y = 0.00 on BOTH outer & inner sides!
    face(ground,granitePlinth,[L0[0],0.0,L0[2]],[L1[0],0.0,L1[2]],L1,L0);
    face(ground,granitePlinth,[R1[0],0.0,R1[2]],[R0[0],0.0,R0[2]],R0,R1);
    // Smooth continuous white lower plinth curb + pierced Gothic balustrade + sloped terracotta brick coping!
    for(const [A,B,inner] of [[L0,L1,false],[R0,R1,true]]){
      if(inner&&i<3)continue; // inner edge opens cleanly to lower checkerboard plaza
      const re=edge([A[0],A[2]],[B[0],B[2]]);
      const yMin=Math.min(A[1],B[1]),yAvg=(A[1]+B[1])/2;
      // Stepped solid curb wedge bridging slope under level balustrade panel
      face(ground,stucco,A,B,[B[0],B[1]+0.30,B[2]],[A[0],A[1]+0.30,A[2]]);
      // Vertical white pier post at each curve joint (matches stepped joints in refs 04_ & 06_!)
      box(ground,trim,A[0],A[1]+0.56,A[2],0.34,1.12,0.34);
      if(i===rampPts.length-2)box(ground,trim,B[0],B[1]+0.56,B[2],0.34,1.12,0.34);
      if(fine){
        fine.addBalustrade((A[0]+B[0])/2,yMin+0.02,(A[2]+B[2])/2,re.r,re.w-0.30,0.94);
      }else{
        face(ground,trim,A,B,[B[0],B[1]+0.98,B[2]],[A[0],A[1]+0.98,A[2]]);
      }
      // Solid sloped top fascia sealing balustrade smoothly beneath sloped terracotta coping!
      beam(ground,trim,[A[0],A[1]+0.93,A[2]],[B[0],B[1]+0.93,B[2]],0.23,0.18);
      beam(ground,terracottaCap,[A[0],A[1]+1.04,A[2]],[B[0],B[1]+1.04,B[2]],0.28,0.10);
    }
  }
  // Ramp top (-5.6, 52.6) connects seamlessly into brick forecourt (zero patch step!)

  // North Pok Fu Lam Road Tiered Granite Ashlar Retaining Wall & Driveway Apron (refs 11_, 29_, 32_)
  slab(ground,graniteAshlar,[[-17.5,-34.2],[15.5,-34.2],[12.5,-42.5],[-15.5,-42.5]],0.06,Y.plaza-0.35);
  slab(ground,paveBrick,[[-16.0,-42.5],[14.0,-42.5],[14.0,-49.2],[-16.0,-49.2]],0.04,0.10);

  // Manicured Forecourt Hedges & Mid-Terrace Planters
  for(const [hx,hw] of [[MX-8.55,6.8],[MX+7.60,6.6]]){
    box(ground,graniteAshlar,hx,Y.plaza+0.12,Z1+1.55,hw+0.3,0.24,2.40);
    box(ground,hedgeDark,hx,Y.plaza+0.58,Z1+1.55,hw,0.88,1.95);
  }
  box(ground,hedgeDark,11.5,Y.midTerrace+0.62,56.5,21.0,1.05,2.2);
  box(ground,hedgeDark,12.5,Y.midTerrace+0.62,61.0,22.0,1.05,2.0);

  // Black colonial hexagonal street lamps along forecourt & ramp outer balustrade pier posts (100% clear of carriageway!)
  if(fine){
    for(const [lx,ly,lz] of [
      [MX+6.8,Y.plaza,Z1+9.5],[14.2,Y.plaza,Z1+11.5],
      [-11.8,Y.plaza,Z1+10.0],[leftV[5][0],leftV[5][1],leftV[5][2]],[leftV[3][0],leftV[3][1],leftV[3][2]],
      [-15.8,Y.plaza,16.0],[16.5,Y.plaza,22.0]
    ])fine.addColonialLamp(lx,ly,lz);
  }

  // Lush Pok Fu Lam hillside trees (grounded solidly on open lawn/forecourt, ZERO retaining wall collisions!)
  const trees=[
    [-20.5,0.06,26.0,10.5],[-21.2,0.06,10.0,11.0],[-20.8,0.06,-8.0,10.8],[-19.5,0.06,-26.0,10.2],
    [24.5,0.06,28.0,11.0],[24.8,0.06,10.0,10.5],[23.5,0.06,-10.0,11.2],[21.5,0.06,-26.0,10.6],
    [16.8,0.06,-40.2,9.5],[-17.5,0.06,-41.5,9.8],
    [-16.2,0.06,50.0,9.5],[-15.2,0.06,70.0,8.6],[35.5,0.06,56.0,9.2],[40.5,0.06,76.0,8.4],
    [MX-11.2,Y.plaza,Z1+1.6,4.2],[MX+9.4,Y.plaza,Z1+1.5,4.6]
  ];
  for(const [tx,ty,tz,th] of trees)tree(ground,tx,ty,tz,th);

  if(fine)fine.finalize();

  // =========================================================================
  // 6. CURATED VIEWER CAMERAS & NIGHT ARCHITECTURAL LIGHTING
  // =========================================================================
  const views={
    orbit:{
      target:[4.0,8.5,29.5],theta:-0.56,phi:1.08,distance:122,fieldOfView:40,
      mobile:{target:[4.0,8.0,30.5],theta:-0.54,phi:1.06,distance:138,fieldOfView:42}
    },
    south:{
      target:[MX,12.2,24.0],theta:0.56,phi:1.40,distance:46,fieldOfView:44,
      mobile:{target:[MX,11.8,24.0],theta:0.54,phi:1.39,distance:56,fieldOfView:46}
    },
    entrance:{
      target:[MX-0.9,8.7,35.6],theta:-0.18,phi:1.46,distance:16.2,fieldOfView:46,
      mobile:{target:[MX-0.9,8.5,35.6],theta:-0.18,phi:1.45,distance:20.0,fieldOfView:48}
    },
    chapel:{
      target:[CHAPEL_X-1.0,11.4,-2.4],theta:-1.92,phi:1.32,distance:23.5,fieldOfView:46,
      mobile:{target:[CHAPEL_X-1.0,11.2,-2.4],theta:-1.92,phi:1.30,distance:28.5,fieldOfView:48}
    },
    veranda:{
      target:[-11.0,10.2,32.0],theta:-1.08,phi:1.38,distance:44,fieldOfView:44,
      mobile:{target:[-11.0,10.0,32.0],theta:-1.08,phi:1.36,distance:52,fieldOfView:46}
    },
    cowsheds:{
      target:[16.2,4.2,77.6],theta:-0.38,phi:1.38,distance:37,fieldOfView:44,
      mobile:{target:[16.2,4.0,77.6],theta:-0.38,phi:1.36,distance:45,fieldOfView:46}
    },
    roof:{
      target:[3.5,9.0,26.0],theta:-0.72,phi:0.62,distance:122,fieldOfView:42,
      mobile:{target:[3.5,9.0,27.0],theta:-0.70,phi:0.60,distance:138,fieldOfView:44}
    },
    night:{
      target:[MX,11.6,24.0],theta:0.46,phi:1.36,distance:50,fieldOfView:44,
      mobile:{target:[MX,11.4,24.0],theta:0.46,phi:1.35,distance:60,fieldOfView:46},
      lightScale:[0.34,0.38,0.48],
      exposure:0.98,
      note:"夜間燈光示意：尖拱迴廊暖光、包玉剛禮堂天窗與小教堂彩繪玻璃透光"
    }
  };

  root.userData.setPreviewView=id=>{
    const isNight=id==="night";
    if(hk.strength)hk.strength.value=isNight?0.16:1.0;
    stainedGlass.emissiveIntensity=isNight?1.35:0.24;
    warmGlow.emissiveIntensity=isNight?2.10:0.45;
    nightWash.emissiveIntensity=isNight?0.36:0.0;
    nightStudioCeil.emissiveIntensity=isNight?0.58:0.0;
  };

  return done(views);
};
