// Ting Kau Bridge close-tier procedural PBR materials & shaders.
// Calibrated to 2006–2026 dated photographs: 2026 weathered dark-grey cast-in-situ concrete with crisp
// horizontal slipform lift joints, tie-holes & vertical rain streaks; golden-yellow & off-white painted
// structural steel with stiffener shadows & metallic Fresnel sheen; satin dark blue-grey ribbed composite
// deck soffit; coarse granular Route 3 asphalt with dual tyre wear tracks; high-detail fractured granite
// riprap boulders & rocky scree embankment with dark wet tidal algae line; dark subtropical coastal forest floor.
window.tingKauSurfaces=k=>{
  const {T,hk,detail,m}=k;
  const street=window.HK_PROPS.street({hk,detail});
  const night={value:0};

  // Shared GLSL helpers (local-space normal, face coordinates, smooth value noise, anti-aliased joint).
  const DECL=street.STREET+`
    uniform float tkNight;
    vec3 tkNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define tkN tkNormal(inverseTransformDirection(normal,viewMatrix))
    float tkFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    float tkLine(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,d))*min(1.,w/(fw+.004)+.06);}
    float tkDeckY(float x){float u=x+13.5;return 73.20-0.0139776*u+1.88e-7*u*u;}
    vec3 tkTriW(vec3 nn){vec3 b=pow(abs(nn),vec3(4.));return b/(b.x+b.y+b.z+1e-4);}
    float tkTri(vec3 wp,vec3 bw,float sc,float off){
      return bw.x*hsValue(wp.zy*sc+off)+bw.y*hsValue(wp.xz*sc+off+13.7)+bw.z*hsValue(wp.xy*sc+off+29.3);
    }
  `;
  const HOLD=`
    float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);
    vec3 n=tkN;
    vec2 q=abs(n.y)>.68?hkPos.xz:vec2(abs(n.x)>abs(n.z)?hkPos.z:hkPos.x,hkPos.y);
    float fw=tkFine(q),near=1.-smoothstep(.005,.045,fw);
  `;
  const shade=(material,key,body,more={})=>{
    hk.shader(material,"tk-"+key,HOLD+body,{...street.uniforms(),tkNight:night,...more},DECL);
    return material;
  };

  // 1. 2026 Weathered Cast-in-Situ Concrete for the Three Monoleg Towers (Ref: 01.jpg, 02.jpg, 03.jpg, 16.jpg)
  // Notice in 2026 photos: windward/rainward +/-X axial faces have weathered noticeably darker charcoal-grey,
  // with crisp 4.0 m horizontal slipform pour lift joints, layer-to-layer tonal shifts, tie-rod dimples,
  // heavy vertical rainwater streaks under deck soffit & +42 mPD step, and tidal darkening at plinth base!
  shade(m.concrete,"tower-concrete",`
    float wrapU=hkPos.x+hkPos.z*.82;
    vec2 p=abs(n.y)>.68?hkPos.xz:vec2(wrapU,hkPos.y);
    float fwp=tkFine(p);
    // Horizontal slipform pour lifts every 4.0 m x vertical formwork panels every 2.4 m
    vec2 cell=floor(p/vec2(2.4,4.0)),f=fract(p/vec2(2.4,4.0));
    float liftId=floor(hkPos.y/4.0);
    float hLift=tkLine(min(f.y,1.-f.y)*4.0,.038,fwp);
    float vSeam=tkLine(min(f.x,1.-f.x)*2.4,.022,fwp);
    // Form-tie dimple rows across every lift
    vec2 tie=(fract(p/vec2(1.2,2.0))-.5)*vec2(1.2,2.0);
    float hole=(1.-smoothstep(.025,.048+fwp,length(tie)))*min(1.,.08/(fwp+.01));
    // Distinct pour-lift shade variation + broad 30-year rain/carbonation weathering
    float liftTone=.90+.18*hsHash(vec2(liftId,3.7));
    float panelTone=.93+.14*hsHash(cell+3.1);
    float blotch=.84+.26*hsValue(p*vec2(.12,.08)+1.7)+.12*(hsValue(p*vec2(.65,.42))-.5);
    float grain=1.+near*.18*(hsValue(p*52.)-.5);
    // Darker weathered charcoal tone on +/-X longitudinal faces (matching 2026-11-23 01/02/03.jpg!)
    float axialDark=mix(1.0,.66,smoothstep(.42,.88,abs(n.x)));
    outgoingLight*=liftTone*panelTone*blotch*grain*axialDark;
    outgoingLight*=1.-.46*hLift*step(abs(n.y),.72)-.22*vSeam*step(abs(n.y),.72)-.28*hole*step(abs(n.y),.72);
    // Subtle pale lime trickle directly beneath each horizontal pour lift seam
    outgoingLight*=1.+.055*smoothstep(.91,.98,f.y)*step(abs(n.y),.72);
    // Heavy vertical rainwater streaks & carbon grime descending beneath deck soffit, +42 mPD step & cable head
    float dy=tkDeckY(hkPos.x)-1.75;
    float s1=hsValue(vec2(wrapU*1.75,hkPos.y*.04+2.3));
    float s2=hsValue(vec2(wrapU*5.8,hkPos.y*.09+8.1));
    float streaky=smoothstep(.28,.76,s1*.60+s2*.46);
    float dDeck=dy-hkPos.y;
    float underDeck=step(0.,dDeck)*(exp(-dDeck*.18)*.62+streaky*(1.-smoothstep(0.,26.*(.5+.6*s1),dDeck))*.44);
    float dStep=42.3-hkPos.y;
    float underStep=step(0.,dStep)*(exp(-dStep*.28)*.44+streaky*(1.-smoothstep(0.,16.*(.5+.6*s1),dStep))*.36);
    float headBase=abs(hkPos.x+13.5)<40.?174.5:(hkPos.x<0.?149.2:140.8);
    float dHead=headBase-hkPos.y;
    float underHead=step(0.,dHead)*streaky*(1.-smoothstep(0.,22.,dHead))*.34;
    float rain=clamp((underDeck+underStep+underHead+streaky*.24)*step(abs(n.y),.72),0.,.82);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.48,.49,.47),rain);
    // Damp plinth base & dark marine salt/algae weathering near sea level (0..7 m)
    float damp=(1.-smoothstep(0.6,6.8,hkPos.y+1.1*(s1-.5)))*step(abs(n.y),.75);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.56,.58,.52),damp*.68);
    float algae=(1.-smoothstep(.2,2.1,hkPos.y+.45*(s2-.5)));
    outgoingLight=mix(outgoingLight,vec3(.042,.052,.038)*lum0,algae*.66);
    // Dark weathered crown cap & horizontal ledges
    outgoingLight*=mix(1.,.70+.20*hsValue(hkPos.xz*.5),smoothstep(.65,.95,n.y));
  `);

  // 2. Ting Kau flared transition piers, approach viaduct concrete & Tsing Yi bearing cap
  shade(m.concretePier,"pier-concrete",`
    vec2 p=abs(n.y)>.68?hkPos.xz:vec2(hkPos.x+hkPos.z*.8,hkPos.y);
    float fwp=tkFine(p);
    vec2 cell=floor(p/vec2(2.4,3.6)),f=fract(p/vec2(2.4,3.6));
    float hLift=tkLine(min(f.y,1.-f.y)*3.6,.032,fwp);
    float vSeam=tkLine(min(f.x,1.-f.x)*2.4,.020,fwp);
    float s1=hsValue(vec2(p.x*1.6,p.y*.05+4.)),s2=hsValue(vec2(p.x*5.2,p.y*.12));
    outgoingLight*=(.90+.16*hsHash(cell+5.7))*(.86+.24*hsValue(p*.18))*(1.+near*.16*(hsValue(p*48.)-.5));
    outgoingLight*=1.-.38*hLift*step(abs(n.y),.7)-.18*vSeam*step(abs(n.y),.7);
    float capY=hkPos.x<0.?77.5:64.8;
    float dCap=capY-hkPos.y;
    float streaky=smoothstep(.32,.80,s1*.6+s2*.45);
    float underCap=step(0.,dCap)*(exp(-dCap*.18)*.44+streaky*(1.-smoothstep(0.,24.*(.5+.6*s1),dCap))*.36);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.52,.53,.50),clamp((underCap+streaky*.15)*step(abs(n.y),.72),0.,.74));
    float baseDamp=(1.-smoothstep(1.5,12.0,hkPos.y+3.*(s1-.5)));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.62,.65,.56),baseDamp*.48);
  `);

  // 3. Marine protection concrete caisson (Tsing Yi wide circular pier) & abutment cutting walls
  shade(m.concreteDark,"marine-concrete",`
    vec2 p=abs(n.y)>.68?hkPos.xz:vec2(hkPos.x+hkPos.z*.9,hkPos.y);
    float fwp=tkFine(p);
    vec2 f=fract(p/vec2(3.0,2.6));
    float joint=max(tkLine(min(f.x,1.-f.x)*3.0,.028,fwp),tkLine(min(f.y,1.-f.y)*2.6,.032,fwp));
    float a=hsValue(p*.35),b=hsValue(p*2.6),st=hsValue(vec2(p.x*2.4,p.y*.12));
    outgoingLight*=(.84+.26*a+.12*(b-.5))*(1.+near*.20*(hsValue(p*55.)-.5));
    outgoingLight*=1.-.42*joint*step(abs(n.y),.72);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.54,.55,.51),smoothstep(.48,.84,st)*.42*step(abs(n.y),.72));
    // Crisp dark wet marine algae/barnacle tidal line (0..2.4 m) + salt-crusted splash zone (2.4..4.2 m)
    float tide=1.-smoothstep(.4,2.35,hkPos.y+.50*(a-.5));
    float barn=smoothstep(.42,.74,b*.6+hsValue(p*14.)*.4)*smoothstep(.4,1.3,hkPos.y)*(1.-smoothstep(1.8,3.2,hkPos.y));
    outgoingLight=mix(outgoingLight,vec3(.032,.044,.032)*lum0*(.55+.85*b),tide*.86);
    outgoingLight=mix(outgoingLight,vec3(.24,.23,.20)*lum0,barn*.38);
    outgoingLight*=mix(1.,.76+.18*a,smoothstep(.65,.95,n.y));
  `);

  // 4. Golden-yellow painted structural steel (edge I-girders, central cross-girders, corner cable-head housings)
  // Ref: 16.jpg, 04.jpg, 13.jpg — bold rhythmic 2.25 m vertical stiffener/splice ribs, rain drips & painted-steel Fresnel sheen!
  for(const [matRef,key] of [[m.yellowSteel,"yellow-steel"],[m.yellowDark,"yellow-dark"]]){
    shade(matRef,key,`
      vec3 ray=hsRay(),r=reflect(ray,n);
      float fres=pow(1.-abs(dot(n,ray)),3.0);
      float skyMix=smoothstep(-.18,.52,r.y);
      vec3 env=mix(vec3(.12,.18,.22),vec3(.92,.96,1.0),skyMix);
      float along=abs(n.z)>.55?hkPos.x:(abs(n.x)>.55?hkPos.z:hkPos.x);
      float fx=max(fwidth(along),1e-4);
      float onHead=step(132.,hkPos.y);
      float bay=fract(along/2.25);
      float vRib=tkLine(min(bay,1.-bay)*2.25,.055,fx)*(1.-onHead)*step(abs(n.y),.75);
      float vHi=tkLine(abs(bay-.04)*2.25,.045,fx)*(1.-onHead)*step(abs(n.y),.75);
      float spliceBand=tkLine(abs(fract(along/13.5)-.5)*13.5,.42,fx)*(1.-onHead)*step(abs(n.y),.75);
      float headTier=fract(hkPos.y/1.65);
      float hRib=tkLine(min(headTier,1.-headTier)*1.65,.042,fw)*onHead*step(abs(n.y),.75);
      float panelTone=.93+.14*hsHash(vec2(floor(along/13.5),floor(hkPos.y/2.)));
      float grime=hsValue(vec2(along*.85,hkPos.y*.65+2.))+hsValue(vec2(along*3.8,hkPos.y*.3))*.45;
      float drip=smoothstep(.60,1.12,grime)*step(abs(n.y),.75);
      outgoingLight*=panelTone*(.92+.14*hsValue(q*.55));
      outgoingLight*=1.-.38*vRib-.14*spliceBand-.36*hRib;
      outgoingLight*=1.+.10*vHi;
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.60,.52,.40),drip*.38);
      // Crisp satin painted-steel specular bounce & sky/sea Fresnel highlight
      outgoingLight=mix(outgoingLight,outgoingLight*(.72+.58*env)+env*vec3(.28,.24,.11)*(.30+.70*fres),(.30+.38*fres)*hkStrength);
      outgoingLight*=mix(1.,.74,smoothstep(.4,.95,-n.y));
    `);
  }

  // 5. Off-white painted structural steel (49 m cross-struts, bolted gussets, lower diagonal struts, white rainwater pipes)
  shade(m.whiteSteel,"white-steel",`
    vec3 ray=hsRay(),r=reflect(ray,n);
    float fres=pow(1.-abs(dot(n,ray)),2.8);
    vec3 env=mix(vec3(.16,.24,.29),vec3(.90,.95,1.0),smoothstep(-.15,.55,r.y));
    float seamZ=fract(hkPos.z/2.8);
    float fz=max(fwidth(hkPos.z),1e-4);
    float splice=tkLine(min(seamZ,1.-seamZ)*2.8,.032,fz)*step(abs(n.y),.78);
    float dirt=hsValue(q*vec2(.9,.6)+3.1);
    float streak=smoothstep(.56,.90,hsValue(vec2(q.x*3.4,q.y*.45))*.7+dirt*.4)*step(abs(n.y),.72);
    outgoingLight*=(.92+.14*dirt)*(1.-.30*splice);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.66,.65,.60),streak*.36);
    outgoingLight=mix(outgoingLight,outgoingLight*(.78+.48*env)+env*.14*(.28+.72*fres),(.26+.34*fres)*hkStrength);
    outgoingLight*=mix(1.,.78,smoothstep(.4,.95,-n.y));
  `);

  // 6. Satin Metallic Dark Blue-Grey Composite Deck Soffit (Ref: 16.jpg — NEVER dead black!)
  // Lifted ambient marine bounce + crisp 4.5 m transverse floor-beam ribs, longitudinal panel seams & gantry rails!
  shade(m.tealSoffit,"teal-soffit",`
    vec3 ray=hsRay(),r=reflect(ray,n);
    float fres=pow(1.-abs(dot(n,ray)),2.6);
    float fx=max(fwidth(hkPos.x),1e-4),fz=max(fwidth(hkPos.z),1e-4);
    // Transverse composite deck floor-beam ribs every 4.5 m (shadow groove + lit steel flange edge!)
    float bayX=fract(hkPos.x/4.5),bayZ=fract(hkPos.z/2.8);
    float rib=tkLine(min(bayX,1.-bayX)*4.5,.24,fx);
    float ribHi=tkLine(abs(bayX-.06)*4.5,.14,fx);
    float seam=tkLine(min(bayZ,1.-bayZ)*2.8,.045,fz);
    // Twin under-deck steel maintenance inspection gantry tracks along each carriageway (|z| ~ 5.4 & 17.5 m)
    float zAbs=abs(hkPos.z);
    float track=max(tkLine(abs(zAbs-5.4),.22,fz),tkLine(abs(zAbs-17.5),.22,fz));
    float blotch=.86+.26*hsValue(hkPos.xz*vec2(.14,.22)+4.)+.10*(hsValue(hkPos.xz*1.4)-.5);
    // Ensure shaded underside receives realistic marine sky/water bounce: dark blue-grey steel (ref: 16.jpg), never black or pale!
    vec3 seaBounce=vec3(.048,.072,.086)*blotch;
    vec3 steelCol=max(outgoingLight*1.16,seaBounce*max(.55,1.-tkNight*.75));
    steelCol*=1.-.45*rib-.22*seam;
    steelCol*=1.+.16*ribHi+.22*track;
    // Satin painted-steel marine sky/water Fresnel reflection
    steelCol+=mix(vec3(.03,.06,.08),vec3(.13,.19,.23),smoothstep(-.3,.5,r.y))*(.18+.30*fres)*hkStrength;
    outgoingLight=steelCol;
  `);

  // 7. HDPE Stay Cables (soft cylindrical satin shading so thin cables read crisp & realistic, never glowing white rods)
  for(const [matRef,key] of [[m.cable,"cable"],[m.cableStab,"cable-stab"]]){
    shade(matRef,key,`
      vec3 ray=hsRay(),r=reflect(ray,n);
      float fres=pow(1.-abs(dot(n,ray)),2.4);
      float dy=tkDeckY(hkPos.x);
      float lowGrime=(1.-smoothstep(0.5,9.0,hkPos.y-dy))*.22;
      float wrapLight=.72+.36*clamp(dot(n,normalize(vec3(.35,.85,.40)))*.5+.5,0.,1.);
      outgoingLight*=wrapLight*(.93+.10*hsValue(vec2(hkPos.x*.25,hkPos.y*.35)))*(1.-lowGrime);
      outgoingLight+=mix(vec3(.02,.04,.05),vec3(.16,.19,.21),smoothstep(-.1,.6,r.y))*(.10+.22*fres)*hkStrength;
    `);
  }

  // 8. Galvanized steel & dark structural steel via official HK_PROPS.street
  street.steel(m.rail,{tint:[.52,.55,.57],blur:.12,wave:.03,grain:.55,key:"tk-rail"});
  street.steel(m.darkMetal,{tint:[.18,.21,.24],blur:.18,wave:.04,grain:.45,key:"tk-dark"});

  // 9. Highway concrete verges & seawall concrete
  shade(m.verge,"verge",`
    float fx=max(fwidth(hkPos.x),1e-4);
    float jx=tkLine(min(fract(hkPos.x/4.0),1.-fract(hkPos.x/4.0))*4.0,.026,fx);
    float grime=hsValue(hkPos.xz*vec2(.5,2.2));
    float edgeDist=min(abs(abs(hkPos.z)-3.25),abs(abs(hkPos.z)-19.65));
    float gutter=1.-smoothstep(0.,.45,edgeDist);
    outgoingLight*=(.84+.22*grime)*(1.+near*.18*(hsValue(hkPos.xz*65.)-.5))*(1.-.38*jx);
    outgoingLight*=1.-.28*gutter*(.5+.6*grime);
  `);
  shade(m.seawall,"seawall",`
    vec2 p=abs(n.y)>.68?hkPos.xz:vec2(hkPos.x+hkPos.z*.9,hkPos.y);
    float fwp=tkFine(p);
    vec2 f=fract(p/vec2(2.6,1.8));
    float joint=max(tkLine(min(f.x,1.-f.x)*2.6,.028,fwp),tkLine(min(f.y,1.-f.y)*1.8,.028,fwp));
    float a=hsValue(p*.42),b=hsValue(p*3.2);
    outgoingLight*=(.82+.26*a+.12*(b-.5))*(1.-.38*joint*step(abs(n.y),.75));
    float tide=1.-smoothstep(.35,1.95,hkPos.y+.45*(a-.5));
    outgoingLight=mix(outgoingLight,vec3(.034,.046,.032)*lum0*(.55+.75*b),tide*.85);
  `);

  // 10. Route 3 Coarse Granular Weathered Highway Asphalt (Ref: 04.jpg, 03.jpg, 13.jpg, 01.jpg!)
  // Strong stone-chip aggregate grain, bold dark dual tyre wear tracks per lane, longitudinal paving seams & oil mottling!
  shade(m.asphalt,"deck-asphalt",`
    vec2 w=hkPos.xz;
    float fwa=max(length(fwidth(w))*.7,1e-4),nearA=1.-smoothstep(.008,.18,fwa);
    float zAbs=abs(w.y);
    float isShoulder=smoothstep(16.15,16.45,zAbs);
    float lanePhase=fract((zAbs-3.65)/4.20);
    // Bold dual dark rubber/oil tyre tracks in every lane (0.26 & 0.74 of lane width) + lighter worn center crown
    float tyreL=exp(-pow((lanePhase-.26)*5.4,2.)),tyreR=exp(-pow((lanePhase-.74)*5.4,2.));
    float tyreTrack=(tyreL+tyreR)*(1.-isShoulder);
    float laneId=floor((zAbs-3.65)/4.20);
    float laneTone=.92+.14*hsHash(vec2(laneId,7.3));
    float seamZ=tkLine(min(lanePhase,1.-lanePhase)*4.20,.038,fwa)*(1.-isShoulder);
    // Multi-scale coarse aggregate stone-chip grit & bitumen mottling (visible even from bus/pedestrian deck views!)
    float broad=.86+.24*hsValue(w*vec2(.045,.20)+2.1)+.12*(hsValue(w*vec2(.42,1.15))-.5);
    float medGrain=hsValue(w*9.5)-.5;
    float chip1=hsHash(floor(w*42.))-.5;
    float chip2=hsHash(floor(w*145.))-.5;
    float grit=1.+.18*medGrain+nearA*(.32*chip1+.26*chip2);
    // Subtle dark bitumen patch/crack lines
    float patchNoise=smoothstep(.76,.88,hsValue(w*vec2(.12,.28)+5.2));
    vec3 base=mix(vec3(.136,.134,.129),vec3(.106,.105,.102),isShoulder);
    base*=laneTone*broad*grit;
    base*=mix(1.06,.72,tyreTrack*.85);
    base*=1.-.28*seamZ-.14*patchNoise;
    // Darker kerb dust/soot strip along inner & outer verge gutters
    float gutter=1.-smoothstep(.0,.62,min(abs(zAbs-3.30),abs(zAbs-19.60)));
    base*=1.-.26*gutter;
    outgoingLight=base*lum0;
  `);

  // Helper: create close-tier detail materials with crisp procedural PBR textures (ZERO bare flat colors!)
  function makeDetailMaterials(){
    const std=(c,r=.8,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o});
    const d={
      stripe:std("#e2e2da",.86,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
      damperWhite:std("#e2e6e3",.38,{metalness:.22}),
      collarGrey:std("#a2abb2",.40,{metalness:.55}),
      postWhite:std("#dadbd5",.48,{metalness:.18}),
      cableWire:std("#b4bec4",.38,{metalness:.58}),
      tealTrim:std("#1f5a53",.54,{metalness:.30}),
      gantry:std("#9ca5ab",.42,{metalness:.48}),
      matrixBox:std("#22282d",.52,{metalness:.42}),
      matrixGreen:std("#2ee87a",.35,{emissive:"#24dc6e",emissiveIntensity:1.15}),
      lampPole:std("#bec6cb",.38,{metalness:.56}),
      lampHead:std("#fff3d6",.38,{emissive:"#ffdf9a",emissiveIntensity:.58}),
      expJoint:std("#383d41",.52,{metalness:.58}),
      pipeWhite:std("#dce1de",.40,{metalness:.26}),
      doorSteel:std("#3e454a",.58,{metalness:.45}),
      rubberBlack:std("#1d2022",.92),
      // Night emitters
      nightWarm:new T.MeshBasicMaterial({color:"#ffe8b0"}),
      nightGold:new T.MeshBasicMaterial({color:"#ffd078"}),
      nightWhite:new T.MeshBasicMaterial({color:"#f5f9ff"}),
      nightBeacon:new T.MeshBasicMaterial({color:"#ff3424"}),
      nightNavGreen:new T.MeshBasicMaterial({color:"#36f082"}),
      // Coastal granite riprap, rocky scree slope, wild dark subtropical scrub floor & marine concrete
      riprap:std("#68655e",.94),
      rockSlope:std("#54524c",.96),
      hillEarth:std("#273220",.96),
      jettyConc:std("#7a7e78",.92),
      // Upgraded multi-part viewer-only traffic materials
      cars:["#d8d9d4","#59646f","#7f8a8e","#9f4638","#37424c","#c2b37c"].map(c=>std(c,.38,{metalness:.34})),
      taxiRed:std("#b53126",.36,{metalness:.30}),
      taxiRoof:std("#d9dcd8",.42,{metalness:.24}),
      container:["#9b3b30","#2c5578","#34654b","#b47935","#c2b59c"].map(c=>std(c,.62,{metalness:.26})),
      carGlass:std("#202d36",.18,{metalness:.52}),
      tyre:std("#1d2023",.92),
      alloyRim:std("#b8c0c6",.32,{metalness:.68}),
      headlight:std("#fff6dc",.35,{emissive:"#ffeab4",emissiveIntensity:1.1}),
      taillight:std("#c92d22",.40,{emissive:"#ff2b1c",emissiveIntensity:1.2})
    };

    // Worn thermoplastic lane-marking paint
    shade(d.stripe,"road-stripe",`
      vec2 w=hkPos.xz;
      float wear=smoothstep(.65,.90,hsValue(w*6.)*.55+hsValue(w*23.)*.45);
      outgoingLight*=.88+.14*hsValue(w*2.1);
      outgoingLight=mix(outgoingLight,vec3(.16,.16,.15)*lum0,wear*.52);
    `);
    // Weathered white parapet posts & tall anti-climb barriers
    shade(d.postWhite,"post-white",`
      float dy=hkPos.y-tkDeckY(hkPos.x);
      float a=hsValue(q*vec2(3.5,2.2)+5.),b=hsValue(q*vec2(14.,5.));
      outgoingLight*=.88+.18*a+near*.10*(b-.5);
      float splash=1.-smoothstep(.0,.42,dy+.12*(a-.5));
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.62,.60,.55),splash*.55);
      float rust=smoothstep(.74,.92,b*.6+hsValue(vec2(q.x*9.,dy*.7))*.45);
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.92,.68,.46),rust*.35);
    `);
    shade(d.damperWhite,"damper-white",`
      float dy=hkPos.y-tkDeckY(hkPos.x);
      outgoingLight*=.90+.14*hsValue(q*2.2);
      outgoingLight*=mix(.74,1.,smoothstep(0.,2.4,dy));
    `);
    shade(d.tealTrim,"teal-grating",`
      vec2 p=hkPos.xz;
      float fx=max(fwidth(p.x),1e-4),fz=max(fwidth(p.y),1e-4);
      float barX=tkLine(min(fract(p.x/.18),1.-fract(p.x/.18))*.18,.04,fx);
      float barZ=tkLine(min(fract(p.y/.36),1.-fract(p.y/.36))*.36,.035,fz);
      float grid=max(barX,barZ);
      outgoingLight*=(.86+.20*hsValue(p*.8))*(.68+.42*grid);
    `);
    // Galvanized metal parts via official HK_PROPS.street
    street.steel(d.collarGrey,{tint:[.46,.49,.51],blur:.12,wave:.03,grain:.6,key:"tk-collar"});
    street.steel(d.cableWire,{tint:[.52,.55,.57],blur:.10,wave:.02,grain:.5,key:"tk-wire"});
    street.steel(d.gantry,{tint:[.46,.48,.50],blur:.14,wave:.04,grain:.45,key:"tk-gantry"});
    street.steel(d.lampPole,{tint:[.58,.60,.62],blur:.10,wave:.02,grain:.52,key:"tk-lamp"});
    street.steel(d.expJoint,{tint:[.22,.24,.26],blur:.18,wave:.03,grain:.5,key:"tk-exp"});
    street.steel(d.doorSteel,{tint:[.20,.23,.26],blur:.16,wave:.03,grain:.5,key:"tk-door"});
    street.steel(d.alloyRim,{tint:[.58,.60,.62],blur:.08,wave:.02,grain:.4,key:"tk-rim"});
    shade(d.pipeWhite,"pipe-white",`
      float a=hsValue(q*vec2(2.4,1.2)+2.);
      outgoingLight*=.88+.18*a;
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.70,.68,.64),smoothstep(.65,.92,hsValue(vec2(q.x*6.,q.y*.4)))*.32);
    `);
    shade(d.matrixBox,"matrix-box",`outgoingLight*=.86+.22*hsValue(q*4.);`);
    shade(d.rubberBlack,"rubber-fender",`outgoingLight*=.85+.22*hsValue(q*9.);`);

    // ---- High-Detail Interlocking Hong Kong Granite Riprap Boulders (Ref: 15.jpg, 08.jpg, 07.jpg, eye-near!) ----
    // True 3-axis blended triplanar multi-octave smooth fBm + screen-space micro-bump relief lighting:
    // ZERO square floor() texel blocks at 3 m, ZERO UV stretching, crisp mineral granite texture & dark wet tidal line!
    shade(d.riprap,"granite-riprap",`
      vec3 wp=hkPos,bw=tkTriW(n);
      float chunk=tkTri(wp,bw,.24,7.3);
      float big=tkTri(wp,bw,.42,1.2);
      float med=tkTri(wp,bw,1.85,5.4);
      float fine=tkTri(wp,bw,6.8,11.3);
      float micro=tkTri(wp,bw,22.0,19.7);
      float ultra=tkTri(wp,bw,58.0,31.1);
      // Organic quartz/feldspar/biotite granite crystal variation & smooth fracture veins (no square pixelation!)
      float fbm=med*.46+fine*.32+micro*.15+ultra*.07;
      float vein=1.-smoothstep(.0,.09,abs(tkTri(wp+vec3(med*.35),bw,1.3,41.2)-.5));
      // Crisp pixel-resolution screen-space micro-bump shading giving realistic 3D rough stone surface relief at 3 m!
      float hBump=fine*.48+micro*.34+ultra*.18;
      float dScale=min(1.,.14/(fw+.015));
      float bump=clamp(1.+(dFdx(hBump)*2.4-dFdy(hBump)*2.1)*dScale,.72,1.32);
      vec3 rockCol=mix(vec3(.52,.51,.48),vec3(1.12,1.06,.96),chunk*.54+big*.46);
      rockCol*=mix(.76,1.16,fbm)*bump*(1.-.22*vein);
      // Warm-cool granite mineral flecking (biotite dark flecks + quartz light glints)
      float glint=smoothstep(.68,.92,micro*.55+ultra*.45)*near;
      rockCol+=vec3(.12,.11,.09)*glint;
      // Deep crevice ambient occlusion toward boulder base & joints
      rockCol*=mix(.48,1.08,smoothstep(-.28,.76,n.y));
      // Sharp dark wet marine algae & tidal saturation line (0..1.75 m) + salt spray band
      float tide=1.-smoothstep(.35,1.80,wp.y+.45*(big-.5));
      float splash=smoothstep(1.35,2.45,wp.y)*(1.-smoothstep(2.45,3.7,wp.y));
      outgoingLight*=rockCol;
      outgoingLight=mix(outgoingLight,vec3(.024,.034,.025)*lum0*(.52+.86*med),tide*.90);
      outgoingLight*=1.+.09*splash*(.5+.5*med);
      float moss=smoothstep(2.3,3.6,wp.y)*smoothstep(.50,.85,n.y)*smoothstep(.46,.80,big*.55+med*.45);
      outgoingLight=mix(outgoingLight,vec3(.044,.064,.030)*lum0,moss*.50);
    `);

    // ---- True 3-Axis Blended Triplanar Interlocked Granite Cobble Bed & Stratified Coastal Rock-Cut (ZERO stretch or blocks!) ----
    shade(d.rockSlope,"rock-slope",`
      vec3 wp=hkPos,bw=tkTriW(n);
      float s1=tkTri(wp,bw,.26,2.1),s2=tkTri(wp,bw,1.25,7.8);
      float s3=tkTri(wp,bw,4.8,15.3),s4=tkTri(wp,bw,16.5,24.7),s5=tkTri(wp,bw,48.0,37.2);
      // Steep slopes (>30 deg) show crisp horizontal weathered Hong Kong granite rock-cut strata & fissures (fixes 154°!);
      // flatter shore skirts show cool grey-buff crushed granite cobble stone bed matching the interlocking boulders (no mud!)
      float steep=1.-smoothstep(.42,.82,n.y);
      float strata=hsValue(vec2((wp.x+wp.z)*.45+s2*1.4,wp.y*1.9+s1*1.1));
      float fissure=1.-smoothstep(.0,.085,abs(hsValue(vec2((wp.x+wp.z)*.6+s2*.9,wp.y*1.15+s1*.8))-.5));
      float cobble=s2*.42+s3*.34+s4*.16+s5*.08;
      float hBump=s3*.44+s4*.36+s5*.20;
      float bump=clamp(1.+(dFdx(hBump)*2.6-dFdy(hBump)*2.3)*min(1.,.16/(fw+.015)),.70,1.34);
      vec3 stoneBed=mix(vec3(.44,.43,.40),vec3(.96,.92,.84),s1*.42+cobble*.58)*bump;
      vec3 rockCut=mix(vec3(.36,.37,.35),vec3(.88,.84,.76),strata*.65+s2*.35)*bump*(1.-.34*fissure);
      vec3 granite=mix(stoneBed,rockCut,steep);
      outgoingLight*=granite;
      // Wet tidal rock belt at water level (0..1.85 m)
      float tide=1.-smoothstep(.25,1.85,wp.y+.45*(s1-.5));
      outgoingLight=mix(outgoingLight,vec3(.022,.032,.024)*lum0*(.52+.80*s2),tide*.92);
      // Dark coastal moss & wild scrub crevices above 3.0 m
      float veg=smoothstep(2.9,5.4,wp.y)*smoothstep(.52,.86,n.y)*smoothstep(.40,.78,s1*.55+s2*.45);
      outgoingLight=mix(outgoingLight,vec3(.032,.050,.024)*lum0*(.68+.62*s3),veg*.68);
    `);

    // ---- Wild Dark Hong Kong Coastal Scrub, Leaf Litter & Stratified Granite Hillside (True 3-Axis Blended Triplanar!) ----
    shade(d.hillEarth,"hill-earth",`
      vec3 wp=hkPos,bw=tkTriW(n);
      float macro=tkTri(wp,bw,.08,1.3),mid=tkTri(wp,bw,.45,4.7),det=tkTri(wp,bw,2.6,12.1);
      float fine=tkTri(wp,bw,11.0,21.5),ultra=tkTri(wp,bw,36.0,33.9);
      float hBump=det*.35+fine*.42+ultra*.23;
      float bump=clamp(1.+(dFdx(hBump)*2.2-dFdy(hBump)*1.9)*min(1.,.14/(fw+.015)),.76,1.26);
      vec3 earth=vec3(.082,.074,.058)*lum0*(.72+.52*mid)*bump;
      float strata=hsValue(vec2((wp.x+wp.z)*.42+mid*1.2,wp.y*1.6+macro));
      vec3 rock=vec3(.118,.116,.108)*lum0*(.62+.68*(det*.55+strata*.45))*bump;
      vec3 scrub=mix(vec3(.024,.044,.020),vec3(.048,.068,.030),macro*.55+mid*.45)*lum0*(.68+.60*det)*bump;
      float steep=1.-smoothstep(.40,.76,n.y);
      float coastalRock=1.-smoothstep(8.,28.,wp.y);
      float rockMask=clamp((steep*.78*coastalRock+steep*.42)+smoothstep(.68,.92,mid*.55+det*.45)*.30,0.,1.);
      float earthMask=smoothstep(.48,.84,tkTri(wp,bw,.24,9.2))*(1.-rockMask)*.32;
      vec3 col=mix(scrub,earth,earthMask);
      col=mix(col,rock,rockMask);
      float tide=1.-smoothstep(.2,2.1,wp.y+.5*(mid-.5));
      col=mix(col,vec3(.024,.034,.026)*lum0,tide*.90);
      outgoingLight=col;
    `);

    // ---- Concrete Marine Jetty, Service Apron & Seawall Coping ----
    shade(d.jettyConc,"jetty-conc",`
      vec2 p=abs(n.y)>.65?hkPos.xz:vec2(hkPos.x+hkPos.z*.8,hkPos.y);
      float fwp=tkFine(p);
      vec2 f=fract(p/vec2(3.5,3.5));
      float joint=max(tkLine(min(f.x,1.-f.x)*3.5,.026,fwp),tkLine(min(f.y,1.-f.y)*3.5,.026,fwp));
      float a=hsValue(p*.32),b=hsValue(p*2.4);
      outgoingLight*=(.84+.24*a+.12*(b-.5))*(1.+near*.18*(hsValue(p*52.)-.5))*(1.-.40*joint);
      float tide=1.-smoothstep(.25,1.80,hkPos.y+.35*(a-.5));
      outgoingLight=mix(outgoingLight,vec3(.032,.044,.032)*lum0,tide*.86);
    `);

    // Subtle sheen on viewer-only vehicle bodies & corrugated containers
    for(const cm of [...d.cars,d.taxiRed,d.taxiRoof]){
      shade(cm,"car-paint",`outgoingLight*=.92+.14*hsValue(q*2.2);`);
    }
    for(const cm of d.container){
      shade(cm,"container-rib",`
        float rib=abs(n.x)>.6?fract(hkPos.z/.18):fract(hkPos.x/.26);
        float doorFrame=abs(n.x)>.6?tkLine(abs(fract((hkPos.z+.01)/2.4)-.5)*2.4,.04,fw):0.;
        outgoingLight*=(.90+.14*hsValue(q*1.2))*(.86+.26*sin(rib*6.28318))*(1.-.35*doorFrame);
      `);
    }
    shade(d.carGlass,"car-glass",`
      vec3 r=reflect(hsRay(),n);
      outgoingLight+=vec3(.26,.32,.36)*smoothstep(-.1,.6,r.y)*hkStrength*.65;
    `);
    shade(d.tyre,"tyre",`outgoingLight*=.86+.22*hsValue(q*10.);`);

    return d;
  }

  return {street,night,makeDetailMaterials,DECL,HOLD,shade};
};
