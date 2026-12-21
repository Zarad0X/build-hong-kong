// 舊灣仔郵政局 · Old Wan Chai Post Office (221 Queen's Road East, Wan Chai, 1912–1913)
// Local metres with heading=193.25° (OSM way/184798462 + terraced heritage garden way/1466443250):
//   +Z faces  13.25° NNE (Queen's Road East main entrance facade & corner stair terrace),
//   -Z faces 193.25° SSW (uphill along Wan Chai Gap Road & South Dutch gable),
//   +X faces 283.25° WNW (West shuttered wing, West Dutch gable & terraced banyan garden),
//   -X faces 103.25° ESE (sloping Wan Chai Gap Road east flank).
window.buildOldWanChaiPostOffice = detail => {
  const kit = window.makeLandmarkParts("old-wc-post", detail);
  const { T, far, hk, pi, glass, metal, mat, box, tube, beam, slab, edge, tree, body, base, roof, ground, done } = kit;

  // Palette calibrated to 2008–2025 AMO & Wikimedia Commons daylight photos:
  // warm cream-white lime stucco, dark charcoal dado & gable coping, coursed grey-buff HK granite
  // retaining plinth, heritage colonial sage/teal-green timber doors & louvered shutters,
  // dark charcoal-brown Chinese pan-and-roll clay roof tiles, dark Chinese green-brick (青磚) garden wall.
  const stucco = mat(0xefece4, .85, .02);
  const stuccoTrim = mat(0xf6f3ec, .78, .02);
  const stuccoShade = mat(0xdbd6ca, .88, .02);
  const darkDado = mat(0x282b2e, .86, .04);
  const copingDark = mat(0x26292c, .76, .06);
  const graniteWall = mat(0x9b9282, .91, .02);
  const graniteCoping = mat(0xb2aa9a, .86, .02);
  const sageGreen = mat(0x2c7a62, .56, .08);
  const sageRail = mat(0x3a826b, .48, .22);
  const clayTile = mat(0x37302c, .80, .06);
  const clayRidge = mat(0x2b2624, .76, .06);
  const greenBrick = mat(0x4f5652, .92, .02);
  const concreteRetain = mat(0xc4beb2, .90, .02);
  const quarryTile = mat(0xa85f46, .82, .02);
  const brickSidewalk = mat(0xb36c57, .90, .01);
  const roadConcrete = mat(0x8e8d87, .92, .01);
  const gapRoadPave = mat(0x9b9588, .92, .01);
  const kerbStone = mat(0xa8a49a, .88, .02);
  const darkIron = mat(0x2d3236, .52, .38);
  const galvSteel = metal(0xb6bcc0, .42);
  const innerTimber = mat(0x8a5832, .68, .04);
  const innerWall = mat(0xece6d8, .88, .02);
  const darkRafter = mat(0x1f3a2c, .78, .04);
  const warmGlow = mat(0xfae2aa, .35, 0, { emissive: 0xf4be62, emissiveIntensity: .55 });
  const nightGlowMat = mat(0xfce3a6, .35, 0, { emissive: 0xffc65c, emissiveIntensity: 0.0 });
  const winGlass = glass("windows", 0x24343c, .18, 6, 2.5);
  const canopyGlass = glass("canopy", 0x7ea59d, .14, 4, 2.5);
  winGlass.transparent = true; winGlass.opacity = 0.30; winGlass.depthWrite = false;
  canopyGlass.transparent = true; canopyGlass.opacity = 0.44; canopyGlass.depthWrite = false;

  hk.masonry(graniteWall, 0.85, 0.42, 1);

  // Calibrated vertical elevations (metres above QRE sidewalk Y = 0.00):
  const Y = {
    road: -0.15,
    sidewalk: 0.00,
    plinthTop: 1.92,
    deck: 2.12,        // terrace deck, interior floor, courtyard quarry-tile level
    dadoTop: 2.60,     // crisp charcoal painted dado band top
    winSillW: 3.63,    // West Wing front shuttered window sills (calibrated to 2025 photo overlay)
    winSillE: 3.12,    // East Flank tall casement window sills
    doorTop: 4.90,     // North front entrance arch crown
    eaves: 5.55,       // stucco eaves cornice base
    eavesTop: 5.72,    // top of moulded eaves fascia
    westRidge: 6.56,   // West Wing Chinese clay tile roof ridge
    longRidge: 6.96    // Long Wing Chinese clay tile roof ridge
  };

  // Exact OSM way/184798462 footprint dimensions (heading 193.25°):
  // Long Wing (East, along Wan Chai Gap Rd): X in [-3.65, +1.95] at N gable (5.60 m),
  //   continuing south X in [-3.65, +1.65] (5.30 m) down to Z = -10.45 (18.30 m total length).
  // West Wing (Short, along Queen's Road East): X in [+1.95, +7.65] (5.70 m exposed),
  //   Z in [+3.75, +7.35] (3.60 m deep, set back 0.50 m behind North Gable front Z = +7.85).
  const EX0 = -3.65, EX1_N = 1.95, EX1_S = 1.65;
  const EZ_N = 7.85, EZ_MID = 3.75, EZ_S = -10.45;
  const WX0 = 1.65, WX1 = 7.65, WZ_N = 7.35, WZ_S = 3.75;
  const N_CX = (EX0 + EX1_N) / 2;   // -0.85 (North Gable centerline)
  const S_CX = (EX0 + EX1_S) / 2;   // -1.00 (Long Wing south centerline)
  const W_CZ = (WZ_S + WZ_N) / 2;   // +5.55 (West Wing ridge centerline)

  // Slope of Wan Chai Gap Road rising southward along East flank (X <= -3.65):
  // Y = 0.00 at Z >= +8.6 -> Y = 2.68 at Z = -10.8 (13.8% grade matching amo_DM040_1 & 5)
  function gapY(z) {
    if (z >= 8.6) return 0.0;
    const t = Math.min(1.0, Math.max(0.0, (8.6 - z) / 19.4));
    return t * 2.68;
  }

  // Close-detail helper (only mounted in mapExterior & viewer; ZERO distant leakage!)
  const fine = far ? null : window.oldWcPostDetails(kit, {
    stucco, stuccoTrim, stuccoShade, darkDado, copingDark, graniteWall, graniteCoping,
    sageGreen, sageRail, clayTile, clayRidge, greenBrick, concreteRetain, quarryTile,
    brickSidewalk, roadConcrete, gapRoadPave, kerbStone, darkIron, galvSteel,
    innerTimber, innerWall, darkRafter, warmGlow, nightGlowMat, winGlass, canopyGlass,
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
    if (axis === "z") {
      m.rotation.z = Math.atan2(dy, dx);
    } else {
      m.rotation.x = -Math.atan2(dy, dz);
    }
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // Helper: build crisp Chinese barrel clay tile ribs along a pitched roof slope (close view)
  function addTileRibs(parent, xEave, yEave, zEave, xRidge, yRidge, zRidge, len, axis, spacing = 0.22) {
    if (far) return;
    const dx = xRidge - xEave, dy = yRidge - yEave, dz = zRidge - zEave;
    const span = Math.hypot(dx, dy, dz) + 0.08;
    const ribGeo = new T.CylinderGeometry(0.044, 0.044, span, 6, 1, false);
    const n = Math.max(4, Math.floor(len / spacing));
    const im = new T.InstancedMesh(ribGeo, clayTile, n + 1);
    const dummy = new T.Object3D();
    const mx = (xEave + xRidge) / 2, my = (yEave + yRidge) / 2 + 0.078, mz = (zEave + zRidge) / 2;
    for (let i = 0; i <= n; i++) {
      const off = -len / 2 + (len * i) / n;
      if (axis === "z") {
        dummy.position.set(mx, my, mz + off);
        dummy.rotation.set(0, 0, Math.atan2(dy, dx) - pi / 2);
      } else {
        dummy.position.set(mx + off, my, mz);
        dummy.rotation.set(pi / 2 - Math.atan2(dy, dz), 0, 0);
      }
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    }
    im.castShadow = im.receiveShadow = true;
    parent.add(im);
  }

  // ============================================================================
  // 1. ASHLAR GRANITE RETAINING PLINTH, BLACK DADO BAND & MAIN L-SHAPED MASSING
  // ============================================================================
  // L-shaped granite retaining basement (Y = -0.20..1.92) + projecting coping (1.92..2.12)
  const bldgPoly = [
    [EX0, EZ_N], [EX1_N, EZ_N], [EX1_N, WZ_N], [WX1, WZ_N],
    [WX1, WZ_S], [EX1_S, EZ_MID], [EX1_S, EZ_S], [EX0, EZ_S]
  ];
  slab(base, graniteWall, bldgPoly, -0.20, Y.plinthTop + 0.20);
  // Projecting dressed granite coping ledge (+0.08 m overhang on outer faces)
  const copingPoly = [
    [EX0 - 0.08, EZ_N + 0.08], [EX1_N + 0.08, EZ_N + 0.08], [EX1_N + 0.08, WZ_N + 0.08],
    [WX1 + 0.08, WZ_N + 0.08], [WX1 + 0.08, WZ_S - 0.06], [EX1_S + 0.06, EZ_MID - 0.06],
    [EX1_S + 0.06, EZ_S - 0.08], [EX0 - 0.08, EZ_S - 0.08]
  ];
  slab(base, graniteCoping, copingPoly, Y.plinthTop, Y.deck - Y.plinthTop);

  // Continuous dark charcoal painted dado band (Y = 2.12..2.60 m) wrapping outer walls
  // Leave recessed door openings cut out cleanly in close mode!
  const wallT = 0.36;
  const hMain = Y.eaves - Y.dadoTop; // 2.95 m cream-white stucco wall above dado

  // Helper: wall segment with dado band (2.12..2.60) + white stucco (2.60..5.55)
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
    // Lightweight distant "map" shell: watertight L-shaped volume with black dado & white walls
    slab(body, darkDado, bldgPoly, Y.deck, Y.dadoTop - Y.deck);
    slab(body, stucco, bldgPoly, Y.dadoTop, hMain);
  } else {
    // Full hollow exterior walls with REAL recessed door & window openings so interior is visible!
    // Interior timber floor slab (Y = 2.14 m) & interior ceiling soffit
    slab(body, innerTimber, [
      [EX0 + 0.25, EZ_N - 0.25], [EX1_N - 0.25, EZ_N - 0.25], [EX1_N - 0.25, WZ_N - 0.25],
      [WX1 - 0.25, WZ_N - 0.25], [WX1 - 0.25, WZ_S + 0.25], [EX1_S - 0.25, EZ_MID + 0.25],
      [EX1_S - 0.25, EZ_S + 0.25], [EX0 + 0.25, EZ_S + 0.25]
    ], Y.deck - 0.04, 0.08);

    // --- A. NORTH GABLE FRONT WALL (Z = EZ_N = +7.85, X from EX0=-3.65 to EX1_N=+1.95) ---
    // Entrance doorway opening: X in [-1.38, -0.32] (1.06 m wide), Y in [2.12, 4.90]
    wallSeg(EX0, EZ_N, -1.38, EZ_N);
    wallSeg(-0.32, EZ_N, EX1_N, EZ_N);
    // Spandrel above doorway (Y = 4.90..5.55)
    box(body, stucco, N_CX, (Y.doorTop + Y.eaves) / 2, EZ_N - wallT / 2, 1.12, Y.eaves - Y.doorTop, wallT);
    // Step-back return cheek where North Gable juts 0.50 m ahead of West Wing (X = +1.95, Z = +7.35..+7.85)
    box(body, darkDado, EX1_N - 0.14, (Y.deck + Y.dadoTop) / 2, (WZ_N + EZ_N) / 2, 0.28, Y.dadoTop - Y.deck, EZ_N - WZ_N);
    box(body, stucco, EX1_N - 0.14, (Y.dadoTop + Y.eaves) / 2, (WZ_N + EZ_N) / 2, 0.28, hMain, EZ_N - WZ_N);

    // --- B. WEST WING FRONT WALL (Z = WZ_N = +7.35, X from +1.95 to +7.65) ---
    // Two recessed shuttered windows at X = +3.08 and X = +5.86 (opening width 0.92 m, Y = 3.58..4.68)
    // Solid continuous dado & lower wall below sills (Y = 2.12..3.58) and header above (Y = 4.68..5.55)
    box(body, darkDado, (EX1_N + WX1) / 2, (Y.deck + Y.dadoTop) / 2, WZ_N - wallT / 2, WX1 - EX1_N, Y.dadoTop - Y.deck, wallT);
    box(body, stucco, (EX1_N + WX1) / 2, (Y.dadoTop + Y.winSillW) / 2, WZ_N - wallT / 2, WX1 - EX1_N, Y.winSillW - Y.dadoTop, wallT);
    box(body, stucco, (EX1_N + WX1) / 2, (4.68 + Y.eaves) / 2, WZ_N - wallT / 2, WX1 - EX1_N, Y.eaves - 4.68, wallT);
    // Piers between windows (Y = 3.58..4.68)
    for (const [xa, xb] of [[EX1_N, 2.62], [3.54, 5.40], [6.32, WX1]]) {
      box(body, stucco, (xa + xb) / 2, (Y.winSillW + 4.68) / 2, WZ_N - wallT / 2, xb - xa, 4.68 - Y.winSillW, wallT);
    }

    // --- C. WEST GABLE END WALL (X = WX1 = +7.65, Z from +3.75 to +7.35) ---
    box(body, darkDado, WX1 - wallT / 2, (Y.deck + Y.dadoTop) / 2, W_CZ, wallT, Y.dadoTop - Y.deck, WZ_N - WZ_S);
    box(body, stucco, WX1 - wallT / 2, (Y.dadoTop + Y.eaves) / 2, W_CZ, wallT, hMain, WZ_N - WZ_S);

    // --- D. SOUTH COURTYARD WALL OF WEST WING (Z = WZ_S = +3.75, X from +1.65 to +7.65) ---
    // Two Staff Only doors at X = +3.05 and X = +5.35 (opening width 0.96 m, Y = 2.12..4.34)
    for (const [xa, xb] of [[WX0, 2.57], [3.53, 4.87], [5.83, WX1]]) {
      box(body, darkDado, (xa + xb) / 2, (Y.deck + Y.dadoTop) / 2, WZ_S + wallT / 2, xb - xa, Y.dadoTop - Y.deck, wallT);
      box(body, stucco, (xa + xb) / 2, (Y.dadoTop + Y.eaves) / 2, WZ_S + wallT / 2, xb - xa, hMain, wallT);
    }
    box(body, stucco, (WX0 + WX1) / 2, (4.34 + Y.eaves) / 2, WZ_S + wallT / 2, WX1 - WX0, Y.eaves - 4.34, wallT);

    // --- E. EAST FLANK WALL ALONG WAN CHAI GAP ROAD (X = EX0 = -3.65, Z from -10.45 to +7.85) ---
    // Openings from North to South:
    //   Win 1: Z in [+3.93, +4.97] (center +4.45, w=1.04, Y=3.12..4.68)
    //   Win 2: Z in [-1.17, -0.13] (center -0.65, w=1.04, Y=3.12..4.68)
    //   Side Trellis Door: Z in [-6.02, -4.88] (center -5.45, w=1.14, Y=2.12..4.62)
    // Continuous dado except side door cutout:
    box(body, darkDado, EX0 + wallT / 2, (Y.deck + Y.dadoTop) / 2, (-4.88 + EZ_N) / 2, wallT, Y.dadoTop - Y.deck, EZ_N - (-4.88));
    box(body, darkDado, EX0 + wallT / 2, (Y.deck + Y.dadoTop) / 2, (EZ_S + (-6.02)) / 2, wallT, Y.dadoTop - Y.deck, -6.02 - EZ_S);
    // Lower wall under windows (Y = 2.60..3.12) north of side door:
    box(body, stucco, EX0 + wallT / 2, (Y.dadoTop + Y.winSillE) / 2, (-4.88 + EZ_N) / 2, wallT, Y.winSillE - Y.dadoTop, EZ_N - (-4.88));
    // Full height stucco header above all openings (Y = 4.68..5.55):
    box(body, stucco, EX0 + wallT / 2, (4.68 + Y.eaves) / 2, (EZ_S + EZ_N) / 2, wallT, Y.eaves - 4.68, EZ_N - EZ_S);
    // Full-height stucco piers between openings:
    for (const [za, zb] of [[4.97, EZ_N], [-0.13, 3.93], [-4.88, -1.17], [EZ_S, -6.02]]) {
      const y0 = za < -5.5 ? Y.dadoTop : Y.winSillE;
      box(body, stucco, EX0 + wallT / 2, (y0 + 4.68) / 2, (za + zb) / 2, wallT, 4.68 - y0, zb - za);
    }

    // --- F. WEST COURTYARD WALL OF LONG WING (X = EX1_S = +1.65, Z from -10.45 to +3.75) ---
    // Openings:
    //   Courtyard Window: Z in [-0.02, +1.08] (center +0.53, w=1.10, Y=3.05..4.45)
    //   Rear Public Double Entrance Door: Z in [-6.08, -4.82] (center -5.45, w=1.26, Y=2.12..4.48)
    box(body, darkDado, EX1_S - wallT / 2, (Y.deck + Y.dadoTop) / 2, (-4.82 + EZ_MID) / 2, wallT, Y.dadoTop - Y.deck, EZ_MID - (-4.82));
    box(body, darkDado, EX1_S - wallT / 2, (Y.deck + Y.dadoTop) / 2, (EZ_S + (-6.08)) / 2, wallT, Y.dadoTop - Y.deck, -6.08 - EZ_S);
    box(body, stucco, EX1_S - wallT / 2, (Y.dadoTop + 3.05) / 2, (-4.82 + EZ_MID) / 2, wallT, 3.05 - Y.dadoTop, EZ_MID - (-4.82));
    box(body, stucco, EX1_S - wallT / 2, (4.48 + Y.eaves) / 2, (EZ_S + EZ_MID) / 2, wallT, Y.eaves - 4.48, EZ_MID - EZ_S);
    for (const [za, zb] of [[1.08, EZ_MID], [-4.82, -0.02], [EZ_S, -6.08]]) {
      const y0 = za < -5.5 ? Y.dadoTop : 3.05;
      box(body, stucco, EX1_S - wallT / 2, (y0 + 4.48) / 2, (za + zb) / 2, wallT, 4.48 - y0, zb - za);
    }

    // --- G. SOUTH GABLE UPHILL WALL (Z = EZ_S = -10.45, X from -3.65 to +1.65) ---
    box(body, darkDado, S_CX, (Y.deck + Y.dadoTop) / 2, EZ_S + wallT / 2, EX1_S - EX0, Y.dadoTop - Y.deck, wallT);
    box(body, stucco, S_CX, (Y.dadoTop + Y.eaves) / 2, EZ_S + wallT / 2, EX1_S - EX0, hMain, wallT);
  }

  // Moulded projecting white eaves cornice running continuously along side & front eaves (Y = 5.46..5.72)
  // West Wing front & back eaves
  box(body, stuccoTrim, (EX1_N + WX1) / 2, Y.eaves + 0.08, WZ_N + 0.09, WX1 - EX1_N + 0.22, 0.16, 0.22);
  box(body, stuccoTrim, (EX1_N + WX1) / 2, Y.eaves - 0.04, WZ_N + 0.04, WX1 - EX1_N + 0.14, 0.08, 0.10);
  box(body, stuccoTrim, (WX0 + WX1) / 2, Y.eaves + 0.08, WZ_S - 0.09, WX1 - WX0 + 0.16, 0.16, 0.22);
  // Long Wing east flank (Wan Chai Gap Rd) & courtyard west eaves
  box(body, stuccoTrim, EX0 - 0.09, Y.eaves + 0.08, (EZ_S + EZ_N) / 2, 0.22, 0.16, EZ_N - EZ_S + 0.12);
  box(body, stuccoTrim, EX0 - 0.04, Y.eaves - 0.04, (EZ_S + EZ_N) / 2, 0.10, 0.08, EZ_N - EZ_S + 0.06);
  box(body, stuccoTrim, EX1_S + 0.09, Y.eaves + 0.08, (EZ_S + EZ_MID) / 2, 0.22, 0.16, EZ_MID - EZ_S + 0.06);

  // ============================================================================
  // 2. CHINESE DOUBLE-PITCHED DARK CLAY TILED ROOFS, VENT DORMER & THREE DUTCH GABLES
  // ============================================================================
  // A. Long Wing pitched roof (East slope & West slope along Z = -10.35..+7.70)
  const longLen = EZ_N - EZ_S - 0.26;
  const longCZ = (EZ_N + EZ_S) / 2;
  pitchedSlope(roof, clayTile, EX0 - 0.14, Y.eavesTop, longCZ, S_CX, Y.longRidge, longCZ, longLen, "z", 0.14);
  pitchedSlope(roof, clayTile, EX1_S + 0.14, Y.eavesTop, longCZ, S_CX, Y.longRidge, longCZ, longLen, "z", 0.14);
  // Main Long Wing ceramic ridge beam
  box(roof, clayRidge, S_CX, Y.longRidge + 0.09, longCZ, 0.24, 0.22, longLen + 0.10);
  // Subtle gable attic triangular infill behind North & South gables so zero daylight leaks under tiles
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
  addTileRibs(roof, EX0 - 0.14, Y.eavesTop, longCZ, S_CX, Y.longRidge, longCZ, longLen, "z", 0.23);
  addTileRibs(roof, EX1_S + 0.14, Y.eavesTop, longCZ, S_CX, Y.longRidge, longCZ, longLen, "z", 0.23);

  // B. West Wing pitched roof (North QRE slope & South courtyard slope, X = +1.35..+7.55)
  const westLen = WX1 - 1.35;
  const westCX = (1.35 + WX1) / 2;
  pitchedSlope(roof, clayTile, westCX, Y.eavesTop, WZ_N + 0.14, westCX, Y.westRidge, W_CZ, westLen, "x", 0.14);
  pitchedSlope(roof, clayTile, westCX, Y.eavesTop, WZ_S - 0.14, westCX, Y.westRidge, W_CZ, westLen, "x", 0.14);
  // West Wing ceramic ridge beam
  box(roof, clayRidge, westCX, Y.westRidge + 0.08, W_CZ, westLen + 0.08, 0.20, 0.22);
  // Crisp overhanging ceramic drip-tile fascia bead along QRE eaves (visible in every front photo!)
  box(roof, clayRidge, (EX1_N + WX1) / 2, Y.eavesTop + 0.03, WZ_N + 0.14, WX1 - EX1_N + 0.10, 0.11, 0.12);
  addTileRibs(roof, westCX, Y.eavesTop, WZ_N + 0.14, westCX, Y.westRidge, W_CZ, westLen - 0.2, "x", 0.21);
  addTileRibs(roof, westCX, Y.eavesTop, WZ_S - 0.14, westCX, Y.westRidge, W_CZ, westLen - 0.2, "x", 0.21);

  // C. Raised Sage-Green Louvered Roof Lantern / Clerestory Vent Dormer at West end of West Wing roof!
  // Positioned right inside the West Dutch Gable (X = +5.98..+7.08, Z = +5.05..+6.05, Y = 6.38..7.18)
  const ventX = 6.52, ventW = 1.06, ventD = 1.10;
  box(roof, sageGreen, ventX, 6.66, W_CZ, ventW, 0.56, ventD);
  if (!far) {
    // Crisp horizontal green timber louver slats across front (+Z), back (-Z), and east (-X) sides
    for (let k = 0; k < 5; k++) {
      const ly = 6.46 + k * 0.092;
      box(roof, stuccoShade, ventX, ly, W_CZ + ventD / 2 + 0.015, ventW - 0.12, 0.028, 0.05);
      box(roof, sageGreen, ventX, ly + 0.018, W_CZ + ventD / 2 + 0.028, ventW - 0.10, 0.036, 0.055);
      box(roof, sageGreen, ventX, ly + 0.018, W_CZ - ventD / 2 - 0.028, ventW - 0.10, 0.036, 0.055);
    }
    // Corner green timber posts on roof lantern
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      box(roof, sageGreen, ventX + sx * (ventW / 2 - 0.04), 6.66, W_CZ + sz * (ventD / 2 - 0.04), 0.10, 0.58, 0.10);
    }
  }
  // Miniature double-pitched dark Chinese tiled cap crowning the roof lantern
  pitchedSlope(roof, clayTile, ventX, 6.94, W_CZ + ventD / 2 + 0.14, ventX, 7.22, W_CZ, ventW + 0.22, "x", 0.09);
  pitchedSlope(roof, clayTile, ventX, 6.94, W_CZ - ventD / 2 - 0.14, ventX, 7.22, W_CZ, ventW + 0.22, "x", 0.09);
  box(roof, clayRidge, ventX, 7.25, W_CZ, ventW + 0.26, 0.11, 0.14);

  // D. Far-LOD simplified gable parapets & chimney (replaced by Blender sculpted meshes in close mode!)
  if (far) {
    // North Dutch Gable silhouette
    box(roof, stucco, N_CX, Y.eaves + 0.62, EZ_N - 0.16, 5.60, 1.24, 0.34);
    const crestN = new T.Mesh(new T.CylinderGeometry(0.92, 0.92, 0.36, 16), stucco);
    crestN.rotation.x = pi / 2; crestN.position.set(N_CX, 6.98, EZ_N - 0.16); roof.add(crestN);
    box(roof, copingDark, N_CX, Y.eaves + 1.26, EZ_N - 0.16, 5.68, 0.14, 0.44);
    // West Dutch Gable silhouette
    box(roof, stucco, WX1 - 0.16, Y.eaves + 0.55, W_CZ, 0.34, 1.10, 3.60);
    const crestW = new T.Mesh(new T.CylinderGeometry(0.64, 0.64, 0.36, 14), stucco);
    crestW.rotation.z = pi / 2; crestW.position.set(WX1 - 0.16, 6.68, W_CZ); roof.add(crestW);
    // South Dutch Gable silhouette
    box(roof, stucco, S_CX, Y.eaves + 0.58, EZ_S + 0.16, 5.30, 1.16, 0.34);
    // Chimney silhouette
    box(roof, stuccoTrim, 3.96, 7.05, W_CZ, 0.58, 1.00, 0.48);
    box(roof, copingDark, 3.96, 7.62, W_CZ, 0.48, 0.14, 0.40);
  }

  // ============================================================================
  // 3. RAISED GRANITE CORNER ENTRANCE TERRACE, 12 GRANITE STEPS & GREEN RAILINGS
  // ============================================================================
  // Raised corner terrace projecting north of North Gable (Z = +7.85..+9.35, X = -3.65..+0.25)
  const terZ1 = 9.35, terX1 = 0.25;
  const terPoly = [
    [EX0, EZ_N], [terX1, EZ_N], [terX1, terZ1],
    [EX0 + 0.42, terZ1], [EX0 + 0.10, terZ1 - 0.12], [EX0, terZ1 - 0.42]
  ];
  slab(base, graniteWall, terPoly, -0.15, Y.plinthTop + 0.15);
  slab(base, graniteCoping, [
    [EX0 - 0.06, EZ_N], [terX1 + 0.06, EZ_N], [terX1 + 0.06, terZ1 + 0.06],
    [EX0 + 0.40, terZ1 + 0.06], [EX0 + 0.05, terZ1 - 0.08], [EX0 - 0.06, terZ1 - 0.40]
  ], Y.plinthTop, Y.deck - Y.plinthTop);

  // Straight flight of 12 dressed granite entrance steps descending West (+X) from X=0.25 to X=3.05
  // Step depth spans Z = +7.85..+9.07 (1.22 m wide stairs)
  const stairX0 = terX1, stairX1 = 3.05, stairZ0 = WZ_N, stairZ1 = 9.07;
  const nSteps = 12;
  const stepRun = (stairX1 - stairX0) / nSteps;
  const stepRise = Y.deck / nSteps;
  // Solid granite spandrel wall beneath stairs
  for (let i = 0; i < nSteps; i++) {
    const sx = stairX0 + (i + 0.5) * stepRun;
    const h = Y.deck - i * stepRise;
    box(base, graniteWall, sx, h / 2 - 0.04, (stairZ0 + stairZ1) / 2, stepRun + 0.02, h + 0.08, stairZ1 - stairZ0);
    // Crisp projecting granite stair tread slab
    box(base, graniteCoping, sx, h - 0.035, (stairZ0 + stairZ1) / 2 + 0.02, stepRun + 0.04, 0.07, stairZ1 - stairZ0 + 0.04);
  }

  // Signature sage-green tubular steel terrace & stair railings (amo_DM040_6.jpg & 2025 photo)
  const railH = 1.02;
  function railSpan(p0, p1, y0, y1) {
    const [x0, z0] = p0, [x1, z1] = p1;
    // Top rail, mid rail, and bottom rail
    for (const dy of [railH, railH * 0.52, 0.14]) {
      beam(base, sageRail, [x0, y0 + dy, z0], [x1, y1 + dy, z1], 0.024);
    }
    // End vertical stanchions
    beam(base, sageRail, [x0, y0, z0], [x0, y0 + railH, z0], 0.024);
    beam(base, sageRail, [x1, y1, z1], [x1, y1 + railH, z1], 0.024);
    // Fine vertical wire mesh infill bars in close mode
    if (!far) {
      const dist = Math.hypot(x1 - x0, z1 - z0);
      const count = Math.max(2, Math.floor(dist / 0.14));
      for (let k = 1; k < count; k++) {
        const f = k / count;
        const rx = x0 + (x1 - x0) * f, rz = z0 + (z1 - z0) * f, ry = y0 + (y1 - y0) * f;
        beam(base, sageRail, [rx, ry + 0.14, rz], [rx, ry + railH, rz], 0.008);
      }
      // Horizontal mesh wires
      for (const frac of [0.30, 0.68, 0.84]) {
        beam(base, sageRail, [x0, y0 + railH * frac, z0], [x1, y1 + railH * frac, z1], 0.007);
      }
    }
  }
  // Curved NE corner & front of entrance terrace
  const rPts = [
    [EX0 + 0.04, EZ_N + 0.06],
    [EX0 + 0.04, terZ1 - 0.38],
    [EX0 + 0.14, terZ1 - 0.14],
    [EX0 + 0.38, terZ1 - 0.04],
    [terX1 - 0.02, terZ1 - 0.04]
  ];
  for (let i = 0; i < rPts.length - 1; i++) railSpan(rPts[i], rPts[i + 1], Y.deck, Y.deck);
  // Sloping outer stair balustrade descending from terrace down to sidewalk
  railSpan([terX1 - 0.02, terZ1 - 0.04], [terX1 - 0.02, stairZ1 - 0.05], Y.deck, Y.deck);
  railSpan([terX1 - 0.02, stairZ1 - 0.05], [stairX1, stairZ1 - 0.05], Y.deck, 0.02);
  // Inner handrail anchored along West Wing front wall above stairs
  beam(base, sageRail, [terX1 + 0.12, Y.deck + 0.96, WZ_N + 0.14], [stairX1 - 0.05, 0.96, WZ_N + 0.14], 0.022);

  // ============================================================================
  // 4. REAR COURTYARD, TERRACED HERITAGE GARDEN, SLOPING WAN CHAI GAP RD & QRE (scenery)
  // ============================================================================
  // A. Queen's Road East red-brick pedestrian sidewalk (Z = +7.35..+10.85, X = -4.2..+16.0)
  slab(ground, brickSidewalk, [[-4.2, 7.25], [16.0, 7.25], [16.0, 10.85], [-4.2, 10.85]], -0.22, 0.22);
  // Granite street kerbstone along QRE
  box(ground, kerbStone, 5.9, -0.05, 10.92, 20.2, 0.20, 0.18);
  // Queen's Road East concrete carriageway (Z = +10.95..+14.2, X = -8.8..+16.0)
  slab(ground, roadConcrete, [[-8.8, 10.85], [16.0, 10.85], [16.0, 14.2], [-8.8, 14.2]], -0.35, 0.20);

  // B. Sloping Wan Chai Gap Road carriageway & kerb along East flank (X = -8.8..-3.65, Z = -11.0..+10.85)
  // Built as a smooth 12-strip ramped surface so the road rises cleanly from Y=-0.15 at QRE to Y=2.68 uphill!
  const nRamp = 12;
  for (let i = 0; i < nRamp; i++) {
    const z0 = 10.85 - (21.85 * i) / nRamp;
    const z1 = 10.85 - (21.85 * (i + 1)) / nRamp;
    const y0 = z0 >= 9.0 ? -0.10 : gapY(z0);
    const y1 = z1 >= 9.0 ? -0.10 : gapY(z1);
    const dz = z0 - z1, dy = y1 - y0;
    const sl = Math.hypot(dz, dy) + 0.04;
    const ramp = new T.Mesh(new T.BoxGeometry(5.16, 0.36, sl), gapRoadPave);
    ramp.position.set(-6.22, (y0 + y1) / 2 - 0.18, (z0 + z1) / 2);
    ramp.rotation.x = Math.atan2(dy, dz);
    ramp.receiveShadow = true;
    ground.add(ramp);
    // Solid sub-grade earth/retaining fill under sloping road so bottom never shows hollow
    box(ground, graniteWall, -6.22, Math.min(y0, y1) / 2 - 0.25, (z0 + z1) / 2, 5.12, Math.max(0.3, Math.min(y0, y1) + 0.2), dz + 0.04);
  }
  // Steep uphill granite-and-concrete retaining wall closing off south edge behind building (Z = -10.45..-11.2)
  box(ground, graniteWall, 5.9, 1.35, -10.85, 20.2, 3.00, 0.70);
  box(ground, concreteRetain, 5.9, 3.30, -10.85, 20.2, 0.90, 0.66);
  box(ground, graniteCoping, 5.9, 3.80, -10.85, 20.3, 0.14, 0.76);

  // C. Rear L-shaped terracotta quarry-tile heritage courtyard (Y = 2.12 m, X = +1.65..+7.65, Z = -10.45..+3.75)
  slab(ground, quarryTile, [[EX1_S, WZ_S], [WX1, WZ_S], [WX1, EZ_S], [EX1_S, EZ_S]], -0.15, Y.deck + 0.15);

  // D. Terraced Shaded Heritage Garden (way/1466443250, X = +7.1..+16.0, Z = -10.45..+7.35)
  // QRE front retaining wall beside West Wing: lower dark Chinese green-brick (0..2.12) + upper concrete (2.12..3.90)
  box(ground, greenBrick, 11.82, 1.06, WZ_N - 0.22, 8.36, 2.12, 0.44);
  box(ground, concreteRetain, 11.82, 3.00, WZ_N - 0.20, 8.36, 1.80, 0.36);
  box(ground, graniteCoping, 11.82, 3.94, WZ_N - 0.20, 8.40, 0.10, 0.42);
  // Dark Chinese green-brick (青磚) terraced garden wall inside courtyard (X = +6.95, Z = -7.2..+3.75, Y = 2.12..3.65)
  box(ground, greenBrick, 7.12, 2.88, -1.72, 0.42, 1.54, 10.95);
  // Upper shaded heritage garden terrace pad (Y = 3.65 m, X = +7.30..+16.0, Z = -10.45..+7.15)
  slab(ground, greenBrick, [[7.25, 7.15], [16.0, 7.15], [16.0, -10.45], [7.25, -10.45]], -0.15, 3.80);

  // Lush subtropical banyan/fig trees rising behind West Wing in upper heritage garden (every exterior photo!)
  // Sized & placed so the lush canopy frames the West Wing roof & chimney while keeping courtyard camera clear!
  tree(ground, 10.8, 3.65, 3.85, 8.4);
  tree(ground, 13.6, 3.65, -2.10, 7.8);
  tree(ground, 12.6, 3.65, -7.80, 6.8);

  // ============================================================================
  // 5. MOUNT CLOSE DETAILS & NIGHT LIGHTING
  // ============================================================================
  if (fine) fine.buildAll();

  // Warm heritage night illumination (hidden in daytime, toggled by viewer "night" view)
  const nightGroup = new T.Group();
  nightGroup.name = "old-wc-post_night_glow";
  nightGroup.visible = false;
  body.add(nightGroup);
  // Warm amber interior glow behind glazed front entrance door, East flank casements & courtyard openings
  box(nightGroup, nightGlowMat, N_CX, 3.45, EZ_N - 0.24, 0.96, 2.45, 0.04);
  box(nightGroup, nightGlowMat, EX0 + 0.24, 3.90, 4.45, 0.04, 1.48, 0.94);
  box(nightGroup, nightGlowMat, EX0 + 0.24, 3.90, -0.65, 0.04, 1.48, 0.94);
  box(nightGroup, nightGlowMat, EX1_S - 0.24, 3.75, 0.53, 0.04, 1.32, 1.00);
  box(nightGroup, nightGlowMat, EX1_S - 0.24, 3.30, -5.45, 0.04, 2.20, 1.15);
  // Soft warm glow discs for porch lamp & courtyard globe wall lamps
  const bulbGeo = new T.SphereGeometry(0.11, 10, 8);
  const porchBulb = new T.Mesh(bulbGeo, nightGlowMat);
  porchBulb.position.set(N_CX, 5.42, EZ_N + 0.22);
  nightGroup.add(porchBulb);

  // Viewer preset cameras (every facade, Dutch gable, sloping road, courtyard & roof!)
  const views = {
    orbit: {
      target: [2.2, 3.4, 0.5],
      theta: -0.56, phi: 1.06, distance: 31, fieldOfView: 36
    },
    front: {
      target: [2.0, 3.85, 7.6],
      theta: 0.02, phi: 1.44, distance: 18.5, fieldOfView: 40
    },
    entrance: {
      target: [-0.35, 3.85, 8.0],
      theta: -0.24, phi: 1.42, distance: 12.4, fieldOfView: 42
    },
    gaproad: {
      target: [-3.5, 3.6, -0.5],
      theta: -1.16, phi: 1.42, distance: 19.5, fieldOfView: 42
    },
    west: {
      target: [5.4, 4.3, 5.4],
      theta: 0.72, phi: 1.36, distance: 15.5, fieldOfView: 42
    },
    courtyard: {
      target: [5.1, 3.05, -0.2],
      theta: -2.84, phi: 1.44, distance: 7.5, fieldOfView: 52
    },
    roof: {
      target: [1.6, 5.4, -0.4],
      theta: 0.48, phi: 0.68, distance: 25.5, fieldOfView: 38
    },
    night: {
      target: [1.6, 3.75, 7.6],
      theta: -0.28, phi: 1.42, distance: 18.0, fieldOfView: 40,
      lightScale: [0.22, 0.26, 0.38], exposure: 0.98,
      note: "皇后大道東夜色 · 荷蘭式山牆與百年郵政局暖燈"
    }
  };

  const root = done(views);
  root.userData.setPreviewView = id => {
    const isNight = id === "night";
    nightGroup.visible = isNight;
    nightGlowMat.emissiveIntensity = isNight ? 0.95 : 0.0;
    warmGlow.emissiveIntensity = isNight ? 1.25 : 0.55;
    if (hk.strength) hk.strength.value = isNight ? 0.16 : 1.0;
  };
  return root;
};
