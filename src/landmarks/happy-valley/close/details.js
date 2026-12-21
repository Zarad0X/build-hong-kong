// Happy Valley Racecourse close-exterior & viewer details (loaded on demand for mapExterior & viewer only).
// Mounts all 5 Blender 5.2.6 LTS sculpted geometries identically in mapExterior & viewer, plus permanent signage,
// Diamond Vision 53.76m tote screen, balcony depth, sports pitch markings, tramway & Happy Wednesday night lighting.
window.happyValleyCloseDetails=({T,hk,M,groups,helpers,data})=>{
  const {grandstands,roofGrp,paradeGrp,toteGrp,floodGrp,pavGrp,nightGrp,trackGround,infieldGround,streetGround}=groups;
  const {boxGeo,cylGeo,addBox,makeInst,M4}=helpers;
  const {standMeta,ribSlots,pubEntry,canopyColLocs,parade,winPos,toteRig,toteFace,PYLON_POS,INFIELD_LIGHTS,PITCHES,ROAD_PTS,innerRailPts,outerHomeRail}=data;

  // ---- Helper: draw circular HKJC-inspired blue-and-gold emblem on canvas ----
  function drawHKJCEmblem(ctx,cx,cy,r){
    ctx.save();
    ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fillStyle="#16316e";ctx.fill();
    ctx.lineWidth=r*.09;ctx.strokeStyle="#e5b832";ctx.stroke();
    ctx.strokeStyle="#e5b832";ctx.lineWidth=r*.085;ctx.lineCap="round";
    ctx.beginPath();ctx.arc(cx,cy,r*.56,Math.PI*.22,Math.PI*1.78);ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx-r*.48,cy);ctx.lineTo(cx+r*.48,cy);ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx,cy-r*.62);ctx.lineTo(cx,cy+r*.62);ctx.stroke();
    ctx.beginPath();ctx.arc(cx+r*.18,cy-r*.18,r*.24,0,Math.PI*1.5);ctx.stroke();
    ctx.restore();
  }

  function signPlane(parent,w,h,x,y,z,ry,canvasW,canvasH,paint,emissive=0){
    const tex=hk.canvas(canvasW,canvasH,paint);
    tex.anisotropy=4;
    const mat=new T.MeshStandardMaterial({
      map:tex,roughness:.44,metalness:.08,
      emissive:emissive?0xffffff:0x000000,
      emissiveMap:emissive?tex:null,
      emissiveIntensity:emissive
    });
    const m=new T.Mesh(new T.PlaneGeometry(w,h),mat);
    m.position.set(x,y,z);m.rotation.y=ry;
    parent.add(m);
    return {mesh:m,mat};
  }

  // =========================================================================
  // 1. BLENDER 5.2.6 LTS SCULPTED HYBRID ASSETS (mounted identically in mapExterior & viewer!)
  // =========================================================================

  // 1a. Sweeping Cantilevered Curved Roof Ribs (hvRoofRib × 36 instances)
  const ribGeo=window.hvRoofRib(T);
  const ribMats=ribSlots.map(r=>M4(r.x,r.y,r.z,1,1,r.scale,r.ry));
  makeInst(roofGrp,ribGeo,M.roofRib,ribMats);

  // 1b. Stadium Floodlight Pylon Headframes (hvFloodlightHead × 20 instances)
  const floodHeadGeo=window.hvFloodlightHead(T);
  const headMats=PYLON_POS.map(([px,pz,ang])=>M4(px,38.2,pz,1,1,1,ang));
  makeInst(floodGrp,floodHeadGeo,M.galvSteel,headMats);

  // 1c. Public Entrance V-Strut Canopy Tree-Columns (hvCanopyColumn × 3 instances)
  const colGeo=window.hvCanopyColumn(T);
  const colMats=canopyColLocs.map(([cx,,cz])=>M4(cx,0,cz,1,1,1,0));
  makeInst(pubEntry,colGeo,M.galvSteel,colMats);

  // 1d. Members' Entrance Sculpted Curved Canopy Fin-Brackets (hvCanopyFin × 9 instances)
  const m1Meta=standMeta.find(s=>s.seg.id==="m1");
  if(m1Meta){
    const finGeo=window.hvCanopyFin(T);
    const ex=m1Meta.L*.14,ez=m1Meta.seg.depth*.5;
    const finMats=[];
    for(let i=-4;i<=4;i++){
      const archLift=.58*Math.cos((i/4)*Math.PI*.48);
      finMats.push(M4(ex+i*1.82,6.12+archLift,ez+1.04,1,1,1,0));
    }
    makeInst(m1Meta.group,finGeo,M.silverClad,finMats);
  }

  // 1e. Sculpted Golden Winning Post Finish Arch (hvWinningPost × 1 instance)
  const winGeo=window.hvWinningPost(T);
  const winArch=new T.Mesh(winGeo,M.hkjcGold);
  winArch.name="winning_post_golden_arch";
  winArch.position.set(winPos.x,winPos.y,winPos.z);
  winArch.rotation.y=winPos.ry;
  paradeGrp.add(winArch);
  for(const side of [-1,1]){
    const px=winPos.x+Math.cos(winPos.ry)*side*3.2;
    const pz=winPos.z-Math.sin(winPos.ry)*side*3.2;
    addBox(paradeGrp,M.whiteRail,px,1.9,pz,.12,3.6,.12);
    const disc=new T.Mesh(new T.CylinderGeometry(.52,.52,.12,18),M.hkjcGold);
    disc.rotation.x=Math.PI/2;disc.rotation.z=winPos.ry;
    disc.position.set(px,3.85,pz);paradeGrp.add(disc);
  }

  // =========================================================================
  // 2. PERMANENT ARCHITECTURAL SIGNAGE & HERITAGE FACADE GRAPHICS (from photos 01-07, 13)
  // =========================================================================

  // 2a. Public Entrance fascia on BOTH street (+Z) and SE approach (+X) faces: "公眾入口 PUBLIC ENTRANCE" (01.jpg, 02.jpg)
  const paintPubSign=(ctx,w,h)=>{
    ctx.fillStyle="#cfd7dc";ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#5f6b73";ctx.fillRect(0,h-6,w,6);
    ctx.fillStyle="#222a32";ctx.font="700 54px 'Noto Sans TC','Microsoft JhengHei',sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText("公眾入口   PUBLIC ENTRANCE",w/2,h/2-2);
    ctx.strokeStyle="#a83232";ctx.lineWidth=1.5;
    ctx.strokeText("公眾入口   PUBLIC ENTRANCE",w/2,h/2-2);
  };
  signPlane(pubEntry,16.2,1.12,.35,8.25,8.06,0,1024,96,paintPubSign);
  signPlane(pubEntry,15.2,1.10,8.94,7.78,0,Math.PI/2,1024,96,paintPubSign);

  // 2b. Public Grandstand SE Silver End-Tower: HKJC Emblem + "香港賽馬會 The Hong Kong Jockey Club" (02.jpg, 13.jpg)
  const pubMeta=standMeta.find(s=>s.seg.id==="pub");
  if(pubMeta){
    const L=pubMeta.L,D=pubMeta.seg.depth;
    signPlane(pubMeta.group,13.6,12.8,L*.5+6.88,26.8,D*.12,Math.PI/2,512,512,(ctx,w,h)=>{
      ctx.fillStyle="#d3d9de";ctx.fillRect(0,0,w,h);
      ctx.strokeStyle="#8b959e";ctx.lineWidth=4;ctx.strokeRect(10,10,w-20,h-20);
      drawHKJCEmblem(ctx,w/2,135,88);
      ctx.fillStyle="#182742";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 44px 'Noto Serif TC',serif";ctx.fillText("香 港 賽 馬 會",w/2,280);
      ctx.font="700 36px Georgia,serif";ctx.fillText("The Hong Kong",w/2,340);
      ctx.fillText("Jockey Club",w/2,386);
      ctx.fillStyle="#1a346e";ctx.fillRect(42,426,w-84,54);
      ctx.fillStyle="#f2d16b";ctx.font="700 26px sans-serif";
      ctx.fillText("跑馬地馬場 HAPPY VALLEY",w/2,453);
    });
    signPlane(pubMeta.group,34,1.55,0,pubMeta.seg.h+3.02,-D*.25-pubMeta.seg.cantilever-.86,Math.PI,1024,80,(ctx,w,h)=>{
      ctx.fillStyle="#16316e";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#e5b832";ctx.fillRect(0,0,w,6);ctx.fillRect(0,h-6,w,6);
      ctx.fillStyle="#ffffff";ctx.font="700 40px 'Noto Sans TC',sans-serif";
      ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.fillText("跑馬地馬場   HAPPY VALLEY RACECOURSE",w/2,h/2);
    },.12);
  }

  // 2c. Members' Entrance signage, flanking HKJC crests & 5x6 atrium mullions (03.jpg)
  if(m1Meta){
    const ex=m1Meta.L*.14,ez=m1Meta.seg.depth*.5;
    // Unobstructed crisp lintel positioned clearly below curved canopy fins (y=5.12)
    signPlane(m1Meta.group,16.4,1.25,ex,5.08,ez+1.18,0,1024,96,(ctx,w,h)=>{
      ctx.fillStyle="#d5dadf";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#8b949c";ctx.fillRect(0,0,w,5);ctx.fillRect(0,h-5,w,5);
      ctx.fillStyle="#181e24";ctx.font="700 48px 'Noto Sans TC',sans-serif";
      ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.fillText("會員    MEMBERS ENTRANCE    入口",w/2,h/2);
    });
    for(const sx of [-1,1]){
      signPlane(m1Meta.group,3.4,4.0,ex+sx*8.6,2.25,ez+1.28,0,256,300,(ctx,w,h)=>{
        ctx.fillStyle="#e2e5e6";ctx.fillRect(0,0,w,h);
        drawHKJCEmblem(ctx,w/2,95,54);
        ctx.fillStyle="#1a2c4e";ctx.textAlign="center";
        ctx.font="700 24px 'Noto Sans TC',sans-serif";ctx.fillText("香港賽馬會",w/2,185);
        ctx.font="600 18px sans-serif";ctx.fillText("The Hong Kong Jockey Club",w/2,222);
      });
    }
    const mullMats=[];
    for(let i=-2;i<=2;i++)mullMats.push(M4(ex+i*2.62,13.6,ez+1.28,.12,10.6,.12));
    for(let j=0;j<=5;j++)mullMats.push(M4(ex,8.5+j*2.04,ez+1.28,13.2,.12,.12));
    for(let s=0;s<9;s++)mullMats.push(M4(ex,.45+s*.42,ez+1.18,12.6,.12,.08));
    makeInst(m1Meta.group,boxGeo,M.silverClad,mullMats);
  }

  // 2d. Happy Valley Stand NW white aluminum street facade: HKJC Emblem + "跑馬地馬場 HAPPY VALLEY RACECOURSE" + Racing Museum (07.jpg)
  const hvAMeta=standMeta.find(s=>s.seg.id==="hv_a");
  if(hvAMeta){
    const L=hvAMeta.L,D=hvAMeta.seg.depth;
    signPlane(hvAMeta.group,20.0,15.5,-L*.08,15.6,D*.5+.26,0,768,600,(ctx,w,h)=>{
      ctx.fillStyle="#e7ebee";ctx.fillRect(0,0,w,h);
      ctx.strokeStyle="#bcc4cb";ctx.lineWidth=2;
      for(let y=0;y<h;y+=60){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
      for(let x=0;x<w;x+=128){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}
      drawHKJCEmblem(ctx,w/2,135,88);
      ctx.fillStyle="#192842";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 48px 'Noto Serif TC',serif";ctx.fillText("香港賽馬會",w/2,282);
      ctx.font="700 38px Georgia,serif";ctx.fillText("The Hong Kong",w/2,338);
      ctx.fillText("Jockey Club",w/2,384);
      ctx.fillStyle="#d8dfe5";ctx.fillRect(36,448,w-72,118);
      ctx.strokeStyle="#9aa4ad";ctx.lineWidth=3;ctx.strokeRect(36,448,w-72,118);
      ctx.fillStyle="#1d2836";ctx.font="700 34px 'Noto Sans TC',sans-serif";
      ctx.fillText("跑馬地馬場",w/2,486);
      ctx.font="700 28px sans-serif";ctx.fillText("HAPPY VALLEY RACECOURSE",w/2,534);
    });
    signPlane(hvAMeta.group,15.2,2.6,L*.24,7.6,D*.5+.32,0,768,140,(ctx,w,h)=>{
      ctx.fillStyle="#16316e";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#e5b832";ctx.fillRect(0,h-8,w,8);
      ctx.fillStyle="#ffffff";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="700 42px 'Noto Sans TC',sans-serif";ctx.fillText("香港賽馬博物館",w/2,50);
      ctx.font="600 26px sans-serif";ctx.fillText("THE HONG KONG RACING MUSEUM",w/2,102);
    });
  }

  // 2e. Historic Infield Entrance classical pediment sign: "INFIELD ENTRANCE  中場席入口" (04.jpg)
  const inEnt=infieldGround.getObjectByName("infield_entrance_arcade");
  if(inEnt){
    signPlane(inEnt,7.0,1.1,9.5,5.3,3.72,0,512,84,(ctx,w,h)=>{
      ctx.fillStyle="#e4d8b8";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#24292e";ctx.font="700 30px sans-serif";
      ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.fillText("INFIELD ENTRANCE  中場席入口",w/2,h/2);
    });
    const archMats=[];
    for(let i=-4;i<=1;i++)archMats.push(M4(i*4.4,2.4,3.18,2.2,3.4,.28));
    makeInst(inEnt,boxGeo,M.darkSteel,archMats);
  }

  // =========================================================================
  // 3. GIANT 53.76m × 6.08m MITSUBISHI DIAMOND VISION INFIELD TOTE SCREEN (06.jpg)
  // =========================================================================
  const toteTex=hk.canvas(1536,192,(ctx,w,h)=>{
    ctx.fillStyle="#0b1526";ctx.fillRect(0,0,w,h);
    const lg=ctx.createLinearGradient(0,0,0,h);
    lg.addColorStop(0,"#122748");lg.addColorStop(.52,"#1e3e6e");lg.addColorStop(.56,"#2f8f3c");lg.addColorStop(1,"#1d6328");
    ctx.fillStyle=lg;ctx.fillRect(10,10,560,h-20);
    ctx.fillStyle="#f0f4f5";ctx.fillRect(10,106,560,5);
    const silks=["#e53935","#fdd835","#1e88e5","#ffffff","#43a047"];
    for(let i=0;i<5;i++){
      const hx=145+i*78,hy=132+(i%2)*8;
      ctx.fillStyle="#4e2e18";ctx.beginPath();ctx.ellipse(hx,hy,24,10,0,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=silks[i];ctx.beginPath();ctx.arc(hx+4,hy-12,8,0,Math.PI*2);ctx.fill();
    }
    ctx.fillStyle="rgba(10,24,52,.82)";ctx.fillRect(10,h-36,560,26);
    ctx.fillStyle="#f7d55c";ctx.font="700 18px 'Noto Sans TC',sans-serif";ctx.textAlign="left";
    ctx.fillText("LIVE  第 6 場 RACE 6 · 跑馬地草地 1200M · 01:09.42",22,h-18);

    ctx.fillStyle="#12223d";ctx.fillRect(584,10,942,34);
    ctx.fillStyle="#ffd84d";ctx.font="700 22px 'Noto Sans TC',sans-serif";
    ctx.fillText("跑馬地馬場 HAPPY VALLEY   獨贏 WIN / 位置 PLACE   總投注額 POOL $28,450,000",602,34);
    const odds=[["1","3.8","1.6"],["2","6.4","2.1"],["3","12","3.2"],["4","4.2","1.7"],["5","9.5","2.6"],["6","22","5.1"],
                ["7","5.1","1.8"],["8","15","3.8"],["9","7.2","2.2"],["10","18","4.4"],["11","8.6","2.5"],["12","31","6.8"]];
    ctx.font="700 21px monospace";
    for(let i=0;i<12;i++){
      const col=i<6?0:1,row=i%6;
      const x0=592+col*468,y0=54+row*22;
      ctx.fillStyle=row%2?"rgba(255,255,255,.06)":"rgba(255,255,255,.02)";
      ctx.fillRect(x0,y0-15,454,20);
      ctx.fillStyle="#ffffff";ctx.fillText(odds[i][0].padStart(2," "),x0+8,y0);
      ctx.fillStyle="#5ce0ff";ctx.fillText("W "+odds[i][1].padStart(4," "),x0+68,y0);
      ctx.fillStyle="#ffe066";ctx.fillText("P "+odds[i][2].padStart(4," "),x0+196,y0);
      ctx.fillStyle="#78f08c";ctx.fillText("Q "+(2.1+i*.7).toFixed(1).padStart(4," "),x0+324,y0);
    }
  });
  toteTex.anisotropy=4;
  M.toteScreenDay.map=toteTex;
  M.toteScreenDay.emissiveMap=toteTex;
  M.toteScreenDay.emissive.setHex(0xffffff);
  M.toteScreenDay.color.setHex(0xffffff);
  M.toteScreenDay.needsUpdate=true;
  signPlane(toteRig,3.6,3.6,-29.2,11.2,.46,0,256,256,(ctx,w,h)=>{
    ctx.clearRect(0,0,w,h);drawHKJCEmblem(ctx,w/2,h/2,116);
  });
  // Architectural ribbed steel rear backing panels on Tote Screen (visible from infield in 06.jpg left)
  const rearRibMats=[];
  for(let i=-12;i<=12;i++)rearRibMats.push(M4(i*2.2,11.2,-.95,.16,6.6,.18));
  makeInst(toteRig,boxGeo,M.galvSteel,rearRibMats);

  // =========================================================================
  // 4. GRANDSTAND CLOSE-UP BALCONY DEPTH, MULLIONS & BEER GARDEN DETAILS
  // =========================================================================
  const railPostMats=[];
  for(const {seg,L,group} of standMeta){
    const D=seg.depth,H=seg.h;
    const tiers=seg.floors,tierH=(H-4.2)/tiers;
    const nBay=Math.max(8,Math.round(L/5.2));
    const gm=[];
    for(let b=0;b<=nBay;b++){
      const bx=-L*.48+b*(L*.96/nBay);
      gm.push(M4(bx,H*.56,-D*.5-2.6,.18,H*.72,.22));
    }
    makeInst(group,boxGeo,M.darkSteel,gm);
    for(let f=1;f<tiers;f++){
      const yBase=3.8+f*tierH;
      const stepOut=f===1?6.2:f===2?4.0:2.2+(f-2)*.35;
      const zFront=-D*.5-stepOut;
      addBox(group,M.balconyRail,0,yBase+1.52,zFront+.18,L+.4,.28,.12);
    }
  }

  // Beer Garden live stage & trackside furniture (06.jpg, 09.jpg)
  const stagePos=[86,110];
  addBox(paradeGrp,M.darkSteel,stagePos[0],.55,stagePos[1],10.5,1.1,6.2,Math.atan2(.49,.87));
  addBox(paradeGrp,M.hkjcBlue,stagePos[0],3.9,stagePos[1],10.8,.45,6.4,Math.atan2(.49,.87));
  signPlane(parade,1.5,1.05,0,.78,-.83,Math.PI,256,180,(ctx,w,h)=>{
    ctx.fillStyle="#16316e";ctx.fillRect(0,0,w,h);drawHKJCEmblem(ctx,w/2,h/2,64);
  });
  // Low manicured hedge along trackside edge of Parade Ring (06.jpg)
  addBox(parade,M.hedge,0,.48,-8.35,62,.75,.72);

  // =========================================================================
  // 5. RUNNING RAIL POSTS, STARTING STALLS, SPORTS PITCH LINES & GOALPOSTS
  // =========================================================================
  function collectRailPosts(pts,step=7.0,yH=1.05){
    const n=pts.length;
    for(let i=0;i<n;i++){
      const p0=pts[i],p1=pts[(i+1)%n];
      const dx=p1[0]-p0[0],dz=p1[1]-p0[1],L=Math.hypot(dx,dz);
      const cnt=Math.max(1,Math.floor(L/step));
      for(let k=0;k<cnt;k++){
        const t=k/cnt;
        railPostMats.push(M4(p0[0]+dx*t,yH*.5,p0[1]+dz*t,.10,yH,.10));
      }
    }
  }
  collectRailPosts(innerRailPts,7.0,1.02);
  collectRailPosts(outerHomeRail,7.0,1.05);
  makeInst(trackGround,boxGeo,M.whiteRail,railPostMats);

  // 12-stall mobile thoroughbred Starting Gate
  const sgPos=[168,66],sgRy=Math.atan2(.38,.92);
  const startGate=new T.Group();startGate.position.set(sgPos[0],.12,sgPos[1]);startGate.rotation.y=sgRy;
  paradeGrp.add(startGate);
  addBox(startGate,M.whiteRail,0,2.85,0,2.4,.28,15.6);
  for(let i=-6;i<=6;i++)addBox(startGate,M.whiteRail,0,1.45,i*1.25,2.3,2.7,.10);

  // Crisp white sports pitch line markings & tubular goalposts for all 14 infield pitches
  const lineMats=[],goalMats=[];
  for(const [cx,cz,L,W,deg] of PITCHES){
    const ry=-deg*Math.PI/180;
    const ca=Math.cos(ry),sa=Math.sin(ry);
    const local=(u,v)=>[cx+u*ca+v*sa,cz-u*sa+v*ca];
    const hw=W*.46,hl=L*.46;
    for(const v of [-hw,hw]){const [px,pz]=local(0,v);lineMats.push(M4(px,.205,pz,hl*2,.02,.28,ry));}
    for(const u of [-hl,0,hl]){const [px,pz]=local(u,0);lineMats.push(M4(px,.205,pz,.28,.02,hw*2,ry));}
    for(const s of [-1,1]){
      const [bx,bz]=local(s*(hl-11),0);
      lineMats.push(M4(bx,.205,bz,.26,.02,hw*.92,ry));
      for(const pv of [-hw*.46,hw*.46]){
        const [px,pz]=local(s*(hl-5.5),pv);
        lineMats.push(M4(px,.205,pz,11,.02,.26,ry));
      }
      for(const gv of [-3.66,3.66]){
        const [gx,gz]=local(s*hl,gv);
        goalMats.push(M4(gx,1.35,gz,.14,2.44,.14,ry));
      }
      const [cxG,czG]=local(s*hl,0);
      goalMats.push(M4(cxG,2.55,czG,.14,.14,7.46,ry));
    }
  }
  makeInst(infieldGround,boxGeo,M.pitchLine,lineMats);
  makeInst(infieldGround,boxGeo,M.whiteRail,goalMats);

  // =========================================================================
  // 6. HONG KONG TRAMWAYS TRACKS, LANDSCAPED FLOWER BEDS & LUSH BANYAN TREES (07.jpg, 10-12.jpg, 34.jpg)
  // =========================================================================
  const tramRailMats=[];
  for(let i=0;i<ROAD_PTS.length-1;i++){
    const a=ROAD_PTS[i],b=ROAD_PTS[i+1];
    const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
    const ry=Math.atan2(-dz,dx),mx=(a[0]+b[0])*.5,mz=(a[1]+b[1])*.5;
    for(const off of [6.6,7.67,9.6,10.67]){
      tramRailMats.push(M4(mx,.14,mz+off,L,.06,.11,ry));
    }
    tramRailMats.push(M4(mx,.68,mz+4.6,L,.08,.08,ry));
  }
  makeInst(streetGround,boxGeo,M.darkSteel,tramRailMats);

  // Ornamental tropical red-and-green flower beds inside SE/SW infield curve (10.jpg, 11.jpg, 12.jpg)
  const bedLocs=[[164,12],[188,2],[214,-10],[238,-28],[132,20],[102,26],[-130,96],[-165,98]];
  const hedgeMats=[],flowerMats=[];
  for(const [bx,bz] of bedLocs){
    hedgeMats.push(M4(bx,.65,bz,14.5,1.1,4.8,.35));
    flowerMats.push(M4(bx,1.15,bz,10.0,.75,2.4,.35));
  }
  makeInst(infieldGround,boxGeo,M.hedge,hedgeMats);
  makeInst(infieldGround,boxGeo,M.flowerRed,flowerMats);

  // Lush multi-clustered Hong Kong Banyan trees ALL grounded solidly on STREET_APRON or OUTER turf!
  const TREE_POS=[
    // Flanking Happy Valley Stand NW driveway & far side of Wong Nai Chung Rd (07.jpg, 34.jpg)
    [-301,116],[-286,154],[-230,192],[-172,201],[-112,205],[-48,208],[82,172],[132,144],
    // East & infield landscaped groves well inside OUTER turf (11.jpg, 12.jpg)
    [-198,-172],[-154,-176],[-94,-176],[165,-172],[242,-152],[274,-124],[215,12],[160,26],[-125,86],[-175,92]
  ];
  const trunkMats=[],canopyDarkMats=[],canopyLightMats=[];
  const crownGeo=new T.IcosahedronGeometry(1,1);
  const rng=hk.rng(790);
  for(const [tx,tz] of TREE_POS){
    const th=3.6+rng()*2.2,r=3.4+rng()*1.8;
    trunkMats.push(M4(tx,th*.5,tz,.38,th,.38));
    // 3 overlapping organic foliage clusters per banyan crown for lush realistic volume
    canopyDarkMats.push(M4(tx,th+r*.55,tz,r*1.15,r*.78,r*1.10,rng()*6.28));
    canopyLightMats.push(M4(tx+r*.42,th+r*.78,tz-r*.25,r*.78,r*.62,r*.75,rng()*6.28));
    canopyDarkMats.push(M4(tx-r*.40,th+r*.62,tz+r*.30,r*.74,r*.58,r*.72,rng()*6.28));
  }
  makeInst(streetGround,cylGeo,M.bark,trunkMats);
  makeInst(streetGround,crownGeo,M.foliage,canopyDarkMats);
  makeInst(streetGround,crownGeo,M.foliageLight,canopyLightMats);

  // =========================================================================
  // 7. HAPPY WEDNESDAY NIGHT RACING LIGHTING RIG (visible ONLY when view === "night")
  // =========================================================================
  // Pure soft 2D radial-feathered atmospheric haze card (alpha hits 0 well inside all 4 borders -> ZERO sharp cone edges!)
  const makeHazeTex=(r,g,b)=>hk.canvas(128,128,(ctx,w,h)=>{
    const gr=ctx.createRadialGradient(w/2,h*.38,2,w/2,h*.5,w*.48);
    gr.addColorStop(0,`rgba(${r},${g},${b},0.65)`);
    gr.addColorStop(.28,`rgba(${r},${g},${b},0.28)`);
    gr.addColorStop(.62,`rgba(${r},${g},${b},0.07)`);
    gr.addColorStop(1,`rgba(${r},${g},${b},0.0)`);
    ctx.fillStyle=gr;ctx.fillRect(0,0,w,h);
  });
  const coolHazeTex=makeHazeTex(220,240,255);
  const warmHazeTex=makeHazeTex(255,224,165);
  const flareTex=hk.canvas(128,128,(ctx,w,h)=>{
    const g=ctx.createRadialGradient(w/2,h/2,1,w/2,h/2,w*.48);
    g.addColorStop(0,"rgba(255,255,255,0.95)");
    g.addColorStop(.22,"rgba(235,246,255,0.58)");
    g.addColorStop(.54,"rgba(200,228,255,0.14)");
    g.addColorStop(1,"rgba(180,215,255,0.0)");
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  });

  const hazeMat=new T.MeshBasicMaterial({
    map:coolHazeTex,transparent:true,opacity:.48,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
  });
  const warmHazeMat=new T.MeshBasicMaterial({
    map:warmHazeTex,transparent:true,opacity:.44,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
  });
  const flareMat=new T.MeshBasicMaterial({
    map:flareTex,transparent:true,opacity:.88,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
  });

  const hazeGeo=new T.PlaneGeometry(24,28);
  const flareGeo=new T.PlaneGeometry(7.2,7.2);
  const hazeMats=[],flareMats=[];
  for(const [px,pz,ang] of PYLON_POS){
    const fx=px-Math.sin(ang)*1.05,fz=pz-Math.cos(ang)*1.05;
    flareMats.push(M4(fx,41.3,fz,1,1,1,ang));
    flareMats.push(M4(fx,41.3,fz,1,1,1,ang+Math.PI/2));
    // Crossed soft elliptical atmospheric glow clouds radiating gently downward from each floodlight headframe
    const hx=px-Math.sin(ang)*5.5,hz=pz-Math.cos(ang)*5.5;
    hazeMats.push(M4(hx,36.0,hz,1,1,1,ang));
    hazeMats.push(M4(hx,36.0,hz,1,1,1,ang+Math.PI/2));
  }
  makeInst(nightGrp,flareGeo,flareMat,flareMats);
  makeInst(nightGrp,hazeGeo,hazeMat,hazeMats);

  // Infield sports pitch night floodlight flares & warm soft glow (20.jpg)
  const inFlareMats=[],inHazeMats=[];
  for(const [ix,iz] of INFIELD_LIGHTS){
    inFlareMats.push(M4(ix,20.4,iz,.50,.50,.50,0));
    inFlareMats.push(M4(ix,20.4,iz,.50,.50,.50,Math.PI/2));
    inHazeMats.push(M4(ix,16.5,iz,.62,.58,.62,0));
    inHazeMats.push(M4(ix,16.5,iz,.62,.58,.62,Math.PI/2));
  }
  makeInst(nightGrp,flareGeo,flareMat,inFlareMats);
  makeInst(nightGrp,hazeGeo,warmHazeMat,inHazeMats);

  // Continuous stadium roof-edge floodlight sparkles along Grandstand & Members' Stands canopy lip (06.jpg, 09.jpg)
  const roofFlareMats=[];
  for(const r of ribSlots){
    const fx=r.x-Math.sin(r.ry)*23.2*r.scale,fz=r.z-Math.cos(r.ry)*23.2*r.scale;
    roofFlareMats.push(M4(fx,r.y+2.15,fz,.44,.44,.44,r.ry));
  }
  makeInst(nightGrp,flareGeo,flareMat,roofFlareMats);

  // Balanced dynamic PointLights active ONLY in night view — preserves rich warm tiered grandstand & emerald turf contrast!
  const nightPoints=[
    [65,24,92,0xfff0d6,620,180],
    [-25,22,126,0xffe2b4,560,165],
    [-125,24,136,0xffe8c2,500,165],
    [80,16,66,0xb8dcff,420,115],
    [15,24,-65,0xffe6b8,480,180]
  ];
  for(const [lx,ly,lz,col,pow,dist] of nightPoints){
    const pt=new T.PointLight(col,pow,dist,1.55);
    pt.position.set(lx,ly,lz);
    nightGrp.add(pt);
  }

  return {
    setNight(isNight){
      M.turfTrack.emissive.setHex(isNight?0x144c16:0x000000);
      M.turfTrack.emissiveIntensity=isNight?.28:0.0;
      M.paradeGreen.emissive.setHex(isNight?0x16562a:0x000000);
      M.paradeGreen.emissiveIntensity=isNight?.32:0.0;
      M.paradeOrange.emissive.setHex(isNight?0x54220c:0x000000);
      M.paradeOrange.emissiveIntensity=isNight?.28:0.0;
      M.pitchArtificial.emissive.setHex(isNight?0x123e1c:0x000000);
      M.pitchArtificial.emissiveIntensity=isNight?.24:0.0;
    }
  };
};
