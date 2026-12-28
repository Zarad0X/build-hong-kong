/* Close-tier procedural materials & metric shaders for Kowloon Walled City Park (九龍寨城公園).
 * Loaded only in mapExterior and viewer (never in distant "map").
 * Calibrated directly to dated Wikimedia Commons photographs (2011-2025):
 * - Ultra-dark charcoal Cantonese water-ground brick (水磨青磚細白縫, 06.jpg)
 * - Non-repeating large-period weathered mossy antique brick (19.jpg/36.jpg/44.jpg)
 * - Aged dark charcoal-brown clay barrel tiles (布瓦/筒瓦, 07.jpg/09.jpg/46.jpg) & dark plaster ridges
 * - Deep Hong Kong blue-grey slate crazy-paving, dark Cantonese clay courtyard bricks,
 *   high-contrast Jiangnan octagonal river-pebble mosaic (花街鋪地), deep charcoal pebble Chess plaza
 * - Deep emerald-olive park turf & humus soil, textured Remnants pit grass, porous 3D-mottled Taihu karst
 *   & warm reddish-ochre layered Huangshi (Commander Rock 司令石, 40.jpg)
 * - Glossy dark ink-olive reflective Jiangnan pond water & dark wet mossy waterfall cliff (34.jpg)
 * - Matte pitted charcoal cast-iron cannons (04.jpg), burnished metallic cast bronze Walled City model (43.jpg),
 *   warm muted lattice glass (08.jpg) & true double-sided alpha-cutout carved redwood screen doors (12.jpg/13.jpg) */
