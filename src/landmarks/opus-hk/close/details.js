// Close-up architectural details, curved curtain walls, teak decks, window boxes, rooftop sky terrace,
// infinity pools, Stubbs Rd entrance gate & permanent signage, hillside foliage & night lights for Opus Hong Kong.
// Loaded ONLY in mapExterior and viewer (never in distant "map").
window.buildOpusHkDetails = function(T, ctx) {
  const {
    hk, tower, podium, roof, terrain, landscaping, nightGroup,
    GARDEN_Y, FLOOR_H, N_STOREYS, ROOF_Y, levelY, deg, clamp,
    PETALS, STONE_SHAFTS, SITE_POLY, DRIVEWAY_PTS, EAST_POOL_POLY, WEST_POOL_POLY,
    petalArcPt, petalProwQuad, reedColumnPt, stoneShaftBox, makePolyShape, addPolyDeck, addBox,
    mats,
  } = ctx;

  const {
    facadeGlassMat, railGlassMat, alumMat, ivoryConcreteMat, teakRailMat,
    quarryStoneMat, slateRoofMat, poolWaterMat, drivewayMat, hillMat,
    foliageDarkMat, foliageMidMat, foliageWarmMat,
  } = mats;

  // =========================================================================
  // 1. PROCEDURAL MATERIALS FOR CLOSE-UP ARCHITECTURE
  // =========================================================================
  const teakDeckTex = hk.canvas(256, 256, (c, W, H) => {
    c.fillStyle = "#7b4b2a";
    c.fillRect(0, 0, W, H);
    const r = hk.rng(5301);
    for (let y = 0; y < H; y += 16) {
      const sh = Math.floor((r() - 0.5) * 20);
      c.fillStyle = `rgb(${124 + sh},${76 + Math.floor(sh * 0.7)},${42 + Math.floor(sh * 0.4)})`;
      c.fillRect(0, y, W, 14);
      c.fillStyle = "#3b2010";
      c.fillRect(0, y + 14, W, 2);
    }
  });
  teakDeckTex.wrapS = teakDeckTex.wrapT = T.RepeatWrapping;
  teakDeckTex.repeat.set(0.35, 0.35);
  const teakDeckMat = new T.MeshStandardMaterial({ map: teakDeckTex, roughness: 0.62, metalness: 0.04 });

  const interiorTex = hk.canvas(512, 512, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#1c2326");
    g.addColorStop(0.18, "#473f33");
    g.addColorStop(0.55, "#232a2c");
    g.addColorStop(0.88, "#181d1f");
    g.addColorStop(1, "#121517");
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    const r = hk.rng(5302);
    for (let x = 0; x < W; x += 24) {
      c.fillStyle = r() < 0.35 ? "rgba(218,192,155,0.18)" : "rgba(18,24,28,0.22)";
      c.fillRect(x, 0, 12, H);
    }
    c.fillStyle = "rgba(255,222,168,0.30)";
    c.fillRect(0, 14, W, 22);
    c.fillStyle = "#111618";
    c.fillRect(0, 0, W, 12);
    c.fillRect(0, H - 16, W, 16);
  });
  interiorTex.wrapS = interiorTex.wrapT = T.RepeatWrapping;
  const interiorMat = new T.MeshStandardMaterial({ map: interiorTex, roughness: 0.85, metalness: 0.02 });

  // Horizontal bronze-grey mechanical louver grille texture for penthouse vents (opus04 & OPUS-9894!)
  const louverTex = hk.canvas(256, 256, (c, W, H) => {
    c.fillStyle = "#48443d";
    c.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 16) {
      c.fillStyle = "#766f64";
      c.fillRect(4, y + 2, W - 8, 6);
      c.fillStyle = "#2b2824";
      c.fillRect(4, y + 8, W - 8, 6);
    }
    c.strokeStyle = "#8a8376";
    c.lineWidth = 8;
    c.strokeRect(4, 4, W - 8, H - 8);
  });
  const louverMat = new T.MeshStandardMaterial({ map: louverTex, roughness: 0.55, metalness: 0.42 });

  const darkMetalMat = new T.MeshStandardMaterial({ color: 0x2a2c2e, roughness: 0.42, metalness: 0.72 });
  hk.satin(darkMetalMat, 0.25);

  const bronzeMat = new T.MeshStandardMaterial({ color: 0x5c4632, roughness: 0.36, metalness: 0.68 });
  hk.satin(bronzeMat, 0.30);

  const stoneWinGlassMat = new T.MeshStandardMaterial({ color: 0x1c3442, roughness: 0.09, metalness: 0.32 });
  hk.glass("opus_stone_win_glass", stoneWinGlassMat, 0.52, 46, 1.0);

  const poolSlateMat = new T.MeshStandardMaterial({ color: 0x22292e, roughness: 0.55, metalness: 0.12 });
  const bauhiniaMat = new T.MeshStandardMaterial({ color: 0x7c4f7a, roughness: 0.90, flatShading: true });
  const trunkMat = new T.MeshStandardMaterial({ color: 0x4b3b2c, roughness: 0.92 });
  const curbMat = new T.MeshStandardMaterial({ color: 0xc8c3b8, roughness: 0.82 });

  function buildRibbonGeo(pts, y0, y1, doubleSided = false) {
    const n = pts.length;
    const pos = [], uvs = [], idx = [];
    let acc = 0;
    for (let i = 0; i < n; i++) {
      if (i > 0) acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      pos.push(pts[i][0], y0, pts[i][1], pts[i][0], y1, pts[i][1]);
      uvs.push(acc / 4.0, 0, acc / 4.0, 1);
    }
    for (let i = 0; i < n - 1; i++) {
      const a = 2 * i, b = 2 * i + 1, c = 2 * i + 2, d = 2 * i + 3;
      idx.push(a, c, d, a, d, b);
      if (doubleSided) idx.push(a, d, c, a, b, d);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function mergeGeos(geos) {
    const pos = [], norm = [], uv = [], idx = [];
    let vOff = 0;
    for (const g of geos) {
      const p = g.attributes.position;
      const n = g.attributes.normal;
      const u = g.attributes.uv;
      for (let i = 0; i < p.count; i++) {
        pos.push(p.getX(i), p.getY(i), p.getZ(i));
        norm.push(n ? n.getX(i) : 0, n ? n.getY(i) : 1, n ? n.getZ(i) : 0);
        uv.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0);
      }
      if (g.index) {
        for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + vOff);
      } else {
        for (let i = 0; i < p.count; i++) idx.push(i + vOff);
      }
      vOff += p.count;
    }
    const out = new T.BufferGeometry();
    out.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    out.setAttribute("normal", new T.Float32BufferAttribute(norm, 3));
    out.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    out.setIndex(idx);
    return out;
  }

  // =========================================================================
  // 2. CURVED WRAPAROUND GLASS CURTAIN WALLS, INTERIOR BACKING, MULLIONS,
  //    GLASS BALUSTRADES & TEAK BALCONY DECKING (all 5 petals, 12 storeys!)
  // =========================================================================
  const glassWallGeos = [];
  const interiorGeos = [];
  const balcGlassGeos = [];
  const mullionGeos = [];
  const teakFloorGeos = [];

  for (const p of PETALS) {
    const nU = 14;
    for (let k = p.startK; k < N_STOREYS; k++) {
      const yBot = levelY(k) + 0.02;
      const yTop = levelY(k + 1) - 0.56;
      const wallPts = [], innerPts = [], balcPts = [];
      for (let i = 0; i <= nU; i++) {
        const u = i / nU;
        wallPts.push(petalArcPt(p, u, k + 0.5, -p.balcPad));
        innerPts.push(petalArcPt(p, u, k + 0.5, -(p.balcPad + 0.65)));
        balcPts.push(petalArcPt(p, u, k, -0.06));
      }
      glassWallGeos.push(buildRibbonGeo(wallPts, yBot, yTop, true));
      interiorGeos.push(buildRibbonGeo(innerPts, yBot, yTop, true));
      balcGlassGeos.push(buildRibbonGeo(balcPts, levelY(k) + 0.04, levelY(k) + 1.04, true));

      for (let i = 0; i <= nU; i += 2) {
        const [mx, mz] = wallPts[i];
        const mGeo = new T.BoxGeometry(0.08, yTop - yBot, 0.08);
        mGeo.translate(mx, (yBot + yTop) * 0.5, mz);
        mullionGeos.push(mGeo);
      }

      const deckStrip = [];
      for (let i = 0; i <= nU; i++) deckStrip.push(petalArcPt(p, i / nU, k, -0.08));
      for (let i = nU; i >= 0; i--) deckStrip.push(petalArcPt(p, i / nU, k, -(p.balcPad + 0.05)));
      const dGeo = new T.ShapeGeometry(makePolyShape(deckStrip));
      dGeo.rotateX(-Math.PI / 2);
      dGeo.translate(0, levelY(k) + 0.018, 0);
      teakFloorGeos.push(dGeo);

      if (k >= 1) {
        const q = petalProwQuad(p, k);
        if (q) {
          const qcx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) * 0.25;
          const qcz = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) * 0.25;
          const qi = q.map(([x, z]) => {
            const vx = x - qcx, vz = z - qcz, vl = Math.hypot(vx, vz) || 1;
            return [x - (vx / vl) * 0.08, z - (vz / vl) * 0.08];
          });
          balcGlassGeos.push(buildRibbonGeo([qi[0], qi[1], qi[2], qi[3]], levelY(k) + 0.04, levelY(k) + 1.04, true));
          const pGeo = new T.ShapeGeometry(makePolyShape(qi));
          pGeo.rotateX(-Math.PI / 2);
          pGeo.translate(0, levelY(k) + 0.022, 0);
          teakFloorGeos.push(pGeo);
        }
      }
    }

    const roofArc = [];
    for (let i = 0; i <= nU; i++) roofArc.push(petalArcPt(p, i / nU, N_STOREYS, -0.06));
    balcGlassGeos.push(buildRibbonGeo(roofArc, ROOF_Y + 0.04, ROOF_Y + 1.04, true));

    // Constrain each petal's roof cap strictly inside its curved glass curtain wall (-balcPad) so ZERO
    // horizontal roof wing ever protrudes past the glass into an open sky cleft!
    const roofPoly = [];
    for (let i = 0; i <= nU; i++) roofPoly.push(petalArcPt(p, i / nU, N_STOREYS, -p.balcPad));
    for (const pt of p.innerRoot) roofPoly.push(pt);
    addPolyDeck(tower, roofPoly, ROOF_Y - 0.54, ROOF_Y + 0.01, ivoryConcreteMat);
    addPolyDeck(roof, roofPoly, ROOF_Y + 0.01, ROOF_Y + 0.09, slateRoofMat);

    const coreFill = [];
    for (let i = 0; i <= 10; i++) coreFill.push(petalArcPt(p, i / 10, p.startK, -(p.balcPad + 0.5)));
    for (const pt of p.innerRoot) coreFill.push(pt);
    addPolyDeck(tower, coreFill, levelY(p.startK) - 0.62, levelY(p.startK) - 0.02, ivoryConcreteMat);
  }

  // Dark shadowed narrow vertical glazing inside recessed petal clefts (matches opus01a.jpg & full_view!)
  const cleftGlaze = [
    [-8.4, 4.1, 1.0, 38.4, 2.2, deg(-32)],
    [-0.1, 5.2, 1.0, 38.4, 2.6, deg(-4)],
    [ 9.3, 3.8, 1.0, 38.4, 2.2, deg(28)],
  ];
  for (const [cx, cz, w, h, d, ry] of cleftGlaze) {
    addBox(tower, cx, GARDEN_Y + h * 0.5, cz, w, h, d, stoneWinGlassMat, ry);
  }

  const mGlassWalls = new T.Mesh(mergeGeos(glassWallGeos), facadeGlassMat);
  mGlassWalls.name = "opus_curved_glass_walls";
  mGlassWalls.renderOrder = 1;
  tower.add(mGlassWalls);

  const mInteriors = new T.Mesh(mergeGeos(interiorGeos), interiorMat);
  mInteriors.name = "opus_interior_depth";
  tower.add(mInteriors);

  const mMullions = new T.Mesh(mergeGeos(mullionGeos), alumMat);
  mMullions.name = "opus_curtain_mullions";
  tower.add(mMullions);

  const mBalcGlass = new T.Mesh(mergeGeos(balcGlassGeos), railGlassMat);
  mBalcGlass.name = "opus_balcony_glass_rails";
  mBalcGlass.renderOrder = 2;
  tower.add(mBalcGlass);

  const mTeakDecks = new T.Mesh(mergeGeos(teakFloorGeos), teakDeckMat);
  mTeakDecks.name = "opus_teak_balcony_decks";
  tower.add(mTeakDecks);

  // =========================================================================
  // 3. PROJECTING BRUSHED-ALUMINUM WINDOW BOXES & SHUTTER FINS ON AMBER-STONE
  //    TOWERS & 3-BOX SW QUARRY WING (matches opus04, opus08, opus10, OPUS-9894!)
  // =========================================================================
  const winFrameGeos = [];
  const winGlassGeos = [];

  function pushProjectingWindow(wx, wy, wz, rotY, winW = 1.48, winH = 1.68, proj = 0.38) {
    const m4 = new T.Matrix4()
      .makeTranslation(wx, wy, wz)
      .multiply(new T.Matrix4().makeRotationY(rotY));
    const parts = [
      [0, winH * 0.5, proj * 0.45, winW + 0.16, 0.09, proj],
      [0, -winH * 0.5, proj * 0.45, winW + 0.16, 0.09, proj],
      [-winW * 0.5 - 0.04, 0, proj * 0.54, 0.10, winH + 0.10, proj * 1.18],
      [winW * 0.5 + 0.04, 0, proj * 0.54, 0.10, winH + 0.10, proj * 1.18],
      [0, 0, proj * 0.25, 0.08, winH, 0.10],
      // Crisp double-casement inner mullions (opus08 & opus10!)
      [-winW * 0.44, 0, proj * 0.22, 0.06, winH - 0.08, 0.08],
      [ winW * 0.44, 0, proj * 0.22, 0.06, winH - 0.08, 0.08],
    ];
    for (const [lx, ly, lz, bw, bh, bd] of parts) {
      const g = new T.BoxGeometry(bw, bh, bd);
      g.translate(lx, ly, lz);
      g.applyMatrix4(m4);
      winFrameGeos.push(g);
    }
    const gg = new T.BoxGeometry(winW - 0.04, winH - 0.06, 0.08);
    gg.translate(0, 0, 0.10);
    gg.applyMatrix4(m4);
    winGlassGeos.push(gg);
  }

  for (const s of STONE_SHAFTS) {
    for (let k = 0; k < N_STOREYS; k++) {
      const [cx, cz, w, d, ang] = stoneShaftBox(s, k);
      const wy = levelY(k) + FLOOR_H * 0.54;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      for (const face of s.winFaces) {
        let lx = 0, lz = 0, fRot = 0;
        if (face === 1) { lz = -d * 0.5; fRot = Math.PI; }
        else if (face === 2) { lx = w * 0.5; fRot = Math.PI * 0.5; }
        else if (face === 3) { lx = -w * 0.5; fRot = -Math.PI * 0.5; }
        const wx = cx + lx * ca - lz * sa;
        const wz = cz + lx * sa + lz * ca;
        pushProjectingWindow(wx, wy, wz, -ang + fRot, 1.48, 1.66, 0.38);
      }
    }
    // Crisp bronze-grey louvered mechanical vent on penthouse crown (opus04 & OPUS-9894!)
    const [cx, cz, w, d, ang] = stoneShaftBox(s, N_STOREYS);
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const lz = -d * 0.485;
    addBox(roof, cx - lz * sa, s.topY - 1.12, cz + lz * ca, 1.75, 1.35, 0.14, louverMat, -ang);
  }

  // Projecting aluminum windows & terrace glass railings on the 3-box SW tan-stone quarry wing (opus01a & opus08!)
  const swWinSpecs = [
    [25.2, 6.8,  3.32, deg(16),  1.60, 1.72],
    [28.65, 6.8,  1.05, deg(106), 1.55, 1.72],
    [28.2, 10.6, -2.42, deg(14), 1.55, 1.72],
    [31.68, 10.6, -7.02, deg(104), 1.55, 1.72],
    [31.68,  7.2, -7.02, deg(104), 1.55, 1.72],
    [24.6, 10.5, -1.82, deg(19), 1.48, 1.66],
    [22.6,  8.2, -4.12, deg(22), 1.50, 1.66],
    [27.6,  7.2, -10.12, deg(194), 1.60, 1.72],
    [27.6, 10.6, -10.12, deg(194), 1.60, 1.72],
  ];
  for (const [wx, wy, wz, ry, ww, wh] of swWinSpecs) {
    pushProjectingWindow(wx, wy, wz, ry, ww, wh, 0.36);
  }

  // Stepped SW quarry terrace frameless glass balustrade seated 100% flush atop box (25.2, 0.2, top y=9.45)!
  // Box corners for (25.2, 0.2, w=7.6, d=6.2, ang=-16 deg): front-L (22.35, 3.92), front-R (29.40, 1.85), back-R (27.80, -3.55)
  const swTerracePts = [[22.45, 3.72], [29.15, 1.78], [28.10, -1.85]];
  const swRail = new T.Mesh(buildRibbonGeo(swTerracePts, 9.45, 10.48, true), railGlassMat);
  swRail.renderOrder = 2;
  podium.add(swRail);
  for (let i = 0; i < swTerracePts.length - 1; i++) {
    const [x0, z0] = swTerracePts[i], [x1, z1] = swTerracePts[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ang = -Math.atan2(z1 - z0, x1 - x0);
    addBox(podium, (x0 + x1) * 0.5, 10.52, (z0 + z1) * 0.5, len, 0.08, 0.10, teakRailMat, ang);
  }

  tower.add(new T.Mesh(mergeGeos(winFrameGeos), alumMat));
  const mWinGlass = new T.Mesh(mergeGeos(winGlassGeos), stoneWinGlassMat);
  mWinGlass.name = "opus_stone_tower_windows";
  tower.add(mWinGlass);

  // =========================================================================
  // 4. ROOFTOP SKY TERRACE DECK & PENTHOUSE MECHANICAL DETAILS (opus02a.jpg!)
  // Strictly trimmed inside the core/stone-tower footprint (zero cleft protrusion) over white ceiling soffit!
  // =========================================================================
  const skyDeckPoly = [[-7.6, -5.0], [7.2, -4.8], [7.4, 2.4], [2.0, 3.8], [-3.0, 3.8], [-7.6, 2.0]];
  addPolyDeck(tower, skyDeckPoly, ROOF_Y - 0.56, ROOF_Y + 0.01, ivoryConcreteMat);
  addPolyDeck(roof, skyDeckPoly, ROOF_Y + 0.01, ROOF_Y + 0.12, teakDeckMat);
  addBox(roof, -6.2, 46.12, -1.8, 4.4, 0.65, 3.4, louverMat, -deg(21));
  addBox(roof,  3.4, 46.62, -1.6, 3.8, 0.62, 3.0, louverMat, -deg(18));
  addBox(roof, -1.2, 44.32, -1.0, 4.2, 0.52, 2.8, alumMat, -deg(19));

  // =========================================================================
  // 5. GARDEN DUPLEX INFINITY SWIMMING POOLS (opus06.jpg, opus02a.jpg!)
  // =========================================================================
  for (const poly of [EAST_POOL_POLY, WEST_POOL_POLY]) {
    addPolyDeck(podium, poly, GARDEN_Y - 0.05, GARDEN_Y + 0.18, poolSlateMat);
    addPolyDeck(podium, poly, GARDEN_Y + 0.18, GARDEN_Y + 0.44, poolWaterMat);
    const rim = poly.slice(0, 3);
    const pRail = new T.Mesh(buildRibbonGeo(rim, GARDEN_Y + 0.12, GARDEN_Y + 1.12, true), railGlassMat);
    pRail.renderOrder = 2;
    podium.add(pRail);
  }

  // Glazed conservatory link to SW quarry wing & recessed Petal 3 double-height open porch lobby
  addBox(podium, 17.5, 6.2, -2.5, 4.2, 4.0, 5.2, facadeGlassMat, -deg(12));
  addBox(podium, 17.5, 8.3, -2.5, 4.5, 0.28, 5.5, ivoryConcreteMat, -deg(12));
  addBox(podium, 3.8, 6.8, 3.2, 5.6, 5.2, 1.4, facadeGlassMat, deg(8));
  addBox(podium, 3.8, 6.8, 2.6, 5.4, 5.0, 0.25, interiorMat, deg(8));
  // Subtle recessed limestone steps under Petal 3 porch (blends cleanly with stone podium!)
  addBox(podium, 5.4, 4.26, 8.4, 5.6, 0.14, 3.6, quarryStoneMat, deg(4));

  // =========================================================================
  // 6. SSE ARRIVAL COURT PORTE-COCHERE LOBBY, CARPARK PORTAL, CURVED PORPHYRY
  //    DRIVEWAY & 53 STUBBS ROAD SECURITY GATE + PERMANENT ENTRANCE SIGNAGE
  // =========================================================================
  const courtPoly = [
    [-22.0, -14.2], [-14.5, -13.8], [10.5, -13.8], [18.5, -15.5],
    [13.0, -21.0], [-2.0, -22.2], [-17.0, -20.5], [-24.5, -17.2],
  ];
  addPolyDeck(terrain, courtPoly, -0.40, 3.36, drivewayMat);

  // SSE Porte-Cochere recessed glazed main lobby & bronze doors (between SE & SW towers)
  addBox(podium, 0.4, 5.45, -11.6, 8.2, 4.3, 0.35, facadeGlassMat);
  addBox(podium, 0.4, 5.45, -11.2, 8.2, 4.3, 0.18, interiorMat);
  for (const dx of [-2.4, -0.9, 0.9, 2.4]) {
    addBox(podium, 0.4 + dx, 5.45, -11.78, 0.10, 4.3, 0.14, bronzeMat);
  }
  addBox(podium, 0.4, 6.55, -11.80, 4.8, 0.14, 0.16, bronzeMat);
  for (let s = 0; s < 3; s++) {
    addBox(podium, 0.4, 3.42 + s * 0.16, -13.6 + s * 0.45, 7.6, 0.18, 0.52, quarryStoneMat);
  }

  // East-side recessed underground carpark ramp portal (opus15a right!)
  addBox(podium, -23.6, 2.95, -4.2, 1.4, 3.0, 5.4, darkMetalMat, -deg(14));
  addBox(podium, -24.1, 4.55, -4.2, 0.9, 0.24, 5.8, alumMat, -deg(14));

  // Crisp elevated curved porphyry driveway ribbon over a solid grounded retaining embankment (down to y=-0.40!)
  function buildDrivewayMesh(pts, halfW = 3.05, yOff = 0, baseY = -0.40) {
    const pos = [], idx = [];
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const [x, z, y] = pts[i];
      const [x0, z0] = pts[Math.max(0, i - 1)];
      const [x1, z1] = pts[Math.min(n - 1, i + 1)];
      const tx = x1 - x0, tz = z1 - z0, tl = Math.hypot(tx, tz) || 1;
      const nx = -tz / tl, nz = tx / tl;
      pos.push(
        x - nx * halfW, y + yOff, z - nz * halfW,
        x + nx * halfW, y + yOff, z + nz * halfW,
        x - nx * (halfW + 0.24), baseY, z - nz * (halfW + 0.24),
        x + nx * (halfW + 0.24), baseY, z + nz * (halfW + 0.24)
      );
    }
    for (let i = 0; i < n - 1; i++) {
      const a = 4 * i, b = 4 * (i + 1);
      // Verify CCW winding -> +Y upward normal and outward-facing solid retaining embankment walls!
      idx.push(a, a + 1, b + 1, a, b + 1, b);
      idx.push(a + 2, a, b, a + 2, b, b + 2);
      idx.push(a + 1, a + 3, b + 3, a + 1, b + 3, b + 1);
    }
    // Cap start and end cross-sections solidly so no hollow end appears
    idx.push(0, 2, 3, 0, 3, 1);
    const e = 4 * (n - 1);
    idx.push(e, e + 1, e + 3, e, e + 3, e + 2);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }
  terrain.add(new T.Mesh(buildDrivewayMesh(DRIVEWAY_PTS, 3.05, 0.10, -0.40), drivewayMat));
  terrain.add(new T.Mesh(buildDrivewayMesh(DRIVEWAY_PTS, 3.30, 0.02, -0.40), curbMat));

  // Stubbs Road 53 Security Gate spanning cleanly between the two angled stone gate walls at (47.0, -21.3)
  // Walls are at (43.4, -25.2) & (50.6, -17.4), ang_deg=+48 deg -> wall tangent (+0.669, +0.743) -> Three.js ry = deg(132)!
  const gateGroup = new T.Group();
  gateGroup.position.set(47.0, 0.36, -21.3);
  gateGroup.rotation.y = deg(132);
  for (let gx = -2.6; gx <= 2.61; gx += 0.32) {
    addBox(gateGroup, gx, 1.15, 0, 0.06, 2.25, 0.06, bronzeMat);
  }
  addBox(gateGroup, 0, 2.24, 0, 5.4, 0.10, 0.10, bronzeMat);
  addBox(gateGroup, 0, 0.14, 0, 5.4, 0.10, 0.10, bronzeMat);
  podium.add(gateGroup);

  // Subtle Permanent Architectural Signage Plaques (NO invented signs!)
  function makeSignPlaque(line1, line2, w, h) {
    const tex = hk.canvas(1024, 320, (c, W, H) => {
      c.fillStyle = "#26211c";
      c.fillRect(0, 0, W, H);
      c.strokeStyle = "#c4a774";
      c.lineWidth = 8;
      c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = "#efe0be";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "600 72px Georgia, 'Noto Serif TC', serif";
      c.fillText(line1, W / 2, H * 0.36, W * 0.90);
      c.fillStyle = "#d4bf96";
      c.font = "500 50px 'Helvetica Neue', 'Noto Sans TC', sans-serif";
      c.fillText(line2, W / 2, H * 0.72, W * 0.90);
    });
    const mat = new T.MeshStandardMaterial({ map: tex, roughness: 0.36, metalness: 0.30 });
    const grp = new T.Group();
    const plate = new T.Mesh(new T.BoxGeometry(w, h, 0.06), bronzeMat);
    const face = new T.Mesh(new T.PlaneGeometry(w - 0.06, h - 0.06), mat);
    face.position.z = 0.035;
    grp.add(plate, face);
    return grp;
  }

  // 1) Stubbs Road 53 Spanish-stone entrance wall signage — mounted 100% FLUSH on wall (43.4, -25.2, ang=+48 deg)!
  // Outward normal facing Stubbs Rd SW is (+sin48, -cos48) = (+0.743, -0.669); wall half-depth = 0.675m -> offset 0.71m!
  const gateSign = makeSignPlaque("OPUS HONG KONG   傲璇", "司徒拔道 53 號   53 STUBBS ROAD", 3.6, 1.12);
  gateSign.position.set(43.4 + 0.743 * 0.71, 1.85, -25.2 - 0.669 * 0.71);
  gateSign.rotation.y = deg(132);
  podium.add(gateSign);

  // 2) Subtle matching architectural address plaque on the SSE Porte-Cochere stone lintel
  const lobbySign = makeSignPlaque("OPUS HONG KONG   傲璇", "53 STUBBS ROAD", 2.6, 0.74);
  lobbySign.position.set(0.4, 8.15, -14.74);
  lobbySign.rotation.y = Math.PI;
  podium.add(lobbySign);

  // =========================================================================
  // 7. CONTOURED OSM SITE-POLYGON HILLSIDE TERRAIN & BOTANICAL MID-LEVELS FOLIAGE
  // Strictly inside OSM way/321778544 (ZERO overlap over Stubbs Road, ZERO giant round disc!)
  // =========================================================================
  addPolyDeck(terrain, SITE_POLY, -0.40, 0.16, hillMat);
  // Softly rising Mount Cameron emerald hillside embankment strictly behind the SSE arrival court (-Z)
  const sseSlopePoly = [
    [-31.0, -17.5], [-23.0, -21.5], [14.0, -22.5], [32.0, -18.5],
    [41.0, -26.5], [33.5, -33.5], [18.0, -33.8], [-5.0, -33.0],
    [-21.5, -30.2], [-29.2, -23.0],
  ];
  addPolyDeck(terrain, sseSlopePoly, 0.10, 2.35, hillMat);

  // Botanical Mid-Levels tropical canopy trees using hk.spray() faceted foliage clusters (zero cartoon spheres!)
  const treeClusters = [
    // NNW Harbour retaining border (strictly inside site polygon way/321778544!)
    [-25.5, 22.8, 0.15, 4.4, 0], [-18.5, 25.0, 0.15, 4.8, 1], [-10.0, 25.4, 0.15, 4.5, 0],
    [ -1.5, 25.6, 0.15, 4.9, 2], [  7.5, 25.5, 0.15, 4.6, 1], [ 16.5, 25.4, 0.15, 5.0, 0],
    [ 25.5, 25.2, 0.15, 4.7, 1], [ 34.0, 24.8, 0.15, 4.5, 2], [ 41.2, 21.0, 0.15, 4.6, 0],
    // West / SW lush hillside edge along Stubbs Rd retaining border
    [ 43.4, 13.5, 0.10, 4.6, 1], [ 43.2,  5.5, 0.10, 4.8, 0], [ 43.2, -2.5, 0.10, 4.4, 1],
    [ 38.5,-14.8, 0.10, 3.8, 3], // Subtle dusty-lavender HK Bauhinia tree accent (opus01a & opus02a!)
    [ 34.5,-26.5, 2.00, 5.2, 0], [ 25.0,-29.2, 2.15, 5.8, 1],
    // SSE Mount Cameron verdant ridge rising behind arrival court
    [ 15.0,-29.8, 2.15, 6.2, 0], [  5.0,-30.2, 2.15, 6.5, 1], [ -6.0,-30.0, 2.15, 6.3, 0],
    [-16.5,-28.6, 2.15, 5.8, 2], [-25.2,-24.2, 2.05, 5.4, 1],
    // East (-X) forested hillside slope — all trunks grounded solidly into y=0.16 SITE_POLY!
    [-30.5,-13.0, 0.10, 5.4, 0], [-31.2, -3.5, 0.10, 5.6, 1], [-29.8,  6.5, 0.10, 5.2, 0],
    [-27.8, 15.5, 0.10, 4.8, 2],
  ];

  const rng = hk.rng(5353);
  const trunkDummy = new T.Object3D();
  const trunkInst = new T.InstancedMesh(new T.CylinderGeometry(0.18, 0.34, 1, 6), trunkMat, treeClusters.length);
  const canopyMats = [foliageDarkMat, foliageMidMat, foliageWarmMat, bauhiniaMat];
  const canopyBuckets = [[], [], [], []];

  treeClusters.forEach(([x, z, yBase, rad, mIdx], idx) => {
    const trunkH = rad * 0.72;
    trunkDummy.position.set(x, yBase + trunkH * 0.42, z);
    trunkDummy.scale.set(1, trunkH, 1);
    trunkDummy.updateMatrix();
    trunkInst.setMatrixAt(idx, trunkDummy.matrix);
    // 5 organically varied botanical foliage sprays per tree (crisp faceted Mid-Levels canopy!)
    for (let p = 0; p < 5; p++) {
      const ang = p * 1.32 + rng() * 0.6;
      const dist = p === 0 ? 0 : rad * (0.28 + rng() * 0.26);
      const pr = rad * (p === 0 ? 0.56 : 0.36 + rng() * 0.16);
      const py = yBase + trunkH * 0.76 + (p === 0 ? pr * 0.40 : (rng() - 0.25) * pr * 0.45);
      const bucket = (mIdx === 3 && p < 3) ? 3 : ((mIdx + p) % 3);
      canopyBuckets[bucket].push([x + Math.cos(ang) * dist, py, z + Math.sin(ang) * dist, pr, pr * (0.64 + rng() * 0.20)]);
    }
  });
  landscaping.add(trunkInst);

  // Grounded quarry planter box shrubs sitting solidly atop the stepped Spanish-stone blocks!
  const planterShrubs = [
    [-16.2, 2.00, 20.4, 1.15], [-9.5, 1.70, 20.5, 1.10], [-2.0, 2.30, 20.3, 1.25],
    [  5.2, 1.85, 20.4, 1.15], [12.6, 2.15, 20.3, 1.25], [20.2, 2.50, 20.2, 1.35],
    [ 28.0, 1.90, 19.6, 1.25], [-18.5, 3.50, 18.4, 1.25], [ -8.5, 3.25, 18.6, 1.20],
    [  2.4, 2.90, 18.4, 1.25], [ 13.2, 3.20, 18.5, 1.25], [ 24.5, 3.60, 18.2, 1.35],
    [ 35.0, 3.50, 10.5, 1.35], [ 36.2, 4.00,  4.2, 1.35], [ 36.4, 3.35, -2.5, 1.35],
    [ 29.8, 6.90,  4.4, 1.45], [ 20.4, 5.80,  4.6, 1.20],
    [-18.5, 5.15, -22.2, 1.60], [-10.5, 5.55, -23.6, 1.70], [-2.0, 5.85, -24.4, 1.80],
    [  7.2, 5.65, -23.6, 1.70], [ 15.6, 5.25, -21.8, 1.60], [23.2, 4.65, -19.0, 1.50],
  ];
  for (const [x, y, z, r] of planterShrubs) {
    canopyBuckets[1].push([x, y + r * 0.26, z, r, r * 0.56]);
    canopyBuckets[2].push([x + r * 0.32, y + r * 0.22, z - r * 0.22, r * 0.72, r * 0.46]);
  }

  // Build organic perturbed botanical foliage core + outer double-sided feathery leaf sprays (zero bare sticks!)
  const coreGeo = new T.IcosahedronGeometry(0.84, 1);
  const cp = coreGeo.attributes.position;
  const cRng = hk.rng(5319);
  const vMap = new Map();
  for (let i = 0; i < cp.count; i++) {
    const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i);
    const key = `${Math.round(x * 100)},${Math.round(y * 100)},${Math.round(z * 100)}`;
    if (!vMap.has(key)) vMap.set(key, 0.80 + cRng() * 0.36);
    const s = vMap.get(key);
    cp.setXYZ(i, x * s, y * (s * 0.92), z * s);
  }
  coreGeo.computeVertexNormals();

  const sprayGeo = hk.spray ? hk.spray(5307, 32) : null;
  const sprayMats = [0x2a5425, 0x3b6c2e, 0x4f7d36, 0x8a5b88].map(
    (col) => new T.MeshStandardMaterial({ color: col, roughness: 0.88, side: T.DoubleSide, vertexColors: true })
  );

  canopyBuckets.forEach((items, bIdx) => {
    if (!items.length) return;
    const coreInst = new T.InstancedMesh(coreGeo, canopyMats[bIdx], items.length);
    const sprayInst = sprayGeo ? new T.InstancedMesh(sprayGeo, sprayMats[bIdx], items.length) : null;
    const d = new T.Object3D();
    items.forEach(([x, y, z, rx, ry], i) => {
      d.position.set(x, y, z);
      d.scale.set(rx, ry, rx * 0.94);
      d.rotation.set((i * 0.37) % 0.3, (i * 1.3) % 6.28, (i * 0.29) % 0.25);
      d.updateMatrix();
      coreInst.setMatrixAt(i, d.matrix);
      if (sprayInst) {
        d.scale.set(rx * 1.18, ry * 1.22, rx * 1.14);
        d.updateMatrix();
        sprayInst.setMatrixAt(i, d.matrix);
      }
    });
    landscaping.add(coreInst);
    if (sprayInst) landscaping.add(sprayInst);
  });

  // =========================================================================
  // 8. LUXURY RESIDENCE NIGHT LIGHTING (opus_hk_night_lights — toggled in night view!)
  // =========================================================================
  const warmGlowMat = new T.MeshBasicMaterial({
    color: 0xffd794, transparent: true, opacity: 0.90, side: T.DoubleSide, depthWrite: false, toneMapped: false,
  });
  const softAmberMat = new T.MeshBasicMaterial({
    color: 0xffbe6b, transparent: true, opacity: 0.56, side: T.DoubleSide, depthWrite: false, toneMapped: false,
  });
  const reedGlowMat = new T.MeshBasicMaterial({
    color: 0x9cf0dc, transparent: true, opacity: 0.34, side: T.DoubleSide, depthWrite: false, toneMapped: false,
  });
  const poolGlowMat = new T.MeshBasicMaterial({
    color: 0x42e2f0, transparent: true, opacity: 0.65, depthWrite: false, toneMapped: false,
  });

  const nightWarmGeos = [];
  const nightSoftGeos = [];
  const nightReedGeos = [];
  const nRng = hk.rng(5399);
  for (const p of PETALS) {
    for (let k = p.startK; k < N_STOREYS; k++) {
      if (nRng() > 0.72) continue;
      const pts = [];
      for (let i = 0; i <= 10; i++) pts.push(petalArcPt(p, i / 10, k + 0.5, -(p.balcPad + 0.14)));
      const g = buildRibbonGeo(pts, levelY(k) + 0.18, levelY(k + 1) - 0.72, true);
      (nRng() > 0.40 ? nightWarmGeos : nightSoftGeos).push(g);
    }
    // Luminous sea-glass architectural uplights along base & mid-sections of the 21 swaying reed columns
    for (const r of p.reeds) {
      const [rx, ry, rz] = reedColumnPt(p, r, 0.06);
      const ug = new T.CylinderGeometry(0.42, 0.50, 3.6, 8, 1, true);
      ug.translate(rx, ry + 1.8, rz);
      nightReedGeos.push(ug);
    }
  }
  if (nightWarmGeos.length) nightGroup.add(new T.Mesh(mergeGeos(nightWarmGeos), warmGlowMat));
  if (nightSoftGeos.length) nightGroup.add(new T.Mesh(mergeGeos(nightSoftGeos), softAmberMat));
  if (nightReedGeos.length) nightGroup.add(new T.Mesh(mergeGeos(nightReedGeos), reedGlowMat));

  // Underwater glowing turquoise infinity pools
  for (const poly of [EAST_POOL_POLY, WEST_POOL_POLY]) {
    addPolyDeck(nightGroup, poly, GARDEN_Y + 0.43, GARDEN_Y + 0.48, poolGlowMat);
  }
  // Warm illuminated SSE Arrival Porte-Cochere foyer, Petal 3 open porch & SW conservatory!
  addBox(nightGroup, 0.4, 5.45, -11.45, 7.6, 3.8, 0.25, warmGlowMat);
  addBox(nightGroup, 3.8, 6.80,  3.45, 5.0, 4.4, 0.25, warmGlowMat, deg(8));
  addBox(nightGroup, 17.5, 6.20, -2.50, 3.6, 3.4, 4.6, softAmberMat, -deg(12));
};
