// Stonecutters Bridge close-up procedural surface shaders (metres, local landmark frame).
// Grounded in dated photographs (2010–2026) and Round 1 blind photo-match review:
//   - Lower concrete towers (0..+175 m): neutral cool-grey cast-in-situ concrete with fine aggregate
//     grain, 4.0 m climbing-formwork lifts, patch tonal variation, vertical tie-rod holes (masked off
//     the sloped conical base skirt so 3 m eye-level shots have zero stretching!) & marine base grime.
//   - Upper duplex stainless steel (+175..+293 m): open-harbour brushed silver-grey metallic shader
//     calibrated so it reads cohesive brushed silver-grey at EVERY distance & angle (never blown out
//     chalk-white up close and never inverted dark charcoal from 2 km away!).
//   - Uniform matte dark-charcoal steel box soffits & cross-girders with crisp 18 m plate seams.
//   - Translucent blue-green tower lantern glazing with per-pane reflection variance & interior depth.
//   - Canvas-ribbed corrugated weathered containers, industrial yard concrete with RTG tyre tracks,
//     weathered white cylindrical Tsing Yi oil tanks, and zero-halo dark-preblended shore margins.
window.stonecuttersSurfaces = kit => {
  const { T, hk, detail, m, mat } = kit;
  const street = window.HK_PROPS.street({
    hk,
    detail,
    ground: `
      float onLand = smoothstep(462., 484., abs(g.x));
      vec3 harbour = mix(vec3(.22,.28,.33), vec3(.28,.34,.39), hsValue(g*.015));
      vec3 port = mix(vec3(.26,.27,.28), vec3(.34,.35,.35), hsValue(g*.04));
      c = mix(harbour, port, onLand);
    `
  });

  const night = { value: 0 };
  const DECL = street.STREET + `
    uniform float scNight;
    vec3 scNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define scN scNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 scFace(vec3 p,vec3 n){return abs(n.y)>.7?p.xz:vec2(dot(p.xz,normalize(vec2(n.z,-n.x)+1e-5)),p.y);}
    float scLine(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,d))*min(1.,w/(fw*.85+.0001)+.08);}
  `;
  const HOLD = `
    float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);
    vec3 n=scN;
    vec2 q=scFace(hkPos,n);
    float fw=max(length(fwidth(q))*.7,1e-4);
    float near=1.-smoothstep(.008,.06,fw);
  `;
  const shade = (material, key, body, extra = {}) =>
    hk.shader(material, "sc-" + key, HOLD + body, { ...street.uniforms(), scNight: night, ...extra }, DECL);

  // ---- 1. Lower Neutral Cool-Grey Cast-In-Situ Concrete Monopole Tower (0..+175 m) ----
  shade(m.concrete, "tower-concrete-v2", `
    float tx = hkPos.x < 0. ? (-509.) : 509.;
    float dx = hkPos.x - tx, dz = hkPos.z;
    float rad = max(length(vec2(dx, dz)), 1.);
    float ang = atan(dz, dx);
    float arc = ang * rad;
    float y = hkPos.y;
    // Mask vertical-wall features off the sloped conical base plinth collar (zero stretching in eye-near!)
    float isVert = 1. - smoothstep(.18, .48, abs(n.y));
    // 4.0 m climbing-formwork concrete pour lifts
    float lift = floor(y / 4.0);
    float fy = abs(fract(y / 4.0 + .5) - .5) * 4.0;
    float fwy = max(fwidth(y), 1e-4);
    float hJoint = scLine(fy, .052, fwy) * isVert;
    float lip = smoothstep(.03, .07, fract(y / 4.0) * 4.0) * (1. - smoothstep(.07, .18, fract(y / 4.0) * 4.0)) * isVert;
    // Vertical panel seams every ~3.2 m around circumference
    float vPitch = 3.2;
    float colId = floor(arc / vPitch);
    float fx = abs(fract(arc / vPitch + .5) - .5) * vPitch;
    float fwx = max(fwidth(arc), 1e-4);
    float vJoint = scLine(fx, .028, fwx) * .48 * isVert;
    // Neutral cool-grey per-lift, per-panel & cement repair patch tonal variation (ref: 14.jpg)
    float liftTone = hsHash(vec2(lift, 3.7));
    float panelTone = hsHash(vec2(colId, lift + 11.3));
    vec3 coolTone = mix(vec3(.92, .93, .94), vec3(1.05, 1.06, 1.07), liftTone);
    coolTone *= .95 + .10 * panelTone;
    float patchMask = step(.84, hsHash(vec2(floor(arc / 2.2), floor(y / 2.0) + 19.))) * isVert;
    coolTone *= mix(1., 1.09, patchMask * .65);
    // Crisp small formwork tie-rod cone holes (strictly on vertical shaft walls above base skirt!)
    vec2 tieCell = vec2(fract(arc / 1.60) - .5, fract(y / 2.0) - .5) * vec2(1.60, 2.0);
    float tie = (1. - smoothstep(.022, .042 + fw, length(tieCell))) * near * isVert * step(4.0, y) * .42;
    // Multi-scale cast-in-situ concrete aggregate grain & micro-pitting (eliminates glossy plastic look!)
    vec2 sp = isVert > .5 ? vec2(arc, y) : vec2(dx, dz) * 1.4;
    float gritFine = hsHash(floor(sp * 90.)) - .5;
    float gritMed = hsValue(sp * 16.) - .5;
    float gritMacro = hsValue(sp * 2.4) - .5;
    float aggregate = (near * (.20 * gritFine + .18 * gritMed) + .12 * gritMacro);
    // Vertical rainwater runoff streaks below +175 m transition & +70 m deck
    float rainN = hsValue(vec2(ang * 10.5 + (tx > 0. ? 3.1 : 0.), y * .028));
    float fineStreak = hsValue(vec2(ang * 36., y * .065));
    float belowTop = smoothstep(140., 175., y) * (1. - smoothstep(174.5, 175.5, y));
    float belowDeck = smoothstep(38., 70., y) * (1. - smoothstep(70., 72., y));
    float run = smoothstep(.44, .86, rainN * .68 + fineStreak * .32) * (.18 + .32 * belowTop + .24 * belowDeck) * isVert;
    // Damp marine base grime & splash weathering (y = 0..6.5 m)
    float baseGrime = (1. - smoothstep(.3, 6.5, y)) * (.30 + .45 * hsValue(vec2(arc * .45, y * .7)));
    outgoingLight *= coolTone * (1. + aggregate);
    outgoingLight *= 1. - .32 * hJoint - .15 * vJoint - tie;
    outgoingLight *= 1. + .04 * lip * (1. - smoothstep(.04, .25, fwy));
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.74, .76, .77), clamp(run * .52, 0., .40));
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.60, .62, .61), clamp(baseGrime * .50, 0., .38));
    // Crisp dark shadow groove right at the +175 m concrete-to-stainless transition rebate
    outgoingLight *= 1. - .45 * (1. - smoothstep(.0, .55, abs(y - 174.85)));
    // Authentic continuous electric cyan-blue nighttime tower floodlight wash (ref: 12.jpg & 16.jpg!)
    if (scNight > .5) {
      float hGrad = smoothstep(18., 175., y);
      vec3 cyanWash = mix(vec3(.04, .22, .68), vec3(.14, .56, 1.02), hGrad);
      outgoingLight = mix(outgoingLight * .65, cyanWash * (.82 + .22 * liftTone), .78);
    }
  `);

  // ---- 2. Upper Brushed Duplex Stainless Steel Tower (+175..+293 m) ----
  // Physically balanced open-harbour brushed stainless steel (using HK_PROPS.street.steel hook while
  // overriding narrow-canyon reflection with open Rambler Channel marine sky/horizon reflection so
  // the shaft reads sleek luminous silver-grey at BOTH 80 m close-up AND 2 km distant elevations!).
  // Avoids shadowing street.steel locals (mn, ray, wp, tx, ty, mir, bw, fres).
  const towerSteelBody = `
    float towerX = hkPos.x < 0. ? (-509.) : 509.;
    float tdx = hkPos.x - towerX, tdz = hkPos.z;
    float tyPos = hkPos.y;
    float tang = atan(tdz, tdx);
    float trad = max(length(vec2(tdx, tdz)), 1.);
    float tarc = tang * trad;
    float tfwy = max(fwidth(tyPos), 1e-4);
    float tfwx = max(fwidth(tarc), 1e-4);
    // Open-harbour brushed duplex 1.4462 stainless reflection (cohesive cool silver-grey at EVERY angle!)
    vec3 tr = reflect(ray, mn);
    vec3 sunDir = normalize(vec3(-0.36, 0.72, 0.59));
    vec3 skyZen = vec3(.34, .44, .54);
    vec3 skyHor = vec3(.58, .62, .66);
    vec3 seaRef = vec3(.32, .38, .44);
    vec3 envCol = tr.y >= 0.0
      ? mix(skyHor, skyZen, smoothstep(0.0, 0.85, tr.y))
      : mix(skyHor, seaRef, smoothstep(0.0, 0.55, -tr.y));
    // Soft cloud & marine atmosphere modulation (never clips to chalk white!)
    float cloud = hsValue(tr.xz * 2.2 / (0.35 + abs(tr.y)) + vec2(3.1, 1.7));
    envCol *= .92 + .16 * smoothstep(.35, .78, cloud);
    // Cylindrical satin diffuse wrap + controlled metallic specular sheen
    float ndl = max(dot(mn, sunDir), 0.0);
    float wrapDiff = .42 + .36 * ndl + .12 * max(dot(mn, normalize(vec3(.55, .45, -.68))), 0.0);
    float specGlint = pow(max(dot(tr, sunDir), 0.0), 14.0) * .20;
    mir = mix(envCol, vec3(.52, .56, .60) * wrapDiff, .46) + vec3(.78, .82, .86) * specGlint;
    // Fine circumferential brushed stainless steel micro-grain
    float brush = (hsValue(vec2(tarc * 3.8, tyPos * 75.)) - .5) * .12 * (1. - smoothstep(.01, .14, bw));
    float satinNoise = (hsValue(vec2(tarc * .9, tyPos * 2.2)) - .5) * .05;
    mir *= 1. + brush + satinNoise;
    // Horizontal stainless steel ring-cladding courses every 3.93 m (heavier 11.8 m joints)
    float ringId = floor((tyPos - 175.) / 3.933);
    float dSmall = abs(fract((tyPos - 175.) / 3.933 + .5) - .5) * 3.933;
    float dMajor = abs(fract((tyPos - 175.) / 11.8 + .5) - .5) * 11.8;
    float rJoint = (1. - smoothstep(.014, .026 + tfwy, dSmall)) * min(1., .035 / (tfwy + .008)) * .38;
    float mJoint = (1. - smoothstep(.024, .046 + tfwy, dMajor)) * min(1., .07 / (tfwy + .01)) * .68;
    // Radial vertical plate seams (12 stainless cladding panels around circumference)
    float seg = abs(fract(tang * 1.90986 + .5) - .5) * (trad * .5236);
    float vJoint = (1. - smoothstep(.012, .024 + tfwx, seg)) * min(1., .03 / (tfwx + .008)) * .34;
    float sheen = .94 + .12 * hsHash(vec2(ringId, floor(tang * 1.90986) + 5.));
    mir *= sheen * (1. - rJoint - mJoint - vJoint);
    // Deep dark shadow recess inside the +/-X vertical architectural lighting slots
    float rExpected = mix(5.5, 3.5, clamp((tyPos - 175.) / 118., 0., 1.));
    float inSlot = step(abs(tdz), .68) * smoothstep(rExpected - .10, rExpected - .40, trad);
    mir *= mix(1., .16, inSlot);
    // Clamp daylight luminance cleanly so it stays crisp brushed silver-grey (never chalk white!)
    mir = clamp(mir, vec3(.14), vec3(.66));
    // Nighttime continuous cyan-blue architectural floodlighting (ref: 12.jpg & 16.jpg)
    if (hkStrength < .45) {
      float wash = smoothstep(175., 290., tyPos);
      mir = mix(vec3(.22, .95, 1.95), vec3(.75, 1.55, 2.25), wash) * mix(1., .30, inSlot * .4);
    }
  `;
  street.steel(m.stainless, {
    tint: [0.76, 0.80, 0.85],
    blur: 0.12,
    wave: 0.012,
    grain: 0.45,
    key: "sc-tower-upper-v2",
    body: towerSteelBody
  });
  street.steel(m.stainlessTrim, {
    tint: [0.68, 0.72, 0.77],
    blur: 0.13,
    wave: 0.010,
    grain: 0.40,
    key: "sc-lantern-trim-v2",
    body: `
      vec3 tr = reflect(ray, mn);
      mir = mix(vec3(.34, .39, .44), vec3(.56, .60, .65), smoothstep(-.3, .5, tr.y));
      mir = clamp(mir, vec3(.18), vec3(.62));
      if (hkStrength < .45) mir = mix(mir, vec3(.45, .82, 1.08), .80);
    `
  });

  // ---- 3. Monolithic Back-Span Concrete Piers & Concrete Back-Span Box Girders (Neutral Cool-Grey) ----
  shade(m.concretePier, "back-pier-v2", `
    float y = hkPos.y;
    float fwy = max(fwidth(y), 1e-4);
    float lift = floor(y / 3.6);
    float fy = abs(fract(y / 3.6 + .5) - .5) * 3.6;
    float hJoint = scLine(fy, .048, fwy) * (1. - smoothstep(.3, .7, abs(n.y)));
    float vFlute = scLine(abs(fract(q.x / 1.85 + .5) - .5) * 1.85, .026, fw) * .32;
    float tone = .93 + .12 * hsHash(vec2(lift, floor(hkPos.x / 30.) + 2.));
    float grit = near * (.16 * (hsHash(floor(q * 80.)) - .5) + .14 * (hsValue(q * 18.) - .5));
    float streak = smoothstep(.52, .88, hsValue(vec2(q.x * 1.3, y * .055)));
    float baseStain = (1. - smoothstep(.4, 5.0, y)) * (.35 + .45 * hsValue(q * .9));
    float capDrip = smoothstep(46., 60., y) * streak * .28;
    outgoingLight *= tone * (1. + grit);
    outgoingLight *= 1. - .28 * hJoint - vFlute;
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.74, .76, .77), clamp(streak * .20 + capDrip, 0., .35));
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.60, .62, .61), clamp(baseStain * .45, 0., .38));
  `);

  shade(m.concreteDark, "concrete-dark-v2", `
    float seg = abs(fract(hkPos.x / 3.5 + .5) - .5) * 3.5;
    float fwx = max(fwidth(hkPos.x), 1e-4);
    float j = scLine(seg, .042, fwx);
    float tone = .91 + .14 * hsHash(vec2(floor(hkPos.x / 3.5), floor(hkPos.z / 8.) + 1.));
    float grime = smoothstep(.48, .88, hsValue(q * vec2(.42, .24)));
    float grit = near * (.16 * (hsHash(floor(q * 75.)) - .5) + .12 * (hsValue(q * 18.) - .5));
    outgoingLight *= tone * (1. - .26 * j) * (1. - .18 * grime) * (1. + grit);
  `);

  shade(m.concreteDeck, "concrete-deck-v2", `
    float seg = abs(fract(hkPos.x / 3.5 + .5) - .5) * 3.5;
    float fwx = max(fwidth(hkPos.x), 1e-4);
    float j = scLine(seg, .042, fwx);
    float tone = .92 + .13 * hsHash(vec2(floor(hkPos.x / 3.5), 7.));
    float drip = smoothstep(.54, .90, hsValue(vec2(hkPos.x * .9, hkPos.y * .35))) * step(abs(n.y), .65);
    float grit = near * (.16 * (hsHash(floor(q * 75.)) - .5) + .12 * (hsValue(q * 20.) - .5));
    outgoingLight *= tone * (1. - .28 * j) * (1. - .18 * drip) * (1. + grit);
  `);

  // ---- 4. Matte Dark-Charcoal Aerodynamic Steel Box Girder & Flush Cross-Girders (Ref: 07.jpg) ----
  const steelBoxShader = (sheenAmt) => `
    float fwx = max(fwidth(hkPos.x), 1e-4);
    float fwz = max(fwidth(hkPos.z), 1e-4);
    // Crisp 18.0 m prefabricated steel box segment weld seams + longitudinal plate stiffener lines
    float seg = abs(fract((hkPos.x + 9.) / 18.0 + .5) - .5) * 18.0;
    float sub = abs(fract(hkPos.x / 4.5 + .5) - .5) * 4.5;
    float longi = abs(fract(hkPos.z / 3.2 + .5) - .5) * 3.2;
    float jMain = scLine(seg, .048, fwx);
    float jSub = scLine(sub, .020, fwx) * .28;
    float jLong = scLine(longi, .022, fwz) * .25;
    // Clean, subtle plate-to-plate industrial paint variation (zero blotchy dark noise!)
    float panel = .95 + .08 * hsHash(vec2(floor((hkPos.x + 9.) / 18.0), floor(hkPos.z / 4.)));
    float fineGrain = (hsValue(hkPos.xz * 2.4) - .5) * .05;
    vec3 r = reflect(hsRay(), n);
    float sky = smoothstep(-.15, .55, r.y);
    outgoingLight *= panel * (1. + fineGrain) * (1. - .28 * jMain - .12 * jSub - .10 * jLong);
    outgoingLight += vec3(.05, .065, .08) * sky * ${sheenAmt.toFixed(2)} * hkStrength;
  `;
  shade(m.steelDeck, "steel-deck-v2", steelBoxShader(0.55));
  shade(m.steelSoffit, "steel-soffit-v2", steelBoxShader(0.22));
  shade(m.steelCross, "steel-cross-v2", steelBoxShader(0.22));

  // ---- 5. Coarse Weathered 3-Lane Highway Asphalt, Verges, Road Paint & Galvanized Parapets ----
  shade(m.asphalt, "highway-asphalt-v2", `
    vec2 p = hkPos.xz;
    float fwp = max(length(fwidth(p)) * .7, 1e-4);
    float nearRoad = 1. - smoothstep(.01, .09, fwp);
    float az = abs(p.y);
    // Weathered aggregate & bitumen patches (clearly visible at highway viewing height, never smooth plastic!)
    float broad = hsValue(p * vec2(.045, .20)) * .55 + hsValue(p * vec2(.32, 1.1)) * .45;
    vec3 col = mix(vec3(.058, .060, .063), vec3(.104, .105, .108), broad);
    // Coarse crushed-stone aggregate speckle + longitudinal micro-cracks
    col *= 1. + nearRoad * (.34 * (hsHash(floor(p * 120.)) - .5) + .26 * (hsValue(p * 36.) - .5));
    col *= 1. + .12 * (hsValue(p * 4.5) - .5);
    // Dark rubberized tire tracks flanking polished lane wear (matches 06.jpg & 15.jpg!)
    float w1 = exp(-pow((az - 10.25) / .50, 2.)) + exp(-pow((az - 11.95) / .50, 2.));
    float w2 = exp(-pow((az - 14.55) / .50, 2.)) + exp(-pow((az - 16.25) / .50, 2.));
    float w3 = exp(-pow((az - 18.85) / .50, 2.)) + exp(-pow((az - 20.55) / .50, 2.));
    float wheel = clamp(w1 + w2 + w3, 0., 1.);
    float oil = exp(-pow((az - 11.10) / .46, 2.)) + exp(-pow((az - 15.40) / .46, 2.)) + exp(-pow((az - 19.70) / .46, 2.));
    col *= mix(1., .80, wheel * .65);
    col *= mix(1., 1.12, clamp(oil, 0., 1.) * .42);
    // Longitudinal paving joints & fine tar crack lines
    float pSeam = min(min(abs(az - 13.25), abs(az - 17.55)), abs(az - 21.85));
    col *= 1. - .34 * scLine(pSeam, .038, fwp);
    float crack = abs(hsValue(p * vec2(.45, .85) + hsValue(p * 2.2) * .25) - .5);
    col *= 1. - .35 * nearRoad * (1. - smoothstep(.003, .009 + fwp * .5, crack)) * smoothstep(.52, .72, hsValue(p * .18 + 14.));
    // Transverse metal comb-plate expansion joints
    float dExp = min(min(abs(abs(p.x) - 509.), abs(abs(p.x) - 558.75)), abs(abs(p.x) - 797.2));
    float expJoint = 1. - smoothstep(.38, .56 + fwp, dExp);
    col = mix(col, vec3(.14, .15, .16) * (.85 + .3 * hsValue(p * 8.)), expJoint * .88);
    outgoingLight = col * lum0;
  `);

  shade(m.verge, "verge-v2", `
    float fwx = max(fwidth(hkPos.x), 1e-4);
    float j = scLine(abs(fract(hkPos.x / 6.0 + .5) - .5) * 6.0, .035, fwx);
    float dirt = smoothstep(.42, .85, hsValue(hkPos.xz * vec2(.4, 1.5)));
    outgoingLight *= (.88 + .18 * hsValue(hkPos.xz * .6)) * (1. - .35 * j) * (1. - .20 * dirt) * (1. + near * .14 * (hsHash(floor(q * 60.)) - .5));
  `);

  hk.satin(m.rail, 0.34);
  shade(m.darkMetal, "dark-metal-v2", `
    outgoingLight *= .86 + .22 * hsValue(q * 1.8) + near * .10 * (hsValue(q * 24.) - .5);
  `);
  shade(m.cable, "stay-cable-v2", `
    vec3 r = reflect(hsRay(), n);
    float sheen = smoothstep(-.1, .7, r.y) * .12 * hkStrength;
    outgoingLight *= .94 + .10 * hsValue(vec2(hkPos.x * .15, hkPos.y * .15));
    outgoingLight += vec3(.08, .09, .10) * sheen;
  `);

  // ---- 6. Marine Seawalls, Industrial Port Quays (Zero Viewer Halo!), Riprap, Oil Tanks & Corrugated Containers ----
  shade(m.seawall, "seawall-v2", `
    float y = hkPos.y;
    float blk = scLine(abs(fract(q.x / 4.0 + .5) - .5) * 4.0, .05, fw);
    float tide = (1. - smoothstep(.35, 1.45, y + .25 * (hsValue(q * .8) - .5))) * step(abs(n.y), .65);
    float salt = smoothstep(.55, .90, hsValue(vec2(q.x * 2.5, y * .5)));
    outgoingLight *= (.84 + .26 * hsValue(q * .7)) * (1. - .36 * blk);
    outgoingLight = mix(outgoingLight, vec3(.055, .062, .048) * lum0, tide * .78);
    outgoingLight = mix(outgoingLight, outgoingLight * 1.15, salt * .18);
  `);

  // Industrial container-yard concrete apron (replaces uniform bathroom tiles with weathered bays,
  // dark RTG gantry tyre tracks, oil patches, expansion joints & container-bay stripes; pre-darkens
  // to dark harbour sea color before fading out in viewer so ZERO bright pale-grey halo appears!).
  const makeFeatheredQuay = (side, onMap) => {
    const qm = mat("#64686a", 0.95, { transparent: true, depthWrite: true });
    const xFade0 = 768.0, xFade1 = 836.0;
    const zFade0 = 172.0, zFade1 = 224.0;
    const fadeTarget = onMap ? "vec3(.009, .028, .042)" : "vec3(.005, .016, .028)";
    hk.shader(qm, `sc-quay-v2-${side > 0 ? "e" : "w"}-${onMap ? "m" : "v"}`, HOLD + `
      vec2 p = hkPos.xz;
      float fwp = max(length(fwidth(p)) * .7, 1e-4);
      // Heavy industrial port concrete slabs (12 m x 12 m irregular weathered bays)
      vec2 bay = floor(p / 12.0);
      float h = hsHash(bay + 3.1);
      vec2 jd = (.5 - abs(fract(p / 12.0) - .5)) * 12.0;
      float joint = scLine(min(jd.x, jd.y), .05, fwp) * .55;
      // Macro tyre wear, dark RTG crane wheel lanes (along X every 18 m in container yard z < -62) & oil stains
      float inYard = step(p.y, -58.) * smoothstep(500., 545., abs(p.x));
      float rtgTrack = exp(-pow(abs(fract((p.y + 68.) / 18.0) - .5) * 9.0, 2.)) * inYard;
      float aisleLine = scLine(abs(fract((p.y + 68.) / 18.0) - .5) * 18.0 - 1.8, .16, fwp) * inYard;
      float oil = smoothstep(.52, .86, hsValue(p * .065)) * .55 + smoothstep(.60, .90, hsValue(p * .24)) * .45;
      float grit = (hsValue(p * 1.8) - .5) * .16 + near * .16 * (hsHash(floor(p * 48.)) - .5);
      outgoingLight *= (.84 + .22 * h) * (1. + grit) * (1. - .26 * joint);
      outgoingLight *= 1. - .28 * oil - .26 * rtgTrack;
      outgoingLight = mix(outgoingLight, vec3(.22, .21, .16) * lum0, aisleLine * .45);
      // Pre-blend into exact dark water/land backdrop BEFORE fading alpha (eliminates pale-grey viewer halo!)
      float fx = smoothstep(${xFade0.toFixed(1)}, ${xFade1.toFixed(1)}, abs(hkPos.x));
      float fz = smoothstep(${zFade0.toFixed(1)}, ${zFade1.toFixed(1)}, abs(hkPos.z));
      float edge = clamp(max(fx, fz), 0., 1.);
      outgoingLight = mix(outgoingLight, ${fadeTarget}, smoothstep(.02, .62, edge) * .98);
      diffuseColor.a *= 1. - smoothstep(.42, .94, edge);
    `, { ...street.uniforms(), scNight: night }, DECL);
    return qm;
  };

  // Crisp 512x256 corrugated shipping container CanvasTexture (ribs, top/bottom rails, corner posts,
  // end-door split & twin vertical locking bars — stays crisp at 5 m AND 200 m!).
  const contMap = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#e6e6e6"; c.fillRect(0, 0, w, h);
    // Vertical trapezoidal steel corrugations across main side panel
    const ribs = 44;
    for (let i = 0; i < ribs; i++) {
      const x = (i / ribs) * w, rw = w / ribs;
      c.fillStyle = "#c8c8c8"; c.fillRect(x, 18, rw * 0.45, h - 36);
      c.fillStyle = "#ffffff"; c.fillRect(x + rw * 0.45, 18, rw * 0.30, h - 36);
      c.fillStyle = "#989898"; c.fillRect(x + rw * 0.75, 18, rw * 0.25, h - 36);
    }
    // Heavy structural top & bottom side rails + corner posts + corner castings
    c.fillStyle = "#b0b0b0";
    c.fillRect(0, 0, w, 20); c.fillRect(0, h - 22, w, 22);
    c.fillRect(0, 0, 18, h); c.fillRect(w - 18, 0, 18, h);
    c.fillStyle = "#707070";
    c.fillRect(0, 19, w, 3); c.fillRect(0, h - 23, w, 3);
    c.fillRect(0, 0, 16, 20); c.fillRect(w - 16, 0, 16, 20);
    c.fillRect(0, h - 20, 16, 20); c.fillRect(w - 16, h - 20, 16, 20);
    // Subtle steel door locking bar accents near ends
    c.fillStyle = "#7a7e82";
    for (const bx of [26, 36, w - 38, w - 28]) c.fillRect(bx, 22, 4, h - 44);
    // Subtle weathering & paint scuff streaks
    const rr = hk.rng(8808);
    for (let i = 0; i < 60; i++) {
      c.fillStyle = rr() > 0.5 ? "rgba(70,65,60,0.09)" : "rgba(255,255,255,0.06)";
      c.fillRect(rr() * w, rr() * h, 8 + rr() * 28, 4 + rr() * 14);
    }
  });
  contMap.wrapS = contMap.wrapT = T.RepeatWrapping;

  const makeContainerMat = (hex, tag) => {
    const cm = mat(hex, 0.68, { map: contMap, bumpMap: contMap, bumpScale: 0.08, metalness: 0.28 });
    shade(cm, "cont-v2-" + tag, `
      // World-space per-container tone variation, end-door locking contrast & marine rust weathering
      vec3 cell = floor(hkPos / vec3(12.6, 2.58, 2.6));
      float vTone = .82 + .32 * hsHash(cell.xz + cell.y * 7.3);
      float rust = smoothstep(.62, .90, hsValue(q * vec2(.9, 1.8) + cell.xz * 2.1));
      float topShade = abs(n.y) > .7 ? .88 : 1.0;
      float grime = (1. - smoothstep(0., 1.1, fract(hkPos.y / 2.59) * 2.59)) * .16;
      outgoingLight *= vTone * topShade * (1. - grime);
      outgoingLight = mix(outgoingLight, outgoingLight * vec3(1.16, .68, .44), rust * .34);
    `);
    return cm;
  };

  // Weathered white cylindrical petroleum storage tank steel (Tsing Yi South oil terminals, ref: 10.jpg!)
  const oilTankMat = mat("#d4d7d4", 0.72, { metalness: 0.22 });
  shade(oilTankMat, "oil-tank-v2", `
    float y = hkPos.y;
    float fwy = max(fwidth(y), 1e-4);
    // Horizontal welded tank course rings every 2.2 m + vertical rainwater grime streaks
    float ring = scLine(abs(fract(y / 2.2 + .5) - .5) * 2.2, .035, fwy);
    float streak = smoothstep(.42, .85, hsValue(vec2(q.x * .65, y * .08))) * step(abs(n.y), .65);
    float roofGrime = step(.7, abs(n.y)) * (.12 + .18 * hsValue(hkPos.xz * .18));
    float baseBand = (1. - smoothstep(.5, 3.2, y - 2.35)) * .22;
    outgoingLight *= (.92 + .12 * hsHash(vec2(floor(hkPos.x / 25.), floor(hkPos.z / 25.)))) * (1. - .24 * ring);
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.62, .63, .60), clamp(streak * .42 + roofGrime + baseBand, 0., .48));
  `);

  // Worn thermoplastic highway road paint
  const stripeMat = mat("#dfe1d8", 0.88, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  shade(stripeMat, "road-stripe-v2", `
    float wear = smoothstep(.60, .88, hsValue(hkPos.xz * vec2(1.4, 3.2)));
    outgoingLight *= .90 + .12 * hsValue(hkPos.xz * .6);
    outgoingLight = mix(outgoingLight, vec3(.14, .14, .14) * lum0, wear * .42);
  `);

  // Heavy cast-concrete armour-block seawall riprap (ref: 16.jpg)
  const riprapMat = mat("#6b6c68", 0.96);
  shade(riprapMat, "riprap-v2", `
    float rock = .74 + .42 * hsValue(q * 1.1) + near * .22 * (hsHash(floor(q * 36.)) - .5);
    float wet = (1. - smoothstep(.15, 1.45, hkPos.y)) * .48;
    outgoingLight *= rock * (1. - wet);
  `);

  // Natural muted Hong Kong coastal scrub / industrial roadside verge (NOT neon park lawn!)
  const grassMat = mat("#3b4333", 0.96, { transparent: true, depthWrite: true });
  shade(grassMat, "scrub-verge-v2", `
    vec2 p = hkPos.xz;
    float g1 = hsValue(p * .14), g2 = hsValue(p * .78), g3 = hsValue(p * 3.4);
    vec3 scrub = mix(vec3(.70, .74, .62), vec3(.96, .92, .74), g1);
    // Industrial gravelly soil & dry coastal weed patches
    scrub = mix(scrub, vec3(.66, .62, .54), smoothstep(.48, .82, g2) * .62);
    outgoingLight *= scrub * (.80 + .34 * g3);
    float edge = max(smoothstep(760., 825., abs(p.x)), smoothstep(168., 224., abs(p.y)));
    outgoingLight = mix(outgoingLight, vec3(.005, .016, .028), smoothstep(.05, .80, edge) * .96);
    diffuseColor.a *= 1. - smoothstep(.55, 1.0, edge);
  `);

  const craneBlue = mat("#23394d", 0.50, { metalness: 0.48 });
  const craneRed = mat("#8a2f34", 0.54, { metalness: 0.38 });
  const rtgRed = mat("#b9472c", 0.56, { metalness: 0.34 });
  const controlWhite = mat("#d2d5d0", 0.86);
  shade(craneBlue, "crane-blue-v2", `outgoingLight *= .86 + .24 * hsValue(q * .45) + near * .10 * (hsValue(q * 12.) - .5);`);
  shade(craneRed, "crane-red-v2", `outgoingLight *= .86 + .24 * hsValue(q * .45) + near * .10 * (hsValue(q * 12.) - .5);`);
  shade(rtgRed, "rtg-red-v2", `outgoingLight *= .88 + .22 * hsValue(q * .55);`);
  shade(controlWhite, "control-white-v2", `
    float run = smoothstep(.52, .88, hsValue(vec2(q.x * 2.2, hkPos.y * .15)));
    outgoingLight *= (.90 + .14 * hsValue(q * .5)) * (1. - .18 * run);
  `);

  // Translucent blue-green tower lantern curtain-wall glass with per-pane reflection variance (ref: 09.jpg & 15.jpg!)
  hk.glass("lantern_glass", m.lanternGlass, 0.58, 300, 1.25);
  shade(m.lanternGlass, "lantern-glass-v2", `
    float tx = hkPos.x < 0. ? (-509.) : 509.;
    float paneId = floor((atan(hkPos.z, hkPos.x - tx) + 3.14159) * 16.0 / 6.28318);
    float paneVar = .82 + .36 * hsHash(vec2(paneId, step(295.3, hkPos.y) + 5.));
    vec3 r = reflect(hsRay(), n);
    float fres = pow(1. - abs(dot(n, hsRay())), 2.5);
    vec3 skyRef = mix(vec3(.24, .44, .52), vec3(.52, .68, .76), smoothstep(-.1, .7, r.y)) * paneVar;
    outgoingLight = mix(outgoingLight * .65, skyRef, clamp(.38 + .48 * fres, 0., .88));
    diffuseColor.a = clamp(mix(.44, .82, fres), .40, .86);
    if (scNight > .5) {
      outgoingLight = mix(outgoingLight, vec3(.58, .92, 1.05), .72);
      diffuseColor.a = .48;
    }
  `);

  // Reflective dark teal-blue Kwai Chung Control Station observation glass (transparent over dark interior!)
  const controlGlass = mat("#1d3642", 0.14, { metalness: 0.28, transparent: true, opacity: 0.68 });
  hk.glass("control_glass", controlGlass, 0.56, 42, 1.25);
  shade(controlGlass, "control-glass-v2", `
    float paneId = floor((atan(hkPos.z + 64.1, hkPos.x - 503.4) + 3.14159) * 18.0 / 6.28318);
    float pv = .84 + .32 * hsHash(vec2(paneId, 2.3));
    vec3 r = reflect(hsRay(), n);
    float fres = pow(1. - abs(dot(n, hsRay())), 2.6);
    vec3 refl = mix(vec3(.16, .28, .35), vec3(.48, .58, .65), smoothstep(-.1, .65, r.y)) * pv;
    outgoingLight = mix(outgoingLight * .55, refl, clamp(.42 + .46 * fres, 0., .88));
    diffuseColor.a = clamp(mix(.56, .90, fres), .52, .92);
  `);

  return {
    street,
    night,
    shade,
    stripeMat,
    riprapMat,
    grassMat,
    oilTankMat,
    craneBlue,
    craneRed,
    rtgRed,
    controlWhite,
    controlGlass,
    makeFeatheredQuay,
    containers: [
      makeContainerMat("#1f4d3a", "green"),
      makeContainerMat("#8e3229", "red"),
      makeContainerMat("#21476b", "navy"),
      makeContainerMat("#c4c1b8", "white"),
      makeContainerMat("#3f5d74", "slate"),
      makeContainerMat("#9c662e", "ochre")
    ]
  };
};
