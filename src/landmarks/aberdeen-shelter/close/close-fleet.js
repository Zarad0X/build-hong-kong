// Close-tier working fleet detailing for Aberdeen Typhoon Shelter:
//   - Trawlers (10): rigging stays, winch drums, piled fishing nets with floats, deck crates, water barrels,
//     coiled hawser ropes, cabin doors/portholes/visors/exhaust/radar/railings/ladders, fluttering pennants,
//     tarps & dense rope-hung rubber tire fenders (Ref 02, 10, 13).
//   - Sampans (22): curved steel canopy hoop ribs, rolled rain-curtain flaps, seasoned/painted waist panels,
//     blue water drums, buckets/mop, coiled bow lines, low folded tarp (NO stiff RWB block!), helm tiller,
//     bow headlamp & dense side + bow rubber tires (Ref 07, 02, 05, 15).
//   - Kai-To Ferries (3, A142027): scalloped blue valance, cantilevered awning, recessed timber cabin windows
//     & seats, forked Y-shaped yellow mast, verbatim A142027 plate, brushed stainless bow rails, torus lifebuoys,
//     6-side + 3-bow overlapping tires & soft feathered V-shaped foam wakes (Ref 13, F15).
//   - Houseboats (6), Cruisers (2) & Coastal Ferry A4493: ladders, roof racks, tanks, raked dark passenger
//     windows, side AC unit, A4493 bow plate & clean non-clipping mooring hawsers (Ref 02, 16, F15 & F19).
window.buildAberdeenCloseFleet = k => {
  const {
    WATER_Y, boatGroup, pierGroup, nightGroup,
    m, v, rng, inst, box, cylinder, beam, tire, quad, board,
    ringGeo, floatGeo, cyl,
    trawlers, sampans, kaitos, houseboats, yachts, coastalFerry,
  } = k;
  const boatGlz = m.boatGlass ?? m.glass;

  // =========================================================================
  // 1) WORKING WOODEN & DARK-HULLED STERN TRAWLERS (10 vessels, Ref 02, 10, 13)
  // =========================================================================
  for (const [tx, tz, rot, sc, kind, seed] of trawlers) {
    const rd = rng(seed);
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(tx + (lx * cos + lz * sin) * sc, WATER_Y + ly * sc, tz + (-lx * sin + lz * cos) * sc);

    const stripe = pt(0, 2.75, 1.6);
    box(boatGroup, m.trawlerRed, stripe.x, stripe.y, stripe.z, 3.48 * sc, 0.24 * sc, 5.48 * sc, rot);
    const visor = pt(0, 4.34, 4.28);
    box(boatGroup, m.trawlerRed, visor.x, visor.y, visor.z, 2.95 * sc, 0.08 * sc, 0.45 * sc, rot);
    for (const sx of [-1.42, 1.42]) {
      const sw = pt(sx, 3.92, 2.4);
      box(boatGroup, boatGlz, sw.x, sw.y, sw.z, 0.08 * sc, 0.58 * sc, 2.6 * sc, rot);
      for (const lz of [-0.2, 1.4, 3.0]) {
        const lw = pt(sx * 1.22, 2.28, lz);
        box(boatGroup, boatGlz, lw.x, lw.y, lw.z, 0.08 * sc, 0.52 * sc, 0.68 * sc, rot);
      }
      beam(boatGroup, m.steel, pt(sx * 1.05, 4.62, 0.8), pt(sx * 1.05, 4.62, 4.0), 0.032 * sc, 0.032 * sc, cyl);
      beam(boatGroup, m.steel, pt(sx * 1.05, 5.22, 0.8), pt(sx * 1.05, 5.22, 4.0), 0.036 * sc, 0.036 * sc, cyl);
      for (const lz of [0.8, 2.4, 4.0]) {
        beam(boatGroup, m.steel, pt(sx * 1.05, 4.58, lz), pt(sx * 1.05, 5.24, lz), 0.032 * sc, 0.032 * sc, cyl);
      }
      const lb = pt(sx * 1.24, 2.35, -0.75);
      inst(boatGroup, ringGeo, m.lifebuoyOrange, lb, v(0.32 * sc, 0.32 * sc, 0.32 * sc), [0, rot + Math.PI / 2, 0]);
    }
    const door = pt(0.55, 2.08, -1.12);
    box(boatGroup, m.timberDark, door.x, door.y, door.z, 0.82 * sc, 1.65 * sc, 0.08 * sc, rot);
    for (const lx of [-1.25, -0.82]) {
      beam(boatGroup, m.ironDark, pt(lx, 1.15, -1.18), pt(lx, 3.45, -1.18), 0.035 * sc, 0.035 * sc);
    }
    for (let y = 1.45; y <= 3.25; y += 0.36) {
      beam(boatGroup, m.ironDark, pt(-1.25, y, -1.18), pt(-0.82, y, -1.18), 0.025 * sc, 0.025 * sc);
    }
    const ex = pt(-0.78, 5.28, 1.15);
    cylinder(boatGroup, m.ironDark, ex.x, ex.y, ex.z, 0.14 * sc, 1.55 * sc);
    const rdM = pt(0.0, 5.45, 3.35);
    cylinder(boatGroup, m.hullWhite, rdM.x, rdM.y, rdM.z, 0.07 * sc, 1.15 * sc);
    const rdBar = pt(0.0, 6.04, 3.35);
    box(boatGroup, m.hullWhite, rdBar.x, rdBar.y, rdBar.z, 0.96 * sc, 0.10 * sc, 0.16 * sc, rot + 0.4);
    for (const lx of [-0.85, 0.85]) {
      const vn = pt(lx, 4.92, 2.75);
      cylinder(boatGroup, m.pontoonBlue, vn.x, vn.y, vn.z, 0.11 * sc, 0.56 * sc);
    }

    const gTopL = pt(-1.25, 6.85, -7.2), gTopR = pt(1.25, 6.85, -7.2);
    const gMidL = pt(-1.62, 4.45, -6.7), gMidR = pt(1.62, 4.45, -6.7);
    const mastTop = pt(0, 8.55, 1.6), mastMid = pt(0, 6.45, 1.75);
    const boomTip = pt(0, 6.50, -5.9), bowStem = pt(0, 2.72, 9.2);
    beam(boatGroup, m.trawlerRed, gMidL, gMidR, 0.14 * sc, 0.14 * sc);
    for (const lx of [-0.95, 0.0, 0.95]) {
      const blk = pt(lx, 6.52, -7.2);
      box(boatGroup, m.rustMetal, blk.x, blk.y, blk.z, 0.22 * sc, 0.34 * sc, 0.22 * sc, rot);
    }
    beam(boatGroup, m.trawlerRed, pt(-1.15, 7.15, 1.68), pt(1.15, 7.15, 1.68), 0.075 * sc, 0.075 * sc);
    const outSide = seed % 2 === 0 ? 1 : -1;
    const outTip = pt(outSide * 2.45, 5.85, -3.2);
    beam(boatGroup, m.trawlerRed, pt(outSide * 1.1, 3.25, 0.2), outTip, 0.10 * sc, 0.10 * sc);
    beam(boatGroup, m.ironDark, mastTop, bowStem, 0.024 * sc, 0.024 * sc);
    beam(boatGroup, m.ironDark, mastTop, gTopL, 0.024 * sc, 0.024 * sc);
    beam(boatGroup, m.ironDark, mastTop, gTopR, 0.024 * sc, 0.024 * sc);
    beam(boatGroup, m.ironDark, mastMid, pt(-2.28, 1.68, 2.4), 0.022 * sc, 0.022 * sc);
    beam(boatGroup, m.ironDark, mastMid, pt( 2.28, 1.68, 2.4), 0.022 * sc, 0.022 * sc);
    beam(boatGroup, m.ironDark, mastTop, boomTip, 0.024 * sc, 0.024 * sc);
    beam(boatGroup, m.ironDark, mastMid, outTip, 0.020 * sc, 0.020 * sc);
    beam(boatGroup, m.ironDark, gTopL, pt(-1.15, 1.65, -3.2), 0.022 * sc, 0.022 * sc);
    beam(boatGroup, m.ironDark, gTopR, pt( 1.15, 1.65, -3.2), 0.022 * sc, 0.022 * sc);

    const f0 = pt(0.04, 8.25, 1.60), f1 = pt(0.56, 8.12, 1.48), f2 = pt(1.12, 7.82, 1.32), f3 = pt(1.62, 7.62, 1.44);
    const f0b = pt(0.04, 7.42, 1.60), f1b = pt(0.56, 7.45, 1.48), f2b = pt(1.12, 7.36, 1.32);
    quad(boatGroup, m.lifebuoyOrange, [f0, f1, f1b, f0b]);
    quad(boatGroup, m.lifebuoyOrange, [f1, f2, f2b, f1b]);
    quad(boatGroup, m.lifebuoyOrange, [f2, f3, f2b]);

    for (const lx of [-0.92, 0.92]) {
      beam(boatGroup, m.rustMetal, pt(lx - 0.48, 1.52, -2.95), pt(lx + 0.48, 1.52, -2.95), 0.42 * sc, 0.42 * sc, cyl);
      const wnL = pt(lx - 0.52, 1.46, -2.95), wnR = pt(lx + 0.52, 1.46, -2.95);
      box(boatGroup, m.ironDark, wnL.x, wnL.y, wnL.z, 0.12 * sc, 0.84 * sc, 0.88 * sc, rot);
      box(boatGroup, m.ironDark, wnR.x, wnR.y, wnR.z, 0.12 * sc, 0.84 * sc, 0.88 * sc, rot);
    }

    const netSpots = [[-1.05, 1.38, -5.2, 1.35, 0.65, 1.85], [0.95, 1.42, -5.8, 1.42, 0.72, 2.05], [0.0, 1.32, -6.9, 2.15, 0.56, 1.25]];
    for (const [nx, ny, nz, nw, nh, nd] of netSpots) {
      const np = pt(nx, ny, nz);
      box(boatGroup, m.netDark, np.x, np.y, np.z, nw * sc, nh * sc, nd * sc, rot + (rd() - 0.5) * 0.25);
    }
    for (let i = 0; i < 7; i++) {
      const fp = pt(-1.5 + rd() * 3.0, 1.66 + rd() * 0.26, -4.6 - rd() * 2.8);
      inst(boatGroup, floatGeo, i % 2 === 0 ? m.lifebuoyOrange : m.crateYellow, fp, v(0.14 * sc, 0.14 * sc, 0.14 * sc));
    }

    const crateStack = [
      [-1.55, 1.28, 5.2, m.crateBlue], [-1.48, 1.72, 5.15, m.crateYellow],
      [ 1.48, 1.28, 4.9, m.crateRed],  [ 1.52, 1.72, 4.85, m.crateBlue],
      [-1.62, 1.28, -0.4, m.crateYellow], [ 1.62, 1.28, -1.6, m.crateBlue],
    ];
    for (const [cx, cy, cz, cMat] of crateStack) {
      const cp = pt(cx, cy, cz);
      box(boatGroup, cMat, cp.x, cp.y, cp.z, 0.76 * sc, 0.44 * sc, 0.52 * sc, rot + (rd() - 0.5) * 0.3);
    }
    for (const [dx, dz] of [[1.35, 6.2], [-1.25, -2.0]]) {
      const dp = pt(dx, 1.46, dz);
      cylinder(boatGroup, m.crateBlue, dp.x, dp.y, dp.z, 0.22 * sc, 0.68 * sc);
    }
    const tarpP = pt(0.0, 1.58, 4.65);
    box(boatGroup, seed % 2 ? m.tarpBlue : m.tarpGreen, tarpP.x, tarpP.y, tarpP.z, 2.25 * sc, 0.16 * sc, 1.85 * sc, rot + 0.08);
    for (const [rx, ry, rz] of [[0.0, 1.60, 7.1], [-1.1, 1.18, -7.8], [1.2, 1.18, -7.6]]) {
      const rp = pt(rx, ry, rz);
      inst(boatGroup, ringGeo, m.ropeTan, rp, v(0.36 * sc, 0.20 * sc, 0.36 * sc), [Math.PI / 2, rot, 0]);
    }
    beam(boatGroup, m.timberLight, pt(1.88, 2.12, -2.8), pt(1.88, 2.28, 3.6), 0.055 * sc, 0.055 * sc, cyl);
    beam(boatGroup, m.timberLight, pt(1.94, 2.24, -2.2), pt(1.94, 2.38, 3.9), 0.050 * sc, 0.050 * sc, cyl);

    for (const lz of [-6.4, -4.4, -2.4, -0.4, 1.6, 3.6, 5.6]) {
      const halfX = 2.66 - Math.max(0, (lz - 2.0) * 0.16);
      const yT = 1.18 + Math.max(0, (lz - 3.0) * 0.14);
      for (const sx of [-1, 1]) {
        const p = pt(sx * halfX, yT, lz);
        tire(boatGroup, p.x, p.y, p.z, 0.42 * sc, rot + Math.PI / 2);
        beam(boatGroup, m.ropeTan, pt(sx * (halfX - 0.06), yT + 0.36, lz), pt(sx * (halfX - 0.14), yT + 0.72, lz), 0.025 * sc, 0.025 * sc);
      }
    }
    const bowT = pt(0, 1.98, 9.15);
    tire(boatGroup, bowT.x, bowT.y, bowT.z, 0.36 * sc, rot);

    // Rich Night wheelhouse glow, deck floodlight & nav lamps (F20!)
    const dl = pt(0, 6.55, -7.0);
    cylinder(nightGroup, m.warmLamp, dl.x, dl.y, dl.z, 0.32, 0.32);
    const cabinG = pt(0, 3.92, 2.4);
    box(nightGroup, m.warmLamp, cabinG.x, cabinG.y, cabinG.z, 2.86 * sc, 0.56 * sc, 3.45 * sc, rot);
    const nr = pt(-1.6, 4.35, 2.4), ng = pt(1.6, 4.35, 2.4);
    cylinder(nightGroup, m.navRed, nr.x, nr.y, nr.z, 0.16, 0.24);
    cylinder(nightGroup, m.navGreen, ng.x, ng.y, ng.z, 0.16, 0.24);
  }

  // =========================================================================
  // 2) SIGHTSEEING SAMPANS (22 vessels — NO stiff RWB block! Ref 07, 02, 05, F15!)
  // =========================================================================
  for (const [sx, sz, rot, sc, canMat, paintedHull, seed] of sampans) {
    const rd = rng(seed);
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(sx + (lx * cos + lz * sin) * sc, WATER_Y + ly * sc, sz + (-lx * sin + lz * cos) * sc);

    const waistMat = paintedHull ? (seed % 2 === 0 ? m.pontoonGreen : m.hullRed) : m.timberWarm;
    for (const lx of [-1.14, 1.14]) {
      const wp = pt(lx, 1.18, -0.35);
      box(boatGroup, waistMat, wp.x, wp.y, wp.z, 0.08 * sc, 0.56 * sc, 3.25 * sc, rot);
    }
    const archPts = [[-1.14, 1.66], [-0.86, 2.11], [-0.36, 2.32], [0.36, 2.32], [0.86, 2.11], [1.14, 1.66]];
    for (const lz of [-2.35, 0.05, 2.45]) {
      for (let i = 0; i < archPts.length - 1; i++) {
        beam(boatGroup, m.steel, pt(archPts[i][0], archPts[i][1], lz), pt(archPts[i + 1][0], archPts[i + 1][1], lz), 0.026 * sc, 0.026 * sc, cyl);
      }
    }
    for (const lx of [-1.16, 1.16]) {
      beam(boatGroup, m.hullWhite, pt(lx, 1.66, -2.32), pt(lx, 1.66, 2.38), 0.062 * sc, 0.062 * sc, cyl);
    }
    beam(boatGroup, m.ironDark, pt(0, 2.44, 2.45), pt(0, 2.44, 2.60), 0.072 * sc, 0.072 * sc, cyl);

    for (const lz of [-2.8, -1.7, -0.6, 0.5, 1.6, 2.7]) {
      const halfX = 1.32 - Math.max(0, Math.abs(lz) - 1.8) * 0.14;
      for (const side of [-1, 1]) {
        const p = pt(side * halfX, 0.68, lz);
        tire(boatGroup, p.x, p.y, p.z, 0.27 * sc, rot + Math.PI / 2);
        beam(boatGroup, m.ropeTan, pt(side * (halfX - 0.04), 0.90, lz), pt(side * (halfX - 0.10), 1.08, lz), 0.018 * sc, 0.018 * sc);
      }
    }
    for (const lx of [-0.36, 0.36]) {
      const bp = pt(lx, 1.02, 4.16);
      tire(boatGroup, bp.x, bp.y, bp.z, 0.28 * sc, rot);
    }

    // Authentic Sampan Deck Clutter (blue water drum, bucket+mop, coiled bow rope, helm, exhaust, lifebuoy & low folded tarp!)
    const dr = pt(0.56, 0.96, 1.72);
    cylinder(boatGroup, m.crateBlue, dr.x, dr.y, dr.z, 0.20 * sc, 0.58 * sc);
    const bk = pt(-0.66, 0.72, 1.55);
    cylinder(boatGroup, seed % 2 === 0 ? m.crateBlue : m.crateRed, bk.x, bk.y, bk.z, 0.14 * sc, 0.32 * sc);
    beam(boatGroup, m.timberLight, pt(-0.66, 0.62, 1.55), pt(-0.82, 1.58, 1.25), 0.025 * sc, 0.025 * sc, cyl);
    const coil = pt(-0.22, 0.92, 3.05);
    inst(boatGroup, ringGeo, m.ropeTan, coil, v(0.24 * sc, 0.14 * sc, 0.24 * sc), [Math.PI / 2, rot, 0]);
    beam(boatGroup, m.timberDark, pt(0.0, 0.95, -3.55), pt(0.0, 1.12, -2.45), 0.06 * sc, 0.06 * sc);
    const exh = pt(-0.55, 1.05, -2.75);
    cylinder(boatGroup, m.ironDark, exh.x, exh.y, exh.z, 0.05 * sc, 0.62 * sc);
    const lb = pt(-0.98, 1.48, -1.65);
    inst(boatGroup, ringGeo, m.lifebuoyOrange, lb, v(0.25 * sc, 0.25 * sc, 0.25 * sc), [0, rot + Math.PI / 2, 0]);
    if (rd() > 0.35) {
      // Low folded waterproof tarp / plastic crate tucked naturally inside foredeck (NO vertical RWB block!)
      const cr = pt(0.42, 0.96, 2.72);
      box(boatGroup, seed % 2 ? m.tarpBlue : m.tarpGreen, cr.x, cr.y, cr.z, 0.48 * sc, 0.20 * sc, 0.36 * sc, rot + 0.25);
    }
    // Warm under-canopy bulb at night (Ref 15!)
    const sl = pt(0, 2.15, 0.1);
    cylinder(nightGroup, m.warmLamp, sl.x, sl.y, sl.z, 0.14, 0.18);
  }

  // =========================================================================
  // 3) WOODEN AP LEI CHAU KAI-TO FERRIES A142027 (3 vessels, Ref 13, F15!)
  // =========================================================================
  kaitos.forEach(([kx, kz, rot, sc], idx) => {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(kx + (lx * cos + lz * sin) * sc, WATER_Y + ly * sc, kz + (-lx * sin + lz * cos) * sc);

    // Scalloped wavy blue canvas valance hanging cleanly under crimson roof eaves (Ref 13!)
    for (const lx of [-1.24, 1.24]) {
      const a0 = pt(lx, 1.94, -3.05), a1 = pt(lx, 1.94, 3.05);
      const b1 = pt(lx, 2.16, 3.05),  b0 = pt(lx, 2.16, -3.05);
      quad(boatGroup, m.kaitoValance ?? m.kaitoBlueRoof,
        lx > 0 ? [a0, a1, b1, b0] : [a1, a0, b0, b1], 1.0, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    }
    // Recessed wooden window sill/header rail + interior longitudinal timber benches (Ref 13!)
    for (const lx of [-1.06, 1.06]) {
      const hdr = pt(lx, 2.02, 0.0), sill = pt(lx, 1.44, 0.0);
      box(boatGroup, m.timberDark, hdr.x, hdr.y, hdr.z, 0.09 * sc, 0.10 * sc, 5.1 * sc, rot);
      box(boatGroup, m.timberDark, sill.x, sill.y, sill.z, 0.10 * sc, 0.08 * sc, 5.1 * sc, rot);
      // Dark open passenger cabin shadow core & interior wooden seat planks
      const seat = pt(lx * 0.72, 0.88, -0.2);
      box(boatGroup, m.timberWarm, seat.x, seat.y, seat.z, 0.36 * sc, 0.06 * sc, 4.4 * sc, rot);
    }
    // Verbatim "A142027" white registration plate on side red eave fascia of hero Kai-To (Ref 13!)
    if (idx === 0 && m.signKaitoId) {
      for (const side of [-1, 1]) {
        const pId = pt(side * 1.29, 2.22, 1.35);
        board(boatGroup, m.signKaitoId, pId.x, pId.y, pId.z, 0.68 * sc, 0.24 * sc, rot + (side > 0 ? Math.PI / 2 : -Math.PI / 2), false);
      }
    }
    // Forward cantilevered sky-blue sun awning with slight upward pitch (Ref 13!)
    quad(boatGroup, m.kaitoBlueRoof, [
      pt(-1.18, 2.34, 3.05), pt(1.18, 2.34, 3.05), pt(1.12, 2.40, 4.35), pt(-1.12, 2.40, 4.35),
    ], 0.35);
    // Gleaming brushed-stainless tubular foredeck bow guardrails + twin orange lifebuoy rings (Ref 13!)
    for (const lx of [-0.95, 0.95]) {
      beam(boatGroup, m.steel, pt(lx, 1.62, 2.45), pt(lx, 1.62, 3.65), 0.028 * sc, 0.028 * sc, cyl);
      beam(boatGroup, m.steel, pt(lx, 1.25, 2.45), pt(lx, 1.25, 3.65), 0.022 * sc, 0.022 * sc, cyl);
      beam(boatGroup, m.steel, pt(lx, 0.90, 3.65), pt(lx, 1.64, 3.65), 0.028 * sc, 0.028 * sc, cyl);
    }
    beam(boatGroup, m.steel, pt(-0.95, 1.62, 3.65), pt(0.95, 1.62, 3.65), 0.028 * sc, 0.028 * sc, cyl);
    for (const lx of [-0.55, 0.55]) {
      const lb = pt(lx, 1.26, 2.85);
      inst(boatGroup, ringGeo, m.lifebuoyOrange, lb, v(0.30 * sc, 0.30 * sc, 0.30 * sc), [0, rot, 0]);
    }
    // Iconic FORKED Y-SHAPED YELLOW SIGNAL MAST (replacing flat straight cross! Ref 13!)
    beam(boatGroup, m.pontoonYellow, pt(0.0, 3.32, 0.6), pt(-0.34, 3.74, 0.6), 0.050 * sc, 0.050 * sc, cyl);
    beam(boatGroup, m.pontoonYellow, pt(0.0, 3.32, 0.6), pt( 0.34, 3.74, 0.6), 0.050 * sc, 0.050 * sc, cyl);
    beam(boatGroup, m.pontoonYellow, pt(-0.44, 3.84, 0.6), pt(-0.34, 3.74, 0.6), 0.042 * sc, 0.042 * sc, cyl);
    beam(boatGroup, m.pontoonYellow, pt( 0.44, 3.84, 0.6), pt( 0.34, 3.74, 0.6), 0.042 * sc, 0.042 * sc, cyl);
    // Silver ventilator cowl caps on blue roof (Ref 13!)
    for (const [vx, vz] of [[-0.45, -1.6], [0.45, -1.6]]) {
      beam(boatGroup, m.steel, pt(vx, 2.88, vz), pt(vx, 2.88, vz + 0.18), 0.11 * sc, 0.11 * sc, cyl);
    }
    // 6 heavy side tires per side + crimson angled bow ramp + 3 overlapping bow tires (Ref 13!)
    for (const lz of [-2.9, -1.75, -0.6, 0.55, 1.7, 2.85]) {
      const halfX = 1.34 - Math.max(0, Math.abs(lz) - 2.0) * 0.14;
      for (const side of [-1, 1]) {
        const p = pt(side * halfX, 0.72, lz);
        tire(boatGroup, p.x, p.y, p.z, 0.31 * sc, rot + Math.PI / 2);
      }
    }
    const prowR = pt(0, 0.78, 4.02);
    box(boatGroup, m.kaitoRedTrim, prowR.x, prowR.y, prowR.z, 1.15 * sc, 0.78 * sc, 0.16 * sc, rot);
    for (const [lx, lz] of [[-0.48, 4.18], [0.0, 4.26], [0.48, 4.18]]) {
      const bp = pt(lx, 0.98, lz);
      tire(boatGroup, bp.x, bp.y, bp.z, 0.34 * sc, rot);
    }
    if (kz > 35) {
      const wA = pt(-1.6, 0.04, -4.0), wB = pt(1.6, 0.04, -4.0);
      const wC = pt(3.8, 0.04, -12.6), wD = pt(-3.8, 0.04, -12.6);
      quad(boatGroup, m.wakeFoam, [wA, wB, wC, wD], 1.0, [[0, 1], [1, 1], [1, 0], [0, 0]]);
    }
    const kl = pt(0, 2.15, 0);
    box(nightGroup, m.warmLamp, kl.x, kl.y, kl.z, 1.8 * sc, 0.16, 4.4 * sc, rot);
    const nl = pt(0, 3.92, 0.6);
    cylinder(nightGroup, m.warmLamp, nl.x, nl.y, nl.z, 0.16, 0.24);
  });

  // =========================================================================
  // 4) FLOATING HOUSEBOATS (6 vessels — ladders, roof racks, tanks & tires, Ref 02!)
  // =========================================================================
  for (const [hx, hz, rot, len, wid] of houseboats) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(hx + lx * cos + lz * sin, WATER_Y + ly, hz - lx * sin + lz * cos);

    for (const dz of [-0.26, 0.26]) {
      beam(boatGroup, m.pontoonYellow, pt(wid * 0.44, 1.02, -len * 0.36 + dz), pt(wid * 0.44, 3.65, -len * 0.16 + dz), 0.055, 0.055);
    }
    for (let i = 0; i < 6; i++) {
      const t = (i + 0.5) / 6;
      beam(boatGroup, m.pontoonYellow,
        pt(wid * 0.44, 1.02 + t * 2.6, -len * 0.36 + t * (len * 0.20) - 0.26),
        pt(wid * 0.44, 1.02 + t * 2.6, -len * 0.36 + t * (len * 0.20) + 0.26), 0.04, 0.04);
    }
    for (const sx of [-wid * 0.44, wid * 0.44]) {
      for (const sz of [-len * 0.36, 0, len * 0.36]) {
        beam(boatGroup, m.galvSteel ?? m.steel, pt(sx, 3.62, sz), pt(sx, 5.25, sz), 0.042, 0.042, cyl);
      }
      beam(boatGroup, m.galvSteel ?? m.steel, pt(sx, 4.45, -len * 0.36), pt(sx, 4.45, len * 0.36), 0.030, 0.030, cyl);
    }
    const topCan = pt(0, 5.28, -len * 0.04);
    box(boatGroup, m.tarpBlue, topCan.x, topCan.y, topCan.z, wid * 0.94, 0.08, len * 0.62, rot);
    const tank = pt(-wid * 0.24, 4.12, len * 0.24);
    cylinder(boatGroup, m.crateBlue, tank.x, tank.y, tank.z, 0.42, 0.98);
    const cr = pt(-wid * 0.28, 1.24, -len * 0.42);
    box(boatGroup, m.crateYellow, cr.x, cr.y, cr.z, 0.78, 0.46, 0.52, rot + 0.2);
    const dr = pt(wid * 0.26, 1.32, len * 0.42);
    cylinder(boatGroup, m.crateBlue, dr.x, dr.y, dr.z, 0.22, 0.66);
    for (let lz = -len * 0.40; lz <= len * 0.41; lz += 2.6) {
      for (const sx of [-1, 1]) {
        const p = pt(sx * (wid * 0.52), 0.62, lz);
        tire(boatGroup, p.x, p.y, p.z, 0.36, rot + Math.PI / 2);
      }
    }
  }

  // =========================================================================
  // 5) MOORED COASTAL ISLAND FERRY A4493 (Ref 16 left, F15 & F19 — zero clipping rod!)
  // =========================================================================
  if (coastalFerry) {
    const { x: fx, z: fz } = coastalFerry;
    // Individual dark-tinted angled/raked passenger windows along both decks (Ref 16!)
    for (const sx of [-2.40, 2.40]) {
      for (let wz = fz - 6.4; wz <= fz + 4.0; wz += 1.38) {
        box(boatGroup, boatGlz, fx + sx, WATER_Y + 2.34, wz, 0.08, 0.78, 1.06);
        box(boatGroup, m.ironDark, fx + sx * 1.005, WATER_Y + 2.34, wz + 0.62, 0.05, 0.84, 0.14);
      }
      for (let wz = fz - 5.4; wz <= fz + 3.0; wz += 1.34) {
        box(boatGroup, boatGlz, fx + sx * 0.90, WATER_Y + 3.92, wz, 0.08, 0.74, 0.98);
      }
    }
    // Verbatim hull number "A4493" on white upper bow flank facing Tsui Wah pontoon (Ref 16!)
    if (m.signFerryId) {
      board(boatGroup, m.signFerryId, fx + 2.41, WATER_Y + 2.94, fz - 5.4, 0.92, 0.32, Math.PI / 2, false);
      board(boatGroup, m.signFerryId, fx - 2.41, WATER_Y + 2.94, fz - 5.4, 0.92, 0.32, -Math.PI / 2, false);
    }
    // Side-deck split-AC condenser unit & bracket (Ref 16!)
    box(boatGroup, m.concreteWarm, fx + 2.44, WATER_Y + 3.45, fz - 5.6, 0.44, 0.72, 0.92);
    box(boatGroup, m.ironDark, fx + 2.67, WATER_Y + 3.45, fz - 5.6, 0.04, 0.50, 0.50);
    // Upper deck stainless railing, mast pennant & side tire fenders
    for (const sx of [-2.12, 2.12]) {
      beam(boatGroup, m.steel, v(fx + sx, WATER_Y + 5.15, fz - 6.2), v(fx + sx, WATER_Y + 5.15, fz + 3.6), 0.032, 0.032, cyl);
      for (let lz = fz - 6.0; lz <= fz + 4.0; lz += 2.5) {
        tire(boatGroup, fx + sx * 1.18, WATER_Y + 0.72, lz, 0.36, Math.PI / 2);
      }
    }
    // Small yellow bow flag on mast (Ref 16 upper left!)
    box(boatGroup, m.pontoonYellow, fx, WATER_Y + 6.72, fz + 2.25, 0.04, 0.32, 0.52);
    // Clean pontoon edge bollards & low sagging catenary hawser ropes (FIXED: zero clipping through hull or columns!)
    for (const [fzB, pzB] of [[fz - 6.6, 11.2], [fz + 3.8, 23.6]]) {
      cylinder(pierGroup, m.ironDark, 109.55, WATER_Y + 1.24, pzB, 0.14, 0.38);
      const p0 = v(fx + 2.48, WATER_Y + 1.38, fzB);
      const p1 = v((fx + 2.48 + 109.55) * 0.5, WATER_Y + 1.10, (fzB + pzB) * 0.5);
      const p2 = v(109.55, WATER_Y + 1.24, pzB);
      beam(boatGroup, m.ropeTan, p0, p1, 0.042, 0.042, cyl);
      beam(boatGroup, m.ropeTan, p1, p2, 0.042, 0.042, cyl);
    }
    // Night glowing passenger cabin decks
    box(nightGroup, m.warmLamp, fx, WATER_Y + 2.34, fz - 1.2, 4.92, 0.62, 10.6);
    box(nightGroup, m.warmLamp, fx, WATER_Y + 3.92, fz - 1.2, 4.42, 0.58, 8.4);
  }

  // =========================================================================
  // 6) OUTER WEATHERED CRUISERS DETAILING (2 vessels, F18!)
  // =========================================================================
  for (const [yx, yz, rot, len] of yachts) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(yx + lx * cos + lz * sin, WATER_Y + ly, yz - lx * sin + lz * cos);
    const hl = len * 0.5;
    // Radar arch & stern dark teak cockpit deck + side fenders
    beam(boatGroup, m.hullWhite, pt(-1.22, 3.18, -hl * 0.32), pt(-1.05, 4.15, -hl * 0.44), 0.16, 0.20);
    beam(boatGroup, m.hullWhite, pt( 1.22, 3.18, -hl * 0.32), pt( 1.05, 4.15, -hl * 0.44), 0.16, 0.20);
    beam(boatGroup, m.hullWhite, pt(-1.08, 4.12, -hl * 0.44), pt( 1.08, 4.12, -hl * 0.44), 0.18, 0.20);
    for (const lz of [-hl * 0.6, 0, hl * 0.4]) {
      for (const sx of [-2.12, 2.12]) {
        const fp = pt(sx, 0.72, lz);
        tire(boatGroup, fp.x, fp.y, fp.z, 0.24, rot + Math.PI / 2);
      }
    }
  }
};
