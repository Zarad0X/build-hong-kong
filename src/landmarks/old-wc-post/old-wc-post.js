// 舊灣仔郵政局 · Old Wan Chai Post Office (221 Queen's Road East, Wan Chai, 1912–1913)
// Local metres with heading=193.25° (OSM way/184798462 + terraced heritage garden way/1466443250):
//   +Z faces  13.25° NNE (Queen's Road East main entrance facade & corner stair terrace),
//   -Z faces 193.25° SSW (uphill along Wan Chai Gap Road & South Dutch gable),
//   +X faces 283.25° WNW (West shuttered wing, West Dutch gable & terraced banyan garden),
//   -X faces 103.25° ESE (sloping Wan Chai Gap Road east flank).
window.buildOldWanChaiPostOffice = detail => {
  const kit = window.makeLandmarkParts("old-wc-post", detail);
  const { T, far, hk, pi, glass, metal, mat, box, tube, beam, slab, edge, body, base, roof, ground, done } = kit;
  const atlas = detail === "mapExterior";

  // Palette calibrated to 2019–2025 Wikimedia Commons daylight photos (56.jpg, 15.jpg, 09.jpg, 12.jpg, 46.jpg):
  // soft weathered warm-grey lime stucco (56.jpg #aaa096), matte charcoal dado & gable coping, cool dark weathered
  // grey-brown rough-chiselled HK ashlar granite plinth (56.jpg #685a4e), desaturated pine-green exterior shutters
  // & softer sage courtyard doors, charcoal clay tiles, antique warm-grey Cantonese green-brick (青磚), dusty terracotta tiles.
  const stucco = mat(0xc6c0b5, .93, .02);
  const stuccoTrim = mat(0xd1cbc0, .88, .02);
  const stuccoShade = mat(0xb5afa3, .92, .02);
  const darkDado = mat(0x34383b, .87, .04);
  const copingDark = mat(0x2d3135, .78, .06);
  const graniteWall = mat(0x6d645b, .93, .02);
  const graniteCoping = mat(0x787066, .88, .02);
  const sageGreen = mat(0x3e6b5c, .56, .05);
  const sageRail = mat(0x4b7466, .48, .20);
  const clayTile = mat(0x32302e, .76, .08);
  const clayRib = mat(0xffffff, .60, .10); // tinted per-instance via setColorAt to warm charcoal-umber/slate clay tiles
  const clayRidge = mat(0x272627, .74, .08);
  const greenBrick = mat(0x757065, .94, .02);
  const upperTerraceStone = mat(0x525452, .92, .02);
  const concreteRetain = mat(0xa8a397, .92, .02);
  const quarryTile = mat(0x9f7460, .90, .01);
  const brickSidewalk = mat(far ? 0x2c201e : 0x4e352e, .92, .01);
  const roadConcrete = mat(far ? 0x152027 : 0x24282b, .94, .01);
  const gapRoadPave = mat(far ? 0x19232a : 0x2b2f32, .93, .01);
  const kerbStone = mat(far ? 0x3b4145 : 0x6d6c66, .89, .02);
  const darkIron = mat(0x2b3034, .50, .42);
  const galvSteel = metal(0xa8afb3, .36);
  const innerTimber = mat(0xb2743c, .32, .04);
  const innerWall = mat(0xece4d4, .88, .02);
  const darkRafter = mat(0x243b30, .78, .04);
  const warmGlow = mat(0xfae2aa, .35, 0, { emissive: 0xf4be62, emissiveIntensity: .65 });
  const nightGlowMat = mat(0xfce3a6, .35, 0, { emissive: 0xffc65c, emissiveIntensity: 0.0 });
  const winGlass = glass("windows", 0x38525d, .08, 6, 2.5);
  const canopyGlass = glass("canopy", 0x6f9d97, .08, 4, 2.5);
  winGlass.transparent = true; winGlass.opacity = 0.44; winGlass.depthWrite = false;
  canopyGlass.transparent = true; canopyGlass.opacity = 0.50; canopyGlass.depthWrite = false;

  // Calibrated vertical elevations (metres above QRE sidewalk Y = 0.00):
  const Y = {
    road: -0.15,
    sidewalk: 0.00,
    plinthTop: 1.92,
    deck: 2.12,        // terrace deck, interior floor, courtyard quarry-tile level
    dadoTop: 2.60,     // weathered charcoal painted dado band top
    winSillW: 3.52,    // West Wing front shuttered window sills (calibrated to Jun 2025 56.jpg)
    winSillE: 3.12,    // East Flank tall casement window sills
    doorTop: 4.90,     // North front entrance arch crown
    eaves: 5.55,       // stucco eaves cornice base
    eavesTop: 5.72,    // top of moulded eaves fascia
    westRidge: 6.56,   // West Wing Chinese clay tile roof ridge
    longRidge: 6.96    // Long Wing Chinese clay tile roof ridge
  };

  // Exact OSM way/184798462 footprint dimensions (heading 193.25°):
  const EX0 = -3.65, EX1_N = 1.95, EX1_S = 1.65;
  const EZ_N = 7.85, EZ_MID = 3.75, EZ_S = -10.45;
  const WX0 = 1.65, WX1 = 7.65, WZ_N = 7.35, WZ_S = 3.75;
  const N_CX = (EX0 + EX1_N) / 2;   // -0.85 (North Gable centerline)
  const S_CX = (EX0 + EX1_S) / 2;   // -1.00 (Long Wing south centerline)
  const W_CZ = (WZ_S + WZ_N) / 2;   // +5.55 (West Wing ridge centerline)

  // Slope of Wan Chai Gap Road rising southward along East flank (X <= -3.65):
  // Y = -0.15 at QRE junction (Z >= 9.0) rising smoothly along 13.8% grade to Y = 2.68 at Z = -10.8
  function gapY(z) {
    if (z >= 9.0) return Y.road;
    const t = Math.max(0.0, (9.0 - z) / 19.8);
    return Y.road + t * (2.68 - Y.road);
  }

  // Close-detail helper (only mounted in mapExterior & viewer; ZERO distant leakage!)
  const fine = far ? null : window.oldWcPostDetails(kit, {
    atlas, detail,
    stucco, stuccoTrim, stuccoShade, darkDado, copingDark, graniteWall, graniteCoping,
    sageGreen, sageRail, clayTile, clayRib, clayRidge, greenBrick, upperTerraceStone,
    concreteRetain, quarryTile, brickSidewalk, roadConcrete, gapRoadPave, kerbStone,
    darkIron, galvSteel, innerTimber, innerWall, darkRafter, warmGlow, nightGlowMat,
    winGlass, canopyGlass,
    Y, EX0, EX1_N, EX1_S, EZ_N, EZ_MID, EZ_S, WX0, WX1, WZ_N, WZ_S, N_CX, S_CX, W_CZ, gapY
  });

  // Helper: pitched double-slope roof slab between two eaves lines and a ridge line
  function pitchedSlope(parent, material, xA, yA, zA, xB, yB, zB, len, axis, thick = 0.14) {
    const dx = xB - xA, dy = yB - yA, dz = zB - zA;
    const span = Math.hypot(dx, dy, dz);
    const mx = (xA + xB) / 2, my = (yA + yB) / 2, mz = (zA + zB) / 2;
    const geo = axis === "z"
      ? new T.BoxGeometry(span, thick, len)
      : new T.BoxGeometry(len, thick, span);
    const m = new T.Mesh(geo, material);
    m.position.set(mx, my, mz);
    if (axis === "z") m.rotation.z = Math.atan2(dy, dx);
    else m.rotation.x = -Math.atan2(dy, dz);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // Helper: authentic weathered charcoal-umber / slate-grey Cantonese double-barrel clay tile cover ribs
  // PLUS circular decorative eave-end tiles (瓦當) along every eaves edge (calibrated to 56.jpg, 15.jpg, 09.jpg!)
  function addTileRibs(parent, xEave, yEave, zEave, xRidge, yRidge, zRidge, len, axis, spacing = 0.22, seed = 1915) {
    if (far) return;
    const dx = xRidge - xEave, dy = yRidge - yEave, dz = zRidge - zEave;
    const span = Math.hypot(dx, dy, dz) + 0.08;
    const ribGeo = new T.CylinderGeometry(0.048, 0.050, span, 6, 1, false);
    const n = Math.max(4, Math.floor(len / spacing));
    const im = new T.InstancedMesh(ribGeo, clayRib, n + 1);
    const dummy = new T.Object3D();
    const c = new T.Color();
    const r = hk.rng(seed);
    // Authentic weathered charcoal-umber / dark brown-grey / slate Cantonese double-barrel clay tiles (56.jpg, 15.jpg, 09.jpg!)
    const palette = [0x2e2d2d, 0x3d3632, 0x484039, 0x33363b, 0x4e453d, 0x3b3836, 0x303338, 0x544b42];
    const mx = (xEave + xRidge) / 2, my = (yEave + yRidge) / 2 + 0.080, mz = (zEave + zRidge) / 2;
    // Circular Cantonese eave-end medallions (瓦當) capping the outer tip of each barrel rib (56.jpg, 09.jpg!)
    const wadangGeo = new T.CylinderGeometry(0.058, 0.058, 0.028, 8);
    const wadangIm = new T.InstancedMesh(wadangGeo, clayRib, n + 1);
    const eaveSlope = axis === "z" ? Math.atan2(dy, dx) : Math.atan2(dy, dz);
    for (let i = 0; i <= n; i++) {
      const off = -len / 2 + (len * i) / n;
      if (axis === "z") {
        dummy.position.set(mx, my, mz + off);
        dummy.rotation.set(0, 0, eaveSlope - pi / 2);
      } else {
        dummy.position.set(mx + off, my, mz);
        dummy.rotation.set(pi / 2 - eaveSlope, 0, 0);
      }
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
      c.setHex(palette[Math.floor(r() * palette.length)]);
      c.multiplyScalar(0.90 + r() * 0.24);
      im.setColorAt(i, c);
      // Place circular eave-end tile (瓦當) facing outward right at the eaves drip tip
      if (axis === "z") {
        const sgn = xEave < xRidge ? -1 : 1;
        dummy.position.set(xEave + sgn * 0.03, yEave + 0.088, zEave + off);
        dummy.rotation.set(0, 0, pi / 2);
      } else {
        const sgn = zEave < zRidge ? -1 : 1;
        dummy.position.set(xEave + off, yEave + 0.088, zEave + sgn * 0.03);
        dummy.rotation.set(pi / 2, 0, 0);
      }
      dummy.updateMatrix();
      wadangIm.setMatrixAt(i, dummy.matrix);
      wadangIm.setColorAt(i, c.clone().multiplyScalar(1.18));
    }
    im.castShadow = im.receiveShadow = true;
    wadangIm.castShadow = wadangIm.receiveShadow = true;
    parent.add(im);
    parent.add(wadangIm);
  }

  // ============================================================================
  // 1. ASHLAR GRANITE RETAINING PLINTH, CHARCOAL DADO BAND & MAIN L-SHAPED MASSING
  // ============================================================================
  const bldgPoly = [
    [EX0, EZ_N], [EX1_N, EZ_N], [EX1_N, WZ_N], [WX1, WZ_N],
    [WX1, WZ_S], [EX1_S, EZ_MID], [EX1_S, EZ_S], [EX0, EZ_S]
  ];
  slab(base, graniteWall, bldgPoly, -0.22, Y.plinthTop + 0.21);
  // Two-step projecting dressed granite plinth coping cornice (Y = 1.92..2.12, matching 56.jpg & 15.jpg!)
  const bedCopingPoly = [
    [EX0 - 0.05, EZ_N + 0.05], [EX1_N + 0.05, EZ_N + 0.05], [EX1_N + 0.05, WZ_N + 0.05],
    [WX1 + 0.05, WZ_N + 0.05], [WX1 + 0.05, WZ_S - 0.04], [EX1_S + 0.04, EZ_MID - 0.04],
    [EX1_S + 0.04, EZ_S - 0.05], [EX0 - 0.05, EZ_S - 0.05]
  ];
  const topCopingPoly = [
    [EX0 - 0.10, EZ_N + 0.10], [EX1_N + 0.10, EZ_N + 0.10], [EX1_N + 0.10, WZ_N + 0.10],
    [WX1 + 0.10, WZ_N + 0.10], [WX1 + 0.10, WZ_S - 0.06], [EX1_S + 0.06, EZ_MID - 0.06],
    [EX1_S + 0.06, EZ_S - 0.08], [EX0 - 0.10, EZ_S - 0.08]
  ];
  slab(base, graniteCoping, bedCopingPoly, Y.plinthTop, 0.07);
  slab(base, graniteCoping, topCopingPoly, Y.plinthTop + 0.07, Y.deck - (Y.plinthTop + 0.07));

  const wallT = 0.36;
  const hMain = Y.eaves - Y.dadoTop; // 2.95 m cream-white lime stucco above dado

  function wallSeg(x0, z0, x1, z1, yBot = Y.deck, yTop = Y.eaves, thick = wallT) {
    const e = edge([x0, z0], [x1, z1]);
    if (yBot < Y.dadoTop) {
      const hD = Math.min(Y.dadoTop, yTop) - yBot;
      e.panel(body, darkDado, 0, yBot + hD / 2, -thick / 2, e.w, hD, thick);
    }
    if (yTop > Y.dadoTop) {
      const y0 = Math.max(Y.dadoTop, yBot);
      const hS = yTop - y0;
      e.panel(body, stucco, 0, y0 + hS / 2, -thick / 2, e.w, hS, thick);
    }
  }

  if (far) {
    // Lightweight distant "map" shell: watertight L-shaped volume with charcoal dado & warm lime stucco
    slab(body, darkDado, bldgPoly, Y.deck, Y.dadoTop - Y.deck);
    slab(body, stucco, bldgPoly, Y.dadoTop, hMain);
  } else {
    // Full hollow exterior walls with REAL recessed door & window openings so interior is visible!
    const innerPoly = [
      [EX0 + 0.25, EZ_N - 0.25], [EX1_N - 0.25, EZ_N - 0.25], [EX1_N - 0.25, WZ_N - 0.25],
      [WX1 - 0.25, WZ_N - 0.25], [WX1 - 0.25, WZ_S + 0.25], [EX1_S - 0.25, EZ_MID + 0.25],
      [EX1_S - 0.25, EZ_S + 0.25], [EX0 + 0.25, EZ_S + 0.25]
    ];
    slab(body, innerTimber, innerPoly, Y.deck - 0.04, 0.08);
    // Solid interior plaster ceiling at Y = 5.42 so roof/sky never creates diagonal glitches behind transoms (56.jpg!)
    slab(body, innerWall, innerPoly, Y.eaves - 0.14, 0.12);

    // --- A. NORTH GABLE FRONT WALL (Z = EZ_N = +7.85) ---
    wallSeg(EX0, EZ_N, -1.38, EZ_N);
    wallSeg(-0.32, EZ_N, EX1_N, EZ_N);
    box(body, stucco, N_CX, (Y.doorTop + Y.eaves) / 2, EZ_N - wallT / 2, 1.12, Y.eaves - Y.doorTop, wallT);
    box(body, darkDado, EX1_N - 0.14, (Y.deck + Y.dadoTop) / 2, (WZ_N + EZ_N) / 2, 0.28, Y.dadoTop - Y.deck, EZ_N - WZ_N);
    box(body, stucco, EX1_N - 0.14, (Y.dadoTop + Y.eaves) / 2, (WZ_N + EZ_N) / 2, 0.28, hMain, EZ_N - WZ_N);

    // --- B. WEST WING FRONT WALL (Z = WZ_N = +7.35, taller/wider windows calibrated to 56.jpg!) ---
    box(body, darkDado, (EX1_N + WX1) / 2, (Y.deck + Y.dadoTop) / 2, WZ_N - wallT / 2, WX1 - EX1_N, Y.dadoTop - Y.deck, wallT);
    box(body, stucco, (EX1_N + WX1) / 2, (Y.dadoTop + Y.winSillW) / 2, WZ_N - wallT / 2, WX1 - EX1_N, Y.winSillW - Y.dadoTop, wallT);
    box(body, stucco, (EX1_N + WX1) / 2, (4.70 + Y.eaves) / 2, WZ_N - wallT / 2, WX1 - EX1_N, Y.eaves - 4.70, wallT);
    for (const [xa, xb] of [[EX1_N, 2.56], [3.60, 5.34], [6.38, WX1]]) {
      box(body, stucco, (xa + xb) / 2, (Y.winSillW + 4.70) / 2, WZ_N - wallT / 2, xb - xa, 4.70 - Y.winSillW, wallT);
    }

    // --- C. WEST GABLE END WALL (X = WX1 = +7.65) ---
    box(body, darkDado, WX1 - wallT / 2, (Y.deck + Y.dadoTop) / 2, W_CZ, wallT, Y.dadoTop - Y.deck, WZ_N - WZ_S);
    box(body, stucco, WX1 - wallT / 2, (Y.dadoTop + Y.eaves) / 2, W_CZ, wallT, hMain, WZ_N - WZ_S);

    // --- D. SOUTH COURTYARD WALL OF WEST WING (Z = WZ_S = +3.75) ---
    for (const [xa, xb] of [[WX0, 2.57], [3.53, 4.87], [5.83, WX1]]) {
      box(body, darkDado, (xa + xb) / 2, (Y.deck + Y.dadoTop) / 2, WZ_S + wallT / 2, xb - xa, Y.dadoTop - Y.deck, wallT);
      box(body, stucco, (xa + xb) / 2, (Y.dadoTop + Y.eaves) / 2, WZ_S + wallT / 2, xb - xa, hMain, wallT);
    }
    box(body, stucco, (WX0 + WX1) / 2, (4.34 + Y.eaves) / 2, WZ_S + wallT / 2, WX1 - WX0, Y.eaves - 4.34, wallT);

    // --- E. EAST FLANK WALL ALONG WAN CHAI GAP ROAD (X = EX0 = -3.65) ---
    box(body, darkDado, EX0 + wallT / 2, (Y.deck + Y.dadoTop) / 2, (-4.88 + EZ_N) / 2, wallT, Y.dadoTop - Y.deck, EZ_N - (-4.88));
    box(body, darkDado, EX0 + wallT / 2, (Y.deck + Y.dadoTop) / 2, (EZ_S + (-6.02)) / 2, wallT, Y.dadoTop - Y.deck, -6.02 - EZ_S);
    box(body, stucco, EX0 + wallT / 2, (Y.dadoTop + Y.winSillE) / 2, (-4.88 + EZ_N) / 2, wallT, Y.winSillE - Y.dadoTop, EZ_N - (-4.88));
    box(body, stucco, EX0 + wallT / 2, (4.68 + Y.eaves) / 2, (EZ_S + EZ_N) / 2, wallT, Y.eaves - 4.68, EZ_N - EZ_S);
    for (const [za, zb] of [[4.97, EZ_N], [-0.13, 3.93], [-4.88, -1.17], [EZ_S, -6.02]]) {
      const y0 = za < -5.5 ? Y.dadoTop : Y.winSillE;
      box(body, stucco, EX0 + wallT / 2, (y0 + 4.68) / 2, (za + zb) / 2, wallT, 4.68 - y0, zb - za);
    }

    // --- F. WEST COURTYARD WALL OF LONG WING (X = EX1_S = +1.65) ---
    // Courtyard window opening at Z=+0.53 spans Y=2.92..4.18 so segmental arch & voussoirs clear the canopy beam cleanly (09.jpg!)
    box(body, darkDado, EX1_S - wallT / 2, (Y.deck + Y.dadoTop) / 2, (-4.80 + EZ_MID) / 2, wallT, Y.dadoTop - Y.deck, EZ_MID - (-4.80));
    box(body, darkDado, EX1_S - wallT / 2, (Y.deck + Y.dadoTop) / 2, (EZ_S + (-6.10)) / 2, wallT, Y.dadoTop - Y.deck, -6.10 - EZ_S);
    box(body, stucco, EX1_S - wallT / 2, (Y.dadoTop + 2.92) / 2, (-4.80 + EZ_MID) / 2, wallT, 2.92 - Y.dadoTop, EZ_MID - (-4.80));
    box(body, stucco, EX1_S - wallT / 2, (4.18 + Y.eaves) / 2, (-4.80 + EZ_MID) / 2, wallT, Y.eaves - 4.18, EZ_MID - (-4.80));
    box(body, stucco, EX1_S - wallT / 2, (4.48 + Y.eaves) / 2, (EZ_S + (-4.80)) / 2, wallT, Y.eaves - 4.48, -4.80 - EZ_S);
    for (const [za, zb] of [[1.08, EZ_MID], [-4.80, -0.02], [EZ_S, -6.10]]) {
      const y0 = za < -5.5 ? Y.dadoTop : 2.92;
      const y1 = za < -5.5 ? 4.48 : 4.18;
      box(body, stucco, EX1_S - wallT / 2, (y0 + y1) / 2, (za + zb) / 2, wallT, y1 - y0, zb - za);
    }

    // --- G. SOUTH GABLE UPHILL WALL (Z = EZ_S = -10.45) ---
    box(body, darkDado, S_CX, (Y.deck + Y.dadoTop) / 2, EZ_S + wallT / 2, EX1_S - EX0, Y.dadoTop - Y.deck, wallT);
    box(body, stucco, S_CX, (Y.dadoTop + Y.eaves) / 2, EZ_S + wallT / 2, EX1_S - EX0, hMain, wallT);
  }

  // Moulded projecting eaves cornice running continuously along side & front eaves (Y = 5.46..5.72)
  box(body, stuccoTrim, (EX1_N + WX1) / 2, Y.eaves + 0.08, WZ_N + 0.09, WX1 - EX1_N + 0.22, 0.16, 0.22);
  box(body, stuccoTrim, (EX1_N + WX1) / 2, Y.eaves - 0.04, WZ_N + 0.04, WX1 - EX1_N + 0.14, 0.08, 0.10);
  box(body, stuccoTrim, (WX0 + WX1) / 2, Y.eaves + 0.08, WZ_S - 0.09, WX1 - WX0 + 0.16, 0.16, 0.22);
  box(body, stuccoTrim, EX0 - 0.09, Y.eaves + 0.08, (EZ_S + EZ_N) / 2, 0.22, 0.16, EZ_N - EZ_S + 0.12);
  box(body, stuccoTrim, EX0 - 0.04, Y.eaves - 0.04, (EZ_S + EZ_N) / 2, 0.10, 0.08, EZ_N - EZ_S + 0.06);
  box(body, stuccoTrim, EX1_S + 0.09, Y.eaves + 0.08, (EZ_S + EZ_MID) / 2, 0.22, 0.16, EZ_MID - EZ_S + 0.06);

  // ============================================================================
  // 2. CHINESE DOUBLE-PITCHED CHARCOAL CLAY TILED ROOFS, CHARCOAL-HOOD VENT DORMER & GABLES
  // ============================================================================
  const longLen = EZ_N - EZ_S - 0.26;
  const longCZ = (EZ_N + EZ_S) / 2;
  pitchedSlope(roof, clayTile, EX0 - 0.14, Y.eavesTop, longCZ, S_CX, Y.longRidge, longCZ, longLen, "z", 0.14);
  pitchedSlope(roof, clayTile, EX1_S + 0.14, Y.eavesTop, longCZ, S_CX, Y.longRidge, longCZ, longLen, "z", 0.14);
  box(roof, clayRidge, S_CX, Y.longRidge + 0.09, longCZ, 0.24, 0.22, longLen + 0.10);
  box(roof, clayRidge, EX0 - 0.14, Y.eavesTop + 0.03, longCZ, 0.12, 0.10, longLen + 0.06);
  box(roof, clayRidge, EX1_S + 0.14, Y.eavesTop + 0.03, (EZ_S + EZ_MID) / 2, 0.12, 0.10, EZ_MID - EZ_S + 0.04);
  const atticShapeL = new T.Shape();
  atticShapeL.moveTo(EX0 + 0.05, Y.eaves);
  atticShapeL.lineTo(EX1_S - 0.05, Y.eaves);
  atticShapeL.lineTo(S_CX, Y.longRidge + 0.02);
  atticShapeL.closePath();
  const atticGeoL = new T.ExtrudeGeometry(atticShapeL, { depth: 0.28, bevelEnabled: false });
  for (const za of [EZ_N - 0.36, EZ_S + 0.08]) {
    const m = new T.Mesh(atticGeoL, stucco);
    m.position.z = za;
    m.castShadow = m.receiveShadow = true;
    roof.add(m);
  }
  addTileRibs(roof, EX0 - 0.14, Y.eavesTop, longCZ, S_CX, Y.longRidge, longCZ, longLen, "z", 0.22, 1915);
  addTileRibs(roof, EX1_S + 0.14, Y.eavesTop, longCZ, S_CX, Y.longRidge, longCZ, longLen, "z", 0.22, 1916);

  // West Wing pitched roof (North QRE slope & South courtyard slope)
  const westLen = WX1 - 1.35;
  const westCX = (1.35 + WX1) / 2;
  pitchedSlope(roof, clayTile, westCX, Y.eavesTop, WZ_N + 0.14, westCX, Y.westRidge, W_CZ, westLen, "x", 0.14);
  pitchedSlope(roof, clayTile, westCX, Y.eavesTop, WZ_S - 0.14, westCX, Y.westRidge, W_CZ, westLen, "x", 0.14);
  box(roof, clayRidge, westCX, Y.westRidge + 0.08, W_CZ, westLen + 0.08, 0.20, 0.22);
  box(roof, clayRidge, (EX1_N + WX1) / 2, Y.eavesTop + 0.03, WZ_N + 0.14, WX1 - EX1_N + 0.10, 0.11, 0.12);
  box(roof, clayRidge, westCX, Y.eavesTop + 0.03, WZ_S - 0.14, westLen + 0.04, 0.10, 0.12);
  addTileRibs(roof, westCX, Y.eavesTop, WZ_N + 0.14, westCX, Y.westRidge, W_CZ, westLen - 0.2, "x", 0.20, 1917);
  addTileRibs(roof, westCX, Y.eavesTop, WZ_S - 0.14, westCX, Y.westRidge, W_CZ, westLen - 0.2, "x", 0.20, 1918);

  // Compact Charcoal-Hooded Louvered Roof Vent Dormer at West end of West Wing roof (56.jpg, 15.jpg!)
  const ventX = 6.56, ventW = 0.88, ventD = 0.90;
  // Dark recessed inner shadow box behind muted sage-green louvers + dark charcoal side cheeks
  box(roof, darkRafter, ventX, 6.58, W_CZ, ventW - 0.08, 0.44, ventD - 0.08);
  box(roof, copingDark, ventX - ventW / 2 + 0.05, 6.60, W_CZ, 0.10, 0.48, ventD);
  box(roof, copingDark, ventX + ventW / 2 - 0.05, 6.60, W_CZ, 0.10, 0.48, ventD);
  if (!far) {
    for (let k = 0; k < 5; k++) {
      const ly = 6.42 + k * 0.072;
      box(roof, sageGreen, ventX, ly, W_CZ + ventD / 2 - 0.01, ventW - 0.20, 0.034, 0.055);
      box(roof, sageGreen, ventX, ly, W_CZ - ventD / 2 + 0.01, ventW - 0.20, 0.034, 0.055);
    }
    // Crisp dark charcoal lintel & sill framing the recessed green louvers
    box(roof, copingDark, ventX, 6.80, W_CZ + ventD / 2, ventW, 0.06, 0.08);
    box(roof, copingDark, ventX, 6.38, W_CZ + ventD / 2, ventW, 0.06, 0.08);
  }
  // Thick dark charcoal moulded overhanging dormer hood matching 56.jpg & 15.jpg!
  box(roof, copingDark, ventX, 6.86, W_CZ, ventW + 0.26, 0.09, ventD + 0.26);
  pitchedSlope(roof, clayRidge, ventX, 6.91, W_CZ + ventD / 2 + 0.16, ventX, 7.12, W_CZ, ventW + 0.26, "x", 0.10);
  pitchedSlope(roof, clayRidge, ventX, 6.91, W_CZ - ventD / 2 - 0.16, ventX, 7.12, W_CZ, ventW + 0.26, "x", 0.10);
  box(roof, clayRidge, ventX, 7.15, W_CZ, ventW + 0.28, 0.11, 0.16);

  // Far-LOD simplified gable parapets & chimney (replaced by Blender sculpted meshes in close mode!)
  if (far) {
    box(roof, stucco, N_CX, Y.eaves + 0.62, EZ_N - 0.16, 5.60, 1.24, 0.34);
    const crestN = new T.Mesh(new T.CylinderGeometry(0.92, 0.92, 0.36, 16), stucco);
    crestN.rotation.x = pi / 2; crestN.position.set(N_CX, 6.98, EZ_N - 0.16); roof.add(crestN);
    box(roof, copingDark, N_CX, Y.eaves + 1.26, EZ_N - 0.16, 5.68, 0.14, 0.44);
    box(roof, stucco, WX1 - 0.16, Y.eaves + 0.55, W_CZ, 0.34, 1.10, 3.60);
    const crestW = new T.Mesh(new T.CylinderGeometry(0.64, 0.64, 0.36, 14), stucco);
    crestW.rotation.z = pi / 2; crestW.position.set(WX1 - 0.16, 6.68, W_CZ); roof.add(crestW);
    box(roof, stucco, S_CX, Y.eaves + 0.58, EZ_S + 0.16, 5.30, 1.16, 0.34);
    box(roof, stuccoTrim, 3.88, 7.00, W_CZ, 0.66, 0.92, 0.54);
    box(roof, copingDark, 3.88, 7.52, W_CZ, 0.52, 0.14, 0.44);
  }

  // ============================================================================
  // 3. RAISED GRANITE CORNER ENTRANCE TERRACE, 12 GRANITE STEPS, CHEEK WALL & RAILINGS
  // ============================================================================
  const terZ1 = 9.35, terX1 = 0.25;
  const terPoly = [
    [EX0, EZ_N], [terX1, EZ_N], [terX1, terZ1],
    [EX0 + 0.42, terZ1], [EX0 + 0.10, terZ1 - 0.12], [EX0, terZ1 - 0.42]
  ];
  slab(base, graniteWall, terPoly, -0.22, Y.plinthTop + 0.21);
  slab(base, graniteCoping, [
    [EX0 - 0.08, EZ_N], [terX1 + 0.08, EZ_N], [terX1 + 0.08, terZ1 + 0.08],
    [EX0 + 0.40, terZ1 + 0.08], [EX0 + 0.05, terZ1 - 0.08], [EX0 - 0.08, terZ1 - 0.40]
  ], Y.plinthTop, Y.deck - Y.plinthTop);

  // Straight flight of 12 dressed granite entrance steps descending West (+X) from X=0.25 to X=3.05
  // + stepped rough-chiselled granite stair cheek parapet hugging the front (+Z) edge (56.jpg, 15.jpg!)
  const stairX0 = terX1, stairX1 = 3.05, stairZ0 = WZ_N, stairZ1 = 9.05;
  const nSteps = 12;
  const stepRun = (stairX1 - stairX0) / nSteps;
  const stepRise = Y.deck / nSteps;
  for (let i = 0; i < nSteps; i++) {
    const sx = stairX0 + (i + 0.5) * stepRun;
    const h = Y.deck - i * stepRise;
    const bodyH = Math.max(0.06, h - 0.075);
    box(base, graniteWall, sx, bodyH / 2 - 0.11, (stairZ0 + stairZ1) / 2, stepRun + 0.01, bodyH + 0.22, stairZ1 - stairZ0 - 0.02);
    box(base, graniteCoping, sx, h - 0.035, (stairZ0 + stairZ1) / 2 + 0.02, stepRun + 0.04, 0.07, stairZ1 - stairZ0 + 0.04);
    // Stepped rough-chiselled granite outer cheek blocks shielding the step ends (Z = 9.05..9.25, 56.jpg!)
    const cheekH = h + 0.06;
    const cheekBodyH = Math.max(0.06, cheekH - 0.055);
    box(base, graniteWall, sx, cheekBodyH / 2 - 0.11, stairZ1 + 0.10, stepRun + 0.01, cheekBodyH + 0.22, 0.19);
    box(base, graniteCoping, sx, cheekH - 0.02, stairZ1 + 0.10, stepRun + 0.03, 0.06, 0.22);
  }

  // Signature muted sage-green tubular steel terrace & stair railings (ZERO step/cheek clipping! 56.jpg, eye-near 58°)
  const railH = 1.00;
  function railSpan(p0, p1, y0, y1, botOff = 0.12) {
    const [x0, z0] = p0, [x1, z1] = p1;
    for (const dy of [railH, railH * 0.54, botOff]) {
      beam(base, sageRail, [x0, y0 + dy, z0], [x1, y1 + dy, z1], 0.024);
    }
    beam(base, sageRail, [x0, y0, z0], [x0, y0 + railH, z0], 0.024);
    beam(base, sageRail, [x1, y1, z1], [x1, y1 + railH, z1], 0.024);
    if (!far) {
      const dist = Math.hypot(x1 - x0, z1 - z0);
      const nPosts = Math.max(1, Math.round(dist / 0.95));
      for (let k = 1; k < nPosts; k++) {
        const f = k / nPosts;
        const rx = x0 + (x1 - x0) * f, rz = z0 + (z1 - z0) * f, ry = y0 + (y1 - y0) * f;
        beam(base, sageRail, [rx, ry - 0.01, rz], [rx, ry + railH, rz], 0.018);
      }
    }
  }
  const rPts = [
    [EX0 + 0.04, EZ_N + 0.06],
    [EX0 + 0.04, terZ1 - 0.38],
    [EX0 + 0.14, terZ1 - 0.14],
    [EX0 + 0.38, terZ1 - 0.04],
    [terX1 - 0.02, terZ1 - 0.04]
  ];
  for (let i = 0; i < rPts.length - 1; i++) railSpan(rPts[i], rPts[i + 1], Y.deck, Y.deck, 0.19);
  railSpan([terX1 - 0.02, terZ1 - 0.04], [terX1 - 0.02, stairZ1 + 0.10], Y.deck, Y.deck + 0.06, 0.19);
  // Sloped stair rail running strictly ABOVE the outer stepped granite cheek noses (ZERO clipping at any step!)
  {
    const xA = terX1 - 0.02, xB = stairX1 - 0.04, rz = stairZ1 + 0.10;
    const yTopA = Y.deck + 0.06 + railH, yTopB = 0.28 + railH;
    const yMidA = Y.deck + 0.56, yMidB = 0.78;
    // Outer cheek nose line passes through (0.483, 2.21) -> (3.05, 0.27); keep bottom rail cleanly 4+ cm ABOVE every nose!
    const yBotA = Y.deck + 0.29, yBotB = 0.36;
    beam(base, sageRail, [xA, yTopA, rz], [xB, yTopB, rz], 0.024);
    beam(base, sageRail, [xA, yMidA, rz], [xB, yMidB, rz], 0.018);
    beam(base, sageRail, [xA, yBotA, rz], [xB, yBotB, rz], 0.020);
    // Grounded vertical posts landing cleanly on flat centers of cheek stones (i = 0, 3, 6, 9, 11)
    for (const idx of [0, 3, 6, 9, 11]) {
      const px = idx === 0 ? xA : idx === 11 ? xB : stairX0 + (idx + 0.5) * stepRun;
      const f = (px - xA) / (xB - xA);
      const yTop = yTopA + (yTopB - yTopA) * f;
      const yFoot = idx === 11 ? 0.0 : (Y.deck - idx * stepRise + 0.06);
      beam(base, sageRail, [px, yFoot, rz], [px, yTop, rz], idx === 0 || idx === 11 ? 0.024 : 0.018);
    }
  }
  // Wall-mounted handrail along West Wing plinth side of the steps
  beam(base, sageRail, [terX1 + 0.12, Y.deck + 0.94, WZ_N + 0.14], [stairX1 - 0.05, 0.94, WZ_N + 0.14], 0.022);

  // ============================================================================
  // 4. REAR COURTYARD, STEPPED UPPER HERITAGE GARDEN, RETAINING WALLS & GIANT BANYANS
  // ============================================================================
  // Rear L-shaped terracotta quarry-tile heritage courtyard (Y = 2.12 m, tucked cleanly inside granite terrace boundary -> ZERO flicker!)
  slab(ground, quarryTile, [[EX1_S, WZ_S], [7.20, WZ_S], [7.20, EZ_S + 0.06], [EX1_S, EZ_S + 0.06]], -0.10, Y.deck + 0.10);

  // Stepped uphill south retaining wall behind building (starts cleanly at X = EX0 + 0.04 so ZERO granite pokes into Wan Chai Gap Rd!)
  // Lower rustic granite base (-0.22..1.90) + recessed upper weathered concrete terrace wall (1.90..3.68)
  box(ground, graniteWall, (EX0 + 0.04 + 15.5) / 2, 0.84, -10.65, 15.5 - (EX0 + 0.04), 2.12, 0.58);
  box(ground, graniteCoping, (EX0 + 0.04 + 15.5) / 2, 1.95, -10.65, 15.5 - (EX0 + 0.04) + 0.06, 0.10, 0.64);
  box(ground, concreteRetain, (EX0 + 0.04 + 14.65) / 2, 2.82, -10.12, 14.65 - (EX0 + 0.04), 1.72, 0.50);
  box(ground, graniteCoping, (EX0 + 0.04 + 14.65) / 2, 3.70, -10.12, 14.65 - (EX0 + 0.04) + 0.06, 0.10, 0.56);

  // Terraced Shaded Heritage Garden (way/1466443250, X = +7.1..+15.5, Z = -10.45..+7.35)
  // QRE front retaining wall beside West Wing: lower antique grey Cantonese green-brick (-0.22..2.12) + upper weathered concrete (2.12..3.90)
  box(ground, greenBrick, 11.59, 0.95, WZ_N - 0.22, 7.88, 2.34, 0.44);
  box(ground, concreteRetain, 11.58, 3.00, WZ_N - 0.20, 7.86, 1.80, 0.36);
  box(ground, graniteCoping, 11.58, 3.94, WZ_N - 0.20, 7.90, 0.10, 0.42);

  // Antique Cantonese green-brick (青磚) courtyard retaining wall (X = +7.12, Z = -5.2..+3.75) with recessed millstone niche centered at Z = -1.55 (11.jpg, 12.jpg, 47.jpg!)
  box(ground, greenBrick, 7.12, 2.88, 1.36, 0.42, 1.54, 4.78);      // north span Z = -1.03..+3.75 (front face X = 6.91)
  box(ground, greenBrick, 7.12, 2.88, -3.65, 0.42, 1.54, 3.16);    // south span Z = -5.23..-2.07 (front face X = 6.91)
  box(ground, greenBrick, 7.26, 2.88, -1.55, 0.28, 1.54, 1.06);    // recessed niche back wall behind millstone (front face X = 7.12!)
  // Authentic 1.07 m upper Cantonese green-brick parapet wall behind upper bench (Z = -3.6..+0.6, Y = 3.65..4.73, 51.jpg!)
  box(ground, greenBrick, 7.12, 4.19, -1.50, 0.36, 1.08, 4.20);
  box(ground, graniteCoping, 7.12, 4.75, -1.50, 0.40, 0.05, 4.24);

  // Two-tier stepped upper heritage garden terrace (softens sheer west/south perimeter walls in eye-street 193°/238°/283°!)
  // Lower stepped granite base (Y = -0.22..1.91) + recessed upper cobble-sett terrace (Y = 1.92..3.65, leaving planted ledge around W & S!)
  slab(ground, graniteWall, [[7.25, 7.15], [15.50, 7.15], [15.50, -10.45], [7.25, -10.45]], -0.22, 2.13);
  slab(ground, graniteCoping, [[7.25, 7.15], [15.56, 7.15], [15.56, -10.50], [7.25, -10.50]], 1.92, 0.08);
  slab(ground, upperTerraceStone, [[7.25, 7.15], [14.65, 7.15], [14.65, -9.85], [7.25, -9.85]], 2.00, 1.65);

  // Distant ("map") dark-slate grounded aprons (matches dark basemap so map.png has ZERO bright patch or floating slab!)
  if (far) {
    slab(ground, brickSidewalk, [[-3.9, 7.25], [14.6, 7.25], [14.6, 10.65], [-3.9, 10.65]], -0.22, 0.22);
    box(ground, kerbStone, 5.35, -0.05, 10.72, 18.5, 0.20, 0.16);
    slab(ground, roadConcrete, [[-5.8, 10.72], [14.6, 10.72], [14.6, 11.7], [-5.8, 11.7]], -0.35, 0.20);
    // Solid dark-slate grounded Wan Chai Gap Road wedge (closed top + east/south skirts down to Y=-0.20 so it NEVER floats!)
    const slopeGeo = new T.BufferGeometry();
    const xL = -5.8, xR = -3.65, zN = 10.72, zH = 9.0, zS = -10.45;
    const yN = Y.road, yS = gapY(zS), yB = -0.20;
    const p = [
      // Level junction + sloped ramp top
      xL, yN, zN,  xR, yN, zN,  xR, yN, zH,   xL, yN, zN,  xR, yN, zH,  xL, yN, zH,
      xL, yN, zH,  xR, yN, zH,  xR, yS, zS,   xL, yN, zH,  xR, yS, zS,  xL, yS, zS,
      // Solid grounded east skirt & south back skirt down to basemap level
      xL, yB, zH,  xL, yN, zH,  xL, yS, zS,   xL, yB, zH,  xL, yS, zS,  xL, yB, zS,
      xL, yB, zS,  xL, yS, zS,  xR, yS, zS,   xL, yB, zS,  xR, yS, zS,  xR, yB, zS
    ];
    slopeGeo.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    slopeGeo.computeVertexNormals();
    const sm = new T.Mesh(slopeGeo, gapRoadPave);
    sm.receiveShadow = true;
    ground.add(sm);
  }

  // Official HK_PROPS.tree GIANT heritage banyans towering 3–4× building height (18–23 m total elevation!)
  // - Uses upright 'column' / 'cluster' seeds (ZERO horizontal buttress roots piercing courtyard green-brick wall!)
  // - Hides HK_PROPS.tree's giant 20 m flat contact shadow PlaneGeometry so it NEVER slices across the lower courtyard
  // - Enriches cloned close bark material to deep rugged warm dark-brown (matching 51.jpg, 42.jpg, 14.jpg — NOT pale grey pipes!)
  // - Calibrates cloned close crown foliage roughness & normalScale to eliminate 52-r2.jpg grazing cyan-white/black glitches!
  const P = window.HK_PROPS;
  const banyanGroup = new T.Group();
  banyanGroup.name = "old-wc-post_banyans";
  ground.add(banyanGroup);
  const putTree = (x, y, z, opts, rotY = 0, xzScale = 1.0) => {
    const t = P.tree({ species: "banyan", ...opts }, detail);
    t.position.set(x, y, z);
    t.rotation.y = rotY;
    if (xzScale !== 1.0) t.scale.set(xzScale, 1.0, xzScale);
    t.children.forEach(ch => {
      if (ch.geometry && ch.geometry.type === "PlaneGeometry") { ch.visible = false; return; }
      if (!far && ch.material) {
        if (ch.name === "prop_banyan_trunk" || ch.name === "prop_banyan_wood") {
          // Preserve HK_PROPS.tree's triplanar fissured bark + bump shader (Material.clone does NOT copy onBeforeCompile!)
          const orig = ch.material;
          const bm = orig.clone();
          bm.onBeforeCompile = orig.onBeforeCompile;
          bm.customProgramCacheKey = () => "hk-prop-bark-v5-owcp";
          bm.color.setRGB(0.56, 0.42, 0.30); // authentic warm dark-brown fissured HK banyan bark (51.jpg, 42.jpg!)
          bm.roughness = 0.96;
          bm.metalness = 0.0;
          ch.material = bm;
        } else if (ch.name === "prop_banyan_crown") {
          // Kill unshadowed cyan-blue rim specular blowout (F_Schlick when faceDirection=1.0 on backlit/underside cards)
          // and lift crushed pure-black shadowed clumps to natural low-saturation dark olive-green old banyan foliage (52.jpg, 193°/238°!)
          const orig = ch.material;
          const lm = orig.clone();
          const baseCompile = orig.onBeforeCompile;
          lm.customProgramCacheKey = () => "hk-prop-leaf-v4-owcp";
          lm.onBeforeCompile = (s, renderer) => {
            if (baseCompile) baseCompile.call(lm, s, renderer);
            s.uniforms.hkLeafStrength = hk.strength;
            s.fragmentShader = "uniform float hkLeafStrength;\n" + s.fragmentShader
              .replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb/=clamp(diffuseColor.a,.25,1.);")
              .replace("#include <lights_physical_fragment>", `#include <lights_physical_fragment>
                float hkGloss=.04*smoothstep(.55,1.35,vColor.g);
                material.specularColor*=hkGloss;material.specularF90*=hkGloss;`)
              .replace("#include <opaque_fragment>", `{
                vec3 lfAlb=diffuseColor.rgb;
                float lfLum=dot(outgoingLight,vec3(.30,.55,.15));
                float lfAlbLum=max(dot(lfAlb,vec3(.30,.55,.15)),.006);
                outgoingLight=mix(outgoingLight,lfAlb*(lfLum/lfAlbLum),.80);
                outgoingLight=max(outgoingLight,lfAlb*vec3(.36,.44,.22)*hkLeafStrength);
              }
              #include <opaque_fragment>`);
          };
          lm.roughness = 0.94;
          lm.metalness = 0.0;
          if (lm.normalScale) lm.normalScale.set(0.22, 0.22);
          lm.color.setRGB(0.84, 0.90, 0.64);
          lm.emissive = new T.Color(0x000000);
          lm.emissiveIntensity = 0.0;
          ch.material = lm;
        }
      }
    });
    banyanGroup.add(t);
    return t;
  };
  // 1. Iconic hero banyan on FRONT-LEFT of upper courtyard bench in 51.jpg (9.55, 2.02 -> 2.4 m behind green-brick wall -> ZERO root poke in 12.jpg!)
  putTree(9.55, 3.40, 2.02, { height: 17.8, spread: 17.0, form: "spreading", lean: 0.03, density: 0.96, aerialRoots: 0.28, seed: 1993 }, 2.35, 0.68);
  // 2. Massive western heritage banyan behind west retaining terrace (14.jpg, 52.jpg — slenderized natural boughs!)
  putTree(12.60, 3.40, 3.20, { height: 19.2, spread: 18.0, form: "dome", lean: 0.04, density: 0.96, aerialRoots: 0.32, seed: 1924 }, 2.75, 0.82);
  // 3. Towering hillside banyan standing behind the blue-brick courtyard wall (right side of 47.jpg, ZERO stair blockage!)
  putTree(9.70, 3.40, -3.55, { height: 21.2, spread: 25.5, form: "spreading", lean: 0.08, density: 0.98, aerialRoots: 0.30, seed: 1990 }, 2.25, 0.88);
  // 4. Rear south-west hillside banyan shifted right behind the blue-brick wall (completely clearing the 47.jpg red-brick stair top landing!)
  putTree(11.65, 3.40, -4.10, { height: 21.4, spread: 26.0, form: "spreading", lean: 0.14, density: 0.96, aerialRoots: 0.22, seed: 1915 }, 3.45, 0.86);

  // ============================================================================
  // 5. MOUNT CLOSE DETAILS & NIGHT LIGHTING
  // ============================================================================
  if (fine) fine.buildAll();

  const nightGroup = new T.Group();
  nightGroup.name = "old-wc-post_night_glow";
  nightGroup.visible = false;
  body.add(nightGroup);
  box(nightGroup, nightGlowMat, N_CX, 3.45, EZ_N - 0.34, 0.96, 2.45, 0.04);
  box(nightGroup, nightGlowMat, EX0 + 0.24, 3.90, 4.45, 0.04, 1.48, 0.94);
  box(nightGroup, nightGlowMat, EX0 + 0.24, 3.90, -0.65, 0.04, 1.48, 0.94);
  box(nightGroup, nightGlowMat, EX1_S - 0.24, 3.75, 0.53, 0.04, 1.32, 1.00);
  box(nightGroup, nightGlowMat, EX1_S - 0.24, 3.30, -5.45, 0.04, 2.20, 1.15);
  const bulbGeo = new T.SphereGeometry(0.10, 6, 4);
  const porchBulb = new T.Mesh(bulbGeo, nightGlowMat);
  porchBulb.position.set(N_CX, 5.42, EZ_N + 0.22);
  nightGroup.add(porchBulb);

  const views = {
    orbit: {
      target: [2.2, 4.4, 0.5],
      theta: -0.56, phi: 1.06, distance: 35, fieldOfView: 36
    },
    front: {
      target: [2.0, 4.2, 7.6],
      theta: 0.02, phi: 1.44, distance: 19.5, fieldOfView: 42
    },
    entrance: {
      target: [-0.35, 3.85, 8.0],
      theta: -0.24, phi: 1.42, distance: 12.4, fieldOfView: 42
    },
    gaproad: {
      target: [-3.5, 3.4, -0.5],
      theta: -1.16, phi: 1.42, distance: 19.5, fieldOfView: 42
    },
    west: {
      target: [5.4, 4.8, 5.4],
      theta: 0.72, phi: 1.36, distance: 17.5, fieldOfView: 44
    },
    courtyard: {
      target: [4.8, 3.10, -0.4],
      theta: -2.84, phi: 1.44, distance: 7.5, fieldOfView: 52
    },
    roof: {
      target: [1.6, 5.4, -0.4],
      theta: 0.48, phi: 0.68, distance: 26.0, fieldOfView: 38
    },
    night: {
      target: [1.6, 3.75, 7.6],
      theta: -0.28, phi: 1.42, distance: 18.0, fieldOfView: 40,
      lightScale: [0.22, 0.26, 0.38], exposure: 0.98,
      note: "皇后大道東夜色 · 荷蘭式山牆與百年郵政局暖燈"
    }
  };

  const root = done(views);
  if (fine && fine.weather) {
    // Detach airy sunlit banyan trees & clear-glass verandah frame during HK_PROPS.weather's solid-ceiling survey
    // so the sunlit glass-roofed rear courtyard is NOT falsely blackened as an enclosed dark tunnel (12.jpg, 47.jpg, 46.jpg!)
    ground.remove(banyanGroup);
    fine.weather(root);
    ground.add(banyanGroup);
  }
  root.userData.setPreviewView = id => {
    const isNight = id === "night";
    nightGroup.visible = isNight;
    nightGlowMat.emissiveIntensity = isNight ? 0.95 : 0.0;
    warmGlow.emissiveIntensity = isNight ? 1.25 : 0.65;
    if (hk.strength) hk.strength.value = isNight ? 0.16 : 1.0;
  };
  return root;
};
