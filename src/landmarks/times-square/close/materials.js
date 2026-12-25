// Close-tier metric GLSL surface finishes, speckled Hong Kong rose-beige granite cladding &
// coarse polished MTR pier granite, reflective curtain-wall & crystal-clear shopfront glazing
// (ZERO fake skyscraper silhouettes!), fluted turquoise Tiffany glass, metallic slatted bronze
// & silver louvers, deep navy armillary steel, mirror-silver signage, concentric-medallion piazza
// paving, and feathered dark-map street edges for Times Square (時代廣場).
// Loaded ONLY in mapExterior and viewer (never in distant "map").
window.timesSquareMaterials=(kit,R)=>{
  const {T,hk}=kit;
  const atlas=hk.atlas;
  const street=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":"viewer"});
  const night={value:0};

  const DECL=street.STREET+`
    uniform float tsNight;
    vec3 tsNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define tsN tsNormal(inverseTransformDirection(normal,viewMatrix))
    // True 2D metric surface coordinates for any vertical or horizontal facade face (zero UV stretch!).
    vec2 tsFace(vec3 p,vec3 n){
      if(abs(n.y)>.68)return p.xz;
      vec2 tang=normalize(vec2(n.z,-n.x)+vec2(1e-5,0.));
      return vec2(dot(p.xz,tang),p.y);
    }
    float tsFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    // Signed distance inside the lot+street apron polygon for smooth dark-map perimeter fade.
    // Returns 1 inside the lot/inner street, fading smoothly to 0 along outer street edges.
    float tsEdge(vec3 p){
      float eN=1.-smoothstep(${atlas?"35.6,39.4":"36.4,39.4"},p.z);
      float eS=smoothstep(${atlas?"-40.0,-36.0":"-40.0,-36.6"},p.z);
      // Matheson St outer edge (-X): [-56.5,-40.0] -> [-96.5,14.8] (inward normal +0.799, +0.602)
      float dMat=(p.x+56.5)*.799+(p.z+40.0)*.602;
      float eE=smoothstep(${atlas?"0.0,4.8":"0.0,3.8"},dMat);
      // NE corner curve cap
      float eNE=smoothstep(${atlas?"-97.5,-91.8":"-97.5,-92.6"},p.x);
      // Canal Rd East outer edge (+X): [74.5,34.0] -> [91.0,-21.0] (inward normal -0.958, -0.287)
      float dCan=(74.5-p.x)*.958+(34.0-p.z)*.287;
      float eW=smoothstep(${atlas?"0.0,5.2":"0.0,4.0"},dCan);
      float eSE=1.-smoothstep(${atlas?"84.2,91.0":"84.8,91.0"},p.x);
      return eN*eS*eE*eNE*eW*eSE;
    }
  `;

  const uniforms=()=>({...street.uniforms(),tsNight:night});
  // Keep warm rose-granite colour true in shadow so blue sky ambient light does not wash walls grey.
  const HOLD=`float lum0=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);`;
  const shade=(mat,key,body,extra="")=>hk.shader(mat,"ts-"+key,body,uniforms(),DECL+extra);

  // ---------------------------------------------------------------------------
  // 1. SIGNATURE SPECKLED HONG KONG ROSE-BEIGE GRANITE CLADDING
  //    Fine crystalline granite mineral speckle visible at medium AND close range,
  //    subtle satin polish sheen, alternating horizontal bands, softer authentic joints!
  //    Matched to 2026-08-22 (01.jpg), 2026-05-02 (03/04/05/07.jpg), 2021-07 (15.jpg), 2014 (18.jpg).
  // ---------------------------------------------------------------------------
  const GRANITE=(bandStrength,pw,ph,warmShift,polish)=>`
    vec3 n=tsN, ray=hsRay();
    vec2 q=tsFace(hkPos,n);
    float fw=tsFine(q), near=1.-smoothstep(.003,.042,fw), mid=1.-smoothstep(.05,.34,fw);
    bool flat0=abs(n.y)>.68;
    vec2 sz=flat0?vec2(1.20,1.20):vec2(${pw.toFixed(2)},${ph.toFixed(2)});
    vec2 g=q/sz, id=floor(g), r=min(fract(g),1.-fract(g))*sz;
    float h1=hsHash(id+floor(n.xz*4.)*13.), h2=hsHash(id+vec2(17.3,41.7));

    // Alternating horizontal architectural stone courses (warm dusty rose vs pale warm buff)
    float course=floor(hkPos.y/${ph.toFixed(2)});
    float bandCycle=mod(course,4.);
    float isPale=step(2.0,bandCycle);
    vec3 bandTint=flat0?vec3(.96):mix(vec3(.94,.90,.89),vec3(1.06,1.04,1.02),isPale*${bandStrength.toFixed(2)}+(1.-${bandStrength.toFixed(2)})*.5);

    // Individual granite slab tonal + warm/cool mineral variation
    vec3 slabTone=bandTint*(.92+.15*h1)*mix(vec3(1.025,.985,.965),vec3(.975,1.005,1.025),h2)*vec3(${warmShift});

    // Authentic softer architectural ashlar reveals (subtle stone joints, NOT heavy black grid lines!)
    float jV=(1.-smoothstep(.002,.007+fw*.85,r.x))*min(1.,.013/(fw+.003));
    float jH=(1.-smoothstep(.003,.009+fw*.90,r.y))*min(1.,.017/(fw+.003));
    float bandGroove=flat0?0.:(1.-smoothstep(.006,.018+fw*1.0,abs(fract(hkPos.y/${(ph*2).toFixed(2)}+.5)-.5)*${(ph*2).toFixed(2)}))*min(1.,.028/(fw+.004));
    slabTone*=1.-(.19*jV+.23*jH+.18*bandGroove)*mid;

    // Multi-frequency crystalline granite mineral grain (biotite dark flecks + quartz light specks + feldspar mottle!)
    float coarseGrain=(hsValue(q*14.)-.5)*.10+(hsValue(q*42.+3.1)-.5)*.11;
    float fineSpeck=(hsHash(floor(q*140.))-.5)*.18+(hsHash(floor(q*290.)+19.)-.5)*.14;
    float darkMica=-.14*step(.90,hsHash(floor(q*115.)+7.));
    float lightQuartz=.11*step(.91,hsHash(floor(q*125.)+23.));
    slabTone*=1.+mid*coarseGrain+near*(fineSpeck+darkMica+lightQuartz);

    // Subtle HK rainwater weathering streaks below parapets & street base splash
    float s1=hsValue(vec2(q.x*3.7,hkPos.y*.06+2.)), s2=hsValue(vec2(q.x*11.5,hkPos.y*.18+5.));
    float streak=smoothstep(.56,.86,s1*.65+s2*.35)*step(abs(n.y),.6);
    float underTop=smoothstep(38.,41.6,hkPos.y)*step(hkPos.y,42.0)+smoothstep(50.,53.6,hkPos.y)*step(hkPos.y,54.0);
    slabTone=mix(slabTone,slabTone*vec3(.82,.80,.78),clamp(streak*(.11+.26*underTop),0.,.42));
    slabTone*=1.-.13*(1.-smoothstep(0.,0.95,hkPos.y))*(.5+.5*s1);
    if(flat0&&n.y>0.)slabTone*=vec3(.86,.85,.83)*(.90+.18*hsValue(q*1.1));

    ${HOLD}
    outgoingLight*=slabTone;
    // Soft satin polished granite sky sheen (refs/04.jpg & 05.jpg!)
    vec3 refl=hsSoft(hkPos,reflect(ray,n),.18);
    float fres=(.03+.18*pow(1.-abs(dot(n,ray)),3.2))*${polish.toFixed(2)};
    outgoingLight=mix(outgoingLight,refl*vec3(.96,.90,.87)*hkStrength,fres*(1.-.65*tsNight));
    if(tsNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.30,.24,.18)*smoothstep(24.,0.,hkPos.y)*.26;
  `;

  shade(R.graniteMain,"granite-main",GRANITE(0.80,1.56,0.92,"1.00,1.00,1.00",0.70));
  shade(R.graniteMid,"granite-mid",GRANITE(0.60,1.56,0.92,"0.98,0.96,0.95",0.65));
  shade(R.graniteLight,"granite-light",GRANITE(0.30,1.32,0.85,"1.02,1.01,0.99",0.75));
  shade(R.champagneStone,"champagne-stone",GRANITE(0.20,1.45,0.92,"1.02,1.00,0.96",0.80));
  if(R.creamPlinth) shade(R.creamPlinth,"cream-plinth",GRANITE(0.16,1.45,0.90,"1.03,1.02,0.98",0.85));

  // ---------------------------------------------------------------------------
  // 2. COARSE-GRAINED POLISHED GREY-BROWN GRANITE (MTR Exit A Pier, refs/19.jpg!)
  //    Prominent salt-and-pepper mineral crystals, deep recessed horizontal courses & glossy sheen
  // ---------------------------------------------------------------------------
  if(R.mtrGranite){
    shade(R.mtrGranite,"mtr-granite",`
      vec3 n=tsN, ray=hsRay();
      vec2 q=tsFace(hkPos,n);
      float fw=tsFine(q), near=1.-smoothstep(.003,.045,fw), mid=1.-smoothstep(.04,.28,fw);
      // Deep horizontal recessed shadow courses every 0.78 m (19.jpg!)
      float courseY=abs(fract(hkPos.y/.78+.5)-.5)*.78;
      float jH=(1.-smoothstep(.005,.016+fw,courseY))*min(1.,.028/(fw+.003));
      float jV=(1.-smoothstep(.003,.009+fw,abs(fract(q.x/1.55+.5)-.5)*1.55))*min(1.,.016/(fw+.003));
      // Coarse salt-and-pepper granite crystals (dark biotite, warm grey feldspar, bright quartz flecks!)
      float c1=hsHash(floor(q*68.)), c2=hsHash(floor(q*145.)+13.), c3=hsHash(floor(q*270.)+41.);
      float mineral=mix(.64,1.32,c1*.45+c2*.35+c3*.20);
      float blackFleck=1.-.42*step(.82,hsHash(floor(q*85.)+7.));
      float whiteQuartz=1.+.26*step(.86,hsHash(floor(q*92.)+29.));
      float grain=mix(1.,mineral*blackFleck*whiteQuartz,.38+.58*near);
      vec3 baseTone=vec3(.96,.93,.90)*grain*(.93+.12*hsValue(q*3.2))*(1.-(.52*jH+.24*jV)*mid);
      ${HOLD}
      outgoingLight*=baseTone;
      vec3 refl=hsSoft(hkPos,reflect(ray,n),.07);
      float fres=.12+.48*pow(1.-abs(dot(n,ray)),3.0);
      outgoingLight=mix(outgoingLight,refl*vec3(.88,.86,.84)*hkStrength,fres*(1.-.6*tsNight));
      if(tsNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.45,.40,.34)*.24;
    `);
  }

  // ---------------------------------------------------------------------------
  // 3. POLISHED GLOSSY ENTRANCE COLUMN GRANITE (refs/04.jpg & 06.jpg!)
  //    Speckled rose-brown granite drums with rich glossy vertical sky/piazza reflections
  // ---------------------------------------------------------------------------
  if(R.colGranite){
    shade(R.colGranite,"col-granite",`
      vec3 n=tsN, ray=hsRay();
      vec2 cq=vec2(atan(n.x,n.z)*1.18,hkPos.y);
      float fw=tsFine(cq), near=1.-smoothstep(.003,.038,fw);
      float drum=abs(fract(hkPos.y/1.42+.5)-.5)*1.42;
      float seam=(1.-smoothstep(.003,.009+fw,drum))*min(1.,.014/(fw+.003));
      float speck=(hsHash(floor(cq*95.))-.5)*.22+(hsHash(floor(cq*210.)+11.)-.5)*.16;
      float mottle=.92+.14*hsValue(cq*6.5);
      vec3 refl=hsSoft(hkPos,reflect(ray,n),.07);
      float fres=.14+.56*pow(1.-abs(dot(n,ray)),2.8);
      ${HOLD}
      outgoingLight*=(1.-.26*seam+near*speck)*mottle*(.95+.08*hsValue(vec2(floor(hkPos.y/1.42),3.)));
      outgoingLight=mix(outgoingLight,refl*vec3(.94,.86,.82)*hkStrength,fres*(1.-.65*tsNight));
      if(tsNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.55,.42,.26)*.32;
    `);
  }

  // ---------------------------------------------------------------------------
  // 4. POLISHED SPECKLED CHARCOAL-GREY GRANITE (Matheson St side entrance, refs/17.jpg!)
  //    Prominent coarse light-grey & dark-charcoal crystalline mineral flecks, crisp ashlar stone joints & glossy neutral sky sheen
  // ---------------------------------------------------------------------------
  shade(R.graniteDark,"granite-dark",`
    vec3 n=tsN, ray=hsRay();
    vec2 q=tsFace(hkPos,n);
    float fw=tsFine(q), near=1.-smoothstep(.003,.055,fw), mid=1.-smoothstep(.04,.30,fw);
    vec2 sz=vec2(1.18,.86);
    vec2 g=q/sz, id=floor(g), r=min(fract(g),1.-fract(g))*sz;
    float jV=(1.-smoothstep(.003,.009+fw,r.x))*min(1.,.018/(fw+.003));
    float jH=(1.-smoothstep(.004,.011+fw,r.y))*min(1.,.022/(fw+.003));
    float sp1=hsHash(floor(q*62.)), sp2=hsHash(floor(q*135.)+9.), sp3=hsHash(floor(q*240.)+27.);
    float fleck=mix(.68,1.38,sp1*.45+sp2*.35+sp3*.20);
    float darkBiotite=1.-.36*step(.83,hsHash(floor(q*78.)+5.));
    float silverQuartz=1.+.34*step(.84,hsHash(floor(q*88.)+31.));
    float grain=mix(1.,fleck*darkBiotite*silverQuartz,.45+.52*near);
    vec3 refl=hsSoft(hkPos,reflect(ray,n),.045);
    float fres=.14+.56*pow(1.-abs(dot(n,ray)),2.6);
    ${HOLD}
    outgoingLight*=(.92+.14*hsHash(id))*grain*(1.-(.36*jV+.44*jH)*mid);
    outgoingLight=mix(outgoingLight,refl*vec3(.88,.89,.90)*hkStrength,fres*(1.-.55*tsNight));
    if(tsNight>.5)outgoingLight+=vec3(.16,.16,.16);
  `);

  // ---------------------------------------------------------------------------
  // 5. FINE METALLIC HORIZONTAL LOUVER GRILLES (WARM ANODIZED BRONZE & SILVER — ZERO DEAD BLACK!)
  //    Matches 03/04/05/07/15/16/18.jpg warm bronze-gold/grey slatted metallic louvers with crisp sunlit blades
  // ---------------------------------------------------------------------------
  const LOUVER=(bladeLo,bladeHi,avgMult,reflTint,warmTint)=>`
    vec3 n=tsN, ray=hsRay();
    vec2 q=tsFace(hkPos,n);
    float pitch=.15;
    float slat=fract(hkPos.y/pitch), fw=max(fwidth(hkPos.y/pitch),1e-4);
    float crisp=1.-smoothstep(.35,1.15,fw);
    // Crisp angled metallic louver blade: sunlit warm metallic lip + shaded recess trough (reads rich dark-bronze at distance!)
    float blade=mix(${bladeLo.toFixed(2)},${bladeHi.toFixed(2)},smoothstep(.18,.62,slat)*smoothstep(.96,.72,slat));
    float slatTone=mix(${avgMult.toFixed(2)},blade,crisp);
    // Fine vertical frame mullions every 1.45 m
    float bay=1.-.26*(1.-smoothstep(.015,.045,abs(fract(q.x/1.45)-.5)*1.45))*step(fw,.55);
    vec3 refl=hsSoft(hkPos,reflect(ray,n),.14);
    float fres=.10+.34*pow(1.-abs(dot(n,ray)),2.8);
    ${HOLD}
    outgoingLight*=vec3(${warmTint})*slatTone*bay*(.94+.12*hsValue(q*.7));
    outgoingLight=mix(outgoingLight,refl*vec3(${reflTint})*hkStrength,fres*(.42+.58*smoothstep(.30,.72,slat)*crisp)*(1.-.65*tsNight));
  `;
  shade(R.louverDark,"louver-bronze",LOUVER(0.34,1.38,0.58,"0.84,0.72,0.56","0.90,0.76,0.64"));
  if(R.louverSilver) shade(R.louverSilver,"louver-silver",LOUVER(0.68,1.65,1.12,"0.92,0.94,0.96","1.00,1.01,1.02"));

  // ---------------------------------------------------------------------------
  // 6. HIGH-GLOSS REFLECTIVE ARCHITECTURAL CURTAIN WALLS & CRYSTAL-CLEAR SHOP GLASS
  //    (ZERO baked fake skyscraper silhouettes on shopfronts! True sky/street Fresnel depth!)
  // ---------------------------------------------------------------------------
  const CURTAIN_GLASS=(tintRgb,mullW,mullH,gridDark)=>`
    vec3 n=tsN, ray=hsRay();
    vec2 q=tsFace(hkPos,n);
    float fw=tsFine(q), mid=1.-smoothstep(.04,.35,fw);
    vec2 sz=vec2(${mullW.toFixed(2)},${mullH.toFixed(2)});
    vec2 g=q/sz, id=floor(g), r=min(fract(g),1.-fract(g))*sz;
    float mV=(1.-smoothstep(.014,.034+fw,r.x))*min(1.,.042/(fw+.006));
    float mH=(1.-smoothstep(.016,.038+fw,r.y))*min(1.,.048/(fw+.006));
    float mull=max(mV,mH)*mid;
    // Crisp pane-to-pane glass waviness + sharp sky/horizon reflection contrast (01/03/04.jpg!)
    vec3 nw=normalize(n+.024*(vec3(hsHash(id),hsHash(id+7.3),hsHash(id+19.1))-.5));
    vec3 rDir=reflect(ray,nw);
    vec3 refl=hsSoft(hkPos,rDir,.022);
    float skyBand=smoothstep(-.05,.38,rDir.y);
    vec3 crispSky=mix(refl*vec3(.64,.78,.88),refl*vec3(.96,1.02,1.06),skyBand);
    float fres=.30+.64*pow(1.-abs(dot(nw,ray)),2.2);
    float interiorDepth=.12+.14*smoothstep(.25,.75,fract(hkPos.y/3.35))*(.7+.3*hsHash(id+3.));
    vec3 bodyCol=vec3(${tintRgb})*interiorDepth;
    outgoingLight=mix(bodyCol,crispSky*hkStrength,fres*(1.-.55*tsNight));
    outgoingLight=mix(outgoingLight,vec3(${gridDark}),mull*.88);
    if(tsNight>.5)outgoingLight+=vec3(.42,.36,.26)*(.16+.28*step(.64,hsHash(id+11.)));
  `;
  if(R.atriumGlass) shade(R.atriumGlass,"atrium-curtain",CURTAIN_GLASS("0.08,0.20,0.26",1.62,2.10,"0.12,0.14,0.16"));
  if(R.towerGlass)  shade(R.towerGlass, "tower-curtain", CURTAIN_GLASS("0.10,0.24,0.34",1.55,1.65,"0.16,0.18,0.21"));

  // Semi-transparent high-gloss main entrance colonnade curtain wall (04/06.jpg!):
  // Deep dark mirror-gloss architectural glass with sharp sky/street reflections while letting warm atrium glow shine through!
  if(R.arcadeGlass){
    shade(R.arcadeGlass,"arcade-curtain",`
      vec3 n=tsN, ray=hsRay();
      vec2 q=tsFace(hkPos,n);
      float fw=tsFine(q), mid=1.-smoothstep(.04,.30,fw);
      vec2 sz=vec2(2.30,1.72);
      vec2 g=q/sz, id=floor(g), r=min(fract(g),1.-fract(g))*sz;
      float mV=(1.-smoothstep(.016,.036+fw,r.x))*min(1.,.045/(fw+.006));
      float mH=(1.-smoothstep(.016,.038+fw,r.y))*min(1.,.048/(fw+.006));
      float mull=max(mV,mH)*mid;
      vec3 nw=normalize(n+.022*(vec3(hsHash(id),hsHash(id+5.1),hsHash(id+13.7))-.5));
      vec3 rDir=reflect(ray,nw);
      vec3 refl=hsSoft(hkPos,rDir,.020);
      float skyGlint=smoothstep(-.05,.35,rDir.y);
      float fres=.28+.62*pow(1.-abs(dot(nw,ray)),2.2);
      vec3 darkBody=vec3(.04,.10,.11)*(.82+.36*hsHash(id+2.));
      vec3 skyCol=mix(refl*vec3(.65,.80,.84),refl*vec3(.96,1.04,1.06),skyGlint);
      vec3 glassCol=mix(darkBody,skyCol*hkStrength,fres*(1.-.55*tsNight));
      outgoingLight=mix(glassCol,vec3(.09,.08,.08),mull*.94);
      diffuseColor.a=clamp(.36+fres*.42+mull*.62,.34,.95);
    `);
  }

  // Crystal-clear glossy ground-floor shopfront & escalator balustrade glass (crisp sky/street reflections, ZERO fake skyscrapers!)
  if(R.shopGlass){
    shade(R.shopGlass,"clear-shop-glass",`
      vec3 n=tsN, ray=hsRay();
      vec2 q=tsFace(hkPos,n);
      vec2 id=floor(q/vec2(1.85,2.60));
      vec3 nw=normalize(n+.014*(vec3(hsHash(id),hsHash(id+4.1),hsHash(id+11.3))-.5));
      vec3 rDir=reflect(ray,nw);
      vec3 refl=hsSoft(hkPos,rDir,.020);
      float fres=.12+.58*pow(1.-abs(dot(nw,ray)),2.5);
      // Crisp subtle diagonal glass sky sheen so storefront glazing reads immediately as polished architectural glass!
      float sheen=.12*smoothstep(.55,.95,sin(q.x*1.1+q.y*.65));
      vec3 skyRefl=refl*vec3(.92,.97,1.02)*hkStrength+vec3(sheen);
      outgoingLight=mix(vec3(.06,.08,.10),skyRefl,clamp(fres+.14,0.,1.)*(1.-.5*tsNight));
      diffuseColor.a=clamp(.16+fres*.48,.15,.64);
    `);
  }
  if(R.balustradeGlass){
    shade(R.balustradeGlass,"balustrade-glass",`
      vec3 n=tsN, ray=hsRay();
      vec3 refl=hsSoft(hkPos,reflect(ray,n),.035);
      float fres=.08+.46*pow(1.-abs(dot(n,ray)),3.0);
      outgoingLight=mix(vec3(.24,.36,.34),refl*vec3(.90,.98,.96)*hkStrength,fres);
      diffuseColor.a=clamp(.18+fres*.46,.16,.58);
    `);
  }
  // Pale silver-grey frosted horizontal architectural glass bands above Giant LED wall (04/07.jpg!)
  if(R.frostedGlass){
    shade(R.frostedGlass,"frosted-band-glass",`
      vec3 n=tsN, ray=hsRay();
      vec2 q=tsFace(hkPos,n);
      float fw=tsFine(q), mid=1.-smoothstep(.04,.28,fw);
      vec2 g=q/vec2(1.50,1.22), id=floor(g), r=min(fract(g),1.-fract(g))*vec2(1.50,1.22);
      float seam=(1.-smoothstep(.008,.020+fw,min(r.x,r.y)))*min(1.,.025/(fw+.004));
      vec3 refl=hsSoft(hkPos,reflect(ray,n),.12);
      float fres=.18+.44*pow(1.-abs(dot(n,ray)),2.6);
      vec3 baseC=vec3(.68,.71,.73)*(.94+.10*hsHash(id));
      outgoingLight=mix(baseC*max(dot(outgoingLight,vec3(.33)),.55),refl*vec3(.88,.92,.95)*hkStrength,fres*(1.-.55*tsNight));
      outgoingLight*=1.-.32*seam*mid;
    `);
  }

  // ---------------------------------------------------------------------------
  // 7. PALE ROOF MEMBRANE & METALLIC FINISHES (HK_PROPS.street.steel!)
  // ---------------------------------------------------------------------------
  shade(R.roofLight,"roof-light",`
    vec2 q=hkPos.xz;
    float fw=tsFine(q);
    vec2 g=q/3.6, r=min(fract(g),1.-fract(g))*3.6;
    float seam=(1.-smoothstep(.01,.035+fw,min(r.x,r.y)))*min(1.,.05/(fw+.01));
    float dirty=hsValue(q*.18)*.5+hsValue(q*.7+4.)*.35+hsValue(q*2.4)*.15;
    outgoingLight*=(.82+.28*dirty)*(1.-.22*seam);
  `);

  // Deep glossy navy-blue interlocking armillary sculpture (refs/01,03,12.jpg — NOT bright neon blue!)
  if(R.sculptureBlue){
    street.steel(R.sculptureBlue,{
      tint:[0.06,0.16,0.34],blur:0.045,wave:0.015,grain:0.18,key:"ts-navy-ring",
      body:`mir=mix(mir,vec3(.04,.11,.28),.48);`
    });
  }
  if(R.chromeTrim){
    street.steel(R.chromeTrim,{tint:[0.82,0.83,0.84],blur:0.025,wave:0.01,grain:0.08,key:"ts-chrome"});
  }
  if(R.steelMat){
    street.steel(R.steelMat,{tint:[0.62,0.64,0.66],blur:0.09,wave:0.02,grain:0.48,key:"ts-steel"});
  }
  if(R.silverSign){
    street.steel(R.silverSign,{tint:[0.88,0.86,0.82],blur:0.026,wave:0.008,grain:0.12,key:"ts-silver-sign"});
  }
  if(R.tiffanySilver){
    // High-contrast bright mirror-polished silver for 3D TIFFANY & CO. lettering so it pops crisply on turquoise glass (05/14.jpg!)
    shade(R.tiffanySilver,"tiffany-silver",`
      vec3 n=tsN, ray=hsRay();
      vec3 refl=hsSoft(hkPos,reflect(ray,n),.025);
      float ndl=clamp(dot(n,normalize(vec3(.40,.65,.62))),0.,1.);
      float fres=.24+.64*pow(1.-abs(dot(n,ray)),2.4);
      vec3 baseSil=vec3(.92,.95,.96)*(.68+.46*ndl);
      vec3 specSil=refl*vec3(1.00,1.02,1.04)*hkStrength;
      outgoingLight=mix(baseSil,specSil,fres*(1.-.45*tsNight));
      if(tsNight>.5)outgoingLight+=vec3(.78,.84,.86)*.45;
    `);
  }
  if(R.bronzeGold){
    // Rich warm sculpted antique golden-bronze with crisp light/shadow bevel contrast (04/06/07.jpg!)
    shade(R.bronzeGold,"bronze-gold-relief",`
      vec3 n=tsN, ray=hsRay();
      vec3 refl=hsSoft(hkPos,reflect(ray,n),.12);
      float ndl=clamp(dot(n,normalize(vec3(-.35,.65,.68))),0.,1.);
      float fres=.14+.48*pow(1.-abs(dot(n,ray)),2.6);
      vec3 baseGold=vec3(.88,.64,.24)*(.48+.78*ndl);
      vec3 specGold=refl*vec3(1.00,.82,.42)*hkStrength;
      outgoingLight=mix(baseGold,specGold,fres*(1.-.50*tsNight));
      if(tsNight>.5)outgoingLight+=vec3(.78,.56,.22)*.42;
    `);
  }
  if(R.antiqueBronze){
    street.steel(R.antiqueBronze,{tint:[0.36,0.30,0.25],blur:0.10,wave:0.015,grain:0.35,key:"ts-antique-bronze"});
  }

  // ---------------------------------------------------------------------------
  // 8. OPEN PIAZZA WARM ROSY-BROWN CONCENTRIC-MEDALLION GRANITE PAVING & 2D STEP GRANITE
  // ---------------------------------------------------------------------------
  shade(R.piazzaStone,"piazza-paving",`
    vec3 n=tsN;
    vec2 q=tsFace(hkPos,n);
    float fw=tsFine(q), near=1.-smoothstep(.003,.028,fw), mid=1.-smoothstep(.05,.28,fw);
    vec2 sg=q/.90, sid=floor(sg), sr=min(fract(sg),1.-fract(sg))*.90;
    float grout=(1.-smoothstep(.003,.008+fw,min(sr.x,sr.y)))*min(1.,.015/(fw+.003));
    float tone=.92+.14*hsHash(sid)+near*.16*(hsHash(floor(q*145.))-.5);
    // Concentric cobble-ring medallions ONLY on horizontal deck top (abs(n.y)>.68) — zero vertical side stretch!
    float inPiazza=step(.68,abs(n.y))*step(-78.,q.x)*step(q.x,-3.)*step(-12.0,q.y)*step(q.y,29.8);
    if(inPiazza>.5){
      vec2 cell=q/4.10;
      vec2 loc=(fract(cell)-.5)*4.10;
      float rad=length(loc);
      if(rad<1.58){
        float ringId=floor(rad/.24);
        float ringF=abs(fract(rad/.24)-.5)*.24;
        float ang=atan(loc.y,loc.x);
        float nSeg=max(6.,floor(6.2832*(ringId+.5)*.24/.22));
        float angF=abs(fract((ang/6.2832+.5)*nSeg)-.5)*(6.2832*max(rad,.15)/nSeg);
        float cGrout=(1.-smoothstep(.004,.011+fw,min(ringF,angF)))*min(1.,.020/(fw+.004));
        float isLightBand=step(.5,mod(ringId,2.));
        float medTone=mix(.94,1.10,isLightBand)*(.94+.12*hsHash(vec2(ringId,floor((ang/6.2832+.5)*nSeg))));
        tone=mix(tone,medTone*(1.-.38*cGrout*mid),smoothstep(1.58,1.50,rad));
      }
    }
    tone*=.95+.10*hsValue(q*.35);
    tone*=1.-.25*grout*mid;
    ${HOLD}
    outgoingLight*=tone;
    if(tsNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.78,.60,.36)*.22;
  `);

  // True 2D metric flamed granite for steps, kerbs & planter risers (ZERO vertical UV stretching!)
  shade(R.stepGranite,"step-granite",`
    vec3 n=tsN;
    vec2 q=tsFace(hkPos,n);
    float fw=tsFine(q), near=1.-smoothstep(.003,.032,fw), mid=1.-smoothstep(.04,.24,fw);
    vec2 sz=vec2(1.15,.52);
    vec2 g=q/sz, id=floor(g), r=min(fract(g),1.-fract(g))*sz;
    float j=(1.-smoothstep(.003,.009+fw,min(r.x,r.y)))*min(1.,.015/(fw+.003));
    float speck=(hsHash(floor(q*145.))-.5)*.20+(hsValue(q*24.)-.5)*.10;
    ${HOLD}
    outgoingLight*=(.92+.13*hsHash(id)+near*speck)*(1.-.28*j*mid);
    if(tsNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.55,.42,.26)*.18;
  `);

  // ---------------------------------------------------------------------------
  // 9. FEATHERED DARK-MAP PERIMETER STREETS & INTERLOCKING BRICK SIDEWALKS
  // ---------------------------------------------------------------------------
  const DUSK=atlas?`
    float edge0=tsEdge(hkPos);
    outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,smoothstep(.02,.68,edge0));
    diffuseColor.a=edge0;
  `:`
    float edge0=tsEdge(hkPos);
    diffuseColor.a=smoothstep(.0,.58,edge0);
  `;
  const fadeRoad=(m,key,body)=>{
    m.transparent=true;
    m.depthWrite=false;
    m.userData.quiet="studio_only_road_extension";
    shade(m,key,body+DUSK);
  };

  fadeRoad(R.sidewalkMat,"brick-sidewalk",`
    vec2 q=hkPos.xz;
    float fw=tsFine(q), near=1.-smoothstep(.003,.022,fw), mid=1.-smoothstep(.03,.16,fw);
    vec2 bs=vec2(.22,.11);
    vec2 bg=q/bs; bg.x+=mod(floor(bg.y),2.)*.5;
    vec2 bid=floor(bg), br=min(fract(bg),1.-fract(bg))*bs;
    float h=hsHash(bid);
    vec3 brickCol=mix(vec3(.46,.34,.30),vec3(.58,.42,.36),h);
    if(hsHash(bid+31.)>.78)brickCol=mix(brickCol,vec3(.38,.36,.35),.55);
    float bGrout=(1.-smoothstep(.003,.007+fw,min(br.x,br.y)))*min(1.,.014/(fw+.003));
    brickCol*=(1.-.42*bGrout*mid)*(.88+.22*hsValue(q*.55));
    brickCol*=1.+near*.16*(hsHash(floor(q*180.))-.5);
    brickCol*=1.-.18*smoothstep(.68,.88,hsValue(q*1.6+4.));
    float l=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=brickCol*l*.92;
    if(tsNight>.5)outgoingLight+=brickCol*vec3(.80,.62,.40)*.24;
  `);

  fadeRoad(R.redRoadMat,"red-road",`
    vec2 q=hkPos.xz;
    float fw=tsFine(q), near=1.-smoothstep(.003,.02,fw);
    float n1=hsValue(q*.45), n2=hsValue(q*2.1+5.), grit=hsHash(floor(q*160.));
    vec3 c=vec3(.36,.195,.185)*(.82+.28*n1+.12*n2);
    float tr=exp(-pow(q.y-35.2,2.)*3.5)+exp(-pow(q.y-36.9,2.)*3.5);
    c*=1.-.16*tr;
    c*=1.-.28*exp(-max(q.y-33.4,0.)*3.8);
    c*=1.+near*.22*(grit-.5);
    float l=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*l*.95;
    if(tsNight>.5)outgoingLight+=c*vec3(.75,.55,.38)*.26;
  `);

  fadeRoad(R.asphaltMat,"dark-asphalt",`
    vec2 q=hkPos.xz;
    float fw=tsFine(q), near=1.-smoothstep(.003,.02,fw);
    float n1=hsValue(q*.35), n2=hsValue(q*1.9+9.), grit=hsHash(floor(q*150.));
    vec3 c=vec3(.135,.140,.148)*(.78+.34*n1+.14*n2);
    float crack=abs(hsValue(q*vec2(.9,1.1)+hsValue(q*2.7)*.3)-.5);
    c*=1.-.26*(1.-smoothstep(0.,.008+fw*.4,crack))*near*step(.52,hsValue(q*.4+19.));
    c*=1.+near*.24*(grit-.5);
    float l=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*l*.95;
    if(tsNight>.5)outgoingLight+=c*vec3(.70,.60,.48)*.28;
  `);

  // ---------------------------------------------------------------------------
  // 10. GLOSSY TRANSLUCENT FINE-GRID TIFFANY & CO. GLASS CURTAIN WALL (refs/05, 14.jpg!)
  //     Smooth glossy rectangular emerald-turquoise architectural glass panes with crisp silver-slate
  //     mullions & bright specular sky reflections (ZERO matte corrugated sheet metal, ZERO thick black box!)
  // ---------------------------------------------------------------------------
  if(R.turquoiseGlass){
    shade(R.turquoiseGlass,"turquoise-glass",`
      vec3 n=tsN, ray=hsRay();
      vec2 q=tsFace(hkPos,n);
      float fw=tsFine(q), mid=1.-smoothstep(.04,.30,fw);
      // Authentic 4-row rectangular glass curtain-wall pane grid (~1.30 m × 2.05 m matching 05.jpg!)
      vec2 sz=vec2(1.30,2.05);
      vec2 g=q/sz, id=floor(g), r=min(fract(g),1.-fract(g))*sz;
      // Sleek slim brushed-silver/slate glass curtain-wall mullions with crisp recessed shadow bevel
      float mullV=(1.-smoothstep(.010,.026+fw,r.x))*min(1.,.034/(fw+.004));
      float mullH=(1.-smoothstep(.012,.028+fw,r.y))*min(1.,.036/(fw+.004));
      float mull=max(mullV,mullH)*mid;
      float mullRim=(1.-smoothstep(.022,.042+fw,min(r.x,r.y)))*(1.-mull)*mid;
      // Smooth flat architectural glass with subtle per-pane waviness catching crisp sky-white reflections (05.jpg!)
      vec3 nw=normalize(n+.016*(vec3(hsHash(id),hsHash(id+7.1),hsHash(id+19.3))-.5));
      vec3 rDir=reflect(ray,nw);
      vec3 refl=hsSoft(hkPos,rDir,.022);
      float skyHit=smoothstep(-.08,.36,rDir.y);
      float fres=.24+.64*pow(1.-abs(dot(nw,ray)),2.2);
      // Luminous translucent Tiffany emerald-turquoise backlit depth (subtle interior backlit band + delicate fine glass sheen!)
      float paneGrad=.82+.22*smoothstep(0.0,1.0,fract(g.y))+.10*hsHash(id);
      float backGlow=.86+.26*smoothstep(1.2,8.2,hkPos.y);
      vec3 tiffDeep=vec3(.04,.30,.28)*paneGrad*backGlow;
      vec3 tiffLit =vec3(.14,.52,.46)*paneGrad*backGlow;
      vec3 bodyCol=mix(tiffDeep,tiffLit,.45+.25*smoothstep(.15,.85,fract(g.x+.3*hsHash(id))));
      // Glossy bright sky reflections across smooth glass panes (matching 05.jpg right chamfer gleam!)
      vec3 skyTint=mix(refl*vec3(.55,.86,.82),refl*vec3(.92,1.02,1.00),skyHit);
      outgoingLight=mix(bodyCol,skyTint*hkStrength,fres*(1.-.45*tsNight));
      outgoingLight=mix(outgoingLight,vec3(.56,.68,.66),mullRim*.35);
      outgoingLight=mix(outgoingLight,vec3(.26,.38,.37),mull*.86);
      if(tsNight>.5)outgoingLight+=vec3(.12,.52,.48)*.72;
    `);
  }

  // ---------------------------------------------------------------------------
  // 11. TEXTURED WHITE RIVER-PEBBLE GRAVEL BED (MTR Exit A Pier Base, refs/19.jpg!)
  //     Cellular rounded white/ivory/pale-grey river stones with crisp dark crevices (ZERO flat white board!)
  // ---------------------------------------------------------------------------
  if(R.pebbleMat){
    shade(R.pebbleMat,"river-pebbles",`
      vec2 q=hkPos.xz*18.0;
      vec2 ip=floor(q), fp=fract(q);
      float md=8.0, cid=0.0;
      for(int j=-1;j<=1;j++){
        for(int i=-1;i<=1;i++){
          vec2 nb=vec2(float(i),float(j));
          vec2 cell=ip+nb;
          vec2 o=vec2(hsHash(cell+3.1),hsHash(cell+17.7));
          vec2 diff=nb+.14+.72*o-fp;
          float d=length(diff);
          if(d<md){md=d;cid=hsHash(cell+41.3);}
        }
      }
      // Rounded white/cream/pale-grey pebble dome + deep dark gravel shadow crevices between stones
      float dome=smoothstep(.64,.16,md);
      float crev=smoothstep(.46,.68,md);
      vec3 stoneCol=mix(vec3(.78,.79,.80),vec3(.98,.97,.95),cid)*(.72+.36*dome);
      stoneCol=mix(stoneCol,vec3(.24,.26,.28),crev*.82);
      ${HOLD}
      outgoingLight*=stoneCol;
    `);
  }

  // ---------------------------------------------------------------------------
  // 12. CRISP ZERO-Z-FIGHTING GOLDEN-YELLOW THERMOPLASTIC ROAD CROSSING PAINT (03/12/16.jpg!)
  //     Uniform fine-grit HK road paint with subtle tire wear (ZERO giant dark blotches!)
  // ---------------------------------------------------------------------------
  if(R.roadYellowMat){
    shade(R.roadYellowMat,"road-yellow-paint",`
      vec2 q=hkPos.xz;
      float fw=tsFine(q), near=1.-smoothstep(.003,.025,fw);
      float scuff=.90+.14*hsValue(q*1.6)+near*.12*(hsHash(floor(q*120.))-.5);
      vec3 c=vec3(.84,.67,.18)*scuff;
      float l=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
      outgoingLight=c*l*.96;
      if(tsNight>.5)outgoingLight+=c*.25;
    `);
  }

  return {
    street,
    setNight:isNight=>{night.value=isNight?1:0;}
  };
};
