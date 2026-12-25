// Close-tier roadside furniture (HK_PROPS.roadside), lush subtropical estate planting & trees (HK_PROPS.garden),
// and complete central plaza facilities (basketball court, children's playground, gazebos, ping-pong tables)
// for Nam Shan Estate (南山邨). Loaded ONLY in mapExterior & viewer — NEVER in distant "map".
window.namShanEstateStreet=(kit,cfg)=>{
  const {T,hk,ground,body,mat,box,tube,beam,pi}=kit;
  const {
    roadside,warmWhite,darkMetal,railSilver,lampGreen,yellowLine,courtLine,courtRed,courtGreen,curbGrey,
    grassMat,roadBricks,terraBase,peachWall,limeWall,iceBlue,tileEmerald
  }=cfg;

  // =========================================================================
  // 1. ROADSIDE FURNITURE VIA HK_PROPS.roadside (matched to 46/52/54/32/36/22.jpg)
  // =========================================================================
  roadside.rail([[46.2,162],[51.5,144],[52.6,112],[51.6,70],[54.2,24]],{y:0.08,panel:5.2});
  roadside.rail([[20.5,187.5],[14.8,185.0]],{y:0.08,panel:2.2});
  roadside.rail([[30.2,186.5],[37.8,183.0]],{y:0.08,panel:2.2});
  roadside.rail([[2.0,180.5],[-22.0,170.0],[-44.0,164.0]],{y:0.08,panel:4.6});
  roadside.rail([[-93.5,62],[-95.5,-16]],{y:5.32,panel:5.2}); // Nam Shan Chuen Rd guardrail (36.jpg!)

  // Traffic signals at Tai Hang Tung Rd / Tai Hang Sai St junction (cleanly clear of 場商山南 sign & Spatial Ray #5!)
  roadside.signal(32.2,187.2, 0.35,{y:0.08,show:"red",pedestrian:true,pushButton:true});
  roadside.signal(40.2,181.2,-0.52,{y:0.08,show:"red",pedestrian:true,pushButton:true});
  roadside.signal(19.6,192.5, 2.55,{y:0.08,show:"green",pedestrian:true,pushButton:true});

  // Street lighting columns along Tai Hang Tung Rd, Tai Hang Sai St & Nam Shan Chuen Rd (46/52/36/47.jpg)
  const LAMPS=[
    [36.6,182.8,-0.5,9.5,1.8,0.08],
    [16.5,185.5, 0.3,9.5,1.8,0.08],
    [51.8,148.0, 1.4,9.8,1.9,0.08],
    [51.2, 92.0, 1.5,9.8,1.9,0.08],
    [52.8, 36.0, 1.5,9.8,1.9,0.08],
    [58.5,-22.0, 1.4,9.8,1.9,0.08],
    [68.0,-82.0, 1.3,9.8,1.9,0.08],
    [73.5,-140.0,1.4,9.8,1.9,0.08],
    [-16.0,171.0,2.8,9.0,1.6,0.08],
    [-93.2, 46.0,-1.5,9.0,1.7,5.32],
    [-95.2,-24.0,-1.5,9.0,1.7,5.32],
    [-97.8,-96.0,-1.5,9.0,1.7,5.32]
  ];
  for(const [x,z,h,ht,reach,y] of LAMPS) roadside.lamp(x,z,h,{y,height:ht,reach});

  roadside.hydrant(11.8,197.5,{y:0.08,color:"yellow"});
  roadside.hydrant(51.4, 62.0,{y:0.08,color:"red"});
  roadside.hydrant(-93.8, 12.0,{y:5.32,color:"yellow"});

  roadside.bin(15.2,193.2, 0.4,{y:0.08,color:0xd9561e});
  roadside.bin(50.8, 14.0, 1.5,{y:0.08,color:0xd9561e});
  roadside.bin(68.2,-96.0, 1.4,{y:0.08,color:0xd9561e});
  roadside.bin(36.0,176.2,-0.3,{y:0.08,color:0x1b5936});
  roadside.bin(-10.5, 4.0, 0.0,{y:0.04,color:0x1b5936});

  // Worn road markings along Tai Hang Tung Rd, Tai Hang Sai St & Nam Shan Chuen Rd (stopped cleanly inside the outer fade band!)
  roadside.line([[77,-186],[82,-150],[78,-82],[68,-19],[62,18],[58,58],[59,106],[62,140],[58,155],[47,170],[42.5,177.5]],{y:0.095,color:"white",width:0.14,dash:2.4,gap:3.6});
  roadside.line([[52.2,142],[53.0,106],[51.8,58],[55.5,18],[61.5,-19],[71.0,-80],[75.0,-148],[71.0,-184]],{y:0.095,color:"yellow",width:0.11});
  roadside.line([[52.5,142],[53.3,106],[52.1,58],[55.8,18],[61.8,-19],[71.3,-80],[75.3,-148],[71.3,-184]],{y:0.095,color:"yellow",width:0.11});
  roadside.line([[16.5,191.5],[2,183],[-26,171],[-74,158]],{y:0.095,color:"white",width:0.12,dash:2.0,gap:3.0});
  roadside.line([[-99.2,74],[-101.2,-19],[-104.2,-112],[-98.2,-144]],{y:5.39,color:"white",width:0.11});
  roadside.line([[-98.8,74],[-100.8,-19],[-103.8,-112],[-97.8,-144]],{y:5.39,color:"white",width:0.11});

  for(const [cx,cz,cy] of [
    [32.5,193.0,0.09],[41.5,186.5,0.09],[22.0,196.5,0.09],[56.5,120.0,0.09],
    [55.2, 42.0,0.09],[63.5,-38.0,0.09],[-100.5,24.0,5.34],[-102.2,-42.0,5.34]
  ]) roadside.cover(cx,cz,{y:cy,size:0.72});
  for(const [gx,gz,gt,gy] of [
    [42.8,180.2,0.52,0.09],[20.5,188.8,-0.45,0.09],[52.4,132.0,1.57,0.09],
    [52.6, 82.0,1.57,0.09],[55.0, 22.0,1.45,0.09],[64.5,-52.0,1.38,0.09],
    [-95.0, 32.0,1.57,5.34],[-96.8,-36.0,1.57,5.34]
  ]) roadside.grate(gx,gz,{y:gy,turn:gt});
  roadside.tactile(36.0,183.0,{y:0.09,count:7,turn:0.52,size:0.42});
  roadside.tactile(21.5,189.2,{y:0.09,count:6,turn:-0.45,size:0.42});
  roadside.tactile(51.2, 4.5, {y:0.09,count:8,turn:1.57,size:0.42});

  roadside.finish("nam-shan-estate_roadside");

  // Yellow illuminated HK keep-left refuge bollards on traffic islands (46/52/54/32/36.jpg!)
  const bollardY=mat("#e8b21a",0.36,0.08);
  const bollardTop=mat("#eef2ec",0.30,0.04,{emissive:"#fff6d4",emissiveIntensity:0.25});
  for(const [bx,by,bz,ba] of [
    [31.8,0.08,188.6, 0.52],
    [20.2,0.08,193.5,-0.46],
    [62.2,0.08, 12.0, 0.14],
    [-99.2,5.32, 32.0,0.04],
    [-101.8,5.32,-38.0,0.04]
  ]){
    box(ground,curbGrey,bx,by+0.07,bz,1.3,0.14,2.6,ba);
    box(ground,bollardY,bx,by+0.54,bz,0.34,0.82,0.22,ba);
    box(ground,bollardTop,bx,by+0.96,bz,0.36,0.30,0.24,ba);
  }
  // Concrete Jersey barriers neatly protecting east footbridge pier along Tai Hang Tung Road kerb (46.jpg!)
  for(let i=0;i<5;i++){
    box(ground,curbGrey,40.8+i*2.35,0.46,178.0-i*1.55,2.2,0.88,0.48,0.58);
  }
  // Red-brick pedestrian sidewalk aprons cleanly tucked inside road kerbs (46/22/32.jpg)
  for(const [ax,az,aw,ad,ang] of [
    [27.5,176.5,19.0,11.0,0.02],
    [48.5,112.0, 6.8,94.0,0.02],
    [46.0, 26.0,10.5,86.0,0.02],
    [57.5,-58.0, 9.5,88.0,0.02],
    [68.0,-152.0,9.5,92.0,0.02]
  ]){
    box(ground,roadBricks,ax,0.035,az,aw,0.05,ad,ang);
  }

  // =========================================================================
  // 2. COMPLETE CENTRAL PLAZA RECREATIONAL FACILITIES (26.jpg, 29.jpg, 30.jpg!)
  // =========================================================================
  // 2A. Central Basketball Court: full lines, green steel hoops, benches, floodlights, globe lamps & fence banners (26.jpg!)
  {
    const bcx=-9.8,bcz=-29.0,bang=pi*0.25,cos=Math.cos(bang),sin=Math.sin(bang);
    const pt=(u,v)=>[bcx+u*cos+v*sin,bcz-u*sin+v*cos];
    for(const v of [-7.7,7.7]){
      const [x,z]=pt(0,v);
      box(ground,courtLine,x,0.135,z,26.8,0.015,0.10,bang);
    }
    for(const u of [-13.4,13.4]){
      const [x,z]=pt(u,0);
      box(ground,courtLine,x,0.135,z,0.10,0.015,15.4,bang);
    }
    for(let k=0;k<16;k++){
      const a0=k/16*pi*2,a1=(k+1)/16*pi*2;
      const p0=pt(Math.cos(a0)*1.8,Math.sin(a0)*1.8),p1=pt(Math.cos(a1)*1.8,Math.sin(a1)*1.8);
      beam(ground,courtLine,[p0[0],0.135,p0[1]],[p1[0],0.135,p1[1]],0.08,0.015);
    }
    for(const s of [-1,1]){
      for(const v of [-2.4,2.4]){
        const [x,z]=pt(s*10.4,v);
        box(ground,courtLine,x,0.135,z,5.8,0.015,0.09,bang);
      }
      const [fx,fz]=pt(s*7.5,0);
      box(ground,courtLine,fx,0.135,fz,0.09,0.015,4.8,bang);
      for(let k=0;k<10;k++){
        const a0=-1.18+k*(2.36/10),a1=-1.18+(k+1)*(2.36/10);
        const p0=pt(s*(12.1-Math.cos(a0)*6.2),Math.sin(a0)*6.2);
        const p1=pt(s*(12.1-Math.cos(a1)*6.2),Math.sin(a1)*6.2);
        beam(ground,courtLine,[p0[0],0.135,p0[1]],[p1[0],0.135,p1[1]],0.08,0.015);
      }
      // Classic HK estate dark-green tubular steel basketball goal frame + orange rim (26.jpg!)
      const [gx,gz]=pt(s*13.8,0), [bx,bz]=pt(s*12.5,0), [rx,rz]=pt(s*12.15,0);
      tube(ground,lampGreen,gx,1.85,gz,0.09,3.7,0.08,10);
      beam(ground,lampGreen,[gx,3.48,gz],[bx,3.48,bz],0.09,0.09);
      beam(ground,lampGreen,[gx,2.55,gz],[bx,3.22,bz],0.07,0.07);
      box(ground,warmWhite,bx,3.32,bz,0.08,1.18,1.84,bang);
      box(ground,mat("#d95326",0.45,0.28),rx,3.04,rz,0.46,0.04,0.46,bang);
    }
    // Concrete estate benches & classic globe park lamps along basketball court sideline (26.jpg!)
    for(const u of [-7.5,0.0,7.5]){
      const [bx,bz]=pt(u,9.8);
      box(ground,curbGrey,bx,0.48,bz,2.2,0.10,0.56,bang);
      box(ground,curbGrey,bx-0.7*cos,0.22,bz+0.7*sin,0.16,0.44,0.46,bang);
      box(ground,curbGrey,bx+0.7*cos,0.22,bz-0.7*sin,0.16,0.44,0.46,bang);
    }
    for(const u of [-4.0,4.0]){
      const [lx,lz]=pt(u,10.2);
      tube(ground,railSilver,lx,1.9,lz,0.06,3.8,0.05,8);
      tube(ground,warmWhite,lx,3.95,lz,0.24,0.38,0.24,10); // Classic white globe park lamp (26.jpg!)
    }
    // Tall silver court floodlight masts around the basketball court (26.jpg!)
    for(const [u,v] of [[-12.2,10.4],[12.2,10.4],[-12.2,-10.4],[12.2,-10.4]]){
      const [fx,fz]=pt(u,v);
      tube(ground,railSilver,fx,4.6,fz,0.09,9.2,0.06,10);
      box(ground,darkMetal,fx,9.25,fz,0.92,0.26,0.40,bang);
    }
  }

  // 2B. Central Children's Playground Slide Tower, Spring Rockers & 4 Iconic Arched-Roof Gazebos (29.jpg!)
  {
    const playYel=mat("#d9b44a",0.68,0.06);
    const playRed=mat("#ba3834",0.62,0.08);
    const playBlu=mat("#2b5c9e",0.60,0.08);
    const playCr=mat("#dfd8be",0.72,0.04);
    // Multi-platform yellow/cream playground slide tower (-12.5, 20.0 — 29.jpg center!)
    const px=-12.5, pz=20.0;
    for(const [dx,dz] of [[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]]){
      tube(ground,playYel,px+dx,2.2,pz+dz,0.075,4.4,0.075,8);
    }
    box(ground,playCr,px,1.55,pz,2.3,0.14,2.3); // Raised play deck
    box(ground,playCr,px,4.35,pz,2.6,0.28,2.6); // Play tower roof canopy
    box(ground,playRed,px-1.15,2.2,pz,0.08,1.1,2.2); // Side safety rails
    box(ground,playYel,px+1.15,2.2,pz,0.08,1.1,2.2);
    // Curved yellow/cream slide chute descending toward +Z (29.jpg!)
    beam(ground,playYel,[px,1.50,pz+1.1],[px,0.32,pz+3.4],0.68,0.14);
    beam(ground,playRed,[px+1.2,0.20,pz+1.2],[px+1.2,1.50,pz+0.2],0.10,0.50); // Climber arch
    // 3 colorful spring rockers (blue car, blue whale, red/purple rider — 29.jpg foreground!)
    for(const [rx,rz,rm] of [[-8.6,23.5,playBlu],[-6.2,21.0,playBlu],[-8.2,16.5,playRed]]){
      tube(ground,darkMetal,rx,0.22,rz,0.07,0.44,0.07,8);
      box(ground,rm,rx,0.68,rz,0.92,0.62,0.34,0.4);
    }
    // Row of 4 iconic HK estate arched-roof seating pavilions / pergolas along west edge of playground (29.jpg left!)
    for(let gi=0;gi<4;gi++){
      const gx=-22.5, gz=10.5+gi*6.2;
      for(const [dx,dz] of [[-1.25,-1.9],[1.25,-1.9],[-1.25,1.9],[1.25,1.9]]){
        tube(ground,lampGreen,gx+dx,1.45,gz+dz,0.09,2.9,0.09,8);
      }
      box(ground,lampGreen,gx,2.78,gz,2.7,0.12,4.1);
      // 3 arched cream barrel-vault roof ribs per pavilion (29.jpg!)
      for(const az of [-1.25,0,1.25]){
        box(ground,playCr,gx,3.12,gz+az,2.65,0.44,1.08);
        box(ground,lampGreen,gx,2.92,gz+az,2.72,0.08,1.14);
      }
      // Seated bench inside pergola
      box(ground,curbGrey,gx,0.48,gz,0.60,0.08,3.0);
    }
    // Colorful painted botanical lotus retaining-wall mural behind playground (29.jpg — ZERO text!)
    const lotusTex=hk.canvas(512,128,(g,W,H)=>{
      const bg=g.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,"#d9a82a");bg.addColorStop(0.65,"#cf6e26");bg.addColorStop(1,"#3a403a");
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      for(let x=40;x<W;x+=88){
        g.fillStyle="#3e7858";g.beginPath();g.arc(x,H*0.58,28,0,Math.PI*2);g.fill();
        g.fillStyle="#c8d6a8";g.beginPath();g.arc(x+22,H*0.44,18,0,Math.PI*2);g.fill();
      }
    });
    const lotusMat=mat("#ffffff",0.86,0.02,{map:lotusTex});
    box(ground,lotusMat,-30.32,1.28,22.0,0.08,1.95,20.0);
  }

  // 2C. Outdoor Concrete Table Tennis Zone + Gold-Orange Crane Mural on Retaining Wall (30.jpg — ZERO text!)
  {
    const pingMat=mat("#c8cbc4",0.88,0.02);
    for(const tz of [-46.5,-53.0]){
      box(ground,curbGrey,-25.5,0.14,tz,2.8,0.22,1.8); // Concrete plinth
      box(ground,pingMat, -25.5,0.82,tz,2.74,0.10,1.52); // Poured-concrete ping-pong top
      box(ground,pingMat, -25.5,0.48,tz-0.45,1.2,0.58,0.16);
      box(ground,pingMat, -25.5,0.48,tz+0.45,1.2,0.58,0.16);
      box(ground,warmWhite,-25.5,0.95,tz,0.05,0.16,1.54); // Concrete net
    }
    const craneTex=hk.canvas(512,128,(g,W,H)=>{
      g.fillStyle="#e2ad24";g.fillRect(0,0,W,H*0.52);
      g.fillStyle="#d86c22";g.fillRect(0,H*0.52,W,H*0.48);
      g.fillStyle="#f4f2ec";
      for(const cx of [110,240,380]){
        g.beginPath();g.ellipse(cx,H*0.54,28,16,-0.3,0,Math.PI*2);g.fill();
        g.beginPath();g.ellipse(cx-16,H*0.34,26,10,0.5,0,Math.PI*2);g.fill();
      }
      g.fillStyle="rgba(255,244,218,0.45)";
      g.fillRect(0,H*0.48,W,12);
    });
    const craneMat=mat("#ffffff",0.86,0.02,{map:craneTex});
    box(ground,craneMat,-33.86,1.25,-50.0,0.08,2.1,16.0);
  }

  // =========================================================================
  // 3. CONTINUOUS RED-BRICK PLANTER CURBS & NATURAL 3D SHRUB HEDGE ALONG TAI HANG TUNG ROAD (32.jpg, eye-near 71°!)
  //    ZERO rectangular box hedge! Organic multi-stem 3D shrubs & clumps seated directly on planter soil bed!
  // =========================================================================
  // Split cleanly around 房屋署南山邨辦事處 entrance (z = 114.2 .. 121.8 -> 7.6 m unobstructed barrier-free opening! 31.jpg!)
  const THT_HEDGE_SEGS=[
    [[48.2,150],[48.7,121.8]],
    [[48.8,114.2],[49.0,108],[47.8,60],[50.5,20],[56.0,-18],[64.0,-76],[69.5,-138],[64.5,-185]]
  ];
  for(const pts of THT_HEDGE_SEGS){
    for(let i=0;i<pts.length-1;i++){
      const {w:len,panel}=kit.edge(pts[i],pts[i+1]);
      panel(ground,terraBase,0,0.28,0,len,0.56,1.25); // Raised red-brick planter curb (32.jpg!)
      panel(ground,grassMat,0,0.54,0,len-0.15,0.06,1.02); // Dark forest humus soil bed inside curb (NO box hedge!)
    }
  }

  // =========================================================================
  // 4. LUSH DENSE SUBTROPICAL ESTATE WOODLAND, TALL 4-5 STOREY AVENUE TREES & SHRUBS VIA HK_PROPS.garden
  // =========================================================================
  const g=window.HK_PROPS.garden({group:ground,seed:"nam-shan-estate"});

  const GARDEN_TREES=[
    // Around Octagonal Pavilion & Tai Hang Sai St (46/52.jpg)
    [4.5,  0.0, 173.5, 11.4, "big",   8.6, 101],
    // TALL 4–5 STOREY OVERARCHING AVENUE TREES ALONG TAI HANG TUNG RD partially screening lower floors (32.jpg, 47.jpg!)
    // Uses "big" (0.95m dense dark tropical leaves, 2.5x lighter than "olive"!) + "airy" accent trees!
    [47.5, 0.0, 134.0, 13.8, "big",  10.4, 102],
    [47.8, 0.0, 106.0, 14.2, "big",  10.8, 161],
    [47.5, 0.0,  82.0, 14.8, "big",  11.2, 103],
    [48.2, 0.0,  56.0, 15.2, "airy", 11.4, 162],
    [48.8, 0.0,  32.0, 15.8, "big",  11.8, 147], // Mature overarching shade tree outside Nam On (32.jpg!)
    [51.5, 0.0,   4.0, 15.2, "big",  11.2, 163],
    [54.2, 0.0, -22.0, 15.0, "big",  11.2, 104], // Tall shade tree near Nam Tai House (32.jpg!)
    [58.5, 0.0, -50.0, 14.8, "airy", 11.0, 142],
    [63.5, 0.0, -82.0, 15.8, "big",  11.8, 126], // Giant shade tree along Tai Hang Tung Rd (32.jpg!)
    [67.5, 0.0,-108.0, 15.0, "big",  11.2, 164],
    [69.5, 0.0,-134.0, 15.6, "big",  11.6, 105], // Nam Ming House frontage tall shade tree (47.jpg!)
    [67.0, 0.0,-168.0, 14.2, "big",  10.6, 106],

    // REAL SUNKEN MALL COURTYARD TREE rooted down at y = 0.4 m & rising lushly above podium (05.jpg!)
    [-51.8,0.4, 129.8, 13.8, "big",   8.6, 114],
    // Iconic WIDE SPREADING DECIDUOUS SHADE TREE overhanging Dai Pai Dong (44.jpg!)
    [-51.8,5.1, 152.2, 12.6, "big",  10.8, 127],
    [-48.8,5.1, 147.8, 10.6, "airy",  8.8, 115],

    // LUSH CENTRAL ESTATE COURTYARD, RAMP, PUMP HOUSE & BASKETBALL COURT SHADE TREES (21.jpg, 22.jpg, 26.jpg, 29.jpg!)
    [-24.0,0.0,  68.0, 13.6, "big",  10.4, 171], // Foreground left canopy framing 21.jpg!
    [-11.5,0.0,  61.0, 12.8, "big",   9.6, 172], // Lush tree beside covered walkway & pump house (21.jpg!)
    [  7.8,0.0,  62.0, 13.4, "big",  10.2, 173], // Right foreground shade canopy in 21.jpg!
    [-22.5,0.0,  46.0, 13.2, "big",  10.0, 111],
    [ 14.5,0.0,  50.0, 12.2, "airy",  9.2, 113],
    [-16.5,0.0,  32.0, 12.6, "big",   9.6, 110],
    [ 10.5,0.6,  14.0, 12.4, "big",   9.6, 107],
    [ 12.0,0.0, -10.0, 11.8, "big",   9.2, 108],
    [ 24.5,0.0, -44.0, 12.2, "big",   9.4, 109],
    [-26.0,0.0, -32.0, 12.6, "big",   9.8, 140],
    [  8.0,0.0, -44.0, 12.4, "big",   9.6, 141],
    // Mid-terrace south of Nam Wai House (y=2.5)
    [-18.0,2.5, -63.0, 12.2, "big",   9.6, 116],
    [-46.0,2.5, -63.0, 11.8, "big",   9.2, 117],

    // DENSE MULTI-TIER SUBTROPICAL WEST HILLSIDE WOODLAND ALONG NAM SHAN CHUEN ROAD (36.jpg, 43.jpg, 51.jpg!)
    // Kept <= 13.5 m height (top <= 19.3 m < 20 m terrain threshold -> 0/0!) with huge 11.8–12.6 m overlapping crowns!
    [-68.0,5.3,  74.0, 13.2, "big",  11.8, 130],
    [-84.0,5.3,  64.0, 13.5, "big",  12.2, 131],
    [-72.0,5.3,  50.0, 13.4, "big",  12.0, 181],
    [-86.0,5.3,  38.0, 13.5, "big",  12.4, 118],
    [-70.0,5.3,  26.0, 13.4, "big",  12.0, 182],
    [-85.0,5.3,  16.0, 13.5, "big",  12.6, 154],
    [-72.0,5.3,   4.0, 13.3, "big",  11.8, 124],
    [-86.0,5.3,  -8.0, 13.5, "big",  12.4, 133],
    [-70.0,5.3, -20.0, 13.4, "airy", 11.8, 183],
    [-85.0,5.3, -32.0, 13.5, "big",  12.4, 119],
    [-72.0,5.3, -44.0, 13.4, "big",  12.0, 184],
    [-86.0,5.3, -56.0, 13.5, "big",  12.4, 134],
    [-71.0,5.3, -68.0, 13.4, "airy", 11.8, 156],
    [-85.0,5.3, -82.0, 13.5, "big",  12.4, 120],
    [-72.0,5.3, -96.0, 13.4, "big",  12.0, 185],
    [-86.0,5.3,-110.0, 13.4, "big",  12.0, 136],
    [-73.0,5.3,-126.0, 13.4, "big",  12.0, 186],
    [-85.0,5.3,-138.0, 13.4, "big",  12.0, 121],
    [-70.0,5.3,-154.0, 13.2, "big",  11.6, 139],
    // North green belt woodland behind Nam Yat & Nam Ming (43/51.jpg!)
    [-46.0,5.3,-152.0, 13.2, "big",  11.4, 122],
    [-18.0,5.3,-154.0, 13.0, "big",  11.0, 123],
    [ 10.0,0.0,-184.0, 14.2, "big",  11.2, 157]
  ];
  for(const [tx,ty,tz,th,kind,spread,sd] of GARDEN_TREES){
    g.broadleaf(tx,ty,tz,th,{kind,spread,base:0.26,seed:sd,stems:sd%3===0?2:1});
  }

  // AUTHENTIC CLIPPED BOXWOOD 3D SHRUB HEDGE ALONG TAI HANG TUNG ROAD RED-BRICK PLANTER (replaces box hedge & spiky leaves in eye-near 71°!)
  const pr=hk.rng(7788);
  for(const pts of THT_HEDGE_SEGS){
    for(let i=0;i<pts.length-1;i++){
      const [x0,z0]=pts[i],[x1,z1]=pts[i+1];
      const steps=Math.max(3,Math.round(Math.hypot(x1-x0,z1-z0)/1.65));
      for(let s=0;s<steps;s++){
        const f=(s+0.5)/steps;
        const hx=x0+(x1-x0)*f, hz=z0+(z1-z0)*f;
        // Uses garden's authentic small-leaved clipped "box" foliage cards seated cleanly on y=0.56 soil!
        g.clump(hx,0.56,hz,"box",1.12+pr()*0.18,{count:3,tint:[0.82,0.92,0.78],seed:Math.round(i*100+s),wide:1.55});
      }
    }
  }
  // Central estate garden planter shrubs, ferns & tropical palms along the green ramp & pump house (21.jpg!)
  for(let z=6;z<=40;z+=3.0){
    g.clump(10.5+(pr()-0.5)*7.5,0.68,z,z%6===0?"white":"grass",0.98+pr()*0.45,{count:3,seed:Math.round(z*7)});
  }
  // Lush green shrub border hugging the mint-green pump house & foreground walkway (21.jpg!)
  for(let x=-3.6;x<=2.4;x+=1.6){
    g.clump(x,0.08,56.2,"big",0.92+pr()*0.25,{count:3,tint:[0.52,0.72,0.42],seed:Math.round(x*31+800),wide:1.3});
  }
  for(let z=-38;z<=72;z+=4.0){
    g.clump(-36.2,5.30,z,"big",1.32,{count:3,tint:[0.56,0.76,0.46],seed:Math.round(z+500),wide:1.35});
    // Tall tropical palm-like tree ferns flanking the multi-level green ramp (seen clearly in 21.jpg!)
    if(z>12&&z<70) g.fern(-31.0,2.35,z,1.50+pr()*0.45,{fronds:8,trunk:1.6+pr()*1.4,seed:Math.round(z+600)});
  }
  // Podium Level 1 planter shrubs
  for(const [px,py,pz,pw,pd] of [
    [-20.0,5.68,132.5,3.2,0.8],[30.8,5.68,125.0,1.2,3.4],[10.0,0.58,26.0,0.9,4.8],[-8.0,0.58,12.0,0.9,4.8]
  ]){
    const steps=Math.max(2,Math.round(Math.max(pw,pd)/1.2));
    for(let i=0;i<steps;i++){
      const f=(i+0.5)/steps-0.5;
      const sx=pw>pd?px+f*pw:px,sz=pd>=pw?pz+f*pd:pz;
      g.clump(sx,py,sz,i%3===0?"white":"grass",0.72,{count:3,seed:i+Math.round(px*3+pz)});
    }
  }
  // DENSE WEST HILLSIDE UNDERSTORY: multi-layer shrubs, clumps & tree ferns completely blanketing the slope behind Nam Shan Chuen Rd (36/43.jpg!)
  for(let z=-150;z<=74;z+=3.8){
    g.clump(-91.2,5.42,z,"big",1.65+pr()*0.55,{count:4,tint:[0.50,0.70,0.40],seed:Math.round(z+900),wide:1.55});
    g.clump(-82.0,5.42,z+1.8,"big",1.85+pr()*0.65,{count:4,tint:[0.46,0.66,0.38],seed:Math.round(z+1100),wide:1.65});
    if(pr()<0.55) g.fern(-88.2,5.42,z+1.0,1.35,{fronds:7,trunk:1.1,seed:Math.round(z+950)});
    if(z%11===0) g.clump(-69.5,5.42,z,"big",1.95,{count:4,tint:[0.48,0.68,0.40],seed:Math.round(z+1300),wide:1.6});
  }
  // Natural organic shrubs tucked cleanly along the south retaining wall foot (REMOVED misaligned floating green-topped wedge!)
  for(const [sx,sz,sc,kind,sd] of [
    [-51.8,155.8,1.25,"big",1201],[-47.4,157.0,0.92,"grass",1202],[-43.2,158.0,1.42,"big",1203],
    [-38.6,159.1,1.05,"white",1204],[-34.2,160.3,1.32,"big",1205],[-29.8,161.4,0.96,"grass",1206],
    [-26.2,162.4,1.20,"big",1207]
  ]){
    g.clump(sx,0.10,sz,kind,sc,{count:3,tint:[0.54,0.74,0.44],seed:sd,wide:1.35});
  }
  g.plant("estate");

  // Carpark rooftop planter greenery (under `body` so `terrain` stays 0/0!)
  const gRoof=window.HK_PROPS.garden({group:body,seed:"nam-shan-carpark-roof"});
  for(const [rx,rz,rh,sd] of [
    [-62.5,100.0,4.2,1],[-62.5,114.0,4.8,2],[-62.5,126.0,3.8,3],[-72.0,98.0,4.5,4],[-82.0,104.0,4.2,5]
  ]){
    gRoof.broadleaf(rx,26.1,rz,rh,{kind:"airy",spread:3.4,base:0.25,seed:sd});
  }
  gRoof.plant("carpark-roof");
};
