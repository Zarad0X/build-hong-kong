// Hong Kong Stadium close-tier procedural materials & metric shaders (loaded on demand in close/).
// Eliminates bare flat-colour surfaces across seats, natural warm turf, PTFE membrane, weathered
// tie-holed concrete, smooth thrust-block concrete, sage-grey & central terracotta grand stairs,
// brick forecourt, aligned Eastern Hospital Road asphalt & So Kon Po valley ground, with seamless
// dark-map perimeter and road-end fading on mapExterior (zero hard-cut floating slab!).
window.hkStadiumSurfaces=({T,hk,M,atlas})=>{
  const street=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":"viewer"});
  const nightU={value:0};
  const DECL=street.STREET+`
    uniform float hksNight;
    vec3 hksNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define hksN hksNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 hksFace(vec3 p,vec3 n){return abs(n.y)>.68?p.xz:abs(n.x)>abs(n.z)?vec2(-sign(n.x)*p.z,p.y):vec2(sign(n.z)*p.x,p.y);}
    float hksFw(vec2 p){return max(length(fwidth(p)),1e-4);}
    // Smooth distance-based fade toward dark basemap (vec3(.014,.032,.041)) strictly at true outer perimeter on mapExterior.
    float hksMapFade(vec3 p){
      float northFade=smoothstep(144.,156.,p.z);
      float forecourtWing=smoothstep(48.,66.,abs(p.x))*smoothstep(86.,116.,p.z);
      float valleyRim=smoothstep(94.,114.,length(vec2(p.x*1.02,p.z+16.)))*(1.-smoothstep(74.,102.,p.z));
      return clamp(max(northFade,max(forecourtWing,valleyRim)),0.,1.);
    }`;
  const shade=(mat,key,body,extra="",more={})=>hk.shader(mat,"hks-"+key+(atlas?"-atlas":""),body,{...street.uniforms(),hksNight:nightU,...more},DECL+extra);

  // =========================================================================
  // 1. SATIN PAINTED & BRUSHED ARCHITECTURAL METALS (01.jpg, 02.jpg, 10.jpg, 35.jpg)
  // =========================================================================
  street.steel(M.galvSteel,{tint:[.62,.64,.66],blur:.14,wave:.025,grain:.45,key:"hks-galv"});
  hk.satin(M.archSteel,.42);
  hk.satin(M.subTruss,.38);
  hk.satin(M.scoreHousing,.36);
  hk.satin(M.scoreBack,.24);
  hk.satin(M.darkSteel,.24);
  hk.satin(M.goldBronze,.42);
  hk.satin(M.canopyDark,.22);

  // =========================================================================
  // 2. DOUBLY-CURVED WHITE PTFE TENSILE FABRIC ROOF MEMBRANE
  // =========================================================================
  shade(M.ptfe,"ptfe",`
    vec3 n=hksN;
    float zBay=abs(fract((hkPos.z+88.48)/14.7467)-.5)*14.7467;
    float pSeam=abs(fract(hkPos.z/2.458)-.5)*2.458;
    float fw=hksFw(hkPos.xz);
    float baySeam=(1.-smoothstep(.04,.11+fw,zBay))*min(1.,.18/(fw+.05));
    float weld=(1.-smoothstep(.012,.03+fw,pSeam))*min(1.,.08/(fw+.02));
    float eaveWear=smoothstep(68.,89.,abs(hkPos.x));
    float rain=hsValue(vec2(hkPos.z*.9,hkPos.x*.18+3.))*.65+hsValue(hkPos.xz*.28)*.35;
    vec3 tone=vec3(.985,.99,.975)*(.95+.06*hsValue(hkPos.xz*.15));
    tone=mix(tone,tone*vec3(.88,.89,.85),eaveWear*smoothstep(.42,.82,rain)*.40);
    tone*=1.-.09*baySeam-.04*weld;
    tone*=mix(vec3(1.),vec3(.91,.90,.85),smoothstep(.15,.75,-n.y));
    outgoingLight*=tone;`);

  // =========================================================================
  // 3. 40,000-SEAT DEEP FOREST-GREEN STADIUM BOWL SHADER (13.jpg, 10.jpg, 24.jpg, 31.jpg)
  // =========================================================================
  const SEAT_GLSL=`
    vec3 n=hksN;
    bool endStand=abs(hkPos.z)>61.&&abs(hkPos.x)<52.;
    float along=endStand?hkPos.x:hkPos.z;
    float rowPhase=hkPos.y/.435;
    float rowId=floor(rowPhase),rf=fract(rowPhase);
    float seatPhase=along/.50;
    float seatId=floor(seatPhase),sf=fract(seatPhase);
    float fw=max(hksFw(vec2(along,hkPos.y)),1e-4);
    float closeRow=1.-smoothstep(.10,.46,fw);
    float closeSeat=1.-smoothstep(.04,.22,fw);
    float hSeat=hsHash(vec2(seatId,rowId));
    float hRow=hsHash(vec2(rowId,7.3));
    // Muted weathered concrete step tread (subtle contrast — never neon white stripes!)
    vec3 concRatio=vec3(1.52,1.22,1.34)*(.90+.16*hsValue(vec2(along*.8,rowId*1.7)));
    // Deep molded Hong Kong Stadium dark forest-green bucket seats
    float gap=1.-smoothstep(.05,.12,min(sf,1.-sf));
    float bucketShade=.64+.44*smoothstep(.34,.86,rf)-.32*gap*closeSeat;
    vec3 seatRatio=mix(vec3(.76,.92,.82),vec3(1.08,1.16,1.02),hSeat*.65+.35*hRow)*bucketShade;
    seatRatio+=vec3(.12,.20,.15)*smoothstep(.78,.92,rf)*(1.-gap*.85)*closeSeat;
    vec3 pat=mix(concRatio,vec3(.30,.34,.32),smoothstep(.18,.24,rf));
    pat=mix(pat,seatRatio,smoothstep(.28,.36,rf));
    pat=mix(pat,concRatio*.70,smoothstep(.92,.97,rf));
    float farBand=.84+.24*smoothstep(.20,.75,rf);
    vec3 farRatio=vec3(.92,1.00,.95)*farBand*(.92+.14*hsValue(hkPos.xz*.09));
    vec3 finalRatio=mix(farRatio,pat,closeRow);
    float isSlope=smoothstep(.15,.45,abs(n.y));
    outgoingLight*=mix(vec3(.86+.14*hsValue(hkPos.xz*.4)),finalRatio,isSlope);`;
  shade(M.seatGreen,"seat-main",SEAT_GLSL);
  shade(M.seatGreenDark,"seat-exec",SEAT_GLSL);

  // =========================================================================
  // 4. WEATHERED GREY CONCRETE RADIAL AISLES (10.jpg, 24.jpg)
  // =========================================================================
  shade(M.aisleGrey,"aisle",`
    vec3 n=hksN;
    float stepP=hkPos.y/.218;
    float sf=fract(stepP),fw=max(fwidth(hkPos.y),1e-4);
    float near=1.-smoothstep(.02,.12,fw);
    float nosing=(1.-smoothstep(.0,.09,min(sf,1.-sf)))*near;
    float treadWear=.84+.18*hsValue(hkPos.xz*1.9)-.16*nosing;
    outgoingLight*=treadWear;`);

  // =========================================================================
  // 5. NATURAL WARM SUBTROPICAL MOWN FOOTBALL TURF (10.jpg, 13.jpg, 24.jpg)
  //    30 finer mown stripes in natural olive-warm grass greens (ZERO neon saturation!)
  // =========================================================================
  const turfTex=hk.canvas(1024,1024,(ctx,w,h)=>{
    ctx.fillStyle="#527639";ctx.fillRect(0,0,w,h);
    const bands=30;
    for(let i=0;i<bands;i++){
      ctx.fillStyle=i%2?"#5c8140":"#4a6c34";
      ctx.fillRect(0,i*(h/bands),w,h/bands+1);
    }
    const r=hk.rng(551);
    for(let i=0;i<260;i++){
      const x=r()*w,y=r()*h,rad=14+r()*42;
      const g=ctx.createRadialGradient(x,y,2,x,y,rad);
      g.addColorStop(0,r()<.5?"rgba(136,168,84,.08)":"rgba(34,58,24,.09)");
      g.addColorStop(1,"rgba(0,0,0,0)");
      ctx.fillStyle=g;ctx.fillRect(x-rad,y-rad,rad*2,rad*2);
    }
    for(let i=0;i<6000;i++){
      ctx.fillStyle=i%2?"rgba(168,195,112,.07)":"rgba(24,48,20,.09)";
      ctx.fillRect(r()*w,r()*h,2,2);
    }
  });
  turfTex.wrapS=turfTex.wrapT=T.RepeatWrapping;turfTex.anisotropy=8;
  M.turf.map=turfTex;M.turf.color.setHex(0xffffff);M.turf.needsUpdate=true;
  shade(M.turf,"turf",`
    vec2 q=hkPos.xz;float fw=hksFw(q),near=1.-smoothstep(.008,.06,fw);
    float blade=(hsValue(q*28.)-.5)*.14+(hsValue(q*9.)-.5)*.08;
    float gm=exp(-length(vec2(q.x,abs(q.y)-49.5))*.18);
    outgoingLight*=1.+blade*near;
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.06,.96,.80),gm*.22);`);

  shade(M.apronDark,"apron",`
    vec2 q=hkPos.xz;float fw=hksFw(q),near=1.-smoothstep(.006,.04,fw);
    float g=hsValue(q*1.8)*.5+hsValue(q*11.)*.3+hsValue(q*45.)*.2;
    float edge=min(abs(abs(q.x)-39.0),abs(abs(q.y)-66.0));
    float drain=1.-smoothstep(.15,.42,edge);
    outgoingLight*=mix(.84+.26*g,1.15,drain*.40);
    outgoingLight*=1.+near*(hsHash(floor(q*120.))-.5)*.14;`);

  // =========================================================================
  // 6. ARCHITECTURAL WEATHERED TIE-HOLED CONCRETE + SMOOTH THRUST-BLOCK CONCRETE
  //    (34.jpg, 35.jpg, 37.jpg, 02.jpg, 28.jpg, 13.jpg)
  // =========================================================================
  const CONC_GLSL=`
    vec3 n=hksN;vec2 q=hksFace(hkPos,n);float fw=hksFw(q),near=1.-smoothstep(.004,.032,fw);
    vec2 s=vec2(2.4,1.2),g=q/s,id=floor(g),f=fract(g),r=min(f,1.-f)*s;
    float joint=(1.-smoothstep(.003,.011+fw,min(r.x,r.y)))*min(1.,.022/(fw+.006));
    // Authentic formwork tie-holes (clearly visible in 35.jpg & 37.jpg!)
    vec2 tieD=abs(f-vec2(.5,.5))-vec2(.28,.24);
    float tie=(1.-smoothstep(.016,.032+fw,length(tieD*s)))*near*step(abs(n.y),.65);
    float mottle=hsValue(q*.32)*.55+hsValue(q*1.4+3.)*.45;
    float tone=.90+.10*hsHash(id)+.12*(mottle-.5)+near*.10*(hsValue(q*24.)-.5);
    // Hong Kong subtropical rain streaks & mould weathering along vertical concrete faces
    float rain=smoothstep(.42,.80,hsValue(vec2(q.x*2.6,hkPos.y*.06+2.))*.62+hsValue(vec2(q.x*9.5,hkPos.y*.22))*.38);
    tone*=1.-.26*rain*step(abs(n.y),.68);
    tone*=mix(.76,1.,smoothstep(0.,1.5,hkPos.y));
    tone*=1.-.20*joint-.32*tie;
    vec3 tint=mix(vec3(1.01,.99,.95),vec3(.92,.93,.90),rain*.55);
    outgoingLight*=tone*tint;`;
  shade(M.concrete,"conc-main",CONC_GLSL);
  shade(M.concreteWhite,"conc-white",CONC_GLSL);
  shade(M.concreteDark,"conc-dark",CONC_GLSL+(atlas?`
    float kerbEnd=step(hkPos.y,.25)*step(130.,hkPos.z)*max(smoothstep(34.,62.,abs(hkPos.x)),smoothstep(144.,155.,hkPos.z));
    outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),clamp(kerbEnd,0.,1.)*.98);`:""));
  shade(M.beigePlant,"conc-beige",CONC_GLSL);

  // Smooth warm-grey fair-faced mottled concrete for the 4 arch thrust blocks (02.jpg, 28.jpg, 30.jpg — ZERO tile grid!)
  shade(M.concreteThrust,"conc-thrust",`
    vec3 n=hksN;vec2 q=hksFace(hkPos,n);float fw=hksFw(q),near=1.-smoothstep(.003,.028,fw);
    float m1=hsValue(q*.45+1.3),m2=hsValue(q*1.9+4.7),m3=hsValue(q*8.5+9.1);
    float rain=smoothstep(.44,.84,hsValue(vec2(q.x*3.4,hkPos.y*.09+1.5))*.65+hsValue(vec2(q.x*12.,hkPos.y*.32))*.35);
    float tone=.86+.18*m1+.10*(m2-.5)+near*.09*(m3-.5);
    tone*=1.-.22*rain;
    tone*=mix(.78,1.,smoothstep(0.,1.6,hkPos.y));
    vec3 warm=mix(vec3(1.03,.99,.92),vec3(.88,.89,.86),rain*.6);
    outgoingLight*=tone*warm;`);

  // =========================================================================
  // 7. AUTHENTIC SAGE-GREY & CENTRAL DARK TERRACOTTA GRAND STAIRS (03.jpg, 28.jpg, 30.jpg, 32.jpg)
  //    Small uniform ceramic tiles with subtle low-contrast anti-slip nosing (ZERO B&W zebra stripes!)
  // =========================================================================
  const TILE_STAIR=(tileSize,tintVar)=>`
    vec3 n=hksN;vec2 q=hksFace(hkPos,n);float fw=hksFw(q),near=1.-smoothstep(.003,.024,fw);
    vec2 g=q/${tileSize.toFixed(3)},id=floor(g),r=min(fract(g),1.-fract(g))*${tileSize.toFixed(3)};
    float grout=(1.-smoothstep(.0025,.0075+fw,min(r.x,r.y)))*min(1.,.014/(fw+.004));
    float h=hsHash(id);
    float rib=step(.5,fract(q.y*34.))*.035*near;
    float wear=.90+.14*hsValue(q*.42)+(${tintVar.toFixed(2)}*(h-.5)+rib)*near;
    outgoingLight*=wear*(1.-.28*grout);`;
  shade(M.stairCenter,"stair-center",TILE_STAIR(.20,.12));
  shade(M.stairCenterRiser,"stair-center-r",TILE_STAIR(.20,.10));
  shade(M.stairWing,"stair-wing",TILE_STAIR(.20,.09));
  shade(M.stairWingRiser,"stair-wing-r",TILE_STAIR(.20,.08));

  // Weathered warm-grey square mid-landing & promenade pavers + seamless dark-map fade on mapExterior
  shade(M.graniteLanding,"landing",`
    vec2 q=hkPos.xz;float fw=hksFw(q),near=1.-smoothstep(.004,.025,fw);
    vec2 g=q/.36,id=floor(g),r=min(fract(g),1.-fract(g))*.36;
    float grout=(1.-smoothstep(.003,.009+fw,min(r.x,r.y)))*min(1.,.016/(fw+.005));
    float h=hsHash(id);
    float bay=min(min(fract(q.x/4.8),1.-fract(q.x/4.8)),min(fract(q.y/4.8),1.-fract(q.y/4.8)))*4.8;
    float expJ=(1.-smoothstep(.008,.018+fw,bay))*min(1.,.025/(fw+.008));
    outgoingLight*=(.88+.14*hsValue(q*.35)+near*.09*(h-.5))*(1.-.24*grout-.28*expJ);
    ${atlas?"outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),hksMapFade(hkPos)*.96);":""}`);

  // =========================================================================
  // 8. EASTERN HOSPITAL ROAD FORECOURT BRICK & ALIGNED ASPHALT + SEAMLESS DARK-MAP FADE
  // =========================================================================
  shade(M.brickWalk,"brick-walk",`
    vec2 q=hkPos.xz;float fw=hksFw(q),near=1.-smoothstep(.004,.024,fw);
    vec2 s=vec2(.22,.11),g=q/s;g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;
    float grout=(1.-smoothstep(.003,.008+fw,min(r.x,r.y)))*min(1.,.014/(fw+.004));
    float h=hsHash(id);
    vec3 col=mix(vec3(.82,.78,.74),vec3(1.08,.94,.86),h)*(.84+.24*hsValue(q*.32));
    col*=1.-.18*smoothstep(.58,.86,hsValue(q*vec2(.9,1.2)+4.));
    col*=1.-.38*grout*near;
    outgoingLight*=col;
    ${atlas?"outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),hksMapFade(hkPos)*.96);":""}`);

  shade(M.asphalt,"asphalt",`
    vec2 q=hkPos.xz;float fw=hksFw(q),near=1.-smoothstep(.004,.025,fw);
    float grit=hsValue(q*14.)*.45+hsValue(q*55.)*.35+hsValue(q*1.2)*.20;
    float patch0=step(.78,hsHash(floor(q/vec2(7.,4.))));
    float wheel=1.-.12*smoothstep(.65,.12,abs(fract((q.y-139.)/3.4)-.5)*3.4);
    outgoingLight*=(.84+.26*grit)*mix(1.,.82,patch0*.42)*wheel*(1.+near*.12*(hsHash(floor(q*140.))-.5));
    ${atlas?"float ef=max(smoothstep(34.,62.,abs(hkPos.x)),smoothstep(144.,155.,hkPos.z));float rf=smoothstep(92.,112.,length(vec2(hkPos.x*1.02,hkPos.z+16.)))*(1.-smoothstep(74.,104.,hkPos.z));outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),clamp(max(ef,rf),0.,1.)*.98);":""}`);

  // =========================================================================
  // 9. SO KON PO HILLSIDE WOODLAND FLOOR, RED SLATS, EXECUTIVE LOUNGE & TACTILE
  // =========================================================================
  shade(M.hillGrass,"hill-ground",`
    vec2 q=hkPos.xz;float fw=hksFw(q),near=1.-smoothstep(.008,.09,fw);
    float n1=hsValue(q*.16),n2=hsValue(q*.62+5.),n3=hsValue(q*2.6+9.);
    float clump=hsValue(q*6.8+1.7)*.60+hsValue(q*17.5+4.3)*.40;
    float blade=(hsHash(floor(q*32.))-.5)*.22+(hsValue(q*26.+7.)-.5)*.18;
    // Rich mottled subtropical woodland undergrowth, tufted grass blades, damp moss & dark leaf litter (90/135/225/270 deg!)
    vec3 moss=mix(vec3(.52,.66,.42),vec3(.92,.90,.56),n1);
    moss=mix(moss,vec3(.42,.36,.25),smoothstep(.44,.82,n2)*.66);
    moss=mix(moss,vec3(.66,.78,.46),smoothstep(.52,.84,clump)*.42*near);
    moss*=.70+.38*n3+.22*(clump-.5)+blade*near;
    // Natural deep canopy-shadow darkening toward outer woodland rim so perimeter blends softly under trees
    float rRim=smoothstep(94.,112.,length(vec2(hkPos.x*1.02,hkPos.z+16.)));
    moss*=mix(1.,.64,rRim);
    outgoingLight*=moss;
    ${atlas?"outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),smoothstep(94.,112.,length(vec2(hkPos.x*1.02,hkPos.z+16.)))*.97);":""}`);

  shade(M.stadiumRed,"red-slats",`
    vec3 n=hksN;float fw=max(fwidth(hkPos.y),1e-4),near=1.-smoothstep(.004,.025,fw);
    float slat=fract(hkPos.y/.14);
    float groove=1.-smoothstep(.08,.22,slat);
    float isGate=step(5.8,hkPos.y)*step(abs(n.y),.65);
    outgoingLight*=mix(1.,.74+.28*slat-.36*groove*near,isGate);
    outgoingLight*=.92+.12*hsValue(hkPos.xz*1.4+hkPos.y);`);

  shade(M.signGreen,"sign-green",`
    vec2 q=hksFace(hkPos,hksN);
    outgoingLight*=.90+.14*hsValue(q*2.2);`);

  shade(M.execLounge,"exec-lounge",`
    vec2 q=hksFace(hkPos,hksN);
    float bay=smoothstep(.02,.08,abs(fract(q.x/4.8)-.5));
    float wallTone=.82+.22*hsValue(q*.8);
    outgoingLight*=wallTone*(.82+.18*bay);`);

  shade(M.tactileYellow,"tactile",`
    vec2 q=hkPos.xz;float fw=hksFw(q),near=1.-smoothstep(.003,.015,fw);
    vec2 f=fract(q/.065)-.5;
    float bump=1.-smoothstep(.18,.34,length(f));
    outgoingLight*=.88+.16*bump*near+.08*(hsValue(q*1.8)-.5);`);

  shade(M.pitchLine,"pitch-line",`
    outgoingLight*=.92+.10*hsValue(hkPos.xz*3.5);`);

  // =========================================================================
  // 10. TWIN SOUTH STAND GIANT SCOREBOARDS & LINEAR BOARDS (ZERO UNVERIFIED TEXT!)
  // =========================================================================
  const makeLedTex=(cols,rows,accent)=>hk.canvas(512,320,(ctx,w,h)=>{
    ctx.fillStyle="#222830";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=4){
      ctx.fillStyle=y%8?"#2a313a":"#181d24";
      ctx.fillRect(0,y,w,2);
    }
    ctx.strokeStyle="rgba(10,13,18,.78)";ctx.lineWidth=3;
    for(let i=1;i<cols;i++){ctx.beginPath();ctx.moveTo(i*w/cols,0);ctx.lineTo(i*w/cols,h);ctx.stroke();}
    for(let j=1;j<rows;j++){ctx.beginPath();ctx.moveTo(0,j*h/rows);ctx.lineTo(w,j*h/rows);ctx.stroke();}
    const r=hk.rng(accent);
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      ctx.fillStyle=`rgba(255,255,255,${(r()*.045).toFixed(3)})`;
      ctx.fillRect(i*w/cols+2,j*h/rows+2,w/cols-4,h/rows-4);
    }
  });
  const ledNightTex=hk.canvas(512,320,(ctx,w,h)=>{
    const g=ctx.createLinearGradient(0,0,0,h);
    g.addColorStop(0,"#142a46");g.addColorStop(.5,"#1c4870");g.addColorStop(1,"#163826");
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    ctx.fillStyle="rgba(255,212,92,.45)";ctx.fillRect(24,24,w-48,26);
    ctx.fillStyle="rgba(220,54,54,.40)";ctx.fillRect(24,68,w*.42,110);
    ctx.fillStyle="rgba(90,190,255,.35)";ctx.fillRect(w*.54,68,w*.42,110);
    ctx.fillStyle="rgba(92,210,104,.45)";ctx.fillRect(24,196,w-48,100);
    for(let y=0;y<h;y+=4){ctx.fillStyle="rgba(0,0,0,.35)";ctx.fillRect(0,y,w,1);}
  });
  const ledATex=makeLedTex(8,6,11),ledBTex=makeLedTex(10,6,29);
  M.scoreScreenA.map=ledATex;M.scoreScreenA.emissiveMap=ledNightTex;M.scoreScreenA.emissive.setHex(0xffffff);M.scoreScreenA.color.setHex(0xffffff);M.scoreScreenA.needsUpdate=true;
  M.scoreScreenB.map=ledBTex;M.scoreScreenB.emissiveMap=ledNightTex;M.scoreScreenB.emissive.setHex(0xffffff);M.scoreScreenB.color.setHex(0xffffff);M.scoreScreenB.needsUpdate=true;

  const linDayTex=hk.canvas(512,48,(ctx,w,h)=>{
    ctx.fillStyle="#161b20";ctx.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=8){ctx.fillStyle="#222a32";ctx.fillRect(x,2,6,h-4);}
  });
  const linNightTex=hk.canvas(512,48,(ctx,w,h)=>{
    ctx.fillStyle="#101518";ctx.fillRect(0,0,w,h);
    for(let x=8;x<w-8;x+=14){
      ctx.fillStyle=(x%42<14)?"#46e46a":"#f4b840";
      ctx.fillRect(x,10,8,28);
    }
  });
  M.linearScreen.map=linDayTex;M.linearScreen.emissiveMap=linNightTex;M.linearScreen.emissive.setHex(0xffffff);M.linearScreen.color.setHex(0xffffff);M.linearScreen.needsUpdate=true;

  return {
    setNight(isNight){
      nightU.value=isNight?1:0;
      M.concreteWhite.emissive.setHex(isNight?0x22262b:0x000000);
      M.concreteWhite.emissiveIntensity=isNight?.14:0.0;
    }
  };
};
