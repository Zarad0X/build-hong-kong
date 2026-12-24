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

  // 1. COURTYARD GRANITE PAVING (m.paving & m.axisStrip)
  // Authentic Chi Lin layout from 21.jpg, 65.jpg, 45.jpg, 19.jpg, 64.jpg:
  //  - Lotus Courtyard (Z=18..65.2): central N-S & E-W longitudinal courses + 45-deg diamond pavers around the 4 ponds
  //  - Forecourt (Z>65.2) & Upper Courtyards (Z<18): clean running courses of flamed silver-grey granite slabs
  shade(m.paving, "paving-v4", HOLD + `
    vec3 n=clN;
    vec2 p=hkPos.xz;
    float fw=clFine(p), near=1.-smoothstep(.003,.026,fw), farFade=smoothstep(.08,.30,fw);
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
    vec3 baseTint=vec3(.92,.92,.89);

    if(inLotus && !inNSAxis && !inEWAxis && !onCopingApron){
      uv = mat2(.7071,-.7071,.7071,.7071)*p;
      tileSize = vec2(.62,.62);
      stagger = 0.0;
      baseTint = vec3(.85,.85,.82);
    } else if(inEWAxis && !inNSAxis){
      tileSize = vec2(1.06,.40);
      stagger = 0.5;
      baseTint = vec3(.93,.93,.90);
    } else if(inNSAxis){
      tileSize = vec2(.42,1.12);
      stagger = 0.35;
      baseTint = vec3(.94,.94,.91);
    } else if(inFore){
      tileSize = vec2(.54,.94);
      stagger = 0.5;
      baseTint = vec3(.90,.90,.87);
    } else if(onCopingApron){
      tileSize = vec2(.64,.64);
      stagger = 0.0;
      baseTint = vec3(.89,.89,.86);
    }

    vec2 g = uv / tileSize;
    float row = floor(g.y);
    g.x += mod(row, 2.) * stagger;
    vec2 cell = floor(g), f = fract(g);
    vec2 dist = min(f, 1.-f) * tileSize;
    float dMin = min(dist.x, dist.y);
    float jw = .011;
    float joint = (1.-smoothstep(.003, jw + fw*0.85, dMin)) * min(1., (jw*1.65)/(fw+.005)+.24);
    float h1 = hsHash(cell + 3.1), h2 = hsHash(cell + 17.7);
    float slabTone = .85 + .22*mix(h1, .5, farFade*0.45) + .06*(h2-.5);
    float crystal = near * ((hsHash(floor(p*190.))-.5)*.22 + (hsValue(p*52.)-.5)*.14 - .16*step(.91, hsHash(floor(p*155.)+9.)));
    float wear = .92 + .11*hsValue(p*.16 + 4.) + .05*(hsValue(p*.9) - .5);
    float axisBorder = inNSAxis ? (1.-smoothstep(.0, .18, abs(abs(p.x+0.1)-4.48))) * .20 : 0.;
    float pondDamp = onCopingApron ? (1.-smoothstep(.06, .48, min(pdNS, pdEW))) * .20 : 0.;

    vec3 col = outgoingLight * baseTint * slabTone * wear * (1. + crystal);
    col *= 1. - axisBorder;
    col = mix(col, col * vec3(.76,.80,.72), pondDamp);
    col = mix(col, col * vec3(.38,.38,.36), clamp(joint * .82, 0., .84));
    col *= mix(.84, 1., smoothstep(.35, .85, n.y));
    outgoingLight = col;
  `);

  // Central honed pale-grey granite axial strip (21.jpg, 65.jpg, 19.jpg)
  shade(m.axisStrip, "axis-strip-v4", HOLD + `
    vec2 p = hkPos.xz;
    float fw = clFine(p), near = 1.-smoothstep(.003,.024,fw);
    vec2 tileSize = abs(p.y-41.5)<1.6 && abs(p.x)>3.5 ? vec2(.86,1.25) : vec2(1.42,.86);
    vec2 g = p / tileSize;
    vec2 cell = floor(g), f = fract(g);
    vec2 dist = min(f, 1.-f) * tileSize;
    float joint = (1.-smoothstep(.003, .010+fw, min(dist.x, dist.y))) * min(1., .014/(fw+.004)+.20);
    float vein = hsValue(p*vec2(2.4,.8) + hsValue(p*1.2)*1.6);
    float slab = .90 + .14*hsHash(cell + 5.7) + .08*(vein-.5);
    float grit = near * ((hsValue(p*48.)-.5)*.09 + (hsHash(floor(p*170.))-.5)*.10);
    float edgeDark = 1. - .16*(1.-smoothstep(.0,.09,min(abs(abs(p.x+0.1)-.66), abs(abs(p.y-41.5)-.56))));
    vec3 col = outgoingLight * vec3(.94,.94,.92) * slab * (1.+grit) * edgeDark;
    col = mix(col, col * vec3(.44,.44,.42), joint * .74);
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

  // 3. CUT SILVER-GREY GRANITE STEPS (m.steps — 44.jpg, 57.jpg, 02.jpg, 03.jpg)
  shade(m.steps, "steps-v4", HOLD + `
    vec3 n = clN;
    vec2 q = clFace(hkPos, n);
    float fw = clFine(q), near = 1.-smoothstep(.002,.020,fw);
    bool topFace = n.y > 0.65;
    float stepRow = floor(hkPos.y / 0.145);
    float along = abs(n.x) > 0.6 && !topFace ? hkPos.z : (abs(hkPos.x) > 16.0 ? hkPos.z : hkPos.x);
    float u = along / 1.18 + mod(stepRow, 2.) * 0.42;
    float fu = fract(u), du = min(fu, 1.-fu) * 1.18;
    float vJoint = (1.-smoothstep(.003, .010+fw, du)) * min(1., .016/(fw+.004)+.22);
    float hr = fract((hkPos.y + .02) / 0.152), dh = min(hr, 1.-hr) * 0.152;
    float hJoint = topFace ? 0. : (1.-smoothstep(.003, .009+fw, dh)) * min(1., .014/(fw+.004)+.20);
    float blk = hsHash(vec2(floor(u), stepRow));
    float speckle = near * ((hsHash(floor(q*210.))-.5)*.22 + (hsValue(q*58.)-.5)*.12 - .14*step(.91, hsHash(floor(q*170.)+7.)));
    float wear = .88 + .16*blk + .06*(hsValue(q*.45)-.5);
    float riserShade = topFace ? 1.00 : 0.74;
    float footTraffic = topFace ? 1. - .07 * exp(-pow(along * 0.35, 2.)) * (.5 + .5*hsValue(hkPos.xz*1.4)) : 1.;
    vec3 col = outgoingLight * vec3(.93,.93,.91) * wear * riserShade * footTraffic * (1. + speckle);
    col = mix(col, col * vec3(.38,.38,.36), clamp(max(vJoint, hJoint) * .80, 0., .82));
    outgoingLight = col;
  `);

  // 4. CLEAN SILVER-GREY DRESSED ASHLAR GRANITE RETAINING WALLS & PLINTHS (Finding #3 & #20!)
  // ZERO repeating vertical water-stain wallpaper! Large-scale multi-octave natural stone variation + crisp mortar courses.
  function applyAshlar(matItem, key, bw, bh, toneScale, mossWater = true) {
    shade(matItem, "ashlar-v4-" + key, HOLD + `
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
      float jw = .010;
      float joint = (1.-smoothstep(.003, jw + fw*0.85, dMin)) * min(1., .016/(fw+.004)+.20);
      // Natural non-repeating per-block & broad multi-metre geological quarry tone variation (61.jpg, 02.jpg, 57.jpg)
      float h1 = hsHash(cell + 11.3), h2 = hsHash(cell + 29.1);
      float macro = hsValue(hkPos.xz * .045 + hkPos.y * .06) * .55 + hsValue(hkPos.xy * .11 - hkPos.zy * .09 + 7.3) * .45;
      float blockVar = (.89 + .16*h1 + .05*(h2 - .5)) * (.93 + .14*(macro - .5));
      // Micro-crystalline Hong Kong silver-grey granite feldspar/biotite grain (sharp at 3 m, zero wallpaper repeat!)
      float grit = near * ((hsHash(floor(q*195.))-.5)*.22 + (hsValue(q*54.)-.5)*.12 - .14*step(.91, hsHash(floor(q*175.)+3.)));
      // Subtle plinth-foot ambient grounding near pavement (Y = 0..0.55 m) without dark stripes
      float groundSoft = step(abs(n.y), .65) * exp(-max(hkPos.y, 0.) * 2.6) * .13;
      float pondMoss = 0.;
      ${mossWater ? `
      if(hkPos.z>28.5 && hkPos.z<54.5 && abs(hkPos.x)<20.5 && hkPos.y>5.75 && hkPos.y<6.48){
        float wl = exp(-abs(hkPos.y - 6.22) * 9.5);
        pondMoss = wl * (.45 + .55*hsValue(q*5.2 + 2.));
      }` : ""}
      float faceTone = n.y > 0.65 ? 1.02 : (n.y < -0.5 ? 0.72 : 0.96);
      vec3 col = outgoingLight * vec3(${toneScale}) * blockVar * faceTone * (1. + grit);
      col *= (1. - groundSoft);
      col = mix(col, col * vec3(.42,.52,.28), clamp(pondMoss * .74, 0., .74));
      col = mix(col, col * vec3(.38,.38,.37), clamp(joint * .76, 0., .78));
      outgoingLight = col;
    `);
  }
  applyAshlar(m.granite, "main", 1.12, 0.50, ".96,.96,.94", true);
  applyAshlar(m.graniteLight, "light", 0.96, 0.44, ".98,.98,.96", true);
  applyAshlar(m.graniteDark, "dark", 0.96, 0.44, ".88,.88,.86", true);

  // 5. STONE BALUSTRADES (m.balustrade — 45.jpg, 49.jpg, 22.jpg, 57.jpg)
  // Clean silver-warm bush-hammered granite (distinct from bright white carved pagoda lanterns)
  shade(m.balustrade, "balustrade-v4", HOLD + `
    vec3 n = clN;
    vec2 q = clFace(hkPos, n);
    float fw = clFine(q), near = 1.-smoothstep(.002,.018,fw);
    float speckle = near * ((hsHash(floor(q*220.))-.5)*.24 + (hsValue(q*68.)-.5)*.12 - .14*step(.90, hsHash(floor(q*190.)+5.)));
    float pat = .90 + .14*hsValue(q*1.2 + 3.) + .05*(hsValue(q*5.5)-.5);
    float topDust = smoothstep(.6,.95,n.y) * .06 * hsValue(q*4.5);
    float underShade = mix(1., .74, smoothstep(.3,.9,-n.y));
    outgoingLight = outgoingLight * vec3(.93,.93,.90) * pat * underShade * (1. + speckle - topDust);
  `);

  // 6. CARVED WHITE GRANITE PAGODA LANTERNS & CENSER PLINTH (m.whiteStone)
  shade(m.whiteStone, "white-stone-v4", HOLD + `
    vec3 n = clN;
    vec2 q = clFace(hkPos, n);
    float fw = clFine(q), near = 1.-smoothstep(.002,.016,fw);
    float speckle = near * ((hsHash(floor(q*240.))-.5)*.13 + (hsValue(q*65.)-.5)*.07);
    float carve = .93 + .09*hsValue(q*2.8) + .05*n.y;
    float under = mix(1., .76, smoothstep(.2,.9,-n.y));
    outgoingLight = outgoingLight * vec3(.97,.97,.95) * carve * under * (1. + speckle);
  `);

  // 7. AUTHENTIC DEEP ESPRESSO / DARK WALNUT TANG CYPRESS TIMBER (Finding #1 — 64.jpg, 65.jpg, 44.jpg, 20.jpg, 22.jpg!)
  function applyTimber(matItem, key, grainMul) {
    shade(matItem, "timber-v4-" + key, HOLD + `
      vec3 n = clN, ray = hsRay();
      vec2 q = clFace(hkPos, n);
      float fw = clFine(q), near = 1.-smoothstep(.002,.016,fw);
      float along = abs(n.y)>.65 ? q.x : (abs(n.y)<.2 ? q.y : q.x);
      float across = abs(n.y)>.65 ? q.y : q.x;
      float grain = hsValue(vec2(across*42., along*2.4)) * .65 + hsValue(vec2(across*105., along*6.5)) * .35;
      // Subtle timber weathering & joinery darkening (neutral dark walnut, NEVER orange-red!)
      float plank = .90 + .14*hsValue(q*1.6 + 4.) + near * ${grainMul.toFixed(2)} * (grain - .5);
      float jointDark = 1. - .10 * (1. - smoothstep(.0, .06, abs(fract(hkPos.y / 2.2) - .5) * 2.2));
      float under = mix(1., .60, smoothstep(.15,.85,-n.y));
      float fres = pow(1.-abs(dot(n, ray)), 4.0);
      vec3 col = outgoingLight * vec3(.91,.88,.85) * plank * jointDark * under;
      col += hsSoft(hkPos, reflect(ray, n), .28) * (.008 + .028*fres) * hkStrength;
      outgoingLight = col;
    `);
  }
  applyTimber(m.timber, "main", 0.24);
  applyTimber(m.timberDark, "dark", 0.18);
  applyTimber(m.timberWarm, "warm", 0.22);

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
    vec3 frameCol = vec3(.038,.024,.017) * (.45 + .55 * hkStrength);
    outgoingLight = mix(glassCol, frameCol, clamp(mullion, 0., 1.));
  `);
  // Warm indirect-lit exposed rafter ceiling soffit inside Lotus Courtyard cloisters (50.jpg!)
  shade(m.cloisterSoffit, "cloister-soffit-v4", `
    vec3 n = clN;
    vec2 p = hkPos.xz;
    // Alternating exposed cypress roof rafters (椽子, 0.26 m cadence) running perpendicular to corridor axis
    bool runNS = abs(hkPos.x) > 22.0;
    float along = runNS ? p.y : p.x;
    float across = runNS ? p.x : p.y;
    float rafter = .58 + .42 * smoothstep(.18, .44, abs(fract(along / .26) - .5) * 2.0);
    float purlin = 1. - .32 * (1. - smoothstep(.04, .12, abs(fract(across / 1.15) - .5) * 1.15));
    float grain = .90 + .18 * hsValue(vec2(along * 18., across * 3.5));
    // Warm sunlit bounce off the pale granite cloister floor onto dark-walnut timber rafters (never pitch black!)
    vec3 wood = vec3(.095, .058, .038) * rafter * purlin * grain * (.45 + .55 * hkStrength);
    outgoingLight = mix(outgoingLight * .45, wood, .82);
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
