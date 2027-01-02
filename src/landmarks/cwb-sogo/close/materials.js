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

  // 1. Tower Pearl-White Composite Aluminum Cladding (spandrels, unified crown parapet — calibrated anodized sheen, crisp joints & subtle streaks)
  m.alumWhite=shade(std(0xdce0e4,.38,.22),"alum-white-r5",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q),near=1.-smoothstep(.003,.04,fw);
    vec2 sz=abs(n.y)>.68?vec2(1.4,1.4):vec2(2.05,1.22);
    vec2 g=q/sz,id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float h=hsHash(id+floor(n.xz*5.)*7.);
    float j=max(csLine(d.x,.016,fw),csLine(d.y,.012,fw));
    vec3 r=reflect(ray,n);
    float fres=pow(1.-abs(dot(n,ray)),3.2);
    float sheen=.90+.18*smoothstep(-.2,.7,r.y);
    float c1=hsValue(vec2(q.x*3.6,2.)),c2=hsValue(vec2(q.x*11.5,q.y*.26));
    float streak=smoothstep(.50,.84,c1*.55+c2*.45)*step(abs(n.y),.6);
    float soffitDark=mix(1.,.78,smoothstep(.25,.85,-n.y));
    float topCapDark=mix(1.,.84,smoothstep(.45,.90,n.y));
    float micro=(hsValue(q*vec2(14.,90.))-.5)*.085+(hsHash(floor(q*60.))-.5)*.055;
    vec3 tone=vec3(.965+.065*(h-.5))*sheen*soffitDark*topCapDark;
    tone*=1.-.10*streak*(.45+.55*hsValue(q*.22+3.));
    tone*=1.-.52*j;
    tone*=1.+mix(.30,1.,near)*micro;
    ${HOLD}outgoingLight*=tone;
    outgoingLight+=hsSoft(hkPos,r,.18)*(.03+.14*fres)*hkStrength*(1.-.80*csNight);
    if(csNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.12,.14,.18)*(.4+.6*max(n.y*.5+.5,0.));`);

  // 2. Slim Dark Anodized Window Reveal / Trim
  m.alumDark=shade(std(0x2f353e,.38,.44),"alum-dark",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q);
    vec3 r=reflect(ray,n);float fres=pow(1.-abs(dot(n,ray)),3.);
    float j=csLine(min(fract(q.x/2.15),1.-fract(q.x/2.15))*2.15,.012,fw);
    outgoingLight*=(.88+.16*hsValue(q*2.5))*(1.-.38*j);
    outgoingLight+=hsSoft(hkPos,r,.12)*(.06+.24*fres)*hkStrength*(1.-.82*csNight);`);

  // 3. Hennessy Road Anodized White Aluminum Cladding Panels (calibrated #c1c5c9 albedo, crisp vertical panel seams, fine anodized micro-grain & rainwater streaks below LED! #37 / 02.jpg, 03.jpg, 07.jpg)
  m.whitePanel=shade(std(0xd8dde2,.36,.20),"white-panel-r5b",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q),near=1.-smoothstep(.003,.055,fw);
    vec2 sz=vec2(2.05,2.95),g=q/sz,id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float h=hsHash(id+vec2(13.,7.)),h2=hsHash(vec2(id.x,29.));
    // Crisp architectural vertical shadow joint + subtle hairline horizontal sub-panel seam
    float jv=csLine(d.x,.020,fw),jh=csLine(d.y,.009,fw);
    // Delicate rainwater streaking descending from giant LED screen bottom (y = 10.6 m) & Mitsubishi sign brackets
    float dripZone=smoothstep(4.6,10.55,hkPos.y);
    float s1=hsValue(vec2(q.x*3.4,1.7)),s2=hsValue(vec2(q.x*11.0,q.y*.38)),s3=hsValue(vec2(q.x*24.0,q.y*.9));
    float streak=smoothstep(.44,.80,s1*.44+s2*.36+s3*.20)*(.38+.62*dripZone);
    // Multi-scale anodized brushed-metal micro-grain readable at both 3 m and 18 m street distance (02.jpg, 03.jpg, 132°)
    float grain=(hsValue(q*vec2(10.,28.))-.5)*.18+(hsValue(q*vec2(24.,24.)+3.1)-.5)*.15+(hsValue(q*vec2(18.,95.))-.5)*.11+(hsHash(floor(q*45.))-.5)*.08;
    float topShadow=mix(.85,1.,smoothstep(10.60,9.55,hkPos.y));
    vec3 r=reflect(ray,n);
    float fres=pow(1.-abs(dot(n,ray)),3.2);
    float oilCan=.96+.075*hsValue(q*.9+h2*5.);
    vec3 tone=vec3(.975+.075*(h-.5))*topShadow*oilCan;
    tone*=1.-.12*streak;
    tone*=1.-.62*jv-.20*jh;
    tone*=1.+mix(.62,1.,near)*grain;
    ${HOLD}outgoingLight*=tone;
    outgoingLight+=hsSoft(hkPos,r,.16)*(.035+.16*fres)*hkStrength*(1.-.80*csNight);
    if(csNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.22,.24,.28);`);

  // 4. Neutral Light Grey-Stone Fine Horizontal Fluted Micro-Mosaic Tiles (SE SOGO Crown Wall, East Point Rd & NE 3.5-Storey Podium! #40 / 01, 02, 04, 07, 09, 12, 16)
  m.mosaicBuff=shade(std(0xdad8d4,.48,.08),"mosaic-buff-r5b",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q),near=1.-smoothstep(.0015,.055,fw);
    // Crisp horizontal-course 56 x 24 mm micro-mosaic strip tiles + readable 88 mm architectural horizontal course ribbing (matches 07.jpg & 02.jpg!)
    vec2 sz=vec2(.056,.024),g=q/sz,id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float h=hsHash(id),h2=hsHash(id+37.),rowVar=hsHash(vec2(id.y,11.));
    float groutH=csLine(d.y,.0055,fw),groutV=csLine(d.x,.0040,fw);
    float grout=max(groutH,groutV*.72);
    // Rhythmic horizontal micro-mosaic banding visible cleanly at 18 m street distance (02.jpg & 07.jpg horizontal lines behind SOGO!)
    float bandF=fract(hkPos.y/.086),bandId=floor(hkPos.y/.086);
    float bandGroove=csLine(min(bandF,1.-bandF)*.086,.014,fw);
    float bandTone=(hsHash(vec2(bandId,19.))-.5)*.028+sin(bandF*6.28318)*.052;
    float tileMid=(hsValue(q*vec2(18.,38.))-.5)*.075;
    // Subtle architectural expansion joints & light weathering streaks
    float bigJ=csLine(min(fract(q.x/3.2),1.-fract(q.x/3.2))*3.2,.010,fw);
    float streak=smoothstep(.54,.86,hsValue(vec2(q.x*4.4,q.y*.22))*.58+hsValue(vec2(q.x*13.,q.y*.60))*.42);
    float bevel=mix(.88,1.10,smoothstep(.15,.85,f.y));
    vec3 tone=vec3(.97+.025*(hsValue(q*.65)-.5)+.025*(rowVar-.5));
    float mosaicVis=mix(.55,1.0,near);
    tone*=1.+mosaicVis*(.16*(h-.5)-.34*grout)*bevel+bandTone-.20*bandGroove+tileMid;
    tone*=1.-.10*bigJ-.05*streak;
    tone*=mix(1.,.80,smoothstep(.3,.9,-n.y));
    vec3 r=reflect(ray,n);
    float glaze=.035+.11*pow(1.-abs(dot(n,ray)),3.)*(.7+.5*h2);
    ${HOLD}outgoingLight*=tone;
    outgoingLight+=hsSoft(hkPos,r,.20)*glaze*hkStrength*(1.-.75*csNight);
    if(csNight>.5)outgoingLight+=diffuseColor.rgb*vec3(.30,.28,.24);`);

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

  // 7. DEEP DARK REFLECTIVE RIBBON CURTAIN-WALL GLAZING (HK_PROPS.rooms + HK_PROPS.cladding! Zarad0X #1 & #2)
  //    Calibrated against 2021-06 high view (15.jpg) & 2026-04 corner view (04.jpg):
  //    Deep dark tinted ribbon glass mirroring opposing Causeway Bay towers (#26323f, ~40-65 m tall across 26 m streets)
  //    on lower/mid bands and luminous cool overcast sky (#acc2d4) on upper/angled bands, with razor-thin dark 22 mm
  //    glass-matched joints, realistic per-pane tilt/bow steps & real office interiors/blinds lighting up at night!
  const rooms=window.HK_PROPS.rooms({hk,seed:"cwb-sogo"});
  const clad=window.HK_PROPS.cladding({hk,across:26,roofs:52,seed:"cwb-sogo"});
  const aged=window.HK_PROPS.weather({hk,ground:0.14,seed:"cwb-sogo"});

  m.towerGlass=std(0x0f1318,.08,.18);
  rooms(m.towerGlass,"office",{
    lit:.08,power:1.05,depth:7.5,mirror:0.0,cell:[2.4,3.06],
    wall:[.34,.36,.38],floor:[.14,.16,.19],glass:[.20,.23,.26],lamp:[1.0,.90,.74]
  });
  clad.glass(m.towerGlass,{
    sky:"#b2bec8",town:"#32363b",up:"#64727e",mirror:.78,
    pane:[1.45,3.06],at:[0,41.0],joint:22,line:"#0c1015",tilt:.45,bow:.65,across:26,roofs:52
  });

  // 8. Flush Central Vertical Glazed Strip (dark reflective curtain wall connecting both wings, 15.jpg & 17.jpg)
  m.seamGlass=std(0x0c1015,.08,.18);
  rooms(m.seamGlass,"hall",{
    lit:.14,power:.85,depth:6.0,mirror:0.0,cell:[2.0,3.06],
    wall:[.26,.28,.31],floor:[.13,.15,.18],glass:[.18,.21,.24],lamp:[.96,.86,.70]
  });
  clad.glass(m.seamGlass,{
    sky:"#a2b0bc",town:"#282d33",up:"#586672",mirror:.78,
    pane:[1.35,3.06],at:[0,41.0],joint:26,line:"#0a0d11",tilt:.32,bow:.45,across:26,roofs:52
  });

  // Ultra-slim dark glass-matched recessed ribbon mullions (blends seamlessly into dark glass ribbon! Zarad0X #1)
  m.glassMullion=shade(std(0x131b24,.24,.30),"glass-mullion-r5",`
    vec3 n=csN,ray=hsRay();float fres=pow(1.-abs(dot(n,ray)),3.);
    outgoingLight*=.90+.12*hsValue(hkPos.xy*2.);
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.12)*(.05+.20*fres)*hkStrength*(1.-.85*csNight);`);

  // 9. Ground-Floor Crystal Clear Storefront & Flagship Atrium Glazing
  m.shopGlass=new T.MeshStandardMaterial({color:0x1b2c38,roughness:.05,metalness:.08,transparent:true,opacity:.28,depthWrite:false});
  shade(m.shopGlass,"shop-glass-r2",`
    vec3 n=csN,ray=hsRay();
    float fres=.05+.64*pow(1.-abs(dot(n,ray)),3.6);
    vec3 env=hsStreet(hkPos,reflect(ray,n));
    outgoingLight=env*fres*hkStrength*(1.-.78*csNight)+vec3(.025,.035,.045);
    diffuseColor.a=clamp(fres*.74+.10,.12,.78);
    outgoingLight/=diffuseColor.a;`);

  // 9b. Crystal-Clear Reflective Tempered Viewing Window Glass (MTR Exit D1 twin lift doors! #35 / 06.jpg & 08.jpg)
  m.liftWindowGlass=new T.MeshStandardMaterial({color:0x102430,roughness:.04,metalness:.14,transparent:true,opacity:.36,depthWrite:false});
  shade(m.liftWindowGlass,"lift-window-glass-r6b",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);
    float fres=.16+.72*pow(1.-abs(dot(n,ray)),2.6);
    vec3 env=hsStreet(hkPos,reflect(ray,n));
    // Crisp glossy diagonal sky/building specular reflection sheen across twin tempered lift window panes (06.jpg!)
    float diag=q.x*0.92+q.y*0.58;
    float s1=smoothstep(.54,.78,sin(diag*5.8)*0.5+0.5)*0.52;
    float s2=smoothstep(.74,.90,sin(diag*14.0+1.1)*0.5+0.5)*0.34;
    float glare=(s1+s2)*(1.-.65*csNight);
    outgoingLight=(env*fres*1.25+vec3(.86,.93,1.0)*glare)*hkStrength+vec3(.02,.04,.05);
    diffuseColor.a=clamp(fres*.52+glare*.42+.14,.22,.64);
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

  // 11. Specular Bright Brushed Architectural Stainless Steel & SE Canopy Metal (street.steel real hsSoft reflection + razor-straight panel joints + rich pewter-to-chrome metallic contrast! #37, #42 & #35 / 06.jpg, 07.jpg & 42°)
  m.steelMat=street.steel(std(0xb8c0c9,.18,.92),{
    tint:[.70,.73,.76],blur:.038,wave:.020,grain:.85,key:"cwb-steel-r6b",
    body:`
      // Axis-aligned un-wobbled surface coordinates so architectural stainless panel joints stay razor-straight!
      vec2 axSp=abs(mn.y)>.68?hkPos.xz:(abs(mn.x)>abs(mn.z)?vec2(hkPos.z,hkPos.y):vec2(hkPos.x,hkPos.y));
      float b1=hsValue(vec2(axSp.x*3.5,axSp.y*135.));
      float b2=hsValue(vec2(axSp.x*1.5,axSp.y*46.));
      mir*=.90+.22*(b1*.6+b2*.4);
      vec2 sg=axSp/vec2(1.28,1.45),sid=floor(sg),sf=fract(sg),sd=min(sf,1.-sf)*vec2(1.28,1.45);
      float sfw=max(length(fwidth(axSp)),1e-4);
      mir*=.92+.16*hsHash(sid+vec2(11.,23.));
      hsJoint(min(sd.x,sd.y),.008,sfw)
      // High-contrast metallic horizon chrome band & warm dark-pewter curved soffit reflection (matches 06.jpg curved hood & 42° shaft!)
      vec3 rr=reflect(ray,mn);
      float hiBand=pow(max(0.,1.-abs(rr.y-.20)*3.2),2.8);
      mir+=vec3(.48,.51,.55)*hiBand;
      float lowBounce=smoothstep(.10,-.58,rr.y);
      mir=mix(mir,mir*vec3(.52,.47,.44)+vec3(.04,.035,.032),lowBounce*.62);`
  });
  m.steelMirror=street.steel(std(0x9ea5ae,.14,.90),{tint:[.58,.62,.66],blur:.04,wave:.02,grain:.45,key:"cwb-mirror-r5"});
  m.canopyMetal=street.steel(std(0xc2c8d0,.20,.90),{
    tint:[.74,.77,.80],blur:.048,wave:.018,grain:.80,key:"cwb-canopy-r6b",
    body:`
      vec2 axSp=abs(mn.y)>.62?hkPos.xz:(abs(mn.x)>abs(mn.z)?vec2(hkPos.z,hkPos.y):vec2(hkPos.x,hkPos.y));
      float b1=hsValue(vec2(axSp.x*3.5,axSp.y*120.));
      float b2=hsValue(vec2(axSp.x*1.6,axSp.y*40.));
      mir*=.91+.20*(b1*.6+b2*.4);
      float rib=abs(fract(axSp.x/1.05+.5)-.5)*1.05;
      float sfw=max(length(fwidth(axSp)),1e-4);
      mir*=.92+.16*hsHash(vec2(floor(axSp.x/1.05),7.));
      hsJoint(rib,.012,sfw)
      vec3 rr=reflect(ray,mn);
      float hiBand=pow(max(0.,1.-abs(rr.y-.26)*2.8),2.6);
      mir+=vec3(.42,.45,.48)*hiBand;
      float lowBounce=smoothstep(.08,-.55,rr.y);
      mir=mix(mir,mir*vec3(.64,.60,.57)+vec3(.06,.055,.05),lowBounce*.48);`
  });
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

  // Light Grey-Beige Diagonally-Veined Natural Polished Marble Frieze (Lockhart Rd flagship boutique next to MTR D1! #39 & #34 / 08.jpg!)
  m.darkMarble=shade(std(0xc4beb4,.22,.06),"light-veined-marble-r5",`
    vec3 n=csN,ray=hsRay();vec2 q=csFace(hkPos,n);float fw=csFine(q);
    vec2 sz=vec2(1.25,1.25),g=q/sz,id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float h=hsHash(id+7.),ang=.68+(h-.5)*.28;
    vec2 v=mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*(q+h*7.3);
    v.x+=.34*hsValue(v*1.7+h*5.)+.12*hsValue(v*4.8);
    // Bold crisp diagonal dark-grey charcoal & pale-ivory Calacatta/Arabescato marble veins clearly readable on shaded -Z facade!
    float w1=hsValue(v*vec2(2.6,.48)),veinDark=pow(1.-abs(2.*w1-1.),4.2);
    float w2=hsValue(v*vec2(4.4,.75)+3.7),veinFine=pow(1.-abs(2.*w2-1.),5.5);
    float w3=hsValue(v*vec2(1.9,.38)+8.2),veinLight=pow(1.-abs(2.*w3-1.),5.0);
    float j=csLine(min(d.x,d.y),.008,fw);
    vec3 c=mix(vec3(.96,.94,.90),vec3(1.14,1.12,1.08),veinLight*.65);
    c=mix(c,vec3(.50,.48,.46),veinDark*.56);
    c=mix(c,vec3(.64,.62,.59),veinFine*.38);
    c*=(.95+.10*(h-.5))*(1.-.42*j);
    // Warm-white architectural top & bottom perimeter cove light wash reflected across the marble slabs (08.jpg!)
    float coveGlow=smoothstep(.65,.0,abs(hkPos.y-5.25))+smoothstep(.65,.0,abs(hkPos.y-3.90));
    float fres=pow(1.-abs(dot(n,ray)),3.0);
    ${HOLD}outgoingLight*=c;
    outgoingLight+=diffuseColor.rgb*c*vec3(.34,.32,.28)*(.52+.55*coveGlow);
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.08)*(.06+.32*fres)*hkStrength*(1.-.65*csNight);
    if(csNight>.5)outgoingLight+=diffuseColor.rgb*c*vec3(.44,.40,.34);`);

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
  // Zarad0X #3: Calibrated medium cerulean blue by day (02.jpg, 03.jpg, 04.jpg), glowing luminous sky-blue by night (01.jpg, 07.jpg)!
  m.sogoBlue=std(0x2472bc,.36,.06,{emissive:0x2a7cc8,emissiveIntensity:0.06});
  m.whiteRingBack=regGlow(std(0xfaf8f2,.30,.02,{emissive:0xfff6e0,emissiveIntensity:0.28}),0.28,1.40);
  m.lobbyGlow=regGlow(std(0xfff0d2,.36,.02,{emissive:0xf8cf82,emissiveIntensity:0.86}),0.86,1.90);
  // Warm self-illuminated cream-ivory interior mall wall & ceiling material for double-height SE atrium (NEVER turns pitch-black under AO! #38 & #34)
  m.atriumWall=regGlow(std(0xf6efe2,.42,.04,{emissive:0xffecd0,emissiveIntensity:0.46}),0.46,1.15);
  m.soffitWarm=regGlow(std(0xf2e4cc,.44,.08,{emissive:0xffdfa6,emissiveIntensity:0.64}),0.64,1.72);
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
  m.haloGlow=new T.MeshBasicMaterial({map:haloTex,transparent:true,opacity:0.32,depthWrite:false,side:T.DoubleSide});
  glows.push([{get emissiveIntensity(){return m.haloGlow.opacity;},set emissiveIntensity(v){m.haloGlow.opacity=v;}},0.32,0.85]);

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

  // 15. Shared HK_PROPS.weather — photo-calibrated rain streaks & micro-weathering on exterior cladding & brushed metal!
  //     Note: Covered-way/interior darkening is handled automatically by "occlusion": true (never double-darken!).
  aged(m.alumWhite,"paint",{runs:0.22,broad:0.05,patch:0.01,grain:0.06,foot:0.10,top:0.26,hold:0.45});
  aged(m.alumDark,"paint",{runs:0.10,broad:0.02,patch:0.0,grain:0.02,foot:0.05,top:0.12,hold:0.40});
  aged(m.whitePanel,"paint",{runs:0.24,broad:0.06,patch:0.02,grain:0.08,foot:0.12,top:0.18,hold:0.45});
  aged(m.mosaicBuff,"plaster",{runs:0.10,broad:0.02,patch:0.01,grain:0.04,foot:0.10,top:0.12,hold:0.50});
  aged(m.westConcrete,"concrete",{runs:0.36,broad:0.08,patch:0.04,foot:0.24,top:0.25,hold:0.60});
  aged(m.graniteWarm,"stone",{runs:0.12,broad:0.04,foot:0.16,top:0.15,hold:0.50});
  aged(m.graniteBlack,"stone",{runs:0.08,broad:0.02,foot:0.10,top:0.10,hold:0.45});
  aged(m.darkMarble,"stone",{runs:0.05,broad:0.02,foot:0.06,top:0.06,hold:0.45});
  aged(m.roofDeck,"tile",{broad:0.14,top:0.55,hold:0.40});
  aged(m.roofLight,"paint",{runs:0.22,broad:0.06,top:0.32,hold:0.50});

  S.m=m;
  S.street=street;
  S.shade=shade;
  S.std=std;
  S.DECL=DECL;
  S.HOLD=HOLD;
  S.regGlow=regGlow;
  S.canvasMat=canvasMat;
  S.finishPost=root=>{
    rooms.finish(root);
    aged.finish(root);
  };
  S.setNight=on=>{
    night.value=on?1:0;
    rooms.night.value=on?1:0;
    if(on){
      m.sogoBlue.color.setHex(0x1ea8ff);
      m.sogoBlue.emissive.setHex(0x0e94f8);
      m.sogoBlue.emissiveIntensity=1.45;
    }else{
      m.sogoBlue.color.setHex(0x2472bc);
      m.sogoBlue.emissive.setHex(0x2a7cc8);
      m.sogoBlue.emissiveIntensity=0.06;
    }
    for(const [mat,d,n] of glows) mat.emissiveIntensity=on?n:d;
  };
  return S;
};
