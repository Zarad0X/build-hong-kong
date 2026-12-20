// 蘭桂坊近景與單體細部 · Close-up & viewer details (loaded only in mapExterior & viewer)
// Attaches all 5 Blender 5.2 sculpted assets (lkfCanopy, lkfLamp, lkfBollard, lkfSignFrame, lkfAwning)
// identically in both mapExterior and viewer, plus authentic Hong Kong street/building signage,
// stepped granite entry landings, open-air corner bar furniture, flower stalls & Queen Palm,
// overhead string lights, California Tower starry LED matrix, AC condenser racks & rooftop mechanicals.
window.lkfDetails=(kit,ctx)=>{
  const {T,hk,root,pi,mat,metal,emit,box,tube,beam,body,base,roof,ground}=kit;
  const {
    gY,limestone,limestoneDark,bronze,bronzeLight,charcoal,ironBlack,galvSteel,
    creamWall,warmPlaster,slateWall,redCorner,terraTrim,mintFascia,woodWarm,woodLight,
    brassMat,granite,kerbDark,roofDark,acBox,innerDark,ctTerraceGlass,
    goldStrip,warmBarGlow,warmLobbyGlow,lampGlobe,starLed,signWarm,signNeonRed,signNeonBlue
  }=ctx;

  const signPlate=(w,h,paint,emissive=false)=>{
    const map=hk.canvas(w,h,paint);
    if(emissive){
      return new T.MeshStandardMaterial({map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:0.55,roughness:0.35,metalness:0.05});
    }
    return new T.MeshStandardMaterial({map,roughness:0.52,metalness:0.06});
  };
  const emissiveSigns=[];
  function addBoard(grp,w,h,x,y,z,rotY,texW,texH,paint,glow=false,depth=0.06){
    const m=signPlate(texW,texH,paint,glow);
    if(glow) emissiveSigns.push(m);
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,depth),m);
    mesh.position.set(x,y,z);mesh.rotation.y=rotY;
    grp.add(mesh);return mesh;
  }
  function addFlat(grp,w,h,x,y,z,rotY,texW,texH,paint,glow=false,alphaCut=false){
    const m=signPlate(texW,texH,paint,glow);
    m.transparent=true;m.depthWrite=false;
    if(alphaCut) m.alphaTest=0.45;
    if(glow) emissiveSigns.push(m);
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);mesh.rotation.y=rotY;
    grp.add(mesh);return mesh;
  }

  // Distinct rich fabric materials for sculpted bar awnings
  const awnBurgundy=mat(0x6e1f26,.82,.02);
  const awnCharcoal=mat(0x282c32,.84,.02);
  const awnForest=mat(0x224a38,.82,.02);
  const awnOchre=mat(0xa86424,.80,.02);

  // Reusable Blender 5.2 geometries (attached directly to Mesh/InstancedMesh for tools/hybrid.mjs tracking!)
  const canopyGeo=window.lkfCanopy(T);
  const lampGeo=window.lkfLamp(T);
  const bollardGeo=window.lkfBollard(T);
  const signFrameGeo=window.lkfSignFrame(T);
  const awningGeo=window.lkfAwning(T);

  const nightExtras=[];

  function build(){
    // =========================================================================
    // 1. BLENDER ASSET 1: CALIFORNIA TOWER ARCHED ENTRANCE CANOPY (lkfCanopy × 1)
    // =========================================================================
    // Recessed cleanly behind the D'Aguilar St sidewalk kerb (Z=25.0)
    const lobY=2.55,canX=-2.35,canZ=23.38;
    const canopyMesh=new T.Mesh(canopyGeo,bronzeLight);
    canopyMesh.position.set(canX,lobY,canZ);
    base.add(canopyMesh);

    // Crisp arched white lettering "CALIFORNIA TOWER / 加州大廈" on canopy front fascia (14_feb2023_ct03.jpg)
    addFlat(base,2.65,0.95,canX,lobY+4.16,canZ+0.365,0,512,192,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      c.fillStyle="#f7f4ee";c.textAlign="center";c.textBaseline="middle";
      c.font="600 50px 'Noto Sans TC','Helvetica Neue',sans-serif";
      c.fillText("CALIFORNIA",W/2,H*0.28);
      c.fillText("TOWER",W/2,H*0.58);
      c.font="500 32px 'Noto Sans TC','PingFang HK',sans-serif";
      c.fillText("加 州 大 廈",W/2,H*0.84);
    },true);

    // Vertical dark-bronze fin sign "CALIFORNIA TOWER 加州大廈" on left pier (12, 14, 25)
    addBoard(base,0.52,3.45,-4.28,lobY+1.95,23.58,0,128,640,(c,W,H)=>{
      c.fillStyle="#241e1a";c.fillRect(0,0,W,H);
      c.strokeStyle="#c7a96c";c.lineWidth=4;c.strokeRect(4,4,W-8,H-8);
      c.fillStyle="#f2dfb4";c.textAlign="center";c.textBaseline="middle";
      const letters="CALIFORNIA TOWER".split("");
      c.font="bold 26px sans-serif";
      letters.forEach((ch,i)=>c.fillText(ch,W/2,36+i*28));
      c.font="bold 30px 'Noto Sans TC',sans-serif";
      ["加","州","大","廈"].forEach((ch,i)=>c.fillText(ch,W/2,510+i*32));
    },true,0.16);

    // Clean brushed-steel handrail & vertical balusters along the 7 granite lobby steps (Z=24.88..23.52)
    for(const sx of [-4.12,-0.58]){
      beam(base,galvSteel,[sx,2.52,24.90],[sx,3.50,23.52],0.048);
      beam(base,galvSteel,[sx,2.08,24.90],[sx,3.06,23.52],0.025);
      for(let p=0;p<4;p++){
        const f=p/3,pz=24.88-f*1.36,py=1.60+f*0.98;
        tube(base,galvSteel,sx,py+0.48,pz,0.022,0.96,0.022,8);
      }
    }
    // Crisp horizontal bronze louver bands on California Tower corner bar fascia (12, 14)
    for(let ly=4.60;ly<=5.24;ly+=0.13){
      box(base,ironBlack,-13.7,ly,21.08,1.55,0.042,0.06);
      box(base,ironBlack,-10.0,ly,21.08,1.55,0.042,0.06);
      box(base,ironBlack,-14.99,ly,18.6,0.06,0.042,2.6);
    }
    // Horizontal bronze louver slats on California Tower LKF & SE alley G/F bays (11, 33)
    for(let bz=-3.2;bz<=10.8;bz+=4.6){
      for(let ly=1.8;ly<=6.6;ly+=0.34)
        box(body,bronzeLight,-14.68,ly,bz,0.06,0.07,3.55);
    }
    for(let bx=-13.2;bx<=2.2;bx+=3.8){
      const by=gY(bx+1.9,-5.1);
      for(let ly=by+0.5;ly<=by+3.9;ly+=0.30)
        box(body,bronzeLight,bx+1.9,ly,-5.20,2.68,0.065,0.06);
    }

    // =========================================================================
    // 2. BLENDER ASSET 2: ICONIC "Lan Kwai Fong 蘭桂坊" CHEVRON STREET SIGNS (lkfSignFrame × 2)
    // =========================================================================
    // Strictly transparent outside the 5-sided chevron so zero rectangular corner overhangs the raised bezel!
    const paintLKFSign=(pointRight)=>(c,W,H)=>{
      c.clearRect(0,0,W,H);
      const tipX=pointRight?W-4:4;
      const shoulderX=pointRight?W*0.865:W*0.135;
      const flatX=pointRight?4:W-4;
      // Outer dark chevron rim matching lkfSignFrame inner aperture exactly
      c.fillStyle="#181c20";
      c.beginPath();
      c.moveTo(flatX,4);c.lineTo(shoulderX,4);c.lineTo(tipX,H/2);c.lineTo(shoulderX,H-4);c.lineTo(flatX,H-4);
      c.closePath();c.fill();
      // White chevron face inset cleanly inside dark rim
      const pad=14;
      const inTip=pointRight?W-pad-6:pad+6;
      const inSh=pointRight?W*0.855:W*0.145;
      const inFlat=pointRight?pad:W-pad;
      c.fillStyle="#f3f3ef";
      c.beginPath();
      c.moveTo(inFlat,pad);c.lineTo(inSh,pad);c.lineTo(inTip,H/2);c.lineTo(inSh,H-pad);c.lineTo(inFlat,H-pad);
      c.closePath();c.fill();
      c.fillStyle="#16181c";c.textAlign="center";c.textBaseline="middle";
      const cx=pointRight?W*0.45:W*0.55;
      c.font="bold 66px 'Helvetica Neue',Arial,sans-serif";
      c.fillText("Lan Kwai Fong",cx,H*0.33);
      c.font="bold 86px 'Noto Sans TC','PingFang HK',sans-serif";
      c.fillText("蘭 桂 坊",cx,H*0.72);
    };

    // Sign 1: Iconic NW gateway corner at California Tower × D'Aguilar St (clear of red No Entry disc!)
    const s1x=-14.78,s1z=22.15,s1y=gY(s1x,s1z)+0.14,rot1=0.20;
    emit(base,galvSteel,signFrameGeo,s1x,s1y,s1z,1,1,1,rot1);
    const c1=Math.cos(rot1),sn1=Math.sin(rot1);
    // Offset +0.01 along local +X so the 1.21 m chevron fills [-0.595..+0.615] cleanly inside bezel
    addFlat(base,1.21,0.42,s1x+c1*0.01+sn1*0.036,s1y+2.12,s1z-sn1*0.01+c1*0.036,rot1,640,224,paintLKFSign(true),false,true);
    addFlat(base,1.21,0.42,s1x+c1*0.01-sn1*0.015,s1y+2.12,s1z-sn1*0.01-c1*0.015,rot1+pi,640,224,paintLKFSign(false),false,true);

    // Sign 2: Upper SW mouth at 56 D'Aguilar St × Grand Progress Bldg (posts behind on -X, arrow pointing into alley)
    const s2x=36.55,s2z=-5.45,s2y=gY(s2x,s2z)+0.14;
    emit(base,galvSteel,signFrameGeo,s2x,s2y,s2z,1,1,1,pi/2);
    addFlat(base,1.21,0.42,s2x+0.036,s2y+2.12,s2z-0.01,pi/2,640,224,paintLKFSign(true),false,true);
    addFlat(base,1.21,0.42,s2x-0.015,s2y+2.12,s2z-0.01,-pi/2,640,224,paintLKFSign(false),false,true);

    // Red "No Entry" regulatory sign offset left onto kerb corner so BOTH No Entry & Lan Kwai Fong sign read cleanly!
    const neX=-16.32,neZ=23.62,neY=gY(neX,neZ)+0.14;
    tube(base,galvSteel,neX,neY+1.22,neZ,0.035,2.44,0.035,10);
    addFlat(base,0.70,0.70,neX,neY+2.36,neZ+0.05,0,256,256,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      c.fillStyle="#ffffff";c.beginPath();c.arc(W/2,H/2,W*0.48,0,pi*2);c.fill();
      c.fillStyle="#c92228";c.beginPath();c.arc(W/2,H/2,W*0.44,0,pi*2);c.fill();
      c.fillStyle="#ffffff";c.fillRect(W*0.18,H*0.41,W*0.64,H*0.18);
    },false,true);

    // Blue "Part-time Pedestrian Area / 部份時間行人專用區" kerb barrier sign (24_ct_night_street.jpg)
    const bpX=-21.3,bpZ=23.6,bpY=gY(bpX,bpZ)+0.08;
    for(const sx of [-0.52,0.52]) tube(base,galvSteel,bpX+sx,bpY+0.48,bpZ,0.024,0.96,0.024,8);
    addBoard(base,1.12,0.52,bpX,bpY+0.64,bpZ,0,440,200,(c,W,H)=>{
      c.fillStyle="#183f78";c.fillRect(0,0,W,H);
      c.strokeStyle="#e8eef4";c.lineWidth=8;c.strokeRect(8,8,W-16,H-16);
      c.fillStyle="#f4f6f9";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 28px sans-serif";c.fillText("Part-time Pedestrian Area",W/2,H*0.26);
      c.font="bold 34px 'Noto Sans TC',sans-serif";c.fillText("部份時間行人專用區",W/2,H*0.58);
      c.font="22px sans-serif";c.fillText("19:00 - 04:00",W/2,H*0.84);
    },false,0.04);

    // =========================================================================
    // 3. BLENDER ASSET 3: ORNATE VICTORIAN CAST-IRON STREETLAMPS (lkfLamp × 9)
    // =========================================================================
    const lampSpecs=[
      [-15.9, 19.6, -pi/2],
      [-15.9,  7.5, -pi/2],
      [-15.9, -4.4, -pi/2],
      [-22.4,  2.5,  pi/2],
      [-22.4, -9.8,  0.45],
      [ -9.8,-10.0,  0.0],
      [  4.5,-10.0,  0.0],
      [ 18.8,-10.0,  0.0],
      [ 33.8,-10.0,  0.0],
    ];
    for(const [lx,lz,rot] of lampSpecs){
      const ly=gY(lx,lz)+0.14;
      emit(base,ironBlack,lampGeo,lx,ly,lz,1,1,1,rot);
      const gx=lx+Math.sin(rot)*0.72,gz=lz+Math.cos(rot)*0.72;
      kit.oval(base,lampGlobe,gx,ly+3.69,gz,0.165,0.185,0.165);
    }

    // =========================================================================
    // 4. BLENDER ASSET 4: HERITAGE FLUTED CAST-IRON CURB BOLLARDS (lkfBollard × 16)
    // =========================================================================
    const bollardCoords=[
      [-16.2,17.2],[-16.2,12.2],[-16.2,5.0],[-16.2,-1.5],[-16.2,-5.9],
      [-22.3,13.5],[-22.3,6.5],[-22.3,-1.0],[-22.3,-7.8],
      [-16.8,-9.85],[-11.0,-9.85],[-4.8,-9.85],[2.2,-9.85],[9.2,-9.85],[16.8,-9.85],[26.0,-9.85]
    ];
    for(const [bx,bz] of bollardCoords){
      emit(base,ironBlack,bollardGeo,bx,gY(bx,bz)+0.15,bz,1,1,1,0);
    }

    // =========================================================================
    // 5. BLENDER ASSET 5: SCULPTED CURVED SCALLOPED BAR AWNINGS (lkfAwning × 8)
    // =========================================================================
    const awningSpecs=[
      [-21.4,-10.95, 3.6, 0, awnBurgundy, 0.85],
      [-12.4,-10.95, 3.8, 0, awnCharcoal, 0.95],
      [ -6.8,-10.90, 4.0, 0, awnOchre,    1.20],
      [  4.0,-10.90, 4.0, 0, awnBurgundy, 1.25],
      [ 14.0,-10.85, 3.8, 0, awnForest,   0.95],
      [ 18.4,-10.85, 3.8, 0, awnCharcoal, 0.95],
      [ 25.0,-10.82, 4.0, 0, awnCharcoal, 1.10],
      [ 36.02, 2.75, 3.8, pi/2, awnBurgundy, 1.05],
    ];
    for(const [ax,az,aw,rot,amat,sx] of awningSpecs){
      const ay=gY(ax,az)+3.55;
      emit(base,amat,awningGeo,ax,ay,az,sx,1,1,rot);
    }

    // =========================================================================
    // 6. OPEN-AIR CORNER BAR TERRACE & STEPPED GRANITE LANDINGS (California Tower & SE Row)
    // =========================================================================
    // Elevated above the sloped sidewalk (gY(-12,21.1)+0.15 ≈ 1.13 m -> 2 crisp visible granite steps up to 1.48 m!)
    const ctTerrY=1.48;
    for(let s=0;s<2;s++){
      const sy=1.18+s*0.16;
      box(base,granite,-11.95,sy/2,21.22-s*0.26,5.85,sy,0.28);
      box(base,granite,-15.10+s*0.26,sy/2,16.85,0.28,sy,8.25);
    }
    // High timber bar tables & stools along the open terrace rim
    for(const [tx,tz] of [[-13.5,19.4],[-11.9,19.4],[-13.5,17.2],[-13.5,14.8]]){
      box(base,woodLight,tx,ctTerrY+1.06,tz,1.05,0.07,0.72);
      for(const dx of [-0.42,0.42]) for(const dz of [-0.26,0.26])
        tube(base,ironBlack,tx+dx,ctTerrY+0.52,tz+dz,0.025,1.04,0.025,6);
      for(const sx of [-0.36,0.36]){
        const stx=tx+sx,stz=tz+(tz>18?0.48:-0.48);
        tube(base,woodWarm,stx,ctTerrY+0.72,stz,0.18,0.06,0.18,10);
        tube(base,ironBlack,stx,ctTerrY+0.36,stz,0.025,0.72,0.025,8);
      }
    }
    // Warm illuminated bar counter, backlit bottle shelf rails & hanging amber pendant globes inside corner terrace (14)
    box(base,bronze,-10.45,ctTerrY+0.55,16.8,0.75,1.10,4.8);
    box(base,woodLight,-10.45,ctTerrY+1.12,16.8,0.85,0.06,4.9);
    for(const sy of [2.60,3.10,3.60])
      box(base,brassMat,-9.72,sy,16.8,0.18,0.04,4.8);
    for(const [px,pz] of [[-12.6,19.0],[-11.0,19.0],[-12.6,16.5],[-12.6,14.5]]){
      tube(base,ironBlack,px,4.55,pz,0.014,0.85,0.014,6);
      kit.oval(base,lampGlobe,px,4.08,pz,0.12,0.12,0.12);
    }
    // California Tower corner shimmering fairy-light curtain strands above canopy (12, 14)
    for(let u=-14.3;u<=-9.3;u+=0.55)
      beam(body,goldStrip,[u,5.85,20.76],[u,9.45,20.76],0.028);
    for(let u=13.0;u<=20.4;u+=0.55)
      beam(body,goldStrip,[-14.70,5.85,u],[-14.70,9.45,u],0.028);

    // California Tower Starry White LED Pixel Matrix on NW flush blue-glass wing (22, 23)
    for(let sy=10.5;sy<=91.0;sy+=3.6){
      for(const sx of [0.15,1.95,3.75,5.55]){
        box(body,starLed,sx,sy,23.48,0.14,0.14,0.06);
      }
    }

    // Stepped granite sidewalk stair landings into each bar along the steep SW sloped alley (11, 20, 38)
    for(const [sx,sz,w] of [[-12.4,-10.4,3.6],[-6.8,-10.4,5.6],[-1.4,-10.4,3.2],[4.0,-10.4,5.4],[9.8,-10.4,3.4],[14.0,-10.4,3.6],[18.4,-10.4,3.6],[24.6,-10.4,5.0]]){
      const baseH=gY(sx,sz);
      for(let st=0;st<3;st++)
        box(base,kerbDark,sx,baseH+0.12+st*0.14,sz-0.18*st,w,0.22,0.42);
    }

    // =========================================================================
    // 7. PERMANENT BUILDING SIGNAGE & CULTURALLY AUTHENTIC ORIGINAL BAR SIGNS
    // =========================================================================
    const y56h=gY(-19.0,-11.0);
    addFlat(base,2.25,1.15,-18.7,y56h+4.1,-10.82,0,512,256,(c,W,H)=>{
      c.fillStyle="#d8d1c2";c.fillRect(0,0,W,H);
      c.fillStyle="#24272b";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 42px 'Helvetica Neue',sans-serif";c.fillText("LAN KWAI HOUSE",W/2,H*0.24);
      c.font="bold 76px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("蘭  桂  樓",W/2,H*0.60);
      c.font="bold 30px sans-serif";c.fillText("NO. 5, 6",W/2,H*0.86);
    },false);
    addBoard(base,4.6,2.15,-20.6,y56h+5.55,-10.84,0,512,256,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,H);
      g.addColorStop(0,"#1c1236");g.addColorStop(0.5,"#7e2458");g.addColorStop(1,"#e06c2f");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      c.strokeStyle="#ffd97d";c.lineWidth=6;c.strokeRect(12,12,W-24,H-24);
      c.fillStyle="#fff5dc";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 58px 'Noto Sans TC',sans-serif";c.fillText("中環 · 蘭桂坊",W/2,H*0.40);
      c.font="600 32px 'Helvetica Neue',sans-serif";c.fillText("CENTRAL  NIGHTLIFE  DISTRICT",W/2,H*0.74);
    },true,0.12);

    const y8=gY(-1.4,-10.96);
    addFlat(base,4.05,1.25,-1.4,y8+4.55,-10.72,0,512,160,(c,W,H)=>{
      c.fillStyle="#b8cfc5";c.fillRect(0,0,W,H);
      c.fillStyle="#7e6c3d";c.textAlign="center";c.textBaseline="middle";
      c.font="600 44px 'Helvetica Neue',sans-serif";c.fillText("Cosmos Building",W/2,H*0.34);
      c.fillStyle="#222a27";c.font="bold 30px 'Noto Sans TC',sans-serif";c.fillText("昌隆商業大廈",W/2,H*0.64);
      c.font="bold 22px 'Noto Sans TC',sans-serif";c.fillText("蘭桂坊 8-11",W/2,H*0.86);
    },false);

    const hlY=gY(16.2,-5.1);
    addFlat(base,2.95,0.72,16.2,hlY+4.1,-5.24,pi,440,120,(c,W,H)=>{
      c.fillStyle="#1f2226";c.fillRect(0,0,W,H);
      c.fillStyle="#d43f35";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 46px 'Noto Sans TC',sans-serif";c.fillText("好 利 商 業 大 廈",W/2,H*0.42);
      c.fillStyle="#d4c7b2";c.font="bold 26px sans-serif";c.fillText("17  -  22",W/2,H*0.80);
    },false);

    const yGP=gY(23.2,-10.87);
    addBoard(base,3.2,0.88,23.2,yGP+4.05,-10.66,0,512,140,(c,W,H)=>{
      c.fillStyle="#2c241e";c.fillRect(0,0,W,H);
      c.fillStyle="#e2c37c";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 50px 'Noto Sans TC',sans-serif";c.fillText("協 興 大 廈",W/2,H*0.42);
      c.font="600 28px Georgia,serif";c.fillText("Grand Progress Building",W/2,H*0.78);
    },true,0.14);

    const y1=gY(-23.97,8.7);
    addFlat(base,3.6,0.95,-23.70,y1+4.55,8.7,pi/2,480,128,(c,W,H)=>{
      c.fillStyle="#b89856";c.fillRect(0,0,W,H);
      c.fillStyle="#fffdf6";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 48px Georgia,serif";c.fillText("1  LAN KWAI FONG",W/2,H*0.54);
    },true);
    box(base,bronze,-23.62,y1+2.55,5.92,0.58,4.9,0.58);
    for(let di=0;di<7;di++)
      box(base,signWarm,-23.32,y1+0.9+di*0.58,5.92,0.04,0.34,0.44);

    // Verified permanent California Tower corner bar sign "BACI" (01_dec2023_01.jpg & 12_feb2023_ct01.jpg)
    addFlat(base,2.6,0.68,-11.9,5.02,21.09,0,400,112,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      c.fillStyle="#f4a868";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 76px Georgia,serif";c.fillText("BACI",W/2,H*0.52);
    },true);

    // Verified permanent alley bar & restaurant fasciae from 2022–2023 LKF photos
    // (18_feb2023_lkf22, 11_dec2023_11, 38_feb2023_lkf27, 39_feb2023_lkf28, 20_feb2023_lkf29, 43_lkf_may2022_08)
    const alleySigns=[
      [-12.4, y56h+4.2, -10.55, 0,    "BURAQ KEBAB",   "#136c58","#ffd646"],
      [ -6.8, y8+3.9,   -10.55, 0,    "felfela",       "#18161a","#d4262c"],
      [  4.0, y8+4.1,   -10.55, 0,    "FIRE N ICE",    "#3e2820","#fff0d0"],
      [  9.9, gY(9.9,-10.9)+4.1,-10.55,0,"Bar & Lounge 拾","#16181c","#f4f6f8"],
      [ 14.2, gY(14.2,-10.9)+4.1,-10.55,0,"MEHFIL",    "#c62028","#ffffff"],
      [ 18.4, gY(18.4,-10.9)+4.1,-10.55,0,"TOKIO JOE", "#28221e","#e6c88a"],
      [ 26.8, yGP+4.3,  -10.45, 0,    "RULA BULA",     "#96181e","#fff2d6"],
      [ 21.0, hlY+4.2,   -5.30, pi,   "DONG DONG",     "#22252c","#e6e4de"],
    ];
    for(const [sx,sy,sz,rot,txt,bg,fg] of alleySigns){
      addBoard(base,2.85,0.76,sx,sy,sz,rot,384,104,(c,W,H)=>{
        c.fillStyle=bg;c.fillRect(0,0,W,H);
        c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(6,6,W-12,H-12);
        c.fillStyle=fg;c.textAlign="center";c.textBaseline="middle";
        c.font="bold 40px 'Helvetica Neue','Noto Sans TC',sans-serif";c.fillText(txt,W/2,H*0.54,W*0.86);
      },true,0.12);
    }

    // Verified permanent projecting signs from 20_feb2023_lkf29.jpg, 11_dec2023_11.jpg & 43_lkf_may2022_08.jpg
    const projSigns=[
      [21.6, gY(21.6,-10.9)+6.8, -9.95, 1.45, 1.15, "#c41e26", "#ffffff", "BISTECCA\n2/F"],
      [21.6, gY(21.6,-10.9)+5.3, -9.95, 1.35, 0.95, "#191c22", "#ffd578", "T8\n5/F"],
      [ 8.2, gY(8.2,-10.9)+6.2,  -9.95, 1.35, 0.90, "#16181c", "#ffffff", "拾 BAR\n12 LKF"],
      [-9.6, gY(-9.6,-10.9)+5.8, -9.95, 1.35, 0.95, "#b81d24", "#ffffff", "MEHFIL\nBAR"],
      [11.5, gY(11.5,-5.1)+5.8,  -5.95, 1.30, 0.85, "#1f242c", "#ffd47c", "DONG\nDONG"],
    ];
    for(const [px,py,pz,pw,ph,bg,fg,label] of projSigns){
      const isSE=pz<-8.0;
      const wallZ=isSE?-10.90:-5.10;
      beam(base,ironBlack,[px,py+ph*0.35,wallZ],[px,py+ph*0.35,pz],0.04);
      beam(base,ironBlack,[px,py-ph*0.35,wallZ],[px,py-ph*0.35,pz],0.04);
      addBoard(base,pw,ph,px,py,pz,pi/2,256,192,(c,W,H)=>{
        c.fillStyle=bg;c.fillRect(0,0,W,H);
        c.strokeStyle=fg;c.lineWidth=6;c.strokeRect(8,8,W-16,H-16);
        c.fillStyle=fg;c.textAlign="center";c.textBaseline="middle";
        const lines=label.split("\n");
        c.font="bold 46px 'Helvetica Neue','Noto Sans TC',sans-serif";
        lines.forEach((ln,i)=>c.fillText(ln,W/2,H*(0.34+i*0.34),W*0.84));
      },true,0.18);
    }

    // Overhead steel sign gantries & festive warm string lights spanning both legs
    for(const gx of [-4.0, 12.5, 25.0]){
      const gy=gY(gx,-8.1)+6.4;
      beam(base,galvSteel,[gx,gy,-10.9],[gx,gy,-5.1],0.06);
      beam(base,galvSteel,[gx,gy+0.9,-10.9],[gx,gy+0.9,-5.1],0.04);
      for(let sz=-10.2;sz<=-5.8;sz+=0.88){
        const sag=0.18*Math.sin(pi*(sz+10.9)/5.8);
        kit.oval(base,lampGlobe,gx,gy-0.12-sag,sz,0.085,0.085,0.085);
      }
    }
    for(const gz of [14.0, 4.5, -5.0]){
      const gy=gY(-19.2,gz)+6.2;
      beam(base,ironBlack,[-23.8,gy,gz],[-14.6,gy,gz],0.025);
      for(let sx=-22.8;sx<=-15.6;sx+=1.2){
        const sag=0.28*Math.sin(pi*(sx+23.8)/9.2);
        kit.oval(base,lampGlobe,sx,gy-0.10-sag,gz,0.09,0.09,0.09);
      }
    }

    // =========================================================================
    // 8. ICONIC CORNER FLOWER STALLS (REAR POSTS, SLOPED ROOFS & ORGANIC BUCKETS) + QUEEN PALM
    // =========================================================================
    const crateGreen=mat(0x284b32,.86,.02);
    const bucketGrey=mat(0x3a3f45,.78,.12);
    const leafGreen=mat(0x356433,.88,.02);
    const leafDark=mat(0x274d26,.90,.02);
    const flowerMats=[0xcf3852,0xe8b830,0xdf769c,0xf0ead8,0x8d52be,0xdc6830].map(c=>mat(c,.84,.02));
    const rand=hk.rng(198301);
    for(const [fz,fl] of [[21.4,3.8],[16.8,3.6]]){
      const fy=gY(-23.0,fz)+0.14;
      // Gently sloped corrugated canopy roof supported by BOTH front AND rear steel posts!
      const roofMesh=new T.Mesh(new T.BoxGeometry(1.75,0.07,fl),galvSteel);
      roofMesh.position.set(-23.05,fy+2.48,fz);roofMesh.rotation.z=-0.12;
      base.add(roofMesh);
      for(const dz of [-fl/2+0.12,fl/2-0.12]){
        tube(base,galvSteel,-22.28,fy+1.18,fz+dz,0.028,2.36,0.028,6); // front steel post
        tube(base,galvSteel,-23.78,fy+1.29,fz+dz,0.028,2.58,0.028,6); // rear steel post
        beam(base,galvSteel,[-23.78,fy+2.54,fz+dz],[-22.28,fy+2.34,fz+dz],0.032); // rafter beam
      }
      box(base,woodWarm,-23.62,fy+1.15,fz,0.08,2.25,fl-0.16);         // stall rear backboard
      box(base,woodWarm,-23.10,fy+0.40,fz,1.32,0.80,fl-0.22);         // tiered florist bench
      box(base,warmLobbyGlow,-22.95,fy+2.36,fz,0.20,0.05,fl-0.55);    // under-canopy strip light
      // Natural tiered florist buckets, crates & organic staggered foliage/flower tufts
      for(let i=0;i<7;i++){
        const pz=fz-fl*0.40+i*(fl*0.80/6);
        const tierY=fy+0.82+(i%2)*0.12;
        if(i%2===0){
          tube(base,bucketGrey,-22.82+(rand()-0.5)*0.16,tierY+0.16,pz,0.16,0.32,0.19,10);
        }else{
          box(base,crateGreen,-23.12,tierY+0.14,pz,0.44,0.28,0.42);
        }
        // Irregular leafy greenery spray + staggered tiny organic blossom clusters
        for(let g=0;g<4;g++){
          const gx=-22.96+(rand()-0.5)*0.42,gz=pz+(rand()-0.5)*0.28,gy=tierY+0.34+rand()*0.18;
          box(base,g%2?leafGreen:leafDark,gx,gy,gz,0.16+rand()*0.10,0.14+rand()*0.08,0.14+rand()*0.10,rand()*pi);
        }
        const fm=flowerMats[(i*2)%flowerMats.length];
        for(let b=0;b<5;b++){
          const bx=-22.94+(rand()-0.5)*0.38,bz=pz+(rand()-0.5)*0.26,by=tierY+0.40+rand()*0.20;
          const r=0.038+rand()*0.030;
          kit.oval(base,b===4?flowerMats[(i+3)%flowerMats.length]:fm,bx,by,bz,r,r*0.85,r);
        }
      }
    }

    // Graceful slender tropical Queen Palm right next to the flower stalls (unmistakable in 01, 12, 16, 24!)
    const ptx=-22.95,ptz=13.5,pty=gY(ptx,ptz)+0.14;
    box(base,granite,ptx,pty+0.25,ptz,1.15,0.50,1.15);
    const palmBark=mat(0x746350,.90,.02);
    const frondMat=mat(0x3a6434,.82,.02,{side:T.DoubleSide});
    const frondDark=mat(0x2c4e28,.85,.02,{side:T.DoubleSide});
    for(const [ox,oz,th,leanX,leanZ] of [[0,0,7.8,0.45,-0.25],[-0.22,0.20,5.9,0.28,0.35]]){
      let px=ptx+ox,py=pty+0.45,pz=ptz+oz;
      const segs=8;
      for(let s=0;s<segs;s++){
        const t1=(s+1)/segs;
        const nx=ptx+ox+leanX*(t1*t1),ny=pty+0.45+th*t1,nz=ptz+oz+leanZ*(t1*t1);
        beam(base,palmBark,[px,py,pz],[nx,ny,nz],0.16-0.05*t1);
        px=nx;py=ny;pz=nz;
      }
      const crownY=py;
      for(let f=0;f<11;f++){
        const ang=f*(pi*2/11)+(th>7?0.15:0.45);
        const len=(th>7?2.55:2.05)+(f%3)*0.22;
        const lift=0.55+(f%2)*0.32;
        let fx=px,fy=crownY,fz=pz;
        for(let k=1;k<=4;k++){
          const u=k/4;
          const nfx=px+Math.cos(ang)*len*u;
          const nfz=pz+Math.sin(ang)*len*u;
          const nfy=crownY+lift*Math.sin(pi*u*0.72)-1.25*(u*u);
          beam(base,f%2?frondMat:frondDark,[fx,fy,fz],[nfx,nfy,nfz],0.12*(1.15-0.7*u),0.32*(1.1-0.6*u));
          fx=nfx;fy=nfy;fz=nfz;
        }
      }
    }

    // Night-only warm architectural window glow accents inside California Tower & bar buildings
    const nightGroup=new T.Group();
    nightGroup.name="lkf_night_glow";
    nightGroup.visible=false;
    const warmWinMat=new T.MeshBasicMaterial({color:0xffd388});
    const amberPoolMat=new T.MeshBasicMaterial({color:0xffbe55,transparent:true,opacity:0.28,depthWrite:false});
    for(const [wx,wy,wz,ww,wh,wd] of [
      [-9.8,11.6,19.9,7.6,2.8,0.12],[-9.8,15.7,19.9,6.2,2.4,0.12],
      [-5.6,21.5,20.2,6.8,2.2,0.12],[-5.6,28.6,20.2,6.8,2.2,0.12],
      [-5.6,39.2,19.7,5.8,2.0,0.12],[-5.6,46.3,19.7,5.8,2.0,0.12],
      [-5.6,53.4,19.7,5.8,2.0,0.12],[-5.6,64.0,19.7,5.8,2.0,0.12],
      [-5.6,74.7,19.7,5.8,2.0,0.12],[-5.6,85.4,19.7,5.8,2.0,0.12],
      [-2.0,95.2,16.5,9.0,2.2,0.12],
      [-14.3,11.6,7.0,0.12,2.8,9.5],[-14.3,21.5,5.0,0.12,2.2,14.0],
      [-14.3,28.6,5.0,0.12,2.2,14.0],[-11.1,42.8,8.0,0.12,2.0,11.0],
      [-11.1,57.0,8.0,0.12,2.0,11.0],[-11.1,71.2,8.0,0.12,2.0,11.0],
      [-11.1,85.4,8.0,0.12,2.0,11.0],
      [-20.5,gY(-20,-11)+12.4,-10.92,3.4,1.3,0.10],[-16.8,gY(-17,-11)+15.5,-10.92,3.2,1.3,0.10],
      [-23.85,11.6,18.2,0.10,1.4,2.8],[-23.85,18.0,20.5,0.10,1.4,2.8],
    ]){
      const m=new T.Mesh(new T.BoxGeometry(ww,wh,wd),warmWinMat);
      m.position.set(wx,wy,wz);nightGroup.add(m);
    }
    for(const [lx,lz,rot] of lampSpecs){
      const gx=lx+Math.sin(rot)*0.72,gz=lz+Math.cos(rot)*0.72;
      const halo=new T.Mesh(new T.SphereGeometry(0.45,10,8),amberPoolMat);
      halo.position.set(gx,gY(lx,lz)+3.83,gz);
      nightGroup.add(halo);
    }
    base.add(nightGroup);
    nightExtras.push(nightGroup);

    // =========================================================================
    // 9. PROPERLY ORIENTED WINDOW AC UNITS (PER-WALL ORIENTATION ON SOLID PIERS!) & ROOFTOP MECHANICALS
    // =========================================================================
    // Each entry: [faceDir, x, y, z] — properly rotates outward depth (0.42 m) & grille to face the street,
    // seated cleanly on solid wall piers (never crossing windows!).
    const acList=[
      // 5-6 Lan Kwai House (+Z wall at Z=-11.03, solid spandrel bands between floors)
      ["Z+",-22.2,y56h+7.55,-10.80],["Z+",-17.5,y56h+10.70,-10.80],["Z+",-20.5,y56h+13.85,-10.80],["Z+",-15.8,y56h+17.00,-10.80],
      // 7 & 8-11 Cosmos (+Z wall)
      ["Z+",-13.0,y56h+10.75,-10.78],["Z+",-7.2,y8+11.45,-10.74],["Z+",2.4,y8+14.65,-10.74],["Z+",-4.5,y8+17.85,-10.74],
      // 12-14 LKF & Grand Progress (+Z wall)
      ["Z+",9.5,gY(9.5,-10.9)+10.75,-10.72],["Z+",14.2,gY(14.2,-10.9)+7.60,-10.72],["Z+",18.6,gY(18.6,-10.9)+13.90,-10.72],
      ["Z+",24.5,yGP+8.30,-10.65],["Z+",30.5,yGP+11.70,-10.65],
      // Ho Lee LKF side (-Z wall at Z=-5.10)
      ["Z-",8.0,hlY+7.60,-5.32],["Z-",13.5,hlY+10.80,-5.32],["Z-",22.0,hlY+14.00,-5.32],["Z-",27.0,hlY+7.60,-5.32],
      // 26 D'Aguilar & 2-3 Lan Fong (+X wall at X=-23.93 / -23.79: rotated with X-depth=0.42, Z-width=0.68, seated on solid spandrels!)
      ["X+",-23.71,6.85,19.55],["X+",-23.71,10.05,15.25],["X+",-23.71,13.25,22.35],["X+",-23.71,16.45,16.65],
      ["X+",-23.57,gY(-23.6,2.0)+7.45,3.35],["X+",-23.57,gY(-23.6,2.0)+13.75,-1.15],
    ];
    for(const [dir,ax,ay,az] of acList){
      if(dir==="X+"){
        box(body,acBox,ax,ay,az,0.42,0.42,0.68);
        box(body,ironBlack,ax+0.22,ay,az,0.03,0.32,0.48);
      }else{
        const sgn=dir==="Z+"?1:-1;
        box(body,acBox,ax,ay,az,0.68,0.42,0.42);
        box(body,ironBlack,ax,ay,az+sgn*0.22,0.48,0.32,0.03);
      }
    }

    // Rooftop mechanical penthouses, lift motor rooms & water tanks (matching Z20 orthophoto!)
    const roofUnits=[
      [-19.0, y56h+22.6, -18.0, 4.4, 2.2, 5.2],
      [ -1.4, 48.2,      -18.0, 7.2, 2.8, 6.4],
      [ 16.0, gY(16,-11)+22.8, -18.0, 4.2, 2.1, 4.8],
      [ 28.6, yGP+35.8,  -17.8, 6.8, 2.6, 5.8],
      [ 16.8, 87.6,        9.8, 9.6, 3.2, 5.4],
      [-30.4, 63.4,        8.7, 5.2, 2.6, 3.8],
      [-27.7, 25.8,       18.0, 4.2, 2.2, 4.8],
      [-30.2, gY(-23.8,1)+22.2, 1.1, 4.6, 2.1, 4.8],
    ];
    for(const [rx,ry,rz,rw,rh,rd] of roofUnits){
      box(roof,warmPlaster,rx,ry,rz,rw,rh,rd);
      box(roof,roofDark,rx,ry+rh/2+0.06,rz,rw+0.15,0.12,rd+0.15);
    }

    for(const [lx,lz] of [[-15.9,19.6],[-15.9,-4.4],[-22.4,-9.8],[4.5,-10.0],[33.8,-10.0]])
      hk.contact(ground,lx,gY(lx,lz)+0.15,lz,1.2,1.2,0.35);

    return {
      setNight(isNight){
        for(const m of emissiveSigns) m.emissiveIntensity=isNight?1.65:0.42;
        for(const n of nightExtras) n.visible=isNight;
      }
    };
  }

  return {build};
};
