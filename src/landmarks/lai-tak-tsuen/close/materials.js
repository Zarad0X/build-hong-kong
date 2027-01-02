// Lai Tak Tsuen (勵德邨), close-tier architectural finishes & lived-in multi-unit facade atlas.
// Calibrated from 2009–2026 dated Wikimedia Commons photographs (01.jpg May 2026, 02.jpg Jan 2022,
// 03.jpg Sep 2021, 04.jpg Jan 2021, 10.jpg circular atrium, 11–18 & 23.jpg Lai Tak Plaza & Road).
// Every major surface carries world-space weathering, rain streaks under projecting slabs,
// vertical strip pier tiles, sky-reflective skylight & shop glass, brushed stainless steel,
// cultured stone, weep-hole retaining walls, and smooth dark-map perimeter fade.
window.laiTakTsuenMaterials=(kit,detail)=>{
  const {T,hk}=kit;
  const atlas=detail==="mapExterior";
  const street=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":"viewer"});
  const night={value:0},atriumBoost={value:0};

  const DECL=street.STREET+`
    uniform float lttNight,lttAtrium;
    vec3 lttNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define lttN lttNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 lttFace(vec3 p,vec3 n){return abs(n.y)>.68?p.xz:abs(n.x)>abs(n.z)?vec2(-sign(n.x)*p.z,p.y):vec2(sign(n.z)*p.x,p.y);}
    float lttFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    // Fade outer road ends strictly past the NW Bus Terminus (x=-168) and SE bend (x=146) so terminus stays 100% solid!
    float lttRoadEndFade(vec3 p){
      float west=smoothstep(-182.,-168.,p.x);
      float east=1.-smoothstep(134.,152.,p.x);
      return west*east;
    }
    // World-space vertical rain streaks dripping under every projecting floor slab / balcony sill / AC slot.
    float lttFloorRain(vec3 p,vec2 q){
      float pitch=p.x<(-30.)?2.754:2.673;
      float baseY=p.x<(-30.)?11.6:10.5;
      float fy=fract((p.y-baseY)/pitch);
      float underSlab=1.-fy;
      float s1=hsValue(vec2(q.x*3.7,floor((p.y-baseY)/pitch)*1.7+3.));
      float s2=hsValue(vec2(q.x*11.5,p.y*.18+7.));
      float s3=hsValue(vec2(q.x*24.,p.y*.55));
      float streak=smoothstep(.40,.80,s1*.52+s2*.30+s3*.24);
      float reach=.22+.65*s1*s1;
      float belowLedge=streak*(1.-smoothstep(0.,reach,underSlab))+.28*exp(-underSlab*10.);
      float aboveSill=streak*.42*(1.-smoothstep(.0,.30,abs(fy-.42)));
      return clamp(max(belowLedge,aboveSill),0.,1.);
    }`;

  const uniforms=()=>({...street.uniforms(),lttNight:night,lttAtrium:atriumBoost});
  const HOLD=`float lum0=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.76);`;
  const shade=(m,key,body,extra="")=>{
    hk.shader(m,"ltt-"+key,body,uniforms(),DECL+extra);
    return m;
  };
  const std=(color,roughness=.84,metalness=.02,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});

  // Crisp equirectangular Hong Kong street & sky reflection map for glossy glass, stainless doors & 1976 plaque!
  const skyEnv=hk.canvas(512,256,(g,W,H)=>{
    const q=hk.rng(19760318);
    const sky=g.createLinearGradient(0,0,0,H*0.54);
    sky.addColorStop(0,"#5b89b8");sky.addColorStop(0.55,"#b8d4e6");sky.addColorStop(1,"#e6eef2");
    g.fillStyle=sky;g.fillRect(0,0,W,H*0.54);
    // Soft clouds & bright overhead skylight reflection strip
    g.fillStyle="rgba(255,255,255,0.55)";
    for(let i=0;i<14;i++){
      g.beginPath();g.ellipse(q()*W,H*(0.10+q()*0.26),35+q()*55,10+q()*14,0,0,Math.PI*2);g.fill();
    }
    // Warm sunlit promenade horizon band + distant Causeway Bay towers + leafy Tai Hang green slope
    const grd=g.createLinearGradient(0,H*0.50,0,H);
    grd.addColorStop(0,"#c6c2b6");grd.addColorStop(0.28,"#7a7870");grd.addColorStop(1,"#3a3c3e");
    g.fillStyle=grd;g.fillRect(0,H*0.50,W,H*0.50);
    for(let x=0;x<W;x+=22){
      const bh=18+q()*52,bw=14+q()*16;
      g.fillStyle=q()<0.35?"#364d30":`hsl(${205+q()*25},${10+q()*12}%,${48+q()*28}%)`;
      g.fillRect(x,H*0.52-bh,bw,bh);
    }
    // Bright horizontal promenade ceiling light reflection streak (critical for 14/15/17.jpg brushed stainless realism!)
    const streak=g.createLinearGradient(0,H*0.42,0,H*0.50);
    streak.addColorStop(0,"rgba(255,248,232,0)");
    streak.addColorStop(0.5,"rgba(255,250,235,0.72)");
    streak.addColorStop(1,"rgba(255,248,232,0)");
    g.fillStyle=streak;g.fillRect(0,H*0.42,W,H*0.08);
  });
  skyEnv.mapping=T.EquirectangularReflectionMapping;
  skyEnv.colorSpace=T.SRGBColorSpace;

  const m={};

  // =========================================================================
  // 1. CALIBRATED 2021–2026 PAINTED CONCRETE TOWER FACADES (01/02/03/04.jpg!)
  // =========================================================================
  const PAINTED_CONCRETE=(stainStr=0.52,jointPitch=2.4)=>`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.004,.035,fw);
    float vert=step(abs(n.y),.65);
    float m1=hsValue(q*vec2(.35,.28)+2.1),m2=hsValue(q*vec2(1.4,1.1)+9.3),m3=hsValue(q*vec2(9.,7.));
    float k=.91+.14*m1+.07*(m2-.5)+near*.07*(m3-.5);
    vec2 gj=vec2(abs(fract(q.x/${jointPitch.toFixed(2)})-.5)*${jointPitch.toFixed(2)},abs(fract(q.y/2.72)-.5)*2.72);
    float seam=(1.-smoothstep(.006,.016+fw,min(gj.x,gj.y)))*min(1.,.022/fw+.06);
    k*=1.-.19*seam*vert;
    float rain=lttFloorRain(hkPos,q)*vert*step(9.8,hkPos.y);
    float topDir=smoothstep(.65,.95,n.y),botDir=smoothstep(.4,.95,-n.y);
    float dFoot=min(min(abs(hkPos.y-11.6),abs(hkPos.y-10.5)),min(abs(hkPos.y-5.4),max(hkPos.y,0.)));
    float splash=(1.-smoothstep(0.,.70,dFoot))*vert*(.35+.65*hsValue(vec2(q.x*3.5,2.)));
    ${HOLD}
    outgoingLight*=k;
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.60,.58,.53),clamp(rain*${stainStr.toFixed(2)},0.,.76));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.66,.65,.60),topDir*(.28+.45*m2));
    outgoingLight*=1.-.24*splash;
    outgoingLight*=mix(vec3(1.),vec3(.84,.81,.76),botDir*.65);
    if(lttNight>.5)outgoingLight*=mix(.55,.85,step(hkPos.y,13.));`;

  // Soft blush pink dominant on cylinder piers & Tsuen Wing Lau stair towers (01/02/04.jpg)
  m.pinkWall   =shade(std(0xe5cacc,.86,.02),"pinkWall",   PAINTED_CONCRETE(0.56,2.8));
  m.pinkSoft   =shade(std(0xe8d0d2,.87,.02),"pinkSoft",   PAINTED_CONCRETE(0.50,2.4));
  // Muted dusty blue-grey for cylinder & Tsuen Wing Lau balconies (01/04.jpg — never oversaturated!)
  m.slateBlue  =shade(std(0x788e9f,.85,.02),"slateBlue",  PAINTED_CONCRETE(0.52,2.2));
  m.slateDeep  =shade(std(0x556b7d,.83,.03),"slateDeep",  PAINTED_CONCRETE(0.44,1.8));
  // Muted dark charcoal-olive strictly for cylinder per-column balcony blocks & bridge walls (04.jpg!)
  m.cylOlive   =shade(std(0x47534a,.86,.02),"cylOlive",   PAINTED_CONCRETE(0.48,2.2));
  // Soft pale dusty sage grey-green for Tsuen Wing Lau green walls & pierced roof parapets (01/02/03.jpg!)
  m.sageSoft   =shade(std(0x7c8d7d,.86,.02),"sageSoft",   PAINTED_CONCRETE(0.50,2.2));
  m.sageGreen  =m.cylOlive;
  m.sageLight  =shade(std(0x889988,.86,.02),"sageLight",  PAINTED_CONCRETE(0.46,2.2));
  // Pale weathered concrete grey-sage for the open-sky 72-fin cylinder crowns (04.jpg, 02.jpg, 22.jpg!)
  m.crownPale  =shade(std(0xb6bcb3,.88,.02),"crownPale",  PAINTED_CONCRETE(0.48,1.8));
  // Narrow pale blue-grey ceramic tile coping along curved cylinder podium parapet (04.jpg!)
  m.podiumCopingBlue=shade(std(0x8fa4b4,.78,.04),"podiumCopingBlue",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.003,.025,fw);
    vec2 ts=vec2(.12,.06),g=q/ts,r=min(fract(g),1.-fract(g))*ts;
    float jt=(1.-smoothstep(.003,.007+fw,min(r.x,r.y)))*near;
    ${HOLD}
    outgoingLight*=(.90+.14*hsHash(floor(g)))*(1.-.28*jt);`);
  m.warmCream  =shade(std(0xdfd6c6,.87,.02),"warmCream",  PAINTED_CONCRETE(0.50,2.6));

  // Textured horizontal metal louvers on Tsuen Wing Lau's central powder-blue service tower (01/02/03.jpg!)
  m.centralLouver=shade(std(0x8ba2b2,.62,.24),"centralLouver",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.006,.06,fw);
    float blade=smoothstep(.12,.58,abs(fract(hkPos.y/.14)-.5)*2.);
    float rib=1.-smoothstep(.02,.05,abs(fract(q.x/1.6)-.5)*1.6);
    float grime=hsValue(q*vec2(1.2,.8)+3.)*.22;
    ${HOLD}
    outgoingLight*=mix(.62,1.08,blade*near+(1.-near)*.62)*(1.-.22*rib)*(1.-grime);`);

  // Fine VERTICAL dark charcoal-olive louver slots on the twin cylinder connecting bridges (04.jpg, 21.jpg!)
  m.bridgeLouver=shade(std(0x3b483e,.76,.14),"bridgeLouver",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.006,.06,fw);
    float vSlot=smoothstep(.16,.56,abs(fract(q.x/.22)-.5)*2.);
    float fl=fract((hkPos.y-11.6)/2.754);
    float slabBand=1.-smoothstep(.0,.12,min(fl,1.-fl));
    ${HOLD}
    vec3 c=outgoingLight*mix(.42,1.05,vSlot*near+(1.-near)*.55);
    c=mix(c,vec3(.52,.55,.51)*lum0,slabBand*.82);
    outgoingLight=c*(.88+.18*hsValue(q*.9+2.));`);

  // Sub-arcade pale powder-blue concrete wall along Lai Tak Plaza base (01.jpg, 02.jpg)
  m.subArcadeBlue=shade(std(0xa4b8c6,.86,.02),"subArcadeBlue",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.004,.03,fw);
    float m1=hsValue(q*vec2(.55,.45)+4.),m2=hsValue(q*vec2(4.2,1.8)+1.);
    float jt=1.-smoothstep(.008,.018+fw,abs(fract(q.x/3.6)-.5)*3.6);
    float drip=smoothstep(.46,.80,hsValue(vec2(q.x*5.2,1.)))*(1.-smoothstep(0.,1.8,max(5.4-hkPos.y,0.)));
    float base=1.-smoothstep(0.,.75,max(hkPos.y-0.8,0.));
    ${HOLD}
    outgoingLight*=(.90+.16*m1+near*.06*(m2-.5))*(1.-.22*jt*min(1.,.025/fw));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.66,.65,.60),clamp(drip*.55+base*.40,0.,.72));`);

  // =========================================================================
  // 2. STILT CARPARK CONCRETE, WEEP-HOLE RETAINING WALLS, VIADUCT & ROOFS
  // =========================================================================
  m.concreteGrey=shade(std(0x92928d,.91,.02),"concreteGrey",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.004,.03,fw);
    float a=hsValue(q*vec2(.45,.55)+1.3),b=hsValue(q*vec2(2.6,1.9)+6.),c=hsValue(q*14.);
    float jt=1.-smoothstep(.006,.016+fw,min(abs(fract(q.x/2.4)-.5)*2.4,abs(fract(q.y/1.2)-.5)*1.2));
    float streak=smoothstep(.44,.80,hsValue(vec2(q.x*4.8,2.))*.65+hsValue(vec2(q.x*15.,hkPos.y*.3))*.35);
    float underBeam=1.-smoothstep(0.,1.5,min(abs(5.68-hkPos.y),abs(11.15-hkPos.y)));
    float baseDamp=(1.-smoothstep(0.,.9,max(hkPos.y,0.)))*(.45+.55*a);
    ${HOLD}
    outgoingLight*=(.82+.24*a+.10*(b-.5)+near*.09*(c-.5))*(1.-.20*jt*min(1.,.02/fw));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.62,.60,.55),clamp(streak*underBeam*.52+baseDamp*.45,0.,.78));`);

  // Weathered retaining wall with vertical expansion joints, circular drainage weep holes & rust/moss streaks (153° & viaduct skirt!)
  m.retainingWall=shade(std(0x888780,.92,.02),"retainingWall",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.004,.03,fw);
    float vert=step(abs(n.y),.65);
    float a=hsValue(q*vec2(.42,.50)+2.1),b=hsValue(q*vec2(2.4,2.0)+8.),c=hsValue(q*12.);
    // Expansion joints every 4.8 m & subtle pour lifts every 1.4 m
    float expJ=(1.-smoothstep(.012,.028+fw,abs(fract(q.x/4.8)-.5)*4.8))*vert;
    float liftJ=(1.-smoothstep(.006,.015+fw,abs(fract(q.y/1.4)-.5)*1.4))*vert;
    // Drainage weep holes at y≈1.15 m and y≈2.95 m every 2.4 m + dark vertical drip streaks below each hole!
    float wx=abs(fract(q.x/2.4+0.25)-.5)*2.4;
    float wy1=abs(q.y-1.15),wy2=abs(q.y-2.95);
    float hole=(1.-smoothstep(.055,.085+fw,min(length(vec2(wx,wy1)),length(vec2(wx,wy2)))))*vert;
    float wStreak=(1.-smoothstep(.03,.20,wx))*(smoothstep(1.22,1.08,q.y)*smoothstep(0.0,0.95,q.y)+smoothstep(3.02,2.88,q.y)*smoothstep(1.3,2.75,q.y))*vert;
    float topMoss=smoothstep(4.2,5.15,hkPos.y)*vert*(.4+.6*hsValue(vec2(q.x*2.8,1.)));
    float baseDamp=(1.-smoothstep(0.,.85,max(hkPos.y,0.)))*vert*(.5+.5*a);
    ${HOLD}
    vec3 col=outgoingLight*(.80+.26*a+.10*(b-.5)+near*.09*(c-.5))*(1.-.42*expJ-.18*liftJ*near);
    col=mix(col,col*vec3(.48,.46,.38),clamp(wStreak*.62+topMoss*.55+baseDamp*.50,0.,.82));
    col=mix(col,vec3(.04,.04,.04),hole*.92);
    outgoingLight=col;`);

  // Properly lit medium weathered concrete for recessed open stilt carpark interior walls & drums (NO pitch-black box!)
  m.carparkConcrete=shade(std(0x6c6e6a,.92,.02),"carparkConcrete",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.004,.03,fw);
    float a=hsValue(q*vec2(.5,.5)+3.1),b=hsValue(q*vec2(2.8,2.2)+1.4);
    float jt=1.-smoothstep(.006,.016+fw,min(abs(fract(q.x/2.4)-.5)*2.4,abs(fract(q.y/1.2)-.5)*1.2));
    float baseDamp=(1.-smoothstep(0.,.8,max(hkPos.y,0.)))*.38;
    ${HOLD}
    outgoingLight*=(.78+.28*a+near*.10*(b-.5))*(1.-.18*jt*near)*(1.-baseDamp);`);

  m.darkConcrete=shade(std(0x3a3e42,.92,.02),"darkConcrete",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);
    float a=hsValue(q*.6+3.),b=hsValue(q*3.5+1.);
    outgoingLight*=.78+.32*a+.10*(b-.5);`);

  m.viaductWhite=shade(std(0xd6d2c8,.87,.02),"viaductWhite",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.003,.025,fw);
    float rib=smoothstep(.25,.75,abs(fract(q.x/.11)-.5)*2.);
    float s1=hsValue(vec2(q.x*4.5,2.2)),s2=hsValue(vec2(q.x*16.,hkPos.y*.5));
    float rain=smoothstep(.42,.80,s1*.6+s2*.45)*step(abs(n.y),.65);
    float top=smoothstep(.65,.95,n.y);
    ${HOLD}
    outgoingLight*=(.88+.16*hsValue(q*.5))*mix(1.,.86+.20*rib,near*step(abs(n.y),.65));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.60,.58,.52),clamp(rain*.58+top*.32,0.,.76));`);

  m.viaductEdge=shade(std(0xd6d2c8,.87,.02,{transparent:true}),"viaductEdge",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.003,.025,fw);
    float rib=smoothstep(.25,.75,abs(fract(q.x/.11)-.5)*2.);
    float s1=hsValue(vec2(q.x*4.5,2.2)),s2=hsValue(vec2(q.x*16.,hkPos.y*.5));
    float rain=smoothstep(.42,.80,s1*.6+s2*.45)*step(abs(n.y),.65);
    float top=smoothstep(.65,.95,n.y);
    ${HOLD}
    outgoingLight*=(.88+.16*hsValue(q*.5))*mix(1.,.86+.20*rib,near*step(abs(n.y),.65));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.60,.58,.52),clamp(rain*.58+top*.32,0.,.76));
    float ef=lttRoadEndFade(hkPos);
    ${atlas?`outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,ef);diffuseColor.a=smoothstep(.02,.32,ef);`:`diffuseColor.a=smoothstep(.0,.25,ef);`}`);

  m.roofDeck=shade(std(0x848078,.93,.01),"roofDeck",`
    vec2 q=hkPos.xz;float fw=lttFine(q),near=1.-smoothstep(.004,.03,fw);
    vec2 g=q/1.25,r=min(fract(g),1.-fract(g))*1.25;float h=hsHash(floor(g));
    float a=hsValue(q*.28+4.),b=hsValue(q*1.6+9.);
    float jt=(1.-smoothstep(.006,.018+fw,min(r.x,r.y)))*min(1.,.025/fw+.06);
    ${HOLD}
    outgoingLight*=(.84+.18*a+.10*(h-.5)+near*.08*(b-.5))*(1.-.28*jt);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.68,.70,.63),smoothstep(.60,.90,a*.6+b*.4)*.45);`);

  m.roofPatch=shade(std(0x989184,.92,.01),"roofPatch",`
    vec2 q=hkPos.xz;float fw=lttFine(q);
    vec2 g=q/.62,r=min(fract(g),1.-fract(g))*.62;float h=hsHash(floor(g));
    float jt=(1.-smoothstep(.005,.014+fw,min(r.x,r.y)))*min(1.,.02/fw+.05);
    ${HOLD}
    outgoingLight*=(.88+.16*hsValue(q*.4)+.12*(h-.5))*(1.-.26*jt);`);

  // =========================================================================
  // 3. LAI TAK PLAZA VERTICAL STRIP-TILED PIERS, PERGOLA WOOD, WHITE STEEL & GLASS SKYLIGHT
  // =========================================================================
  // Slender VERTICAL beige ceramic strip tiles (5.5 cm × 18.5 cm stacked bond!) + dark horizontal bands every 1.18 m (11/13/14/17/23.jpg!)
  m.plazaTile=shade(std(0xc9b89f,.76,.04),"plazaTile",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.003,.028,fw);
    vec2 ts=vec2(.055,.185),g=q/ts;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*ts;
    float h=hsHash(id),grout=(1.-smoothstep(.002,.006+fw,min(r.x,r.y)))*min(1.,.014/fw+.06);
    float bandY=abs(fract((hkPos.y-1.0)/1.18)-.5)*1.18;
    float band=(1.-smoothstep(.030,.042+fw,bandY))*step(abs(n.y),.65)*step(1.2,hkPos.y)*step(hkPos.y,9.5);
    float grime=smoothstep(.48,.85,hsValue(q*vec2(1.4,.9)+3.))*.16;
    float baseSplash=(1.-smoothstep(0.,.55,min(abs(hkPos.y-5.4),max(hkPos.y-1.0,0.))))*step(abs(n.y),.65);
    ${HOLD}
    vec3 c=outgoingLight*(.93+.13*(h-.5))*(1.-.32*grout*near)*(1.-grime-.22*baseSplash);
    c=mix(c,vec3(.13,.11,.10)*lum0,band*.88);
    outgoingLight=c;`);

  m.pergolaWood=shade(std(0xb68652,.72,.05),"pergolaWood",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.004,.025,fw);
    float grain=hsValue(vec2(q.x*4.5,q.y*32.))*0.6+hsValue(vec2(q.x*1.4,q.y*10.))*0.4;
    float plank=hsHash(vec2(floor(hkPos.x/.25),3.));
    ${HOLD}
    outgoingLight*=(.82+.28*plank)*(1.+near*.18*(grain-.5))*mix(1.,.82,smoothstep(.3,.9,-n.y));`);

  // Painted white steel I-beam outriggers & roof trusses supporting the transparent glass skylight (11/13/23.jpg!)
  m.steelWhite=shade(std(0xe4e6e2,.40,.28),"steelWhite",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);
    float grime=hsValue(q*2.2+4.)*.14;
    ${HOLD}
    outgoingLight*=(.92+.12*hsValue(q*.9))*(1.-grime);`);

  m.waveMint=shade(std(0x4ba07c,.38,.28),"waveMint",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);
    float wear=hsValue(q*vec2(2.4,3.1)+5.);
    ${HOLD}
    outgoingLight*=.88+.20*wear;
    outgoingLight+=vec3(.04,.06,.05)*pow(max(n.y,0.),2.)*lum0;`);

  // Textured beige-brown split cultured stone wall for Lai Bun Kok Restaurant (18.jpg!)
  const stoneTex=hk.canvas(512,512,(g,W,H)=>{
    const q=hk.rng(181818);
    g.fillStyle="#524334";g.fillRect(0,0,W,H);
    const tones=["#8b7258","#9c8266","#7a634b","#a68d70","#6d5843","#947a5e","#846c52","#b09678"];
    const rows=16,rh=H/rows;
    for(let r=0;r<rows;r++){
      let x=-(r%2)*28;
      while(x<W){
        const bw=42+Math.floor(q()*56);
        const col=tones[Math.floor(q()*tones.length)];
        g.fillStyle=col;g.fillRect(x+2,r*rh+2,bw-4,rh-4);
        // Chiseled split-stone highlight top & dark cleft bottom
        g.fillStyle="rgba(255,244,224,0.16)";g.fillRect(x+3,r*rh+2,bw-6,4);
        g.fillStyle="rgba(28,20,12,0.28)";g.fillRect(x+3,r*rh+rh-6,bw-6,4);
        for(let s=0;s<6;s++){
          g.fillStyle=q()<0.5?"rgba(255,245,225,0.08)":"rgba(30,22,14,0.12)";
          g.fillRect(x+4+q()*(bw-12),r*rh+4+q()*(rh-10),8+q()*18,4+q()*8);
        }
        x+=bw;
      }
    }
  });
  stoneTex.wrapS=stoneTex.wrapT=T.RepeatWrapping;
  stoneTex.repeat.set(3.2,1.6);
  stoneTex.anisotropy=8;
  m.culturedStone=new T.MeshStandardMaterial({
    map:stoneTex,bumpMap:stoneTex,bumpScale:0.06,roughness:0.86,metalness:0.02
  });

  // =========================================================================
  // 4. ICONIC CIRCULAR ATRIUM SURFACES (10.jpg Eugene Lim photo — weathered AO depth!)
  // =========================================================================
  m.atriumCream=shade(std(0xcfc8a6,.86,.02),"atriumCream",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.004,.03,fw);
    float m1=hsValue(q*vec2(.55,.45)+1.5),m2=hsValue(q*vec2(2.8,2.1)+7.),m3=hsValue(q*vec2(10.,8.));
    float streak=smoothstep(.42,.80,hsValue(vec2(q.x*5.2,hkPos.y*.15))*.6+hsValue(vec2(q.x*15.,hkPos.y*.45))*.4);
    float soffit=smoothstep(.35,.9,-n.y),topFace=smoothstep(.5,.95,n.y);
    float vert=step(abs(n.y),.65);
    // Authentic top-to-bottom shaft ambient occlusion & subtle radial formwork seams on soffit undersides!
    float heightNorm=clamp((hkPos.y-5.5)/72.2,0.,1.);
    float aoGrad=.54+.46*pow(heightNorm,.55);
    float ringSeam=(1.-smoothstep(.01,.035,abs(fract(atan(q.y,q.x)*4.5)-.5)))*soffit;
    float skyBounce=.24+.44*heightNorm+.16*(1.-smoothstep(5.,22.,hkPos.y));
    ${HOLD}
    vec3 c=outgoingLight*(.82+.22*m1+near*.09*(m2-.5)+near*.06*(m3-.5))*aoGrad;
    c=mix(c,c*vec3(.68,.65,.56),streak*vert*.46);
    c*=mix(1.,.78*(1.-.12*ringSeam),soffit*.72);
    c=mix(c,c*vec3(.78,.75,.66),topFace*.30);
    c+=diffuseColor.rgb*(.14+.30*lttAtrium+.10*lttNight)*skyBounce*(1.-.36*soffit);
    outgoingLight=c;`);

  m.atriumMosaic=shade(std(0x668ca8,.46,.12),"atriumMosaic",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q),near=1.-smoothstep(.002,.028,fw);
    vec2 g=q/.045,id=floor(g),r=min(fract(g),1.-fract(g));
    float h=hsHash(id),grout=(1.-smoothstep(.08,.16+fw*22.,min(r.x,r.y)))*near;
    float heightNorm=clamp((hkPos.y-5.5)/72.2,0.,1.);
    float skyBounce=.24+.46*heightNorm;
    ${HOLD}
    vec3 c=outgoingLight*(.76+.24*heightNorm)*(.84+.30*(h-.5)*near)*(1.-.48*grout);
    c+=diffuseColor.rgb*(.12+.24*lttAtrium)*skyBounce;
    outgoingLight=c;`);

  m.atriumFloor=shade(std(0x888072,.90,.02),"atriumFloor",`
    vec2 q=hkPos.xz;float fw=lttFine(q),near=1.-smoothstep(.004,.03,fw);
    float a=hsValue(q*.8+2.),b=hsValue(q*4.2+5.),c=hsValue(q*14.+1.);
    float scuff=smoothstep(.45,.82,hsValue(q*1.6+9.))*.28;
    ${HOLD}
    outgoingLight*=(.72+.30*a+near*.12*(b-.5)+near*.08*(c-.5))*(1.-scuff);
    outgoingLight+=diffuseColor.rgb*(.10+.20*lttAtrium);`);

  // =========================================================================
  // 5. PODIUM, PROMENADE, DARK ASPHALT ROAD, OPAQUE BUS TERMINUS & SMOOTH HILLSIDE
  // =========================================================================
  m.podiumPaving=street.paving(0xb5afa4,[0.88,0.75],1);

  m.promenadePaving=shade(std(0xc4b8a4,.86,.02),"promenadePaving",`
    vec2 q=hkPos.xz;float fw=lttFine(q),near=1.-smoothstep(.003,.025,fw);
    vec2 s=vec2(.42,.42),g=q/s,id=floor(g),r=min(fract(g),1.-fract(g))*s;
    float h=hsHash(id),grout=(1.-smoothstep(.004,.010+fw,min(r.x,r.y)))*min(1.,.016/fw+.05);
    float wear=hsValue(q*.55+3.)*.6+hsValue(q*2.3+8.)*.4;
    float track=exp(-pow((q.y-20.6)/1.6,2.))*.14;
    ${HOLD}
    outgoingLight*=(.85+.18*wear+.10*(h-.5))*(1.-.36*grout*near)*(1.-track);
    if(lttNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.36,.30,.20);`);

  m.playPadMat=shade(std(0xa66e5c,.88,.02),"playPadMat",`
    vec2 q=hkPos.xz;float fw=lttFine(q),near=1.-smoothstep(.004,.025,fw);
    vec2 g=q/.50,id=floor(g),r=min(fract(g),1.-fract(g))*.50;
    float h=hsHash(id),jt=(1.-smoothstep(.004,.010+fw,min(r.x,r.y)))*min(1.,.015/fw+.05);
    float checker=mod(id.x+id.y,2.);
    ${HOLD}
    vec3 c=mix(outgoingLight,outgoingLight*vec3(1.12,1.02,.86),checker*.45);
    outgoingLight=c*(.90+.14*hsValue(q*.9)+.08*(h-.5))*(1.-.28*jt*near);`);

  const DUSK_ROAD=atlas
    ?`float edgeF=lttRoadEndFade(hkPos);
      outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,edgeF);
      diffuseColor.a=smoothstep(.02,.32,edgeF);`
    :`float edgeF=lttRoadEndFade(hkPos);diffuseColor.a=smoothstep(.0,.25,edgeF);`;

  // Darker authentic Hong Kong worn asphalt carriageway with wheel-track polish & cracks (11.jpg, 23.jpg!)
  m.roadAsphalt=shade(std(0x2f3338,.94,.01,{transparent:true}),"roadAsphalt",`
    vec2 q=hkPos.xz;float fw=lttFine(q),near=1.-smoothstep(.004,.03,fw);
    float n1=hsValue(q*.22+1.7),n2=hsValue(q*1.4+8.1),n3=hsValue(q*18.+3.);
    vec3 c=mix(vec3(.042,.044,.048),vec3(.076,.076,.074),n1*.58+n2*.42);
    c*=1.+near*(.18*(n3-.5));
    // Subtle darkened longitudinal tire-track wear paths
    float trk=exp(-pow((abs(q.y-29.0)-1.8)/0.85,2.))*.18;
    c*=1.-trk;
    float crack=abs(hsValue(q*vec2(.7,.5)+hsValue(q*2.8)*.3)-.5);
    c*=1.-.38*near*(1.-smoothstep(.002,.007+fw*.4,crack))*smoothstep(.52,.74,hsValue(q*.25+19.));
    ${HOLD}
    outgoingLight=c*lum0*1.42;
    ${DUSK_ROAD}`);

  // 100% OPAQUE jointed concrete slab apron for the NW Bus Terminus (05.jpg, 09.jpg, 12.jpg — NEVER fades into sky!)
  m.busConcrete=shade(std(0x98968e,.92,.01),"busConcrete",`
    vec2 q=hkPos.xz;float fw=lttFine(q),near=1.-smoothstep(.004,.03,fw);
    vec2 s=vec2(4.2,3.6),g=q/s,r=min(fract(g),1.-fract(g))*s;
    float h=hsHash(floor(g)),jt=(1.-smoothstep(.008,.020+fw,min(r.x,r.y)))*min(1.,.025/fw+.06);
    float oil=smoothstep(.56,.85,hsValue(q*vec2(.55,.8)+11.))*.24;
    float grain=hsValue(q*22.+3.);
    ${HOLD}
    outgoingLight*=(.84+.18*hsValue(q*.4)+.10*(h-.5)+near*.10*(grain-.5))*(1.-.42*jt)*(1.-oil);`);

  m.sidewalkMat=shade(std(0x929088,.92,.01,{transparent:true}),"sidewalkMat",`
    vec2 q=hkPos.xz;float fw=lttFine(q),near=1.-smoothstep(.003,.025,fw);
    vec2 s=vec2(.60,.30),g=q/s;g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;
    float h=hsHash(id),jt=(1.-smoothstep(.004,.009+fw,min(r.x,r.y)))*min(1.,.015/fw+.05);
    ${HOLD}
    outgoingLight*=(.85+.20*hsValue(q*.5)+.10*(h-.5)+near*.09*(hsValue(q*18.)-.5))*(1.-.34*jt*near);
    ${DUSK_ROAD}`);

  // Smooth multi-octave natural Tai Hang hillside slope (ZERO blocky pixel hash — crisp shotcrete/moss/earth blend!)
  m.hillsideMat=shade(std(0x3a4a32,.96,.01,{transparent:true}),"hillsideMat",`
    vec2 q=hkPos.xz;float fw=lttFine(q),near=1.-smoothstep(.004,.04,fw);
    float a=hsValue(q*.18+3.),b=hsValue(q*.75+11.),c=hsValue(q*3.2+2.),d=hsValue(q*11.+7.),e=hsValue(q*28.+4.);
    vec3 foliage=mix(vec3(.048,.072,.034),vec3(.112,.146,.070),a*.45+b*.35+c*.20);
    // Natural Hong Kong granite rock / earthy soil & weathered grey shotcrete slope patches
    float rockMask=smoothstep(.52,.82,hsValue(q*.36+21.)*.65+b*.35);
    vec3 earth=mix(vec3(.092,.082,.064),vec3(.135,.130,.118),c);
    vec3 col=mix(foliage,earth,rockMask*.62);
    // Subtle contour runoff rills & smooth micro-variation (zero square pixels!)
    float rill=smoothstep(.45,.82,hsValue(vec2(q.x*2.4,q.y*.35+3.)));
    col*=mix(1.,.78,rill*.35)*(1.+near*(.18*(d-.5)+.12*(e-.5)));
    ${HOLD}
    outgoingLight=col*lum0*1.38;
    float rimY=smoothstep(.02,1.6,hkPos.y);
    float endX=lttRoadEndFade(hkPos);
    float keep=rimY*endX;
    ${atlas
      ?`outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,keep);diffuseColor.a=smoothstep(.0,.36,keep);`
      :`diffuseColor.a=smoothstep(.0,.28,keep);`}`);

  // Opaque natural mossy hillside ground behind the estate & under the bus terminus (never fades to blue sky!)
  const HILL_SURFACE=`
    vec2 q=hkPos.xz;float fw=lttFine(q),near=1.-smoothstep(.004,.04,fw);
    float a=hsValue(q*.20+3.),b=hsValue(q*.85+11.),c=hsValue(q*3.6+2.),d=hsValue(q*12.+7.),e=hsValue(q*26.+4.);
    vec3 foliage=mix(vec3(.050,.074,.036),vec3(.114,.148,.072),a*.45+b*.35+c*.20);
    float rockMask=smoothstep(.48,.78,hsValue(q*.38+17.)*.65+b*.35);
    vec3 earth=mix(vec3(.098,.088,.070),vec3(.142,.138,.126),c);
    vec3 col=mix(foliage,earth,rockMask*.66);
    col*=1.+near*(.20*(d-.5)+.12*(e-.5));
    ${HOLD}
    outgoingLight=col*lum0*1.40;`;
  m.hillSolid=shade(std(0x3d4c35,.96,.01),"hillSolid",HILL_SURFACE);
  // Dedicated vertex-alpha outer perimeter fade surface for HK_PROPS.roadside.fade (smooth 8 m melt into dark map!)
  m.hillFade=shade(std(0x3d4c35,.96,.01,{transparent:true,vertexColors:true,depthWrite:false}),"hillFade",`
    ${HILL_SURFACE}
    ${atlas?`outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,diffuseColor.a);`:""}`);

  m.planterSoil=shade(std(0x453b31,.96,.01),"planterSoil",`
    vec2 q=hkPos.xz;outgoingLight*=.78+.38*hsValue(q*2.8+4.)+.14*(hsValue(q*24.)-.5);`);

  m.brickCurb=shade(std(0x886c5c,.88,.02),"brickCurb",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);float fw=lttFine(q);
    vec2 g=q/vec2(.22,.08);g.x+=mod(floor(g.y),2.)*.5;
    vec2 r=min(fract(g),1.-fract(g))*vec2(.22,.08);
    float jt=(1.-smoothstep(.003,.008+fw,min(r.x,r.y)))*min(1.,.015/fw+.05);
    ${HOLD}
    outgoingLight*=(.88+.18*hsHash(floor(g)))*(1.-.36*jt);`);

  // =========================================================================
  // 6. METALS (MIRROR/BRUSHED STAINLESS STEEL, GOLD FASCIA, LOUVERS, RED PIPE)
  // =========================================================================
  m.aluFrame =street.steel(std(0x7c8288,.28,.82),{tint:[0.62,0.64,0.66],blur:0.08,wave:0.02,grain:0.55,key:"ltt-alu"});
  m.steelPipe=street.steel(std(0x70767c,.34,.74),{tint:[0.52,0.54,0.56],blur:0.12,wave:0.03,grain:0.45,key:"ltt-pipe"});
  // High-sheen brushed stainless steel for Tsuen Wing Lau entrance grille doors, handles, Estate Office frame & 1976 plaque!
  m.chromeSteel=new T.MeshStandardMaterial({
    color:0xd8dce0,metalness:0.92,roughness:0.19,envMap:skyEnv,envMapIntensity:1.55
  });
  // Warm reflective champagne-gold metallic panel for Lai Bun Kok Restaurant soffit & fascia (18.jpg!)
  m.goldMetal=new T.MeshStandardMaterial({
    color:0xd8b25a,metalness:0.78,roughness:0.24,envMap:skyEnv,envMapIntensity:1.35,
    emissive:new T.Color(0x9a6e1e),emissiveIntensity:0.22
  });
  m.darkMetal=shade(std(0x32373c,.44,.42),"darkMetal",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);
    float lv=fract(hkPos.y/.14);
    float fw=lttFine(q);
    outgoingLight*=(.86+.20*hsValue(q*1.8))*mix(1.,.72+.48*lv,(1.-smoothstep(.03,.12,fw))*step(abs(n.y),.6));`);
  m.firePipeRed=shade(std(0xc22220,.34,.35),"firePipeRed",`
    outgoingLight*=.90+.18*hsValue(hkPos.xy*4.);
    outgoingLight+=vec3(.18,.02,.02)*(.4+.6*lttAtrium);`);
  m.hkhsRed=shade(std(0xc42026,.38,.14),"hkhsRed",`outgoingLight*=.94+.10*hsValue(hkPos.xy*2.);`);
  m.wellcomeRed=shade(std(0xc21622,.32,.10,{envMap:skyEnv,envMapIntensity:0.75}),"wellcomeRed",`outgoingLight*=.95+.08*hsValue(hkPos.xy*1.6);`);

  // =========================================================================
  // 7. NON-REPEATING 8x8 LIVED-IN RESIDENTIAL BALCONY / WINDOW ATLAS (DAY + NIGHT!)
  // =========================================================================
  const rng=hk.rng(20260522);
  const litMask=[];
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){
    const roll=rng();
    litMask.push(roll<0.24?1:roll<0.40?2:0);
  }

  function drawWindowAtlas(isNightMap){
    return hk.canvas(1024,1024,(g,W,H)=>{
      const cw=W/8,ch=H/8;
      g.fillStyle=isNightMap?"#000000":"#141a20";
      g.fillRect(0,0,W,H);
      const q=hk.rng(19750501);
      const curtainCols=["#dfd5be","#c8d4dc","#d8c4b8","#b8c6b8","#c9bfa8","#a8b4be","#dcd6cc","#8c949c"];
      const wallCols=["#283038","#2e343a","#343634","#262c34","#322e2b","#242b30"];
      for(let row=0;row<8;row++){
        for(let col=0;col<8;col++){
          const x=col*cw,y=row*ch;
          const lit=litMask[row*8+col];
          const enclosed=q()<0.55;
          const hasCurtain=q()<0.58;
          const curtainSide=q()<0.5?0:1;
          const curtainCov=0.25+q()*0.55;
          const barCount=3+Math.floor(q()*3);
          const transoms=q()<0.65;
          const roomTone=wallCols[Math.floor(q()*wallCols.length)];
          const cCol=curtainCols[Math.floor(q()*curtainCols.length)];

          if(!isNightMap){
            const bg=g.createLinearGradient(x,y,x,y+ch);
            bg.addColorStop(0,"#0d1217");
            bg.addColorStop(0.28,roomTone);
            bg.addColorStop(1,"#182028");
            g.fillStyle=bg;
            g.fillRect(x+2,y+2,cw-4,ch-4);

            if(q()<0.5){
              g.fillStyle="rgba(165,158,142,0.16)";
              g.fillRect(x+14,y+ch*0.30,cw-28,ch*0.44);
            }
            if(hasCurtain){
              const cx0=curtainSide?x+cw*(1-curtainCov)-4:x+6;
              const cw0=cw*curtainCov;
              g.fillStyle=cCol;
              g.globalAlpha=0.42+q()*0.26;
              g.fillRect(cx0,y+ch*0.18,cw0,ch*0.72);
              g.fillStyle="rgba(20,24,28,0.28)";
              for(let fx=cx0+5;fx<cx0+cw0-3;fx+=9)g.fillRect(fx,y+ch*0.18,2,ch*0.72);
              g.globalAlpha=1;
            }
            const sheen=g.createLinearGradient(x,y+ch*0.2,x+cw,y+ch*0.85);
            sheen.addColorStop(0,"rgba(155,186,208,0.14)");
            sheen.addColorStop(0.5,"rgba(90,122,145,0.06)");
            sheen.addColorStop(1,"rgba(180,205,220,0.12)");
            g.fillStyle=sheen;
            g.fillRect(x+4,y+ch*0.18,cw-8,ch*0.76);

            g.fillStyle=enclosed?"#cfd5da":"#8c959c";
            g.fillRect(x+2,y+ch*0.16,cw-4,3);
            g.fillRect(x+2,y+ch*0.88,cw-4,4);
            g.fillRect(x+3,y+ch*0.16,3,ch*0.75);
            g.fillRect(x+cw-6,y+ch*0.16,3,ch*0.75);
            const nPanes=enclosed?(q()<0.5?3:4):2;
            for(let p=1;p<nPanes;p++){
              const px=x+(cw*p)/nPanes;
              g.fillRect(px-1.5,y+ch*0.16,3,ch*0.75);
            }
            if(transoms){
              g.fillStyle="#aeb6bc";
              g.fillRect(x+3,y+ch*0.33,cw-6,2.5);
            }
            g.fillStyle="rgba(218,222,226,0.52)";
            for(let b=0;b<barCount;b++){
              const by=y+ch*(0.42+0.42*(b/(barCount)));
              g.fillRect(x+5,by,cw-10,1.6);
            }
            if(q()<0.25){
              g.fillStyle="#355530";
              g.fillRect(x+12+q()*40,y+ch*0.76,22,12);
            }
            const sh=g.createLinearGradient(x,y,x,y+ch*0.34);
            sh.addColorStop(0,"rgba(8,10,14,0.88)");
            sh.addColorStop(0.6,"rgba(10,13,18,0.42)");
            sh.addColorStop(1,"rgba(10,13,18,0.0)");
            g.fillStyle=sh;
            g.fillRect(x,y,cw,ch*0.34);
          } else {
            if(lit>0){
              const warm=(lit===1);
              const g2=g.createLinearGradient(x,y+ch*0.2,x,y+ch*0.88);
              g2.addColorStop(0,warm?"#ffd992":"#d2eeff");
              g2.addColorStop(1,warm?"#e09a48":"#88bee6");
              g.fillStyle=g2;
              g.fillRect(x+5,y+ch*0.22,cw-10,ch*0.66);
              if(hasCurtain){
                const cx0=curtainSide?x+cw*(1-curtainCov)-4:x+6;
                g.fillStyle="rgba(18,16,14,0.58)";
                g.fillRect(cx0,y+ch*0.20,cw*curtainCov,ch*0.70);
              }
              g.fillStyle="#121418";
              g.fillRect(x+2,y+ch*0.33,cw-4,3);
              const nPanes=enclosed?3:2;
              for(let p=1;p<nPanes;p++)g.fillRect(x+(cw*p)/nPanes-2,y+ch*0.18,4,ch*0.72);
              g.fillStyle="rgba(16,18,22,0.50)";
              for(let b=0;b<barCount;b++)g.fillRect(x+5,y+ch*(0.42+0.42*(b/barCount)),cw-10,2);
            }
          }
        }
      }
    });
  }

  const winDayTex=drawWindowAtlas(false);
  winDayTex.wrapS=winDayTex.wrapT=T.RepeatWrapping;
  winDayTex.anisotropy=8;
  const winNightTex=drawWindowAtlas(true);
  winNightTex.wrapS=winNightTex.wrapT=T.RepeatWrapping;
  winNightTex.anisotropy=8;

  m.twWinMat=new T.MeshStandardMaterial({
    map:winDayTex,emissive:new T.Color(0xffffff),emissiveMap:winNightTex,emissiveIntensity:0.0,
    roughness:0.32,metalness:0.18
  });

  const cylDayTex=winDayTex.clone();
  cylDayTex.needsUpdate=true;
  cylDayTex.repeat.set(3.2,3.0);
  const cylNightTex=winNightTex.clone();
  cylNightTex.needsUpdate=true;
  cylNightTex.repeat.set(3.2,3.0);
  m.cylWinMat=new T.MeshStandardMaterial({
    map:cylDayTex,emissive:new T.Color(0xffffff),emissiveMap:cylNightTex,emissiveIntensity:0.0,
    roughness:0.36,metalness:0.14,color:0xdce4ea
  });

  // Reflective transparent skylight glass canopy above Lai Tak Plaza wooden wave slats (11/13/23.jpg!)
  m.skylightGlass=new T.MeshPhysicalMaterial({
    color:0x9fc4d4,roughness:0.06,metalness:0.08,transparent:true,opacity:0.36,
    reflectivity:0.95,clearcoat:1.0,clearcoatRoughness:0.05,
    envMap:skyEnv,envMapIntensity:1.65,side:T.DoubleSide,depthWrite:false
  });

  // Glossy reflective storefront & lobby entrance glass (depthWrite:false so bright recessed rooms show cleanly!)
  m.shopGlass=new T.MeshPhysicalMaterial({
    color:0xc8dce6,roughness:0.06,metalness:0.08,transparent:true,opacity:0.20,
    reflectivity:0.9,clearcoat:1.0,clearcoatRoughness:0.06,
    envMap:skyEnv,envMapIntensity:1.45,depthWrite:false
  });

  // =========================================================================
  // 8. UTILITY & LIGHTING MATERIALS
  // =========================================================================
  m.innerDark=shade(std(0x161b20,.94,.02),"innerDark",`outgoingLight*=.88+.22*hsValue(hkPos.xy*1.4);`);
  m.atriumGlow=std(0xfff4d8,.24,0,{emissive:0xffe4aa,emissiveIntensity:0.95});
  m.brightWhiteGlow=std(0xffffff,.18,0,{emissive:0xfffaf0,emissiveIntensity:1.35});
  m.lobbyFloorGlow=std(0xd8a86e,.60,.04,{emissive:0xe8a454,emissiveIntensity:0.55});
  m.shopGlow=std(0xf8f0dc,.46,0,{emissive:0xf4dfb2,emissiveIntensity:0.78});

  m.acBody=shade(std(0xe4e2da,.62,.14),"acBody",`
    vec3 n=lttN;vec2 q=lttFace(hkPos,n);
    float slat=smoothstep(.25,.75,abs(fract(hkPos.y/.045)-.5)*2.);
    float grime=hsValue(q*vec2(5.,3.)+2.);
    outgoingLight*=(.82+.22*grime)*mix(1.,.74+.34*slat,step(abs(n.y),.55));`);
  m.laundryCloth=shade(std(0xffffff,.92,.01,{side:T.DoubleSide}),"laundryCloth",`
    vec2 q=hkPos.xy+hkPos.zy;
    float fold=.86+.24*sin(q.x*16.+hsValue(q*4.)*3.);
    outgoingLight*=fold;`);
  m.awningMat=shade(std(0xffffff,.80,.02,{side:T.DoubleSide}),"awningMat",`
    float stripe=.88+.18*step(.5,fract((hkPos.x+hkPos.z)*4.5));
    outgoingLight*=stripe;`);
  m.woodBench=shade(std(0x8a6140,.78,.04),"woodBench",`
    outgoingLight*=.86+.26*hsValue(hkPos.xz*vec2(8.,24.));`);
  m.shutterMat=shade(std(0xc8cac6,.52,.36),"shutterMat",`
    float slat=.80+.34*smoothstep(.2,.8,abs(fract(hkPos.y/.09)-.5)*2.);
    outgoingLight*=slat*(.90+.14*hsValue(hkPos.xy*1.6));`);

  return {
    m,street,skyEnv,
    setNight:(isNight,isAtrium)=>{
      night.value=isNight?1:0;
      atriumBoost.value=isAtrium?1:0;
      m.twWinMat.emissiveIntensity=isNight?1.45:0.0;
      m.cylWinMat.emissiveIntensity=isNight?1.35:0.0;
      m.atriumGlow.emissiveIntensity=isNight?1.50:isAtrium?1.20:0.95;
      m.brightWhiteGlow.emissiveIntensity=isNight?1.85:1.35;
      m.lobbyFloorGlow.emissiveIntensity=isNight?0.95:isAtrium?0.85:0.55;
      m.shopGlow.emissiveIntensity=isNight?1.45:0.78;
    }
  };
};
