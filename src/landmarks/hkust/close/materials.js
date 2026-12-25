/* HKUST close-tier procedural materials in metres (powered by HK_PROPS.street & makeHKFinishes).
 * All shader outputs are calibrated in LINEAR RGB space under ACES Filmic tone mapping (exposure 1.15)
 * against dated Wikimedia Commons photographs (2005–2022):
 *   - Fine 140x140 mm architectural ceramic mosaic facade tiles + crisp 3.6 m movement joints
 *   - Smooth painted architectural concrete (mSmoothWhite) for round columns — ZERO tile grid!
 *   - Yellow-green ceramic 150 mm tiles under South Piazza green canopy (02.jpg, 17.jpg)
 *   - Warm buff carved sandstone Chinese-science bas-relief wall on West Sundial plinth (17.jpg)
 *   - Continuous dark-green climbing ivy walls along 4/F Atrium balconies (05.jpg)
 *   - Alternating dark charcoal & light grey striped Entrance Colonnade & Atrium paving (11.jpg, 05.jpg)
 *   - Deep 3D-shaded circular concrete coffer waffle ceiling (11.jpg)
 *   - Vivid vermilion orange-red lacquered steel Red Bird Sundial + dark shallow reflection pool (26.jpg, 27.jpg)
 *   - Deep wet charcoal-black slate One-World Fountain basin (08.jpg, 09.jpg)
 *   - Clear Water Bay coastal reflective glazing (sky, clouds, Port Shelter sea — ZERO skyscrapers!)
 *   - Organic noise-feathered coastal hillside blending seamlessly into dark basemap (ZERO rectangular green slab!)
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
      vec3 zenith = vec3(.14,.36,.62);
      vec3 horizon = vec3(.66,.75,.82);
      vec3 sky = mix(horizon, zenith, smoothstep(-.02, .68, y));
      vec2 cuv = r.xz / (.28 + max(y, 0.05));
      float cl = smoothstep(.42, .76, hsValue(cuv * 1.4 + 3.1) * .65 + hsValue(cuv * 3.7 + 8.4) * .35);
      sky = mix(sky, vec3(.90,.92,.94), cl * .56 * smoothstep(.02, .35, y));
      vec3 sea = mix(vec3(.07,.20,.26), vec3(.16,.34,.42), smoothstep(-.45, -.01, y));
      float eastMask = smoothstep(-.2, .45, -r.z);
      vec3 hill = vec3(.08,.15,.07) * (.75 + .45 * hsValue(r.xz * 4.5 + p.xz * .02));
      vec3 below = mix(hill, sea, eastMask);
      return mix(below, sky, smoothstep(-.04, .06, y));
    }
  `;

  const LUM = `float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);`;
  const HOLD = LUM + `outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.78);`;
  const shade = (m, key, body, extra = "") => hk.shader(m, "hkust-" + key, body, street.uniforms(), DECL + extra);

  // 1. FINE ARCHITECTURAL CERAMIC MOSAIC TILE FACADES (140x140 mm hairline grout + 3.6 m expansion joints)
  const TILE_BODY = (tileSz, jointW, baseR, baseG, baseB, groutDark) => `
    vec3 n = uN;
    vec2 q = ustWallUV(hkPos, n);
    float fw = ustFW(q);
    float near = 1. - smoothstep(.006, .055, fw);
    float S = ${f(tileSz)};
    vec2 g = q / S;
    vec2 id = floor(g);
    vec2 d = min(fract(g), 1. - fract(g)) * S;
    float h = hsHash(id + floor(n.xz * 3.) * 13.);
    // Crisp hairline tile grout (fine architectural joints, NOT coarse blocks at 3 m!)
    float grout = (1. - smoothstep(.0022, .0072 + fw, min(d.x, d.y))) * min(1., .014 / fw + .10) * near;
    // Clean 3.6 m expansion / movement joint panels (03.jpg, 12.jpg, 20.jpg)
    vec2 panel = vec2(3.6, 3.6);
    vec2 pg = q / panel;
    vec2 pd = min(fract(pg), 1. - fract(pg)) * panel;
    float pJoint = (1. - smoothstep(.008, ${f(jointW)} + fw, min(pd.x, pd.y))) * min(1., .038 / fw + .22);
    float pTone = hsHash(floor(pg) + floor(n.xz * 2.) * 7.);
    float drift = hsValue(q * .16 + 2.3) * .6 + hsValue(q * .72 + 9.1) * .4;
    float r1 = hsValue(vec2(q.x * 2.8, 1.5)), r2 = hsValue(vec2(q.x * 10.5, q.y * .18));
    float streak = smoothstep(.52, .86, r1 * .55 + r2 * .45) * step(abs(n.y), .65);
    float footDist = min(abs(hkPos.y), abs(hkPos.y - ${f(Y_PIAZZA)}));
    float foot = exp(-footDist * 1.5) * (.42 + .58 * r1) * step(abs(n.y), .65);
    vec3 col = vec3(${f(baseR)}, ${f(baseG)}, ${f(baseB)});
    col *= .93 + .10 * (drift - .5) + .05 * (pTone - .5);
    col *= 1. + near * .055 * (h - .5);
    col *= 1. - ${f(groutDark)} * grout - .36 * pJoint;
    col = mix(col, col * vec3(.82, .80, .75), streak * .26);
    col *= 1. - .18 * foot;
    if(n.y > .72) col *= vec3(.74, .73, .70) * (.86 + .22 * drift);
    if(n.y < -.65) col *= vec3(.86, .84, .82);
    ${LUM}
    outgoingLight = col * lum0;
  `;
  shade(mats.mTile, "tile-main", TILE_BODY(0.145, 0.022, 0.57, 0.575, 0.568, 0.28));
  shade(mats.mTileLight, "tile-light", TILE_BODY(0.145, 0.020, 0.63, 0.635, 0.628, 0.24));
  shade(mats.mTileWarm, "tile-warm", TILE_BODY(0.140, 0.022, 0.49, 0.485, 0.472, 0.30));
  shade(mats.mTileDark, "tile-dark", TILE_BODY(0.140, 0.020, 0.19, 0.20, 0.21, 0.32));
  // Yellow-green ceramic 150 mm facade tiles under South Piazza green canopy (02.jpg, 17.jpg)
  shade(mats.mYellowTile, "yellow-tile", TILE_BODY(0.15, 0.020, 0.46, 0.50, 0.14, 0.32));

  // Smooth architectural white-painted concrete/plaster for round columns & soffit trim (ZERO tile grid!)
  shade(mats.mSmoothWhite, "smooth-white", `
    vec3 n = uN;
    vec2 q = vec2(hkPos.x + hkPos.z, hkPos.y);
    float fw = ustFW(q), near = 1. - smoothstep(.005, .04, fw);
    float subtle = hsValue(q * .9 + 1.4) * .6 + hsValue(q * 3.8 + 4.2) * .4;
    float micro = hsHash(floor(q * 110.)) - .5;
    float baseShadow = exp(-min(abs(hkPos.y), abs(hkPos.y - ${f(Y_PIAZZA)})) * 2.2) * .12;
    vec3 col = vec3(.66, .665, .66) * (.94 + .08 * (subtle - .5) + near * .03 * micro) * (1. - baseShadow);
    ${LUM}
    outgoingLight = col * lum0;
  `);

  // Warm buff carved sandstone Chinese-science bas-relief wall on West Sundial plinth (17.jpg)
  shade(mats.mSandstoneRelief, "sandstone-relief", `
    vec2 rel = hkPos.xz - vec2(${f(SUN_X)}, ${f(SUN_Z)});
    float r = max(length(rel), .5);
    float arc = atan(rel.x, rel.y) * r;
    vec2 q = vec2(arc, hkPos.y - ${f(Y_PIAZZA)});
    float fw = ustFW(q), near = 1. - smoothstep(.004, .04, fw);
    // Stone block courses (1.4 m wide x 0.72 m high panels)
    vec2 bg = vec2(q.x / 1.42, q.y / 0.72);
    vec2 bd = min(fract(bg), 1. - fract(bg)) * vec2(1.42, 0.72);
    float seam = (1. - smoothstep(.005, .016 + fw, min(bd.x, bd.y))) * min(1., .03 / fw + .15);
    // Bas-relief carved motif bands (armillary rings, waves, cloud scrolls & ancient instruments)
    float m1 = hsValue(q * 3.6 + 2.1);
    float m2 = hsValue(vec2(q.x * 8.5, q.y * 6.2) + m1 * 2.4);
    float scroll = sin(q.x * 6.2 + m1 * 4.5) * cos(q.y * 7.4 - m2 * 3.2);
    float relief = smoothstep(-.25, .45, scroll * .5 + (m2 - .5));
    float rimLight = smoothstep(.1, .55, scroll) - smoothstep(-.55, -.1, scroll);
    vec3 sand = mix(vec3(.34, .30, .23), vec3(.52, .47, .37), .45 + .35 * relief + .20 * hsValue(q * .9));
    sand *= 1. + .16 * rimLight * near;
    sand *= 1. + near * .08 * (hsHash(floor(q * 95.)) - .5);
    sand *= 1. - .38 * seam;
    ${LUM}
    outgoingLight = sand * lum0;
  `);

  // Continuous lush 4/F dark-green climbing ivy green wall inside Atrium (05.jpg)
  shade(mats.mIvyWall, "ivy-wall", `
    vec2 q = vec2(hkPos.z, hkPos.y);
    float fw = ustFW(q), near = 1. - smoothstep(.006, .05, fw);
    float c1 = hsValue(q * 2.2 + 1.1);
    float c2 = hsValue(q * 8.5 + 4.7);
    float leaf = hsHash(floor(q * 32.));
    vec3 col = mix(vec3(.028, .062, .022), vec3(.082, .148, .042), c1 * .5 + c2 * .5);
    col = mix(col, vec3(.125, .185, .055), smoothstep(.62, .92, c2) * .45);
    col *= .82 + .36 * near * (leaf - .3);
    ${LUM}
    outgoingLight = col * lum0;
  `);

  // 2. ENTRANCE PIAZZA RADIAL & CONCENTRIC GRANITE PAVING (02.jpg, 12.jpg, 20.jpg, 27.jpg)
  shade(mats.mPiazzaPave, "piazza-pave", `
    vec2 p = hkPos.xz;
    vec2 rel = p - vec2(${f(SUN_X)}, ${f(SUN_Z)});
    float r = length(rel);
    float ang = atan(rel.x, -rel.y);
    float fw = ustFW(p);
    float near = 1. - smoothstep(.006, .06, fw);
    float arcLen = ang * max(r, 1.0);
    vec2 tileCoord = vec2(arcLen / .24, r / .24);
    vec2 tid = floor(tileCoord);
    vec2 td = min(fract(tileCoord), 1. - fract(tileCoord)) * .24;
    float grout = (1. - smoothstep(.004, .012 + fw, min(td.x, td.y))) * min(1., .018 / fw + .12) * near;
    float th = hsHash(tid);
    float ringD = abs(fract((r - 20.2) / 6.2 + .5) - .5) * 6.2;
    float spokePitch = 2.80 / 14.0;
    float spokeD = abs(fract((ang + 1.40) / spokePitch + .5) - .5) * spokePitch * max(r, 1.0);
    float inPiazza = step(19.5, r) * step(r, 51.0) * step(abs(ang), 1.58);
    float isBand = inPiazza * max(
      1. - smoothstep(.30, .35 + fw, ringD),
      1. - smoothstep(.27, .32 + fw, spokeD)
    );
    float patchN = hsValue(p * .22 + 4.1) * .6 + hsValue(p * .95) * .4;
    vec3 buff = mix(vec3(.34,.32,.28), vec3(.47,.44,.39), th * .52 + patchN * .48);
    buff *= 1. + near * .14 * (hsHash(floor(p * 120.)) - .5);
    vec3 charcoal = vec3(.125,.128,.132) * (.84 + .26 * hsHash(floor(p * 2.8)) + .12 * patchN);
    vec3 col = mix(buff, charcoal, isBand);
    col *= 1. - .44 * grout;
    col *= .90 + .16 * hsValue(p * .45 + 11.);
    col *= mix(1., .68, smoothstep(47.2, 49.5, r) * inPiazza);
    ${LUM}
    outgoingLight = col * lum0;
  `);

  // 3. SUNDIAL 6-STEP PODIUM: RADIAL FAN-LAID STONE SETTS TREADS + 110 mm CERAMIC TILED RISERS (17.jpg, 27.jpg)
  shade(mats.mPodiumTread, "podium-tread", `
    vec2 rel = hkPos.xz - vec2(${f(SUN_X)}, ${f(SUN_Z)});
    float r = length(rel);
    float ang = atan(rel.x, rel.y);
    float fw = ustFW(hkPos.xz);
    float near = 1. - smoothstep(.005, .055, fw);
    float row = floor(r / .17);
    float circum = max(8.0, floor(6.2832 * (row + .5) * .17 / .12));
    float colId = floor((ang / 6.2832 + .5) * circum);
    float fr = fract(r / .17);
    float fc = fract((ang / 6.2832 + .5) * circum);
    float d = min(min(fr, 1. - fr) * .17, min(fc, 1. - fc) * .12);
    float grout = (1. - smoothstep(.0035, .010 + fw, d)) * min(1., .018 / fw + .14) * near;
    float h = hsHash(vec2(colId, row));
    float wear = hsValue(hkPos.xz * .85 + 2.1);
    vec3 c = mix(vec3(.35,.34,.31), vec3(.48,.46,.43), h * .65 + wear * .35);
    c *= 1. + near * .14 * (hsHash(floor(hkPos.xz * 140.)) - .5);
    c *= 1. - .48 * grout;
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
    float near = 1. - smoothstep(.004, .045, fw);
    float S = .11;
    vec2 g = q / S;
    vec2 d = min(fract(g), 1. - fract(g)) * S;
    float grout = (1. - smoothstep(.0028, .0085 + fw, min(d.x, d.y))) * min(1., .016 / fw + .16) * near;
    float h = hsHash(floor(g));
    vec3 c = vec3(.52,.51,.48) * (.91 + .16 * (h - .5) + .08 * (hsValue(q * 1.4) - .5));
    c *= 1. - .50 * grout;
    ${LUM}
    outgoingLight = c * lum0;
  `);

  // 4. SEMICIRCULAR DROP-OFF DRIVEWAY RADIAL INTERLOCKING CONCRETE SETTS (17.jpg, 20.jpg, 27.jpg)
  mats.mDriveway = street.setts("hkust-driveway", "#7a7770", [0.24, 0.12], {
    jitter: 0.18, vary: 0.28, gap: 0.010, circle: [SUN_X, SUN_Z], layer: 1,
  });

  // 5. ENTRY COLONNADE & ATRIUM FLOOR: ALTERNATING DARK CHARCOAL & LIGHT GREY STRIPED TILES (11.jpg, 05.jpg)
  shade(mats.mAtriumFloor, "atrium-floor", `
    vec2 p = hkPos.xz;
    float fw = ustFW(p);
    float near = 1. - smoothstep(.005, .045, fw);
    vec2 g = p / .20;
    vec2 d = min(fract(g), 1. - fract(g)) * .20;
    float grout = (1. - smoothstep(.0025, .0075 + fw, min(d.x, d.y))) * min(1., .014 / fw + .10) * near;
    float h = hsHash(floor(g));
    // Broad alternating charcoal-grey and light-grey transverse stripes seen clearly in 11.jpg & 05.jpg!
    float inColonnade = smoothstep(0.0, 4.0, p.y);
    float colStripe = 1. - smoothstep(.78, .86 + fw, abs(fract((p.y + 1.2) / 4.2) - .5) * 4.2);
    float atrBandX = 1. - smoothstep(.58, .66 + fw, abs(fract((p.x + 8.5) / 10.6) - .5) * 10.6);
    float atrBandZ = 1. - smoothstep(.58, .66 + fw, abs(fract((p.y + 2.8) / 8.8) - .5) * 8.8);
    float isBand = mix(max(atrBandX, atrBandZ), colStripe, inColonnade);
    vec3 lightTile = vec3(.34,.335,.325) * (.90 + .16 * h + .10 * hsValue(p * .6));
    vec3 darkTile = vec3(.095,.098,.102) * (.86 + .18 * h);
    vec3 c = mix(lightTile, darkTile, isBand);
    c *= 1. - .38 * grout;
    vec3 ray = hsRay();
    float fres = pow(1. - abs(ray.y), 3.) * .14;
    ${LUM}
    outgoingLight = c * lum0 + vec3(.14,.18,.22) * fres;
  `);

  // 6. 3D-SHADED CIRCULAR CONCRETE COFFER WAFFLE CEILING (11.jpg)
  shade(mats.mWaffleSoffit, "waffle-soffit", `
    vec2 p = hkPos.xz;
    float fw = ustFW(p);
    vec2 cell = fract(p / 1.15) - .5;
    float dist = length(cell * 1.15);
    float coffer = 1. - smoothstep(.38, .44 + fw, dist);
    float innerWall = smoothstep(.26, .42, dist) * coffer;
    float dirShade = clamp(.55 + .45 * dot(normalize(cell + 1e-4), vec2(.65, -.75)), .18, 1.0);
    float ribBevel = smoothstep(.42, .46, dist) * (1. - smoothstep(.47, .52, dist));
    vec3 c = vec3(.52,.525,.53) * (.92 + .08 * hsValue(p * .6));
    c *= mix(1., .42 + .36 * dirShade, coffer);
    c *= 1. - .26 * innerWall * (1. - dirShade);
    c *= 1. + .10 * ribBevel;
    vec2 cid = floor(p / 1.15);
    float lamp = step(.5, 1. - mod(cid.x, 3.)) * step(.5, 1. - mod(cid.y, 3.)) * (1. - smoothstep(.11, .14, dist));
    ${LUM}
    outgoingLight = mix(c * lum0 * 1.15, vec3(1.12, 1.04, .88), lamp * .90);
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

  // 8. CRISP WEATHERED CONCRETE, RETAINING WALL (02.jpg, 270° eye-near! — Finding #21) & FLAT ROOFS (15.jpg, 22.jpg)
  shade(mats.mRetaining, "retaining", `
    vec3 n = uN;
    vec2 q = ustWallUV(hkPos, n);
    float fw = ustFW(q), near = 1. - smoothstep(.003, .030, fw);
    // Crisp cast-in-place board-formed concrete panel seams + tie-rod bolt dimples (sharp at 3 m!)
    float form = (1. - smoothstep(.005, .016 + fw, abs(fract(q.x / 1.8) - .5) * 1.8)) * min(1., .030 / fw);
    float lift = (1. - smoothstep(.005, .016 + fw, abs(fract(q.y / 1.2) - .5) * 1.2)) * min(1., .030 / fw);
    vec2 tc = (fract(vec2(q.x / 1.8, q.y / 1.2)) - .5) * vec2(1.8, 1.2);
    float tie = (1. - smoothstep(.022, .036 + fw, length(tc))) * near;
    // Multi-frequency crisp aggregate grit + granular moss speckles (no blurry low-res smudges!)
    float m1 = hsValue(q * .55 + 3.), m2 = hsValue(vec2(q.x * 2.8, q.y * .45));
    float mossFine = hsValue(q * 7.5 + 1.9) * .55 + hsValue(q * 26.0 + 4.3) * .45;
    float moss = smoothstep(.46, .80, m2 * .50 + mossFine * .50);
    float grit = (hsHash(floor(q * 180.)) - .5) * .60 + (hsHash(floor(q * 420.)) - .5) * .40;
    vec3 c = vec3(.23,.235,.225) * (.80 + .26 * m1 + .10 * (hsValue(q * 4.5) - .5) + near * .24 * grit);
    vec3 mossCol = vec3(.075,.115,.055) * (.75 + .50 * mossFine + near * .22 * grit);
    c = mix(c, mossCol, moss * .58);
    c *= 1. - .38 * max(form, lift) - .42 * tie;
    ${LUM}
    outgoingLight = c * lum0;
  `);

  shade(mats.mConcrete, "concrete", `
    vec3 n = uN;
    vec2 q = ustWallUV(hkPos, n);
    float fw = ustFW(q), near = 1. - smoothstep(.005, .03, fw);
    float a = hsValue(q * .6), b = hsValue(q * 3.5 + 4.);
    vec3 c = vec3(.32,.32,.30) * (.84 + .22 * a + .10 * (b - .5) + near * .14 * (hsHash(floor(q * 110.)) - .5));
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

  // 9. CLEAR WATER BAY COASTAL REFLECTIVE GLAZING + WARM INTERIOR DEPTH (ZERO SKYSCRAPERS!)
  shade(mats.mGlassCurtain, "glass-curtain", `
    vec3 n = uN, ray = hsRay();
    vec2 q = ustWallUV(hkPos, n);
    vec2 pane = floor(vec2(q.x / 1.9, q.y / 2.15));
    float ph = hsHash(pane + 5.);
    vec3 nTilt = normalize(n + vec3(ph - .5, hsHash(pane + 17.) - .5, ph - .5) * .035);
    vec3 refl = ustCoastSky(hkPos, reflect(ray, nTilt));
    float fl = fract((hkPos.y - .4) / 3.6);
    float slab = smoothstep(.04, .12, fl) * (1. - smoothstep(.86, .95, fl));
    float lights = smoothstep(.78, .88, fl) * step(.42, hsHash(vec2(floor(q.x / 2.4), floor(hkPos.y / 3.6))));
    vec3 interior = mix(vec3(.03,.05,.07), vec3(.11,.13,.15) * (.7 + .6 * hsValue(q * .9)), slab);
    interior += vec3(.42,.36,.26) * lights * .40;
    float fres = .36 + .56 * pow(1. - abs(dot(nTilt, ray)), 2.5);
    vec3 tint = vec3(.74,.89,.99) * (.88 + .18 * ph);
    outgoingLight = mix(interior, refl * tint, clamp(fres * hkStrength, .22, .88));
  `);

  shade(mats.mGlassDark, "glass-dark", `
    vec3 n = uN, ray = hsRay();
    vec2 q = ustWallUV(hkPos, n);
    vec2 pane = floor(vec2(q.x / 1.35, q.y / 1.55));
    float ph = hsHash(pane + 9.);
    vec3 nTilt = normalize(n + vec3(ph - .5, hsHash(pane + 23.) - .5, ph - .5) * .03);
    vec3 refl = ustCoastSky(hkPos, reflect(ray, nTilt));
    float lit = step(.60, hsHash(vec2(floor(q.x / 3.2), floor(hkPos.y / 3.6))));
    vec3 room = mix(vec3(.018,.026,.036), vec3(.14,.13,.105) * (.65 + .6 * hsValue(q * 1.4)), lit);
    float fres = .16 + .52 * pow(1. - abs(dot(nTilt, ray)), 2.8);
    outgoingLight = mix(room, refl * vec3(.62,.76,.86), clamp(fres * hkStrength, .10, .64));
  `);

  shade(mats.mGlassInterior, "glass-interior", `
    vec3 n = uN, ray = hsRay();
    vec2 q = ustWallUV(hkPos, n);
    vec2 roomId = floor(vec2(q.x / 2.8, hkPos.y / 3.4));
    float lit = step(.42, hsHash(roomId + 11.));
    float blind = .78 + .22 * sin(hkPos.y * 42.);
    vec3 office = mix(vec3(.035,.048,.062), vec3(.24,.21,.16) * blind * (.75 + .45 * hsValue(q * 1.6)), lit);
    vec3 skyTint = vec3(.18,.30,.40) * (.55 + .45 * abs(dot(n, ray)));
    float fres = .12 + .40 * pow(1. - abs(dot(n, ray)), 3.0);
    outgoingLight = mix(office, skyTint, clamp(fres, .10, .48));
  `);

  // 10. LACQUERED VERMILION ORANGE-RED SUNDIAL STEEL (26.jpg, 17.jpg), SPACEFRAMES, STEEL & GRANITE MONOLITH
  shade(mats.mRedBird, "redbird-lacquer", `
    vec3 n = uN, ray = hsRay();
    vec3 refl = ustCoastSky(hkPos, reflect(ray, n));
    float fres = .08 + .52 * pow(1. - abs(dot(n, ray)), 3.2);
    // Vivid lacquered vermilion orange-red steel matching 26.jpg & 17.jpg!
    vec3 paint = vec3(.78, .088, .016) * (.93 + .12 * hsValue(hkPos.xz * 2.5 + hkPos.y * 1.8));
    ${LUM}
    outgoingLight = paint * lum0 + refl * fres * .36 * hkStrength;
  `);

  shade(mats.mJadeGreen, "jade-steel", `
    vec3 n = uN, ray = hsRay();
    vec3 refl = ustCoastSky(hkPos, reflect(ray, n));
    float fres = .06 + .32 * pow(1. - abs(dot(n, ray)), 3.0);
    outgoingLight *= .90 + .16 * hsValue(hkPos.xz * 3.0 + hkPos.y * 2.0);
    outgoingLight += refl * fres * .20 * hkStrength;
  `);

  shade(mats.mAtriumBlue, "atrium-steel", `
    vec3 n = uN, ray = hsRay();
    vec3 refl = ustCoastSky(hkPos, reflect(ray, n));
    float fres = .06 + .34 * pow(1. - abs(dot(n, ray)), 3.0);
    outgoingLight *= .90 + .16 * hsValue(hkPos.xz * 3.0 + hkPos.y * 2.0);
    outgoingLight += refl * fres * .22 * hkStrength;
  `);

  street.steel(mats.mSteel, {tint: [0.64, 0.66, 0.68], blur: 0.10, grain: 0.45, key: "hkust-steel"});

  // Black polished granite monolith with vertical slab seams & crystal speckle (18.jpg)
  shade(mats.mGranite, "granite-monolith", `
    vec3 n = uN, ray = hsRay();
    vec2 q = ustWallUV(hkPos, n);
    float fw = ustFW(q), near = 1. - smoothstep(.003, .02, fw);
    float spec = hsHash(floor(q * 190.)) * .6 + hsValue(q * 24.) * .4;
    float seam = (1. - smoothstep(.005, .015 + fw, abs(fract((q.x + 1.0) / 2.05) - .5) * 2.05)) * min(1., .03 / fw + .15);
    vec3 refl = ustCoastSky(hkPos, reflect(ray, n));
    float fres = .08 + .46 * pow(1. - abs(dot(n, ray)), 3.5);
    outgoingLight *= (.78 + .32 * spec * near + .14 * hsValue(q * 3.5)) * (1. - .55 * seam);
    outgoingLight += refl * fres * .34 * hkStrength;
  `);

  // 11. DEEP WET CHARCOAL-BLACK SLATE ONE-WORLD FOUNTAIN (08.jpg, 09.jpg) & DARK SHALLOW SUNDIAL POOL (26.jpg, 27.jpg)
  shade(mats.mSlateWater, "slate-water", `
    vec2 p = hkPos.xz;
    vec3 ray = hsRay();
    float r = length(p - vec2(-31.5, -81.9));
    float wet = smoothstep(12.2, 5.2, r) * .84 + .16 * hsValue(p * .7);
    float ripple = hsValue(p * 4.5) * .5 + hsValue(p * 13.0) * .5;
    vec3 n = normalize(vec3((ripple - .5) * .05, 1., (hsValue(p * 5.0 + 7.) - .5) * .05));
    vec3 refl = ustCoastSky(hkPos, reflect(ray, n));
    float fres = (.12 + .66 * pow(1. - abs(dot(n, ray)), 3.0)) * wet;
    // Crisp concentric wet water-channel grooves visible in 08.jpg & 09.jpg
    float ringLine = 1. - smoothstep(.02, .085, abs(fract(r / 3.35) - .5) * 3.35);
    float sheen = smoothstep(.35, .85, hsValue(p * 1.4 + 2.0));
    vec3 stone = vec3(.022,.026,.032) * (.76 + .42 * sheen) * (1. - .45 * ringLine);
    outgoingLight = mix(stone, refl * vec3(.52,.60,.66), clamp(fres * hkStrength, .08, .66));
  `);

  shade(mats.mPoolWater, "pool-water", `
    vec2 p = hkPos.xz;
    vec3 ray = hsRay();
    float r = length(p - vec2(${f(SUN_X)}, ${f(SUN_Z)}));
    float wave = sin(r * 16. + hsValue(p * 5.) * 4.) * .025;
    vec3 n = normalize(vec3(wave, 1., cos(r * 14.) * .025));
    vec3 refl = ustCoastSky(hkPos, reflect(ray, n));
    vec3 redGlow = vec3(.48,.07,.02) * exp(-r * .62) * .48;
    float fres = .16 + .62 * pow(1. - abs(dot(n, ray)), 3.0);
    // Dark shallow olive-charcoal reflection pool matching 26.jpg & 27.jpg (NOT bright turquoise!)
    vec3 water = vec3(.032,.044,.038) * (.85 + .25 * hsValue(p * 2.8)) + redGlow;
    outgoingLight = mix(water, refl * vec3(.66,.74,.78), clamp(fres * hkStrength, .12, .72));
  `);

  // 12. ORGANICALLY CONTOURED DARK-OLIVE COASTAL HILLSIDE & FINE-GRAINED LAWN (Findings #19 & #21!)
  //     - On mapExterior (atlas=true): muted dark coastal olive with organic noise-perturbed rounded contour fading cleanly into dark basemap.
  //     - In viewer (atlas=false): rich darker Clear Water Bay olive-green with organic rounded contour fade (ZERO bright-green rectangular slab on sheet/15/23/07!)
  const MAP_EDGE = atlas ? `
    vec2 uc = (hkPos.xz - vec2(26.0, -4.0)) / vec2(168.0, 102.0);
    float nEdge = (hsValue(hkPos.xz * .045 + 1.3) - .5) * .22 + (hsValue(hkPos.xz * .11 + 5.7) - .5) * .10;
    float radFade = 1. - smoothstep(.62, .96, length(uc) + nEdge);
    float roadCut = 1. - smoothstep(86.0, 95.5, hkPos.z);
    float fade = clamp(radFade * roadCut, 0., 1.);
    outgoingLight = mix(vec3(.014,.032,.041), outgoingLight * .68, smoothstep(.05, .86, fade));
    diffuseColor.a = smoothstep(.0, .62, fade);
  ` : `
    vec2 vc = (hkPos.xz - vec2(42.0, -4.0)) / vec2(196.0, 128.0);
    float nV = (hsValue(hkPos.xz * .038 + 2.1) - .5) * .18 + (hsValue(hkPos.xz * .095 + 6.4) - .5) * .08;
    float fade = 1. - smoothstep(.76, 1.00, length(vc) + nV);
    diffuseColor.a = smoothstep(.0, .55, fade);
  `;

  mats.mHillside.transparent = true;
  mats.mHillside.depthWrite = !atlas;
  shade(mats.mHillside, atlas ? "hillside-map" : "hillside-viewer", `
    vec3 n = uN;
    vec2 p = hkPos.xz;
    float fw = ustFW(p), near = 1. - smoothstep(.006, .08, fw);
    float macro = hsValue(p * .065 + 1.7);
    float mid = hsValue(p * .34 + 5.2);
    float fine = hsValue(p * 2.4 + 9.4);
    float tuft = hsValue(p * 11.5 + 3.1);
    float blade = (hsHash(floor(p * 165.)) - .5) * .60 + (hsHash(floor(p * 360.)) - .5) * .40;
    float slope = 1. - clamp(n.y, 0., 1.);
    vec3 lush = mix(vec3(.026,.056,.020), vec3(.060,.098,.034), macro * .55 + mid * .45);
    lush = mix(lush, vec3(.082,.118,.040), smoothstep(.54, .88, fine * .55 + tuft * .45) * .38);
    lush *= .82 + .32 * (tuft - .35) + near * .26 * blade;
    vec3 earthRock = mix(vec3(.09,.082,.064), vec3(.145,.135,.110), mid) * (.82 + .34 * fine + near * .20 * blade);
    vec3 col = mix(lush, earthRock, smoothstep(.26, .58, slope + (mid - .5) * .20));
    col *= .76 + .34 * smoothstep(.2, .85, macro);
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
    vec3 col = mix(vec3(.034,.070,.022), vec3(.068,.112,.034), m1 * .50 + m2 * .32 + m2b * .18) * stripe;
    col = mix(col, vec3(.092,.112,.042), smoothstep(.58, .90, m2 * .5 + stalk * .5) * .32);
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
      vec2 vc = (hkPos.xz - vec2(42.0, -4.0)) / vec2(194.0, 126.0);
      float nV = (hsValue(hkPos.xz * .038 + 2.1) - .5) * .18 + (hsValue(hkPos.xz * .095 + 6.4) - .5) * .08;
      float fade = 1. - smoothstep(.75, .99, length(vc) + nV);
      diffuseColor.a = smoothstep(.0, .55, fade);
    `}
  `);

  shade(mats.mSoil, "soil", `
    vec2 p = hkPos.xz;
    float a = hsValue(p * 2.2), b = hsHash(floor(p * 42.));
    vec3 c = vec3(.09,.072,.050) * (.72 + .42 * a + .22 * (b - .5));
    c = mix(c, vec3(.05,.09,.035), smoothstep(.55, .82, hsValue(p * 4.5 + 3.)) * .5);
    ${LUM}
    outgoingLight = c * lum0;
  `);

  return {street, shade, DECL, HOLD};
};
