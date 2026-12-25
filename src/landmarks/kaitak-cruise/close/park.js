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
  const { T, hk, groups, mats, consts } = ctx;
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
  // Fill continuous olive-green garden turf directly behind the west approach kerb so granite paving stays strictly on the walkway side!
  makePlanMesh([[9.5, Z_MID + 9.5], [33.5, Z_MID + 10.5], [32.2, Z_MID + 15.6], [9.5, Z_MID + 14.8]], Y_ROOF + 0.02, 0.22, lawnMat, parkGarden);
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
  // 4. COURT C: PARK PLAZA & RAIN PLAZA (x=+142..+250, 02.jpg upper!)
  // =========================================================================
  makePlanMesh(lenticularPts(196.5, Z_MID, 46.5, 14.0, 28), Y_ROOF, 0.22, stoneCurbMat, roof);
  makePlanMesh(lenticularPts(196.5, Z_MID, 45.6, 13.2, 28), Y_ROOF + 0.04, 0.22, parkPaveMat, roof);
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
    color: 0xb6ccd4, roughness: 0.22, metalness: 0.14, transparent: true, opacity: 0.62, side: T.DoubleSide,
  });
  const wellCorridorTex = hk.canvas(512, 256, (c, w, h) => {
    // Illuminated lower-level L2 corridor curtain walls visible inside sunken atrium well (11.jpg!)
    c.fillStyle = "#3a4248";
    c.fillRect(0, 0, w, h);
    // Warm-lit lower glazed corridor lobby bays
    for (let x = 8; x < w; x += 64) {
      const g = c.createLinearGradient(0, 32, 0, h - 18);
      g.addColorStop(0.0, "#d4c8ae");
      g.addColorStop(0.35, "#8a989e");
      g.addColorStop(0.75, "#5c6870");
      g.addColorStop(1.0, "#464e54");
      c.fillStyle = g;
      c.fillRect(x, 28, 56, h - 42);
      // Warm interior lobby ceiling light strip
      c.fillStyle = "#fff1cc";
      c.fillRect(x + 8, 38, 40, 6);
    }
    // Dark structural slab fascia & gunmetal mullions (11.jpg!)
    c.fillStyle = "#485058";
    c.fillRect(0, 0, w, 24);
    c.fillRect(0, h - 16, w, 16);
    c.fillRect(0, Math.round(h * 0.48), w, 12);
    for (let x = 0; x <= w; x += 64) c.fillRect(x - 3, 0, 6, h);
  });
  wellCorridorTex.wrapS = wellCorridorTex.wrapT = T.RepeatWrapping;
  wellCorridorTex.repeat.set(2, 1);
  const wellWallMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    map: wellCorridorTex,
    emissive: new T.Color(0xffe0a8),
    emissiveIntensity: 0.22,
    roughness: 0.34,
    metalness: 0.22,
  });
  const wellFloorTex = hk.canvas(256, 256, (c, w, h) => {
    // Warm light-beige/grey terrazzo lower concourse floor (11.jpg bottom-right!)
    c.fillStyle = "#c2bab0";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(1111);
    for (let y = 0; y < h; y += 32) {
      for (let x = 0; x < w; x += 32) {
        const d = Math.floor((r() - 0.5) * 14);
        c.fillStyle = `rgb(${194 + d},${186 + d},${174 + d})`;
        c.fillRect(x + 1, y + 1, 30, 30);
      }
    }
    c.strokeStyle = "rgba(88,82,74,0.34)";
    c.lineWidth = 2;
    for (let i = 0; i <= w; i += 32) {
      c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke();
      c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke();
    }
  });
  wellFloorTex.wrapS = wellFloorTex.wrapT = T.RepeatWrapping;
  wellFloorTex.repeat.set(4, 3);
  const wellFloorMat = new T.MeshStandardMaterial({
    color: 0xffffff, map: wellFloorTex, emissive: new T.Color(0xffe4b8), emissiveIntensity: 0.26, roughness: 0.52,
  });
  const liftDoorMat = new T.MeshStandardMaterial({ color: 0xc2c8ce, roughness: 0.26, metalness: 0.65 });
  const rubberHandrailMat = new T.MeshStandardMaterial({ color: 0x1c2024, roughness: 0.55, metalness: 0.15 });
  const stairTreadMat = new T.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.68, metalness: 0.22 });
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

    // Continuous solid stair soffit slab + twin gunmetal side stringer beams (ZERO floating gaps!)
    const soffit = new T.Mesh(new T.BoxGeometry(diag + 0.2, 0.32, width), steelPostMat);
    soffit.position.set(mx, my - 0.22, zCenter);
    soffit.rotation.z = slope;
    roof.add(soffit);
    for (const sz of [-width * 0.5, width * 0.5]) {
      const stringer = new T.Mesh(new T.BoxGeometry(diag + 0.25, 0.44, 0.14), steelPostMat);
      stringer.position.set(mx, my - 0.10, zCenter + sz);
      stringer.rotation.z = slope;
      // Frosted-glass balustrade & brushed-stainless top handrail flush with flight slope (stays cleanly inside well!)
      const glass = new T.Mesh(new T.BoxGeometry(diag, 0.92, 0.05), frostedGlassMat);
      glass.position.set(mx, my + 0.54, zCenter + sz);
      glass.rotation.z = slope;
      const rail = new T.Mesh(new T.BoxGeometry(diag + 0.1, 0.07, 0.09), corniceSilverMat);
      rail.position.set(mx, my + 1.02, zCenter + sz);
      rail.rotation.z = slope;
      roof.add(stringer, glass, rail);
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
      const wSide = new T.Mesh(new T.BoxGeometry(wellW, 6.8, 0.26), wellWallMat);
      wSide.position.set(ax, Y_L2 + 3.5, Z_MID + sgn * (wellD * 0.5 + 0.13));
      const wEnd = new T.Mesh(new T.BoxGeometry(0.26, 6.8, wellD), wellWallMat);
      wEnd.position.set(ax + sgn * (wellW * 0.5 + 0.13), Y_L2 + 3.5, Z_MID);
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
    // Intermediate cantilevered steel & terrazzo landing deck + frosted glass U-guard (11.jpg center!)
    const landDeck = new T.Mesh(new T.BoxGeometry(2.6, 0.36, 4.7), steelPostMat);
    landDeck.position.set(ax + 0.7, yMid - 0.18, Z_MID - 2.0);
    const landTop = new T.Mesh(new T.BoxGeometry(2.45, 0.06, 4.55), wellFloorMat);
    landTop.position.set(ax + 0.7, yMid + 0.02, Z_MID - 2.0);
    const landGlassE = new T.Mesh(new T.BoxGeometry(0.06, 1.02, 4.6), frostedGlassMat);
    landGlassE.position.set(ax + 1.98, yMid + 0.52, Z_MID - 2.0);
    const landRailE = new T.Mesh(new T.BoxGeometry(0.10, 0.08, 4.7), corniceSilverMat);
    landRailE.position.set(ax + 1.98, yMid + 1.04, Z_MID - 2.0);
    const landGlassS = new T.Mesh(new T.BoxGeometry(2.6, 1.02, 0.06), frostedGlassMat);
    landGlassS.position.set(ax + 0.7, yMid + 0.52, Z_MID + 0.32);
    const landGlassN = landGlassS.clone();
    landGlassN.position.z = Z_MID - 4.32;
    const landCol = new T.Mesh(new T.BoxGeometry(0.28, 3.6, 0.28), steelPostMat);
    landCol.position.set(ax + 1.85, Y_L2 + 1.9, Z_MID - 2.0);
    roof.add(landDeck, landTop, landGlassE, landRailE, landGlassS, landGlassN, landCol);
    // Lower flight: mid-landing (ax - 0.6, y = 15.28) -> L2 concourse floor (ax - 7.0, y = 11.98) along z = Z_MID - 0.8
    addGroundedStairFlight(ax - 0.6, yMid, ax - 7.0, Y_L2 + 0.38, Z_MID - 0.8, 2.05, 11);

    // C. Clean Grounded Glass-Sided Escalator (z = Z_MID + 3.2, anchored smoothly with horizontal entry/exit plates — ZERO poking flaps!)
    const escXTop = ax + 5.8, escXBot = ax - 4.6;
    const escYTop = Y_ROOF - 0.02, escYBot = Y_L2 + 0.38;
    const escDx = escXBot - escXTop, escDy = escYBot - escYTop;
    const escDiag = Math.hypot(escDx, escDy);
    const escSlope = Math.atan2(escDy, escDx);
    const escMx = (escXTop + escXBot) * 0.5, escMy = (escYTop + escYBot) * 0.5;
    // Brushed stainless steel escalator truss body + dark recessed step channel
    const escTruss = new T.Mesh(new T.BoxGeometry(escDiag, 0.88, 1.85), corniceSilverMat);
    escTruss.position.set(escMx, escMy - 0.44, Z_MID + 3.2);
    escTruss.rotation.z = escSlope;
    const escSteps = new T.Mesh(new T.BoxGeometry(escDiag - 0.2, 0.14, 1.38), stairTreadMat);
    escSteps.position.set(escMx, escMy + 0.02, Z_MID + 3.2);
    escSteps.rotation.z = escSlope;
    // Horizontal top & bottom comb landing plates seated cleanly flush with deck & lower floor!
    const escTopPlate = new T.Mesh(new T.BoxGeometry(1.9, 0.36, 1.85), corniceSilverMat);
    escTopPlate.position.set(ax + 6.7, Y_ROOF - 0.18, Z_MID + 3.2);
    const escBotPlate = new T.Mesh(new T.BoxGeometry(1.9, 0.36, 1.85), corniceSilverMat);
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
  // 9. LUSH BOTANICAL PLANTING VIA HK_PROPS.garden (02.jpg, 06.jpg, 33.jpg, 34.jpg!)
  //    - ZERO spiky dead-brown grass clumps! Uses lush broadleaf "box" rosettes for rich green,
  //      green-white variegated, and deep burgundy-plum Loropetalum shrub cushions!
  //    - Denser tropical broadleaf tree canopies matching 02.jpg (2020-12)!
  //    - Strictly inset inside planter beds & >= 2.5m clear of pergola beams (ZERO branch/leaf clipping!)
  //    - All inside parkGarden (child of roof -> terrain 0/0, only 2 draw calls!)
  // =========================================================================
  const g = window.HK_PROPS.garden({ group: parkGarden, seed: "kaitak-cruise-rooftop-park" });
  const rng = hk.rng(20130612);
  const treeKinds = ["olive", "big", "feather", "airy", "olive"];
  let treeIdx = 0;

  function plantParkTree(x, y, z, h, spread) {
    const kind = treeKinds[treeIdx++ % treeKinds.length];
    g.broadleaf(x, y, z, h, {
      kind,
      spread: spread ?? h * (0.76 + rng() * 0.22),
      base: 0.28 + rng() * 0.08,
      stems: rng() > 0.65 ? 2 : 1,
      seed: 1000 + treeIdx * 13,
    });
  }

  // Lush dense rounded waist-high broadleaf shrub mounds using "box" foliage cards (NO spiky brown grass!)
  // Styles: "green" (emerald broadleaf), "lime" (bright fresh green), "variegated" (green-white foliage),
  //         "burgundy" (rich deep plum-burgundy Loropetalum per 34.jpg!), "flowers" (white/blue blooming drift)
  function plantMound(x, y, z, rx, rz, h, style = "green", seed = 1) {
    const r = g.near("mound-" + seed);
    if (style === "flowers") {
      for (let i = 0; i < Math.max(4, Math.round(rx * 2.2)); i++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r());
        g.clump(x + Math.cos(a) * rx * d * 0.72, y, z + Math.sin(a) * rz * d * 0.72, i % 2 === 0 ? "white" : "blue", h * (0.78 + r() * 0.28), {
          count: 3, wide: 1.25, tint: [1.04, 1.04, 1.08], seed: seed * 41 + i,
        });
      }
      return;
    }
    const palette = {
      green:      [0.82, 1.08, 0.74],
      lime:       [1.06, 1.24, 0.74],
      variegated: [2.05, 1.85, 2.35],  // bright silvery-cream & light-green variegated border foliage (33.jpg & 34.jpg!)
      burgundy:   [2.25, 0.36, 1.85],  // rich luminous plum-burgundy Loropetalum cushion (紅繼木, 34.jpg!)
    }[style] || [0.88, 1.08, 0.78];

    // Dense plump multi-layer foliage dome (34-44 cards) so waist-high shrub banks read lush & continuous!
    const nCards = Math.min(44, Math.max(20, Math.round(rx * rz * 7.8)));
    for (let i = 0; i < nCards; i++) {
      const a = r() * Math.PI * 2, d = Math.pow(r(), 0.58);
      const px = Math.cos(a) * rx * 0.84 * d, pz = Math.sin(a) * rz * 0.84 * d;
      const py = h * Math.sqrt(Math.max(0.06, 1 - d * d * 0.82)) * (0.65 + 0.42 * r());
      const nrm = new T.Vector3(px / Math.max(0.3, rx), 0.74 + 0.48 * (1 - d), pz / Math.max(0.3, rz)).normalize();
      const jit = new T.Vector3(r() - 0.5, r() - 0.5, r() - 0.5);
      const face = nrm.clone().addScaledVector(jit, 0.82).normalize();
      const up = new T.Vector3(r() - 0.5, 1.0, r() - 0.5).cross(face).normalize();
      const k = (0.74 + 0.36 * (1 - d * 0.40)) * (0.88 + r() * 0.24);
      const isWhiteAccent = (style === "variegated" && i % 4 === 0);
      const col = isWhiteAccent ? [1.26 * k, 1.28 * k, 1.22 * k] : [palette[0] * k, palette[1] * k, palette[2] * k];
      g.card(
        new T.Vector3(x + px, y + py, z + pz), face, up,
        0.64 + r() * 0.34, 0.64 + r() * 0.34, isWhiteAccent ? "white" : "box", nrm,
        col, r
      );
    }
  }

  // A. Dense mature tropical tree groves & lush broadleaf understorey across all 3 Courts (02.jpg density, ZERO pergola clipping!)
  let mSeed = 1;
  for (const [x0, x1] of courtSpans) {
    const isCentral = (x0 > -10 && x0 < 10);
    for (let x = x0 + 6; x <= x1 - 6; x += 6.8) {
      // NE lush canopy grove (safe > 3.2m outside pergola edge!)
      plantParkTree(x + (rng() - 0.5) * 1.4, Y_ROOF + 0.50, Z_MID - 21.8 + (rng() - 0.5) * 0.8, 5.0 + rng() * 1.8, 4.3 + rng() * 1.2);
      // SW canopy grove: keep ENTIRE Court B harbour-side walkway (33.jpg right!) 100% OPEN TO RADAR TOWER & HARBOUR VIEW (NO foreground tall trees!)
      if (!isCentral) {
        plantParkTree(x + (rng() - 0.5) * 1.4, Y_ROOF + 0.48, Z_MID + 21.6 + (rng() - 0.5) * 0.8, 4.6 + rng() * 1.8, 4.0 + rng() * 1.1);
      } else if (x > 90) {
        plantParkTree(x, Y_ROOF + 0.48, Z_MID + 21.6, 5.2 + rng() * 1.0, 4.2);
      }
    }

    // Continuous dense lush broadleaf shrub borders strictly INSIDE planter berms (zero spilling onto granite paths!)
    for (let x = x0 + 5; x <= x1 - 5; x += 4.2) {
      const styleNE = (mSeed % 4 === 0) ? "burgundy" : (mSeed % 4 === 1) ? "variegated" : (mSeed % 4 === 2) ? "green" : "lime";
      plantMound(x, Y_ROOF + 0.50, Z_MID - 21.2, 2.3, 1.5, 1.08 + rng() * 0.28, styleNE, mSeed++);
      if (!isCentral) {
        const styleSW = (mSeed % 4 === 0) ? "burgundy" : (mSeed % 4 === 1) ? "variegated" : "green";
        plantMound(x, Y_ROOF + 0.46, Z_MID + 21.2, 2.2, 1.2, 0.96 + rng() * 0.26, styleSW, mSeed++);
      }
      if (mSeed % 3 === 0) {
        g.fern(x + 1.2, Y_ROOF + 0.50, Z_MID - 22.0, 0.92 + rng() * 0.30, { fronds: 8, seed: mSeed });
      }
    }
  }

  // Lush continuous waist-high emerald + variegated planter hedge directly lining the NE covered walkway in 06.jpg!
  // Raised granite planter curb + dense double-row broadleaf hedge filling the full bed width (x=80..105, z=Z_MID-19.6..-16.0)
  makePlanMesh([[80.0, Z_MID - 19.6], [105.0, Z_MID - 19.6], [105.0, Z_MID - 16.0], [80.0, Z_MID - 16.0]], Y_ROOF, 0.32, stoneCurbMat, roof);
  makePlanMesh([[80.5, Z_MID - 19.2], [104.5, Z_MID - 19.2], [104.5, Z_MID - 16.4], [80.5, Z_MID - 16.4]], Y_ROOF + 0.04, 0.32, lawnMat, parkGarden);
  for (let x = 81.5; x <= 104.0; x += 2.6) {
    const idx = Math.round(x);
    const stBack = (idx % 3 === 0) ? "variegated" : (idx % 3 === 1 ? "green" : "lime");
    plantMound(x, Y_ROOF + 0.36, Z_MID - 18.2, 1.85, 1.25, 1.12, stBack, 820 + idx);
    const stFront = (idx % 2 === 0) ? "lime" : "green";
    plantMound(x + 0.8, Y_ROOF + 0.36, Z_MID - 16.9, 1.65, 0.95, 0.78, stFront, 860 + idx);
  }
  plantMound(93.0, Y_ROOF + 0.36, Z_MID - 18.5, 2.2, 1.1, 1.15, "burgundy", 888);

  // B. Court A (Water Garden) lush lenticular island botanical borders & fuller canopy trees (02.jpg!)
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const ix = -93.5 + Math.cos(a) * 36.0;
    const iz = Z_MID + Math.sin(a) * 10.8;
    if (Math.abs(ix + 93.5) < 23 && Math.abs(iz - Z_MID) < 9.5) continue;
    const st = i % 4 === 0 ? "burgundy" : i % 4 === 1 ? "variegated" : i % 4 === 2 ? "flowers" : "green";
    plantMound(ix, Y_ROOF + 0.38, iz, 2.4, 1.4, 0.94, st, 400 + i);
    if (i % 2 === 0) {
      plantParkTree(ix, Y_ROOF + 0.38, iz, 4.4 + rng() * 1.4, 3.6);
    }
  }

  // C. Court B (Central Event Lawn): DENSE 3-TIER MULTI-HEIGHT PLANTING WALLS matching 34.jpg (2016-06) & 01.jpg!
  //    Tier 1 (0.50-0.85m): continuous lush variegated + emerald edging ribbon hugging grass directly (zero bare gaps!)
  //    Tier 2 (1.25-1.85m): billowing waist-to-chest-high plum-burgundy (紅繼木) & bright broadleaf dome cushions
  //    Tier 3 (4.2-7.4m):   dense staggered tropical broadleaf tree grove closing left pergola, right border & far curve!
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const lx = 51.5 + Math.cos(a) * 43.2;
    const lz = Z_MID - 0.8 + Math.sin(a) * 12.0;
    if (lz > Z_MID + 7.2 && Math.abs(lx - 51.5) < 26) continue;
    if (lx < 15.0) continue; // keep west meadow approach clean of stray scraps in 01.jpg!
    const stMid = (i % 3 === 0) ? "burgundy" : (i % 3 === 1) ? "green" : "lime";
    const stLow = (i % 2 === 0) ? "variegated" : "green";
    // Tier 2: thick billowing mid-height cushion
    plantMound(lx, Y_ROOF + 0.34, lz, 2.8, 1.75, 1.32 + (i % 3) * 0.18, stMid, 500 + i);
    // Tier 1: low variegated/emerald front edging tucked cleanly inward beside grass
    const inX = 51.5 + Math.cos(a) * 41.2;
    const inZ = Z_MID - 0.8 + Math.sin(a) * 10.4;
    plantMound(inX, Y_ROOF + 0.34, inZ, 2.2, 1.35, 0.68 + (i % 2) * 0.14, stLow, 520 + i);
    // Tier 3: dense varied-height trees wrapping the entire NE & far SE curve of the Event Lawn (34.jpg backdrop!)
    if ((i % 2 === 0 && lz < Z_MID - 5.0) || (lx > 78.0 && i % 2 === 0)) {
      g.broadleaf(lx, Y_ROOF + 0.34, lz, 4.4 + (i % 4) * 0.85, {
        kind: treeKinds[treeIdx++ % treeKinds.length],
        spread: 3.6 + (i % 3) * 0.65,
        base: 0.30,
        stems: 1,
        seed: 2500 + i * 19,
      });
    }
  }

  // SIGNATURE 34.jpg LEFT (NE) MULTI-TIER PLANTING WALL & TREE ALLEE (x=15.5..88, hugging NE pergola edge!)
  for (let x = 15.5; x <= 86.0; x += 2.3) {
    const t = Math.min(1.0, (x - 15.5) / 52.0);
    const idx = Math.round(x * 10);
    const zL = Z_MID - 5.0 - 5.6 * Math.sin(t * Math.PI * 0.68);
    // Tier 1 (low foreground variegated & strappy green edging right at lawn border, h=0.62m)
    plantMound(x, Y_ROOF + 0.34, zL + 1.35, 2.0, 1.35, 0.64 + (idx % 3) * 0.08, (idx % 3 === 0) ? "green" : "variegated", 545 + idx);
    // Tier 2 (dense chest-high billowing broadleaf & plum-burgundy wall hiding lower pergola posts, h=1.35-1.65m!)
    const stL2 = (x > 29 && x < 41) ? "burgundy" : (idx % 3 === 0 ? "lime" : (idx % 3 === 1 ? "variegated" : "green"));
    plantMound(x + 0.5, Y_ROOF + 0.34, zL - 0.35, 2.5, 1.85, 1.38 + (idx % 4) * 0.12, stL2, 560 + idx);
  }
  // Dense rhythmic staggered multi-height tree allee marching directly behind the left shrub wall (exact 34.jpg left & center!)
  for (let x = 18.0; x <= 88.0; x += 5.4) {
    const t = Math.min(1.0, (x - 15.5) / 52.0);
    const zTree = Z_MID - 6.8 - 5.6 * Math.sin(t * Math.PI * 0.68);
    const hTree = 4.6 + ((Math.round(x) * 7) % 5) * 0.62; // varied heights 4.6m..7.1m!
    g.broadleaf(x, Y_ROOF + 0.34, zTree, hTree, {
      kind: treeKinds[treeIdx++ % treeKinds.length],
      spread: hTree * 0.72,
      base: 0.32,
      stems: 1,
      seed: 2800 + Math.round(x * 13),
    });
  }

  // SIGNATURE 34.jpg RIGHT (SW) MASSIVE BILLOWING PLUM-BURGUNDY & VARIEGATED BANK + FRAMING TREES!
  // Sits cleanly at x=15.5..26.5 (100% BEHIND garden camera at x=27.7 so 01.jpg meadow stays wide open!)
  // while filling the immediate right foreground of 34.jpg with billowing plum-burgundy & variegated foliage!
  for (let x = 15.5; x <= 26.8; x += 1.6) {
    const t = (x - 15.5) / 11.3;
    const zR = Z_MID + 1.5 + 4.8 * t;
    const idx = Math.round(x * 10);
    // Tier 1 (front edge directly beside olive-green lawn: dense cream-variegated & burgundy edging, h=0.68-0.95m!)
    plantMound(x - 0.3, Y_ROOF + 0.34, zR - 1.15, 2.0, 1.35, 0.72 + (idx % 3) * 0.10, (idx % 2 === 0) ? "variegated" : "burgundy", 575 + idx);
    // Tier 2 (huge dense billowing deep plum-burgundy Loropetalum pillow crest, h=1.48-1.78m — exact 34.jpg mid-right!)
    plantMound(x, Y_ROOF + 0.34, zR + 0.55, 2.6, 2.05, 1.52 + (idx % 3) * 0.14, "burgundy", 570 + idx);
    // Tier 2B (back-layer tall emerald shrub wall supporting the trees, h=1.65m!)
    plantMound(x + 0.4, Y_ROOF + 0.34, zR + 2.25, 2.5, 1.85, 1.68, (idx % 3 === 0) ? "lime" : "green", 578 + idx);
  }
  // Framing multi-height trees strictly BEHIND garden camera (x<=26.0) + far SE backdrop (x>=78) so 01.jpg has ZERO foreground blockage!
  for (const [tx, tz, th] of [
    [19.5, Z_MID + 7.4, 5.6], [23.5, Z_MID + 9.2, 6.6], [25.8, Z_MID + 12.8, 5.8],
    [78.0, Z_MID + 9.4, 5.4], [84.5, Z_MID + 7.0, 6.4], [89.5, Z_MID + 3.2, 5.6],
  ]) {
    g.broadleaf(tx, Y_ROOF + 0.34, tz, th, {
      kind: treeKinds[treeIdx++ % treeKinds.length],
      spread: th * 0.76,
      base: 0.30,
      stems: 1,
      seed: 3100 + Math.round(tx * 11),
    });
  }

  // Dense multi-height variegated & emerald bank tucked cleanly BEHIND the continuous left concrete kerb (outer edge <= Z_MID+14.5 -> ZERO overhang in 33.jpg!)
  for (let x = 11.5; x <= 31.5; x += 2.0) {
    const idx = Math.round(x * 10);
    plantMound(x, Y_ROOF + 0.26, Z_MID + 13.5, 1.85, 0.88, 0.72, (idx % 2 === 0) ? "variegated" : "green", 580 + idx);
    plantMound(x, Y_ROOF + 0.32, Z_MID + 11.6, 2.2, 1.35, 1.24, (idx % 3 === 0) ? "lime" : "green", 585 + idx);
  }
  // Dense continuous trimmed low green hedge tightly hugging the RIGHT (harbour) verge kerb of the stepped lawn path (exact 33.jpg right!)
  // Snug against the granite kerb edge so ZERO bare green grass strip or bollard base is exposed, with ZERO tall trees blocking the radar tower!
  for (let x = 6.0; x <= 98.0; x += 1.8) {
    const idx = Math.round(x * 10);
    plantMound(x, Y_ROOF + 0.40, Z_MID + 19.35, 1.75, 1.15, 0.84 + (idx % 3) * 0.05, (idx % 3 === 0) ? "lime" : "green", 592 + idx);
    plantMound(x + 0.8, Y_ROOF + 0.44, Z_MID + 21.0, 1.85, 1.35, 0.96 + (idx % 2) * 0.06, "green", 602 + idx);
  }

  // D. North Terrace (02.jpg foreground): fuller lush trees & broadleaf shrub hedges (trimmed to x=-226 for NW arch clearance!)
  for (let x = -226; x <= -199; x += 6.8) {
    plantParkTree(x, Y_ROOF + 0.48, Z_MID - 20.2, 4.8 + rng() * 1.3, 3.9);
    plantParkTree(x, Y_ROOF + 0.48, Z_MID + 20.0, 4.6 + rng() * 1.2, 3.8);
    plantMound(x + 2.0, Y_ROOF + 0.48, Z_MID - 19.6, 2.2, 1.3, 0.96, "variegated", 620 + Math.round(Math.abs(x)));
    plantMound(x + 2.0, Y_ROOF + 0.48, Z_MID + 19.6, 2.2, 1.3, 0.96, "green", 660 + Math.round(Math.abs(x)));
  }

  // E. Court C (Park Plaza) fuller framing tree clusters & burgundy/green shrub drifts (02.jpg upper!)
  for (const [tx, tz] of [
    [152, -11.5], [164, -12.2], [176, -12.0], [216, -12.0], [228, -11.8], [240, -11.2],
    [152, 11.5],  [164, 12.2],  [176, 12.0],  [216, 12.0],  [228, 11.8],  [240, 11.2],
  ]) {
    plantParkTree(tx, Y_ROOF + 0.28, Z_MID + tz, 4.8 + rng() * 1.3, 3.9);
    plantMound(tx, Y_ROOF + 0.28, Z_MID + tz, 2.4, 1.4, 0.92, (tx % 4 === 0) ? "burgundy" : "green", 700 + tx);
  }

  // Bake all rooftop park greenery into just 2 batched draw calls (leaves + wood)!
  g.plant("rooftop_park");
};
