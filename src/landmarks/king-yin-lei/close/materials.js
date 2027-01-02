/* King Yin Lei (景賢里) close-tier metric materials & weathering shaders (Round 2 overhaul).
 * Loaded ONLY in mapExterior & viewer (ZERO distant "map" leakage).
 * Calibrated directly to 2011–2013 Wikimedia Commons & AMO restoration photography (01–07, 41–52):
 *   - Low-saturation warm olive/jade glazed barrel roof tiles with tile variation, groove grime,
 *     scalloped 瓦當/滴水/灰匙 eave mouths, and rhythmic projecting wood rafter tails (43.jpg, 44.jpg, 48.jpg).
 *   - Enriched warm Canton fair-faced red brickwork (225×72 mm) with pale lime mortar, efflorescence & rain runs.
 *   - Metric Suzhou painted lintel friezes (蘇式彩畫額枋), carved swastika terrazzo dado (卍字紋),
 *     and deeply recessed pierced terrazzo balustrades (01.jpg, 05.jpg, 06.jpg, 45.jpg, 48.jpg).
 *   - 1930s irregular rough-hewn HK granite ashlar retaining walls with weep holes & mossy rain runs (42.jpg),
 *     plus coarse aggregate weathered concrete on all North trapezoidal buttresses.
 *   - Daytime sky-reflective heritage window glass over dark curtain-draped shadow interiors, with varied
 *     per-room warm night illumination (06.jpg, 43.jpg, 47.jpg, 48.jpg, 52.jpg).
 *   - Expansion-jointed forecourt concrete slabs (01.jpg), rough gatehouse asphalt (03.jpg),
 *     translucent sky-reflective pool water over caustics mosaic, and crisp Mid-Levels turf/woodland slopes. */
