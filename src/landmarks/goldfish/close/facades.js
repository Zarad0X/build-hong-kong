// Close-tier Mong Kok upper-building facade generator for Goldfish Market (2025-08):
// 14-pane curved multi-mullion casement windows + 3/F-4/F dense curved iron security cages ('花籠')
// on 49 Bute St, stacked projecting balconies on 49 Bute St's north lightwell wing, gritty weathered
// non-mirror Ming Fat Mansion corner, Blender sculpted split ACs (gfAcUnit) & projecting iron cages
// with laundry (gfWindowCage), recessed rear-alley steel fire doors with frames & thresholds,
// and authentic HK concrete rooftops with water tanks, penthouses & aerials (ZERO protruding bushes!).
window.goldfishFacades=(kit,ctx,M)=>{
  const {T,hk,pi,emit,box,tube,body,roof}=kit;
  const {
    darkConcrete,darkSteel,galvSteel,shutterGrey,acWhite,
    cornerBalconies,facadeSpecs,roofSpecs,pipeSpecs,nightWindows
  }=ctx;
  const {
    brushedSteel,darkMetal,rustPipeMat,pvcPipeMat,cageSteelMat,cageRustMat,
    acDirtyMat,acFanMat,windowStyleMats,curvedWinMats,laundryMats,stainMat
  }=M;

  const cornerGeo=window.gfCornerBalcony(T);
  const acGeo=window.gfAcUnit(T);
  const cageGeo=window.gfWindowCage(T);

  // Helper: build a smooth quarter-cylinder UV-mapped curved window band (angle a0..a1)
  function addCurvedWindowBand(cx,cz,r,y0,y1,a0,a1,matWin){
    const segs=18;
    const pos=[],uv=[],idx=[];
    for(let i=0;i<=segs;i++){
      const f=i/segs,a=a0+(a1-a0)*f;
      const x=cx+r*Math.cos(a),z=cz+r*Math.sin(a);
      pos.push(x,y0,z, x,y1,z);
      uv.push(f,0, f,1);
    }
    for(let i=0;i<segs;i++){
      const b=i*2;
      // Outward normal facing away from (cx, cz): for increasing angle a from 0 -> pi/2 (+X -> +Z),
      // vector along +a is (-sin a, 0, cos a), up is (0, 1, 0), so cross(+up, +a) points OUTWARD (+cos a, 0, +sin a)!
      idx.push(b,b+1,b+3, b,b+3,b+2);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m=new T.Mesh(g,matWin);
    body.add(m);
    return m;
  }

  // Helper: dense 3D curved dark iron security window cage ('圓弧鐵窗花籠') wrapping 90° corner (09.jpg & 16.jpg!)
  function addCurvedIronCage(cx,cz,rCage,y0,y1,a0,a1,cMat){
    const nBars=16;
    // Vertical iron security rods tightly spaced around the entire 90° curved facade
    for(let i=0;i<=nBars;i++){
      const a=a0+(a1-a0)*(i/nBars);
      const px=cx+rCage*Math.cos(a),pz=cz+rCage*Math.sin(a);
      tube(body,cMat,px,(y0+y1)*0.5,pz,0.014,y1-y0,0.014,5);
    }
    // 4 curved horizontal iron tie-rails linking the vertical rods into a solid cage
    for(const yf of [0.06,0.34,0.68,0.96]){
      const yy=y0+(y1-y0)*yf;
      const hSegs=12;
      for(let i=0;i<hSegs;i++){
        const t0=a0+(a1-a0)*(i/hSegs),t1=a0+(a1-a0)*((i+1)/hSegs);
        const mx=cx+rCage*Math.cos((t0+t1)*0.5),mz=cz+rCage*Math.sin((t0+t1)*0.5);
        const chord=2*rCage*Math.sin((t1-t0)*0.5);
        const ry=-(t0+t1)*0.5;
        box(body,cMat,mx,yy,mz,0.024,0.024,chord+0.02,ry);
      }
    }
    // Side return brackets anchoring curved iron cage back into parapet piers
    for(const aEnd of [a0,a1]){
      for(const yf of [0.08,0.94]){
        const yy=y0+(y1-y0)*yf;
        const rx=cx+(rCage-0.16)*Math.cos(aEnd),rz=cz+(rCage-0.16)*Math.sin(aEnd);
        box(body,cMat,rx,yy,rz,0.34,0.028,0.028,-aEnd);
      }
    }
  }

  // 1. Curved Streamline Moderne corner balconies (49 Bute St × 4 + Ming Fat Mansion × 8 = 12 instances!)
  //    Now with 14-pane curved multi-mullion window bands AND dense 3D curved iron cages on 49 Bute St 3/F & 4/F!
  for(const b of cornerBalconies){
    const sx=b.sx||1,sy=b.sy||1,sz=b.sz||1;
    emit(body,b.mat,cornerGeo,b.cx,b.y,b.cz,sx,sy,sz,b.r);
    const a0=b.bldg==="w1"?0:pi/2;
    const a1=a0+pi/2;
    const fl=b.floor||2;
    const R=b.R||2.25;
    const yWin0=b.y+1.16*sy,yWin1=b.y+2.95*sy;

    // UV-mapped 14-16 pane curved casement window drum (low blue saturation, curtains, blinds & grilles!)
    const winIdx=b.bldg==="w1"?Math.min(3,Math.max(0,fl-2)):4;
    addCurvedWindowBand(b.cx,b.cz,R-0.12,yWin0,yWin1,a0,a1,curvedWinMats[winIdx]);

    // Iconic dense curved dark iron security cages on 49 Bute St 3/F & 4/F (verified 09.jpg & 16.jpg!)
    if(b.bldg==="w1"&&(fl===3||fl===4)){
      addCurvedIronCage(b.cx,b.cz,R+0.20,yWin0-0.02,yWin1-0.04,a0-0.02,a1+0.02,fl===3?cageRustMat:cageSteelMat);
    }
    // Weathered Ming Fat Mansion (e1) irregular curved iron cages on select floors (non-mirror gritty 1959 look!)
    if(b.bldg==="e1"&&(fl===3||fl===5||fl===7||fl===8)){
      addCurvedIronCage(b.cx,b.cz,R+0.18,yWin0,yWin1-0.06,a0+0.08,a1-0.08,fl%2===0?cageSteelMat:cageRustMat);
    }

    // Authentic corner window AC boxes tucked into curved bays (09.jpg & 16.jpg!)
    const acAngles=b.bldg==="w1"
      ?(fl===3?[0.12,0.82,1.38]:fl===4?[0.24,1.18]:[0.18,1.26])
      :(fl%2===0?[pi/2+0.22,pi-0.24]:[pi/2+0.72]);
    for(const a of acAngles){
      const ax=b.cx+(R+0.08)*Math.cos(a),az=b.cz+(R+0.08)*Math.sin(a);
      const ay=b.y+(fl%2===0?2.58:1.48)*sy;
      const ry=Math.atan2(Math.cos(a),Math.sin(a));
      box(body,fl%3===0?acDirtyMat:acWhite,ax,ay,az,0.50,0.34,0.36,ry);
      box(body,acFanMat,b.cx+(R+0.26)*Math.cos(a),ay,b.cz+(R+0.26)*Math.sin(a),0.36,0.24,0.03,ry);
    }
  }

  // Deterministic pseudo-random helper per bay
  const h01=(s)=>Math.abs(Math.sin(s*12.9898+78.233)*43758.5453)%1;

  // Helper: draped hanging laundry along a drying bar
  function addLaundry(e,uCenter,yBar,tBar,spanW,seed){
    const count=2+Math.floor(h01(seed*3.1)*3);
    for(let k=0;k<count;k++){
      const f=(k+0.5)/count-0.5;
      const lu=uCenter+f*spanW*0.78+(h01(seed+k*7)-0.5)*0.12;
      const gw=0.26+h01(seed+k*13)*0.22;
      const gh=0.42+h01(seed+k*17)*0.34;
      const gm=laundryMats[Math.floor(h01(seed+k*23)*laundryMats.length)];
      e.panel(body,gm,lu,yBar-gh*0.52,tBar+0.015,gw,gh,0.035);
      if(gh>0.55) e.panel(body,gm,lu,yBar-0.14,tBar+0.015,gw+0.12,0.16,0.04);
    }
  }

  // Helper: subtle dark tropical rain-drip stain plane mounted flush below an AC or window sill
  const stainPlane=new T.PlaneGeometry(1,1);
  function addDripStain(e,u,yTop,t,w,h){
    const m=new T.Mesh(stainPlane,stainMat);
    m.scale.set(w,h,1);
    m.position.set(...e.pt(u,yTop-h*0.5,t+0.016));
    m.rotation.y=e.r;
    body.add(m);
  }

  // 2. Populate every building's upper facade strips with DISTINCT Mong Kok architectural characters!
  for(const fs of facadeSpecs){
    const {e,u0,u1,yBot,yTop,wallMat,trimMat,bays,balcony,rear,style,floor,floors,seed,stairSlot,fins,eyebrows}=fs;
    const span=u1-u0;
    const nBays=bays||Math.max(1,Math.round(span/3.3));
    const bw=span/nBays;
    const h=yTop-yBot;

    if(!rear){
      if(style==="streamline"){
        // 49 Bute St continuous Streamline Moderne horizontal bands, crisp projecting drip ledge & deep shadow groove (proud of wall -> zero flicker!)
        e.panel(body,trimMat,(u0+u1)/2,yBot+0.09,0.29,span+0.08,0.16,0.52);
        e.panel(body,darkConcrete,(u0+u1)/2,yBot+0.23,0.10,span-0.04,0.06,0.12);
        e.panel(body,wallMat,(u0+u1)/2,yBot+0.68,0.17,span-0.02,0.82,0.28);
        e.panel(body,trimMat,(u0+u1)/2,yTop-0.08,0.33,span+0.10,0.14,0.58);
      }else if(style==="streamline_wing"){
        // 49 Bute St 4-storey projecting north cantilevered balcony wing (09.jpg & 16.jpg — bold stepped pink trays, zero coplanar overlaps!)
        e.panel(body,trimMat,(u0+u1)/2,yBot+0.09,0.36,span+0.16,0.16,0.64);
        e.panel(body,wallMat,(u0+u1)/2,yBot+0.64,0.23,span+0.08,0.84,0.40);
        e.panel(body,trimMat,(u0+u1)/2,yBot+1.13,0.28,span+0.14,0.08,0.48);
        e.panel(body,trimMat,(u0+u1)/2,yTop-0.08,0.36,span+0.16,0.14,0.64);
      }else if(style==="kwokkai_salmon"){
        e.panel(body,trimMat,(u0+u1)/2,yBot+0.08,0.20,span+0.08,0.17,0.42);
      }else if(style==="mingfat_teal"){
        e.panel(body,wallMat,(u0+u1)/2,yBot+0.07,0.22,span+0.06,0.14,0.46);
        e.panel(body,trimMat,(u0+u1)/2,yBot+0.54,0.13,span+0.02,0.80,0.26);
      }else if(style==="caged_tonglau"||style==="verandah_stained"||style==="composite_mosaic"){
        e.panel(body,trimMat,(u0+u1)/2,yBot+0.08,balcony?0.24:0.14,span+0.06,0.16,balcony?0.50:0.28);
      }else if(style==="bluegrey_fins"){
        e.panel(body,trimMat,(u0+u1)/2,yBot+0.07,0.18,span+0.06,0.15,0.38);
      }
    }

    for(let i=0;i<nBays;i++){
      const uc=u0+(i+0.5)*bw;
      const bSeed=seed*1.7+i*19.3+floor*7.1;
      const r1=h01(bSeed),r2=h01(bSeed+3.7),r3=h01(bSeed+9.2),r4=h01(bSeed+15.8);
      const isCenterStair=Boolean(stairSlot&&i===Math.floor(nBays/2));

      if(!rear){
        if(fins){
          e.panel(body,trimMat,u0+i*bw,yBot+h/2,0.24,0.22,h,0.48);
          if(i===nBays-1) e.panel(body,trimMat,u1,yBot+h/2,0.24,0.22,h,0.48);
        }else if(balcony&&style!=="streamline"&&style!=="streamline_wing"&&style!=="mingfat_teal"){
          e.panel(body,wallMat,u0+i*bw,yBot+h/2,0.10,0.32,h,0.26);
          if(i===nBays-1) e.panel(body,wallMat,u1,yBot+h/2,0.10,0.32,h,0.26);
          if(r2>0.18){
            e.panel(body,wallMat,uc,yBot+0.56,0.12,bw-0.16,0.90,0.22);
            e.panel(body,trimMat,uc,yBot+1.02,0.15,bw-0.12,0.08,0.28);
          }else{
            e.panel(body,wallMat,uc,yBot+0.26,0.12,bw-0.16,0.32,0.20);
            e.panel(body,cageSteelMat,uc,yBot+1.02,0.16,bw-0.22,0.04,0.04);
            for(let b=-3;b<=3;b++) e.panel(body,cageSteelMat,uc+b*(bw*0.11),yBot+0.72,0.16,0.025,0.62,0.025);
          }
        }
      }

      let winW,winH,yWin,wt,wStyleIdx;
      if(rear){
        winW=isCenterStair?0.95:Math.min(bw*0.46,1.05+r1*0.55);
        winH=1.05+r2*0.32;
        yWin=yBot+1.05+(r3-0.5)*0.18;
        wt=0.0;
        wStyleIdx=r4>0.65?5:(r1>0.5?1:0);
      }else if(style==="streamline"||style==="streamline_wing"){
        winW=bw-0.08;
        winH=1.64;
        yWin=yBot+1.14;
        wt=style==="streamline_wing"?0.10:0.05;
        wStyleIdx=floor===2?0:(floor===3?6:(floor===4?1:7));
      }else if(style==="notch"){
        // 49 Bute St deep recessed lightwell notch: punched dark-framed square residential windows (09.jpg & 16.jpg!)
        winW=Math.min(1.25,bw*0.54);
        winH=1.18;
        yWin=yBot+1.06;
        wt=0.0;
        wStyleIdx=r1>0.45?1:4;
      }else if(isCenterStair){
        winW=Math.min(1.45,bw*0.50);
        winH=1.82;
        yWin=yBot+0.72;
        wt=-0.02;
        wStyleIdx=5;
      }else if(style==="narrow_green_tonglau"){
        winW=Math.min(1.52,bw*0.64);
        winH=1.74;
        yWin=yBot+0.88;
        wt=0.0;
        wStyleIdx=r1>0.4?2:4;
      }else if(style==="mingfat_teal"){
        winW=Math.min(bw-0.22,2.85);
        winH=1.52;
        yWin=yBot+1.00;
        wt=0.06;
        const pool=[1,4,0,6,2,7];
        wStyleIdx=pool[Math.floor(r1*pool.length)];
      }else if(style==="kwokkai_salmon"){
        winW=Math.min(bw-0.44,2.50);
        winH=1.48;
        yWin=yBot+0.96;
        wt=0.02;
        const pool=[0,3,7,1,4];
        wStyleIdx=pool[Math.floor(r1*pool.length)];
      }else{
        winW=Math.min(bw-0.36,2.78);
        winH=1.54+(r2-0.5)*0.14;
        yWin=yBot+(balcony?1.06:0.96);
        wt=balcony?0.05:0.0;
        const pool=[0,1,2,3,4,6,7];
        wStyleIdx=pool[Math.floor(r1*pool.length)];
      }

      const yc=yWin+winH/2;
      const wMat=windowStyleMats[wStyleIdx];
      e.panel(body,wMat,uc,yc,wt+0.035,winW,winH,0.04);

      if(!rear&&!isCenterStair&&r3>0.64){
        nightWindows.push({e,uc,yc,t:wt+0.058,w:winW-0.04,h:winH-0.04,styleIdx:wStyleIdx});
      }

      e.panel(body,trimMat,uc,yWin-0.04,wt+0.08,winW+0.14,0.08,0.16);
      if(eyebrows&&!rear&&!isCenterStair&&(style==="narrow_green_tonglau"||r2>0.42)){
        e.panel(body,trimMat,uc,yWin+winH+0.06,wt+0.22,winW+0.26,0.09,0.44);
      }

      if(!rear&&r4>0.44){
        addDripStain(e,uc+(r1-0.5)*winW*0.4,yWin-0.06,wt+0.04,0.45+r2*0.45,0.60+r3*0.45);
      }

      // 3. BLENDER SCULPTED PROJECTING IRON SECURITY CAGE + DRYING RACK ('花籠 / 晾衣架', gfWindowCage!)
      //    On 49 Bute St 3/F & 4/F straight bays, guarantee dense dark iron cages matching 09.jpg & 16.jpg!
      const force49Cage=(style==="streamline"||style==="streamline_wing")&&(floor===3||floor===4);
      const cageChance=rear?0.08:(isCenterStair?0:(force49Cage?0.95:style==="caged_tonglau"?0.68:style==="verandah_stained"?0.52:style==="mingfat_teal"?0.46:0.34));
      const hasCage=(force49Cage||r2<cageChance)&&winW>=1.20&&floor>=2;
      if(hasCage){
        const cScaleU=Math.min(1.22,Math.max(0.76,(winW*0.84)/1.62));
        const cScaleY=Math.min(1.06,Math.max(0.84,(winH*0.92)/1.38));
        const cp=e.pt(uc,yWin+0.02,wt+0.03);
        const cMat=r3>0.45?cageRustMat:cageSteelMat;
        emit(body,cMat,cageGeo,cp[0],cp[1],cp[2],cScaleU,cScaleY,1.0,e.r);
        if(!rear&&!force49Cage&&r4>0.38){
          const barY=yWin+0.02+0.29*cScaleY;
          addLaundry(e,uc,barY,wt+0.03+0.68,1.50*cScaleU,bSeed+51);
        }
      }else if(!rear&&!isCenterStair&&r3<0.28&&floor>=2){
        const rackW=Math.min(winW*0.76,1.65);
        const rackY=yWin+0.12;
        e.panel(body,galvSteel,uc,rackY,wt+0.52,rackW,0.028,0.028);
        for(const s of [-1,1]) e.panel(body,galvSteel,uc+s*(rackW*0.44),rackY,wt+0.26,0.025,0.025,0.52);
        if(r4>0.44) addLaundry(e,uc,rackY,wt+0.52,rackW,bSeed+73);
      }

      // 4. BLENDER SCULPTED SPLIT-SYSTEM AC CONDENSER ON BRACKETS (gfAcUnit) OR WINDOW AC!
      const acChance=rear?0.42:(isCenterStair?0:0.68);
      if(r1<acChance&&floor>=2){
        const sideSign=r3>0.5?1:-1;
        const useSplit=(r4>0.38)&&!hasCage;
        if(useSplit){
          const au=uc+sideSign*Math.min(bw*0.36,winW*0.40);
          const ay=r2>0.5?(yWin+0.34):(yWin-0.30);
          const ap=e.pt(au,ay,wt+0.03);
          const acM=r3>0.58?acDirtyMat:acWhite;
          emit(body,acM,acGeo,ap[0],ap[1],ap[2],0.96,0.96,0.96,e.r);
          addDripStain(e,au+0.18,ay-0.30,wt+0.03,0.42,0.75);
        }else{
          const au=uc+sideSign*(winW*0.30);
          const ay=r2>0.45?(yWin+winH-0.25):(yWin+0.26);
          const acD=hasCage?0.34:0.42;
          e.panel(body,r3>0.5?acDirtyMat:acWhite,au,ay,wt+acD*0.5+0.04,0.56,0.36,acD);
          e.panel(body,acFanMat,au,ay,wt+acD+0.045,0.44,0.25,0.025);
          for(const bs of [-0.20,0.20]){
            e.panel(body,cageRustMat,au+bs,ay-0.20,wt+acD*0.45,0.03,0.04,acD*0.85);
          }
        }
      }
    }
  }

  // 5. Exposed External Vertical Drainage Pipes + Detailed 3D Recessed Rear-Alley Fire-Escape Doors (Finding #17!)
  for(const ps of pipeSpecs){
    const {e,u,y0,y1,r,rust,rearDoor}=ps;
    const h=y1-y0;
    const pm=rust?rustPipeMat:pvcPipeMat;
    const mid=e.pt(u,(y0+y1)/2,0.10);
    tube(body,pm,mid[0],mid[1],mid[2],r,h,r,8);
    if(y0<=0.05){
      e.panel(body,darkConcrete,u,0.14,0.12,r*3.8,0.28,0.26);
      e.panel(body,pm,u,0.30,0.06,r*2.2,0.10,0.14);
    }
    for(let cy=y0+1.1;cy<y1-0.6;cy+=2.8){
      const cp=e.pt(u,cy,0.10);
      tube(body,darkConcrete,cp[0],cp[1],cp[2],r*1.32,0.08,r*1.32,8);
    }
    // Authentic recessed HK rear-alley steel fire door with deep surround frame, concrete doorstep, canopy & conduit!
    if(rearDoor&&e.w>=4.2){
      const du=Math.abs(u)<1.2?1.55:u+1.9;
      if(Math.abs(du)<e.w/2-1.0){
        // Deep proud architectural surround / jamb frame creating authentic 18 cm recess shadow!
        const dw=1.18,dh=2.20,frameD=0.18;
        e.panel(body,darkConcrete,du,0.07,0.18,dw+0.28,0.14,0.36);                   // concrete threshold doorstep!
        e.panel(body,darkMetal,du-(dw/2+0.05),0.14+dh/2,frameD/2,0.10,dh,frameD);    // left deep jamb
        e.panel(body,darkMetal,du+(dw/2+0.05),0.14+dh/2,frameD/2,0.10,dh,frameD);    // right deep jamb
        e.panel(body,darkMetal,du,0.14+dh+0.05,frameD/2,dw+0.20,0.10,frameD);        // deep lintel header
        // Recessed brushed-steel fire-door leaf with raised kickplate, vent louvres & steel push handle!
        e.panel(body,brushedSteel,du,0.14+dh/2,0.04,dw-0.02,dh-0.02,0.04);
        e.panel(body,darkSteel,du,0.14+0.34,0.065,dw-0.14,0.52,0.02);                // lower steel kickplate
        for(let lv=0;lv<4;lv++){
          e.panel(body,darkSteel,du,0.14+1.62+lv*0.07,0.068,0.52,0.028,0.025);       // top exhaust louvre slots
        }
        e.panel(body,darkMetal,du+0.36,0.14+1.02,0.11,0.05,0.22,0.07);               // stainless lever/pull handle
        // Concrete rain canopy slab with angled steel side brackets
        e.panel(body,darkConcrete,du,0.14+dh+0.22,0.28,dw+0.44,0.13,0.56);
        for(const bs of [-1,1]){
          e.panel(body,darkSteel,du+bs*(dw/2+0.12),0.14+dh+0.06,0.20,0.04,0.22,0.32);
        }
        // Galvanized utility meter box + vertical electrical conduit pipes running down into ground plinth!
        const mu=du-1.08;
        if(Math.abs(mu)<e.w/2-0.4){
          e.panel(body,shutterGrey,mu,1.52,0.10,0.58,0.74,0.18);
          e.panel(body,darkSteel,mu,1.52,0.195,0.46,0.04,0.02);
          e.panel(body,galvSteel,mu-0.14,0.72,0.06,0.032,1.44,0.032);
          e.panel(body,galvSteel,mu+0.14,0.72,0.06,0.032,1.44,0.032);
        }
        e.panel(body,darkConcrete,0,0.20,0.03,e.w-0.16,0.40,0.06);
      }
    }
  }

  // 6. Authentic Mong Kok Concrete Rooftops (ZERO protruding bushes/trees above parapets — Finding #16!)
  //    Water tanks, supply pipes, metal stair-hut doors, exhaust vents, rooftop AC condensers, TV aerials & safety rails!
  for(const rf of roofSpecs){
    const {x0,x1,z0,z1,y,paraH,seed,side}=rf;
    const w=x1-x0,l=z1-z0,mx=(x0+x1)/2,mz=(z0+z1)/2;
    const r=hk.rng(seed*97);
    // Perimeter galvanized steel rooftop safety rail above street-facing parapet
    const fx=side==="W"?(x1-0.22):(x0+0.22);
    const fy=y+paraH+0.40;
    box(roof,galvSteel,fx,fy+0.26,mz,0.04,0.04,l-0.8);
    box(roof,galvSteel,fx,fy-0.02,mz,0.03,0.03,l-0.8);
    for(let pz=z0+0.8;pz<=z1-0.8;pz+=2.2){
      tube(roof,galvSteel,fx,fy,pz,0.022,0.64,0.022,6);
    }
    // Rooftop TV antenna mast & galvanized water-tank supply pipework
    const ax=mx+(r()-0.5)*w*0.32,az=mz+(r()-0.5)*l*0.32;
    tube(roof,galvSteel,ax,y+1.7,az,0.026,3.4,0.026,6);
    box(roof,galvSteel,ax,y+3.15,az,1.18,0.03,0.03);
    box(roof,galvSteel,ax,y+2.75,az,0.86,0.03,0.03);
    // Rooftop metal access door on stair penthouse + galvanized water-supply pipe run
    const dx=side==="W"?(x0+w*0.36+1.1):(x0+5.2-1.1);
    box(roof,brushedSteel,dx,y+1.02,mz+0.4,0.08,1.95,0.90);
    box(roof,darkSteel,dx,y+2.05,mz+0.4,0.22,0.10,1.06);
    // Rooftop galvanized water pipes & twin rooftop split-AC condenser units tucked neatly behind parapet!
    const px=side==="W"?(x1-1.9):(x0+1.9);
    box(roof,galvSteel,px,y+0.32,mz,0.05,0.05,l*0.58);
    for(let k=0;k<2;k++){
      const pz=mz-1.6+k*3.2;
      box(roof,darkConcrete,px,y+0.10,pz,0.92,0.20,0.58);
      box(roof,k%2===0?acDirtyMat:acWhite,px,y+0.52,pz,0.82,0.64,0.40);
      box(roof,acFanMat,px,y+0.52,pz+(side==="W"?-0.21:0.21),0.44,0.44,0.03);
    }
  }
};
