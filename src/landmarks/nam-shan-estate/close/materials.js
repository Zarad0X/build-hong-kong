// Close-tier procedural metric finishes for Nam Shan Estate (南山邨).
// Calibrated directly against 2021–2024 dated photographs (playground, corridors, mountain mural,
// octagonal pavilion, footbridges, market, dai pai dong, central court, Nam On & Nam Yiu Houses).
// Loaded ONLY in mapExterior & viewer — NEVER in distant "map".
window.namShanEstateMaterials=(kit,mats,detail)=>{
  const {T,hk}=kit;
  const atlas=detail==="mapExterior";
  const street=window.HK_PROPS.street({
    hk,
    detail:atlas?"mapExterior":"viewer",
    ground:`c=mix(c,vec3(.07,.11,.06),smoothstep(16.,38.,length(g-vec2(10.,140.)))*.35);`
  });
  const roadside=window.HK_PROPS.roadside({hk,group:kit.ground,seed:"nam-shan-estate-mat"});
  const night={value:0};
  const uniforms=()=>({...street.uniforms(),nseNight:night});

  const DECL=street.STREET+(mats.siteEdgeGlsl||"")+`
    uniform float nseNight;
    vec3 nseNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define nseN nseNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 nseFace(vec3 p,vec3 n){return abs(n.y)>.65?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);}
    float nseFine(vec2 p){return max(length(fwidth(p)),1e-4);}
  `;
  const EDGE_FADE=(useY=false)=>`
    float nseE=nseSiteEdge(hkPos.xz)${useY?"*smoothstep(0.06,2.1,hkPos.y)":""};
    ${atlas?"outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,smoothstep(0.0,0.88,nseE));":""}
    diffuseColor.a*=nseE;
  `;
  const HOLD=`float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);`;
  const shade=(material,key,body,extra="",more={})=>
    hk.shader(material,"nse-"+key,body,{...uniforms(),...more},DECL+extra);

  // =========================================================================
  // 1. WEATHERED PAINTED PUBLIC-HOUSING CONCRETE STUCCO (12/17/22/45.jpg)
  // =========================================================================
  const STUCCO=(floorStep,baseY)=>`
    vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
    float near=1.-smoothstep(.003,.024,fw);
    float broad=.90+.16*(hsValue(q*.20+3.1)-.5)+.09*(hsValue(q*vec2(.85,.62)+11.7)-.5);
    float grain=1.+near*(.11*(hsValue(q*28.)-.5)+.08*(hsHash(floor(q*135.))-.5));
    float localY=max(0.,hkPos.y-${baseY});
    float fl=fract(localY/${floorStep});
    float belowEdge=1.-fl;
    float s1=hsValue(vec2(q.x*3.6,floor(localY/${floorStep})*1.3+2.1));
    float s2=hsValue(vec2(q.x*14.5,q.y*.36+7.4));
    float drip=smoothstep(.40,.80,s1*.60+s2*.40)*exp(-belowEdge*3.2)*step(abs(n.y),.65);
    float longRun=smoothstep(.50,.84,hsValue(vec2(q.x*2.2,q.y*.06+4.))*.65+hsValue(vec2(q.x*9.6,q.y*.16))*.35)*step(abs(n.y),.65);
    float damp=1.-.26*(1.-smoothstep(0.,2.1,localY))*(.65+.5*hsValue(q*1.8));
    vec2 seam=abs(fract(q/vec2(4.6,${floorStep})+.5)-.5)*vec2(4.6,${floorStep});
    float jt=(1.-smoothstep(.004,.014+fw,min(seam.x,seam.y)))*min(1.,.018/fw)*.24*step(abs(n.y),.65);
    float topDirt=smoothstep(.6,.95,n.y)*(.22+.24*hsValue(q*2.3));
    ${HOLD}
    outgoingLight*=broad*grain*damp*(1.-jt)*(1.-topDirt);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.56,.54,.48),clamp(drip*.48+longRun*.26,0.,.62));
    outgoingLight*=mix(vec3(1.),vec3(1.05,.98,.91),smoothstep(.25,.9,-n.y));
  `;
  for(const [k,flH,by] of [
    ["iceBlue","2.66","0."],["mintWall","2.66","0."],["limeWall","2.66","0."],
    ["sageWall","2.66","0."],["forestWall","2.66","0."],["peachWall","2.66","0."],
    ["creamWall","2.66","0."],["warmWhite","2.66","0."],["gableShadow","2.66","0."],
    ["carparkBg","3.70","0."],["carparkRed","3.70","0."],["roofParap","2.66","25."]
  ]){
    if(mats[k]) shade(mats[k],"stucco-"+k,STUCCO(flH,by));
  }

  // Weathered terracotta brick/tile masonry plinth shader (Nam On ground floor & arcade plinths: 22.jpg, eye-near 161°/116°!)
  shade(mats.terraBase,"terra-plinth",`
    vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
    float near=1.-smoothstep(.002,.020,fw);
    vec2 bs=vec2(.24,.10);
    float row=floor(q.y/bs.y);
    vec2 bg=vec2((q.x+mod(row,2.)*bs.x*.5)/bs.x,q.y/bs.y);
    vec2 bf=fract(bg),be=min(bf,1.-bf)*bs;
    float jt=(1.-smoothstep(.002,.007+fw,min(be.x,be.y)))*min(1.,.014/fw);
    float tileVar=.84+.26*hsHash(floor(bg)+3.)+.12*(hsValue(q*.55)-.5);
    float exJt=(1.-smoothstep(.006,.016+fw,abs(fract(q.x/4.8+.5)-.5)*4.8))*min(1.,.02/fw);
    float skirt=mix(.58,1.,smoothstep(.28,.40,q.y));
    float drip=smoothstep(.46,.82,hsValue(vec2(q.x*3.8,q.y*.45+1.)))*step(abs(n.y),.65);
    ${HOLD}
    outgoingLight*=tileVar*skirt*(1.-.44*jt*near)*(1.-.40*exJt)*(1.+near*.14*(hsHash(floor(q*140.))-.5));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.56,.52,.47),drip*.36);
  `);

  // =========================================================================
  // 2. CONTINUOUS WORLD-SPACE LION ROCK MOUNTAIN MURAL (Nam Fung House S: 12/15/02/05.jpg)
  //    & BOLD STEPPED GEOMETRIC COLOR-BLOCK WALLS (Nam Lok South & East Wings: 52/46.jpg!)
  // =========================================================================
  shade(mats.namFungMural,"mountain-mural",`
    vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
    float near=1.-smoothstep(.003,.022,fw);
    float u=clamp((hkPos.x+58.1)/91.4,0.,1.);
    float v=clamp((hkPos.y-5.1)/26.6,0.,1.);
    // Sweeping Lion Rock mountain peaks calibrated directly against 12.jpg, 15.jpg & 02.jpg!
    float ridgeA=abs(fract(u*2.75+.16)-.5)*2.;
    float ridgeB=abs(fract(u*3.65+.58)-.5)*2.;
    float ridgeC=abs(fract(u*1.90+.34)-.5)*2.;
    float sageTop  = .09 + .21*ridgeA + .07*ridgeB;
    float limeTop  = .24 + .23*ridgeB + .09*ridgeC;
    float peachTop = .44 + .21*ridgeA + .11*(1.-ridgeC);
    vec3 cSky   = vec3(.48,.66,.72); // Bright weathered pastel powder-blue (12/15.jpg!)
    vec3 cCream = vec3(.72,.69,.58); // Warm sunlit pale cream-ivory on west end (02.jpg!)
    vec3 cPeach = vec3(.78,.50,.29); // Warm pastel apricot-peach mountain band (12/15.jpg!)
    vec3 cLime  = vec3(.38,.66,.22); // Fresh weathered pastel lime-green ridge (12/15.jpg!)
    vec3 cSage  = vec3(.26,.42,.28); // Soft muted dusty sage lower foothills (12/15.jpg!)
    vec3 skyCol = mix(cCream,cSky,smoothstep(.16,.44,u));
    vec3 paint  = v<sageTop?cSage:v<limeTop?cLime:v<peachTop?cPeach:skyCol;
    // Iconic right-end wide solid ice-blue shear wall with small apricot corner foothills at base (12/15.jpg right!)
    if(hkPos.x>22.0){
      float cornerPeach=step(v,.14*(1.-smoothstep(22.0,25.6,hkPos.x))+.04);
      paint=mix(cSky,cPeach,cornerPeach*step(hkPos.x,25.6));
    }
    float broad=.92+.14*(hsValue(q*.22+5.)-.5)+.08*(hsValue(q*1.05+14.)-.5);
    float grain=1.+near*(.09*(hsValue(q*28.)-.5)+.06*(hsHash(floor(q*135.))-.5));
    float fl=fract(max(0.,hkPos.y-5.1)/2.66);
    float s1=hsValue(vec2(q.x*3.9,floor((hkPos.y-5.1)/2.66)*1.7+3.));
    float s2=hsValue(vec2(q.x*14.,q.y*.42));
    float drip=smoothstep(.42,.80,s1*.6+s2*.4)*exp(-(1.-fl)*3.2)*step(abs(n.y),.65);
    float longRun=smoothstep(.52,.84,hsValue(vec2(q.x*2.4,q.y*.07+9.)))*step(abs(n.y),.65);
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    vec3 col=paint*lum*broad*grain;
    col=mix(col,col*vec3(.58,.56,.50),clamp(drip*.42+longRun*.22,0.,.50));
    col*=mix(vec3(1.),vec3(1.05,.98,.91),smoothstep(.25,.9,-n.y));
    outgoingLight=col;
  `);

  // Bold stepped vertical/diagonal color blocks across wide solid piers & balustrades of Nam Lok South Wing (52.jpg & 46.jpg!)
  if(mats.namLokSouthWall){
    shade(mats.namLokSouthWall,"nam-lok-south",`
      vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
      float near=1.-smoothstep(.003,.022,fw);
      float u=clamp((hkPos.x+12.45)/44.65,0.,1.);
      float v=clamp((hkPos.y-5.1)/26.6,0.,1.);
      vec3 cIce  = vec3(.50,.68,.72); // Crisp pale ice-blue upper-left expanse (52.jpg!)
      vec3 cLime = vec3(.36,.65,.26); // Bright weathered lime-mint center stepped band (52.jpg!)
      vec3 cMint = vec3(.16,.52,.38); // Iconic seafoam emerald-mint vertical pier color blocks (52.jpg!)
      vec3 cJade = vec3(.07,.34,.25); // Deep estate jade-teal lower right blocks (52.jpg!)
      vec3 cSage = vec3(.24,.39,.29); // Muted dusty sage lower-left band
      // Stepped block layout calibrated directly against 52.jpg (sweeping diagonal/vertical color blocks rising left -> right!)
      float flStep=floor(v*10.)/10.;
      vec3 paint=cIce;
      if(u<.26){
        paint=flStep<.20?cSage:flStep<.35?cLime:cIce;
      }else if(u<.50){
        paint=flStep<.20?cMint:flStep<.48?cLime:cIce;
      }else if(u<.76){
        paint=flStep<.30?cJade:flStep<.58?cMint:flStep<.76?cLime:cIce;
      }else{
        paint=flStep<.42?cJade:flStep<.82?cMint:cIce;
      }
      float broad=.92+.14*(hsValue(q*.22+3.)-.5)+.08*(hsValue(q*1.0+11.)-.5);
      float grain=1.+near*(.09*(hsValue(q*28.)-.5)+.06*(hsHash(floor(q*135.))-.5));
      float fl=fract(max(0.,hkPos.y-5.1)/2.66);
      float drip=smoothstep(.42,.80,hsValue(vec2(q.x*3.6,floor((hkPos.y-5.1)/2.66)*1.5+2.))*.6+hsValue(vec2(q.x*14.,q.y*.4))*.4)*exp(-(1.-fl)*3.2)*step(abs(n.y),.65);
      float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      vec3 col=paint*lum*broad*grain;
      col=mix(col,col*vec3(.58,.56,.50),drip*.42);
      col*=mix(vec3(1.),vec3(1.05,.98,.91),smoothstep(.25,.9,-n.y));
      outgoingLight=col;
    `);
  }
  if(mats.namLokEastWall){
    shade(mats.namLokEastWall,"nam-lok-east",`
      vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
      float near=1.-smoothstep(.003,.022,fw);
      float u=clamp((hkPos.z-93.5)/71.0,0.,1.);
      float v=clamp((hkPos.y-5.1)/26.6,0.,1.);
      vec3 cIce  = vec3(.50,.68,.72);
      vec3 cLime = vec3(.36,.64,.26);
      vec3 cMint = vec3(.18,.52,.38);
      vec3 cJade = vec3(.08,.34,.24);
      float flStep=floor(v*10.)/10.;
      float wave=.12*sin(u*6.283+0.8);
      vec3 paint=flStep<(.22+wave)?cJade:flStep<(.48+wave)?cLime:flStep<(.72+wave)?cMint:cIce;
      float broad=.92+.14*(hsValue(q*.22+7.)-.5);
      float grain=1.+near*(.09*(hsValue(q*28.)-.5)+.06*(hsHash(floor(q*135.))-.5));
      float fl=fract(max(0.,hkPos.y-5.1)/2.66);
      float drip=smoothstep(.42,.80,hsValue(vec2(q.x*3.6,floor((hkPos.y-5.1)/2.66)*1.5+4.)))*exp(-(1.-fl)*3.2)*step(abs(n.y),.65);
      float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      vec3 col=paint*lum*broad*grain;
      col=mix(col,col*vec3(.58,.56,.50),drip*.42);
      outgoingLight=col;
    `);
  }

  // =========================================================================
  // 3. COARSE WASHED-GRANITE PEBBLE-DASH (洗石米) — Nam Lok Corridor Dado & Octagonal Pavilion
  // =========================================================================
  const PEBBLE=(tint,grimeAmt,contrast)=>`
    vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
    float near=1.-smoothstep(.002,.024,fw);
    float g1=hsHash(floor(q*190.)),g2=hsHash(floor(q*82.+13.)),g3=hsHash(floor(q*34.+29.)),g4=hsValue(q*8.5);
    float chips=.76+.26*g4+near*(${contrast}*(g1-.5)+${(contrast*0.72).toFixed(2)}*(g2-.5))+.16*(g3-.5);
    float streak=smoothstep(.46,.82,hsValue(vec2(q.x*4.2,q.y*.22+1.7))*.6+hsValue(vec2(q.x*16.,q.y*.5))*.4)*step(abs(n.y),.65);
    float baseDirt=1.-.22*(1.-smoothstep(0.,1.2,hkPos.y));
    ${HOLD}
    outgoingLight*=vec3(${tint})*chips*baseDirt;
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.54,.52,.47),streak*${grimeAmt});
    outgoingLight*=mix(vec3(1.),vec3(.86,.83,.78),smoothstep(.4,.95,-n.y));
  `;
  shade(mats.pebbleDado,"pebble-dado",PEBBLE(".92,.93,.89",".48",".46"));
  shade(mats.pavilionStucco,"pavilion-stucco",PEBBLE(".98,.97,.94",".36",".36"));

  // =========================================================================
  // 4. CORRUGATED METAL & RIBBED CONCRETE FASCIA
  // =========================================================================
  shade(mats.limeRib,"lime-corrugated",`
    vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
    float pitch=.145;
    float fade=1.-smoothstep(.02,.09,fw);
    float wave=sin(q.x/pitch*6.28318);
    float rib=1.+fade*(.22*wave-.14*smoothstep(.62,1.,-wave));
    float weather=.88+.18*hsValue(q*.55+2.1);
    float drip=smoothstep(.46,.84,hsValue(vec2(q.x*4.5,q.y*.35)))*step(abs(n.y),.65);
    float botRust=1.-.24*exp(-max(hkPos.y-7.38,0.)*4.2)*step(hkPos.y,8.6);
    ${HOLD}
    outgoingLight*=rib*weather*botRust*(1.-.30*drip);
  `);
  shade(mats.bridgeRib,"bridge-rib",`
    vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
    float fade=1.-smoothstep(.018,.08,fw);
    float fl=sin(q.x/.11*6.28318);
    float rib=1.+fade*(.20*fl-.12*smoothstep(.6,1.,-fl));
    float stain=.86+.18*hsValue(q*.4+6.)-.24*smoothstep(.50,.84,hsValue(vec2(q.x*5.2,q.y*.25)));
    ${HOLD}
    outgoingLight*=rib*stain;
  `);
  shade(mats.bridgeRoofGreen,"bridge-roof-green",`
    vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
    float fade=1.-smoothstep(.018,.08,fw);
    float rib=1.+fade*(.20*sin(q.x/.12*6.28318));
    float stain=.88+.16*hsValue(q*.6+9.)-.22*smoothstep(.52,.86,hsValue(vec2(q.x*6.,q.y*.3)));
    ${HOLD}
    outgoingLight*=rib*stain;
  `);

  // =========================================================================
  // 5. DUSTY MOSS-DARK-GREEN GLAZED CHINESE ROOF TILES (46/52/44/03.jpg)
  // =========================================================================
  shade(mats.tileEmerald,"glazed-tiles",`
    vec3 n=nseN,ray=hsRay();
    vec2 q=hkPos.xz;float fw=nseFine(q);
    float near=1.-smoothstep(.01,.07,fw);
    vec2 g=q/vec2(.20,.26),f=fract(g);
    float tileVar=.78+.30*hsHash(floor(g))+.14*(hsValue(q*.65)-.5);
    float lap=1.-.38*smoothstep(.74,1.,f.y)*near;
    float roundX=.76+.24*sin(3.14159*f.x);
    float moss=smoothstep(.44,.82,hsValue(q*1.5+4.)*.58+hsValue(q*6.2)*.42);
    float soot=smoothstep(.54,.88,hsValue(q*.9+19.));
    vec3 r=hsSoft(hkPos,reflect(ray,n),.14);
    float fres=pow(1.-abs(dot(n,ray)),3.8);
    ${HOLD}
    outgoingLight*=tileVar*lap*mix(1.,roundX,near);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.44,.50,.38),moss*.56);
    outgoingLight*=1.-.28*soot;
    outgoingLight+=r*vec3(.14,.22,.18)*(.08+.28*fres)*hkStrength*(1.-nseNight*.65);
  `);

  // =========================================================================
  // 6. WARM BROWNISH-GREY AGED CONCRETE PLAYGROUND DECK (25.jpg & 12.jpg!),
  //    4×5 EPDM MAT, CLEAN QUARRY TILES & EDGE-FEATHERED CENTRAL PLAZA
  // =========================================================================
  // WARM BROWNISH-GREY WEATHERED AGED POURED CONCRETE WITH EXPANSION JOINTS (25.jpg & 12.jpg!)
  // Completely removes bogus dark tree-shadow blotches! Subtle warm sepia-taupe concrete slabs,
  // crisp 4.4 m expansion seams, fine sandy aggregate & light pale mineral wear scuffs!
  shade(mats.courtDark,"playground-deck",`
    vec2 w=hkPos.xz;float fw=nseFine(w);
    float midFade=1.-smoothstep(.006,.090,fw);
    float nearFade=1.-smoothstep(.002,.032,fw);
    float n0=hsValue(w*.12+2.1),n1=hsValue(w*.45+9.3),n2=hsValue(w*2.2+4.7);
    float grav1=hsValue(w*7.5+11.2),grav2=hsValue(w*22.0+3.7);
    float pebble=hsHash(floor(w*42.)),speck=hsHash(floor(w*145.));
    // Warm brownish-grey / sepia-taupe aged concrete slabs (matches 25.jpg & 12.jpg — ZERO cool light grey + black shadow blobs!)
    vec2 slabUV=(w-vec2(6.2,139.65))/4.4;
    vec2 slabId=floor(slabUV);
    vec2 j=abs(fract(slabUV+.5)-.5)*4.4;
    float jt=(1.-smoothstep(.006,.018+fw,min(j.x,j.y)))*min(1.,.028/fw);
    // Deeper main poured-concrete expansion joint every 8.8 m
    vec2 j2=abs(fract((w-vec2(6.2,139.65))/8.8+.5)-.5)*8.8;
    float mainJt=(1.-smoothstep(.009,.024+fw,min(j2.x,j2.y)))*min(1.,.034/fw);
    vec3 concLo=vec3(.112,.097,.082);
    vec3 concHi=vec3(.158,.140,.120);
    vec3 c=mix(concLo,concHi,n0*.50+n1*.35+n2*.15);
    // Subtle per-slab cast concrete color shift
    c*=.92+.16*hsHash(slabId+7.3);
    // Authentic pale chalky mineral efflorescence / worn concrete patches (seen on left of 25.jpg & 12.jpg — lighter dusty scuffs, NEVER dark blobs!)
    float scuffNoise=hsValue(w*vec2(.22,.28)+14.5)*.58+hsValue(w*1.1+3.1)*.42;
    float scuffMask=smoothstep(.60,.82,scuffNoise);
    vec3 scuffCol=mix(vec3(.225,.208,.186),vec3(.295,.278,.254),grav1*.5+grav2*.5);
    c=mix(c,scuffCol,scuffMask*.48);
    // Clean geometric darker weathered tarmac diamond apron ONLY directly surrounding each arch set's EPDM mat (25.jpg center!)
    float dMatE=length((w-vec2(18.5,139.65))*vec2(0.82,1.15));
    float dMatW=length((w-vec2(-5.8,139.65))*vec2(0.82,1.15));
    float apron=smoothstep(6.2,3.4,min(dMatE,dMatW));
    c=mix(c,vec3(.074,.065,.057),apron*.42);
    // Uniform fine gritty concrete aggregate & subtle hairline surface cracks
    float roughGrain=.86+.24*(grav1*.48+grav2*.52)+midFade*.18*(pebble-.5)+nearFade*.26*(speck-.5);
    c*=roughGrain;
    float crack=1.-smoothstep(.005,.018,abs(hsValue(w*1.7+5.5)-.5));
    c*=1.-.18*crack*midFade*smoothstep(.52,.78,n1);
    // Crisp concrete expansion joint grooves (clearly visible across 25.jpg & 12.jpg!)
    c*=1.-.46*jt-.24*mainJt;
    // Worn off-white painted court arcs & diagonals (25.jpg & 12.jpg)
    float dEast=abs(length(w-vec2(27.5,139.65))-10.5);
    float dWest=abs(length(w-vec2(-13.2,139.65))-10.5);
    float arcLine=max(1.-smoothstep(.030,.068+fw,dEast),1.-smoothstep(.030,.068+fw,dWest));
    float wearPaint=.40+.55*hsValue(w*3.8+5.)*(.65+.35*pebble);
    c=mix(c,vec3(.46,.45,.42)*wearPaint,arcLine*.62*step(w.x,27.5)*step(-13.2,w.x));
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum;
  `);

  // EXACT 4×5 SEPARATED (NON-TOUCHING!) DUSTY-BLUE ON DARK MOSS-GREEN EPDM RUBBER MAT (confirmed in Round 2!)
  shade(mats.rubberMat,"rubber-mat",`
    vec2 w=hkPos.xz;float fw=nseFine(w);float near=1.-smoothstep(.002,.024,fw);
    float cx=w.x>6.?18.5:-5.8;
    vec2 rel=w-vec2(cx,139.65);
    vec2 g=rel/.50+vec2(6.5,5.5);
    vec2 id=floor(g),f=fract(g),e=min(f,1.-f)*.50;
    float joint=(1.-smoothstep(.003,.010+fw,min(e.x,e.y)))*min(1.,.016/fw);
    bool bx=(id.x>=1.5&&id.x<=10.5&&mod(id.x,2.)<.5);
    bool bz=(id.y>=1.5&&id.y<=8.5&&mod(id.y,2.)<.5);
    bool isBlue=bx&&bz;
    float sp1=hsHash(floor(w*180.)),sp2=hsHash(floor(w*85.+7.)),sp3=hsHash(floor(w*310.+13.)),worn=hsValue(w*.75+3.);
    vec3 moss=mix(vec3(.048,.078,.042),vec3(.092,.126,.068),sp1*.55+sp2*.45);
    vec3 blue=mix(vec3(.098,.158,.225),vec3(.165,.235,.315),sp1*.55+sp2*.45);
    vec3 c=isBlue?blue:moss;
    c*=.88+.20*hsHash(id+19.)+.10*(worn-.5);
    c+=near*(sp3-.5)*.032+near*(sp1-.5)*.024;
    c*=1.-.62*joint;
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum;
  `);

  // CLEAN SMALL 0.18 m × 0.18 m WARM TERRACOTTA QUARRY TILES (44/05/07/55.jpg — REMOVED oversized 4.2 m dark grid lines!)
  shade(mats.podiumTileMat,"podium-quarry-tile",`
    vec2 w=hkPos.xz;float fw=nseFine(w);float near=1.-smoothstep(.002,.024,fw);
    vec2 s=vec2(.18,.18),g=w/s,id=floor(g),f=fract(g),e=min(f,1.-f)*s;
    float joint=(1.-smoothstep(.002,.007+fw,min(e.x,e.y)))*min(1.,.016/fw);
    float h=hsHash(id),h2=hsHash(id+29.),n=hsValue(w*.32+5.),n2=hsValue(w*1.6+12.);
    // Subtle warm terracotta-peach quarry tile tone variation (NO giant brown grid beams!)
    vec3 c=mix(vec3(.28,.19,.145),vec3(.38,.265,.198),h*.60+h2*.40);
    // Natural foot-traffic wear & subtle dai pai dong oil/damp patches
    float stain=smoothstep(.50,.84,hsValue(w*.45+11.)*.6+n2*.4);
    c*=(.82+.24*n)*(1.-.26*stain)*(1.+near*.18*(hsHash(floor(w*150.))-.5));
    c*=1.-.46*joint;
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum;
  `);

  // Central Estate Plaza & Site Perimeter: DARKER weathered textured 1.2 m concrete pavers + subtle 26.jpg brick frames + 29.jpg herringbone!
  // (ELIMINATES bright grey map tray outline AND giant smooth 5.4 m square blocks in 21-r2.jpg!)
  shade(mats.sidewalk,"estate-plaza",`
    vec2 w=hkPos.xz;float fw=nseFine(w);
    float midFade=1.-smoothstep(.006,.075,fw);
    float near=1.-smoothstep(.002,.025,fw);
    float n1=hsValue(w*.16+3.),n2=hsValue(w*.95+8.),n3=hsValue(w*4.2+1.),grit=hsHash(floor(w*95.));
    // Darker, richly mottled weathered concrete slabs (1.2 m × 1.2 m pavers, blends naturally into dark map tiles!)
    vec2 pGrid=w/1.20,pId=floor(pGrid),pE=min(fract(pGrid),1.-fract(pGrid))*1.20;
    float pJt=(1.-smoothstep(.004,.014+fw,min(pE.x,pE.y)))*min(1.,.018/fw);
    vec3 conc=mix(vec3(.085,.086,.083),vec3(.145,.144,.138),n1*.52+n2*.30+hsHash(pId)*.18);
    conc*=1.-.30*pJt;
    // Subtle dark terracotta brick square accents inside central plaza (26.jpg — NOT giant cartoon red grid!)
    vec2 cell=w/6.4,cf=fract(cell),ce=min(cf,1.-cf)*6.4;
    float inPlaza=step(w.y,78.)*step(-56.,w.y)*step(-30.,w.x)*step(w.x,19.);
    float inBand=step(min(ce.x,ce.y),.24)*inPlaza;
    // Herringbone red-brick paving around Central Children's Playground & Gazebos (29.jpg!)
    float inHerring=step(-30.,w.x)*step(w.x,8.)*step(4.,w.y)*step(w.y,42.);
    vec2 hb=w/.10;
    float diag=floor(hb.x+hb.y);
    bool horiz=mod(diag,2.)<.5;
    vec2 hCell=horiz?vec2(floor(hb.x*.5),floor(hb.y)):vec2(floor(hb.x),floor(hb.y*.5));
    vec2 hFrac=horiz?vec2(fract(hb.x*.5),fract(hb.y)):vec2(fract(hb.x),fract(hb.y*.5));
    vec2 hEdge=min(hFrac,1.-hFrac)*(horiz?vec2(.20,.10):vec2(.10,.20));
    float hjt=(1.-smoothstep(.002,.007+fw,min(hEdge.x,hEdge.y)))*min(1.,.014/fw);
    vec3 redBrk=mix(vec3(.20,.105,.088),vec3(.28,.145,.118),hsHash(hCell+5.))*(1.-.46*hjt);
    vec3 c=mix(conc,redBrk,max(inBand*.65,inHerring));
    // Strong aggregate texture across mid & close distances
    c*=1.+midFade*.14*(n3-.5)+near*.26*(grit-.5);
    c*=1.-.20*smoothstep(.54,.86,hsValue(w*.34+17.));
    // Smooth perimeter fade into dark basemap (ZERO hard straight slab edge in map-close / viewer!)
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum;
    ${EDGE_FADE(false)}
  `);

  shade(mats.courtRed,"court-red",`
    vec2 w=hkPos.xz;float fw=nseFine(w);float near=1.-smoothstep(.003,.025,fw);
    float n1=hsValue(w*.25+4.),n2=hsValue(w*1.6+11.),grit=hsHash(floor(w*125.));
    vec3 c=mix(vec3(.23,.086,.084),vec3(.32,.120,.110),n1*.6+n2*.4);
    c*=1.+near*(.28*(grit-.5))-.16*smoothstep(.56,.88,hsValue(w*.45+19.));
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum;
  `);
  shade(mats.courtGreen,"court-green",`
    vec2 w=hkPos.xz;float fw=nseFine(w);float near=1.-smoothstep(.003,.025,fw);
    float n1=hsValue(w*.28+7.),n2=hsValue(w*1.8+2.),grit=hsHash(floor(w*125.));
    vec3 c=mix(vec3(.074,.134,.092),vec3(.120,.192,.132),n1*.65+n2*.35);
    c*=1.+near*(.26*(grit-.5))-.14*smoothstep(.54,.85,hsValue(w*.5+27.));
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum;
  `);

  // =========================================================================
  // 7. ROOF DECK, DAPPLED SUBTROPICAL FOREST FLOOR, MOSAIC, SHUTTERS, AWNINGS & ROUGH ROADS
  // =========================================================================
  shade(mats.roofDeck,"tower-roof",`
    vec2 w=hkPos.xz;float fw=nseFine(w);float near=1.-smoothstep(.005,.03,fw);
    float n1=hsValue(w*.14+6.),n2=hsValue(w*.75+19.),grit=hsHash(floor(w*65.));
    vec3 c=mix(vec3(.090,.095,.090),vec3(.18,.185,.175),n1*.65+n2*.35);
    c=mix(c,vec3(.25,.255,.245),smoothstep(.66,.82,hsValue(floor(w/3.8)+4.))*.45);
    c*=1.-.28*smoothstep(.56,.86,hsValue(w*.28+33.));
    vec2 j=abs(fract(w/4.2+.5)-.5)*4.2;
    c*=1.-.26*(1.-smoothstep(.008,.02+fw,min(j.x,j.y)))*min(1.,.025/fw);
    c*=1.+near*.18*(grit-.5);
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum;
  `);

  // DEEP DAPPLED SUBTROPICAL FOREST FLOOR (humus earth, dark moss, fallen leaves & canopy shadow — ZERO bright flat lawn! 36/43.jpg!)
  shade(mats.grassMat,"hillside-turf",`
    vec2 w=hkPos.xz;float fw=nseFine(w);
    float midFade=1.-smoothstep(.005,.08,fw);
    float near=1.-smoothstep(.003,.03,fw);
    float n1=hsValue(w*.16+3.),n2=hsValue(w*.78+15.),n3=hsValue(w*3.4+7.),blade=hsHash(floor(w*55.));
    vec3 deepShadow=vec3(.018,.038,.014),moss=vec3(.038,.072,.024),humus=vec3(.068,.052,.032),fernTip=vec3(.076,.106,.038);
    vec3 c=mix(deepShadow,moss,n1*.55+n2*.45);
    c=mix(c,humus,smoothstep(.48,.82,hsValue(w*.34+29.))*.58);
    c=mix(c,fernTip,smoothstep(.62,.88,n2*.65+n3*.35)*.34);
    // Dappled tree canopy shadow variation across hillside + smooth perimeter edge fade into dark basemap!
    float dapple=.72+.48*smoothstep(.35,.75,hsValue(w*.26+41.));
    c*=dapple*(1.+midFade*.24*(n3-.5)+near*.38*(blade-.5));
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum;
    ${EDGE_FADE(false)}
  `);
  // Sloping planted woodland perimeter earth bank (fades gently to alpha=0 as y->0 and toward outer site boundary!)
  if(mats.slopeBankMat){
    shade(mats.slopeBankMat,"slope-bank",`
      vec2 w=hkPos.xz;float fw=nseFine(w);float near=1.-smoothstep(.004,.04,fw);
      float g=hsValue(w*.35+3.)*.55+hsValue(w*1.6+9.)*.45;
      vec3 earth=vec3(.048,.042,.028),moss=vec3(.026,.056,.020),fern=vec3(.052,.082,.028);
      vec3 c=mix(earth,moss,smoothstep(.28,.62,g));
      c=mix(c,fern,smoothstep(.58,.86,hsValue(w*2.4+17.))*.45);
      c*=1.+near*.28*(hsHash(floor(w*55.))-.5);
      float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      outgoingLight=c*lum;
      ${EDGE_FADE(true)}
    `);
  }

  shade(mats.mosaicWall,"mosaic-wall",`
    vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
    float near=1.-smoothstep(.002,.016,fw);
    vec2 g=q/.045,id=floor(g),f=fract(g),e=min(f,1.-f)*.045;
    float jt=(1.-smoothstep(.0015,.004+fw,min(e.x,e.y)))*min(1.,.008/fw);
    float h=hsHash(id),st=hsValue(q*.7+4.),grime=smoothstep(.48,.84,hsValue(vec2(q.x*3.5,q.y*.4)));
    ${HOLD}
    outgoingLight*=(.76+.28*st+near*.26*(h-.5))*(1.-.46*jt*near)*(1.-.34*grime);
  `);

  shade(mats.shutterMat,"roller-shutter",`
    vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
    float near=1.-smoothstep(.004,.030,fw);
    float slat=sin(q.y/.062*6.28318);
    float dirt=.78+.24*hsValue(q*.8+9.)-.26*smoothstep(.50,.84,hsValue(vec2(q.x*3.,q.y*.6)));
    ${HOLD}
    outgoingLight*=(1.+near*.34*slat)*dirt;
  `);

  shade(mats.awningGreen,"canvas-awning",`
    vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
    float near=1.-smoothstep(.003,.028,fw);
    // Sun-bleached, patched, sagging, water-stained old HK Dai Pai Dong teal-olive canvas tarp (02.jpg & 44.jpg!)
    float fold=.78+.28*sin(q.x*3.4+hsValue(q*1.1)*3.6);
    float weave=1.+near*.18*(hsHash(floor(q*150.))-.5);
    vec2 patchId=floor(q/vec2(2.4,1.8));
    float patchTone=.82+.34*hsHash(patchId+5.1);
    vec2 pEdge=abs(fract(q/vec2(2.4,1.8)+.5)-.5)*vec2(2.4,1.8);
    float seam=1.-smoothstep(.008,.024+fw,min(pEdge.x,pEdge.y));
    float sunFade=smoothstep(.45,.82,hsValue(q*.48+8.2));
    float mildew=smoothstep(.42,.80,hsValue(q*1.5+19.)*.6+hsValue(q*4.2+3.)*.4);
    ${HOLD}
    outgoingLight*=fold*weave*patchTone*(1.-.36*seam);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.26,1.22,1.14),sunFade*.42);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.38,.44,.34),mildew*.52);
  `);
  shade(mats.canopyDark,"canopy-dark",`
    vec3 n=nseN,ray=hsRay();vec2 q=hkPos.xz;float fw=nseFine(q);
    float rib=1.+(1.-smoothstep(.01,.05,fw))*.28*sin((q.x+q.y)*16.);
    vec3 r=hsSoft(hkPos,reflect(ray,n),.12);
    ${HOLD}
    outgoingLight*=rib*(.84+.20*hsValue(q*1.4));
    outgoingLight+=r*vec3(.18,.20,.22)*(.10+.28*pow(1.-abs(dot(n,ray)),3.))*hkStrength;
  `);

  for(const [k,blur,tint] of [
    ["archGreen",.16,[.12,.26,.18]],["archOchre",.16,[.58,.38,.18]],["archWhite",.18,[.66,.68,.65]],
    ["lampGreen",.16,[.16,.28,.22]],["railMint",.18,[.36,.52,.28]],
    ["railSage",.18,[.30,.36,.32]],["railPale",.16,[.58,.64,.66]],
    ["pipeGreen",.16,[.30,.46,.24]],["darkMetal",.16,[.20,.22,.22]]
  ]){
    if(mats[k]){
      shade(mats[k],"paint-metal-"+k,`
        vec3 n=nseN,ray=hsRay();vec3 r=hsSoft(hkPos,reflect(ray,n),${blur});
        float fres=pow(1.-abs(dot(n,ray)),3.4);
        float wear=.90+.16*hsValue(hkPos.xy*4.5+hkPos.z*3.1);
        ${HOLD}
        outgoingLight=outgoingLight*wear+r*vec3(${tint.join(",")})*(.06+.30*fres)*hkStrength*(1.-nseNight*.7);
      `);
    }
  }

  // Brushed stainless handrails + MIRROR-BRUSHED stainless archway columns (55.jpg!)
  street.steel(mats.railSilver,{tint:[.56,.58,.57],blur:.11,wave:.03,grain:.45,key:"nse-rail"});
  if(mats.archwaySteel){
    street.steel(mats.archwaySteel,{tint:[.74,.76,.76],blur:.038,wave:.018,grain:.18,key:"nse-archway-steel"});
  }

  shade(mats.curbGrey,"curb-granite",`
    vec3 n=nseN;vec2 q=nseFace(hkPos,n);float fw=nseFine(q);float near=1.-smoothstep(.002,.016,fw);
    float sp=hsHash(floor(q*170.)),sp2=hsHash(floor(q*65.+9.));
    float jt=1.-smoothstep(.004,.012+fw,abs(fract((q.x+q.y)/.95)-.5)*.95);
    ${HOLD}
    outgoingLight*=(.80+.22*hsValue(q*1.2)+near*(.30*(sp-.5)+.18*(sp2-.5)))*(1.-.46*jt*min(1.,.016/fw));
    outgoingLight*=mix(.72,1.,smoothstep(0.,.18,hkPos.y));
  `);

  // COARSE WEATHERED ROADS: multi-distance gritty tarmac (46/52/32.jpg) + darker bricks + gritty Nam Shan Chuen Rd concrete (36.jpg!)
  mats.roadBricks=roadside.bricks({from:[.154,.114,.096],to:[.108,.086,.076],size:[.205,.103]});
  shade(mats.roadAsphalt,"road-asphalt",`
    vec2 w=hkPos.xz;float fw=nseFine(w);
    float midFade=1.-smoothstep(.008,.11,fw);
    float near=1.-smoothstep(.002,.035,fw);
    float n0=hsValue(w*.15+2.7),n1=hsValue(w*.68+11.4),n2=hsValue(w*3.4+5.1);
    float grav1=hsValue(w*8.2+3.3),grav2=hsValue(w*22.+9.1);
    float chip=hsHash(floor(w*44.)),grit=hsHash(floor(w*145.));
    // Worn charcoal HK tarmac with aggregate texture visible at 15-35 m (46/52/32.jpg!)
    vec3 c=mix(vec3(.048,.049,.050),vec3(.092,.091,.088),n0*.58+n1*.42);
    // Longitudinal polished dark wheel tracks & lane oil grime
    float track=exp(-pow(abs(fract((w.x+w.y*.38)/1.65)-.5)*3.0,2.));
    c*=mix(1.06,.80,track*.78);
    c*=1.-.26*smoothstep(.58,.86,hsValue(vec2(w.x*1.8,w.y*.28)+8.));
    // Reinstated utility trench patches & darker bitumen patch borders (authentic HK roads!)
    vec2 tg=vec2(w.y/9.5,w.x/2.8),tc=floor(tg),tf=fract(tg);
    float hasTrench=step(.68,hsHash(tc+7.));
    float inTrench=hasTrench*step(.14,tf.x)*step(tf.x,.82)*step(.16,tf.y)*step(tf.y,.84);
    c=mix(c,c*mix(.66,1.26,hsHash(tc+19.)),inTrench);
    float tEdge=min(min(abs(tf.x-.14),abs(tf.x-.82))*9.5,min(abs(tf.y-.16),abs(tf.y-.84))*2.8);
    c*=1.-.45*(1.-smoothstep(.008,.028+fw,tEdge))*hasTrench*step(.12,tf.x)*step(tf.x,.84)*step(.14,tf.y)*step(tf.y,.86);
    // Hairline sealed tar cracks + multi-octave coarse stone aggregate grain
    float crack=1.-smoothstep(.006,.022,abs(hsValue(w*1.35+4.2)-.5));
    c*=1.-.34*crack*midFade*smoothstep(.45,.75,n0);
    c*=.76+.36*(grav1*.48+grav2*.52)+midFade*.28*(chip-.5)+near*.36*(grit-.5);
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum;
    ${EDGE_FADE(false)}
  `);
  shade(mats.concreteRoad,"concrete-road",`
    vec2 w=hkPos.xz;float fw=nseFine(w);
    float midFade=1.-smoothstep(.006,.09,fw);
    float near=1.-smoothstep(.002,.032,fw);
    float n1=hsValue(w*.18+4.),n2=hsValue(w*1.3+12.),n3=hsValue(w*6.2+3.),n4=hsValue(w*18.+7.);
    float grav=hsHash(floor(w*42.)),grit=hsHash(floor(w*140.));
    vec2 g=w/vec2(3.6,5.2),e=min(fract(g),1.-fract(g))*vec2(3.6,5.2);
    float jt=(1.-smoothstep(.008,.024+fw,min(e.x,e.y)))*min(1.,.034/fw);
    // Rough concrete carriageway with prominent aggregate grain, dark tire wear tracks & repaired patches (36.jpg!)
    vec3 c=mix(vec3(.112,.110,.104),vec3(.195,.188,.178),n1*.55+n2*.45);
    c*=.88+.20*hsHash(floor(g)+5.);
    c*=1.-.62*jt;
    // Longitudinal twin tire-track grime bands along carriageway lanes
    float wheelTrack=smoothstep(.42,.80,sin(w.x*1.65)*.5+.5)*(.45+.55*hsValue(w*vec2(.6,.12)+9.));
    float oilPatch=smoothstep(.60,.85,hsValue(w*.32+21.));
    c*=1.-.26*wheelTrack-.22*oilPatch;
    // Strong aggregate gravel visible across BOTH mid & near views (NO smooth grey floor!)
    c*=.78+.34*(n3*.48+n4*.52)+midFade*.28*(grav-.5)+near*.34*(grit-.5);
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum;
    ${EDGE_FADE(false)}
  `);

  // =========================================================================
  // 8. HIGH-RES ARCHITECTURAL TEXTURES (ZERO CARTOON BOOKSHELVES, SHARP 3 m WINDOWS!)
  // =========================================================================
  // 8A. Realistic sunlit lived-in HK public housing recessed balcony window atlas (1024×512 — crisp silver aluminium sashes, blinds, curtains & sunlit soffits — NOT pitch-black slits!)
  const balconyTex=hk.canvas(1024,512,(g,W,H)=>{
    const pr=hk.rng(7751);
    g.fillStyle="#242b2c";g.fillRect(0,0,W,H);
    const cols=4,rows=2,cw=W/cols,ch=H/rows;
    const curtains=["#7e7668","#5e6d72","#867a68","#52645a","#7a645a","#364042","#4c5658","#8c867a"];
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      const x0=c*cw,y0=r*ch;
      // Sunlit pale concrete balcony ceiling soffit at top of recess (12/05/52.jpg!)
      g.fillStyle="#6c7470";g.fillRect(x0+4,y0+4,cw-8,26);
      g.fillStyle="#1c2425";g.fillRect(x0+6,y0+28,cw-12,ch-34);
      // Warm-grey interior depth shapes
      g.fillStyle="#2c3536";
      g.fillRect(x0+14,y0+ch*0.34,cw*0.34,ch*0.44);
      g.fillRect(x0+cw*0.54,y0+ch*0.40,cw*0.32,ch*0.38);
      const cur=curtains[Math.floor(pr()*curtains.length)];
      if(pr()<0.65){
        g.fillStyle=cur;
        const sideW=(0.20+pr()*0.34)*(cw-24);
        g.fillRect(x0+12,y0+30,sideW,ch*0.60);
        if(pr()<0.62) g.fillRect(x0+cw-12-sideW*0.74,y0+30,sideW*0.74,ch*0.60);
      }else{
        for(let y=y0+32;y<y0+ch*0.78;y+=7){g.fillStyle="#767e7c";g.fillRect(x0+14,y,cw-28,3.5);}
      }
      // Realistic crisp sky-glint sliding glass panes (12/05/52.jpg!)
      for(let p=0;p<3;p++){
        if(pr()<0.68){
          const px=x0+14+p*((cw-28)/3);
          const grd=g.createLinearGradient(px,y0+30,px+48,y0+ch*0.76);
          grd.addColorStop(0,"rgba(182,202,210,0.44)");
          grd.addColorStop(0.5,"rgba(110,128,134,0.22)");
          grd.addColorStop(1,"rgba(36,44,46,0.08)");
          g.fillStyle=grd;g.fillRect(px,y0+30,(cw-28)/3-4,ch*0.52);
        }
      }
      // Crisp bright silver-aluminium HK sliding window frames & iron grilles (12/05/52.jpg!)
      const frameCol=pr()<0.78?"#cfd8d6":"#56605e";
      g.strokeStyle=frameCol;g.lineWidth=6;
      g.strokeRect(x0+10,y0+28,cw-20,ch*0.62);
      g.lineWidth=4;
      for(let k=1;k<=3;k++){
        g.beginPath();g.moveTo(x0+10+k*(cw-20)/4,y0+28);g.lineTo(x0+10+k*(cw-20)/4,y0+28+ch*0.62);g.stroke();
      }
      g.beginPath();g.moveTo(x0+10,y0+28+ch*0.24);g.lineTo(x0+cw-10,y0+28+ch*0.24);g.stroke();
      g.strokeStyle="rgba(196,206,204,0.68)";g.lineWidth=2.5;
      for(let k=1;k<12;k++){
        const gx=x0+10+k*(cw-20)/12;
        g.beginPath();g.moveTo(gx,y0+28);g.lineTo(gx,y0+28+ch*0.62);g.stroke();
      }
      g.fillStyle="rgba(22,28,27,0.46)";g.fillRect(x0,y0+ch*0.84,cw,ch*0.16);
    }
  });
  balconyTex.wrapS=balconyTex.wrapT=T.RepeatWrapping;
  balconyTex.anisotropy=8;
  mats.livedInWindow=new T.MeshStandardMaterial({map:balconyTex,roughness:0.56,metalness:0.18});

  // 8B. ULTRA-CRISP 1024×256 alpha-cut slotted concrete balustrade (通花欄河 — chunkier painted fins so bold facade colors hold!)
  const slotTex=hk.canvas(1024,256,(g,W,H)=>{
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,"#ffffff");bg.addColorStop(0.55,"#eeefec");bg.addColorStop(1,"#d2d4ce");
    g.fillStyle=bg;
    g.fillRect(0,H*0.56,W,H*0.44);
    g.fillRect(0,0,W,H*0.18);
    const n=6;
    for(let i=0;i<=n;i++){
      const x=Math.round(i*(W/n));
      g.fillStyle=bg;
      g.fillRect(x-30,H*0.16,60,H*0.44);
      g.fillStyle="rgba(18,24,20,0.30)";
      g.fillRect(x+23,H*0.16,7,H*0.44);
      g.fillStyle="rgba(255,255,255,0.32)";
      g.fillRect(x-30,H*0.16,6,H*0.44);
    }
    g.fillStyle="rgba(16,22,18,0.32)";
    g.fillRect(0,H*0.17,W,6);
    g.fillStyle="rgba(255,255,255,0.28)";
    g.fillRect(0,H*0.56,W,5);
    const pr=hk.rng(8821);
    for(let i=0;i<110;i++){
      const sx=pr()*W,sw=2+pr()*4;
      const sg=g.createLinearGradient(0,0,0,H);
      sg.addColorStop(0,`rgba(34,40,34,${(0.06+pr()*0.09).toFixed(3)})`);
      sg.addColorStop(1,"rgba(34,40,34,0)");
      g.fillStyle=sg;
      g.fillRect(sx,0,sw,H*(0.45+pr()*0.55));
    }
  });
  slotTex.wrapS=slotTex.wrapT=T.ClampToEdgeWrapping;
  slotTex.anisotropy=8;
  mats.slottedFinTex=slotTex;

  // 8C. 1024×512 tall pale-grey vertical-bar playground security fence (confirmed in Round 2!)
  const playFenceTex=hk.canvas(1024,512,(g,W,H)=>{
    g.clearRect(0,0,W,H);
    const steel=g.createLinearGradient(0,0,0,H);
    steel.addColorStop(0,"#cdd4d2");steel.addColorStop(0.5,"#b5beba");steel.addColorStop(1,"#9da6a2");
    g.fillStyle=steel;
    g.fillRect(0,12,W,20);
    g.fillRect(0,H*0.56,W,16);
    g.fillRect(0,H-24,W,20);
    const nBars=32,step=W/nBars;
    for(let i=0;i<nBars;i++){
      const x=Math.round(i*step+step*0.5);
      g.fillStyle="#c0c8c5";
      g.fillRect(x-5,14,10,H-28);
      g.fillStyle="rgba(30,38,36,0.28)";
      g.fillRect(x+3,14,2,H-28);
      g.fillStyle="rgba(255,255,255,0.35)";
      g.fillRect(x-5,14,2,H-28);
    }
    for(const sx of [0,W*0.5-10,W-20]){
      g.fillStyle="#adb6b3";
      g.fillRect(sx,4,20,H-8);
    }
  });
  playFenceTex.wrapS=T.RepeatWrapping;playFenceTex.wrapT=T.ClampToEdgeWrapping;
  playFenceTex.anisotropy=8;
  mats.playFenceTex=playFenceTex;

  // 8D. 1024×256 dense vertical-bar corridor steel railing (confirmed in Round 2!)
  const corrRailTex=hk.canvas(1024,256,(g,W,H)=>{
    g.clearRect(0,0,W,H);
    g.fillStyle="#ffffff";
    g.fillRect(0,6,W,22);
    g.fillRect(0,H-22,W,18);
    const nBars=36,step=W/nBars;
    for(let i=0;i<nBars;i++){
      const x=Math.round(i*step+step*0.5);
      g.fillStyle="#f2f6f2";
      g.fillRect(x-4,10,8,H-20);
      g.fillStyle="rgba(20,30,24,0.22)";
      g.fillRect(x+2,10,2,H-20);
    }
    for(const sx of [0,W*0.5-8,W-16]){
      g.fillStyle="#e8eee8";
      g.fillRect(sx,4,16,H-8);
    }
  });
  corrRailTex.wrapS=T.RepeatWrapping;corrRailTex.wrapT=T.ClampToEdgeWrapping;
  corrRailTex.anisotropy=8;
  mats.corrRailTex=corrRailTex;

  // 8E. 256×512 metallic silver-steel diamond-lattice accordion gate (confirmed in Round 2!)
  const gateTex=hk.canvas(256,512,(g,W,H)=>{
    g.fillStyle="#181f1d";g.fillRect(0,0,W,H);
    g.fillStyle="#2a4638";g.fillRect(18,16,W-36,H-22);
    g.fillStyle="#1f352a";g.fillRect(32,36,W-64,H*0.36);
    g.fillRect(32,H*0.52,W-64,H*0.38);
    g.strokeStyle="#cfd8d5";g.lineWidth=5;
    for(let x=22;x<=W-22;x+=24){
      g.beginPath();g.moveTo(x,12);g.lineTo(x,H-10);g.stroke();
    }
    g.strokeStyle="#a4b0ac";g.lineWidth=3.2;
    for(let y=28;y<H-26;y+=44){
      for(let x=22;x<W-34;x+=24){
        g.beginPath();g.moveTo(x,y);g.lineTo(x+24,y+28);g.moveTo(x+24,y);g.lineTo(x,y+28);g.stroke();
      }
    }
    g.strokeStyle="#6a7572";g.lineWidth=10;g.strokeRect(8,8,W-16,H-16);
    g.fillStyle="#b8c0bc";g.fillRect(W-44,H*0.48,22,42);
  });
  gateTex.anisotropy=8;
  mats.accordionGate=new T.MeshStandardMaterial({map:gateTex,roughness:0.42,metalness:0.54});

  // 8F. REALISTIC VARIED SHOPFRONT & LOBBY INTERIORS (REPLACES REPEATING CARTOON BOOKSHELF STICKER!)
  // (1) Deep Receding Mall Lobby Concourse behind Octagonal Pavilion (46/54.jpg!)
  const mallLobbyTex=hk.canvas(512,512,(g,W,H)=>{
    // Perspective receding dark-tiled floor & warm fluorescent arcade ceiling
    g.fillStyle="#181b1a";g.fillRect(0,0,W,H);
    // Warmly lit receding ceiling soffit trapezoid
    const cg=g.createLinearGradient(0,0,0,H*0.45);
    cg.addColorStop(0,"#e8d9b8");cg.addColorStop(0.55,"#9e8c6c");cg.addColorStop(1,"#3a3428");
    g.fillStyle=cg;
    g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W*0.76,H*0.42);g.lineTo(W*0.24,H*0.42);g.closePath();g.fill();
    // Perspective receding warm ceiling light tubes (bright focal point visible in 46 & 54.jpg!)
    g.fillStyle="#fffbe8";
    for(const [y,w,h] of [[24,340,14],[72,280,12],[118,220,10],[160,164,8],[194,116,6]]){
      g.fillRect((W-w)*0.5,y,w,h);
    }
    // Side darkened mall shopfront alcoves receding inward
    const lg=g.createLinearGradient(0,0,W*0.26,0);
    lg.addColorStop(0,"#322d26");lg.addColorStop(1,"#161818");
    g.fillStyle=lg;g.fillRect(0,H*0.22,W*0.26,H*0.62);
    const rg=g.createLinearGradient(W,0,W*0.74,0);
    rg.addColorStop(0,"#322d26");rg.addColorStop(1,"#161818");
    g.fillStyle=rg;g.fillRect(W*0.74,H*0.22,W*0.26,H*0.62);
    // Subtle warm side shop glow rectangles inside corridor
    g.fillStyle="rgba(255,212,136,0.45)";
    g.fillRect(18,H*0.36,78,H*0.30);
    g.fillRect(W-96,H*0.36,78,H*0.30);
    // Deep warm interior core glow
    const mid=g.createRadialGradient(W*0.5,H*0.48,10,W*0.5,H*0.50,W*0.34);
    mid.addColorStop(0,"rgba(255,232,178,0.68)");mid.addColorStop(0.6,"rgba(140,118,86,0.22)");mid.addColorStop(1,"rgba(20,22,22,0)");
    g.fillStyle=mid;g.fillRect(0,H*0.25,W,H*0.55);
    // Dark tiled arcade floor with soft ceiling-light reflection
    const fg=g.createLinearGradient(0,H*0.68,0,H);
    fg.addColorStop(0,"#2a2926");fg.addColorStop(0.5,"#4a453c");fg.addColorStop(1,"#36332d");
    g.fillStyle=fg;
    g.beginPath();g.moveTo(W*0.24,H*0.68);g.lineTo(W*0.76,H*0.68);g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fill();
  });
  mallLobbyTex.anisotropy=8;
  mats.mallLobbyMat=new T.MeshStandardMaterial({
    map:mallLobbyTex,emissiveMap:mallLobbyTex,emissive:new T.Color("#ffdf9c"),
    emissiveIntensity:0.55,roughness:0.65,metalness:0.05
  });

  // (2) Realistic Dark-Tiled Public Housing Residential Lift Lobby (for Nam On 161° & tower lobbies!)
  const resLobbyTex=hk.canvas(512,512,(g,W,H)=>{
    g.fillStyle="#2a2d2b";g.fillRect(0,0,W,H);
    // Recessed ceiling fluorescent light strip
    g.fillStyle="#e2ece8";g.fillRect(W*0.20,22,W*0.60,18);
    // Cream-grey tiled lobby upper wall & darker grey marble/tile lower dado
    g.fillStyle="#525754";g.fillRect(16,58,W-32,H*0.45);
    g.fillStyle="#353a38";g.fillRect(16,H*0.52,W-32,H*0.44);
    // Brushed stainless twin elevator doors in shadowed center background
    const lg=g.createLinearGradient(W*0.30,0,W*0.70,0);
    lg.addColorStop(0,"#444a48");lg.addColorStop(0.45,"#68706e");lg.addColorStop(0.50,"#222625");
    lg.addColorStop(0.55,"#626a68");lg.addColorStop(1,"#424846");
    g.fillStyle=lg;g.fillRect(W*0.30,H*0.26,W*0.40,H*0.66);
    g.strokeStyle="#1e2221";g.lineWidth=8;g.strokeRect(W*0.30,H*0.26,W*0.40,H*0.66);
    // Metal resident letterbox grid on left wall (authentic HK public housing lobby!)
    g.fillStyle="#5c6260";g.fillRect(28,H*0.32,W*0.20,H*0.38);
    g.strokeStyle="#262a28";g.lineWidth=2;
    for(let y=H*0.34;y<H*0.68;y+=16)for(let x=32;x<W*0.24;x+=20) g.strokeRect(x,y,16,12);
    // Dark green notice board on right wall
    g.fillStyle="#244232";g.fillRect(W*0.74,H*0.34,W*0.20,H*0.28);
    g.strokeStyle="#7c8480";g.lineWidth=4;g.strokeRect(W*0.74,H*0.34,W*0.20,H*0.28);
  });
  resLobbyTex.anisotropy=8;
  mats.lobbyIntMat=new T.MeshStandardMaterial({
    map:resLobbyTex,emissiveMap:resLobbyTex,emissive:new T.Color("#d8ece6"),
    emissiveIntensity:0.28,roughness:0.72,metalness:0.12
  });

  // (3) 4 DISTINCT AUTHENTIC HK ESTATE SHOPFRONT INTERIORS (bakery/cafe, half-shutter mart, clinic/office, open dark store)
  function mkShopBay(mode){
    const tx=hk.canvas(512,512,(g,W,H)=>{
      g.fillStyle="#181a1a";g.fillRect(0,0,W,H);
      if(mode===0){
        // Warm-dim traditional HK bakery / cha chaan teng interior (dark timber counter, warm amber light, glass cabinet)
        const bg=g.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#5c4a32");bg.addColorStop(0.5,"#30261b");bg.addColorStop(1,"#1c1712");
        g.fillStyle=bg;g.fillRect(0,0,W,H);
        g.fillStyle="#fff0c4";g.fillRect(70,30,140,14);g.fillRect(300,30,140,14);
        // Warm wooden bakery counter & lit pastry display case silhouette
        g.fillStyle="#4a3424";g.fillRect(24,H*0.56,W-48,H*0.42);
        g.fillStyle="rgba(255,214,132,0.42)";g.fillRect(42,H*0.44,W-84,H*0.16);
        g.strokeStyle="#8a7a62";g.lineWidth=5;g.strokeRect(42,H*0.44,W-84,H*0.16);
        // Dark tiled back kitchen wall
        g.fillStyle="#24201c";g.fillRect(36,H*0.18,W-72,H*0.24);
      }else if(mode===1){
        // Half-closed corrugated galvanized roller shutter over dim lit convenience shop
        g.fillStyle="#262826";g.fillRect(0,0,W,H);
        g.fillStyle="#dce6e2";g.fillRect(60,H*0.56,W-120,12);
        g.fillStyle="#3a3d3b";g.fillRect(30,H*0.64,W-60,H*0.32);
        // Upper 52% corrugated grey steel roller shutter pulled halfway down!
        for(let y=0;y<H*0.52;y+=14){
          g.fillStyle=(Math.floor(y/14)%2===0)?"#6c7270":"#525856";
          g.fillRect(0,y,W,12);
          g.fillStyle="#343836";g.fillRect(0,y+12,W,2);
        }
        g.fillStyle="#8a9290";g.fillRect(0,H*0.51,W,12);
      }else if(mode===2){
        // Frosted-lower-band estate clinic / pharmacy / office interior (cool fluorescent glow, frosted glass lower half)
        g.fillStyle="#263030";g.fillRect(0,0,W,H);
        g.fillStyle="#e8f4f6";g.fillRect(80,26,W-160,16);
        g.fillStyle="#3c4a4a";g.fillRect(28,H*0.20,W-56,H*0.36);
        // Frosted translucent privacy band across lower half of glass (very common in HK estates!)
        const fr=g.createLinearGradient(0,H*0.52,0,H);
        fr.addColorStop(0,"#7e8c8c");fr.addColorStop(1,"#5a6666");
        g.fillStyle=fr;g.fillRect(0,H*0.52,W,H*0.48);
        g.fillStyle="#b8c4c2";g.fillRect(0,H*0.52,W,6);
      }else{
        // Deep-shadowed neighborhood grocery / hardware store (dark interior depth, dim overhead tube, counter & dark shelves)
        const bg=g.createLinearGradient(0,0,0,H);
        bg.addColorStop(0,"#3a3832");bg.addColorStop(0.5,"#1e1e1c");bg.addColorStop(1,"#121210");
        g.fillStyle=bg;g.fillRect(0,0,W,H);
        g.fillStyle="#f4ecd2";g.fillRect(110,28,292,14);
        // Dark metallic storage racks receding into shadow (muted realistic tones, NO bright rainbow!)
        g.fillStyle="#2e302c";g.fillRect(32,H*0.26,W*0.38,H*0.64);
        g.fillRect(W*0.58,H*0.26,W*0.34,H*0.64);
        g.fillStyle="#5a5244";
        for(const sy of [H*0.36,H*0.50,H*0.64,H*0.78]){
          g.fillRect(38,sy,W*0.34,8);g.fillRect(W*0.60,sy,W*0.30,8);
        }
      }
      // Crisp dark aluminum storefront mullion frame border
      g.strokeStyle="#282d2c";g.lineWidth=12;g.strokeRect(6,6,W-12,H-12);
    });
    tx.anisotropy=8;
    return new T.MeshStandardMaterial({
      map:tx,emissiveMap:tx,
      emissive:new T.Color(mode===0?"#ffcf84":mode===2?"#c8e2e6":"#ebd6ae"),
      emissiveIntensity:mode===1?0.18:0.34,roughness:0.68,metalness:0.08
    });
  }
  mats.shopBayMats=[mkShopBay(0),mkShopBay(1),mkShopBay(2),mkShopBay(3)];
  mats.shopInteriorMat=mats.shopBayMats[0];

  // 8G. THREE DISTINCT GLOSSY DAI PAI DONG BEVERAGE FRIDGES (56.jpg — forest green beer, silver/red mixed soda, crimson chiller — ZERO brand text!)
  function mkFridgeMat(mode){
    const tx=hk.canvas(256,512,(g,W,H)=>{
      const frameCol=mode===0?"#164428":mode===1?"#50585a":"#9e1e22";
      const headerCol=mode===0?"#1b5c34":mode===1?"#b82426":"#b01e24";
      g.fillStyle=frameCol;g.fillRect(0,0,W,H);
      // Distinct top illuminated lightbox header band
      const topG=g.createLinearGradient(0,6,W,52);
      topG.addColorStop(0,headerCol);topG.addColorStop(0.5,mode===1?"#d8dce0":headerCol);topG.addColorStop(1,frameCol);
      g.fillStyle=topG;g.fillRect(10,8,W-20,44);
      // Distinct shelf lighting & glass depth per chiller
      const bg=g.createLinearGradient(0,56,0,H-54);
      if(mode===0){ bg.addColorStop(0,"#a2bcc0");bg.addColorStop(0.5,"#68848a");bg.addColorStop(1,"#42585e"); }
      else if(mode===1){ bg.addColorStop(0,"#d4e6ec");bg.addColorStop(0.5,"#a2bec8");bg.addColorStop(1,"#7894a0"); }
      else{ bg.addColorStop(0,"#cce0ea");bg.addColorStop(0.5,"#98b4c2");bg.addColorStop(1,"#6c8694"); }
      g.fillStyle=bg;g.fillRect(16,56,W-32,H-110);
      const palettes=[
        ["#1e6a2e","#285c24","#8a5a18","#b88a22","#2c4c34","#c4a030"],
        ["#c82424","#1e68a8","#248440","#d8941c","#e0dcd0","#b84824"],
        ["#a81e22","#d22c28","#267038","#d49820","#285c94","#e2ded4"]
      ][mode];
      const nRows=mode===0?5:6;
      const stepY=Math.floor((H-126)/nRows);
      for(let row=0;row<nRows;row++){
        const ry=66+row*stepY;
        g.fillStyle="rgba(12,22,28,0.34)";g.fillRect(16,ry,W-32,12);
        g.fillStyle="#3e4a4e";g.fillRect(16,ry+stepY-10,W-32,6);
        const stepX=mode===0?22:18;
        for(let bx=22;bx<W-34;bx+=stepX){
          const idx=(row*7+mode*3+Math.floor(bx/stepX))%palettes.length;
          const isCan=(mode===1&&(row===1||row===2));
          const bh=isCan?22:(mode===0?38:33);
          const bw=isCan?12:(mode===0?14:12);
          g.fillStyle=palettes[idx];
          g.fillRect(bx,ry+stepY-10-bh,bw,bh);
          // Specular bottle highlight & neck/cap
          g.fillStyle="rgba(255,255,255,0.34)";
          g.fillRect(bx+2,ry+stepY-10-bh+2,3,bh-4);
          if(!isCan){
            g.fillStyle="#22282a";
            g.fillRect(bx+Math.floor(bw*0.25),ry+stepY-10-bh-5,Math.floor(bw*0.5),5);
          }
        }
      }
      // Crisp diagonal glossy front glass reflection streaks (56.jpg!)
      const gl=g.createLinearGradient(16,56,W-16,H-60);
      gl.addColorStop(0,"rgba(255,255,255,0.28)");gl.addColorStop(0.28,"rgba(255,255,255,0.04)");
      gl.addColorStop(0.52,"rgba(255,255,255,0.20)");gl.addColorStop(0.68,"rgba(255,255,255,0.0)");
      gl.addColorStop(1,"rgba(18,28,34,0.28)");
      g.fillStyle=gl;g.fillRect(16,56,W-32,H-110);
      g.strokeStyle=mode===1?"#c6cecc":"#7e8886";g.lineWidth=8;g.strokeRect(16,56,W-32,H-110);
      // Lower compressor louver grille
      g.fillStyle=mode===2?"#74161a":"#1a1e20";g.fillRect(16,H-48,W-32,38);
      g.fillStyle="rgba(255,255,255,0.16)";
      for(let y=H-42;y<H-14;y+=6) g.fillRect(24,y,W-48,2);
    });
    tx.anisotropy=8;
    return new T.MeshStandardMaterial({
      map:tx,emissiveMap:tx,emissive:new T.Color(mode===0?"#b8e4d4":"#d4f0ff"),
      emissiveIntensity:mode===0?0.44:0.54,roughness:0.08,metalness:0.36
    });
  }
  mats.fridgeMats=[mkFridgeMat(0),mkFridgeMat(1),mkFridgeMat(2)];
  mats.fridgeMat=mats.fridgeMats[0];

  // 8G-2. Textured Brushed-Stainless & Ceramic-Tiled Dai Pai Dong / Noodle Shop Counter (replaces plain flat grey boxes in 56/57/09.jpg!)
  const counterTex=hk.canvas(512,512,(g,W,H)=>{
    // Upper 58%: brushed stainless steel workbench, cabinet doors, recessed handles & oil patina
    const st=g.createLinearGradient(0,0,W,H*0.58);
    st.addColorStop(0,"#848d8c");st.addColorStop(0.32,"#aab4b2");st.addColorStop(0.62,"#7b8483");st.addColorStop(1,"#9aa4a2");
    g.fillStyle=st;g.fillRect(0,0,W,H*0.58);
    for(let y=0;y<H*0.58;y+=2){
      g.fillStyle=`rgba(255,255,255,${(0.03+0.03*Math.sin(y*0.8)).toFixed(3)})`;
      g.fillRect(0,y,W,1);
    }
    // Thick rolled stainless countertop lip & shadow groove
    g.fillStyle="#c4cecc";g.fillRect(0,0,W,28);
    g.fillStyle="#2e3434";g.fillRect(0,28,W,10);
    // Stainless under-counter sliding doors & recessed handles
    g.strokeStyle="#3c4444";g.lineWidth=6;
    g.strokeRect(18,52,W*0.44,H*0.44);
    g.strokeRect(W*0.52,52,W*0.44,H*0.44);
    g.fillStyle="#282e2e";
    g.fillRect(W*0.40,120,12,72);
    g.fillRect(W*0.56,120,12,72);
    // Lower 42%: weathered grey/cream ceramic mosaic tiled counter plinth + floor grime (56.jpg!)
    g.fillStyle="#6c6e68";g.fillRect(0,H*0.58,W,H*0.42);
    const pr=hk.rng(5609);
    for(let y=Math.floor(H*0.58);y<H;y+=22){
      for(let x=0;x<W;x+=22){
        const v=88+Math.floor(pr()*36);
        g.fillStyle=`rgb(${v},${v+2},${v-2})`;
        g.fillRect(x+2,y+2,18,18);
      }
    }
    const grime=g.createLinearGradient(0,H*0.82,0,H);
    grime.addColorStop(0,"rgba(18,20,18,0)");grime.addColorStop(1,"rgba(18,20,18,0.58)");
    g.fillStyle=grime;g.fillRect(0,H*0.82,W,H*0.18);
  });
  counterTex.anisotropy=8;
  mats.counterMat=new T.MeshStandardMaterial({map:counterTex,roughness:0.34,metalness:0.42});

  // 8G-3. Bright Warm Illuminated Estate Office / Health Centre Reception Interior (31.jpg, 27.jpg!)
  const officeTex=hk.canvas(512,512,(g,W,H)=>{
    g.fillStyle="#dfd9c6";g.fillRect(0,0,W,H);
    // Bright ceiling fluorescent tube banks
    g.fillStyle="#fffdf0";g.fillRect(54,20,170,18);g.fillRect(288,20,170,18);
    // Cream upper wall & warm oak reception counter
    g.fillStyle="#c8c2b0";g.fillRect(24,58,W-48,H*0.46);
    // Notice boards & service posters inside reception (31.jpg!)
    g.fillStyle="#3a6c82";g.fillRect(46,96,110,96);
    g.fillStyle="#e8ece8";g.fillRect(54,104,94,80);
    g.fillStyle="#2c6e4e";g.fillRect(W-156,96,110,96);
    g.fillStyle="#eef0e8";g.fillRect(W-148,104,94,80);
    // Warm wood/cream reception desk & glass partition
    g.fillStyle="#8a6c4c";g.fillRect(36,H*0.56,W-72,H*0.26);
    g.fillStyle="#d4cab4";g.fillRect(42,H*0.54,W-84,14);
    // Polished cream terrazzo floor with bright light reflection
    const fl=g.createLinearGradient(0,H*0.80,0,H);
    fl.addColorStop(0,"#b8b09c");fl.addColorStop(1,"#8c8472");
    g.fillStyle=fl;g.fillRect(0,H*0.80,W,H*0.20);
  });
  officeTex.anisotropy=8;
  mats.officeIntMat=new T.MeshStandardMaterial({
    map:officeTex,emissiveMap:officeTex,emissive:new T.Color("#ffefc8"),
    emissiveIntensity:0.52,roughness:0.55,metalness:0.06
  });

  // 8G-4. Pale Mint-Green Ceramic Mosaic Wall for Nam Shan Elderly Health Centre (27.jpg!)
  const healthMosTex=hk.canvas(512,512,(g,W,H)=>{
    g.fillStyle="#6c7d6e";g.fillRect(0,0,W,H);
    const pr=hk.rng(2715);
    for(let y=0;y<H;y+=16){
      for(let x=0;x<W;x+=16){
        const d=Math.floor((pr()-0.5)*24);
        g.fillStyle=`rgb(${144+d},${174+d},${148+d})`;
        g.fillRect(x+1,y+1,14,14);
      }
    }
    const baseDirt=g.createLinearGradient(0,H*0.85,0,H);
    baseDirt.addColorStop(0,"rgba(24,34,26,0)");baseDirt.addColorStop(1,"rgba(24,34,26,0.34)");
    g.fillStyle=baseDirt;g.fillRect(0,H*0.85,W,H*0.15);
  });
  healthMosTex.wrapS=healthMosTex.wrapT=T.RepeatWrapping;
  healthMosTex.repeat.set(3,1.5);
  healthMosTex.anisotropy=8;
  mats.healthMosaicMat=new T.MeshStandardMaterial({map:healthMosTex,roughness:0.62,metalness:0.08});

  // 8H. Perforated white-in-green market & sunken-court balustrade texture (05/07/08.jpg!)
  const perfTex=hk.canvas(512,256,(g,W,H)=>{
    g.fillStyle="#5d8458";g.fillRect(0,0,W,H);
    g.fillStyle="#d6dcd6";g.fillRect(16,18,W-32,H-36);
    g.fillStyle="#222a26";
    for(let y=34;y<H-30;y+=18){
      for(let x=28;x<W-28;x+=20){
        g.fillRect(x,y,8,11);
      }
    }
  });
  perfTex.wrapS=perfTex.wrapT=T.RepeatWrapping;
  perfTex.repeat.set(3,1);
  perfTex.anisotropy=8;
  mats.perfBalustrade=new T.MeshStandardMaterial({map:perfTex,roughness:0.55,metalness:0.25});

  // 8I. Nam Yiu House stair-tower precast white breeze-block ventilation screen texture (21/26.jpg)
  const breezeTex=hk.canvas(256,256,(g,W,H)=>{
    g.fillStyle="#c0ccd0";g.fillRect(0,0,W,H);
    g.fillStyle="#2c3638";
    for(let y=10;y<H;y+=32)for(let x=10;x<W;x+=32) g.fillRect(x,y,20,20);
  });
  breezeTex.wrapS=breezeTex.wrapT=T.RepeatWrapping;
  breezeTex.repeat.set(3,6);
  breezeTex.anisotropy=8;
  mats.breezeBlock=new T.MeshStandardMaterial({map:breezeTex,roughness:0.86,metalness:0.02});

  shade(mats.yellowLine,"yellow-line",`
    vec2 w=hkPos.xz;float wear=.62+.38*hsValue(w*3.8+2.);
    ${HOLD}
    outgoingLight*=wear*(.86+.18*hsValue(w*12.));
  `);
  shade(mats.courtLine,"court-line",`
    vec2 w=hkPos.xz;float wear=.46+.48*hsValue(w*4.4+7.);
    ${HOLD}
    outgoingLight*=wear*(.82+.20*hsHash(floor(w*90.)));
  `);

  // 8J. ICONIC HK BLUE-HEMMED WEATHERED TRANSLUCENT PVC STRIP / ROLL-UP WEATHER CURTAIN (膠簾: 02.jpg & 44.jpg!)
  const pvcTex=hk.canvas(256,256,(g,W,H)=>{
    g.clearRect(0,0,W,H);
    // Hazy yellowed, creased, rain-grimed semi-translucent PVC center window
    const mid=g.createLinearGradient(0,H*0.24,0,H*0.78);
    mid.addColorStop(0,"rgba(182,174,148,0.44)");
    mid.addColorStop(0.55,"rgba(198,186,152,0.52)");
    mid.addColorStop(0.85,"rgba(154,136,102,0.68)"); // Yellowed grime band along bottom of clear vinyl (02.jpg!)
    mid.addColorStop(1,"rgba(130,116,88,0.74)");
    g.fillStyle=mid;g.fillRect(0,H*0.24,W,H*0.54);
    // Diagonal hazy vinyl sheen & vertical drape folds
    for(let x=0;x<W;x+=4){
      const f=0.5+0.5*Math.sin(x*0.16+Math.sin(x*0.05)*1.8);
      g.fillStyle=`rgba(30,28,22,${(0.18*(1-f)).toFixed(3)})`;
      g.fillRect(x,H*0.24,4,H*0.54);
    }
    g.strokeStyle="rgba(240,238,225,0.34)";g.lineWidth=6;
    g.beginPath();g.moveTo(20,H*0.26);g.lineTo(135,H*0.74);g.moveTo(120,H*0.26);g.lineTo(235,H*0.74);g.stroke();
    // Iconic weathered cobalt-blue reinforced tarpaulin top & bottom hems (02.jpg center!)
    const hemTop=g.createLinearGradient(0,0,0,H*0.26);
    hemTop.addColorStop(0,"#1c568c");hemTop.addColorStop(0.6,"#276ba4");hemTop.addColorStop(1,"#164470");
    g.fillStyle=hemTop;g.fillRect(0,0,W,H*0.26);
    const hemBot=g.createLinearGradient(0,H*0.76,0,H);
    hemBot.addColorStop(0,"#184a7a");hemBot.addColorStop(0.5,"#246298");hemBot.addColorStop(1,"#153d64");
    g.fillStyle=hemBot;g.fillRect(0,H*0.76,W,H*0.24);
    // Vertical tarpaulin fold ripples & metal hanging grommets
    for(let x=0;x<W;x+=3){
      const f=0.5+0.5*Math.sin(x*0.18);
      g.fillStyle=`rgba(0,0,0,${(0.24*(1-f)).toFixed(3)})`;
      g.fillRect(x,0,3,H*0.26);g.fillRect(x,H*0.76,3,H*0.24);
    }
    g.fillStyle="#c8cecc";
    for(let x=18;x<W;x+=44){
      g.beginPath();g.arc(x,14,5,0,Math.PI*2);g.fill();
      g.fillStyle="#1a2224";g.beginPath();g.arc(x,14,2.5,0,Math.PI*2);g.fill();
      g.fillStyle="#c8cecc";
    }
  });
  pvcTex.anisotropy=8;
  mats.pvcCurtainMat=new T.MeshStandardMaterial({
    map:pvcTex,transparent:true,roughness:0.40,metalness:0.08,side:T.DoubleSide,depthWrite:false
  });

  // 8K. Heavily water-stained sagging faded teal canvas tarp for sunken mall courtyard & draped trolley (05.jpg bottom-left — linear fold creases & rain streaks, ZERO bubbles!)
  const sunkenTarpTex=hk.canvas(256,256,(g,W,H)=>{
    const pr=hk.rng(5024);
    const baseG=g.createLinearGradient(0,0,W,H);
    baseG.addColorStop(0,"#446860");baseG.addColorStop(0.5,"#52746c");baseG.addColorStop(1,"#3b5952");
    g.fillStyle=baseG;g.fillRect(0,0,W,H);
    // Fine irregular water runoff streaks & dusty grime bands along tarp slope (05.jpg!)
    for(let i=0;i<140;i++){
      const x=pr()*W, w=2+pr()*9;
      g.fillStyle=i%3===0?"rgba(94,84,66,0.18)":i%3===1?"rgba(28,40,36,0.18)":"rgba(136,150,142,0.14)";
      g.fillRect(x,0,w,H*(0.45+pr()*0.55));
    }
    // Soft woven crease ripples
    for(let x=0;x<W;x+=3){
      const f=0.5+0.5*Math.sin(x*0.16+Math.sin(x*0.045)*2.0);
      g.fillStyle=`rgba(18,22,20,${(0.20*(1-f)).toFixed(3)})`;
      g.fillRect(x,0,3,H);
    }
    // Sewn seam line & darkened dusty bottom hem
    g.fillStyle="rgba(20,26,24,0.34)";g.fillRect(0,H*0.52,W,3);
    const hem=g.createLinearGradient(0,H*0.75,0,H);
    hem.addColorStop(0,"rgba(44,40,32,0)");hem.addColorStop(1,"rgba(44,40,32,0.44)");
    g.fillStyle=hem;g.fillRect(0,H*0.75,W,H*0.25);
  });
  mats.sunkenTarpMat=new T.MeshStandardMaterial({map:sunkenTarpTex,roughness:0.92,metalness:0.02,side:T.DoubleSide});

  // 8L. Dirty rain-streaked beige upper shop awnings overlooking sunken courtyard (05.jpg top-right!)
  const dirtyAwnTex=hk.canvas(256,256,(g,W,H)=>{
    const pr=hk.rng(5025);
    const grd=g.createLinearGradient(0,0,0,H);
    grd.addColorStop(0,"#8c8476");grd.addColorStop(0.5,"#b0a89a");grd.addColorStop(1,"#787064");
    g.fillStyle=grd;g.fillRect(0,0,W,H);
    for(let i=0;i<60;i++){
      const sx=pr()*W;
      g.fillStyle=`rgba(54,46,38,${(0.12+pr()*0.22).toFixed(3)})`;
      g.fillRect(sx,0,4+pr()*12,H);
    }
    g.fillStyle="#524a40";g.fillRect(0,H-14,W,14);
  });
  mats.dirtyAwningMat=new T.MeshStandardMaterial({map:dirtyAwnTex,roughness:0.92,metalness:0.02,side:T.DoubleSide});

  // SHARP, SEMI-REFLECTIVE RECESSED APARTMENT INTERIOR BEHIND BALCONIES (brighter lived-in frames, blinds & soffits — NOT pitch black!)
  shade(mats.winDark,"win-dark-interior",`
    vec3 n=nseN,ray=hsRay();vec2 q=nseFace(hkPos,n);float fw=nseFine(q);
    vec2 bay=floor(vec2(q.x/3.6,q.y/2.66)),f=fract(vec2(q.x/3.6,q.y/2.66));
    float h=hsHash(bay+3.1),h2=hsHash(bay+17.4),h3=hsHash(bay+41.7);
    float isLower=step(f.y,.36);
    vec3 cavityCol=mix(vec3(.095,.104,.100),vec3(.165,.175,.168),smoothstep(.04,.34,f.y)*(.7+.3*h));
    // Sunlit concrete soffit strip at very top of window recess (f.y > 0.86)
    float isSoffit=step(.86,f.y);
    vec3 room=mix(vec3(.042,.050,.052),vec3(.086,.096,.094),h);
    float inWin=step(.36,f.y)*step(f.y,.88)*step(.04,f.x)*step(f.x,.96);
    float hasBlind=step(.55,h3);
    float blindSlat=step(.48,fract(f.y*42.))*hasBlind*step(f.y,.86)*step(.44,f.y);
    float curt=step(.38,h2)*(1.-hasBlind)*step(f.x,.24+.36*h)*inWin;
    float fold=.80+.20*sin(f.x*64.);
    vec3 curtCol=(h<.35?vec3(.28,.25,.21):h<.70?vec3(.20,.26,.28):vec3(.30,.22,.20))*fold;
    room=mix(room,curtCol,curt*.82);
    room=mix(room,vec3(.34,.37,.36),blindSlat*.72*inWin);
    vec3 rSky=hsSoft(hkPos,reflect(ray,n),.08);
    float fres=pow(1.-abs(dot(n,ray)),2.6);
    room+=rSky*vec3(.24,.28,.30)*(.10+.28*fres)*inWin*hkStrength*(1.-nseNight*.7);
    float bwX=max(.005,fw*.38),bwY=max(.006,fw*.48);
    float mX=1.-smoothstep(bwX,bwX*2.2,abs(fract(f.x*4.)-.5));
    float mY=1.-smoothstep(bwY,bwY*2.2,abs(f.y-.68));
    float outerF=max(1.-smoothstep(bwX*1.5,bwX*3.0,min(abs(f.x-.04),abs(f.x-.96))),
                     1.-smoothstep(bwY*1.5,bwY*3.0,min(abs(f.y-.36),abs(f.y-.88))));
    float grille=1.-smoothstep(bwX*.8,bwX*1.8,abs(fract(f.x*14.)-.5));
    room=mix(room,vec3(.48,.52,.52),clamp(max(max(mX,mY),outerF)*.82,0.,1.)*inWin);
    room=mix(room,vec3(.28,.32,.32),grille*.46*inWin);
    vec3 finalCol=mix(mix(room,vec3(.26,.28,.27),isSoffit*.75),cavityCol,isLower);
    outgoingLight=mix(outgoingLight,finalCol,step(abs(n.y),.65)*.94);
  `);

  return {
    street,
    roadside,
    setNight(isNight){
      night.value=isNight?1:0;
      mats.mallLobbyMat.emissiveIntensity=isNight?1.55:0.55;
      mats.lobbyIntMat.emissiveIntensity=isNight?0.85:0.28;
      for(let i=0;i<mats.shopBayMats.length;i++){
        mats.shopBayMats[i].emissiveIntensity=isNight?(i===1?0.55:1.15):(i===1?0.18:0.34);
      }
      for(let i=0;i<mats.fridgeMats.length;i++){
        mats.fridgeMats[i].emissiveIntensity=isNight?1.25:(i===0?0.44:0.54);
      }
      mats.officeIntMat.emissiveIntensity=isNight?1.10:0.52;
    }
  };
};
