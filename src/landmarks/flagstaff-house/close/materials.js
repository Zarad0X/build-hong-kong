// Flagstaff House Museum of Tea Ware — close-tier metre-scale GLSL surface shaders (Round 2).
// Calibrated to 2006–2026 dated photographs (02.jpg, 03.jpg, 04.jpg, 07.jpg, 11.jpg, 12.jpg,
// 13.jpg, 38.jpg, 40.jpg, 42.jpg, 44.jpg, 48.jpg, 52.jpg, 53.jpg, 54.jpg, 56.jpg, 58.jpg):
//   - Aged warm-ivory limewash stucco with plaster grit, repaint mottling, cornice drips & veranda depth shade
//   - Low-saturation weathered dusty-rose Chinese pan-and-roll terracotta clay roof tiles & pale flat veranda deck
//   - Crisp West/East 1/F dark-framed BRIGHT WHITE horizontal louvers + recessed darkened South 1/F louvers
//   - Two-tone entrance portal wood (dark varnished jambs/lintel vs weathered greyish-taupe S-scroll corbels!)
//   - Unpainted HK coarse granite (North G/F), light warm-grey North/Pavilion stone, dark mossy craggy boulders
//   - Anisotropic sharp subtropical HK Park lawn, zigzag pavers, curved fan-sett granite & organic perimeter fade
window.flagstaffHouseMaterials=(kit,ctx)=>{
  const {T,hk}=kit;
  const atlas=hk.atlas;
  const street=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":"viewer"});
  const night={value:0};
  const {
    stucco,stuccoShade,trim,flatRoofDeck,graniteCol,northStoneMat,
    darkWood,woodArch,doorTimber,warmTimber,
    louverWhite,louverDeep,westLouverMat,transomLouverMat,fasciaDark,
    terracotta,ridgeCream,ridgeTerra,chimneyCapMat,
    slateDeck,brickPave,granitePave,lawnMat,
    innerDark,boulderRock,parkWood,logRollMat,mintRail,parkGreen
  }=ctx;

  // Shared local-axis helpers, analytical veranda cover shading, and organic perimeter edge-fade.
  const DECL=street.STREET+`
    uniform float fhNight;
    vec3 fhNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define fhN fhNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 fhFace(vec3 p,vec3 n){return abs(n.y)>.68?p.xz:abs(n.x)>abs(n.z)?vec2(-sign(n.x)*p.z,p.y):vec2(sign(n.z)*p.x,p.y);}
    float fhFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    float fhSmax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}

    // Organic feathered perimeter alpha (1.0 inside core grounds, fading smoothly to 0.0 over ~5.5 m outside).
    // Strictly 0.0 inside ground quad [-30..41, -34.5..66.5] -> ZERO hard straight slab edges!
    float fhEdge(vec2 p){
      float warp=(hsValue(p*.16)-.5)*2.4+(hsValue(p*.45+7.1)-.5)*.9;
      float dN=(-p.y)-30.2;
      float dW=(-p.x)-24.4;
      float dSW=(p.x*(-0.638)+p.y*(0.770))-41.8;
      float dS=p.y-59.8;
      float dE=p.x-34.8;
      float dENE=(p.x*(0.969)+p.y*(-0.246))-24.8;
      float d=fhSmax(dN,dW,4.5);
      d=fhSmax(d,dSW,5.0);
      d=fhSmax(d,dS,4.5);
      d=fhSmax(d,dE,4.5);
      d=fhSmax(d,dENE,5.0);
      float soft=1.-smoothstep(-.4,5.4,d+warp);
      float qx=smoothstep(-29.9,-28.5,p.x)*(1.-smoothstep(39.4,40.9,p.x));
      float qz=smoothstep(-34.4,-33.0,p.y)*(1.-smoothstep(65.0,66.4,p.y));
      return clamp(soft*qx*qz,0.,1.);
    }

    // Metres recessed inside a covered colonnade or veranda (negative in open air).
    float fhCover(vec3 p){
      float d=-1.;
      if(p.y>0.05&&p.y<10.15&&p.x>(-21.6)&&p.x<13.1&&p.z>(-26.1)&&p.z<(-2.85)){
        if(p.z>(-6.25)&&p.z<(-2.90)){
          float into=min((-3.00)-p.z,min(p.x-(-21.48),12.99-p.x));
          d=max(d,into);
        }
        if(p.x<(-18.10)&&p.z>(-26.0)&&p.z<(-3.00)){
          float into=min(p.x-(-21.48),min((-3.00)-p.z,p.z-(-26.00)));
          d=max(d,into);
        }
        if(p.x>9.60&&p.z>(-26.0)&&p.z<(-3.00)){
          float into=min(12.99-p.x,min((-3.00)-p.z,p.z-(-26.00)));
          d=max(d,into);
        }
        if(p.x>(-12.95)&&p.x<4.45&&p.z<(-22.55)&&p.z>(-26.05)){
          float into=p.z-(-25.60);
          d=max(d,into);
        }
      }
      // Compact Pavilion West & South wraparound veranda (y < 3.25)
      if(p.y>0.02&&p.y<3.25&&p.x>(-1.8)&&p.x<12.8&&p.z>29.0&&p.z<41.2){
        if(p.x<1.35||p.z>38.05){
          float into=min(p.x-(-1.65),41.00-p.z);
          d=max(d,into);
        }
      }
      return d;
    }

    float fhInside(){
      vec3 cam=(hkLocal*vec4(cameraPosition,1.)).xyz;
      return 1.-smoothstep(5.,16.,length(cam-vec3(-4.245,2.4,-4.8)));
    }

    float fhShade(vec3 p,vec3 n){
      float d=fhCover(p);
      if(d<=0.)return 1.;
      float in1=fhInside();
      float depth=smoothstep(0.,2.7,d);
      // 1/F South & North recessed veranda walls sit deeper in shade (44.jpg, 40.jpg)
      float upperDeep=step(5.75,p.y)*.12;
      float ceilDark=mix(1.,.80,smoothstep(.2,.9,-n.y));
      float target=mix(mix(.82,.52-upperDeep,depth),mix(.92,.70,depth),in1)*ceilDark;
      float soffit=(1.-smoothstep(.0,.55,abs(p.y-4.92)))+(1.-smoothstep(.0,.55,abs(p.y-9.88)));
      target*=1.-.10*clamp(soffit,0.,1.)*step(0.15,d);
      return target;
    }

    vec3 fhNightWash(vec3 p,vec3 n){
      vec3 g=vec3(0.);
      // Warm evening wash centered on main entrance & colonnade
      if(p.z>(-6.3)&&p.z<(-2.8)&&p.x>(-21.6)&&p.x<13.1&&p.y<10.3){
        float dEnt=length(p.xz-vec2(-4.245,-4.6));
        float glowE=exp(-dEnt*dEnt*.045)*(1.-smoothstep(0.,5.4,p.y))*.62;
        float bay=abs(fract((p.x+21.13)/3.070)-.5)*3.070;
        float glow0=exp(-bay*bay*.55)*(exp(-abs(p.y-4.5)*.40)+exp(-abs(p.y-9.5)*.44))*.28;
        g+=vec3(1.05,.80,.46)*(glowE+glow0);
      }
      if(p.z>(-26.1)&&p.z<(-22.5)&&p.x>(-13.)&&p.x<4.5&&p.y<10.2){
        float bay=abs(fract((p.x+12.78)/3.414)-.5)*3.414;
        g+=vec3(1.0,.78,.46)*exp(-bay*bay*.45)*exp(-abs(p.y-4.5)*.35)*.30;
      }
      // K.S. Lo Gallery warm entrance portico glow
      float dks=length(p.xz-vec2(21.1,48.0));
      g+=vec3(1.0,.80,.46)*exp(-dks*dks*.035)*(1.-smoothstep(0.,9.5,p.y))*.42;
      // Verified SW curved walkway & Pavilion/K.S. Lo lantern lamps (54.jpg, 13.jpg)
      g+=vec3(1.0,.74,.38)*(
        exp(-dot(p.xz-vec2(-20.8,12.0),p.xz-vec2(-20.8,12.0))*.045)+
        exp(-dot(p.xz-vec2(-19.5,21.5),p.xz-vec2(-19.5,21.5))*.045)+
        exp(-dot(p.xz-vec2(-16.2,31.8),p.xz-vec2(-16.2,31.8))*.045)+
        exp(-dot(p.xz-vec2(16.6,43.0),p.xz-vec2(16.6,43.0))*.045)+
        exp(-dot(p.xz-vec2(18.6,56.2),p.xz-vec2(18.6,56.2))*.045)
      )*(1.-smoothstep(0.,5.5,p.y))*.32;
      return g;
    }

    // Tree canopy shadow pools matching expanded connected Hong Kong Park canopy (52.jpg, 53.jpg, 54.jpg!)
    float fhCanopyShade(vec2 p){
      float s=0.;
      s=max(s,exp(-dot(p-vec2(12.8,35.6),p-vec2(12.8,35.6))/165.)*.62);
      s=max(s,exp(-dot(p-vec2(17.2,20.5),p-vec2(17.2,20.5))/110.)*.54);
      s=max(s,exp(-dot(p-vec2(29.2,34.5),p-vec2(29.2,34.5))/125.)*.56);
      s=max(s,exp(-dot(p-vec2(22.8,4.5),p-vec2(22.8,4.5))/90.)*.50);
      s=max(s,exp(-dot(p-vec2(-26.6,23.5),p-vec2(-26.6,23.5))/92.)*.52);
      s=max(s,exp(-dot(p-vec2(-27.6,-28.4),p-vec2(-27.6,-28.4))/72.)*.46);
      s=max(s,exp(-dot(p-vec2(18.2,-27.4),p-vec2(18.2,-27.4))/74.)*.46);
      s=max(s,exp(-dot(p-vec2(19.6,-17.5),p-vec2(19.6,-17.5))/64.)*.44);
      s=max(s,exp(-dot(p-vec2(20.8,-7.0),p-vec2(20.8,-7.0))/62.)*.44);
      s=max(s,exp(-dot(p-vec2(2.8,28.2),p-vec2(2.8,28.2))/68.)*.48);
      s=max(s,exp(-dot(p-vec2(-3.2,27.6),p-vec2(-3.2,27.6))/58.)*.44);
      // 5 connected curving South lawn arcade trees (planted cleanly inside lawn behind wooden kerb & rope, 54.jpg!)
      s=max(s,exp(-dot(p-vec2(-15.3,8.6),p-vec2(-15.3,8.6))/24.)*.40);
      s=max(s,exp(-dot(p-vec2(-14.5,12.8),p-vec2(-14.5,12.8))/24.)*.40);
      s=max(s,exp(-dot(p-vec2(-13.3,17.0),p-vec2(-13.3,17.0))/24.)*.40);
      s=max(s,exp(-dot(p-vec2(-11.5,21.2),p-vec2(-11.5,21.2))/24.)*.40);
      s=max(s,exp(-dot(p-vec2(-9.2,25.2),p-vec2(-9.2,25.2))/24.)*.40);
      s=max(s,exp(-dot(p-vec2(-8.8,21.8),p-vec2(-8.8,21.8))/42.)*.44);
      s=max(s,exp(-dot(p-vec2(34.5,44.5),p-vec2(34.5,44.5))/78.)*.46);
      s=max(s,exp(-dot(p-vec2(33.2,55.2),p-vec2(33.2,55.2))/72.)*.44);
      s=max(s,exp(-dot(p-vec2(24.5,61.0),p-vec2(24.5,61.0))/64.)*.42);
      return clamp(s,0.,.66);
    }
  `;
  const uniforms=()=>({...street.uniforms(),fhNight:night});
  const HOLD=`float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.76);`;
  const NIGHT=`if(fhNight>.5)outgoingLight+=diffuseColor.rgb*fhNightWash(hkPos,n);`;
  const shade=(m,key,body,extra="")=>hk.shader(m,"fh-"+key,body,uniforms(),DECL+extra);

  // 1. Aged Colonial Warm-Ivory Limewash Stucco & Mouldings (stucco, stuccoShade, trim)
  //    Trowelled plaster grit, patchy repaint shifts, vertical rainwater streaks beneath every ledge,
  //    base damp splash-back (including Corridor/Pavilion East rear walls!), coping dust & veranda depth shade.
  const STUCCO_LEDGE=`
    float fhDrips(vec3 p,vec2 q){
      float e[9];
      e[0]=10.56;e[1]=6.94;e[2]=5.82;e[3]=9.15;e[4]=4.55;e[5]=3.06;e[6]=6.52;e[7]=1.08;e[8]=3.64;
      float c1=hsValue(vec2(q.x*4.8,p.y*.06+1.7));
      float c2=hsValue(vec2(q.x*1.35,7.3));
      float c3=hsValue(vec2(q.x*16.5,p.y*.38));
      float wet=smoothstep(.44,.80,c1*.52+c2*.22+c3*.30);
      float reach=.18+1.45*c1*c1*c2;
      float r=0.;
      for(int i=0;i<9;i++){
        float d=e[i]-p.y;
        if(d>0.&&d<2.3) r=max(r,wet*.72*(1.-smoothstep(0.,reach,d))+.15*exp(-d*9.));
      }
      return r;
    }`;
  for(const [id,m,dripWeight] of [["stucco",stucco,.68],["shade",stuccoShade,.62],["trim",trim,.56]]){
    shade(m,"stucco-"+id,`
      vec3 n=fhN;vec2 q=fhFace(hkPos,n);float fw=fhFine(q),near=1.-smoothstep(.004,.045,fw);
      float broad=hsValue(q*.28+2.3);
      float med=hsValue(q*vec2(1.3,1.05)+9.1);
      float fineP=hsValue(q*7.5+3.4);
      float grit=hsValue(q*24.)*.55+hsValue(q*76.)*.45;
      vec3 tone=mix(vec3(.932,.918,.886),vec3(1.038,1.022,.988),broad);
      tone*=.94+.11*med+.048*(fineP-.5)+near*.12*(grit-.5);
      float vertical=step(abs(n.y),.62);
      float run=fhDrips(hkPos,q)*vertical;
      float patchWear=smoothstep(.46,.85,hsValue(vec2(q.x*2.4,q.y*.38)+4.2))*vertical;
      tone=mix(tone,tone*vec3(.72,.68,.60),clamp(run*${dripWeight.toFixed(2)}+patchWear*.18,0.,.64));
      float f0=max(hkPos.y-0.18,0.);
      float f1=hkPos.y>5.75&&hkPos.y<7.1?hkPos.y-5.82:9.;
      float damp=max(exp(-f0*2.1),exp(-f1*3.8)*.80)*(.50+.75*hsValue(vec2(q.x*3.7,1.4)))*vertical;
      tone=mix(tone,tone*vec3(.68,.65,.58),clamp(damp*.56,0.,.50));
      float topFace=smoothstep(.62,.95,n.y);
      tone=mix(tone,tone*vec3(.74,.72,.67),topFace*(.40+.42*hsValue(q*2.1)));
      tone*=mix(vec3(1.),vec3(1.06,1.01,.93),smoothstep(.3,.9,-n.y));
      ${HOLD}
      outgoingLight*=tone*fhShade(hkPos,n);
      ${NIGHT}
    `,STUCCO_LEDGE);
  }

  // 1b. Flat White/Pale-Grey Weathered Perimeter Veranda Roof Deck (52.jpg — waterproof screed & drainage joints!)
  shade(flatRoofDeck,"flatroof",`
    vec3 n=fhN;vec2 p=hkPos.xz;float fw=fhFine(p);
    vec2 g=p/1.85;vec2 r=min(fract(g),1.-fract(g))*1.85;
    float j=(1.-smoothstep(.008,.024+fw,min(r.x,r.y)))*min(1.,.03/fw+.12);
    float mott=hsValue(p*.22+1.9)*.55+hsValue(p*1.1+6.3)*.45;
    float grime=smoothstep(.52,.86,hsValue(p*.55+13.))*.22;
    vec3 tone=mix(vec3(.88,.87,.84),vec3(1.04,1.03,1.00),mott);
    tone=mix(tone,tone*vec3(.78,.77,.74),grime+j*.28);
    ${HOLD}
    outgoingLight*=tone;
    if(fhNight>.5)outgoingLight*=.82;
  `);

  // 2. Low-Saturation Weathered Dusty-Rose Chinese Pan-and-Roll Clay Roof Tiles (52.jpg, 13.jpg, 42.jpg, 53.jpg!)
  //    Authentic muted faded dusty-rose / pale terracotta clay (ZERO garish bright orange!),
  //    crisp cylindrical barrel-tile flutes (0.17 m pitch), horizontal laps (0.24 m), subtle kiln & moss patina.
  shade(terracotta,"terracotta",`
    vec3 n=fhN;
    vec3 down=vec3(n.x*n.y,n.y*n.y-1.,n.z*n.y);
    down=length(down)>.05?normalize(down):vec3(0.,0.,1.);
    vec3 along=normalize(cross(n,down));
    vec2 s=vec2(.17,.24);
    vec2 p=vec2(dot(hkPos,along),dot(hkPos,down));
    vec2 q=p/s;
    vec2 id=floor(q),f=fract(q);
    float fw=fhFine(p),seen=1.-smoothstep(.09,.36,fw);
    float roll=sin(3.14159*f.x);
    float ridgeHi=pow(max(roll,0.),1.35);
    float troughDark=1.-smoothstep(.0,.21,min(f.x,1.-f.x));
    float lapShadow=smoothstep(.74,.98,f.y);
    // Bold cylindrical Chinese barrel-tile roll relief (clearly visible on Pavilion, Corridor & Main Roof!)
    float tileRelief=mix(.93,(.68+.46*ridgeHi)*(1.-.34*troughDark)*(1.-.30*lapShadow),seen);
    // Low-saturation dusty rose-terracotta / sun-chalked clay kiln variation
    float h1=hsHash(id),h2=hsHash(id+37.1);
    vec3 tileHue=mix(vec3(.84,.78,.77),vec3(1.12,1.05,1.02),h1);
    tileHue=mix(tileHue,vec3(.74,.68,.67),step(.80,h2)*.65);
    tileHue=mix(vec3(1.),tileHue,seen*.82+.18);
    float cloud=hsValue(hkPos.xz*.24+2.1)*.58+hsValue(hkPos.xz*.92+8.4)*.42;
    float streak=hsValue(vec2(p.x*2.4,p.y*.22+3.7));
    vec3 wear=mix(vec3(.80,.77,.75),vec3(1.08,1.04,1.02),cloud);
    wear=mix(wear,wear*vec3(.72,.69,.66),smoothstep(.54,.86,streak)*.46);
    float valley=exp(-pow(hkPos.z-(-14.50),2.)*.48)*step(hkPos.z,(-5.5))*step((-23.5),hkPos.z)*step(9.9,hkPos.y);
    float pavEave=(1.-smoothstep(2.60,3.25,hkPos.y))*step(27.0,hkPos.z)*step(hkPos.y,5.8);
    float soot=clamp(valley*.52+pavEave*.22,0.,.50);
    wear=mix(wear,wear*vec3(.62,.60,.57),soot*(.55+.45*hsValue(hkPos.xz*1.8)));
    float grain=1.+(1.-smoothstep(.003,.025,fw))*(hsValue(p*42.)-.5)*.14;
    ${HOLD}
    outgoingLight*=tileHue*wear*tileRelief*grain;
    if(fhNight>.5)outgoingLight*=.82;
  `);

  for(const [id,m] of [["rterra",ridgeTerra],["chimcap",chimneyCapMat]]){
    shade(m,id,`
      vec3 n=fhN;vec2 q=fhFace(hkPos,n);float fw=fhFine(q);
      float seg=1.-smoothstep(.0,.03+fw,abs(fract((hkPos.x+hkPos.z)*3.8)-.5)*.26);
      float wear=.88+.20*hsValue(hkPos.xz*1.4)+.10*(hsValue(q*18.)-.5);
      ${HOLD}
      outgoingLight*=wear*(1.-.18*seg);
    `);
  }

  shade(ridgeCream,"rcream",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);
    float a=hsValue(hkPos.xz*.9+3.),b=hsValue(q*14.);
    vec3 tone=mix(vec3(.86,.84,.80),vec3(1.04,1.02,.98),a)*(.93+.12*b);
    tone=mix(tone,tone*vec3(.80,.76,.70),smoothstep(.58,.86,hsValue(hkPos.xz*2.8))*.40);
    ${HOLD}
    outgoingLight*=tone;
  `);

  // 3. Unpainted Hong Kong Coarse Granite (North G/F Doric columns) & Light Warm-Grey Dressed Stone (North/Pavilion floor!)
  shade(graniteCol,"granite",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);float fw=fhFine(q),near=1.-smoothstep(.003,.018,fw);
    float a=hsValue(q*2.4+1.5),b=hsValue(q*19.),c=hsValue(q*72.),fleck=hsHash(floor(q*140.));
    vec3 tone=mix(vec3(.88,.86,.82),vec3(1.08,1.05,.99),a);
    tone*=1.+(.14*(b-.5)+near*(.24*(c-.5)+.22*(fleck-.5)));
    tone*=1.-.24*exp(-max(hkPos.y-.26,0.)*2.4)*(.5+.6*hsValue(vec2(q.x*5.,1.)));
    ${HOLD}
    outgoingLight*=tone*fhShade(hkPos,n);
    ${NIGHT}
  `);

  shade(northStoneMat,"northstone",`
    vec3 n=fhN;vec2 p=hkPos.xz;float fw=fhFine(p),near=1.-smoothstep(.004,.025,fw);
    vec2 s=vec2(.75,.75),g=p/s;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;
    float j=(1.-smoothstep(.004,.010+fw,min(r.x,r.y)))*min(1.,.016/fw+.08);
    float h=hsHash(id);
    vec3 tone=vec3(.90+.14*h+.10*(hsValue(p*.7)-.5)+near*.14*(hsValue(p*42.)-.5));
    tone*=1.-.26*j;
    ${HOLD}
    outgoingLight*=tone*fhShade(hkPos,n);
    ${NIGHT}
  `);

  // 4. Colonial Timber: Dark Espresso Casements, Varnished Solid Timber Entrance Doors,
  //    AND Two-Tone Entrance Portal (dark varnished jambs/lintel/fanlight vs weathered pale greyish-taupe corbels, 04.jpg & 07.jpg!)
  for(const [id,m,grainScale] of [["dwood",darkWood,36],["dtimb",doorTimber,32],["wtimb",warmTimber,30]]){
    shade(m,id,`
      vec3 n=fhN;vec2 q=fhFace(hkPos,n);float fw=fhFine(q),near=1.-smoothstep(.003,.02,fw);
      float g1=hsValue(vec2(q.x*${grainScale.toFixed(1)},q.y*2.6));
      float g2=hsValue(q*4.5+5.);
      vec3 tone=vec3(.88+.22*g2+near*.22*(g1-.5));
      tone=mix(tone,tone*vec3(1.16,1.10,1.00),smoothstep(.58,.88,g2)*.24);
      ${HOLD}
      outgoingLight*=tone*fhShade(hkPos,n);
      ${NIGHT}
    `);
  }

  // Two-tone Entrance Portal shader: dark varnished walnut door frame & cornice vs
  // weathered BROWN-GREY carved timber on all 4 S-scroll acanthus brackets with deep crevice AO (07.jpg!)
  const corbelZ0=(ctx.Z1-3.15).toFixed(3);
  const corbelY=(ctx.Y.deck+3.01).toFixed(3);
  shade(woodArch,"warch-twotone",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);float fw=fhFine(q),near=1.-smoothstep(.003,.02,fw);
    float g1=hsValue(vec2(q.x*36.,q.y*3.8));
    float g2=hsValue(q*6.2+4.);
    float g3=hsValue(vec2(q.x*14.,q.y*12.)+11.3);
    float dz=hkPos.z-(${corbelZ0});
    float isCorbel=smoothstep(.085,.105,dz)*(1.-smoothstep(${corbelY}-.025,${corbelY}+.010,hkPos.y));
    float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    vec3 darkCol=diffuseColor.rgb*lum0*vec3(.78,.72,.66)*(.88+.22*g2+near*.20*(g1-.5));
    // Authentic dry matte weathered BROWN-GREY carved timber (07.jpg — earthy olive-taupe wood, NOT cream or metallic grey!):
    // deep dark umber crevice AO in leaf gaps & recessed backing bed, warm weathered brown-grey on proud carving!
    float depthAO=smoothstep(.095,.235,dz);
    float fluteRelief=smoothstep(.06,.88,abs(n.z));
    float underShade=mix(.50,1.0,smoothstep(-.55,.22,n.y));
    vec3 creviceCol=vec3(.078,.060,.045);
    vec3 woodGreyBrown=vec3(.305,.258,.202)*(.84+.26*g2+.15*(g3-.5)+near*.26*(g1-.5));
    vec3 carvedCol=mix(creviceCol,woodGreyBrown,clamp(depthAO*.76+fluteRelief*.28,0.,1.))*underShade*lum0;
    outgoingLight=mix(darkCol,carvedCol,isCorbel)*fhShade(hkPos,n);
    ${NIGHT}
  `);

  // 5. Crisp Metre-Scale Louver & Shutter Shaders
  //    (a) Standard interior white louvers behind reflective French casements (11.jpg, 40.jpg, 12.jpg)
  shade(louverWhite,"louver-white",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);float fw=fhFine(q);
    float pitch=.078;
    float s=fract(hkPos.y/pitch);
    float fade=1.-smoothstep(.022,.085,fw);
    float slat=mix(.84,.46+.60*smoothstep(.10,.45,s)*(1.-.34*smoothstep(.74,.96,s)),fade);
    float mott=.94+.10*hsValue(q*1.8);
    ${HOLD}
    outgoingLight*=slat*mott*fhShade(hkPos,n);
    ${NIGHT}
  `);

  //    (b) Deep-shaded 1/F South & North recessed veranda louvers (darker in deep colonnade shadow, 44.jpg, 40.jpg)
  shade(louverDeep,"louver-deep",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);float fw=fhFine(q);
    float pitch=.078;
    float s=fract(hkPos.y/pitch);
    float fade=1.-smoothstep(.025,.09,fw);
    float slat=mix(.54,.28+.44*smoothstep(.12,.45,s)*(1.-.36*smoothstep(.74,.96,s)),fade);
    ${HOLD}
    outgoingLight*=slat*(.92+.12*hsValue(q*2.))*fhShade(hkPos,n);
    ${NIGHT}
  `);

  //    (c) West & East 1/F enclosed veranda screens: BRIGHT WHITE horizontal louvers inside dark wood frames (58.jpg, 11.jpg!)
  shade(westLouverMat,"west-louver",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);float fw=fhFine(q);
    float pitch=.082;
    float s=fract(hkPos.y/pitch);
    float fade=1.-smoothstep(.04,.18,fw);
    // Crisp bright warm-white timber louver slats separated by sharp dark horizontal shadow slits (58.jpg!)
    float slatFace=smoothstep(.14,.40,s)*(1.-smoothstep(.66,.88,s));
    vec3 tone=mix(vec3(.24,.22,.20),vec3(1.06,1.05,1.01),mix(.72,slatFace,fade));
    tone*=.94+.10*hsValue(q*2.0);
    ${HOLD}
    outgoingLight*=tone*fhShade(hkPos,n);
    ${NIGHT}
  `);

  //    (d) 1/F White horizontal timber transom louver frieze (11.jpg, 38.jpg, 40.jpg)
  shade(transomLouverMat,"transom-louver",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);float fw=fhFine(q);
    float pitch=.125;
    float s=fract(hkPos.y/pitch);
    float fade=1.-smoothstep(.03,.12,fw);
    float blade=mix(.78,.34+.76*smoothstep(.12,.44,s)*(1.-.28*smoothstep(.76,.96,s)),fade);
    float wear=.94+.10*hsValue(q*2.1);
    ${HOLD}
    outgoingLight*=blade*wear*fhShade(hkPos,n);
    ${NIGHT}
  `);

  // 6. Dark Metal Drip Fascia, Inner Shadows, Mint Handrails, Park Wood, Vertical Timber Log-Roll Stakes & Dark Mossy Boulders
  shade(fasciaDark,"fascia",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);
    float s=hsValue(vec2(q.x*3.5,2.)),t=hsValue(q*8.);
    outgoingLight*=.86+.24*t;
    outgoingLight=mix(outgoingLight,outgoingLight*1.32+.01,smoothstep(.68,.92,s*.7+t*.4)*.35);
    ${NIGHT}
  `);
  shade(innerDark,"inner",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);
    outgoingLight*=.82+.28*hsValue(q*1.8);
    if(fhNight>.5)outgoingLight+=vec3(.12,.09,.05);
  `);
  shade(mintRail,"mintrail",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);
    outgoingLight*=.90+.18*hsValue(q*4.5);
    ${NIGHT}
  `);
  shade(parkWood,"parkwood",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);
    float g=hsValue(vec2(q.x*16.,q.y*2.2))*.6+hsValue(q*3.)*.4;
    outgoingLight*=.74+.42*g;
    ${NIGHT}
  `);
  // Vertical short rounded timber log-roll lawn edging stakes (54.jpg, 11.jpg — 0.10 m cylindrical stake ribs!)
  shade(logRollMat,"logroll",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);float fw=fhFine(q);
    float st=fract((hkPos.x+hkPos.z*1.15)/.105);
    float cyl=sin(3.14159*st);
    float gap=1.-smoothstep(.0,.14,min(st,1.-st));
    float fade=1.-smoothstep(.02,.09,fw);
    float stake=mix(.86,(.64+.48*cyl)*(1.-.55*gap),fade);
    float wood=.82+.32*hsValue(vec2(floor((hkPos.x+hkPos.z*1.15)/.105)*3.7,q.y*4.));
    ${HOLD}
    outgoingLight*=stake*wood;
    ${NIGHT}
  `);
  shade(parkGreen,"parkgreen",`
    vec3 n=fhN;vec2 q=fhFace(hkPos,n);
    outgoingLight*=.86+.24*hsValue(q*3.5);
    ${NIGHT}
  `);
  // Dark craggy weathered mossy Hong Kong granite boulders (02.jpg, 54.jpg, 12.jpg)
  shade(boulderRock,"boulder",`
    vec3 n=fhN;vec2 q=vec2(hkPos.x*2.8+hkPos.z*2.4,hkPos.y*3.1);
    float crack=smoothstep(.65,.92,hsValue(q*3.8+2.1));
    float vein=sin(q.x*5.2+q.y*9.+hsValue(q*3.0)*4.5)*.12;
    float grit=hsValue(q*38.)*.24+hsValue(q*11.)*.12;
    float moss=smoothstep(.38,.78,hsValue(hkPos.xz*3.2+4.))*(smoothstep(.15,.85,n.y)*.72+exp(-max(hkPos.y,0.)*2.2)*.50);
    vec3 tone=vec3(.88+vein+grit)*(1.-.28*crack);
    tone=mix(tone,tone*vec3(.68,.84,.48),moss*.60);
    ${HOLD}
    outgoingLight*=tone;
    ${NIGHT}
  `);

  // 7. Charcoal-Grey Flamed Granite Veranda Deck (Main House South/West/East, 11.jpg, 44.jpg)
  shade(slateDeck,"slate",`
    vec3 n=fhN;vec2 p=hkPos.xz;float fw=fhFine(p),near=1.-smoothstep(.003,.02,fw);
    vec2 s=vec2(.62,.62),g=p/s;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;
    float j=(1.-smoothstep(.003,.008+fw,min(r.x,r.y)))*min(1.,.014/fw+.08);
    float h=hsHash(id);
    vec3 tone=vec3(.88+.18*h+.10*(hsValue(p*.8)-.5)+near*.14*(hsValue(p*48.)-.5));
    tone*=1.-.38*j;
    tone*=1.+.08*hsValue(p*1.6+3.);
    ${HOLD}
    outgoingLight*=tone*fhShade(hkPos,n);
    ${NIGHT}
  `);

  // 8. Ground Surfaces with Smooth Organic Perimeter Edge-Fade (ZERO hard straight borders!)
  const MAP_BLEND=atlas?`
    float eAlpha=fhEdge(hkPos.xz);
    outgoingLight=mix(vec3(.014,.032,.041),outgoingLight,smoothstep(0.,.65,eAlpha));
    diffuseColor.a*=eAlpha;
  `:`
    diffuseColor.a*=fhEdge(hkPos.xz);
  `;

  //    (a) Rich Shaded Subtropical Hong Kong Park Lawn (anisotropic fwMin keeps blades sharp at 1.6 m!)
  lawnMat.transparent=true;lawnMat.depthWrite=true;
  shade(lawnMat,"lawn",`
    vec3 n=fhN;vec2 p=hkPos.xz;
    float fwMin=max(min(length(dFdx(p)),length(dFdy(p))),1e-4);
    float nearBlade=1.-smoothstep(.025,.24,fwMin);
    float fineBlade=1.-smoothstep(.008,.075,fwMin);
    float broad=hsValue(p*.10+1.7);
    float mid=hsValue(p*.48+6.3);
    float clump=hsValue(p*2.2+12.4);
    float tuft=hsValue(p*7.5+3.1)*.55+hsValue(p*19.5+9.2)*.45;
    float micro=hsValue(p*48.)*.55+hsHash(floor(p*92.))*.45;
    vec3 lush=vec3(.076,.138,.033);
    vec3 olive=vec3(.112,.136,.043);
    vec3 dryWarm=vec3(.166,.144,.062);
    vec3 mossDark=vec3(.042,.084,.023);
    vec3 c=mix(lush,olive,broad);
    c=mix(c,dryWarm,smoothstep(.50,.82,mid*.62+clump*.38)*.58);
    c=mix(c,mossDark,smoothstep(.46,.78,1.-mid*.7-clump*.3)*.52);
    float thatch=smoothstep(.60,.86,hsValue(p*3.4+19.))*smoothstep(.48,.82,tuft)*nearBlade;
    c=mix(c,vec3(.152,.126,.070),thatch*.52);
    float soil=smoothstep(.64,.88,hsValue(p*.9+21.))*smoothstep(.52,.82,clump)*.36;
    c=mix(c,vec3(.106,.086,.056),soil);
    c*=1.+(clump-.5)*.26+nearBlade*(tuft-.5)*.46+fineBlade*(micro-.5)*.34;
    float shadeC=fhCanopyShade(p);
    c*=1.-.52*shadeC;
    float bld=exp(-max(max(abs(p.x+4.245)-17.6,abs(p.y+14.5)-11.8),0.)*.55)*.34;
    c*=1.-bld;
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum*1.06;
    ${NIGHT}
    ${MAP_BLEND}
  `);

  //    (b) Hong Kong Park Interlocking Zigzag Concrete Pavers (聯鎖波浪磚, 11.jpg, 53.jpg, 54.jpg)
  brickPave.transparent=true;brickPave.depthWrite=true;
  shade(brickPave,"brickpave",`
    vec3 n=fhN;vec2 p=hkPos.xz;
    float fwMin=max(min(length(dFdx(p)),length(dFdy(p))),1e-4);
    float near=1.-smoothstep(.008,.075,fwMin);
    vec2 s=vec2(.22,.11);
    float zig=sin(p.x*28.5)*.022;
    vec2 g=vec2(p.x/s.x,(p.y+zig)/s.y);
    g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),f=fract(g);
    vec2 d=min(f,1.-f)*s;
    float gone=smoothstep(.09,.36,fwMin);
    float joint=(1.-smoothstep(.005,.015+fwMin,min(d.x,d.y)))*min(1.,.024/fwMin+.14)*(1.-gone*.62);
    float h=mix(hsHash(id),.5,gone);
    vec3 c=mix(vec3(.24,.205,.168),vec3(.35,.30,.248),h);
    c*=mix(vec3(.90,.91,.93),vec3(1.08,1.02,.96),hsValue(p*.28+4.2));
    c*=1.+near*(.24*(hsValue(p*65.)-.5)+.14*(hsHash(floor(p*190.))-.5));
    c=mix(c,vec3(.110,.095,.080),joint*.72);
    c*=1.-.22*smoothstep(.54,.86,hsValue(p*.85+11.));
    c*=1.-.42*fhCanopyShade(p);
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum*1.04;
    ${NIGHT}
    ${MAP_BLEND}
  `);

  //    (c) K.S. Lo Gallery Curved Fan-Laid Grey Granite Setts with soft blended apron into zigzag brick path (12.jpg, view-pavilion)
  granitePave.transparent=true;granitePave.depthWrite=true;
  shade(granitePave,"ks-setts",`
    vec3 n=fhN;vec2 p=hkPos.xz;
    float fwMin=max(min(length(dFdx(p)),length(dFdy(p))),1e-4);
    float near=1.-smoothstep(.008,.075,fwMin);
    vec2 org=vec2(26.5,56.5);
    vec2 rel=p-org;
    float rad=length(rel),ang=atan(rel.y,rel.x);
    float rowW=.26,colW=.20;
    float rRow=floor(rad/rowW);
    float arcLen=max(rad,1.5)*ang;
    float rCol=floor(arcLen/colW+mod(rRow,2.)*.5);
    float dr=min(fract(rad/rowW),1.-fract(rad/rowW))*rowW;
    float dc=min(fract(arcLen/colW+mod(rRow,2.)*.5),1.-fract(arcLen/colW+mod(rRow,2.)*.5))*colW;
    float gone=smoothstep(.10,.42,fwMin);
    float joint=(1.-smoothstep(.007,.017+fwMin,min(dr,dc)))*min(1.,.028/fwMin+.18)*(1.-gone*.55);
    float h=mix(hsHash(vec2(rCol,rRow)),.5,gone);
    vec3 c=mix(vec3(.17,.19,.205),vec3(.27,.29,.305),h)*(.88+.22*hsValue(p*.7));
    c*=1.+near*.22*(hsHash(floor(p*150.))-.5);
    c=mix(c,vec3(.065,.075,.085),joint*.80);
    c*=1.-.36*fhCanopyShade(p);
    float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=c*lum*1.06;
    // Soft feathered transition where K.S. Lo sett path joins the zigzag brick main path (x < 15.8)
    float seamBlend=smoothstep(12.2,14.8,p.x+0.35*(p.y-46.0));
    ${NIGHT}
    ${MAP_BLEND}
    diffuseColor.a*=seamBlend;
  `);

  return {
    street,
    setNight(on){night.value=on?1:0;}
  };
};
