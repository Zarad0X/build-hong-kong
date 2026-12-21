// Close-detail assembly for 伯大尼修院 · Béthanie (loaded ONLY in mapExterior & viewer).
// Mounts all 6 Blender 5.2.6 LTS sculpted geometries directly via InstancedMesh (identical counts
// in mapExterior & viewer, ZERO distant leakage) plus metre-calibrated GLSL roughcast stucco,
// granite rubble/ashlar, encaustic star veranda tiles, checkerboard plaza, and vector heritage signage.
window.bethanieDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,box,tube,beam,face,edge,body,base,roof,ground}=kit;
  const {
    stucco,stuccoShade,trim,granitePlinth,graniteAshlar,verandaTile,darkCharcoal,
    teakWood,terracottaCap,slateRoof,pavePlaza,paveBrick,checkerPlaza,lawnMat,
    winGlass,stainedGlass,innerDark,bronzeDark,warmGlow,nightLights,
    Y,MX,X0,X1,Z0,Z1
  }=ctx;

  // --- 1. Metre-Calibrated World-Space GLSL Surface Finishes (works on Blender, face(), & box()!) ---
  const noise=`float hkNoise(vec2 p);
  float btGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;

  // Roughcast cream-white lime stucco (distinctive pebbled plaster visible in M0103 09, 10, 16, 17, 27)
  for(const m of [stucco,stuccoShade,trim]){
    hk.shader(m,"bt-roughcast",`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float pebble=btGrain(q*62.)*.11+btGrain(q*19.)*.06;
      float streak=btGrain(q*vec2(3.6,.48))*.04;
      outgoingLight*=1.+pebble+streak;
    `,{},noise);
  }

  // Coarse Hong Kong granite rubble & ashlar plinth masonry (refs 15_, 18_, 23_, 29_)
  hk.shader(granitePlinth,"bt-rubble",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float row=floor(q.y*2.8);
    float shift=mod(row,2.)*.47;
    vec2 cell=vec2(q.x*1.55+shift,q.y*2.8);
    vec2 f=fract(cell);
    float j=step(.06,f.x)*step(.08,f.y);
    float block=btGrain(floor(cell)*1.7)*.26;
    float grit=btGrain(q*44.)*.14;
    outgoingLight*=(.72+.28*j)*(1.+block+grit);
  `,{},noise);

  hk.masonry(graniteAshlar,0.92,0.44,1);

  // Authentic Béthanie encaustic grey-white-ochre star & diamond veranda cement tiles (refs 09_, 10_)
  hk.shader(verandaTile,"bt-veranda-tile",`
    vec2 q=hkPos.xz*3.3;
    vec2 cell=floor(q);
    vec2 f=fract(q)-.5;
    float chk=mod(cell.x+cell.y,2.);
    float diam=step(abs(f.x)+abs(f.y),.44);
    float star=step(min(abs(f.x),abs(f.y)),.065)*step(max(abs(f.x),abs(f.y)),.24);
    float diagStar=step(min(abs(f.x+f.y),abs(f.x-f.y)),.075)*step(max(abs(f.x),abs(f.y)),.20);
    float rosette=max(star,diagStar);
    float grout=step(.465,max(abs(f.x),abs(f.y)));
    float shade=mix(1.03,.93,chk)*mix(.94,1.02,diam);
    shade=mix(shade,.62,rosette);
    shade=mix(shade,.78,grout);
    outgoingLight*=shade+btGrain(q*12.)*.04;
  `,{},noise);

  // Terracotta & cream diagonal checkerboard paving around West Octagonal Cowshed (ref 31_ & ortho)
  hk.shader(checkerPlaza,"bt-checker",`
    vec2 r=vec2(hkPos.x+hkPos.z,hkPos.x-hkPos.z)*.36;
    vec2 cell=floor(r);
    vec2 f=fract(r);
    float chk=mod(cell.x+cell.y,2.);
    float seam=step(.04,f.x)*step(.04,f.y);
    vec3 warm=mix(vec3(.78,.54,.39),vec3(.92,.82,.68),chk);
    outgoingLight*=warm*(.88+.12*seam)*(1.+btGrain(r*14.)*.06);
  `,{},noise);

  // Forecourt warm brown interlocking block paving & light striped entry plaza (refs 16_, 18_, 24_)
  hk.shader(paveBrick,"bt-pave-brick",`
    vec2 q=hkPos.xz*4.2;
    vec2 f=fract(q);
    float j=step(.06,f.x)*step(.06,f.y);
    outgoingLight*=(.86+.14*j)+btGrain(floor(q))*.10;
  `,{},noise);

  hk.shader(pavePlaza,"bt-plaza",`
    vec2 q=hkPos.xz*2.2;
    vec2 f=fract(q);
    float j=step(.035,f.x)*step(.035,f.y);
    outgoingLight*=(.92+.08*j)+btGrain(q*5.)*.05;
  `,{},noise);

  hk.shader(slateRoof,"bt-slate",`
    vec2 q=hkPos.xz*2.5;
    float mott=btGrain(q*3.5)*.10+btGrain(q*14.)*.06;
    outgoingLight*=1.+mott;
  `,{},noise);

  hk.shader(lawnMat,"bt-lawn",`
    vec2 q=hkPos.xz;
    float p1=btGrain(q*.32)*.14+btGrain(q*2.4)*.08+btGrain(q*18.)*.05;
    outgoingLight*=.98+p1;
  `,{},noise);

  hk.shader(terracottaCap,"bt-terracotta",`
    vec2 q=hkPos.xz*3.6;
    vec2 f=fract(q);
    float j=step(.06,f.x)*step(.06,f.y);
    outgoingLight*=(.86+.14*j)+btGrain(q*4.)*.12;
  `,{},noise);

  // Canvas2D stained-glass texture (used ONLY on UV-mapped PlaneGeometry/BoxGeometry stained glass panels)
  const sgTex=hk.canvas(256,512,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,"#1c4187");g.addColorStop(0.28,"#8c2438");
    g.addColorStop(0.55,"#2554a3");g.addColorStop(0.82,"#a86c28");g.addColorStop(1,"#1e3b6e");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let i=0;i<3;i++){
      const x0=i*w/3+6,pw=w/3-12;
      c.fillStyle=i===1?"rgba(232,186,84,0.46)":"rgba(74,136,222,0.36)";
      c.fillRect(x0,96,pw,h-120);
      c.strokeStyle="rgba(22,26,34,0.68)";c.lineWidth=2;
      for(let y=96;y<h-24;y+=28){
        c.beginPath();c.moveTo(x0,y);c.lineTo(x0+pw,y+28);
        c.moveTo(x0+pw,y);c.lineTo(x0,y+28);c.stroke();
      }
      if(i===1){
        c.fillStyle="#cf383e";
        c.beginPath();c.ellipse(x0+pw/2,h*0.52,pw*0.24,h*0.14,0,0,Math.PI*2);c.fill();
        c.fillStyle="#f6d272";
        c.beginPath();c.arc(x0+pw/2,h*0.36,pw*0.18,0,Math.PI*2);c.fill();
      }
    }
    for(const [cx,cy,rad,col] of [[w/2,58,34,"#2b62b8"],[w*0.25,118,24,"#a42c40"],[w*0.75,118,24,"#a42c40"]]){
      c.fillStyle=col;c.beginPath();c.arc(cx,cy,rad,0,Math.PI*2);c.fill();
      c.strokeStyle="#ede5d0";c.lineWidth=4;c.stroke();
    }
  });
  sgTex.colorSpace=T.SRGBColorSpace;
  stainedGlass.map=sgTex;stainedGlass.needsUpdate=true;

  // --- 2. Blender 5.2.6 LTS InstancedMesh Accumulators ---
  // Exact returned BufferGeometry passed directly to InstancedMesh (verified by tools/hybrid.mjs!).
  const _m=new T.Matrix4(),_p=new T.Vector3(),_q=new T.Quaternion(),_s=new T.Vector3(),_e=new T.Euler();
  function makeInstPool(geo,material){
    const list=[];
    return {
      add(x,y,z,ry=0,sx=1,sy=1,sz=1,rx=0,rz=0){
        _p.set(x,y,z);_e.set(rx,ry,rz,"YXZ");_q.setFromEuler(_e);_s.set(sx,sy,sz);
        _m.compose(_p,_q,_s);
        list.push(_m.clone());
      },
      commit(parent){
        if(!list.length)return null;
        const im=new T.InstancedMesh(geo,material,list.length);
        for(let i=0;i<list.length;i++)im.setMatrixAt(i,list[i]);
        im.instanceMatrix.needsUpdate=true;
        im.castShadow=true;im.receiveShadow=true;
        parent.add(im);
        return im;
      }
    };
  }

  const balPool=makeInstPool(window.bethanieBalustrade(T),trim);
  const friezePool=makeInstPool(window.bethanieParapetFrieze(T),trim);
  const pinPool=makeInstPool(window.bethaniePinnacle(T),trim);
  const cwinPool=makeInstPool(window.bethanieChapelWindow(T),trim);
  const fbutPool=makeInstPool(window.bethanieFlyingButtress(T),stucco);
  const cupPool=makeInstPool(window.bethanieCupola(T),trim);

  // --- 3. Verified Permanent Bilingual Heritage Signage (Vector Canvas2D) ---
  function makeSignPlane(parent,w,h,x,y,z,ry,tex,backColor=0x8d877d,thick=0.06){
    const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;
    const faceMat=new T.MeshStandardMaterial({map:tex,roughness:0.55,metalness:0.05});
    const pl=new T.Mesh(new T.PlaneGeometry(w,h),faceMat);
    pl.position.z=thick/2+0.004;pl.castShadow=false;pl.receiveShadow=true;g.add(pl);
    if(thick>0.01){
      const bk=new T.Mesh(new T.BoxGeometry(w,h,thick),mat(backColor,0.78,0.04));
      bk.castShadow=true;bk.receiveShadow=true;g.add(bk);
    }
    parent.add(g);
    return g;
  }

  function drawBethanieLogo(c,cx,cy,sc,color="#222628"){
    c.save();c.translate(cx,cy);c.scale(sc,sc);
    c.strokeStyle=color;c.fillStyle=color;c.lineWidth=7;c.lineCap="butt";c.lineJoin="miter";
    c.beginPath();c.moveTo(-18,-6);c.lineTo(0,-34);c.lineTo(18,-6);c.stroke();
    c.beginPath();c.moveTo(-36,24);c.lineTo(-18,-4);c.lineTo(-2,24);c.stroke();
    c.beginPath();c.moveTo(2,24);c.lineTo(18,-4);c.lineTo(36,24);c.stroke();
    c.lineWidth=4.5;
    c.beginPath();c.moveTo(-11,24);c.quadraticCurveTo(-11,0,0,-12);c.quadraticCurveTo(11,0,11,24);c.stroke();
    c.restore();
  }

  // SIGN 1: Forecourt Granite Campus Directory Monolith (verified in 16.jpg, 23_, 24_, 37_)
  function buildDirectoryMonolith(){
    const tex=hk.canvas(512,640,(c,w,h)=>{
      c.fillStyle="#b2aba0";c.fillRect(0,0,w,h);
      const r=hk.rng(2006);
      for(let i=0;i<5000;i++){
        c.fillStyle=r()>0.5?"#d4cec3":"#777168";
        c.globalAlpha=0.14;c.fillRect(r()*w,r()*h,2,2);
      }
      c.globalAlpha=1;
      drawBethanieLogo(c,126,64,1.15,"#1c2022");
      c.fillStyle="#181c1e";
      c.font="700 46px Georgia, serif";c.fillText("Béthanie",186,62);
      c.font="700 32px 'Noto Serif TC', serif";
      c.fillText("伯",412,48);c.fillText("大",412,82);c.fillText("尼",412,116);
      c.font="700 12.5px Georgia, serif";c.fillText("THE ACADEMY'S LANDMARK",188,82);
      c.fillText("H E R I T A G E   C A M P U S",188,98);
      c.font="700 19px 'Noto Serif TC', serif";c.fillText("演 藝 學 院 古 蹟 校 園",186,122);
      const rows=[
        ["School of Film and Television","電影電視學院"],
        ["Sir YK Pao Studio","包玉剛禮堂"],
        ["George C. Tso Memorial Chapel","車家騏紀念堂"],
        ["Jackie Chan Screening Room","成龍放映室"],
        ["The BNP Paribas\nMuseum of Béthanie","法國巴黎銀行\n伯大尼博物館"],
        ["Facility Service Centre","設施服務中心"]
      ];
      let y=144;
      for(const [en,zh] of rows){
        c.fillStyle="#6c665d";c.fillRect(0,y,w,4);
        c.fillStyle="#181c1e";
        const enL=en.split("\n"),zhL=zh.split("\n");
        c.font="600 18.5px Georgia, serif";
        enL.forEach((t,k)=>c.fillText(t,16,y+(enL.length>1?30+k*24:44)));
        c.font="600 17.5px 'Noto Sans TC', sans-serif";
        c.textAlign="right";
        zhL.forEach((t,k)=>c.fillText(t,w-46,y+(zhL.length>1?30+k*24:44)));
        c.textAlign="left";
        c.font="700 26px sans-serif";c.fillText("↑",w-34,y+46);
        y+=72;
      }
      c.fillStyle="#6c665d";c.fillRect(0,y,w,4);
      c.strokeStyle="#181c1e";c.lineWidth=2.5;c.strokeRect(24,y+14,34,34);
      c.font="700 24px sans-serif";c.fillText("↑",w-34,y+40);
    });
    tex.colorSpace=T.SRGBColorSpace;
    const sx=MX-5.25,sz=Z1+5.15,sy=Y.plaza;
    const g=new T.Group();g.position.set(sx,sy,sz);g.rotation.y=0.18;
    const stoneG=mat(0x9b958b,0.84,0.02);
    hk.masonry(stoneG,0.5,0.3,1);
    for(const lx of [-0.56,0.56]){
      const leg=new T.Mesh(new T.BoxGeometry(0.18,0.46,0.16),stoneG);
      leg.position.set(lx,0.23,0);leg.castShadow=true;leg.receiveShadow=true;g.add(leg);
    }
    const slabM=new T.Mesh(new T.BoxGeometry(1.56,1.62,0.14),stoneG);
    slabM.position.set(0,1.25,0);slabM.castShadow=true;slabM.receiveShadow=true;g.add(slabM);
    const facePl=new T.Mesh(new T.PlaneGeometry(1.52,1.58),new T.MeshStandardMaterial({map:tex,roughness:0.65,metalness:0.04}));
    facePl.position.set(0,1.25,0.074);g.add(facePl);
    body.add(g);
  }

  // SIGN 2: Carved Granite Lintel Inscription & Main Door MEP Monogram + AMO Brass Plaque (10.jpg, 34_)
  function buildMainDoorDetails(){
    const doorZ=Z1-2.84;
    const lintelTex=hk.canvas(768,96,(c,w,h)=>{
      c.fillStyle="#b8ad9b";c.fillRect(0,0,w,h);
      const r=hk.rng(11);
      for(let i=0;i<1800;i++){c.fillStyle=r()>0.5?"#cec4b2":"#8e8372";c.globalAlpha=0.2;c.fillRect(r()*w,r()*h,2,2);}
      c.globalAlpha=1;
      c.fillStyle="#3a3228";c.font="700 31px Georgia, 'Times New Roman', serif";
      c.textAlign="center";c.textBaseline="middle";
      c.fillText("Domine, ecce quem amas infirmatur.  Joan. 11",w/2,h/2+2);
    });
    lintelTex.colorSpace=T.SRGBColorSpace;
    makeSignPlane(body,2.10,0.24,MX,Y.gfFloor+2.86,doorZ+0.09,0,lintelTex,0xb0a593,0.05);

    const amoTex=hk.canvas(512,384,(c,w,h)=>{
      c.fillStyle="#5f331c";c.fillRect(0,0,w,h);
      const bg=c.createLinearGradient(0,0,w,h);
      bg.addColorStop(0,"#ccb36e");bg.addColorStop(0.5,"#dfc883");bg.addColorStop(1,"#b49a56");
      c.fillStyle=bg;c.fillRect(24,24,w-48,h-48);
      c.fillStyle="#4c3e20";
      for(const [bx,by] of [[38,38],[w-38,38],[38,h-38],[w-38,h-38]]){c.beginPath();c.arc(bx,by,6,0,Math.PI*2);c.fill();}
      c.fillStyle="#241c10";c.textAlign="center";
      c.font="700 17px Georgia, serif";
      c.fillText("DECLARED MONUMENT",w*0.30,72);
      c.fillText("THE BETHANIE",w*0.30,94);
      c.textAlign="left";c.font="11px Georgia, serif";
      const lines=["Built in 1875, the Bethanie was the first","sanatorium in East Asia for sick missionaries","of the Paris Foreign Missions Society.","Neo-Gothic symmetrical design with chapel,","sanatorium and wrap-around verandahs.","Declared a monument on 22 November 2013."];
      lines.forEach((ln,i)=>c.fillText(ln,42,126+i*24));
      c.font="700 12px Georgia, serif";c.fillText("ANTIQUITIES AUTHORITY",66,314);
      c.textAlign="center";c.font="700 22px 'Noto Serif TC', serif";
      const zh="法定古蹟 伯大尼修院";
      for(let i=0;i<zh.length;i++)if(zh[i]!==" ")c.fillText(zh[i],w-62,68+i*26);
      c.fillStyle="rgba(36,28,16,0.65)";
      for(let col=0;col<7;col++)c.fillRect(w-98-col*20,68,5,210);
      c.font="700 14px 'Noto Serif TC', serif";
      "古物事務監督".split("").forEach((ch,i)=>c.fillText(ch,w-248,180+i*22));
    });
    amoTex.colorSpace=T.SRGBColorSpace;
    // Mounted flat against South core wall right beside the left granite doorway jamb (flush at coreZ1 = 31.49!)
    makeSignPlane(body,0.72,0.54,MX-1.56,Y.gfFloor+1.62,Z1-2.85+0.02,0,amoTex,0x5f331c,0.04);

    const doorTex=hk.canvas(256,512,(c,w,h)=>{
      c.fillStyle="#e9e1c8";c.fillRect(0,0,w,h);
      c.strokeStyle="#bdb399";c.lineWidth=6;
      c.strokeRect(4,4,w/2-6,h-8);c.strokeRect(w/2+2,4,w/2-6,h-8);
      for(const dx of [18,w/2+12]){
        c.fillStyle="#24272a";c.fillRect(dx,18,w/2-30,66);
        c.fillStyle="#e9e1c8";
        for(let y=28;y<80;y+=16)c.fillRect(dx+6,y,w/2-42,5);
        c.fillStyle="#1f2428";c.fillRect(dx+8,118,w/2-46,230);
        c.strokeStyle="#e7dfc4";c.lineWidth=3.5;
        for(let y=132;y<340;y+=24){c.beginPath();c.moveTo(dx+8,y);c.lineTo(dx+w/2-38,y);c.stroke();}
        const cx=dx+(w/2-30)/2,cy=232;
        c.fillStyle="#1f2428";c.beginPath();c.ellipse(cx,cy,22,42,0,0,Math.PI*2);c.fill();
        c.strokeStyle="#ebe3c9";c.lineWidth=3;c.stroke();
        c.font="700 22px Georgia, serif";c.fillStyle="#ebe3c9";c.textAlign="center";
        c.fillText("MEP",cx,cy+8);
        c.strokeStyle="#c7bda3";c.lineWidth=4;c.strokeRect(dx+6,376,w/2-42,102);
      }
    });
    doorTex.colorSpace=T.SRGBColorSpace;
    makeSignPlane(body,1.62,2.68,MX,Y.gfFloor+1.36,doorZ+0.05,0,doorTex,0xdfd7be,0.04);
  }

  // SIGN 3: Pok Fu Lam Road North Entrance Ashlar Stone Sign Wall & Wrought-Iron Gothic Gate (11_, 20_, 32_, 33_)
  function buildNorthEntranceGate(){
    const signTex=hk.canvas(768,384,(c,w,h)=>{
      c.fillStyle="#c9bea8";c.fillRect(0,0,w,h);
      const r=hk.rng(139);
      const rowH=h/4;
      for(let row=0;row<4;row++){
        const off=(row%2)*64;
        for(let x=-64;x<w+64;x+=192){
          c.fillStyle=r()>0.5?"#cec3ae":"#bfb49e";
          c.fillRect(x+off+2,row*rowH+2,188,rowH-4);
          for(let k=0;k<90;k++){
            c.fillStyle=r()>0.5?"#ded4c0":"#948974";c.globalAlpha=0.22;
            c.fillRect(x+off+4+r()*180,row*rowH+4+r()*(rowH-8),4,2);
          }
          c.globalAlpha=1;
          c.strokeStyle="#776e5e";c.lineWidth=2;c.strokeRect(x+off+2,row*rowH+2,188,rowH-4);
        }
      }
      drawBethanieLogo(c,148,148,2.1,"#202527");
      c.fillStyle="#202527";
      c.font="700 84px Georgia, serif";c.fillText("Béthanie",242,126);
      c.font="700 22px Georgia, serif";c.fillText("THE ACADEMY'S LANDMARK",246,158);
      c.fillText("H E R I T A G E     C A M P U S",246,184);
      c.font="700 34px 'Noto Serif TC', serif";c.fillText("演 藝 學 院 古 蹟 校 園",244,224);
      c.font="700 62px 'Noto Serif TC', serif";
      c.fillText("伯",628,108);c.fillText("大",628,174);c.fillText("尼",628,240);
      c.font="700 28px 'Noto Serif TC', Georgia, serif";
      c.fillText("薄扶林道一三九號   139 Pokfulam Road",104,296);
    });
    signTex.colorSpace=T.SRGBColorSpace;

    const gx=-3.5,gz=-45.4,gy=0.12;
    const g=new T.Group();g.position.set(gx,gy,gz);g.rotation.y=Math.PI+0.25;
    const wallMat=mat(0xc2b69e,0.88,0.02);hk.masonry(wallMat,1.0,0.45,1);
    const signWall=new T.Mesh(new T.BoxGeometry(6.4,2.85,0.68),wallMat);
    signWall.position.set(-4.6,1.42,0);signWall.castShadow=true;signWall.receiveShadow=true;g.add(signWall);
    const signFace=new T.Mesh(new T.PlaneGeometry(6.2,2.72),new T.MeshStandardMaterial({map:signTex,roughness:0.78,metalness:0.08}));
    signFace.position.set(-4.6,1.45,0.346);g.add(signFace);

    for(const px of [-0.6,5.8]){
      const pier=new T.Mesh(new T.BoxGeometry(0.76,2.55,0.76),wallMat);
      pier.position.set(px,1.275,0);pier.castShadow=true;pier.receiveShadow=true;g.add(pier);
      const cap=new T.Mesh(new T.BoxGeometry(0.88,0.14,0.88),graniteAshlar);
      cap.position.set(px,2.60,0);g.add(cap);
      const post=new T.Mesh(new T.CylinderGeometry(0.04,0.06,0.35,8),bronzeDark);
      post.position.set(px,2.84,0);g.add(post);
      const lamp=new T.Mesh(new T.CylinderGeometry(0.16,0.10,0.28,6),warmGlow);
      lamp.position.set(px,3.14,0);g.add(lamp);nightLights.push(lamp);
      const lid=new T.Mesh(new T.ConeGeometry(0.20,0.14,6),bronzeDark);
      lid.position.set(px,3.34,0);g.add(lid);
    }
    const gw=5.6,gh=2.15,gmid=2.6;
    for(const hy of [0.16,1.15,2.10]){
      const bar=new T.Mesh(new T.BoxGeometry(gw,0.055,0.055),bronzeDark);
      bar.position.set(gmid,hy,0);g.add(bar);
    }
    for(let i=0;i<=20;i++){
      const bx=gmid-gw/2+gw*i/20;
      const pick=new T.Mesh(new T.BoxGeometry(0.032,gh,0.032),bronzeDark);
      pick.position.set(bx,1.14,0);g.add(pick);
    }
    const ringM=new T.Mesh(new T.TorusGeometry(0.62,0.03,8,24),bronzeDark);
    ringM.position.set(gmid,1.16,0);g.add(ringM);
    ground.add(g);
  }

  // SIGN 4: East Staircase Commemorative Stone Plaque (verified in 18_ & 28_)
  function buildEastStairPlaque(){
    const tex=hk.canvas(256,256,(c,w,h)=>{
      c.fillStyle="#9b938a";c.fillRect(0,0,w,h);
      c.strokeStyle="#6c665f";c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);
      c.fillStyle="#2e2a26";c.textAlign="center";
      c.font="700 18px Georgia, serif";c.fillText("BÉTHANIE",w/2,58);
      c.font="600 13px Georgia, serif";
      c.fillText("LANDMARK HERITAGE CAMPUS",w/2,88);
      c.fillText("RESTORED 2003 – 2006",w/2,126);
      c.fillText("THE HONG KONG ACADEMY",w/2,164);
      c.fillText("FOR PERFORMING ARTS",w/2,188);
    });
    tex.colorSpace=T.SRGBColorSpace;
    // Mounted flush on solid East stair landing masonry wall (x = X1+2.20 = 13.95, y in [4.84..5.72] well below 6.00 deck!)
    makeSignPlane(body,0.78,0.88,X1+2.22,Y.plaza+0.78,16.8,Math.PI/2,tex,0x8e867d,0.04);
  }

  function addLouverDoor(parent,e,u,yBot,w,h,wallT=0.0){
    const yc=yBot+h/2;
    e.panel(parent,innerDark,u,yc,wallT+0.015,w-0.06,h-0.06,0.03);
    e.panel(parent,trim,u,yc,wallT+0.04,w,h,0.05);
    e.panel(parent,stuccoShade,u,yc,wallT+0.058,w-0.16,h-0.16,0.03);
    e.panel(parent,trim,u,yc,wallT+0.072,0.07,h-0.06,0.04);
    e.panel(parent,trim,u,yBot+h*0.74,wallT+0.072,w-0.06,0.07,0.04);
    for(let yy=yBot+0.18;yy<yBot+h-0.14;yy+=0.14){
      if(Math.abs(yy-(yBot+h*0.74))<0.08)continue;
      e.panel(parent,stuccoShade,u,yy,wallT+0.076,w-0.22,0.038,0.022);
    }
  }

  function addColonialLamp(x,y,z){
    const g=new T.Group();g.position.set(x,y,z);
    tube(g,bronzeDark,0,0.32,0,0.14,0.64,0.10,8);
    tube(g,bronzeDark,0,1.75,0,0.075,2.30,0.055,8);
    tube(g,bronzeDark,0,2.95,0,0.11,0.12,0.08,6);
    const lantern=new T.Mesh(new T.CylinderGeometry(0.19,0.12,0.36,6),warmGlow);
    lantern.position.set(0,3.18,0);g.add(lantern);nightLights.push(lantern);
    const cap=new T.Mesh(new T.ConeGeometry(0.24,0.18,6),bronzeDark);
    cap.position.set(0,3.45,0);g.add(cap);
    ground.add(g);
  }

  function addWallSconce(x,y,z){
    const lamp=new T.Mesh(new T.SphereGeometry(0.09,8,6),warmGlow);
    lamp.position.set(x,y,z);body.add(lamp);nightLights.push(lamp);
  }

  return {
    addBalustrade(x,y,z,ry,spanW,scaleY=1){
      balPool.add(x,y,z,ry,spanW/3.20,scaleY,1.0);
    },
    addFrieze(x,y,z,ry,spanW){
      friezePool.add(x,y,z,ry,spanW/3.96,1.0,1.0);
    },
    addPinnacle(x,y,z,ry=0,sc=1.0){
      pinPool.add(x,y,z,ry,sc,sc,sc);
    },
    addChapelWindow(x,y,z,ry,sx=1.0,sy=1.0){
      cwinPool.add(x,y,z,ry,sx,sy,1.0);
    },
    addFlyingButtress(x,y,z,ry,sc=1.0){
      fbutPool.add(x,y,z,ry,sc,sc,sc);
    },
    addCupola(x,y,z,ry=0,sc=1.0){
      cupPool.add(x,y,z,ry,sc,sc,sc);
    },
    addLouverDoor,
    addColonialLamp,
    addWallSconce,
    finalize(){
      balPool.commit(body);
      friezePool.commit(roof);
      pinPool.commit(roof);
      cwinPool.commit(body);
      fbutPool.commit(body);
      cupPool.commit(roof);
      buildDirectoryMonolith();
      buildMainDoorDetails();
      buildNorthEntranceGate();
      buildEastStairPlaque();
    }
  };
};
