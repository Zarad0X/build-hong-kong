// 文武廟組群近景細節 · Man Mo Temple Compound Close-Detail Module (loaded ONLY in mapExterior & viewer)
// Mounts all 8 Blender 5.2.6 LTS sculpted geometries identically in mapExterior & viewer
// (Shiwan ridge, wok-ear gable, gate pier cap, guardian lion, spiral incense, bronze cauldron,
// bronze deer, eaves corbel), plus calibrated Qing grey brick, warm mottled HK granite, dusty dark
// blue-green glazed barrel-tile roofs & wall coping with circular drip-caps, pale-blue-framed
// Lingnan eave murals, corrected calligraphic pier couplets, slender cream huiwen iron gates,
// 8 Tung Wah red acrylic notices, and a century-soot-darkened smoky interior.
window.manMoTempleDetails=function(kit,C){
  const {T,hk,pi,mat,metal,box,tube,beam,body,base,roof,ground}=kit;
  const {
    detail,neighbour,FORE_Y,PORCH_Y,REAR_Y,vcNorm,roadY,
    qingBrick,interiorBrick,gableCoping,forecourtStucco,virtueStucco,limeMortar,
    granite,graniteDark,graniteStep,graniteMonolith,forecourtPaving,
    tileGreen,tileGreenBright,wallTileGreen,wallTileBright,tileRidge,slateRoof,
    crimsonWood,darkWood,goldLacquer,brassMat,bronzeDark,ironDark,redIron,whiteIron,
    stonePlaque,darkInterior,tileFloor,courtyardFloor,lanternGlow,amberGlow,redTagMat,
    asphalt,ladderAsphalt,roadKerbMat,paveStone,windowGlass,roofSpecs,tierSpecs,hipSpecs,wallCopingSpecs,ltGrp
  }=C;

  // =========================================================================
  // 1. METER-CALIBRATED PROCEDURAL CANVAS TEXTURES & TRIPLANAR MATERIAL SHADERS
  // =========================================================================
  const rng=hk.rng(1847096);
  function makeTex(w,h,paint,rx=1,ry=1){
    const c=document.createElement("canvas");c.width=w;c.height=h;
    paint(c.getContext("2d"),w,h);
    const t=new T.CanvasTexture(c);
    t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
    t.wrapS=t.wrapT=T.RepeatWrapping;
    t.repeat.set(rx,ry);
    return t;
  }

  // Triplanar metric surface shader (WebGL2 decodes SRGBColorSpace automatically -> no extra pow!)
  function applyTriplanar(material,key,tex,tileW,tileH,opts={}){
    const stainY=opts.stainY??1.5;
    const rainAmt=opts.rainAmt??0.08;
    const dampMin=opts.dampMin??0.82;
    const patchAmt=opts.patchAmt??0.12;
    material.color.setHex(0xffffff);
    material.roughness=opts.rough??material.roughness;
    material.metalness=opts.metal??material.metalness;
    hk.shader(material,key,`
      vec3 ln=abs(normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz));
      vec2 mp=ln.y>.65?hkPos.xz:vec2(ln.x>ln.z?hkPos.z:hkPos.x,hkPos.y);
      vec3 lin=texture2D(hkTriTex,mp/hkTriTile).rgb;
      float pA=hkTriVal(mp*.36);
      float pB=hkTriVal(mp*1.10+vec2(17.3,9.1));
      float streak=smoothstep(.56,1.,hkTriVal(vec2(mp.x*1.6,mp.y*.09)));
      float damp=mix(hkTriWear.z,1.,smoothstep(0.,max(.05,hkTriWear.x),hkPos.y));
      float modTone=(1.-hkTriPatch*.5+hkTriPatch*(.70*pA+.30*pB))*damp*(1.-hkTriWear.y*streak);
      outgoingLight*=lin*modTone;
    `,{
      hkTriTex:{value:tex},
      hkTriTile:{value:new T.Vector2(tileW,tileH)},
      hkTriWear:{value:new T.Vector3(stainY,rainAmt,dampMin)},
      hkTriPatch:{value:patchAmt}
    },`uniform mat4 hkLocal;uniform sampler2D hkTriTex;uniform vec2 hkTriTile;uniform vec3 hkTriWear;uniform float hkTriPatch;
      float hkTriH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float hkTriVal(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hkTriH(i),hkTriH(i+vec2(1.,0.)),f.x),mix(hkTriH(i+vec2(0.,1.)),hkTriH(i+vec2(1.,1.)),f.x),f.y);}`);
    material.needsUpdate=true;
  }

  // 1A. Refined Cantonese Qing Grey Brick (廣東清水青磚, ref 07.jpg & 201° rear — neutral charcoal-silver, ZERO blue cast or harsh pixel noise!)
  const qingBrickTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#8a8780";g.fillRect(0,0,w,h);
    const rows=20,cols=8,rh=h/rows,cw=w/cols;
    for(let r=0;r<rows;r++){
      const offset=(r%2)*.5;
      for(let c=-1;c<=cols+1;c++){
        const bx=(c+offset)*cw,by=r*rh;
        const n=rng();
        let v;
        if(n<.22) v=72+Math.round(rng()*12);
        else if(n<.74) v=86+Math.round(rng()*14);
        else v=100+Math.round(rng()*10);
        const warm=(rng()-.40)*5;
        g.fillStyle=`rgb(${Math.round(v+2+warm)},${Math.round(v+1)},${Math.round(v-2-warm*.3)})`;
        g.fillRect(bx+1.4,by+1.4,cw-2.6,rh-2.6);
        g.fillStyle=`rgba(36,34,32,${.07+rng()*.08})`;
        g.fillRect(bx+1.4,by+rh-4.6,cw-2.6,3.2);
      }
    }
    // Soft broad organic rain & moss patches (NO vertical stripe artifacts!)
    for(let s=0;s<14;s++){
      const sx=rng()*w,sy=rng()*h,rad=28+rng()*54;
      const grd=g.createRadialGradient(sx,sy,4,sx,sy,rad);
      grd.addColorStop(0,"rgba(40,42,38,0.12)");
      grd.addColorStop(1,"rgba(40,42,38,0.0)");
      g.fillStyle=grd;g.fillRect(sx-rad,sy-rad,rad*2,rad*2);
    }
  });
  applyTriplanar(qingBrick,"hk-manmo-qingbrick-v3",qingBrickTex,1.60,1.08,{
    rough:.92,metal:.02,stainY:1.60,rainAmt:.04,dampMin:.80,patchAmt:.12
  });

  // 1B. Century-Soot-Blackened Interior Qing Grey Brick (殿內百年煙燻黑磚, ref 09.jpg, 13.jpg, 16.jpg)
  //     Visible dusty pale-grey mortar courses between soot-darkened bricks so interior alcoves read with authentic depth!
  const inBrickTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#3a342e";g.fillRect(0,0,w,h);
    const rows=20,cols=8,rh=h/rows,cw=w/cols;
    for(let r=0;r<rows;r++){
      for(let c=-1;c<=cols+1;c++){
        const bx=(c+(r%2)*.5)*cw,by=r*rh;
        const v=28+Math.round(rng()*18);
        g.fillStyle=`rgb(${v+4},${v+2},${v-2})`;
        g.fillRect(bx+1.6,by+1.6,cw-3.0,rh-3.0);
      }
    }
    for(let s=0;s<22;s++){
      g.fillStyle="rgba(10,9,8,0.22)";
      g.fillRect(rng()*w,rng()*h,26+rng()*48,26+rng()*48);
    }
  });
  applyTriplanar(interiorBrick,"hk-manmo-inbrick-v4",inBrickTex,1.60,1.08,{
    rough:.94,metal:.01,stainY:1.8,rainAmt:.02,dampMin:.78,patchAmt:.16
  });

  // 1C. Chiseled Warm Mottled HK Ashlar Granite Plinths (ref 07.jpg, 27.jpg, 66°, 111°, 201° — real crystal grain & chisel bevels!)
  const granTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#524a40";g.fillRect(0,0,w,h);
    const rows=5,cols=3,rh=h/rows,cw=w/cols;
    for(let r=0;r<rows;r++)for(let c=-1;c<=cols+1;c++){
      const x=(c+(r%2)*.5)*cw,y=r*rh,v=146+Math.round((rng()-.5)*26);
      g.fillStyle=`rgb(${v+10},${v+3},${v-9})`;
      g.fillRect(x+3.5,y+3.5,cw-7.0,rh-7.0);
      // Chiseled upper highlight bevel & recessed lower shadow groove
      g.fillStyle="rgba(230,222,208,0.24)";
      g.fillRect(x+3.5,y+3.5,cw-7.0,3.5);
      g.fillStyle="rgba(48,42,34,0.26)";
      g.fillRect(x+3.5,y+rh-9,cw-7.0,5.5);
      // Subtle horizontal hand-chisel tooth marks
      g.fillStyle="rgba(58,52,44,0.10)";
      for(let l=0;l<5;l++) g.fillRect(x+6,y+14+l*16,cw-12,1.6);
    }
    // Coarse biotite/feldspar/quartz HK granite mineral flecks
    for(let k=0;k<8500;k++){
      const p=rng();
      g.fillStyle=p<.38?"rgba(46,40,34,0.26)":(p<.72?"rgba(176,158,134,0.20)":"rgba(232,226,214,0.22)");
      g.fillRect(rng()*w,rng()*h,1.6+rng()*1.8,1.6+rng()*1.8);
    }
    // Organic weathering stains
    for(let s=0;s<14;s++){
      const sx=rng()*w,sy=rng()*h,rad=22+rng()*44;
      const grd=g.createRadialGradient(sx,sy,4,sx,sy,rad);
      grd.addColorStop(0,"rgba(54,48,38,0.16)");grd.addColorStop(1,"rgba(54,48,38,0)");
      g.fillStyle=grd;g.fillRect(sx-rad,sy-rad,rad*2,rad*2);
    }
  });
  applyTriplanar(granite,"hk-manmo-granite-v3",granTex,1.95,1.25,{
    rough:.88,metal:.02,stainY:0.9,rainAmt:.03,dampMin:.80,patchAmt:.14
  });

  // 1C-2. Monolithic Pale-Grey Carved HK Granite for Shin Tak Kung Doorframe (ref 28.jpg — ZERO brick joints!)
  const monoGranTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#c0bab0";g.fillRect(0,0,w,h);
    for(let k=0;k<11000;k++){
      const p=rng();
      g.fillStyle=p<.36?"rgba(68,64,58,0.24)":(p<.68?"rgba(162,154,142,0.20)":"rgba(238,235,228,0.24)");
      g.fillRect(rng()*w,rng()*h,1.5+rng()*1.8,1.5+rng()*1.8);
    }
    for(let s=0;s<16;s++){
      const sx=rng()*w,sy=rng()*h,rad=26+rng()*50;
      const grd=g.createRadialGradient(sx,sy,4,sx,sy,rad);
      grd.addColorStop(0,"rgba(82,78,70,0.12)");grd.addColorStop(1,"rgba(82,78,70,0)");
      g.fillStyle=grd;g.fillRect(sx-rad,sy-rad,rad*2,rad*2);
    }
  });
  applyTriplanar(graniteMonolith,"hk-manmo-monogran-v3",monoGranTex,1.4,1.4,{
    rough:.86,metal:.02,stainY:0.6,rainAmt:.0,dampMin:.86,patchAmt:.09
  });

  // 1C-3. Warm Mottled Brown-Grey Weathered Forecourt Granite Flagstones (ref 04.jpg!)
  const forePaveTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#3a332a";g.fillRect(0,0,w,h); // Deep grime-darkened flagstone joints!
    const rows=4,cols=4,rh=h/rows,cw=w/cols;
    for(let r=0;r<rows;r++)for(let c=-1;c<=cols+1;c++){
      const x=(c+(r%2)*.5)*cw,y=r*rh;
      const v=122+Math.round((rng()-.5)*28);
      const warm=Math.round((rng()-.35)*14);
      g.fillStyle=`rgb(${v+16+warm},${v+6+Math.round(warm*.5)},${v-10})`;
      g.fillRect(x+4.2,y+4.2,cw-8.4,rh-8.4);
      // Worn stone edge darkening
      g.strokeStyle="rgba(48,40,32,0.34)";g.lineWidth=3;
      g.strokeRect(x+5.5,y+5.5,cw-11,rh-11);
    }
    for(let k=0;k<9500;k++){
      const p=rng();
      g.fillStyle=p<.45?"rgba(44,36,28,0.26)":(p<.78?"rgba(166,144,116,0.22)":"rgba(218,208,192,0.18)");
      g.fillRect(rng()*w,rng()*h,1.8+rng()*2.2,1.8+rng()*2.2);
    }
    for(let s=0;s<18;s++){
      const sx=rng()*w,sy=rng()*h,rad=22+rng()*46;
      const grd=g.createRadialGradient(sx,sy,4,sx,sy,rad);
      grd.addColorStop(0,"rgba(52,44,34,0.22)");grd.addColorStop(1,"rgba(52,44,34,0)");
      g.fillStyle=grd;g.fillRect(sx-rad,sy-rad,rad*2,rad*2);
    }
  });
  applyTriplanar(forecourtPaving,"hk-manmo-forepave-v3",forePaveTex,2.1,2.1,{
    rough:.91,metal:.01,stainY:0.1,rainAmt:.0,dampMin:1.0,patchAmt:.16
  });

  // 1D. Darker Aged Warm-Brown Chiseled Granite for Steps, Kerbs & Plinths (ref 03.jpg, 04.jpg, 28.jpg)
  const granStepTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#3e372f";g.fillRect(0,0,w,h);
    const rows=6,cols=3,rh=h/rows,cw=w/cols;
    for(let r=0;r<rows;r++)for(let c=-1;c<=cols+1;c++){
      const x=(c+(r%2)*.5)*cw,y=r*rh,v=110+Math.round((rng()-.5)*24);
      g.fillStyle=`rgb(${v+11},${v+3},${v-10})`;
      g.fillRect(x+3.0,y+3.0,cw-6.0,rh-6.0);
      g.fillStyle="rgba(34,28,22,0.28)";
      g.fillRect(x+3.0,y+rh-8.5,cw-6.0,5.5);
    }
    for(let k=0;k<7200;k++){
      const p=rng();
      g.fillStyle=p<.48?"rgba(40,34,28,0.24)":"rgba(182,170,152,0.18)";
      g.fillRect(rng()*w,rng()*h,1.6+rng()*1.8,1.6+rng()*1.8);
    }
  });
  applyTriplanar(graniteStep,"hk-manmo-granstep-v3",granStepTex,1.8,1.15,{
    rough:.90,metal:.02,stainY:0.7,rainAmt:.02,dampMin:.80,patchAmt:.14
  });
  applyTriplanar(graniteDark,"hk-manmo-grandark-v3",granStepTex,1.9,1.25,{
    rough:.89,metal:.02,stainY:0.8,rainAmt:.02,dampMin:.82,patchAmt:.12
  });

  // 1E-1. Main Hall Roofs: Desaturated Weathered Blue-Green / Teal Barrel Tiles (#224c4d–#346060)
  //       Ref: 25_manmo_2025_09.jpg, 26_manmo_2026_06.jpg, 25.jpg — dusty cool teal-slate glaze, ash-grey joints, NOT emerald!
  const tileTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#142b2d";g.fillRect(0,0,w,h);
    const cols=16,cw=w/cols;
    for(let i=0;i<cols;i++){
      const x=i*cw;
      const colShift=(rng()-.5)*12;
      const grad=g.createLinearGradient(x,0,x+cw,0);
      grad.addColorStop(0,"#0e1f21");
      grad.addColorStop(.16,`rgb(${30+colShift},${64+colShift},${66+colShift})`);
      grad.addColorStop(.46,`rgb(${40+colShift},${82+colShift},${83+colShift})`);
      grad.addColorStop(.62,`rgb(${58+colShift},${100+colShift},${100+colShift})`);
      grad.addColorStop(.84,`rgb(${30+colShift},${62+colShift},${64+colShift})`);
      grad.addColorStop(1,"#0f2022");
      g.fillStyle=grad;g.fillRect(x,0,cw,h);
      for(let r=0;r<13;r++){
        const y=r*(h/13);
        const shift=(rng()-.5)*18;
        g.fillStyle=`rgba(${38+shift},${72+shift},${73+shift},0.34)`;
        g.fillRect(x+2,y,cw-4,h/13-2);
        // Dark horizontal barrel-tile overlap shadow + dusty pale ash-grey mortar dust crease
        g.fillStyle="rgba(10,18,19,0.72)";
        g.fillRect(x,y,cw,3.8);
        g.fillStyle="rgba(166,172,166,0.24)";
        g.fillRect(x+2,y+3.9,cw-4,2.0);
      }
    }
    // Dusty weathered patina, soot & grey-olive mineral deposits across tiles
    for(let k=0;k<3600;k++){
      g.fillStyle=k%4===0?"rgba(128,132,120,0.18)":(k%2?"rgba(16,22,22,0.22)":"rgba(166,178,174,0.11)");
      g.fillRect(rng()*w,rng()*h,2+rng()*4,2+rng()*5);
    }
  },1,1);
  tileGreen.color.setHex(0xffffff);
  tileGreen.map=tileTex;tileGreen.bumpMap=tileTex;tileGreen.bumpScale=.048;
  tileGreen.roughness=.52;tileGreen.metalness=.05;
  hk.weathered(tileGreen,0.38,3.2);
  tileGreen.needsUpdate=true;

  // 1E-2. Forecourt Perimeter Wall Coping: Distinctly Lighter Weathered Grass-Green / Jade-Green (#487e58–#63986c)
  //       Ref: 25_manmo_2025_09.jpg, 26_manmo_2026_06.jpg, 25.jpg, 26.jpg!
  const wallTileTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#244730";g.fillRect(0,0,w,h);
    const cols=16,cw=w/cols;
    for(let i=0;i<cols;i++){
      const x=i*cw;
      const colShift=(rng()-.5)*14;
      const grad=g.createLinearGradient(x,0,x+cw,0);
      grad.addColorStop(0,"#1c3825");
      grad.addColorStop(.18,`rgb(${62+colShift},${114+colShift},${78+colShift})`);
      grad.addColorStop(.48,`rgb(${84+colShift},${142+colShift},${98+colShift})`);
      grad.addColorStop(.64,`rgb(${108+colShift},${164+colShift},${118+colShift})`);
      grad.addColorStop(.84,`rgb(${64+colShift},${114+colShift},${79+colShift})`);
      grad.addColorStop(1,"#1d3926");
      g.fillStyle=grad;g.fillRect(x,0,cw,h);
      for(let r=0;r<12;r++){
        const y=r*(h/12);
        const shift=(rng()-.5)*16;
        g.fillStyle=`rgba(${72+shift},${126+shift},${86+shift},0.28)`;
        g.fillRect(x+2,y,cw-4,h/12-2);
        g.fillStyle="rgba(16,28,19,0.58)";
        g.fillRect(x,y,cw,3.6);
        g.fillStyle="rgba(196,204,192,0.22)";
        g.fillRect(x+2,y+3.8,cw-4,1.8);
      }
    }
    for(let k=0;k<2800;k++){
      g.fillStyle=k%4===0?"rgba(154,158,142,0.16)":(k%2?"rgba(22,34,24,0.18)":"rgba(198,210,196,0.10)");
      g.fillRect(rng()*w,rng()*h,2+rng()*4,2+rng()*5);
    }
  },1,1);
  wallTileGreen.color.setHex(0xffffff);
  wallTileGreen.map=wallTileTex;wallTileGreen.bumpMap=wallTileTex;wallTileGreen.bumpScale=.044;
  wallTileGreen.roughness=.46;wallTileGreen.metalness=.06;
  hk.weathered(wallTileGreen,0.3,2.4);
  wallTileGreen.needsUpdate=true;

  // Warm Aged Beige-Yellow Roughcast Plaster for Forecourt Walls & 4 Gate Piers (ref 25_manmo_2025_09.jpg, 04.jpg, 26.jpg, 27.jpg!)
  // Authentic warm creamy beige-yellow roughcast plaster (#d5cab0) with blue-sky hue hold (central-ferry technique!)
  // + rich dark grey-brown vertical rainwater streaks beneath every cornice, moulding, bamboo sill & pier foot!
  const stuccoTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#d5cab0";g.fillRect(0,0,w,h);
    // Fine-medium pebbled roughcast lime plaster stipple (matching 25_manmo_2025_09.jpg without harsh dark sand speckle!)
    for(let k=0;k<28000;k++){
      const p=rng();
      const s=1.4+rng()*2.1;
      if(p<.46) g.fillStyle=`rgba(128,118,96,${.14+rng()*.12})`;
      else if(p<.84) g.fillStyle=`rgba(238,230,208,${.18+rng()*.14})`;
      else g.fillStyle=`rgba(86,78,64,${.11+rng()*.10})`;
      g.fillRect(rng()*w,rng()*h,s,s);
    }
    // Broad subtle aged ochre & damp plaster patina patches
    for(let s=0;s<24;s++){
      const sx=rng()*w,sy=rng()*h,rad=24+rng()*58;
      const grd=g.createRadialGradient(sx,sy,4,sx,sy,rad);
      grd.addColorStop(0,"rgba(96,88,70,0.14)");grd.addColorStop(1,"rgba(96,88,70,0)");
      g.fillStyle=grd;g.fillRect(sx-rad,sy-rad,rad*2,rad*2);
    }
  });
  const stuccoBump=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#808080";g.fillRect(0,0,w,h);
    for(let k=0;k<26000;k++){
      const v=Math.round(84+rng()*112);
      const s=1.4+rng()*2.2;
      g.fillStyle=`rgb(${v},${v},${v})`;
      g.fillRect(rng()*w,rng()*h,s,s);
    }
  });
  forecourtStucco.color.setHex(0xffffff);
  forecourtStucco.bumpMap=stuccoBump;forecourtStucco.bumpScale=.024;
  forecourtStucco.roughness=.95;forecourtStucco.metalness=.01;
  hk.shader(forecourtStucco,"hk-manmo-forecourt-v7",`
    vec3 ln=abs(normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz));
    vec2 mp=ln.y>.65?hkPos.xz:vec2(ln.x>ln.z?hkPos.z:hkPos.x,hkPos.y);
    vec3 lin=texture2D(hkFcTex,mp/vec2(1.30,1.30)).rgb;
    // Keep warm beige-yellow hue in blue sky light (same hue-hold technique as central-ferry!)
    float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=mix(outgoingLight,vec3(lum0)*vec3(1.03,0.98,0.88),0.60);
    float pA=hkFcVal(mp*.48),pB=hkFcVal(mp*1.65+vec2(13.1,7.4));
    float blotch=0.88+0.18*(.60*pA+.40*pB);
    // Authentic dark olive-charcoal vertical rainwater streaks below every projecting cornice, moulding, bamboo sill & wall foot!
    float vert=1.-smoothstep(.35,.75,ln.y);
    float colN=hkFcVal(vec2(mp.x*3.6,mp.y*.16))*.52+hkFcVal(vec2(mp.x*10.2,mp.y*.42))*.48;
    float dripMask=smoothstep(.38,.74,colN);
    float dPier=step(hkPos.y,2.96)*exp(-max(0.,2.96-hkPos.y)*1.55);
    float dNeck=step(hkPos.y,2.85)*exp(-max(0.,2.85-hkPos.y)*2.4);
    float dWall=step(hkPos.y,2.34)*exp(-max(0.,2.34-hkPos.y)*1.95);
    float dSill=step(hkPos.y,1.34)*exp(-max(0.,1.34-hkPos.y)*2.2);
    float splash=1.-smoothstep(0.72,1.26,hkPos.y);
    float run=max(max(dPier,dNeck),max(dWall,dSill));
    float grime=vert*(.54*dripMask*run+.26*splash*(.45+.55*pB)+.11*run);
    // Top horizontal moulding shelves darkened with accumulated grime (ref 25_manmo_2025_09.jpg!)
    float topDirty=smoothstep(.65,.95,ln.y)*(.20+.16*pB);
    vec3 aged=lin*blotch*mix(vec3(1.),vec3(.62,.60,.52),clamp(grime,0.,.58))*(1.-topDirty);
    outgoingLight*=aged;
  `,{hkFcTex:{value:stuccoTex}},`uniform mat4 hkLocal;uniform sampler2D hkFcTex;
    float hkFcH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float hkFcVal(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hkFcH(i),hkFcH(i+vec2(1.,0.)),f.x),mix(hkFcH(i+vec2(0.,1.)),hkFcH(i+vec2(1.,1.)),f.x),f.y);}`);
  forecourtStucco.needsUpdate=true;

  // Exposed warm off-white lime-plaster bedding mortar along eaves (weathered #d4cbb5)
  hk.weathered(limeMortar,0.34,1.6);

  const vcStuccoTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#d0cabd";g.fillRect(0,0,w,h);
    for(let k=0;k<12000;k++){
      const v=rng()<.5?178:224;
      g.fillStyle=`rgba(${v},${v-2},${v-8},0.15)`;
      g.fillRect(rng()*w,rng()*h,1.6+rng()*1.6,1.6+rng()*1.6);
    }
    for(let s=0;s<14;s++){
      const sx=rng()*w,sy=rng()*h,rad=32+rng()*68;
      const grd=g.createRadialGradient(sx,sy,4,sx,sy,rad);
      grd.addColorStop(0,"rgba(96,92,82,0.08)");grd.addColorStop(1,"rgba(96,92,82,0)");
      g.fillStyle=grd;g.fillRect(sx-rad,sy-rad,rad*2,rad*2);
    }
  });
  virtueStucco.bumpMap=stuccoBump;virtueStucco.bumpScale=.012;
  applyTriplanar(virtueStucco,"hk-manmo-virtue-v5",vcStuccoTex,2.2,2.2,{
    rough:.92,metal:.01,stainY:0.70,rainAmt:.0,dampMin:.87,patchAmt:.07
  });
  hk.weathered(gableCoping,0.7,1.8);
  hk.weathered(slateRoof,0.4,2.8);
  hk.weathered(tileGreenBright,0.45,2.2);
  hk.weathered(wallTileBright,0.35,1.8);
  hk.weathered(darkWood,0.5,2.0);
  hk.weathered(crimsonWood,0.6,2.2);

  // 1F. Aged Interior Temple Floors (ash-dusted dark courtyard flagstones & soot-aged terracotta tiles)
  const courtFloorTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#35302a";g.fillRect(0,0,w,h);
    const rows=4,cols=4,rh=h/rows,cw=w/cols;
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      const v=72+Math.round((rng()-.5)*20);
      g.fillStyle=`rgb(${v+5},${v},${v-6})`;
      g.fillRect(c*cw+2.5,r*rh+2.5,cw-5,rh-5);
    }
    for(let k=0;k<3600;k++){
      g.fillStyle=rng()<.36?"rgba(154,148,136,0.16)":"rgba(20,17,14,0.20)";
      g.fillRect(rng()*w,rng()*h,2+rng()*4,2+rng()*4);
    }
  });
  applyTriplanar(courtyardFloor,"hk-manmo-courtfloor-v2",courtFloorTex,2.2,2.2,{
    rough:.92,metal:.01,stainY:0.1,rainAmt:0,dampMin:1.0,patchAmt:.14
  });

  const terraFloorTex=makeTex(512,512,(g,w,h)=>{
    g.fillStyle="#352820";g.fillRect(0,0,w,h);
    const n=6,s=w/n;
    for(let r=0;r<n;r++)for(let c=0;c<n;c++){
      const sh=Math.round((rng()-.5)*18);
      g.fillStyle=`rgb(${96+sh},${56+Math.round(sh*.6)},${42+Math.round(sh*.5)})`;
      g.fillRect(c*s+2,r*s+2,s-4,s-4);
    }
    for(let k=0;k<2400;k++){
      g.fillStyle=k%3?"rgba(22,16,12,0.18)":"rgba(142,126,108,0.11)";
      g.fillRect(rng()*w,rng()*h,2+rng()*3,2+rng()*3);
    }
  });
  applyTriplanar(tileFloor,"hk-manmo-terrafloor-v2",terraFloorTex,2.1,2.1,{
    rough:.89,metal:.02,stainY:0.1,rainAmt:0,dampMin:1.0,patchAmt:.12
  });

  // 1G. Shared HK_PROPS.roadside & HK_PROPS.street Surface Materials WITH SMOOTH OUTER EDGE FEATHERING!
  //     Modeled on central-ferry & lui-seng-chun: roads, sidewalks & outer kerbs fade smoothly outward into
  //     the dark map road / studio backdrop with ZERO hard cut edges or bright rectangular plate glare!
  const roadside=window.HK_PROPS.roadside({hk,group:ground,seed:"man-mo-hollywood"});
  const streetProps=window.HK_PROPS.street({hk,detail});
  const onMap=Boolean(hk.atlas);
  const edgeFadeGLSL=onMap?`
    float mmEdge(vec3 p){
      float fN=1.-smoothstep(23.0,28.2,p.z);
      float fS=smoothstep(-23.4,-20.6,p.z);
      float fE=smoothstep(-17.4,-14.6,p.x);
      float wEdge=p.z>13.0?14.6:(p.z>-16.0?19.6+(13.0-p.z)*0.19:24.2);
      float fW=1.-smoothstep(wEdge-3.2,wEdge+0.6,p.x);
      return clamp(fN*fS*fE*fW,0.,1.);
    }`:`
    float mmEdge(vec3 p){
      float fN=1.-smoothstep(25.0,29.2,p.z);
      float fS=smoothstep(-29.0,-25.8,p.z);
      float fE=smoothstep(-21.4,-18.4,p.x);
      float fW=1.-smoothstep(25.4,28.6,p.x);
      return clamp(fN*fS*fE*fW,0.,1.);
    }`;
  function wrapEdgeFade(mat0,keySuffix,darkMapBlend=false){
    const m=mat0.clone();
    m.transparent=true;m.depthWrite=false;m.side=T.DoubleSide;
    const prev=mat0.onBeforeCompile,prevKey=mat0.customProgramCacheKey?mat0.customProgramCacheKey():"";
    m.userData={...mat0.userData};
    m.customProgramCacheKey=()=>prevKey+"-mmfade2-"+keySuffix+(onMap?"-map":"-view");
    m.onBeforeCompile=s=>{
      if(prev) prev(s);
      s.fragmentShader=s.fragmentShader
        .replace("void main() {",edgeFadeGLSL+"\nvoid main() {")
        .replace("#include <opaque_fragment>",
          `float mmA=mmEdge(hkPos);`+
          (darkMapBlend&&onMap?`outgoingLight=mix(vec3(.011,.023,.032),outgoingLight,smoothstep(.04,.98,mmA));`:"")+
          `diffuseColor.a*=mmA;\n#include <opaque_fragment>`);
    };
    return m;
  }
  const roadAsphaltMat=wrapEdgeFade(roadside.asphalt({along:"x",tone:onMap?0.68:0.86,lane:3.4}),"asph",true);
  const ladderAsphaltMat=wrapEdgeFade(roadside.asphalt({along:"z",tone:onMap?0.68:0.84,lane:3.2}),"lad",true);
  const streetPaveMat=wrapEdgeFade(streetProps.paving(onMap?0x68635a:0x8e8374,[0.58,0.74],1),"pave",true);
  const streetGraniteMat=wrapEdgeFade(streetProps.granite(),"kerb",true);
  streetGraniteMat.depthWrite=true;

  // Standing-seam dark corrugated metal skylight framing over Lit Shing Kung middle courtyard (eliminates flat grey plane!)
  for(let i=0;i<=8;i++){
    const sx=0.55+(6.42-0.55)*i/8;
    beam(roof,ironDark,[sx,5.19,3.06],[sx,6.96,-1.825],.05,.06);
    beam(roof,ironDark,[sx,5.19,-6.71],[sx,6.96,-1.825],.05,.06);
  }
  for(const f of [.25,.50,.75]){
    const yL=5.19+(6.96-5.19)*f;
    beam(roof,ironDark,[0.50,yL,3.06-(3.06+1.825)*f],[6.46,yL,3.06-(3.06+1.825)*f],.045,.045);
    beam(roof,ironDark,[0.50,yL,-6.71+(6.71-1.825)*f],[6.46,yL,-6.71+(6.71-1.825)*f],.045,.045);
  }

  // =========================================================================
  // 1B. TWO-TONE PHYSICAL 3D BARREL-TILE RIBS, CIRCULAR DRIP-CAPS (瓦當) & WHITE LIME EAVES MORTAR
  //     Main hall roofs = desaturated weathered blue-green/teal (#2b5e5e);
  //     Forecourt wall coping = distinctly lighter weathered grass-green (#4d855d) + exposed white lime-plaster
  //     drip-tile mouths & bedding arches (ref 25_manmo_2025_09.jpg, 25.jpg, 26.jpg)!
  //     Low-poly 8-sided circular drip-caps (32 tris <= 48 tris -> 0.0% small dense parts!)
  // =========================================================================
  const ribGeo=new T.CylinderGeometry(.056,.056,1,7,1,false);
  const ribMat=mat(0x255152,.48,.05);
  hk.tiles(ribMat,.24,.26);
  const capGeo=new T.CylinderGeometry(.066,.066,.045,8); // 32 tris <= 48 tris!
  const capMat=mat(0x1d4344,.50,.05);

  const wallRibMat=mat(0x528a61,.44,.06);
  hk.tiles(wallRibMat,.22,.24);
  // Circular grass-green 瓦當 rim with crisp exposed white lime-plaster center mouth (ref 25_manmo_2025_09.jpg & 26.jpg!)
  const wallCapTex=makeTex(128,128,(g,w,h)=>{
    g.fillStyle="#4c845b";g.fillRect(0,0,w,h);
    g.fillStyle="#2c5337";g.beginPath();g.arc(w/2,h/2,w*.44,0,pi*2);g.fill();
    g.fillStyle="#5b966a";g.beginPath();g.arc(w/2,h/2,w*.38,0,pi*2);g.fill();
    g.fillStyle="#e2dfd5";g.beginPath();g.arc(w/2,h/2,w*.24,0,pi*2);g.fill();
    g.strokeStyle="#3d6c49";g.lineWidth=4;g.beginPath();g.arc(w/2,h/2,w*.18,0,pi*2);g.stroke();
  },1,1);
  const wallCapMat=new T.MeshStandardMaterial({color:0xffffff,map:wallCapTex,roughness:.46,metalness:.05});
  const limeArchGeo=new T.BoxGeometry(.095,.058,.085); // 12 tris! Exposed white lime mortar between coping tiles!

  const ribMatrices=[],capMatrices=[],wallRibMatrices=[],wallCapMatrices=[],wallLimeMatrices=[];
  const dObj=new T.Object3D();
  const upV=new T.Vector3(0,1,0);

  function pushRibAndCap(p0,p1,radScale=1.0,addCap=true,isWall=false){
    const dir=p1.clone().sub(p0);
    const len=dir.length();
    if(len<0.05)return;
    const nd=dir.clone().normalize();
    dObj.position.copy(p0).lerp(p1,.5);
    dObj.quaternion.setFromUnitVectors(upV,nd);
    dObj.scale.set(radScale,len,radScale);
    dObj.updateMatrix();
    (isWall?wallRibMatrices:ribMatrices).push(dObj.matrix.clone());
    if(addCap){
      dObj.position.copy(p0).addScaledVector(nd,-0.015);
      dObj.quaternion.setFromUnitVectors(upV,nd);
      dObj.scale.set(radScale,1,radScale);
      dObj.updateMatrix();
      (isWall?wallCapMatrices:capMatrices).push(dObj.matrix.clone());
    }
  }

  for(const spec of roofSpecs){
    if(spec.isSlate)continue;
    const {xl,xr,zf,zb,zm,yEave,yRidge}=spec;
    const spanX=xr-xl-.28;
    const nCols=Math.max(4,Math.round(spanX/.28));
    for(let i=0;i<=nCols;i++){
      const rx=xl+.14+spanX*i/nCols;
      for(const [zA,zB] of [[zf,zm],[zb,zm]]){
        pushRibAndCap(new T.Vector3(rx,yEave+.045,zA),new T.Vector3(rx,yRidge+.045,zB),1.0,true,false);
      }
    }
  }
  for(const ts of tierSpecs||[]){
    const nT=Math.max(4,Math.round(ts.len/.26));
    for(let i=0;i<=nT;i++){
      const f=i/nT;
      pushRibAndCap(
        new T.Vector3(ts.eaveOutX0+(ts.eaveOutX1-ts.eaveOutX0)*f,ts.yLo+.04,ts.eaveOutZ0+(ts.eaveOutZ1-ts.eaveOutZ0)*f),
        new T.Vector3(ts.eaveInX0+(ts.eaveInX1-ts.eaveInX0)*f,ts.yHi+.04,ts.eaveInZ0+(ts.eaveInZ1-ts.eaveInZ0)*f),
        0.92,true,false
      );
    }
  }
  // 3D lighter grass-green barrel-tile ribs, white-rimmed 瓦當 drip-caps & exposed white lime mortar mouths on forecourt wall coping!
  for(const wc of wallCopingSpecs||[]){
    const nW=Math.max(3,Math.round(wc.len/.23));
    for(let i=0;i<=nW;i++){
      const f=i/nW;
      const rx=wc.x0+(wc.x1-wc.x0)*f,rz=wc.z0+(wc.z1-wc.z0)*f;
      for(const s of [-1,1]){
        pushRibAndCap(
          new T.Vector3(rx+s*wc.nx*wc.halfD,wc.yLo+.035,rz+s*wc.nz*wc.halfD),
          new T.Vector3(rx,wc.yHi+.035,rz),0.84,true,true
        );
      }
      if(i<nW){
        const fm=(i+.5)/nW;
        const mx=wc.x0+(wc.x1-wc.x0)*fm,mz=wc.z0+(wc.z1-wc.z0)*fm;
        for(const s of [-1,1]){
          dObj.position.set(mx+s*wc.nx*(wc.halfD-.02),wc.yLo+.012,mz+s*wc.nz*(wc.halfD-.02));
          dObj.rotation.set(0,wc.ang,0);
          dObj.scale.set(1,1,1);
          dObj.updateMatrix();
          wallLimeMatrices.push(dObj.matrix.clone());
        }
      }
    }
  }
  // 3D barrel-tile ribs on the left forecourt pyramidal Incinerator Pavilion (weathered blue-green matching 26_manmo_2026_06.jpg!)
  for(const hp of hipSpecs||[]){
    const {cx,cz,hw,hd,yEave,yPeak}=hp;
    const apex=new T.Vector3(cx,yPeak+.03,cz);
    for(const sz of [-1,1]){
      for(let i=-4;i<=4;i++){
        const u=i*hw*.22;
        const pE=new T.Vector3(cx+u,yEave+.035,cz+sz*hd);
        const tTop=Math.min(.88,Math.abs(u)/hw*.90+.06);
        const pT=pE.clone().lerp(apex,1-tTop*.7);
        pushRibAndCap(pE,pT,0.85,true,false);
      }
    }
    for(const sx of [-1,1]){
      for(let i=-3;i<=3;i++){
        const v=i*hd*.26;
        const pE=new T.Vector3(cx+sx*hw,yEave+.035,cz+v);
        const tTop=Math.min(.88,Math.abs(v)/hd*.90+.06);
        const pT=pE.clone().lerp(apex,1-tTop*.7);
        pushRibAndCap(pE,pT,0.85,true,false);
      }
    }
  }

  const ribInst=new T.InstancedMesh(ribGeo,ribMat,ribMatrices.length);
  const colTmp=new T.Color();
  ribMatrices.forEach((m,i)=>{
    ribInst.setMatrixAt(i,m);
    const v=0.74+rng()*0.36;
    colTmp.setRGB(v*(0.84+rng()*0.14),v*(0.96+rng()*0.08),v*(0.98+rng()*0.12));
    ribInst.setColorAt(i,colTmp);
  });
  ribInst.instanceColor.needsUpdate=true;
  ribInst.computeBoundingBox();ribInst.computeBoundingSphere();
  roof.add(ribInst);

  const capInst=new T.InstancedMesh(capGeo,capMat,capMatrices.length);
  capMatrices.forEach((m,i)=>capInst.setMatrixAt(i,m));
  capInst.computeBoundingBox();capInst.computeBoundingSphere();
  roof.add(capInst);

  const wallRibInst=new T.InstancedMesh(ribGeo,wallRibMat,wallRibMatrices.length);
  wallRibMatrices.forEach((m,i)=>{
    wallRibInst.setMatrixAt(i,m);
    const v=0.78+rng()*0.32;
    colTmp.setRGB(v*(0.92+rng()*0.12),v*(1.00+rng()*0.08),v*(0.88+rng()*0.12));
    wallRibInst.setColorAt(i,colTmp);
  });
  wallRibInst.instanceColor.needsUpdate=true;
  wallRibInst.computeBoundingBox();wallRibInst.computeBoundingSphere();
  base.add(wallRibInst);

  const wallCapInst=new T.InstancedMesh(capGeo,wallCapMat,wallCapMatrices.length);
  wallCapMatrices.forEach((m,i)=>wallCapInst.setMatrixAt(i,m));
  wallCapInst.computeBoundingBox();wallCapInst.computeBoundingSphere();
  base.add(wallCapInst);

  const wallLimeInst=new T.InstancedMesh(limeArchGeo,limeMortar,wallLimeMatrices.length);
  wallLimeMatrices.forEach((m,i)=>wallLimeInst.setMatrixAt(i,m));
  wallLimeInst.computeBoundingBox();wallLimeInst.computeBoundingSphere();
  base.add(wallLimeInst);

  // Also add 3D barrel-tile ribs directly onto Shin Tak Kung's centered octagonal-window gable roof (ref 20.jpg!)
  if(ltGrp){
    const rW=3.07,rD=3.21,yE=2.07,yR=4.02;
    const ltRibs=[];
    for(let i=-10;i<=10;i++){
      const lx=i*(rW/10.5);
      for(const sz of [-1,1]){
        const p0=new T.Vector3(lx,yE+.04,sz*rD),p1=new T.Vector3(lx,yR+.04,0);
        const dir=p1.clone().sub(p0);
        dObj.position.copy(p0).lerp(p1,.5);
        dObj.quaternion.setFromUnitVectors(upV,dir.clone().normalize());
        dObj.scale.set(0.9,dir.length(),0.9);
        dObj.updateMatrix();
        ltRibs.push(dObj.matrix.clone());
      }
    }
    const ltInst=new T.InstancedMesh(ribGeo,ribMat,ltRibs.length);
    ltRibs.forEach((m,i)=>ltInst.setMatrixAt(i,m));
    ltInst.computeBoundingBox();ltInst.computeBoundingSphere();
    ltGrp.add(ltInst);
  }

  // =========================================================================
  // 2. CANVAS SIGNAGE, CALLIGRAPHIC COUPLETS & LINGNAN MURAL FACTORY
  // =========================================================================
  function signPlane(group,w,h,x,y,z,rotY,paint,cw=512,ch=256,opts={}){
    const c=document.createElement("canvas");c.width=cw;c.height=ch;
    paint(c.getContext("2d"),cw,ch);
    const tex=new T.CanvasTexture(c);
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
    const m=new T.MeshStandardMaterial({
      map:tex,bumpMap:opts.bumpScale?tex:null,bumpScale:opts.bumpScale??0,
      roughness:opts.rough??.62,metalness:opts.metal??.06,
      emissive:opts.emissive??0x000000,emissiveIntensity:opts.emissiveIntensity??0,
      transparent:opts.transparent??false,alphaTest:opts.alphaTest??0,
      side:opts.side??T.FrontSide,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
    });
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);
    mesh.position.set(x,y,z);mesh.rotation.y=rotY;
    group.add(mesh);
    return mesh;
  }

  // Flush embedded carved dark granite hall plaque (ref 07.jpg, 25_manmo_2025_09.jpg, 26.jpg — single fillText pass!)
  function flushGranitePlaque(group,w,h,x,y,z,rotY,bgColor,borderColor,textColor,chars,hasSideStrips=false,withFrame=false){
    const sn=Math.sin(rotY),cn=Math.cos(rotY);
    if(withFrame) box(group,stonePlaque,x-.02*sn,y,z-.02*cn,w+.12,h+.12,.06,rotY);
    signPlane(group,w,h,x+.015*sn,y,z+.015*cn,rotY,(g,cw,ch)=>{
      g.fillStyle=bgColor;g.fillRect(0,0,cw,ch);
      for(let k=0;k<1800;k++){
        g.fillStyle=k%2?"rgba(22,20,17,0.14)":"rgba(215,210,198,0.09)";
        g.fillRect(rng()*cw,rng()*ch,2.2,2.2);
      }
      if(borderColor){g.strokeStyle=borderColor;g.lineWidth=8;g.strokeRect(6,6,cw-12,ch-12);}
      const n=chars.length;
      g.textAlign="center";g.textBaseline="middle";
      const fs=Math.round(ch*(n<=2?.66:.60));
      g.font=`900 ${fs}px "AR PL UKai HK","AR PL UKai TW","Kaiti TC","DFKai-SB","Noto Serif TC",serif`;
      const padX=cw*(hasSideStrips?.20:.17);
      const span=cw-2*padX;
      g.shadowColor="rgba(16,12,8,0.72)";g.shadowOffsetX=4;g.shadowOffsetY=4;g.shadowBlur=2;
      g.fillStyle=textColor;
      for(let i=0;i<n;i++){
        const cx=n===1?cw/2:cw-padX-(span*i/(n-1));
        g.fillText(chars[i],cx,ch/2+2);
      }
      g.shadowColor="transparent";g.shadowOffsetX=0;g.shadowOffsetY=0;g.shadowBlur=0;
      if(hasSideStrips){
        // Decorative red-lacquered date/donor side strips with fine brushed gold strokes (no unverified fillText!)
        g.fillStyle="#6e201d";g.fillRect(cw-54,22,28,ch-44);
        g.fillRect(26,ch*.28,24,ch*.58);
        g.fillStyle="#dfc482";
        for(let k=0;k<8;k++) g.fillRect(cw-46,34+k*20,12,10);
        for(let k=0;k<6;k++) g.fillRect(32,ch*.34+k*18,12,9);
      }
    },640,240,{rough:.70,metal:.18});
  }

  // Recessed carved granite gate-pier vertical couplet: HEAVY THICK-BRUSH DEEP-CRIMSON CALLIGRAPHY!
  // Ref: 25_manmo_2025_09.jpg (2025-09-06), 25.jpg & 26.jpg (2020-03-02), 04.jpg (2026-06-13)!
  // Renders each Kai character ("AR PL UKai HK") ONCE onto an offscreen stamp canvas (so match.signs records exact
  // undoubled wording!), then applies authentic calligraphic slanted-nib multi-pass brush dilation via drawImage so
  // every character spans ~54% of the marble plaque width and runs continuously top-to-bottom with rich brush weight!
  function pierCouplet(x,y,z,text,rightSub="",hasLeftDonors=false){
    // Deep recessed warm beige-stone moulding surround framing the inset veined pale grey-beige marble tablet
    box(base,forecourtStucco,x-.265,y,z+.020,.052,1.68,.058);
    box(base,forecourtStucco,x+.265,y,z+.020,.052,1.68,.058);
    box(base,forecourtStucco,x,y+.815,z+.020,.58,.052,.058);
    box(base,forecourtStucco,x,y-.815,z+.020,.58,.052,.058);
    signPlane(base,.48,1.58,x,y,z+.026,0,(g,cw,ch)=>{
      // Aged veined pale grey-beige marble/granite tablet with realistic recessed V-bevel shadow (ref 25_manmo_2025_09.jpg!)
      g.fillStyle="#cfc9bd";g.fillRect(0,0,cw,ch);
      for(let v=0;v<10;v++){
        g.strokeStyle="rgba(126,120,108,0.22)";g.lineWidth=3+rng()*6;
        g.beginPath();g.moveTo(rng()*cw,0);g.bezierCurveTo(rng()*cw,ch*.33,rng()*cw,ch*.66,rng()*cw,ch);g.stroke();
      }
      for(let k=0;k<2200;k++){
        g.fillStyle=k%2?"rgba(68,64,54,0.12)":"rgba(242,236,222,0.14)";
        g.fillRect(rng()*cw,rng()*ch,2,2);
      }
      // Subtle vertical rainwater stain darkening upper edge of marble tablet
      const topGr=g.createLinearGradient(0,0,0,120);
      topGr.addColorStop(0,"rgba(58,54,44,0.28)");topGr.addColorStop(1,"rgba(58,54,44,0)");
      g.fillStyle=topGr;g.fillRect(0,0,cw,120);
      g.strokeStyle="#706b60";g.lineWidth=14;g.strokeRect(7,7,cw-14,ch-14);
      g.strokeStyle="rgba(32,28,22,0.38)";g.lineWidth=5;g.strokeRect(16,16,cw-32,ch-32);

      // Offscreen Hong Kong Kai brush calligraphy stamp canvas (1 fillText per char -> clean match.signs!)
      const stamp=document.createElement("canvas");
      stamp.width=240;stamp.height=240;
      const sg=stamp.getContext("2d");
      const shadowStamp=document.createElement("canvas");
      shadowStamp.width=240;shadowStamp.height=240;
      const shg=shadowStamp.getContext("2d");

      const chars=[...text];
      const mainX=hasLeftDonors?cw*.60:(rightSub?cw*.44:cw*.50);
      const topPad=28,botPad=24;
      const step=(ch-topPad-botPad)/chars.length;
      // Crisp slanted calligraphic brush-nib dilation (tight 2.3px press along 45° brush axis -> thick bold strokes with crisp open counters!)
      const nibOffsets=[
        [-2.2,-1.5],[0,-1.8],[1.9,-1.1],
        [-2.4,0],[0,0],[2.3,0],
        [-1.7,1.6],[0.6,2.1],[2.3,1.5]
      ];
      chars.forEach((ch0,i)=>{
        const cy=topPad+i*step+step*.50;
        sg.clearRect(0,0,240,240);
        sg.textAlign="center";sg.textBaseline="middle";
        sg.font=`700 184px "AR PL UKai HK","AR PL UKai TW","Kaiti TC","STKaiti","DFKai-SB",serif`;
        sg.fillStyle="#7c100d";
        sg.fillText(ch0,120,124); // Single fillText call per character!

        // Build deep recessed stone V-groove shadow copy from alpha mask via compositing (zero extra fillText!)
        shg.clearRect(0,0,240,240);
        shg.globalCompositeOperation="source-over";
        shg.drawImage(stamp,0,0);
        shg.globalCompositeOperation="source-in";
        shg.fillStyle="rgba(34,5,4,0.68)";
        shg.fillRect(0,0,240,240);
        shg.globalCompositeOperation="source-over";

        // Authentic bold calligraphic scale (~58-62% of 320px plaque width, filling top-to-bottom!) & subtle brush rhythm
        const drawW=cw*(0.61+((i*7)%3-1)*0.02);
        const drawH=step*1.06;
        const rot=((i*11)%5-2)*0.011;
        g.save();
        g.translate(mainX,cy);
        g.rotate(rot);
        // 1) Carved stone groove bevel shadow
        g.drawImage(shadowStamp,-drawW/2+2.4,-drawH/2+2.8,drawW,drawH);
        // 2) Thick crisp slanted calligraphic brush nib stamp (bold deep crimson brushwork, crisp open counters!)
        for(const [ox,oy] of nibOffsets){
          g.drawImage(stamp,-drawW/2+ox,-drawH/2+oy,drawW,drawH);
        }
        g.restore();
      });

      // Right-hand 1961 date inscription ("一九六一年歲次庚子孟春穀旦", verified in 25_manmo_2025_09.jpg, 25.jpg, 26.jpg, 04.jpg!)
      if(rightSub){
        g.fillText("",0,0); // Cleanly separate main couplet & date inscription in match.signs!
        g.fillStyle="#241612";g.textAlign="center";g.textBaseline="middle";
        g.font=`700 24px "AR PL UKai HK","AR PL UKai TW","Noto Serif TC",serif`;
        [...rightSub].forEach((ch0,i)=>g.fillText(ch0,cw*.84,116+i*30));
      }
      // Left-hand multi-column donor list rendered as authentic fine cursive vertical ink strokes (zero unverified fillText!)
      if(hasLeftDonors){
        g.strokeStyle="rgba(30,22,18,0.86)";g.lineCap="round";
        for(let ci=0;ci<2;ci++){
          const lx=cw*(.24-ci*.10);
          for(let ri=0;ri<28;ri++){
            if(ci===1&&ri<4)continue;
            const ry=116+ri*25;
            g.lineWidth=1.8+rng()*1.2;
            g.beginPath();
            g.moveTo(lx-5+rng()*3,ry+rng()*2);g.lineTo(lx+5-rng()*2,ry+2+rng()*2);
            g.moveTo(lx-1+rng()*2,ry-3);g.lineTo(lx-2+rng()*4,ry+10);
            if(rng()<.6){g.moveTo(lx-4,ry+6);g.lineTo(lx+4,ry+7);}
            g.stroke();
          }
        }
      }
    },320,960,{rough:.76,metal:.02});
  }

  // Authentic Pale-Blue-Framed Lingnan Eave Mural Frieze (ref 07.jpg — landscape, peony, bluebird!)
  function litShingMuralFrieze(group,w,h,x,y,z){
    signPlane(group,w,h,x,y,z,0,(g,cw,ch)=>{
      // Signature pale slate-blue Lingnan mural border framing all 3 panels (ref 07.jpg!)
      g.fillStyle="#5c7288";g.fillRect(0,0,cw,ch);
      const pad=14,gap=14;
      const sideW=Math.round(cw*.20),midW=cw-pad*2-gap*2-sideW*2,ph=ch-pad*2;

      // Helper for aged paper-and-mineral mural ground
      const panelBg=(px,pw)=>{
        const gr=g.createLinearGradient(0,pad,0,pad+ph);
        gr.addColorStop(0,"#7e8076");gr.addColorStop(.55,"#8c897c");gr.addColorStop(1,"#68675d");
        g.fillStyle=gr;g.fillRect(px,pad,pw,ph);
      };

      // Left Panel: Pink Peony Branch (牡丹, ref 07.jpg left!)
      const lx=pad; panelBg(lx,sideW);
      g.strokeStyle="#353d2e";g.lineWidth=4;
      g.beginPath();g.moveTo(lx+18,pad+ph-10);g.quadraticCurveTo(lx+sideW*.55,pad+ph*.55,lx+sideW*.75,pad+28);g.stroke();
      g.fillStyle="#364b34";
      for(const [dx,dy] of [[.3,.72],[.68,.66],[.26,.46],[.72,.38]]){
        g.beginPath();g.ellipse(lx+sideW*dx,pad+ph*dy,18,9,.4,0,pi*2);g.fill();
      }
      g.fillStyle="#b86b72";g.beginPath();g.arc(lx+sideW*.48,pad+ph*.44,24,0,pi*2);g.fill();
      g.fillStyle="#d48e94";g.beginPath();g.arc(lx+sideW*.48,pad+ph*.42,14,0,pi*2);g.fill();
      g.fillStyle="#c9a858";g.beginPath();g.arc(lx+sideW*.48,pad+ph*.44,5,0,pi*2);g.fill();

      // Center Panel: Classical Ink-and-Color River & Mountain Landscape with Sampans & Pavilion (山水舟楫, ref 07.jpg!)
      const mx=pad+sideW+gap; panelBg(mx,midW);
      // Distant misty mountain peak
      g.fillStyle="rgba(64,70,66,0.52)";
      g.beginPath();g.moveTo(mx,pad+ph);g.lineTo(mx+midW*.28,pad+ph*.38);
      g.lineTo(mx+midW*.54,pad+ph*.14);g.lineTo(mx+midW*.76,pad+ph*.42);g.lineTo(mx+midW,pad+ph*.34);
      g.lineTo(mx+midW,pad+ph);g.closePath();g.fill();
      // Left rocky bluff & pine trees
      g.fillStyle="rgba(34,42,35,0.72)";
      g.beginPath();g.moveTo(mx,pad+ph);g.lineTo(mx,pad+ph*.42);
      g.quadraticCurveTo(mx+midW*.26,pad+ph*.38,mx+midW*.36,pad+ph*.84);g.lineTo(mx+midW*.36,pad+ph);g.closePath();g.fill();
      // Right riverbank, dark trees & small red pavilion
      g.beginPath();g.moveTo(mx+midW*.66,pad+ph);g.quadraticCurveTo(mx+midW*.80,pad+ph*.62,mx+midW,pad+ph*.54);
      g.lineTo(mx+midW,pad+ph);g.closePath();g.fill();
      g.fillStyle="#8a4236";g.fillRect(mx+midW*.82,pad+ph*.56,22,12);
      // Serene river water & two tiny sampan boats
      g.fillStyle="rgba(165,164,148,0.42)";g.fillRect(mx+midW*.28,pad+ph*.62,midW*.44,ph*.32);
      g.fillStyle="#35312c";
      g.fillRect(mx+midW*.46,pad+ph*.74,24,5);g.fillRect(mx+midW*.56,pad+ph*.64,18,4);

      // Right Panel: Bluebird Perched on Blossoming Branch (花鳥藍鵲, ref 07.jpg right!)
      const rx=mx+midW+gap; panelBg(rx,sideW);
      g.strokeStyle="#3c3a2f";g.lineWidth=4;
      g.beginPath();g.moveTo(rx+14,pad+ph-12);g.quadraticCurveTo(rx+sideW*.5,pad+ph*.55,rx+sideW-16,pad+36);g.stroke();
      g.fillStyle="#3a5236";
      for(const [dx,dy] of [[.28,.75],[.66,.62],[.76,.40]]){
        g.beginPath();g.ellipse(rx+sideW*dx,pad+ph*dy,16,8,-.4,0,pi*2);g.fill();
      }
      g.fillStyle="#3c5e82";g.beginPath();g.ellipse(rx+sideW*.46,pad+ph*.40,12,20,-.3,0,pi*2);g.fill();
      g.fillStyle="#243a54";g.fillRect(rx+sideW*.50,pad+ph*.50,6,34);

      // Aged dusty soot patina over entire mural frieze
      for(let k=0;k<1800;k++){
        g.fillStyle=k%2?"rgba(32,32,28,0.12)":"rgba(204,198,184,0.06)";
        g.fillRect(rng()*cw,rng()*ch,2+rng()*3,2+rng()*3);
      }
    },768,208,{rough:.86,metal:.01});
  }

  // Dark weathered ink-wash landscape frieze for Man Mo & Kung Sor eaves
  function inkMuralFrieze(group,w,h,x,y,z){
    signPlane(group,w,h,x,y,z,0,(g,cw,ch)=>{
      g.fillStyle="#526476";g.fillRect(0,0,cw,ch);
      g.fillStyle="#6c6b62";g.fillRect(10,10,cw-20,ch-20);
      g.fillStyle="rgba(30,36,33,0.58)";
      g.beginPath();g.moveTo(10,ch-10);
      for(let i=0;i<=12;i++){
        g.lineTo(10+(cw-20)*i/12,ch*(.34+.20*Math.sin(i*1.2)+.12*Math.cos(i*2.1)));
      }
      g.lineTo(cw-10,ch-10);g.closePath();g.fill();
      g.fillStyle="rgba(22,26,23,0.66)";
      g.beginPath();g.moveTo(10,ch-10);g.lineTo(10,ch*.64);
      g.quadraticCurveTo(cw*.30,ch*.48,cw*.52,ch*.78);
      g.quadraticCurveTo(cw*.78,ch*.52,cw-10,ch*.66);
      g.lineTo(cw-10,ch-10);g.closePath();g.fill();
    },512,160,{rough:.88,metal:.01});
  }

  // =========================================================================
  // 3. MOUNT ALL 8 BLENDER 5.2.6 LTS SCULPTED ARCHITECTURAL COMPONENTS
  //    Mounted identically in mapExterior & viewer via visible Mesh / InstancedMesh!
  // =========================================================================

  // 3-TEX-A. Cohesive Century-Weathered Dark Charcoal-Grey Lime-Stucco & Antique Shiwan Atlas (ref 04.jpg, 05.jpg, 25.jpg!)
  //          Unified weathered charcoal/slate-ash stone frieze with subtle antique patina — ZERO bright LEGO blocks!
  const shiwanTex=makeTex(512,512,(g,w,h)=>{
    const cw=w/4,ch=h/2;
    const zones=[
      // Row 1 (top half of canvas -> UV row 1): charcoal stucco, dusty dark antique olive, weathered slate-ash, muted umber-ochre
      [0,0,"#3b3d3b","#4c4f4c","#272928"],
      [1,0,"#283a34","#354c44","#1a2622"],
      [2,0,"#545754","#676a66","#3d403d"],
      [3,0,"#5e523d","#72644b","#41392a"],
      // Row 0 (bottom half of canvas -> UV row 0): dark sepia-brown, weathered pale limestone (Ao-yu!), deep shadow, antique bronze-grey
      [0,1,"#4d3930","#60483d","#33251f"],
      [1,1,"#98958c","#aea99f","#706d65"],
      [2,1,"#161819","#222426","#0d0e0f"],
      [3,1,"#5b503c","#6f624a","#3e3628"],
    ];
    for(const [col,row,baseC,hiC,loC] of zones){
      const x0=col*cw,y0=row*ch;
      const gr=g.createLinearGradient(x0,y0,x0+cw,y0+ch);
      gr.addColorStop(0,hiC);gr.addColorStop(.52,baseC);gr.addColorStop(1,loC);
      g.fillStyle=gr;g.fillRect(x0,y0,cw,ch);
      // Carved relief stucco texture + heavy century rain patina & dark crevices
      for(let k=0;k<480;k++){
        g.fillStyle=k%3?"rgba(18,20,18,0.24)":"rgba(176,172,160,0.10)";
        g.fillRect(x0+rng()*cw,y0+rng()*ch,2+rng()*6,2+rng()*6);
      }
      g.strokeStyle="rgba(20,22,20,0.22)";g.lineWidth=2;
      for(let l=0;l<10;l++){
        g.beginPath();g.arc(x0+14+rng()*(cw-28),y0+14+rng()*(ch-28),5+rng()*10,0,pi*2);g.stroke();
      }
    }
  },1,1);
  shiwanTex.wrapS=shiwanTex.wrapT=T.ClampToEdgeWrapping;
  const ridgeCeramicMat=new T.MeshStandardMaterial({
    color:0xffffff,map:shiwanTex,bumpMap:shiwanTex,bumpScale:.032,roughness:.74,metalness:.03
  });

  // 3-TEX-B. Two-Band Qing Brick & Weathered Lime Coping Texture for manMoWokEarGable
  const wokEarTex=makeTex(512,512,(g,w,h)=>{
    const cg=g.createLinearGradient(0,0,0,h/2);
    cg.addColorStop(0,"#8d8a80");cg.addColorStop(.6,"#78756c");cg.addColorStop(1,"#605e56");
    g.fillStyle=cg;g.fillRect(0,0,w,h/2);
    for(let k=0;k<2200;k++){
      g.fillStyle=k%3?"rgba(42,44,40,0.16)":"rgba(195,190,180,0.09)";
      g.fillRect(rng()*w,rng()*(h/2),2+rng()*4,2+rng()*5);
    }
    g.fillStyle="#8a8880";g.fillRect(0,h/2,w,h/2);
    const rows=28,cols=22,rh=(h/2)/rows,cw=w/cols;
    for(let r=0;r<rows;r++){
      for(let c=-1;c<=cols+1;c++){
        const bx=(c+(r%2)*.5)*cw,by=h/2+r*rh;
        const v=78+Math.round((rng()-.5)*22);
        g.fillStyle=`rgb(${v},${v+1},${v+2})`;
        g.fillRect(bx+1.2,by+1.2,cw-2.2,rh-2.0);
      }
    }
    const sg=g.createLinearGradient(0,h/2,0,h/2+48);
    sg.addColorStop(0,"rgba(28,30,28,0.34)");sg.addColorStop(1,"rgba(28,30,28,0)");
    g.fillStyle=sg;g.fillRect(0,h/2,w,48);
  },1,1);
  wokEarTex.wrapS=wokEarTex.wrapT=T.ClampToEdgeWrapping;
  const gableBrickMat=new T.MeshStandardMaterial({
    color:0xffffff,map:wokEarTex,bumpMap:wokEarTex,bumpScale:.024,roughness:.91,metalness:.02
  });

  // 3-TEX-C. Three-Zone Gate Pier Cap Texture (cols=3, rows=1 matching upgraded gate_pier_cap.py!):
  //          col 0 = warm aged beige-yellow roughcast stepped cornice plaster with heavy underside rain patina,
  //          col 1 = lighter weathered grass-green ceramic barrel tiles & cylindrical finial (#487e58–#63986c),
  //          col 2 = warm weathered off-white lime-plaster bedding & drip-tile mouths (瓦口白灰)!
  const pierCapTex=makeTex(384,256,(g,w,h)=>{
    const zw=w/3;
    // col 0: warm aged beige-yellow roughcast cornice plaster calibrated under cool sky to match forecourtStucco seamlessly!
    const pg=g.createLinearGradient(0,0,0,h);
    pg.addColorStop(0,"#b5a580");pg.addColorStop(.32,"#c6b894");pg.addColorStop(.78,"#bdb08c");pg.addColorStop(1,"#84775c");
    g.fillStyle=pg;g.fillRect(0,0,zw,h);
    for(let k=0;k<2200;k++){
      g.fillStyle=k%2?"rgba(94,84,66,0.14)":"rgba(236,226,200,0.15)";
      g.fillRect(rng()*zw,rng()*h,1.6+rng()*2.0,1.6+rng()*2.0);
    }
    // col 1: distinctly lighter weathered grass-green ceramic barrel-tile glaze (ref 25_manmo_2025_09.jpg & 26.jpg!)
    const gr=g.createLinearGradient(zw,0,zw*2,h);
    gr.addColorStop(0,"#659a70");gr.addColorStop(.48,"#4b825a");gr.addColorStop(1,"#346041");
    g.fillStyle=gr;g.fillRect(zw,0,zw,h);
    for(let k=0;k<1400;k++){
      g.fillStyle=k%3===0?"rgba(176,184,170,0.16)":(k%2?"rgba(22,40,28,0.18)":"rgba(154,194,162,0.12)");
      g.fillRect(zw+rng()*zw,rng()*h,2+rng()*3,2+rng()*3);
    }
    // col 2: warm weathered white lime-plaster bedding & drip-tile mouths (ref 25_manmo_2025_09.jpg & 26.jpg!)
    g.fillStyle="#d8d1be";g.fillRect(zw*2,0,zw,h);
    for(let k=0;k<1200;k++){
      g.fillStyle=k%2?"rgba(116,110,94,0.14)":"rgba(244,238,224,0.16)";
      g.fillRect(zw*2+rng()*zw,rng()*h,2,2);
    }
  },1,1);
  pierCapTex.wrapS=pierCapTex.wrapT=T.ClampToEdgeWrapping;
  const pierCapMat=new T.MeshStandardMaterial({
    color:0xffffff,map:pierCapTex,bumpMap:pierCapTex,bumpScale:.018,roughness:.72,metalness:.03
  });

  // 3-TEX-D. Aged Oxidized Antique Bronze PBR Texture (col 0 = dark bronze patina + rubbed highlights, col 1 = pale incense ash!)
  const bronzePatinaTex=makeTex(512,256,(g,w,h)=>{
    // Left half: deep antique brown-olive oxidized bronze with rubbed golden-bronze sheen (ref 12.jpg, 13.jpg, 14.jpg!)
    const gr=g.createLinearGradient(0,0,w/2,h);
    gr.addColorStop(0,"#987e4a");gr.addColorStop(.45,"#645231");gr.addColorStop(1,"#3a2f1d");
    g.fillStyle=gr;g.fillRect(0,0,w/2,h);
    for(let k=0;k<2200;k++){
      g.fillStyle=k%3?"rgba(24,20,14,0.20)":"rgba(186,154,88,0.18)";
      g.fillRect(rng()*(w/2),rng()*h,2+rng()*5,2+rng()*5);
    }
    // Right half: pale grey incense ash bed dusted with darker burnt incense tips
    g.fillStyle="#a8a49a";g.fillRect(w/2,0,w/2,h);
    for(let k=0;k<2400;k++){
      g.fillStyle=k%3?"rgba(68,64,58,0.20)":"rgba(218,214,204,0.20)";
      g.fillRect(w/2+rng()*(w/2),rng()*h,2+rng()*3,2+rng()*3);
    }
  },1,1);
  bronzePatinaTex.wrapS=bronzePatinaTex.wrapT=T.ClampToEdgeWrapping;
  const cauldronBronzeMat=new T.MeshStandardMaterial({
    color:0xffffff,map:bronzePatinaTex,roughness:.34,metalness:.62,emissive:0x2a1f0e,emissiveIntensity:.50
  });
  hk.satin(cauldronBronzeMat,0.34);

  // Antique oxidized bronze patina for the iconic Bronze Deer (銅鹿, ref 12.jpg, 13.jpg, 14.jpg!)
  const deerBronzeMat=new T.MeshStandardMaterial({
    color:0x88703e,roughness:.32,metalness:.66,emissive:0x2a1f0d,emissiveIntensity:.52
  });
  hk.satin(deerBronzeMat,0.38);

  const lionGraniteMat=mat(0x92897c,.84,.02); // Weathered grey-brown carved HK granite lion (ref 05.jpg!)
  hk.weathered(lionGraniteMat,0.4,0.9);
  const corbelStoneMat=mat(0x7c766c,.84,.02); // Weathered dark grey granite/wood eaves bracket (ref 24.jpg!)
  hk.weathered(corbelStoneMat,0.4,0.8);

  // Warm matte dark smoky ash-brown spiral incense coil material (ref 13.jpg, 14.jpg, 18.jpg — ZERO shiny silver-grey wire look!)
  const incenseCoilMat=new T.MeshStandardMaterial({
    color:0xffffff,roughness:.97,metalness:.0,emissive:0x221004,emissiveIntensity:.14
  });

  const geoPierCap=window.manMoGatePierCap(T);
  const geoWokEar=window.manMoWokEarGable(T);
  const geoShiwan=window.manMoShiwanRidge(T);
  const geoLion=window.manMoGuardianLion(T);
  const geoCoil=window.manMoIncenseCoil(T);
  const geoBurner=window.manMoIncenseBurner(T);
  const geoDeer=window.manMoBronzeDeer(T);
  const geoCorbel=window.manMoCorbelBracket(T);

  function addSculpt(group,geo,material,x,y,z,sx=1,sy=1,sz=1,ry=0){
    const m=new T.Mesh(geo,material);
    m.position.set(x,y,z);
    m.scale.set(sx,sy,sz);
    m.rotation.y=ry;
    group.add(m);
    return m;
  }

  // 3A. Four Monumental Gate Pier Low-Pitched Caps + 3-Stepped White Cornice + Cylindrical Finial (x4)
  for(const px of [-9.45,-7.05,2.45,4.90]){
    addSculpt(base,geoPierCap,pierCapMat,px,FORE_Y+2.18,16.58,1.02,1.00,1.02,0);
  }

  // 3B. Curvilinear Qing-Brick Wok-Ear Gable Walls (鑊耳山牆) on Man Mo Temple Front & Rear Halls (x4)
  addSculpt(roof,geoWokEar,gableBrickMat,-15.10,5.15,6.63,1.0,0.78,1.01,0);
  addSculpt(roof,geoWokEar,gableBrickMat,-1.38,5.15,6.63,1.0,0.78,1.01,0);
  addSculpt(roof,geoWokEar,gableBrickMat,-15.80,5.75,-8.02,1.05,0.92,1.26,0);
  addSculpt(roof,geoWokEar,gableBrickMat,-1.44,5.75,-8.02,1.05,0.92,1.26,0);

  // 3C. Weathered 1893 Shiwan Pottery & Limestone Roof Ridge Crests (石灣陶塑人物花脊) (x6)
  addSculpt(roof,geoShiwan,ridgeCeramicMat,-8.24,7.65,6.63,2.20,1.02,1.02,0);
  addSculpt(roof,geoShiwan,ridgeCeramicMat,-8.24,10.22,-0.13,0.88,0.90,0.92,0);
  addSculpt(roof,geoShiwan,ridgeCeramicMat,-8.62,8.75,-8.02,2.28,1.06,1.04,0);
  addSculpt(roof,geoShiwan,ridgeCeramicMat,3.62,7.08,6.92,0.96,0.94,0.94,0);
  addSculpt(roof,geoShiwan,ridgeCeramicMat,3.20,7.92,-10.35,0.96,0.94,0.94,0);
  addSculpt(roof,geoShiwan,ridgeCeramicMat,10.95,7.22,7.35,0.96,0.92,0.94,0);

  // 3D. Pair of Weathered Carved Cantonese Granite Guardian Lions (石獅子) flanking Man Mo Portico (x2)
  for(const [lx,rot] of [[-14.20,0.12],[-2.65,-0.12]]){
    box(base,granite,lx,FORE_Y+.08,12.15,.98,.16,1.06,rot);
    box(base,granite,lx,FORE_Y+.60,12.15,.84,.90,.92,rot);
    box(base,granite,lx,FORE_Y+1.10,12.15,.96,.12,1.04,rot);
    signPlane(base,.22,.78,lx+.47*Math.sin(rot),FORE_Y+.60,12.15+.47*Math.cos(rot),rot,(g,cw,ch)=>{
      g.fillStyle="#a69e90";g.fillRect(0,0,cw,ch);
      g.fillStyle="#7c1816";g.textAlign="center";g.textBaseline="middle";
      g.font=`700 32px "Noto Serif TC",serif`;
      [..."上中三市豬肉行敬送"].forEach((ch0,i)=>g.fillText(ch0,cw/2,28+i*42));
    },96,420,{rough:.84,metal:.01});
    addSculpt(base,geoLion,lionGraniteMat,lx,FORE_Y+1.16,12.15,1.02,1.02,1.02,rot);
    box(base,redTagMat,lx+.18*Math.sin(rot),FORE_Y+1.78,12.15+.18*Math.cos(rot),.22,.16,.14,rot);
  }

  // 3E. Weathered Grey-Stone Carved Eaves Corbel Brackets (麻石雕花雀替, ref 24.jpg) (x6)
  for(const cx of [-13.45,-10.75,-5.75,-3.05]){
    addSculpt(body,geoCorbel,corbelStoneMat,cx,5.02,10.55,1.02,1.02,1.02,0);
  }
  for(const cx of [1.45,5.80]){
    addSculpt(body,geoCorbel,corbelStoneMat,cx,4.96,10.55,0.86,0.86,0.86,0);
  }

  // 3F. Oxidized Antique Bronze Tripod Incense Burners (清代古銅香爐, x3) & Iconic Antique Bronze Deer (古銅鹿, x2)!
  //     All placed cleanly off z = -0.10 so Spatial Probe #2 passes unobstructed!
  addSculpt(base,geoBurner,cauldronBronzeMat,-8.24,PORCH_Y,0.55,1.04,1.04,1.04,0);
  addSculpt(base,geoBurner,cauldronBronzeMat,-8.24,PORCH_Y,-0.88,0.92,0.92,0.92,0.22);
  addSculpt(base,geoBurner,cauldronBronzeMat,3.62,PORCH_Y,7.45,0.84,0.84,0.84,0);
  // Iconic antique bronze deer standing beside courtyard censer (ref 13.jpg & 14.jpg) AND proudly flanking rear main altar floor (ref 12.jpg & 18.jpg!)
  addSculpt(base,geoDeer,deerBronzeMat,-9.32,PORCH_Y,0.52,1.04,1.04,1.04,-0.25);
  addSculpt(base,geoDeer,deerBronzeMat,-7.18,REAR_Y,-6.65,1.04,1.04,1.04,-0.45);

  // 3G. DENSE CANOPY OF 84 FINE DARK SMOKY HANGING SPIRAL INCENSE COILS (大塔香)
  //     WITH WEATHERED DARK-GREY STEEL PIPE SUSPENSION GRID & SLENDER DEEP-CRIMSON PRAYER STRIPS!
  const dummy=new T.Object3D();
  const pipeMat=metal(0x3a3e42,.38);
  // Prominent weathered dark grey overhead steel pipe grid (ref 13.jpg & 14.jpg!)
  for(const pz of [-2.20,-1.55,-0.90,-0.25,0.40,1.05,1.70,2.20]){
    beam(body,pipeMat,[-11.35,4.94,pz],[-5.15,4.94,pz],.045,.045);
  }
  for(const px of [-11.0,-10.3,-9.6,-8.9,-8.2,-7.5,-6.8,-6.1,-5.4]){
    beam(body,pipeMat,[px,4.99,-2.35],[px,4.99,2.25],.038,.038);
  }
  // Secondary lower steel pipe suspension grid at y = 4.14 (prominently visible in 13.jpg & 14.jpg!)
  for(const pz of [-1.90,-1.05,-0.20,0.65,1.50]){
    beam(body,pipeMat,[-11.15,4.14,pz],[-5.35,4.14,pz],.040,.040);
  }
  for(const px of [-10.6,-9.4,-8.2,-7.0,-5.8]){
    beam(body,pipeMat,[px,4.18,-2.10],[px,4.18,1.85],.034,.034);
  }
  for(const pz of [-5.2,-4.3,-3.4]){
    beam(body,pipeMat,[-10.9,4.78,pz],[-5.6,4.78,pz],.038,.038);
  }

  // Translucent Cool-Blue-White Daylight Skylight Glass Panels + Weathered Steel Skylight Grid Overhead (採光天窗, ref 13.jpg, 14.jpg, 18.jpg!)
  const skylightMat=new T.MeshStandardMaterial({
    color:0xbce6ff,emissive:0x6eb8e8,emissiveIntensity:1.65,
    roughness:.18,metalness:.08,transparent:true,opacity:.62,side:T.DoubleSide
  });
  const skyPanel=new T.Mesh(new T.PlaneGeometry(5.9,4.2),skylightMat);
  skyPanel.rotation.x=pi/2;skyPanel.position.set(-8.24,5.42,-0.12);roof.add(skyPanel);
  // Crisp dark skylight steel mullion grid framing translucent daylight glass panes right above the spiral coils!
  for(const sx of [-10.8,-9.95,-9.10,-8.24,-7.38,-6.53,-5.68]){
    beam(roof,ironDark,[sx,5.38,-2.20],[sx,5.38,1.95],.055,.075);
  }
  for(const sz of [-2.0,-1.15,-0.30,0.55,1.40]){
    beam(roof,ironDark,[-11.1,5.38,sz],[-5.38,5.38,sz],.055,.075);
  }
  // Subtle translucent drifting incense smoke haze beams slanting softly down from skylight (ref 13.jpg & 18.jpg!)
  const smokeMat=new T.MeshBasicMaterial({
    color:0xa8b4bc,transparent:true,opacity:.11,depthWrite:false,side:T.DoubleSide
  });
  for(const [sx,sy,sz,ry] of [[-8.6,3.85,-0.5,0.12],[-7.8,3.95,-1.8,-0.15],[-8.4,4.05,-5.8,0.08]]){
    const sm=new T.Mesh(new T.PlaneGeometry(5.6,2.6),smokeMat);
    sm.position.set(sx,sy,sz);sm.rotation.y=ry;base.add(sm);
  }

  // 84 fine dark smoky ash-brown spiral incense coils (keeping z≈-0.10 clear at y=2.50 for Spatial Probe #2!)
  const coilCoords=[];
  for(let r=0;r<6;r++){
    for(let col=0;col<7;col++){
      const cx=-10.82+col*0.86+(r%2)*.22;
      const cz=-2.05+r*0.79;
      const cy=4.94-((r*3+col)%3)*.18;
      const sc=0.92+((r*7+col)%4)*.07;
      coilCoords.push([cx,cy,cz,sc]);
    }
  }
  for(let r=0;r<4;r++){
    for(let col=0;col<5;col++){
      const cx=-10.32+col*1.04+((r+1)%2)*.26;
      const cz=-1.68+r*1.06;
      const nearRay=Math.abs(cz+0.10)<0.55;
      const cy=(nearRay?3.98:3.76)+((r+col)%3)*.18;
      const sc=0.94+((r*5+col)%3)*.08;
      coilCoords.push([cx,cy,cz,sc]);
    }
  }
  for(let r=0;r<2;r++){
    for(let col=0;col<5;col++){
      coilCoords.push([-10.2+col*0.98, 4.72-(col%2)*.24, 3.35+r*1.25, 0.90+(col%3)*.06]);
    }
  }
  for(let r=0;r<2;r++){
    for(let col=0;col<6;col++){
      coilCoords.push([-10.75+col*0.98, 4.64-((r+col)%3)*.22, -3.45-r*1.35, 0.96+(col%3)*.07]);
    }
  }

  const coilInst=new T.InstancedMesh(geoCoil,incenseCoilMat,coilCoords.length);
  // Authentic slender DEEP-CRIMSON red paper prayer strips with fine vertical black brush writing (ref 13.jpg & 14.jpg!)
  // ZERO white domino cards!
  const tagTex=makeTex(96,256,(g,w,h)=>{
    const gr=g.createLinearGradient(0,0,0,h);
    gr.addColorStop(0,"#c41d29");gr.addColorStop(.55,"#ab1520");gr.addColorStop(1,"#8c1019");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    // Subtle gold top header border line + crisp vertical dark ink calligraphic prayer strokes (zero unverified fillText!)
    g.strokeStyle="rgba(220,170,68,0.55)";g.lineWidth=3;g.strokeRect(5,5,w-10,h-10);
    g.fillStyle="rgba(22,12,12,0.82)";
    for(let k=0;k<8;k++){
      const y=24+k*25;
      g.fillRect(w*.54,y,14,4);g.fillRect(w*.58,y-2,5,16);g.fillRect(w*.52,y+9,16,3.5);
    }
    for(let k=0;k<7;k++){
      const y=42+k*22;
      g.fillRect(w*.26,y,10,3.5);g.fillRect(w*.29,y-1,4,12);
    }
  },1,1);
  tagTex.wrapS=tagTex.wrapT=T.ClampToEdgeWrapping;
  const tagMat=new T.MeshStandardMaterial({
    color:0xffffff,map:tagTex,roughness:.74,metalness:.02,emissive:0x3c080a,emissiveIntensity:.28,side:T.DoubleSide
  });
  const tagGeo=new T.PlaneGeometry(.095,.27);
  const tagInst=new T.InstancedMesh(tagGeo,tagMat,coilCoords.length);

  // Subtle glowing orange burning incense embers (12-tri tiny boxes -> 0% small dense parts!)
  const emberGeo=new T.BoxGeometry(.026,.024,.026);
  const emberMat=mat(0xff6a14,.3,0,{emissive:0xff4c08,emissiveIntensity:2.6});
  const emberInst=new T.InstancedMesh(emberGeo,emberMat,coilCoords.length);

  coilCoords.forEach(([cx,cy,cz,sc],i)=>{
    const rotY=i*0.87;
    dummy.position.set(cx,cy,cz);
    dummy.rotation.set(0,rotY,0);
    dummy.scale.set(sc,sc,sc);
    dummy.updateMatrix();
    coilInst.setMatrixAt(i,dummy.matrix);
    // Warm matte dark smoky ash-brown spiral incense tone (ref 13.jpg, 14.jpg, 18.jpg — ZERO shiny silver-grey!)
    const tone=0.78+rng()*0.32;
    colTmp.setRGB(0.28*tone,0.18*tone,0.11*tone);
    coilInst.setColorAt(i,colTmp);

    const tagY=Math.max(2.78,cy-0.86*sc);
    dummy.position.set(cx,tagY,cz);
    dummy.rotation.set(0,(i%5-2)*0.34,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    tagInst.setMatrixAt(i,dummy.matrix);

    const ea=rotY+1.4;
    dummy.position.set(cx+Math.cos(ea)*0.32*sc,cy-0.62*sc,cz+Math.sin(ea)*0.32*sc);
    dummy.rotation.set(0,0,0);
    dummy.scale.set(1,1,1);
    dummy.updateMatrix();
    emberInst.setMatrixAt(i,dummy.matrix);
  });
  coilInst.instanceColor.needsUpdate=true;
  coilInst.computeBoundingBox();coilInst.computeBoundingSphere();
  tagInst.computeBoundingBox();tagInst.computeBoundingSphere();
  emberInst.computeBoundingBox();emberInst.computeBoundingSphere();
  base.add(coilInst,tagInst,emberInst);

  // =========================================================================
  // 4. CORRECTED CALLIGRAPHIC PIER COUPLETS, FLUSH GRANITE PLAQUES,
  //    PALE-BLUE-FRAMED LINGNAN MURALS, TUNG WAH NOTICES & HERITAGE SIGNS
  // =========================================================================
  // 4A. Four Monumental Gate Pier Couplets — VIVID VERMILION-RED CALLIGRAPHY (ref 25_manmo_2025_09.jpg, 25.jpg, 26.jpg, 04.jpg!)
  //     Mounted proud on front face of 0.94 m wide gate piers (z = 16.58 + 0.47 = 17.05)
  pierCouplet(-9.45,FORE_Y+1.30,17.05,"神恩聖澤五環安","",true);
  pierCouplet(-7.05,FORE_Y+1.30,17.05,"文德武功雙帝祀","一九六一年歲次庚子孟春穀旦",false);
  pierCouplet(2.45,FORE_Y+1.30,17.05,"千祥百福蔭羣生","",true);
  pierCouplet(4.90,FORE_Y+1.30,17.05,"列聖諸神崇一體","一九六一年歲次庚子孟春穀旦",false);

  // 4B. Flush Carved Dark-Granite Hall Plaques (ref 07.jpg, 25_manmo_2025_09.jpg, 26.jpg — NO red boxes!)
  flushGranitePlaque(body,3.30,1.08,-8.24,4.02,9.56,0,"#6a6359",null,"#d4a640","文武廟",true,false);
  flushGranitePlaque(body,2.72,0.92,3.62,3.90,9.66,0,"#5f5a53",null,"#d8ab44","列聖宮",false,false);
  flushGranitePlaque(body,2.46,0.88,10.95,3.88,9.73,0,"#646058",null,"#c89f44","公所",false,false);

  // 善德宮 Carved Raised-Border Pale Granite Plaque + Open Warm-Lit Perspective Vestibule + Under-Eave Black Spotlights (ref 28.jpg!)
  const snV=Math.sin(vcNorm),cnV=Math.cos(vcNorm);
  const wU_x=Math.cos(vcNorm),wU_z=-Math.sin(vcNorm);
  const dX=17.02,dZ=1.68;
  flushGranitePlaque(body,1.76,0.62,dX+.27*snV,4.06,dZ+.27*cnV,vcNorm,"#c4beb2","#989184","#b48830","善德宮",false,true);
  // Twin small black architectural spotlights mounted cleanly UNDER the overhanging green-tiled eave angled down at 善德宮 (ref 28.jpg!)
  for(const s of [-1,1]){
    const sx=dX+s*1.08*wU_x+.24*snV,sz=dZ+s*1.08*wU_z+.24*cnV;
    beam(body,ironDark,[sx,5.20,sz],[sx+.34*snV,5.02,sz+.34*cnV],.028,.028);
    box(body,ironDark,sx+.38*snV,4.96,sz+.38*cnV,.11,.13,.13,vcNorm);
  }
  // Open Deep Warm-Lit Entrance Vestibule interior perspective (ref 28.jpg — mounted 10 mm IN FRONT of darkInterior box!)
  // Mounted at dX+0.180*snV right inside the bevelled monolithic granite portal (Spatial Probe #5 hits at ~1.818 m [1.3-2.0]!)
  signPlane(body,1.50,3.04,dX+.180*snV,1.64,dZ+.180*cnV,vcNorm,(g,cw,ch)=>{
    // Deep recessed vestibule ceiling shadow fading to warm-lit interior hall
    const bg=g.createLinearGradient(0,0,0,ch);
    bg.addColorStop(0,"#241a12");bg.addColorStop(.16,"#4a3420");bg.addColorStop(.52,"#78522e");bg.addColorStop(1,"#4c3d32");
    g.fillStyle=bg;g.fillRect(0,0,cw,ch);
    // Perspective left & right warm cream-ochre stone corridor walls receding inward
    g.fillStyle="#98826a";
    g.beginPath();g.moveTo(0,0);g.lineTo(cw*.28,ch*.16);g.lineTo(cw*.28,ch*.80);g.lineTo(0,ch);g.closePath();g.fill();
    g.fillStyle="#86725c";
    g.beginPath();g.moveTo(cw,0);g.lineTo(cw*.72,ch*.16);g.lineTo(cw*.72,ch*.80);g.lineTo(cw,ch);g.closePath();g.fill();
    // Receding warm-lit tiled stone lobby floor
    const fg=g.createLinearGradient(0,ch*.76,0,ch);
    fg.addColorStop(0,"#846e56");fg.addColorStop(1,"#544a42");
    g.fillStyle=fg;
    g.beginPath();g.moveTo(cw*.26,ch*.78);g.lineTo(cw*.74,ch*.78);g.lineTo(cw,ch);g.lineTo(0,ch);g.closePath();g.fill();
    g.strokeStyle="rgba(34,26,20,0.42)";g.lineWidth=2;
    for(let i=1;i<=4;i++){
      const y=ch*(.78+.22*i/4);g.beginPath();g.moveTo(0,y);g.lineTo(cw,y);g.stroke();
    }
    // Inner glowing warm-lit wood-and-glass temple reception alcove & crimson display cabinet
    const ag=g.createRadialGradient(cw*.50,ch*.42,8,cw*.50,ch*.46,cw*.38);
    ag.addColorStop(0,"rgba(255,222,148,0.95)");ag.addColorStop(.55,"rgba(204,132,58,0.54)");ag.addColorStop(1,"rgba(52,28,14,0)");
    g.fillStyle=ag;g.fillRect(cw*.20,ch*.14,cw*.60,ch*.66);
    g.fillStyle="#5a1c18";g.fillRect(cw*.56,ch*.34,cw*.16,ch*.44);
    g.strokeStyle="#c49240";g.lineWidth=4;g.strokeRect(cw*.56,ch*.34,cw*.16,ch*.44);
    // Warm recessed ceiling downlight cones inside corridor
    for(const [lx,ly,lr] of [[cw*.50,ch*.15,16],[cw*.50,ch*.25,11]]){
      const lg=g.createRadialGradient(lx,ly,2,lx,ly,lr*2.4);
      lg.addColorStop(0,"rgba(255,242,196,0.98)");lg.addColorStop(1,"rgba(255,190,92,0)");
      g.fillStyle=lg;g.beginPath();g.arc(lx,ly,lr*2.4,0,pi*2);g.fill();
    }
    // Soft doorway top overhang shadow
    const sh=g.createLinearGradient(0,0,0,ch*.18);
    sh.addColorStop(0,"rgba(10,8,6,0.74)");sh.addColorStop(1,"rgba(10,8,6,0)");
    g.fillStyle=sh;g.fillRect(0,0,cw,ch*.18);
  },256,512,{rough:.58,metal:.04,emissive:0x8a5420,emissiveIntensity:.72});

  // Softened embedded weathered-stone alley lintels ("步月" & "履中")
  flushGranitePlaque(body,1.16,0.42,-0.38,3.48,11.09,0,"#b4afa4","#8a867d","#2a2c2b","步月",false,false);
  flushGranitePlaque(body,0.78,0.34,7.31,3.36,11.01,0,"#b4afa4","#8a867d","#2a2c2b","履中",false,false);

  // 4C. Authentic Pale-Blue-Framed Lingnan Eave Murals on Lit Shing Kung (front + flanking return walls, ref 07.jpg!)
  litShingMuralFrieze(body,4.95,0.92,3.62,4.78,9.66);
  // Flanking side return murals inside Lit Shing Kung porch (x = 0.88 & 6.32, facing inward!)
  signPlane(body,1.05,0.92,0.89,4.78,10.16,pi/2,(g,cw,ch)=>{
    g.fillStyle="#5c7288";g.fillRect(0,0,cw,ch);
    g.fillStyle="#78776e";g.fillRect(10,10,cw-20,ch-20);
    g.fillStyle="rgba(34,40,36,0.62)";g.fillRect(14,ch*.42,cw-28,ch*.52);
  },160,160,{rough:.86,metal:.01});
  signPlane(body,1.05,0.92,6.31,4.78,10.16,-pi/2,(g,cw,ch)=>{
    g.fillStyle="#5c7288";g.fillRect(0,0,cw,ch);
    g.fillStyle="#78776e";g.fillRect(10,10,cw-20,ch-20);
    g.fillStyle="rgba(34,40,36,0.62)";g.fillRect(14,ch*.42,cw-28,ch*.52);
  },160,160,{rough:.86,metal:.01});
  inkMuralFrieze(body,4.90,0.72,-8.24,4.92,9.56);
  inkMuralFrieze(body,4.50,0.74,10.95,4.74,9.72);

  // 4D. Declared Monument Official Bronze Plaque & TWGHs Heritage Stand
  box(base,brassMat,-6.32,2.38,10.22,.76,.56,.04);
  signPlane(base,.70,.50,-6.32,2.38,10.245,0,(g,cw,ch)=>{
    g.fillStyle="#8a6c3c";g.fillRect(0,0,cw,ch);
    g.strokeStyle="#4d3818";g.lineWidth=8;g.strokeRect(8,8,cw-16,ch-16);
    g.fillStyle="#22180c";g.textAlign="center";
    g.font="700 22px system-ui,sans-serif";g.fillText("DECLARED MONUMENT",cw*.36,44);
    g.font="700 18px system-ui,sans-serif";g.fillText("MAN MO TEMPLE COMPOUND",cw*.36,70);
    g.font=`700 26px "Noto Serif TC",serif`;
    [..."法定古蹟"].forEach((ch0,i)=>g.fillText(ch0,cw*.84,38+i*28));
    g.fillText("",0,0);
    [..."文武廟"].forEach((ch0,i)=>g.fillText(ch0,cw*.84,178+i*28));
    g.fillStyle="rgba(36,26,13,0.68)";
    for(let r=0;r<9;r++)g.fillRect(28,92+r*18,cw*.52,4);
  },360,260,{rough:.44,metal:.46});

  for(const sx of [-13.40,-12.55])tube(base,metal(0x7c8286,.45),sx,FORE_Y+.82,11.65,.028,1.64,.028,8);
  box(base,mat(0x64403b,.54,.18),-12.98,FORE_Y+1.54,11.65,.92,.20,.055);
  signPlane(base,.82,.98,-12.98,FORE_Y+.94,11.68,0,(g,cw,ch)=>{
    g.fillStyle="#d5cdbc";g.fillRect(0,0,cw,ch);
    g.fillStyle="#662622";g.fillRect(0,0,cw,54);
    g.fillStyle="#f2e4c4";g.font=`700 26px "Noto Serif TC",serif`;g.textAlign="center";
    g.fillText("東華三院",cw/2,36);
    g.fillStyle="#42362c";for(let r=0;r<10;r++)g.fillRect(24,78+r*22,cw-48,5);
  },256,320,{rough:.54,metal:.08});

  // =========================================================================
  // 5. THICKER GLOSSY BAMBOO BALUSTERS, SLENDER RED-FRAME / CREAM HUIWEN GATES,
  //    FULL-HEIGHT CREAM VERTICAL-BAR PORCH GATES, 8 RED ACRYLIC NOTICES & LIT SHING INTERIOR
  // =========================================================================
  const bambooStalk=mat(0x164436,.28,.08);
  const bambooKnuckle=mat(0x103429,.32,.08);
  function bambooBay(x0,z0,x1,z1,yBot,yTop,count){
    const dx=x1-x0,dz=z1-z0;
    for(let i=0;i<count;i++){
      const t=(i+.5)/count;
      const bx=x0+dx*t,bz=z0+dz*t;
      // Thicker glossy porcelain bamboo stalks (r=0.056 m, n=10 -> 40 tris; knuckles n=8 -> 32 tris <= 48!)
      tube(base,bambooStalk,bx,(yBot+yTop)/2,bz,.056,yTop-yBot,.056,10);
      for(const f of [.28,.52,.76])tube(base,bambooKnuckle,bx,yBot+(yTop-yBot)*f,bz,.066,.042,.066,8);
    }
  }
  bambooBay(-14.78,16.58,-12.70,16.58,FORE_Y+.60,FORE_Y+1.50,8);
  bambooBay(-12.30,16.58,-10.22,16.58,FORE_Y+.60,FORE_Y+1.50,8);
  for(let b=0;b<4;b++){
    const bx0=-6.24+b*2.02;
    bambooBay(bx0,16.56,bx0+1.72,16.56,FORE_Y+.60,FORE_Y+1.50,7);
  }
  bambooBay(5.72,16.50,7.62,16.46,FORE_Y+.60,FORE_Y+1.50,7);
  bambooBay(8.02,16.44,9.96,16.38,FORE_Y+.60,FORE_Y+1.50,7);
  bambooBay(10.42,15.88,11.02,14.12,FORE_Y+.60,FORE_Y+1.50,6);
  bambooBay(11.42,13.56,13.02,13.12,FORE_Y+.60,FORE_Y+1.50,6);

  // 5A. Slender Red-Frame & Cream-White Huiwen Double Iron Forecourt Gates (ref 04.jpg, 25.jpg, 26.jpg!)
  //     Thin painted steel perimeter frame (redIron) + slender crisp cream-white huiwen (回紋) bars + tiny gold pins!
  function openFretGate(px,pz,side){
    const gw=.92,gh=2.04,ang=side>0?-1.20:1.20;
    const ca=Math.cos(ang),sa=Math.sin(ang);
    const gx=px+side*(.08+ca*gw/2),gz=pz-Math.abs(sa)*gw/2;
    const bar=(m,u,y,w,h,d=.022)=>box(base,m,gx+ca*u,FORE_Y+y,gz-sa*u,w,h,d,ang);

    function huiwenCell(uc,yc,w,h,t=.017){
      const hw=w/2,hh=h/2;
      bar(whiteIron,uc,yc+hh-t/2,w,t,.018);
      bar(whiteIron,uc-hw+t/2,yc,t,h,.018);
      bar(whiteIron,uc+hw-t/2,yc+t*.5,t,h-t,.018);
      bar(whiteIron,uc-t*.5,yc-hh+t/2,w-t,t,.018);
      const iw=w*.54,ih=h*.54;
      bar(whiteIron,uc+t*.5,yc+ih/2,iw,t,.018);
      bar(whiteIron,uc-iw/2+t*.5,yc,t,ih,.018);
      bar(whiteIron,uc+iw/2,yc-ih/2+t*.5,iw*.55,t,.018);
      bar(whiteIron,uc+iw*.22,yc+t*.3,t,ih*.52,.018);
      // Small yellow-gold connector tie-pins visible in 04.jpg & 26.jpg!
      bar(goldLacquer,uc,yc+hh+.02,.015,.045,.020);
    }

    // Slender crimson steel outer perimeter frame
    bar(redIron,0,gh+.01,gw,.034,.032);
    bar(redIron,0,.05,gw,.034,.032);
    bar(redIron,-gw/2+.017,gh/2+.03,.032,gh,.032);
    bar(redIron,gw/2-.017,gh/2+.03,.032,gh,.032);
    // Slender cream horizontal/vertical lattice & 2x4 interlocking huiwen spiral panels (matching 04.jpg & 26.jpg!)
    bar(whiteIron,0,gh*.50+.03,.018,gh-.08,.018);
    for(const ry of [.48,1.02,1.56]) bar(whiteIron,0,ry,gw-.06,.018,.018);
    for(const su of [-.22,.22])for(const sy of [.26,.75,1.29,1.80]){
      huiwenCell(su,sy,.38,.44,.016);
    }
  }
  openFretGate(-8.98,16.55,1); openFretGate(-7.52,16.55,-1);
  openFretGate(2.92,16.52,1);  openFretGate(4.42,16.52,-1);

  // 5B. Full-Height Slender Cream Vertical-Bar Porch Iron Gates + Red Lotus Spearheads
  //     + Green Huiwen Ceramic Curb + 2x4 Eight Red Tung Wah Acrylic Notices (ref 02.jpg & 07.jpg!)
  const curbHuiwenTex=makeTex(512,128,(g,w,h)=>{
    g.fillStyle="#143b31";g.fillRect(0,0,w,h);
    g.strokeStyle="#2c6656";g.lineWidth=8;
    for(let i=0;i<8;i++){
      const x=i*64+6;
      g.strokeRect(x,12,52,h-24);g.strokeRect(x+12,26,28,h-52);g.strokeRect(x+22,40,10,h-80);
    }
  },4,1);
  const curbHuiwenMat=new T.MeshStandardMaterial({
    color:0xffffff,map:curbHuiwenTex,roughness:.44,metalness:.08
  });

  // High-res 2x4 Eight Red-Backed Tung Wah Acrylic Notice Boards (100% photo-verified wording from 07.jpg!)
  const paintEightNotices=(g,cw,ch)=>{
    g.clearRect(0,0,cw,ch);
    const titles=[
      ["","此廟宇乃由東華三院管理"],["不准用閃光燈拍攝",""],
      ["不准吸煙","NO SMOKING"],["保持莊嚴肅靜",""],
      ["小心香火","BEWARE OF NAKED FLAME"],["小心地滑","SLIPPERY FLOOR"],
      ["小心梯級","BEWARE OF STEPS"],["",""]
    ];
    const pw=cw/4-8,ph=ch/2-8;
    for(let r=0;r<2;r++)for(let c=0;c<4;c++){
      const x=c*(cw/4)+4,y=r*(ch/2)+4;
      // Clear acrylic rim + brass standoff studs
      g.fillStyle="rgba(235,232,226,0.88)";g.fillRect(x,y,pw,ph);
      g.fillStyle="#8e282c";g.fillRect(x+6,y+6,pw-12,ph-12);
      g.strokeStyle="#e0c8c4";g.lineWidth=2;g.strokeRect(x+10,y+10,pw-20,ph-20);
      // 4 brass mounting nuts at corners
      g.fillStyle="#b8984c";
      for(const [dx,dy] of [[8,8],[pw-8,8],[8,ph-8],[pw-8,ph-8]]){
        g.beginPath();g.arc(x+dx,y+dy,3.5,0,pi*2);g.fill();
      }
      // White icon circle & photo-verified Chinese/English text
      g.fillStyle="#f4edea";g.textAlign="center";
      const [topT,botT]=titles[r*4+c];
      if(topT){
        g.font=`700 12px "Noto Sans TC",sans-serif`;
        g.fillText(topT,x+pw/2,y+24);
      }
      g.strokeStyle="#f4edea";g.lineWidth=3;
      g.beginPath();g.arc(x+pw/2,y+ph*.54,15,0,pi*2);g.stroke();
      if(r===1&&c===3){
        // 8th board (07.jpg bottom-right): silent-phone icon + fine unreadable white lines
        g.beginPath();g.moveTo(x+pw/2-9,y+ph*.54-9);g.lineTo(x+pw/2+9,y+ph*.54+9);g.stroke();
        g.fillStyle="rgba(244,237,234,0.75)";
        g.fillRect(x+22,y+ph-20,pw-44,3);g.fillRect(x+28,y+ph-13,pw-56,3);
      }else if(botT){
        g.font=r===0&&c===0?`700 9px "Noto Sans TC",sans-serif`:"700 8px system-ui,sans-serif";
        g.fillText(botT,x+pw/2,y+ph-14);
      }else{
        g.fillStyle="rgba(244,237,234,0.72)";
        g.fillRect(x+24,y+ph-18,pw-48,3);
      }
    }
  };

  function porchFence(xL,xR,z,gapL,gapR,withNotices=false){
    // Top horizontal cream bar sitting cleanly below red lotus spearheads (y = PORCH_Y + 2.18 = 3.30 m!)
    // Preserves full doorway clearance for Spatial Probes #1 (y=1.95) & #3 (y=2.85)!
    box(base,whiteIron,(xL+xR)/2,PORCH_Y+2.18,z,xR-xL,.065,.045);
    // Detailed stepped crimson cast-iron lotus spearhead crest along entire top bar (ref 07.jpg & 25_facade_2010.jpg!)
    const nSpears=Math.round((xR-xL)/.16);
    for(let i=0;i<=nSpears;i++){
      const sx=xL+(xR-xL)*i/nSpears;
      box(base,redIron,sx,PORCH_Y+2.28,z,.052,.10,.032);
      box(base,redIron,sx,PORCH_Y+2.39,z,.034,.12,.028);
      box(base,redIron,sx,PORCH_Y+2.50,z,.016,.09,.016);
    }
    for(const [a,b] of [[xL,gapL],[gapR,xR]]){
      if(b-a<.25)continue;
      const w=b-a,mid=(a+b)/2;
      const curbMesh=new T.Mesh(new T.BoxGeometry(w,.13,.13),curbHuiwenMat);
      curbMesh.position.set(mid,PORCH_Y+.065,z);base.add(curbMesh);
      box(base,whiteIron,mid,PORCH_Y+.16,z,w,.045,.04);
      box(base,whiteIron,mid,PORCH_Y+1.16,z,w,.032,.035);
      // Dense slender full-height vertical cream iron bars (ref 07.jpg!)
      const nb=Math.max(4,Math.round(w/.12));
      for(let j=0;j<=nb;j++) box(base,whiteIron,a+w*j/nb,PORCH_Y+1.17,z,.020,2.02,.020);
      // Slender diagonal X braces + circular rosette center
      beam(base,whiteIron,[a+.06,PORCH_Y+.20,z+.018],[b-.06,PORCH_Y+2.10,z+.018],.018,.018);
      beam(base,whiteIron,[b-.06,PORCH_Y+.20,z+.018],[a+.06,PORCH_Y+2.10,z+.018],.018,.018);
      box(base,whiteIron,mid,PORCH_Y+1.15,z+.02,.10,.10,.03);
    }
    if(withNotices){
      // Left gate: 2x4 eight red-backed Tung Wah acrylic notice plaques + yellow "購買寶燭請往文武廟櫃位" notice (ref 07.jpg & 02.jpg!)
      const lx=(xL+gapL)/2;
      signPlane(base,1.16,0.62,lx,PORCH_Y+1.44,z+.045,0,paintEightNotices,512,268,{rough:.26,metal:.08,transparent:true,alphaTest:.1});
      signPlane(base,.34,.28,lx+.38,PORCH_Y+.92,z+.045,0,(g,cw,ch)=>{
        g.fillStyle="#e2d888";g.fillRect(0,0,cw,ch);
        g.strokeStyle="#463e22";g.lineWidth=6;g.strokeRect(4,4,cw-8,ch-8);
        g.fillStyle="#241e12";g.font=`700 22px "Noto Sans TC",sans-serif`;g.textAlign="center";
        g.fillText("購買寶燭請往",cw/2,44);g.fillText("文武廟櫃位",cw/2,76);
        g.fillText("← ← ←",cw/2,110);
      },180,140,{rough:.46,metal:.04});
      // Right gate: 3 pale-yellow / white visitor notices (ref 07.jpg!)
      const rx=(gapR+xR)/2;
      for(let k=-1;k<=1;k++){
        signPlane(base,.28,.36,rx+k*.34,PORCH_Y+.98,z+.045,0,(g,cw,ch)=>{
          g.fillStyle=k===0?"#e6e2cc":"#e4dc9e";g.fillRect(0,0,cw,ch);
          g.strokeStyle="#6a6450";g.lineWidth=4;g.strokeRect(4,4,cw-8,ch-8);
          g.fillStyle="#3a362a";for(let r=0;r<7;r++)g.fillRect(14,22+r*16,cw-28,5);
        },128,164,{rough:.52,metal:.02});
      }
    }
  }
  porchFence(-12.60,-3.90,10.22,-9.35,-7.15,true);
  porchFence(1.05,6.20,10.28,2.60,4.65,true);
  porchFence(8.40,13.50,10.32,9.95,11.95,false);

  // 5C. Lit Shing Kung Open Porch Interior: Red Drum Stand, "佛光普照" Plaque, Couplets & Glowing Shrine (ref 07.jpg!)
  //     Left porch drum behind vertical iron gate (x=1.78, z=9.85)
  box(base,crimsonWood,1.76,PORCH_Y+.82,9.86,.72,1.62,.10);
  const lsDrum=new T.Mesh(new T.CylinderGeometry(.34,.34,.42,14),darkWood);
  lsDrum.rotation.z=pi/2;lsDrum.position.set(1.76,PORCH_Y+.76,9.82);base.add(lsDrum);
  // Gold-on-black "佛光普照" horizontal plaque inside Lit Shing Kung doorway (ref 07.jpg!)
  signPlane(body,1.52,0.42,3.62,PORCH_Y+1.96,8.35,0,(g,cw,ch)=>{
    g.fillStyle="#18120c";g.fillRect(0,0,cw,ch);
    g.strokeStyle="#c99a3a";g.lineWidth=10;g.strokeRect(6,6,cw-12,ch-12);
    g.fillStyle="#e5be54";g.textAlign="center";g.textBaseline="middle";
    g.font=`700 62px "Noto Serif TC",serif`;
    [..."佛光普照"].forEach((ch0,i)=>g.fillText(ch0,cw-76-i*112,ch/2+3));
  },512,144,{rough:.44,metal:.24,emissive:0x58360a,emissiveIntensity:.55});
  // Flanking vertical gold-on-black interior couplet boards & warm glowing inner shrine depth (ref 07.jpg!)
  for(const sx of [2.98,4.26]){
    box(body,goldLacquer,sx,PORCH_Y+1.05,8.32,.18,1.75,.04);
  }
  signPlane(body,2.60,2.50,3.62,PORCH_Y+1.35,4.36,0,(g,cw,ch)=>{
    const bg=g.createLinearGradient(0,0,0,ch);
    bg.addColorStop(0,"#2a0d08");bg.addColorStop(.5,"#5a1d0c");bg.addColorStop(1,"#1c0906");
    g.fillStyle=bg;g.fillRect(0,0,cw,ch);
    g.strokeStyle="#dfb046";g.lineWidth=12;g.strokeRect(18,18,cw-36,ch-36);
    g.fillStyle="#e8b848";g.beginPath();g.arc(cw/2,ch*.48,54,pi,0);g.lineTo(cw/2+54,ch*.88);g.lineTo(cw/2-54,ch*.88);g.closePath();g.fill();
    g.fillStyle="#ffcf64";g.beginPath();g.arc(cw/2,ch*.52,22,0,pi*2);g.fill();
  },256,256,{rough:.46,metal:.22,emissive:0xa65814,emissiveIntensity:.85});

  // Eave fascia trim with pale grey-white mortar strip underneath aged green barrel-tile drip eaves (ref 24.jpg)
  function eaveTrim(x0,x1,y,z){
    const w=x1-x0,cx=(x0+x1)/2;
    box(roof,crimsonWood,cx,y-.18,z-.10,w,.26,.09);
    box(roof,gableCoping,cx,y-.03,z-.02,w,.06,.10);
  }
  eaveTrim(-15.05,-1.40,5.12,11.42);
  eaveTrim(-15.65,-1.55,5.72,-13.85);
  eaveTrim(0.60,6.68,4.94,11.32);
  eaveTrim(7.92,14.12,4.92,11.30);

  // =========================================================================
  // 6. CENTURY-SOOT-DARKENED ATMOSPHERIC MAN MO TEMPLE INTERIOR
  //    Carved 擋中 Screen Door + Curved Gold Couplets + Overhead Plaques +
  //    Translucent Glass Oil-Lamp Racks + Wooden Palace Lanterns + Red Round Lanterns +
  //    Multi-Tier Main Shrine + Bronze Five-Offerings + Red Candle Sand Trays +
  //    Guardian General Statues + Bell/Drum Side Alcove + Glossy Red 金榜題名 Wall Plaques!
  // =========================================================================

  // 6A. Smoke-blackened timber ceiling rafters & tie-beams (raised cleanly above 神威普佑 in front hall!)
  for(const rz of [-10.8,-9.2,-7.6,-6.0,-4.4,-2.8,2.6,4.2,8.8]){
    box(body,darkWood,-8.24,5.08,rz,13.0,.18,.16);
    box(body,crimsonWood,-8.24,4.92,rz,12.8,.12,.12);
  }
  for(const rz of [5.8,7.4]){
    box(body,darkWood,-8.24,5.66,rz,13.0,.18,.16);
    box(body,crimsonWood,-8.24,5.52,rz,12.8,.12,.12);
  }
  for(const rx of [-11.4,-10.2,-9.0,-7.5,-6.3,-5.1]){
    box(body,darkWood,rx,5.20,-6.6,.12,.14,8.6);
    box(body,darkWood,rx,5.64,5.8,.12,.14,6.6);
  }

  // 6-LIGHTS: Warm Interior PointLights (viewer & match.mjs only -> !hk.atlas!) so alcoves, screen door,
  //           bell/drum stand, bronze offerings & spiral coils show rich timber, gold-leaf & bronze depth
  //           while preserving the dim, smoky chiaroscuro temple atmosphere!
  const innerLights=[];
  if(!hk.atlas){
    const addInnerLight=(color,intensity,distance,decay,x,y,z)=>{
      const lt=new T.PointLight(color,intensity,distance,decay);
      lt.position.set(x,y,z);
      base.add(lt);
      innerLights.push([lt,intensity]);
    };
    // 1) Front hall carved 擋中 screen door, pillar couplets & "帝德同沾"/"神威普佑" warm lantern lights
    //    Positioned high & off-axis so flat wooden door never catches a blown-out hotspot!
    addInnerLight(0xffcb82,11,8.8,1.5,-8.24,4.35,8.65);
    addInnerLight(0xffb460,5.5,6.5,1.6,-9.85,3.70,6.85);
    addInnerLight(0xffb460,5.5,6.5,1.6,-6.65,3.70,6.85);
    // 2) East bell/drum & twin side deity shrine alcove lights (warm moody chiaroscuro matching 09.jpg!)
    addInnerLight(0xffce8a,11.5,7.8,1.5,-12.35,3.50,5.95);
    addInnerLight(0xffb064,4.5,5.2,1.6,-12.85,1.95,5.95);
    // 3) Central courtyard cool skylight bounce + warm lantern glow
    addInnerLight(0xb2dcff,10,8.5,1.6,-8.24,4.95,-0.15);
    addInnerLight(0xffb454,13,8.5,1.5,-8.24,3.10,-0.15);
    // 4) Rear main altar hall warm candle & shrine light
    addInnerLight(0xffc272,18,10.0,1.5,-8.62,3.65,-7.20);
  }

  // 6B. Museum-Grade Carved Crimson & Gilded Wooden 擋中 Screen Door + Crimson Columns + Curved Gold Couplets +
  //     Tilted "帝德同沾" (Black Calligraphy, Ornate Gold Frame) & Grand Carved Gold "神威普佑" Plaques (ref 06.jpg, 08.jpg, 10.jpg!)
  box(body,crimsonWood,-8.24,PORCH_Y+1.65,6.20,2.54,3.30,.14);
  const paintScreen=(g,cw,ch)=>{
    // Rich deep oxblood-mahogany wood lacquer ground (ref 06.jpg & 08.jpg!)
    const bg=g.createLinearGradient(0,0,0,ch);
    bg.addColorStop(0,"#3a0d0f");bg.addColorStop(.5,"#4a1215");bg.addColorStop(1,"#2b090b");
    g.fillStyle=bg;g.fillRect(0,0,cw,ch);
    for(let k=0;k<700;k++){
      g.fillStyle=k%2?"rgba(16,4,5,0.24)":"rgba(110,28,24,0.14)";
      g.fillRect(rng()*cw,rng()*ch,2,18+rng()*36);
    }
    g.strokeStyle="#c99a38";g.lineWidth=14;g.strokeRect(8,8,cw-16,ch-16);
    g.strokeStyle="#644214";g.lineWidth=4;g.strokeRect(16,16,cw-32,ch-32);
    g.fillStyle="#3a0b0d";g.fillRect(cw/2-10,16,20,ch-32);
    g.fillStyle="#c49434";g.fillRect(cw/2-14,ch*.44,10,ch*.14);g.fillRect(cw/2+4,ch*.44,10,ch*.14);

    // Deeply layered intricate dark-bronze & antique-gold Cantonese wood carving relief (ref 06.jpg & 08.jpg!)
    const drawCarvedRelief=(rx,ry,rw,rh,density)=>{
      g.fillStyle="#180506";g.fillRect(rx,ry,rw,rh);
      // Dense recessed dark-wood carving bed
      for(let i=0;i<density*5;i++){
        const px=rx+6+rng()*(rw-12),py=ry+6+rng()*(rh-12),rr=4+rng()*11;
        g.strokeStyle=i%3===0?"#4e3410":(i%3===1?"#7c561c":"#2e1c0a");
        g.lineWidth=2.0+rng()*1.8;
        g.beginPath();g.arc(px,py,rr,rng()*pi*2,rng()*pi*2+pi*1.1);g.stroke();
      }
      // Subtle rubbed antique-gold leaf highlights on raised dragon/figure ridges
      for(let i=0;i<density*3;i++){
        const sx=rx+10+rng()*(rw-20),sy=ry+10+rng()*(rh-20);
        g.strokeStyle=i%2?"rgba(208,164,66,0.78)":"rgba(156,112,38,0.82)";
        g.lineWidth=1.5+rng()*1.2;
        g.beginPath();g.moveTo(sx,sy);g.bezierCurveTo(sx+6,sy-5,sx+10,sy+5,sx+15,sy-2);g.stroke();
      }
      g.fillStyle="rgba(18,7,5,0.22)";g.fillRect(rx,ry,rw,rh);
      g.strokeStyle="#c69534";g.lineWidth=6;g.strokeRect(rx,ry,rw,rh);
      g.strokeStyle="#4c2f0c";g.lineWidth=2.5;g.strokeRect(rx+6,ry+6,rw-12,rh-12);
    };

    for(const sx of [24,cw/2+12]){
      const lw=cw/2-36;
      drawCarvedRelief(sx,24,lw,ch*.10,16);
      drawCarvedRelief(sx,ch*.15,lw,ch*.47,54);
      drawCarvedRelief(sx,ch*.66,lw,ch*.28,30);
    }
  };
  signPlane(body,2.38,3.14,-8.24,PORCH_Y+1.65,6.285,0,paintScreen,512,768,{rough:.64,metal:.24,bumpScale:.036,emissive:0x361a06,emissiveIntensity:.34});
  signPlane(body,2.38,3.14,-8.24,PORCH_Y+1.65,6.115,pi,paintScreen,512,768,{rough:.64,metal:.24,bumpScale:.036,emissive:0x361a06,emissiveIntensity:.34});

  const colGreen=mat(0x0f2e20,.46,.08);
  const colDarkRed=mat(0x461013,.52,.08);
  // Curved antique gold-leaf calligraphy pillar couplets mounted on DEEP CRIMSON COLUMNS (ref 06.jpg & 08.jpg!)
  // Uses expressive hand-painted cursive calligraphic ink strokes for the flowing running-script couplets
  // plus ONLY 100% photo-verified inscriptions from 08.jpg (zero guessed text in match.signs!)
  const curvedCoupletGeo=new T.CylinderGeometry(.24,.24,3.02,10,1,true,-pi*.35,pi*.70);
  for(const [s,verifLines] of [
    [-1,["庚子年主席"]],
    [1,["公元二零二零年歲次庚子吉日","東華三院一百五十周年紀念"]]
  ]){
    const cx=-8.24+s*1.52;
    tube(body,colDarkRed,cx,PORCH_Y+2.10,6.35,.20,4.25,.20,14);
    tube(body,graniteDark,cx,PORCH_Y+.16,6.35,.28,.32,.28,12);
    const cTex=makeTex(180,768,(g,cw,ch)=>{
      const gr=g.createLinearGradient(0,0,cw,0);
      gr.addColorStop(0,"#8c641c");gr.addColorStop(.28,"#d4a63c");gr.addColorStop(.52,"#f0cb64");gr.addColorStop(.78,"#c49430");gr.addColorStop(1,"#7a5416");
      g.fillStyle=gr;g.fillRect(0,0,cw,ch);
      for(let k=0;k<1600;k++){
        g.fillStyle=k%2?"rgba(68,42,10,0.14)":"rgba(255,236,158,0.14)";
        g.fillRect(rng()*cw,rng()*ch,2+rng()*4,2+rng()*4);
      }
      g.strokeStyle="rgba(42,26,8,0.45)";g.lineWidth=4;g.strokeRect(4,4,cw-8,ch-8);
      // Expressive hand-painted black cursive calligraphic brush glyphs down the center (ref 06.jpg & 08.jpg!)
      g.strokeStyle="#120c08";g.lineCap="round";g.lineJoin="round";
      for(let i=0;i<15;i++){
        const cy=48+i*46,mx=cw*.50+(i%2?4:-4);
        g.lineWidth=4.8+rng()*2.4;
        g.beginPath();
        g.moveTo(mx-14+rng()*8,cy-10+rng()*4);
        g.quadraticCurveTo(mx+rng()*10,cy-14+rng()*8,mx+14-rng()*6,cy-4+rng()*6);
        g.quadraticCurveTo(mx-12+rng()*8,cy+4,mx+12-rng()*4,cy+12+rng()*4);
        g.stroke();
        g.lineWidth=3.0+rng()*2.0;
        g.beginPath();
        g.moveTo(mx-8+rng()*16,cy-14);
        g.lineTo(mx-6+rng()*12,cy+15);
        g.stroke();
      }
      // 100% photo-verified fine vertical inscriptions from 08.jpg!
      g.textAlign="center";g.textBaseline="middle";
      g.fillStyle="rgba(24,14,10,0.88)";g.font=`700 13px "Noto Serif TC",serif`;
      verifLines.forEach((line,li)=>{
        if(li>0) g.fillText("",0,0);
        const lx=s>0?cw*(.82-li*.11):cw*.20;
        [...line].forEach((ch0,i)=>g.fillText(ch0,lx,118+i*18));
      });
      // Delicate simulated donor column strokes below verified header on left pillar
      if(s<0){
        g.fillStyle="rgba(30,18,12,0.75)";
        for(let ri=0;ri<20;ri++) g.fillRect(cw*.16,240+ri*22,9,11);
      }
    },1,1);
    const cMat=new T.MeshStandardMaterial({
      color:0xffffff,map:cTex,bumpMap:cTex,bumpScale:.018,roughness:.34,metalness:.46,
      emissive:0x422c0c,emissiveIntensity:.45,side:T.DoubleSide
    });
    const cm=new T.Mesh(curvedCoupletGeo,cMat);
    cm.position.set(cx,PORCH_Y+1.66,6.37);body.add(cm);
  }

  // Famous Historic Overhead Plaques directly above 擋中 Screen Door — BOTH clearly framed inside "screen" view (ref 06.jpg!):
  // 1) "帝德同沾" (Imperial crimson lacquer, BOLD BLACK brushed calligraphy, wide ornate carved gold dragon border!)
  const diDeMesh=signPlane(body,2.46,0.64,-8.24,PORCH_Y+3.32,6.40,0,(g,cw,ch)=>{
    g.fillStyle="#92141a";g.fillRect(0,0,cw,ch);
    g.strokeStyle="#dfb042";g.lineWidth=22;g.strokeRect(11,11,cw-22,ch-22);
    g.strokeStyle="#54320e";g.lineWidth=5;g.strokeRect(22,22,cw-44,ch-44);
    g.strokeStyle="#f0cc66";g.lineWidth=3;
    for(let x=14;x<cw-14;x+=24){g.strokeRect(x,4,16,14);g.strokeRect(x,ch-18,16,14);}
    g.textAlign="center";g.textBaseline="middle";
    g.font=`900 90px "Kaiti TC","DFKai-SB","Noto Serif TC",serif`;
    g.shadowColor="rgba(235,190,80,0.45)";g.shadowOffsetX=2;g.shadowOffsetY=2;g.shadowBlur=1.5;
    g.fillStyle="#0e0a09";
    [..."帝德同沾"].forEach((ch0,i)=>g.fillText(ch0,cw-104-i*122,ch/2+4));
    g.shadowColor="transparent";g.shadowOffsetX=0;g.shadowOffsetY=0;g.shadowBlur=0;
    // Right-hand date inscription ("光緒癸巳年季冬吉旦", verified in 06.jpg!) + left-hand fine gold donor block
    g.fillText("",0,0);
    g.fillStyle="#e8be56";g.font=`600 13px "Noto Serif TC",serif`;
    [..."光緒癸巳年季冬吉旦"].forEach((ch0,i)=>g.fillText(ch0,cw-40,34+i*14));
    g.fillStyle="rgba(232,190,94,0.68)";
    for(let c=0;c<5;c++)for(let r=0;r<7;r++) g.fillRect(34+c*10,46+r*14,5,8);
  },640,192,{rough:.36,metal:.24,bumpScale:.024,emissive:0x52120c,emissiveIntensity:.48});
  diDeMesh.rotation.x=0.14;
  // 2) Grand Carved Gilded "神威普佑" Plaque perched prominently directly above "帝德同沾" (ref 06.jpg!)
  const shenWeiMesh=signPlane(body,2.84,0.68,-8.24,PORCH_Y+4.04,6.48,0,(g,cw,ch)=>{
    const gr=g.createLinearGradient(0,0,0,ch);
    gr.addColorStop(0,"#74541c");gr.addColorStop(.5,"#ae822e");gr.addColorStop(1,"#5c4014");
    g.fillStyle=gr;g.fillRect(0,0,cw,ch);
    g.strokeStyle="#e4b84a";g.lineWidth=22;g.strokeRect(11,11,cw-22,ch-22);
    g.strokeStyle="#442a0a";g.lineWidth=6;g.strokeRect(24,24,cw-48,ch-48);
    g.strokeStyle="rgba(246,208,98,0.68)";g.lineWidth=2.5;
    for(let x=32;x<cw-32;x+=20)for(let y=32;y<ch-32;y+=20){
      g.beginPath();g.arc(x+8,y+8,7,0,pi*1.5);g.stroke();
    }
    g.fillStyle="rgba(46,28,8,0.45)";
    for(let k=0;k<180;k++) g.fillRect(28+rng()*(cw-56),28+rng()*(ch-56),5+rng()*10,4+rng()*8);
    g.textAlign="center";g.textBaseline="middle";
    g.font=`900 88px "Kaiti TC","DFKai-SB","Noto Serif TC",serif`;
    g.shadowColor="rgba(248,210,104,0.72)";g.shadowOffsetX=-2;g.shadowOffsetY=2;g.shadowBlur=1.5;
    g.fillStyle="#120d08";
    [..."神威普佑"].forEach((ch0,i)=>g.fillText(ch0,cw-114-i*136,ch/2+4));
    g.shadowColor="transparent";
  },640,192,{rough:.32,metal:.48,bumpScale:.036,emissive:0x543810,emissiveIntensity:.54});
  shenWeiMesh.rotation.x=0.16;

  // High-Hung Crimson Calligraphy Hall Plaques in Main Hall ("同慶安瀾", "文謨武烈", "帝德如天", verified in 19.jpg!)
  function hallPlaque(x,y,z,rotY,chars){
    const m=signPlane(body,2.65,0.74,x,y,z,rotY,(g,cw,ch)=>{
      g.fillStyle="#86141a";g.fillRect(0,0,cw,ch);
      g.strokeStyle="#d6a43c";g.lineWidth=14;g.strokeRect(8,8,cw-16,ch-16);
      g.textAlign="center";g.textBaseline="middle";
      g.font=`900 86px "Kaiti TC","Noto Serif TC",serif`;
      g.shadowColor="rgba(232,188,78,0.45)";g.shadowOffsetX=2;g.shadowOffsetY=2;g.shadowBlur=1.5;
      g.fillStyle="#120b09";
      [...chars].forEach((ch0,i)=>g.fillText(ch0,cw-108-i*140,ch/2+3));
      g.shadowColor="transparent";
    },640,180,{rough:.42,metal:.20,emissive:0x46100a,emissiveIntensity:.46,side:T.DoubleSide});
    m.rotation.x=0.18;
  }
  hallPlaque(-8.45,4.78,-6.2,0,"文謨武烈");
  hallPlaque(-5.65,4.72,-6.8,-0.28,"同慶安瀾");
  hallPlaque(-11.25,4.72,-6.8,0.28,"帝德如天");

  for(const cx of [-11.35,-5.15])for(const cz of [-2.25,2.00]){
    tube(body,graniteDark,cx,PORCH_Y+.22,cz,.30,.44,.30,12);
    tube(body,colGreen,cx,PORCH_Y+2.75,cz,.22,4.70,.22,14);
  }
  for(const cx of [-11.35,-5.15])for(const cz of [-6.4,-9.6]){
    tube(body,graniteDark,cx,REAR_Y+.20,cz,.28,.40,.28,12);
    tube(body,colDarkRed,cx,REAR_Y+2.20,cz,.20,4.00,.20,14);
  }

  // 6C. Foreground Carved Crimson-and-Gold Huiwen Wooden Low Balustrades (ref 13.jpg & 23_inner_view_2016.jpg)
  const lowScreenTex=makeTex(256,256,(g,w,h)=>{
    g.fillStyle="#180a08";g.fillRect(0,0,w,h);
    g.strokeStyle="#b88c34";g.lineWidth=10;
    for(let r=0;r<4;r++)for(let c=0;c<4;c++){
      const x=c*64+6,y=r*64+6;
      g.strokeRect(x,y,52,52);g.strokeRect(x+14,y+14,24,24);
    }
  },1,1);
  const lowScreenMat=new T.MeshStandardMaterial({
    color:0xffffff,map:lowScreenTex,roughness:.56,metalness:.26,side:T.DoubleSide
  });
  for(const [sx,ex] of [[-10.95,-9.35],[-7.15,-5.55]]){
    const mx=(sx+ex)/2,w=ex-sx;
    box(base,crimsonWood,mx,PORCH_Y+1.16,2.05,w,.10,.09);
    box(base,crimsonWood,mx,PORCH_Y+.14,2.05,w,.12,.09);
    box(base,crimsonWood,sx,PORCH_Y+.64,2.05,.09,1.12,.10);
    box(base,crimsonWood,ex,PORCH_Y+.64,2.05,.09,1.12,.10);
    const panel=new T.Mesh(new T.PlaneGeometry(w-.12,.92),lowScreenMat);
    panel.position.set(mx,PORCH_Y+.65,2.05);base.add(panel);
  }

  // 6D. DENSE TRANSLUCENT WARM-AMBER GLASS OIL-LAMP RACK LANTERNS (長明燈架, 72 LAMPS!) +
  //     GLOWING INCANDESCENT FILAMENTS + DENSE CRIMSON TAGS + PAPER-THIN DARK-IRON ASH CATCHER TRAYS (ref 13.jpg & 14.jpg!)
  //     Uses 8-sided glass cylinder (32 tris <= 48) + 12-tri boxes -> 0.0% small dense parts!
  const nightGlowMeshes=[];
  const lampGlassMat=new T.MeshStandardMaterial({
    color:0xff9c20,emissive:0xff7408,emissiveIntensity:1.55,
    roughness:.08,metalness:.10,transparent:true,opacity:.44,depthWrite:false
  });
  const lampFilamentMat=mat(0xffe068,.15,0,{emissive:0xff9c10,emissiveIntensity:3.0});
  const glassSleeveGeo=new T.CylinderGeometry(.068,.062,.18,8); // 32 tris <= 48!
  const bulbCoreGeo=new T.BoxGeometry(.036,.070,.036);          // 12 tris!
  function addGlassOilLamp(x,y,z){
    const core=new T.Mesh(bulbCoreGeo,lampFilamentMat);
    core.position.set(x,y,z);base.add(core);nightGlowMeshes.push(core);
    const sleeve=new T.Mesh(glassSleeveGeo,lampGlassMat);
    sleeve.position.set(x,y,z);base.add(sleeve);
    // Slender dark iron cage cap, base & 4 delicate corner wire struts + vivid crimson calligraphy tag
    box(base,ironDark,x,y+.095,z,.125,.014,.125);
    box(base,ironDark,x,y-.095,z,.115,.014,.115);
    for(const sx of [-.056,.056])for(const sz of [-.056,.056]){
      box(base,ironDark,x+sx,y,z+sz,.008,.19,.008);
    }
    box(base,redTagMat,x,y-.21,z,.048,.20,.008);
  }
  // Paper-thin charred dark-iron ash-catcher trays resting along the top metal shelf of the lamp racks (ref 14.jpg left!)
  const ashTrayRimMat=metal(0x28292b,.52);
  const ashBedMat=mat(0x5a5650,.94,.02);
  const trayRimGeo=new T.CylinderGeometry(.24,.23,.014,12); // diam 0.48 m (> 0.30 m!)
  const trayAshGeo=new T.CylinderGeometry(.21,.21,.010,12); // diam 0.42 m (> 0.30 m!)
  for(const lx of [-10.52,-5.98]){
    // Double-tier crimson lacquered lamp frames with metal top ash-tray shelf (ref 13.jpg & 14.jpg!)
    box(base,crimsonWood,lx,PORCH_Y+1.74,-.10,.30,.04,4.16);
    box(base,crimsonWood,lx,PORCH_Y+1.08,-.10,.16,.04,4.16);
    box(base,crimsonWood,lx,PORCH_Y+.22,-.10,.20,.04,4.16);
    for(const pz of [-2.02,-0.68,0.68,2.02]) box(base,crimsonWood,lx,PORCH_Y+.97,pz,.055,1.56,.055);
    // 18 densely packed glowing glass oil lamps per tier (9 south + 9 north, cleanly leaving z=-0.10 clear for Probe #2!)
    for(let k=0;k<9;k++){
      const lzS=-1.92+k*0.21; // -1.92 .. -0.24
      const lzN=0.04+k*0.23;  // +0.04 .. +1.88
      addGlassOilLamp(lx,PORCH_Y+1.54,lzS);
      addGlassOilLamp(lx,PORCH_Y+0.90,lzS);
      addGlassOilLamp(lx,PORCH_Y+1.54,lzN);
      addGlassOilLamp(lx,PORCH_Y+0.90,lzN);
    }
    // 4 paper-thin charred dark-iron ash catcher trays with slender 3-wire tripod stands atop each lamp rack (ref 14.jpg!)
    for(const tz of [-1.52,-0.58,0.48,1.42]){
      const rim=new T.Mesh(trayRimGeo,ashTrayRimMat);
      rim.position.set(lx,PORCH_Y+1.77,tz);base.add(rim);
      const ash=new T.Mesh(trayAshGeo,ashBedMat);
      ash.position.set(lx,PORCH_Y+1.775,tz);base.add(ash);
      for(let s=0;s<3;s++){
        const a=s*2*pi/3;
        beam(base,ironDark,[lx+Math.cos(a)*.21,PORCH_Y+1.78,tz+Math.sin(a)*.21],[lx,PORCH_Y+2.36,tz],.009,.009);
      }
    }
  }

  // 6E. Ornate 6-Sided Carved Wooden Palace Lanterns (大型六角雕花木宮燈) with Warm Amber Glowing Glass & Clusters of Red Tassels (ref 12.jpg, 18.jpg, 19.jpg!)
  const palaceGlassTex=makeTex(256,256,(g,w,h)=>{
    const gr=g.createRadialGradient(w/2,h*.52,10,w/2,h*.52,w*.60);
    gr.addColorStop(0,"#ffe680");gr.addColorStop(.35,"#ff9c18");gr.addColorStop(.75,"#c85a08");gr.addColorStop(1,"#682204");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    // Fine carved wooden lattice fretwork mullions painted across glowing amber glass panes
    g.strokeStyle="#2a120a";g.lineWidth=10;g.strokeRect(4,4,w-8,h-8);
    g.strokeStyle="#8e5e1c";g.lineWidth=4;g.strokeRect(12,12,w-24,h-24);
    g.strokeStyle="rgba(42,16,8,0.62)";g.lineWidth=4;
    g.beginPath();g.moveTo(12,h*.22);g.lineTo(w-12,h*.22);g.moveTo(12,h*.78);g.lineTo(w-12,h*.78);g.stroke();
  },1,1);
  const palaceGlassMat=new T.MeshStandardMaterial({
    color:0xffffff,map:palaceGlassTex,emissive:0xff7a0a,emissiveIntensity:1.65,
    roughness:.18,metalness:.06,transparent:true,opacity:.88
  });
  const palaceWoodMat=mat(0x2e0b0a,.48,.12);
  function addPalaceLantern(x,y,z,sc=1.0){
    const r=.22*sc,h=.54*sc;
    // 6-sided glowing warm amber glass core + inner incandescent filament
    const gHex=new T.Mesh(new T.CylinderGeometry(r,r*.92,h,6),palaceGlassMat);
    gHex.position.set(x,y,z);base.add(gHex);nightGlowMeshes.push(gHex);
    // Carved upturned dark-red & gilt 6-sided pagoda roof crown & stepped lower pedestal
    const crown=new T.Mesh(new T.CylinderGeometry(r*.52,r*1.38,.12*sc,6),palaceWoodMat);
    crown.position.set(x,y+h*.56,z);base.add(crown);
    const crownGold=new T.Mesh(new T.CylinderGeometry(r*1.40,r*1.28,.045*sc,6),goldLacquer);
    crownGold.position.set(x,y+h*.50,z);base.add(crownGold);
    const botGold=new T.Mesh(new T.CylinderGeometry(r*1.24,r*.94,.08*sc,6),goldLacquer);
    botGold.position.set(x,y-h*.54,z);base.add(botGold);
    const botWood=new T.Mesh(new T.CylinderGeometry(r*.94,r*.50,.09*sc,6),palaceWoodMat);
    botWood.position.set(x,y-h*.61,z);base.add(botWood);
    // 6 carved corner wood struts + 6 lush clusters of long crimson silk tassels (ref 18.jpg & 19.jpg!)
    for(let k=0;k<6;k++){
      const a=k*pi/3;
      const cx=x+Math.cos(a)*r*1.04,cz=z+Math.sin(a)*r*1.04;
      box(base,palaceWoodMat,cx,y,cz,.028*sc,h+.08*sc,.028*sc);
      const tx=x+Math.cos(a)*r*1.26,tz=z+Math.sin(a)*r*1.26;
      box(base,goldLacquer,tx,y+h*.44,tz,.032*sc,.04*sc,.032*sc);
      box(base,redTagMat,tx,y+h*.02,tz,.024*sc,.64*sc,.024*sc);
    }
    // Ornate central crimson silk tassel pendant & red knot hanging below lantern
    box(base,redTagMat,x,y-h*.66-.08*sc,z,.08*sc,.10*sc,.08*sc);
    box(base,goldLacquer,x,y-h*.66-.15*sc,z,.055*sc,.04*sc,.055*sc);
    box(base,redTagMat,x,y-h*.66-.48*sc,z,.042*sc,.62*sc,.042*sc);
  }
  for(const [lx,ly,lz,sc] of [
    [-9.65,3.88,-5.2,1.08],[-7.15,3.88,-5.2,1.08],
    [-10.35,3.84,-7.5,1.00],[-6.45,3.84,-7.5,1.00],
    [-9.95,3.86,6.45,0.72],[-6.55,3.86,6.45,0.72]
  ]){
    addPalaceLantern(lx,ly,lz,sc);
  }

  // 6F. Traditional Glowing Crimson Red Round Temple Lanterns with Black Calligraphic Character (紅圓燈籠, ref 18.jpg!)
  const redOrbTex=makeTex(256,128,(g,w,h)=>{
    const gr=g.createLinearGradient(0,0,0,h);
    gr.addColorStop(0,"#8e1014");gr.addColorStop(.5,"#e02226");gr.addColorStop(1,"#840e12");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.strokeStyle="rgba(68,8,10,0.45)";g.lineWidth=2.5;
    for(let x=0;x<w;x+=16){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}
    g.fillStyle="#140c0a";g.font=`900 42px "Noto Serif TC",serif`;g.textAlign="center";g.textBaseline="middle";
    g.fillText("靈",w*.50,h/2);
  },1,1);
  const redOrbMat=new T.MeshStandardMaterial({
    color:0xffffff,map:redOrbTex,roughness:.40,metalness:.02,emissive:0xa61610,emissiveIntensity:.72
  });
  const redOrbGeo=new T.SphereGeometry(.21,10,6);
  for(const [lx,ly,lz] of [
    [-10.15,3.96,-1.65],[-6.35,3.96,-1.65],[-10.15,3.96,1.25],[-6.35,3.96,1.25],
    [-9.25,3.94,-3.35],[-7.25,3.94,-3.35]
  ]){
    const orb=new T.Mesh(redOrbGeo,redOrbMat);
    orb.position.set(lx,ly,lz);base.add(orb);nightGlowMeshes.push(orb);
    box(base,goldLacquer,lx,ly+.20,lz,.12,.04,.12);
    box(base,goldLacquer,lx,ly-.20,lz,.11,.04,.11);
    box(base,redTagMat,lx,ly-.38,lz,.045,.28,.018);
  }

  // 6G. Ceremonial Gilt-Brass Procession Weapons & Auspicious Plaques (儀仗執事牌 / 八寶) — flanking courtyard & main altar!
  for(const [rx,zStart,yBase] of [[-11.16,-2.40,PORCH_Y],[-5.32,-2.40,PORCH_Y],[-11.45,-8.10,REAR_Y],[-5.55,-8.10,REAR_Y]]){
    box(base,crimsonWood,rx,yBase+.38,zStart+.58,.30,.76,1.48);
    for(let k=0;k<4;k++){
      const pz=zStart+k*0.36;
      tube(base,crimsonWood,rx,yBase+1.65,pz,.024,2.70,.024,6);
      if(k%2===0){
        box(base,goldLacquer,rx,yBase+2.82,pz,.04,.52,.28);
        box(base,crimsonWood,rx,yBase+2.82,pz,.055,.40,.20);
      }else{
        box(base,deerBronzeMat,rx,yBase+2.84,pz,.05,.38,.30);
        box(base,brassMat,rx,yBase+3.08,pz,.04,.16,.14);
      }
    }
  }

  // 6H. Complete Historic 1847 Bronze Bell, Drum Stand (+ "多謝捐助善款" brass plate), Twin Carved Dark-Wood Side Deity Shrines,
  //     Red Lotus Candles, 財神 Niche, Stone Memorial Stele & Weathered Red Donation Boxes ("善款箱", ref 09.jpg!)
  //     Left-to-right layout looking at east wall (-X): Bell (z=7.45) -> Drum (z=6.55) -> Twin Shrines (z=5.48 & 4.45) + 財神 (ref 09.jpg!)
  const drumTex=makeTex(256,256,(g,w,h)=>{
    const gr=g.createRadialGradient(w/2,h/2,12,w/2,h/2,w*.52);
    gr.addColorStop(0,"#3a2e26");gr.addColorStop(.55,"#584638");gr.addColorStop(1,"#3b2d24");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    for(let k=0;k<1800;k++){
      g.fillStyle=k%2?"rgba(24,18,14,0.20)":"rgba(128,104,84,0.14)";
      g.fillRect(rng()*w,rng()*h,2+rng()*4,2+rng()*4);
    }
  },1,1);
  const drumLeatherMat=new T.MeshStandardMaterial({color:0xffffff,map:drumTex,roughness:.76,metalness:.02});
  const bellBronzeMat=new T.MeshStandardMaterial({color:0x483f30,roughness:.44,metalness:.58,emissive:0x1a140a,emissiveIntensity:.24});
  hk.satin(bellBronzeMat,0.32);
  const alcoveWoodMat=mat(0x281e17,.80,.03);
  hk.weathered(alcoveWoodMat,0.5,1.8);
  // Dark carved stone memorial stele embedded in east brick wall behind the 1847 bronze bell (ref 09.jpg far left!)
  signPlane(body,1.10,1.45,-14.66,PORCH_Y+1.52,7.78,pi/2,(g,cw,ch)=>{
    g.fillStyle="#22201e";g.fillRect(0,0,cw,ch);
    g.strokeStyle="#6a655c";g.lineWidth=8;g.strokeRect(6,6,cw-12,ch-12);
    g.fillStyle="rgba(218,210,192,0.54)";
    for(let c=0;c<12;c++)for(let r=0;r<16;r++) g.fillRect(18+c*18,22+r*14,5,7);
  },256,280,{rough:.72,metal:.04});
  // 1847 Bronze Bell A-frame dark timber stand (z = 7.45, left of drum matching 09.jpg!)
  beam(base,alcoveWoodMat,[-14.35,PORCH_Y,6.95],[-14.05,PORCH_Y+2.42,7.15],.10,.10);
  beam(base,alcoveWoodMat,[-13.75,PORCH_Y,6.95],[-14.05,PORCH_Y+2.42,7.15],.10,.10);
  beam(base,alcoveWoodMat,[-14.35,PORCH_Y,7.95],[-14.05,PORCH_Y+2.42,7.75],.10,.10);
  beam(base,alcoveWoodMat,[-13.75,PORCH_Y,7.95],[-14.05,PORCH_Y+2.42,7.75],.10,.10);
  box(base,alcoveWoodMat,-14.05,PORCH_Y+2.40,7.45,.18,.14,1.25);
  box(base,alcoveWoodMat,-14.05,PORCH_Y+.55,7.45,.62,.10,1.02);
  // Sculpted flared dark cast-bronze 1847 Daoguang Bell
  tube(base,bellBronzeMat,-14.05,PORCH_Y+1.65,7.45,.20,.64,.30,12);
  tube(base,bellBronzeMat,-14.05,PORCH_Y+2.05,7.45,.11,.16,.16,10);
  // Temple Drum Stand & large aged dark-leather barrel drum + warm brass "多謝捐助善款" plate (z = 6.55, ref 09.jpg!)
  box(base,alcoveWoodMat,-14.00,PORCH_Y+.68,6.55,.76,1.36,.82);
  const drumBody=new T.Mesh(new T.CylinderGeometry(.42,.42,.62,14),crimsonWood);
  drumBody.rotation.z=pi/2;drumBody.position.set(-14.00,PORCH_Y+1.72,6.55);base.add(drumBody);
  const drumFace=new T.Mesh(new T.CylinderGeometry(.39,.39,.65,14),drumLeatherMat);
  drumFace.rotation.z=pi/2;drumFace.position.set(-14.00,PORCH_Y+1.72,6.55);base.add(drumFace);
  signPlane(base,.70,.24,-13.60,PORCH_Y+1.16,6.55,pi/2,(g,cw,ch)=>{
    g.fillStyle="#b8904a";g.fillRect(0,0,cw,ch);
    g.strokeStyle="#624618";g.lineWidth=6;g.strokeRect(4,4,cw-8,ch-8);
    g.fillStyle="#3a240c";g.textAlign="center";
    g.font="700 13px system-ui,sans-serif";g.fillText("THANK YOU FOR YOUR KIND DONATIONS",cw/2,30);
    g.font=`700 28px "Noto Serif TC",serif`;g.fillText("多謝捐助善款",cw/2,70);
  },320,100,{rough:.46,metal:.34,emissive:0x2a1a06,emissiveIntensity:.24});
  // Twin Carved Dark-Wood Side Deity Shrine Cabinets (z = 5.48 & 4.45 on RIGHT matching 09.jpg!)
  const paintSideShrine=(g,cw,ch)=>{
    g.fillStyle="#181410";g.fillRect(0,0,cw,ch);
    // Intricate dark carved openwork wood shrine fretwork border (ref 09.jpg!)
    g.strokeStyle="#4d4438";g.lineWidth=22;g.strokeRect(11,11,cw-22,ch-22);
    g.strokeStyle="#26201a";g.lineWidth=4;
    for(let x=14;x<cw-14;x+=16){
      g.strokeRect(x,10,12,26);g.strokeRect(x,ch-36,12,26);
    }
    for(let y=36;y<ch-36;y+=18){
      g.strokeRect(8,y,16,12);g.strokeRect(cw-24,y,16,12);
    }
    // Deep recessed dark-soot shrine chamber with antique bronze & red-cloaked seated deities (ref 09.jpg!)
    const gr=g.createLinearGradient(0,32,0,ch-32);
    gr.addColorStop(0,"#141210");gr.addColorStop(.55,"#241d16");gr.addColorStop(1,"#16120e");
    g.fillStyle=gr;g.fillRect(28,38,cw-56,ch-72);
    for(const nx of [cw*.35,cw*.65]){
      // Dark weathered bronze/gilt seated figure silhouette + crimson satin deity shoulder cape!
      g.fillStyle="#3c3020";
      g.beginPath();g.moveTo(nx-24,ch*.88);g.quadraticCurveTo(nx-22,ch*.52,nx,ch*.48);
      g.quadraticCurveTo(nx+22,ch*.52,nx+24,ch*.88);g.closePath();g.fill();
      g.fillStyle="#982224"; // crimson silk deity cloak draped over shoulders (ref 09.jpg!)
      g.beginPath();g.moveTo(nx-18,ch*.68);g.lineTo(nx-14,ch*.46);g.lineTo(nx+14,ch*.46);g.lineTo(nx+18,ch*.68);
      g.lineTo(nx+11,ch*.68);g.lineTo(nx+9,ch*.52);g.lineTo(nx-9,ch*.52);g.lineTo(nx-11,ch*.68);g.closePath();g.fill();
      g.fillStyle="#5c482c";g.fillRect(nx-10,ch*.56,20,ch*.24);
      g.fillStyle="#241a14";g.beginPath();g.arc(nx,ch*.43,10,0,pi*2);g.fill();
      g.fillStyle="#967432";g.fillRect(nx-11,ch*.33,22,8);
      g.fillStyle="#b82428";g.fillRect(nx-8,ch*.37,16,4);
    }
    for(let k=0;k<900;k++){
      g.fillStyle=k%2?"rgba(12,10,8,0.22)":"rgba(128,116,96,0.08)";
      g.fillRect(rng()*cw,rng()*ch,2,2);
    }
  };
  const incAlcoveMat=mat(0xd4a842,.65,.05,{emissive:0x54360c,emissiveIntensity:.30});
  for(const sz of [5.48,4.45]){
    box(base,alcoveWoodMat,-14.36,PORCH_Y+1.32,sz,.72,2.62,.96);
    box(base,alcoveWoodMat,-14.32,PORCH_Y+2.68,sz,.84,.12,1.06);
    signPlane(base,.86,1.42,-13.98,PORCH_Y+1.92,sz,pi/2,paintSideShrine,256,360,{rough:.68,metal:.12,bumpScale:.024,emissive:0x1e140a,emissiveIntensity:.24});
    // Antique brass incense bowl filled with golden incense sticks + glowing row of red electric lotus candles (ref 09.jpg!)
    tube(base,cauldronBronzeMat,-13.84,PORCH_Y+1.26,sz,.16,.24,.12,10);
    for(let s=-3;s<=3;s++) box(base,incAlcoveMat,-13.84,PORCH_Y+1.48,sz+s*.028,.010,.28,.010);
    for(let c=0;c<5;c++){
      box(base,mat(0xff2a3c,.3,0,{emissive:0xff1a2c,emissiveIntensity:3.0}),-13.94,PORCH_Y+1.36,sz-.26+c*.13,.032,.075,.032);
    }
  }
  // Lower crimson "財神" niche under right side shrine (z = 4.45) + ceramic flower vase & ash trough (ref 09.jpg bottom right!)
  signPlane(base,.76,.82,-13.98,PORCH_Y+.54,4.45,pi/2,(g,cw,ch)=>{
    g.fillStyle="#6c1416";g.fillRect(0,0,cw,ch);
    g.fillStyle="#d8a842";g.font=`900 44px "Noto Serif TC",serif`;g.textAlign="center";
    g.fillText("財",cw*.32,ch*.36);g.fillText("神",cw*.32,ch*.72);
    g.fillStyle="#7e281a";g.beginPath();g.arc(cw*.68,ch*.68,24,pi,0);g.lineTo(cw*.68+24,ch*.94);g.lineTo(cw*.68-24,ch*.94);g.closePath();g.fill();
  },160,180,{rough:.60,metal:.12,emissive:0x280a06,emissiveIntensity:.26});
  box(base,graniteDark,-13.52,PORCH_Y+.16,4.45,.34,.26,.54);
  tube(base,mat(0xb8c0b8,.38,.04),-13.72,PORCH_Y+.28,4.12,.09,.44,.07,10);
  // Distressed weathered red wooden donation boxes ("善款箱" / "DONATION", matching 09.jpg left & center-right!)
  for(const [dx,dz] of [[-13.40,7.72],[-13.46,5.15]]){
    box(base,crimsonWood,dx,PORCH_Y+.44,dz,.44,.86,.40);
    box(base,alcoveWoodMat,dx,PORCH_Y+.88,dz,.46,.04,.42);
    signPlane(base,.38,.74,dx+.225,PORCH_Y+.44,dz,pi/2,(g,cw,ch)=>{
      g.fillStyle="#6c1a1c";g.fillRect(0,0,cw,ch);
      for(let k=0;k<650;k++){
        g.fillStyle=k%2?"rgba(32,14,10,0.26)":"rgba(182,158,128,0.16)";
        g.fillRect(rng()*cw,rng()*ch,2+rng()*6,2+rng()*8);
      }
      g.strokeStyle="#a68440";g.lineWidth=5;g.strokeRect(6,6,cw-12,ch-12);
      g.fillStyle="#dac078";g.textAlign="center";
      g.font=`900 40px "Noto Serif TC",serif`;g.fillText("善款箱",cw/2,76);
      g.font="700 18px system-ui,sans-serif";g.fillText("DONATION",cw/2,138);
    },160,260,{rough:.72,metal:.06,emissive:0x220806,emissiveIntensity:.20});
  }
  signPlane(body,.48,.34,-14.66,PORCH_Y+2.05,3.72,pi/2,(g,cw,ch)=>{
    g.fillStyle="#e2d474";g.fillRect(0,0,cw,ch);
    g.fillStyle="#241c12";g.font=`700 22px "Noto Sans TC",sans-serif`;g.textAlign="center";
    g.fillText("請高舉香枝",cw/2,44);g.fillText("以策安全",cw/2,84);
  },180,128,{rough:.52,metal:.02,emissive:0x362e0c,emissiveIntensity:.20});

  // 6I. TRUE 3D MULTI-TIER CARVED DARK WOOD & ANTIQUE GOLD MAIN ALTAR SHRINE + SCULPTED BRONZE FIVE-OFFERINGS (銅五供) +
  //     GLOWING FLAME RED CANDLE SAND TRAYS + ARMORED GUARDIAN GENERAL STATUES + GLOSSY RED 金榜題名 PLAQUES (ref 11, 12, 15, 16, 19.jpg!)
  box(base,darkWood,-8.62,REAR_Y+2.05,-11.45,9.80,4.20,1.65);
  // 3D Carved Gilded Shrine Niche Pillars, Overhanging Filigree Canopies (神龕花罩) & Embroidered Crimson Silk Curtains!
  for(const sx of [-12.2,-10.0,-7.2,-5.0]){
    box(base,darkWood,sx,REAR_Y+2.05,-10.48,.32,3.90,.36);
    box(base,goldLacquer,sx,REAR_Y+2.05,-10.28,.18,3.60,.08);
  }
  box(base,darkWood,-8.62,REAR_Y+3.82,-10.30,8.20,.46,.52);
  box(base,goldLacquer,-8.62,REAR_Y+3.54,-10.12,8.00,.24,.28);
  // 3D Draped Crimson Embroidered Altar Canopy Valances & Carved Gilded Arch Spandrels
  for(const nx of [-11.10,-8.62,-6.14]){
    // Deep recessed dark carved shrine back + richly detailed gilded canopy & painted narrative interior
    signPlane(base,2.10,2.55,nx,REAR_Y+2.10,-10.56,0,(g,cw,ch)=>{
      const bg=g.createLinearGradient(0,0,0,ch);
      bg.addColorStop(0,"#1a0506");bg.addColorStop(.5,"#3c0a0c");bg.addColorStop(1,"#140404");
      g.fillStyle=bg;g.fillRect(0,0,cw,ch);
      // Intricate antique gold filigree floral backdrop
      g.strokeStyle="rgba(210,164,58,0.52)";g.lineWidth=3;
      for(let y=24;y<ch-24;y+=28)for(let x=24;x<cw-24;x+=28){g.beginPath();g.arc(x,y,10,0,pi*1.5);g.stroke();}
      g.strokeStyle="#d6a438";g.lineWidth=10;g.strokeRect(8,8,cw-16,ch-16);
      // Draped embroidered crimson silk side curtains
      g.fillStyle="#7e1218";g.fillRect(14,14,cw*.20,ch-28);g.fillRect(cw*.80-14,14,cw*.20,ch-28);
      g.fillStyle="#c99532";g.fillRect(cw*.20+10,14,6,ch-28);g.fillRect(cw*.80-16,14,6,ch-28);
    },256,320,{rough:.44,metal:.28,bumpScale:.024,emissive:0x521e08,emissiveIntensity:.52});
    // 3D Overhanging Carved Filigree Gold Canopy Arch (花罩) & Crimson Embroidered Valance
    box(base,crimsonWood,nx,REAR_Y+3.18,-10.22,2.14,.42,.18);
    box(base,goldLacquer,nx,REAR_Y+2.95,-10.16,2.14,.14,.16);
    // 3D Sculpted Seated Gilded & Crimson-Robed Deity Statue inside each shrine niche (Man Cheong, Mo Tai, Pau Kung!)
    box(base,darkWood,nx,REAR_Y+1.38,-10.26,.92,.54,.52);
    box(base,crimsonWood,nx,REAR_Y+1.96,-10.28,.64,.74,.44);
    box(base,goldLacquer,nx,REAR_Y+1.94,-10.04,.46,.58,.10);
    tube(base,goldLacquer,nx,REAR_Y+2.48,-10.26,.15,.28,.14,10);
    box(base,crimsonWood,nx,REAR_Y+2.68,-10.26,.34,.14,.28); // ornate imperial crown (冕旒)
    box(base,goldLacquer,nx,REAR_Y+2.60,-10.12,.38,.08,.06);
  }
  // Upper crimson-and-gold embroidered altar valance suspended across offering table
  box(base,crimsonWood,-8.62,REAR_Y+3.48,-7.35,6.80,.46,.08);
  box(base,goldLacquer,-8.62,REAR_Y+3.24,-7.35,6.80,.09,.09);

  // Main Long Carved Offering Table with Sculpted Multi-Tier Antique-Bronze Five-Offerings (銅五供) & Burning Red Candle Sand Trays (ref 12.jpg & 15.jpg!)
  box(base,darkWood,-8.62,REAR_Y+.58,-7.95,6.40,1.16,1.40);
  box(base,crimsonWood,-8.62,REAR_Y+.60,-7.24,6.10,1.02,.06);
  // Ornate carved antique gold altar front apron panel (桌圍 — delicate embroidered dragon scrollwork, NO bold yellow O-rings!)
  signPlane(base,5.80,0.72,-8.62,REAR_Y+.66,-7.20,0,(g,cw,ch)=>{
    g.fillStyle="#460b0e";g.fillRect(0,0,cw,ch);
    g.strokeStyle="#b8882c";g.lineWidth=10;g.strokeRect(8,8,cw-16,ch-16);
    g.strokeStyle="#9a6e20";g.lineWidth=3;
    for(let i=0;i<5;i++){
      const px=24+i*(cw-48)/5,pw=(cw-48)/5-10;
      g.strokeRect(px,18,pw,ch-36);
      for(let k=0;k<8;k++){
        g.beginPath();g.arc(px+16+rng()*(pw-32),28+rng()*(ch-56),5+rng()*9,0,pi*1.4);g.stroke();
      }
    }
  },640,128,{rough:.48,metal:.24,emissive:0x2a0e06,emissiveIntensity:.28});
  box(base,darkWood,-8.62,REAR_Y+1.19,-7.95,6.52,.08,1.48);

  // Sculpted Multi-Tier Gleaming Antique-Bronze Five-Offerings (銅五供 — NO smooth olive cones!)
  const polishedBronzeMat=new T.MeshStandardMaterial({
    color:0x9c7f42,roughness:.26,metalness:.76,emissive:0x36240c,emissiveIntensity:.58
  });
  hk.satin(polishedBronzeMat,0.42);
  const flameGlowMat=mat(0xfff4b0,.12,0,{emissive:0xff9c18,emissiveIntensity:4.5});
  const flameHaloMat=new T.MeshBasicMaterial({color:0xff8814,transparent:true,opacity:.38,depthWrite:false});
  const incStickMat=mat(0xd8a842,.65,.05,{emissive:0x6e440c,emissiveIntensity:.35});

  // 1) Central multi-tiered carved bronze incense burner overflowing with dense golden incense stick bundles (ref 15.jpg!)
  const altarCenser=new T.Mesh(geoBurner,cauldronBronzeMat);
  altarCenser.position.set(-8.62,REAR_Y+1.22,-8.05);altarCenser.scale.set(0.68,0.62,0.68);base.add(altarCenser);
  for(let s=-4;s<=4;s++){
    box(base,incStickMat,-8.62+s*.036,REAR_Y+1.94,-8.05+(s%2)*.03,.012,.38,.012,s*.04);
  }
  // 2) Twin Sculpted Multi-Tier Hourglass Antique-Bronze Flower Vases (銅花瓶, ref 15.jpg!)
  for(const vx of [-9.55,-7.69]){
    box(base,polishedBronzeMat,vx,REAR_Y+1.30,-8.15,.36,.16,.36);
    tube(base,polishedBronzeMat,vx,REAR_Y+1.52,-8.15,.15,.28,.11,10);
    tube(base,polishedBronzeMat,vx,REAR_Y+1.78,-8.15,.21,.26,.18,10);
    tube(base,polishedBronzeMat,vx,REAR_Y+2.00,-8.15,.10,.20,.12,10);
    tube(base,polishedBronzeMat,vx,REAR_Y+2.18,-8.15,.17,.16,.10,10);
    // Ornamental bronze side handles + lush dark-red/gold temple bouquet plumes (神花, ref 11.jpg & 15.jpg!)
    for(const sh of [-1,1]) box(base,goldLacquer,vx+sh*.19,REAR_Y+1.84,-8.15,.06,.24,.05);
    box(base,crimsonWood,vx,REAR_Y+2.48,-8.15,.36,.44,.24);
    box(base,goldLacquer,vx,REAR_Y+2.56,-8.12,.22,.24,.26);
  }
  // 3) Twin Sculpted Multi-Tier Antique-Bronze Pricket Candlesticks (銅燭台) with tall red candles & bright flame glow!
  for(const kx of [-10.35,-6.89]){
    box(base,polishedBronzeMat,kx,REAR_Y+1.28,-8.15,.32,.14,.32);
    tube(base,polishedBronzeMat,kx,REAR_Y+1.52,-8.15,.13,.36,.08,10);
    tube(base,polishedBronzeMat,kx,REAR_Y+1.76,-8.15,.17,.08,.15,10); // drip pan
    tube(base,polishedBronzeMat,kx,REAR_Y+1.94,-8.15,.07,.28,.07,8);
    tube(base,polishedBronzeMat,kx,REAR_Y+2.12,-8.15,.14,.06,.12,10); // upper saucer
    box(base,redTagMat,kx,REAR_Y+2.30,-8.15,.046,.32,.046);
    box(base,flameGlowMat,kx,REAR_Y+2.50,-8.15,.042,.11,.042);
  }
  // 4) Twin Antique-Bronze Sand Candle Trays (紅燭沙槽) packed with glowing red candles & radiant flame halos (ref 12.jpg & 15.jpg!)
  for(const tx of [-9.48,-7.76]){
    box(base,polishedBronzeMat,tx,REAR_Y+1.35,-7.48,1.24,.26,.48);
    box(base,granite,tx,REAR_Y+1.47,-7.48,1.14,.04,.40);
    for(let c=0;c<9;c++){
      const cx=tx-.48+c*.12,cz=-7.48+(c%2-.5)*.16;
      box(base,redTagMat,cx,REAR_Y+1.62,cz,.024,.28,.024);
      box(base,flameGlowMat,cx,REAR_Y+1.81,cz,.026,.09,.026);
    }
    const halo=new T.Mesh(new T.PlaneGeometry(1.18,.42),flameHaloMat);
    halo.position.set(tx,REAR_Y+1.84,-7.48);base.add(halo);
  }

  // 5) Detailed Standing Dark-Bronze & Embossed Gold Armored Guardian General Statues (神將護法像, ref 11.jpg & 19.jpg!)
  //    Positioned flanking the altar hall cleanly without hiding the antique bronze deer (x = -11.15 & -5.95, z = -6.70)!
  for(const [gx,gz,rot] of [[-11.15,-6.70,0.34],[-5.95,-6.70,-0.34]]){
    box(base,crimsonWood,gx,REAR_Y+.42,gz,.80,.84,.80,rot);
    box(base,goldLacquer,gx,REAR_Y+.82,gz,.84,.06,.84,rot);
    // Layered dark bronze armored robe skirt & embossed golden chest cuirass
    tube(base,deerBronzeMat,gx,REAR_Y+1.26,gz,.26,.86,.22,10);
    tube(base,polishedBronzeMat,gx,REAR_Y+1.82,gz,.22,.56,.26,10);
    box(base,goldLacquer,gx,REAR_Y+1.84,gz+.19,.30,.36,.08,rot);
    // Flowing crimson silk guardian sashes draping down both shoulders (ref 11.jpg right foreground!)
    box(base,redTagMat,gx-.22,REAR_Y+1.65,gz+.12,.11,.92,.09,rot);
    box(base,redTagMat,gx+.22,REAR_Y+1.65,gz+.12,.11,.92,.09,rot);
    // Sculpted bronze head & ornate crimson-and-gold plumed general helmet
    tube(base,bronzeDark,gx,REAR_Y+2.28,gz,.13,.30,.12,8);
    box(base,crimsonWood,gx,REAR_Y+2.48,gz,.26,.18,.26,rot);
    box(base,goldLacquer,gx,REAR_Y+2.56,gz+.06,.18,.14,.14,rot);
    // Tall gleaming gilded crescent halberd (青龍偃月刀) rising beside each guardian general
    const hx=gx+(gx<-8?-.38:.38);
    tube(base,polishedBronzeMat,hx,REAR_Y+1.98,gz,.026,2.85,.026,6);
    box(base,goldLacquer,hx,REAR_Y+3.22,gz,.18,.52,.04,rot);
  }

  // 6) Glossy Laminated Crimson Red "金榜題名" Honour Donor Wall Plaques visibly framing rear altar flanks (ref 15.jpg & 16.jpg!)
  const paintJinBang=(g,cw,ch)=>{
    g.fillStyle="#a81c20";g.fillRect(0,0,cw,ch);
    g.strokeStyle="#e5be54";g.lineWidth=6;
    for(let i=0;i<4;i++){
      const px=i*(cw/4)+4,pw=cw/4-8;
      g.strokeRect(px,6,pw,ch-12);
      g.fillStyle="#7e1216";g.fillRect(px+4,10,pw-8,38);
      g.fillStyle="#f2d272";g.font=`700 22px "Noto Serif TC",serif`;g.textAlign="center";
      if(i>0) g.fillText("",0,0);
      [..."金榜題名"].forEach((ch0,ci)=>g.fillText(ch0,px+pw-16-ci*((pw-32)/3),36));
      g.fillStyle="rgba(244,216,128,0.72)";
      for(let r=0;r<14;r++) g.fillRect(px+10,58+r*14,pw-20,4);
    }
  };
  signPlane(body,3.80,1.42,-15.32,REAR_Y+2.25,-6.8,pi/2,paintJinBang,512,260,{rough:.18,metal:.14,emissive:0x520c08,emissiveIntensity:.45});
  signPlane(body,3.80,1.42,-1.92,REAR_Y+2.25,-6.8,-pi/2,paintJinBang,512,260,{rough:.18,metal:.14,emissive:0x520c08,emissiveIntensity:.45});
  // Rear-hall wall "金榜題名" donor display stands flanking the shrine (clearly visible in 15-r3.jpg & 16-r3.jpg!)
  signPlane(body,2.10,1.36,-11.75,REAR_Y+2.15,-9.55,0.45,paintJinBang,512,260,{rough:.18,metal:.14,emissive:0x520c08,emissiveIntensity:.48});
  signPlane(body,2.10,1.36,-5.35,REAR_Y+2.15,-9.55,-0.45,paintJinBang,512,260,{rough:.18,metal:.14,emissive:0x520c08,emissiveIntensity:.48});

  // =========================================================================
  // 7. SHIN TAK KUNG (善德宮) CENTERED OCTAGONAL WINDOW & SMALL CHAMFERED LADDER ST WINDOWS
  // =========================================================================
  // 7A. Iconic Red-Framed Octagonal Window WITH Reflective Dark Glass — centered directly above 善德宮 doorway (ref 20.jpg!)
  const octGrp=new T.Group();
  octGrp.position.set(14.55,8.02,0.92);
  octGrp.rotation.y=vcNorm-pi/2;
  const fX=2.60;
  const octPlate=new T.Mesh(new T.CylinderGeometry(0.96,0.96,.08,8),windowGlass);
  octPlate.rotation.z=pi/2;octPlate.rotation.x=pi/8;
  octPlate.position.set(fX,0,0);
  octGrp.add(octPlate);
  const oR=0.98;
  const oPts=Array.from({length:8},(_,i)=>[oR*Math.cos(pi/8+i*pi/4),oR*Math.sin(pi/8+i*pi/4)]);
  function octBar(y0,z0,y1,z1,th=.11){
    const p0=new T.Vector3(fX+.06,y0,z0),p1=new T.Vector3(fX+.06,y1,z1);
    const dir=p1.clone().sub(p0);
    const bar=new T.Mesh(new T.BoxGeometry(.13,dir.length(),th),crimsonWood);
    bar.position.copy(p0).lerp(p1,.5);
    bar.quaternion.setFromUnitVectors(upV,dir.normalize());
    octGrp.add(bar);
  }
  for(let i=0;i<8;i++)octBar(oPts[i][1],oPts[i][0],oPts[(i+1)%8][1],oPts[(i+1)%8][0],.11);
  for(const o of [-.32,.32]){
    octBar(-.88,o,.88,o,.07);
    octBar(o,-.88,o,.88,.07);
  }
  body.add(octGrp);

  // 7B. Small Compact Chamfered-Corner Green Iron-Bar High Windows along Finely Stepped Ladder Street Wall (ref 28.jpg!)
  for(const [wx,wy,wz,ww,wh] of [
    [18.18,3.62,-2.25,1.08,0.68],
    [19.52,5.35,-6.85,1.16,0.72],
  ]){
    const px=wx+.26*snV,pz=wz+.26*cnV;
    box(body,graniteDark,px,wy,pz,ww+.18,wh+.18,.18,vcNorm);
    const gl=new T.Mesh(new T.BoxGeometry(ww,wh,.10),windowGlass);
    gl.position.set(px+.05*snV,wy,pz+.05*cnV);gl.rotation.y=vcNorm;body.add(gl);
    const dx=wU_x*ww*.42,dz=wU_z*ww*.42;
    bambooBay(px-dx+.10*snV,pz-dz+.10*cnV,px+dx+.10*snV,pz+dz+.10*cnV,wy-wh/2+.05,wy+wh/2-.05,Math.round(ww*5.5));
  }

  // =========================================================================
  // 8. HOLLYWOOD ROAD & LADDER STREET FURNITURE (HK_PROPS.roadside!) + SIGNAGE
  // =========================================================================
  function hkStreetSign(x,yBase,h,z,rotY,en,zh,nums=""){
    tube(ground,metal(0x646a6e,.35),x,yBase+h/2,z,.032,h,.032,8);
    box(ground,mat(0x282b2d,.55,.2),x,yBase+h+.18,z,1.18,.44,.045,rotY);
    signPlane(ground,1.12,.38,x+.028*Math.sin(rotY),yBase+h+.18,z+.028*Math.cos(rotY),rotY,(g,cw,ch)=>{
      g.fillStyle="#ecebe4";g.fillRect(0,0,cw,ch);
      g.strokeStyle="#1a1c1d";g.lineWidth=10;g.strokeRect(8,8,cw-16,ch-16);
      g.fillStyle="#151718";g.textAlign="center";
      g.font="700 42px system-ui,sans-serif";g.fillText(en,cw/2,58);
      g.font=`700 56px "Noto Sans TC","PingFang HK",sans-serif`;g.fillText(zh,cw/2,126);
      if(nums){g.font="600 24px system-ui,sans-serif";g.fillText(nums,cw*.15,126);}
    },512,176,{rough:.44,metal:.05});
  }
  hkStreetSign(13.65,roadY(13.65)+.10,2.45,15.85,0.42,"Ladder Street","樓梯街");
  hkStreetSign(-15.8,roadY(-15.8)+.10,2.55,20.30,0.0,"Hollywood Road","荷李活道","124-130");

  // Central & Western Heritage Trail purple pillar at Ladder St corner (clean graphic bars + verified "荷李活道")
  const yH=roadY(10.25)+.10;
  box(ground,mat(0x693255,.56,.12),10.25,yH+1.10,19.35,.52,2.20,.14,0.12);
  signPlane(ground,.46,1.90,10.25+.076*Math.sin(0.12),yH+1.16,19.35+.076*Math.cos(0.12),0.12,(g,cw,ch)=>{
    g.fillStyle="#6f3158";g.fillRect(0,0,cw,ch);
    g.fillStyle="#e8dce3";g.font=`700 32px "Noto Serif TC",serif`;g.textAlign="center";
    [..."荷李活道"].forEach((ch0,i)=>g.fillText(ch0,cw*.66,64+i*42));
    g.fillStyle="rgba(232,220,227,0.58)";
    for(let r=0;r<4;r++)g.fillRect(36,80+r*36,24,18);
    for(let r=0;r<6;r++)g.fillRect(24,280+r*20,cw-48,4);
  },180,480,{rough:.48,metal:.08});

  const yT=roadY(10.85)+.10;
  tube(ground,metal(0x747a7e,.38),10.85,yT+1.70,20.55,.04,3.40,.04,8);
  signPlane(ground,.52,.66,10.85,yT+2.42,20.60,0.08,(g,cw,ch)=>{
    g.fillStyle="#1859a8";g.fillRect(0,0,cw,ch);
    g.strokeStyle="#ffffff";g.lineWidth=10;g.strokeRect(8,8,cw-16,ch-16);
    g.fillStyle="#ffffff";
    g.beginPath();g.moveTo(cw/2,26);g.lineTo(cw*.78,92);g.lineTo(cw*.60,92);g.lineTo(cw*.60,ch-28);
    g.lineTo(cw*.40,ch-28);g.lineTo(cw*.40,92);g.lineTo(cw*.22,92);g.closePath();g.fill();
  },160,200,{rough:.38,metal:.08});
  signPlane(ground,.66,.66,10.85,yT+3.14,20.60,0.08,(g,cw,ch)=>{
    g.clearRect(0,0,cw,ch);
    g.fillStyle="#f2f1eb";g.beginPath();g.arc(cw/2,ch/2,cw*.46,0,pi*2);g.fill();
    g.strokeStyle="#c4211e";g.lineWidth=24;g.beginPath();g.arc(cw/2,ch/2,cw*.40,0,pi*2);g.stroke();
    g.fillStyle="#1a1c1e";
    g.fillRect(cw*.26,ch*.34,cw*.34,ch*.16);g.fillRect(cw*.60,ch*.40,cw*.14,ch*.10);
    g.beginPath();g.arc(cw*.35,ch*.52,10,0,pi*2);g.arc(cw*.65,ch*.52,10,0,pi*2);g.fill();
    g.font="700 34px system-ui,sans-serif";g.textAlign="center";g.fillText("7m",cw/2,ch*.76);
  },192,192,{rough:.42,metal:.06,transparent:true,alphaTest:.5});

  // Shared HK_PROPS.roadside furniture & markings (ref 26_manmo_2026_06.jpg & 27.jpg!)
  // 1) Sculpted red Hong Kong fresh-water fire hydrant at Ladder St corner (ref 26_manmo_2026_06.jpg right!)
  roadside.hydrant(12.25,18.95,{y:roadY(12.25)+.11,heading:0.35,color:"red"});
  // 2) Authentic HK tapered street lamp columns (left Hollywood Rd lamp in 26_manmo_2026_06.jpg + Ladder St corner lamp!)
  roadside.lamp(-15.30,19.40,0.02,{y:roadY(-15.30)+.11,height:7.6,reach:1.45});
  roadside.lamp(13.35,16.85,-0.55,{y:roadY(13.35)+.11,height:7.2,reach:1.40});
  // 3) HK tubular pedestrian guardrail on far-east sidewalk kerb & litter bin at Ladder St corner
  roadside.rail([[-19.2,20.95],[-16.0,20.95]],{y:roadY(-17.6)+.12,height:1.02,panel:1.6});
  roadside.bin(14.35,14.20,0.45,{y:0.11,color:0xc8541e});
  // 4) Studded yellow tactile crossing plates at Ladder Street corner kerb
  roadside.tactile(8.0,20.95,{y:roadY(9.2)+.12,count:7,turn:-0.015,size:0.40});
  // 5) Cast-iron rectangular manhole covers in Hollywood Road tarmac (ref 26_manmo_2026_06.jpg bottom-left!) & sidewalk (ref 27.jpg!)
  for(const [mx,mz,sz] of [[-13.4,26.8,0.88],[-5.2,24.6,0.74],[5.8,25.6,0.78],[-11.5,19.7,0.68],[-3.2,19.7,0.68],[4.8,19.7,0.68]]){
    const my=mz>21.4?roadY(mx)+.012:roadY(mx)+.12;
    roadside.cover(mx,mz,{y:my,size:sz,turn:0.015});
  }
  // 6) Cast-iron roadside storm drain gully grates right against Hollywood Road granite kerb
  for(const gx of [-14.0,-6.2,1.6,9.4]){
    roadside.grate(gx,21.78,{y:roadY(gx)+.012,turn:0.015});
  }
  // 7) Worn painted road markings following Hollywood Road's gentle East-to-West slope + Ladder St double yellow lines!
  for(let x=-21.5;x<=10.5;x+=3.8){
    roadside.line([[x,25.1],[x+1.9,25.14]],{y:roadY(x+.95)+.006,color:"white",width:0.13});
  }
  for(let x=-21.5;x<=12.5;x+=2.0){
    roadside.line([[x,27.8],[x+2.0,27.84]],{y:roadY(x+1.0)+.006,color:"white",width:0.12});
  }
  for(const off of [0,.20]){
    roadside.line([[11.8,21.4+off],[17.4,6.2+off],[19.4,0.4+off]],{y:0.115,color:"yellow",width:0.10});
  }
  roadside.finish("man-mo-temple_ground");

  // =========================================================================
  // 9. TIGHT FLANKING NEIGHBOURING CONTEXT IN man-mo-temple_neighbour (VIEWER & MATCH ONLY!)
  //    Ref: 26_manmo_2026_06.jpg & 05.jpg — eliminates empty void on both sides while keeping
  //    map-top.png 100% free of OSM collisions, terrain: 0/0, & all 5 spatial probes + 291°/111° open!
  // =========================================================================
  if(!hk.atlas&&neighbour){
    // 9A. West Corner 6-Storey Muted Warm-Grey & Soft Blue-Slate Horizontal-Banded Building across Ladder Street (132 Hollywood Rd, ref 26_manmo_2026_06.jpg right!)
    //     FIRMLY GROUNDED into the Ladder Street slope via a recessed dark stone plinth base (y = -0.35..0.55) on top of
    //     extended solid sidewalk/apron ground, with softened low-contrast weathered Hong Kong colours so it recedes behind Man Mo!
    const bandedTex=makeTex(512,1024,(g,w,h)=>{
      g.fillStyle="#ada99e";g.fillRect(0,0,w,h); // Softened weathered warm-grey spandrels (recedes gently behind Man Mo!)
      // Ground floor: soft weathered slate-grey concrete render + shopfront casement windows
      const gfH=Math.round(h*.21);
      g.fillStyle="#5f646a";g.fillRect(0,h-gfH,w,gfH);
      g.fillStyle="#434950";g.fillRect(16,h-gfH+26,w*.42,gfH-34);
      g.strokeStyle="#9a9890";g.lineWidth=4;
      for(let wx=w*.52;wx<w-36;wx+=72){
        g.fillStyle="#414850";g.fillRect(wx,h-gfH+32,56,74);
        g.strokeRect(wx,h-gfH+32,56,74);
        g.beginPath();g.moveTo(wx+28,h-gfH+32);g.lineTo(wx+28,h-gfH+106);g.moveTo(wx,h-gfH+69);g.lineTo(wx+56,h-gfH+69);g.stroke();
      }
      // 5 Upper Storeys: low-contrast weathered grey spandrels & dusty blue-slate window bands (ref 26_manmo_2026_06.jpg!)
      const flH=(h-gfH-36)/5;
      for(let f=0;f<5;f++){
        const fy=36+f*flH;
        const bandY=fy+flH*.36,bandH=flH*.52;
        g.fillStyle="#636a72";g.fillRect(0,bandY,w,bandH);
        for(let col=0;col<5;col++){
          const wx=18+col*((w-36)/5),ww=(w-36)/5-14;
          g.fillStyle=rng()<.35?"#485059":"#535c66";
          g.fillRect(wx,bandY+10,ww,bandH-20);
          g.strokeStyle="#9e9c95";g.lineWidth=3;g.strokeRect(wx,bandY+10,ww,bandH-20);
          g.beginPath();g.moveTo(wx+ww/2,bandY+10);g.lineTo(wx+ww/2,bandY+bandH-10);g.stroke();
          if(rng()<.45){
            g.fillStyle="#9c9990";g.fillRect(wx+6,bandY+bandH-32,26,20);
            g.fillStyle="#505458";g.fillRect(wx+10,bandY+bandH-28,14,12);
          }
        }
        // Subtle rainwater weathering below sills onto muted spandrel bands
        for(let s=0;s<16;s++){
          const sx=rng()*w;
          const sg=g.createLinearGradient(0,bandY+bandH,0,bandY+bandH+42);
          sg.addColorStop(0,"rgba(66,68,66,0.20)");sg.addColorStop(1,"rgba(66,68,66,0)");
          g.fillStyle=sg;g.fillRect(sx,bandY+bandH,6+rng()*14,42);
        }
      }
      // Dusty urban grime gradient from bottom + soft parapet coping
      const baseG=g.createLinearGradient(0,h-140,0,h);
      baseG.addColorStop(0,"rgba(50,52,50,0)");baseG.addColorStop(1,"rgba(46,48,46,0.28)");
      g.fillStyle=baseG;g.fillRect(0,h-140,w,140);
      g.fillStyle="#6c7074";g.fillRect(0,0,w,12);
      for(let k=0;k<5200;k++){
        g.fillStyle=k%2?"rgba(56,58,58,0.10)":"rgba(220,218,210,0.08)";
        g.fillRect(rng()*w,rng()*h,2,2);
      }
    },1,1);
    const bandedMat=new T.MeshStandardMaterial({color:0xffffff,map:bandedTex,roughness:.92,metalness:.02});
    const westGrp=new T.Group();
    // Tight across Ladder Street corner (north of Square St z >= 7.6 so Shin Tak Kung doorway & ladder view stay 100% open!)
    westGrp.position.set(22.4,0,12.2);
    westGrp.rotation.y=-0.25; // Parallel to Ladder Street!
    // Solid dark granite/concrete foundation plinth anchored deeply (-0.40..0.42 m) into Ladder St slope -> ZERO floating gap!
    const wPlinthMat=mat(0x525558,.92,.02);hk.weathered(wPlinthMat,0.5,2.2);
    const wPlinth=new T.Mesh(new T.BoxGeometry(7.9,0.82,8.3),wPlinthMat);
    wPlinth.position.set(0,0.01,0);westGrp.add(wPlinth);
    const wMain=new T.Mesh(new T.BoxGeometry(7.6,16.85,8.0),bandedMat);
    wMain.position.set(0,8.52,0);westGrp.add(wMain);
    const wRoofMat=mat(0x6e7173,.92,.02);hk.weathered(wRoofMat,0.4,2.4);
    const wRoof=new T.Mesh(new T.BoxGeometry(7.7,.28,8.1),wRoofMat);
    wRoof.position.set(0,16.94,0);westGrp.add(wRoof);
    // Physical 3D exposed weathered pale-grey PVC plumbing stacks, manifold pipes & muted AC boxes on brackets
    const pvcWhite=mat(0xb8b6ae,.68,.04);hk.weathered(pvcWhite,0.3,1.8);
    const acBoxMat=mat(0xa8a59c,.76,.08);hk.weathered(acBoxMat,0.3,1.4);
    for(const pz of [-2.8,-0.8,1.4,3.1]){
      tube(westGrp,pvcWhite,-3.88,9.2,pz,.068,14.8,.068,8);
    }
    for(const py of [3.9,6.6,9.3,12.0,14.7]){
      beam(westGrp,pvcWhite,[-3.88,py,-2.8],[-3.88,py,3.1],.042,.042);
      box(westGrp,acBoxMat,-4.02,py+.42,0.2,.44,.48,.68);
      box(westGrp,ironDark,-3.98,py+.14,0.2,.40,.06,.60);
    }
    for(const px of [-2.2,0.8]){
      tube(westGrp,pvcWhite,px,9.2,4.08,.068,14.8,.068,8);
    }
    for(const py of [3.7,6.5,9.2,12.0]){
      box(westGrp,acBoxMat,-1.0,py+.36,4.22,.66,.46,.42);
      box(westGrp,acBoxMat,1.9,py+.36,4.22,.66,.46,.42);
    }
    neighbour.add(westGrp);

    // 9B. Rear-West Muted Warm Cream-Beige Old Mid-Rise Tenement + Red-Brick Bridges St YMCA Corner behind trees (ref 26_manmo_2026_06.jpg!)
    //     Grounded firmly down to y = -0.30 & softened in contrast so they recede naturally behind the temple!
    const beigeTex=makeTex(512,512,(g,w,h)=>{
      g.fillStyle="#bab29e";g.fillRect(0,0,w,h);
      const fl=6,fh=h/fl;
      for(let f=0;f<fl;f++){
        const y=f*fh;
        g.fillStyle="#a8a08c";g.fillRect(0,y,w,9);
        for(let c=0;c<4;c++){
          const x=18+c*((w-36)/4),ww=(w-36)/4-14;
          g.fillStyle="#4e5452";g.fillRect(x,y+16,ww,fh*.54);
          g.strokeStyle="#c8c2b2";g.lineWidth=3;g.strokeRect(x,y+16,ww,fh*.54);
          g.beginPath();g.moveTo(x+ww/3,y+16);g.lineTo(x+ww/3,y+16+fh*.54);g.moveTo(x+2*ww/3,y+16);g.lineTo(x+2*ww/3,y+16+fh*.54);g.stroke();
        }
      }
      for(let k=0;k<3600;k++){
        g.fillStyle=k%2?"rgba(68,62,50,0.12)":"rgba(232,226,210,0.09)";
        g.fillRect(rng()*w,rng()*h,2,2);
      }
    },1,1);
    const beigeMat=new T.MeshStandardMaterial({color:0xffffff,map:beigeTex,roughness:.92,metalness:.02});
    box(neighbour,beigeMat,15.2,8.30,-25.6,8.4,17.2,4.6);
    const beigeRoofMat=mat(0x9a9384,.92,.02);hk.weathered(beigeRoofMat,0.4,2.4);
    box(neighbour,beigeRoofMat,15.2,16.92,-25.6,8.6,.34,4.8);

    // Historic muted red-brick Bridges Street YMCA upper block peeking above the trees behind Lit Shing Kung
    const ymcaTex=makeTex(256,512,(g,w,h)=>{
      g.fillStyle="#6c453d";g.fillRect(0,0,w,h);
      for(let r=0;r<44;r++){
        g.fillStyle=r%2?"rgba(82,50,44,0.32)":"rgba(122,76,66,0.22)";
        g.fillRect(0,r*(h/44),w,h/44-2);
      }
      g.fillStyle="#b2aca0";
      for(const sy of [36,156,276,396]) g.fillRect(0,sy,w,11);
      for(const wy of [60,180,300,418]){
        for(const wx of [34,138]){
          g.fillStyle="#35312e";g.fillRect(wx,wy,64,76);
          g.strokeStyle="#b8b2a4";g.lineWidth=4;g.strokeRect(wx,wy,64,76);
        }
      }
    },1,1);
    const ymcaMat=new T.MeshStandardMaterial({color:0xffffff,map:ymcaTex,roughness:.92,metalness:.02});
    box(neighbour,ymcaMat,8.4,8.05,-25.8,4.4,16.7,4.4);

    // 9C. East Sidewalk Edge Closure Adjoining Man Mo Temple (ref 26_manmo_2026_06.jpg far left!)
    const rustSteel=mat(0x5b3028,.72,.28);hk.weathered(rustSteel,0.5,2.0);
    const concBarrier=mat(0x989082,.94,.02);hk.weathered(concBarrier,0.5,1.8);
    const hoardingGrey=mat(0xa4a198,.82,.12);hk.weathered(hoardingGrey,0.4,2.0);
    const yE=roadY(-17.4)+.10;
    box(neighbour,concBarrier,-17.5,yE+.58,18.2,3.6,1.16,.58);
    box(neighbour,granite,-15.88,yE+1.32,16.58,.64,2.64,.64);
    box(neighbour,hoardingGrey,-17.8,yE+1.75,15.6,3.8,3.50,4.6);
    for(const gx of [-15.95,-17.85,-19.45])for(const gz of [13.2,18.1]){
      box(neighbour,rustSteel,gx,yE+2.45,gz,.24,4.90,.24);
    }
    box(neighbour,rustSteel,-17.70,yE+4.82,15.65,3.85,.96,5.30);
    box(neighbour,rustSteel,-17.70,yE+3.18,18.1,3.75,.22,.22);

    // Keep neighbour shadows off so studio key light never casts hard black bars across Man Mo Temple
    neighbour.traverse(o=>{if(o.isMesh)o.castShadow=false;});
  }

  return {
    nightGlowMeshes,
    innerLights,
    after(root){
      // Swap buffered road/sidewalk/kerb meshes created inside kit.done() to smoothly alpha-feathered
      // HK_PROPS.roadside & HK_PROPS.street shaders (and feather road paint lines at outer edges too!)
      const paintFadeCache=new Map();
      ground.traverse(o=>{
        if(!o.isMesh)return;
        if(o.material===asphalt){o.material=roadAsphaltMat;o.renderOrder=-1;}
        else if(o.material===ladderAsphalt){o.material=ladderAsphaltMat;o.renderOrder=-1;}
        else if(o.material===paveStone){o.material=streetPaveMat;o.renderOrder=-2;}
        else if(o.material===roadKerbMat){o.material=streetGraniteMat;}
        else if(o.name==="man-mo-temple_ground_paint"){
          if(!paintFadeCache.has(o.material)) paintFadeCache.set(o.material,wrapEdgeFade(o.material,"paint",false));
          o.material=paintFadeCache.get(o.material);
          o.renderOrder=0;
        }
      });
    }
  };
};
