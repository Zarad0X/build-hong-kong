/* Close-tier Fung Tak Road & Chi Lin Drive streetscape for Chi Lin Nunnery (志蓮淨苑), Round 2,
 * powered by HK_PROPS.roadside. Strictly terminates north of Z = 79.90 m so Nan Lian Garden's
 * Ping Qiao footbridge (Z = 80.11..80.61 m) meets the forecourt with zero overlap.
 * Refs: 61.jpg, 62.jpg, 57.jpg (Fung Tak Road & Flat Bridge stair), 40.jpg, 41.jpg (Chi Lin Drive),
 *       02.jpg, 03.jpg (West Gate exterior stairs), 51.jpg & 66.jpg (Forecourt bronze lotus bollards & pillar lanterns). */
window.buildChiLinCloseStreet = function buildChiLinCloseStreet(k) {
  const { T, arch, ground, hk, m, PI, box, col, mesh, inst, smallCyl, Y_FORE } = k;

  const r = window.HK_PROPS.roadside({ hk, group: ground, seed: "chi-lin" });

  // Surface materials from HK_PROPS.roadside (metric world-space worn asphalt with aggregate & wheel tracks + HK brick footpath)
  const asphaltSouth = r.asphalt({ along: "x", tone: 0.98, lane: 3.4 });
  const asphaltEast = r.asphalt({ along: "z", tone: 0.92, lane: 3.2 });
  const hkBricks = r.bricks({ from: [0.165, 0.114, 0.098], to: [0.122, 0.090, 0.080], size: [0.21, 0.105] });
  const hkBricksTurn = r.bricks({ from: [0.160, 0.112, 0.096], to: [0.120, 0.088, 0.078], size: [0.21, 0.105], turn: true });

  const layPlane = (mat, x, y, z, w, d) => {
    const g = new T.PlaneGeometry(w, d).rotateX(-PI * 0.5);
    const o = mesh(ground, mat, g, false);
    o.position.set(x, y, z);
    o.receiveShadow = true;
    return o;
  };

  // =========================================================================
  // 1. FUNG TAK ROAD SOUTH FRONTAGE (Z = 74.8 .. 79.90 m, Y = 0.0..0.14 m)
  // Continuous red-brick footpath, granite kerb, worn asphalt & galvanised HK guard rails
  // with single authentic opening at the Ping Qiao west-flank granite staircase (61.jpg, 62.jpg, 57.jpg!)
  // =========================================================================
  for (const s of [-1, 1]) {
    layPlane(hkBricks, s * 29.8, 0.14, 76.25, 33.6, 2.9);
    box(ground, m.graniteLight, s * 29.8, 0.08, 77.78, 33.6, 0.16, 0.24);
    layPlane(asphaltSouth, s * 29.8, 0.02, 78.88, 33.6, 2.0);
    r.line([[s * 13.4, 78.18], [s * 46.2, 78.18]], { y: 0.025, color: "yellow", width: 0.11 });

    // Street lamps, drainage grates & utility covers along Fung Tak Road (61.jpg, 62.jpg)
    r.lamp(s * 16.2, 77.45, 0, { y: 0.14, height: 8.8, reach: 1.65 });
    r.lamp(s * 36.8, 77.45, 0, { y: 0.14, height: 8.8, reach: 1.65 });
    r.grate(s * 18.0, 78.05, { y: 0.02, turn: 0 });
    r.grate(s * 34.5, 78.05, { y: 0.02, turn: 0 });
    r.cover(s * 28.4, 76.25, { y: 0.14, size: 0.68, turn: 0 });
    r.cover(s * 15.2, 76.10, { y: 0.14, size: 0.56, turn: 0 });
  }
  // East Fung Tak Road: unbroken pedestrian guard rail; West Fung Tak Road: opens cleanly at Ping Qiao west stair (X=-18.8..-13.6)
  r.rail([[13.5, 77.56], [45.6, 77.56]], { y: 0.14, height: 1.06 });
  r.rail([[-45.6, 77.56], [-19.0, 77.56]], { y: 0.14, height: 1.06 });
  r.tactile(-17.4, 77.22, { y: 0.14, count: 7, turn: 0, size: 0.40 });
  r.bin(27.2, 76.95, 0, { y: 0.14, color: 0x3f4b3e });
  r.bin(-27.2, 76.95, 0, { y: 0.14, color: 0x3f4b3e });

  // =========================================================================
  // 2. CHI LIN DRIVE EAST FRONTAGE (X = +38.0 .. +47.0 m, Z = -80 .. +74.8 m, 40.jpg, 41.jpg, Finding #19!)
  // 100% unobstructed brick sidewalk, granite kerb, pedestrian guard rail & textured asphalt road from south to north!
  // =========================================================================
  layPlane(hkBricksTurn, 39.75, 0.14, -2.6, 3.5, 154.8);
  box(ground, m.graniteLight, 41.62, 0.08, -2.6, 0.24, 0.16, 154.8);
  layPlane(asphaltEast, 44.35, 0.02, -2.6, 5.2, 154.8);
  r.line([[42.02, -78.0], [42.02, 74.0]], { y: 0.025, color: "yellow", width: 0.10 });
  r.line([[45.95, -78.0], [45.95, 74.0]], { y: 0.025, color: "white", width: 0.10, dash: 2.2, gap: 3.8 });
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
  // 3. WEST SIDE WALKWAY & HILLSIDE GARDEN APPROACH (X = -46.8 .. -35.2 m, 02.jpg, 03.jpg)
  // =========================================================================
  layPlane(hkBricksTurn, -42.2, 0.14, -2.6, 8.8, 154.8);
  box(ground, m.graniteLight, -37.7, 0.08, -2.6, 0.24, 0.16, 154.8);
  for (const lz of [-54, -22, 12, 56]) {
    r.lamp(-45.2, lz, -PI * 0.5, { y: 0.14, height: 8.2, reach: 1.4 });
    r.cover(-42.5, lz + 3.0, { y: 0.14, size: 0.65, turn: 0 });
  }
  // West & East Gate Tang dark-espresso timber garden post lanterns flanking exterior stairs (02.jpg, 03.jpg!)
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
