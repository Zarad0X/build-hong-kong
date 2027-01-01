/* Close-tier metric shaders & HK_PROPS.street finishes for Chi Lin Nunnery (志蓮淨苑), Round 2 v4.
 * All shader constants are calibrated in LINEAR RGB space (Three.js r160+ ACESFilmic pipeline)
 * directly against dated 2012-2026 Commons photographs (64.jpg, 65.jpg, 12.jpg, 19.jpg, 20.jpg, 49.jpg, 51.jpg, 61.jpg):
 *  - Authentic deep espresso / dark walnut Tang cypress timber (zero brick-orange saturation!)
 *  - High-frequency charcoal-black Tang cylindrical barrel roof tiles with sunlit specular ridges
 *  - Clean pale silver-grey dressed ashlar Hong Kong granite walls (ZERO repeating wallpaper drip stains!)
 *  - Three-zone flamed granite courtyard paving & cut silver-grey granite steps
 *  - Deep metallic antique gilded gold leaf & rubbed patinated dark Tang bronze
 *  - Deep textured dark-olive mondo-grass courtyard mounds, weathered boulders & glossy black Taihu stones
 *  - Deep mirror-reflective lotus pond water & sanctuary glass. */
window.buildChiLinCloseMaterials = function buildChiLinCloseMaterials(k) {
  const { T, hk, m } = k;
  const street = window.HK_PROPS.street({
    hk,
    detail: hk.atlas ? "mapExterior" : "viewer",
    ground: "c=mix(c,vec3(.02,.04,.025),smoothstep(18.,22.,g.y)*step(g.y,55.)*smoothstep(4.,6.,abs(g.x))*step(abs(g.x),19.));",
  });

  // Shared GLSL helpers: local normal, surface coords, metric fine scale, and chroma-preserving shade hold
  const DECL = street.STREET + `
    vec3 clNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define clN clNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 clFace(vec3 p,vec3 n){return abs(n.y)>.65?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);}
    float clFine(vec2 p){return max(length(fwidth(p)),1e-4);}
  `;
  const HOLD = `
    float lum0=dot(outgoingLight,vec3(.28,.58,.14))/max(dot(diffuseColor.rgb,vec3(.28,.58,.14)),.01);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);
  `;
  const uniforms = () => ({ ...street.uniforms() });
  const shade = (matItem, key, body, extra = "", more = {}) =>
    hk.shader(matItem, "cl-" + key, body, { ...uniforms(), ...more }, DECL + extra);

  m.terracePaving = street.paving(0x9b9b96, [0.88, 0.76], 1);

  // 1. COURTYARD WEATHERED GREY-BEIGE GRANITE PAVING (m.paving & m.axisStrip — 64.jpg & 65.jpg 2026-08!)
  // Distinct per-slab tonal/warmth variation, rainwater staining, planter-foot dampness & pedestrian wear.
  shade(m.paving, "paving-v5", HOLD + `
    vec3 n=clN;
    vec2 p=hkPos.xz;
    float fw=clFine(p), near=1.-smoothstep(.003,.026,fw), farFade=smoothstep(.10,.36,fw);
    bool inLotus = p.y>18.0 && p.y<65.0;
    bool inNSAxis = inLotus && abs(p.x+0.1)<4.65;
    bool inEWAxis = inLotus && abs(p.y-41.5)<2.55;
    bool inFore = p.y>=65.0;
    float pdNS = min(min(abs(p.y-29.8),abs(p.y-38.8)),min(abs(p.y-44.3),abs(p.y-53.3)));
    float pdEW = min(min(abs(p.x+19.3),abs(p.x+5.0)),min(abs(p.x-4.75),abs(p.x-18.85)));
    bool nearPond = inLotus && ((p.y>28.9&&p.y<39.7)||(p.y>43.3&&p.y<54.2)) && ((p.x>-20.2&&p.x<-4.1)||(p.x>3.9&&p.x<19.8));
    bool onCopingApron = nearPond && min(pdNS,pdEW)<0.72;

    vec2 uv=p, tileSize=vec2(.46,.98);
    float stagger=0.5;
    vec3 baseTint=vec3(.95,.91,.83);

    if(inLotus && !inNSAxis && !inEWAxis && !onCopingApron){
      uv = mat2(.7071,-.7071,.7071,.7071)*p;
      tileSize = vec2(.62,.62);
      stagger = 0.0;
      baseTint = vec3(.88,.84,.76);
    } else if(inEWAxis && !inNSAxis){
      tileSize = vec2(1.06,.40);
      stagger = 0.5;
      baseTint = vec3(.95,.91,.84);
    } else if(inNSAxis){
      tileSize = vec2(.42,1.12);
      stagger = 0.35;
      baseTint = vec3(.96,.92,.85);
    } else if(inFore){
      tileSize = vec2(.54,.94);
      stagger = 0.5;
      baseTint = vec3(.94,.89,.81);
    } else if(onCopingApron){
      tileSize = vec2(.64,.64);
      stagger = 0.0;
      baseTint = vec3(.90,.86,.78);
    }

    vec2 g = uv / tileSize;
    float row = floor(g.y);
    g.x += mod(row, 2.) * stagger;
    vec2 cell = floor(g), f = fract(g);
    vec2 dist = min(f, 1.-f) * tileSize;
    float dMin = min(dist.x, dist.y);
    float jw = .012;
    float joint = (1.-smoothstep(.003, jw + fw*0.85, dMin)) * min(1., (jw*1.75)/(fw+.005)+.28);
    // Pronounced authentic per-slab brightness & grey/beige mineral variation (64.jpg foreground slabs!)
    float h1 = hsHash(cell + 3.1), h2 = hsHash(cell + 17.7), h3 = hsHash(cell + 43.3);
    float slabTone = .74 + .38*mix(h1, .5, farFade*0.25) + .10*(h2-.5);
    vec3 slabHue = mix(vec3(.92,.92,.91), vec3(1.08,1.01,.91), h3);
    float crystal = near * ((hsHash(floor(p*190.))-.5)*.24 + (hsValue(p*52.)-.5)*.14 - .18*step(.90, hsHash(floor(p*155.)+9.)));
    // Organic rainwater blotches, damp streaks & pedestrian foot-wear patina (64.jpg & 65.jpg!)
    float stain = smoothstep(.38, .82, hsValue(p*.20 + 5.1)*.58 + hsValue(p*.62 + 1.4)*.42);
    float wear = .88 + .16*hsValue(p*.15 + 4.) + .08*(hsValue(p*.85) - .5);
    float axisBorder = inNSAxis ? (1.-smoothstep(.0, .18, abs(abs(p.x+0.1)-4.48))) * .22 : 0.;
    float pondDamp = onCopingApron ? (1.-smoothstep(.06, .56, min(pdNS, pdEW))) * .28 : 0.;
    // Damp rainwater halo around forecourt planter beds & flanking balustrades (64.jpg!)
    float forePlanterDamp = inFore ? (1.-smoothstep(.08, .85, abs(abs(p.x)-3.75))) * .22 : 0.;
    // Subtle dark wear strip along weathered joint edges
    float edgeWear = (1.-smoothstep(.012, .055, dMin)) * .10 * hsValue(p*4.8 + 2.3);

    vec3 col = outgoingLight * baseTint * slabHue * slabTone * wear * (1. + crystal - edgeWear);
    col *= 1. - axisBorder - forePlanterDamp;
    col = mix(col, col * vec3(.74,.72,.66), stain * .36);
    col = mix(col, col * vec3(.70,.74,.64), pondDamp);
    col = mix(col, col * vec3(.32,.30,.27), clamp(joint * .86, 0., .88));
    col *= mix(.82, 1., smoothstep(.35, .85, n.y));
    outgoingLight = col;
  `);

  // Central honed weathered grey-beige axial stone strip (64.jpg, 65.jpg, 19.jpg)
  shade(m.axisStrip, "axis-strip-v5", HOLD + `
    vec2 p = hkPos.xz;
    float fw = clFine(p), near = 1.-smoothstep(.003,.024,fw);
    vec2 tileSize = abs(p.y-41.5)<1.6 && abs(p.x)>3.5 ? vec2(.86,1.25) : vec2(1.42,.86);
    vec2 g = p / tileSize;
    vec2 cell = floor(g), f = fract(g);
    vec2 dist = min(f, 1.-f) * tileSize;
    float joint = (1.-smoothstep(.003, .011+fw, min(dist.x, dist.y))) * min(1., .015/(fw+.004)+.24);
    float h1 = hsHash(cell + 5.7), h2 = hsHash(cell + 19.3);
    float vein = hsValue(p*vec2(2.4,.8) + hsValue(p*1.2)*1.6);
    float slab = .80 + .28*h1 + .10*(vein-.5);
    vec3 slabHue = mix(vec3(.94,.93,.91), vec3(1.06,1.01,.92), h2);
    float stain = smoothstep(.42, .84, hsValue(p*.24 + 3.7)*.6 + hsValue(p*.72 + 1.1)*.4);
    float grit = near * ((hsValue(p*48.)-.5)*.10 + (hsHash(floor(p*170.))-.5)*.11);
    float edgeDark = 1. - .20*(1.-smoothstep(.0,.10,min(abs(abs(p.x+0.1)-.66), abs(abs(p.y-41.5)-.56))));
    vec3 col = outgoingLight * vec3(.95,.91,.84) * slabHue * slab * (1.+grit) * edgeDark;
    col = mix(col, col * vec3(.78,.75,.69), stain * .28);
    col = mix(col, col * vec3(.38,.36,.32), joint * .78);
    outgoingLight = col;
  `);

  // 2. DARK HONED SLATE TILES (Second Courtyard octagonal censer pad 19.jpg & Shan Men / Hall dark floors 52.jpg)
  shade(m.darkSlate, "dark-slate-v4", HOLD + `
    vec2 p = hkPos.xz;
    float fw = clFine(p), near = 1.-smoothstep(.003,.02,fw);
    vec2 g = p / vec2(.62,.62), cell = floor(g), f = fract(g);
    vec2 dist = min(f, 1.-f) * .62;
    float joint = (1.-smoothstep(.002,.008+fw,min(dist.x,dist.y))) * min(1.,.012/(fw+.004)+.18);
    float h = hsHash(cell + 2.3);
    float sheen = .86 + .18*h + .07*(hsValue(p*2.6)-.5) + near*(hsValue(p*42.)-.5)*.07;
    vec3 ray = hsRay(), n = clN;
    float fres = pow(1.-abs(dot(n,ray)), 4.);
    vec3 col = outgoingLight * sheen * (1. - .70*joint);
    col += hsSoft(hkPos, reflect(ray, n), .18) * (.025 + .12*fres) * hkStrength;
    outgoingLight = col;
  `);

  // 3. WEATHERED GREY-BEIGE CUT GRANITE STEPS (m.steps — 44.jpg, 64.jpg, 57.jpg, 02.jpg)
  shade(m.steps, "steps-v5", HOLD + `
    vec3 n = clN;
    vec2 q = clFace(hkPos, n);
    float fw = clFine(q), near = 1.-smoothstep(.002,.020,fw);
    bool topFace = n.y > 0.65;
    float stepRow = floor(hkPos.y / 0.145);
    float along = abs(n.x) > 0.6 && !topFace ? hkPos.z : (abs(hkPos.x) > 16.0 ? hkPos.z : hkPos.x);
    float u = along / 1.18 + mod(stepRow, 2.) * 0.42;
    float fu = fract(u), du = min(fu, 1.-fu) * 1.18;
    float vJoint = (1.-smoothstep(.003, .011+fw, du)) * min(1., .017/(fw+.004)+.25);
    float hr = fract((hkPos.y + .02) / 0.152), dh = min(hr, 1.-hr) * 0.152;
    float hJoint = topFace ? 0. : (1.-smoothstep(.003, .010+fw, dh)) * min(1., .015/(fw+.004)+.24);
    float blk = hsHash(vec2(floor(u), stepRow));
    float blk2 = hsHash(vec2(floor(u) + 19., stepRow + 7.));
    float speckle = near * ((hsHash(floor(q*210.))-.5)*.24 + (hsValue(q*58.)-.5)*.14 - .16*step(.90, hsHash(floor(q*170.)+7.)));
    float wear = .78 + .28*blk + .08*(hsValue(q*.45)-.5);
    vec3 blkHue = mix(vec3(.93,.92,.90), vec3(1.07,1.01,.92), blk2);
    float stain = smoothstep(.38, .82, hsValue(q*.42 + 4.3)*.6 + hsValue(q*1.4 + 1.9)*.4);
    float riserShade = topFace ? 1.00 : 0.72;
    float footTraffic = topFace ? 1. - .12 * exp(-pow(along * 0.32, 2.)) * (.45 + .55*hsValue(hkPos.xz*1.3)) : 1.;
    vec3 col = outgoingLight * vec3(.95,.91,.83) * blkHue * wear * riserShade * footTraffic * (1. + speckle);
    col = mix(col, col * vec3(.75,.73,.67), stain * .32);
    col = mix(col, col * vec3(.34,.32,.29), clamp(max(vJoint, hJoint) * .84, 0., .86));
    outgoingLight = col;
  `);

  // 4. WEATHERED GREY-BEIGE DRESSED ASHLAR GRANITE RETAINING WALLS & PLINTHS (64.jpg, 65.jpg, 61.jpg!)
  // Per-block grey-beige tonal variation + organic non-repeating rainwater blotches & moss patina (ZERO wallpaper stripes!)
  function applyAshlar(matItem, key, bw, bh, toneScale, mossWater = true) {
    shade(matItem, "ashlar-v5-" + key, HOLD + `
      vec3 n = clN;
      vec2 q = clFace(hkPos, n);
      float fw = clFine(q), near = 1.-smoothstep(.002,.022,fw);
      vec2 S = vec2(${bw.toFixed(2)}, ${bh.toFixed(2)});
      vec2 g = q / S;
      float row = floor(g.y);
      g.x += mod(row, 2.) * 0.5;
      vec2 cell = floor(g), f = fract(g);
      vec2 dist = min(f, 1.-f) * S;
      float dMin = min(dist.x, dist.y);
      float jw = .011;
      float joint = (1.-smoothstep(.003, jw + fw*0.85, dMin)) * min(1., .017/(fw+.004)+.24);
      // Distinct per-block grey-beige shade & mineral temperature variation (64.jpg forecourt planters & walls!)
      float h1 = hsHash(cell + 11.3), h2 = hsHash(cell + 29.1), h3 = hsHash(cell + 53.7);
      float macro = hsValue(hkPos.xz * .045 + hkPos.y * .06) * .55 + hsValue(hkPos.xy * .11 - hkPos.zy * .09 + 7.3) * .45;
      float blockVar = (.78 + .32*h1 + .08*(h2 - .5)) * (.90 + .20*(macro - .5));
      vec3 blkHue = mix(vec3(.93,.92,.91), vec3(1.07,1.01,.91), h3);
      // Organic non-repeating rainwater blotches & under-coping damp weathering (ZERO vertical wallpaper bands!)
      float blotch = smoothstep(.38, .82, hsValue(hkPos.xz*.18 + hkPos.y*.22 + 3.1)*.58 + hsValue(q*.75 + 6.4)*.42);
      float underLedge = step(abs(n.y), .65) * (
        exp(-abs(hkPos.y - 5.20) * 3.8) + exp(-abs(hkPos.y - 6.26) * 4.2) +
        exp(-abs(hkPos.y - 8.65) * 4.0) + exp(-abs(hkPos.y - 10.45) * 4.0)
      ) * (.35 + .65 * hsValue(vec2(q.x * .95, q.y * .25) + 8.2));
      float grit = near * ((hsHash(floor(q*195.))-.5)*.24 + (hsValue(q*54.)-.5)*.14 - .16*step(.90, hsHash(floor(q*175.)+3.)));
      float groundSoft = step(abs(n.y), .65) * exp(-max(hkPos.y, 0.) * 2.1) * .20;
      float pondMoss = 0.;
      ${mossWater ? `
      if(hkPos.z>28.5 && hkPos.z<54.5 && abs(hkPos.x)<20.5 && hkPos.y>5.75 && hkPos.y<6.48){
        float wl = exp(-abs(hkPos.y - 6.22) * 9.0);
        pondMoss = wl * (.45 + .55*hsValue(q*5.2 + 2.));
      }` : ""}
      float faceTone = n.y > 0.65 ? 1.02 : (n.y < -0.5 ? 0.70 : 0.95);
      vec3 col = outgoingLight * vec3(${toneScale}) * blkHue * blockVar * faceTone * (1. + grit);
      col *= (1. - groundSoft - clamp(underLedge * .24, 0., .28));
      col = mix(col, col * vec3(.75,.73,.67), blotch * .34);
      col = mix(col, col * vec3(.40,.50,.26), clamp(pondMoss * .78, 0., .78));
      col = mix(col, col * vec3(.34,.32,.29), clamp(joint * .82, 0., .84));
      outgoingLight = col;
    `);
  }
  applyAshlar(m.granite, "main", 1.12, 0.50, ".94,.92,.88", true);
  applyAshlar(m.graniteLight, "light", 0.96, 0.44, ".96,.94,.90", true);
  applyAshlar(m.graniteDark, "dark", 0.96, 0.44, ".84,.82,.78", true);

  // 5. WEATHERED GREY-BEIGE STONE BALUSTRADES & PLANTER CURBS (m.balustrade — 64.jpg, 65.jpg, 49.jpg!)
  shade(m.balustrade, "balustrade-v5", HOLD + `
    vec3 n = clN;
    vec2 q = clFace(hkPos, n);
    float fw = clFine(q), near = 1.-smoothstep(.002,.018,fw);
    float seg = hsHash(floor(q / vec2(.82, .65)) + 7.1);
    float seg2 = hsHash(floor(q / vec2(.82, .65)) + 23.4);
    float speckle = near * ((hsHash(floor(q*220.))-.5)*.26 + (hsValue(q*68.)-.5)*.14 - .16*step(.89, hsHash(floor(q*190.)+5.)));
    float pat = (.80 + .28*seg) * (.90 + .18*hsValue(q*1.1 + 3.));
    vec3 segHue = mix(vec3(.93,.92,.90), vec3(1.07,1.01,.91), seg2);
    float stain = smoothstep(.36, .82, hsValue(q*vec2(1.4, .55) + 4.1)*.6 + hsValue(q*3.8 + 1.3)*.4);
    float topWear = smoothstep(.6,.95,n.y) * .12 * hsValue(q*3.5 + 2.);
    float underShade = mix(1., .68, smoothstep(.25,.9,-n.y));
    vec3 col = outgoingLight * vec3(.94,.90,.82) * segHue * pat * underShade * (1. + speckle - topWear);
    col = mix(col, col * vec3(.72,.70,.63), stain * .36);
    outgoingLight = col;
  `);

  // 6. CARVED LIGHT GRANITE PAGODA LANTERNS & CENSER PLINTH (m.whiteStone)
  shade(m.whiteStone, "white-stone-v5", HOLD + `
    vec3 n = clN;
    vec2 q = clFace(hkPos, n);
    float fw = clFine(q), near = 1.-smoothstep(.002,.016,fw);
    float speckle = near * ((hsHash(floor(q*240.))-.5)*.16 + (hsValue(q*65.)-.5)*.09);
    float carve = .88 + .14*hsValue(q*2.6) + .05*n.y;
    float stain = smoothstep(.45, .86, hsValue(q*1.8 + 5.2));
    float under = mix(1., .72, smoothstep(.2,.9,-n.y));
    vec3 col = outgoingLight * vec3(.95,.92,.86) * carve * under * (1. + speckle);
    col = mix(col, col * vec3(.80,.78,.72), stain * .24);
    outgoingLight = col;
  `);

  // 7. WEATHERED GREYISH DARK-BROWN TANG CYPRESS TIMBER (Zarad0X final calibration — 42.jpg 2013-08 & 44.jpg 2016-03, R/B ≈ 1.6×!)
  // Neutral shader tint keeps luminance identical while preventing warm studio key light from over-reddening wood & dougong!
  function applyTimber(matItem, key, grainMul) {
    shade(matItem, "timber-v6-" + key, HOLD + `
      vec3 n = clN, ray = hsRay();
      vec2 q = clFace(hkPos, n);
      float fw = clFine(q), near = 1.-smoothstep(.002,.016,fw);
      float along = abs(n.y)>.65 ? q.x : (abs(n.y)<.2 ? q.y : q.x);
      float across = abs(n.y)>.65 ? q.y : q.x;
      float grain = hsValue(vec2(across*38., along*2.2)) * .65 + hsValue(vec2(across*96., along*6.2)) * .35;
      float plank = .92 + .16*hsValue(q*1.5 + 4.) + near * ${grainMul.toFixed(2)} * (grain - .5);
      float jointDark = 1. - .09 * (1. - smoothstep(.0, .06, abs(fract(hkPos.y / 2.2) - .5) * 2.2));
      float under = mix(1., .68, smoothstep(.15,.85,-n.y));
      vec3 sunDir = normalize(vec3(-.38, .78, .50));
      float sunWarm = 1. + .11 * max(dot(n, sunDir), 0.);
      float fres = pow(1.-abs(dot(n, ray)), 3.8);
      vec3 col = outgoingLight * vec3(.96,.98,1.01) * plank * jointDark * under * sunWarm;
      col += hsSoft(hkPos, reflect(ray, n), .24) * (.010 + .034*fres) * hkStrength;
      outgoingLight = col;
    `);
  }
  applyTimber(m.timber, "main", 0.28);
  applyTimber(m.timberDark, "dark", 0.22);
  applyTimber(m.timberWarm, "warm", 0.26);

  // 8. TEMPLE PLASTER WALLS (m.plaster — Scripture Library, Dormitories, 40.jpg, 41.jpg, 43.jpg)
  shade(m.plaster, "plaster-v4", HOLD + `
    vec3 n = clN;
    vec2 q = clFace(hkPos, n);
    float fw = clFine(q), near = 1.-smoothstep(.002,.016,fw);
    float mottling = .92 + .10*hsValue(q*.35 + 2.) + .04*(hsValue(q*1.9)-.5) + near*(hsValue(q*38.)-.5)*.05;
    float baseGrime = step(abs(n.y),.65) * exp(-max(hkPos.y - 10.6, 0.) * 2.4) * .09;
    outgoingLight = outgoingLight * vec3(.96,.95,.91) * mottling * (1. - baseGrime);
  `);

  // 9. DENSE CHARCOAL-BLACK TANG CYLINDRICAL BARREL ROOF TILES (Finding #2 & #14 — 65.jpg, 64.jpg, 12.jpg-16.jpg!)
  // 2.5x tighter barrel tile frequency (0.19 m pitch!) + cylindrical rib normal highlight & sunlit specular streaks!
  shade(m.tile, "roof-tile-v4", HOLD + `
    vec3 n = clN;
    vec3 down = vec3(n.x*n.y, n.y*n.y - 1., n.z*n.y);
    down = length(down) > .05 ? normalize(down) : vec3(0.,0.,1.);
    vec3 along = normalize(cross(n, down));
    vec2 tilePitch = vec2(.19, .26);
    vec2 q = vec2(dot(hkPos, along), dot(hkPos, down)) / tilePitch;
    vec2 f = fract(q);
    float fw = clFine(q * tilePitch);
    float near = 1. - smoothstep(.010, .075, fw);
    // Cylindrical half-round Tang barrel tile profile (crisp bright rounded crown + deep recessed trough!)
    float ang = (f.x - .5) * 3.14159;
    float crown = cos(ang); // 1 at top of barrel, 0 at valley
    float barrel = .52 + .68 * pow(max(crown, 0.), .75);
    float lap = 1. - .38 * smoothstep(.78, 1., f.y);
    float vary = .86 + .18 * hsHash(floor(q)) + .07 * (hsValue(hkPos.xz * .22) - .5);
    // Perturb reflection normal across each barrel cylinder so sunlight produces bright tight tile highlight ribbons!
    vec3 nCyl = normalize(n + along * sin(ang) * .48 * near);
    vec3 ray = hsRay();
    vec3 sunDir = normalize(vec3(-.40, .82, .42));
    vec3 hv = normalize(sunDir - ray);
    float sunSpec = pow(max(dot(nCyl, hv), 0.), 22.) * (.14 + .26 * pow(max(crown, 0.), 2.0)) * hkStrength;
    float fres = pow(1. - abs(dot(nCyl, ray)), 3.8);
    // Deep charcoal-black Tang ceramic body + subtle dusty silver sheen along barrel crowns
    vec3 col = outgoingLight * vec3(.88,.90,.95) * vary * mix(.92, barrel * lap, near);
    col += hsSoft(hkPos, reflect(ray, nCyl), .18) * (.03 + .14 * fres) * hkStrength;
    col += vec3(.68,.72,.78) * sunSpec * near;
    outgoingLight = col;
  `);
  shade(m.tileRidge, "roof-ridge-v4", HOLD + `
    vec3 n = clN, ray = hsRay();
    vec2 q = clFace(hkPos, n);
    // Tightly stacked flat horizontal Tang ridge tile courses (12.jpg)
    float courses = 1. - .34 * (1. - smoothstep(.003, .013, abs(fract(hkPos.y / .048) - .5) * .048));
    float pat = .88 + .16 * hsValue(q * 2.8);
    float fres = pow(1. - abs(dot(n, ray)), 3.8);
    outgoingLight = outgoingLight * vec3(.90,.92,.96) * pat * courses + hsSoft(hkPos, reflect(ray, n), .18) * (.03 + .12 * fres) * hkStrength;
  `);

  // 10. ANTIQUE METALLIC GILDED GOLD LEAF & RUBBED PATINATED TANG BRONZE (Findings #7 & #15!)
  function applyGold(matItem, key, patinaAmt) {
    shade(matItem, "gold-v4-" + key, `
      vec3 n = clN, ray = hsRay();
      vec2 q = clFace(hkPos, n);
      vec3 nB = normalize(n + .04 * (vec3(hsValue(q*22.), hsValue(q*22.+4.), hsValue(q*22.+9.)) - .5));
      vec3 r = reflect(ray, nB);
      vec3 env = hsSoft(hkPos, r, .08);
      float fres = pow(1. - abs(dot(nB, ray)), 3.0);
      vec3 sunDir = normalize(vec3(-.40, .82, .42));
      float spec = pow(max(dot(nB, normalize(sunDir - ray)), 0.), 28.) * 1.45;
      // Weathered antique gold leaf over dark bronze substrate (12.jpg, 18.jpg, 65.jpg — NOT flat yellow paint!)
      float wear = smoothstep(.50, .82, hsValue(q*4.8 + 2.1)*.62 + hsValue(q*19.)*.38) * ${patinaAmt.toFixed(2)};
      vec3 antiqueGold = vec3(.78,.50,.10);
      vec3 bronzeSub = vec3(.042,.036,.028);
      vec3 baseMet = mix(antiqueGold, bronzeSub, wear);
      float up = .42 + .58 * max(nB.y * .5 + .5, 0.);
      vec3 col = baseMet * (.26 * up) + env * mix(vec3(.96,.68,.18), vec3(.14,.12,.10), wear) * mix(.65, 1.38, fres) * hkStrength;
      col += mix(vec3(1.0,.82,.34), vec3(.22,.18,.12), wear) * spec * hkStrength;
      outgoingLight = col;
    `);
  }
  applyGold(m.gold, "base", 0.28);
  applyGold(m.goldBright, "bright", 0.34);

  // Deep rubbed patinated dark Tang bronze in LINEAR RGB (65.jpg, 19.jpg, 51.jpg, 31.jpg)
  function applyBronze(matItem, key, baseLin) {
    shade(matItem, "bronze-v4-" + key, `
      vec3 n = clN, ray = hsRay();
      vec2 q = clFace(hkPos, n);
      vec3 nB = normalize(n + .035 * (vec3(hsValue(q*28.), hsValue(q*28.+5.), hsValue(q*28.+11.)) - .5));
      vec3 r = reflect(ray, nB);
      vec3 env = hsSoft(hkPos, r, .10);
      float up = nB.y * .5 + .5;
      float fres = pow(1. - abs(dot(nB, ray)), 2.8);
      vec3 sunDir = normalize(vec3(-.40, .82, .42));
      float spec = pow(max(dot(nB, normalize(sunDir - ray)), 0.), 22.) * .42;
      float patina = hsValue(q*6.5 + 2.) * .58 + hsValue(q*26.) * .42;
      vec3 warmBody = mix(vec3(${baseLin}), vec3(.068,.048,.032), smoothstep(.45,.86,patina) * .48);
      vec3 col = warmBody * (.34 + .76 * up) * (.22 + .78 * hkStrength)
               + env * vec3(.28,.22,.17) * (.14 + .54 * fres) * hkStrength
               + vec3(.42,.32,.22) * spec * hkStrength;
      outgoingLight = mix(outgoingLight * .35, col, .92);
    `);
  }
  applyBronze(m.bronze, "main", ".026,.019,.015");
  applyBronze(m.bronzeDark, "dark", ".016,.012,.010");

  // 11. DEEP MIRROR-REFLECTIVE LOTUS POND WATER (Finding #18 — 49.jpg, 45.jpg, 22.jpg)
  shade(m.water, "pond-water-v4", `
    vec2 p = hkPos.xz;
    vec3 ray = hsRay();
    float w1 = sin(p.x*5.2 + p.y*3.7) * .45 + sin(p.x*11.3 - p.y*8.9) * .25 + (hsValue(p*7.5)-.5)*.5;
    float w2 = cos(p.x*4.4 - p.y*6.1) * .45 + cos(p.x*9.7 + p.y*12.4) * .25 + (hsValue(p*8.2+9.)-.5)*.5;
    vec3 n = normalize(vec3(w1 * .020, 1., w2 * .020));
    vec3 r = reflect(ray, n);
    vec3 env = hsSoft(hkPos, r, .035);
    float fres = .14 + .78 * pow(1. - abs(dot(n, ray)), 3.8);
    float pebble = hsValue(p*14.)*.5 + hsHash(floor(p*38.))*.5;
    float pondEdge = min(
      min(min(abs(p.y-29.8),abs(p.y-38.8)),min(abs(p.y-44.3),abs(p.y-53.3))),
      min(min(abs(p.x+19.3),abs(p.x+5.0)),min(abs(p.x-4.75),abs(p.x-18.85)))
    );
    float shallow = 1. - smoothstep(.1, 1.25, pondEdge);
    vec3 deepBed = mix(vec3(.010,.020,.012), vec3(.036,.044,.022), pebble * .5 + shallow * .5);
    deepBed *= mix(.42, 1., smoothstep(0., .55, pondEdge)) * (0.18 + 0.82*hkStrength);
    vec3 refl = env * vec3(.56,.62,.58) * hkStrength;
    outgoingLight = mix(deepBed * (1. + .18*shallow), refl, clamp(fres, .16, .84));
  `);

  // 12. GLAZED SANCTUARY DOOR & ANNEX HORIZONTAL WINDOW BAND GLASS (m.glass & m.annexGlass — 44.jpg, 43.jpg, 40.jpg, 41.jpg!)
  shade(m.glass, "sanctuary-glass-v4", `
    vec3 n = clN, ray = hsRay();
    if(dot(n, ray) > 0.) n = -n;
    vec3 r = reflect(ray, n);
    vec3 mir = hsSoft(hkPos, r, .05);
    float fr = .18 + .66 * pow(1. - abs(dot(n, ray)), 3.6);
    float alpha = clamp(fr + .24, .30, .86);
    outgoingLight = (mir * fr * hkStrength + vec3(.018,.015,.012) * .22) / alpha;
    diffuseColor.a = alpha;
  `);
  // Opaque sky-reflecting dark Tang monastic annex window bands with individual pane mullions & subtle interior depth (43.jpg, 40.jpg, 41.jpg!)
  shade(m.annexGlass, "annex-glass-v4", `
    vec3 n = clN, ray = hsRay();
    vec2 q = clFace(hkPos, n);
    vec3 r = reflect(ray, n);
    vec3 mir = hsSoft(hkPos, r, .06);
    float fr = .16 + .62 * pow(1. - abs(dot(n, ray)), 3.4);
    // Individual windowpane grid (0.72 m wide × 0.64 m tall) with dark cypress sash bars & subtle per-pane room tone
    vec2 pane = q / vec2(.72, .64);
    vec2 pf = fract(pane), cell = floor(pane);
    vec2 pd = min(pf, 1. - pf) * vec2(.72, .64);
    float mullion = 1. - smoothstep(.018, .034, min(pd.x, pd.y));
    float roomVar = hsHash(cell + 13.7);
    vec3 interior = mix(vec3(.016,.022,.028), vec3(.058,.048,.032), smoothstep(.62, .95, roomVar));
    vec3 glassCol = interior + mir * vec3(.58,.68,.78) * fr * hkStrength;
    vec3 frameCol = vec3(.062,.048,.044) * (.45 + .55 * hkStrength);
    outgoingLight = mix(glassCol, frameCol, clamp(mullion, 0., 1.));
  `);
  // Warm indirect-lit weathered greyish-brown cypress rafter ceiling soffit inside Lotus Courtyard cloisters (50.jpg, 44.jpg!)
  shade(m.cloisterSoffit, "cloister-soffit-v6", `
    vec3 n = clN;
    vec2 p = hkPos.xz;
    bool runNS = abs(hkPos.x) > 22.0;
    float along = runNS ? p.y : p.x;
    float across = runNS ? p.x : p.y;
    float rafter = .58 + .42 * smoothstep(.18, .44, abs(fract(along / .26) - .5) * 2.0);
    float purlin = 1. - .32 * (1. - smoothstep(.04, .12, abs(fract(across / 1.15) - .5) * 1.15));
    float grain = .90 + .18 * hsValue(vec2(along * 18., across * 3.5));
    vec3 wood = vec3(.096, .073, .064) * rafter * purlin * grain * (.48 + .52 * hkStrength);
    outgoingLight = mix(outgoingLight * .45, wood, .82);
  `);

  // 12b. FINE MICRO-NEEDLE FLAT-OVOID PODOCARPUS CLOUD-PAD INNER SHADOW CORE (m.pineCore — 51.jpg, 64.jpg, 65.jpg, 42.jpg, 19.jpg!)
  // Tucked inside the dense micro-needle card shell to block sky leaks while supplying deep realistic pine interior depth!
  shade(m.pineCore, "pine-core-v10", HOLD + `
    vec3 n = clN;
    vec3 p = hkPos;
    float macro = hsValue(p.xz * 9.0 + p.y * 11.0) * .55 + hsValue(p.xz * 28.0 - p.y * 22.0) * .45;
    float micro = hsValue(p.xz * 78.0 + p.y * 64.0) * .52 + hsHash(floor(p.xz * 280.0 + p.y * 200.0)) * .48;
    float top = smoothstep(-.35, .75, n.y);
    vec3 deepPine = vec3(.015, .019, .011);
    vec3 midPine  = vec3(.032, .039, .022);
    vec3 sageTip  = vec3(.066, .074, .046);
    vec3 c = mix(deepPine, midPine, clamp(.22 + .78 * macro, 0., 1.));
    c = mix(c, sageTip, top * smoothstep(.42, .84, macro * .55 + micro * .45) * .55);
    c *= .76 + .48 * micro;
    float lum = max(0.32, dot(outgoingLight, vec3(.28,.58,.14)) / max(dot(diffuseColor.rgb, vec3(.28,.58,.14)), .01));
    outgoingLight = c * lum * mix(.58, 1.04, top);
  `);
  // Deep shaded evergreen leaf core tucked snugly inside bougainvillea flower canopy (zero flat green saucer!)
  shade(m.bougCore, "boug-core-v9", HOLD + `
    vec3 n = clN, p = hkPos;
    float leaf = hsValue(p.xz * 18.0 + p.y * 14.0) * .55 + hsHash(floor(p.xz * 95.0 + p.y * 75.0)) * .45;
    float top = smoothstep(-.40, .75, n.y);
    vec3 c = mix(vec3(.009, .015, .008), vec3(.024, .036, .018), leaf);
    float lum = max(0.26, dot(outgoingLight, vec3(.28,.58,.14)) / max(dot(diffuseColor.rgb, vec3(.28,.58,.14)), .01));
    outgoingLight = c * lum * mix(.45, 1.00, top);
  `);

  // 12c. WOODED HILLSIDE SLOPE BASE TEXTURE (m.hillSlope — north/west perimeter slopes fading into basemap!)
  shade(m.hillSlope, "hill-slope-v5", HOLD + `
    vec3 n = clN;
    vec2 p = hkPos.xz;
    float macro = hsValue(p * .28 + 2.1) * .55 + hsValue(p * 1.1 + 7.4) * .45;
    float tufts = hsValue(p * 6.5) * .55 + hsValue(p * 22.0) * .45;
    vec3 darkEarth = vec3(.011, .016, .009);
    vec3 mossHill  = vec3(.018, .036, .014);
    vec3 grassHill = vec3(.034, .054, .020);
    vec3 c = mix(mossHill, grassHill, macro);
    c = mix(darkEarth, c, .35 + .65 * smoothstep(.22, .78, tufts));
    float lum = dot(outgoingLight, vec3(.28,.58,.14)) / max(dot(diffuseColor.rgb, vec3(.28,.58,.14)), .01);
    outgoingLight = c * lum * (.80 + .22 * smoothstep(.2, .95, n.y));
  `);

  // 13. DEEP TEXTURED DARK-OLIVE MONDO-GRASS COURTYARD MOUNDS (Finding #13 — 19.jpg, 23.jpg, 42.jpg, 02.jpg!)
  // Completely eliminates smooth bright-green plastic ovals! Rich spiky dark-olive clump micro-relief + soil crevices.
  shade(m.moss, "mondo-grass-v4", HOLD + `
    vec3 n = clN;
    vec2 p = hkPos.xz;
    float fw = clFine(p), near = 1.-smoothstep(.003,.032,fw);
    // Multi-frequency clumped mondo-grass (沿階草) tuft texture + directional blade hash
    float macro = hsValue(p * .75 + 3.2) * .55 + hsValue(p * 2.4 + 8.1) * .45;
    float clump = hsValue(p * 8.5 + 1.7) * .52 + hsValue(p * 22.0 + 4.3) * .48;
    float blades = hsValue(p * 54.0) * .55 + hsHash(floor(p * 130.0)) * .45;
    // Micro-bump shadow contrast between spiky mondo-grass blades & dark earth hollows
    float crevice = smoothstep(.18, .72, clump * .62 + blades * .38);
    vec3 soilDark = vec3(.009,.011,.006);
    vec3 oliveDeep = vec3(.012,.024,.008);
    vec3 oliveTip = vec3(.032,.050,.016);
    vec3 c = mix(oliveDeep, oliveTip, clamp(macro * .55 + clump * .45, 0., 1.));
    c = mix(soilDark, c, .32 + .68 * crevice);
    // Crisp near-field spiky foliage sparkle & slope occlusion
    c *= 1. + near * (blades - .48) * .52;
    c *= .78 + .26 * smoothstep(.2, .95, n.y);
    float lum = dot(outgoingLight, vec3(.28,.58,.14)) / max(dot(diffuseColor.rgb, vec3(.28,.58,.14)), .01);
    outgoingLight = c * lum;
  `);

  // 14. WEATHERED DARK SCHOLAR ROCKS & LUSTROUS BLACK TAIHU STONES (Finding #10 & #13 — 66.jpg, 52.jpg, 19.jpg)
  shade(m.rock, "scholar-rock-v4", HOLD + `
    vec3 n = clN;
    vec2 q = clFace(hkPos, n);
    float strata = hsValue(vec2(q.x*2.1, q.y*7.2 + hsValue(q*2.6)*1.5));
    float crag = hsValue(q*16.) * .55 + hsValue(q*48.) * .45;
    vec3 c = mix(vec3(.036,.029,.024), vec3(.105,.088,.070), strata);
    c = mix(c, vec3(.024,.038,.016), smoothstep(.55,.85,n.y) * smoothstep(.42,.74,crag) * .36);
    float lum = dot(outgoingLight, vec3(.28,.58,.14)) / max(dot(diffuseColor.rgb, vec3(.28,.58,.14)), .01);
    outgoingLight = c * (.74 + .50*crag) * lum;
  `);
  // Smooth lustrous dark black-charcoal Taihu scholar stone (66.jpg & 52.jpg — deep glossy black obsidian with subtle quartz vein!)
  shade(m.rockPurple, "shanmen-rock-v4", `
    vec3 n = clN, ray = hsRay();
    vec2 q = clFace(hkPos, n);
    float vein1 = 1. - smoothstep(.0, .022, abs(hkPos.y - 6.08 + .07*sin(q.x*4.2) + .04*hsValue(q*8.)));
    float vein2 = 1. - smoothstep(.0, .018, abs(hkPos.y - 5.78 + .05*cos(q.x*3.5) + .03*hsValue(q*9.+3.)));
    float vein = clamp(max(vein1, vein2), 0., 1.);
    float mottle = hsValue(q*6.2) * .6 + hsValue(q*20.) * .4;
    vec3 body = mix(vec3(.011,.010,.011), vec3(.028,.024,.025), mottle);
    body = mix(body, vec3(.22,.20,.18), vein * .55);
    vec3 env = hsSoft(hkPos, reflect(ray, n), .09);
    float fres = .08 + .42 * pow(1.-abs(dot(n,ray)), 3.4);
    float lum = dot(outgoingLight, vec3(.28,.58,.14)) / max(dot(diffuseColor.rgb, vec3(.28,.58,.14)), .01);
    outgoingLight = body * lum + env * fres * .42 * hkStrength;
  `);

  return street;
};
