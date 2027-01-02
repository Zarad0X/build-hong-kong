// Close-tier materials, natural Pok Fu Lam glass reflections & dual-side Chapel stained glass for 伯大尼修院 · Béthanie.
// Calibrated to 2006–2026 Wikimedia Commons photos and Round 1 blind-review findings:
//   - Warm creamy off-white coarse roughcast stucco + bright sunlit cream veranda ceilings (04, 23, 25, 26, 32, 40, 45)
//   - Pure white roughcast cowsheds + smooth matte charcoal roofs + subtle sandy-beige courtyard (44)
//   - 4 distinct authentic masonry materials (buff coursed ashlar, grey plinth rubble, natural HK west rubble, dressed granite)
//   - Custom wooded-hillside glass shader (ZERO skyscraper reflections; deep charcoal louver glass roof 28, 29, 37)
//   - 45° diagonal 6-petal star encaustic veranda tiles (24, 25, 26, 45) & radial banded forecourt plaza (39, 40, 41)
//   - Dual-side Chapel stained glass: muted translucent silver-grey exterior (32, 33, 38) vs vivid high-res backlit interior (11–14, 36, 42)
window.bethanieMaterials=(kit,ctx)=>{
  const {T,hk}=kit;
  const atlas=hk.atlas;
  const street=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":"viewer"});
  const night={value:0};

  const DECL=street.STREET+`
    uniform float btNight;
    vec3 btNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define btN btNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 btFace(vec3 p,vec3 n){return abs(n.y)>.65?p.xz:abs(n.x)>abs(n.z)?vec2(-sign(n.x)*p.z,p.y):vec2(sign(n.z)*p.x,p.y);}
    float btFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    // Natural Pok Fu Lam woodland + overcast sky reflection (ZERO skyscrapers!)
    vec3 btWoodlandSky(vec3 r){
      float up=smoothstep((-.14),.34,r.y);
      vec3 canopy=mix(vec3(.11,.17,.10),vec3(.19,.27,.15),.5+.5*sin(r.x*5.2+r.z*4.1));
      vec3 sky=mix(vec3(.56,.60,.62),vec3(.42,.49,.56),smoothstep(.15,.85,r.y));
      return mix(canopy,sky,up);
    }
    // Gentle warm veranda daylight shading (keeps ceilings & deep colonnades warm bright cream, NEVER charcoal black!)
    float btDay(vec3 p,vec3 n){
      float k=1.;
      if(p.x>(-13.5)&&p.x<11.35&&p.z>5.3&&p.z<33.9&&p.y>5.9&&p.y<16.35){
        float dE=min(min(p.x-(-13.9),11.75-p.x),34.34-p.z);
        float inVer=smoothstep(.45,2.55,dE);
        k*=mix(1.,.82,inVer);
      }
      if(abs(p.x-(-1.075))<2.5&&p.z>34.1&&p.z<40.9&&p.y>4.5&&p.y<11.0){
        float deep=smoothstep(.2,2.2,min(2.6-abs(p.x-(-1.075)),41.0-p.z));
        k*=mix(1.,.84,deep*smoothstep(5.5,10.5,p.y));
      }
      if(abs(p.x-(-1.075))<7.4&&p.z>(-14.2)&&p.z<5.2&&p.y>2.5&&p.y<5.9){
        k*=mix(.76,1.,smoothstep(5.85,4.2,p.y));
      }
      return k;
    }
    vec3 btLamps(vec3 p,vec3 n){
      vec3 c=vec3(.09,.08,.075)*(.35+.65*exp(-max(p.y-5.,0.)*.10));
      if(p.x>(-13.8)&&p.x<11.65&&p.z>5.1&&p.z<34.2&&p.y>5.9&&p.y<16.4){
        float dE=min(min(p.x-(-13.9),11.75-p.x),34.34-p.z);
        float glow=smoothstep(.15,1.8,dE)*(.65+.35*sin(p.x*1.55)*sin(p.z*1.55));
        c+=vec3(.92,.64,.30)*glow*.72;
      }
      if(abs(p.x-(-1.075))<3.2&&p.z>31.2&&p.z<41.2&&p.y>4.4&&p.y<11.2){
        c+=vec3(1.0,.72,.35)*(.45+.55*smoothstep(41.2,32.5,p.z));
      }
      return c;
    }`;

  // Hold warm creamy ivory tone in shade so blue hemisphere sky never washes stucco cold grey
  const HOLD=`float lum0=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.78);`;
  const LAMPS=`if(btNight>.5)outgoingLight+=diffuseColor.rgb*btLamps(hkPos,n)*.78;`;
  const uniforms=()=>({...street.uniforms(),btNight:night});
  const shade=(m,key,body,extra="",more={})=>hk.shader(m,"bt-"+key,body,{...uniforms(),...more},DECL+extra);

  // --- 1. Warm Creamy Off-White Coarse Roughcast Stucco & Pure White Cowshed Stucco (04, 23, 25, 32, 40, 44) ---
  function applyStucco(m,key,stainScale=1.0,grimeScale=1.0,isPureWhite=false){
    shade(m,key,`
      vec3 n=btN;vec2 q=btFace(hkPos,n);float fw=btFine(q),near=1.-smoothstep(.003,.032,fw);
      float y=hkPos.y;
      bool flatTop=n.y>.62,soffit=n.y<(-.45),vert=abs(n.y)<=.62;
      // Broad warm limewash variation
      float patch1=hsValue(q*.38+2.1),patch2=hsValue(q*1.35+7.4);
      vec3 tone=mix(${isPureWhite?"vec3(.96,.96,.95),vec3(1.02,1.02,1.01)":"vec3(.95,.93,.88),vec3(1.04,1.02,.96)"},patch1*.65+patch2*.35);
      // Tactile coarse pebbled roughcast plaster grain (04, 24, 32, 45)
      float pA=hsValue(q*32.)-.5,pB=hsValue(q*76.+5.)-.5,pC=hsHash(floor(q*165.))-.5;
      float pDx=(hsValue(q*44.+vec2(.04,0.))-hsValue(q*44.-vec2(.04,0.)))*near;
      float pebble=(pA*.14+pB*.11+pC*.09+pDx*.18)*near+pA*.05*(1.-near);
      tone*=1.+pebble;
      float c1=hsValue(vec2(q.x*5.2,1.9)),c2=hsValue(vec2(q.x*1.45,6.1)),c3=hsValue(vec2(q.x*16.5,y*.38));
      float streak=smoothstep(.44,.82,c1*.48+c2*.26+c3*.32);
      if(vert){
        float drip=0.;
        float d1=17.36-y;if(d1>0.&&d1<1.05)drip=max(drip,(1.-smoothstep(.0,.22+.68*c2,d1))*.55);
        float d2=16.45-y;if(d2>0.&&d2<1.15)drip=max(drip,(1.-smoothstep(.0,.24+.78*c2,d2))*.62);
        float d3=13.42-y;if(d3>0.&&d3<1.20)drip=max(drip,(1.-smoothstep(.0,.26+.82*c2,d3))*.56);
        float d4=12.12-y;if(d4>0.&&d4<1.10)drip=max(drip,(1.-smoothstep(.0,.22+.74*c2,d4))*.54);
        float d5=10.68-y;if(d5>0.&&d5<0.95)drip=max(drip,(1.-smoothstep(.0,.18+.64*c2,d5))*.46);
        float d6=5.92-y; if(d6>0.&&d6<1.10)drip=max(drip,(1.-smoothstep(.0,.22+.72*c2,d6))*.68);
        float d7=4.50-y; if(d7>0.&&d7<0.95)drip=max(drip,(1.-smoothstep(.0,.18+.62*c2,d7))*.52);
        float breakN=.55+.45*hsValue(q*vec2(1.8,1.3)+4.2);
        float northBoost=1.+(.28*smoothstep(6.,(-18.),hkPos.z));
        float runAmt=clamp(drip*streak*breakN*northBoost*${stainScale.toFixed(2)},0.,.48);
        tone=mix(tone,tone*vec3(.70,.67,.60),runAmt);
        float softRun=streak*breakN*smoothstep(.48,.88,hsValue(q*vec2(.55,.26)+3.7))*.10*northBoost*${stainScale.toFixed(2)};
        tone=mix(tone,tone*vec3(.88,.85,.78),softRun);
        float splash=max(exp(-max(y-.12,0.)*2.4)*step(y,1.6),exp(-max(y-4.50,0.)*2.8)*step(4.45,y)*step(y,5.9));
        splash=max(splash,exp(-max(y-6.00,0.)*3.6)*step(5.95,y)*step(y,6.9)*.48);
        tone*=1.-.18*splash*(.45+.55*c1)*${grimeScale.toFixed(2)};
      }
      if(flatTop){
        float moss=smoothstep(.30,.84,hsValue(q*.9)*.55+hsValue(q*3.6)*.3+hsValue(q*14.)*.15);
        tone*=mix(vec3(.88,.87,.82),vec3(.62,.61,.54),moss*.78*${grimeScale.toFixed(2)});
      }
      ${HOLD}
      if(soffit){
        // Bright warm cream-yellow veranda & portico ceiling bounce light + faint historic damp patch (04, 23, 25, 26!)
        float damp=smoothstep(.62,.88,hsValue(q*1.05+9.2));
        vec3 bounce=diffuseColor.rgb*mix(vec3(.84,.79,.66),vec3(.68,.63,.54),damp*.36)*(.35+.65*hkStrength);
        outgoingLight=max(outgoingLight*tone,bounce);
      }else{
        outgoingLight*=tone*btDay(hkPos,n);
      }
      ${LAMPS}
    `);
  }

  applyStucco(ctx.stucco,"stucco-main",0.90,0.90,false);
  applyStucco(ctx.stuccoShade,"stucco-shade",0.78,0.82,false);
  applyStucco(ctx.trim,"stucco-trim",0.68,0.75,false);
  applyStucco(ctx.nightWash,"stucco-core",0.58,0.68,false);
  if(ctx.cowshedStucco)applyStucco(ctx.cowshedStucco,"stucco-cowshed",0.32,0.40,true);

  // --- 2. Chapel Painted Concrete Roof & North Wing Flat Roof (37.jpg) ---
  shade(ctx.chapelRoof,"chapel-roof",`
    vec3 n=btN;vec2 q=hkPos.xz;float fw=btFine(q);
    float seam=1.-smoothstep(.008,.025+fw,abs(fract(q.y/1.8)-.5)*1.8)*min(1.,.03/fw);
    float streak=smoothstep(.38,.84,hsValue(vec2(q.y*2.4,q.x*.65))*.6+hsValue(q*3.2)*.4);
    float ridgeFade=smoothstep(16.4,20.5,hkPos.y);
    vec3 tone=mix(vec3(.84,.83,.79),vec3(.99,.98,.95),ridgeFade*.6+.4);
    tone=mix(tone,tone*vec3(.76,.76,.70),streak*.42*(1.-.45*ridgeFade));
    tone*=1.-.08*seam;
    ${HOLD}outgoingLight*=tone;${LAMPS}
  `);

  shade(ctx.swRoofMat,"sw-roof",`
    vec2 q=hkPos.xz;float a=hsValue(q*.55),b=hsValue(q*vec2(2.6,1.9)+4.2),c=hsHash(floor(q*50.));
    float pond=smoothstep(.54,.84,a*.6+b*.4);
    vec3 tone=vec3(.82+.24*a+.12*(b-.5)+.06*(c-.5));
    tone=mix(tone,tone*vec3(.65,.66,.60),pond*.65);
    float seam=1.-smoothstep(.01,.03,min(abs(fract(q.x/3.2)-.5)*3.2,abs(fract(q.y/3.2)-.5)*3.2));
    tone*=1.-.12*seam;
    outgoingLight*=tone;if(btNight>.5)outgoingLight+=diffuseColor.rgb*.05;
  `);

  // --- 3. Four Authentic Stone / Granite Masonry Shaders (ZERO cartoon Voronoi brown cobble wallpaper!) ---

  // 3a. North Gate & North Retaining Wall: Warm Buff-Yellow Horizontal Coursed Rough-Dressed Granite Blocks (01, 02, 06)
  if(ctx.buffAshlar){
    shade(ctx.buffAshlar,"buff-ashlar",`
      vec3 n=btN;vec2 q=btFace(hkPos,n);float fw=btFine(q),near=1.-smoothstep(.003,.024,fw);
      vec2 s=vec2(.76,.32),g=q/s;
      float row=floor(g.y);
      g.x+=mod(row,2.)*.48+.12*hsHash(vec2(row,3.7));
      vec2 id=floor(g),f=fract(g),r=min(f,1.-f)*s;
      float j=1.-smoothstep(.005,.016+fw,min(r.x,r.y));
      float h1=hsHash(id+1.9),h2=hsHash(id+8.3);
      // Warm golden-buff & pale sandy-ochre split granite blocks (01, 02, 06!)
      vec3 col=mix(vec3(.84,.77,.65),vec3(1.10,1.02,.86),h1);
      col=mix(col,vec3(.70,.66,.58),step(.78,h2)*.42);
      // Chisel split-face relief & fine quartz crystal grain
      float rock=hsValue(q*7.5+h1*11.)*.18+hsValue(q*24.)*.10+near*.20*(hsHash(floor(q*170.))-.5);
      col*=.84+rock;
      // Crisp recessed dark mortar joints
      col=mix(col,vec3(.30,.28,.24),j*.74*min(1.,.022/fw+.15));
      // Authentic vertical dark rainwater runoff stains cascading from top concrete coping (01, 02!)
      float dRun=smoothstep(.44,.82,hsValue(vec2(q.x*2.8,1.5))*.55+hsValue(vec2(q.x*9.5,q.y*.25))*.45);
      float topW=smoothstep(1.2,4.4,hkPos.y);
      col=mix(col,col*vec3(.42,.41,.36),dRun*(.28+.38*topW));
      if(n.y>.6)col*=vec3(.76,.75,.70);
      ${HOLD}outgoingLight*=col*btDay(hkPos,n);${LAMPS}
    `);
  }

  // 3b. Main Hall & Chapel Basement Plinth: Cool Grey Coursed Granite Ashlar & Dark Grey Rubble Infill (33, 40, 46)
  shade(ctx.granitePlinth,"granite-plinth",`
    vec3 n=btN;vec2 q=btFace(hkPos,n);float fw=btFine(q),near=1.-smoothstep(.003,.022,fw);
    // Coursed irregular cool grey granite blocks (horizontal courses with varied block lengths!)
    float rowH=.26;
    float row=floor(q.y/rowH);
    float blockW=.36+.26*hsHash(vec2(row,2.1));
    vec2 g=vec2(q.x/blockW+mod(row,2.)*.45+hsHash(vec2(row,9.3))*.3,q.y/rowH);
    vec2 id=floor(g),f=fract(g);
    float jx=min(f.x,1.-f.x)*blockW,jy=min(f.y,1.-f.y)*rowH;
    // Slight wavy split-stone edge jitter
    float wv=(hsValue(q*9.)-.5)*.012;
    float j=1.-smoothstep(.004,.014+fw,min(jx,jy)+wv);
    float h1=hsHash(id+4.1),h2=hsHash(id+13.7);
    // Cool charcoal-grey, light silver-grey & occasional weathered warm granite stone (40, 46!)
    vec3 col=mix(vec3(.68,.70,.72),vec3(1.06,1.05,1.02),h1);
    col=mix(col,vec3(.98,.90,.78),step(.78,h2)*.48);
    col*=.84+.22*hsValue(q*5.5+h1*8.)+near*.22*(hsHash(floor(q*170.))-.5);
    col=mix(col,vec3(.32,.33,.34),j*.68*min(1.,.020/fw+.14));
    float damp=smoothstep(.46,.82,hsValue(vec2(q.x*3.2,q.y*.35)));
    col=mix(col,col*vec3(.62,.63,.60),damp*.34);
    ${HOLD}outgoingLight*=col*btDay(hkPos,n);${LAMPS}
  `);

  // 3c. West Walkway Tall Retaining Wall & Ramp Retaining Walls: Natural Varied Split-Granite Rubble (31.jpg!)
  if(ctx.westRubble){
    shade(ctx.westRubble,"west-rubble",`
      vec3 n=btN;vec2 q=btFace(hkPos,n);float fw=btFine(q),near=1.-smoothstep(.003,.022,fw);
      // Natural irregular coursed HK rubble (varied horizontal bands + staggered split blocks, thin pale cement mortar!)
      float yWarp=q.y+.045*(hsValue(q*vec2(1.4,2.2))-.5);
      float row=floor(yWarp/.24);
      float bw=.28+.24*hsHash(vec2(row,5.4));
      vec2 g=vec2(q.x/bw+hsHash(vec2(row,1.7))*3.1,yWarp/.24);
      vec2 id=floor(g),f=fract(g);
      float wv=(hsValue(q*11.5)-.5)*.018;
      float edge=min(min(f.x,1.-f.x)*bw,min(f.y,1.-f.y)*.24)+wv;
      float mortar=1.-smoothstep(.004,.014+fw,edge);
      float h1=hsHash(id+2.3),h2=hsHash(id+9.1),h3=hsHash(id+17.4);
      // Authentic HK split granite palette from 31.jpg: pale grey, warm buff, rusty iron-ochre, dark slate!
      vec3 col=mix(vec3(.78,.79,.80),vec3(1.12,.96,.74),h1);
      col=mix(col,vec3(1.06,.76,.52),step(.72,h2)*.60);
      col=mix(col,vec3(.50,.52,.55),step(.74,h3)*.58);
      col*=.86+.24*hsValue(q*6.2+h1*7.)+near*.24*(hsHash(floor(q*180.))-.5);
      // Light grey-beige lime-cement mortar joints (NOT cartoon thick black lines!)
      col=mix(col,vec3(.74,.71,.65),mortar*.62*min(1.,.022/fw+.14));
      float stain=smoothstep(.52,.86,hsValue(vec2(q.x*2.4,q.y*.28)));
      col=mix(col,col*vec3(.56,.58,.48),stain*.32);
      ${HOLD}outgoingLight*=col*btDay(hkPos,n);${LAMPS}
    `);
  }

  // 3d. Dressed Warm-Grey Granite (steps, door surround, plinth piers — 04, 40)
  shade(ctx.graniteAshlar,"granite-ashlar",`
    vec3 n=btN;vec2 q=btFace(hkPos,n);float fw=btFine(q),near=1.-smoothstep(.003,.020,fw);
    vec2 s=vec2(.84,.40),g=q/s;g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;
    float joint=1.-smoothstep(.004,.011+fw,min(r.x,r.y));
    float h=hsHash(id+3.1);
    vec3 col=mix(vec3(.86,.85,.82),vec3(1.06,1.02,.95),h);
    col*=.88+.16*hsValue(q*2.2)+near*.24*(hsHash(floor(q*190.))-.5);
    col*=1.-.42*joint*min(1.,.016/fw+.12);
    ${HOLD}outgoingLight*=col*btDay(hkPos,n);${LAMPS}
  `);

  // --- 4. Custom Pok Fu Lam Glass Shaders (ZERO SKYSCRAPERS! Charcoal louver glass roof + natural woodland reflections!) ---

  // 4a. Sir Y.K. Pao Studio Pitched Roof: Deep Charcoal-Black Low-Saturation Shading-Louver Glass (28, 29, 37)
  shade(ctx.studioGlass,"studio-glass",`
    vec3 n=btN,ray=hsRay();
    vec3 refl=reflect(ray,n);
    float fres=pow(1.-abs(dot(n,ray)),3.);
    // Fine dark horizontal shading louver slats behind dark charcoal glazing (29.jpg!)
    float slat=step(.48,fract(hkPos.y*9.5+hkPos.x*.8));
    vec3 baseCol=mix(vec3(.045,.048,.052),vec3(.078,.080,.082),slat);
    // Subtle neutral overcast sky reflection (ZERO cyan-blue glare, ZERO skyscraper towers!)
    vec3 sky=mix(vec3(.12,.14,.15),vec3(.30,.33,.35),smoothstep((-.1),.6,refl.y));
    float sheen=(.12+.28*fres)*hkStrength;
    outgoingLight=mix(baseCol,sky,sheen);
    if(btNight>.5)outgoingLight+=vec3(.52,.38,.20)*.34;
  `);

  // 4b. Architectural Windows (North Wing, Cowsheds, Stair Towers, Main Fanlight): Natural Woodland & Sky Reflection!
  shade(ctx.winGlass,"woodland-glass",`
    vec3 n=btN,ray=hsRay();
    vec3 refl=reflect(ray,n);
    float fres=pow(1.-abs(dot(n,ray)),3.);
    vec3 env=btWoodlandSky(refl);
    vec3 darkIn=vec3(.06,.075,.075)*(.85+.30*hsValue(hkPos.xz*1.4+hkPos.y));
    outgoingLight=mix(darkIn,env,(.26+.44*fres)*hkStrength);
    if(btNight>.5)outgoingLight+=vec3(.72,.56,.30)*.30;
  `);

  // 4c. External Steel-Framed Pale Blue-Green Lift Glazing (40.jpg!)
  shade(ctx.liftGlass,"lift-glass",`
    vec3 n=btN,ray=hsRay();
    vec3 refl=reflect(ray,n);
    float fres=pow(1.-abs(dot(n,ray)),3.);
    vec3 env=btWoodlandSky(refl)*vec3(.78,.94,.96);
    vec3 tint=vec3(.24,.36,.38);
    outgoingLight=mix(tint,env,(.32+.42*fres)*hkStrength);
    if(btNight>.5)outgoingLight+=vec3(.55,.68,.62)*.26;
  `);

  // --- 5. Authentic Floor Tiles, Radial Plaza, Brushed Concrete Ramp & Terracotta Coping ---

  // 5a. 45° Diagonal 6-Petal Star Encaustic Grey-White Veranda Tiles (24, 25, 26, 45) + Bright Cream Ceiling Soffit!
  shade(ctx.verandaTile,"veranda-tile",`
    vec3 n=btN;
    if(n.y>.5){
      // 45° rotated diamond tile grid (~0.32 m diagonal pitch matching 45.jpg & 24.jpg!)
      vec2 d=vec2(hkPos.x+hkPos.z,hkPos.x-hkPos.z)*2.65;
      vec2 cell=floor(d),f=fract(d)-.5;
      float fw=btFine(d);
      float chk=mod(cell.x+cell.y,2.);
      // Diagonal grey framing band around each diamond tile
      float band=smoothstep(.35,.38,max(abs(f.x),abs(f.y)));
      // 6-petal radial star rosette inside every diamond tile (exact 45.jpg & 24.jpg motif!)
      float r=length(f),ang=atan(f.y,f.x);
      float petals=abs(cos(3.*ang));
      float star=step(r,.29*pow(petals,1.6)+.045)*step(.035,r);
      float centerDot=step(r,.045);
      float grout=step(.475,max(abs(f.x),abs(f.y)))*min(1.,.04/fw);
      float wear=.94+.12*hsValue(hkPos.xz*.7);
      vec3 c=mix(vec3(.96,.95,.91),vec3(.84,.84,.82),chk*.55);
      c=mix(c,vec3(.64,.65,.65),band*.58);
      c=mix(c,vec3(.42,.44,.45),max(star,centerDot)*.78);
      c=mix(c,vec3(.56,.56,.54),grout*.55);
      c*=wear*(1.+.05*(hsValue(d*8.)-.5));
      ${HOLD}outgoingLight*=c*btDay(hkPos,n);${LAMPS}
    }else{
      // Bright warm cream-yellow veranda & portico ceiling soffit (23, 25, 26, 45!)
      vec2 q=hkPos.xz;
      float damp=smoothstep(.62,.88,hsValue(q*1.05+9.2));
      vec3 bounce=diffuseColor.rgb*mix(vec3(.88,.82,.68),vec3(.72,.66,.56),damp*.34)*(.35+.65*hkStrength);
      outgoingLight=max(outgoingLight*vec3(1.02,.98,.90),bounce);
      ${LAMPS}
    }
  `);

  // 5b. Wellcome Theatre Cowshed Courtyard: Subtle Pale Sandy-Beige Striping (44.jpg — ZERO garish orange!)
  shade(ctx.checkerPlaza,"cowshed-plaza",`
    vec2 r=vec2(hkPos.x+hkPos.z,hkPos.x-hkPos.z)*.42;
    vec2 cell=floor(r),f=fract(r);float fw=btFine(r);
    float band=mod(cell.x+cell.y,2.);
    float seam=1.-smoothstep(.016,.038+fw,min(min(f.x,1.-f.x),min(f.y,1.-f.y)));
    vec3 warm=mix(vec3(.84,.78,.68),vec3(.96,.92,.83),band)*(.93+.12*hsHash(cell));
    warm*=1.-.22*seam*min(1.,.035/fw+.08);
    warm*=.92+.14*hsValue(hkPos.xz*.45)+.05*(hsValue(r*12.)-.5);
    outgoingLight*=warm;if(btNight>.5)outgoingLight+=diffuseColor.rgb*.08;
  `);

  // 5c. Forecourt & Walkways Fine Dark Grey-Brown Brick Paving (31, 39, 40, 41)
  shade(ctx.paveBrick,"pave-brick",`
    vec2 q=hkPos.xz,s=vec2(.22,.11),g=q/s;g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;float fw=btFine(q),near=1.-smoothstep(.003,.018,fw);
    float j=1.-smoothstep(.004,.010+fw,min(r.x,r.y));
    float h=hsHash(id),patch1=hsValue(q*.35+2.);
    vec3 col=mix(vec3(.80,.76,.72),vec3(1.04,.97,.89),h)*(.84+.26*patch1);
    col*=1.-.36*j*min(1.,.015/fw+.08);
    col*=1.+near*.14*(hsHash(floor(q*180.))-.5);
    col=mix(col,col*vec3(.76,.82,.66),smoothstep(.60,.88,hsValue(q*.9+11.))*.22);
    outgoingLight*=col;if(btNight>.5)outgoingLight+=diffuseColor.rgb*.12;
  `);

  // 5d. South Forecourt Radial Curved Pale-Grey Granite Bands + Fine Dark Grey-Brown Bricks (39, 40, 41!)
  shade(ctx.pavePlaza,"radial-forecourt",`
    vec2 q=hkPos.xz;float fw=btFine(q),near=1.-smoothstep(.003,.018,fw);
    // Center radial arcs on Porte-Cochere axis (MX=-1.075, Z1+2.5=36.84)
    vec2 dp=q-vec2((-1.075),36.84);
    float rad=length(dp),ang=atan(dp.x,dp.y);
    // Curved concentric pale-grey stone rings + radial spokes matching 39.jpg & 41.jpg!
    float spoke=smoothstep(.038,.055,abs(sin(ang*4.5)));
    float innerZone=1.-smoothstep(8.2,8.45,rad);
    float ring1=1.-smoothstep(.26,.34,abs(rad-8.35));
    float ring2=1.-smoothstep(.22,.30,abs(rad-11.2));
    float isPale=max(innerZone*spoke,max(ring1,ring2));
    // Fine block joints inside pale-grey stone slabs
    vec2 sg=vec2(ang*rad/.36,rad/.36),sr=min(fract(sg),1.-fract(sg))*.36;
    float sj=1.-smoothstep(.004,.011+fw,min(sr.x,sr.y));
    vec3 pale=vec3(.96,.96,.94)*(.94+.10*hsHash(floor(sg)))*(1.-.26*sj*min(1.,.015/fw+.08));
    // Fine dark grey-brown rectangular bricks in radial bands & outer forecourt
    vec2 bg=q/vec2(.22,.11);bg.x+=mod(floor(bg.y),2.)*.5;
    vec2 br=min(fract(bg),1.-fract(bg))*vec2(.22,.11);
    float bj=1.-smoothstep(.004,.010+fw,min(br.x,br.y));
    vec3 brick=vec3(.60,.55,.50)*(.88+.22*hsHash(floor(bg)))*(1.-.36*bj*min(1.,.014/fw+.08));
    vec3 col=mix(brick,pale,isPale);
    col*=1.+near*.10*(hsHash(floor(q*170.))-.5);
    outgoingLight*=col;if(btNight>.5)outgoingLight+=diffuseColor.rgb*.14;
  `);

  // 5e. Curved Approach Driveway: Rough Horizontally Brushed Concrete + Grey-Brown Brick Edge & Transverse Bands (18–22!)
  shade(ctx.roadAsphalt,"concrete-ramp",`
    vec2 q=hkPos.xz;float fw=btFine(q),near=1.-smoothstep(.003,.020,fw);
    // Rough brushed/grooved concrete texture (18, 19, 20, 22!)
    float broom=sin(q.y*52.+hsValue(q*3.5)*2.5)*.085*near+sin(q.x*38.+q.y*42.)*.04*near;
    float agg=(hsHash(floor(q*160.))-.5)*.22*near+(hsValue(q*16.)-.5)*.14;
    float wear=.82+.24*hsValue(q*.38)+.14*(hsValue(q*2.2)-.5)+broom+agg;
    vec3 conc=vec3(.90,.88,.84)*wear;
    // Transverse grey-brown brick divider strips every ~5.8 m along the driveway (18, 19, 20!)
    float tBand=1.-smoothstep(.18,.23,abs(fract(q.y/5.8)-.5)*5.8);
    // Brick paver courses inside transverse bands
    vec2 bg=q/vec2(.20,.10),br=min(fract(bg),1.-fract(bg))*vec2(.20,.10);
    float bj=1.-smoothstep(.004,.010+fw,min(br.x,br.y));
    vec3 brick=vec3(.64,.59,.54)*(.90+.18*hsHash(floor(bg)))*(1.-.38*bj);
    vec3 col=mix(conc,brick,tBand*.88);
    col=mix(col,col*vec3(.64,.65,.58),smoothstep(.54,.84,hsValue(q*1.1+6.))*.26);
    // Smooth outward fade past the south driveway exit (Z > 92.0) into dark map road — ZERO hard cut-off!
    float exitFade=1.-smoothstep(91.5,100.5,hkPos.z);
    ${atlas?`
      outgoingLight=mix(vec3(.014,.032,.041),outgoingLight*col,exitFade);
      diffuseColor.a*=exitFade;
    `:`
      outgoingLight*=col;
      diffuseColor.a*=exitFade;
    `}
    if(btNight>.5)outgoingLight+=diffuseColor.rgb*.08*exitFade;
  `);
  ctx.roadAsphalt.transparent=true;ctx.roadAsphalt.depthWrite=true;

  // 5f. Slim Weathered Dark Brownish-Red Terracotta Clay Coping Bricks with Mortar & Moss (18–20, 27!)
  shade(ctx.terracottaCap,"terracotta",`
    vec3 n=btN;vec2 q=btFace(hkPos,n),s=vec2(.21,.10),g=q/s;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;float fw=btFine(q);
    float j=1.-smoothstep(.005,.013+fw,min(r.x,r.y));
    vec3 col=mix(vec3(.68,.42,.32),vec3(.96,.58,.42),hsHash(id));
    float moss=smoothstep(.42,.80,hsValue(q*2.6+3.)*.62+hsValue(q*9.5)*.38);
    col=mix(col,vec3(.28,.27,.22),moss*.68);
    col*=1.-.48*j*min(1.,.016/fw+.12);
    outgoingLight*=col;
  `);

  // Matte Charcoal-Slate 8-Sided Cowshed Roofs (44.jpg — ZERO thick white hip ridges!)
  shade(ctx.slateRoof,"cowshed-slate",`
    vec2 q=hkPos.xz;float a=hsValue(q*.85),b=hsValue(q*4.2+5.);
    float streak=smoothstep(.42,.80,hsValue(vec2(atan(q.y-78.,q.x-17.)*9.,length(q-vec2(17.,78.))*.4)));
    vec3 col=vec3(.78+.22*a+.12*(b-.5))*(1.-.22*streak);
    outgoingLight*=col;
  `);

  // Grained Deep Teak Wood Windows & Barn-Red Doors (44.jpg)
  shade(ctx.teakWood,"teak-wood",`
    vec3 n=btN;vec2 q=btFace(hkPos,n);
    outgoingLight*=.82+.28*hsValue(vec2(q.x*3.,q.y*28.))+.12*(hsValue(q*6.)-.5);
  `);
  shade(ctx.barnRed,"barn-red",`
    vec3 n=btN;vec2 q=btFace(hkPos,n);
    outgoingLight*=.80+.26*hsValue(q*2.4)+.14*(hsValue(vec2(q.x*18.,q.y*2.))-.5);
  `);

  // Painted steel & dark wrought iron
  street.steel(ctx.studioFrame,{tint:[.18,.21,.24],blur:.18,grain:.2,key:"bt-studio"});
  street.steel(ctx.bronzeDark,{tint:[.14,.15,.16],blur:.16,grain:.22,key:"bt-bronze"});

  // --- 6. Deep Rich Subtropical Woodland Floor Turf & Smooth Feathered Perimeter Bank (1, 19, 20) ---
  const TURF=`
    vec2 q=hkPos.xz;float fw=btFine(q),near=1.-smoothstep(.003,.032,fw);
    float m1=hsValue(q*.14+1.3),m2=hsValue(q*.58+6.7),m3=hsValue(q*2.6+3.1);
    float m4=hsValue(q*8.5+1.7),m5=hsValue(q*22.+4.3),blade=hsHash(floor(q*82.));
    vec3 tint=mix(vec3(.56,.68,.46),vec3(.94,1.02,.64),m1);
    tint=mix(tint,vec3(.88,.78,.54),smoothstep(.50,.84,m2)*.38);
    float shadeSoil=smoothstep(.48,.82,hsValue(q*.32+14.)*.55+m3*.45);
    tint=mix(tint,vec3(.58,.49,.35),shadeSoil*.48);
    float tuft=smoothstep(.34,.76,m4*.55+m5*.45);
    tint=mix(tint*vec3(.82,.86,.78),tint*vec3(1.12,1.10,.90),tuft);
    tint*=.86+.24*m3+near*(.20*(m5-.5)+.28*(blade-.5));
    outgoingLight*=tint;
    if(btNight>.5)outgoingLight+=diffuseColor.rgb*.08;
  `;
  shade(ctx.lawnMat,"hillside-turf",TURF);

  const bankMat=ctx.bankMat;
  if(bankMat){
    bankMat.transparent=true;
    bankMat.depthWrite=true;
    shade(bankMat,"hillside-bank",TURF+`
      float jitter=(hsValue(q*.28)-.5)*.26;
      float eastKeep=smoothstep(7.,11.,hkPos.x)*smoothstep((-48.),(-43.),hkPos.z)*(1.-smoothstep(88.,93.,hkPos.z));
      float southKeep=smoothstep(8.,14.,hkPos.x)*(1.-smoothstep(40.,45.,hkPos.x))*smoothstep(89.,91.,hkPos.z)*(1.-smoothstep(93.2,95.2,hkPos.z));
      float keep=max(eastKeep,southKeep);
      float hFade=max(smoothstep(.06,.95,hkPos.y+jitter),keep);
      ${atlas?`
        float mFade=max(smoothstep(.04,1.15,hkPos.y+jitter*.4),keep);
        outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,mFade);
        diffuseColor.a*=max(smoothstep(.02,.68,hkPos.y+jitter*.35),keep);
      `:`
        diffuseColor.a*=hFade;
      `}
    `);
  }

  // --- 7. Dual-Side Neo-Gothic Chapel Stained Glass: Muted Silver-Grey Exterior vs High-Res Backlit Interior! ---
  // Exterior (32, 33, 38): translucent low-saturation pale silver-grey leaded glass framed by crisp white stone tracery.
  // Interior (11, 12, 13, 14, 36, 42): high-res richly illustrated backlit stained glass seen from inside the Chapel!

  function drawPearlBorder(c,x,y0,y1,w,step=14,seed=1){
    c.fillStyle="#121418";c.fillRect(x,y0,w,y1-y0);
    const cols=["#cc1e2c","#1d8a40","#e4a620","#1e54ba"];
    let idx=0;
    for(let y=y0+3;y<y1-4;y+=step){
      c.fillStyle=cols[(idx++)%3];
      c.fillRect(x+w*0.26,y,w*0.48,step-3);
      // Tiny stylized leaf / acanthus bud inside each jewel tile
      c.fillStyle="rgba(255,246,205,0.72)";
      c.beginPath();c.ellipse(x+w*0.5,y+(step-3)*0.5,w*0.16,(step-3)*0.28,0,0,Math.PI*2);c.fill();
      c.fillStyle="#f6f4ec";
      c.beginPath();c.arc(x+w*0.12,y+step*0.28,w*0.095,0,Math.PI*2);c.fill();
      c.beginPath();c.arc(x+w*0.88,y+step*0.72,w*0.095,0,Math.PI*2);c.fill();
      c.fillStyle="#101216";c.fillRect(x,y+step-2,w,2);
    }
  }

  // Subtle stained-glass antique color mottling helper (breaks flat solid fills into real cathedral glass!)
  function glassMottle(c,x0,y0,w,h,seed,alpha=0.14){
    const r=hk.rng(seed);
    c.save();c.beginPath();c.rect(x0,y0,w,h);c.clip();
    for(let i=0;i<90;i++){
      c.fillStyle=r()>0.5?"#ffffff":"#1a1220";
      c.globalAlpha=alpha*(0.4+0.6*r());
      c.beginPath();c.ellipse(x0+r()*w,y0+r()*h,w*(0.06+0.12*r()),h*(0.02+0.05*r()),r()*3,0,Math.PI*2);c.fill();
    }
    c.restore();
  }

  // Sculpted expressive stained-glass saint face painter (soft cheek/brow shading, eyes, nose, serene mouth, beard/hair!)
  function drawSaintFace(c,cx,cy,rx,ry,opts={}){
    c.save();
    if(opts.hairCol){
      c.fillStyle=opts.hairCol;
      c.beginPath();c.ellipse(cx,cy+ry*0.18,rx*1.28,ry*1.22,0,0,Math.PI*2);c.fill();
    }
    const sg=c.createRadialGradient(cx-rx*0.18,cy-ry*0.22,rx*0.12,cx,cy,ry*1.1);
    sg.addColorStop(0,"#fbe4c8");sg.addColorStop(0.68,"#ecc096");sg.addColorStop(1,"#b9835c");
    c.fillStyle=sg;
    c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);c.fill();
    c.strokeStyle="#3c2618";c.lineWidth=Math.max(1.5,rx*0.09);c.stroke();
    if(opts.hairCol){
      c.fillStyle=opts.hairCol;
      c.beginPath();
      c.arc(cx,cy-ry*0.14,rx*1.04,Math.PI*1.08,Math.PI*1.92);
      c.quadraticCurveTo(cx,cy-ry*0.58,cx-rx*0.98,cy-ry*0.30);
      c.closePath();c.fill();
      if(opts.longHair){
        c.beginPath();
        c.ellipse(cx-rx*0.95,cy+ry*0.42,rx*0.36,ry*0.78,0.18,0,Math.PI*2);
        c.ellipse(cx+rx*0.95,cy+ry*0.42,rx*0.36,ry*0.78,-0.18,0,Math.PI*2);
        c.fill();
      }
    }
    const gx=opts.gazeX||0,ey=cy-ry*0.08,ex=rx*0.34;
    c.strokeStyle="#3d2516";c.lineWidth=Math.max(1.3,rx*0.08);c.lineCap="round";
    for(const s of [-1,1]){
      const ix=cx+s*ex+gx;
      c.beginPath();c.moveTo(ix-rx*0.20,ey-ry*0.16);c.quadraticCurveTo(ix,ey-ry*0.24,ix+rx*0.20,ey-ry*0.15);c.stroke();
      c.fillStyle="#f9f5ee";c.beginPath();c.ellipse(ix,ey,rx*0.15,ry*0.075,0,0,Math.PI*2);c.fill();
      c.fillStyle="#2a1a10";c.beginPath();c.arc(ix+gx*0.2,ey,rx*0.08,0,Math.PI*2);c.fill();
      c.fillStyle="#ffffff";c.beginPath();c.arc(ix-rx*0.03,ey-ry*0.02,rx*0.028,0,Math.PI*2);c.fill();
      c.beginPath();c.moveTo(ix-rx*0.16,ey-ry*0.02);c.quadraticCurveTo(ix,ey-ry*0.09,ix+rx*0.16,ey-ry*0.02);c.stroke();
    }
    c.fillStyle="rgba(196,104,82,0.22)";
    c.beginPath();c.ellipse(cx-rx*0.44,cy+ry*0.18,rx*0.18,ry*0.10,0,0,Math.PI*2);
    c.ellipse(cx+rx*0.44,cy+ry*0.18,rx*0.18,ry*0.10,0,0,Math.PI*2);c.fill();
    c.strokeStyle="#6a4028";c.lineWidth=Math.max(1.2,rx*0.07);
    c.beginPath();c.moveTo(cx+gx*0.3,ey+ry*0.02);c.lineTo(cx+gx*0.5-rx*0.04,cy+ry*0.24);c.lineTo(cx+gx*0.5+rx*0.08,cy+ry*0.26);c.stroke();
    if(opts.beardCol){
      c.fillStyle=opts.beardCol;
      c.beginPath();
      c.moveTo(cx-rx*0.76,cy+ry*0.24);
      c.quadraticCurveTo(cx-rx*0.55,cy+ry*1.08,cx,cy+ry*1.12);
      c.quadraticCurveTo(cx+rx*0.55,cy+ry*1.08,cx+rx*0.76,cy+ry*0.24);
      c.quadraticCurveTo(cx+rx*0.40,cy+ry*0.66,cx,cy+ry*0.56);
      c.quadraticCurveTo(cx-rx*0.40,cy+ry*0.66,cx-rx*0.76,cy+ry*0.24);
      c.closePath();c.fill();
      c.beginPath();c.ellipse(cx,cy+ry*0.40,rx*0.34,ry*0.08,0,0,Math.PI*2);c.fill();
    }
    c.strokeStyle="#7c382c";c.lineWidth=Math.max(1.3,rx*0.07);
    c.beginPath();c.moveTo(cx-rx*0.20+gx*0.3,cy+ry*0.44);c.quadraticCurveTo(cx+gx*0.3,cy+ry*0.50,cx+rx*0.20+gx*0.3,cy+ry*0.44);c.stroke();
    c.restore();
  }

  function drawGrisailleLattice(c,x,y0,y1,w,hasRedMedallion=true){
    c.save();c.beginPath();c.rect(x,y0,w,y1-y0);c.clip();
    const bg=c.createLinearGradient(x,y0,x+w,y1);
    bg.addColorStop(0,"#eef2f4");bg.addColorStop(0.5,"#f8f6ee");bg.addColorStop(1,"#e4eaee");
    c.fillStyle=bg;c.fillRect(x,y0,w,y1-y0);
    const pitch=w*1.04;
    for(let y=y0-pitch;y<y1+pitch;y+=pitch){
      const cy=y+pitch*0.5,cx=x+w*0.5;
      c.strokeStyle="#323840";c.lineWidth=2.4;
      c.fillStyle="#d8e0d8";
      for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){
        c.beginPath();
        c.ellipse(cx+sx*w*0.24,cy+sy*pitch*0.25,w*0.18,w*0.085,sx*sy*0.6,0,Math.PI*2);
        c.fill();c.stroke();
        c.beginPath();
        c.arc(cx+sx*w*0.36,cy+sy*pitch*0.14,w*0.07,0,Math.PI*2);c.stroke();
      }
      c.strokeStyle="#14171c";c.lineWidth=16;
      c.beginPath();c.moveTo(x-4,y);c.lineTo(x+w+4,y+pitch);c.moveTo(x+w+4,y);c.lineTo(x-4,y+pitch);c.stroke();
      c.strokeStyle="#2870df";c.lineWidth=10;
      c.beginPath();c.moveTo(x-4,y);c.lineTo(x+w+4,y+pitch);c.moveTo(x+w+4,y);c.lineTo(x-4,y+pitch);c.stroke();
      const isMid=hasRedMedallion&&Math.abs(cy-(y0+y1)*0.44)<pitch*0.55;
      c.fillStyle=isMid?"#1a8e42":"#2460c8";
      c.beginPath();c.moveTo(cx,cy-w*0.31);c.lineTo(cx+w*0.31,cy);c.lineTo(cx,cy+w*0.31);c.lineTo(cx-w*0.31,cy);c.closePath();c.fill();
      c.strokeStyle="#14171c";c.lineWidth=3;c.stroke();
      c.fillStyle=isMid?"#dc2232":"#f2be2e";
      c.beginPath();c.moveTo(cx,cy-w*0.19);c.lineTo(cx+w*0.19,cy);c.lineTo(cx,cy+w*0.19);c.lineTo(cx-w*0.19,cy);c.closePath();c.fill();
      c.stroke();
      c.fillStyle="#fff6d4";c.beginPath();c.arc(cx,cy,w*0.065,0,Math.PI*2);c.fill();
    }
    c.fillStyle="#181a1e";
    for(let y=y0+pitch*1.1;y<y1-20;y+=pitch*1.5)c.fillRect(x,y,w,5);
    c.restore();
  }

  function drawQuatrefoilGlass(c,cx,cy,r,isTop){
    c.save();
    c.fillStyle="#121418";c.beginPath();c.arc(cx,cy,r*1.05,0,Math.PI*2);c.fill();
    for(let k=0;k<4;k++){
      const a=k*Math.PI/2+Math.PI/4;
      c.fillStyle=isTop?"#1c9646":"#c82230";
      c.beginPath();c.arc(cx+Math.cos(a)*r*0.56,cy+Math.sin(a)*r*0.56,r*0.36,0,Math.PI*2);c.fill();
      c.strokeStyle="#121418";c.lineWidth=3.5;c.stroke();
    }
    for(let k=0;k<4;k++){
      const a=k*Math.PI/2;
      c.fillStyle=isTop?"#286ce2":"#dc2634";
      c.beginPath();c.arc(cx+Math.cos(a)*r*0.44,cy+Math.sin(a)*r*0.44,r*0.42,0,Math.PI*2);c.fill();
      c.strokeStyle="#121418";c.lineWidth=4;c.stroke();
      c.fillStyle=isTop?"#f2bf48":"#f5f1e6";
      c.beginPath();c.ellipse(cx+Math.cos(a)*r*0.40,cy+Math.sin(a)*r*0.40,r*0.21,r*0.12,a,0,Math.PI*2);c.fill();
      c.strokeStyle="#26201a";c.lineWidth=2;c.stroke();
    }
    c.fillStyle=isTop?"#e22832":"#2ec4ba";
    c.beginPath();c.arc(cx,cy,r*0.24,0,Math.PI*2);c.fill();c.strokeStyle="#121418";c.lineWidth=3.5;c.stroke();
    c.fillStyle="#fce06e";c.beginPath();c.arc(cx,cy,r*0.10,0,Math.PI*2);c.fill();
    c.restore();
  }

  function paintInteriorNave(variant){
    // High-res 1024x2048 backlit interior Nave 3-light stained glass:
    // 0 = St Michael Archangel (10/11.jpg), 1 = St Francis Xavier & acolyte (12/43.jpg), 2 = St Joseph & Child (42.jpg)!
    const tex=hk.canvas(1024,2048,(c,w,h)=>{
      const toX=u=>((u+1.18)/2.36)*w;
      const toY=yl=>h*(1-(yl-0.14)/3.90);
      c.fillStyle="#c8bca4";c.fillRect(0,0,w,h);
      c.strokeStyle="#8a7e68";c.lineWidth=12;
      c.beginPath();c.arc(toX(0),toY(3.50),0.33/2.36*w,0,Math.PI*2);c.stroke();
      c.beginPath();c.arc(toX(-0.54),toY(3.00),0.27/2.36*w,0,Math.PI*2);c.stroke();
      c.beginPath();c.arc(toX(0.54),toY(3.00),0.27/2.36*w,0,Math.PI*2);c.stroke();

      for(const tri of [
        [[-0.36,3.46],[-0.76,3.32],[-0.42,3.72]],[[0.36,3.46],[0.76,3.32],[0.42,3.72]],
        [[-0.86,2.80],[-1.12,2.62],[-0.92,3.12]],[[0.86,2.80],[1.12,2.62],[0.92,3.12]],
      ]){
        c.fillStyle="#e01c2e";c.beginPath();
        c.moveTo(toX(tri[0][0]),toY(tri[0][1]));c.lineTo(toX(tri[1][0]),toY(tri[1][1]));c.lineTo(toX(tri[2][0]),toY(tri[2][1]));
        c.closePath();c.fill();c.strokeStyle="#121418";c.lineWidth=5;c.stroke();
      }
      drawQuatrefoilGlass(c,toX(0),toY(3.50),0.31/2.36*w,true);
      drawQuatrefoilGlass(c,toX(-0.54),toY(3.00),0.25/2.36*w,false);
      drawQuatrefoilGlass(c,toX(0.54),toY(3.00),0.25/2.36*w,false);

      c.fillStyle="#e89a1c";c.beginPath();c.arc(toX(0),toY(2.44),0.36/2.36*w,Math.PI,0);c.fill();c.strokeStyle="#14161a";c.lineWidth=5;c.stroke();
      c.fillStyle="#188e42";c.beginPath();c.moveTo(toX(-0.18),toY(2.60));c.lineTo(toX(0),toY(2.94));c.lineTo(toX(0.18),toY(2.60));c.closePath();c.fill();c.stroke();
      c.fillStyle="#e02232";c.beginPath();c.arc(toX(0),toY(2.70),20,0,Math.PI*2);c.fill();c.stroke();

      for(const [u0,u1,sd] of [[-1.14,-0.40,11],[0.40,1.14,22]]){
        const x0=toX(u0),x1=toX(u1),lw=x1-x0,yBot=toY(0.16),bw=lw*0.18;
        c.fillStyle="#d42030";c.beginPath();c.ellipse((x0+x1)/2,toY(2.22),lw*0.48,(toY(2.14)-toY(2.60))*1.05,0,Math.PI,0);c.fill();c.strokeStyle="#121418";c.lineWidth=5;c.stroke();
        c.fillStyle="#1c8f42";c.beginPath();c.ellipse((x0+x1)/2,toY(2.22),lw*0.34,(toY(2.14)-toY(2.50))*0.95,0,Math.PI,0);c.fill();c.stroke();
        drawGrisailleLattice(c,x0+bw,toY(2.40),yBot,lw-2*bw,true);
        drawPearlBorder(c,x0,toY(2.36),yBot,bw,28,sd);
        drawPearlBorder(c,x1-bw,toY(2.36),yBot,bw,28,sd+5);
      }

      const x0=toX(-0.37),x1=toX(0.37),lw=x1-x0,cx=(x0+x1)/2,bw=lw*0.17;
      const yBot=toY(0.16),yMid=toY(1.16),yCanopy=toY(2.26),yHead=toY(2.70);
      drawPearlBorder(c,x0,toY(2.46),yBot,bw,28,33);
      drawPearlBorder(c,x1-bw,toY(2.46),yBot,bw,28,44);
      drawGrisailleLattice(c,x0+bw,yMid,yBot,lw-2*bw,false);

      const fx0=x0+bw,fw0=lw-2*bw,fh0=yMid-yCanopy;
      const skyG=c.createLinearGradient(0,yCanopy,0,yMid);
      skyG.addColorStop(0,"#84daf5");skyG.addColorStop(0.45,"#4cb6df");skyG.addColorStop(1,"#28769c");
      c.fillStyle=skyG;c.fillRect(fx0,yCanopy,fw0,fh0);
      c.strokeStyle="rgba(220,248,255,0.28)";c.lineWidth=2.5;
      for(let dy=yCanopy+40;dy<yMid-20;dy+=48){
        for(let dx=fx0+26;dx<fx0+fw0-16;dx+=44){c.beginPath();c.arc(dx,dy,14,0,Math.PI*2);c.stroke();}
      }
      c.fillStyle="#241c14";c.fillRect(fx0,yCanopy,fw0,fh0*0.17);
      c.fillStyle="#d8e2e8";
      for(const gx of [-0.30,0,0.30])c.fillRect(cx+gx*fw0-14,yCanopy+14,28,fh0*0.11);
      const goldG=c.createLinearGradient(fx0,yCanopy,fx0+fw0,yCanopy+fh0*0.28);
      goldG.addColorStop(0,"#c68a14");goldG.addColorStop(0.5,"#fbe068");goldG.addColorStop(1,"#b87c10");
      c.fillStyle=goldG;
      c.beginPath();c.moveTo(fx0,yCanopy+fh0*0.24);c.lineTo(cx,yCanopy+fh0*0.02);c.lineTo(fx0+fw0,yCanopy+fh0*0.24);
      c.lineTo(fx0+fw0,yCanopy+fh0*0.30);c.quadraticCurveTo(cx+fw0*0.24,yCanopy+fh0*0.22,cx,yCanopy+fh0*0.13);
      c.quadraticCurveTo(cx-fw0*0.24,yCanopy+fh0*0.22,fx0,yCanopy+fh0*0.30);c.closePath();c.fill();
      c.strokeStyle="#181410";c.lineWidth=4;c.stroke();
      for(let k=1;k<=3;k++){
        const f=k/4;
        for(const s of [-1,1]){
          c.fillStyle="#fae060";c.beginPath();c.arc(cx+s*fw0*0.48*f,yCanopy+fh0*(0.02+0.21*f)-6,8,0,Math.PI*2);c.fill();c.stroke();
        }
      }
      c.strokeStyle="#181a1e";c.lineWidth=3.5;
      c.beginPath();c.moveTo(fx0,yCanopy+fh0*0.33);c.lineTo(fx0+fw0,yCanopy+fh0*0.33);
      c.moveTo(fx0,yCanopy+fh0*0.68);c.lineTo(fx0+fw0,yCanopy+fh0*0.68);c.stroke();

      const headY=yCanopy+fh0*0.33;
      const haloR=fw0*0.23;
      const haloG=c.createRadialGradient(cx,headY,haloR*0.3,cx,headY,haloR);
      haloG.addColorStop(0,"#fff4a4");haloG.addColorStop(0.75,"#f0b624");haloG.addColorStop(1,"#b87c10");
      c.fillStyle=haloG;c.beginPath();c.arc(cx,headY,haloR,0,Math.PI*2);c.fill();
      c.strokeStyle="#1a1612";c.lineWidth=4;c.stroke();
      c.strokeStyle="#fff8d0";c.lineWidth=2;c.beginPath();c.arc(cx,headY,haloR*0.84,0,Math.PI*2);c.stroke();

      if(variant===0){
        for(const s of [-1,1]){
          c.save();
          const wg=c.createLinearGradient(cx,headY-20,cx+s*fw0*0.48,headY+fh0*0.26);
          wg.addColorStop(0,"#ffffff");wg.addColorStop(0.6,"#e4ded0");wg.addColorStop(1,"#a8a49c");
          c.fillStyle=wg;c.strokeStyle="#282624";c.lineWidth=3;
          c.beginPath();
          c.moveTo(cx+s*fw0*0.12,headY+fh0*0.04);
          c.quadraticCurveTo(cx+s*fw0*0.48,headY-fh0*0.04,cx+s*fw0*0.44,headY+fh0*0.16);
          c.quadraticCurveTo(cx+s*fw0*0.42,headY+fh0*0.30,cx+s*fw0*0.16,headY+fh0*0.26);
          c.closePath();c.fill();c.stroke();
          c.strokeStyle="#6a6864";c.lineWidth=2;
          for(let k=0;k<4;k++){
            c.beginPath();c.moveTo(cx+s*fw0*0.18,headY+fh0*(0.06+k*0.045));c.lineTo(cx+s*fw0*0.41,headY+fh0*(0.09+k*0.045));c.stroke();
          }
          c.restore();
        }
        const cg=c.createLinearGradient(cx-fw0*0.34,headY,cx+fw0*0.36,yMid);
        cg.addColorStop(0,"#ec2c38");cg.addColorStop(0.55,"#b81822");cg.addColorStop(1,"#6e0a12");
        c.fillStyle=cg;c.strokeStyle="#1a1214";c.lineWidth=3.5;
        c.beginPath();c.moveTo(cx-fw0*0.26,headY+fh0*0.08);c.lineTo(cx+fw0*0.28,headY+fh0*0.08);
        c.quadraticCurveTo(cx+fw0*0.40,headY+fh0*0.36,cx+fw0*0.34,yMid-18);
        c.lineTo(cx-fw0*0.24,yMid-18);c.closePath();c.fill();c.stroke();
        const ag=c.createLinearGradient(cx-fw0*0.22,headY+fh0*0.08,cx+fw0*0.22,headY+fh0*0.32);
        ag.addColorStop(0,"#fae278");ag.addColorStop(0.5,"#d89820");ag.addColorStop(1,"#84540c");
        c.fillStyle=ag;
        c.beginPath();c.ellipse(cx,headY+fh0*0.20,fw0*0.22,fh0*0.12,0,0,Math.PI*2);c.fill();c.stroke();
        const tg=c.createLinearGradient(cx-fw0*0.22,0,cx+fw0*0.22,0);
        tg.addColorStop(0,"#d8808c");tg.addColorStop(0.5,"#b05464");tg.addColorStop(1,"#6e2c38");
        c.fillStyle=tg;c.beginPath();c.moveTo(cx-fw0*0.21,headY+fh0*0.30);c.lineTo(cx+fw0*0.21,headY+fh0*0.30);
        c.lineTo(cx+fw0*0.26,headY+fh0*0.47);c.lineTo(cx-fw0*0.25,headY+fh0*0.47);c.closePath();c.fill();c.stroke();
        c.strokeStyle="#5a202c";c.lineWidth=2.5;
        for(const px of [-0.12,0,0.12]){c.beginPath();c.moveTo(cx+px*fw0,headY+fh0*0.30);c.lineTo(cx+px*fw0*1.15,headY+fh0*0.47);c.stroke();}
        c.fillStyle="#e2b48c";c.strokeStyle="#382418";c.lineWidth=2.5;
        c.fillRect(cx-fw0*0.14,headY+fh0*0.47,fw0*0.10,fh0*0.16);c.strokeRect(cx-fw0*0.14,headY+fh0*0.47,fw0*0.10,fh0*0.16);
        c.fillRect(cx+fw0*0.04,headY+fh0*0.47,fw0*0.10,fh0*0.16);c.strokeRect(cx+fw0*0.04,headY+fh0*0.47,fw0*0.10,fh0*0.16);
        c.fillStyle="#f2cca4";c.beginPath();c.ellipse(cx+fw0*0.05,headY+fh0*0.16,fw0*0.09,fh0*0.025,0.2,0,Math.PI*2);c.fill();c.stroke();
        c.strokeStyle="#f4cc48";c.lineWidth=7;c.beginPath();c.moveTo(cx-fw0*0.30,headY+fh0*0.14);c.lineTo(cx-fw0*0.18,yMid-8);c.stroke();
        c.strokeStyle="#3a2808";c.lineWidth=2;c.stroke();
        drawSaintFace(c,cx,headY,fw0*0.135,fh0*0.052,{hairCol:"#c4842c",longHair:true});
      }else if(variant===1){
        const robeG=c.createLinearGradient(cx-fw0*0.34,headY+fh0*0.08,cx+fw0*0.24,yMid);
        robeG.addColorStop(0,"#345488");robeG.addColorStop(0.38,"#182a4c");robeG.addColorStop(0.75,"#0e172a");robeG.addColorStop(1,"#20345a");
        c.fillStyle=robeG;c.strokeStyle="#0a0e16";c.lineWidth=3.5;
        c.beginPath();
        c.moveTo(cx-fw0*0.30,headY+fh0*0.08);
        c.quadraticCurveTo(cx-fw0*0.05,headY+fh0*0.05,cx+fw0*0.18,headY+fh0*0.10);
        c.lineTo(cx+fw0*0.36,headY+fh0*0.22);
        c.lineTo(cx+fw0*0.26,headY+fh0*0.26);
        c.lineTo(cx+fw0*0.16,headY+fh0*0.22);
        c.lineTo(cx+fw0*0.22,yMid-14);
        c.lineTo(cx-fw0*0.32,yMid-14);
        c.quadraticCurveTo(cx-fw0*0.38,headY+fh0*0.28,cx-fw0*0.30,headY+fh0*0.08);
        c.closePath();c.fill();c.stroke();
        c.strokeStyle="#5882be";c.lineWidth=4;c.lineCap="round";
        for(const [dx0,dy0,dx1,dy1] of [
          [-0.22,0.12,-0.16,0.22],[-0.10,0.14,-0.02,0.22],
          [-0.24,0.29,-0.25,0.58],[-0.14,0.28,-0.15,0.59],[-0.03,0.29,-0.04,0.59],[0.08,0.29,0.09,0.58]
        ]){
          c.beginPath();c.moveTo(cx+dx0*fw0,headY+dy0*fh0);c.lineTo(cx+dx1*fw0,headY+dy1*fh0);c.stroke();
        }
        c.fillStyle="#f4f2ec";c.fillRect(cx-fw0*0.13,headY+fh0*0.06,fw0*0.24,fh0*0.022);
        c.strokeStyle="#080c14";c.lineWidth=7;c.beginPath();c.moveTo(cx-fw0*0.28,headY+fh0*0.27);c.lineTo(cx+fw0*0.18,headY+fh0*0.27);c.stroke();
        c.fillStyle="#e8e2d0";
        for(let b=0;b<7;b++){c.beginPath();c.arc(cx+fw0*0.09,headY+fh0*(0.285+b*0.017),3.2,0,Math.PI*2);c.fill();}
        c.strokeStyle="#1a1c22";c.lineWidth=6;c.beginPath();c.moveTo(cx+fw0*0.30,headY+fh0*0.02);c.lineTo(cx+fw0*0.40,headY+fh0*0.38);c.stroke();
        c.strokeStyle="#b0c4de";c.lineWidth=2;c.beginPath();c.moveTo(cx+fw0*0.29,headY+fh0*0.02);c.lineTo(cx+fw0*0.39,headY+fh0*0.38);c.stroke();
        c.fillStyle="#f2cca4";c.strokeStyle="#3c2618";c.lineWidth=2;
        c.beginPath();c.ellipse(cx+fw0*0.29,headY+fh0*0.23,fw0*0.09,fh0*0.022,0.25,0,Math.PI*2);c.fill();c.stroke();
        c.beginPath();c.ellipse(cx+fw0*0.33,headY+fh0*0.13,fw0*0.065,fh0*0.022,-0.2,0,Math.PI*2);c.fill();c.stroke();
        const ax=cx+fw0*0.20,ay=headY+fh0*0.30;
        const crG=c.createLinearGradient(ax-fw0*0.12,ay+fh0*0.21,ax+fw0*0.16,yMid-14);
        crG.addColorStop(0,"#df202c");crG.addColorStop(1,"#7e0c14");
        c.fillStyle=crG;c.fillRect(ax-fw0*0.10,ay+fh0*0.21,fw0*0.26,fh0*0.11);c.strokeRect(ax-fw0*0.10,ay+fh0*0.21,fw0*0.26,fh0*0.11);
        const surG=c.createLinearGradient(ax-fw0*0.14,ay+fh0*0.05,ax+fw0*0.18,ay+fh0*0.24);
        surG.addColorStop(0,"#ffffff");surG.addColorStop(0.6,"#e6dfd2");surG.addColorStop(1,"#b6aea0");
        c.fillStyle=surG;c.strokeStyle="#322c26";c.lineWidth=2.5;
        c.beginPath();c.moveTo(ax-fw0*0.08,ay+fh0*0.05);c.lineTo(ax+fw0*0.14,ay+fh0*0.05);
        c.lineTo(ax+fw0*0.19,ay+fh0*0.23);c.lineTo(ax-fw0*0.14,ay+fh0*0.23);c.closePath();c.fill();c.stroke();
        c.strokeStyle="#8a8276";c.lineWidth=2;
        for(const px of [-0.05,0.03,0.10]){c.beginPath();c.moveTo(ax+px*fw0,ay+fh0*0.07);c.lineTo(ax+px*fw0*1.15,ay+fh0*0.22);c.stroke();}
        c.fillStyle="#f2cca4";c.beginPath();c.ellipse(ax-fw0*0.13,ay+fh0*0.10,fw0*0.055,fh0*0.025,-0.5,0,Math.PI*2);c.fill();c.stroke();
        drawSaintFace(c,ax+fw0*0.02,ay+fh0*0.015,fw0*0.105,fh0*0.042,{hairCol:"#6e5238",gazeX:-5});
        drawSaintFace(c,cx-fw0*0.02,headY,fw0*0.14,fh0*0.054,{hairCol:"#583820",beardCol:"#583820",gazeX:5});
      }else{
        const jG=c.createLinearGradient(cx-fw0*0.32,headY+fh0*0.08,cx+fw0*0.32,yMid);
        jG.addColorStop(0,"#6a303c");jG.addColorStop(0.5,"#421c24");jG.addColorStop(1,"#220c12");
        c.fillStyle=jG;c.strokeStyle="#120c10";c.lineWidth=3.5;
        c.beginPath();c.moveTo(cx-fw0*0.28,headY+fh0*0.08);c.lineTo(cx+fw0*0.28,headY+fh0*0.08);
        c.lineTo(cx+fw0*0.32,yMid-14);c.lineTo(cx-fw0*0.30,yMid-14);c.closePath();c.fill();c.stroke();
        c.strokeStyle="#8c4856";c.lineWidth=3.5;
        for(const dx of [-0.18,-0.04,0.12]){c.beginPath();c.moveTo(cx+dx*fw0,headY+fh0*0.20);c.lineTo(cx+dx*fw0*1.1,yMid-20);c.stroke();}
        c.fillStyle="#f2ece0";c.fillRect(cx-fw0*0.14,headY+fh0*0.38,fw0*0.26,fh0*0.24);c.strokeRect(cx-fw0*0.14,headY+fh0*0.38,fw0*0.26,fh0*0.24);
        const bx=cx+fw0*0.14,by=headY+fh0*0.07;
        c.fillStyle="#f8ca36";c.beginPath();c.arc(bx,by,fw0*0.13,0,Math.PI*2);c.fill();c.stroke();
        c.fillStyle="#faf5e8";c.beginPath();c.ellipse(bx-fw0*0.02,by+fh0*0.11,fw0*0.17,fh0*0.11,0,0,Math.PI*2);c.fill();c.stroke();
        drawSaintFace(c,bx,by,fw0*0.088,fh0*0.036,{hairCol:"#c4842c"});
        drawSaintFace(c,cx-fw0*0.08,headY,fw0*0.135,fh0*0.052,{hairCol:"#60422a",beardCol:"#60422a",gazeX:4});
      }

      c.fillStyle="#c81c2c";c.fillRect(fx0,yHead,fw0,yCanopy-yHead);
      c.fillStyle="#f6f1e4";c.strokeStyle="#16181d";c.lineWidth=4;
      c.beginPath();c.moveTo(cx-fw0*0.36,yCanopy-8);c.lineTo(cx-fw0*0.36,yHead+48);
      c.lineTo(cx,yHead+8);c.lineTo(cx+fw0*0.36,yHead+48);c.lineTo(cx+fw0*0.36,yCanopy-8);c.closePath();c.fill();c.stroke();
      for(const s of [-1,1]){
        c.fillStyle="#f2ead6";c.fillRect(cx+s*fw0*0.36-12,yHead+72,24,yCanopy-yHead-82);c.strokeRect(cx+s*fw0*0.36-12,yHead+72,24,yCanopy-yHead-82);
      }
      c.fillStyle="#3a68b8";c.beginPath();c.arc(cx,yHead+96,20,Math.PI,0);c.lineTo(cx+20,yCanopy-14);c.lineTo(cx-20,yCanopy-14);c.closePath();c.fill();c.stroke();
      c.fillStyle="#e8b82e";c.fillRect(fx0,yMid-18,fw0,22);c.strokeStyle="#181410";c.lineWidth=3.5;c.strokeRect(fx0,yMid-18,fw0,22);
      glassMottle(c,fx0,yHead,fw0,yMid-yHead,700+variant,0.12);
    });
    tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;tex.anisotropy=8;
    return tex;
  }

  function paintInteriorApseCenter(){
    // High-res 768x2048 backlit Sacred Heart of Jesus Apse Center Lancet (exact 13.jpg!)
    const tex=hk.canvas(768,2048,(c,w,h)=>{
      c.fillStyle="#14161a";c.fillRect(0,0,w,h);
      const bw=96;
      drawPearlBorder(c,0,152,h,bw,44,71);
      drawPearlBorder(c,w-bw,152,h,bw,44,72);
      const fx=bw,fw=w-2*bw,cx=w/2;

      const rubG=c.createRadialGradient(cx,h*0.14,40,cx,h*0.14,fw*0.7);
      rubG.addColorStop(0,"#e62030");rubG.addColorStop(1,"#8c0c18");
      c.fillStyle=rubG;c.fillRect(fx,0,fw,h*0.29);
      const gCan=c.createLinearGradient(fx,0,fx+fw,h*0.28);
      gCan.addColorStop(0,"#c68a14");gCan.addColorStop(0.5,"#fce26c");gCan.addColorStop(1,"#b47a10");
      c.fillStyle=gCan;c.strokeStyle="#161412";c.lineWidth=5;
      c.beginPath();c.moveTo(fx+20,h*0.28);c.lineTo(cx,h*0.02);c.lineTo(fx+fw-20,h*0.28);c.closePath();c.fill();c.stroke();
      for(const s of [-1,1]){
        c.fillRect(cx+s*fw*0.36-18,h*0.09,36,h*0.19);c.strokeRect(cx+s*fw*0.36-18,h*0.09,36,h*0.19);
        c.beginPath();c.moveTo(cx+s*fw*0.36-22,h*0.09);c.lineTo(cx+s*fw*0.36,h*0.04);c.lineTo(cx+s*fw*0.36+22,h*0.09);c.closePath();c.fill();c.stroke();
      }
      c.fillStyle="#faf4e4";
      c.beginPath();c.moveTo(fx+64,h*0.28);c.lineTo(cx,h*0.15);c.lineTo(fx+fw-64,h*0.28);c.closePath();c.fill();c.stroke();
      c.fillStyle="#cc1828";c.beginPath();c.arc(cx,h*0.245,42,0,Math.PI*2);c.fill();c.stroke();
      c.fillStyle="#f6c838";c.beginPath();c.arc(cx,h*0.245,16,0,Math.PI*2);c.fill();c.stroke();

      const sky=c.createLinearGradient(0,h*0.29,0,h*0.84);
      sky.addColorStop(0,"#98e2f8");sky.addColorStop(0.45,"#58b8dc");sky.addColorStop(1,"#30789c");
      c.fillStyle=sky;c.fillRect(fx,h*0.29,fw,h*0.55);
      c.strokeStyle="rgba(225,248,255,0.28)";c.lineWidth=3;
      for(let dy=h*0.32;dy<h*0.82;dy+=64){
        for(let dx=fx+42;dx<fx+fw-20;dx+=64){c.beginPath();c.arc(dx,dy,22,0,Math.PI*2);c.stroke();}
      }
      c.strokeStyle="#eab426";c.lineWidth=22;
      c.beginPath();c.arc(cx,h*0.385,fw*0.40,Math.PI,0);c.stroke();
      c.strokeStyle="#181614";c.lineWidth=5;c.stroke();
      for(const s of [-1,1]){
        c.fillStyle=gCan;c.fillRect(cx+s*fw*0.42-14,h*0.29,28,h*0.14);c.strokeRect(cx+s*fw*0.42-14,h*0.29,28,h*0.14);
      }

      const hy=h*0.402;
      const haloG=c.createRadialGradient(cx,hy,24,cx,hy,94);
      haloG.addColorStop(0,"#fff6b0");haloG.addColorStop(0.75,"#f0b624");haloG.addColorStop(1,"#b47a10");
      c.fillStyle=haloG;c.beginPath();c.arc(cx,hy,94,0,Math.PI*2);c.fill();
      c.strokeStyle="#181410";c.lineWidth=5;c.stroke();
      c.strokeStyle="#c82028";c.lineWidth=14;
      c.beginPath();c.moveTo(cx,hy-92);c.lineTo(cx,hy-40);c.moveTo(cx-92,hy);c.lineTo(cx-40,hy);c.moveTo(cx+40,hy);c.lineTo(cx+92,hy);c.stroke();
      c.strokeStyle="#fff8d8";c.lineWidth=3;c.setLineDash([6,8]);
      c.beginPath();c.arc(cx,hy,84,0,Math.PI*2);c.stroke();c.setLineDash([]);

      drawSaintFace(c,cx,hy+4,48,62,{hairCol:"#5c341a",beardCol:"#522e16",longHair:true});

      const tunG=c.createLinearGradient(cx-180,h*0.46,cx+180,h*0.80);
      tunG.addColorStop(0,"#e82432");tunG.addColorStop(0.5,"#b81420");tunG.addColorStop(1,"#680810");
      c.fillStyle=tunG;c.strokeStyle="#181212";c.lineWidth=5;
      c.beginPath();
      c.moveTo(cx-120,h*0.455);c.quadraticCurveTo(cx-195,h*0.48,cx-190,h*0.56);
      c.quadraticCurveTo(cx-160,h*0.60,cx-125,h*0.60);
      c.lineTo(cx-120,h*0.82);c.lineTo(cx+120,h*0.82);
      c.lineTo(cx+125,h*0.60);c.quadraticCurveTo(cx+165,h*0.60,cx+190,h*0.56);
      c.quadraticCurveTo(cx+195,h*0.48,cx+120,h*0.455);
      c.closePath();c.fill();c.stroke();
      c.strokeStyle="#5c0810";c.lineWidth=5;
      c.beginPath();c.moveTo(cx-155,h*0.49);c.quadraticCurveTo(cx-135,h*0.53,cx-100,h*0.55);
      c.moveTo(cx+155,h*0.49);c.quadraticCurveTo(cx+135,h*0.53,cx+100,h*0.55);c.stroke();

      const manG=c.createLinearGradient(cx-150,h*0.48,cx+165,h*0.82);
      manG.addColorStop(0,"#2a5ef0");manG.addColorStop(0.35,"#1234b8");manG.addColorStop(0.75,"#081b6e");manG.addColorStop(1,"#1c48d4");
      c.fillStyle=manG;
      c.beginPath();
      c.moveTo(cx+138,h*0.465);
      c.quadraticCurveTo(cx+60,h*0.49,cx-148,h*0.58);
      c.quadraticCurveTo(cx-162,h*0.68,cx-132,h*0.825);
      c.lineTo(cx+126,h*0.825);
      c.quadraticCurveTo(cx+178,h*0.68,cx+166,h*0.54);
      c.closePath();c.fill();
      c.strokeStyle="#f2c43a";c.lineWidth=11;c.stroke();
      c.strokeStyle="#181414";c.lineWidth=3.5;c.stroke();
      c.strokeStyle="#4478ff";c.lineWidth=8;c.lineCap="round";
      c.beginPath();
      c.moveTo(cx+100,h*0.52);c.quadraticCurveTo(cx+10,h*0.58,cx-98,h*0.66);
      c.moveTo(cx+115,h*0.60);c.quadraticCurveTo(cx+30,h*0.68,cx-86,h*0.77);
      c.moveTo(cx+110,h*0.69);c.quadraticCurveTo(cx+46,h*0.75,cx-18,h*0.81);
      c.stroke();
      c.strokeStyle="#040d3a";c.lineWidth=9;
      c.beginPath();
      c.moveTo(cx+118,h*0.55);c.quadraticCurveTo(cx+26,h*0.62,cx-88,h*0.71);
      c.moveTo(cx+126,h*0.64);c.quadraticCurveTo(cx+44,h*0.72,cx-58,h*0.80);
      c.stroke();

      const sy=h*0.508;
      const glow=c.createRadialGradient(cx,sy,10,cx,sy,96);
      glow.addColorStop(0,"#ffffe4");glow.addColorStop(0.5,"#fce076");glow.addColorStop(1,"rgba(248,210,98,0)");
      c.fillStyle=glow;c.beginPath();c.arc(cx,sy,96,0,Math.PI*2);c.fill();
      c.strokeStyle="#fff6be";c.lineWidth=3;
      for(let k=0;k<16;k++){
        const a=k*Math.PI/8;
        c.beginPath();c.moveTo(cx+Math.cos(a)*42,sy+Math.sin(a)*42);c.lineTo(cx+Math.cos(a)*86,sy+Math.sin(a)*86);c.stroke();
      }
      c.fillStyle="#e21c26";c.strokeStyle="#181212";c.lineWidth=4;
      c.beginPath();c.moveTo(cx,sy+36);
      c.bezierCurveTo(cx-46,sy+8,cx-42,sy-34,cx,sy-16);
      c.bezierCurveTo(cx+42,sy-34,cx+46,sy+8,cx,sy+36);c.closePath();c.fill();c.stroke();
      c.strokeStyle="#4a2c12";c.lineWidth=4;c.beginPath();c.moveTo(cx-34,sy+2);c.quadraticCurveTo(cx,sy+14,cx+34,sy-4);c.stroke();
      c.strokeStyle="#fce060";c.lineWidth=6;c.beginPath();c.moveTo(cx,sy-20);c.lineTo(cx,sy-50);c.moveTo(cx-14,sy-38);c.lineTo(cx+14,sy-38);c.stroke();
      c.fillStyle="#f4cca4";c.strokeStyle="#422818";c.lineWidth=3;
      for(const s of [-1,1]){
        c.beginPath();c.ellipse(cx+s*80,sy+18,44,18,s*(-0.18),0,Math.PI*2);c.fill();c.stroke();
        c.beginPath();c.moveTo(cx+s*50,sy+14);c.lineTo(cx+s*34,sy+12);c.moveTo(cx+s*50,sy+22);c.lineTo(cx+s*36,sy+21);c.stroke();
      }

      c.fillStyle="#b81a28";c.fillRect(fx,h*0.84,fw,h*0.16);
      c.fillStyle=gCan;c.strokeStyle="#161412";c.lineWidth=5;
      for(let k=0;k<3;k++){
        const ax=fx+32+k*((fw-64)/3),aw=(fw-64)/3-14;
        c.beginPath();c.arc(ax+aw/2,h*0.91,aw*0.42,Math.PI,0);c.lineTo(ax+aw*0.92,h*0.98);c.lineTo(ax+aw*0.08,h*0.98);c.closePath();c.fill();c.stroke();
        c.fillStyle="#182a54";c.beginPath();c.arc(ax+aw/2,h*0.92,aw*0.26,Math.PI,0);c.lineTo(ax+aw*0.76,h*0.98);c.lineTo(ax+aw*0.24,h*0.98);c.closePath();c.fill();
        c.fillStyle=gCan;
      }
      c.fillStyle="#14161a";for(let i=1;i<6;i++)c.fillRect(0,h*i/6-5,w,10);
      glassMottle(c,fx,0,fw,h,813,0.12);
    });
    tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;tex.anisotropy=8;
    return tex;
  }

  function paintInteriorApseSide(){
    // High-res 512x1536 backlit Apse Flanking Medallion Lancets with rich botanical acanthus scrolls (exact 14.jpg!)
    const tex=hk.canvas(512,1536,(c,w,h)=>{
      c.fillStyle="#14161a";c.fillRect(0,0,w,h);
      const bw=62;
      drawPearlBorder(c,0,88,h,bw,34,81);
      drawPearlBorder(c,w-bw,88,h,bw,34,82);
      const fx=bw,fw=w-2*bw,cx=w/2;
      c.fillStyle="#eef2f4";c.fillRect(fx,0,fw,h);
      c.strokeStyle="rgba(36,42,48,0.52)";c.lineWidth=2.5;
      for(let y=28;y<h;y+=44){
        for(const dx of [26,fw-26]){
          c.beginPath();c.arc(fx+dx,y,16,0,Math.PI*2);c.stroke();
          c.beginPath();c.arc(fx+dx+(dx<fw/2?16:-16),y+18,10,0,Math.PI*2);c.stroke();
        }
      }
      const nMed=5,mh=h/nMed;
      for(let i=0;i<nMed;i++){
        const cy=(i+0.5)*mh,r=Math.min(fw*0.47,mh*0.45);
        const isCyan=i%2===1;
        c.fillStyle=isCyan?"#1eb6dc":"#824874";
        c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.fill();
        c.strokeStyle="#14161a";c.lineWidth=5;c.stroke();
        c.fillStyle="#f4f0dc";c.beginPath();c.arc(cx,cy,r*0.84,0,Math.PI*2);c.fill();c.stroke();
        for(let k=0;k<8;k++){
          const a=k*Math.PI/4;
          c.fillStyle=k%2?"#e4bc38":"#a6b4bc";
          c.beginPath();c.ellipse(cx+Math.cos(a)*r*0.54,cy+Math.sin(a)*r*0.54,r*0.15,r*0.27,a,0,Math.PI*2);c.fill();
          c.strokeStyle="#26282c";c.lineWidth=2.5;c.stroke();
          c.strokeStyle="#fff8d6";c.lineWidth=1.5;
          c.beginPath();c.moveTo(cx+Math.cos(a)*r*0.36,cy+Math.sin(a)*r*0.36);c.lineTo(cx+Math.cos(a)*r*0.72,cy+Math.sin(a)*r*0.72);c.stroke();
        }
        c.fillStyle=isCyan?"#dc2030":"#2464dc";
        c.beginPath();c.moveTo(cx,cy-r*0.36);c.lineTo(cx+r*0.36,cy);c.lineTo(cx,cy+r*0.36);c.lineTo(cx-r*0.36,cy);c.closePath();c.fill();
        c.strokeStyle="#14161a";c.lineWidth=3.5;c.stroke();
        c.fillStyle=isCyan?"#f8f4ec":"#e02432";c.beginPath();c.arc(cx,cy,r*0.15,0,Math.PI*2);c.fill();c.stroke();
        for(const s of [-1,1]){
          c.fillStyle=isCyan?"#2464dc":"#dc2030";
          c.beginPath();c.arc(cx+s*r*0.95,cy,r*0.13,0,Math.PI*2);c.fill();c.stroke();
        }
      }
      c.fillStyle="#121418";for(let i=1;i<nMed;i++)c.fillRect(0,mh*i-4,w,8);
      glassMottle(c,fx,0,fw,h,814,0.10);
    });
    tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;tex.anisotropy=8;
    return tex;
  }

  // Exterior low-saturation semi-translucent pale silver-grey leaded stained glass (exact 32.jpg, 33.jpg, 38.jpg!)
  function paintExteriorLeadedGlass(isNave){
    const tex=hk.canvas(512,1024,(c,w,h)=>{
      // Translucent pale silver-grey exterior glass field (NOT opaque cartoon paint blocks!)
      const g=c.createLinearGradient(0,0,0,h);
      g.addColorStop(0,"#8d98a0");g.addColorStop(0.5,"#9ba6ad");g.addColorStop(1,"#838e96");
      c.fillStyle=g;c.fillRect(0,0,w,h);
      if(isNave){
        const toX=u=>((u+1.18)/2.36)*w,toY=yl=>h*(1-(yl-0.14)/3.90);
        // Warm cream stone tracery surround in upper Gothic arch head matching M0103 16!
        c.fillStyle="#e4dcc8";c.fillRect(0,0,w,toY(2.58));
        // Muted dark-slate quatrefoil openings & whisper-faint tinted glass inside stone quatrefoils
        for(const [qu,qy,qr,tint] of [[0,3.50,0.31,"#6a7a88"],[-0.54,3.00,0.25,"#787478"],[0.54,3.00,0.25,"#787478"]]){
          c.fillStyle=tint;c.beginPath();c.arc(toX(qu),toY(qy),qr/2.36*w,0,Math.PI*2);c.fill();
          c.strokeStyle="#e4dcc8";c.lineWidth=10;c.stroke();
          // Delicate white interior cusp foil lines inside each quatrefoil (M0103 16!)
          c.strokeStyle="#dcd4c0";c.lineWidth=4;
          for(let k=0;k<4;k++){
            const a=k*Math.PI/2,rr=qr/2.36*w*0.44;
            c.beginPath();c.arc(toX(qu)+Math.cos(a)*rr,toY(qy)+Math.sin(a)*rr,rr*0.72,0,Math.PI*2);c.stroke();
          }
        }
        // Subtle translucent diamond-lead quarry lattice across the 3 lower lancets (M0103 16!)
        c.strokeStyle="rgba(220,224,226,0.48)";c.lineWidth=2.4;
        for(let y=toY(2.56);y<h+120;y+=54){
          for(const [u0,u1] of [[-1.14,-0.40],[-0.37,0.37],[0.40,1.14]]){
            const x0=toX(u0),x1=toX(u1);
            c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y+64);c.moveTo(x1,y);c.lineTo(x0,y+64);c.stroke();
          }
        }
        // Whisper-faint ghost silhouette of central saint + gothic arch leadlines seen from outside (32.jpg!)
        c.fillStyle="rgba(110,120,128,0.42)";
        c.beginPath();c.ellipse(toX(0),toY(1.65),w*0.075,h*0.14,0,0,Math.PI*2);c.fill();
        c.strokeStyle="rgba(235,232,222,0.65)";c.lineWidth=3;
        c.beginPath();c.arc(toX(0),toY(1.92),w*0.055,0,Math.PI*2);c.stroke();
      }else{
        // Apse lancet exterior: pale silver-grey translucent glass with delicate lead medallions & quarry lattice
        c.strokeStyle="rgba(218,224,228,0.55)";c.lineWidth=3;
        for(let i=0;i<5;i++){
          const cy=(i+0.5)*h/5;
          c.beginPath();c.arc(w/2,cy,w*0.30,0,Math.PI*2);c.stroke();
          c.beginPath();c.moveTo(w*0.18,cy-h/10);c.lineTo(w*0.82,cy+h/10);c.moveTo(w*0.82,cy-h/10);c.lineTo(w*0.18,cy+h/10);c.stroke();
        }
      }
      // Subtle exterior dark lead horizontal saddle bars
      c.fillStyle="rgba(52,58,64,0.62)";
      for(let y=h*0.28;y<h;y+=h*0.115)c.fillRect(0,y,w,3);
    });
    tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;tex.anisotropy=8;
    return tex;
  }

  function makeExteriorStainedMat(extTex,nightTex,key){
    const m=new T.MeshStandardMaterial({
      color:0xffffff,map:extTex,emissive:0xffffff,emissiveMap:nightTex,emissiveIntensity:0.0,
      roughness:0.22,metalness:0.06,side:T.FrontSide
    });
    shade(m,"ext-stained-"+key,`
      vec3 n=btN,ray=hsRay();
      float fres=pow(1.-abs(dot(n,ray)),3.);
      vec3 env=btWoodlandSky(reflect(ray,n));
      // By day: low-saturation translucent pale silver-grey leaded glass with crisp natural reflection (32, 33, 38!)
      // By night: warm luminous stained glass glowing softly outward!
      float sheen=(.16+.34*fres)*(1.-.85*btNight)*hkStrength;
      outgoingLight=mix(outgoingLight,env,sheen);
    `);
    return m;
  }

  function makeInteriorStainedMat(intTex,key){
    const m=new T.MeshStandardMaterial({
      color:0xffffff,map:intTex,emissive:0xffffff,emissiveMap:intTex,emissiveIntensity:0.78,
      roughness:0.30,metalness:0.04,side:T.FrontSide
    });
    return m;
  }

  const intNaveTex=[paintInteriorNave(0),paintInteriorNave(1),paintInteriorNave(2)];
  const intApseCTex=paintInteriorApseCenter();
  const intApseSTex=paintInteriorApseSide();
  const extNaveTex=paintExteriorLeadedGlass(true);
  const extApseTex=paintExteriorLeadedGlass(false);

  const stainedMats={
    extNave:intNaveTex.map((nt,i)=>makeExteriorStainedMat(extNaveTex,nt,"nave"+i)),
    extApseCenter:makeExteriorStainedMat(extApseTex,intApseCTex,"apse-c"),
    extApseSide:makeExteriorStainedMat(extApseTex,intApseSTex,"apse-s"),
    intNave:intNaveTex.map((it,i)=>makeInteriorStainedMat(it,"in-nave"+i)),
    intApseCenter:makeInteriorStainedMat(intApseCTex,"in-apse-c"),
    intApseSide:makeInteriorStainedMat(intApseSTex,"in-apse-s"),
  };

  // Pale translucent silver-grey leaded glass with crisp white tracery for Chapel Clerestory windows (32.jpg — NO blue border!)
  const clTex=hk.canvas(256,256,(c,w,h)=>{
    c.fillStyle="#9da8b0";c.fillRect(0,0,w,h);
    c.strokeStyle="rgba(232,236,238,0.62)";c.lineWidth=2.5;
    for(let i=-h;i<w+h;i+=26){
      c.beginPath();c.moveTo(i,0);c.lineTo(i+h,h);c.moveTo(i+h,0);c.lineTo(i,h);c.stroke();
    }
    // Delicate white gothic inner tracery ring (exact 32.jpg clerestory!)
    c.strokeStyle="#ece6d8";c.lineWidth=10;
    c.beginPath();c.arc(w/2,h*0.44,w*0.26,0,Math.PI*2);c.stroke();
    c.beginPath();c.moveTo(w/2,h*0.44);c.lineTo(w/2,h);c.moveTo(0,h*0.66);c.lineTo(w,h*0.66);c.stroke();
  });
  clTex.colorSpace=T.SRGBColorSpace;
  const clerestoryGlass=makeExteriorStainedMat(clTex,clTex,"clerestory");

  // Sync fallback ctx.stainedGlass
  ctx.stainedGlass.color.setHex(0xffffff);
  ctx.stainedGlass.map=extNaveTex;
  ctx.stainedGlass.emissive.setHex(0xffffff);
  ctx.stainedGlass.emissiveMap=intNaveTex[0];
  ctx.stainedGlass.emissiveIntensity=0.0;
  ctx.stainedGlass.needsUpdate=true;

  return {
    street,
    stainedMats,
    clerestoryGlass,
    HOLD,
    LAMPS,
    shade,
    setNight(on){
      night.value=on?1:0;
      const extEi=on?1.35:0.0;
      for(const sm of [...stainedMats.extNave,stainedMats.extApseCenter,stainedMats.extApseSide,clerestoryGlass]){
        sm.emissiveIntensity=extEi;
      }
      const intEi=on?1.45:0.78;
      for(const sm of [...stainedMats.intNave,stainedMats.intApseCenter,stainedMats.intApseSide]){
        sm.emissiveIntensity=intEi;
      }
      ctx.stainedGlass.emissiveIntensity=extEi;
    }
  };
};
