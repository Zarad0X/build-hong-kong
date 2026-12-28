// Close-detail, HK_PROPS.roadside/street/garden & 7-piece Blender sculpted assembly for Central–Mid-Levels Escalator
// Focused hero detailed streetscape: Central (100QRC / QRC) -> Cochrane St -> Lyndhurst Terrace -> Hollywood Rd (2024-09 to 2025-02).
// Above Hollywood Rd (Shelley St -> Caine Rd -> Mosque St -> Robinson Rd -> Conduit Rd 23E): full 800m escalator + clean pale simplified context massing.
// ZERO invented shop names: every text string is verified from dated Wikimedia Commons photographs in refs/; unread signs stay blank.
window.mleMakeCloseMats=(T,hk,mat,repeatTex,detail)=>{
  const P=window.HK_PROPS||{};
  const st=P.street?P.street({hk,detail}):null;
  const rsSurf=P.roadside?P.roadside({hk,group:new T.Group(),seed:"midlevels-escalator-surf"}):null;

  // Pale pinkish-grey weathered viaduct concrete matching 33_cochrane_2025_02.jpg & 42_lyndhurst_2025_02.jpg!
  const weatheredGirderTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    const rng=hk.rng(40911);
    c.fillStyle="#dcd0cc";c.fillRect(0,0,w,h);
    for(let i=0;i<180;i++){
      c.fillStyle=rng()<0.5?"rgba(116,92,88,0.10)":"rgba(244,234,230,0.10)";
      c.fillRect(rng()*w,rng()*h,8+rng()*28,12+rng()*36);
    }
    for(let k=0;k<44;k++){
      const x=rng()*w, len=h*(0.36+rng()*0.58), gw=2+rng()*6;
      const sg=c.createLinearGradient(0,0,0,len);
      sg.addColorStop(0,"rgba(72,58,56,0.30)");sg.addColorStop(1,"rgba(72,58,56,0)");
      c.fillStyle=sg;c.fillRect(x,0,gw,len);
    }
    c.fillStyle="rgba(88,74,72,0.28)";
    for(let x=0;x<w;x+=64) c.fillRect(x,0,2,h);
  }),1,1);

  const brushedSteelTex=repeatTex(hk.canvas(128,256,(c,w,h)=>{
    const rng=hk.rng(91024);
    const g=c.createLinearGradient(0,0,w,0);
    g.addColorStop(0,"#aeb6be");g.addColorStop(0.28,"#eef3f8");g.addColorStop(0.54,"#bcc5ce");
    g.addColorStop(0.78,"#f2f6fa");g.addColorStop(1,"#aeb6be");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=2){
      c.fillStyle=rng()<0.5?"rgba(255,255,255,0.16)":"rgba(50,58,66,0.14)";
      c.fillRect(x,0,1.5,h);
    }
  }),1,1);

  const railPicketTex=repeatTex(hk.canvas(256,128,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.fillStyle="#243c30";
    c.fillRect(0,0,w,10);c.fillRect(0,h-10,w,10);
    for(let x=6;x<w;x+=16){
      c.fillStyle="#233b2f";c.fillRect(x,8,5,h-16);
      c.fillStyle="#3a5948";c.fillRect(x+1,8,1.5,h-16);
    }
  }),1,1);

  const soffitPanelTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#cbc2be";c.fillRect(0,0,w,h);
    const rng=hk.rng(707);
    for(let i=0;i<180;i++){
      c.fillStyle=rng()<0.5?"rgba(94,82,78,0.10)":"rgba(232,224,220,0.09)";
      c.fillRect(rng()*w,rng()*h,16+rng()*42,10+rng()*30);
    }
    c.fillStyle="#786e6a";c.fillRect(w*0.5-2,0,4,h);
    for(let y=0;y<h;y+=64){c.fillStyle="#7c726e";c.fillRect(0,y,w,3);c.fillStyle="#ded6d2";c.fillRect(0,y+3,w,2);}
  }),1,4);

  // Dark weathered broom-swept Shelley St concrete slope (38_shelley_2025_08.jpg — NO clean pale slab!)
  const conSlopeTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    const rng=hk.rng(38025);
    c.fillStyle="#6c6962";c.fillRect(0,0,w,h);
    for(let i=0;i<1600;i++){
      const d=rng()<0.55;
      c.fillStyle=d?"rgba(36,35,32,0.18)":"rgba(155,152,144,0.14)";
      c.fillRect(rng()*w,rng()*h,2+rng()*6,1+rng()*3);
    }
    // Worn pedestrian walking track & rainwater stains + concrete patch repair
    c.fillStyle="rgba(42,40,36,0.14)";
    for(let i=0;i<24;i++) c.fillRect(rng()*w,rng()*h,18+rng()*54,14+rng()*42);
    c.fillStyle="rgba(128,125,118,0.16)";
    c.fillRect(28,110,96,64);
    // Broom-swept horizontal anti-slip grooves & dark expansion joints
    c.fillStyle="rgba(34,33,30,0.12)";
    for(let y=0;y<h;y+=4) c.fillRect(0,y,w,1);
    c.strokeStyle="rgba(30,29,26,0.52)";c.lineWidth=3;
    c.strokeRect(1.5,1.5,w-3,h-3);
    c.beginPath();c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke();
  }),1,1);

  // Weathered darker under-viaduct box pavers with oil & pedestrian grime (07/35/36!)
  const underBoxPaveTex=repeatTex(hk.canvas(256,256,(c,w,h)=>{
    const rng=hk.rng(3507);
    c.fillStyle="#706d66";c.fillRect(0,0,w,h);
    c.fillStyle="#525454";
    for(let r=0;r<2;r++) for(let k=0;k<2;k++) c.fillRect(k*128+18,r*128+18,92,92);
    for(let i=0;i<900;i++){
      c.fillStyle=rng()<0.5?"rgba(28,28,26,0.16)":"rgba(156,152,144,0.12)";
      c.fillRect(rng()*w,rng()*h,2+rng()*4,2+rng()*4);
    }
    c.strokeStyle="rgba(34,34,32,0.52)";c.lineWidth=2;
    for(let i=0;i<=w;i+=16){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(w,i);c.stroke();}
  }),1,1);

  // World-space weathered HK facade shader: metric mosaic tiles or aged stucco + rainwater drip streaks + damp grime (ZERO UV stretching!)
  const FAC_NOISE=`
    float hfH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float hfV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hfH(i),hfH(i+vec2(1.,0.)),f.x),mix(hfH(i+vec2(0.,1.)),hfH(i+vec2(1.,1.)),f.x),f.y);}
  `;
  function makeWeatheredFac(key,hex,{tile=[0,0],grime=0.30,streak=0.36,patch=0.18,rough=0.88,seed=1}={}){
    const m=mat(hex,rough,0.02);
    const ph=(seed*19.7).toFixed(2);
    const tileCode=tile[0]>0
      ? `vec2 tg=vec2(u/${tile[0].toFixed(3)},y/${tile[1].toFixed(3)}),tf=fract(tg),tid=floor(tg);
         vec2 td=min(tf,1.-tf)*vec2(${tile[0].toFixed(3)},${tile[1].toFixed(3)});
         float j=1.-smoothstep(.003,.009+fw,min(td.x,td.y));
         k*=.91+.18*hfH(tid+${ph});
         k*=1.-.38*j*near;`
      : `float pl=hfV(vec2(u,y)*1.5+${ph})*.58+hfV(vec2(u,y)*6.2+${ph})*.42;
         k*=.88+.24*pl;`;
    hk.shader(m,`mle-fac-${key}`,`
      vec3 wp=hkPos;
      vec3 fn=abs(normalize(cross(dFdx(wp),dFdy(wp))+vec3(1e-6)));
      float isWall=1.-smoothstep(.55,.85,fn.y);
      float u=(fn.x>fn.z)?wp.z:wp.x, y=wp.y;
      float fw=max(length(fwidth(vec2(u,y))),1e-4), near=1.-smoothstep(.016,.09,fw);
      float k=1.;
      ${tileCode}
      // Broad faded paint blotches & spalling plaster aging
      float blot=hfV(vec2(u*.24,y*.20)+${ph})*.62+hfV(vec2(u*.78,y*.62)+${ph}+11.)*.38;
      k*=1.+(blot-.5)*${(patch*2).toFixed(3)};
      // Vertical black rainwater drip streaks below every ~3.2m storey sill line & parapet
      float band=fract((y+${(seed*0.41).toFixed(2)})/3.2);
      float colN=hfV(vec2(u*2.6+${ph},floor((y+${(seed*0.41).toFixed(2)})/3.2)*7.3));
      float drip=smoothstep(.44,.90,colN)*smoothstep(.12,.96,band)*smoothstep(1.,.80,band);
      float longS=smoothstep(.56,.93,hfV(vec2(u*1.8+${ph}+3.7,y*.09)))*(.48+.52*hfV(vec2(u*8.5,y*.42)));
      k*=1.-isWall*${streak.toFixed(3)}*(drip*.70+longS*.48);
      // Grime & damp mottling
      float damp=smoothstep(.52,.92,hfV(vec2(u*.42,y*.42)+${ph}+17.));
      k*=1.-${grime.toFixed(3)}*damp*.44;
      outgoingLight*=clamp(k,.38,1.15);
    `,{},FAC_NOISE);
    return m;
  }

  // Concrete breeze-block stair lattice (通花磚, 43_shelley_elgin_2023_02.jpg!)
  const breezeTex=repeatTex(hk.canvas(128,128,(c,w,h)=>{
    c.fillStyle="#7f7c75";c.fillRect(0,0,w,h);
    const n=4, cell=w/n;
    for(let r=0;r<n;r++) for(let k=0;k<n;k++){
      const x=k*cell, y=r*cell;
      c.fillStyle="#222426";c.fillRect(x+4,y+4,cell-8,cell-8);
      c.strokeStyle="#8b877f";c.lineWidth=3.5;
      c.beginPath();c.moveTo(x+cell/2,y+3);c.lineTo(x+cell-3,y+cell/2);c.lineTo(x+cell/2,y+cell-3);c.lineTo(x+3,y+cell/2);c.closePath();c.stroke();
    }
    c.fillStyle="rgba(34,32,28,0.22)";c.fillRect(0,0,w,10);
  }),2,6);
  const breezeBlock=mat(0xffffff,.90,.02,{map:breezeTex});

  // Corrugated HK shop roller shutters (teal-silver Good Spring 33_cochrane_2025_02.jpg, silver, dark charcoal)
  function makeShutterMat(baseHex,ribHex,darkHex,seed){
    const tex=hk.canvas(128,256,(c,w,h)=>{
      const rng=hk.rng(seed);
      c.fillStyle=baseHex;c.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=9){
        c.fillStyle=ribHex;c.fillRect(0,y,w,4);
        c.fillStyle=darkHex;c.fillRect(0,y+4,w,2);
      }
      // Subtle lower street splash grime & handle slot
      const g=c.createLinearGradient(0,h*0.68,0,h);
      g.addColorStop(0,"rgba(28,26,24,0)");g.addColorStop(1,"rgba(28,26,24,0.34)");
      c.fillStyle=g;c.fillRect(0,h*0.68,w,h*0.32);
      c.fillStyle="rgba(22,22,22,0.55)";c.fillRect(w*0.42,h*0.84,w*0.16,8);
      for(let i=0;i<140;i++){c.fillStyle="rgba(40,38,34,0.10)";c.fillRect(rng()*w,rng()*h,4,3);}
    });
    return mat(0xffffff,.56,.42,{map:tex});
  }
  const shutterTeal=makeShutterMat("#5f8384","#7ea2a2","#385052",3301);
  const shutterSilver=makeShutterMat("#989ea2","#b6bcc0","#60656a",3302);
  const shutterDark=makeShutterMat("#42484e","#565c62","#262a2e",3303);

  const fac={
    cream:      makeWeatheredFac("cream",     0xd2cab9,{tile:[0,0],      grime:0.36,streak:0.44,patch:0.22,seed:1}),
    grey:       makeWeatheredFac("grey",      0xb0ada5,{tile:[0.22,0.11],grime:0.34,streak:0.42,patch:0.20,seed:2}),
    grimyGrey:  makeWeatheredFac("grimy",     0x94918a,{tile:[0,0],      grime:0.46,streak:0.52,patch:0.26,seed:3}),
    ochre:      makeWeatheredFac("ochre",     0xcab68c,{tile:[0,0],      grime:0.36,streak:0.42,patch:0.24,seed:4}),
    coral:      makeWeatheredFac("coral",     0xcba08e,{tile:[0.20,0.10],grime:0.32,streak:0.38,patch:0.20,seed:5}),
    mint:       makeWeatheredFac("mint",      0x9db4ab,{tile:[0.18,0.09],grime:0.32,streak:0.40,patch:0.20,seed:6}),
    blue:       makeWeatheredFac("blue",      0x6b869e,{tile:[0.16,0.08],grime:0.30,streak:0.38,patch:0.18,seed:7}),
    lav:        makeWeatheredFac("lav",       0xa79cb0,{tile:[0.22,0.11],grime:0.34,streak:0.42,patch:0.22,seed:8}),
    mossGreen:  makeWeatheredFac("moss",      0x587260,{tile:[0,0],      grime:0.44,streak:0.50,patch:0.24,seed:9}),
    terra:      makeWeatheredFac("terra",     0xa66552,{tile:[0.24,0.10],grime:0.34,streak:0.38,patch:0.20,seed:10}),
    churchPink: makeWeatheredFac("chpink",    0xcf9488,{tile:[0.15,0.075],grime:0.28,streak:0.34,patch:0.16,seed:11}),
    whiteTile:  makeWeatheredFac("whtile",    0xdcd8cf,{tile:[0.16,0.08],grime:0.32,streak:0.40,patch:0.18,seed:12}),
    mosaicWhite:makeWeatheredFac("mosaic",    0xd8d5cc,{tile:[0.09,0.09],grime:0.34,streak:0.38,patch:0.18,seed:13}),
    jadeGranite:makeWeatheredFac("jadegr",    0xb2a592,{tile:[0.90,0.52],grime:0.22,streak:0.26,patch:0.12,rough:0.64,seed:14}),
    breezeBlock,shutterTeal,shutterSilver,shutterDark,
    yellowShop: makeWeatheredFac("yshop",     0xd8b43c,{tile:[0,0],      grime:0.28,streak:0.30,patch:0.16,seed:15}),
    greenShop:  makeWeatheredFac("gshop",     0x2d6246,{tile:[0,0],      grime:0.26,streak:0.28,patch:0.14,seed:16}),
    orangeShop: makeWeatheredFac("oshop",     0xdc6e26,{tile:[0,0],      grime:0.22,streak:0.24,patch:0.12,seed:17}),
  };

  function makeShopMat(kind){
    const tex=hk.canvas(256,256,(c,w,h)=>{
      const rng=hk.rng(4100+kind*97);
      const bg=c.createLinearGradient(0,0,0,h);
      if(kind===0){
        // Warm shaded cha chaan teng / cafe interior
        bg.addColorStop(0,"#1c1510");bg.addColorStop(0.32,"#4e3b28");bg.addColorStop(0.72,"#7c6244");bg.addColorStop(1,"#322820");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        for(const lx of [0.24,0.52,0.80]){
          const rd=c.createRadialGradient(w*lx,h*0.18,2,w*lx,h*0.24,42);
          rd.addColorStop(0,"rgba(255,236,184,0.85)");rd.addColorStop(1,"rgba(255,196,112,0)");
          c.fillStyle=rd;c.fillRect(w*lx-44,0,88,h*0.48);
        }
        c.fillStyle="#2a1e16";c.fillRect(20,h*0.28,w-40,32);
        c.fillStyle="#c8b89a";for(let i=0;i<5;i++) c.fillRect(28+i*42,h*0.33,26,4);
        c.fillStyle="#5e3c24";c.fillRect(14,h*0.64,w-28,18);c.fillStyle="#3a2416";c.fillRect(20,h*0.72,w-40,h*0.24);
      }else if(kind===1){
        // Traditional Chinese herbalist / tea apothecary
        bg.addColorStop(0,"#160f0a");bg.addColorStop(0.42,"#3e2618");bg.addColorStop(1,"#20140c");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        for(let r=0;r<5;r++) for(let k=0;k<7;k++){
          c.fillStyle=(r+k)%2?"#5c3a20":"#4e301a";c.fillRect(16+k*32,h*0.24+r*19,28,15);
          c.fillStyle="#c8a254";c.fillRect(26+k*32,h*0.27+r*19,7,3);
        }
        for(const lx of [0.30,0.70]){
          const rd=c.createRadialGradient(w*lx,h*0.14,2,w*lx,h*0.18,44);
          rd.addColorStop(0,"rgba(255,228,162,0.82)");rd.addColorStop(1,"rgba(255,180,88,0)");
          c.fillStyle=rd;c.fillRect(w*lx-46,0,92,h*0.42);
        }
        c.fillStyle="#664428";c.fillRect(10,h*0.70,w-20,h*0.26);
      }else if(kind===2){
        // Moody dark wine bistro / boutique lounge
        bg.addColorStop(0,"#12100e");bg.addColorStop(0.42,"#2e1e18");bg.addColorStop(0.78,"#4c3022");bg.addColorStop(1,"#181210");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        for(const lx of [0.22,0.50,0.78]){
          const rd=c.createRadialGradient(w*lx,h*0.22,2,w*lx,h*0.26,38);
          rd.addColorStop(0,"rgba(255,212,136,0.72)");rd.addColorStop(1,"rgba(255,168,72,0)");
          c.fillStyle=rd;c.fillRect(w*lx-40,0,80,h*0.50);
        }
        c.fillStyle="#1e1612";c.fillRect(16,h*0.48,w-32,7);c.fillRect(16,h*0.68,w-32,14);
        for(let i=0;i<14;i++){
          c.fillStyle=i%3?"#6a4a2a":"#8e6438";
          const bh=14+Math.floor(rng()*12);
          c.fillRect(22+i*15,h*0.48-bh,6,bh);
        }
      }else if(kind===3){
        // Shaded Central fashion / tailor boutique (muted taupe-grey, warm spot lighting)
        bg.addColorStop(0,"#1e1e1c");bg.addColorStop(0.32,"#5a5650");bg.addColorStop(0.78,"#4a4640");bg.addColorStop(1,"#2a2824");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        for(const lx of [0.24,0.50,0.76]){
          const rd=c.createRadialGradient(w*lx,h*0.14,2,w*lx,h*0.26,46);
          rd.addColorStop(0,"rgba(255,244,218,0.65)");rd.addColorStop(1,"rgba(255,232,190,0)");
          c.fillStyle=rd;c.fillRect(w*lx-48,0,96,h*0.58);
        }
        c.fillStyle="#24272c";for(let i=0;i<7;i++) c.fillRect(22+i*31,h*0.36,16,68);
        c.fillStyle="#6c665c";c.fillRect(28,h*0.76,w-56,16);
      }else if(kind===4){
        // Warm bakery / patisserie
        bg.addColorStop(0,"#1e1712");bg.addColorStop(0.32,"#624a34");bg.addColorStop(0.74,"#8e7252");bg.addColorStop(1,"#34281e");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        c.fillStyle="#4c3622";for(let x=0;x<w;x+=16) c.fillRect(x,h*0.18,4,h*0.40);
        c.fillStyle="#b8a68c";c.fillRect(18,h*0.56,w-36,42);
        c.fillStyle="rgba(32,22,14,0.34)";c.fillRect(18,h*0.56,w-36,8);
        for(let i=0;i<10;i++){c.fillStyle=i%2?"#9a622e":"#7c4c22";c.fillRect(24+i*21,h*0.66,14,10);}
      }else{
        // Shaded modern retail / pharmacy (NO stark white wall, dense fine shelving + shelf shadows!)
        bg.addColorStop(0,"#262c32");bg.addColorStop(0.28,"#5a646c");bg.addColorStop(0.75,"#4a5258");bg.addColorStop(1,"#2a3036");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        c.fillStyle="rgba(255,248,230,0.72)";c.fillRect(20,14,w-40,10);
        const pal=["#8a6c58","#687a86","#9a8668","#5c7264","#865c58","#a49c8e","#4c5660"];
        for(let r=0;r<5;r++){
          const sy=h*0.24+r*30;
          c.fillStyle="rgba(16,20,24,0.45)";c.fillRect(16,sy+20,w-32,5);
          c.fillStyle="#8a9298";c.fillRect(16,sy+18,w-32,3);
          for(let x=20;x<w-24;){
            const iw=5+Math.floor(rng()*8), ih=9+Math.floor(rng()*9);
            c.fillStyle=pal[Math.floor(rng()*pal.length)];
            c.fillRect(x,sy+18-ih,iw,ih);
            x+=iw+2;
          }
        }
        c.fillStyle="#343c44";c.fillRect(14,h*0.84,w-28,h*0.16);
      }
      // Subtle diagonal glass reflection sheen & interior depth framing
      const refl=c.createLinearGradient(0,0,w,h);
      refl.addColorStop(0,"rgba(180,205,222,0.12)");refl.addColorStop(0.45,"rgba(180,205,222,0.02)");refl.addColorStop(1,"rgba(18,22,28,0.28)");
      c.fillStyle=refl;c.fillRect(0,0,w,h);
      c.fillStyle="rgba(20,22,26,0.58)";for(let x=0;x<w;x+=85) c.fillRect(x,0,4,h);
    });
    const isCool=(kind===5||kind===3);
    return mat(isCool?0xc8d2da:0xdecbb2,.40,.04,{map:tex,emissive:isCool?0xc6d8e8:0xffd896,emissiveMap:tex,emissiveIntensity:isCool?0.44:0.48});
  }

  // Official HK_PROPS.roadside & HK_PROPS.street world-space worn street surfaces (ZERO flat pale plates!)
  const asphaltX=rsSurf?rsSurf.asphalt({along:"x",tone:0.92,lane:3.4}):mat(0x494d52,.92,.02);
  const asphaltZ=rsSurf?rsSurf.asphalt({along:"z",tone:0.92,lane:3.2}):asphaltX;
  const bricksGrey=rsSurf?rsSurf.bricks({from:[0.165,0.162,0.156],to:[0.100,0.098,0.094],size:[0.205,0.103],turn:false}):mat(0xb8b2a6,.88,.01);
  const bricksRed=rsSurf?rsSurf.bricks({from:[0.175,0.104,0.090],to:[0.114,0.070,0.062],size:[0.205,0.103],turn:false}):mat(0x9c5a4f,.88,.01);
  const pavingGranite=st?st.paving(0x9a9790,[0.46,0.75],1):mat(0x94989c,.84,.02);
  const graniteStone=st?st.granite():pavingGranite;
  const applySteel=st?(m=>st.steel(m,{tint:[0.68,0.70,0.72],blur:0.10,wave:0.03,grain:0.55,key:"mle"})):null;

  return {
    weatheredGirderTex,brushedSteelTex,railPicketTex,soffitPanelTex,conSlopeTex,underBoxPaveTex,
    asphaltX,asphaltZ,bricksGrey,bricksRed,pavingGranite,graniteStone,applySteel,fac,
    shopMats:[0,1,2,3,4,5].map(makeShopMat)
  };
};

