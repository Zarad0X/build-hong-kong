// Close-tier procedural GLSL materials for Murray House & Blake Pier at Stanley.
// Calibrated to 2013–2026 dated photographs: 3D triplanar speckled granite coastal boulders
// (zero stretched bands) + wet tidal algae line, weathered dark grey-brown deep-ridged Chinese
// barrel-tile roof & soot-weathered chimneys, satin sky-reflecting Blake Pier cast iron & warm
// golden wood-plank coffer ceiling, flush dark-grey paving bands baked into rough buff-grey
// granite promenade/pier slabs, aligned flat-arch voussoirs, polished reflective dark granite
// veranda checkerboard floors, bright vaulted ceilings, and rocky coastal woodland terrain.
window.murrayHouseSurfaces=(kit,ctx)=>{
  const {hk}=kit;
  const {
    onMap,atlas,graniteAshlar,graniteCol,graniteTrim,graniteDark,plasterWall,plasterVault,
    mahogany,ironDark,tileRoof,tileHip,ridgeBuff,promPave,promDark,checkerFloor,concreteDark,
    steelLight,bpIron,bpSteel,bpRoofMat,bpGableLight,bpCeiling,bpDeck,bpFender,bpGranite,
    bpCorridorWall,winGlass,hillGreen,rockBedMat,rockMats
  }=ctx;

  const street=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":"viewer"});
  const nightUniform={value:0};

  // Shared GLSL helpers: local normal, face-aligned coords, 3D triplanar noise (zero slope stretching!),
  // anti-aliased mortar joints, cornice rainwater streaks, and authentic column-base night uplighting!
  const DECL=`
    uniform mat4 hkLocal;
    uniform float mhNight;
    float mhHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float mhVal(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(mhHash(i),mhHash(i+vec2(1.,0.)),f.x),mix(mhHash(i+vec2(0.,1.)),mhHash(i+vec2(1.,1.)),f.x),f.y);}
    vec3 mhNrm(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define mhN mhNrm(inverseTransformDirection(normal,viewMatrix))
    vec2 mhFace(vec3 p,vec3 n){return abs(n.y)>.68?p.xz:vec2(dot(p.xz,normalize(vec2(n.z,-n.x)+vec2(1e-5,0.))),p.y);}
    // True 3D triplanar blend so curved/sloped boulders & hillsides NEVER stretch into wood-grain stripes!
    float mhTriVal(vec3 p,vec3 n,float s){
      vec3 w=pow(abs(n),vec3(4.))+1e-4;w/=dot(w,vec3(1.));
      return w.x*mhVal(p.yz*s)+w.y*mhVal(p.xz*s)+w.z*mhVal(p.xy*s);
    }
    float mhTriHash(vec3 p,vec3 n,float s){
      vec3 w=pow(abs(n),vec3(4.))+1e-4;w/=dot(w,vec3(1.));
      return w.x*mhHash(floor(p.yz*s))+w.y*mhHash(floor(p.xz*s))+w.z*mhHash(floor(p.xy*s));
    }
    float mhJoint(vec2 d,float w,float fw){return (1.-smoothstep(w*.45,w*.55+fw,min(d.x,d.y)))*min(1.,(w*1.2)/(fw+.006));}
    // Vertical rain & soot streaks running down beneath Murray House ledges & cornices (01.jpg, 29.jpg, 32.jpg)
    float mhStreaks(vec3 p,vec2 q){
      float e[5];e[0]=19.20;e[1]=18.45;e[2]=13.55;e[3]=8.75;e[4]=6.95;
      float a=mhVal(vec2(q.x*4.6,p.y*.06+2.)),b=mhVal(vec2(q.x*1.2,7.)),c=mhVal(vec2(q.x*15.,p.y*.38)),r=0.;
      float reach=.22+2.05*a*a*b,wet=smoothstep(.38,.78,a*.58+c*.26+b*.24);
      for(int i=0;i<5;i++){float d=e[i]-p.y;if(d>0.&&d<2.6)r=max(r,wet*.82*(1.-smoothstep(0.,reach,d))+.28*exp(-d*7.0));}
      return r;
    }
    // Authentic warm golden column-base & pier-base upward architectural floodlighting at night (18.jpg, 41.jpg!)
    vec3 mhNightWash(vec3 p,vec3 n){
      if(mhNight<.5||p.x<-35.||p.x>35.||abs(p.z)>15.||p.y<4.3||p.y>19.4)return vec3(0.);
      float gf=smoothstep(4.6,5.2,p.y)*exp(-max(p.y-5.1,0.)*.62);
      float f1=smoothstep(8.7,9.0,p.y)*exp(-max(p.y-8.9,0.)*.82);
      float f2=smoothstep(13.5,13.8,p.y)*exp(-max(p.y-13.7,0.)*.88);
      float colPulse=.45+.55*pow(.5+.5*cos((p.x+1.96)*1.72),3.);
      float glow=gf*1.15+f1*1.05*colPulse+f2*.88*colPulse;
      return vec3(1.0,.74,.36)*glow*mix(1.,.20,abs(n.y));
    }
    // Smooth landward edge fade into dark MapLibre basemap land (#182f3a -> linear .009,.028,.042)
    float mhMapLandFade(vec3 p){
      float north=smoothstep(38.5,48.5,p.x);
      float west=smoothstep(-13.8,-24.2,p.z);
      float sw=smoothstep(-45.0,-54.0,p.x)*smoothstep(14.5,-2.0,p.z);
      return clamp(max(north,max(west,sw)),0.,1.);
    }
  `;

  const HOLD=`
    float lum0=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.65);
    vec3 n=mhN;vec2 q=mhFace(hkPos,n);
    float fw=max(length(fwidth(q))*.7,1e-4),near=1.-smoothstep(.005,.034,fw);
  `;
  const shade=(m,key,code,extra={})=>hk.shader(m,"mh-"+key,HOLD+code,{mhNight:nightUniform,...extra},DECL);

  // 1. MURRAY HOUSE RUSTICATED NUMBERED-BLOCK HONG KONG GRANITE ASHLAR (01.jpg, 31.jpg, 32.jpg!)
  //    Aligned radiating flat-arch voussoirs strictly inside the single lintel course over doorway openings!
  shade(graniteAshlar,"ashlar-v3",`
    float cH=0.44,cW=0.94;
    float yRel=hkPos.y-4.10;
    float row=floor(yRel/cH);
    float shift=mod(row,2.)*.5+mhHash(vec2(row,3.1))*.12;
    float col=floor(q.x/cW+shift);
    vec2 f=vec2(fract(q.x/cW+shift),fract(yRel/cH));
    vec2 d=min(f,1.-f)*vec2(cW,cH);
    float isWall=step(abs(n.y),.65);
    // Cleanly bounded single-course radiating flat-arch voussoirs directly above G/F doorway lintels (y = 7.64..8.22 m, 31.jpg, 32.jpg!)
    float inLintel=step(7.64,hkPos.y)*step(hkPos.y,8.20)*isWall;
    float bayPitch=abs(n.x)>.65?4.04:3.59;
    float bayOff=abs(n.x)>.65?(hkPos.z+10.10):(hkPos.x+31.04);
    float bLocal=fract(bayOff/bayPitch)-.5;
    float inOpening=step(abs(bLocal),.34)*inLintel;
    // Only horizontal bed joints at lintel top/bottom + clean radiating wedge joints within opening (zero mismatched vertical seams!)
    float hBed=mhJoint(vec2(9.,min(abs(hkPos.y-7.65),abs(hkPos.y-8.19))),.018,fw)*inOpening;
    float angU=(bLocal*bayPitch)/max(0.55+(hkPos.y-7.65)*0.48,0.4);
    float vFrac=fract(angU/0.46+.5);
    float vJoin=mhJoint(vec2(min(vFrac,1.-vFrac)*0.46,9.),.015,fw)*inOpening;
    float regJoint=mhJoint(d,.020,fw)*(1.-inOpening);
    float joint=max(regJoint,max(hBed,vJoin));
    // Crisp beveled edge highlight & lower mortar shadow
    float bevelHi=smoothstep(.010,.032,f.y*cH)*(1.-smoothstep(.032,.075,f.y*cH))*isWall*near*(1.-inOpening);
    float bevelLo=smoothstep(.010,.030,(1.-f.y)*cH)*(1.-smoothstep(.030,.070,(1.-f.y)*cH))*isWall*near*(1.-inOpening);
    // Numbered-block stone tonal variation + bold coarse Hong Kong granite salt-and-pepper biotite speckle
    float h1=mhHash(vec2(col,row)),h2=mhHash(vec2(col*3.7+11.,row*5.3+2.));
    vec3 blkTone=mix(vec3(.86,.88,.92),vec3(1.12,1.03,.91),h1)*(.82+.30*h2);
    float speck=(mhHash(floor(q*145.))-.5)*.30+(mhVal(q*44.)-.5)*.20+(mhVal(q*11.)-.5)*.12;
    float run=mhStreaks(hkPos,q)*isWall;
    float damp=exp(-max(hkPos.y-4.10,0.)*1.05)*(.38+.55*mhVal(q*vec2(2.6,1.2)));
    float topGrime=smoothstep(.65,.95,n.y)*(.18+.26*mhVal(q*2.4));
    outgoingLight*=blkTone*(1.+near*speck+.055*bevelHi-.065*bevelLo);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.22,.21,.19),clamp(joint*.84,0.,1.));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.52,.50,.44),clamp(run*.68+damp*.42+topGrime,0.,.84));
    outgoingLight+=diffuseColor.rgb*mhNightWash(hkPos,n);
  `);

  // 2. WEATHERED GRANITE COLUMNS, CORNICES, BALUSTERS, URNS & SOOT-WEATHERED CHIMNEYS (29.jpg, 32.jpg, 28.jpg!)
  for(const [matRef,key,seamStep] of [[graniteCol,"col-v3",1.32],[graniteTrim,"trim-v3",1.18],[graniteDark,"dark-v3",1.10]]){
    shade(matRef,key,`
      float isWall=step(abs(n.y),.65);
      float row=floor(q.y/0.52),col=floor((q.x+mod(row,2.)*0.42)/${seamStep.toFixed(2)});
      vec2 f=vec2(fract((q.x+mod(row,2.)*0.42)/${seamStep.toFixed(2)}),fract(q.y/0.52));
      float isBand=step(17.25,hkPos.y)*step(hkPos.y,19.4)+step(hkPos.y,4.90)+step(8.20,hkPos.y)*step(hkPos.y,8.85)+step(13.00,hkPos.y)*step(hkPos.y,13.65);
      float vJoint=mhJoint(vec2(min(f.x,1.-f.x)*${seamStep.toFixed(2)},9.),.012,fw)*min(1.,isBand)*isWall;
      float hJoint=mhJoint(vec2(9.,min(f.y,1.-f.y)*0.52),.010,fw)*step(17.30,hkPos.y)*step(hkPos.y,19.4)*isWall;
      float h1=mhHash(vec2(col,row));
      vec3 blk=mix(vec3(.92,.93,.94),vec3(1.07,1.02,.94),h1);
      // Pronounced coarse Hong Kong granite crystal speckle visible up close on columns, urns & balusters (29.jpg, 32.jpg!)
      float grain=(mhTriHash(hkPos,n,155.)-.5)*.28+(mhTriVal(hkPos,n,46.)-.5)*.20+(mhTriVal(hkPos,n,9.5)-.5)*.12;
      float run=mhStreaks(hkPos,q)*isWall;
      float grimeTop=smoothstep(.60,.95,n.y)*(.18+.28*mhVal(hkPos.xz*3.2));
      float colFoot=(1.-smoothstep(0.,.55,min(abs(hkPos.y-8.75),abs(hkPos.y-13.55))))*.22*(.4+.6*mhVal(q*4.));
      // Authentic chimney weathering & dark soot patina around upper chimney crowns & twin octagonal pots (y > 22.8 m, 28.jpg!)
      float chimZone=smoothstep(22.6,23.6,hkPos.y);
      float chimSoot=chimZone*(smoothstep(24.0,25.1,hkPos.y)*.55+.22*mhTriVal(hkPos,n,2.8));
      outgoingLight*=mix(vec3(1.),blk,min(1.,isBand)*.88)*(1.+near*grain+.08*(mhTriVal(hkPos,n,2.4)-.5));
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.32,.31,.28),clamp(max(vJoint,hJoint)*.70,0.,1.));
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.50,.48,.42),clamp(run*.72+grimeTop+colFoot,0.,.84));
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.34,.32,.29),clamp(chimSoot,0.,.78));
      outgoingLight+=diffuseColor.rgb*mhNightWash(hkPos,n);
    `);
  }

  // 3. SOFT INTERIOR PLASTER WALLS & BRIGHT VAULTED COLONNADE CEILINGS (30.jpg, 29.jpg!)
  shade(plasterWall,"plaster-v3",`
    float mottle=(mhVal(q*.65)-.5)*.08+(mhVal(q*3.2)-.5)*.05;
    float damp=(1.-smoothstep(0.,.65,min(abs(hkPos.y-4.80),min(abs(hkPos.y-8.75),abs(hkPos.y-13.55)))))*.12;
    outgoingLight*=(.95+mottle-damp);
    outgoingLight+=diffuseColor.rgb*mhNightWash(hkPos,n)*.65;
  `);

  shade(plasterVault,"vault-v3",`
    // Bright warm daylight bounce illuminating G/F & 1/F white groin/barrel-vaulted veranda ceilings (30.jpg, 29.jpg!)
    float rib=smoothstep(.45,.92,abs(sin(hkPos.x*0.875)));
    float mottle=(mhVal(hkPos.xz*1.4)-.5)*.06;
    float bounce=mix(0.30,0.16,mhNight)*step(n.y,0.35);
    outgoingLight=outgoingLight*(.96+.08*rib+mottle)+diffuseColor.rgb*bounce*vec3(1.0,.98,.93);
    outgoingLight+=diffuseColor.rgb*mhNightWash(hkPos,n)*.55;
  `);

  // 4. CONTINUOUS REFLECTIVE 1/F & 2/F VERANDA GLAZING uses kit.glass("windows", ..., 0.58) skyline reflection directly!

  // 5. BLAKE PIER ENTRANCE MONOLITH WALLS (02.jpg, 2024-04-28): COARSE GRANITE SPECKLE & HEAVY VERTICAL RAIN STREAKS!
  shade(bpGranite,"bp-monolith-v3",`
    float cH=0.38,cW=0.92;
    float row=floor((q.y-3.20)/cH),col=floor((q.x+mod(row,2.)*0.46)/cW);
    vec2 f=vec2(fract((q.x+mod(row,2.)*0.46)/cW),fract((q.y-3.20)/cH));
    float joint=mhJoint(min(f,1.-f)*vec2(cW,cH),.014,fw);
    float h1=mhHash(vec2(col,row));
    vec3 blk=mix(vec3(.90,.89,.86),vec3(1.08,1.04,.96),h1);
    float speck=(mhHash(floor(q*170.))-.5)*.38+(mhVal(q*52.)-.5)*.22;
    // Heavy olive-brown vertical rainwater staining & algae streaking down below the granite coping (02.jpg!)
    float streak=smoothstep(.30,.78,mhVal(vec2(q.x*1.6,q.y*.18+3.))*.62+mhVal(vec2(q.x*6.2,q.y*.42))*.48);
    float footDamp=1.-smoothstep(4.05,5.35,hkPos.y);
    float underCap=exp(-max(6.95-hkPos.y,0.)*2.0)*(.45+.55*mhVal(vec2(q.x*3.4,1.)));
    outgoingLight*=blk*(1.+near*speck);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.24,.23,.20),clamp(joint*.82,0.,1.));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.42,.41,.33),clamp((streak*.58+footDamp*.46+underCap*.44)*step(abs(n.y),.65),0.,.82));
  `);

  // 6. BLAKE PIER CORRIDOR FLANK PARAPET WALLS (02.jpg, 38.jpg): FINE 0.16 m HORIZONTAL STRIP COURSES!
  shade(bpCorridorWall,"bp-corridor-v3",`
    float cH=0.16,cW=1.22;
    float row=floor(q.y/cH),col=floor((q.x+mod(row,2.)*0.52)/cW);
    vec2 f=vec2(fract((q.x+mod(row,2.)*0.52)/cW),fract(q.y/cH));
    float joint=mhJoint(min(f,1.-f)*vec2(cW,cH),.012,fw);
    float h1=mhHash(vec2(col,row));
    float speck=(mhHash(floor(q*160.))-.5)*.28+(mhVal(q*40.)-.5)*.16;
    float streak=smoothstep(.40,.84,mhVal(vec2(q.x*2.2,q.y*.25)))*.42;
    float tide=smoothstep(1.35,0.10,hkPos.y)*.55;
    outgoingLight*=(.90+.18*h1+near*speck);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.24,.23,.21),clamp(joint*.84,0.,1.));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.44,.43,.36),clamp((streak+tide)*step(abs(n.y),.65),0.,.80));
  `);

  // 7. POLISHED GLOSSY DARK CHARCOAL-BLACK & MID-GREY DIAMOND GRANITE VERANDA FLOOR (30.jpg, 29.jpg!)
  shade(checkerFloor,"checker-v3",`
    vec2 p=hkPos.xz;
    vec2 d=vec2(p.x+p.y,p.x-p.y)*1.28;
    vec2 c=floor(d),f=fract(d);
    float chk=mod(c.x+c.y,2.0);
    float fl=max(length(fwidth(d))*.7,1e-4);
    float grout=(1.-smoothstep(.016,.026+fl,min(min(f.x,1.-f.x),min(f.y,1.-f.y))))*min(1.,.035/fl);
    float speck=(mhHash(floor(p*145.))-.5)*.16+(mhVal(p*34.)-.5)*.10;
    // Authentic glossy deep charcoal-black & speckled mid-dark grey polished Hong Kong granite tiles in linear RGB (30.jpg, 29.jpg!)
    vec3 darkGran=vec3(.018,.020,.025)*(1.+near*speck*.7);
    vec3 lightGran=vec3(.165,.170,.168)*(1.+near*speck);
    vec3 mhV=normalize(vViewPosition);
    float fres=pow(1.-max(abs(dot(normalize(normal),mhV)),0.05),3.0);
    // Subtle reflected bright daylight from outer colonnade arches along the polished corridor floor (30.jpg!)
    float archGlow=smoothstep(6.8,10.2,abs(hkPos.z))*mix(.42,.12,mhNight);
    vec3 col=mix(darkGran,lightGran,chk)*(1.-.36*grout);
    outgoingLight=col*max(lum0,.55)+vec3(.55,.58,.62)*fres*(.18+archGlow);
  `);

  // 8. MURRAY HOUSE WEATHERED DARK GREY-BROWN DEEP-RIDGED CHINESE BARREL-TILE ROOF (28.jpg, 35.jpg 2026-01!)
  shade(tileRoof,"tiles-v3",`
    vec3 down=vec3(n.x*n.y,n.y*n.y-1.,n.z*n.y);
    down=length(down)>.05?normalize(down):vec3(0.,0.,1.);
    vec3 along=normalize(cross(n,down));
    float u=dot(hkPos,along)/0.25,v=dot(hkPos,down)/0.30;
    float fu=fract(u),fv=fract(v);
    // Deep bold Chinese barrel-tile shadows in concave pans vs sunlit weathered crowns
    float barrel=sin(3.14159*fu);
    float roll=0.44+0.84*pow(barrel,1.35);
    float lap=1.-.32*smoothstep(.72,1.,fv);
    float kiln=.86+.26*mhHash(floor(vec2(u,v)));
    // Heavy weathered grey-brown-tan rain streaking & lichen patina (ZERO bright brick-red!)
    float streak=mhVal(vec2(dot(hkPos,along)*.35,dot(hkPos,down)*.09));
    float patchW=mhVal(hkPos.xz*.22)*.55+mhVal(hkPos.xz*1.1)*.30;
    vec3 patina=mix(vec3(.96,.91,.86),vec3(.78,.79,.77),smoothstep(.35,.78,streak*.6+patchW*.5));
    outgoingLight*=patina*roll*lap*kiln;
  `);

  // 9. BLAKE PIER DEEP BARREL-RIBBED CHARCOAL CANOPY ROOF WITH SKY SPECULAR STRIPES (17.jpg, 21.jpg!)
  shade(bpRoofMat,"bp-roof-v3",`
    vec3 down=vec3(n.x*n.y,n.y*n.y-1.,n.z*n.y);
    down=length(down)>.05?normalize(down):vec3(0.,0.,1.);
    vec3 along=normalize(cross(n,down));
    float u=dot(hkPos,along)/0.24,v=dot(hkPos,down)/0.28;
    float barrel=sin(3.14159*fract(u));
    float roll=0.38+0.96*pow(barrel,1.45);
    float lap=1.-.28*smoothstep(.74,1.,fract(v));
    float dust=.90+.22*mhVal(hkPos.xz*.40);
    // Sky-glint highlights gleaming off every round Chinese barrel-tile crest (21.jpg, 17.jpg!)
    vec3 mhV=normalize(vViewPosition);
    float fres=pow(1.-max(abs(dot(normalize(normal),mhV)),0.05),2.6);
    float ridgeGlint=pow(barrel,3.0)*(.08+.22*fres)*mix(1.,.15,mhNight);
    outgoingLight=outgoingLight*roll*lap*dust+vec3(.36,.42,.48)*ridgeGlint;
  `);

  shade(bpGableLight,"bp-gable-v3",`
    float speck=(mhHash(floor(q*120.))-.5)*.16+(mhVal(q*6.)-.5)*.10;
    outgoingLight*=(.96+near*speck);
  `);

  // 10. BLAKE PIER BRIGHT WARM GOLDEN-HONEY WOOD-PLANK & IRON-RAFTER COFFER CEILING (39.jpg, 40.jpg!)
  shade(bpCeiling,"bp-ceiling-v3",`
    vec2 p=hkPos.xz;
    float s=p.x*(-0.8474)+p.y*(0.5310);
    float w=p.x*(0.5310)+p.y*(0.8474);
    float plank=fract(w/0.13);
    float plankJoint=1.-smoothstep(.0,.08,min(plank,1.-plank));
    float woodGrain=(mhVal(vec2(s*2.0,w*30.))-.5)*.18+(.92+.16*mhHash(vec2(floor(w/0.13),floor(s/3.1))));
    float bayLine=1.-smoothstep(.0,.032,min(fract(s/1.55),1.-fract(s/1.55)));
    // Bright sunlit warm daylight bounce off pier deck & sea so ceiling glows authentic golden-honey (39.jpg!)
    float bounce=mix(0.32,0.12,mhNight);
    vec3 baseGold=diffuseColor.rgb*woodGrain*(1.-.24*plankJoint*near)*(1.-.38*bayLine);
    outgoingLight=outgoingLight*woodGrain*(1.-.24*plankJoint*near)*(1.-.38*bayLine)+baseGold*bounce;
  `);

  // 11. BLAKE PIER WARM BUFF-GREY ROUGH GRANITE DECK WITH 100% FLUSH DARK-GREY BANDS (02.jpg, 40.jpg!)
  shade(bpDeck,"bp-deck-v3",`
    vec2 p=hkPos.xz;
    float s=p.x*(-0.8474)+p.y*(0.5310);
    float w=p.x*(0.5310)+p.y*(0.8474);
    vec2 g=vec2(s,w)/0.62,f=fract(g);
    float fl=max(length(fwidth(vec2(s,w)))*.7,1e-4);
    float j=mhJoint(min(f,1.-f)*0.62,.011,fl);
    float h1=mhHash(floor(g));
    float speck=(mhHash(floor(p*150.))-.5)*.26+(mhVal(p*12.)-.5)*.14;
    float wear=1.-.18*smoothstep(.52,.90,mhVal(p*.40+3.));
    // 100% FLUSH dark-grey granite transverse accent stripes on pier head & approach walkway (ZERO raised bars!)
    float headBand=step(-17.5,s)*step(s,17.5)*step(abs(mod(s+1.55,3.10)-1.55),0.26)*step(abs(w),6.80);
    float rampBand=step(-60.5,s)*step(s,-19.5)*step(abs(mod(s+2.1,4.2)-2.1),0.24)*step(abs(w),2.35);
    float edgeBand=step(-60.5,s)*step(s,-38.0)*step(1.95,abs(w))*step(abs(w),2.45);
    float isDark=max(headBand,max(rampBand,edgeBand))*step(.55,n.y);
    vec3 tone=mix(vec3(1.02,.98,.91),vec3(.44,.47,.49),isDark);
    outgoingLight*=tone*(.90+.18*h1+near*speck)*wear*(1.-.46*j);
  `);

  // 12. BLAKE PIER OPEN MARINE PILES — SALT-BLEACHED ABOVE, DARK WET ALGAE & BARNACLES AT WATERLINE (17.jpg, 33.jpg!)
  shade(bpFender,"bp-fender-v3",`
    float y=hkPos.y;
    float grain=(mhTriVal(hkPos,n,24.)-.5)*.22+(mhTriVal(hkPos,n,6.5)-.5)*.14;
    float line=0.88+0.24*mhVal(vec2(hkPos.x*.35+hkPos.z*.31,2.));
    float bleach=smoothstep(1.5,3.2,y)*(.30+.24*mhTriVal(hkPos,n,3.5));
    float barnacle=smoothstep(line+.32,line-.06,y)*smoothstep(.44,.68,mhTriVal(hkPos,n,36.)*.6+mhTriVal(hkPos,n,14.)*.4);
    float algae=smoothstep(.48,.02,y);
    outgoingLight*=(.90+grain)*(1.+bleach);
    outgoingLight=mix(outgoingLight,vec3(.26,.25,.21)*lum0,barnacle*.68);
    outgoingLight=mix(outgoingLight,vec3(.032,.050,.028)*lum0,algae*.85);
  `);

  // 13. STANLEY WATERFRONT PROMENADE BUFF-GREY ROUGH GRANITE + 100% FLUSH DARK RUNNER BANDS (01.jpg, 02.jpg, 4°!)
  shade(promPave,"prom-pave-v3",`
    vec2 p=hkPos.xz;
    float fl=max(length(fwidth(p))*.7,1e-4);
    vec2 g=p/0.82,f=fract(g);
    float j=mhJoint(min(f,1.-f)*0.82,.011,fl);
    float h1=mhHash(floor(g));
    float speck=(mhHash(floor(p*145.))-.5)*.22+(mhVal(p*2.4)-.5)*.12;
    float damp=1.-.18*smoothstep(.54,.92,mhVal(p*.32+5.));
    // 100% FLUSH charcoal granite runner bands matching 01.jpg & 41.jpg (ZERO raised tripping strips!)
    float onProm=step(.55,n.y)*step(-33.5,p.x)*step(p.x,35.5)*step(11.0,p.y)*step(p.y,21.0);
    float longBand=min(1.,step(abs(p.y-13.2),0.24)+step(abs(p.y-17.5),0.24)+step(abs(p.y-20.5),0.24))*onProm;
    float crossBand=step(abs(mod(p.x+4.0,8.0)-4.0),0.24)*onProm;
    float isBand=max(longBand,crossBand);
    vec3 tone=mix(vec3(1.02,.98,.91),vec3(.42,.45,.48),isBand);
    outgoingLight*=tone*(.90+.18*h1+near*speck)*damp*(1.-.45*j);
    ${onMap?"outgoingLight=mix(outgoingLight,vec3(.009,.028,.042),mhMapLandFade(hkPos)*.96);":""}
  `);

  shade(promDark,"prom-dark-v3",`
    float speck=(mhHash(floor(hkPos.xz*120.))-.5)*.16+(mhVal(hkPos.xz*3.)-.5)*.10;
    outgoingLight*=(.92+near*speck);
    ${onMap?"outgoingLight=mix(outgoingLight,vec3(.009,.028,.042),mhMapLandFade(hkPos)*.96);":""}
  `);

  // 14. CONCRETE SEAWALL & PIER BEAMS + WEATHERED WATER STAINS & TIDAL DARKENING
  shade(concreteDark,"concrete-v3",`
    float a=mhTriVal(hkPos,n,1.1),b=mhTriVal(hkPos,n,5.2);
    float run=smoothstep(.50,.88,mhVal(vec2(q.x*3.2,q.y*.22)))*step(abs(n.y),.65);
    float tide=smoothstep(1.25,.15,hkPos.y)*step(abs(n.y),.65);
    outgoingLight*=(.84+.24*a+.12*(b-.5))*(1.-.34*run);
    outgoingLight=mix(outgoingLight,vec3(.042,.048,.036)*lum0,tide*.74);
    ${onMap?"outgoingLight=mix(outgoingLight,vec3(.009,.028,.042),mhMapLandFade(hkPos)*.96);":""}
  `);

  // 15. TEXTURED ROCKY COASTAL MA HANG PARK WOODLAND TERRAIN (3D TRIPLANAR — ZERO BLURRY SMOOTH OLIVE RAMP!)
  shade(hillGreen,"hill-v3",`
    float a=mhTriVal(hkPos,n,.32),b=mhTriVal(hkPos,n,1.9),c=mhTriVal(hkPos,n,7.5),d=mhTriHash(hkPos,n,34.);
    vec3 moss=mix(vec3(.028,.052,.020),vec3(.056,.082,.030),a)*(.72+.46*b+.24*(c-.5)+.14*(d-.5));
    // Exposed rocky Hong Kong coastal granite soil & cliff veins breaking up steeper slopes (274°, 319°, 229°!)
    float rockPatch=smoothstep(.46,.76,mhTriVal(hkPos,n,.55)*0.65+(1.-smoothstep(.40,.84,n.y))*0.65);
    vec3 graniteSoil=mix(vec3(.078,.070,.058),vec3(.125,.114,.096),b)*(.78+.38*c+.20*(d-.5));
    float leafSpeck=smoothstep(.65,.92,c)*.14;
    outgoingLight=mix(moss,graniteSoil,rockPatch*.72)*(1.+leafSpeck)*max(lum0,.35)*1.42;
    ${onMap?"outgoingLight=mix(outgoingLight,vec3(.009,.028,.042),mhMapLandFade(hkPos)*.97);":""}
  `);

  // 16. COASTAL HONG KONG GRANITE BOULDERS — TRUE 3D TRIPLANAR SPECKLED GRANITE (ZERO STRETCHED WOOD-GRAIN!) + WET ALGAE BAND (38.jpg!)
  rockMats.forEach((bm,idx)=>{
    shade(bm,"boulder-v3-"+idx,`
      // True 3D world-space triplanar biotite/quartz granite crystal grain (ZERO stretching on ANY slope or bevel!)
      float c1=mhTriHash(hkPos,n,85.)-.5;
      float c2=mhTriVal(hkPos,n,14.)-.5;
      float c3=mhTriVal(hkPos+vec3(${(idx*2.3).toFixed(1)},0.,1.7),n,2.1)-.5;
      // Subtle iron-oxide warm ochre vs cool weathered grey mineral blotches
      vec3 iron=mix(vec3(.92,.93,.96),vec3(1.12,.99,.86),smoothstep(-.22,.32,c3));
      float topLit=smoothstep(.45,.90,n.y);
      float lichen=topLit*smoothstep(.56,.86,mhVal(hkPos.xz*1.6+float(${idx})*5.))*.18;
      outgoingLight*=iron*(.94+near*.34*c1+.22*c2+.14*c3)*(1.+.08*topLit);
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.78,.82,.72),lichen);
      // Organic tidal wave line matching 38.jpg foreground boulders:
      // 0.50..1.10 m pale speckled barnacle/oyster zone; 0.0..0.72 m dark wet algae-coated splash zone!
      float wl=0.70+0.20*mhVal(hkPos.xz*.38+2.1);
      float barnBand=smoothstep(wl+.35,wl-.04,hkPos.y)*smoothstep(wl-.42,wl-.08,hkPos.y);
      float shells=smoothstep(.44,.68,mhTriVal(hkPos,n,38.)*.55+mhTriVal(hkPos,n,15.)*.45);
      outgoingLight=mix(outgoingLight,vec3(.30,.28,.22)*lum0*(.7+.6*mhTriVal(hkPos,n,52.)),barnBand*shells*.64);
      float wet=smoothstep(wl+.06,0.04,hkPos.y);
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.28,.33,.22),wet*.84);
      ${onMap?"outgoingLight=mix(outgoingLight,vec3(.004,.016,.028),smoothstep(0.18,-0.25,hkPos.y)*.88);":""}
    `);
  });

  // Solid granite rubble embankment backing under riprap boulders (3D triplanar dark cobble grain — ZERO flat brown!)
  shade(rockBedMat,"rockbed-v3",`
    float cob=mhTriVal(hkPos,n,2.4),fine=mhTriVal(hkPos,n,11.0),sp=mhTriHash(hkPos,n,68.)-.5;
    float crev=smoothstep(.25,.75,cob);
    float wet=smoothstep(.95,.05,hkPos.y);
    outgoingLight*=(.56+.58*crev+.22*(fine-.5)+near*.26*sp)*(1.-.52*wet);
    ${onMap?"outgoingLight=mix(outgoingLight,vec3(.004,.016,.028),smoothstep(0.15,-0.30,hkPos.y)*.90);":""}
  `);

  // 17. SATIN SKY-REFLECTING BLAKE PIER CAST IRON, WALKWAY STEEL I-BEAMS, MAHOGANY & STAINLESS RAILINGS (39.jpg, 40.jpg, 21.jpg!)
  shade(bpIron,"bp-iron-v3",`
    vec3 mhV=normalize(vViewPosition);
    float fres=pow(1.-max(abs(dot(normalize(normal),mhV)),0.05),2.4);
    float a=mhTriVal(hkPos,n,4.2);
    // Satin dark brown-black cast-iron finish catching soft blue-white sky & sea daylight reflections (39.jpg, 40.jpg!)
    float skyBounce=smoothstep(-0.35,0.85,n.y)*0.55+0.45;
    vec3 specSky=mix(vec3(.36,.40,.42),vec3(.05,.05,.04),mhNight);
    outgoingLight=outgoingLight*(.88+.28*a)+specSky*(.055+.16*fres)*skyBounce;
  `);
  shade(bpSteel,"bp-steel-v3",`
    vec3 mhV=normalize(vViewPosition);
    float fres=pow(1.-max(abs(dot(normalize(normal),mhV)),0.05),2.8);
    float a=mhTriVal(hkPos,n,3.2);
    outgoingLight=outgoingLight*(.88+.24*a)+vec3(.24,.28,.31)*(.04+.11*fres)*mix(1.,.15,mhNight);
  `);
  shade(ironDark,"mh-iron-v3",`
    vec3 mhV=normalize(vViewPosition);
    float fres=pow(1.-max(abs(dot(normalize(normal),mhV)),0.05),3.0);
    outgoingLight=outgoingLight*(.88+.22*mhTriVal(hkPos,n,4.5))+vec3(.20,.23,.25)*fres*.09;
  `);
  shade(mahogany,"mahogany-v3",`outgoingLight*=.86+.24*mhVal(vec2(q.x*3.,q.y*22.));`);
  shade(tileHip,"tile-hip-v3",`outgoingLight*=.88+.20*mhTriVal(hkPos,n,3.5);`);
  shade(ridgeBuff,"ridge-v3",`outgoingLight*=.88+.20*mhTriVal(hkPos,n,2.8);`);
  street.steel(steelLight,{blur:.10,grain:.55,key:"mh-rail",tint:[.56,.58,.60]});

  return{
    street,
    setNight(on){nightUniform.value=on?1:0;}
  };
};
