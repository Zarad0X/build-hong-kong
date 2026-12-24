// 舊油麻地警署 · Old Yau Ma Tei Police Station (627 Canton Road, Yau Ma Tei, 1922)
// Local metres with heading=221°: +Z faces 41° NE out of the indented corner portico,
// Canton Road East Wing extends toward -X/-Z, Public Square Street North Wing toward +X/-Z,
// and the courtyard + 1950s L-shaped New Wing sit behind (-Z).
// Coordinates derived from OSM ways 160323966, 160323973, 160323971 and Hong Kong LandsD orthophoto.
window.buildYmtPolice=detail=>{
  const kit=window.makeLandmarkParts("ymt-police",detail);
  const {far,hk,pi,glass,metal,mat,box,tube,beam,face,slab,edge,body,base,roof,ground,done}=kit;

  // Palette calibrated to 2018-2026 photos (cool dove-grey Edwardian stucco, deep police
  // slate-blue dado, charcoal steel casements/eaves, weathered clay tiles, warm 1950s concrete).
  const stucco=mat(0xbec5cb,.85,.02);
  const stuccoShade=mat(0x9ca5ad,.88,.02);
  const trim=mat(0xd1d7dc,.78,.02);
  const dado=mat(0x283c51,.72,.04);
  const darkMetal=metal(0x212830,.28);
  const eavesDark=mat(0x262d35,.68,.12);
  const tiles=mat(0x696058,.88,.02);
  const tileRib=mat(0x524b44,.9,.02);
  const flatRoof=mat(0xadb2b5,.92,.01);
  const newWall=mat(0xc3c0b3,.86,.02);
  const newTrim=mat(0xd4d1c6,.82,.02);
  const newRoof=mat(0x3b4045,.92,.02);
  const paving=mat(0x989ea2,.94,.01);
  const tarmac=mat(0x4e5358,.95,.01);
  const lobbyFloor=mat(0xb2b6b9,.85,.02);
  const blueIron=metal(0x284b70,.30);
  const winGlass=glass("windows",0x1c2b38,.46,16,3.2);
  const doorGlass=glass("doors",0x223340,.54,5,2.5);
  const innerDark=mat(0x161d24,.94,.02);
  const warmGlow=mat(0xf2d9a8,.45,0,{emissive:0xeec078,emissiveIntensity:.58});
  const acBox=mat(0xd1d5d8,.68,.08);

  hk.masonry(paving,.9,.45,1);
  hk.masonry(flatRoof,1.6,1.6,1);

  // Calibrated Edwardian storey heights (m), matched to 01_exterior_2023.jpg & 34_jan2026_44.jpg:
  // G/F 0..4.58, 1/F 4.58..8.70, 2/F 8.70..12.75, wing parapet 13.50, pavilion parapet 14.85.
  const Y={
    dado:1.32, gfTop:4.58, f1Top:8.70, f2Top:12.75,
    parapet:13.50, pavTop:14.85, ridge:15.55,
    arcClear:4.06, arcD:3.30, pierD:0.74
  };

  // Exact OSM footprint vertices in heading=221 local metres
  const E_S=[-32.29,-1.23],E_NE=[-10.71,40.82]; // Canton Rd outer face (47.26 m)
  const N_NE=[0.35,41.81],N_NW=[22.89,14.27];   // Public Sq St outer face (35.59 m)
  const eWing=edge(E_S,E_NE);                   // +t points ESE onto Canton Rd
  const nWing=edge(N_NE,N_NW);                  // +t points NNW onto Public Sq St

  const eDepth=13.43,nDepth=12.94;
  const eBackA=eWing.pt(-eWing.w/2,0,-eDepth),eBackB=eWing.pt(eWing.w/2,0,-eDepth);
  const nBackA=nWing.pt(-nWing.w/2,0,-nDepth),nBackB=nWing.pt(nWing.w/2,0,-nDepth);
  const eBack=edge([eBackB[0],eBackB[2]],[eBackA[0],eBackA[2]]);
  const nBack=edge([nBackB[0],nBackB[2]],[nBackA[0],nBackA[2]]);
  const L_IN=eWing.pt(eWing.w/2,0,-Y.arcD);     // [-7.77, 39.31] Canton arcade NE inner corner
  const R_IN=nWing.pt(-nWing.w/2,0,-Y.arcD);    // [-2.20, 39.72] Public Sq arcade NE inner corner
  const CX=(L_IN[0]+R_IN[0])/2;                 // -4.99 m central entrance X
  const CZ=38.05;                               // central pediment wall Z
  const P_L=[CX-1.90,CZ],P_R=[CX+1.90,CZ];

  // Four arcade portal edges (outward +t faces out of each arcade end)
  const eArcNE=edge(E_NE,[L_IN[0],L_IN[2]]);
  const eArcSE=edge([eWing.pt(-eWing.w/2,0,-Y.arcD)[0],eWing.pt(-eWing.w/2,0,-Y.arcD)[2]],E_S);
  const nArcNE=edge([R_IN[0],R_IN[2]],N_NE);
  const nArcNW=edge(N_NW,[nWing.pt(nWing.w/2,0,-Y.arcD)[0],nWing.pt(nWing.w/2,0,-Y.arcD)[2]]);
  const southEnd=edge([eBackA[0],eBackA[2]],E_S);
  const westEnd=edge(N_NW,[nBackB[0],nBackB[2]]);
  const frontBay=edge(P_L,P_R);

  // Close-detail helper (only loaded in mapExterior & viewer, never in distant "map")
  const fine=far?null:window.ymtPoliceDetails(kit,{
    stucco,stuccoShade,trim,dado,darkMetal,eavesDark,tiles,tileRib,flatRoof,
    newWall,newTrim,newRoof,paving,tarmac,lobbyFloor,blueIron,winGlass,doorGlass,
    innerDark,warmGlow,acBox,Y,eWing,nWing,eArcNE,eArcSE,nArcNE,nArcNW,
    southEnd,westEnd,frontBay,E_S,E_NE,N_NE,N_NW,L_IN,R_IN,P_L,P_R,CX,CZ,eDepth,nDepth
  });

  // Framed dark steel Edwardian casement window sitting cleanly on outward face at wallT
  function edWin(e,u,yBot,w,h,wallT=0.0,mullions=2,transoms=3){
    const yc=yBot+h/2;
    e.panel(body,innerDark,u,yc,wallT+0.025,w-0.06,h-0.06,0.04);
    e.panel(body,winGlass,u,yc,wallT+0.055,w-0.08,h-0.08,0.03);
    e.panel(body,trim,u,yBot-0.06,wallT+0.12,w+0.20,0.12,0.24);
    e.panel(body,stuccoShade,u,yBot+h+0.055,wallT+0.06,w+0.16,0.11,0.12);
    for(const s of [-1,1]) e.panel(body,trim,u+s*(w/2+0.04),yc,wallT+0.05,0.08,h+0.04,0.10);
    if(far){
      e.panel(body,darkMetal,u,yc,wallT+0.078,w,0.07,0.04);
      e.panel(body,darkMetal,u,yc,wallT+0.078,0.07,h,0.04);
      return;
    }
    for(const s of [-1,1]){
      e.panel(body,darkMetal,u+s*(w/2-0.035),yc,wallT+0.078,0.07,h,0.06);
      e.panel(body,darkMetal,u,yc+s*(h/2-0.035),wallT+0.078,w,0.07,0.06);
    }
    for(let i=1;i<mullions;i++)
      e.panel(body,darkMetal,u-w/2+w*i/mullions,yc,wallT+0.080,0.045,h-0.08,0.045);
    for(let j=1;j<transoms;j++)
      e.panel(body,darkMetal,u,yBot+h*j/transoms,wallT+0.080,w-0.08,0.04,0.045);
  }

  // Banded rusticated vertical pier/pilaster
  function rustPier(e,u,y0,y1,t,w,d,withDado=true){
    const h=y1-y0;
    if(withDado&&y0<Y.dado){
      const dh=Math.min(Y.dado,y1)-y0;
      e.panel(body,dado,u,y0+dh/2,t,w+0.04,dh,d+0.04);
      if(y1>Y.dado) e.panel(body,stucco,u,(Y.dado+y1)/2,t,w,y1-Y.dado,d);
    }else{
      e.panel(body,stucco,u,y0+h/2,t,w,h,d);
    }
    if(!far){
      const start=Math.max(y0,withDado?Y.dado+0.12:y0+0.18);
      for(let yy=start;yy<y1-0.20;yy+=0.40)
        e.panel(body,stuccoShade,u,yy,t+d/2+0.005,w+0.02,0.044,0.045);
    }
  }

  // Build one long Edwardian street wing.
  // Inner core is trimmed back by neTrim at the NE V-junction so the concave entrance bay
  // (vPolyGF/vPolyUpper) is never intruded upon by the rectangular wing boxes!
  function buildWing(e,backE,depth,nBays,hasStartPav,hasEndPav,splitFlatWest){
    const L=e.w,pavW=6.45,neTrim=6.2;
    const uStartPav=hasStartPav?-L/2+pavW:-L/2+0.78;
    const uEndPav=hasEndPav?L/2-pavW:L/2-0.78;
    const midSpan=uEndPav-uStartPav;
    const bayW=midSpan/nBays;

    // Trimmed inner core range (East Wing trims +u end near NE; North Wing trims -u end near NE)
    const coreA=splitFlatWest?-L/2+neTrim:-L/2+0.02;
    const coreB=splitFlatWest?L/2-0.02:L/2-neTrim;
    const coreLen=coreB-coreA,coreU=(coreA+coreB)/2;
    const coreD=depth-Y.arcD;
    const coreT=-Y.arcD-coreD/2;

    // 1. Inner G/F building solid core (trimmed clear of NE corner recess!)
    e.panel(body,stucco,coreU,Y.gfTop/2,coreT,coreLen,Y.gfTop,coreD);
    // Arcade inner wall continues right up to the NE corner recess edge (L_IN / R_IN)
    const wallLen=L-0.08;
    e.panel(body,stucco,0,Y.gfTop/2,-Y.arcD-0.16,wallLen,Y.gfTop,0.32);
    e.panel(body,dado,0,Y.dado/2,-Y.arcD+0.02,wallLen,Y.dado,0.06);
    // Arcade walkable concrete floor & coffered ceiling slab
    e.panel(ground,paving,0,-0.06,-Y.arcD/2,L+0.2,0.12,Y.arcD+0.2);
    e.panel(body,trim,0,Y.arcClear+0.26,-Y.arcD/2,L,Y.gfTop-Y.arcClear,Y.arcD);

    // 2. Full 1/F & 2/F structural massing:
    //    (a) Outer verandah strip (t = -Y.arcD..-0.22) runs FULL length L to the NE corner pavilions
    //    (b) Inner core (t = -depth..-Y.arcD) runs trimmed length coreLen so NE concave corner stays clean!
    e.panel(body,stucco,0,(Y.gfTop+Y.f2Top)/2,-(Y.arcD+0.22)/2,L-0.04,Y.f2Top-Y.gfTop,Y.arcD-0.22);
    e.panel(body,stucco,coreU,(Y.gfTop+Y.f2Top)/2,coreT,coreLen,Y.f2Top-Y.gfTop,coreD);
    // Continuous 1/F floor belt & deep 1/F->2/F overhanging cornice ledge
    e.panel(body,trim,0,Y.gfTop-0.10,0.10,L+0.12,0.24,0.32);
    e.panel(body,trim,0,Y.f1Top-0.11,0.24,L+0.20,0.22,0.58);
    e.panel(body,eavesDark,0,Y.f1Top+0.04,0.30,L+0.26,0.08,0.70);
    // Continuous 2/F eaves cornice & wing roof parapet
    e.panel(body,trim,0,Y.f2Top-0.06,0.22,L+0.18,0.24,0.54);
    e.panel(body,eavesDark,0,Y.f2Top+0.09,0.26,L+0.22,0.08,0.62);
    e.panel(body,stucco,0,(Y.f2Top+Y.parapet)/2,-0.16,L,Y.parapet-Y.f2Top,0.34);
    e.panel(body,trim,0,Y.parapet+0.05,-0.14,L+0.08,0.10,0.42);
    // Rear courtyard parapet & string courses (trimmed length)
    const backU=-coreU;
    backE.panel(body,stucco,backU,(Y.f2Top+Y.parapet-0.08)/2,-0.16,coreLen,Y.parapet-Y.f2Top-0.08,0.32);
    backE.panel(body,dado,backU,Y.dado/2,0.02,coreLen,Y.dado,0.06);
    backE.panel(body,trim,backU,Y.f1Top-0.08,0.08,coreLen,0.18,0.22);

    // 3. Middle colonnade bays (OPEN G/F arcade bays + paired 1/F & 2/F windows)
    for(let i=0;i<=nBays;i++){
      const u=uStartPav+i*bayW;
      const isEdge=(i===0&&hasStartPav)||(i===nBays&&hasEndPav);
      const pw=isEdge?0.90:0.78;
      rustPier(e,u,0,Y.arcClear,-Y.pierD/2,pw,Y.pierD,true);
      rustPier(e,u,Y.gfTop,Y.f1Top-0.15,-0.06,pw+0.04,0.36,false);
      rustPier(e,u,Y.f1Top+0.08,Y.f2Top-0.14,-0.06,pw+0.04,0.36,false);
      e.panel(body,trim,u,Y.arcClear-0.09,-Y.pierD/2,pw+0.12,0.15,Y.pierD+0.12);
    }
    for(let i=0;i<nBays;i++){
      const uc=uStartPav+(i+0.5)*bayW;
      e.panel(body,stucco,uc,(Y.arcClear+Y.gfTop)/2,-Y.pierD/2,bayW,Y.gfTop-Y.arcClear,Y.pierD);
      e.panel(body,stucco,uc,(Y.gfTop+Y.f1Top)/2,-0.16,0.34,Y.f1Top-Y.gfTop-0.2,0.24);
      e.panel(body,stucco,uc,(Y.f1Top+Y.f2Top)/2,-0.16,0.34,Y.f2Top-Y.f1Top-0.2,0.24);
      for(const s of [-1,1]){
        const wu=uc+s*(bayW*0.215);
        edWin(e,wu,Y.gfTop+0.82,1.12,2.08,-0.22,2,3);
        edWin(e,wu,Y.f1Top+0.84,1.12,2.00,-0.22,2,3);
        if(!far&&s>0&&i%2===0){
          e.panel(body,acBox,wu,Y.gfTop+2.64,0.06,0.68,0.42,0.44);
          e.panel(body,darkMetal,wu,Y.gfTop+2.64,0.29,0.58,0.32,0.03);
        }
      }
      if(fine){
        fine.arcadeInnerBay(e,uc,bayW,i,splitFlatWest);
      }else{
        for(const s of [-1,1])
          e.panel(body,winGlass,uc+s*1.05,2.35,-Y.arcD+0.04,1.18,1.88,0.05);
      }
      // Outward-facing rear courtyard windows (outside the inner V-corner annex area)
      const bu=-uc;
      const nearCorner=splitFlatWest?(bu>L/2-11):(bu<-L/2+13);
      if(!nearCorner){
        for(const s of [-1,1]){
          const wu=bu+s*(bayW*0.22);
          edWin(backE,wu,1.38,1.10,1.95,0.0,2,3);
          edWin(backE,wu,Y.gfTop+0.82,1.10,2.02,0.0,2,3);
          edWin(backE,wu,Y.f1Top+0.84,1.10,1.94,0.0,2,3);
        }
      }
    }

    // 4. Corner Pavilions (Triple narrow arches on G/F + 3 windows with 2 classical Blender columns + stepped parapet)
    const pavSpecs=[];
    if(hasStartPav) pavSpecs.push({pu:-L/2+pavW/2,archU:-L/2+3.40,outerU:-L/2+0.42});
    if(hasEndPav) pavSpecs.push({pu:L/2-pavW/2,archU:L/2-3.40,outerU:L/2-0.42});
    for(const {pu,archU,outerU} of pavSpecs){
      rustPier(e,outerU,0,Y.arcClear,-Y.pierD/2,0.84,Y.pierD+0.06,true);
      rustPier(e,outerU,Y.gfTop,Y.f1Top-0.15,0.0,0.92,0.48,false);
      rustPier(e,outerU,Y.f1Top+0.08,Y.f2Top-0.14,0.0,0.92,0.48,false);
      if(fine){
        fine.pavilionTripleArch(e,archU);
      }else{
        for(const px of [-0.81,0.81]) rustPier(e,archU+px,0,2.76,-Y.pierD/2,0.56,Y.pierD,true);
        e.panel(body,stucco,archU,3.68,-Y.pierD/2,5.04,1.84,Y.pierD);
      }
      for(const wx of [-1.62,0,1.62]){
        edWin(e,archU+wx,Y.gfTop+0.82,1.06,2.10,-0.22,2,3);
        edWin(e,archU+wx,Y.f1Top+0.84,1.06,2.00,-0.22,2,3);
      }
      if(fine){
        fine.pavilionColumns(e,archU);
      }else{
        for(const cx of [-0.81,0.81]){
          tube(body,trim,...e.pt(archU+cx,Y.gfTop+1.92,-0.02),0.17,2.85,0.14,8);
          tube(body,trim,...e.pt(archU+cx,Y.f1Top+1.88,-0.02),0.16,2.72,0.13,8);
        }
      }
      // Deeper corner pavilion cornice overhang & iconic two-tier stepped Edwardian parapet
      e.panel(body,trim,pu,Y.f1Top-0.10,0.34,pavW+0.28,0.24,0.78);
      e.panel(body,eavesDark,pu,Y.f1Top+0.05,0.40,pavW+0.34,0.09,0.88);
      e.panel(body,trim,pu,Y.f2Top-0.04,0.28,pavW+0.24,0.26,0.68);
      e.panel(body,eavesDark,pu,Y.f2Top+0.11,0.34,pavW+0.30,0.09,0.78);
      e.panel(body,stucco,pu,(Y.f2Top+Y.pavTop-0.44)/2,-0.16,pavW+0.04,Y.pavTop-Y.f2Top-0.44,0.42);
      e.panel(body,stucco,pu,Y.pavTop-0.23,-0.16,pavW-1.15,0.46,0.42);
      e.panel(body,trim,pu,Y.pavTop+0.04,-0.14,pavW-1.05,0.10,0.50);
      e.panel(body,trim,pu,Y.pavTop-0.42,-0.14,pavW+0.12,0.09,0.48);
    }

    // 5. Roof assembly: flat verandah decks + pitched Chinese-tiled roof (+ flat 1950s west half on North Wing)
    e.panel(roof,flatRoof,0,Y.f2Top+0.10,-1.55,L-0.3,0.18,2.90);
    e.panel(roof,flatRoof,coreU,Y.f2Top+0.10,-depth+1.55,coreLen-0.2,0.18,2.90);
    const tOut=-2.75,tIn=-depth+2.65,tMid=(tOut+tIn)/2;
    const roofEaves=Y.f2Top+0.18,roofRidge=Y.ridge;
    if(splitFlatWest){
      const uSplit=-L/2+15.6;
      const uEastA=-L/2+0.8,uEastB=uSplit;
      const uRidgeA=-L/2+3.8,uRidgeB=uSplit-2.2;
      face(roof,tiles,e.pt(uEastA,roofEaves,tOut),e.pt(uEastB,roofEaves,tOut),e.pt(uRidgeB,roofRidge,tMid),e.pt(uRidgeA,roofRidge,tMid));
      face(roof,tiles,e.pt(uEastB,roofEaves,tIn),e.pt(uEastA,roofEaves,tIn),e.pt(uRidgeA,roofRidge,tMid),e.pt(uRidgeB,roofRidge,tMid));
      face(roof,tiles,e.pt(uEastB,roofEaves,tOut),e.pt(uEastB,roofEaves,tIn),e.pt(uRidgeB,roofRidge,tMid));
      beam(roof,tileRib,e.pt(uRidgeA,roofRidge+0.06,tMid),e.pt(uRidgeB,roofRidge+0.06,tMid),0.24,0.20);
      if(!far){
        const ribs=Math.ceil((uEastB-uEastA)/0.55);
        for(let i=1;i<ribs;i++){
          const uu=uEastA+(uEastB-uEastA)*i/ribs;
          const ur=Math.max(uRidgeA,Math.min(uRidgeB,uu));
          beam(roof,tileRib,e.pt(uu,roofEaves,tOut),e.pt(ur,roofRidge,tMid),0.04);
          beam(roof,tileRib,e.pt(uu,roofEaves,tIn),e.pt(ur,roofRidge,tMid),0.04);
        }
      }
      const flatLen=L/2-uSplit;
      e.panel(roof,flatRoof,uSplit+flatLen/2,Y.f2Top+0.16,-depth/2,flatLen,0.22,depth-0.4);
      e.panel(body,stucco,L/2-0.55,Y.parapet+0.40,-0.16,1.10,0.82,0.38);
      e.panel(body,trim,L/2-0.55,Y.parapet+0.84,-0.14,1.22,0.10,0.46);
    }else{
      const uA=-L/2+1.2,uB=L/2-1.0;
      const uRA=-L/2+4.8,uRB=L/2-3.6;
      face(roof,tiles,e.pt(uA,roofEaves,tOut),e.pt(uB,roofEaves,tOut),e.pt(uRB,roofRidge,tMid),e.pt(uRA,roofRidge,tMid));
      face(roof,tiles,e.pt(uB,roofEaves,tIn),e.pt(uA,roofEaves,tIn),e.pt(uRA,roofRidge,tMid),e.pt(uRB,roofRidge,tMid));
      face(roof,tiles,e.pt(uA,roofEaves,tIn),e.pt(uA,roofEaves,tOut),e.pt(uRA,roofRidge,tMid));
      beam(roof,tileRib,e.pt(uRA,roofRidge+0.06,tMid),e.pt(uRB,roofRidge+0.06,tMid),0.24,0.20);
      beam(roof,tileRib,e.pt(uA,roofEaves+0.04,tOut),e.pt(uRA,roofRidge+0.06,tMid),0.16,0.16);
      beam(roof,tileRib,e.pt(uA,roofEaves+0.04,tIn),e.pt(uRA,roofRidge+0.06,tMid),0.16,0.16);
      if(!far){
        const ribs=Math.ceil((uB-uA)/0.58);
        for(let i=1;i<ribs;i++){
          const uu=uA+(uB-uA)*i/ribs;
          const ur=Math.max(uRA,Math.min(uRB,uu));
          beam(roof,tileRib,e.pt(uu,roofEaves,tOut),e.pt(ur,roofRidge,tMid),0.04);
          beam(roof,tileRib,e.pt(uu,roofEaves,tIn),e.pt(ur,roofRidge,tMid),0.04);
        }
      }
      // South end multi-flue Edwardian chimney stack (31_prosperous_2010.jpg)
      const chU=-L/2+2.6,chT=-depth+3.2;
      e.panel(roof,stucco,chU,14.55,chT,1.95,3.3,0.85);
      e.panel(roof,trim,chU,16.22,chT,2.15,0.18,1.02);
      e.panel(roof,innerDark,chU,15.88,chT,1.60,0.32,0.88);
      for(let k=-1;k<=1;k++) e.panel(roof,stucco,chU+k*0.42,15.88,chT,0.14,0.36,0.92);
    }
  }

  buildWing(eWing,eBack,eDepth,7,true,true,false);
  buildWing(nWing,nBack,nDepth,6,true,false,true);

  // Build the 4 arcade end-arch faces (100% OPEN portals into both ground-floor pedestrian arcades!)
  function buildArcadePortalFace(arcEdge,endEdge,hasPavilion){
    const w=arcEdge.w;
    for(const s of [-1,1]){
      const pw=(w-2.16)/2;
      rustPier(arcEdge,s*(1.08+pw/2),0,Y.gfTop,-Y.pierD/2,pw,Y.pierD,true);
      rustPier(arcEdge,s*(1.08+pw/2),Y.gfTop,Y.f1Top-0.15,0.02,pw+0.04,0.32,false);
      rustPier(arcEdge,s*(1.08+pw/2),Y.f1Top+0.08,Y.f2Top-0.14,0.02,pw+0.04,0.32,false);
    }
    arcEdge.panel(body,stucco,0,(3.18+Y.gfTop)/2,-Y.pierD/2,2.20,Y.gfTop-3.18,Y.pierD);
    if(fine){
      fine.arcadeEndArch(arcEdge);
    }else{
      arcEdge.panel(body,trim,0,3.96,0.06,w+0.08,0.16,0.16);
    }
    edWin(arcEdge,0,Y.gfTop+0.84,1.22,2.05,0.0,2,3);
    edWin(arcEdge,0,Y.f1Top+0.86,1.22,1.98,0.0,2,3);
    arcEdge.panel(body,trim,0,Y.f1Top-0.10,0.32,w+0.34,0.24,0.74);
    arcEdge.panel(body,eavesDark,0,Y.f1Top+0.05,0.38,w+0.40,0.09,0.84);
    arcEdge.panel(body,trim,0,Y.f2Top-0.04,0.26,w+0.30,0.26,0.64);
    arcEdge.panel(body,eavesDark,0,Y.f2Top+0.11,0.32,w+0.34,0.09,0.74);
    if(hasPavilion){
      arcEdge.panel(body,stucco,0,(Y.f2Top+Y.pavTop-0.44)/2,-0.16,w+0.12,Y.pavTop-Y.f2Top-0.44,0.40);
      arcEdge.panel(body,stucco,0,Y.pavTop-0.23,-0.16,w-0.65,0.46,0.40);
      arcEdge.panel(body,trim,0,Y.pavTop+0.04,-0.14,w-0.55,0.10,0.48);
    }else{
      arcEdge.panel(body,stucco,0,(Y.f2Top+Y.parapet)/2,-0.16,w+0.10,Y.parapet-Y.f2Top,0.36);
    }
    if(endEdge){
      const coreW=endEdge.w-Y.arcD;
      const sign=endEdge===southEnd?-1:1;
      const uMid=sign*(Y.arcD/2);
      for(const off of [-coreW*0.24,coreW*0.20]){
        edWin(endEdge,uMid+off,1.35,1.25,2.05,0.0,2,3);
        edWin(endEdge,uMid+off,Y.gfTop+0.84,1.28,2.08,0.0,2,3);
        edWin(endEdge,uMid+off,Y.f1Top+0.86,1.28,1.98,0.0,2,3);
      }
      endEdge.panel(body,dado,uMid,Y.dado/2,0.02,coreW,Y.dado,0.06);
      endEdge.panel(body,trim,uMid,Y.f1Top-0.10,0.18,coreW+0.12,0.22,0.44);
      endEdge.panel(body,eavesDark,uMid,Y.f1Top+0.05,0.22,coreW+0.16,0.08,0.52);
      endEdge.panel(body,trim,uMid,Y.f2Top-0.06,0.16,coreW+0.12,0.22,0.40);
      endEdge.panel(body,stucco,uMid,(Y.f2Top+Y.parapet)/2,-0.16,coreW,Y.parapet-Y.f2Top,0.34);
    }
  }
  buildArcadePortalFace(eArcNE,null,true);
  buildArcadePortalFace(eArcSE,southEnd,true);
  buildArcadePortalFace(nArcNE,null,true);
  buildArcadePortalFace(nArcNW,westEnd,false);

  // -------------------------------------------------------------------------
  // INDENTED NE CORNER MAIN ENTRANCE, TRIANGULAR PEDIMENT & SEMI-CIRCULAR PORTICO
  // Clean V-junction polygon (no overlapping wing slabs!) owning everything behind L_IN->P_L->P_R->R_IN.
  // -------------------------------------------------------------------------
  const eJoinOut=eWing.pt(eWing.w/2-6.2,0,-Y.arcD);
  const eJoinIn=eWing.pt(eWing.w/2-6.2,0,-eDepth);
  const nJoinOut=nWing.pt(-nWing.w/2+6.2,0,-Y.arcD);
  const nJoinIn=nWing.pt(-nWing.w/2+6.2,0,-nDepth);
  const vPolyUpper=[
    [L_IN[0],L_IN[2]],P_L,P_R,[R_IN[0],R_IN[2]],
    [nJoinOut[0],nJoinOut[2]],[nJoinIn[0],nJoinIn[2]],
    [eJoinIn[0],eJoinIn[2]],[eJoinOut[0],eJoinOut[2]]
  ];
  slab(body,stucco,vPolyUpper,Y.gfTop,Y.f2Top-Y.gfTop);
  slab(roof,flatRoof,vPolyUpper,Y.f2Top,0.18);
  // Ground floor behind the 3.4 m deep lit lobby (lobby cavity x in [CX-1.35, CX+1.35], z in [34.5, 38.05])
  const vPolyGF=[
    [L_IN[0],L_IN[2]],[CX-1.36,CZ],[CX-1.36,34.45],
    [CX+1.36,34.45],[CX+1.36,CZ],[R_IN[0],R_IN[2]],
    [nJoinOut[0],nJoinOut[2]],[nJoinIn[0],nJoinIn[2]],
    [eJoinIn[0],eJoinIn[2]],[eJoinOut[0],eJoinOut[2]]
  ];
  slab(body,stucco,vPolyGF,0,Y.gfTop);

  // Continuous V-bend hipped Chinese-tiled roof joining East Wing & North Wing behind the pediment
  const apex=[CX,Y.ridge,30.8];
  const eTopOut=eWing.pt(eWing.w/2-1.0,Y.f2Top+0.18,-2.75);
  const eTopRid=eWing.pt(eWing.w/2-3.6,Y.ridge,-(2.75+eDepth-2.65)/2);
  const nTopOut=nWing.pt(-nWing.w/2+0.8,Y.f2Top+0.18,-2.75);
  const nTopRid=nWing.pt(-nWing.w/2+3.8,Y.ridge,-(2.75+nDepth-2.65)/2);
  const eTopIn=eWing.pt(eWing.w/2-1.0,Y.f2Top+0.18,-eDepth+2.65);
  const nTopIn=nWing.pt(-nWing.w/2+0.8,Y.f2Top+0.18,-nDepth+2.65);
  face(roof,tiles,eTopOut,[CX,Y.f2Top+0.25,CZ-0.2],apex,eTopRid);
  face(roof,tiles,[CX,Y.f2Top+0.25,CZ-0.2],nTopOut,nTopRid,apex);
  face(roof,tiles,eTopIn,eTopRid,apex);
  face(roof,tiles,nTopIn,apex,nTopRid);
  face(roof,tiles,eTopIn,apex,nTopIn);
  beam(roof,tileRib,eTopRid,apex,0.24,0.20);
  beam(roof,tileRib,nTopRid,apex,0.24,0.20);

  // Central recessed pedimented bay (facing +Z, centered at CX=-4.99, CZ=38.05, width 3.80 m — 100% UNOBSTRUCTED!)
  for(const s of [-1,1]){
    rustPier(frontBay,s*1.82,Y.gfTop,Y.f2Top+0.10,0.08,0.56,0.34,false);
  }
  // 1/F wide horizontal 4-part window & 2/F wide tall 4-part window with projecting dark hood (35_jan2026_46.jpg)
  edWin(frontBay,0,Y.gfTop+0.86,2.52,1.52,0.02,4,2);
  edWin(frontBay,0,Y.f1Top+0.58,2.56,2.42,0.02,4,3);
  frontBay.panel(body,eavesDark,0,Y.f1Top+3.18,0.44,2.92,0.12,0.92);
  frontBay.panel(body,trim,0,Y.f1Top+3.10,0.40,2.86,0.08,0.84);

  // Projecting Triangular Edwardian Pediment crowning the central corner bay (y = 12.82..14.80 m)
  const pedY=Y.f2Top+0.08,pedApex=14.82,pedW=2.36;
  face(body,stucco,frontBay.pt(-pedW,pedY,0.16),frontBay.pt(pedW,pedY,0.16),frontBay.pt(0,pedApex-0.16,0.16));
  face(body,stucco,frontBay.pt(-pedW,pedY,-0.36),frontBay.pt(pedW,pedY,-0.36),frontBay.pt(0,pedApex-0.16,-0.36));
  for(const s of [-1,1]){
    beam(body,trim,frontBay.pt(s*(pedW+0.16),pedY-0.04,0.24),frontBay.pt(0,pedApex,0.24),0.22,0.42);
    beam(body,eavesDark,frontBay.pt(s*(pedW+0.20),pedY+0.10,0.28),frontBay.pt(0,pedApex+0.14,0.28),0.14,0.50);
    face(roof,tiles,frontBay.pt(s*pedW,pedY+0.08,0.16),frontBay.pt(0,pedApex+0.08,0.16),frontBay.pt(0,pedApex-0.04,-4.8),frontBay.pt(s*pedW,pedY+0.08,-4.2));
  }
  frontBay.panel(body,trim,0,pedY-0.08,0.20,pedW*2+0.20,0.18,0.34);

  // Flanking narrow angled return bays (left: 1 narrow window/floor; right: 2 narrow 2/F windows & 1 1/F window — NOW 100% VISIBLE!)
  const leftStrip=edge([L_IN[0],L_IN[2]],P_L);
  const rightStrip=edge(P_R,[R_IN[0],R_IN[2]]);
  edWin(leftStrip,0.0,Y.gfTop+0.88,0.68,1.98,0.02,1,3);
  edWin(leftStrip,0.0,Y.f1Top+0.90,0.68,1.92,0.02,1,3);
  edWin(rightStrip,-0.12,Y.gfTop+0.88,0.68,1.98,0.02,1,3);
  edWin(rightStrip,-0.42,Y.f1Top+0.92,0.54,1.84,0.02,1,3);
  edWin(rightStrip,0.34,Y.f1Top+0.92,0.54,1.84,0.02,1,3);
  for(const st of [leftStrip,rightStrip]){
    st.panel(body,stucco,0,(Y.f2Top+Y.parapet)/2,-0.15,st.w+0.14,Y.parapet-Y.f2Top,0.32);
    st.panel(body,trim,0,Y.parapet+0.04,-0.14,st.w+0.18,0.10,0.38);
  }

  // Tall iconic Edwardian central chimney behind the right shoulder of pediment (16.95 m) + left louvred chimney (14.65 m)
  box(roof,stucco,CX+1.75,14.85,CZ-2.6,1.18,4.10,1.08);
  box(roof,trim,CX+1.75,16.92,CZ-2.6,1.34,0.18,1.24);
  box(roof,trim,CX+1.75,16.48,CZ-2.6,1.28,0.12,1.18);
  box(roof,stucco,CX-4.25,13.80,CZ-2.6,1.72,1.62,0.82);
  box(roof,trim,CX-4.25,14.65,CZ-2.6,1.86,0.14,0.94);

  // Two square banded rusticated portico piers spaced at u = ±1.62 m (clear 2.68 m opening to glass doors!)
  for(const s of [-1,1]){
    rustPier(frontBay,s*1.62,0,3.96,1.98,0.56,0.56,true);
    frontBay.panel(base,trim,s*1.62,3.90,1.98,0.68,0.14,0.68);
  }
  if(fine){
    fine.porticoAssembly();
  }else{
    const steps=12,pPts=[[-3.12,-0.15]];
    for(let i=0;i<=steps;i++){
      const a=-pi/2+pi*i/steps;
      pPts.push([3.12*Math.sin(a),0.55+2.20*Math.cos(a)]);
    }
    pPts.push([3.12,-0.15]);
    slab(base,trim,pPts.map(([u,d])=>[CX+u,CZ+d]),3.92,0.92);
    frontBay.panel(base,doorGlass,0,1.36,0.02,2.40,2.72,0.08);
    frontBay.panel(base,darkMetal,0,3.06,0.04,2.56,0.68,0.10);
    frontBay.panel(base,dado,-2.25,Y.dado/2,0.12,1.20,Y.dado,0.22);
    frontBay.panel(base,dado,2.25,Y.dado/2,0.12,1.20,Y.dado,0.22);
  }
  // Recessed interior lobby behind transparent glass double doors (z = 34.45..38.05)
  box(base,lobbyFloor,CX,0.04,CZ-1.8,2.72,0.08,3.60);
  box(base,stucco,CX,2.00,CZ-3.55,2.72,4.00,0.16);
  box(base,dado,CX,0.65,CZ-3.44,2.68,1.30,0.06);
  if(!far){
    box(base,warmGlow,CX,3.78,CZ-1.6,1.80,0.08,0.45);
    box(base,warmGlow,CX,2.45,CZ-3.40,1.40,0.62,0.06);
  }

  // -------------------------------------------------------------------------
  // INNER COURTYARD DIAGONAL REAR ANNEX (OSM way/160323973 p02..p07)
  // -------------------------------------------------------------------------
  const annexPoly=[[0.95,21.95],[1.56,11.95],[-6.69,11.24],[-7.65,17.25],[-6.80,21.65]];
  slab(body,stucco,annexPoly,0,12.40);
  slab(roof,flatRoof,annexPoly,12.40,0.22);
  const aFront=edge([1.56,11.95],[-6.69,11.24]);
  const aLeft=edge([0.95,21.95],[1.56,11.95]);
  for(const ae of [aFront,aLeft]){
    ae.panel(body,dado,0,Y.dado/2,0.02,ae.w,Y.dado,0.06);
    ae.panel(body,stucco,0,12.78,-0.14,ae.w,0.72,0.28);
    ae.panel(body,trim,0,13.16,-0.12,ae.w+0.08,0.10,0.34);
    for(const u of [-ae.w*0.28,0,ae.w*0.28]){
      edWin(ae,u,1.38,1.05,1.90,0.0,2,3);
      edWin(ae,u,Y.gfTop+0.82,1.05,1.95,0.0,2,3);
      edWin(ae,u,Y.f1Top+0.84,1.05,1.88,0.0,2,3);
    }
  }

  // -------------------------------------------------------------------------
  // 1950s L-SHAPED NEW WING (OSM way/160323971)
  // -------------------------------------------------------------------------
  const newPoly=[
    [40.96,-7.50],[25.22,11.08],[17.65,4.70],[20.23,1.80],[18.93,0.73],[25.59,-7.04],
    [19.04,-12.33],[17.13,-10.13],[4.14,-20.84],[5.30,-22.21],[2.11,-24.73],
    [4.06,-27.01],[0.66,-29.91],[2.92,-32.42],[6.14,-29.74],[9.67,-33.76]
  ];
  const nwH=11.95,nwPar=12.70;
  slab(body,newWall,newPoly,0,nwH);
  slab(roof,newRoof,newPoly,nwH,0.16);
  for(let i=0;i<newPoly.length;i++){
    const pe=edge(newPoly[i],newPoly[(i+1)%newPoly.length]);
    pe.panel(body,newTrim,0,(nwH+nwPar)/2,-0.16,pe.w+0.12,nwPar-nwH,0.34);
  }
  const stairPoly=[[0.66,-29.91],[2.92,-32.42],[6.14,-29.74],[4.06,-27.01]];
  slab(roof,newWall,stairPoly,nwH,1.85);
  slab(roof,newRoof,stairPoly,nwH+1.85,0.14);

  // New Wing North Face along Public Square Street (2/F cantilevered gallery matching crop_pubsq_newwing.jpg!)
  const nwNorth=edge([25.22,11.08],[40.96,-7.50]);
  nwNorth.panel(body,newWall,0,8.65,0.68,nwNorth.w+0.08,1.36,1.38);
  nwNorth.panel(body,newWall,0,11.55,0.68,nwNorth.w+0.08,0.96,1.38);
  nwNorth.panel(body,newWall,0,10.10,0.45,nwNorth.w-0.4,1.88,0.90);
  nwNorth.panel(body,newTrim,0,12.12,0.74,nwNorth.w+0.18,0.28,1.52);
  nwNorth.panel(body,newTrim,0,7.95,0.70,nwNorth.w+0.14,0.20,1.44);
  nwNorth.panel(body,innerDark,0,10.10,0.92,nwNorth.w-1.2,1.82,0.06);
  nwNorth.panel(body,winGlass,0,10.10,0.98,nwNorth.w-1.4,1.76,0.04);
  for(let b=0;b<6;b++){
    const u=-nwNorth.w/2+2.1+b*(nwNorth.w-4.2)/5;
    nwNorth.panel(body,newTrim,u,10.10,1.28,0.24,1.90,0.24);
    if(!far) nwNorth.panel(body,acBox,u-0.75,10.50,1.32,0.62,0.36,0.38);
    for(const fy of [1.40,4.82]){
      edWin(nwNorth,u,fy,2.35,1.65,0.0,3,2);
      nwNorth.panel(body,newTrim,u,fy+1.76,0.26,2.65,0.12,0.52);
    }
    if(!far) nwNorth.panel(body,acBox,u+0.75,6.15,0.24,0.62,0.38,0.38);
  }

  // New Wing West Face along Ferry Street
  const nwWest=edge([40.96,-7.50],[9.67,-33.76]);
  nwWest.panel(body,dado,0,0.62,0.02,nwWest.w,1.24,0.06);
  for(const fy of [4.05,7.95,11.82]) nwWest.panel(body,newTrim,0,fy,0.22,nwWest.w+0.12,0.16,0.46);
  for(let b=0;b<10;b++){
    const u=-nwWest.w/2+2.4+b*(nwWest.w-4.8)/9;
    for(const fy of [1.45,4.85,8.65]) edWin(nwWest,u,fy,2.10,1.62,0.0,3,2);
  }

  // New Wing Courtyard-facing East balconies
  const nwCourtA=edge([4.14,-20.84],[17.13,-10.13]);
  const nwCourtB=edge([25.59,-7.04],[18.93,0.73]);
  for(const ce of [nwCourtA,nwCourtB]){
    ce.panel(body,dado,0,0.62,0.02,ce.w,1.24,0.06);
    for(const fy of [4.05,7.95]){
      ce.panel(body,newTrim,0,fy,0.62,ce.w,0.20,1.24);
      ce.panel(body,newWall,0,fy+0.52,1.16,ce.w,0.92,0.14);
      ce.panel(body,newTrim,0,fy+1.00,1.16,ce.w+0.06,0.08,0.18);
    }
    const nb=Math.max(2,Math.round(ce.w/4.2));
    for(let b=0;b<nb;b++){
      const u=-ce.w/2+(b+0.5)*ce.w/nb;
      for(const fy of [1.40,4.88,8.68]) edWin(ce,u,fy,1.85,1.60,0.0,2,2);
    }
  }

  // Covered north driveway link/gatehouse between Old Block and New Wing
  const northGap=edge(N_NW,[25.22,11.08]);
  northGap.panel(body,newTrim,0,4.05,-2.6,northGap.w+0.4,0.30,5.6);
  northGap.panel(base,blueIron,0,1.68,-0.5,northGap.w-0.2,3.25,0.14);

  // -------------------------------------------------------------------------
  // COMPOUND GROUND, COURTYARD & PERIMETER FENCE (ymt-police_ground -> scenery)
  // -------------------------------------------------------------------------
  const sitePoly=[
    [0.35,41.81],[-2.05,44.53],[-5.61,43.85],[-10.71,40.82],[-32.29,-1.23],
    [-35.02,-6.17],[-36.31,-10.59],[-34.53,-14.64],[-31.92,-17.27],
    [3.74,-38.23],[9.67,-33.76],[40.96,-7.50],[22.89,14.27]
  ];
  slab(ground,tarmac,sitePoly,-0.22,0.22);
  const neApron=[
    [1.6,43.0],[-2.1,45.8],[-6.2,45.0],[-12.1,41.4],
    [-33.6,-1.6],[-31.4,-2.6],[-9.8,39.6],[1.2,40.4]
  ];
  slab(ground,paving,neApron,-0.16,0.18);
  const courtPoly=[[-19.5,-7.5],[12.5,5.5],[17.8,-9.5],[3.5,-28.5],[-29.5,-16.0]];
  slab(ground,tarmac,courtPoly,-0.14,0.16);

  // Dark steel perimeter fence & south courtyard vehicle gate
  const fencePts=[[-32.29,-1.23],[-35.02,-6.17],[-36.17,-8.34],[-31.92,-17.27],[3.74,-38.23],[9.67,-33.76]];
  for(let i=0;i<fencePts.length-1;i++){
    const fe=edge(fencePts[i],fencePts[i+1]);
    fe.panel(ground,stuccoShade,0,0.42,0,fe.w,0.84,0.28);
    if(far){
      fe.panel(ground,blueIron,0,1.75,0,fe.w,1.9,0.08);
    }else{
      fe.panel(ground,blueIron,0,2.78,0,fe.w,0.09,0.09);
      fe.panel(ground,blueIron,0,1.02,0,fe.w,0.09,0.09);
      const np=Math.max(3,Math.round(fe.w/0.34));
      for(let j=0;j<=np;j++)
        fe.panel(ground,blueIron,-fe.w/2+fe.w*j/np,1.86,0,0.045,2.05,0.045);
    }
  }

  if(fine) fine.finishDetails();

  // Camera presets matching registered views in landmark.json
  const eArcLook=eWing.pt(12.0,2.0,-1.95);
  return done({
    portico:{target:[CX,6.8,CZ+0.6],theta:0.06,phi:1.43,distance:26.5,fieldOfView:45,mobile:{distance:32,fieldOfView:48}},
    canton:{target:[-20.5,6.4,19.5],theta:-1.02,phi:1.38,distance:36,fieldOfView:46,mobile:{distance:44,fieldOfView:50}},
    publicsq:{target:[10.5,6.2,27.0],theta:0.86,phi:1.38,distance:36,fieldOfView:46,mobile:{distance:44,fieldOfView:50}},
    arcade:{target:[eArcLook[0],2.1,eArcLook[2]],theta:-0.47,phi:1.53,distance:19,fieldOfView:48,mobile:{distance:22,fieldOfView:52}},
    south:{target:[-26.5,6.4,-3.5],theta:-2.42,phi:1.40,distance:28,fieldOfView:46,mobile:{distance:33,fieldOfView:50}},
    courtyard:{target:[4.5,5.2,-4.5],theta:2.85,phi:1.24,distance:46,fieldOfView:48,mobile:{distance:54,fieldOfView:52}},
    roofs:{target:[-3.0,10.5,10.0],theta:0.35,phi:0.55,span:56,frameWidth:84}
  });
};
