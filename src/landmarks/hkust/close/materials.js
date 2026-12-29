/* HKUST close-tier procedural materials in metres (powered by HK_PROPS.street, HK_PROPS.weather & makeHKFinishes).
 * All shader outputs are calibrated in LINEAR RGB space under ACES Filmic tone mapping (exposure 1.15)
 * against dated Wikimedia Commons photographs (2005–2022) and --look swatch measurements:
 *   - Warm weathered 145x145 mm ceramic mosaic facade tiles (target sRGB ~65 matching #9d9ea0) + subtle bevel relief & water runs
 *   - Bright sunlit light-grey circular coffer concrete ceiling (mWaffleSoffit/mCofferWhite) & soft grey striped Atrium floor (11.jpg, 05.jpg)
 *   - Shaded soft grey-white tiled Atrium sea-arch wall (mTileDark) exempt from pitch-black wCover crush (10.jpg, 05.jpg)
 *   - Smooth painted architectural concrete (mSmoothWhite) for round columns — ZERO tile grid!
 *   - Refined pale sage-cream ceramic 150 mm tiles under South Piazza green canopy (02.jpg, 17.jpg)
 *   - Clean architectural buff-grey sandstone relief panels on West Sundial plinth + 110 mm grey-white square mosaic plinth tiles (17.jpg, 26.jpg)
 *   - Concentric fan-pattern granite setts on Entrance Piazza roundabout & steps (20.jpg, 27.jpg)
 *   - Vibrant satin-lacquered signal red Red Bird Sundial (#a9232a) with realistic clear-coat sheen & tonal variation + mirror-calm dark reflecting pool (26.jpg)
 *   - Deep sky-reflecting Piazza portal glass (mGlassPortal), crisp bright coastal curtain wall (mGlassCurtain) & luminous sky-blue skylight glass (mGlassSky)
 *   - Polished dark-brown granite Gate monolith (18.jpg), glossy wet charcoal One-World Fountain slate (08.jpg, 09.jpg)
 *   - Calm olive-green Clear Water Bay hillside (100% opaque on all elevated slopes, soft feather ONLY on flat y = 0 outer apron!)
 */
