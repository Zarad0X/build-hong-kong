/* King Yin Lei (景賢里) close-tier botanical garden, monumental Norfolk Island Pine & 45 Stubbs Road context (Round 2).
 * Loaded ONLY in mapExterior & viewer (ZERO distant "map" leakage).
 * Uses official shared props:
 *   - HK_PROPS.garden   (columnar 26.5 m Norfolk Island Pine, lush south woodland, perimeter shade trees,
 *                        grounded understory shrubs/ferns, inner+outer celadon planters, azalea bonsai, red-blossom urns)
 *   - HK_PROPS.roadside (Stubbs Road worn asphalt, double white lane lines, raised left sidewalk + guard rail,
 *                        Hong Kong streetlamps, cast-iron road gully grates & covers)
 * All positions calibrated to 2011–2013 Commons & AMO photographs (01–07, 40–52)
 * while keeping all 6 spatial check corridors & architectural facades 100% unobstructed. */
window.kingYinLeiLandscape = function kingYinLeiLandscape(ctx) {
  const { T, hk, M, anchors, groups, PLAT_Y, POOL_Y, stubbsPts } = ctx;
  const PI = Math.PI;
  const { gTerrain, gPlanting, gHeritagePine, gForecourt, gGatehouse, gEastPool } = groups;

  // -------------------------------------------------------------------------
  // 1. MONUMENTAL COLUMNAR CENTURY-OLD NORFOLK ISLAND PINE (百年南洋杉 · 02.jpg, 42.jpg!)
  //    26.5 m tall (~1.7× main hall height!) in non-scenery gHeritagePine -> terrain stays 0/0!
  //    Two tightly layered coaxial columnar norfolk calls build a dense cylindrical evergreen sentinel.
  // -------------------------------------------------------------------------
  const pineGarden = window.HK_PROPS.garden({ group: gHeritagePine, seed: "king-yin-lei-pine" });
  pineGarden.norfolk(-11.4, PLAT_Y, -19.2, 26.5, {
    age: 0.94, spread: 2.35, bare: 0.08, lean: 0.025, seed: 1937,
  });
  pineGarden.norfolk(-11.35, PLAT_Y + 0.5, -19.15, 25.2, {
    age: 0.92, spread: 2.05, bare: 0.22, lean: 0.028, seed: 1938,
  });
  pineGarden.plant("norfolk_pine");

  // -------------------------------------------------------------------------
  // 2. LUSH SOUTH COURTYARD WOODLAND, PERIMETER HILLSIDE FOREST & GROUNDED UNDERSTORY
  //    Every tree in gPlanting stays strictly below y = 19.5 m -> terrain 0/0!
  // -------------------------------------------------------------------------
  const gdn = window.HK_PROPS.garden({ group: gPlanting, seed: "king-yin-lei-garden" });

  // Lush South Courtyard & Rear Garden broadleaf canopy framing 02.jpg & 41.jpg (keeping BOTH octagonal wing hex windows & probes 100% unobstructed!)
  const rearTrees = [
    // West flank of South Courtyard & screen wall (framed cleanly outside left octagonal wing hex window!)
    [ 13.6, PLAT_Y, -16.8, 7.8, { kind: "big",     spread: 5.8, base: 0.24, seed: 101 }],
    [ 16.4, PLAT_Y, -21.0, 8.6, { kind: "olive",   spread: 6.2, base: 0.25, seed: 102 }],
    [  9.6, PLAT_Y, -24.2, 6.6, { kind: "airy",    spread: 5.2, base: 0.26, stems: 2, seed: 111 }],
    [ 19.8, PLAT_Y, -24.8, 8.4, { kind: "big",     spread: 6.4, base: 0.28, seed: 103 }],
    [ 26.4, PLAT_Y, -19.8, 8.0, { kind: "olive",   spread: 5.8, base: 0.30, seed: 112 }],
    // East of South Screen Wall flanking the monumental Norfolk Island Pine (framed cleanly outside right octagonal wing hex window!)
    [-13.4, PLAT_Y, -16.4, 6.2, { kind: "airy",    spread: 4.8, base: 0.26, stems: 2, seed: 104 }],
    [-10.4, PLAT_Y, -26.0, 7.6, { kind: "big",     spread: 5.8, base: 0.26, seed: 113 }],
    [-14.8, PLAT_Y, -22.8, 6.6, { kind: "olive",   spread: 5.4, base: 0.28, seed: 114 }],
    [-12.2, PLAT_Y, -30.2, 7.8, { kind: "big",     spread: 6.0, base: 0.26, seed: 105 }],
    [ -3.8, PLAT_Y, -29.8, 6.6, { kind: "feather", spread: 5.2, base: 0.28, seed: 115 }],
    [ 11.4, PLAT_Y, -29.6, 7.4, { kind: "olive",   spread: 5.8, base: 0.26, seed: 116 }],
    // Flanking Hexagonal Pavilion & rear Stubbs Rd wall (42.jpg right, DM085_5/6 — clear of x=-20.2 ray!)
    [-26.2, PLAT_Y, -28.8, 7.8, { kind: "feather", spread: 6.0, base: 0.28, seed: 106 }],
    [-34.2, PLAT_Y, -30.2, 7.8, { kind: "big",     spread: 6.0, base: 0.28, seed: 107 }],
    // Lush garden canopy behind Outer Gatehouse (03.jpg — clear of pool & gatehouse driveway Probe 6!)
    [-42.6, PLAT_Y, -31.8, 7.0, { kind: "olive",   spread: 5.4, base: 0.28, seed: 108 }],
    [-37.5, PLAT_Y, -29.8, 6.6, { kind: "airy",    spread: 4.8, base: 0.30, stems: 2, seed: 109 }],
    // Sculpted ornamental garden tree beside East Interior Gateway (07.jpg left of gateway!)
    [-15.6, PLAT_Y,  -6.8, 4.8, { kind: "airy",    spread: 4.2, base: 0.30, stems: 2, seed: 110 }],
  ];
  for (const [x, y, z, h, opt] of rearTrees) gdn.broadleaf(x, y, z, h, opt);

  // Dense Mid-Levels perimeter hillside woodland grounding the retaining walls & softening map base skirt edges!
  const slopeTrees = [
    [ 22.8, 0.35,  24.5, 9.8, { kind: "big",     spread: 7.6, base: 0.30, seed: 201 }],
    [  4.5, 0.35,  37.2, 9.4, { kind: "olive",   spread: 7.2, base: 0.28, seed: 202 }],
    [ -5.8, 0.35,  36.8, 9.8, { kind: "big",     spread: 7.8, base: 0.28, seed: 203 }],
    [-25.5, 0.35,  22.0, 9.6, { kind: "feather", spread: 7.4, base: 0.30, seed: 204 }],
    [-34.8, 0.35,  11.8, 9.2, { kind: "olive",   spread: 7.0, base: 0.28, seed: 205 }],
    [-46.5, 0.35,   1.5, 9.0, { kind: "big",     spread: 6.8, base: 0.28, seed: 211 }],
    [-55.2, 0.35, -14.8, 9.4, { kind: "big",     spread: 7.2, base: 0.30, seed: 206 }],
    [-52.0, 0.35,  -4.5, 8.8, { kind: "olive",   spread: 6.6, base: 0.28, seed: 207 }],
    [ 29.5, 0.35,  14.8, 9.8, { kind: "big",     spread: 7.4, base: 0.30, seed: 208 }],
    [ 46.8, 0.35,  -7.2, 9.6, { kind: "olive",   spread: 7.2, base: 0.28, seed: 209 }],
    [ 38.5, 0.35, -24.5, 9.0, { kind: "feather", spread: 6.8, base: 0.28, seed: 210 }],
    [ 50.4, 0.35, -16.8, 8.6, { kind: "big",     spread: 6.6, base: 0.28, seed: 212 }],
    [-61.5, 0.35, -28.0, 8.4, { kind: "olive",   spread: 6.2, base: 0.28, seed: 213 }],
  ];
  for (const [x, y, z, h, opt] of slopeTrees) gdn.broadleaf(x, y, z, h, opt);

  // Grounded understory shrubs & South courtyard lush flowering borders (base=0.05 prevents any floating leaf flecks at 323°!)
  const shrubSpots = [
    // South courtyard lush layered shrub border screening lower wall flanks (02.jpg & 42.jpg — 100% clear of x=0 & x=5.15 probes!)
    [  9.4, PLAT_Y, -13.6, 2.3, 301], [ 11.8, PLAT_Y, -14.2, 2.6, 311], [  2.3, PLAT_Y, -16.0, 1.7, 312],
    [ -3.4, PLAT_Y, -15.6, 2.0, 313], [ -6.2, PLAT_Y, -14.2, 2.3, 314], [-10.2, PLAT_Y, -16.5, 2.4, 315],
    [  8.8, PLAT_Y, -18.5, 2.2, 316], [ 16.4, PLAT_Y, -28.0, 2.6, 302], [ -2.8, PLAT_Y, -31.8, 2.2, 303],
    [-15.2, PLAT_Y, -31.5, 2.4, 304], [-25.4, PLAT_Y, -23.2, 2.1, 305], [-33.8, PLAT_Y, -25.2, 2.0, 306],
    // Grounded hillside slope shrubs softening retaining wall feet (anchored cleanly at y=0.35 with base=0.05 -> zero floating leaves & y >= 0!)
    [ 20.6, 0.35,   28.6, 2.8, 307], [-21.5, 0.35,   27.5, 3.2, 308],
    [-57.5, 0.35,  -24.5, 3.0, 309], [ 33.5, 0.35,   10.5, 3.0, 310],
    [ 11.5, 0.35,   34.5, 2.6, 317], [-11.5, 0.35,   34.5, 2.6, 318],
    [ 46.2, 0.35,  -18.2, 3.0, 319], [ 41.2, 0.35,  -22.2, 2.8, 320], [ 36.2, 0.35, -25.8, 2.6, 321],
  ];
  for (const [x, y, z, h, s] of shrubSpots) {
    gdn.broadleaf(x, y, z, h, { kind: "shrub", spread: h * 1.18, base: 0.05, seed: s });
  }

  // Groundcover tropical ferns & grass tufts hugging retaining wall feet, tree trunks & south garden beds (100% clear of pool deck!)
  const fernSpots = [
    [-27.8, PLAT_Y, -11.5, 0.78, 403], [-16.8, PLAT_Y, -21.5, 0.74, 404],
    [-23.6, PLAT_Y, -27.2, 0.70, 405], [ 10.5, PLAT_Y, -13.2, 0.76, 406],
    [ 12.2, PLAT_Y, -29.5, 0.80, 407], [ -5.8, PLAT_Y, -14.8, 0.68, 408],
    [-45.0, PLAT_Y, -29.8, 0.76, 409], [ -7.2, PLAT_Y, -18.2, 0.85, 410],
    [  7.2, PLAT_Y, -14.5, 0.75, 411], [  2.4, PLAT_Y, -15.4, 0.65, 412],
    // Groundcover ferns softening tree bases & north/west retaining wall feet in eye-near-r1.jpg!
    [  4.5, 0.35,   36.6, 0.92, 413], [ -5.8, 0.35,   36.2, 0.95, 414],
    [ 16.2, 0.35,   30.8, 0.90, 415], [-15.2, 0.35,   31.8, 0.95, 416],
    [ 22.4, 0.35,   24.0, 0.90, 417], [ 29.0, 0.35,   14.4, 0.92, 418],
    [ 38.6, 0.35,    3.8, 0.95, 419], [-25.0, 0.35,   21.6, 0.92, 420],
    [ 11.2, 0.35,   31.2, 0.86, 421], [ -0.4, 0.35,   34.2, 0.88, 422],
  ];
  for (const [x, y, z, sz, s] of fernSpots) gdn.fern(x, y, z, sz, { fronds: 11, seed: s });

  // Yellow-orange & strappy border flowers lining the East driveway beside curved pool stairs (07.jpg!)
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    const fx = -28.0 - t * 6.8, fz = -6.8 - t * 8.4;
    gdn.clump(fx, PLAT_Y + 0.02, fz, i % 3 === 0 ? "grass" : "orange", 0.58, { count: 4, seed: 500 + i });
  }
  // Lush flowering bougainvillea & garden perennial clumps along South courtyard foreground & walkway (02.jpg, 42.jpg!)
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    gdn.clump(7.2 + t * 6.4, PLAT_Y + 0.02, -12.8 - t * 3.8, i % 2 ? "orange" : "grass", 0.64, {
      count: 4, tint: i % 2 ? [0.85, 0.28, 0.62] : [0.75, 0.90, 0.65], seed: 520 + i,
    });
  }
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    gdn.clump(-3.5 - t * 8.5, PLAT_Y + 0.02, -13.5 - t * 4.2, i % 2 ? "white" : "grass", 0.58, { count: 4, seed: 540 + i });
  }
  gdn.plant("hillside_garden");

  // -------------------------------------------------------------------------
  // 3. INNER + OUTER CELADON PLANTER RINGS (MIXED GREEN/PURPLE), FRONT-STEP AZALEAS & RED-BLOSSOM URNS (01/48/07!)
  // -------------------------------------------------------------------------
  const potGdn = window.HK_PROPS.garden({ group: gForecourt, seed: "king-yin-lei-pots" });
  const rPot = hk.rng(193704);
  const V = (x, y, z) => new T.Vector3(x, y, z);

  function dressClippedMound(cx, cy, cz, rx, ry, count, mode = "green") {
    for (let i = 0; i < count; i++) {
      const y = 1 - (i + 0.5) / count * 1.38;
      if (y < -0.32) continue;
      const rr = Math.sqrt(Math.max(0.01, 1 - y * y));
      const a = i * 2.399963 + rPot() * 0.45;
      const rad = 0.82 + 0.26 * rPot();
      const nx = Math.cos(a) * rr, ny = y, nz = Math.sin(a) * rr;
      const p = V(cx + nx * rx * rad, cy + ny * ry * rad, cz + nz * rx * rad);
      const n = V(nx, ny + 0.25, nz).normalize();
      const shade = (mode === "purple" ? 0.34 : mode === "lush" ? 0.86 : 0.70) + 0.34 * Math.max(0, ny);
      const warm = mode === "purple" ? 0.0 : (mode === "lush" ? 0.68 : 0.22);
      potGdn.clip(p, n, rx * (0.48 + 0.26 * rPot()), shade, rPot, warm);
    }
  }

  // Front garden inner + outer celadon pots & terracotta step bonsai pots (varied sizes, lush emerald & deep plum-purple!)
  for (let i = 0; i < anchors.pottedShrubs.length; i++) {
    const ps = anchors.pottedShrubs[i];
    const ph = ps.r < 0.38 ? 0.42 : 0.54;
    const varR = 0.90 + 0.22 * rPot();
    const mode = ps.bloom ? "lush" : (i % 3 === 1 ? "purple" : i % 3 === 0 ? "lush" : "green");
    dressClippedMound(ps.pos.x, ps.pos.y + ph + 0.22 * varR, ps.pos.z, ps.r * 0.98 * varR, ps.r * 0.78 * varR, 26, mode);
    // Vivid magenta-crimson azalea blossoms on front-step terracotta bonsai pots (48.jpg!)
    if (ps.bloom) {
      potGdn.clump(ps.pos.x, ps.pos.y + ph + 0.16, ps.pos.z, "orange", 0.38, {
        count: 4, tint: [1.05, 0.24, 0.42], seed: 720 + i, wide: 1.25,
      });
    }
  }
  // Vivid red blossoms & rich foliage crowning EVERY carved Blender stone urn along semicircle & pool stairs (01.jpg, 07.jpg!)
  for (let i = 0; i < anchors.gardenUrns.length; i++) {
    const u = anchors.gardenUrns[i];
    const sc = u.scale ?? 1.0;
    const top = u.pos.clone().add(V(0, 0.68 * sc, 0));
    dressClippedMound(top.x, top.y + 0.05 * sc, top.z, 0.28 * sc, 0.20 * sc, 14, "lush");
    potGdn.clump(top.x, top.y + 0.02 * sc, top.z, "orange", 0.44 * sc, {
      count: 4, tint: [1.10, 0.22, 0.24], seed: 600 + i, wide: 1.30,
    });
  }
  potGdn.plant("potted_shrubs");

  // -------------------------------------------------------------------------
  // 4. 45 STUBBS ROAD ROADSIDE SIDEWALK, FURNITURE & MARKINGS (03/40/42/DM085_3/6)
  // -------------------------------------------------------------------------
  const rd = window.HK_PROPS.roadside({ hk, group: gTerrain, seed: "king-yin-lei-stubbs" });

  // Keep crisp Stubbs Road lane markings & gully grates inside the solid central segments (i=1..6) so feathered road ends dissolve cleanly!
  for (let i = 1; i < stubbsPts.length - 2; i++) {
    const ax = stubbsPts[i][0], az = stubbsPts[i][1];
    const bx = stubbsPts[i + 1][0], bz = stubbsPts[i + 1][1];
    const ang = Math.atan2(bx - ax, bz - az) + PI / 2;
    const ox = Math.sin(ang), oz = Math.cos(ang);
    const rise = i >= 5 ? (i - 4) * 0.52 : 0;
    const roadY = PLAT_Y + rise * 0.5 + 0.165;
    for (const off of [-0.14, 0.14]) {
      const p1 = [ax + ox * (4.2 + off), az + oz * (4.2 + off)];
      const p2 = [bx + ox * (4.2 + off), bz + oz * (4.2 + off)];
      rd.line([p1, p2], { y: roadY, color: "white", width: 0.11 });
    }
    const k1 = [ax + ox * 1.75, az + oz * 1.75];
    const k2 = [bx + ox * 1.75, bz + oz * 1.75];
    rd.line([k1, k2], { y: roadY, color: "yellow", width: 0.10 });
    const mx = (ax + bx) * 0.5 + ox * 1.55, mz = (az + bz) * 0.5 + oz * 1.55;
    rd.grate(mx, mz, { y: roadY, turn: ang });
    if (i % 2 === 1) {
      rd.cover((ax + bx) * 0.5 + ox * 2.8, (az + bz) * 0.5 + oz * 2.8, { y: roadY, size: 0.65, turn: ang });
    }
  }

  // Raised concrete pedestrian sidewalk, dark weathered kerb wall & galvanized pedestrian railing on LEFT of Outer Gatehouse (03.jpg!)
  if (anchors.gatehouseFrame) {
    const fG = anchors.gatehouseFrame;
    const rStart = fG.pt(-3.15, PLAT_Y, 0.95);
    const rEnd   = fG.pt(-3.15, PLAT_Y, 8.35);
    const midK = rStart.clone().lerp(rEnd, 0.5);
    const kLen = rStart.distanceTo(rEnd);
    // Dark weathered stepped concrete kerb wall separating sunken gatehouse asphalt from raised Stubbs Rd sidewalk (03.jpg left!)
    const kBox = new T.Mesh(new T.BoxGeometry(0.46, 0.96, kLen), M.concrete);
    kBox.position.set(midK.x, PLAT_Y + 0.46, midK.z);
    kBox.rotation.y = fG.angle;
    gGatehouse.add(kBox);
    // Wide concrete pedestrian footpath slab (2.2 m wide) behind the tubular guard railing (03.jpg left!)
    const kPad = new T.Mesh(new T.BoxGeometry(2.20, 0.16, kLen + 0.4), M.graniteStep);
    const padOff = fG.pt(-4.25, PLAT_Y + 0.88, 4.65);
    kPad.position.copy(padOff);
    kPad.rotation.y = fG.angle;
    gGatehouse.add(kPad);
    // Concrete road drainage gutter along left edge of gatehouse entry ramp
    const gutterL = new T.Mesh(new T.BoxGeometry(0.28, 0.10, kLen), M.graniteStep);
    gutterL.position.copy(fG.pt(-2.82, PLAT_Y + 0.05, 4.65));
    gutterL.rotation.y = fG.angle;
    gGatehouse.add(gutterL);
    // Hong Kong tubular galvanized pedestrian guard railing along sidewalk kerb (03.jpg left!)
    rd.rail([[rStart.x, rStart.z], [rEnd.x, rEnd.z]], { y: PLAT_Y + 0.94, height: 1.04, panel: 1.85 });
    const lampPos = fG.pt(-4.55, PLAT_Y + 0.94, 2.85);
    rd.lamp(lampPos.x, lampPos.z, fG.angle - PI / 2, { y: PLAT_Y + 0.94, height: 7.8, reach: 1.6 });
    const covP = fG.pt(1.55, PLAT_Y + 0.05, 5.20);
    rd.cover(covP.x, covP.z, { y: PLAT_Y + 0.05, size: 0.62, turn: fG.angle });
  }

  // Hong Kong streetlamps along Stubbs Road South footpath
  const stubbsLamps = [
    [-36.5, -35.2, PLAT_Y + 0.24, PI],
    [ -8.0, -35.2, PLAT_Y + 0.24, PI],
    [ 22.8, -28.0, PLAT_Y + 0.80, PI * 0.84],
  ];
  for (const [lx, lz, ly, hdg] of stubbsLamps) {
    rd.lamp(lx, lz, hdg, { y: ly, height: 8.2, reach: 1.7 });
  }

  rd.finish("stubbs_roadside");
};
