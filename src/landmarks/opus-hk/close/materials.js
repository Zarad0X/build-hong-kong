// Close-tier procedural materials and metric GLSL shaders for Opus Hong Kong (傲璇, 53 Stubbs Road).
// All shader base tones are calibrated in linear RGB for Three.js ACESFilmic tone mapping against dated photos:
//   - Muted grey-beige Spanish sandstone ashlar (0.45m courses, subtle veining, rainwater weathering: 07.jpg, 02.jpg, 05.jpg)
//   - Semi-transparent helical curved curtain walls reflecting pure HK sky, clouds & Mid-Levels green hillside (ZERO skyscrapers!) over real recessed interior depth & curved ceiling coves (04.jpg)
//   - Glossy off-white glass-clad helical reed columns (pale celadon-cream grazing sheen & 1.6m joints, unified with balconies from afar: 07.jpg, 03.jpg, 04.jpg)
//   - Crisp frameless tempered balustrade glass with pale green edge bands & zero moire
//   - Warm cream-white stepped GRC balcony fascias with deep soffit shadow & muted weathered teak decking
//   - Bright brushed-silver Gehry aluminum window hoods, gleaming brushed stainless clamps/channels, architectural bronze
//   - Luminous reflective blue-teal tiled infinity pools, natural olive-emerald lawns & feathered rocky mossy hillside soil
window.opusHkMaterials = function(T, hk, detail, mats) {
  const street = window.HK_PROPS.street({
    hk,
    detail: detail === "mapExterior" ? "mapExterior" : "viewer",
    // Soft grey-beige Spanish sandstone terrace surrounded by deep Mid-Levels green forest
    ground: `
      float pod = smoothstep(32., 22., length(g * vec2(.82, 1.15)));
      c = mix(vec3(.026, .048, .020), vec3(.22, .20, .17), pod);
      c = mix(c, vec3(.14, .14, .13), smoothstep(28., 38., length(g)));
    `,
  });
  const night = { value: 0 };

  const ENV = street.STREET + `
    uniform float opNight;
    vec3 opNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define opN opNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 opFace(vec3 p,vec3 n){
      if(abs(n.y)>.65)return p.xz;
      vec2 t=normalize(vec2(n.z,-n.x)+vec2(1e-5,0.));
      return vec2(dot(p.xz,t),p.y);
    }
    // Pure Mid-Levels hillside environment: clear Hong Kong blue sky, soft clouds & lush green mountain canopy.
    // Deliberately ZERO urban skyscraper grids or high-frequency stripes!
    vec3 opSky(vec3 r){
      float y=clamp(r.y,0.,1.);
      vec3 horizon=vec3(.50,.65,.80),zenith=vec3(.055,.18,.46);
      vec3 sky=mix(horizon,zenith,smoothstep(-.04,.74,y));
      vec2 cu=r.xz*1.65/(.42+abs(r.y));
      float cl=hsValue(cu+3.1)*.58+hsValue(cu*2.1+9.7)*.28+hsValue(cu*4.2+1.4)*.14;
      sky=mix(sky,vec3(.92,.94,.96),.68*smoothstep(.46,.82,cl)*(1.-.26*y));
      return sky;
    }
    vec3 opEnv(vec3 p,vec3 r,float px){
      vec3 c=opSky(r);
      float horiz=length(r.xz);
      float az=atan(r.x,r.z);
      float el=r.y/max(horiz,.04);
      float north=smoothstep(-.15,.55,r.z);
      // Soft atmospheric mist right along horizon
      c=mix(c,vec3(.58,.68,.76),smoothstep(.16,0.,abs(el))*.28);
      // Distant soft shimmering Victoria Harbour hint strictly below horizon on NNW side (smooth, no buildings!)
      float water=north*smoothstep(-.01,-.08,el)*smoothstep(-.34,-.12,el);
      vec3 hCol=mix(vec3(.14,.28,.38),vec3(.24,.40,.50),hsValue(vec2(az*4.5,el*10.)));
      c=mix(c,hCol,water*.58);
      // Smooth undulating Mid-Levels forested mountain silhouette strictly below eye-horizon
      float ridge=mix(-.03,-.14,north)+.042*hsValue(vec2(az*2.4,5.))+.016*hsValue(vec2(az*5.8,2.));
      float hillMask=smoothstep(ridge+.035,ridge-.035,el)*smoothstep(-.62,-.14,el);
      float canopy=hsValue(vec2(az*6.5,el*8.))*.65+hsValue(vec2(az*14.,el*14.))*.35;
      vec3 foliage=mix(vec3(.018,.044,.018),vec3(.048,.088,.034),canopy);
      c=mix(c,foliage,hillMask*.82);
      // Shaded hillside & warm limestone terrace reflected on downward glances
      if(r.y<-.20){
        float gF=smoothstep(-.20,-.56,r.y);
        float tex=hsValue(r.xz*3.5+p.xz*.06);
        vec3 gnd=mix(vec3(.035,.052,.028),vec3(.14,.11,.07),smoothstep(.35,.72,tex));
        c=mix(c,gnd,gF*.62);
      }
      // Calm midnight Hong Kong sky with warm distant harbour glow at night
      vec3 nEnv=mix(vec3(.012,.022,.042),vec3(.048,.042,.034),north*smoothstep(.12,-.12,el));
      return mix(c,nEnv,opNight*.90);
    }
  `;
  const HOLD = `float opLum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*opLum,.80);`;
  const baseUniforms = () => ({ ...street.uniforms(), opNight: night });

  // =========================================================================
  // 1. WARM DEEP SANDSTONE-BROWN SPANISH ASHLAR (0.45m courses!)
  // Calibrated jointly to backlit 2015-04 Opus_Hong_Kong_(full_view).JPG (07.jpg) AND
  // sunlit 2012 photos (OPUS-9894.jpg / Designboom opus01a, opus04, opus08, opus10):
  // clearly deeper, warmer earthy tan-brown than pale grey so stone contrasts crisply
  // against the off-white balconies without turning garish yellow/orange!
  // =========================================================================
  const stoneShader = (cellW, cellH, isPodium) => `
    vec3 n=opN;
    vec2 q=opFace(hkPos,n);
    float fw=max(length(fwidth(q)),1e-4);
    float near=1.-smoothstep(.003,.024,fw);
    float topFace=smoothstep(.65,.92,abs(n.y));
    vec2 sz=topFace>.5?vec2(${isPodium ? ".88,.88" : ".96,.96"}):vec2(${cellW.toFixed(2)},${cellH.toFixed(2)});
    vec2 g=q/sz;
    float row=floor(g.y);
    if(topFace<.5) g.x+=mod(row,2.)*.5+.14*hsHash(vec2(row,3.7));
    else g.x+=mod(row,2.)*.5;
    vec2 cell=vec2(floor(g.x),row),f=fract(g);
    vec2 d=min(f,1.-f)*sz;
    // Fine 9mm honed architectural stone joints
    float jw=.009;
    vec2 jLine=(1.-smoothstep(vec2(jw*.32),vec2(jw)+fw*1.05,d))*min(vec2(1.),vec2(jw*1.4)/(fw*.8+vec2(jw*.38)));
    float joint=max(jLine.x,jLine.y);
    // Warm deeper earthy sandstone-tan (暖褐色西班牙砂岩) with authentic sedimentary block variation!
    // Calibrated jointly to sunlit 16.jpg (opus10.jpg), 02.jpg (OPUS-9894.jpg) & backlit 07.jpg (2015-04-14)
    float h1=hsHash(cell+1.3),h2=hsHash(cell+17.9),h3=hsHash(cell+41.2);
    vec3 pale=${isPodium ? "vec3(.60,.455,.29)" : "vec3(.56,.42,.265)"};
    vec3 warm=${isPodium ? "vec3(.45,.33,.21)" : "vec3(.42,.305,.19)"};
    vec3 deep=${isPodium ? "vec3(.30,.21,.13)" : "vec3(.275,.19,.115)"};
    vec3 blockCol=mix(mix(pale,warm,h1),deep,smoothstep(.42,.94,h2)*.60);
    // Natural multi-block tonal drift across courses (matches Spanish sandstone mottling in opus10 & opus12!)
    blockCol*=.85+.30*hsValue(q*.22+2.1);
    // Natural sedimentary limestone horizontal veining & mineral clouding per slab
    vec2 vp=q*vec2(1.1,5.4)+vec2(h1*9.,h2*6.);
    float vein=hsValue(vp+hsValue(vp*1.9)*.85)*.62+hsValue(vp*3.6+5.)*.38;
    blockCol*=.82+.36*vein;
    // Fine natural porous limestone micro-grain close up (3m inspection!)
    float grain=hsValue(q*48.+h3*19.)*.55+hsValue(q*135.+h1*7.)*.25+hsHash(floor(q*240.))*.20;
    blockCol*=1.+near*(grain-.5)*.16;
    // Delicate upper-edge catchlight & recessed stone joint shadow
    float topEdge=smoothstep(.032,0.,(1.-f.y)*sz.y)*near*(1.-topFace);
    blockCol*=(1.+.06*topEdge)*(1.-.50*joint);
    // Rainwater streaking beneath stepped floor ledges & wall copings
    float flrFrac=fract((hkPos.y-4.20)/3.20);
    float underStep=(1.-smoothstep(0.,.56,1.-flrFrac))*step(4.2,hkPos.y)*(1.-topFace);
    float streak=hsValue(vec2(q.x*3.4,hkPos.y*.24))*.65+hsValue(vec2(q.x*10.,hkPos.y*.58))*.35;
    blockCol*=1.-.22*underStep*smoothstep(.34,.82,streak);
    // Subtle organic damp patina near hillside ground & base of retaining walls
    float baseDamp=(1.-smoothstep(0.,1.25,hkPos.y))*${isPodium ? "1." : ".45"};
    blockCol*=1.-.22*baseDamp*(.55+.45*hsValue(q*2.6));
    // Honed limestone coping tops & podium travertine terrace paving (warm earthy sandstone!)
    if(topFace>.5){
      vec3 deckCol=mix(vec3(.42,.335,.24),vec3(.50,.41,.30),hsHash(cell+5.1));
      deckCol*=.90+.20*hsValue(q*.52);
      blockCol=mix(blockCol,deckCol,${isPodium ? ".74" : ".48"});
      blockCol*=1.-.36*joint;
    }
    float lum=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    vec3 lit=blockCol*lum*mix(vec3(1.),vec3(.74,.72,.70),smoothstep(.35,.95,-n.y));
    if(opNight>.5){
      float wash=exp(-max(hkPos.y-3.5,0.)*.085)*.16+.03;
      lit+=blockCol*vec3(1.,.78,.52)*wash;
    }
    outgoingLight=lit;
  `;

  hk.shader(mats.amberStoneMat, "opus-amber-stone-v5", stoneShader(0.94, 0.45, false), baseUniforms(), ENV);
  hk.shader(mats.quarryStoneMat, "opus-quarry-stone-v5", stoneShader(0.92, 0.45, true), baseUniforms(), ENV);

  // =========================================================================
  // 2. SEMI-TRANSPARENT CURVED CURTAIN-WALL GLASS (04.jpg, db_05_opus05.jpg!)
  // Clear enough in daylight to reveal REAL 3D recessed interior depth, floor ceilings
  // & glowing warm curved ceiling coves behind crisp sky/hillside reflections & mullions!
  // =========================================================================
  mats.facadeGlassMat.transparent = true;
  mats.facadeGlassMat.depthWrite = false;
  mats.facadeGlassMat.roughness = 0.05;
  mats.facadeGlassMat.metalness = 0.14;
  mats.facadeGlassMat.side = T.DoubleSide;
  mats.facadeGlassMat.defines = { ...mats.facadeGlassMat.defines, USE_UV: "" };
  hk.shader(mats.facadeGlassMat, "opus-facade-glass-v3", `
    vec3 n=opN,ray=hsRay();
    if(dot(n,ray)>0.)n=-n;
    float bayW=1.52,flrH=3.20;
    vec2 grid=vec2(vUv.x*4.0/bayW,(hkPos.y-4.20)/flrH);
    vec2 cell=floor(grid),f=fract(grid);
    float seed=hsHash(cell+7.3);
    // Gentle per-pane reflection bow breaking bright HK sky & cloud reflections naturally
    vec3 tx=normalize(cross(vec3(0.,1.,0.),n)+vec3(1e-5,0.,0.));
    vec2 tilt=(vec2(seed-.5,hsHash(cell+19.1)-.5)*.018)+(f-.5)*vec2(.014,.008);
    vec3 n2=normalize(n+tx*tilt.x+vec3(0.,tilt.y,0.));
    vec3 refl=reflect(ray,n2);
    float px=max(length(fwidth(refl)),.004);
    vec3 mir=opEnv(hkPos,refl,px)*vec3(.88,.97,1.06)*(.94+.12*seed);
    float cosv=abs(dot(n,ray));
    float fres=pow(1.-cosv,2.6);
    float spec=pow(max(dot(refl,normalize(vec3(-.35,.78,.52))),0.),36.)*(1.-opNight*.85);
    // Subtle dark-tinted low-iron architectural glass coating
    vec3 glassCol=mix(vec3(.018,.032,.040),mir,clamp(.45+.50*fres,0.,.95))+vec3(.95,.98,1.)*spec*.45;
    // Crisp satin silver-champagne curtain-wall mullions & sliding door transom (opaque!)
    vec2 d=min(f,1.-f)*vec2(bayW,flrH);
    vec2 fw=max(vec2(length(fwidth(vUv.x*4.0)),fwidth(hkPos.y)),vec2(1e-4));
    float vFrame=(1.-smoothstep(.024,.040+fw.x,d.x))*min(1.,.048/(fw.x+.018));
    float hFrame=(1.-smoothstep(.024,.040+fw.y,d.y))*min(1.,.048/(fw.y+.018));
    float transom=(1.-smoothstep(.014,.026+fw.y,abs(f.y-.84)*flrH))*min(1.,.032/(fw.y+.014));
    float mull=max(max(vFrame,hFrame),transom*.75);
    vec3 frameCol=mix(vec3(.56,.58,.57)*(.72+.28*opEnv(hkPos,refl,.1).b),vec3(.09,.10,.11),opNight*.78);
    // Clear enough at steep incidence to see real dark interiors & warm coves; reflective at oblique angles!
    float glassAlpha=mix(clamp(.24+.58*fres+spec*.28,.22,.88),clamp(.12+.26*fres,.12,.42),opNight);
    outgoingLight=mix(glassCol,frameCol,mull*.92);
    diffuseColor.a=max(glassAlpha,mull*.96);
  `, baseUniforms(), ENV);

  // =========================================================================
  // 3. PALE OFF-WHITE / CRYSTAL-CLEAR LOW-IRON CYLINDRICAL REED GLASS SLEEVES
  // Calibrated to Opus_Hong_Kong_(full_view).JPG (07.jpg): from afar the thick creamy
  // off-white inner structural column dominates so columns read off-white (米白色) unified
  // with the balconies; up close (03.jpg/04.jpg) the curved glass sleeve shows glossy sky
  // reflections, subtle whisper of pale celadon-green edge thickness, and 1.60m joints!
  // =========================================================================
  mats.reedGlassMat.transparent = true;
  mats.reedGlassMat.depthWrite = false;
  mats.reedGlassMat.side = T.DoubleSide;
  hk.shader(mats.reedGlassMat, "opus-reed-glass-v4", `
    vec3 n=opN,ray=hsRay();
    if(dot(n,ray)>0.)n=-n;
    float cosv=abs(dot(n,ray));
    float fres=pow(1.-cosv,2.15);
    vec3 refl=reflect(ray,n);
    vec3 mir=opEnv(hkPos,refl,.012);
    // Ultra-subtle pale creamy-celadon glass edge tint (creamy off-white afar, glossy laminated sheen up close!)
    vec3 glassTint=mix(vec3(.82,.85,.80),vec3(.50,.66,.58),fres);
    float segH=1.60;
    float fy=fract((hkPos.y-3.92)/segH);
    float dy=min(fy,1.-fy)*segH;
    float fwy=max(fwidth(hkPos.y),1e-4);
    float hSeam=(1.-smoothstep(.008,.020+fwy,dy))*min(1.,.028/(fwy+.006));
    float spec1=pow(max(dot(refl,normalize(vec3(-.38,.76,.52))),0.),44.)*(1.-opNight*.85);
    float spec2=pow(max(dot(refl,normalize(vec3(.42,.68,.60))),0.),16.)*(1.-opNight*.85);
    // Pale glossy glass reflection preserving creamy off-white inner reed column readability
    vec3 base=mix(vec3(.66,.72,.65),mir*glassTint,.64+.34*fres);
    vec3 col=mix(base,vec3(.14,.18,.16),hSeam*.80)+vec3(.96,.99,.97)*(spec1*.95+spec2*.34);
    col+=vec3(.55,.68,.62)*opNight*(.08+.18*fres)*exp(-max(hkPos.y-4.2,0.)*.065);
    // Low center alpha (0.10) lets the thick creamy off-white inner steel column read clearly as 米白色!
    float alpha=clamp(.10+.56*fres+hSeam*.55+spec1*.40,0.,.84);
    alpha=mix(alpha,clamp(.10+.34*fres+hSeam*.36,0.,.62),opNight);
    outgoingLight=col;
    diffuseColor.a=alpha;
  `, baseUniforms(), ENV);

  // =========================================================================
  // 4. CRISP FRAMELESS TEMPERED GLASS BALUSTRADES (03.jpg, 04.jpg, 07.jpg!)
  // Clean anti-aliased pale smoked-celadon glass edges & soft sky reflection — ZERO moire!
  // =========================================================================
  mats.railGlassMat.transparent = true;
  mats.railGlassMat.depthWrite = false;
  mats.railGlassMat.side = T.DoubleSide;
  mats.railGlassMat.defines = { ...mats.railGlassMat.defines, USE_UV: "" };
  hk.shader(mats.railGlassMat, "opus-rail-glass-v4", `
    vec3 n=opN,ray=hsRay();
    if(dot(n,ray)>0.)n=-n;
    float cosv=abs(dot(n,ray));
    float fres=pow(1.-cosv,2.2);
    vec3 refl=reflect(ray,n);
    vec3 mir=opEnv(hkPos,refl,.025);
    float uPane=vUv.x*4.0/1.55;
    float fu=fract(uPane),du=min(fu,1.-fu)*1.55;
    float fwu=max(fwidth(vUv.x*4.0),1e-4);
    float nearFade=1.-smoothstep(.018,.075,fwu);
    float vJoint=(1.-smoothstep(.005,.014+fwu,du))*nearFade*.60;
    float edgeBand=1.-smoothstep(.015,.080,min(vUv.y,1.-vUv.y));
    // Subtle smoky pale-celadon tempered glass (harmonizes with creamy white balconies & grey-beige stone!)
    vec3 tint=mix(vec3(.58,.68,.66),vec3(.32,.46,.44),fres*.65+edgeBand*.55);
    vec3 col=mix(mir*tint,vec3(.20,.34,.32),edgeBand*.50+vJoint*.52);
    float alpha=clamp(.22+.48*fres+edgeBand*.34+vJoint*.28,0.,.84);
    outgoingLight=col;
    diffuseColor.a=alpha;
  `, baseUniforms(), ENV);

  // =========================================================================
  // 5. WARM CREAM-WHITE STEPPED BALCONY FASCIAS & SOFFITS (03.jpg, 04.jpg, db_05!)
  // =========================================================================
  mats.ivoryConcreteMat.color.setHex(0xeee8dc);
  mats.ivoryConcreteMat.roughness = 0.68;
  hk.shader(mats.ivoryConcreteMat, "opus-fascia-v3", `
    vec3 n=opN;
    vec2 q=opFace(hkPos,n);
    float fw=max(length(fwidth(q)),1e-4);
    float near=1.-smoothstep(.003,.022,fw);
    float seg=1.95;
    float fx=fract(q.x/seg),dx=min(fx,1.-fx)*seg;
    float seam=(1.-smoothstep(.004,.010+fw,dx))*min(1.,.015/(fw+.005))*(1.-smoothstep(.65,.9,abs(n.y)));
    float panelVar=.94+.10*hsHash(vec2(floor(q.x/seg),floor(hkPos.y/3.2)));
    float weather=.94+.12*hsValue(q*.55+4.1);
    float grain=1.+near*(hsValue(q*42.)-.5)*.08;
    float soffit=smoothstep(.20,.88,-n.y);
    float topSurf=smoothstep(.65,.95,n.y);
    // Crisp warm cream-white GRC fascia contrasting cleanly against deeper warm sandstone towers!
    vec3 creamBase=vec3(.78,.75,.67);
    float lum=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    vec3 lit=creamBase*lum*panelVar*weather*grain*(1.-.28*seam);
    // Rich shadowed stepped soffit overhang contrast (matches 03.jpg, 04.jpg & db_05!)
    lit*=mix(vec3(1.),vec3(.56,.54,.50),soffit);
    lit*=mix(vec3(1.),vec3(.88,.85,.80),topSurf*.38);
    if(opNight>.5){
      float litFlr=step(.32,hsHash(vec2(floor(q.x/5.5),floor(hkPos.y/3.2))));
      lit+=vec3(1.0,.74,.40)*soffit*(.10+.26*litFlr);
    }
    outgoingLight=lit;
  `, baseUniforms(), ENV);

  // =========================================================================
  // 6. METALS: BRIGHT BRUSHED STAINLESS, SATIN SILVER ALUMINUM, IVORY STEEL REEDS, BRONZE
  // =========================================================================
  // Inner structural steel reed columns matched directly to the warm creamy off-white balcony tone (米白色!)
  mats.steelReedMat.color.setHex(0xeee8dc);
  mats.steelReedMat.roughness = 0.42;
  mats.steelReedMat.metalness = 0.14;
  hk.shader(mats.steelReedMat, "opus-ivory-steel-v4", `
    vec3 n=opN,ray=hsRay();
    vec3 mir=hsSoft(hkPos,reflect(ray,n),.18);
    float fres=pow(1.-abs(dot(n,ray)),3.2);
    float fine=.97+.05*hsValue(vec2(hkPos.x*14.+hkPos.z*14.,hkPos.y*6.));
    vec3 creamBase=vec3(.74,.71,.63);
    float lum=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=creamBase*lum*fine+mir*vec3(.22,.23,.22)*(.06+.22*fres)*hkStrength;
  `, baseUniforms(), ENV);

  // Gleaming bright brushed stainless steel for reed collar bands, spider bolts & balcony clamps!
  const stainlessMat = street.steel(
    new T.MeshStandardMaterial({ color: 0xe2e6e8, roughness: 0.18, metalness: 0.90 }),
    { tint: [0.84, 0.86, 0.88], blur: 0.06, wave: 0.010, grain: 0.52, key: "opus-ss-v3" }
  );
  // Crisp bright brushed satin silver aluminum for Gehry projecting slanted window boxes (02.jpg, db_07, db_08, db_09!)
  street.steel(mats.alumMat, { tint: [0.82, 0.84, 0.85], blur: 0.10, wave: 0.008, grain: 0.38, key: "opus-alum-v3" });

  // Dedicated bright satin silver-white brushed aluminum for the 3D projecting Gehry window hoods:
  // Keeps vertical flared wings gleaming crisp brushed silver even on eye-level elevations (never dull grey!)
  const hoodAlumMat = new T.MeshStandardMaterial({ color: 0xe6e9eb, roughness: 0.28, metalness: 0.58 });
  hk.shader(hoodAlumMat, "opus-hood-alum-v1", `
    vec3 n=opN,ray=hsRay();
    vec3 refl=reflect(ray,n);
    vec3 skyMir=opSky(vec3(refl.x,max(refl.y,.18),refl.z));
    float fres=pow(1.-abs(dot(n,ray)),2.6);
    float brush=.96+.08*hsValue(vec2(hkPos.x*32.+hkPos.z*32.,hkPos.y*90.));
    float lum=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    vec3 base=vec3(.64,.66,.68)*lum*brush;
    outgoingLight=mix(base,skyMir*vec3(.88,.91,.95),clamp(.22+.36*fres,.20,.62)*(1.-opNight*.82));
  `, baseUniforms(), ENV);

  const bronzeMat = street.steel(
    new T.MeshStandardMaterial({ color: 0x453222, roughness: 0.34, metalness: 0.74 }),
    { tint: [0.38, 0.28, 0.20], blur: 0.14, wave: 0.018, grain: 0.40, key: "opus-bronze-v3" }
  );
  const darkMetalMat = street.steel(
    new T.MeshStandardMaterial({ color: 0x1e2124, roughness: 0.40, metalness: 0.65 }),
    { tint: [0.18, 0.19, 0.21], blur: 0.16, wave: 0.018, grain: 0.28, key: "opus-darkm-v3" }
  );

  // =========================================================================
  // 7. DARK OILED MAHOGANY HANDRAILS & MUTED NATURAL WEATHERED TEAK DECKING
  // =========================================================================
  mats.teakRailMat.color.setHex(0x4c2818);
  mats.teakRailMat.roughness = 0.28;
  mats.teakRailMat.metalness = 0.06;
  hk.shader(mats.teakRailMat, "opus-teak-rail-v3", `
    vec3 n=opN,ray=hsRay();
    vec2 q=opFace(hkPos,n);
    float grain=hsValue(vec2(q.x*3.5,q.y*65.+hkPos.y*24.))*.65+hsValue(vec2(q.x*14.,q.y*130.))*.35;
    float fres=pow(1.-abs(dot(n,ray)),3.4);
    vec3 mir=hsSoft(hkPos,reflect(ray,n),.12);
    ${HOLD}
    outgoingLight*=.82+.30*grain;
    outgoingLight+=mir*vec3(.30,.22,.16)*(.05+.26*fres)*hkStrength;
  `, baseUniforms(), ENV);

  // Desaturated natural weathered teak terrace planking (NEVER bright orange!)
  const teakDeckTex = hk.canvas(512, 512, (c, W, H) => {
    c.fillStyle = "#5a4a3a";
    c.fillRect(0, 0, W, H);
    const r = hk.rng(5301);
    const plankH = 24;
    for (let y = 0; y < H; y += plankH) {
      let x = 0;
      while (x < W) {
        const pw = 96 + Math.floor(r() * 140);
        const sh = Math.floor((r() - 0.5) * 20);
        c.fillStyle = `rgb(${88 + sh},${74 + Math.floor(sh * 0.82)},${58 + Math.floor(sh * 0.68)})`;
        c.fillRect(x, y, pw, plankH - 3);
        for (let g = 2; g < plankH - 4; g += 4) {
          c.fillStyle = r() < 0.5 ? "rgba(32,24,18,0.14)" : "rgba(148,134,116,0.10)";
          c.fillRect(x, y + g, pw, 1.5);
        }
        c.fillStyle = "#29211a";
        c.fillRect(x + pw - 2, y, 2, plankH);
        x += pw;
      }
      c.fillStyle = "#241d17";
      c.fillRect(0, y + plankH - 3, W, 3);
    }
  });
  teakDeckTex.wrapS = teakDeckTex.wrapT = T.RepeatWrapping;
  teakDeckTex.repeat.set(0.45, 0.45);
  const teakDeckMat = new T.MeshStandardMaterial({ map: teakDeckTex, roughness: 0.62, metalness: 0.04 });
  hk.shader(teakDeckMat, "opus-teak-deck-v3", `
    float wear=.88+.18*hsValue(hkPos.xz*.9)+.07*(hsValue(hkPos.xz*4.5)-.5);
    ${HOLD}
    outgoingLight*=wear;
  `, baseUniforms(), ENV);

  // =========================================================================
  // 8. REAL 3D RECESSED INTERIOR WALLS, CEILING COVES, STONE WINDOWS, POOLS, PAVING & HILLSIDE
  // =========================================================================
  // Recessed dark architectural interior chamber behind curved glass: dark warm shadows by day,
  // room-by-room varied warm luxury lighting at night!
  const interiorRoomMat = new T.MeshStandardMaterial({ color: 0x161412, roughness: 0.88, metalness: 0.02, side: T.DoubleSide });
  hk.shader(interiorRoomMat, "opus-interior-room-v1", `
    vec3 n=opN;
    float flr=floor((hkPos.y-4.20)/3.20);
    float fy=fract((hkPos.y-4.20)/3.20);
    float az=atan(hkPos.x,hkPos.z);
    float rm=floor(az*5.2)+flr*17.;
    float h1=hsHash(vec2(rm,3.1)),h2=hsHash(vec2(rm,9.7));
    // Day: rich dark walnut walls & shaded plaster ceilings so real interior depth reads through curved glass (04.jpg!)
    float ceilMask=smoothstep(.5,.95,-n.y);
    vec3 wallDay=mix(vec3(.012,.012,.013),vec3(.032,.028,.024),smoothstep(.1,.85,fy));
    vec3 ceilDay=vec3(.048,.042,.034);
    vec3 dayCol=mix(wallDay,ceilDay,ceilMask);
    // Subtle warm sunlit/interior drape hints on selected rooms in daylight
    float dayLit=step(.58,h1);
    dayCol+=vec3(.14,.09,.042)*smoothstep(.65,.96,fy)*dayLit;
    // Night: authentic lived-in suite-by-suite variation (~55% warm lit, ~45% dim/unlit, varied warm Kelvins!)
    float suiteOn=step(.44,h1);
    float suiteDim=step(.24,h1)*(1.-suiteOn);
    vec3 warmTone=mix(vec3(1.15,.74,.32),vec3(.96,.68,.38),h2);
    float wallGrad=.26+.62*smoothstep(.10,.90,fy);
    vec3 nightCol=vec3(.006,.008,.012)
      +warmTone*suiteOn*(ceilMask*.95+(1.-ceilMask)*wallGrad)
      +vec3(.36,.24,.12)*suiteDim*(.35+.45*ceilMask);
    outgoingLight=mix(dayCol,nightCol,opNight);
  `, baseUniforms(), ENV);

  // Curved glowing warm gold ceiling cove strips tucked inside residential ceilings (visible in 04.jpg by day & rich at night!)
  const interiorCoveMat = new T.MeshStandardMaterial({ color: 0xf6c978, roughness: 0.4, metalness: 0.0, side: T.DoubleSide });
  hk.shader(interiorCoveMat, "opus-interior-cove-v2", `
    float flr=floor((hkPos.y-4.20)/3.20);
    float az=atan(hkPos.x,hkPos.z);
    float rm=floor(az*5.2)+flr*17.;
    float h=hsHash(vec2(rm,3.1));
    float dayOn=step(.40,h);
    float nightOn=step(.34,h);
    vec3 cDay=mix(vec3(.04,.035,.03),vec3(1.22,.78,.28),dayOn);
    vec3 cNight=mix(vec3(.02,.02,.025),vec3(1.65,1.08,.44),nightOn);
    outgoingLight=mix(cDay,cNight,opNight);
  `, baseUniforms(), ENV);

  // Projecting stone-tower & rear window glass: HK_PROPS.rooms deep dark tinted architectural glazing
  // with subtle sky reflection, crisp parallax room interiors, varied curtains/sheers/blinds & per-pane tilt
  // (matches OPUS-9894.jpg, Designboom opus04.jpg, opus08.jpg & opus10.jpg — ZERO flat blue stickers!)
  const rooms = window.HK_PROPS.rooms({ hk, seed: "opus-hk" });
  const stoneWinGlassMat = new T.MeshStandardMaterial({ color: 0x0b1218, roughness: 0.08, metalness: 0.0 });
  rooms(stoneWinGlassMat, "home", {
    glass: [0.58, 0.66, 0.72],
    mirror: 0.045,
    depth: 4.0,
    cell: [2.2, 2.2],
    hang: [0.42, 0.10, 0.30, 0.08],
    slats: 0.60,
    lit: 0.14,
    power: 0.42,
    fill: 0.90,
    wall: [0.22, 0.20, 0.18],
    floor: [0.12, 0.09, 0.07],
    cloth: [
      [0.82, 0.78, 0.70],
      [0.64, 0.60, 0.54],
      [0.48, 0.40, 0.32],
      [0.36, 0.42, 0.48],
    ],
  });

  // Transparent glossy architectural lobby glass doors for SSE porte-cochere drop-off (revealing lit foyer inside!)
  const lobbyGlassMat = new T.MeshStandardMaterial({
    color: 0x182c34, roughness: 0.05, metalness: 0.16, transparent: true, opacity: 0.36, depthWrite: false, side: T.DoubleSide,
  });
  hk.shader(lobbyGlassMat, "opus-lobby-glass-v1", `
    vec3 n=opN,ray=hsRay();
    if(dot(n,ray)>0.)n=-n;
    vec3 refl=reflect(ray,n);
    vec3 mir=opEnv(hkPos,refl,.02)*vec3(.86,.94,1.02);
    float fres=pow(1.-abs(dot(n,ray)),2.5);
    outgoingLight=mix(vec3(.015,.022,.028),mir,.42+.52*fres);
    diffuseColor.a=mix(clamp(.26+.54*fres,.24,.82),clamp(.14+.24*fres,.14,.42),opNight);
  `, baseUniforms(), ENV);

  // Deep honed charcoal-slate tiled pool floor & dark mirror ink blue-grey infinity pool water (Designboom opus06.jpg!)
  const poolSlateMat = new T.MeshStandardMaterial({ color: 0x16202a, roughness: 0.44, metalness: 0.08 });
  hk.shader(poolSlateMat, "opus-pool-slate-v6", `
    vec2 p=hkPos.xz,sz=vec2(.48,.24);
    vec2 g=p/sz; g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float fw=max(length(fwidth(p)),1e-4);
    float j=(1.-smoothstep(.003,.008+fw,min(d.x,d.y)))*min(1.,.012/(fw+.004));
    vec3 tile=mix(vec3(.0045,.0075,.012),vec3(.008,.0125,.019),hsHash(id))*(1.-.36*j);
    float lum=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=tile*lum;
  `, baseUniforms(), ENV);

  // Deep honed charcoal-black basalt infinity pool coping & garden planter coping (#252426-#383638, opus06.jpg!)
  const poolCopingMat = new T.MeshStandardMaterial({ color: 0x222123, roughness: 0.40, metalness: 0.08 });
  hk.shader(poolCopingMat, "opus-basalt-coping-v3", `
    vec3 n=opN,ray=hsRay();
    vec2 q=opFace(hkPos,n);
    float fw=max(length(fwidth(q)),1e-4);
    vec2 sz=vec2(.85,.42),g=q/sz,id=floor(g),f=fract(g),d=min(f,1.-f)*sz;
    float j=(1.-smoothstep(.004,.010+fw,min(d.x,d.y)))*min(1.,.015/(fw+.004));
    float gr=hsValue(q*28.)*.6+hsValue(q*90.)*.4;
    vec3 base=mix(vec3(.0075,.0072,.0078),vec3(.0115,.011,.0118),hsHash(id+3.1))*(.88+.24*gr)*(1.-.36*j);
    float lum=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    float sheen=pow(1.-abs(dot(n,ray)),3.4)*mix(.008,.003,opNight);
    outgoingLight=base*lum+vec3(sheen);
  `, baseUniforms(), ENV);

  mats.poolWaterMat.color.setHex(0x1b2938);
  mats.poolWaterMat.roughness = 0.03;
  mats.poolWaterMat.metalness = 0.16;
  mats.poolWaterMat.transparent = true;
  mats.poolWaterMat.opacity = 0.92;
  hk.shader(mats.poolWaterMat, "opus-pool-water-v7", `
    vec3 n=opN,ray=hsRay();
    vec2 p=hkPos.xz;
    float rip=(hsValue(p*2.4)-.5)*.010+(hsValue(p*6.2+3.)-.5)*.005;
    vec3 rn=normalize(n+vec3(rip,0.,rip*.85));
    vec3 mir=opEnv(hkPos,reflect(ray,rn),.015);
    float ndv=abs(dot(rn,ray));
    float fres=pow(1.-ndv,3.4);
    // Deep reflective charcoal-ink basalt pool tiles under dark mirror water (#182534-#28394c, opus06.jpg & opus02a.jpg!)
    vec2 tg=p/vec2(.48,.24); tg.x+=mod(floor(tg.y),2.)*.5;
    vec2 tf=fract(tg),td=min(tf,1.-tf)*vec2(.48,.24);
    float fw=max(length(fwidth(p)),1e-4);
    float grout=(1.-smoothstep(.003,.009+fw,min(td.x,td.y)))*min(1.,.014/(fw+.004));
    float caustic=.92+.14*hsValue(p*2.8+vec2(1.4,2.8));
    vec3 tileDay=mix(vec3(.0075,.014,.023),vec3(.0135,.023,.037),hsHash(floor(tg)))*caustic*(1.-.38*grout);
    vec3 tileNight=mix(vec3(.003,.007,.013),vec3(.006,.012,.021),hsHash(floor(tg)))*(1.-.35*grout);
    vec3 tileCol=mix(tileDay,tileNight,opNight);
    vec3 reflCol=mir*mix(vec3(.14,.18,.25),vec3(.028,.042,.062),opNight);
    float reflMix=mix(clamp(.06+.58*fres,.06,.64),clamp(.06+.30*fres,.06,.36),opNight);
    outgoingLight=mix(tileCol,reflCol,reflMix);
    diffuseColor.a=clamp(.88+.10*fres,0.,.97);
  `, baseUniforms(), ENV);

  // Architectural teal-slate waterproof roof membrane with panel seams (opus02a.jpg!)
  mats.slateRoofMat.color.setHex(0x2d4e4b);
  mats.slateRoofMat.roughness = 0.76;
  hk.shader(mats.slateRoofMat, "opus-slate-roof-v3", `
    vec2 p=hkPos.xz;
    float fw=max(length(fwidth(p)),1e-4);
    vec2 g=p/vec2(1.2,1.2),f=fract(g),d=min(f,1.-f)*1.2;
    float seam=(1.-smoothstep(.006,.014+fw,min(d.x,d.y)))*min(1.,.02/(fw+.006));
    float patchN=.86+.22*hsValue(p*.42)+.08*(hsValue(p*2.1)-.5);
    ${HOLD}
    outgoingLight*=patchN*(1.-.28*seam);
  `, baseUniforms(), ENV);

  // Warm mid-grey-taupe flamed granite/porphyry private driveway & arrival court (opus02a.jpg!)
  const drivewayMat = street.paving(0x94877c, [0.46, 0.74], 1);
  const curbMat = street.granite();

  // Textured rocky/mossy Mid-Levels subtropical forest floor — 2-layer architecture:
  //   1) mats.hillMat: 100% OPAQUE solid earth (depthWrite=true) under ALL trees, berms, verge pits & driveways!
  //      (ZERO sky-blue gaps under trees in eye-street/eye-near, ZERO see-through roots or sorting bugs!)
  //   2) hillFadeMat: IDENTICAL soil shader ONLY on the outer annular skirt (uv.x = 0 inner seam -> 1 outer edge)
  //      with organic noise-modulated outward alpha fade into the dark basemap (ZERO hard edges or vertical side walls!)
  const onMap = Boolean(hk.atlas);
  const HILL_SURFACE_BODY = `
    vec3 n=opN;
    vec2 p=hkPos.xz;
    float fw=max(length(fwidth(p)),1e-4);
    float near=1.-smoothstep(.005,.04,fw);
    float macro=hsValue(p*.16+2.3),mid=hsValue(p*.85+7.1),clump=hsValue(p*3.2+4.5),fine=hsValue(p*12.5+1.2);
    float grit=hsHash(floor(p*45.));
    vec3 humus=vec3(.044,.036,.022),moss=vec3(.026,.052,.016),olive=vec3(.042,.064,.024),rock=vec3(.125,.115,.096);
    vec3 c=mix(humus,moss,smoothstep(.26,.76,macro));
    c=mix(c,olive,smoothstep(.42,.82,clump)*.55);
    c=mix(c,humus*.85,smoothstep(.50,.85,mid)*.48);
    float rockPatch=smoothstep(.64,.82,hsValue(p*.48+11.3));
    c=mix(c,rock*(.78+.36*fine),rockPatch*.72);
    float steep=1.-smoothstep(.52,.86,n.y);
    float rStreak=hsValue(vec2((p.x+p.y)*1.9,hkPos.y*.42));
    vec3 slopeRock=mix(rock,humus,.32)*(.76+.38*fine)*(1.-.26*smoothstep(.44,.82,rStreak));
    c=mix(c,slopeRock,steep*.82);
    c*=.76+.36*clump+near*(grit-.5)*.22;
    float lum=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    vec3 lit=c*lum;
  `;

  mats.hillMat.color.setHex(0x2c3c22);
  mats.hillMat.roughness = 0.97;
  mats.hillMat.transparent = false;
  mats.hillMat.depthWrite = true;
  hk.shader(mats.hillMat, "opus-hillside-solid-v5", `
    ${HILL_SURFACE_BODY}
    outgoingLight=lit;
  `, baseUniforms(), ENV);

  const hillFadeMat = new T.MeshStandardMaterial({
    color: 0x2c3c22, roughness: 0.97, metalness: 0.0,
    transparent: true, depthWrite: false, side: T.DoubleSide,
  });
  hk.shader(hillFadeMat, "opus-hillside-fade-v5-" + (onMap ? "map" : "view"), `
    ${HILL_SURFACE_BODY}
    float org=(hsValue(p*.12+3.7)-.5)*.22+(hsValue(p*.32+8.1)-.5)*.10;
    float alpha=1.-smoothstep(.02+org,.92+org,opSkirtUv.x);
    alpha=clamp(alpha,0.,1.);
    ${onMap ? "lit=mix(vec3(.009,.019,.028),lit,smoothstep(.04,.96,alpha));" : ""}
    outgoingLight=lit;
    diffuseColor.a*=alpha;
  `, baseUniforms(), ENV);
  const prevHillFade = hillFadeMat.onBeforeCompile;
  hillFadeMat.onBeforeCompile = (s) => {
    if (prevHillFade) prevHillFade(s);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "varying vec2 opSkirtUv;\n#include <common>")
      .replace("#include <begin_vertex>", "opSkirtUv = uv;\n#include <begin_vertex>");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "varying vec2 opSkirtUv;\n#include <common>");
  };

  // Three.js-version-proof helper wrapping HK_PROPS.roadside/street ribbon materials with smooth fade-out!
  // Injects its own varying opRoadUv (ZERO dependency on vUv / USE_UV -> ZERO WebGL shader errors!).
  // Expects UV.x = metres along Stubbs Road (0..roadLen) and UV.y = 0 (outer/low edge) .. 1 (inner/high edge).
  function makeFadedRoadMat(baseMat, keySuffix, roadLen, opts = {}) {
    const {
      fadeStart = 11.5,
      fadeEnd = 11.5,
      fadeSide = "none", // "none" | "low" (vUv.y near 0) | "high" (vUv.y near 1)
      dashPeriod = 0,
      gapStart = -1,
      gapEnd = -1,
    } = opts;
    const m = baseMat.clone();
    m.transparent = true;
    m.depthWrite = false;
    m.side = T.DoubleSide;
    const prev = baseMat.onBeforeCompile;
    const prevKey = baseMat.customProgramCacheKey ? baseMat.customProgramCacheKey() : "";
    m.userData = { ...baseMat.userData };
    m.customProgramCacheKey = () => `${prevKey}-oprf5-${keySuffix}-${onMap ? "m" : "v"}`;
    const startExpr = fadeStart > 0 ? `smoothstep(0.0,${fadeStart.toFixed(1)},opRoadUv.x)` : "1.0";
    const endExpr = fadeEnd > 0 ? `(1.0-smoothstep(${Math.max(0, roadLen - fadeEnd).toFixed(1)},${roadLen.toFixed(1)},opRoadUv.x))` : "1.0";
    const sideExpr = fadeSide === "low"
      ? "smoothstep(0.0,0.28,opRoadUv.y)"
      : (fadeSide === "high" ? "(1.0-smoothstep(0.72,1.0,opRoadUv.y))" : "1.0");
    const dashExpr = dashPeriod > 0 ? `step(0.45,fract(opRoadUv.x/${dashPeriod.toFixed(2)}))` : "1.0";
    const gapExpr = (gapStart >= 0 && gapEnd > gapStart)
      ? `(1.0-smoothstep(${(gapStart - 0.8).toFixed(1)},${gapStart.toFixed(1)},opRoadUv.x)*(1.0-smoothstep(${gapEnd.toFixed(1)},${(gapEnd + 0.8).toFixed(1)},opRoadUv.x)))`
      : "1.0";
    m.onBeforeCompile = (s) => {
      if (prev) prev(s);
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "varying vec2 opRoadUv;\n#include <common>")
        .replace("#include <begin_vertex>", "opRoadUv = uv;\n#include <begin_vertex>");
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", "varying vec2 opRoadUv;\n#include <common>")
        .replace(
          "#include <opaque_fragment>",
          `
            float opRA=clamp(${startExpr}*${endExpr}*${sideExpr}*${dashExpr}*${gapExpr},0.0,1.0);
            ${onMap ? "outgoingLight=mix(vec3(.011,.022,.031),outgoingLight,smoothstep(.05,.96,opRA));" : ""}
            diffuseColor.a*=opRA;
            #include <opaque_fragment>
          `
        );
    };
    return m;
  }

  // Natural desaturated olive-emerald garden lawns beside duplex pools (ZERO neon artificial turf!)
  const lawnMat = new T.MeshStandardMaterial({ color: 0x3c5228, roughness: 0.94, metalness: 0.0 });
  hk.shader(lawnMat, "opus-lawn-v3", `
    vec2 p=hkPos.xz;
    float n1=hsValue(p*.55+4.),n2=hsValue(p*3.4+1.),blade=hsHash(floor(p*36.));
    vec3 turfA=vec3(.042,.076,.024),turfB=vec3(.068,.108,.034),soil=vec3(.058,.048,.028);
    vec3 c=mix(turfA,turfB,n1*.65+n2*.35);
    c=mix(c,soil,smoothstep(.68,.94,hsValue(p*2.1+9.))*.28);
    c*=.84+.30*blade;
    float lum=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=c*lum;
  `, baseUniforms(), ENV);

  const louverTex = hk.canvas(256, 256, (c, W, H) => {
    c.fillStyle = "#3f3b35";
    c.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 14) {
      c.fillStyle = "#777064";
      c.fillRect(6, y + 2, W - 12, 5);
      c.fillStyle = "#22201d";
      c.fillRect(6, y + 7, W - 12, 5);
    }
    c.strokeStyle = "#8e877a";
    c.lineWidth = 8;
    c.strokeRect(4, 4, W - 8, H - 8);
  });
  const louverMat = new T.MeshStandardMaterial({ map: louverTex, roughness: 0.52, metalness: 0.44 });
  const soffitLampMat = new T.MeshBasicMaterial({ color: 0xf6ebd2, toneMapped: false });

  // Warm illuminated architectural limestone foyer interior for SSE porte-cochere lobby
  const interiorTex = hk.canvas(512, 512, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#ffe4b5");
    g.addColorStop(0.18, "#c9a67a");
    g.addColorStop(0.55, "#876c4d");
    g.addColorStop(1, "#3d3124");
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,240,206,0.68)";
    c.fillRect(24, 18, W - 48, 36);
    c.fillStyle = "rgba(42,30,18,0.32)";
    for (let x = 64; x < W; x += 96) c.fillRect(x, 60, 6, H - 60);
  });
  interiorTex.wrapS = interiorTex.wrapT = T.RepeatWrapping;
  const interiorMat = new T.MeshStandardMaterial({ map: interiorTex, roughness: 0.72, metalness: 0.04 });

  return {
    street,
    night,
    rooms,
    stainlessMat,
    hoodAlumMat,
    bronzeMat,
    darkMetalMat,
    teakDeckMat,
    interiorRoomMat,
    interiorCoveMat,
    stoneWinGlassMat,
    lobbyGlassMat,
    poolSlateMat,
    poolCopingMat,
    drivewayMat,
    curbMat,
    lawnMat,
    louverMat,
    soffitLampMat,
    interiorMat,
    hillFadeMat,
    makeFadedRoadMat,
  };
};
