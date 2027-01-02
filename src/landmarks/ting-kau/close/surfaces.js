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

  // 1. Warm Light-Grey Cast-in-Situ Concrete for the Three Smooth Elliptical Monoleg Towers
  // Ref: 2011-12-18 Ting Kau Bridge (Hong Kong).JPG, 2013-06-20 panoramio (127).jpg & 2007-04-20 Ting Kau Bridge 3.jpg!
  // Clean warm light concrete grey with crisp 4.0 m horizontal slipform pour lift joints, subtle lift-to-lift shade shift,
  // faint tie-rod dimples, and VERY FAINT localized rainwater weathering beneath deck & +42 mPD step (NO dark vertical stripes!).
  shade(m.concrete,"tower-concrete",`
    float wrapU=hkPos.x+hkPos.z*.85;
    vec2 p=abs(n.y)>.68?hkPos.xz:vec2(wrapU,hkPos.y);
    float fwp=tkFine(p);
    // Crisp horizontal slipform pour lift joints every 4.0 m & faint vertical panel seams every 2.8 m
    vec2 cell=floor(p/vec2(2.8,4.0)),f=fract(p/vec2(2.8,4.0));
    float liftId=floor(hkPos.y/4.0);
    float hLift=tkLine(min(f.y,1.-f.y)*4.0,.038,fwp);
    float vSeam=tkLine(min(f.x,1.-f.x)*2.8,.016,fwp);
    // Subtle form-tie dimples across each pour lift
    vec2 tie=(fract(p/vec2(1.4,2.0))-.5)*vec2(1.4,2.0);
    float hole=(1.-smoothstep(.022,.042+fwp,length(tie)))*min(1.,.06/(fwp+.01));
    // Warm light-grey concrete tone with gentle lift-to-lift shift & fine mineral aggregate grain
    float liftTone=.945+.100*hsHash(vec2(liftId,3.7));
    float panelTone=.975+.050*hsHash(cell+3.1);
    float blotch=.935+.120*hsValue(p*vec2(.10,.07)+1.7)+.055*(hsValue(p*vec2(.55,.35))-.5);
    float grain=1.+near*.12*(hsValue(p*52.)-.5);
    outgoingLight*=liftTone*panelTone*blotch*grain;
    outgoingLight*=1.-.30*hLift*step(abs(n.y),.72)-.06*vSeam*step(abs(n.y),.72)-.12*hole*step(abs(n.y),.72);
    // Faint crisp concrete lip highlight right below each horizontal pour lift joint
    outgoingLight*=1.+.040*smoothstep(.91,.99,f.y)*step(abs(n.y),.72);
    // Very faint localized rainwater weathering ONLY directly beneath deck soffit, +42 mPD step & cable head (zero full-shaft dark bars!)
    float dy=tkDeckY(hkPos.x)-1.75;
    float s1=hsValue(vec2(wrapU*.85,hkPos.y*.03+2.3));
    float s2=hsValue(vec2(wrapU*2.4,hkPos.y*.06+8.1));
    float wisp=smoothstep(.48,.88,s1*.65+s2*.35);
    float dDeck=dy-hkPos.y;
    float underDeck=step(0.,dDeck)*(exp(-dDeck*.25)*.20+wisp*(1.-smoothstep(0.,13.*(.6+.5*s1),dDeck))*.12);
    float dStep=42.3-hkPos.y;
    float underStep=step(0.,dStep)*(exp(-dStep*.32)*.15+wisp*(1.-smoothstep(0.,9.*(.6+.5*s1),dStep))*.09);
    float headBase=abs(hkPos.x+13.5)<40.?174.5:(hkPos.x<0.?149.2:140.8);
    float dHead=headBase-hkPos.y;
    float underHead=step(0.,dHead)*wisp*(1.-smoothstep(0.,11.,dHead))*.08;
    float rain=clamp((underDeck+underStep+underHead)*step(abs(n.y),.72),0.,.24);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.80,.79,.76),rain);
    // Subtle damp plinth base & marine waterline near sea level (0..3.4 m)
    float damp=(1.-smoothstep(0.5,3.6,hkPos.y+.7*(s1-.5)))*step(abs(n.y),.75);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.80,.80,.76),damp*.36);
    float algae=(1.-smoothstep(.15,1.35,hkPos.y+.35*(s2-.5)));
    outgoingLight=mix(outgoingLight,vec3(.075,.085,.068)*lum0,algae*.42);
    // Slightly weathered horizontal ledges & crown cap
    outgoingLight*=mix(1.,.86+.10*hsValue(hkPos.xz*.5),smoothstep(.65,.95,n.y));
  `);

  // 2. Ting Kau flared transition piers, approach viaduct concrete & Tsing Yi bearing cap
  shade(m.concretePier,"pier-concrete",`
    vec2 p=abs(n.y)>.68?hkPos.xz:vec2(hkPos.x+hkPos.z*.8,hkPos.y);
    float fwp=tkFine(p);
    vec2 cell=floor(p/vec2(2.6,3.8)),f=fract(p/vec2(2.6,3.8));
    float hLift=tkLine(min(f.y,1.-f.y)*3.8,.028,fwp);
    float vSeam=tkLine(min(f.x,1.-f.x)*2.6,.016,fwp);
    float s1=hsValue(vec2(p.x*1.1,p.y*.04+4.)),s2=hsValue(vec2(p.x*3.2,p.y*.08));
    outgoingLight*=(.95+.09*hsHash(cell+5.7))*(.93+.13*hsValue(p*.16))*(1.+near*.12*(hsValue(p*48.)-.5));
    outgoingLight*=1.-.24*hLift*step(abs(n.y),.7)-.08*vSeam*step(abs(n.y),.7);
    float capY=hkPos.x<0.?77.5:64.8;
    float dCap=capY-hkPos.y;
    float wisp=smoothstep(.45,.86,s1*.65+s2*.35);
    float underCap=step(0.,dCap)*(exp(-dCap*.22)*.20+wisp*(1.-smoothstep(0.,14.*(.6+.5*s1),dCap))*.12);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.78,.77,.74),clamp(underCap*step(abs(n.y),.72),0.,.26));
    float baseDamp=(1.-smoothstep(1.2,7.5,hkPos.y+2.*(s1-.5)));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.82,.83,.78),baseDamp*.28);
  `);

  // 3. Marine protection concrete caisson (Tsing Yi wide circular pier) & abutment cutting walls
  shade(m.concreteDark,"marine-concrete",`
    vec2 p=abs(n.y)>.68?hkPos.xz:vec2(hkPos.x+hkPos.z*.9,hkPos.y);
    float fwp=tkFine(p);
    vec2 f=fract(p/vec2(3.0,2.8));
    float joint=max(tkLine(min(f.x,1.-f.x)*3.0,.024,fwp),tkLine(min(f.y,1.-f.y)*2.8,.028,fwp));
    float a=hsValue(p*.32),b=hsValue(p*2.6),st=hsValue(vec2(p.x*1.8,p.y*.10));
    outgoingLight*=(.91+.16*a+.08*(b-.5))*(1.+near*.15*(hsValue(p*55.)-.5));
    outgoingLight*=1.-.28*joint*step(abs(n.y),.72);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.76,.76,.72),smoothstep(.52,.86,st)*.24*step(abs(n.y),.72));
    // Crisp dark wet marine algae/barnacle tidal line (0..2.1 m) + salt-crusted splash zone (2.1..3.8 m)
    float tide=1.-smoothstep(.35,2.15,hkPos.y+.45*(a-.5));
    float barn=smoothstep(.42,.74,b*.6+hsValue(p*14.)*.4)*smoothstep(.4,1.3,hkPos.y)*(1.-smoothstep(1.8,3.2,hkPos.y));
    outgoingLight=mix(outgoingLight,vec3(.045,.055,.045)*lum0*(.60+.75*b),tide*.80);
    outgoingLight=mix(outgoingLight,vec3(.28,.27,.24)*lum0,barn*.30);
    outgoingLight*=mix(1.,.86+.12*a,smoothstep(.65,.95,n.y));
  `);

  // 4. Bright Golden-Yellow Painted Structural Steel (edge I-girders, central cross-girders, corner cable-head housings)
  // Ref: 2013-06-20 panoramio (127).jpg, 16.jpg, 04.jpg, 13.jpg — crisp bright golden-yellow cross-girders & flanges
  // standing out clearly against the near-black deck underside!
  for(const [matRef,key] of [[m.yellowSteel,"yellow-steel"],[m.yellowDark,"yellow-dark"]]){
    shade(matRef,key,`
      vec3 ray=hsRay(),r=reflect(ray,n);
      float fres=pow(1.-abs(dot(n,ray)),3.0);
      float skyMix=smoothstep(-.18,.52,r.y);
      vec3 env=mix(vec3(.14,.18,.20),vec3(.92,.96,1.0),skyMix);
      float along=abs(n.z)>.55?hkPos.x:(abs(n.x)>.55?hkPos.z:hkPos.x);
      float fx=max(fwidth(along),1e-4);
      float onHead=step(132.,hkPos.y);
      float bay=fract(along/2.25);
      float vRib=tkLine(min(bay,1.-bay)*2.25,.052,fx)*(1.-onHead)*step(abs(n.y),.75);
      float vHi=tkLine(abs(bay-.04)*2.25,.042,fx)*(1.-onHead)*step(abs(n.y),.75);
      float spliceBand=tkLine(abs(fract(along/13.5)-.5)*13.5,.40,fx)*(1.-onHead)*step(abs(n.y),.75);
      float headTier=fract(hkPos.y/1.65);
      float hRib=tkLine(min(headTier,1.-headTier)*1.65,.042,fw)*onHead*step(abs(n.y),.75);
      float panelTone=.94+.12*hsHash(vec2(floor(along/13.5),floor(hkPos.y/2.)));
      float grime=hsValue(vec2(along*.85,hkPos.y*.65+2.))+hsValue(vec2(along*3.8,hkPos.y*.3))*.45;
      float drip=smoothstep(.66,1.15,grime)*step(abs(n.y),.75);
      outgoingLight*=panelTone*(.94+.12*hsValue(q*.55));
      outgoingLight*=1.-.32*vRib-.12*spliceBand-.32*hRib;
      outgoingLight*=1.+.10*vHi;
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.70,.60,.45),drip*.28);
      // Warm sunlit bounce floor on shaded/under-deck yellow cross-girders so every girder pops crisply against black soffit!
      float underMask=step(hkPos.y,90.)*(1.-onHead);
      vec3 warmMin=vec3(.26,.165,.018)*max(.25,1.-tkNight*.82);
      outgoingLight=max(outgoingLight,warmMin*underMask);
      // Crisp satin painted-steel specular bounce & Fresnel sheen
      outgoingLight=mix(outgoingLight,outgoingLight*(.76+.52*env)+env*vec3(.26,.22,.09)*(.28+.68*fres),(.26+.34*fres)*hkStrength);
      outgoingLight*=mix(1.,.90,smoothstep(.4,.95,-n.y));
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
    float streak=smoothstep(.58,.92,hsValue(vec2(q.x*3.4,q.y*.45))*.7+dirt*.4)*step(abs(n.y),.72);
    outgoingLight*=(.93+.13*dirt)*(1.-.26*splice);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.72,.71,.68),streak*.26);
    outgoingLight=mix(outgoingLight,outgoingLight*(.80+.44*env)+env*.14*(.28+.72*fres),(.24+.32*fres)*hkStrength);
    outgoingLight*=mix(1.,.82,smoothstep(.4,.95,-n.y));
  `);

  // 6. Near-Black Ribbed Composite Steel Deck Soffit (Ref: 2013-06-20 panoramio (127).jpg & 2007-04-20 Ting Kau Bridge 3.jpg!)
  // Deep near-black shaded steel underside with crisp longitudinal stringer seams, 4.5 m transverse floor-beam shadow ribs
  // & maintenance inspection tracks — NEVER a pale blue-grey flat slab, so the bright yellow central cross-girders pop!
  shade(m.tealSoffit,"teal-soffit",`
    vec3 ray=hsRay(),r=reflect(ray,n);
    float fres=pow(1.-abs(dot(n,ray)),3.2);
    float fx=max(fwidth(hkPos.x),1e-4),fz=max(fwidth(hkPos.z),1e-4);
    float bayX=fract(hkPos.x/4.5),bayZ=fract(hkPos.z/2.2);
    float rib=tkLine(min(bayX,1.-bayX)*4.5,.28,fx);
    float ribHi=tkLine(abs(bayX-.06)*4.5,.14,fx);
    float stringer=tkLine(min(bayZ,1.-bayZ)*2.2,.08,fz);
    float zAbs=abs(hkPos.z);
    float track=max(tkLine(abs(zAbs-5.6),.24,fz),tkLine(abs(zAbs-17.2),.24,fz));
    float blotch=.84+.28*hsValue(hkPos.xz*vec2(.16,.24)+4.)+.12*(hsValue(hkPos.xz*1.6)-.5);
    // Deep near-black charcoal steel underside (suppresses pale sky-blue hemisphere wash while retaining dark structural ribs!)
    vec3 baseDark=vec3(.013,.016,.020)*blotch*max(.35,1.-tkNight*.75);
    vec3 steelCol=mix(baseDark,outgoingLight*.38,.36);
    steelCol*=1.-.55*rib-.38*stringer;
    steelCol*=1.+.48*ribHi+.60*track;
    // Subtle dark-charcoal grazing sheen on inspection tracks & stringer webs (never pale blue-grey!)
    steelCol+=mix(vec3(.004,.005,.007),vec3(.028,.031,.035),smoothstep(-.3,.5,r.y))*(.14+.30*fres)*hkStrength;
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
      doorSteel:std("#6c7377",.56,{metalness:.42}),
      rubberBlack:std("#1d2022",.92),
      // Night emitters
      nightWarm:new T.MeshBasicMaterial({color:"#ffe8b0"}),
      nightGold:new T.MeshBasicMaterial({color:"#ffd078"}),
      nightWhite:new T.MeshBasicMaterial({color:"#f5f9ff"}),
      nightBeacon:new T.MeshBasicMaterial({color:"#ff3424"}),
      nightNavGreen:new T.MeshBasicMaterial({color:"#36f082"}),
      // Coastal granite riprap, rocky scree slope, coastal scrub/grass floor, faded coast skirt & marine concrete
      riprap:std("#aba395",.93),
      rockSlope:std("#8a8376",.95),
      hillEarth:std(k.onMap?"#182a2e":"#1d3017",.96),
      islandGrass:std("#4c5a2c",.95),
      shoreFade:std(k.onMap?"#13242b":"#0e2430",.96),
      jettyConc:std("#9e9b94",.91),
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

    // ---- High-Detail Small Varied Hong Kong Granite Riprap Stones (Ref: 2013-06-20 panoramio (127).jpg & 15.jpg!) ----
    // Works with per-instance stone colours (setColorAt) + crisp fractured granite micro-grain & dark crevice undersides!
    shade(d.riprap,"granite-riprap",`
      vec3 wp=hkPos,bw=tkTriW(n);
      float chunk=tkTri(wp,bw,1.35,7.3);
      float big=tkTri(wp,bw,2.80,1.2);
      float med=tkTri(wp,bw,5.8,5.4);
      float fine=tkTri(wp,bw,15.0,11.3);
      float micro=tkTri(wp,bw,34.0,19.7);
      float fbm=med*.42+fine*.36+micro*.22;
      float vein=1.-smoothstep(.0,.085,abs(tkTri(wp+vec3(med*.22),bw,2.6,41.2)-.5));
      float hBump=fine*.52+micro*.48;
      float dScale=min(1.,.15/(fw+.014));
      float bump=clamp(1.+(dFdx(hBump)*2.8-dFdy(hBump)*2.4)*dScale,.68,1.36);
      vec3 rockCol=mix(vec3(.62,.60,.56),vec3(1.18,1.13,1.04),chunk*.52+big*.48);
      rockCol*=mix(.72,1.16,fbm)*bump*(1.-.22*vein);
      float glint=smoothstep(.66,.92,micro)*near;
      rockCol+=vec3(.12,.11,.09)*glint;
      rockCol*=mix(.42,1.12,smoothstep(-.22,.72,n.y));
      // Crisp dark wet marine waterline (0..0.95 m) + bright dry granite above
      float tide=1.-smoothstep(.12,1.00,wp.y+.28*(big-.5));
      outgoingLight*=rockCol;
      outgoingLight=mix(outgoingLight,vec3(.032,.040,.034)*lum0*(.55+.80*med),tide*.86);
    `);

    // ---- True 3-Axis Blended Triplanar Packed Granite Cobble Bed & Stratified Coastal Rock-Cut ----
    // Cellular stone-packing relief + dark shadowy crevices so the slope between 3D armour stones reads as dense crushed riprap!
    shade(d.rockSlope,"rock-slope",`
      vec3 wp=hkPos,bw=tkTriW(n);
      float s1=tkTri(wp,bw,.75,2.1),s2=tkTri(wp,bw,2.6,7.8);
      float s3=tkTri(wp,bw,7.2,15.3),s4=tkTri(wp,bw,20.0,24.7),s5=tkTri(wp,bw,52.0,37.2);
      // Organic angular cobble cells (~0.45 m stone scale) with crisp dark stone-gap crevices!
      vec2 cg=wp.xz*2.15+vec2(s2,s1)*.65;
      vec2 ci=floor(cg),cf=fract(cg);
      float dMin=1.0,d2nd=1.0;vec2 bestId=ci;
      for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){
        vec2 nb=ci+vec2(float(dx),float(dy));
        vec2 pt=vec2(hsHash(nb+1.3),hsHash(nb+9.7))*.72+.14;
        float dist=length(vec2(float(dx),float(dy))+pt-cf);
        if(dist<dMin){d2nd=dMin;dMin=dist;bestId=nb;}else if(dist<d2nd){d2nd=dist;}
      }
      float crevice=1.-smoothstep(.02,.16,d2nd-dMin);
      float cellTone=mix(.60,1.22,hsHash(bestId+4.1));
      float cellWarm=hsHash(bestId+13.7);
      vec3 cellCol=mix(vec3(.78,.77,.74),vec3(1.12,1.04,.92),cellWarm)*cellTone;
      float steep=1.-smoothstep(.42,.82,n.y);
      float strata=hsValue(vec2((wp.x+wp.z)*.45+s2*1.2,wp.y*1.9+s1*1.1));
      float fissure=1.-smoothstep(.0,.085,abs(hsValue(vec2((wp.x+wp.z)*.6+s2*.8,wp.y*1.15+s1*.8))-.5));
      float cobble=s2*.38+s3*.36+s4*.18+s5*.08;
      float hBump=s3*.44+s4*.36+s5*.20-crevice*.45;
      float bump=clamp(1.+(dFdx(hBump)*2.8-dFdy(hBump)*2.4)*min(1.,.18/(fw+.015)),.65,1.38);
      vec3 stoneBed=cellCol*mix(.66,1.10,cobble)*bump*(1.-.46*crevice);
      vec3 rockCut=mix(vec3(.42,.42,.39),vec3(.92,.88,.80),strata*.65+s2*.35)*bump*(1.-.32*fissure);
      vec3 granite=mix(stoneBed,rockCut,steep);
      outgoingLight*=granite;
      float tide=1.-smoothstep(.12,1.02,wp.y+.30*(s1-.5));
      outgoingLight=mix(outgoingLight,vec3(.030,.038,.032)*lum0*(.55+.75*s2),tide*.88);
    `);

    // ---- Low Patchy Coastal Grass Top for Central Island (Ref: 2013-06-20 panoramio (127).jpg!) ----
    // Organic noisy stone-and-gravel border transition around the perimeter so zero geometric oval ring shows!
    shade(d.islandGrass,"island-grass",`
      vec3 wp=hkPos,bw=tkTriW(n);
      float macro=tkTri(wp,bw,.12,2.1),mid=tkTri(wp,bw,.65,7.3),det=tkTri(wp,bw,3.4,14.2),fine=tkTri(wp,bw,14.0,23.5);
      float hBump=det*.42+fine*.58;
      float bump=clamp(1.+(dFdx(hBump)*2.0-dFdy(hBump)*1.8)*min(1.,.14/(fw+.015)),.78,1.24);
      vec3 grassLush=vec3(.062,.088,.026)*lum0;
      vec3 grassDry=vec3(.112,.112,.054)*lum0;
      vec3 sandy=vec3(.148,.138,.112)*lum0;
      vec3 col=mix(grassLush,grassDry,smoothstep(.30,.78,macro*.58+mid*.42));
      float earthPatch=smoothstep(.54,.84,tkTri(wp,bw,.26,11.4));
      col=mix(col,sandy,earthPatch*.48);
      // Soft organic feathered cobble-gravel blend right at the island's outer rock border (superellipse radius ~0.68..0.74)
      vec2 rel=abs(vec2((wp.x+13.5)/46.0,wp.z/59.5));
      float rSE=pow(pow(rel.x,3.8)+pow(rel.y,3.8),1./3.8);
      float edgeNoise=(mid-.5)*.09+(det-.5)*.04;
      float borderMix=smoothstep(.62,.73,rSE+edgeNoise);
      vec3 gravel=mix(vec3(.135,.128,.116),vec3(.215,.202,.180),det*.6+fine*.4)*lum0;
      col=mix(col,gravel,borderMix*.88);
      col*=(.74+.48*det)*bump;
      outgoingLight=col;
    `);

    // ---- Dense Hong Kong Subtropical Hillside Forest Canopy Understorey & Coastal Rock (True 3-Axis Blended Triplanar!) ----
    // Deep, richly dappled dark-emerald/olive subtropical forest floor & canopy shadow texture (NOT bright golf-course grass!)
    // matching 11.jpg, 14.jpg, 15.jpg & 17.jpg; blends smoothly into dark harbour slate near waterline with ZERO green halo!
    shade(d.hillEarth,"hill-earth",k.onMap?`
      vec3 wp=hkPos,bw=tkTriW(n);
      float macro=tkTri(wp,bw,.06,1.3),mid=tkTri(wp,bw,.35,4.7),det=tkTri(wp,bw,2.2,12.1);
      vec3 mapLand=mix(vec3(.013,.026,.028),vec3(.024,.044,.032),macro*.6+mid*.4)*lum0*(.82+.34*det);
      outgoingLight=mapLand;
    `:`
      vec3 wp=hkPos,bw=tkTriW(n);
      float macro=tkTri(wp,bw,.045,1.3),clump=tkTri(wp,bw,.14,5.9),mid=tkTri(wp,bw,.42,4.7),det=tkTri(wp,bw,2.4,12.1);
      float fine=tkTri(wp,bw,10.0,21.5),ultra=tkTri(wp,bw,32.0,33.9);
      float hBump=clump*.30+det*.30+fine*.26+ultra*.14;
      float bump=clamp(1.+(dFdx(hBump)*2.6-dFdy(hBump)*2.2)*min(1.,.18/(fw+.015)),.72,1.32);
      // Deep shadowed subtropical broadleaf forest floor & understorey foliage pockets (dark emerald/olive, zero lawn look!)
      vec3 forestDeep=vec3(.009,.022,.009)*lum0;
      vec3 forestMid=vec3(.020,.038,.014)*lum0;
      vec3 forestSun=vec3(.032,.050,.018)*lum0;
      float canopyPatch=smoothstep(.24,.80,macro*.45+clump*.55);
      vec3 scrub=mix(forestDeep,forestMid,canopyPatch);
      scrub=mix(scrub,forestSun,smoothstep(.55,.88,clump*.55+mid*.45)*.62);
      scrub*=(.66+.64*(mid*.45+det*.55))*bump;
      vec3 earth=vec3(.036,.034,.026)*lum0*(.72+.50*mid)*bump;
      float strata=hsValue(vec2((wp.x+wp.z)*.42+mid*1.2,wp.y*1.6+macro));
      vec3 rock=vec3(.082,.082,.078)*lum0*(.62+.60*(det*.55+strata*.45))*bump;
      float steep=1.-smoothstep(.34,.68,n.y);
      float coastalRock=1.-smoothstep(4.,18.,wp.y);
      float rockMask=clamp((steep*.70*coastalRock+steep*.34)+smoothstep(.76,.94,mid*.55+det*.45)*.16,0.,1.);
      float earthMask=smoothstep(.60,.88,tkTri(wp,bw,.24,9.2))*(1.-rockMask)*.18;
      vec3 col=mix(scrub,earth,earthMask);
      col=mix(col,rock,rockMask);
      // Dark wet granite shoreline & shadowed ocean-level foot (y <= 1.2 m) so land meets sea crisply with ZERO green veil!
      float tide=1.-smoothstep(.08,1.35,wp.y+.36*(mid-.5));
      col=mix(col,vec3(.014,.024,.026)*lum0,tide*.86);
      outgoingLight=col;
    `);

    // ---- Seamless Faded Coastal Skirt Material (used with HK_PROPS.roadside().fade() on inland/rear borders ONLY!) ----
    // Matches dark harbour slate & basemap sea tone identically so ZERO translucent green veil ever floats over dark ocean!
    shade(d.shoreFade,"shore-fade",k.onMap?`
      vec3 wp=hkPos,bw=tkTriW(n);
      float macro=tkTri(wp,bw,.06,1.3),mid=tkTri(wp,bw,.35,4.7);
      outgoingLight=mix(vec3(.010,.022,.028),vec3(.016,.032,.034),macro*.6+mid*.4)*lum0;
    `:`
      vec3 wp=hkPos,bw=tkTriW(n);
      float macro=tkTri(wp,bw,.05,1.3),mid=tkTri(wp,bw,.35,4.7);
      outgoingLight=mix(vec3(.008,.024,.034),vec3(.014,.034,.042),macro*.55+mid*.45)*lum0;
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

    detailMats=d;
    return d;
  }

  let detailMats=null;
  // Delicate official HK_PROPS.weather pass layered over assembled concrete/steel/seawall surfaces (hold:0 keeps custom joints!).
  function applyWeather(root){
    if(!window.HK_PROPS?.weather) return;
    const aged=window.HK_PROPS.weather({hk,ground:0,seed:"ting-kau"});
    aged(m.concrete,"concrete",{hold:0,runs:.14,broad:.06,patch:.02,grain:.04,foot:.18,top:.24,salt:.03});
    aged(m.concretePier,"concrete",{hold:0,runs:.14,broad:.06,patch:.02,grain:.04,foot:.20,top:.24,salt:.03});
    aged(m.concreteDark,"concrete",{hold:0,runs:.18,broad:.07,patch:.02,grain:.04,foot:.26,top:.22,salt:.05});
    aged(m.seawall,"stone",{hold:0,runs:.14,broad:.07,grain:.05,foot:.28,top:.22,salt:.05});
    aged(m.yellowSteel,"paint",{hold:0,runs:.06,broad:.03,patch:0,grain:.01,foot:0,top:.12});
    aged(m.yellowDark,"paint",{hold:0,runs:.06,broad:.03,patch:0,grain:.01,foot:0,top:.12});
    aged(m.whiteSteel,"paint",{hold:0,runs:.08,broad:.03,patch:0,grain:.01,foot:0,top:.14});
    aged(m.tealSoffit,"shade");
    aged(m.asphalt,"concrete",{hold:0,runs:0,broad:.05,patch:.02,grain:.04,foot:0,top:.12,salt:0});
    aged(m.verge,"concrete",{hold:0,runs:0,broad:.05,patch:.02,grain:.04,foot:0,top:.18,salt:0});
    if(detailMats){
      aged(detailMats.jettyConc,"concrete",{hold:0,runs:0,broad:.06,patch:.02,grain:.04,foot:.24,top:.25,salt:.05});
      aged(detailMats.rockSlope,"stone",{hold:0,runs:0,broad:.05,grain:.04,foot:.18,top:.14,salt:.04});
      aged(detailMats.hillEarth,"stone",{hold:0,runs:0,broad:.05,grain:.03,foot:.08,top:.08,salt:0});
      aged(detailMats.islandGrass,"stone",{hold:0,runs:0,broad:.05,grain:.03,foot:0,top:.06,salt:0});
    }
    aged.finish(root);
  }

  return {street,night,makeDetailMaterials,applyWeather,DECL,HOLD,shade};
};
