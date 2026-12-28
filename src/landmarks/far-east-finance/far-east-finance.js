// Far East Finance Centre · 16 Harcourt Road, Admiralty
//
// Metres. Centre of the tower is the origin, y = 0 the pavement (5.3 m above datum). +Z is Drake Street,
// -Z Harcourt Road and the harbour, +X Admiralty Centre, -X Bank of America Tower.
// Plan and heights: building record 280550 (tower) and 280768 (podium). Storeys, bays and the levels of the
// podium were counted and measured on photographs whose cameras were solved: studio/landmarks/far-east-finance.md.
window.buildFarEastFinance=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="far-east-finance_"+name;root.add(g);return g;};
  const tower=group("tower"),podium=group("podium"),bridges=group("bridges"),roof=group("roof"),shops=group("shops");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});

  const K={HX:19.13,HZ:11.8,deck:14.3,base:14.6,storey:3.47,storeys:42,plant:[10,26],glassTop:160.34,crest:166.9,
    pod:14.55,shaft:17.6,out:far?-.03:-.1,flush:far?-.03:-.05};
  // The podium's outline, clockwise from the north-west corner; walls look to the left of the way they run.
  const ring=[[-31.06,-3.72],[-19.05,-3.72],[-19.05,-11.8],[-8.53,-11.8],[-8.53,-14.56],[-.34,-14.56],[-.34,-21],[19.03,-21],[19.03,-18.8],[20.16,-18.8],[20.16,-20.92],[24.13,-20.92],[24.13,-18.77],[25.3,-18.77],[25.3,-20.89],
    [53.75,-20.69],[53.75,-14.24],[56,-14.24],[57.6,15.6],[25.55,15.52],[25.55,12.18],[24.04,12.18],[24.04,15.5],[20.13,15.5],[20.13,11.78],[17.74,11.78],[17.74,15.48],[-18.32,15.25],[-18.32,11.8],[-20.6,11.8],[-20.6,15.15],[-31.13,15.07]];

  // ---- one mesh per material: polygons are gathered here and built at the end
  const sheets=new Map();
  function face(parent,material,points){
    const key=parent.name+material.uuid;
    // The east bridge is not quite square to the street: solved from 02.jpg (2025) it stands 0.45 m west at the podium, 0.55 m east at its far end.
    if(parent===bridges)points=points.map(([x,y,z])=>[x>30?x-.45+(z-15.3)*.052:x,y,z]);
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);s.uv.push(((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]);}
  }
  function block(parent,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(parent,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A wall from p to q seen from outside: `at(s,y,d)` is s metres along it, d metres out of its line.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[u[1],-u[0]];
    const at=(s,y,d=0)=>[p[0]+u[0]*s+n[0]*d,y,p[1]+u[1]*s+n[1]*d];
    return {L,u,n,at,side:Math.abs(n[1])>.7?(n[1]>0?"S":"N"):(n[0]>0?"E":"W"),
      pane:(g,m,s0,s1,y0,y1,d=0)=>face(g,m,[at(s1,y0,d),at(s0,y0,d),at(s0,y1,d),at(s1,y1,d)]),
      // n panes of mirror glass side by side; their number and their row go into the UV, so every pane can lean on its own
      row(g,m,s0,s1,y0,y1,d,n,id){this.pane(g,m,s0,s1,y0,y1,d);const {uv}=sheets.get(g.name+m.uuid),q=17*this.i+100*id;uv.splice(-12,12,...[[0,0],[n,0],[n,1],[0,0],[n,1],[0,1]].flatMap(([u,v])=>[u+q,id+.001+.998*v]));},i:0,
      // a bar standing on the wall between d0 and d1; ends: also its two ends, lids: also top and bottom
      bar(g,m,s0,s1,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,s0,s1,y0,y1,d1);
        if(ends){face(g,m,[at(s0,y0,d1),at(s0,y0,d0),at(s0,y1,d0),at(s0,y1,d1)]);face(g,m,[at(s1,y0,d0),at(s1,y0,d1),at(s1,y1,d1),at(s1,y1,d0)]);}
        if(lids){face(g,m,[at(s1,y1,d1),at(s0,y1,d1),at(s0,y1,d0),at(s1,y1,d0)]);face(g,m,[at(s0,y0,d1),at(s1,y0,d1),at(s1,y0,d0),at(s0,y0,d0)]);}
      }};
  }
  // A square bar from a to b.
  function beam(g,m,a,b,w){
    const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(w/2),y=new T.Vector3().crossVectors(d,x).setLength(w/2);
    const c=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>A.clone().addScaledVector(x,i).addScaledVector(y,j));
    for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];face(g,m,[p,q,q.clone().add(d),p.clone().add(d)].map(v=>v.toArray()));}
  }

  // ---- materials
  // What each side looks at: how far the opposite buildings are and how high (building records, map).
  const faces={N:{across:110,roofs:32},S:{across:57,roofs:105},E:{across:72,roofs:75},W:{across:72,roofs:62}};
  const clad=window.HK_PROPS.cladding({hk,across:57,roofs:150,seed:"far-east-finance"});
  const tall={},low={},alu={},louvre={},street={};            // street: the podium and the bridges, whose panes ripple more
  for(const s of "NSEW"){
    alu[s]=clad.metal(std("#a99985",.5,.3),{sky:"#f1e5d8",town:"#d2c1b1",...faces[s],matte:.5,vary:.05,panel:[3.98,2.3],joint:0,line:"#4c4036"});
    louvre[s]=clad.metal(std("#6b4e3a",.6,.2),{...(s==="N"?{sky:"#c29c7c",town:"#a07d63"}:{sky:"#a88c70",town:"#745a45"}),...faces[s],matte:.6,ribs:{pitch:110,width:62,depth:50,run:"across",behind:.12},vary:.05});
  }
  const rgb=hex=>{const v=clad.light(hex);return `vec3(${v.x.toFixed(4)},${v.y.toFixed(4)},${v.z.toFixed(4)})`;};
  function over(m,key,body,decl="",uniforms={}){
    const before=m.onBeforeCompile,k0=m.customProgramCacheKey;
    m.customProgramCacheKey=()=>k0.call(m)+"-"+key;
    m.onBeforeCompile=(q,r)=>{before.call(m,q,r);Object.assign(q.uniforms,uniforms);q.fragmentShader=decl+q.fragmentShader.replace("#include <opaque_fragment>",`{${body}\n}\n#include <opaque_fragment>`);};
    return m;
  }
  // ---- The gold glass. It has no colour of its own to speak of: it is a mirror that turns what it shows to gold.
  // So the reflected ray is followed to what really stands round the tower: [x0,x1,z0,z1,height,front,pale,dark] in the
  // tower's own metres (footprints and heights: OpenStreetMap and building records), over hills, sky with clouds, streets.
  // The colours are those read in the glass itself, the middle of ten photographs of 2006 to 2025 (studio/landmarks/far-east-finance.md).
  // front 0 curtain wall, 1 bands, 2 punched windows, 3 Lippo Centre with its stepped bays, 4 the bus terminus deck.
  const PALE="#c9a673",DIM="#94754a",near_={
    S:[[306,354,157,228,198,1,"#c8a76c","#5f4826"],[201,274,187,243,213,2,"#b8935a","#4c3719"],[246,311,76,135,161,2,PALE,"#54401f"],[130,180,190,230,199,1,DIM,"#4a381e"],[39,95,175,221,80,2,DIM,"#4f3b20"],
      [-152,-104,224,259,310,0,"#c2ab82","#6d5c3d"],[-173,-125,189,224,210,0,DIM,"#4f3f26"],[-180,-132,84,137,190,0,"#bfa67c","#75603c"],[-115,-82,81,113,100,2,DIM,"#4a3418"],[176,232,17,74,140,5,"#a3ab88","#2c4632"],
      [-30,1,71,111,186,3,"#cdb291","#5f4527"],[21,51,71,111,172,3,"#d6bd9c","#5f4527"],[-64,72,31.1,60,13,4,"#a47c5a","#4a3018"]],
    E:[[343,389,43,89,164,1,PALE,"#54401f"],[306,354,157,228,198,1,"#c8a76c","#5f4826"],[201,274,187,243,213,2,"#b8935a","#4c3719"],[246,311,76,135,161,2,PALE,"#54401f"],[367,412,-104,-56,126,0,DIM,"#4f3f26"],[182,235,-283,-227,126,0,DIM,"#5b4a2e"],
      [97,132,-188,-112,112,0,"#7f6c44","#4a4529"],[176,232,17,74,140,5,"#a3ab88","#2c4632"],[170,203,-44,-11,104,0,"#8a7146","#463619"],[87,135,-30,18,126,0,"#8a7146","#463619"],[81,203,-44,18,17,1,PALE,"#4a3418"]],
    N:[[54,157,-301,-191,42,1,"#8f7a50","#4b4a2c"],[182,235,-283,-227,126,0,DIM,"#5b4a2e"],[-126,-76,-180,-131,113,2,"#c4a679","#5a4526"],[97,132,-188,-112,112,0,"#7f6c44","#4a4529"],[8,68,-161,-91,112,0,"#7f6c44","#474428"],[-45,13,-243,-163,37,0,"#8f7a50","#46442a"],[-133,-59,-183,-90,18,1,DIM,"#4a3b20"]],
    W:[[-287,-235,7,58,185,1,"#bca27a","#5d4c2f"],[-256,-203,-159,-128,60,2,PALE,"#54401f"],[-126,-76,-180,-131,113,2,"#c4a679","#5a4526"],[-212,-156,-20,25,205,0,"#b39a6e","#5e4e32"],[-180,-132,84,137,190,0,"#bfa67c","#75603c"],[-115,-82,81,113,100,2,DIM,"#4a3418"],[-142,-92,-9,36,146,0,"#8a7146","#40341c"],[-160,-85,-31,45,17,1,PALE,"#4a3418"]]
  };
  const own=[[-19.1,19.1,-11.8,11.8,166.9,0,"#d2ac72","#6d4a22"],[-31,57,-21,15.3,14.55,0,"#d9b67f","#5f3f1e"]]; // the bridges show the building itself
  const n2=(...v)=>v.map(x=>(+x).toFixed(4)).join(",");
  const WORLD=`uniform vec3 fEye;uniform bool fAtlas;uniform float fDay;
    float fH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float fW(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fH(i),fH(i+vec2(1.,0.)),f.x),mix(fH(i+vec2(0.,1.)),fH(i+1.),f.x),f.y);}
    float fR(float x,float P,float j,float w){float d=abs(fract(x/P+.5)-.5)*P;w*=1.3;return mix(clamp(min(d+.5*w,.5*j)-max(d-.5*w,-.5*j),0.,w)/w,j/P,smoothstep(.3,.7,w/P));}
    float fIn(float a,float b,float x,float w){return smoothstep(-w,w,x-a)*smoothstep(-w,w,b-x);}
    // One house front: q metres along and up it, w the size of a pixel there.
    vec3 fFront(int k,vec2 q,vec2 w,vec3 pale,vec3 dark,float mid,inout float lamp){
      vec2 u=k==0?vec2(1.5,3.6):k==1?vec2(2.6,3.5):k==3||k==6?vec2(1.05,1.4):vec2(3.1,3.1);vec2 id=floor(q/u);float fine=1.-smoothstep(.25,.8,max(w.x/u.x,w.y/u.y)),one=mix(.5,fH(id+mid),fine),broad=fW(q*vec2(.07,.035)+mid);
      lamp=step(.80,one)*fine;vec3 c;
      if(k==0)c=mix(dark*(.55+.7*one)*(.75+.8*broad),pale,.75*max(fR(q.x,1.5,.13,w.x),fR(q.y,3.6,.5,w.y)));
      else if(k==5)c=mix(dark*(.75+.5*one)*(.8+.5*broad),pale,.8*fR(q.y,3.6,.7,w.y));
      else if(k==1)c=mix(dark*(.7+.6*one),pale*(.85+.3*broad),fR(q.y,3.5,1.55,w.y));
      else if(k==2){float shaft=fR(q.x,15.5,2.4,w.x);                                                   // rows of windows between piers, a dark slot every fifth bay
        c=pale*(.72+.42*broad+.10*fR(q.y,3.1,.35,w.y));c=mix(c,mix(dark,pale,.18)*(.75+.5*one),.85*fR(q.x+1.55,3.1,2.35,w.x)*fR(q.y+1.6,3.1,1.45,w.y));c=mix(c,dark*.9,shaft*.7);}
      else if(k==3){float s=fract((q.y-13.)/16.5),bay=step(1.,mod(floor((q.y-13.)/16.5)+step(0.,mid),2.));                          // panes that shine back the sky; under every bay a dark slope
        c=pale*(.86+.20*one)*(.78+.45*broad);c=mix(c,${rgb("#99692a")}*(.45+.5*one+.5*broad),fIn(-12.,-2.,q.x-mid,w.x+.3)*.9*(1.-smoothstep(35.,75.,q.y)));c*=mix(1.,.56+.16*broad,smoothstep(35.,75.,q.y));
        c=mix(c,dark,.85*max(fR(q.x,1.05,.055,w.x),fR(q.y,1.4,.055,w.y)));c=mix(c,dark*.6,bay*(1.-smoothstep(.15-w.y/16.,.16+w.y/16.,s))*.85);}
      else if(k==6){float g=(q.x-mid)/3.4,sub=floor((q.x-mid)/8.5),n=floor((q.y-4.)/11.),s=fract((q.y-4.)/11.),bay=step(1.,mod(n+sub+8.,2.)),t=mix(.5,fH(vec2(floor(g),mid)),1.-smoothstep(.3,1.,w.x/3.4)); // the same towers from the street: facets turned to the sky are pale, the others deep gold or bottle green (02.jpg, 2025)
        float deep=smoothstep(.50,.52,t);c=mix(pale*1.02,mix(${rgb("#98672a")},${rgb("#4f4630")},smoothstep(.78,.80,t)),deep)*(.66+.70*fW(q*vec2(.30,.13)+mid));
        c=mix(c,mix(${rgb("#6b5438")},${rgb("#d09b50")},deep),.75*max(fR(q.x,.62,.05,w.x),fR(q.y,1.05,.05,w.y)));
        float foot=.13+.17*abs(fract((q.x-mid)/8.5)-.5);c=mix(c,${rgb("#6e4a22")}*(.55+.7*fW(q*vec2(.5,.9))),bay*(1.-smoothstep(foot-w.y/11.,foot+.01+w.y/11.,s))*.94);}
      else{float P=5.5,n=floor(q.x/P),x=(fract(q.x/P)-.5)*P,px=abs(x),v=fH(vec2(n,mid)),stain=fW(q*vec2(.8,.7))*.65+fW(q*vec2(4.,2.6))*.35;              // the deck's wall: stone slabs, a moulding, square windows with a frame and something behind them
        c=pale*(.80+.34*stain)*(.94+.12*fH(vec2(floor(q.x/1.83),3.)));c*=1.-.45*fR(q.x,1.833,.035,w.x);
        float win=fIn(-.86,.86,x,w.x)*fIn(6.98,8.75,q.y,w.y),in_=fIn(-.76,.76,x,w.x)*fIn(7.08,8.65,q.y,w.y);
        vec3 room=mix(dark*.55,mix(dark*1.5,${rgb("#8a7a4c")},v),smoothstep(.35,.65,fW(vec2(q.x*2.3+v*9.,q.y*1.3)))*.75);room=mix(room,dark*.4,fIn(-.03,.03,px,w.x));
        c=mix(c,pale*.55,win);c=mix(c,room,in_);
        c=mix(c,pale*1.28,fIn(6.72,6.80,q.y,w.y));c=mix(c,dark*.75,fIn(6.58,6.72,q.y,w.y));c*=mix(1.,.62+.3*stain,1.-smoothstep(6.5-w.y,6.6+w.y,q.y));
        c=mix(c,dark,fIn(10.6,10.95,q.y,w.y));c=mix(c,dark*.55,1.-smoothstep(5.2-w.y,5.5+w.y,q.y));}
      return c;
    }
    // b: x0 x1 z0 z1 of a house of height h; the two walls the ray can meet, with soft edges, so nothing crawls.
    void fHouse(inout vec3 c,inout float lamps,vec3 p,vec3 r,float ang,float dist,float loose,vec4 b,float h,int k,vec3 pale,vec3 dark){
      vec2 to=vec2(((r.x>0.?b.x:b.y)-p.x)/(abs(r.x)<1e-4?1e-4:r.x),((r.z>0.?b.z:b.w)-p.z)/(abs(r.z)<1e-4?1e-4:r.z));vec4 seen=vec4(0.);float l=0.,l2=0.;
      for(int i=0;i<2;i++){
        float t=i==0?to.x:to.y;if(t<=0.)continue;vec3 g=p+r*t;float s=(dist+t)*ang+loose*t;vec2 q=i==0?g.zy:g.xy,w=vec2(s/max(abs(i==0?r.x:r.z),.18),s),e=i==0?b.zw:b.xy;
        if(k==3||k==6){float n=k==6?(q.y-4.)/11.:(q.y-13.)/16.5,grow=(k==6?.6+1.2*fH(vec2(floor(n),e.x)):1.6+2.4*fH(vec2(floor(n),e.x)))*step(1.,mod(floor(n)+step(0.,e.x),2.))*smoothstep(0.,.2,fract(n));e+=vec2(-grow,grow);}
        float a=fIn(e.x,e.y,q.x,w.x)*smoothstep(-w.y,w.y,h-q.y)*smoothstep(-w.y,w.y,q.y);if(a<.004)continue;
        vec3 f=fFront(k,q,w,pale,dark,.5*(e.x+e.y),l2);f*=(i==0?.74:1.)*mix(1.,.72,exp(-max(q.y,0.)*.05));seen+=vec4(f,1.)*a;l+=l2*a;
      }
      float a=min(1.,seen.a);if(a>0.){c=mix(c,seen.rgb/seen.a,a);lamps=mix(lamps,l,a);}
    }
    vec3 fSky(vec3 p,vec3 r){
      float e=max(r.y,0.);vec2 q=r.xz/(e+.34)*2.1+vec2(p.x+p.z,p.y)*.011;q=vec2(q.x*.8+q.y*.5,q.y*.8-q.x*.4);
      float cloud=smoothstep(.42,.64,fW(q)*.55+fW(q*2.3+7.)*.28+fW(q*5.3+3.)*.17);
      vec3 open=mix(${rgb("#a98a60")},${rgb("#705f4a")},smoothstep(.05,.75,e));
      vec3 c=mix(open,mix(${rgb("#e4bd87")},${rgb("#ad9067")},smoothstep(.25,.95,e)),cloud);return mix(c,${rgb("#e8c48e")},.85*exp(-e*4.5));
    }
    // Hills and the houses beyond those that are listed, then the ground: streets, roofs, the harbour to the north.
    vec3 fFar(vec3 p,vec3 r,float ang){
      vec3 c=fSky(p,r);float a=atan(r.x,-r.z),south=smoothstep(-.2,.6,r.z),w=ang*1.5+.002;
      float hill=.012+south*.148+(.03+.07*south)*fW(vec2(a*3.,2.))+.015*fW(vec2(a*17.,5.));c=mix(c,mix(${rgb("#b3976a")},${rgb("#574c2a")},south),smoothstep(-w,w,hill-r.y));
      for(int i=0;i<2;i++){float n=a*(i==0?31.:19.)+float(i)*.37,u=fract(n),h=(.03+.17*pow(fH(vec2(floor(n),3.+float(i))),2.))*(.14+1.06*south);float wn=w*25.;
        c=mix(c,mix(${rgb("#6a5030")},${rgb("#b8945c")},fH(vec2(floor(n),9.)))*(.72+.5*fR(r.y,.011,.006,w)),smoothstep(-w,w,h-r.y)*smoothstep(-wn,wn,u)*smoothstep(-wn,wn,.86-u));}
      if(r.y<0.){float t=p.y/max(-r.y,1e-3);vec2 g=p.xz+r.xz*t;float s=(1.-smoothstep(.3,1.2,ang*t*.06));
        vec3 land=mix(${rgb("#3b3018")},${rgb("#94713f")},smoothstep(.34,.72,fW(g*vec2(.021,.05))*.62+mix(.5,fW(g*.17),s)*.38));
        land=mix(land,mix(${rgb("#8b7348")},${rgb("#c39d5f")},fW(g*vec2(.006,.03))),smoothstep(-300.,-330.,g.y));                       // the harbour
        c=mix(land,${rgb("#a88c62")},smoothstep(500.,2600.,t));}
      return c;
    }`;
  const reach={value:hk.view.eye},ownUniforms={fEye:reach,fAtlas:hk.view.onMap,fDay:hk.strength};
  // `street`: the rows of the podium, numbered in the UV (pane along, row and height in the row).
  const paint=(s,podium)=>{
    const N={N:"vec3(0.,0.,-1.)",S:"vec3(0.,0.,1.)",E:"vec3(1.,0.,0.)",W:"vec3(-1.,0.,0.)"}[s],ew=s==="E"||s==="W",listed=[...near_[s].filter(b=>podium||b[5]!==4),...(podium&&ew?own:[])];
    return `vec3 gn=${N},tt=normalize(vec3(gn.z,0.,-gn.x)),ce=fAtlas?fEye:cameraPosition,gv=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-ce);
      gv=normalize((hkLocal*vec4(gv,0.)).xyz);float dist=isOrthographic?1e3:max(.3,distance(hkWorld,ce)),facing=max(.02,-dot(gv,gn));
      vec2 gp=vec2(${ew?"hkPos.z+11.45":"hkPos.x+18.915"},hkPos.y-14.6),px=max(fwidth(gp),vec2(1e-4));float ang=min(px.x,px.y)/dist;
      ${podium?`vec2 id=floor(vUv),at=fract(vUv)-.5;float still=1.-smoothstep(.15,.6,px.x);`
        :`float k=floor(gp.y/3.47),f=gp.y-k*3.47,upper=step(2.28,f);vec2 id=vec2(floor(gp.x/${ew?".9957":".9955"}),k*2.+upper),at=vec2(fract(gp.x/${ew?".9957":".9955"}),upper>0.?(f-2.28)/1.19:f/2.28)-.5;float still=1.-smoothstep(.2,.7,px.x);`}
      vec4 h=vec4(fH(id+3.),fH(id+17.7),fH(id+29.1),fH(id+43.9));
      vec2 lean=((h.xy-.5)*${podium?".020":".0046"}+at*(h.zw-.35)*${podium?".012":".0030"}+(vec2(fW(gp*vec2(2.1,1.2)+h.x*40.),fW(gp*vec2(1.2,2.3)+h.y*40.))-.5)*${podium?".0055":".0014"})*still;
      vec3 r=reflect(gv,normalize(gn+tt*lean.x+vec3(0.,1.,0.)*lean.y));if(dot(r,gn)<.004)r=normalize(r+gn*(.004-dot(r,gn)));
      float lamps=0.,loose=${podium?".003":".0012"}*(1.-still)+.0006;vec3 c=fFar(hkPos,r,ang);${podium?`c=mix(c*1.1,${rgb("#f3eadc")},.80*smoothstep(.16,.42,r.y));`:""} // a gap of open sky is nearly white from the street
      ${listed.map(([a,b,d,e,t,k,p,q])=>`fHouse(c,lamps,hkPos,r,ang,dist,loose,vec4(${n2(podium&&a===21?16:a,b,d,e)}),${n2(t)},${podium&&k===3?6:k},${rgb(p)},${rgb(q)});`).join("\n      ")}
      c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,${podium?".80":".92"})*(1.+(h.z-.5)*${podium?".12":".20"}*still);
      ${podium?"c*=vec3(1.03,1.03,1.08);":`float lum=dot(c,vec3(.3,.55,.15)),mid=dot(${rgb("#9c805a")},vec3(.3,.55,.15));c*=pow(max(lum,1e-4)/mid,${s==="N"?".16":".24"});${s==="N"?"c*=vec3(1.42,1.25,1.17);":""}`} // the tower: more between light and dark, its middle tone kept
      c=mix(c,vec3(dot(c,vec3(.33,.52,.15)))*vec3(1.04,1.,.93),.45*pow(1.-facing,4.));            // seen along the wall the coating loses its colour
      `;
  };
  // Mullions and rails finer than a pixel are averaged into the glass: from afar an even net, unbroken from foot to crest.
  const NET=`float slant=min(4.,abs(dot(gv,tt))/facing),up_=min(4.,abs(gv.y)/facing);
      float bars=fR(gp.x,.9956,min(.8,.072+.055*slant),px.x),rail=max(fR(f-2.28,3.47,.06,px.y),max(fR(f-.102,3.47,.035,px.y),fR(f+.102,3.47,.035,px.y))),gap=fR(f,3.47,.17+.03*up_,px.y);
      vec3 frame=${rgb("#b2946d")},dim=${rgb("#4b3620")};float tiny=smoothstep(.025,.075,min(px.x,px.y));`;
  function mirror(m,s,podium){
    hk.shader(m,`fareast-gold-${s}-${podium?"street":"tower"}-${far}`,`{${paint(s,podium)}
      ${podium?(far?`c=mix(c,${rgb("#b89a72")},fR(vUv.x,1.,.10,fwidth(vUv.x)));`:""):`${NET}c=mix(c,frame,max(bars,rail)*${far?"1.":"tiny"});c=mix(c,dim,gap*${far?"1.":"tiny"});`}
      outgoingLight=c*fDay+vec3(1.,.7,.4)*lamps*.25*max(0.,1.-fDay);}`,ownUniforms,"uniform mat4 hkLocal;"+WORLD);
    if(podium)m.defines={...m.defines,USE_UV:""};
    return m;
  }
  for(const s of "NSEW"){tall[s]=low[s]=mirror(std("#6a4d2c",.12,.4),s,false);street[s]=mirror(std("#6a4d2c",.12,.4),s,true);}
  const M={
    stone:clad.tile(std("#cbc5ba",.6),{color:"#cbc5ba",grout:"#8f897f",size:[1190,770],joint:7,bond:0,vary:.05,gloss:.1}),
    ribbed:clad.metal(std("#8f7d6c",.55,.25),{sky:"#a8968a",town:"#6d5c4e",across:60,roofs:14,matte:.5,ribs:{pitch:330,width:200,depth:75,behind:.3},vary:.03}),
    shutter:clad.metal(std("#a29c92",.55,.3),{sky:"#b9b4aa",town:"#7f7a72",matte:.55,ribs:{pitch:84,width:64,depth:14,run:"across",behind:.45},vary:.03}),
    pane_:std("#20282a",.08,.1,{transparent:true,opacity:.18,depthWrite:false}),line:std("#54463b",.8),film:std("#a9b7b4",.5,.05),dark:std("#15181a",.1,.2),
    clear:std("#23302c",.1,.1),shop:std("#20282a",.1,.1),recess:std("#2b231d",.9),
    granite:clad.metal(std("#262422",.22,.08),{sky:"#4c4a46",town:"#1d1b1a",across:20,roofs:16,matte:.3,finish:"polished",panel:[1.19,.89],joint:6,line:"#0f0e0d",vary:.12}),
    panel:clad.metal(std("#a99985",.5,.3),{sky:"#ebe0d2",town:"#beb0a2",matte:.5,vary:.06,panel:[1.99,2.05],joint:14,line:"#4c4036"}),
    head:clad.metal(std("#a08f7d",.5,.3),{sky:"#cfbca7",town:"#9a8776",matte:.55,vary:.06,panel:[1.991,8],at:[18.915,0],joint:0}),
    screen:clad.tile(std("#1c1d20",.55,.1),{color:"#202226",grout:"#0e0f11",size:[960,960],joint:14,bond:0,vary:.14,gloss:.25}),
    steel:std("#8d8b86",.6,.3),deck:std("#b7b3a8",.95),plant:std("#cfc3ad",.85),brown:std("#6d5140",.7,.1),
    orange:std("#dd4d15",.55),white:std("#e9e8e4",.6),brass:clad.metal(std("#8d6a34",.12,.9),{sky:"#d6b467",town:"#6b5122",up:"#8f7434",across:16,roofs:9,matte:.15,finish:"polished",panel:[2,1.4],tilt:.2,bow:2.2,vary:.03}),
    soffit:clad.metal(std("#584637",.6,.2),{sky:"#8e735c",town:"#8a6b54",matte:.35,panel:[60,.41],joint:11,line:"#2c221b",vary:.05}),
    lid:std("#c79a6a",.7,.1)
  };
  const rooms=far?null:window.HK_PROPS.rooms({hk,seed:"far-east-finance"});
  if(rooms){
    rooms(M.clear,"shop",{shelves:0,cell:[4,2.6],lit:.7,depth:4,fill:.35,mirror:.3,wall:[.46,.42,.35],floor:[.26,.22,.18]});
    rooms(M.shop,"shop",{cell:[4,3.4],lit:.7,shelves:.1,depth:6,fill:.35,mirror:.3,wall:[.30,.25,.19],floor:[.20,.16,.12]});
  }
  clad.glass(M.clear,{sky:"#98a19a",up:"#7d8681",town:"#4b453c",mirror:.36,pane:[1.985,2.6],at:[0,5.9],joint:far?45:8,line:"#7c6d5e",tilt:.12,bow:.12,across:57,roofs:150});
  if(!far)clad.glass(M.pane_,{sky:"#a7aca9",up:"#7d8583",town:"#3a352f",mirror:.3,pane:[1.6,3.2],at:[0,0],joint:0,tilt:.12,bow:.15,across:22,roofs:20});
  clad.glass(M.film,{sky:"#c3cbc8",town:"#8f9791",mirror:.28,pane:[1.6,3.2],at:[0,0],joint:far?40:8,line:"#5b534b",tilt:.1,bow:.1,across:22,roofs:26});
  clad.glass(M.dark,{sky:"#9aa19e",up:"#79807e",town:"#2e2a26",mirror:.72,pane:[1.6,3.4],at:[0,0],joint:far?40:8,line:"#3c3732",tilt:.25,bow:.3,across:22,roofs:20});
  clad.glass(M.shop,{sky:"#767c79",up:"#5d6361",town:"#37332e",mirror:.34,pane:[2,3.4],at:[0,0],joint:far?40:8,line:"#5b534b",tilt:.1,bow:.1,across:22,roofs:26});

  // ---- tower
  const corners=[[-K.HX,-K.HZ],[K.HX,-K.HZ],[K.HX,K.HZ],[-K.HX,K.HZ]],edge=.215;
  const sides=corners.map((c,i)=>{const w=wall(c,corners[(i+1)%4]);w.n0=w.side==="N"||w.side==="S"?38:23;w.a=edge;w.b=w.L-edge;w.bay=(w.b-w.a)/w.n0;return w;});
  for(const w of sides){
    const s=w.side,o=K.out;
    for(let k=0;k<K.storeys;k++){
      const y=K.base+k*K.storey,plant=K.plant.includes(k);
      if(far){ // the net of rails and mullions is worked out in the glass; only the plant floors break a sheet
        if(plant){w.pane(tower,louvre[s],w.a,w.b,y+.12,y+2.25,o);w.pane(tower,tall[s],w.a,w.b,y+2.25,y+K.storey,o);w.pane(tower,M.line,w.a,w.b,y,y+.12,o);}
        else if(!k||K.plant.includes(k-1)){const top=K.plant.find(p=>p>k)??K.storeys;w.pane(tower,tall[s],w.a,w.b,y,K.base+top*K.storey,o);}
      }else{
        w.pane(tower,plant?louvre[s]:tall[s],w.a,w.b,y+.12,y+2.25,plant?o-.05:o);
        w.pane(tower,tall[s],w.a,w.b,y+2.31,y+K.storey-.12,o);
      }
      if(plant&&s==="N"&&k===26)w.pane(tower,louvre.S,w.b-15*w.bay,w.b-13*w.bay,y+.12,y+2.25,far?o+.02:o+.01); // two paler bays, 2009
    }
    w.pane(tower,low[s],w.a,w.b,K.deck,K.base-.12,o);
    // The head: louvres, then two rows of plain sheets.
    const y0=K.glassTop+.12,y1=163,dark=s==="N"?w.b-24*w.bay:w.a;
    w.pane(tower,louvre[s],Math.max(w.a,dark),w.b,y0,y1,o);
    if(dark>w.a)w.pane(tower,M.head,w.a,dark,y0,y1,o);
    w.pane(tower,M.head,w.a,w.b,y1+(far?0:.05),164.6,o);w.pane(tower,M.head,w.a,w.b,164.65,K.crest,o);if(!far)for(const y of [y1,164.6])w.pane(tower,M.recess,w.a,w.b,y,y+.05,o);
    if(far)w.pane(tower,M.line,w.a,w.b,K.glassTop-.12,y0,o);
    for(const [a,b] of [[0,w.a],[w.b,w.L]]){w.pane(tower,alu[s],a,b,K.deck,K.crest);}
  }

  // ---- podium
  const levels={gold:[[4.37,5.78,"low"],[8.97,10.35,"low"],[10.72,13.3,"tall"],[13.38,14.5,"low"]],
    sheet:[[4.29,4.37],[5.78,5.9],[8.5,8.97],[10.35,10.51],[10.57,10.72],[13.3,13.38],[14.5,K.pod]],dark:[10.51,10.57]};
  const walls=ring.map((p,i)=>Object.assign(wall(p,ring[(i+1)%ring.length]),{i}));
  const SHAFT=22,BANK=18,NORTH=14,B_=26,DOOR=9.14,spansOf=[]; // the lift shaft's street face, the bank, the block with the entrance
  // One run of curtain wall between two solid corner posts; `from` is where it starts, for the part above the entrance.
  function curtainRun(w,s0,s1,post,from=0){
    const s=w.side,a=s0+post,b=s1-post,o=K.flush,n=Math.max(1,Math.round((b-a)/.992));
    for(const [y0,y1,k] of levels.gold)if(y0>=from){if(w.i===NORTH&&y0<5)w.pane(podium,M.ribbed,a,b,y0,y1,o);else w.row(podium,street[s],a,b,y0,y1,o,n,y0|0);} // on Harcourt Road the lowest row is upright metal behind the name
    if(!from){
      const shaded=w.i===SHAFT||w.i===10||w.i===1||w.i===2;           // here the first floor is gold as well
      if(shaded)w.row(podium,street[s],a,b,5.9,8.5,o,n,6);else w.pane(podium,M.clear,a,b,5.9,8.5,far?o:-.22);
      if(!far&&!shaded){for(const y of [5.9,8.5]){const q=[w.at(b,y,-.24),w.at(a,y,-.24),w.at(a,y,-.01),w.at(b,y,-.01)];face(podium,alu[s],y>6?q:q.reverse());}
        for(const e of [a,b]){const q=[w.at(e,5.9,-.24),w.at(e,5.9,0),w.at(e,8.5,0),w.at(e,8.5,-.24)];face(podium,alu[s],e===a?q:q.reverse());}} // the window band lies back: sill, head and both cheeks
    }
    for(const [y0,y1] of levels.sheet)if(y0>=from)w.pane(podium,alu[s],a,b,y0,y1,-.02);
    w.pane(podium,M.line,a,b,...levels.dark,-.05);
    for(const [p,q] of [[s0,a],[b,s1]])w.pane(podium,alu[s],p,q,from||4.29,K.pod);
    // The posts stand in front of the glass; without a cheek one looks past their edge right through the building.
    if(!far)for(const e of [a,b]){const y=from||4.29,q=[w.at(e,y,-.09),w.at(e,y,0),w.at(e,K.pod,0),w.at(e,K.pod,-.09)];face(podium,alu[s],e===a?q:q.reverse());}
    spansOf.push({w,a,b,n,bay:(b-a)/n,from});
  }
  const post=w=>w.L<5?Math.min(.4,w.L*.12):.4;
  for(const w of walls){
    // the shaft's returns and the narrow slots are plain sheet
    if([19,20,21,23,24,25,7,8,9,11,12,13].includes(w.i)||w.L<2.6){
      const y=[23,24,25].includes(w.i)?8.5:4.29;                          // beside the entrance the slot is lined with dark granite
      w.pane(podium,M.panel,0,w.L,y,K.pod);if(y>5)w.pane(podium,M.granite,0,w.L,4.29,y);continue;}
    if(w.i===SHAFT)curtainRun(w,0,w.L,.47);
    else if(w.i===B_){curtainRun(w,0,DOOR,.5,8.5);w.pane(podium,alu.S,DOOR,DOOR+.95,4.29,K.pod);curtainRun(w,DOOR+.95,w.L,.36);}
    else curtainRun(w,0,w.L,post(w));
  }
  // Roof of the podium with its low kerb, and the lift shaft that stands higher.
  {
    const flat=T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,-z)),[]);
    for(const t of flat)face(roof,M.deck,t.map(i=>[ring[i][0],K.deck,ring[i][1]]));
    for(const w of walls){w.bar(podium,M.panel,0,w.L,K.pod,K.pod+.03,-.3,.06,false);w.pane(podium,M.panel,w.L,0,K.deck,K.pod,-.3);}
    block(podium,M.panel,20.13,24.04,K.deck,K.shaft,-3.6,15.5,"uf");
    const w=walls[22];w.row(podium,street.S,.45,w.L-.45,14.7,K.shaft-.1,K.flush,3,14);w.pane(podium,alu.S,0,.45,K.pod,K.shaft);w.pane(podium,alu.S,w.L-.45,w.L,K.pod,K.shaft);w.pane(podium,alu.S,.45,w.L-.45,K.pod,14.7,-.02);w.pane(podium,alu.S,.45,w.L-.45,K.shaft-.1,K.shaft,-.02);
  }

  // ---- street level: runs of [from, to, sill, head, kind], metres along each wall; the rest is dark granite
  // No two neighbours are alike (22 March 2022, March 2025): goods, film on the glass, dark mirror, shutters.
  const mix=["dark","film","shutter","dark","film","shop","dark","film","shutter","dark"];let turn=0;
  const even=(s0,s1,step)=>{const n=Math.max(1,Math.round((s1-s0)/step)),p=(s1-s0)/n;return Array.from({length:n},(_,i)=>{const kind=mix[turn++%mix.length];return [s0+i*p+.45,s0+(i+1)*p-.45,kind==="shutter"?0:.3,3.45,kind];});};
  const bays={[B_]:[[10.5,14.6,.12,2.9,"dark"],...even(17.4,35.9,6.1)],30:[[.7,9.9,.75,3.1,"dark"]],31:[[1.2,3.4,0,2.9,"dark"],...even(9.4,18.6,4.6)],0:even(0,12,6),4:even(0,8.1,8),6:even(0,19.3,6.4),
    // Harcourt Road, east part: the bank's stone wall with a window by the cash machine, the big window and a shutter
    [NORTH]:[[1.5,3.0,.42,2.72,"dark"],[6.8,15.7,.42,3.12,"bank"],[22.4,25.7,0,3.05,"half"]],15:[[1.4,2.0,0,3.2,"dark"]],16:even(0,2.2,2.2),17:even(.2,29.8,5.9)};
  for(const w of walls){
    if(w.i===BANK)continue;
    const north=w.i===NORTH||w.i===15,clothing=north?M.stone:M.granite,cap=north?3.2:4.29;
    let s=w.i===B_?DOOR:0;
    for(const [a,b,y0,y1,kind] of [...(bays[w.i]??[]),[w.L,w.L]]){
      if(a>s)w.pane(shops,clothing,s,a,0,cap);
      if(b>a){
        w.pane(shops,clothing,a,b,y1,cap);if(y0)w.pane(shops,clothing,a,b,0,y0);
        const glass={shop:M.shop,film:M.film,dark:M.dark,shutter:M.shutter,bank:M.film,half:M.shutter}[kind],d=far?-.02:kind==="shutter"||kind==="half"?-.14:-.25;
        if(far||kind!=="bank")w.pane(shops,glass,a-(far?0:.03),b+(far?0:.03),kind==="half"&&!far?.95:Math.max(0,y0-.03),y1+(far?0:.03),d);
        if(!far){const q=(s0,s1,h0,h1)=>face(shops,clothing,[w.at(s0,h0,-.27),w.at(s1,h1,-.27),w.at(s1,h1),w.at(s0,h0)]);q(b,a,y1,y1);if(y0)q(a,b,y0,y0);q(a,a,y1,y0);q(b,b,y0,y1);}
      }
      s=b;
    }
    if(north)w.bar(shops,M.orange,0,w.i===15?w.L:w.L+.05,3.2,4.35,-.02,.05); // the red band runs on round the corner
  }

  // ---- the two footbridges over Drake Street
  const spans=[[-24.75,-20.5,14.9],[36.3,40.4,15.3]],BZ=detail?31.1:34.6,bridgeWalls=[];
  for(const [x0,x1,z0] of spans){
    for(const w of [wall([x0,BZ],[x0,z0]),wall([x1,z0],[x1,BZ])]){
      const s=w.side,o=far?-.03:-.08;
      const n=Math.round(w.L);w.row(bridges,street[s],0,w.L,5.86,7.6,o,n,5);w.row(bridges,street[s],0,w.L,9.78,10.95,o,n,9);
      const a=s==="W"?0:1.9,b=s==="W"?w.L-1.9:w.L;                    // the bay next to the podium is all gold
      w.row(bridges,street[s],s==="W"?b:0,s==="W"?w.L:a,7.66,9.72,o,2,7);
      if(far)w.pane(bridges,M.clear,a,b,7.66,9.72,o);
      for(const [y0,y1] of [[5.76,5.86],[7.6,7.66],[9.72,9.78],[10.95,11.05]])w.bar(bridges,alu[s],0,w.L,y0,y1,-.12,0,false);
      w.view=[a,b];w.lead=s==="W"?-1:1;bridgeWalls.push(w);
    }
    block(bridges,M.soffit,x0,x1,5.7,5.76,z0,BZ+3.9,"t");   // it runs on under the deck opposite (02.jpg, 2025); on the map that deck starts at 31.1
    block(bridges,M.lid,x0-.05,x1+.05,11.05,11.12,z0+.3,BZ,"u");
  }

  // ---- roof of the tower
  const H=165.4,inX=K.HX-.35,inZ=K.HZ-.35;
  face(roof,M.deck,[[-inX,H,inZ],[inX,H,inZ],[inX,H,-inZ],[-inX,H,-inZ]]);
  for(const w of sides){w.bar(roof,M.panel,0,w.L,K.crest,K.crest+.04,-.35,.02,false);w.pane(roof,M.panel,w.L,0,H,K.crest,-.35);}
  block(roof,M.plant,-6.6,4.6,H,169.8,-1.2,6,"u");
  const B={x0:-15,x1:12.4,y0:168.6,y1:178.6,z:-2.2};
  block(roof,M.screen,B.x0,B.x1,B.y0,B.y1,B.z-.35,B.z);
  for(let i=0;i<=(far?4:9);i++){
    const n=far?4:9,x=B.x0+.4+(B.x1-B.x0-.8)*i/n;
    beam(roof,M.steel,[x,H,B.z+.2],[x,B.y1-.2,B.z+.2],.22);beam(roof,M.steel,[x,B.y1-.6,B.z+.25],[x,H+(x>-7&&x<5?4.4:0),x>-7&&x<5?B.z+5.4:B.z+9.4],.2);
  }

  const kit={over,rgb,paint,NET,WORLD,ownUniforms,NORTH,bays,T,hk,K,M,clad,rooms,tall,low,alu,louvre,std,face,block,wall,beam,ring,walls,sides,edge,B,H,spans,BZ,spansOf,bridgeWalls,DOOR,BANK,B_,levels,tower,podium,bridges,roof,shops,group,studio:!detail};
  if(!far)window.FarEastFinanceClose(kit);
  else{ // from afar: the bank's band and the bronze entrance as plain colours
    const d=walls[BANK],b=walls[B_];
    d.pane(shops,M.orange,0,d.L,3.11,4.29,.02);d.pane(shops,M.shop,0,d.L,0,3.11,-.02);
    b.pane(shops,M.shop,.6,DOOR-.6,0,8.5,-.3);b.pane(shops,M.brass,.6,DOOR-.6,4.68,5.85,.02);
    b.pane(shops,M.granite,0,.6,0,8.5,.02);b.pane(shops,M.granite,DOOR-.6,DOOR,0,8.5,.02);
  }

  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=!material.transparent;m.receiveShadow=true;parent.add(m);
  }
  root.userData.detailViews={
    street:{target:[8,7,15],theta:.42,phi:1.6,distance:18,fieldOfView:72},
    harcourt:{target:[41,5.5,-20.8],theta:2.72,phi:1.55,distance:26,fieldOfView:58},
    entrance:{target:[13.2,4.2,14.5],theta:.12,phi:1.53,distance:15,fieldOfView:54},
    bridge:{target:[38,8,22],theta:-.75,phi:1.62,distance:22,fieldOfView:62},
    harbour:{target:[8,92,-6],theta:3.55,phi:1.45,span:215,frameWidth:100},
    glass:{target:[19,52,6],theta:.9,phi:1.5,distance:26,fieldOfView:50},
    roof:{target:[0,169,0],theta:.6,phi:1.0,span:36,frameWidth:46},
    podium:{target:[36,14,-2],theta:.9,phi:.85,span:40,frameWidth:60}
  };
  hk.finish();
  if(!far){
    rooms.finish(root);
    const aged=window.HK_PROPS.weather({hk});
    aged(M.deck,"concrete",{runs:0,broad:.12,patch:.1,foot:0});aged(M.plant,"plaster",{runs:.35,broad:.06,patch:.03});aged(M.white,"shade");aged(M.recess,"shade");
    aged(M.stone,"stone",{foot:.6,runs:.3,broad:.08,patch:.04,salt:0});aged(M.granite,"stone",{foot:.55,runs:.4,broad:.05,patch:0,salt:0,grain:0,top:0});
    aged.finish(root);
  }
  return root;
};
