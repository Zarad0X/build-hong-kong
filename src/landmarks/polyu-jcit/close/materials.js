// Close-tier TRUE TRIPLANAR world-space architectural shaders & calibrated materials for PolyU JCIT.
// Round 2 overhaul addressing all material, glazing, masonry, metal, turf & map-edge findings:
//   - TRUE TRIPLANAR concrete shader (ZERO dot(p, t) concentric wave stretching on curved SW ramp & 40-deg keel!)
//     with heavy rain-streak runoff, algae weathering, formwork seams & recessed tie-rod holes (05.jpg, 16.jpg)
//   - Satin metallic painted aluminum with DIAGONAL DIAMOND panel joints on BOTH North/East hull & South wing
//     (09.jpg, 16.jpg, 06.jpg) + crisp rectangular soffit panels (05.jpg, 13.jpg) & flowing roof seams (12.jpg)
//   - Natural soft sky/campus reflection glass (ZERO black skyscraper silhouettes!) with dense world-space
//     vertical & raked (~14-deg) structural mullions (1.35m spacing, 06.jpg, 09.jpg, 15.jpg, 16.jpg)
//   - Crystal-clear 1/F lobby & d-cafe glass, deep slate West cleft glass (11.jpg), fine smooth natural lawn (13.jpg)
//   - Velvety dark-map-blended edge feathering with zero bright hard-cut perimeter (map-close.png, map-top.png).
window.buildPolyuJcitMaterials = function(ctx) {
  const { T, hk, atlas, mats: baseMats } = ctx;
  const street = window.HK_PROPS.street({
    hk,
    detail: atlas ? "mapExterior" : "viewer",
    ground: `
      if (g.y > 18. && g.y < 54. && g.x > -24. && g.x < 22.) c = mix(c, vec3(.22,.23,.24), .55);
      if (g.y < -20.) c = mix(c, vec3(.06,.10,.05), .70);
    `,
  });
  const night = { value: 0 };

  const DECL = street.STREET + `
    uniform float jcNight;
    vec3 jcNormal(vec3 v){ return normalize((hkLocal * vec4(v, 0.)).xyz); }
    #define jcN jcNormal(inverseTransformDirection(normal, viewMatrix))
    // True triplanar blend weights — ZERO distortion on curved walls at any distance from origin!
    vec3 jcTriW(vec3 n){
      vec3 w = pow(abs(n) + 1e-4, vec3(5.0));
      return w / (w.x + w.y + w.z);
    }
    float jcFine3(vec3 p){ return max(length(fwidth(p)), 1e-4); }

    // Natural soft sky / cloud / subtle campus-horizon reflection (ZERO harsh black skyscraper silhouettes!)
    // Calibrated to Hong Kong daytime clear sky blue for curtain-wall glazing (11.jpg, 04.jpg, 16.jpg!)
    vec3 jcSoftSky(vec3 r, float blur){
      float y = r.y;
      vec3 zenith = vec3(.28, .50, .74);
      vec3 horizon = vec3(.76, .85, .92);
      vec3 sky = mix(horizon, zenith, smoothstep(0.0, .82, max(y, 0.0)));
      // Soft hazy cloud streaks
      vec2 cu = r.xz / (.32 + max(y, 0.05));
      float cloud = smoothstep(.36, .78, hsValue(cu * 1.15 + 3.2) * .65 + hsValue(cu * 2.6 + 8.1) * .35);
      sky = mix(sky, vec3(.95, .97, .98), cloud * .46 * smoothstep(.02, .45, y));
      // Subtle muted warm red-brick & campus foliage bounce near & below horizon (PolyU campus context!)
      vec3 campus = mix(vec3(.26, .23, .21), vec3(.17, .23, .16), hsValue(r.xz * 2.2 + 5.0));
      vec3 ground = vec3(.22, .22, .22);
      vec3 low = mix(ground, campus, smoothstep((-0.35), .02, y));
      return mix(low, sky, smoothstep((-0.08) - blur * .4, .12 + blur * .6, y));
    }

    // Tightly sculpted, velvety soft site perimeter mask (Fix #1 — ZERO floating props AND ZERO glowing halo or hard corners!):
    // 1.0 solidly under every building wall, stair foot, red-brick planter, covered walkway column, bin & tree,
    // then melts smoothly outward into the dark basemap along a generous soft gradient!
    float jcEdge(vec3 p){
      float xMin0 = ${atlas ? "-64.0" : "-82.0"}, xMin1 = ${atlas ? "-45.0" : "-54.0"};
      float xMax0 = ${atlas ? "40.0"  : "52.0"},  xMax1 = ${atlas ? "60.0"  : "80.0"};
      float zMin0 = ${atlas ? "-46.0" : "-60.0"}, zMin1 = ${atlas ? "-34.0" : "-38.0"};
      float zMax0 = ${atlas ? "68.0"  : "80.0"},  zMax1 = ${atlas ? "84.0"  : "106.0"};
      float wCut = smoothstep(xMin0, xMin1, p.x);
      float eCut = 1.0 - smoothstep(xMax0, xMax1, p.x);
      float nCut = smoothstep(zMin0, zMin1, p.z);
      float sCut = 1.0 - smoothstep(zMax0, zMax1, p.z);
      vec2 q = (p.xz - vec2(-2.0, 17.0)) / vec2(${atlas ? "62.0, 65.0" : "82.0, 86.0"});
      float ell = 1.0 - smoothstep(0.78, 1.05, length(q));
      return pow(clamp(wCut * eCut * nCut * sCut * ell, 0.0, 1.0), 1.35);
    }
  `;

  const HOLD = `
    float lum0 = dot(outgoingLight, vec3(.30, .55, .15)) / max(dot(diffuseColor.rgb, vec3(.30, .55, .15)), .01);
    outgoingLight = mix(outgoingLight, diffuseColor.rgb * lum0, .70);
  `;
  // Smooth blend toward exact dark map tone across the entire outer fade zone (zero glowing grey disc on map-top.png!)
  const DUSK_EDGE = atlas
    ? `outgoingLight = mix(outgoingLight, vec3(.014, .032, .041), (1.0 - smoothstep(0.18, 0.98, jcEdge(hkPos))) * 0.99);`
    : "";

  const shade = (mat, key, body, extra = "") => {
    hk.shader(mat, "jc2-" + key, body, { ...street.uniforms(), jcNight: night }, DECL + extra);
    return mat;
  };
  const std = (color, roughness = 0.78, metalness = 0.04, extra = {}) =>
    new T.MeshStandardMaterial({ color, roughness, metalness, ...extra });

  // =========================================================================
  // 1. TRUE TRIPLANAR BOARD-FORMED ARCHITECTURAL CONCRETE (05.jpg, 16.jpg, 08.jpg!)
  // ZERO curved-wall UV distortion; heavy authentic HK rain streaks, dark weathering blotches,
  // crisp 1.22m x 2.44m shuttering panel seams & circular recessed tie-rod holes!
  // =========================================================================
  const CONC_FN = `
    vec4 jcConc2D(vec2 q, float fw, float isTop){
      vec2 sz = mix(vec2(1.22, 2.44), vec2(1.15, 1.15), isTop);
      vec2 g = q / sz;
      vec2 id = floor(g);
      vec2 d = min(fract(g), 1.0 - fract(g)) * sz;
      float joint = (1.0 - smoothstep(.003, .011 + fw * .8, min(d.x, d.y))) * min(1.0, .022 / fw + .14);
      float pVar = (hsHash(id + 17.0) - .5) * .16;
      // Two recessed circular tie-rod cones per formwork panel (05.jpg!)
      vec2 th = (fract(g * vec2(2.0, 2.0)) - .5) * (sz * .5);
      float tie = (1.0 - smoothstep(.018, .032 + fw, length(th))) * min(1.0, .045 / fw) * (1.0 - isTop);
      // Heavy realistic HK rainwater vertical streaks & mineral runoff
      float c1 = hsValue(vec2(q.x * 3.8, 2.1));
      float c2 = hsValue(vec2(q.x * 1.3, 6.7));
      float c3 = hsValue(vec2(q.x * 11.5, q.y * .32));
      float streak = smoothstep(.34, .78, c1 * .48 + c2 * .26 + c3 * .34);
      float blotch = smoothstep(.38, .80, hsValue(q * vec2(.75, .48) + 4.3) * .60 + hsValue(q * 2.2 + 9.1) * .40);
      return vec4(joint, tie, streak, pVar * .7 + blotch * .5);
    }
  `;

  const keelConcreteMat = shade(std(0x88837c, 0.92, 0.02), "concrete-keel", `
    vec3 n = jcN;
    vec3 tw = jcTriW(n);
    float fw = jcFine3(hkPos), near = 1.0 - smoothstep(.003, .030, fw);
    float up = smoothstep(.62, .86, n.y);

    vec4 cx = jcConc2D(hkPos.zy, fw, 0.0);
    vec4 cz = jcConc2D(hkPos.xy, fw, 0.0);
    vec4 cy = jcConc2D(hkPos.xz, fw, 1.0);
    vec4 m = cx * tw.x + cz * tw.z + cy * tw.y;

    float joint = m.x, tie = m.y, streak = m.z;
    float blotch = clamp(m.w, 0.0, 1.0);
    float n1 = hsValue(hkPos.xz * .45 + hkPos.y * .18);
    float n2 = hsValue(hkPos.xz * 2.4 + hkPos.y * 1.6);
    float grit = hsValue(hkPos.xz * 28.0 + hkPos.y * 28.0) * .50 + hsValue(hkPos.xy * 78.0 + hkPos.z * 78.0) * .50;

    // Extra heavy brownish-grey rain weathering & algae staining on South entrance cheek wall (05.jpg!)
    float cheekZone = smoothstep(22.0, 44.0, hkPos.z) * smoothstep(8.5, 4.0, hkPos.y);
    float runWt = mix(.52, .90, cheekZone) * (1.0 - up * .52);

    vec3 tone = vec3(.96 + .18 * (n1 - .5) + .14 * (n2 - .5) + near * .26 * (grit - .5));
    tone = mix(tone, tone * vec3(.48, .44, .38), streak * runWt);
    tone = mix(tone, tone * vec3(.52, .48, .42), blotch * (.36 + .52 * cheekZone));
    // Rising damp & splashback within 1.5m of ground level
    tone *= 1.0 - .32 * exp(-max(hkPos.y, 0.0) * 1.25) * (.45 + .55 * streak);
    // Walkable horizontal concrete tops slightly darker brushed finish
    tone = mix(tone, tone * vec3(.80, .79, .78), up);
    // Crisp dark formwork seams & recessed circular tie holes
    tone *= 1.0 - .44 * joint - .56 * tie;
    ${HOLD}
    outgoingLight *= tone;
    if (jcNight > .5) outgoingLight += diffuseColor.rgb * .06;
  `, CONC_FN);

  // =========================================================================
  // 2. SATIN METALLIC WHITE ALUMINUM WITH DIAGONAL DIAMOND JOINTS (09.jpg, 16.jpg, 06.jpg, 13.jpg!)
  // - Lower boat hull (North/East) AND South sculptural wing: crisp DIAGONAL DIAMOND/PARALLELOGRAM grid!
  // - Flat cantilevered soffits (05.jpg entrance & 13.jpg sky terrace): clean rectangular aluminum ceiling grid!
  // - Slimmed roof shells & sky terrace parapets: flowing architectural aluminum seam grid (12.jpg, 13.jpg)!
  // =========================================================================
  const ALUM_FN = `
    vec2 jcDiamond2D(vec2 q, vec2 sz, float fw){
      // Sheared diagonal diamond/parallelogram panel seam grid (09.jpg, 16.jpg, 06.jpg!)
      vec2 pq = vec2(q.x + q.y * .68, q.y - q.x * .24);
      vec2 g = pq / sz;
      vec2 id = floor(g);
      vec2 d = min(fract(g), 1.0 - fract(g)) * sz;
      float j = (1.0 - smoothstep(.004, .014 + fw * .85, min(d.x, d.y))) * min(1.0, .028 / fw + .18);
      float v = (hsHash(id + 31.0) - .5) * .065;
      return vec2(j, v);
    }
    vec2 jcRect2D(vec2 q, vec2 sz, float fw){
      vec2 g = q / sz;
      vec2 id = floor(g);
      vec2 d = min(fract(g), 1.0 - fract(g)) * sz;
      float j = (1.0 - smoothstep(.004, .014 + fw * .85, min(d.x, d.y))) * min(1.0, .028 / fw + .16);
      float v = (hsHash(id + 53.0) - .5) * .055;
      return vec2(j, v);
    }
  `;

  const panelAlumMat = shade(std(0xf2f2ef, 0.26, 0.18), "panel-alum", `
    vec3 n = jcN, ray = hsRay();
    vec3 tw = jcTriW(n);
    float fw = jcFine3(hkPos);
    float up = smoothstep(.55, .85, n.y), down = smoothstep(.42, .82, -n.y);

    bool isHullOrWing = (hkPos.y < 21.5);
    bool isFlatSoffit = (down > .55);
    vec2 jv;
    if (isFlatSoffit) {
      // Crisp rectangular aluminum soffit ceiling grid (05.jpg entrance canopy & 13.jpg terrace ceiling!)
      jv = jcRect2D(hkPos.xz, vec2(2.2, 1.5), fw);
    } else if (isHullOrWing) {
      // Crisp diagonal diamond/parallelogram panel joints across North boat hull, East prow & South wing (09.jpg, 16.jpg, 06.jpg!)
      vec2 jx = jcDiamond2D(hkPos.zy, vec2(2.35, 1.12), fw);
      vec2 jz = jcDiamond2D(hkPos.xy, vec2(2.35, 1.12), fw);
      vec2 jy = jcDiamond2D(hkPos.xz, vec2(2.25, 1.25), fw);
      jv = jx * tw.x + jz * tw.z + jy * tw.y;
    } else {
      // Roof cowls & sky terrace canted parapets: flowing segmented architectural aluminum panels (12.jpg, 13.jpg!)
      vec2 jx = jcRect2D(vec2(hkPos.z + hkPos.y * .22, hkPos.y), vec2(2.4, 1.05), fw);
      vec2 jz = jcRect2D(vec2(hkPos.x + hkPos.y * .22, hkPos.y), vec2(2.4, 1.05), fw);
      vec2 jy = jcRect2D(vec2(hkPos.x * .86 + hkPos.z * .50, hkPos.z * .86 - hkPos.x * .50), vec2(3.0, 1.45), fw);
      jv = jx * tw.x + jz * tw.z + jy * tw.y;
    }

    float joint = jv.x, pVar = jv.y;
    // Subtle weathering & rain streaks along curved hull lower rims & valleys (06.jpg, 09.jpg)
    float s1 = hsValue(vec2((hkPos.x + hkPos.z) * 2.8, hkPos.y * .14 + 2.0));
    float s2 = hsValue(vec2((hkPos.x - hkPos.z) * 9.0, hkPos.y * .32));
    float rain = smoothstep(.50, .86, s1 * .65 + s2 * .35);
    float hullLow = smoothstep(18.5, 10.5, hkPos.y) * step(hkPos.y, 20.5);

    vec3 tone = vec3(1.01 + pVar * 1.45 + .05 * (hsValue(hkPos.xz * .35) - .5));
    tone = mix(tone, tone * vec3(.82, .81, .78), rain * (.14 + .20 * hullLow) * (1.0 - down));
    tone = mix(tone, tone * vec3(.90, .90, .89), up * (.16 + .16 * hsValue(hkPos.xz * .5)));
    tone *= 1.0 - .42 * joint;

    // True satin metallic sky/sun gradient reflection (neutralized so white aluminum stays luminous off-white — NEVER dull or blue!)
    vec3 mirRaw = jcSoftSky(reflect(ray, n), .20);
    vec3 mir = mix(vec3(dot(mirRaw, vec3(.30, .55, .15))), mirRaw, 0.22);
    float fres = pow(1.0 - abs(dot(n, ray)), 2.8);
    ${HOLD}
    outgoingLight *= tone;
    outgoingLight = mix(outgoingLight, mir * tone * 1.18, clamp((.16 + .24 * fres) * hkStrength * (1.0 - .75 * jcNight), 0.0, .42));
    // Smooth architectural soffit shading (05.jpg, 13.jpg — crisp smooth gradient, zero coarse-grid pixel blocks!)
    outgoingLight *= mix(vec3(1.0), vec3(.78, .77, .76), down);
    if (jcNight > .5) outgoingLight += diffuseColor.rgb * (.07 + .16 * down * smoothstep(32.0, 52.0, hkPos.z));
  `, ALUM_FN);

  // =========================================================================
  // 3. SATIN METALLIC WAVE-VARYING LOUVER RIBBONS (11.jpg, 09.jpg, 06.jpg, 08.jpg!)
  // =========================================================================
  const louverRibbonMat = shade(std(0xf2f3f1, 0.24, 0.18), "louver-ribbon", `
    vec3 n = jcN, ray = hsRay();
    float fw = jcFine3(hkPos);
    float down = smoothstep(.30, .82, -n.y), up = smoothstep(.50, .85, n.y);
    // Crisp segmented aluminum fascia panel joints every 2.6m along curve (11.jpg!)
    float seg = (hkPos.x * .82 + hkPos.z * .57) / 2.6;
    float dSeg = min(fract(seg), 1.0 - fract(seg)) * 2.6;
    float joint = (1.0 - smoothstep(.004, .013 + fw * .85, dSeg)) * min(1.0, .026 / fw + .16);
    float sVar = (hsHash(vec2(floor(seg), floor(hkPos.y * .32))) - .5) * .06;
    // Rain streaks along curved underside lip
    float drip = smoothstep(.46, .84, hsValue(vec2((hkPos.x + hkPos.z) * 4.5, hkPos.y * .4)) * .65 + hsValue(vec2((hkPos.x - hkPos.z) * 14.0, hkPos.y)) * .35);
    vec3 tone = vec3(.98 + sVar);
    tone = mix(tone, tone * vec3(.74, .75, .73), drip * (.12 + .26 * down));
    tone = mix(tone, tone * vec3(.86, .87, .86), up * (.22 + .18 * hsValue(hkPos.xz * .55)));
    tone *= 1.0 - .38 * joint;
    vec3 mirRaw = jcSoftSky(reflect(ray, n), .18);
    vec3 mir = mix(vec3(dot(mirRaw, vec3(.30, .55, .15))), mirRaw, 0.30);
    float fres = pow(1.0 - abs(dot(n, ray)), 2.8);
    ${HOLD}
    outgoingLight *= tone;
    outgoingLight = mix(outgoingLight, mir * tone * 1.15, clamp((.20 + .26 * fres) * hkStrength * (1.0 - .75 * jcNight), 0.0, .45));
    outgoingLight *= mix(vec3(1.0), vec3(.84, .85, .83), down);
    if (jcNight > .5) outgoingLight += diffuseColor.rgb * .08;
  `);

  // =========================================================================
  // 4. DARK PERFORATED METAL MAINTENANCE CATWALK GRILLES & STEEL STRUTS (11.jpg, 06.jpg, 08.jpg!)
  // =========================================================================
  const bracketMetalMat = shade(std(0x525a62, 0.40, 0.56), "bracket-metal", `
    vec3 n = jcN, ray = hsRay();
    vec2 q = hkPos.xz;
    float fw = jcFine3(hkPos);
    // Crisp dark perforated maintenance catwalk slat & cross-bar mesh on horizontal undersides (11.jpg!)
    float s1 = smoothstep(.18, .36, abs(fract((q.x * .82 + q.y * .57) / .13) - .5));
    float s2 = smoothstep(.16, .34, abs(fract((q.x * .57 - q.y * .82) / .26) - .5));
    float mesh = .52 + .48 * min(s1, s2);
    float grille = mix(1.0, mesh, smoothstep(.42, .80, abs(n.y)) * (1.0 - smoothstep(.015, .08, fw)));
    vec3 mir = jcSoftSky(reflect(ray, n), .20);
    outgoingLight = mix(outgoingLight * grille, mir * vec3(.48, .54, .60) * grille, .36 * hkStrength * (1.0 - .75 * jcNight));
  `);

  // =========================================================================
  // 5. NATURAL SKY-REFLECTIVE TRANSLUCENT GLAZING WITH DENSE WORLD-SPACE RAKED MULLIONS!
  // ZERO fake black skyscraper silhouettes! (09.jpg, 06.jpg, 07.jpg, 11.jpg, 15.jpg, 16.jpg!)
  // =========================================================================
  const MULLION_BODY = `
    vec3 n = jcN, ray = hsRay();
    vec3 tw = jcTriW(n);
    float fw = jcFine3(hkPos);
    // Dense raked (~14 deg) + vertical structural curtain-wall mullions spaced every 1.35m (06.jpg, 09.jpg, 16.jpg!)
    float rake = hkPos.y * 0.24;
    float uZ = (hkPos.x + rake) / 1.35;
    float uX = (hkPos.z + rake) / 1.35;
    float dMZ = min(fract(uZ), 1.0 - fract(uZ)) * 1.35;
    float dMX = min(fract(uX), 1.0 - fract(uX)) * 1.35;
    float mZ = 1.0 - smoothstep(.024, .048 + fw * .8, dMZ);
    float mX = 1.0 - smoothstep(.024, .048 + fw * .8, dMX);
    float mullV = clamp(mZ * tw.z + mX * tw.x, 0.0, 1.0) * min(1.0, .09 / fw + .22);
    // Horizontal floor transoms (4.05m) & crisp mid-pane transoms (2.02m)
    float dH1 = min(fract((hkPos.y - 18.0) / 4.05), 1.0 - fract((hkPos.y - 18.0) / 4.05)) * 4.05;
    float dH2 = min(fract((hkPos.y - 18.0) / 2.025), 1.0 - fract((hkPos.y - 18.0) / 2.025)) * 2.025;
    float mullH = clamp((1.0 - smoothstep(.03, .06 + fw, dH1)) + .65 * (1.0 - smoothstep(.018, .038 + fw, dH2)), 0.0, 1.0) * min(1.0, .08 / fw + .18);
    float mull = max(mullV, mullH);

    // Crisp natural HK daytime blue-sky & cloud reflection (ZERO black skyscrapers! Calibrated to 11.jpg, 04.jpg, 16.jpg!)
    vec3 reflDir = reflect(ray, n);
    vec3 mir = jcSoftSky(reflDir, .18);
    float fres = pow(1.0 - abs(dot(n, ray)), 2.1);
    float skyUp = smoothstep(-0.05, 0.50, reflDir.y);
    float refl = clamp((.26 + .48 * fres + .22 * skyUp) * hkStrength * (1.0 - .84 * jcNight), 0.0, .78);
    vec3 glassCol = mix(outgoingLight * vec3(.86, .98, 1.08), mir * vec3(.94, 1.08, 1.22), refl);
    // Dark anodized charcoal-grey structural mullions are opaque and non-mirror!
    vec3 mullCol = vec3(.14, .17, .20) * (1.0 + .28 * max(0.0, n.y)) + mir * vec3(.06, .08, .09) * hkStrength * (1.0 - .8 * jcNight);
    outgoingLight = mix(glassCol, mullCol, mull);
    diffuseColor.a = mix(diffuseColor.a, 0.96, mull);
  `;

  shade(baseMats.curtainGlassMat, "curtain-glass", MULLION_BODY);
  shade(baseMats.cleftGlassMat, "cleft-glass", MULLION_BODY);

  // Enhance crown mechanical louvers, roof deck, chillers, turf & dark plinth (zero flat surfaces!)
  shade(baseMats.crownSlotMat, "crown-slot", `
    vec3 n = jcN, ray = hsRay();
    vec3 tw = jcTriW(n);
    float fw = jcFine3(hkPos);
    float blade = .62 + .38 * smoothstep(.18, .44, abs(fract(hkPos.y / .16) - .5));
    float dM = (min(fract(hkPos.x / 2.4), 1.0 - fract(hkPos.x / 2.4)) * tw.z + min(fract(hkPos.z / 2.4), 1.0 - fract(hkPos.z / 2.4)) * tw.x) * 2.4;
    float mull = 1.0 - .32 * (1.0 - smoothstep(.01, .025 + fw, dM));
    vec3 mir = jcSoftSky(reflect(ray, n), .24);
    outgoingLight = outgoingLight * blade * mull + mir * vec3(.11, .12, .13) * hkStrength * (1.0 - .8 * jcNight);
  `);

  shade(baseMats.roofDeckMat, "roof-deck", `
    vec2 q = hkPos.xz; float fw = jcFine3(hkPos);
    vec2 g = q / 3.0; vec2 d = min(fract(g), 1.0 - fract(g)) * 3.0;
    float j = (1.0 - smoothstep(.008, .02 + fw, min(d.x, d.y))) * min(1.0, .03 / fw + .1);
    float m = .84 + .22 * hsValue(q * .35) + .10 * (hsValue(q * 2.4) - .5);
    outgoingLight *= m * (1.0 - .36 * j);
  `);

  shade(baseMats.plantUnitMat, "plant-unit", `
    float slat = .78 + .22 * smoothstep(.30, .48, abs(fract(hkPos.y / .14) - .5));
    float p = .90 + .14 * hsValue(hkPos.xz * .8);
    outgoingLight *= slat * p;
  `);

  shade(baseMats.ductHoodMat, "duct-hood", `
    float p = .88 + .18 * hsValue(hkPos.xz * .9);
    outgoingLight *= p;
  `);

  // Fine smooth natural mown sky-terrace turf (13.jpg — ZERO pixelated green blocks!)
  shade(baseMats.turfMat, "turf-lawn", `
    vec2 q = hkPos.xz;
    float a = hsValue(q * .45), b = hsValue(q * 2.2 + 4.0), c = hsValue(q * 9.5 + 1.3), f = hsValue(q * 36.0 + 7.2);
    float mow = .96 + .04 * sin((q.x * .52 + q.y * .85) * 3.8);
    vec3 col = mix(vec3(.66, .78, .48), vec3(.98, 1.02, .64), a * .45 + b * .35 + c * .20) * (.86 + .24 * f) * mow;
    outgoingLight *= col;
  `);

  shade(baseMats.darkPlinthMat, "dark-plinth", `
    vec3 n = jcN, ray = hsRay();
    vec3 tw = jcTriW(n);
    float fw = jcFine3(hkPos);
    vec2 q = hkPos.xy * tw.z + hkPos.zy * tw.x + hkPos.xz * tw.y;
    vec2 g = q / vec2(1.8, 1.1); vec2 d = min(fract(g), 1.0 - fract(g)) * vec2(1.8, 1.1);
    float j = (1.0 - smoothstep(.004, .012 + fw, min(d.x, d.y))) * min(1.0, .022 / fw + .12);
    float v = .88 + .16 * hsValue(q * .8) + .06 * (hsHash(floor(g)) - .5);
    vec3 mir = jcSoftSky(reflect(ray, n), .25);
    outgoingLight = outgoingLight * v * (1.0 - .35 * j) + mir * vec3(.06, .07, .08) * hkStrength * (1.0 - .8 * jcNight);
  `);

  // =========================================================================
  // 6. CONTINUOUS CAMPUS GROUND (TERRACOTTA RED-BRICK CAMPUS PAVING + STONE INLAY BANDS +
  //    FLAMED GRANITE PROMENADE + ASPHALT STREETS) & SMOOTH OUTWARD FEATHERING (Fix #1 — 08.jpg!)
  // =========================================================================
  const PAVING_BODY = `
    vec2 q = hkPos.xz;
    float fw = jcFine3(hkPos), near = 1.0 - smoothstep(.003, .018, fw);
    vec2 sz = vec2(.90, .45), g = q / sz;
    g.x += mod(floor(g.y), 2.0) * .5;
    vec2 id = floor(g), r = min(fract(g), 1.0 - fract(g)) * sz;
    float h = hsHash(id);
    float zone = smoothstep(.35, .75, hsValue(q * .14 + 2.0));
    vec3 c = mix(vec3(.25, .26, .27), vec3(.34, .35, .345), h * .65 + zone * .35);
    c *= .84 + .26 * hsValue(q * .42 + 6.0);
    vec2 bay = min(fract(q / 4.5), 1.0 - fract(q / 4.5)) * 4.5;
    float bayJ = (1.0 - smoothstep(.008, .018 + fw, min(bay.x, bay.y))) * min(1.0, .03 / fw + .12);
    float tileJ = (1.0 - smoothstep(.003, .008 + fw, min(r.x, r.y))) * min(1.0, .014 / fw + .08);
    c *= 1.0 - .38 * tileJ - .36 * bayJ;
    c *= 1.0 + near * .15 * (hsValue(q * 65.0) - .5);
    c *= 1.0 - .22 * smoothstep(.56, .84, hsValue(q * 1.1 + 11.0) * .6 + hsValue(q * 3.8) * .4);
    float light = dot(outgoingLight, vec3(.333)) / max(dot(diffuseColor.rgb, vec3(.333)), .01);
    outgoingLight = c * light * .90;
    if (jcNight > .5) outgoingLight += c * .16;
  `;

  // Continuous PolyU Ground Surface Shader: seamlessly blends
  // (a) South/SW PolyU terracotta red-brick campus paving with cream-grey stone architectural grid bands (08.jpg, 10.jpg!)
  // (b) Flamed dark-grey granite around South & SE stairs, glass pavilion & East prow
  // (c) Dark aggregate asphalt on Yuk Choi Rd (SE) & Chatham Rd South (North)
  // (d) Dark earth/moss along the North embankment
  const CAMPUS_GROUND_BODY = `
    vec2 q = hkPos.xz;
    float fw = jcFine3(hkPos), near = 1.0 - smoothstep(.003, .018, fw);

    // 1. Flamed dark-grey granite paving (core plaza & SE steps approach)
    vec2 sz = vec2(.90, .45), g = q / sz;
    g.x += mod(floor(g.y), 2.0) * .5;
    vec2 id = floor(g), r = min(fract(g), 1.0 - fract(g)) * sz;
    float h = hsHash(id);
    float zone = smoothstep(.35, .75, hsValue(q * .14 + 2.0));
    vec3 gran = mix(vec3(.24, .25, .26), vec3(.33, .34, .335), h * .65 + zone * .35);
    gran *= .86 + .24 * hsValue(q * .42 + 6.0);
    vec2 bay = min(fract(q / 4.5), 1.0 - fract(q / 4.5)) * 4.5;
    float bayJ = (1.0 - smoothstep(.008, .018 + fw, min(bay.x, bay.y))) * min(1.0, .03 / fw + .12);
    float tileJ = (1.0 - smoothstep(.003, .008 + fw, min(r.x, r.y))) * min(1.0, .014 / fw + .08);
    gran *= 1.0 - .36 * tileJ - .34 * bayJ;
    gran *= 1.0 + near * .14 * (hsValue(q * 65.0) - .5);

    // 2. PolyU South/SW Terracotta Red-Brick Campus Paving + Cream Stone Inlay Bays (08.jpg, 10.jpg!)
    // Rotated gently to match the campus pedestrian grid in 08.jpg
    vec2 rq = vec2(q.x * .97 - q.y * .24, q.x * .24 + q.y * .97);
    vec2 bsz = vec2(.24, .12), bg = rq / bsz;
    bg.x += mod(floor(bg.y), 2.0) * .5;
    vec2 bid = floor(bg), br = min(fract(bg), 1.0 - fract(bg)) * bsz;
    float bh = hsHash(bid + 41.0);
    float bJoint = (1.0 - smoothstep(.002, .006 + fw * .8, min(br.x, br.y))) * min(1.0, .014 / fw + .08);
    vec3 redBrick = mix(vec3(.31, .170, .175), vec3(.42, .240, .242), bh * .65 + hsValue(q * .32) * .35);
    redBrick *= .88 + .22 * hsValue(q * .75 + 3.0);
    redBrick *= 1.0 - .32 * bJoint;
    // Subtle architectural grey-beige stone inlay slabs with warm red-brick walkway framing (08.jpg foreground — NO loud checkerboard!)
    vec2 sq = fract((rq + vec2(3.2, 2.0)) / 12.5);
    float inStonePad = smoothstep(.14, .165, sq.x) * (1.0 - smoothstep(.835, .86, sq.x))
      * smoothstep(.14, .165, sq.y) * (1.0 - smoothstep(.835, .86, sq.y));
    float stonePadMask = inStonePad * smoothstep(66.5, 70.5, q.y) * (1.0 - smoothstep(10.0, 18.0, q.x));
    vec3 warmStone = mix(vec3(.31, .29, .27), vec3(.38, .36, .33), hsValue(q * .45)) * (1.0 - .24 * tileJ);
    vec3 campusRed = mix(redBrick, warmStone, stonePadMask * .58);
    // Subtle rainwater sheen & dark footfall wear across campus brick plaza
    campusRed *= 1.0 - .18 * smoothstep(.52, .84, hsValue(q * .85 + 9.0) * .65 + hsValue(q * 3.1) * .35);

    // Zone mask for PolyU terracotta red-brick campus paving (South/SW campus forecourt — 08.jpg, 10.jpg!)
    float swZone = max(
      smoothstep(49.0, 53.0, q.y) * (1.0 - smoothstep(13.0, 19.0, q.x)),
      smoothstep(24.0, 30.0, q.y) * (1.0 - smoothstep((-6.0), 0.0, q.x))
    );
    vec3 c = mix(gran, campusRed, clamp(swZone, 0.0, 1.0));

    // 3. Dark aggregate asphalt on Yuk Choi Rd (SE) & Chatham Rd South (North)
    float n1 = hsValue(q * .35), n2 = hsValue(q * 1.9 + 5.0);
    vec3 asph = vec3(.125, .130, .135) * (.82 + .28 * n1 + .12 * (n2 - .5));
    asph *= 1.0 + near * .16 * (hsValue(q * 55.0) - .5);
    float seRoadMask = smoothstep(31.5, 34.5, q.x + q.y * .28) * smoothstep((-22.0), (-15.0), q.y);
    float nRoadMask = 1.0 - smoothstep((-32.2), (-30.8), q.y);
    c = mix(c, asph, clamp(max(seRoadMask, nRoadMask), 0.0, 1.0));

    // 4. Dark mossy earth directly under North Chatham Rd planted slope (z in -30.5..-22.5)
    float nEmb = smoothstep((-31.2), (-29.8), q.y) * (1.0 - smoothstep((-23.2), (-21.0), q.y))
      * smoothstep((-35.0), (-31.0), q.x) * (1.0 - smoothstep(38.0, 42.0, q.x));
    vec3 mossSoil = mix(vec3(.11, .14, .08), vec3(.16, .22, .11), hsValue(q * .55));
    c = mix(c, mossSoil, nEmb * .85);

    float light = dot(outgoingLight, vec3(.333)) / max(dot(diffuseColor.rgb, vec3(.333)), .01);
    outgoingLight = c * light * ${atlas ? ".76" : ".92"};
    if (jcNight > .5) outgoingLight += c * .16;
  `;

  const pavingMat = shade(std(0x888d90, 0.86, 0.02), "paving-core", PAVING_BODY);
  const campusGroundSolidMat = shade(std(0x888d90, 0.86, 0.02), "campus-ground-solid", CAMPUS_GROUND_BODY);

  // PolyU authentic coursed terracotta red-brick masonry shader for campus planters (08.jpg, 10.jpg!)
  const redBrickWallMat = shade(std(0x8a463a, 0.86, 0.02), "red-brick-wall", `
    vec3 n = jcN;
    vec3 tw = jcTriW(n);
    float fw = jcFine3(hkPos), near = 1.0 - smoothstep(.003, .016, fw);
    vec2 q = hkPos.xy * tw.z + hkPos.zy * tw.x + hkPos.xz * tw.y;
    vec2 bsz = vec2(.22, .072);
    vec2 bg = q / bsz;
    bg.x += mod(floor(bg.y), 2.0) * .5;
    vec2 bid = floor(bg), br = min(fract(bg), 1.0 - fract(bg)) * bsz;
    float h = hsHash(bid + 71.0);
    float mort = (1.0 - smoothstep(.003, .009 + fw * .8, min(br.x, br.y))) * min(1.0, .02 / fw + .12);
    vec3 brick = mix(vec3(.44, .19, .14), vec3(.62, .30, .22), h * .7 + hsValue(q * 1.4) * .3);
    brick *= .90 + .16 * (hsValue(q * 18.0) - .5) * near;
    vec3 mortarCol = vec3(.34, .30, .27);
    vec3 col = mix(brick, mortarCol, mort * .72);
    // Subtle dark splashback near ground
    col *= 1.0 - .26 * exp(-max(hkPos.y, 0.0) * 3.8);
    float light = dot(outgoingLight, vec3(.333)) / max(dot(diffuseColor.rgb, vec3(.333)), .01);
    outgoingLight = col * light * 1.05;
    if (jcNight > .5) outgoingLight += col * .14;
  `);

  // Pale granite terrace walkway for 13.jpg sky lawn terrace (bright warm-pale flamed stone!)
  const terracePavingMat = shade(std(0xbec0bc, 0.80, 0.02), "terrace-paving", `
    vec2 q = hkPos.xz;
    float fw = jcFine3(hkPos), near = 1.0 - smoothstep(.003, .018, fw);
    vec2 sz = vec2(1.20, 0.60), g = q / sz;
    vec2 id = floor(g), r = min(fract(g), 1.0 - fract(g)) * sz;
    float j = (1.0 - smoothstep(.003, .009 + fw, min(r.x, r.y))) * min(1.0, .018 / fw + .10);
    vec3 tone = vec3(.94 + .08 * (hsHash(id) - .5) + .06 * (hsValue(q * .8) - .5) + near * .10 * (hsValue(q * 50.0) - .5));
    tone *= 1.0 - .28 * j;
    ${HOLD}
    outgoingLight *= tone;
  `);

  const featheredPavingMat = shade(
    std(0x7c8185, 0.88, 0.02, { transparent: true, depthWrite: false }),
    "paving-feather-v3",
    CAMPUS_GROUND_BODY + DUSK_EDGE + `diffuseColor.a = jcEdge(hkPos);`
  );
  featheredPavingMat.userData.quiet = "studio_only_road_extension";

  const featheredAsphaltMat = shade(
    std(0x46494c, 0.94, 0.01, { transparent: true, depthWrite: false }),
    "asphalt-feather",
    `
      vec2 q = hkPos.xz; float fw = jcFine3(hkPos), near = 1.0 - smoothstep(.004, .022, fw);
      float n1 = hsValue(q * .35), n2 = hsValue(q * 1.9 + 5.0);
      vec3 c = vec3(.135, .140, .145) * (.82 + .28 * n1 + .12 * (n2 - .5));
      c *= 1.0 + near * .18 * (hsValue(q * 55.0) - .5);
      float light = dot(outgoingLight, vec3(.333)) / max(dot(diffuseColor.rgb, vec3(.333)), .01);
      outgoingLight = c * light * .92;
      ${DUSK_EDGE}
      diffuseColor.a = jcEdge(hkPos);
    `
  );
  featheredAsphaltMat.userData.quiet = "studio_only_road_extension";

  const featheredEmbankMat = shade(
    std(0x283a22, 0.96, 0.0, { transparent: true, depthWrite: false }),
    "embank-feather",
    `
      vec2 q = hkPos.xz;
      float a = hsValue(q * .35), b = hsValue(q * 1.9 + 7.0), c = hsValue(q * 9.5);
      vec3 soil = vec3(.13, .11, .08);
      vec3 moss = mix(vec3(.11, .19, .09), vec3(.21, .29, .14), a * .6 + b * .4);
      vec3 col = mix(soil, moss, smoothstep(.26, .76, a * .55 + b * .45)) * (.84 + .26 * c);
      float light = dot(outgoingLight, vec3(.333)) / max(dot(diffuseColor.rgb, vec3(.333)), .01);
      outgoingLight = col * light * 1.12;
      float embN = smoothstep((-36.5), (-30.5), hkPos.z);
      float embS = 1.0 - smoothstep((-23.5), (-17.5), hkPos.z);
      float embW = smoothstep((-40.0), (-26.5), hkPos.x);
      float embE = 1.0 - smoothstep(37.5, 49.0, hkPos.x);
      float embA = pow(clamp(min(min(embN, embS), min(embW, embE)), 0.0, 1.0), 1.3);
      ${atlas ? `outgoingLight = mix(outgoingLight, vec3(.014, .032, .041), (1.0 - smoothstep(0.25, 0.92, embA)) * 0.97);` : ""}
      diffuseColor.a = embA;
    `
  );
  featheredEmbankMat.userData.quiet = "studio_only_road_extension";

  // =========================================================================
  // 7. CRISP GRAINED FLAMED GREY GRANITE STAIRS WITH NON-SLIP NOSING GROOVES (04.jpg, 05.jpg!)
  // =========================================================================
  const graniteStepMat = shade(std(0x9a9da2, 0.78, 0.04), "granite-step", `
    vec3 n = jcN;
    vec3 tw = jcTriW(n);
    vec2 q = hkPos.xz * tw.y + hkPos.xy * tw.z + hkPos.zy * tw.x;
    float fw = jcFine3(hkPos), near = 1.0 - smoothstep(.002, .030, fw);
    float a = hsValue(q * 1.4), b = hsValue(q * 7.5), g = hsValue(q * 44.0) * .50 + hsValue(q * 128.0) * .50;
    vec3 tone = vec3(.84 + .26 * a + .22 * (b - .5) + near * .58 * (g - .5));
    // Subtle granite stone slab joints every 1.4m (soft, NOT thick black stripes!)
    float along = (hkPos.x * .88 - hkPos.z * .47) / 1.4;
    float jx = min(fract(along), 1.0 - fract(along)) * 1.4;
    tone *= 1.0 - .22 * (1.0 - smoothstep(.003, .008 + fw, jx)) * min(1.0, .015 / fw + .08);
    if (abs(n.y) < .5) {
      tone *= vec3(.68, .69, .71) * mix(.80, 1.10, fract(hkPos.y / .247 + .05));
    } else {
      float tread = fract((hkPos.z * .88 + hkPos.x * .47) / .46);
      float groove = (1.0 - smoothstep(.008, .024, abs(tread - .11))) + (1.0 - smoothstep(.008, .024, abs(tread - .18)));
      tone *= 1.0 - .42 * clamp(groove, 0.0, 1.0) * (1.0 - smoothstep(.01, .06, fw));
    }
    ${HOLD}
    outgoingLight *= tone;
    if (jcNight > .5) outgoingLight += diffuseColor.rgb * .10;
  `);

  // =========================================================================
  // 8. BRUSHED STAINLESS STEEL, DARK METALLIC LOUVER WALL & CLEAR ARCHITECTURAL GLAZING
  // =========================================================================
  const graniteCurbMat = street.granite();
  const stainlessMat = street.steel(std(0xa6aeb4, 0.24, 0.86), {
    tint: [0.70, 0.72, 0.74],
    blur: 0.08,
    wave: 0.015,
    grain: 0.55,
    key: "jcit-steel-v2",
  });

  // Architectural bronze-charcoal horizontal metal-louver wall (02.jpg, 04.jpg — catches specular sky gleam, NOT dead black!)
  const darkLouverWallMat = shade(std(0x282626, 0.38, 0.54), "dark-louver-wall", `
    vec3 n = jcN, ray = hsRay();
    float blade = .56 + .44 * smoothstep(.14, .44, abs(fract(hkPos.y / .14) - .5));
    vec3 mir = jcSoftSky(reflect(ray, n), .20);
    float fres = pow(1.0 - abs(dot(n, ray)), 2.5);
    outgoingLight = outgoingLight * blade + mir * vec3(.14, .13, .12) * (.45 + .55 * fres) * hkStrength * (1.0 - .75 * jcNight);
  `);

  // Clear natural architectural balustrades, crystal-clear 1/F lobby/cafe glazing & oblique wing window glass (ZERO black skyscrapers!)
  const railGlassMat = shade(
    std(0x9abec9, 0.08, 0.14, { transparent: true, opacity: 0.28, side: T.DoubleSide }),
    "rail-glass",
    `
      vec3 n = jcN, ray = hsRay();
      vec3 mir = jcSoftSky(reflect(ray, n), .16);
      float fres = pow(1.0 - abs(dot(n, ray)), 3.0);
      outgoingLight = mix(outgoingLight, mir * vec3(.82, .90, .94), clamp((.18 + .42 * fres) * hkStrength * (1.0 - .8 * jcNight), 0.0, .55));
    `
  );

  // Crystal-clear ground-floor lobby, glass pavilion & recessed d-cafe glazing (eye-street 70/115 sees straight inside!)
  const podiumGlassMat = shade(
    std(0x4b6e80, 0.08, 0.16, { transparent: true, opacity: 0.24, side: T.DoubleSide }),
    "podium-glass",
    `
      vec3 n = jcN, ray = hsRay();
      vec3 mir = jcSoftSky(reflect(ray, n), .18);
      float fres = pow(1.0 - abs(dot(n, ray)), 3.0);
      outgoingLight = mix(outgoingLight, mir * vec3(.75, .85, .92), clamp((.14 + .38 * fres) * hkStrength * (1.0 - .8 * jcNight), 0.0, .48));
    `
  );

  const atriumClearGlassMat = shade(
    std(0x88adc0, 0.08, 0.12, { transparent: true, opacity: 0.18, side: T.DoubleSide }),
    "atrium-clear-glass",
    `
      vec3 n = jcN, ray = hsRay();
      vec3 mir = jcSoftSky(reflect(ray, n), .18);
      float fres = pow(1.0 - abs(dot(n, ray)), 3.2);
      outgoingLight = mix(outgoingLight, mir * vec3(.84, .92, .96), clamp((.10 + .30 * fres) * hkStrength, 0.0, .38));
    `
  );

  // Dark deep-recessed oblique parallelogram & slot windows on South sculpted white wing (06.jpg, 08.jpg!)
  const slitGlassMat = shade(
    std(0x16242f, 0.12, 0.30, { polygonOffset: true, polygonOffsetFactor: -1 }),
    "slit-glass",
    `
      vec3 n = jcN, ray = hsRay();
      vec3 mir = jcSoftSky(reflect(ray, n), .18);
      float fres = pow(1.0 - abs(dot(n, ray)), 2.5);
      outgoingLight = mix(outgoingLight, mir * vec3(.34, .44, .52), clamp((.18 + .32 * fres) * hkStrength * (1.0 - .8 * jcNight), 0.0, .46));
    `
  );

  // =========================================================================
  // 9. SHARED HK_PROPS.weather LAYER (authentic rain runs, covered-way shade & weathered tone!)
  // NOTE: panelAlumMat & graniteStepMat intentionally keep their smooth world-space diagonal/soffit shaders
  // without wCover grid-rasterization so diagonal canopy soffits & stairs have zero stair-stepped shadow blocks!
  // =========================================================================
  const aged = window.HK_PROPS?.weather ? window.HK_PROPS.weather({ hk, ground: 0, seed: 41 }) : null;
  if (aged) {
    aged(keelConcreteMat, "concrete", { broad: 0.14, patch: 0.04, grain: 0.08, runs: 0.55, foot: 0.38, top: 0.35, salt: 0.04, hold: 0.78 });
    aged(louverRibbonMat, "paint", { broad: 0.04, patch: 0.01, grain: 0.01, runs: 0.12, foot: 0.0, top: 0.20, hold: 0.72 });
    aged(bracketMetalMat, "paint", { broad: 0.06, patch: 0.0, grain: 0.02, runs: 0.0, foot: 0.0, top: 0.22, hold: 0.72 });
    aged(baseMats.crownSlotMat, "paint", { broad: 0.06, patch: 0.0, grain: 0.02, runs: 0.15, foot: 0.0, top: 0.20, hold: 0.72 });
    aged(baseMats.darkPlinthMat, "concrete", { broad: 0.08, patch: 0.0, grain: 0.04, runs: 0.20, foot: 0.25, top: 0.20, hold: 0.76 });
    aged(pavingMat, "shade");
    aged(campusGroundSolidMat, "shade");
    aged(terracePavingMat, "stone", { broad: 0.06, grain: 0.04, runs: 0.0, foot: 0.0, top: 0.16, hold: 0.78 });
    aged(redBrickWallMat, "brick", { broad: 0.10, patch: 0.02, grain: 0.05, runs: 0.22, foot: 0.30, salt: 0.08, hold: 0.76 });
    aged(baseMats.roofDeckMat, "tile", { broad: 0.12, grain: 0.04, top: 0.45, hold: 0.76 });
  }

  return {
    street,
    aged,
    night,
    keelConcreteMat,
    panelAlumMat,
    louverRibbonMat,
    bracketMetalMat,
    pavingMat,
    campusGroundSolidMat,
    redBrickWallMat,
    terracePavingMat,
    featheredPavingMat,
    featheredAsphaltMat,
    featheredEmbankMat,
    graniteStepMat,
    graniteCurbMat,
    stainlessMat,
    darkLouverWallMat,
    railGlassMat,
    podiumGlassMat,
    atriumClearGlassMat,
    slitGlassMat,
    setNight(on) {
      night.value = on ? 1 : 0;
    },
  };
};
