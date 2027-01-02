// Visible 3D architectural interiors behind every glazed facade & atrium of PolyU JCIT (polyu-jcit).
// Round 2 overhaul addressing Findings #4, #5, #6, #9, #10, #12:
//   - Tower floors: outward-wound opaque cores, studio floors & lit ceilings, linear light strips, columns & blinds
//   - Rebuilt Entrance Escalator Atrium (14.jpg): tucked cleanly inside sculptural South Wing (NO fake glass box
//     blocking the open South granite steps!), with 5 rounded-corner stepped glowing golden ceiling coffers,
//     round downlights, sloped skylight side walls, brushed-stainless curved-glass escalators with realistic grey
//     ribbed treads, stainless tactile stud array, turquoise/magenta floor accents & left gallery exhibition wall
//   - NEW Rebuilt Upper Double-Height Public Atrium (15.jpg): sweeping curved white mezzanine balconies, clear
//     glass balustrades, linear ceiling lighting slots, back study corridor & chunky raked steel curtain mullions
//   - Crystal-clear SE 1/F glazed lobby & deeply recessed 2/F warm-lit d-cafe with raked mullions + lower slot window
//     (02.jpg, 03.jpg, 06.jpg) and ZERO protruding dead-black base blocks!
window.buildPolyuJcitInterior = function(ctx, M) {
  const { T, hk, groups, math, addPolySlab } = ctx;
  const { tower, podium } = groups;
  const { northLobeXY, southLobeXY, northRoofY, southRoofY, NORTH_RIBBON_YS, SOUTH_RIBBON_YS } = math;

  const dummy = new T.Object3D();
  function addInst(parent, geo, mat, list, shadow = false) {
    if (!list.length) return null;
    const im = new T.InstancedMesh(geo, mat, list.length);
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      dummy.position.set(it.x, it.y, it.z);
      dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
      dummy.scale.set(it.sx ?? 1, it.sy ?? 1, it.sz ?? 1);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = shadow;
    im.receiveShadow = shadow;
    parent.add(im);
    return im;
  }

  // =========================================================================
  // 1. INTERIOR MATERIALS
  // =========================================================================
  const studioFloorMat = new T.MeshStandardMaterial({ color: 0x1e252c, roughness: 0.90, metalness: 0.04 });
  if (M.aged) M.aged(studioFloorMat, "concrete", { broad: 0.08, patch: 0.0, grain: 0.04, runs: 0.0, foot: 0.0, top: 0.0, hold: 0.72 });

  const studioCeilingMat = new T.MeshStandardMaterial({
    color: 0x869098, roughness: 0.76, metalness: 0.02,
    emissive: new T.Color(0xffe6ba), emissiveIntensity: 0.16,
  });
  if (M.aged) M.aged(studioCeilingMat, "plaster", { broad: 0.06, patch: 0.0, grain: 0.03, runs: 0.0, foot: 0.0, top: 0.0, hold: 0.72 });

  const studioCoreMat = new T.MeshStandardMaterial({
    color: 0x1c242b, roughness: 0.92, metalness: 0.04,
    emissive: new T.Color(0xffe0a6), emissiveIntensity: 0.0,
  });
  if (M.aged) M.aged(studioCoreMat, "concrete", { broad: 0.10, patch: 0.0, grain: 0.04, runs: 0.0, foot: 0.0, top: 0.0, hold: 0.72 });

  const intColumnMat = new T.MeshStandardMaterial({ color: 0x465058, roughness: 0.60, metalness: 0.18 });
  if (M.aged) M.aged(intColumnMat, "concrete", { broad: 0.06, patch: 0.0, grain: 0.03, runs: 0.0, foot: 0.0, top: 0.0, hold: 0.72 });

  const blindMat = new T.MeshStandardMaterial({
    color: 0x566470, roughness: 0.86, metalness: 0.02,
    emissive: new T.Color(0xffdfa2), emissiveIntensity: 0.0, side: T.DoubleSide,
  });
  if (M.aged) M.aged(blindMat, "plaster", { broad: 0.06, patch: 0.0, grain: 0.02, runs: 0.0, foot: 0.0, top: 0.0, hold: 0.72 });

  const ceilingStripMat = new T.MeshStandardMaterial({
    color: 0xfcf6e8, roughness: 0.25,
    emissive: new T.Color(0xffe8b8), emissiveIntensity: 0.76,
  });

  // Terrazzo floor with architectural turquoise & magenta guide lines + subtle joints (14.jpg!)
  const foyerFloorTex = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#b9b5ab";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(2014);
    for (let i = 0; i < 6500; i++) {
      c.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.06)" : "rgba(62,64,66,0.06)";
      c.fillRect(r() * w, r() * h, 3 + r() * 5, 3 + r() * 5);
    }
    c.strokeStyle = "rgba(72,74,78,0.24)";
    c.lineWidth = 2;
    for (let x = 0; x < w; x += 128) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y < h; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.strokeStyle = "rgba(32,168,148,0.62)";
    c.lineWidth = 5;
    c.beginPath(); c.moveTo(92, 0); c.lineTo(92, h); c.stroke();
    c.strokeStyle = "rgba(196,64,132,0.52)";
    c.lineWidth = 4;
    c.beginPath(); c.moveTo(66, 0); c.lineTo(66, h); c.stroke();
  });
  foyerFloorTex.wrapS = foyerFloorTex.wrapT = T.RepeatWrapping;
  foyerFloorTex.repeat.set(2, 4);

  const foyerFloorMat = new T.MeshStandardMaterial({
    map: foyerFloorTex, color: 0xd2cfc8, roughness: 0.34, metalness: 0.08,
    emissive: new T.Color(0xfff1d8), emissiveIntensity: 0.16,
  });

  // Left gallery exhibition wall panels (abstract geometric art / photo blocks — ZERO invented text!)
  const galleryWallTex = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#e6e5df";
    c.fillRect(0, 0, w, h);
    const cols = ["#2c5a6e", "#b54266", "#3d7a64", "#d69438", "#3a4552", "#8e5874"];
    const r = hk.rng(201403);
    for (let i = 0; i < 18; i++) {
      const gx = 16 + (i % 9) * 54, gy = 26 + Math.floor(i / 9) * 108;
      c.fillStyle = "#ffffff";
      c.fillRect(gx - 3, gy - 3, 44, 78);
      c.fillStyle = cols[i % cols.length];
      c.fillRect(gx, gy, 38, 48 + Math.floor(r() * 18));
      c.fillStyle = "#c8c6be";
      c.fillRect(gx, gy + 66, 26, 4);
    }
  });
  const galleryWallMat = new T.MeshStandardMaterial({
    map: galleryWallTex, roughness: 0.56, metalness: 0.02,
    emissive: new T.Color(0xfff4dc), emissiveIntensity: 0.24,
  });

  const atriumWallMat = new T.MeshStandardMaterial({
    color: 0xe9e8e2, roughness: 0.50, metalness: 0.04,
    emissive: new T.Color(0xfff1d4), emissiveIntensity: 0.34,
  });
  hk.weathered(atriumWallMat, 0.5, 2.4);

  const atriumWarmBackMat = new T.MeshStandardMaterial({
    color: 0xded5be, roughness: 0.62, metalness: 0.02,
    emissive: new T.Color(0xffe4aa), emissiveIntensity: 0.36,
  });
  hk.weathered(atriumWarmBackMat, 0.5, 2.4);

  const coveGlowMat = new T.MeshStandardMaterial({
    color: 0xfff8e2, roughness: 0.18,
    emissive: new T.Color(0xffd978), emissiveIntensity: 1.45,
  });
  const skylightGlowMat = new T.MeshStandardMaterial({
    color: 0xd4ecff, roughness: 0.16,
    emissive: new T.Color(0xbbe2ff), emissiveIntensity: 1.10,
  });
  const kioskCyanMat = new T.MeshStandardMaterial({
    color: 0xb8f0ff, roughness: 0.2,
    emissive: new T.Color(0x66d8ff), emissiveIntensity: 0.85,
  });
  const cafeGlowMat = new T.MeshStandardMaterial({
    color: 0xf2d9ab, roughness: 0.55,
    emissive: new T.Color(0xffcc72), emissiveIntensity: 0.64,
  });
  const cafeWoodMat = new T.MeshStandardMaterial({
    color: 0x8a613c, roughness: 0.68, metalness: 0.04,
    emissive: new T.Color(0x523418), emissiveIntensity: 0.22,
  });
  hk.weathered(cafeWoodMat, 0.5, 1.8);

  // Realistic ribbed medium-grey metallic escalator steps + subtle thin comb safety edge (14.jpg — NOT navy+bright-yellow toy!)
  const escTreadTex = hk.canvas(128, 64, (c, w, h) => {
    c.fillStyle = "#6c7175";
    c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 6) {
      c.fillStyle = "#51565a";
      c.fillRect(x, 0, 3, h);
      c.fillStyle = "#848a8e";
      c.fillRect(x + 3, 0, 2, h);
    }
    // Subtle dark-ochre safety edge line on leading lip only (matching 14.jpg!)
    c.fillStyle = "#b59642";
    c.fillRect(0, h - 4, w, 3);
  });
  const escTreadMat = new T.MeshStandardMaterial({
    map: escTreadTex, color: 0xaab0b4, roughness: 0.44, metalness: 0.52,
  });
  const darkMullionMat = new T.MeshStandardMaterial({ color: 0x262d34, roughness: 0.40, metalness: 0.48 });
  const rakedSteelMat = new T.MeshStandardMaterial({ color: 0x8a959e, roughness: 0.34, metalness: 0.54 });
  hk.weathered(rakedSteelMat, 0.4, 2.0);

  // =========================================================================
  // 2. TOWER INTERIOR DEPTH: OPAQUE CORES, FLOOR SLABS, BRIGHT CEILINGS,
  //    RECESSED STRUCTURAL COLUMNS & VARIED ROLLER BLINDS (07.jpg, 09.jpg, 15.jpg)
  // =========================================================================
  function buildInnerCoreTube(xyFn, roofFn, yBot, yTop, shrink) {
    // Shrink strictly toward each level's centroid (guaranteed NEVER to invert/poke out at sharp East prow tips!)
    const nU = 36, nY = 6, cols = nU + 1;
    const pos = [], idx = [], valid = [];
    for (let j = 0; j <= nY; j++) {
      const fy = j / nY;
      const yNom = yBot + (yTop - yBot) * fy;
      let cx = 0, cz = 0;
      const ring = [];
      for (let i = 0; i < nU; i++) {
        const p = xyFn(i / nU, yNom, 0);
        ring.push(p);
        cx += p[0]; cz += p[1];
      }
      cx /= nU; cz /= nU;
      for (let i = 0; i < cols; i++) {
        const [xo, zo] = ring[i % nU];
        const x0 = cx + (xo - cx) * shrink;
        const z0 = cz + (zo - cz) * shrink;
        const ry = roofFn(x0, z0) - 1.6;
        const yEff = Math.min(yNom, ry);
        pos.push(x0, yEff, z0);
        valid.push(ry > yBot + 0.5);
      }
    }
    for (let j = 0; j < nY; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
        if (!valid[a] && !valid[b] && !valid[c] && !valid[d]) continue;
        idx.push(a, b, c, b, d, c);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    tower.add(new T.Mesh(g, studioCoreMat));
  }

  buildInnerCoreTube(northLobeXY, northRoofY, 17.8, 58.2, 0.72);
  buildInnerCoreTube(southLobeXY, southRoofY, 11.8, 45.2, 0.72);

  function addInteriorFloorAndCeiling(xyFn, roofFn, y, floorH, nPts) {
    const pts = [];
    for (let i = 0; i < nPts; i++) {
      const [x, z] = xyFn(i / nPts, y, -0.65);
      if (y <= roofFn(x, z) - 1.3) pts.push([x, z]);
    }
    if (pts.length < 4) return;
    const shape = new T.Shape();
    pts.forEach(([x, z], idx) => (idx === 0 ? shape.moveTo(x, -z) : shape.lineTo(x, -z)));
    shape.closePath();

    const gf = new T.ExtrudeGeometry(shape, { depth: 0.34, bevelEnabled: false });
    gf.rotateX(-Math.PI / 2);
    gf.translate(0, y - 0.17, 0);
    tower.add(new T.Mesh(gf, studioFloorMat));

    const yc = y + floorH - 0.56;
    const cPts = [];
    for (let i = 0; i < nPts; i++) {
      const [x, z] = xyFn(i / nPts, yc, -0.95);
      if (yc <= roofFn(x, z) - 1.0) cPts.push([x, z]);
    }
    if (cPts.length >= 4) {
      const cShape = new T.Shape();
      cPts.forEach(([x, z], idx) => (idx === 0 ? cShape.moveTo(x, -z) : cShape.lineTo(x, -z)));
      cShape.closePath();
      const gc = new T.ExtrudeGeometry(cShape, { depth: 0.14, bevelEnabled: false });
      gc.rotateX(-Math.PI / 2);
      gc.translate(0, yc, 0);
      tower.add(new T.Mesh(gc, studioCeilingMat));
    }
  }

  for (let i = 0; i < 10; i++) addInteriorFloorAndCeiling(northLobeXY, northRoofY, NORTH_RIBBON_YS[i], 4.05, 30);
  // Skip floor/ceiling slabs at y=20..28 (double-height public atrium 15.jpg!) and stop before y=45.4 sky lawn terrace (13.jpg!)
  for (let i = 0; i < 8; i++) {
    if (i === 2 || i === 3) continue;
    addInteriorFloorAndCeiling(southLobeXY, southRoofY, SOUTH_RIBBON_YS[i], 4.00, 26);
  }

  const rInt = hk.rng(2019);
  const colInst = [], lightInst = [], blindInst = [];
  function populatePerimeterInteriors(xyFn, roofFn, ys, floorH, nCols, skipEastTip = false, skipLvls = null) {
    for (let lvl = 0; lvl < ys.length - 1; lvl++) {
      if (skipLvls && skipLvls.has(lvl)) continue;
      const y0 = ys[lvl], yMid = y0 + floorH * 0.5;
      for (let k = 0; k < nCols; k++) {
        const u = (k + 0.5) / nCols;
        if (skipEastTip && (u < 0.12 || u > 0.88)) continue;
        const [x, z] = xyFn(u, yMid, -2.35);
        if (y0 + floorH > roofFn(x, z) - 1.2) continue;
        // Skip the 15.jpg double-height upper atrium void & sightline across its diagonal glass mullions!
        if (yMid > 18.0 && yMid < 29.5 && x > -27 && x < -4 && z > -7 && z < 13) continue;
        const [x1, z1] = xyFn((u + 0.01) % 1, yMid, -2.35);
        const ry = -Math.atan2(z1 - z, x1 - x);
        colInst.push({ x, y: yMid, z, ry, sx: 0.28, sy: floorH * 0.92, sz: 0.34 });
        const [xl, zl] = xyFn(u, y0 + floorH - 0.60, -2.45);
        const yL = y0 + floorH - 0.60;
        if (!(yL > 18.0 && yL < 29.5 && xl > -27 && xl < -4 && zl > -7 && zl < 13)) {
          lightInst.push({ x: xl, y: yL, z: zl, ry, sx: 2.2, sy: 0.08, sz: 0.24 });
        }
        if (rInt() < 0.38) {
          const drop = 0.65 + rInt() * 1.40;
          const [xb, zb] = xyFn(u, y0 + floorH - 0.38 - drop * 0.5, -1.35);
          blindInst.push({ x: xb, y: y0 + floorH - 0.38 - drop * 0.5, z: zb, ry, sx: 1.70, sy: drop, sz: 0.04 });
        }
      }
    }
  }
  populatePerimeterInteriors(northLobeXY, northRoofY, NORTH_RIBBON_YS.slice(0, 11), 4.05, 22, false);
  populatePerimeterInteriors(southLobeXY, southRoofY, SOUTH_RIBBON_YS.slice(0, 9), 4.00, 18, true, new Set([2, 3]));

  const unitBox = new T.BoxGeometry(1, 1, 1);
  addInst(tower, unitBox, intColumnMat, colInst, false);
  addInst(tower, unitBox, ceilingStripMat, lightInst, false);
  addInst(tower, unitBox, blindMat, blindInst, false);

  // =========================================================================
  // 3. REBUILT ENTRANCE ESCALATOR ATRIUM (14.jpg — Finding #9!)
  // Tucked 100% INSIDE the sculpted South Wing podium body (d=0 starts at recessed NW lobby
  // portal (-5.2, 4.48, 36.2) — ZERO exterior wall protrusion in 05.jpg or 06.jpg!)
  // =========================================================================
  const angE = 0.48;
  const sinE = Math.sin(angE), cosE = Math.cos(angE);
  const foyerPt = (u, y, d) => [
    -5.2 + u * cosE - d * sinE,
    y,
    36.2 - u * sinE - d * cosE,
  ];
  function addFoyerBox(u, y, d, w, h, len, mat, rx = 0, rz = 0) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, len), mat);
    m.position.set(...foyerPt(u, y, d));
    m.rotation.set(rx, angE, rz);
    podium.add(m);
    return m;
  }

  // Helper: smooth rounded-corner rectangular ceiling coffer frame (true Zaha rounded corners — 14.jpg!)
  function addRoundedCofferTier(dCenter, yBot, wOuter, lenOuter, rimW, height, cornerR) {
    const hw = wOuter * 0.5, hl = lenOuter * 0.5;
    const shape = new T.Shape();
    const r = Math.min(cornerR, hw * 0.45, hl * 0.45);
    shape.moveTo(-hw + r, -hl);
    shape.lineTo(hw - r, -hl);
    shape.absarc(hw - r, -hl + r, r, -Math.PI / 2, 0, false);
    shape.lineTo(hw, hl - r);
    shape.absarc(hw - r, hl - r, r, 0, Math.PI / 2, false);
    shape.lineTo(-hw + r, hl);
    shape.absarc(-hw + r, hl - r, r, Math.PI / 2, Math.PI, false);
    shape.lineTo(-hw, -hl + r);
    shape.absarc(-hw + r, -hl + r, r, Math.PI, Math.PI * 1.5, false);

    // Punch rounded inner open skylight/well aperture so tiers telescope dramatically upward!
    const ihw = hw - rimW, ihl = hl - rimW;
    if (ihw > 0.6 && ihl > 0.6) {
      const ir = Math.min(r * 0.72, ihw * 0.45, ihl * 0.45);
      const hole = new T.Path();
      hole.moveTo(-ihw + ir, -ihl);
      hole.lineTo(ihw - ir, -ihl);
      hole.absarc(ihw - ir, -ihl + ir, ir, -Math.PI / 2, 0, false);
      hole.lineTo(ihw, ihl - ir);
      hole.absarc(ihw - ir, ihl - ir, ir, 0, Math.PI / 2, false);
      hole.lineTo(-ihw + ir, ihl);
      hole.absarc(-ihw + ir, ihl - ir, ir, Math.PI / 2, Math.PI, false);
      hole.lineTo(-ihw, -ihl + ir);
      hole.absarc(-ihw + ir, -ihl + ir, ir, Math.PI, Math.PI * 1.5, false);
      shape.holes.push(hole);
    }
    const geo = new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, curveSegments: 10 });
    geo.rotateX(-Math.PI / 2);
    const m = new T.Mesh(geo, atriumWallMat);
    m.position.set(...foyerPt(0.0, yBot, dCenter));
    m.rotation.y = angE;
    podium.add(m);

    // Continuous glowing warm-amber recessed cove ribbon hugging the inner perimeter of the rounded coffer (14.jpg!)
    if (ihw > 0.6 && ihl > 0.6) {
      const cShape = new T.Shape();
      const ir = Math.min(r * 0.72, ihw * 0.45, ihl * 0.45);
      const cw = ihw + 0.08, cl = ihl + 0.08;
      cShape.moveTo(-cw + ir, -cl);
      cShape.lineTo(cw - ir, -cl);
      cShape.absarc(cw - ir, -cl + ir, ir, -Math.PI / 2, 0, false);
      cShape.lineTo(cw, cl - ir);
      cShape.absarc(cw - ir, cl - ir, ir, 0, Math.PI / 2, false);
      cShape.lineTo(-cw + ir, cl);
      cShape.absarc(-cw + ir, cl - ir, ir, Math.PI / 2, Math.PI, false);
      cShape.lineTo(-cw, -cl + ir);
      cShape.absarc(-cw + ir, -cl + ir, ir, Math.PI, Math.PI * 1.5, false);
      const cHole = new T.Path();
      const hw2 = ihw - 0.14, hl2 = ihl - 0.14;
      const ir2 = Math.max(0.15, ir - 0.12);
      cHole.moveTo(-hw2 + ir2, -hl2);
      cHole.lineTo(hw2 - ir2, -hl2);
      cHole.absarc(hw2 - ir2, -hl2 + ir2, ir2, -Math.PI / 2, 0, false);
      cHole.lineTo(hw2, hl2 - ir2);
      cHole.absarc(hw2 - ir2, hl2 - ir2, ir2, 0, Math.PI / 2, false);
      cHole.lineTo(-hw2 + ir2, hl2);
      cHole.absarc(-hw2 + ir2, hl2 - ir2, ir2, Math.PI / 2, Math.PI, false);
      cHole.lineTo(-hw2, -hl2 + ir2);
      cHole.absarc(-hw2 + ir2, -hl2 + ir2, ir2, Math.PI, Math.PI * 1.5, false);
      cShape.holes.push(cHole);
      const cg = new T.ExtrudeGeometry(cShape, { depth: 0.12, bevelEnabled: false, curveSegments: 10 });
      cg.rotateX(-Math.PI / 2);
      const cm = new T.Mesh(cg, coveGlowMat);
      cm.position.set(...foyerPt(0.0, yBot + height - 0.04, dCenter));
      cm.rotation.y = angE;
      podium.add(cm);
    }
  }

  // Terrazzo entrance atrium floor & full-height recessed automatic glass doors at d = -0.2 (recessed NW side of South deck!)
  addFoyerBox(0.0, 4.46, 8.5, 8.6, 0.24, 17.6, foyerFloorMat);
  addFoyerBox(0.0, 6.60, -0.2, 7.6, 4.24, 0.08, M.podiumGlassMat);
  for (const u of [-3.8, -2.5, -1.25, 0.0, 1.25, 2.5, 3.8]) addFoyerBox(u, 6.60, -0.2, 0.08, 4.24, 0.14, darkMullionMat);
  addFoyerBox(0.0, 7.45, -0.2, 7.7, 0.14, 0.18, darkMullionMat);
  addFoyerBox(0.0, 8.66, -0.2, 7.8, 0.18, 0.22, darkMullionMat);

  // Sloped white sculptural atrium side walls canted gently outward + angled sky-blue daylight skylight windows (14.jpg!)
  // Start cleanly at d = 0.2 (strictly behind recessed glass entrance portal — zero wall stubs poking out under canopy!)
  addFoyerBox(-4.35, 7.7, 8.8, 0.30, 6.8, 17.2, atriumWallMat, 0, -0.14);
  addFoyerBox( 4.35, 7.7, 8.8, 0.30, 6.8, 17.2, atriumWallMat, 0,  0.14);
  // Sloped diagonal sky-blue daylight skylight windows cutting down both left & right atrium side walls (14.jpg!)
  for (const [dS, yS, lenS] of [[4.2, 7.4, 2.6], [8.2, 8.0, 2.2], [11.8, 8.6, 1.8]]) {
    addFoyerBox(-4.08, yS, dS, 0.12, 0.72, lenS, skylightGlowMat, 0.28, -0.14);
    addFoyerBox( 4.08, yS, dS, 0.12, 0.72, lenS, skylightGlowMat, 0.28,  0.14);
    // Warm golden diagonal architectural cove light lines running along sloped walls (14.jpg!)
    addFoyerBox(-3.98, yS + 0.62, dS, 0.08, 0.11, lenS + 1.4, coveGlowMat, 0.22, -0.14);
    addFoyerBox( 3.98, yS + 0.62, dS, 0.08, 0.11, lenS + 1.4, coveGlowMat, 0.22,  0.14);
  }
  // Stepped back mezzanine gallery wall closing atrium cleanly inside the South podium volume (d=16.8m)
  addFoyerBox(0.0, 8.0, 16.8, 9.2, 7.2, 0.35, atriumWallMat);
  addFoyerBox(0.0, 8.85, 16.4, 8.2, 0.18, 0.8, atriumWallMat);
  addFoyerBox(0.0, 9.02, 16.3, 7.6, 0.12, 0.14, coveGlowMat);

  // 5 Telescoping Rounded-Corner Stepped White Ceiling Coffers + Circular Downlights (14.jpg!)
  const downlightGeo = new T.CylinderGeometry(0.24, 0.24, 0.06, 14);
  const downlightInst = [];
  for (let i = 0; i < 5; i++) {
    const dC = 7.8 + i * 1.15;
    const yB = 7.45 + i * 0.66;
    const wO = 8.4 - i * 0.55;
    const lO = 15.6 - i * 2.15;
    const rim = i < 4 ? 1.15 : 4.2; // Top tier closes cleanly as solid glowing white ceiling!
    addRoundedCofferTier(dC, yB, wO, lO, rim, 0.52, 0.95);
    const dRow = dC - lO * 0.5 + 0.58;
    for (const lu of [-wO * 0.24, 0.0, wO * 0.24]) {
      const [lx, ly, lz] = foyerPt(lu, yB - 0.03, dRow);
      downlightInst.push({ x: lx, y: ly, z: lz });
    }
  }
  addInst(podium, downlightGeo, coveGlowMat, downlightInst, false);

  // Twin Brushed-Stainless Curved-Glass Escalators with realistic grey ribbed treads (14.jpg!)
  const escStepGeo = new T.BoxGeometry(1.18, 0.16, 0.34);
  const escStepInst = [];
  for (const laneU of [0.18, 1.78]) {
    // Brushed stainless structural side truss lowered cleanly BELOW every horizontal step (zero diagonal truss clipping!)
    addFoyerBox(laneU, 5.90, 9.5, 1.38, 0.44, 9.6, M.stainlessMat, 0.42);
    for (const s of [-0.67, 0.67]) {
      // Brushed stainless steel inner/outer skirting deck (14.jpg!)
      addFoyerBox(laneU + s, 6.72, 9.5, 0.11, 0.32, 9.7, M.stainlessMat, 0.42);
      // Clear architectural glass balustrade
      addFoyerBox(laneU + s, 7.28, 9.5, 0.05, 0.86, 9.6, M.railGlassMat, 0.42);
      // Sleek continuous black rubber handrail
      addFoyerBox(laneU + s, 7.74, 9.5, 0.08, 0.07, 9.7, darkMullionMat, 0.42);
      // Sleek curved brushed stainless & glass entry newel housing (14.jpg!)
      const [nx, ny, nz] = foyerPt(laneU + s, 5.06, 4.38);
      const newelGlass = new T.Mesh(new T.CylinderGeometry(0.40, 0.40, 0.05, 16).rotateZ(Math.PI / 2), M.railGlassMat);
      newelGlass.position.set(nx, ny + 0.08, nz);
      newelGlass.rotation.y = angE;
      podium.add(newelGlass);
      const newelRim = new T.Mesh(new T.TorusGeometry(0.40, 0.036, 8, 18, Math.PI * 1.15).rotateY(Math.PI / 2), darkMullionMat);
      newelRim.position.set(nx, ny + 0.08, nz);
      newelRim.rotation.y = angE;
      podium.add(newelRim);
      addFoyerBox(laneU + s, 4.74, 4.55, 0.11, 0.34, 1.05, M.stainlessMat);
    }
    // Brushed stainless ribbed floor comb plate
    addFoyerBox(laneU, 4.60, 4.05, 1.46, 0.04, 1.35, M.stainlessMat);
    // 24 crisp grey ribbed escalator steps ascending cleanly above truss
    for (let st = 0; st < 24; st++) {
      const f = (st + 0.5) / 24;
      const sy = 4.68 + f * 4.00;
      const sd = 5.10 + f * 8.45;
      const [sx, syW, sz] = foyerPt(laneU, sy, sd);
      escStepInst.push({ x: sx, y: syW, z: sz, ry: angE });
    }
  }
  addInst(podium, escStepGeo, escTreadMat, escStepInst, false);

  // Stainless steel tactile warning stud strip array on terrazzo floor before escalators (14.jpg foreground!)
  const studGeo = new T.CylinderGeometry(0.025, 0.028, 0.014, 6);
  const studInst = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 18; c++) {
      const [sx, sy, sz] = foyerPt(-1.4 + c * 0.22, 4.59, 2.55 + r * 0.16);
      studInst.push({ x: sx, y: sy, z: sz });
    }
  }
  addInst(podium, studGeo, M.stainlessMat, studInst, false);

  // Left exhibition display wall, framed boards & glowing white curved kiosk counter (14.jpg left — ZERO text!)
  addFoyerBox(-3.98, 5.75, 7.6, 0.10, 2.15, 7.8, galleryWallMat, 0, -0.14);
  addFoyerBox(-2.25, 5.04, 6.2, 1.35, 0.94, 0.92, atriumWallMat);
  addFoyerBox(-2.25, 4.60, 6.2, 1.42, 0.07, 1.00, kioskCyanMat);
  addFoyerBox(-2.45, 5.45, 10.6, 1.55, 1.72, 0.65, atriumWallMat);
  addFoyerBox(-2.45, 4.62, 10.6, 1.62, 0.07, 0.72, kioskCyanMat);

  // =========================================================================
  // 4. NEW REBUILT UPPER DOUBLE-HEIGHT PUBLIC ATRIUM (15.jpg — Finding #9!)
  // Sculpted flowing curved white mezzanine balconies, clear glass balustrades, linear ceiling lighting,
  // warm back study corridor & chunky raked structural steel curtain-wall mullions!
  // Local frame centered at (-18.5, 20.0, 7.5), facing outward WSW toward (-34, 24, 13)
  // =========================================================================
  {
    const aGrp = new T.Group();
    aGrp.position.set(-18.5, 20.0, 7.2);
    aGrp.rotation.y = 0.52; // +Z faces WSW toward sunlit exterior glazing, -X is inner corridor!
    tower.add(aGrp);

    // Lower atrium floor & sweeping sculpted curved white balcony parapet (strictly east of x=-22.5 behind West glass wall!)
    const lowerFlr = new T.Mesh(new T.BoxGeometry(6.4, 0.34, 8.2), foyerFloorMat);
    lowerFlr.position.set(0.3, -0.17, 0.8);
    aGrp.add(lowerFlr);

    // Flowing organic curved white balcony parapet wrapping the atrium void (15.jpg foreground!)
    const balcPts = [
      [-2.6, -2.8], [-1.6, -2.6], [0.2, -2.2], [1.8, -0.5], [1.6, 2.8], [0.2, 4.8], [-2.6, 5.0],
    ];
    for (let i = 0; i < balcPts.length - 1; i++) {
      const [x0, z0] = balcPts[i], [x1, z1] = balcPts[i + 1];
      const len = Math.hypot(x1 - x0, z1 - z0);
      const ry = -Math.atan2(z1 - z0, x1 - x0);
      const mx = (x0 + x1) * 0.5, mz = (z0 + z1) * 0.5;
      // Thick sculptural white curved parapet wall (1.05m high, chamfered cap — 15.jpg!)
      const wall = new T.Mesh(new T.BoxGeometry(len + 0.12, 1.05, 0.42), atriumWallMat);
      wall.position.set(mx, 0.52, mz);
      wall.rotation.y = ry;
      aGrp.add(wall);
      // Clear glass balustrade strip rising cleanly along top of the white parapet (15.jpg!)
      const rail = new T.Mesh(new T.BoxGeometry(len + 0.04, 0.52, 0.05), M.railGlassMat);
      rail.position.set(mx, 1.28, mz);
      rail.rotation.y = ry;
      aGrp.add(rail);
      // Brushed stainless steel handrail bar mounted along inner parapet face
      const bar = new T.Mesh(new T.CylinderGeometry(0.024, 0.024, len, 8).rotateZ(Math.PI / 2), M.stainlessMat);
      bar.position.set(mx, 0.92, mz);
      bar.rotation.y = ry;
      aGrp.add(bar);
    }

    // Sloped dramatic atrium stairwell/void spandrel descending below the glazing (15.jpg bottom-center!)
    const voidRamp = new T.Mesh(new T.BoxGeometry(8.5, 0.45, 5.2), atriumWarmBackMat);
    voidRamp.position.set(4.0, -1.8, 0.5);
    voidRamp.rotation.set(0, 0, -0.32);
    aGrp.add(voidRamp);
    const windowLedge = new T.Mesh(new T.BoxGeometry(1.15, 0.48, 12.2), atriumWallMat);
    windowLedge.position.set(3.2, 0.42, 0.0);
    aGrp.add(windowLedge);

    // Upper overhanging sculpted curved white mezzanine balcony & linear warm LED lighting slot (strictly behind West cleft glass!)
    const upperDeck = new T.Mesh(new T.BoxGeometry(3.8, 0.44, 7.8), atriumWallMat);
    upperDeck.position.set(-0.8, 4.15, 0.9);
    aGrp.add(upperDeck);
    const upperFascia = new T.Mesh(new T.BoxGeometry(0.45, 1.38, 7.8), atriumWallMat);
    upperFascia.position.set(0.95, 4.82, 0.9);
    upperFascia.rotation.y = -0.18;
    aGrp.add(upperFascia);
    const upperGlass = new T.Mesh(new T.BoxGeometry(0.05, 0.55, 7.6), M.railGlassMat);
    upperGlass.position.set(1.00, 5.75, 0.9);
    upperGlass.rotation.y = -0.18;
    aGrp.add(upperGlass);
    // Continuous recessed warm-white linear ceiling light strips along upper & lower soffits (15.jpg!)
    const led1 = new T.Mesh(new T.BoxGeometry(0.18, 0.08, 7.4), ceilingStripMat);
    led1.position.set(0.10, 3.92, 0.9);
    led1.rotation.y = -0.18;
    aGrp.add(led1);
    const led2 = new T.Mesh(new T.BoxGeometry(0.18, 0.08, 7.0), ceilingStripMat);
    led2.position.set(-1.3, 3.92, 0.9);
    aGrp.add(led2);

    // High double-height white ceiling slab with dark ventilation diffuser grille (strictly behind West cleft glass!)
    const highCeil = new T.Mesh(new T.BoxGeometry(7.2, 0.35, 8.6), atriumWallMat);
    highCeil.position.set(1.0, 7.65, 1.0);
    aGrp.add(highCeil);
    const diffuser = new T.Mesh(new T.BoxGeometry(1.4, 0.06, 1.4), darkMullionMat);
    diffuser.position.set(2.0, 7.46, 0.6);
    aGrp.add(diffuser);

    // Warm recessed back corridor alcove, white structural columns & study table (strictly behind West cleft glass!)
    const backCorridor = new T.Mesh(new T.BoxGeometry(0.32, 4.4, 7.8), atriumWarmBackMat);
    backCorridor.position.set(-2.7, 2.1, 0.9);
    aGrp.add(backCorridor);
    const pilaster = new T.Mesh(new T.BoxGeometry(0.95, 7.6, 0.95), atriumWallMat);
    pilaster.position.set(2.4, 3.8, -2.6);
    aGrp.add(pilaster);
    // Minimal architectural study table & chairs on mezzanine walkway (15.jpg!)
    const tbl = new T.Mesh(new T.BoxGeometry(1.3, 0.08, 0.8), atriumWallMat);
    tbl.position.set(-1.2, 0.76, -1.6);
    aGrp.add(tbl);
    const tblLeg = new T.Mesh(new T.CylinderGeometry(0.08, 0.16, 0.74, 8), darkMullionMat);
    tblLeg.position.set(-1.2, 0.37, -1.6);
    aGrp.add(tblLeg);

    // Chunky RAKED (~16-deg slanted) silver-grey structural steel curtain-wall mullions + transoms + clear daylight glass (15.jpg right!)
    const winPane = new T.Mesh(new T.BoxGeometry(0.06, 7.6, 12.0), M.atriumClearGlassMat);
    winPane.position.set(3.85, 3.8, 0.0);
    aGrp.add(winPane);
    for (let k = -4; k <= 4; k++) {
      const m = new T.Mesh(new T.BoxGeometry(0.34, 8.2, 0.18), rakedSteelMat);
      m.position.set(3.75, 3.8, k * 1.32);
      m.rotation.x = 0.28; // Iconic 16-deg raked structural mullion tilt (15.jpg!)
      aGrp.add(m);
    }
    for (const ty of [1.85, 3.75, 5.65]) {
      const tr = new T.Mesh(new T.BoxGeometry(0.28, 0.14, 12.0), rakedSteelMat);
      tr.position.set(3.78, ty, 0.0);
      aGrp.add(tr);
    }
  }

  // West Atrium Cleft Multi-Level Curved Mezzanine Bridges tucked cleanly INSIDE behind West cleft glass,
  // skipping the double-height 15.jpg upper public atrium void (i=2 y=21.8m & i=3 y=26.6m -> ZERO floating white bars in 15.jpg!)
  for (let i = 0; i < 6; i++) {
    if (i === 2 || i === 3) continue;
    const y = 12.2 + i * 4.8;
    const [xnW, znW] = northLobeXY(0.615, y, -0.15);
    const [xsW, zsW] = southLobeXY(0.285, y, -0.15);
    const mx = (xnW + xsW) * 0.5 + 8.6, mz = (znW + zsW) * 0.5;
    const span = Math.hypot(xsW - xnW, zsW - znW);
    const ang = -Math.atan2(zsW - znW, xsW - xnW);

    const deck = new T.Mesh(new T.BoxGeometry(span * 0.90, 0.52, 3.0), atriumWallMat);
    deck.position.set(mx, y, mz);
    deck.rotation.y = ang;
    tower.add(deck);

    const rail = new T.Mesh(new T.BoxGeometry(span * 0.88, 1.02, 0.05), M.railGlassMat);
    rail.position.set(mx - Math.sin(ang) * 1.38, y + 0.76, mz - Math.cos(ang) * 1.38);
    rail.rotation.y = ang;
    tower.add(rail);

    const cleftLight = new T.Mesh(new T.BoxGeometry(span * 0.76, 0.08, 0.22), ceilingStripMat);
    cleftLight.position.set(mx, y - 0.30, mz);
    cleftLight.rotation.y = ang;
    tower.add(cleftLight);
  }

  // =========================================================================
  // 5. SE 1/F CRYSTAL-CLEAR GLAZED LOBBY, YUK CHOI RD CHARCOAL PLINTH & RECESSED d-CAFE
  //    (02.jpg, 03.jpg, 04.jpg, 06.jpg, eye-street 70/115 — ZERO dead-black protruding blocks!)
  // =========================================================================
  // Tightly inset inner core wall (strictly inside concrete keel & SE glazed lobby — zero outer black overhang!)
  addPolySlab(podium, [
    [-26.0, -4.0], [-12.0, -18.0], [16.0, -19.0], [26.5, -14.5],
    [24.5, -7.8], [18.2, -0.8], [11.2, 6.2], [4.0, 12.5],
    [-3.5, 18.0], [-14.0, 19.5], [-26.0, 13.0],
  ], 0.0, 5.30, ctx.mats.darkPlinthMat, true);

  // SE 1/F curved crystal-clear glazed exhibition hall & lobby ribbon (y=0.0..5.45m, eye-street 70/115 sees straight inside!)
  const seEdge = [
    [-6.0, 25.4], [0.8, 20.4], [9.2, 13.7], [16.8, 6.5], [23.6, -0.8], [29.2, -7.8], [32.6, -12.6],
  ];
  const mullInst = [], seColInst = [], seLightInst = [];
  for (let i = 0; i < seEdge.length - 1; i++) {
    const [x0, z0] = seEdge[i], [x1, z1] = seEdge[i + 1];
    const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
    const ry = -Math.atan2(dz, dx);
    const nx = -dz / len, nz = dx / len;
    const mx = (x0 + x1) * 0.5, mz = (z0 + z1) * 0.5;

    // Crystal-clear 1/F lobby glazing (opacity 0.24, zero opaque blue mirror!)
    const pane = new T.Mesh(new T.BoxGeometry(len + 0.05, 5.30, 0.06), M.podiumGlassMat);
    pane.position.set(mx, 2.80, mz);
    pane.rotation.y = ry;
    podium.add(pane);

    // Warm-lit deep interior back wall (3.6m inside!) + bright soffit ceiling + terrazzo lobby floor + display plinths
    const back = new T.Mesh(new T.BoxGeometry(len + 0.4, 5.10, 0.24), atriumWallMat);
    back.position.set(mx - nx * 3.5, 2.75, mz - nz * 3.5);
    back.rotation.y = ry;
    podium.add(back);

    const ceil = new T.Mesh(new T.BoxGeometry(len + 0.3, 0.18, 3.6), studioCeilingMat);
    ceil.position.set(mx - nx * 1.75, 5.08, mz - nz * 1.75);
    ceil.rotation.y = ry;
    podium.add(ceil);

    const flr = new T.Mesh(new T.BoxGeometry(len + 0.3, 0.20, 3.6), foyerFloorMat);
    flr.position.set(mx - nx * 1.75, 0.12, mz - nz * 1.75);
    flr.rotation.y = ry;
    podium.add(flr);

    // Warm exhibition reception plinth visible straight through the clear 1/F glazing!
    if (i < 4) {
      const bench = new T.Mesh(new T.BoxGeometry(len * 0.42, 0.95, 0.85), atriumWallMat);
      bench.position.set(mx - nx * 1.8, 0.65, mz - nz * 1.8);
      bench.rotation.y = ry;
      podium.add(bench);
    }

    seLightInst.push({ x: mx - nx * 1.6, y: 4.94, z: mz - nz * 1.6, ry, sx: len * 0.82, sy: 0.10, sz: 0.28 });

    const nMul = Math.max(3, Math.round(len / 1.65));
    for (let k = 0; k <= nMul; k++) {
      const f = k / nMul;
      mullInst.push({ x: x0 + dx * f, y: 2.80, z: z0 + dz * f, ry, sx: 0.09, sy: 5.32, sz: 0.16 });
    }
    // White architectural angled structural column behind 1/F glazing (03.jpg!)
    seColInst.push({ x: mx - nx * 1.35, y: 2.75, z: mz - nz * 1.35, ry, rz: 0.22, sx: 0.46, sy: 5.2, sz: 0.46 });
  }
  addInst(podium, unitBox, darkMullionMat, mullInst, false);
  addInst(podium, unitBox, atriumWallMat, seColInst, false);
  addInst(podium, unitBox, coveGlowMat, seLightInst, false);

  // Recessed 2/F South d-cafe & gallery alcove (y=5.25..8.30m, 06.jpg!) — deeply recessed INSIDE podium
  // overhang (ZERO mullions sticking out behind 70-deg glass rail!) with raked dark mullions, warm wood/amber cafe interior!
  const cafeEdge = [
    [-17.8, 22.8], [-6.8, 20.8], [5.8, 12.2], [15.0, 3.8],
  ];
  for (let i = 0; i < cafeEdge.length - 1; i++) {
    const [x0, z0] = cafeEdge[i], [x1, z1] = cafeEdge[i + 1];
    const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
    const ry = -Math.atan2(dz, dx);
    const nx = -dz / len, nz = dx / len;
    const mx = (x0 + x1) * 0.5, mz = (z0 + z1) * 0.5;

    // Crystal-clear cafe glazing recessed cleanly inside the white overhang
    const glass = new T.Mesh(new T.BoxGeometry(len + 0.04, 2.95, 0.06), M.podiumGlassMat);
    glass.position.set(mx, 6.78, mz);
    glass.rotation.y = ry;
    podium.add(glass);

    // Warm golden cafe back wall, timber counter, interior lighting & cozy tables (06.jpg — ZERO unverified text!)
    const back = new T.Mesh(new T.BoxGeometry(len, 2.85, 0.24), cafeGlowMat);
    back.position.set(mx - nx * 3.0, 6.75, mz - nz * 3.0);
    back.rotation.y = ry;
    podium.add(back);

    const counter = new T.Mesh(new T.BoxGeometry(len * 0.68, 1.05, 0.85), cafeWoodMat);
    counter.position.set(mx - nx * 1.7, 5.82, mz - nz * 1.7);
    counter.rotation.y = ry;
    podium.add(counter);

    const cafeCeilLight = new T.Mesh(new T.BoxGeometry(len * 0.78, 0.10, 0.35), coveGlowMat);
    cafeCeilLight.position.set(mx - nx * 1.4, 8.05, mz - nz * 1.4);
    cafeCeilLight.rotation.y = ry;
    podium.add(cafeCeilLight);

    // Crisp raked (~15 deg) dark mullions strictly coplanar with the recessed cafe glass (NO outward protrusion!)
    const nM = Math.max(4, Math.round(len / 1.55));
    for (let k = 1; k < nM; k++) {
      const f = k / nM;
      const m = new T.Mesh(new T.BoxGeometry(0.11, 3.02, 0.14), darkMullionMat);
      m.position.set(x0 + dx * f, 6.78, z0 + dz * f);
      m.rotation.set(0, ry, 0.24);
      podium.add(m);
    }
  }

  // Recessed warm-lit horizontal gallery slot window carved into concrete base right below d-cafe (06.jpg!)
  {
    const slitFrame = new T.Mesh(new T.BoxGeometry(11.6, 1.06, 0.35), darkMullionMat);
    slitFrame.position.set(-11.2, 3.15, 23.6);
    slitFrame.rotation.y = 0.12;
    podium.add(slitFrame);
    const slitBack = new T.Mesh(new T.BoxGeometry(11.2, 0.86, 0.22), cafeGlowMat);
    slitBack.position.set(-11.2, 3.15, 23.58);
    slitBack.rotation.y = 0.12;
    podium.add(slitBack);
    const slitGlass = new T.Mesh(new T.BoxGeometry(11.3, 0.90, 0.06), M.podiumGlassMat);
    slitGlass.position.set(-11.2, 3.15, 23.82);
    slitGlass.rotation.y = 0.12;
    podium.add(slitGlass);
  }

  return {
    setNight(isNight) {
      studioCeilingMat.emissiveIntensity = isNight ? 0.95 : 0.16;
      studioCoreMat.emissiveIntensity = isNight ? 0.36 : 0.0;
      blindMat.emissiveIntensity = isNight ? 0.44 : 0.0;
      ceilingStripMat.emissiveIntensity = isNight ? 1.85 : 0.76;
      coveGlowMat.emissiveIntensity = isNight ? 2.05 : 1.45;
      cafeGlowMat.emissiveIntensity = isNight ? 1.45 : 0.64;
      atriumWallMat.emissiveIntensity = isNight ? 0.52 : 0.34;
    },
  };
};
