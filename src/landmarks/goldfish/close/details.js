// Close exterior ("mapExterior") and single-model viewer share identical Blender sculpted
// meshes (hanging goldfish bags, 3D fantail goldfish, rounded corner balconies, scalloped awnings,
// cantilevered sign trusses), glowing 3-tier aquarium tank interiors, GLSL mosaic weathering & streetscape.
window.goldfishDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,edge,body,base,roof,ground}=kit;
  const {
    pinkTong,pinkTrim,peachWall,creamWall,sageWall,ochreWall,ochreAccent,butterWall,
    blueGreyWall,roseWall,darkConcrete,darkSteel,galvSteel,shutterGrey,
    shopWall,acWhite,tarmac,brickWalk,yellowPaint,whitePaint,
    tankAqua,tankCobalt,tankEmerald,tankViolet,fluoroTube,warmShop,fishOrange,
    bagPlastic,awningMats,shopSpecs,buteShopSpecs,signSpecs,cornerBalconies,nightWindows,atlas
  }=ctx;

  // 1. Instantiate all 5 reproducible Blender 5.2.6 LTS mesh factories (identical in mapExterior & viewer!)
  const bagGeo=window.gfBagCluster(T);
  const fishGeo=window.gfFishCluster(T);
  const cornerGeo=window.gfCornerBalcony(T);
  const awningGeo=window.gfShopAwning(T);
  const bracketGeo=window.gfSignBracket(T);

  const fishGold=mat(0xffaa08,.24,.05,{emissive:0xf28c00,emissiveIntensity:.62});
  const wireWhite=metal(0xdce2e6,.26);
  const tubBlue=mat(0x1680d4,.38,.06);
  const foamWhite=mat(0xe7eaec,.82,.01);
  const binOrange=mat(0xd9531e,.50,.08);
  const signBlue=mat(0x1e5ca8,.48,.10);
  const signRed=mat(0xc42c24,.50,.08);
  const awningFrame=metal(0x3a4046,.30);

  // Night-only accents (toggled ONLY in viewer via setPreviewView("night"); never contains Blender meshes!)
  const nightGroup=new T.Group();
  nightGroup.name="goldfish_night";
  nightGroup.visible=false;
  kit.root.add(nightGroup);

  const glowSignMats=[];
  const tankCanvasMats=[];

  // 2. Metre-calibrated procedural GLSL finishes (Hong Kong mosaic tiles, weathered concrete & tarmac)
  const noiseDecl=`float hkNoise(vec2 p);
  float gfGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;

  // Subtle weathered Mong Kok concrete & tropical rain streaks
  for(const m of [pinkTong,peachWall,creamWall,darkConcrete]){
    hk.shader(m,"gf-concrete",`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float grit=gfGrain(q*42.)*.13+gfGrain(q*11.)*.07;
      float streak=(.5+gfGrain(q*vec2(4.8,.38)))*.11;
      float floorBand=exp(-abs(fract((hkPos.y-.7)/3.05)-.5)*14.)*.06;
      outgoingLight*=1.+grit-streak-floorBand;
    `,{},noiseDecl);
  }
  // Classic Hong Kong small square glazed mosaic tile walls (sage, ochre, butter, blue-grey, rose tenements)
  for(const m of [sageWall,ochreWall,butterWall,blueGreyWall,roseWall]){
    hk.shader(m,"gf-mosaic",`
      vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 p=n.y>.65?hkPos.xz:vec2(n.x>n.z?hkPos.z:hkPos.x,hkPos.y);
      vec2 tile=p/.09;
      vec2 d=min(fract(tile),1.-fract(tile));
      float grout=1.-smoothstep(.04,.11,min(d.x,d.y));
      float shade=hkNoise(floor(tile))*.11-.055;
      float rain=(.5+gfGrain(p*vec2(3.6,.35)))*.09;
      outgoingLight*=1.+shade-grout*.16-rain;
    `,{},noiseDecl);
  }
  hk.shader(tarmac,"gf-tarmac",`
    vec2 q=hkPos.xz;
    float agg=gfGrain(q*38.)*.16+gfGrain(q*1.8)*.09;
    float track=exp(-pow(abs(abs(q.x)-2.1)*1.2,2.))*.07;
    outgoingLight*=.96+agg-track;
  `,{},noiseDecl);
  // Classic Hong Kong striped retractable awning fabric (blue/white, teal/white, red/white, yellow/white)
  for(const am of awningMats){
    hk.shader(am,"gf-awning-stripe",`
      float stripe=smoothstep(.0,.12,sin((hkPos.z+hkPos.x*.05)*19.5));
      outgoingLight=mix(outgoingLight,mix(outgoingLight,vec3(.92,.95,.97),.68),stripe*.62);
    `);
  }
  // Glossy polyethylene Fresnel sheen & subtle water-meniscus tint on sculpted goldfish bags!
  hk.shader(bagPlastic,"gf-bag-sheen",`
    vec3 bn=normalize(normal);
    float rim=pow(1.-abs(bn.z),2.2);
    float sheen=smoothstep(.55,.95,abs(bn.x+bn.y*.6));
    outgoingLight+=vec3(.55,.82,.98)*(.45*rim+.28*sheen);
    diffuseColor.a=clamp(.26+.52*rim+.16*sheen,.24,.82);
  `);

  // 3. Procedural canvas-painted 3-tier glowing aquarium tank wall textures (4 vivid Goldfish Market themes!)
  function makeTankTexture(theme){
    const palettes=[
      {top:"#19d8f5",mid:"#0a8fd4",bot:"#07477a",tube:"#e6fcff",fish:["#ff6b1a","#ff9824","#ffffff","#ff4314"]},
      {top:"#3399ff",mid:"#1055c9",bot:"#092b70",tube:"#dceeff",fish:["#ff5518","#ffcc28","#ff3322","#f7f7f7"]},
      {top:"#2ce3a8",mid:"#0f9c73",bot:"#0a4d3c",tube:"#e4fff4",fish:["#ff8822","#ff5522","#ffee44","#77e8ff"]},
      {top:"#a97aff",mid:"#5746cc",bot:"#241d69",tube:"#f3e8ff",fish:["#ff6e30","#ffaa33","#ff4488","#66e5ff"]}
    ];
    const pal=palettes[theme%4];
    const r=hk.rng(9101+theme*317);
    const tex=hk.canvas(512,512,(c,W,H)=>{
      c.fillStyle="#182026";
      c.fillRect(0,0,W,H);
      const rows=3,cols=3,pad=10;
      const cellW=(W-pad*(cols+1))/cols,cellH=(H-pad*(rows+1))/rows;
      for(let ry=0;ry<rows;ry++){
        for(let cx=0;cx<cols;cx++){
          const x=pad+cx*(cellW+pad),y=pad+ry*(cellH+pad);
          // Luminous water gradient
          const g=c.createLinearGradient(x,y,x,y+cellH);
          g.addColorStop(0,pal.top);g.addColorStop(0.55,pal.mid);g.addColorStop(1,pal.bot);
          c.fillStyle=g;c.fillRect(x,y,cellW,cellH);
          // Overhead LED/fluorescent tank light glow strip & caustic shimmer
          c.fillStyle=pal.tube;c.fillRect(x+4,y+2,cellW-8,8);
          c.fillStyle="rgba(255,255,255,0.22)";
          for(let k=0;k<5;k++) c.fillRect(x+8+r()*(cellW-36),y+14+k*4,22+r()*18,2);
          // Gravel & aquatic stem plants (水草) along tank floor
          c.fillStyle="rgba(20,38,34,0.55)";c.fillRect(x,y+cellH-16,cellW,16);
          for(let pl=0;pl<5;pl++){
            const px=x+12+r()*(cellW-24),ph=24+r()*46;
            c.strokeStyle=theme===2?"#3ee878":"#29a664";c.lineWidth=3;
            c.beginPath();c.moveTo(px,y+cellH-12);
            c.quadraticCurveTo(px+(r()-.5)*16,y+cellH-ph*.5,px+(r()-.5)*14,y+cellH-ph);
            c.stroke();
          }
          // Rising oxygen bubble streams
          c.fillStyle="rgba(220,250,255,0.55)";
          const bx=x+16+r()*(cellW-32);
          for(let b=0;b<9;b++){
            c.beginPath();c.arc(bx+(r()-.5)*5,y+22+b*13,1.5+r()*2.2,0,pi*2);c.fill();
          }
          // Swimming vibrant goldfish & tropical fish silhouettes inside tank!
          const nf=5+Math.floor(r()*5);
          for(let fi=0;fi<nf;fi++){
            const fx=x+18+r()*(cellW-36),fy=y+26+r()*(cellH-50);
            const fsz=5+r()*6,dir=r()>.5?1:-1;
            c.fillStyle=pal.fish[Math.floor(r()*pal.fish.length)];
            c.beginPath();c.ellipse(fx,fy,fsz*1.25,fsz*.78,0,0,pi*2);c.fill();
            // Flowing fantail
            c.beginPath();c.moveTo(fx-dir*fsz*1.0,fy);
            c.lineTo(fx-dir*fsz*2.1,fy-fsz*.85);c.lineTo(fx-dir*fsz*2.1,fy+fsz*.85);
            c.closePath();c.fill();
          }
          // Handwritten HK price tag sticker on top corner of glass tank
          c.fillStyle="rgba(255,250,238,0.88)";c.fillRect(x+cellW-42,y+12,36,20);
          c.fillStyle="#cc2218";c.font="bold 13px sans-serif";c.textAlign="center";
          c.fillText("$"+(18+((ry*3+cx+theme)%5)*10),x+cellW-24,y+26);
          // Crisp glass reflection diagonal highlight
          c.strokeStyle="rgba(255,255,255,0.18)";c.lineWidth=6;
          c.beginPath();c.moveTo(x+10,y+cellH-8);c.lineTo(x+cellW*0.42,y+10);c.stroke();
        }
      }
    });
    const m=new T.MeshStandardMaterial({
      map:tex,emissiveMap:tex,emissive:new T.Color(0xffffff),emissiveIntensity:0.86,
      roughness:0.22,metalness:0.06
    });
    tankCanvasMats.push(m);
    return m;
  }
  const tankMats=[0,1,2,3].map(makeTankTexture);

  // Helper: mount a canvas-painted textured box panel on an edge e
  function signPanel(parent,e,u,y,t,w,h,dep,paint,opts={}){
    const cw=opts.cw||512,ch=opts.ch||Math.max(128,Math.round(cw*h/w));
    const tex=hk.canvas(cw,ch,paint);
    const m=new T.MeshStandardMaterial({
      map:tex,
      roughness:opts.rough??0.44,
      metalness:opts.metal??0.06,
      emissive:opts.glow?new T.Color(0xffffff):new T.Color(0x000000),
      emissiveMap:opts.glow?tex:null,
      emissiveIntensity:opts.glow?(opts.emissiveIntensity??0.32):0
    });
    if(opts.glow) glowSignMats.push({m,day:opts.emissiveIntensity??0.32,night:opts.nightIntensity??1.25});
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,dep),m);
    mesh.position.set(...e.pt(u,y,t));
    mesh.rotation.y=e.r+(opts.rotY||0);
    parent.add(mesh);
    return mesh;
  }

  // 4. Attach Blender Sculpted Rounded Corner Balconies (49 Bute St × 4 + Ming Fat Mansion × 9 = 13 instances!)
  for(const b of cornerBalconies){
    emit(body,b.mat,cornerGeo,b.cx,b.y,b.cz,1,b.sy||1,1,b.r);
  }

  // 5. Build Detailed Open Recessed Goldfish Market Aquarium Shopfronts (14 shops across West & East rows!)
  const fasciaThemes=[
    {bg:"#f6f8fa",border:"#1c5d99",title:"#c8241c",sub:"#1c5d99",wave:"#27a5d8"},
    {bg:"#0f6b82",border:"#8ae5f5",title:"#ffffff",sub:"#bdf7ff",wave:"#34c7d8"},
    {bg:"#ece84b",border:"#177a42",title:"#c61c18",sub:"#0f3b70",wave:"#1e9e58"},
    {bg:"#16468c",border:"#73c5ff",title:"#fff6d6",sub:"#8ce2ff",wave:"#248ae6"},
  ];

  shopSpecs.forEach((sp,idx)=>{
    const {e,uCenter,bayW,clearW,dep,openH,gfH,theme,awning,name,en,addr,hasStairLeft}=sp;
    const tMat=tankMats[theme%4];
    const tMatSide=tankMats[(theme+1)%4];
    const ft=fasciaThemes[idx%fasciaThemes.length];

    // If 175A Tung Choi Street: add the real narrow Hong Kong staircase entrance portal of 49 Bute St on left!
    // Verified from 15_goldfish_shop_2017.jpg ("通菜街 175A" & "弼街49號 業主立案法團")!
    let shopU=uCenter,shopW=clearW;
    if(hasStairLeft){
      const stW=1.18,stU=uCenter-clearW/2+stW/2;
      shopU=uCenter+stW/2;
      shopW=clearW-stW-0.14;
      // Recessed staircase metal gate & interior lobby wall
      e.panel(base,darkSteel,stU,1.25,-0.32,stW-0.12,2.40,0.08);
      for(let g=-3;g<=3;g++) e.panel(base,galvSteel,stU+g*0.14,1.25,-0.25,0.03,2.32,0.04);
      e.panel(base,pinkTrim,stU+stW/2+0.05,gfH/2,-0.45,0.16,gfH,0.95);
      signPanel(base,e,stU,2.56,-0.14,stW-0.16,0.44,0.04,(c,W,H)=>{
        c.fillStyle="#e2e4e0";c.fillRect(0,0,W,H);
        c.strokeStyle="#38443d";c.lineWidth=8;c.strokeRect(6,6,W-12,H-12);
        c.fillStyle="#1e3828";c.textAlign="center";
        c.font="bold 44px serif";c.fillText("弼街49號",W/2,H*0.42);
        c.font="bold 34px serif";c.fillText("業主立案法團",W/2,H*0.80);
      },{cw:256,ch:112});
      // Proud red-bordered white enamel plate "通菜街 175A" cleanly clear of shutter/lintel (verified 15_goldfish_shop_2017.jpg!)
      signPanel(base,e,stU,2.98,0.06,0.82,0.24,0.04,(c,W,H)=>{
        c.fillStyle="#ffffff";c.fillRect(0,0,W,H);
        c.strokeStyle="#992018";c.lineWidth=8;c.strokeRect(4,4,W-8,H-8);
        c.fillStyle="#992018";c.font="bold 42px sans-serif";c.textAlign="center";c.textBaseline="middle";
        c.fillText("通菜街 175A",W/2,H*0.54,W*0.86);
      },{cw:256,ch:80});
    }

    // A. Glowing 3-Tier Stacked Interior Aquarium Tank Walls (back wall + both inner side walls!)
    const backTankMesh=new T.Mesh(new T.BoxGeometry(shopW-0.28,2.24,0.34),tMat);
    backTankMesh.position.set(...e.pt(shopU,1.52,-dep+0.26));
    backTankMesh.rotation.y=e.r;
    base.add(backTankMesh);
    // Black steel tank stand legs & horizontal frame rails below/around back tanks
    e.panel(base,darkSteel,shopU,0.28,-dep+0.30,shopW-0.24,0.40,0.42);
    e.panel(base,darkSteel,shopU,2.68,-dep+0.30,shopW-0.24,0.10,0.42);

    for(const s of [-1,1]){
      const sideMesh=new T.Mesh(new T.BoxGeometry(dep-1.05,2.08,0.28),tMatSide);
      sideMesh.position.set(...e.pt(shopU+s*(shopW/2-0.22),1.48,-dep*0.54));
      sideMesh.rotation.y=e.r+s*pi/2;
      base.add(sideMesh);
      e.panel(base,darkSteel,shopU+s*(shopW/2-0.22),0.30,-dep*0.54,0.34,0.42,dep-1.0);
    }
    // Overhead shop ceiling fluorescent light tubes (casting vivid bright glow inside the shopfront!)
    e.panel(base,fluoroTube,shopU,openH-0.24,-0.32,shopW-0.36,0.07,0.11);
    e.panel(base,fluoroTube,shopU,openH-0.24,-1.85,shopW-0.50,0.07,0.11);

    // B. Iconic Goldfish Market Welded Wire-Mesh Racks + SCULPTED 3D BLENDER HANGING GOLDFISH BAGS & GOLDFISH!
    // Flanking left & right of the open central customer doorway (leaving >= 1.75 m clear center entrance!)
    const rackW=Math.min(1.16,(shopW-1.68)/2);
    if(rackW>0.54){
      for(const s of [-1,1]){
        const ru=shopU+s*(shopW/2-rackW/2-0.06);
        const rt=0.06;
        // Welded white wire-mesh grid frame (outer perimeter bars + cross wires)
        e.panel(base,wireWhite,ru,2.24,rt-0.02,rackW,0.035,0.035);
        e.panel(base,wireWhite,ru,0.52,rt-0.02,rackW,0.035,0.035);
        for(const k of [-1,1]) e.panel(base,wireWhite,ru+k*(rackW/2),1.38,rt-0.02,0.035,1.76,0.035);
        for(let gy=0.84;gy<=2.05;gy+=0.38) e.panel(base,wireWhite,ru,gy,rt-0.02,rackW,0.016,0.016);
        for(let gx=-rackW/2+0.22;gx<rackW/2-0.12;gx+=0.28) e.panel(base,wireWhite,ru+gx,1.38,rt-0.02,0.016,1.72,0.016);

        // Attach 4 vertical tiers × (1 or 2 horizontal columns) of Blender gfBagCluster + gfFishCluster!
        const cols=rackW>=1.08?2:1;
        const colSpan=cols===2?0.56:0;
        for(let row=0;row<4;row++){
          const yHook=2.14-row*0.36;
          for(let col=0;col<cols;col++){
            const bu=ru+(cols===2?(col-0.5)*colSpan:0);
            const pt=e.pt(bu,yHook,rt);
            emit(base,bagPlastic,bagGeo,pt[0],pt[1],pt[2],1,1,1,e.r);
            const fMat=((idx+row+col)%3===0)?fishGold:fishOrange;
            emit(base,fMat,fishGeo,pt[0],pt[1],pt[2],1,1,1,e.r);
          }
        }
      }
      // Small blue aerated fish tub or white styrofoam transport box neatly at base of left rack
      const tubU=shopU-(shopW/2-0.36);
      const tubP=e.pt(tubU,0.28,0.28);
      if(idx%2===0){
        tube(base,tubBlue,tubP[0],tubP[1],tubP[2],0.24,0.26,0.27,12);
        tube(base,tankAqua,tubP[0],tubP[1]+0.11,tubP[2],0.23,0.03,0.23,12);
      }else{
        e.panel(base,foamWhite,tubU,0.32,0.28,0.48,0.32,0.36);
      }
    }

    // C. Shopfront Horizontal Fascia Signboard (culturally authentic HK Goldfish Market typography — zero edge clip!)
    signPanel(base,e,shopU,gfH-0.28,0.16,shopW+0.12,0.72,0.12,(c,W,H)=>{
      c.fillStyle=ft.bg;c.fillRect(0,0,W,H);
      c.strokeStyle=ft.border;c.lineWidth=10;c.strokeRect(5,5,W-10,H-10);
      // Decorative aquatic wave stripe along bottom
      c.strokeStyle=ft.wave;c.lineWidth=6;
      c.beginPath();
      for(let x=14;x<=W-14;x+=12){
        const yy=H*0.86+Math.sin(x*0.045)*5;
        if(x===14)c.moveTo(x,yy);else c.lineTo(x,yy);
      }
      c.stroke();
      // Stylized goldfish badge on left
      c.fillStyle=ft.title;
      c.beginPath();c.ellipse(54,H*0.42,20,12,0,0,pi*2);c.fill();
      c.beginPath();c.moveTo(35,H*0.42);c.lineTo(20,H*0.28);c.lineTo(20,H*0.56);c.closePath();c.fill();
      // Crisp Traditional Chinese shop title + English + authentic address (bounded with maxWidth!)
      c.fillStyle=ft.title;c.textAlign="center";c.textBaseline="middle";
      c.font="bold 66px serif";c.fillText(name,W*0.54,H*0.37,W*0.76);
      c.fillStyle=ft.sub;c.font="bold 22px sans-serif";c.fillText(en+" · "+addr,W*0.52,H*0.71,W*0.86);
    },{cw:512,ch:144,glow:true,emissiveIntensity:0.24,nightIntensity:1.10});

    // D. Blender Sculpted Corrugated/Scalloped Retractable Shop Awning (gfShopAwning × 14!)
    const aMat=awningMats[awning%awningMats.length];
    const awnP=e.pt(shopU,openH+0.14,0.02);
    const awnScaleX=Math.max(0.75,Math.min(1.22,(shopW+0.10)/4.10));
    emit(base,aMat,awningGeo,awnP[0],awnP[1],awnP[2],awnScaleX,1.0,1.0,e.r);
    // Subtle underside light strip illuminating the hanging goldfish bags!
    e.panel(base,fluoroTube,shopU,openH-0.14,0.52,shopW-0.5,0.05,0.08);
  });

  // 5b. Detailed Recessed Ground-Floor Shopfronts along Bute Street (45-49 Bute St & Ming Fat Mansion!)
  const buteThemes=[
    {bg:"#2a1c14",border:"#e8c26a",title:"#f7d97e",sub:"#f2e6cf"},
    {bg:"#c63522",border:"#ffe484",title:"#fff6d2",sub:"#ffd270"},
    {bg:"#f6f2e8",border:"#1c5d48",title:"#b8281c",sub:"#1c5d48"},
    {bg:"#13497d",border:"#7ad2ff",title:"#ffffff",sub:"#a8e6ff"},
  ];
  const buteGlass=mat(0x1f3644,.22,.12,{transparent:true,opacity:0.42,depthWrite:false});
  buteShopSpecs.forEach((bs,idx)=>{
    const {e,uc,w,gfH,dep,name,en,theme}=bs;
    const bt=buteThemes[theme%buteThemes.length];
    // Warm recessed shop interior wall + display counter shelves + ceiling fluorescent light!
    e.panel(base,warmShop,uc,1.45,-dep+0.10,w-0.14,2.45,0.12);
    e.panel(base,darkSteel,uc,0.88,-dep+0.26,w-0.36,0.08,0.34);
    e.panel(base,darkSteel,uc,1.52,-dep+0.26,w-0.36,0.08,0.34);
    e.panel(base,fluoroTube,uc,2.62,-dep*0.48,w-0.42,0.06,0.10);
    // Framed glass storefront with dark steel mullions, stallriser plinth & recessed open/glazed center doorway!
    const doorW=1.08,winW=(w-doorW-0.24)/2;
    for(const s of [-1,1]){
      const wu=uc+s*(doorW/2+winW/2+0.04);
      e.panel(base,darkSteel,wu,0.34,-0.16,winW,0.52,0.10);
      e.panel(base,buteGlass,wu,1.62,-0.16,winW-0.08,2.04,0.04);
      e.panel(base,darkSteel,wu,2.66,-0.16,winW+0.06,0.08,0.10);
      for(const k of [-1,1]) e.panel(base,darkSteel,wu+k*(winW/2),1.42,-0.16,0.07,2.60,0.10);
    }
    // Recessed center double-leaf glass entrance door with horizontal stainless handle bars
    e.panel(base,buteGlass,uc,1.32,-0.52,doorW,2.36,0.04);
    e.panel(base,darkSteel,uc,2.52,-0.52,doorW+0.12,0.10,0.10);
    e.panel(base,darkSteel,uc,1.32,-0.50,0.05,2.36,0.08);
    e.panel(base,galvSteel,uc-0.14,1.12,-0.46,0.03,0.46,0.06);
    e.panel(base,galvSteel,uc+0.14,1.12,-0.46,0.03,0.46,0.06);
    e.panel(base,shutterGrey,uc,2.84,-0.12,w,0.24,0.22);
    // Original Hong Kong Bute Street fascia signboard above doorway!
    signPanel(base,e,uc,gfH-0.34,0.14,w+0.10,0.62,0.10,(c,W,H)=>{
      c.fillStyle=bt.bg;c.fillRect(0,0,W,H);
      c.strokeStyle=bt.border;c.lineWidth=10;c.strokeRect(5,5,W-10,H-10);
      c.fillStyle=bt.title;c.textAlign="center";c.textBaseline="middle";
      c.font="bold 62px serif";c.fillText(name,W/2,H*0.38,W*0.86);
      c.fillStyle=bt.sub;c.font="bold 24px sans-serif";c.fillText(en,W/2,H*0.74,W*0.86);
    },{cw:512,ch:136,glow:true,emissiveIntensity:0.24,nightIntensity:1.10});
  });

  // 6. Projecting Hong Kong Aquarium Shop Signs on Sculpted Blender Steel Bracket Trusses (gfSignBracket!)
  // Add a few extra classic projecting signs along Tung Choi St so the street canyon feels vibrantly Mong Kok
  const extraSigns=[
    {e:edge([-9.00,22.40],[-9.00,6.52]),u:-4.2,y:5.6,title:"Z-ONE",sub:"HAIR SALON",theme:3,proj:2.2},
    {e:edge([-9.00,22.40],[-9.00,6.52]),u:3.6,y:6.5,title:"恆輝水族",sub:"HANG FAI AQUA",theme:1,proj:2.2},
    {e:edge([-9.05,-6.81],[-9.05,-25.11]),u:-4.5,y:5.8,title:"香港冰室",sub:"HONG KONG CAFE",theme:3,proj:2.2},
    {e:edge([8.94,-12.48],[8.94,-2.59]),u:-2.2,y:5.5,title:"三英大藥行",sub:"SAM YING MEDICINE",theme:1,proj:2.2},
  ];
  const allSigns=[...signSpecs,...extraSigns];

  const signPalettes=[
    {bg:"#0b4e8c",rim:"#5be0ff",fg:"#ffffff",accent:"#ffdd44"},
    {bg:"#f4f7f5",rim:"#1b7a4a",fg:"#c6221c",accent:"#125a34"},
    {bg:"#136e6c",rim:"#8affdc",fg:"#fff28a",accent:"#ffffff"},
    {bg:"#8f1f2c",rim:"#ff9a52",fg:"#fff8de",accent:"#6be8ff"},
  ];

  allSigns.forEach((sg,i)=>{
    const {e,u,y,title,sub,theme,bldgPlaque}=sg;
    const sp=signPalettes[theme%signPalettes.length];
    // Attach Blender sculpted cantilevered truss bracket (projects along +t out over the sidewalk!)
    const bp=e.pt(u,y,0.0);
    emit(base,darkSteel,bracketGeo,bp[0],bp[1],bp[2],1,1,1,e.r);

    // Double-sided projecting glowing Hong Kong signboard mounted squarely inside the truss frame (d = 0.36..2.12 m)
    const tex=hk.canvas(384,192,(c,W,H)=>{
      c.fillStyle=sp.bg;c.fillRect(0,0,W,H);
      c.strokeStyle=sp.rim;c.lineWidth=12;c.strokeRect(8,8,W-16,H-16);
      c.strokeStyle=sp.accent;c.lineWidth=3;c.strokeRect(18,18,W-36,H-36);
      c.fillStyle=sp.fg;c.textAlign="center";c.textBaseline="middle";
      c.font="bold 64px serif";c.fillText(title,W/2,H*0.40,W*0.84);
      c.fillStyle=sp.accent;c.font="bold 24px sans-serif";c.fillText(sub,W/2,H*0.76,W*0.84);
    });
    const sm=new T.MeshStandardMaterial({
      map:tex,emissive:new T.Color(0xffffff),emissiveMap:tex,emissiveIntensity:0.36,roughness:0.35,metalness:0.08
    });
    glowSignMats.push({m:sm,day:0.36,night:1.45});
    const board=new T.Mesh(new T.BoxGeometry(0.14,0.82,1.72),sm);
    board.position.set(...e.pt(u,y,1.24));
    board.rotation.y=e.r;
    base.add(board);

    // Optional permanent residential building nameplate mounted cleanly clear of fascia/cornice!
    if(bldgPlaque){
      signPanel(body,e,u,4.48,0.28,3.20,0.48,0.06,(c,W,H)=>{
        c.fillStyle="#24303a";c.fillRect(0,0,W,H);
        c.strokeStyle="#c9b47a";c.lineWidth=8;c.strokeRect(5,5,W-10,H-10);
        c.fillStyle="#f2e4ba";c.font="bold 34px serif";c.textAlign="center";c.textBaseline="middle";
        c.fillText(bldgPlaque,W/2,H*0.52,W*0.88);
      },{cw:512,ch:96});
    }
  });

  // 7. Verified Permanent Hong Kong Street Signs, Road Markings & Street Furniture!
  // A. Iconic double-post Hong Kong street sign at NW corner (29_bute_173_sign_2012.jpg):
  //    "Tung Choi Street / 93-173  通菜街  175A-229"
  //    Angled along the corner so left chevron points south (93-173) & right chevron points north (175A-229)!
  {
    const sx=-6.42,sz=25.55;
    const signEdge=edge([sx-0.28,sz+0.56],[sx+0.28,sz-0.56]); // faces ESE across Bute St × Tung Choi St corner
    const pL=signEdge.pt(-0.36,1.38,0),pR=signEdge.pt(0.36,1.38,0);
    tube(ground,galvSteel,pL[0],pL[1],pL[2],0.042,2.76,0.042,10);
    tube(ground,galvSteel,pR[0],pR[1],pR[2],0.042,2.76,0.042,10);
    signPanel(ground,signEdge,0,2.52,0.03,1.42,0.46,0.05,(c,W,H)=>{
      c.fillStyle="#181c20";c.fillRect(0,0,W,H);
      // Classic HK white double-chevron arrow shape
      c.fillStyle="#f3f5f6";
      c.beginPath();
      c.moveTo(42,10);c.lineTo(W-42,10);c.lineTo(W-8,H/2);
      c.lineTo(W-42,H-10);c.lineTo(42,H-10);c.lineTo(8,H/2);c.closePath();c.fill();
      c.fillStyle="#181c20";c.textAlign="center";c.textBaseline="middle";
      c.font="bold 42px sans-serif";c.fillText("Tung Choi Street",W/2,H*0.29,W*0.74);
      c.font="bold 54px sans-serif";c.fillText("通 菜 街",W*0.49,H*0.70);
      c.font="bold 24px sans-serif";
      c.fillText("93-173",82,H*0.70,84);
      c.fillText("175A-229",W-88,H*0.70,104);
    },{cw:512,ch:176});
  }

  // B. Wall-mounted HK enamel street plaques ("Bute Street 弼街 49-45" & "51-55", verified 16_bute_corner_2018.jpg!)
  {
    const e49=edge([-12.5,25.08],[-11.2,25.08]);
    signPanel(base,e49,0,3.26,0.12,0.74,0.34,0.03,(c,W,H)=>{
      c.fillStyle="#f4f6f7";c.fillRect(0,0,W,H);
      c.strokeStyle="#181c20";c.lineWidth=10;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle="#181c20";c.textAlign="center";
      c.font="bold 42px sans-serif";c.fillText("Bute Street",W/2,H*0.40);
      c.font="bold 48px serif";c.fillText("弼 街  49-45",W/2,H*0.80);
    },{cw:256,ch:120});
    const e51=edge([11.3,25.12],[12.6,25.12]);
    signPanel(base,e51,0,3.30,0.12,0.74,0.34,0.03,(c,W,H)=>{
      c.fillStyle="#f4f6f7";c.fillRect(0,0,W,H);
      c.strokeStyle="#181c20";c.lineWidth=10;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle="#181c20";c.textAlign="center";
      c.font="bold 42px sans-serif";c.fillText("Bute Street",W/2,H*0.40);
      c.font="bold 48px serif";c.fillText("弼 街  51-55",W/2,H*0.80);
    },{cw:256,ch:120});
  }

  // C. Tubular Hong Kong pedestrian kerb guardrails at Bute St × Tung Choi St corners + traffic signs & orange bins
  function guardrail(x0,z0,x1,z1){
    const len=Math.hypot(x1-x0,z1-z0),n=Math.max(2,Math.round(len/1.35));
    for(let i=0;i<=n;i++){
      const px=x0+(x1-x0)*i/n,pz=z0+(z1-z0)*i/n;
      tube(ground,galvSteel,px,0.58,pz,0.026,1.02,0.026,8);
    }
    beam(ground,galvSteel,[x0,1.04,z0],[x1,1.04,z1],0.042);
    beam(ground,galvSteel,[x0,0.62,z0],[x1,0.62,z1],0.028);
  }
  // West & East corner pedestrian rails along kerb
  guardrail(-6.05,24.6,-6.05,27.8);
  guardrail(-6.05,27.8,-14.2,27.8);
  guardrail(6.05,24.6,6.05,27.8);
  guardrail(6.05,27.8,14.5,27.8);

  // Blue one-way arrow poles & orange HK litter bins (verified 04_tc_2025.jpg & 16_bute_corner_2018.jpg!)
  for(const [tx,tz] of [[-6.10,23.2],[6.10,23.2]]){
    tube(ground,galvSteel,tx,1.30,tz,0.034,2.55,0.034,8);
    box(ground,signBlue,tx,2.40,tz,0.34,0.46,0.05);
    box(ground,whitePaint,tx,2.40,tz+0.03,0.08,0.28,0.02);
  }
  for(const [bx,bz] of [[-6.45,22.2],[6.45,12.8],[-6.45,-4.8]]){
    tube(ground,binOrange,bx,0.56,bz,0.22,0.88,0.24,10);
    tube(ground,darkSteel,bx,0.96,bz,0.20,0.14,0.20,10);
  }

  // Yellow tactile paving strips at Bute St corner crosswalk
  box(ground,yellowPaint,-7.4,0.145,27.2,2.4,0.015,0.55);
  box(ground,yellowPaint,7.4,0.145,27.2,2.4,0.015,0.55);

  // Road markings on Tung Choi St asphalt ("30" speed roundel + northbound arrow + "望右 LOOK RIGHT")
  {
    const mkTex=hk.canvas(256,512,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      c.strokeStyle="#e5e9eb";c.fillStyle="#e5e9eb";
      // "30" road circle
      c.lineWidth=16;c.beginPath();c.ellipse(W/2,H*0.72,78,108,0,0,pi*2);c.stroke();
      c.font="bold 116px sans-serif";c.textAlign="center";c.textBaseline="middle";
      c.fillText("30",W/2,H*0.73);
      // Northbound arrow above
      c.beginPath();c.moveTo(W/2,36);c.lineTo(W/2-46,118);c.lineTo(W/2-18,118);
      c.lineTo(W/2-18,225);c.lineTo(W/2+18,225);c.lineTo(W/2+18,118);
      c.lineTo(W/2+46,118);c.closePath();c.fill();
    });
    const mkMat=new T.MeshBasicMaterial({map:mkTex,transparent:true,opacity:0.86,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
    const mk=new T.Mesh(new T.PlaneGeometry(3.2,6.4).rotateX(-pi/2),mkMat);
    mk.position.set(0,0.016,16.5);
    ground.add(mk);
  }

  // D. Hong Kong Street Lamps (6 tall galvanized lamp posts positioned clear of shopfronts!)
  const lampHeads=[];
  const lampPositions=[[-6.12,22.8],[-6.12,4.2],[-6.12,-12.5],[6.12,22.8],[6.12,3.8],[6.12,-12.5]];
  // Soft radial light-pool texture for photorealistic Mong Kok night pools (zero hard geometric cones!)
  const poolTex=hk.canvas(128,128,(c,W,H)=>{
    const g=c.createRadialGradient(W/2,H/2,0,W/2,H/2,W/2);
    g.addColorStop(0,"rgba(255,214,132,0.52)");
    g.addColorStop(0.45,"rgba(255,196,104,0.20)");
    g.addColorStop(1,"rgba(255,180,80,0)");
    c.fillStyle=g;c.fillRect(0,0,W,H);
  });
  const poolMat=new T.MeshBasicMaterial({map:poolTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
  const aquaPoolTex=hk.canvas(128,128,(c,W,H)=>{
    const g=c.createRadialGradient(W/2,H/2,0,W/2,H/2,W/2);
    g.addColorStop(0,"rgba(48,220,255,0.48)");
    g.addColorStop(0.50,"rgba(28,175,235,0.18)");
    g.addColorStop(1,"rgba(20,140,220,0)");
    c.fillStyle=g;c.fillRect(0,0,W,H);
  });
  const aquaPoolMat=new T.MeshBasicMaterial({map:aquaPoolTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
  const poolGeo=new T.PlaneGeometry(1,1).rotateX(-pi/2);

  for(const [lx,lz] of lampPositions){
    const dir=lx<0?1:-1;
    tube(ground,galvSteel,lx,3.45,lz,0.072,6.85,0.046,10);
    beam(ground,galvSteel,[lx,6.75,lz],[lx+dir*1.45,7.08,lz],0.044);
    box(ground,darkSteel,lx+dir*1.55,7.06,lz,0.52,0.12,0.24);
    const bulbMat=mat(0xfff1cc,.2,0,{emissive:0xffcc66,emissiveIntensity:0.35});
    const bulb=new T.Mesh(new T.BoxGeometry(0.42,0.06,0.18),bulbMat);
    bulb.position.set(lx+dir*1.55,6.98,lz);
    ground.add(bulb);
    lampHeads.push(bulbMat);
    // Soft warm pool cast on the asphalt road at night + soft bulb halo
    const pool=new T.Mesh(poolGeo,poolMat);
    pool.scale.set(6.8,1,6.8);
    pool.position.set(lx+dir*2.0,0.024,lz);
    nightGroup.add(pool);
  }
  // Luminous aqua sidewalk reflection pools outside the aquarium shops at night!
  for(let zz=-20;zz<=20;zz+=5.2){
    for(const sx of [-7.6,7.6]){
      const ap=new T.Mesh(poolGeo,aquaPoolMat);
      ap.scale.set(3.2,1,5.2);
      ap.position.set(sx,0.155,zz);
      nightGroup.add(ap);
    }
  }

  // Warm lit residential apartment windows visible in "night" view
  const nightWinMat=new T.MeshBasicMaterial({color:0xffdf9e,transparent:true,opacity:0.86,depthWrite:false});
  for(const nw of nightWindows){
    const m=new T.Mesh(new T.PlaneGeometry(nw.w,nw.h),nightWinMat);
    m.position.set(...nw.e.pt(nw.uc,nw.yc,nw.t));
    m.rotation.y=nw.e.r;
    nightGroup.add(m);
  }

  // Subtle ambient contact shadows along sidewalk kerbs & shop thresholds
  for(let zz=-22;zz<=24;zz+=6){
    hk.contact(ground,-8.6,0.145,zz,1.4,5.8,0.28);
    hk.contact(ground,8.6,0.145,zz,1.4,5.8,0.28);
  }

  return {
    setNight(isNight){
      nightGroup.visible=!atlas&&isNight;
      fishGold.emissiveIntensity=isNight?1.10:0.62;
      for(const s of glowSignMats) s.m.emissiveIntensity=isNight?s.night:s.day;
      for(const m of tankCanvasMats) m.emissiveIntensity=isNight?1.65:0.86;
      for(const l of lampHeads) l.emissiveIntensity=isNight?2.4:0.35;
    }
  };
};