window.buildKwcParkMaterials=function buildKwcParkMaterials({T,hk,detail,m}){
  const street=window.HK_PROPS.street({hk,detail});
  const night={value:0};
  const DECL=street.STREET+`
    uniform float kwcNight;
    #define kwcN hsAxis(inverseTransformDirection(normal,viewMatrix))
    vec2 kwcFace(vec3 p,vec3 n){
      return abs(n.y)>.68?p.xz:vec2(dot(p.xz,normalize(vec2(n.z,-n.x)+1e-5)),p.y);
    }
    float kwcFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    vec2 kwcVoronoi(vec2 x){
      vec2 n=floor(x),f=fract(x);
      float d1=8.,d2=8.,id=0.;
      for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
        vec2 g=vec2(float(i),float(j));
        vec2 o=vec2(hsHash(n+g),hsHash(n+g+vec2(17.3,31.7)));
        vec2 r=g+(.16+.68*o)-f;
        float d=dot(r,r);
        if(d<d1){d2=d1;d1=d;id=hsHash(n+g+vec2(53.1,11.9));}
        else if(d<d2){d2=d;}
      }
      return vec2(sqrt(d2)-sqrt(d1),id);
    }`;
  const HOLD=`float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.76);`;
  const uniforms=()=>({...street.uniforms(),kwcNight:night});
  const shade=(mat,key,body,extra="",more={})=>{
    hk.shader(mat,"kwc-"+key+"-v2",body,{...uniforms(),...more},DECL+extra);
    return mat;
  };

  for(const k of ["qingBrick","qingBrickDark","qingBrickCourtyard","qingBrickRear","plaster","plasterWarm","plasterCourtyard",
    "granite","graniteLight","graniteDark","whiteStone","paving","pavingDark","pebblePath","southRamp",
    "courtyardFloor","rearCourtFloor","timber","timberRed","timberDark","timberWarm","tile","tileYamen",
    "tileRidge","ground","moss","soil","taihuRock","ruinRock","pitWall","pitCoping","cannonIron","bronze","darkMetal"]){
    if(m[k]){m[k].map=null;m[k].bumpMap=null;m[k].needsUpdate=true;}
  }

  // 1. YAMEN FRONT & SIDE FACADE: Ultra-dark charcoal-black Cantonese water-ground brick with fine white lime joints (06.jpg/04.jpg)
  m.qingBrick.color.set("#1a1e22");m.qingBrick.roughness=.88;
  shade(m.qingBrick,"brick-front",HOLD+`
    vec3 n=kwcN;vec2 q=kwcFace(hkPos,n);float fw=kwcFine(q),near=1.-smoothstep(.002,.018,fw);
    vec2 S=vec2(.235,.064),g=q/S;float row=floor(g.y);g.x+=mod(row,2.)*.5;
    vec2 id=vec2(floor(g.x),row),f=fract(g),d=min(f,1.-f)*S;
    // Razor-thin crisp white mortar joints matching 06.jpg (NO thick zebra lines!)
    float jw=.0036,joint=(1.-smoothstep(jw*.35,jw+fw*.75,min(d.x,d.y)))*min(1.,(jw*1.4)/(fw+.0035));
    float h1=hsHash(id),h2=hsHash(id+29.3);
    vec3 brick=mix(vec3(.022,.026,.031),vec3(.052,.057,.064),h1*.75+h2*.25);
    brick*=.92+.16*hsValue(q*vec2(.55,.85)+4.);
    brick*=1.+near*(.22*(hsValue(q*98.)-.5)+.10*(hsHash(floor(q*290.))-.5));
    vec3 mortar=vec3(.50,.51,.49)*(.90+.18*hsValue(q*7.));
    vec3 c=mix(brick,mortar,joint*.86);
    float damp=1.-smoothstep(2.3,3.05,hkPos.y);
    c*=1.-.22*damp*(.45+.55*hsValue(vec2(q.x*1.7,q.y*1.2)));
    outgoingLight=c*lum0;`);

  // 2. WEATHERED ANTIQUE GREY BRICK: Perimeter walls, Gate piers, Rear Yamen, Ruins pit (19.jpg/28.jpg/36.jpg/44.jpg)
  //    Multi-scale non-repeating weathering using incommensurate world frequencies (eliminates 2-3 m periodic streaks!)
  m.qingBrickDark.color.set("#444744");m.qingBrickDark.roughness=.93;
  shade(m.qingBrickDark,"brick-old",HOLD+`
    vec3 n=kwcN;vec2 q=kwcFace(hkPos,n);float fw=kwcFine(q),near=1.-smoothstep(.003,.024,fw);
    vec2 S=vec2(.24,.068),g=q/S;float row=floor(g.y);g.x+=mod(row,2.)*.5;
    vec2 id=vec2(floor(g.x),row),f=fract(g),d=min(f,1.-f)*S;
    float jw=.0055,joint=(1.-smoothstep(jw*.4,jw+fw*.85,min(d.x,d.y)))*min(1.,(jw*1.45)/(fw+.004));
    float h1=hsHash(id),h2=hsHash(id+43.7),h3=hsHash(id+91.1);
    vec3 cool=mix(vec3(.080,.085,.082),vec3(.185,.188,.178),h1);
    vec3 warm=vec3(.215,.185,.148)*(.80+.35*h2);
    vec3 brick=mix(cool,warm,smoothstep(.62,.92,h3)*.68);
    // Broad organic macro weathering (10m-25m scale so perimeter walls never show repeating stripes!)
    float macro=.76+.42*(hsValue(hkPos.xz*.07+1.3)*.6+hsValue(hkPos.xz*.23+8.1)*.4);
    brick*=macro;
    brick*=1.+near*(.26*(hsValue(q*85.)-.5)+.14*(hsHash(floor(q*240.))-.5));
    vec3 mortar=vec3(.28,.285,.265)*(.84+.28*hsValue(q*6.));
    vec3 c=mix(brick,mortar,joint*.68);
    // Deep mossy/soot dampness near wall feet, coping crowns & organic lichen patches (36.jpg/44.jpg)
    float mossPatch=smoothstep(.42,.80,hsValue(hkPos.xz*.37+q.y*.65+7.)*.6+hsValue(q*2.7)*.4);
    float sootCrown=smoothstep(.50,.92,n.y);
    float stain=smoothstep(.54,.90,hsValue(vec2(q.x*.39+hkPos.z*.11,q.y*.18+2.))*.65+hsValue(vec2(q.x*1.7,q.y*.31))*.35);
    c=mix(c,c*vec3(.44,.52,.36),mossPatch*.48);
    c*=1.-.32*stain;
    c*=mix(1.,.58,sootCrown);
    outgoingLight=c*lum0;`);

  // 3. YAMEN FRONT COURTYARD WEST WING: Dusty blue-grey Cantonese brick (05.jpg/15.jpg)
  if(m.qingBrickCourtyard){
    m.qingBrickCourtyard.color.set("#525d68");m.qingBrickCourtyard.roughness=.89;
    shade(m.qingBrickCourtyard,"brick-court",HOLD+`
      vec3 n=kwcN;vec2 q=kwcFace(hkPos,n);float fw=kwcFine(q),near=1.-smoothstep(.003,.022,fw);
      vec2 S=vec2(.235,.066),g=q/S;float row=floor(g.y);g.x+=mod(row,2.)*.5;
      vec2 id=vec2(floor(g.x),row),f=fract(g),d=min(f,1.-f)*S;
      float jw=.0045,joint=(1.-smoothstep(jw*.4,jw+fw*.8,min(d.x,d.y)))*min(1.,(jw*1.4)/(fw+.004));
      float h1=hsHash(id),h2=hsHash(id+37.1);
      vec3 brick=mix(vec3(.095,.120,.150),vec3(.225,.248,.275),h1*.7+h2*.3)*(.84+.28*hsValue(q*.75));
      brick*=1.+near*(.20*(hsValue(q*85.)-.5));
      vec3 c=mix(brick,vec3(.48,.49,.47),joint*.74);
      float damp=1.-smoothstep(2.6,3.6,hkPos.y);
      c*=1.-.26*damp*(.45+.55*hsValue(q*1.8));
      c*=1.-.22*smoothstep(.54,.88,hsValue(vec2(q.x*1.9,q.y*.22)));
      outgoingLight=c*lum0;`);
  }

  // 3b. YAMEN REAR COURTYARD AGED MULTI-TONE CANTONESE BLUE BRICK (19.jpg/20.jpg!)
  //     Dramatic brick-to-brick tone variation (charcoal, blue-grey, silver-grey, warm ochre-tan) + heavy damp/soot lower courses
  if(m.qingBrickRear){
    m.qingBrickRear.color.set("#4c4e49");m.qingBrickRear.roughness=.94;
    shade(m.qingBrickRear,"brick-rear-yamen",HOLD+`
      vec3 n=kwcN;vec2 q=kwcFace(hkPos,n);float fw=kwcFine(q),near=1.-smoothstep(.002,.024,fw);
      vec2 S=vec2(.23,.064),g=q/S;float row=floor(g.y);g.x+=mod(row,2.)*.5;
      vec2 id=vec2(floor(g.x),row),f=fract(g),d=min(f,1.-f)*S;
      float jw=.0060,joint=(1.-smoothstep(jw*.35,jw+fw*.85,min(d.x,d.y)))*min(1.,(jw*1.5)/(fw+.004));
      float h1=hsHash(id),h2=hsHash(id+41.3),h3=hsHash(id+89.7);
      // Four distinct Cantonese fired-brick shades seen in 19.jpg: soot-dark, blue-grey, pale weathered silver, warm buff-ochre
      vec3 bDark=vec3(.042,.046,.044),bBlue=vec3(.125,.142,.152),bPale=vec3(.255,.258,.242),bWarm=vec3(.230,.182,.132);
      vec3 brick=mix(bDark,bBlue,smoothstep(.08,.55,h1));
      brick=mix(brick,bPale,smoothstep(.58,.94,h1)*.85);
      brick=mix(brick,bWarm,smoothstep(.68,.95,h2)*.72);
      brick*=.78+.38*hsValue(q*vec2(.55,.85)+3.1);
      brick*=1.+near*(.28*(hsValue(q*90.)-.5)+.14*(hsHash(floor(q*240.))-.5));
      vec3 mortar=vec3(.38,.37,.33)*(.80+.34*hsValue(q*6.5));
      vec3 c=mix(brick,mortar,joint*.78);
      // Heavy damp black-moss rising from courtyard floor (19.jpg/20.jpg bottom 1.2 m) + vertical rain weathering
      float riseDamp=1.-smoothstep(3.45,4.85,hkPos.y+(.45*hsValue(vec2(q.x*1.1,1.7))-.18));
      float sootStreak=smoothstep(.46,.84,hsValue(vec2(q.x*1.2,q.y*.20+5.))*.65+hsValue(vec2(q.x*4.2,q.y*.38))*.35);
      c=mix(c,c*vec3(.24,.28,.20),clamp(riseDamp*.82+sootStreak*.36,0.,.84));
      outgoingLight=c*lum0;`);
  }

  // 4. WHITEWASHED JIANGNAN LIME PLASTER & WEATHERED YAMEN COURTYARD LIMEWASH (05.jpg/29.jpg/34.jpg/41.jpg/47.jpg)
  for(const [matRef,key,baseHex,wear] of [
    [m.plaster,"plaster","#dcd7cc",1.10],
    [m.plasterWarm,"plaster-warm","#d2cbbe",1.30],
    ...(m.plasterCourtyard?[[m.plasterCourtyard,"plaster-court","#ccc5b6",1.85]]:[]),
  ]){
    matRef.color.set(baseHex);matRef.roughness=.93;
    shade(matRef,key,HOLD+`
      vec3 n=kwcN;vec2 q=kwcFace(hkPos,n);float fw=kwcFine(q),near=1.-smoothstep(.003,.022,fw);
      float broad=.91+.14*(hsValue(q*.35+2.3)-.5)+.08*(hsValue(q*1.6+9.)-.5);
      float patchM=hsValue(q*.95+14.2)-.5;
      float grit=near*((hsValue(q*44.)-.5)*.08+(hsHash(floor(q*190.))-.5)*.06);
      float streak=smoothstep(.46,.86,hsValue(vec2(q.x*1.1+hkPos.z*.13,q.y*.16+5.))*.65+hsValue(vec2(q.x*5.2,q.y*.38))*.35);
      float lowWater=(1.-smoothstep(.65,1.95,hkPos.y))*step(abs(n.y),.5);
      float courtBase=(1.-smoothstep(2.60,3.65,hkPos.y))*step(abs(n.y),.5)*step(1.5,${wear.toFixed(2)});
      vec3 c=diffuseColor.rgb*(broad+patchM*.09*${wear.toFixed(2)}+grit);
      c=mix(c,c*vec3(.74,.71,.65),clamp(streak*.28*${wear.toFixed(2)},0.,.44));
      c=mix(c,c*vec3(.62,.63,.54),clamp((lowWater*.38+courtBase*.46)*${wear.toFixed(2)},0.,.54));
      c*=mix(1.,.80,smoothstep(.65,.95,n.y));
      outgoingLight=c*lum0;`);
  }

  // 5. AGED DARK CHARCOAL-BROWN CANTONESE & JIANGNAN CLAY BARREL ROOF TILES (布瓦/筒瓦, 07.jpg/09.jpg/35.jpg/46.jpg/47.jpg)
  const makeTileShader=(matRef,key,baseHex,wTile,cTile,warmth,mossAmt)=>{
    matRef.color.set(baseHex);matRef.roughness=.80;matRef.metalness=.03;
    shade(matRef,key,HOLD+`
      vec3 n=kwcN,ray=hsRay();
      vec3 down=vec3(n.x*n.y,n.y*n.y-1.,n.z*n.y);
      down=length(down)>.05?normalize(down):vec3(0.,0.,1.);
      vec3 along=normalize(cross(n,down));
      vec2 p=vec2(dot(hkPos,along),dot(hkPos,down));
      vec2 S=vec2(${wTile.toFixed(3)},${cTile.toFixed(3)}),q=p/S,id=floor(q),f=fract(q);
      float fw=kwcFine(p),near=1.-smoothstep(.012,.085,fw);
      float barrel=sin(3.14159*f.x);
      float groove=smoothstep(.04,.16,f.x)*(1.-smoothstep(.84,.96,f.x));
      float rib=mix(.38,1.32,pow(max(barrel,0.),.68)*groove);
      float lap=1.-.48*smoothstep(.72,.98,f.y);
      float tileTone=.80+.34*hsHash(id)+.10*(hsValue(p*.65)-.5);
      vec3 clay=diffuseColor.rgb*tileTone*mix(1.,rib*lap,.78+.22*near);
      clay*=mix(vec3(1.),vec3(1.16,.97,.86),${warmth.toFixed(2)}*hsHash(id+19.));
      float moss=smoothstep(.48,.86,hsValue(hkPos.xz*.38+3.)*.6+hsValue(hkPos.xz*1.9)*.4);
      clay=mix(clay,vec3(.095,.115,.068),moss*${mossAmt.toFixed(2)}*(1.-.4*barrel));
      vec3 r=reflect(ray,n);
      float fres=pow(1.-abs(dot(n,ray)),2.6);
      // Crisp sky-catchlight along cylindrical barrel-tile ridges (47.jpg!)
      float geomRidge=pow(max(0.,dot(n,normalize(vec3(-.35,.88,.30)))),2.0);
      vec3 skySpec=hsSoft(hkPos,r,.22)*(.04+.11*fres)*mix(.28,1.25,max(barrel,geomRidge))*hkStrength*(1.-kwcNight*.7);
      outgoingLight=clay*lum0+skySpec;`);
  };
  makeTileShader(m.tile,"tile-pavilion","#343433",.185,.235,.26,.28);
  if(m.tileYamen)makeTileShader(m.tileYamen,"tile-yamen","#37332f",.205,.250,.55,.24);

  // 6. WEATHERED LIME-PLASTER ROOF RIDGES & BOAT RIDGES (灰塑脊, 07.jpg/10.jpg/47.jpg)
  m.tileRidge.color.set("#7c7d77");m.tileRidge.roughness=.89;
  shade(m.tileRidge,"ridge",HOLD+`
    vec3 n=kwcN;vec2 q=kwcFace(hkPos,n);float fw=kwcFine(q),near=1.-smoothstep(.003,.025,fw);
    float mott=.84+.26*hsValue(q*1.1+5.)+.10*(hsValue(q*5.2)-.5);
    float grit=near*.12*(hsValue(q*60.)-.5);
    vec3 c=diffuseColor.rgb*(mott+grit);
    c*=mix(1.,.64,smoothstep(.50,.92,n.y)*(.55+.45*hsValue(hkPos.xz*1.8)));
    c=mix(c,c*vec3(.68,.69,.62),smoothstep(.48,.85,hsValue(vec2(q.x*3.2,q.y*.45)))*.40);
    outgoingLight=c*lum0;`);

  // 7. AGED JIANGNAN LACQUERED TIMBER (04.jpg/08.jpg/25.jpg/46.jpg/47.jpg)
  const makeTimberShader=(matRef,key,baseHex,gloss)=>{
    matRef.color.set(baseHex);matRef.roughness=.70;
    shade(matRef,key,HOLD+`
      vec3 n=kwcN,ray=hsRay();vec2 q=kwcFace(hkPos,n);float fw=kwcFine(q),near=1.-smoothstep(.002,.018,fw);
      float grain=hsValue(vec2(q.x*76.,q.y*2.4)),wide=hsValue(vec2(q.x*7.5,q.y*.7)+4.);
      float wear=smoothstep(.54,.88,hsValue(q*vec2(2.6,1.2)+9.));
      vec3 c=diffuseColor.rgb*(.86+.24*wide+near*.18*(grain-.5))*(1.-.16*wear);
      c*=mix(.82,1.,smoothstep(.15,.95,fract(max(hkPos.y,0.)/4.5)*4.5));
      vec3 wn=normalize(n+.020*(grain-.5));
      float fres=pow(1.-abs(dot(wn,ray)),4.);
      vec3 sheen=hsSoft(hkPos,reflect(ray,wn),.12)*(${gloss.toFixed(3)}+.15*fres)*hkStrength*(1.-kwcNight*.65);
      outgoingLight=c*lum0+sheen;`);
  };
  makeTimberShader(m.timber,"timber-dark-mahog","#44251c",.045);
  makeTimberShader(m.timberRed,"timber-crimson","#5f221c",.055);
  makeTimberShader(m.timberDark,"timber-teak","#32201a",.035);
  makeTimberShader(m.timberWarm,"timber-warm","#724a32",.045);

  // 8. LAYERED SUBTROPICAL PARK TURF, SHADED UNDERSTORY, WARM HUMUS EARTH & FEATHERED OUTER BANK (09.jpg/08.jpg/44.jpg)
  m.ground.color.set("#a6b492");m.ground.roughness=.96;
  shade(m.ground,"turf",HOLD+`
    vec3 n=kwcN;vec2 p=hkPos.xz;float fw=kwcFine(p),near=1.-smoothstep(.004,.095,fw);
    float broad=hsValue(p*.065+1.7)*.55+hsValue(p*.22+8.4)*.45;
    float mid=hsValue(p*1.15+3.1)*.52+hsValue(p*3.8+12.2)*.48;
    float clump=hsValue(p*9.2+2.1);
    float blades=near*(.38*(hsValue(p*28.)-.5)+.28*(hsHash(floor(p*84.))-.5));
    // Natural sunlit HK park turf -> shaded canopy moss -> warm humus soil (calm natural saturation matching 09.jpg!)
    vec3 shadeTint=vec3(.58,.64,.54),sunTint=vec3(.96,.90,.74);
    vec3 lush=diffuseColor.rgb*mix(shadeTint,sunTint,broad);
    lush*=.78+.38*mid+.22*(clump-.5)+blades;
    // Exposed warm humus earth & leaf litter on steeper slopes, rockery bases and under dense canopies
    float slopeSoil=1.-smoothstep(.78,.94,n.y);
    float soilPocket=smoothstep(.44,.80,hsValue(p*.16+23.)*.55+hsValue(p*.78+5.)*.45);
    float litter=smoothstep(.56,.86,hsValue(p*4.8+11.));
    vec3 earth=mix(vec3(.20,.152,.098),vec3(.30,.230,.145),litter)*(.80+.38*hsValue(p*4.4)+near*.28*(hsHash(floor(p*64.))-.5));
    float isGreen=smoothstep(.015,.080,diffuseColor.g-max(diffuseColor.r,diffuseColor.b)*.84);
    vec3 c=mix(lush,earth,clamp((slopeSoil*.76+soilPocket*.48)*isGreen,0.,.84));
    c*=.84+.24*hsValue(p*.12-vec2(4.2,2.7));
    outgoingLight=c*lum0;`);

  // Opaque inner planted embankment & feathered noise-faded outer embankment skirt melting cleanly into dark basemap!
  if(m.bank){
    m.bank.color.set("#ffffff");m.bank.roughness=.97;
    shade(m.bank,"bank-inner",HOLD+`
      vec2 p=hkPos.xz;float fw=kwcFine(p),near=1.-smoothstep(.004,.095,fw);
      float g1=hsValue(p*.16+3.1)*.55+hsValue(p*1.3+8.7)*.45;
      float g2=hsValue(p*4.8+2.2);
      vec3 soil=vec3(.16,.125,.082)*(.78+.38*g2);
      vec3 turf=vec3(.13,.21,.075)*(.72+.48*g1);
      vec3 c=mix(soil,turf,smoothstep(.24,.66,g1));
      c*=diffuseColor.rgb*(1.+near*.28*(hsHash(floor(p*64.))-.5));
      outgoingLight=c*lum0;`);
  }
  if(m.bankFade){
    m.bankFade.color.set("#ffffff");m.bankFade.roughness=.97;
    shade(m.bankFade,"bank-fade",HOLD+`
      vec2 p=hkPos.xz;
      float g1=hsValue(p*.20+4.3)*.58+hsValue(p*1.5+9.1)*.42;
      float edgeNoise=(hsValue(p*.15+1.2)*.6+hsValue(p*.50+7.4)*.4-.5)*.30;
      vec3 soil=vec3(.11,.095,.072),turf=vec3(.085,.152,.060);
      vec3 c=mix(soil,turf,smoothstep(.26,.70,g1))*diffuseColor.rgb;
      outgoingLight=c*lum0;
      diffuseColor.a=clamp(smoothstep(.04,.94,diffuseColor.a+edgeNoise)*smoothstep(.005,.32,hkPos.y),0.,1.);`);
  }

  // South Gate Remnants sunken pit natural muted dark grass mixed with dry straw-yellow & bare brown earth (44.jpg!)
  m.moss.color.set("#364a20");m.moss.roughness=.97;
  shade(m.moss,"pit-lawn",HOLD+`
    vec2 p=hkPos.xz;float fw=kwcFine(p),near=1.-smoothstep(.003,.085,fw);
    float p1=hsValue(p*.34+2.1),p2=hsValue(p*1.8+7.4),p3=hsValue(p*6.8+1.3);
    // Darker, natural low-saturation Hong Kong grass (ZERO neon lime!)
    vec3 turf=mix(vec3(.036,.070,.022),vec3(.092,.128,.034),p1*.48+p2*.34+p3*.18);
    // Generous dry golden-straw patches & damp bare brown soil around ruins, corners & fallen plaques (44.jpg!)
    float cornerDry=exp(-length(p-vec2(45.2,58.0))*.32)+.75*exp(-length(p-vec2(42.5,56.2))*.45);
    float dryMask=smoothstep(.44,.80,hsValue(p*.42+19.)*.58+hsValue(p*2.4+3.)*.42)+cornerDry*.85;
    float soilMask=smoothstep(.54,.84,hsValue(p*.58+31.2)*.55+hsValue(p*3.1+9.4)*.45);
    float edgeDark=smoothstep(3.9,5.2,max(abs(p.x-44.75),abs(p.y-53.50)));
    vec3 straw=vec3(.148,.114,.048)*(.82+.34*hsValue(p*5.4));
    vec3 bareSoil=vec3(.082,.060,.038)*(.76+.44*hsValue(p*7.8));
    turf=mix(turf,straw,clamp(dryMask*.68,0.,.82));
    turf=mix(turf,bareSoil,clamp(soilMask*.74+edgeDark*.42,0.,.78));
    // Crisp high-frequency grass blade & soil grain visible from pit rim (44.jpg!)
    float tuft=(hsValue(p*18.)-.5)*.54+(hsValue(p*48.)-.5)*.40+(hsHash(floor(p*110.))-.5)*.32;
    turf*=1.+mix(.56,1.,near)*tuft;
    outgoingLight=turf*lum0;`);

  // Weathered terracotta square-tile South Gate approach apron (36.jpg) & feathered outer blend!
  if(m.southRamp){
    m.southRamp.color.set("#5c443c");m.southRamp.roughness=.90;
    shade(m.southRamp,"south-ramp",HOLD+`
      vec2 p=hkPos.xz;float fw=kwcFine(p),near=1.-smoothstep(.003,.042,fw);
      vec2 S=vec2(.34,.34),g=p/S;vec2 id=floor(g),f=fract(g),d=min(f,1.-f)*S;
      float jw=.008,joint=(1.-smoothstep(jw*.35,jw+fw*.9,min(d.x,d.y)))*min(1.,(jw*1.4)/(fw+.004));
      float h=hsHash(id),broad=.84+.28*hsValue(p*.22+3.1);
      vec3 tile=mix(vec3(.145,.108,.094),vec3(.215,.152,.128),h)*broad;
      tile*=1.+near*(.20*(hsValue(p*38.)-.5)+.12*(hsHash(floor(p*140.))-.5));
      vec3 c=mix(tile,vec3(.072,.062,.056),joint*.76);
      outgoingLight=c*lum0;`);
  }
  if(m.southRampFade){
    m.southRampFade.color.set("#5c443c");m.southRampFade.roughness=.90;
    shade(m.southRampFade,"south-ramp-fade",HOLD+`
      vec2 p=hkPos.xz;
      vec2 S=vec2(.34,.34),g=p/S;vec2 id=floor(g),f=fract(g),d=min(f,1.-f)*S;
      float joint=1.-smoothstep(.004,.014,min(d.x,d.y));
      vec3 tile=mix(vec3(.135,.102,.088),vec3(.195,.142,.120),hsHash(id))*(.84+.26*hsValue(p*.22+3.1));
      vec3 c=mix(tile,vec3(.068,.060,.054),joint*.72);
      float edgeNoise=(hsValue(p*.18+2.1)*.6+hsValue(p*.55+7.2)*.4-.5)*.22;
      outgoingLight=c*lum0;
      diffuseColor.a=clamp(smoothstep(.04,.94,diffuseColor.a+edgeNoise),0.,1.);`);
  }

  m.soil.color.set("#4c3c2d");m.soil.roughness=.98;
  shade(m.soil,"soil",HOLD+`
    vec2 p=hkPos.xz;float fw=kwcFine(p),near=1.-smoothstep(.003,.065,fw);
    float leaf=smoothstep(.55,.88,hsValue(p*9.5+3.1));
    vec3 c=diffuseColor.rgb*(.76+.42*hsValue(p*1.8)+near*(.30*(hsValue(p*26.)-.5)+.22*(hsHash(floor(p*92.))-.5)));
    c=mix(c,vec3(.24,.18,.095),leaf*.42);
    outgoingLight=c*lum0;`);

  // 9. AGED BLUE-GREY HK SLATE CRAZY-PAVING (South Gate Plaza, Yamen Forecourt, East Gate, 04.jpg/07.jpg/09.jpg/28.jpg/29.jpg)
  m.paving.color.set("#52575b");m.paving.roughness=.87;
  shade(m.paving,"crazy-paving",HOLD+`
    vec2 p=hkPos.xz;float fw=kwcFine(p),near=1.-smoothstep(.003,.038,fw);
    vec2 v1=kwcVoronoi(p/.62);
    float jw=.024,joint=(1.-smoothstep(jw*.45,jw+fw*1.4,v1.x))*min(1.,(jw*1.4)/(fw+.012));
    // Authentic darker aged blue-grey Hong Kong slate flagstones (eliminates glaring white plaza!)
    vec3 stoneA=vec3(.115,.130,.142),stoneB=vec3(.188,.194,.192),stoneC=vec3(.155,.152,.138);
    vec3 sCol=mix(mix(stoneA,stoneB,v1.y),stoneC,smoothstep(.54,.92,fract(v1.y*7.13)));
    sCol*=.86+.26*hsValue(p*.26+4.2);
    sCol*=1.+near*(.22*(hsValue(p*34.)-.5)+.14*(hsHash(floor(p*150.))-.5));
    vec3 grout=mix(vec3(.078,.084,.078),vec3(.068,.085,.060),hsValue(p*1.5));
    vec3 c=mix(sCol,grout,joint*.82);
    // Natural damp darkening & footfall patina
    c*=.88+.20*hsValue(p*.12-vec2(2.,5.));
    outgoingLight=c*lum0;`);

  // 10. HIGH-CONTRAST JIANGNAN RIVER-PEBBLE MOSAIC PAVING (花街鋪地: Kuixing, Eight Floral Walks, 26.jpg/31.jpg/41.jpg/47.jpg)
  if(m.pebblePath){
    m.pebblePath.color.set("#6c6962");m.pebblePath.roughness=.85;
    shade(m.pebblePath,"pebble-mosaic",HOLD+`
      vec2 p=hkPos.xz;float fw=kwcFine(p),near=1.-smoothstep(.002,.042,fw);
      float tile=.72;
      vec2 u=p/tile,cell=floor(u),f=fract(u)-.5;
      float checker=mod(cell.x+cell.y,2.);
      float oct=max(max(abs(f.x),abs(f.y)),(abs(f.x)+abs(f.y))*.72);
      float rib=1.-smoothstep(.435,.475+fw*1.2,oct);
      float isDark=mix(checker,1.-checker,smoothstep(.46,.49,oct));
      vec2 pv=kwcVoronoi(p/.038);
      float pebEdge=smoothstep(.04,.22,pv.x);
      float pebShade=.72+.40*pv.y;
      // Rich dark charcoal slate pebbles vs warm weathered buff pebbles (41.jpg/47.jpg!)
      vec3 darkPeb=mix(vec3(.048,.054,.058),vec3(.115,.122,.118),pv.y)*pebShade;
      vec3 lightPeb=mix(vec3(.24,.215,.175),vec3(.41,.365,.295),pv.y)*pebShade;
      vec3 pebCol=mix(lightPeb,darkPeb,isDark);
      vec3 bed=mix(vec3(.15,.145,.13),vec3(.075,.080,.078),isDark);
      vec3 mosaic=mix(bed,pebCol,mix(.58,pebEdge,near));
      vec3 border=vec3(.16,.165,.16)*(.84+.26*hsValue(p*5.));
      vec3 c=mix(border,mosaic,rib);
      c*=.86+.22*hsValue(p*.32+3.3);
      outgoingLight=c*lum0;`);
  }

  // 11. DARK SLATE-CHARCOAL GRANITE ASHLAR PAVERS (Six Arts Terrace, South Gate Threshold, Yamen Runner, 36.jpg/46.jpg)
  m.pavingDark.color.set("#4e555b");m.pavingDark.roughness=.84;
  shade(m.pavingDark,"granite-ashlar",HOLD+`
    vec2 p=hkPos.xz;float fw=kwcFine(p),near=1.-smoothstep(.002,.028,fw);
    vec2 S=vec2(.44,.28),g=p/S;float row=floor(g.y);g.x+=mod(row,2.)*.5;
    vec2 id=vec2(floor(g.x),row),f=fract(g),d=min(f,1.-f)*S;
    float jw=.007,joint=(1.-smoothstep(jw*.4,jw+fw*.9,min(d.x,d.y)))*min(1.,(jw*1.4)/(fw+.004));
    float h=hsHash(id);
    vec3 c=diffuseColor.rgb*(.82+.32*h)*(.90+.18*hsValue(p*.45));
    c*=1.+near*(.22*(hsValue(p*55.)-.5)+.14*(hsHash(floor(p*190.))-.5));
    c=mix(c,vec3(.085,.090,.088),joint*.78);
    outgoingLight=c*lum0;`);

  // 12. YAMEN COURTYARD & PAVILION DECK AGED CANTONESE CLAY TILES (廣式青階磚, 05.jpg/12.jpg/19.jpg/46.jpg)
  if(m.courtyardFloor){
    m.courtyardFloor.color.set("#55544d");m.courtyardFloor.roughness=.88;
    shade(m.courtyardFloor,"yamen-court-floor",HOLD+`
      vec2 p=hkPos.xz;float fw=kwcFine(p),near=1.-smoothstep(.003,.032,fw);
      vec2 S=vec2(.38,.38),g=p/S;float row=floor(g.y);
      vec2 id=vec2(floor(g.x),row),f=fract(g),d=min(f,1.-f)*S;
      float joint=(1.-smoothstep(.004,.011+fw,min(d.x,d.y)))*min(1.,.014/(fw+.004));
      float h=hsHash(id);
      vec3 tileA=vec3(.125,.130,.122),tileB=vec3(.198,.192,.175);
      vec3 c=mix(tileA,tileB,h)*(.86+.26*hsValue(p*.38+1.2)+near*.18*(hsValue(p*32.)-.5));
      c=mix(c,vec3(.070,.074,.068),joint*.68);
      c*=.88+.18*hsValue(p*.20-3.);
      outgoingLight=c*lum0;`);
  }
  // 12b. YAMEN REAR COURTYARD WEATHERED DARK AGGREGATE PAVING (19.jpg/20.jpg — warm dark brownish-grey!)
  if(m.rearCourtFloor){
    m.rearCourtFloor.color.set("#3c372f");m.rearCourtFloor.roughness=.95;
    shade(m.rearCourtFloor,"yamen-rear-floor",HOLD+`
      vec2 p=hkPos.xz;float fw=kwcFine(p),near=1.-smoothstep(.003,.035,fw);
      float m1=hsValue(p*.42+2.1)*.52+hsValue(p*1.9+7.3)*.48;
      float grit=near*(.32*(hsValue(p*38.)-.5)+.22*(hsHash(floor(p*150.))-.5));
      vec3 c=mix(vec3(.062,.056,.046),vec3(.118,.108,.090),m1)*(1.+grit);
      // Damp moss-darkened margin beside courtyard walls
      float damp=smoothstep(.42,.82,hsValue(p*1.3+4.1));
      c=mix(c,c*vec3(.62,.68,.52),damp*.32);
      outgoingLight=c*lum0;`);
  }

  // 13. SPECKLED WARM/WEATHERED HONG KONG GRANITE (04.jpg/06.jpg/35.jpg/44.jpg)
  const makeGraniteShader=(matRef,key,baseHex,courseW,courseH,dampY)=>{
    matRef.color.set(baseHex);matRef.roughness=.85;
    shade(matRef,key,HOLD+`
      vec3 n=kwcN;vec2 q=kwcFace(hkPos,n);float fw=kwcFine(q),near=1.-smoothstep(.002,.024,fw);
      float speck=(hsHash(floor(q*180.))-.5)*.24+(hsValue(q*48.)-.5)*.16;
      float blotch=.90+.18*hsValue(q*.70+6.1);
      vec2 S=vec2(${courseW.toFixed(2)},${courseH.toFixed(2)}),g=q/S;
      vec2 f=fract(g),d=min(f,1.-f)*S;
      float joint=(1.-smoothstep(.003,.009+fw,min(d.x,d.y)))*min(1.,.012/(fw+.004));
      vec3 c=diffuseColor.rgb*(blotch+near*speck);
      c*=1.-.38*joint;
      float damp=1.-smoothstep(${(dampY).toFixed(2)},${(dampY+0.95).toFixed(2)},hkPos.y);
      c*=1.-.26*damp*(.45+.55*hsValue(q*2.6));
      c*=1.-.14*smoothstep(.50,.88,hsValue(vec2(q.x*2.4,q.y*.25)));
      outgoingLight=c*lum0;`);
  };
  makeGraniteShader(m.granite,"granite-mid","#9c978b",.85,.45,.60);
  makeGraniteShader(m.graniteLight,"granite-light","#b8b1a0",.75,.45,.60);
  makeGraniteShader(m.graniteDark,"granite-dark","#62655e",.70,.40,.55);
  makeGraniteShader(m.whiteStone,"white-stone","#bab6ab",.95,.55,.65);

  // 14. SILKY GLOSSY DARK INK-OLIVE REFLECTIVE JIANGNAN POND WATER (34.jpg/35.jpg — smooth gentle mirror, ZERO speckles!)
  m.water.color.set("#162112");m.water.roughness=.05;m.water.metalness=.08;
  m.water.transparent=true;m.water.opacity=.97;
  shade(m.water,"pond-water",`
    vec2 p=hkPos.xz;vec3 ray=hsRay();
    float e=.14;
    vec2 pA=mat2(.82,.57,-.57,.82)*p,pB=mat2(.45,-.89,.89,.45)*p;
    float h0=hsValue(pA*.85)*.56+hsValue(pB*2.1+4.7)*.32+hsValue(p*4.2+11.2)*.12;
    float hx=hsValue((pA+vec2(e,0.))*.85)*.56+hsValue((pB+vec2(e,0.))*2.1+4.7)*.32+hsValue((p+vec2(e,0.))*4.2+11.2)*.12;
    float hz=hsValue((pA+vec2(0.,e))*.85)*.56+hsValue((pB+vec2(0.,e))*2.1+4.7)*.32+hsValue((p+vec2(0.,e))*4.2+11.2)*.12;
    float wfDist=length(p-vec2(-83.4,30.0));
    float wfRing=sin(wfDist*4.8)*exp(-wfDist*.24)*.04;
    vec3 wn=normalize(vec3((h0-hx)*.18+wfRing,1.,(h0-hz)*.18+wfRing));
    float cosT=max(0.,dot(wn,-ray));
    float fres=.10+.62*pow(1.-cosT,2.4);
    vec3 r=reflect(ray,wn);
    // Soft glassy overcast sky & lush overhanging dark emerald tree canopy reflections (34.jpg/35.jpg!)
    vec3 sky=mix(vec3(.32,.39,.37),vec3(.20,.29,.34),smoothstep(0.,.75,r.y));
    sky=mix(sky,vec3(.48,.52,.49),.38*smoothstep(.30,.72,hsValue(r.xz*1.4+p*.015+4.)));
    float canopyEdge=.28+.22*hsValue(vec2(atan(r.z,r.x)*2.0+p.x*.03,1.7));
    vec3 trees=vec3(.024,.044,.018)*(.68+.52*hsValue(p*.22+r.xz*2.6));
    vec3 env=mix(trees,sky,smoothstep(canopyEdge-.12,canopyEdge+.16,r.y));
    // Soft mirrored reflection of northern white retaining wall & Lung Nam Pavilion (34.jpg!)
    float nearNorthWall=(1.-smoothstep(29.0,45.0,p.y))*smoothstep(-102.,-92.,p.x)*(1.-smoothstep(-60.,-52.,p.x));
    float wallRefl=nearNorthWall*(1.-smoothstep(.02,.34,r.y))*step(r.z,.25);
    env=mix(env,vec3(.42,.45,.42)*(.86+.22*hsValue(p*1.2)),wallRefl*.54);
    float nearPav=exp(-length(p-vec2(-73.5,48.5))*.13)*(1.-smoothstep(.02,.30,r.y));
    env=mix(env,vec3(.34,.37,.34),nearPav*.42);
    // Deep ink-olive / dark tea-jade pond body (34.jpg!)
    float depthTone=.45+.55*hsValue(p*.14+5.1);
    vec3 body=mix(vec3(.018,.032,.014),vec3(.052,.068,.028),depthTone);
    body*=mix(1.,.22,kwcNight);
    env*=mix(1.,.18,kwcNight);
    vec3 col=mix(body,env,clamp(fres*.82,0.,.82));
    vec3 sunDir=normalize(vec3(-.38,.74,.55));
    float glint=pow(max(0.,dot(reflect(-sunDir,wn),-ray)),95.);
    col+=vec3(.78,.78,.70)*glint*.38*(1.-kwcNight*.8);
    // Bright white churning waterfall plunge foam & widening ripple rings (34.jpg!)
    float foam=exp(-wfDist*.46)*(.48+.52*hsValue(p*4.4));
    col=mix(col,vec3(.82,.86,.84)*mix(1.,.32,kwcNight),clamp(foam*.90,0.,.90));
    outgoingLight=col;
    diffuseColor.a=clamp(.90+.08*fres+foam*.12,0.,.98);`);

  // 15. CASCADING WATERFALL VEIL & DEEP WET MOSSY STONE CLIFF (34.jpg!)
  m.waterfall.color.set("#d8e6e4");m.waterfall.roughness=.18;
  shade(m.waterfall,"waterfall",`
    vec2 q=vec2(hkPos.x,hkPos.y);
    float s1=hsValue(vec2(q.x*5.2,q.y*.65)),s2=hsValue(vec2(q.x*16.,q.y*1.4)),s3=hsValue(vec2(q.x*34.,q.y*2.8));
    float streams=s1*.45+s2*.35+s3*.20;
    float splash=1.-smoothstep(.65,1.65,hkPos.y);
    float crest=smoothstep(3.45,3.90,hkPos.y);
    float sheet=smoothstep(.28,.76,streams)+splash*.65+crest*.45;
    vec3 c=mix(vec3(.32,.38,.36),vec3(.94,.96,.95),clamp(sheet,0.,1.))*mix(1.,.30,kwcNight);
    outgoingLight=c;
    diffuseColor.a=clamp(.22+.68*sheet,0.,.94);`);

  m.wetRock=new T.MeshStandardMaterial({color:"#252924",roughness:.38,metalness:.08});
  shade(m.wetRock,"wet-cliff",HOLD+`
    vec3 n=kwcN,ray=hsRay();vec2 q=kwcFace(hkPos,n);
    float crag=hsValue(q*2.6+1.2)*.55+hsValue(q*8.4+4.1)*.45;
    vec3 rock=mix(vec3(.035,.042,.034),vec3(.115,.120,.105),crag);
    float moss=smoothstep(.46,.82,hsValue(q*3.4+9.));
    rock=mix(rock,vec3(.048,.085,.032),moss*.52);
    float sheen=pow(1.-abs(dot(n,ray)),3.);
    outgoingLight=rock*lum0+hsSoft(hkPos,reflect(ray,n),.14)*(.08+.24*sheen)*hkStrength*(1.-kwcNight*.7);`);

  // 16. CRISP FACETED TAIHU LIMESTONE, WARM YELLOW ROCKERY (司令石, 40.jpg), SLOPED PIT WALLS & MOSSY RUINS (44.jpg)
  //     Weathered ash-grey mottled limestone facets with crisp mineral crevices & dark lichen streaks (08.jpg/47.jpg!)
  m.taihuRock.color.set("#72766f");m.taihuRock.roughness=.94;
  shade(m.taihuRock,"taihu-karst",HOLD+`
    vec3 n=kwcN;vec3 wp=hkPos;float fw=kwcFine(wp.xz),near=1.-smoothstep(.003,.032,fw);
    float k1=hsValue(wp.xz*3.6+wp.y*3.2+1.1);
    float k2=hsValue(wp.xy*10.5-wp.z*9.8+5.3);
    float k3=hsValue(wp.yz*26.0+wp.x*22.0+2.4);
    float strata=abs(hsValue(vec2(wp.x*2.1+wp.z*1.9,wp.y*8.6+k1*1.4))-.5)*2.;
    // Mottled weathered pale-ash limestone facets vs deep eroded charcoal pockets & rainwater streaks
    float facetLight=clamp(.34+.34*smoothstep(-.25,.82,n.y)+.24*(k1-.48)+.18*strata,0.,1.);
    vec3 dark=vec3(.062,.066,.062),pale=vec3(.330,.334,.314);
    vec3 c=mix(dark,pale,facetLight);
    float pit=smoothstep(.54,.88,k2*.62+k3*.38);
    float streak=smoothstep(.52,.86,hsValue(vec2(wp.x*3.2+wp.z*2.8,wp.y*.9+3.4)));
    c*=1.-clamp(pit*.32+streak*.24,0.,.48);
    float moss=smoothstep(.46,.88,n.y)*smoothstep(.52,.84,hsValue(wp.xz*4.2+7.2));
    c=mix(c,vec3(.076,.098,.044),moss*.38);
    c*=1.+near*(.36*(k3-.5)+.24*(hsHash(floor((wp.x+wp.y+wp.z)*116.+wp.xz*90.))-.5));
    outgoingLight=c*lum0;`);

  // Warm reddish-brown / ochre layered Huangshi rockery for Commander Rock (司令石, 40.jpg!)
  m.yellowRock=new T.MeshStandardMaterial({color:"#7a5842",roughness:.94});
  shade(m.yellowRock,"huangshi-rock",HOLD+`
    vec3 n=kwcN;vec3 wp=hkPos;float fw=kwcFine(wp.xz),near=1.-smoothstep(.003,.032,fw);
    float k1=hsValue(wp.xz*1.6+wp.y*2.4+3.2);
    float k2=hsValue(wp.xy*5.2+wp.z*4.8+7.1);
    float strata=hsValue(vec2(wp.x*.8+wp.z*.8,wp.y*5.4+k1*1.4));
    vec3 rust=vec3(.24,.135,.095),ochre=vec3(.42,.30,.195),crevice=vec3(.085,.055,.042);
    vec3 c=mix(rust,ochre,smoothstep(.28,.76,k1*.55+strata*.45));
    c=mix(crevice,c,smoothstep(.16,.58,k2*.6+smoothstep(-.3,.7,n.y)*.4));
    float moss=smoothstep(.45,.88,n.y)*smoothstep(.52,.84,hsValue(wp.xz*3.5));
    c=mix(c,vec3(.12,.16,.065),moss*.42);
    c*=1.+near*(.26*(hsValue(wp.xz*26.+wp.y*22.)-.5));
    outgoingLight=c*lum0;`);

  // South Gate Remnants heavily weathered, soot-and-moss-stained sloped stone/brick pit walls (44.jpg!)
  if(m.pitWall){
    m.pitWall.color.set("#22241e");m.pitWall.roughness=.97;
    shade(m.pitWall,"pit-wall",HOLD+`
      vec3 n=kwcN;vec2 q=kwcFace(hkPos,n);float fw=kwcFine(q),near=1.-smoothstep(.003,.026,fw);
      vec2 S=vec2(.25,.068),g=q/S;float row=floor(g.y);g.x+=mod(row,2.)*.5;
      vec2 id=vec2(floor(g.x),row),f=fract(g),d=min(f,1.-f)*S;
      float jw=.006,joint=(1.-smoothstep(jw*.35,jw+fw*.85,min(d.x,d.y)))*min(1.,(jw*1.45)/(fw+.004));
      float h1=hsHash(id),h2=hsHash(id+47.3);
      vec3 darkB=vec3(.024,.026,.022),midB=vec3(.076,.078,.066),warmB=vec3(.105,.088,.062);
      vec3 brick=mix(darkB,midB,h1);
      brick=mix(brick,warmB,smoothstep(.65,.94,h2)*.65);
      brick*=.72+.48*hsValue(q*vec2(.55,.95)+4.2);
      brick*=1.+near*(.28*(hsValue(q*76.)-.5)+.14*(hsHash(floor(q*220.))-.5));
      vec3 mortar=vec3(.17,.17,.14)*(.76+.38*hsValue(q*5.));
      vec3 c=mix(brick,mortar,joint*.65);
      // Heavy damp soot & moss darkening near pit floor + vertical water streaks down sloped wall (44.jpg!)
      float damp=1.-smoothstep(.15,1.45,hkPos.y);
      float streak=smoothstep(.40,.82,hsValue(vec2(q.x*1.1+hkPos.z*.2,q.y*.22+3.))*.6+hsValue(vec2(q.x*3.8,q.y*.42))*.4);
      float moss=smoothstep(.42,.80,hsValue(hkPos.xz*.7+q.y*1.2+9.))*(.58+.42*damp);
      c=mix(c,vec3(.032,.054,.016),moss*.64);
      c*=1.-clamp(damp*.48+streak*.38,0.,.66);
      outgoingLight=c*lum0;`);
  }

  // Thick rough-hewn transverse-jointed dark weathered granite pit coping blocks (44.jpg rim!)
  if(m.pitCoping){
    m.pitCoping.color.set("#4e4d45");m.pitCoping.roughness=.94;
    shade(m.pitCoping,"pit-coping",HOLD+`
      vec3 n=kwcN;vec2 q=kwcFace(hkPos,n);float fw=kwcFine(q),near=1.-smoothstep(.002,.028,fw);
      // Transverse cut coping stones ~0.34 m wide along wall perimeter (44.jpg!)
      vec2 S=vec2(.34,.82),g=q/S;vec2 id=floor(g),f=fract(g),d=min(f,1.-f)*S;
      float jw=.014,joint=(1.-smoothstep(jw*.35,jw+fw*1.2,min(d.x,d.y)))*min(1.,(jw*1.4)/(fw+.006));
      float h=hsHash(id),h2=hsHash(id+29.1);
      vec3 stone=mix(vec3(.095,.098,.090),vec3(.205,.198,.175),h)*(.82+.32*hsValue(q*1.6+h2*9.));
      stone*=1.+near*(.32*(hsValue(q*44.)-.5)+.18*(hsHash(floor(q*160.))-.5));
      float lichen=smoothstep(.46,.82,hsValue(hkPos.xz*1.9+3.2));
      stone=mix(stone,vec3(.068,.082,.044),lichen*.44);
      vec3 c=mix(stone,vec3(.034,.036,.028),joint*.88);
      outgoingLight=c*lum0;`);
  }

  // Heavily moss-encrusted dark ancient stone foundations inside South Gate Remnants pit (44.jpg!)
  m.ruinRock.color.set("#363a24");m.ruinRock.roughness=.98;
  shade(m.ruinRock,"ruin-moss",HOLD+`
    vec3 n=kwcN;vec2 q=kwcFace(hkPos,n);float fw=kwcFine(q),near=1.-smoothstep(.003,.030,fw);
    float rubble=hsValue(q*3.4+4.)*.48+hsValue(q*12.0+1.)*.52;
    // Deep antique dark charcoal-brown rubble stone heavily encrusted with velvety dark olive moss (44.jpg!)
    vec3 stone=mix(vec3(.030,.028,.022),vec3(.102,.094,.072),rubble);
    float topMoss=smoothstep(.16,.74,n.y)*(.55+.45*hsValue(hkPos.xz*2.8));
    float sideMoss=smoothstep(.44,.82,hsValue(q*2.6+9.))*.52;
    vec3 mossCol=mix(vec3(.032,.062,.012),vec3(.082,.128,.022),hsValue(hkPos.xz*6.8));
    vec3 c=mix(stone,mossCol,clamp(topMoss*.86+sideMoss,0.,.88));
    c*=1.+near*(.36*(hsValue(q*42.)-.5)+.20*(hsHash(floor(q*135.))-.5));
    outgoingLight=c*lum0;`);

  // 17. MATTE PITTED CAST-IRON CANNONS (04.jpg), BURNISHED METALLIC BRONZE MODEL (43.jpg), WROUGHT IRON & STAINLESS STEEL
  m.cannonIron.color.set("#282c30");m.cannonIron.roughness=.78;m.cannonIron.metalness=.34;
  shade(m.cannonIron,"cast-iron",`
    vec3 n=kwcN,ray=hsRay();
    float pit=hsValue(hkPos.xz*42.+hkPos.y*31.)*.55+hsValue(hkPos.xy*115.+hkPos.z*85.)*.45;
    vec3 r=hsSoft(hkPos,reflect(ray,n),.38);
    float fres=pow(1.-abs(dot(n,ray)),3.5);
    // Rough matte charcoal cast-iron patina (ZERO plastic gloss!)
    vec3 c=outgoingLight*(.72+.48*pit)+r*vec3(.16,.17,.18)*(.06+.18*fres)*hkStrength*(1.-kwcNight*.7);
    c=mix(c,c*vec3(1.16,.92,.74),smoothstep(.60,.88,hsValue(hkPos.xz*11.+hkPos.y*7.))*.28);
    outgoingLight=c;`);

  m.bronze.color.set("#847b66");m.bronze.roughness=.24;m.bronze.metalness=.84;
  shade(m.bronze,"bronze-patina",`
    vec3 n=kwcN,ray=hsRay();vec2 q=kwcFace(hkPos,n);
    // Crisp cast bronze tenement window-grid patina + rubbed brushed gold-bronze rooftop highlights (43.jpg!)
    float winGrid=step(abs(n.y),.55)*(1.-smoothstep(.12,.42,abs(fract(q.x*64.)-.5))*smoothstep(.12,.42,abs(fract(q.y*76.)-.5)));
    float wear=smoothstep(.40,.92,n.y)*(.55+.45*hsValue(hkPos.xz*14.));
    float goldRub=smoothstep(.58,.94,n.y)*smoothstep(.35,.82,hsValue(hkPos.xz*5.5+2.1));
    vec3 r=hsSoft(hkPos,reflect(ray,n),.08);
    float fres=pow(1.-abs(dot(n,ray)),2.2);
    vec3 base=outgoingLight*mix(vec3(.68,.70,.68),vec3(1.68,1.54,1.16),wear)*(1.-.42*winGrid);
    base=mix(base,base*vec3(1.55,1.32,.84),goldRub*.65);
    outgoingLight=base+r*vec3(.74,.66,.46)*(.35+.65*fres)*hkStrength*(1.-kwcNight*.7);`);

  m.darkMetal.color.set("#222528");m.darkMetal.roughness=.56;m.darkMetal.metalness=.44;
  shade(m.darkMetal,"wrought-iron",`
    vec3 n=kwcN,ray=hsRay();
    outgoingLight*=.84+.28*hsValue(hkPos.xy*18.+hkPos.z*14.);
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.20)*vec3(.14,.16,.18)*(.08+.24*pow(1.-abs(dot(n,ray)),3.))*hkStrength*(1.-kwcNight*.7);`);

  m.steel=new T.MeshStandardMaterial({color:"#9da4a8",roughness:.30,metalness:.82});
  shade(m.steel,"stainless-steel",`
    vec3 n=kwcN,ray=hsRay();
    vec3 r=hsSoft(hkPos,reflect(ray,n),.14);
    float fres=pow(1.-abs(dot(n,ray)),2.8);
    outgoingLight=outgoingLight*(.90+.16*hsValue(hkPos.xz*35.))+r*vec3(.40,.42,.44)*(.18+.42*fres)*hkStrength*(1.-kwcNight*.7);`);

  // 18. WARM LOW-SATURATION TRADITIONAL PAVILION GLASS (Mountain View 08.jpg & Bamboo Pavilion 46.jpg)
  //     Replaces overly bright blue modern curtain wall with subtle muted warm dark-grey glazing!
  m.glass.color.set("#363732");m.glass.roughness=.14;m.glass.metalness=.12;
  hk.glass("kwc_pavilion_glass",m.glass,.20,14,.88);

  m.exhibitGlass=new T.MeshStandardMaterial({
    color:"#b4bebc",roughness:.08,metalness:.14,transparent:true,opacity:.22,depthWrite:false
  });

  // 19. SEAMLESS DEEP CHARCOAL CRUSHED-PEBBLE PLAZA (Chess Garden 弈園, 45.jpg!)
  m.chessBase=new T.MeshStandardMaterial({color:"#24282b",roughness:.90});
  shade(m.chessBase,"chess-pebble",HOLD+`
    vec2 p=hkPos.xz;float fw=kwcFine(p),near=1.-smoothstep(.002,.045,fw);
    vec2 pv=kwcVoronoi(p/.032);
    float grain=.68+.50*pv.y;
    vec3 c=mix(vec3(.042,.048,.050),vec3(.108,.114,.112),pv.y)*grain;
    c*=mix(.86,1.08,hsValue(p*.55+2.1));
    c*=1.+near*.22*(hsHash(floor(p*110.))-.5);
    outgoingLight=c*lum0;`);

  // 20. CAST-IRON SLOTTED DRAINAGE GRATE (South Gate Remnants pit perimeter, 44.jpg!)
  {
    const gTex=hk.canvas(128,128,(c,w,h)=>{
      c.fillStyle="#221c18";c.fillRect(0,0,w,h);
      c.fillStyle="#523f32";
      c.fillRect(0,0,w,12);c.fillRect(0,h-12,w,12);
      c.fillRect(0,0,10,h);c.fillRect(w-10,0,10,h);
      for(let x=14;x<w-10;x+=16)c.fillRect(x,10,6,h-20);
      c.fillRect(0,h*.5-4,w,8);
    });
    gTex.wrapS=T.RepeatWrapping;gTex.wrapT=T.RepeatWrapping;gTex.repeat.set(18,1);
    m.grate=new T.MeshStandardMaterial({map:gTex,roughness:.76,metalness:.36});
  }

  // 21. PIERCED CHINESE KEY-FRET TIMBER LATTICE (掛落 / 回紋欄杆, 08.jpg/25.jpg/35.jpg/46.jpg/47.jpg)
  const makeFretMat=(colorHex)=>{
    const tex=hk.canvas(512,128,(c,w,h)=>{
      c.clearRect(0,0,w,h);
      c.strokeStyle=colorHex;c.fillStyle=colorHex;
      c.fillRect(0,0,w,10);c.fillRect(0,h-10,w,10);
      c.lineWidth=7;
      const cell=64;
      for(let x=0;x<w;x+=cell){
        c.strokeRect(x+4,10,cell-8,h-20);
        c.beginPath();
        c.moveTo(x+16,10);c.lineTo(x+16,h-26);c.lineTo(x+cell-16,h-26);
        c.lineTo(x+cell-16,28);c.lineTo(x+28,28);c.lineTo(x+28,h-42);c.lineTo(x+cell-28,h-42);
        c.stroke();
        c.beginPath();
        c.moveTo(x+cell*.5,h-26);c.lineTo(x+cell*.5,h-10);
        c.stroke();
      }
    });
    tex.wrapS=T.RepeatWrapping;tex.wrapT=T.ClampToEdgeWrapping;
    return new T.MeshStandardMaterial({map:tex,alphaTest:.42,side:T.DoubleSide,roughness:.72});
  };
  m.fretDark=makeFretMat("#3a2017");
  m.fretRed=makeFretMat("#5c221b");

  // 22. TRUE DOUBLE-SIDED ALPHA-CUTOUT 4-LEAF CARVED OPENWORK REDWOOD SCREEN DOORS (中進透雕屏門, 11.jpg/12.jpg/13.jpg/20.jpg)
  //     Transparent openwork carvings pass real courtyard daylight cleanly from BOTH front AND rear views!
  {
    const sTex=hk.canvas(1024,1024,(c,w,h)=>{
      const r=hk.rng(184713);
      c.clearRect(0,0,w,h);
      const wood="#63221a",woodHi="#7d3124",woodDk="#3a120d";
      // Solid outer frame + top lattice transom header (top 14%)
      c.fillStyle=wood;
      c.fillRect(0,0,w,h*.14);
      c.fillRect(0,h*.67,w,h*.33);
      c.fillRect(0,0,22,h);c.fillRect(w-22,0,22,h);
      // Intricate top transom fretwork
      c.strokeStyle=woodDk;c.lineWidth=5;c.strokeRect(10,10,w-20,h*.12);
      c.strokeStyle=woodHi;c.lineWidth=4;
      for(let x=22;x<w-22;x+=42)for(let y=18;y<h*.125;y+=28)c.strokeRect(x,y,32,20);
      // 4 majestic wide carved door leaves matching 12.jpg & 13.jpg!
      const leaves=4,lw=(w-44)/leaves;
      for(let i=0;i<leaves;i++){
        const x0=22+i*lw;
        // Solid leaf vertical stiles & horizontal mid-rails
        c.fillStyle=wood;
        c.fillRect(x0,h*.14,22,h*.86);
        c.fillRect(x0+lw-22,h*.14,22,h*.86);
        c.fillRect(x0,h*.14,lw,24);
        c.fillRect(x0,h*.65,lw,30);
        c.strokeStyle=woodDk;c.lineWidth=6;c.strokeRect(x0+3,h*.14,lw-6,h*.85);
        // Upper OPENWORK CARVING ZONE (h*.165 .. h*.65): transparent cutout filled with intricate curved floral/scrollwork!
        const px=x0+22,py=h*.165,pw=lw-44,ph=h*.485;
        // Carved lobed medallion arch frame inside each leaf (matching 12.jpg/13.jpg!)
        c.strokeStyle=wood;c.lineWidth=14;
        c.strokeRect(px+6,py+6,pw-12,ph-12);
        c.beginPath();
        c.ellipse(px+pw*.5,py+ph*.52,pw*.42,ph*.44,0,0,Math.PI*2);
        c.stroke();
        // Ornate scrolling wood vines, peonies & lattice bars leaving true sky-lit openwork holes!
        for(let k=0;k<36;k++){
          const cx=px+12+r()*(pw-24),cy=py+12+r()*(ph-24);
          const rad=12+r()*18,a0=r()*Math.PI*2;
          c.strokeStyle=k%3?wood:woodHi;c.lineWidth=6+r()*5;
          c.beginPath();c.arc(cx,cy,rad,a0,a0+Math.PI*(.9+r()*.8));c.stroke();
          if(k%2===0){
            c.fillStyle=k%4?wood:woodHi;
            c.beginPath();c.ellipse(cx,cy,6+r()*7,4+r()*5,a0,0,Math.PI*2);c.fill();
          }
        }
        // Central carved vertical spine & delicate cross-bars anchoring the filigree
        c.fillStyle=wood;
        c.fillRect(px+pw*.5-7,py+ph*.22,14,ph*.56);
        c.fillRect(px+4,py+ph*.35,pw-8,10);
        c.fillRect(px+4,py+ph*.68,pw-8,10);
        // Lower solid bas-relief carved waist & apron panels (13.jpg!)
        c.fillStyle=woodDk;c.fillRect(px+4,h*.70,pw-8,h*.24);
        c.fillStyle=wood;c.fillRect(px+12,h*.715,pw-24,h*.21);
        c.strokeStyle=woodHi;c.lineWidth=5;c.strokeRect(px+18,h*.725,pw-36,h*.19);
        // Bas-relief flower medallion on lower panel
        c.beginPath();c.ellipse(px+pw*.5,h*.82,pw*.26,h*.06,0,0,Math.PI*2);c.stroke();
      }
    });
    sTex.wrapS=T.ClampToEdgeWrapping;sTex.wrapT=T.ClampToEdgeWrapping;
    m.yamenScreen=new T.MeshStandardMaterial({map:sTex,alphaTest:.45,side:T.DoubleSide,roughness:.64,metalness:.04});
  }

  return {
    street,
    setNight(on){night.value=on?1:0;}
  };
};
