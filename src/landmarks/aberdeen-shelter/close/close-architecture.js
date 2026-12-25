// Close-tier signature architectural detailing for Aberdeen Typhoon Shelter:
//   - Wholesale Fish Market 3-storey FMO Admin facade (recessed windows, AC boxes, right-to-left sign,
//     vertical FMO tower, detailed live-fish delivery trucks — Ref 08, F0 & F10)
//   - Large 3-bay dense-wood-slat arched boat pavilion with silver steel arches & prow rails (Ref 03, F3)
//   - Viewing Deck restroom pictograms & accessible concrete ramp with brushed stainless rails (Ref 03, F6)
//   - Chess Pavilion all 4 independent murals & scalloped eave drip tiles (Ref 09 & 14, F4 & F12)
//   - Maritime Playground open white-net Whale Climber, interior climbing platforms, curved blue tail,
//     3-petal splash, bent brushed-stainless cylindrical slide, silver picket fence & signs (Ref 04, F2)
//   - Vertical "觀光舢舨 / Sightseeing Sampan" totem signpost with arrow arm, oval plaque & sampan finial (Ref 07, F10)
//   - Continuous 5-bay sweeping white curved tensile-sail canopy along east curved seawall (Ref 12, F15)
//   - Aberdeen Sampan Co. red vertical-bar entry gate, arched red wire cage & sagging orange chain (Ref 05, F5)
//   - Ap Lei Chau Pier catenary mooring chains, stainless folding gate, dense roof pergola & pier benches (Ref 01, F13 & F14)
window.buildAberdeenCloseArchitecture = k => {
  const {
    T, WATER_Y, QUAY_Y, archGroup, pierGroup, nightGroup,
    m, v, box, cylinder, beam, mesh, quad, board, cyl,
  } = k;
  const boatGlz = m.boatGlass ?? m.glass;

  // =========================================================================
  // 1) WHOLESALE FISH MARKET — FMO 3-STOREY FACADE, VERTICAL FMO & LIVE-FISH TRUCKS (Ref 08, F0 & F10!)
  // =========================================================================
  // North facade of 3-storey apricot FMO Admin Block (z = -23.82 facing Aberdeen Praya Road!)
  for (const fy of [QUAY_Y + 4.4, QUAY_Y + 8.3]) {
    for (const wx of [-121.6, -116.5, -111.4]) {
      // Deeply recessed window reveal + dark framed 3-pane green-tinted window + flanking AC window boxes!
      box(pierGroup, m.ironDark, wx, fy, -23.76, 3.05, 1.85, 0.22);
      box(pierGroup, boatGlz, wx, fy, -23.82, 2.85, 1.65, 0.08);
      for (const mx of [-0.92, 0.92]) {
        box(pierGroup, m.galvSteel ?? m.steel, wx + mx, fy, -23.86, 0.06, 1.68, 0.06);
      }
      // Projecting window-box AC units seen flanking every window in Ref 08!
      box(pierGroup, m.concreteWarm, wx - 1.78, fy + 0.35, -24.06, 0.62, 0.48, 0.56);
      box(pierGroup, m.ironDark, wx - 1.78, fy + 0.35, -24.35, 0.46, 0.34, 0.04);
      box(pierGroup, m.concreteWarm, wx + 1.78, fy + 0.35, -24.06, 0.62, 0.48, 0.56);
    }
  }
  // East flank windows of 3-storey FMO block (visible from Ref 08 left!)
  for (const fy of [QUAY_Y + 4.4, QUAY_Y + 8.3]) {
    for (const wz of [-21.4, -17.4]) {
      box(pierGroup, boatGlz, -108.28, fy, wz, 0.10, 1.55, 2.1);
      box(pierGroup, m.concreteWarm, -108.05, fy + 0.35, wz - 1.32, 0.52, 0.46, 0.58);
    }
  }
  // Rooftop flagpole & small crimson flag atop FMO penthouse (Ref 08!)
  cylinder(pierGroup, m.galvSteel ?? m.steel, -111.2, QUAY_Y + 15.6, -18.2, 0.045, 5.2);
  box(pierGroup, m.pontoonRed, -111.9, QUAY_Y + 17.6, -18.2, 1.35, 0.85, 0.05);
  // Verbatim right-to-left "香港仔魚類批發市場" on north apricot facade between 2nd & 3rd floor windows (Ref 08!)
  board(pierGroup, m.signFishMarket, -116.5, QUAY_Y + 6.35, -23.86, 9.6, 1.15, Math.PI, false);
  // Verbatim vertical "FMO" on stepped west/right FMO tower (Ref 08!)
  board(pierGroup, m.signFMO, -131.6, QUAY_Y + 6.4, -22.86, 1.25, 3.8, Math.PI, false);

  // Detailed HK Live-Fish Seafood Delivery Lorries parked in FMO service yard (Ref 08 — NO plain boxes!)
  const trucks = [
    [-129.0, -27.2,  Math.PI * 0.5, m.hullBlue,  m.truckCageBlue],
    [-121.0, -27.4,  Math.PI * 0.5, m.hullBlue,  m.truckCageBlue],
    [-113.0, -27.2,  Math.PI * 0.5, m.hullBlue,  m.truckCageBrown],
    [-104.5, -27.6, -Math.PI * 0.5, m.hullWhite, m.ironDark],
  ];
  for (const [tx, tz, rot, cabMat, bodyMat] of trucks) {
    const dir = rot > 0 ? 1 : -1;
    // Cargo live-fish tank cage / refrigerated box with tank grille texture
    box(pierGroup, bodyMat, tx - dir * 0.85, QUAY_Y + 1.62, tz, 4.95, 2.08, 2.28);
    box(pierGroup, m.galvSteel ?? m.steel, tx - dir * 0.85, QUAY_Y + 2.68, tz, 5.02, 0.08, 2.34); // roof rack rim
    // Detailed truck cab with sloped nose, dark windshield, side windows, headlights & front bumper
    box(pierGroup, cabMat, tx + dir * 2.55, QUAY_Y + 1.48, tz, 1.75, 1.82, 2.16);
    box(pierGroup, boatGlz, tx + dir * 3.44, QUAY_Y + 1.82, tz, 0.08, 0.72, 1.92); // windshield
    box(pierGroup, boatGlz, tx + dir * 2.75, QUAY_Y + 1.82, tz - 1.10, 0.92, 0.66, 0.06);
    box(pierGroup, boatGlz, tx + dir * 2.75, QUAY_Y + 1.82, tz + 1.10, 0.92, 0.66, 0.06);
    box(pierGroup, m.ironDark, tx + dir * 3.46, QUAY_Y + 1.05, tz, 0.12, 0.34, 2.02); // grille/bumper
    box(pierGroup, m.warmLamp, tx + dir * 3.48, QUAY_Y + 1.12, tz - 0.76, 0.06, 0.18, 0.30);
    box(pierGroup, m.warmLamp, tx + dir * 3.48, QUAY_Y + 1.12, tz + 0.76, 0.06, 0.18, 0.30);
    // Steel chassis rail + 4 realistic rubber wheels with silver wheel rims
    box(pierGroup, m.ironDark, tx + dir * 0.6, QUAY_Y + 0.56, tz, 6.2, 0.28, 1.82);
    for (const wx of [tx - dir * 2.2, tx + dir * 2.4]) {
      for (const wz of [tz - 1.04, tz + 1.04]) {
        cylinder(pierGroup, m.tireRubber, wx, QUAY_Y + 0.46, wz, 0.44, 0.28, [Math.PI / 2, 0, 0]);
        cylinder(pierGroup, m.galvSteel ?? m.steel, wx, QUAY_Y + 0.46, wz + (wz > tz ? 0.03 : -0.03), 0.22, 0.24, [Math.PI / 2, 0, 0]);
      }
    }
  }

  // =========================================================================
  // 2) LARGE 3-BAY DENSE-WOOD-SLAT ARCHED BOAT PAVILION ON BOARDWALK LEFT (Ref 03 left, F3!)
  // =========================================================================
  {
    const bx = -9.8, bz = -9.5, rot = 0.14;
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(bx + lx * cos + lz * sin, QUAY_Y + 0.06 + ly, bz - lx * sin + lz * cos);
    // Long flared cedar wooden boat hull base (10.6 m long with gracefully upturned prow & stern!)
    const hullSegs = [
      [-5.3, 0.28, 0.44, 1.04], [-4.2, 0.85, 0.10, 0.82], [-2.5, 1.14, 0.04, 0.66],
      [ 0.0, 1.18, 0.04, 0.62], [ 2.5, 1.14, 0.04, 0.66], [ 4.2, 0.85, 0.10, 0.82], [ 5.3, 0.28, 0.44, 1.04],
    ];
    for (let i = 0; i < hullSegs.length - 1; i++) {
      const [x0, w0, y0, t0] = hullSegs[i], [x1, w1, y1, t1] = hullSegs[i + 1];
      for (const s of [-1, 1]) {
        const a0 = pt(x0, y0, s * w0 * 0.72), a1 = pt(x1, y1, s * w1 * 0.72);
        const b0 = pt(x0, t0, s * w0),        b1 = pt(x1, t1, s * w1);
        quad(archGroup, m.timberWarm, s > 0 ? [a0, a1, b1, b0] : [a1, a0, b0, b1], 0.35);
      }
    }
    // Longitudinal wooden interior benches + plinth sleepers
    for (const sz of [-0.74, 0.74]) {
      const bp = pt(0, 0.46, sz);
      box(archGroup, m.timberWarm, bp.x, bp.y, bp.z, 7.6, 0.08, 0.42, rot);
    }
    for (const px of [-3.4, 0.0, 3.4]) {
      const sp = pt(px, 0.06, 0);
      box(archGroup, m.ironDark, sp.x, sp.y, sp.z, 0.22, 0.12, 1.45, rot);
    }
    // Iconic silver-grey curved prow guardrails rising at boat bow (Ref 03 left!)
    for (const s of [-1, 1]) {
      beam(archGroup, m.galvSteel ?? m.steel, pt(3.2, 0.76, s * 1.02), pt(4.6, 1.18, s * 0.64), 0.036, 0.036, cyl);
      beam(archGroup, m.galvSteel ?? m.steel, pt(4.6, 1.18, s * 0.64), pt(5.32, 1.42, s * 0.20), 0.036, 0.036, cyl);
      beam(archGroup, m.galvSteel ?? m.steel, pt(5.32, 1.02, s * 0.24), pt(5.32, 1.42, s * 0.20), 0.032, 0.032, cyl);
      beam(archGroup, m.galvSteel ?? m.steel, pt(3.6, 0.64, s * 0.96), pt(3.6, 0.92, s * 0.92), 0.032, 0.032, cyl);
    }
    // 4 silver-grey steel portal arches defining the 3 bays (Ref 03 left!)
    const bayXs = [-3.9, -1.3, 1.3, 3.9];
    const archPts = [];
    for (let j = 0; j <= 14; j++) {
      const ang = -0.10 + (Math.PI + 0.20) * j / 14;
      archPts.push([-Math.cos(ang) * 1.24, 0.78 + Math.sin(ang) * 2.02]);
    }
    for (const ax of bayXs) {
      for (let j = 0; j < archPts.length - 1; j++) {
        beam(archGroup, m.galvSteel ?? m.steel,
          pt(ax, archPts[j][1], archPts[j][0]), pt(ax, archPts[j + 1][1], archPts[j + 1][0]), 0.055, 0.055, cyl);
      }
      for (const s of [-1, 1]) {
        beam(archGroup, m.galvSteel ?? m.steel, pt(ax, 0.0, s * 1.22), pt(ax, 0.78, s * 1.22), 0.050, 0.050, cyl);
      }
    }
    // VERY DENSE horizontal cedar slats wrapping solidly over all 3 arched bays (24 close-spaced wide timber slats!)
    for (let j = 1; j <= 22; j++) {
      const ang = 0.14 + (Math.PI - 0.28) * (j - 1) / 21;
      const lz = -Math.cos(ang) * 1.30;
      const ly = 0.78 + Math.sin(ang) * 2.08;
      beam(archGroup, m.timberWarm, pt(-4.25, ly, lz), pt(4.25, ly, lz), 0.11, 0.042);
    }
    // Subtle dark shaded inner ceiling membrane under the slats so roof casts solid shade (Ref 03!)
    for (let j = 2; j < archPts.length - 3; j++) {
      const [z0, y0] = archPts[j], [z1, y1] = archPts[j + 1];
      quad(archGroup, m.timberDark, [pt(-4.1, y0, z0), pt(4.1, y0, z0), pt(4.1, y1, z1), pt(-4.1, y1, z1)], 0.35);
    }
  }

  // =========================================================================
  // 3) VIEWING DECK RESTROOM SIGNAGE & ACCESSIBLE RAMP WITH STAINLESS RAILS (Ref 03, F6!)
  // =========================================================================
  if (m.restroomIcons) {
    board(archGroup, m.restroomIcons, 3.2, QUAY_Y + 1.95, -27.51, 1.35, 0.68, 0, false);
  }
  // Concrete accessible ramp ascending gently along colonnade frontage + brushed stainless handrails (Ref 03!)
  quad(archGroup, m.concreteWhite, [
    v(-6.2, QUAY_Y + 0.06, -24.4), v(1.4, QUAY_Y + 0.62, -24.4),
    v(1.4, QUAY_Y + 0.62, -26.0), v(-6.2, QUAY_Y + 0.06, -26.0),
  ], 0.3);
  quad(archGroup, m.concreteWarm, [
    v(-6.2, QUAY_Y + 0.06, -24.4), v(1.4, QUAY_Y + 0.06, -24.4),
    v(1.4, QUAY_Y + 0.62, -24.4), v(-6.2, QUAY_Y + 0.06, -24.4),
  ], 0.3);
  for (const rz of [-24.45, -25.95]) {
    beam(archGroup, m.steel, v(-6.2, QUAY_Y + 0.96, rz), v(1.4, QUAY_Y + 1.52, rz), 0.036, 0.036, cyl);
    beam(archGroup, m.steel, v(-6.2, QUAY_Y + 0.54, rz), v(1.4, QUAY_Y + 1.10, rz), 0.024, 0.024, cyl);
    for (let i = 0; i <= 4; i++) {
      const t = i / 4;
      const rx = -6.2 + 7.6 * t, ry = QUAY_Y + 0.06 + 0.56 * t;
      cylinder(archGroup, m.steel, rx, ry + 0.46, rz, 0.024, 0.92);
    }
  }

  // =========================================================================
  // 4) CHESS PAVILION ALL 4 INDEPENDENT MURALS & SCALLOPED EAVE DRIP TILES (Ref 09 & 14, F4 & F12!)
  // =========================================================================
  const cpCx = 31.3, cpCz = -17.8, cpW = 10.0, cpD = 8.9, cpBase = QUAY_Y + 0.08, wallT = 0.42;
  // Gable walls (±X): West (-X) has Left(-Z)=chessGableL (15-piece 楚河), Right(+Z)=chessGableR (4 giant 車車馬砲)!
  for (const sx of [-1, 1]) {
    const faceX = cpCx + sx * (cpW * 0.5 + 0.015);
    const rotY = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
    const matNegZ = sx < 0 ? m.chessGableL : m.chessGableR;
    const matPosZ = sx < 0 ? m.chessGableR : m.chessGableL;
    board(archGroup, matNegZ, faceX, cpBase + 1.88, cpCz - 2.95, 2.38, 3.62, rotY, false);
    board(archGroup, matPosZ, faceX, cpBase + 1.88, cpCz + 2.95, 2.38, 3.62, rotY, false);
  }
  // Side walls (±Z): South (+Z) has Left(-X)=chessSideL (砲象車馬 + cutout), Right(+X)=chessSideR (漢界 + cutout)!
  for (const sz of [-1, 1]) {
    const faceZ = cpCz + sz * (cpD * 0.5 + 0.015);
    const rotY = sz > 0 ? 0 : Math.PI;
    const matNegX = sz > 0 ? m.chessSideL : m.chessSideR;
    const matPosX = sz > 0 ? m.chessSideR : m.chessSideL;
    board(archGroup, matNegX, cpCx - 3.3, cpBase + 1.88, faceZ, 2.94, 3.64, rotY, false);
    board(archGroup, matPosX, cpCx + 3.3, cpBase + 1.88, faceZ, 2.94, 3.64, rotY, false);
  }
  // Scalloped Cantonese ceramic barrel-tile drip eaves along south & north roof edges (Ref 14!)
  for (const sz of [-1, 1]) {
    const ez = cpCz + sz * (cpD * 0.5 + 0.52);
    for (let x = cpCx - 5.1; x <= cpCx + 5.1; x += 0.34) {
      cylinder(archGroup, m.darkTile, x, cpBase + 3.60, ez, 0.095, 0.14, [Math.PI / 2, 0, 0]);
    }
  }

  // =========================================================================
  // 5) MARITIME PLAYGROUND: OPEN-NET WHALE CLIMBER, CURVED STAINLESS TUBE SLIDE, FENCE & SIGNS (Ref 04, F2!)
  // =========================================================================
  {
    const whX = 68.5, whZ = -15.2, R = 2.08, cy = QUAY_Y + 2.08;
    // Open white steel wire safety netting sphere (alphaTest — NO fake glass reflection!)
    const netGeo = new T.SphereGeometry(R - 0.04, 18, 12);
    const netMesh = mesh(archGroup, netGeo, m.whaleNet, false);
    netMesh.position.set(whX, cy, whZ);
    // Blue tubular steel meridian & latitude whale skeleton ribs (Ref 04!)
    const hoopGeo = new T.TorusGeometry(R, 0.068, 6, 22);
    for (let i = 0; i < 6; i++) {
      const h = mesh(archGroup, hoopGeo, m.whaleBlue);
      h.position.set(whX, cy, whZ);
      h.rotation.y = (i * Math.PI) / 6;
    }
    for (const lat of [-0.52, 0.0, 0.50]) {
      const rLat = Math.cos(lat) * R;
      const ring = new T.TorusGeometry(rLat, 0.058, 6, 20);
      const hm = mesh(archGroup, ring, m.whaleBlue);
      hm.position.set(whX, cy + Math.sin(lat) * R, whZ);
      hm.rotation.x = Math.PI / 2;
    }
    // 3 tiered interior perforated grey/blue climbing decks + central climbing pole visible through open white net!
    for (const [dy, dr] of [[-1.05, 1.65], [-0.15, 1.85], [0.80, 1.48]]) {
      cylinder(archGroup, m.galvSteel ?? m.steel, whX, cy + dy, whZ, dr, 0.08);
    }
    cylinder(archGroup, m.whaleBlue, whX, cy, whZ, 0.08, 3.6);
    for (let ry = -1.5; ry <= 1.2; ry += 0.42) {
      box(archGroup, m.galvSteel ?? m.steel, whX, cy + ry, whZ, 0.52, 0.04, 0.06);
    }
    // Sleek sculpted curved blue upturned whale tail fin on east (+X) side + belly flippers (Ref 04!)
    const tailPts = [
      v(whX + 1.55, QUAY_Y + 0.55, whZ),
      v(whX + 2.25, QUAY_Y + 0.88, whZ - 0.08),
      v(whX + 2.68, QUAY_Y + 1.55, whZ - 0.14),
      v(whX + 2.86, QUAY_Y + 2.28, whZ - 0.18),
    ];
    for (let i = 0; i < tailPts.length - 1; i++) {
      const r0 = 0.54 - i * 0.11;
      beam(archGroup, m.whaleBlue, tailPts[i], tailPts[i + 1], r0, r0 * 0.42, cyl);
    }
    // Twin curved tail flukes splaying cleanly at top
    beam(archGroup, m.whaleBlue, tailPts[3], v(whX + 3.22, QUAY_Y + 2.62, whZ - 0.55), 0.22, 0.12, cyl);
    beam(archGroup, m.whaleBlue, tailPts[3], v(whX + 2.52, QUAY_Y + 2.58, whZ + 0.25), 0.22, 0.12, cyl);
    // Low blue pectoral flipper cushions flanking base
    box(archGroup, m.whaleBlue, whX - 1.55, QUAY_Y + 0.16, whZ + 1.42, 1.35, 0.24, 0.72, 0.42);
    // 3-petal curved white water-splash fountain arching cleanly from blowhole atop whale (Ref 04!)
    for (const [dx, dz, h] of [[-0.42, -0.10, 0.58], [0.05, 0.12, 0.74], [0.46, -0.06, 0.54]]) {
      const mid = v(whX + dx * 0.45, cy + R + h * 0.72, whZ + dz * 0.45);
      const tip = v(whX + dx, cy + R + h * 0.52, whZ + dz);
      beam(archGroup, m.stuccoWhite, v(whX, cy + R, whZ), mid, 0.14, 0.14, cyl);
      beam(archGroup, m.stuccoWhite, mid, tip, 0.18, 0.14, cyl);
    }
    // BENT BRUSHED-STAINLESS STEEL CYLINDRICAL SLIDE transitioning to open curved exit trough (Ref 04, F2 & F13!)
    const slidePts = [
      v(whX - 0.65, QUAY_Y + 2.22, whZ + 1.52),
      v(whX - 0.92, QUAY_Y + 2.02, whZ + 2.15),
      v(whX - 0.98, QUAY_Y + 1.48, whZ + 2.62),
      v(whX - 0.52, QUAY_Y + 0.96, whZ + 2.95),
      v(whX + 0.25, QUAY_Y + 0.66, whZ + 3.22),
      v(whX + 1.15, QUAY_Y + 0.56, whZ + 3.45),
    ];
    // Circular stainless portal collar + 4 round enclosed tunnel segments with smooth spherical bend elbows!
    const elbowGeo = new T.SphereGeometry(0.46, 10, 8);
    for (let i = 0; i < 4; i++) {
      beam(archGroup, m.steel, slidePts[i], slidePts[i + 1], 0.46, 0.46, cyl);
      if (i > 0) {
        const el = mesh(archGroup, elbowGeo, m.steel);
        el.position.copy(slidePts[i]);
      }
    }
    // Open curved stainless steel exit chute (trough floor + twin raised side lips!)
    beam(archGroup, m.steel, slidePts[4], slidePts[5], 0.76, 0.10);
    beam(archGroup, m.steel, slidePts[4].clone().add(v(0, 0.20, -0.34)), slidePts[5].clone().add(v(0, 0.20, -0.34)), 0.06, 0.32);
    beam(archGroup, m.steel, slidePts[4].clone().add(v(0, 0.20,  0.34)), slidePts[5].clone().add(v(0, 0.20,  0.34)), 0.06, 0.32);
    // Twin vertical brushed-stainless slide support stanchions (Ref 04!)
    cylinder(archGroup, m.galvSteel ?? m.steel, whX - 0.52, QUAY_Y + 0.48, whZ + 2.95, 0.048, 0.96);
    cylinder(archGroup, m.galvSteel ?? m.steel, whX + 0.85, QUAY_Y + 0.30, whZ + 3.38, 0.048, 0.60);

    // Blue "請勿攀爬 / DO NOT CLIMB" plaque + graphic safety pictogram frame beside slide (Ref 04!)
    for (const sx of [-0.36, 0.36]) {
      cylinder(archGroup, m.galvSteel ?? m.steel, whX - 0.42 + sx, QUAY_Y + 0.76, whZ + 3.55, 0.032, 1.52);
    }
    board(archGroup, m.signWhaleWarn, whX - 0.42, QUAY_Y + 1.38, whZ + 3.55, 0.78, 0.44, 0, true);
    board(archGroup, m.signPlayRules, whX - 0.42, QUAY_Y + 0.80, whZ + 3.55, 0.58, 0.58, 0, true);

    // Brushed SILVER-GREY aluminum vertical picket playground perimeter fence (Ref 04 — NO black bars!)
    const picketMat = m.galvSteel ?? m.steel;
    for (let px = 65.8; px <= 73.6; px += 0.30) {
      box(archGroup, picketMat, px, QUAY_Y + 0.46, -9.45, 0.11, 0.84, 0.045);
    }
    box(archGroup, picketMat, 69.7, QUAY_Y + 0.22, -9.45, 8.0, 0.05, 0.07);
    box(archGroup, picketMat, 69.7, QUAY_Y + 0.74, -9.45, 8.0, 0.05, 0.07);
    for (const cx of [65.7, 69.7, 73.7]) {
      box(archGroup, picketMat, cx, QUAY_Y + 0.48, -9.45, 0.12, 0.92, 0.12);
    }
    // Two wooden-slat park benches behind basket swing (Ref 04!)
    for (const bx of [75.8, 79.0]) {
      box(archGroup, m.timberWarm, bx, QUAY_Y + 0.46, -19.8, 2.1, 0.08, 0.54);
      box(archGroup, m.timberWarm, bx, QUAY_Y + 0.84, -20.04, 2.1, 0.40, 0.07);
      box(archGroup, m.ironDark, bx - 0.82, QUAY_Y + 0.36, -19.8, 0.08, 0.68, 0.50);
      box(archGroup, m.ironDark, bx + 0.82, QUAY_Y + 0.36, -19.8, 0.08, 0.68, 0.50);
    }
  }

  // =========================================================================
  // 6) VERTICAL "觀光舢舨 / Sightseeing Sampan" TOTEM POST WITH ARROW ARM & SAMPAN FINIAL (Ref 07, F10!)
  // =========================================================================
  {
    const sx = 46.65, sz = -1.30;
    // Vertical dark-brown timber totem post with vertical "觀光舢舨" text visible from BOTH steps (+X) & promenade (±Z)!
    box(pierGroup, m.timberDark, sx, QUAY_Y + 1.38, sz, 0.22, 2.76, 0.22);
    board(pierGroup, m.signSampanPost, sx, QUAY_Y + 1.24, sz + 0.122, 0.20, 1.35, 0, false);
    board(pierGroup, m.signSampanPost, sx, QUAY_Y + 1.24, sz - 0.122, 0.20, 1.35, Math.PI, false);
    board(pierGroup, m.signSampanPost, sx + 0.122, QUAY_Y + 1.24, sz, 0.20, 1.35, Math.PI / 2, false);
    // Horizontal pointed arrow arm reading "Sightseeing Sampan" angled neatly toward landing steps (Ref 07!)
    box(pierGroup, m.timberDark, sx + 0.02, QUAY_Y + 2.38, sz + 0.42, 0.07, 0.28, 1.18);
    board(pierGroup, m.signSampanArm, sx + 0.068, QUAY_Y + 2.38, sz + 0.42, 1.12, 0.25, Math.PI / 2, false);
    board(pierGroup, m.signSampanArm, sx - 0.028, QUAY_Y + 2.38, sz + 0.42, 1.12, 0.25, -Math.PI / 2, false);
    // Hanging oval teal harbour plaque beneath arrow arm
    board(pierGroup, m.signSampanOval, sx + 0.02, QUAY_Y + 1.88, sz + 0.48, 0.48, 0.62, Math.PI / 2, true);
    // Miniature sculpted wooden sampan silhouette finial perched atop arrow arm (Ref 07 upper right!)
    box(pierGroup, m.timberDark, sx + 0.02, QUAY_Y + 2.58, sz + 0.48, 0.14, 0.11, 0.58);
    box(pierGroup, m.canopyTeal, sx + 0.02, QUAY_Y + 2.72, sz + 0.48, 0.12, 0.14, 0.36);
  }

  // =========================================================================
  // 7) CONTINUOUS 5-BAY CURVED WHITE TENSILE-SAIL CANOPY ALONG EAST CURVED SEAWALL (Ref 12, F15!)
  // =========================================================================
  {
    const bays = [
      [118.2, 0.4], [122.4, 3.5], [126.6, 6.6], [130.8, 9.8], [135.0, 13.0], [139.2, 16.2],
    ];
    const ang = -0.64, cos = Math.cos(ang), sin = Math.sin(ang);
    const loc = (cx, cz, lx, ly, lz) => v(cx + lx * cos + lz * sin, QUAY_Y + ly, cz - lx * sin + lz * cos);
    // Slender twin-angled pale silver V-frame steel masts at every bay node (Ref 12!)
    for (let i = 0; i < bays.length; i++) {
      const [bx, bz] = bays[i];
      const base = loc(bx, bz, 0, 0.0, -2.6);
      const topRear = loc(bx, bz, 0, 3.85, -3.2);
      const topFront = loc(bx, bz, 0, 4.45, 0.85);
      const midNode = loc(bx, bz, 0, 2.85, -2.2);
      beam(archGroup, m.galvSteel ?? m.steel, base, topRear, 0.075, 0.075, cyl);
      beam(archGroup, m.galvSteel ?? m.steel, base, midNode, 0.075, 0.075, cyl);
      beam(archGroup, m.galvSteel ?? m.steel, midNode, topFront, 0.065, 0.065, cyl);
      beam(archGroup, m.galvSteel ?? m.steel, topRear, topFront, 0.055, 0.055, cyl);
      // Warm night uplight tucked under every curved sail mast (Ref 12 night glow!)
      cylinder(nightGroup, m.warmLamp, midNode.x, midNode.y + 0.45, midNode.z, 0.34, 0.22);
    }
    // Continuous multi-subdivided doubly-curved white hyperbolic-paraboloid tensile sail fabric across all 5 bays!
    for (let i = 0; i < bays.length - 1; i++) {
      const [x0, z0] = bays[i], [x1, z1] = bays[i + 1];
      const nu = 6, nv = 4;
      const grid = [];
      for (let iu = 0; iu <= nu; iu++) {
        const u = iu / nu;
        const cx = x0 + (x1 - x0) * u, cz = z0 + (z1 - z0) * u;
        const archDip = Math.sin(u * Math.PI);
        const row = [];
        for (let iv = 0; iv <= nv; iv++) {
          const w = iv / nv;
          // Gently scalloped front & rear catenary edges + graceful hyperbolic saddle dip!
          const lz = -3.2 + w * 4.05 - Math.sin(u * Math.PI) * (w === 1 ? 0.48 : (w === 0 ? -0.35 : 0.12));
          const ly = 3.85 + w * 0.62 - archDip * (0.48 - 0.18 * Math.abs(w - 0.5));
          row.push(loc(cx, cz, 0, ly, lz));
        }
        grid.push(row);
      }
      for (let iu = 0; iu < nu; iu++) {
        for (let iv = 0; iv < nv; iv++) {
          quad(archGroup, m.canopyGlow, [
            grid[iu][iv], grid[iu + 1][iv], grid[iu + 1][iv + 1], grid[iu][iv + 1],
          ], 0.3);
        }
      }
    }
  }

  // =========================================================================
  // 8) PONTOON ENTRANCE GATES, WIRE CAGE, CATENARY CHAINS & SHADED WAITING BENCHES (Ref 01, 05, 16!)
  // =========================================================================
  // 8a) Aberdeen Sampan Co. Pier #1 (x=-92.2): Red vertical-bar entry gate, arched red wire-mesh cage & sagging orange chain!
  {
    const p1X = -92.2, p1Y = WATER_Y + 0.88;
    // Red vertical-bar security gate standing slightly ajar on left of open entry corridor (Ref 05!)
    for (let gx = -0.96; gx <= 0.08; gx += 0.14) {
      cylinder(pierGroup, m.pontoonRed, p1X + gx, p1Y + 1.22, 8.72, 0.015, 2.12);
    }
    box(pierGroup, m.pontoonRed, p1X - 0.44, p1Y + 2.26, 8.72, 1.12, 0.05, 0.05);
    box(pierGroup, m.pontoonRed, p1X - 0.44, p1Y + 1.20, 8.72, 1.12, 0.05, 0.05);
    // Silver security box mounted on red gate (Ref 05!)
    box(pierGroup, m.galvSteel ?? m.steel, p1X - 0.24, p1Y + 1.48, 8.65, 0.22, 0.34, 0.14);
    // Arched red wire-mesh cage framing both sides & top of entry portal (Ref 05!)
    const cagePts = [[-1.08, 0.65], [-1.05, 1.75], [-0.62, 2.48], [0.0, 2.74], [0.62, 2.48], [1.05, 1.75], [1.08, 0.65]];
    for (let i = 0; i < cagePts.length - 1; i++) {
      const [x0, y0] = cagePts[i], [x1, y1] = cagePts[i + 1];
      quad(pierGroup, m.redWireMesh, [
        v(p1X + x0, p1Y + y0, 7.6), v(p1X + x1, p1Y + y1, 7.6),
        v(p1X + x1, p1Y + y1, 9.2), v(p1X + x0, p1Y + y0, 9.2),
      ], 0.6);
      beam(pierGroup, m.pontoonRed, v(p1X + x0, p1Y + y0, 7.6), v(p1X + x1, p1Y + y1, 7.6), 0.03, 0.03);
    }
    // Natural 6-segment catenary SAGGING orange plastic barrier chain across gangway entrance (Ref 05!)
    const chPts = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      const cx = p1X - 0.98 + 1.96 * t;
      const cy = QUAY_Y + 0.72 - Math.sin(t * Math.PI) * 0.38;
      chPts.push(v(cx, cy, 1.65));
    }
    for (let i = 0; i < chPts.length - 1; i++) {
      beam(pierGroup, m.lifebuoyOrange, chPts[i], chPts[i + 1], 0.044, 0.044, cyl);
    }
    // Interior shaded benches & ceiling fluorescent tube inside open Sampan Co. corridor
    for (const sx of [-1.02, 1.02]) {
      box(pierGroup, m.timberDark, p1X + sx, p1Y + 0.52, 13.8, 0.42, 0.08, 4.6);
    }
    box(pierGroup, m.pierTube, p1X, p1Y + 2.58, 13.4, 0.22, 0.08, 3.8);
  }

  // 8b) Ap Lei Chau Ferry Pier #2 (x=-81.4): Multi-bay tubular roof frame, folding stainless gate, catenary chains & benches (Ref 01!)
  {
    const p2X = -81.4, p2Y = WATER_Y + 0.92, p2TopY = WATER_Y + 6.50;
    for (const sx of [-2.22, -0.74, 0.74, 2.22]) {
      for (const sz of [9.6, 12.4, 15.4, 18.4]) {
        if (Math.abs(sx) > 1.5 || sz > 12.0) {
          beam(pierGroup, m.galvSteel ?? m.steel, v(p2X + sx, WATER_Y + 3.85, sz), v(p2X + sx, p2TopY, sz), 0.036, 0.036, cyl);
        }
      }
      beam(pierGroup, m.galvSteel ?? m.steel, v(p2X + sx, p2TopY, 9.5), v(p2X + sx, p2TopY, 18.5), 0.032, 0.032, cyl);
    }
    for (let sz = 9.6; sz <= 18.5; sz += 1.25) {
      beam(pierGroup, m.galvSteel ?? m.steel, v(p2X - 2.24, p2TopY, sz), v(p2X + 2.24, p2TopY, sz), 0.026, 0.026, cyl);
    }
    // Gleaming brushed-stainless folding security gate framing right entrance of pontoon (Ref 01!)
    for (let gx = 0.72; gx <= 2.12; gx += 0.20) {
      cylinder(pierGroup, m.steel, p2X + gx, p2Y + 1.25, 8.92, 0.018, 2.15);
    }
    box(pierGroup, m.steel, p2X + 1.42, p2Y + 2.30, 8.92, 1.48, 0.04, 0.04);
    box(pierGroup, m.steel, p2X + 1.42, p2Y + 1.25, 8.92, 1.48, 0.04, 0.04);
    // Heavy galvanized catenary mooring chains draping underneath & beside gangway (Ref 01!)
    for (const side of [-1, 1]) {
      const pts = [];
      for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const cx = p2X + side * (1.15 + 1.28 * t);
        const cz = 1.6 + 7.4 * t;
        const cy = QUAY_Y - 0.25 + (WATER_Y + 0.92 - (QUAY_Y - 0.25)) * t - Math.sin(t * Math.PI) * 0.58;
        pts.push(v(cx, cy, cz));
      }
      for (let i = 0; i < pts.length - 1; i++) {
        beam(pierGroup, m.galvSteel ?? m.steel, pts[i], pts[i + 1], 0.048, 0.048, cyl);
      }
    }
    // Shaded waiting benches & ceiling fluorescent lamp housing inside Ap Lei Chau pontoon (Ref 01, F14!)
    box(pierGroup, m.timberDark, p2X - 1.55, p2Y + 0.52, 14.0, 0.48, 0.08, 6.2);
    box(pierGroup, m.pierTube, p2X - 0.35, p2Y + 2.68, 12.2, 0.22, 0.08, 4.4);
  }

  // 8c) Tsui Wah Ferry Pontoon #4 (x=113.4): Shaded interior waiting benches & ceiling fluorescent light strips (Ref 16, F14!)
  {
    const twX = 113.4, twY = WATER_Y + 0.96;
    for (const sx of [-0.72, 0.92]) {
      box(pierGroup, m.timberDark, twX + sx, twY + 0.50, 18.8, 0.44, 0.08, 8.6);
      for (const sz of [15.0, 18.8, 22.6]) {
        box(pierGroup, m.ironDark, twX + sx, twY + 0.26, sz, 0.38, 0.44, 0.08);
      }
    }
    for (const pz of [12.0, 16.4, 20.8, 25.0]) {
      box(pierGroup, m.pierTube, twX, twY + 2.76, pz, 0.28, 0.08, 2.2);
    }
  }
};
