// Close-exterior & viewer-only fine street, marine, seafood terrace & courtyard details.
// Loaded ONLY in "mapExterior" and single-model viewer (never in distant "map").
window.buildCheungChauCloseDetails = k => {
  const {
    QUAY_Y, WATER_Y, pierGroup, shopGroup, courtGroup, seawallGroup, boatGroup, nightGroup,
    m, v, box, tube, beam, frame, addLamp, mix,
  } = k;

  // =========================================================================
  // 1. PARKED ISLAND BICYCLES WITH WIRE BASKETS ALONG SAN HING PRAYA ST SEAWALL
  // (Verified in praya_2026.jpg, praya_2019.jpg, praya_shelter_1.jpg)
  // =========================================================================
  const bikeSpots = [
    [-26, -28.8, 0.15], [-29, -29.0, 0.05], [-33, -29.2, -0.10], [-38, -29.4, 0.22],
    [-46, -29.6, 0.08], [-51, -29.5, -0.15], [-56, -29.4, 0.12], [-63, -29.3, -0.05],
    [-70, -29.2, 0.18], [-82, -28.9, -0.08], [-90, -28.7, 0.14], [-99, -28.5, -0.12],
    [-114, -27.8, 0.20], [-126, -27.1, 0.12], [-145, -24.8, 0.28], [-164, -20.5, 0.36],
    [-186, -12.0, 0.45], [-238, 25.0, 0.70], [-264, 48.0, 0.70], [26, -30.2, -0.10],
    [32, -29.8, 0.08], [40, -29.4, -0.12],
  ];
  bikeSpots.forEach(([bx, bz, ang], idx) => {
    const bf = frame(seawallGroup, bx, QUAY_Y, bz, ang);
    const col = m.bikeColors[idx % m.bikeColors.length];
    // Twin wheels (thin dark rubber cylinders rotated sideways)
    bf.tube(m.fenderDark, -0.52, 0.34, 0, 0.33, 0.06, [Math.PI / 2, 0, 0]);
    bf.tube(m.fenderDark, 0.52, 0.34, 0, 0.33, 0.06, [Math.PI / 2, 0, 0]);
    // Diamond bicycle frame, handlebars & front basket
    bf.beam(col, [-0.52, 0.34, 0], [0.05, 0.72, 0], 0.045, 0.045);
    bf.beam(col, [0.52, 0.34, 0], [0.42, 0.92, 0], 0.045, 0.045);
    bf.beam(col, [0.05, 0.72, 0], [0.45, 0.78, 0], 0.045, 0.045);
    bf.box(m.steel, 0.42, 0.96, 0, 0.06, 0.04, 0.52); // handlebars
    bf.box(m.darkSteel, 0.62, 0.80, 0, 0.26, 0.24, 0.32); // classic Cheung Chau front wire basket
    bf.box(m.fenderDark, -0.05, 0.82, 0, 0.24, 0.07, 0.14); // saddle
  });

  // =========================================================================
  // 2. OUTDOOR SEAFOOD TERRACES (ROUND CHECKERED TABLES, CHAIRS & BEACH UMBRELLAS)
  // Verified in pak_she_praya.jpg, praya_2026.jpg, praya_2019.jpg!
  // =========================================================================
  const TERRACE_CLUSTERS = [
    [-34, -40.8, 0.03], [-48, -40.2, 0.03], [-68, -39.6, 0.03], [-86, -39.2, 0.03],
    [-114, -37.8, 0.10], [-138, -35.2, 0.14], [-174, -26.5, 0.38], [-196, -17.5, 0.40],
    [-248, 20.5, 0.70], [-270, 39.0, 0.70], [-294, 59.5, 0.70], [-318, 79.5, 0.70],
    [34, -40.5, -0.04], [52, -40.0, -0.04],
  ];
  const umbColors = [m.awningRed, m.awningBlue, m.awningYellow, m.awningGreen];
  TERRACE_CLUSTERS.forEach(([tx, tz, ang], ci) => {
    const tf = frame(shopGroup, tx, QUAY_Y, tz, ang);
    for (let j = -1; j <= 1; j++) {
      const lx = j * 2.4;
      // Round seafood table draped in Cheung Chau turquoise gingham tablecloth (pak_she_praya.jpg)
      tf.tube(m.tableGingham, lx, 0.68, 0, 0.66, 0.26);
      tf.tube(m.steel, lx, 0.34, 0, 0.045, 0.68);
      // 4 red/blue stacked-style plastic stools around table
      for (const a of [0.4, 2.0, 3.6, 5.2]) {
        tf.box(ci % 2 === 0 ? m.rampOrange : m.awningBlue, lx + Math.cos(a) * 0.86, 0.24, Math.sin(a) * 0.86, 0.34, 0.46, 0.34);
      }
      // Large colorful beach / market shade umbrella over central table (praya_2026.jpg)
      if (j === 0) {
        tf.tube(m.steel, lx, 1.35, 0, 0.035, 2.7);
        tf.tube(umbColors[ci % umbColors.length], lx, 2.55, 0, 1.45, 0.28);
      }
    }
  });

  // =========================================================================
  // 3. FERRY PIER BOLLARDS, MOORING HAWSERS, LIFEBUOYS & STREET LAMPS
  // =========================================================================
  for (const sx of [-1, 1]) {
    for (const bz of [-18, -8, 2, 19, 26]) {
      tube(pierGroup, m.darkSteel, sx * 13.25, QUAY_Y + 0.36, bz, 0.20, 0.56);
      tube(pierGroup, m.darkSteel, sx * 13.25, QUAY_Y + 0.64, bz, 0.28, 0.12);
    }
    // Diagonal mooring ropes connecting Sun Ferry bows/sterns to pier bollards
    beam(pierGroup, m.granite, v(sx * 13.25, QUAY_Y + 0.42, 26.0), v(sx * 16.0, 2.55, 22.5), 0.06, 0.06);
    beam(pierGroup, m.granite, v(sx * 13.25, QUAY_Y + 0.42, 2.0), v(sx * 15.6, 2.55, -1.5), 0.06, 0.06);
    // Red-and-white marine lifebuoy rings mounted on pier columns (pier_2026.jpg)
    for (const lz of [-10.2, 21.8]) {
      tube(pierGroup, m.rampOrange, sx * 13.42, QUAY_Y + 2.05, lz, 0.36, 0.12, [0, 0, Math.PI / 2]);
    }
  }

  // Waterfront promenade street lamps along Praya Street & Pak She Praya Road (with visible glowing night globes!)
  const LAMPS = [
    [54, -29.5], [24, -30.5], [-26, -29.8], [-64, -29.5], [-104, -28.8],
    [-146, -25.5], [-186, -13.5], [-238, 24.0], [-282, 62.0], [-330, 100.0],
  ];
  for (const [lx, lz] of LAMPS) {
    tube(seawallGroup, m.darkSteel, lx, QUAY_Y + 2.4, lz, 0.065, 4.8);
    box(seawallGroup, m.darkSteel, lx, QUAY_Y + 4.85, lz - 0.35, 0.16, 0.14, 0.85);
    tube(nightGroup, m.lampWarm, lx, QUAY_Y + 4.66, lz - 0.68, 0.24, 0.34);
    addLamp(lx, QUAY_Y + 4.4, lz - 0.8, "#ffcf76", 28, 22);
  }
  // Warm glowing lanterns beneath outdoor seafood terrace umbrellas at night
  for (const [tx, tz] of TERRACE_CLUSTERS) {
    tube(nightGroup, m.lampWarm, tx, QUAY_Y + 2.25, tz, 0.18, 0.28);
  }

  // =========================================================================
  // 4. PAK TAI TEMPLE PLAYGROUND PORTABLE BASKETBALL HOOP STANCHIONS (aerial_temple.jpg & yuk_hui_court.jpg!)
  // Positioned along the NW/SE baselines facing inward across the twin courts with clean back-to-back central clearance!
  // =========================================================================
  const bf = frame(courtGroup, -407.8, QUAY_Y + 0.08, 16.9, 0.340);
  for (const [hx, hz, dirX, baseW] of [
    [-13.1, 0, 1, 1.05], [-1.22, 0, -1, 0.92], [1.22, 0, 1, 0.92], [13.1, 0, -1, 1.05],
  ]) {
    const bx = hx - dirX * 0.62;
    // Wheeled dark-steel base counterweights & diagonal A-frame arm facing inward across court (0.28m gap between center bases!)
    bf.box(m.darkSteel, bx, 0.46, hz, baseW, 0.88, 1.15);
    bf.beam(m.darkSteel, [bx, 0.70, hz], [hx + dirX * 0.42, 3.25, hz], 0.16, 0.16);
    bf.beam(m.darkSteel, [bx + dirX * 0.28, 0.46, hz - 0.48], [hx + dirX * 0.15, 2.75, hz], 0.09, 0.09);
    bf.beam(m.darkSteel, [bx + dirX * 0.28, 0.46, hz + 0.48], [hx + dirX * 0.15, 2.75, hz], 0.09, 0.09);
    // White-framed backboard & orange hoop rim
    bf.box(m.ferryWhite, hx + dirX * 0.56, 3.38, hz, 0.08, 1.08, 1.82);
    bf.box(m.rampOrange, hx + dirX * 0.82, 3.05, hz, 0.48, 0.06, 0.48);
  }
  // White tubular playground perimeter railings separating courts from footpath (yuk_hui_court.jpg right edge)
  for (let px = -14.5; px <= 14.5; px += 2.4) {
    bf.tube(m.ferryWhite, px, 0.52, 10.6, 0.035, 1.04);
  }
  bf.box(m.ferryWhite, 0, 1.02, 10.6, 29.2, 0.06, 0.06);
  bf.box(m.ferryWhite, 0, 0.52, 10.6, 29.2, 0.04, 0.04);

  // =========================================================================
  // 5. FLOATING FOAM PONTOON BUOYS & OUTBOARD MOTORS IN TYPHOON SHELTER (typhoon_shelter.jpg)
  // =========================================================================
  for (const [bx, bz] of [[-46, -13], [-74, -13], [-106, -12], [-148, -4], [-184, 12], [-248, 56]]) {
    box(boatGroup, m.ferryWhite, bx, WATER_Y + 0.12, bz, 1.45, 0.28, 1.45, 0.3);
    box(boatGroup, m.trawlerWood, bx, WATER_Y + 0.28, bz, 1.22, 0.08, 1.22, 0.3);
  }
};
