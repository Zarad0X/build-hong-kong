// Blue House Cluster, close-range procedural GLSL finishes calibrated to 2018-2026 Wikimedia Commons photos:
// vibrant weathered royal-cerulean limewash with hand-brushed relief & monsoon rain runs, No. 74A warm
// limestone off-white with dark base splash grime & coloured patterned HK glass, Yellow House heavily
// weathered antique buff & Cantonese red brickwork, Orange House stained peach-salmon render & Ghost Wall,
// variegated green canopy glaze & polychrome Shiwan ceramic ridge ornaments, authentic cross-lattice
// dark-grey grass pavers, heritage curtain-backed window glass, and dark-map-harmonized pavements.
window.blueHouseMaterials=(kit,ctx)=>{
  const {T,hk}=kit;
  const {
    blueWall,blueDeep,blueShutter,whiteWall,rearStairWall,whiteTrim,heritageGreen,yhGreen,darkWood,doorMahog,railWood,warmWood,
    ironBlue,ironGreen,ironDark,steelBridge,ironBridge,rawConcrete,stoneGranite,clayTile,clayRidge,
    greenGlaze,ceramicGlaze,yellowWall,yellowTrim,redBrick,orangeWall,ghostWall,orangeWhite,sageFrame,
    redPaint,shopGreen74,footpath,courtPaver,winGlass,stainGlass74A,atlas
  }=ctx;

  const street=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":"viewer"});
  const night={value:0};
  const DECL=street.STREET+`
    uniform float bhNight;
    vec3 bhNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define bhN bhNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 bhFace(vec3 p,vec3 n){return abs(n.y)>.65?p.xz:vec2(dot(p.xz,normalize(vec2(n.z,-n.x)+1e-5)),p.y);}
    float bhFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    float bhGround(vec3 p){return .024*clamp(p.x+1.92,0.,17.)+.011*clamp(16.81-p.z,0.,34.);}
  `;
  // Preserve painted limewash/brick/stone hue under HemisphereLight sky fill.
  const HOLD=`float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.82);`;
  const shade=(material,key,body,extra="",more={})=>hk.shader(material,"bh3-"+key,body,{...street.uniforms(),bhNight:night,...more},DECL+extra);

  // ---- 1. Blue House even cerulean limewash with ONLY small touch-up paint patches & narrow eave rainwater runs (01.jpg, 45.jpg, 03.jpg, 60.jpg!)
  // ZERO large cloudy blotches — real painted limewash reads calm & uniform overall with crisp micro-stucco grain up close!
  shade(blueWall,"blue",HOLD+`
    vec3 n=bhN;vec2 q=bhFace(hkPos,n);float fw=bhFine(q),near=1.-smoothstep(.003,.024,fw);
    float broad=hsValue(q*.28+2.1),mid=hsValue(q*vec2(1.9,1.7)+7.3),fine=hsValue(q*14.);
    // Fine hand-troweled limewash plaster micro-relief visible up close (45.jpg & 51.jpg!)
    float stucco=near*((hsValue(q*48.)-.5)*.065+(hsValue(q*125.)-.5)*.045);
    // Calm, uniform wall tone (±3% gentle variation only — ZERO cloudy camouflage blobs!)
    vec3 c=outgoingLight*mix(vec3(.97,.98,.99),vec3(1.03,1.02,1.01),broad);
    c*=.99+.035*(mid-.5)+.03*(fine-.5)+stucco;
    // Soft organic hand-rolled touch-up paint variation (domain-warped, irregular, subtle — ZERO regular grid squares or dark cloud blobs!)
    vec2 qW=q+vec2(hsValue(q*1.6+4.1)-.5,hsValue(q*1.6+11.7)-.5)*.48;
    float dab=smoothstep(.66,.92,hsValue(qW*1.35+3.2)*.62+hsValue(qW*2.8+9.4)*.38);
    c*=1.+.038*dab*(.65+.35*fine);
    // Subtle dark damp mark directly above King Sing T-sign & beside canopy soffit (49.jpg & 51.jpg, kept small & realistic!)
    float tStain=exp(-dot(hkPos-vec3(-2.32,3.56,15.72),hkPos-vec3(-2.32,3.56,15.72))*6.5)*(.55+.45*hsValue(q*5.5));
    c=mix(c,c*vec3(.62,.65,.68),clamp(tStain*.48,0.,1.));
    // Narrow directional rainwater drip streaks strictly flowing down beneath eaves, cornices, balcony slabs & parapet coping (01.jpg & 45.jpg!)
    float run=0.;
    float a=hsValue(vec2(q.x*9.2,2.7)),b=hsValue(vec2(q.x*3.1,8.1)),s=hsValue(vec2(q.x*26.,hkPos.y*.55));
    float wet=smoothstep(.46,.82,a*.50+b*.20+s*.30),reach=.18+1.05*a*a*b;
    float edges[6];edges[0]=4.26;edges[1]=7.78;edges[2]=11.33;edges[3]=14.88;edges[4]=15.65;edges[5]=16.06;
    for(int i=0;i<6;i++){
      float d=edges[i]-hkPos.y;
      if(d>0.&&d<1.35)run=max(run,wet*.68*(1.-smoothstep(0.,reach,d))+.26*exp(-d*11.0));
    }
    run=max(run,smoothstep(14.9,15.9,hkPos.y)*(.12+.28*wet));
    c=mix(c,c*vec3(.62,.65,.67),clamp(run*.58*step(abs(n.y),.65),0.,1.));
    // Gentle ground splash grime strictly along bottom 0.35 m near pavement
    float gy=hkPos.y-bhGround(hkPos);
    float damp=exp(-max(gy,0.)*3.6)*(.55+.45*hsValue(vec2(q.x*4.5,gy*3.)));
    c=mix(c,c*vec3(.66,.68,.66),clamp(damp*.44*step(abs(n.y),.65),0.,1.));
    // Subtle hairline plaster crack up close
    float crack=1.-smoothstep(.0,.004+fw,abs(hsValue(q*vec2(1.1,2.0)+11.)-.5)*.32);
    c*=1.-.08*crack*near*step(.72,hsValue(q*.55+25.));
    c*=mix(vec3(1.),vec3(1.04,1.02,.98),smoothstep(.35,.95,-n.y));
    outgoingLight=c;
  `);

  // Painted shutters, shaded trim, Yellow House deep bottle-green window frames, No. 74 dark green fascia & muted red box
  for(const [m,tag] of [
    [blueShutter,"bshut"],[blueDeep,"bdeep"],[heritageGreen,"hgreen"],[yhGreen,"yhgrn"],
    [shopGreen74,"sg74"],[redPaint,"redbox"],[sageFrame,"sage"]
  ]){
    shade(m,tag,HOLD+`
      vec3 n=bhN;vec2 q=bhFace(hkPos,n);float fw=bhFine(q),near=1.-smoothstep(.003,.020,fw);
      float grain=hsValue(vec2(q.x*14.,q.y*60.)),broad=hsValue(q*2.2+5.);
      vec3 c=outgoingLight*(.88+.18*broad+near*.09*(grain-.5));
      c*=1.-.16*smoothstep(.56,.86,hsValue(vec2(q.x*5.,q.y*.6)+12.));
      outgoingLight=c;
    `);
  }

  // ---- 2. No. 74A warm limestone off-white stucco, rear stairwell weathered plaster & white balcony slabs/corbels
  for(const [m,tag,isWall] of [[whiteWall,"white",true],[rearStairWall,"rstair",true],[whiteTrim,"trim",false],[orangeWhite,"owhite",true]]){
    shade(m,tag,HOLD+`
      vec3 n=bhN;vec2 q=bhFace(hkPos,n);float fw=bhFine(q),near=1.-smoothstep(.003,.022,fw);
      float broad=hsValue(q*.45+4.2),mid=hsValue(q*2.2+9.),stucco=near*((hsValue(q*50.)-.5)*.075+(hsValue(q*130.)-.5)*.045);
      vec3 c=outgoingLight*mix(vec3(.90,.89,.86),vec3(1.04,1.03,1.01),broad)*(.96+.08*(mid-.5)+stucco);
      // Rainwater streaks under ledges, sloped window hoods, sills & coping (50.jpg!)
      float a=hsValue(vec2(q.x*5.8,3.1)),b=hsValue(vec2(q.x*1.8,6.7)),s=hsValue(vec2(q.x*22.,hkPos.y*.5));
      float wet=smoothstep(.38,.78,a*.55+b*.25+s*.25);
      float streak=0.;
      float lv[6];lv[0]=3.62;lv[1]=4.80;lv[2]=8.35;lv[3]=11.90;lv[4]=15.44;lv[5]=16.06;
      for(int i=0;i<6;i++){
        float d=lv[i]-hkPos.y;
        if(d>0.&&d<1.6)streak=max(streak,wet*.62*(1.-smoothstep(0.,.18+1.15*a*a*b,d))+.28*exp(-d*7.5));
      }
      c=mix(c,c*vec3(.62,.61,.56),clamp(streak*.64*step(abs(n.y),.65),0.,1.));
      // Dirty weathered upper faces of string courses, hoods & sills
      c=mix(c,c*vec3(.64,.63,.58),smoothstep(.60,.95,n.y)*(.42+.45*hsValue(q*3.5)));
      ${isWall?`
      // Heavy dark charcoal-olive splash grime & rising damp along bottom 0.75 m of 74A wall (very prominent in 50.jpg!)
      float gy=hkPos.y-bhGround(hkPos);
      float tide=exp(-max(gy,0.)*2.4)*(.55+.45*hsValue(vec2(q.x*4.2,gy*2.8)));
      float speck=smoothstep(.45,.82,hsValue(vec2(q.x*12.,gy*6.)));
      c=mix(c,c*vec3(.34,.35,.32),clamp((tide*.82+tide*speck*.30)*step(abs(n.y),.65),0.,1.));
      `:`
      // Soffits of cantilevered balconies & corbels: subtle shaded underside patina
      c=mix(c,c*vec3(.88,.86,.82),smoothstep(.45,.95,-n.y)*(.25+.4*mid));
      `}
      outgoingLight=c;
    `);
  }

  // ---- 3. Yellow House heavily weathered antique buff limewash & Art Deco stucco reliefs (calibrated to 02.jpg!)
  for(const [m,tag] of [[yellowWall,"yel"],[yellowTrim,"yelt"]]){
    shade(m,tag,HOLD+`
      vec3 n=bhN;vec2 q=bhFace(hkPos,n);float fw=bhFine(q),near=1.-smoothstep(.003,.022,fw);
      float broad=hsValue(q*.38+1.7),mid=hsValue(q*2.0+6.4),stucco=near*((hsValue(q*48.)-.5)*.08+(hsValue(q*120.)-.5)*.045);
      vec3 c=outgoingLight*mix(vec3(.88,.86,.82),vec3(1.06,1.03,.98),broad)*(.95+.10*(mid-.5)+stucco);
      // Heavy monsoon mould & charcoal rainwater runs on fluted parapet, coping, pilasters & gable (very prominent in 02.jpg!)
      float a=hsValue(vec2(q.x*4.6,1.9)),b=hsValue(vec2(q.x*1.5,5.3)),s=hsValue(vec2(q.x*18.,hkPos.y*.42));
      float wet=smoothstep(.30,.74,a*.55+b*.25+s*.25);
      float topWea=smoothstep(10.8,13.6,hkPos.y)*(.32+.58*wet);
      float run=topWea;
      float lv[5];lv[0]=5.10;lv[1]=8.68;lv[2]=11.80;lv[3]=12.90;lv[4]=13.40;
      for(int i=0;i<5;i++){
        float d=lv[i]-hkPos.y;
        if(d>0.&&d<1.85)run=max(run,wet*.68*(1.-smoothstep(0.,.22+1.35*a*a*b,d))+.34*exp(-d*6.0));
      }
      c=mix(c,c*vec3(.46,.45,.40),clamp(run*.78*step(abs(n.y),.65),0.,1.));
      c=mix(c,c*vec3(.52,.50,.45),smoothstep(.60,.95,n.y)*(.48+.42*mid));
      // Heavy damp/mildew darkening along lower 1.6 m of Nos. 2-4 plaster piers & street base (02.jpg!)
      float gy=hkPos.y-bhGround(hkPos);
      float damp=exp(-max(gy,0.)*1.7)*(.50+.50*hsValue(vec2(q.x*3.6,gy*2.2)));
      c=mix(c,c*vec3(.44,.43,.38),clamp(damp*.78*step(abs(n.y),.65),0.,1.));
      outgoingLight=c;
    `);
  }

  // ---- 4. Yellow House Nos. 6 & 8 exposed Cantonese running-bond red brickwork (calibrated to 02.jpg!)
  shade(redBrick,"brick",HOLD+`
    vec3 n=bhN;vec2 q=bhFace(hkPos,n);float fw=bhFine(q),near=1.-smoothstep(.002,.018,fw);
    vec2 bs=vec2(.225,.072);
    vec2 g=q/bs;float row=floor(g.y);g.x+=mod(row,2.)*.5;
    vec2 id=vec2(floor(g.x),row),f=fract(g),d=min(f,1.-f)*bs;
    float mortar=(1.-smoothstep(.004,.010+fw,min(d.x,d.y)))*min(1.,.016/fw+.10);
    float h=hsHash(id),h2=hsHash(id+29.);
    // Mottled weathered Cantonese kiln bricks (burnt umber, dusty terracotta, pale kiln-buff & sooty clinker)
    vec3 bCol=mix(vec3(.68,.60,.56),vec3(1.22,1.02,.88),h)*(.86+.24*hsValue(q*2.4));
    bCol=mix(bCol,vec3(.48,.42,.38),step(.78,h2)*.68);
    bCol*=1.+near*(.22*(hsValue(q*110.)-.5));
    vec3 brickLit=outgoingLight*bCol;
    vec3 mortarLit=outgoingLight*vec3(1.42,1.56,1.60)*(.82+.28*hsValue(q*14.));
    vec3 c=mix(brickLit,mortarLit,clamp(mortar*.82,0.,1.));
    float gy=hkPos.y-bhGround(hkPos);
    c=mix(c,c*vec3(.50,.48,.44),exp(-max(gy,0.)*2.4)*.62);
    outgoingLight=c;
  `);

  // ---- 5. Orange House heavily rain-streaked peach-salmon render & weathered Ghost Wall (47.jpg!)
  shade(orangeWall,"orange",HOLD+`
    vec3 n=bhN;vec2 q=bhFace(hkPos,n);float fw=bhFine(q),near=1.-smoothstep(.003,.022,fw);
    float broad=hsValue(q*.36+3.3),mid=hsValue(q*1.8+8.8),stucco=near*((hsValue(q*40.)-.5)*.095+(hsValue(q*105.)-.5)*.06);
    vec3 c=outgoingLight*mix(vec3(.86,.82,.79),vec3(1.10,1.04,.99),broad)*(.94+.12*(mid-.5)+stucco);
    // Dramatic dark olive-brown rainwater streaks cascading from roof parapet, setback ledge & canopies (47.jpg!)
    float a=hsValue(vec2(q.x*4.4,2.1)),b=hsValue(vec2(q.x*1.4,7.4)),s=hsValue(vec2(q.x*17.,hkPos.y*.36));
    float wet=smoothstep(.28,.72,a*.55+b*.25+s*.25);
    float topRun=smoothstep(10.8,14.2,hkPos.y)*(.24+.64*wet);
    // Extra heavy corner rain staining along the narrow left King Sing corner strip (prominent in 47.jpg!)
    float cornerX=smoothstep(-11.4,-13.4,hkPos.x)*step(hkPos.z,-11.5);
    float cornerStain=cornerX*(.18+.36*wet)*smoothstep(4.0,11.5,hkPos.y);
    float canopyRun=0.;
    float lv[4];lv[0]=4.10;lv[1]=7.20;lv[2]=10.30;lv[3]=12.55;
    for(int i=0;i<4;i++){
      float d=lv[i]-hkPos.y;
      if(d>0.&&d<1.6)canopyRun=max(canopyRun,wet*.56*(1.-smoothstep(0.,.20+1.2*a*a*b,d)));
    }
    c=mix(c,c*vec3(.46,.46,.39),clamp(max(max(topRun,canopyRun),cornerStain)*.78*step(abs(n.y),.65),0.,1.));
    float gy=hkPos.y-bhGround(hkPos);
    c=mix(c,c*vec3(.58,.56,.52),exp(-max(gy,0.)*2.2)*.52*step(abs(n.y),.65));
    outgoingLight=c;
  `);

  shade(ghostWall,"ghost",HOLD+`
    vec3 n=bhN;vec2 q=bhFace(hkPos,n);float fw=bhFine(q),near=1.-smoothstep(.003,.020,fw);
    float broad=hsValue(q*.55+5.),mid=hsValue(q*2.6+1.);
    vec3 c=outgoingLight*(.88+.18*broad+.08*(mid-.5)+near*.09*(hsValue(q*44.)-.5));
    float a=hsValue(vec2(q.x*4.4,3.)),s=hsValue(vec2(q.x*15.,hkPos.y*.4));
    c*=1.-.26*smoothstep(.40,.80,a*.65+s*.35)*smoothstep(6.0,10.3,hkPos.y);
    outgoingLight=c;
  `);

  // ---- 6. Cantonese clay roof tiles, variegated green canopy glaze & polychrome Shiwan ridge ornaments (01.jpg, 51.jpg!)
  shade(clayTile,"claytile",HOLD+`
    vec2 q=hkPos.xz;float fw=bhFine(q),near=1.-smoothstep(.004,.025,fw);
    float rib=sin((q.x*24.+q.y*24.))*.065+sin((q.x-q.y)*24.)*.04;
    float course=1.-smoothstep(.01,.04+fw,abs(fract(q.x*3.4)-.5)*.29);
    float age=hsValue(q*1.8+2.)*.20+hsValue(q*6.5)*.10+near*.08*(hsValue(q*45.)-.5);
    vec3 c=outgoingLight*(.88+rib+age);
    c=mix(c,c*vec3(.66,.68,.62),smoothstep(.55,.84,hsValue(q*.9+14.))*.42);
    c*=1.-.12*course*near;
    outgoingLight=c;
  `);
  shade(clayRidge,"ridge",HOLD+`
    vec3 n=bhN;vec2 q=bhFace(hkPos,n);
    outgoingLight*=.82+.24*hsValue(q*1.9+4.)+.10*(hsValue(q*14.)-.5);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.64,.63,.58),smoothstep(.5,.9,n.y)*.45);
  `);
  // Wah To Hospital calm dark moss/jade-green glazed barrel tiles + subtle muted dusty grey-ash trough mortar wear (01.jpg, 52.jpg!)
  shade(greenGlaze,"glaze",HOLD+`
    vec3 n=bhN,ray=hsRay();vec3 r=reflect(ray,n);
    vec2 rel=hkPos.xz-vec2(-3.523,12.670);
    // Exact local canopy coordinates: uCan along King Sing St (-3.05..+3.05), dCan outward (0.02..0.90)
    float uCan=dot(rel,vec2(.35681,.93418));
    float dCan=dot(rel,vec2(-.93418,.35681));
    float sSlope=clamp((dCan-.08)/.805,0.,1.);
    float halfW=mix(2.54,3.05,sSlope);
    float tilePos=(uCan/halfW*.5+.5)*20.;
    // fract(tilePos)=0.0 on barrel tile crests (idx 0..20), fract(tilePos)=0.5 in concave valleys between barrel tiles
    float valleyDist=abs(fract(tilePos)-.5); // 0.0 in valley center, 0.5 on barrel crest
    float isSlopeBody=smoothstep(.08,.14,dCan)*(1.-smoothstep(.82,.88,dCan))*step(abs(uCan),halfW-.01);
    float yRoof=3.38+mix(.54,.14,sSlope)-.042*sin(3.14159*sSlope);
    // Narrow weathered mortar crevice strictly inside the recessed valley bottom (NO bright white zebra stripes!)
    float glazeMottle=hsValue(vec2(uCan*4.8,dCan*8.5))*.60+hsValue(vec2(uCan*13.,dCan*19.))*.40;
    float inValley=(1.-smoothstep(.07,.22,valleyDist))*smoothstep(yRoof+.074,yRoof+.022,hkPos.y)*isSlopeBody;
    // Subtle dusty glaze aging along bamboo-joint rings & crevice shoulders
    float bambooJoint=smoothstep(.38,.49,abs(fract(sSlope*6.)-.5))*isSlopeBody*.12;
    float sideDust=(1.-smoothstep(.10,.26,valleyDist))*smoothstep(.42,.80,glazeMottle)*isSlopeBody*.18;
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    // Rich calm dark moss/jade-green ceramic glaze with organic firing variation
    vec3 inkCol=outgoingLight*mix(vec3(.78,.86,.82),vec3(1.06,1.08,.99),hsValue(vec2(uCan*3.2,dCan*4.8))*.6+glazeMottle*.4);
    // Muted warm dusty grey-ash mortar patina in linear space (low contrast — reads weathered grey-green, NOT pure white!)
    vec3 ashPatina=vec3(.145,.162,.150)*lum*(.82+.32*glazeMottle);
    float patinaMix=clamp(inValley*(.40+.30*glazeMottle)+bambooJoint*(.45+.55*glazeMottle)+sideDust,0.,.62);
    vec3 c=mix(inkCol,ashPatina,patinaMix);
    float fres=.04+.22*pow(1.-abs(dot(n,ray)),3.8)*(1.-patinaMix*.65);
    vec3 sky=hsSoft(hkPos,r,.12);
    outgoingLight=c+sky*vec3(.20,.26,.24)*fres*hkStrength*(1.-.85*bhNight);
  `);
  // Polychrome Shiwan stoneware ceramic ridge ornaments (01.jpg & 52.jpg!):
  // Central dark indigo-cobalt pearl with pale celadon/cream carved lotus petals + twin compact stoneware carp beasts
  // with mottled celadon-grey ceramic scales & dark chestnut-mahogany/burnt-sienna glazed tips (NOT smooth orange hooks!).
  shade(ceramicGlaze,"ceramic",`
    vec3 n=bhN,ray=hsRay();
    float uCan=abs(dot(hkPos.xz-vec2(-3.503,12.663),vec2(.3570,.9341)));
    float isFinial=smoothstep(.58,.78,uCan);
    float mottle=hsValue(hkPos.xy*26.+hkPos.z*22.);
    float fine=hsValue(hkPos.xy*64.+hkPos.z*48.);
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    // Central pearl: deep glossy cobalt-indigo medallion core surrounded by crisp celadon/cream stoneware petals
    float isCore=1.-smoothstep(.04,.095,length(vec2(uCan,hkPos.y-4.12)));
    vec3 centerCol=mix(vec3(.24,.30,.30),vec3(.56,.60,.55),smoothstep(.38,.78,mottle*.65+n.y*.35));
    centerCol=mix(centerCol,vec3(.07,.11,.20),isCore*.90);
    // Twin side Shiwan beasts: celadon-slate stoneware sculpted torso mottled with glossy dark-umber & burnt-sienna tail/head glaze!
    float hiTip=smoothstep(4.08,4.22,hkPos.y);
    vec3 beastBody=mix(vec3(.22,.27,.26),vec3(.48,.50,.44),smoothstep(.35,.78,mottle*.6+fine*.4));
    vec3 beastGlaze=mix(vec3(.26,.12,.07),vec3(.44,.22,.10),smoothstep(.25,.82,mottle*.5+n.y*.5));
    vec3 beastCol=mix(beastBody,beastGlaze,clamp(.35+.60*hiTip+smoothstep(.52,.82,mottle)*.25,0.,1.));
    vec3 baseCol=mix(centerCol,beastCol,isFinial);
    float fres=.08+.42*pow(1.-abs(dot(n,ray)),3.4);
    vec3 specTint=mix(vec3(.72,.84,.86),vec3(.82,.74,.62),isFinial);
    outgoingLight=baseCol*lum+hsSoft(hkPos,reflect(ray,n),.07)*specTint*fres*.58*hkStrength*(1.-.85*bhNight);
  `);

  // ---- 7. Fair-faced concrete (zigzag stair, lift shaft, bridge decks), granite & timber
  shade(rawConcrete,"conc",HOLD+`
    vec3 n=bhN;vec2 q=bhFace(hkPos,n);float fw=bhFine(q),near=1.-smoothstep(.003,.020,fw);
    vec2 panel=vec2(1.25,.85),j=abs(fract(q/panel)-.5)*panel;
    float seam=(1.-smoothstep(.004,.010+fw,min(j.x,j.y)))*min(1.,.016/fw+.05);
    float var1=hsHash(floor(q/panel));
    vec3 c=outgoingLight*(.86+.18*hsValue(q*.7)+.09*(var1-.5)+near*.10*(hsValue(q*55.)-.5));
    c*=1.-.20*seam;
    // Subtle formwork tie-holes & vertical rainwater aging on exterior concrete stairs (43.jpg!)
    vec2 tie=abs(fract(q/vec2(.62,.42))-.5)*vec2(.62,.42);
    float hole=(1.-smoothstep(.008,.016+fw,length(tie)))*near*step(abs(n.y),.65);
    c*=1.-.28*hole;
    c*=1.-.24*smoothstep(.48,.84,hsValue(vec2(q.x*4.,q.y*.35)+8.))*step(abs(n.y),.65);
    outgoingLight=c;
  `);
  shade(stoneGranite,"granite",HOLD+`
    vec3 n=bhN;vec2 q=bhFace(hkPos,n);float fw=bhFine(q),near=1.-smoothstep(.002,.018,fw);
    float speck=hsHash(floor(q*220.))-.5,grain=hsValue(q*36.)-.5;
    vec3 c=outgoingLight*(.88+.18*hsValue(q*1.8)+near*(.24*speck+.14*grain));
    c*=1.-.22*exp(-max(hkPos.y-bhGround(hkPos),0.)*3.5);
    outgoingLight=c;
  `);
  for(const [m,tag] of [[darkWood,"dwood"],[doorMahog,"mahog"],[railWood,"rwood"],[warmWood,"wwood"]]){
    shade(m,tag,HOLD+`
      vec3 n=bhN;vec2 q=bhFace(hkPos,n);float fw=bhFine(q),near=1.-smoothstep(.002,.018,fw);
      float g1=hsValue(vec2(q.x*65.,q.y*3.2)),g2=hsValue(q*2.6+3.);
      outgoingLight*=.88+.18*g2+near*.14*(g1-.5);
    `);
  }

  // ---- 8. Painted royal-blue wrought iron, heritage green iron & sleek bronze-grey bridge steel (59.jpg, 43.jpg!)
  for(const [m,tag,tint,str] of [
    [ironBlue,"ironb",".24,.64,.96",0.72],
    [ironGreen,"irong",".22,.42,.34",0.58],
    [ironDark,"irond",".28,.30,.33",0.55],
    [steelBridge,"steelb",".44,.39,.35",0.68],
    [ironBridge,"ironbr",".40,.36,.32",0.64],
  ]){
    shade(m,tag,`
      vec3 n=bhN,ray=hsRay();
      float fres=.08+.48*pow(1.-abs(dot(n,ray)),3.6);
      float wear=.88+.22*hsValue(hkPos.xy*14.+hkPos.z*9.);
      outgoingLight=outgoingLight*wear+hsSoft(hkPos,reflect(ray,n),.12)*vec3(${tint})*fres*${str.toFixed(2)}*hkStrength*(1.-.85*bhNight);
    `);
  }

  // ---- 9. Courtyard permeable weathered dark-grey concrete cross-lattice grass pavers (calibrated to 43.jpg!)
  // Rough aged grey concrete cross/diamond blocks (~60% concrete) with natural muted dark-olive grass tufts!
  shade(courtPaver,"grasspaver",`
    vec2 q=hkPos.xz;float fw=bhFine(q),near=1.-smoothstep(.003,.032,fw);
    // Rotate paver lattice slightly to follow courtyard alignment along King Sing St
    vec2 u=vec2(q.x*.933-q.y*.360, q.x*.360+q.y*.933);
    vec2 cell=u*2.45,id=floor(cell),f=fract(cell);
    // Interlocking concrete cross-lattice blocks (wider concrete webs, smaller recessed grass cells — matches 43.jpg!)
    float rim=max(step(f.x,.21)+step(.79,f.x),step(f.y,.21)+step(.79,f.y));
    float bar=max(step(abs(f.x-.5),.115),step(abs(f.y-.5),.115));
    float conc=clamp(rim+bar,0.,1.);
    float wear=smoothstep(.22,.82,hsValue(q*.32+3.1)*.62+hsValue(q*1.7)*.38);
    float blades=hsValue(q*58.)*.6+hsHash(floor(q*165.))*.4;
    // Muted natural dark olive-moss grass & dark earth (NO neon lime green!)
    vec3 grass=mix(vec3(.052,.082,.038),vec3(.094,.132,.054),wear)*(.74+.48*blades);
    vec3 soil=vec3(.095,.090,.078)*(.82+.32*blades);
    vec3 fill=mix(soil,grass,smoothstep(.20,.65,hsValue(id*.7+2.)*.55+wear*.48));
    // Weathered rough warm-grey concrete lattice (toned down in atlas for dark-map harmony!)
    vec3 stone=vec3(${atlas?".102,.100,.095":".162,.158,.148"})*(.84+.24*hsHash(id)+near*.20*(hsValue(q*48.)-.5));
    // Foot-traffic darkening along courtyard seating & entry paths
    stone*=.86+.22*hsValue(q*.45+9.);
    vec3 c=mix(fill,stone,conc);
    float lum=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*lum*.94;
  `);

  // ---- 10. Sidewalk poured concrete slabs (harmonized in atlas mode so no bright grey patch glares on dark map!)
  shade(footpath,"footpath",`
    vec2 q=hkPos.xz;float fw=bhFine(q),near=1.-smoothstep(.003,.035,fw);
    vec2 s=vec2(1.25,1.25),g=q/s,id=floor(g),r=min(fract(g),1.-fract(g))*s;
    float joint=(1.-smoothstep(.004,.010+fw,min(r.x,r.y)))*min(1.,.020/fw+.05);
    float h=hsHash(id);
    vec3 c=vec3(${atlas?".094,.096,.096":".172,.168,.160"})*(.84+.22*h)*(.84+.26*hsValue(q*.45+4.));
    c*=1.+near*(.22*(hsHash(floor(q*150.))-.5)+.12*(hsValue(q*36.)-.5));
    c*=1.-.48*joint;
    c*=1.-.34*step(.984,hsHash(floor(q*5.5)))*(1.-smoothstep(.03,.05,length(fract(q*5.5)-.5)*.18))*near;
    float lum=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*lum*.94;
  `);

  // ---- 11. Heritage Tong Lau casement glass (soft daylight sky + warm street reflection + subtle interior curtains & depth!)
  // Eliminates the uniform black skyscraper silhouette from hk.glass!
  shade(winGlass,"winglass",`
    vec3 n=bhN,ray=hsRay();
    vec2 q=bhFace(hkPos,n);
    vec2 paneId=floor(q/vec2(.52,.68)), bayId=floor(q/vec2(1.45,2.40));
    float hPane=hsHash(paneId), hBay=hsHash(bayId+17.);
    // Subtle hand-blown glass tilt variation per pane so adjacent panes catch slightly different sky brightness!
    vec3 nTilt=normalize(n+vec3((hPane-.5)*.06,(hsHash(paneId+9.)-.5)*.05,(hBay-.5)*.04));
    vec3 r=reflect(ray,nTilt);
    // Soft overcast Wan Chai sky gradient above + warm muted opposite-building street bounce below (ZERO black skyscrapers!)
    float skyUp=smoothstep(-.22,.48,r.y);
    vec3 reflSky=mix(vec3(.13,.17,.20),vec3(.38,.47,.55),skyUp);
    reflSky*=.84+.28*hsValue(r.xz*2.8+vec2(hPane*3.,1.2));
    // Interior depth behind glass: dark warm room + soft pleated pale-cream curtains/blinds on ~48% of bays (02.jpg!)
    vec2 bayF=fract(q/vec2(1.45,2.40));
    float hasCurtain=step(.48,hBay);
    float curtainMask=smoothstep(.42,.12,abs(bayF.x-.5))*hasCurtain*(.45+.55*smoothstep(.15,.85,bayF.y));
    float pleat=.84+.16*sin(q.x*34.+hBay*6.);
    vec3 roomDeep=mix(vec3(.028,.034,.040),vec3(.075,.068,.058),hsHash(bayId+3.));
    vec3 curtainCol=mix(vec3(.24,.23,.19),vec3(.34,.31,.26),hsHash(bayId+11.))*pleat;
    vec3 inside=mix(roomDeep,curtainCol,curtainMask*.72);
    float fres=.14+.46*pow(1.-abs(dot(nTilt,ray)),2.8);
    vec3 dayCol=mix(inside,reflSky,clamp(fres*(.62+.26*hPane),0.,.54));
    outgoingLight=mix(dayCol,inside*.35,bhNight*.85);
  `);

  // ---- 12. No. 74A Hing Wan Street vintage Hong Kong coloured patterned glass (ruby, amber, emerald & frosted panes, 50.jpg!)
  shade(stainGlass74A,"stain74a",`
    vec3 n=bhN,ray=hsRay();
    vec2 q=bhFace(hkPos,n);
    // Align stained-glass grid cells to 74A's 2x4 casement muntins (~0.56m x 0.49m panes)
    vec2 cell=floor(q/vec2(.56,.49));
    float hc=hsHash(cell+vec2(7.,13.));
    // Vintage HK textured patterned glass colours: ruby red, warm amber, emerald green, pale frosted blue-grey
    vec3 tintCol=hc<.24?vec3(.46,.14,.13):(hc<.48?vec3(.52,.38,.12):(hc<.74?vec3(.14,.36,.24):vec3(.22,.34,.38)));
    // Textured pebbled rolled-glass sparkle
    float pebble=.84+.32*hsValue(q*68.);
    vec3 r=reflect(ray,n);
    vec3 sky=mix(vec3(.22,.26,.28),vec3(.56,.66,.74),smoothstep(-.2,.5,r.y));
    float fres=.14+.46*pow(1.-abs(dot(n,ray)),3.0);
    vec3 col=mix(tintCol*pebble*.72,sky,clamp(fres*.55,0.,.62));
    outgoingLight=mix(col,tintCol*.22,bhNight*.82);
  `);

  ctx.bhMaterials={street,shade,HOLD,DECL,night};
  return {
    setNight(isNight){night.value=isNight?1:0;}
  };
};