window.kingYinLeiMaterials = function kingYinLeiMaterials(ctx) {
  const { T, hk, M, detail, PLAT_Y, POOL_Y, GF_Y, Y_F1, Y_EAVE, gTerrain } = ctx;
  const street = window.HK_PROPS.street({ hk, detail: detail === "mapExterior" ? "mapExterior" : "viewer" });
  const roadMatMaker = window.HK_PROPS.roadside({ hk, group: gTerrain, seed: "king-yin-lei-road" });
  const night = { value: 0 };

  const DECL = street.STREET + `
    uniform float kylNight;
    vec3 kylN(vec3 v){ return normalize((hkLocal * vec4(v, 0.)).xyz); }
    #define KYL_N kylN(inverseTransformDirection(normal, viewMatrix))
    vec2 kylFace(vec3 p, vec3 n){
      if(abs(n.y) > 0.65) return p.xz;
      vec2 t = normalize(vec2(n.z, -n.x) + vec2(1e-5, 0.));
      return vec2(dot(p.xz, t), p.y);
    }
    float kylFw(vec2 p){ return max(length(fwidth(p)), 1e-4); }
    float kylLum(vec3 outL, vec3 diff){
      return dot(outL, vec3(.299, .587, .114)) / max(dot(diff, vec3(.299, .587, .114)), .015);
    }
    // Deep architectural veranda shadow inside North 1F & 2F colonnade & South 2F recessed gallery (04.jpg, 43.jpg, 41.jpg!)
    float kylVerandaAO(vec3 p){
      float inN = (1. - smoothstep(6.28, 6.52, abs(p.x))) * smoothstep(7.85, 8.28, p.z) * (1. - smoothstep(11.15, 12.10, p.z))
                * smoothstep(6.55, 6.85, p.y) * (1. - smoothstep(14.95, 15.25, p.y));
      float depthN = 1. - smoothstep(8.35, 11.95, p.z);
      float ceil1  = smoothstep(9.2, 11.15, p.y) * (1. - smoothstep(11.20, 11.45, p.y));
      float ceil2  = smoothstep(13.2, 14.95, p.y);
      float aoN = mix(1., .28 + .20 * (1. - depthN) - .10 * max(ceil1, ceil2), inN);
      float inS = (1. - smoothstep(5.60, 6.10, abs(p.x))) * smoothstep(0.80, 1.15, p.z) * (1. - smoothstep(-1.75, -2.25, -p.z))
                * smoothstep(6.55, 6.85, p.y) * (1. - smoothstep(14.95, 15.25, p.y));
      float aoS = mix(1., .54, inS);
      return min(aoN, aoS);
    }
    // Smooth world-space edge fade for perimeter roads & outer embankments melting into dark basemap
    float kylRoadEdge(vec3 p){
      float eEnd = smoothstep(-64.5, -53.5, p.x);
      float wEnd = 1. - smoothstep(26.5, 41.5, p.x);
      return clamp(eEnd * wEnd, 0., 1.);
    }
  `;
  const HOLD = `
    float lum0 = kylLum(outgoingLight, diffuseColor.rgb);
    outgoingLight = mix(outgoingLight, diffuseColor.rgb * lum0, .78);
  `;
  const uniforms = () => ({ ...street.uniforms(), kylNight: night });
  const shade = (material, key, body, extra = "", more = {}) =>
    hk.shader(material, "kyl-" + key, body, { ...uniforms(), ...more }, DECL + extra);

  // -------------------------------------------------------------------------
  // 1. WEATHERED WARM CANTONESE FAIR-FACED RED BRICKWORK (清水紅磚 · 43/48/05/41)
  // -------------------------------------------------------------------------
  const BRICK_BODY = `
    vec3 n = KYL_N;
    vec2 q = kylFace(hkPos, n);
    float fw = kylFw(q), near = 1. - smoothstep(.003, .018, fw);
    vec2 bs = vec2(.225, .072);
    vec2 g = q / bs;
    float row = floor(g.y);
    g.x += mod(row, 2.) * .5 + (hsHash(vec2(row, 3.7)) - .5) * .06;
    vec2 id = vec2(floor(g.x), row), f = fract(g);
    vec2 d = min(f, 1. - f) * bs;
    float jw = .0085;
    float mortar = (1. - smoothstep(jw * .40, jw * .62 + fw * .85, min(d.x, d.y))) * min(1., .014 / fw + .08);

    // Enriched warm Canton orange-red clay palette matching 48.jpg, 43.jpg, 05.jpg
    float h1 = hsHash(id), h2 = hsHash(id + 31.7), h3 = hsHash(id + 73.1);
    vec3 clayA = vec3(.295, .112, .070); // warm Canton orange-terracotta
    vec3 clayB = vec3(.222, .088, .060); // aged kiln russet
    vec3 clayC = vec3(.340, .148, .094); // sunlit pale ochre-red brick
    vec3 clayD = vec3(.158, .068, .048); // dark overfired header brick
    vec3 brick = mix(clayA, clayB, h1);
    brick = mix(brick, clayC, smoothstep(.58, .92, h2) * .72);
    brick = mix(brick, clayD, smoothstep(.82, .98, h3) * .58);

    float grain = (hsValue(q * 72.) - .5) * .13 + (hsHash(floor(q * 240.)) - .5) * .10;
    brick *= 1. + grain * near;
    float mottle = hsValue(q * .45 + 2.3) * .6 + hsValue(q * 1.45 + 9.1) * .4;
    brick *= .84 + .30 * mottle;

    // Pale whitish-grey salt efflorescence patches (clearly visible on left/right wings in 43.jpg & 48.jpg)
    float eff = smoothstep(.62, .88, hsValue(q * vec2(.42, .52) + 17.3) * .65 + hsValue(q * 2.1 + 5.4) * .35);
    brick = mix(brick, vec3(.355, .312, .275), eff * .36);

    vec3 lime = vec3(.335, .315, .282) * (.86 + .24 * hsValue(q * 3.8 + 11.));
    vec3 col = mix(brick, lime, mortar * .84);

    // Rainwater runs falling beneath eaves, waist pent roofs & window sills
    float dripNoise = hsValue(vec2(q.x * 3.8, 4.1)) * .6 + hsValue(vec2(q.x * 13.5, q.y * .22)) * .4;
    float eaveDrop = exp(-max(${(Y_EAVE - 0.15).toFixed(2)} - hkPos.y, 0.) * 1.15) * step(hkPos.y, ${(Y_EAVE + 0.1).toFixed(2)});
    float midDrop  = exp(-max(${(Y_F1 - 0.1).toFixed(2)} - hkPos.y, 0.) * 1.45) * step(hkPos.y, ${(Y_F1 + 0.1).toFixed(2)});
    float wallDrop = exp(-max(${(PLAT_Y + 4.45).toFixed(2)} - hkPos.y, 0.) * 1.6) * step(hkPos.y, ${(PLAT_Y + 4.55).toFixed(2)});
    float streak = smoothstep(.46, .84, dripNoise) * max(max(eaveDrop, midDrop * .75), wallDrop * .65);
    col *= 1. - .32 * streak * step(abs(n.y), .6);

    float hBase = max(hkPos.y - ${PLAT_Y.toFixed(2)}, 0.);
    float damp = exp(-hBase * 1.85) * (.35 + .55 * hsValue(vec2(q.x * 2.7, 7.)));
    col *= 1. - .24 * damp * step(abs(n.y), .6);

    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * mix(.95, 1.05, smoothstep(.2, .85, mottle)) * kylVerandaAO(hkPos);
  `;
  for (const bm of [M.redBrick, M.redBrickDim]) {
    bm.map = null; bm.bumpMap = null; bm.color.set(0xffffff); bm.roughness = 0.89; bm.needsUpdate = true;
    shade(bm, bm === M.redBrick ? "brick-main" : "brick-dim", BRICK_BODY);
  }

  // -------------------------------------------------------------------------
  // 2. GLOSSY GLAZED DEEP EMERALD / JADE-PEACOCK GREEN ROOF TILES (翡翠綠琉璃筒瓦 · 05/04/43/48/44/03)
  //    Rich Shiwan emerald-jade ceramic glaze on BOTH barrel rolls (瓦壟) and
  //    troughs (瓦溝), with glossy cool sky Fresnel glint & natural tile patina.
  // -------------------------------------------------------------------------
  M.greenRoof.map = null; M.greenRoof.bumpMap = null; M.greenRoof.color.set(0xffffff);
  M.greenRoof.roughness = 0.24; M.greenRoof.metalness = 0.06; M.greenRoof.needsUpdate = true;
  shade(M.greenRoof, "green-roof", `
    vec3 n = KYL_N, ray = hsRay();
    vec3 rawDown = vec3(n.x * n.y, n.y * n.y - 1., n.z * n.y);
    vec3 down = length(rawDown) > .02 ? normalize(rawDown) : vec3(0., 0., 1.);
    vec3 along = normalize(cross(n, down));
    vec2 tp = vec2(dot(hkPos, along), dot(hkPos, down));
    vec2 tileSz = vec2(.21, .28);
    vec2 g = tp / tileSz, cell = floor(g), f = fract(g);
    float fw = max(length(fwidth(hkPos)), 1e-4), near = 1. - smoothstep(.016, .085, fw);

    float roll = sin(3.14159 * f.x);
    float lap = 1. - .38 * smoothstep(.74, 1., f.y) * near;
    float groove = smoothstep(.05, .24, f.x) * smoothstep(.05, .24, 1. - f.x);
    float flute = mix(.82, .56 + .52 * roll, near) * mix(.72, 1.0, groove * near + (1. - near));
    float hTile = hsHash(cell), hCourse = hsHash(vec2(cell.x, 5.1)), hVar = hsHash(cell + 41.3);

    // Authentic rich deep emerald / jade-peacock Shiwan ceramic glaze calibrated to 05/43/48/44/03.jpg (G > B > R!)
    vec3 jadeA = vec3(.014, .068, .042); // rich deep emerald-jade glazed barrel tile
    vec3 jadeB = vec3(.026, .098, .062); // sunlit peacock-emerald glaze
    vec3 jadeC = vec3(.007, .038, .024); // deep shaded emerald-jade for shaded tiles & grooves (NEVER grey or cyan!)
    vec3 jadeD = vec3(.040, .114, .074); // weathered brighter jade variation
    vec3 base = mix(jadeA, jadeB, hTile * .60 + hCourse * .40);
    base = mix(base, jadeC, smoothstep(.46, .88, hsValue(tp * .34 + 4.)) * .68);
    base = mix(base, jadeD, smoothstep(.72, .95, hVar) * .50);
    // Keep concave pan troughs (瓦溝) distinctly deep glazed emerald green rather than unglazed grey
    base = mix(jadeC * 1.12, base, mix(.66, groove, near));

    // Subtle weathering patina & rainwater streaks tinted deep emerald so grooves stay glazed green
    float dust = smoothstep(.56, .90, hsValue(tp * .48 + 13.7));
    base = mix(base, vec3(.054, .094, .068), dust * .20);
    float rainRun = smoothstep(.52, .88, hsValue(vec2(tp.x * 1.45, tp.y * .18) + 21.4));
    float grime = smoothstep(.54, .88, hsValue(tp * 1.15 + 29.3)) * (1. - .35 * smoothstep(.45, .95, n.y));
    base = mix(base, vec3(.006, .024, .016), clamp(grime * .36 + rainRun * .22, 0., .42));

    // Curved glazed ceramic normal perturbation + glossy cool sky glint + crisp sun glaze highlight (05.jpg, 43.jpg, 48.jpg!)
    vec3 glazeN = normalize(n + along * (cos(3.14159 * f.x) * .54 * near));
    vec3 refl = hsSoft(hkPos, reflect(ray, glazeN), .036 + .030 * hVar);
    float fres = pow(1. - abs(dot(glazeN, ray)), 2.5);
    vec3 sunH = normalize(normalize(vec3(.45, .82, .35)) - ray);
    float spec = pow(max(dot(glazeN, sunH), 0.), 42.) * (.36 + .64 * pow(max(roll, 0.), 1.2));
    float lum = kylLum(outgoingLight, diffuseColor.rgb);
    vec3 col = base * flute * lap * lum * 1.14;
    col += (refl * vec3(.46, .58, .56) * (.11 + .46 * fres) + vec3(.72, .80, .76) * spec * .50) * (.68 + .55 * hTile) * hkStrength * (1. - .78 * kylNight);
    // Underside of overhanging eaves reads as dark shadowed timber roof soffit boarding, not upside-down tiles!
    if (!gl_FrontFacing || n.y < -.15) {
      float raft = smoothstep(.16, .34, fract(tp.x / .21)) * smoothstep(.16, .34, 1. - fract(tp.x / .21));
      vec3 soff = mix(vec3(.028, .022, .016), vec3(.068, .054, .038), mix(.55, raft, near));
      col = soff * (.78 + .26 * hsValue(tp * 3.5)) * max(lum * .72, .35);
    }
    outgoingLight = col;
  `);

  // Matching glossy emerald-jade ceramic glaze for 3D barrel ribs (瓦壟), ridges, roof beasts & Blender dragons
  const GLAZE_TRIM = `
    vec3 n = KYL_N, ray = hsRay();
    vec2 q = kylFace(hkPos, n);
    float v1 = hsValue(q * 1.8 + hkPos.y * 2.1), v2 = hsValue(q * 7.5 + 3.2);
    vec3 base = mix(vec3(.011, .058, .036), vec3(.026, .096, .060), v1);
    base = mix(base, vec3(.040, .112, .072), smoothstep(.60, .90, v2) * .32);
    base *= 1. - .18 * smoothstep(.58, .90, hsValue(q * 3.4 + 9.2));
    vec3 refl = hsSoft(hkPos, reflect(ray, n), .038);
    float fres = pow(1. - abs(dot(n, ray)), 2.5);
    vec3 sunH = normalize(normalize(vec3(.45, .82, .35)) - ray);
    float spec = pow(max(dot(n, sunH), 0.), 38.);
    outgoingLight = base * kylLum(outgoingLight, diffuseColor.rgb) * 1.12 + (refl * vec3(.45, .56, .54) * (.11 + .44 * fres) + vec3(.70, .78, .74) * spec * .46) * hkStrength * (1. - .78 * kylNight);
  `;
  for (const [gm, key] of [[M.greenTile, "glaze-tile"], [M.greenRidge, "glaze-ridge"], [M.greenAccent, "glaze-accent"]]) {
    gm.color.set(0xffffff); gm.roughness = 0.24; gm.metalness = 0.06; gm.needsUpdate = true;
    shade(gm, key, GLAZE_TRIM);
  }

  // Outer Gatehouse Lotus-Pearl Finial (03.jpg): green-cobalt saddle -> ivory lotus petals -> glossy dark emerald round orb!
  M.finialGate = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.28, metalness: 0.06 });
  const gateFinialBaseY = PLAT_Y + 5.68 + 1.05 + 0.32;
  shade(M.finialGate, "gate-finial", `
    vec3 n = KYL_N, ray = hsRay();
    float h = (hkPos.y - ${gateFinialBaseY.toFixed(2)}) / 1.04;
    vec3 saddle = vec3(.034, .068, .088); // weathered cobalt-jade saddle
    vec3 ivory  = vec3(.58, .55, .49);    // ivory porcelain blooming lotus calyx
    vec3 pearl  = vec3(.018, .072, .058); // deep glossy dark-jade spherical pearl (03.jpg!)
    vec3 base = mix(saddle, ivory, smoothstep(.34, .45, h));
    base = mix(base, pearl, smoothstep(.62, .70, h));
    vec3 refl = hsSoft(hkPos, reflect(ray, n), .045);
    float fres = pow(1. - abs(dot(n, ray)), 2.6);
    outgoingLight = base * kylLum(outgoingLight, diffuseColor.rgb) * 1.06 + refl * vec3(.48, .54, .52) * (.12 + .42 * fres) * hkStrength * (1. - .75 * kylNight);
  `);

  // Scalloped 瓦當 (round green end-tiles), 滴水 (drip tiles) & crisp white lime crescent infill (灰匙 · 43/45/06/03!)
  M.eaveLime = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78 });
  shade(M.eaveLime, "eave-wadang", `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    float fw = kylFw(q), near = 1. - smoothstep(.005, .035, fw);
    float per = .21;
    float u = fract(q.x / per);
    float vPos = fract(q.y / .14);
    // Upper round green glazed 瓦當 disc + crisp white lime mortar crescent + triangular 滴水 shadow rhythm!
    float dx = (u - .5) * 2.0;
    float dy = (vPos - .62) * 2.1;
    float disc = 1. - smoothstep(.52, .68, length(vec2(dx, dy)));
    float rim  = (1. - smoothstep(.46, .58, length(vec2(dx, dy)))) * smoothstep(.26, .38, length(vec2(dx, dy)));
    float drip = 1. - smoothstep(.18, .34, abs(fract(u + .5) - .5) + vPos * .65);
    vec3 limeWhite = vec3(.58, .555, .505) * (.90 + .16 * hsValue(q * 5.));
    vec3 wadangGrn = vec3(.014, .068, .042);
    vec3 shadowGap = vec3(.024, .030, .026);
    vec3 col = mix(limeWhite, wadangGrn, disc * .92);
    col = mix(col, vec3(.036, .110, .070), rim * .48);
    col = mix(col, wadangGrn * .82, drip * .78 * step(vPos, .45));
    // Deep scalloped shadow notch between circular end-tiles
    float notch = smoothstep(.78, .96, abs(dx)) * smoothstep(.35, .85, vPos);
    col = mix(col, shadowGap, notch * .75 * near);
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.06;
  `);

  // -------------------------------------------------------------------------
  // 3. WARM DUSTY PINK-BEIGE SHANGHAI TERRAZZO, PIERCED BALUSTRADES & 卍字紋 DADO
  // -------------------------------------------------------------------------
  const TERRAZZO = (gCol, chipLight, chipDark) => `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    float fw = kylFw(q), near = 1. - smoothstep(.003, .018, fw);
    float grit1 = hsHash(floor(q * 190.)), grit2 = hsHash(floor(q * 85.));
    float mottle = hsValue(q * 1.1 + 4.7) * .6 + hsValue(q * 4.2 + 1.3) * .4;
    vec3 col = vec3(${gCol}) * (.90 + .18 * mottle);
    col = mix(col, vec3(${chipLight}), smoothstep(.74, .92, grit1) * near * .45);
    col = mix(col, vec3(${chipDark}),  smoothstep(.78, .94, grit2) * near * .40);
    float run = smoothstep(.52, .86, hsValue(vec2(q.x * 5.2, q.y * .32) + 8.1));
    col *= 1. - .18 * run * step(abs(n.y), .65);
    col *= mix(1., .76, smoothstep(.55, .95, -n.y));
    float topGrime = smoothstep(.65, .95, n.y) * (.14 + .22 * hsValue(q * 2.8));
    col *= 1. - topGrime;
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.04 * kylVerandaAO(hkPos);
  `;
  M.terrazzo.color.set(0xffffff); M.terrazzo.roughness = 0.78;
  M.terrazzoDk.color.set(0xffffff); M.terrazzoDk.roughness = 0.84;
  // Warm yellow-brown / sandy buff-ochre terrazzo matching columns in 05.jpg, 06.jpg, 43.jpg (ZERO pinkish cast!)
  shade(M.terrazzo, "terrazzo", TERRAZZO(".345, .282, .178", ".52, .455, .325", ".155, .125, .078"));
  shade(M.terrazzoDk, "terrazzo-dk", TERRAZZO(".245, .200, .126", ".40, .345, .240", ".110, .088, .054"));

  // Deeply carved / pierced warm buff-ochre terrazzo balustrade panels (01.jpg, 05.jpg, 48.jpg!)
  M.parapetPan.map = null; M.parapetPan.color.set(0xffffff); M.parapetPan.roughness = 0.82; M.parapetPan.needsUpdate = true;
  shade(M.parapetPan, "parapet-carved", `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    float fw = kylFw(q), near = 1. - smoothstep(.004, .022, fw);
    float cellW = 1.25;
    float u = fract(q.x / cellW);
    float v = fract((q.y - ${PLAT_Y.toFixed(2)} + 4.0) / .84);
    vec3 stone = vec3(.335, .275, .178) * (.90 + .16 * hsValue(q * 2.2));
    vec3 hi    = vec3(.435, .368, .250);
    vec3 voidC = vec3(.050, .044, .036);
    float border = max(step(u, .09) + step(.91, u), step(v, .14) + step(.86, v));
    float du = abs(u - .5), dv = abs(v - .5);
    float centerMed = 1. - smoothstep(.11, .14, length(vec2(du * 1.45, dv * 1.85)));
    float sideSlot  = (1. - smoothstep(.16, .19, abs(du - .28) * 1.6)) * (1. - smoothstep(.20, .24, dv));
    float barCross  = min(smoothstep(.03, .055, abs(dv)), smoothstep(.025, .05, abs(du - .28)));
    float pierce    = clamp(sideSlot * barCross * (1. - border) * (1. - centerMed), 0., 1.);
    float celadonInset = (1. - smoothstep(.05, .07, abs(dv))) * (1. - smoothstep(.06, .08, abs(du - .28))) * (1. - border);
    vec3 col = stone;
    col = mix(col, voidC, pierce * .88);
    col = mix(col, vec3(.14, .21, .21), celadonInset * .58);
    col = mix(col, hi, centerMed * .42 + (1. - smoothstep(.09, .12, min(min(u, 1. - u), min(v, 1. - v)))) * .24);
    float dirt = smoothstep(.46, .84, hsValue(vec2(q.x * 4.5, q.y * .45) + 3.));
    col *= (1. - .20 * dirt) * (1. + near * .09 * (hsHash(floor(q * 170.)) - .5));
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.05;
  `);

  // NW Corridor & Square Pavilion Carved Swastika-Lattice (卍字紋) Warm Yellow-Ochre Terrazzo Dado (06.jpg!)
  M.swastikaDado.color.set(0xffffff); M.swastikaDado.roughness = 0.80; M.swastikaDado.needsUpdate = true;
  shade(M.swastikaDado, "swastika-dado", `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    float fw = kylFw(q), near = 1. - smoothstep(.003, .018, fw);
    float cell = .44;
    vec2 g = fract(vec2(q.x / cell, (q.y - ${PLAT_Y.toFixed(2)}) / cell));
    float barW = .115;
    float outerFrame = max(step(g.x, barW) + step(1. - barW, g.x), step(g.y, barW) + step(1. - barW, g.y));
    float cx = abs(g.x - .5), cy = abs(g.y - .5);
    float crossBar = max(1. - smoothstep(barW * .5, barW * .7, cx), 1. - smoothstep(barW * .5, barW * .7, cy));
    float arm1 = step(.5, g.x) * (1. - smoothstep(barW * .5, barW * .7, abs(g.y - .24)));
    float arm2 = step(g.x, .5) * (1. - smoothstep(barW * .5, barW * .7, abs(g.y - .76)));
    float arm3 = step(.5, g.y) * (1. - smoothstep(barW * .5, barW * .7, abs(g.x - .76)));
    float arm4 = step(g.y, .5) * (1. - smoothstep(barW * .5, barW * .7, abs(g.x - .24)));
    float raised = clamp(outerFrame + crossBar * step(barW, g.x) * step(barW, 1. - g.x) + arm1 + arm2 + arm3 + arm4, 0., 1.);
    float hLocal = hkPos.y - ${PLAT_Y.toFixed(2)};
    raised = max(raised, step(hLocal, .36) + step(1.22, hLocal));
    vec3 terBase = vec3(.330, .268, .172) * (.90 + .16 * hsValue(q * 2.4));
    vec3 terRec  = vec3(.078, .064, .048);
    vec3 col = mix(terRec, terBase, raised);
    col *= 1. + near * .10 * (hsHash(floor(q * 190.)) - .5);
    col *= 1. - .18 * smoothstep(.52, .86, hsValue(vec2(q.x * 4.2, q.y * .4)));
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.05;
  `);

  // -------------------------------------------------------------------------
  // 4. GREY WASHED-GRANITE SHANGHAI PLASTER (水刷石 · Outer Gatehouse, ZERO tie-holes!)
  // -------------------------------------------------------------------------
  const SHANGHAI = (tone) => `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    float fw = kylFw(q), near = 1. - smoothstep(.002, .016, fw);
    float g1 = hsHash(floor(q * 260.)), g2 = hsHash(floor(q * 110.)), v = hsValue(q * 1.6 + 6.);
    vec3 col = vec3(${tone}) * (.90 + .16 * v);
    col += near * (vec3(.075) * (g1 - .5) - vec3(.065) * step(.82, g2));
    float hRoad = max(hkPos.y - ${PLAT_Y.toFixed(2)}, 0.);
    float soot = exp(-hRoad * 1.45) * (.32 + .52 * hsValue(vec2(q.x * 2.2, 5.)));
    float streak = smoothstep(.54, .88, hsValue(vec2(q.x * 5.8, q.y * .25) + 2.)) * .18;
    col *= (1. - .38 * soot) * (1. - streak);
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.04;
  `;
  M.shanghaiPl.color.set(0xffffff); M.shanghaiPl.roughness = 0.88;
  M.shanghaiDk.color.set(0xffffff); M.shanghaiDk.roughness = 0.90;
  shade(M.shanghaiPl, "shanghai-pl", SHANGHAI(".33, .335, .325"));
  shade(M.shanghaiDk, "shanghai-dk", SHANGHAI(".22, .225, .218"));

  // -------------------------------------------------------------------------
  // 5. 1930s IRREGULAR ROUGH-HEWN HK GRANITE ASHLAR RETAINING WALLS (42.jpg, 03.jpg, 07.jpg)
  //    Replaces mechanical grey brick grid with authentic irregular granite blocks,
  //    warm tan/ochre/charcoal stone variation, chiseled relief, rain streaks, moss & weep holes!
  // -------------------------------------------------------------------------
  M.granite.map = null; M.granite.bumpMap = null; M.granite.color.set(0xffffff);
  M.granite.roughness = 0.92; M.granite.side = T.DoubleSide; M.granite.needsUpdate = true;
  shade(M.granite, "granite-rubble-ashlar", `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    float fw = kylFw(q), near = 1. - smoothstep(.004, .026, fw);
    // Variable course heights (0.28..0.44 m) & irregular hand-cut block widths (0.42..0.92 m) — ZERO mechanical brick grid!
    float wy = q.y + .06 * sin(q.y * 4.3 + .8) + .018 * (hsValue(vec2(q.x * 1.8, q.y * 2.5)) - .5);
    float rowH = .34;
    float row = floor(wy / rowH);
    float fy = fract(wy / rowH);
    float blockW = .48 + .38 * hsHash(vec2(row, 13.7));
    float wx = q.x + hsHash(vec2(row, 5.3)) * 2.7 + .022 * (hsValue(vec2(q.x * 2.4, q.y * 3.1)) - .5);
    // Sub-vary individual block lengths along each course
    float gx = wx / blockW;
    float colIdx = floor(gx);
    float fx = fract(gx);
    vec2 id = vec2(colIdx, row);
    // Chiseled irregular mortar joints (wider, deeper, hand-pointed 1930s masonry matching 42.jpg!)
    float dx = min(fx, 1. - fx) * blockW;
    float dy = min(fy, 1. - fy) * rowH;
    float jW = .018 + .009 * hsValue(q * 8.5);
    float joint = (1. - smoothstep(jW * .40, jW * .88 + fw * .85, min(dx, dy))) * min(1., .026 / fw + .14);
    // Subtle raised rock-face pillow shading on each rough-hewn stone block
    float pillow = smoothstep(0., .10, min(dx, dy));
    float chiseled = (hsValue(q * 14. + id * 3.1) - .5) * .20 + (hsHash(floor(q * 110.)) - .5) * .14;

    float h1 = hsHash(id), h2 = hsHash(id + 23.1), h3 = hsHash(id + 57.4);
    vec3 stTan  = vec3(.285, .255, .205); // warm HK weathered buff-tan granite (42.jpg!)
    vec3 stGrey = vec3(.195, .192, .180); // cool weathered grey granite
    vec3 stOchr = vec3(.330, .275, .205); // sunlit iron-stained ochre granite
    vec3 stDark = vec3(.125, .122, .112); // dark wet charcoal granite block
    vec3 col = mix(stTan, stGrey, h1);
    col = mix(col, stOchr, smoothstep(.54, .90, h2) * .72);
    col = mix(col, stDark, smoothstep(.74, .96, h3) * .68);
    col *= (.82 + .24 * pillow) * (1. + near * chiseled);

    // Deep recessed dark-grey weathered lime mortar joints
    vec3 mortarCol = vec3(.062, .058, .052) * (.85 + .30 * hsValue(q * 6.));
    col = mix(col, mortarCol, joint * .90);

    // Periodic dark circular drainage weep holes (排水孔) on tall retaining walls!
    vec2 whCell = vec2(fract(q.x / 2.6) * 2.6 - 1.3, fract((q.y - 1.4) / 2.2) * 2.2 - 1.1);
    float weep = (1. - smoothstep(.045, .062, length(whCell))) * step(1.0, hkPos.y) * step(hkPos.y, ${(PLAT_Y - 0.6).toFixed(2)}) * step(abs(n.y), .5);
    float weepStreak = (1. - smoothstep(.03, .11, abs(whCell.x))) * smoothstep(.0, -1.1, whCell.y) * step(whCell.y, 0.) * step(hkPos.y, ${(PLAT_Y - 0.5).toFixed(2)});
    col = mix(col, vec3(.018, .016, .015), weep * .92);
    col *= 1. - .34 * weepStreak;

    // Dramatic vertical tropical black algae/rain-streaks & lower mossy green dampness
    float stain = smoothstep(.38, .82, hsValue(vec2(q.x * 1.25, q.y * .10) + 5.1) * .62 + hsValue(vec2(q.x * 4.8, q.y * .22)) * .38);
    col *= 1. - .38 * stain * step(abs(n.y), .6);
    float moss = smoothstep(.48, .84, hsValue(q * .85 + 19.)) * exp(-max(hkPos.y, 0.) * .38);
    col = mix(col, vec3(.068, .094, .052), moss * .62);
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.06;
  `);

  // Warm weathered grey granite plinth ashlar for Main Building & Wing bases (replaces stark pure-white plinths! 48.jpg)
  M.plinthGranite.color.set(0xffffff); M.plinthGranite.roughness = 0.88; M.plinthGranite.needsUpdate = true;
  shade(M.plinthGranite, "plinth-granite", `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    float fw = kylFw(q), near = 1. - smoothstep(.003, .018, fw);
    vec2 bs = vec2(.76, .34), g = q / bs;
    float row = floor(g.y); g.x += mod(row, 2.) * .5;
    vec2 id = vec2(floor(g.x), row), f = fract(g), d = min(f, 1. - f) * bs;
    float joint = (1. - smoothstep(.005, .011 + fw, min(d.x, d.y))) * min(1., .016 / fw + .1);
    float h = hsHash(id);
    vec3 col = mix(vec3(.25, .245, .225), vec3(.32, .305, .278), h);
    col *= 1. + near * .14 * (hsHash(floor(q * 180.)) - .5);
    col = mix(col, vec3(.10, .098, .090), joint * .82);
    float damp = exp(-max(hkPos.y - ${PLAT_Y.toFixed(2)}, 0.) * 2.4);
    col *= 1. - .26 * damp;
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.05;
  `);

  // Pale warm-yellow ochre rendered plinth along East interior brick dividing wall (07.jpg!)
  M.plinthYellow.color.set(0xffffff); M.plinthYellow.roughness = 0.90; M.plinthYellow.needsUpdate = true;
  shade(M.plinthYellow, "plinth-yellow", `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    float near = 1. - smoothstep(.003, .018, kylFw(q));
    vec3 col = vec3(.48, .41, .24) * (.88 + .20 * hsValue(q * 1.8 + 4.));
    col *= 1. + near * .09 * (hsHash(floor(q * 170.)) - .5);
    float damp = exp(-max(hkPos.y - ${PLAT_Y.toFixed(2)}, 0.) * 2.2) * (.4 + .5 * hsValue(q * 3.));
    col *= 1. - .34 * damp;
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.04;
  `);

  // -------------------------------------------------------------------------
  // 6. STONE TRIM, COARSE WEATHERED CONCRETE BUTTRESSES, POOL WALL & QUARRY DECK
  // -------------------------------------------------------------------------
  M.stoneTrim.color.set(0xb8b0a0); M.stoneTrim.roughness = 0.85;
  shade(M.stoneTrim, "stone-trim", HOLD + `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n); float fw = kylFw(q), near = 1. - smoothstep(.003, .016, fw);
    float v = hsValue(q * 1.5 + 3.1), fine = hsHash(floor(q * 180.));
    float j = abs(fract(q.x / .95) - .5) * .95;
    float seam = (1. - smoothstep(.003, .007 + fw, j)) * min(1., .01 / fw);
    float grime = smoothstep(.52, .88, hsValue(vec2(q.x * 4.2, q.y * .3) + 7.)) * .18;
    outgoingLight *= (.88 + .18 * v + near * .09 * (fine - .5)) * (1. - .28 * seam) * (1. - grime);
    outgoingLight *= mix(1., .80, smoothstep(.6, .95, -n.y)) * kylVerandaAO(hkPos);
  `);

  // Coarse washed-granite / cast-in-place weathered concrete for North Trapezoidal Buttresses (eye-near-r1.jpg 8°/323°!)
  M.concrete.color.set(0xffffff); M.concrete.roughness = 0.92; M.concrete.needsUpdate = true;
  shade(M.concrete, "concrete-buttress", `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    float fw = kylFw(q), near = 1. - smoothstep(.003, .022, fw);
    float m1 = hsValue(q * .85 + 2.4), m2 = hsValue(q * 3.4 + 9.1);
    float pebble = (hsHash(floor(q * 165.)) - .5) * .24 + (hsValue(q * 34.) - .5) * .16;
    // Horizontal formwork pour joints every 1.15 m + surface weathering
    float lift = 1. - smoothstep(.006, .014 + fw, abs(fract(q.y / 1.15) - .5) * 1.15);
    vec3 col = mix(vec3(.23, .225, .208), vec3(.31, .30, .275), m1 * .6 + m2 * .4);
    col *= 1. + near * pebble;
    col = mix(col, vec3(.10, .098, .090), lift * .65);
    // Vertical tropical black rainwater streaks & heavy mossy dampness near ground foot
    float streak = smoothstep(.42, .84, hsValue(vec2(q.x * 2.6, q.y * .14) + 7.2) * .65 + hsValue(vec2(q.x * 8.2, q.y * .3)) * .35);
    col *= 1. - .34 * streak * step(abs(n.y), .6);
    float moss = smoothstep(.45, .82, hsValue(q * 1.2 + 15.)) * exp(-max(hkPos.y, 0.) * .48);
    col = mix(col, vec3(.085, .108, .062), moss * .58);
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.05;
  `);

  // Weathered taupe-grey rendered stucco for pool lower changing-room wall (no glaring white wall at 98°!)
  M.poolWall.color.set(0xffffff); M.poolWall.roughness = 0.91; M.poolWall.needsUpdate = true;
  shade(M.poolWall, "pool-wall", `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n); float near = 1. - smoothstep(.004, .02, kylFw(q));
    vec3 col = vec3(.31, .30, .275) * (.86 + .22 * hsValue(q * .85 + 2.));
    col *= 1. + near * .11 * (hsValue(q * 48.) - .5);
    float streak = smoothstep(.44, .82, hsValue(vec2(q.x * 2.8, q.y * .16) + 9.2));
    col *= 1. - .28 * streak * step(abs(n.y), .6);
    float lowDamp = exp(-max(hkPos.y - ${POOL_Y.toFixed(2)}, 0.) * .95) * (.38 + .45 * hsValue(q * 2.1));
    col = mix(col, col * vec3(.60, .64, .54), clamp(lowDamp * .58, 0., .58));
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.04;
  `);

  // Heavily weathered dark terracotta/soot-aged quarry roof tiles (51.jpg — eliminates bright orange flat garage tops!)
  M.terraDeck.color.set(0xffffff); M.terraDeck.roughness = 0.92; M.terraDeck.needsUpdate = true;
  shade(M.terraDeck, "terra-deck", `
    vec2 w = hkPos.xz; float fw = kylFw(w), near = 1. - smoothstep(.005, .025, fw);
    vec2 g = w / .32, id = floor(g), f = fract(g);
    vec2 d = min(f, 1. - f) * .32;
    float joint = (1. - smoothstep(.004, .009 + fw, min(d.x, d.y))) * min(1., .014 / fw + .1);
    float h = hsHash(id);
    vec3 tile = mix(vec3(.145, .086, .068), vec3(.108, .068, .056), h);
    float soot = smoothstep(.38, .78, hsValue(w * .75 + 4.) * .6 + hsValue(w * 2.6) * .4);
    tile = mix(tile, vec3(.068, .068, .064), soot * .62);
    tile *= 1. + near * .10 * (hsValue(w * 35.) - .5);
    tile = mix(tile, vec3(.052, .050, .048), joint * .78);
    outgoingLight = tile * kylLum(outgoingLight, diffuseColor.rgb) * 1.04;
  `);

  // -------------------------------------------------------------------------
  // 7. DARK SHADOWED EAVE TIMBER, COMPACT DOUGONG, ESPRESSO WOOD & SUBTLE SUZHOU FRIEZE
  // -------------------------------------------------------------------------
  M.eaveTimber.color.set(0xffffff); M.eaveTimber.roughness = 0.86; M.eaveTimber.needsUpdate = true;
  shade(M.eaveTimber, "eave-rafters", `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    float fw = kylFw(q), near = 1. - smoothstep(.004, .025, fw);
    float rafter = smoothstep(.18, .32, fract(q.x / .21)) * smoothstep(.18, .32, 1. - fract(q.x / .21));
    float grain = hsValue(vec2(q.x * 18., q.y * 4.5));
    // Darkened shadow-umber under-eave timber matching 43.jpg (#34322e..#4d4a46 tucked in eave shadow!)
    vec3 timber = vec3(.145, .112, .078) * (.86 + .18 * hsValue(q * 2.2) + .08 * (grain - .5));
    vec3 shadow = vec3(.048, .038, .028);
    vec3 c = mix(shadow, timber, mix(.66, rafter, near));
    c *= mix(.84, .50, smoothstep(.20, .92, -n.y));
    outgoingLight = c * kylLum(outgoingLight, diffuseColor.rgb) * .88;
  `);

  M.bracketDk.color.set(0xffffff); M.bracketDk.roughness = 0.88; M.bracketDk.needsUpdate = true;
  shade(M.bracketDk, "bracket-dk", `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    vec3 c = vec3(.082, .064, .046) * (.84 + .20 * hsValue(q * 2.4));
    c *= mix(.80, .48, smoothstep(.20, .92, -n.y));
    outgoingLight = c * kylLum(outgoingLight, diffuseColor.rgb) * .84;
  `);

  M.darkWood.color.set(0x362219); M.darkWood.roughness = 0.52;
  shade(M.darkWood, "dark-wood", HOLD + `
    vec3 n = KYL_N, ray = hsRay(); vec2 q = kylFace(hkPos, n);
    float g = hsValue(vec2(q.x * 55., q.y * 4.));
    outgoingLight *= (.88 + .18 * hsValue(q * 3.) + .08 * (g - .5)) * kylVerandaAO(hkPos);
    outgoingLight += hsSoft(hkPos, reflect(ray, n), .12) * (.04 + .18 * pow(1. - abs(dot(n, ray)), 4.)) * hkStrength * (1. - .8 * kylNight);
  `);

  // Refined Desaturated Grey-Blue & Light-Grey Suzhou Painted Friezes (蘇式彩畫額枋 · 06.jpg, 05.jpg, 43.jpg!)
  // Fine elongated beveled grey-blue cartouches, delicate pale-grey hairline chevrons & calm dusty taupe spacers — ZERO loud pink or giant circles!
  M.frieze.map = null; M.frieze.color.set(0xffffff); M.frieze.roughness = 0.82; M.frieze.needsUpdate = true;
  shade(M.frieze, "suzhou-frieze", `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    float fw = kylFw(q), near = 1. - smoothstep(.004, .028, fw);
    float bayW = 1.52;
    float u = fract(q.x / bayW);
    float v = fract((q.y - .40) / .54);
    // Calm muted palette calibrated directly to 06.jpg & 43.jpg (#677172 / #727978 grey-blue + pale ash-grey!)
    vec3 greyBlue   = vec3(.125, .166, .176); // muted slate grey-blue painted panel field
    vec3 greyBlueDk = vec3(.076, .106, .114); // darker slate shadow inside medallion & chevrons
    vec3 paleGrey   = vec3(.345, .360, .354); // delicate pale ash-grey hairline borders & chevrons
    vec3 spacerTaupe = vec3(.215, .188, .168); // quiet dusty warm grey-taupe square divider (NO loud pink!)
    vec3 railStone  = vec3(.255, .218, .162); // warm buff-ochre terrazzo upper/lower fillets

    float rail = step(v, .08) + step(.92, v);
    float divBand = step(u, .085) + step(.915, u);
    // Single small restrained slate-blue circular floral rosette inside the narrow column-head divider (06.jpg!)
    float duDiv = min(u, 1. - u);
    float rosD = length(vec2(duDiv * (bayW / .54), v - .5));
    float rosFill = (1. - smoothstep(.16, .195, rosD)) * divBand;
    float rosRing = (1. - smoothstep(.175, .205, rosD)) * smoothstep(.12, .148, rosD) * divBand;
    float rosDot  = (1. - smoothstep(.05, .075, rosD)) * divBand;

    // Long horizontal panel (u in 0.085..0.915): fine triple V-chevrons (包袱人字細紋) at ends + calm central beveled cartouche (06.jpg!)
    float pu = (u - .085) / .830; // 0..1 across panel
    float cu = abs(pu - .5), cv = abs(v - .5);
    float inPanel = (1. - divBand) * (1. - rail);
    float outerBox = (1. - smoothstep(.016, .034, abs(cv - .37))) * step(cu, .475)
                   + (1. - smoothstep(.010, .022, abs(cu - .475))) * step(cv, .375);
    // Fine triple nested V-chevrons tucked into narrow left/right ends of panel (cu in 0.30..0.46)
    float endChevZone = step(.30, cu) * step(cu, .465) * step(cv, .34);
    float chevPhase = fract((cu - .30) * 18.0 + cv * 1.15);
    float chevLine = (1. - smoothstep(.12, .28, abs(chevPhase - .5))) * endChevZone;
    // Calm central beveled octagonal cartouche (cu <= 0.30) with delicate double pale-grey hairline outline
    float octDist = max(cv / .31, (cu * 1.18 + cv * .48) / .385);
    float octOut  = (1. - smoothstep(.022, .055, abs(octDist - 1.0))) * step(cu, .31);
    float octIn   = (1. - smoothstep(.020, .050, abs(octDist - .82))) * step(cu, .27);
    // Whisper-subtle dark scrolling floral trace inside cartouche (only visible up close, reads calm from afar!)
    float scroll  = (1. - smoothstep(.03, .08, abs(sin(pu * 26.0) * .12 - (v - .5)))) * step(octDist, .74) * near * .38;

    vec3 col = mix(greyBlue, spacerTaupe, clamp(divBand, 0., 1.));
    col = mix(col, greyBlueDk, clamp(endChevZone * .38 + rosFill * .88 + scroll, 0., .88));
    float fineLines = clamp(outerBox * .78 + octOut * .86 + octIn * .55 + chevLine * .72 + rosRing * .72 + rosDot * .45, 0., 1.);
    col = mix(col, paleGrey, fineLines * inPanel + (rosRing * .65 + rosDot * .35) * divBand);
    col = mix(col, railStone, clamp(rail, 0., 1.));

    // Top eave shadow + gentle chalky weathering so it reads as a calm pale grey-blue band from the forecourt!
    float eaveSh = mix(.74, 1.0, smoothstep(.05, .52, 1. - v));
    float wear = .90 + .14 * hsValue(q * 2.8 + 3.) - .10 * smoothstep(.58, .88, hsValue(vec2(q.x * 6., q.y * .6)));
    col *= eaveSh * wear * (1. + near * .05 * (hsHash(floor(q * 180.)) - .5));
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * .94 * mix(.72, 1., kylVerandaAO(hkPos));
  `);

  // -------------------------------------------------------------------------
  // 8. SHARED STREET PAVING, FORECOURT SLABS, GATEHOUSE ASPHALT & MOSAIC FLOOR
  // -------------------------------------------------------------------------
  // Poolside deck & garden walkways -> balanced square flamed granite slabs (no directional stretch!)
  M.paveGrey = street.paving(0x9f9b92, [0.90, 0.90], 1);
  M.graniteStep = street.granite();
  M.chromeSteel = street.steel(new T.MeshStandardMaterial({ color: 0x3a3d40, roughness: 0.30, metalness: 0.88 }), {
    tint: [0.76, 0.78, 0.80], blur: 0.05, wave: 0.02, grain: 0.42, key: "kyl-pool-steel",
  });

  // Cantonese cream-grey mosaic floor with dark geometric bay borders (Inner Courtyard 05.jpg & Hex Pavilion)
  M.courtFloor = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72 });
  shade(M.courtFloor, "court-mosaic", `
    vec2 w = hkPos.xz; float fw = kylFw(w), near = 1. - smoothstep(.003, .016, fw);
    vec2 mg = w / .038, mf = fract(mg), md = min(mf, 1. - mf) * .038;
    float grout = (1. - smoothstep(.002, .005 + fw, min(md.x, md.y))) * near;
    float mh = hsHash(floor(mg));
    vec3 cream = mix(vec3(.50, .48, .44), vec3(.41, .39, .36), mh * .6 + hsValue(w * 1.4) * .4);
    vec2 bg = abs(fract(w / 2.2) - .5) * 2.2;
    float border = (1. - smoothstep(.05, .07 + fw, abs(min(bg.x, bg.y) - .14))) * .65;
    vec3 col = mix(cream, vec3(.20, .205, .20), border);
    col = mix(col, vec3(.27, .26, .24), grout * .45);
    col *= .90 + .16 * hsValue(w * .65 + 7.);
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.04;
  `);

  // Worn Stubbs Road carriageway asphalt via shared HK_PROPS.roadside — solid center + smooth transparent road-end fade!
  function wrapRoadFade(mat0, keySuffix, isEndMat = false) {
    const m = mat0.clone();
    m.transparent = true; m.depthWrite = !isEndMat;
    const prev = mat0.onBeforeCompile, prevKey = mat0.customProgramCacheKey ? mat0.customProgramCacheKey() : "";
    m.userData = { ...mat0.userData };
    m.customProgramCacheKey = () => prevKey + "-kylroad-" + keySuffix + "-" + detail;
    const onMap = detail !== "viewer";
    m.onBeforeCompile = s => {
      if (prev) prev(s);
      s.fragmentShader = s.fragmentShader
        .replace("void main() {", `
          float kylRoadEndA(vec3 p){
            float eEnd = smoothstep(-63.5, -53.5, p.x);
            float wEnd = 1. - smoothstep(28.5, 41.0, p.x);
            return clamp(eEnd * wEnd, 0., 1.);
          }\nvoid main() {`)
        .replace("#include <opaque_fragment>",
          `float kRA = kylRoadEndA(hkPos);` +
          (onMap ? `outgoingLight = mix(vec3(.011, .022, .031), outgoingLight, smoothstep(.05, .95, kRA));` : "") +
          `diffuseColor.a *= kRA;\n#include <opaque_fragment>`);
    };
    return m;
  }
  const baseStubbsAsph = roadMatMaker.asphalt({ along: "x", tone: detail === "viewer" ? 1.08 : 0.86, lane: 3.4 });
  M.stubbsAsphalt = baseStubbsAsph;
  M.stubbsEnd     = wrapRoadFade(baseStubbsAsph, "asph-end", true);
  M.stubbsStepEnd = wrapRoadFade(M.graniteStep, "step-end", true);
  M.stubbsGranEnd = wrapRoadFade(M.granite, "gran-end", true);

  // Forecourt weathered concrete slab paving with crisp expansion joints, repair patches & grit (01.jpg, 06.jpg!)
  M.forecourtPave.color.set(0xffffff); M.forecourtPave.roughness = 0.90; M.forecourtPave.needsUpdate = true;
  shade(M.forecourtPave, "forecourt-concrete", `
    vec2 w = hkPos.xz; float fw = kylFw(w), near = 1. - smoothstep(.004, .028, fw);
    // 2.2 m × 2.2 m cast-concrete expansion joint grid visible across forecourt in 01.jpg & 06.jpg!
    vec2 sg = w / 2.2, sid = floor(sg), sf = fract(sg), sd = min(sf, 1. - sf) * 2.2;
    float ej = (1. - smoothstep(.008, .022 + fw * .8, min(sd.x, sd.y))) * min(1., .03 / fw + .22);
    float slabTone = hsHash(sid) * .16 - .08;
    float n1 = hsValue(w * .22 + 3.), n2 = hsValue(w * .90 + 11.), n3 = hsValue(w * 3.5 + 19.);
    vec3 c = mix(vec3(.095, .096, .094), vec3(.168, .166, .158), n1 * .55 + n2 * .45) * (1. + slabTone);
    // Subtle lighter cement repair patches & rainwater damp darkening (01.jpg, 06.jpg)
    float patchM = smoothstep(.58, .74, hsValue(w * .28 + 27.) * .7 + n2 * .3);
    c = mix(c, vec3(.215, .212, .202) * (.88 + .24 * n3), patchM * .48);
    // Crisp dark expansion joints + fine weathered surface cracks & aggregate speckle
    c = mix(c, vec3(.036, .036, .035), ej * .82);
    c *= 1. + near * (.30 * (hsHash(floor(w * 150.)) - .5) + .22 * (hsValue(w * 42.) - .5));
    float cr = abs(hsValue(w * vec2(1.45, 1.25) + hsValue(w * 4.5) * .28) - .5);
    c *= 1. - .30 * near * (1. - smoothstep(.0015, .005 + fw * .45, cr)) * smoothstep(.52, .78, hsValue(w * .4 + 15.));
    c *= .82 + .26 * hsValue(w * .42 + 6.);
    outgoingLight = c * kylLum(outgoingLight, diffuseColor.rgb) * 1.06;
  `);

  // Coarse dark-charcoal pebbled Hong Kong asphalt for Outer Gatehouse entry ramp (03.jpg — grazing-angle safe multi-scale aggregate!)
  M.asphalt.color.set(0xffffff); M.asphalt.roughness = 0.96; M.asphalt.needsUpdate = true;
  shade(M.asphalt, "gatehouse-asphalt", `
    vec2 w = hkPos.xz; float fw = kylFw(w);
    float coarse = 1. - smoothstep(.08, .42, fw);
    float med    = 1. - smoothstep(.035, .24, fw);
    float fine   = 1. - smoothstep(.012, .10, fw);
    float n1 = hsValue(w * .55 + 5.), n2 = hsValue(w * 2.4 + 17.), n3 = hsValue(w * 9.0 + 3.1);
    // Deep charcoal-blacktop base matching 03.jpg foreground (NEVER light smooth plastic grey!)
    vec3 c = mix(vec3(.020, .021, .024), vec3(.052, .053, .054), n1 * .55 + n2 * .45);
    // Multi-scale crushed granite mineral aggregate chips + bitumen pebbles visible even at grazing angle in 03-r3.jpg!
    float peb    = (hsValue(w * 16. + hsValue(w * 4.5) * .9) - .5) * .72;
    float gravel = (hsValue(w * 34. + hsValue(w * 8.) * .7) - .5) * .68 + (hsHash(floor(w * 38.)) - .5) * .56;
    float grit   = (hsHash(floor(w * 96.)) - .5) * .54;
    float chip   = smoothstep(.72, .93, hsHash(floor(w * 42. + 11.)));
    float chipLg = smoothstep(.80, .96, hsHash(floor(w * 20. + 29.)));
    c *= 1. + coarse * peb + med * gravel + fine * grit;
    c = mix(c, vec3(.165, .162, .154), (chip * med * .52 + chipLg * coarse * .36)); // pale crushed granite flecks
    // Subtle worn dusty wheel-path & dark rainwater mottling
    c *= .72 + .46 * n3;
    float patchDust = smoothstep(.58, .84, hsValue(w * .85 + 23.1) * .6 + n2 * .4);
    c = mix(c, vec3(.082, .081, .079), patchDust * .34);
    outgoingLight = c * kylLum(outgoingLight, diffuseColor.rgb) * 1.04;
  `);

  // -------------------------------------------------------------------------
  // 9. SUNKEN SWIMMING POOL: COBALT MOSAIC BASIN + TRANSLUCENT SKY-REFLECTIVE WATER
  // -------------------------------------------------------------------------
  M.poolTile.map = null; M.poolTile.color.set(0xffffff); M.poolTile.roughness = 0.34; M.poolTile.needsUpdate = true;
  shade(M.poolTile, "pool-mosaic", `
    vec3 n = KYL_N; vec2 q = kylFace(hkPos, n);
    float fw = kylFw(q), near = 1. - smoothstep(.003, .018, fw);
    vec2 g = q / .06, id = floor(g), f = fract(g), d = min(f, 1. - f) * .06;
    float grout = (1. - smoothstep(.002, .006 + fw, min(d.x, d.y))) * min(1., .012 / fw + .14);
    float h = hsHash(id);
    // Natural weathered vintage cobalt/sky ceramic mosaic tiles (toned slightly deeper & richer)
    vec3 tA = vec3(.062, .225, .345);
    vec3 tB = vec3(.115, .315, .435);
    vec3 tC = vec3(.036, .148, .265);
    vec3 col = mix(tA, tB, h);
    col = mix(col, tC, step(.80, hsHash(id + 17.)) * .62);
    col = mix(col, vec3(.42, .52, .56), grout * .76);
    float depth = clamp((1.26 - hkPos.y) / 1.15, 0., 1.);
    col *= mix(vec3(1.), vec3(.62, .86, 1.02), depth * .58);
    float c1 = abs(hsValue(q * 1.6 + hsValue(q * .95) * 1.4) - .5);
    float c2 = abs(hsValue(q * 2.7 - hsValue(q * 1.5) * 1.2 + 7.) - .5);
    float caust = pow(1. - smoothstep(.0, .14, min(c1, c2)), 2.2) * smoothstep(.02, .16, depth);
    col += vec3(.18, .32, .38) * caust * (1. - .8 * kylNight);
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.06;
  `);

  M.poolWater.color.set(0x186a88); M.poolWater.roughness = 0.05; M.poolWater.metalness = 0.08;
  M.poolWater.transparent = true; M.poolWater.opacity = 0.36; M.poolWater.depthWrite = false;
  shade(M.poolWater, "pool-water", `
    vec3 n = KYL_N, ray = hsRay();
    vec2 w = hkPos.xz;
    float r1 = hsValue(w * 2.1 + 1.3) - .5, r2 = hsValue(w * 5.6 + 9.7) - .5, r3 = hsValue(w * 13.5 + 4.1) - .5;
    vec3 wn = normalize(n + vec3(r1 * .065 + r2 * .034 + r3 * .016, 0., (hsValue(w * 2.4 + 7.) - .5) * .065 + r2 * .032));
    vec3 refl = hsSoft(hkPos, reflect(ray, wn), .03);
    float fres = pow(1. - abs(dot(wn, ray)), 2.8);
    vec3 waterTint = mix(vec3(.018, .135, .205), vec3(.048, .225, .305), .5 + .5 * r1);
    float sparkle = pow(max(0., r1 + r2 + .34), 4.0) * .30;
    vec3 col = mix(waterTint, refl * vec3(.82, .94, 1.0), clamp(.26 + .64 * fres, 0., .88));
    col += vec3(.44, .60, .66) * sparkle * hkStrength * (1. - .8 * kylNight);
    float alpha = clamp(.22 + .58 * fres, .20, .82);
    outgoingLight = col * mix(1., .28, kylNight);
    diffuseColor.a = alpha;
  `);

  // -------------------------------------------------------------------------
  // 10. HERO DAYTIME SKY-REFLECTIVE HERITAGE WINDOWS + CURTAIN DEPTH + VARIED NIGHT GLOW
  //     Replaces matte brown daytime panes & uniform bright orange night blocks! (06/43/47/48/52)
  // -------------------------------------------------------------------------
  M.winLattice.color.set(0xffffff); M.winLattice.roughness = 0.14; M.winLattice.metalness = 0.14;
  M.winLattice.emissive.set(0x000000); M.winLattice.emissiveIntensity = 0.0; M.winLattice.needsUpdate = true;
  shade(M.winLattice, "heritage-window", `
    vec3 n = KYL_N, ray = hsRay();
    if(dot(n, ray) > 0.) n = -n;
    vec2 q = kylFace(hkPos, n);
    // Detect dark Chinese timber/iron lattice muntins vs glass panes from latticeWinTex chroma
    // (In linear sRGB: slate-blue glass has b - r*0.65 > 0.14; dark espresso wood muntins <= 0.01)
    float isGlass = smoothstep(.04, .11, diffuseColor.b - diffuseColor.r * .65);
    vec2 pane = floor(q / vec2(.48, .68));
    vec2 tilt = (vec2(hsHash(pane), hsHash(pane + 13.)) - .5) * .065;
    vec3 t = normalize(vec3(n.z, 0., -n.x) + 1e-5);
    vec3 rn = normalize(n + t * tilt.x + vec3(0., tilt.y, 0.));
    vec3 mir = hsStreet(hkPos + vec3(hsHash(pane + 3.) * 19., 0., hsHash(pane + 6.) * 17.), reflect(ray, rn));
    float fres = .24 + .72 * pow(1. - abs(dot(rn, ray)), 3.0);

    // Recessed dark interior room depth with subtle ivory & deep crimson curtain drapes along window edges (47.jpg, 52.jpg!)
    vec2 roomId = vec2(floor((hkPos.x + hkPos.z * .7) / 2.6), floor(hkPos.y / 3.4));
    float roomRnd = hsHash(roomId + 19.3);
    float winU = fract(q.x / 1.15);
    float curtEdge = smoothstep(.24, .06, min(winU, 1. - winU));
    float curtFold = .82 + .26 * sin(winU * 58. + roomRnd * 6.);
    vec3 curtCol = mix(vec3(.24, .22, .18), vec3(.18, .055, .048), step(.62, roomRnd)) * curtFold;
    vec3 darkRoom = vec3(.018, .016, .015) * (.7 + .6 * hsValue(q * 1.4));
    vec3 interior = mix(darkRoom, curtCol * .42, curtEdge * .75);

    // Daytime reflective glass: crisp sky reflection & pane variation layered over shadowed room & curtain hints
    vec3 dayGlass = mix(interior, mir * vec3(.96, 1.04, 1.12), clamp((.32 + .68 * fres) * (.82 + .32 * hsHash(pane + 7.)), .30, .94));
    // Subtle dark espresso painted metal/timber muntins catching low specular rim
    vec3 muntinCol = vec3(.048, .034, .026) * kylLum(outgoingLight, max(diffuseColor.rgb, vec3(.05))) * 1.15;
    muntinCol += hsSoft(hkPos, reflect(ray, n), .14) * vec3(.14, .13, .12) * (.08 + .20 * pow(1. - abs(dot(n, ray)), 3.)) * hkStrength * (1. - .7 * kylNight);

    // Varied per-room warm night illumination (55% softly warm lit, 25% dim amber, 20% dark — NEVER flat orange blocks!)
    float roomLit = smoothstep(.18, .32, roomRnd) * (.22 + .78 * hsHash(roomId + 47.1));
    float vertGrad = .65 + .45 * smoothstep(.1, .85, fract(q.y / 2.4));
    vec3 warmGlow = mix(vec3(.52, .27, .09), vec3(.85, .56, .22), hsHash(roomId + 71.2)) * roomLit * vertGrad;
    warmGlow = mix(warmGlow, warmGlow * vec3(.92, .84, .72) * .72, curtEdge * .65);
    vec3 nightGlass = mix(interior * .45 + mir * .06, warmGlow, smoothstep(.05, .35, roomLit));

    vec3 glassFinal = mix(dayGlass, nightGlass, kylNight);
    float vAO = mix(kylVerandaAO(hkPos), 1., kylNight);
    outgoingLight = mix(muntinCol * vAO, glassFinal * mix(.55, 1., vAO), isGlass);
  `);

  // Auxiliary outer clear sky-glint glass layer (subtle Fresnel glint only, never muddy)
  M.winGlass.color.set(0x2a3b44); M.winGlass.roughness = 0.08; M.winGlass.metalness = 0.10;
  M.winGlass.transparent = true; M.winGlass.opacity = 0.26; M.winGlass.depthWrite = false;
  shade(M.winGlass, "win-glass", `
    vec3 n = KYL_N, ray = hsRay(); if(dot(n, ray) > 0.) n = -n;
    vec2 q = kylFace(hkPos, n);
    vec2 pane = floor(q / vec2(.52, .75));
    vec2 tilt = (vec2(hsHash(pane), hsHash(pane + 9.)) - .5) * .045;
    vec3 t = normalize(vec3(n.z, 0., -n.x) + 1e-5);
    vec3 r = reflect(ray, normalize(n + t * tilt.x + vec3(0., tilt.y, 0.)));
    vec3 mir = hsStreet(hkPos + vec3(hsHash(pane + 3.) * 19., 0., hsHash(pane + 6.) * 17.), r);
    float fres = .10 + .68 * pow(1. - abs(dot(n, ray)), 3.2);
    fres *= mix(1., .12, kylNight);
    vec3 col = mir * vec3(.88, .94, 1.0) * fres;
    float alpha = clamp(fres * .75, .04, .70) * mix(1., .15, kylNight);
    outgoingLight = col / max(alpha, .04);
    diffuseColor.a = alpha;
  `);

  // Painted emerald wrought-iron gates, black iron lanterns, and gilded plaque metal (distinct painted-metal specular!)
  M.greenGate.color.set(0x225a48); M.greenGate.roughness = 0.36; M.greenGate.metalness = 0.56;
  shade(M.greenGate, "green-gate", HOLD + `
    vec3 n = KYL_N, ray = hsRay();
    outgoingLight *= .86 + .24 * hsValue(hkPos.xy * 11. + hkPos.z * 9.);
    outgoingLight += hsSoft(hkPos, reflect(ray, n), .10) * vec3(.18, .28, .22) * (.16 + .42 * pow(1. - abs(dot(n, ray)), 2.8)) * hkStrength * (1. - .7 * kylNight);
  `);
  M.blackIron.color.set(0x1f2224); M.blackIron.roughness = 0.38; M.blackIron.metalness = 0.64;
  shade(M.blackIron, "black-iron", `
    vec3 n = KYL_N, ray = hsRay();
    outgoingLight *= .84 + .28 * hsValue(hkPos.xy * 14. + hkPos.z * 11.);
    outgoingLight += hsSoft(hkPos, reflect(ray, n), .10) * vec3(.22, .23, .24) * (.14 + .38 * pow(1. - abs(dot(n, ray)), 2.8)) * hkStrength * (1. - .7 * kylNight);
  `);
  M.gold.color.set(0xcba344); M.gold.roughness = 0.32; M.gold.metalness = 0.68;
  shade(M.gold, "gold-patina", `
    vec3 n = KYL_N, ray = hsRay();
    vec3 r = hsSoft(hkPos, reflect(ray, n), .08);
    outgoingLight = outgoingLight * .66 + r * vec3(.52, .42, .20) * (.24 + .56 * pow(1. - abs(dot(n, ray)), 2.8)) * hkStrength;
  `);

  // -------------------------------------------------------------------------
  // 11. CRISP SUBTROPICAL LAWN TURF & DEEP MID-LEVELS WOODLAND HILLSIDE SKIRT
  //     Sharp grass-blade & clover texture up close + dark hillside tone blending smoothly into map!
  // -------------------------------------------------------------------------
  M.lawn.map = null; M.lawn.color.set(0xffffff); M.lawn.roughness = 0.96; M.lawn.needsUpdate = true;
  shade(M.lawn, "lawn-turf", `
    vec2 w = hkPos.xz; float fw = kylFw(w), near = 1. - smoothstep(.015, .16, fw);
    float p1 = hsValue(w * .16 + 2.1), p2 = hsValue(w * .56 + 8.4), p3 = hsValue(w * 2.6 + 14.);
    float tuft = hsValue(w * 10.5 + hsValue(w * 3.0) * 1.2);
    float blades = hsValue(w * 28. + hsValue(w * 7.5) * 1.4) * .50 + hsHash(floor(w * 72.)) * .50;
    vec3 olive  = vec3(.062, .096, .034);
    vec3 lush   = vec3(.100, .140, .042);
    vec3 dryBrn = vec3(.128, .098, .050);
    vec3 mossDk = vec3(.032, .056, .022);
    vec3 col = mix(olive, lush, smoothstep(.20, .80, p1 * .52 + p2 * .48));
    float worn = smoothstep(.42, .78, hsValue(w * .32 + 21.7) * .58 + p3 * .42);
    col = mix(col, dryBrn, worn * .72);
    col = mix(col, mossDk, smoothstep(.48, .82, hsValue(w * .48 + 37.)) * .60);
    col *= .64 + .68 * mix(.32 + .38 * tuft, blades, near);
    outgoingLight = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.06;
  `);

  // Keep M.hillSlope alphaMap intact so feathered organic perimeter skirts & road slopes dissolve seamlessly into dark basemap!
  M.hillSlope.color.set(0xffffff); M.hillSlope.roughness = 0.98;
  M.hillSlope.transparent = true; M.hillSlope.depthWrite = false; M.hillSlope.needsUpdate = true;
  const isOnMap = detail !== "viewer";
  shade(M.hillSlope, "hill-slope-feather-" + (isOnMap ? "map" : "view"), `
    vec2 w = hkPos.xz; float fw = kylFw(w), near = 1. - smoothstep(.015, .18, fw);
    float n1 = hsValue(w * .16 + 5.), n2 = hsValue(w * .52 + 17.), n3 = hsValue(w * 2.8 + 3.);
    float tuft = hsValue(w * 11.5 + hsValue(w * 3.4) * 1.3);
    float litter = hsValue(w * 28. + hsValue(w * 8.) * 1.2) * .48 + hsHash(floor(w * 70.)) * .52;
    vec3 scrub = vec3(.028, .048, .022);
    vec3 fern  = vec3(.052, .076, .030);
    vec3 loam  = vec3(.072, .058, .038);
    vec3 moss  = vec3(.020, .036, .016);
    vec3 col = mix(scrub, fern, smoothstep(.22, .78, n1));
    col = mix(col, loam, smoothstep(.46, .80, n2) * .58);
    col = mix(col, moss, smoothstep(.52, .84, n3) * .54);
    col *= .62 + .72 * mix(.30 + .40 * tuft, litter, near);
    // Soft organic mossy alpha breakup driven by alphaMap + ground height drop (ZERO straight slab edge!)
    float noiseEdge = (hsValue(w * .18 + 11.3) - .5) * .28 + (hsValue(w * .65 + 4.7) - .5) * .14;
    float a = clamp(diffuseColor.a + noiseEdge * (1. - diffuseColor.a) * smoothstep(.02, .22, diffuseColor.a), 0., 1.);
    a *= smoothstep(.016, .18, hkPos.y + .06 * n2 + diffuseColor.a * .12);
    vec3 lit = col * kylLum(outgoingLight, diffuseColor.rgb) * 1.02;
    ${isOnMap ? `lit = mix(vec3(.011, .022, .031), lit, smoothstep(.06, .88, a));` : ""}
    outgoingLight = lit;
    diffuseColor.a = a;
  `);

  // Glazed ceramic celadon pots & warm terracotta pots (01.jpg, 04.jpg, 06.jpg, 07.jpg, 48.jpg)
  M.potGreen.color.set(0x638277); M.potGreen.roughness = 0.40;
  shade(M.potGreen, "pot-celadon", HOLD + `
    vec3 n = KYL_N, ray = hsRay();
    outgoingLight *= .88 + .20 * hsValue(hkPos.xy * 7. + hkPos.z * 5.);
    outgoingLight += hsSoft(hkPos, reflect(ray, n), .10) * vec3(.24, .30, .28) * (.10 + .28 * pow(1. - abs(dot(n, ray)), 3.)) * hkStrength * (1. - .7 * kylNight);
  `);
  M.potTerra.color.set(0x9b5a42); M.potTerra.roughness = 0.84;
  shade(M.potTerra, "pot-terra", HOLD + `
    outgoingLight *= .82 + .30 * hsValue(hkPos.xz * 11. + hkPos.y * 8.);
  `);

  // Main Hall interior crimson-gold Shou-medallion carpet (47.jpg, 52.jpg — rich deep shaded hall interior!)
  M.hallRug.color.set(0x581414); M.hallRug.roughness = 0.90;
  shade(M.hallRug, "hall-rug", `
    vec2 w = hkPos.xz;
    float weave = hsValue(w * 28.);
    float rDist = length(w - vec2(0., 5.8));
    float goldRing1 = 1. - smoothstep(.04, .09, abs(rDist - 1.35));
    float goldRing2 = 1. - smoothstep(.03, .07, abs(rDist - .65));
    float borderX = 1. - smoothstep(.05, .10, abs(abs(w.x) - 2.35));
    float borderZ = 1. - smoothstep(.05, .10, abs(abs(w.y - 5.8) - 1.95));
    vec3 c = vec3(.14, .024, .022) * (.86 + .24 * weave);
    c = mix(c, vec3(.34, .24, .08), clamp(goldRing1 * .72 + goldRing2 * .65 + max(borderX, borderZ) * .55, 0., 1.));
    outgoingLight = c * (.58 + .42 * kylNight);
  `);

  return {
    street,
    setNight(on) { night.value = on ? 1 : 0; },
  };
};
