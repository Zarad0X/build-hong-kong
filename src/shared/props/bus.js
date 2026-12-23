// Hong Kong double-deck bus: Alexander Dennis Enviro500 MMC, the type that makes up most of
// the KMB and Citybus fleets, in its 12.8 m and 12 m tri-axle lengths.
//
//   HK_PROPS.bus({model,livery,routeNumber,destination,plate,dirt,lightsOn,passengers,ad,seed},detail)
//
// The shapes are original Blender rebuilds (studio/tools/hk-bus.py) loaded from bus-shell.js,
// bus-parts.js and bus-gear.js. This file paints the liveries, windows, LED destination
// displays and plates, places the glass, seats, passengers and wheels, and gives each bus its
// own paint shade, grime, route and load. The same options and seed always give the same bus.
// Front toward +X, nearside (doors, kerb) toward -Z, base at the origin, metres. "map" is the
// light distant model: the same shell outline and livery, painted windows, no interior.
// See docs/props.md.
(()=>{
  "use strict";
  const T=window.THREE,TAU=Math.PI*2;
  const P=window.HK_PROPS=window.HK_PROPS||{};
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));

  // ---- Randomness and a shared pool, as in the other props.
  function hash(text){let h=2166136261;for(const ch of String(text)){h^=ch.codePointAt(0);h=Math.imul(h,16777619);}return h>>>0;}
  function rng(seed){
    let s=hash(seed)||1;
    return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;};
  }
  const pick=(r,list)=>list[Math.floor(r()*list.length)%list.length];
  const pool=new Map();
  const once=(key,make)=>{if(!pool.has(key))pool.set(key,make());return pool.get(key);};
  function canvas(w,h,paint){const c=document.createElement("canvas");c.width=w;c.height=h;paint(c.getContext("2d"),w,h);return c;}
  function texture(key,w,h,paint,{srgb=true,repeat=false,mips=true}={}){
    return once("tex:"+key,()=>{
      const t=new T.CanvasTexture(canvas(w,h,paint));
      if(srgb)t.colorSpace=T.SRGBColorSpace;
      if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;
      if(!mips){t.generateMipmaps=false;t.minFilter=T.LinearFilter;}
      t.anisotropy=8;return t;
    });
  }

  // ---- Shape constants, SHARED with studio/tools/hk_bus_shape.py and hk-bus.py.
  const S={L:12.8,H:4.40,XF:6.40,XR:-6.40,axles:[3.75,-2.50,-3.90],wheel:.52,arch:.60,
    rcf:.30,rcr:.18,K:7.60,FC:15.15,strip:15.6,
    upperScreen:[1.06,2.98,4.06],band:[1.10,2.24,2.98],lowerScreen:[1.12,1.00,2.24],rearScreen:[.98,3.00,4.02]};
  function halfWidth(z){
    let w=1.275;
    if(z<.40)w-=(.40-z)*.25;
    if(z>2.55)w-=(Math.min(z,4.0)-2.55)/1.45*.028;
    const top=S.H-.20;if(z>top){const d=Math.min(z-top,.20);w-=.20-Math.sqrt(Math.max(.04-d*d,0));}
    return w;
  }
  const frontX=z=>z<.36?S.XF-(.36-z)*.5:z<.95?S.XF:z<1?S.XF-(z-.95)*.4:z<2.22?6.38-(z-1)*.072:z<2.95?6.292-(z-2.22)*.03:z<4.02?6.27-(z-2.95)*.1:6.163-.38+Math.sqrt(Math.max(.38*.38-(z-4.02)**2,0));

  // ---- Models. Lengths stretch the shell between the front axle and the drive axle;
  // window bays, doors and seats are laid out for each length.
  const MODELS={
    "e500mmc-12.8":{length:12.8,name:"Enviro500 MMC 12.8 m"},
    "e500mmc-12":{length:12.0,name:"Enviro500 MMC 12 m"},
  };
  const ALIAS={"3-axle":"e500mmc-12.8","2-axle":"e500mmc-12"};
  const STRETCH=[-1.6,2.9];
  function stretch(L){
    const d=S.L-L,s=(STRETCH[1]-STRETCH[0]-d)/(STRETCH[1]-STRETCH[0]);
    const fwd=x=>x>STRETCH[1]?x-d/2:x<STRETCH[0]?x+d/2:STRETCH[0]+d/2+(x-STRETCH[0])*s;
    const back=x=>x>STRETCH[1]-d/2?x+d/2:x<STRETCH[0]+d/2?x-d/2:STRETCH[0]+(x-STRETCH[0]-d/2)/s;
    return {fwd,back,d};
  }
  // Window panes, doors and seats in the bus's own x (front +L/2).
  function layout(L){
    const f=L/2,r=-L/2;
    const bays=(a,b,width)=>{const n=Math.max(1,Math.round((a-b)/width)),out=[];for(let i=0;i<n;i++)out.push([a-(a-b)*i/n,a-(a-b)*(i+1)/n]);return out;};
    const axles=[f-2.65,r+3.90,r+2.50];
    const door1=[f-.42,f-1.62],door2=[axles[1]+2.35,axles[1]+1.2];
    return {L,axles,door1,door2,
      upper:bays(f-.40,r+.30,1.34),
      near:[...bays(f-1.70,door2[0]-.06,1.2),...bays(door2[1]-.06,r+.42,1.32)],
      off:[[f-.40,f-1.66],...bays(f-1.72,r+.42,1.3)],
      cab:[f-.40,f-1.66],
      sideDisplay:[f-1.86,f-2.72],
      stairs:[f-1.9,f-4.1],
      rearDeck:r+4.6};
  }

  // ---- Liveries, as the operators paint them now, without their names or emblems.
  // Heights in metres; the painter gives each a band on the sides, the front and the rear.
  const LIVERIES={
    "kmb":{label:"KMB champagne",paint:"#9c845c",upper:"#a38b63",roof:"#d0c5a9",skirt:"#5e4729",dark:"#45361f",
      metal:.6,rough:.3,seat:"#8e1f37",pole:"#e5b42a",accent:"#c32a32"},
    "kmb-red":{label:"KMB red and cream",paint:"#c23a29",upper:"#c23a29",roof:"#ebdcae",skirt:"#9e2c1f",dark:"#262624",cream:"#ebdcae",green:"#21493a",
      metal:.05,rough:.36,seat:"#a3253f",pole:"#e5b42a",accent:"#ebdcae"},
    "citybus":{label:"Citybus yellow",paint:"#f0c20c",upper:"#f0c20c",roof:"#efe9d6",skirt:"#1f4ea6",dark:"#1d3f86",red:"#d42a2d",
      metal:.02,rough:.36,seat:"#5b3a9e",pole:"#f0c20c",accent:"#d42a2d"},
    "citybus-green":{label:"Citybus white, green and orange",paint:"#f1f1ec",upper:"#f1f1ec",roof:"#e9e9e2",skirt:"#1d7a4b",dark:"#165c39",orange:"#ee8a1d",
      metal:.02,rough:.34,seat:"#5b3a9e",pole:"#f0c20c",accent:"#ee8a1d"},
  };
  const LIVERY_ALIAS={"silver-red":"kmb","cream-red":"kmb-red","yellow":"citybus","white-green":"citybus-green","white-blue":"citybus-green"};
  const ROUTES=[
    ["1","尖沙咀碼頭","Star Ferry"],["2","蘇屋","So Uk"],["6","荔枝角","Lai Chi Kok"],["5C","尖沙咀碼頭","Star Ferry"],
    ["104","堅尼地城","Kennedy Town"],["101","觀塘","Kwun Tong"],["11","中環碼頭","Central Ferry Piers"],["15","山頂","The Peak"],
    ["23","柏架山道","Braemar Hill"],["1A","中秀茂坪","Sau Mau Ping"],["69X","天水圍市中心","Tin Shui Wai Town Centre"],
    ["960","灣仔北","Wan Chai North"],["E23","機場","Airport"],["N21","東涌","Tung Chung"],["970","數碼港","Cyberport"],["6X","赤柱","Stanley"]];

  // ---- Unrolled body texture (the atlas). Two strips (nearside on the bottom rows, offside
  // above), then the roof; the corner at the top right is the dark underside.
  const AW=2048,AH=1280,ROW=AH*.39;     // each strip .39 of the height, with a gutter above
  function atlasHelpers(c,strip,st){
    const base=strip==="near"?AH:AH*.6;
    const U=m=>m/S.strip*AW,Y=z=>base-z/S.H*ROW;
    const sideU=x=>st.back(x)+S.K;          // the shell's own unrolled metres for a final x
    const h={c,U,Y,strip,
      rect(m0,m1,z0,z1,color){c.fillStyle=color;c.fillRect(U(Math.min(m0,m1)),Y(Math.max(z0,z1)),Math.abs(U(m1)-U(m0)),Math.abs(Y(z1)-Y(z0)));},
      all(z0,z1,color){h.rect(0,S.strip,z0,z1,color);},
      side(x0,x1,z0,z1,color){h.rect(sideU(x0),sideU(x1),z0,z1,color);},
      front(t0,t1,z0,z1,color){h.rect(S.FC-t0,S.FC-t1,z0,z1,color);},
      rear(t0,t1,z0,z1,color){h.rect(t0,t1,z0,z1,color);},
      sideU,
      round(m0,m1,z0,z1,r,{hole=false,color}={}){
        const x=U(Math.min(m0,m1)),y=Y(Math.max(z0,z1)),w=Math.abs(U(m1)-U(m0)),hh=Math.abs(Y(z1)-Y(z0)),rr=Math.min(U(r),w/2,hh/2);
        c.save();if(hole)c.globalCompositeOperation="destination-out";
        c.fillStyle=hole?"#000":color;c.beginPath();c.roundRect(x,y,w,hh,rr);c.fill();c.restore();
      },
    };
    return h;
  }
  // Livery bands for one strip, front and rear included.
  function paintLivery(h,lv,lay,st){
    const {all,side,front,rear,rect}=h;
    all(0,S.H,lv.paint);
    all(2.30,S.H,lv.upper);
    all(4.02,S.H,lv.roof);
    if(lv===LIVERIES.kmb){
      all(.28,.62,lv.skirt);
      front(0,1.5,.28,1.0,lv.paint);
      front(.46,1.5,.28,1.02,lv.skirt);          // bronze round the lamps, as on the MMC front
      front(0,.46,.28,.47,lv.skirt);
      rear(0,1.4,.28,.55,lv.skirt);
    }else if(lv===LIVERIES["kmb-red"]){
      all(3.96,S.H,lv.cream);
      all(2.34,2.86,lv.cream);all(2.34,2.37,lv.green);all(2.83,2.86,lv.green);
      all(.66,.80,lv.cream);all(.66,.68,lv.green);all(.78,.80,lv.green);
      front(0,1.5,.28,.66,lv.paint);front(0,1.5,.66,.70,lv.green);
    }else if(lv===LIVERIES.citybus){
      all(.28,.58,lv.skirt);all(.58,.60,"#f4f4f0");all(.60,.76,lv.red);all(.76,.78,"#f4f4f0");
      front(0,1.5,.28,.62,lv.skirt);front(0,1.5,.62,1.0,lv.paint);
      rear(0,1.4,.28,.62,lv.skirt);
    }else{
      all(.28,.95,lv.skirt);all(.95,1.06,lv.orange);
      const c=h.c;c.fillStyle=lv.skirt;c.beginPath();
      const a=h.sideU(lay.door2[1]-1.0);
      c.moveTo(h.U(a),h.Y(.95));c.bezierCurveTo(h.U(a+1.8),h.Y(.95),h.U(a+2.6),h.Y(2.2),h.U(a+4.2),h.Y(2.3));c.lineTo(h.U(a+4.2),h.Y(.95));c.fill();
      front(0,1.5,.28,.70,lv.skirt);front(0,1.5,.70,.76,lv.orange);
    }
  }
  // Placeholder advertising between the decks, as most Hong Kong buses carry; original
  // shapes and colours, no brands.
  function paintAd(h,lay,variant,r){
    if(!variant)return;
    // Original placeholder posters: a soft "photograph", a headline and small print, in one
    // of five colour schemes. Generic words only, no brands.
    const schemes=[["#f4efe6","#c8102e","#1d2b4f"],["#0e3b5c","#f6c445","#ffffff"],["#e9f3ee","#1f7a4d","#23312a"],["#2a1f3d","#ff7aa8","#f5f0ff"],["#fff6df","#e0701f","#3a2a1a"]];
    const [bg,hi,ink]=schemes[(variant-1)%schemes.length];
    const words=["全新登場","城市生活","健康每一天","輕鬆出行","優惠進行中","香港好去處"];
    const x0=lay.door2[0]-.1,x1=h.strip==="near"?lay.door1[1]-.25:lay.cab[1]-.3;
    const c=h.c,X0=h.U(h.sideU(x0)),X1=h.U(h.sideU(x1)),Y0=h.Y(2.86),Y1=h.Y(2.32),W=X1-X0,H=Y1-Y0;
    c.save();c.beginPath();c.rect(X0,Y0,W,H);c.clip();
    c.fillStyle=bg;c.fillRect(X0,Y0,W,H);
    const left=r()<.5,px=left?X0:X1-W*.38;
    const g=c.createRadialGradient(px+W*.19,Y0+H*.45,H*.1,px+W*.19,Y0+H*.5,W*.25);
    g.addColorStop(0,hi);g.addColorStop(.6,ink);g.addColorStop(1,bg);
    c.globalAlpha=.75;c.fillStyle=g;c.fillRect(px,Y0,W*.38,H);c.globalAlpha=1;
    c.fillStyle=ink;c.beginPath();c.ellipse(px+W*.2,Y0+H*.42,H*.16,H*.2,0,0,TAU);c.fill();
    c.beginPath();c.ellipse(px+W*.2,Y0+H*1.05,H*.42,H*.45,0,0,TAU);c.fill();
    const tx=left?X0+W*.42:X0+W*.04;
    c.fillStyle=hi;c.font=`900 ${H*.34}px ${CJK}`;c.textBaseline="top";c.fillText(pick(r,words),tx,Y0+H*.12,W*.52);
    c.fillStyle=ink;c.font=`600 ${H*.13}px ${CJK}`;c.fillText(pick(r,words)+" · "+pick(r,words),tx,Y0+H*.56,W*.5);
    c.globalAlpha=.6;for(let i=0;i<2;i++)c.fillRect(tx,Y0+H*(.76+i*.1),W*(.3+r()*.2),H*.04);c.globalAlpha=1;
    c.fillStyle=hi;c.fillRect(X0,Y1-H*.07,W,H*.07);
    c.restore();
  }
  // Panel joints, fixtures and the dark areas behind glass, lamps and grilles.
  function paintFixtures(h,lv,lay,map){
    const {c,side,front,rear,U,Y,sideU}=h;
    const seam="rgba(20,16,12,.45)";
    c.fillStyle=seam;
    for(const z of [.62,1.06,2.30])c.fillRect(U(1.4),Y(z)-1,U(13.7)-U(1.4),2);
    for(let x=-5.6;x<5.4;x+=1.32)c.fillRect(U(sideU(x))-1,Y(1.06),2,Y(.3)-Y(1.06));
    // Rear vents and the engine-bay louvres on the offside.
    if(h.strip==="off"){side(lay.L/-2+.1,lay.L/-2+.38,1.25,2.15,"#1b1c1d");side(lay.L/-2+.1,lay.L/-2+.85,.45,1.0,"#2a2b2c");}
    // Black frit round the glazing (the glass covers it).
    side(lay.L/2-.34,lay.L/-2+.24,2.93,3.98,"#0d0e0f");
    const rows=h.strip==="near"?lay.near:lay.off;
    for(const [a,b] of rows)side(a+.03,b-.03,1.08,2.20,"#0d0e0f");
    if(h.strip==="off")side(lay.cab[0],lay.cab[1],1.08,2.20,"#0d0e0f");
    front(0,1.12,1.0,2.26,"#0d0e0f");front(0,1.10,2.24,2.98,"#0d0e0f");front(0,1.06,2.98,4.07,"#0d0e0f");
    rear(0,1.0,2.98,4.04,"#0d0e0f");rear(0,.56,2.26,2.66,"#0d0e0f");
    // Lamp backs, grille and bumpers.
    c.fillStyle="#0a0a0a";lampPath(c,t=>U(S.FC-t),Y);c.fill();
    rear(.78,1.44,.53,1.37,"#0a0a0a");
    rear(0,.98,.40,1.36,"#26282a");
    if(h.strip==="near"){
      for(const d of [lay.door1,lay.door2])side(d[0],d[1],.32,2.22,"#121314");
      // Wheelchair sign beside the exit door.
      const x=sideU(lay.door2[1]-.25);c.fillStyle="#2456b8";c.fillRect(U(x),Y(1.75),U(.18),Y(1.57)-Y(1.75));
      c.fillStyle="#fff";c.beginPath();c.arc(U(x+.09),Y(1.66),U(.045),0,TAU);c.fill();
    }
    // Wheel arches (seen only on the map model; the close shell is cut there).
    for(const x of lay.axles){
      const m=sideU(x);c.fillStyle="#121212";c.beginPath();
      c.ellipse(U(m),Y(S.wheel),U(S.arch),(Y(0)-Y(S.arch)),0,0,TAU);c.fill();
    }
    if(map){
      // Painted glass: dark, lighter toward the top, a hint of seats and heads.
      const glass=(m0,m1,z0,z1)=>{
        const g=c.createLinearGradient(0,Y(z1),0,Y(z0));g.addColorStop(0,"#5d6c76");g.addColorStop(.5,"#25313a");g.addColorStop(1,"#141a1f");
        c.fillStyle=g;c.fillRect(U(Math.min(m0,m1)),Y(z1),Math.abs(U(m1)-U(m0)),Y(z0)-Y(z1));
        c.fillStyle=lv.seat;c.globalAlpha=.35;c.fillRect(U(Math.min(m0,m1)),Y(z0+.35),Math.abs(U(m1)-U(m0)),Y(z0)-Y(z0+.35));c.globalAlpha=1;
      };
      for(const [a,b] of lay.upper)glass(sideU(a),sideU(b),2.98,3.94);
      for(const [a,b] of rows)glass(sideU(a),sideU(b),1.12,2.16);
      glass(S.FC,S.FC-1.0,3.02,4.02);glass(S.FC,S.FC-1.06,1.10,2.20);glass(0,.94,3.04,3.98);
      c.fillStyle="#ffb21c";c.fillRect(U(S.FC-.9),Y(2.78),U(.9),Y(2.44)-Y(2.78));
    }
  }
  function paintHoles(h,lay){
    const {side,round,sideU}=h;
    for(const [a,b] of lay.upper)round(sideU(b+.04),sideU(a-.04),3.0,3.92,.08,{hole:true});
    const rows=h.strip==="near"?lay.near:lay.off;
    for(const [a,b] of rows)round(sideU(b+.07),sideU(a-.07),1.12,2.16,.06,{hole:true});
    if(h.strip==="off")round(sideU(lay.cab[1]+.06),sideU(lay.cab[0]-.02),1.14,2.16,.06,{hole:true});
    if(h.strip==="near")for(const d of [lay.door1,lay.door2])round(sideU(d[1]+.03),sideU(d[0]-.03),.36,2.18,.04,{hole:true});
    round(S.FC-1.0,S.FC+.2,3.03,4.01,.14,{hole:true});
    // The lower windscreen dips toward the centre at the bottom (the "smile").
    const c=h.c;c.save();c.globalCompositeOperation="destination-out";c.beginPath();
    const steps=16;
    for(let i=0;i<=steps;i++){const t=1.04*i/steps;c.lineTo(h.U(S.FC-t),h.Y(smile(t)+.03));}
    c.lineTo(h.U(S.FC-1.04),h.Y(2.18));c.lineTo(h.U(S.FC+.2),h.Y(2.18));c.lineTo(h.U(S.FC+.2),h.Y(1.08));c.fill();c.restore();
    round(-.2,.94,3.05,3.97,.12,{hole:true});
  }
  function paintRoof(c,lv){
    const y0=AH*(1-.98),y1=AH*(1-.8);
    c.fillStyle=lv.roof;c.fillRect(0,y0,AW,y1-y0);
    // Two escape hatches and the seams of the roof panels.
    c.fillStyle="rgba(0,0,0,.18)";
    for(let x=0;x<AW;x+=AW/10)c.fillRect(x,y0,2,y1-y0);
    for(const x of [.28,.62]){c.fillStyle="#8d8f90";c.fillRect(AW*x,y0+(y1-y0)*.3,AW*.045,(y1-y0)*.4);c.fillStyle="#6c6e70";c.fillRect(AW*x+4,y0+(y1-y0)*.3+4,AW*.045-8,(y1-y0)*.4-8);}
    // Gutters between the strips take the roof colour, so filtering never pulls in the skirt.
    c.fillStyle=lv.roof;c.fillRect(0,AH*.2,AW,AH*.01+1);c.fillRect(0,AH*.6,AW,AH*.01+1);
    c.fillStyle="#0b0b0b";c.fillRect(0,0,AW,y0);c.fillRect(AW*.99,0,AW*.01,AH);
  }
  function atlas(modelKey,liveryKey,ad,map){
    const lay=layout(MODELS[modelKey].length),st=stretch(lay.L),lv=LIVERIES[liveryKey];
    const scale=map?.25:1;
    return texture(`bus-atlas/${modelKey}/${liveryKey}/${ad}/${map?"map":"close"}`,AW*scale,AH*scale,(c)=>{
      c.scale(scale,scale);
      for(const strip of ["near","off"]){
        const h=atlasHelpers(c,strip,st);
        paintLivery(h,lv,lay,st);
        paintAd(h,lay,ad,rng(`ad/${ad}/${strip}`));
        paintFixtures(h,lv,lay,map);
        if(!map)paintHoles(h,lay);
      }
      paintRoof(c,lv);
    });
  }

  // Grime on the paint, in the bus's own metres: road spray from below, splashes round the
  // wheels, rain streaks under the windows, dust on the roof. `dirt` and the seed are per bus.
  function grime(material,dirt,seed,axles){
    material.customProgramCacheKey=()=>"hk-bus-grime-v2";
    material.userData.grime={dirt,seed,axles};
    material.onBeforeCompile=s=>{
      s.uniforms.bgDirt={value:dirt};s.uniforms.bgSeed={value:seed%97};s.uniforms.bgAxle={value:axles};
      s.vertexShader="varying vec3 bgPos;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nbgPos=position;");
      s.fragmentShader="varying vec3 bgPos;uniform float bgDirt,bgSeed;uniform float bgAxle[3];\n"+s.fragmentShader
        .replace("#include <map_fragment>",`#include <map_fragment>
          float bgLow=1.-smoothstep(.2,1.3,bgPos.y);
          float bgArc=0.;
          for(int i=0;i<3;i++)bgArc=max(bgArc,1.-smoothstep(.5,1.3,length(vec2(bgPos.x-bgAxle[i],(bgPos.y-.52)*1.2))));
          float bgN=.5+.25*sin(bgPos.x*3.1+bgSeed)*sin(bgPos.y*5.3+bgSeed*.7)+.25*sin(bgPos.x*11.7-bgPos.y*7.3+bgSeed*1.3);
          float bgCol=fract(sin(floor(bgPos.x*6.+bgSeed)*91.7)*4375.85);
          float bgStreak=step(.6,bgCol)*(smoothstep(2.95,2.5,bgPos.y)*smoothstep(2.3,2.45,bgPos.y)+smoothstep(1.1,.75,bgPos.y)*smoothstep(.6,.75,bgPos.y))*.5;
          float bgRoof=smoothstep(4.25,4.4,bgPos.y)*(.45+.3*sin(bgPos.x*1.7+bgSeed)*sin(bgPos.z*3.9));
          float bgRear=smoothstep(-5.8,-6.4,bgPos.x)*smoothstep(1.6,.4,bgPos.y)*.5;
          float bgG=bgDirt*clamp(bgLow*.55+bgArc*.7+bgStreak+bgRoof+bgRear,0.,1.)*(.82+.18*bgN);
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.50,.45,.38),bgG);`)
        .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.85,bgG);");
    };
    return material;
  }

  // ---- Reflections. Without a scene environment the paint and glass would mirror nothing;
  // a small painted street (sky, tower blocks, road) gives them something to reflect.
  function environment(night){
    return once("bus-env/"+night,()=>{
      const t=new T.CanvasTexture(canvas(512,256,(c,W,H)=>{
        const r=rng("env"+night);
        const g=c.createLinearGradient(0,0,0,H);
        if(night){g.addColorStop(0,"#05070c");g.addColorStop(.48,"#1a2232");g.addColorStop(.52,"#2a2a2a");g.addColorStop(1,"#0b0b0b");}
        else{g.addColorStop(0,"#7f9fbf");g.addColorStop(.45,"#e6eef2");g.addColorStop(.52,"#8b8a86");g.addColorStop(1,"#4b4a48");}
        c.fillStyle=g;c.fillRect(0,0,W,H);
        for(let x=0;x<W;){
          const w=14+r()*40,top=H*(.18+r()*.26);
          c.fillStyle=night?`hsl(220,10%,${6+r()*8}%)`:`hsl(${30+r()*180},${6+r()*10}%,${42+r()*30}%)`;
          c.fillRect(x,top,w,H*.5-top);
          c.fillStyle=night?"rgba(255,220,150,.55)":"rgba(40,55,70,.35)";
          for(let y=top+4;y<H*.49;y+=6)for(let k=x+3;k<x+w-3;k+=6)if(r()<(night?.35:.8))c.fillRect(k,y,3,3);
          x+=w+r()*6;
        }
      }));
      t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace;return t;
    });
  }

  // ---- LED displays and plates.
  const AMBER="#ffad1f";
  function led(key,w,h,cols,rows,draw){
    return texture("bus-led/"+key,w,h,(c,W,H)=>{
      c.fillStyle="#050505";c.fillRect(0,0,W,H);
      const m=canvas(cols,rows,(g)=>{g.fillStyle="#000";g.fillRect(0,0,cols,rows);g.fillStyle="#fff";g.textBaseline="middle";draw(g,cols,rows);});
      const data=m.getContext("2d").getImageData(0,0,cols,rows).data;
      const px=W/cols,py=H/rows;
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
        const v=data[(y*cols+x)*4]/255;
        c.fillStyle=v>.45?AMBER:"#1a1206";
        c.beginPath();c.arc((x+.5)*px,(y+.5)*py,Math.min(px,py)*.36,0,TAU);c.fill();
      }
    },{mips:false});
  }
  const CJK="'PingFang HK','Noto Sans CJK TC','Microsoft JhengHei',sans-serif";
  function frontDisplay(route,dest){
    // The band glass spans |y| <= 1.10 and z 2.24 .. 2.98; the display sits in its middle.
    return texture(`bus-band/${route}/${dest.join("|")}`,1024,344,(c,W,H)=>{
      c.fillStyle="#060606";c.fillRect(0,0,W,H);
      const tex=led(`front/${route}/${dest.join("|")}`,W*.84,H*.56,168,36,(g,w,h)=>{
        g.font=`700 24px ${CJK}`;g.textAlign="right";
        const right=w*.60;g.fillText(dest[0],right,13,w*.60);
        g.font="700 9px Arial, sans-serif";g.fillText(dest[1].toUpperCase(),right,30,w*.60);
        g.font="700 34px Arial Narrow, Arial, sans-serif";g.textAlign="left";g.fillText(route,w*.63,19,w*.36);
      });
      c.drawImage(tex.image,W*.08,H*.21);
    },{mips:true});
  }
  function sideDisplay(route,dest){
    return led(`side/${route}/${dest[0]}`,512,96,128,24,(g,w,h)=>{
      g.font=`700 18px Arial Narrow, Arial, sans-serif`;g.textAlign="left";g.fillText(route,2,12);
      g.font=`700 16px ${CJK}`;g.fillText(dest[0],46,12,w-48);
    });
  }
  function rearDisplay(route){
    return led(`rear/${route}`,256,96,64,24,(g,w,h)=>{g.font="700 21px Arial Narrow, Arial, sans-serif";g.textAlign="center";g.fillText(route,w/2,12);});
  }
  function plateTexture(text,rear){
    return texture(`bus-plate/${text}/${rear}`,256,56,(c,W,H)=>{
      c.fillStyle=rear?"#f2c81a":"#f4f4f0";c.fillRect(0,0,W,H);
      c.strokeStyle="#111";c.lineWidth=3;c.strokeRect(2,2,W-4,H-4);
      c.fillStyle="#111";c.font="700 40px 'Arial Narrow', Arial, sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText(text,W/2,H/2+2);
    });
  }
  function plateText(r){
    const letters="ABCDEFGHJKLMNPRSTUVWXYZ";
    return pick(r,["SF","TC","SV","UF","VM","WM","YB","TE","SG","VX","WH","XN"])+" "+String(1000+Math.floor(r()*8999));
  }

  // The outline of a headlamp cluster, in metres round the front from the centre line (t)
  // and height (z): pointed at the inner end, deepest where it wraps the corner.
  const LAMP=[[.63,.75],[.70,.705],[.90,.71],[1.12,.76],[1.32,.83],[1.42,.88],[1.42,1.04],[1.32,1.075],[1.12,1.03],[.90,.95],[.72,.86]];
  // The bottom edge of the lower windscreen: lowest on the centre line, rising into the corners
  // above the lamps.
  const smile=t=>1.05+.26*Math.pow(Math.min(t,1.12)/1.12,2.4);
  function lampPath(c,X,Y){c.beginPath();LAMP.forEach(([t,z],i)=>i?c.lineTo(X(t),Y(z)):c.moveTo(X(t),Y(z)));c.closePath();}

  // ---- Masks for the curved glass: rounded corners and the windscreen smile.
  function glassMask(kind){
    return texture("bus-mask/"+kind,256,128,(c,W,H)=>{
      c.fillStyle="#000";c.fillRect(0,0,W,H);c.fillStyle="#fff";c.beginPath();
      if(kind==="upper")c.roundRect(2,2,W-4,H-4,[24,24,6,6]);
      else if(kind==="rear")c.roundRect(4,4,W-8,H-8,[18,18,10,10]);
      else{
        // lower screen: v up from z 1.00 to 2.24; bottom edge rises toward the corners.
        const z=v=>H-(v-1.0)/1.24*H;
        c.moveTo(4,z(2.21));c.lineTo(W-4,z(2.21));
        for(let i=0;i<=20;i++){const u=1-i/20;c.lineTo(4+(W-8)*u,z(smile(Math.abs(u*2-1)*1.12)));}
        c.closePath();
      }
      c.fill();
    },{srgb:false});
  }
  function lampMask(){
    return texture("bus-mask/lamp",256,96,(c,W,H)=>{
      c.fillStyle="#000";c.fillRect(0,0,W,H);c.fillStyle="#fff";
      // u from 0.62 m (inner end) to 1.42 m round the corner; v up from z .66 to 1.10.
      lampPath(c,t=>(t-.62)/.80*W,z=>H-(z-.66)/.44*H);c.fill();
    },{srgb:false});
  }
  function rearLampTexture(lit){
    return texture("bus-rearlamp/"+lit,128,256,(c,W,H)=>{
      c.fillStyle="#0b0b0b";c.fillRect(0,0,W,H);
      const seg=(y0,y1,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(W*.18,H*(1-y1),W*.64,H*(y1-y0),10);c.fill();};
      seg(.70,.95,lit?"#ff2a1c":"#7a120c");seg(.46,.66,"#c86a08");seg(.26,.42,"#d8d8d0");seg(.05,.22,lit?"#ff3322":"#6d100a");
    });
  }
  function tyreTexture(){
    return texture("bus-tyre",256,256,(c,W,H)=>{
      c.fillStyle="#1d1d1e";c.fillRect(0,0,W,H);
      // Sidewall (v 0 .. .3): a faint ring of moulded lettering.
      c.fillStyle="#262627";for(let x=0;x<W;x+=9)c.fillRect(x,H*(1-.2),5,H*.03);
      // Tread (v .37 .. .63): four grooves and sipes.
      c.fillStyle="#141414";for(const v of [.42,.47,.53,.58])c.fillRect(0,H*(1-v)-2,W,4);
      for(let x=0;x<W;x+=6){c.fillRect(x,H*(1-.63),2,H*.05);c.fillRect(x+3,H*(1-.42),2,H*.05);}
    },{repeat:true});
  }
  function liningTexture(L,rows,lit){
    // One side wall of a deck, x from -L/2 (u 0) to L/2 (u 1), z from floor to ceiling.
    return texture(`bus-lining/${L}/${rows.map(r=>r.join(",")).join(";")}/${lit}`,1024,64,(c,W,H)=>{
      c.fillStyle=lit?"#c9ccce":"#4d5154";c.fillRect(0,0,W,H);
      c.fillStyle=lit?"#9ea3a6":"#33363a";c.fillRect(0,H*.55,W,H*.45);
      c.save();c.globalCompositeOperation="destination-out";
      for(const [a,b] of rows){c.fillRect(W*((b+L/2)/L)+3,H*.06,W*(a-b)/L-6,H*.5);}
      c.restore();
    },{srgb:true});
  }

  // ---- Geometry from the Blender factories, cached per model length.
  function geo(name){return once("geo:"+name,()=>{const f=window[name];if(!f)throw new Error("HK_PROPS.bus: "+name+" is not loaded (src/shared/props/bus-*.js)");return f(T);});}
  function stretched(name,modelKey){
    const L=MODELS[modelKey].length;
    if(L===S.L)return geo(name);
    return once(`geo:${name}/${modelKey}`,()=>{
      const g=geo(name).clone(),p=g.attributes.position,{fwd}=stretch(L);
      for(let i=0;i<p.count;i++)p.setX(i,fwd(p.getX(i)));
      p.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();return g;
    });
  }
  function plane(w,h){return once(`plane/${w}/${h}`,()=>new T.PlaneGeometry(w,h));}

  // ---- Materials, shared where they do not vary per bus.
  const std=(key,o)=>once("mat:"+key,()=>new T.MeshStandardMaterial(o));
  function glassMaterial(kind,night,lit){
    return once(`mat:glass/${kind}/${night}/${lit}`,()=>{
      const m=new T.MeshPhysicalMaterial({color:kind==="side"?"#101a1f":"#1a262b",roughness:.04,metalness:0,
        transparent:true,opacity:kind==="side"?(lit?.4:.72):(lit?.3:.55),envMap:environment(night),envMapIntensity:night?.6:1.8,
        clearcoat:1,clearcoatRoughness:.04,side:T.DoubleSide,depthWrite:false});
      if(kind!=="side")m.alphaMap=glassMask(kind);
      return m;
    });
  }

  function bus(o={},detail){
    const far=detail==="map",seed=o.seed??0,r=rng("bus/"+seed);
    // Choices made from the seed in a fixed order, so an explicit option never shifts the rest.
    const rModel=r(),rLivery=r(),rRoute=r(),rDirt=r(),rAd=r(),rLoad=r(),rShade=r(),rPlate=r();
    let model=o.model??(rModel<.62?"e500mmc-12.8":"e500mmc-12");
    model=ALIAS[model]??model;
    if(!MODELS[model])throw new Error(`HK_PROPS.bus: unknown model "${o.model}". Known: ${[...Object.keys(MODELS),...Object.keys(ALIAS)].join(", ")}`);
    let livery=o.livery??pick(()=>rLivery,["kmb","kmb","kmb","kmb-red","citybus","citybus","citybus-green"]);
    livery=LIVERY_ALIAS[livery]??livery;
    if(!LIVERIES[livery])throw new Error(`HK_PROPS.bus: unknown livery "${o.livery}". Known: ${[...Object.keys(LIVERIES),...Object.keys(LIVERY_ALIAS)].join(", ")}`);
    const route=ROUTES[Math.floor(rRoute*ROUTES.length)];
    const routeNumber=String(o.routeNumber??route[0]);
    const destination=o.destination??[route[1],route[2]];
    const dirt=clamp(o.dirt??(.12+rDirt*.5));
    const lit=Boolean(o.lightsOn);
    const ad=o.ad??(rAd<.55?1+Math.floor(rAd*9)%5:0);
    const load=clamp(o.passengers??(.1+rLoad*.6));
    const plate=o.plate??plateText(rng("plate/"+seed+"/"+rPlate));
    const lv=LIVERIES[livery],lay=layout(MODELS[model].length),L=lay.L;
    const night=lit;

    const group=new T.Group();group.name="prop_bus";
    group.userData.prop={kind:"bus",seed,model,livery,routeNumber,destination,plate,dirt,lightsOn:lit,ad,passengers:load};

    // Paint: one material per bus, so each has its own shade and grime.
    const shade=new T.Color(1,1,1).offsetHSL((rShade-.5)*.012,(rShade-.5)*.06,(rShade-.5)*.05);
    const paint=grime(new T.MeshPhysicalMaterial({map:atlas(model,livery,ad,far),color:shade,
      metalness:far?lv.metal*.5:lv.metal,roughness:lv.rough,clearcoat:far?0:1,clearcoatRoughness:.12,
      envMap:environment(night),envMapIntensity:far?.6:1.0,alphaTest:far?0:.5,side:T.FrontSide}),dirt,seed,lay.axles);
    paint.name="bus-paint";
    const shell=new T.Mesh(stretched(far?"makeHKBusShellMap":"makeHKBusShell",model),paint);
    shell.name="prop_bus_body";group.add(shell);
    if(far)return group;

    const add=(name,g,m,setup)=>{const mesh=new T.Mesh(g,m);mesh.name="prop_bus_"+name;if(setup)setup(mesh);group.add(mesh);return mesh;};
    const shiftFront=st=>st.fwd(S.XF)-S.XF;
    const st=stretch(L),dF=shiftFront(st),dR=st.fwd(S.XR)-S.XR;
    const atFront=m=>{m.position.x=dF;},atRear=m=>{m.position.x=dR;};
    const mirrored=(name,g,m,setup)=>{add(name,g,m,setup);add(name+"_off",g,m,x=>{setup?.(x);x.scale.z=-1;});};

    // Front: glass, destination band, lamps, mirrors, wipers, bumper and plate.
    const env=environment(night);
    add("upper_screen",geo("makeHKBusUpperScreen"),glassMaterial("upper",night,lit),atFront);
    add("lower_screen",geo("makeHKBusLowerScreen"),glassMaterial("lower",night,lit),atFront);
    const bandMap=frontDisplay(routeNumber,destination);
    add("band",geo("makeHKBusBand"),new T.MeshStandardMaterial({color:"#ffffff",map:bandMap,emissiveMap:bandMap,emissive:"#ffffff",
      emissiveIntensity:lit?1.25:.95,roughness:.08,metalness:.1,envMap:env,envMapIntensity:.9}),atFront);
    const lens=std("lamp-lens/"+night,{color:"#2a2c2e",roughness:.05,metalness:.2,transparent:true,opacity:.5,alphaMap:lampMask(),envMap:env,envMapIntensity:1.4,depthWrite:false});
    mirrored("lamp_lens",geo("makeHKBusLampLens"),lens,atFront);
    const chrome=std("chrome/"+night,{color:"#d9dcdf",roughness:.16,metalness:1,envMap:env});
    mirrored("lamp_cups",geo("makeHKBusLampCups"),chrome,atFront);
    const bulb=lit?std("bulb-lit",{color:"#fff8e8",emissive:"#fff3d6",emissiveIntensity:2.2}):std("bulb",{color:"#e8e6df",roughness:.1,metalness:.3,envMap:env});
    mirrored("lamp_bulbs",geo("makeHKBusLampBulbs"),bulb,atFront);
    mirrored("lamp_strip",geo("makeHKBusLampStrip"),std("drl",{color:"#ffffff",emissive:"#f4f8ff",emissiveIntensity:lit?2.4:1.4}),atFront);
    const black=std("black-plastic/"+night,{color:"#151617",roughness:.42,metalness:.1,envMap:env,envMapIntensity:.6});
    add("mirror_arms",geo("makeHKBusMirrorArms"),black,atFront);
    add("mirror_heads",geo("makeHKBusMirrorHeads"),black,atFront);
    add("mirror_glass",geo("makeHKBusMirrorGlass"),std("mirror-glass/"+night,{color:"#4a5358",roughness:.05,metalness:1,envMap:env,envMapIntensity:.9}),atFront);
    add("wipers",geo("makeHKBusWipers"),std("wiper",{color:"#1a1a1a",roughness:.7}),atFront);
    const trim=std("bumper/"+livery+"/"+night,{color:lv.dark,roughness:.5,metalness:lv.metal*.6,envMap:env,envMapIntensity:.7});
    add("front_bumper",geo("makeHKBusFrontBumper"),trim,atFront);
    add("rear_bumper",geo("makeHKBusRearBumper"),trim,atRear);
    const plateFront=add("plate_front",plane(.52,.115),std("plate/"+plate,{map:plateTexture(plate,false),roughness:.4}),m=>{
      m.position.set(S.XF+dF+.026,.39,0);m.rotation.y=Math.PI/2;});
    add("plate_rear",plane(.52,.115),std("plate-r/"+plate,{map:plateTexture(plate,true),roughness:.4}),m=>{
      m.position.set(S.XR+dR-.026,.39,0);m.rotation.y=-Math.PI/2;});
    // Rear: window, route number, lamps, engine louvres.
    add("rear_screen",geo("makeHKBusRearScreen"),glassMaterial("rear",night,lit),atRear);
    const rearLed=rearDisplay(routeNumber);
    add("rear_display",plane(.62,.24),new T.MeshStandardMaterial({color:"#fff",map:rearLed,emissiveMap:rearLed,emissive:"#fff",emissiveIntensity:1,roughness:.1}),m=>{
      m.position.set(S.XR+dR-.008,2.46,0);m.rotation.y=-Math.PI/2;});
    mirrored("rear_lamp",geo("makeHKBusRearLamp"),std("rear-lamp/"+lit,{map:rearLampTexture(lit),emissiveMap:rearLampTexture(lit),emissive:"#fff",emissiveIntensity:lit?1.6:.15,roughness:.1,envMap:env}),atRear);
    add("grille",geo("makeHKBusGrille"),std("grille",{color:"#2b2d2f",roughness:.55,metalness:.4}),atRear);
    add("arch_trim",stretched("makeHKBusArchTrim",model),std("rubber",{color:"#111111",roughness:.8}));

    // Side glass: one flush pane along each window band and each door leaf.
    const sideGlass=glassMaterial("side",night,lit);
    const pane=(x0,x1,z0,z1,near,inset=0)=>{
      const w=halfWidth((z0+z1)/2)+.006-inset,m=new T.Mesh(plane(1,1),sideGlass);
      m.scale.set(x0-x1,z1-z0,1);m.position.set((x0+x1)/2,(z0+z1)/2,near?-w:w);
      const tilt=(halfWidth(z0)-halfWidth(z1))/(z1-z0);m.rotation.set(near?tilt:-tilt,near?Math.PI:0,0);
      m.name="prop_bus_glass";group.add(m);
    };
    for(const near of [true,false])pane(L/2-.34,-L/2+.24,2.93,3.98,near);
    pane(lay.door1[1]-.03,lay.door2[0]+.03,1.07,2.21,true);pane(lay.door2[1]-.03,-L/2+.36,1.07,2.21,true);
    pane(L/2-.34,-L/2+.36,1.07,2.21,false);
    for(const d of [lay.door1,lay.door2]){
      const mid=(d[0]+d[1])/2;
      pane(d[0]-.03,mid+.01,.38,2.18,true,.03);pane(mid-.01,d[1]+.03,.38,2.18,true,.03);
      add("door_seal",plane(.05,1.8),black,m=>{m.position.set(mid,1.28,-halfWidth(1.3)+.02);m.rotation.y=Math.PI;});
    }
    const sideLed=sideDisplay(routeNumber,destination);
    add("side_display",plane(lay.sideDisplay[0]-lay.sideDisplay[1],.22),new T.MeshStandardMaterial({color:"#fff",map:sideLed,emissiveMap:sideLed,emissive:"#fff",emissiveIntensity:1,roughness:.2}),m=>{
      m.position.set((lay.sideDisplay[0]+lay.sideDisplay[1])/2,1.96,-halfWidth(1.96)+.035);m.rotation.y=Math.PI;});

    // Wheels: single front and tag wheels, twin wheels on the drive axle.
    const tyreMat=std("tyre",{map:tyreTexture(),roughness:.92,metalness:0});
    const rimFront=std("rim-front/"+night,{color:"#c6c9cc",roughness:.22,metalness:.9,envMap:env});
    const rimRear=std("rim-rear",{color:"#8f9497",roughness:.45,metalness:.6});
    const wheels=[];
    lay.axles.forEach((x,i)=>{for(const side of [-1,1]){
      const out=1.275-.16;wheels.push({x,z:side*out,side,kind:i===0?"front":i===1?"rear":"front",turn:i===0?(r()-.5)*.08:0});
      if(i===1)wheels.push({x,z:side*(out-.31),side,kind:"inner"});
    }});
    const tyres=new T.InstancedMesh(geo("makeHKBusTyre"),tyreMat,wheels.length);tyres.name="prop_bus_tyres";
    const rimsF=new T.InstancedMesh(geo("makeHKBusRimFront"),rimFront,wheels.filter(w=>w.kind==="front").length);rimsF.name="prop_bus_rims";
    const rimsR=new T.InstancedMesh(geo("makeHKBusRimRear"),rimRear,wheels.filter(w=>w.kind!=="front").length);rimsR.name="prop_bus_rims_rear";
    const M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();
    let ti=0,fi=0,ri=0;
    for(const w of wheels){
      // Blender +Y (outer face) is three.js -Z: nearside wheels as they are, offside turned round.
      e.set(0,(w.side<0?0:Math.PI)+(w.turn??0),(seed*1.7+ti)%TAU);q.setFromEuler(e);
      M.compose(new T.Vector3(w.x,S.wheel,w.z),q,new T.Vector3(1,1,1));
      tyres.setMatrixAt(ti++,M);
      if(w.kind==="front")rimsF.setMatrixAt(fi++,M);else rimsR.setMatrixAt(ri++,M);
    }
    group.add(tyres,rimsF,rimsR);

    // Interior: decks, wall linings with the window openings, ceiling lights, seats,
    // stairs, poles and passengers; seen through the glass.
    const floorLow=.40,floorUp=2.30;
    const deckMat=std("deck-floor",{color:"#3b4047",roughness:.8});
    const lining=(rows,lowDeck)=>new T.MeshStandardMaterial({map:liningTexture(L,rows,lit),alphaTest:.5,side:T.DoubleSide,roughness:.8,
      emissive:lit?"#e9eef0":"#000",emissiveIntensity:lit?.6:0,emissiveMap:lit?liningTexture(L,rows,lit):null});
    const wall=(x0,x1,z0,z1,y,material)=>add("lining",plane(1,1),material,m=>{m.scale.set(x0-x1,z1-z0,1);m.position.set((x0+x1)/2,(z0+z1)/2,y);});
    const fullRows=lay.upper;
    const upperMat=lining(fullRows),nearMat=lining([...lay.near,lay.door1,lay.door2]),offMat=lining([lay.cab,...lay.off]);
    wall(L/2-.45,-L/2+.3,floorUp,4.24,-1.21,upperMat);wall(L/2-.45,-L/2+.3,floorUp,4.24,1.21,upperMat);
    wall(L/2-.45,-L/2+.3,floorLow,2.24,-1.22,nearMat);wall(L/2-.45,-L/2+.3,floorLow,2.24,1.22,offMat);
    add("floor_low",plane(L-.6,2.42),deckMat,m=>{m.rotation.x=-Math.PI/2;m.position.set(0,floorLow,0);});
    add("floor_up",plane(L-.5,2.42),deckMat,m=>{m.rotation.x=-Math.PI/2;m.position.set(0,floorUp,0);});
    const ceiling=std("ceiling/"+lit,{color:lit?"#f2f4f4":"#6d7174",emissive:lit?"#ffffff":"#000",emissiveIntensity:lit?1.1:0,roughness:.7,side:T.DoubleSide});
    add("ceiling_low",plane(L-.6,2.42),ceiling,m=>{m.rotation.x=Math.PI/2;m.position.set(0,2.24,0);});
    add("ceiling_up",plane(L-.5,2.3),ceiling,m=>{m.rotation.x=Math.PI/2;m.position.set(0,4.22,0);});
    const strip=std("light-strip/"+lit,{color:"#fff",emissive:"#f3f7ff",emissiveIntensity:lit?2.2:.5});
    for(const [z,y] of [[2.22,-.9],[2.22,.9],[4.20,-.85],[4.20,.85]])add("light",plane(L-1.2,.08),strip,m=>{m.rotation.x=Math.PI/2;m.position.set(0,z,y);});
    add("stairs",new T.BoxGeometry(2.3,.5,.85),std("stairs",{color:"#1c1f22",roughness:.85}),m=>{m.position.set((lay.stairs[0]+lay.stairs[1])/2,floorLow+.95,.74);m.rotation.z=-.66;});
    // The cab: dashboard and the yellow rail across the upper-deck front window.
    add("dash",new T.BoxGeometry(.5,.32,1.9),std("dash",{color:"#22262a",roughness:.7}),m=>{m.position.set(L/2-.38,1.05,.15);});
    add("front_rail",once("front-rail",()=>new T.CylinderGeometry(.02,.02,2.2,6).rotateX(Math.PI/2)),std("pole/"+lv.pole,{color:lv.pole,roughness:.4,metalness:.2}),m=>{m.position.set(L/2-.5,floorUp+.92,0);});
    // Seats.
    const seatSpots=[];
    const pitch=.74;
    for(let x=L/2-.95;x>-L/2+.5;x-=pitch){
      for(const side of [-1,1]){
        if(side>0&&x<lay.stairs[0]+.2&&x>lay.stairs[1])continue;
        seatSpots.push({x,y:side,deck:floorUp});
      }
    }
    for(let x=lay.door1[1]-.75;x>-L/2+.5;x-=pitch){
      for(const side of [-1,1]){
        if(side<0&&x<lay.door2[0]+.3&&x>lay.door2[1]-.25)continue;          // exit door
        if(side>0&&x<lay.door2[0]+.4&&x>lay.door2[1]-.4)continue;           // wheelchair bay
        if(side>0&&x<lay.stairs[0]+.2&&x>lay.stairs[1]-.1)continue;         // stairs
        if(side<0&&x>lay.door1[1]-1.1)continue;
        seatSpots.push({x,y:side,deck:x<lay.rearDeck?floorLow+.36:floorLow});
      }
    }
    const seatMat=std("seat/"+lv.seat+"/"+lit,{color:lv.seat,roughness:.85,emissive:lit?lv.seat:"#000",emissiveIntensity:lit?.3:0});
    const seats=new T.InstancedMesh(geo("makeHKBusSeat"),seatMat,seatSpots.length);seats.name="prop_bus_seats";
    const rails=new T.InstancedMesh(geo("makeHKBusSeatRail"),std("pole/"+lv.pole,{color:lv.pole,roughness:.4,metalness:.2}),seatSpots.length);rails.name="prop_bus_seat_rails";
    const rp=rng("load/"+seed);
    const riders=[];
    seatSpots.forEach((s,i)=>{
      // Seat origin at the aisle end; nearside seats extend to -Z, offside to +Z.
      // The Blender seat runs to +Y (Blender), i.e. -Z: flip for the offside.
      M.compose(new T.Vector3(s.x,s.deck,s.y*.22),q.identity(),new T.Vector3(1,1,s.y<0?1:-1));
      seats.setMatrixAt(i,M);rails.setMatrixAt(i,M);
      for(const k of [.22,.66])if(rp()<load)riders.push({x:s.x-.02,y:s.y*(.22+k),z:s.deck+.47});
    });
    riders.push({x:L/2-1.15,y:.62,z:floorLow+.55});                                   // the driver
    group.add(seats,rails);
    if(riders.length){
      const people=new T.InstancedMesh(geo("makeHKBusPassenger"),std("passenger",{color:"#ffffff",roughness:.8}),riders.length);
      people.name="prop_bus_passengers";
      const tones=["#25282c","#b9b7b1","#2c3c52","#55595d","#6e2a2a","#8f826b","#33493a","#18181a","#9aa1a8","#3b3330"];
      riders.forEach((p,i)=>{
        e.set(0,(rp()-.5)*.6,0);q.setFromEuler(e);
        M.compose(new T.Vector3(p.x,p.z,p.y),q,new T.Vector3(1,.92+rp()*.16,1));people.setMatrixAt(i,M);
        people.setColorAt(i,new T.Color(pick(rp,tones)));
      });
      group.add(people);
    }
    // Yellow poles at the doors and the stairhead.
    const poleSpots=[[lay.door1[1]-.1,-.9],[lay.door1[0]-.2,-.95],[lay.door2[0]+.15,-.95],[lay.door2[1]-.15,-.95],[lay.door2[0],0],[lay.stairs[1],.25]];
    const poles=new T.InstancedMesh(once("pole-geo",()=>new T.CylinderGeometry(.018,.018,1,6)),std("pole/"+lv.pole,{color:lv.pole,roughness:.4,metalness:.2}),poleSpots.length*2);
    poles.name="prop_bus_poles";
    poleSpots.forEach(([x,y],i)=>{
      M.compose(new T.Vector3(x,(floorLow+2.24)/2,y),q.identity(),new T.Vector3(1,2.24-floorLow,1));poles.setMatrixAt(i*2,M);
      M.compose(new T.Vector3(x-.3,(floorUp+4.22)/2,y*.4),q.identity(),new T.Vector3(1,4.22-floorUp,1));poles.setMatrixAt(i*2+1,M);
    });
    group.add(poles);
    // Chassis and shadow under the body.
    add("chassis",new T.BoxGeometry(L-1.2,.18,2.1),std("chassis",{color:"#151515",roughness:.9}),m=>{m.position.y=.25;});
    add("contact",plane(L+.6,3.0),once("bus-contact",()=>new T.MeshBasicMaterial({map:texture("bus-contact",128,64,(c,W,H)=>{
      c.filter="blur(8px)";c.fillStyle="rgba(0,0,0,.9)";c.fillRect(14,12,W-28,H-24);}),transparent:true,opacity:.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})),m=>{
      m.rotation.x=-Math.PI/2;m.position.y=.012;m.renderOrder=-1;});
    return group;
  }

  P.bus=bus;
  P.busModels=[...Object.keys(MODELS)];
  P.liveries=[...Object.keys(LIVERIES)];
})();
