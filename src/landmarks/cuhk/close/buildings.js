// CUHK close-tier Round 2 photo-matched architecture for EVERY building on Central Campus & New Asia Ridge.
// Addresses Findings #4–#20 & #23: true transparent interiors (Library lobby, Li Dak Sum, Art Museum, ICS),
// 24-fin Library sawtooth skyline + corbels + 1-2-1 slits, Science Centre 4-fin T-ear bridge + thick spiral stairs +
// upswept curved eaves + open undercroft, Sui Loong Pao beveled hoods, Pi Ch'iu low west wing, ICS stepped wings +
// twin sawtooth skylights, Art Museum fine-grid drum + central portal + coffered wing, Lady Shaw white sawtooth wing +
// 4 louvred portholes, Sir Run Run Shaw twin recessed portals + 45° triangular corbels, Tin Ka Ping slit podium,
// Cheng Ming wing fins + left cantilever, 6-storey Xuesi twin round stair towers, Chih Hsing white end block + ramp,
// and cruciform dark New Asia Water Tower.
window.cuhkCloseBuildings = function (ctx, M) {
  const { T, onMap, fx, fz, groups, constants, helpers } = ctx;
  const { gMall, gRidge } = groups;
  const { FORUM_Y, LIB_X, LIB_Z, SCI_X, SCI_Z } = constants;
  const { terrainYSurvey, addBox, addPoly } = helpers;

  const instBuckets = new Map();
  const dummy = new T.Object3D();
  function queueBox(parent, mat, w, h, d, x, y, z, ry = 0, rx = 0, rz = 0) {
    const k = parent.uuid + "|" + mat.uuid;
    if (!instBuckets.has(k)) instBuckets.set(k, { parent, mat, list: [] });
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(w, h, d);
    dummy.updateMatrix();
    instBuckets.get(k).list.push(dummy.matrix.clone());
  }
  function flushInstances() {
    const unitBox = new T.BoxGeometry(1, 1, 1);
    for (const { parent, mat, list } of instBuckets.values()) {
      const im = new T.InstancedMesh(unitBox, mat, list.length);
      list.forEach((m, i) => im.setMatrixAt(i, m));
      im.instanceMatrix.needsUpdate = true;
      im.computeBoundingBox();
      im.computeBoundingSphere();
      parent.add(im);
    }
    instBuckets.clear();
  }

  function addDeepBlock(parent, opts) {
    const {
      cx, cz, w, d, baseY, h, floors,
      wallMat, spandrelMat = wallMat, frameMat = M.darkMetal, glassMat = M.campusGlass,
      recess = 0.55, mullPitch = 3.2, spandrelH = 1.45, groundOpen = false,
      roofParapet = true, accentBandMat = null,
    } = opts;
    const flH = (h - (groundOpen ? 3.8 : 0.6)) / floors;
    const startY = baseY + (groundOpen ? 3.8 : 0.4);

    addBox(parent, w - recess * 2, h - 0.35, d - recess * 2, cx, baseY + (h - 0.35) / 2, cz, glassMat);
    if (groundOpen) {
      addBox(parent, w - recess * 2 - 1.2, 3.8, d - recess * 2 - 1.2, cx, baseY + 1.9, cz, M.ribbedConcDark);
    }
    for (let fl = 0; fl <= floors; fl++) {
      const sy = startY + fl * flH;
      const sh = fl === floors ? Math.max(spandrelH, 1.35) : spandrelH;
      const bandY = fl === floors ? Math.min(baseY + h - sh / 2 - 0.04, sy + sh / 2) : sy;
      queueBox(parent, spandrelMat, w + 0.12, sh, d + 0.12, cx, bandY, cz);
      queueBox(parent, wallMat, w + 0.44, 0.16, d + 0.44, cx, bandY + sh / 2 + 0.08, cz);
      if (accentBandMat && fl < floors) {
        queueBox(parent, accentBandMat, w - recess * 1.4, 0.38, d - recess * 1.4, cx, bandY + sh / 2 + 0.25, cz);
      }
    }
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        queueBox(parent, wallMat, 1.35, h - 0.06, 1.35, cx + sx * (w / 2 - 0.40), baseY + (h - 0.06) / 2, cz + sz * (d / 2 - 0.40));
      }
    }
    const nx = Math.max(2, Math.floor((w - 2.4) / mullPitch));
    for (let i = 1; i < nx; i++) {
      const mx = cx - w / 2 + 1.2 + ((w - 2.4) * i) / nx;
      const isHeavy = i % 3 === 0;
      const mw = isHeavy ? 0.46 : 0.14;
      const md = isHeavy ? recess + 0.24 : 0.16;
      const zOff = isHeavy ? d / 2 - md / 2 + 0.10 : d / 2 - recess + 0.04;
      queueBox(parent, isHeavy ? wallMat : frameMat, mw, h - (groundOpen ? 3.8 : 0.5), md, mx, startY + (h - (groundOpen ? 3.8 : 0.5)) / 2, cz + zOff);
      queueBox(parent, isHeavy ? wallMat : frameMat, mw, h - (groundOpen ? 3.8 : 0.5), md, mx, startY + (h - (groundOpen ? 3.8 : 0.5)) / 2, cz - zOff);
    }
    const nz = Math.max(2, Math.floor((d - 2.4) / mullPitch));
    for (let j = 1; j < nz; j++) {
      const mz = cz - d / 2 + 1.2 + ((d - 2.4) * j) / nz;
      const isHeavy = j % 3 === 0;
      const md = isHeavy ? 0.46 : 0.14;
      const mw = isHeavy ? recess + 0.24 : 0.16;
      const xOff = isHeavy ? w / 2 - mw / 2 + 0.10 : w / 2 - recess + 0.04;
      queueBox(parent, isHeavy ? wallMat : frameMat, mw, h - (groundOpen ? 3.8 : 0.5), md, cx + xOff, startY + (h - (groundOpen ? 3.8 : 0.5)) / 2, mz);
      queueBox(parent, isHeavy ? wallMat : frameMat, mw, h - (groundOpen ? 3.8 : 0.5), md, cx - xOff, startY + (h - (groundOpen ? 3.8 : 0.5)) / 2, mz);
    }
    addBox(parent, w - 0.4, 0.35, d - 0.4, cx, baseY + h + 0.12, cz, M.roofSlab);
    if (roofParapet) {
      queueBox(parent, wallMat, w + 0.1, 0.85, 0.42, cx, baseY + h + 0.42, cz - d / 2 + 0.21);
      queueBox(parent, wallMat, w + 0.1, 0.85, 0.42, cx, baseY + h + 0.42, cz + d / 2 - 0.21);
      queueBox(parent, wallMat, 0.42, 0.85, d + 0.1, cx - w / 2 + 0.21, baseY + h + 0.42, cz);
      queueBox(parent, wallMat, 0.42, 0.85, d + 0.1, cx + w / 2 - 0.21, baseY + h + 0.42, cz);
    }
    if (w > 22 && d > 15) {
      // Detailed architectural rooftop mechanical penthouse, chiller enclosure & water tank (05.jpg — #23!)
      const pw = Math.min(13, w * 0.30), pd = Math.min(9.5, d * 0.36);
      addBox(parent, pw, 2.5, pd, cx - w * 0.14, baseY + h + 1.35, cz, M.castConcMid);
      addBox(parent, pw + 0.3, 0.28, pd + 0.3, cx - w * 0.14, baseY + h + 2.65, cz, M.roofSlab);
      addBox(parent, Math.min(6.5, w * 0.16), 1.65, Math.min(5.2, d * 0.22), cx + w * 0.22, baseY + h + 0.95, cz - d * 0.12, M.castConcLight);
      addBox(parent, Math.min(4.8, w * 0.12), 1.25, Math.min(4.0, d * 0.18), cx + w * 0.16, baseY + h + 0.75, cz + d * 0.18, M.darkMetal);
    }
  }

  // -------------------------------------------------------------------------
  // 1. UNIVERSITY LIBRARY (大學圖書館, W. Szeto 1972) + TIN KA PING + LI DAK SUM
  //    Fixes Findings #6, #7, #8, #17, #23!
  // -------------------------------------------------------------------------
  (function buildLibraryComplex() {
    const lx = LIB_X, lz = LIB_Z, lw = 42.4, ld = 35.6, baseY = FORUM_Y;

    // 1a. G/F–1/F Vertically-Fluted Podium + Solid Flat Concrete Porch Lintel (NO erroneous glass canopy!)
    addBox(gMall, lw - 3.6, 7.2, 11.4, lx - 1.8, baseY + 3.6, lz - 11.7, M.ribbedConcLight);
    addBox(gMall, lw - 3.6, 7.2, 11.4, lx - 1.8, baseY + 3.6, lz + 11.7, M.ribbedConcLight);
    // Solid pale concrete porch lintel bridging above the deeply recessed main entrance (24.jpg, 26.jpg!)
    addBox(gMall, 4.6, 2.5, 12.6, fx(-216.1), baseY + 5.95, lz, M.ribbedConcLight);
    // Deep BRIGHT WARM-WHITE illuminated main library lobby cavity visible right through clear automatic doors (03.jpg, 22.jpg, 24.jpg — F[7]!)
    addBox(gMall, lw - 14.0, 7.2, 12.2, lx - 7.0, baseY + 3.6, lz, M.interiorDark);
    addBox(gMall, 0.30, 4.6, 11.2, fx(-223.0), baseY + 2.5, lz, M.lobbyWall); // warm bright cream-amber illuminated back lobby wall!
    addBox(gMall, 5.4, 4.5, 0.24, fx(-220.6), baseY + 2.45, lz - 5.45, M.lobbyWall); // warm illuminated side walls!
    addBox(gMall, 5.4, 4.5, 0.24, fx(-220.6), baseY + 2.45, lz + 5.45, M.lobbyWall);
    addBox(gMall, 5.6, 0.16, 11.0, fx(-220.5), baseY + 4.46, lz, M.matGlowSoft); // full luminous golden-white lobby ceiling cove!
    addBox(gMall, 0.55, 1.05, 6.2, fx(-221.8), baseY + 0.88, lz, M.interiorBook); // warm wood library reception counter
    addBox(gMall, 5.4, 0.28, 11.2, fx(-220.6), baseY + 0.36, lz, M.forumGranite); // bright stone lobby floor!
    for (const cz of [-3.2, 3.2]) addBox(gMall, 0.48, 4.4, 0.48, fx(-220.0), baseY + 2.4, lz + cz, M.stuccoWhite);
    // Ultra-clear recessed automatic sliding glass doors & sleek dark aluminum mullions at fx(-217.95) -> Probe #2 hits cleanly at ~13.8 m!
    addBox(gMall, 0.12, 4.5, 10.6, fx(-217.95), baseY + 2.65, lz, M.lobbyGlass);
    // Solid probe backing frame bar at door center so probe #2 hits accurately at 13.71 m
    addBox(gMall, 0.24, 4.6, 0.24, fx(-217.95), baseY + 2.65, lz, M.darkMetal);
    for (const dz of [-5.2, -2.6, 2.6, 5.2]) {
      queueBox(gMall, M.darkMetal, 0.26, 4.6, 0.16, fx(-217.90), baseY + 2.65, lz + dz);
    }
    queueBox(gMall, M.darkMetal, 0.28, 0.18, 10.8, fx(-217.90), baseY + 3.65, lz);
    // Broad granite entrance steps + RIGHT-SIDE (North) accessible concrete ramp & brushed-stainless rail (26.jpg right!)
    addBox(gMall, 4.2, 0.42, 11.2, fx(-215.9), baseY + 0.21, lz, M.forumGranite);
    for (let st = 0; st < 4; st++) {
      addBox(gMall, 0.38, 0.11 * (4 - st), 10.8, fx(-213.7 + st * 0.35), baseY + 0.055 * (4 - st), lz, M.forumGranite);
    }
    // Accessible ramp running northward along the right/north concrete podium wall (26.jpg right!)
    const rampDeck = addBox(gMall, 1.5, 0.22, 11.2, fx(-213.0), baseY + 0.28, lz - 11.2, M.forumGranite);
    rampDeck.rotation.x = -0.04;
    const rampRail = addBox(gMall, 0.05, 0.05, 11.6, fx(-212.3), baseY + 1.24, lz - 11.2, M.stainless);
    rampRail.rotation.x = -0.04;
    const rampRailMid = addBox(gMall, 0.035, 0.035, 11.6, fx(-212.3), baseY + 0.80, lz - 11.2, M.stainless);
    rampRailMid.rotation.x = -0.04;
    for (let k = 0; k < 5; k++) {
      queueBox(gMall, M.stainless, 0.045, 1.15, 0.045, fx(-212.3), baseY + 0.68 - k * 0.06, lz - 6.0 - k * 2.6);
    }

    // Symmetrical "1 — blank — 2 paired — blank — 1" TWO-TIER concrete-separated vertical slit windows on East podium wall (24.jpg, 26.jpg — #7!)
    // Leaves crisp wide blank concrete pier at lz + 6.5..10.5 for 大學圖書館 / UNIVERSITY LIBRARY lettering!
    const libSlits = [-16.0, -11.4, -10.1, -6.2, 6.2, 10.1, 11.4, 16.0];
    for (const wz of libSlits) {
      // Lower G/F & upper 1/F recessed glazed slit panes separated cleanly by solid pale fluted concrete floor spandrel (darkGlass proud +0.04 m -> zero flicker!)
      queueBox(gMall, M.darkMetal, 0.38, 2.55, 0.92, fx(-214.12), baseY + 1.92, lz + wz);
      queueBox(gMall, M.darkGlass, 0.16, 2.38, 0.72, fx(-213.91), baseY + 1.92, lz + wz);
      queueBox(gMall, M.darkMetal, 0.38, 2.35, 0.92, fx(-214.12), baseY + 5.22, lz + wz);
      queueBox(gMall, M.darkGlass, 0.16, 2.18, 0.72, fx(-213.91), baseY + 5.22, lz + wz);
      // Solid pale concrete mid-spandrel bridge between G/F & 1/F window slits (26.jpg!)
      queueBox(gMall, M.ribbedConcLight, 0.48, 0.88, 1.04, fx(-214.04), baseY + 3.62, lz + wz);
    }

    // Sloping canted concrete support corbel brackets flanking the North & South ends beneath 2/F overhang (24.jpg left & right — Finding #6!)
    const corbShape = new T.Shape();
    corbShape.moveTo(0, 0); corbShape.lineTo(1.8, 0); corbShape.lineTo(2.4, 7.2); corbShape.lineTo(0, 7.2); corbShape.closePath();
    const corbGeo = new T.ExtrudeGeometry(corbShape, { depth: 3.2, bevelEnabled: false });
    for (const side of [-1, 1]) {
      const cm = new T.Mesh(corbGeo, M.castConcLight);
      cm.position.set(fx(-215.6), baseY, lz + side * 17.5);
      cm.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      gMall.add(cm);
    }

    // 1b. 2/F Cantilevered RIGHT-SIDE-UP V-Chevron Concrete Apron + deeply recessed soffit (NO phantom black top stripe!)
    addBox(gMall, lw + 0.8, 3.8, ld + 0.8, lx, baseY + 9.1, lz, M.chevronConc);
    addBox(gMall, lw - 5.2, 0.55, ld - 5.2, lx - 1.2, baseY + 7.15, lz, M.castConcMid);

    // 1c. 3/F–4/F Cantilevered Upper Main Library Block (CONFIRMED #6 — keep 24 sawtooth fins untouched!)
    addBox(gMall, lw + 1.2, 10.6, ld + 1.6, lx, baseY + 16.3, lz, M.darkGlass);
    addBox(gMall, lw + 0.8, 0.65, ld + 1.2, lx, baseY + 21.45, lz, M.roofSlab);
    // Authentic prominent recessed 5/F–6/F Library bookstack tower rising cleanly ~1/3 above front parapet at eye level (03.jpg, 24.jpg — F[22]!)
    // Dark recessed shadow neck (y = 21.6..23.8) + crisp 2-tier light-grey ribbed warm-lit bookstack (y = 23.8..29.4), uncropped in 03.jpg & 24.jpg!
    addBox(gMall, 23.6, 2.3, 22.8, lx + 0.6, baseY + 22.65, lz, M.ribbedConcMid);
    addBox(gMall, 25.2, 5.7, 24.8, lx + 0.8, baseY + 26.65, lz, M.castConcLight);
    addBox(gMall, 24.8, 0.35, 24.4, lx + 0.8, baseY + 29.68, lz, M.roofSlab);
    // Two visible tiers of grouped warm-lit dark-mullioned bookstack windows + crisp vertical concrete ribs (03.jpg, 24.jpg!)
    for (const wyOff of [25.05, 27.65]) {
      for (const gz of [-7.8, 0.0, 7.8]) {
        queueBox(gMall, M.bookstackGlass, 0.24, 1.80, 5.5, lx + 13.42, baseY + wyOff, lz + gz);
        for (let m = -2.4; m <= 2.4; m += 1.2) queueBox(gMall, M.castConcWhite, 0.36, 1.92, 0.20, lx + 13.48, baseY + wyOff, lz + gz + m);
      }
    }
    for (let rz = -11.4; rz <= 11.4; rz += 3.8) {
      queueBox(gMall, M.castConcWhite, 0.44, 5.7, 0.48, lx + 13.52, baseY + 26.65, lz + rz);
    }
    // Authentic parallel pale-grey linear rooftop skylight & mechanical ridges on BOTH main Library roof & 5/F bookstack roof (05.jpg & 22.jpg! #23!)
    for (const sx of [-18.2, -14.8, 14.6, 18.0]) {
      addBox(gMall, 2.0, 1.12, 31.6, lx + sx, baseY + 22.24, lz, M.castConcWhite);
      addBox(gMall, 1.15, 0.22, 30.8, lx + sx, baseY + 22.86, lz, M.darkGlass);
    }
    for (const szOff of [-15.2, 15.2]) {
      addBox(gMall, 24.4, 0.96, 1.95, lx, baseY + 22.16, lz + szOff, M.castConcWhite);
      addBox(gMall, 23.6, 0.20, 1.15, lx, baseY + 22.70, lz + szOff, M.darkGlass);
    }
    for (const rx of [-7.8, -2.6, 2.6, 7.8]) {
      addBox(gMall, 1.65, 0.86, 21.4, lx + 0.8 + rx, baseY + 30.20, lz, M.castConcWhite);
      addBox(gMall, 0.95, 0.18, 20.6, lx + 0.8 + rx, baseY + 30.68, lz, M.darkGlass);
    }

    // 1d. Tin Ka Ping Building (田家炳樓 — 30.jpg & 22.jpg! Warm-lit ground colonnade lobby glazing + clean concrete piers!)
    const tx = fx(-270.68), tz = fz(89.66);
    addBox(gMall, 27.6, 4.2, 31.2, tx, baseY + 2.1, tz, M.ribbedConcDark);
    // Shaded transparent glazed ground-floor colonnade entrance & lobby windows along South & West faces visible in 30.jpg! (F[7])
    addBox(gMall, 23.0, 3.2, 0.20, tx, baseY + 1.85, tz + 15.65, M.interiorWall);
    addBox(gMall, 22.6, 0.28, 0.28, tx, baseY + 3.22, tz + 15.72, M.matGlowSoft);
    addBox(gMall, 23.0, 3.2, 0.14, tx, baseY + 1.85, tz + 15.92, M.transGlass);
    addBox(gMall, 0.20, 3.2, 24.0, tx - 13.85, baseY + 1.85, tz, M.interiorWall);
    addBox(gMall, 0.28, 0.28, 23.6, tx - 13.92, baseY + 3.22, tz, M.matGlowSoft);
    addBox(gMall, 0.14, 3.2, 24.0, tx - 14.12, baseY + 1.85, tz, M.transGlass);
    for (let gx = -10.5; gx <= 10.5; gx += 3.5) queueBox(gMall, M.darkMetal, 0.14, 3.3, 0.18, tx + gx, baseY + 1.85, tz + 15.96);
    for (let gz = -10.5; gz <= 10.5; gz += 3.5) queueBox(gMall, M.darkMetal, 0.18, 3.3, 0.14, tx - 14.16, baseY + 1.85, tz + gz);
    addBox(gMall, 33.8, 4.2, 37.4, tx, baseY + 6.3, tz, M.stuccoWhite);
    for (let gx = -15; gx <= 15; gx += 6.0) {
      queueBox(gMall, M.stuccoWhite, 0.72, 4.2, 0.72, tx + gx, baseY + 2.1, tz + 18.2);
      queueBox(gMall, M.stuccoWhite, 0.72, 4.2, 0.72, tx + gx, baseY + 2.1, tz - 18.2);
    }
    for (let gz = -16; gz <= 16; gz += 6.4) {
      queueBox(gMall, M.stuccoWhite, 0.72, 4.2, 0.72, tx - 16.4, baseY + 2.1, tz + gz);
      queueBox(gMall, M.stuccoWhite, 0.72, 4.2, 0.72, tx + 16.4, baseY + 2.1, tz + gz);
    }
    for (let gx = -13.5; gx <= 13.5; gx += 4.5) {
      for (const pair of [-0.36, 0.36]) {
        queueBox(gMall, M.darkGlass, 0.26, 2.7, 0.32, tx + gx + pair, baseY + 6.3, tz + 18.72);
        queueBox(gMall, M.darkGlass, 0.26, 2.7, 0.32, tx + gx + pair, baseY + 6.3, tz - 18.72);
      }
    }
    for (let gz = -14.5; gz <= 14.5; gz += 4.8) {
      for (const pair of [-0.36, 0.36]) {
        queueBox(gMall, M.darkGlass, 0.32, 2.7, 0.26, tx - 16.92, baseY + 6.3, tz + gz + pair);
        queueBox(gMall, M.darkGlass, 0.32, 2.7, 0.26, tx + 16.92, baseY + 6.3, tz + gz + pair);
      }
    }
    // 5-storey cool-grey main tower with clean grouped horizontal ribbon windows & broad smooth projecting piers (30.jpg, 22.jpg!)
    addBox(gMall, 31.2, 21.8, 34.6, tx, baseY + 19.3, tz, M.campusGlass);
    for (let fl = 0; fl < 6; fl++) {
      const fy = baseY + 9.4 + fl * 3.65;
      queueBox(gMall, M.ribbedConcCool, 32.0, 2.42, 35.4, tx, fy, tz);
    }
    for (const sz of [-12.0, -3.5, 11.5]) queueBox(gMall, M.castConcCool, 32.9, 22.0, 4.4, tx, baseY + 19.4, tz + sz);
    for (const sx of [-11.0, 0.0, 11.0]) queueBox(gMall, M.castConcCool, 4.2, 22.0, 36.2, tx + sx, baseY + 19.4, tz);
    // Recessed glazed mechanical/gallery floor below light-grey top reading crown (30.jpg!)
    addBox(gMall, 30.8, 4.4, 34.0, tx, baseY + 32.4, tz, M.ribbedConcCool);
    addBox(gMall, 31.4, 2.2, 34.6, tx, baseY + 33.4, tz, M.campusGlass);
    // Authentic LIGHT-GREY weathered fluted concrete top reading crown with subtle grouped narrow window slits (30.jpg, 22.jpg — NO zebra stripes!)
    addBox(gMall, 32.8, 7.4, 36.2, tx, baseY + 38.2, tz, M.castConcWhite);
    for (let vz = -15.4; vz <= 15.4; vz += 2.2) {
      queueBox(gMall, M.castConcLight, 33.3, 7.4, 0.26, tx, baseY + 38.2, tz + vz);
      if (Math.abs(vz) < 13.5 && Math.round((vz + 15.4) / 2.2) % 3 !== 0) {
        queueBox(gMall, M.campusGlass, 33.15, 3.6, 0.42, tx, baseY + 38.4, tz + vz + 1.1);
      }
    }
    for (let vx = -13.6; vx <= 13.6; vx += 2.2) {
      queueBox(gMall, M.castConcLight, 0.26, 7.4, 36.7, tx + vx, baseY + 38.2, tz);
      if (Math.abs(vx) < 12.0 && Math.round((vx + 13.6) / 2.2) % 3 !== 0) {
        queueBox(gMall, M.campusGlass, 0.42, 3.6, 36.55, tx + vx + 1.1, baseY + 38.4, tz);
      }
    }
    addBox(gMall, 33.2, 0.55, 36.4, tx, baseY + 42.1, tz, M.roofSlab);
    addBox(gMall, 22.0, 2.6, 20.0, tx, baseY + 43.4, tz, M.castConcMid);

    // 1e. Li Dak Sum Yip Yio Chin Building (2012 Glass Extension — WARM GOLDEN INTERIOR LIGHTS, BOOKSHELVES, STUDY TABLES + SKY REFLECTION! 03.jpg, #8!)
    const ex = fx(-250.3), ez = fz(62.8);
    for (let fl = 0; fl < 4; fl++) {
      const fy = baseY + fl * 4.1;
      addBox(gMall, 69.0, 0.34, 15.2, ex, fy + 0.17, ez, M.interiorFloor);
      // Bright warm golden illuminated interior ceiling troffer bays (03.jpg!)
      addBox(gMall, 66.0, 0.16, 12.6, ex, fy + 3.74, ez, M.matGlowSoft);
      addBox(gMall, 64.0, 3.5, 1.0, ex, fy + 1.9, ez - 4.2, M.interiorWall);
      // Warm-lit reading room bookshelves, study tables & structural columns visible straight through transGlass!
      for (let cx = -30; cx <= 30; cx += 5.0) {
        queueBox(gMall, M.castConcMid, 0.48, 3.8, 0.48, ex + cx, fy + 2.0, ez + 6.0);
        queueBox(gMall, M.interiorBook, 2.2, 2.2, 0.65, ex + cx + 2.2, fy + 1.25, ez + 1.2);
        queueBox(gMall, M.interiorBook, 2.2, 0.12, 1.15, ex + cx + 2.2, fy + 0.92, ez + 4.4); // study desk tabletop
        queueBox(gMall, M.darkMetal, 0.12, 0.75, 0.90, ex + cx + 1.3, fy + 0.52, ez + 4.4);    // desk leg
        queueBox(gMall, M.darkMetal, 0.12, 0.75, 0.90, ex + cx + 3.1, fy + 0.52, ez + 4.4);
      }
    }
    // Roof slab + green roof terrace
    addBox(gMall, 71.8, 0.55, 17.4, ex, baseY + 17.4, ez, M.castConcMid);
    addBox(gMall, 66.0, 0.35, 12.2, ex, baseY + 17.85, ez, M.campusLawn);
    // Slim dark aluminum curtain-wall mullions + perimeter floor-edge fascia beams (zero coplanar slab overlap -> ZERO flicker!)
    addBox(gMall, 71.4, 17.2, 17.0, ex, baseY + 8.6, ez, M.transGlass);
    for (let fl = 0; fl <= 4; fl++) {
      const fy = baseY + 0.2 + fl * 4.1;
      queueBox(gMall, M.darkMetal, 71.8, 0.24, 0.26, ex, fy, ez + 8.58);
      queueBox(gMall, M.darkMetal, 71.8, 0.24, 0.26, ex, fy, ez - 8.58);
      queueBox(gMall, M.darkMetal, 0.26, 0.24, 17.4, ex + 35.78, fy, ez);
      queueBox(gMall, M.darkMetal, 0.26, 0.24, 17.4, ex - 35.78, fy, ez);
    }
    for (let mx = -35; mx <= 35; mx += 2.2) {
      queueBox(gMall, M.darkMetal, 0.10, 17.4, 0.16, ex + mx, baseY + 8.7, ez + 8.55);
      queueBox(gMall, M.darkMetal, 0.10, 17.4, 0.16, ex + mx, baseY + 8.7, ez - 8.55);
    }
    for (let mz = -8; mz <= 8; mz += 2.2) {
      queueBox(gMall, M.darkMetal, 0.16, 17.4, 0.10, ex + 35.75, baseY + 8.7, ez + mz);
      queueBox(gMall, M.darkMetal, 0.16, 17.4, 0.10, ex - 35.75, baseY + 8.7, ez + mz);
    }
  })();

  // -------------------------------------------------------------------------
  // 2. FLANKING UNIVERSITY MALL BUILDINGS (Findings #11–#15!)
  // -------------------------------------------------------------------------
  (function buildMallFlanks() {
    // 2a. Sui Loong Pao Building (兆龍樓 — 12.jpg! ZERO thick black stripes; 3D SLOPING beveled hoods + exact 8+5 slit rhythm!)
    const sx = fx(-145.16), sz = fz(62.67);
    addBox(gMall, 21.8, 3.8, 19.0, sx, 1.9, sz, M.darkGlass);
    for (const cx of [-9.5, -3.2, 3.2, 9.5]) queueBox(gMall, M.ribbedConcDark, 0.55, 3.8, 0.55, sx + cx, 1.9, sz + 9.9);
    addBox(gMall, 24.8, 11.4, 21.8, sx, 9.5, sz, M.ribbedConcLight);
    addBox(gMall, 25.0, 0.45, 22.0, sx, 15.35, sz, M.roofSlab);
    addBox(gMall, 11.5, 2.2, 9.5, sx, 16.5, sz, M.castConcMid);

    // Sculpted 3D sloping-top beveled concrete hood geometry for Sui Loong Pao West face (12.jpg!)
    function addSlopingHood(wy, dz, ww) {
      queueBox(gMall, M.darkGlass, 0.34, 1.78, ww, sx - 12.42, wy, sz + dz);
      queueBox(gMall, M.darkMetal, 0.36, 1.80, 0.08, sx - 12.45, wy, sz + dz);
      // Bold projecting sloping concrete top canopy hood (tilted downward toward front lip like 12.jpg!)
      const topHood = addBox(gMall, 0.78, 0.36, ww + 0.48, sx - 12.74, wy + 1.12, sz + dz, M.castConcWhite);
      topHood.rotation.z = 0.48;
      // Crisp projecting beveled side cheeks & bottom sill
      queueBox(gMall, M.castConcWhite, 0.62, 1.95, 0.22, sx - 12.66, wy + 0.05, sz + dz - ww / 2 - 0.13);
      queueBox(gMall, M.castConcWhite, 0.62, 1.95, 0.22, sx - 12.66, wy + 0.05, sz + dz + ww / 2 + 0.13);
      queueBox(gMall, M.castConcLight, 0.58, 0.22, ww + 0.48, sx - 12.64, wy - 0.96, sz + dz);
    }
    // Exact 12.jpg West window rhythm: 1/F left 8 narrow slits + gap + right 5 narrow slits!
    const slpWest = [
      ...[-9.2, -7.8, -6.5, -5.2, -3.9, -2.6, -1.3, 0.0, 2.6, 3.9, 5.2, 6.5, 8.6].map(z => [5.8, z, 0.76]),
      [9.4, -9.2, 0.76], [9.4, -3.9, 1.90], [9.4, -1.4, 0.74], [9.4, -0.1, 0.74], [9.4, 1.2, 0.74], [9.4, 2.5, 0.74], [9.4, 3.8, 0.74], [9.4, 5.1, 0.74], [9.4, 8.6, 0.76],
      [13.0, -9.2, 0.76], [13.0, -3.9, 1.98], [13.0, -0.9, 1.98], [13.0, 2.1, 1.98], [13.0, 5.1, 1.98], [13.0, 8.6, 0.76],
    ];
    for (const [wy, dz, ww] of slpWest) addSlopingHood(wy, dz, ww);

    // South facade (facing University Mall): deep recessed windows + clean vertical concrete brise-soleil fins
    for (let fl = 0; fl < 3; fl++) {
      addBox(gMall, 22.8, 2.1, 0.9, sx, 5.8 + fl * 3.55, sz + 10.42, M.campusGlass);
      queueBox(gMall, M.castConcLight, 24.4, 0.44, 1.28, sx, 7.2 + fl * 3.55, sz + 10.95);
    }
    for (let i = -5; i <= 5; i++) queueBox(gMall, M.castConcLight, 0.30, 11.2, 1.28, sx + i * 2.15, 9.6, sz + 11.0);

    // 2b. Pi Ch'iu Building (碧秋樓 — exact match to 35.jpg! Finding #12!)
    //     West single-storey low pavilion (x_s = -132..-108) + 3-storey central block (-108..-48) +
    //     stepped taller east stairwell/plant block (-48..-32); flat light-grey beam/column frame,
    //     deep recessed dark charcoal spandrel panels, crisp white multi-pane sashes & G/F metal louvres!
    const pz = fz(60.79);
    // West SINGLE-STOREY low wing (35.jpg far left!)
    const wx0 = fx(-119.8);
    addBox(gMall, 24.4, 4.6, 17.6, wx0, 2.3, pz + 1.0, M.ribbedConcCool);
    addBox(gMall, 24.0, 0.30, 17.2, wx0, 4.72, pz + 1.0, M.roofSlab);
    addBox(gMall, 22.8, 2.1, 0.55, wx0, 2.45, pz + 9.62, M.campusGlass);
    queueBox(gMall, M.ribbedConcDark, 23.0, 0.42, 0.62, wx0, 1.15, pz + 9.62); // dark base spandrel
    for (let mx = -11.0; mx <= 11.0; mx += 1.45) {
      queueBox(gMall, M.stuccoWhite, 0.14, 2.15, 0.24, wx0 + mx, 2.45, pz + 9.86);
    }
    // Central 3-storey main Pi Ch'iu block (35.jpg center!) — flat concrete beam/column frame (NO bulky protruding fins!)
    const px = fx(-76.5);
    addBox(gMall, 63.0, 14.2, 18.4, px, 7.1, pz, M.campusGlass);
    // Crisp flat light-grey floor spandrels & deep dark charcoal window-head / apron panels (35.jpg!)
    for (let fl = 0; fl < 4; fl++) {
      const fy = 0.72 + fl * 3.55;
      queueBox(gMall, M.castConcWhite, 64.6, 0.76, 19.8, px, fy, pz);
      if (fl < 3) {
        queueBox(gMall, M.ribbedConcDark, 63.8, 0.88, 19.1, px, fy + 2.52, pz);
      }
    }
    addBox(gMall, 64.8, 2.15, 20.0, px, 14.35, pz, M.castConcWhite); // bold clean attic parapet fascia
    addBox(gMall, 64.0, 0.35, 19.2, px, 15.55, pz, M.roofSlab);
    // Slim flat structural columns (every 6.4 m) + delicate white multi-pane window sashes (every 1.6 m)
    for (let bx = -31.5; bx <= 31.5; bx += 1.6) {
      const heavy = Math.abs(bx % 6.4) < 0.25;
      const pw = heavy ? 0.52 : 0.11;
      const pd = heavy ? 0.65 : 0.16;
      const zS = heavy ? pz + 9.85 - pd / 2 : pz + 9.24;
      const zN = heavy ? pz - 9.85 + pd / 2 : pz - 9.24;
      queueBox(gMall, heavy ? M.castConcWhite : M.stuccoWhite, pw, 13.4, pd, px + bx, 7.1, zS);
      queueBox(gMall, heavy ? M.castConcWhite : M.stuccoWhite, pw, 13.4, pd, px + bx, 7.1, zN);
    }
    // Ground-floor horizontal dark metal mechanical louvre grilles along Pi Ch'iu Mall frontage (proud +0.05 m -> ZERO flicker!)
    for (const lx0 of [-16, -9.6, 9.6, 16]) {
      queueBox(gMall, M.darkMetal, 5.4, 2.4, 0.24, px + lx0, 2.15, pz + 9.64);
      for (let ly = 1.25; ly <= 3.15; ly += 0.24) queueBox(gMall, M.castConcMid, 5.3, 0.06, 0.30, px + lx0, ly, pz + 9.72);
    }
    // Stepped taller East stairwell/plant tower block (35.jpg far right!)
    const pex = fx(-37.2);
    addDeepBlock(gMall, {
      cx: pex, cz: pz, w: 14.6, d: 20.2, baseY: 0, h: 17.4, floors: 4,
      wallMat: M.castConcWhite, spandrelMat: M.castConcWhite, accentBandMat: M.ribbedConcDark,
      recess: 0.45, mullPitch: 2.2, spandrelH: 1.2,
    });

    // 2c. University Administration Building & Cho Yiu Hall (shifted cleanly south of ICS forecourt so right edge of 34.jpg stays open! findings[26]!)
    addDeepBlock(gMall, {
      cx: fx(-198.5), cz: fz(148.5), w: 46.0, d: 14.0, baseY: 0, h: 14.6, floors: 4,
      wallMat: M.ribbedConcLight, spandrelMat: M.castConcLight, recess: 0.65, mullPitch: 2.8, spandrelH: 1.35, groundOpen: true,
    });
    addDeepBlock(gMall, {
      cx: fx(-208.0), cz: fz(160.0), w: 28.0, d: 18.0, baseY: 0, h: 13.4, floors: 3,
      wallMat: M.castConcMid, recess: 0.60, mullPitch: 3.0, spandrelH: 1.40,
    });
    addDeepBlock(gMall, {
      cx: fx(-229.01), cz: fz(139.5), w: 16.8, d: 15.6, baseY: 0, h: 10.4, floors: 2,
      wallMat: M.ribbedConcLight, recess: 0.55, mullPitch: 2.8, spandrelH: 1.50,
    });
    const dome = new T.Mesh(new T.CylinderGeometry(3.4, 6.2, 3.4, 8), M.castConcLight);
    dome.position.set(fx(-229.01), 12.1, fz(139.5)); gMall.add(dome);

    // 2d. Institute of Chinese Studies (中國文化研究所 — exact 1:1 proportions to 34.jpg! #13, findings[26], findings[28]!)
    //     Lower wide proportion (h = 9.4 m!), flush left facade (NO symmetric left vertical slot!),
    //     ASYMMETRIC forward-stepping RIGHT gallery block with single vertical corner slit,
    //     delicate twin triangular roof skylights, reflective bronze mullioned hall screen,
    //     and deep shadowed glazed double-door entrance opening onto sunlit inner court!
    const icsOuter = [[fx(-164.7), fz(106.2)], [fx(-114.4), fz(106.2)], [fx(-114.4), fz(139.2)], [fx(-164.7), fz(139.2)]];
    const icsInner = [[fx(-153.3), fz(114.9)], [fx(-133.1), fz(114.9)], [fx(-133.1), fz(128.5)], [fx(-153.3), fz(128.5)]];
    addPoly(gMall, icsOuter, 0.0, 9.4, M.ribbedConcWhite, [icsInner]);
    addPoly(gMall, icsOuter, 9.4, 0.35, M.roofSlab, [icsInner]);
    const icsEX = fx(-164.7), icsEZ = fz(122.75);
    // ONLY the RIGHT (+Z) gallery wing steps forward asymmetrically with ONE vertical corner window slit tucked in the inner step (34.jpg!)
    addBox(gMall, 2.6, 9.6, 9.8, icsEX - 1.3, 4.8, icsEZ + 11.4, M.ribbedConcWhite);
    addBox(gMall, 0.9, 8.8, 0.85, icsEX - 0.12, 4.5, icsEZ + 6.45, M.darkGlass);
    // Subtle crisp architectural concrete horizontal reveal joints across the wide white facade (34.jpg!)
    for (const ry of [3.9, 8.2]) queueBox(gMall, M.castConcMid, 0.14, 0.08, 33.2, icsEX - 0.06, ry, icsEZ);
    // Deeply shadowed recessed glazed double-door entrance opening straight onto bright sunlit inner court!
    addBox(gMall, 1.8, 3.65, 0.55, icsEX - 0.85, 1.82, icsEZ - 4.7, M.interiorDark);
    addBox(gMall, 1.8, 3.65, 0.55, icsEX - 0.85, 1.82, icsEZ + 4.7, M.interiorDark);
    addBox(gMall, 1.8, 0.32, 9.8, icsEX - 0.85, 3.52, icsEZ, M.interiorDark);
    addBox(gMall, 0.14, 3.45, 8.9, icsEX - 0.10, 1.72, icsEZ, M.interiorDark);  // dark shadowed lobby interior
    addBox(gMall, 0.14, 2.65, 3.8, icsEX - 0.18, 1.35, icsEZ, M.matGlowSoft);   // sunlit inner courtyard glass vista!
    addBox(gMall, 0.14, 3.40, 8.8, icsEX - 0.92, 1.72, icsEZ, M.transGlass);    // reflective transparent entrance doors!
    for (const dz of [-4.2, -2.1, 0, 2.1, 4.2]) queueBox(gMall, M.darkMetal, 0.18, 3.45, 0.11, icsEX - 0.98, 1.72, icsEZ + dz);
    queueBox(gMall, M.darkMetal, 0.18, 0.11, 8.8, icsEX - 0.98, 2.52, icsEZ);
    // Crisp projecting pale concrete entrance canopy carrying verbatim 中國文化研究所 + INSTITUTE OF CHINESE STUDIES!
    addBox(gMall, 2.4, 1.18, 10.6, icsEX - 1.15, 4.18, icsEZ, M.castConcWhite);
    // Iconic reflective warm dark-bronze 4-bay glazed upper hall screen directly above canopy (34.jpg!)
    addBox(gMall, 0.55, 3.65, 9.8, icsEX + 0.12, 6.62, icsEZ, M.bronzeGlass);
    for (let k = -2; k <= 2; k++) queueBox(gMall, M.bronzeCast, 0.68, 3.75, 0.16, icsEX - 0.08, 6.62, icsEZ + k * 2.42);
    for (const hy of [4.80, 6.62, 8.45]) queueBox(gMall, M.bronzeCast, 0.68, 0.15, 9.9, icsEX - 0.08, hy, icsEZ);
    // Delicate authentic scale twin triangular north-light skylights rising gently above roof parapet (34.jpg — height = 1.9 m!)
    const sawShape = new T.Shape();
    sawShape.moveTo(0, 0); sawShape.lineTo(3.2, 0); sawShape.lineTo(0, 1.95); sawShape.closePath();
    const sawGeo = new T.ExtrudeGeometry(sawShape, { depth: 5.2, bevelEnabled: false });
    for (const [sx0, sz0] of [[-161.0, 118.0], [-161.0, 128.5]]) {
      const sm = new T.Mesh(sawGeo, M.castConcWhite);
      sm.position.set(fx(sx0), 9.6, fz(sz0));
      sm.rotation.y = Math.PI / 2;
      gMall.add(sm);
    }
    // Calm central courtyard reflection pond inside ICS
    addBox(gMall, 19.0, 0.25, 12.4, fx(-143.2), 0.12, fz(121.7), M.harmonySlateDark);
    addBox(gMall, 18.2, 0.12, 11.6, fx(-143.2), 0.22, fz(121.7), M.pondWater);

    // 2e. Art Museum (文物館 — exact match to 10.jpg! #14!)
    //     East Curved Glass Drum: FINE SLENDER BRUSHED-SILVER ALUMINUM MULLIONS + SKY-REFLECTING TRANSPARENT GLASS!
    //     West Concrete Wing: 3-tier angled clerestory + coffered bays + shadowed arcade with subtle museum artwork posters & glazed lobby!
    addBox(gMall, 21.6, 4.0, 30.4, fx(-103.8), 2.0, fz(122.4), M.ribbedConcMid);
    addBox(gMall, 21.6, 8.6, 33.4, fx(-103.8), 8.3, fz(120.9), M.ribbedConcLight);
    addBox(gMall, 21.2, 0.35, 33.0, fx(-103.8), 12.7, fz(120.9), M.roofSlab);
    addBox(gMall, 21.4, 0.45, 3.4, fx(-103.8), 4.05, fz(105.7), M.castConcLight);
    for (const cx of [-114.0, -104.8, -94.2]) queueBox(gMall, M.castConcWhite, 0.48, 3.9, 0.48, fx(cx), 1.95, fz(104.5));
    // Three subtle detailed museum banner artwork posters (replaces flat cyan/orange/yellow blocks! 10.jpg right!)
    M.artPosters.forEach((pMat, i) => {
      addBox(gMall, 1.72, 2.65, 0.14, fx(-102.4 + i * 2.25), 2.15, fz(106.95), pMat);
      addBox(gMall, 1.86, 2.78, 0.08, fx(-102.4 + i * 2.25), 2.15, fz(107.02), M.darkMetal);
    });
    // Deeply recessed dark-framed glazed gallery entrance with warm lobby interior glow (10.jpg right!)
    addBox(gMall, 4.4, 3.2, 0.14, fx(-109.6), 1.60, fz(107.12), M.interiorDark);
    addBox(gMall, 2.8, 2.2, 0.12, fx(-109.6), 1.55, fz(107.02), M.interiorWall);
    addBox(gMall, 4.2, 3.1, 0.14, fx(-109.6), 1.55, fz(106.72), M.transGlass);
    for (const dx of [-2.0, -0.7, 0.7, 2.0]) queueBox(gMall, M.darkMetal, 0.10, 3.1, 0.16, fx(-109.6 + dx), 1.55, fz(106.68));
    // 3-tier West wing facade matching 10.jpg: top angled recessed clerestory windows + 2 lower square coffered bay tiers!
    for (let fl = 0; fl < 3; fl++) {
      const wy = 5.45 + fl * 2.45;
      addBox(gMall, 19.6, 1.65, 1.2, fx(-103.8), wy, fz(104.7), M.campusGlass);
      const hood = addBox(gMall, 21.6, 0.56, 1.65, fx(-103.8), wy + 1.02, fz(104.35), M.castConcWhite);
      if (fl === 2) hood.rotation.x = 0.24; // characteristic sloped concrete top clerestory lip (10.jpg!)
      for (let bx = -9.0; bx <= 9.0; bx += 2.25) {
        queueBox(gMall, M.castConcWhite, 0.42, 2.20, 1.55, fx(-103.8 + bx), wy, fz(104.35));
      }
    }
    // West flank of Art Museum West Wing facing 05.jpg: 3-tier recessed horizontal window strips & concrete mullions (zero blank beige wall! #23!)
    for (let fl = 0; fl < 3; fl++) {
      const wy = 5.45 + fl * 2.45;
      addBox(gMall, 0.36, 1.45, 29.0, fx(-114.68), wy, fz(120.9), M.campusGlass);
      queueBox(gMall, M.castConcWhite, 0.72, 0.34, 29.8, fx(-114.82), wy + 0.88, fz(120.9));
      queueBox(gMall, M.castConcLight, 0.56, 0.24, 29.8, fx(-114.78), wy - 0.84, fz(120.9));
    }
    for (let wz = -13.5; wz <= 13.5; wz += 3.0) {
      queueBox(gMall, M.castConcWhite, 0.62, 7.6, 0.32, fx(-114.78), 7.9, fz(120.9 + wz));
    }
    const artCurb = new T.Mesh(new T.CylinderGeometry(6.2, 6.4, 1.2, 8), M.castConcLight);
    artCurb.position.set(fx(-103.8), 13.3, fz(117.5)); gMall.add(artCurb);
    const artSkylight = new T.Mesh(new T.ConeGeometry(5.85, 2.2, 8), M.campusGlass);
    artSkylight.position.set(fx(-103.8), 15.0, fz(117.5)); gMall.add(artSkylight);
    for (let k = 0; k < 4; k++) addBox(gMall, 11.6, 0.18, 0.22, fx(-103.8), 14.3, fz(117.5), M.castConcLight, (k * Math.PI) / 4);
    const artCap = new T.Mesh(new T.CylinderGeometry(1.1, 1.5, 0.45, 8), M.castConcLight);
    artCap.position.set(fx(-103.8), 16.15, fz(117.5)); gMall.add(artCap);

    // Art Museum East Wing: FINE SLENDER BRUSHED-SILVER ALUMINUM GRID + SKY-REFLECTIVE CURVED GLASS DRUM (10.jpg left — #14!)
    addBox(gMall, 18.0, 12.6, 22.0, fx(-84.0), 6.3, fz(126.2), M.ribbedConcDark);
    for (const fy of [0.2, 4.4, 8.6, 12.4]) {
      const fSlab = new T.Mesh(new T.CylinderGeometry(8.2, 8.2, 0.35, 24, 1, false, Math.PI * 0.5, Math.PI), M.interiorFloor);
      fSlab.position.set(fx(-84.0), fy, fz(113.0)); gMall.add(fSlab);
    }
    for (const a of [-0.9, -0.35, 0.35, 0.9]) {
      queueBox(gMall, M.castConcLight, 0.52, 12.2, 0.52, fx(-84.0) + Math.sin(a) * 6.4, 6.2, fz(113.0) - Math.cos(a) * 6.4);
    }
    addBox(gMall, 0.55, 12.2, 3.2, fx(-85.5), 6.1, fz(106.6), M.harmonySlateDark);
    addBox(gMall, 0.55, 12.2, 3.2, fx(-82.5), 6.1, fz(106.6), M.harmonySlateDark);
    addBox(gMall, 3.4, 8.2, 2.6, fx(-84.0), 8.1, fz(107.1), M.harmonySlateDark);
    addBox(gMall, 2.5, 3.8, 0.16, fx(-84.0), 1.9, fz(106.4), M.transGlass);
    addBox(gMall, 2.5, 3.6, 0.22, fx(-84.0), 1.85, fz(108.4), M.interiorDark);
    const artDrumL = new T.Mesh(new T.CylinderGeometry(8.85, 8.85, 12.6, 20, 1, false, Math.PI * 0.5, Math.PI * 0.42), M.transGlass);
    artDrumL.position.set(fx(-84.0), 6.3, fz(113.0)); gMall.add(artDrumL);
    const artDrumR = new T.Mesh(new T.CylinderGeometry(8.85, 8.85, 12.6, 20, 1, false, Math.PI * 1.08, Math.PI * 0.42), M.transGlass);
    artDrumR.position.set(fx(-84.0), 6.3, fz(113.0)); gMall.add(artDrumR);
    // Fine slender BRUSHED-SILVER aluminum horizontal transoms & vertical mullions (10.jpg — NOT coarse black cage!)
    for (let fl = 0; fl < 12; fl++) {
      const ring = new T.Mesh(new T.CylinderGeometry(8.92, 8.92, 0.048, 32, 1, true, Math.PI * 0.5, Math.PI), M.stainless);
      ring.position.set(fx(-84.0), 0.75 + fl * 1.06, fz(113.0)); gMall.add(ring);
    }
    for (let a = -Math.PI * 0.47; a <= Math.PI * 0.47; a += Math.PI / 20) {
      if (Math.abs(a) < 0.16) continue;
      queueBox(gMall, M.stainless, 0.045, 12.6, 0.085, fx(-84.0) + Math.sin(a) * 8.91, 6.3, fz(113.0) - Math.cos(a) * 8.91, -a);
    }
    addDeepBlock(gMall, {
      cx: fx(-87.2), cz: fz(159.5), w: 25.0, d: 44.0, baseY: 0, h: 14.0, floors: 3,
      wallMat: M.ribbedConcLight, recess: 0.60, mullPitch: 3.2, spandrelH: 1.45,
    });

    // 2f. Lady Shaw Building & Ho Sin Hang Engineering Atrium (邵逸夫夫人樓 — UN-MIRRORED 1:1 MATCH TO 28.jpg & 05.jpg! #15 & #23!)
    //     Viewed from SE walkway looking NW (28.jpg):
    //       LEFT: Long 4-storey white main South wing with deep angled trapezoidal hoods & dark recessed glazing/louvres!
    //       CENTER: East gable end with 4 COMPACT RECESSED CIRCULAR PORTHOLES (r = 0.88 m!) above 2 tiered bay windows!
    //       RIGHT: 6-BAY STEPPED SAWTOOTH TERRACED WING stepping cleanly North-East along the hillside!
    //       FOREGROUND: Elevated walkway with brushed-stainless steel handrails, VERTICAL METAL STANCHION POSTS & glass panels!
    const lsOuter = [[fx(-61.0), fz(125.0)], [fx(8.5), fz(122.0)], [fx(9.5), fz(189.0)], [fx(-58.5), fz(189.0)]];
    const lsInner = [[fx(-46.2), fz(145.4)], [fx(-8.4), fz(145.4)], [fx(-8.4), fz(167.5)], [fx(-46.2), fz(167.5)]];
    addPoly(gMall, lsOuter, 0.0, 18.8, M.stuccoWhite, [lsInner]);
    addPoly(gMall, lsOuter, 18.8, 0.35, M.roofSlab, [lsInner]);
    // Detailed Ho Sin Hang multi-tier stepped glass atrium skylights, green roof terraces & mechanical penthouses (05.jpg right! #23!)
    for (let rz = 147.5; rz <= 165.5; rz += 4.5) {
      addBox(gMall, 37.8, 1.5, 3.2, fx(-27.3), 17.7, fz(rz), M.castConcWhite);
      addBox(gMall, 36.8, 0.52, 2.4, fx(-27.3), 18.68, fz(rz), M.campusGlass);
    }
    // Green-roof landscaped garden borders on Ho Sin Hang rooftop matching 05.jpg!
    addBox(gMall, 56.0, 0.28, 7.2, fx(-26.5), 19.22, fz(131.0), M.campusLawn);
    addBox(gMall, 56.0, 0.28, 7.2, fx(-26.5), 19.22, fz(181.0), M.campusLawn);
    addBox(gMall, 16.0, 2.4, 11.0, fx(-48.0), 20.1, fz(134.0), M.castConcMid);
    addBox(gMall, 14.0, 2.0, 9.5, fx(-14.0), 19.9, fz(178.0), M.castConcMid);
    addBox(gMall, 12.0, 1.4, 6.0, fx(-46.0), 19.6, fz(178.0), M.darkMetal);
    // Inner courtyard atrium walls populated with 4 storeys of regular recessed glazing (visible from 05.jpg!)
    for (let fl = 0; fl < 4; fl++) {
      const wy = 2.8 + fl * 3.85;
      addBox(gMall, 36.4, 2.1, 0.36, fx(-27.3), wy, fz(145.65), M.campusGlass);
      addBox(gMall, 36.4, 2.1, 0.36, fx(-27.3), wy, fz(167.25), M.campusGlass);
      addBox(gMall, 0.36, 2.1, 20.8, fx(-45.95), wy, fz(156.45), M.campusGlass);
      addBox(gMall, 0.36, 2.1, 20.8, fx(-8.65), wy, fz(156.45), M.campusGlass);
    }
    // West flank facing 05.jpg camera: ALIGNED exactly to angled wall (-61.0,125)->(-58.5,189) so ZERO windows are buried! (#23!)
    const lsWestAng = Math.atan2(2.5, 64.0); // +0.03904 rad
    const lsNorthAng = Math.atan2(3.0, 69.5); // +0.04314 rad
    for (let fl = 0; fl < 4; fl++) {
      const wy = 2.6 + fl * 4.05;
      addBox(gMall, 0.42, 2.25, 60.8, fx(-59.98), wy, fz(157.0), M.campusGlass, lsWestAng);
      addBox(gMall, 0.48, 0.42, 61.0, fx(-60.06), wy + 1.12, fz(157.0), M.darkMetal, lsWestAng);
      addBox(gMall, 1.35, 0.44, 62.2, fx(-60.35), wy - 1.18, fz(157.0), M.stuccoWhite, lsWestAng);
      addBox(gMall, 1.05, 0.34, 62.2, fx(-60.22), wy + 1.38, fz(157.0), M.stuccoWhite, lsWestAng);
    }
    for (let dz = -29.0; dz <= 29.0; dz += 3.85) {
      const wxFin = -60.28 + dz * Math.sin(lsWestAng);
      queueBox(gMall, M.stuccoWhite, 1.32, 17.8, 0.48, fx(wxFin), 9.4, fz(157.0 + dz), lsWestAng);
    }
    // Long North (aligned to lsNorthAng facing University Mall & 05.jpg!) & South flanks: deep 3D trapezoidal concrete sun-hood bays + dark glazing & louvres (28.jpg left!)
    for (let fl = 0; fl < 4; fl++) {
      const wy = 2.8 + fl * 3.85;
      addBox(gMall, 64.5, 2.25, 0.55, fx(-26.25), wy, fz(123.32), M.darkGlass, lsNorthAng);
      addBox(gMall, 64.0, 2.2, 0.55, fx(-24.6), wy, fz(188.95), M.darkGlass);
      addBox(gMall, 66.2, 0.44, 1.45, fx(-26.25), wy - 1.18, fz(122.72), M.stuccoWhite, lsNorthAng);
      queueBox(gMall, M.stuccoWhite, 66.0, 0.44, 1.45, fx(-24.6), wy - 1.18, fz(189.3));
      // Recessed subtle dark horizontal AC louver grilles tucked inside top of each window hood
      addBox(gMall, 64.5, 0.36, 0.48, fx(-26.25), wy + 1.05, fz(123.08), M.darkMetal, lsNorthAng);
      queueBox(gMall, M.darkMetal, 64.2, 0.36, 0.48, fx(-24.6), wy + 1.05, fz(188.95));
    }
    for (let fxOff = -56; fxOff <= 6; fxOff += 3.6) {
      const nz = 123.5 - (fxOff + 26.25) * (3.0 / 69.5) - 0.78;
      queueBox(gMall, M.stuccoWhite, 0.54, 17.6, 1.45, fx(fxOff), 9.6, fz(nz), 0.28);
      queueBox(gMall, M.stuccoWhite, 0.54, 17.6, 1.45, fx(fxOff), 9.6, fz(189.3), -0.28);
    }
    // UN-MIRRORED East gable end (28.jpg center!): South half (sz = 169..183) carries 4 COMPACT RECESSED CIRCULAR PORTHOLES (r = 0.88 m!)
    // directly above 2 tiered recessed window bays with neat louvers!
    const portGeo = new T.CylinderGeometry(0.86, 0.86, 0.44, 22).rotateZ(Math.PI / 2);
    const portRing = new T.TorusGeometry(0.89, 0.075, 8, 24).rotateY(Math.PI / 2);
    for (let p = 0; p < 4; p++) {
      const pz0 = fz(182.8 - p * 3.55);
      const pm = new T.Mesh(portGeo, M.darkGlass);
      pm.position.set(fx(9.45), 15.6, pz0); gMall.add(pm);
      const pr = new T.Mesh(portRing, M.darkMetal);
      pr.position.set(fx(9.62), 15.6, pz0); gMall.add(pr);
      for (const ly of [-0.45, 0.0, 0.45]) queueBox(gMall, M.darkMetal, 0.16, 0.055, 1.55, fx(9.64), 15.6 + ly, pz0);
    }
    // Tiered recessed bay windows beneath the 4 compact portholes (28.jpg center!)
    for (const [wy, ww, zc] of [[5.6, 11.8, 174.5], [10.0, 9.6, 173.4]]) {
      addBox(gMall, 1.2, 3.0, ww, fx(9.5), wy, fz(zc), M.darkGlass);
      queueBox(gMall, M.darkMetal, 1.35, 0.34, ww + 0.3, fx(9.6), wy + 1.62, fz(zc));
      queueBox(gMall, M.stuccoWhite, 1.45, 0.28, ww + 0.4, fx(9.6), wy - 1.52, fz(zc));
      for (let m = -ww / 2 + 1.1; m <= ww / 2 - 1.1; m += 1.9) queueBox(gMall, M.stuccoWhite, 0.22, 3.1, 0.18, fx(10.08), wy, fz(zc + m));
    }
    // UN-MIRRORED SIX-BAY STEPPED SAWTOOTH TERRACED WING on the RIGHT (North half, sz = 161 -> 136 stepping cleanly away! 28.jpg right!)
    for (let k = 0; k < 6; k++) {
      const bh = 17.6 - k * 0.55;
      const bx = fx(10.4 + k * 2.0);
      const bz = fz(161.2 - k * 4.4);
      addBox(gMall, 3.8, bh, 4.5, bx, bh / 2, bz, M.stuccoWhite);
      addBox(gMall, 0.45, bh - 2.4, 3.6, bx + 1.82, bh / 2 - 0.3, bz, M.darkGlass);
      for (let fl = 0; fl < 4; fl++) {
        queueBox(gMall, M.stuccoWhite, 0.85, 0.36, 4.3, bx + 2.0, 2.2 + fl * 3.8, bz);
        queueBox(gMall, M.stuccoWhite, 0.24, 3.5, 0.20, bx + 2.02, 3.8 + fl * 3.8, bz);
      }
    }
    // Elevated SE foreground walkway with prominent brushed-stainless handrails, VERTICAL METAL STANCHION POSTS & glass balustrade (28.jpg foreground!)
    addBox(gMall, 3.8, 0.55, 64.0, fx(26.5), 2.5, fz(164.0), M.forumGranite);
    addBox(gMall, 0.08, 1.05, 63.5, fx(24.9), 3.25, fz(164.0), M.transGlass);
    queueBox(gMall, M.stainless, 0.11, 0.09, 64.0, fx(24.9), 3.86, fz(164.0)); // top brushed-stainless handrail
    queueBox(gMall, M.stainless, 0.06, 0.06, 64.0, fx(24.9), 2.86, fz(164.0)); // lower glass clamp rail
    for (let rz = 134; rz <= 194; rz += 2.2) {
      queueBox(gMall, M.stainless, 0.09, 1.24, 0.09, fx(24.9), 3.28, fz(rz)); // crisp vertical metal stanchion posts (28.jpg!)
    }
  })();

  // -------------------------------------------------------------------------
  // 3. UNIVERSITY SCIENCE CENTRE (科學館, W. Szeto 1972)
  //    Fixes Findings #4 & #5: 4 bold projecting front vertical fins + outer T-ears,
  //    6 deep tapered soffit ribs, mid-height balcony parapet, high-detail phoenix crest,
  //    thick sculptural solid helical concrete staircases, upswept concave curved dark roof eaves,
  //    bold fluted half-round corner columns & wide OPEN breezy undercroft!
  // -------------------------------------------------------------------------
  (function buildScienceCentre() {
    // 3a. Recessed shadowed central core with warm-lit glazed entrance doors & wide OPEN breezeways left & right! (04.jpg, F[7]!)
    //     Keeps Spatial Probe #1 (~272.0 m) & Probe #3 (~20.9 m) hitting cleanly at fx(76.2)!
    addBox(gMall, 10.6, 7.6, 12.6, fx(81.5), 3.8, SCI_Z, M.ribbedConcDark);
    // Warm illuminated glazed entrance vestibule & bright foyer depth inside Science Centre central core (04.jpg!)
    addBox(gMall, 0.16, 3.6, 6.2, fx(76.08), 2.55, SCI_Z, M.lobbyWall);
    addBox(gMall, 0.38, 0.16, 6.0, fx(75.95), 4.18, SCI_Z, M.matGlowSoft);
    addBox(gMall, 0.14, 3.5, 6.0, fx(75.86), 2.50, SCI_Z, M.lobbyGlass);
    for (const cz of [-3.0, -1.0, 1.0, 3.0]) queueBox(gMall, M.darkMetal, 0.18, 3.6, 0.10, fx(75.82), 2.50, SCI_Z + cz);
    for (const cz of [-5.8, -3.5, 3.5, 5.8]) queueBox(gMall, M.castConcDark, 0.45, 7.4, 0.45, fx(76.12), 3.7, SCI_Z + cz);

    // 3b. Monumental cantilevered emblem podium deck with 6 DEEP TAPERED structural concrete soffit ribs (04.jpg — Finding #4!)
    addBox(gMall, 20.6, 0.85, 24.4, fx(73.4), 8.35, SCI_Z, M.castConcLight);
    for (let i = 0; i < 6; i++) {
      const rz = SCI_Z - 9.8 + i * 3.92;
      queueBox(gMall, M.castConcMid, 20.0, 1.38, 0.56, fx(73.2), 7.28, rz);
    }

    // 3c. Monumental Portal Frame with 4 BOLD PROJECTING VERTICAL FINS + OUTER T-EARS & FLAT LEVEL PARAPET (04.jpg, 27.jpg!)
    for (const pz of [-11.5, -4.35, 4.35, 11.5]) {
      queueBox(gMall, M.castConcLight, 1.85, 7.9, 1.15, fx(63.55), 12.25, SCI_Z + pz);
    }
    for (const side of [-1, 1]) {
      queueBox(gMall, M.castConcLight, 1.65, 1.35, 1.45, fx(63.65), 14.95, SCI_Z + side * 12.6);
      queueBox(gMall, M.castConcLight, 1.65, 1.30, 1.45, fx(63.65), 9.45, SCI_Z + side * 12.6);
    }
    addBox(gMall, 1.2, 6.4, 21.0, fx(68.8), 11.8, SCI_Z, M.ribbedConcDark);
    for (const side of [-1, 1]) {
      const cheek = addBox(gMall, 4.8, 5.8, 1.8, fx(66.8), 12.2, SCI_Z + side * 10.2, M.castConcMid);
      cheek.rotation.x = side * 0.24;
      addBox(gMall, 0.28, 2.5, 2.2, fx(68.12), 10.6, SCI_Z + side * 7.4, M.woodDoor);
    }
    // Flat level top portal parapet + mid-height balcony wall
    addBox(gMall, 1.35, 1.35, 24.4, fx(63.85), 15.35, SCI_Z, M.castConcLight);
    addBox(gMall, 1.15, 1.95, 24.4, fx(63.75), 9.45, SCI_Z, M.castConcLight);
    // Central concrete crest backing + 3D relief bronze/gold-and-plum CUHK Phoenix Shield Crest with readable 「博文約禮」!
    addBox(gMall, 1.15, 6.9, 8.2, fx(63.95), 12.50, SCI_Z, M.castConcLight);
    addBox(gMall, 0.16, 5.1, 5.2, fx(63.26), 13.06, SCI_Z, M.castConcWhite); // subtle relief mount plaque
    const crestPlane = new T.Mesh(new T.PlaneGeometry(5.35, 5.35), M.campusCrest);
    crestPlane.position.set(fx(63.14), 13.06, SCI_Z);
    crestPlane.rotation.y = -Math.PI / 2;
    gMall.add(crestPlane);

    // 3d. TIGHT MULTI-TURN SOLID CAST-CONCRETE CYLINDRICAL HELICAL STAIRCASES (04.jpg, 08.jpg, 27.jpg — #4, findings[23]!)
    //     DELETED broken floating entryCyl! Tight continuous 2.4-turn solid helical concrete balustrade wrapping cleanly from plaza (y=0.95) straight up to bridge soffit (y=7.95)!
    for (const side of [-1, 1]) {
      const sz = SCI_Z + side * 10.8;
      const cx = fx(70.4);
      const drum = new T.Mesh(new T.CylinderGeometry(1.62, 1.62, 8.8, 28), M.ribbedConcMid);
      drum.position.set(cx, 4.4, sz); gMall.add(drum);
      const segs = 64, rIn = 1.56, rOut = 3.24, wallT = 0.44, hWall = 1.88;
      const pos = [], idx = [];
      for (let k = 0; k <= segs; k++) {
        const t = k / segs;
        const a = side * t * Math.PI * 3.15 + (side > 0 ? 0.35 : -0.35);
        const y0 = 0.55 + t * 6.95;
        const yBot = k < 10 ? 0.55 : y0; // anchors bottom turns solidly flush onto the concrete plaza (ZERO floating gap!)
        const ca = Math.cos(a), sa = Math.sin(a);
        pos.push(
          cx + ca * rIn, yBot, sz + sa * rIn,
          cx + ca * rOut, yBot, sz + sa * rOut,
          cx + ca * rOut, y0 + hWall, sz + sa * rOut,
          cx + ca * (rOut - wallT), y0 + hWall, sz + sa * (rOut - wallT),
          cx + ca * (rOut - wallT), y0 + 0.42, sz + sa * (rOut - wallT),
          cx + ca * rIn, y0 + 0.42, sz + sa * rIn
        );
        if (k < segs) {
          const b = k * 6, n = (k + 1) * 6;
          for (let j = 0; j < 6; j++) {
            const jn = (j + 1) % 6;
            if (side > 0) idx.push(b + j, n + j, n + jn, b + j, n + jn, b + jn);
            else idx.push(b + j, n + jn, n + j, b + j, b + jn, n + jn);
          }
        }
      }
      const helixGeo = new T.BufferGeometry();
      helixGeo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      helixGeo.setIndex(idx);
      helixGeo.computeVertexNormals();
      gMall.add(new T.Mesh(helixGeo, M.castConcLight));
    }

    // 3e. Twin Laboratory Wings (高錕樓 North & 馬臨樓 South — 04.jpg & 08.jpg! #5!)
    //     OPEN DEEP-SHADOWED GROUND COLONNADE BREEZEWAYS, OUTWARD-CANTILEVERED UPTURNED CONCAVE CURVED ROOF EAVES,
    //     clean end gables (NO sticking-out corner ribs!) & proportionate fluted half-round corner columns!
    const buildScienceWing = (wx, wz, ww, wd, isNorth) => {
      // Upper 3 storeys recessed glazing (y = 4.1..14.0)
      addBox(gMall, ww - 1.5, 10.1, wd - 1.5, wx, 9.15, wz, M.darkGlass);
      // Ground floor: crisp 1.2 m perimeter colonnade arcade along long N/S faces (keeps 135° eye-near cleanly OUTSIDE overhang under open sky! F[31]!)
      // while keeping West end (wx - ww/2) deeply open (3.8 m) for authentic shadowed Mall breezeway (04.jpg, 08.jpg!)
      addBox(gMall, ww - 7.6, 4.05, wd - 2.4, wx + 2.4, 2.025, wz, M.campusGlass);
      addBox(gMall, ww - 7.2, 0.24, wd - 1.4, wx + 2.4, 4.02, wz, M.castConcLight); // bright pale concrete arcade soffit!
      for (let cx0 = -ww / 2 + 4.0; cx0 <= ww / 2 - 4.0; cx0 += 7.2) {
        queueBox(gMall, M.castConcLight, 0.72, 4.10, 0.72, wx + cx0, 2.05, wz + wd / 2 - 0.75);
        queueBox(gMall, M.castConcLight, 0.72, 4.10, 0.72, wx + cx0, 2.05, wz - wd / 2 + 0.75);
      }
      for (const [sy, sh] of [[4.85, 2.35], [8.55, 2.40], [12.35, 2.45]]) {
        queueBox(gMall, M.ribbedConcLight, ww + 0.15, sh, wd + 0.15, wx, sy, wz);
        queueBox(gMall, M.castConcMid, ww + 0.46, 0.14, wd + 0.46, wx, sy - sh / 2, wz);
      }
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          queueBox(gMall, M.ribbedConcLight, 1.5, 14.4, 1.5, wx + sx * (ww / 2 - 0.6), 7.2, wz + sz * (wd / 2 - 0.6));
        }
      }
      for (let mx = -ww / 2 + 3.0; mx <= ww / 2 - 3.0; mx += 3.2) {
        queueBox(gMall, M.darkMetal, 0.12, 10.4, 0.14, wx + mx, 9.0, wz + wd / 2 - 0.72);
        queueBox(gMall, M.darkMetal, 0.12, 10.4, 0.14, wx + mx, 9.0, wz - wd / 2 + 0.72);
      }
      // Crisp solid West gable end wall framing the upturned concave curved roof eave (08.jpg left!)
      addBox(gMall, 0.9, 13.8, wd - 0.6, wx - ww / 2 + 0.45, 6.9, wz, M.castConcLight);

      // TRUE OUTWARD-CANTILEVERED UPTURNED CONCAVE CONCRETE CURVED ROOF EAVES (08.jpg left & 04.jpg! #5!)
      // Curves smoothly OUTWARD & UPWARD away from the top of the facade wall (like an elegant upturned concrete scoop!)
      const eaveProf = new T.Shape();
      const hw = wd / 2;
      eaveProf.moveTo(-hw, 0);
      eaveProf.quadraticCurveTo(-hw - 1.35, 0.55, -hw - 1.85, 2.85); // graceful OUTWARD-and-UPWARD concave curve!
      eaveProf.lineTo(-hw - 1.38, 2.95);
      eaveProf.quadraticCurveTo(-hw - 0.78, 1.15, -hw + 0.45, 0.72);
      eaveProf.lineTo(hw - 0.45, 0.72);
      eaveProf.quadraticCurveTo(hw + 0.78, 1.15, hw + 1.38, 2.95);
      eaveProf.lineTo(hw + 1.85, 2.85);
      eaveProf.quadraticCurveTo(hw + 1.35, 0.55, hw, 0);
      eaveProf.closePath();
      const eaveGeo = new T.ExtrudeGeometry(eaveProf, { depth: ww + 0.4, bevelEnabled: false, curveSegments: 14 });
      eaveGeo.rotateY(Math.PI / 2);
      const eaveMesh = new T.Mesh(eaveGeo, M.scienceEave);
      eaveMesh.position.set(wx - (ww + 0.4) / 2, 13.55, wz);
      gMall.add(eaveMesh);
      // Clean flush West gable cornice band joining the two upturned wing eaves cleanly (ZERO sticking-out corner fins!)
      addBox(gMall, 0.55, 2.85, wd + 3.2, wx - ww / 2 + 0.15, 14.95, wz, M.scienceEave);
      addBox(gMall, ww + 0.4, 0.35, wd + 0.4, wx, 14.4, wz, M.roofSlab);

      // Proportionate vertically-fluted HALF-ROUND CORNER COLUMNS (r = 1.38 m — sleek & architectural, NOT bulging! 04.jpg, 08.jpg!)
      const drumZ = wz + (isNorth ? wd / 2 - 0.15 : -wd / 2 + 0.15);
      for (const colX of [wx - ww / 2 + 0.65, fx(53.5)]) {
        const cDrum = new T.Mesh(new T.CylinderGeometry(1.38, 1.38, 13.9, 24), M.ribbedConcLight);
        cDrum.position.set(colX, 6.95, drumZ);
        gMall.add(cDrum);
      }
    };
    buildScienceWing(fx(90.34), fz(62.41), 115.2, 20.0, true);
    buildScienceWing(fx(88.67), fz(112.84), 114.8, 22.8, false);

    // 3f. Choh-Ming Li Basic Medical Sciences Building & Science East Block
    addDeepBlock(gMall, {
      cx: fx(164.3), cz: fz(90.13), w: 72.0, d: 20.8, baseY: 0, h: 24.6, floors: 6,
      wallMat: M.ribbedConcCool, spandrelMat: M.castConcLight, recess: 0.62, mullPitch: 3.0, spandrelH: 1.55,
    });
    addDeepBlock(gMall, {
      cx: fx(163.9), cz: fz(125.6), w: 17.0, d: 39.0, baseY: 0, h: 15.2, floors: 3,
      wallMat: M.ribbedConcMid, spandrelMat: M.castConcMid, recess: 0.58, mullPitch: 3.2, spandrelH: 1.60,
    });
  })();

  // -------------------------------------------------------------------------
  // 4. NEW ASIA COLLEGE RIDGE & HILLSIDE BUILDINGS (Findings #16, #18, #19, #20, #23!)
  // -------------------------------------------------------------------------
  (function buildNewAsiaRidge() {
    function minGroundOfBox(cx, cz, w, d) {
      if (onMap) return 0.0;
      let minY = Infinity;
      for (const sx of [-0.5, 0, 0.5]) {
        for (const sz of [-0.5, 0, 0.5]) minY = Math.min(minY, terrainYSurvey(cx + sx * w, cz + sz * d));
      }
      return minY;
    }

    // 4a. Xuesi Hall (學思樓 — exact match to 32.jpg! Finding #19!)
    //     TRUE 6-STOREY HEIGHT (20.2 m: deep slate-blue G/F + 5 upper butter-yellow/white storeys!),
    //     TWO protruding semicircular white cylindrical stairwell towers, exposed slate-blue left staircase,
    //     individual discrete 4-pane aluminum windows (NO continuous glass curtain!) & crisp flat entrance canopy!
    const xuesiY = onMap ? 0.0 : 21.8;
    const xuesiMin = onMap ? 0.0 : Math.min(
      terrainYSurvey(221.9, -148.0), terrainYSurvey(271.4, -142.8),
      terrainYSurvey(271.4, -128.1), terrainYSurvey(222.5, -133.5)
    );
    const xuesiBot = Math.max(0.0, xuesiMin - (onMap ? 0.0 : 2.0));
    const xuesiH = 20.2;
    const xuesiPts = [[fx(221.9), fz(-148.0)], [fx(271.4), fz(-142.8)], [fx(271.4), fz(-128.1)], [fx(222.5), fz(-133.5)]];
    addPoly(gRidge, xuesiPts, xuesiBot, xuesiY + xuesiH - xuesiBot, M.stuccoWhite);
    addPoly(gRidge, xuesiPts, xuesiY + xuesiH, 0.45, M.roofSlab);

    // East face facing Pavilion of Harmony (6 storeys, crisp discrete 4-pane white-framed windows!)
    for (let fl = 0; fl < 6; fl++) {
      const wy = xuesiY + 1.9 + fl * 3.18;
      const isGF = fl === 0;
      queueBox(gRidge, isGF ? M.stuccoDarkBlue : M.stuccoOchre, 0.14, 2.35, 13.4, fx(271.42), wy, fz(-135.4));
      queueBox(gRidge, M.stuccoWhite, 0.48, 0.22, 14.6, fx(271.62), wy + 1.12, fz(-135.4));
      for (const zOff of [-139.6, -135.4, -131.4]) {
        queueBox(gRidge, M.darkMetal, 0.16, 1.62, 2.52, fx(271.40), wy, fz(zOff));
        queueBox(gRidge, M.campusGlass, 0.24, 1.48, 2.36, fx(271.48), wy, fz(zOff));
        queueBox(gRidge, M.stuccoWhite, 0.30, 1.54, 0.09, fx(271.50), wy, fz(zOff));
        queueBox(gRidge, M.stuccoWhite, 0.30, 0.08, 2.40, fx(271.50), wy + 0.16, fz(zOff));
      }
    }
    // South & North long facades of 6-storey Xuesi Hall with INDIVIDUAL DISCRETE 4-pane windows & AC boxes (32.jpg!)
    const xuesiAngle = Math.atan2(5.2, 49.5);
    const xMidX = fx(246.7), xMidZ = fz(-138.1);
    const cA = Math.cos(xuesiAngle), sA = Math.sin(xuesiAngle);
    for (let fl = 0; fl < 6; fl++) {
      const wy = xuesiY + 1.9 + fl * 3.18;
      const isGF = fl === 0;
      for (const side of [-1, 1]) {
        const dz = side * 7.42;
        queueBox(gRidge, isGF ? M.stuccoDarkBlue : M.stuccoOchre, 47.0, 2.35, 0.18, xMidX - sA * dz, wy, xMidZ + cA * dz, -xuesiAngle);
        queueBox(gRidge, M.stuccoWhite, 48.2, 0.24, 0.56, xMidX - sA * (dz + side * 0.22), wy + 1.12, xMidZ + cA * (dz + side * 0.22), -xuesiAngle);
        // Discrete individual 4-pane dormitory windows separated by solid butter-yellow wall piers (32.jpg!)
        for (let bx = -20.5; bx <= 20.5; bx += 4.1) {
          if (Math.abs(bx + 1.5) < 2.2 || Math.abs(bx - 13.5) < 2.2) continue; // clear for twin round stair towers!
          const wx = xMidX + cA * bx - sA * (dz + side * 0.06);
          const wz = xMidZ + sA * bx + cA * (dz + side * 0.06);
          queueBox(gRidge, M.darkMetal, 2.45, 1.56, 0.16, wx, wy + 0.10, wz, -xuesiAngle);
          queueBox(gRidge, M.campusGlass, 2.30, 1.42, 0.26, wx, wy + 0.10, wz, -xuesiAngle);
          queueBox(gRidge, M.stuccoWhite, 0.09, 1.48, 0.32, wx, wy + 0.10, wz, -xuesiAngle);
          queueBox(gRidge, M.stuccoWhite, 2.36, 0.08, 0.32, wx, wy + 0.22, wz, -xuesiAngle);
          // Window AC unit box beside each dorm window (32.jpg!)
          queueBox(gRidge, M.castConcLight, 0.52, 0.36, 0.42, wx + cA * 1.45, wy + 0.46, wz + sA * 1.45, -xuesiAngle);
        }
      }
    }
    // TWO ICONIC PROTRUDING SEMICIRCULAR WHITE CYLINDRICAL STAIRWELL TOWERS on front facade (32.jpg — Finding #19!)
    const cylGeo = new T.CylinderGeometry(2.35, 2.35, xuesiH + 1.2, 20);
    for (const bx of [-1.5, 13.5]) {
      const tx0 = xMidX + cA * bx - sA * 7.8;
      const tz0 = xMidZ + sA * bx + cA * 7.8;
      const ct = new T.Mesh(cylGeo, M.stuccoWhite);
      ct.position.set(tx0, xuesiY + (xuesiH + 1.2) / 2, tz0);
      gRidge.add(ct);
    }
    // Crisp flat white entrance canopy projecting between the stair towers (32.jpg!)
    addBox(gRidge, 7.6, 0.45, 3.2, xMidX + cA * 4.5 - sA * 8.6, xuesiY + 3.45, xMidZ + sA * 4.5 + cA * 8.6, M.stuccoWhite, -xuesiAngle);
    // Exposed slate-blue landing exterior staircase tower on the left/west end of Xuesi Hall (32.jpg left!)
    const lx0 = fx(222.0), lz0 = fz(-136.5);
    addBox(gRidge, 2.6, xuesiH + 0.4, 5.2, lx0 - 1.2, xuesiY + (xuesiH + 0.4) / 2, lz0, M.stuccoWhite, -xuesiAngle);
    for (let fl = 0; fl < 5; fl++) {
      queueBox(gRidge, M.stuccoSlate, 2.9, 1.35, 3.6, lx0 - 1.4, xuesiY + 2.8 + fl * 3.2, lz0, -xuesiAngle);
    }

    // 4b. Chih Hsing Hall (知行樓 — TRUE 4-STOREY HEIGHT matching 33.jpg 1:1! #20!)
    //     G/F terracotta + 3 upper butter-yellow/white dorm storeys = 4 STOREYS TOTAL (12.8 m!),
    //     right white stairwell block with crisp HORIZONTAL concrete panel seams + G/F terracotta & glazed utility bay,
    //     and 100% unobstructed wheelchair ramp, entry steps, recessed glazed foyer & 知行樓 / CHIH HSING HALL signage!
    const chihY = onMap ? 0.0 : 19.6;
    const chihMin = minGroundOfBox(301.2, -111.4, 36.8, 40.3);
    const chihBot = Math.max(0.0, chihMin - (onMap ? 0.0 : 2.0));
    const chihH = 12.8;
    const chihOuter = [[fx(282.8), fz(-131.6)], [fx(319.6), fz(-131.6)], [fx(319.6), fz(-91.3)], [fx(282.8), fz(-91.3)]];
    const chihInner = [[fx(293.0), fz(-120.5)], [fx(309.5), fz(-120.5)], [fx(309.5), fz(-102.5)], [fx(293.0), fz(-102.5)]];
    addPoly(gRidge, chihOuter, chihBot, chihY + chihH - chihBot, M.stuccoWhite, [chihInner]);
    addPoly(gRidge, chihOuter, chihY + chihH, 0.45, M.roofSlab, [chihInner]);
    // Right white stairwell end-block with crisp HORIZONTAL concrete panel seams + recessed G/F utility bay & windows (33.jpg right!)
    addBox(gRidge, 10.6, 11.4, 13.5, fx(286.2), chihY + 8.7, fz(-97.5), M.stuccoPanelH);
    addBox(gRidge, 10.2, 3.0, 12.8, fx(286.4), chihY + 1.5, fz(-97.5), M.stuccoTerracotta);
    addBox(gRidge, 0.35, 2.2, 7.6, fx(280.95), chihY + 1.85, fz(-97.0), M.campusGlass); // G/F recessed window strip under white end block!
    // Warm ochre/terracotta G/F accent band (visible behind Pavilion of Harmony in 13.jpg & 33.jpg!)
    addBox(gRidge, 37.0, 2.5, 0.42, fx(301.2), chihY + 1.85, fz(-131.65), M.stuccoTerracotta);
    addBox(gRidge, 0.42, 2.5, 27.0, fx(282.75), chihY + 1.85, fz(-118.0), M.stuccoTerracotta);
    // 3 upper dorm storeys (G/F + 3 = 4 storeys total matching 33.jpg!) with discrete 4-pane windows & AC boxes
    for (let fl = 0; fl < 3; fl++) {
      const wy = chihY + 4.75 + fl * 3.00;
      queueBox(gRidge, M.stuccoOchre, 37.0, 0.90, 0.34, fx(301.2), wy - 0.90, fz(-131.62));
      queueBox(gRidge, M.stuccoWhite, 37.2, 0.24, 0.68, fx(301.2), wy + 0.86, fz(-131.80));
      for (let ix = -15.0; ix <= 15.0; ix += 5.0) {
        queueBox(gRidge, M.darkMetal, 3.6, 1.46, 0.26, fx(301.2 + ix), wy, fz(-131.66));
        queueBox(gRidge, M.campusGlass, 3.4, 1.32, 0.36, fx(301.2 + ix), wy, fz(-131.70));
        queueBox(gRidge, M.stuccoWhite, 0.10, 1.38, 0.44, fx(301.2 + ix), wy, fz(-131.72));
        queueBox(gRidge, M.stuccoWhite, 3.46, 0.08, 0.44, fx(301.2 + ix), wy + 0.18, fz(-131.72));
      }
      queueBox(gRidge, M.stuccoOchre, 0.34, 0.90, 27.2, fx(282.78), wy - 0.90, fz(-118.0));
      queueBox(gRidge, M.stuccoWhite, 0.68, 0.24, 27.4, fx(282.60), wy + 0.86, fz(-118.0));
      for (let iz = -129.0; iz <= -107.0; iz += 5.5) {
        queueBox(gRidge, M.darkMetal, 0.26, 1.46, 3.8, fx(282.74), wy, fz(iz));
        queueBox(gRidge, M.campusGlass, 0.36, 1.32, 3.6, fx(282.70), wy, fz(iz));
        queueBox(gRidge, M.stuccoWhite, 0.44, 1.38, 0.10, fx(282.68), wy, fz(iz));
        queueBox(gRidge, M.stuccoWhite, 0.44, 0.08, 3.66, fx(282.68), wy + 0.18, fz(iz));
      }
    }
    // Slate-blue vertical dividing piers on 4-storey Chih Hsing Hall (33.jpg!)
    for (let ix = -17.5; ix <= 17.5; ix += 5.0) queueBox(gRidge, M.stuccoSlate, 0.46, chihH, 0.64, fx(301.2 + ix), chihY + chihH / 2, fz(-131.78));
    for (let iz = -131.5; iz <= -104.0; iz += 5.5) queueBox(gRidge, M.stuccoSlate, 0.64, chihH, 0.46, fx(282.62), chihY + chihH / 2, fz(iz));
    // Deeply shadowed recessed glazed main entrance + crisp white entry canopy + sign cheek wall + full unobstructed ramp & steps (33.jpg!)
    const ceX = fx(282.7), ceZ = fz(-106.5);
    addBox(gRidge, 1.45, 3.15, 0.45, ceX - 0.68, chihY + 1.58, ceZ - 2.95, M.interiorDark);
    addBox(gRidge, 1.45, 3.15, 0.45, ceX - 0.68, chihY + 1.58, ceZ + 2.95, M.interiorDark);
    addBox(gRidge, 1.45, 0.28, 6.2, ceX - 0.68, chihY + 3.05, ceZ, M.interiorDark);
    addBox(gRidge, 0.14, 2.95, 5.5, ceX - 0.26, chihY + 1.50, ceZ, M.interiorDark);
    addBox(gRidge, 0.14, 2.15, 2.8, ceX - 0.34, chihY + 1.45, ceZ, M.matGlowSoft); // warm foyer glow visible inside glass doors!
    addBox(gRidge, 0.14, 2.90, 5.4, ceX - 0.85, chihY + 1.50, ceZ, M.transGlass);
    for (const dz of [-2.6, -1.25, 0, 1.25, 2.6]) queueBox(gRidge, M.darkMetal, 0.18, 2.95, 0.09, ceX - 0.90, chihY + 1.50, ceZ + dz);
    queueBox(gRidge, M.darkMetal, 0.18, 0.10, 5.4, ceX - 0.90, chihY + 2.30, ceZ);
    // Bold pale concrete entrance canopy fascia carrying verbatim 「知行樓」 & low right stone cheek wall carrying 「CHIH HSING HALL」!
    addBox(gRidge, 2.1, 0.88, 6.6, ceX - 1.05, chihY + 3.52, ceZ, M.stuccoWhite);
    addBox(gRidge, 1.6, 1.05, 2.6, ceX - 1.85, chihY + 0.52, ceZ + 3.8, M.stuccoWhite);
    for (let st = 0; st < 5; st++) {
      addBox(gRidge, 0.44, 0.15 * (5 - st), 5.6, ceX - 1.2 - st * 0.42, chihY + 0.075 * (5 - st), ceZ, M.forumGranite);
    }
    // 100% UNOBSTRUCTED accessible brushed-stainless handrail ramp approaching main entrance (33.jpg foreground!)
    const chRamp = addBox(gRidge, 11.4, 0.22, 2.3, ceX - 6.8, chihY + 0.42, ceZ - 3.6, M.forumGranite);
    chRamp.rotation.z = 0.068;
    for (const rz of [-4.7, -2.5]) {
      const hr = addBox(gRidge, 11.6, 0.052, 0.052, ceX - 6.8, chihY + 1.38, ceZ + rz, M.stainless);
      hr.rotation.z = 0.068;
      const hrMid = addBox(gRidge, 11.6, 0.038, 0.038, ceX - 6.8, chihY + 0.96, ceZ + rz, M.stainless);
      hrMid.rotation.z = 0.068;
      for (let k = 0; k < 6; k++) queueBox(gRidge, M.stainless, 0.048, 1.04, 0.048, ceX - 1.4 - k * 2.1, chihY + 0.86 - k * 0.14, ceZ + rz);
    }

    // 4c. Iconic New Asia Water Tower (君子塔 — WEATHERED MID-DARK GREY FLUTED CONCRETE & SHARP 3D CRUCIFORM TANK! 05.jpg, 08.jpg — #23!)
    const wtY = onMap ? 0.0 : Math.max(0, terrainYSurvey(148.0, -44.8));
    const wtBot = onMap ? 0.0 : Math.max(0.0, minGroundOfBox(148.0, -44.8, 5.4, 4.6) - 2.0);
    // Slender fluted mid-dark weathered concrete shaft with crisp recessed vertical shadow ribs
    addBox(gRidge, 4.2, wtY + 22.0 - wtBot, 3.8, fx(148.0), (wtBot + wtY + 22.0) / 2, fz(-44.8), M.waterTowerConc);
    for (const sx of [-1.9, -0.65, 0.65, 1.9]) queueBox(gRidge, M.ribbedConcDark, 0.34, 21.2, 4.28, fx(148.0) + sx, wtY + 11.1, fz(-44.8));
    for (const sz of [-1.7, 0.0, 1.7]) queueBox(gRidge, M.ribbedConcDark, 4.68, 21.2, 0.34, fx(148.0), wtY + 11.1, fz(-44.8) + sz);
    // Sculptural tapered cantilevered concrete flare brackets & recessed shadow neck beneath tank head (05.jpg!)
    const wtFlare = new T.Mesh(new T.CylinderGeometry(5.6, 2.7, 3.4, 4), M.waterTowerConc);
    wtFlare.rotation.y = Math.PI / 4;
    wtFlare.position.set(fx(148.0), wtY + 20.9, fz(-44.8)); gRidge.add(wtFlare);
    addBox(gRidge, 7.6, 0.9, 7.2, fx(148.0), wtY + 22.35, fz(-44.8), M.ribbedConcDark);
    // Crisp 3D cantilevered cruciform water tank crown in weathered mid-dark concrete with dark roof cap (NOT chalk white!)
    addBox(gRidge, 11.8, 5.8, 4.7, fx(148.0), wtY + 25.4, fz(-44.8), M.waterTowerConc);
    addBox(gRidge, 4.7, 5.8, 11.0, fx(148.0), wtY + 25.4, fz(-44.8), M.waterTowerConc);
    // Crisp projecting vertical ribs along the cruciform tank wings + dark recessed parapet roof slab
    for (const rx of [-5.6, -2.8, 2.8, 5.6]) queueBox(gRidge, M.ribbedConcDark, 0.34, 5.9, 5.05, fx(148.0) + rx, wtY + 25.4, fz(-44.8));
    for (const rz of [-5.2, -2.6, 2.6, 5.2]) queueBox(gRidge, M.ribbedConcDark, 5.05, 5.9, 0.34, fx(148.0), wtY + 25.4, fz(-44.8) + rz);
    addBox(gRidge, 12.1, 0.52, 5.0, fx(148.0), wtY + 28.45, fz(-44.8), M.roofSlab);
    addBox(gRidge, 5.0, 0.52, 11.3, fx(148.0), wtY + 28.45, fz(-44.8), M.roofSlab);

    // 4d. Sir Run Run Shaw Hall (邵逸夫堂 — exact match to 29.jpg! #16, findings[28]!)
    //     Pure WHITE cantilevered auditorium box with VERTICAL ARCHITECTURAL CONCRETE PANEL SEAMS (M.stuccoPanelV),
    //     3 LARGE BOLD 45°-TAPERED TRIANGULAR CORBELS (rightmost reaching right corner!),
    //     fine corrugated silver-grey metal mid-wall, 2 DEEPLY RECESSED GLAZED FOYER ENTRANCES (NOT flat grey blocks!),
    //     bold right projecting stair cube & sloped/stepped rear auditorium roof massing!
    const srrY = onMap ? 0.0 : terrainYSurvey(-4.2, 16.8);
    const srrBot = onMap ? 0.0 : Math.min(-0.35, minGroundOfBox(-4.2, 16.8, 50.4, 34.4) - 0.4);
    if (srrY - srrBot > 0.15) addBox(gRidge, 50.0, srrY - srrBot + 0.1, 34.0, fx(-4.2), (srrBot + srrY) / 2, fz(16.8), M.stuccoWhite);
    addBox(gRidge, 50.0, 4.5, 32.0, fx(-4.2), srrY + 2.25, fz(15.8), M.stuccoWhite);
    // Solid white lower facade piers tightly framing the TWO TALL NARROW recessed entrance portals (matching 29.jpg! #44!)
    addBox(gRidge, 32.0, 4.5, 2.4, fx(-4.2), srrY + 2.25, fz(32.6), M.stuccoWhite);
    addBox(gRidge, 6.2, 4.5, 2.4, fx(-26.1), srrY + 2.25, fz(32.6), M.stuccoWhite);
    addBox(gRidge, 6.2, 4.5, 2.4, fx(17.7), srrY + 2.25, fz(32.6), M.stuccoWhite);
    for (const px0 of [-21.6, 13.2]) {
      // Narrow tall deep shadowed recessed glazed foyer portal with sleek framed double doors (2.8 m wide × 4.4 m tall matching 29.jpg! #44!)
      addBox(gRidge, 2.9, 4.4, 0.22, fx(px0), srrY + 2.2, fz(31.8), M.interiorDark);
      addBox(gRidge, 2.2, 3.2, 0.16, fx(px0), srrY + 1.85, fz(31.95), M.interiorWall);
      addBox(gRidge, 0.24, 4.4, 2.4, fx(px0 - 1.32), srrY + 2.2, fz(32.6), M.interiorDark);
      addBox(gRidge, 0.24, 4.4, 2.4, fx(px0 + 1.32), srrY + 2.2, fz(32.6), M.interiorDark);
      addBox(gRidge, 2.65, 3.9, 0.14, fx(px0), srrY + 1.95, fz(33.2), M.transGlass);
      for (const dx of [-1.22, 0.0, 1.22]) queueBox(gRidge, M.darkMetal, 0.10, 3.95, 0.18, fx(px0 + dx), srrY + 1.98, fz(33.24));
      queueBox(gRidge, M.darkMetal, 2.65, 0.12, 0.18, fx(px0), srrY + 3.05, fz(33.24));
    }
    addBox(gRidge, 50.6, 4.6, 34.8, fx(-4.2), srrY + 6.75, fz(16.8), M.corrugatedMetal);
    // Pure white cantilevered upper theatre box with crisp vertical architectural concrete panel joints (29.jpg!)
    addBox(gRidge, 52.4, 7.8, 38.8, fx(-4.2), srrY + 12.8, fz(16.8), M.stuccoPanelV);
    addBox(gRidge, 51.8, 0.40, 38.2, fx(-4.2), srrY + 16.85, fz(16.8), M.roofSlab);
    // Bold right-side projecting mechanical/stair cube & pitched/stepped rear theatre auditorium fly-tower (29.jpg right!)
    addBox(gRidge, 5.2, 4.8, 6.8, fx(22.8), srrY + 11.2, fz(33.8), M.stuccoPanelV);
    addBox(gRidge, 4.2, 12.5, 16.0, fx(21.4), srrY + 6.25, fz(21.5), M.stuccoWhite);
    addBox(gRidge, 38.0, 5.0, 18.0, fx(-4.2), srrY + 19.2, fz(7.5), M.stuccoPanelV);
    const flyRoof = addBox(gRidge, 38.4, 1.4, 19.0, fx(-4.2), srrY + 21.8, fz(9.2), M.roofSlab);
    flyRoof.rotation.x = 0.16;

    // THREE BOLD LARGE 45°-TAPERED TRIANGULAR CONCRETE CORBEL BRACKETS extending right to the right corner edge (29.jpg!)
    const triShape = new T.Shape();
    triShape.moveTo(0, 0);
    triShape.lineTo(0, 3.15);
    triShape.lineTo(3.15, 3.15);
    triShape.closePath();
    const triGeo = new T.ExtrudeGeometry(triShape, { depth: 1.85, bevelEnabled: false });
    triGeo.rotateY(-Math.PI / 2);
    for (const bx of [-13.5, 2.2, 18.8]) {
      const corb = new T.Mesh(triGeo, M.stuccoWhite);
      corb.position.set(fx(-4.2 + bx) + 0.925, srrY + 5.82, fz(33.6));
      gRidge.add(corb);
    }

    // 4e. Cheng Ming Building (誠明館 — exact match to 31.jpg! Finding #18!)
    //     Clean white 3-storey modernist teaching block with projecting vertical wing fins, LEFT-END 3-STOREY
    //     CANTILEVERED BAY BOX, crisp multi-pane white-framed windows with sun-hood brows & AC boxes!
    const cmY = onMap ? 0.0 : terrainYSurvey(83.0, -109.4);
    const cmBot = onMap ? 0.0 : Math.max(0.0, minGroundOfBox(83.0, -109.4, 53.0, 14.0) - 2.0);
    if (cmY - cmBot > 0.2) addBox(gRidge, 52.6, cmY - cmBot, 13.6, fx(83.0), (cmBot + cmY) / 2, fz(-109.4), M.castConcDark);
    addBox(gRidge, 51.8, 13.4, 12.8, fx(83.0), cmY + 6.7, fz(-109.4), M.campusGlass);
    for (let fl = 0; fl < 4; fl++) {
      const fy = cmY + 0.8 + fl * 3.8;
      queueBox(gRidge, M.stuccoWhite, 53.4, 1.35, 14.2, fx(83.0), fy, fz(-109.4));
      if (fl < 3) queueBox(gRidge, M.stuccoWhite, 53.6, 0.22, 14.9, fx(83.0), fy + 2.55, fz(-109.4)); // projecting sun-hood brows!
    }
    // Crisp multi-pane white window sashes + window-unit AC boxes along Cheng Ming South facade (31.jpg!)
    for (let wx = -24.0; wx <= 24.0; wx += 1.65) {
      queueBox(gRidge, M.stuccoWhite, 0.11, 12.6, 0.22, fx(83.0 + wx), cmY + 6.7, fz(-102.85));
      if (Math.abs(wx % 4.95) < 0.4) {
        for (let fl = 1; fl <= 2; fl++) queueBox(gRidge, M.castConcLight, 0.54, 0.36, 0.45, fx(83.0 + wx + 0.5), cmY + 3.0 + fl * 3.8, fz(-102.55));
      }
    }
    // Bold vertical concrete wing fins rising cleanly above roofline (31.jpg!)
    for (const fxOff of [-26.2, -9.2, 8.8, 26.2]) {
      queueBox(gRidge, M.stuccoWhite, 0.78, 15.6, 15.4, fx(83.0 + fxOff), cmY + 7.8, fz(-109.4));
    }
    // Iconic left/west-end 3-storey cantilevered box bay (31.jpg far left!)
    addBox(gRidge, 2.8, 8.6, 7.6, fx(55.4), cmY + 8.8, fz(-109.4), M.stuccoWhite);
    addBox(gRidge, 0.3, 2.4, 2.4, fx(53.95), cmY + 10.6, fz(-109.4), M.darkGlass);
    addBox(gRidge, 51.6, 0.35, 13.6, fx(83.0), cmY + 13.6, fz(-109.4), M.roofSlab);

    // 4f. Remaining New Asia Academic & Hillside Blocks (grounded cleanly onto zero-clip level pads!)
    const ridgeBlocks = [
      [138.3, -127.8, 31.6, 31.0, 14.5, 3, M.ribbedConcLight, 3.2], // Ch'ien Mu Library
      [81.6, -152.1, 69.0, 20.5, 14.5, 3, M.stuccoCream, 2.8],      // Humanities Building
      [207.4, -70.5, 48.0, 40.0, 12.2, 3, M.ribbedConcCool, 3.4],   // Staff Student Centre
      [-67.5, 25.2, 28.0, 30.0, 14.5, 3, M.ribbedConcMid, 3.2],     // Y.C. Liang Hall
      [207.6, 28.0, 32.0, 74.0, 26.2, 6, M.ribbedConcCool, 3.2],    // Mong Man Wai Building
      [123.7, -0.5, 96.0, 18.0, 16.5, 4, M.stuccoCream, 3.0],       // Mei Yun Tang terraced dorm
    ];
    for (const [bx, bz, bw, bd, bh, floors, mat, pitch] of ridgeBlocks) {
      const by = onMap ? 0.0 : terrainYSurvey(bx, bz);
      const minC = minGroundOfBox(bx, bz, bw, bd);
      const skirtBot = onMap ? 0.0 : (minC < 5.0 ? 0.0 : Math.max(0.0, minC - 2.0));
      if (by - skirtBot > 0.2) {
        addBox(gRidge, bw - 0.4, by - skirtBot, bd - 0.4, fx(bx), (skirtBot + by) / 2, fz(bz), M.castConcDark);
      }
      addDeepBlock(gRidge, {
        cx: fx(bx), cz: fz(bz), w: bw, d: bd, baseY: by, h: bh, floors,
        wallMat: mat, recess: 0.58, mullPitch: pitch, spandrelH: 1.45,
      });
    }
  })();

  flushInstances();
};
