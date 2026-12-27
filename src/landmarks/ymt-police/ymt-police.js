// 舊油麻地警署 · Old Yau Ma Tei Police Station (627 Canton Road, Yau Ma Tei, 1922)
// Local metres with heading=221°: +Z faces 41° NE out of the indented corner portico,
// Canton Road East Wing extends toward -X/-Z, Public Square Street North Wing toward +X/-Z,
// and the courtyard + 1950s L-shaped New Wing sit behind (-Z).
// Coordinates derived from OSM ways 160323966, 160323973, 160323971 and Hong Kong LandsD orthophoto.
window.buildYmtPolice=detail=>{
  const kit=window.makeLandmarkParts("ymt-police",detail);
  const {T,emit,far,hk,pi,glass,metal,mat,box,tube,beam,face,slab,edge,body,base,roof,ground,done}=kit;

  // Palette calibrated to 2018-2026 photos (cool dove-grey Edwardian stucco, deep police
  // slate-blue dado, charcoal steel casements/eaves, weathered clay tiles, warm 1950s concrete).
  const stucco=mat(0xb9bec2,.85,.02);
  const stuccoShade=mat(0x94969b,.88,.02);
  const trim=mat(0xc1c5c8,.78,.02),soffit=far?null:mat(0xc1c5c8,.8,.02,{emissive:0xc1c5c8,emissiveIntensity:.34});
  const dado=mat(0x62676e,.74,.02,{emissive:0x62676e,emissiveIntensity:.28});          // entrance recess and portico piers (33.jpg)
  const dadoLow=mat(0xa3a4a5,.76,.02);       // arcade piers and all other wall feet since the 2020s repaint (07.jpg, 09.jpg)
  // The same render with a joint sunk into it every 335 mm; close up the joints are drawn by the material, so they
  // turn every corner. On the map it is the plain render.
  const banded=far?stucco:mat(0xb9bec2,.85,.02,{emissive:0xb9bec2,emissiveIntensity:.10});
  const darkMetal=metal(0x212830,.28);
  const eavesDark=mat(0x474b53,.7,.02);      // painted cornice edge, 51.jpg (January 2026)
  const winFrame=mat(0x1f2740,.5,.18);        // navy steel casements
  // Cream walls over a mid-grey dado behind the arcades (12.jpg, 19.jpg); a little light comes back off the pale paving.
  const innerWall=mat(0xdddad3,.88,.02,{emissive:0xdddad3,emissiveIntensity:.95});
  const ceiling=mat(0xcbc9c2,.9,.02,{emissive:0xcbc9c2,emissiveIntensity:.22});
  const innerDado=mat(0xa0a09f,.80,.02,{emissive:0xa0a09f,emissiveIntensity:.95});
  const tiles=mat(0x696058,.88,.02);
  const tileRib=mat(0x524b44,.9,.02),tileEnd=mat(0x7d6353,.88,.02),tileCap=far?null:new T.CylinderGeometry(1,1,1,8);
  const flatRoof=mat(0x7d7d7a,.92,.01);
  const newWall=mat(0xc3c0b3,.86,.02);
  const newTrim=mat(0xd4d1c6,.82,.02);
  const newRoof=mat(0x3b4045,.92,.02);
  const paving=mat(0x989ea2,.94,.01);
  const tarmac=mat(0x5a5a58,.95,.01);
  const lobbyFloor=mat(0xb2b6b9,.85,.02);
  const blueIron=mat(0x2b3354,.5,.12);       // indigo railings (08.jpg)
  const winGlass=far?glass("windows",0x0d1013,.15,16,3.2):mat(0x111214,.3,.05);
  const doorGlass=glass("doors",0x223340,.54,5,2.5);
  const innerDark=mat(0x161d24,.94,.02);
  const warmGlow=mat(0xf2d9a8,.45,0,{emissive:0xeec078,emissiveIntensity:.58});
  const acBox=mat(0xd1d5d8,.68,.08);

  hk.masonry(paving,.9,.45,1);
  hk.masonry(flatRoof,1.6,1.6,1);

  // Heights solved from three photographs together (48.jpg, 01.jpg, 51.jpg) on the plan of the government aerial
  // photo: 29 points of the corner fall within 3-11 px. Floors: string course 4.15, cornice 7.92, eaves 11.55.
  const Y={
    dado:1.50, pierDado:0.80, gfTop:4.15, f1Top:7.92, f2Top:11.55,
    parapet:12.35, pavTop:13.85, ridge:14.25,
    arcClear:3.70, arcD:3.50, pierD:0.74
  };

  // Outer faces of the arcades from the aerial photo. OpenStreetMap's outline stops at the wall behind them, 2.3-3.4 m further in.
  const E_S=[-35.60,-0.20],E_NE=[-14.04,41.33]; // Canton Road
  const N_NE=[2.26,43.00],N_NW=[24.70,15.80];   // Public Square Street
  const eWing=edge(E_S,E_NE);                   // +t points ESE onto Canton Rd
  const nWing=edge(N_NE,N_NW);                  // +t points NNW onto Public Sq St

  const eDepth=15.60,nDepth=15.30;
  const eBackA=eWing.pt(-eWing.w/2,0,-eDepth),eBackB=eWing.pt(eWing.w/2,0,-eDepth);
  const nBackA=nWing.pt(-nWing.w/2,0,-nDepth),nBackB=nWing.pt(nWing.w/2,0,-nDepth);
  const eBack=edge([eBackB[0],eBackB[2]],[eBackA[0],eBackA[2]]);
  const nBack=edge([nBackB[0],nBackB[2]],[nBackA[0],nBackA[2]]);
  const L_IN=eWing.pt(eWing.w/2,0,-Y.arcD);     // [-7.77, 39.31] Canton arcade NE inner corner
  const R_IN=nWing.pt(-nWing.w/2,0,-Y.arcD);    // [-2.20, 39.72] Public Sq arcade NE inner corner
  const CX=-5.545,CZ=39.01;                      // middle of the recessed entrance wall
  const P_L=[-8.21,CZ],P_R=[-2.88,CZ];          // its two ends
  // Portico: an arc of 4.7 m radius struck from a point just inside the entrance wall.
  const porticoArc=(q,n)=>Array.from({length:n+1},(_,i)=>{const a=1.25*(2*i/n-1);return [CX+q*Math.sin(a),CZ-0.91+q*Math.cos(a)];});

  // Four arcade portal edges (outward +t faces out of each arcade end)
  const eArcNE=edge(E_NE,[L_IN[0],L_IN[2]]);
  const eArcSE=edge([eWing.pt(-eWing.w/2,0,-Y.arcD)[0],eWing.pt(-eWing.w/2,0,-Y.arcD)[2]],E_S);
  const nArcNE=edge([R_IN[0],R_IN[2]],N_NE);
  const nArcNW=edge(N_NW,[nWing.pt(nWing.w/2,0,-Y.arcD)[0],nWing.pt(nWing.w/2,0,-Y.arcD)[2]]);
  const southEnd=edge([eBackA[0],eBackA[2]],E_S);
  const westEnd=edge(N_NW,[nBackB[0],nBackB[2]]);
  const frontBay=edge(P_L,P_R);

  // Cornice: a projecting slab with a dark front edge and a flat, wall-coloured soffit (26.jpg, 51.jpg).
  function eave(e,u,y,t,l,d){
    e.panel(body,eavesDark,u,y,t,l,0.15,d);
    e.panel(body,far?trim:soffit,u,y-0.082,t-0.03,l-0.06,0.016,d-0.06);
  }
  // Wall built out round a row of windows, so that they sit back in it.
  function wallAround(e,a,b,y0,y1,yb,h,wins,t0,t1){
    const t=(t0+t1)/2,d=t1-t0;
    e.panel(body,stucco,(a+b)/2,(y0+yb)/2,t,b-a,yb-y0,d);
    e.panel(body,stucco,(a+b)/2,(yb+h+y1)/2,t,b-a,y1-yb-h,d);
    let from=a;
    for(const [u,w] of [...wins,[b,0]]){
      const to=u-w/2;if(to-from>0.01) e.panel(body,stucco,(from+to)/2,yb+h/2,t,to-from,h,d);
      from=u+w/2;
    }
  }

  // Close-detail helper (only loaded in mapExterior & viewer, never in distant "map")
  const fine=far?null:window.ymtPoliceDetails(kit,{
    stucco,stuccoShade,trim,dado,dadoLow,banded,eave,wallAround,acUnit:(...a)=>fine.acUnit(...a),darkMetal,eavesDark,winFrame,innerWall,innerDado,ceiling,porticoArc,tiles,tileRib,flatRoof,
    newWall,newTrim,newRoof,paving,tarmac,lobbyFloor,blueIron,winGlass,doorGlass,
    innerDark,warmGlow,acBox,Y,eWing,nWing,eArcNE,eArcSE,nArcNE,nArcNW,
    southEnd,westEnd,frontBay,E_S,E_NE,N_NE,N_NW,L_IN,R_IN,P_L,P_R,CX,CZ,eDepth,nDepth
  });

  // Framed dark steel Edwardian casement window sitting cleanly on outward face at wallT
  function edWin(e,u,yBot,w,h,wallT=0.0,mullions=2,transoms=3,vent=false){
    const rows=transoms+1;
    const yc=yBot+h/2;
    e.panel(body,innerDark,u,yc,wallT+0.025,w-0.06,h-0.06,0.04);
    e.panel(body,winGlass,u,yc,wallT+0.055,w-0.08,h-0.08,0.03);
    e.panel(body,trim,u,yBot-0.05,wallT+0.12,w+0.14,0.09,0.24);
    if(far){
      e.panel(body,winFrame,u,yc,wallT+0.078,w,0.07,0.04);
      e.panel(body,winFrame,u,yc,wallT+0.078,0.07,h,0.04);
      return;
    }
    for(const s of [-1,1]){
      e.panel(body,winFrame,u+s*(w/2-0.035),yc,wallT+0.078,0.07,h,0.06);
      e.panel(body,winFrame,u,yc+s*(h/2-0.035),wallT+0.078,w,0.07,0.06);
    }
    for(let i=1;i<mullions;i++)
      e.panel(body,winFrame,u-w/2+w*i/mullions,yc,wallT+0.080,0.045,h-0.08,0.045);
    for(let j=1;j<rows;j++)
      e.panel(body,winFrame,u,yBot+h*j/rows,wallT+0.080,w-0.08,0.04,0.045);
    fine.dress(e,u,yBot,w,h,wallT,vent?h/rows:0);
    // Fixed louvres in place of the top panes (02.jpg, 06.jpg).
    if(vent) for(let k=0;k<6;k++) e.panel(body,winFrame,u,yBot+h-0.07-k*h/rows/6,wallT+0.084,w-0.08,h/rows/9,0.05);
  }

  // Rusticated pier or pilaster; `foot` is the painted base, `cap` a moulded head in two steps (08.jpg).
  function rustPier(e,u,y0,y1,t,w,d,foot=0,cap=false,paint=dadoLow){
    if(foot) e.panel(body,paint,u,y0+foot/2,t,w+0.03,foot,d+0.03);
    e.panel(body,banded,u,(y0+foot+y1)/2,t,w,y1-y0-foot,d);
    if(cap&&!far) for(const [y,o,h] of [[0.05,0.15,0.09],[0.14,0.08,0.10],[0.33,0.05,0.045]]) e.panel(body,trim,u,y1-y,t,w+o,h,d+o);
  }

  // Corner parapet: one upright face with a low shoulder at each end, two thin mouldings and a coping (08.jpg, 51.jpg).
  function parapetBlock(e,u,w,d,k=1){
    const p=Y.pavTop,sh=p-0.48,less=1.30*k;
    e.panel(body,stucco,u,(Y.f2Top+sh)/2,-0.16,w,sh-Y.f2Top,d);
    e.panel(body,stucco,u,(sh+p)/2,-0.16,w-less,p-sh,d);
    e.panel(body,trim,u,p+0.03,-0.16,w-less+0.08,0.07,d+0.08);
    for(const s of [-1,1]) e.panel(body,trim,u+s*(w/2-less/4+0.02),sh+0.03,-0.16,less/2+0.04,0.07,d+0.08);
    if(!far) for(const y of [sh-0.10,sh-0.72]) e.panel(body,trim,u,y,-0.16,w+0.01,0.045,d+0.05);
  }

  // Build one long Edwardian street wing.
  // Inner core is trimmed back by neTrim at the NE V-junction so the concave entrance bay
  // (vPolyGF/vPolyUpper) is never intruded upon by the rectangular wing boxes!
  function buildWing(e,backE,depth,nBays,hasStartPav,hasEndPav,splitFlatWest){
    const L=e.w,pavW=7.10,pavBay=7.60,neTrim=6.2;
    const uStartPav=hasStartPav?-L/2+pavBay:-L/2+0.78;
    const uEndPav=hasEndPav?L/2-pavBay:L/2-0.78;
    const midSpan=uEndPav-uStartPav;
    const bayW=midSpan/nBays;

    // Trimmed inner core range (East Wing trims +u end near NE; North Wing trims -u end near NE)
    const coreA=splitFlatWest?-L/2+neTrim:-L/2+0.02;
    const coreB=splitFlatWest?L/2-0.02:L/2-neTrim;
    const coreLen=coreB-coreA,coreU=(coreA+coreB)/2;
    const coreD=depth-Y.arcD;
    const coreT=-Y.arcD-coreD/2;

    // 1. Inner G/F building solid core (trimmed clear of NE corner recess!)
    e.panel(body,stucco,coreU,Y.gfTop/2,coreT-0.05,coreLen,Y.gfTop,coreD-0.10);
    // Arcade inner wall continues right up to the NE corner recess edge (L_IN / R_IN)
    const wallLen=L-0.08;
    e.panel(body,innerWall,0,Y.gfTop/2,-Y.arcD-0.13,wallLen,Y.gfTop,0.32);
    if(far) e.panel(body,innerDado,0,Y.dado/2,-Y.arcD+0.03,wallLen,Y.dado,0.06);
    else fine.arcadeDado(e,-wallLen/2,wallLen/2,(splitFlatWest?[1,3]:[2,5]).map(i=>uStartPav+(i+0.5)*bayW));
    // Arcade walkable concrete floor & coffered ceiling slab
    e.panel(ground,paving,0,-0.06,-Y.arcD/2,L+0.2,0.12,Y.arcD+0.2);
    e.panel(body,trim,0,Y.arcClear+0.26,-Y.arcD/2-0.05,L-0.1,Y.gfTop-Y.arcClear,Y.arcD-0.1);
    if(!far) e.panel(body,ceiling,0,Y.arcClear+0.02,-(Y.arcD+Y.pierD)/2,L-1.6,0.05,Y.arcD-Y.pierD);

    // 2. Full 1/F & 2/F structural massing:
    //    (a) Outer verandah strip (t = -Y.arcD..-0.22) runs FULL length L to the NE corner pavilions
    //    (b) Inner core (t = -depth..-Y.arcD) runs trimmed length coreLen so NE concave corner stays clean!
    e.panel(body,stucco,0,(Y.gfTop+Y.f2Top)/2,-(Y.arcD+0.22)/2,L-0.04,Y.f2Top-Y.gfTop,Y.arcD-0.22);
    // Canton Road's south end: the last 3.9 m on the yard side stand back and stop lower (08.jpg).
    const cut=splitFlatWest?0:0.7,front=11.7-Y.arcD,rear=coreD-front;
    e.panel(body,stucco,coreU,(Y.gfTop+Y.f2Top)/2,-Y.arcD-front/2,coreLen,Y.f2Top-Y.gfTop,front);
    e.panel(body,stucco,coreU+cut/2,(Y.gfTop+Y.f2Top)/2,-Y.arcD-front-rear/2,coreLen-cut,Y.f2Top-Y.gfTop,rear);
    // Continuous 1/F floor belt & deep 1/F->2/F overhanging cornice ledge
    e.panel(body,trim,0,Y.gfTop-0.10,0.10,L+0.12,0.24,0.32);
    e.panel(body,trim,0,Y.f1Top-0.11,0.02,L+0.10,0.14,0.42);
    eave(e,0,Y.f1Top+0.05,0.38,L+0.30,0.86);
    // Continuous 2/F eaves cornice & wing roof parapet
    e.panel(body,trim,0,Y.f2Top-0.06,0.02,L+0.10,0.14,0.40);
    eave(e,0,Y.f2Top+0.10,0.32,L+0.26,0.74);
    e.panel(body,stucco,0,(Y.f2Top+Y.parapet)/2,-0.16,L,Y.parapet-Y.f2Top,0.34);
    e.panel(body,trim,0,Y.parapet+0.05,-0.14,L+0.08,0.10,0.42);
    // Rear courtyard parapet & string courses (trimmed length)
    // Only as far as the block that closes the V.
    const backA=splitFlatWest?-L/2+16.4:-L/2+0.02,backB=splitFlatWest?L/2-0.02:L/2-15.5,backLen=backB-backA-cut,backU=-(backA+backB+cut)/2;
    backE.panel(body,stucco,backU,(Y.f2Top+Y.parapet-0.08)/2,-0.16,backLen,Y.parapet-Y.f2Top-0.08,0.32);
    backE.panel(body,dadoLow,backU,Y.dado/2,0.02,backLen,Y.dado,0.06);
    backE.panel(body,trim,backU,Y.f1Top-0.08,0.08,backLen,0.18,0.22);

    // 3. Middle colonnade bays (OPEN G/F arcade bays + paired 1/F & 2/F windows)
    for(let i=0;i<=nBays;i++){
      const u=uStartPav+i*bayW;
      const isEdge=(i===0&&hasStartPav)||(i===nBays&&hasEndPav);
      const pw=isEdge?1.80:0.78,side=i===0?-1:1,uu=isEdge?u+side*0.50:u;
      rustPier(e,uu,0,Y.arcClear,-Y.pierD/2,pw,Y.pierD,Y.pierDado);
      if(isEdge){
        // The pavilion's own pilaster, with a plain strip between it and the first window.
        for(const [a,b] of [[Y.gfTop,Y.f1Top-0.15],[Y.f1Top+0.08,Y.f2Top-0.14]]){
          rustPier(e,u+side*0.95,a,b,0.0,0.95,0.48,0,true);
          e.panel(body,stucco,u,(a+b)/2,-0.12,1.10,b-a,0.24);
        }
      }else{
        rustPier(e,u,Y.gfTop,Y.f1Top-0.15,-0.06,pw+0.04,0.36,0,true);
        rustPier(e,u,Y.f1Top+0.08,Y.f2Top-0.14,-0.06,pw+0.04,0.36,0,true);
      }
      e.panel(body,trim,uu,Y.arcClear-0.09,-Y.pierD/2,pw+0.12,0.15,Y.pierD+0.12);
    }
    for(let i=0;i<nBays;i++){
      const uc=uStartPav+(i+0.5)*bayW;
      e.panel(body,stucco,uc,(Y.arcClear+Y.gfTop)/2,-Y.pierD/2,bayW,Y.gfTop-Y.arcClear,Y.pierD);
      const pair=[-1,1].map(s=>[uc+s*bayW*0.231,1.02]);
      if(far) for(const [a,b] of [[Y.gfTop,Y.f1Top],[Y.f1Top,Y.f2Top]]) e.panel(body,stucco,uc,(a+b)/2,-0.16,0.34,b-a-0.2,0.24);
      else for(const [y0,y1,yb] of [[Y.gfTop,Y.f1Top-0.15,Y.gfTop+0.88],[Y.f1Top+0.08,Y.f2Top-0.14,Y.f1Top+1.17]])
        wallAround(e,uc-bayW/2,uc+bayW/2,y0,y1,yb,1.86,pair,-0.24,-0.06);
      for(const s of [-1,1]){
        const wu=uc+s*(bayW*0.231);
        edWin(e,wu,Y.gfTop+0.88,1.02,1.86,-0.22,2,3);
        edWin(e,wu,Y.f1Top+1.17,1.02,1.86,-0.22,2,3);
        if(!far&&(i*2+(s+1)/2)%5<3&&i+s>-1){
          fine.acUnit(e,wu,Y.gfTop+2.52,0.02);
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
      const nearCorner=splitFlatWest?(bu>L/2-17.6):(bu<-L/2+17);
      if(!nearCorner){
        for(const s of [-1,1]){
          const wu=bu+s*(bayW*0.22);
          edWin(backE,wu,1.58,1.10,1.80,0.0,2,3);
          edWin(backE,wu,Y.gfTop+0.88,1.10,1.86,0.0,2,3);
          edWin(backE,wu,Y.f1Top+1.10,1.10,1.86,0.0,2,3);
        }
      }
    }

    // 4. Corner Pavilions (Triple narrow arches on G/F + 3 windows with 2 classical Blender columns + stepped parapet)
    const pavSpecs=[];
    if(hasStartPav) pavSpecs.push({pu:-L/2+pavW/2,archU:-L/2+3.65,outerU:-L/2+0.52});
    if(hasEndPav) pavSpecs.push({pu:L/2-pavW/2,archU:L/2-3.65,outerU:L/2-0.52});
    for(const {pu,archU,outerU} of pavSpecs){
      rustPier(e,outerU+(far?0:outerU>0?-0.05:0.05),0,Y.gfTop,-Y.pierD/2,far?1.04:0.98,Y.pierD,Y.pierDado);
      rustPier(e,outerU,Y.gfTop,Y.f1Top-0.15,0.0,1.00,0.48,0,true);
      rustPier(e,outerU,Y.f1Top+0.08,Y.f2Top-0.14,0.0,1.00,0.48,0,true);
      if(fine){
        fine.pavilionTripleArch(e,archU);
        fine.arcadeScreen(e,archU-1.3);fine.arcadeScreen(e,archU+1.3);
        if(!splitFlatWest) fine.posterCase(e,archU,archU>0?1:3);
      }else{
        for(const px of [-0.81,0.81]) rustPier(e,archU+px,0,2.56,-Y.pierD/2,0.56,Y.pierD,Y.pierDado);
        e.panel(body,stucco,archU,3.35,-Y.pierD/2,5.24,1.60,Y.pierD);
      }
      for(const wx of [-1.62,0,1.62]){
        edWin(e,archU+wx,Y.gfTop+0.88,1.06,1.86,-0.22,2,3);
        edWin(e,archU+wx,Y.f1Top+1.17,1.06,1.86,-0.22,2,3,splitFlatWest||wx===0);
      }
      // One sill runs under all three windows (36.jpg).
      if(!far) for(const y of [Y.gfTop+0.88,Y.f1Top+1.17]) e.panel(body,trim,archU,y-0.05,-0.10,4.44,0.094,0.25);
      if(!far) for(const [y0,y1,yb] of [[Y.gfTop,Y.f1Top-0.15,Y.gfTop+0.88],[Y.f1Top+0.08,Y.f2Top-0.14,Y.f1Top+1.17]])
        wallAround(e,archU-2.7,archU+2.7,y0,y1,yb,1.86,[-1.62,0,1.62].map(k=>[archU+k,1.06]),-0.24,-0.10);
      if(fine){
        fine.pavilionColumns(e,archU);
      }else{
        for(const cx of [-0.81,0.81]){
          tube(body,trim,...e.pt(archU+cx,Y.gfTop+1.95,-0.02),0.17,2.50,0.14,8);
          tube(body,trim,...e.pt(archU+cx,Y.f1Top+1.90,-0.02),0.16,2.50,0.13,8);
        }
      }
      // Deeper corner pavilion cornice overhang & iconic two-tier stepped Edwardian parapet
      e.panel(body,trim,pu,Y.f1Top-0.10,0.10,pavW+0.16,0.15,0.50);
      eave(e,pu,Y.f1Top+0.06,0.50,pavW+0.42,1.08);
      e.panel(body,trim,pu,Y.f2Top-0.05,0.10,pavW+0.16,0.15,0.50);
      eave(e,pu,Y.f2Top+0.12,0.42,pavW+0.36,0.92);
      parapetBlock(e,pu,pavW+0.04,0.42);
    }

    // 5. Roof assembly: flat verandah decks + pitched Chinese-tiled roof (+ flat 1950s west half on North Wing)
    e.panel(roof,flatRoof,0,Y.f2Top+0.10,-1.55,L-0.3,0.18,2.90);
    e.panel(roof,flatRoof,coreU+cut/2,Y.f2Top+0.10,-depth/2,coreLen-0.2-cut,0.18,depth-0.4);
    if(splitFlatWest){
      const uSplit=-L/2+15.5;
      e.panel(roof,flatRoof,(uSplit+L/2)/2,Y.f2Top+0.16,-depth/2,L/2-uSplit,0.22,depth-0.4);
      e.panel(body,stucco,L/2-0.55,Y.parapet+0.40,-0.16,1.10,0.82,0.38);
      e.panel(body,trim,L/2-0.55,Y.parapet+0.84,-0.14,1.22,0.10,0.46);
    }else{
      // South end multi-flue Edwardian chimney stack (31_prosperous_2010.jpg)
      const chU=-L/2+8.5,chT=-depth+3.1;
      e.panel(roof,stucco,chU,13.50,chT,1.95,3.3,0.85);
      e.panel(roof,trim,chU,15.17,chT,2.15,0.18,1.02);
      e.panel(roof,innerDark,chU,14.83,chT,1.60,0.32,0.88);
      for(let k=-1;k<=1;k++) e.panel(roof,stucco,chU+k*0.42,14.83,chT,0.14,0.36,0.92);
    }
  }

  buildWing(eWing,eBack,eDepth,7,true,true,false);
  buildWing(nWing,nBack,nDepth,6,true,false,true);

  // Build the 4 arcade end-arch faces (100% OPEN portals into both ground-floor pedestrian arcades!)
  function buildArcadePortalFace(arcEdge,endEdge,hasPavilion){
    const w=arcEdge.w;
    for(const s of [-1,1]){
      const pw=(w-2.16)/2;
      if(far) rustPier(arcEdge,s*(1.08+pw/2),0,Y.gfTop,-Y.pierD/2,pw,Y.pierD,Y.pierDado);
      rustPier(arcEdge,s*(1.08+pw/2),Y.gfTop,Y.f1Top-0.15,0.02,pw+0.04,0.32,0,true);
      rustPier(arcEdge,s*(1.08+pw/2),Y.f1Top+0.08,Y.f2Top-0.14,0.02,pw+0.04,0.32,0,true);
    }
    if(far) arcEdge.panel(body,stucco,0,(3.10+Y.gfTop)/2,-Y.pierD/2,2.20,Y.gfTop-3.10,Y.pierD);
    else for(const [y0,y1,yb] of [[Y.gfTop,Y.f1Top-0.15,Y.gfTop+0.92],[Y.f1Top+0.08,Y.f2Top-0.14,Y.f1Top+1.20]])
      wallAround(arcEdge,-1.1,1.1,y0,y1,yb,1.80,[[0,1.18]],-0.02,0.12);
    if(fine){
      fine.arcadeEndArch(arcEdge);
    }else{
      arcEdge.panel(body,trim,0,3.70,0.06,w+0.08,0.16,0.16);
    }
    edWin(arcEdge,0,Y.gfTop+0.92,1.18,1.80,0.0,2,3);
    edWin(arcEdge,0,Y.f1Top+1.20,1.18,1.80,0.0,2,3,true);
    arcEdge.panel(body,trim,0,Y.f1Top-0.10,0.08,w+0.12,0.15,0.46);
    eave(arcEdge,0,Y.f1Top+0.06,0.48,w+0.52,1.04);
    arcEdge.panel(body,trim,0,Y.f2Top-0.05,0.08,w+0.12,0.15,0.46);
    eave(arcEdge,0,Y.f2Top+0.12,0.40,w+0.44,0.88);
    if(hasPavilion){
      parapetBlock(arcEdge,0,w+0.12,0.40,0.5);
    }else{
      arcEdge.panel(body,stucco,0,(Y.f2Top+Y.parapet)/2,-0.16,w+0.10,Y.parapet-Y.f2Top,0.36);
    }
    if(endEdge){
      const sign=endEdge===southEnd?-1:1,at=t=>-sign*(endEdge.w/2-t);          // t: metres in from the street front
      // Windows at 4.95 and 9.3 m with a sunk panel between them (08.jpg); the yard strip has small ones and stands back.
      const south=endEdge===southEnd,stop=south?11.7:endEdge.w,mid=at((Y.arcD+stop)/2),run=stop-Y.arcD;
      const spots=south?[4.95,9.3]:[Y.arcD+3.1,Y.arcD+8.4];
      for(const [y0,y1,yb] of [[0,Y.gfTop-0.1,1.58],[Y.gfTop,Y.f1Top-0.15,Y.gfTop+0.88],[Y.f1Top+0.08,Y.f2Top-0.14,Y.f1Top+1.17]]){
        for(const t of spots) edWin(endEdge,at(t),yb,1.10,1.86,0.0,2,3);
        if(!far) wallAround(endEdge,mid-run/2,mid+run/2,y0,y1,yb,1.86,spots.map(at).sort((a,b)=>a-b).map(u=>[u,1.10]),-0.02,0.10);
        if(!south) continue;
        const o=y0?0:0.70;
        endEdge.panel(body,winGlass,at(13.1),yb+1.15,-0.66+o,0.62,1.15,0.05);
        if(far) continue;
        for(const k of [-1,1]){
          endEdge.panel(body,winFrame,at(13.1)+k*0.29,yb+1.15,-0.63+o,0.05,1.15,0.05);endEdge.panel(body,winFrame,at(13.1),yb+1.15+k*0.55,-0.63+o,0.62,0.05,0.05);
          endEdge.panel(body,trim,at(7.12)+k*1.40,yb+0.93,0.10,0.05,2.30,0.04);endEdge.panel(body,trim,at(7.12),yb+0.93+k*1.13,0.10,2.80,0.05,0.04);
        }
        endEdge.panel(body,winFrame,at(13.1),yb+1.15,-0.63+o,0.04,1.1,0.04);
      }
      if(south) endEdge.panel(body,trim,at(13.65),Y.f2Top-0.02,-0.60,3.9,0.14,0.34);
      if(south&&!far){
        for(const [a,b] of [[Y.gfTop,Y.f1Top-0.15],[Y.f1Top+0.08,Y.f2Top-0.14]]) rustPier(endEdge,at(3.92),a,b,0.08,0.80,0.28,0,true);
        for(const t of [1.75,4.95,9.3]) fine.acUnit(endEdge,at(t),Y.gfTop+2.52,0.12);
      }
      endEdge.panel(body,dadoLow,mid,Y.dado/2,0.08,run,Y.dado,0.06);
      if(south) endEdge.panel(body,dadoLow,at(13.65),Y.dado/2,0.0,3.9,Y.dado,0.06);
      endEdge.panel(body,trim,mid,Y.f1Top-0.10,0.06,run+0.06,0.15,0.28);
      eave(endEdge,mid,Y.f1Top+0.05,0.30,run+0.16,0.68);
      endEdge.panel(body,trim,mid,Y.f2Top-0.06,0.06,run+0.06,0.15,0.28);
      if(south) eave(endEdge,mid,Y.f2Top+0.10,0.30,run+0.16,0.68);
      else endEdge.panel(body,stucco,mid,(Y.f2Top+Y.parapet)/2,-0.16,run,Y.parapet-Y.f2Top,0.34);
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
  const nJoinOut=nWing.pt(-nWing.w/2+6.2,0,-Y.arcD);
  const vBack=[-4.55,29.41];                    // where the two trimmed wings meet
  const vPolyUpper=[
    [L_IN[0],L_IN[2]],P_L,P_R,[R_IN[0],R_IN[2]],
    [nJoinOut[0],nJoinOut[2]],vBack,[eJoinOut[0],eJoinOut[2]]
  ];
  slab(body,stucco,vPolyUpper,Y.gfTop,Y.f2Top-Y.gfTop);
  slab(roof,flatRoof,vPolyUpper,Y.f2Top,0.18);
  // Ground floor behind the 3.4 m deep lit lobby (cavity 2.72 m wide, 3.6 m deep)
  const vPolyGF=[
    [L_IN[0],L_IN[2]],P_L,[CX-1.36,CZ],[CX-1.36,CZ-3.60],
    [CX+1.36,CZ-3.60],[CX+1.36,CZ],P_R,[R_IN[0],R_IN[2]],
    [nJoinOut[0],nJoinOut[2]],vBack,[eJoinOut[0],eJoinOut[2]]
  ];
  slab(body,stucco,vPolyGF,0,Y.gfTop);

  // Tiled range: eaves 3.7 m in from the street fronts, ridge at 7.2 m, foot of the yard slope at 10.7 m; it turns the
  // corner behind the pediment and runs out over the south cornice (aerial photo; 08.jpg gives 3.9 and 10.8 m).
  {
    const yE=Y.f2Top+0.36,yR=Y.ridge,n=nWing.w,m=eWing.w,rows=[[-3.7,37.4,yE],[-7.2,34.0,yR],[-10.7,30.6,yE]];
    const onE=(s,t,y)=>eWing.pt(s-m/2,y,t),onN=(s,t,y)=>nWing.pt(s-n/2,y,t);
    const till=(on,z,t)=>{const a=on(0,t,0)[2],b=on(1,t,0)[2];return (z-a)/(b-a);};
    const E=rows.map(([t,z,y],i)=>[onE(i===1?3.6:-0.62,t,y),onE(till(onE,z,t),t,y)]);
    const N=rows.map(([t,z,y])=>[onN(till(onN,z,t),t,y),onN(15.4,t,y)]);
    const slopes=[[E[0],E[1]],[E[2],E[1]],[N[0],N[1]],[N[2],N[1]],[[E[0][1],N[0][0]],[E[1][1],N[1][0]]],[[E[2][1],N[2][0]],[E[1][1],N[1][0]]]];
    for(const [low,high] of slopes) face(roof,tiles,low[0],low[1],high[1],high[0]);
    face(roof,tiles,E[0][0],E[2][0],E[1][0]);face(roof,stucco,N[0][1],N[2][1],N[1][1]);
    // Closed underneath, so that no light shows between the eaves and the flat roof.
    eWing.panel(roof,stucco,-m/2+20.6,(Y.f2Top+yE)/2-0.02,-7.2,41.0,yE-Y.f2Top,6.8);
    nWing.panel(roof,stucco,-n/2+10.0,(Y.f2Top+yE)/2-0.02,-7.2,10.8,yE-Y.f2Top,6.8);
    slab(roof,stucco,[E[0][1],N[0][0],N[2][0],E[2][1]].map(q=>[q[0],q[2]]),Y.f2Top,yE-Y.f2Top-0.04);
    beam(roof,tileRib,E[1][0],E[1][1],0.24,0.20);beam(roof,tileRib,N[1][0],N[1][1],0.24,0.20);beam(roof,tileRib,E[1][1],N[1][0],0.24,0.20);
    for(const [a,b] of [[E[0][0],E[1][0]],[E[2][0],E[1][0]],[E[0][1],E[1][1]],[N[0][0],N[1][0]]]) beam(roof,tileRib,a,b,0.18,0.18);
    if(!far){
      const mix=(a,b,k)=>a.map((q,i)=>q+(b[i]-q)*k),len=(a,b)=>Math.hypot(...a.map((q,i)=>q-b[i]));
      for(const [low,high] of slopes){
        const c=Math.round(len(low[0],low[1])/0.42);
        for(let i=1;i<c;i++) beam(roof,tileRib,mix(low[0],low[1],i/c),mix(high[0],high[1],i/c),0.07,0.05);
      }
      // The row of tile ends along that eave shows above the cornice from the street.
      const n=32,ends=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(eWing.pt(1,0,0)[0]-eWing.pt(0,0,0)[0],0.25,eWing.pt(1,0,0)[2]-eWing.pt(0,0,0)[2]).normalize());
      for(let i=0;i<=n;i++){const q=mix(E[0][0],E[2][0],i/n);emit(roof,tileEnd,tileCap,q[0],q[1]+0.02,q[2],0.085,0.34,0.085,ends);}
      eWing.panel(roof,tileEnd,-m/2-0.50,yE-0.05,-7.2,0.22,0.07,7.0);
      for(let i=1;i<16;i++){const k=i/16,a=mix(E[0][0],E[2][0],k);beam(roof,tileRib,a,k<.5?mix(E[0][0],E[1][0],k*2):mix(E[1][0],E[2][0],k*2-1),0.07,0.05);}
    }
  }

  // Central recessed pedimented bay (5.33 m wide)
  for(const s of [-1,1]){
    rustPier(frontBay,s*2.12,Y.gfTop,Y.f2Top-0.10,0.08,0.92,0.34,0,true);
    frontBay.panel(body,trim,s*2.12,Y.f2Top-0.10,0.14,1.10,0.18,0.42);
  }
  // 1/F wide horizontal 4-part window & 2/F wide tall 4-part window with projecting dark hood (35_jan2026_46.jpg)
  edWin(frontBay,0,5.52,2.70,1.40,0.02,4,2,true);
  edWin(frontBay,0,8.25,2.70,2.20,0.02,4,3);
  if(!far) frontBay.panel(body,trim,0,7.58,0.15,2.84,0.70,0.05);
  frontBay.panel(body,eavesDark,0,10.66,0.44,3.36,0.12,0.92);
  frontBay.panel(body,trim,0,10.57,0.40,3.28,0.08,0.84);

  // Projecting Triangular Edwardian Pediment crowning the central corner bay (apex 13.2 m)
  const pedY=Y.f2Top+0.08,pedApex=13.05,pedW=2.62;
  face(body,stucco,frontBay.pt(-pedW,pedY,0.16),frontBay.pt(pedW,pedY,0.16),frontBay.pt(0,pedApex-0.16,0.16));
  face(body,stucco,frontBay.pt(-pedW,pedY,-0.36),frontBay.pt(pedW,pedY,-0.36),frontBay.pt(0,pedApex-0.16,-0.36));
  for(const s of [-1,1]){
    beam(body,trim,frontBay.pt(s*(pedW+0.16),pedY-0.04,0.24),frontBay.pt(0,pedApex,0.24),0.22,0.42);
    beam(body,eavesDark,frontBay.pt(s*(pedW+0.20),pedY+0.10,0.28),frontBay.pt(0,pedApex+0.14,0.28),0.14,0.50);
    face(roof,tiles,frontBay.pt(s*pedW,pedY+0.08,0.16),frontBay.pt(0,pedApex+0.08,0.16),frontBay.pt(0,pedApex-0.04,-4.4),frontBay.pt(s*pedW,pedY+0.08,-4.0));
  }
  frontBay.panel(body,trim,0,pedY-0.08,0.20,pedW*2+0.20,0.18,0.34);

  // Flanking narrow angled return bays (left: 1 narrow window/floor; right: 2 narrow 2/F windows & 1 1/F window — NOW 100% VISIBLE!)
  const leftStrip=edge([L_IN[0],L_IN[2]],P_L);
  const rightStrip=edge(P_R,[R_IN[0],R_IN[2]]);
  if(!far){
    wallAround(frontBay,-1.70,1.70,Y.gfTop,7.1,5.52,1.40,[[0,2.70]],0,0.14);
    wallAround(frontBay,-1.70,1.70,7.1,Y.f2Top-0.10,8.25,2.20,[[0,2.70]],0,0.14);
    const lw=leftStrip.w/2,rw=rightStrip.w/2;
    wallAround(leftStrip,-lw,lw,Y.gfTop,8.2,5.22,1.82,[[0.27,0.68]],0,0.10);wallAround(leftStrip,-lw,lw,8.2,Y.f2Top,8.95,1.82,[[0.27,0.68]],0,0.10);
    wallAround(rightStrip,-rw,rw,Y.gfTop,8.2,5.24,1.88,[[-0.30,0.60]],0,0.10);wallAround(rightStrip,-rw,rw,8.2,Y.f2Top,9.08,1.84,[[-0.76,0.60],[0.20,0.60]],0,0.10);
  }
  edWin(leftStrip,0.27,5.22,0.68,1.82,0.02,1,3);
  edWin(leftStrip,0.27,8.95,0.68,1.82,0.02,1,3,true);
  edWin(rightStrip,-0.30,5.24,0.60,1.88,0.02,1,3);
  edWin(rightStrip,-0.76,9.08,0.60,1.84,0.02,1,3,true);
  edWin(rightStrip,0.20,9.08,0.60,1.84,0.02,1,3,true);
  for(const [st,s] of [[leftStrip,-1],[rightStrip,1]]){
    // The pavilion pilaster laps round on to the recess; the eaves run on to the pediment.
    for(const [a,b] of [[Y.gfTop,Y.f1Top-0.15],[Y.f1Top+0.08,Y.f2Top-0.14]]) rustPier(st,s*(st.w/2-0.12),a,b,0.04,0.36,0.32,0,true);
    st.panel(body,dado,0,Y.dado/2,0.02,st.w,Y.dado,0.06);
    st.panel(body,trim,0,Y.f2Top-0.05,0.06,st.w,0.15,0.34);
    eave(st,0,Y.f2Top+0.12,0.30,st.w+0.10,0.72);
    st.panel(body,stucco,0,(Y.f2Top+Y.parapet)/2,-0.15,st.w+0.14,Y.parapet-Y.f2Top,0.32);
    st.panel(body,trim,0,Y.parapet+0.04,-0.14,st.w+0.18,0.10,0.38);
  }

  // Chimneys, placed by crossing the lines of sight of 48.jpg and 01.jpg.
  box(roof,stucco,-2.95,13.90,35.70,1.00,4.50,1.00);
  box(roof,trim,-2.95,16.14,35.70,1.16,0.18,1.16);
  box(roof,trim,-2.95,15.70,35.70,1.10,0.12,1.10);
  box(roof,stucco,-11.10,12.95,35.00,1.50,2.60,0.82);
  box(roof,trim,-11.10,14.28,35.00,1.64,0.14,0.94);

  // Two square banded piers carry the portico.
  for(const s of [-1,1]){
    rustPier(frontBay,s*1.58,0,3.36,3.18,0.62,0.62,Y.pierDado,true,dado);
    // Two more on the wall carry its ends, and a pilaster stands on each side of the doors (28.jpg, 33.jpg, 49.jpg).
    rustPier(s<0?leftStrip:rightStrip,s<0?-0.45:0.30,0,3.36,0.18,0.48,0.36,Y.dado,true,dado);
    rustPier(frontBay,s*2.12,0,3.42,0.09,0.66,0.22,Y.dado,true,dado);
    frontBay.panel(base,dado,s*2.01,Y.dado/2,0.02,1.30,Y.dado,0.06);
    frontBay.panel(base,stucco,s*1.32,Y.gfTop/2,-0.10,0.14,Y.gfTop,0.20);
  }
  frontBay.panel(base,stucco,0,(2.94+Y.gfTop)/2,-0.10,2.72,Y.gfTop-2.94,0.20);
  if(fine){
    fine.porticoAssembly();
  }else{
    slab(base,trim,[...porticoArc(4.76,12),P_R,P_L],3.32,0.70);
    slab(base,eavesDark,[...porticoArc(5.0,12),P_R,P_L],4.02,0.15);
    slab(base,trim,[...porticoArc(4.74,12),P_R,P_L],4.17,0.53);
    frontBay.panel(base,doorGlass,0,1.14,0.02,2.20,2.28,0.08);
    frontBay.panel(base,darkMetal,0,2.60,0.04,2.24,0.62,0.10);
  }
  // Recessed interior lobby behind transparent glass double doors 
  box(base,lobbyFloor,CX,0.04,CZ-1.8,2.72,0.08,3.60);
  box(base,stucco,CX,2.00,CZ-3.52,2.72,4.00,0.16);
  box(base,dado,CX,0.65,CZ-3.44,2.68,1.30,0.06);
  if(!far){
    box(base,warmGlow,CX,3.60,CZ-1.6,1.80,0.08,0.45);
  }

  // -------------------------------------------------------------------------
  // INNER COURTYARD DIAGONAL REAR ANNEX (OSM way/160323973 p02..p07)
  // -------------------------------------------------------------------------
  // The block closes the back of the V at full height (parapet across it in the aerial photo). The building
  // in the yard behind it casts no shadow there and is drawn as a single storey; its height is an estimate.
  const backPoly=[[-7.40,20.25],[0.75,20.70],[-0.50,29.00],[-4.55,30.00],[-8.00,28.00]];
  slab(body,stucco,backPoly,0,Y.f2Top);
  slab(roof,flatRoof,backPoly,Y.f2Top,0.19);
  const aBack=edge([0.75,20.70],[-7.40,20.25]);
  aBack.panel(body,stucco,0,(Y.f2Top+Y.parapet)/2,-0.14,aBack.w,Y.parapet-Y.f2Top,0.28);
  aBack.panel(body,trim,0,Y.parapet+0.04,-0.12,aBack.w+0.08,0.10,0.34);
  for(const u of [-aBack.w*0.28,0,aBack.w*0.28]){
    edWin(aBack,u,Y.gfTop+0.88,1.05,1.86,0.0,2,3);
    edWin(aBack,u,Y.f1Top+1.10,1.05,1.86,0.0,2,3);
  }
  const annexPoly=[[0.75,20.70],[1.57,11.96],[-6.69,11.24],[-7.17,16.93],[-4.96,17.19],[-5.43,20.40]];
  slab(body,stucco,annexPoly,0,3.60);
  slab(roof,flatRoof,annexPoly,3.60,0.12);
  for(let i=0;i<4;i++){
    const ae=edge(annexPoly[i],annexPoly[i+1]);
    ae.panel(body,trim,0,3.72,-0.12,ae.w+0.06,0.34,0.24);
    if(i>1) continue;
    ae.panel(body,dadoLow,0,Y.dado/2,0.02,ae.w,Y.dado,0.06);
    for(const u of [-ae.w*0.28,ae.w*0.28]) edWin(ae,u,1.62,1.05,1.40,0.0,2,2);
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
  nwWest.panel(body,dadoLow,0,0.62,0.02,nwWest.w,1.24,0.06);
  for(const fy of [4.05,7.95,11.82]) nwWest.panel(body,newTrim,0,fy,0.22,nwWest.w+0.12,0.16,0.46);
  for(let b=0;b<10;b++){
    const u=-nwWest.w/2+2.4+b*(nwWest.w-4.8)/9;
    for(const fy of [1.45,4.85,8.65]) edWin(nwWest,u,fy,2.10,1.62,0.0,3,2);
  }

  // New Wing Courtyard-facing East balconies
  const nwCourtA=edge([4.14,-20.84],[17.13,-10.13]);
  const nwCourtB=edge([25.59,-7.04],[18.93,0.73]);
  for(const ce of [nwCourtA,nwCourtB]){
    ce.panel(body,dadoLow,0,0.62,0.02,ce.w,1.24,0.06);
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
  const northGap=edge([22.40,13.90],[25.22,11.08]);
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
  // Up close the forecourt and the pavements in front of the arcades are close/street.js; the yard starts behind them.
  slab(ground,tarmac,far?sitePoly:[[-5,28],[-27.3,-3.4],[-32.4,-1.5],...sitePoly.slice(5),[18.3,9.8]],-0.22,0.22);
  const neApron=[
    [2.6,43.3],[-2.0,46.6],[-7.0,50.6],[-10.9,47.8],[-14.5,41.6],
    [-36.0,0.0],[-31.4,-2.6],[-12.0,39.0],[1.2,40.4]
  ];
  if(far) slab(ground,paving,neApron,-0.16,0.18);
  const courtPoly=[[-19.5,-7.5],[12.5,5.5],[17.8,-9.5],[3.5,-28.5],[-29.5,-16.0]];
  slab(ground,tarmac,courtPoly,-0.14,0.16);

  // Dark steel perimeter fence & south courtyard vehicle gate
  const fencePts=[[-32.29,-1.23],[-35.02,-6.17],[-36.17,-8.34],[-31.92,-17.27],[3.74,-38.23],[9.67,-33.76]];
  for(let i=0;i<fencePts.length-1;i++){
    const fe=edge(fencePts[i],fencePts[i+1]);
    if(!far&&i<2){fine.gate(fe,i);continue;}
    fe.panel(ground,stuccoShade,0,far?0.42:0.14,0,fe.w,far?0.84:0.28,0.28);
    if(far){
      fe.panel(ground,blueIron,0,1.75,0,fe.w,1.9,0.08);
    }else{
      fe.panel(ground,blueIron,0,2.78,0,fe.w,0.09,0.09);
      fe.panel(ground,blueIron,0,0.62,0,fe.w,0.68,0.05);
      const np=Math.max(3,Math.round(fe.w/0.19)),posts=Math.max(1,Math.round(fe.w/3));
      for(let j=0;j<=np;j++)
        fe.panel(ground,blueIron,-fe.w/2+fe.w*j/np,1.90,0,0.034,1.95,0.034);
      for(let j=0;j<=posts;j++)
        fe.panel(ground,blueIron,-fe.w/2+fe.w*j/posts,1.55,0,0.13,3.05,0.13);
    }
  }

  if(fine){fine.finishDetails();window.ymtPoliceStreet(kit,{E_S,E_NE,N_NE,N_NW,eWing,nWing,paving,CX,CZ});}

  // Camera presets matching registered views in landmark.json
  const eArcLook=eWing.pt(8.0,2.0,-1.90);
  const root=done({
    portico:{target:[CX,6.2,CZ+0.6],theta:0.06,phi:1.43,distance:29,fieldOfView:45,mobile:{distance:32,fieldOfView:48}},
    canton:{target:[-20.5,6.4,19.5],theta:-1.02,phi:1.38,distance:36,fieldOfView:46,mobile:{distance:44,fieldOfView:50}},
    publicsq:{target:[10.5,6.2,27.0],theta:0.86,phi:1.38,distance:36,fieldOfView:46,mobile:{distance:44,fieldOfView:50}},
    arcade:{target:[eArcLook[0],2.0,eArcLook[2]],theta:0.40,phi:1.55,distance:18.5,fieldOfView:52,mobile:{distance:20,fieldOfView:58}},
    south:{target:[-26.5,6.4,-3.5],theta:-2.42,phi:1.40,distance:28,fieldOfView:46,mobile:{distance:33,fieldOfView:50}},
    courtyard:{target:[2.0,4.6,2.0],theta:-2.75,phi:1.12,distance:46,fieldOfView:48,mobile:{distance:54,fieldOfView:52}},
    roofs:{target:[-3.0,10.5,10.0],theta:0.35,phi:0.55,span:56,frameWidth:84}
  });
  if(fine) fine.weather(root);
  return root;
};
