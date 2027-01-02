/* Close-tier Lingnan Chinese Village Shophouses, Concave Octagonal LiNong Tea Pavilion,
 * Arched Footbridge with Silver-Grey Chinese Lattice Railings, Walking with Buddha,
 * Cable Car Discovery Centre, MOTION 360 Mustard-Door Facade, Ngong Ping Nature Centre
 * Green-Glass Facade & Monolithic Pale-Granite East Pai Lau Archway.
 * Round 2 photo-matched overhaul addressing Findings #9-#21.
 */
window.buildNgongPing360Village = function buildNgongPing360Village(ctx) {
  const { T, hk, PI, TAU, groups, mats, helpers, geom, polys } = ctx;
  const { gStupa, gVillageWest, gVillageMain, gBodhi, gArchway } = groups;
  const { addBox, addCyl, addStrut, addPoly } = helpers;
  const { Y_PLAZA, BR_X, BR_Z, BR_SPAN, BR_W, BR_RY, DISC_X, DISC_Z, DISC_RY, ARCH_X, ARCH_Z, ARCH_RY } = geom;

  function addStripPlane(parent, mat, x, y, z, w, h, ry = 0, rx = 0, repX = 1, repY = 1) {
    const g = new T.PlaneGeometry(w, h);
    if (repX !== 1 || repY !== 1) {
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * repX, uv.getY(i) * repY);
    }
    const m = new T.Mesh(g, mat);
    m.position.set(x, y, z);
    m.rotation.order = "YXZ";
    m.rotation.set(rx, ry, 0);
    parent.add(m);
    return m;
  }

  // Curved white Chinese corbel bracket (雀替)
  const corbelGeo = (() => {
    const sh = new T.Shape();
    sh.moveTo(0, 0);
    sh.lineTo(0.84, 0);
    sh.lineTo(0.84, -0.14);
    sh.quadraticCurveTo(0.54, -0.16, 0.34, -0.34);
    sh.quadraticCurveTo(0.18, -0.52, 0.14, -0.76);
    sh.lineTo(0, -0.76);
    sh.closePath();
    const g = new T.ExtrudeGeometry(sh, { depth: 0.18, bevelEnabled: false });
    g.translate(0, 0, -0.09);
    return g;
  })();

  // Solid 3D concave swept Chinese octagonal/square hip roof (closed underside soffit + thick eave rim so ZERO backface culling from street level!)
  function makeConcavePyramidRoof(rTop, rBot, height, sides, rotY = 0, thickness = 0.24) {
    const rings = 8;
    const pos = [], idx = [];
    // Top tiled surface (rings + 1 rings)
    for (let ir = 0; ir <= rings; ir++) {
      const t = ir / rings;
      const r = rTop + (rBot - rTop) * Math.pow(t, 0.78);
      const y = height * Math.pow(1 - t, 1.36) + (t > 0.84 ? (t - 0.84) * 0.52 : 0);
      for (let s = 0; s < sides; s++) {
        const a = (s / sides) * TAU + rotY;
        const cornerLift = t * t * 0.22;
        pos.push(Math.cos(a) * r, y + cornerLift, Math.sin(a) * r);
      }
    }
    const topCount = (rings + 1) * sides;
    // Underside soffit surface offset down by `thickness` (reversed winding so it faces downward solidly!)
    for (let ir = 0; ir <= rings; ir++) {
      const t = ir / rings;
      const r = rTop + (rBot - rTop) * Math.pow(t, 0.78);
      const y = height * Math.pow(1 - t, 1.36) + (t > 0.84 ? (t - 0.84) * 0.52 : 0) - thickness;
      for (let s = 0; s < sides; s++) {
        const a = (s / sides) * TAU + rotY;
        const cornerLift = t * t * 0.22;
        pos.push(Math.cos(a) * r, y + cornerLift, Math.sin(a) * r);
      }
    }
    // Top triangles
    for (let ir = 0; ir < rings; ir++) {
      const r0 = ir * sides, r1 = (ir + 1) * sides;
      for (let s = 0; s < sides; s++) {
        const sn = (s + 1) % sides;
        idx.push(r0 + s, r0 + sn, r1 + sn, r0 + s, r1 + sn, r1 + s);
      }
    }
    // Underside triangles (reversed winding)
    for (let ir = 0; ir < rings; ir++) {
      const r0 = topCount + ir * sides, r1 = topCount + (ir + 1) * sides;
      for (let s = 0; s < sides; s++) {
        const sn = (s + 1) % sides;
        idx.push(r0 + s, r1 + sn, r0 + sn, r0 + s, r1 + s, r1 + sn);
      }
    }
    // Closed outer eave rim connecting outer top ring to outer bottom ring
    const tOut = rings * sides, bOut = topCount + rings * sides;
    for (let s = 0; s < sides; s++) {
      const sn = (s + 1) % sides;
      idx.push(tOut + s, tOut + sn, bOut + sn, tOut + s, bOut + sn, bOut + s);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  const shopIntPool = [mats.mShopInterior, mats.mShopIntWarm, mats.mShopIntCool];

  // =========================================================================
  // 1. TRADITIONAL LINGNAN NGONG PING VILLAGE SHOPHOUSES (14,20,22-25,27.jpg!)
  //    Round 2 fixes:
  //    - gableEnds supports "both" | "left" | "right" | "none" (eliminates L-corner blank gable! Finding #10)
  //    - Strict corbel flush-wall verification (eliminates floating ceiling corbels! Finding #12)
  //    - Actual median roof span (eliminates 5m unsupported overhang! Finding #11)
  //    - Varied dark-toned shop interiors + reflective glass (Findings #20, #21)
  //    - Ground-floor projecting grey-tile shop awnings on 2F Crescent Shops (Finding #10)
  //    - MOTION 360 twin mustard-yellow folding doors + silver metal steps (Finding #16)
  //    - Ngong Ping Nature Centre white angled gable + emerald-green glass windows (Finding #17)
  // =========================================================================
  function buildChinesePavilion(parent, pts, yBase, wallH, roofH, wallMat, roofMat, opts = {}) {
    const {
      levels = 1, gableEnds = "both", ridgeOver = 0.62,
      shutters = false, fretBand = false, motion360 = false, natureCentre = false,
      shopEaveSide = 0, // +1 or -1 for 1F projecting grey-tile shop eaves on 2F wings (20.jpg!)
    } = opts;

    let bestLen = 0, bestAng = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len > bestLen) { bestLen = len; bestAng = Math.atan2(b[1] - a[1], b[0] - a[0]); }
    }
    const ca = Math.cos(-bestAng), sa = Math.sin(-bestAng);
    const rot = pts.map(([x, z]) => [x * ca - z * sa, x * sa + z * ca]);
    let minU = 1e9, maxU = -1e9, minV = 1e9, maxV = -1e9;
    for (const [u, v] of rot) {
      if (u < minU) minU = u; if (u > maxU) maxU = u;
      if (v < minV) minV = v; if (v > maxV) maxV = v;
    }
    const lenU = maxU - minU, lenV = maxV - minV;
    const cu = (minU + maxU) * 0.5, cv = (minV + maxV) * 0.5;
    const cx = cu * Math.cos(bestAng) - cv * Math.sin(bestAng);
    const cz = cu * Math.sin(bestAng) + cv * Math.cos(bestAng);
    const ry = -bestAng;

    const localPoly = rot.map(([u, v]) => [u - cu, v - cv]);
    function polySpanV(uQuery) {
      let lo = 1e9, hi = -1e9;
      for (let i = 0; i < localPoly.length; i++) {
        const a = localPoly[i], b = localPoly[(i + 1) % localPoly.length];
        if ((a[0] <= uQuery && b[0] >= uQuery) || (b[0] <= uQuery && a[0] >= uQuery)) {
          const du = b[0] - a[0];
          if (Math.abs(du) < 1e-5) continue;
          const t = (uQuery - a[0]) / du;
          if (t >= -1e-4 && t <= 1.0001) {
            const v = a[1] + (b[1] - a[1]) * t;
            if (v < lo) lo = v;
            if (v > hi) hi = v;
          }
        }
      }
      return lo < hi ? [lo, hi] : null;
    }

    // Clamp roof width to actual average polygon width across middle 70% (prevents huge unsupported cantilevers!)
    let sumVLo = 0, sumVHi = 0, nSamp = 0;
    for (let s = -3; s <= 3; s++) {
      const sp = polySpanV((s / 4.2) * (lenU * 0.5));
      if (sp) { sumVLo += sp[0]; sumVHi += sp[1]; nSamp++; }
    }
    const effVLo = nSamp ? sumVLo / nSamp : -lenV * 0.5;
    const effVHi = nSamp ? sumVHi / nSamp : lenV * 0.5;
    const effLenV = Math.min(lenV, (effVHi - effVLo) + 0.35);
    const effOffV = (effVLo + effVHi) * 0.5;

    // 1. Main wall body + rustic split-face stone plinth + granite plinth cap
    addPoly(parent, wallMat, pts, yBase + 0.92, wallH - 0.92);
    addPoly(parent, mats.mStonePlinth, pts, yBase, 0.94);
    addPoly(parent, mats.mGranitePale, pts, yBase + 0.92, 0.07, 0.03);

    const grp = new T.Group();
    grp.position.set(cx, yBase + wallH, cz);
    grp.rotation.y = ry;
    parent.add(grp);

    for (const [vu, vv] of localPoly) {
      addBox(grp, mats.mWhitePlaster, vu, -wallH * 0.5 + 0.45, vv, 0.32, wallH - 0.90, 0.32);
      addBox(grp, mats.mStonePlinth, vu, -wallH + 0.48, vv, 0.38, 0.96, 0.38);
    }

    // 2. Lingnan white soffit + espresso timber fascia + exposed wooden rafters + scalloped drip-eaves
    const eaveOverV = 0.88;
    const halfV = effLenV * 0.5 + eaveOverV;
    const roofW = lenU + ridgeOver * 2;
    addBox(grp, mats.mCreamWall, 0, -0.06, effOffV, roofW - 0.12, 0.16, effLenV + eaveOverV * 1.78);
    for (const sz of [-1, 1]) {
      const eaveZ = effOffV + sz * (halfV - 0.05);
      addBox(grp, mats.mTimberDark, 0, 0.06, eaveZ, roofW, 0.24, 0.14);
      addBox(grp, mats.mTimberDark, 0, -0.20, effOffV + sz * (effLenV * 0.5 + 0.32), roofW - 0.4, 0.15, 0.16);
      addStripPlane(
        grp, mats.mGreyDrip,
        0, 0.04, effOffV + sz * (halfV + 0.03),
        roofW, 0.28, sz > 0 ? 0 : PI, 0, Math.max(5, Math.round(roofW / 1.35)), 1
      );
      const nR = Math.max(4, Math.round(lenU / 1.15));
      for (let ir = 0; ir <= nR; ir++) {
        const rxPos = -lenU * 0.5 + (ir / nR) * lenU;
        addBox(grp, mats.mTimberDark, rxPos, -0.13, effOffV + sz * (effLenV * 0.5 + eaveOverV * 0.50), 0.08, 0.12, eaveOverV * 0.92);
      }
    }

    // 3. Bold Ribbed Chinese Barrel-Tile A-Frame Pitched Roof + Raised Ceramic Ridge & 3D Eave Tile Course
    const slopeAng = Math.atan2(roofH, halfV);
    const slopeD = Math.hypot(halfV, roofH);
    addBox(grp, roofMat, 0, roofH * 0.5 + 0.08, effOffV - halfV * 0.5, roofW, 0.24, slopeD, 0, -slopeAng, 0);
    addBox(grp, roofMat, 0, roofH * 0.5 + 0.08, effOffV + halfV * 0.5, roofW, 0.24, slopeD, 0, slopeAng, 0);
    addBox(grp, mats.mGraniteDark, 0, roofH + 0.18, effOffV, roofW + 0.16, 0.26, 0.30);
    addBox(grp, mats.mCreamWall, 0, roofH + 0.06, effOffV, roofW + 0.06, 0.10, 0.36);
    for (const sx of [-1, 1]) {
      const doEnd = gableEnds === "both" || (gableEnds === "left" && sx < 0) || (gableEnds === "right" && sx > 0);
      if (doEnd) {
        addBox(grp, mats.mGraniteDark, sx * (roofW * 0.5 + 0.04), roofH + 0.36, effOffV, 0.26, 0.32, 0.28);
      }
    }

    // 4. Stepped Lingnan White Gable Tympanums ONLY on true outer ends (ZERO blank interior L-corner gable!)
    if (gableEnds !== "none") {
      const sh = new T.Shape();
      sh.moveTo(-effLenV * 0.5 - 0.10, -0.05);
      sh.lineTo(effLenV * 0.5 + 0.10, -0.05);
      sh.lineTo(0, roofH + 0.32);
      sh.closePath();
      const gTri = new T.ExtrudeGeometry(sh, { depth: 0.36, bevelEnabled: false });
      gTri.rotateY(PI * 0.5);
      for (const sx of [-1, 1]) {
        const doEnd = gableEnds === "both" || (gableEnds === "left" && sx < 0) || (gableEnds === "right" && sx > 0);
        if (!doEnd) continue;
        const m = new T.Mesh(gTri, wallMat);
        m.position.set(sx * (lenU * 0.5 - 0.16), 0, effOffV);
        grp.add(m);
        for (const sz of [-1, 1]) {
          addBox(grp, mats.mGraniteDark, sx * (lenU * 0.5 + 0.02), roofH * 0.5 + 0.24, effOffV + sz * (halfV * 0.48), 0.44, 0.20, slopeD * 0.96, 0, sz * slopeAng, 0);
        }
        addBox(grp, mats.mTimberDark, sx * (lenU * 0.5 + 0.06), roofH * 0.42, effOffV, 0.14, 0.72, 0.62);
        addBox(grp, mats.mGlassShop, sx * (lenU * 0.5 + 0.10), roofH * 0.42, effOffV, 0.08, 0.56, 0.46);
      }
    }

    // 5. Recessed Traditional Chinese Shopfronts, Varied Dark Interiors, Reflective Glass & Flush Corbels!
    const nBays = Math.max(2, Math.round(lenU / 4.2));
    const bayW = (lenU - 1.6) / nBays;
    const baySpan = { "-1": [1e9, -1e9], "1": [1e9, -1e9] };

    for (let i = 0; i < nBays; i++) {
      const bx = -lenU * 0.5 + 0.8 + (i + 0.5) * bayW;
      const spanC = polySpanV(bx);
      const spanL = polySpanV(bx - bayW * 0.36);
      const spanR = polySpanV(bx + bayW * 0.36);
      if (!spanC || !spanL || !spanR) continue;
      for (const sz of [-1, 1]) {
        const zL = sz > 0 ? spanL[1] : spanL[0];
        const zR = sz > 0 ? spanR[1] : spanR[0];
        if (Math.abs(zL - zR) > 0.34) continue;
        const bs = baySpan[sz];
        if (bx - bayW * 0.44 < bs[0]) bs[0] = bx - bayW * 0.44;
        if (bx + bayW * 0.44 > bs[1]) bs[1] = bx + bayW * 0.44;
        const faceZ = sz > 0 ? Math.min(spanC[1], zL, zR) : Math.max(spanC[0], zL, zR);

        // STRICT flush-wall corbel check: ONLY mount corbel if wall aligns right beneath roof edge (ZERO floating corbels!)
        const expectedEdgeZ = effOffV + sz * (effLenV * 0.5);
        if ((i === 0 || i % 2 === 0) && Math.abs(faceZ - expectedEdgeZ) < 0.45) {
          const pierX = -lenU * 0.5 + 0.8 + i * bayW;
          const spPier = polySpanV(pierX);
          if (spPier) {
            const pZ = sz > 0 ? spPier[1] : spPier[0];
            if (Math.abs(pZ - expectedEdgeZ) < 0.45) {
              const corb = new T.Mesh(corbelGeo, mats.mWhitePlaster);
              corb.position.set(pierX, -0.14, pZ);
              corb.rotation.y = sz > 0 ? -PI * 0.5 : PI * 0.5;
              grp.add(corb);
            }
          }
        }

        // Special Nature Centre Street Facade (14.jpg right! Finding #17: wide green reflective glass windows!)
        if (natureCentre && sz < 0) {
          const gW = bayW * 0.88, gH = 2.65, gCY = -wallH + 1.85;
          const outZ = faceZ + sz * 0.10;
          addBox(grp, mats.mWhitePlaster, bx, gCY + gH * 0.5 + 0.14, outZ, gW + 0.16, 0.24, 0.18);
          addBox(grp, mats.mSilverMetal, bx, gCY + gH * 0.5, outZ, gW + 0.08, 0.08, 0.16);
          addBox(grp, mats.mSilverMetal, bx, gCY - gH * 0.5, outZ, gW + 0.08, 0.08, 0.16);
          for (const sx of [-1, 1]) {
            addBox(grp, mats.mSilverMetal, bx + sx * (gW * 0.5), gCY, outZ, 0.08, gH, 0.16);
          }
          addBox(grp, mats.mShopIntCool, bx, gCY, faceZ + sz * 0.04, gW - 0.06, gH - 0.06, 0.04);
          addBox(grp, mats.mGlassGreen, bx, gCY, outZ - sz * 0.01, gW - 0.04, gH - 0.04, 0.03);
          continue;
        }

        // Special MOTION 360 Facade (24.jpg! Finding #16: TWO twin mustard-yellow paneled doors + silver metal steps!)
        const isMotionDoor = motion360 && sz > 0 && (i === 0 || i === 2);
        const isDoorBay = isMotionDoor || (i % 2 === 0);
        const winW = bayW * 0.78;
        const winH = isDoorBay ? 2.88 : 2.02;
        const winCY = isDoorBay ? (-wallH + 1.45) : (-wallH + 1.98);
        const outerZ = faceZ + sz * 0.14;
        const intMat = shopIntPool[(i + (sz > 0 ? 1 : 0)) % shopIntPool.length];

        addBox(grp, mats.mTimberDark, bx, winCY + winH * 0.5 + 0.18, outerZ, winW + 0.24, 0.34, 0.24);
        addBox(grp, mats.mGoldMetal, bx, winCY + winH * 0.5 + 0.02, outerZ + sz * 0.11, winW + 0.16, 0.035, 0.04);
        for (const sx of [-1, 1]) {
          addBox(grp, mats.mTimberDark, bx + sx * (winW * 0.5 + 0.06), winCY, outerZ, 0.14, winH + 0.04, 0.24);
        }
        if (!isDoorBay) {
          addBox(grp, mats.mGranitePale, bx, winCY - winH * 0.5 - 0.05, outerZ + sz * 0.02, winW + 0.26, 0.10, 0.28);
        }
        addBox(grp, intMat, bx, winCY, faceZ + sz * 0.05, winW - 0.06, winH - 0.06, 0.04);
        addBox(grp, mats.mGlassShop, bx, winCY, outerZ - sz * 0.01, winW - 0.06, winH - 0.06, 0.03);
        addStripPlane(grp, mats.mWinGrid, bx, winCY, outerZ + sz * 0.05, winW - 0.02, winH - 0.02, sz > 0 ? 0 : PI);

        if (isMotionDoor) {
          // Prominent twin mustard-ochre panelled folding cinema doors + brushed-silver checkerplate metal entrance step (24.jpg!)
          for (const sx of [-1, 1]) {
            addBox(grp, mats.mOchreDoor, bx + sx * (winW * 0.42), winCY, outerZ + sz * 0.14, 0.62, winH + 0.06, 0.11);
          }
          addBox(grp, mats.mSilverMetal, bx, -wallH + 0.08, faceZ + sz * 0.36, winW * 0.88, 0.16, 0.52);
          addBox(grp, mats.mSilverMetal, bx, -wallH + 0.04, faceZ + sz * 0.62, winW * 0.88, 0.08, 0.26);
        } else if (isDoorBay) {
          addBox(grp, mats.mGranitePale, bx, -wallH + 0.05, faceZ + sz * 0.24, winW * 0.72, 0.10, 0.34);
          for (const sx of [-1, 1]) {
            addBox(grp, mats.mTimberDark, bx + sx * (winW * 0.32), winCY, outerZ + sz * 0.16, 0.06, winH - 0.12, 0.38, sx * 0.18);
          }
        } else if (shutters) {
          for (const sx of [-1, 1]) {
            addBox(grp, mats.mShutter, bx + sx * (winW * 0.5 + 0.22), winCY, faceZ + sz * 0.09, 0.34, winH, 0.08);
          }
        }

        // Upper-floor architecture on 2-storey pavilions (20.jpg!)
        if (levels >= 2) {
          const uY = -1.72, uW = bayW * 0.56, uH = 1.56;
          addBox(grp, mats.mTimberDark, bx, uY + uH * 0.5 + 0.06, faceZ + sz * 0.11, uW + 0.18, 0.12, 0.20);
          addBox(grp, mats.mGranitePale, bx, uY - uH * 0.5 - 0.06, faceZ + sz * 0.13, uW + 0.28, 0.10, 0.26);
          for (const sx of [-1, 1]) {
            addBox(grp, mats.mTimberDark, bx + sx * (uW * 0.5 + 0.05), uY, faceZ + sz * 0.11, 0.10, uH + 0.04, 0.20);
          }
          addBox(grp, intMat, bx, uY, faceZ + sz * 0.05, uW - 0.04, uH - 0.04, 0.04);
          addBox(grp, mats.mGlassShop, bx, uY, faceZ + sz * 0.10, uW - 0.04, uH - 0.04, 0.03);
          addStripPlane(grp, mats.mWinGrid, bx, uY, faceZ + sz * 0.15, uW, uH, sz > 0 ? 0 : PI);

          if (fretBand && i < nBays - 1) {
            const mx = bx + bayW * 0.5;
            addStripPlane(grp, mats.mDiamondMedallion, mx, uY + 0.06, faceZ + sz * 0.06, 0.92, 0.92, sz > 0 ? 0 : PI);
          }
        }
      }
    }

    // Exact per-face U span from the actual longitudinal polygon wall edge (eliminates any gable-corner overhang! Finding #24!)
    function faceUSpan(sz) {
      let bestLenE = 0, u0 = -lenU * 0.5, u1 = lenU * 0.5;
      for (let i = 0; i < localPoly.length; i++) {
        const a = localPoly[i], b = localPoly[(i + 1) % localPoly.length];
        const du = Math.abs(b[0] - a[0]), dv = Math.abs(b[1] - a[1]);
        const midV = (a[1] + b[1]) * 0.5;
        if (du > dv && Math.sign(midV - effOffV) === sz && du > bestLenE) {
          bestLenE = du;
          u0 = Math.min(a[0], b[0]);
          u1 = Math.max(a[0], b[0]);
        }
      }
      // On exposed gable ends, clamp cleanly inside rendered shopfront bay span so projecting 1F pent eave & 2F fretwork NEVER stick past white gable corner! (Finding #24)
      const bs = baySpan[sz];
      const hasBays = bs[1] > bs[0];
      const leftGable = gableEnds === "both" || gableEnds === "left";
      const rightGable = gableEnds === "both" || gableEnds === "right";
      const a0 = leftGable && hasBays ? Math.max(u0 + 0.35, bs[0]) : u0 + (leftGable ? 0.35 : 0.08);
      const a1 = rightGable && hasBays ? Math.min(u1 - 0.35, bs[1]) : u1 - (rightGable ? 0.35 : 0.08);
      if (a1 - a0 < 1.0) return { uC: (u0 + u1) * 0.5, uW: Math.max(1.0, u1 - u0) };
      return { uC: (a0 + a1) * 0.5, uW: a1 - a0 };
    }

    // Continuous 2nd-floor Chinese wood-fretwork balcony frieze band on Crescent Shops 1-7 (trimmed flush to white gable corner! Finding #24!)
    if (levels >= 2 && fretBand) {
      for (const sz of [-1, 1]) {
        const { uC, uW } = faceUSpan(sz);
        const fz = effOffV + sz * (effLenV * 0.5 + 0.14);
        addBox(grp, mats.mTimberDark, uC, -2.78, fz, uW, 0.12, 0.18);
        addBox(grp, mats.mTimberDark, uC, -3.38, fz, uW, 0.10, 0.18);
        addStripPlane(grp, mats.mWoodLattice, uC, -3.08, fz + sz * 0.04, uW - 0.06, 0.56, sz > 0 ? 0 : PI, 0, Math.max(4, Math.round(uW / 0.85)), 1);
      }
    }

    // Continuous ground-floor projecting ribbed grey-tile shop eaves on 2F Courtyard Crescent Shops (trimmed flush to gable corner! Finding #24!)
    if (levels >= 2 && shopEaveSide !== 0) {
      const sz = shopEaveSide;
      const { uC, uW } = faceUSpan(sz);
      const wTrim = Math.max(1.0, uW - 0.10);
      const ez = effOffV + sz * (effLenV * 0.5 + 0.72);
      addBox(grp, mats.mGreyTile, uC, -wallH + 3.42, ez, wTrim, 0.16, 1.38, 0, sz * 0.32, 0);
      addBox(grp, mats.mTimberDark, uC, -wallH + 3.16, effOffV + sz * (effLenV * 0.5 + 1.28), wTrim, 0.14, 0.12);
      addStripPlane(grp, mats.mGreyDrip, uC, -wallH + 3.14, effOffV + sz * (effLenV * 0.5 + 1.36), wTrim, 0.22, sz > 0 ? 0 : PI, 0, Math.max(4, Math.round(wTrim / 1.4)), 1);
    }

    // Nature Centre modern crisp white angled overhanging canopy + roof trim (14.jpg right! Finding #17!)
    if (natureCentre) {
      const nz = effOffV - effLenV * 0.5 - 0.45;
      addBox(grp, mats.mWhitePlaster, 0, -wallH + 3.85, nz, lenU * 0.78, 1.15, 0.95);
      addBox(grp, mats.mTimberDark, 0, -wallH + 4.46, nz - 0.08, lenU * 0.80, 0.18, 1.08);
      // Angled white side fin matching 14.jpg right gable profile
      addBox(grp, mats.mWhitePlaster, -lenU * 0.38, -wallH + 2.0, nz - 0.12, 0.36, 4.0, 0.72);
    }

    return { cx, cz, lenU, lenV: effLenV, ry };
  }

  // =========================================================================
  // 2. LINONG TEA PAVILION (立農茗茶 — CONCAVE OCTAGONAL DOUBLE-EAVED PAGODA, 06.jpg! Finding #9!)
  //    Restored crisp white plaster 2F corner piers, clear reflective 1F & 2F glass windows
  //    with dark-wood lattice mullions, bold grey barrel-tile double roofs & upturned eaves!
  // =========================================================================
  function buildOctagonalPagoda(parent, cx, yBase, cz, radius, h1, h2) {
    const segs = 8;
    const gPlinth = new T.CylinderGeometry(radius + 0.08, radius + 0.08, 0.82, segs);
    const mPl = new T.Mesh(gPlinth, mats.mStonePlinth);
    mPl.position.set(cx, yBase + 0.41, cz);
    parent.add(mPl);

    // 1F wider white wall terminates cleanly at yBase + h1 (inside lower eave soffit, NEVER blocking 2F "LINONG TEA" sign! Finding #9!)
    const g1 = new T.CylinderGeometry(radius, radius, h1 - 0.82, segs);
    const m1 = new T.Mesh(g1, mats.mWhitePlaster);
    m1.position.set(cx, yBase + 0.82 + (h1 - 0.82) * 0.5, cz);
    parent.add(m1);

    // Clear reflective 1F dark-framed glass shop windows & open wood casings (cleanly below lower eave beam!)
    const apothem1 = radius * Math.cos(PI / 8);
    for (let k = 0; k < 8; k++) {
      const a = (k + 0.5) * (TAU / 8);
      const ca = Math.cos(a), sa = Math.sin(a);
      const faceW = radius * 0.56, winH = 2.08, winY = yBase + 1.86;
      // Open 4-bar dark timber casing frame around clear glass + dark tea-house interior
      addBox(parent, mats.mTimberDark, cx + ca * (apothem1 + 0.03), winY + winH * 0.5 + 0.07, cz + sa * (apothem1 + 0.03), 0.14, 0.14, faceW + 0.14, -a);
      addBox(parent, mats.mTimberDark, cx + ca * (apothem1 + 0.03), winY - winH * 0.5 - 0.05, cz + sa * (apothem1 + 0.03), 0.14, 0.10, faceW + 0.14, -a);
      addBox(parent, mats.mShopIntWarm, cx + ca * (apothem1 - 0.02), winY, cz + sa * (apothem1 - 0.02), 0.06, winH, faceW, -a);
      addBox(parent, mats.mGlassClear, cx + ca * (apothem1 + 0.04), winY, cz + sa * (apothem1 + 0.04), 0.03, winH, faceW, -a);
      addStripPlane(parent, mats.mWinGrid, cx + ca * (apothem1 + 0.08), winY, cz + sa * (apothem1 + 0.08), faceW, winH, PI * 0.5 - a);
    }

    // Lower sweeping concave ribbed grey barrel-tile skirt lowered cleanly BELOW "LINONG TEA" sign + solid soffit (06.jpg! Finding #9!)
    const lowerRoof = new T.Mesh(makeConcavePyramidRoof(radius * 0.90, radius * 1.46, 0.98, segs, PI / 8, 0.24), mats.mGreyTile);
    lowerRoof.position.set(cx, yBase + h1 - 0.46, cz);
    parent.add(lowerRoof);
    for (let k = 0; k < 8; k++) {
      const a = k * (TAU / 8) + PI / 8;
      addStrut(parent, mats.mGraniteDark, [cx + Math.cos(a) * radius * 1.44, yBase + h1 - 0.16, cz + Math.sin(a) * radius * 1.44], [cx + Math.cos(a) * radius * 0.91, yBase + h1 + 0.52, cz + Math.sin(a) * radius * 0.91], 0.075);
    }
    // Thick dark-timber lower eave soffit & beam ring completely sealing underside of lower roof (ZERO exposed gap under eave!)
    const eaveRing1 = new T.Mesh(new T.CylinderGeometry(radius * 1.40, radius * 1.40, 0.28, segs), mats.mTimberDark);
    eaveRing1.position.set(cx, yBase + h1 - 0.36, cz);
    eaveRing1.rotation.y = PI / 8;
    parent.add(eaveRing1);

    // Upper octagonal chamber (r2 = 0.90*r, apothem 3.20m < plaque 3.30m!) extends cleanly DOWN into lower roof to seal ALL interior behind eave!
    const r2 = radius * 0.90;
    const g2 = new T.CylinderGeometry(r2, r2, h2 + 1.35, segs);
    const m2 = new T.Mesh(g2, mats.mWhitePlaster);
    m2.position.set(cx, yBase + h1 - 0.20 + (h2 + 1.35) * 0.5, cz);
    parent.add(m2);
    // Crisp white corner pilasters strictly at the 8 OCTAGON VERTICES (k * TAU / 8) so windows & signs are 100% clear!
    for (let k = 0; k < 8; k++) {
      const a = k * (TAU / 8);
      addBox(parent, mats.mWhitePlaster, cx + Math.cos(a) * (r2 - 0.04), yBase + h1 + 0.45 + (h2 + 0.90) * 0.5, cz + Math.sin(a) * (r2 - 0.04), 0.30, h2 + 0.85, 0.30, -a);
    }
    const apothem2 = r2 * Math.cos(PI / 8);
    for (let k = 0; k < 8; k++) {
      const a = (k + 0.5) * (TAU / 8);
      const ca = Math.cos(a), sa = Math.sin(a);
      const winY = yBase + h1 + 2.40, winW = r2 * 0.56, winH = 1.30;
      // Open 4-bar casing cleanly ABOVE the maroon "立農茗茶 / LINONG TEA" signboards!
      addBox(parent, mats.mTimberDark, cx + ca * (apothem2 + 0.03), winY + winH * 0.5 + 0.06, cz + sa * (apothem2 + 0.03), 0.14, 0.12, winW + 0.14, -a);
      addBox(parent, mats.mTimberDark, cx + ca * (apothem2 + 0.03), winY - winH * 0.5 - 0.05, cz + sa * (apothem2 + 0.03), 0.14, 0.10, winW + 0.14, -a);
      addBox(parent, mats.mShopIntWarm, cx + ca * (apothem2 - 0.02), winY, cz + sa * (apothem2 - 0.02), 0.05, winH, winW, -a);
      addBox(parent, mats.mGlassClear, cx + ca * (apothem2 + 0.04), winY, cz + sa * (apothem2 + 0.04), 0.03, winH, winW, -a);
      addStripPlane(parent, mats.mWinGrid, cx + ca * (apothem2 + 0.08), winY, cz + sa * (apothem2 + 0.08), winW, winH, PI * 0.5 - a);
    }

    // Upper sweeping concave grey barrel-tile pagoda roof (solid 3D thickness!) + 8 curved hip ridges + gourd spire (06.jpg!)
    const rTopY = yBase + h1 + 1.05 + h2;
    const upperRoof = new T.Mesh(makeConcavePyramidRoof(0.28, radius * 1.48, 3.15, segs, PI / 8, 0.24), mats.mGreyTile);
    upperRoof.position.set(cx, rTopY - 0.15, cz);
    parent.add(upperRoof);
    const eaveRing2 = new T.Mesh(new T.CylinderGeometry(radius * 1.36, radius * 1.36, 0.16, segs), mats.mTimberDark);
    eaveRing2.position.set(cx, rTopY - 0.20, cz);
    eaveRing2.rotation.y = PI / 8;
    parent.add(eaveRing2);
    for (let k = 0; k < 8; k++) {
      const a = k * (TAU / 8) + PI / 8;
      const p0 = [cx + Math.cos(a) * radius * 1.46, rTopY + 0.16, cz + Math.sin(a) * radius * 1.46];
      const pM = [cx + Math.cos(a) * radius * 0.78, rTopY + 1.25, cz + Math.sin(a) * radius * 0.78];
      const p1 = [cx, rTopY + 3.05, cz];
      addStrut(parent, mats.mGraniteDark, p0, pM, 0.095);
      addStrut(parent, mats.mGraniteDark, pM, p1, 0.095);
    }
    addCyl(parent, mats.mGraniteDark, cx, rTopY + 3.32, cz, 0.20, 0.85);
    addCyl(parent, mats.mGraniteDark, cx, rTopY + 3.78, cz, 0.14, 0.24);
    return rTopY + 0.12;
  }

  // Build LiNong Tea House + Continuous L-Shaped Crescent Shops 1-7 (ZERO blank corner gable! Finding #10!) + Shops 9A-10
  buildChinesePavilion(gStupa, polys.linong, Y_PLAZA, 6.4, 2.2, mats.mWhitePlaster, mats.mGreyTile, { levels: 2, shutters: true });
  geom.linongRoofY = buildOctagonalPagoda(gStupa, 9.2, Y_PLAZA, -16.8, 3.85, 3.6, 2.8);

  const crescentGables = ["left", "none", "right"];
  const crescentEaves = [1, 0, 1]; // courtyard-facing ground-floor tile shop eaves on both L-wings!
  polys.crescentWings.forEach((wPts, idx) => {
    buildChinesePavilion(gVillageWest, wPts, Y_PLAZA, 6.8, 2.4, mats.mWhitePlaster, mats.mGreyTile, {
      levels: 2, gableEnds: crescentGables[idx], ridgeOver: idx === 1 ? 0.10 : 0.45, fretBand: true, shopEaveSide: crescentEaves[idx],
    });
  });
  buildChinesePavilion(gVillageWest, polys.shops9_10, Y_PLAZA, 4.8, 2.1, mats.mWhitePlaster, mats.mGreyTile, {
    levels: 1, shutters: true,
  });

  // =========================================================================
  // 3. ARCHED WHITE CONCRETE FOOTBRIDGE WITH 3-SEGMENT STEPPED WASH-STONE COPING,
  //    LIGHT SILVER-GREY CHINESE LATTICE RAILINGS (BOTH SIDES!) & INTEGRATED PORTALS
  //    (11.jpg! Findings #11, #13; preserves spatial check #3: 46,5.2,-49.2 -> +X 23.2m!)
  // =========================================================================
  {
    const gBr = new T.Group();
    gBr.position.set(BR_X, Y_PLAZA, BR_Z);
    gBr.rotation.y = BR_RY;
    gVillageWest.add(gBr);

    const nA = 16;
    // Lower smooth white plastered concrete arch soffit & beam
    const shW = new T.Shape();
    shW.moveTo(-BR_SPAN * 0.5, 4.05);
    for (let i = 0; i <= nA; i++) {
      const u = -1 + 2 * (i / nA);
      shW.lineTo(u * BR_SPAN * 0.5, 4.92 - 0.85 * u * u);
    }
    shW.lineTo(BR_SPAN * 0.5, 3.05);
    for (let i = nA; i >= 0; i--) {
      const u = -1 + 2 * (i / nA);
      shW.lineTo(u * BR_SPAN * 0.5, 4.35 - 1.30 * u * u);
    }
    shW.closePath();
    const gArchW = new T.ExtrudeGeometry(shW, { depth: BR_W, bevelEnabled: false });
    gArchW.rotateY(PI * 0.5);
    gArchW.translate(-BR_W * 0.5, 0, 0);
    gBr.add(new T.Mesh(gArchW, mats.mWhitePlaster));

    // Upper 3-segment faceted light-grey wash-stone coping spandrel band (11.jpg! Finding #13!)
    const shG = new T.Shape();
    shG.moveTo(-BR_SPAN * 0.5, 4.55);
    shG.lineTo(-BR_SPAN * 0.24, 5.42);
    shG.lineTo(BR_SPAN * 0.24, 5.42);
    shG.lineTo(BR_SPAN * 0.5, 4.55);
    shG.lineTo(BR_SPAN * 0.5, 4.05);
    shG.lineTo(BR_SPAN * 0.24, 4.86);
    shG.lineTo(-BR_SPAN * 0.24, 4.86);
    shG.lineTo(-BR_SPAN * 0.5, 4.05);
    shG.closePath();
    const gArchG = new T.ExtrudeGeometry(shG, { depth: BR_W + 0.16, bevelEnabled: false });
    gArchG.rotateY(PI * 0.5);
    gArchG.translate(-(BR_W + 0.16) * 0.5, 0, 0);
    gBr.add(new T.Mesh(gArchG, mats.mGranitePale));

    // Light SILVER-GREY Chinese geometric fretwork lattice balustrades (1:1 square aspect! Finding #13!)
    const deckY = u => {
      const au = Math.abs(u);
      return au <= 0.48 ? 5.42 : 5.42 - ((au - 0.48) / 0.52) * 0.87;
    };
    for (const sx of [-BR_W * 0.5 + 0.10, BR_W * 0.5 - 0.10]) {
      for (let i = 0; i < 8; i++) {
        const u0 = -1 + 2 * (i / 8), u1 = -1 + 2 * ((i + 1) / 8);
        const z0 = u0 * BR_SPAN * 0.5, z1 = u1 * BR_SPAN * 0.5;
        const y0 = deckY(u0), y1 = deckY(u1);
        const segLen = Math.hypot(z1 - z0, y1 - y0);
        const tilt = Math.atan2(y1 - y0, z1 - z0);
        addStrut(gBr, mats.mSilverMetal, [sx, y0 + 1.18, z0], [sx, y1 + 1.18, z1], 0.055, true);
        addStrut(gBr, mats.mSilverMetal, [sx, y0 + 0.14, z0], [sx, y1 + 0.14, z1], 0.045, true);
        addBox(gBr, mats.mSilverMetal, sx, y0 + 0.62, z0, 0.09, 1.18, 0.09);
        // 1:1 square-aspect Chinese lattice (repX = segLen / 0.96 -> zero horizontal stretching!)
        const pLat = new T.Mesh(new T.PlaneGeometry(segLen - 0.12, 0.96), mats.mBridgeLattice);
        const uv = pLat.geometry.attributes.uv;
        const rep = Math.max(1, Math.round(segLen / 0.96));
        for (let vi = 0; vi < uv.count; vi++) uv.setX(vi, uv.getX(vi) * rep);
        pLat.position.set(sx, (y0 + y1) * 0.5 + 0.66, (z0 + z1) * 0.5);
        pLat.rotation.order = "YXZ";
        pLat.rotation.set(0, PI * 0.5, -tilt);
        gBr.add(pLat);
      }
      addBox(gBr, mats.mSilverMetal, sx, 4.55 + 0.62, BR_SPAN * 0.5, 0.09, 1.18, 0.09);
    }

    // Architectural Bridge Abutment Portals (stone plinths, decorative timber-framed niches & pale granite coping —
    // replaces blank white solid blocks seen at 160 deg! Finding #11!)
    for (const sz of [-1, 1]) {
      const az = sz * (BR_SPAN * 0.5 + 1.1);
      addBox(gBr, mats.mStonePlinth, 0, 0.48, az, BR_W + 0.56, 0.96, 2.45);
      addBox(gBr, mats.mWhitePlaster, 0, 2.55, az, BR_W + 0.44, 3.25, 2.35);
      addBox(gBr, mats.mGranitePale, 0, 4.26, az, BR_W + 0.66, 0.30, 2.65);
      // Recessed timber-framed Chinese lattice gallery window & grey-tile visor on outer abutment faces!
      for (const sx of [-1, 1]) {
        const fx = sx * (BR_W * 0.5 + 0.24);
        addBox(gBr, mats.mTimberDark, fx, 2.55, az, 0.12, 1.92, 1.56);
        addBox(gBr, mats.mShopInterior, fx - sx * 0.02, 2.55, az, 0.04, 1.72, 1.36);
        addBox(gBr, mats.mGlassShop, fx + sx * 0.02, 2.55, az, 0.03, 1.72, 1.36);
        addStripPlane(gBr, mats.mWinGrid, fx + sx * 0.07, 2.55, az, 1.38, 1.74, sx > 0 ? PI * 0.5 : -PI * 0.5);
      }
      // Continuing upper silver-grey gallery railing on bridge deck abutment connecting into 2F corridor!
      for (const sx of [-BR_W * 0.5 + 0.10, BR_W * 0.5 - 0.10]) {
        addBox(gBr, mats.mSilverMetal, sx, 5.15, az + sz * 0.6, 0.09, 1.15, 0.09);
        addBox(gBr, mats.mSilverMetal, sx, 5.70, az, 0.08, 0.08, 2.35);
        addStripPlane(gBr, mats.mBridgeLattice, sx, 5.15, az, 2.2, 0.96, PI * 0.5, 0, 2, 1);
      }
    }

    // Matching LOWER light silver-grey Chinese lattice street guardrails on BOTH sides of street under bridge (11.jpg! Finding #13!)
    for (const sz of [-5.8, 5.8]) {
      addBox(gBr, mats.mGranitePale, 0, 0.24, sz, 15.6, 0.48, 0.32);
      addBox(gBr, mats.mSilverMetal, 0, 1.24, sz, 15.6, 0.07, 0.08);
      for (let rx = -7.2; rx <= 7.3; rx += 1.6) {
        addBox(gBr, mats.mSilverMetal, rx, 0.86, sz, 0.08, 0.84, 0.08);
        if (rx < 6.8) {
          addStripPlane(gBr, mats.mBridgeLattice, rx + 0.8, 0.86, sz, 1.48, 0.76, 0, 0, 2, 1);
          addBox(gBr, mats.mSteelDark, rx + 0.8, 0.16, sz + (sz > 0 ? -0.16 : 0.16), 0.24, 0.14, 0.04);
        }
      }
    }
  }

  // =========================================================================
  // 4. WALKING WITH BUDDHA (與佛同行 — MULTI-TIER ORANGE-YELLOW BARREL-TILE
  //    PITCHED ROOFS, PINK CORNER TOWER WITH HEXAGONAL & SQUARE ATTIC WINDOWS,
  //    DEEP NAVY-BLUE SHOP AWNINGS & STOREFRONTS, 11,21,27.jpg! Finding #14!)
  // =========================================================================
  buildChinesePavilion(gVillageMain, polys.wwbGallery, Y_PLAZA, 5.4, 2.1, mats.mWhitePlaster, mats.mGreyTile, {
    levels: 1, shutters: true,
  });
  addPoly(gVillageMain, mats.mStonePlinth, polys.wwbRoseMain, Y_PLAZA, 0.95);
  addPoly(gVillageMain, mats.mWwbRose, polys.wwbRoseMain, Y_PLAZA + 0.95, 7.25);

  // Authentic MULTI-TIER PITCHED & HIPPED ORANGE-YELLOW GLAZED BARREL-TILE ROOFS (NO flat black roof box!)
  {
    const gWwbRoof = new T.Group();
    gWwbRoof.position.set(106.5, Y_PLAZA + 8.2, -55.8);
    gWwbRoof.rotation.y = 0.08;
    gVillageMain.add(gWwbRoof);
    // Main central hipped pitched orange-gold glazed barrel-tile hall roof (span 44m x 22m!)
    const wSpan = 44.0, dHalf = 11.4, rH = 3.8, sAng = Math.atan2(rH, dHalf), sLen = Math.hypot(dHalf, rH);
    addBox(gWwbRoof, mats.mGoldTile, 0, rH * 0.5, -dHalf * 0.5, wSpan, 0.30, sLen, 0, -sAng, 0);
    addBox(gWwbRoof, mats.mGoldTile, 0, rH * 0.5, dHalf * 0.5, wSpan, 0.30, sLen, 0, sAng, 0);
    addBox(gWwbRoof, mats.mGoldTile, 0, rH + 0.20, 0, wSpan + 0.4, 0.34, 0.42);
    // Transverse secondary wing pitched orange-gold roof on east wing (x = +12..+26)
    const w2 = 16.0, d2 = 8.4, rH2 = 2.8, a2 = Math.atan2(rH2, d2), l2 = Math.hypot(d2, rH2);
    addBox(gWwbRoof, mats.mGoldTile, 15.5, rH2 * 0.5 - 0.1, -3.5, l2, 0.28, w2, 0, 0, a2);
    addBox(gWwbRoof, mats.mGoldTile, 23.5, rH2 * 0.5 - 0.1, -3.5, l2, 0.28, w2, 0, 0, -a2);
    addBox(gWwbRoof, mats.mGoldTile, 19.5, rH2 + 0.12, -3.5, 0.36, 0.30, w2 + 0.4);
  }

  // Outward-sloping golden-orange glazed barrel-tile eaves + blue bracket frieze along WwB perimeter
  {
    const pts = polys.wwbRoseMain;
    let area2 = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      area2 += a[0] * b[1] - b[0] * a[1];
    }
    const ccw = area2 > 0 ? 1 : -1;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
      if (len < 3.0) continue;
      const nx = (ccw > 0 ? dz : -dz) / len, nz = (ccw > 0 ? -dx : dx) / len;
      const ry = Math.atan2(nx, nz);
      const mx = (a[0] + b[0]) * 0.5, mz = (a[1] + b[1]) * 0.5;
      addBox(gVillageMain, mats.mGoldTile, mx + nx * 0.55, Y_PLAZA + 8.38, mz + nz * 0.55, len + 0.65, 0.26, 2.38, ry, 0.36, 0);
      addBox(gVillageMain, mats.mBlueFrieze, mx + nx * 0.08, Y_PLAZA + 7.88, mz + nz * 0.08, len + 0.12, 0.44, 0.24, ry);
      addStripPlane(gVillageMain, mats.mGoldDrip, mx + nx * 1.66, Y_PLAZA + 7.92, mz + nz * 1.66, len + 0.4, 0.28, ry, 0, Math.max(3, Math.round(len / 1.35)), 1);
      // Lower golden-orange mid-wall eave skirt + timber fascia (21.jpg, 27.jpg!)
      addBox(gVillageMain, mats.mGoldTile, mx + nx * 0.58, Y_PLAZA + 4.35, mz + nz * 0.58, len + 0.35, 0.22, 1.48, ry, 0.38, 0);
      addBox(gVillageMain, mats.mTimberDark, mx + nx * 0.16, Y_PLAZA + 3.96, mz + nz * 0.16, len + 0.20, 0.22, 0.20, ry);
      addStripPlane(gVillageMain, mats.mGoldDrip, mx + nx * 1.24, Y_PLAZA + 4.00, mz + nz * 1.24, len + 0.25, 0.24, ry, 0, Math.max(3, Math.round(len / 1.35)), 1);
    }
  }

  // Stepped Pink Corner Tower & Unified Street Front with Pitched Orange-Yellow Tile Cap, Hexagonal & Square Windows,
  // Deep Navy-Blue Corrugated Shop Awnings & Open-Casing Glass Storefronts (21.jpg, 27.jpg! Finding #14!)
  {
    const gTur = new T.Group();
    gTur.position.set(100.8, Y_PLAZA, -44.2);
    gTur.rotation.y = -0.18;
    gVillageMain.add(gTur);
    // Unified full-height pink corner tower & street projection (100% flush backing behind windows, hex vents & blue awning!)
    addBox(gTur, mats.mStonePlinth, 0.8, 0.48, 0.0, 11.6, 0.96, 5.4);
    addBox(gTur, mats.mWwbRose, 0.8, 4.55, 0.0, 11.5, 7.20, 5.3);
    addBox(gTur, mats.mWwbRose, 0, 9.6, 0, 6.8, 3.4, 5.4);
    addBox(gTur, mats.mBlueFrieze, 0, 10.95, 0, 7.1, 0.38, 5.7);
    addBox(gTur, mats.mGoldTile, 0, 11.75, -1.55, 7.6, 0.24, 3.6, 0, -0.44, 0);
    addBox(gTur, mats.mGoldTile, 0, 11.75, 1.55, 7.6, 0.24, 3.6, 0, 0.44, 0);
    addBox(gTur, mats.mGoldTile, 0, 12.55, 0, 7.8, 0.28, 0.32);
    // Mid-wall golden-orange barrel-tile eave + scalloped gold drip-eave flush along street projection!
    addBox(gTur, mats.mGoldTile, 0.8, 4.35, 3.18, 12.0, 0.22, 1.48, 0, 0.36, 0);
    addStripPlane(gTur, mats.mGoldDrip, 0.8, 4.02, 3.84, 11.8, 0.24, 0, 0, 9, 1);
    // Upper square blue-framed attic window & street-facing hexagonal blue-framed windows flush on pink tower!
    addBox(gTur, mats.mDiscoveryBlue, 0, 9.5, 2.74, 1.05, 1.05, 0.16);
    addBox(gTur, mats.mGlassShop, 0, 9.5, 2.80, 0.82, 0.82, 0.06);
    for (const hx of [-2.0, 2.4]) {
      const hexFrame = new T.Mesh(new T.CylinderGeometry(0.66, 0.66, 0.16, 6).rotateX(PI * 0.5), mats.mDiscoveryBlue);
      hexFrame.position.set(hx, 6.3, 2.66); gTur.add(hexFrame);
      const hexPane = new T.Mesh(new T.CylinderGeometry(0.50, 0.50, 0.20, 6).rotateX(PI * 0.5), mats.mCreamWall);
      hexPane.position.set(hx, 6.3, 2.67); gTur.add(hexPane);
    }
    // Deep NAVY-BLUE corrugated shop awnings anchored flush to street wall + open-casing glass storefronts (27.jpg!)
    addBox(gTur, mats.mAwningNavy, 0.8, 3.55, 3.16, 11.4, 0.14, 1.08, 0, 0.34, 0);
    for (const wx of [-2.4, 1.0, 4.4]) {
      // Open 4-bar timber casing so dark interior + reflective glass + Chinese lattice show cleanly (NOT solid brown box!)
      addBox(gTur, mats.mTimberDark, wx, 3.18, 2.72, 2.90, 0.16, 0.20);
      addBox(gTur, mats.mGranitePale, wx, 0.94, 2.72, 2.96, 0.10, 0.24);
      for (const sx of [-1.38, 1.38]) addBox(gTur, mats.mTimberDark, wx + sx, 2.06, 2.72, 0.14, 2.24, 0.20);
      addBox(gTur, mats.mShopIntCool, wx, 2.06, 2.66, 2.62, 2.12, 0.04);
      addBox(gTur, mats.mGlassShop, wx, 2.06, 2.72, 2.62, 2.12, 0.03);
      addStripPlane(gTur, mats.mWinGrid, wx, 2.06, 2.78, 2.64, 2.14, 0);
    }
  }
  // Entrance gable facing SW down Main Street (11.jpg center — grey ribbed tile eave over golden Buddha mural!)
  addBox(gVillageMain, mats.mWwbRose, 87.6, Y_PLAZA + 3.8, -44.2, 8.6, 7.6, 2.2, -0.18);
  addBox(gVillageMain, mats.mGreyTile, 87.6, Y_PLAZA + 8.1, -43.4, 9.6, 0.30, 3.0, -0.18, 0.35, 0);
  addBox(gVillageMain, mats.mTimberDark, 87.6, Y_PLAZA + 7.55, -42.2, 9.4, 0.24, 0.24, -0.18);
  addStripPlane(gVillageMain, mats.mGreyDrip, 87.6 + 0.16, Y_PLAZA + 7.52, -41.92, 9.5, 0.26, -0.18, 0, 7, 1);
  addBox(gVillageMain, mats.mGraniteDark, 87.6 + (-1.35) * Math.sin(-0.18), Y_PLAZA + 8.62, -43.4 + (-1.35) * Math.cos(-0.18), 9.6, 0.26, 0.28, -0.18);

  // =========================================================================
  // 5. CABLE CAR DISCOVERY CENTRE (纜車探知館 — BOLD ORANGE-YELLOW BARREL-TILE
  //    DOUBLE ROOFS, WIDE BILINGUAL FASCIA, SCENIC CABLE-CAR POSTER WALL &
  //    PROPORTIONED FINIALS, 22.jpg, 23.jpg! Finding #15!)
  // =========================================================================
  {
    const gD = new T.Group();
    gD.position.set(DISC_X, Y_PLAZA, DISC_Z);
    gD.rotation.y = DISC_RY;
    gBodhi.add(gD);

    addBox(gD, mats.mGranitePale, 0, 0.24, 0, 10.8, 0.48, 10.8);
    addBox(gD, mats.mSlateWall, 0, 2.68, 0, 10.6, 4.45, 10.6);
    for (const sx of [-5.25, 5.25]) {
      for (const sz of [-5.25, 5.25]) addBox(gD, mats.mSlateWall, sx, 2.45, sz, 0.45, 4.9, 0.45);
    }
    // Ornate blue & terracotta carved Chinese bracket frieze + thick dark-timber lower eave soffit enclosure (22.jpg, 23.jpg! Finding #15!)
    addBox(gD, mats.mBlueFrieze, 0, 4.78, 0, 11.4, 0.56, 11.4);
    addBox(gD, mats.mTimberDark, 0, 4.46, 0, 11.2, 0.16, 11.2);
    // Solid thick lower eave soffit slab + deep dark-wood fascia box sealing the underside cleanly (hides raw slat/tooth edge in 23-r3!)
    addBox(gD, mats.mTimberDark, 0, 5.04, 0, 12.6, 0.24, 12.6);
    for (let k = -5; k <= 5; k++) {
      addBox(gD, mats.mTimberDark, k * 1.05, 4.92, 5.85, 0.09, 0.12, 0.95);
      addBox(gD, mats.mTimberDark, k * 1.05, 4.92, -5.85, 0.09, 0.12, 0.95);
      addBox(gD, mats.mTimberDark, 5.85, 4.92, k * 1.05, 0.95, 0.12, 0.09);
      addBox(gD, mats.mTimberDark, -5.85, 4.92, k * 1.05, 0.95, 0.12, 0.09);
    }
    // Lower sweeping concave upturned orange-yellow glazed barrel-tile roof (solid 0.28 m thickness!) + tight curved hip ridges (ZERO protruding sticks!)
    const r1 = new T.Mesh(makeConcavePyramidRoof(4.60, 9.15, 2.10, 4, PI * 0.25, 0.28), mats.mGoldTile);
    r1.position.y = 5.08;
    gD.add(r1);
    for (let k = 0; k < 4; k++) {
      const a = k * PI * 0.5 + PI * 0.25, ca = Math.cos(a), sa = Math.sin(a);
      const p0 = [ca * 9.10, 5.08 + 0.32, sa * 9.10];
      const pM = [ca * 7.20, 5.08 + 0.94, sa * 7.20];
      const p1 = [ca * 4.60, 5.08 + 2.12, sa * 4.60];
      addStrut(gD, mats.mGoldTile, p0, pM, 0.12);
      addStrut(gD, mats.mGoldTile, pM, p1, 0.12);
    }
    const lEdge = 9.15 * Math.SQRT2 * 0.985;
    for (const [x, z, r] of [[0, lEdge * 0.5 + 0.04, 0], [0, -lEdge * 0.5 - 0.04, PI], [lEdge * 0.5 + 0.04, 0, PI * 0.5], [-lEdge * 0.5 - 0.04, 0, -PI * 0.5]]) {
      addStripPlane(gD, mats.mGoldDrip, x, 5.02, z, lEdge * 0.92, 0.24, r, 0, 10, 1);
    }

    // Upper clerestory lantern chamber (salmon walls, blue bracket frieze & latticed clerestory windows)
    addBox(gD, mats.mWwbRose, 0, 7.75, 0, 6.2, 1.75, 6.2);
    addBox(gD, mats.mBlueFrieze, 0, 8.65, 0, 6.8, 0.42, 6.8);
    // Solid dark-wood upper eave soffit sealing underside of upper lantern roof cleanly!
    addBox(gD, mats.mTimberDark, 0, 8.86, 0, 6.9, 0.22, 6.9);
    for (const s of [-1, 1]) {
      addBox(gD, mats.mTimberDark, 0, 8.20, s * 3.12, 3.8, 0.10, 0.16);
      addBox(gD, mats.mTimberDark, 0, 7.30, s * 3.12, 3.8, 0.10, 0.16);
      addBox(gD, mats.mShopInterior, 0, 7.75, s * 3.10, 3.6, 0.80, 0.04);
      addBox(gD, mats.mGlassClear, 0, 7.75, s * 3.15, 3.6, 0.80, 0.04);
      addStripPlane(gD, mats.mWinGrid, 0, 7.75, s * 3.21, 3.6, 0.80, s > 0 ? 0 : PI);

      addBox(gD, mats.mTimberDark, s * 3.12, 8.20, 0, 0.16, 0.10, 3.8);
      addBox(gD, mats.mTimberDark, s * 3.12, 7.30, 0, 0.16, 0.10, 3.8);
      addBox(gD, mats.mShopInterior, s * 3.10, 7.75, 0, 0.04, 0.80, 3.6);
      addBox(gD, mats.mGlassClear, s * 3.15, 7.75, 0, 0.04, 0.80, 3.6);
      addStripPlane(gD, mats.mWinGrid, s * 3.21, 7.75, 0, 3.6, 0.80, s > 0 ? PI * 0.5 : -PI * 0.5);
    }

    // Upper compact sweeping concave orange-yellow glazed barrel-tile roof (solid 0.24 m thickness! Trimmed corners -> ZERO floating corner sticks! Finding #15!)
    const r2 = new T.Mesh(makeConcavePyramidRoof(0.95, 5.05, 2.20, 4, PI * 0.25, 0.24), mats.mGoldTile);
    r2.position.y = 8.92;
    gD.add(r2);
    for (let k = 0; k < 4; k++) {
      const a = k * PI * 0.5 + PI * 0.25, ca = Math.cos(a), sa = Math.sin(a);
      const p0 = [ca * 5.00, 8.92 + 0.30, sa * 5.00];
      const pM = [ca * 3.30, 8.92 + 0.96, sa * 3.30];
      const p1 = [ca * 0.95, 8.92 + 2.22, sa * 0.95];
      addStrut(gD, mats.mGoldTile, p0, pM, 0.11);
      addStrut(gD, mats.mGoldTile, pM, p1, 0.11);
    }
    addBox(gD, mats.mGoldTile, 0, 11.20, 0, 2.00, 0.34, 0.34);

    // Street-facing (+Z) facade: dark-framed Chinese lattice double glass doors on left + SCENIC CABLE-CAR POSTER WALL on right (23.jpg! Finding #15!)
    addBox(gD, mats.mTimberDark, -2.6, 3.22, 5.34, 3.14, 0.16, 0.22);
    for (const dx of [-4.10, -1.10]) addBox(gD, mats.mTimberDark, dx, 1.66, 5.34, 0.14, 3.14, 0.22);
    addBox(gD, mats.mShopInterior, -2.6, 1.66, 5.29, 2.86, 3.04, 0.06);
    addBox(gD, mats.mGlassClear, -2.6, 1.66, 5.35, 2.86, 3.04, 0.03);
    addStripPlane(gD, mats.mDiscLattice, -2.6, 1.66, 5.42, 2.86, 3.04, 0, 0, 2, 2);

    // Full-height multi-panel Cable-Car Photographic Poster Wall on street right bay (23.jpg!)
    addBox(gD, mats.mSteelDark, 2.1, 1.66, 5.34, 4.9, 3.14, 0.12);
    addStripPlane(gD, mats.mDiscPoster, 2.1, 1.66, 5.42, 4.72, 2.96, 0);

    // Bodhi Courtyard (-X) Chinese-lattice glass double door bay
    addBox(gD, mats.mTimberDark, -5.34, 3.60, 1.4, 0.22, 0.16, 3.24);
    for (const dz of [-0.15, 2.95]) addBox(gD, mats.mTimberDark, -5.34, 1.86, dz, 0.22, 3.45, 0.14);
    addBox(gD, mats.mShopInterior, -5.29, 1.86, 1.4, 0.06, 3.35, 2.94);
    addBox(gD, mats.mGlassClear, -5.35, 1.86, 1.4, 0.03, 3.36, 2.94);
    addStripPlane(gD, mats.mDiscLattice, -5.42, 1.86, 1.4, 2.94, 3.36, -PI * 0.5, 0, 2, 2);
  }

  // Rear Motion 360 Cinema Hall cleanly tucked BEHIND white street shophouses (ZERO black box on Main Street! Finding #15!)
  addPoly(gBodhi, mats.mStonePlinth, polys.motionRear, Y_PLAZA, 0.95);
  addPoly(gBodhi, mats.mCreamWall, polys.motionRear, Y_PLAZA + 0.95, 5.85);
  addPoly(gBodhi, mats.mGraniteDark, polys.motionRear, Y_PLAZA + 6.80, 0.24);
  for (const [a, b, outSign] of [
    [[136.89, -65.7], [156.06, -55.99], 1],
    [[156.06, -55.99], [149.2, -41.5], 1],
    [[128.33, -48.98], [136.89, -65.7], 1],
  ]) {
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
    const nx = outSign * (dz / len), nz = outSign * (-dx / len);
    const ry = Math.atan2(nx, nz);
    addBox(gBodhi, mats.mGoldTile, (a[0] + b[0]) * 0.5 + nx * 0.35, Y_PLAZA + 7.05, (a[1] + b[1]) * 0.5 + nz * 0.35, len + 0.8, 0.28, 2.15, ry, 0.34, 0);
  }

  // Carved dark-timber Bodhi Wishing Plaque Rack Pavilion beside Bodhi Tree
  {
    const gRack = new T.Group();
    gRack.position.set(111.8, Y_PLAZA, -38.8);
    gRack.rotation.y = 0.32;
    gBodhi.add(gRack);
    for (const sx of [-1.8, 1.8]) {
      addBox(gRack, mats.mGranitePale, sx, 0.22, 0, 0.44, 0.44, 0.92);
      addBox(gRack, mats.mTimberDark, sx, 1.65, 0, 0.22, 2.95, 0.22);
    }
    addBox(gRack, mats.mTimberDark, 0, 1.55, 0, 3.45, 1.35, 0.14);
    addBox(gRack, mats.mTimberDark, 0, 2.75, 0, 3.9, 0.38, 0.24);
    addBox(gRack, mats.mWwbRose, 0, 3.22, 0, 4.4, 0.20, 1.55);
    addBox(gRack, mats.mGoldTile, 0, 3.55, -0.45, 4.6, 0.16, 1.15, 0, -0.36, 0);
    addBox(gRack, mats.mGoldTile, 0, 3.55, 0.45, 4.6, 0.16, 1.15, 0, 0.36, 0);
    addBox(gRack, mats.mGoldTile, 0, 3.82, 0, 4.65, 0.18, 0.18);
  }

  // Remaining Traditional Ngong Ping Village Shophouses (1:1 OSM footprints!)
  buildChinesePavilion(gVillageMain, polys.shops11_13, Y_PLAZA, 4.8, 2.0, mats.mWhitePlaster, mats.mGreyTile, { levels: 1, shutters: true });
  buildChinesePavilion(gVillageMain, polys.shops14_15, Y_PLAZA, 4.9, 2.0, mats.mWhitePlaster, mats.mGreyTile, { levels: 1, natureCentre: true }); // Nature Centre green glass!
  buildChinesePavilion(gVillageMain, polys.shops16_17, Y_PLAZA, 5.0, 2.1, mats.mWhitePlaster, mats.mGreyTile, { levels: 1, shutters: true });
  buildChinesePavilion(gVillageMain, polys.shops18_19, Y_PLAZA, 5.0, 2.1, mats.mWhitePlaster, mats.mGreyTile, { levels: 1, shutters: true });
  buildChinesePavilion(gVillageMain, polys.shops22_24, Y_PLAZA, 5.2, 2.2, mats.mWhitePlaster, mats.mGreyTile, { levels: 1, motion360: true }); // MOTION 360 twin mustard doors!
  buildChinesePavilion(gVillageMain, polys.shops20_21, Y_PLAZA, 5.2, 2.2, mats.mWhitePlaster, mats.mGreyTile, { levels: 1, shutters: true });

  // East Main Street North Elevated Gallery Wall, Chinese Display Railings & Craft Stalls (14.jpg left! Finding #17!)
  // Positioned cleanly east of MOTION 360 twin mustard doors so both MOTION 360 entrances remain 100% unobstructed!
  {
    const gGal = new T.Group();
    gGal.position.set(175.0, Y_PLAZA, -8.2);
    gGal.rotation.y = -0.43;
    gVillageMain.add(gGal);
    addBox(gGal, mats.mGranitePale, 0, 0.42, 0, 15.6, 0.84, 0.34);
    addBox(gGal, mats.mGranite, 0, 0.86, 0, 15.8, 0.08, 0.42);
    addBox(gGal, mats.mSteelDark, 0, 1.98, 0, 15.6, 0.07, 0.08);
    for (let gx = -7.2; gx <= 7.3; gx += 1.8) {
      addBox(gGal, mats.mSteelDark, gx, 1.44, 0, 0.08, 1.12, 0.08);
      if (gx < 6.8) {
        addStripPlane(gGal, mats.mBridgeLattice, gx + 0.9, 1.44, 0, 1.68, 0.96, 0, 0, 2, 1);
      }
    }
    for (const sx of [-3.6, 3.6]) {
      addBox(gGal, mats.mTimberDark, sx, 2.45, -1.15, 4.2, 0.14, 1.80, 0, 0.24, 0);
      addBox(gGal, mats.mUmbrellaBurg, sx, 2.54, -1.15, 4.3, 0.08, 1.88, 0, 0.24, 0);
      for (const px of [-1.95, 1.95]) addBox(gGal, mats.mTimberDark, sx + px, 1.35, -0.42, 0.10, 2.2, 0.10);
    }
  }

  // =========================================================================
  // 6. NGONG PING VILLAGE EAST FOUR-PILLAR GRANITE ARCHWAY (昂坪市集牌坊, 13.jpg! Finding #18!)
  //    Monolithic LIGHT CREAM-GREY fine-speckled granite piers & drum bolsters (mGranitePale),
  //    slimmer warm-brown central fascia, NO heavy dark side-bay beams (brackets carry tile cap directly!),
  //    flanking white garden wall & curved white brackets!
  // =========================================================================
  {
    const gA = new T.Group();
    gA.position.set(ARCH_X, Y_PLAZA, ARCH_Z);
    gA.rotation.y = ARCH_RY;
    gArchway.add(gA);

    const pierXs = [-5.85, -3.05, 3.05, 5.85];
    const pierHs = [4.65, 6.25, 6.25, 4.65];
    for (let i = 0; i < 4; i++) {
      const px = pierXs[i], ph = pierHs[i];
      addBox(gA, mats.mGranitePale, px, ph * 0.5, 0, 0.58, ph, 0.58);
      addBox(gA, mats.mGranite, px, 0.14, 0, 0.72, 0.28, 0.72);
      addBox(gA, mats.mGranitePale, px, ph + 0.12, 0, 0.72, 0.22, 0.72);
      addBox(gA, mats.mGranite, px, ph + 0.26, 0, 0.52, 0.09, 0.52);
    }

    // Slimmer warm-brown central lintel frieze (0.68m tall matching 13.jpg! Finding #18!)
    addBox(gA, mats.mArchLintel, 0, 5.76, 0, 5.65, 0.68, 0.36);
    // Graceful curved white corner brackets (雀替) directly beneath slim central lintel
    for (const sx of [-1, 1]) {
      const b = new T.Mesh(corbelGeo, mats.mWhitePlaster);
      b.position.set(sx * 2.78, 5.42, 0);
      b.scale.set(1.20, 1.05, 1.65);
      b.rotation.y = sx > 0 ? PI : 0;
      gA.add(b);
    }
    // Central ribbed grey barrel-tile cap roof + scalloped drip-eave trim + gooseneck spotlights
    addBox(gA, mats.mGreyTile, 0, 6.28, -0.34, 6.75, 0.20, 0.88, 0, -0.34, 0);
    addBox(gA, mats.mGreyTile, 0, 6.28, 0.34, 6.75, 0.20, 0.88, 0, 0.34, 0);
    addBox(gA, mats.mGraniteDark, 0, 6.46, 0, 6.70, 0.26, 0.24);
    for (const sz of [-1, 1]) {
      addStripPlane(gA, mats.mGreyDrip, 0, 6.10, sz * 0.72, 6.65, 0.24, sz > 0 ? 0 : PI, 0, 6, 1);
      for (const lx of [-1.45, 1.45]) {
        addStrut(gA, mats.mSteelDark, [lx, 6.20, sz * 0.22], [lx, 6.08, sz * 0.52], 0.02);
      }
    }

    // Side bays: REMOVED heavy thick brown beam (13.jpg! Finding #18!) — slim fascia + curved white brackets directly carry ribbed grey tile cap!
    for (const sx of [-1, 1]) {
      const bx = sx * 4.45;
      addBox(gA, mats.mArchLintel, bx, 4.46, 0, 2.55, 0.20, 0.30);
      for (const side of [-1, 1]) {
        const sb = new T.Mesh(corbelGeo, mats.mWhitePlaster);
        sb.position.set(bx + side * 1.12, 4.36, 0);
        sb.scale.set(0.80, 0.78, 1.40);
        sb.rotation.y = side > 0 ? PI : 0;
        gA.add(sb);
      }
      addBox(gA, mats.mGreyTile, bx, 4.66, -0.28, 3.25, 0.18, 0.76, 0, -0.34, 0);
      addBox(gA, mats.mGreyTile, bx, 4.66, 0.28, 3.25, 0.18, 0.76, 0, 0.34, 0);
      addBox(gA, mats.mGraniteDark, bx, 4.80, 0, 3.20, 0.20, 0.20);
      for (const sz of [-1, 1]) {
        addStripPlane(gA, mats.mGreyDrip, bx, 4.50, sz * 0.62, 3.15, 0.22, sz > 0 ? 0 : PI, 0, 3, 1);
      }
    }

    // Flanking white plastered tile-capped garden wall on left of archway (13.jpg far left!)
    addBox(gA, mats.mWhitePlaster, -7.8, 1.25, 0.35, 3.6, 2.5, 0.30, 0.25);
    addBox(gA, mats.mStonePlinth, -7.8, 0.25, 0.35, 3.65, 0.50, 0.36, 0.25);
    addBox(gA, mats.mGreyTile, -7.8, 2.58, 0.35, 3.85, 0.22, 0.68, 0.25);
  }
};
