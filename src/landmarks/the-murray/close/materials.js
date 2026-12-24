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
    float mUnder(vec3 p){float c=max(p.x-20.,p.z-26.6),l=28.35-p.x;return p.y>3.3||p.z<11.||c<0.||l<0.?1.:mix(.10,1.,exp(-.62*min(c,l)));}
    float mLine(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,abs(d)))*min(1.,w/(fw*.8+w*.4));}`;
  // The window a point belongs to: x along the bay, y above its floor, z out of the face (negative inside).
  // cell.x counts bays, cell.y floors, cell.z faces (0 SE, 1 NW, 2 NE, 3 SW).
  const BAY = `
    vec3 mFace(vec3 v,float f){return f<.5?v:f<1.5?vec3(-v.x,v.y,-v.z):f<2.5?vec3(-v.z,v.y,v.x):vec3(v.z,v.y,-v.x);}
    float mSide(vec3 p){vec2 a=vec2(25.75-abs(p.x),14.9-abs(p.z));
      return abs(p.x)<22.66&&a.y<a.x+1.7?(p.z>0.?0.:1.):(p.x>0.?2.:3.);}
    vec3 mBay(vec3 p,float f,out vec2 cell){
      vec3 q=mFace(p,f);bool l=f<1.5;float w=l?3.23:2.94,e=l?22.61:11.76;
      cell=vec2(floor((q.x+e)/w),floor((p.y-16.)/3.32));
      return vec3(q.x+e-(cell.x+.5)*w,p.y-16.-cell.y*3.32,q.z-(l?14.9:25.75));}
    // The short faces are handed the other way: mirror them, so that one set of numbers serves both.
    #define mHand(q,f) if(f>1.5){q.x=-q.x;}
    // How much sky a point inside the recess still sees. The soffit cuts the light off on a slant.
    float mOpen(vec3 q){float d=max(-q.z,0.),s=smoothstep(-.55,.75,(3.08-q.y)-d*1.02);
      return mix(.60,1.,s)*mix(1.,.88,smoothstep(.1,1.7,d));}`;
  const NORMAL = "vec3 n=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);vec3 p=hkPos;";
  const HOLD = "float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);";
  const WALL = "vec2 w=abs(n.y)>.65?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);float fw=max(length(fwidth(w))*.7,1e-4),near=1.-smoothstep(.004,.03,fw);";

  // ---- The tower: painted precast concrete. Panel joints every half floor, rain streaks below ledges,
  // grime where water stands, and soft daylight shade inside the slanted recesses.
  m.tower = std(0xc9c8c5, .84);
  hk.shader(m.tower, "murray-tower-1", NORMAL + WALL + HOLD + `
    float k=1.,f=mSide(p),a=abs(f<1.5?p.x:p.z);vec2 cell;vec3 q=mBay(p,f,cell);mHand(q,f)
    bool bays=a<(f<1.5?22.61:11.76)&&p.y<85.72;
    k*=.955+.09*mV(w*vec2(.23,.31))+.03*(mV(w*2.3)-.5);
    k*=1.+near*.05*(mH(floor(w*160.))-.5);
    if(bays){
      float d=-q.z;
      if(d>.035||n.y<-.4){
        k*=mOpen(q);
        if(n.y<-.4)k*=mix(1.45,.98,smoothstep(0.,1.6,d));
        else if(n.y>.4)k*=mix(.96,.62,smoothstep(.1,1.5,d))*(.9+.14*mV(w*3.));
        else k*=mix(1.02,.93,smoothstep(.2,1.4,d));
        // Dust that rain washes down the slanted cheek.
        if(abs(n.y)<.4)k*=1.-.06*smoothstep(.45,.85,mV(vec2(q.x*3.5+cell.x*9.,cell.y*7.+p.y*.35)));
      }else{
        // Ledges and piers: a joint at each floor, and dirt drawn down from the sill.
        float j=mLine(q.y-.004,.012,fw);k*=1.-.38*j;
        float under=smoothstep(.0,.3,3.32-q.y)*(1.-smoothstep(.0,.55,q.y));
        k*=1.-.09*smoothstep(.45,.9,mV(vec2(p.x*4.2+p.z*4.2,cell.y*3.+p.y*.22)))*(.45+.55*under);
        k*=1.-.05*smoothstep(1.1,1.6,abs(q.x));
      }
    }else{
      // Corner piers and the crown: panels 1.66 m high.
      float edge=f<1.5?22.61:11.76;
      float h=mod(p.y-16.,1.66);k*=1.-.30*mLine(min(h,1.66-h),.012,fw);
      if(p.y>85.72&&a<edge){float b=f<1.5?3.23:2.94,u=mod(a+(f<1.5?0.:0.),b);k*=1.-.24*mLine(min(u,b-u),.012,fw);}
      else k*=1.-.20*mLine(a-edge-.55,.010,fw);
      k*=.985+.03*mH(vec2(floor((p.y-16.)/1.66),f*7.+step(edge,a)));
      float streak=smoothstep(.5,.92,mV(vec2((p.x-p.z)*2.6,p.y*.10)));
      k*=1.-.035*streak-.06*streak*smoothstep(3.,0.,92.4-p.y);
    }
    vec3 c=diffuseColor.rgb*lum*k;
    // Overcast daylight: the shade in the recesses is a little cooler than the lit faces.
    outgoingLight=mix(c*vec3(.955,.985,1.03),c,smoothstep(.45,.95,k));`, {}, NOISE + BAY + "uniform mat4 hkLocal;");

  // ---- The arcade: the same concrete, cast smooth, with a hairline joint at the springing of the arches.
  m.arch = std(0xc9c8c5, .84, 0, {side: T.DoubleSide});
  hk.shader(m.arch, "murray-arch-1", NORMAL + WALL + HOLD + `
    float k=.95+.09*mV(w*vec2(.21,.27))+.03*(mV(w*1.9)-.5);k*=1.+near*.05*(mH(floor(w*160.))-.5);
    vec2 a=vec2(26.2-abs(p.x),15.35-abs(p.z));float d=min(a.x,a.y);
    if(p.y<16.4){
      k*=1.-.42*mLine(p.y-12.10,.014,fw);
      // Deep reveals: light comes from outside and is lost towards the ceiling.
      k*=mix(1.,.62,smoothstep(.05,2.7,d)*(.45+.55*smoothstep(6.,14.6,p.y)));
      k*=1.-.30*smoothstep(12.2,14.7,p.y)*smoothstep(.03,.7,d);
      if(d<.1){float u=a.x<a.y?p.z:p.x,s=a.x<a.y?5.88:6.46,v=mod(u+s*8.+(a.x<a.y?0.:s*.5),s);k*=1.-.18*mLine(min(v,s-v),.010,fw)*step(14.7,p.y);}
      float streak=smoothstep(.55,.92,mV(vec2((p.x+p.z)*2.9,p.y*.12)));k*=1.-.09*streak*smoothstep(9.,16.4,p.y);
      // Splashes and scuffs at the foot.
      k*=mUnder(p);
      k*=1.-.16*smoothstep(.9,.0,p.y-(p.z>12.2&&abs(p.x)<23.2?0.:3.85))*(.5+.6*mV(w*4.));
    }
    if(n.y<-.4)k*=.70;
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
      body: `mir=mix(mir,vec3(dot(mir,vec3(.33))),.5);mir*=.92+.12*hsValue(vec2((hkPos.x+hkPos.z)*1.7,hkPos.y*3.));mir=min(mir,vec3(${dark}));`});
  };
  m.bronze = bronze("bronze", [.50, .345, .205], ".72");
  m.bronzeDark = bronze("bronze-dark", [.155, .118, .085], ".6");
  m.frame = std(0x2b2723, .55, .35);
  m.steel = std(0x85898a, .55, .08);

  // ---- Window glass. It stands askew in the recess, so most of what it mirrors is the pale cheek beside it,
  // lit below and shaded above; only shallow rays escape to the street and the sky. Behind it are rooms with
  // sheer curtains and here and there a lamp.
  hk.glass("murray_window_glass", m.glass, .44, 185, 3.23);
  hk.shader(m.glass, "murray-window-glass-1", `
    vec3 g=hsAxis(inverseTransformDirection(normal,viewMatrix)),ray=hsRay();
    vec3 p=hkPos;float f=mSide(p);vec2 cell;vec3 q=mBay(p,f,cell),r=mFace(reflect(ray,g),f),v=mFace(ray,f);
    float hand=1.;if(f>1.5){q.x=-q.x;r.x=-r.x;v.x=-v.x;hand=-1.;}
    float id=mH(cell+f*37.+3.),id2=mH(cell*1.7+f*11.+9.);
    // What the pane mirrors: cheek (from -1.40,0 back to .20,-1.70), soffit, sill, or out through the opening.
    float tc=1e3,ts=r.y>1e-4?(3.08-q.y)/r.y:r.y<-1e-4?(.24-q.y)/r.y:1e3,to=r.z>1e-4?-q.z/r.z:1e3;
    vec3 cn=normalize(vec3(1.7,0.,1.6));float cd=dot(r,cn);if(cd<-1e-4)tc=max(0.,dot(vec3(-1.40,0.,0.)-vec3(q.x,0.,q.z),cn)/cd);
    vec3 seen;
    if(to<tc&&to<ts)seen=mix(hsStreet(p,reflect(ray,g)),vec3(.60,.66,.66),.30);
    else{vec3 h=q+r*min(tc,ts);seen=tc<ts?vec3(.46,.47,.465)*(1.85*mOpen(h)-.85):r.y>0.?vec3(.085,.092,.09):vec3(.36,.365,.36)*mOpen(h);}
    float cosv=clamp(abs(dot(g,ray)),0.,1.),fres=.35+.60*pow(1.-cosv,2.6);
    // The room behind: a dark box with a paler ceiling, sheer curtains drawn to a different width in each.
    vec3 gl=normalize(vec3(-.786,0.,.618));float s=dot(q-vec3(1.38,0.,-.16),normalize(vec3(-1.18,0.,-1.50)));
    vec3 room=mix(vec3(.018,.017,.016),vec3(.050,.046,.040),smoothstep(1.4,3.,q.y+v.y*2.));
    float drawn=id<.34?0.:id<.72?.34+.5*id2:2.2,side=step(.5,id2)*1.9,cs=abs(s-side);
    float fold=.5+.5*sin(s*34.+sin(q.y*1.3+id*20.)*.7),cur=(1.-smoothstep(drawn-.02,drawn+.03,cs))*step(.01,drawn);
    vec3 sheer=vec3(.125,.125,.117)*(.80+.24*fold)*mix(.72,1.05,mOpen(q));
    room=mix(room,sheer,cur*.86);
    float lit=step(.945,mH(cell*3.1+f*5.))*(1.-.5*cur);
    room+=vec3(.30,.18,.075)*lit*(.18+.9*exp(-pow((q.y-1.35)*1.5,2.)-pow((s-.5-id2*.8)*1.7,2.)));
    outgoingLight=mix(room,seen,fres)*hkStrength+outgoingLight*.05;`, street.uniforms(), street.STREET + NOISE + BAY);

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
  m.glassRail = clear("rail", 0x86a49c, .16, .07);
  hk.glass("murray_rail_glass", m.glassRail0 = std(0x9cb9c2, .1, .18), .52, 16, 1.8);
  hk.glass("murray_lobby_glass", m.glassLobby0 = std(0x5d7784, .1, .24), .58, 22, 2.25);
  hk.glass("murray_pavilion_roof", m.skylightGlass, .30, 16, 2.4);

  // ---- Mechanical louvres: horizontal blades that keep their pitch in metres.
  m.louverDark = std(0x3b3f43, .7, .2);
  hk.shader(m.louverDark, "murray-louvre", HOLD + `float b=fract(hkPos.y/.085),fw=fwidth(hkPos.y/.085);float k=mix(mix(.28,1.25,smoothstep(.15,.85,b)),.72,smoothstep(.35,1.,fw));outgoingLight=diffuseColor.rgb*lum*k;`);

  // ---- Stone underfoot. Slabs lie in a grid with darker bands; both are measured in local metres.
  // cell: [along x, along z] of the band grid, offset, band width. turn: 45 lays the slabs on the diagonal.
  const slabs = (key, color, {slab = [.9, .45], cell = null, at = [0, 0], band = .3, turn = 0, dark = .60, cross = 0} = {}) => {
    const s = std(color, .82, 0, {side: T.DoubleSide}), a = turn * Math.PI / 180;
    hk.shader(s, "murray-slabs-" + key, NORMAL + HOLD + `
      vec2 w=p.xz;float fw=max(length(fwidth(w))*.7,1e-4),near=1.-smoothstep(.004,.03,fw),mid=1.-smoothstep(.10,.35,fw);
      vec2 u=mat2(${Math.cos(a).toFixed(5)},${Math.sin(a).toFixed(5)},${(-Math.sin(a)).toFixed(5)},${Math.cos(a).toFixed(5)})*w,S=vec2(${slab.map(v => v.toFixed(3)).join(",")});
      float row=floor(u.y/S.y);vec2 g=vec2(u.x/S.x+mod(row,2.)*.5,u.y/S.y),i=floor(g),e=min(fract(g),1.-fract(g))*S;
      float inband=0.,edge=9.;
      ${cell ? `vec2 b=w-vec2(${at.map(v => v.toFixed(3)).join(",")}),B=vec2(${cell.map(v => v.toFixed(3)).join(",")});
      ${cross ? "b=mat2(.70711,.70711,-.70711,.70711)*b;" : ""}
      vec2 o=abs(b-B*floor(b/B+.5)),z=o-${(band / 2).toFixed(3)};edge=min(abs(z.x),abs(z.y));if(max(z.x,z.y)<0.)edge=9.;
      float af=max(fw,.002);inband=1.-smoothstep(-af,af,min(z.x,z.y));` : ""}
      float tone=.93+.15*mix(.5,mH(i+.5),mid)+.05*(mV(w*.7)-.5);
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
  m.forecourt = slabs("court", 0x989a9a, {slab: [.6, .3], cell: [6.46, 6.0], at: [0, 20.6], band: .36, dark: .55});
  m.deck = slabs("deck", 0x8f918f, {slab: [.6, .3], cell: [4.6, 4.6], at: [1.2, 27.4], band: .26, turn: 45, dark: .64});
  m.ramp = slabs("ramp", 0x8f9394, {slab: [.6, .6], cell: [2.62, 2.62], at: [0, 12.1], band: .20, turn: 45, dark: .66, cross: 1});
  m.lane = slabs("lane", 0x727475, {slab: [.42, .30], cell: [7.6, 5.2], at: [30.5, 44.2], band: .34, turn: 0, dark: .58});
  m.pave = slabs("pave", 0x7f7b75, {slab: [.6, .3], turn: 0});
  m.roofDeck = slabs("roof", 0x9b9a95, {slab: [.9, .45], turn: 45});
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
  m.hedgeCore = std(0x26301c, 1);
  // Pavilion roof: flat white panels about 1.5 m square with thin joints and a little dust (aerial photograph).
  m.pavRoof = std(0xcfcdc6, .7);
  hk.shader(m.pavRoof, "murray-pavilion-roof", NORMAL + HOLD + `vec2 w=p.xz,q=abs(fract(w/1.52)-.5)*1.52;float fw=max(length(fwidth(w))*.7,1e-4);
    float k=.92+.12*mV(w*.7);k*=1.-.45*max(mLine(.76-q.x,.03,fw),mLine(.76-q.y,.03,fw));outgoingLight=diffuseColor.rgb*lum*k;`, {}, NOISE + "uniform mat4 hkLocal;");
  m.lobbyFloor = std(0x26221e, .25, .1);
  m.innerBand = panels("inner", 0xcfcdc8, 2.15, [11.5]); m.innerWall = panels("inner-wall", 0xcfcdc8, 2.15, [5.9, 8.2, 10.5]);
  m.rampWall = panels("ramp", 0xd3d1cc, 2.2, []); m.innerBack = std(0x4a4c4e, .9);
  m.rib = std(0x838484, .9); m.ceiling = std(0x606263, .95);
  for (const [k, x] of [["rib", m.rib], ["ceiling", m.ceiling]]) hk.shader(x, "murray-" + k, NORMAL + HOLD + "outgoingLight=diffuseColor.rgb*min(lum,.9)*(n.y<-.5?1.05:.62);", {}, "uniform mat4 hkLocal;");
  m.room = std(0x3a332b, .9); m.ceilingWarm = std(0x6b563f, .8, 0, {emissive: 0x3a2412, emissiveIntensity: .35});
  m.timberWall = std(0x54402f, .65);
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
  grey(m.steel); grey(m.innerBack, .5); grey(m.room, .8); grey(m.lobbyDark); grey(m.linen); grey(m.rattan); grey(m.fabric); grey(m.soil); grey(m.hedgeCore); grey(m.carpet, .8); grey(m.lobbyFloor);
  return m;
};
