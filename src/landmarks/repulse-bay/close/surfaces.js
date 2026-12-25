// 淺水灣影灣園 · The Repulse Bay — Close-tier Metric Procedural Surfaces & Shaders
// Loaded ONLY for mapExterior & viewer (ZERO distant "map" leakage).
// Every major material carries crisp metric world/local-space texture: 65%-solid ice-blue ceramic mosaic
// with 3x4 perforated vent-block piers, deep dark recessed residential glazing, articulated rear/side walls,
// coarse HK granite ashlar street wall, bold 45-deg diamond retaining blocks, dark terracotta courtyard tiles,
// peacock-fan granite forecourt setts, ivy-draped Chinese Garden wall, deep koi pond & forest floor micro-detail.
window.repulseBaySurfaces=(kit,ctx)=>{
  const {T,hk}=kit;
  const {
    detail,waveWhite,waveIce,waveSoffit,waveBlueBox,waveShade,dragonPeach,
    holeYellow,holeYellowWall,holeCream,pilotisWhite,retainStone,streetAshlar,ivyWallMat,
    colCream,colTrim,colGrey,teakWood,bridgeRed,awningGreen,pavRoofGreen,clayTile,marqueeWhite,tentSand,
    plazaStone,poolDeckMat,courtTile,lawnGreen,hillGreen,poolWater,koiPondMat,tennisBlue,roofDeck,
    soilDark,carParkFloorMat,annexInnerMat,resGlass,roadMeshes,walkMeshes
  }=ctx;

  const street=window.HK_PROPS.street({hk,detail});
  const NOISE=`
    uniform mat4 hkLocal;
    float rbH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float rbV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(rbH(i),rbH(i+vec2(1.,0.)),f.x),mix(rbH(i+vec2(0.,1.)),rbH(i+vec2(1.,1.)),f.x),f.y);}
    float rbLine(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,abs(d)))*min(1.,w/(fw*.8+w*.35));}
  `;
  const LOC="vec3 n=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);vec3 p=hkPos;";
  const WALL="vec2 w=abs(n.y)>.65?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);float fw=max(length(fwidth(w))*.7,1e-4),near=1.-smoothstep(.008,.055,fw);";

  // 1. WAVY RESIDENTIAL TOWER CERAMIC MOSAIC TILE CLADDING + DEEP OVERHANG RIBBON SHADOWS (02/04/15.jpg!)
  function applyCeramicTile(mat,key,withVentBlocks){
    hk.shader(mat,"rb-tile3-"+key,LOC+WALL+`
      vec2 tSize=vec2(.22,.11), q=w/tSize, tf=fract(q);
      vec2 td=min(tf,1.-tf)*tSize;
      float joint=max(rbLine(td.x,.009,fw),rbLine(td.y,.008,fw))*near*.48;
      float tileVar=(rbH(floor(q))-.5)*.06*near;
      float broad=.92+.08*rbV(w*vec2(.14,.18))+.03*(rbV(w*1.4)-.5);
      float streak=smoothstep(.54,.92,rbV(vec2(w.x*1.5,w.y*.08)))*.075;
      float k=broad*(1.+tileVar)*(1.-joint)*(1.-streak);
      // Strong deep overhang ceiling shadow & cast drip shadow directly below every 2-storey curved ribbon!
      if(n.y<-.45) k*=.48;
      else if(n.y>.55) k*=.88;
      else if(p.y>18.0 && abs(n.y)<.4){
        float dupMod=mod(p.y-33.9,6.70);
        // Darken recessed pier walls directly under each proud 2-storey horizontal wave spandrel
        float underShadow=smoothstep(5.45,6.68,dupMod);
        k*=1.-.30*underShadow;
        // Slightly deepen vertical side cheek reveals facing into balcony pockets
        if(abs(n.x)>.45) k*=.78;
      }
      ${withVentBlocks?`
      // High-contrast 3x5 perforated square vent-block shadow grids on wide solid Harston/Nicholson piers (04.jpg!)
      if(abs(n.y)<.35 && n.z>.35 && p.y>34.0 && p.x>(-6.2)){
        float bayMod=mod(p.x+60.82,6.50);
        float flMod=mod(p.y-33.9,3.35);
        if(bayMod<1.12 && bayMod>0.12 && flMod>0.68 && flMod<2.58){
          vec2 vg=vec2((bayMod-0.12)/.25, (flMod-0.68)/.30);
          vec2 vf=abs(fract(vg)-.5);
          float dotHole=(1.-smoothstep(.20,.32,max(vf.x,vf.y)))*(1.-smoothstep(.03,.24,fw));
          k*=1.-.58*dotHole;
        }
      }`:""}
      outgoingLight*=k;
    `,{},NOISE);
  }
  applyCeramicTile(waveWhite,"white",false);
  applyCeramicTile(waveIce,"ice",true);

  // Deeply shadowed recessed balcony ceilings & overhangs (02/04.jpg!)
  hk.shader(waveSoffit,"rb-soffit-3",LOC+WALL+`
    float k=.54+.08*rbV(w*.45)+.03*(rbV(w*2.6)-.5);
    if(n.y<-.45) k*=.72;
    outgoingLight*=k;
  `,{},NOISE);

  // Muted dusty grey-blue projecting wide balcony fronts blending smoothly from afar (02/04.jpg!)
  hk.shader(waveBlueBox,"rb-bluebox-3",LOC+WALL+`
    vec2 tSize=vec2(.20,.12), q=w/tSize, tf=fract(q);
    vec2 td=min(tf,1.-tf)*tSize;
    float j=max(rbLine(td.x,.008,fw),rbLine(td.y,.008,fw))*near*.36;
    float k=(.90+.10*rbV(w*.55))*(1.+(rbH(floor(q))-.5)*.06*near)*(1.-j);
    if(n.y<-.4) k*=.55;
    outgoingLight*=k;
  `,{},NOISE);

  // Articulated rear & side service facades: ceramic panel joints + floor seams + horizontal ventilation louvers (Finding #21!)
  hk.shader(waveShade,"rb-rear-facade-2",LOC+WALL+`
    vec2 pSize=vec2(1.65,3.35), pq=w/pSize, pf=fract(pq);
    vec2 pd=min(pf,1.-pf)*pSize;
    float pJoint=max(rbLine(pd.x,.020,fw),rbLine(pd.y,.028,fw))*(1.-smoothstep(.04,.22,fw))*.36;
    // Fine ceramic tile sub-grid + concrete weathering
    vec2 tSize=vec2(.30,.15), tq=w/tSize, tf=fract(tq);
    vec2 td=min(tf,1.-tf)*tSize;
    float tJoint=max(rbLine(td.x,.008,fw),rbLine(td.y,.008,fw))*near*.28;
    // Subtle dark horizontal ventilation louvre openings recessed on alternating service bays
    float ventBand=0.;
    if(abs(n.y)<.35 && p.y>16.0){
      float bx=fract(w.x/4.2), by=fract((p.y-16.0)/3.35);
      if(bx>.22 && bx<.78 && by>.52 && by<.78){
        float slat=.55+.45*sin(by*110.);
        ventBand=.48*slat*(1.-smoothstep(.05,.25,fw));
      }
    }
    float weather=.93+.11*rbV(w*.22)-.06*smoothstep(.58,.94,rbV(vec2(w.x*1.5,w.y*.09)));
    float k=weather*(1.-pJoint)*(1.-tJoint)*(1.-ventBand);
    outgoingLight*=k;
  `,{},NOISE);

  hk.weathered(pilotisWhite,2.6,2.8);
  hk.weathered(annexInnerMat,2.2,2.8);

  // Dragon Gate blush-peach barrel vault & butter-yellow curved balconies
  hk.shader(dragonPeach,"rb-peach-2",LOC+WALL+`
    float k=.95+.08*rbV(w*.28)+.03*(rbV(w*2.1)-.5);
    k*=1.-.05*smoothstep(.58,.92,rbV(vec2(w.x*1.8,w.y*.10)));
    if(n.y<-.35) k*=.68;
    outgoingLight*=k;
  `,{},NOISE);
  hk.shader(holeYellow,"rb-yellow-2",LOC+WALL+`
    float k=.95+.08*rbV(w*.42)+.025*(rbV(w*3.2)-.5);
    if(n.y<-.35) k*=.66;
    outgoingLight*=k;
  `,{},NOISE);
  applyCeramicTile(holeYellowWall,"hwall",false);
  hk.weathered(holeCream,1.2,2.4);

  // 2. DEEP DARK RECESSED RESIDENTIAL GLAZING + SUBTLE CURTAINS & CRISP FRESNEL SKY REFLECTION (Findings #5 & #18!)
  resGlass.onBeforeCompile=s=>{
    const skyline=window.HK_SKYLINE;
    const probe=new T.MeshStandardMaterial();
    hk.satin(probe,0);
    const pr={uniforms:{},vertexShader:"",fragmentShader:""};
    probe.onBeforeCompile(pr);
    probe.dispose();
    Object.assign(s.uniforms,{
      hkLocal:{value:hk.toLocal},
      hkSky:{value:skyline},
      hkEye:pr.uniforms.hkEye,
      hkAtlas:{value:detail==="mapExterior"},
      hkStrength:hk.strength
    });
    s.vertexShader="varying vec3 hkWorld;varying vec3 hkPos;uniform mat4 hkLocal;\n"+s.vertexShader.replace("#include <project_vertex>",`
      vec4 hkVertex=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        hkVertex=instanceMatrix*hkVertex;
      #endif
      hkWorld=(modelMatrix*hkVertex).xyz;
      hkPos=(hkLocal*vec4(hkWorld,1.)).xyz;
      #include <project_vertex>`);
    s.fragmentShader=`
      varying vec3 hkWorld;varying vec3 hkPos;
      uniform mat4 hkLocal;uniform sampler2D hkSky;uniform vec3 hkEye;uniform bool hkAtlas;uniform float hkStrength;
      float rgH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float rgV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(rgH(i),rgH(i+vec2(1.,0.)),f.x),mix(rgH(i+vec2(0.,1.)),rgH(i+vec2(1.,1.)),f.x),f.y);}
    `+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 gn=inverseTransformDirection(normal,viewMatrix);
      vec3 inc=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(hkAtlas?hkEye:cameraPosition));
      vec3 refl=reflect(inc,gn);
      vec2 bay=vec2(floor((hkPos.x+64.)/3.25), floor((hkPos.y-16.5)/3.35));
      float rRoom=rgH(bay), rCurt=rgH(bay+31.7);
      float ux=fract((hkPos.x+64.)/1.625);
      float uy=fract((hkPos.y-16.5)/3.35);
      // Deep shadowed recessed balcony opening: strong dark overhang AO near top + subtle cool glass depth & curtains below
      float overhangAO=mix(.16,1.0,smoothstep(.95,.32,uy));
      vec3 roomCol=mix(vec3(.020,.034,.046),vec3(.082,.084,.080),smoothstep(.35,.96,rRoom))*overhangAO;
      float hasCurt=step(.50,rCurt);
      float curtMask=hasCurt*(1.-smoothstep(.14,.32+.20*rCurt,abs(ux-.5)*2.));
      float pleat=.86+.14*sin(ux*34.);
      roomCol=mix(roomCol,vec3(.18,.17,.16)*pleat*overhangAO,curtMask*.46);
      // Dark bronze/charcoal sliding door mullions
      float fwG=max(length(fwidth(hkPos.xy))*.7,1e-4);
      float stile=1.-smoothstep(.022,.038+fwG,min(ux,1.-ux)*1.625);
      float rail=1.-smoothstep(.025,.042+fwG,abs(uy-.78)*3.35);
      float mull=clamp(max(stile,rail),0.,1.);
      roomCol=mix(roomCol,vec3(.022,.028,.034),mull*.90);
      // Subtle dark-tinted coastal sky Fresnel reflection attenuated deep inside the balcony overhang
      vec2 skyUV=vec2(.5+atan(refl.z,refl.x)*.159155+dot(hkPos.xz,vec2(-refl.z,refl.x))*.0012,
        .45+.20*clamp(hkPos.y/135.,0.,1.)+refl.y*.16);
      skyUV+=vec2(rRoom-.5,.5-rCurt)*.004;
      vec3 sky=texture2D(hkSky,skyUV).rgb*vec3(.34,.48,.62);
      float fres=pow(1.-abs(dot(gn,inc)),3.4);
      float fRefl=clamp((.10+.28*fres)*hkStrength*overhangAO*(1.-mull*.78),0.,.50);
      outgoingLight=mix(roomCol*(.68+.34*hkStrength),sky,fRefl);
      #include <opaque_fragment>
    `);
  };
  resGlass.customProgramCacheKey=()=>"rb-resglass-v3";
  resGlass.userData.mergeable=true;
  resGlass.needsUpdate=true;

  // 3. RECONSTRUCTED 1920s COLONIAL SURFACES, GRANITE ASHLAR STREET WALL & CURVED DIAMOND WALL
  // Warm rough-cast / stippled colonial lime stucco (07.jpg, 09.jpg, 05.jpg)
  hk.shader(colCream,"rb-stucco-2",LOC+WALL+`
    float stipple=(rbH(floor(w*96.))-.5)*.13*near+(rbV(w*30.)-.5)*.075*near;
    float mottling=.94+.10*rbV(w*vec2(.30,.25))+.04*(rbV(w*1.9)-.5);
    float drip=smoothstep(.58,.94,rbV(vec2(w.x*2.4,w.y*.14)))*.075;
    float plinth=mix(.84,1.,smoothstep(5.6,6.8,p.y))*mix(.88,1.,smoothstep(0.0,1.2,p.y));
    float k=mottling*(1.+stipple)*(1.-drip)*plinth;
    if(n.y<-.4) k*=.76;
    outgoingLight*=k;
  `,{},NOISE);

  // Coarse weathered brown-grey Hong Kong granite ashlar street retaining wall (Finding #14 & #23, 05.jpg!)
  hk.shader(streetAshlar,"rb-ashlar-2",LOC+WALL+`
    vec2 bSize=vec2(.78,.36), bq=w/bSize;
    bq.x+=mod(floor(bq.y),2.)*.5;
    vec2 cell=floor(bq), bf=fract(bq);
    vec2 bd=min(bf,1.-bf)*bSize;
    float mortar=max(rbLine(bd.x,.026,fw),rbLine(bd.y,.024,fw))*(1.-smoothstep(.02,.18,fw));
    float blockTone=.82+.32*rbH(cell)+.08*(rbV(w*1.6)-.5);
    float rough=(rbH(floor(w*110.))-.5)*.11*near;
    float damp=mix(.78,1.0,smoothstep(0.0,1.6,p.y))*mix(.82,1.0,smoothstep(3.65,2.8,p.y));
    float moss=smoothstep(.64,.90,rbV(w*vec2(.55,.85)+3.1))*smoothstep(3.6,1.2,p.y)*.28;
    vec3 baseCol=outgoingLight*blockTone*(1.+rough)*(1.-.55*mortar)*damp;
    outgoingLight=mix(baseCol,baseCol*vec3(.55,.78,.42),moss);
  `,{},NOISE);

  // Dense climbing lush green ivy & creeping fig wall behind Chinese Rockery Garden (Finding #19, 12.jpg!)
  hk.shader(ivyWallMat,"rb-ivy-wall-2",LOC+WALL+`
    float n1=rbV(w*.28), n2=rbV(w*1.15+5.4), n3=rbV(w*4.8), leaf=rbV(w*16.0);
    // Heavy green ivy cascading down from top lip & climbing up from rocks (leaving ~22% bright white plaster peeking through)
    float topCover=smoothstep(15.2,20.2,p.y)*.65;
    float vineField=clamp(n1*.58+n2*.42+topCover-.16,0.,1.);
    float ivyMask=smoothstep(.34,.56,vineField+(n3-.5)*.22);
    // Keep clean white plaster clear around louver vent & utility window openings
    float winClear=step(8.2,p.x)*step(p.x,12.4)*step(16.9,p.y)*step(p.y,20.4);
    ivyMask*=1.-winClear*.72;
    vec3 stucco=vec3(.84,.85,.82)*(.92+.10*rbV(w*2.2));
    vec3 darkIvy=vec3(.075,.175,.052);
    vec3 brightIvy=vec3(.195,.345,.088);
    vec3 ivyCol=mix(darkIvy,brightIvy,clamp(n2*.55+leaf*.45,0.,1.))*(.75+.42*rbH(floor(w*24.)));
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=mix(stucco,ivyCol,ivyMask)*lum;
  `,{},NOISE);

  hk.weathered(colTrim,1.0,2.4);
  hk.masonry(colGrey,1.05,0.52,1);
  hk.tiles(clayTile,0.22,0.28);

  // Dark green pitched poolside pavilion ribbed roof (02.jpg)
  hk.shader(pavRoofGreen,"rb-pavroof-2",LOC+WALL+`
    float seam=rbLine(fract(p.x/.38)-.5,.028,fw)*(1.-smoothstep(.02,.15,fw))*.42;
    float k=(.90+.14*rbV(w*.8))*(1.-seam);
    outgoingLight*=k;
  `,{},NOISE);

  // Bold 45-degree diagonal interlocking diamond concrete block retaining wall (Finding #16, 04.jpg!)
  hk.shader(retainStone,"rb-diamond-wall-2",LOC+`
    vec2 dp=vec2(p.x,p.y*1.26);
    vec2 rot=vec2(dp.x+dp.y,dp.x-dp.y)*0.7071/0.66;
    vec2 cell=floor(rot), f=fract(rot);
    vec2 d=min(f,1.-f)*0.66;
    float fwD=max(length(fwidth(dp))*.7,1e-4), nearD=1.-smoothstep(.03,.28,fwD);
    float mortar=max(rbLine(d.x,.042,fwD),rbLine(d.y,.042,fwD))*nearD;
    // Crisp sunlit top bevel vs shaded bottom bevel on each diamond block
    float bevel=.94+.10*((f.x-f.y));
    float tone=.88+.20*rbH(cell)+.05*(rbV(dp*1.2)-.5);
    float grain=(rbH(floor(dp*95.))-.5)*.08*nearD;
    float topShadow=mix(.84,1.0,smoothstep(23.1,21.2,p.y));
    outgoingLight*=tone*bevel*(1.+grain)*(1.-.62*mortar)*topShadow;
  `,{},NOISE);

  // Sunken Fountain Courtyard: DARK weathered terracotta-rust diamond tiles inside muted grey granite bands (Finding #17, 09.jpg!)
  hk.shader(courtTile,"rb-courtyard-tile-2",`
    vec2 cp=hkPos.xz;
    vec2 rot=vec2(cp.x+cp.y,cp.x-cp.y)*0.7071/0.68;
    vec2 cell=floor(rot), f=fract(rot);
    vec2 d=min(f,1.-f)*0.68;
    float fwC=max(length(fwidth(cp))*.7,1e-4), nearC=1.-smoothstep(.01,.09,fwC);
    float isBand=1.-smoothstep(.055,.068+fwC,min(d.x,d.y));
    float grout=rbLine(min(d.x,d.y)-.062,.010,fwC)*nearC;
    vec3 terra=vec3(.27,.098,.054)*(.84+.26*rbH(cell)+.10*(rbV(cp*2.6)-.5));
    vec3 stone=vec3(.45,.435,.405)*(.90+.14*rbV(cp*3.4));
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    vec3 col=mix(terra,stone,isBand)*(1.-.36*grout);
    outgoingLight=col*lum;
  `,{},NOISE);

  // Rich mahogany-teak wood grain & vermilion Chinese bridge timber
  hk.shader(teakWood,"rb-teak-2",LOC+WALL+`
    float grain=.90+.16*rbV(vec2(w.x*2.8,w.y*16.))+near*.06*(rbH(floor(w*120.))-.5);
    outgoingLight*=grain;
  `,{},NOISE);
  hk.shader(bridgeRed,"rb-bridgered-2",LOC+WALL+`
    float grain=.90+.16*rbV(vec2(w.x*3.0,w.y*14.))+near*.05*(rbH(floor(w*100.))-.5);
    outgoingLight*=grain;
  `,{},NOISE);

  // Deep forest-green striped colonial canvas awnings
  hk.shader(awningGreen,"rb-awning-2",LOC+WALL+`
    float stripe=.88+.22*smoothstep(.44,.56,fract(p.x/0.26));
    float weave=.96+.07*rbV(w*14.);
    outgoingLight*=stripe*weave;
  `,{},NOISE);
  hk.weathered(marqueeWhite,0.6,2.2);
  hk.weathered(tentSand,0.6,2.6);

  // Flamed cool-grey granite peacock-fan forecourt setts (Finding #21, 07.jpg — ZERO pure white concrete!)
  hk.shader(plazaStone,"rb-granite-pave-2",LOC+`
    vec2 gp=abs(n.y)>.65?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);
    float fwP=max(length(fwidth(gp))*.7,1e-4), nearP=1.-smoothstep(.01,.10,fwP);
    float k=1.;
    if(abs(n.y)>.65 && p.y>5.2 && p.y<6.5 && p.z>41.5 && p.z<58.8 && p.x>(-16.0) && p.x<48.0){
      // Crisp interlocking European peacock-fan granite cobble setts across Verandah forecourt (07.jpg!)
      vec2 fanCell=vec2(floor(gp.x/2.0),floor(gp.y/1.6));
      vec2 fc=gp-vec2((fanCell.x+.5)*2.0,fanCell.y*1.6);
      float fr=length(fc), fa=atan(fc.y,fc.x);
      float ringD=min(fract(fr/0.15),1.-fract(fr/0.15))*0.15;
      float spokeD=min(fract(fa*max(fr,.25)/0.13),1.-fract(fa*max(fr,.25)/0.13))*0.13;
      float settGap=max(rbLine(ringD,.014,fwP),rbLine(spokeD,.014,fwP))*nearP;
      float settTone=.84+.22*rbH(vec2(floor(fr/0.15),floor(fa*7.))+fanCell*7.)+.06*(rbV(gp*.6)-.5);
      k=settTone*(1.-.48*settGap);
    } else {
      // Flamed cool-grey granite slabs in staggered courses
      vec2 sSize=vec2(.72,.48), sq=gp/sSize;
      sq.x+=mod(floor(sq.y),2.)*.5;
      vec2 sf=fract(sq), sd=min(sf,1.-sf)*sSize;
      float sj=max(rbLine(sd.x,.012,fwP),rbLine(sd.y,.012,fwP))*nearP;
      float sTone=.88+.16*rbH(floor(sq))+.05*(rbV(gp*.45)-.5);
      k=sTone*(1.-.40*sj);
    }
    k*=1.+nearP*.08*(rbH(floor(gp*140.))-.5);
    outgoingLight*=k;
  `,{},NOISE);

  // Warm sandstone swimming pool deck tiles (Finding #22, 02.jpg!)
  hk.shader(poolDeckMat,"rb-pooldeck-2",LOC+`
    vec2 gp=p.xz;
    float fwP=max(length(fwidth(gp))*.7,1e-4), nearP=1.-smoothstep(.01,.08,fwP);
    vec2 sSize=vec2(.65,.65), sq=gp/sSize, sf=fract(sq), sd=min(sf,1.-sf)*sSize;
    float sj=max(rbLine(sd.x,.011,fwP),rbLine(sd.y,.011,fwP))*nearP;
    float tone=.90+.16*rbH(floor(sq))+.05*(rbV(gp*.8)-.5);
    outgoingLight*=tone*(1.-.36*sj);
  `,{},NOISE);

  // Worn dark-grey asphalt inside car park drive-in (Finding #13, 06.jpg!)
  hk.shader(carParkFloorMat,"rb-cpfloor-2",LOC+`
    vec2 ap=p.xz;
    float fwA=max(length(fwidth(ap))*.7,1e-4), nearA=1.-smoothstep(.01,.08,fwA);
    float grit=(rbH(floor(ap*120.))-.5)*.14*nearA;
    float wear=.88+.18*rbV(ap*.45)-.10*rbV(ap*1.9);
    // Darken gently deeper inside garage for natural shadowed depth
    float depthFade=mix(.42,1.0,smoothstep(38.0,51.0,p.z));
    outgoingLight*=wear*(1.+grit)*depthFade;
  `,{},NOISE);

  hk.masonry(roofDeck,2.2,2.2,1);

  // 4. DEEP NATURAL FRONT LAWN & HIGH-FREQUENCY SUBTROPICAL FOREST FLOOR (Findings #20, #22, #24!)
  hk.shader(lawnGreen,"rb-lawn-2",`
    vec2 lp=hkPos.xz;
    float fwL=max(length(fwidth(lp))*.7,1e-4), nearL=1.-smoothstep(.008,.07,fwL);
    float stripe=.965+.055*sin((lp.x*0.98-lp.y*0.18)*1.50);
    float patch1=rbV(lp*.16), patch2=rbV(lp*.75+11.3);
    float blades=(rbH(floor(lp*44.))-.5)*.16*nearL+(rbV(lp*14.)-.5)*.10*nearL;
    vec3 deepGrass=vec3(.042,.108,.026), lushGrass=vec3(.078,.162,.038);
    vec3 c=mix(deepGrass,lushGrass,clamp(patch1*.60+patch2*.40,0.,1.))*stripe*(1.+blades);
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum;
  `,{},NOISE);

  // Smooth multi-octave forest floor shader + soft organic map-edge feathering!
  // Everywhere elevated (y > 0.02 m) sits inside vRbFade >= 0.72 -> alpha = 1.0 (100% SOLID OPAQUE, zero ghost walls!),
  // while the flat ground-level outer organic apron fades smoothly into dark basemap dusk & alpha=0!
  const isMapExt=(detail==="mapExterior");
  hillGreen.transparent=true;
  hillGreen.depthWrite=true;
  {
    const prevKey="rb-hillside-4-"+(isMapExt?"atlas":"viewer");
    hk.shader(hillGreen,prevKey,LOC+`
      vec2 hp=p.xz;
      float fwH=max(length(fwidth(hp))*.7,1e-4), nearH=1.-smoothstep(.01,.14,fwH);
      float broad=rbV(hp*.08), mid=rbV(hp*.38+4.7), fine=rbV(hp*2.2+9.1), micro=rbV(hp*8.5), detailV=rbV(hp*26.0+3.7);
      vec3 deepWood=vec3(.020,.054,.016);
      vec3 fernMoss=vec3(.048,.102,.028);
      vec3 leafLitter=vec3(.074,.064,.038);
      vec3 rockOutcrop=vec3(.136,.130,.118)*(.76+.38*rbV(p.xz*1.4+p.y*.9)+.16*(detailV-.5)*nearH);
      vec3 veg=mix(deepWood,fernMoss,clamp(broad*.45+mid*.35+fine*.20,0.,1.));
      veg=mix(veg,leafLitter,smoothstep(.58,.86,rbV(hp*1.4+2.3))*.38);
      float steep=1.-smoothstep(.42,.74,abs(n.y));
      float rockMask=clamp(steep*.58+smoothstep(.62,.90,rbV(hp*.22+p.y*.16))*steep*.38,0.,0.78);
      vec3 c=mix(veg,rockOutcrop,rockMask);
      c*=.86+.22*micro+.16*(detailV-.5)*nearH;
      float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      vec3 lit=c*lum;
      ${isMapExt?`
        float ef=pow(smoothstep(0.0,0.96,vRbFade),1.35);
        outgoingLight=mix(vec3(.014,.032,.041),lit,ef);
        diffuseColor.a*=smoothstep(0.0,0.82,vRbFade);
      `:`
        outgoingLight=lit;
        diffuseColor.a*=smoothstep(0.0,0.52,vRbFade);
      `}
      if(diffuseColor.a<0.01) discard;
    `,{},NOISE+"\nvarying float vRbFade;");
    const oldHillCompile=hillGreen.onBeforeCompile;
    hillGreen.onBeforeCompile=(s,r)=>{
      oldHillCompile(s,r);
      s.vertexShader="attribute float aFade;varying float vRbFade;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvRbFade=aFade;");
    };
    hillGreen.customProgramCacheKey=()=>prevKey+"-afade";
  }

  hk.shader(soilDark,"rb-soil-2",`
    vec2 sp=hkPos.xz;
    float k=.84+.28*rbV(sp*3.4)+.14*(rbH(floor(sp*48.))-.5);
    outgoingLight*=k;
  `,{},NOISE);

  // 5. DEEP AZURE POOL WATER GRADIENT, REFLECTIVE KOI POND & TENNIS COURTS (Findings #19 & #22!)
  hk.shader(poolWater,"rb-pool-2",`
    vec2 wp=hkPos.xz;
    float dist=length((wp-vec2((-27.0),(-12.5)))*vec2(.042,.085));
    float caustic=.86+.22*sin(wp.x*2.6+sin(wp.y*2.1))*cos(wp.y*2.4-wp.x*.9)+.08*rbV(wp*5.2);
    vec3 shallowCol=vec3(.06,.42,.64), deepCol=vec3(.02,.18,.38);
    vec3 col=mix(deepCol,shallowCol,clamp(dist,0.,1.))*caustic;
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=col*clamp(lum,.45,1.05);
  `,{},NOISE);

  hk.shader(koiPondMat,"rb-koipond-2",`
    vec2 kp=hkPos.xz;
    float ripple=.90+.16*sin(kp.x*3.4+kp.y*2.2)*cos(kp.y*3.1-kp.x*1.8);
    vec3 water=mix(vec3(.028,.062,.032),vec3(.058,.112,.054),rbV(kp*.9))*ripple;
    // Subtle gliding orange-white koi flashes beneath the dark emerald pond surface (12.jpg!)
    vec2 kc=floor(kp*1.15), kf=fract(kp*1.15)-.5;
    float hasKoi=step(.84,rbH(kc+7.3));
    float koiBody=exp(-(kf.x*kf.x*26.+kf.y*kf.y*90.));
    vec3 koiCol=mix(vec3(.78,.28,.08),vec3(.88,.82,.72),step(.5,rbH(kc+19.1)));
    outgoingLight=mix(water,koiCol,hasKoi*koiBody*.65);
  `,{},NOISE);

  const tennisTex=hk.canvas(256,512,(c,w,h)=>{
    c.fillStyle="#2a5e73"; c.fillRect(0,0,w,h);
    c.fillStyle="#357389"; c.fillRect(34,58,w-68,h-116);
    c.strokeStyle="#eef4f6"; c.lineWidth=5;
    c.strokeRect(34,58,w-68,h-116);
    c.strokeRect(56,58,w-112,h-116);
    c.beginPath(); c.moveTo(56,154); c.lineTo(w-56,154); c.stroke();
    c.beginPath(); c.moveTo(56,h-154); c.lineTo(w-56,h-154); c.stroke();
    c.beginPath(); c.moveTo(w/2,154); c.lineTo(w/2,h-154); c.stroke();
    c.strokeStyle="#ffffff"; c.lineWidth=4;
    c.beginPath(); c.moveTo(22,h/2); c.lineTo(w-22,h/2); c.stroke();
  });
  tennisBlue.map=tennisTex; tennisBlue.color.set(0xffffff); tennisBlue.needsUpdate=true;

  // 6. OFFICIAL HK_PROPS.roadside & street MATERIALS FOR REPULSE BAY ROAD + FULL 3-SIDE DUSK-BLEND FEATHERING!
  const roadHelper=window.HK_PROPS.roadside({hk,group:kit.ground,seed:"repulse-bay-surf"});
  const wornAsphalt=roadHelper.asphalt({along:"x",tone:1.00,lane:3.4});
  function featherRoadMat(baseMat,key){
    const m=baseMat.clone();
    const prev=baseMat.onBeforeCompile;
    m.transparent=true;
    m.depthWrite=false;
    m.customProgramCacheKey=()=>(baseMat.customProgramCacheKey?baseMat.customProgramCacheKey():"std")+"-rbfade3-"+key+(isMapExt?"-a":"-v");
    m.onBeforeCompile=s=>{
      if(prev) prev(s);
      s.vertexShader="attribute float aFade;varying float vRbFade;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvRbFade=aFade;");
      s.fragmentShader="varying float vRbFade;\n"+s.fragmentShader.replace("#include <opaque_fragment>",`
        ${isMapExt?`
          outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,smoothstep(0.0,0.72,vRbFade));
          diffuseColor.a*=smoothstep(0.0,0.52,vRbFade);
        `:`
          diffuseColor.a*=smoothstep(0.0,0.42,vRbFade);
        `}
        #include <opaque_fragment>
      `);
    };
    return m;
  }
  const roadFadeMat=featherRoadMat(wornAsphalt,"asphalt");
  const walkFadeMat=featherRoadMat(street.paving(0x9a978e,[0.55,0.45],1),"walk");
  for(const rm of roadMeshes) rm.material=roadFadeMat;
  for(const wm of walkMeshes) wm.material=walkFadeMat;
};
