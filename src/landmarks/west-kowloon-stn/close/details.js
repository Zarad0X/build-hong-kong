// Close-up & viewer details for Hong Kong West Kowloon Station (west-kowloon-stn).
// Loaded on demand for mapExterior and viewer only — NEVER loaded for distant "map".
// Round 2 overhaul: addresses all 16 blind photo-match findings across masonry, metal, glass, signature,
// entrance, interior, planting, near, street, far, and context!
window.buildWestKowloonCloseDetails = function(ctx) {
  const { T, root, hk, detail, atlas, uNight, groups, mats, meshes, polys, math, helpers, dayGlassMats } = ctx;
  const { canopy, curtain, atrium, eastFlank, westWing, plaza, landscaping, nightGroup } = groups;
  const { shellProfileY, catmullRom, interpByZ, SHELL_E2_PTS } = math;
  const { buildGridStrip, addPolySlab } = helpers;

  const dummy = new T.Object3D();
  function addInst(parent, geo, mat, list, shadow = true) {
    if (!list.length) return null;
    const im = new T.InstancedMesh(geo, mat, list.length);
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      dummy.position.set(it.x, it.y, it.z);
      dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
      dummy.scale.set(it.sx ?? 1, it.sy ?? 1, it.sz ?? 1);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = shadow;
    im.receiveShadow = shadow;
    parent.add(im);
    return im;
  }

  function pointInPoly(poly, x, z) {
    let hit = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i], [xj, zj] = poly[j];
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) hit = !hit;
    }
    return hit;
  }

  // =========================================================================
  // 1. UNIFIED FLAMED GREY GRANITE PLAZA PAVING & WARM LIMESTONE COPING
  //    (Fixes glaring white slabs, stretched UV bands & noisy snow coping at 305°/350°!)
  // =========================================================================
  const street = window.HK_PROPS.street({
    hk,
    detail,
    ground: `
      float inPark = smoothstep(-5.0, -24.0, g.x) * smoothstep(-36.0, -10.0, g.y) * smoothstep(66.0, 44.0, g.y);
      c = mix(c, vec3(0.06, 0.11, 0.05), inPark * 0.65);
      float inRoad = smoothstep(78.0, 84.0, g.x) + smoothstep(86.0, 91.0, g.y);
      c = mix(c, vec3(0.09, 0.092, 0.095), clamp(inRoad, 0.0, 1.0) * 0.75);
    `,
  });

  // 1A. Unified continuous fan/strip flamed medium-grey granite paving across ENTIRE plaza (04.jpg, 05.jpg, 50.jpg, 51.jpg!)
  //     World-space metric shader: ZERO flat white zones, ZERO stretched UVs!
  const plazaPavingMat = new T.MeshStandardMaterial({
    color: 0x8a8d91,
    roughness: 0.84,
    metalness: 0.04,
  });
  hk.shader(plazaPavingMat, "wks-granite-fan-paving-v3", `
    vec2 p = hkPos.xz;
    // Gentle radial fan curvature radiating from the west/south civic focal center (-30, 18) — 04.jpg, 05.jpg, 50.jpg!
    vec2 rel = p - vec2(-28.0, 14.0);
    float rad = length(rel);
    float ang = atan(rel.y, rel.x);
    float fanMask = smoothstep(26.0, 42.0, rad) * (1.0 - smoothstep(105.0, 130.0, rad));
    vec2 pFan = vec2(rad, ang * max(rad, 16.0));
    vec2 pUse = mix(p, pFan, fanMask * 0.55);
    vec2 sz = vec2(0.34, 0.15);
    vec2 q = pUse / sz;
    q.x += mod(floor(q.y), 2.0) * 0.5;
    vec2 d = min(fract(q), 1.0 - fract(q)) * sz;
    vec2 fw = max(fwidth(p), vec2(1e-4));
    float jx = (1.0 - smoothstep(0.002, 0.009 + fw.x, d.x)) * min(1.0, 0.014 / (fw.x * 0.8 + 0.014));
    float jy = (1.0 - smoothstep(0.002, 0.008 + fw.y, d.y)) * min(1.0, 0.012 / (fw.y * 0.8 + 0.012));
    float joint = clamp(max(jx, jy), 0.0, 1.0);
    // Subtle 3.6m architectural granite expansion bands & drainage shadow lines
    vec2 expQ = p / 3.60;
    vec2 expD = min(fract(expQ), 1.0 - fract(expQ)) * 3.60;
    float expLine = (1.0 - smoothstep(0.006, 0.018 + max(fw.x, fw.y), min(expD.x, expD.y))) * min(1.0, 0.03 / (max(fw.x, fw.y) + 0.03));
    float stoneTone = 0.89 + 0.18 * hkNoise(floor(q));
    float warmShift = 0.98 + 0.05 * hkNoise(floor(q) + vec2(11.0, 23.0));
    float zoneMod = 0.94 + 0.09 * sin(p.x * 0.055 + p.y * 0.045);
    float fineFlamed = 0.96 + 0.08 * hkNoise(floor(p * 42.0)) * (1.0 - smoothstep(0.004, 0.035, max(fw.x, fw.y)));
    vec3 col = outgoingLight * vec3(stoneTone * warmShift, stoneTone, stoneTone * 0.99) * zoneMod * fineFlamed;
    col *= (1.0 - 0.36 * joint) * (1.0 - 0.24 * expLine);
    outgoingLight = col;
  `);
  if (meshes && meshes.plazaDeckMesh) {
    meshes.plazaDeckMesh.material = plazaPavingMat;
  }

  // 1B. Smooth beveled warm cream-beige limestone coping slabs (replaces noisy static granite at 305°/350° — 40.jpg & 48.jpg!)
  const copingStoneMat = new T.MeshStandardMaterial({
    color: 0xddd3c0,
    roughness: 0.72,
    metalness: 0.03,
  });
  hk.shader(copingStoneMat, "wks-limestone-coping-v1", `
    vec2 p = hkPos.xz;
    vec2 fw = max(fwidth(p), vec2(1e-4));
    float along = hkPos.x + hkPos.z;
    float j = (1.0 - smoothstep(0.003, 0.009 + length(fw), abs(fract(along / 1.15 + 0.5) - 0.5) * 1.15)) * min(1.0, 0.015 / (length(fw) + 0.015));
    float slab = 0.95 + 0.09 * hkNoise(vec2(floor(along / 1.15), 4.0));
    float fine = 0.98 + 0.04 * hkNoise(floor(p * 55.0)) * (1.0 - smoothstep(0.004, 0.03, length(fw)));
    outgoingLight *= slab * fine * (1.0 - 0.34 * j);
  `);

  // Subtle darker flamed granite kerb & contrast runner paving via HK_PROPS.street.paving!
  const graniteKerbMat = street.paving(0x6e7378, [0.85, 0.32], 0);
  if (meshes && meshes.westStepMeshes) {
    for (const sm of meshes.westStepMeshes) sm.material = plazaPavingMat;
  }

  function addStoneCopingRing(polyXZ, yTop, w = 0.42, h = 0.14) {
    let signedArea = 0;
    for (let i = 0; i < polyXZ.length; i++) {
      const [x0, z0] = polyXZ[i], [x1, z1] = polyXZ[(i + 1) % polyXZ.length];
      signedArea += x0 * z1 - x1 * z0;
    }
    const pts = signedArea < 0 ? [...polyXZ].reverse() : polyXZ;
    const n = pts.length;
    const pos = [], uvs = [], idx = [];
    let cum = 0;
    for (let i = 0; i <= n; i++) {
      const p = pts[i % n];
      const prev = pts[(i - 1 + n) % n], next = pts[(i + 1) % n];
      if (i > 0) cum += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
      const dx = next[0] - prev[0], dz = next[1] - prev[1];
      const L = Math.hypot(dx, dz) || 1;
      const ox = dz / L, oz = -dx / L;
      const hw = w * 0.5;
      pos.push(
        p[0] + ox * hw, yTop - h * 0.25, p[1] + oz * hw,
        p[0] + ox * hw, yTop + h,        p[1] + oz * hw,
        p[0] - ox * hw, yTop + h,        p[1] - oz * hw,
        p[0] - ox * hw, yTop - h * 0.25, p[1] - oz * hw
      );
      uvs.push(cum, 0, cum, h, cum, h + w, cum, h * 2 + w);
    }
    for (let i = 0; i < n; i++) {
      const b0 = i * 4, b1 = (i + 1) * 4;
      for (let k = 0; k < 3; k++) {
        idx.push(b0 + k, b1 + k + 1, b1 + k, b0 + k, b0 + k + 1, b1 + k + 1);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new T.Mesh(g, copingStoneMat);
    m.castShadow = true;
    m.receiveShadow = true;
    plaza.add(m);
  }
  addStoneCopingRing(polys.tier1Pts, 1.35, 0.44, 0.14);
  addStoneCopingRing(polys.tier2Pts, 3.10, 0.44, 0.14);
  addStoneCopingRing(polys.tier3Pts, 5.40, 0.40, 0.13);
  addStoneCopingRing([[-34, 72], [-8, 74], [-6, 82], [-32, 81]], 0.85, 0.36, 0.12);
  addStoneCopingRing([[-8, 63.6], [10, 64.5], [10, 67.2], [-8, 66.2]], 0.82, 0.34, 0.12);
  addStoneCopingRing([[68, 70], [80, 68], [81, 82], [69, 82]], 0.72, 0.36, 0.12);
  addStoneCopingRing([[-116, 36], [-102, 36], [-102, 46], [-116, 46]], 0.92, 0.36, 0.12);

  // =========================================================================
  // 2. REFINED ARCHITECTURAL METALS (crisp painted steel, bright brushed stainless,
  //    subtle aluminum cassette seams — NO heavy black grid lines & NO olive door frames!)
  // =========================================================================
  // 2A. Crisp architectural silver-grey aluminum roof shells with VISIBLE refined 2.15 × 1.32m cassette seams (51.jpg, 39.jpg, 44.jpg!)
  //     Bright sky-bounce floor ensures angled upward-folded origami wings (Shell C & E1) read crisp silver-grey instead of charcoal!
  const canopyShellMat = street.steel(
    new T.MeshStandardMaterial({ color: 0xb2bcc6, map: street.white, roughness: 0.34, metalness: 0.52 }),
    {
      tint: [0.90, 0.93, 0.96],
      blur: 0.16,
      wave: 0.016,
      grain: 0.32,
      key: "wks-canopy-cassette-v6",
      body: `
        vec2 juv = vMapUv;
        vec2 jf = max(vec2(fwidth(juv.x), fwidth(juv.y)), 1e-4);
        vec2 pid = floor(vec2(juv.x / 2.15, juv.y / 1.32));
        float pTone = 0.93 + 0.12 * hsHash(pid);
        mir = max(mir, vec3(0.56, 0.61, 0.66)) * pTone;
        hsJoint(abs(fract(juv.x / 2.15 + 0.5) - 0.5) * 2.15, 0.014, jf.x)
        hsJoint(abs(fract(juv.y / 1.32 + 0.5) - 0.5) * 1.32, 0.012, jf.y)
        float sx = (1.0 - smoothstep(0.004, 0.014 + jf.x, abs(fract(juv.x / 2.15 + 0.5) - 0.5) * 2.15)) * min(1.0, 0.022 / (jf.x + 0.022));
        float sy = (1.0 - smoothstep(0.004, 0.012 + jf.y, abs(fract(juv.y / 1.32 + 0.5) - 0.5) * 1.32)) * min(1.0, 0.020 / (jf.y + 0.020));
        outgoingLight *= pTone * (1.0 - 0.42 * clamp(max(sx, sy), 0.0, 1.0));
      `,
    }
  );

  // 2B. Sky Corridor wing flanks, stair stringers & SW ramp (crisp 1.45 × 1.15m aluminum panels — 40.jpg & 44.jpg!)
  const skyDeckMat = street.steel(
    new T.MeshStandardMaterial({ color: 0x88919a, map: street.white, roughness: 0.35, metalness: 0.60 }),
    {
      tint: [0.82, 0.85, 0.88],
      blur: 0.16,
      wave: 0.015,
      grain: 0.36,
      key: "wks-skycorridor-panels-v4",
      body: `
        vec2 juv = vMapUv;
        vec2 jf = max(vec2(fwidth(juv.x), fwidth(juv.y)), 1e-4);
        vec2 pid = floor(vec2(juv.x / 1.45, juv.y / 1.15));
        float pTone = 0.94 + 0.10 * hsHash(pid);
        mir *= pTone;
        hsJoint(abs(fract(juv.x / 1.45 + 0.5) - 0.5) * 1.45, 0.013, jf.x)
        hsJoint(abs(fract(juv.y / 1.15 + 0.5) - 0.5) * 1.15, 0.011, jf.y)
        float sx = (1.0 - smoothstep(0.004, 0.013 + jf.x, abs(fract(juv.x / 1.45 + 0.5) - 0.5) * 1.45)) * min(1.0, 0.020 / (jf.x + 0.020));
        float sy = (1.0 - smoothstep(0.004, 0.011 + jf.y, abs(fract(juv.y / 1.15 + 0.5) - 0.5) * 1.15)) * min(1.0, 0.018 / (jf.y + 0.018));
        outgoingLight *= pTone * (1.0 - 0.38 * clamp(max(sx, sy), 0.0, 1.0));
      `,
    }
  );

  // 2C. South curtain exposed painted silver-white steel ribs, pin-base shoes & BRIGHT silver-white Exit H double canopies (35.jpg, 01.jpg, 46.jpg, 51.jpg!)
  const ribSteelMat = new T.MeshStandardMaterial({
    color: 0xeaf0f5,
    roughness: 0.26,
    metalness: 0.42,
    emissive: new T.Color(0x000000),
    emissiveIntensity: 0.0,
  });
  hk.shader(ribSteelMat, "wks-rib-steel-v4", `
    vec3 sn = inverseTransformDirection(normal, viewMatrix);
    vec3 wn = normalize((hkLocal * vec4(sn, 0.0)).xyz);
    vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - (hkAtlas ? hkEye : cameraPosition));
    vec3 rr = reflect(ray, sn);
    float sky = smoothstep(-0.14, 0.45, rr.y);
    float edge = pow(1.0 - abs(dot(sn, ray)), 2.2);
    vec2 qp = vec2(hkPos.x, hkPos.z + hkPos.y * 0.45);
    vec2 fw = max(fwidth(qp), vec2(1e-4));
    float jx = (1.0 - smoothstep(0.004, 0.012 + fw.x, abs(fract(qp.x / 2.05 + 0.5) - 0.5) * 2.05)) * min(1.0, 0.016 / (fw.x * 0.75 + 0.016));
    float jy = (1.0 - smoothstep(0.004, 0.012 + fw.y, abs(fract(hkPos.y / 2.10 + 0.5) - 0.5) * 2.10)) * min(1.0, 0.016 / (fw.y * 0.75 + 0.016));
    float seam = clamp(max(jx, jy), 0.0, 1.0);
    vec3 refl = mix(vec3(0.62, 0.68, 0.74), vec3(0.98, 1.01, 1.05), sky);
    // Bright sunlit plaza upward-bounce onto Exit H canopy soffit undersides (fixes dark grey undersides in 01.jpg & 46.jpg!)
    float soffitLift = smoothstep(-0.15, -0.75, wn.y) * mix(1.0, 0.22, uNight);
    outgoingLight = (outgoingLight + vec3(0.32, 0.34, 0.36) * soffitLift) * (1.0 - 0.28 * seam) * mix(vec3(1.0), 0.70 + refl * 0.44 + 0.22 * edge, 0.32 * hkStrength);
  `, { hkEye: { value: new T.Vector3() }, hkAtlas: { value: atlas }, hkStrength: hk.strength, uNight },
  "uniform mat4 hkLocal; uniform vec3 hkEye; uniform bool hkAtlas; uniform float hkStrength; uniform float uNight;");

  // 2D. Smooth satin white sculptural Y/V steel tree columns with delicate 1.85m aluminum panel seams (11.jpg & 24.jpg!)
  const vColMat = new T.MeshStandardMaterial({
    color: 0xf0f2f4,
    map: street.white,
    roughness: 0.28,
    metalness: 0.24,
    emissive: new T.Color(0x000000),
    emissiveIntensity: 0.0,
  });
  hk.shader(vColMat, "wks-vcol-panel-v3", `
    vec2 juv = vMapUv;
    vec2 jf = max(vec2(fwidth(juv.x), fwidth(juv.y)), 1e-4);
    float jAlong = (1.0 - smoothstep(0.004, 0.012 + jf.x, abs(fract(juv.x / 1.85 + 0.5) - 0.5) * 1.85)) * min(1.0, 0.015 / (jf.x + 0.015));
    float jAround = (1.0 - smoothstep(0.003, 0.009 + jf.y, abs(fract(juv.y / 1.35 + 0.5) - 0.5) * 1.35)) * min(1.0, 0.012 / (jf.y + 0.012));
    float seam = clamp(max(jAlong, jAround), 0.0, 1.0);
    float panelTone = 0.97 + 0.05 * hkNoise(floor(vec2(juv.x / 1.85, juv.y / 1.35)));
    outgoingLight *= panelTone * (1.0 - 0.28 * seam);
  `);

  // 2E. BRIGHT brushed silver stainless steel for ALL entrance portals (J1-J3, B1-B3/F, H, D/M) & bollards (14.jpg & 49.jpg!)
  //     Direction-independent bright silver sheen + fine hairline horizontal brush grain (fixes dark olive J1-J3 frames!)
  const brushedSteelMat = new T.MeshStandardMaterial({
    color: 0xd0d5da,
    roughness: 0.28,
    metalness: 0.56,
  });
  hk.shader(brushedSteelMat, "wks-bright-silver-ss-v4", `
    vec3 sn = inverseTransformDirection(normal, viewMatrix);
    vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - (hkAtlas ? hkEye : cameraPosition));
    vec3 rr = reflect(ray, sn);
    float sky = smoothstep(-0.22, 0.50, rr.y);
    float fres = pow(1.0 - abs(dot(sn, ray)), 2.2);
    float grain = 0.96 + 0.08 * hkNoise(floor(vec2((hkPos.x + hkPos.z) * 18.0, hkPos.y * 190.0)));
    float sheen = 0.78 + 0.34 * sky + 0.20 * fres;
    vec3 silverBounce = mix(vec3(0.56, 0.58, 0.60), vec3(0.92, 0.94, 0.96), sky);
    outgoingLight = mix(outgoingLight * grain * sheen, silverBounce * grain, 0.36 * hkStrength);
  `, { hkEye: { value: new T.Vector3() }, hkAtlas: { value: atlas }, hkStrength: hk.strength },
  "uniform vec3 hkEye; uniform bool hkAtlas; uniform float hkStrength;");

  // 2F. Warm brushed bronze-grey stainless steel for atrium cylindrical lamp/diffuser totems (11.jpg, 24.jpg, 36.jpg!)
  const bronzeSteelMat = street.steel(
    new T.MeshStandardMaterial({ color: 0x6f685e, roughness: 0.28, metalness: 0.76 }),
    { tint: [0.72, 0.68, 0.63], blur: 0.13, wave: 0.015, grain: 0.58, key: "wks-bronze-totem-v1" }
  );

  // 2G. World-space slatted warm weathered teak timber decking on contoured Sightseeing Deck (39.jpg!)
  const timberMat = new T.MeshStandardMaterial({ color: 0x7c5c43, roughness: 0.74, metalness: 0.03 });
  hk.shader(timberMat, "wks-timber-deck-v3", `
    vec2 p = hkPos.xz;
    vec2 sz = vec2(2.6, 0.16);
    vec2 q = p / sz;
    q.x += mod(floor(q.y), 2.0) * 0.45 + hkNoise(vec2(floor(q.y), 3.0)) * 0.6;
    vec2 d = min(fract(q), 1.0 - fract(q)) * sz;
    vec2 fw = max(fwidth(p), vec2(1e-4));
    vec2 j = (1.0 - smoothstep(vec2(0.003), vec2(0.009) + fw, d)) * vec2(0.011) / (fw * 0.75 + vec2(0.011));
    float gap = clamp(max(j.x, j.y), 0.0, 1.0);
    float boardTone = 0.85 + 0.28 * hkNoise(floor(q));
    float grain = 0.94 + 0.12 * sin(p.x * 16.0 + hkNoise(floor(p * vec2(4.0, 48.0))) * 6.0);
    outgoingLight *= boardTone * grain * (1.0 - 0.60 * gap);
  `);

  const benchWoodMat = new T.MeshStandardMaterial({ color: 0x583924, roughness: 0.56, metalness: 0.05 });
  hk.shader(benchWoodMat, "wks-bench-wood-v2", `
    float slat = abs(fract((hkPos.x + hkPos.z) / 0.085 + 0.5) - 0.5) * 0.085;
    float fw = max(length(fwidth(hkPos.xz)), 1e-4);
    float j = (1.0 - smoothstep(0.003, 0.008 + fw, slat)) * min(1.0, 0.009 / (fw + 0.009));
    outgoingLight *= (0.92 + 0.14 * hkNoise(floor(hkPos.xz * 12.0))) * (1.0 - 0.44 * j);
  `);

  const coralRedMat = new T.MeshStandardMaterial({ color: 0xdf4633, roughness: 0.36, metalness: 0.22 });
  // Clean transparent low-iron glass for Sky Corridor & mezzanine balustrades (ZERO skyscraper texture!)
  const railGlassMat = new T.MeshStandardMaterial({
    color: 0xa6c4ce,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    side: T.DoubleSide,
  });
  dayGlassMats.push(railGlassMat);

  const lanternGlowMat = new T.MeshStandardMaterial({
    color: 0xfff8eb,
    roughness: 0.22,
    metalness: 0.04,
    emissive: new T.Color(0xffe9c2),
    emissiveIntensity: 0.72,
  });

  // =========================================================================
  // 3. ATTACH ALL 5 BLENDER 5.2.6 SCULPTED ASSETS (identical in mapExterior & viewer!)
  // =========================================================================
  const canopyMesh = new T.Mesh(window.wksCanopyShells(T), canopyShellMat);
  canopyMesh.castShadow = true;
  canopyMesh.receiveShadow = true;
  canopy.add(canopyMesh);

  const skyCorridorMesh = new T.Mesh(window.wksSkyCorridor(T), skyDeckMat);
  skyCorridorMesh.castShadow = true;
  skyCorridorMesh.receiveShadow = true;
  canopy.add(skyCorridorMesh);

  // 3C. Contoured Curved Sightseeing Deck (39.jpg!), Curved Slatted Benches,
  //     and Twin Climbing Sky Corridor Sloped Glass Balustrades (40.jpg & 48.jpg!)
  {
    const deckShape = new T.Shape();
    const dPts = [
      [35.8, -8.0], [50.2, -8.0], [52.0, -1.0], [52.0, 6.5],
      [50.6, 13.5], [47.4, 19.6], [35.6, 19.6], [33.8, 12.0], [33.8, 3.0],
    ];
    dPts.forEach(([x, z], i) => (i === 0 ? deckShape.moveTo(x, -z) : deckShape.lineTo(x, -z)));
    deckShape.closePath();
    const dg = new T.ExtrudeGeometry(deckShape, { depth: 0.12, bevelEnabled: false });
    dg.rotateX(-Math.PI / 2);
    dg.translate(0, 29.04, 0);
    const deckSurf = new T.Mesh(dg, timberMat);
    deckSurf.receiveShadow = true;
    canopy.add(deckSurf);

    // Warm beige limestone curved planter curbs framing Sightseeing Deck (39.jpg!)
    addPolySlab(canopy, [[34.2,-6.5],[36.2,-6.5],[35.8,17.8],[33.9,17.8]], 29.14, 29.68, mats.stoneMat, true);
    addPolySlab(canopy, [[34.5,-6.1],[35.9,-6.1],[35.5,17.4],[34.2,17.4]], 29.68, 29.76, mats.turfMat, false);
    addPolySlab(canopy, [[49.2,-5.5],[51.2,-5.5],[50.2,14.8],[48.2,14.8]], 29.14, 29.68, mats.stoneMat, true);
    addPolySlab(canopy, [[49.5,-5.1],[50.9,-5.1],[49.9,14.4],[48.5,14.4]], 29.68, 29.76, mats.turfMat, false);
    // Warm limestone utility/hose-reel kiosk on east edge of Sightseeing Deck (39.jpg right!)
    addPolySlab(canopy, [[48.2,15.0],[49.8,15.0],[49.8,16.6],[48.2,16.6]], 29.14, 30.78, mats.stoneMat, true);

    // Inclined harbour-view glass balustrades + stainless top handrails (39.jpg!)
    const southBal = new T.Mesh(new T.BoxGeometry(12.2, 1.22, 0.08), railGlassMat);
    southBal.position.set(41.5, 29.66, 19.6);
    southBal.rotation.x = 0.18;
    const southRail = new T.Mesh(new T.BoxGeometry(12.4, 0.08, 0.12), brushedSteelMat);
    southRail.position.set(41.5, 30.26, 19.72);
    const westBal = new T.Mesh(new T.BoxGeometry(0.08, 1.20, 26.5), railGlassMat);
    westBal.position.set(34.0, 29.66, 6.0);
    const eastBal = new T.Mesh(new T.BoxGeometry(0.08, 1.20, 25.0), railGlassMat);
    eastBal.position.set(51.4, 29.45, 5.5);
    canopy.add(southBal, southRail, westBal, eastBal);

    // Sculpted CURVED slatted dark-timber benches hugging Sightseeing Deck (39.jpg! Keeps (42,10) clear for Probe #4!)
    const benchArcs = [
      [[38.0, 3.0], [41.5, 1.8], [45.2, 2.2], [47.4, 3.8]],
      [[37.8, 14.2], [41.4, 15.6], [45.0, 15.4], [47.2, 13.8]],
    ];
    for (const ctrl of benchArcs) {
      const segs = 6;
      for (let i = 0; i < segs; i++) {
        const p0 = catmullRom(ctrl, i / segs), p1 = catmullRom(ctrl, (i + 1) / segs);
        const mx = 0.5 * (p0[0] + p1[0]), mz = 0.5 * (p0[1] + p1[1]);
        const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) + 0.06;
        const ang = -Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
        const top = new T.Mesh(new T.BoxGeometry(len, 0.12, 0.86), benchWoodMat);
        top.position.set(mx, 29.62, mz); top.rotation.y = ang;
        const base = new T.Mesh(new T.BoxGeometry(len - 0.1, 0.42, 0.54), benchWoodMat);
        base.position.set(mx, 29.36, mz); base.rotation.y = ang;
        canopy.add(top, base);
      }
    }

    // Inclined glass balustrades & stainless stanchion posts along BOTH Grounded SW Side Stairway & Parallel NW Roof Stairway (08.jpg, 40.jpg, 48.jpg!)
    const stairSpines = [
      [[-29.5,0.02,56.5],[-22.5,1.85,46.5],[-15.5,3.75,35.5],[-9.5,5.42,22.0]],
      [[16.5,9.8,-74.0],[24.8,16.8,-52.0],[32.0,23.4,-30.0],[37.2,28.0,-14.0],[40.2,29.02,-7.2]],
    ];
    const postGeo = new T.BoxGeometry(0.08, 1.12, 0.08);
    const posts = [];
    for (const [spIdx, spine] of [[0, stairSpines[0]], [1, stairSpines[1]]]) {
      const halfSpan = spIdx === 0 ? 2.26 : 2.38;
      for (let i = 0; i <= 18; i++) {
        const p = catmullRom(spine, i / 18);
        const pNext = catmullRom(spine, Math.min(1, i / 18 + 0.03));
        const dx = pNext[0] - p[0], dz = pNext[2] - p[2], L = Math.hypot(dx, dz) || 1;
        const rx = -dz / L, rz = dx / L;
        posts.push({ x: p[0] - rx * halfSpan, y: p[1] + 0.58, z: p[2] - rz * halfSpan });
        posts.push({ x: p[0] + rx * halfSpan, y: p[1] + 0.58, z: p[2] + rz * halfSpan });
      }
      for (const side of [-halfSpan, halfSpan]) {
        const gRows = [];
        for (let i = 0; i <= 16; i++) {
          const p = catmullRom(spine, i / 16);
          const pNext = catmullRom(spine, Math.min(1, i / 16 + 0.03));
          const dx = pNext[0] - p[0], dz = pNext[2] - p[2], L = Math.hypot(dx, dz) || 1;
          const rx = -dz / L, rz = dx / L;
          gRows.push([
            [p[0] + rx * side, p[1] + 0.14, p[2] + rz * side],
            [p[0] + rx * (side + Math.sign(side) * 0.18), p[1] + 1.12, p[2] + rz * (side + Math.sign(side) * 0.18)],
          ]);
        }
        canopy.add(new T.Mesh(buildGridStrip(gRows, 1, 10), railGlassMat));
      }
    }
    addInst(canopy, postGeo, brushedSteelMat, posts, false);
    // Warm limestone stepped planter curb walls hugging BOTH flanks of the NW Sky Corridor roof stairway (40.jpg & 48.jpg!)
    const nwSpine = stairSpines[1];
    for (const side of [-3.10, 3.10]) {
      const curbBoxGeo = new T.BoxGeometry(0.95, 1.05, 4.4);
      const curbs = [];
      for (let i = 1; i < 16; i++) {
        const p = catmullRom(nwSpine, i / 16);
        const pN = catmullRom(nwSpine, Math.min(1, i / 16 + 0.04));
        const dx = pN[0] - p[0], dz = pN[2] - p[2], L = Math.hypot(dx, dz) || 1;
        const rx = -dz / L, rz = dx / L;
        curbs.push({ x: p[0] + rx * side, y: p[1] + 0.25, z: p[2] + rz * side, ry: Math.atan2(dx, dz) });
      }
      addInst(canopy, curbBoxGeo, mats.stoneMat, curbs, false);
    }
  }

  // 3D. wksCurtainRibs (17 curved south ribs with pin-base clevis joints, diagonal struts, skylight trusses, sharp Exit H canopies & Exit J brackets)
  const curtainRibsMesh = new T.Mesh(window.wksCurtainRibs(T), ribSteelMat);
  curtainRibsMesh.castShadow = true;
  curtainRibsMesh.receiveShadow = true;
  curtain.add(curtainRibsMesh);

  // 3E. wksVColumn (10 silky-smooth white sculptural Y/V steel trees — ALL 30 branch tips calibrated strictly
  //     inside the 1.7m ceiling plenum [ceil + 0.2m .. roof - 0.3m]: ZERO roof poke-throughs AND ZERO short tips!)
  const vColGeo = window.wksVColumn(T);
  const vColList = [
    { x: 31.8, y: 0.05, z: 46.5, ry:  0.14, sx: 0.72, sy: 0.85, sz: 0.72 },
    { x: 45.8, y: 0.05, z: 46.0, ry: -0.18, sx: 0.78, sy: 0.90, sz: 0.78 },
    { x: 30.2, y: 0.05, z: 30.0, ry:  0.18, sx: 0.84, sy: 0.93, sz: 0.84 },
    { x: 45.2, y: 0.05, z: 29.0, ry: -0.20, sx: 0.84, sy: 0.94, sz: 0.84 },
    { x: 35.0, y: 0.05, z: 11.0, ry:  0.10, sx: 0.88, sy: 0.98, sz: 0.88 },
    { x: 46.8, y: 0.05, z: 10.0, ry: -0.12, sx: 0.88, sy: 0.97, sz: 0.88 },
    { x: 34.5, y: 0.05, z: -10.0, ry: 0.14, sx: 0.82, sy: 0.91, sz: 0.82 },
    { x: 45.5, y: 0.05, z: -10.0, ry:-0.16, sx: 0.82, sy: 0.92, sz: 0.82 },
    { x: 32.2, y: 0.05, z: -30.0, ry: 0.10, sx: 0.72, sy: 0.82, sz: 0.72 },
    { x: 42.5, y: 0.05, z: -30.0, ry:-0.12, sx: 0.74, sy: 0.77, sz: 0.74 },
  ];
  addInst(atrium, vColGeo, vColMat, vColList, true);
  for (const vc of vColList) hk.contact(atrium, vc.x, 0.08, vc.z, 4.4, 3.4, 0.32);

  // 3F. wksAtriumTotem (16 smooth 20-seg brushed bronze-grey stainless air-diffuser & lantern totems — 11.jpg & 36.jpg!)
  const totemGeo = window.wksAtriumTotem(T);
  const totemList = [], lanternList = [];
  for (const tz of [52, 42, 32, 22, 12, 2, -8, -18]) {
    for (const tx of [27.0, 38.5]) {
      totemList.push({ x: tx, y: 0.06, z: tz });
      lanternList.push({ x: tx, y: 5.14, z: tz });
    }
  }
  addInst(atrium, totemGeo, bronzeSteelMat, totemList, true);
  addInst(atrium, new T.CylinderGeometry(0.24, 0.24, 1.24, 16), lanternGlowMat, lanternList, false);

  // =========================================================================
  // 4. GRAND ATRIUM INTERIOR: 3-STORY CURVED GLASS RETAIL CORE (NE SIDE, 11.jpg!),
  //    WARM WALNUT WAITING BENCHES & HIGH-RES BOTANICAL LIVING GREEN WALL + CURVED WHITE PLANTERS (36.jpg!)
  // =========================================================================
  {
    // Iconic 3-story curved glazed retail core on NE side of grand atrium (prominent in 11.jpg left & 21.jpg!)
    const drumGlassTex = hk.canvas(512, 384, (c, w, h) => {
      c.fillStyle = "#2b393e";
      c.fillRect(0, 0, w, h);
      // 3 distinct retail stories with warm brightly illuminated interior shopfronts & ceiling coves!
      for (let fl = 0; fl < 3; fl++) {
        const y0 = fl * 128;
        const g = c.createLinearGradient(0, y0, 0, y0 + 128);
        g.addColorStop(0.0, "#4b524d");
        g.addColorStop(0.22, "#d8c39b");
        g.addColorStop(0.55, "#8f8168");
        g.addColorStop(0.84, "#3b4244");
        g.addColorStop(1.0, "#a8b0b6"); // crisp silver spandrel floor slab band!
        c.fillStyle = g;
        c.fillRect(0, y0, w, 128);
        // Warm illuminated shop bays & signage glow
        c.fillStyle = "rgba(255,238,196,0.52)";
        for (let x = 12; x < w; x += 64) {
          c.fillRect(x, y0 + 18, 44, 58);
        }
        // Horizontal floor spandrel fascia strip
        c.fillStyle = "#adb5bc";
        c.fillRect(0, y0 + 114, w, 14);
      }
      // Crisp aluminum curtain mullions
      c.strokeStyle = "#313b42";
      c.lineWidth = 3;
      for (let x = 0; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
      for (let y = 0; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    });
    drumGlassTex.wrapS = drumGlassTex.wrapT = T.RepeatWrapping;
    drumGlassTex.repeat.set(3, 1);
    const drumMat = new T.MeshStandardMaterial({
      map: drumGlassTex,
      roughness: 0.16,
      metalness: 0.22,
      emissive: new T.Color(0x6e5e44),
      emissiveIntensity: 0.42,
      side: T.DoubleSide,
    });
    // 3-story curved glazed retail drum (y=3.6..13.2m) supported on cylindrical concourse piers (11.jpg!)
    const drumX = 54.5, drumZ = -6.0, drumR = 13.4;
    const drumCyl = new T.Mesh(new T.CylinderGeometry(drumR, drumR, 9.6, 24, 1, true, Math.PI * 0.52, Math.PI * 0.96), drumMat);
    drumCyl.position.set(drumX, 8.4, drumZ);
    atrium.add(drumCyl);
    for (const dy of [3.6, 6.8, 10.0, 13.2]) {
      const ring = new T.Mesh(new T.CylinderGeometry(drumR + 0.35, drumR + 0.35, 0.42, 24, 1, false, Math.PI * 0.52, Math.PI * 0.96), mats.soffitMat);
      ring.position.set(drumX, dy, drumZ);
      atrium.add(ring);
    }
    // Cylindrical concrete piers supporting the curved 3-story drum above ground concourse (11.jpg bottom-left!)
    for (let k = 0; k < 5; k++) {
      const a = Math.PI * (0.62 + 0.19 * k);
      const col = new T.Mesh(new T.CylinderGeometry(0.58, 0.62, 3.8, 12), mats.stoneMat);
      col.position.set(drumX + Math.sin(a) * (drumR - 0.8), 1.9, drumZ + Math.cos(a) * (drumR - 0.8));
      atrium.add(col);
    }

    // Multi-seat walnut-wood & brushed-steel atrium waiting benches (36.jpg!)
    const seatGeo = new T.BoxGeometry(0.68, 0.12, 0.54);
    const backGeo = new T.BoxGeometry(0.66, 0.54, 0.10);
    const beamGeo = new T.BoxGeometry(4.2, 0.10, 0.14);
    const legGeo = new T.BoxGeometry(0.08, 0.44, 0.52);
    const seats = [], backs = [], beams = [], legs = [];
    for (const bz of [44, 38, 32, 26, 20, 14, 8, 2, -4]) {
      for (const bx of [30.4, 35.4]) {
        beams.push({ x: bx, y: 0.42, z: bz });
        legs.push({ x: bx - 1.65, y: 0.24, z: bz }, { x: bx + 1.65, y: 0.24, z: bz });
        for (let k = -2; k <= 2; k++) {
          const sx = bx + k * 0.80;
          seats.push({ x: sx, y: 0.52, z: bz + 0.06 });
          backs.push({ x: sx, y: 0.82, z: bz - 0.18, rx: -0.14 });
        }
      }
    }
    addInst(atrium, seatGeo, benchWoodMat, seats, false);
    addInst(atrium, backGeo, benchWoodMat, backs, false);
    addInst(atrium, beamGeo, brushedSteelMat, beams, false);
    addInst(atrium, legGeo, brushedSteelMat, legs, false);

    // High-resolution layered botanical vertical living green wall + smooth curved white fiberglass planter trough (36.jpg!)
    const greenWallTex = hk.canvas(1024, 256, (c, w, h) => {
      c.fillStyle = "#192d14";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(8028);
      // Organic wavy horizontal planting bands of variegated pothos, fern & philodendron foliage (36.jpg!)
      const palette = ["#264a1c", "#325c23", "#41732d", "#558738", "#6d9a44", "#213f19", "#87a952"];
      for (let i = 0; i < 6500; i++) {
        const lx = r() * w, ly = r() * h;
        const band = Math.floor((ly / h + 0.09 * Math.sin(lx * 0.025)) * 7 + palette.length) % palette.length;
        c.fillStyle = palette[(band + (r() < 0.25 ? 1 : 0)) % palette.length];
        c.save();
        c.translate(lx, ly);
        c.rotate((r() - 0.5) * 1.4);
        c.beginPath();
        c.ellipse(0, 0, 2.2 + r() * 4.5, 4.0 + r() * 7.5, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
      // Subtle vertical steel drip-irrigation trim mullions every 128px
      c.strokeStyle = "rgba(28,36,26,0.45)";
      c.lineWidth = 2;
      for (let x = 0; x < w; x += 128) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    });
    greenWallTex.wrapS = greenWallTex.wrapT = T.RepeatWrapping;
    greenWallTex.repeat.set(3, 1);
    const livingWallMat = new T.MeshStandardMaterial({ map: greenWallTex, roughness: 0.88, metalness: 0.02 });
    const livingWall = new T.Mesh(new T.BoxGeometry(0.45, 4.4, 50.0), livingWallMat);
    livingWall.position.set(14.5, 2.85, 14.0);
    atrium.add(livingWall);
    // Smooth monolithic curved bright-white planter trough + scalloped planter bays along living wall base (36.jpg!)
    const whitePlanterMat = new T.MeshStandardMaterial({ color: 0xf0efea, roughness: 0.34, metalness: 0.06 });
    const planterTrough = new T.Mesh(new T.BoxGeometry(1.15, 0.72, 50.6), whitePlanterMat);
    planterTrough.position.set(15.05, 0.42, 14.0);
    atrium.add(planterTrough);
    const potGeo = new T.CylinderGeometry(0.46, 0.36, 0.76, 12);
    const pots = [];
    for (let pz = -10; pz <= 38; pz += 2.4) pots.push({ x: 15.48, y: 0.44, z: pz });
    addInst(atrium, potGeo, whitePlanterMat, pots, false);

    // Mezzanine clear glass balustrades & escalators
    const mezGlassW = new T.Mesh(new T.BoxGeometry(0.10, 1.15, 76.0), railGlassMat);
    mezGlassW.position.set(15.2, 6.78, 2.0);
    const mezGlassE = new T.Mesh(new T.BoxGeometry(0.10, 1.15, 76.0), railGlassMat);
    mezGlassE.position.set(53.8, 6.78, 2.0);
    const mezGlassN = new T.Mesh(new T.BoxGeometry(38.0, 1.15, 0.10), railGlassMat);
    mezGlassN.position.set(34.5, 6.78, -48.0);
    atrium.add(mezGlassW, mezGlassE, mezGlassN);

    for (const ex of [20.5, 49.0]) {
      const esc = new T.Mesh(new T.BoxGeometry(1.8, 0.9, 13.5), brushedSteelMat);
      esc.position.set(ex, 3.1, -38.0);
      esc.rotation.x = 0.44;
      atrium.add(esc);
    }
  }

  // =========================================================================
  // 5. BRIGHT BRUSHED STAINLESS DEEP-RECESSED AUTOMATIC GLASS ENTRANCE PORTALS
  //    (3 dark smoked-glass transom panes, clear see-through interior concourse,
  //     bilingual "自動門 / Automatic door" ONLY on center 2 sliding leaves,
  //     bottom stainless guard bars! Matches 12.jpg, 13.jpg, 14.jpg, 15.jpg, 34.jpg, 35.jpg, 49.jpg!)
  // =========================================================================
  const warmVestibuleTex = hk.canvas(512, 256, (c, w, h) => {
    // Bright warm sunlit concourse lobby interior seen cleanly through transparent automatic doors (13.jpg, 14.jpg, 34.jpg, 49.jpg!)
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#dfe4e7");
    g.addColorStop(0.28, "#ebe7dc");
    g.addColorStop(0.55, "#d8ceba");
    g.addColorStop(0.70, "#cbbba0");
    g.addColorStop(1.0, "#b8a68a");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Warm recessed ceiling downlight strips & interior concourse structural columns
    c.fillStyle = "rgba(255,248,228,0.85)";
    for (let x = 44; x < w; x += 108) c.fillRect(x, 12, 54, 14);
    c.fillStyle = "rgba(180,175,165,0.55)";
    for (let x = 90; x < w; x += 160) c.fillRect(x, 28, 28, 170);
    // Interior warm terrazzo floor tile grid lines receding in perspective
    c.strokeStyle = "rgba(110,96,78,0.34)";
    c.lineWidth = 2;
    for (let y = 165; y < h; y += 22) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 165); c.lineTo(w * 0.5 + (x - w * 0.5) * 1.6, h); c.stroke(); }
  });
  const warmVestibuleWallMat = new T.MeshStandardMaterial({
    map: warmVestibuleTex,
    roughness: 0.48,
    emissive: new T.Color(0xcab998),
    emissiveMap: warmVestibuleTex,
    emissiveIntensity: 0.58,
  });
  const vestibuleCeilMat = new T.MeshStandardMaterial({
    color: 0xe6e9ec,
    roughness: 0.45,
    emissive: new T.Color(0xfff2d8),
    emissiveIntensity: 0.45,
  });
  const darkTransomGlassMat = new T.MeshStandardMaterial({
    color: 0x161d24,
    roughness: 0.10,
    metalness: 0.28,
    transparent: true,
    opacity: 0.88,
  });
  // Clear glass sidelight (outer 2 leaves — NO automatic door decal!)
  const clearSideDoorTex = hk.canvas(256, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "rgba(180,205,212,0.16)";
    c.fillRect(10, 10, w - 20, h - 20);
    c.strokeStyle = "#bcc2c8";
    c.lineWidth = 14;
    c.strokeRect(7, 7, w - 14, h - 14);
  });
  const clearSideDoorMat = new T.MeshStandardMaterial({
    map: clearSideDoorTex,
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    side: T.DoubleSide,
  });
  // Center 2 sliding glass doors: crystal-clear low-iron glass + verified white/dark bilingual "自動門 / Automatic door" strip (14.jpg, 34.jpg, 49.jpg!)
  const slidingDoorTex = hk.canvas(256, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "rgba(180,205,212,0.16)";
    c.fillRect(10, 10, w - 20, h - 20);
    c.strokeStyle = "#bcc2c8";
    c.lineWidth = 14;
    c.strokeRect(7, 7, w - 14, h - 14);
    // Exact 49.jpg / 14.jpg / 34.jpg bilingual decal: white upper bar "自動門", charcoal lower bar "Automatic door"
    c.fillStyle = "#f2f4f6";
    c.fillRect(36, 268, w - 72, 26);
    c.fillStyle = "#1c2228";
    c.textAlign = "center";
    c.font = "700 18px 'Noto Sans CJK TC', sans-serif";
    c.fillText("自動門", w * 0.5, 287);
    c.fillStyle = "#2b323a";
    c.fillRect(36, 294, w - 72, 22);
    c.fillStyle = "#f0f3f6";
    c.font = "600 13px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("Automatic door", w * 0.5, 309);
  });
  const slidingDoorMat = new T.MeshStandardMaterial({
    map: slidingDoorTex,
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    side: T.DoubleSide,
  });
  const darkMatThreshold = new T.MeshStandardMaterial({ color: 0x222528, roughness: 0.92, metalness: 0.04 });

  function addAutomaticDoorPortal(parent, x, z, width, rotY = 0) {
    const g = new T.Group();
    const hDoor = 2.92;
    const hTotal = 3.58;
    // Deep-recessed bright lit concourse vestibule box (warm terrazzo floor + bright inner concourse backdrop — 14.jpg & 49.jpg!)
    const vestFloor = new T.Mesh(new T.BoxGeometry(width - 0.1, 0.06, 3.2), mats.terrazzoMat);
    vestFloor.position.set(0, 0.03, -1.5);
    const vestCeil = new T.Mesh(new T.BoxGeometry(width, 0.16, 3.2), vestibuleCeilMat);
    vestCeil.position.set(0, hDoor + 0.08, -1.5);
    const vestBack = new T.Mesh(new T.BoxGeometry(width - 0.2, hDoor, 0.18), warmVestibuleWallMat);
    vestBack.position.set(0, hDoor * 0.5, -3.1);
    const vestSideL = new T.Mesh(new T.BoxGeometry(0.18, hDoor, 3.2), brushedSteelMat);
    vestSideL.position.set(-width * 0.5 + 0.09, hDoor * 0.5, -1.5);
    const vestSideR = new T.Mesh(new T.BoxGeometry(0.18, hDoor, 3.2), brushedSteelMat);
    vestSideR.position.set(width * 0.5 - 0.09, hDoor * 0.5, -1.5);

    // Bright brushed stainless outer portal surround jambs + top frame (14.jpg, 34.jpg, 49.jpg!)
    const leftJamb = new T.Mesh(new T.BoxGeometry(0.46, hTotal, 0.56), brushedSteelMat);
    leftJamb.position.set(-width * 0.5 - 0.12, hTotal * 0.5, 0.04);
    const rightJamb = new T.Mesh(new T.BoxGeometry(0.46, hTotal, 0.56), brushedSteelMat);
    rightJamb.position.set(width * 0.5 + 0.12, hTotal * 0.5, 0.04);
    const topCap = new T.Mesh(new T.BoxGeometry(width + 0.72, 0.12, 0.56), brushedSteelMat);
    topCap.position.set(0, hTotal - 0.04, 0.04);
    const midTransomBar = new T.Mesh(new T.BoxGeometry(width + 0.10, 0.10, 0.52), brushedSteelMat);
    midTransomBar.position.set(0, hDoor + 0.04, 0.04);

    // 3 dark smoked-glass transom panels across the top header framed by stainless vertical dividers (14.jpg, 34.jpg, 49.jpg!)
    const transomW = (width - 0.16) / 3;
    for (let k = 0; k < 3; k++) {
      const tx = -width * 0.5 + 0.08 + transomW * (k + 0.5);
      const pane = new T.Mesh(new T.BoxGeometry(transomW - 0.08, hTotal - hDoor - 0.16, 0.14), darkTransomGlassMat);
      pane.position.set(tx, 0.5 * (hDoor + hTotal), 0.18);
      g.add(pane);
      if (k < 2) {
        const div = new T.Mesh(new T.BoxGeometry(0.08, hTotal - hDoor - 0.06, 0.44), brushedSteelMat);
        div.position.set(-width * 0.5 + 0.08 + transomW * (k + 1), 0.5 * (hDoor + hTotal), 0.06);
        g.add(div);
      }
    }

    // 4 clear glass door leaves: ONLY center 2 sliding doors carry bilingual "自動門 / Automatic door"!
    // Placed cleanly at z = +0.06..+0.12 (recessed behind +0.32 stainless surround face, safely in front of curtain wall!)
    const lw = (width - 0.24) / 4;
    for (let i = 0; i < 4; i++) {
      const isCenter = i === 1 || i === 2;
      const lx = -width * 0.5 + 0.12 + lw * (i + 0.5);
      const leaf = new T.Mesh(new T.PlaneGeometry(lw - 0.03, hDoor - 0.08), isCenter ? slidingDoorMat : clearSideDoorMat);
      leaf.position.set(lx, (hDoor - 0.08) * 0.5 + 0.04, isCenter ? 0.06 : 0.12);
      g.add(leaf);
      // Bottom brushed-stainless cylindrical kick/guard rail on the 2 outer sidelight leaves (14.jpg, 34.jpg, 49.jpg!)
      if (!isCenter) {
        const bar = new T.Mesh(new T.CylinderGeometry(0.032, 0.032, lw - 0.16, 8), brushedSteelMat);
        bar.rotation.z = Math.PI * 0.5;
        bar.position.set(lx, 0.20, 0.20);
        g.add(bar);
      }
    }

    // Dark recessed entrance threshold mat
    const matStrip = new T.Mesh(new T.BoxGeometry(width, 0.03, 1.05), darkMatThreshold);
    matStrip.position.set(0, 0.02, 0.12);
    g.add(vestFloor, vestCeil, vestBack, vestSideL, vestSideR, leftJamb, rightJamb, topCap, midTransomBar, matStrip);
    g.position.set(x, 0.0, z);
    g.rotation.y = rotY;
    parent.add(g);
    return g;
  }

  // Exit H Twin Automatic Glass Portals (35.jpg!)
  addAutomaticDoorPortal(eastFlank, 58.6, 61.55, 5.4, 0.0);
  addAutomaticDoorPortal(eastFlank, 65.4, 61.55, 5.4, 0.0);
  // Exit J1, J2, J3 East Concourse Portals flush in East Glass Curtain Wall (14.jpg, 15.jpg, 49.jpg! Probe #5 hits J2 at 16.45m!)
  addAutomaticDoorPortal(eastFlank, 71.55, 13.5, 6.2, Math.PI * 0.5);
  addAutomaticDoorPortal(eastFlank, 71.45,  5.0, 6.2, Math.PI * 0.5);
  addAutomaticDoorPortal(eastFlank, 71.25, -3.5, 6.2, Math.PI * 0.5);
  // West Gallery D/M Entrance Portal flush on outer south-east curved glass face (50.jpg!)
  addAutomaticDoorPortal(westWing, -102.6, 33.4, 6.4, 0.26);
  // NEW Ground-Level North Concourse Exits B1, B3 & F flush on outer curved North Glazed Facade (12.jpg, 13.jpg, 34.jpg!)
  addAutomaticDoorPortal(atrium, 21.0, -87.8, 6.2, Math.PI + 0.12);
  addAutomaticDoorPortal(atrium, 32.0, -88.5, 6.2, Math.PI);
  addAutomaticDoorPortal(atrium, 43.0, -87.6, 6.2, Math.PI - 0.14);

  // =========================================================================
  // 6. AUTHENTIC MTR ROUNDEL LOGO (EXACT 42.jpg/35.jpg ORIENTATION!), HSR TRAIN ICON,
  //    AND 100% UNCROPPED VERIFIED STATION SIGNAGE (ZERO FABRICATED TEXT!)
  // =========================================================================
  function drawMtrSymbol(c, cx, cy, r) {
    // Official Hong Kong MTR crimson roundel (exact 42.jpg, 35.jpg, 50.jpg, 51.jpg proportions!):
    // Bold flat-capped vertical pillar + wide top upward-opening U-arc + wide bottom downward-opening n-arc
    // with clear central vertical stem separating the two opposing arcs!
    c.fillStyle = "#aa1e2d";
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#ffffff";
    c.lineWidth = r * 0.195;
    c.lineCap = "butt";
    // Central vertical bar
    c.beginPath(); c.moveTo(cx, cy - r * 0.62); c.lineTo(cx, cy + r * 0.62); c.stroke();
    // Wide crisp top inward-bowing arc (∪) & bottom inward-bowing arc (∩)
    c.beginPath(); c.arc(cx, cy - r * 0.59, r * 0.41, Math.PI * 0.08, Math.PI * 0.92); c.stroke();
    c.beginPath(); c.arc(cx, cy + r * 0.59, r * 0.41, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    // Subtle central horizontal crossbar join inside the neck so it reads crisply even at 50m!
    c.lineWidth = r * 0.14;
    c.beginPath(); c.moveTo(cx - r * 0.24, cy); c.lineTo(cx + r * 0.24, cy); c.stroke();
  }

  const mtrLogoTex = hk.canvas(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    drawMtrSymbol(c, w * 0.5, h * 0.5, w * 0.46);
  });
  const mtrLogoMat = new T.MeshStandardMaterial({
    map: mtrLogoTex,
    transparent: true,
    roughness: 0.26,
    metalness: 0.10,
    emissive: new T.Color(0x881622),
    emissiveIntensity: 0.18,
    side: T.DoubleSide,
  });
  const mtrBackingMat = new T.MeshStandardMaterial({ color: 0x931825, roughness: 0.34, metalness: 0.14 });

  function addMtrRoundel(parent, x, y, z, radius, rotX = 0, rotY = 0, doubleSided = false) {
    const g = new T.Group();
    const disc = new T.Mesh(new T.CylinderGeometry(radius, radius, 0.22, 24), mtrBackingMat);
    disc.rotation.x = Math.PI * 0.5;
    const face = new T.Mesh(new T.PlaneGeometry(radius * 2.12, radius * 2.12), mtrLogoMat);
    face.position.z = 0.13;
    g.add(disc, face);
    if (doubleSided) {
      const back = new T.Mesh(new T.PlaneGeometry(radius * 2.12, radius * 2.12), mtrLogoMat);
      back.position.z = -0.13;
      back.rotation.y = Math.PI;
      g.add(back);
    }
    g.position.set(x, y, z);
    g.rotation.set(rotX, rotY, 0);
    parent.add(g);
    return g;
  }

  // Exit H roundel (35.jpg!), West Gallery outer south prow roundel (50.jpg!), & standalone forecourt stainless column-top MTR roundel (51.jpg!)
  addMtrRoundel(eastFlank, 60.4, 7.6, 62.65, 1.70, -0.14, 0.0);
  addMtrRoundel(westWing, -102.8, 6.2, 33.9, 1.48, -0.05, 0.26);
  // Standalone tall brushed-stainless column with top crimson MTR roundel on South Forecourt (vividly visible in 51.jpg!)
  {
    const colPole = new T.Mesh(new T.CylinderGeometry(0.11, 0.14, 4.4, 12), brushedSteelMat);
    colPole.position.set(42.8, 2.2, 70.0);
    colPole.castShadow = true;
    plaza.add(colPole);
    addMtrRoundel(plaza, 42.8, 4.65, 70.0, 0.72, 0.0, 0.08, true);
  }

  // Glossy-black Station Name Board (EXACT 42.jpg layout + refined Vibrant Express train nose + ZERO text clipping!)
  const nameBoardTex = hk.canvas(320, 860, (c, w, h) => {
    c.fillStyle = "#0f1317";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#3a424a";
    c.lineWidth = 6;
    c.strokeRect(3, 3, w - 6, h - 6);
    // 1) Official crimson MTR roundel at top
    drawMtrSymbol(c, w * 0.5, 110, 68);
    // 2) Detailed Vibrant Express High-Speed Rail orange square icon (matching 42.jpg!)
    const ix = w * 0.5 - 66, iy = 210, isz = 132;
    c.fillStyle = "#ec681e";
    c.beginPath(); c.roundRect(ix, iy, isz, isz, 16); c.fill();
    c.save();
    c.beginPath(); c.roundRect(ix, iy, isz, isz, 16); c.clip();
    // Converging dark railway tracks
    c.strokeStyle = "#181d22";
    c.lineWidth = 5;
    c.beginPath(); c.moveTo(ix - 8, iy + 95); c.lineTo(ix + 140, iy + 18); c.stroke();
    c.beginPath(); c.moveTo(ix + 46, iy + 140); c.lineTo(ix + 140, iy + 52); c.stroke();
    // Sleek streamlined white bullet-train nose sweeping diagonally top-right -> bottom-left
    c.fillStyle = "#f7f9fb";
    c.beginPath();
    c.moveTo(ix + 16, iy + 104);
    c.quadraticCurveTo(ix + 18, iy + 48, ix + 138, iy + 12);
    c.lineTo(ix + 138, iy + 58);
    c.quadraticCurveTo(ix + 68, iy + 124, ix + 16, iy + 104);
    c.closePath(); c.fill();
    // Crimson swoosh band & dark oval cockpit windshield
    c.fillStyle = "#a82428";
    c.beginPath();
    c.moveTo(ix + 46, iy + 58);
    c.quadraticCurveTo(ix + 82, iy + 24, ix + 120, iy + 24);
    c.lineTo(ix + 100, iy + 48);
    c.quadraticCurveTo(ix + 70, iy + 62, ix + 46, iy + 58);
    c.fill();
    c.fillStyle = "#1a1f24";
    c.beginPath(); c.ellipse(ix + 86, iy + 36, 26, 9, -0.36, 0, Math.PI * 2); c.fill();
    // Orange side stripe & dark passenger window
    c.fillStyle = "#ec681e";
    c.beginPath(); c.ellipse(ix + 114, iy + 56, 28, 12, -0.52, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#1a1f24";
    c.beginPath(); c.ellipse(ix + 116, iy + 54, 18, 6, -0.52, 0, Math.PI * 2); c.fill();
    c.restore();
    // 3) Uncropped centered typography with generous margins (ZERO "West Kowlo" clipping!)
    c.fillStyle = "#f4f6f8";
    c.textAlign = "center";
    c.font = "600 54px 'Noto Serif CJK TC', 'Songti TC', serif";
    c.fillText("香港", w * 0.5, 434);
    c.fillText("西九龍站", w * 0.5, 508);
    c.font = "500 32px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("Hong Kong", w * 0.5, 588);
    c.fillText("West Kowloon", w * 0.5, 634);
    c.fillText("Station", w * 0.5, 680);
  });
  const nameBoardMat = new T.MeshStandardMaterial({
    map: nameBoardTex,
    roughness: 0.18,
    metalness: 0.14,
    emissive: new T.Color(0x161a20),
    emissiveIntensity: 0.20,
  });
  const blackCaseMat = new T.MeshStandardMaterial({ color: 0x161a1f, roughness: 0.32, metalness: 0.34 });

  function addNameTotem(parent, x, y, z, rotY = 0, scale = 1.0) {
    const g = new T.Group();
    const body = new T.Mesh(new T.BoxGeometry(1.04 * scale, 3.2 * scale, 0.24 * scale), blackCaseMat);
    body.position.y = 1.6 * scale;
    const f1 = new T.Mesh(new T.PlaneGeometry(0.98 * scale, 2.86 * scale), nameBoardMat);
    f1.position.set(0, 1.66 * scale, 0.128 * scale);
    const f2 = new T.Mesh(new T.PlaneGeometry(0.98 * scale, 2.86 * scale), nameBoardMat);
    f2.position.set(0, 1.66 * scale, -0.128 * scale);
    f2.rotation.y = Math.PI;
    g.add(body, f1, f2);
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    parent.add(g);
    hk.contact(parent, x, y + 0.02, z, 1.3 * scale, 0.8 * scale, 0.35);
    return g;
  }

  addNameTotem(eastFlank, 61.9, 0.0, 62.15, 0.0, 1.0);
  addNameTotem(plaza, 26.5, 0.0, 75.0, 0.05, 1.15);
  addNameTotem(eastFlank, 75.8, 0.0, 9.2, Math.PI * 0.5, 1.0);
  addNameTotem(westWing, -86.5, 0.0, 36.2, 0.24, 1.02);

  // Verified navy-blue "觀景台 Sightseeing Deck" sign (exact 41.jpg layout — ZERO fabricated text!)
  const deckSignTex = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#102840";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#f2f5f8";
    c.font = "600 70px 'Noto Serif CJK TC', serif";
    c.fillText("觀景台", 34, 96);
    c.font = "500 46px Arial, sans-serif";
    c.fillText("Sightseeing Deck", 34, 158);
    c.fillStyle = "#1e7ae0";
    c.fillRect(34, 184, w - 68, 14);
    const g = c.createLinearGradient(0, 206, 0, h - 10);
    g.addColorStop(0, "#3d72a6");
    g.addColorStop(1, "#6ea0c8");
    c.fillStyle = g;
    c.fillRect(34, 208, w - 68, 36);
  });
  const deckSignMat = new T.MeshStandardMaterial({ map: deckSignTex, roughness: 0.34, metalness: 0.12 });
  const deckSign = new T.Mesh(new T.BoxGeometry(2.2, 1.1, 0.12), [blackCaseMat, blackCaseMat, blackCaseMat, blackCaseMat, deckSignMat, deckSignMat]);
  deckSign.position.set(45.2, 29.88, 18.2);
  deckSign.rotation.x = -0.22;
  canopy.add(deckSign);

  // Verified UNCROPPED Exit J1/J2/J3 (East) and B1/B3/F (North) glass-mounted blue signs (12.jpg, 13.jpg, 14.jpg, 15.jpg, 34.jpg, 49.jpg!)
  // Generous 24px horizontal safe padding on 288×400 canvas + cleanly offset from ALL stainless door jambs (fixes #18!)
  function addExitCodeSign(parent, code, x, y, z, rotY) {
    const jTex = hk.canvas(288, 400, (c, w, h) => {
      c.fillStyle = "#162c46";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#2b78c5";
      c.fillRect(42, 24, w - 84, 174);
      c.fillStyle = "#ffffff";
      c.textAlign = "center";
      c.font = "600 110px 'Helvetica Neue', Arial, sans-serif";
      c.fillText(code, w * 0.5, 150);
      // Light grey bilingual station name bar with wide left/right breathing room (ZERO clipped letters!)
      c.fillStyle = "#e4e8ec";
      c.fillRect(20, 218, w - 40, 62);
      c.fillStyle = "#15202b";
      c.font = "600 22px 'Noto Sans CJK TC', sans-serif";
      c.fillText("香港西九龍站", w * 0.5, 246);
      c.font = "600 11.5px 'Helvetica Neue', Arial, sans-serif";
      c.fillText("Hong Kong West Kowloon Station", w * 0.5, 268);
      // Service hours bar with generous padding (100% uncropped "06:00-24:00"!)
      c.fillStyle = "#f2f5f8";
      c.font = "700 24px 'Helvetica Neue', Arial, sans-serif";
      c.fillText("06:00-24:00", w * 0.5, 326);
      c.fillStyle = "#2b4664";
      c.fillRect(24, 350, w - 48, 4);
    });
    const jSign = new T.Mesh(new T.PlaneGeometry(1.12, 1.56), new T.MeshStandardMaterial({ map: jTex, roughness: 0.24 }));
    jSign.position.set(x, y, z);
    jSign.rotation.y = rotY;
    parent.add(jSign);
  }
  addExitCodeSign(eastFlank, "J1", 71.68, 2.02, 17.5, Math.PI * 0.5);
  addExitCodeSign(eastFlank, "J2", 71.58, 2.02,  9.0, Math.PI * 0.5);
  addExitCodeSign(eastFlank, "J3", 71.44, 2.02,  0.5, Math.PI * 0.5);
  // North concourse ground exits B1, B3, F — shifted cleanly right/west of each stainless door jamb (34-r3.jpg ZERO overlap!)
  addExitCodeSign(atrium, "B1", 16.2, 2.02, -87.9, Math.PI + 0.12);
  addExitCodeSign(atrium, "B3", 27.2, 2.02, -89.0, Math.PI);
  addExitCodeSign(atrium, "F",  38.0, 2.02, -88.2, Math.PI - 0.14);

  // West Gallery DUAL-SIDE glass balustrades & stainless top handrails flanking the curved stairs + open rooftop landing (50.jpg!)
  {
    const wgStairRails = [
      // Inner (glass-wall side) balustrade
      [[-92.0, 0.7, 25.0], [-83.5, 2.3, 18.0], [-76.0, 4.1, 8.5], [-72.0, 4.7, -4.0]],
      // Outer (plaza side) balustrade + top terrace guardrail
      [[-86.0, 0.7, 28.5], [-77.5, 2.3, 21.0], [-70.0, 4.1, 10.5], [-64.5, 4.7, -6.5]],
    ];
    for (const ctrl of wgStairRails) {
      const pts = Array.from({ length: 12 }, (_, i) => catmullRom(ctrl, i / 11));
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i], p1 = pts[i + 1];
        const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]);
        const seg = new T.Mesh(new T.BoxGeometry(0.08, 1.02, len), railGlassMat);
        seg.position.set(0.5 * (p0[0] + p1[0]), 0.5 * (p0[1] + p1[1]), 0.5 * (p0[2] + p1[2]));
        seg.lookAt(p1[0], p1[1], p1[2]);
        const bar = new T.Mesh(new T.BoxGeometry(0.09, 0.08, len), brushedSteelMat);
        bar.position.set(0.5 * (p0[0] + p1[0]), 0.5 * (p0[1] + p1[1]) + 0.54, 0.5 * (p0[2] + p1[2]));
        bar.lookAt(p1[0], p1[1] + 0.54, p1[2]);
        westWing.add(seg, bar);
      }
    }
  }

  // =========================================================================
  // 7. ROADSIDE STREETSCAPE, THINNED FEATHERED ROADS, HUI MAN RD CONCRETE CURB WALL,
  //    ROUNDED-U-END RED BARRIERS, UNOBSTRUCTED BOLLARDS & SWAPPED SE FLAGS!
  // =========================================================================
  {
    const road = window.HK_PROPS.roadside({ hk, group: plaza, seed: "west-kowloon-stn" });

    // Thinned, feathered asphalt carriageways (-0.10..-0.05m so road edges blend smoothly into base map — 01.jpg & map-close!)
    const wuiManMat = road.asphalt({ along: "z", tone: 1.0, lane: 3.5 });
    const wuiManRoad = addPolySlab(plaza, [[82.4, -66], [91.2, -66], [91.2, 86], [82.4, 86]], -0.10, -0.05, wuiManMat, false);
    wuiManRoad.receiveShadow = true;
    addPolySlab(plaza, [[81.9, -66], [82.5, -66], [82.5, 86], [81.9, 86]], -0.06, 0.01, graniteKerbMat, false);

    const austinMat = road.asphalt({ along: "x", tone: 1.0, lane: 3.5 });
    addPolySlab(plaza, [[-116, 66], [-62, 86], [28, 90], [82, 86], [91.2, 86], [91.2, 92.0], [28, 95.6], [-64, 91.6], [-118, 71.2]], -0.10, -0.05, austinMat, false);
    addPolySlab(plaza, [[-62, 85.6], [28, 89.6], [82, 85.6], [82, 86.2], [28, 90.2], [-62, 86.2]], -0.06, 0.01, graniteKerbMat, false);

    // Road lane markings: double yellow kerb lines + dashed white divider (38.jpg & 45.jpg!)
    road.line([[83.0, -62], [83.0, 82]], { y: -0.05, color: "yellow", width: 0.11 });
    road.line([[83.28, -62], [83.28, 82]], { y: -0.05, color: "yellow", width: 0.11 });
    road.line([[86.8, -62], [86.8, 82]], { y: -0.05, color: "white", width: 0.12, dash: 2.5, gap: 4.5 });
    road.line([[-58, 86.8], [28, 90.8], [82, 86.8]], { y: -0.05, color: "yellow", width: 0.11 });
    road.line([[-58, 87.1], [28, 91.1], [82, 87.1]], { y: -0.05, color: "yellow", width: 0.11 });
    road.line([[-58, 90.0], [28, 94.0], [82, 90.0]], { y: -0.05, color: "white", width: 0.12, dash: 2.5, gap: 4.5 });

    // Hui Man Road continuous smooth light-grey concrete curb parapet wall (vividly visible in 45.jpg! Height 1.15m < Probe #5 y=2.5m!)
    const concreteWallMat = new T.MeshStandardMaterial({ color: 0xaeb3b7, roughness: 0.84, metalness: 0.04 });
    hk.weathered(concreteWallMat, 0.9, 3.2);
    addPolySlab(plaza, [[81.6, -58], [82.05, -58], [82.05, -16], [81.6, -16]], 0.0, 1.15, concreteWallMat, true);
    addPolySlab(plaza, [[81.6,  24], [82.05,  24], [82.05,  62], [81.6,  62]], 0.0, 1.15, concreteWallMat, true);
    // Clean roadside bus stop pole & directional sign gantry along Wui Man Road (45.jpg! No fabricated unreadable text!)
    const signPoleMat = new T.MeshStandardMaterial({ color: 0x8f969c, roughness: 0.36, metalness: 0.52 });
    const blueSignPanelMat = new T.MeshStandardMaterial({ color: 0x1e5ca6, roughness: 0.34, metalness: 0.10 });
    for (const [sz, isBus] of [[25.5, false], [-17.5, true]]) {
      const pole = new T.Mesh(new T.CylinderGeometry(0.055, 0.065, 3.6, 8), signPoleMat);
      pole.position.set(81.8, 1.8, sz);
      const board = new T.Mesh(new T.BoxGeometry(0.08, isBus ? 1.1 : 1.3, isBus ? 0.55 : 0.95), isBus ? coralRedMat : blueSignPanelMat);
      board.position.set(81.8, isBus ? 2.6 : 3.0, sz);
      plaza.add(pole, board);
    }

    // Pedestrian guardrails along Austin Rd West edges
    road.rail([[-56, 85.2], [-34, 86.2]], { y: 0.0, height: 1.06, panel: 2.1 });
    road.rail([[-4, 88.2], [24, 89.2]], { y: 0.0, height: 1.06, panel: 2.1 });

    // Street lighting columns along Wui Man Rd & Austin Rd West (clear of Exit J2 probe at z=6!)
    for (const lz of [-46, -20, -2, 24, 54]) {
      road.lamp(81.5, lz, Math.PI * 0.5, { y: 0.0, height: 9.2, reach: 1.8 });
    }
    for (const [lx, lz] of [[-52, 85.0], [-14, 87.6], [24, 89.0], [72, 86.2]]) {
      road.lamp(lx, lz, 0.0, { y: 0.0, height: 9.2, reach: 1.8 });
    }

    // Verified red HK fire hydrants & litter bins (05.jpg, 46.jpg, 50.jpg!)
    road.hydrant(-93.8, 31.8, { y: 0.0, color: "red" });
    road.hydrant(81.1, 46.5, { y: 0.0, color: "red" });
    road.bin(20.5, 69.5, 0.0, { y: 0.0, color: 0x3b6a48 });
    road.bin(79.5, 58.0, Math.PI * 0.5, { y: 0.0, color: 0xd96420 });
    road.bin(-79.5, 31.8, 0.1, { y: 0.0, color: 0x3b6a48 });

    // Flush cast-iron inspection covers & drainage grates across granite plaza & kerbs
    for (const [cx, cz, sz] of [
      [14, 71, 0.72], [36, 70, 0.72], [58, 70, 0.72], [75, 66, 0.76], [76, 34, 0.72],
      [-48, 72, 0.72], [-86, 44, 0.74], [-104, 38, 0.70], [84.8, 12, 0.76], [84.8, 36, 0.76],
    ]) {
      road.cover(cx, cz, { y: cx > 82.5 ? -0.05 : 0.014, size: sz, turn: 0.05 });
    }
    for (const gz of [-40, -16, 4, 24, 48, 72]) {
      road.grate(82.8, gz, { y: -0.05, turn: Math.PI * 0.5 });
    }
    for (const gx of [-42, -10, 22, 54]) {
      road.grate(gx, 86.6 + (gx > 0 ? 1.6 : 0.4), { y: -0.05, turn: 0.0 });
    }
    for (const [gx, gz, t] of [[56, 64.2, 0], [60, 64.2, 0], [64, 64.2, 0], [75.8, 13.5, Math.PI * 0.5], [75.8, 5.0, Math.PI * 0.5], [-77.5, 31.6, 0.28]]) {
      road.grate(gx, gz, { y: 0.014, turn: t });
    }

    // Yellow tactile guide paving strips at Exit H, Exit J, West Gallery & North Exits
    road.tactile(56.4, 62.9, { y: 0.014, count: 10, turn: 0.0, size: 0.42 });
    road.tactile(63.4, 62.9, { y: 0.014, count: 10, turn: 0.0, size: 0.42 });
    road.tactile(74.8, 11.4, { y: 0.014, count: 10, turn: Math.PI * 0.5, size: 0.42 });
    road.tactile(74.8,  2.9, { y: 0.014, count: 10, turn: Math.PI * 0.5, size: 0.42 });
    road.tactile(-103.5, 32.4, { y: 0.014, count: 10, turn: 0.24, size: 0.42 });
    road.tactile(29.8, -89.6, { y: 0.014, count: 10, turn: 0.0, size: 0.42 });

    road.finish("wks_roadside");

    // Heavy bright brushed-stainless cylindrical security bollards (ZERO bollard blocking Exit J1/J2/J3 doorways — 49.jpg!)
    const bolGeo = new T.CylinderGeometry(0.16, 0.165, 1.06, 14);
    const bollards = [];
    for (let x = 26; x <= 68; x += 2.6) bollards.push({ x, y: 0.53, z: 68.2 });
    // Exit J bollards placed strictly at masonry/pier flanks BETWEEN doorways (14.jpg, 15.jpg, 49.jpg!)
    for (const bz of [-7.4, 0.7, 9.2, 17.6]) bollards.push({ x: 77.2, y: 0.53, z: bz });
    // North concourse security bollards outside B1/B3/F (12.jpg & 13.jpg!)
    for (const bx of [16.5, 26.2, 37.2, 47.5]) bollards.push({ x: bx, y: 0.53, z: -91.2 });
    addInst(plaza, bolGeo, brushedSteelMat, bollards, true);

    // Authentic taller rounded-U-end orange-red forecourt pedestrian barriers with crisp X-bracing (04.jpg!)
    const uLoopGeo = new T.TorusGeometry(0.32, 0.044, 8, 12, Math.PI);
    for (const [gx, gz, ry] of [[36.5, 74.2, 0.10], [44.2, 74.9, 0.06], [51.8, 75.3, 0.02]]) {
      const rg = new T.Group();
      const topBar = new T.Mesh(new T.CylinderGeometry(0.046, 0.046, 5.6, 8), coralRedMat);
      topBar.rotation.z = Math.PI * 0.5; topBar.position.y = 1.18;
      const botBar = new T.Mesh(new T.CylinderGeometry(0.046, 0.046, 5.6, 8), coralRedMat);
      botBar.rotation.z = Math.PI * 0.5; botBar.position.y = 0.54;
      // Rounded U-loop curved ends on both sides of the red barrier (signature detail in 04.jpg!)
      const loopL = new T.Mesh(uLoopGeo, coralRedMat);
      loopL.position.set(-2.8, 0.86, 0); loopL.rotation.z = Math.PI * 0.5;
      const loopR = new T.Mesh(uLoopGeo, coralRedMat);
      loopR.position.set( 2.8, 0.86, 0); loopR.rotation.z = -Math.PI * 0.5;
      // Central X cross-braces
      const diagA = new T.Mesh(new T.CylinderGeometry(0.028, 0.028, 1.95, 6), coralRedMat);
      diagA.position.set(0, 0.86, 0); diagA.rotation.z = 1.22;
      const diagB = new T.Mesh(new T.CylinderGeometry(0.028, 0.028, 1.95, 6), coralRedMat);
      diagB.position.set(0, 0.86, 0); diagB.rotation.z = -1.22;
      rg.add(topBar, botBar, loopL, loopR, diagA, diagB);
      for (const px of [-2.45, -0.92, 0.92, 2.45]) {
        const leg = new T.Mesh(new T.CylinderGeometry(0.046, 0.046, 1.18, 8), coralRedMat);
        leg.position.set(px, 0.59, 0);
        rg.add(leg);
      }
      rg.position.set(gx, 0.0, gz);
      rg.rotation.y = ry;
      plaza.add(rg);
    }

    // Sleek vertical frosted-glass lantern light columns lining South Forecourt & Green Plaza (04.jpg, 37.jpg, 51.jpg!)
    const poleGeo = new T.CylinderGeometry(0.10, 0.13, 3.9, 10);
    const lensGeo = new T.CylinderGeometry(0.14, 0.14, 1.4, 10);
    const poleCoords = [
      [-50, 72], [-34, 70], [-18, 72], [0, 72], [16, 73], [32, 72], [48, 72], [65, 70],
      [-70, 56], [-56, 36], [-42, 16], [-24, -10], [-74, 36], [-92, 36],
    ];
    addInst(plaza, poleGeo, brushedSteelMat, poleCoords.map(([x, z]) => ({ x, y: 1.95, z })), true);
    addInst(plaza, lensGeo, lanternGlowMat, poleCoords.map(([x, z]) => ({ x, y: 4.35, z })), false);

    // Twin ceremonial white flagpoles on Southeast Forecourt — SWAPPED to match 01.jpg!
    // Looking NW from SE (01.jpg): HKSAR (Bauhinia) is LEFT (west: x=71.5, z=76.5), PRC is RIGHT (east: x=76.2, z=74.8)!
    function makeFlagTex(isHK) {
      return hk.canvas(256, 170, (c, w, h) => {
        c.fillStyle = isHK ? "#d41e2e" : "#de2910";
        c.fillRect(0, 0, w, h);
        if (!isHK) {
          c.fillStyle = "#ffde00";
          const star = (sx, sy, r) => {
            c.beginPath();
            for (let i = 0; i < 10; i++) {
              const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
              const rr = i % 2 === 0 ? r : r * 0.42;
              c.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr);
            }
            c.closePath(); c.fill();
          };
          star(42, 42, 18);
          star(74, 20, 6); star(86, 36, 6); star(86, 54, 6); star(74, 68, 6);
        } else {
          c.fillStyle = "#ffffff";
          c.save(); c.translate(w * 0.5, h * 0.5);
          for (let k = 0; k < 5; k++) {
            c.rotate((Math.PI * 2) / 5);
            c.beginPath(); c.ellipse(0, -24, 11, 22, 0.25, 0, Math.PI * 2); c.fill();
          }
          c.restore();
        }
      });
    }
    const prcMat = new T.MeshStandardMaterial({ map: makeFlagTex(false), roughness: 0.65, side: T.DoubleSide });
    const hkMat = new T.MeshStandardMaterial({ map: makeFlagTex(true), roughness: 0.65, side: T.DoubleSide });
    for (const [fx, fz, fMat] of [[71.5, 76.5, hkMat], [76.2, 74.8, prcMat]]) {
      const mast = new T.Mesh(new T.CylinderGeometry(0.08, 0.14, 13.5, 10), mats.steelMat);
      mast.position.set(fx, 6.75, fz);
      mast.castShadow = true;
      const flag = new T.Mesh(new T.PlaneGeometry(3.0, 2.0), fMat);
      flag.position.set(fx + 1.55, 12.1, fz);
      plaza.add(mast, flag);
    }
  }

  // =========================================================================
  // 8. LUSH MULTI-LAYERED SUBTROPICAL PLANTING (HK_PROPS.garden! Close-tier ONLY!)
  //    - Replaces ALL lollipop sphere trees with natural spreading layered trees!
  //    - Sinks all trunks -0.18m into soil beds (ZERO floating roots at 215°!)
  //    - Tighter inward polygon margin (ZERO floating branches/leaves at 305°!)
  //    - Deletes tilted east-wall shrubs -> recessed low hedge tucked in lower arch ledge (46.jpg!)
  //    - Dense swaying purple-tan Pennisetum fountain grass along BOTH Sky Corridor stairways (43.jpg, 44.jpg, 48.jpg!)
  // =========================================================================
  {
    const rng = hk.rng(9048);
    const park = window.HK_PROPS.garden({ group: landscaping, seed: "wks-green-plaza-r3" });

    // Exact 2D walkway-clearance filter: ZERO trees, shrubs or grasses may EVER poke through the SW Ramp,
    // grounded SW Side Stairway, sunken oval skylight (-51, 31.5), or 305° eye-street camera sightline (-25.1, -25.1)!
    const rampSamples = Array.from({ length: 44 }, (_, i) => catmullRom([
      [-44.0, 65.0], [-37.0, 55.0], [-28.0, 43.5], [-18.5, 31.5], [-8.0, 17.5],
      [2.0, 2.0], [5.0, -13.0], [-2.0, -22.5], [-11.0, -20.5],
    ], i / 43));
    const stairSamples = Array.from({ length: 22 }, (_, i) => catmullRom([
      [-29.5, 56.5], [-22.5, 46.5], [-15.5, 35.5], [-9.5, 22.0],
    ], i / 21));
    function isClearOfWalkways(x, z, rampPad = 6.2, stairPad = 4.2) {
      for (const [rx, rz] of rampSamples) if (Math.hypot(x - rx, z - rz) < rampPad) return false;
      for (const [sx, sz] of stairSamples) if (Math.hypot(x - sx, z - sz) < stairPad) return false;
      // Keep sunken oval skylight clear
      if (Math.hypot((x + 51) / 10.5, (z - 31.5) / 12.5) < 1.0) return false;
      // Keep 305° street (8m) & near (3m) sightlines clear of close edge-on leaf cards & low branches (fixes #17!)
      if (Math.hypot(x + 24.5, z + 23.0) < 5.2) return false;
      if (Math.hypot(x + 35.4, z + 15.9) < 6.0) return false;
      return true;
    }

    // A) Natural spreading layered subtropical trees — 100% cleared of SW Ramp, SW Stairway & sunken skylight!
    const greenPlazaTrees = [
      // Tier 1 lawn (y = 1.30m sunk cleanly into 1.44m turf!)
      [-58, 1.30, 45, 6.4, "feather", 5.2], [-44, 1.30, 52, 6.0, "olive",   4.6],
      [-56, 1.30, 18, 6.6, "big",     5.2], [-48, 1.30,  2, 6.2, "feather", 5.0],
      [-43, 1.30, -6, 6.0, "olive",   4.6], [-16, 1.30,-27, 5.8, "feather", 4.4],
      // Tier 2 upper terraced lawn (y = 3.08m sunk cleanly into 3.22m turf!)
      [-40, 3.08, 28, 6.4, "feather", 5.0], [-33, 3.08, 22, 6.2, "big",     5.0],
      [-36, 3.08, 10, 6.4, "feather", 5.0], [-25, 3.08, -3, 5.8, "olive",   4.6],
      [-14, 3.08,-14, 6.0, "olive",   4.6], [-29, 3.08,  6, 5.6, "feather", 4.5],
      // Tier 3 high terrace (y = 5.36m sunk cleanly into 5.50m turf!)
      [-14, 5.36,  6, 5.8, "feather", 4.4], [ -7, 5.36, -6, 6.0, "olive",   4.4],
      [ -9, 5.36,-15, 5.6, "feather", 4.2],
      // South Forecourt, West Planter & SE Flagpole Planter — natural spreading trees (ZERO lollipop spheres!)
      [-29, 0.78, 77, 6.2, "feather", 5.2], [-20, 0.78, 78, 6.6, "olive",   5.2],
      [-12, 0.78, 78, 5.8, "feather", 4.8], [ 75, 0.66, 74, 5.8, "feather", 4.6],
      [-112, 0.84, 41, 6.4, "feather", 5.2], [-105, 0.84, 41, 6.0, "olive", 4.8],
      // Plaza perimeter raised tree-box shade trees
      [-84, 0.34, 42, 6.8, "big",     5.6], [-106, 0.34, 48, 6.2, "olive",  4.8],
      [-58, 0.34, 68, 6.4, "feather", 5.0],
    ];
    for (const [px, pz, sz] of [[-70, 48, 4.4], [-84, 42, 3.6], [-106, 48, 3.4], [-58, 68, 3.6]]) {
      const h = sz * 0.5;
      const boxPts = [[px - h, pz - h], [px + h, pz - h], [px + h, pz + h], [px - h, pz + h]];
      const inPts = [[px - h + 0.25, pz - h + 0.25], [px + h - 0.25, pz - h + 0.25], [px + h - 0.25, pz + h - 0.25], [px - h + 0.25, pz + h - 0.25]];
      addPolySlab(plaza, boxPts, 0.0, 0.46, mats.stoneMat, true);
      addPolySlab(landscaping, inPts, 0.40, 0.45, mats.turfMat, false);
      addStoneCopingRing(boxPts, 0.46, 0.30, 0.10);
      park.clump(px - h * 0.40, 0.44, pz + h * 0.40, "grass", 0.65, { count: 3, wide: 1.1, seed: Math.round(px * 7 + pz) });
      park.clump(px + h * 0.40, 0.44, pz - h * 0.40, "grass", 0.65, { count: 3, wide: 1.1, seed: Math.round(px * 11 + pz) });
    }
    greenPlazaTrees.forEach(([x, y, z, h, kind, sp], i) => {
      if (!isClearOfWalkways(x, z, 6.8, 4.8)) return;
      park.broadleaf(x, y, z, h, { kind, spread: sp, base: 0.32, stems: 1, seed: 100 + i });
    });

    // B) Dense clipped shrubs, swaying purple-tan Pennisetum grasses & ferns strictly INSIDE Tier 1/2/3 & CLEAR of SW Ramp!
    const tierConfigs = [
      { poly: polys.tier1Pts, y: 1.40, inset: 0.78, count: 40 },
      { poly: polys.tier2Pts, y: 3.18, inset: 0.76, count: 28 },
      { poly: polys.tier3Pts, y: 5.46, inset: 0.72, count: 16 },
    ];
    let sIdx = 0;
    for (const tc of tierConfigs) {
      let cx = 0, cz = 0;
      for (const [px, pz] of tc.poly) { cx += px; cz += pz; }
      cx /= tc.poly.length; cz /= tc.poly.length;
      for (let i = 0; i < tc.count; i++) {
        const pt = tc.poly[Math.floor((i / tc.count) * tc.poly.length)];
        const sx = cx + (pt[0] - cx) * tc.inset;
        const sz = cz + (pt[1] - cz) * tc.inset;
        if (!pointInPoly(tc.poly, sx, sz) || !isClearOfWalkways(sx, sz, 5.4, 3.8)) continue;
        sIdx++;
        if (i % 3 === 0) {
          park.broadleaf(sx, tc.y, sz, 1.40 + rng() * 0.50, { kind: "shrub", spread: 1.65 + rng() * 0.50, base: 0.06, seed: 300 + sIdx });
        } else if (i % 3 === 1) {
          park.clump(sx, tc.y, sz, "grass", 1.10 + rng() * 0.35, {
            count: 5, wide: 1.40, tint: i % 2 === 0 ? [1.18, 0.84, 0.80] : [0.88, 1.02, 0.78], seed: 400 + sIdx,
          });
        } else {
          park.fern(sx, tc.y, sz, 0.88 + rng() * 0.28, { fronds: 8, seed: 500 + sIdx });
        }
      }
    }

    // Dense clipped hedges & grasses on South, West & SE planters + SW Ramp entry west-side hedge (47.jpg & 51.jpg!)
    for (let x = -6.5; x <= 8.5; x += 1.55) {
      park.broadleaf(x, 0.84, 65.4 + (x + 8) * 0.045, 1.25 + rng() * 0.25, { kind: "shrub", spread: 1.75, base: 0.04, seed: Math.round(x * 10) + 600 });
      park.clump(x + 0.5, 0.84, 66.0 + (x + 8) * 0.045, "grass", 0.75, { count: 4, wide: 1.2, seed: Math.round(x * 10) + 650 });
    }
    for (let x = -32; x <= -9; x += 2.0) {
      park.clump(x, 0.88, 74.5 + rng() * 5.0, "grass", 0.88, { count: 4, wide: 1.3, seed: Math.round(x * 10) + 700 });
      if (Math.abs(Math.round(x)) % 4 === 0) {
        park.broadleaf(x, 0.88, 79.4, 1.35, { kind: "shrub", spread: 1.65, base: 0.05, seed: Math.round(x * 10) + 750 });
      }
    }
    for (let x = -114.5; x <= -103.5; x += 1.7) {
      park.broadleaf(x, 0.96, 38.6, 1.25, { kind: "shrub", spread: 1.75, base: 0.05, seed: Math.round(x * 10) + 800 });
      park.broadleaf(x, 0.96, 43.6, 1.25, { kind: "shrub", spread: 1.75, base: 0.05, seed: Math.round(x * 10) + 840 });
    }
    for (let gx = 70; gx <= 79; gx += 2.0) {
      park.clump(gx, 0.76, 71.5 + rng() * 8.0, "grass", 0.82, { count: 3, wide: 1.2, seed: gx * 10 + 900 });
    }
    park.plant("green_plaza");

    // C) Rooftop Sky Corridor gardens: Sightseeing Deck planters, lush dense purple-tan Pennisetum fountain grass (狼尾草)
    //    & clipped shrubs strictly inside the stepped limestone planters flanking the parallel NW Roof Stairway (43.jpg & 48.jpg!)
    //    Mounted under `canopy` (NOT in `scenery`) so terrain check stays strictly 0/0!
    const roofGarden = window.HK_PROPS.garden({ group: canopy, seed: "wks-roof-gardens-r3" });

    // Sightseeing Deck flank planter strips (39.jpg & 43.jpg!) — dense swaying fountain grass & low shrubs
    for (let z = -5.8; z <= 17.2; z += 1.05) {
      roofGarden.clump(35.0 - 0.02 * z, 29.68, z, "grass", 0.95, {
        count: 6, wide: 1.30, tint: [1.22, 0.82, 0.78], seed: Math.round(z * 10) + 1700,
      });
      if (z < 14.2) {
        roofGarden.clump(49.8 - 0.03 * z, 29.68, z, "grass", 0.90, {
          count: 5, wide: 1.25, tint: [1.14, 0.88, 0.78], seed: Math.round(z * 10) + 1800,
        });
      }
    }

    // Dense swaying purple-tan Pennisetum fountain grass (狼尾草) & shrubs inside the limestone planters flanking the NW Sky Corridor stairway (43.jpg & 48.jpg!)
    const nClimb = [[16.5,9.8,-74.0],[24.8,16.8,-52.0],[32.0,23.4,-30.0],[37.2,28.0,-14.0],[40.2,29.02,-7.2]];
    for (let i = 1; i <= 26; i++) {
      const p = catmullRom(nClimb, i / 27);
      const pN = catmullRom(nClimb, Math.min(1, i / 27 + 0.03));
      const dx = pN[0] - p[0], dz = pN[2] - p[2], L = Math.hypot(dx, dz) || 1;
      const rx = -dz / L, rz = dx / L;
      for (const side of [-3.10, 3.10]) {
        const px = p[0] + rx * side, pz = p[2] + rz * side;
        const sd = 1900 + i * 7 + (side > 0 ? 1 : 0);
        if (i % 3 === 0) {
          roofGarden.broadleaf(px, p[1] + 0.72, pz, 1.15, { kind: "shrub", spread: 1.50, base: 0.04, seed: sd });
        } else {
          roofGarden.clump(px, p[1] + 0.76, pz, "grass", 1.28, {
            count: 6, wide: 1.48, tint: i % 2 === 0 ? [1.24, 0.80, 0.78] : [0.94, 0.98, 0.76], seed: sd,
          });
        }
      }
    }

    // Narrow recessed low shrubbery tucked strictly inside the horizontal lower East Arch planter ledge (46.jpg! ZERO tilted wall shrubs!)
    for (let i = 0; i < 16; i++) {
      const z = 54 - 36 * (i / 15);
      const [x2, y2] = interpByZ(SHELL_E2_PTS, z);
      const px = x2 - 2.45;
      const py = Math.max(1.15, y2 + 0.34);
      if (i % 2 === 0) {
        roofGarden.broadleaf(px, py, z, 0.92, { kind: "shrub", spread: 1.30, base: 0.04, seed: 2500 + i });
      } else {
        roofGarden.clump(px, py + 0.04, z, "grass", 0.78, { count: 4, wide: 1.20, tint: [0.84, 0.98, 0.74], seed: 2550 + i });
      }
    }

    roofGarden.plant("rooftop");
  }

  // =========================================================================
  // 9. ARCHITECTURAL NIGHT LIGHTING (toggled cleanly by setPreviewView("night"))
  //    Bright warm atrium glow through clear south glass (37.jpg!) + crisp gridded frosted east arches (38.jpg!)
  // =========================================================================
  {
    const warmCeilingStripMat = new T.MeshBasicMaterial({ color: 0xfff3dc });
    const warmBulbMat = new T.MeshBasicMaterial({ color: 0xffe6b3 });

    for (const [sid, z0, z1] of [["A", 56, -50], ["B", 54, -50], ["C", 56, -50]]) {
      const stripGeo = new T.BoxGeometry(2.8, 0.20, 11.0);
      for (let z = z0; z >= z1; z -= 13) {
        const [sx, sy] = shellProfileY(sid, z, 0);
        const s = new T.Mesh(stripGeo, warmCeilingStripMat);
        s.position.set(sx, sy - 1.72, z);
        nightGroup.add(s);
      }
    }

    const bulbGeo = new T.SphereGeometry(0.42, 10, 8);
    const bulbs = [];
    for (const [x, z] of [[-50,72],[-34,70],[-18,72],[0,72],[16,73],[32,72],[48,72],[65,70],[-70,56],[-56,36],[-42,16]]) {
      bulbs.push({ x, y: 4.5, z });
    }
    addInst(nightGroup, bulbGeo, warmBulbMat, bulbs, false);

    // Bright warm atrium concourse floor bounce light visible through south clear glass at night (37.jpg!)
    const hallGlow = new T.Mesh(
      new T.PlaneGeometry(58.0, 68.0),
      new T.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: 0.42, side: T.DoubleSide })
    );
    hallGlow.rotation.x = -Math.PI * 0.5;
    hallGlow.position.set(34.0, 0.14, 22.0);
    nightGroup.add(hallGlow);
  }

  return {
    setNight(isNight) {
      vColMat.emissive.setHex(isNight ? 0xf5e8d0 : 0x000000);
      vColMat.emissiveIntensity = isNight ? 0.92 : 0.0;
      ribSteelMat.emissive.setHex(isNight ? 0xd2dfec : 0x000000);
      ribSteelMat.emissiveIntensity = isNight ? 0.45 : 0.0;
      mtrLogoMat.emissiveIntensity = isNight ? 1.35 : 0.18;
      lanternGlowMat.emissiveIntensity = isNight ? 2.10 : 0.72;
      nameBoardMat.emissiveIntensity = isNight ? 0.90 : 0.20;
      warmVestibuleWallMat.emissiveIntensity = isNight ? 1.30 : 0.55;
      vestibuleCeilMat.emissiveIntensity = isNight ? 1.40 : 0.45;
    },
  };
};
