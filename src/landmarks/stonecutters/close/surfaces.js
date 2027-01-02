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

  // ---- 1. Lower Warm-Grey Cast-In-Situ Concrete Monopole Tower (0..+175 m) ----
  // Calibrated to 14.jpg (2010-08-15) & 06.jpg (2023-10-23): warm weathered cement-grey base,
  // distinct per-4 m pour-lift tonal & warmth bands, pale formwork patches, fine aggregate grain,
  // tie-rod dimples (masked off sloped plinth), and downward pale mineral/lime water runoff streaks.
  shade(m.concrete, "tower-concrete-v4", `
    float tx = hkPos.x < 0. ? (-509.) : 509.;
    float dx = hkPos.x - tx, dz = hkPos.z;
    float rad = max(length(vec2(dx, dz)), 1.);
    float ang = atan(dz, dx);
    float arc = ang * rad;
    float y = hkPos.y;
    // Mask vertical-wall features off the sloped conical base plinth collar (zero stretching in eye-near!)
    float isVert = 1. - smoothstep(.18, .48, abs(n.y));
    // 4.0 m climbing-formwork concrete pour lifts (liftFrac=1 is right BELOW the seam above, 0 is bottom of lift!)
    float lift = floor(y / 4.0);
    float liftFrac = fract(y / 4.0);
    float fy = abs(fract(y / 4.0 + .5) - .5) * 4.0;
    float fwy = max(fwidth(y), 1e-4);
    float hJoint = scLine(fy, .054, fwy) * isVert;
    float lip = smoothstep(.03, .07, liftFrac * 4.0) * (1. - smoothstep(.07, .20, liftFrac * 4.0)) * isVert;
    // Vertical panel seams every ~3.2 m around circumference
    float vPitch = 3.2;
    float colId = floor(arc / vPitch);
    float fx = abs(fract(arc / vPitch + .5) - .5) * vPitch;
    float fwx = max(fwidth(arc), 1e-4);
    float vJoint = scLine(fx, .028, fwx) * .48 * isVert;
    // Per-4 m pour-lift tonal & warm/neutral concrete variation (matches 14.jpg & 06.jpg!)
    float liftA = hsHash(vec2(lift, 3.7));
    float liftB = hsHash(vec2(lift * 1.37 + 17.0, 9.1));
    float panelTone = hsHash(vec2(colId, lift + 11.3));
    float liftGrad = mix(.96, 1.04, smoothstep(0.0, 0.88, liftFrac));
    vec3 warmTone = mix(vec3(.82, .81, .78), vec3(1.18, 1.16, 1.11), liftA);
    warmTone *= mix(vec3(.96, .97, 1.00), vec3(1.05, 1.02, .96), liftB);
    warmTone *= (.91 + .18 * panelTone) * liftGrad;
    // Scattered pale cement grout/formwork repair rectangles clearly seen in 14.jpg
    float patchMask = step(.82, hsHash(vec2(floor(arc / 2.2), floor(y / 2.0) + 19.))) * isVert;
    warmTone *= mix(1., 1.14, patchMask * .78);
    // Crisp small formwork tie-rod cone holes (strictly on vertical shaft walls above base skirt!)
    vec2 tieCell = vec2(fract(arc / 1.60) - .5, fract(y / 2.0) - .5) * vec2(1.60, 2.0);
    float tie = (1. - smoothstep(.022, .042 + fw, length(tieCell))) * near * isVert * step(4.0, y) * .44;
    // Multi-scale cast-in-situ concrete aggregate grain & micro-pitting (zero plastic gloss!)
    vec2 sp = isVert > .5 ? vec2(arc, y) : vec2(dx, dz) * 1.4;
    float gritFine = hsHash(floor(sp * 90.)) - .5;
    float gritMed = hsValue(sp * 16.) - .5;
    float gritMacro = hsValue(sp * 2.4) - .5;
    float aggregate = (near * (.18 * gritFine + .16 * gritMed) + .10 * gritMacro);
    // Authentic DOWNWARD pale mineral/efflorescence water runoff streaks (向下的淺色水痕, ref: 14.jpg & 06.jpg!)
    // Multi-width leached vertical ribbons dripping from +175 m transition collar & each 4 m formwork joint.
    float sway = (hsValue(vec2(ang * 5.0 + (tx > 0. ? 2.1 : 0.4), y * .032)) - .5) * .026;
    float sa = ang + sway;
    // 1) Long pale mineral streaks dripping straight down from the +175 m stainless transition collar
    float reachTop = 34.0 + 76.0 * hsValue(vec2(sa * 12.0 + (tx > 0. ? 4.3 : 1.1), 1.9));
    float topMask = smoothstep(174.8 - reachTop, 174.4, y) * (1. - smoothstep(174.6, 175.2, y));
    float paleRibbon = smoothstep(.42, .74, hsValue(vec2(sa * 20.0 + 2.3, y * .007)));
    float paleThread = smoothstep(.44, .78, hsValue(vec2(sa * 54.0 + 9.4, y * .018)));
    float topPale = topMask * (.40 * paleRibbon + .95 * paleThread * (.45 + .55 * paleRibbon));
    // 2) Crisp pale lime drips running DOWNWARD from each 4 m formwork lift seam (liftFrac -> 1 is right below seam!)
    float dripReach = .42 + .58 * hsHash(vec2(floor(sa * 26.0), lift + 3.1));
    float fromSeam = clamp((liftFrac - (1. - dripReach)) / max(dripReach, .15), 0., 1.);
    float seamPale = pow(fromSeam, 1.65) * smoothstep(.44, .78, hsValue(vec2(sa * 42.0 + lift * 1.9, lift * .37 + 4.1)));
    // 3) Secondary downward pale trails below deck level (+70 m)
    float reachDeck = 20.0 + 40.0 * hsValue(vec2(sa * 15.0 + 6.7, 3.3));
    float deckMask = smoothstep(69.5 - reachDeck, 69.2, y) * (1. - smoothstep(69.4, 71.2, y));
    float deckPale = deckMask * (.40 * paleRibbon + .80 * paleThread);
    float paleRun = clamp((topPale * 1.18 + seamPale * .78 + deckPale * .68) * isVert * step(5.0, y), 0., 1.);
    // Restrained complementary darker rainwater runoff trails beside the pale mineral streaks
    float rainN = hsValue(vec2(sa * 11.5 + (tx > 0. ? 3.1 : 0.), y * .022));
    float fineStreak = hsValue(vec2(sa * 38.0 + 5.2, y * .054));
    float belowTop = smoothstep(120., 174.8, y) * (1. - smoothstep(174.6, 175.4, y));
    float belowDeck = smoothstep(35., 69.8, y) * (1. - smoothstep(69.8, 71.8, y));
    float darkRun = smoothstep(.46, .84, rainN * .65 + fineStreak * .35) * (.14 + .30 * belowTop + .18 * belowDeck) * isVert * (1. - paleRun * .82);
    // Damp marine base grime & splash weathering (y = 0..6.5 m)
    float baseGrime = (1. - smoothstep(.3, 6.5, y)) * (.28 + .42 * hsValue(vec2(arc * .45, y * .7)));
    outgoingLight *= warmTone * (1. + aggregate);
    outgoingLight *= 1. - .36 * hJoint - .15 * vJoint - tie;
    outgoingLight *= 1. + .05 * lip * (1. - smoothstep(.04, .25, fwy));
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.75, .74, .72), clamp(darkRun * .44, 0., .32));
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(1.26, 1.25, 1.21) + vec3(.085, .082, .074) * lum0, clamp(paleRun * .72, 0., .58));
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.64, .62, .59), clamp(baseGrime * .44, 0., .34));
    // Crisp dark shadow groove right at the +175 m concrete-to-stainless transition rebate
    outgoingLight *= 1. - .46 * (1. - smoothstep(.0, .55, abs(y - 174.85)));
    // Authentic continuous electric cyan-blue nighttime tower floodlight wash (ref: 12.jpg & 16.jpg!)
    if (scNight > .5) {
      float hGrad = smoothstep(18., 175., y);
      vec3 cyanWash = mix(vec3(.04, .22, .68), vec3(.14, .56, 1.02), hGrad);
      outgoingLight = mix(outgoingLight * .65, cyanWash * (.82 + .22 * liftA), .78);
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
    // Open-harbour brushed duplex 1.4462 stainless steel (warm-neutral weathered medium steel grey
    // calibrated to 15.jpg #aba8a6, 09.jpg close-up cladding panels, and crisp 02.jpg/13.jpg sky contrast!)
    vec3 tr = reflect(ray, mn);
    vec3 sunDir = normalize(vec3(-0.36, 0.72, 0.59));
    vec3 skyZen = vec3(.30, .31, .33);
    vec3 skyHor = vec3(.50, .49, .47);
    vec3 seaRef = vec3(.24, .25, .26);
    vec3 envCol = tr.y >= 0.0
      ? mix(skyHor, skyZen, smoothstep(0.0, 0.85, tr.y))
      : mix(skyHor, seaRef, smoothstep(0.0, 0.55, -tr.y));
    float cloud = hsValue(tr.xz * 2.2 / (0.35 + abs(tr.y)) + vec2(3.1, 1.7));
    envCol *= .90 + .18 * smoothstep(.35, .78, cloud);
    // Cylindrical satin diffuse wrap + restrained warm-neutral metallic sheen (never icy pale blue!)
    float ndl = max(dot(mn, sunDir), 0.0);
    float wrapDiff = .42 + .42 * ndl + .14 * max(dot(mn, normalize(vec3(.55, .45, -.68))), 0.0);
    float specGlint = pow(max(dot(tr, sunDir), 0.0), 16.0) * .18;
    mir = mix(envCol, vec3(.50, .49, .46) * wrapDiff, .54) + vec3(.74, .72, .69) * specGlint;
    // Pronounced circumferential brushed stainless steel micro-grain & weathered patina variation
    float nearSteel = 1. - smoothstep(.008, .22, bw);
    float brushFine = (hsHash(floor(vec2(tarc * 16., tyPos * 120.))) - .5) * .20 * nearSteel;
    float brushLine = (hsValue(vec2(tarc * 4.5, tyPos * 95.)) - .5) * .22 * (.35 + .65 * nearSteel);
    float satinMacro = (hsValue(vec2(tarc * .55, tyPos * .18)) - .5) * .18;
    // Vertical rainwater & coastal salt streaking dripping below horizontal cladding joints (09.jpg & 14.jpg!)
    float ringId = floor((tyPos - 175.) / 3.933);
    float ringFrac = fract((tyPos - 175.) / 3.933);
    float panelCol = floor(tang * 1.90986);
    float rainStreak = smoothstep(.42, .84, hsValue(vec2(tang * 28.0 + (towerX > 0. ? 3.7 : 0.8), tyPos * .045)));
    float seamDrip = pow(ringFrac, 1.8) * smoothstep(.40, .80, hsValue(vec2(tang * 44.0 + ringId * 1.3, ringId * .41)));
    mir *= (1. + brushFine + brushLine + satinMacro) * (1. - .18 * rainStreak - .14 * seamDrip);
    // Crisp horizontal stainless cladding ring joints every 3.93 m (heavier 11.8 m structural joints) + bevel lip
    float dSmall = abs(fract((tyPos - 175.) / 3.933 + .5) - .5) * 3.933;
    float dMajor = abs(fract((tyPos - 175.) / 11.8 + .5) - .5) * 11.8;
    float rJoint = (1. - smoothstep(.018, .036 + tfwy, dSmall)) * min(1., .065 / (tfwy + .008)) * .58;
    float mJoint = (1. - smoothstep(.028, .056 + tfwy, dMajor)) * min(1., .10 / (tfwy + .01)) * .80;
    float rLip = smoothstep(.03, .08, ringFrac * 3.933) * (1. - smoothstep(.08, .24, ringFrac * 3.933)) * .12 * nearSteel;
    // Radial vertical plate seams (12 stainless cladding panels) + crisp recessed fastener ticks
    float seg = abs(fract(tang * 1.90986 + .5) - .5) * (trad * .5236);
    float vJoint = (1. - smoothstep(.016, .032 + tfwx, seg)) * min(1., .055 / (tfwx + .008)) * .48;
    float panelHash = hsHash(vec2(ringId, panelCol + 5.));
    float panelWarm = hsHash(vec2(ringId * 1.3 + 7., panelCol + 11.));
    vec3 panelTone = mix(vec3(.82, .81, .79), vec3(1.16, 1.14, 1.11), panelHash)
      * mix(vec3(.97, .98, 1.00), vec3(1.04, 1.01, .97), panelWarm);
    mir *= panelTone * (1. - rJoint - mJoint - vJoint) * (1. + rLip);
    // Deep dark shadow recess inside the +/-X vertical architectural lighting slots
    float rExpected = mix(5.5, 3.5, clamp((tyPos - 175.) / 118., 0., 1.));
    float inSlot = step(abs(tdz), .68) * smoothstep(rExpected - .10, rExpected - .40, trad);
    mir *= mix(1., .14, inSlot);
    // Clamp daylight luminance cleanly so towers silhouette clearly against pale sky in 02.jpg & 13.jpg
    // while reading authentic warm brushed steel grey (~#9e9b97 matching 15.jpg #aba8a6)!
    mir = clamp(mir, vec3(.14), vec3(.60));
    // Nighttime continuous cyan-blue architectural floodlighting (ref: 12.jpg & 16.jpg)
    if (hkStrength < .45) {
      float wash = smoothstep(175., 290., tyPos);
      mir = mix(vec3(.22, .95, 1.95), vec3(.75, 1.55, 2.25), wash) * mix(1., .30, inSlot * .4);
    }
  `;
  street.steel(m.stainless, {
    tint: [0.74, 0.72, 0.69],
    blur: 0.16,
    wave: 0.018,
    grain: 0.65,
    key: "sc-tower-upper-v5",
    body: towerSteelBody
  });
  street.steel(m.stainlessTrim, {
    tint: [0.66, 0.64, 0.61],
    blur: 0.16,
    wave: 0.014,
    grain: 0.55,
    key: "sc-lantern-trim-v5",
    body: `
      vec3 tr = reflect(ray, mn);
      mir = mix(vec3(.30, .31, .32), vec3(.52, .51, .49), smoothstep(-.3, .5, tr.y));
      mir = clamp(mir, vec3(.16), vec3(.56));
      if (hkStrength < .45) mir = mix(mir, vec3(.45, .82, 1.08), .80);
    `
  });

  // ---- 3. Monolithic Back-Span Concrete Piers & Concrete Back-Span Box Girders (Warm Weathered Grey) ----
  const backPierBody = `
    float y = hkPos.y;
    float fwy = max(fwidth(y), 1e-4);
    float lift = floor(y / 3.6);
    float liftFrac = fract(y / 3.6);
    float fy = abs(fract(y / 3.6 + .5) - .5) * 3.6;
    float isVert = 1. - smoothstep(.3, .7, abs(n.y));
    float hJoint = scLine(fy, .048, fwy) * isVert;
    float vFlute = scLine(abs(fract(q.x / 1.85 + .5) - .5) * 1.85, .026, fw) * .30;
    float lh = hsHash(vec2(lift, floor(hkPos.x / 30.) + 2.));
    float lh2 = hsHash(vec2(lift * 1.7 + 9., floor(hkPos.x / 30.) + 5.));
    vec3 tone = mix(vec3(.88, .86, .82), vec3(1.10, 1.07, 1.02), lh) * mix(vec3(.97, .98, 1.0), vec3(1.04, 1.01, .95), lh2);
    float grit = near * (.16 * (hsHash(floor(q * 80.)) - .5) + .14 * (hsValue(q * 18.) - .5));
    float streak = smoothstep(.48, .86, hsValue(vec2(q.x * 1.35, y * .055)));
    // Downward pale mineral drips from each 3.6 m lift seam (liftFrac -> 1 is right below seam!) & pier cap
    float seamDrip = pow(liftFrac, 2.0) * smoothstep(.46, .82, hsValue(vec2(q.x * 1.8 + lift * 1.1, lift * .37)));
    float capPale = smoothstep(26., 56., y) * smoothstep(.42, .80, hsValue(vec2(q.x * 1.25 + 4.1, y * .022)));
    float paleDrip = clamp((seamDrip * .62 + capPale * .65) * isVert * step(5.0, y), 0., 1.);
    float baseStain = (1. - smoothstep(.4, 5.0, y)) * (.32 + .42 * hsValue(q * .9));
    float capDrip = smoothstep(46., 60., y) * streak * .24;
    outgoingLight *= tone * (1. + grit);
    outgoingLight *= 1. - .30 * hJoint - vFlute;
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.78, .77, .74), clamp(streak * .15 + capDrip, 0., .28));
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(1.18, 1.17, 1.12) + vec3(.042, .040, .034) * lum0, clamp(paleDrip * .52, 0., .38));
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.64, .62, .59), clamp(baseStain * .40, 0., .34));
  `;
  shade(m.concretePier, "back-pier-v4", backPierBody);

  shade(m.concreteDark, "concrete-dark-v3", `
    float seg = abs(fract(hkPos.x / 3.5 + .5) - .5) * 3.5;
    float fwx = max(fwidth(hkPos.x), 1e-4);
    float j = scLine(seg, .042, fwx);
    float tone = .90 + .16 * hsHash(vec2(floor(hkPos.x / 3.5), floor(hkPos.z / 8.) + 1.));
    float grime = smoothstep(.48, .88, hsValue(q * vec2(.42, .24)));
    float grit = near * (.16 * (hsHash(floor(q * 75.)) - .5) + .12 * (hsValue(q * 18.) - .5));
    outgoingLight *= tone * (1. - .26 * j) * (1. - .16 * grime) * (1. + grit);
  `);

  const concreteDeckBody = `
    float seg = abs(fract(hkPos.x / 3.5 + .5) - .5) * 3.5;
    float fwx = max(fwidth(hkPos.x), 1e-4);
    float j = scLine(seg, .045, fwx);
    float longJ = scLine(abs(fract(hkPos.z / 3.6 + .5) - .5) * 3.6, .030, max(fwidth(hkPos.z), 1e-4)) * .35;
    float tone = .90 + .16 * hsHash(vec2(floor(hkPos.x / 3.5), floor(hkPos.z / 4.0) + 7.));
    float drip = smoothstep(.50, .88, hsValue(vec2(hkPos.x * .9, hkPos.y * .35))) * step(abs(n.y), .65);
    float stain = smoothstep(.48, .86, hsValue(hkPos.xz * .14)) * .16;
    float grit = near * (.16 * (hsHash(floor(q * 75.)) - .5) + .12 * (hsValue(q * 20.) - .5));
    // Daylight ground-bounce fill on downward & sloped underside concrete soffits (prevents pitch-black side spans in 03.jpg & 04.jpg!)
    float underMask = smoothstep(.18, -.75, n.y);
    float webSide = smoothstep(.15, .75, abs(n.z)) * underMask;
    vec3 bounceFill = mix(vec3(.095, .092, .086), vec3(.135, .131, .123), webSide) * hkStrength;
    outgoingLight = (outgoingLight + bounceFill * underMask) * tone * (1. - .30 * j - .14 * longJ) * (1. - .16 * drip - stain) * (1. + grit);
  `;
  shade(m.concreteDeck, "concrete-deck-v4", concreteDeckBody);

  // ---- 4. Deep Slate Steel Blue-Grey Aerodynamic Box Girder & Flush Cross-Girders (Ref: 07.jpg #131a24!) ----
  const steelBoxShader = (sheenAmt, bounceLift) => `
    float fwx = max(fwidth(hkPos.x), 1e-4);
    float fwz = max(fwidth(hkPos.z), 1e-4);
    // Crisp 18.0 m prefabricated steel box segment weld seams + 4.5 m stiffeners + longitudinal panel lines
    float seg = abs(fract((hkPos.x + 9.) / 18.0 + .5) - .5) * 18.0;
    float sub = abs(fract(hkPos.x / 4.5 + .5) - .5) * 4.5;
    float longi = abs(fract(hkPos.z / 3.2 + .5) - .5) * 3.2;
    float jMain = scLine(seg, .052, fwx);
    float jSub = scLine(sub, .022, fwx) * .30;
    float jLong = scLine(longi, .024, fwz) * .28;
    float panel = .93 + .12 * hsHash(vec2(floor((hkPos.x + 9.) / 18.0), floor(hkPos.z / 4.)));
    float fineGrain = (hsValue(hkPos.xz * 2.4) - .5) * .07;
    // Realistic Rambler Channel water & open-sky upward indirect bounce so undersides read rich slate
    // blue-grey (~#1a2535) with crisp light/dark folding crease between flat soffit & sloped webs (07.jpg)!
    float downFace = smoothstep(.20, -.85, n.y);
    float slopedWeb = smoothstep(.18, .78, abs(n.z));
    vec3 r = reflect(hsRay(), n);
    float sky = smoothstep(-.20, .55, r.y);
    vec3 harbourBounce = mix(vec3(.011, .020, .033), vec3(.026, .042, .064), slopedWeb) * ${bounceLift.toFixed(2)} * hkStrength;
    outgoingLight = (outgoingLight + harbourBounce * downFace) * panel * (1. + fineGrain) * (1. - .30 * jMain - .12 * jSub - .10 * jLong);
    outgoingLight += vec3(.036, .052, .072) * sky * ${sheenAmt.toFixed(2)} * hkStrength;
  `;
  shade(m.steelDeck, "steel-deck-v4", steelBoxShader(0.45, 0.85));
  shade(m.steelSoffit, "steel-soffit-v4", steelBoxShader(0.24, 1.00));
  shade(m.steelCross, "steel-cross-v4", steelBoxShader(0.22, 1.00));

  // ---- 5. Coarse Warm-Olive Weathered 3-Lane Highway Asphalt (Ref: 06.jpg #8b8d83 & 15.jpg!) ----
  const asphaltBody = `
    vec2 p = hkPos.xz;
    float fwp = max(length(fwidth(p)) * .7, 1e-4);
    float nearRoad = 1. - smoothstep(.01, .11, fwp);
    float az = abs(p.y);
    // Warm olive-stone weathered asphalt base + macro resurfacing patches (real起伏 > 6 matching 06.jpg!)
    float broad = hsValue(p * vec2(.032, .14)) * .55 + hsValue(p * vec2(.18, .75)) * .45;
    float patchTone = hsValue(p * vec2(.014, .06) + vec2(7.3, 2.1));
    vec3 col = mix(vec3(.110, .115, .098), vec3(.205, .212, .184), broad);
    col *= mix(.84, 1.14, smoothstep(.28, .76, patchTone));
    // Coarse crushed-stone aggregate speckle + longitudinal micro-cracks
    col *= 1. + nearRoad * (.38 * (hsHash(floor(p * 115.)) - .5) + .28 * (hsValue(p * 32.) - .5));
    col *= 1. + .16 * (hsValue(p * 3.8) - .5);
    // Prominent dark dual rubberized wheel-track wear bands along all 3 lanes (06.jpg & 15.jpg!)
    float w1 = exp(-pow((az - 10.25) / .52, 2.)) + exp(-pow((az - 11.95) / .52, 2.));
    float w2 = exp(-pow((az - 14.55) / .52, 2.)) + exp(-pow((az - 16.25) / .52, 2.));
    float w3 = exp(-pow((az - 18.85) / .52, 2.)) + exp(-pow((az - 20.55) / .52, 2.));
    float wheel = clamp(w1 + w2 + w3, 0., 1.);
    float oil = exp(-pow((az - 11.10) / .46, 2.)) + exp(-pow((az - 15.40) / .46, 2.)) + exp(-pow((az - 19.70) / .46, 2.));
    col *= mix(1., .64, wheel * .82);
    col *= mix(1., 1.10, clamp(oil, 0., 1.) * .38);
    // Longitudinal paving joints & fine tar crack lines
    float pSeam = min(min(abs(az - 13.25), abs(az - 17.55)), abs(az - 21.85));
    col *= 1. - .38 * scLine(pSeam, .042, fwp);
    float crack = abs(hsValue(p * vec2(.45, .85) + hsValue(p * 2.2) * .25) - .5);
    col *= 1. - .38 * nearRoad * (1. - smoothstep(.003, .009 + fwp * .5, crack)) * smoothstep(.48, .70, hsValue(p * .18 + 14.));
    // Transverse metal comb-plate & deck-bay expansion joints
    float dExp = min(min(abs(abs(p.x) - 509.), abs(abs(p.x) - 558.75)), abs(abs(p.x) - 797.2));
    float expJoint = 1. - smoothstep(.38, .58 + fwp, dExp);
    float baySeam = scLine(abs(fract(p.x / 36.0 + .5) - .5) * 36.0, .065, fwp) * .35;
    col *= 1. - baySeam;
    col = mix(col, vec3(.14, .145, .14) * (.85 + .3 * hsValue(p * 8.)), expJoint * .88);
    outgoingLight = col * lum0;
  `;
  shade(m.asphalt, "highway-asphalt-v4", asphaltBody);

  // Granular weathered ground-level tarmac for Container Port Road South & Tsing Yi roads
  // (authentic crushed-stone grain + lane wheel tracks + organic patch mottling — ZERO crisp fake box outline in 03.jpg!)
  const groundRoadBody = `
    vec2 p = hkPos.xz;
    float fwp = max(length(fwidth(p)) * .7, 1e-4);
    float nearRoad = 1. - smoothstep(.01, .12, fwp);
    float broad = hsValue(p * vec2(.045, .16)) * .55 + hsValue(p * vec2(.24, .85)) * .45;
    vec3 col = mix(vec3(.092, .094, .088), vec3(.168, .170, .160), broad);
    col *= 1. + nearRoad * (.40 * (hsHash(floor(p * 120.)) - .5) + .30 * (hsValue(p * 34.) - .5));
    col *= 1. + .16 * (hsValue(p * 3.5) - .5);
    // Natural dual wheel tracks along Container Port Rd South (z = -28) & Tsing Yi Rd (z = +46 / -58)
    float dzE = abs(p.y + 28.0);
    float dzW = min(abs(p.y - 46.0), abs(p.y + 58.0));
    float dz = min(dzE, dzW);
    float trk = exp(-pow((dz - 2.2) / .55, 2.)) + exp(-pow((dz - 4.0) / .55, 2.)) + exp(-pow((dz - 5.8) / .55, 2.));
    col *= mix(1., .74, clamp(trk, 0., 1.) * .72);
    // Soft organic tyre/oil darkening & fine hairline tar cracks (NO sharp geometric rectangle!)
    float grime = smoothstep(.52, .88, hsValue(p * vec2(.12, .38) + 9.2));
    col *= 1. - .22 * grime;
    float crack = abs(hsValue(p * vec2(.55, .90) + hsValue(p * 2.5) * .28) - .5);
    col *= 1. - .32 * nearRoad * (1. - smoothstep(.003, .009 + fwp * .5, crack)) * smoothstep(.52, .74, hsValue(p * .22 + 5.));
    outgoingLight = col * lum0;
  `;
  const makeGroundRoadMat = (isFade = false, tag = "solid") => {
    const gm = mat("#4a4c49", 0.96);
    const body = isFade
      ? groundRoadBody + `\n      outgoingLight *= mix(0.24, 1.0, pow(smoothstep(0.0, 1.0, diffuseColor.a), 0.55));`
      : groundRoadBody;
    shade(gm, `ground-road-v4-${isFade ? "fade-" : ""}${tag}`, body);
    return gm;
  };

  const vergeBody = `
    float fwx = max(fwidth(hkPos.x), 1e-4);
    float j = scLine(abs(fract(hkPos.x / 6.0 + .5) - .5) * 6.0, .035, fwx);
    float dirt = smoothstep(.42, .85, hsValue(hkPos.xz * vec2(.4, 1.5)));
    outgoingLight *= (.88 + .18 * hsValue(hkPos.xz * .6)) * (1. - .35 * j) * (1. - .20 * dirt) * (1. + near * .14 * (hsHash(floor(q * 60.)) - .5));
  `;
  shade(m.verge, "verge-v2", vergeBody);

  // Seamless vertex-alpha fade materials for curving bridge approach extensions beyond +/-798 m!
  const fadeOpt = { vertexColors: true, transparent: true, depthWrite: false };
  const approachFade = {
    concreteDeck: mat("#a19b91", 0.95, fadeOpt),
    concretePier: mat("#a19b90", 0.95, fadeOpt),
    asphalt: mat("#62645a", 0.96, fadeOpt),
    verge: mat("#8c9092", 0.92, fadeOpt),
    rail: mat("#bcc4ca", 0.42, { metalness: 0.50, ...fadeOpt }),
    stripe: mat("#dfe1d8", 0.88, { ...fadeOpt, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
  };
  shade(approachFade.concreteDeck, "concrete-deck-fade-v4", concreteDeckBody);
  shade(approachFade.concretePier, "back-pier-fade-v4", backPierBody);
  shade(approachFade.asphalt, "highway-asphalt-fade-v4", asphaltBody);
  shade(approachFade.verge, "verge-fade-v4", vergeBody);
  hk.satin(approachFade.rail, 0.34);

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

  // Industrial container-yard concrete apron (12 m weathered bays, RTG tyre tracks, oil stains,
  // container-bay aisle stripes). Solid core is OPAQUE so site.mjs sees solid ground under piers/tanks,
  // while inland perimeter skirts use an identical shader passed into HK_PROPS.roadside().fade()!
  const quayBody = HOLD + `
      vec2 p = hkPos.xz;
      float fwp = max(length(fwidth(p)) * .7, 1e-4);
      // Heavy industrial port concrete slabs (12 m x 12 m weathered bays with crisp expansion joints)
      vec2 bay = floor(p / 12.0);
      float h = hsHash(bay + 3.1);
      vec2 jd = (.5 - abs(fract(p / 12.0) - .5)) * 12.0;
      float joint = scLine(min(jd.x, jd.y), .062, fwp) * .68;
      // Macro tyre wear, dark RTG crane wheel lanes & oil stains
      float inYard = step(p.y, -55.) * smoothstep(495., 540., abs(p.x));
      float rtgTrack = exp(-pow(abs(fract((p.y + 68.) / 18.0) - .5) * 8.5, 2.)) * inYard;
      float aisleLine = scLine(abs(fract((p.y + 68.) / 18.0) - .5) * 18.0 - 1.8, .18, fwp) * inYard;
      float oil = smoothstep(.46, .84, hsValue(p * .055)) * .55 + smoothstep(.54, .88, hsValue(p * .22)) * .45;
      float grit = (hsValue(p * 1.8) - .5) * .20 + near * .22 * (hsHash(floor(p * 48.)) - .5);
      outgoingLight *= (.80 + .28 * h) * (1. + grit) * (1. - .34 * joint);
      outgoingLight *= 1. - .34 * oil - .30 * rtgTrack;
      outgoingLight = mix(outgoingLight, vec3(.22, .20, .14) * lum0, aisleLine * .48);
  `;
  const makeQuayMat = (isFade = false, tag = "solid") => {
    const qm = mat("#585b5c", 0.95);
    const body = isFade
      ? quayBody + `\n      // Smooth C1 outer fade darkening (exact 1.0 match at boundary alpha=1 -> ZERO seam crease!)\n      outgoingLight *= mix(0.18, 1.0, pow(smoothstep(0.0, 1.0, diffuseColor.a), 0.55));`
      : quayBody;
    hk.shader(qm, `sc-quay-v5-${isFade ? "fade-" : ""}${tag}`, body, { ...street.uniforms(), scNight: night }, DECL);
    return qm;
  };

  // Detailed 512x256 corrugated shipping container CanvasTexture: deep trapezoidal ribs, heavy rails,
  // dark recessed corner castings, end-door center split & 4 vertical galvanized locking rods + handles,
  // abstract faded maritime stripe band (ZERO unverified text!) & rust/scuff weathering.
  const contMap = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#dfdfdf"; c.fillRect(0, 0, w, h);
    const ribs = 44;
    for (let i = 0; i < ribs; i++) {
      const x = (i / ribs) * w, rw = w / ribs;
      c.fillStyle = "#bdbdbd"; c.fillRect(x, 20, rw * 0.42, h - 40);
      c.fillStyle = "#f4f4f4"; c.fillRect(x + rw * 0.42, 20, rw * 0.30, h - 40);
      c.fillStyle = "#868686"; c.fillRect(x + rw * 0.72, 20, rw * 0.28, h - 40);
    }
    // Heavy structural top/bottom side rails + shadow grooves + corner posts
    c.fillStyle = "#9e9e9e";
    c.fillRect(0, 0, w, 20); c.fillRect(0, h - 22, w, 22);
    c.fillRect(0, 0, 20, h); c.fillRect(w - 20, 0, 20, h);
    c.fillStyle = "#484848";
    c.fillRect(0, 19, w, 4); c.fillRect(0, h - 24, w, 4);
    c.fillRect(19, 0, 3, h); c.fillRect(w - 22, 0, 3, h);
    // Dark recessed ISO corner castings with oval twist-lock apertures
    for (const [cx, cy] of [[0, 0], [w - 20, 0], [0, h - 22], [w - 20, h - 22]]) {
      c.fillStyle = "#565a5e"; c.fillRect(cx, cy, 20, 22);
      c.fillStyle = "#222528"; c.fillRect(cx + 4, cy + 6, 12, 9);
    }
    // Forklift pockets along bottom rail
    c.fillStyle = "#282a2c";
    c.fillRect(w * 0.36, h - 18, 22, 11); c.fillRect(w * 0.60, h - 18, 22, 11);
    // Crisp vertical galvanized steel end-door locking rods, hinges & handle cams
    c.fillStyle = "#62666a";
    for (const bx of [28, 39, w - 42, w - 31]) {
      c.fillRect(bx, 22, 4, h - 44);
      c.fillStyle = "#3a3d40";
      c.fillRect(bx - 1, 56, 6, 8); c.fillRect(bx - 1, h - 72, 6, 10);
      c.fillStyle = "#62666a";
    }
    // Subtle faded maritime stripe accent (abstract colour bar, NO text)
    c.fillStyle = "rgba(255,255,255,0.14)"; c.fillRect(72, 108, w - 144, 24);
    // Marine rust drips, dings & paint scuff streaks
    const rr = hk.rng(8808);
    for (let i = 0; i < 95; i++) {
      c.fillStyle = rr() > 0.42 ? "rgba(68,52,40,0.14)" : "rgba(255,255,255,0.07)";
      c.fillRect(rr() * w, rr() * h, 6 + rr() * 26, 4 + rr() * 18);
    }
  });
  contMap.wrapS = contMap.wrapT = T.RepeatWrapping;

  const makeContainerMat = (hex, tag) => {
    const cm = mat(hex, 0.72, { map: contMap, bumpMap: contMap, bumpScale: 0.11, metalness: 0.24 });
    shade(cm, "cont-v4-" + tag, `
      // World-space per-container tone variation, subtle top-to-bottom weathering & marine rust patches
      vec3 cell = floor(hkPos / vec3(12.6, 2.58, 2.6));
      float vTone = .76 + .38 * hsHash(cell.xz + cell.y * 7.3);
      float rust = smoothstep(.54, .88, hsValue(q * vec2(.9, 1.8) + cell.xz * 2.1));
      float topShade = abs(n.y) > .7 ? .82 : 1.0;
      float grime = (1. - smoothstep(0., 1.3, fract(hkPos.y / 2.59) * 2.59)) * .22;
      outgoingLight *= vTone * topShade * (1. - grime);
      outgoingLight = mix(outgoingLight, outgoingLight * vec3(1.18, .64, .40), rust * .42);
    `);
    return cm;
  };

  // Weathered off-white / warm industrial grey cylindrical petroleum storage tanks (Tsing Yi South, ref: 10.jpg!)
  // Soft non-glaring industrial coating with heavy rainwater soot/rust streaks dripping from roof eaves & weathered roof patina.
  const oilTankMat = mat("#b8b9b2", 0.78, { metalness: 0.16 });
  shade(oilTankMat, "oil-tank-v4", `
    float y = hkPos.y;
    float fwy = max(fwidth(y), 1e-4);
    vec2 cell = floor(hkPos.xz / 32.0);
    float tankTone = .82 + .24 * hsHash(cell + 4.3);
    // Horizontal welded steel tank course rings every 2.0 m + vertical weld seams
    float ring = scLine(abs(fract(y / 2.0 + .5) - .5) * 2.0, .038, fwy);
    float vSeam = scLine(abs(fract(q.x / 5.5 + .5) - .5) * 5.5, .024, fw) * .30;
    // Heavy coastal rainwater grime & rust runoff streaks from top eave (clearly seen on foreground tanks in 10.jpg!)
    float streakA = smoothstep(.36, .82, hsValue(vec2(q.x * .45 + cell.x, y * .065)));
    float streakB = smoothstep(.42, .86, hsValue(vec2(q.x * 1.35 + cell.y, y * .14)));
    float eaveRun = smoothstep(7.5, 16.5, y) * (.55 * streakA + .45 * streakB) * step(abs(n.y), .65);
    float rustRun = smoothstep(.58, .90, hsValue(vec2(q.x * .9 + 3.1, y * .09))) * step(abs(n.y), .65);
    float roofGrime = step(.65, abs(n.y)) * (.24 + .26 * hsValue(hkPos.xz * .14));
    float baseBand = (1. - smoothstep(.4, 3.6, y - 2.35)) * .28;
    outgoingLight *= tankTone * (1. - .28 * ring - vSeam);
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.52, .53, .50), clamp(eaveRun * .58 + roofGrime + baseBand, 0., .56));
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.88, .66, .52), rustRun * .34);
  `);
  // Weathered darker grey industrial oil tank variant (matches the dark-roofed crude storage tank in 10.jpg!)
  const oilTankDarkMat = mat("#92948e", 0.82, { metalness: 0.18 });
  shade(oilTankDarkMat, "oil-tank-dark-v4", `
    float y = hkPos.y;
    float fwy = max(fwidth(y), 1e-4);
    float ring = scLine(abs(fract(y / 2.0 + .5) - .5) * 2.0, .040, fwy);
    float streak = smoothstep(.32, .80, hsValue(vec2(q.x * .65, y * .07))) * step(abs(n.y), .65);
    float roofDark = step(.65, abs(n.y)) * .52;
    outgoingLight *= (.90 + .14 * hsValue(q * .25)) * (1. - .30 * ring);
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.36, .37, .35), clamp(streak * .62 + roofDark, 0., .65));
  `);

  // Worn thermoplastic highway road paint
  const stripeMat = mat("#dfe1d8", 0.88, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  shade(stripeMat, "road-stripe-v2", `
    float wear = smoothstep(.60, .88, hsValue(hkPos.xz * vec2(1.4, 3.2)));
    outgoingLight *= .90 + .12 * hsValue(hkPos.xz * .6);
    outgoingLight = mix(outgoingLight, vec3(.14, .14, .14) * lum0, wear * .42);
  `);

  // Heavy weathered precast concrete & coastal granite armour-block seawall riprap (ref: 16.jpg)
  const riprapMat = mat("#6e6c66", 0.96);
  shade(riprapMat, "riprap-v4", `
    vec3 blk = floor(hkPos / 2.6);
    float bTone = .76 + .42 * hsHash(blk.xz + blk.y * 5.7);
    vec3 bHue = mix(vec3(.96, .95, .93), vec3(1.06, 1.01, .92), hsHash(blk.xz * 1.7 + 3.1));
    float grain = .84 + .32 * hsValue(q * 1.6) + near * (.30 * (hsHash(floor(q * 48.)) - .5) + .22 * (hsValue(q * 14.) - .5));
    float moss = smoothstep(.52, .86, hsValue(q * 2.2 + 4.1)) * (1. - smoothstep(.4, 1.85, hkPos.y));
    float wet = (1. - smoothstep(.18, 1.38, hkPos.y)) * .46;
    outgoingLight *= bTone * bHue * grain * (1. - wet);
    outgoingLight = mix(outgoingLight, outgoingLight * vec3(.62, .72, .54), moss * .40);
  `);

  // Natural muted Hong Kong coastal scrub / industrial roadside verge (NOT neon park lawn!)
  const grassMat = mat("#3b4333", 0.96);
  shade(grassMat, "scrub-verge-v3", `
    vec2 p = hkPos.xz;
    float g1 = hsValue(p * .14), g2 = hsValue(p * .78), g3 = hsValue(p * 3.4);
    vec3 scrub = mix(vec3(.70, .74, .62), vec3(.96, .92, .74), g1);
    // Industrial gravelly soil & dry coastal weed patches
    scrub = mix(scrub, vec3(.66, .62, .54), smoothstep(.48, .82, g2) * .62);
    outgoingLight *= scrub * (.80 + .34 * g3);
  `);

  const craneBlue = mat("#23394d", 0.50, { metalness: 0.48 });
  const craneRed = mat("#8a2f34", 0.54, { metalness: 0.38 });
  const rtgRed = mat("#a64028", 0.62, { metalness: 0.32 });
  const controlWhite = mat("#b6bab4", 0.86);
  shade(craneBlue, "crane-blue-v2", `outgoingLight *= .86 + .24 * hsValue(q * .45) + near * .10 * (hsValue(q * 12.) - .5);`);
  shade(craneRed, "crane-red-v2", `outgoingLight *= .86 + .24 * hsValue(q * .45) + near * .10 * (hsValue(q * 12.) - .5);`);
  shade(rtgRed, "rtg-red-v4", `
    float grime = smoothstep(.45, .86, hsValue(q * vec2(.8, 1.4)));
    float seam = scLine(abs(fract(hkPos.y / 2.2 + .5) - .5) * 2.2, .025, max(fwidth(hkPos.y), 1e-4)) * .30;
    outgoingLight *= (.84 + .24 * hsValue(q * .65)) * (1. - .22 * grime - seam) * (1. + near * .12 * (hsValue(q * 18.) - .5));
  `);
  shade(controlWhite, "control-white-v4", `
    float panel = scLine(abs(fract(q.x / 1.4 + .5) - .5) * 1.4, .022, fw) * .24;
    float run = smoothstep(.46, .86, hsValue(vec2(q.x * 2.0, hkPos.y * .15)));
    outgoingLight *= (.88 + .16 * hsValue(q * .55)) * (1. - .24 * run - panel);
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
    oilTankDarkMat,
    craneBlue,
    craneRed,
    rtgRed,
    controlWhite,
    controlGlass,
    makeQuayMat,
    makeGroundRoadMat,
    approachFade,
    containers: [
      makeContainerMat("#234d3a", "green"),
      makeContainerMat("#86342b", "red"),
      makeContainerMat("#234466", "navy"),
      makeContainerMat("#b8b6ad", "white"),
      makeContainerMat("#465d6e", "slate"),
      makeContainerMat("#9c6530", "ochre"),
      makeContainerMat("#5e3c36", "brown"),
      makeContainerMat("#5b7485", "maersk"),
      makeContainerMat("#2c5b63", "teal")
    ]
  };
};
