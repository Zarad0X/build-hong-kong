// Procedural metric materials & shaders for SOGO Causeway Bay / East Point Centre (close tier, Round 2).
// Calibrated against all 20 dated 2014-2026 Wikimedia Commons photos and Round 1 blind review:
// - High-reflectance silver-blue mirror tower glazing with sky/cloud/city reflection & per-pane tilt variance (04, 13, 15, 17)
// - Shallow clean warm-white 3D folded origami diamonds + lower 3-row 45° grey/white checkerboard belt (04, 09, 15, 17)
// - Warm buff-grey fine 28 mm micro-mosaic for SE crown wall, East Point Rd & NE 3.5-storey podium (01, 04, 07, 09, 12, 16)
// - Pure crisp white vertical-seam-only Hennessy Rd aluminum panels (02, 03, 07)
// - Fine horizontal white strip-mosaic for New Wing entrance alcove (14), dark warm-grey veined marble (08),
//   fine-speckled warm brown Old Wing granite (20), translucent teal-green frosted MTR D1 glass (06),
//   specular brushed stainless steel (HK_PROPS.street), weathered west concrete, and clean interior stone floors!
window.cwbSogoMaterials=(S)=>{
  const {kit:{T,hk},atlas}=S;
  const street=window.HK_PROPS.street({
    hk,
    detail:atlas?"mapExterior":"viewer",
    ground:"c=mix(c,vec3(.24,.18,.15),.30*smoothstep(18.,3.,t));"
  });
  const night={value:0};

  const DECL=street.STREET+`
    uniform float csNight;
    vec3 csNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define csN csNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 csFace(vec3 p,vec3 n){
      if(abs(n.y)>.68)return p.xz;
      vec2 t=normalize(vec2(n.z,-n.x)+vec2(1e-5,0.));
      return vec2(dot(p.xz,t),p.y);
    }
    float csFine(vec2 p){return max(length(fwidth(p))*.7,1e-4);}
    float csLine(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,d))*min(1.,w/fw+.08);}`;

  const HOLD=`float lum0=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);`;
  const uniforms=()=>({...street.uniforms(),csNight:night});
  const shade=(m,key,body,extra="",more={})=>{
    hk.shader(m,"cs-"+key,body,{...uniforms(),...more},DECL+extra);
    return m;
  };
  const std=(color,roughness=.72,metalness=.05,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});

  const m={};
  const glows=[];
  const regGlow=(mat,day,after)=>{glows.push([mat,day,after]);return mat;};

  // 1. Tower Pearl-White Composite Aluminum Cladding (spandrels, slim mullions, unified crown parapet)
  m.alumWhite=shade(std(0xedf0f3,.44,.16),"alum-white",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q),near=1.-smoothstep(.004,.03,fw);
    vec2 sz=abs(n.y)>.68?vec2(1.4,1.4):vec2(2.15,1.02);
    vec2 g=q/sz,id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float h=hsHash(id+floor(n.xz*5.)*7.);
    float j=max(csLine(d.x,.014,fw),csLine(d.y,.012,fw));
    vec3 r=reflect(ray,n);
    float sheen=.92+.14*smoothstep(-.2,.7,r.y);
    float c1=hsValue(vec2(q.x*3.2,2.)),c2=hsValue(vec2(q.x*9.5,q.y*.22));
    float streak=smoothstep(.58,.86,c1*.55+c2*.45)*step(abs(n.y),.6);
    float soffitDark=mix(1.,.74,smoothstep(.25,.85,-n.y));
    float topCapDark=mix(1.,.82,smoothstep(.45,.90,n.y));
    vec3 tone=vec3(.975+.040*(h-.5))*sheen*soffitDark*topCapDark;
    tone*=1.-.05*streak*(.4+.6*hsValue(q*.18+3.));
    tone*=1.-.42*j;
    tone*=1.+near*.025*(hsValue(q*45.)-.5);
    ${HOLD}outgoingLight*=tone;
    if(csNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.12,.14,.18)*(.4+.6*max(n.y*.5+.5,0.));`);

  // 2. Slim Dark Anodized Window Reveal / Trim
  m.alumDark=shade(std(0x2f353e,.38,.44),"alum-dark",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q);
    vec3 r=reflect(ray,n);float fres=pow(1.-abs(dot(n,ray)),3.);
    float j=csLine(min(fract(q.x/2.15),1.-fract(q.x/2.15))*2.15,.012,fw);
    outgoingLight*=(.88+.16*hsValue(q*2.5))*(1.-.38*j);
    outgoingLight+=hsSoft(hkPos,r,.12)*(.06+.24*fres)*hkStrength*(1.-.82*csNight);`);

  // 3. Hennessy Road Pure-White Tall Vertical Aluminum Panels (VERTICAL seams ONLY — NO horizontal dark grid! 02.jpg, 03.jpg, 07.jpg)
  m.whitePanel=shade(std(0xf2f4f6,.42,.12),"white-panel",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q),near=1.-smoothstep(.003,.02,fw);
    float pw=2.18,gx=q.x/pw,id=floor(gx),fx=fract(gx),dx=min(fx,1.-fx)*pw;
    float h=hsHash(vec2(id,13.));
    // ONLY subtle crisp vertical panel joint (zero dark horizontal lines per 03.jpg!)
    float jv=csLine(dx,.014,fw);
    float topShadow=mix(.84,1.,smoothstep(10.58,9.85,hkPos.y));
    vec3 tone=vec3(.985+.025*(h-.5))*topShadow;
    tone*=1.-.36*jv;
    tone*=1.+near*.018*(hsValue(q*55.)-.5);
    ${HOLD}outgoingLight*=tone;
    if(csNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.22,.24,.28);`);

  // 4. Warm Buff-Grey Fine 28 mm Micro-Mosaic Tiles (SE SOGO Crown Wall, East Point Rd & NE 3.5-Storey Podium! 01, 04, 07, 09, 12, 16)
  // Distinct warm buff-grey tone (#c7c0b4) & fine micro-mosaic grid contrasting sharply against pure-white Hennessy panels!
  m.mosaicBuff=shade(std(0xc8c1b5,.56,.06),"mosaic-buff",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q),near=1.-smoothstep(.0015,.022,fw);
    // Crisp 32 mm micro-mosaic square tile grid with fine dark grout & subtle per-tile ceramic sheen
    vec2 g=q/.034,id=floor(g),f=fract(g),d=min(f,1.-f)*.034;
    float h=hsHash(id),h2=hsHash(id+37.);
    float grout=csLine(min(d.x,d.y),.0045,fw);
    // Subtle secondary expansion joint every 3.2 m + warm weathering near cornice
    float bigJ=csLine(min(fract(q.x/3.2),1.-fract(q.x/3.2))*3.2,.010,fw);
    float streak=smoothstep(.54,.84,hsValue(vec2(q.x*4.2,q.y*.20))*.6+hsValue(vec2(q.x*12.,q.y*.55))*.4);
    float bevel=mix(.93,1.06,smoothstep(.15,.85,f.y));
    vec3 tone=vec3(.96+.06*(hsValue(q*.55)-.5));
    // Visible fine mosaic shimmer & grout even at medium street range
    float mosaicVis=mix(.28,1.0,near);
    tone*=1.+mosaicVis*(.11*(h-.5)-.24*grout)*bevel;
    tone*=1.-.14*bigJ-.06*streak;
    tone*=mix(1.,.78,smoothstep(.3,.9,-n.y));
    // Subtle ceramic glaze catchlight
    vec3 r=reflect(ray,n);
    float glaze=.03+.08*pow(1.-abs(dot(n,ray)),3.)*(.7+.5*h2);
    ${HOLD}outgoingLight*=tone;
    outgoingLight+=hsSoft(hkPos,r,.24)*glaze*hkStrength*(1.-.75*csNight);
    if(csNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.30,.27,.22);`);

  // 5. Fine Horizontal White Strip Ceramic Mosaic (Hennessy 555 New Wing Office Entrance Alcove! 14.jpg)
  m.stripMosaic=shade(std(0xeae9e4,.46,.06),"strip-mosaic",`
    vec3 n=csN;vec2 q=csFace(hkPos,n);float fw=csFine(q),near=1.-smoothstep(.0015,.020,fw);
    vec2 sz=vec2(.095,.026),g=q/sz;g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float h=hsHash(id),grout=max(csLine(d.x,.0035,fw),csLine(d.y,.0035,fw));
    vec3 tone=vec3(.97+.05*(hsValue(q*.9)-.5))*(1.+mix(.35,1.,near)*(.08*(h-.5)-.26*grout));
    ${HOLD}outgoingLight*=tone;
    if(csNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.34,.31,.25);`);

  // 6. Shallow Clean Warm-White 3D Folded Origami Diamond Cladding + Crisp Lower 3-Row 45° Checkerboard Belt!
  // Verified from 04.jpg (2026-04), 09.jpg (2022-06), 15.jpg (2021-06), 17.jpg (2019-10):
  // Clean warm-white shallow folded panels (never spiky/dark grey!), with 3 staggered rows of crisp
  // slate-grey/white 45° harlequin checkerboard aligned cleanly to the giant LED top edge (y = 28.60..34.05 m),
  // leaving ~3.5 rows of pure warm-white diamonds above it (34.05..41.00 m) and ~6-7 rows below it!
  m.diamondMat=std(0xf1efe9,.40,.14);
  {
    hk.shader(m.diamondMat,"cs-diamond-harlequin-r2",`
      vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q);
      float manh=abs(csTileUV.x)+abs(csTileUV.y);
      float isCenter=1.-smoothstep(.96,1.03,manh);
      // Lowered uniformly to align right with LED top edge y=29.80 m (leaving ~3.5 pure white rows above up to y=41.0 m!)
      bool inBelt=(hkPos.y>28.55&&hkPos.y<34.10&&hkPos.z>-10.5);
      float darkMask=inBelt?isCenter:0.;
      // Fine clean architectural panel fold lines & perimeter joint seams
      float crease=csLine(abs(manh-1.)*1.2,.016,fw);
      float border=csLine(abs(max(abs(csTileUV.x),abs(csTileUV.y))-1.)*1.2,.018,fw);
      // Gentle clean warm-white origami shading (NO harsh dark grey triangular spikes!)
      float facetLight=.91+.12*smoothstep(-.35,.55,n.y)+.04*sin(atan(n.x,n.z)*2.+.8);
      vec3 r=reflect(ray,n);
      float sheen=.96+.08*smoothstep(-.15,.65,r.y);
      float tileVar=.975+.04*hsHash(floor(vec2(q.x/2.10,hkPos.y/1.98))+5.);
      vec3 whiteC=vec3(.975,.970,.958)*facetLight*sheen*tileVar;
      // Crisp contrasting warm charcoal-slate perforated louver diamonds in the 3-row belt (04.jpg, 09.jpg, 15.jpg)
      float k=fract(hkPos.y/.10);
      float louver=mix(.76+.30*smoothstep(0.,.22,k)*(1.-smoothstep(.58,.84,k)),.90,smoothstep(.03,.11,fw));
      vec3 greyC=vec3(.30,.31,.33)*louver*(.90+.14*smoothstep(-.4,.5,n.y))*tileVar;
      vec3 col=mix(whiteC,greyC,darkMask);
      col*=1.-.18*crease-.28*border;
      ${HOLD}outgoingLight*=col;
      if(csNight>.5)outgoingLight+=diffuseColor.rgb*col*vec3(.16,.18,.22);`,uniforms(),DECL+"\nvarying vec2 csTileUV;");
    const prev=m.diamondMat.onBeforeCompile,prevKey=m.diamondMat.customProgramCacheKey?.()||"";
    m.diamondMat.onBeforeCompile=(sh,ren)=>{
      if(prev) prev(sh,ren);
      sh.vertexShader="varying vec2 csTileUV;\n"+sh.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\ncsTileUV=position.xy/1.676;");
    };
    m.diamondMat.customProgramCacheKey=()=>prevKey+"-tileuv-r2";
  }

  // 7. HIGH-REFLECTANCE SILVER-BLUE MIRROR CURTAIN-WALL TOWER GLAZING (04.jpg, 13.jpg, 15.jpg, 17.jpg!)
  // Low roughness, strong crisp silver-blue sky/cloud/Causeway Bay horizon reflection, per-pane slight tilt
  // & reflectance variation so upper curtain walls gleam like real mirrored glass instead of matte dead grey!
  m.towerGlass=shade(std(0x28435c,.06,.24),"tower-glass-mirror",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q);
    float floorH=3.06;
    float paneW=hkPos.x<0.?1.28:1.08;
    vec2 cell=floor(vec2(q.x/paneW,(hkPos.y-14.0)/floorH));
    vec2 f=fract(vec2(q.x/paneW,(hkPos.y-14.0)/floorH));
    float s1=hsHash(cell+floor(n.xz*4.)*11.),s2=hsHash(cell*vec2(1.,2.)+19.),s3=hsHash(cell+53.);
    // Realistic subtle glass pane bow/tilt so adjacent curtain-wall panes catch shifting sky & building reflections!
    vec3 pn=normalize(n+(vec3(s1-.5,(s2-.5)*.8,s3-.5))*.055);
    vec3 refl=reflect(ray,pn);
    // Crisp high-reflectance silver-blue Hong Kong sky, soft clouds & Causeway Bay skyline band
    float skyH=clamp(refl.y*.5+.5,0.,1.);
    float clouds=smoothstep(.42,.78,hsValue(refl.xz*2.6+vec2(1.4,3.1))*.62+hsValue(refl.xz*6.8+vec2(7.,2.))*.38);
    vec3 skyMir=mix(vec3(.52,.66,.80),vec3(.78,.87,.95),smoothstep(.48,.88,skyH));
    skyMir=mix(skyMir,vec3(.92,.95,.98),clouds*.42*smoothstep(.46,.72,skyH));
    // Lower horizon Causeway Bay mirrored tower silhouettes
    float cityBand=smoothstep(.54,.36,skyH);
    float bldCol=hsHash(vec2(floor(atan(refl.z,refl.x)*14.),1.));
    float bldWin=step(.45,fract(refl.y*28.))*step(.35,fract(atan(refl.z,refl.x)*42.));
    vec3 cityMir=mix(vec3(.14,.20,.28),vec3(.34,.43,.54),bldCol)*(.85+.30*bldWin);
    vec3 envMir=mix(skyMir,cityMir,cityBand*.78);
    vec3 env=mix(hsStreet(hkPos,refl)*vec3(.88,.96,1.08),envMir,.62);
    float fres=.34+.62*pow(1.-abs(dot(pn,ray)),2.6);
    float mull=csLine(min(f.x,1.-f.x)*paneW,.036,fw);
    // Subtle dark office interior & blinds glimpsed behind reflective silver-blue mirror coating
    float blindDrop=.20+.52*hsHash(cell+47.);
    float hasBlind=step(1.-blindDrop,f.y);
    float blindSlat=.82+.18*sin(f.y*54.);
    vec3 interiorDay=mix(vec3(.04,.065,.095),vec3(.18,.20,.22)*blindSlat,hasBlind*.38);
    // Realistic night office lighting
    float roomLit=step(.50,hsHash(vec2(floor(q.x/4.2),cell.y)+floor(n.xz*3.)*17.));
    vec3 officeGlow=mix(vec3(1.12,.97,.74),vec3(.90,.96,1.06),s3*.35)*(.68+.32*smoothstep(.25,.85,f.y));
    officeGlow*=mix(1.,.42,hasBlind*.72);
    // Distinct per-pane reflectance variance (04.jpg, 13.jpg, 15.jpg)
    float paneShine=.82+.34*s1;
    vec3 dayCol=mix(interiorDay,env*paneShine,clamp(fres*.92,.32,.93));
    float revealAO=mix(.74,1.,smoothstep(0.,.14,1.-f.y))*mix(.86,1.,smoothstep(0.,.10,f.y));
    dayCol*=revealAO;
    vec3 nightCol=mix(vec3(.03,.045,.068)+env*.08,officeGlow*1.15,roomLit)*revealAO;
    vec3 finalCol=mix(dayCol,nightCol,csNight);
    finalCol=mix(finalCol,vec3(.09,.11,.14),mull*.86);
    outgoingLight=finalCol;`);

  // 8. Flush Central Vertical Glazed Strip (dark reflective silver-blue curtain wall with internal stairs, 15.jpg & 17.jpg)
  m.seamGlass=shade(std(0x1e364e,.06,.24),"seam-glass-r2",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q);
    vec2 cell=floor(vec2(q.x/1.35,hkPos.y/3.06)),f=fract(vec2(q.x/1.35,hkPos.y/3.06));
    float s1=hsHash(cell+23.);
    vec3 pn=normalize(n+(vec3(s1-.5,hsHash(cell+7.)-.5,0.))*.04);
    vec3 refl=reflect(ray,pn);
    float skyH=clamp(refl.y*.5+.5,0.,1.);
    vec3 skyMir=mix(vec3(.38,.52,.68),vec3(.74,.85,.95),smoothstep(.42,.88,skyH));
    vec3 env=mix(hsStreet(hkPos,refl),skyMir,.58);
    float fres=.28+.68*pow(1.-abs(dot(pn,ray)),2.8);
    float st=abs(f.y-abs(fract(q.x/4.2+cell.y*.5)-.5)*1.65);
    float stairBeam=1.-smoothstep(.08,.15,st);
    float grid=max(csLine(min(f.x,1.-f.x)*1.35,.055,fw),csLine(min(f.y,1.-f.y)*3.06,.075,fw));
    vec3 inside=mix(vec3(.04,.06,.09),vec3(.22,.24,.26),stairBeam*.62);
    vec3 dayC=mix(inside,env*(.86+.24*s1),clamp(fres*.88,.26,.88));
    vec3 nightC=mix(vec3(.03,.04,.065),vec3(.58,.54,.46),stairBeam*.45+.16);
    outgoingLight=mix(mix(dayC,nightC,csNight),vec3(.08,.09,.11),grid*.90);`);

  // 9. Ground-Floor Crystal Clear Storefront & Flagship Atrium Glazing
  m.shopGlass=new T.MeshStandardMaterial({color:0x1b2c38,roughness:.05,metalness:.08,transparent:true,opacity:.28,depthWrite:false});
  shade(m.shopGlass,"shop-glass-r2",`
    vec3 n=csN,ray=hsRay();
    float fres=.05+.64*pow(1.-abs(dot(n,ray)),3.6);
    vec3 env=hsStreet(hkPos,reflect(ray,n));
    outgoingLight=env*fres*hkStrength*(1.-.78*csNight)+vec3(.025,.035,.045);
    diffuseColor.a=clamp(fres*.74+.10,.12,.78);
    outgoingLight/=diffuseColor.a;`);

  // 10. Translucent Teal-Green Frosted Glass (MTR Exit D1 enclosed lift pavilion wing walls! 06.jpg)
  m.tealGlass=new T.MeshStandardMaterial({color:0x6ea6a0,roughness:.24,metalness:.06,transparent:true,opacity:.76});
  shade(m.tealGlass,"teal-glass",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q);
    float fres=.12+.55*pow(1.-abs(dot(n,ray)),3.2);
    vec3 env=hsSoft(hkPos,reflect(ray,n),.22);
    float frost=.93+.10*hsValue(q*28.);
    float seam=csLine(min(fract(q.y/1.25),1.-fract(q.y/1.25))*1.25,.012,fw);
    vec3 baseC=vec3(.34,.56,.54)*frost*(1.-.35*seam);
    ${HOLD}outgoingLight=mix(outgoingLight*frost*(1.-.35*seam),env*vec3(.78,.94,.92),fres*.45);
    if(csNight>.5)outgoingLight+=baseC*.32;`);

  // 11. Specular Brushed Stainless Steel, Reflective Metal Ceilings & Smooth SE Canopy Metal (HK_PROPS.street!)
  m.steelMat=street.steel(std(0xc8ced6,.24,.82),{tint:[.74,.77,.80],blur:.08,wave:.02,grain:.55,key:"cwb-steel-r2"});
  m.steelMirror=street.steel(std(0x9ea5ae,.16,.88),{tint:[.62,.65,.69],blur:.06,wave:.015,grain:.40,key:"cwb-mirror-r2"});
  m.canopyMetal=street.steel(std(0xc9cfd6,.28,.70),{tint:[.72,.75,.78],blur:.11,wave:.02,grain:.42,key:"cwb-canopy-r2"});
  m.bronzeDark=street.steel(std(0x202329,.34,.52),{tint:[.15,.16,.18],blur:.16,wave:.02,grain:.25,key:"cwb-bronze-r2"});
  // Fine linear-strip silver aluminum slat ceiling under Old Wing entrance canopy & soffit (Finding #29 / 20.jpg!)
  m.stripMetalCeiling=shade(std(0xd8dde3,.28,.34),"strip-metal-ceiling-r3",`
    vec3 n=csN,ray=hsRay();vec2 q=hkPos.xz;float fw=csFine(q);
    vec2 dir=normalize(vec2(-0.283,-0.959));
    vec2 perp=vec2(0.959,-0.283);
    float pitch=.11;
    float sCoord=dot(q,dir)/pitch;
    float id=floor(sCoord),f=fract(sCoord),d=min(f,1.-f)*pitch;
    float gap=csLine(d,.016,fw);
    float crossJ=csLine(min(fract(dot(q,perp)/2.4),1.-fract(dot(q,perp)/2.4))*2.4,.009,fw);
    float slatVar=.93+.12*hsHash(vec2(id,7.));
    float profile=.90+.16*sin(f*3.14159);
    vec3 r=reflect(ray,n);
    float sheen=.92+.18*smoothstep(-.4,.6,r.y);
    vec3 tone=vec3(.96,.97,.99)*slatVar*profile*sheen*(1.-.68*gap)*(1.-.26*crossJ);
    ${HOLD}outgoingLight*=tone;
    outgoingLight=max(outgoingLight,diffuseColor.rgb*tone*.56);
    outgoingLight+=hsSoft(hkPos,r,.16)*(.05+.18*pow(1.-abs(dot(n,ray)),3.))*hkStrength*(1.-.75*csNight);
    if(csNight>.5)outgoingLight+=diffuseColor.rgb*tone*vec3(.30,.28,.24);`);

  // 12. Natural Stones & Clean Indoor/Outdoor Flooring Separation!
  m.graniteBase=street.granite();
  // Fine-speckled warm brown-taupe Old Wing granite with tight hairline joints (20.jpg!)
  m.graniteWarm=shade(std(0x978674,.52,.05),"granite-warm-r2",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q),near=1.-smoothstep(.002,.02,fw);
    vec2 sz=vec2(.88,.60),g=q/sz,id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float h=hsHash(id+5.),speck1=hsHash(floor(q*220.)),speck2=hsHash(floor(q*440.)+19.);
    float j=csLine(min(d.x,d.y),.0055,fw);
    vec3 c=mix(vec3(.92,.88,.82),vec3(1.06,1.01,.95),h)*(.92+.14*hsValue(q*9.));
    c*=1.+mix(.10,.28,near)*(speck1*.65+speck2*.35-.5);
    c*=1.-.34*j;
    float fres=pow(1.-abs(dot(n,ray)),4.);
    ${HOLD}outgoingLight*=c;
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.16)*(.02+.12*fres)*hkStrength*(1.-.8*csNight);`);

  m.graniteBlack=shade(std(0x1b1e24,.22,.14),"granite-black-r2",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q),near=1.-smoothstep(.003,.02,fw);
    vec2 sz=vec2(1.10,.78),g=q/sz,id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float h=hsHash(id+19.),j=csLine(min(d.x,d.y),.008,fw);
    float fres=pow(1.-abs(dot(n,ray)),3.6);
    vec3 base=diffuseColor.rgb*(.82+.28*h+near*.16*(hsHash(floor(q*180.))-.5))*(1.-.50*j);
    outgoingLight=base*(dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01))+hsSoft(hkPos,reflect(ray,n),.10)*(.04+.32*fres)*hkStrength*(1.-.75*csNight);`);

  // Deep Dark Warm-Grey Veined Polished Marble (Lockhart Rd flagship boutique! 08.jpg!)
  m.darkMarble=shade(std(0x5c5956,.20,.08),"dark-marble",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q);
    vec2 sz=vec2(1.45,1.45),g=q/sz,id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float h=hsHash(id+7.),ang=.52+(h-.5)*.95;
    vec2 v=mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*(q+h*17.);
    v.x+=.24*hsValue(v*2.0+h*9.);
    float w1=hsValue(v*vec2(3.4,.52)),veinLight=pow(1.-abs(2.*w1-1.),9.);
    float w2=hsValue(v*vec2(5.2,.80)+4.1),veinDark=pow(1.-abs(2.*w2-1.),7.);
    float j=csLine(min(d.x,d.y),.006,fw);
    vec3 c=mix(vec3(.84,.81,.77),vec3(1.36,1.32,1.26),veinLight*.72);
    c=mix(c,vec3(.42,.40,.39),veinDark*.48)*(.94+.10*(h-.5))*(1.-.38*j);
    float fres=pow(1.-abs(dot(n,ray)),3.2);
    ${HOLD}outgoingLight*=c;
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.09)*(.04+.28*fres)*hkStrength*(1.-.70*csNight);
    if(csNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.36,.32,.26);`);

  // Polished Pale Interior Marble / Stone Floor (clean indoor floor — ZERO outdoor red bricks inside!)
  m.indoorStone=shade(std(0xe4ddd2,.28,.05),"indoor-stone",`
    vec2 q=hkPos.xz;float fw=csFine(q);
    vec2 sz=vec2(.90,.90),g=q/sz,id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float h=hsHash(id+3.),j=csLine(min(d.x,d.y),.006,fw);
    vec3 c=vec3(.96+.06*(h-.5)+.04*(hsValue(q*3.5)-.5))*(1.-.28*j);
    ${HOLD}outgoingLight*=c;
    if(csNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.42,.36,.28);`);

  // Dark-Grey Flamed Granite Entrance Threshold (Old Wing 20.jpg & New Wing 14.jpg!)
  m.stoneDarkFloor=shade(std(0x3a3d42,.58,.06),"stone-dark-floor",`
    vec2 q=hkPos.xz;float fw=csFine(q),near=1.-smoothstep(.003,.02,fw);
    vec2 sz=vec2(.80,.60),g=q/sz,id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float j=csLine(min(d.x,d.y),.007,fw);
    outgoingLight*=(.90+.14*hsHash(id)+near*.18*(hsHash(floor(q*180.))-.5))*(1.-.42*j);`);

  // Weathered Architectural Concrete (West flank wall 267° — tie holes, seams & realistic rainwater streaking!)
  m.westConcrete=shade(std(0xc8c7c2,.84,.03),"west-concrete",`
    vec3 n=csN;vec2 q=csFace(hkPos,n);float fw=csFine(q),near=1.-smoothstep(.003,.02,fw);
    vec2 sz=vec2(2.40,1.60),g=q/sz,id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float h=hsHash(id+11.),j=max(csLine(d.x,.016,fw),csLine(d.y,.014,fw));
    float streak=smoothstep(.48,.82,hsValue(vec2(q.x*3.5,q.y*.18))*.6+hsValue(vec2(q.x*11.,q.y*.5))*.4);
    float tie=1.-smoothstep(.022,.038,length((f-vec2(.5,.5))*sz));
    vec3 c=vec3(.93+.09*(h-.5))*(1.-.18*streak-.38*j-.35*tie*near)*(1.+near*.10*(hsValue(q*45.)-.5));
    ${HOLD}outgoingLight*=c;`);

  // 13. Louvers, Rooftop Waterproof Membrane, Mechanical Housing & Chiller Units
  m.louverDark=shade(std(0x363b42,.55,.22),"louver-dark",`
    vec3 n=csN;vec2 q=csFace(hkPos,n);float fw=csFine(q);
    float k=fract(hkPos.y/.14),blade=mix(smoothstep(0.,.18,k)*(1.-smoothstep(.58,.82,k)),.5,smoothstep(.04,.14,fw));
    float mull=csLine(min(fract(q.x/1.8),1.-fract(q.x/1.8))*1.8,.04,fw);
    outgoingLight*=mix(.26,1.15,blade)*(1.-.5*mull)*(.90+.18*hsHash(floor(vec2(q.x/1.8,hkPos.y/2.8))));`);

  // Subtle recessed buff-grey wall slot material (East Point Rd 2 subtle vertical reveals, 09.jpg!)
  m.slotBuff=shade(std(0x8a847b,.72,.06),"slot-buff",`
    vec3 n=csN;vec2 q=csFace(hkPos,n);
    float k=fract(hkPos.y/.12),blade=.72+.32*smoothstep(0.,.25,k)*(1.-smoothstep(.55,.85,k));
    ${HOLD}outgoingLight*=blade*(.90+.12*hsValue(q*3.));`);

  m.louverLight=shade(std(0xd6dadf,.48,.20),"louver-light",`
    vec3 n=csN;vec2 q=csFace(hkPos,n);float fw=csFine(q);
    float k=fract(hkPos.y/.11),blade=mix(smoothstep(0.,.18,k)*(1.-smoothstep(.55,.80,k)),.60,smoothstep(.03,.11,fw));
    float gx=csLine(min(fract(q.x/1.65),1.-fract(q.x/1.65))*1.65,.038,fw);
    float gy=csLine(min(fract(q.y/1.35),1.-fract(q.y/1.35))*1.35,.038,fw);
    ${HOLD}outgoingLight*=mix(.62,1.08,blade)*(1.-.38*max(gx,gy));`);

  // Prominent 2-storey Grey Vertical MEP Louver Band (New Wing North & West Crown, 19.jpg!)
  m.louverVert=shade(std(0x88909a,.48,.24),"louver-vert-r2",`
    vec3 n=csN;vec2 q=csFace(hkPos,n);float fw=csFine(q);
    float k=fract(q.x/.16),blade=mix(smoothstep(0.,.22,k)*(1.-smoothstep(.58,.82,k)),.55,smoothstep(.04,.16,fw));
    float bar=csLine(min(fract(q.y/1.8),1.-fract(q.y/1.8))*1.8,.05,fw);
    ${HOLD}outgoingLight*=mix(.36,1.12,blade)*(1.-.45*bar);`);

  m.roofDeck=shade(std(0x6d7278,.90,.03),"roof-deck",`
    vec2 q=hkPos.xz;float fw=csFine(q),near=1.-smoothstep(.005,.04,fw);
    vec2 g=q/3.6,f=fract(g),d=min(f,1.-f)*3.6;
    float a=hsValue(q*.35),b=hsValue(q*1.8+4.),puddle=smoothstep(.60,.82,a*.6+b*.4);
    float seam=csLine(min(d.x,d.y),.022,fw);
    vec3 c=vec3(.78+.32*a+.12*(b-.5))*(1.-.32*puddle)*(1.-.35*seam)*(1.+near*.12*(hsHash(floor(q*60.))-.5));
    outgoingLight*=c;`);

  m.roofLight=shade(std(0xc2c6cc,.74,.06),"roof-light",`
    vec3 n=csN;vec2 q=csFace(hkPos,n);float fw=csFine(q);
    float j=csLine(min(fract(q.x/2.4),1.-fract(q.x/2.4))*2.4,.016,fw);
    float streak=smoothstep(.52,.84,hsValue(vec2(q.x*3.5,q.y*.25)));
    ${HOLD}outgoingLight*=(.90+.14*hsValue(q*.7))*(1.-.16*streak)*(1.-.35*j)*mix(1.,.78,smoothstep(.5,.9,n.y));`);

  m.frpGrey=shade(std(0xbcc2c8,.60,.08),"frp-grey",`
    vec3 n=csN;vec2 q=csFace(hkPos,n);
    outgoingLight*=(.88+.20*hsValue(q*2.2))*mix(.76,1.08,smoothstep(-.5,.7,n.y));`);

  m.chillerGreen=shade(std(0x289468,.44,.14),"chiller-green",`
    vec2 q=hkPos.xz+hkPos.y;outgoingLight*=.86+.24*hsValue(q*3.5);`);

  // Compact light-blue rooftop chiller units on narrow West MEP annex (15.jpg!)
  m.chillerBlue=shade(std(0x6ea8d6,.48,.16),"chiller-blue-r2",`
    vec3 n=csN;vec2 q=csFace(hkPos,n);float fw=csFine(q);
    float j=csLine(min(fract(q.x/1.2),1.-fract(q.x/1.2))*1.2,.014,fw);
    ${HOLD}outgoingLight*=(.88+.18*hsValue(q*1.8))*(1.-.32*j);`);

  // 14. Brand, MTR & Warm Interior Emissive Materials
  m.mtrRed=shade(std(0xa6192e,.42,.10),"mtr-red",`outgoingLight*=.92+.12*hsValue(hkPos.xy*4.);`);
  m.mitsuRed=shade(std(0xd81e26,.34,.12),"mitsu-red",`outgoingLight*=.94+.10*hsValue(hkPos.xy*5.);`);
  // Deep rich royal-navy by day (04.jpg, 09.jpg), vibrant cobalt with strong warm wall glow by night (01.jpg, 07.jpg)!
  m.sogoBlue=regGlow(std(0x0b43a8,.26,.16,{emissive:0x1064e8,emissiveIntensity:0.20}),0.20,2.10);
  m.whiteRingBack=regGlow(std(0xfaf8f2,.30,.02,{emissive:0xfff6e0,emissiveIntensity:0.35}),0.35,1.45);
  m.lobbyGlow=regGlow(std(0xfff0d2,.36,.02,{emissive:0xf8cf82,emissiveIntensity:0.86}),0.86,1.90);
  m.soffitWarm=regGlow(std(0xe8d8be,.48,.10,{emissive:0xffcf78,emissiveIntensity:0.46}),0.46,1.72);
  m.ledStrip=regGlow(std(0xfff4d8,.22,.02,{emissive:0xffdf96,emissiveIntensity:0.82}),0.82,2.30);
  m.redCarpet=shade(std(0x981c24,.92,.01),"red-carpet",`outgoingLight*=.86+.22*hsValue(hkPos.xz*12.);`);
  m.innerDark=shade(std(0x1b1e24,.90,.04),"inner-dark",`outgoingLight*=.86+.2*hsValue(hkPos.xy*3.);`);
  m.woodWarm=shade(std(0x7c5434,.54,.05),"wood-warm",`vec3 n=csN;vec2 q=csFace(hkPos,n);outgoingLight*=.86+.26*hsValue(vec2(q.x*2.5,q.y*16.));`);

  // Enhanced warm-white radial backlit wall-wash halo behind 3D navy SOGO letters & emblems (01.jpg, 07.jpg, 16.jpg!)
  const haloTex=hk.canvas(256,128,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    const g=c.createRadialGradient(w*.5,h*.5,6,w*.5,h*.5,w*.50);
    g.addColorStop(0.0,"rgba(255,250,224,0.92)");
    g.addColorStop(0.45,"rgba(255,234,178,0.48)");
    g.addColorStop(0.78,"rgba(255,216,142,0.16)");
    g.addColorStop(1.0,"rgba(255,210,130,0.0)");
    c.fillStyle=g;c.fillRect(0,0,w,h);
  });
  haloTex.colorSpace=T.SRGBColorSpace;
  m.haloGlow=new T.MeshBasicMaterial({map:haloTex,transparent:true,opacity:0.48,depthWrite:false,side:T.DoubleSide});
  glows.push([{get emissiveIntensity(){return m.haloGlow.opacity;},set emissiveIntensity(v){m.haloGlow.opacity=v;}},0.48,0.98]);

  const canvasMat=(w,h,paint,{rough=.42,metal=.04,dayGlow=0,nightGlow=0,emissiveColor=0xffffff,transparent=false,alphaTest=0}={})=>{
    const tex=hk.canvas(w,h,paint);
    tex.colorSpace=T.SRGBColorSpace;
    tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
    tex.anisotropy=8;
    const mat=new T.MeshStandardMaterial({
      map:tex,roughness:rough,metalness:metal,transparent,alphaTest,
      ...(dayGlow||nightGlow?{emissive:new T.Color(emissiveColor),emissiveMap:tex,emissiveIntensity:dayGlow}:{})
    });
    if(dayGlow||nightGlow) glows.push([mat,dayGlow,nightGlow]);
    return mat;
  };

  S.m=m;
  S.street=street;
  S.shade=shade;
  S.std=std;
  S.DECL=DECL;
  S.HOLD=HOLD;
  S.regGlow=regGlow;
  S.canvasMat=canvasMat;
  S.setNight=on=>{
    night.value=on?1:0;
    for(const [mat,d,n] of glows) mat.emissiveIntensity=on?n:d;
  };
  return S;
};
