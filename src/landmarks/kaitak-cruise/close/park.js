// 2.3-hectare Kai Tak Cruise Terminal Park (啟德郵輪碼頭公園, y=18.6m) — Round 2 Photo-Faithful Overhaul!
// Exact NW -> SE Zone Sequence verified against 02.jpg (2020-12), 06.jpg, 08.jpg, 09.jpg, 10.jpg, 11.jpg,
// 12.jpg, 28.jpg, 33.jpg, 34.jpg, and 35.jpg:
//   1. NW Tapered Viewing Lawn + twin NW corner louvered MEP equipment enclosures (02.jpg bottom)
//   2. Atrium 1 (-165): Sunken 7m open atrium well, gunmetal glass guards, stairs/escalators, glass lift shaft & service pavilion
//   3. Mid Water Garden Court (-146..-40): Dark reflecting pool + X-crossing bridges flanked by twin flush skylights (02.jpg)
//   4. Atrium 2 (-21): Sunken 7m open atrium well, stairs/escalators, glass lift shaft & arched-roof service pavilion
//   5. WIDE OPEN Central Event Lawn (-2..+106): ZERO blocking skylights! Gentle sloped crescent grass amphitheatre terraces
//      with thin cream stone risers (33.jpg) open to sky on SW, covered gunmetal pergola on opposite NE edge (34.jpg!)
//   6. Atrium 3 (+124): Sunken 7m open atrium well, stairs/escalators, glass lift shaft & arched-roof service pavilion
//   7. Park Plaza & Rain Plaza (+142..+250) + Atrium 4 (+267.5) sunken stairwell well (09.jpg & 10.jpg)
//   8. OPEN SE Flagpole Plaza (+290..+346): Warm beige stone-brick stepped terrace, 2 white flagpoles with PRC/HK flags,
//      clear low sea balustrade looking straight through soaring SE prow arch (08.jpg, 29.jpg, 37.jpg!)
// ALL rooftop geometry & greenery sit inside roof / parkGarden (never in scenery -> terrain 0/0!).
window.buildKaitakCruisePark = function(ctx, helpers) {
  const { T, hk, detail, groups, mats, consts } = ctx;
  const { roof, parkGarden } = groups;
  const {
    darkPodiumMat, darkTrimMat, corniceSilverMat, orangeAccentMat,
    skylightMat, pergolaGlassMat, balustradeGlassMat,
    parkPaveMat, lawnMat, waterPoolMat,
  } = mats;
  const { Z_MID, Y_L2, Y_ROOF, ATRIUM_XS } = consts;
  const { addInst, steelPostMat, stoneCurbMat, timberMat } = helpers;

  const warmParkLampMat = new T.MeshStandardMaterial({
    color: 0xfff4d8,
    emissive: new T.Color(0xffd682),
    emissiveIntensity: 0.95,
    roughness: 0.25,
  });

  // Warm beige granite-brick terrace & steps for Open SE Flagpole Plaza (08.jpg!)
  const beigeStoneTex = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#c8bca4";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(808);
    const cols = 8, rows = 8;
    const sw = w / cols, sh = h / rows;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const d = Math.floor((r() - 0.5) * 18);
        c.fillStyle = `rgb(${198 + d},${186 + d},${162 + d})`;
        c.fillRect(i * sw + 2, j * sh + 2, sw - 4, sh - 4);
      }
    }
    c.strokeStyle = "rgba(92,84,70,0.36)";
    c.lineWidth = 2;
    for (let i = 0; i <= cols; i++) { c.beginPath(); c.moveTo(i * sw, 0); c.lineTo(i * sw, h); c.stroke(); }
    for (let j = 0; j <= rows; j++) { c.beginPath(); c.moveTo(0, j * sh); c.lineTo(w, j * sh); c.stroke(); }
  });
  beigeStoneTex.wrapS = beigeStoneTex.wrapT = T.RepeatWrapping;
  beigeStoneTex.repeat.set(6, 5);
  const beigeStoneMat = new T.MeshStandardMaterial({ color: 0xffffff, map: beigeStoneTex, roughness: 0.76, metalness: 0.04 });

  // Thin cream-white stone riser strips for gentle sloped amphitheatre terraces (33.jpg!)
  const creamStoneMat = new T.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.74, metalness: 0.03 });
  hk.weathered(creamStoneMat, 0.4, 2.2);

  // Recessed brushed stainless-steel linear drainage grates along park walkways (06.jpg, 10.jpg, 33.jpg!)
  const drainGrateTex = hk.canvas(128, 128, (c, w, h) => {
    c.fillStyle = "#3a4046";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) {
      c.fillStyle = "#a2aab2";
      c.fillRect(4, y, w - 8, 3);
    }
    c.strokeStyle = "#7a828a";
    c.lineWidth = 4;
    c.strokeRect(2, 2, w - 4, h - 4);
  });
  drainGrateTex.wrapS = drainGrateTex.wrapT = T.RepeatWrapping;
  drainGrateTex.repeat.set(1, 24);
  const drainGrateMat = new T.MeshStandardMaterial({ color: 0xffffff, map: drainGrateTex, roughness: 0.42, metalness: 0.62 });

  // Helper: build an extruded flat organic polygon in (x, z) resting at yBase with height h
  function makePlanMesh(ptsXZ, yBase, h, mat, parent) {
    const sh = new T.Shape();
    sh.moveTo(ptsXZ[0][0], -ptsXZ[0][1]);
    for (let i = 1; i < ptsXZ.length; i++) sh.lineTo(ptsXZ[i][0], -ptsXZ[i][1]);
    sh.closePath();
    const geo = new T.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const mesh = new T.Mesh(geo, mat);
    mesh.position.y = yBase;
    parent.add(mesh);
    return mesh;
  }

  function lenticularPts(cx, cz, rx, rz, segs = 28, pwr = 0.82) {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const sx = Math.sign(ca) * Math.pow(Math.abs(ca), pwr);
      const sz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.94);
      pts.push([cx + rx * sx, cz + rz * sz]);
    }
    return pts;
  }

  // =========================================================================
  // 1. NW VIEWING LAWN & TWIN NW CORNER MEP LOUVERED ENCLOSURES (x=-228..-192, 02.jpg bottom!)
  //    Front edge starts at x=-228 so open sky shines cleanly under the thick tubular NW entrance arch (05.jpg!)
  // =========================================================================
  const nwLawnPts = [
    [-228.0, Z_MID - 12.2],
    [-197.0, Z_MID - 15.6],
    [-197.0, Z_MID + 15.4],
    [-228.0, Z_MID + 11.8],
  ];
  makePlanMesh(nwLawnPts, Y_ROOF, 0.34, stoneCurbMat, roof);
  const nwLawnInner = [
    [-227.2, Z_MID - 11.5],
    [-197.8, Z_MID - 14.8],
    [-197.8, Z_MID + 14.6],
    [-227.2, Z_MID + 11.1],
  ];
  makePlanMesh(nwLawnInner, Y_ROOF + 0.05, 0.36, lawnMat, parkGarden);

  // Flanking NW corner planted beds + TWIN NW CORNER MEP EQUIPMENT ENCLOSURES (02.jpg bottom-left & bottom-right!)
  makePlanMesh([[-229, Z_MID - 22.8], [-196, Z_MID - 22.8], [-196, Z_MID - 18.0], [-229, Z_MID - 16.5]], Y_ROOF, 0.44, stoneCurbMat, roof);
  makePlanMesh([[-228.4, Z_MID - 22.3], [-196.6, Z_MID - 22.3], [-196.6, Z_MID - 18.5], [-228.4, Z_MID - 17.0]], Y_ROOF + 0.06, 0.46, lawnMat, parkGarden);
  makePlanMesh([[-229, Z_MID + 16.5], [-196, Z_MID + 18.0], [-196, Z_MID + 22.5], [-229, Z_MID + 22.5]], Y_ROOF, 0.44, stoneCurbMat, roof);
  makePlanMesh([[-228.4, Z_MID + 17.0], [-196.6, Z_MID + 18.5], [-196.6, Z_MID + 22.0], [-228.4, Z_MID + 22.0]], Y_ROOF + 0.06, 0.46, lawnMat, parkGarden);

  // Rectangular dark-grey louvered MEP cooling equipment compounds in both NW corners (02.jpg foreground!)
  for (const [mx, mz, mw, md] of [[-216.0, Z_MID - 20.4, 15.0, 6.2], [-217.0, Z_MID + 19.6, 13.0, 5.8], [-152.0, Z_MID - 20.6, 12.0, 5.8]]) {
    const wall = new T.Mesh(new T.BoxGeometry(mw, 3.6, md), darkPodiumMat);
    wall.position.set(mx, Y_ROOF + 1.8, mz);
    const coping = new T.Mesh(new T.BoxGeometry(mw + 0.3, 0.24, md + 0.3), corniceSilverMat);
    coping.position.set(mx, Y_ROOF + 3.66, mz);
    roof.add(wall, coping);
    // Silver chiller equipment units & cylindrical cooling fans visible inside top of enclosure (02.jpg!)
    for (let u = -1; u <= 1; u++) {
      const unit = new T.Mesh(new T.BoxGeometry(mw * 0.24, 1.3, md * 0.56), corniceSilverMat);
      unit.position.set(mx + u * (mw * 0.28), Y_ROOF + 3.15, mz);
      const fan = new T.Mesh(new T.CylinderGeometry(0.85, 0.85, 0.22, 10), darkTrimMat);
      fan.position.set(mx + u * (mw * 0.28), Y_ROOF + 3.84, mz);
      roof.add(unit, fan);
    }
  }

  // =========================================================================
  // 2. COURT A: MID WATER GARDEN, X-CROSSING BRIDGES & TWIN FLUSH SKYLIGHTS (x=-146..-40, 02.jpg!)
  // =========================================================================
  makePlanMesh(lenticularPts(-93.5, Z_MID, 46.5, 14.5, 28), Y_ROOF, 0.32, stoneCurbMat, roof);
  makePlanMesh(lenticularPts(-93.5, Z_MID, 45.6, 13.7, 28), Y_ROOF + 0.05, 0.34, lawnMat, parkGarden);

  // Deep dark reflective Water Garden basin (02.jpg!)
  const wgRim = new T.Mesh(new T.BoxGeometry(44.6, 0.42, 17.8), stoneCurbMat);
  wgRim.position.set(-93.5, Y_ROOF + 0.22, Z_MID);
  const wgPool = new T.Mesh(new T.BoxGeometry(43.2, 0.22, 16.4), waterPoolMat);
  wgPool.position.set(-93.5, Y_ROOF + 0.38, Z_MID);
  roof.add(wgRim, wgPool);

  // Iconic X-crossing diagonal + transverse stone bridges over the dark water pool (02.jpg!)
  const wgBridgeDiag = new T.Mesh(new T.BoxGeometry(42.5, 0.22, 2.8), stoneCurbMat);
  wgBridgeDiag.position.set(-93.5, Y_ROOF + 0.52, Z_MID);
  wgBridgeDiag.rotation.y = 0.40;
  const wgBridgeCross = new T.Mesh(new T.BoxGeometry(2.6, 0.22, 17.6), stoneCurbMat);
  wgBridgeCross.position.set(-93.5, Y_ROOF + 0.52, Z_MID);
  const wgPier = new T.Mesh(new T.BoxGeometry(5.6, 0.26, 5.6), stoneCurbMat);
  wgPier.position.set(-93.5, Y_ROOF + 0.54, Z_MID);
  const wgBenchIsland = new T.Mesh(new T.BoxGeometry(2.4, 0.55, 1.2), darkTrimMat);
  wgBenchIsland.position.set(-93.5, Y_ROOF + 0.85, Z_MID);
  roof.add(wgBridgeDiag, wgBridgeCross, wgPier, wgBenchIsland);

  for (const sgn of [-1, 1]) {
    const rail = new T.Mesh(new T.BoxGeometry(40.5, 0.07, 0.07), corniceSilverMat);
    rail.position.set(-93.5 + sgn * 0.52, Y_ROOF + 1.44, Z_MID + sgn * 1.26);
    rail.rotation.y = 0.40;
    const glass = new T.Mesh(new T.BoxGeometry(40.5, 0.82, 0.05), balustradeGlassMat);
    glass.position.set(-93.5 + sgn * 0.52, Y_ROOF + 1.00, Z_MID + sgn * 1.26);
    glass.rotation.y = 0.40;
    roof.add(rail, glass);
  }

  // ONLY the 2 authentic flush mullioned glass skylights flanking the Water Garden (02.jpg! ZERO on Central Lawn!)
  const lanternCurbList = [];
  const lanternGlassList = [];
  const lanternBarList = [];
  for (const lx of [-124.5, -62.5]) {
    lanternCurbList.push({ x: lx, y: Y_ROOF + 0.42, z: Z_MID, sx: 14.2, sy: 0.48, sz: 10.6 });
    lanternGlassList.push({ x: lx, y: Y_ROOF + 0.70, z: Z_MID, sx: 13.4, sy: 0.14, sz: 9.8 });
    for (let dx = -5.4; dx <= 5.5; dx += 2.7) {
      lanternBarList.push({ x: lx + dx, y: Y_ROOF + 0.78, z: Z_MID, sx: 0.12, sy: 0.10, sz: 9.8 });
    }
    for (let dz = -3.6; dz <= 3.7; dz += 2.4) {
      lanternBarList.push({ x: lx, y: Y_ROOF + 0.78, z: Z_MID + dz, sx: 13.4, sy: 0.10, sz: 0.12 });
    }
  }
  addInst(roof, new T.BoxGeometry(1, 1, 1), stoneCurbMat, lanternCurbList, true);
  addInst(roof, new T.BoxGeometry(1, 1, 1), skylightMat, lanternGlassList, false);
  addInst(roof, new T.BoxGeometry(1, 1, 1), steelPostMat, lanternBarList, false);

  // =========================================================================
  // 3. COURT B: WIDE OPEN CENTRAL EVENT LAWN & GENTLE SLOPED CRESCENT AMPHITHEATRE TERRACES!
  //    Verified against 33.jpg, 34.jpg, 02.jpg:
  //    - Completely OPEN wide olive-green central lawn (ZERO blocking skylights!)
  //    - Gentle smoothly sloped crescent grass amphitheatre ramps separated by thin cream stone strips (33.jpg!)
  //    - Walkway beside amphitheatre steps is OPEN TO THE SKY (pergola is on the OPPOSITE NE edge per 34.jpg!)
  // =========================================================================
  makePlanMesh(lenticularPts(51.5, Z_MID - 0.8, 48.0, 14.2, 32), Y_ROOF, 0.28, stoneCurbMat, roof);
  makePlanMesh(lenticularPts(51.5, Z_MID - 0.8, 47.2, 13.4, 32), Y_ROOF + 0.04, 0.30, lawnMat, parkGarden);

  // Smooth gently sloped crescent grass amphitheatre terraces with thin 0.22m cream stone divider strips (33.jpg!)
  // Built as genuinely SLOPED quad strips (NOT 90-degree vertical brick steps!)
  function buildSlopedCrescentBand(zInnerBase, zOuterBase, yInner, yOuter, halfLen, bowInner, bowOuter, segs = 24) {
    const pos = [];
    const idx = [];
    for (let i = 0; i <= segs; i++) {
      const t = (i / segs) * 2 - 1;
      const x = 51.5 + t * halfLen;
      const arch = 1 - t * t;
      const zIn = zInnerBase + bowInner * arch;
      const zOut = zOuterBase + bowOuter * arch;
      const yIn = yInner * (0.25 + 0.75 * arch);
      const yOut = yOuter * (0.25 + 0.75 * arch);
      pos.push(x, Y_ROOF + 0.28 + yIn, zIn);
      pos.push(x, Y_ROOF + 0.28 + yOut, zOut);
    }
    for (let i = 0; i < segs; i++) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      idx.push(a, b, d, a, d, c);
    }
    const gBand = new T.BufferGeometry();
    gBand.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    gBand.setIndex(idx);
    gBand.computeVertexNormals();
    const m = new T.Mesh(gBand, lawnMat);
    m.receiveShadow = true;
    parkGarden.add(m);
  }

  // 3 soft rolling grass slope bands stepping gently down from z=Z_MID+9.8 (y=+0.95m) toward open SW walkway (z=Z_MID+15.6, y=+0.06m)
  const amphBands = [
    [Z_MID + 9.8,  Z_MID + 11.7, 0.92, 0.60, 26.0, 2.2, 2.7],
    [Z_MID + 11.8, Z_MID + 13.7, 0.56, 0.28, 23.0, 2.6, 3.0],
    [Z_MID + 13.8, Z_MID + 15.6, 0.24, 0.04, 19.5, 2.9, 3.2],
  ];
  for (const [zi, zo, yi, yo, hl, bi, bo] of amphBands) {
    buildSlopedCrescentBand(zi, zo, yi, yo, hl, bi, bo, 24);
    // Thin crisp cream-white flush stone edging strip separating each gently sloped grass terrace (33.jpg!)
    const segs = 22;
    for (let i = 0; i < segs; i++) {
      const t0 = (i / segs) * 2 - 1, t1 = ((i + 1) / segs) * 2 - 1;
      const x0 = 51.5 + t0 * hl, x1 = 51.5 + t1 * hl;
      const a0 = 1 - t0 * t0, a1 = 1 - t1 * t1;
      const z0 = zi + bi * a0, z1 = zi + bi * a1;
      const y0 = Y_ROOF + 0.30 + yi * (0.25 + 0.75 * a0);
      const y1 = Y_ROOF + 0.30 + yi * (0.25 + 0.75 * a1);
      const len = Math.hypot(x1 - x0, z1 - z0);
      const ang = -Math.atan2(z1 - z0, x1 - x0);
      const strip = new T.Mesh(new T.BoxGeometry(len + 0.05, 0.14, 0.22), creamStoneMat);
      strip.position.set((x0 + x1) * 0.5, (y0 + y1) * 0.5, (z0 + z1) * 0.5);
      strip.rotation.y = ang;
      roof.add(strip);
    }
  }
  // Smooth flush cream-stone walkway edge kerb running CONTINUOUSLY from left foreground (x=10) through amphitheatre edge (x=72) (exact 33.jpg left!)
  // Fill continuous olive-green garden turf directly behind & cleanly below the west approach kerb (zero overlap with leadCurb -> zero flicker!)
  makePlanMesh([[9.5, Z_MID + 9.5], [33.5, Z_MID + 10.5], [32.0, Z_MID + 15.38], [9.5, Z_MID + 14.58]], Y_ROOF + 0.02, 0.15, lawnMat, parkGarden);
  for (let i = 0; i < 10; i++) {
    const f0 = i / 10, f1 = (i + 1) / 10;
    const x0 = 10.0 + f0 * 21.7, x1 = 10.0 + f1 * 21.7;
    const z0 = Z_MID + 14.8 + 0.8 * (f0 * f0 * (3 - 2 * f0));
    const z1 = Z_MID + 14.8 + 0.8 * (f1 * f1 * (3 - 2 * f1));
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ang = -Math.atan2(z1 - z0, x1 - x0);
    const leadCurb = new T.Mesh(new T.BoxGeometry(len + 0.06, 0.22, 0.26), creamStoneMat);
    leadCurb.position.set((x0 + x1) * 0.5, Y_ROOF + 0.11, (z0 + z1) * 0.5);
    leadCurb.rotation.y = ang;
    roof.add(leadCurb);
  }
  for (let i = 0; i < 20; i++) {
    const t0 = (i / 20) * 2 - 1, t1 = ((i + 1) / 20) * 2 - 1;
    const x0 = 51.5 + t0 * 19.8, x1 = 51.5 + t1 * 19.8;
    const z0 = Z_MID + 15.6 + 3.2 * (1 - t0 * t0), z1 = Z_MID + 15.6 + 3.2 * (1 - t1 * t1);
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ang = -Math.atan2(z1 - z0, x1 - x0);
    const curb = new T.Mesh(new T.BoxGeometry(len + 0.06, 0.20, 0.26), creamStoneMat);
    curb.position.set((x0 + x1) * 0.5, Y_ROOF + 0.10, (z0 + z1) * 0.5);
    curb.rotation.y = ang;
    roof.add(curb);
  }

  // =========================================================================
  // 4. COURT C: PARK PLAZA, RAIN PLAZA & FLANKING PLANTED GARDEN BEDS (x=+142..+250, 02.jpg upper!)
  // =========================================================================
  makePlanMesh(lenticularPts(196.5, Z_MID, 46.5, 14.0, 28), Y_ROOF, 0.22, stoneCurbMat, roof);
  makePlanMesh(lenticularPts(196.5, Z_MID, 45.6, 13.2, 28), Y_ROOF + 0.04, 0.22, parkPaveMat, roof);
  // Lush curved green garden beds flanking Rain Plaza on west & east sides of Court C (breaks up bare concrete in 02.jpg aerial!)
  for (const bx of [166.5, 226.5]) {
    makePlanMesh(lenticularPts(bx, Z_MID, 15.8, 10.6, 22), Y_ROOF + 0.24, 0.26, stoneCurbMat, roof);
    makePlanMesh(lenticularPts(bx, Z_MID, 15.1, 9.9, 22), Y_ROOF + 0.28, 0.26, lawnMat, parkGarden);
  }
  const rainCurb = new T.Mesh(new T.BoxGeometry(22.4, 0.30, 15.2), stoneCurbMat);
  rainCurb.position.set(196.5, Y_ROOF + 0.20, Z_MID);
  const rainPool = new T.Mesh(new T.BoxGeometry(21.2, 0.18, 14.0), waterPoolMat);
  rainPool.position.set(196.5, Y_ROOF + 0.30, Z_MID);
  roof.add(rainCurb, rainPool);
  const rainBlockList = [];
  for (let bx = 188.5; bx <= 204.5; bx += 4.0) {
    for (const bz of [-4.0, 0.0, 4.0]) {
      rainBlockList.push({ x: bx, y: Y_ROOF + 0.40, z: Z_MID + bz, sx: 1.5, sy: 0.22, sz: 1.5 });
    }
  }
  addInst(roof, new T.BoxGeometry(1, 1, 1), stoneCurbMat, rainBlockList, false);

  // Flanking organic planted berms along NE & SW perimeters of all 3 courts (inset cleanly away from walkways!)
  const courtSpans = [
    [-147, -40],   // Court A (Water Garden)
    [-2, 105],     // Court B (Central Event Lawn)
    [143, 250],    // Court C (Park Plaza)
  ];
  for (const [x0, x1] of courtSpans) {
    const cx = (x0 + x1) * 0.5;
    const rx = (x1 - x0) * 0.45;
    makePlanMesh(lenticularPts(cx, Z_MID - 21.4, rx, 4.2, 22, 0.72), Y_ROOF, 0.48, stoneCurbMat, roof);
    makePlanMesh(lenticularPts(cx, Z_MID - 21.4, rx - 0.6, 3.7, 22, 0.72), Y_ROOF + 0.06, 0.50, lawnMat, parkGarden);
    const swRz = (cx > 0 && cx < 100) ? 2.9 : 3.8;
    makePlanMesh(lenticularPts(cx, Z_MID + 21.2, rx, swRz, 22, 0.72), Y_ROOF, 0.44, stoneCurbMat, roof);
    makePlanMesh(lenticularPts(cx, Z_MID + 21.2, rx - 0.6, swRz - 0.5, 22, 0.72), Y_ROOF + 0.06, 0.46, lawnMat, parkGarden);
  }

  // =========================================================================
  // 5. OPEN SE FLAGPOLE PLAZA (x=+292..+346, 08.jpg, 29.jpg, 37.jpg!)
  //    REMOVED Round-1 giant blue glass pavilion & oval SE lawn!
  //    Warm beige stone-brick stepped terrace, flanking low lawn strips, 2 white flagpoles with flags,
  //    clear low stainless-framed sea balustrade looking straight through the soaring SE prow arch!
  // =========================================================================
  // 3 wide warm-beige stone terrace steps climbing gently from park plaza toward the SE Flagpole deck (08.jpg foreground!)
  for (let st = 0; st < 3; st++) {
    const stepW = 36.0 - st * 1.4;
    const stepD = 34.0 - st * 1.6;
    const step = new T.Mesh(new T.BoxGeometry(stepW, 0.18, stepD), beigeStoneMat);
    step.position.set(324.0 + st * 0.7, Y_ROOF + 0.09 + st * 0.18, Z_MID);
    roof.add(step);
  }
  // Flanking crisp low olive-green lawn panels framed in warm-beige stone edging on both sides of Flagpole Plaza (08.jpg!)
  for (const sgn of [-1, 1]) {
    const curb = new T.Mesh(new T.BoxGeometry(20.0, 0.24, 10.6), beigeStoneMat);
    curb.position.set(324.5, Y_ROOF + 0.56, Z_MID + sgn * 11.4);
    const grass = new T.Mesh(new T.BoxGeometry(19.0, 0.22, 9.6), lawnMat);
    grass.position.set(324.5, Y_ROOF + 0.60, Z_MID + sgn * 11.4);
    roof.add(curb);
    parkGarden.add(grass);
  }

  // 2 Crisp White Tapered Flagpoles flying Red PRC & HKSAR Bauhinia Flags (08.jpg center!)
  const whitePoleMat = new T.MeshStandardMaterial({ color: 0xeaecee, roughness: 0.28, metalness: 0.32 });
  function makeFlagTex(isHK) {
    return hk.canvas(256, 170, (c, w, h) => {
      c.fillStyle = isHK ? "#c91c26" : "#d81e1c";
      c.fillRect(0, 0, w, h);
      if (isHK) {
        // Stylized 5-petal white Bauhinia flower (Hong Kong SAR flag, 08.jpg right pole!)
        c.fillStyle = "#ffffff";
        c.save(); c.translate(w * 0.5, h * 0.5);
        for (let k = 0; k < 5; k++) {
          c.rotate((Math.PI * 2) / 5);
          c.beginPath();
          c.ellipse(0, -24, 10, 22, 0.35, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      } else {
        // Golden five-star motif (PRC flag, 08.jpg left pole!)
        c.fillStyle = "#f4d024";
        const drawStar = (cx, cy, r) => {
          c.beginPath();
          for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? r : r * 0.42;
            const a = -Math.PI / 2 + (i * Math.PI) / 5;
            if (i === 0) c.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
            else c.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
          }
          c.closePath(); c.fill();
        };
        drawStar(46, 48, 22);
        drawStar(86, 26, 7); drawStar(98, 44, 7); drawStar(98, 66, 7); drawStar(86, 82, 7);
      }
    });
  }
  const flagPlaneGeo = new T.PlaneGeometry(2.6, 1.72, 8, 4);
  const fp = flagPlaneGeo.attributes.position;
  for (let i = 0; i < fp.count; i++) {
    const u = (fp.getX(i) + 1.3) / 2.6;
    fp.setZ(i, Math.sin(u * Math.PI * 2.2) * 0.16 * u);
  }
  flagPlaneGeo.computeVertexNormals();

  const flagSpecs = [
    [325.0, Z_MID - 4.2, false], // PRC flag (left in 08.jpg!)
    [325.0, Z_MID + 4.2, true],  // HKSAR flag (right in 08.jpg!)
  ];
  for (const [fx, fz, isHK] of flagSpecs) {
    const pole = new T.Mesh(new T.CylinderGeometry(0.06, 0.13, 10.8, 10), whitePoleMat);
    pole.position.set(fx, Y_ROOF + 5.9, fz);
    const finial = new T.Mesh(new T.SphereGeometry(0.12, 8, 6), whitePoleMat);
    finial.position.set(fx, Y_ROOF + 11.35, fz);
    const fMat = new T.MeshStandardMaterial({ map: makeFlagTex(isHK), side: T.DoubleSide, roughness: 0.65 });
    const flag = new T.Mesh(flagPlaneGeo, fMat);
    flag.position.set(fx + 0.1, Y_ROOF + 10.2, fz + 1.32);
    flag.rotation.y = Math.PI * 0.42;
    roof.add(pole, finial, flag);
  }

  // Clear low stainless-framed seaward balustrade across open SE Flagpole Plaza edge (08.jpg!)
  const seBalGlass = new T.Mesh(new T.BoxGeometry(0.08, 1.15, 56.0), balustradeGlassMat);
  seBalGlass.position.set(343.5, Y_ROOF + 0.62, Z_MID);
  const seBalRail = new T.Mesh(new T.BoxGeometry(0.12, 0.09, 56.2), steelPostMat);
  seBalRail.position.set(343.5, Y_ROOF + 1.22, Z_MID);
  roof.add(seBalGlass, seBalRail);
  const seBalPosts = [];
  for (let z = Z_MID - 27; z <= Z_MID + 27; z += 2.6) {
    seBalPosts.push({ x: 343.5, y: Y_ROOF + 0.62, z, sx: 0.09, sy: 1.24, sz: 0.09 });
  }
  addInst(roof, new T.BoxGeometry(1, 1, 1), steelPostMat, seBalPosts, false);

  // =========================================================================
  // 6. SUNKEN MULTI-STOREY OPEN ATRIUM WELLS, GROUNDED SWITCHBACK STAIRCASES,
  //    GLASS ESCALATORS, CROSS-BRACED LIFT SHAFTS & GLAZED SERVICE PAVILIONS (06/09/10/11/12/35.jpg!)
  // =========================================================================
  const frostedGlassMat = new T.MeshStandardMaterial({
    color: 0x7da2b0, roughness: 0.18, metalness: 0.18, transparent: true, opacity: 0.68, side: T.DoubleSide,
  });
  const wellCorridorTex = hk.canvas(512, 256, (c, w, h) => {
    // Dark charcoal steel framing + deep smoked blue-grey reflective curtain glass inside sunken atrium well (exact 11.jpg!)
    c.fillStyle = "#1b242c";
    c.fillRect(0, 0, w, h);
    // Deep smoked reflective blue-grey curtain glass bays with subtle warm lower concourse glow
    for (let x = 6; x < w; x += 64) {
      const g = c.createLinearGradient(0, 26, 0, h - 16);
      g.addColorStop(0.0, "#243540");
      g.addColorStop(0.45, "#2f4450");
      g.addColorStop(0.75, "#1f2e36");
      g.addColorStop(1.0, "#3a3832");
      c.fillStyle = g;
      c.fillRect(x, 24, 52, h - 38);
      // Subtle diagonal sky reflection sheen on smoked glass panes
      c.fillStyle = "rgba(148,186,204,0.14)";
      c.fillRect(x + 4, 28, 22, h - 98);
      // Subtle recessed warm interior lobby ceiling light deep behind lower glazing
      c.fillStyle = "rgba(255,222,158,0.45)";
      c.fillRect(x + 12, Math.round(h * 0.56), 28, 5);
    }
    // Bold dark-charcoal structural steel floor fascia bands & vertical curtain-wall mullions (11.jpg!)
    c.fillStyle = "#363e46";
    c.fillRect(0, 0, w, 24);
    c.fillRect(0, h - 16, w, 16);
    c.fillRect(0, Math.round(h * 0.46), w, 14);
    for (let x = 0; x <= w; x += 64) c.fillRect(x - 4, 0, 8, h);
  });
  wellCorridorTex.wrapS = wellCorridorTex.wrapT = T.RepeatWrapping;
  wellCorridorTex.repeat.set(2, 1);
  const wellWallMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    map: wellCorridorTex,
    emissive: new T.Color(0x283842),
    emissiveIntensity: 0.14,
    roughness: 0.24,
    metalness: 0.36,
  });
  const wellFloorTex = hk.canvas(256, 256, (c, w, h) => {
    // Muted warm weathered concrete/terrazzo lower concourse floor (11.jpg bottom-right!)
    c.fillStyle = "#9c9488";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(1111);
    for (let y = 0; y < h; y += 32) {
      for (let x = 0; x < w; x += 32) {
        const d = Math.floor((r() - 0.5) * 14);
        c.fillStyle = `rgb(${156 + d},${148 + d},${136 + d})`;
        c.fillRect(x + 1, y + 1, 30, 30);
      }
    }
    c.strokeStyle = "rgba(62,58,52,0.40)";
    c.lineWidth = 2;
    for (let i = 0; i <= w; i += 32) {
      c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke();
      c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke();
    }
  });
  wellFloorTex.wrapS = wellFloorTex.wrapT = T.RepeatWrapping;
  wellFloorTex.repeat.set(4, 3);
  const wellFloorMat = new T.MeshStandardMaterial({
    color: 0xffffff, map: wellFloorTex, emissive: new T.Color(0xffdfa8), emissiveIntensity: 0.10, roughness: 0.62,
  });
  const liftDoorMat = new T.MeshStandardMaterial({ color: 0x9aa4ac, roughness: 0.28, metalness: 0.62 });
  const rubberHandrailMat = new T.MeshStandardMaterial({ color: 0x1c2024, roughness: 0.55, metalness: 0.15 });
  const stairTreadMat = new T.MeshStandardMaterial({ color: 0x464e56, roughness: 0.64, metalness: 0.30 });
  const stairSteelMat = new T.MeshStandardMaterial({ color: 0x3b434b, roughness: 0.40, metalness: 0.48 });
  const pavInteriorMat = new T.MeshStandardMaterial({
    color: 0xe6dfd0, emissive: new T.Color(0xffe4b0), emissiveIntensity: 0.42, roughness: 0.65,
  });

  const wellGuardGlass = [];
  const wellGuardRail = [];
  const wellGuardPost = [];
  const atriumDownlightList = [];
  const drainGrateList = [];
  const stairStepList = [];
  const benchSeatList = [];
  const benchBackList = [];
  const benchLegList = [];
  const bollardBodyList = [];
  const bollardGlowList = [];

  // Open-frame satin gunmetal steel legs on every park bench (06.jpg, 10.jpg, 35.jpg!)
  function addTimberBench(x, y, z, ry, len = 2.4, withBack = true) {
    benchSeatList.push({ x, y: y + 0.46, z, ry, sx: len, sy: 0.09, sz: 0.54 });
    if (withBack) {
      const bx = x + Math.sin(ry) * 0.24, bz = z + Math.cos(ry) * 0.24;
      benchBackList.push({ x: bx, y: y + 0.78, z: bz, ry, sx: len, sy: 0.34, sz: 0.07 });
    }
    const ca = Math.cos(ry), sa = Math.sin(ry);
    for (const s of [-0.38, 0.38]) {
      const lx = x + ca * (len * s), lz = z - sa * (len * s);
      for (const dz of [-0.20, 0.20]) {
        benchLegList.push({ x: lx + sa * dz, y: y + 0.23, z: lz + ca * dz, ry, sx: 0.06, sy: 0.44, sz: 0.06 });
      }
      benchLegList.push({ x: lx, y: y + 0.14, z: lz, ry, sx: 0.05, sy: 0.05, sz: 0.42 });
      benchLegList.push({ x: lx, y: y + 0.40, z: lz, ry, sx: 0.06, sy: 0.05, sz: 0.48 });
    }
  }

  // Helper: build a SOLID grounded staircase flight (paired steel stringers + solid closed soffit + closed risers/treads
  // + frosted-glass side balustrades & stainless top handrails, contained strictly within [yBot..yTop]!)
  function addGroundedStairFlight(xTop, yTop, xBot, yBot, zCenter, width = 2.05, nSteps = 11) {
    const dx = xBot - xTop, dy = yBot - yTop;
    const horiz = Math.abs(dx);
    const diag = Math.hypot(dx, dy);
    const slope = Math.atan2(dy, dx);
    const mx = (xTop + xBot) * 0.5, my = (yTop + yBot) * 0.5;

    // Continuous solid dark charcoal steel stair soffit + twin side stringer beams (exact 11.jpg!)
    const soffit = new T.Mesh(new T.BoxGeometry(diag + 0.2, 0.32, width), stairSteelMat);
    soffit.position.set(mx, my - 0.22, zCenter);
    soffit.rotation.z = slope;
    roof.add(soffit);
    for (const sz of [-width * 0.5, width * 0.5]) {
      const stringer = new T.Mesh(new T.BoxGeometry(diag + 0.25, 0.44, 0.14), stairSteelMat);
      stringer.position.set(mx, my - 0.10, zCenter + sz);
      stringer.rotation.z = slope;
      // Cool blue-grey frosted-glass balustrade & crisp dark-steel framed handrail with grounded top/bottom newel posts (11.jpg!)
      const glass = new T.Mesh(new T.BoxGeometry(diag, 0.94, 0.05), frostedGlassMat);
      glass.position.set(mx, my + 0.56, zCenter + sz);
      glass.rotation.z = slope;
      const rail = new T.Mesh(new T.BoxGeometry(diag + 0.12, 0.08, 0.10), stairSteelMat);
      rail.position.set(mx, my + 1.04, zCenter + sz);
      rail.rotation.z = slope;
      const topPost = new T.Mesh(new T.BoxGeometry(0.10, 1.12, 0.10), stairSteelMat);
      topPost.position.set(xTop, yTop + 0.56, zCenter + sz);
      const botPost = new T.Mesh(new T.BoxGeometry(0.10, 1.12, 0.10), stairSteelMat);
      botPost.position.set(xBot, yBot + 0.56, zCenter + sz);
      roof.add(stringer, glass, rail, topPost, botPost);
    }
    // Solid closed treads + risers resting cleanly atop the continuous soffit slab!
    const stepW = horiz / nSteps;
    const stepH = Math.abs(dy) / nSteps;
    for (let k = 0; k < nSteps; k++) {
      const f = (k + 0.5) / nSteps;
      const sx = xTop + dx * f;
      const sy = yTop + dy * f;
      stairStepList.push({ x: sx, y: sy - stepH * 0.45, z: zCenter, sx: stepW + 0.06, sy: stepH + 0.12, sz: width - 0.10 });
    }
  }

  for (const ax of ATRIUM_XS) {
    const isEnd = (ax > 200);
    const aw = isEnd ? 24.0 : (ax < -100 ? 29.0 : 30.0);
    const az = isEnd ? 24.0 : 28.0;
    const wellW = 15.6, wellD = 13.6;

    // A. Deep sunken 7m open atrium well shaft with warm terrazzo L2 floor & glazed multi-storey corridor walls (11.jpg!)
    const wf = new T.Mesh(new T.BoxGeometry(wellW, 0.25, wellD), wellFloorMat);
    wf.position.set(ax, Y_L2 + 0.25, Z_MID);
    roof.add(wf);
    for (const sgn of [-1, 1]) {
      // Capped strictly below deckSegs bottom (17.88m) & shifted outside cut edge -> ZERO z-fighting with roof deck!
      const wSide = new T.Mesh(new T.BoxGeometry(wellW, 6.08, 0.26), wellWallMat);
      wSide.position.set(ax, Y_L2 + 3.16, Z_MID + sgn * (wellD * 0.5 + 0.18));
      const wEnd = new T.Mesh(new T.BoxGeometry(0.26, 6.08, wellD), wellWallMat);
      wEnd.position.set(ax + sgn * (wellW * 0.5 + 0.18), Y_L2 + 3.16, Z_MID);
      // Exposed gunmetal structural horizontal bridge tie-beam & grounded piers supporting it cleanly from below (11.jpg center!)
      const tieBeam = new T.Mesh(new T.BoxGeometry(wellW, 0.42, 0.36), steelPostMat);
      tieBeam.position.set(ax, Y_L2 + 4.95, Z_MID + sgn * 4.4);
      const midCol = new T.Mesh(new T.BoxGeometry(0.36, 4.95, 0.36), steelPostMat);
      midCol.position.set(ax + sgn * 3.8, Y_L2 + 2.55, Z_MID - 4.4);
      const cove = new T.Mesh(new T.BoxGeometry(wellW - 2.0, 0.14, 0.14), warmParkLampMat);
      cove.position.set(ax, Y_L2 + 6.1, Z_MID + sgn * (wellD * 0.5 - 0.12));
      roof.add(wSide, wEnd, tieBeam, midCol, cove);
    }

    // B. Solid Grounded 2-Flight Switchback Steel & Frosted-Glass Staircase with Mid-Landing (exact 11.jpg left!)
    const yMid = (Y_ROOF + Y_L2 + 0.35) * 0.5; // 15.28m
    // Upper flight: roof entry (ax - 7.4, y = 18.6) -> mid-level landing (ax - 0.6, y = 15.28) along z = Z_MID - 3.2
    addGroundedStairFlight(ax - 7.4, Y_ROOF - 0.05, ax - 0.6, yMid, Z_MID - 3.2, 2.05, 11);
    // Intermediate cantilevered dark-charcoal steel landing deck + framed blue-grey frosted glass U-guard (11.jpg center!)
    const landDeck = new T.Mesh(new T.BoxGeometry(2.6, 0.36, 4.7), stairSteelMat);
    landDeck.position.set(ax + 0.7, yMid - 0.18, Z_MID - 2.0);
    const landTop = new T.Mesh(new T.BoxGeometry(2.45, 0.06, 4.55), stairTreadMat);
    landTop.position.set(ax + 0.7, yMid + 0.02, Z_MID - 2.0);
    const landGlassE = new T.Mesh(new T.BoxGeometry(0.06, 1.04, 4.6), frostedGlassMat);
    landGlassE.position.set(ax + 1.98, yMid + 0.54, Z_MID - 2.0);
    const landRailE = new T.Mesh(new T.BoxGeometry(0.10, 0.09, 4.72), stairSteelMat);
    landRailE.position.set(ax + 1.98, yMid + 1.06, Z_MID - 2.0);
    const landGlassS = new T.Mesh(new T.BoxGeometry(2.6, 1.04, 0.06), frostedGlassMat);
    landGlassS.position.set(ax + 0.7, yMid + 0.54, Z_MID + 0.32);
    const landRailS = new T.Mesh(new T.BoxGeometry(2.66, 0.09, 0.10), stairSteelMat);
    landRailS.position.set(ax + 0.7, yMid + 1.06, Z_MID + 0.32);
    const landGlassN = landGlassS.clone();
    landGlassN.position.z = Z_MID - 4.32;
    const landRailN = landRailS.clone();
    landRailN.position.z = Z_MID - 4.32;
    const landCol = new T.Mesh(new T.BoxGeometry(0.32, 3.6, 0.32), stairSteelMat);
    landCol.position.set(ax + 1.85, Y_L2 + 1.9, Z_MID - 2.0);
    roof.add(landDeck, landTop, landGlassE, landRailE, landGlassS, landRailS, landGlassN, landRailN, landCol);
    // Lower flight: mid-landing (ax - 0.6, y = 15.28) -> L2 concourse floor (ax - 7.0, y = 11.98) along z = Z_MID - 0.8
    addGroundedStairFlight(ax - 0.6, yMid, ax - 7.0, Y_L2 + 0.38, Z_MID - 0.8, 2.05, 11);

    // C. Clean Grounded Dark-Steel Glass-Sided Escalator (z = Z_MID + 3.2, anchored smoothly with horizontal entry/exit plates!)
    const escXTop = ax + 5.8, escXBot = ax - 4.6;
    const escYTop = Y_ROOF - 0.02, escYBot = Y_L2 + 0.38;
    const escDx = escXBot - escXTop, escDy = escYBot - escYTop;
    const escDiag = Math.hypot(escDx, escDy);
    const escSlope = Math.atan2(escDy, escDx);
    const escMx = (escXTop + escXBot) * 0.5, escMy = (escYTop + escYBot) * 0.5;
    // Dark charcoal steel escalator truss body + dark recessed step channel (matches 11.jpg!)
    const escTruss = new T.Mesh(new T.BoxGeometry(escDiag, 0.84, 1.85), stairSteelMat);
    escTruss.position.set(escMx, escMy - 0.48, Z_MID + 3.2);
    escTruss.rotation.z = escSlope;
    const escSteps = new T.Mesh(new T.BoxGeometry(escDiag - 0.2, 0.10, 1.38), stairTreadMat);
    escSteps.position.set(escMx, escMy + 0.12, Z_MID + 3.2);
    escSteps.rotation.z = escSlope;
    // Horizontal top & bottom comb landing plates seated cleanly flush with deck & lower floor!
    const escTopPlate = new T.Mesh(new T.BoxGeometry(1.9, 0.36, 1.85), stairSteelMat);
    escTopPlate.position.set(ax + 6.7, Y_ROOF - 0.18, Z_MID + 3.2);
    const escBotPlate = new T.Mesh(new T.BoxGeometry(1.9, 0.36, 1.85), stairSteelMat);
    escBotPlate.position.set(ax - 5.5, Y_L2 + 0.38, Z_MID + 3.2);
    roof.add(escTruss, escSteps, escTopPlate, escBotPlate);
    // Clean glass side balustrades + black rubber moving handrails strictly following escalator slope (capped at Y_ROOF + 0.92!)
    for (const gs of [-0.88, 0.88]) {
      const eGlass = new T.Mesh(new T.BoxGeometry(escDiag, 0.84, 0.05), balustradeGlassMat);
      eGlass.position.set(escMx, escMy + 0.46, Z_MID + 3.2 + gs);
      eGlass.rotation.z = escSlope;
      const eHandrail = new T.Mesh(new T.BoxGeometry(escDiag + 0.1, 0.09, 0.11), rubberHandrailMat);
      eHandrail.position.set(escMx, escMy + 0.90, Z_MID + 3.2 + gs);
      eHandrail.rotation.z = escSlope;
      // Horizontal curved newel end at top landing (stays level with roof well guard!)
      const eTopRail = new T.Mesh(new T.BoxGeometry(1.4, 0.09, 0.11), rubberHandrailMat);
      eTopRail.position.set(ax + 6.5, Y_ROOF + 0.90, Z_MID + 3.2 + gs);
      const eTopGlass = new T.Mesh(new T.BoxGeometry(1.4, 0.84, 0.05), balustradeGlassMat);
      eTopGlass.position.set(ax + 6.5, Y_ROOF + 0.46, Z_MID + 3.2 + gs);
      roof.add(eGlass, eHandrail, eTopRail, eTopGlass);
    }

    // D. Gunmetal-framed clear glass well balustrades surrounding all 4 sides of the sunken atrium opening (10/11/35.jpg!)
    for (const sgn of [-1, 1]) {
      wellGuardGlass.push({ x: ax, y: Y_ROOF + 0.62, z: Z_MID + sgn * 6.85, sx: wellW, sy: 1.08, sz: 0.07 });
      wellGuardRail.push({ x: ax, y: Y_ROOF + 1.18, z: Z_MID + sgn * 6.85, sx: wellW + 0.2, sy: 0.11, sz: 0.14 });
      wellGuardRail.push({ x: ax, y: Y_ROOF + 0.08, z: Z_MID + sgn * 6.85, sx: wellW + 0.2, sy: 0.16, sz: 0.22 });
      for (let dx = -wellW * 0.5; dx <= wellW * 0.5 + 0.1; dx += 2.6) {
        wellGuardPost.push({ x: ax + dx, y: Y_ROOF + 0.62, z: Z_MID + sgn * 6.85, sx: 0.09, sy: 1.16, sz: 0.10 });
      }
      for (const ez of [-4.8, 4.8]) {
        wellGuardGlass.push({ x: ax + sgn * 7.85, y: Y_ROOF + 0.62, z: Z_MID + ez, sx: 0.07, sy: 1.08, sz: 4.0 });
        wellGuardRail.push({ x: ax + sgn * 7.85, y: Y_ROOF + 1.18, z: Z_MID + ez, sx: 0.14, sy: 0.11, sz: 4.1 });
      }
    }

    // E. Satin gunmetal ceiling grid beams + recessed circular warm LED pin downlights under skylight (09/10/11/35.jpg!)
    for (let dx = -aw * 0.44; dx <= aw * 0.44 + 0.1; dx += aw * 0.22) {
      wellGuardRail.push({ x: ax + dx, y: Y_ROOF + 5.04, z: Z_MID, sx: 0.26, sy: 0.34, sz: az - 0.6 });
    }
    for (let dz = -az * 0.42; dz <= az * 0.42 + 0.1; dz += az * 0.21) {
      wellGuardRail.push({ x: ax, y: Y_ROOF + 5.04, z: Z_MID + dz, sx: aw - 0.6, sy: 0.30, sz: 0.24 });
      for (const lx of [-aw * 0.30, 0, aw * 0.30]) {
        atriumDownlightList.push({ x: ax + lx, y: Y_ROOF + 4.86, z: Z_MID + dz, sx: 0.34, sy: 0.06, sz: 0.34 });
      }
    }

    // F. Slatted warm-timber benches with open-frame gunmetal legs + linear stainless drainage grates (10.jpg & 35.jpg!)
    for (const dx of [-5.2, 0.0, 5.2]) {
      addTimberBench(ax + dx, Y_ROOF, Z_MID - 8.2, 0, 2.5, true);
      addTimberBench(ax + dx, Y_ROOF, Z_MID + 8.2, Math.PI, 2.5, false);
    }
    drainGrateList.push({ x: ax, y: Y_ROOF + 0.02, z: Z_MID + 11.4, sx: aw, sy: 0.02, sz: 0.44 });
    drainGrateList.push({ x: ax, y: Y_ROOF + 0.02, z: Z_MID - 11.4, sx: aw, sy: 0.02, sz: 0.44 });

    // G. Freestanding Cross-Braced All-Glass Elevator Shaft Tower + Full Floor-to-Ceiling Glazed Curved-Roof Service Pavilion (06/09/12.jpg!)
    if (!isEnd) {
      const lx = ax + 10.6, lz = Z_MID - 9.8;
      const liftBox = new T.Mesh(new T.BoxGeometry(3.4, 11.2, 3.0), balustradeGlassMat);
      liftBox.position.set(lx, Y_L2 + 5.8, lz);
      const liftRoof = new T.Mesh(new T.BoxGeometry(3.6, 0.26, 3.2), steelPostMat);
      liftRoof.position.set(lx, Y_ROOF + 4.45, lz);
      const liftDoor = new T.Mesh(new T.BoxGeometry(1.4, 2.35, 0.08), liftDoorMat);
      liftDoor.position.set(lx, Y_ROOF + 1.18, lz + 1.52);
      roof.add(liftBox, liftRoof, liftDoor);
      for (const cx of [-1.66, 1.66]) {
        for (const cz of [-1.46, 1.46]) {
          wellGuardPost.push({ x: lx + cx, y: Y_ROOF + 2.2, z: lz + cz, sx: 0.14, sy: 4.5, sz: 0.14 });
        }
      }
      for (const cz of [-1.46, 1.46]) {
        const b1 = new T.Mesh(new T.BoxGeometry(4.6, 0.08, 0.08), steelPostMat);
        b1.position.set(lx, Y_ROOF + 2.2, lz + cz); b1.rotation.z = 0.78;
        const b2 = b1.clone(); b2.rotation.z = -0.78;
        roof.add(b1, b2);
      }

      // Authentic Curved-Roof Floor-to-Ceiling Glazed Park Service Pavilion (06.jpg background & 09.jpg left!)
      // Curved dark metallic roof shell wraps down the OUTER (-Z) side, leaving the entire walkway-facing (+Z) AND (-X) ends
      // WIDE OPEN FLOOR-TO-CEILING CLEAR GLAZING with dark mullions, double glass entrance doors & warm-lit interior!
      const px = ax - 15.8, pz = Z_MID - 17.8;
      const pavCross = new T.Shape();
      pavCross.moveTo(-2.7, 0);
      pavCross.quadraticCurveTo(-2.7, 3.45, -0.4, 3.55);
      pavCross.lineTo(2.7, 3.55);
      pavCross.lineTo(2.7, 3.18);
      pavCross.lineTo(-0.3, 3.18);
      pavCross.quadraticCurveTo(-2.35, 3.05, -2.35, 0);
      pavCross.closePath();
      const pavShellGeo = new T.ExtrudeGeometry(pavCross, { depth: 9.8, bevelEnabled: false });
      pavShellGeo.translate(0, 0, -4.9);
      pavShellGeo.rotateY(-Math.PI / 2); // curves smoothly down the -Z outer garden edge, opening full +Z walkway & -X/+X faces to clear glass!
      const pavShell = new T.Mesh(pavShellGeo, darkPodiumMat);
      pavShell.position.set(px, Y_ROOF, pz);
      // Full-height transparent glazed front & end curtain walls (06.jpg!)
      const pavGlassFront = new T.Mesh(new T.BoxGeometry(9.4, 3.16, 0.08), balustradeGlassMat);
      pavGlassFront.position.set(px, Y_ROOF + 1.58, pz + 2.55);
      const pavGlassWest = new T.Mesh(new T.BoxGeometry(0.08, 3.16, 4.9), balustradeGlassMat);
      pavGlassWest.position.set(px - 4.7, Y_ROOF + 1.58, pz + 0.1);
      const pavGlassEast = pavGlassWest.clone();
      pavGlassEast.position.x = px + 4.7;
      // Warm-lit interior rear service core & ceiling light visible right through the glass curtain wall (06.jpg!)
      const pavBackCore = new T.Mesh(new T.BoxGeometry(7.2, 3.05, 1.8), pavInteriorMat);
      pavBackCore.position.set(px + 0.3, Y_ROOF + 1.54, pz - 1.1);
      const pavCeilLight = new T.Mesh(new T.BoxGeometry(8.2, 0.10, 0.8), warmParkLampMat);
      pavCeilLight.position.set(px, Y_ROOF + 3.08, pz + 0.9);
      // Stainless-framed double glass doorway with vertical pull handles facing walkway (+Z) & west (-X)
      const pavDoorFrame = new T.Mesh(new T.BoxGeometry(2.1, 2.38, 0.14), corniceSilverMat);
      pavDoorFrame.position.set(px + 1.4, Y_ROOF + 1.19, pz + 2.56);
      const pavDoorGlass = new T.Mesh(new T.BoxGeometry(1.86, 2.22, 0.16), balustradeGlassMat);
      pavDoorGlass.position.set(px + 1.4, Y_ROOF + 1.16, pz + 2.56);
      roof.add(pavShell, pavGlassFront, pavGlassWest, pavGlassEast, pavBackCore, pavCeilLight, pavDoorFrame, pavDoorGlass);
      // Crisp vertical gunmetal glazing mullions around walkway-facing front & end walls (06.jpg!)
      for (let mx = -4.6; mx <= 4.7; mx += 1.55) {
        wellGuardPost.push({ x: px + mx, y: Y_ROOF + 1.58, z: pz + 2.56, sx: 0.08, sy: 3.16, sz: 0.10 });
      }
      for (let mz = -2.2; mz <= 2.4; mz += 1.5) {
        wellGuardPost.push({ x: px - 4.7, y: Y_ROOF + 1.58, z: pz + mz, sx: 0.10, sy: 3.16, sz: 0.08 });
      }
      wellGuardRail.push({ x: px, y: Y_ROOF + 2.42, z: pz + 2.56, sx: 9.4, sy: 0.08, sz: 0.10 });
      wellGuardRail.push({ x: px - 4.7, y: Y_ROOF + 2.42, z: pz + 0.1, sx: 0.10, sy: 0.08, sz: 4.9 });
    }
  }
  addInst(roof, new T.BoxGeometry(1, 1, 1), balustradeGlassMat, wellGuardGlass, false);
  addInst(roof, new T.BoxGeometry(1, 1, 1), steelPostMat, wellGuardRail, true);
  addInst(roof, new T.BoxGeometry(1, 1, 1), steelPostMat, wellGuardPost, false);
  addInst(roof, new T.CylinderGeometry(0.5, 0.5, 1, 10), warmParkLampMat, atriumDownlightList, false);
  addInst(roof, new T.BoxGeometry(1, 1, 1), drainGrateMat, drainGrateList, false);
  addInst(roof, new T.BoxGeometry(1, 1, 1), stairTreadMat, stairStepList, false);

  // =========================================================================
  // 7. SATIN GUNMETAL CURVED SHADED PERGOLAS (06.jpg, 34.jpg, 02.jpg!)
  //    CRITICAL (33.jpg & 34.jpg): Amphitheatre SW walkway in Court B is OPEN TO THE SKY —
  //    covered pergola runs along OPPOSITE NE edge of Central Event Lawn (34.jpg left)!
  // =========================================================================
  const pergolaColList = [];
  const pergolaBeamList = [];
  const pergolaGlassList = [];

  function addCurvedPergola(xStart, xEnd, zBase, zArchAmp, width = 3.6, segs = 14) {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      pts.push([xStart + (xEnd - xStart) * t, zBase + zArchAmp * Math.sin(t * Math.PI)]);
    }
    for (let i = 0; i < segs; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
      const mx = (x0 + x1) * 0.5, mz = (z0 + z1) * 0.5;
      const len = Math.hypot(x1 - x0, z1 - z0);
      const ang = -Math.atan2(z1 - z0, x1 - x0);
      pergolaGlassList.push({ x: mx, y: Y_ROOF + 3.46, z: mz, ry: ang, sx: len + 0.14, sy: 0.08, sz: width });
      pergolaBeamList.push({ x: mx, y: Y_ROOF + 3.28, z: mz, ry: ang, sx: len + 0.12, sy: 0.22, sz: 0.28 });
      const nx = -Math.sin(ang), nz = Math.cos(ang);
      pergolaBeamList.push({ x: mx + nx * (width * 0.36), y: Y_ROOF + 3.34, z: mz + nz * (width * 0.36), ry: ang, sx: len + 0.12, sy: 0.10, sz: 0.10 });
      pergolaBeamList.push({ x: mx - nx * (width * 0.36), y: Y_ROOF + 3.34, z: mz - nz * (width * 0.36), ry: ang, sx: len + 0.12, sy: 0.10, sz: 0.10 });
      if (i % 2 === 0) {
        pergolaColList.push({ x: x0, y: Y_ROOF + 1.65, z: z0, sx: 0.26, sy: 3.30, sz: 0.26 });
        pergolaBeamList.push({ x: x0, y: Y_ROOF + 3.30, z: z0, ry: ang, sx: 0.18, sy: 0.22, sz: width * 0.94 });
        const bx = x0 - nx * 1.45, bz = z0 - nz * 1.45;
        bollardBodyList.push({ x: bx, y: Y_ROOF + 0.45, z: bz, sx: 0.20, sy: 0.88, sz: 0.20 });
        bollardGlowList.push({ x: bx, y: Y_ROOF + 0.66, z: bz, sx: 0.21, sy: 0.32, sz: 0.21 });
      }
      if (i % 3 === 1) {
        addTimberBench(mx, Y_ROOF, mz, ang, 2.4, false);
      }
    }
    pergolaColList.push({ x: pts[segs][0], y: Y_ROOF + 1.65, z: pts[segs][1], sx: 0.26, sy: 3.30, sz: 0.26 });
  }

  // Court A (Water Garden): both SW & NE curved shaded pergolas
  addCurvedPergola(-147, -40, Z_MID + 6.8, +11.6, 3.6, 14);
  addCurvedPergola(-147, -40, Z_MID - 6.8, -11.2, 3.6, 14);
  // Court B (Central Event Lawn): ONLY NE covered pergola (34.jpg left!), leaving SW amphitheatre walkway 100% OPEN SKY (33.jpg!)
  addCurvedPergola(-2, 105, Z_MID - 6.8, -11.4, 3.6, 14);
  // Cylindrical bollard path lights lining the open SW amphitheatre walkway (33.jpg!)
  for (let x = 14; x <= 90; x += 12.5) {
    bollardBodyList.push({ x, y: Y_ROOF + 0.45, z: Z_MID + 19.6, sx: 0.20, sy: 0.88, sz: 0.20 });
    bollardGlowList.push({ x, y: Y_ROOF + 0.66, z: Z_MID + 19.6, sx: 0.21, sy: 0.32, sz: 0.21 });
  }
  // Court C (Park Plaza): both SW & NE curved shaded pergolas
  addCurvedPergola(143, 250, Z_MID + 6.8, +11.4, 3.6, 14);
  addCurvedPergola(143, 250, Z_MID - 6.8, -11.2, 3.6, 14);
  // Flagpole Plaza perimeter bollard lights (08.jpg right!)
  for (const [bx, bz] of [[316, -15.5], [332, -15.5], [316, 15.5], [332, 15.5]]) {
    bollardBodyList.push({ x: bx, y: Y_ROOF + 0.96, z: Z_MID + bz, sx: 0.20, sy: 0.78, sz: 0.20 });
    bollardGlowList.push({ x: bx, y: Y_ROOF + 1.15, z: Z_MID + bz, sx: 0.21, sy: 0.26, sz: 0.21 });
  }

  addInst(roof, new T.CylinderGeometry(0.5, 0.5, 1, 10), steelPostMat, pergolaColList, true);
  addInst(roof, new T.BoxGeometry(1, 1, 1), steelPostMat, pergolaBeamList, true);
  addInst(roof, new T.BoxGeometry(1, 1, 1), pergolaGlassMat, pergolaGlassList, false);
  addInst(roof, new T.BoxGeometry(1, 1, 1), timberMat, benchSeatList, true);
  addInst(roof, new T.BoxGeometry(1, 1, 1), timberMat, benchBackList, false);
  addInst(roof, new T.BoxGeometry(1, 1, 1), steelPostMat, benchLegList, false);
  addInst(roof, new T.CylinderGeometry(0.5, 0.5, 1, 8), steelPostMat, bollardBodyList, false);
  addInst(roof, new T.CylinderGeometry(0.5, 0.5, 1, 8), warmParkLampMat, bollardGlowList, false);

  // Slanted perimeter rooftop viewing balustrades
  const viewBalGlass = [];
  const viewBalPost = [];
  const viewBalRail = [];
  for (const [x0, x1] of [[-244, -196], [-145, -42], [-2, 104], [142, 248], [284, 336]]) {
    const cx = (x0 + x1) * 0.5, len = x1 - x0;
    for (const sgn of [-1, 1]) {
      const zb = Z_MID + sgn * 23.2;
      viewBalGlass.push({ x: cx, y: Y_ROOF + 0.72, z: zb, rx: sgn * 0.24, sx: len, sy: 1.28, sz: 0.07 });
      viewBalRail.push({ x: cx, y: Y_ROOF + 1.34, z: zb + sgn * 0.15, sx: len, sy: 0.11, sz: 0.13 });
      for (let xp = x0; xp <= x1; xp += 3.2) {
        viewBalPost.push({ x: xp, y: Y_ROOF + 0.72, z: zb, rx: sgn * 0.24, sx: 0.11, sy: 1.34, sz: 0.12 });
      }
    }
  }
  addInst(roof, new T.BoxGeometry(1, 1, 1), balustradeGlassMat, viewBalGlass, false);
  addInst(roof, new T.BoxGeometry(1, 1, 1), steelPostMat, viewBalPost, false);
  addInst(roof, new T.BoxGeometry(1, 1, 1), steelPostMat, viewBalRail, false);

  // =========================================================================
  // 8. WIDE 2-COLUMN ORANGE-FRAMED LCSD PARK MAP TOTEMS (28.jpg!)
  //    CRITICAL FIX: Moved CLEAR of every atrium canopy column (x = ax + 8.6, z = Z_MID + 10.6 -> >3.5m clear!)
  //    Left column: light-grey detailed park plan graphic; Right column: dark charcoal LCSD panel with verbatim
  //    "啟德郵輪碼頭公園 / Kai Tak Cruise Terminal Park" & clean visual legend blocks (zero unverified text!).
  // =========================================================================
  const parkTotemTex = hk.canvas(512, 640, (c, w, h) => {
    // Bold terracotta-orange LCSD outer monolith frame (28.jpg!)
    c.fillStyle = "#dc4f22";
    c.fillRect(0, 0, w, h);

    // LEFT COLUMN (44%): Light cool-grey rooftop park plan map graphic (28.jpg left!)
    const lx = 26, ly = 18, lw = 204, lh = h - 36;
    c.fillStyle = "#c8cdce";
    c.fillRect(lx, ly, lw, lh);
    // Blue Water Garden & twin skylight boxes
    c.fillStyle = "#4892bc";
    c.fillRect(lx + 72, ly + 42, 56, 108);
    c.fillStyle = "#dce2e4"; c.strokeStyle = "#566068"; c.lineWidth = 2;
    c.fillRect(lx + 68, ly + 18, 64, 34); c.strokeRect(lx + 68, ly + 18, 64, 34);
    c.fillRect(lx + 68, ly + 136, 64, 34); c.strokeRect(lx + 68, ly + 136, 64, 34);
    // Green Central Event Lawn & amphitheatre crescent
    c.fillStyle = "#4ca832";
    c.beginPath(); c.ellipse(lx + 158, ly + 332, 16, 68, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#987c5c";
    c.beginPath(); c.ellipse(lx + 42, ly + 332, 12, 54, 0, 0, Math.PI * 2); c.fill();
    // Red lift/escalator icon boxes along spine
    c.fillStyle = "#cf3b20";
    c.fillRect(lx + 74, ly + 214, 32, 28);
    c.fillRect(lx + 74, ly + 458, 32, 28);
    // Rain Plaza blue square
    c.fillStyle = "#4892bc";
    c.fillRect(lx + 76, ly + 506, 48, 38);
    // Green park tree dots framing the map plan (28.jpg left!)
    const rt = hk.rng(2828);
    for (let i = 0; i < 42; i++) {
      const tx = lx + 14 + rt() * (lw - 28);
      const ty = ly + 16 + rt() * (lh - 32);
      if (Math.abs(tx - (lx + lw * 0.5)) < 32 && ty > ly + 40 && ty < ly + 160) continue;
      c.fillStyle = rt() > 0.35 ? "#2e8a2c" : "#44a438";
      c.beginPath(); c.arc(tx, ty, 7 + rt() * 7, 0, Math.PI * 2); c.fill();
    }

    // RIGHT COLUMN (50%): Dark charcoal-slate LCSD directory panel (28.jpg right!)
    const rx = 248, ry = 18, rw = 238, rh = h - 36;
    c.fillStyle = "#3a454d";
    c.fillRect(rx, ry, rw, rh);
    // Simplified red/white LCSD emblem top center (28.jpg top-right!)
    c.fillStyle = "#d92b36";
    c.beginPath(); c.arc(rx + rw * 0.44, ry + 36, 18, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#ffffff"; c.lineWidth = 3;
    c.beginPath(); c.arc(rx + rw * 0.44, ry + 36, 13, 0.2, 2.6); c.stroke();
    // Verbatim verified bilingual park title
    c.fillStyle = "#f2f4f6";
    c.textAlign = "center";
    c.font = 'bold 25px "Noto Sans CJK TC","PingFang TC",sans-serif';
    c.fillText("啟德郵輪碼頭公園", rx + rw * 0.5, ry + 86);
    c.font = "bold 14px Arial,sans-serif";
    c.fillText("Kai Tak Cruise Terminal Park", rx + rw * 0.5, ry + 110);
    // Crisp white header divider & visual legend rows (NO unverified text!)
    c.fillStyle = "rgba(255,255,255,0.75)";
    c.fillRect(rx + 16, ry + 124, rw - 32, 2);
    for (let row = 0; row < 10; row++) {
      const y0 = ry + 146 + row * 36;
      if (row === 3 || row === 6) {
        c.fillStyle = "rgba(255,255,255,0.45)";
        c.fillRect(rx + 16, y0 - 8, rw - 32, 1.5);
      }
      c.strokeStyle = "#dfe4e8"; c.lineWidth = 1.5;
      c.strokeRect(rx + 18, y0, 18, 18);
      c.fillStyle = "rgba(232,236,240,0.78)";
      c.fillRect(rx + 46, y0 + 2, 76 + (row % 3) * 28, 6);
      c.fillStyle = "rgba(188,196,204,0.58)";
      c.fillRect(rx + 46, y0 + 12, 92 + ((row + 1) % 3) * 24, 4);
    }
    // Bottom amenity icon squares (red lift/escalator + dark WC blocks, 28.jpg bottom-right!)
    c.fillStyle = "#d94624";
    c.fillRect(rx + 18, ry + 520, 22, 22);
    c.fillRect(rx + 18, ry + 548, 22, 22);
    c.fillStyle = "#1c242a";
    c.fillRect(rx + 18, ry + 576, 22, 20);
    c.fillStyle = "rgba(220,226,232,0.72)";
    c.fillRect(rx + 48, ry + 526, 84, 8);
    c.fillRect(rx + 48, ry + 554, 96, 8);
    c.fillRect(rx + 48, ry + 581, 110, 8);
  });
  const parkTotemMat = new T.MeshStandardMaterial({ map: parkTotemTex, roughness: 0.42 });

  // Placed strictly CLEAR of all columns (columns sit at ax ± aw*0.44, z = Z_MID ± az*0.45!)
  const totemPositions = [[-157.5, 10.2], [-13.5, 10.2], [131.5, 10.2], [274.5, 9.6]];
  for (const [tx, tz] of totemPositions) {
    const totem = new T.Mesh(new T.BoxGeometry(1.86, 2.38, 0.24), [
      orangeAccentMat, orangeAccentMat, orangeAccentMat, orangeAccentMat, parkTotemMat, parkTotemMat,
    ]);
    totem.position.set(tx, Y_ROOF + 1.19, Z_MID + tz);
    roof.add(totem);
  }

  // Green LCSD park litter bins placed cleanly beside walkways (06.jpg!)
  const binGreenMat = new T.MeshStandardMaterial({ color: 0x20743c, roughness: 0.54 });
  const parkBinList = [];
  for (const bx of [-152, -34, -10, 112, 136, 256]) {
    parkBinList.push({ x: bx, y: Y_ROOF + 0.46, z: Z_MID + 14.2, sx: 0.48, sy: 0.92, sz: 0.42 });
    parkBinList.push({ x: bx, y: Y_ROOF + 0.46, z: Z_MID - 14.2, sx: 0.48, sy: 0.92, sz: 0.42 });
  }
  addInst(roof, new T.BoxGeometry(1, 1, 1), binGreenMat, parkBinList, false);

  // =========================================================================
  // 9. LUSH BOTANICAL PLANTING: HK_PROPS.garden (tall slender bare-trunk trees) +
  //    HK_PROPS.grove (wall-to-wall velvety purple Loropetalum, bright light-green & spiky striped variegated shrub beds!)
  //    Verified against 02.jpg (2020-12 aerial), 34.jpg (2016-06 Event Lawn), 33.jpg (steps) & 06.jpg (walkway)!
  //    - Tall slender tropical trees ("airy", "feather", "slim" — ZERO bulky dark "big" or brown "olive" balls!)
  //      with clearly visible tall slender pale bare trunks (base 0.56..0.64) & narrow airy fresh sunlit green crowns!
  //    - Wall-to-wall dense shrub beds via grove.cover + grove.shrubs filling NW corners, Water Garden island,
  //      ALL 6 perimeter berms, Central Event Lawn borders, and Court C Park Plaza beds -> ZERO bare planter slabs!
  // =========================================================================
  const g = window.HK_PROPS.garden({ group: parkGarden, seed: "kaitak-cruise-rooftop-park" });
  const gr = window.HK_PROPS.grove({ group: parkGarden, seed: "kaitak-cruise-park-shrubs" }, detail);
  const rng = hk.rng(20130612);
  const treeKinds = ["airy", "airy", "feather", "airy", "slim"];
  let treeIdx = 0;

  function plantParkTree(x, y, z, h, spread, baseOverride) {
    const kind = treeKinds[treeIdx++ % treeKinds.length];
    g.broadleaf(x, y, z, h, {
      kind,
      spread: spread ?? h * (0.34 + rng() * 0.08),
      base: baseOverride ?? (0.56 + rng() * 0.08),
      stems: 1,
      seed: 1000 + treeIdx * 17,
    });
  }

  // Helper: map style names to authentic HK_PROPS.grove kinds & subtle photo-matched tints
  // (deep velvety plum Loropetalum "purple", bright sunlit "light", spiky green-white "striped", lush "green")
  const SHRUB_STYLE = {
    burgundy:   { kind: "purple",  tint: [0.92, 0.84, 0.86] },
    lime:       { kind: "light",   tint: [1.06, 1.10, 0.88] },
    variegated: { kind: "striped", tint: [1.08, 1.08, 1.02] },
    green:      { kind: "green",   tint: [0.96, 1.04, 0.88] },
  };
  function plantBank(pts, height, width, style, seed) {
    const s = SHRUB_STYLE[style] || SHRUB_STYLE.green;
    gr.shrubs(pts, { height, width, kind: s.kind, tint: s.tint, seed });
  }
  function plantCover(polyXZ, y, height, style, density, seed) {
    const s = SHRUB_STYLE[style] || SHRUB_STYLE.green;
    gr.cover(polyXZ, { y, height, kind: s.kind, density, tint: s.tint, seed });
  }

  // A. Dense tall slender tropical tree groves & wall-to-wall purple + bright light-green shrub beds across ALL 3 Courts (02.jpg!)
  // Every plantCover sits >= 0.04m above underlying lawnMat top (soil at +0.055m > 0.025m flicker gap -> ZERO flicker!),
  // and lean densities keep total close model cleanly below 600k triangles!
  let mSeed = 1;
  for (const [x0, x1] of courtSpans) {
    const isCentral = (x0 > -10 && x0 < 10);
    const cx = (x0 + x1) * 0.5;
    const rx = (x1 - x0) * 0.44;
    // NE berm lawnMat top = Y_ROOF + 0.56 -> cover y = Y_ROOF + 0.60 (soil at +0.615, gap=5.5cm!)
    plantCover(lenticularPts(cx, Z_MID - 21.4, rx - 0.8, 3.4, 18, 0.72), Y_ROOF + 0.60, 0.64, "lime", 0.07, 10 + mSeed++);
    plantBank([[x0 + 10, Y_ROOF + 0.56, Z_MID - 20.9], [cx - 14, Y_ROOF + 0.56, Z_MID - 21.0]], 1.18, 1.50, "burgundy", 20 + mSeed++);
    plantBank([[cx - 10, Y_ROOF + 0.56, Z_MID - 21.2], [cx + 12, Y_ROOF + 0.56, Z_MID - 21.2]], 1.22, 1.50, "green", 30 + mSeed++);
    plantBank([[cx + 16, Y_ROOF + 0.56, Z_MID - 21.0], [x1 - 10, Y_ROOF + 0.56, Z_MID - 20.9]], 1.15, 1.50, "burgundy", 40 + mSeed++);
    for (let x = x0 + 9.0; x <= x1 - 9.0; x += 11.2) {
      const hNe = 6.2 + rng() * 1.9;
      plantParkTree(x + (rng() - 0.5) * 1.4, Y_ROOF + 0.56, Z_MID - 21.8 + (rng() - 0.5) * 0.7, hNe, hNe * (0.36 + rng() * 0.06), 0.58 + rng() * 0.06);
    }

    // SW berm lawnMat top = Y_ROOF + 0.52 -> cover y = Y_ROOF + 0.56 (soil at +0.575, gap=5.5cm!)
    if (!isCentral) {
      plantCover(lenticularPts(cx, Z_MID + 21.2, rx - 0.8, 3.1, 18, 0.72), Y_ROOF + 0.56, 0.58, "green", 0.07, 60 + mSeed++);
      plantBank([[x0 + 10, Y_ROOF + 0.52, Z_MID + 20.8], [cx - 8, Y_ROOF + 0.52, Z_MID + 21.0]], 1.08, 1.50, "lime", 70 + mSeed++);
      plantBank([[cx - 4, Y_ROOF + 0.52, Z_MID + 21.2], [x1 - 10, Y_ROOF + 0.52, Z_MID + 20.8]], 1.12, 1.50, "burgundy", 75 + mSeed++);
      for (let x = x0 + 9.5; x <= x1 - 9.5; x += 11.6) {
        const hSw = 6.0 + rng() * 1.8;
        plantParkTree(x + (rng() - 0.5) * 1.4, Y_ROOF + 0.52, Z_MID + 21.6 + (rng() - 0.5) * 0.6, hSw, hSw * (0.36 + rng() * 0.06), 0.58 + rng() * 0.06);
      }
    } else {
      plantParkTree(97.0, Y_ROOF + 0.52, Z_MID + 21.6, 6.2, 2.4, 0.58);
    }
  }

  // Lush continuous waist-high planter bed lining NE covered walkway in 06.jpg (lawnMat top = Y_ROOF + 0.36 -> cover y = Y_ROOF + 0.40!)
  makePlanMesh([[80.0, Z_MID - 19.6], [105.0, Z_MID - 19.6], [105.0, Z_MID - 16.0], [80.0, Z_MID - 16.0]], Y_ROOF, 0.32, stoneCurbMat, roof);
  makePlanMesh([[80.5, Z_MID - 19.2], [104.5, Z_MID - 19.2], [104.5, Z_MID - 16.4], [80.5, Z_MID - 16.4]], Y_ROOF + 0.04, 0.32, lawnMat, parkGarden);
  plantCover([[81.0, Z_MID - 19.0], [104.0, Z_MID - 19.0], [104.0, Z_MID - 16.7], [81.0, Z_MID - 16.7]], Y_ROOF + 0.40, 0.58, "lime", 0.16, 810);
  plantBank([[81.5, Y_ROOF + 0.38, Z_MID - 18.3], [91.5, Y_ROOF + 0.38, Z_MID - 18.3]], 1.05, 1.45, "green", 820);
  plantBank([[92.0, Y_ROOF + 0.38, Z_MID - 18.3], [96.5, Y_ROOF + 0.38, Z_MID - 18.3]], 1.12, 1.45, "burgundy", 825);
  plantBank([[97.0, Y_ROOF + 0.38, Z_MID - 18.3], [103.5, Y_ROOF + 0.38, Z_MID - 18.3]], 1.02, 1.45, "lime", 830);
  plantBank([[81.5, Y_ROOF + 0.38, Z_MID - 17.0], [103.5, Y_ROOF + 0.38, Z_MID - 17.0]], 0.72, 1.05, "variegated", 840);

  // B. Court A (Water Garden — lawnMat top = Y_ROOF + 0.39, wgRim spans z=Z_MID±8.9 top=Y_ROOF+0.43 -> start covers cleanly outside z=Z_MID±9.05 -> ZERO flicker!)
  plantCover([[-131, Z_MID - 12.6], [-56, Z_MID - 12.6], [-62, Z_MID - 9.05], [-125, Z_MID - 9.05]], Y_ROOF + 0.43, 0.65, "lime", 0.10, 401);
  plantCover([[-131, Z_MID + 9.05], [-56, Z_MID + 9.05], [-62, Z_MID + 12.6], [-125, Z_MID + 12.6]], Y_ROOF + 0.43, 0.65, "green", 0.10, 402);
  plantCover([[-139, Z_MID - 7.8], [-131.6, Z_MID - 10.2], [-131.6, Z_MID + 10.2], [-139, Z_MID + 7.8]], Y_ROOF + 0.43, 0.68, "burgundy", 0.11, 403);
  plantCover([[-55.4, Z_MID - 10.2], [-48, Z_MID - 7.8], [-48, Z_MID + 7.8], [-55.4, Z_MID + 10.2]], Y_ROOF + 0.43, 0.68, "lime", 0.11, 404);
  plantCover([[-131.5, Z_MID - 9.0], [-116.5, Z_MID - 9.0], [-116.5, Z_MID - 5.5], [-131.5, Z_MID - 5.5]], Y_ROOF + 0.43, 0.56, "green", 0.10, 405);
  plantCover([[-131.5, Z_MID + 5.5], [-116.5, Z_MID + 5.5], [-116.5, Z_MID + 9.0], [-131.5, Z_MID + 9.0]], Y_ROOF + 0.43, 0.56, "lime", 0.10, 406);
  plantCover([[-70.5, Z_MID - 9.0], [-55.5, Z_MID - 9.0], [-55.5, Z_MID - 5.5], [-70.5, Z_MID - 5.5]], Y_ROOF + 0.43, 0.56, "burgundy", 0.10, 407);
  plantCover([[-70.5, Z_MID + 5.5], [-55.5, Z_MID + 5.5], [-55.5, Z_MID + 9.0], [-70.5, Z_MID + 9.0]], Y_ROOF + 0.43, 0.56, "green", 0.10, 408);
  plantBank([[-133, Y_ROOF + 0.40, Z_MID - 8.2], [-115, Y_ROOF + 0.40, Z_MID - 11.4], [-93.5, Y_ROOF + 0.40, Z_MID - 12.2], [-72, Y_ROOF + 0.40, Z_MID - 11.4], [-54, Y_ROOF + 0.40, Z_MID - 8.2]], 1.08, 1.50, "lime", 410);
  plantBank([[-116, Y_ROOF + 0.40, Z_MID - 10.6], [-94, Y_ROOF + 0.40, Z_MID - 11.2]], 1.15, 1.48, "burgundy", 412);
  plantBank([[-133, Y_ROOF + 0.40, Z_MID + 8.2], [-115, Y_ROOF + 0.40, Z_MID + 11.4], [-93.5, Y_ROOF + 0.40, Z_MID + 12.2], [-72, Y_ROOF + 0.40, Z_MID + 11.4], [-54, Y_ROOF + 0.40, Z_MID + 8.2]], 1.08, 1.50, "green", 416);
  plantBank([[-112, Y_ROOF + 0.40, Z_MID + 10.6], [-88, Y_ROOF + 0.40, Z_MID + 11.4]], 1.14, 1.48, "burgundy", 418);
  for (const [tx, tz] of [
    [-133, -7.8], [-112, -11.4], [-90, -12.0], [-68, -11.0],
    [-133,  7.8], [-110,  11.4], [-86,  12.0], [-64,  10.8],
  ]) {
    const th = 5.8 + rng() * 1.6;
    plantParkTree(tx, Y_ROOF + 0.40, Z_MID + tz, th, th * 0.36, 0.56);
  }

  // C. Court B (Central Event Lawn — EXACT 34.jpg, 33.jpg & 02.jpg!):
  const neLawnLow = [], neLawnMid = [], neLawnPurpA = [], neLawnPurpB = [];
  for (let x = 15.5; x <= 93.0; x += 2.8) {
    const t = Math.min(1.0, (x - 15.5) / 56.0);
    const zL = Z_MID - 5.0 - 5.4 * Math.sin(t * Math.PI * 0.72);
    neLawnLow.push([x, Y_ROOF + 0.34, zL + 1.25]);
    neLawnMid.push([x, Y_ROOF + 0.34, zL - 0.35]);
    if (x >= 28 && x <= 42) neLawnPurpA.push([x, Y_ROOF + 0.34, zL - 0.25]);
    if (x >= 63 && x <= 77) neLawnPurpB.push([x, Y_ROOF + 0.34, zL - 0.15]);
  }
  plantBank(neLawnLow, 0.68, 1.45, "variegated", 545);
  plantBank(neLawnMid, 1.28, 1.55, "lime", 560);
  if (neLawnPurpA.length > 1) plantBank(neLawnPurpA, 1.36, 1.48, "burgundy", 562);
  if (neLawnPurpB.length > 1) plantBank(neLawnPurpB, 1.32, 1.48, "burgundy", 564);

  for (let x = 18.0; x <= 81.5; x += 5.8) {
    const t = Math.min(1.0, (x - 15.5) / 56.0);
    const zTreeRaw = Z_MID - 7.3 - 5.4 * Math.sin(t * Math.PI * 0.72);
    // Keep strictly inside lenticular lawn bed & >= 2.6m clear of the curved NE pergola canopy (06.jpg!)
    const zPergClear = Z_MID - 6.8 - 11.4 * Math.sin(((x + 2.0) / 107.0) * Math.PI) + 2.8;
    const uLawn = (x - 51.5) / 46.5;
    const zLawnClear = Z_MID - 0.8 - Math.sqrt(Math.max(0.04, 1 - uLawn * uLawn)) * 12.6 + 1.2;
    const zTree = Math.max(zTreeRaw, zPergClear, zLawnClear);
    const hTree = 6.4 + ((Math.round(x) * 7) % 5) * 0.45;
    plantParkTree(x, Y_ROOF + 0.34, zTree, hTree, hTree * 0.34, 0.60);
  }

  const swCrestPurp = [], swCrestEdge = [];
  for (let x = 53.5; x <= 95.5; x += 2.5) {
    const t = Math.max(0, (x - 53.5) / 42.0);
    const zCrest = Z_MID + 8.4 - 4.2 * t * t;
    swCrestEdge.push([x, Y_ROOF + 0.34, zCrest - 1.50]);
    swCrestPurp.push([x, Y_ROOF + 0.34, zCrest + 0.15]);
  }
  plantBank(swCrestEdge, 0.74, 1.45, "variegated", 940);
  plantBank(swCrestPurp, 1.48, 1.75, "burgundy", 910);
  plantBank([[91.5, Y_ROOF + 0.34, Z_MID - 6.8], [94.8, Y_ROOF + 0.34, Z_MID - 2.6], [95.2, Y_ROOF + 0.34, Z_MID + 1.2], [93.8, Y_ROOF + 0.34, Z_MID + 4.8]], 1.26, 1.50, "lime", 975);
  plantBank([[90.5, Y_ROOF + 0.34, Z_MID - 4.5], [93.6, Y_ROOF + 0.34, Z_MID - 0.5], [93.0, Y_ROOF + 0.34, Z_MID + 3.0]], 0.78, 1.45, "variegated", 978);

  for (const [tx, tz, th] of [
    [66.5, Z_MID + 9.4, 6.8], [73.0, Z_MID + 9.2, 7.4], [79.5, Z_MID + 8.4, 6.8],
    [85.5, Z_MID + 6.4, 7.6], [90.5, Z_MID + 3.2, 7.0], [94.8, Z_MID - 0.4, 7.4], [95.0, Z_MID - 4.0, 6.8],
  ]) {
    plantParkTree(tx, Y_ROOF + 0.34, tz, th, th * 0.34, 0.62);
  }

  const fgEdge = [], fgPurp = [];
  for (let x = 15.5; x <= 27.0; x += 2.4) {
    const t = (x - 15.5) / 11.5;
    const zR = Z_MID + 1.5 + 4.8 * t;
    fgEdge.push([x, Y_ROOF + 0.34, zR - 1.15]);
    fgPurp.push([x, Y_ROOF + 0.34, zR + 0.65]);
  }
  plantBank(fgEdge, 0.74, 1.45, "variegated", 575);
  plantBank(fgPurp, 1.48, 1.65, "burgundy", 570);
  for (const [tx, tz, th] of [
    [19.5, Z_MID + 7.4, 6.6], [23.5, Z_MID + 9.2, 7.4], [25.8, Z_MID + 12.6, 6.8],
  ]) {
    plantParkTree(tx, Y_ROOF + 0.34, tz, th, th * 0.36, 0.60);
  }

  // 3) 33.jpg Amphitheatre Steps left variegated border & right continuous trimmed low green hedge
  plantBank([[11.5, Y_ROOF + 0.24, Z_MID + 13.4], [21.5, Y_ROOF + 0.24, Z_MID + 13.6], [31.5, Y_ROOF + 0.24, Z_MID + 13.8]], 0.70, 1.45, "variegated", 580);
  plantBank([[11.5, Y_ROOF + 0.30, Z_MID + 11.8], [21.5, Y_ROOF + 0.30, Z_MID + 11.8], [31.5, Y_ROOF + 0.30, Z_MID + 12.0]], 1.18, 1.48, "lime", 585);
  plantBank([[6.0, Y_ROOF + 0.40, Z_MID + 19.45], [52.0, Y_ROOF + 0.40, Z_MID + 19.45], [98.0, Y_ROOF + 0.40, Z_MID + 19.45]], 0.80, 1.50, "green", 592);
  plantBank([[6.0, Y_ROOF + 0.44, Z_MID + 21.15], [52.0, Y_ROOF + 0.44, Z_MID + 21.15], [98.0, Y_ROOF + 0.44, Z_MID + 21.15]], 0.90, 1.50, "lime", 602);

  // D. North Terrace (lawnMat top = Y_ROOF + 0.52 -> cover y = Y_ROOF + 0.56, gap=5.5cm -> ZERO flicker!)
  plantCover([[-228.0, Z_MID - 22.0], [-197.0, Z_MID - 22.0], [-197.0, Z_MID - 18.8], [-228.0, Z_MID - 17.3]], Y_ROOF + 0.56, 0.62, "lime", 0.08, 615);
  plantCover([[-228.0, Z_MID + 17.3], [-197.0, Z_MID + 18.8], [-197.0, Z_MID + 21.8], [-228.0, Z_MID + 21.8]], Y_ROOF + 0.56, 0.62, "green", 0.08, 616);
  plantBank([[-227, Y_ROOF + 0.52, Z_MID - 19.8], [-198, Y_ROOF + 0.52, Z_MID - 20.2]], 1.12, 1.50, "lime", 620);
  plantBank([[-227, Y_ROOF + 0.52, Z_MID + 19.8], [-198, Y_ROOF + 0.52, Z_MID + 20.2]], 1.12, 1.50, "burgundy", 660);
  for (let x = -225; x <= -200; x += 10.5) {
    plantParkTree(x, Y_ROOF + 0.52, Z_MID - 20.0, 5.8 + rng() * 1.4, 2.2, 0.58);
    plantParkTree(x, Y_ROOF + 0.52, Z_MID + 20.0, 5.6 + rng() * 1.4, 2.2, 0.58);
  }

  // E. Court C (Park Plaza — lawnMat top = Y_ROOF + 0.54 -> cover y = Y_ROOF + 0.58, gap=5.5cm -> ZERO flicker!)
  for (const bx of [166.5, 226.5]) {
    plantCover(lenticularPts(bx, Z_MID, 14.6, 9.4, 18), Y_ROOF + 0.58, 0.65, bx < 200 ? "lime" : "green", 0.08, 700 + Math.round(bx));
    plantBank([[bx - 11, Y_ROOF + 0.55, Z_MID - 5.5], [bx, Y_ROOF + 0.55, Z_MID - 7.0], [bx + 11, Y_ROOF + 0.55, Z_MID - 5.5]], 1.15, 1.50, "burgundy", 710 + Math.round(bx));
    plantBank([[bx - 11, Y_ROOF + 0.55, Z_MID + 5.5], [bx, Y_ROOF + 0.55, Z_MID + 7.0], [bx + 11, Y_ROOF + 0.55, Z_MID + 5.5]], 1.12, 1.50, "lime", 720 + Math.round(bx));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const sx = bx + Math.cos(a) * 9.2;
      const sz = Z_MID + Math.sin(a) * 5.6;
      const th = 5.8 + rng() * 1.6;
      plantParkTree(sx, Y_ROOF + 0.55, sz, th, th * 0.36, 0.56);
    }
  }
  for (const [tx, tz] of [
    [154, -11.5], [178, -12.0], [216, -12.0], [240, -11.2],
    [154, 11.5],  [178, 12.0],  [216, 12.0],  [240, 11.2],
  ]) {
    plantParkTree(tx, Y_ROOF + 0.28, Z_MID + tz, 5.8 + rng() * 1.4, 2.2, 0.58);
  }
  plantBank([[150, Y_ROOF + 0.28, Z_MID - 12.0], [180, Y_ROOF + 0.28, Z_MID - 12.0]], 1.02, 1.50, "lime", 791);
  plantBank([[212, Y_ROOF + 0.28, Z_MID - 12.0], [242, Y_ROOF + 0.28, Z_MID - 12.0]], 1.02, 1.50, "green", 792);
  plantBank([[150, Y_ROOF + 0.28, Z_MID + 12.0], [180, Y_ROOF + 0.28, Z_MID + 12.0]], 1.02, 1.50, "green", 793);
  plantBank([[212, Y_ROOF + 0.28, Z_MID + 12.0], [242, Y_ROOF + 0.28, Z_MID + 12.0]], 1.02, 1.50, "burgundy", 794);

  // Bake all rooftop park greenery (trees via garden, dense wall-to-wall shrub carpets via grove)!
  g.plant("rooftop_park");
  gr.plant("rooftop_park_shrubs");
};