// Clamps only bottom surface root flare (y < 0.30) on column-trunk HK_PROPS.tree instances so trunk seats cleanly inside granite tree pit
window.mleSeatTreeInPit=(tr,maxR=0.74)=>{
  tr.traverse(o=>{
    if(!o.isMesh||o.name.includes("leaf")||o.name.includes("crown")||o.name.includes("contact")) return;
    o.geometry=o.geometry.clone();
    const p=o.geometry.attributes.position;
    if(!p) return;
    for(let i=0;i<p.count;i++){
      const y=p.getY(i);
      if(y<0.30){
        const x=p.getX(i), z=p.getZ(i), r=Math.hypot(x,z);
        if(r>maxR){
          const k=(maxR+(r-maxR)*0.12)/r;
          p.setXYZ(i,x*k,Math.max(0.0,y),z*k);
        }
      }
    }
    p.needsUpdate=true;
  });
};

window.mleDetails=(kit,M)=>{
  const {T,hk,body,base,roof,ground,box,tube}=kit;
  const {
    flatMap,OX,OZ,Lx,Lz,gY,gYHill,deckYMain,conduitBaseY,girderGrey,girderWarm,burgundy,taupeStripe,
    soffitGrey,whiteTile,pierTile,pierConcrete,pierWarm,pierBase,tealTile,troughTaupe,canopyEaves,eavesGreen,
    railGreen,railPicketMat,eavesTan,ribChampagne,spineGrey,steelSatin,galvSteel,railBronze,rubberBlack,deckSteel,tileWalk,tileTerra,
    yellowSafety,polyRoof,asphalt,concreteRd,brickPave,boxPave,redSidewalk,granite,kerbGranite,qrcGranite,retainStone,kerbDark,
    soilDark,leafDark,leafLight,plasterGrey,plasterGrimy,plasterCream,plasterOchre,concreteHood,plasterSage,plasterMint,plasterBlue,plasterLav,
    plasterMoss,plasterPink,plasterPeach,plasterTerra,mosqueGreen,bronzeCross,purpleFin,limeGreen,graniteBeige,mosaicWhite,tongWhite,darkMetal,
    frameMetal,voronoiWhite,voronoiLouver,woodSign,woodWarm,awningRed,awningGreen,blue1F,hoardingGrey,roofDark,
    roofLight,acWhite,innerDark,balGlass,towerGlass,winGlass,shopGlass,liftGlass,tubeGlow,soffitGlow,shopGlow,
    coolShopGlow,lanternGlow,arrowGreen,stopRed,lampAmber,fac
  }=M;

  const bBox=(g,m,x,y,z,w,h,d)=>box(g,m,Lx(x),y,Lz(z),w,h,d);
  const bCyl=(g,m,x0,y0,z0,x1,y1,z1,r,n=10)=>{
    const h=Math.abs(y1-y0);
    if(h>0.001) tube(g,m,Lx((x0+x1)/2),(y0+y1)/2,Lz((z0+z1)/2),r,h,r,n);
  };
  const dummy=new T.Object3D();

  // Oriented canvas signboard in (xOld, y, zOld) coords (or local group coords when raw=true)
  function signPanel(parent,w,h,x,y,z,rotY,paintFn,cw=512,ch=192,emissiveStrength=0.22,doubleSided=false,raw=false){
    const tex=hk.canvas(cw,ch,paintFn);
    tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=4;
    const sm=new T.MeshStandardMaterial({
      map:tex,roughness:0.42,metalness:0.06,
      emissive:new T.Color(0xffffff),emissiveMap:tex,emissiveIntensity:emissiveStrength,
      side:doubleSided?T.DoubleSide:T.FrontSide,
      polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2
    });
    const m=new T.Mesh(new T.PlaneGeometry(w,h),sm);
    m.position.set(raw?x:Lx(x),y,raw?z:Lz(z));
    m.rotation.y=rotY;
    parent.add(m);
    return {mesh:m,mat:sm};
  }

  function buildInstanced(parent,geo,matRef,transforms){
    if(!transforms.length) return null;
    const im=new T.InstancedMesh(geo,matRef,transforms.length);
    for(let i=0;i<transforms.length;i++){
      const [x,y,z,rx,ry,rz,sx=1,sy=1,sz=1]=transforms[i];
      dummy.position.set(Lx(x),y,Lz(z));
      dummy.rotation.order="YXZ";
      dummy.rotation.set(rx,ry,rz);
      dummy.scale.set(sx,sy,sz);
      dummy.updateMatrix();
      im.setMatrixAt(i,dummy.matrix);
    }
    im.instanceMatrix.needsUpdate=true;
    parent.add(im);
    return im;
  }

  function spanBox(grp,m,x0,y0,z0,x1,y1,z1,w,h){
    const dx=x1-x0,dy=y1-y0,dz=z1-z0;
    const len=Math.hypot(dx,dy,dz);
    if(len<0.01) return null;
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,len),m);
    mesh.position.set(Lx((x0+x1)/2),(y0+y1)/2,Lz((z0+z1)/2));
    mesh.rotation.order="YXZ";
    mesh.rotation.set(-Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(dx,dz),0);
    grp.add(mesh);
    return mesh;
  }

  // Blank unlettered projecting Hong Kong street signboard (ZERO invented text — real layered sign density!)
  function addBlankProjectingSign(wallX,y,z,dirX,w,h,bg,border,accent){
    const cx=wallX+dirX*(0.28+w*0.5);
    bBox(body,steelSatin,wallX+dirX*(0.15+w*0.25),y+h*0.42,z,0.34+w*0.5,0.035,0.035);
    bBox(body,steelSatin,wallX+dirX*(0.15+w*0.25),y-h*0.42,z,0.34+w*0.5,0.035,0.035);
    bBox(body,frameMetal,cx,y,z,w+0.06,h+0.06,0.12);
    const paint=(c,W,H)=>{
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      c.strokeStyle=border;c.lineWidth=10;c.strokeRect(10,10,W-20,H-20);
      c.fillStyle=accent;c.fillRect(22,H*0.22,W-44,H*0.14);
      c.fillStyle="rgba(255,255,255,0.12)";c.fillRect(22,H*0.52,W-44,H*0.22);
      const gr=c.createLinearGradient(0,0,0,H);
      gr.addColorStop(0,"rgba(24,22,18,0.16)");gr.addColorStop(0.5,"rgba(0,0,0,0)");gr.addColorStop(1,"rgba(24,22,18,0.14)");
      c.fillStyle=gr;c.fillRect(0,0,W,H);
    };
    const vertical=(h>w*1.3);
    const cw=vertical?128:256, ch=vertical?256:128;
    signPanel(body,w,h,cx,y,z+0.068,0,paint,cw,ch,0.22);
    signPanel(body,w,h,cx,y,z-0.068,Math.PI,paint,cw,ch,0.22);
  }

  // Blank weathered shop fascia board (for shops whose names aren't legible in dated photos — ZERO invented text!)
  function addBlankFascia(w,h,x,y,z,rotY,bg,stripe){
    const paint=(c,W,H)=>{
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      c.fillStyle=stripe;c.fillRect(0,H-14,W,14);
      c.fillStyle="rgba(30,28,24,0.16)";c.fillRect(0,0,W,10);
    };
    signPanel(body,w,h,x,y,z,rotY,paint,256,80,0.18);
  }

  // Verified vertical projecting sign (ONLY for photo-verified names like 基督教香港潮人生命堂!)
  function addVerifiedVerticalSign(wallX,y,z,dirX,w,h,bg,border,fg,charsText){
    const cx=wallX+dirX*(0.28+w*0.5);
    bBox(body,steelSatin,wallX+dirX*(0.15+w*0.25),y+h*0.42,z,0.34+w*0.5,0.035,0.035);
    bBox(body,steelSatin,wallX+dirX*(0.15+w*0.25),y-h*0.42,z,0.34+w*0.5,0.035,0.035);
    bBox(body,frameMetal,cx,y,z,w+0.06,h+0.06,0.12);
    const paint=(c,W,H)=>{
      c.fillStyle=bg;c.fillRect(0,0,W,H);
      c.strokeStyle=border;c.lineWidth=10;c.strokeRect(10,10,W-20,H-20);
      c.fillStyle=fg;c.textAlign="center";c.textBaseline="middle";
      const chars=[...charsText];
      const step=(H-36)/Math.max(1,chars.length);
      c.font="700 44px 'Noto Serif TC','PingFang HK',serif";
      chars.forEach((ch,i)=>c.fillText(ch,W/2,24+step*(i+0.5)));
    };
    signPanel(body,w,h,cx,y,z+0.068,0,paint,160,512,0.28);
    signPanel(body,w,h,cx,y,z-0.068,Math.PI,paint,160,512,0.28);
  }

  // Alpha-tested feathered pinnate tropical palm frond & soft leafy shrub cards (05/07.jpg!)
  const palmFrondTex=hk.canvas(256,256,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.strokeStyle="#3c6e2c";c.lineWidth=5;c.lineCap="round";
    c.beginPath();c.moveTo(w*0.5,h*0.97);c.quadraticCurveTo(w*0.5,h*0.48,w*0.5,h*0.04);c.stroke();
    for(let i=0;i<14;i++){
      const t=0.10+i*0.062, y=h*(1-t), len=w*(0.44*Math.sin(Math.pow(t,0.75)*Math.PI*0.94)+0.06), droop=14+t*26;
      for(const s of [-1,1]){
        c.fillStyle=(i%3===0)?"#4d8e3b":((i%3===1)?"#36722f":"#62a447");
        c.beginPath();c.moveTo(w*0.5,y+2);
        c.quadraticCurveTo(w*0.5+s*len*0.55,y-10-t*6,w*0.5+s*len,y+droop);
        c.quadraticCurveTo(w*0.5+s*len*0.52,y+2-t*2,w*0.5,y-3);
        c.closePath();c.fill();
      }
    }
  });
  palmFrondTex.colorSpace=T.SRGBColorSpace;
  const palmFrondMat=new T.MeshStandardMaterial({map:palmFrondTex,alphaTest:0.36,roughness:0.74,metalness:0.01,side:T.DoubleSide});

  const shrubCardTex=hk.canvas(256,256,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    const rngL=hk.rng(7741), cols=["#2d5e2c","#3a7434","#4b8c3f","#5ea14a","#244d24","#6ab050"];
    for(let i=0;i<36;i++){
      const ang=rngL()*Math.PI*2, rad=rngL()*76, cx=w*0.5+Math.cos(ang)*rad, cy=h*0.54+Math.sin(ang)*rad*0.86;
      c.save();c.translate(cx,cy);c.rotate(ang+(rngL()-0.5)*0.9);
      c.fillStyle=cols[Math.floor(rngL()*cols.length)];
      c.beginPath();c.ellipse(0,0,18+rngL()*22,9+rngL()*11,0,0,Math.PI*2);c.fill();
      c.restore();
    }
  });
  shrubCardTex.colorSpace=T.SRGBColorSpace;
  const shrubCardMat=new T.MeshStandardMaterial({map:shrubCardTex,alphaTest:0.36,roughness:0.78,metalness:0.01,side:T.DoubleSide});

  function buildFeatheredPalmGeo(){
    const pos=[], uv=[], frondCount=9, segs=4;
    for(let f=0;f<frondCount;f++){
      const ang=(f/frondCount)*Math.PI*2+(f%2)*0.18, ca=Math.cos(ang), sa=Math.sin(ang), tx=-sa, tz=ca;
      const reach=0.86+(f%3)*0.16, apexY=0.82+(f%2)*0.20, halfW=0.34+(f%2)*0.06, pts=[];
      for(let s=0;s<=segs;s++){const v=s/segs;pts.push([ca*(0.05+reach*v),0.04+apexY*Math.sin(v*Math.PI*0.72)-0.22*v*v,sa*(0.05+reach*v),v]);}
      for(let s=0;s<segs;s++){
        const [x0,y0,z0,v0]=pts[s], [x1,y1,z1,v1]=pts[s+1];
        pos.push(x0-tx*halfW,y0,z0-tz*halfW, x0+tx*halfW,y0,z0+tz*halfW, x1+tx*halfW,y1,z1+tz*halfW,
                 x0-tx*halfW,y0,z0-tz*halfW, x1+tx*halfW,y1,z1+tz*halfW, x1-tx*halfW,y1,z1-tz*halfW);
        uv.push(0,v0, 1,v0, 1,v1, 0,v0, 1,v1, 0,v1);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    return g;
  }

  function buildShrubCardGeo(){
    const pos=[], uv=[], cards=[0,Math.PI/3,2*Math.PI/3,Math.PI/6];
    for(let i=0;i<cards.length;i++){
      const ang=cards[i], ca=Math.cos(ang), sa=Math.sin(ang), tilt=(i===3)?0.42:0.14, r=0.52, h=0.72;
      pos.push(-ca*r,0,-sa*r, ca*r,0,sa*r, ca*r-sa*tilt,h,sa*r+ca*tilt,
               -ca*r,0,-sa*r, ca*r-sa*tilt,h,sa*r+ca*tilt, -ca*r-sa*tilt,h,-sa*r+ca*tilt);
      uv.push(0,0, 1,0, 1,1, 0,0, 1,1, 0,1);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    return g;
  }

  const nightGroup=new T.Group();
  nightGroup.name="midlevels-escalator_night_accents";
  nightGroup.visible=false;
  body.add(nightGroup);

  function build(viaductSpans,pierCoords,exitStairs,spanByRef,terrainZones,zBreaks,slopedQuad,ctxHelpers){
    // Viewer-only 223° SW rear-wall architectural fenestration, Hollywood Rd corner & pale Mid-Levels upper context massing
    if(!flatMap&&ctxHelpers){
      const {neighbour,ctxPaleA,ctxPaleB,ctxPaleC,shopMats,buildBlock,winRow,shopFront,addBalcony}=ctxHelpers;
      // 1. Lyndhurst Bldg rear wing (x=7.8..17.6, z=-52.2..-45.46) 223° SW Z- & X- plinth, recessed bays, windows, pilasters & ledges
      const yL=gY(-41.0), yLPlBot=Math.min(yL,gY(-52.2))-0.20, yLPlTop=yL+1.15;
      bBox(neighbour,kerbGranite,12.7,(yLPlBot+yLPlTop)*0.5,-52.28,9.95,yLPlTop-yLPlBot,0.22);
      bBox(neighbour,kerbGranite,7.72,(yLPlBot+yLPlTop)*0.5,-48.83,0.22,yLPlTop-yLPlBot,6.90);
      bBox(neighbour,concreteHood,12.7,yL+4.25,-52.30,10.0,0.20,0.34);
      bBox(neighbour,concreteHood,7.70,yL+4.25,-48.83,0.34,0.20,6.85);
      bBox(neighbour,concreteHood,12.7,yL+28.10,-52.30,10.0,0.22,0.36);
      bBox(neighbour,concreteHood,7.70,yL+28.10,-48.83,0.36,0.22,6.85);
      bBox(neighbour,concreteHood,7.72,yL+28.2+0.91,-48.83,0.34,0.10,6.82);
      shopFront("Z-",8.4,12.4,-52.2,yL+0.12,3.5,darkMetal,shopMats[2],shopGlass,"none");
      shopFront("Z-",13.0,17.0,-52.2,yL+0.12,3.5,frameMetal,shopMats[4],shopGlass,"none");
      shopFront("X-",-51.4,-46.4,7.8,yL+0.12,3.5,darkMetal,shopMats[3],shopGlass,"none");
      for(const fx of [8.0,11.1,14.3,17.4]) bBox(neighbour,purpleFin,fx,yL+16.3,-52.28,0.28,23.6,0.24);
      for(const fz of [-52.0,-48.8,-45.8]) bBox(neighbour,purpleFin,7.72,yL+16.3,fz,0.24,23.6,0.28);
      winRow("Z-",8.4,17.0,-52.2,yL+4.65,1.20,3,true,"win",true,0.74);
      winRow("X-",-51.6,-46.2,7.8,yL+4.65,1.20,2,true,"win",true,0.72);
      hk.contact(ground,Lx(12.7),gY(-52.2)+0.03,Lz(-52.55),10.2,0.9,0.42);
      for(let fl=0;fl<6;fl++){
        const fy=yL+6.6+fl*3.4;
        bBox(neighbour,concreteHood,12.7,fy-0.22,-52.30,9.9,0.18,0.30);
        bBox(neighbour,concreteHood,7.70,fy-0.22,-48.83,0.30,0.18,6.8);
        winRow("Z-",8.4,17.0,-52.2,fy,1.62,fl%2===0?3:4,true,(fl===1||fl===4)?"lit":(fl%2===0?"strip":"win"),true,0.78);
        winRow("X-",-51.5,-46.1,7.8,fy,1.58,2,true,fl%3===1?"lit":"win",true,0.74);
      }
      // 2. Red-brick podium (x=-8.2..0.2, z=-54.5..-48.5) 223° SW Z-, X+, Z+ plinth, recessed G/F frontages, windows & parapet
      const yCF=gY(-51.5), yCFPlBot=Math.min(yCF,gY(-54.5))-0.20, yCFPlTop=yCF+1.05;
      bBox(neighbour,kerbGranite,-4.0,(yCFPlBot+yCFPlTop)*0.5,-54.58,8.58,yCFPlTop-yCFPlBot,0.24);
      bBox(neighbour,kerbGranite,0.28,(yCFPlBot+yCFPlTop)*0.5,-51.5,0.24,yCFPlTop-yCFPlBot,6.18);
      bBox(neighbour,concreteHood,-4.0,yCF+4.10,-54.60,8.64,0.20,0.34);
      bBox(neighbour,concreteHood,0.30,yCF+4.10,-51.5,0.34,0.20,6.24);
      bBox(neighbour,concreteHood,-4.0,yCF+15.38,-54.60,8.68,0.24,0.38);
      bBox(neighbour,concreteHood,0.30,yCF+15.38,-51.5,0.38,0.24,6.28);
      bBox(neighbour,concreteHood,0.28,yCF+15.5+0.86,-51.5,0.34,0.10,6.10);
      bBox(neighbour,concreteHood,-8.28,yCF+15.5+0.86,-51.5,0.34,0.10,6.10);
      for(const px of [-8.18,-4.0,0.18]) bBox(neighbour,concreteHood,px,yCF+9.65,-54.56,0.26,11.2,0.18);
      hk.contact(ground,Lx(-4.0),gY(-54.5)+0.03,Lz(-54.85),8.8,0.9,0.45);
      shopFront("Z-",-7.7,-4.3,-54.5,yCF+0.12,3.6,darkMetal,shopMats[1],shopGlass,"none");
      shopFront("Z-",-3.7,-0.3,-54.5,yCF+0.12,3.6,woodWarm,shopMats[0],shopGlass,"none");
      shopFront("X+",-53.4,-49.2,0.2,yCF+0.12,3.6,darkMetal,shopMats[2],shopGlass,"none");
      for(let fl=1;fl<=3;fl++){
        const fy=yCF+fl*3.4+1.1;
        bBox(neighbour,concreteHood,-4.0,fy-0.22,-54.58,8.55,0.16,0.28);
        winRow("Z-",-7.6,-0.4,-54.5,fy,1.65,3,true,fl===2?"lit":"win",true,0.74);
        winRow("X+",-54.0,-49.0,0.2,fy,1.60,2,true,fl===1?"lit":"win",true,0.72);
        winRow("Z+",-7.6,-0.4,-48.5,fy,1.60,3,true,"win",true,0.72);
      }
      // Lyndhurst east commercial block Z- rear windows
      const yLyE=gY(-36.5);
      for(let fl=1;fl<=6;fl++) winRow("Z-",18.6,25.6,-42.5,yLyE+fl*3.2+1.0,1.65,2,true,fl%3===1?"lit":"win");
      // 3. Hollywood Rd hero end blocks + clean pale Mid-Levels upper context massing (slope-clipped inside 5.8 m terrain shell!)
      const CORRIDOR_BLOCKS=[
        [-23.5,-11.5, -84.0, -68.0, 14.5, plasterTerra, "Z-", 4, "win",   true,  0, 2],
        [ -4.0, 15.0, -96.5, -80.0, 13.5, plasterGrimy, "Z-", 4, "strip", true,  0, 3],
      ];
      for(let bi=0;bi<CORRIDOR_BLOCKS.length;bi++){
        const [x0,x1,z0,z1,h,m,shopSide,floors,gStyle,hasBal,towerH,nShops=2]=CORRIDOR_BLOCKS[bi];
        const y0=gY((z0+z1)/2);
        buildBlock(x0,x1,z0,z1,y0,h,m,gStyle==="tower"?roofDark:roofLight,0.85,towerH===0);
        const fMats=[darkMetal,woodSign,woodWarm,frameMetal], aws=["green","red","none"];
        const aStart=(shopSide==="Z-")?x0+0.6:z0+0.6, aEnd=(shopSide==="Z-")?x1-0.6:z1-0.6;
        const fCoord=(shopSide==="X+")?x1:((shopSide==="X-")?x0:z0);
        const bayStep=(aEnd-aStart)/nShops;
        for(let si=0;si<nShops;si++){
          const s0=aStart+si*bayStep+0.18, s1=aStart+(si+1)*bayStep-0.18;
          const yShop=(shopSide==="Z-")?y0+0.15:(Math.min(y0,gY((s0+s1)*0.5))+0.12);
          if(s1-s0>1.8) shopFront(shopSide,s0,s1,fCoord,yShop,3.5,fMats[(bi+si)%4],shopMats[(bi*2+si)%6],shopGlass,aws[(bi+si)%3]);
        }
        const colsX=Math.max(2,Math.min(5,Math.round((x1-x0)/3.8)));
        const colsZ=Math.max(2,Math.min(6,Math.round((z1-z0)/3.6)));
        for(let fl=1;fl<floors;fl++){
          const fy=y0+fl*(h/floors)+0.75;
          if(fy>y0+h-1.9) break;
          const gt=(fl%3===1)?"lit":gStyle;
          winRow("X+",z0+0.8,z1-0.8,x1,fy,1.60,colsZ,shopSide==="X+",gt,shopSide==="X+");
          winRow("X-",z0+0.8,z1-0.8,x0,fy,1.60,colsZ,shopSide==="X-",gt,shopSide==="X-");
          winRow("Z+",x0+0.8,x1-0.8,z1,fy,1.60,colsX,shopSide==="Z+",gStyle,shopSide==="Z+");
          winRow("Z-",x0+0.8,x1-0.8,z0,fy,1.60,colsX,shopSide==="Z-",gStyle,shopSide==="Z-");
          if(hasBal&&fl%2===1&&fl<floors) addBalcony("Z-",(x0+x1)/2-2.6,(x0+x1)/2+2.6,z0,fy-0.16);
        }
      }
      const ctxMats=[ctxPaleA,ctxPaleB,ctxPaleC];
      const UPPER_CONTEXT_MASSING=[
        [-35.0,-24.5,-124.0,-107.0, 14.5, 2,  0], [-35.0,-24.5,-140.5,-125.0, 16.5, 0,  0],
        [-23.5,-10.2,-124.0,-107.0, 15.0, 0,  0], [  2.4, 17.5,-126.0,-108.0, 16.5, 1, 24],
        [-23.5,-10.2,-142.0,-125.0, 17.5, 2, 22], [  2.4, 17.5,-144.0,-127.0, 14.5, 0,  0],
        [-23.5,-10.2,-160.5,-143.0, 15.5, 1,  0], [  1.2, 16.5,-160.5,-149.2, 12.8, 2,  0],
        [-23.5,-10.4,-186.0,-169.0, 16.0, 0,  0], [  0.4, 16.5,-186.0,-169.5, 14.2, 1,  0],
        [-23.5,-10.4,-204.0,-187.0, 19.5, 2, 26], [  0.4, 16.5,-204.0,-187.0, 16.8, 0,  0],
        [-23.0,-10.0,-225.5,-205.0, 23.0, 1,  0], [ -1.4, 15.0,-225.5,-205.5, 14.8, 2,  0],
        [-23.5,-11.5,-259.0,-235.5, 17.5, 0, 28], [ -0.2, 17.0,-259.0,-235.5, 18.2, 1,  0],
        [-23.5,-10.2,-298.0,-277.2, 19.0, 2, 26], [  2.4, 17.5,-298.0,-277.2, 17.5, 0, 22],
        [-23.5,-10.2,-324.0,-299.5, 21.5, 1,  0], [  2.4, 17.5,-324.0,-299.5, 16.0, 2, 28],
        [-23.5,-10.2,-341.5,-325.5, 18.0, 0,  0], [  2.4, 17.5,-341.5,-325.5, 20.5, 1,  0],
        [-23.5, -9.2,-378.0,-349.0, 15.5, 2,  0], [  2.4, 17.5,-374.0,-349.0, 22.0, 0, 26],
        [-23.5, -9.2,-405.5,-379.5, 19.5, 1, 24], [  2.4, 17.5,-405.5,-376.0, 17.5, 2,  0],
        [-23.5, -6.5,-439.5,-414.5, 20.0, 0, 24], [ 14.5, 29.0,-436.0,-415.0, 22.5, 1,  0],
        [-23.5, -5.0,-470.0,-451.5, 21.0, 2, 26], [ -4.0, 11.5,-474.0,-451.5, 18.5, 0,  0],
        [-23.5, -8.0,-491.5,-472.0, 19.0, 1,  0], [ -6.5, 11.5,-491.5,-476.0, 24.0, 2,  0],
        [-12.5,  6.0,-534.0,-510.5, 24.0, 0, 24], [  7.5, 25.0,-534.0,-510.5, 28.0, 1,  0],
        [-25.5,-13.5,-556.5,-536.0, 26.0, 2,  0], [-12.0,  8.0,-556.5,-536.0, 22.0, 1, 22],
        [  9.5, 25.0,-556.5,-536.0, 25.0, 0,  0],
      ];
      for(const [x0,x1,z0,z1,h,mi,tH] of UPPER_CONTEXT_MASSING){
        const y0=gY((z0+z1)*0.5), m=ctxMats[mi];
        buildBlock(x0,x1,z0,z1,y0,h,m,roofLight,0.75,false);
        if(tH>0){
          const tx0=x0+2.2, tx1=x1-2.2, tz0=z0+2.4, tz1=z1-2.4;
          if(tx1-tx0>=4.8&&tz1-tz0>=5.2) buildBlock(tx0,tx1,tz0,tz1,y0+h,tH,ctxMats[(mi+1)%3],roofLight,0.85,false);
        }
      }
    }
    // Viewer-only surrounding pavement & road apron fading softly outward around EVERY building (ZERO bare-foot walls in site.mjs!)
    if(!flatMap&&terrainZones&&slopedQuad){
      const studioExt=new T.Group();
      studioExt.name="studio_only_road_extension";
      kit.root.add(studioExt);
      const fadeTex=hk.canvas(64,16,(c,w,h)=>{
        const g=c.createLinearGradient(0,0,w,0);
        g.addColorStop(0,"rgba(148,144,136,0.92)");g.addColorStop(0.5,"rgba(148,144,136,0.42)");g.addColorStop(1,"rgba(148,144,136,0.0)");
        c.fillStyle=g;c.fillRect(0,0,w,h);
      });
      const fadeMat=kit.mat(0x949088,.90,.02,{map:fadeTex,transparent:true,depthWrite:false,side:T.FrontSide});
      const addFadeStrip=(xa0,xa1,zb0,zb1,dir)=>{
        const cuts=[zb0,...zBreaks.filter(b=>b>zb0+0.01&&b<zb1-0.01),zb1];
        const pos=[],uvs=[],idx=[];
        for(let k=0;k<cuts.length-1;k++){
          const za=cuts[k],zb=cuts[k+1],ya=gY(za)-0.03,yb=gY(zb)-0.03,base=k*4;
          pos.push(Lx(xa0),ya,Lz(za), Lx(xa0),yb,Lz(zb), Lx(xa1),yb,Lz(zb), Lx(xa1),ya,Lz(za));
          if(dir==="+X") uvs.push(0,0, 0,1, 1,1, 1,0);
          else if(dir==="-X") uvs.push(1,0, 1,1, 0,1, 0,0);
          else if(dir==="+Z") uvs.push(0,0, 1,0, 1,1, 0,1);
          else uvs.push(1,0, 0,0, 0,1, 1,1);
          idx.push(base,base+1,base+2, base,base+2,base+3);
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
        geo.setAttribute("uv",new T.Float32BufferAttribute(uvs,2));
        geo.setIndex(idx);geo.computeVertexNormals();
        studioExt.add(new T.Mesh(geo,fadeMat));
      };
      const apronW=5.5, fadeW=5.5;
      for(const [zx0,zx1,zz0,zz1] of terrainZones){
        slopedQuad(studioExt,granite,zx0-apronW,zx0,zz0,zz1,-0.02,false);
        slopedQuad(studioExt,granite,zx1,zx1+apronW,zz0,zz1,-0.02,false);
        addFadeStrip(zx0-apronW-fadeW,zx0-apronW,zz0,zz1,"-X");
        addFadeStrip(zx1+apronW,zx1+apronW+fadeW,zz0,zz1,"+X");
      }
      slopedQuad(studioExt,granite,-31.0,27.5,113.2,126.5,-0.02,false);
      addFadeStrip(-31.0,27.5,126.5,132.0,"+Z");
      slopedQuad(studioExt,granite,-43.7,35.5,-570.0,-564.0,-0.02,false);
      addFadeStrip(-43.7,35.5,-575.5,-570.0,"-Z");
      for(let i=1;i<terrainZones.length;i++){
        const [px0,px1]=terrainZones[i-1],[cx0,cx1,,cz1]=terrainZones[i];
        const loX=Math.min(px0,cx0)-apronW, hiX=Math.max(px1,cx1)+apronW;
        slopedQuad(studioExt,granite,loX,hiX,cz1-apronW,cz1+apronW,-0.04,false);
      }
      // Name child meshes so match.mjs & site.mjs both recognize viewer-only extension consistently
      studioExt.traverse(o=>{if(o.isMesh)o.name="studio_only_road_extension";});
    }
    // =======================================================================
    // 1. BLENDER SCULPT #1: BARREL-VAULT CANOPY ARCH RIBS (mleCanopyArch)
    // =======================================================================
    const archGeo=window.mleCanopyArch(T);
    const archCentral=[], archSoho=[], archMid=[];
    for(const [x0,y0,z0,x1,y1,z1,kind,zone,ref] of viaductSpans){
      if(kind==="cross") continue;
      const dx=x1-x0,dy=y1-y0,dz=z1-z0,horiz=Math.hypot(dx,dz);
      const yaw=Math.atan2(dx,dz),pitch=-Math.atan2(dy,horiz);
      const isViaduct=(zone==="central")||ref==="15E"||ref==="Caine"||ref==="19E"||ref==="MJct"||ref==="20E"||ref==="21E"||ref==="RobN"||ref==="RobS";
      const sx=isViaduct?1.0:0.68, sy=isViaduct?1.0:0.73;
      const nBays=Math.max(2,Math.round(horiz/(isViaduct?3.0:2.8)));
      const bucket=(zone==="soho")?archSoho:((zone==="mid")?archMid:archCentral);
      for(let i=0;i<=nBays;i++){
        const t=i/nBays;
        bucket.push([x0+dx*t,y0+dy*t+2.64,z0+dz*t,pitch,yaw,0,sx,sy,1]);
      }
    }
    buildInstanced(roof,archGeo,ribChampagne,archCentral);
    buildInstanced(roof,archGeo,eavesGreen,archSoho);
    buildInstanced(roof,archGeo,eavesTan,archMid);

    // =======================================================================
    // 2. BLENDER SCULPT #2: SLENDER VERTICAL-RIBBED TILED VIADUCT PIERS (mleViaductPier)
    // =======================================================================
    const pierGeo=window.mleViaductPier(T);
    buildInstanced(base,pierGeo,pierTile,pierCoords.filter(p=>p[4]==="tiled").map(([px,pyTop,pz,yaw])=>[px,pyTop,pz,0,yaw,0]));
    buildInstanced(base,pierGeo,pierWarm,pierCoords.filter(p=>p[4]==="mid").map(([px,pyTop,pz,yaw])=>[px,pyTop,pz,0,yaw,0]));

    // =======================================================================
    // 3. BLENDER SCULPT #3: ESCALATOR BALUSTRADE NEWELS (mleEscalatorNewel)
    // =======================================================================
    const newelTransforms=[];
    function addNewelPair(x,y,z,yaw,faceForward,isWide){
      const rx=-Math.cos(yaw),rz=Math.sin(yaw), nyaw=faceForward?(yaw+Math.PI):yaw;
      for(const off of (isWide?[-0.34,-1.58]:[-0.62,0.62])) newelTransforms.push([x+rx*off,y+0.02,z+rz*off,0,nyaw,0]);
    }
    for(const [x0,y0,z0,x1,y1,z1,kind,zone,ref] of viaductSpans){
      if(kind!=="travel"&&kind!=="escal") continue;
      const dx=x1-x0,dy=y1-y0,dz=z1-z0,horiz=Math.hypot(dx,dz), yaw=Math.atan2(dx,dz);
      const isWide=(zone==="central")||ref==="15E"||ref==="19E"||ref==="20E"||ref==="21E";
      const tIn=Math.min(0.15,0.65/horiz), tOut=1-tIn;
      addNewelPair(x0+dx*tIn,y0+dy*tIn,z0+dz*tIn,yaw,false,isWide);
      addNewelPair(x0+dx*tOut,y0+dy*tOut,z0+dz*tOut,yaw,true,isWide);
    }
    buildInstanced(body,window.mleEscalatorNewel(T),steelSatin,newelTransforms);

    // =======================================================================
    // 4. BLENDER SCULPT #4: CURVED STAIRCASE EXIT HOOD BAYS (mleStairHood)
    // =======================================================================
    const stairHoodGeo=window.mleStairHood(T);
    const hoodSteel2021=[], hoodCentral=[], hoodSoho=[], hoodMid=[];
    for(const [x0,y0,z0,x1,y1,z1,zone,count,,,st21] of exitStairs){
      const bucket=st21?hoodSteel2021:((zone==="soho")?hoodSoho:((zone==="mid")?hoodMid:hoodCentral));
      const horiz=Math.hypot(x1-x0,z1-z0), yaw=Math.atan2(x1-x0,z1-z0);
      const hy0=y0+2.30, hy1=y1+2.48, pitch=-Math.atan2(hy1-hy0,horiz);
      for(let i=0;i<count;i++){
        const t=(i+0.5)/count;
        bucket.push([x0+(x1-x0)*t,hy0+(hy1-hy0)*t,z0+(z1-z0)*t,pitch,yaw,0]);
      }
    }
    buildInstanced(roof,stairHoodGeo,canopyEaves,hoodSteel2021);
    buildInstanced(roof,stairHoodGeo,ribChampagne,hoodCentral);
    buildInstanced(roof,stairHoodGeo,eavesGreen,hoodSoho);
    buildInstanced(roof,stairHoodGeo,eavesTan,hoodMid);

    // =======================================================================
    // 5. BLENDER SCULPT #5: 14 OFFICIAL HK DOUBLE-ARROW STREET SIGNS (mleStreetSignPost)
    // =======================================================================
    const streetSigns=[
      [ 10.60, 109.60,  0.00, "Queen's Road Central","皇 后 大 道 中","100-118","80-98"  ],
      [  4.90,  77.80, -0.15, "Stanley Street",      "士 丹 利 街",   "50-74",  "33-49"  ],
      [  4.45,  48.10, -0.35, "Cochrane Street",     "閣 麟 街",      "43-37",  "17-13"  ],
      [ -8.25,  46.60,  3.02, "Wellington Street",   "威 靈 頓 街",   "98-114", "75-89"  ],
      [  6.60, -29.80,  1.57, "Gage Street",         "結 志 街",      "2-24",   "1-19"   ],
      [  1.80, -46.80, -2.80, "Lyndhurst Terrace",   "擺 花 街",      "60-44",  "38-2"   ],
      [-14.50, -96.50, -0.30, "Hollywood Road",      "荷 李 活 道",   "32-58",  "15-39"  ],
      [ -9.40,-130.00,  1.57, "Shelley Street",      "些 利 街",      "14-20",  "15-29"  ],
      [ -9.40,-165.50,  3.10, "Staunton Street",     "士 丹 頓 街",   "18-36",  "15-33"  ],
      [ -1.40,-231.50,  3.08, "Elgin Street",        "伊 利 近 街",   "28-52",  "25-47"  ],
      [-11.80,-260.30,  1.57, "Caine Road",          "堅 道",         "38-68",  "41-71"  ],
      [ -8.80,-410.00,  3.10, "Mosque Street",       "摩 羅 廟 街",   "10-34",  "9-31"   ],
      [  8.50,-496.50,  0.02, "Robinson Road",       "羅 便 臣 道",   "21-55",  "18-50"  ],
      [-28.50,-560.50,  3.08, "Conduit Road",        "干 德 道",      "18-38",  "15-35"  ],
    ];
    buildInstanced(body,window.mleStreetSignPost(T),steelSatin,streetSigns.map(([x,z,ry])=>[x,Math.max(0.25,gY(z)+0.13),z,0,ry,0]));
    for(const [x,z,ry,en,zh,nL,nR] of streetSigns){
      const baseY=Math.max(0.25,gY(z)+0.13), sy=baseY+2.28, ox=Math.sin(ry)*0.022, oz=Math.cos(ry)*0.022;
      if(flatMap) bBox(ground,kerbGranite,x,0.13,z,0.28,0.26,0.28);
      hk.contact(ground,Lx(x),gY(z)+0.03,Lz(z),0.75,0.75,0.40);
      const paintSign=(c,w,h)=>{
        c.fillStyle="#181b1e";c.fillRect(0,0,w,h);
        c.fillStyle="#f4f2eb";
        c.beginPath();c.moveTo(42,10);c.lineTo(w-42,10);c.lineTo(w-8,h/2);c.lineTo(w-42,h-10);
        c.lineTo(42,h-10);c.lineTo(8,h/2);c.closePath();c.fill();
        c.strokeStyle="#181b1e";c.lineWidth=4;c.stroke();
        c.fillStyle="#14171a";c.textAlign="center";c.textBaseline="middle";
        c.font="700 38px system-ui,sans-serif";c.fillText(en,w/2,h*0.34);
        c.font="700 46px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText(zh,w/2,h*0.72);
        c.font="700 22px system-ui,sans-serif";
        c.textAlign="left";c.fillText(nL,44,h*0.73);
        c.textAlign="right";c.fillText(nR,w-44,h*0.73);
      };
      const bx=-Math.sin(ry)*0.108, bz=-Math.cos(ry)*0.108;
      signPanel(body,1.08,0.32,x+ox,sy,z+oz,ry,paintSign,512,160,0.16,false);
      signPanel(body,1.08,0.32,x+bx,sy,z+bz,ry+Math.PI,paintSign,512,160,0.16,false);
    }
    // Wall-mounted HK street plaques verified in 33_cochrane_2025_02.jpg (Stanley St) & 41_shelley_church_2025_01.jpg (Shelley St)!
    for(const [wx,wy,wz,rotY,en,zh,nL,nR] of [
      [-6.08, gY(70.5)+4.35, 70.20, Math.PI/2, "Stanley Street",  "士 丹 利 街", "50-74","33-49"],
      [-9.68, gY(-225.2)+3.60,-225.2,Math.PI/2,"Shelley Street",  "些 利 街",    "14-20","15-29"],
    ]){
      signPanel(body,0.96,0.28,wx,wy,wz,rotY,(c,w,h)=>{
        c.fillStyle="#f4f2eb";c.fillRect(0,0,w,h);c.strokeStyle="#181b1e";c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);
        c.fillStyle="#14171a";c.textAlign="center";c.textBaseline="middle";
        c.font="700 36px system-ui,sans-serif";c.fillText(en,w/2,h*0.34);
        c.font="700 42px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText(zh,w/2,h*0.72);
        c.font="700 20px system-ui,sans-serif";c.textAlign="left";c.fillText(nL,16,h*0.74);c.textAlign="right";c.fillText(nR,w-16,h*0.74);
      },420,130,0.12);
    }

    // =======================================================================
    // 6. BLENDER SCULPT #6: 22 HONG KONG STREET LAMP POSTS (mleLampPost)
    // =======================================================================
    const lampSpecs=[
      [ -7.8, 102.0, 0.0], [  7.2,  84.0, 3.14], [ -7.9,  62.0, 0.0],
      [ -7.9,  45.5, 0.0], [ -7.7,  16.5, 0.0],  [ -7.3,  -4.5, 0.0],
      [ -6.8, -23.5, 0.2], [  7.5,  33.0, 3.14], [  7.8,   4.0, 3.14],
      [ 11.2, -39.8, 1.95],[-24.0, -90.0, 0.5],  [ -9.6,-125.0, 0.0],
      [  0.4,-162.0, 3.14],[ -9.4,-196.0, 0.0],  [  0.6,-230.0, 3.14],
      [-14.0,-260.2, 1.57], [  8.0,-275.8,-1.57], [ -8.8,-335.0, 0.0],
      [  0.4,-385.0, 3.14],[ 14.0,-443.0, 1.57], [ 12.0,-498.0, 0.0],
      [-24.0,-560.0, 1.57],
    ];
    buildInstanced(body,window.mleLampPost(T),steelSatin,lampSpecs.map(([x,z,ry])=>[x,Math.max(0.35,gY(z)+0.13),z,0,ry,0]));
    for(const [x,z,ry] of lampSpecs){
      const by=Math.max(0.35,gY(z)+0.13);
      bBox(body,lampAmber,x+Math.cos(ry)*1.46,by+6.52,z-Math.sin(ry)*1.46,0.34,0.06,0.20);
      if(flatMap) bBox(ground,kerbGranite,x,0.18,z,0.36,0.36,0.36);
      hk.contact(ground,Lx(x),gY(z)+0.03,Lz(z),0.95,0.95,0.42);
    }

    // =======================================================================
    // 7. BLENDER SCULPT #7: CONDUIT ROAD TERMINUS PORTAL (mleConduitPortal, 19.jpg!)
    // =======================================================================
    {
      const cx=-35.2, cy=conduitBaseY, cz=-558.3;
      const dxDown=-26.6-cx, dzDown=-530.0-cz;
      const pYaw=Math.atan2(-dxDown,-dzDown);
      const pMesh=new T.Mesh(window.mleConduitPortal(T),eavesTan);
      pMesh.position.set(Lx(cx),cy,Lz(cz));
      pMesh.rotation.y=pYaw;
      body.add(pMesh);
      const cg=new T.Group();cg.position.set(Lx(cx),cy,Lz(cz));cg.rotation.y=pYaw;body.add(cg);
      box(cg,polyRoof,0,3.16,0.06,2.42,0.12,1.10);
      box(cg,innerDark,0,2.50,0.26,0.68,0.26,0.03);
      box(cg,arrowGreen,0,2.50,0.28,0.24,0.18,0.02);
      signPanel(cg,0.92,0.62,-1.65,1.65,0.45,0,(c,w,h)=>{
        c.fillStyle="#d8dce0";c.fillRect(0,0,w,h);
        c.strokeStyle="#2a3038";c.lineWidth=4;c.strokeRect(4,4,w-8,h-8);
        c.fillStyle="#182a46";c.fillRect(4,4,w-8,h*0.30);
        c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
        c.font="700 32px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("干 德 道",w/2,h*0.16);
        c.fillStyle="#1a2028";c.font="700 24px system-ui,sans-serif";c.fillText("CONDUIT ROAD",w/2,h*0.48);
        c.font="600 20px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("中環至半山自動扶手電梯系統",w/2,h*0.76);
      },360,240,0.20,true,true);
      for(const gx of [-2.4,-5.4]){
        box(cg,retainStone,gx,1.25,0.4,0.82,2.50,0.82);
        const sph=new T.Mesh(new T.SphereGeometry(0.28,10,8),kerbGranite);
        sph.position.set(gx,2.70,0.4);cg.add(sph);
      }
      box(cg,darkMetal,-3.4,1.60,1.6,0.09,3.20,0.09);
      const magenta=kit.mat(0xb21e5a,.52,.06);
      box(cg,magenta,-3.4,3.05,1.6,0.28,0.48,0.28);
      signPanel(cg,1.28,0.56,-2.85,2.45,1.62,0.12,(c,w,h)=>{
        c.fillStyle="#b21e5a";c.fillRect(0,0,w,h*0.72);
        c.fillStyle="#1458a8";c.fillRect(0,h*0.72,w,h*0.28);
        c.fillStyle="#ffffff";c.textAlign="left";c.textBaseline="middle";
        c.font="700 24px 'Noto Sans TC','PingFang HK',sans-serif";
        c.fillText("荷南美食區 SoHo →",14,h*0.18);
        c.fillText("荷李活道 Hollywood Rd →",14,h*0.44);
        c.fillText("孫中山紀念館 →",14,h*0.64);
        c.font="700 22px 'Noto Sans TC','PingFang HK',sans-serif";
        c.fillText("中環至半山自動扶梯 →",14,h*0.86);
      },420,200,0.24,true,true);
      bBox(ground,kerbGranite,-32.2,gY(-562.2)+0.14,-562.2,11.8,0.24,2.8);
      for(const [px,pz] of [[-30.4,-561.2],[-28.2,-561.2],[-37.8,-561.6]]){
        const py=gY(pz)+0.12;
        bCyl(body,kerbGranite,px,py,pz,px,py+0.92,pz,0.085,10);
        bCyl(body,whiteTile,px,py+0.72,pz,px,py+0.82,pz,0.089,10);
        bCyl(body,darkMetal,px,py+0.88,pz,px,py+0.94,pz,0.088,10);
      }
    }

    // =======================================================================
    // 8. STAINLESS POSTS, PAIRED OVERHEAD CCTV CAMERAS, TWIN SOFFIT DOWNLIGHTS & STEPS
    // =======================================================================
    const pMatsSteel=[], stepMats=[], noseMats=[], soffitMats=[], soffitFrameMats=[], cctvMats=[];
    const pushM=(arr,x,y,z,ry=0,sx=1,sy=1,sz=1,rx=0,rz=0)=>{
      dummy.position.set(Lx(x),y,Lz(z));
      dummy.rotation.order="YXZ";
      dummy.rotation.set(rx,ry,rz);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();
      arr.push(dummy.matrix.clone());
    };
    const commitIM=(parent,geo,m,arr)=>{
      if(!arr.length) return;
      const im=new T.InstancedMesh(geo,m,arr.length);
      arr.forEach((mt,i)=>im.setMatrixAt(i,mt));
      im.instanceMatrix.needsUpdate=true;
      parent.add(im);
    };
    for(const [x0,y0,z0,x1,y1,z1,kind,zone,ref] of viaductSpans){
      if(kind==="cross") continue;
      const dx=x1-x0,dy=y1-y0,dz=z1-z0,horiz=Math.hypot(dx,dz);
      const ux=dx/horiz,uz=dz/horiz,rx=-uz,rz=ux,yaw=Math.atan2(dx,dz);
      const isViaduct=(zone==="central")||ref==="15E"||ref==="Caine"||ref==="19E"||ref==="MJct"||ref==="20E"||ref==="21E"||ref==="RobN"||ref==="RobS";
      const isCentral=(zone==="central");
      if(isViaduct){
        const nP=Math.max(4,Math.round(horiz/1.25));
        for(let i=1;i<nP;i++){
          const t=i/nP,px=x0+dx*t,py=y0+dy*t,pz=z0+dz*t;
          pushM(pMatsSteel,px-rx*1.90,py+0.64,pz-rz*1.90);
          if(isCentral&&kind==="bridge") pushM(pMatsSteel,px+rx*1.90,py+0.64,pz+rz*1.90);
          if(kind!=="bridge") pushM(pMatsSteel,px-rx*0.02,py+0.64,pz-rz*0.02);
        }
        const nSof=Math.max(2,Math.round(horiz/5.4));
        for(let i=1;i<nSof;i++){
          const t=i/nSof, px=x0+dx*t, py=y0+dy*t-0.895, pz=z0+dz*t;
          for(const sOff of [-0.86,0.86]){
            pushM(soffitFrameMats,px+rx*sOff,py,pz+rz*sOff,yaw);
            pushM(soffitMats,px+rx*sOff,py-0.018,pz+rz*sOff,yaw);
          }
        }
      }
      const nCam=Math.max(1,Math.round(horiz/8.5));
      for(let i=1;i<nCam;i++){
        const t=i/nCam, cx=x0+dx*t, cy=y0+dy*t+(isViaduct?2.88:2.76), cz=z0+dz*t;
        if(isViaduct){
          pushM(cctvMats,cx-rx*0.18,cy,cz-rz*0.18,yaw,1,1,1,Math.PI*0.44);
          pushM(cctvMats,cx+rx*0.18,cy,cz+rz*0.18,yaw+Math.PI,1,1,1,Math.PI*0.44);
        }else{
          pushM(cctvMats,cx,cy,cz,yaw,0.85,0.85,0.85,Math.PI*0.44);
        }
      }
      if(kind==="escal"){
        const nSt=Math.max(8,Math.min(28,Math.round(horiz*1.1))), lat=isViaduct?-0.96:0.0;
        for(let i=0;i<nSt;i++){
          const t=(i+0.5)/nSt, sx=x0+dx*t+rx*lat, sy=y0+dy*t+0.24, sz=z0+dz*t+rz*lat;
          pushM(stepMats,sx,sy,sz,yaw);
          pushM(noseMats,sx,sy+0.085,sz,yaw);
        }
      }
    }
    commitIM(body,new T.BoxGeometry(0.036,0.90,0.036),steelSatin,pMatsSteel);
    commitIM(body,new T.BoxGeometry(1.04,0.16,0.42),deckSteel,stepMats);
    commitIM(body,new T.BoxGeometry(1.02,0.025,0.05),yellowSafety,noseMats);
    commitIM(body,new T.BoxGeometry(0.42,0.04,0.42),darkMetal,soffitFrameMats);
    commitIM(body,new T.BoxGeometry(0.32,0.04,0.32),soffitGlow,soffitMats);
    commitIM(roof,new T.CylinderGeometry(0.055,0.068,0.28,8),spineGrey,cctvMats);

    // Yellow cross-hatched keep-clear safety decals at entries/exits
    const hatchTex=hk.canvas(256,128,(c,w,h)=>{
      c.fillStyle="#7e7870";c.fillRect(0,0,w,h);
      c.strokeStyle="#e4b822";c.lineWidth=12;c.strokeRect(8,8,w-16,h-16);
      for(let x=-h;x<w+h;x+=34){
        c.beginPath();c.moveTo(x,8);c.lineTo(x+h-16,h-8);c.stroke();
        c.beginPath();c.moveTo(x+h-16,8);c.lineTo(x,h-8);c.stroke();
      }
    });
    const hatchMat=new T.MeshStandardMaterial({map:hatchTex,roughness:0.84,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
    const yQrc=spanByRef["QRC"][4], yWell=spanByRef["Well"][4], yLynd0=spanByRef["Lynd"][1], yLynd1=spanByRef["Lynd"][4];
    for(const [ex,ey,ez,ry,sw,sd,onSlope] of [
      [  0.0, yQrc+0.055,  106.8, 0,    4.6, 3.8, false],
      [ -0.9, yQrc+0.055,  103.4, 0,    2.4, 1.8, false],
      [ -0.2, yWell+0.055,  38.6, 0,    3.3, 1.8, false],
      [ -0.2, yLynd0+0.055,-31.4, 0,    3.3, 1.8, false],
      [-11.8, yLynd1+0.055,-44.4, 0.65, 3.3, 1.8, false],
      [ -3.8, 0.0,        -105.0, 0,    2.6, 1.8, true ],
      [ -4.9, 0.0,        -144.2, 0,    2.8, 2.1, true ],
      [ -5.1, 0.0,        -165.0, 0,    2.6, 1.9, true ],
      [ -6.5, 0.0,        -226.4, 0,    2.6, 1.8, true ],
      [ -6.7, 0.0,        -232.0, 0,    2.6, 1.8, true ],
      [ -1.5, 0.0,        -409.5, 0,    2.6, 1.9, true ],
      [-35.5, conduitBaseY+0.05, -559.8, 0.28, 2.8, 2.2, !flatMap],
    ]){
      const m=new T.Mesh(new T.PlaneGeometry(sw,sd),hatchMat);
      const yPos=onSlope?(gY(ez)+0.12):ey;
      const slopeTilt=(onSlope&&!flatMap)?Math.atan2(gY(ez-sd*0.5)-gY(ez+sd*0.5),sd):0;
      m.rotation.order="YXZ";m.rotation.set(-Math.PI/2+slopeTilt,ry,0);
      m.position.set(Lx(ex),yPos,Lz(ez));body.add(m);
    }

    // Rounded overhead directional lightboxes (Green UP Arrow / Red NO-ENTRY Circle)
    const ledUpTex=hk.canvas(256,128,(c,w,h)=>{
      c.fillStyle="#787e84";c.fillRect(0,0,w,h);
      c.fillStyle="#181c20";c.beginPath();c.roundRect(10,10,w-20,h-20,22);c.fill();
      c.fillStyle="#22ee68";
      c.beginPath();c.moveTo(w*0.5,24);c.lineTo(w*0.72,62);c.lineTo(w*0.58,62);c.lineTo(w*0.58,104);
      c.lineTo(w*0.42,104);c.lineTo(w*0.42,62);c.lineTo(w*0.28,62);c.closePath();c.fill();
    });
    ledUpTex.colorSpace=T.SRGBColorSpace;
    const ledUpMat=new T.MeshStandardMaterial({map:ledUpTex,roughness:0.30,metalness:0.12,emissive:0xffffff,emissiveMap:ledUpTex,emissiveIntensity:0.85,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
    const ledStopTex=hk.canvas(256,128,(c,w,h)=>{
      c.fillStyle="#787e84";c.fillRect(0,0,w,h);
      c.fillStyle="#181c20";c.beginPath();c.roundRect(10,10,w-20,h-20,22);c.fill();
      c.fillStyle="#f02428";c.beginPath();c.arc(w*0.5,h*0.5,40,0,Math.PI*2);c.fill();
      c.fillStyle="#ffffff";c.fillRect(w*0.5-28,h*0.5-9,56,18);
    });
    ledStopTex.colorSpace=T.SRGBColorSpace;
    const ledStopMat=new T.MeshStandardMaterial({map:ledStopTex,roughness:0.30,metalness:0.12,emissive:0xffffff,emissiveMap:ledStopTex,emissiveIntensity:0.85,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
    function addLedBox(x,y,z,rotY){
      const g=new T.Group();g.position.set(Lx(x),y,Lz(z));g.rotation.y=rotY;body.add(g);
      box(g,steelSatin,0,0,0,0.92,0.46,0.16);
      const front=new T.Mesh(new T.PlaneGeometry(0.86,0.40),ledUpMat);front.position.set(0,0,0.084);g.add(front);
      const back=new T.Mesh(new T.PlaneGeometry(0.86,0.40),ledStopMat);back.position.set(0,0,-0.084);back.rotation.y=Math.PI;g.add(back);
      tube(g,steelSatin,-0.30,0.48,0,0.018,0.52,0.018,6);
      tube(g,steelSatin, 0.30,0.48,0,0.018,0.52,0.018,6);
    }
    addLedBox( -0.85, yQrc+2.20,               106.8, 0);
    addLedBox( -0.95, deckYMain(82.0)+2.16,     82.0, 0);
    addLedBox( -0.95, yWell+2.18,               37.5, 0);
    addLedBox( -0.95, deckYMain(8.0)+2.16,       8.0, 0);
    addLedBox( -0.95, deckYMain(-18.0)+2.16,   -18.0, 0);
    addLedBox(-12.6,  yLynd1+2.18,             -45.2, 0.65);
    addLedBox( -3.8,  spanByRef["8E/9E"][1]+2.08,-105.0, 0);
    addLedBox( -4.9,  spanByRef["11E"][1]+2.08,-146.2, 0);
    addLedBox( -5.1,  spanByRef["12E"][1]+2.06,-167.8, 0);
    addLedBox( -6.2,  spanByRef["13E"][1]+2.06,-205.5, 0);
    addLedBox( -6.7,  spanByRef["14E"][1]+2.06,-233.2, 0);
    addLedBox( -6.0,  spanByRef["16E"][1]+2.06,-302.5, 0);
    addLedBox( -0.7,  spanByRef["19E"][1]+2.06,-413.0,-0.5);
    addLedBox(-19.6,  spanByRef["RobS"][4]+2.06,-506.2,0.28);

    // Amber dot-matrix LED direction & schedule boards (23-28.jpg!)
    const dotMatrixTex=hk.canvas(512,128,(c,w,h)=>{
      c.fillStyle="#14181e";c.fillRect(0,0,w,h);
      c.strokeStyle="#6a7078";c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#222018";
      for(let y=16;y<h-16;y+=6) for(let x=16;x<w-16;x+=6) c.fillRect(x,y,3,3);
      c.fillStyle="#ffae24";c.textAlign="center";c.textBaseline="middle";
      c.font="700 22px monospace";c.fillText("DOWNHILL 06:00-10:00  |  UPHILL 10:00-24:00",w/2,h*0.34);
      c.font="700 26px 'Noto Sans TC','PingFang HK',monospace";c.fillText("自動扶梯方向：上午下行 · 10:00起上行 ↑",w/2,h*0.72);
    });
    dotMatrixTex.colorSpace=T.SRGBColorSpace;
    const dotMatrixMat=new T.MeshStandardMaterial({map:dotMatrixTex,roughness:0.32,metalness:0.15,emissive:0xffb838,emissiveMap:dotMatrixTex,emissiveIntensity:0.95,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
    function addDotMatrixBoard(x,y,z,rotY){
      const g=new T.Group();g.position.set(Lx(x),y,Lz(z));g.rotation.y=rotY;body.add(g);
      box(g,steelSatin,0,0,0,1.52,0.38,0.14);
      const p1=new T.Mesh(new T.PlaneGeometry(1.44,0.32),dotMatrixMat);p1.position.set(0,0,0.074);g.add(p1);
      const p2=new T.Mesh(new T.PlaneGeometry(1.44,0.32),dotMatrixMat);p2.position.set(0,0,-0.074);p2.rotation.y=Math.PI;g.add(p2);
      tube(g,steelSatin,-0.56,0.44,0,0.016,0.50,0.016,6);
      tube(g,steelSatin, 0.56,0.44,0,0.016,0.50,0.016,6);
    }
    addDotMatrixBoard( 0.0, deckYMain(92.0)+2.32,  92.0, 0);
    addDotMatrixBoard( 0.0, deckYMain(24.0)+2.32,  24.0, 0);
    addDotMatrixBoard( 0.0, deckYMain(-2.0)+2.32,  -2.0, 0);
    addDotMatrixBoard(-22.0,spanByRef["7T"][1]+(spanByRef["7T"][4]-spanByRef["7T"][1])*0.5+2.30,-61.0,0.56);
    addDotMatrixBoard(-5.3, spanByRef["12E"][1]+2.22,-176.0, 0);
    addDotMatrixBoard(-6.9, spanByRef["14E"][1]+2.22,-242.0, 0);

    // Flush column-mounted cream bilingual escalator usage rules plaques (03/08.jpg!)
    const rulesTex=hk.canvas(256,340,(c,w,h)=>{
      c.fillStyle="#ebeae2";c.fillRect(0,0,w,h);
      c.strokeStyle="#2c4a3a";c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#2c4a3a";c.fillRect(8,8,w-16,58);
      c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
      c.font="700 22px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("自動扶梯使用守則",w/2,26);
      c.font="700 14px system-ui,sans-serif";c.fillText("GUIDELINES FOR USE",w/2,50);
      for(let i=0;i<6;i++){
        c.fillStyle=i%2?"#2e5440":"#1a2024";c.fillRect(22,84+i*38,24,24);
        c.fillStyle="#2a3034";c.fillRect(58,88+i*38,w-80,7);c.fillRect(58,100+i*38,w-105,5);
      }
    });
    rulesTex.colorSpace=T.SRGBColorSpace;
    const rulesMat=new T.MeshStandardMaterial({map:rulesTex,roughness:0.46,metalness:0.06,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
    for(const [rx,ry,rz,rotY] of [
      [ 2.24, yQrc+1.22,               107.0,-Math.PI/2],
      [-3.60, spanByRef["11E"][1]+1.42,-145.32, 0.0],
      [-6.20, spanByRef["11E"][1]+1.42,-145.32, 0.0],
      [-3.80, spanByRef["12E"][1]+1.42,-166.90, 0.0],
      [-5.40, spanByRef["14E"][1]+1.42,-232.50, 0.0],
    ]){
      const m=new T.Mesh(new T.PlaneGeometry(0.48,0.68),rulesMat);
      m.position.set(Lx(rx),ry,Lz(rz));m.rotation.y=rotY;body.add(m);
    }

    // Verified overhead system title headers & hanging safety signs (10/29/37!)
    bBox(body,canopyEaves,0.4,yQrc+2.34,110.50,3.88,0.62,0.10);
    signPanel(body,3.8,0.56,0.4,yQrc+2.34,110.58,0,(c,w,h)=>{
      c.fillStyle="#24384e";c.fillRect(0,0,w,h);c.fillStyle="#c83044";c.fillRect(0,h-14,w,14);
      c.fillStyle="#f7f6f0";c.textAlign="center";c.textBaseline="middle";
      c.font="700 44px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("中環至半山自動扶手電梯系統",w/2,h*0.36);
      c.font="700 28px system-ui,sans-serif";c.fillText("CENTRAL – MID-LEVELS ESCALATOR · 100QRC",w/2,h*0.72);
    },680,120,0.28,true);
    signPanel(body,3.55,0.52,0.0,yWell+2.54,47.0,0,(c,w,h)=>{
      c.fillStyle="#24384e";c.fillRect(0,0,w,h);c.fillStyle="#c83044";c.fillRect(0,h-14,w,14);
      c.fillStyle="#f7f6f0";c.textAlign="center";c.textBaseline="middle";
      c.font="700 44px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("中環至半山自動扶手電梯系統",w/2,h*0.36);
      c.font="700 28px system-ui,sans-serif";c.fillText("CENTRAL – MID-LEVELS ESCALATOR",w/2,h*0.72);
    },640,120,0.26,true);
    const paintSafety=(c,w,h)=>{
      c.fillStyle="#f2f3f0";c.fillRect(0,0,w,h);c.strokeStyle="#2c3238";c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#182028";c.textAlign="center";c.textBaseline="middle";
      c.font="700 32px system-ui,sans-serif";c.fillText("STEEP GRADIENT · HOLD THE HANDRAIL",w/2,h*0.35);
      c.font="700 38px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("小心斜路 · 緊握扶手",w/2,h*0.72);
    };
    for(const sz of [76.0, 18.0, -10.5]) signPanel(body,1.55,0.44,0.0,deckYMain(sz)+2.25,sz,0,paintSafety,512,140,0.20,true);
    const yHollyMid=(spanByRef["Holly"][1]+spanByRef["Holly"][4])*0.5;
    signPanel(body,1.8,0.62,-19.2,yHollyMid+2.20,-92.4,0.95,(c,w,h)=>{
      c.fillStyle="#9e2a56";c.fillRect(0,0,w,h);c.strokeStyle="#fff";c.lineWidth=3;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
      c.font="700 34px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("荷李活道 · 蘇豪區 · 大館",w/2,h*0.35);
      c.font="600 24px system-ui,sans-serif";c.fillText("Hollywood Rd · SoHo · Tai Kwun",w/2,h*0.72);
    },480,160,0.28,true);
    const yRobMid=(spanByRef["RobS"][1]+spanByRef["RobS"][4])*0.5;
    signPanel(body,1.8,0.62,-3.0,yRobMid+2.20,-506.4,1.50,(c,w,h)=>{
      c.fillStyle="#9e2a56";c.fillRect(0,0,w,h);c.strokeStyle="#fff";c.lineWidth=3;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
      c.font="700 34px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("↑ 干德道  Conduit Road",w/2,h*0.36);
      c.font="600 24px system-ui,sans-serif";c.fillText("羅便臣道  Robinson Road ↓",w/2,h*0.74);
    },480,160,0.28,true);

    // =======================================================================
    // 9. MTR FARE SAVER KIOSK, FINGERPOSTS & ROBINSON RD HANGING BASKETS
    // =======================================================================
    const shrubCardGeo=buildShrubCardGeo(), shrubMats=[];
    {
      const yLyndMid=(yLynd0+yLynd1)*0.5;
      const kg=new T.Group();kg.position.set(Lx(-4.35),yLyndMid+0.02,Lz(-37.15));kg.rotation.y=0.72;body.add(kg);
      box(kg,steelSatin,0,0.94,0,0.58,1.88,0.26);box(kg,darkMetal,0,1.72,0.01,0.58,0.34,0.27);
      box(kg,yellowSafety,-0.30,0.94,0.02,0.05,1.86,0.24);box(kg,yellowSafety,0.30,0.94,0.02,0.05,1.86,0.24);
      box(kg,darkMetal,0,0.72,0.20,0.38,0.28,0.24);
      const pad=new T.Mesh(new T.BoxGeometry(0.24,0.05,0.18),yellowSafety);pad.position.set(0,0.88,0.22);pad.rotation.x=0.35;kg.add(pad);
      signPanel(kg,0.52,1.76,0,0.98,0.165,0,(c,w,h)=>{
        c.fillStyle="#d8dce0";c.fillRect(0,0,w,h);c.fillStyle="#182a46";c.fillRect(0,0,w,h*0.18);
        c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
        c.font="700 42px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("港鐵特惠站",w/2,h*0.075);
        c.font="700 28px system-ui,sans-serif";c.fillText("MTR Fare Saver",w/2,h*0.142);
        c.fillStyle="#1e88d8";c.fillRect(24,h*0.23,w-48,h*0.26);
        c.fillStyle="#ffffff";c.font="700 54px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("拍一拍",w/2,h*0.32);
        c.font="700 48px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("即慳 $2",w/2,h*0.42);
        c.fillStyle="#ffffff";c.fillRect(24,h*0.54,w-48,h*0.20);
        c.fillStyle="#222";c.font="600 20px system-ui,sans-serif";c.fillText("Tap Adult Octopus Card",w/2,h*0.60);
        c.fillStyle="#d82028";c.font="700 44px system-ui,sans-serif";c.fillText("↓",w/2,h*0.68);
      },256,768,0.34,false,true);
      signPanel(body,1.38,0.72,-7.6,yLyndMid+2.18,-40.2,0.68,(c,w,h)=>{
        c.fillStyle="#9e2a56";c.fillRect(0,0,w,h);c.strokeStyle="#ffffff";c.lineWidth=3;c.strokeRect(4,4,w-8,h-8);
        c.fillStyle="#ffffff";c.textAlign="left";c.textBaseline="middle";
        const rows=[["← 孫中山紀念館","Dr Sun Yat-sen Museum"],["← 半山","Mid-Levels"],["← 荷南美食區","SoHo"],["← 荷李活道 (古董街)","Hollywood Rd (Antique St)"]];
        rows.forEach(([zh,en],i)=>{
          const ry=h*(0.14+i*0.24);
          if(i>0){c.fillStyle="rgba(255,255,255,0.35)";c.fillRect(10,ry-h*0.12,w-20,2);}
          c.fillStyle="#ffffff";c.font="700 26px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText(zh,18,ry-10);
          c.font="600 20px system-ui,sans-serif";c.fillText(en,46,ry+15);
        });
      },420,240,0.28,true);
      bCyl(body,steelSatin,-7.9,yLyndMid+2.54,-39.9,-7.9,yLyndMid+3.05,-39.9,0.018,6);
      bCyl(body,steelSatin,-7.3,yLyndMid+2.54,-40.5,-7.3,yLyndMid+3.05,-40.5,0.018,6);
    }
    const terraPot=kit.mat(0x9a5436,.84,.02);hk.weathered(terraPot,0.4,1.2);
    {
      const rS=spanByRef["RobS"];
      for(const t of [0.18,0.38,0.58,0.78]){
        const bx=rS[0]+(rS[3]-rS[0])*t, by=rS[1]+(rS[4]-rS[1])*t+2.10, bz=rS[2]+(rS[5]-rS[2])*t;
        for(const side of [-1,1]){
          const pz=bz+side*1.62;
          bCyl(body,steelSatin,bx,by+0.06,pz,bx,by+0.38,pz,0.011,6);
          bCyl(body,terraPot,bx,by-0.12,pz,bx,by+0.04,pz,0.14,8);
          pushM(shrubMats,bx,by+0.02,pz,t*4,0.38,0.32,0.38);
        }
      }
    }
    // Pedestrian magenta/blue fingerposts at Lyndhurst & Elgin/Shelley Church corner (41_shelley_church_2025_01.jpg!)
    const magenta=kit.mat(0xb21e5a,.52,.06);
    for(const [fx,fz,rot,l1,l2,l3] of [
      [-0.8,-32.0,0.25,"← 大館 (中區警署建築群)","Tai Kwun","← 荷南美食區  SoHo"],
      [-9.2,-225.4,0.05,"← 孫中山紀念館","Dr Sun Yat-sen Museum","← 荷李活道  Hollywood Rd"],
    ]){
      const fy=gY(fz)+0.14;
      bCyl(body,darkMetal,fx,fy,fz,fx,fy+3.15,fz,0.055,10);
      bBox(body,magenta,fx,fy+2.95,fz,0.28,0.48,0.28);
      signPanel(body,1.18,0.24,fx+0.42,fy+2.58,fz+0.02,rot,(c,w,h)=>{
        c.fillStyle="#b21e5a";c.fillRect(0,0,w,h);c.fillStyle="#ffffff";c.textAlign="left";c.textBaseline="middle";
        c.font="700 28px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText(l1,16,h*0.36);
        c.font="600 20px system-ui,sans-serif";c.fillText(l2,46,h*0.74);
      },420,96,0.22,true);
      signPanel(body,1.10,0.24,fx+0.38,fy+2.26,fz+0.02,rot,(c,w,h)=>{
        c.fillStyle="#18529a";c.fillRect(0,0,w,h);c.fillStyle="#ffffff";c.textAlign="left";c.textBaseline="middle";
        c.font="700 30px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText(l3,18,h*0.52);
      },420,96,0.22,true);
    }

    // =======================================================================
    // 10. PHOTO-VERIFIED SHOPS & ARCHITECTURAL FEATURES + BLANK SIGNS (VIEWER-ONLY neighbour walls; atlas map uses central-west OSM blocks!)
    // =======================================================================
    if(!flatMap){
    // 100 QRC (04/06/29.jpg)
    const paint100Qrc=(c,w,h)=>{
      c.fillStyle="#1c252e";c.fillRect(0,0,w,h);c.fillStyle="#52b8d8";c.textAlign="center";c.textBaseline="middle";
      c.font="900 84px system-ui,sans-serif";c.fillText("100QRC",w/2,h*0.52);
    };
    signPanel(body,4.6,0.92,-8.06,gY(96.0)+8.55,100.0,Math.PI/2,paint100Qrc,420,108,0.42);
    signPanel(body,3.2,0.72,-8.08,gY(96.0)+3.25,94.8,Math.PI/2,paint100Qrc,380,96,0.42);

    // Good Spring Company 春回堂藥行 (33_cochrane_2025_02.jpg: teal-silver shutter + transom grille + UNOBSTRUCTED gold sign + high dark canopy ABOVE sign!)
    {
      const yG=gY(66.5);
      bBox(body,fac.shutterTeal,-5.96,yG+1.35,66.6,0.12,2.40,5.60);
      for(let gz=64.0;gz<=69.2;gz+=0.38) bBox(body,darkMetal,-5.94,yG+3.02,gz,0.06,0.88,0.035);
      bBox(body,darkMetal,-5.94,yG+2.62,66.6,0.08,0.06,5.60);
      bBox(body,darkMetal,-5.94,yG+3.44,66.6,0.08,0.06,5.60);
      signPanel(body,5.4,1.02,-5.42,yG+4.18,66.6,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#5a2016";c.fillRect(0,0,w,h);c.strokeStyle="#d6ad52";c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);
        c.fillStyle="#e6be58";c.textAlign="center";c.textBaseline="middle";
        c.font="700 72px 'Noto Serif TC','Songti TC',serif";c.fillText("行 藥 堂 回 春",w/2,h*0.40);
        c.font="italic 600 24px Georgia,serif";c.fillText("Good Spring Company Limited",w/2,h*0.80);
      },512,130,0.26);
      // High sloped dark-plum weathered cloth canopy with side valances & steel struts strictly ABOVE signboard (33_cochrane_2025_02.jpg!)
      const plumAwning=kit.mat(0x4b2a34,.84,.04);hk.weathered(plumAwning,0.5,1.6);
      spanBox(body,plumAwning,-6.18,yG+5.02,66.6,-4.82,yG+4.74,66.6,6.1,0.07);
      bBox(body,plumAwning,-4.84,yG+4.64,66.6,0.05,0.22,6.1); // Hanging cloth front valance
      for(const sz of [63.8,66.6,69.4]) spanBox(body,darkMetal,-6.18,yG+4.52,sz,-4.94,yG+4.74,sz,0.045,0.045);
      // Adjacent small shop #54-62: half-pulled silver corrugated roller shutter + blank dark fascia
      bBox(body,fac.shutterSilver,-5.96,yG+2.20,58.6,0.10,1.50,4.80);
      addBlankFascia(5.4,0.82,-5.82,yG+4.05,58.6,Math.PI/2,"#2a323c","#b8a068");
    }

    // Cochrane Bldg 閣麟大廈 — brightly stocked 7-Eleven orange corner + King's Tailor dark shutter + 1F display bays + ramped tile planter (33_cochrane_2025_02.jpg!)
    const paint711=(c,w,h)=>{
      c.fillStyle="#ffffff";c.fillRect(0,0,w,h);
      c.fillStyle="#f07820";c.fillRect(0,0,w,h*0.26);
      c.fillStyle="#008250";c.fillRect(0,h*0.36,w,h*0.28);
      c.fillStyle="#d82028";c.fillRect(0,h*0.74,w,h*0.26);
      c.fillStyle="#ffffff";c.fillRect(w*0.38,4,w*0.24,h-8);
      c.fillStyle="#d82028";c.textAlign="center";c.textBaseline="middle";c.font="900 72px system-ui,sans-serif";c.fillText("7",w/2,h*0.36);
      c.fillStyle="#008250";c.font="800 22px system-ui,sans-serif";c.fillText("ELEVEN",w/2,h*0.78);
    };
    // Densely packed, warm-shaded HK 7-Eleven convenience store interior (fine multi-tier shelving + chiller + shelf shadows, ZERO pure-white backdrop or giant flat squares!)
    const paint711Int=(c,w,h)=>{
      const rng=hk.rng(7112025);
      const bg=c.createLinearGradient(0,0,0,h);
      bg.addColorStop(0,"#2a241e");bg.addColorStop(0.24,"#5c544a");bg.addColorStop(0.74,"#463e36");bg.addColorStop(1,"#241f1b");
      c.fillStyle=bg;c.fillRect(0,0,w,h);
      // Warm recessed fluorescent ceiling strips & soft downward wash
      for(const lx of [0.18,0.50,0.82]){
        const glow=c.createRadialGradient(w*lx,24,4,w*lx,52,96);
        glow.addColorStop(0,"rgba(255,240,204,0.55)");glow.addColorStop(1,"rgba(255,220,160,0)");
        c.fillStyle=glow;c.fillRect(w*lx-96,0,192,h*0.52);
        c.fillStyle="#f6ebd2";c.fillRect(w*lx-44,12,88,9);
      }
      // Left & center convenience gondola aisles (5 fine densely packed tiers with cast underside shadows)
      const packPal=["#8c3832","#466882","#567858","#b88a42","#7a5648","#c8beaa","#384654","#a85834","#6c645a","#4e6668"];
      for(let r=0;r<5;r++){
        const sy=h*0.22+r*34;
        c.fillStyle="rgba(16,14,12,0.55)";c.fillRect(14,sy+24,w*0.64,7);
        c.fillStyle="#8a8278";c.fillRect(14,sy+21,w*0.64,4);
        for(let x=18;x<w*0.64+8;){
          const iw=6+Math.floor(rng()*9), ih=11+Math.floor(rng()*11);
          c.fillStyle=packPal[Math.floor(rng()*packPal.length)];
          c.fillRect(x,sy+21-ih,iw,ih);
          c.fillStyle="rgba(255,248,232,0.22)";c.fillRect(x+1,sy+21-ih+2,Math.max(2,iw-3),3);
          x+=iw+1+(rng()<0.25?2:0);
        }
      }
      // Right chilled drinks fridge cabinet (shaded interior + 5 tight bottle rows + dark fridge door mullions)
      c.fillStyle="#242c34";c.fillRect(w*0.68,h*0.18,w*0.30,h*0.70);
      for(let r=0;r<5;r++){
        const sy=h*0.22+r*34;
        c.fillStyle="#6c7a86";c.fillRect(w*0.69,sy+21,w*0.28,3);
        for(let x=w*0.695;x<w*0.96;x+=9){
          const bh=12+Math.floor(rng()*8);
          c.fillStyle=packPal[Math.floor(rng()*packPal.length)];
          c.fillRect(x,sy+21-bh,6,bh);
        }
      }
      c.fillStyle="#181c20";c.fillRect(w*0.68,h*0.18,5,h*0.72);c.fillRect(w*0.83,h*0.18,5,h*0.72);
      // Lower counter / magazine rack shadow + subtle exterior sky reflection + dark storefront mullions
      c.fillStyle="#28221e";c.fillRect(0,h*0.84,w,h*0.16);
      const refl=c.createLinearGradient(0,0,w*0.8,h);
      refl.addColorStop(0,"rgba(186,210,228,0.16)");refl.addColorStop(0.5,"rgba(186,210,228,0.03)");refl.addColorStop(1,"rgba(14,16,20,0.24)");
      c.fillStyle=refl;c.fillRect(0,0,w,h);
      c.fillStyle="#20242a";c.fillRect(w*0.33,0,7,h);c.fillRect(w*0.66,0,7,h);
    };
    // Distinct warm dark-wood retail/bistro interior for Cochrane Bldg Stanley St Z+ frontage opposite 100QRC (ZERO repetition with 7-Eleven!)
    const paintCochraneRetailInt=(c,w,h)=>{
      const rng=hk.rng(33042025);
      const bg=c.createLinearGradient(0,0,0,h);
      bg.addColorStop(0,"#181512");bg.addColorStop(0.34,"#3c3024");bg.addColorStop(0.74,"#544434");bg.addColorStop(1,"#201a16");
      c.fillStyle=bg;c.fillRect(0,0,w,h);
      // Warm amber pendant pools along interior bays
      for(const lx of [0.14,0.38,0.62,0.86]){
        const rd=c.createRadialGradient(w*lx,h*0.24,3,w*lx,h*0.32,74);
        rd.addColorStop(0,"rgba(255,214,142,0.68)");rd.addColorStop(1,"rgba(255,176,84,0)");
        c.fillStyle=rd;c.fillRect(w*lx-76,0,152,h*0.66);
        c.fillStyle="#322820";c.fillRect(w*lx-2,0,4,h*0.20);
        c.fillStyle="#e8c884";c.beginPath();c.arc(w*lx,h*0.22,7,0,Math.PI*2);c.fill();
      }
      // Subtle timber vertical battens, recessed display shelving & counter silhouettes
      c.fillStyle="rgba(26,20,16,0.45)";
      for(let x=14;x<w-14;x+=18) c.fillRect(x,h*0.18,5,h*0.52);
      for(let r=0;r<3;r++){
        const sy=h*0.34+r*36;
        c.fillStyle="#2c221a";c.fillRect(24,sy+18,w-48,5);
        for(let x=32;x<w-36;x+=14){
          const ih=9+Math.floor(rng()*10);
          c.fillStyle=(x%28===0)?"#8a6a44":"#5c4836";
          c.fillRect(x,sy+18-ih,7,ih);
        }
      }
      c.fillStyle="#2a2018";c.fillRect(0,h*0.74,w,h*0.26);
      c.fillStyle="#6c5238";c.fillRect(16,h*0.72,w-32,7);
      const refl=c.createLinearGradient(0,0,w,h);
      refl.addColorStop(0,"rgba(176,202,220,0.18)");refl.addColorStop(0.55,"rgba(176,202,220,0.03)");refl.addColorStop(1,"rgba(12,14,18,0.28)");
      c.fillStyle=refl;c.fillRect(0,0,w,h);
      c.fillStyle="#1c2026";for(const fx of [0.25,0.50,0.75]) c.fillRect(w*fx,0,7,h);
    };
    {
      const yC=gY(64.0);
      bBox(body,fac.orangeShop,5.68,yC+2.10,70.9,0.22,4.0,0.85); // 7-Eleven signature orange side wall (33!)
      signPanel(body,5.4,3.1,5.72,yC+1.82,68.0,-Math.PI/2,paint711Int,512,280,0.42); // Shaded stocked 7-Eleven interior (33!)
      bBox(body,fac.shutterDark,5.68,yC+1.70,62.3,0.12,3.10,4.60); // King's Tailor dark corrugated roller shutter (33!)
      // Low stepped brown-tile planter wall running along Cochrane Bldg kerb (33_cochrane_2025_02.jpg!)
      bBox(ground,tileTerra,5.15,yC+0.48,62.5,0.58,0.96,15.5);
      bBox(ground,kerbGranite,5.15,yC+0.98,62.5,0.64,0.08,15.6);
      // Distinct warm dark-wood retail/bistro interior on Cochrane Bldg Stanley St Z+ face (04-r8.jpg right foreground!)
      signPanel(body,12.2,3.1,13.0,yC+1.82,71.28,0,paintCochraneRetailInt,512,260,0.38);
      signPanel(body,5.6,0.88,5.64,yC+3.95,68.0,-Math.PI/2,paint711,420,96,0.56);
      signPanel(body,4.8,0.86,5.64,yC+3.95,62.3,-Math.PI/2,(c,w,h)=>{
        c.fillStyle="#1c2228";c.fillRect(0,0,w,h);c.strokeStyle="#c9a24c";c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);
        c.fillStyle="#f0d484";c.textAlign="center";c.textBaseline="middle";
        c.font="italic 700 52px Georgia,serif";c.fillText("King's Tailor",w/2,h*0.52);
      },420,96,0.32);
      addBlankFascia(4.8,0.82,5.64,yC+3.95,56.8,-Math.PI/2,"#224a38","#e2d4a8");
      // 1F framed tailor/shop display panels above 7-Eleven & King's Tailor (blank artistic silhouettes, ZERO invented text!)
      addBlankFascia(4.4,1.65,5.66,yC+5.95,62.3,-Math.PI/2,"#1e232a","#485260");
      addBlankFascia(4.8,1.65,5.66,yC+5.95,68.0,-Math.PI/2,"#262c34","#586472");
      signPanel(body,2.8,0.72,5.66,yC+6.20,67.5,-Math.PI/2,(c,w,h)=>{
        c.fillStyle="#ece8de";c.fillRect(0,0,w,h);c.fillStyle="#24282e";c.textAlign="center";c.textBaseline="middle";
        c.font="700 54px 'Noto Serif TC','PingFang HK',serif";c.fillText("閣 麟 大 廈",w/2,h*0.52);
      },320,96,0.18);
      // Wings Bldg blank individual shop fascias (ZERO invented names)
      const yW=gY(98.0);
      addBlankFascia(5.8,0.82,9.02,yW+4.10,88.2,-Math.PI/2,"#283a34","#d4c496");
      addBlankFascia(5.8,0.82,9.02,yW+4.10,95.1,-Math.PI/2,"#682428","#e8d298");
      addBlankFascia(5.6,0.82,9.02,yW+4.10,101.8,-Math.PI/2,"#2c3038","#c8ccd0");
    }

    // 18 Cochrane St (Alice PIZZA verified 36_cochrane_2024_07.jpg) & Jade Centre (翡翠中心, Silk., Tommy Yummy verified 36!)
    {
      const y0=gY(49.5);
      const paintAlice=(c,w,h)=>{
        c.fillStyle="#a87948";c.fillRect(0,0,w,h);c.fillStyle="#8a5e32";for(let x=0;x<w;x+=14)c.fillRect(x,0,4,h);
        c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
        c.font="italic 700 66px Georgia,serif";c.fillText("Alice  PIZZA",w/2,h*0.52);
      };
      signPanel(body,4.75,0.88,-11.0,y0+3.95,47.24,Math.PI,paintAlice,440,110,0.30);
      signPanel(body,4.75,0.88,-8.44,y0+3.95,50.1,Math.PI/2,paintAlice,440,110,0.30);
      signPanel(body,0.72,0.72,-8.43,y0+5.35,47.8,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#669462";c.fillRect(0,0,w,h);c.fillStyle="#f2d67c";c.textAlign="center";c.textBaseline="middle";
        c.font="700 64px system-ui,sans-serif";c.fillText("18",w/2,h/2);
      },128,128,0.12);
      // Blank shop fascias for adjacent Wellington shops (NO invented names)
      addBlankFascia(3.15,0.84,-15.2,y0+3.65,47.24,Math.PI,"#1e2228","#c8ccd0");
      addBlankFascia(2.65,0.84,-18.35,y0+3.65,47.24,Math.PI,"#1a382c","#d8c284");
      addBlankFascia(3.2,0.72,9.8,gY(51.0)+4.05,48.64,Math.PI,"#dedcd4","#262a30");

      const yJ=gY(27.5);
      // Jade Centre stepped granite wall beside lobby arch (36_cochrane_2024_07.jpg!)
      bBox(body,kerbGranite,-11.35,yJ+0.90,24.8,0.72,1.80,1.4);
      signPanel(body,4.1,0.76,-11.00,yJ+4.68,27.8,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#24282e";c.fillRect(0,0,w,h);c.fillStyle="#e8e6e0";c.textAlign="center";c.textBaseline="middle";
        c.font="700 44px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("翡 翠 中 心",w/2,h*0.38);
        c.font="600 24px system-ui,sans-serif";c.fillText("JADE CENTRE",w/2,h*0.76);
      },420,110,0.24);
      // Verified 2024-09 ground shops at Jade Centre: Silk. & Tommy Yummy cleanly proud & centered (ZERO arch/frame clipping!)
      signPanel(body,4.4,0.84,-11.00,yJ+4.42,32.6,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#e8e2d4";c.fillRect(0,0,w,h);c.fillStyle="#284c44";c.textAlign="center";c.textBaseline="middle";
        c.font="italic 700 72px Georgia,serif";c.fillText("Silk.",w/2,h*0.54);
      },320,96,0.28);
      signPanel(body,5.0,0.84,-11.00,yJ+4.42,22.4,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#3a281c";c.fillRect(0,0,w,h);c.fillStyle="#f4d68c";c.textAlign="center";c.textBaseline="middle";
        c.font="700 50px system-ui,sans-serif";c.fillText("Tommy Yummy",w/2,h*0.54);
      },420,96,0.28);
      addBlankFascia(4.8,0.82,-18.2,yJ+4.25,35.96,0,"#7e2024","#e8c876");
    }

    // SER WONG FUN 蛇王芬飯店 (35_cochrane_2024_05.jpg & 2018 photo — ONLY verified text!)
    {
      const y0=gY(4.8);
      signPanel(body,4.15,3.25,-9.06,y0+1.82,4.8,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#2e1e12";c.fillRect(0,0,w,h);
        const grd=c.createLinearGradient(0,0,0,h);
        grd.addColorStop(0,"#5a3b20");grd.addColorStop(0.5,"#c88a42");grd.addColorStop(1,"#3a2414");
        c.fillStyle=grd;c.fillRect(24,24,w-48,h-48);
        c.fillStyle="#2a190e";
        c.fillRect(0,0,w,26);c.fillRect(0,h-26,w,26);c.fillRect(0,0,26,h);c.fillRect(w-26,0,26,h);
        c.fillRect(w*0.36,0,18,h);c.fillRect(w*0.72,0,18,h);c.fillRect(0,h*0.56,w,16);
        c.fillStyle="#ffe49e";
        for(const lx of [0.18,0.54,0.86]){c.beginPath();c.arc(w*lx,h*0.20,16,0,Math.PI*2);c.fill();}
      },512,384,0.44);
      signPanel(body,4.35,0.88,-8.88,y0+3.55,4.8,Math.PI/2,(c,w,h)=>{
        c.fillStyle="#24150d";c.fillRect(0,0,w,h);c.strokeStyle="#c99e42";c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);
        c.fillStyle="#e2ba52";c.textAlign="center";c.textBaseline="middle";
        c.font="700 84px 'Noto Serif TC','Songti TC',serif";c.fillText("店 飯 芬 王 蛇",w/2,h*0.52);
      },640,140,0.28);
      for(const lz of [3.2,4.0,4.8,5.6,6.4]){
        const lan=new T.Mesh(new T.SphereGeometry(0.16,8,6),lanternGlow);
        lan.scale.set(1,1.15,1);lan.position.set(Lx(-8.60),y0+2.92,Lz(lz));body.add(lan);
      }
      const sx=-7.45,sy=y0+5.75,sz=5.2;
      bBox(body,steelSatin,-8.35,sy+0.88,sz,1.8,0.04,0.04);
      bBox(body,steelSatin,-8.35,sy-0.88,sz,1.8,0.04,0.04);
      bBox(body,whiteTile,sx,sy,sz,2.05,1.82,0.14);
      const paintSWF=(c,w,h)=>{
        c.fillStyle="#f4f6f2";c.fillRect(0,0,w,h);c.strokeStyle="#1d6e42";c.lineWidth=14;c.strokeRect(10,10,w-20,h-20);
        c.textAlign="center";c.textBaseline="middle";
        c.fillStyle="#c82026";c.font="700 104px 'Noto Serif TC','PingFang HK',serif";c.fillText("蛇王芬",w/2,h*0.38);
        c.fillStyle="#18663a";c.font="700 42px system-ui,sans-serif";c.fillText("SER WONG FUN",w/2,h*0.76);
      };
      signPanel(body,2.02,1.78,sx,sy,sz+0.085,0,paintSWF,384,340,0.34);
      signPanel(body,2.02,1.78,sx,sy,sz-0.085,Math.PI,paintSWF,384,340,0.34);
      // Corrugated dark shutter & blank fascias on neighbouring Cochrane walk-ups (#26, #28, #36, #38)
      bBox(body,fac.shutterSilver,-9.16,gY(9.6)+1.70,9.6,0.10,3.10,3.60);
      addBlankFascia(3.8,0.78,-9.12,gY(14.2)+3.90,14.2,Math.PI/2,"#2e221a","#d4a852");
      addBlankFascia(3.8,0.78,-9.02,gY(9.6)+3.90,9.6,Math.PI/2,"#222c38","#c8d0d8");
      addBlankFascia(4.4,0.78,-7.52,gY(-9.0)+3.90,-9.0,Math.PI/2,"#244638","#dce2c8");
      addBlankFascia(4.2,0.78,-7.32,gY(-14.2)+3.90,-14.2,Math.PI/2,"#5a2024","#e8cc88");
    }

    // LUSH / LUSH SPA, Cheung Hing 7-Eleven, LINLEE (42_lyndhurst_2025_02.jpg!)
    {
      const y0=gY(-21.0);
      // LUSH moody dark wooden/charcoal interior behind dark tinted reflective glass (42_lyndhurst_2025_02.jpg!)
      const paintLushInt=(c,w,h)=>{
        const rng=hk.rng(422025);
        const bg=c.createLinearGradient(0,0,0,h);
        bg.addColorStop(0,"#101010");bg.addColorStop(0.38,"#1e1a16");bg.addColorStop(0.78,"#28211a");bg.addColorStop(1,"#12100e");
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        // Subtle warm ceiling track spotlights casting narrow dim warm cones on dark timber displays
        for(const lx of [0.18,0.42,0.66,0.86]){
          const rd=c.createRadialGradient(w*lx,h*0.16,2,w*lx,h*0.36,64);
          rd.addColorStop(0,"rgba(255,222,158,0.34)");rd.addColorStop(1,"rgba(255,180,90,0)");
          c.fillStyle=rd;c.fillRect(w*lx-66,0,132,h*0.72);
        }
        const mutePal=["#584638","#6c5844","#465248","#7a5e44","#5a4a52","#726a5c","#3e3630"];
        for(let row=0;row<4;row++){
          const sy=h*0.24+row*40;
          c.fillStyle="rgba(8,8,8,0.65)";c.fillRect(16,sy+24,w-32,6);
          c.fillStyle="#3a2c20";c.fillRect(16,sy+20,w-32,5);
          for(let x=22;x<w-28;){
            const iw=7+Math.floor(rng()*10), ih=10+Math.floor(rng()*11);
            c.fillStyle=mutePal[Math.floor(rng()*mutePal.length)];
            c.fillRect(x,sy+20-ih,iw,ih);
            x+=iw+3;
          }
        }
        c.fillStyle="#161412";c.fillRect(0,h*0.80,w,h*0.20);
        c.fillStyle="#101216";c.fillRect(w*0.33,0,10,h);c.fillRect(w*0.66,0,10,h);
      };
      signPanel(body,6.2,3.4,-6.88,y0+1.95,-21.0,Math.PI/2,paintLushInt,480,260,0.12);
      signPanel(body,10.2,3.4,-13.2,y0+1.95,-25.00,Math.PI,paintLushInt,512,260,0.12);
      const paintLush=(c,w,h)=>{c.fillStyle="#1d2024";c.fillRect(0,0,w,h);c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";c.font="800 84px system-ui,sans-serif";c.fillText("L U S H",w/2,h*0.52);};
      signPanel(body,4.6,1.05,-6.82,y0+4.55,-21.0,Math.PI/2,paintLush,420,110,0.40);
      signPanel(body,4.8,1.05,-13.2,y0+4.55,-25.08,Math.PI,paintLush,420,110,0.40);
      bBox(body,darkMetal,-6.25,y0+7.8,-24.6,1.35,1.25,0.22);
      const paintSpa=(c,w,h)=>{c.fillStyle="#181b1f";c.fillRect(0,0,w,h);c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";c.font="800 54px system-ui,sans-serif";c.fillText("LUSH",w/2,h*0.36);c.font="700 44px system-ui,sans-serif";c.fillText("SPA",w/2,h*0.72);};
      signPanel(body,1.30,1.20,-6.25,y0+7.8,-24.47,0,paintSpa,256,240,0.36);
      signPanel(body,1.30,1.20,-6.25,y0+7.8,-24.73,Math.PI,paintSpa,256,240,0.36);

      const y7=gY(-21.5);
      signPanel(body,7.6,0.92,4.72,y7+4.04,-25.6,-Math.PI/2,paint711,512,96,0.56);
      signPanel(body,5.2,0.92,8.35,y7+4.04,-30.56,Math.PI,paint711,420,96,0.56);
      signPanel(body,7.8,3.2,4.80,y7+1.82,-25.6,-Math.PI/2,paint711Int,512,280,0.42);
      signPanel(body,5.2,3.1,8.35,y7+1.80,-30.50,Math.PI,paint711Int,420,280,0.42);
      // Red commercial lower-floor banner on blue Cheung Hing Bldg + green street newspaper kiosk (42_lyndhurst_2025_02.jpg!)
      addBlankFascia(5.8,0.96,8.35,y7+15.6,-30.48,Math.PI,"#b82a24","#f2e6cc");
      bBox(ground,awningGreen,3.5,y7+1.15,-31.4,1.9,2.2,1.5);
      bBox(ground,darkMetal,3.5,y7+2.28,-31.4,2.15,0.12,1.75);

      // LYNDHURST CORNER (42_lyndhurst_2025_02.jpg): 2-storey green LINLEE corner + adjacent sage-green shuttered bay + pale-lavender Lyndhurst Bldg above!
      const yL=gY(-41.0);
      // LINLEE recessed silver shutters cleanly PROUD of innerDark reveal on BOTH street faces (Z- & X-) + festive red door trims (42!)
      bBox(body,fac.shutterSilver,5.3,yL+1.65,-45.16,2.85,2.78,0.08);
      bBox(body,fac.shutterSilver,2.64,yL+1.65,-42.4,0.08,2.78,2.65);
      bBox(body,awningRed,3.72,yL+1.85,-45.21,0.18,1.55,0.04);
      bBox(body,awningRed,6.88,yL+1.85,-45.21,0.18,1.55,0.04);
      bBox(body,awningRed,2.59,yL+1.85,-43.8,0.04,1.55,0.18);
      bBox(body,awningRed,2.59,yL+1.85,-41.0,0.04,1.55,0.18);
      // Iconic yellow duck peeking from recessed window niche on LINLEE corner (X- face toward Cochrane!)
      const duckYel=kit.mat(0xf5c828,.42,.04), duckOrng=kit.mat(0xe86c20,.45,.04);
      const duckS=new T.Mesh(new T.SphereGeometry(0.48,10,8),duckYel);duckS.position.set(Lx(2.60),yL+1.90,Lz(-40.8));body.add(duckS);
      const duckH=new T.Mesh(new T.SphereGeometry(0.32,10,8),duckYel);duckH.position.set(Lx(2.60),yL+2.46,Lz(-40.8));body.add(duckH);
      bBox(body,duckOrng,2.26,yL+2.38,-40.8,0.22,0.12,0.24);
      const paintLinlee=(c,w,h)=>{
        c.fillStyle="#5eb348";c.fillRect(0,0,w,h);c.fillStyle="#e9ffdc";c.textAlign="center";c.textBaseline="middle";
        c.font="900 62px system-ui,sans-serif";c.fillText("LINLEE®",w/2,h*0.35);
        c.fillStyle="#ffffff";c.font="700 44px 'Noto Sans TC','PingFang HK',sans-serif";c.fillText("〈手打〉檸檬茶",w/2,h*0.74);
      };
      signPanel(body,4.8,1.25,5.3,yL+4.18,-45.12,Math.PI,paintLinlee,420,128,0.44); // Front Z- facing lyndhurst camera (42!)
      signPanel(body,4.8,1.25,2.68,yL+4.18,-42.4,-Math.PI/2,paintLinlee,420,128,0.44); // Side X- facing Cochrane (42!)
      signPanel(body,4.8,1.25,5.3,yL+4.18,-39.74,0,paintLinlee,420,128,0.44);
      // Adjacent 2-storey sage-green shop rusty dark shutter directly behind Lyndhurst Terrace street sign (42_lyndhurst_2025_02.jpg!)
      bBox(body,fac.shutterDark,10.6,yL+1.70,-45.58,4.20,3.10,0.10);
      // Large clean pale billboard frame mounted on upper pale-lavender side wall above LINLEE (blank subtle graphic, ZERO fake text, 42!)
      bBox(body,frameMetal,5.64,yL+13.8,-42.4,0.14,6.4,4.8);
      addBlankFascia(4.5,6.0,5.54,yL+13.8,-42.4,-Math.PI/2,"#e8e6e0","#cdd1d6");
      // Vertical stack of 4 detailed fan-grille ACs on brackets at the corner of pale-lavender Lyndhurst Bldg (added via addAC below so brackets anchor cleanly to wall!)
      // Blank modern fascias on Lyndhurst Bldg & 34-36 Lyndhurst (ZERO invented text)
      addBlankFascia(7.4,0.92,13.0,yL+4.05,-39.68,0,"#d6d0c2","#524c44");
      const g2=new T.Group();g2.position.set(Lx(-30.4),0,Lz(-37.8));g2.rotation.y=-0.58;body.add(g2);
      signPanel(g2,5.4,0.72,0,gY(-37.0)+3.85,5.12,0,(c,w,h)=>{c.fillStyle="#ebe8e0";c.fillRect(0,0,w,h);c.fillStyle="#2e6844";c.fillRect(0,h-16,w,16);},256,64,0.20,false,true);
    }

    // Blank unlettered projecting HK vertical & horizontal lightboxes along Hero Segment A (Central -> Hollywood Rd ONLY — ZERO upper clutter, ZERO fake names!)
    const blankSigns=[
      [-6.2, gY(60.5)+6.8,  60.5, 1, 0.85, 2.20, "#1c382a","#c9a854","#2e5a44"],
      [ 5.8, gY(61.0)+6.6,  61.0,-1, 1.55, 0.82, "#a82428","#f0e2c0","#c83834"],
      [ 5.8, gY(56.5)+5.8,  56.5,-1, 1.45, 0.78, "#223a52","#d8ccb0","#345878"],
      [-9.5, gY(14.5)+6.4,  14.5, 1, 1.65, 0.86, "#8e2024","#e8cc84","#b43230"],
      [-9.4, gY(9.5)+7.8,    9.5, 1, 0.82, 2.15, "#1c3c56","#d2c298","#2e587a"],
      [-7.9, gY(-9.2)+6.4,  -9.2, 1, 1.55, 0.82, "#1c543a","#e0d096","#2c7452"],
      [-7.7, gY(-14.2)+7.2,-14.2, 1, 0.80, 2.05, "#60242e","#e2c47e","#863442"],
      [ 4.9, gY(-17.0)+6.8,-17.0,-1, 0.82, 2.10, "#243448","#d8c494","#3c526e"],
      [-8.2, gY(-51.5)+6.4,-51.5,-1, 1.50, 0.82, "#b42828","#f2e2c2","#d04238"],
    ];
    for(const bs of blankSigns) addBlankProjectingSign(...bs);
    } // end if(!flatMap) neighbour shop signs

    // Pure geometric architectural mid-bay corridor frames (ZERO invented exhibition text!)
    [
      ["#254b6e","#e8b648", 7],["#6e2a38","#f2e6d0",11],["#2a5a44","#e8d8a8",15],["#3a325c","#f0c46c",19],
    ].forEach(([bg,fg,k])=>{
      const pz=37.7-(k+0.5)*(68.55/23), py=deckYMain(pz)+1.74;
      bBox(body,steelSatin,1.90,py,pz,0.05,1.16,0.82);
      bCyl(body,steelSatin,1.90,py+0.58,pz-0.28,1.90,deckYMain(pz)+2.46,pz-0.28,0.015,6);
      bCyl(body,steelSatin,1.90,py+0.58,pz+0.28,1.90,deckYMain(pz)+2.46,pz+0.28,0.015,6);
      const paintArt=(c,w,h)=>{
        c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle=fg;c.lineWidth=8;c.strokeRect(16,16,w-32,h-32);
        c.fillStyle=fg;c.beginPath();c.arc(w*0.5,h*0.42,w*0.24,Math.PI,0);c.fill();
        c.fillRect(w*0.22,h*0.56,w*0.56,12);c.fillRect(w*0.28,h*0.66,w*0.44,10);c.fillRect(w*0.34,h*0.76,w*0.32,8);
      };
      signPanel(body,0.74,1.08,1.865,py,pz,-Math.PI/2,paintArt,192,256,0.14);
      signPanel(body,0.74,1.08,1.935,py,pz, Math.PI/2,paintArt,192,256,0.14);
    });

    // =======================================================================
    // 11. ARCHITECTURAL CLUTTER FOR HERO CENTRAL -> HOLLYWOOD RD (VIEWER-ONLY neighbour facades!)
    // =======================================================================
    if(!flatMap){
    const acList=[], acDarkList=[], brkList=[], pipeWList=[], pipeDList=[], canopyTinList=[];
    const rngC=hk.rng(202502);
    const rustTinMat=kit.mat(0x6d6860,.74,.44);hk.weathered(rustTinMat,0.6,1.8);
    const pipePvcMat=kit.mat(0xd6d4cc,.62,.04);hk.weathered(pipePvcMat,0.4,1.2);
    // Textured realistic HK AC condenser casing with circular dark fan grille & side vent slats (NO blank white cubes!)
    const makeACMat=(baseHex,seed)=>{
      const tex=hk.canvas(128,128,(c,w,h)=>{
        c.fillStyle=baseHex;c.fillRect(0,0,w,h);
        c.strokeStyle="rgba(60,64,68,0.45)";c.lineWidth=4;c.strokeRect(3,3,w-6,h-6);
        // Dark circular condenser fan grille
        c.fillStyle="#24282c";c.beginPath();c.arc(w*0.40,h*0.52,h*0.33,0,Math.PI*2);c.fill();
        c.strokeStyle="#5c6268";c.lineWidth=3;
        for(let r=10;r<=38;r+=9){c.beginPath();c.arc(w*0.40,h*0.52,r,0,Math.PI*2);c.stroke();}
        // Right-side louvered vent slats & grime top edge
        c.fillStyle="#484e54";
        for(let y=22;y<h-20;y+=10) c.fillRect(w*0.78,y,w*0.16,5);
        c.fillStyle="rgba(42,38,34,0.22)";c.fillRect(0,0,w,12);
      });
      return kit.mat(0xffffff,.62,.24,{map:tex});
    };
    const acUnitMat=makeACMat("#cfd2cc",101);
    const acUnitDarkMat=makeACMat("#a6a49c",202);

    function addAC(x,y,z,dirX,dirZ,ry=0){
      const arr=(rngC()<0.55)?acList:acDarkList;
      const sx=dirX?(0.46+rngC()*0.16):(0.68+rngC()*0.18), sy=0.40+rngC()*0.14, sz=dirZ?(0.46+rngC()*0.16):(0.68+rngC()*0.18);
      pushM(arr,x+dirX*(sx*0.48),y,z+dirZ*(sz*0.48),ry,sx,sy,sz);
      // Twin dark steel L-brackets supporting AC condenser
      pushM(brkList,x+dirX*(sx*0.44),y-sy*0.54,z+dirZ*(sz*0.44)-(dirX?0.22:0),ry,dirX?sx:0.05,0.045,dirZ?sz:0.05);
      pushM(brkList,x+dirX*(sx*0.44),y-sy*0.54,z+dirZ*(sz*0.44)+(dirX?0.22:0),ry,dirX?sx:0.05,0.045,dirZ?sz:0.05);
    }
    function addDrainPipe(x,y0,y1,z,isWhite=true){
      const h=y1-y0;
      if(h<1.2) return;
      pushM(isWhite?pipeWList:pipeDList,x,(y0+y1)*0.5,z,0,0.065,h,0.065);
      for(let py=y0+2.2;py<y1-0.6;py+=3.2) pushM(brkList,x,py,z,0,0.16,0.06,0.16);
    }
    function addTinCanopy(x,y,z,dirX,dirZ,span){
      const depth=0.78+rngC()*0.32;
      if(dirX!==0) pushM(canopyTinList,x+dirX*depth*0.5,y,z,0,depth,0.05,span,0,-dirX*0.26);
      else pushM(canopyTinList,x,y,z+dirZ*depth*0.5,0,span,0.05,depth,dirZ*0.26,0);
    }

    // Hero Segment (Central -> Hollywood Rd ONLY, z >= -105) dense realistic HK ACs, pipes & canopies (33/35/36/42!)
    // Exact 3 AC units on heavy brackets strictly ABOVE Good Spring canopy (33_cochrane_2025_02.jpg!)
    for(const az of [64.4, 66.6, 68.8]) addAC(-6.18,gY(66.5)+5.48,az,1,0);
    for(let fl=1;fl<=4;fl++) for(const az of [55.4,58.8,61.6,65.2,68.4]) if(rngC()<0.82) addAC(-6.18,gY(62.0)+fl*3.4+1.35,az,1,0);
    for(let fl=1;fl<=3;fl++) for(const az of [55.2,58.6,62.4,66.2,69.6]) if(rngC()<0.80) addAC(5.78,gY(64.0)+fl*3.4+1.35,az,-1,0);
    // 3 ACs tucked under viaduct beam above Cochrane Bldg 7-Eleven/King's Tailor (33_cochrane_2025_02.jpg!)
    for(const az of [63.4, 65.8, 68.2]) addAC(5.78,gY(64.0)+7.65,az,-1,0);
    for(let fl=1;fl<=4;fl++) for(const az of [-15.2,-12.6,-9.8,-7.2,-3.8,0.2,3.8,6.2,9.4,11.0,14.2,15.6]) addAC((az<-6?-7.85:(az<7.4?-9.18:-9.45)),gY(az)+fl*3.15+1.45,az,1,0);
    for(let fl=1;fl<=3;fl++) for(const az of [-28.5,-24.6,-20.2,-15.8,-13.6]) addAC(4.88,gY(-21.5)+fl*3.3+1.40,az,-1,0);
    for(let k=0;k<4;k++) addAC(6.65,gY(-41.0)+6.2+k*1.12,-45.42,0,-1); // Corner stack of 4 fan-grille ACs on brackets (42_lyndhurst_2025_02.jpg!)
    for(let fl=1;fl<=5;fl++) for(const ax of [7.8,10.4,13.4,16.2]) if(rngC()<0.82) addAC(ax,gY(-41.0)+6.6+fl*3.4,-45.42,0,-1); // Pale-lavender Lyndhurst Bldg Z- ACs (42!)
    for(let fl=0;fl<=5;fl++) for(const ax of [9.0,12.2,15.6]) if(rngC()<0.78) addAC(ax,gY(-41.0)+6.6+fl*3.4,-52.22,0,-1); // Lyndhurst rear wing 223° SW Z- ACs!
    for(let fl=0;fl<=5;fl++) for(const az of [-50.6,-47.4]) if(rngC()<0.72) addAC(7.78,gY(-41.0)+6.6+fl*3.4,az,-1,0); // Lyndhurst rear wing X- ACs!
    for(let fl=1;fl<=3;fl++) for(const [i,ax] of [-7.1,-3.5,-0.9].entries()) if((fl+i)%3!==0) addAC(ax+(fl%2?0.35:0),gY(-51.5)+fl*3.4+1.38,-54.52,0,-1); // Red-brick podium 223° SW Z- ACs!
    for(let fl=1;fl<=3;fl++) for(const az of [-52.8,-50.2]) if(rngC()<0.75) addAC(0.22,gY(-51.5)+fl*3.4+1.35,az,1,0); // Red-brick podium X+ ACs!
    for(let fl=1;fl<=5;fl++) for(const ax of [7.8,10.6,13.6,16.2]) if(rngC()<0.72) addAC(ax,gY(-41.0)+6.6+fl*3.4,-39.78,0,1);
    for(let fl=1;fl<=4;fl++) for(const ax of [-18.4,-14.8,-11.2]) addAC(ax,gY(49.5)+fl*3.1+1.35,47.38,0,-1);
    for(let fl=1;fl<=3;fl++) for(const ax of [10.4,13.6,16.0]) addAC(ax,gY(34.0)+fl*3.1+1.35,41.52,0,1);

    // Exposed vertical exterior drainpipes (white PVC & dark cast-iron) on Central -> Hollywood Rd facades (33/36/42!)
    for(const [px,pz,h,wh] of [
      [-6.12, 69.8, 17.6, true ], [-6.12, 54.8, 17.6, false], [ 5.72, 70.6, 11.2, false], [ 5.72, 54.4, 11.2, true ],
      [-9.42, 16.2, 14.2, true ], [-9.32,  7.6, 15.8, false], [-9.12,  7.1, 17.6, false], [-9.12, -5.1, 17.6, true ],
      [-7.82,-11.4, 14.8, true ], [-7.62,-16.4, 13.0, false], [ 4.82,-13.0, 14.0, true ], [ 4.82,-29.8, 14.0, false],
      [ 5.90,-45.4, 27.5, false], [17.45,-45.4, 27.5, true ], [ 6.12,-39.8, 27.5, false], [17.45,-39.8, 27.5, true ],
      [ 8.05,-52.28,27.5, false], [17.42,-52.28,27.5, true ], [-8.08,-54.58,15.2, true ], [ 0.08,-54.58,15.2, false],
    ]){
      const yb=gY(pz);
      addDrainPipe(px,yb+0.2,yb+h,pz,wh);
    }

    // Sloped weathered corrugated tin rain canopies above old tong lau windows & 1F shopfronts (Central -> Hollywood Rd!)
    for(const [cx,fl,cz,dx,dz,sp] of [
      [-6.2, 1, 58.6, 1, 0, 5.2], [ 5.8, 1, 62.3,-1, 0, 4.6],
      [-9.5, 2, 14.2, 1, 0, 3.8], [-9.4, 1,  9.6, 1, 0, 3.8], [-9.2, 2, -2.5, 1, 0, 4.2],
      [-7.9, 1, -9.0, 1, 0, 4.2], [-7.7, 2,-14.2, 1, 0, 4.0], [ 4.9, 1,-17.0,-1, 0, 5.6],
      [11.6, 2,-45.4, 0,-1, 5.8],
    ]){
      addTinCanopy(cx,gY(cz)+fl*3.2+0.68,cz,dx,dz,sp);
    }
    commitIM(body,new T.BoxGeometry(1,1,1),acUnitMat,acList);
    commitIM(body,new T.BoxGeometry(1,1,1),acUnitDarkMat,acDarkList);
    commitIM(body,new T.BoxGeometry(1,1,1),darkMetal,brkList);
    commitIM(body,new T.CylinderGeometry(1,1,1,8),pipePvcMat,pipeWList);
    commitIM(body,new T.CylinderGeometry(1,1,1,8),darkMetal,pipeDList);
    commitIM(body,new T.BoxGeometry(1,1,1),rustTinMat,canopyTinList);
    } // end if(!flatMap) neighbour facade ACs/pipes/canopies

    // =======================================================================
    // 12. FEATHERED PALM PLANTERS, 16-30 LYNDHURST WEATHERED SHOPHOUSE & ROBINSON STAIR CHEEK
    // =======================================================================
    const rng=hk.rng(58019), palmGeo=buildFeatheredPalmGeo(), palmMats=[];
    for(const [pz0,pz1] of [[56.0,67.5],[12.5,21.5],[-2.5,7.5],[-16.5,-7.5]]){
      const pm=(pz0+pz1)/2, plen=pz1-pz0, yLo=gY(pz1), yHi=gY(pz0);
      const wallBot=Math.max(0.0,yLo), wallTop=yHi+0.72;
      bBox(ground,tealTile,0.0,(wallBot+wallTop)/2,pm,2.08,wallTop-wallBot,plen);
      bBox(ground,kerbGranite,0.0,wallTop+0.04,pm,2.16,0.08,plen+0.08);
      bBox(ground,soilDark,0.0,wallTop+0.06,pm,1.84,0.05,plen-0.22);
      hk.contact(ground,Lx(0.0),wallBot+0.03,Lz(pm),2.6,plen+0.6,0.42);
      const nPalms=Math.max(5,Math.round(plen*0.72));
      for(let i=0;i<nPalms;i++){
        const sz=pz0+0.75+(plen-1.5)*(i/(nPalms-1))+(rng()-0.5)*0.22, sx=(rng()-0.5)*0.52, sc=1.08+rng()*0.34;
        pushM(palmMats,sx,wallTop+0.05,sz,rng()*Math.PI*2,sc,sc*(1.05+rng()*0.26),sc);
      }
      const nShrub=Math.max(12,Math.round(plen*1.6));
      for(let i=0;i<nShrub;i++){
        const sz=pz0+0.40+(plen-0.8)*(i/(nShrub-1))+(rng()-0.5)*0.20, sx=(rng()-0.5)*0.88;
        pushM(shrubMats,sx,wallTop+0.04,sz,rng()*Math.PI*2,0.72+rng()*0.28,0.62+rng()*0.26,0.72+rng()*0.28);
      }
    }
    commitIM(ground,palmGeo,palmFrondMat,palmMats);
    commitIM(ground,shrubCardGeo,shrubCardMat,shrubMats);

    // Robinson Rd Pocket Rest Terrace benches & grounded stair cheek walls (clean upper segment — ZERO generic backdrop boxes!)
    {
      const ty=gY(-494.0)+(flatMap?0.30:5.65);
      for(const bz of [-494.5,-490.0]){
        bBox(ground,woodWarm,17.2,ty+0.44,bz,0.55,0.08,1.85);
        bBox(ground,darkMetal,17.2,ty+0.22,bz-0.65,0.48,0.44,0.08);
        bBox(ground,darkMetal,17.2,ty+0.22,bz+0.65,0.48,0.44,0.08);
      }
      const yRobG=gY(-506.0), yRobTop=spanByRef["RobS"][4]-0.1;
      for(let s=0;s<6;s++){
        const xA=-14.5+s*3.0, xB=xA+3.05, tMid=(s+0.5)/6;
        const ySt=yRobTop*(1-tMid)+(yRobG+0.22)*tMid, hW=Math.max(0.35,ySt-yRobG-0.14);
        bBox(body,girderWarm,(xA+xB)*0.5,yRobG-0.04+hW*0.5,-506.0,3.06,hW,2.16);
      }
      bBox(body,kerbGranite,3.6,yRobG+0.22,-506.0,3.2,0.52,2.45);
      bBox(body,kerbGranite,5.6,yRobG+0.10,-506.0,1.2,0.28,2.45);
      hk.contact(ground,Lx(4.2),yRobG+0.03,Lz(-506.0),3.2,2.8,0.44);
    }
    // 16-30 Lyndhurst Terrace weathered shophouse (VIEWER-ONLY west closure, +11.9 m clear of Tai Kwun!)
    if(!flatMap){
      const y16=gY(-20.0), y16Bot=flatMap?0.0:Math.max(0.0,y16-0.5), h16=22.0;
      bBox(body,plasterOchre,-27.5,(y16Bot+y16+h16)*0.5,-19.4,15.4,y16+h16-y16Bot,10.8);
      bBox(roof,roofLight,-27.5,y16+h16+0.06,-19.4,15.0,0.12,10.4);
      bBox(body,darkMetal,-27.5,y16+2.1,-24.85,14.2,3.8,0.22);
      bBox(body,shopGlow,-27.5,y16+2.0,-24.95,13.4,3.4,0.06);
      bBox(body,shopGlass,-27.5,y16+2.0,-25.00,13.6,3.5,0.03);
      for(let k=0;k<5;k++) bBox(body,darkMetal,-33.2+k*2.85,y16+2.0,-25.02,0.09,3.5,0.08);
      bBox(body,kerbGranite,-27.5,y16+0.12,-25.02,14.4,0.24,0.36);
      for(let fl=1;fl<=5;fl++){
        const fy=y16+fl*3.4+1.3;
        for(let k=0;k<4;k++){
          const wx=-33.2+k*3.8;
          bBox(body,winGlass,wx,fy,-24.85,2.4,1.65,0.06);
          bBox(body,concreteHood,wx,fy+0.92,-25.02,2.65,0.12,0.34);
        }
      }
    }

    // =======================================================================
    // 13. OFFICIAL HK_PROPS.roadside FURNITURE + BELISHA BEACONS + SLOPED SHELLEY DRAINS
    // =======================================================================
    if(window.HK_PROPS&&window.HK_PROPS.roadside){
      const rs=window.HK_PROPS.roadside({hk,group:ground,seed:"midlevels-escalator"});
      const pt=(x,z)=>[Lx(x),Lz(z)];

      // Rounded-top HK tubular pedestrian guardrails (broken cleanly around EVERY pier, planter, bin & crossing; clipped to flatMap corridor!)
      rs.rail([pt(-3.4,110.2),pt(0.4,110.2)],{y:gY(110.2)+0.12,panel:2.2});
      rs.rail([pt(2.8,110.2),pt(6.2,110.2)],{y:gY(110.2)+0.12,panel:2.2});
      rs.rail([pt(flatMap?-8.4:-16.0,71.6),pt(-6.6,71.6)],{y:gY(71.6)+0.12,panel:2.4});
      if(!flatMap) rs.rail([pt(7.4,71.6),pt(16.0,71.6)],{y:gY(71.6)+0.12,panel:2.4});
      rs.rail([pt(flatMap?-8.4:-16.5,47.2),pt(-6.0,47.2)],{y:gY(47.2)+0.12,panel:2.4});
      rs.rail([pt(-7.4,-47.4),pt(-2.0,-47.4)],{y:gY(-47.4)+0.12,panel:2.2});
      if(!flatMap){
        rs.rail([pt(-20.0,-225.4),pt(-10.2,-225.4)],{y:gY(-225.4)+0.14,panel:2.4});
        rs.rail([pt(1.2,-225.6),pt(10.8,-225.6)],{y:gY(-225.6)+0.14,panel:2.4});
        rs.rail([pt(-24.0,-260.6),pt(-10.0,-260.6)],{y:gY(-260.6)+0.14,panel:2.5});
        rs.rail([pt(1.5,-260.6),pt(17.5,-260.6)],{y:gY(-260.6)+0.14,panel:2.5});
        rs.rail([pt(-24.0,-275.4),pt(-9.5,-275.4)],{y:gY(-275.4)+0.14,panel:2.5});
        rs.rail([pt(2.5,-275.4),pt(17.5,-275.4)],{y:gY(-275.4)+0.14,panel:2.5});
      }
      rs.rail([pt(-16.5,-504.7),pt(13.5,-504.7)],{y:gY(-504.7)+0.16,panel:2.6});
      rs.rail([pt(-31.2,-563.2),pt(-26.5,-563.2)],{y:gY(-563.2)+0.14,panel:2.3});

      // Stepped horizontal HK tubular railings along sloped Cochrane & Shelley St sidewalks (matching 38_shelley_2025_08.jpg!)
      function addSteppedRail(x,z0,z1,step=2.4){
        const dir=z1>z0?1:-1, len=Math.abs(z1-z0), n=Math.max(1,Math.round(len/step));
        for(let i=0;i<n;i++){
          const za=z0+dir*(len*i/n), zb=z0+dir*(len*(i+1)/n), yLow=Math.min(gY(za),gY(zb))+0.04;
          rs.rail([pt(x,za),pt(x,zb)],{y:yLow,panel:len/n});
        }
      }
      addSteppedRail( 2.0,  36.0,  24.0, 2.4);
      addSteppedRail( 2.0,   6.0, -14.0, 2.5);
      addSteppedRail(-1.65,-141.5,-144.2, 2.4);
      addSteppedRail(-1.65,-150.5,-161.2, 2.5);
      addSteppedRail(-8.8, -142.0,-161.2, 2.5);
      addSteppedRail(-9.0, -171.0,-224.0, 2.6);
      addSteppedRail(-2.2, -171.0,-224.0, 2.6);

      // Traffic signals (29 QRC, 33 Stanley, Wellington, 11 Lyndhurst, 39 Elgin, 32 Caine!)
      rs.signal(Lx( 2.0),Lz( 109.6), 0.0,  {y:gY(109.6)+0.12,show:"green",pedestrian:true});
      rs.signal(Lx(-6.4),Lz(  72.2), 0.15, {y:gY(72.2)+0.12, show:"red",  pedestrian:true});
      rs.signal(Lx(-7.4),Lz(  47.0), 0.20, {y:gY(47.0)+0.12, show:"green",pedestrian:true});
      rs.signal(Lx(-9.6),Lz( -47.2), 0.60, {y:gY(-47.2)+0.12,show:"red",  pedestrian:true});
      if(!flatMap){
        rs.signal(Lx(-14.0),Lz(-260.4),1.57, {y:gY(-260.4)+0.14,show:"green",pedestrian:true}); // Caine Rd (32!)
        rs.signal(Lx( 10.0),Lz(-275.6),-1.57,{y:gY(-275.6)+0.14,show:"red",  pedestrian:true});
      }

      // Authentic HK fire hydrants (red fresh-water & yellow salt-water — exact 33 Stanley corner & 42 LINLEE kerb!)
      rs.hydrant(Lx(-6.1), Lz( 71.2), {y:gY(71.2)+0.12, color:"red"});    // Good Spring corner hydrant (33_cochrane_2025_02.jpg!)
      rs.hydrant(Lx( 4.8), Lz( 74.0), {y:gY(74.0)+0.12, color:"yellow"});
      rs.hydrant(Lx(-8.2), Lz( 37.8), {y:gY(37.8)+0.12, color:"red"});
      rs.hydrant(Lx( 2.6), Lz(-38.6), {y:gY(-38.6)+0.14,color:"red"});    // LINLEE corner hydrant (42_lyndhurst_2025_02.jpg!)
      rs.hydrant(Lx(-8.8), Lz(-165.0),{y:gY(-165.0)+0.12,color:"red"});
      rs.hydrant(Lx(-1.4), Lz(-234.6),{y:gY(-234.6)+0.14,color:"red"});
      if(!flatMap) rs.hydrant(Lx(-15.5),Lz(-275.4),{y:gY(-275.4)+0.14,color:"yellow"});// Caine Rd (32!)
      rs.hydrant(Lx( 11.0),Lz(-497.0),{y:gY(-497.0)+0.14,color:"red"});

      // HK FEHD purple litter bins, Mid-Levels orange bins + 3-colour HK recycling bin trio at Elgin St (30_soho_jetsun_8.jpg!)
      for(const [bx,bz,col,hdg] of [
        [ 3.8, 105.0,0x523670, 0.0], [ 4.2,  71.4,0x523670, 3.1], [ 3.9,  47.5,0x523670, 0.0],
        [-5.6,  22.2,0x523670, 1.5], [ 3.8, -27.5,0x523670,-1.5], [-6.6, -25.8,0x523670, 1.5],
        [-1.85,-149.4,0x523670,1.5], [-8.6,-167.0,0x523670, 1.5], [-8.6,-229.0,0x523670, 1.5],
        ...(!flatMap?[[-13.5,-260.4,0x523670,3.1]]:[]), [16.0,-492.0,0xd45a20,-1.5], [-37.4,-560.8,0xd45a20,0.0],
        // 3-colour HK recycling bins (blue paper / yellow aluminium / brown plastics) at Elgin St corner (30!)
        [ 1.2, -234.8,0x2258a8, 0.0], [ 1.85,-234.8,0xd8a620, 0.0], [ 2.50,-234.8,0x6e4428, 0.0],
      ]) rs.bin(Lx(bx),Lz(bz),hdg,{y:gY(bz)+0.12,color:col});

      // Wall floodlights illuminating hero verified signs (VIEWER-ONLY neighbour facades!)
      if(!flatMap) for(const [fx,fy,fz,hdg] of [
        [-6.15, gY(66.5)+5.22, 66.6, Math.PI/2], [-8.95, gY(4.8)+4.35, 4.8, Math.PI/2],
        [-11.1, gY(27.5)+5.30, 27.8, Math.PI/2],
      ]) rs.floodlight(Lx(fx),fy,Lz(fz),hdg,0.72);

      // Flush manhole covers & cast-iron gully grates on flat cross streets & gentle Cochrane St (33/36/39/40/42/32!)
      for(const [cx,cz,sz,tr] of [
        [-2.5,109.8,0.72,0], [ 4.5,109.2,0.68,0], [-4.2,75.5,0.72,0], [ 3.5,74.8,0.70,0], [ 1.8,76.8,0.65,0],
        [-3.5, 43.0,0.72,0], [ 4.2, 42.5,0.68,0], [-5.5,31.0,0.68,0], [-3.5,14.0,0.68,0], [-3.5,-8.0,0.68,0],
        [-5.2,-38.5,0.72,0.2],[ 1.2,-41.5,0.68,0.2],[-10.5,-96.0,0.70,0.3],
        [-6.2,-164.5,0.68,0],...(!flatMap?[[-12.5,-230.2,0.72,0],[ 4.5,-230.0,0.72,0],[ 8.2,-229.5,0.65,0],[-14.5,-267.5,0.74,0],[ 9.5,-267.8,0.72,0]]:[]),
        [-2.5,-268.2,0.72,0],[ 2.5,-500.5,0.72,0],
      ]) rs.cover(Lx(cx),Lz(cz),{y:gY(cz)+0.05,size:sz,turn:tr});

      for(const [gx,gz,tr] of [
        [ 1.8,102.0,1.57],[ 1.8, 86.0,1.57],[ 1.8, 68.0,1.57],[ 1.8, 26.0,1.57],[ 1.8, 4.0,1.57],[ 1.8,-14.0,1.57],
        [-3.5, 72.4,0.0 ],[ 3.8, 72.4,0.0 ],[-6.5, 46.4,0.0 ],[ 3.2, 46.4,0.0 ],
        [ 2.0,-37.5,0.2 ],[-6.5,-44.5,0.2 ],[-8.5,-162.0,0.0],[-2.5,-167.5,0.0],
        // Iconic 5 gully grates lined right across Elgin St zebra crossing (39/40_elgin_711_2025_01.jpg!)
        [-9.2,-227.0,0.0],[-7.4,-227.0,0.0],[-5.6,-227.0,0.0],[-3.8,-227.0,0.0],[-2.0,-227.0,0.0],
        [-8.8,-233.6,0.0],[-4.0,-233.6,0.0],[ 3.5,-233.6,0.0],
        ...(!flatMap?[[-14.0,-261.4,0.0],[ 4.5,-261.4,0.0],[ 8.0,-274.6,0.0]]:[]),[-10.0,-274.6,0.0],
      ]) rs.grate(Lx(gx),Lz(gz),{y:gY(gz)+0.055,turn:tr});

      // Yellow studded tactile paving at crossings (QRC, Stanley, Wellington, Lyndhurst, Staunton, Elgin 39/40/43, Caine 32!)
      rs.tactile(Lx(-2.4),Lz(107.6),{y:gY(107.6)+0.13,count:7,turn:0});
      rs.tactile(Lx(-4.2),Lz( 71.8),{y:gY(71.8)+0.13, count:6,turn:0});
      rs.tactile(Lx( 2.4),Lz( 47.2),{y:gY(47.2)+0.13, count:6,turn:0});
      rs.tactile(Lx(-6.2),Lz(-46.8),{y:gY(-46.8)+0.14,count:6,turn:0});
      rs.tactile(Lx(-8.8),Lz(-225.8),{y:gY(-225.8)+0.14,count:8,turn:0}); // Elgin north tactile paving (39/40/43!)
      rs.tactile(Lx(-8.8),Lz(-234.6),{y:gY(-234.6)+0.14,count:8,turn:0}); // Elgin south tactile paving (39/43!)
      rs.tactile(Lx(-9.0),Lz(-260.4),{y:gY(-260.4)+0.14,count:6,turn:0}); // Caine Rd crossing (32!)

      // Worn road markings via rs.line (strictly clipped to flatMap corridor width so ZERO lines protrude on map-close!)
      const lx0=flatMap?-8.4:-22.0, lx1=flatMap?7.8:18.0;
      for(const dz of [72.4,72.65,78.4,78.65]) rs.line([pt(lx0,dz),pt(lx1,dz)],{y:gY(dz)+0.04,color:"yellow",width:0.10});
      for(const dz of [39.45,39.70,46.30,46.55]) rs.line([pt(flatMap?-8.4:-23.0,dz),pt(flatMap?7.8:16.5,dz)],{y:gY(dz)+0.04,color:"yellow",width:0.10});
      // QRC dashed white centerline (29.jpg!)
      rs.line([pt(flatMap?-8.4:-20.0,110.5),pt(flatMap?7.8:19.0,110.5)],{y:gY(110.5)+0.04,color:"white",width:0.16,dash:2.6,gap:2.8});
      // Lyndhurst dashed lane centerline (11/42!)
      rs.line([pt(flatMap?-18.0:-22.0,-31.2),pt(flatMap?7.5:18.0,-38.4)],{y:gY(-34.8)+0.06,color:"white",width:0.16,dash:2.8,gap:2.8});
      // Hollywood Rd centerline
      rs.line([pt(flatMap?-24.0:-26.0,-96.0),pt(flatMap?3.6:16.0,-96.0)],{y:gY(-96.0)+0.05,color:"white",width:0.14,dash:3.0,gap:3.2});
      // Caine Rd twin solid white centerlines + double yellow kerb lines (32_caine_shelley.jpg!)
      for(const cz of [-267.75,-268.05]) rs.line([pt(flatMap?-11.2:-25.0,cz),pt(flatMap?3.6:19.5,cz)],{y:gY(cz)+0.05,color:"white",width:0.12});
      for(const cz of [-261.4,-261.65,-274.35,-274.6]) rs.line([pt(flatMap?-11.2:-25.0,cz),pt(flatMap?3.6:19.5,cz)],{y:gY(cz)+0.05,color:"yellow",width:0.10});
      // Wellington & Lyndhurst worn zebra crossing bars
      for(let i=-3;i<=3;i++) rs.line([pt(i*1.15+3.5,41.8),pt(i*1.15+3.5,44.2)],{y:gY(43.0)+0.05,color:"white",width:0.50});
      for(let i=-2;i<=2;i++) rs.line([pt(-4.8+i*1.10,-45.4),pt(-4.8+i*1.10,-47.6)],{y:gY(-46.5)+0.06,color:"white",width:0.46});
      // Robinson Rd twin solid white centerlines (18!)
      for(const ro of [-0.14,0.14]) rs.line([pt(-34.0,-501.2+ro),pt(-6.0,-500.2+ro),pt(24.0,-498.8+ro)],{y:gY(-500.0)+0.06,color:"white",width:0.12});

      rs.finish("midlevels-escalator_roadside");
    }

    // Sloped Cochrane Z-axis double yellow lines (cleanly proud of asphalt by 0.035 m — ZERO z-fighting!) & Elgin St Belisha beacons
    const yellowLineMat=yellowSafety.clone();yellowLineMat.polygonOffset=true;yellowLineMat.polygonOffsetFactor=-2;yellowLineMat.polygonOffsetUnits=-2;
    for(const dx of [2.28,2.50,7.38,7.60]) spanBox(ground,yellowLineMat,dx,gY(36.0)+0.06,36.0,dx,gY(-26.0)+0.06,-26.0,0.09,0.02);
    for(const [bx,bz] of [[-9.6,-226.0],[-1.8,-226.0],[-9.6,-234.5],[-1.8,-234.5]]){
      const by=gY(bz)+0.14;
      for(let k=0;k<7;k++) bCyl(body,k%2?whiteTile:innerDark,bx,by+k*0.34,bz,bx,by+(k+1)*0.34,bz,0.048,8);
      const glb=new T.Mesh(new T.SphereGeometry(0.16,10,8),lampAmber);
      glb.position.set(Lx(bx),by+2.54,Lz(bz));body.add(glb);
    }

    // Slope-tilted transverse trench drain grates & rectangular manhole covers on steep Shelley St slope (38/43 — zero poking corners!)
    const grateTex=hk.canvas(128,128,(c,w,h)=>{
      c.fillStyle="#24272b";c.fillRect(0,0,w,h);
      c.fillStyle="#4c5258";c.strokeStyle="#4c5258";c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);
      for(let x=14;x<w-10;x+=14) c.fillRect(x,10,6,h-20);
      c.fillRect(8,h/2-4,w-16,8);
    });
    const grateMat=new T.MeshStandardMaterial({map:grateTex,roughness:0.64,metalness:0.46,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
    const slopeGrates=[];
    for(const [gx,gz,sx,sz] of [
      [-4.9,-142.9,2.50,0.36],[-2.5,-141.2,0.74,0.56],[-7.2,-142.0,0.60,0.46],
      [-2.6,-152.5,0.74,0.56],[-7.5,-158.0,0.74,0.56],[-7.6,-178.0,0.70,0.54],
      [-5.5,-185.0,2.80,0.34],[-2.8,-196.0,0.60,0.46],[-7.8,-214.0,0.70,0.54],
      [-8.0,-244.0,0.70,0.54],[-2.4,-298.0,0.70,0.54],
    ]){
      const tilt=flatMap?0:Math.atan2(gY(gz-sz*0.5)-gY(gz+sz*0.5),sz);
      pushM(slopeGrates,gx,gY(gz)+0.09,gz,0,sx,0.03,sz,tilt);
    }
    commitIM(ground,new T.BoxGeometry(1,1,1),grateMat,slopeGrates);

    // =======================================================================
    // 14. UPPER MID-LEVELS & HOLLYWOOD HILLSIDE GREENERY (HK_PROPS.garden — lush natural hillside!)
    // =======================================================================
    if(window.HK_PROPS&&window.HK_PROPS.garden){
      const gd=window.HK_PROPS.garden({group:ground,seed:"midlevels-escalator"});
      for(const [tx,tz,h,kind,sp,sd] of [
        [ 14.5,-101.0, 6.8,"airy",  4.8, 10], // Hollywood Rd corner tree
        [-24.5,-258.8, 8.6,"olive", 6.2,  9], // Caine Rd far-east north-sidewalk tree (strictly off asphalt!)
        [-14.5,-298.0, 7.6,"airy",  5.2, 11], [ 11.5,-304.0, 8.2,"big",   5.8, 12],
        [-11.5,-358.6, 7.4,"olive", 5.2, 13], [  2.2,-396.0, 7.8,"airy",  5.6, 14],
        [ 14.0,-422.0, 8.4,"olive", 5.8, 17], [-14.0,-432.0, 7.8,"slim",  4.8, 18],
        [ 28.0,-468.0, 9.2,"big",   6.8, 19], [-16.0,-495.5, 8.4,"olive", 6.0, 21],
        [-25.0,-496.5, 8.6,"big",   6.2, 28], [-22.0,-518.0, 8.6,"olive", 6.2, 29], // Robinson Rd sidewalk trees strictly grounded in granite tree pits!
        [-30.0,-532.0, 8.4,"airy",  5.8, 22], [ -6.0,-546.0, 8.4,"olive", 5.8, 24],
        [-33.0,-548.0, 8.8,"big",   6.4, 30], [-37.6,-562.0, 7.6,"airy",  5.4, 26], [-23.5,-559.2, 6.8,"big",4.8,27],
      ]){
        const ty=gY(tz)+(flatMap?0.06:0.02);
        gd.broadleaf(Lx(tx),ty,Lz(tz),h,{kind,spread:sp,seed:sd});
      }
      for(let i=0;i<10;i++){
        const fx=-28.0+i*5.2, fz=-508.8, fy=gY(fz)+(flatMap?0.12:0.08);
        gd.fern(Lx(fx),fy,Lz(fz),1.40,{fronds:6,seed:30+i});
      }
      for(const [px,pz] of [[-16.0,-495.5],[-25.0,-496.5]]){
        bBox(ground,kerbGranite,px,gY(pz)+0.14,pz,1.90,0.28,1.90);
      }
      gd.plant("midlevels-escalator_garden");
    }

    // =======================================================================
    // 15. FULL 800 m NIGHT MODE LUMINOUS CANOPY RIBBON & VIEWER-ONLY LIGHTS
    // =======================================================================
    const nightCanopyWash=kit.mat(0xeef6ff,.2,0,{emissive:0xd8eeff,emissiveIntensity:2.5,transparent:true,opacity:0.62});
    for(const [x0,y0,z0,x1,y1,z1,kind,zone,ref] of viaductSpans){
      if(kind==="cross") continue;
      const isWide=(zone==="central")||ref==="15E"||ref==="Caine"||ref==="19E"||ref==="MJct"||ref==="20E"||ref==="21E"||ref==="RobN"||ref==="RobS";
      spanBox(nightGroup,nightCanopyWash,x0,y0+2.84,z0,x1,y1+2.84,z1,isWide?1.75:1.15,0.05);
    }
    if(!flatMap){
      const warmAccent=kit.mat(0xffcf70,.2,0,{emissive:0xffa830,emissiveIntensity:3.0});
      bBox(nightGroup,warmAccent,-8.86,gY(4.8)+4.08,4.8,0.12,0.08,4.5);
      bBox(nightGroup,warmAccent,5.4,gY(-41.0)+4.68,-39.65,5.3,0.10,0.08);
      bBox(nightGroup,warmAccent,2.7,gY(-218.0)+4.45,-225.7,7.2,0.10,0.08);
    }

    if(!hk.atlas){
      for(const [col,inten,dist,lx,ly,lz] of [
        [0xd8eeff, 34, 48,   0.0,  10.0,  80.0],
        [0xffd699, 36, 36,  -6.0,  12.0,   4.8],
        [0xffe0a0, 34, 38,  -4.0,  17.0, -36.0],
        [0xd8f4ff, 34, 52,  -6.5,  66.0,-222.0],
        [0xd8f0ff, 34, 52,  -4.0,  96.0,-370.0],
        [0xffe6b8, 38, 56,   4.0, 122.0,-502.0],
        [0xffe8c0, 34, 44, -34.0, 138.0,-556.0],
      ]){
        const pt=new T.PointLight(col,inten,dist,1.5);
        pt.position.set(Lx(lx),ly,Lz(lz));
        nightGroup.add(pt);
      }
    }
  }

  return {build,nightGroup};
};
