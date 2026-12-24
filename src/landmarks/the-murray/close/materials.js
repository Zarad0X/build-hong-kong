/* 香港美利酒店近景材質：混凝土、玻璃、白牆板、銅邊、石地都以米為單位在着色器內計算，不用貼圖，也不加面數。
 * Surfaces of The Murray, close range. Every tone below was matched to overcast photographs (Garden Road,
 * January 2021; Cotton Tree Drive, May 2020), where the "white" building reads as a light warm grey. */
window.theMurrayMaterials = C => {
  const {T, hk, mats, detail} = C, m = {...mats};
  const street = window.HK_PROPS.street({hk, detail});
  C.street = street;
  const std = (color, roughness = .8, metalness = 0, extra = {}) => new T.MeshStandardMaterial({color, roughness, metalness, ...extra});
  const NOISE = `
    float mH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float mV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mH(i),mH(i+vec2(1.,0.)),f.x),mix(mH(i+vec2(0.,1.)),mH(i+vec2(1.,1.)),f.x),f.y);}
    // Light left under the deck: it comes in from the lane (x = 28.35) and from the open court (x < 20, z < 26.6).
    float mUnder(vec3 p){float c=max(p.x-20.,p.z-26.6),l=28.35-p.x;return p.y>3.3||p.z<11.||p.z>35.2||c<0.||l<0.?1.:mix(.10,1.,exp(-.62*min(c,l)));}
    float mLine(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,abs(d)))*min(1.,w/(fw*.8+w*.4));}`;
  const {HX, HZ, CHAM, BAY_L, BAY_S, EL, ES, FH, OPEN, PROUD, Y_ARCH_TOP, Y_SHAFT_TOP, Y_RIB_TOP} = C, n4 = v => v.toFixed(4);
  // The window a point belongs to: x along the bay, y above its floor, z out of the face (negative inside).
  // cell.x counts bays, cell.y floors, cell.z faces (0 SE, 1 NW, 2 NE, 3 SW).
  const BAY = `
    vec3 mFace(vec3 v,float f){return f<.5?v:f<1.5?vec3(-v.x,v.y,-v.z):f<2.5?vec3(-v.z,v.y,v.x):vec3(v.z,v.y,-v.x);}
    float mSide(vec3 p){vec2 a=vec2(${n4(HX)}-abs(p.x),${n4(HZ)}-abs(p.z));
      return a.y<a.x?(p.z>0.?0.:1.):(p.x>0.?2.:3.);}
    vec3 mBay(vec3 p,float f,out vec2 cell){
      vec3 q=mFace(p,f);bool l=f<1.5;float w=l?${n4(BAY_L)}:${n4(BAY_S)},e=l?${n4(EL)}:${n4(ES)};
      cell=vec2(floor((q.x+e)/w),floor((p.y-${n4(Y_ARCH_TOP)})/${n4(FH)}));
      return vec3(q.x+e-(cell.x+.5)*w,p.y-${n4(Y_ARCH_TOP)}-cell.y*${n4(FH)},q.z-(l?${n4(HZ - PROUD)}:${n4(HX - PROUD)}));}
    // The short faces are handed the other way: mirror them, so that one set of numbers serves both.
    #define mHand(q,f) if(f>1.5){q.x=-q.x;}
    // How much sky a point inside the recess still sees. The soffit cuts the light off on a slant.
    float mOpen(vec3 q){float d=max(-q.z,0.),s=smoothstep(-.50,.75,(${n4(OPEN)}-q.y)-d*1.02);
      return mix(.62,1.,s)*mix(1.,.86,smoothstep(.1,1.35,d));}`;
  const NORMAL = "vec3 n=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);vec3 p=hkPos;";
  const HOLD = "float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);";
  const WALL = "vec2 w=abs(n.y)>.65?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);float fw=max(length(fwidth(w))*.7,1e-4),near=1.-smoothstep(.004,.03,fw);";

  // ---- The tower. Ribs and bands are painted concrete, light grey and even; the corner piers and the crown are
  // clad in rectangular white panels: three courses to a storey up to the rib tops, six above, with an upright
  // joint a quarter in from either rib (photographs of 2007 and January 2021).
  m.tower = std(0xcbcccc, .84);
  hk.shader(m.tower, "murray-tower-2", NORMAL + WALL + HOLD + `
    float k=1.,f=mSide(p),a=abs(f<1.5?p.x:p.z),e=f<1.5?${n4(EL)}:${n4(ES)};vec2 cell;vec3 q=mBay(p,f,cell);mHand(q,f)
    float d=-q.z,rib=step(d,-.1)*step(a,e-.5),clad=step(e-.27,a);if(p.y>${n4(Y_SHAFT_TOP - FH + OPEN + .02)}&&rib<.5)clad=1.;
    k*=.965+.07*mV(w*vec2(.23,.31))+.02*(mV(w*2.3)-.5);
    k*=1.+near*.05*(mH(floor(w*160.))-.5);
    vec3 tint=vec3(1.);
    if(clad<.5){
      if(d>.05||n.y<-.4){
        k*=mOpen(q);
        if(n.y<-.4)k*=mix(.98,.72,smoothstep(0.,1.3,d));
        else if(n.y>.4)k*=mix(.90,.52,smoothstep(.1,1.2,d));
        else k*=mix(.92,.74,smoothstep(.0,1.2,d));
      }else{
        // A cast joint across the ribs at every sill, and a little dirt below it.
        k*=1.-.30*mLine(q.y-.10,.012,fw)*rib;k*=1.-.05*smoothstep(.55,.95,mV(vec2((p.x+p.z)*4.2,cell.y*3.+p.y*.22)));
        if(rib<.5)k*=1.-.07*smoothstep(1.05,1.45,abs(q.x));
      }
    }else{
      bool crown=p.y>${n4(Y_RIB_TOP)};float y=p.y-${n4(Y_RIB_TOP)},H=crown?.95167:1.14333,h=mod(y+H*200.,H);
      k*=1.-.40*mLine(min(h,H-h),.014,fw);float slant=step(.4,min(abs(n.x),abs(n.z))),id=0.;
      if(slant>.5){float u=abs(p.x)-abs(p.z)-${n4(HX - HZ)},c=${n4(CHAM)}-.30;k*=1.-.40*mLine(abs(u)-c,.018,fw);id=step(c,abs(u))*sign(u);}
      else if(a<e){float v=mod(a+${n4(BAY_L)}*.25,.5*(f<1.5?${n4(BAY_L)}:${n4(BAY_S)}));if(f>1.5)v=mod(a+.8,1.6);k*=1.-.40*mLine(min(v,(f<1.5?${n4(BAY_L / 2)}:1.6)-v),.014,fw);id=floor(a/1.65);}
      k*=.99+.022*mH(vec2(floor(y/H)+90.,f*7.+id+slant*3.));
      k*=1.-.03*smoothstep(.6,.95,mV(vec2((p.x-p.z)*2.6,p.y*.10)));tint=vec3(1.045,1.065,1.075);
    }
    // The ribs are a shade darker than the bands, their flanks darker again, and they leave a narrow dark edge on
    // the band and the crown beside them (photographs 24, 28 and 30).
    if(p.y<${n4(Y_RIB_TOP + .02)}&&a<e-.1){
      if(rib>.5)k*=mix(.84,.50,step(.5,f<1.5?abs(n.x):abs(n.z)));
      else if(d<.06&&n.y>-.4&&n.y<.4){float w2=f<1.5?${n4(BAY_L / 2)}:${n4(BAY_S / 2)},s=w2-.25-abs(q.x);k*=1.-.46*(1.-smoothstep(.05,.17+fw,s));}
    }
    vec3 c=diffuseColor.rgb*tint*lum*k;
    // Overcast daylight: the shade in the recesses is a little cooler than the lit faces.
    outgoingLight=mix(c*vec3(.965,.99,1.02),c,smoothstep(.45,.95,k));`, {}, NOISE + BAY + "uniform mat4 hkLocal;");
  m.slot = std(0x4c4d4d, .9);

  // ---- The arcade: the same concrete, cast smooth, with a hairline joint at the springing of the arches.
  m.arch = std(0xc9c8c5, .84, 0, {side: T.DoubleSide});
  hk.shader(m.arch, "murray-arch-2", NORMAL + WALL + HOLD + `
    float k=.95+.09*mV(w*vec2(.21,.27))+.03*(mV(w*1.9)-.5);k*=1.+near*.05*(mH(floor(w*160.))-.5);
    vec2 a=vec2(26.2-abs(p.x),15.35-abs(p.z));float d=min(a.x,a.y);
    if(p.y<16.95){
      k*=1.-.42*mLine(p.y-11.94,.014,fw)*smoothstep(15.35-2.75,15.35-2.6,max(abs(p.z),abs(p.x)-10.85));
      // Deep reveals: light comes from outside and from below, and fades without a break over the springing
      // into the vault.
      float in_=smoothstep(.03,2.5,d),up=smoothstep(5.,14.7,p.y);k*=mix(1.,.60,in_*(.35+.65*up));
      k*=mix(1.,.76,smoothstep(.05,1.,-n.y)*smoothstep(.0,.25,d))*mix(1.,.90,smoothstep(.02,.2,d)*up);
      if(d<.1){float u=a.x<a.y?p.z:p.x,s=a.x<a.y?6.40:6.76,v=mod(u+s*8.+(a.x<a.y?0.:s*.5),s);k*=1.-.18*mLine(min(v,s-v),.010,fw)*step(15.0,p.y);}
      float streak=smoothstep(.55,.92,mV(vec2((p.x+p.z)*2.9,p.y*.12)));k*=1.-.09*streak*smoothstep(9.,16.9,p.y);
      // Splashes and scuffs at the foot.
      k*=mUnder(p);
      k*=1.-.16*smoothstep(.9,.0,p.y-(p.z>12.2&&abs(p.x)<24.2?0.:3.85))*(.5+.6*mV(w*4.));
    }
    vec3 c=diffuseColor.rgb*lum*k;outgoingLight=mix(c*vec3(.955,.985,1.03),c,smoothstep(.5,.95,k));`, {}, NOISE + "uniform mat4 hkLocal;");

  // ---- Cladding of the 2018 podium: white panels 2.2 m long with open joints, a shade whiter than the tower.
  // rows: heights of horizontal joints.
  const panels = (key, color, length, rows, {ribs = 0, warm = 0, base = -9} = {}) => {
    const s = std(color, .62, 0, {side: T.DoubleSide});
    hk.shader(s, "murray-panel-" + key, NORMAL + WALL + HOLD + `
      float k=.97+.05*mV(w*vec2(.3,.5)),run=abs(n.x)>abs(n.z)?p.z:p.x;
      if(abs(n.y)<.5){
        float u=mod(run+400.,${length.toFixed(3)});k*=1.-.52*mLine(min(u,${length.toFixed(3)}-u),.012,fw);
        ${rows.map(y => `k*=1.-.52*mLine(p.y-${y.toFixed(3)},.012,fw);`).join("")}
        k*=.985+.035*mH(vec2(floor((run+400.)/${length.toFixed(3)}),${rows.map(y => `step(${y.toFixed(3)},p.y)`).join("+") || "0."}));
        ${ribs ? `float r=abs(fract(run/${ribs.toFixed(3)})-.5);k*=mix(.93,mix(.70,1.04,smoothstep(.06,.30,r)),1.-smoothstep(.02,.07,fw));` : ""}
        k*=1.-.08*smoothstep(.55,.92,mV(vec2(run*3.1,p.y*.35)));
        k*=1.-.14*smoothstep(.55,0.,p.y-(${base.toFixed(2)}))*(.4+.7*mV(w*3.));
      }else k*=.93+.05*mV(w*4.);
      // Walls behind the court arches sit in shade; the flat map casts none, so it is painted, stronger from afar.
      if(p.y>3.9&&p.z>0.&&p.z<11.7&&abs(p.x)<23.7)k*=mix(.84,.36,smoothstep(.008,.045,fw))*(1.-.25*smoothstep(8.,14.,p.y));
      k*=mUnder(p);outgoingLight=diffuseColor.rgb*lum*k${warm ? "*vec3(1.02,1.,.965)" : ""};`, {}, NOISE + "uniform mat4 hkLocal;");
    return s;
  };
  C.panels = panels;
  m.wallUpper = panels("upper", 0xd9d7d2, 2.2, [3.70]);
  m.wallLower = panels("lower", 0xd6d4cf, 2.2, [.78, 1.54], {base: 0});
  m.wallRib = panels("rib", 0xbdb9b0, 2.2, [], {ribs: .11, base: 0});
  m.wallTier = panels("tier", 0xd9d7d2, 2.2, [5.95]);
  m.wallPlain = panels("plain", 0xd8d6d0, 2.4, []);
  m.soffit = panels("soffit", 0xc4c2bd, 2.4, []);

  // ---- Patinated bronze: brown, brushed along its length, never a mirror.
  const bronze = (key, tint, dark) => {
    const s = std(0x5a4632, .5, .55);
    return street.steel(s, {tint, blur: .24, wave: .03, grain: .5, key: "murray-" + key,
      body: `mir=mix(mir,vec3(dot(mir,vec3(.33))),.5);mir*=.92+.12*hsValue(vec2((hkPos.x+hkPos.z)*1.7,hkPos.y*3.));float jr=hkPos.x+hkPos.z,jd=abs(fract(jr/2.2)-.5)*2.2,jw=fwidth(jr);mir*=1.-.55*(1.-smoothstep(.006,.008+jw,1.1-jd))*min(1.,.014/max(jw,1e-4));mir=min(mir,vec3(${dark}));`});
  };
  m.bronze = bronze("bronze", [.60, .405, .215], ".80");
  m.bronzeDark = bronze("bronze-dark", [.155, .118, .085], ".6");
  // Bronze that catches the light: brushed, golden, with an upright joint every 2.25 m (July 2018, July 2022).
  m.gold = bronze("gold", [.66, .435, .215], ".80");
  m.goldLit = std(0xb98a3a, .5, 0, {emissive: 0xc98a2c, emissiveIntensity: .55}); m.ember = std(0xff9a4a, .6, 0, {emissive: 0xff7a26, emissiveIntensity: 1.0});
  m.frame = std(0x15171a, .5, .2);
  m.steel = std(0x85898a, .55, .08);

  // ---- Window glass. It stands askew in the recess, so most of what it mirrors is the pale cheek beside it,
  // lit below and shaded above; only shallow rays escape to the street and the sky. Behind it are rooms with
  // sheer curtains and here and there a lamp.
  hk.glass("murray_window_glass", m.glass, .44, 185, 3.38);
  hk.shader(m.glass, "murray-window-glass-2", `
    vec3 g=hsAxis(inverseTransformDirection(normal,viewMatrix)),ray=hsRay();
    vec3 p=hkPos;float f=mSide(p);vec2 cell;vec3 q=mBay(p,f,cell),r=mFace(reflect(ray,g),f),v=mFace(ray,f);
    if(f>1.5){q.x=-q.x;r.x=-r.x;v.x=-v.x;}
    float id=mH(cell+f*37.+3.),id2=mH(cell*1.7+f*11.+9.);
    // What the pane mirrors: cheek (from -1.44,0 back to .05,-1.34), soffit, sill, or out through the opening.
    float tc=1e3,ts=r.y>1e-4?(${n4(OPEN)}-q.y)/r.y:r.y<-1e-4?-q.y/r.y:1e3,to=r.z>1e-4?-q.z/r.z:1e3;
    vec3 cn=normalize(vec3(1.34,0.,1.49));float cd=dot(r,cn);if(cd<-1e-4)tc=max(0.,dot(vec3(-1.44,0.,0.)-vec3(q.x,0.,q.z),cn)/cd);
    vec3 seen;float open=0.;
    if(to<tc&&to<ts){open=1.;seen=mix(hsStreet(p,reflect(ray,g)),vec3(.60,.68,.72),.40);}
    else{vec3 h=q+r*min(tc,ts);seen=tc<ts?vec3(.36,.37,.37)*(1.85*mOpen(h)-.85):r.y>0.?vec3(.085,.092,.09):vec3(.24,.245,.24)*mOpen(h);}
    float cosv=clamp(abs(dot(g,ray)),0.,1.),fres=mix(.20,.42,open)+(1.-mix(.20,.42,open))*pow(1.-cosv,2.8);
    // The room: ceiling with a few downlights over dark, or a pale greenish blind drawn over all or most of it.
    vec3 gl=normalize(vec3(-.657,0.,.754));vec3 ax=normalize(vec3(-1.33,0.,-1.16));float s=dot(q-vec3(1.41,0.,-.14),ax);
    vec3 in_=v-gl*2.*max(0.,dot(v,gl));float tz=max(.06,-dot(in_,gl)),tcl=(${n4(OPEN)}+.12-q.y)/max(in_.y,1e-4);vec3 hit=q+in_*tcl;
    float up=step(.02,in_.y)*step(tcl*tz,4.2);vec3 brown=id2<.4?vec3(.095,.070,.052):id2<.75?vec3(.050,.052,.050):vec3(.105,.112,.106);
    vec3 room=mix(vec3(.013,.014,.015),brown*(.55+.45*exp(-.35*tcl*tz)),up);
    vec2 lp=vec2(dot(hit-vec3(1.41,0.,-.14),ax),tcl*tz)-vec2(.7+.5*id2,.9);lp.y-=1.3*floor(clamp(lp.y/1.3+.5,0.,2.));
    room+=vec3(.75,.68,.55)*(1.-smoothstep(.05,.09,length(lp)))*up*step(.35,id2);
    float blind=id<.42?1.:id<.52?step(.75+.5*id2,s):0.;
    vec3 cloth=mix(vec3(.27,.31,.285),vec3(.335,.345,.315),id2)*(.93+.07*sin(s*21.))*(1.45*mOpen(q)-.45);
    room=mix(room,cloth,blind*.92);
    // An inner rim of dark grey, a finger's width inside the black frame.
    float edge=min(min(s-.14,1.77-s),min(q.y-.22,${n4(OPEN)}-.15-q.y)),rim=1.-smoothstep(.045,.055,edge);
    outgoingLight=mix(mix(room,seen,fres*mix(1.,.62,blind)),vec3(.045,.05,.055),rim*.85)*hkStrength+outgoingLight*.03;`, street.uniforms(), street.STREET + NOISE + BAY);

  // ---- Clear glazing: lobby, pavilion and roof restaurant. A streetscape in reflection over what stands behind.
  const clear = (key, color, opacity, amount) => {
    const s = std(color, .12, .1, {transparent: true, opacity, side: T.DoubleSide, depthWrite: false});
    hk.shader(s, "murray-clear-" + key, `
      vec3 g=hsAxis(inverseTransformDirection(normal,viewMatrix)),ray=hsRay();if(dot(g,ray)>0.)g=-g;
      float fres=pow(1.-abs(dot(g,ray)),4.),k=${amount.toFixed(2)}+(.80-${amount.toFixed(2)})*fres;
      vec3 seen=hsStreet(hkPos,reflect(ray,g))*hkStrength;
      outgoingLight=mix(diffuseColor.rgb*.35,seen,k/(k+diffuseColor.a*(1.-k)+.001));
      diffuseColor.a=k+diffuseColor.a*(1.-k);`, street.uniforms(), street.STREET);
    return s;
  };
  m.glassClear = clear("lobby", 0x2f3a3c, .30, .10);
  m.lobbyGlass = clear("hall", 0x1a1d1d, .42, .13);
  m.entryGlass = clear("entry", 0x140d08, .20, .05);
  m.glassRail = clear("rail", 0x86a49c, .16, .07);
  hk.glass("murray_rail_glass", m.glassRail0 = std(0x9cb9c2, .1, .18), .52, 16, 1.8);
  hk.glass("murray_lobby_glass", m.glassLobby0 = std(0x5d7784, .1, .24), .58, 22, 2.25);
  hk.glass("murray_pavilion_roof", m.skylightGlass, .30, 16, 2.4);

  // ---- Mechanical louvres: horizontal blades that keep their pitch in metres.
  m.louverDark = std(0x3b3f43, .7, .2);
  hk.shader(m.louverDark, "murray-louvre", HOLD + `float b=fract(hkPos.y/.085),fw=fwidth(hkPos.y/.085);float k=mix(mix(.28,1.25,smoothstep(.15,.85,b)),.72,smoothstep(.35,1.,fw));outgoingLight=diffuseColor.rgb*lum*k;`);

  // ---- Stone underfoot. Slabs lie in a grid with darker bands; both are measured in local metres.
  // cell: [along x, along z] of the band grid, offset, band width. turn: 45 lays the slabs on the diagonal.
  const slabs = (key, color, {slab = [.9, .45], cell = null, at = [0, 0], band = .3, pair = 0, turn = 0, dark = .60, cross = 0, vary = .15} = {}) => {
    const s = std(color, .82, 0, {side: T.DoubleSide}), a = turn * Math.PI / 180;
    hk.shader(s, "murray-slabs-" + key, NORMAL + HOLD + `
      vec2 w=p.xz;float fw=max(length(fwidth(w))*.7,1e-4),near=1.-smoothstep(.004,.03,fw),mid=1.-smoothstep(.10,.35,fw);
      vec2 u=mat2(${Math.cos(a).toFixed(5)},${Math.sin(a).toFixed(5)},${(-Math.sin(a)).toFixed(5)},${Math.cos(a).toFixed(5)})*w,S=vec2(${slab.map(v => v.toFixed(3)).join(",")});
      float row=floor(u.y/S.y);vec2 g=vec2(u.x/S.x+mod(row,2.)*.5,u.y/S.y),i=floor(g),e=min(fract(g),1.-fract(g))*S;
      float inband=0.,edge=9.;
      ${cell ? `vec2 b=w-vec2(${at.map(v => v.toFixed(3)).join(",")}),B=vec2(${cell.map(v => v.toFixed(3)).join(",")});
      ${cross ? "b=mat2(.70711,.70711,-.70711,.70711)*b;" : ""}
      vec2 o=abs(b-B*floor(b/B+.5))${pair ? `;o=abs(o-${(pair / 2).toFixed(3)})` : ""};vec2 z=o-${(band / 2).toFixed(3)};edge=min(abs(z.x),abs(z.y));if(max(z.x,z.y)<0.)edge=9.;
      float af=max(fw,.002);inband=1.-smoothstep(-af,af,min(z.x,z.y));` : ""}
      float tone=${(1.005 - vary / 2).toFixed(3)}+${vary.toFixed(3)}*mix(.5,mH(i+.5),mid)+.05*(mV(w*.7)-.5);
      // Veins and clouds of a grey sandstone-like granite.
      tone*=.95+.10*mV(u*vec2(2.1,9.)+i*3.)*mid+near*.10*(mH(floor(w*210.))-.5);
      float joint=max(mLine(min(e.x,e.y),.006,fw)*(1.-inband),mLine(edge,.006,fw))*.55;
      vec3 c=diffuseColor.rgb*mix(1.,${dark.toFixed(2)}*(1.+near*.2*(mH(floor(w*160.))-.5)),inband)*tone*(1.-joint);
      // Tyre marks, damp and old drips.
      c*=1.-.10*smoothstep(.55,.9,mV(w*.45+7.))-.08*step(.93,mV(w*3.3))*near;
      outgoingLight=c*lum*mUnder(p);`, {}, NOISE + "uniform mat4 hkLocal;");
    return s;
  };
  C.slabs = slabs;
  m.forecourt = slabs("court", 0x93979b, {slab: [.9, .45], cell: [6.76, 6.2], at: [0, 21.6], band: .22, pair: .95, turn: 45, dark: .50, vary: .46});
  m.deck = slabs("deck", 0x8f918f, {slab: [.6, .3], cell: [4.6, 4.6], at: [1.2, 27.4], band: .26, turn: 45, dark: .64, vary: .28});
  m.ramp = slabs("ramp", 0x8f9394, {slab: [.6, .6], cell: [2.62, 2.62], at: [0, 12.1], band: .20, turn: 45, dark: .66, cross: 1});
  m.lane = slabs("lane", 0x727475, {slab: [.42, .30], cell: [7.6, 5.2], at: [30.5, 44.2], band: .34, turn: 0, dark: .58, vary: .26});
  m.laneDeep = slabs("lane-deep", 0x4a4a49, {slab: [.42, .30]}); m.walk = slabs("walk", 0x6d665d, {slab: [.4, .2], vary: .2});
  m.pave = slabs("pave", 0x7f7b75, {slab: [.6, .3], turn: 0});
  m.roofDeck = slabs("roof", 0x9b9a95, {slab: [.9, .45], turn: 45});
  // Light grey granite of the tree planter, in stones 1.2 m long.
  m.graniteLight = std(0x84857f, .8);
  hk.shader(m.graniteLight, "murray-light-granite", NORMAL + WALL + HOLD + `lum*=mix(.55,1.,mUnder(p));float k=.9+.16*mV(w*2.3)+near*.22*(mH(floor(w*210.))-.5),u=mod((abs(n.x)>abs(n.z)?p.z:p.x)+300.,1.2);
    if(abs(n.y)<.5){k*=1.-.45*mLine(min(u,1.2-u),.012,fw);k*=1.-.35*mLine(p.y-.80,.012,fw);k*=1.-.18*smoothstep(.5,0.,p.y);}outgoingLight=diffuseColor.rgb*lum*k;`, {}, NOISE + "uniform mat4 hkLocal;");
  // Plain render below the outer edges of the two roads: a base, not a wall anyone has photographed, so it stays quiet.
  m.base = std(0x7d7b75, .95, 0, {side: T.DoubleSide});
  hk.shader(m.base, "murray-base", NORMAL + WALL + HOLD + `outgoingLight=diffuseColor.rgb*lum*(.90+.12*mV(w*vec2(.35,.6)));`, {}, NOISE + "uniform mat4 hkLocal;");
  m.graniteDark = std(0x3c3e40, .7);
  hk.shader(m.graniteDark, "murray-dark-granite", NORMAL + WALL + HOLD + `lum*=mUnder(p);
    float k=.9+.2*mV(w*2.)+near*.5*(mH(floor(w*190.))-.5);float u=mod(w.x+300.,1.2);k*=1.-.5*mLine(min(u,1.2-u),.010,fw)*step(abs(n.y),.6);outgoingLight=diffuseColor.rgb*lum*k;`, {}, NOISE + "uniform mat4 hkLocal;");
  // Weathered concrete of kerbs, low walls and retaining walls beside the roads.
  m.kerb = std(0x8f8c86, .92, 0, {side: T.DoubleSide});
  hk.shader(m.kerb, "murray-kerb", NORMAL + WALL + HOLD + `
    float k=.82+.30*mV(w*vec2(1.1,1.9))+near*.24*(mH(floor(w*120.))-.5);float run=abs(n.x)>abs(n.z)?p.z:p.x,u=mod(run+300.,.98);
    k*=1.-.5*mLine(min(u,.98-u),.012,fw);k*=1.-.30*smoothstep(.45,.95,mV(vec2(run*2.2,p.y*.5)))*step(abs(n.y),.6);outgoingLight=diffuseColor.rgb*lum*k;`, {}, NOISE + "uniform mat4 hkLocal;");
  m.soil = std(0x4a3d30, .96);
  m.lawn = std(0x4d5f35, .95);
  hk.shader(m.lawn, "murray-lawn", HOLD + `vec2 w=hkPos.xz;float fw=length(fwidth(w));outgoingLight=diffuseColor.rgb*lum*(.62+.5*mV(w*2.1)+.45*(mV(w*vec2(46.,38.))-.4)*(1.-smoothstep(.02,.08,fw)));`, {}, NOISE);
  // Clipped foliage: leaves of 5 to 8 cm computed over the face of the hedge, glossy on top, dark in the gaps.
  m.hedgeCore = std(0x3c5a22, .9);
  hk.shader(m.hedgeCore, "murray-hedge-face", NORMAL + WALL + HOLD + `float fade=1.-smoothstep(.013,.045,fw),best=0.,tone=.5;
    for(int L=0;L<3;L++){float c=.066-.010*float(L);vec2 g=w/c+float(L)*7.3,i=floor(g);
      for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 k=i+vec2(float(a),float(b));float h=mH(k+float(L)*31.);vec2 o=g-k-vec2(mH(k+3.7),mH(k+9.1));float t=h*6.283;o=mat2(cos(t),-sin(t),sin(t),cos(t))*o;
        float leaf=1.-smoothstep(.78,1.,length(o*vec2(1.25,2.5)));if(leaf>.2&&h+.35*float(L)>best){best=h+.35*float(L);tone=(.42+.85*mH(k+17.))*(.72+.28*float(L))*(1.-.35*smoothstep(.0,.12,abs(o.y)-.02)*.6)*(.8+.4*step(0.,o.y));}}}
    float lit=best>0.?tone:.12;vec3 c=mix(vec3(.012,.022,.008),vec3(.074,.099,.042),clamp(lit,0.,1.2));c=mix(c,vec3(.108,.140,.062),step(.93,mH(floor(w/.21)))*.35*fade);
    c=mix(vec3(.038,.051,.023)*(.45+1.1*mV(w*4.5)*mV(w*1.7+4.)*2.),c,fade);outgoingLight=c*lum*(.82+.30*mV(w*vec2(.9,1.4)))*(n.y>.5?1.25:1.);`, {}, NOISE + "uniform mat4 hkLocal;");
  // Pavilion roof: flat white panels about 1.5 m square with thin joints and a little dust (aerial photograph).
  m.pavRoof = std(0xcfcdc6, .7);
  hk.shader(m.pavRoof, "murray-pavilion-roof", NORMAL + HOLD + `vec2 w=p.xz,q=abs(fract(w/1.52)-.5)*1.52;float fw=max(length(fwidth(w))*.7,1e-4);
    float k=.92+.12*mV(w*.7);k*=1.-.45*max(mLine(.76-q.x,.03,fw),mLine(.76-q.y,.03,fw));outgoingLight=diffuseColor.rgb*lum*k;`, {}, NOISE + "uniform mat4 hkLocal;");
  m.lobbyFloor = std(0x26221e, .25, .1);
  m.innerBand = panels("inner", 0xd3d2ce, 2.2535, [10.77]); m.innerWall = panels("inner-wall", 0xcfcdc8, 2.15, [5.9, 8.2, 10.45]);
  m.rampWall = panels("ramp", 0xd3d1cc, 2.2, []); m.innerBack = std(0x4a4c4e, .9);
  m.rib = std(0xb9bab9, .9); m.ceiling = std(0xa9abab, .95);
  // Brightest over the ramp, where the court throws light up; dim on the Garden Road side.
  for (const [k, x] of [["rib", m.rib], ["ceiling", m.ceiling]]) hk.shader(x, "murray-" + k, NORMAL + HOLD + "outgoingLight=diffuseColor.rgb*min(lum,.9)*(n.y<-.5?1.05:.74)*mix(.30,1.,smoothstep(-4.,8.,p.z))*(.80+.20*smoothstep(3.6,0.,min(26.2-abs(p.x),15.35-abs(p.z))-1.));", {}, "uniform mat4 hkLocal;");
  // Tall bronze panels behind the arches: soft light from above in pools, dark slits in pairs.
  m.bronzeWall = std(0x4c3321, .7);
  hk.shader(m.bronzeWall, "murray-bronze-wall", NORMAL + WALL + HOLD + `float u=mod(w.x+400.,.5633),v=mod(w.x+400.+.3,3.38);
    float pool=.55+.45*cos((w.x-.8)*1.86),k=(.34+.95*smoothstep(12.4,15.6,p.y)*pool)*(.92+.12*mV(vec2(w.x*9.,p.y*.5)));
    k*=1.-.30*mLine(min(u,.5633-u),.012,fw);k*=1.-.8*mLine(v-1.7,.045,fw);outgoingLight=diffuseColor.rgb*mix(.16,1.,step(n.z,-.5))*k*mix(.55,1.,min(lum,1.));`, {}, NOISE + "uniform mat4 hkLocal;");
  m.slats = std(0x6e4226, .7, 0, {emissive: 0x3a1c0a, emissiveIntensity: .5});
  hk.shader(m.slats, "murray-slats", HOLD + `float g=hkPos.z/.20,b=abs(fract(g)-.5),fw=fwidth(g);outgoingLight=(diffuseColor.rgb*min(lum,.8)*.7+vec3(.10,.045,.015))*mix(mix(.25,1.2,smoothstep(.12,.2,b)),.8,smoothstep(.25,.7,fw));`);
  m.room = std(0x43301f, .9); m.ceilingWarm = std(0x6b563f, .8, 0, {emissive: 0x3a2412, emissiveIntensity: .35});
  m.timberDeep = std(0x5a4232, .8, 0, {side: T.DoubleSide});
  // Dark brown boards under the north corner; daylight comes in from the opening (z = -23) and dies away inside.
  hk.shader(m.timberDeep, "murray-timber-deep", NORMAL + HOLD + `float u=abs(n.y)>.5||abs(n.x)>.5?p.z:p.x,b=abs(fract(u/.24)-.5);outgoingLight=diffuseColor.rgb*mix(.35,1.,min(lum,1.))*mix(.16,.85,smoothstep(-8.,-22.,p.z))*(abs(n.y)>.5?.6:1.)*mix(1.,.45,smoothstep(.44,.49,b));`, {}, "uniform mat4 hkLocal;");
  // The entrance hall behind the Garden Road glazing: red-brown boards, lit from the back and from the ceiling.
  m.hall = std(0x38241a, .8, 0, {side: T.DoubleSide});
  hk.shader(m.hall, "murray-hall", NORMAL + HOLD + `float u=abs(n.x)>.5?p.z:p.x,b=abs(fract(u/.55)-.5);outgoingLight=diffuseColor.rgb*(.30+.95*smoothstep(-7.,2.,p.z)*(.55+.45*smoothstep(4.2,6.8,p.y)))*mix(1.,.55,smoothstep(.47,.49,b));`, {}, "uniform mat4 hkLocal;");
  m.hallSlats = std(0x64351f, .7, 0, {side: T.DoubleSide});
  hk.shader(m.hallSlats, "murray-hall-slats", HOLD + `float g=hkPos.x/.26,b=abs(fract(g)-.5),fw=fwidth(g);outgoingLight=diffuseColor.rgb*mix(mix(.12,1.15,smoothstep(.14,.22,b)),.62,smoothstep(.3,.8,fw))*(.7+.5*smoothstep(-8.,0.,hkPos.z));`);
  m.hallGlow = new T.MeshBasicMaterial({color: 0xd9913f}); m.hallFloor = std(0x2c1f16, .5); m.timberWall = std(0x54402f, .65);
  hk.shader(m.timberWall, "murray-timber", HOLD + `float u=hkPos.x+hkPos.z,b=fract(u/.14);outgoingLight=diffuseColor.rgb*lum*(.55+.5*smoothstep(.0,.25,b)*smoothstep(1.,.8,b))*(.85+.3*mV(vec2(u*7.,hkPos.y*.8)));`, {}, NOISE);
  m.white = m.arch; m.whitePanel = m.arch; m.whiteWarm = m.wallPlain;

  m.carpet = std(0x73767a, .95); m.roofTop = std(0xaeaca6, .72);
  hk.shader(m.roofTop, "murray-roof-top", NORMAL + HOLD + `vec2 w=p.xz;float k=.88+.16*mV(w*.5)+.06*mV(w*3.);outgoingLight=diffuseColor.rgb*lum*k*(n.y<.5?.45:1.);`, {}, NOISE + "uniform mat4 hkLocal;");
  // Rooms seen through glass: matt, dark enough for daylight, with lamps that stay weak by day.
  m.roomBack = std(0x3c3a37, .92); m.timber = std(0x6a4a31, .6); m.lobbyDark = std(0x1d1c1b, .35, .1);
  m.lobbyMarble = std(0xcfc9bd, .4); m.curtain = std(0xb9b3a7, .9, 0, {side: T.DoubleSide});
  hk.shader(m.curtain, "murray-curtain", HOLD + `float u=hkPos.x+hkPos.z;outgoingLight=diffuseColor.rgb*lum*(.62+.42*(.5+.5*sin(u*38.+sin(hkPos.y*1.1+u)*.6)));`);
  m.shelfWarm = std(0x8a6238, .8, 0, {emissive: 0xc07a34, emissiveIntensity: .42});
  m.lampWarm = std(0xffe2b8, .5, 0, {emissive: 0xffb765, emissiveIntensity: .85});
  m.linen = std(0xd9d2c4, .85, 0, {side: T.DoubleSide}); m.canvas = std(0xb5aa97, .9, 0, {side: T.DoubleSide}); m.rattan = std(0x6e543a, .8); m.fabric = std(0x8d9296, .9); m.fabricBlue = std(0x1d5470, .85);
  // Greys that stand in open shade keep their own hue instead of taking on the blue of the sky.
  const grey = C.grey = (x, k = 1) => hk.shader(x, "murray-grey-" + k, HOLD + `outgoingLight=mix(diffuseColor.rgb*lum*${k.toFixed(2)},outgoingLight,.12);`);
  grey(m.steel); grey(m.innerBack, .5); grey(m.room, .8); grey(m.lobbyDark); grey(m.linen); grey(m.rattan); grey(m.fabric); grey(m.soil); grey(m.carpet, .8); grey(m.lobbyFloor);
  return m;
};
