// Hong Kong double-deck bus: Alexander Dennis Enviro500 MMC, the type that makes up most of
// the KMB and Citybus fleets, in its 12.8 m and 12 m tri-axle lengths.
//
//   HK_PROPS.bus({model,livery,routeNumber,destination,plate,dirt,lightsOn,passengers,ad,seed},detail)
//
// The shapes are original Blender rebuilds (studio/tools/hk-bus.py). The distant ("map")
// shell is kept in this file; the close model's meshes come from bus-shell.js, bus-parts.js
// and bus-gear.js, which only the close tier needs. This file paints the liveries, windows, LED destination
// displays and plates, places the glass, seats, passengers and wheels, and gives each bus its
// own paint shade, grime, route and load. The same options and seed always give the same bus.
// Front toward +X, nearside (doors, kerb) toward -Z, base at the origin, metres. "map" is the
// light distant model: the same shell outline and livery, painted windows, no interior.
// Needs core.js (HK_PROPS.lib), loaded with it. See docs/props.md.
window.HK_PROPS=window.HK_PROPS||{};
(()=>{
  "use strict";
  const {T,TAU,clamp,rng,once,painted}=window.HK_PROPS.lib;
  const P=window.HK_PROPS;
  const pick=(r,list)=>list[Math.floor(r()*list.length)%list.length];
  function canvas(w,h,paint){const c=document.createElement("canvas");c.width=w;c.height=h;paint(c.getContext("2d"),w,h);return c;}
  // HK_PROPS.lib's painted textures, clamped by default here (atlases, displays, masks).
  function texture(key,w,h,paint,{srgb=true,repeat=false,mips=true}={}){
    return once("bus-tex:"+key,()=>{
      const t=painted("bus/"+key,w,h,paint,{srgb,repeat});
      if(!mips){t.generateMipmaps=false;t.minFilter=T.LinearFilter;}
      return t;
    });
  }

  // ---- Shape constants, SHARED with studio/tools/hk_bus_shape.py and hk-bus.py.
  const S={L:12.8,H:4.40,XF:6.40,XR:-6.40,axles:[3.75,-2.50,-3.90],wheel:.52,arch:.60,
    rcf:.42,rcr:.40,strip:15.6,
    upperScreen:[1.06,2.98,4.06],band:[1.10,2.24,2.98],lowerScreen:[1.12,1.00,2.24],rearScreen:[.98,3.00,4.02]};
  // Corners are their true arc length in the unrolled atlas (hk_bus_shape.K and FC).
  S.K=1.275-S.XR+S.rcr*(Math.PI/2-2);S.FC=S.K+S.XF+1.275+S.rcf*(Math.PI/2-2);
  const BOTTOM=.28;
  const quarter=(depth,top,z)=>z>=top?0:depth*(1-Math.sqrt(Math.max(1-Math.min((top-z)/(top-BOTTOM),1)**2,0)));
  function halfWidth(z){
    let w=1.275-quarter(.06,.48,z);
    if(z>2.55)w-=(Math.min(z,4.0)-2.55)/1.45*.028;
    const R=.26,top=S.H-R;if(z>top){const d=Math.min(z-top,R);w-=R-Math.sqrt(Math.max(R*R-d*d,0));}
    return w;
  }
  const frontX=z=>z<.95?S.XF-quarter(.20,.62,z):z<1?S.XF-(z-.95)*.4:z<2.22?6.38-(z-1)*.072:z<2.95?6.292-(z-2.22)*.03:z<4.02?6.27-(z-2.95)*.1:6.163-.38+Math.sqrt(Math.max(.38*.38-(z-4.02)**2,0));
  const rearX=z=>z<.55?S.XR+quarter(.14,.55,z):z<=S.H-.42?S.XR:S.XR+.42-Math.sqrt(Math.max(.42*.42-(z-S.H+.42)**2,0));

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
    // The side windows and doors start behind the rounded front corner (radius .42).
    const door1=[f-.56,f-1.68],door2=[axles[1]+2.35,axles[1]+1.2];
    return {L,axles,door1,door2,
      upper:bays(f-.58,r+.50,1.32),
      near:[...bays(f-1.78,door2[0]-.06,1.2),...bays(door2[1]-.06,r+.52,1.30)],
      off:[[f-.58,f-1.70],...bays(f-1.76,r+.52,1.28)],
      cab:[f-.58,f-1.70],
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
      // The MMC front (photo p052): champagne all the way down between the lamps, a
      // darker bronze bumper that rises round the corners to meet the lamps.
      front(0,1.7,.28,1.0,lv.paint);
      const c=h.c;c.fillStyle=lv.skirt;c.beginPath();c.moveTo(h.U(S.FC),h.Y(.28));
      for(const [t,z] of [[0,.36],[.50,.36],[.60,.44],[.74,.56],[.95,.60],[1.20,.66],[1.40,.74],[1.55,.72],[1.75,.62],[1.75,.28]])c.lineTo(h.U(S.FC-t),h.Y(z));
      c.closePath();c.fill();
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
    // Between the doors on the nearside; behind the little stair window on the offside.
    const near=h.strip==="near",x0=near?lay.door2[0]-.1:-lay.L/2+1.1,x1=near?lay.door1[1]-.25:lay.stairs[1]+.25;
    const c=h.c,X0=h.U(h.sideU(x0)),X1=h.U(h.sideU(x1)),Y0=h.Y(2.86),Y1=h.Y(2.32),W=X1-X0,H=Y1-Y0;
    c.save();c.beginPath();c.rect(X0,Y0,W,H);c.clip();
    // The texture runs from tail to nose on both sides, so on the nearside (nose to the
    // left) it is seen in reverse: draw the poster turned over there, or its words mirror.
    if(near){c.translate(X0+X1,0);c.scale(-1,1);}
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
    // Black frit: the glazing reads as one dark band along each deck, pillars included
    // (the glass covers it), and wraps the front corners into the windscreens.
    const FRIT="#0b0c0d";
    h.rect(sideU(lay.L/-2+.44),S.FC,2.93,3.98,FRIT);
    const rows=h.strip==="near"?lay.near:lay.off;
    if(h.strip==="near")side(lay.door1[1]-.02,lay.L/-2+.46,1.08,2.20,FRIT);
    else h.rect(sideU(lay.L/-2+.46),S.FC,1.08,2.20,FRIT);
    front(0,1.12,1.0,2.26,FRIT);front(0,1.10,2.24,2.98,FRIT);front(0,1.06,2.98,4.07,FRIT);
    // Rear (Commons rear photographs): the upper deck is one big window with the route
    // display low in it, marker lamps at its lower corners, a notice panel, a framed
    // louvred engine-bay vent, a black badge strip, then the engine door between the
    // vertical lamp clusters.
    rear(0,.98,2.96,4.10,FRIT);
    for(const [t,col] of [[1.02,"#7a1a12"],[.90,"#a8590c"]]){c.fillStyle=col;c.beginPath();c.arc(U(t),Y(2.92),U(.035),0,TAU);c.fill();}
    rear(0,.86,2.26,2.80,"rgba(240,240,236,.5)");
    c.fillStyle="rgba(30,30,30,.35)";for(let i=0;i<5;i++)for(const t of [.1,.45])c.fillRect(U(t),Y(2.70-i*.09),U(.26-i%2*.08),2);
    rear(0,.92,1.52,2.20,"#6f7173");
    for(let z=1.56;z<2.16;z+=.04){rear(0,.88,z,z+.016,"rgba(0,0,0,.55)");rear(0,.88,z+.016,z+.022,"rgba(255,255,255,.22)");}
    h.round(-.8,.76,1.25,1.43,.09,{color:"#141414"});
    // Lamp backs and bumpers.
    c.fillStyle="#0a0a0a";lampPath(c,t=>U(S.FC-t),Y);c.fill();
    // Front centre: a shallow moulded recess between the lamps (the bar sits on its top
    // edge), a seam either side of the bumper, and a fog lamp low on each corner.
    h.round(S.FC-.54,S.FC+.54,.69,.81,.05,{color:"rgba(255,255,255,.12)"});
    c.fillStyle="#1a1a1a";c.beginPath();c.arc(U(S.FC-1.22),Y(.47),U(.05),0,TAU);c.fill();
    c.fillStyle="#c9cac6";c.beginPath();c.arc(U(S.FC-1.22),Y(.47),U(.032),0,TAU);c.fill();
    h.round(.985,1.355,.47,1.11,.05,{color:"#4a0f0b"});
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
      glass(S.FC,S.FC-1.0,3.02,4.02);glass(S.FC,S.FC-1.06,1.10,2.20);glass(0,.92,3.02,4.04);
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
    round(-.2,.92,3.02,4.04,.12,{hole:true});
    // A small window over the stairs on the offside, between the decks.
    if(h.strip==="off")round(sideU(lay.stairs[0]-.5),sideU(lay.stairs[1]+.4),2.36,2.84,.06,{hole:true});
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
  // Relief for the close paint, in the same unrolled layout: mid grey is the panel surface,
  // darker is recessed (joints, rubbers, louvres), lighter stands proud (arch lips, rubbing
  // strips).
  function bumpAtlas(modelKey){
    const lay=layout(MODELS[modelKey].length),st=stretch(lay.L);
    return texture(`bus-bump/${modelKey}`,AW,AH,(c)=>{
      c.fillStyle="#808080";c.fillRect(0,0,AW,AH);
      for(const strip of ["near","off"]){
        const h=atlasHelpers(c,strip,st),{U,Y,side,rear,front,sideU}=h;
        const line=(m0,m1,z,w,col)=>{c.fillStyle=col;c.fillRect(U(Math.min(m0,m1)),Y(z)-w/2,Math.abs(U(m1)-U(m0)),w);};
        const vline=(m,z0,z1,w,col)=>{c.fillStyle=col;c.fillRect(U(m)-w/2,Y(z1),w,Y(z0)-Y(z1));};
        // Horizontal joints: skirt, waist, between the decks, cant rail.
        for(const z of [.62,1.04,2.30,2.90,4.02])line(.2,S.FC-.05,z,3,"#4a4a4a");
        line(sideU(lay.L/-2+.5),sideU(lay.L/2-.5),.70,6,"#a8a8a8");       // rubbing strip
        // Vertical joints of the side panels, lower deck and between the decks.
        for(let x=-5.6;x<5.4;x+=1.32){vline(sideU(x),.3,1.04,3,"#4a4a4a");vline(sideU(x+.66),2.30,2.90,2,"#5a5a5a");}
        // Window rubbers round every opening.
        const rubber=(m0,m1,z0,z1,r)=>{c.strokeStyle="#3c3c3c";c.lineWidth=5;c.beginPath();
          c.roundRect(U(Math.min(m0,m1)),Y(z1),Math.abs(U(m1)-U(m0)),Y(z0)-Y(z1),U(r));c.stroke();};
        for(const [a,b] of lay.upper)rubber(sideU(b+.04),sideU(a-.04),3.0,3.92,.08);
        for(const [a,b] of strip==="near"?lay.near:lay.off)rubber(sideU(b+.07),sideU(a-.07),1.12,2.16,.06);
        if(strip==="near")for(const d of [lay.door1,lay.door2])rubber(sideU(d[1]+.03),sideU(d[0]-.03),.36,2.18,.04);
        // Arch lips: a raised ring round each wheel opening.
        for(const x of lay.axles){c.strokeStyle="#b4b4b4";c.lineWidth=7;c.beginPath();
          c.ellipse(U(sideU(x)),Y(S.wheel),U(S.arch+.05),Y(0)-Y(S.arch+.05),0,Math.PI,TAU);c.stroke();}
        // Rear: louvres and the engine-bay door; front: the lower panel joint.
        for(let z=1.56;z<2.16;z+=.04)rear(0,.88,z,z+.016,"#383838");
        line(0,.92,1.52,4,"#a0a0a0");line(0,.92,2.20,4,"#a0a0a0");vline(.92,1.52,2.20,4,"#a0a0a0");
        line(0,1.1,1.32,3,"#4a4a4a");line(0,1.1,.58,3,"#4a4a4a");vline(1.1,.58,1.32,3,"#4a4a4a");
        line(S.FC-.56,S.FC,.36,3,"#4a4a4a");line(S.FC-1.0,S.FC,.98,3,"#4a4a4a");vline(S.FC-.56,.28,.66,3,"#4a4a4a");
        c.strokeStyle="#4a4a4a";c.lineWidth=4;c.beginPath();c.roundRect(U(S.FC-.54),Y(.81),U(1.08),Y(.69)-Y(.81),U(.05));c.stroke();
        // Roof seams: the strip above the cant rail belongs to the roof row.
      }
      c.fillStyle="#808080";c.fillRect(0,0,AW,AH*(1-.79));
      for(let x=0;x<AW;x+=AW/10){c.fillStyle="#5a5a5a";c.fillRect(x,AH*(1-.98),3,AH*.18);}
    },{srgb:false});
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
  // Headlamp cluster, unrolled t round the corner and z: a teardrop whose inner tip is low
  // and which sweeps up the curved corner to meet the bottom of the windscreen.
  const LAMP=[[.58,.70],[.64,.645],[.80,.63],[1.0,.66],[1.2,.73],[1.38,.82],[1.47,.92],[1.47,1.04],[1.36,1.10],[1.15,1.07],[.95,1.0],[.76,.88]];
  // The bottom edge of the lower windscreen: lowest on the centre line, rising into the corners
  // above the lamps.
  const smile=t=>1.03+.08*Math.pow(Math.min(t,1.12)/1.12,2);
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
      // u from 0.56 m (inner end) to 1.48 m round the corner; v up from z .60 to 1.12.
      lampPath(c,t=>(t-.56)/.92*W,z=>H-(z-.60)/.52*H);c.fill();
    },{srgb:false});
  }
  function rearLampTexture(lit){
    return texture("bus-rearlamp/"+lit,128,256,(c,W,H)=>{
      c.fillStyle="#5c140f";c.fillRect(0,0,W,H);
      // Four round lamps stacked up the corner: indicator, tail/stop, reversing, fog.
      // The lens is .38 m round the corner by .62 m tall: ellipses in texture space are round.
      const rx=W*.07/.38,ry=H*.07/.62;
      const lamp=(v,col)=>{const y=H*(1-v);c.fillStyle="#3a0c09";c.beginPath();c.ellipse(W*.5,y,rx,ry,0,0,TAU);c.fill();
        const g=c.createRadialGradient(W*.46,y-ry*.3,1,W*.5,y,rx*.8);g.addColorStop(0,"#ffffff");g.addColorStop(.3,col);g.addColorStop(1,col);
        c.fillStyle=g;c.beginPath();c.ellipse(W*.5,y,rx*.8,ry*.8,0,0,TAU);c.fill();};
      lamp(.86,"#d9700a");lamp(.62,lit?"#ff2a1c":"#8a160e");lamp(.38,"#d8d8d0");lamp(.14,lit?"#ff3322":"#741209");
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
      c.fillStyle=lit?"#c9ccce":"#2b2e31";c.fillRect(0,0,W,H);
      c.fillStyle=lit?"#9ea3a6":"#1d1f22";c.fillRect(0,H*.55,W,H*.45);
      c.save();c.globalCompositeOperation="destination-out";
      for(const [a,b] of rows){c.fillRect(W*((b+L/2)/L)+3,H*.06,W*(a-b)/L-6,H*.5);}
      c.restore();
    },{srgb:true});
  }

  // ---- Geometry from the Blender factories, cached per model length.
  // The distant model's shell is kept here, so the map tier needs no mesh file; the close
  // model's meshes come from bus-shell.js, bus-parts.js and bus-gear.js (close tier only).
  // <blender map shell>
  // Distant body shell, written by studio/tools/hk-bus.py; do not edit.
  const MAP_SHELL=T=>{
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute([-62600,2800,0,-63827,4200,-4361,-62600,2800,-4075,-63827,4200,-8722,-62600,2800,-8150,-62655,4200,-11551,-61428,2800,-10978,-59827,4200,-12722,-58600,2800,-12150,-39953,4200,-12722,-39200,2800,-12150,-39200,2800,-12150,-20079,4200,-12722,-19800,2800,-12150,-19800,2800,-12150,-205,4200,-12722,-400,2800,-12150,19669,4200,-12722,19000,2800,-12150,19000,2800,-12150,39543,4200,-12722,38400,2800,-12150,38400,2800,-12150,59417,4200,-12722,57800,2800,-12150,61517,4200,-12160,59900,2800,-11587,63055,4200,-10622,61437,2800,-10050,63617,4200,-8522,62000,2800,-7950,63617,4200,-4261,62000,2800,-3975,63617,4200,0,62000,2800,0,62000,2800,0,63617,4200,4261,62000,2800,3975,63617,4200,8522,62000,2800,7950,63055,4200,10622,61437,2800,10050,61517,4200,12160,59900,2800,11587,59417,4200,12722,57800,2800,12150,39543,4200,12722,38400,2800,12150,19669,4200,12722,19000,2800,12150,-205,4200,12722,-400,2800,12150,-20079,4200,12722,-19800,2800,12150,-39953,4200,12722,-39200,2800,12150,-59827,4200,12722,-58600,2800,12150,-62655,4200,11551,-61428,2800,10978,-63827,4200,8722,-62600,2800,8150,-63827,4200,4361,-62600,2800,4075,-63827,4200,0,-62600,2800,0,-63827,4200,0,-64000,6200,-4375,-64000,6200,-8750,-62828,6200,-11578,-60000,6200,-12750,-40033,6200,-12750,-20067,6200,-12750,-20079,4200,-12722,-100,6200,-12750,19867,6200,-12750,39833,6200,-12750,39543,4200,-12722,59800,6200,-12750,61900,6200,-12187,63437,6200,-10650,64000,6200,-8550,64000,6200,-4275,64000,6200,0,63617,4200,0,64000,6200,4275,64000,6200,8550,63437,6200,10650,61900,6200,12187,59800,6200,12750,39833,6200,12750,19867,6200,12750,-100,6200,12750,-20067,6200,12750,-40033,6200,12750,-60000,6200,12750,-62828,6200,11578,-64000,6200,8750,-64000,6200,4375,-64000,6200,0,-64000,6200,0,-64000,9500,-4375,-64000,9500,-8750,-62828,9500,-11578,-60000,9500,-12750,-40033,9500,-12750,-20067,9500,-12750,-100,9500,-12750,19867,9500,-12750,39833,9500,-12750,59800,9500,-12750,61900,9500,-12187,63437,9500,-10650,64000,9500,-8550,64000,9500,-4275,64000,9500,0,64000,6200,0,64000,9500,4275,64000,9500,8550,63437,9500,10650,61900,9500,12187,59800,9500,12750,39833,9500,12750,19867,9500,12750,-100,9500,12750,-20067,9500,12750,-40033,9500,12750,-60000,9500,12750,-62828,9500,11578,-64000,9500,8750,-64000,9500,4375,-64000,9500,0,-64000,9500,0,-64000,10000,-4375,-64000,10000,-8750,-62828,10000,-11578,-60000,10000,-12750,-40067,10000,-12750,-20133,10000,-12750,-200,10000,-12750,19733,10000,-12750,39667,10000,-12750,59600,10000,-12750,61700,10000,-12187,63237,10000,-10650,63800,10000,-8550,63800,10000,-4275,63800,10000,0,64000,9500,0,63800,10000,4275,63800,10000,8550,63237,10000,10650,61700,10000,12187,59600,10000,12750,39667,10000,12750,19733,10000,12750,-200,10000,12750,-20133,10000,12750,-40067,10000,12750,-60000,10000,12750,-62828,10000,11578,-64000,10000,8750,-64000,10000,4375,-64000,10000,0,-64000,10000,0,-64000,22200,-4375,-64000,22200,-8750,-62828,22200,-11578,-60000,22200,-12750,-40213,22200,-12750,-20427,22200,-12750,-640,22200,-12750,19147,22200,-12750,38933,22200,-12750,58720,22200,-12750,60820,22200,-12187,62357,22200,-10650,62920,22200,-8550,62920,22200,-4275,62920,22200,0,63800,10000,0,62920,22200,4275,62920,22200,8550,62357,22200,10650,60820,22200,12187,58720,22200,12750,38933,22200,12750,19147,22200,12750,-640,22200,12750,-20427,22200,12750,-40213,22200,12750,-60000,22200,12750,-62828,22200,11578,-64000,22200,8750,-64000,22200,4375,-64000,22200,0,-64000,22200,0,-64000,29500,-4336,-64000,29500,-8673,-62828,29500,-11501,-60000,29500,-12673,-40250,29500,-12673,-20500,29500,-12673,-750,29500,-12673,19000,29500,-12673,38750,29500,-12673,58500,29500,-12673,60600,29500,-12110,62137,29500,-10573,62700,29500,-8473,62700,29500,-4236,62700,29500,0,62920,22200,0,62700,29500,4236,62700,29500,8473,62137,29500,10573,60600,29500,12110,58500,29500,12673,38750,29500,12673,19000,29500,12673,-750,29500,12673,-20500,29500,12673,-40250,29500,12673,-60000,29500,12673,-62828,29500,11501,-64000,29500,8673,-64000,29500,4336,-64000,29500,0,-64000,29500,0,-64000,36000,-4274,-64000,36000,-8547,-62828,36000,-11376,-60000,36000,-12547,-40358,36000,-12547,-20717,36000,-12547,-1075,36000,-12547,18567,36000,-12547,38208,36000,-12547,57850,36000,-12547,59950,36000,-11985,61487,36000,-10447,62050,36000,-8347,62050,36000,-4174,62050,36000,0,62700,29500,0,62050,36000,4174,62050,36000,8347,61487,36000,10447,59950,36000,11985,57850,36000,12547,38208,36000,12547,18567,36000,12547,-1075,36000,12547,-20717,36000,12547,-40358,36000,12547,-60000,36000,12547,-62828,36000,11376,-64000,36000,8547,-64000,36000,4274,-64000,36000,0,-64000,36000,0,-64000,39800,-4237,-64000,39800,-8474,-62828,39800,-11302,-60000,39800,-12474,-40422,39800,-12474,-20843,39800,-12474,-1265,39800,-12474,18313,39800,-12474,37892,39800,-12474,57470,39800,-12474,59570,39800,-11911,61107,39800,-10374,61670,39800,-8274,61670,39800,-4137,61670,39800,0,62050,36000,0,61670,39800,4137,61670,39800,8274,61107,39800,10374,59570,39800,11911,57470,39800,12474,37892,39800,12474,18313,39800,12474,-1265,39800,12474,-20843,39800,12474,-40422,39800,12474,-60000,39800,12474,-62828,39800,11302,-64000,39800,8474,-64000,39800,4237,-64000,39800,0,-64000,39800,0,-63247,42200,-4172,-63247,42200,-8344,-62075,42200,-11172,-59247,42200,-12344,-39895,42200,-12344,-20544,42200,-12344,-1193,42200,-12344,18158,42200,-12344,37510,42200,-12344,56861,42200,-12344,58961,42200,-11781,60498,42200,-10244,61061,42200,-8144,61061,42200,-4072,61061,42200,0,61670,39800,0,61061,42200,4072,61061,42200,8144,60498,42200,10244,58961,42200,11781,56861,42200,12344,37510,42200,12344,18158,42200,12344,-1193,42200,12344,-20544,42200,12344,-39895,42200,12344,-59247,42200,12344,-62075,42200,11172,-63247,42200,8344,-63247,42200,4172,-63247,42200,0,-63247,42200,0,-61589,43600,-3628,-61589,43600,-7256,-60417,43600,-10084,-57589,43600,-11256,-38770,43600,-11256,-19950,43600,-11256,-1131,43600,-11256,17688,43600,-11256,36508,43600,-11256,55327,43600,-11256,57427,43600,-10693,58964,43600,-9156,59527,43600,-7056,59527,43600,-3528,59527,43600,0,61061,42200,0,59527,43600,3528,59527,43600,7056,58964,43600,9156,57427,43600,10693,55327,43600,11256,36508,43600,11256,17688,43600,11256,-1131,43600,11256,-19950,43600,11256,-38770,43600,11256,-57589,43600,11256,-60417,43600,10084,-61589,43600,7256,-61589,43600,3628,-61589,43600,0,-61589,43600,0,-59800,44000,-2935,-59800,44000,-5870,-58628,44000,-8698,-55800,44000,-9870,-37562,44000,-9870,-19323,44000,-9870,-1085,44000,-9870,17153,44000,-9870,35392,44000,-9870,53630,44000,-9870,55730,44000,-9307,57267,44000,-7770,57830,44000,-5670,57830,44000,-2835,57830,44000,0,59527,43600,0,57830,44000,2835,57830,44000,5670,57267,44000,7770,55730,44000,9307,53630,44000,9870,35392,44000,9870,17153,44000,9870,-1085,44000,9870,-19323,44000,9870,-37562,44000,9870,-55800,44000,9870,-58628,44000,8698,-59800,44000,5870,-59800,44000,2935,-59800,44000,0,59900,2800,-11587,62000,2800,3975,59900,2800,11587,38400,2800,12150,39543,4200,12722,19669,4200,12722,-19800,2800,12150,-20079,4200,12722,-39953,4200,12722,-55800,44000,-9870,53630,44000,-9870,53630,44000,9870,-55800,44000,9870,-62600,2800,-4075,-62600,2800,-8150,-61428,2800,-10978,-58600,2800,-12150,-39200,2800,-12150,-19800,2800,-12150,-62600,2800,0,-61428,2800,10978,-62600,2800,8150,-62600,2800,4075,-400,2800,-12150,19000,2800,-12150,-39200,2800,12150,-58600,2800,12150,-19800,2800,12150,38400,2800,-12150,57800,2800,-12150,-400,2800,12150,19000,2800,12150,61437,2800,-10050,62000,2800,-7950,62000,2800,-3975,57800,2800,12150,38400,2800,12150,62000,2800,0,62000,2800,7950,61437,2800,10050,-37562,44000,9870,-19323,44000,9870,-1085,44000,9870,17153,44000,9870,-37562,44000,-9870,-19323,44000,-9870,35392,44000,9870,-1085,44000,-9870,17153,44000,-9870,35392,44000,-9870],3));
    g.setAttribute("uv",new T.Float32BufferAttribute([0,102,115,152,107,102,229,152,214,102,314,152,323,102,399,152,431,102,921,152,941,102,4076,4055,4076,4055,4076,4055,1450,102,1965,152,1960,102,2487,152,2469,102,4076,4055,4076,4055,4076,4055,2978,102,3530,152,3488,102,3592,152,3568,102,3653,152,3649,102,3714,152,3729,102,3826,152,3834,102,3938,152,3938,102,3938,1740,3826,1791,3834,1740,3714,1791,3729,1740,3653,1791,3649,1740,3592,1791,3568,1740,3530,1791,3488,1740,3008,1791,2978,1740,2487,1791,2469,1740,1965,1791,1960,1740,1443,1791,1450,1740,921,1791,941,1740,399,1791,431,1740,314,1791,323,1740,229,1791,214,1740,115,1791,107,1740,0,1791,0,1740,0,152,115,225,230,225,312,225,395,225,919,225,1443,225,1443,152,1967,225,2492,225,3016,225,3008,152,3540,225,3598,225,3656,225,3713,225,3826,225,3938,225,3938,1791,3826,1863,3713,1863,3656,1863,3598,1863,3540,1863,3016,1863,2492,1863,1967,1863,1443,1863,919,1863,395,1863,312,1863,230,1863,115,1863,0,1863,0,225,115,345,230,345,312,345,395,345,919,345,1443,345,1967,345,2492,345,3016,345,3540,345,3598,345,3656,345,3713,345,3826,345,3938,345,3938,1863,3826,1983,3713,1983,3656,1983,3598,1983,3540,1983,3016,1983,2492,1983,1967,1983,1443,1983,919,1983,395,1983,312,1983,230,1983,115,1983,0,1983,0,345,115,363,230,363,312,363,395,363,918,363,1441,363,1965,363,2488,363,3012,363,3535,363,3594,363,3654,363,3713,363,3826,363,3938,363,3938,1983,3826,2001,3713,2001,3654,2001,3594,2001,3535,2001,3012,2001,2488,2001,1965,2001,1441,2001,918,2001,395,2001,312,2001,230,2001,115,2001,0,2001,0,363,115,806,230,806,312,806,395,806,914,806,1434,806,1953,806,2473,806,2992,806,3512,806,3579,806,3646,806,3713,806,3826,806,3938,806,3938,2001,3826,2444,3713,2444,3646,2444,3579,2444,3512,2444,2992,2444,2473,2444,1953,2444,1434,2444,914,2444,395,2444,312,2444,230,2444,115,2444,0,2444,0,806,114,1071,228,1071,311,1071,395,1071,913,1071,1432,1071,1950,1071,2469,1071,2988,1071,3506,1071,3576,1071,3646,1071,3715,1071,3827,1071,3938,1071,3938,2444,3827,2709,3715,2709,3646,2709,3576,2709,3506,2709,2988,2709,2469,2709,1950,2709,1432,2709,913,2709,395,2709,311,2709,228,2709,114,2709,0,2709,0,1071,112,1307,224,1307,310,1307,395,1307,910,1307,1426,1307,1942,1307,2458,1307,2973,1307,3489,1307,3566,1307,3642,1307,3719,1307,3828,1307,3938,1307,3938,2709,3828,2945,3719,2945,3642,2945,3566,2945,3489,2945,2973,2945,2458,2945,1942,2945,1426,2945,910,2945,395,2945,310,2945,224,2945,112,2945,0,2945,0,1307,111,1445,222,1445,309,1445,395,1445,909,1445,1423,1445,1937,1445,2451,1445,2965,1445,3479,1445,3560,1445,3640,1445,3721,1445,3829,1445,3938,1445,3938,2945,3829,3083,3721,3083,3640,3083,3560,3083,3479,3083,2965,3083,2451,3083,1937,3083,1423,3083,909,3083,395,3083,309,3083,222,3083,111,3083,0,3083,0,1445,110,1532,219,1532,317,1532,414,1532,923,1532,1431,1532,1939,1532,2447,1532,2955,1532,3463,1532,3550,1532,3637,1532,3724,1532,3831,1532,3938,1532,3938,3083,3831,3170,3724,3170,3637,3170,3550,3170,3463,3170,2955,3170,2447,3170,1939,3170,1431,3170,923,3170,414,3170,317,3170,219,3170,110,3170,0,3170,0,1532,95,1583,191,1583,324,1583,458,1583,952,1583,1446,1583,1940,1583,2435,1583,2929,1583,3423,1583,3533,1583,3643,1583,3753,1583,3845,1583,3938,1583,3938,3170,3845,3221,3753,3221,3643,3221,3533,3221,3423,3221,2929,3221,2435,3221,1940,3221,1446,3221,952,3221,458,3221,324,3221,191,3221,95,3221,0,3221,0,1583,134,3729,134,3812,172,3892,262,3925,984,1597,1463,1597,1942,1597,2420,1597,2899,1597,3378,1597,3831,3909,3881,3866,3899,3806,3899,3726,3899,3645,3938,3221,3899,3565,3899,3485,3881,3425,3831,3382,3764,3366,2899,3236,2420,3236,1942,3236,1463,3236,984,3236,505,3236,172,3399,134,3479,134,3562,134,3645,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,505,1597,3764,3925,3378,3236,262,3366,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,4076,4055,846,3366,1430,3366,2013,3366,2597,3366,846,3925,1430,3925,3181,3366,2013,3925,2597,3925,3181,3925].map(v=>v/4096),2));
    g.setAttribute("normal",new T.Float32BufferAttribute([-52,-116,0,-117,-50,0,-52,-116,0,-114,-50,-24,-55,-114,-10,-84,-47,-83,-40,-111,-47,-27,-36,-119,-13,-57,-112,0,-25,-124,0,-48,-118,0,-48,-118,0,-25,-124,0,-48,-118,0,-48,-118,0,-25,-124,0,-48,-118,0,-25,-124,0,-48,-118,0,-48,-118,0,-25,-124,0,-48,-118,0,-48,-118,18,-36,-120,7,-55,-114,59,-52,-100,25,-112,-55,97,-61,-56,42,-117,-26,109,-63,-15,46,-118,-5,110,-63,0,44,-119,0,110,-63,0,44,-119,0,44,-119,0,110,-63,0,44,-119,0,109,-63,15,46,-118,5,97,-61,56,42,-117,26,59,-52,100,25,-112,55,18,-36,120,7,-55,114,0,-25,124,0,-48,118,0,-25,124,0,-48,118,0,-25,124,0,-48,118,0,-25,124,0,-48,118,0,-25,124,0,-48,118,-27,-36,119,-13,-57,112,-84,-47,83,-40,-111,47,-114,-50,24,-55,-114,10,-117,-50,0,-52,-116,0,-117,-50,0,-52,-116,0,-117,-50,0,-127,-5,0,-124,-6,-25,-90,-4,-89,-25,-2,-124,0,-1,-127,0,-1,-127,0,-25,-124,0,-1,-127,0,-1,-127,0,-1,-127,0,-25,-124,18,-3,-126,65,-7,-109,110,-11,-63,125,-12,-16,126,-12,0,126,-12,0,110,-63,0,126,-12,0,125,-12,16,110,-11,63,65,-7,109,18,-3,126,0,-1,127,0,-1,127,0,-1,127,0,-1,127,0,-1,127,-25,-2,124,-90,-4,89,-124,-6,25,-127,-5,0,-127,-5,0,-127,-5,0,-127,0,0,-125,0,-25,-90,0,-90,-25,0,-125,0,0,-127,0,0,-127,0,0,-127,0,0,-127,0,0,-127,19,4,-126,66,13,-108,109,21,-61,124,23,-16,125,24,0,125,24,0,126,-12,0,125,24,0,124,23,16,109,21,61,66,13,108,19,4,126,0,0,127,0,0,127,0,0,127,0,0,127,0,0,127,-25,0,125,-90,0,90,-125,0,25,-127,0,0,-127,0,0,-127,0,0,-127,0,0,-125,0,-25,-90,0,-90,-25,0,-125,0,0,-127,0,0,-127,0,0,-127,0,0,-127,0,0,-127,15,3,-126,61,14,-111,107,25,-64,123,29,-16,124,28,0,124,28,0,125,24,0,124,28,0,123,29,16,107,25,64,61,14,111,15,3,126,0,0,127,0,0,127,0,0,127,0,0,127,0,0,127,-25,0,125,-90,0,90,-125,0,25,-127,0,0,-127,0,0,-127,0,0,-127,0,0,-125,0,-25,-90,0,-90,-25,1,-125,0,1,-127,0,1,-127,0,1,-127,0,1,-127,0,1,-127,16,1,-126,63,4,-110,110,6,-64,126,7,-17,127,6,0,127,6,0,124,28,0,127,6,0,126,7,17,110,6,64,63,4,110,16,1,126,0,1,127,0,1,127,0,1,127,0,1,127,0,1,127,-25,1,125,-90,0,90,-125,0,25,-127,0,0,-127,0,0,-127,0,0,-127,0,0,-125,0,-25,-90,1,-90,-25,2,-125,0,2,-127,0,2,-127,0,2,-127,0,2,-127,0,2,-127,17,3,-126,64,6,-110,110,8,-63,126,8,-17,127,8,0,127,8,0,127,6,0,127,8,0,126,8,17,110,8,63,64,6,110,17,3,126,0,2,127,0,2,127,0,2,127,0,2,127,0,2,127,-25,2,125,-90,1,90,-125,0,25,-127,0,0,-127,0,0,-127,0,0,-127,0,0,-125,0,-25,-90,2,-90,-25,2,-125,0,2,-127,0,2,-127,0,2,-127,0,2,-127,0,2,-127,17,4,-126,63,8,-110,109,12,-63,125,13,-16,126,13,0,126,13,0,127,8,0,126,13,0,125,13,16,109,12,63,63,8,110,17,4,126,0,2,127,0,2,127,0,2,127,0,2,127,0,2,127,-25,2,125,-90,2,90,-125,0,25,-127,0,0,-127,0,0,-127,0,0,-126,19,0,-123,19,-24,-91,17,-87,-27,9,-124,0,5,-127,0,5,-127,0,5,-127,0,5,-127,0,5,-127,17,8,-126,64,15,-109,109,21,-62,124,22,-16,125,22,0,125,22,0,126,13,0,125,22,0,124,22,16,109,21,62,64,15,109,17,8,126,0,5,127,0,5,127,0,5,127,0,5,127,0,5,127,-27,9,124,-91,17,87,-123,19,24,-126,19,0,-126,19,0,-126,19,0,-106,70,0,-103,71,-22,-75,67,-78,-23,54,-113,0,44,-119,0,44,-119,0,44,-119,0,44,-119,0,44,-119,16,51,-115,55,61,-97,93,67,-55,107,67,-15,109,65,0,109,65,0,125,22,0,109,65,0,107,67,15,93,67,55,55,61,97,16,51,115,0,44,119,0,44,119,0,44,119,0,44,119,0,44,119,-23,54,113,-75,67,78,-103,71,22,-106,70,0,-106,70,0,-106,70,0,-56,114,0,-55,114,-9,-38,114,-41,-9,108,-67,0,105,-71,0,105,-71,0,105,-71,0,105,-71,0,105,-71,7,107,-68,27,112,-52,48,115,-27,58,113,-7,59,112,0,59,112,0,109,65,0,59,112,0,58,113,7,48,115,27,27,112,52,7,107,68,0,105,71,0,105,71,0,105,71,0,105,71,0,105,71,-9,108,67,-38,114,41,-55,114,9,-56,114,0,-56,114,0,-56,114,0,-14,126,0,-14,126,-2,-9,126,-10,-2,126,-18,0,126,-18,0,126,-18,0,126,-18,0,126,-18,0,126,-18,1,126,-18,6,126,-13,12,126,-6,15,126,-1,15,126,0,15,126,0,59,112,0,15,126,0,15,126,1,12,126,6,6,126,13,1,126,18,0,126,18,0,126,18,0,126,18,0,126,18,0,126,18,-2,126,18,-9,126,10,-14,126,2,-14,126,0,-14,126,0,25,-112,-55,44,-119,0,25,-112,55,0,-48,118,0,-25,124,0,-25,124,0,-48,118,0,-25,124,0,-25,124,-2,126,-18,1,126,-18,1,126,18,-2,126,18,-52,-116,0,-55,-114,-10,-40,-111,-47,0,-127,0,0,-127,0,0,-127,0,-52,-116,0,-40,-111,47,-55,-114,10,-52,-116,0,0,-127,0,0,-127,0,0,-127,0,0,-127,0,0,-127,0,0,-127,0,0,-127,0,0,-127,0,0,-127,0,42,-117,-26,46,-118,-5,44,-119,0,0,-127,0,0,-127,0,44,-119,0,46,-118,5,42,-117,26,0,126,18,0,126,18,0,126,18,0,126,18,0,126,-18,0,126,-18,0,126,18,0,126,-18,0,126,-18,0,126,-18],3));
    g.setIndex([0,1,2,2,3,4,4,5,6,6,7,8,8,9,10,11,12,13,14,15,16,16,17,18,19,20,21,22,23,24,24,25,26,26,27,28,28,29,30,30,31,32,32,33,34,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,60,61,61,62,63,63,64,65,66,67,1,1,68,3,3,69,5,5,70,7,7,71,9,9,72,73,73,74,15,15,75,17,17,76,77,77,78,23,23,79,25,25,80,27,27,81,29,29,82,31,31,83,33,84,85,36,36,86,38,38,87,40,40,88,42,42,89,44,44,90,46,46,91,48,48,92,50,50,93,52,52,94,54,54,95,56,56,96,58,58,97,60,60,98,62,62,99,64,100,101,67,67,102,68,68,103,69,69,104,70,70,105,71,71,106,72,72,107,74,74,108,75,75,109,76,76,110,78,78,111,79,79,112,80,80,113,81,81,114,82,82,115,83,116,117,85,85,118,86,86,119,87,87,120,88,88,121,89,89,122,90,90,123,91,91,124,92,92,125,93,93,126,94,94,127,95,95,128,96,96,129,97,97,130,98,98,131,99,132,133,101,101,134,102,102,135,103,103,136,104,104,137,105,105,138,106,106,139,107,107,140,108,108,141,109,109,142,110,110,143,111,111,144,112,112,145,113,113,146,114,114,147,115,148,149,117,117,150,118,118,151,119,119,152,120,120,153,121,121,154,122,122,155,123,123,156,124,124,157,125,125,158,126,126,159,127,127,160,128,128,161,129,129,162,130,130,163,131,164,165,133,133,166,134,134,167,135,135,168,136,136,169,137,137,170,138,138,171,139,139,172,140,140,173,141,141,174,142,142,175,143,143,176,144,144,177,145,145,178,146,146,179,147,180,181,149,149,182,150,150,183,151,151,184,152,152,185,153,153,186,154,154,187,155,155,188,156,156,189,157,157,190,158,158,191,159,159,192,160,160,193,161,161,194,162,162,195,163,196,197,165,165,198,166,166,199,167,167,200,168,168,201,169,169,202,170,170,203,171,171,204,172,172,205,173,173,206,174,174,207,175,175,208,176,176,209,177,177,210,178,178,211,179,212,213,181,181,214,182,182,215,183,183,216,184,184,217,185,185,218,186,186,219,187,187,220,188,188,221,189,189,222,190,190,223,191,191,224,192,192,225,193,193,226,194,194,227,195,228,229,197,197,230,198,198,231,199,199,232,200,200,233,201,201,234,202,202,235,203,203,236,204,204,237,205,205,238,206,206,239,207,207,240,208,208,241,209,209,242,210,210,243,211,244,245,213,213,246,214,214,247,215,215,248,216,216,249,217,217,250,218,218,251,219,219,252,220,220,253,221,221,254,222,222,255,223,223,256,224,224,257,225,225,258,226,226,259,227,260,261,229,229,262,230,230,263,231,231,264,232,232,265,233,233,266,234,234,267,235,235,268,236,236,269,237,237,270,238,238,271,239,239,272,240,240,273,241,241,274,242,242,275,243,276,277,245,245,278,246,246,279,247,247,280,248,248,281,249,249,282,250,250,283,251,251,284,252,252,285,253,253,286,254,254,287,255,255,288,256,256,289,257,257,290,258,258,291,259,292,293,261,261,294,262,262,295,263,263,296,264,264,297,265,265,298,266,266,299,267,267,300,268,268,301,269,269,302,270,270,303,271,271,304,272,272,305,273,273,306,274,274,307,275,308,309,277,277,310,278,278,311,279,279,312,280,280,313,281,281,314,282,282,315,283,283,316,284,284,317,285,285,318,286,286,319,287,287,320,288,288,321,289,289,322,290,290,323,291,324,325,293,293,326,294,294,327,295,295,328,296,296,329,297,297,330,298,298,331,299,299,332,300,300,333,301,301,334,302,302,335,303,303,336,304,304,337,305,305,338,306,306,339,307,340,341,309,309,342,310,310,343,311,311,344,312,312,345,313,313,346,314,314,347,315,315,348,316,316,349,317,317,350,318,318,351,319,319,352,320,320,353,321,321,354,322,322,355,323,356,357,325,325,358,326,326,359,327,327,360,328,328,361,329,329,362,330,330,363,331,331,364,332,332,365,333,333,366,334,334,367,335,335,368,336,336,369,337,337,370,338,338,371,339,372,373,341,341,374,342,342,375,343,343,376,344,344,377,345,345,378,346,346,379,347,347,380,348,348,381,349,349,382,350,350,383,351,351,384,352,352,385,353,353,386,354,354,387,355,388,389,390,376,370,367,0,66,1,2,1,3,4,3,5,6,5,7,8,7,9,10,9,73,14,73,15,16,15,17,18,17,77,22,77,23,24,23,25,26,25,27,28,27,29,30,29,31,32,31,33,35,84,36,37,36,38,39,38,40,41,40,42,43,42,44,45,44,46,391,392,393,49,48,50,51,50,52,394,395,396,55,54,56,57,56,58,59,58,60,61,60,62,63,62,64,66,100,67,1,67,68,3,68,69,5,69,70,7,70,71,9,71,72,73,72,74,15,74,75,17,75,76,77,76,78,23,78,79,25,79,80,27,80,81,29,81,82,31,82,83,84,116,85,36,85,86,38,86,87,40,87,88,42,88,89,44,89,90,46,90,91,48,91,92,50,92,93,52,93,94,54,94,95,56,95,96,58,96,97,60,97,98,62,98,99,100,132,101,67,101,102,68,102,103,69,103,104,70,104,105,71,105,106,72,106,107,74,107,108,75,108,109,76,109,110,78,110,111,79,111,112,80,112,113,81,113,114,82,114,115,116,148,117,85,117,118,86,118,119,87,119,120,88,120,121,89,121,122,90,122,123,91,123,124,92,124,125,93,125,126,94,126,127,95,127,128,96,128,129,97,129,130,98,130,131,132,164,133,101,133,134,102,134,135,103,135,136,104,136,137,105,137,138,106,138,139,107,139,140,108,140,141,109,141,142,110,142,143,111,143,144,112,144,145,113,145,146,114,146,147,148,180,149,117,149,150,118,150,151,119,151,152,120,152,153,121,153,154,122,154,155,123,155,156,124,156,157,125,157,158,126,158,159,127,159,160,128,160,161,129,161,162,130,162,163,164,196,165,133,165,166,134,166,167,135,167,168,136,168,169,137,169,170,138,170,171,139,171,172,140,172,173,141,173,174,142,174,175,143,175,176,144,176,177,145,177,178,146,178,179,180,212,181,149,181,182,150,182,183,151,183,184,152,184,185,153,185,186,154,186,187,155,187,188,156,188,189,157,189,190,158,190,191,159,191,192,160,192,193,161,193,194,162,194,195,196,228,197,165,197,198,166,198,199,167,199,200,168,200,201,169,201,202,170,202,203,171,203,204,172,204,205,173,205,206,174,206,207,175,207,208,176,208,209,177,209,210,178,210,211,212,244,213,181,213,214,182,214,215,183,215,216,184,216,217,185,217,218,186,218,219,187,219,220,188,220,221,189,221,222,190,222,223,191,223,224,192,224,225,193,225,226,194,226,227,228,260,229,197,229,230,198,230,231,199,231,232,200,232,233,201,233,234,202,234,235,203,235,236,204,236,237,205,237,238,206,238,239,207,239,240,208,240,241,209,241,242,210,242,243,244,276,245,213,245,246,214,246,247,215,247,248,216,248,249,217,249,250,218,250,251,219,251,252,220,252,253,221,253,254,222,254,255,223,255,256,224,256,257,225,257,258,226,258,259,260,292,261,229,261,262,230,262,263,231,263,264,232,264,265,233,265,266,234,266,267,235,267,268,236,268,269,237,269,270,238,270,271,239,271,272,240,272,273,241,273,274,242,274,275,276,308,277,245,277,278,246,278,279,247,279,280,248,280,281,249,281,282,250,282,283,251,283,284,252,284,285,253,285,286,254,286,287,255,287,288,256,288,289,257,289,290,258,290,291,292,324,293,261,293,294,262,294,295,263,295,296,264,296,297,265,297,298,266,298,299,267,299,300,268,300,301,269,301,302,270,302,303,271,303,304,272,304,305,273,305,306,274,306,307,308,340,309,277,309,310,278,310,311,279,311,312,280,312,313,281,313,314,282,314,315,283,315,316,284,316,317,285,317,318,286,318,319,287,319,320,288,320,321,289,321,322,290,322,323,324,356,325,293,325,326,294,326,327,295,327,328,296,328,329,297,329,330,298,330,331,299,331,332,300,332,333,301,333,334,302,334,335,303,335,336,304,336,337,305,337,338,306,338,339,340,372,341,309,341,342,310,342,343,311,343,344,312,344,345,313,345,346,314,346,347,315,347,348,316,348,349,317,349,350,318,350,351,319,351,352,320,352,353,321,353,354,322,354,355,356,387,357,325,357,358,326,358,359,327,359,360,328,397,361,329,361,362,330,362,363,331,363,364,332,364,365,333,365,366,334,398,367,335,367,368,336,368,369,337,369,370,338,370,371,372,371,373,341,373,374,342,374,375,343,375,376,344,376,377,345,399,378,346,378,379,347,379,380,348,380,381,349,381,382,350,382,383,351,400,384,352,384,385,353,385,386,354,386,387,401,402,403,403,404,405,403,405,406,407,401,403,408,409,410,410,407,403,403,406,411,403,411,412,408,410,403,413,414,408,415,413,408,408,403,412,416,417,388,408,412,416,418,415,408,419,418,408,408,416,388,388,420,421,388,421,422,419,408,388,390,423,424,424,419,388,388,422,425,389,426,427,388,425,389,390,424,388,389,427,390,386,385,384,384,400,428,384,428,429,387,386,384,359,358,357,357,387,384,384,429,430,384,430,431,359,357,384,432,360,359,433,432,359,359,384,431,434,377,376,359,431,434,435,433,359,436,435,359,359,434,376,376,375,374,376,374,373,436,359,376,367,398,437,437,436,376,376,373,371,370,369,368,376,371,370,367,437,376,370,368,367]);
    g.scale(.0001,.0001,.0001);
    return g;
  };
  // </blender map shell>
  function geo(name){return once("geo:"+name,()=>{
    const f=name==="MAP_SHELL"?MAP_SHELL:window[name];
    if(!f)throw new Error("HK_PROPS.bus: "+name+" is not loaded (src/shared/props/bus-*.js, close tier)");
    return f(T);
  });}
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
  // Tinted glass: dark, and more reflective the more obliquely it is seen (Fresnel), so a
  // window band reads as a dark mirror of the street and the cabin shows only faintly by day.
  function glassMaterial(kind,night,lit){
    return once(`mat:glass/${kind}/${night}/${lit}`,()=>{
      const side=kind==="side";
      const m=new T.MeshPhysicalMaterial({color:side?"#070b0d":"#0c1215",roughness:.03,metalness:0,
        transparent:true,opacity:side?(lit?.42:.86):(lit?.32:.72),envMap:environment(night),envMapIntensity:night?.6:1.1,
        specularIntensity:1,ior:1.52,side:T.FrontSide,depthWrite:false});
      if(!side)m.alphaMap=glassMask(kind);
      m.customProgramCacheKey=()=>"hk-bus-glass-v1";
      m.onBeforeCompile=sh=>{
        sh.fragmentShader=sh.fragmentShader.replace("#include <opaque_fragment>",`
          float hkCos=clamp(abs(dot(normalize(vViewPosition),normalize(normal))),0.,1.);
          float hkF=pow(1.-hkCos,3.);
          diffuseColor.a=mix(diffuseColor.a,1.,hkF*.9);
          #include <opaque_fragment>`);
      };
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
    // Close up, a bump map gives the panel joints, window rubbers, louvres and arch lips
    // their relief, and the clearcoat a metallic highlight.
    const paint=grime(new T.MeshPhysicalMaterial({map:atlas(model,livery,ad,far),color:shade,
      metalness:far?lv.metal*.5:lv.metal,roughness:lv.rough,clearcoat:far?0:1,clearcoatRoughness:.08,
      bumpMap:far?null:bumpAtlas(model),bumpScale:far?0:2.2,
      envMap:environment(night),envMapIntensity:far?.6:1.15,alphaTest:far?0:.5,side:T.FrontSide}),dirt,seed,lay.axles);
    paint.name="bus-paint";
    const shell=new T.Mesh(stretched(far?"MAP_SHELL":"makeHKBusShell",model),paint);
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
      m.position.set(frontX(.40)+dF+.028,.39,0);m.rotation.y=Math.PI/2;});
    add("plate_rear",plane(.52,.115),std("plate-r/"+plate,{map:plateTexture(plate,true),roughness:.4}),m=>{
      m.position.set(rearX(.40)+dR-.028,.39,0);m.rotation.y=-Math.PI/2;});
    // Rear: window, route number, lamps, engine louvres.
    add("rear_screen",geo("makeHKBusRearScreen"),glassMaterial("rear",night,lit),atRear);
    const rearLed=rearDisplay(routeNumber);
    add("rear_display",plane(.92,.26),new T.MeshStandardMaterial({color:"#fff",map:rearLed,emissiveMap:rearLed,emissive:"#fff",emissiveIntensity:1,roughness:.1}),m=>{
      m.position.set(S.XR+dR-.014,3.20,.12);m.rotation.y=-Math.PI/2;});
    mirrored("rear_lamp",geo("makeHKBusRearLamp"),std("rear-lamp/"+lit,{map:rearLampTexture(lit),emissiveMap:rearLampTexture(lit),emissive:"#fff",emissiveIntensity:lit?1.6:.15,roughness:.1,envMap:env}),atRear);
    add("front_bar",geo("makeHKBusFrontBar"),std("front-bar/"+night,{color:"#b9bcbf",roughness:.18,metalness:1,envMap:env}),atFront);
    add("arch_trim",stretched("makeHKBusArchTrim",model),std("rubber",{color:"#111111",roughness:.8}));

    // Side glass: one flush pane along each window band and each door leaf.
    const sideGlass=glassMaterial("side",night,lit);
    const M0=new T.Matrix4(),Q0=new T.Quaternion();
    const pane=(x0,x1,z0,z1,near,inset=0)=>{
      const w=halfWidth((z0+z1)/2)+.006-inset,m=new T.Mesh(plane(1,1),sideGlass);
      m.scale.set(x0-x1,z1-z0,1);m.position.set((x0+x1)/2,(z0+z1)/2,near?-w:w);
      const tilt=(halfWidth(z0)-halfWidth(z1))/(z1-z0);m.rotation.set(near?tilt:-tilt,near?Math.PI:0,0);
      m.name="prop_bus_glass";group.add(m);
    };
    // Flat panes stop where the rounded corners begin (x = L/2 - .42 at the front).
    for(const near of [true,false])pane(L/2-.50,-L/2+.42,2.93,3.98,near);
    pane(lay.door1[1]-.03,lay.door2[0]+.03,1.07,2.21,true);pane(lay.door2[1]-.03,-L/2+.44,1.07,2.21,true);
    pane(L/2-.52,-L/2+.44,1.07,2.21,false);
    pane(lay.stairs[0]-.48,lay.stairs[1]+.38,2.34,2.86,false);
    // Doors: two glazed leaves each, in thick black frames with a rubber seal between.
    const frames=[];
    for(const d of [lay.door1,lay.door2]){
      const mid=(d[0]+d[1])/2;
      pane(d[0]-.03,mid+.01,.38,2.18,true,.03);pane(mid-.01,d[1]+.03,.38,2.18,true,.03);
      for(const [a,b] of [[d[0]-.03,mid+.01],[mid-.01,d[1]+.03]]){
        const c=(a+b)/2,w=a-b;
        frames.push([c,2.15,w,.07],[c,.42,w,.10],[c,1.12,w,.05],[a-.03,1.28,.06,1.80],[b+.03,1.28,.06,1.80]);
      }
    }
    const doorFrames=new T.InstancedMesh(once("unit-box",()=>new T.BoxGeometry(1,1,1)),black,frames.length);
    doorFrames.name="prop_bus_door_frames";
    frames.forEach(([x,z,w,hgt],i)=>{M0.compose(new T.Vector3(x,z,-halfWidth(z)+.03),Q0,new T.Vector3(w,hgt,.04));doorFrames.setMatrixAt(i,M0);});
    group.add(doorFrames);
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
    // By day the cabin is much darker than the street outside: the interior is dimmed so the
    // tinted glass shows it only faintly. At night its lights make it the brightest part.
    const dim=lit?1:.42;
    const deckMat=std("deck-floor/"+lit,{color:new T.Color("#3b4047").multiplyScalar(dim),roughness:.8});
    const lining=(rows,lowDeck)=>new T.MeshStandardMaterial({map:liningTexture(L,rows,lit),alphaTest:.5,side:T.DoubleSide,roughness:.8,
      emissive:lit?"#e9eef0":"#000",emissiveIntensity:lit?.6:0,emissiveMap:lit?liningTexture(L,rows,lit):null});
    const wall=(x0,x1,z0,z1,y,material)=>add("lining",plane(1,1),material,m=>{m.scale.set(x0-x1,z1-z0,1);m.position.set((x0+x1)/2,(z0+z1)/2,y);});
    const fullRows=lay.upper;
    const upperMat=lining(fullRows),nearMat=lining([...lay.near,lay.door1,lay.door2]),offMat=lining([lay.cab,...lay.off]);
    // Inside the shell everywhere, rounded corners and roof domes included.
    wall(L/2-.62,-L/2+.55,floorUp,4.20,-1.20,upperMat);wall(L/2-.62,-L/2+.55,floorUp,4.20,1.20,upperMat);
    wall(L/2-.45,-L/2+.5,floorLow,2.24,-1.22,nearMat);wall(L/2-.45,-L/2+.5,floorLow,2.24,1.22,offMat);
    add("floor_low",plane(L-.6,2.42),deckMat,m=>{m.rotation.x=-Math.PI/2;m.position.set(0,floorLow,0);});
    add("floor_up",plane(L-.5,2.42),deckMat,m=>{m.rotation.x=-Math.PI/2;m.position.set(0,floorUp,0);});
    const ceiling=std("ceiling/"+lit,{color:lit?"#f2f4f4":"#34373a",emissive:lit?"#ffffff":"#000",emissiveIntensity:lit?1.1:0,roughness:.7,side:T.DoubleSide});
    add("ceiling_low",plane(L-.6,2.42),ceiling,m=>{m.rotation.x=Math.PI/2;m.position.set(0,2.24,0);});
    add("ceiling_up",plane(L-1.3,2.3),ceiling,m=>{m.rotation.x=Math.PI/2;m.position.set(-.05,4.2,0);});
    const strip=std("light-strip/"+lit,{color:lit?"#fff":"#55585a",emissive:"#f3f7ff",emissiveIntensity:lit?2.2:.08});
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
    const seatMat=std("seat/"+lv.seat+"/"+lit,{color:new T.Color(lv.seat).multiplyScalar(dim),roughness:.85,emissive:lit?lv.seat:"#000",emissiveIntensity:lit?.3:0});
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
      const people=new T.InstancedMesh(geo("makeHKBusPassenger"),std("passenger/"+lit,{color:new T.Color(1,1,1).multiplyScalar(lit?1:.55),roughness:.8}),riders.length);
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
