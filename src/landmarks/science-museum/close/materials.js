// Hong Kong Science Museum, close-tier finishes in metres, calibrated from dated
// photographs (2007-2026) and Round 1 blind review:
// - Desaturated dusty grey-salmon & pearl-blush 15 cm glazed tiles with 2.25 m joints
// - Weathered HK slate-blue concrete beams with vertical rain streaks & efflorescence
// - True mirror-polished (blur < 0.04) & brushed stainless steel via HK_PROPS.street.steel
// - High-reflection portal glass & clear stairwell glass revealing interior floor slabs
// - Three distinct low-reflectance fine-tile piazza zones (Upper, Lower, SW Forecourt)
//   plus feathered dark-charcoal NE carpark apron & Granville Road carriageway.
window.scienceMuseumMaterials=L=>{
  const {T,hk,atlas}=L;
  const street=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":"viewer"});
  const night={value:0};
  const m=L.m={};

  const DECL=street.STREET+`
    uniform float smNight;
    vec3 smNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define smN smNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 smFace(vec3 p,vec3 n){
      return abs(n.y)>.65?p.xz:(abs(n.x)>abs(n.z)?vec2(-sign(n.x)*p.z,p.y):vec2(sign(n.z)*p.x,p.y));
    }
    float smFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    // Daylight attenuation under covered colonnades & deep recessed drop-off bays.
    float smDay(vec3 p,vec3 n){
      float k=1.;
      // NW 1/F covered colonnade (y: 5.4..9.0, z: 19.3..26.3, x: -30..28)
      if(p.y>5.35&&p.y<9.15&&p.z>18.8&&p.z<26.2&&p.x>(-30.)&&p.x<28.){
        float d=min(26.1-p.z,min(p.z-19.2,9.0-p.y));
        k*=mix(1.,.82,smoothstep(.0,3.2,d));
      }
      // SE Granville Road G/F deep recessed drop-off colonnade (y: 0..5.0, z: -20.2..-14.8)
      if(p.y<5.05&&p.z>(-20.4)&&p.z<(-14.6)&&p.x>(-20.)&&p.x<24.){
        float d=max(0.,p.z-(-20.1));
        k*=mix(1.,.76,smoothstep(.0,3.8,d));
      }
      // SW curved wing G/F open colonnade (y: 0..5.1, x: 27..45)
      if(p.y<5.15&&p.x>27.&&p.x<45.2&&abs(p.z)<20.){
        float d=min(44.8-p.x,19.8-abs(p.z));
        k*=mix(1.,.86,smoothstep(.0,2.8,d));
      }
      return k;
    }
    // Night architectural lighting wash across entrances, cone, dome & plazas.
    vec3 smNightGlow(vec3 p,vec3 n){
      vec3 g=vec3(.07,.08,.09);
      float dPort=length((p-vec3(11.5,8.2,24.5))*vec3(.065,.14,.09));
      g+=vec3(.96,.82,.58)*exp(-dPort*dPort)*.92;
      float dCone=length((p-vec3(-8.5,28.5,11.2))*vec3(.11,.09,.11));
      g+=vec3(1.0,.82,.74)*exp(-dCone*dCone)*.68;
      float dDome=length((p-vec3(-8.5,27.8,-10.5))*vec3(.12,.14,.12));
      g+=vec3(.65,.85,1.0)*exp(-dDome*dDome)*.52;
      float dGran=length((p-vec3(5.0,2.6,-19.8))*vec3(.09,.22,.14));
      g+=vec3(.98,.84,.60)*exp(-dGran*dGran)*.90;
      float dPlanter=length((p-vec3(-11.5,7.0,45.5))*vec3(.08,.22,.08));
      g+=vec3(.88,.72,.48)*exp(-dPlanter*dPlanter)*.42;
      float dSlope=length((p-vec3(34.8,3.6,38.0))*vec3(.08,.20,.09));
      g+=vec3(.88,.72,.48)*exp(-dSlope*dSlope)*.42;
      float dSw=length((p-vec3(43.2,2.4,0.))*vec3(.18,.25,.08));
      g+=vec3(.95,.82,.58)*exp(-dSw*dSw)*.68;
      return g;
    }
    // Perimeter fade envelope: smooth alpha fade + map dusk blend on outer edges.
    float smEdge(vec3 p){
      float xMin=${atlas?"-51.5":"-57.0"},xMinIn=${atlas?"-45.8":"-50.0"};
      float xMax=${atlas?"69.0":"76.0"},xMaxIn=${atlas?"62.0":"69.0"};
      float zMin=${atlas?"-32.2":"-38.5"},zMinIn=${atlas?"-26.8":"-33.5"};
      float zMax=${atlas?"57.8":"62.5"},zMaxIn=${atlas?"51.8":"55.5"};
      float ex=smoothstep(xMin,xMinIn,p.x)*(1.-smoothstep(xMaxIn,xMax,p.x));
      float ez=smoothstep(zMin,zMinIn,p.z)*(1.-smoothstep(zMaxIn,zMax,p.z));
      return ex*ez;
    }`;

  const uniforms=()=>({...street.uniforms(),smNight:night});
  const HOLD=`float lum0=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.78);`;
  const NIGHT=`if(smNight>.5)outgoingLight+=diffuseColor.rgb*smNightGlow(hkPos,n)*.78;`;
  const DUSK=atlas?`outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),(1.-smEdge(hkPos))*.95);`:"";
  const shade=(mat,key,body,extra="",more={})=>hk.shader(mat,"sm-"+key,body,{...uniforms(),...more},DECL+extra);
  const std=(color,roughness=.72,metalness=.03,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});

  L.shade=shade;L.std=std;L.HOLD=HOLD;L.NIGHT=NIGHT;L.street=street;L.night=night;

  // =========================================================================
  // 1. DUSTY GREY-SALMON & PEARL-BLUSH GLAZED CERAMIC TILE CLADDING
  //    Desaturated & slightly deepened from candy pink per 26.jpg, 01.jpg, 05.jpg, 13.jpg.
  // =========================================================================
  const makeTileWall=(key,color,gloss=.18,curved=false)=>{
    const mat=std(color,.48,.05);
    shade(mat,"tile-"+key,`
      vec3 n=smN,ray=hsRay();
      vec2 q=smFace(hkPos,n);
      ${curved?`
      if(hkPos.x>35.2&&abs(hkPos.z)>10.4&&abs(n.y)<.6){
        float zc=hkPos.z>0.?11.0:(-11.0);
        q=vec2(atan(hkPos.z-zc,hkPos.x-35.8)*8.1,hkPos.y);
      }`:""}
      float fw=smFine(q),near=1.-smoothstep(.004,.028,fw),mid=1.-smoothstep(.05,.30,fw);
      // 2.25 m architectural panel expansion joints
      vec2 pSize=vec2(2.25,2.25);
      vec2 pg=q/pSize+vec2(.0,.05),pid=floor(pg);
      vec2 pr=min(fract(pg),1.-fract(pg))*pSize;
      float pHash=hsHash(pid+floor(n.xz*2.)*13.);
      float pJoint=(1.-smoothstep(.005,.012+fw*.85,min(pr.x,pr.y)))*min(1.,.028/fw+.20);
      // Crisp 15 cm glazed ceramic square tile grid + kiln-fired per-tile tonal variation (visible at plaza range: 26.jpg!)
      vec2 tg=q/.152,tid=floor(tg);
      vec2 tr=min(fract(tg),1.-fract(tg))*.152;
      float tHash=hsHash(tid+31.);
      float tJoint=(1.-smoothstep(.003,.008+fw*.85,min(tr.x,tr.y)))*clamp(.038/fw,.24,1.)*mid;
      // Richer per-panel & per-tile micro-variation + subtle HK humidity mottling
      vec3 tone=mix(vec3(.92,.92,.93),vec3(1.07,1.03,1.01),pHash);
      tone*=.92+.14*hsValue(q*.26+5.);
      tone*=1.+mid*.14*(tHash-.5);
      // Rainwater streaks dripping below horizontal spandrel beams
      float drip=0.;
      float s1=hsValue(vec2(q.x*3.7,4.)),s2=hsValue(vec2(q.x*11.,q.y*.35));
      float wet=smoothstep(.46,.82,s1*.6+s2*.4);
      float leds[4];leds[0]=21.35;leds[1]=15.75;leds[2]=10.15;leds[3]=4.70;
      for(int i=0;i<4;i++){
        float d=leds[i]-hkPos.y;
        if(d>0.&&d<2.6)drip=max(drip,wet*(1.-smoothstep(0.,.35+1.5*s1,d)));
      }
      tone=mix(tone,tone*vec3(.76,.75,.74),drip*.42*step(abs(n.y),.6));
      float jointMask=clamp(max(pJoint*.82,tJoint*.64),0.,1.);
      tone*=1.-jointMask*.62;
      ${HOLD}
      outgoingLight*=tone*smDay(hkPos,n);
      float fres=pow(1.-abs(dot(n,ray)),4.);
      vec3 refl=hsSoft(hkPos,reflect(ray,n),.18);
      outgoingLight+=refl*(.028+${gloss.toFixed(3)}*fres)*(1.-jointMask)*hkStrength*(1.-.82*smNight)*smDay(hkPos,n);
      ${NIGHT}`);
    return mat;
  };

  m.pinkWall=makeTileWall("pink",0xc39da0,.18,false);
  m.blushWall=makeTileWall("blush",0xdcd2d5,.17,false);
  m.sePinkWall=makeTileWall("se-pink",0xb88589,.18,false);
  m.pinkCurved=makeTileWall("curved",0xc0989c,.18,true);

  // =========================================================================
  // 2. WEATHERED HK SLATE-BLUE CONCRETE BEAMS & PILASTERS
  //    Distinct dark vertical rainwater drip streaks, pale efflorescence & matte mottling!
  // =========================================================================
  const makeConcreteFrame=(key,color,streakAmt=.68)=>{
    const mat=std(color,.78,.03);
    shade(mat,"frame-"+key,`
      vec3 n=smN,ray=hsRay();
      vec2 q=smFace(hkPos,n);
      float fw=smFine(q),near=1.-smoothstep(.004,.026,fw);
      vec2 s=vec2(2.25,2.40),g=q/s,id=floor(g);
      vec2 r=min(fract(g),1.-fract(g))*s;
      float h=hsHash(id+7.);
      float jx=(1.-smoothstep(.004,.011+fw*.8,r.x))*min(1.,.018/fw+.14);
      float jy=(1.-smoothstep(.004,.011+fw*.8,r.y))*min(1.,.015/fw+.08)*step(abs(n.y),.6);
      // Matte mottled concrete base
      float m1=hsValue(q*.35+3.),m2=hsValue(q*1.4+11.),m3=hsValue(q*6.5+2.);
      vec3 tone=vec3(.91+.14*h)*(.88+.22*m1)*(.94+.12*m2);
      tone*=1.+near*.08*(hsValue(q*45.)-.5);
      // Pronounced vertical HK rainwater drip streaks falling from coping/beam tops (01.jpg, 05.jpg, 26.jpg!)
      float c1=hsValue(vec2(q.x*2.8,2.1)),c2=hsValue(vec2(q.x*9.5,q.y*.22)),c3=hsValue(vec2(q.x*23.,q.y*.45));
      float streak=smoothstep(.42,.78,c1*.48+c2*.36+c3*.24)*step(abs(n.y),.6);
      // Subtle top-of-beam darkening where runoff begins
      float beamLocal=fract((hkPos.y+.2)/5.55);
      float underLip=smoothstep(.65,.98,beamLocal);
      tone=mix(tone,tone*vec3(.60,.63,.64),streak*${streakAmt.toFixed(2)}*(.45+.55*underLip));
      // Pale chalky efflorescence stains along concrete joints & weathered patches
      float eff=smoothstep(.68,.90,hsValue(vec2(q.x*4.4,q.y*.55)+17.))*(.5+.5*m3)*step(abs(n.y),.6);
      tone=mix(tone,tone*vec3(1.18,1.19,1.16),eff*.42);
      // Grimy rain-washed top coping surfaces
      if(n.y>.65)tone*=vec3(.76,.78,.77)*(.82+.28*hsValue(q*1.2));
      tone*=1.-max(jx*.42,jy*.22);
      ${HOLD}
      outgoingLight*=tone*smDay(hkPos,n);
      float fres=pow(1.-abs(dot(n,ray)),4.5);
      outgoingLight+=hsSoft(hkPos,reflect(ray,n),.34)*(.008+.045*fres)*hkStrength*(1.-.85*smNight);
      ${NIGHT}`);
    return mat;
  };

  m.steelBlue=makeConcreteFrame("steel-blue",0x849aa8,.66);
  m.frameBlue=makeConcreteFrame("frame-blue",0xb8c5cd,.40);

  // =========================================================================
  // 3. ROOFTOP SMOOTH PINK CONE, SILVER-GREY SPIRE CAP & HEMISPHERICAL DOME
  // =========================================================================
  m.conePink=std(0xdfbfc3,.42,.06);
  shade(m.conePink,"cone-pink",`
    vec3 n=smN,ray=hsRay();
    float ang=atan(hkPos.z-11.2,hkPos.x-(-8.5)),y=hkPos.y-22.6;
    vec2 q=vec2(ang*4.0,y);
    float fw=smFine(hkPos.xy)+smFine(hkPos.zy)*.5;
    // Smooth flush blush-pink panel cladding (NO horizontal step rings! 01.jpg & 27.jpg!)
    float vSeam=1.-smoothstep(.006,.018+fw,abs(fract(ang*16./6.2832)-.5)*1.6);
    float hPan=hsHash(vec2(floor(ang*16./6.2832),floor(y/2.8)));
    vec3 tone=vec3(.96+.07*hPan)*(.95+.09*hsValue(q*.65+2.));
    tone*=1.-.08*vSeam;
    tone*=mix(.86,1.,smoothstep(0.,.65,y));
    ${HOLD}
    outgoingLight*=tone;
    float fres=pow(1.-abs(dot(n,ray)),4.);
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.20)*(.025+.16*fres)*hkStrength*(1.-.82*smNight);
    ${NIGHT}`);

  // Bright silver-grey metallic cone spire cap with crisp fine vertical radiating seams (01.jpg, 27.jpg!)
  m.spireSilver=std(0xd8dfe4,.24,.72);
  shade(m.spireSilver,"spire-silver",`
    vec3 n=smN,ray=hsRay();
    float ang=atan(hkPos.z-11.2,hkPos.x-(-8.5));
    float fw=smFine(hkPos.xz);
    float seam=1.-smoothstep(.004,.014+fw,abs(fract(ang*8./6.2832)-.5)*1.2);
    float pan=hsHash(vec2(floor(ang*8./6.2832),5.));
    vec3 sky=hsSoft(hkPos,reflect(ray,n),.12)*vec3(.96,.98,1.02);
    float fres=pow(1.-abs(dot(n,ray)),3.);
    vec3 base=diffuseColor.rgb*(.92+.12*pan)*(1.-.26*seam);
    outgoingLight=mix(base*1.05,sky*(1.-.22*seam),clamp(.48+.36*fres,0.,.88)*hkStrength*(1.-.78*smNight));
    ${NIGHT}`);

  m.domeWhite=std(0xdedbd3,.56,.04);
  shade(m.domeWhite,"dome-white",`
    vec3 n=smN,ray=hsRay();
    float y=hkPos.y-22.6;
    vec3 s=normalize(vec3(hkPos.x-(-8.5),y+.2,hkPos.z-(-10.5)));
    float k1=hsValue(s.xz*5.+s.y*2.4),k2=hsValue(s.zy*11.+s.x*7.);
    vec3 tone=vec3(.95+.07*k1);
    tone=mix(tone,tone*vec3(.82,.81,.78),.45*smoothstep(.45,.82,k1*.6+k2*.4)*smoothstep(1.2,4.5,y));
    tone*=mix(.78,1.,smoothstep(0.,.6,y));
    ${HOLD}
    outgoingLight*=tone;
    float fres=pow(1.-abs(dot(n,ray)),4.);
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.24)*(.02+.12*fres)*hkStrength*(1.-.82*smNight);
    ${NIGHT}`);

  // =========================================================================
  // 4. LIQUID MIRROR-POLISHED & BRUSHED STAINLESS STEEL, SATIN ALUMINUM, BRONZE
  //    Crisp high-contrast mirror chrome reflecting blue sky, clouds & TST East towers (27.jpg!)
  // =========================================================================
  const makeMirrorSteel=(key,tintCol,baseHex,rough=.03,side=T.FrontSide)=>{
    const mat=std(baseHex,rough,.99,{side});
    shade(mat,"mirror-v6-"+key,`
      vec3 n=smN,ray=hsRay();
      if(!gl_FrontFacing)n=-n;
      vec3 r=reflect(ray,n);
      // High-contrast liquid mirror stainless steel reflecting TST East glass towers, dark mullions & bright sky clouds (27.jpg!)
      vec2 az=r.xz/max(length(r.xz),.04);
      float ang=atan(az.y,az.x);
      float bldgH=.42+.24*sin(ang*3.0+.6)+.16*cos(ang*5.0-1.1)+.08*sin(ang*7.0+1.4);
      // Alternating crisp dark urban glass facades & gleaming bright reflective curtain-wall bands (27.jpg!)
      float facet=.5+.5*sin(ang*6.0+1.2);
      float winH=smoothstep(.62,.90,abs(sin(r.y*36.+ang*2.0)));
      float winV=smoothstep(.68,.92,abs(sin(ang*28.)));
      vec3 darkTower=mix(vec3(.022,.034,.044),vec3(.24,.30,.36),smoothstep(.15,.85,facet))*(1.-.55*winH-.42*winV);
      vec3 brightStrip=mix(vec3(.68,.80,.92),vec3(.92,.96,1.00),smoothstep(.55,.95,facet))*(1.-.32*winH);
      vec3 bldg=mix(darkTower,brightStrip,smoothstep(.58,.86,sin(ang*9.0+.4)*cos(ang*4.0-.6)*.5+.5));
      // Deep glossy olive-dark tree canopy & plaza reflections along lower horizon
      vec3 foliage=vec3(.032,.068,.032)*(.65+.55*hsValue(az*3.2+4.));
      bldg=mix(bldg,foliage,(1.-smoothstep(-.06,.16,r.y))*(.50+.45*hsValue(az*2.0+9.)));
      // Bright crisp blue sky & luminous white clouds reflecting cleanly on upper chrome curve (27.jpg!)
      float cloud=smoothstep(.32,.74,hsValue(r.xz*1.6/(.30+abs(r.y))+3.));
      vec3 skyCol=mix(vec3(.54,.72,.90),vec3(.14,.38,.74),smoothstep(.06,.82,max(r.y,0.)));
      skyCol=mix(skyCol,vec3(1.00,1.00,1.02),cloud*.84);
      // Dark high-contrast glossy piazza/roof reflection below horizon
      vec3 gndCol=mix(vec3(.025,.032,.038),vec3(.12,.14,.16),smoothstep(-.60,-.02,r.y))*(.78+.44*smoothstep(.6,.9,abs(sin(ang*18.))));
      vec3 above=mix(bldg,skyCol,smoothstep(bldgH-.03,bldgH+.04,r.y));
      vec3 mir=mix(gndCol,above,smoothstep(-.03,.03,r.y));
      // Razor-sharp gleaming chrome specular highlights along curved stainless ring
      vec3 sunDir=normalize(vec3(-.38,.70,.60));
      vec3 rimDir=normalize(vec3(.55,.45,-.65));
      float spec=pow(max(dot(r,sunDir),0.),52.)*1.25+pow(max(dot(r,rimDir),0.),30.)*.52;
      float fres=pow(1.-abs(dot(n,ray)),2.4);
      vec3 tint=vec3(${tintCol[0].toFixed(2)},${tintCol[1].toFixed(2)},${tintCol[2].toFixed(2)});
      outgoingLight=(mir*mix(tint,vec3(1.00),fres*.68)+vec3(spec)*tint)*hkStrength*(1.-.76*smNight)+diffuseColor.rgb*.015;
      ${NIGHT}`);
    return mat;
  };
  m.mirrorSteel=makeMirrorSteel("front",[.88,.92,.96],0xd6e0e8,.03,T.FrontSide);
  m.mirrorSteelDouble=makeMirrorSteel("double",[.88,.92,.96],0xd6e0e8,.03,T.DoubleSide);
  m.mirrorDarkSteel=makeMirrorSteel("dark",[.44,.40,.38],0x423c38,.06,T.DoubleSide);

  // Rich brushed stainless steel (linear-calibrated brushed metallic midtone + gliding anisotropic reflection
  // + fine horizontal brushed grain so circular Forecourt sign ring reads unmistakably as brushed stainless!)
  const makeBrushedSteel=(key,tintCol,baseHex,side=T.FrontSide)=>{
    const mat=std(baseHex,.28,.86,{side});
    shade(mat,"brushed-v4-"+key,`
      vec3 n=smN,ray=hsRay();
      if(!gl_FrontFacing)n=-n;
      vec3 r=reflect(ray,n);
      vec3 tx=normalize(abs(n.y)>.9?vec3(1.,0.,0.):cross(vec3(0.,1.,0.),n)),ty=cross(n,tx);
      float bw=max(length(fwidth(hkPos)),1e-4);
      float grain=1.+.22*(1.-smoothstep(.002,.015,bw))*(hsValue(vec2(dot(hkPos,tx)*4.5,dot(hkPos,ty)*260.))-.5);
      // View-dependent horizontal anisotropic reflection bands (true brushed stainless steel dark->mid->sheen!)
      vec2 raz=r.xz/max(length(r.xz),.04);
      float rang=atan(raz.y,raz.x);
      float band1=.5+.5*cos(rang*2.0+.55);
      float band2=.5+.5*sin(rang*3.0-1.1);
      float skyLift=smoothstep(-.25,.55,r.y);
      vec3 steelDark=vec3(.11,.13,.12);
      vec3 steelMid=vec3(.24,.27,.26);
      vec3 steelBright=vec3(.64,.68,.71);
      vec3 env=mix(steelDark,steelMid,smoothstep(.05,.85,band2*.65+skyLift*.35));
      env=mix(env,steelBright,pow(band1,3.2)*.82);
      // Subtle green shrub reflection on lower ring edge + fine brushed metallic specular highlight
      env=mix(env,env*vec3(.82,.94,.78),(1.-smoothstep(.55,1.15,hkPos.y))*.32);
      vec3 sunDir=normalize(vec3(-.38,.62,.68));
      float spec=pow(max(dot(r,sunDir),0.),18.)*.34;
      float fres=pow(1.-abs(dot(n,ray)),3.0);
      vec3 tint=vec3(${tintCol[0].toFixed(2)},${tintCol[1].toFixed(2)},${tintCol[2].toFixed(2)});
      outgoingLight=((env+vec3(spec))*mix(tint,vec3(.92),fres*.38))*grain*hkStrength*(1.-.78*smNight)+diffuseColor.rgb*.03;
      ${NIGHT}`);
    return mat;
  };
  m.brushedSteel=makeBrushedSteel("front",[.84,.86,.88],0x98a2a8,T.FrontSide);
  m.brushedRingSteel=makeBrushedSteel("ring",[.82,.85,.84],0x929c9e,T.DoubleSide);

  // Satin brushed silver-grey anodized aluminum for covered outdoor escalator barrel canopy (15.jpg!)
  m.brushedAlum=std(0x8a949c,.28,.78);
  shade(m.brushedAlum,"brushed-alum-v3",`
    vec3 n=smN,ray=hsRay();vec2 q=smFace(hkPos,n);float fw=smFine(q);
    vec3 r=reflect(ray,n);
    float seam=(1.-smoothstep(.006,.018+fw,abs(fract(hkPos.x/1.45)-.5)*1.45))*min(1.,.025/fw);
    vec3 sky=mix(vec3(.18,.22,.26),vec3(.68,.74,.80),smoothstep(-.1,.65,r.y));
    vec3 sunDir=normalize(vec3(-.38,.74,.55));
    float spec=pow(max(dot(r,sunDir),0.),20.)*.44;
    float fres=pow(1.-abs(dot(n,ray)),3.2);
    vec3 base=diffuseColor.rgb*(.82+.18*hsValue(q*1.4));
    outgoingLight=(mix(base*.72,(sky+vec3(spec))*vec3(.86,.89,.92),clamp(.54+.32*fres,0.,.88))*hkStrength*(1.-.78*smNight))*(1.-.34*seam);
    ${NIGHT}`);

  // Dark bronze-charcoal anodized aluminum frame harmonizing with dark-granite Granville Rd colonnade (05.jpg!)
  m.darkBronzeFrame=std(0x2f2a27,.42,.46);
  shade(m.darkBronzeFrame,"dark-bronze-frame",`
    vec3 n=smN,ray=hsRay();vec2 q=smFace(hkPos,n);
    outgoingLight*=(.86+.20*hsValue(q*3.2))*smDay(hkPos,n);
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.22)*(.02+.12*pow(1.-abs(dot(n,ray)),3.5))*hkStrength*(1.-.8*smNight);
    ${NIGHT}`);
  // Silver-white painted structural steel for portal trusses, pavilions & escalator barrel canopy
  m.silverPaint=std(0xd4dade,.36,.32);
  shade(m.silverPaint,"silver-paint",`
    vec3 n=smN,ray=hsRay();vec2 q=smFace(hkPos,n);
    vec3 tone=vec3(.94+.10*hsValue(q*1.6+4.));
    ${HOLD}outgoingLight*=tone*smDay(hkPos,n);
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.22)*(.035+.14*pow(1.-abs(dot(n,ray)),3.))*hkStrength*(1.-.8*smNight);
    ${NIGHT}`);

  m.darkFrame=std(0x32383d,.46,.32);
  shade(m.darkFrame,"dark-frame",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);
    outgoingLight*=(.86+.24*hsValue(q*3.5))*smDay(hkPos,n);
    outgoingLight+=vec3(.025)*pow(max(n.y,0.),2.)*hkStrength;`);

  m.louver=std(0x6e757a,.54,.24);
  shade(m.louver,"louver",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);float fw=smFine(q);
    float slats=fract(hkPos.y/.11);
    float slatShade=mix(.48,1.16,smoothstep(.15,.72,slats));
    outgoingLight*=(.88+.18*hsValue(q*1.2))*mix(1.,slatShade,1.-smoothstep(.02,.09,fw))*smDay(hkPos,n);
    ${NIGHT}`);

  // Deep charcoal-bronze vertical ventilation louvers for NE Granville Rd G/F (13.jpg!)
  m.darkLouver=std(0x363432,.52,.28);
  shade(m.darkLouver,"dark-louver",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);float fw=smFine(q);
    float slats=fract(hkPos.y/.085);
    float slatShade=mix(.42,1.22,smoothstep(.16,.70,slats));
    outgoingLight*=(.86+.20*hsValue(q*1.8))*mix(1.,slatShade,1.-smoothstep(.015,.08,fw))*smDay(hkPos,n);
    ${NIGHT}`);

  // Deeper patinated dark bronze for Piazza slope slender 3-blade kinetic wind sculpture (11.jpg!)
  m.copperBronze=street.steel(std(0x5e422c,.34,.66),{
    tint:[.42,.30,.20],blur:.14,wave:.02,grain:.22,key:"sm-bronze-v2",
    body:`float pat=hsValue(hkPos.xy*5.+hkPos.z*4.);mir*=mix(vec3(1.08,.98,.88),vec3(.72,.66,.58),smoothstep(.45,.85,pat)*.48);`
  });
  m.waveWhite=std(0xeae6df,.44,.06);
  shade(m.waveWhite,"wave-white",`
    vec3 n=smN,ray=hsRay();vec2 q=smFace(hkPos,n);
    ${HOLD}outgoingLight*=(.94+.09*hsValue(q*2.2));
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.20)*(.025+.14*pow(1.-abs(dot(n,ray)),4.))*hkStrength*(1.-.8*smNight);
    ${NIGHT}`);

  // =========================================================================
  // 5. ARCHITECTURAL GLAZING WITH SHARP REFLECTIONS & CLEAR INTERIOR VISIBILITY
  // =========================================================================
  // 7-Column NW Portal Curtain Wall: DEEP DARK mirror-reflective smoky charcoal-olive glass reflecting
  // natural dark-olive plaza tree canopies across lower/mid panes & crisp TST East towers/sky above (26.jpg, 27.jpg!)
  m.portalGlass=std(0x0d1210,.06,.38,{transparent:true,opacity:.92});
  shade(m.portalGlass,"portal-glass-v5",`
    vec3 n=smN,ray=hsRay();
    vec2 q=smFace(hkPos,n);
    vec2 pane=floor(q/vec2(1.38,1.11));
    float ph=hsHash(pane+9.),ph2=hsHash(pane+23.);
    vec3 pn=normalize(n+vec3((ph-.5)*.052,(ph2-.5)*.032,(ph-.5)*.036));
    vec3 r=reflect(ray,pn);
    // Crisp TST East commercial glass-tower facade grid & bright pale overcast sky reflection on upper panes (26.jpg!)
    float az=atan(r.x,max(abs(r.z),.08));
    float winH=smoothstep(.70,.92,abs(sin(r.y*42.+ph*1.4)));
    float winV=smoothstep(.76,.94,abs(sin(az*32.)));
    float towerSil=.26+.18*sin(az*3.2+1.1)+.08*cos(az*6.5-.4);
    vec3 towerCol=mix(vec3(.06,.075,.078),vec3(.26,.29,.30),smoothstep(-.12,.40,r.y))*(1.-.42*winH-.28*winV);
    vec3 skyCol=mix(vec3(.30,.35,.37),vec3(.52,.56,.58),smoothstep(.12,.72,r.y));
    float cloud=smoothstep(.40,.82,hsValue(r.xz*1.8/(.35+abs(r.y))+2.));
    skyCol=mix(skyCol,vec3(.64,.67,.68),cloud*.48);
    vec3 upperRef=mix(towerCol,skyCol,smoothstep(towerSil-.06,towerSil+.10,r.y));
    // Natural muted dark charcoal-olive TREE CANOPY silhouettes & dappled sky breaks across lower/mid panes (26.jpg!)
    vec2 tq=vec2(az*3.8+hkPos.x*.09,r.y*4.2);
    float crown1=hsValue(tq*1.8+vec2(2.4,1.1));
    float crown2=hsValue(tq*5.8+vec2(7.1,3.3));
    float crown3=hsValue(tq*14.5);
    float treeMask=smoothstep(.30,.68,crown1*.52+crown2*.48)*(1.-smoothstep(.02,.38,r.y+.18*crown1))*smoothstep(-.48,-.10,r.y);
    vec3 treeCol=mix(vec3(.028,.042,.028),vec3(.092,.118,.070),smoothstep(.28,.80,crown2*.52+crown3*.48));
    vec3 mir=mix(upperRef,treeCol,treeMask*.84);
    // Neutral smoky charcoal-olive mirror glass by day (matches 26.jpg #474d45!) + warm amber lobby glow by night!
    float fres=pow(1.-abs(dot(pn,ray)),2.2);
    vec3 tint=vec3(.86,.89,.86)*(.80+.36*ph);
    float lowerGlow=1.-smoothstep(7.5,13.1,hkPos.y);
    vec3 nightLit=vec3(.58,.40,.18)*(.45+.55*lowerGlow)*(.85+.25*ph);
    outgoingLight=mix(vec3(.018,.024,.022),mir*tint,clamp(.74+.24*fres,0.,.97))*hkStrength*(1.-.82*smNight)+nightLit*smNight;
    diffuseColor.a=clamp(.87+.11*fres,0.,.97);`);

  // Clear lightly-reflective architectural glass for Cylindrical Stairwell Towers,
  // Portal rear space-frame canopy, Escalator balustrades & Pavilion glass pyramids (01.jpg, 26.jpg, 27.jpg!)
  m.stairGlass=std(0x3a5460,.10,.18,{transparent:true,opacity:.24,depthWrite:false});
  shade(m.stairGlass,"stair-glass-v2",`
    vec3 n=smN,ray=hsRay();vec2 q=smFace(hkPos,n);
    float ph=hsHash(floor(q/vec2(1.4,2.0)));
    vec3 mir=hsSoft(hkPos,reflect(ray,n),.06)*vec3(.68,.78,.86)*(.86+.22*ph);
    float fres=pow(1.-abs(dot(n,ray)),3.4);
    outgoingLight=mix(diffuseColor.rgb*.24,mir,clamp(.28+.56*fres,0.,.84))*hkStrength*(1.-.75*smNight);
    diffuseColor.a=clamp(.16+.44*fres,0.,.68);`);

  // Clear entrance lobby glazing (reveals warm lit interiors & door frames day & night!)
  m.lobbyGlass=std(0x2d4a56,.14,.16,{transparent:true,opacity:.32,depthWrite:false});
  shade(m.lobbyGlass,"lobby-glass-v2",`
    vec3 n=smN,ray=hsRay();vec2 q=smFace(hkPos,n);
    float ph=hsHash(floor(q/vec2(1.5,2.4)));
    vec3 mir=hsSoft(hkPos,reflect(ray,n),.06)*vec3(.78,.88,.94)*(.86+.22*ph);
    float fres=pow(1.-abs(dot(n,ray)),3.4);
    outgoingLight=mix(diffuseColor.rgb*.22,mir,clamp(.32+.58*fres,0.,.88))*hkStrength*(1.-.85*smNight);
    diffuseColor.a=clamp(.22+.52*fres,0.,.78);`);

  // Upper ribbon windows & SW curved windows (interior depth + sky reflection + night glow!)
  m.windowGlass=std(0x2d4550,.14,.18);
  shade(m.windowGlass,"window-glass",`
    vec3 n=smN,ray=hsRay();vec2 q=smFace(hkPos,n);
    vec2 pane=floor(q/vec2(1.8,2.4));float ph=hsHash(pane+5.);
    float localY=fract(q.y/2.6);
    vec3 room=mix(vec3(.13,.16,.18),vec3(.30,.31,.32),smoothstep(.65,.92,localY))*(.8+.35*ph);
    float blinds=step(.48,ph)*smoothstep(.55,.88,localY)*(.85+.15*sin(q.y*48.));
    room=mix(room,vec3(.44,.42,.39),blinds*.45);
    if(smNight>.5&&ph>.32)room=mix(room,vec3(.96,.84,.58),.78);
    vec3 r=reflect(ray,normalize(n+vec3((ph-.5)*.02,0.,0.)));
    vec3 sky=hsSoft(hkPos,r,.06)*vec3(.74,.86,.94)*(.86+.24*ph);
    float fres=pow(1.-abs(dot(n,ray)),3.);
    float refW=clamp(.44+.44*fres,0.,.90)*hkStrength*(1.-.78*smNight);
    outgoingLight=mix(room,sky,refW);`);

  m.skylightGlass=std(0x4c7488,.14,.18);
  shade(m.skylightGlass,"skylight-glass",`
    vec3 n=smN,ray=hsRay();vec2 q=smFace(hkPos,n);
    float ph=hsHash(floor(q/1.2));
    vec3 sky=hsSoft(hkPos,reflect(ray,n),.06)*vec3(.76,.88,.96)*(.88+.22*ph);
    float fres=pow(1.-abs(dot(n,ray)),3.);
    vec3 inner=mix(vec3(.12,.17,.21),vec3(.90,.78,.54),smNight*.72);
    outgoingLight=mix(inner,sky,clamp(.50+.38*fres,0.,.90)*hkStrength*(1.-.75*smNight));`);

  m.oculusGlass=std(0x284354,.14,.18);
  shade(m.oculusGlass,"oculus-glass",`
    vec3 n=smN,ray=hsRay();
    vec3 sky=hsSoft(hkPos,reflect(ray,n),.06)*vec3(.65,.84,.96);
    float fres=pow(1.-abs(dot(n,ray)),3.);
    vec3 inner=mix(vec3(.08,.14,.18),vec3(.70,.88,1.0),smNight*.85);
    outgoingLight=mix(inner,sky,clamp(.45+.42*fres,0.,.90)*hkStrength*(1.-.75*smNight));`);

  // =========================================================================
  // 6. GROUND-FLOOR WALLS (DARK GRANITE COLONNADE, TEXTURED CONCRETE, LOBBY, ROOF)
  // =========================================================================
  // Deep recessed Granville Road drop-off colonnade dark flamed granite walling (05.jpg!)
  m.darkGranite=std(0x433e3a,.74,.05);
  shade(m.darkGranite,"dark-granite",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);float fw=smFine(q),near=1.-smoothstep(.003,.020,fw);
    vec2 g=q/vec2(.75,.55),id=floor(g),r=min(fract(g),1.-fract(g))*vec2(.75,.55);
    float j=(1.-smoothstep(.003,.008+fw,min(r.x,r.y)))*min(1.,.014/fw+.12);
    vec3 tone=vec3(.88+.22*hsHash(id+7.))*(.90+.18*hsValue(q*1.2));
    tone*=1.+near*.14*(hsHash(floor(q*160.))-.5)-.42*j;
    tone*=1.-.18*exp(-max(hkPos.y,0.)*2.4);
    ${HOLD}outgoingLight*=tone*smDay(hkPos,n);${NIGHT}`);

  // Architectural textured concrete / stucco wall with formwork panels & ground splash (eye-near 48°!)
  m.gfConcrete=std(0xc2c0b9,.86,.02);
  shade(m.gfConcrete,"gf-concrete-v2",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);float fw=smFine(q),near=1.-smoothstep(.003,.024,fw);
    vec2 pg=q/vec2(1.8,1.2),pid=floor(pg),pr=min(fract(pg),1.-fract(pg))*vec2(1.8,1.2);
    float pj=(1.-smoothstep(.004,.011+fw*.8,min(pr.x,pr.y)))*min(1.,.018/fw+.14);
    float c1=hsValue(vec2(q.x*3.6,2.1)),c2=hsValue(q*2.2+5.);
    vec3 tone=vec3(.92+.10*hsHash(pid+3.))*(.90+.18*hsValue(q*.55)+.08*(c2-.5));
    tone*=1.+near*.12*(hsHash(floor(q*140.))-.5)-.32*pj;
    // Concrete tie-rod dimples + subtle vertical drip & ground splash
    vec2 td=fract(q/vec2(.9,.6))-.5;
    float tie=1.-smoothstep(.018,.032+fw,length(td*vec2(.9,.6)));
    tone*=1.-.26*tie*near-.24*exp(-max(hkPos.y,0.)*2.2)*(.4+.7*c1);
    ${HOLD}outgoingLight*=tone*smDay(hkPos,n);${NIGHT}`);

  m.gfGreyTile=std(0x989a97,.70,.04);
  shade(m.gfGreyTile,"gf-grey-tile",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);float fw=smFine(q),near=1.-smoothstep(.004,.024,fw);
    vec2 g=q/vec2(.60,.45),id=floor(g),r=min(fract(g),1.-fract(g))*vec2(.60,.45);
    float j=(1.-smoothstep(.003,.008+fw,min(r.x,r.y)))*min(1.,.014/fw+.12);
    vec3 tone=vec3(.92+.14*hsHash(id+4.))*(.94+.10*hsValue(q*.9));
    tone*=1.-.36*j-.16*exp(-max(hkPos.y,0.)*2.5)+near*.08*(hsHash(floor(q*140.))-.5);
    ${HOLD}outgoingLight*=tone*smDay(hkPos,n);${NIGHT}`);

  // Recessed muted charcoal architectural podium skirt (NO bright white slab!)
  m.podiumShadow=std(0x363e44,.88,.02);
  shade(m.podiumShadow,"podium-shadow",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);float fw=smFine(q);
    float j=(1.-smoothstep(.004,.012+fw,abs(fract(q.x/2.4)-.5)*2.4))*min(1.,.02/fw+.1);
    vec3 tone=vec3(.88+.20*hsValue(q*.7))*(1.-.28*j);
    ${HOLD}outgoingLight*=tone;${NIGHT}`);

  m.corrugated=std(0x7c8287,.58,.28);
  shade(m.corrugated,"corrugated-v2",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);float fw=smFine(q);
    float rib=sin(q.x*46.);
    vec3 tone=vec3(.86+.18*hsValue(q*.8))*(1.+.22*rib*(1.-smoothstep(.015,.08,fw)));
    tone*=1.-.18*exp(-max(hkPos.y,0.)*2.4);
    ${HOLD}outgoingLight*=tone*smDay(hkPos,n);${NIGHT}`);

  // Authentic HK Science Museum 1/F Main Lobby interior finishes (16.jpg & 26.jpg!):
  // Deep charcoal-slate interior wall with subtle warm ambient bounce (eliminates bright empty grey box in 318°!)
  m.lobbyWall=std(0x3a3e46,.76,.04);
  shade(m.lobbyWall,"lobby-wall-v3",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);
    float panel=1.-smoothstep(.005,.018,abs(fract(q.x/1.8)-.5)*1.8);
    float band=1.-smoothstep(.005,.016,abs(fract(q.y/1.2)-.5)*1.2);
    // Depth-graded recessed lobby wall: darker high near grid ceiling, warm-lit mid band near counters & signage
    float warmPool=exp(-pow((hkPos.y-7.4)*.45,2.));
    vec3 dayCol=diffuseColor.rgb*(.72+.20*hsValue(q*.9))*(1.-.18*max(panel,band*.7));
    dayCol=mix(dayCol,dayCol*vec3(1.48,1.34,1.12),warmPool*.45);
    vec3 nightCol=mix(vec3(.24,.20,.16),vec3(1.18,.88,.50),.55+.45*warmPool)*(1.-.16*panel);
    outgoingLight=mix(dayCol*.62,nightCol,smNight);`);

  // Warm illuminated interior alcove wall (for Resource Centre glazed partition visible inside main lobby: 16.jpg!)
  m.lobbyWarmRoom=std(0xd8c89c,.62,.02);
  shade(m.lobbyWarmRoom,"lobby-warm-room",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);
    float shelf=1.-smoothstep(.02,.06,abs(fract(q.y/.42)-.5)*.42);
    float books=hsHash(floor(vec2(q.x*5.5,q.y/.42)));
    vec3 base=diffuseColor.rgb*(.82+.22*books)*(1.-.28*shelf);
    outgoingLight=base*mix(vec3(.88,.84,.68),vec3(1.65,1.38,.86),smNight);`);

  // Deep slate-blue-grey museum carpet floor with subtle teal curved entrance path (16.jpg!)
  m.lobbyFloor=std(0x2c3240,.88,.02);
  shade(m.lobbyFloor,"lobby-floor-v2",`
    vec2 q=hkPos.xz;
    vec2 r=min(fract(q/.6),1.-fract(q/.6))*.6;
    float j=1.-smoothstep(.003,.012,min(r.x,r.y));
    float pathZone=smoothstep(14.0,17.2,q.y)*smoothstep(6.0,11.0,q.x)*(1.-smoothstep(15.5,19.5,q.x));
    vec3 carpet=mix(vec3(.048,.056,.082),vec3(.078,.112,.110),pathZone)*(.88+.24*hsValue(q*2.2))*(1.-.14*j);
    // Warm reflected downlight pools across the deep blue carpet (visible day & bright at night!)
    vec2 g=fract(q/vec2(2.2,2.2))-.5;
    float spot=exp(-dot(g,g)*9.0);
    vec3 dayLit=carpet*(.90+.45*spot)+vec3(.05,.045,.035)*spot;
    vec3 nightLit=carpet*1.8+vec3(.32,.24,.13)*(.35+.85*spot);
    outgoingLight=mix(dayLit,nightLit,smNight);`);

  // Dark charcoal-black exposed-grid lobby ceiling studded with glowing rows of warm recessed spotlights (16.jpg!)
  m.lobbyCeiling=std(0x14171c,.84,.08);
  shade(m.lobbyCeiling,"lobby-ceiling-v2",`
    vec2 q=hkPos.xz;
    // Crisp dark architectural ceiling grid beams + bright linear warm-white recessed downlight arrays (16.jpg!)
    float beamX=1.-smoothstep(.04,.09,abs(fract(q.x/2.2)-.5)*2.2);
    float beamZ=1.-smoothstep(.04,.09,abs(fract(q.y/1.8)-.5)*1.8);
    vec2 lg=fract(q/vec2(1.45,1.80))-.5;
    float lamp=1.-smoothstep(.07,.16,length(lg));
    float halo=exp(-dot(lg,lg)*12.0);
    vec3 gridCol=mix(vec3(.018,.020,.024),vec3(.055,.060,.068),max(beamX,beamZ));
    vec3 bulb=vec3(1.95,1.68,1.18)*mix(1.05,1.75,smNight);
    outgoingLight=mix(gridCol+vec3(.20,.16,.10)*halo*mix(.7,1.5,smNight),bulb,lamp);`);

  // Weathered main waterproof roof membrane & ochre NE mechanical roof deck
  m.roofDeck=std(0xc8c6bf,.88,.02);
  shade(m.roofDeck,"roof-deck",`
    vec3 n=smN;vec2 q=hkPos.xz;float fw=smFine(q),near=1.-smoothstep(.006,.04,fw);
    float a=hsValue(q*.14),b=hsValue(q*.65+5.),c=hsValue(q*2.6+9.);
    float seam=(1.-smoothstep(.008,.020+fw,abs(fract(q.x/1.5)-.5)*1.5))*min(1.,.03/fw);
    vec3 tone=vec3(.88+.18*a+.09*(b-.5)+near*.06*(hsHash(floor(q*60.))-.5));
    tone=mix(tone,tone*vec3(.74,.73,.70),smoothstep(.54,.84,a*.55+b*.35+c*.25)*.58);
    float edge=max(smoothstep(16.5,20.0,abs(q.y)),smoothstep(38.,44.5,abs(q.x)));
    tone*=1.-.18*edge*(.4+.6*b)-.16*seam;
    ${HOLD}outgoingLight*=tone;${NIGHT}`);

  m.neRoofDeck=std(0xb2a99a,.88,.02);
  shade(m.neRoofDeck,"ne-roof-deck",`
    vec3 n=smN;vec2 q=hkPos.xz;float fw=smFine(q);
    float a=hsValue(q*.22+3.),b=hsValue(q*1.4+8.);
    vec3 tone=mix(vec3(.86,.82,.76),vec3(1.02,.92,.80),a)*(.86+.22*b);
    tone*=1.-.26*smoothstep(.56,.86,b*.6+hsValue(q*3.5)*.4);
    float joint=(1.-smoothstep(.010,.025+fw,min(abs(fract(q.x/3.6)-.5)*3.6,abs(fract(q.y/3.6)-.5)*3.6)))*min(1.,.04/fw);
    tone*=1.-.24*joint;
    ${HOLD}outgoingLight*=tone;${NIGHT}`);

  m.roofDark=std(0x5c6266,.82,.08);
  shade(m.roofDark,"roof-dark",`
    vec2 q=hkPos.xz;outgoingLight*=.82+.28*hsValue(q*1.6+4.);`);

  // =========================================================================
  // 7. THREE DISTINCT AUTHENTIC FINE-TILE PIAZZA PAVING ZONES (LOW REFLECTANCE!)
  //    (A) Upper Piazza: cool pale-grey fine tiles framed by warm terracotta borders (08.jpg, 26.jpg)
  //    (B) Lower Piazza: pale-grey fine grid + dark bands + subtle dusty-pink diagonal stripes (25.jpg)
  //    (C) SW Forecourt: warm terracotta diamond grid + deep charcoal diagonal bands (06.jpg, 12.jpg)
  // =========================================================================
  // (A) Upper Piazza Paving
  const UPPER_PAVE_BODY=`
    vec2 q=hkPos.xz;float fw=smFine(q),near=1.-smoothstep(.003,.020,fw);
    // Rectangular bays (4.4 m x 4.4 m) with 0.85 m terracotta border strips & dark granite line
    float cell=4.40,bw=.82;
    vec2 cg=q/cell,cf=fract(cg);
    vec2 db=min(cf,1.-cf)*cell;
    float dMin=min(db.x,db.y);
    float inTerra=1.-smoothstep(bw*.5-fw*.6,bw*.5+fw*.6,dMin);
    float inLine=(1.-smoothstep(.035,.06+fw*.6,abs(dMin-bw*.5)))+(1.-smoothstep(.04,.07+fw*.6,dMin));
    // Crisp 15 cm fine square paving tiles + pedestrian wear
    vec2 tg=q/.155,tid=floor(tg),tr=min(fract(tg),1.-fract(tg))*.155;
    float th=hsHash(tid+11.);
    float grout=(1.-smoothstep(.0025,.0065+fw*.7,min(tr.x,tr.y)))*min(1.,.014/fw+.10);
    vec3 greyCol=mix(vec3(.38,.39,.39),vec3(.46,.47,.46),th)*(.90+.16*hsValue(q*.45));
    vec3 terraCol=mix(vec3(.38,.24,.20),vec3(.46,.30,.25),th)*(.90+.16*hsValue(q*.45));
    vec3 lineCol=vec3(.20,.21,.22);
    vec3 c=mix(greyCol,terraCol,inTerra);
    c=mix(c,lineCol,clamp(inLine,0.,1.)*.72);
    c*=1.-.38*grout;
    c*=1.+near*.14*(hsHash(floor(q*160.))-.5);
    c*=1.-.18*smoothstep(.54,.84,hsValue(q*.9+6.));
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=c*light*.96*smDay(hkPos,vec3(0.,1.,0.));
    if(smNight>.5)outgoingLight+=c*smNightGlow(hkPos,vec3(0.,1.,0.))*.95;`;

  m.upperPave=std(0xbcb6ae,.88,.02);
  shade(m.upperPave,"upper-pave",UPPER_PAVE_BODY);

  // Seamless opaque NW sloped descent bringing Upper Piazza (Y=5.5 m) smoothly down to street level (Y=0.0 m)
  // Transitions smoothly into exact dark street-stone & dusk colour at z = 60.8 so ZERO seam meets the flat fade skirt!
  m.upperPaveSlope=std(0xbcb6ae,.90,.02);
  shade(m.upperPaveSlope,"upper-pave-slope-v2",UPPER_PAVE_BODY+`
    float downT=smoothstep(52.4,60.6,hkPos.z);
    float sideT=max(smoothstep(-26.5,-34.5,hkPos.x),smoothstep(25.2,44.8,hkPos.x));
    float blend=clamp(max(downT,sideT*.72),0.,1.);
    vec3 streetC=mix(vec3(.085,.090,.095),vec3(.125,.128,.130),hsValue(hkPos.xz*.38))*light*1.02;
    outgoingLight=mix(outgoingLight,streetC,blend);
    ${atlas?`outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),smoothstep(56.5,60.8,hkPos.z)*.62);`:""}`);

  // Flat street-level outward fade skirt (y = 0.005 m, z = 60.6..66.8) matching slope foot colour EXACTLY -> ZERO seam!
  m.upperPaveFade=std(0x52565a,.92,.01,{transparent:true,depthWrite:false});
  shade(m.upperPaveFade,"upper-pave-fade-v2",`
    vec2 q=hkPos.xz;float fw=smFine(q),near=1.-smoothstep(.003,.020,fw);
    vec2 tg=q/.155,tr=min(fract(tg),1.-fract(tg))*.155;
    float grout=(1.-smoothstep(.0025,.0065+fw*.7,min(tr.x,tr.y)))*min(1.,.014/fw+.10);
    vec3 c=mix(vec3(.085,.090,.095),vec3(.125,.128,.130),hsValue(q*.38));
    c*=(1.-.22*grout)*(1.+near*.10*(hsHash(floor(q*150.))-.5));
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=c*light*1.02;
    if(smNight>.5)outgoingLight+=c*vec3(.65,.58,.46)*.35;
    float zOut=${atlas?"65.8":"68.2"},zIn=60.75;
    float xLOut=${atlas?"-35.5":"-38.0"},xLIn=-27.2;
    float xROut=${atlas?"47.5":"50.5"},xRIn=42.0;
    float aZ=1.-smoothstep(zIn,zOut,q.y);
    float aX=smoothstep(xLOut,xLIn,q.x)*(1.-smoothstep(xRIn,xROut,q.x));
    float a=aZ*aX;
    ${atlas?`outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),clamp(.62+.38*(1.-a),0.,.98));`:""}
    diffuseColor.a=a;`);

  // (B) Lower Piazza Paving (25.jpg: pale-grey fine square grid + dark grey bands + dusty pink diagonal bands!)
  const LOWER_PAVE_BODY=`
    vec2 q=hkPos.xz;float fw=smFine(q),near=1.-smoothstep(.003,.020,fw);
    float cell=4.80,bw=.30;
    vec2 cg=q/cell,cf=fract(cg);
    vec2 db=min(cf,1.-cf)*cell;
    float inBand=1.-smoothstep(bw*.5-fw*.5,bw*.5+fw*.5,min(db.x,db.y));
    // Subtle dusty-pink diagonal inlay bands crossing the central open square (25.jpg!)
    float diag=abs(fract((q.x+q.y-72.)/9.5)-.5)*9.5;
    float inPink=(1.-smoothstep(.85,1.05+fw,diag))*step(47.5,q.x)*step(q.x,61.5)*step(24.,q.y)*step(q.y,47.);
    // Crisp 15 cm fine square pavers with authentic warm pale-grey sunlit stone, broad weathering blotches & sharp tile grout (25.jpg #cdc5b7!)
    vec2 tg=q/.155,tid=floor(tg),tr=min(fract(tg),1.-fract(tg))*.155;
    float th=hsHash(tid+17.);
    float grout=(1.-smoothstep(.0035,.010+fw*.85,min(tr.x,tr.y)))*clamp(.034/fw,.28,1.);
    float mottle=hsValue(q*.22+2.)*.48+hsValue(q*.95+7.)*.34+hsValue(q*3.8+3.)*.18;
    float stain=smoothstep(.38,.86,hsValue(q*.36+11.)*.6+hsValue(q*1.5+4.)*.4);
    vec3 greyCol=mix(vec3(.36,.35,.32),vec3(.59,.56,.51),th)*(.72+.50*mottle);
    vec3 pinkCol=mix(vec3(.44,.32,.30),vec3(.56,.41,.38),th)*(.76+.42*mottle);
    vec3 bandCol=vec3(.19,.20,.20)*(.82+.32*hsValue(q*1.5));
    vec3 c=mix(greyCol,pinkCol,inPink*.78);
    c=mix(c,bandCol,inBand);
    c*=1.-.54*grout*(1.-inBand*.45);
    c*=1.+near*.20*(hsHash(floor(q*160.))-.5);
    c*=1.-.34*stain;
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=c*light*.96*smDay(hkPos,vec3(0.,1.,0.));
    if(smNight>.5)outgoingLight+=c*smNightGlow(hkPos,vec3(0.,1.,0.))*.95;`;

  m.lowerPave=std(0xb8b6b0,.88,.02,{transparent:true,depthWrite:false});
  shade(m.lowerPave,"lower-pave",LOWER_PAVE_BODY+DUSK+"diffuseColor.a=smEdge(hkPos);");

  // (C) SW Forecourt Paving (06.jpg & 12.jpg: DARKER MUTED RED-BRICK concentrated around the circular planter,
  //     switching cleanly across the dark-grey diagonal bands into COOL PALE-GREY SMALL TILES outside!)
  const FORECOURT_PAVE_BODY=`
    vec2 q=hkPos.xz;float fw=smFine(q),near=1.-smoothstep(.003,.020,fw);
    vec2 rel=q-vec2(60.5,5.5);
    // 45-degree rotated diamond grid centered on the Phoenix Tree circular bench planter!
    vec2 rq=vec2(rel.x*.7071-rel.y*.7071,rel.x*.7071+rel.y*.7071);
    float cell=3.85,bw=.42;
    vec2 cf=fract(rq/cell);
    vec2 db=min(cf,1.-cf)*cell;
    float inBand=1.-smoothstep(bw*.5-fw*.5,bw*.5+fw*.5,min(db.x,db.y));
    // Red-brick zone strictly concentrated right around the circular planter (~2 diamonds = 4x4 carpet snapped to dark-grey bands!)
    // Outside this central diamond carpet -> crisp pale cool-grey small square tiles on ALL sides (exact match to 06.jpg, 12.jpg & aerial!)
    float inDiamond=step(abs(rq.x),cell*2.0)*step(abs(rq.y),cell*2.0);
    float notOuter=step(50.8,q.x)*step(-8.2,q.y);
    float brickMask=inDiamond*notOuter;
    // Fine 15 cm square tiles aligned with the diamond grid!
    vec2 tg=rq/.155,tid=floor(tg),tr=min(fract(tg),1.-fract(tg))*.155;
    float th=hsHash(tid+29.);
    float grout=(1.-smoothstep(.003,.0075+fw*.75,min(tr.x,tr.y)))*clamp(.028/fw,.22,1.);
    // Darker dusty weathered red-brick (earthy muted chroma matching 12.jpg #a1887f & 06.jpg -> ZERO bright orange!)
    vec3 terraCol=mix(vec3(.200,.132,.118),vec3(.264,.174,.154),th)*(.88+.22*hsValue(q*.48));
    // Pale cool-grey small square pavers outside the central red-brick diamond carpet (12.jpg left/bottom & 06.jpg!)
    vec3 greyCol=mix(vec3(.34,.35,.36),vec3(.44,.45,.45),th)*(.88+.20*hsValue(q*.48));
    // Bold deep charcoal-slate diagonal criss-cross stone bands (06.jpg, 12.jpg!)
    vec3 bandCol=vec3(.068,.074,.080)*(.86+.26*hsValue(q*1.6));
    vec3 c=mix(greyCol,terraCol,brickMask);
    c=mix(c,bandCol,inBand);
    c*=1.-.48*grout*(1.-inBand*.45);
    c*=1.+near*.14*(hsHash(floor(q*160.))-.5);
    c*=1.-.18*smoothstep(.54,.84,hsValue(q*.9+9.));
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=c*light*.96*smDay(hkPos,vec3(0.,1.,0.));
    if(smNight>.5)outgoingLight+=c*smNightGlow(hkPos,vec3(0.,1.,0.))*.95;`;

  m.forecourtPave=std(0x885c56,.88,.02,{transparent:true,depthWrite:false});
  shade(m.forecourtPave,"forecourt-pave-v2",FORECOURT_PAVE_BODY+DUSK+"diffuseColor.a=smEdge(hkPos);");

  // Crisp cool-grey fine-tile colonnade paving strictly beneath SW curved Lecture Hall wall (06.jpg far left!)
  m.colonnadePave=std(0x9ea0a2,.88,.02);
  shade(m.colonnadePave,"colonnade-pave",`
    vec2 q=hkPos.xz;float fw=smFine(q),near=1.-smoothstep(.003,.020,fw);
    vec2 tg=q/.155,tid=floor(tg),tr=min(fract(tg),1.-fract(tg))*.155;
    float grout=(1.-smoothstep(.0025,.0065+fw*.7,min(tr.x,tr.y)))*min(1.,.014/fw+.10);
    vec3 c=mix(vec3(.33,.34,.35),vec3(.41,.42,.42),hsHash(tid+19.))*(.90+.16*hsValue(q*.45));
    c*=(1.-.38*grout)*(1.+near*.14*(hsHash(floor(q*160.))-.5));
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=c*light*.96*smDay(hkPos,vec3(0.,1.,0.));
    if(smNight>.5)outgoingLight+=c*smNightGlow(hkPos,vec3(0.,1.,0.))*.95;`);

  // Earthy muted reddish-brown small square wall tiles (inward-sloping stepped stair curbs & Upper Piazza circular planter: 11.jpg, 08.jpg, 25.jpg!)
  // Uses polar cylindrical wrap around the Upper Piazza circular sloped planter (-11.5, 42.6) so courses run strictly HORIZONTAL (ZERO diagonal skew!)
  m.piazzaBrick=std(0xae8c73,.84,.03);
  shade(m.piazzaBrick,"piazza-brick-v7",`
    vec3 n=smN;
    vec2 pd=hkPos.xz-vec2(-11.5,42.6);
    float pr=length(pd);
    bool isCircPlanter=(pr>5.6&&pr<8.6&&hkPos.y>5.40&&hkPos.y<6.72);
    vec2 q=isCircPlanter?vec2(atan(pd.y,pd.x)*7.25,(hkPos.y-5.5)*1.42):smFace(hkPos,n);
    float fw=isCircPlanter?max(length(fwidth(hkPos.xz)),1e-4):smFine(q);
    float near=1.-smoothstep(.003,.024,fw);
    vec2 tg=q/.142,tid=floor(tg),tr=min(fract(tg),1.-fract(tg))*.142;
    float th=hsHash(tid+23.);
    float j=(1.-smoothstep(.003,.009+fw*.85,min(tr.x,tr.y)))*clamp(.032/fw,.26,1.);
    vec3 tone=mix(vec3(.78,.76,.74),vec3(1.18,1.10,1.00),th)*(.82+.34*hsValue(q*.75));
    tone*=1.-.62*j+near*.14*(hsHash(floor(q*150.))-.5);
    if(n.y>.35&&!isCircPlanter)tone*=vec3(1.18,1.14,1.06);
    ${HOLD}outgoingLight*=tone*smDay(hkPos,n);${NIGHT}`);

  // Crisp small 10 cm ivory-white ceramic tiles for SW Forecourt circular bench planter (06.jpg, 12.jpg!)
  m.whiteTile=std(0xe2ddd4,.74,.04);
  shade(m.whiteTile,"white-tile",`
    vec3 n=smN;vec2 d=hkPos.xz-vec2(60.5,5.5);
    float ang=atan(d.y,d.x),rad=length(d);
    vec2 q=vec2(ang*max(rad,3.8),n.y>.5?rad:hkPos.y);
    float fw=smFine(hkPos.xz)+smFine(hkPos.xy)*.5;
    vec2 tg=q/.105,tid=floor(tg),tr=min(fract(tg),1.-fract(tg))*.105;
    float j=(1.-smoothstep(.0025,.0065+fw*.7,min(tr.x,tr.y)))*min(1.,.018/fw+.18);
    vec3 tone=vec3(.92+.14*hsHash(tid+5.))*(1.-.52*j);
    if(n.y>.5)tone*=vec3(1.03,1.02,1.00);
    ${HOLD}outgoingLight*=tone;${NIGHT}`);

  // Flamed pale-grey granite for stairs, landings & curbs (muted luminance, crisp treads!)
  m.graniteStep=std(0xb6b5af,.84,.02);
  shade(m.graniteStep,"granite-step",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);float fw=smFine(q),near=1.-smoothstep(.003,.016,fw);
    vec2 tg=q/.30,tid=floor(tg),tr=min(fract(tg),1.-fract(tg))*.30;
    float j=(1.-smoothstep(.002,.006+fw*.7,min(tr.x,tr.y)))*min(1.,.012/fw+.08);
    vec3 tone=vec3(.90+.14*hsHash(tid+7.))*(.90+.16*hsValue(q*1.1));
    tone*=1.+near*.16*(hsHash(floor(q*180.))-.5)-.36*j;
    if(abs(n.y)<.5)tone*=vec3(.84,.84,.83);
    ${HOLD}outgoingLight*=tone*smDay(hkPos,n);${NIGHT}`);

  m.graniteCurb=std(0x7c7f82,.84,.03);
  shade(m.graniteCurb,"granite-curb",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);float fw=smFine(q);
    float j=(1.-smoothstep(.003,.008+fw,abs(fract(q.x/.9)-.5)*.9))*min(1.,.015/fw);
    vec3 tone=vec3(.86+.20*hsHash(vec2(floor(q.x/.9),3.)))*(1.-.36*j);
    ${HOLD}outgoingLight*=tone*smDay(hkPos,n);${NIGHT}`);

  // Dark red-brown brick & warm cream vase balustrade along Granville Road NE (10.jpg, 13.jpg!)
  m.balusterBase=std(0x6b3a30,.84,.02);
  shade(m.balusterBase,"baluster-base",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);float fw=smFine(q);
    vec2 bg=q/vec2(.22,.08),br=min(fract(bg),1.-fract(bg))*vec2(.22,.08);
    float bj=(1.-smoothstep(.002,.006+fw,min(br.x,br.y)))*min(1.,.012/fw);
    vec3 tone=vec3(.86+.22*hsValue(q*2.4+3.))*(1.-.26*bj-.18*exp(-max(hkPos.y,0.)*3.));
    ${HOLD}outgoingLight*=tone;${NIGHT}`);

  m.balusterCream=std(0xd8ccb6,.78,.02);
  shade(m.balusterCream,"baluster-cream",`
    vec3 n=smN;vec2 q=smFace(hkPos,n);
    vec3 tone=vec3(.90+.16*hsValue(q*4.5));
    ${HOLD}outgoingLight*=tone;${NIGHT}`);

  // Feathered HK brick sidewalk (Granville Road & pedestrian aprons — muted warm red-grey brick)
  m.sidewalk=std(0x8c7f76,.90,.01,{transparent:true,depthWrite:false});
  shade(m.sidewalk,"sidewalk",`
    vec2 q=hkPos.xz;float fw=smFine(q),near=1.-smoothstep(.003,.016,fw);
    vec2 s=vec2(.205,.103),g=q/s;g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;float h=hsHash(id+9.);
    vec3 c=mix(vec3(.20,.17,.16),vec3(.27,.23,.20),h)*(.84+.26*hsValue(q*.55));
    c*=1.-.42*(1.-smoothstep(.002,.006+fw,min(r.x,r.y)))*min(1.,.012/fw);
    c*=1.+near*.18*(hsHash(floor(q*180.))-.5);
    c*=1.-.22*smoothstep(.60,.86,hsValue(q*1.6+4.));
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=c*light*1.02;
    if(smNight>.5)outgoingLight+=c*smNightGlow(hkPos,vec3(0.,1.,0.))*.9;
    ${DUSK}diffuseColor.a=smEdge(hkPos);`);

  // Feathered dark-charcoal NE carpark tarmac apron (blends seamlessly into dark basemap on map-close.png!)
  m.neCarpark=std(0x3a3e42,.94,.01,{transparent:true,depthWrite:false});
  shade(m.neCarpark,"ne-carpark",`
    vec2 q=hkPos.xz;float fw=smFine(q),near=1.-smoothstep(.003,.018,fw);
    float n1=hsValue(q*.26),n2=hsValue(q*1.6+5.);
    vec3 c=mix(vec3(.068,.072,.078),vec3(.105,.108,.110),n1*.6+n2*.4);
    c*=1.+near*.22*(hsHash(floor(q*140.))-.5);
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=c*light*1.04;
    if(smNight>.5)outgoingLight+=c*vec3(.65,.58,.46)*.35;
    ${DUSK}diffuseColor.a=smEdge(hkPos);`);

  // Feathered worn Granville Road & SW forecourt vehicle driveway asphalt
  m.road=std(0x424648,.95,.01,{transparent:true,depthWrite:false});
  shade(m.road,"road",`
    vec2 q=hkPos.xz;float fw=smFine(q),near=1.-smoothstep(.003,.018,fw);
    float n1=hsValue(q*.22),n2=hsValue(q*1.4+7.);
    vec3 c=mix(vec3(.076,.078,.080),vec3(.122,.122,.120),n1*.65+n2*.35);
    float track=exp(-pow(abs(fract((q.y+27.2)/1.85)-.5)*3.2,2.));
    c*=mix(1.04,.86,track*.75);
    c*=1.+near*.28*(hsHash(floor(q*150.))-.5);
    float crack=abs(hsValue(q*vec2(.7,1.1)+hsValue(q*2.8)*.3)-.5);
    c*=1.-.32*near*(1.-smoothstep(0.,.005+fw*.4,crack))*smoothstep(.5,.72,hsValue(q*.25+19.));
    c*=1.-.30*exp(-abs(q.y-(-26.4))*3.2);
    float worn=smoothstep(.22,.56,hsValue(q*5.)*.6+hsValue(q*18.)*.4);
    float inGran=step(-48.,q.x)*step(q.x,68.);
    float yLine=(1.-smoothstep(.04,.06+fw*.5,abs(q.y-(-26.75))))*inGran;
    float yLine2=(1.-smoothstep(.04,.06+fw*.5,abs(q.y-(-26.95))))*inGran;
    float wDash=(1.-smoothstep(.05,.07+fw*.5,abs(q.y-(-29.7))))*step(fract(q.x/6.0),.48)*inGran;
    c=mix(c,vec3(.52,.36,.06),max(yLine,yLine2)*mix(.45,.92,worn));
    c=mix(c,vec3(.54,.54,.50),wDash*mix(.40,.90,worn));
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=c*light*1.05;
    if(smNight>.5)outgoingLight+=c*vec3(.72,.64,.50)*.38;
    ${DUSK}diffuseColor.a=smEdge(hkPos);`);

  // Natural olive/straw-tinted subtropical HK turf slope (NOT neon green! 11.jpg!)
  m.grass=std(0x5d6b3b,.95,.01);
  shade(m.grass,"grass-v2",`
    vec3 n=smN;vec2 q=hkPos.xz;
    float a=hsValue(q*.55),b=hsValue(q*3.8+3.),c=hsHash(floor(q*90.));
    vec3 lush=vec3(.82,.88,.66),dry=vec3(1.16,1.06,.68);
    vec3 tone=mix(lush,dry,smoothstep(.30,.78,a*.65+b*.35))*(.86+.28*c);
    ${HOLD}outgoingLight*=tone;${NIGHT}`);

  m.leafCore=std(0x263c1c,.95,.01);
  shade(m.leafCore,"leaf-core",`
    vec2 q=hkPos.xz;outgoingLight*=.62+.55*hsValue(q*3.5)+.35*(hsHash(floor(q*24.))-.5);`);
  m.leafCoreLime=std(0x8ea42e,.95,.01);
  shade(m.leafCoreLime,"leaf-core-lime",`
    vec2 q=hkPos.xz;outgoingLight*=.74+.48*hsValue(q*3.5)+.28*(hsHash(floor(q*24.))-.5);`);

  // High-contrast layered peeling Melaleuca paperbark trunk material (warm parchment flakes, golden-tan strips & dark brown fissures: 25.jpg!)
  m.paperbarkMat=std(0xd0c1a8,.94,.01);
  shade(m.paperbarkMat,"paperbark-flaky-v2",`
    vec3 n=smN;
    vec2 q=vec2(atan(n.z,n.x)*1.6+hkPos.x*.65+hkPos.z*.65,hkPos.y);
    float strip1=hsValue(vec2(q.x*16.,q.y*1.4));
    float strip2=hsValue(vec2(q.x*34.+4.,q.y*3.8+strip1*2.2));
    float shred=abs(fract(q.x*7.5+strip1*1.8)-.5)*2.;
    float peelEdge=smoothstep(.38,.66,shred);
    float crack=smoothstep(.46,.80,hsValue(vec2(q.x*22.,q.y*2.2+9.)))*peelEdge;
    vec3 cream=vec3(1.16,1.10,.98);
    vec3 buff=vec3(.74,.58,.40);
    vec3 innerBark=vec3(.20,.13,.08);
    vec3 tone=mix(buff,cream,smoothstep(.26,.70,strip1*.55+strip2*.45));
    tone=mix(tone,innerBark,crack*.92);
    tone*=.80+.34*hsValue(vec2(q.x*48.,q.y*11.));
    tone*=mix(.66,1.05,smoothstep(0.,1.1,hkPos.y));
    ${HOLD}outgoingLight*=tone;${NIGHT}`);

  m.soil=std(0x46392b,.96,.01);
  shade(m.soil,"soil",`
    vec2 q=hkPos.xz;outgoingLight*=.70+.50*hsValue(q*4.2)+.25*(hsHash(floor(q*40.))-.5);`);

  // Safety yellow barriers/kerbs, dark-green guardhouse, orange traffic cones & wooden bench
  m.safetyYellow=std(0xd8a824,.44,.15);
  shade(m.safetyYellow,"safety-yellow",`vec2 q=smFace(hkPos,smN);outgoingLight*=.90+.16*hsValue(q*3.2);`);
  m.coneOrange=std(0xdc521c,.48,.08);
  shade(m.coneOrange,"cone-orange",`vec2 q=smFace(hkPos,smN);outgoingLight*=.92+.14*hsValue(q*5.);`);
  m.boothGreen=std(0x1b4e32,.52,.18);
  shade(m.boothGreen,"booth-green",`vec2 q=smFace(hkPos,smN);outgoingLight*=.88+.20*hsValue(q*2.6);`);
  m.woodBench=std(0x7c5538,.78,.02);
  shade(m.woodBench,"wood-bench",`vec2 q=smFace(hkPos,smN);outgoingLight*=.82+.30*hsValue(vec2(q.x*1.5,q.y*22.));`);

  // Warm recessed downlight disc (for escalator soffit & colonnades!)
  m.warmLamp=new T.MeshBasicMaterial({color:0xfff0c8,toneMapped:false});
  // Night-only glows
  m.nightGlow=new T.MeshBasicMaterial({color:0xffe4b0,transparent:true,opacity:.85,depthWrite:false});
  m.nightConeGlow=new T.MeshBasicMaterial({color:0xffd4c8,transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide});
  m.nightBeam=new T.MeshBasicMaterial({color:0xa8deff,transparent:true,opacity:.42,depthWrite:false});

  // =========================================================================
  // 8. SHARED HK_PROPS.weather LAYER (ledge rain-runs, foot splash, mottling & covered shade!)
  // =========================================================================
  if(window.HK_PROPS?.weather){
    const aged=window.HK_PROPS.weather({hk,ground:0,seed:"science-museum"});
    for(const mat of [m.pinkWall,m.blushWall,m.sePinkWall]){
      aged(mat,"brick",{runs:.24,foot:.14,broad:.09,patch:.03,grain:.07,salt:0,top:.14,hold:.35});
    }
    aged(m.steelBlue,"concrete",{runs:.54,foot:.18,broad:.14,patch:.06,grain:.07,salt:.08,top:.32,hold:.55});
    aged(m.frameBlue,"concrete",{runs:.28,foot:.14,broad:.07,patch:.03,grain:.05,salt:.03,top:.24,hold:.55});
    aged(m.gfConcrete,"concrete",{runs:.28,foot:.35,broad:.10,patch:.04,grain:.07,salt:.04,top:.25,hold:.65});
    aged(m.darkGranite,"stone",{runs:.18,foot:.26,broad:.07,grain:.05,top:.20,hold:.60});
    aged(m.gfGreyTile,"stone",{runs:.14,foot:.22,broad:.07,grain:.05,top:.18,hold:.55});
    aged(m.roofDeck,"tile",{broad:.14,top:.46,grain:.05,hold:.65});
    aged(m.neRoofDeck,"tile",{broad:.16,top:.50,grain:.05,hold:.65});
    aged(m.piazzaBrick,"brick",{runs:.16,foot:0,broad:.08,patch:.02,grain:.08,salt:.04,top:.16,hold:.55,ground:-30});
    aged(m.balusterBase,"brick",{runs:.16,foot:.26,broad:.08,grain:.06,salt:.05,top:.18,hold:.60});
    aged(m.graniteStep,"stone",{runs:.08,foot:0,broad:.09,grain:.07,top:.18,hold:.60,ground:-30});
    aged(m.graniteCurb,"stone",{runs:.10,foot:0,broad:.08,grain:.06,top:.18,hold:.60,ground:-30});
    aged(m.whiteTile,"stone",{runs:.06,foot:.12,broad:.04,grain:.05,top:.10,hold:.55});
    aged(m.upperPave,"stone",{runs:0,foot:0,broad:.08,grain:.07,top:.14,hold:0,ground:-30});
    aged(m.colonnadePave,"stone",{runs:0,foot:0,broad:.08,grain:.07,top:.14,hold:.50});
    L.aged=aged;
  }

  return{setNight(on){night.value=on?1:0;}};
};
