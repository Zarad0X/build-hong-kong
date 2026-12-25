// PMQ Close Materials (Round 2 Overhaul):
// - Crisp natural weathered heritage white stucco (no muddy yellow-green streaks!)
// - Realistic irregular coursed rough grey-brown 1889 granite rubble masonry (no cartoon Voronoi!)
// - Flush dark reflective Qube structural glazing + clearly visible segmented canopy glass + dark wing glass
// - Polished terrazzo corridor floor with stainless tactile guide strips, powdery warm-grey granite pavers
// - Muted Hollywood Garden lawn, desaturated driftwood Plateau deck, rich studio interiors & 5-layer night lighting
window.pmqMaterials=L=>{
  const {kit,S,T,hk,atlas}=L;
  const street=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":"viewer"});
  const night={value:0};
  const m=L.m={};
  const yc=S.Y_COURT.toFixed(2),ys=S.Y_STAUNTON.toFixed(2),yg=S.Y_GARDEN.toFixed(2);
  const yGTop=(S.Y_COURT+3.80).toFixed(2),yQBot=S.Y_QUBE_BOT.toFixed(2);

  const DECL=street.STREET+`
    uniform float pmqNight;
    vec3 pmqNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define pmqN pmqNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 pmqFace(vec3 p,vec3 n){return abs(n.y)>.68?p.xz:abs(n.x)>abs(n.z)?vec2(-sign(n.x)*p.z,p.y):vec2(sign(n.z)*p.x,p.y);}
    float pmqFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    // Distance inside open verandah corridors, outer balconies, or Qube undercroft (metres; <0 in open sun)
    float pmqIn(vec3 p){
      float d=-1.;
      if(p.z>-31.1&&p.z<27.3&&p.y>${(S.Y_COURT-.1).toFixed(2)}&&p.y<${(S.Y_COURT+23.2).toFixed(2)}){
        if(p.x<-18.02&&p.x>-20.55) d=max(d,min((-18.04)-p.x,p.x-(-20.6)));
        if(p.x>0.56&&p.x<3.10) d=max(d,min(p.x-0.58,3.15-p.x));
        if(p.x<-32.0&&p.x>-33.68&&p.y>${yGTop}) d=max(d,min(p.x-(-33.65),(-31.95)-p.x));
        if(p.x>14.55&&p.x<16.22&&p.y>${yGTop}&&p.y<${(S.Y_COURT+20.0).toFixed(2)}) d=max(d,min(16.19-p.x,p.x-14.5));
      }
      if(p.y>${(S.Y_COURT-.1).toFixed(2)}&&p.y<${(S.Y_QUBE_BOT+.1).toFixed(2)}&&p.x>-18.1&&p.x<0.65&&p.z>-31.6&&p.z<-3.8){
        d=max(d,min(min(p.z-(-31.55),(-3.83)-p.z),4.5));
      }
      if(p.y>${yg}&&p.y<${(S.Y_GARDEN+7.3).toFixed(2)}&&p.x>28.5&&p.x<34.2&&p.z>8.8&&p.z<21.0){
        d=max(d,min(34.0-p.x,3.0));
      }
      return d;
    }
    float pmqInside(){return smoothstep(-1.2,1.6,pmqIn((hkLocal*vec4(cameraPosition,1.)).xyz));}
    float pmqDay(vec3 p,vec3 n){
      float d=pmqIn(p);
      if(d<-.15) return 1.;
      float in1=pmqInside();
      float shade1=mix(mix(.85,.42,smoothstep(0.,2.1,d)),mix(.94,.68,smoothstep(0.,2.2,d)),in1);
      if(p.y<${(S.Y_QUBE_BOT+.1).toFixed(2)}&&p.x>-18.0&&p.x<0.6&&p.z>-31.5&&p.z<-3.8){
        float uc=mix(mix(.80,.52,smoothstep(0.,5.5,d)),mix(.94,.76,smoothstep(0.,6.,d)),in1);
        shade1=min(shade1,uc);
      }
      return mix(1.,shade1,smoothstep(-.15,.45,d));
    }
    vec3 pmqNightGlow(vec3 p,vec3 n){
      vec3 g=vec3(0.);
      bool inStCorr=p.x<-18.22&&p.x>-20.55&&p.z>-31.0&&p.z<27.2&&p.y>${yGTop}&&p.y<${(S.Y_COURT+23.2).toFixed(2)};
      bool inHlCorr=p.x>0.76&&p.x<3.05&&p.z>-31.0&&p.z<27.2&&p.y>${yGTop}&&p.y<${(S.Y_COURT+20.0).toFixed(2)};
      if(inStCorr||inHlCorr){
        float fl=floor((p.y-${yGTop})/3.2),fy=fract((p.y-${yGTop})/3.2);
        float bay=floor((p.z+31.0)/8.314),bz=fract((p.z+31.0)/8.314);
        float h=hsHash(vec2(bay*2.+step(.5,bz),fl+(inStCorr?1.:13.)));
        float openBay=smoothstep(.26,.38,bz)*(1.-smoothstep(.92,1.,bz));
        float soffit=smoothstep(.45,.95,-n.y)*smoothstep(.58,.98,fy);
        float wallWash=(1.-abs(n.y))*smoothstep(.12,.95,fy);
        float flScale=(fl>=4.)?.24:1.0;
        g+=vec3(.96,.94,.86)*(.62*soffit+.24*wallWash)*(.55+.45*openBay)*flScale;
        if(h>.34&&fl<5.){
          vec3 tint=h>.66?vec3(1.0,.80,.48):vec3(.95,.93,.86);
          g+=tint*(.58*wallWash+.36*soffit)*(.55+.45*h);
        }
      }
      if(p.y>=${(S.Y_COURT-.15).toFixed(2)}&&p.y<${(S.Y_COURT+3.85).toFixed(2)}&&p.z>-31.2&&p.z<29.0&&p.x>-20.6&&p.x<3.1){
        float nearSt=exp(-max(p.x-(-18.04),0.)*.26)*step(-20.6,p.x);
        float nearHl=exp(-max(0.58-p.x,0.)*.26)*step(p.x,3.1);
        float edge=max(nearSt,nearHl);
        float pulse=.68+.32*sin(p.z*.72);
        g+=vec3(1.0,.78,.42)*edge*(.85*pulse)*(n.y>.5?.78:1.1);
      }
      if(p.y>=${(S.Y_COURT-.15).toFixed(2)}&&p.y<${(S.Y_QUBE_BOT+.1).toFixed(2)}&&p.x>-18.0&&p.x<0.6&&p.z>-31.5&&p.z<-3.8){
        float c=smoothstep(-31.6,-29.,p.z)*(1.-smoothstep(-6.,-3.7,p.z));
        g+=vec3(.96,.82,.58)*c*(n.y<-.5?.48:n.y>.5?.38:.24);
      }
      if(p.x>28.5&&p.x<34.2&&p.z>8.8&&p.z<21.0&&p.y>${yg}&&p.y<${(S.Y_GARDEN+7.3).toFixed(2)}){
        g+=vec3(1.0,.74,.38)*(.68*(1.-.35*abs(n.y)));
      }
      if(n.y>.5&&p.y>${(S.Y_COURT-.2).toFixed(2)}&&p.y<${(S.Y_COURT+.2).toFixed(2)}&&p.x>-18.2&&p.x<0.8&&p.z>-3.8&&p.z<35.5){
        float dSide=min(abs(p.x-(-17.4)),abs(p.x-0.0));
        float dSky=length((p.xz-vec2(-6.2,1.2))*vec2(.16,.45));
        g+=vec3(.96,.78,.48)*(exp(-dSide*.34)*.42+exp(-dSky*dSky*1.1)*.46);
      }
      if(abs(n.x)>.7&&abs(p.y-${(S.Y_COURT+7.1).toFixed(2)})<1.8&&(abs(p.x-(-18.04))<.35||abs(p.x-0.58)<.35)){
        float zMod=abs(fract((p.z+31.0)/16.628+.25)-.5)*16.628;
        g+=vec3(.92,.95,1.0)*exp(-zMod*zMod*.14)*exp(-(p.y-${(S.Y_COURT+7.1).toFixed(2)})*(p.y-${(S.Y_COURT+7.1).toFixed(2)})*.45)*.38;
      }
      return g;
    }`;

  const uniforms=()=>({...street.uniforms(),pmqNight:night});
  const HOLD="float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.80);";
  const NIGHT="if(pmqNight>.5)outgoingLight+=diffuseColor.rgb*(pmqNightGlow(hkPos,n)+vec3(.014,.018,.026));";
  const shade=(x,key,body,extra="",more={})=>hk.shader(x,"pmq-"+key,body,{...uniforms(),...more},DECL+extra);
  const std=(color,roughness=.86,metalness=.02,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});

  // ---- 1. CRISP NATURAL WEATHERED HERITAGE WHITE STUCCO (12.jpg, 22.jpg, 34.jpg, 43.jpg — fresh white with subtle fine plaster grain & delicate rain patina, ZERO muddy yellow-green streaks!)
  const PLASTER=`
    vec3 n=pmqN;vec2 q=pmqFace(hkPos,n);float fw=pmqFine(q),near=1.-smoothstep(.004,.026,fw);
    float y=hkPos.y;
    float m1=hsValue(q*.22+3.1),m2=hsValue(q*1.15+7.7),grain=hsValue(q*46.)*.6+hsHash(floor(q*150.))*.4;
    vec3 tone=vec3(.955+.065*(m1-.5)+.042*(m2-.5)+near*.072*(grain-.5));
    // Subtle natural cool-warm repaint variation without yellowing
    tone*=mix(vec3(.985,.988,.990),vec3(1.012,1.008,.996),hsValue(q*.11+11.));
    if(abs(n.y)<.65){
      // Delicate non-repetitive drip weathering right beneath roof parapets & window eyebrows
      float c1=hsValue(vec2(q.x*3.4,y*.08+2.1)),c2=hsValue(vec2(q.x*.75,9.3)),c3=hsValue(vec2(q.x*11.,y*.35));
      float streak=smoothstep(.56,.88,c1*.45+c2*.30+c3*.25);
      float modFl=fract((y-${yGTop})/3.20);
      float dropFromCoping=(1.-modFl)*3.20;
      float underLedge=step(${yc},y)*step(y,30.5)*(1.-smoothstep(.0,.22+.65*c2,dropFromCoping));
      tone=mix(tone,tone*vec3(.86,.86,.84),clamp(streak*(.34*underLedge)+.08*exp(-dropFromCoping*10.),0.,.38));
      // Subtle plaster expansion/control joints (fine crisp architectural lines, not heavy dark grids)
      float hSeam=abs(fract((y-${yc})/3.20)-.5)*3.20;
      float vSeam=abs(fract((q.x+31.0)/8.314)-.5)*8.314;
      float seam=max(1.-smoothstep(.005,.014+fw,hSeam),1.-smoothstep(.005,.014+fw,vSeam)*.70);
      tone*=1.-.13*seam*min(1.,.025/fw+.10);
      // Light ground splashback right along wall base
      float footD=min(min(abs(y-${yc}),abs(y-${ys})),abs(y-${yg}));
      tone*=1.-.14*exp(-footD*3.2)*(.5+.5*c1)*step(${(S.Y_GARDEN-.05).toFixed(2)},y);
    }else if(n.y>.65){
      tone*=vec3(.88,.88,.86)*(.90+.18*m2);
    }else{
      tone*=vec3(.97,.96,.94)*(.94+.10*m2);
    }
    ${HOLD}outgoingLight*=tone*pmqDay(hkPos,n);${NIGHT}`;
  shade(m.plaster=std(0xe1dfd9,.88,.02),"plaster",PLASTER);
  shade(m.plasterShade=std(0xcfcdc6,.90,.02),"plaster-shade",PLASTER);

  // ---- 2. SIGNATURE 1951 DEEP TEAL-GREEN PAINTED STEEL & COPING TRIM
  shade(m.teal=std(0x20524c,.46,.16),"teal",`
    vec3 n=pmqN,ray=hsRay();vec2 q=pmqFace(hkPos,n);float fw=pmqFine(q),near=1.-smoothstep(.004,.02,fw);
    float a=hsValue(q*1.6+4.),b=hsValue(vec2(q.x*9.,q.y*.7));
    vec3 tone=vec3(.92+.14*a+near*.07*(hsValue(q*55.)-.5));
    if(n.y>.65) tone=mix(tone,vec3(1.14,1.16,1.12),.26*smoothstep(.4,.85,a));
    else tone=mix(tone,tone*vec3(1.20,1.18,1.14),smoothstep(.74,.92,b)*.22);
    ${HOLD}outgoingLight*=tone*pmqDay(hkPos,n);
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.18)*(.04+.16*pow(1.-abs(dot(n,ray)),3.))*hkStrength*(1.-.85*pmqNight);
    ${NIGHT}`);
  shade(m.tealBright=std(0x2c6e68,.42,.18),"teal-bright",`
    vec3 n=pmqN,ray=hsRay();vec2 q=pmqFace(hkPos,n);
    outgoingLight*=.92+.14*hsValue(q*2.2);
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.14)*(.05+.22*pow(1.-abs(dot(n,ray)),3.))*hkStrength*(1.-.85*pmqNight);
    ${NIGHT}`);

  // ---- 3. REALISTIC 1889 CENTRAL SCHOOL ROUGH GREY-BROWN GRANITE RUBBLE MASONRY (15.jpg, 16.jpg, 22.jpg, 35.jpg — NO cartoon Voronoi black outlines!)
  // Irregular coursed/random rubble Hong Kong granite blocks with rough fractured rock faces, recessed pale-grey lime mortar, damp stains & crevices
  shade(m.rubbleWall=std(0x76726a,.95,.02),"rubble",`
    vec3 n=pmqN;vec2 q=pmqFace(hkPos,n);float fw=pmqFine(q),near=1.-smoothstep(.003,.022,fw);
    // Perturb coordinates organically so stone courses & block edges feel hand-dressed, irregular & fractured (15.jpg, tmp_2.jpg!)
    vec2 wq=q+vec2(hsValue(q*3.2+1.7)-.5,hsValue(q*3.6+8.3)-.5)*.085+vec2(hsValue(q*11.)-.5,hsValue(q*11.+4.)-.5)*.022;
    // Varying course heights (0.28..0.44 m)
    float rowF=wq.y/.34;
    float rowId=floor(rowF);
    float rowH=.28+.14*hsHash(vec2(rowId,3.7));
    float ry=fract(rowF);
    float colScale=.42+.24*hsHash(vec2(rowId,9.1));
    float colF=wq.x/colScale+hsHash(vec2(rowId,1.3))*1.7;
    float colId=floor(colF),rx=fract(colF);
    // Occasional tall jumper stone bridging two courses
    float jumper=step(.78,hsHash(vec2(colId,floor(rowId*.5)+5.)));
    vec2 bid=vec2(colId,jumper>.5?floor(rowId*.5)*2.:rowId);
    float h1=hsHash(bid+2.1),h2=hsHash(bid+17.3),h3=hsHash(bid+31.9);
    // Authentic HK weathered granite rubble palette: cool charcoal-grey, dusty slate-grey, warm ochre-granite & pale buff stones
    vec3 col=mix(vec3(.56,.56,.54),vec3(.96,.92,.84),h1);
    col=mix(col,vec3(.40,.41,.39),step(.64,h2)*.65);
    col=mix(col,vec3(.88,.76,.58),step(.78,h3)*.55);
    // Rough split-face rock relief shading (top edge catches sky light, bottom edge shadows softly!)
    float relief=hsValue(q*7.5+bid*3.1)*.55+hsValue(q*22.+bid)*.30+hsValue(q*62.)*.15;
    float bevel=mix(.84,1.10,smoothstep(.04,.22,ry))*mix(1.06,.86,smoothstep(.82,.98,ry));
    col*=bevel*(.76+.46*relief+near*.24*(hsHash(floor(q*165.))-.5));
    // Narrow irregular recessed dusty-grey mortar joints (NOT thick cartoon black lines!)
    float dX=min(rx,1.-rx)*colScale;
    float dY=(jumper>.5&&mod(rowId,2.)>.5)?9.:min(ry,1.-ry)*rowH;
    float joint=1.-smoothstep(.008,.024+fw,min(dX,dY));
    vec3 mortarCol=vec3(.46,.45,.41)*(.82+.32*hsValue(q*8.));
    col=mix(col,mortarCol,joint*min(1.,.032/fw+.18)*.78);
    // Subtle dark vertical rain stains & olive moss in damp crevices
    float rain=smoothstep(.48,.84,hsValue(vec2(q.x*1.6,q.y*.28+4.))*.6+hsValue(q*4.5)*.4);
    col=mix(col,col*vec3(.68,.70,.62),rain*.42);
    float moss=smoothstep(.62,.88,hsValue(q*2.2+13.))*(.4+.6*joint);
    col=mix(col,col*vec3(.62,.76,.48),moss*.45);
    ${HOLD}outgoingLight*=col*pmqDay(hkPos,n);${NIGHT}`);

  // ---- 4. DRESSED 1889 GRANITE PILLARS, COPING, STRINGERS & STEPS (17.jpg — coarse hand-chiseled granite, NO brick courses!)
  shade(m.granite=std(0x989288,.90,.02),"granite",`
    vec3 n=pmqN;vec2 q=pmqFace(hkPos,n);float fw=pmqFine(q),near=1.-smoothstep(.003,.020,fw);
    float a=hsValue(q*1.2+2.),b=hsValue(q*6.8+4.),c=hsValue(q*24.),sp=hsHash(floor(q*195.));
    // Authentic rough bush-hammered / hand-chiseled HK granite speckle (quartz, feldspar, mica flecks — zero brick grid!)
    vec3 tone=vec3(.88+.18*a+.12*(b-.5)+.08*(c-.5)+near*.26*(sp-.5));
    tone*=mix(vec3(.96,.95,.93),vec3(1.04,1.01,.96),hsValue(q*2.6));
    if(n.y>.65) tone=mix(tone,tone*vec3(.74,.74,.68),.38*smoothstep(.42,.82,a));
    else tone=mix(tone,tone*vec3(.72,.71,.66),.34*smoothstep(.54,.88,hsValue(vec2(q.x*3.2,q.y*.55))));
    ${HOLD}outgoingLight*=tone*pmqDay(hkPos,n);${NIGHT}`);

  // ---- 5. VERIFIED DUSTY-ROSE TERRACOTTA PORTAL PLASTER (32.jpg Feb 2025)
  shade(m.terracotta=std(0xa4786e,.89,.02),"terracotta",`
    vec3 n=pmqN;vec2 q=pmqFace(hkPos,n);float fw=pmqFine(q),near=1.-smoothstep(.004,.02,fw);
    float a=hsValue(q*.9+5.),b=hsValue(q*4.5),c=hsHash(floor(q*110.));
    vec3 tone=vec3(.90+.20*a+.10*(b-.5)+near*.16*(c-.5));
    float rain=smoothstep(.50,.84,hsValue(vec2(q.x*4.5,q.y*.4)));
    tone=mix(tone,tone*vec3(.74,.70,.66),rain*.36*step(abs(n.y),.65));
    ${HOLD}outgoingLight*=tone;${NIGHT}`);

  // ---- 6. EXPOSED-AGGREGATE / MOSAIC STEPPED PLANTER WALL (Staunton/Aberdeen corner 24.jpg & 38.jpg!)
  shade(m.pebbleWall=std(0x88897e,.90,.02),"pebble",`
    vec3 n=pmqN;vec2 q=pmqFace(hkPos,n);float fw=pmqFine(q),near=1.-smoothstep(.003,.02,fw);
    vec2 g=q/.042,id=floor(g),d=min(fract(g),1.-fract(g))*.042;
    float h=hsHash(id+2.),gr=hsValue(q*2.4);
    vec3 tone=vec3(.82+.22*gr+near*(.34*(h-.5)));
    tone*=mix(vec3(.90,.94,.86),vec3(1.06,1.02,.92),hsValue(q*1.3));
    float jt=1.-smoothstep(.002,.006+fw,min(d.x,d.y));
    tone*=1.-.35*jt*near;
    ${HOLD}outgoingLight*=tone;${NIGHT}`);

  // ---- 7. FAIR-FACED ARCHITECTURAL CONCRETE (Qube piers, undercroft & columns — 26.jpg, 29.jpg, NO horizontal stone-block seams!)
  shade(m.boardConc=std(0x8a8780,.88,.02),"boardconc",`
    vec3 n=pmqN;vec2 q=pmqFace(hkPos,n);float fw=pmqFine(q),near=1.-smoothstep(.003,.02,fw);
    float a=hsValue(q*.65+2.),b=hsValue(q*3.8),c=hsValue(q*18.);
    vec3 tone=vec3(.88+.18*a+.09*(b-.5)+.05*(c-.5)+near*.14*(hsHash(floor(q*140.))-.5));
    // Subtle large-panel formwork joints (1.2 m x 1.8 m) + fine tie-cone pinholes (26.jpg, 29.jpg!)
    vec2 pg=vec2(abs(fract(q.x/1.2)-.5)*1.2,abs(fract(q.y/1.8)-.5)*1.8);
    float seam=1.-smoothstep(.003,.009+fw,min(pg.x,pg.y));
    tone*=1.-.12*seam*step(abs(n.y),.6)*min(1.,.016/fw+.08);
    vec2 th=(fract(q/vec2(1.2,.9))-.5)*vec2(1.2,.9);
    tone*=1.-.28*(1.-smoothstep(.014,.024+fw,length(th)))*near*step(abs(n.y),.6);
    ${HOLD}outgoingLight*=tone*pmqDay(hkPos,n);
    if(n.y<-.6&&hkPos.y>${(S.Y_QUBE_BOT-.4).toFixed(2)}&&hkPos.y<${(S.Y_QUBE_BOT+.4).toFixed(2)}&&pmqNight<.5) outgoingLight+=diffuseColor.rgb*.24;
    ${NIGHT}`);

  // ---- 8. WEATHERED FLAT CONCRETE ROOFS (14.jpg aerial)
  shade(m.roofConc=std(0x76746c,.94,.02),"roofconc",`
    vec2 q=hkPos.xz;float fw=pmqFine(q),near=1.-smoothstep(.004,.025,fw);
    float a=hsValue(q*.22+1.),b=hsValue(q*1.1+6.);
    vec3 tone=vec3(.80+.26*a+.12*(b-.5)+near*.12*(hsHash(floor(q*65.))-.5));
    tone*=1.-.26*smoothstep(.54,.84,a*.6+b*.4);
    vec2 g=vec2(q.x/2.6,(q.y+31.0)/2.771),d=min(fract(g),1.-fract(g))*vec2(2.6,2.771);
    float j=1.-smoothstep(.010,.022+fw,min(d.x,d.y));
    tone*=1.-.40*j*min(1.,.035/fw+.15);
    ${HOLD}outgoingLight*=tone;if(pmqNight>.5)outgoingLight+=diffuseColor.rgb*.04;`);

  // ---- 9. COURTYARD TWO-TONE GRANITE PAVING (11.jpg, 26.jpg, 27.jpg, 29.jpg)
  shade(m.courtyardPave=std(0x9e9b93,.90,.01),"courtpave",`
    vec3 n=pmqN;vec2 q=hkPos.xz;float fw=pmqFine(q),near=1.-smoothstep(.003,.016,fw);
    bool carpet=q.x>-12.4&&q.x<-3.2&&q.y>6.8&&q.y<26.8;
    vec2 sz=carpet?vec2(.60,.60):vec2(.45,.30),g=q/sz;
    if(!carpet) g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),d=min(fract(g),1.-fract(g))*sz;
    float h=hsHash(id+3.7),m1=hsValue(q*.35+2.);
    vec3 tone=carpet?mix(vec3(1.04,1.03,1.00),vec3(1.16,1.14,1.10),h):mix(vec3(.78,.77,.73),vec3(.92,.90,.86),h);
    tone*=.88+.20*m1+near*.16*(hsHash(floor(q*160.))-.5);
    float j=1.-smoothstep(.004,.010+fw,min(d.x,d.y));
    tone*=1.-.38*j*min(1.,.016/fw+.12);
    // Stainless tactile paving guide strip along G/F storefronts (x ~ -16.8 & x ~ -0.6)
    float tact=step(abs(q.x-(-0.6)),.26)+step(abs(q.x-(-16.8)),.26);
    if(tact>.5&&q.y>-30.&&q.y<29.) tone=mix(tone,vec3(.88,.88,.85),(.40+.35*step(.5,fract(q.y*12.)))*.75);
    ${HOLD}outgoingLight*=tone*pmqDay(hkPos,n);${NIGHT}`);

  // ---- 10. CORRIDOR POLISHED GREY TERRAZZO FLOOR WITH METALLIC STAINLESS TACTILE STRIPS (28.jpg, 47.jpg, 48.jpg!)
  shade(m.corridorFloor=std(0x8c8a82,.52,.08),"corrfloor",`
    vec3 n=pmqN;vec2 q=hkPos.xz;float fw=pmqFine(q),near=1.-smoothstep(.003,.016,fw);
    float m1=hsValue(q*.45+2.),sp1=hsHash(floor(q*95.)),sp2=hsHash(floor(q*220.));
    // Polished cement-terrazzo grey with subtle aggregate flecks & hairline expansion joints every 2.8m
    vec3 tone=vec3(.88+.18*m1+near*(.16*(sp1-.5)+.10*(sp2-.5)));
    float crack=1.-smoothstep(.003,.010+fw,abs(fract((q.y+31.0)/2.771)-.5)*2.771);
    tone*=1.-.32*crack*min(1.,.02/fw+.15);
    // Authentic twin stainless-steel tactile paving guide bars running along Block A (x=-19.65) & Block B (x=2.20) corridors (47.jpg, 28.jpg!)
    float dTact=min(abs(q.x-(-19.65)),abs(q.x-2.20));
    if(dTact<.18&&n.y>.6){
      float rib=step(.45,fract(dTact*22.))*(.55+.45*step(.20,fract(q.y*3.2)));
      tone=mix(tone,vec3(1.18,1.20,1.22),rib*.85);
    }
    ${HOLD}outgoingLight*=tone*pmqDay(hkPos,n);${NIGHT}`);

  // ---- 11. HOLLYWOOD GARDEN POWDERY WARM PINKISH-GREY GRANITE PAVING (15.jpg, tmp_2.jpg, 16.jpg — NO bathroom tiles!)
  shade(m.gardenPave=std(0xb2a59a,.92,.01),"gardenpave",`
    vec3 n=pmqN;vec2 q=hkPos.xz,g=q/vec2(.60,.30);g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),d=min(fract(g),1.-fract(g))*vec2(.60,.30);
    float fw=pmqFine(q),near=1.-smoothstep(.003,.016,fw),h=hsHash(id+9.);
    // Powdery flamed granite aggregate speckle (soft warm grey-pink, very subtle seams per 15.jpg & tmp_2.jpg!)
    vec3 tone=mix(vec3(.92,.90,.88),vec3(1.05,1.02,.99),h)*(.92+.14*hsValue(q*.45)+near*.22*(hsHash(floor(q*190.))-.5));
    tone*=1.-.18*(1.-smoothstep(.003,.007+fw,min(d.x,d.y)))*min(1.,.012/fw+.08);
    ${HOLD}outgoingLight*=tone;${NIGHT}`);

  // ---- 12. 4/F PLATEAU WEATHERED DRIFTWOOD TIMBER DECK & MOSAIC TILE LANDING (19.jpg, 37.jpg — desaturated natural timber!)
  shade(m.plateauDeck=std(0x7c6450,.82,.02),"deck",`
    vec3 n=pmqN;vec2 q=abs(n.y)>.6?hkPos.xz:pmqFace(hkPos,n);float fw=pmqFine(q),near=1.-smoothstep(.002,.015,fw);
    float plank=floor(q.x/.14),f=fract(q.x/.14),endJ=abs(fract(q.y/2.2+hsHash(vec2(plank,2.)))-.5)*2.2;
    float h=hsHash(vec2(plank,floor(q.y/2.2)));
    vec3 tone=mix(vec3(.82,.79,.75),vec3(1.10,1.06,1.00),h)*(.90+.16*hsValue(vec2(q.x*3.,q.y*.6)));
    tone*=1.+near*.10*(hsValue(vec2(q.x*90.,q.y*6.))-.5);
    float gap=1.-smoothstep(.004,.010+fw,min(min(f,1.-f)*.14,endJ));
    tone*=1.-.55*gap*min(1.,.018/fw+.12);
    ${HOLD}outgoingLight*=tone;${NIGHT}`);
  shade(m.plateauTile=std(0x9b9991,.88,.01),"plateautile",`
    vec2 q=hkPos.xz,g=q/.22,id=floor(g),d=min(fract(g),1.-fract(g))*.22;float fw=pmqFine(q);
    float chk=mod(id.x+id.y,2.),h=hsHash(id+4.);
    vec3 tone=mix(vec3(.74,.75,.72),vec3(1.12,1.11,1.06),step(.42,hsHash(floor(id/2.)))*.6+chk*.25+.15*h);
    tone*=1.-.40*(1.-smoothstep(.003,.008+fw,min(d.x,d.y)))*min(1.,.012/fw+.1);
    ${HOLD}outgoingLight*=tone;if(pmqNight>.5)outgoingLight+=diffuseColor.rgb*.08;`);

  // ---- 13. HOLLYWOOD 6/F DARK CHARCOAL PAVILION & 4/F PLATEAU SILVER LOUVRE BOXES
  shade(m.slatePav=std(0x323d46,.42,.38),"slatepav",`
    vec3 n=pmqN,ray=hsRay();vec2 q=pmqFace(hkPos,n);float fw=pmqFine(q);
    float rib=fract(q.y/.18),panel=abs(fract(q.x/1.5)-.5)*1.5;
    vec3 tone=vec3(.92+.14*hsValue(q*.6));
    if(abs(n.y)<.6){
      tone*=mix(1.,.82+.26*smoothstep(.15,.55,rib),1.-smoothstep(.02,.10,fw));
      tone*=1.-.28*(1.-smoothstep(.008,.018+fw,panel))*min(1.,.025/fw+.1);
    }
    outgoingLight*=tone;
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.16)*(.05+.22*pow(1.-abs(dot(n,ray)),3.))*hkStrength*(1.-.85*pmqNight);`);
  shade(m.louvreBox=std(0x8a9196,.42,.48),"louvrebox",`
    vec3 n=pmqN,ray=hsRay();vec2 q=pmqFace(hkPos,n);float fw=pmqFine(q);
    float slat=fract(hkPos.y/.065);
    vec3 tone=vec3(.92+.12*hsValue(q*1.2));
    if(abs(n.y)<.6) tone*=mix(.84,.48+.78*smoothstep(.12,.68,slat),1.-smoothstep(.015,.08,fw));
    else tone*=vec3(.78,.79,.78);
    outgoingLight*=tone;
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.18)*(.06+.20*pow(1.-abs(dot(n,ray)),3.))*hkStrength*(1.-.85*pmqNight);`);

  // ---- 14. METALS, DARK FRAMES, MUTED HOLLYWOOD LAWN, PEBBLES, QUBE INTERIORS
  m.steel=street.steel(std(0x9ca4a8,.34,.64),{tint:[.56,.58,.59],blur:.12,grain:.35,key:"pmq-steel"});
  m.galv=street.steel(std(0x888f92,.44,.52),{tint:[.48,.50,.50],blur:.20,grain:.30,key:"pmq-galv"});
  shade(m.darkMetal=std(0x2f3538,.46,.36),"darkmetal",`
    vec3 n=pmqN,ray=hsRay();vec2 q=pmqFace(hkPos,n);
    outgoingLight*=.86+.22*hsValue(q*3.5);
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.20)*(.03+.14*pow(1.-abs(dot(n,ray)),3.))*hkStrength*(1.-.85*pmqNight);`);
  shade(m.concreteDark=std(0x5c5852,.72,.18),"concdark",`
    vec3 n=pmqN;vec2 q=pmqFace(hkPos,n);float fw=pmqFine(q);
    float louv=fract(q.y/.055);
    outgoingLight*=(.88+.20*hsValue(q*2.2))*mix(1.,.78+.34*louv,1.-smoothstep(.01,.05,fw));
    ${NIGHT}`);
  shade(m.redPipe=std(0x862624,.50,.20),"redpipe",`
    vec3 n=pmqN;outgoingLight*=.88+.18*hsValue(hkPos.xy*5.+hkPos.z*4.);${NIGHT}`);
  shade(m.acWhite=std(0xd8d6ce,.64,.12),"acwhite",`
    vec3 n=pmqN;vec2 q=pmqFace(hkPos,n);
    outgoingLight*=(.90+.16*hsValue(q*4.))*pmqDay(hkPos,n);${NIGHT}`);
  // Authentic sun-baked Hollywood Garden lawn: muted olive-ochre & dry sandy center (16.jpg — NO neon green!)
  shade(m.lawn=std(0x6e734b,.96,.01),"lawn",`
    vec2 q=hkPos.xz;float a=hsValue(q*.42+1.2),b=hsValue(q*3.4),c=hsHash(floor(q*65.));
    float dry=smoothstep(.34,.74,a*.65+b*.35);
    vec3 col=mix(vec3(.78,.84,.58),vec3(1.24,1.06,.78),dry);
    outgoingLight*=col*(.82+.24*b+.14*(c-.5));if(pmqNight>.5)outgoingLight+=diffuseColor.rgb*.05;`);
  shade(m.pebbleBorder=std(0xb6b5ae,.92,.01),"pebbleborder",`
    vec2 q=hkPos.xz;float p=hsHash(floor(q*45.)),p2=hsValue(q*18.);
    outgoingLight*=.72+.48*p+.14*(p2-.5);if(pmqNight>.5)outgoingLight+=diffuseColor.rgb*.06;`);
  shade(m.soil=std(0x4a3d2e,.98,.01),"soil",`
    vec2 q=hkPos.xz;float a=hsValue(q*2.1);
    outgoingLight*=.68+.46*a+.22*(hsHash(floor(q*55.))-.5);`);
  shade(m.darkRecess=std(0x202528,.90,.04),"darkrecess",`
    vec3 n=pmqN;outgoingLight*=.82+.24*hsValue(hkPos.xy*3.+hkPos.z*2.);${NIGHT}`);
  shade(m.qubeFloor=std(0x4b4844,.88,.02),"qubefloor",`
    vec2 q=hkPos.xz;float a=hsValue(q*1.8),tile=min(min(fract(q.x/.6),1.-fract(q.x/.6)),min(fract(q.y/.6),1.-fract(q.y/.6)))*.6;
    outgoingLight*=(.82+.24*a)*(1.-.18*(1.-smoothstep(.004,.014,tile)));
    if(pmqNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.25,1.12,.92)*.95;`);
  shade(m.qubeCeiling=std(0x26282b,.90,.05),"qubeceil",`
    vec2 q=hkPos.xz;float rib=1.-smoothstep(.02,.06,abs(fract(q.x/.55)-.5)*.55);
    outgoingLight*=(.84+.24*hsValue(q*2.2))*(1.-.18*rib);
    if(pmqNight>.5)outgoingLight+=vec3(.22,.20,.18);`);
  // Subtle blueprint architectural graphic board texture inside Qube (49.jpg — clean geometric diagrams, zero fake words!)
  {
    const qTex=hk.canvas(512,256,(c,w,h)=>{
      c.fillStyle="#e2e0d9";c.fillRect(0,0,w,h);
      c.fillStyle="#c9cdd0";c.fillRect(0,0,w,h*.30);
      c.strokeStyle="rgba(85,98,106,0.45)";c.lineWidth=2;
      for(let i=0;i<6;i++){c.strokeRect(24+i*78,h*.38,62,h*.44);c.beginPath();c.arc(55+i*78,h*.60,18,0,Math.PI*2);c.stroke();}
      c.strokeStyle="rgba(255,255,255,0.65)";c.lineWidth=2;
      for(let x=20;x<w-20;x+=36){c.beginPath();c.moveTo(x,18);c.lineTo(x+26,h*.26);c.stroke();}
    });
    m.qubeWall=new T.MeshStandardMaterial({map:qTex,roughness:.82,metalness:.02,emissive:new T.Color(0xfff1dc),emissiveMap:qTex,emissiveIntensity:.04});
    L.setNightFns.push(on=>{m.qubeWall.emissiveIntensity=on?.92:.04;});
  }
  shade(m.birch=std(0xc8a97e,.74,.02),"birch",`
    vec3 n=pmqN;vec2 q=pmqFace(hkPos,n);
    outgoingLight*=.88+.18*hsValue(vec2(q.x*14.,q.y*2.));
    if(pmqNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.30,1.08,.76)*1.05;`);
  shade(m.parasol=std(0xd8d1c2,.86,.01,{side:T.DoubleSide}),"parasol",`
    vec3 n=pmqN;outgoingLight*=.90+.14*hsValue(hkPos.xz*4.);if(pmqNight>.5)outgoingLight+=diffuseColor.rgb*.14;`);
  // Authentic Hong Kong blue saltwater fire hydrant metal (46.jpg!)
  shade(m.blueHydrant=std(0x245a96,.42,.16),"bluehydrant",`outgoingLight*=.90+.16*hsValue(hkPos.xy*8.);`);

  // ---- 15. GLAZING SUITE (Findings [3], [4], [12], [16]!)
  // A. Qube flush dark reflective structural glazing (26.jpg, 11.jpg — rich dark coated sky/building reflection by day, luminous transparent at night!)
  m.qubeGlass=std(0x162228,.06,.16,{transparent:true,depthWrite:false,side:T.DoubleSide});
  shade(m.qubeGlass,"qubeglass",`
    vec3 n=pmqN,ray=hsRay();
    vec2 q=pmqFace(hkPos,n);
    float ndv=abs(dot(n,ray)),fr=pow(1.-ndv,2.4);
    vec3 rDir=reflect(ray,n);
    vec3 refl=mix(hsStreet(hkPos,rDir),hsSoft(hkPos,rDir,.07),.32)*mix(.86,.16,pmqNight);
    float vJ=1.-smoothstep(.008,.020,abs(fract((q.x+18.04)/1.5517)-.5)*1.5517);
    float hJ=1.-smoothstep(.008,.020,abs(fract((q.y-${S.Y_QUBE_FL.toFixed(2)})/1.44)-.5)*1.44);
    float jt=max(vJ,hJ);
    float a=clamp(mix(.64,.22,pmqNight)+fr*mix(.28,.22,pmqNight)+jt*.24,0.18,0.92);
    outgoingLight=mix(vec3(.04,.07,.09),refl+vec3(.03,.05,.06),clamp(.44+.54*fr,0.,1.));
    outgoingLight=mix(outgoingLight,vec3(.03,.04,.05),jt*.82);
    diffuseColor.a=a;`);

  // B. Segmented semi-translucent softly reflective curved Atrium Canopy glass (20.jpg, 43.jpg, 50.jpg — NEVER invisible wireframe!)
  m.canopyGlass=std(0x88a8ae,.16,.06,{transparent:true,depthWrite:false,side:T.DoubleSide});
  shade(m.canopyGlass,"canopyglass",`
    vec3 n=pmqN,ray=hsRay();
    vec2 q=hkPos.xz;
    float ndv=abs(dot(n,ray)),fr=pow(1.-ndv,2.4);
    vec3 refl=hsSoft(hkPos,reflect(ray,n),.14)*mix(1.,.22,pmqNight);
    // Crisp segmented UV glass panel seams (1.45 m x 2.90 m)
    float sx=1.-smoothstep(.010,.028,abs(fract(q.x/1.55)-.5)*1.55);
    float sz=1.-smoothstep(.010,.028,abs(fract((q.y+3.6)/2.90)-.5)*2.90);
    float seam=max(sx,sz);
    vec3 glassCol=mix(vec3(.56,.68,.70),refl*1.18+vec3(.24,.32,.34),.52+.38*fr);
    outgoingLight=mix(glassCol*(1.-.68*pmqNight),vec3(.26,.30,.32),seam*.65);
    diffuseColor.a=clamp(mix(.36,.24,pmqNight)+fr*.28+seam*.30,0.22,0.78);`);

  // C. Staunton Street translucent glass rain canopy (01.jpg, 17.jpg, 25.jpg — replaces opaque white/grey slabs!)
  m.stauntonCanopyGlass=std(0x7fa0a4,.16,.06,{transparent:true,depthWrite:false,side:T.DoubleSide});
  shade(m.stauntonCanopyGlass,"stcanopyglass",`
    vec3 n=pmqN,ray=hsRay();
    vec2 q=hkPos.xz;
    float ndv=abs(dot(n,ray)),fr=pow(1.-ndv,2.6);
    vec3 refl=hsSoft(hkPos,reflect(ray,n),.16)*mix(1.,.20,pmqNight);
    float seam=1.-smoothstep(.010,.025,abs(fract(q.y/1.95)-.5)*1.95);
    outgoingLight=mix(vec3(.44,.58,.60)*(1.-.65*pmqNight),refl*1.08+vec3(.16,.24,.26),.50+.40*fr);
    outgoingLight=mix(outgoingLight,vec3(.20,.24,.26),seam*.55);
    diffuseColor.a=clamp(.32+fr*.26+seam*.24,0.24,0.72);`);

  // D. Dark reflective end-wing multi-pane steel window glazing (39.jpg, 12.jpg — replaces white/red sticker windows!)
  m.wingGlass=std(0x1a272c,.10,.10,{transparent:true,depthWrite:false,side:T.DoubleSide});
  shade(m.wingGlass,"wingglass",`
    vec3 n=pmqN,ray=hsRay();
    float ndv=abs(dot(n,ray)),fr=pow(1.-ndv,2.8);
    vec3 refl=hsStreet(hkPos,reflect(ray,n))*mix(.82,.14,pmqNight);
    outgoingLight=mix(vec3(.05,.09,.10),refl+vec3(.03,.05,.06),clamp(.32+.62*fr,0.,1.));
    diffuseColor.a=clamp(.64+fr*.26,0.58,0.92);`);

  // E. Clear studio storefront & display window glass (shows rich warm boutique interiors clearly!)
  m.studioGlass=std(0x526b70,.12,.04,{transparent:true,depthWrite:false,side:T.DoubleSide});
  shade(m.studioGlass,"studioglass",`
    vec3 n=pmqN,ray=hsRay();
    float ndv=abs(dot(n,ray)),fr=pow(1.-ndv,3.2);
    vec3 refl=hsSoft(hkPos,reflect(ray,n),.16)*mix(1.,.14,pmqNight);
    outgoingLight=mix(vec3(.16,.22,.24)*(1.-.75*pmqNight),refl*1.02+vec3(.08,.12,.14),clamp(.30+.65*fr,0.,1.));
    diffuseColor.a=clamp(.15+fr*.30*(1.-.45*pmqNight),0.08,0.58);`);

  // F. Walk-on ruins viewing trench glass (29.jpg, 26.jpg — dark-tinted crystal clear glass letting warm granite ruins shine unmistakably through!)
  m.trenchGlass=std(0x3a5256,.10,.10,{transparent:true,depthWrite:false,side:T.DoubleSide});
  shade(m.trenchGlass,"trenchglass",`
    vec3 n=pmqN,ray=hsRay();
    float ndv=abs(dot(n,ray)),fr=pow(1.-ndv,2.6);
    vec3 refl=hsSoft(hkPos,reflect(ray,n),.12)*mix(.82,.22,pmqNight);
    outgoingLight=mix(vec3(.09,.14,.15),refl+vec3(.05,.08,.09),clamp(.32+.62*fr,0.,1.));
    diffuseColor.a=clamp(.18+fr*.34,0.16,0.56);`);

  m.clearRail=std(0x95aeb2,.18,.08,{transparent:true,opacity:.26,side:T.DoubleSide,depthWrite:false});
  m.frostedGreen=std(0x6b8c86,.30,.06,{transparent:true,opacity:.42,side:T.DoubleSide,depthWrite:false});

  // ---- 16. LAYERED NIGHT LAMPS
  const makeLamp=(dayCol,nightCol)=>{
    const x=new T.MeshBasicMaterial();
    x.userData.levels=[new T.Color(...dayCol),new T.Color(...nightCol)];
    x.color.copy(x.userData.levels[0]);
    return x;
  };
  m.corrTube=makeLamp([.88,.88,.84],[2.35,2.28,2.02]);
  m.warmLamp=makeLamp([.88,.80,.66],[2.65,1.90,1.02]);
  m.qubeLed=makeLamp([.96,.96,.94],[2.85,2.78,2.55]);
  m.streetLamp=makeLamp([.78,.76,.70],[2.35,1.82,1.06]);
  const lampList=[m.corrTube,m.warmLamp,m.qubeLed,m.streetLamp];

  // ---- 17. RICH WARM-LIT PROCEDURAL DESIGNER STUDIO INTERIORS (34.jpg, 47.jpg, 48.jpg — deep warm boutiques, ZERO pale flat strips!)
  function makeStudioMat(variant){
    const tex=hk.canvas(512,256,(c,w,h)=>{
      const r=hk.rng(7001+variant*137);
      const palettes=[
        ["#d9c9b2","#8a6342","#2a221c","#c8683c"], // 0: Warm ceramics & craft workshop
        ["#dbd6cc","#584c42","#222629","#3b7a75"], // 1: Warm-lit fashion boutique (34.jpg!)
        ["#d4c2a5","#6e4c30","#241e18","#b8843e"], // 2: Woodwork & leather showroom
        ["#d8d4ca","#4f5c52","#232a26","#a64a3b"], // 3: Design print & stationery gallery
        ["#c9bba6","#4a3c30","#1b1917","#c8964c"], // 4: Cozy warm studio / café
        ["#d4cfc5","#3c4954","#1e2428","#b8603c"], // 5: Apparel rail boutique (34.jpg!)
        ["#24282c","#1a1d20","#121416","#343a40"], // 6: Dim closed studio
        ["#1e2226","#15181b","#0e1012","#2a3036"], // 7: Dark closed studio
      ];
      const pal=palettes[variant%palettes.length];
      // Rich interior perspective gradient (darker recessed ceiling & corners for real depth!)
      const bg=c.createLinearGradient(0,0,0,h);
      bg.addColorStop(0,"#2a2c2e");bg.addColorStop(.18,pal[0]);bg.addColorStop(.74,pal[0]);bg.addColorStop(1,pal[1]);
      c.fillStyle=bg;c.fillRect(0,0,w,h);
      // Warm glowing interior spotlights casting cones onto displays
      if(variant<6){
        for(let i=0;i<5;i++){
          const lx=w*(.12+i*.19);
          const g=c.createRadialGradient(lx,h*.16,3,lx,h*.48,h*.52);
          g.addColorStop(0,variant%2===0?"rgba(255,222,158,0.68)":"rgba(255,240,210,0.58)");
          g.addColorStop(1,"rgba(255,220,160,0)");
          c.fillStyle=g;c.fillRect(lx-h*.52,h*.12,h*1.04,h*.82);
        }
        c.fillStyle="#242729";c.fillRect(0,h*.14,w,5);
        for(let i=0;i<5;i++){c.fillStyle="#fff0cc";c.fillRect(w*(.10+i*.19),h*.14,22,7);}
      }
      // Interior shelving, clothing racks, framed art, display counters (34.jpg, 47.jpg, 48.jpg!)
      const kind=variant%6;
      if(kind===0||kind===2){
        for(let row=0;row<3;row++){
          const sy=h*(.35+row*.15);
          c.fillStyle=pal[2];c.fillRect(w*.06,sy,w*.88,6);
          for(let x=w*.10;x<w*.90;x+=20+r()*20){
            const oh=12+r()*18,ow=9+r()*14;
            c.fillStyle=r()<.35?pal[3]:r()<.65?"#ede6d8":pal[1];
            c.fillRect(x,sy-oh,ow,oh);
          }
        }
        c.fillStyle=pal[1];c.fillRect(w*.12,h*.78,w*.76,h*.22);
      }else if(kind===1||kind===5){
        c.fillStyle="#1f2326";c.fillRect(w*.08,h*.34,w*.84,5);
        c.fillRect(w*.08,h*.34,5,h*.52);c.fillRect(w*.92,h*.34,5,h*.52);
        const clothCols=["#ece8df","#262c32","#52645e","#b87e58","#324254","#cbbca4","#7c3430","#3a3a36"];
        for(let x=w*.11;x<w*.88;x+=11+r()*7){
          c.fillStyle=clothCols[Math.floor(r()*clothCols.length)];
          c.fillRect(x,h*.36,8+r()*6,h*(.30+r()*.16));
        }
      }else if(kind===3){
        for(let i=0;i<4;i++){
          const fx=w*(.08+i*.22),fy=h*.26,fw=w*.16,fh=h*.38;
          c.fillStyle=pal[2];c.fillRect(fx,fy,fw,fh);
          c.fillStyle="#efeae0";c.fillRect(fx+4,fy+4,fw-8,fh-8);
          c.fillStyle=i%2?pal[3]:pal[1];c.fillRect(fx+9,fy+12,fw-18,fh*.56);
        }
        c.fillStyle="#5a4534";c.fillRect(w*.18,h*.72,w*.64,h*.14);
      }else{
        c.fillStyle=pal[2];c.fillRect(w*.06,h*.56,w*.88,h*.32);
        c.fillStyle="#c99c62";c.fillRect(w*.06,h*.54,w*.88,7);
        for(let i=0;i<3;i++){
          const px=w*(.22+i*.28);
          c.fillStyle="#1e1e1e";c.fillRect(px-1.5,0,3,h*.36);
          c.fillStyle=pal[3];c.beginPath();c.arc(px,h*.38,16,Math.PI,0);c.fill();
          c.fillStyle="#ffebb8";c.beginPath();c.arc(px,h*.40,7,0,Math.PI*2);c.fill();
        }
      }
      // Deep vignette framing interior sides & floor for authentic 3D room depth!
      const vig=c.createLinearGradient(0,0,0,h);
      vig.addColorStop(0,"rgba(14,16,18,0.46)");vig.addColorStop(.45,"rgba(0,0,0,0.06)");vig.addColorStop(1,"rgba(14,16,18,0.44)");
      c.fillStyle=vig;c.fillRect(0,0,w,h);
      const sideVig=c.createLinearGradient(0,0,w,0);
      sideVig.addColorStop(0,"rgba(14,16,18,0.42)");sideVig.addColorStop(.16,"rgba(0,0,0,0)");sideVig.addColorStop(.84,"rgba(0,0,0,0)");sideVig.addColorStop(1,"rgba(14,16,18,0.42)");
      c.fillStyle=sideVig;c.fillRect(0,0,w,h);
    });
    tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
    const isDark=variant>=6;
    const isWarm=variant===0||variant===2||variant===4;
    const dayEm=isDark?0.02:0.32;
    const nightEm=isDark?0.02:(variant===0||variant===4?2.15:variant===2?1.55:variant===1?1.80:1.15);
    const matObj=new T.MeshStandardMaterial({
      map:tex,roughness:.76,metalness:.02,
      emissive:new T.Color(isWarm?0xffd088:0xfff4de),
      emissiveMap:tex,
      emissiveIntensity:dayEm,
    });
    matObj.userData.dayEm=dayEm;
    matObj.userData.nightEm=nightEm;
    return matObj;
  }
  m.studios=Array.from({length:8},(_,i)=>makeStudioMat(i));

  // ---- 18. ALPHA-FEATHERED & MAP-DUSK-BLENDED PERIMETER STREETS
  const EDGE_DECL=`
    float pmqWallX(float z){
      if(z<-30.1) return mix(27.1,32.4,clamp((z-(-38.8))/8.7,0.,1.));
      if(z<-18.9) return mix(32.4,34.6,clamp((z-(-30.1))/11.2,0.,1.));
      if(z<-7.4)  return mix(34.6,39.8,clamp((z-(-18.9))/11.5,0.,1.));
      if(z<10.4)  return mix(39.8,43.0,clamp((z-(-7.4))/17.8,0.,1.));
      return mix(43.0,43.6,clamp((z-10.4)/25.8,0.,1.));
    }
    float pmqEdge(vec3 p){
      float wx=pmqWallX(p.z);
      float aW=smoothstep(${atlas?"-44.6,-41.4":"-49.2,-45.2"},p.x);
      float aE=1.-smoothstep(wx+${atlas?"2.4":"5.8"},wx+${atlas?"5.2":"10.8"},p.x);
      float aS=1.-smoothstep(${atlas?"39.2,42.2":"42.4,46.6"},p.z);
      float aN=smoothstep(${atlas?"-44.0,-41.2":"-47.2,-43.4"},p.z);
      return aW*aE*aS*aN;
    }`;
  const DUSK=atlas?`
    float wxD=pmqWallX(hkPos.z);
    float duskM=max(max(1.-smoothstep(-43.8,-40.0,hkPos.x),smoothstep(wxD+1.0,wxD+4.4,hkPos.x)),
      max(smoothstep(37.4,41.2,hkPos.z),1.-smoothstep(-43.4,-40.0,hkPos.z)));
    outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),clamp(duskM*.96,0.,1.));`:"";
  const fadeStreet=(matObj,key,body)=>{
    matObj.transparent=true;matObj.depthWrite=false;matObj.side=T.DoubleSide;
    shade(matObj,key,body+DUSK+"diffuseColor.a=pmqEdge(hkPos);",EDGE_DECL);
    return matObj;
  };

  m.roadFade=fadeStreet(std(0x4b4e51,.95,.0),"roadfade",`
    vec2 q=hkPos.xz;float fw=pmqFine(q),near=1.-smoothstep(.003,.016,fw);
    float n1=hsValue(q*.26),n2=hsValue(q*1.6+5.),n3=hsValue(q*.08+12.);
    vec3 c=vec3(.072,.074,.076)*(.80+.28*n1+.12*n2+.10*(n3-.5));
    c*=1.+near*.26*(hsHash(floor(q*150.))-.5);
    float crack=abs(hsValue(q*vec2(.9,.7)+hsValue(q*2.8)*.3)-.5);
    c*=1.-.30*(1.-smoothstep(0.,.008+fw*.4,crack))*near*step(.54,hsValue(q*.35+17.));
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*light*.86;
    if(pmqNight>.5) outgoingLight+=c*vec3(.82,.68,.46)*.45;`);

  m.walkFade=fadeStreet(std(0x706f6b,.92,.0),"walkfade",`
    vec2 q=hkPos.xz;float fw=pmqFine(q),near=1.-smoothstep(.003,.015,fw);
    vec2 sz=vec2(.60,.30),g=q/sz;g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),d=min(fract(g),1.-fract(g))*sz;
    vec3 c=mix(vec3(.140,.137,.130),vec3(.178,.174,.166),hsHash(id))*(.84+.26*hsValue(q*.55));
    c*=1.-.45*(1.-smoothstep(.003,.008+fw,min(d.x,d.y)))*min(1.,.014/fw+.08);
    c*=1.+near*.20*(hsHash(floor(q*170.))-.5);
    c*=1.-.22*smoothstep(.58,.84,hsValue(q*1.4+4.));
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*light*.82;
    if(pmqNight>.5) outgoingLight+=c*vec3(.85,.70,.48)*.46;`);

  m.stepFade=fadeStreet(std(0x767268,.90,.0),"stepfade",`
    vec3 n=pmqN;vec2 q=pmqFace(hkPos,n);float fw=pmqFine(q),near=1.-smoothstep(.003,.016,fw);
    float a=hsValue(q*.9+2.),b=hsValue(q*4.2);
    vec3 c=vec3(.175,.168,.156)*(.76+.34*a+.16*(b-.5)+near*.18*(hsHash(floor(q*150.))-.5));
    if(abs(n.y)<.5) c*=.76;
    c=mix(c,c*vec3(.78,.86,.64),.24*smoothstep(.52,.82,hsValue(q*1.3+7.)));
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*light*.84;
    if(pmqNight>.5) outgoingLight+=c*vec3(.84,.68,.46)*.38;`);

  m.yellowLine=fadeStreet(std(0xc89a2c,.88,0,{polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),"yline",`
    vec2 q=hkPos.xz;float wear=smoothstep(.66,.90,hsValue(q*5.)*.6+hsValue(q*18.)*.4);
    outgoingLight*=(.86+.20*hsValue(q*2.2))*(1.-.55*wear);`);
  m.whiteLine=fadeStreet(std(0xc8c6be,.88,0,{polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),"wline",`
    vec2 q=hkPos.xz;float wear=smoothstep(.64,.88,hsValue(q*5.)*.6+hsValue(q*18.)*.4);
    outgoingLight*=(.88+.18*hsValue(q*2.2))*(1.-.50*wear);`);

  // Helper for crisp canvas signage plaques (supports transparent decals painted directly onto stone/walls!)
  L.signPlaque=(parent,x,y,z,w,h,rotY,drawFn,wPx=512,hPx=256,{glow=0,after=glow,rough=.58,transparent=false}={})=>{
    const tex=hk.canvas(wPx,hPx,drawFn);
    tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
    tex.anisotropy=8;
    const matObj=new T.MeshStandardMaterial({
      map:tex,roughness:rough,metalness:.04,
      ...(transparent?{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}:{}),
      ...(glow||after?{emissive:0xffffff,emissiveMap:tex,emissiveIntensity:glow}:{})
    });
    if(glow||after) L.setNightFns.push(on=>{matObj.emissiveIntensity=on?after:glow;});
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),matObj);
    mesh.position.set(x,y,z);
    mesh.rotation.y=rotY;
    parent.add(mesh);
    return mesh;
  };

  return {
    setNight(on){
      night.value=on?1:0;
      for(const lp of lampList) lp.color.copy(lp.userData.levels[on?1:0]);
      for(const st of m.studios) st.emissiveIntensity=on?st.userData.nightEm:st.userData.dayEm;
    }
  };
};
