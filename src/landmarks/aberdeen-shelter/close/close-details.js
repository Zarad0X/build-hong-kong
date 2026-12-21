// Close-only street, harbour & night lighting details for Aberdeen Typhoon Shelter.
// Loaded ONLY in mapExterior and single-model viewer (never downloaded for distant map).
window.buildAberdeenCloseDetails = k => {
  const {
    T, WATER_Y, QUAY_Y, archGroup, pierGroup, seawallGroup, boatGroup, nightGroup,
    m, v, box, cylinder, beam, tire, inst, cone,
    trawlers, sampans, kaitos, houseboats, yachts,
  } = k;

  // =========================================================================
  // 1) HERITAGE DOUBLE-HEADED PROMENADE LAMP POSTS (Ref 09 & Ref 07)
  // =========================================================================
  const lampSpots = [
    [-95, -2.2], [-77, -2.2], [-60, -2.2], [-44, -2.2], [-28, -2.2], [-14, -2.2],
    [0, -2.2], [14, -2.2], [28, -2.2], [42, -2.2], [62, -2.2], [78, -2.2],
    [94, -2.2], [107, -2.2], [120, 2.2], [131, 10.4],
    // Inner plaza & chess pavilion lamps
    [-16, -15.5], [16, -15.5], [24.5, -13.5], [38.5, -13.5], [64, -8.5], [84, -8.5],
  ];
  const poolGeo = new T.PlaneGeometry(5.6, 5.6);
  poolGeo.rotateX(-Math.PI / 2);
  for (const [lx, lz] of lampSpots) {
    // Fluted dark heritage pole + twin curved lantern brackets (Ref 09)
    cylinder(seawallGroup, m.ironDark, lx, QUAY_Y + 0.45, lz, 0.12, 0.90);
    cylinder(seawallGroup, m.ironDark, lx, QUAY_Y + 2.25, lz, 0.065, 3.6);
    box(seawallGroup, m.ironDark, lx, QUAY_Y + 4.10, lz, 0.96, 0.07, 0.07);
    for (const dx of [-0.44, 0.44]) {
      cylinder(seawallGroup, m.warmLamp, lx + dx, QUAY_Y + 3.88, lz, 0.13, 0.34);
      inst(seawallGroup, cone, m.ironDark, v(lx + dx, QUAY_Y + 4.14, lz), v(0.18, 0.22, 0.18));
      // Warm night glow orb (only visible in night view)
      cylinder(nightGroup, m.warmLamp, lx + dx, QUAY_Y + 3.88, lz, 0.24, 0.44);
    }
    // Soft translucent warm amber radial light pool on granite pavement (no harsh solid discs!)
    inst(nightGroup, poolGeo, m.lampPool, v(lx, QUAY_Y + 0.12, lz), v(1, 1, 1));
  }

  // =========================================================================
  // 2) PROMENADE BENCHES, BOLLARDS, SHIP'S ANCHOR & CHESS PAVILION INTERIOR
  // =========================================================================
  const benchXs = [-66, -50, -34, 42, 66, 98];
  for (const bx of benchXs) {
    box(archGroup, m.timberWarm, bx, QUAY_Y + 0.46, -4.6, 2.1, 0.08, 0.56);
    box(archGroup, m.timberWarm, bx, QUAY_Y + 0.84, -4.84, 2.1, 0.42, 0.07);
    box(archGroup, m.ironDark, bx - 0.85, QUAY_Y + 0.35, -4.6, 0.08, 0.70, 0.52);
    box(archGroup, m.ironDark, bx + 0.85, QUAY_Y + 0.35, -4.6, 0.08, 0.70, 0.52);
  }
  // Heavy cast-iron seawall mooring bollards along entire waterfront
  for (const bx of [-125, -112, -100, -86, -68, -48, -28, -8, 12, 32, 64, 84, 102]) {
    cylinder(seawallGroup, m.ironDark, bx, QUAY_Y + 0.32, -0.78, 0.17, 0.64);
    cylinder(seawallGroup, m.ironDark, bx, QUAY_Y + 0.62, -0.78, 0.22, 0.12);
  }

  // Giant Cast-Iron Ship's Anchor Monument under banyan tree beside Chess Pavilion (Ref 14!)
  const anX = 39.2, anZ = -12.6;
  cylinder(archGroup, m.graniteEdge, anX, QUAY_Y + 0.32, anZ, 1.55, 0.64);
  cylinder(archGroup, m.shrub, anX, QUAY_Y + 0.72, anZ, 1.25, 0.35);
  box(archGroup, m.ironDark, anX, QUAY_Y + 1.65, anZ, 0.16, 1.95, 0.16); // anchor shank
  box(archGroup, m.ironDark, anX, QUAY_Y + 2.35, anZ, 1.15, 0.14, 0.14); // anchor stock
  beam(archGroup, m.ironDark, v(anX, QUAY_Y + 0.75, anZ), v(anX - 0.82, QUAY_Y + 1.38, anZ), 0.16, 0.14);
  beam(archGroup, m.ironDark, v(anX, QUAY_Y + 0.75, anZ), v(anX + 0.82, QUAY_Y + 1.38, anZ), 0.16, 0.14);

  // Chinese Chess Pavilion interior: 4 granite Xiangqi chess tables & 16 stone stools (Ref 08!)
  const cpCx = 31.3, cpCz = -17.8, cpBase = QUAY_Y + 0.12;
  for (const [tx, tz] of [[-2.5, -2.0], [2.5, -2.0], [-2.5, 2.0], [2.5, 2.0]]) {
    cylinder(archGroup, m.graniteEdge, cpCx + tx, cpBase + 0.38, cpCz + tz, 0.18, 0.76);
    box(archGroup, m.stuccoWhite, cpCx + tx, cpBase + 0.78, cpCz + tz, 1.05, 0.10, 1.05);
    for (const [sx, sz] of [[-0.82, 0], [0.82, 0], [0, -0.82], [0, 0.82]]) {
      cylinder(archGroup, m.graniteEdge, cpCx + tx + sx, cpBase + 0.24, cpCz + tz + sz, 0.20, 0.48);
    }
  }
  // Warm interior ceiling lights inside Chess Pavilion (glow softly through open portals at night!)
  for (const dx of [-2.4, 2.4]) {
    box(nightGroup, m.warmLamp, cpCx + dx, cpBase + 3.62, cpCz, 0.85, 0.12, 0.85);
  }

  // =========================================================================
  // 3) WHOLESALE FISH MARKET SEAFOOD CRATES & PONTOON TIRE FENDERS (Ref 11)
  // =========================================================================
  const crateSpots = [
    [-128, -3.2], [-126.5, -3.6], [-121, -2.8], [-115, -3.5], [-108, -2.6], [-103, -3.1],
    [-94.5, -1.8], [-74.8, -1.9],
  ];
  crateSpots.forEach(([cx, cz], i) => {
    const mat = i % 2 === 0 ? m.crateYellow : m.crateBlue;
    box(pierGroup, mat, cx, QUAY_Y + 0.28, cz, 0.85, 0.52, 0.56, i * 0.25);
    box(pierGroup, i % 2 ? m.crateYellow : m.crateBlue, cx + 0.12, QUAY_Y + 0.78, cz - 0.08, 0.82, 0.48, 0.54, -i * 0.18);
  });

  // Pontoon edge rubber tire fenders (Ref 01, 19, 24)
  for (const [px, zStart, zEnd, hw] of [
    [-92.2, 9.6, 17.2, 2.38],
    [-81.4, 9.6, 18.4, 2.52],
    [-72.8, 11.4, 24.0, 2.68],
    [113.4, 9.6, 26.8, 4.18],
  ]) {
    for (let pz = zStart; pz <= zEnd; pz += 2.4) {
      tire(pierGroup, px - hw, WATER_Y + 0.68, pz, 0.34, Math.PI / 2);
      tire(pierGroup, px + hw, WATER_Y + 0.68, pz, 0.34, Math.PI / 2);
    }
  }

  // =========================================================================
  // 4) CAR-TIRE FENDER NECKLACES, LIFEBUOYS & WATER DRUMS ON ALL VESSELS (Ref 05 & 28!)
  // =========================================================================
  // Sampans: iconic continuous row of black rubber car tires along both gunwales + blue water drum!
  for (const [sx, sz, rot, sc] of sampans) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(sx + (lx * cos + lz * sin) * sc, WATER_Y + ly * sc, sz + (-lx * sin + lz * cos) * sc);
    for (const lz of [-2.4, -1.2, 0.0, 1.2, 2.4]) {
      const pL = pt(-1.32, 0.66, lz), pR = pt(1.32, 0.66, lz);
      tire(boatGroup, pL.x, pL.y, pL.z, 0.26 * sc, rot + Math.PI / 2);
      tire(boatGroup, pR.x, pR.y, pR.z, 0.26 * sc, rot + Math.PI / 2);
    }
    // Iconic bright blue plastic fresh-water drum on sampan foredeck (Ref 05!)
    const dr = pt(0.42, 0.92, 1.95);
    cylinder(boatGroup, m.crateBlue, dr.x, dr.y, dr.z, 0.19 * sc, 0.56 * sc);
  }

  // Kai-to ferries: heavy car-tire necklace + twin orange lifebuoys on bow rail (Ref 28!)
  for (const [kx, kz, rot, sc] of kaitos) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(kx + (lx * cos + lz * sin) * sc, WATER_Y + ly * sc, kz + (-lx * sin + lz * cos) * sc);
    for (const lz of [-2.8, -1.4, 0.0, 1.4, 2.8]) {
      const pL = pt(-1.34, 0.72, lz), pR = pt(1.34, 0.72, lz);
      tire(boatGroup, pL.x, pL.y, pL.z, 0.30 * sc, rot + Math.PI / 2);
      tire(boatGroup, pR.x, pR.y, pR.z, 0.30 * sc, rot + Math.PI / 2);
    }
    for (const lx of [-0.55, 0.55]) {
      const lb = pt(lx, 1.18, 2.95);
      box(boatGroup, m.lifebuoyOrange, lb.x, lb.y, lb.z, 0.42 * sc, 0.42 * sc, 0.14 * sc, rot);
    }
    // Warm golden kai-to cabin interior lights for night view
    const kl = pt(0, 2.15, 0);
    box(nightGroup, m.warmLamp, kl.x, kl.y, kl.z, 1.8 * sc, 0.16, 4.4 * sc, rot);
    const nl = pt(0, 3.98, 0.6);
    cylinder(nightGroup, m.warmLamp, nl.x, nl.y, nl.z, 0.16, 0.24);
  }

  // Trawlers: heavy tires & warm night deck floodlights + masthead navigation lights
  for (const [tx, tz, rot, sc] of trawlers) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(tx + (lx * cos + lz * sin) * sc, WATER_Y + ly * sc, tz + (-lx * sin + lz * cos) * sc);
    for (const lz of [-5.2, -1.8, 1.6, 4.8]) {
      const pL = pt(-2.68, 1.18, lz), pR = pt(2.68, 1.18, lz);
      tire(boatGroup, pL.x, pL.y, pL.z, 0.44 * sc, rot + Math.PI / 2);
      tire(boatGroup, pR.x, pR.y, pR.z, 0.44 * sc, rot + Math.PI / 2);
    }
    // Warm working deck light under gantry & red/green navigation lanterns at night
    const dl = pt(0, 6.55, -7.0);
    cylinder(nightGroup, m.warmLamp, dl.x, dl.y, dl.z, 0.28, 0.28);
    const nr = pt(-1.6, 4.35, 2.4), ng = pt(1.6, 4.35, 2.4);
    cylinder(nightGroup, m.navRed, nr.x, nr.y, nr.z, 0.14, 0.22);
    cylinder(nightGroup, m.navGreen, ng.x, ng.y, ng.z, 0.14, 0.22);
  }

  // =========================================================================
  // 5) RICH NIGHT-MODE HARBOUR REFLECTION LIGHTING (Ref 27 & Ref 30!)
  // =========================================================================
  // Crisp bright white/warm fluorescent strip bays inside Tsui Wah & Ap Lei Chau floating pontoons (Ref 30!)
  for (const pz of [11.5, 16.0, 20.5, 25.0]) {
    box(nightGroup, m.pierTube, 113.4, WATER_Y + 3.62, pz, 5.2, 0.14, 1.4);
  }
  box(nightGroup, m.pierTube, -81.4, WATER_Y + 3.55, 13.8, 3.6, 0.14, 7.6);
  box(nightGroup, m.warmLamp, -92.2, WATER_Y + 3.35, 13.4, 3.2, 0.14, 6.2);
  box(nightGroup, m.warmLamp, -72.8, WATER_Y + 3.55, 13.0, 3.4, 0.14, 3.2);
  // Wholesale Fish Market bright auction canopy strip lights (working early morning / night!)
  for (let fx = -130; fx <= -101; fx += 7.2) {
    box(nightGroup, m.pierTube, fx, QUAY_Y + 5.12, -7.4, 3.2, 0.14, 0.42);
  }
  // Viewing Deck warm under-rail accent strip, sail mast uplights & boat pavilion warm festive lanterns!
  box(nightGroup, m.warmLamp, -1.0, QUAY_Y + 3.62, -17.8, 13.5, 0.22, 0.28);
  for (const [mx, mz] of [[-6.6, -21.8], [-1.0, -19.2], [4.8, -21.4]]) {
    cylinder(nightGroup, m.warmLamp, mx, QUAY_Y + 4.95, mz, 0.48, 0.16);
  }
  for (const [bx, bz] of [[-9.5, -9.2], [3.2, -8.8], [13.8, -11.2]]) {
    box(nightGroup, m.warmLamp, bx, QUAY_Y + 2.38, bz, 3.4, 0.14, 0.42);
    for (const dx of [-1.2, 0, 1.2]) {
      cylinder(nightGroup, m.lanternRed, bx + dx, QUAY_Y + 2.10, bz, 0.14, 0.26);
    }
  }
  // Festive red harbour lanterns hung under Ap Lei Chau Pontoon #2 & Sampan Pontoon #1 eaves
  for (const [px, pz] of [[-92.2, 9.5], [-81.4, 9.0], [-81.4, 18.6]]) {
    for (const dx of [-1.4, 0, 1.4]) {
      cylinder(nightGroup, m.lanternRed, px + dx, WATER_Y + 3.32, pz, 0.15, 0.28);
    }
  }
  // Warm glowing houseboat windows & yacht cabin strips reflecting on dark harbour water
  for (const [hx, hz, rot, len, wid] of houseboats) {
    box(nightGroup, m.warmLamp, hx, WATER_Y + 2.25, hz, wid * 0.88, 0.72, len * 0.62, rot);
  }
  for (const [yx, yz, rot, len] of yachts) {
    box(nightGroup, m.warmLamp, yx, WATER_Y + 1.85, yz, 3.52, 0.42, len * 0.36, rot);
  }
  // Eastern curved promenade tensile-sail warm uplight spots (Ref 27!)
  for (const [sx, sz] of [[122.0, 2.5], [127.8, 6.8], [133.6, 11.2]]) {
    cylinder(nightGroup, m.warmLamp, sx, QUAY_Y + 3.25, sz, 0.38, 0.24);
  }
};