window.hkustMaterials = function hkustMaterials(ctx) {
  const {hk, detail, atlas, Y_PIAZZA, SUN_X, SUN_Z, LX, LZ, mats} = ctx;
  const street = window.HK_PROPS.street({hk, detail});
  const f = v => Number(v).toFixed(3);

  const DECL = street.STREET + `
    vec3 ustN(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define uN ustN(inverseTransformDirection(normal,viewMatrix))
    vec2 ustWallUV(vec3 p, vec3 n){
      if(abs(n.y)>.68) return p.xz;
      vec2 ds = p.xz - vec2(${f(SUN_X)}, ${f(SUN_Z)});
      float rs = length(ds);
      if(rs > 44.0 && rs < 67.0 && p.z < ${f(SUN_Z)} + 12.0 && p.y > ${f(Y_PIAZZA)} - 1.0){
        float ang = atan(ds.x, -ds.y);
        return vec2(ang * rs, p.y);
      }
      vec2 dl = p.xz - vec2(${f(LX)}, ${f(LZ)});
      float rl = length(dl);
      if(rl > 33.0 && rl < 43.0 && p.x < -25.0 && p.z < 12.0){
        float ang = atan(dl.x, -dl.y);
        return vec2(ang * rl, p.y);
      }
      return abs(n.x) > abs(n.z) ? vec2(p.z, p.y) : vec2(p.x, p.y);
    }
    float ustFW(vec2 p){return max(length(fwidth(p))*.7, 1e-4);}
    vec3 ustCoastSky(vec3 p, vec3 r){
      float y = r.y;
      vec3 zenith = vec3(.18,.42,.72);
      vec3 horizon = vec3(.72,.80,.88);
      vec3 sky = mix(horizon, zenith, smoothstep(-.02, .65, y));
      // Vary cloud lookup smoothly with world position so adjacent panes never clone identical cloud shapes!
      vec2 cuv = r.xz / (.30 + max(y, 0.06)) + p.xz * .006;
      float cl = smoothstep(.40, .78, hsValue(cuv * 1.15 + 3.1) * .62 + hsValue(cuv * 2.9 + 8.4) * .38);
      sky = mix(sky, vec3(.93,.95,.97), cl * .52 * smoothstep(.02, .38, y));
      vec3 sea = mix(vec3(.08,.22,.29), vec3(.19,.38,.47), smoothstep(-.45, -.01, y));
      float eastMask = smoothstep(-.2, .45, -r.z);
      vec3 hill = vec3(.08,.12,.07) * (.75 + .45 * hsValue(r.xz * 4.5 + p.xz * .02));
      vec3 below = mix(hill, sea, eastMask);
      return mix(below, sky, smoothstep(-.04, .06, y));
    }
    // Gentle interior ambient depth shading (NEVER crushes semi-open colonnades or Atrium walls to black!)
    float ustPortalShade(vec3 p){
      float hMask = smoothstep(${f(Y_PIAZZA - 0.5)}, ${f(Y_PIAZZA + 0.3)}, p.y) * (1. - smoothstep(${f(Y_PIAZZA + 8.6)}, ${f(Y_PIAZZA + 9.4)}, p.y));
      float inCol = smoothstep(15.2, 18.2, abs(p.x + 0.5)) * smoothstep(-38.0, -35.0, p.z) * smoothstep(-4.0, -7.0, p.z);
      float cov = clamp(inCol * 0.16 * hMask, 0.0, 0.18);
      return 1.0 - cov;
    }
  `;

  const LUM = `float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);`;
  const HOLD = LUM + `outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.78);`;
  const shade = (m, key, body, extra = "") => hk.shader(m, "hkust-" + key, body, street.uniforms(), DECL + extra);

  // 1. WEATHERED 145x145 mm CERAMIC MOSAIC FACADE TILES (calibrated to warm off-white ~65 sRGB matching #9d9ea0! #40, #50)
  //    Includes crisp directional tile-edge bevel relief, tile-to-tile tonal micro-variation, 3.6 m expansion joints & sill rain runs!
  const TILE_BODY = (tileSz, jointW, baseR, baseG, baseB, groutDark, bounceFloor = 0.0) => `
    vec3 n = uN;
    vec2 q = ustWallUV(hkPos, n);
    float fw = ustFW(q);
    float near = 1. - smoothstep(.005, .058, fw);
    float S = ${f(tileSz)};
    vec2 g = q / S;
    vec2 id = floor(g);
    vec2 fr = fract(g);
    vec2 d = min(fr, 1. - fr) * S;
    float h = hsHash(id + floor(n.xz * 3.) * 13.);
    float h2 = hsHash(id * 1.7 + vec2(19.3, 7.1));
    // Crisp recessed hairline mortar grout + subtle normal-like directional tile-edge bevel highlight/shadow at near distance!
    float grout = (1. - smoothstep(.0020, .0070 + fw, min(d.x, d.y))) * min(1., .015 / fw + .12) * near;
    float bevelHi = (smoothstep(.04, .14, fr.y) * (1. - smoothstep(.14, .24, fr.y)) + smoothstep(.04, .14, fr.x) * (1. - smoothstep(.14, .24, fr.x))) * near;
    float bevelLo = (smoothstep(.80, .94, fr.y) + smoothstep(.80, .94, fr.x)) * near;
    // Clean 3.6 m expansion / movement joint panels (03.jpg, 12.jpg, 20.jpg)
    vec2 panel = vec2(3.6, 3.6);
    vec2 pg = q / panel;
    vec2 pd = min(fract(pg), 1. - fract(pg)) * panel;
    float pJoint = (1. - smoothstep(.008, ${f(jointW)} + fw, min(pd.x, pd.y))) * min(1., .040 / fw + .24);
    float pTone = hsHash(floor(pg) + floor(n.xz * 2.) * 7.);
    float drift = hsValue(q * .14 + 2.3) * .55 + hsValue(q * .68 + 9.1) * .45;
    float r1 = hsValue(vec2(q.x * 2.4, 1.5)), r2 = hsValue(vec2(q.x * 9.5, q.y * .16));
    float sillBand = exp(-abs(fract(hkPos.y / 3.85) - .62) * 14.0) * smoothstep(.42, .82, r1 * .5 + r2 * .5);
    float streak = (smoothstep(.48, .86, r1 * .55 + r2 * .45) * .75 + sillBand * .55) * step(abs(n.y), .65);
    float footDist = min(abs(hkPos.y), abs(hkPos.y - ${f(Y_PIAZZA)}));
    float foot = exp(-footDist * 1.4) * (.45 + .55 * r1) * step(abs(n.y), .65);
    vec3 col = vec3(${f(baseR)}, ${f(baseG)}, ${f(baseB)});
    col *= .91 + .14 * (drift - .5) + .07 * (pTone - .5);
    col *= 1. + near * (.105 * (h - .5) + .045 * (h2 - .5));
    col *= 1. + .040 * bevelHi - .048 * bevelLo;
    col *= 1. - ${f(groutDark)} * grout - .38 * pJoint;
    col = mix(col, col * vec3(.78, .76, .70), clamp(streak * .34, 0., .38));
    col *= 1. - .22 * foot;
    if(n.y > .72) col *= vec3(.76, .75, .72) * (.86 + .22 * drift);
    if(n.y < -.65) col *= vec3(.90, .89, .87);
    ${LUM}
    float litUse = ${bounceFloor > 0 ? `mix(lum0, max(lum0, ${f(bounceFloor)}), 0.72)` : `lum0`};
    // Crisp bright parallel diagonal skylight lattice sunbeams ONLY on sunlit upper Atrium walls (05.jpg! #33)
    float inAtrWall = step(abs(hkPos.x + .5), 16.5) * step(-38.0, hkPos.z) * step(hkPos.z, -5.2) * step(${f(Y_PIAZZA)} + 8.5, hkPos.y) * step(hkPos.y, ${f(Y_PIAZZA)} + 21.5);
    float atrSun = inAtrWall * smoothstep(.52, .80, lum0) * step(abs(n.y), .5);
    float gA = abs(fract((hkPos.x + hkPos.z * .70 + hkPos.y * .88) / 2.15) - .5);
    float gB = abs(fract((hkPos.z - hkPos.x * .52 + hkPos.y * .78) / 2.15) - .5);
    float latLine = max(1. - smoothstep(.025, .075, gA), 1. - smoothstep(.025, .075, gB));
    float sunBeam = mix(1.42, .72, latLine);
    outgoingLight = col * litUse * mix(1.0, sunBeam, atrSun) * ustPortalShade(hkPos);
  `;
  shade(mats.mTile, "tile-main", TILE_BODY(0.145, 0.022, 0.405, 0.402, 0.394, 0.30));
  shade(mats.mTileLight, "tile-light", TILE_BODY(0.145, 0.020, 0.448, 0.444, 0.436, 0.26));
  shade(mats.mTileWarm, "tile-warm", TILE_BODY(0.140, 0.022, 0.362, 0.356, 0.345, 0.32));
  // Soft shaded architectural charcoal-grey ceramic tile for Atrium sea-arch wall & East gallery (matches 10.jpg #242322 — neither #111213 black nor #787878 washed out! #33, #39)
  shade(mats.mTileDark, "tile-arch", `
    vec3 n = uN;
    vec2 q = ustWallUV(hkPos, n);
    float fw = ustFW(q), near = 1. - smoothstep(.005, .055, fw);
    float S = .140;
    vec2 g = q / S, fr = fract(g), d = min(fr, 1. - fr) * S;
    float grout = (1. - smoothstep(.0020, .0070 + fw, min(d.x, d.y))) * min(1., .015 / fw + .12) * near;
    float h = hsHash(floor(g) + 7.);
    float drift = hsValue(q * .18 + 2.3);
    vec3 col = vec3(.125, .125, .123) * (.96 + .06 * (drift - .5) + near * .05 * (h - .5));
    col *= 1. - .22 * grout;
    ${LUM}
    float litUse = mix(lum0, max(lum0, .20), .68);
    outgoingLight = col * litUse;
  `);
  // Refined pale sage-cream ceramic 150 mm facade tiles under South Piazza green canopy (softened from neon yellow-green! #49)
  shade(mats.mYellowTile, "yellow-tile", TILE_BODY(0.15, 0.020, 0.39, 0.415, 0.275, 0.28));

  // Smooth architectural white-painted concrete/plaster for round columns & trim (EXEMPT from wCover, soft indirect bounce! #29, #33)
  shade(mats.mSmoothWhite, "smooth-white", `
    vec3 n = uN;
    vec2 q = vec2(hkPos.x + hkPos.z, hkPos.y);
    float fw = ustFW(q), near = 1. - smoothstep(.005, .04, fw);
    float subtle = hsValue(q * .9 + 1.4) * .6 + hsValue(q * 3.8 + 4.2) * .4;
    float micro = hsHash(floor(q * 110.)) - .5;
    float baseShadow = exp(-min(abs(hkPos.y), abs(hkPos.y - ${f(Y_PIAZZA)})) * 2.2) * .10;
    vec3 col = vec3(.48, .482, .476) * (.94 + .08 * (subtle - .5) + near * .03 * micro) * (1. - baseShadow);
    ${LUM}
    float litUse = mix(lum0, max(lum0, .56), .65);
    outgoingLight = col * litUse;
  `);

  // Bright architectural light-grey concrete for 3D Entrance Portal circular coffer rings & soffit beams (EXEMPT from wCover! #29, #39)
  shade(mats.mCofferWhite, "coffer-white", `
    vec2 q = hkPos.xz;
    float fw = ustFW(q), near = 1. - smoothstep(.004, .04, fw);
    float fine = hsValue(q * 3.2 + 1.4) * .6 + hsValue(q * 12.0 + 4.2) * .4;
    vec3 col = vec3(.44, .444, .446) * (.92 + .12 * (fine - .5) + near * .04 * (hsHash(floor(q * 90.)) - .5));
    ${LUM}
    float litUse = max(lum0, .74);
    outgoingLight = col * litUse;
  `);

  // Clean carved architectural buff-grey sandstone relief panels on West Sundial plinth (NOT blotchy marble! #27, #41, #51)
  shade(mats.mSandstoneRelief, "sandstone-relief", `
    vec2 rel = hkPos.xz - vec2(${f(SUN_X)}, ${f(SUN_Z)});
    float r = max(length(rel), .5);
    float arc = atan(rel.x, rel.y) * r;
    vec2 q = vec2(arc, hkPos.y - ${f(Y_PIAZZA)});
    float fw = ustFW(q), near = 1. - smoothstep(.004, .04, fw);
    // Crisp horizontal ashlar stone courses & subtle carved bas-relief band
    vec2 bg = vec2(q.x / 1.40, q.y / 0.68);
    vec2 bd = min(fract(bg), 1. - fract(bg)) * vec2(1.40, 0.68);
    float seam = (1. - smoothstep(.004, .014 + fw, min(bd.x, bd.y))) * min(1., .03 / fw + .14);
    float m1 = hsValue(q * 4.2 + 2.1);
    float scroll = sin(q.x * 7.2 + m1 * 2.8) * cos(q.y * 8.0 - m1 * 2.0);
    float relief = smoothstep(-.2, .45, scroll * .55);
    float rimLight = smoothstep(.1, .55, scroll) - smoothstep(-.55, -.1, scroll);
    vec3 sand = mix(vec3(.34, .33, .30), vec3(.44, .43, .39), .48 + .32 * relief + .12 * hsValue(q * 1.4));
    sand *= 1. + .12 * rimLight * near;
    sand *= 1. + near * .05 * (hsHash(floor(q * 110.)) - .5);
    sand *= 1. - .34 * seam;
    ${LUM}
    outgoingLight = sand * lum0;
  `);

  // Continuous lush 4/F calm olive-green climbing ivy wall inside Atrium (05.jpg)
  shade(mats.mIvyWall, "ivy-wall", `
    vec2 q = vec2(hkPos.z, hkPos.y);
    float fw = ustFW(q), near = 1. - smoothstep(.006, .05, fw);
    float c1 = hsValue(q * 2.2 + 1.1);
    float c2 = hsValue(q * 8.5 + 4.7);
    float leaf = hsHash(floor(q * 32.));
    vec3 col = mix(vec3(.032, .056, .026), vec3(.074, .112, .044), c1 * .5 + c2 * .5);
    col = mix(col, vec3(.105, .140, .056), smoothstep(.62, .92, c2) * .42);
    col *= .84 + .32 * near * (leaf - .3);
    ${LUM}
    outgoingLight = col * mix(lum0, max(lum0, .48), .55);
  `);

  // 2. ENTRANCE PIAZZA CONCENTRIC FAN-LAID GRANITE PAVING & RADIAL BANDS (20.jpg, 27.jpg — #41, #52)
  shade(mats.mPiazzaPave, "piazza-pave", `
    vec2 p = hkPos.xz;
    vec2 rel = p - vec2(${f(SUN_X)}, ${f(SUN_Z)});
    float r = length(rel);
    float ang = atan(rel.x, -rel.y);
    float fw = ustFW(p);
    float near = 1. - smoothstep(.005, .055, fw);
    // Concentric radial granite cobble/sett courses fanning around the Sundial center (20.jpg, 27.jpg!)
    float row = floor(r / .22);
    float circum = max(12.0, floor(6.2832 * (row + .5) * .22 / .15));
    float colId = floor((ang / 6.2832 + .5) * circum);
    float fr = fract(r / .22);
    float fc = fract((ang / 6.2832 + .5) * circum + .5 * mod(row, 2.0));
    float td = min(min(fr, 1. - fr) * .22, min(fc, 1. - fc) * .15);
    float grout = (1. - smoothstep(.0035, .011 + fw, td)) * min(1., .018 / fw + .14) * near;
    float th = hsHash(vec2(colId, row));
    float ringD = abs(fract((r - 20.2) / 6.2 + .5) - .5) * 6.2;
    float spokePitch = 2.80 / 14.0;
    float spokeD = abs(fract((ang + 1.40) / spokePitch + .5) - .5) * spokePitch * max(r, 1.0);
    float inPiazza = step(19.5, r) * step(r, 51.0) * step(abs(ang), 1.58);
    float isBand = inPiazza * max(
      1. - smoothstep(.28, .33 + fw, ringD),
      1. - smoothstep(.25, .30 + fw, spokeD)
    );
    // Warm tan/cream patterned granite forecourt + foreground warm golden-tan square pavers framed by crisp charcoal borders matching 12.jpg EXACTLY (#52!)
    // Exact geometry: outer portal piers sit at R_IN = 48.3; visible 12.jpg foreground spans r = 43.8..47.4 (golden charcoal-framed tiles) and inner vestibule r = 47.4..52.5 (warm cream-tan + twin brown-grey strips)!
    float inVic = smoothstep(.10, .17, ang) * (1. - smoothstep(.50, .57, ang)) * smoothstep(28.5, 31.0, r) * (1. - smoothstep(52.0, 53.8, r));
    float isOuterGrid = 1. - smoothstep(46.8, 47.4, r);
    float vPitch = .72;
    float vx = fract(ang * r / vPitch), vr = fract(r / vPitch);
    float vGridLine = max(1. - smoothstep(.075, .145, min(vx, 1. - vx)), 1. - smoothstep(.075, .145, min(vr, 1. - vr)));
    // Two clean straight dark warm-charcoal accent bands radiating across the warm cream-tan VIC forecourt (matching refs/12.jpg!)
    float vicA = (ang - .340) * r;
    float accentStrip = max(1. - smoothstep(.19, .26, abs(vicA - 1.95)), 1. - smoothstep(.19, .26, abs(vicA + 1.95))) * (1. - isOuterGrid);
    float sideBorder = smoothstep(4.2, 4.7, abs(vicA)) * (1. - isOuterGrid);
    float patchN = hsValue(p * .22 + 4.1) * .6 + hsValue(p * .95) * .4;
    float grainV = hsHash(floor(p * 48.)) - .5;
    vec3 buff = mix(vec3(.36,.345,.32), vec3(.50,.48,.445), th * .52 + patchN * .48);
    // Inner vestibule (r > 47.2): warm cream-beige fine stone tiles (#cbb696) with crisp dark warm-taupe border strips (#66625d)
    vec3 vicInner = mix(vec3(.55,.45,.30), vec3(.47,.38,.25), th * .42 + patchN * .34) * (1. + .08 * grainV);
    vicInner = mix(vicInner, vec3(.16,.14,.12), clamp(accentStrip * .90 + sideBorder * .76, 0., .92));
    // Bottom foreground (r = 43.8..47.2, bottom 1/3 of 12.jpg!): warm golden-tan square pavers (#cbb696/#bfa785) framed by crisp dark charcoal stone borders (#66625d)!
    vec3 vicFrontTile = mix(vec3(.52,.39,.21), vec3(.43,.31,.16), th * .46 + patchN * .34) * (1. + .10 * grainV);
    vec3 vicFront = mix(vicFrontTile, vec3(.135,.130,.122), vGridLine * .88);
    vec3 vicTan = mix(vicInner, vicFront, isOuterGrid);
    buff = mix(buff, vicTan, inVic * .98);
    buff *= 1. + near * .15 * (hsHash(floor(p * 120.)) - .5);
    vec3 charcoal = vec3(.145,.148,.150) * (.84 + .26 * hsHash(floor(p * 2.8)) + .12 * patchN);
    vec3 col = mix(buff, charcoal, isBand * (1. - inVic * .94));
    col *= 1. - .44 * grout;
    col *= .88 + .22 * hsValue(p * .38 + 11.);
    col *= mix(1., .76, smoothstep(47.2, 49.5, r) * inPiazza);
    ${LUM}
    outgoingLight = col * lum0;
  `);

  // 3. SUNDIAL 6-STEP PODIUM & CURVED WALL: CRISP SMALL 105 mm LIGHT-GREY/OFF-WHITE SQUARE MOSAIC TILES (17.jpg, 26.jpg — #27, #41, #51!)
  shade(mats.mPodiumTread, "podium-tread", `
    vec2 rel = hkPos.xz - vec2(${f(SUN_X)}, ${f(SUN_Z)});
    float r = length(rel);
    float ang = atan(rel.x, rel.y);
    float fw = ustFW(hkPos.xz);
    float near = 1. - smoothstep(.008, .095, fw);
    float S = .115;
    float row = floor(r / S);
    float circum = max(16.0, floor(6.2832 * (row + .5) * S / S));
    float colId = floor((ang / 6.2832 + .5) * circum);
    float fr = fract(r / S);
    float fc = fract((ang / 6.2832 + .5) * circum);
    float d = min(min(fr, 1. - fr) * S, min(fc, 1. - fc) * S);
    float grout = (1. - smoothstep(.0040, .0115 + fw, d)) * min(1., .028 / fw + .24) * near;
    float h = hsHash(vec2(colId, row));
    float wear = hsValue(hkPos.xz * .9 + 2.1);
    vec3 c = mix(vec3(.38,.382,.378), vec3(.47,.472,.466), h * .60 + wear * .40);
    c *= 1. + near * .10 * (hsHash(floor(hkPos.xz * 140.)) - .5);
    c *= 1. - .56 * grout;
    ${LUM}
    outgoingLight = c * lum0;
  `);

  shade(mats.mPodiumRiser, "podium-riser", `
    vec3 n = uN;
    vec2 rel = hkPos.xz - vec2(${f(SUN_X)}, ${f(SUN_Z)});
    float r = max(length(rel), .2);
    float arc = atan(rel.x, rel.y) * r;
    vec2 q = abs(n.y) > .65 ? hkPos.xz : vec2(arc, hkPos.y - ${f(Y_PIAZZA)});
    float fw = ustFW(q);
    float near = 1. - smoothstep(.008, .095, fw);
    float S = .105;
    vec2 g = q / S;
    vec2 d = min(fract(g), 1. - fract(g)) * S;
    float grout = (1. - smoothstep(.0036, .0105 + fw, min(d.x, d.y))) * min(1., .026 / fw + .24) * near;
    float h = hsHash(floor(g));
    vec3 c = vec3(.445,.446,.442) * (.91 + .15 * (h - .5) + .06 * (hsValue(q * 1.4) - .5));
    c *= 1. - .56 * grout;
    ${LUM}
    outgoingLight = c * lum0;
  `);

  // 4. SEMICIRCULAR DROP-OFF DRIVEWAY: CRISP CONCENTRIC FAN-LAID GRANITE SETTS READABLE EVEN AT 20.jpg & 27.jpg DISTANCE (#41!)
  shade(mats.mDriveway, "driveway-fan", `
    vec2 p = hkPos.xz;
    vec2 rel = p - vec2(${f(SUN_X)}, ${f(SUN_Z)});
    float r = max(length(rel), .2);
    float ang = atan(rel.x, -rel.y);
    float fw = ustFW(p);
    float farVis = 1. - smoothstep(.018, .18, fw);
    // Crisp concentric curved granite sett rings (0.34 m radial pitch stays unmistakably crisp in 20.jpg & 27.jpg!)
    float pitchR = .34;
    float row = floor(r / pitchR);
    float circum = max(24.0, floor(6.2832 * (row + .5) * pitchR / .22));
    float colId = floor((ang / 6.2832 + .5) * circum);
    float fr = fract(r / pitchR);
    float fc = fract((ang / 6.2832 + .5) * circum + .5 * mod(row, 2.0));
    float ringJoint = (1. - smoothstep(.008, .034 + fw * .85, min(fr, 1. - fr) * pitchR)) * farVis;
    float spokeJoint = (1. - smoothstep(.006, .022 + fw * .75, min(fc, 1. - fc) * .22)) * (1. - smoothstep(.010, .10, fw));
    float majorBand = (1. - smoothstep(.02, .08 + fw, abs(fract(r / 2.72) - .5) * 2.72)) * .38;
    float h = hsHash(vec2(colId, row));
    float ringTone = hsHash(vec2(row, 17.3));
    float patchN = hsValue(p * .28 + 3.1);
    vec3 c = mix(vec3(.31,.305,.295), vec3(.43,.42,.405), h * .45 + ringTone * .28 + patchN * .27);
    c *= 1. - .46 * ringJoint - .28 * spokeJoint - majorBand;
    c *= 1. + (1. - smoothstep(.005, .06, fw)) * .12 * (hsHash(floor(p * 110.)) - .5);
    ${LUM}
    outgoingLight = c * lum0;
  `);

  // 5. ENTRY COLONNADE & ATRIUM FLOOR: SOFT MID-DARK GREY & LIGHT GREY STRIPED TILES (EXEMPT from pitch-black wCover! #39)
  shade(mats.mAtriumFloor, "atrium-floor", `
    vec2 p = hkPos.xz;
    float fw = ustFW(p);
    float near = 1. - smoothstep(.005, .045, fw);
    vec2 g = p / .22;
    vec2 d = min(fract(g), 1. - fract(g)) * .22;
    float grout = (1. - smoothstep(.0025, .0075 + fw, min(d.x, d.y))) * min(1., .014 / fw + .10) * near;
    float h = hsHash(floor(g));
    float inColonnade = smoothstep(0.0, 4.0, p.y);
    float colStripe = 1. - smoothstep(.70, .78 + fw, abs(fract((p.y + 1.2) / 4.2) - .5) * 4.2);
    float atrBandX = 1. - smoothstep(.54, .62 + fw, abs(fract((p.x + 8.5) / 10.6) - .5) * 10.6);
    float atrBandZ = 1. - smoothstep(.54, .62 + fw, abs(fract((p.y + 2.8) / 8.8) - .5) * 8.8);
    float isBand = mix(max(atrBandX, atrBandZ), colStripe, inColonnade);
    vec3 lightTile = vec3(.36,.355,.348) * (.90 + .16 * h + .08 * hsValue(p * .6));
    vec3 darkTile = vec3(.20,.205,.210) * (.88 + .16 * h);
    vec3 c = mix(lightTile, darkTile, isBand);
    c *= 1. - .34 * grout;
    vec3 ray = hsRay();
    float fres = pow(1. - abs(ray.y), 3.) * .14;
    ${LUM}
    float litUse = mix(lum0, max(lum0, .62), .68);
    outgoingLight = c * litUse + vec3(.14,.16,.18) * fres;
  `);

  // 6. BRIGHT SUNLIT-BOUNCED CIRCULAR CONCRETE COFFER WAFFLE CEILING (EXEMPT from pitch-black wCover! #29, #39)
  shade(mats.mWaffleSoffit, "waffle-soffit", `
    vec2 p = hkPos.xz;
    float fw = ustFW(p);
    vec2 cell = fract(p / 1.15) - .5;
    float dist = length(cell * 1.15);
    float coffer = 1. - smoothstep(.38, .44 + fw, dist);
    float innerWall = smoothstep(.26, .42, dist) * coffer;
    float dirShade = clamp(.62 + .38 * dot(normalize(cell + 1e-4), vec2(.65, -.75)), .38, 1.0);
    float ribBevel = smoothstep(.42, .46, dist) * (1. - smoothstep(.47, .52, dist));
    vec3 c = vec3(.48,.485,.49) * (.94 + .07 * hsValue(p * .6));
    c *= mix(1., .64 + .26 * dirShade, coffer);
    c *= 1. - .18 * innerWall * (1. - dirShade);
    c *= 1. + .08 * ribBevel;
    vec2 cid = floor(p / 1.15);
    float lamp = step(.5, 1. - mod(cid.x, 3.)) * step(.5, 1. - mod(cid.y, 3.)) * (1. - smoothstep(.11, .14, dist));
    ${LUM}
    // Bright sunlit concrete ceiling in Entrance Portal (11.jpg), naturally shaded cooler grey inside deep East arch gallery (10.jpg)!
    float inDeepEast = smoothstep(-37.2, -41.5, hkPos.z);
    float bounce = max(lum0, mix(.72, .38, inDeepEast));
    outgoingLight = mix(c * bounce, vec3(1.05, .98, .86), lamp * .85);
  `);

  // 7. UNIVERSITY ROAD WORN CONCRETE CARRIAGEWAY & PERIMETER PEDESTRIAN SIDEWALKS
  shade(mats.mRoad, "road", `
    vec2 p = hkPos.xz;
    float fw = ustFW(p), near = 1. - smoothstep(.005, .03, fw);
    vec2 slab = vec2(5.4, 3.8);
    vec2 sg = p / slab;
    vec2 sd = min(fract(sg), 1. - fract(sg)) * slab;
    float joint = (1. - smoothstep(.010, .026 + fw, min(sd.x, sd.y))) * min(1., .035 / fw);
    float n1 = hsValue(p * .35), n2 = hsValue(p * 2.1 + 5.);
    vec3 c = vec3(.22,.215,.205) * (.80 + .26 * n1 + .12 * n2) * (.92 + .14 * hsHash(floor(sg)));
    c *= 1. + near * .20 * (hsHash(floor(p * 140.)) - .5);
    c *= 1. - .52 * joint;
    float track = exp(-pow(abs(fract((p.y - 78.) / 3.4) - .5) * 3.0, 2.));
    c *= mix(1.04, .84, track * .80);
    ${LUM}
    outgoingLight = c * lum0;
  `);

  shade(mats.mSidewalk, "sidewalk", `
    vec2 p = hkPos.xz;
    float fw = ustFW(p), near = 1. - smoothstep(.005, .04, fw);
    vec2 sg = p / vec2(.60, .60);
    vec2 sd = min(fract(sg), 1. - fract(sg)) * .60;
    float joint = (1. - smoothstep(.004, .012 + fw, min(sd.x, sd.y))) * min(1., .022 / fw + .10) * near;
    float h = hsHash(floor(sg));
    vec3 c = vec3(.31,.305,.295) * (.88 + .18 * h + .12 * hsValue(p * .55));
    c *= 1. + near * .14 * (hsHash(floor(p * 110.)) - .5);
    c *= 1. - .38 * joint;
    ${LUM}
    outgoingLight = c * lum0;
  `);

  // 8. CRISP WEATHERED CONCRETE, RETAINING WALL (02.jpg) & FLAT ROOFS (15.jpg, 22.jpg)
  shade(mats.mRetaining, "retaining", `
    vec3 n = uN;
    vec2 q = ustWallUV(hkPos, n);
    float fw = ustFW(q), near = 1. - smoothstep(.003, .030, fw);
    float form = (1. - smoothstep(.005, .016 + fw, abs(fract(q.x / 1.8) - .5) * 1.8)) * min(1., .030 / fw);
    float lift = (1. - smoothstep(.005, .016 + fw, abs(fract(q.y / 1.2) - .5) * 1.2)) * min(1., .030 / fw);
    vec2 tc = (fract(vec2(q.x / 1.8, q.y / 1.2)) - .5) * vec2(1.8, 1.2);
    float tie = (1. - smoothstep(.022, .036 + fw, length(tc))) * near;
    float m1 = hsValue(q * .55 + 3.), m2 = hsValue(vec2(q.x * 2.8, q.y * .45));
    float mossFine = hsValue(q * 7.5 + 1.9) * .55 + hsValue(q * 26.0 + 4.3) * .45;
    float moss = smoothstep(.46, .80, m2 * .50 + mossFine * .50);
    float grit = (hsHash(floor(q * 180.)) - .5) * .60 + (hsHash(floor(q * 420.)) - .5) * .40;
    vec3 c = vec3(.24,.245,.235) * (.80 + .26 * m1 + .10 * (hsValue(q * 4.5) - .5) + near * .24 * grit);
    vec3 mossCol = vec3(.080,.105,.060) * (.75 + .50 * mossFine + near * .22 * grit);
    c = mix(c, mossCol, moss * .52);
    c *= 1. - .38 * max(form, lift) - .42 * tie;
    ${LUM}
    outgoingLight = c * lum0;
  `);

  shade(mats.mConcrete, "concrete", `
    vec3 n = uN;
    vec2 q = ustWallUV(hkPos, n);
    float fw = ustFW(q), near = 1. - smoothstep(.005, .03, fw);
    float a = hsValue(q * .6), b = hsValue(q * 3.5 + 4.);
    vec3 c = vec3(.30,.30,.285) * (.84 + .22 * a + .10 * (b - .5) + near * .14 * (hsHash(floor(q * 110.)) - .5));
    c *= 1. - .26 * smoothstep(.52, .88, hsValue(vec2(q.x * 3.2, q.y * .25))) * step(abs(n.y), .6);
    ${LUM}
    outgoingLight = c * lum0;
  `);

  shade(mats.mRoof, "roof", `
    vec2 p = hkPos.xz;
    float fw = ustFW(p), near = 1. - smoothstep(.008, .06, fw);
    vec2 sc = p / 4.2;
    vec2 sd = min(fract(sc), 1. - fract(sc)) * 4.2;
    float seam = (1. - smoothstep(.012, .035 + fw, min(sd.x, sd.y))) * min(1., .06 / fw + .16);
    float a = hsValue(p * .14 + 2.), b = hsValue(p * .75 + 7.), g = hsHash(floor(p * 28.));
    vec3 c = vec3(.28,.29,.29) * (.78 + .28 * a + .14 * (b - .5) + near * .12 * (g - .5));
    c = mix(c, vec3(.14,.15,.15), smoothstep(.58, .86, b * .6 + a * .4) * .60);
    c *= 1. - .34 * seam;
    ${LUM}
    outgoingLight = c * lum0;
  `);

  // 9. CLEAR WATER BAY COASTAL REFLECTIVE GLAZING (BRIGHT SKY CURTAIN WALL, REFLECTIVE PORTAL GLASS & LUMINOUS SKYLIGHT! #28, #36, #37, #38, #50)
  shade(mats.mGlassCurtain, "glass-curtain", `
    vec3 n = uN, ray = hsRay();
    vec2 q = ustWallUV(hkPos, n);
    vec2 pane = floor(vec2(q.x / 1.55, q.y / 2.05));
    float ph = hsHash(pane + 5.);
    vec3 nTilt = normalize(n + vec3(ph - .5, hsHash(pane + 17.) - .5, ph - .5) * .030);
    vec3 refl = ustCoastSky(hkPos, reflect(ray, nTilt));
    float fl = fract((hkPos.y - .4) / 3.6);
    float slab = smoothstep(.04, .12, fl) * (1. - smoothstep(.86, .95, fl));
    float lights = smoothstep(.78, .88, fl) * step(.44, hsHash(vec2(floor(q.x / 2.2), floor(hkPos.y / 3.6))));
    vec3 interior = mix(vec3(.04,.07,.10), vec3(.14,.16,.18) * (.7 + .6 * hsValue(q * .9)), slab);
    interior += vec3(.44,.38,.28) * lights * .36;
    float fres = .46 + .48 * pow(1. - abs(dot(nTilt, ray)), 2.2);
    vec3 tint = vec3(.86,.96,1.05) * (.90 + .16 * ph);
    outgoingLight = mix(interior, refl * tint, clamp(fres * hkStrength, .44, .90));
  `);

  // Non-repeating world-indexed sky-reflecting dark architectural windows (ZERO cloned cloud blobs at 3 m! #50)
  shade(mats.mGlassDark, "glass-dark", `
    vec3 n = uN, ray = hsRay();
    vec2 q = ustWallUV(hkPos, n);
    vec2 cell = floor(vec2(q.x / 1.6, hkPos.y / 2.2));
    float ph = hsHash(cell + floor(hkPos.xz * .2) * 3.7);
    vec3 nTilt = normalize(n + vec3(ph - .5, hsHash(cell + 23.) - .5, ph - .5) * .045);
    vec3 rDir = reflect(ray, nTilt);
    // Clean natural sky-to-horizon reflection gradient varied per pane (no cloned puff clouds!)
    vec3 skyG = mix(vec3(.24,.34,.42), vec3(.58,.72,.84), smoothstep(-.15, .55, rDir.y + (ph - .5) * .22));
    float lit = step(.64, hsHash(vec2(floor(q.x / 3.0), floor(hkPos.y / 3.8))));
    float slat = .88 + .12 * sin(hkPos.y * 28.0);
    vec3 room = mix(vec3(.020,.030,.040), vec3(.13,.12,.095) * slat * (.7 + .4 * hsValue(q * 1.2)), lit);
    float fres = .16 + .38 * pow(1. - abs(dot(nTilt, ray)), 2.4);
    outgoingLight = mix(room, skyG * (.88 + .20 * ph), clamp(fres * hkStrength, .14, .54));
  `);

  // Genuine reflective dark-tinted sky-mirroring glass for Piazza central downward triangle & flanking bays (deep tinted glass, NOT flat black and NOT pale baby-blue! #36)
  shade(mats.mGlassPortal, "glass-portal", `
    vec3 n = uN, ray = hsRay();
    vec2 q = ustWallUV(hkPos, n);
    vec2 pane = floor(vec2(q.x / 1.5, q.y / 1.8));
    float ph = hsHash(pane + 13.);
    vec3 nTilt = normalize(n + vec3(ph - .5, hsHash(pane + 29.) - .5, ph - .5) * .032);
    vec3 refl = ustCoastSky(hkPos, reflect(ray, nTilt));
    float fl = fract((hkPos.y - .3) / 3.4);
    float slab = smoothstep(.06, .16, fl) * (1. - smoothstep(.84, .94, fl));
    vec3 darkBody = mix(vec3(.018, .028, .038), vec3(.048, .062, .076), slab * .55) * (.86 + .28 * ph);
    float fres = .20 + .46 * pow(1. - abs(dot(nTilt, ray)), 2.4);
    vec3 tint = vec3(.40, .54, .66) * (.88 + .18 * ph);
    outgoingLight = mix(darkBody, refl * tint, clamp(fres * hkStrength, .18, .54));
  `);

  // Crystal-clear vivid luminous sky-blue glass for Atrium barrel-vault skylight & SE Bridge Link pitched roof (ZERO milky grey haze! #28, #38, #42)
  mats.mGlassSky.depthWrite = false;
  shade(mats.mGlassSky, "glass-sky", `
    vec3 n = uN, ray = hsRay();
    float softCloud = hsValue(hkPos.xz * .065 + 2.4) * .58 + hsValue(hkPos.xz * .17 + 6.1) * .42;
    vec3 azure = mix(vec3(.24, .64, 1.04), vec3(.56, .86, 1.08), clamp(.20 + .58 * softCloud, 0., 1.));
    float fres = .10 + .40 * pow(1. - abs(dot(n, ray)), 2.5);
    float lookUp = smoothstep(.20, .60, ray.y);
    outgoingLight = mix(azure, vec3(.74, .92, 1.06), clamp(fres * .30, .04, .28));
    diffuseColor.a = mix(mix(.38, .56, fres), mix(.74, .88, fres), lookUp);
  `);

  // Unmistakable frosted pale mint-jade laminated skylight glass roof panels + crisp thick white parallel glazing bars atop South Piazza canopy & Warren truss bridge (02.jpg, 17.jpg — #38, #49!)
  // Top & front sawtooth: bright reflective frosted pale-mint (#9ed4c0) + crisp white parallel bars;
  // Separate dedicated OPAQUE deep shaded emerald-jade underside material (mats.mCanopyUnder -> sRGB #2c664e, linear 0.02..0.09) eliminates ALL sky-bright bleed when viewed looking up in 02/17.jpg!
  mats.mCanopyGlass.transparent = false;
  mats.mCanopyGlass.opacity = 1.0;
  shade(mats.mCanopyGlass, "canopy-glass", `
    vec3 n = uN, ray = hsRay();
    vec3 skyDir = reflect(ray, n);
    skyDir.y = abs(skyDir.y) + .22;
    vec3 refl = ustCoastSky(hkPos, normalize(skyDir));
    float panelX = abs(fract(hkPos.x / 1.15) - .5);
    float panelZ = abs(fract(hkPos.z / 1.45) - .5);
    float bar = max(1. - smoothstep(.050, .125, panelX), 1. - smoothstep(.040, .100, panelZ));
    float frost = .88 + .16 * hsValue(hkPos.xz * .40 + 2.1);
    vec3 jadePane = vec3(.24, .60, .47) * frost;
    float fres = .18 + .38 * pow(1. - abs(dot(n, ray)), 2.0);
    vec3 glassC = mix(jadePane, refl * vec3(.72, .96, .86), clamp(fres * .42, .14, .42));
    // Deep linear-calibrated shaded emerald-green underside on bottom faces (NEVER sky-bright pastel!)
    float isUnder = smoothstep(-.05, .35, -n.y);
    vec3 underCol = mix(vec3(.018, .086, .056), vec3(.038, .128, .084), frost * .55 + .15);
    glassC = mix(glassC, underCol, isUnder * .96);
    vec3 barCol = mix(vec3(.96, .98, .97), vec3(.075, .145, .110), isUnder * .94);
    outgoingLight = mix(glassC, barCol, bar * .94);
  `);
  mats.mCanopyUnder = new ctx.T.MeshStandardMaterial({color: "#2b624b", roughness: 0.56, metalness: 0.14, side: ctx.T.DoubleSide});
  shade(mats.mCanopyUnder, "canopy-under", `
    float panelX = abs(fract(hkPos.x / 1.15) - .5);
    float panelZ = abs(fract(hkPos.z / 1.45) - .5);
    float rib = max(1. - smoothstep(.045, .115, panelX), 1. - smoothstep(.038, .095, panelZ));
    float mott = .84 + .28 * hsValue(hkPos.xz * .38 + 1.7);
    // Physically calibrated linear RGB (~sRGB #265c45 to #387259) matching shaded emerald skylight soffit in refs/17.jpg & refs/02.jpg!
    vec3 shadeGreen = mix(vec3(.018, .078, .052), vec3(.036, .124, .082), mott * .62);
    vec3 ribCol = vec3(.085, .155, .120);
    outgoingLight = mix(shadeGreen, ribCol, rib * .82);
  `);

  // Clean recessed dark architectural glazing for Atrium small square windows & ground colonnade shops (no opaque blind stripes! #34)
  shade(mats.mGlassInterior, "glass-interior", `
    vec3 n = uN, ray = hsRay();
    vec2 q = ustWallUV(hkPos, n);
    vec2 roomId = floor(vec2(q.x / 2.6, hkPos.y / 3.4));
    float lit = step(.45, hsHash(roomId + 11.));
    vec3 office = mix(vec3(.028,.040,.052), vec3(.22,.19,.14) * (.75 + .45 * hsValue(q * 1.4)), lit);
    vec3 skyTint = vec3(.24,.38,.50) * (.55 + .45 * abs(dot(n, ray)));
    float fres = .18 + .42 * pow(1. - abs(dot(n, ray)), 2.6);
    outgoingLight = mix(office, skyTint, clamp(fres, .16, .54));
  `);

  // 10. SLEEK SMOOTH SATIN-GLOSS SIGNAL-RED LACQUER SUNDIAL STEEL (#a9232a — ZERO dark blotchy clouds! #27, #43, #51)
  shade(mats.mRedBird, "redbird-lacquer", `
    vec3 n = uN, ray = hsRay();
    vec3 refl = ustCoastSky(hkPos, reflect(ray, n));
    float fres = .08 + .46 * pow(1. - abs(dot(n, ray)), 2.5);
    // Clean, refined welded-plate lacquer sheen with subtle fine brush/sheen modulation (ZERO blotchy dark-red patches!)
    float pSub = hsValue(hkPos.xz * 2.2 + hkPos.y * 1.4 + 1.4);
    float micro = hsHash(floor(hkPos.xz * 80. + hkPos.y * 60.)) - .5;
    float toneVar = .94 + .10 * pSub + .02 * micro;
    // Vibrant slightly warm satin signal red in linear RGB calibrated to #a9232a under ACES Filmic (sleek sheen, zero dark blotches!)
    vec3 paint = vec3(.92, .048, .040) * toneVar;
    ${LUM}
    float redLit = mix(max(lum0, .54), lum0, .78);
    // Crisp glossy clear-coat sky specular + subtle warm sun edge highlight
    vec3 spec = refl * vec3(.98, .88, .88) * fres * .36 * hkStrength;
    outgoingLight = paint * redLit + spec;
  `);

  // Glossy satin-enamel sheen on green space-frame canopy & Warren truss (#43)
  shade(mats.mJadeGreen, "jade-steel", `
    vec3 n = uN, ray = hsRay();
    vec3 refl = ustCoastSky(hkPos, reflect(ray, n));
    float fres = .14 + .52 * pow(1. - abs(dot(n, ray)), 2.3);
    outgoingLight *= .94 + .10 * hsValue(hkPos.xz * 3.0 + hkPos.y * 2.0);
    outgoingLight += refl * vec3(.76, .98, .88) * fres * .46 * hkStrength;
  `);

  shade(mats.mAtriumBlue, "atrium-steel", `
    vec3 n = uN, ray = hsRay();
    vec3 refl = ustCoastSky(hkPos, reflect(ray, n));
    float fres = .08 + .36 * pow(1. - abs(dot(n, ray)), 2.8);
    outgoingLight *= .90 + .16 * hsValue(hkPos.xz * 3.0 + hkPos.y * 2.0);
    outgoingLight += refl * fres * .26 * hkStrength;
  `);

  // Razor-sharp high-contrast tubular steel for Atrium barrel-vault skylight:
  // deep crisp steel-navy backlit silhouette looking up against bright sky (19.jpg) + crisp bright painted white lit sides (05.jpg)! (#28, #42)
  shade(mats.mSkylightWhite, "skylight-white", `
    vec3 n = uN, ray = hsRay();
    float lookUp = smoothstep(.02, .45, ray.y);
    float under = smoothstep(.25, -.35, n.y);
    float backlit = clamp(max(under, lookUp * .95), 0., 1.);
    ${LUM}
    vec3 whiteTone = vec3(.86, .89, .92) * max(lum0, .82);
    vec3 backlitTone = vec3(.06, .11, .19) * max(lum0, .75);
    outgoingLight = mix(whiteTone, backlitTone, backlit * .95);
  `);

  // Crisp slatted architectural ventilation louvers (horizontal anodized aluminium blades + shadow recesses — 135°/0°/180°/rooftop AHUs! #47, #50)
  shade(mats.mLouver, "vent-louver", `
    vec3 n = uN, ray = hsRay();
    vec2 q = ustWallUV(hkPos, n);
    float fw = ustFW(q);
    float pitch = .095;
    float fy = fract(q.y / pitch);
    float slat = smoothstep(.18, .36, fy) * (1. - smoothstep(.78, .92, fy));
    float hi = smoothstep(.30, .52, fy) * (1. - smoothstep(.52, .72, fy));
    float mull = 1. - smoothstep(.03, .06 + fw, abs(fract(q.x / 1.2) - .5) * 1.2);
    vec3 base = mix(vec3(.07, .09, .11), vec3(.36, .40, .45), slat);
    base += vec3(.14, .16, .19) * hi;
    base = mix(base, vec3(.28, .32, .36), mull * .85);
    float fres = .10 + .28 * pow(1. - abs(dot(n, ray)), 2.5);
    ${LUM}
    outgoingLight = base * max(lum0, .42) + vec3(.16, .20, .24) * fres * slat;
  `);

  // Satin brushed stainless steel & light silver-grey curtain-wall aluminium mullions (#37, #42, #36)
  street.steel(mats.mSteel, {tint: [0.74, 0.76, 0.78], blur: 0.08, grain: 0.35, key: "hkust-steel"});
  street.steel(mats.mAlumSilver, {tint: [0.64, 0.68, 0.72], blur: 0.12, grain: 0.30, key: "hkust-alum-silver"});
  street.steel(mats.mAlumDark, {tint: [0.24, 0.28, 0.33], blur: 0.14, grain: 0.28, key: "hkust-alum-dark"});

  // Rich polished dark-brown granite Gate monolith with glossy sky reflection & vertical slab seams (18.jpg — #32)
  shade(mats.mGranite, "granite-monolith", `
    vec3 n = uN, ray = hsRay();
    vec2 q = ustWallUV(hkPos, n);
    float fw = ustFW(q), near = 1. - smoothstep(.003, .02, fw);
    float spec = hsHash(floor(q * 190.)) * .6 + hsValue(q * 24.) * .4;
    float seam = (1. - smoothstep(.005, .015 + fw, abs(fract((q.x + 1.0) / 2.05) - .5) * 2.05)) * min(1., .03 / fw + .15);
    vec3 refl = ustCoastSky(hkPos, reflect(ray, n));
    float fres = .14 + .52 * pow(1. - abs(dot(n, ray)), 2.8);
    vec3 stone = vec3(.048, .034, .026) * (.78 + .32 * spec * near + .14 * hsValue(q * 3.5)) * (1. - .55 * seam);
    ${LUM}
    outgoingLight = stone * max(lum0, .55) + refl * vec3(.72, .68, .64) * fres * .46 * hkStrength;
  `);

  // 11. HIGH-GLOSS WET CHARCOAL SLATE ONE-WORLD FOUNTAIN (08.jpg, 09.jpg — #53) & MIRROR-CALM SUNDIAL POOL (ZERO fake ripple rings! #27, #51)
  shade(mats.mSlateWater, "slate-water", `
    vec2 p = hkPos.xz;
    vec3 ray = hsRay();
    float r = length(p - vec2(-31.5, -81.9));
    float wet = smoothstep(12.2, 4.8, r) * .90 + .10 * hsValue(p * .7);
    float ripple = hsValue(p * 3.8) * .5 + hsValue(p * 11.0) * .5;
    vec3 n = normalize(vec3((ripple - .5) * .035, 1., (hsValue(p * 4.2 + 7.) - .5) * .035));
    vec3 refl = ustCoastSky(hkPos, reflect(ray, n));
    float fres = (.22 + .70 * pow(1. - abs(dot(n, ray)), 2.5)) * wet;
    float ringLine = 1. - smoothstep(.02, .085, abs(fract(r / 3.35) - .5) * 3.35);
    float sheen = smoothstep(.30, .85, hsValue(p * 1.4 + 2.0));
    vec3 stone = vec3(.020,.024,.030) * (.76 + .42 * sheen) * (1. - .42 * ringLine);
    outgoingLight = mix(stone, refl * vec3(.68,.76,.84), clamp(fres * hkStrength, .18, .80));
  `);

  shade(mats.mPoolWater, "pool-water", `
    vec2 p = hkPos.xz;
    vec3 ray = hsRay();
    float r = length(p - vec2(${f(SUN_X)}, ${f(SUN_Z)}));
    // Mirror-calm natural reflecting water (ZERO fake concentric ripple circles! #27, #51)
    float breezeX = (hsValue(p * 3.2 + 1.3) - .5) * .014;
    float breezeZ = (hsValue(p * 3.5 + 7.1) - .5) * .014;
    vec3 n = normalize(vec3(breezeX, 1., breezeZ));
    vec3 refl = ustCoastSky(hkPos, reflect(ray, n));
    vec3 redGlow = vec3(.52,.06,.05) * exp(-r * .58) * .45;
    float fres = .24 + .66 * pow(1. - abs(dot(n, ray)), 2.4);
    vec3 water = vec3(.028,.038,.036) * (.90 + .18 * hsValue(p * 1.8)) + redGlow;
    outgoingLight = mix(water, refl * vec3(.78,.84,.88), clamp(fres * hkStrength, .22, .82));
  `);

  // 12. CALM OLIVE-GREEN COASTAL HILLSIDE (100% opaque on all elevated slopes; soft feather ONLY on flat y = 0 outer apron! #46, #55)
  const MAP_EDGE = atlas ? `
    float nEdge = (hsValue(hkPos.xz * .045 + 1.3) - .5) * 10.0 + (hsValue(hkPos.xz * .11 + 5.7) - .5) * 4.0;
    float dEdge = min(min(hkPos.x + 146.0, 228.0 - hkPos.x), min(hkPos.z + 114.0, 154.0 - hkPos.z));
    float boxF = smoothstep(2.0, 19.0, dEdge + nEdge);
    float cSW = smoothstep(286.0, 244.0, hkPos.x + hkPos.z + nEdge);
    float cSE = smoothstep(298.0, 258.0, hkPos.x - hkPos.z + nEdge);
    float cNW = smoothstep(278.0, 240.0, -hkPos.x + hkPos.z + nEdge);
    float cNE = smoothstep(242.0, 204.0, -hkPos.x - hkPos.z + nEdge);
    float fade = boxF * cSW * cSE * cNW * cNE;
    float a = max(fade, smoothstep(.08, .35, hkPos.y));
    outgoingLight = mix(vec3(.014,.032,.041), outgoingLight * .74, smoothstep(.05, .86, a));
    diffuseColor.a = a;
  ` : `
    float nV = (hsValue(hkPos.xz * .038 + 2.1) - .5) * 10.0 + (hsValue(hkPos.xz * .095 + 6.4) - .5) * 4.0;
    float dEdge = min(min(hkPos.x + 168.0, 246.0 - hkPos.x), min(hkPos.z + 134.0, 176.0 - hkPos.z));
    float boxF = smoothstep(2.0, 19.0, dEdge + nV);
    float cSW = smoothstep(308.0, 266.0, hkPos.x + hkPos.z + nV);
    float cSE = smoothstep(314.0, 274.0, hkPos.x - hkPos.z + nV);
    float cNW = smoothstep(298.0, 258.0, -hkPos.x + hkPos.z + nV);
    float cNE = smoothstep(260.0, 222.0, -hkPos.x - hkPos.z + nV);
    float fade = boxF * cSW * cSE * cNW * cNE;
    diffuseColor.a = max(fade, smoothstep(.08, .35, hkPos.y));
  `;

  mats.mHillside.transparent = true;
  mats.mHillside.depthWrite = !atlas;
  shade(mats.mHillside, atlas ? "hillside-map" : "hillside-viewer", `
    vec3 n = uN;
    vec2 p = hkPos.xz + vec2(hkPos.y * .42, -hkPos.y * .36);
    float fw = ustFW(p), near = 1. - smoothstep(.005, .09, fw);
    float macro = hsValue(p * .065 + 1.7);
    float mid = hsValue(p * .36 + 5.2);
    float fine = hsValue(p * 2.6 + 9.4);
    float tuft = hsValue(p * 12.5 + 3.1);
    float blade = (hsHash(floor(p * 165.)) - .5) * .60 + (hsHash(floor(p * 360.)) - .5) * .40;
    float slope = 1. - clamp(n.y, 0., 1.);
    // Rich organic Clear Water Bay woodland floor: dark olive ferns, underbrush tufts, fallen leaf litter & mossy rock (ZERO smooth blurry grass! #46, #55)
    float fern = hsValue(p * 6.8 + 4.2) * .55 + hsValue(p * 24.0 + 1.3) * .45;
    vec3 lush = mix(vec3(.020,.032,.018), vec3(.044,.058,.032), macro * .45 + mid * .55);
    lush = mix(lush, vec3(.064,.074,.038), smoothstep(.42, .82, fine * .50 + fern * .50) * .56);
    vec3 litter = vec3(.066,.054,.034) * (.70 + .60 * tuft);
    lush = mix(lush, litter, smoothstep(.48, .84, mid * .50 + fine * .50) * .46);
    lush *= .72 + .48 * (fern - .32) + near * .38 * blade;
    vec3 mossyRock = mix(vec3(.052,.056,.044), vec3(.092,.092,.072), mid) * (.78 + .42 * fine + near * .30 * blade);
    vec3 col = mix(lush, mossyRock, smoothstep(.28, .64, slope + (mid - .5) * .20));
    col *= .74 + .38 * smoothstep(.18, .86, macro);
    ${LUM}
    outgoingLight = col * lum0;
    ${MAP_EDGE}
  `);

  mats.mLawn.transparent = true;
  mats.mLawn.depthWrite = !atlas;
  shade(mats.mLawn, atlas ? "lawn-map" : "lawn-viewer", `
    vec2 p = hkPos.xz;
    float fw = ustFW(p), near = 1. - smoothstep(.004, .055, fw);
    float m1 = hsValue(p * .16 + 3.), m2 = hsValue(p * 1.6 + 7.), m2b = hsValue(p * 9.5 + 1.5);
    float stalk = hsValue(vec2(p.x * 38.0, p.y * 14.0) + m2 * 3.0);
    float m3 = (hsHash(floor(p * 185.)) - .5) * .60 + (hsHash(floor(p * 390.)) - .5) * .40;
    float stripe = .96 + .05 * sin((p.x + p.y * .4) * 1.25);
    vec3 col = mix(vec3(.036,.058,.026), vec3(.062,.088,.038), m1 * .50 + m2 * .32 + m2b * .18) * stripe;
    col = mix(col, vec3(.082,.094,.048), smoothstep(.58, .90, m2 * .5 + stalk * .5) * .32);
    col *= .88 + .24 * (stalk - .4) + near * .28 * m3;
    ${LUM}
    outgoingLight = col * lum0;
    ${atlas ? `
      vec2 lc = (hkPos.xz - vec2(-22.0, -76.0)) / vec2(102.0, 38.0);
      float nl = (hsValue(hkPos.xz * .06 + 2.2) - .5) * .24;
      float fade = 1. - smoothstep(.58, .98, length(lc) + nl);
      outgoingLight = mix(vec3(.014,.032,.041), outgoingLight * .72, smoothstep(.05, .86, fade));
      diffuseColor.a = smoothstep(.0, .60, fade);
    ` : `
      vec2 vc = (hkPos.xz - vec2(42.0, 18.0)) / vec2(202.0, 150.0);
      float nV = (hsValue(hkPos.xz * .038 + 2.1) - .5) * .18 + (hsValue(hkPos.xz * .095 + 6.4) - .5) * .08;
      float fade = 1. - smoothstep(.75, .99, length(vc) + nV);
      diffuseColor.a = smoothstep(.0, .55, fade);
    `}
  `);

  shade(mats.mSoil, "soil", `
    vec2 p = hkPos.xz;
    float a = hsValue(p * 2.2), b = hsHash(floor(p * 42.));
    vec3 c = vec3(.09,.072,.050) * (.72 + .42 * a + .22 * (b - .5));
    c = mix(c, vec3(.05,.075,.036), smoothstep(.55, .82, hsValue(p * 4.5 + 3.)) * .5);
    ${LUM}
    outgoingLight = c * lum0;
  `);

  // Shared HK_PROPS.weather integration: realistic water runs, dust & subtle tone patches on ALL exterior masonry/concrete/roofs/paving.
  // Explicitly EXEMPTS mWaffleSoffit, mCofferWhite, mAtriumFloor, mSmoothWhite & mTileDark so semi-open colonnade ceilings & Atrium arch walls NEVER black out (#29, #33, #39)!
  function applyWeather(root) {
    if (!window.HK_PROPS || typeof window.HK_PROPS.weather !== "function") return;
    const aged = window.HK_PROPS.weather({hk, ground: Y_PIAZZA, seed: "hkust"});
    aged(mats.mTile, "plaster", {runs: 0.42, foot: 0.30, broad: 0.08, patch: 0.04, top: 0.32, hold: 0.80});
    aged(mats.mTileLight, "plaster", {runs: 0.34, foot: 0.24, broad: 0.06, patch: 0.03, top: 0.28, hold: 0.80});
    aged(mats.mTileWarm, "plaster", {runs: 0.36, foot: 0.30, broad: 0.08, patch: 0.04, top: 0.32, hold: 0.80});
    aged(mats.mConcrete, "concrete", {runs: 0.38, foot: 0.32, broad: 0.09, patch: 0.04, top: 0.36, hold: 0.80});
    aged(mats.mRetaining, "concrete", {runs: 0.52, foot: 0.38, broad: 0.10, patch: 0.04, top: 0.40, hold: 0.80});
    aged(mats.mRoof, "tile", {broad: 0.12, top: 0.50, hold: 0.78});
    aged(mats.mPiazzaPave, "stone", {broad: 0.06, foot: 0.0, top: 0.22, hold: 0.80});
    aged(mats.mPodiumTread, "stone", {broad: 0.05, foot: 0.0, top: 0.18, hold: 0.80});
    aged(mats.mPodiumRiser, "plaster", {runs: 0.20, foot: 0.18, broad: 0.05, hold: 0.80});
    aged.finish(root);
  }

  return {street, shade, DECL, HOLD, applyWeather};
};
