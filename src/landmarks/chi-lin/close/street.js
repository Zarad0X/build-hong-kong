/* Close-tier Fung Tak Road & Chi Lin Drive streetscape for Chi Lin Nunnery (志蓮淨苑), Round 2,
 * powered by HK_PROPS.roadside. Strictly terminates north of Z = 79.90 m so Nan Lian Garden's
 * Ping Qiao footbridge (Z = 80.11..80.61 m) meets the forecourt with zero overlap.
 * Refs: 61.jpg, 62.jpg, 57.jpg (Fung Tak Road & Flat Bridge stair), 40.jpg, 41.jpg (Chi Lin Drive),
 *       02.jpg, 03.jpg (West Gate exterior stairs), 51.jpg & 66.jpg (Forecourt bronze lotus bollards & pillar lanterns). */
window.buildChiLinCloseStreet = function buildChiLinCloseStreet(k) {
  const { T, arch, ground, hk, m, PI, box, col, mesh, inst, smallCyl, Y_FORE } = k;

  const r = window.HK_PROPS.roadside({ hk, group: ground, seed: "chi-lin" });
  const onMap = Boolean(hk.atlas);

  // Smooth organic rounded-corner world-space perimeter feathering (Zarad0X Fix #4 — ZERO hard-cut slab edges, straight lines or side skirts on map!)
  // On mapExterior (hk.atlas): fades Fung Tak Rd, Chi Lin Dr & wooded north/west slopes cleanly into the dark OpenFreeMap basemap right outside the walls.
  // In viewer: preserves full crisp HK sidewalk/road right beside the temple while still feathering outer edges smoothly into the dark backdrop!
  const edgeFadeGLSL = onMap ? `
    float clEdge(vec3 p){
      float wob = 1.6 * sin(p.z * .12 + p.x * .07) + 1.0 * cos(p.z * .27 - p.x * .15);
      float dxE = max(0., p.x - 39.2);
      float dxW = max(0., -38.6 - p.x);
      float dzN = max(0., -79.2 - p.z);
      // Follows central projecting forecourt abutment (+Z = 80.0 for |X|<13) so Fung Tak Rd seats solidly under its wall foot before fading cleanly into dark basemap!
      float southWall = 75.4 + 4.6 * (1. - smoothstep(12.6, 14.2, abs(p.x)));
      float dzS = max(0., p.z - southWall);
      // Rounded-corner organic SDF outside the monastery podium — ZERO 90-deg slab corners or straight ruler edges!
      float fE = 1. - smoothstep(0.6, 7.2, dxE);
      float fW = 1. - smoothstep(0.4, 7.4 + wob, dxW);
      float fN = 1. - smoothstep(0.4, 6.2 + wob, dzN);
      float fS = 1. - smoothstep(0.4, 4.4, dzS);
      float fCorner = 1. - smoothstep(2.2, 6.4, length(vec2(max(dxE, dxW), max(dzN, dzS))));
      return clamp(fE * fW * fN * fS * fCorner, 0., 1.);
    }
  ` : `
    float clEdge(vec3 p){
      float wob = 1.4 * sin(p.z * .13 + p.x * .08) + 0.8 * cos(p.z * .28 - p.x * .16);
      float fE = 1. - smoothstep(43.4, 46.9, p.x);
      float fW = smoothstep(-46.9 + wob, -41.6 + wob, p.x);
      float fN = smoothstep(-85.4 + wob, -79.6 + wob, p.z);
      // Keep full Fung Tak Road asphalt solid across 210° street/near views in front of central abutment (Z=79.95..86.4) before soft fade!
      float fS = 1. - smoothstep(86.4, 88.3, p.z);
      return clamp(fE * fW * fN * fS, 0., 1.);
    }
  `;
  function wrapEdgeFade(mat0, keySuffix, darkMapBlend = true, keepDepth = false) {
    const mt = mat0.clone();
    mt.transparent = true;
    mt.depthWrite = keepDepth;
    mt.side = T.DoubleSide;
    const prev = mat0.onBeforeCompile;
    const prevKey = mat0.customProgramCacheKey ? mat0.customProgramCacheKey() : "";
    mt.userData = { ...mat0.userData };
    mt.customProgramCacheKey = () => prevKey + "-clfade6-" + keySuffix + (onMap ? "-map" : "-view");
    mt.onBeforeCompile = s => {
      if (prev) prev(s);
      // Ensure hkPos varying is available even on plain MeshStandardMaterials (e.g. roadside paint lines!)
      if (!s.fragmentShader.includes("varying vec3 hkPos")) {
        s.vertexShader = s.vertexShader
          .replace("void main() {", "varying vec3 hkPos;\nvoid main() {")
          .replace("#include <project_vertex>", "#include <project_vertex>\nhkPos=(modelMatrix*vec4(transformed,1.)).xyz;");
        s.fragmentShader = "varying vec3 hkPos;\n" + s.fragmentShader;
      }
      s.fragmentShader = s.fragmentShader
        .replace("void main() {", edgeFadeGLSL + "\nvoid main() {")
        .replace(
          "#include <opaque_fragment>",
          `float clA = clEdge(hkPos);` +
          (darkMapBlend && onMap ? `outgoingLight = mix(vec3(.011,.023,.032), outgoingLight, smoothstep(.04, .96, clA));` : "") +
          `diffuseColor.a *= clA;\n#include <opaque_fragment>`
        );
    };
    return mt;
  }

  // Feathered surface materials from HK_PROPS.roadside & weathered granite kerb
  const asphaltSouth = wrapEdgeFade(r.asphalt({ along: "x", tone: onMap ? 0.68 : 0.90, lane: 3.4 }), "asphS", true);
  const asphaltEast = wrapEdgeFade(r.asphalt({ along: "z", tone: onMap ? 0.66 : 0.88, lane: 3.2 }), "asphE", true);
  const hkBricks = wrapEdgeFade(r.bricks({ from: [0.155, 0.112, 0.095], to: [0.115, 0.088, 0.076], size: [0.21, 0.105] }), "brkS", true);
  const hkBricksTurn = wrapEdgeFade(r.bricks({ from: [0.150, 0.110, 0.094], to: [0.112, 0.086, 0.074], size: [0.21, 0.105], turn: true }), "brkE", true);
  const kerbFadeMat = wrapEdgeFade(m.graniteLight, "kerb", true, !onMap);
  const hillSlopeMat = wrapEdgeFade(m.hillSlope, "hill", true);

  const layPlane = (mat, x, y, z, w, d, order = -1) => {
    const g = new T.PlaneGeometry(w, d, 1, 1).rotateX(-PI * 0.5);
    const o = mesh(ground, mat, g, false);
    o.position.set(x, y, z);
    o.receiveShadow = true;
    o.renderOrder = order;
    return o;
  };

  // Helper: Gently sloping organic hillside apron dropping cleanly to Y = -0.02 at outer edges (zero vertical skirts!)
  function addHillSkirt(x0, x1, z0, z1, yInnerFn, nx = 10, nz = 24) {
    const w = x1 - x0, d = z1 - z0;
    const g = new T.PlaneGeometry(w, d, nx, nz).rotateX(-PI * 0.5);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const wx = (x0 + x1) * 0.5 + pos.getX(i);
      const wz = (z0 + z1) * 0.5 + pos.getZ(i);
      const und = 0.06 * Math.sin(wx * 0.35 + wz * 0.22) + 0.04 * Math.cos(wz * 0.52 - wx * 0.28);
      pos.setY(i, yInnerFn(wx, wz) + und);
    }
    g.computeVertexNormals();
    const o = mesh(ground, hillSlopeMat, g, false);
    o.position.set((x0 + x1) * 0.5, 0, (z0 + z1) * 0.5);
    o.receiveShadow = true;
    o.renderOrder = -2;
  }

  // =========================================================================
  // 1. FUNG TAK ROAD SOUTH FRONTAGE (continuous asphalt & kerb under Ping Qiao across full X=-46.6..+46.6 — ZERO sky gap at 210°!)
  // =========================================================================
  layPlane(asphaltSouth, 0, 0.02, 83.05, 93.2, 10.7, -2);
  // Narrow brick apron & granite kerb tucked cleanly against central projecting forecourt abutment (Z=79.7..80.85, X=-13.2..+13.2)
  layPlane(hkBricks, 0, 0.14, 80.22, 26.4, 1.06, -1);
  box(ground, kerbFadeMat, 0, 0.08, 80.80, 26.4, 0.16, 0.24);
  r.line([[-13.1, 81.14], [13.1, 81.14]], { y: 0.026, color: "yellow", width: 0.11 });
  for (const s of [-1, 1]) {
    layPlane(hkBricks, s * 29.8, 0.14, 75.65, 33.6, 4.1, -1);
    box(ground, kerbFadeMat, s * 29.2, 0.08, 77.78, 32.2, 0.16, 0.24);
    r.line([[s * 13.4, 78.16], [s * 43.2, 78.16]], { y: 0.026, color: "yellow", width: 0.11 });

    // Street lamps, drainage grates & utility covers along Fung Tak Road (61.jpg, 62.jpg)
    r.lamp(s * 16.2, 77.45, 0, { y: 0.14, height: 8.8, reach: 1.65 });
    r.lamp(s * 36.8, 77.45, 0, { y: 0.14, height: 8.8, reach: 1.65 });
    r.grate(s * 18.0, 78.05, { y: 0.02, turn: 0 });
    r.grate(s * 34.5, 78.05, { y: 0.02, turn: 0 });
    r.cover(s * 28.4, 76.25, { y: 0.14, size: 0.68, turn: 0 });
    r.cover(s * 15.2, 76.10, { y: 0.14, size: 0.56, turn: 0 });
  }
  // East Fung Tak Road: unbroken pedestrian guard rail; West Fung Tak Road: opens cleanly at Ping Qiao west stair (X=-18.8..-13.6)
  r.rail([[13.5, 77.56], [38.2, 77.56]], { y: 0.14, height: 1.06 });
  r.rail([[-38.2, 77.56], [-19.0, 77.56]], { y: 0.14, height: 1.06 });
  r.tactile(-17.4, 77.22, { y: 0.14, count: 7, turn: 0, size: 0.40 });
  r.bin(27.2, 76.95, 0, { y: 0.14, color: 0x3f4b3e });
  r.bin(-27.2, 76.95, 0, { y: 0.14, color: 0x3f4b3e });

  // =========================================================================
  // 2. CHI LIN DRIVE EAST FRONTAGE (X = +34.6 .. +47.0 m, Z = -82 .. +74.8 m — tucked inside Level 1/2/4 east wall feet!)
  // =========================================================================
  layPlane(hkBricksTurn, 38.05, 0.14, -3.6, 6.9, 156.8, -1);
  box(ground, kerbFadeMat, 41.62, 0.08, -3.6, 0.24, 0.16, 156.8);
  layPlane(asphaltEast, 44.35, 0.02, -3.6, 5.4, 156.8, -2);
  r.line([[42.02, -72.0], [42.02, 71.0]], { y: 0.026, color: "yellow", width: 0.10 });
  r.line([[44.80, -72.0], [44.80, 71.0]], { y: 0.026, color: "white", width: 0.10, dash: 2.2, gap: 3.8 });
  // HK galvanised roadside pedestrian guard rails at key Chi Lin Drive sections (41.jpg, 75-deg street view!)
  r.rail([[41.32, -46.0], [41.32, -30.0]], { y: 0.14, height: 1.04 });
  r.rail([[41.32, 8.0], [41.32, 22.0]], { y: 0.14, height: 1.04 });
  r.rail([[41.32, 56.0], [41.32, 68.0]], { y: 0.14, height: 1.04 });
  for (const lz of [-62, -34, -6, 22, 54]) {
    r.lamp(41.15, lz, PI * 0.5, { y: 0.14, height: 8.6, reach: 1.55 });
    r.grate(41.98, lz + 4.5, { y: 0.02, turn: PI * 0.5 });
    r.cover(39.7, lz - 3.0, { y: 0.14, size: 0.65, turn: 0 });
  }
  // Low dressed granite boundary wall & dark timber/iron fence segments along Chi Lin Drive south/mid reach (40.jpg, 41.jpg)
  for (const [z0, z1] of [[-6, 34], [49, 72]]) {
    const cz = (z0 + z1) * 0.5, len = z1 - z0;
    box(ground, m.granite, 38.05, 0.65, cz, 0.36, 1.05, len);
    box(ground, m.graniteLight, 38.05, 1.22, cz, 0.44, 0.14, len + 0.1);
    box(ground, m.timberDark, 38.05, 2.02, cz, 0.12, 0.10, len);
    box(ground, m.timberDark, 38.05, 1.38, cz, 0.12, 0.08, len);
    const nPosts = Math.max(2, Math.round(len / 4.0));
    for (let i = 0; i <= nPosts; i++) {
      const pz = z0 + (len * i) / nPosts;
      box(ground, m.granite, 38.05, 1.32, pz, 0.50, 2.38, 0.50);
      box(ground, m.graniteLight, 38.05, 2.55, pz, 0.58, 0.12, 0.58);
    }
  }

  // =========================================================================
  // 3. WEST SIDE WALKWAY + GENTLY SLOPING NORTH & WEST HILLSIDE LAWNS FADING INTO BASEMAP!
  // Tucked solidly inside ALL stepped retaining wall feet (X = -34.0, Z = -77.2) so ZERO wall-foot slit exists anywhere!
  // =========================================================================
  layPlane(hkBricksTurn, -38.05, 0.14, 48.0, 6.9, 55.6, -1);
  // Outer west granite kerb bordering the brick walk cleanly against the green hillside slope (ZERO gap at 255 deg!)
  box(ground, kerbFadeMat, -41.52, 0.08, 48.0, 0.24, 0.18, 55.6);
  // Gently sloping wooded west hillside lawn tucked cleanly underneath EVERY west wall (Level 1 -35.0, Level 2 -37.0, Level 4 -38.0)!
  addHillSkirt(-47.2, -34.0, -85.5, 75.4, (wx, wz) => {
    const t = Math.max(0, Math.min(1, (wx - -46.8) / (-37.6 - -46.8)));
    // Keep strictly beneath the West Gate brick walk (Y = 0.14) even with ±0.10 m undulation so grass never pokes through bricks!
    if (wz > 20.0 && wz < 75.4 && wx > -41.55) return 0.01;
    return -0.02 + 0.34 * t * t;
  }, 10, 28);
  // Gently sloping wooded north Axe Hill lawn tucked cleanly inside north retaining wall foot (Z = -77.2 .. -86.2)!
  addHillSkirt(-46.8, 41.8, -86.2, -77.2, (wx, wz) => {
    const t = Math.max(0, Math.min(1, (wz - -85.8) / (-78.6 - -85.8)));
    return -0.02 + 0.38 * t * t;
  }, 18, 6);

  for (const lz of [28, 52, 68]) {
    r.lamp(-40.8, lz, -PI * 0.5, { y: 0.14, height: 8.2, reach: 1.4 });
    r.cover(-39.6, lz + 2.5, { y: 0.14, size: 0.65, turn: 0 });
  }
  // West & East Gate Tang reddish-brown timber garden post lanterns flanking exterior stairs (02.jpg, 03.jpg!)
  for (const s of [-1, 1]) {
    for (const [lx, ly, lz] of [
      [s * 39.8, 0.14, 38.0], [s * 39.8, 0.14, 45.0],
      [s * 36.2, 3.20, 38.4], [s * 36.2, 3.20, 44.6],
    ]) {
      box(ground, m.graniteDark, lx, ly + 0.14, lz, 0.34, 0.28, 0.34);
      box(ground, m.timber, lx, ly + 1.15, lz, 0.15, 1.80, 0.15);
      box(ground, m.bronzeDark, lx, ly + 2.22, lz, 0.38, 0.42, 0.38);
      box(ground, m.lanternGlow, lx, ly + 2.22, lz, 0.24, 0.28, 0.24);
      box(ground, m.bronze, lx, ly + 2.50, lz, 0.56, 0.10, 0.56);
      col(ground, m.bronzeDark, lx, ly + 2.62, lz, 0.10, 0.16, smallCyl);
    }
  }

  r.finish("street");

  // Also feather roadside road-paint lines created inside r.finish("street") so NO bright yellow/white line cuts past the faded asphalt edge!
  const lineFadeCache = new Map();
  let lineIdx = 0;
  ground.traverse(o => {
    if (!o.isMesh || o.name !== "street_paint") return;
    if (!lineFadeCache.has(o.material)) {
      lineFadeCache.set(o.material, wrapEdgeFade(o.material, "rline" + (++lineIdx), true, false));
    }
    o.material = lineFadeCache.get(o.material);
    o.renderOrder = 0;
  });

  // =========================================================================
  // 4. FORECOURT SCULPTED BRONZE LOTUS-ORB BOLLARDS (51.jpg) & FLAT BRIDGE PILLAR TANG LANTERNS (66.jpg!)
  // =========================================================================
  const lotusOrbGeo = new T.IcosahedronGeometry(1, 1);
  for (const s of [-1, 1]) {
    for (const pz of [70.4, 74.8, 78.2]) {
      // Dark charcoal slate vertical edging tiles crowning each granite planter bed (51.jpg, 64.jpg)
      const px = s * 5.2;
      box(arch, m.darkSlate, px, Y_FORE + 0.86, pz - 1.15, 2.38, 0.20, 0.08);
      box(arch, m.darkSlate, px, Y_FORE + 0.86, pz + 1.15, 2.38, 0.20, 0.08);
      box(arch, m.darkSlate, px - 1.15, Y_FORE + 0.86, pz, 0.08, 0.20, 2.38);
      box(arch, m.darkSlate, px + 1.15, Y_FORE + 0.86, pz, 0.08, 0.20, 2.38);

      // Ornate carved bronze lotus-orb bollard: stepped octagonal granite plinth + waisted lotus pedestal + flared calyx + sculpted pierced bronze sphere (51.jpg!)
      const bx = s * 3.72, bz = pz + 0.72;
      col(arch, m.graniteDark, bx, Y_FORE + 0.08, bz, 0.46, 0.16, smallCyl);
      col(arch, m.bronzeDark, bx, Y_FORE + 0.26, bz, 0.38, 0.20, smallCyl);
      col(arch, m.bronze, bx, Y_FORE + 0.44, bz, 0.30, 0.18, smallCyl);
      col(arch, m.bronzeDark, bx, Y_FORE + 0.58, bz, 0.36, 0.10, smallCyl);
      col(arch, m.bronzeDark, bx, Y_FORE + 0.70, bz, 0.22, 0.16, smallCyl);
      col(arch, m.bronze, bx, Y_FORE + 0.84, bz, 0.36, 0.14, smallCyl);
      // Sculpted bronze lotus-petal calyx & pierced carved globe crowning the bollard (51.jpg!)
      inst(arch, m.bronze, lotusOrbGeo, bx, Y_FORE + 1.10, bz, 0.28, 0.26, 0.28, 0);
      col(arch, m.bronzeDark, bx, Y_FORE + 1.10, bz, 0.295, 0.06, smallCyl);
      col(arch, m.bronzeDark, bx, Y_FORE + 1.34, bz, 0.14, 0.10, smallCyl);
    }

    // Authentic tall sculpted bronze hexagonal Tang lantern atop each Flat Bridge outer granite pillar (66.jpg!)
    const lx = s * 12.7, lz = 79.3;
    col(arch, m.bronzeDark, lx, Y_FORE + 2.48, lz, 0.48, 0.20, smallCyl);
    col(arch, m.bronze, lx, Y_FORE + 2.66, lz, 0.38, 0.18, smallCyl);
    // Tall hexagonal bronze pierced lattice chamber (6 corner mullions + dim inner glass core, 66.jpg!)
    col(arch, m.lanternGlow, lx, Y_FORE + 3.12, lz, 0.26, 0.72, smallCyl);
    for (let k = 0; k < 6; k++) {
      const a = k * (PI / 3);
      box(arch, m.bronzeDark, lx + Math.cos(a) * 0.34, Y_FORE + 3.12, lz + Math.sin(a) * 0.34, 0.07, 0.78, 0.07);
    }
    col(arch, m.bronzeDark, lx, Y_FORE + 2.78, lz, 0.38, 0.08, smallCyl);
    col(arch, m.bronzeDark, lx, Y_FORE + 3.48, lz, 0.38, 0.08, smallCyl);
    // Flared multi-tier curved hexagonal Tang bronze canopy roof with curled eave corners & lotus orb finial (66.jpg!)
    col(arch, m.bronze, lx, Y_FORE + 3.60, lz, 0.72, 0.12, smallCyl);
    col(arch, m.bronzeDark, lx, Y_FORE + 3.74, lz, 0.54, 0.14, smallCyl);
    col(arch, m.bronze, lx, Y_FORE + 3.88, lz, 0.32, 0.14, smallCyl);
    inst(arch, m.bronzeDark, lotusOrbGeo, lx, Y_FORE + 4.04, lz, 0.13, 0.12, 0.13, 0);
  }
};
