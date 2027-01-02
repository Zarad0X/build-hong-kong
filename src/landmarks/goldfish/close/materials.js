// Close-tier procedural materials & textures for Goldfish Market (Tung Choi Street North, 2025-08):
// - Weathered Mong Kok stucco & ceramic mosaic tiles with tropical rain streaks
// - World-space isotropic Voronoi crazy-paving natural stone mosaic for 49 Bute St piers
// - Gritty corrugated-iron fixed canopies
// - 3 varied hand-scrawled blue-marker goldfish bag plastic textures + 4 varied multi-breed fish textures
// - Fine alpha-cutout welded stainless-steel wire-mesh backing & open wire-cage wall fan grille
// - Photorealistic 1024x512 3-tier aquarium tank walls (white tile strips, T5 LED hoods, dense micro-fish)
// - Glossy Fresnel sky-reflecting storefront & aquarium plate glass (tankFrontGlass, buteGlass, salonClearGlass)
// - Authentic Mong Kok pharmacy shelves (三英大藥行), Cha Chaan Teng bakery interior (金華冰廳),
//   mahogany 百子櫃 (北京同仁堂), currency exchange board (明昇), realistic dark-steel aquarium supply racks,
//   weathered beaded styrofoam boxes & wrapped under-tank supply stacks.
window.goldfishMaterials=(kit,ctx)=>{
  const {T,hk,pi,mat}=kit;
  const {
    pinkTong,pinkBand,pinkTrim,peachWall,creamWall,sageWall,ochreWall,ochreAccent,butterWall,
    greenTrim,salmonWall,creamLedge,blueGreyWall,darkConcrete,roofDeck,roofTank,
    shopWall,shopCeiling,shopFloor,acWhite,fluoroTube,warmShop,bagPlastic,awningMats,detail
  }=ctx;

  const st=window.HK_PROPS.street({hk,detail});
  const brushedSteel=st.steel(new T.MeshStandardMaterial({color:0x767d84,roughness:0.30,metalness:0.82}),{
    tint:[0.62,0.64,0.66],blur:0.10,wave:0.04,grain:0.60,key:"gf-steel"
  });
  const darkMetal=st.steel(new T.MeshStandardMaterial({color:0x2a2e33,roughness:0.44,metalness:0.68}),{
    tint:[0.25,0.27,0.29],blur:0.16,wave:0.04,grain:0.42,key:"gf-dark-steel"
  });
  const rustPipeMat=mat(0x6b4234,.84,.18);
  const pvcPipeMat=mat(0x6a7074,.62,.06);
  const cageSteelMat=mat(0x32373b,.54,.36);
  const cageRustMat=mat(0x4f4038,.70,.26);
  const acDirtyMat=mat(0xb5b7b0,.76,.06);
  const acFanMat=mat(0x21262a,.72,.14);

  const noiseDecl=`float hkNoise(vec2 p);
  float gfGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;

  // 1. Heavily weathered Mong Kok painted stucco / concrete
  //    (Curved pinkTong keeps full custom vertical streaks; flat walls delegate ledge-aligned runs to HK_PROPS.weather!)
  const concreteSpecs=[
    [pinkTong,"gf-pink",0.18,3.15],
    [pinkBand,"gf-pband",0.08,3.15],
    [pinkTrim,"gf-ptrim",0.06,3.15],
    [peachWall,"gf-peach",0.08,3.14],
    [creamWall,"gf-cream",0.10,3.04],
    [butterWall,"gf-butter",0.08,3.04],
    [darkConcrete,"gf-dconc",0.08,3.00],
    [roofTank,"gf-rtank",0.06,3.00],
  ];
  for(const [m,key,stainAmt,flH] of concreteSpecs){
    hk.shader(m,key,`
      vec3 wn=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 q=wn.y>.65?hkPos.xz:vec2(wn.x>wn.z?hkPos.z:hkPos.x,hkPos.y);
      float fine=gfGrain(q*46.)*.11+gfGrain(q*13.)*.09;
      float blotch=gfGrain(q*.65)*.14;
      float s1=smoothstep(.10,.66,.5+gfGrain(vec2(q.x*3.6,q.y*.16)));
      float s2=smoothstep(.22,.76,.5+gfGrain(vec2(q.x*12.0,q.y*.42)+4.7));
      float streak=(s1*.62+s2*.38)*${stainAmt.toFixed(2)};
      float fy=fract((hkPos.y-3.7)/${flH.toFixed(2)});
      float drip=exp(-abs(fy-.95)*14.)*.22*smoothstep(3.5,4.2,hkPos.y);
      float patchMask=step(.82,hkNoise(floor(q*vec2(.55,.45))+2.1));
      vec3 baseTone=outgoingLight*(1.+fine+blotch-streak-drip);
      baseTone=mix(baseTone,baseTone*vec3(1.06,1.03,.97),patchMask*.34);
      float damp=exp(-max(hkPos.y-.2,0.)*.85)*.16;
      outgoingLight=baseTone*(1.-damp);
    `,{},noiseDecl);
  }

  // 2. Classic Hong Kong small square glazed ceramic mosaic walls
  //    (Curved ochreWall keeps custom rain streaks; flat mosaic blocks layer HK_PROPS.weather ledge runs on top!)
  const mosaicSpecs=[
    [sageWall,"gf-mos-sage",0.075,0.08],
    [ochreWall,"gf-mos-ochre",0.090,0.26],
    [ochreAccent,"gf-mos-teal",0.090,0.08],
    [greenTrim,"gf-mos-green",0.080,0.06],
    [salmonWall,"gf-mos-salmon",0.095,0.07],
    [creamLedge,"gf-mos-ledge",0.120,0.06],
    [blueGreyWall,"gf-mos-blue",0.070,0.08],
  ];
  for(const [m,key,tileM,rainAmt] of mosaicSpecs){
    hk.shader(m,key,`
      vec3 wn=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 p=wn.y>.65?hkPos.xz:vec2(wn.x>wn.z?hkPos.z:hkPos.x,hkPos.y);
      vec2 tile=p/${tileM.toFixed(3)};
      vec2 d=min(fract(tile),1.-fract(tile));
      float fw=max(length(fwidth(tile)),1e-4);
      float grout=(1.-smoothstep(.04,.11+fw*.4,min(d.x,d.y)))*min(1.,.28/max(fw,.08));
      float vary=(hkNoise(floor(tile))-.5)*.17;
      float rep=step(.92,hkNoise(floor(p*vec2(.8,.6))+7.3));
      float streak=smoothstep(.16,.76,.5+gfGrain(vec2(p.x*3.8,p.y*.22)))*${rainAmt.toFixed(2)};
      float grime=smoothstep(.32,.84,.5+gfGrain(p*1.4+3.1))*.12;
      vec3 col=outgoingLight*(1.+vary-grout*.24-streak-grime);
      col=mix(col,col*vec3(1.10,1.06,1.02),rep*.32);
      outgoingLight=col;
    `,{},noiseDecl);
  }

  // 3. Weathered Mong Kok flat concrete rooftop
  hk.shader(roofDeck,"gf-roof-deck",`
    vec2 q=hkPos.xz;
    vec2 g=abs(fract(q/2.4)-.5)*2.4;
    float seam=1.-smoothstep(.015,.045,min(g.x,g.y));
    float moss=smoothstep(.42,.82,.5+gfGrain(q*.35+2.1));
    float stain=smoothstep(.55,.88,.5+gfGrain(q*1.2-4.3));
    float grit=gfGrain(q*18.)*.12;
    vec3 c=outgoingLight*(.96+grit-seam*.22-stain*.22);
    c=mix(c,c*vec3(.76,.78,.72),moss*.45);
    outgoingLight=c;
  `,{},noiseDecl);

  // 4. Weathered AC housing, rusted/PVC pipes, painted iron cages, shop ceilings & luminous tubes (0.0% bare flat!)
  hk.shader(acWhite,"gf-ac-weather",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float grime=smoothstep(.2,.8,.5+gfGrain(q*7.5))*.18;
    float topRust=smoothstep(.05,.35,fract(hkPos.y*2.2))*.12;
    outgoingLight*=1.-grime-topRust;
  `,{},noiseDecl);
  hk.shader(acDirtyMat,"gf-ac-dirty",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float grime=smoothstep(.15,.75,.5+gfGrain(q*6.2+3.))*.24;
    outgoingLight*=vec3(.96,.94,.89)*(1.-grime);
  `,{},noiseDecl);
  hk.shader(rustPipeMat,"gf-rust-pipe",`
    float m=gfGrain(vec2(hkPos.y*4.5,hkPos.x*9.+hkPos.z*9.))*.28;
    outgoingLight*=.88+m;
  `,{},noiseDecl);
  hk.shader(pvcPipeMat,"gf-pvc-pipe",`
    float m=gfGrain(vec2(hkPos.y*3.2,hkPos.x*6.+hkPos.z*6.))*.16;
    float band=smoothstep(.92,.99,fract(hkPos.y*.35))*.14;
    outgoingLight*=.92+m-band;
  `,{},noiseDecl);
  hk.shader(cageSteelMat,"gf-cage-steel",`
    float m=gfGrain(vec2(hkPos.x*7.+hkPos.z*7.,hkPos.y*5.))*.18;
    outgoingLight*=.92+m;
  `,{},noiseDecl);
  hk.shader(cageRustMat,"gf-cage-rust",`
    float m=gfGrain(vec2(hkPos.x*8.+hkPos.z*8.,hkPos.y*6.))*.24;
    outgoingLight*=.90+m;
  `,{},noiseDecl);
  hk.shader(shopWall,"gf-shop-wall",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float m=gfGrain(q*4.2)*.14+gfGrain(q*14.)*.07;
    outgoingLight*=.92+m;
  `,{},noiseDecl);
  hk.shader(shopCeiling,"gf-shop-ceil",`
    vec2 q=hkPos.xz;
    vec2 seam=min(fract(q*0.85),1.-fract(q*0.85));
    float joint=1.-smoothstep(0.01,0.035,min(seam.x,seam.y));
    float blotch=gfGrain(q*1.6)*.14+gfGrain(q*6.5)*.08;
    outgoingLight*=(.92+blotch-joint*.14);
  `,{},noiseDecl);
  hk.shader(fluoroTube,"gf-fluoro-tube",`
    float endCap=smoothstep(.46,.50,abs(fract((hkPos.z+hkPos.x)*.28)-.5));
    outgoingLight*=1.-endCap*.12;
  `);
  hk.shader(warmShop,"gf-warm-shop",`
    float v=gfGrain(hkPos.xz*2.4+hkPos.y*1.8)*.10;
    outgoingLight*=.96+v;
  `,{},noiseDecl);

  // 5. Damp warm terracotta tiled aquarium shop floor (20.jpg!)
  {
    const r=hk.rng(7711);
    const floorTex=hk.canvas(256,256,(c,W,H)=>{
      c.fillStyle="#735a4e";c.fillRect(0,0,W,H);
      const n=8,s=W/n;
      for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        const v=Math.floor((r()-.5)*18);
        c.fillStyle=`rgb(${144+v},${108+v},${92+v})`;
        c.fillRect(x*s+2,y*s+2,s-4,s-4);
      }
      for(let i=0;i<14;i++){
        c.fillStyle=`rgba(30,44,52,${0.08+r()*0.10})`;
        c.beginPath();c.ellipse(r()*W,r()*H,16+r()*28,12+r()*22,r()*pi,0,pi*2);c.fill();
      }
    });
    floorTex.wrapS=floorTex.wrapT=T.RepeatWrapping;floorTex.repeat.set(2.4,2.4);
    shopFloor.map=floorTex;shopFloor.roughness=0.52;shopFloor.needsUpdate=true;
  }

  // 6. WORLD-SPACE ISOTROPIC NATURAL CRAZY-PAVING STONE MOSAIC for 49 Bute St G/F piers (09.jpg & 16.jpg!)
  const cornerMosaicMat=(()=>{
    const m=new T.MeshStandardMaterial({color:0xffffff,roughness:0.72,metalness:0.05});
    const stoneDecl=`
      float hkNoise(vec2 p);
      vec2 gfHash2(vec2 p){
        return vec2(hkNoise(p+vec2(1.7,9.2)),hkNoise(p+vec2(8.3,2.8)));
      }`;
    hk.shader(m,"gf-crazy-stone",`
      vec3 wn=abs(inverseTransformDirection(normal,viewMatrix));
      vec2 p=(wn.y>.65?hkPos.xz:vec2(wn.x>wn.z?hkPos.z:hkPos.x,hkPos.y))*7.5;
      vec2 n=floor(p),f=fract(p);
      float md1=8.0,md2=8.0;
      vec2 bestId=vec2(0.0);
      for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
        vec2 g=vec2(float(i),float(j));
        vec2 o=0.14+0.72*gfHash2(n+g);
        vec2 r=g+o-f;
        float d=dot(r,r);
        if(d<md1){md2=md1;md1=d;bestId=n+g;}
        else if(d<md2){md2=d;}
      }
      float edgeDist=sqrt(md2)-sqrt(md1);
      float mortar=1.0-smoothstep(0.04,0.11,edgeDist);
      float h1=hkNoise(bestId*1.37+3.1);
      float h2=hkNoise(bestId*2.91+7.4);
      vec3 stoneCol=mix(vec3(0.28,0.20,0.14),vec3(0.76,0.68,0.56),h1);
      stoneCol=mix(stoneCol,vec3(0.54,0.40,0.28),h2*0.55);
      stoneCol*=(0.90+0.20*hkNoise(p*4.5));
      vec3 mortarCol=vec3(0.72,0.67,0.59);
      vec3 finalCol=mix(stoneCol,mortarCol,mortar*0.85);
      float splash=exp(-max(hkPos.y-0.14,0.0)*1.6)*0.18;
      outgoingLight*=finalCol*(1.0-splash);
    `,{},stoneDecl);
    return m;
  })();

  // 7. Authentic Gritty Mong Kok Corrugated-Iron Canopy Shader
  for(const am of awningMats){
    hk.shader(am,"gf-canopy-corr",`
      float rib=0.5+0.5*sin((hkPos.z+hkPos.x*0.08)*48.0);
      float fine=gfGrain(hkPos.xz*14.0)*.08;
      float dirt=smoothstep(.25,.90,.5+gfGrain(hkPos.xz*1.6+hkPos.y*2.0))*.16;
      float rust=smoothstep(.68,.92,.5+gfGrain(hkPos.xz*3.2+9.1))*.18;
      vec3 c=outgoingLight*(0.88+0.16*rib+fine)*(1.0-dirt);
      c=mix(c,vec3(0.32,0.20,0.14),rust);
      outgoingLight=c;
    `,{},noiseDecl);
  }

  // 8. Official HK_PROPS.cladding Architectural & Aquarium Plate Glass (genuine sky + opposite Mong Kok buildings reflection, ZERO fake stripes!)
  const clad=window.HK_PROPS.cladding({hk,across:18,roofs:30,seed:"goldfish-glass"});
  const tankFrontGlass=new T.MeshStandardMaterial({
    color:0xd8f2ff,roughness:0.06,metalness:0.12,transparent:true,opacity:0.14,depthWrite:false
  });
  clad.glass(tankFrontGlass,{sky:"#cde0ec",town:"#4c545a",pane:[0.62,0.72],joint:0,mirror:0.16,tilt:0.5,bow:0.3});

  const buteGlass=new T.MeshStandardMaterial({
    color:0xc8dce8,roughness:0.05,metalness:0.15,transparent:true,opacity:0.20,depthWrite:false
  });
  clad.glass(buteGlass,{sky:"#bcd0dc",town:"#544e48",pane:[1.35,2.05],joint:0,mirror:0.28,tilt:0.8,bow:0.5});

  const salonClearGlass=new T.MeshStandardMaterial({
    color:0xd2e4f0,roughness:0.05,metalness:0.15,transparent:true,opacity:0.18,depthWrite:false
  });
  clad.glass(salonClearGlass,{sky:"#c2d6e2",town:"#5a534c",pane:[1.15,2.04],joint:0,mirror:0.30,tilt:0.6,bow:0.4});

  // 9. 3 VARIED UV-Mapped Air-Inflated Goldfish Bag Textures with Hand-Scrawled Blue Marker Strokes (07.jpg & 13.jpg!)
  //    NO robotic computer font! Each digit is drawn via organic tilted felt-marker Bezier strokes!
  function drawHandDigit(c,d,cx,cy,sc,r){
    const j=()=>(r()-0.5)*2.4*sc;
    c.beginPath();
    if(d==="1"){
      c.moveTo(cx-3*sc+j(),cy-10*sc+j());c.lineTo(cx+1*sc+j(),cy-13*sc+j());c.lineTo(cx+1*sc+j(),cy+12*sc+j());
    }else if(d==="2"){
      c.moveTo(cx-8*sc+j(),cy-7*sc+j());
      c.quadraticCurveTo(cx+1*sc,cy-15*sc,cx+8*sc+j(),cy-7*sc+j());
      c.quadraticCurveTo(cx+9*sc,cy+1*sc,cx-8*sc+j(),cy+11*sc+j());
      c.lineTo(cx+9*sc+j(),cy+11*sc+j());
    }else if(d==="3"){
      c.moveTo(cx-7*sc+j(),cy-10*sc+j());
      c.quadraticCurveTo(cx+9*sc,cy-13*sc,cx+6*sc+j(),cy-2*sc+j());
      c.quadraticCurveTo(cx-1*sc,cy,cx+8*sc+j(),cy+4*sc+j());
      c.quadraticCurveTo(cx+9*sc,cy+14*sc,cx-8*sc+j(),cy+10*sc+j());
    }else if(d==="4"){
      c.moveTo(cx+3*sc+j(),cy-12*sc+j());c.lineTo(cx-9*sc+j(),cy+3*sc+j());c.lineTo(cx+9*sc+j(),cy+3*sc+j());
      c.moveTo(cx+4*sc+j(),cy-12*sc+j());c.lineTo(cx+4*sc+j(),cy+13*sc+j());
    }else if(d==="5"){
      c.moveTo(cx+8*sc+j(),cy-11*sc+j());c.lineTo(cx-6*sc+j(),cy-11*sc+j());c.lineTo(cx-7*sc+j(),cy-1*sc+j());
      c.quadraticCurveTo(cx+9*sc,cy-3*sc,cx+7*sc+j(),cy+8*sc+j());
      c.quadraticCurveTo(cx+3*sc,cy+14*sc,cx-8*sc+j(),cy+10*sc+j());
    }else if(d==="8"){
      c.moveTo(cx+1*sc+j(),cy-12*sc+j());
      c.bezierCurveTo(cx-10*sc,cy-11*sc,cx-8*sc,cy-1*sc,cx+1*sc,cy);
      c.bezierCurveTo(cx+11*sc,cy+2*sc,cx+9*sc,cy+13*sc,cx-1*sc,cy+12*sc);
      c.bezierCurveTo(cx-10*sc,cy+12*sc,cx-9*sc,cy+2*sc,cx+1*sc,cy);
      c.bezierCurveTo(cx+10*sc,cy-2*sc,cx+9*sc,cy-12*sc,cx+1*sc,cy-12*sc);
    }else if(d==="0"){
      c.ellipse(cx+j()*0.4,cy+j()*0.4,7.5*sc,11.5*sc,(r()-0.5)*0.2,0,pi*2);
    }
    c.stroke();
  }
  function drawHandPrice(c,str,cx,cy,r){
    if(!str) return;
    c.save();
    c.translate(cx+(r()-0.5)*10,cy+(r()-0.5)*14);
    c.rotate((r()-0.5)*0.34);
    c.strokeStyle=`rgba(16,66,168,${0.72+r()*0.20})`;
    c.lineWidth=2.1+r()*0.8;
    c.lineCap="round";c.lineJoin="round";
    const sc=0.78+r()*0.22;
    const gap=16*sc;
    for(let k=0;k<str.length;k++){
      drawHandDigit(c,str[k],(k-(str.length-1)/2)*gap,0,sc,r);
    }
    c.restore();
  }

  const priceSets=[
    ["28","38","","25","48"],
    ["15","28","30","20",""],
    ["38","","48","28","18"],
    ["20","45","15","","38"],
    ["","35","28","48","20"],
    ["48","18","25","38",""],
  ];
  const bagPlasticMats=priceSets.map((pset,setIdx)=>{
    const r=hk.rng(2838+setIdx*491);
    const bagTex=hk.canvas(512,256,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      const colW=W/5;
      for(let i=0;i<5;i++){
        const x0=i*colW;
        const watY=H*(0.46+(r()-0.5)*0.11); // varied water meniscus height per bag!
        // Crystal-clear upper air-filled polyethylene dome with crisp glossy white edge reflections
        const airG=c.createLinearGradient(x0,0,x0+colW,0);
        airG.addColorStop(0,"rgba(240,250,255,0.68)");
        airG.addColorStop(0.14,"rgba(255,255,255,0.95)");
        airG.addColorStop(0.32,"rgba(225,244,252,0.06)");
        airG.addColorStop(0.70,"rgba(222,242,250,0.07)");
        airG.addColorStop(0.86,"rgba(255,255,255,0.88)");
        airG.addColorStop(1,"rgba(230,245,252,0.62)");
        c.fillStyle=airG;c.fillRect(x0,0,colW,watY);

        // Lower water-filled translucent sac with realistic pale aqua refraction & glossy wet specular
        const watG=c.createLinearGradient(x0,watY,x0,H);
        watG.addColorStop(0,"rgba(186,228,244,0.40)");
        watG.addColorStop(0.55,"rgba(166,210,232,0.28)");
        watG.addColorStop(0.88,"rgba(218,240,252,0.60)");
        watG.addColorStop(1,"rgba(244,250,255,0.78)");
        c.fillStyle=watG;c.fillRect(x0,watY,colW,H-watY);

        // Bright curved glistening water-surface meniscus band (07.jpg & 13.jpg!)
        c.strokeStyle="rgba(255,255,255,0.98)";c.lineWidth=3.6;
        c.beginPath();c.moveTo(x0+3,watY);c.quadraticCurveTo(x0+colW*0.5,watY+6,x0+colW-3,watY);c.stroke();
        c.strokeStyle="rgba(70,128,162,0.56)";c.lineWidth=2.4;
        c.beginPath();c.moveTo(x0+4,watY+4.5);c.quadraticCurveTo(x0+colW*0.5,watY+9,x0+colW-4,watY+4.5);c.stroke();

        // Tiny clinging oxygen bubbles & condensation droplets along inside wall
        c.fillStyle="rgba(255,255,255,0.82)";
        for(let b=0;b<12;b++){
          c.beginPath();c.arc(x0+10+r()*(colW-20),watY+6+r()*(H-watY-20),1.1+r()*1.8,0,pi*2);c.fill();
        }

        // Delicate leafy submerged Cabomba/Elodea fronds in select bags (organic paired leaflets!)
        if((i*2+setIdx)%3===1){
          const px=x0+colW*(0.28+r()*0.42);
          c.strokeStyle="rgba(30,122,42,0.74)";c.lineWidth=2.0;
          c.beginPath();c.moveTo(px,H*0.90);
          c.quadraticCurveTo(px+(r()-0.5)*18,H*0.72,px+(r()-0.5)*14,watY+10);c.stroke();
          for(let lf=0;lf<6;lf++){
            const ly=watY+16+lf*((H*0.86-watY-16)/6);
            const lx=px+(r()-0.5)*8;
            c.fillStyle=lf%2===0?"rgba(54,158,62,0.74)":"rgba(34,126,46,0.70)";
            c.beginPath();c.ellipse(lx-5,ly,5.5,2.4,-0.4,0,pi*2);c.fill();
            c.beginPath();c.ellipse(lx+5,ly+2,5.5,2.4,0.4,0,pi*2);c.fill();
          }
        }

        // Organic hand-scrawled blue permanent-marker price strokes (varied position/angle, zero robotic font!)
        drawHandPrice(c,pset[i],x0+colW*(0.46+r()*0.12),watY-4+(r()-0.5)*10,r);

        // Crisp diagonal polyethylene specular crinkle sheen lines
        c.strokeStyle="rgba(255,255,255,0.76)";c.lineWidth=2.4;
        c.beginPath();c.moveTo(x0+colW*0.13,H*0.12);c.quadraticCurveTo(x0+colW*0.21,H*0.48,x0+colW*0.28,H*0.86);c.stroke();
        c.strokeStyle="rgba(255,255,255,0.52)";c.lineWidth=1.8;
        c.beginPath();c.moveTo(x0+colW*0.79,H*0.16);c.quadraticCurveTo(x0+colW*0.85,H*0.54,x0+colW*0.73,H*0.88);c.stroke();

        // Thin red/blue/green rubber-band tie at very top knot
        c.fillStyle=(i+setIdx)%3===0?"rgba(196,48,38,0.85)":((i+setIdx)%3===1?"rgba(38,108,188,0.85)":"rgba(42,148,72,0.85)");
        c.fillRect(x0+colW*0.35,H*0.04,colW*0.30,4.5);
      }
    });
    const m=setIdx===0?bagPlastic:bagPlastic.clone();
    m.map=bagTex;
    m.alphaTest=0.04;
    m.transparent=true;
    m.opacity=0.84;
    m.roughness=0.05;
    m.metalness=0.14;
    m.needsUpdate=true;
    hk.shader(m,"gf-bag-sheen-"+setIdx,`
      vec3 bn=normalize(normal);
      vec3 bv=normalize(vViewPosition);
      float rim=pow(1.0-clamp(abs(dot(bn,bv)),0.0,1.0),1.8);
      outgoingLight+=vec3(0.72,0.88,0.99)*(0.56*rim);
    `);
    return m;
  });

  // 10. 6 VARIED 5-COLUMN UV-MAPPED GOLDFISH BREED TEXTURES + LUSH SUBMERGED PLANT BAG TEXTURE!
  //     Every single row & bag gets genuinely distinct breeds/colors (ZERO repeating alternate rows!)
  const breedLibrary=[
    {base:"#f45c12",belly:"#fff4e0",fin:"#ffad48",spots:"#cc1e12",specks:"#1e2022"}, // Calico tangerine-white ryukin
    {base:"#e6ecf0",belly:"#ffffff",fin:"#f28430",spots:"#d63018",specks:"#222830"}, // Tancho/Shubunkin pearl-silver & red cap
    {base:"#f5a214",belly:"#fff7d6",fin:"#ffd468",spots:"#e05a10",specks:null},      // Golden-yellow fantail
    {base:"#d82618",belly:"#ff9a72",fin:"#ff5430",spots:"#fff6e8",specks:null},      // Deep vermilion red oranda
    {base:"#282b30",belly:"#484e56",fin:"#3a4048",spots:"#121418",specks:"#d89428"}, // Jet-black telescope moor (13.jpg!)
    {base:"#f07d24",belly:"#ffe8b8",fin:"#ffd080",spots:"#f8f4ea",specks:"#202226"}, // Sarasa comet orange-and-white
    {base:"#d2b886",belly:"#f5efe2",fin:"#e8d4aa",spots:"#9e5a24",specks:"#2c3034"}, // Silver-bronze metallic koi/carp (07.jpg top!)
    {base:"#3a7cc8",belly:"#d4ecf8",fin:"#e85a20",spots:"#f4b828",specks:"#1a222c"}, // Blue/orange calico shubunkin & neon mix
    {base:"#ebe6da",belly:"#f8f6f0",fin:"#c8d2da",spots:"#242830",specks:"#e86820"}, // Panda tricolor moor
  ];
  const fishTexMats=[0,1,2,3,4,5].map(variant=>{
    const r=hk.rng(6201+variant*389);
    const tex=hk.canvas(512,128,(c,W,H)=>{
      const cw=W/5;
      for(let i=0;i<5;i++){
        const br=breedLibrary[(i*2+variant*3+Math.floor(i/2))%breedLibrary.length];
        const x0=i*cw;
        // Back-to-belly vertical color gradient
        const g=c.createLinearGradient(x0,0,x0,H);
        g.addColorStop(0,br.base);g.addColorStop(0.55,br.base);g.addColorStop(1,br.belly);
        c.fillStyle=g;c.fillRect(x0,0,cw,H);
        // Translucent flowing tail region (left 34% of UV column maps to rear tail fins!)
        const tg=c.createLinearGradient(x0,0,x0+cw*0.36,0);
        tg.addColorStop(0,br.fin);tg.addColorStop(1,"rgba(255,255,255,0)");
        c.fillStyle=tg;c.fillRect(x0,0,cw*0.36,H);
        // Organic calico blotches / scales
        c.fillStyle=br.spots;
        for(let s=0;s<4;s++){
          c.beginPath();c.ellipse(x0+cw*(0.30+r()*0.54),H*(0.20+r()*0.56),6+r()*10,5+r()*8,r()*pi,0,pi*2);c.fill();
        }
        if(br.specks){
          c.fillStyle=br.specks;
          for(let s=0;s<6;s++){
            c.beginPath();c.arc(x0+cw*(0.24+r()*0.58),H*(0.18+r()*0.60),1.8+r()*2.6,0,pi*2);c.fill();
          }
        }
        // Subtle shimmering scale highlights & crisp dark eye near snout (u ~ 0.80)
        c.fillStyle="rgba(255,255,255,0.28)";
        for(let sc=0;sc<8;sc++) c.fillRect(x0+cw*(0.36+sc*0.06),H*0.26,2,H*0.38);
        c.fillStyle="#f4f2ea";c.beginPath();c.arc(x0+cw*0.80,H*0.38,4.2,0,pi*2);c.fill();
        c.fillStyle="#101214";c.beginPath();c.arc(x0+cw*0.81,H*0.38,2.4,0,pi*2);c.fill();
      }
    });
    return new T.MeshStandardMaterial({
      map:tex,emissiveMap:tex,emissive:new T.Color(0xffffff),emissiveIntensity:0.32,
      roughness:0.26,metalness:0.06
    });
  });

  const plantBagTexMat=(()=>{
    const r=hk.rng(8411);
    const tex=hk.canvas(256,128,(c,W,H)=>{
      c.fillStyle="#1e642d";c.fillRect(0,0,W,H);
      for(let i=0;i<36;i++){
        c.strokeStyle=i%3===0?"#4ec25c":(i%3===1?"#2d8e3e":"#74d468");
        c.lineWidth=2.5+r()*3.0;
        const x=r()*W;
        c.beginPath();c.moveTo(x,H);c.quadraticCurveTo(x+(r()-0.5)*28,H*0.5,x+(r()-0.5)*24,4);c.stroke();
      }
    });
    return new T.MeshStandardMaterial({map:tex,roughness:0.42,metalness:0.02});
  })();

  // 11. CRISP FINE WELDED STAINLESS-STEEL WIRE-MESH BACKING (07.jpg & 10.jpg — real ~4.5 cm square grid!)
  const wireMeshMat=(()=>{
    const r=hk.rng(7071);
    const tex=hk.canvas(512,512,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      const cols=14,rows=22;
      const dx=W/cols,dy=H/rows;
      // Thin vertical & horizontal galvanized steel welded wires
      c.fillStyle="#bfc6ca";
      for(let i=0;i<=cols;i++){
        const x=Math.round(i*dx);
        c.fillRect(x-2,0,4,H);
        c.fillStyle="rgba(255,255,255,0.45)";c.fillRect(x-1,0,1,H);
        c.fillStyle="#bfc6ca";
      }
      for(let j=0;j<=rows;j++){
        const y=Math.round(j*dy);
        c.fillRect(0,y-2,W,4);
        c.fillStyle="rgba(255,255,255,0.45)";c.fillRect(0,y-1,W,1);
        c.fillStyle="#bfc6ca";
      }
      // Subtle dark-rust weld spots at select wire intersections + colored plastic S-hooks at top!
      for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
        if(r()>0.68){
          c.fillStyle="rgba(116,74,46,0.58)";
          c.fillRect(i*dx-3,j*dy-3,6,6);
        }
      }
      for(let h=1;h<cols;h+=2){
        c.strokeStyle=h%4===1?"#d43228":"#2478c4";c.lineWidth=4;
        c.beginPath();c.arc(h*dx,14,7,pi,pi*2);c.stroke();
      }
    });
    return new T.MeshStandardMaterial({
      map:tex,alphaTest:0.38,roughness:0.36,metalness:0.76,side:T.DoubleSide
    });
  })();

  // 12. Open Radial Wire-Cage Shopfront Wall Fan Grille (05.jpg & 10.jpg — transparent wire cage, NOT a black disc!)
  const fanGrilleMat=(()=>{
    const tex=hk.canvas(256,256,(c,W,H)=>{
      c.clearRect(0,0,W,H);
      const cx=W/2,cy=H/2,R=W*0.47;
      c.strokeStyle="#4c5258";
      // Concentric wire safety rings
      for(let k=1;k<=6;k++){
        c.lineWidth=k===6?7:3;
        c.beginPath();c.arc(cx,cy,R*(k/6),0,pi*2);c.stroke();
      }
      // 18 radial wire grille spokes
      c.lineWidth=2.4;
      for(let i=0;i<18;i++){
        const a=(pi*2*i)/18;
        c.beginPath();c.moveTo(cx+Math.cos(a)*20,cy+Math.sin(a)*20);
        c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.stroke();
      }
      // Small brushed metal center badge
      c.fillStyle="#282c30";c.beginPath();c.arc(cx,cy,22,0,pi*2);c.fill();
      c.strokeStyle="#aeb4b8";c.lineWidth=3;c.stroke();
    });
    return new T.MeshStandardMaterial({
      map:tex,alphaTest:0.38,roughness:0.38,metalness:0.72,side:T.DoubleSide
    });
  })();

  // 13. Weathered Beaded Styrofoam Box Material (10.jpg!) & Glossy Aquatic Water Surface
  const foamBoxMat=(()=>{
    const r=hk.rng(1019);
    const tex=hk.canvas(256,256,(c,W,H)=>{
      c.fillStyle="#dfe0da";c.fillRect(0,0,W,H);
      // Fine beaded expanded polystyrene texture
      for(let i=0;i<900;i++){
        const v=212+Math.floor((r()-0.5)*28);
        c.fillStyle=`rgba(${v},${v},${v-4},0.55)`;
        c.beginPath();c.arc(r()*W,r()*H,2+r()*3.5,0,pi*2);c.fill();
      }
      // Authentic Mong Kok tan/yellow packing tape vertical reinforcement strip (10.jpg!)
      c.fillStyle="rgba(216,184,116,0.72)";c.fillRect(W*0.44,0,W*0.12,H);
      // Damp grey/green splash grime near box base & subtle scuffed corners
      const bg=c.createLinearGradient(0,H*0.62,0,H);
      bg.addColorStop(0,"rgba(76,74,64,0)");bg.addColorStop(1,"rgba(64,66,58,0.42)");
      c.fillStyle=bg;c.fillRect(0,H*0.62,W,H*0.38);
      c.strokeStyle="rgba(110,112,104,0.35)";c.lineWidth=6;c.strokeRect(3,3,W-6,H-6);
    });
    return new T.MeshStandardMaterial({map:tex,roughness:0.86,metalness:0.01});
  })();

  const aquaticWaterMat=(()=>{
    const r=hk.rng(4411);
    const tex=hk.canvas(256,256,(c,W,H)=>{
      const g=c.createRadialGradient(W*0.45,H*0.45,10,W/2,H/2,W*0.65);
      g.addColorStop(0,"#1c4c3a");g.addColorStop(0.6,"#123428");g.addColorStop(1,"#0b221a");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      // Submerged dark river pebbles & floating emerald duckweed clusters
      for(let i=0;i<160;i++){
        c.fillStyle=i%3===0?"rgba(74,148,72,0.58)":"rgba(42,96,54,0.48)";
        c.beginPath();c.ellipse(r()*W,r()*H,3+r()*7,2+r()*5,r()*pi,0,pi*2);c.fill();
      }
      // Subtle glossy water-surface specular reflection streak
      c.strokeStyle="rgba(198,232,240,0.24)";c.lineWidth=14;
      c.beginPath();c.moveTo(18,H-24);c.lineTo(W-24,28);c.stroke();
    });
    return new T.MeshStandardMaterial({map:tex,roughness:0.12,metalness:0.18});
  })();

  // 14. Wrapped Under-Tank Filter-Media Bales & Shipping Cartons (14.jpg bottom left — replaces sterile white cubes!)
  const underTankPackMat=(()=>{
    const r=hk.rng(1414);
    const tex=hk.canvas(256,128,(c,W,H)=>{
      c.fillStyle="#c9c4b8";c.fillRect(0,0,W,H);
      // Stacked translucent plastic-wrapped filter bales with horizontal creases & shadows
      for(let row=0;row<3;row++){
        const y=row*(H/3);
        const g=c.createLinearGradient(0,y,0,y+H/3);
        g.addColorStop(0,"#dcd8ce");g.addColorStop(0.6,"#bdb8ac");g.addColorStop(1,"#8c877c");
        c.fillStyle=g;c.fillRect(2,y+2,W-4,H/3-4);
        c.strokeStyle="rgba(255,255,255,0.45)";c.lineWidth=2;
        c.beginPath();c.moveTo(12,y+8);c.lineTo(W-16,y+H/3-10);c.stroke();
      }
      // Right-hand tan corrugated shipping carton edge with brown tape
      c.fillStyle="#9c7e5a";c.fillRect(W*0.72,4,W*0.26,H-8);
      c.fillStyle="#c8a878";c.fillRect(W*0.82,4,10,H-8);
      for(let i=0;i<180;i++){
        c.fillStyle="rgba(40,36,30,0.08)";c.fillRect(r()*W,r()*H,4,3);
      }
    });
    return new T.MeshStandardMaterial({map:tex,roughness:0.74,metalness:0.04});
  })();

  // 15. 8 GENUINELY DISTINCT Mong Kok residential window bay CanvasTextures!
  function makeWindowStyle(styleIdx){
    const r=hk.rng(3301+styleIdx*419);
    const tex=hk.canvas(256,192,(c,W,H)=>{
      const styles=[
        {frame:"#aeb4b8",glass:"#1e2a32",panes:4,curtain:"blind",curtainCol:"#d4d0c4",transom:0.24},
        {frame:"#262a2e",glass:"#172129",panes:4,curtain:"drapeL",curtainCol:"#c9beab",transom:0.26,grille:true},
        {frame:"#4c6b5d",glass:"#1c282e",panes:4,curtain:"both",curtainCol:"#ddd5c7",transom:0.25},
        {frame:"#cdd0cc",glass:"#243038",panes:3,curtain:"drapeR",curtainCol:"#98a8b2",transom:0.22,warm:true},
        {frame:"#383634",glass:"#121a20",panes:5,curtain:"half",curtainCol:"#9d8c78",transom:0.28,grille:true},
        {frame:"#7b8285",glass:"#58666a",panes:2,louvre:true,transom:0.0},
        {frame:"#2d3336",glass:"#18232b",panes:6,curtain:"blind",curtainCol:"#c5c0b5",transom:0.24,grille:true},
        {frame:"#d4d6d2",glass:"#26333a",panes:5,curtain:"closed",curtainCol:"#c8bea8",transom:0.22},
      ];
      const s=styles[styleIdx%styles.length];
      c.fillStyle="#181c20";c.fillRect(0,0,W,H);
      const pad=8;
      const g=c.createLinearGradient(0,pad,0,H-pad);
      if(s.louvre){
        g.addColorStop(0,"#7e8c8e");g.addColorStop(0.5,"#637174");g.addColorStop(1,"#4d595c");
      }else if(s.warm){
        g.addColorStop(0,"#34424b");g.addColorStop(0.55,"#3b3830");g.addColorStop(1,"#221e1a");
      }else{
        g.addColorStop(0,"#2e3e48");g.addColorStop(0.5,s.glass);g.addColorStop(1,"#10151a");
      }
      c.fillStyle=g;c.fillRect(pad,pad,W-pad*2,H-pad*2);

      if(s.louvre){
        for(let y=pad+6;y<H-pad;y+=12){
          c.fillStyle="rgba(225,235,236,0.28)";c.fillRect(pad+4,y,W-pad*2-8,3);
          c.fillStyle="rgba(20,28,30,0.45)";c.fillRect(pad+4,y+9,W-pad*2-8,2);
        }
      }else{
        c.fillStyle="rgba(215,205,188,0.12)";
        c.fillRect(pad+10,pad+18,W-pad*2-20,H*0.24);
        if(s.curtain==="blind"){
          const drop=H*(0.38+r()*0.32);
          c.fillStyle=s.curtainCol;c.globalAlpha=0.72;
          c.fillRect(pad+4,pad+4,W-pad*2-8,drop);
          c.fillStyle="rgba(35,38,40,0.28)";
          for(let y=pad+8;y<pad+drop;y+=7) c.fillRect(pad+4,y,W-pad*2-8,2);
          c.globalAlpha=1;
        }else if(s.curtain==="drapeL"){
          c.fillStyle=s.curtainCol;c.globalAlpha=0.76;
          c.fillRect(pad+4,pad+4,(W-pad*2)*0.48,H-pad*2-8);
          c.fillStyle="rgba(40,35,30,0.20)";
          for(let x=pad+12;x<W*0.48;x+=14) c.fillRect(x,pad+4,5,H-pad*2-8);
          c.globalAlpha=1;
        }else if(s.curtain==="drapeR"){
          c.fillStyle=s.curtainCol;c.globalAlpha=0.74;
          c.fillRect(W*0.44,pad+4,W*0.56-pad-4,H-pad*2-8);
          c.fillStyle="rgba(30,36,44,0.18)";
          for(let x=W*0.48;x<W-pad;x+=14) c.fillRect(x,pad+4,5,H-pad*2-8);
          c.globalAlpha=1;
        }else if(s.curtain==="both"){
          c.fillStyle=s.curtainCol;c.globalAlpha=0.70;
          c.fillRect(pad+4,pad+4,(W-pad*2)*0.30,H-pad*2-8);
          c.fillRect(W-pad-4-(W-pad*2)*0.30,pad+4,(W-pad*2)*0.30,H-pad*2-8);
          c.globalAlpha=1;
        }else if(s.curtain==="closed"){
          c.fillStyle=s.curtainCol;c.globalAlpha=0.80;
          c.fillRect(pad+4,pad+4,W-pad*2-8,H-pad*2-8);
          c.fillStyle="rgba(45,40,35,0.16)";
          for(let x=pad+14;x<W-pad;x+=18) c.fillRect(x,pad+4,6,H-pad*2-8);
          c.globalAlpha=1;
        }else if(s.curtain==="half"){
          c.fillStyle=s.curtainCol;c.globalAlpha=0.58;
          c.fillRect(pad+4,H*0.48,W-pad*2-8,H*0.52-pad-4);
          c.globalAlpha=1;
        }
      }
      c.strokeStyle="rgba(180,200,212,0.12)";c.lineWidth=16;
      c.beginPath();c.moveTo(W*0.12,H-pad);c.lineTo(W*0.48,pad);c.stroke();
      c.lineWidth=8;
      c.beginPath();c.moveTo(W*0.55,H-pad);c.lineTo(W*0.78,pad);c.stroke();

      if(s.grille){
        c.fillStyle="rgba(22,24,26,0.72)";
        for(let x=pad+16;x<W-pad-10;x+=18) c.fillRect(x,pad,2,H-pad*2);
        c.fillRect(pad,H*0.56,W-pad*2,2);
      }
      c.strokeStyle=s.frame;c.lineWidth=10;c.strokeRect(pad,pad,W-pad*2,H-pad*2);
      c.fillStyle=s.frame;
      for(let p=1;p<s.panes;p++){
        const mx=pad+(W-pad*2)*p/s.panes;
        c.fillRect(mx-3,pad,6,H-pad*2);
      }
      if(s.transom>0){
        const ty=pad+(H-pad*2)*s.transom;
        c.fillRect(pad,ty-3,W-pad*2,6);
      }
      const dg=c.createLinearGradient(0,H-36,0,H-pad);
      dg.addColorStop(0,"rgba(24,22,18,0)");dg.addColorStop(1,"rgba(24,22,18,0.34)");
      c.fillStyle=dg;c.fillRect(pad,H-36,W-pad*2,30);
    });
    return new T.MeshStandardMaterial({
      map:tex,roughness:styleIdx===5?0.68:0.32,metalness:0.14
    });
  }
  const windowStyleMats=Array.from({length:8},(_,i)=>makeWindowStyle(i));

  // 15b. Curved 90° multi-pane casement window band textures (14-16 panes for 49 Bute St & Ming Fat!)
  function makeCurvedWindowBand(idx){
    const r=hk.rng(4920+idx*173);
    const cfgs=[
      {frame:"#b8bbb5",dark:"#20272c",panes:14,curtains:["#d2cdc0","#b8b0a0","#c8c4b8"],grille:false},
      {frame:"#262a2c",dark:"#141b20",panes:16,curtains:["#aba392","#7b766c","#c5beb0"],grille:true},
      {frame:"#2b2e30",dark:"#161e24",panes:16,curtains:["#c0b8a8","#8e877c","#b6a994"],grille:true},
      {frame:"#c5c8c4",dark:"#232e36",panes:14,curtains:["#d8d4ca","#b5bcc0","#c9c3b6"],grille:false},
      {frame:"#383c3c",dark:"#141a1e",panes:12,curtains:["#9a9484","#7e8880","#b5ad9c"],grille:true},
    ];
    const cfg=cfgs[idx%cfgs.length];
    const tex=hk.canvas(512,160,(c,W,H)=>{
      c.fillStyle="#12161a";c.fillRect(0,0,W,H);
      const pw=W/cfg.panes;
      for(let p=0;p<cfg.panes;p++){
        const x=p*pw;
        const shade=0.72+r()*0.55;
        const g=c.createLinearGradient(0,6,0,H-6);
        g.addColorStop(0,`rgb(${Math.round(52*shade)},${Math.round(64*shade)},${Math.round(70*shade)})`);
        g.addColorStop(0.55,cfg.dark);
        g.addColorStop(1,"#0d1115");
        c.fillStyle=g;c.fillRect(x+2,6,pw-4,H-12);
        const roll=r();
        if(roll<0.42){
          c.fillStyle=cfg.curtains[Math.floor(r()*cfg.curtains.length)];
          c.globalAlpha=0.58+r()*0.26;
          c.fillRect(x+3,8,pw-6,H*(0.45+r()*0.44));
          c.fillStyle="rgba(25,22,20,0.20)";
          for(let yy=14;yy<H*0.8;yy+=9) c.fillRect(x+3,yy,pw-6,2);
          c.globalAlpha=1;
        }else if(roll<0.62){
          c.fillStyle="rgba(205,190,162,0.22)";
          c.fillRect(x+4,H*0.20,pw-8,H*0.50);
        }
        c.strokeStyle="rgba(185,198,204,0.11)";c.lineWidth=7;
        c.beginPath();c.moveTo(x+3,H-8);c.lineTo(x+pw-3,10);c.stroke();
        if(cfg.grille){
          c.fillStyle="rgba(18,20,22,0.78)";
          c.fillRect(x+pw*0.33,6,2,H-12);c.fillRect(x+pw*0.66,6,2,H-12);
          c.fillRect(x+2,H*0.60,pw-4,2);
        }
        c.strokeStyle=cfg.frame;c.lineWidth=4;c.strokeRect(x+2,5,pw-4,H-10);
      }
      c.fillStyle=cfg.frame;
      c.fillRect(0,H*0.28,W,6);c.fillRect(0,0,W,7);c.fillRect(0,H-7,W,7);
    });
    return new T.MeshStandardMaterial({map:tex,roughness:0.32,metalness:0.16});
  }
  const curvedWinMats=[0,1,2,3,4].map(makeCurvedWindowBand);

  // 16. PHOTOREALISTIC 1024x512 3-TIER MULTI-COMPARTMENT AQUARIUM TANK WALLS (matches 14.jpg closely!)
  //     White glazed ceramic tile strip lit by overhead T5 LED lamps between every tier, deep rich water tones,
  //     thin silicone dividers, vertical grey airlift pipes, dense shimmering micro-fish swarms — ZERO cartoon ovals!
  const tankCanvasMats=[];
  function makeTankTexture(theme){
    const palettes=[
      // 0: Classic 14.jpg goldfish gallery (pale-blue/slate back walls, amber/orange/gold/calico/black-moor swarms!)
      {back:"#d8e4ea",top:"#34829c",mid:"#154460",bot:"#0a2030",tile:"#dbe6ec",fish:["#ff5a10","#f29818","#1e2226","#e8e4dc","#d82814","#c87420"]},
      // 1: Lush planted emerald aquascape gallery (mossy dark emerald water, driftwood, neon/golden micro-schools!)
      {back:"#d0e4dc",top:"#28725a",mid:"#124436",bot:"#08221a",tile:"#d6e4dc",fish:["#ff6e1c","#ffe048","#54e8ff","#f0f4f0","#e84820","#283028"]},
      // 2: Deep marine & cichlid cobalt gallery (rich deep sapphire-teal water, coral rock & silver/yellow/blue fish!)
      {back:"#d4dce8",top:"#265e9e",mid:"#103066",bot:"#071838",tile:"#d4deec",fish:["#ffaa18","#f0f4f8","#ff5018","#70d8ff","#e8d444","#262c38"]},
      // 3: Warm crystal community & shrimp tank gallery (warm olive-teal water, moss & copper/amber/red schools!)
      {back:"#e4e0d4",top:"#387872",mid:"#1c4648",bot:"#0c2426",tile:"#e2e0d6",fish:["#ff5818","#e89830","#c82418","#edeae0","#303838","#f2c240"]},
    ];
    const pal=palettes[theme%4];
    const r=hk.rng(9101+theme*317);
    const tex=hk.canvas(1024,512,(c,W,H)=>{
      c.fillStyle="#121619";c.fillRect(0,0,W,H);
      const rows=3,cols=7,bandH=34;
      const tierH=(H-bandH*rows-10)/rows;
      const cellW=(W-16)/cols;
      for(let ry=0;ry<rows;ry++){
        const yBand=4+ry*(tierH+bandH);
        const yTank=yBand+bandH;
        // 1) Dark steel structural rack beam + illuminated white-tiled backstrip & T5 LED lamp housings (14.jpg!)
        c.fillStyle="#181c20";c.fillRect(0,yBand,W,12);
        const tg=c.createLinearGradient(0,yBand+12,0,yTank);
        tg.addColorStop(0,"#eef6fa");tg.addColorStop(0.55,pal.tile);tg.addColorStop(1,"#98aab4");
        c.fillStyle=tg;c.fillRect(6,yBand+12,W-12,bandH-12);
        // Subtle vertical white ceramic tile grout joints on backstrip
        c.fillStyle="rgba(60,72,82,0.18)";
        for(let tx=28;tx<W;tx+=32) c.fillRect(tx,yBand+12,1,bandH-12);
        // Bright aluminum LED strip fixtures mounted under the steel beam
        for(let lx=26;lx<W-40;lx+=140){
          c.fillStyle="#3a4046";c.fillRect(lx,yBand+10,104,7);
          c.fillStyle="#ffffff";c.fillRect(lx+4,yBand+14,96,4);
        }

        // 2) 7 glass tank compartments per tier with deep realistic water, substrate, pipes & dense tiny fish schools!
        for(let cx=0;cx<cols;cx++){
          const x=8+cx*cellW;
          const cw=cellW-4;
          // Distinct subtle water depth & tint variation per compartment (14.jpg!)
          const g=c.createLinearGradient(x,yTank,x,yTank+tierH);
          const brightShift=(cx+ry)%3===0;
          g.addColorStop(0,brightShift?"#5aa4bc":pal.top);
          g.addColorStop(0.14,pal.top);
          g.addColorStop(0.58,pal.mid);
          g.addColorStop(1,pal.bot);
          c.fillStyle=g;c.fillRect(x,yTank,cw,tierH);

          // Shimmering bright water surface meniscus & ripples (14.jpg!)
          c.fillStyle="rgba(230,248,255,0.58)";c.fillRect(x+2,yTank+1,cw-4,5);
          c.fillStyle="rgba(255,255,255,0.28)";
          for(let wv=0;wv<5;wv++) c.fillRect(x+8+r()*(cw-36),yTank+6+wv*2,16+r()*24,1.5);

          // Textured dark river-gravel / coral substrate along bottom
          const subH=12+r()*10;
          c.fillStyle="rgba(20,24,22,0.74)";c.fillRect(x,yTank+tierH-subH,cw,subH);
          for(let g0=0;g0<22;g0++){
            c.fillStyle=g0%2===0?"rgba(128,118,98,0.45)":"rgba(68,62,52,0.55)";
            c.fillRect(x+2+r()*(cw-6),yTank+tierH-subH+r()*subH,3+r()*4,2+r()*3);
          }

          // Vertical thin grey PVC airlift/filter pipe & dark sponge filter in tank corner (14.jpg!)
          const pipeX=cx%2===0?(x+8):(x+cw-11);
          c.fillStyle="rgba(162,174,182,0.46)";c.fillRect(pipeX,yTank+4,4,tierH-18);
          c.fillStyle="rgba(24,28,30,0.68)";c.fillRect(pipeX-4,yTank+tierH-34,12,22);

          // Delicate organic submerged aquatic stems/moss clumps in select compartments
          if((cx+ry+theme)%2===0){
            for(let pl=0;pl<7;pl++){
              const px=x+12+r()*(cw-24),ph=24+r()*(tierH*0.56);
              c.strokeStyle=pl%2===0?"rgba(46,154,78,0.72)":"rgba(28,108,52,0.72)";
              c.lineWidth=1.8+r()*1.6;
              c.beginPath();c.moveTo(px,yTank+tierH-10);
              c.quadraticCurveTo(px+(r()-0.5)*18,yTank+tierH-ph*0.5,px+(r()-0.5)*16,yTank+tierH-ph);
              c.stroke();
            }
          }

          // Rising delicate aeration micro-bubbles from airlift corner
          c.fillStyle="rgba(220,246,255,0.48)";
          for(let b=0;b<14;b++){
            c.beginPath();c.arc(pipeX+(r()-0.5)*10,yTank+14+b*8.5,0.9+r()*1.3,0,pi*2);c.fill();
          }

          // Rich deep interior tank vignette + dark background rock/driftwood silhouette for true aquarium depth (14.jpg!)
          const depthV=c.createRadialGradient(x+cw*0.5,yTank+tierH*0.42,cw*0.1,x+cw*0.5,yTank+tierH*0.5,cw*0.85);
          depthV.addColorStop(0,"rgba(0,0,0,0)");depthV.addColorStop(1,"rgba(4,12,18,0.42)");
          c.fillStyle=depthV;c.fillRect(x,yTank,cw,tierH);

          // Dense vibrant naturalistic schooling shoals (42–75 shimmering micro-fish clustered densely like 14.jpg!)
          const isOrangeGoldfishTank=(ry===2&&cx>=3)||(ry===0&&cx===1)||(ry===1&&cx===2);
          const nf=(isOrangeGoldfishTank?58:38)+Math.floor(r()*26);
          const primaryCol=isOrangeGoldfishTank?"#ff5410":pal.fish[(ry*3+cx)%pal.fish.length];
          const secondCol=isOrangeGoldfishTank?"#f49818":pal.fish[(ry*3+cx+2)%pal.fish.length];
          const clusterY=yTank+tierH*(isOrangeGoldfishTank?0.58:(0.36+r()*0.34));
          for(let fi=0;fi<nf;fi++){
            const fx=x+7+r()*(cw-14);
            const fy=Math.max(yTank+12,Math.min(yTank+tierH-14,clusterY+(r()-0.5)*tierH*0.64));
            const fsz=1.7+r()*2.5,dir=r()>0.45?1:-1;
            const fc=r()>0.26?primaryCol:(r()>0.45?secondCol:pal.fish[Math.floor(r()*pal.fish.length)]);
            c.fillStyle=fc;
            c.beginPath();c.ellipse(fx,fy,fsz*1.45,fsz*0.72,(r()-0.5)*0.45,0,pi*2);c.fill();
            c.beginPath();c.moveTo(fx-dir*fsz*1.1,fy);
            c.lineTo(fx-dir*fsz*2.3,fy-fsz*0.85);c.lineTo(fx-dir*fsz*2.3,fy+fsz*0.85);c.closePath();c.fill();
            c.fillStyle="rgba(255,255,255,0.34)";
            c.fillRect(fx-fsz*0.4,fy-fsz*0.2,fsz*0.8,fsz*0.35);
          }

          // Sharp dark silicone glass divider seam & subtle oblique specular sheen inside glass
          c.strokeStyle="rgba(14,18,22,0.92)";c.lineWidth=3.5;c.strokeRect(x,yTank,cw,tierH);
          const gloss=c.createLinearGradient(x,yTank,x+cw,yTank+tierH);
          gloss.addColorStop(0,"rgba(255,255,255,0.14)");gloss.addColorStop(0.35,"rgba(255,255,255,0)");
          gloss.addColorStop(0.75,"rgba(255,255,255,0)");gloss.addColorStop(1,"rgba(200,235,255,0.10)");
          c.fillStyle=gloss;c.fillRect(x+2,yTank+2,cw-4,tierH-4);
        }
      }
    });
    const m=new T.MeshStandardMaterial({
      map:tex,emissiveMap:tex,emissive:new T.Color(0xffffff),emissiveIntensity:0.84,
      roughness:0.14,metalness:0.08
    });
    tankCanvasMats.push(m);
    return m;
  }
  const tankMats=[0,1,2,3].map(makeTankTexture);

  // 17. Bute Street, Pharmacy & Aquarium Shop Interior Backdrops
  // A. 北京同仁堂 traditional dark mahogany 百子櫃 (09.jpg & 16.jpg!)
  const trtCabinetMat=(()=>{
    const tex=hk.canvas(256,256,(c,W,H)=>{
      c.fillStyle="#3a1e10";c.fillRect(0,0,W,H);
      const g=c.createLinearGradient(0,0,0,36);
      g.addColorStop(0,"#ffe0a0");g.addColorStop(1,"#8a5220");
      c.fillStyle=g;c.fillRect(0,0,W,36);
      const cols=8,rows=7,top=42,dw=W/cols,dh=(H-top-36)/rows;
      for(let ry=0;ry<rows;ry++)for(let cx=0;cx<cols;cx++){
        const x=cx*dw,y=top+ry*dh;
        c.fillStyle=(ry+cx)%2===0?"#542d18":"#4b2714";
        c.fillRect(x+2,y+2,dw-4,dh-4);
        c.strokeStyle="#261208";c.lineWidth=2;c.strokeRect(x+2,y+2,dw-4,dh-4);
        c.fillStyle="#d4aa4c";c.beginPath();c.arc(x+dw*0.5,y+dh*0.64,3,0,pi*2);c.fill();
        c.fillStyle="#e2cfa2";c.fillRect(x+5,y+5,dw*0.30,dh*0.36);c.fillRect(x+dw*0.64,y+5,dw*0.28,dh*0.36);
      }
      c.fillStyle="#2e180c";c.fillRect(0,H-36,W,36);
      for(let i=0;i<6;i++){
        c.fillStyle=i%2===0?"#a8241c":"#d4a846";
        c.fillRect(14+i*40,H-32,26,24);
      }
    });
    return new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:new T.Color(0xffe0b0),emissiveIntensity:0.46,roughness:0.55});
  })();

  // B. 金華冰廳 rich classic HK Cha Chaan Teng interior + illuminated golden pineapple-bun showcase (16.jpg & eye-near 214°!)
  const bakeryInteriorMat=(()=>{
    const r=hk.rng(4747);
    const tex=hk.canvas(512,256,(c,W,H)=>{
      // Warm glowing vintage Mong Kok tea-cafe tiled wall + receding warm dining room ceiling & lights!
      const bg=c.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,"#fff2cc");bg.addColorStop(0.35,"#e6d6b4");bg.addColorStop(1,"#7a6852");
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      // Glossy vintage sage-cream wall tiles (upper half)
      for(let ty=0;ty<128;ty+=16){
        for(let tx=0;tx<W;tx+=24){
          c.fillStyle=(tx+ty)%48===0?"#ece4ce":"#e2d8be";
          c.fillRect(tx+1,ty+1,22,14);
        }
      }
      // Warm glowing ceiling fluorescent fixtures & retro wooden wall paneling / framed mirror panels
      for(const lx of [76,220,380]){
        c.fillStyle="#fffbe6";c.fillRect(lx,6,92,8);
      }
      // Framed retro wall mirror & dark teak cafe wainscoting (authentic Cha Chaan Teng — NO blank orange striped blocks!)
      c.fillStyle="#5a361e";c.fillRect(18,22,150,76);
      const mg=c.createLinearGradient(24,28,162,92);
      mg.addColorStop(0,"#d8e2e4");mg.addColorStop(0.5,"#98a6aa");mg.addColorStop(1,"#5a6468");
      c.fillStyle=mg;c.fillRect(24,28,138,64);
      // Warm lit teak cafe booths & marble-top tables visible in depth on right half
      c.fillStyle="#2e5642";c.fillRect(184,68,68,54);c.fillRect(284,68,68,54);c.fillRect(390,68,94,54);
      c.fillStyle="#ede6d6";c.fillRect(252,86,32,36);c.fillRect(352,86,38,36);
      c.fillStyle="#6c3e20";c.fillRect(184,56,300,12);
      // Stainless-steel illuminated 3-tier bakery vitrine bursting with textured pineapple buns (菠蘿包) & egg tarts!
      c.fillStyle="#8a9096";c.fillRect(10,122,W-20,128);
      c.strokeStyle="#4c5258";c.lineWidth=4;c.strokeRect(10,122,W-20,128);
      for(let tier=0;tier<3;tier++){
        const ty=130+tier*39;
        // Warm halogen bakery showcase light
        const lg=c.createLinearGradient(0,ty,0,ty+33);
        lg.addColorStop(0,"#fff8da");lg.addColorStop(0.5,"#f0d8a0");lg.addColorStop(1,"#c8a468");
        c.fillStyle=lg;c.fillRect(18,ty,W-36,33);
        // Stainless steel baking trays
        c.fillStyle="#a8b0b6";c.fillRect(22,ty+26,W-44,6);
        for(let b=0;b<13;b++){
          const bx=38+b*35+(r()-0.5)*3;
          if(tier===1){
            // Fluted silver foil cups + glossy golden-yellow egg tarts!
            c.fillStyle="#c0c6ca";c.fillRect(bx-10,ty+18,20,9);
            c.fillStyle="#e2961c";c.beginPath();c.ellipse(bx,ty+18,11,5,0,0,pi*2);c.fill();
            c.fillStyle="#ffd238";c.beginPath();c.ellipse(bx,ty+17,7.5,3.5,0,0,pi*2);c.fill();
          }else{
            // Crusty golden-brown cracked-top pineapple buns!
            c.fillStyle="#b8681c";c.beginPath();c.ellipse(bx,ty+19,13,9,0,0,pi*2);c.fill();
            c.fillStyle="#e6a434";c.beginPath();c.ellipse(bx,ty+15,10,5.5,0,0,pi*2);c.fill();
            c.fillStyle="#f8d26c";c.fillRect(bx-5,ty+12,4,3);c.fillRect(bx+2,ty+13,4,3);
          }
        }
      }
    });
    return new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:new T.Color(0xffeac0),emissiveIntensity:0.56,roughness:0.46});
  })();

  // C. 明昇找換店 money-exchange interior counter & compact wall-mounted LED rate board (symbols + digits only, 16.jpg!)
  //    Sized realistically on upper wall above teller window so glass mullions NEVER slice through giant orange digits!
  const exchangeInteriorMat=(()=>{
    const tex=hk.canvas(512,256,(c,W,H)=>{
      // Warm cream-tiled exchange interior wall + dark teak wainscoting
      const bg=c.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,"#ece2cc");bg.addColorStop(0.55,"#d8cdb4");bg.addColorStop(1,"#524a42");
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      for(let y=0;y<135;y+=16)for(let x=0;x<W;x+=28){
        c.fillStyle=(x+y)%56===0?"#e6dcc4":"#ded2b8";c.fillRect(x+1,y+1,26,14);
      }
      // Compact realistic wall-mounted dark LED exchange rate display (upper left-of-center & right-of-center!)
      for(const bx of [28,W*0.54]){
        const bw=W*0.40,bh=88;
        c.fillStyle="#16191c";c.fillRect(bx,22,bw,bh);
        c.strokeStyle="#c89a28";c.lineWidth=4;c.strokeRect(bx,22,bw,bh);
        const syms=["$","¥","€","£"];
        const rates=["7.81  7.83","0.051 0.053","8.44  8.52","9.92  10.04"];
        c.font="bold 14px monospace";c.textBaseline="middle";
        for(let i=0;i<4;i++){
          c.fillStyle="#ffcf44";c.textAlign="left";c.fillText(syms[i],bx+10,36+i*19);
          c.fillStyle="#ff5a3c";c.textAlign="right";c.fillText(rates[i],bx+bw-10,36+i*19);
        }
      }
      // Security glass teller partition + stainless cash tray & dark counter base
      c.fillStyle="rgba(164,194,206,0.52)";c.fillRect(14,124,W-28,64);
      c.strokeStyle="#5c666c";c.lineWidth=4;c.strokeRect(14,124,W-28,64);
      c.fillStyle="#283036";c.beginPath();c.arc(W*0.26,154,14,0,pi*2);c.fill();
      c.beginPath();c.arc(W*0.74,154,14,0,pi*2);c.fill();
      c.fillStyle="#3a4046";c.fillRect(0,188,W,68);
      c.fillStyle="#c8ced2";c.fillRect(W*0.18,184,W*0.16,10);c.fillRect(W*0.66,184,W*0.16,10);
    });
    return new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:new T.Color(0xfff0d0),emissiveIntensity:0.46,roughness:0.45});
  })();

  // D. Photorealistic 512x512 Dark-Steel Mong Kok Aquarium Supply Racks (matches 10.jpg & 20.jpg right side — ZERO cartoon bookshelves!)
  function makeSupplyShelf(seed,darkBack){
    const r=hk.rng(seed);
    const mutedPacks=["#a8422c","#295880","#bc8c28","#2c6844","#cec8ba","#745234","#3d4c56","#823440","#dad0b4","#b66424"];
    const tex=hk.canvas(512,512,(c,W,H)=>{
      c.fillStyle=darkBack?"#1c2126":"#252b30";c.fillRect(0,0,W,H);
      for(let row=0;row<6;row++){
        const y=12+row*82,sh=68;
        // Deep recessed shelf shadow gradient (dark under upper shelf lip, lit toward front edge)
        const sg=c.createLinearGradient(0,y,0,y+sh);
        sg.addColorStop(0,"#111518");sg.addColorStop(0.28,darkBack?"#20262b":"#2b3136");sg.addColorStop(1,"#1d2226");
        c.fillStyle=sg;c.fillRect(14,y,W-28,sh);
        // Subtle pegboard / back-rack grid shadows
        c.fillStyle="rgba(255,255,255,0.04)";
        for(let gx=24;gx<W-24;gx+=18) c.fillRect(gx,y+4,2,sh-8);
        let x=20;
        while(x<W-34){
          const kind=Math.floor(r()*5);
          if(kind===0){
            // Cylindrical shaded fish-food tub with 3D cylindrical highlight, black screw lid & multi-line printed label
            const pw=20+Math.floor(r()*16),ph=30+Math.floor(r()*22);
            const col=mutedPacks[Math.floor(r()*mutedPacks.length)];
            const cg=c.createLinearGradient(x,0,x+pw,0);
            cg.addColorStop(0,"rgba(0,0,0,0.36)");cg.addColorStop(0.32,"rgba(255,255,255,0.22)");cg.addColorStop(1,"rgba(0,0,0,0.42)");
            c.fillStyle=col;c.fillRect(x,y+sh-ph,pw,ph);
            c.fillStyle=cg;c.fillRect(x,y+sh-ph,pw,ph);
            c.fillStyle="#181c20";c.fillRect(x-1,y+sh-ph-5,pw+2,6);
            c.fillStyle="rgba(246,242,232,0.82)";c.fillRect(x+2,y+sh-ph+7,pw-4,Math.max(10,ph*0.42));
            c.fillStyle="rgba(32,36,42,0.55)";c.fillRect(x+4,y+sh-ph+11,pw-8,2.5);c.fillRect(x+4,y+sh-ph+16,pw-10,2);
            x+=pw+5;
          }else if(kind===1){
            // Stacked translucent plastic specimen / betta cups with bright glossy rim (20.jpg right rack!)
            const pw=26+Math.floor(r()*14),ph=20+Math.floor(r()*14);
            for(let st=0;st<2;st++){
              const cy=y+sh-ph-st*(ph-4);
              if(cy<y+4) break;
              c.fillStyle="rgba(216,236,246,0.34)";c.fillRect(x,cy,pw,ph);
              c.strokeStyle="rgba(240,250,255,0.58)";c.lineWidth=1.5;c.strokeRect(x,cy,pw,ph);
              c.fillStyle="rgba(255,255,255,0.52)";c.fillRect(x+2,cy+2,pw-4,3);
              c.fillStyle="rgba(120,175,196,0.28)";c.fillRect(x+2,cy+ph*0.45,pw-4,ph*0.50);
            }
            x+=pw+6;
          }else if(kind===2){
            // Boxed aquarium filter / pump carton with dark side shading, photo graphic block & fine text lines
            const pw=34+Math.floor(r()*24),ph=34+Math.floor(r()*24);
            const col=mutedPacks[Math.floor(r()*mutedPacks.length)];
            c.fillStyle=col;c.fillRect(x,y+sh-ph,pw,ph);
            c.fillStyle="rgba(0,0,0,0.30)";c.fillRect(x+pw-7,y+sh-ph,7,ph);
            c.fillStyle="rgba(248,246,238,0.84)";c.fillRect(x+4,y+sh-ph+5,pw-14,ph*0.36);
            c.fillStyle="rgba(30,72,110,0.55)";c.fillRect(x+6,y+sh-ph+7,pw-18,ph*0.20);
            c.fillStyle="rgba(255,255,255,0.45)";c.fillRect(x+4,y+sh-ph+ph*0.52,pw-16,3);
            c.fillRect(x+4,y+sh-ph+ph*0.64,pw-20,2);
            x+=pw+6;
          }else if(kind===3){
            // Twin amber/emerald water-conditioner dropper bottles with white nozzle caps & crisp labels
            for(let bt=0;bt<2&&x<W-26;bt++){
              const pw=14+Math.floor(r()*5),ph=32+Math.floor(r()*16);
              c.fillStyle=bt===0?"#6e461e":"#245236";c.fillRect(x,y+sh-ph+8,pw,ph-8);
              c.fillStyle="rgba(255,255,255,0.22)";c.fillRect(x+2,y+sh-ph+9,3,ph-11);
              c.fillStyle="#dcdad2";c.fillRect(x+3,y+sh-ph,pw-6,9);
              c.fillStyle="#eee9da";c.fillRect(x+1,y+sh-ph+15,pw-2,12);
              c.fillStyle="#b82c22";c.fillRect(x+2,y+sh-ph+17,pw-4,3);
              x+=pw+3;
            }
            x+=3;
          }else{
            // Hanging blister-pack cards (airline tubing, airstones, fish nets!)
            const pw=22+Math.floor(r()*10),ph=44+Math.floor(r()*16);
            c.fillStyle="#e2dfd6";c.fillRect(x,y+6,pw,ph);
            c.fillStyle=mutedPacks[Math.floor(r()*mutedPacks.length)];c.fillRect(x,y+6,pw,12);
            c.fillStyle="rgba(180,214,228,0.52)";c.fillRect(x+3,y+21,pw-6,ph-25);
            c.strokeStyle="rgba(255,255,255,0.68)";c.lineWidth=1.5;c.strokeRect(x+3,y+21,pw-6,ph-25);
            x+=pw+5;
          }
        }
        // Heavy dark-steel shelf edge with brushed top highlight & drop shadow underneath
        c.fillStyle="#14181c";c.fillRect(10,y+sh,W-20,10);
        c.fillStyle="#4c545c";c.fillRect(10,y+sh,W-20,3);
        const drop=c.createLinearGradient(0,y+sh+10,0,y+sh+20);
        drop.addColorStop(0,"rgba(0,0,0,0.52)");drop.addColorStop(1,"rgba(0,0,0,0)");
        c.fillStyle=drop;c.fillRect(14,y+sh+10,W-28,10);
      }
      // Heavy slotted angle-iron rack uprights
      c.fillStyle="#15191d";c.fillRect(0,0,14,H);c.fillRect(W-14,0,14,H);
      c.fillStyle="#3a4248";c.fillRect(11,0,3,H);c.fillRect(W-14,0,3,H);
    });
    return new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:new T.Color(0xfff4e2),emissiveIntensity:0.32,roughness:0.56});
  }
  const retailShelfMat=makeSupplyShelf(5155,false);
  const retailShelfMat2=makeSupplyShelf(6721,true);

  // E. Authentic Hong Kong Pharmacy / Dispensary Shelves for 三英大藥行 (17.jpg — ZERO fish, warm bright dispensary!)
  const pharmacyShelfMat=(()=>{
    const r=hk.rng(1581);
    const medCols=["#f2f4f6","#d62c24","#1e5ea8","#1c7c4e","#e8b62c","#f5efe0","#c84228","#2a7a88","#eceae2"];
    const tex=hk.canvas(512,256,(c,W,H)=>{
      // Crisp bright warm-white illuminated pharmacy wall cabinetry
      c.fillStyle="#f4f2ea";c.fillRect(0,0,W,H);
      // Glowing warm-white overhead dispensary fascia valance
      c.fillStyle="#ffffff";c.fillRect(0,0,W,20);
      c.fillStyle="#1b744c";c.fillRect(0,18,W,6);
      // 6 clean white backlit medicine shelves packed tightly with organized pharmaceutical cartons & amber bottles!
      for(let row=0;row<6;row++){
        const y=28+row*37,sh=31;
        const sg=c.createLinearGradient(0,y,0,y+sh);
        sg.addColorStop(0,"#d8ddd8");sg.addColorStop(0.25,"#f4f5f0");sg.addColorStop(1,"#e2e4de");
        c.fillStyle=sg;c.fillRect(8,y,W-16,sh);
        let x=12;
        while(x<W-20){
          // Neat twin/triple facings of identical medicine cartons (iconic HK pharmacy look!)
          const col=medCols[Math.floor(r()*medCols.length)];
          const isBottle=r()>0.78;
          const bw=isBottle?10:(14+Math.floor(r()*10));
          const bh=16+Math.floor(r()*11);
          const count=2+Math.floor(r()*3);
          for(let k=0;k<count&&x<W-18;k++){
            if(isBottle){
              c.fillStyle="#6c3c16";c.fillRect(x,y+sh-bh+4,bw,bh-4);
              c.fillStyle="#e6e4dc";c.fillRect(x+2,y+sh-bh,bw-4,4);
              c.fillStyle="#f8f6ee";c.fillRect(x+1,y+sh-bh+8,bw-2,7);
            }else{
              c.fillStyle=col;c.fillRect(x,y+sh-bh,bw,bh);
              c.strokeStyle="rgba(24,28,32,0.22)";c.lineWidth=1;c.strokeRect(x,y+sh-bh,bw,bh);
              c.fillStyle=col==="#f2f4f6"||col==="#f5efe0"?"#c4241c":"rgba(255,255,255,0.78)";
              c.fillRect(x+2,y+sh-bh+3,bw-4,4);
            }
            x+=bw+2;
          }
          x+=4;
        }
        // Clean white aluminum shelf rail with green/red price strip
        c.fillStyle="#cfd4d6";c.fillRect(6,y+sh,W-12,5);
        c.fillStyle="#246e48";c.fillRect(6,y+sh+2,W-12,2);
      }
      // Clean vertical white bay dividers
      c.fillStyle="#dce0dc";
      for(const dx of [0,W*0.33,W*0.66,W-8]) c.fillRect(dx,20,8,H-20);
    });
    return new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:new T.Color(0xfffaf0),emissiveIntensity:0.58,roughness:0.42});
  })();

  // F. 49 Bute St 1/F Z-ONE HAIR SALON interior salon posters, warm mirrors & chandelier glow (09.jpg & 16.jpg!)
  const salonBackdropMat=(()=>{
    const tex=hk.canvas(512,192,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#fff0cc");g.addColorStop(0.24,"#dec8a0");g.addColorStop(0.70,"#7e6b58");g.addColorStop(1,"#3a3028");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      for(let i=0;i<7;i++){
        const lx=38+i*72;
        c.fillStyle="#fffbe8";c.beginPath();c.arc(lx,16,9,0,pi*2);c.fill();
        const lg=c.createRadialGradient(lx,16,2,lx,16,44);
        lg.addColorStop(0,"rgba(255,244,200,0.68)");lg.addColorStop(1,"rgba(255,244,200,0)");
        c.fillStyle=lg;c.fillRect(lx-44,0,88,68);
      }
      const posters=[
        {x:22,w:78,top:"#564a3e",bot:"#1f1a16",skin:"#e2bfa0",hair:"#2e2018"},
        {x:114,w:78,top:"#464e48",bot:"#181f1b",skin:"#e6c8ac",hair:"#6c4224"},
        {x:316,w:78,top:"#5e4e3e",bot:"#221b15",skin:"#deb898",hair:"#3a2618"},
        {x:408,w:78,top:"#3c4044",bot:"#141618",skin:"#e4c4a8",hair:"#1e1a18"},
      ];
      for(const p of posters){
        const pg=c.createLinearGradient(p.x,18,p.x+p.w,166);
        pg.addColorStop(0,p.top);pg.addColorStop(1,p.bot);
        c.fillStyle=pg;c.fillRect(p.x,18,p.w,148);
        const rg=c.createRadialGradient(p.x+p.w*0.5,64,6,p.x+p.w*0.5,78,46);
        rg.addColorStop(0,"rgba(255,240,210,0.44)");rg.addColorStop(1,"rgba(255,240,210,0)");
        c.fillStyle=rg;c.fillRect(p.x,18,p.w,148);
        // Subtle editorial hair-salon portrait silhouette (head/shoulders/styled hair)
        c.fillStyle=p.hair;
        c.beginPath();c.ellipse(p.x+p.w*0.5,72,22,28,0,0,pi*2);c.fill();
        c.fillRect(p.x+p.w*0.5-20,76,40,38);
        c.fillStyle=p.skin;
        c.beginPath();c.ellipse(p.x+p.w*0.5,74,13,17,0,0,pi*2);c.fill();
        c.fillRect(p.x+p.w*0.5-6,88,12,14);
        c.fillStyle="#24201c";
        c.beginPath();c.ellipse(p.x+p.w*0.5,140,28,34,0,pi,pi*2);c.fill();
        c.strokeStyle="#e0dad0";c.lineWidth=3;c.strokeRect(p.x,18,p.w,148);
      }
      for(const mx of [210,256]){
        c.fillStyle="#24201c";c.fillRect(mx-2,48,36,92);
        const mg=c.createLinearGradient(mx,50,mx+32,138);
        mg.addColorStop(0,"#eef4f6");mg.addColorStop(0.5,"#98a8b2");mg.addColorStop(1,"#465056");
        c.fillStyle=mg;c.fillRect(mx+2,52,28,84);
        c.fillStyle="#1c1a18";c.fillRect(mx+6,144,20,38);
      }
    });
    return new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:new T.Color(0xfff0cc),emissiveIntensity:0.52,roughness:0.42});
  })();

  // 18. Muted everyday Hong Kong laundry garment materials
  const laundryMats=[
    mat(0xd8d6ce,.90,.01),
    mat(0x6d8aa6,.90,.01),
    mat(0xc78f8c,.90,.01),
    mat(0x88997e,.90,.01),
    mat(0xc9b87a,.90,.01),
    mat(0x4b5563,.90,.01),
  ];

  // 19. Dark rain-drip / rust-streak decal material
  const stainTex=hk.canvas(64,128,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"rgba(24,20,16,0.52)");
    g.addColorStop(0.45,"rgba(32,26,20,0.24)");
    g.addColorStop(1,"rgba(32,26,20,0.0)");
    c.fillStyle=g;c.fillRect(6,0,W-12,H);
    c.fillStyle="rgba(18,14,12,0.34)";
    c.fillRect(W*0.25,0,4,H*0.72);c.fillRect(W*0.65,0,3,H*0.85);
  });
  const stainMat=new T.MeshBasicMaterial({
    map:stainTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2
  });

  // 19b. Crisp clear-vinyl PVC strip curtain texture (06.jpg!), pharmacy ceramic floor tiles & counter laminate (0.0% bare flat!)
  const pvcCurtainMat=(()=>{
    const tex=hk.canvas(64,256,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,0);
      g.addColorStop(0,"rgba(240,250,255,0.52)");g.addColorStop(0.14,"rgba(218,238,248,0.12)");
      g.addColorStop(0.50,"rgba(230,245,252,0.08)");g.addColorStop(0.86,"rgba(218,238,248,0.14)");
      g.addColorStop(1,"rgba(244,252,255,0.55)");
      c.fillStyle=g;c.fillRect(0,0,W,H);
      c.strokeStyle="rgba(255,255,255,0.34)";c.lineWidth=2;
      c.beginPath();c.moveTo(10,H*0.12);c.lineTo(W-12,H*0.42);c.stroke();
      c.beginPath();c.moveTo(8,H*0.58);c.lineTo(W-14,H*0.88);c.stroke();
    });
    return new T.MeshStandardMaterial({map:tex,roughness:0.08,metalness:0.10,transparent:true,opacity:0.46,depthWrite:false,side:T.DoubleSide});
  })();

  const pharmTileMat=(()=>{
    const r=hk.rng(1717);
    const tex=hk.canvas(256,256,(c,W,H)=>{
      c.fillStyle="#d4d8d4";c.fillRect(0,0,W,H);
      const n=6,s=W/n;
      for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        const v=Math.floor((r()-0.5)*10);
        c.fillStyle=`rgb(${232+v},${234+v},${228+v})`;
        c.fillRect(x*s+2,y*s+2,s-4,s-4);
      }
    });
    tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(2.2,2.2);
    return new T.MeshStandardMaterial({map:tex,roughness:0.44,metalness:0.04});
  })();

  const pharmCounterMat=(()=>{
    const tex=hk.canvas(256,128,(c,W,H)=>{
      c.fillStyle="#e4e6e0";c.fillRect(0,0,W,H);
      c.fillStyle="#246e48";c.fillRect(0,0,W,12);
      c.fillStyle="#cfd4d0";c.fillRect(0,H-18,W,18);
      for(let x=32;x<W;x+=64){c.fillStyle="rgba(40,46,44,0.18)";c.fillRect(x,12,2,H-30);}
    });
    return new T.MeshStandardMaterial({map:tex,roughness:0.46,metalness:0.06});
  })();

  const bakeryCounterMat=(()=>{
    const r=hk.rng(4799);
    const tex=hk.canvas(256,128,(c,W,H)=>{
      c.fillStyle="#c9c2ae";c.fillRect(0,0,W,H);
      // Retro HK Cha Chaan Teng small green-cream square mosaic tile counter front
      const sz=16;
      for(let y=0;y<H;y+=sz)for(let x=0;x<W;x+=sz){
        c.fillStyle=r()>0.22?"#ddd4be":(r()>0.5?"#48745e":"#c8ae82");
        c.fillRect(x+1,y+1,sz-2,sz-2);
      }
      c.fillStyle="#5a361e";c.fillRect(0,0,W,10);c.fillRect(0,H-12,W,12);
    });
    return new T.MeshStandardMaterial({map:tex,roughness:0.54,metalness:0.05});
  })();

  return {
    st,brushedSteel,darkMetal,rustPipeMat,pvcPipeMat,cageSteelMat,cageRustMat,
    acDirtyMat,acFanMat,cornerMosaicMat,windowStyleMats,curvedWinMats,
    tankFrontGlass,buteGlass,salonClearGlass,pvcCurtainMat,pharmTileMat,pharmCounterMat,bakeryCounterMat,
    bagPlasticMats,fishTexMats,plantBagTexMat,wireMeshMat,fanGrilleMat,
    foamBoxMat,aquaticWaterMat,underTankPackMat,
    tankMats,tankCanvasMats,trtCabinetMat,bakeryInteriorMat,exchangeInteriorMat,
    retailShelfMat,retailShelfMat2,pharmacyShelfMat,salonBackdropMat,laundryMats,stainMat
  };
};
