(() => {
  // World-space architectural finishes for Hong Kong Central Library (close exterior & viewer).
  // Calibrated to 2017-2026 dated photographs: warm buff/rosy-ochre ashlar sandstone cladding with
  // crisp panel joints, block tonal variation, vertical rain-streak weathering below canopy lip,
  // sills and cornices; speckled Hong Kong pink-brown granite plinths & fountain; deep ink blue-green
  // curtain wall glass with strong dark-charcoal spandrels & per-pane variance; dark glossy water;
  // transparent reflective lobby/lift glass; smooth grey bridge deck; multi-tone geometric & radial
  // granite plaza paving; and smooth dark-map perimeter fade along Causeway Road & Moreton Terrace.
  window.buildCentralLibraryMaterials = ctx => {
    const { T, hk, detail, atlas, CX, CZ, Y_PODIUM, Y_LOGGIA, Y_UPPER_GLASS, Y_ARCH_SPRING, Y_TEMPLE, Y_WING_TOP, Y_MAIN_TOP, mats } = ctx;
    const street = window.HK_PROPS.street({ hk, detail });
    const night = { value: 0 };

    const DECL = street.STREET + `
      uniform float clNight;
      vec3 clNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
      #define clN clNormal(inverseTransformDirection(normal,viewMatrix))
      vec2 clFace(vec3 p,vec3 n){return abs(n.y)>.65?p.xz:abs(n.x)>abs(n.z)?vec2(-sign(n.x)*p.z,p.y):vec2(sign(n.z)*p.x,p.y);}
      float clFine(vec2 p){return max(length(fwidth(p)),1e-4);}
      // Natural daylight occlusion under deep canopies, 5/F-6/F sky-loggia, G/F gallery overhang, and rear colonnade.
      float clDay(vec3 p,vec3 n){
        float k=1.;
        if(p.y>4.8&&p.y<9.1&&p.z>19.2&&p.z<25.2&&abs(p.x-(${CX.toFixed(2)}))<10.2)
          k*=mix(1.,.58,smoothstep(25.2,20.5,p.z));
        if(p.y<4.85&&p.z>28.&&p.z<38.&&abs(p.x-(${CX.toFixed(2)}))<14.)
          k*=mix(1.,.64,smoothstep(38.,32.6,p.z));
        if(p.y>(${Y_LOGGIA.toFixed(2)}-0.1)&&p.y<32.6&&abs(p.x-(${CX.toFixed(2)}))<13.){
          float dF=smoothstep(22.3,18.2,p.z)*step(15.,p.z);
          float dR=smoothstep(-25.5,-21.4,p.z)*step(p.z,-18.);
          k*=mix(1.,.55,max(dF,dR));
        }
        if(p.y<15.8&&p.z<(-21.8)&&p.z>(-34.2)&&abs(p.x-(${CX.toFixed(2)}))<32.5)
          k*=mix(1.,.66,smoothstep(-34.2,-26.5,p.z));
        return k;
      }
      vec3 clNightGlow(vec3 p,vec3 n){
        float front=step(18.,p.z)*smoothstep(40.,14.,abs(p.x-(${CX.toFixed(2)})));
        float up=0.;
        up+=front*.55*exp(-pow((p.y-11.0)/5.2,2.));
        up+=front*.48*exp(-pow((p.y-29.5)/5.8,2.));
        up+=front*.62*exp(-pow((p.y-46.5)/7.5,2.));
        float plaza=step(22.,p.z)*step(p.z,54.)*exp(-max(p.y-5.0,0.)*.25);
        return vec3(1.0,.82,.52)*(up+plaza*.24)*.45;
      }
    `;
    const HOLD = `float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.78);`;
    const NIGHT_ADD = `if(clNight>.5)outgoingLight+=diffuseColor.rgb*clNightGlow(hkPos,n);`;
    const uniforms = () => ({ ...street.uniforms(), clNight: night });
    const shade = (mat, key, body, extra = "", more = {}) =>
      hk.shader(mat, "cl-" + key, body, { ...uniforms(), ...more }, DECL + extra);

    // -------------------------------------------------------------------------
    // 1. ASHLAR SANDSTONE CLADDING (stone, stoneWarm, stoneTrim, stoneDark)
    // -------------------------------------------------------------------------
    const SANDSTONE = (scaleW, scaleH, streakAmt, warmShift) => `
      vec3 n=clN;vec2 q=clFace(hkPos,n);float fw=clFine(q),near=1.-smoothstep(.003,.024,fw);
      float y=hkPos.y;
      bool flat0=abs(n.y)>.65;
      bool canopy=y>8.9&&y<13.2&&hkPos.z>19.5&&hkPos.z<25.3&&abs(hkPos.x-(${CX.toFixed(2)}))<10.2;
      vec2 sz=canopy?vec2(1.94,1.04):flat0?vec2(1.25,1.25):vec2(${scaleW.toFixed(2)},${scaleH.toFixed(2)});
      vec2 g=q/sz+vec2(.5,.12),id=floor(g),f=fract(g);
      vec2 d=min(f,1.-f)*sz;
      float h1=hsHash(id+floor(n.xz*3.)*7.);
      float h2=hsHash(id*1.7+vec2(13.,29.));
      vec3 blockTint=mix(vec3(.925,.905,.885),vec3(1.075,1.045,.995),h1);
      blockTint=mix(blockTint,blockTint*vec3(1.05,.96,.90),smoothstep(.58,.92,h2)*${warmShift.toFixed(2)});
      float grain=hsValue(q*vec2(26.,38.)+h1*11.)*.6+hsValue(q*vec2(95.,110.))*.4;
      float macro=hsValue(q*vec2(.35,.22)+3.7);
      vec3 tone=blockTint*(.94+.12*macro)*(1.+near*.12*(grain-.5));

      float jx=1.-smoothstep(.004,.012+fw*.9,d.x);
      float jy=1.-smoothstep(.004,.012+fw*.9,d.y);
      float joint=max(jx,jy)*min(1.,.020/fw+.18);
      tone*=1.-.42*joint;
      tone*=1.+.05*(1.-smoothstep(.012,.045+fw,d.y))*step(.5,f.y)*near;

      // Vertical Hong Kong subtropical rain-streak weathering (06.jpg, 10.jpg, 11.jpg, 16.jpg)
      float c1=hsValue(vec2(q.x*5.2,1.3)),c2=hsValue(vec2(q.x*1.5,7.1)),c3=hsValue(vec2(q.x*18.,y*.45));
      float streak=smoothstep(.40,.80,c1*.50+c2*.25+c3*.35);
      if(!flat0){
        if(canopy){
          float dc=max(13.12-y,0.);
          float canRun=streak*(1.-smoothstep(0.,.65+2.6*c1,dc))+.24*exp(-dc*3.2);
          tone=mix(tone,tone*vec3(.60,.55,.46),clamp(canRun*.84,0.,.80));
        }
        float rAmt=0.;
        float ledges[6];
        ledges[0]=52.10;ledges[1]=50.90;ledges[2]=50.05;ledges[3]=44.50;ledges[4]=${Y_LOGGIA.toFixed(2)};ledges[5]=4.88;
        for(int i=0;i<6;i++){
          float dl=ledges[i]-y;
          if(dl>0.&&dl<2.8) rAmt=max(rAmt,streak*(1.-smoothstep(0.,.45+1.8*c2,dl))+.16*exp(-dl*6.));
        }
        // Rain stains dripping under all 10 window sill rows (spaced every 3.92 m from y=8.9..48.8, verified in 11.jpg!)
        if(y>7.6&&y<49.5){
          float wy=fract((y-8.95)/3.92);
          float ds=(1.-wy)*3.92;
          rAmt=max(rAmt,streak*.68*(1.-smoothstep(0.,.38+1.35*c1,ds))*step(ds,1.85));
        }
        tone=mix(tone,tone*vec3(.68,.63,.54),clamp(rAmt*${streakAmt.toFixed(2)},0.,.62));
        float footG=exp(-max(y,0.)*2.1);
        float footP=step(4.80,y)*exp(-max(y-4.92,0.)*2.8);
        tone*=1.-.26*max(footG,footP*.82)*(.45+.55*c1);
      } else if(n.y>0.){
        tone*=mix(vec3(.82,.80,.75),vec3(.66,.64,.58),smoothstep(.25,.85,hsValue(q*.9)*.6+hsValue(q*4.)*.4));
      } else {
        tone*=vec3(1.06,1.02,.96);
      }
      ${HOLD}
      outgoingLight*=tone*clDay(hkPos,n);
      ${NIGHT_ADD}
    `;
    shade(mats.stone, "stone", SANDSTONE(1.85, 1.05, 0.58, 0.42));
    shade(mats.stoneWarm, "stonewarm", SANDSTONE(1.75, 1.05, 0.62, 0.50));
    shade(mats.stoneTrim, "stonetrim", SANDSTONE(1.45, 0.85, 0.44, 0.28));
    shade(mats.stoneDark, "stonedark", SANDSTONE(1.20, 0.72, 0.55, 0.35));

    // -------------------------------------------------------------------------
    // 2. SPECKLED POLISHED & FLAMED HONG KONG GRANITE (plinth, fountain, stairs, coping, blackGranite)
    // -------------------------------------------------------------------------
    const GRANITE = (jointW, jointH, gloss, stairStripe) => `
      vec3 n=clN;vec2 q=clFace(hkPos,n);float fw=clFine(q),near=1.-smoothstep(.002,.018,fw);
      vec2 sz=vec2(${jointW.toFixed(2)},${jointH.toFixed(2)}),g=q/sz,id=floor(g),f=fract(g);
      vec2 d=min(f,1.-f)*sz;
      float h=hsHash(id+floor(n.xz*2.)*11.);
      float sp1=hsHash(floor(q*180.));
      float sp2=hsHash(floor(q*72.)+17.);
      float sp3=hsValue(q*14.+h*7.);
      vec3 crys=vec3(.92+.14*h)*(.88+.24*sp3);
      crys=mix(crys,crys*vec3(1.22,1.06,.96),smoothstep(.65,.92,sp2)*near);
      crys=mix(crys,crys*vec3(.52,.50,.48),step(.78,sp1)*near*.65);
      crys=mix(crys,crys*vec3(1.25,1.22,1.18),step(.88,sp2)*near*.45);
      float joint=max(1.-smoothstep(.003,.010+fw*.8,d.x),1.-smoothstep(.003,.010+fw*.8,d.y))*min(1.,.018/fw+.14);
      crys*=1.-.38*joint;
      ${stairStripe ? `
        if(n.y>.65){
          float st=fract((52.8-hkPos.z)/(17.2/24.));
          float nose=smoothstep(.04,.09,st)*(1.-smoothstep(.16,.21,st));
          crys=mix(crys,vec3(1.55,1.38,1.02),nose*.65);
        }
        if(abs(n.y)<.5) crys*=.82;
        float footWear=exp(-pow(fract((hkPos.x-(${CX.toFixed(2)}))/17.75+.5)-.5,2.)*8.);
        crys*=.96+.08*footWear;
      ` : `
        if(abs(n.y)<.6){
          float damp=exp(-max(hkPos.y,0.)*2.8);
          crys*=1.-.22*damp;
        }
      `}
      ${HOLD}
      outgoingLight*=crys*clDay(hkPos,n);
      ${gloss > 0 ? `
        vec3 ray=hsRay();float fres=pow(1.-abs(dot(n,ray)),4.);
        outgoingLight+=hsSoft(hkPos,reflect(ray,n),.12)*(.04+${gloss.toFixed(2)}*fres)*hkStrength*(1.-.82*clNight)*clDay(hkPos,n);
      ` : ""}
      ${NIGHT_ADD}
    `;
    shade(mats.plinthGranite, "plinth", GRANITE(1.35, 0.78, 0.24, false));
    shade(mats.copingGranite, "coping", GRANITE(1.10, 0.55, 0.14, false));
    shade(mats.fountainGranite, "fountain", GRANITE(1.20, 0.65, 0.48, false));
    shade(mats.stairGranite, "stair", GRANITE(1.40, 0.45, 0.10, true));
    shade(mats.blackGranite, "blackgranite", GRANITE(1.20, 0.60, 0.54, false));

    // -------------------------------------------------------------------------
    // 3. DEEP INK BLUE-GREEN CURTAIN-WALL GLASS, STRONG DARK SPANDRELS & PER-PANE VARIANCE (01.jpg, 05.jpg, 11.jpg!)
    // -------------------------------------------------------------------------
    const GLASS_BODY = (reflAmt, intAmt, isWindow) => `
      vec3 n=clN,ray=hsRay();
      vec2 q=clFace(hkPos,n);
      // Individual glass pane grid (1.50 m x 3.85 m) with subtle per-pane normal & reflectance wobble (eye-near 189°!)
      vec2 pane=vec2(q.x/1.50,(hkPos.y-4.90)/3.85);
      vec2 pid=floor(pane);
      float ph=hsHash(pid+floor(n.xz*3.)*5.);
      float ph2=hsHash(pid*1.3+vec2(23.,7.));
      vec3 wn=normalize(n+vec3((ph-.5)*.036,(ph2-.5)*.024,(ph-.5)*.036));
      vec3 refl=hsSoft(hkPos,reflect(ray,wn),.05);
      float fres=pow(1.-abs(dot(wn,ray)),3.0);
      // Ray-marched interior reading room: floor slab every 3.85 m + strong dark-charcoal spandrel bands + gentle ceiling light rows
      float fy=fract((hkPos.y-4.90)/3.85);
      float into=max(-dot(ray,n),.14);
      float roomD=${isWindow ? "2.4" : "4.5"};
      float tCeil=ray.y>0.01?(1.-fy)*3.85/ray.y:99.;
      float tFloor=ray.y<-0.01?(-fy)*3.85/ray.y:99.;
      float tBack=roomD/into;
      float tHit=min(tBack,min(tCeil,tFloor));
      vec3 hitP=hkPos+ray*tHit;
      vec3 room=vec3(.025,.045,.055);
      if(tCeil<tBack&&tCeil<tFloor){
        float stripU=abs(fract(hitP.x/2.4)-.5)*2.4;
        float tube1=(1.-smoothstep(.08,.36,stripU))*smoothstep(.25,.55,fract(hitP.z*.32));
        room=mix(vec3(.05,.08,.09),vec3(.30,.40,.38),tube1*.38);
      } else if(tFloor<tBack){
        room=vec3(.025,.035,.042)*(.85+.3*hsValue(hitP.xz*.8));
      } else {
        float shelf=step(.48,fract(hitP.y*1.6))*step(fy,.58);
        room=mix(vec3(.06,.065,.060),vec3(.03,.032,.034),shelf*.50);
      }
      // Strong dark-charcoal opaque spandrel bands at floor-slab zones (clearly visible in 01.jpg, 05.jpg, 11.jpg!)
      float spandrel=clamp(smoothstep(.74,.86,fy)+smoothstep(.16,.06,fy),0.,1.);
      room*=1.-.90*spandrel;
      float litRoom=step(.44,hsHash(vec2(floor(q.x/4.5),floor(hkPos.y/3.85)+floor(n.x*2.+n.z*3.))));
      vec3 nightInt=mix(vec3(.92,.72,.40),vec3(.70,.84,.92),step(.72,ph))*(.16+.84*litRoom)*(1.-spandrel);
      room=mix(room*${intAmt.toFixed(2)},nightInt*.40,clNight);
      vec3 baseGlass=mix(diffuseColor.rgb*(.75+.35*ph),vec3(.012,.024,.030),spandrel*.85);
      vec3 glassCol=baseGlass+room;
      float paneRefl=.82+.36*ph2;
      float rW=clamp((${reflAmt.toFixed(2)}+.46*fres)*paneRefl*hkStrength*(1.-.80*clNight),0.,.76);
      vec3 skyTint=vec3(.24,.56,.66)*(.84+.26*ph);
      outgoingLight=mix(glassCol,refl*skyTint+baseGlass*.22,rW);
    `;
    shade(mats.glass, "glass", GLASS_BODY(0.30, 0.80, false));
    shade(mats.glassWin, "glasswin", GLASS_BODY(0.26, 0.65, true));
    shade(mats.glassDark, "glassdark", GLASS_BODY(0.22, 0.24, true));

    // Genuinely transparent low-haze Fresnel-reflective architectural glass (clear visibility into deep warm-lit 1/F & G/F interiors! 06.jpg, 09.jpg, 15.jpg)
    const CLEAR_GLASS = (tintR, tintG, tintB, opBase, reflScale) => `
      vec3 n=clN,ray=hsRay();
      vec3 refl=hsSoft(hkPos,reflect(ray,n),.06);
      float fres=pow(1.-abs(dot(n,ray)),3.2);
      outgoingLight=mix(vec3(${tintR},${tintG},${tintB}),refl*vec3(.38,.56,.62),clamp(.16+${reflScale}*fres,0.,.78)*hkStrength*(1.-.72*clNight));
      diffuseColor.a=clamp(${opBase}+.38*fres,0.12,0.62);
    `;
    shade(mats.clearGlass, "clearglass", CLEAR_GLASS(0.04, 0.08, 0.10, 0.15, 0.52));
    shade(mats.lobbyGlass, "lobbyglass", CLEAR_GLASS(0.05, 0.09, 0.11, 0.20, 0.52));
    shade(mats.greenCanopyGlass, "greencanopy", CLEAR_GLASS(0.06, 0.24, 0.21, 0.44, 0.46));

    // Dark glossy rippling reflective dark-teal pool water (Globe Fountain & sunken S-wave waterfall basins — 07.jpg, 10.jpg!)
    shade(mats.waterMat, "water", `
      vec2 q=hkPos.xz;
      float r1=hsValue(q*4.5)-.5,r2=hsValue(q*13.0+3.7)-.5;
      float rip=sin(length(q-vec2(${CX.toFixed(2)},28.2))*14.)*.04+sin(q.y*12.+q.x*5.)*.03;
      vec3 wn=normalize(vec3(r1*.14+r2*.08+rip,1.,r2*.14-r1*.08+rip));
      vec3 ray=hsRay();
      vec3 refl=hsSoft(hkPos,reflect(ray,wn),.06);
      float fres=pow(1.-abs(dot(wn,ray)),2.8);
      vec3 deepCol=vec3(.010,.032,.038)*(.82+.34*hsValue(q*2.2));
      outgoingLight=mix(deepCol,refl*vec3(.28,.44,.50),.14+.56*fres);
      if(clNight>.5)outgoingLight+=vec3(.12,.10,.06);
    `);

    // -------------------------------------------------------------------------
    // 4. METALS, LOUVERS, WHITE PAINTED CONCRETE, BRIDGE DECK, INTERIORS, ROCKERY & GRAVEL
    // -------------------------------------------------------------------------
    street.steel(mats.stainless, { tint: [0.68, 0.71, 0.73], blur: 0.09, grain: 0.32, key: "cl-ss" });
    street.steel(mats.bronze, { tint: [0.16, 0.18, 0.19], blur: 0.12, grain: 0.22, key: "cl-brz" });
    street.steel(mats.mullion, { tint: [0.14, 0.18, 0.20], blur: 0.18, grain: 0.18, key: "cl-mul" });

    shade(mats.louvreDark, "louvre", `
      vec3 n=clN;vec2 q=clFace(hkPos,n);float fw=clFine(q);
      float blade=fract(hkPos.y/.14);
      float seen=1.-smoothstep(.02,.12,fw);
      float slat=mix(.78,.46+.92*smoothstep(.15,.72,blade)-.42*smoothstep(.82,1.,blade),seen);
      float vBar=1.-.32*(1.-smoothstep(.015,.035+fw,abs(fract(q.x/.92)-.5)*.92))*seen;
      ${HOLD}
      outgoingLight*=slat*vBar*(.94+.20*hsValue(q*1.8));
    `);
    shade(mats.whitePainted, "whitepaint", `
      vec3 n=clN;vec2 q=clFace(hkPos,n);
      float a=hsValue(q*.55),b=hsValue(q*3.2+4.);
      float weather=mix(.94,1.04,a)*(.96+.08*b);
      if(n.y>.65) weather*=.88+.10*hsValue(q*1.8);
      ${HOLD}
      outgoingLight*=weather*clDay(hkPos,n);
    `);
    shade(mats.bridgeDeck, "bridgedeck", `
      vec2 q=hkPos.xz;float fw=clFine(q),near=1.-smoothstep(.003,.020,fw);
      float g1=hsValue(q*.7),g2=hsValue(q*4.5+2.);
      vec2 s=abs(fract(q/3.2)-.5)*3.2;
      float seam=1.-smoothstep(.005,.014+fw,min(s.x,s.y));
      vec3 c=vec3(.24,.245,.242)*(.86+.20*g1+.10*g2)*(1.+near*.14*(hsHash(floor(q*140.))-.5));
      c*=1.-.32*seam*min(1.,.03/fw);
      float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      outgoingLight=c*lum0*clDay(hkPos,vec3(0.,1.,0.));
    `);
    shade(mats.roofDark, "roofdark", `
      vec2 q=hkPos.xz;float a=hsValue(q*.35),b=hsValue(q*2.1+5.);
      vec2 g=abs(fract(q/2.4)-.5)*2.4;float fw=clFine(q);
      float seam=1.-smoothstep(.008,.020+fw,min(g.x,g.y));
      outgoingLight*=(.78+.32*a+.14*(b-.5))*(1.-.22*seam*min(1.,.04/fw));
    `);
    shade(mats.roofLight, "rooflight", `
      vec3 n=clN;vec2 q=clFace(hkPos,n);float a=hsValue(q*.6),b=hsValue(q*3.2+2.);
      ${HOLD}
      outgoingLight*=(.88+.18*a+.10*(b-.5))*mix(1.,.78,smoothstep(.5,.9,n.y)*hsValue(q*1.5));
    `);
    shade(mats.pergolaMat, "pergola", `
      vec3 n=clN;vec2 q=clFace(hkPos,n);
      ${HOLD}
      outgoingLight*=(.90+.14*hsValue(q*1.2))*(1.-.18*smoothstep(.5,.9,n.y)*hsValue(q*2.5))*clDay(hkPos,n);
    `);
    shade(mats.soffitMat, "soffit", `
      vec2 q=hkPos.xz;float fw=clFine(q);
      float joint=1.-smoothstep(.005,.014+fw,min(abs(fract(q.x/1.2)-.5)*1.2,abs(fract(q.y/1.2)-.5)*1.2));
      ${HOLD}
      outgoingLight*=(.92+.12*hsValue(q*.9))*(1.-.18*joint*min(1.,.03/fw))*clDay(hkPos,clN);
    `);
    // Deep dark warm-lit architectural interiors (walnut/travertine walls, dark acoustic ceilings, glossy marble floors, museum crimson exhibition gallery — 06.jpg, 09.jpg!)
    // Calibrated in linear RGB for ACES Filmic so interiors read authentically recessed, shadowy & warmly lit rather than flat bright grey-white or pink!
    shade(mats.interiorWall, "intwall", `
      vec3 n=clN;vec2 q=clFace(hkPos,n);
      float panel=1.-.26*(1.-smoothstep(.01,.032,min(abs(fract(q.x/1.8)-.5)*1.8,abs(fract(q.y/1.2)-.5)*1.2)));
      float depthDim=mix(.42,1.0,smoothstep(5.5,19.5,hkPos.z));
      float spot=.48+.68*smoothstep(.20,1.,cos(q.x*1.35))*smoothstep(.3,3.8,fract(hkPos.y/4.9)*4.9);
      vec3 base=vec3(.052,.036,.024)*(.76+.28*hsValue(q*1.1))*panel*depthDim;
      outgoingLight=base*spot+vec3(.048,.030,.012)*spot*depthDim;
      if(clNight>.5)outgoingLight+=vec3(.24,.16,.07);
    `);
    shade(mats.interiorCeil, "intceil", `
      vec2 q=hkPos.xz;
      float tile=1.-.22*(1.-smoothstep(.008,.024,min(abs(fract(q.x/1.2)-.5)*1.2,abs(fract(q.y/1.2)-.5)*1.2)));
      float depthDim=mix(.38,1.0,smoothstep(5.5,24.0,hkPos.z));
      vec3 base=vec3(.020,.017,.015)*(.85+.24*hsValue(q*1.4))*tile*depthDim;
      outgoingLight=base+vec3(.018,.012,.005)*depthDim;
      if(clNight>.5)outgoingLight+=vec3(.14,.10,.05);
    `);
    shade(mats.interiorFloor, "intfloor", `
      vec2 q=hkPos.xz;
      float tile=1.-.24*(1.-smoothstep(.006,.020,min(abs(fract(q.x/0.9)-.5)*0.9,abs(fract(q.y/0.9)-.5)*0.9)));
      float pools=.52+.64*smoothstep(.25,1.,cos(q.x*1.5)*cos(q.y*1.1));
      vec3 base=vec3(.036,.029,.024)*(.82+.24*hsValue(q*1.6))*tile;
      outgoingLight=base*pools+vec3(.026,.017,.008)*pools;
      if(clNight>.5)outgoingLight+=vec3(.16,.11,.05);
    `);
    shade(mats.exhibitRed, "exhibitred", `
      vec2 q=clFace(hkPos,clN);
      float bay=abs(fract(q.x/2.6)-.5)*2.6;
      float frameBorder=step(.96,bay)*step(.65,hkPos.y)*step(hkPos.y,2.85);
      float artZone=(1.-step(.88,bay))*step(.85,hkPos.y)*step(hkPos.y,2.65);
      float goldScroll=artZone*smoothstep(.55,.82,hsValue(vec2(q.x*6.5,hkPos.y*4.2)));
      float spot=.55+.65*smoothstep(.15,1.,cos(q.x*1.2))*smoothstep(.2,3.4,hkPos.y);
      vec3 crimson=mix(vec3(.085,.011,.008),vec3(.145,.019,.012),hsValue(q*1.8));
      vec3 base=mix(crimson,vec3(.20,.14,.07),goldScroll*.38);
      base=mix(base,vec3(.042,.024,.016),frameBorder*.75);
      outgoingLight=base*spot+vec3(.045,.014,.005)*spot;
    `);
    shade(mats.sproutMat, "sprout", `
      vec3 n=clN,ray=hsRay();vec2 q=clFace(hkPos,n);
      float patina=hsValue(q*4.5)*.6+hsValue(q*14.)*.4;
      ${HOLD}
      outgoingLight*=.90+.20*patina;
      outgoingLight+=hsSoft(hkPos,reflect(ray,n),.16)*(.05+.24*pow(1.-abs(dot(n,ray)),3.))*hkStrength*(1.-.8*clNight);
    `);
    shade(mats.rockMat, "rock", `
      vec3 n=clN;vec2 q=clFace(hkPos,n);
      // Dark-grey wet weathered stratified Hong Kong granite/slate rockery boulders (calibrated in linear RGB for ACES Filmic — NEVER glaring white! 10.jpg)
      float strata=hsValue(vec2(q.x*1.8+hsValue(q*2.8)*.55,hkPos.y*9.5));
      float fissure=smoothstep(.68,.88,hsValue(vec2(q.x*4.2,hkPos.y*13.0+1.7)));
      float r1=hsValue(q*5.0),r2=hsValue(q*18.+3.);
      float wet=1.-smoothstep(.38,1.15,hkPos.y);
      vec3 darkGranite=mix(vec3(.028,.033,.038),vec3(.095,.102,.108),clamp(.22+.60*strata+.24*(r1-.5),0.,1.));
      darkGranite=mix(darkGranite,vec3(.145,.152,.158),fissure*.42);
      darkGranite*=.82+.34*(r2-.5);
      darkGranite*=mix(1.,.54,wet);
      float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      float shadeK=clamp(lum0*.58,.24,1.12);
      vec3 ray=hsRay();
      float fres=pow(1.-abs(dot(n,ray)),3.5);
      vec3 wetGlint=hsSoft(hkPos,reflect(ray,n),.14)*(.05+.18*fres)*wet*max(n.y+.25,0.);
      outgoingLight=darkGranite*shadeK*clDay(hkPos,n)+wetGlint;
    `);
    shade(mats.soilMat, "soil", `
      vec2 q=hkPos.xz;float g=hsValue(q*2.2)*.6+hsValue(q*9.)*.4;
      outgoingLight*=(.65+.55*g)*(.85+.30*hsHash(floor(q*55.)));
    `);
    shade(mats.gravelMat, "gravel", `
      vec2 q=hkPos.xz;float p1=hsHash(floor(q*65.)),p2=hsHash(floor(q*140.)+19.);
      float macro=hsValue(q*1.8);
      outgoingLight*=(.72+.36*macro)*(.82+.36*p1)*(.90+.20*p2);
    `);
    shade(mats.whiteWood, "whitewood", `
      vec2 q=clFace(hkPos,clN);
      ${HOLD}
      outgoingLight*=(.88+.16*hsValue(q*4.))*(1.-.22*exp(-max(hkPos.y,0.)*4.));
    `);

    // -------------------------------------------------------------------------
    // 5. MULTI-TONE GEOMETRIC & RADIAL GRANITE PLAZA PAVING + SMOOTH DARK-MAP PERIMETER FADE
    // -------------------------------------------------------------------------
    shade(mats.pavingPlaza, "pavingplaza", `
      vec2 p=hkPos.xz;float fw=clFine(p),near=1.-smoothstep(.003,.020,fw);
      vec2 relF=p-vec2(${CX.toFixed(2)},28.20);
      float rF=length(relF);
      vec2 sz=vec2(.32,.32),g=p/sz,id=floor(g),f=fract(g);
      vec2 d=min(f,1.-f)*sz;
      float h=hsHash(id),h2=hsHash(id+41.);
      vec3 terra=mix(vec3(.31,.20,.175),vec3(.41,.28,.245),h);
      vec3 greyBand=mix(vec3(.19,.205,.22),vec3(.26,.275,.29),h2);
      float bx=abs(fract((p.x-(${CX.toFixed(2)}))/4.50+.5)-.5)*4.50;
      float bz=abs(fract((p.y-28.20)/4.50+.5)-.5)*4.50;
      float isBand=step(min(bx,bz),.36);
      vec3 c=mix(terra,greyBand,isBand);
      float joint=max(1.-smoothstep(.003,.009+fw,d.x),1.-smoothstep(.003,.009+fw,d.y))*min(1.,.016/fw+.12);

      // Concentric radial granite paver rings framing the wider Globe Fountain (R = 4.15 .. 7.80 m)
      if(rF>4.10&&rF<7.85&&hkPos.y>4.5){
        float ringW=.36,ringIdx=floor(rF/ringW);
        float circ=max(8.,floor(6.2832*(ringIdx+.5)*ringW/.32));
        float ang=(atan(relF.y,relF.x)/6.2832+.5)*circ;
        float hr=hsHash(vec2(ringIdx,floor(ang)));
        float isRingBand=step(mod(ringIdx,4.),.5)+step(7.40,rF);
        c=mix(mix(vec3(.33,.21,.18),vec3(.42,.29,.25),hr),mix(vec3(.19,.205,.22),vec3(.26,.275,.29),hr),clamp(isRingBand,0.,1.));
        vec2 dr=vec2(min(fract(rF/ringW),1.-fract(rF/ringW))*ringW,min(fract(ang),1.-fract(ang))*.32);
        joint=max(1.-smoothstep(.003,.009+fw,dr.x),1.-smoothstep(.003,.009+fw,dr.y))*min(1.,.016/fw+.12);
      }
      c*=1.+near*.16*(hsHash(floor(p*160.))-.5);
      c*=.90+.18*hsValue(p*.38+2.1);
      c*=1.-.46*joint;
      c*=1.-.22*exp(-max(rF-4.22,0.)*1.2)*step(4.5,hkPos.y);
      float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      outgoingLight=c*lum0*clDay(hkPos,vec3(0.,1.,0.));
      if(clNight>.5)outgoingLight+=c*vec3(.95,.76,.48)*.32;
    `);

    const EDGE_DECL = `
      float clEdge(vec3 p){
        float xMin=${atlas ? "-43.6" : "-47.5"}, xInL=${atlas ? "-39.5" : "-42.5"};
        float xMax=${atlas ? "44.4" : "48.5"},  xInR=${atlas ? "40.2" : "43.5"};
        float zMin=${atlas ? "-41.0" : "-44.0"}, zInB=${atlas ? "-35.5" : "-39.5"};
        float zMax=${atlas ? "59.6" : "66.5"},  zInF=${atlas ? "55.4" : "60.5"};
        return smoothstep(xMin,xInL,p.x)*(1.-smoothstep(xInR,xMax,p.x))*smoothstep(zMin,zInB,p.z)*(1.-smoothstep(zInF,zMax,p.z));
      }
      float clDuskAmt(vec3 p){
        float dX=max(1.-smoothstep(-43.4,-38.2,p.x),smoothstep(39.0,44.2,p.x));
        float dZ=max(1.-smoothstep(-40.8,-34.2,p.z),smoothstep(54.2,59.0,p.z));
        return clamp(max(dX,dZ),0.,1.);
      }
    `;
    const FADE_OUT = (atlas
      ? `outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),clDuskAmt(hkPos)*.98);`
      : ``) + `diffuseColor.a*=clEdge(hkPos);`;

    mats.pavingGnd.transparent = true;
    mats.pavingGnd.depthWrite = false;
    shade(mats.pavingGnd, "pavinggnd-" + (atlas ? "map" : "view"), `
      vec2 p=hkPos.xz;float fw=clFine(p),near=1.-smoothstep(.003,.020,fw);
      vec2 sz=vec2(.22,.11),g=p/sz;g.x+=mod(floor(g.y),2.)*.5;
      vec2 id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
      float h=hsHash(id);
      vec3 pink=mix(vec3(.24,.16,.15),vec3(.32,.22,.20),h);
      vec3 cool=mix(vec3(.18,.195,.21),vec3(.24,.255,.27),h);
      float band=step(min(abs(fract((p.x-(${CX.toFixed(2)}))/4.8+.5)-.5)*4.8,abs(fract((p.y-42.)/4.8+.5)-.5)*4.8),.34);
      float isSidewalk=smoothstep(50.8,51.6,p.y);
      vec3 swCol=mix(vec3(.14,.142,.138),vec3(.19,.188,.180),hsHash(floor(p/vec2(.45,.45))));
      vec3 c=mix(mix(pink,cool,band),swCol,isSidewalk);
      float joint=max(1.-smoothstep(.003,.008+fw,d.x),1.-smoothstep(.003,.008+fw,d.y))*min(1.,.014/fw+.12);

      // Flush fan radial granite paving sweeping straight into G/F Exhibition Gallery doors (09.jpg!)
      vec2 relG=p-vec2(${CX.toFixed(2)},33.0);
      float rG=length(relG);
      if(rG<9.8&&p.y>32.6){
        float bandR=abs(fract(rG/1.65)-.5)*1.65;
        float arcStripe=step(.72,bandR);
        c=mix(vec3(.24,.16,.15)*(.92+.16*h),vec3(.40,.38,.35),arcStripe*.72);
      }
      c*=1.+near*.18*(hsHash(floor(p*180.))-.5);
      c*=.86+.24*hsValue(p*.42+5.2);
      c*=1.-.46*joint;
      c*=1.-.28*step(.984,hsHash(floor(p*5.)))*(1.-smoothstep(.02,.04,length(fract(p*5.)-.5)*.2))*near*isSidewalk;
      float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      outgoingLight=c*lum0*clDay(hkPos,vec3(0.,1.,0.));
      if(clNight>.5)outgoingLight+=c*vec3(.88,.72,.48)*.28;
      ${FADE_OUT}
    `, EDGE_DECL);

    mats.roadMat.transparent = true;
    mats.roadMat.depthWrite = false;
    shade(mats.roadMat, "road-" + (atlas ? "map" : "view"), `
      vec2 q=hkPos.xz;float fw=clFine(q),near=1.-smoothstep(.003,.016,fw);
      float n1=hsValue(q*.35),n2=hsValue(q*1.9+4.);
      vec2 g=vec2(q.x/4.8,(q.y-54.6)/3.6),r=abs(fract(g+.5)-.5)*vec2(4.8,3.6);
      vec3 c=vec3(.125,.123,.118)*(.76+.34*n1+.14*n2)*(.92+.14*hsHash(floor(g)));
      c*=1.-.46*(1.-smoothstep(.008,.020+fw,min(r.x,r.y)))*min(1.,.03/fw);
      float lane=abs(fract(g.y)-.5);
      c*=1.-.18*smoothstep(.15,.0,abs(lane-.24))-.14*smoothstep(.12,.0,lane)*n2;
      c*=1.-.34*exp(-max(q.y-54.6,0.)*3.5);
      c*=1.+near*.22*(hsHash(floor(q*160.))-.5);
      float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      outgoingLight=c*lum0*.92;
      if(clNight>.5)outgoingLight+=c*vec3(.75,.62,.42)*.38;
      ${FADE_OUT}
    `, EDGE_DECL);

    return {
      street,
      setNight(on) {
        night.value = on ? 1 : 0;
      }
    };
  };
})();
