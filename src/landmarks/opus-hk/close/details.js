// Close-up architectural details for Opus Hong Kong (傲璇, 53 Stubbs Road):
// - Real 3D recessed residential interiors, partition fins & glowing curved ceiling cove strips behind curved curtain walls
// - Brushed stainless-steel balustrade shoe channels, slim T-mullions, spider glass clamps & handrail standoffs
// - Brushed stainless-steel reed-column collar bands (every 1.60m), dark gaskets & 4-point spider bolt bosses
// - Sculpted 3D projecting slanted Gehry brushed-aluminum window hoods on grey-beige stone towers & SW quarry wing
// - Hollow-coping luminous reflective blue-teal tiled infinity pools, natural muted lawns & 3D rooftop sky-terrace planters
// - Split-normal vertical ashlar driveway retaining wall + flush granite coping, recessed lit SSE porte-cochere lobby
// - Seamless 53 Stubbs Road entrance connection: driveway ramp -> Stubbs Road asphalt carriageway, granite sidewalk,
//   curbs, railings & sloped vegetated hillside banks fading organically into the dark basemap (ZERO floating slab/cut edges!)
// - Dense 360° Mid-Levels subtropical forest enveloping the tower base (11 HK_PROPS.tree banyans + 50+ HK_PROPS.garden trees)
// Loaded ONLY in mapExterior and viewer (never in distant "map").
window.buildOpusHkDetails = function(T, ctx) {
  const {
    detail, hk, tower, reeds, podium, roof, terrain, landscaping, nightGroup,
    GARDEN_Y, FLOOR_H, N_STOREYS, ROOF_Y, levelY, deg,
    PETALS, STONE_SHAFTS, DRIVEWAY_PTS, STUBBS_ROAD_PTS, EAST_POOL_POLY, WEST_POOL_POLY,
    HILLSIDE_BANYANS,
    petalArcPt, petalProwQuad, petalBalconyPerimeter, reedColumnPt, stoneShaftBox, makePolyShape, addPolyDeck, addBox,
    mats,
  } = ctx;

  const {
    facadeGlassMat, railGlassMat, alumMat, ivoryConcreteMat, teakRailMat,
    quarryStoneMat, slateRoofMat, poolWaterMat, hillMat,
    stainlessMat, hoodAlumMat, bronzeMat, darkMetalMat, teakDeckMat, interiorRoomMat, interiorCoveMat,
    stoneWinGlassMat, lobbyGlassMat, poolSlateMat, poolCopingMat, drivewayMat, curbMat,
    lawnMat, louverMat, soffitLampMat, interiorMat, hillFadeMat, makeFadedRoadMat,
  } = mats;

  const P = window.HK_PROPS;

  function buildRibbonGeo(pts, y0, y1) {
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
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function buildStripBeam(pts, yMid, width, height) {
    const n = pts.length;
    if (n < 2) return null;
    const pos = [], norm = [], uv = [], idx = [];
    const hw = width * 0.5, hh = height * 0.5;
    let acc = 0;
    const rings = [];
    for (let i = 0; i < n; i++) {
      const [x, z] = pts[i];
      if (i > 0) acc += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][1]);
      let nx, nz, miter = 1;
      if (i === 0) {
        const tx = pts[1][0] - x, tz = pts[1][1] - z, tl = Math.hypot(tx, tz) || 1;
        nx = -tz / tl; nz = tx / tl;
      } else if (i === n - 1) {
        const tx = x - pts[i - 1][0], tz = z - pts[i - 1][1], tl = Math.hypot(tx, tz) || 1;
        nx = -tz / tl; nz = tx / tl;
      } else {
        const t0x = x - pts[i - 1][0], t0z = z - pts[i - 1][1], l0 = Math.hypot(t0x, t0z) || 1;
        const t1x = pts[i + 1][0] - x, t1z = pts[i + 1][1] - z, l1 = Math.hypot(t1x, t1z) || 1;
        const n0x = -t0z / l0, n0z = t0x / l0;
        const n1x = -t1z / l1, n1z = t1x / l1;
        const bx = n0x + n1x, bz = n0z + n1z, bl = Math.hypot(bx, bz);
        if (bl < 1e-5) { nx = n0x; nz = n0z; }
        else {
          nx = bx / bl; nz = bz / bl;
          miter = Math.min(1.85, 1 / Math.max(0.50, nx * n0x + nz * n0z));
        }
      }
      const mw = hw * miter;
      rings.push([
        [x - nx * mw, yMid - hh, z - nz * mw],
        [x + nx * mw, yMid - hh, z + nz * mw],
        [x + nx * mw, yMid + hh, z + nz * mw],
        [x - nx * mw, yMid + hh, z - nz * mw],
      ]);
      for (let k = 0; k < 4; k++) {
        pos.push(...rings[i][k]);
        norm.push(0, 1, 0);
        uv.push(acc, k * 0.25);
      }
    }
    for (let i = 0; i < n - 1; i++) {
      const a = 4 * i, b = 4 * (i + 1);
      for (let k = 0; k < 4; k++) {
        const nk = (k + 1) % 4;
        idx.push(a + k, a + nk, b + nk, a + k, b + nk, b + k);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(norm, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function mergeGeos(geos) {
    const pos = [], norm = [], uv = [], idx = [];
    let vOff = 0;
    for (const g of geos) {
      if (!g) continue;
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

  function pushBoxGeo(list, x, y, z, w, h, d, rotY = 0) {
    const g = new T.BoxGeometry(w, h, d);
    if (rotY) g.rotateY(rotY);
    g.translate(x, y, z);
    list.push(g);
  }

  function pushHexGeo(list, v, m4) {
    const faces = [
      [0, 3, 2, 1],
      [4, 5, 6, 7],
      [0, 1, 5, 4],
      [1, 2, 6, 5],
      [2, 3, 7, 6],
      [3, 0, 4, 7],
    ];
    const pos = [], uv = [];
    for (const [a, b, c, d] of faces) {
      const pa = v[a], pb = v[b], pc = v[c], pd = v[d];
      pos.push(...pa, ...pb, ...pc, ...pa, ...pc, ...pd);
      uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    if (m4) g.applyMatrix4(m4);
    g.computeVertexNormals();
    list.push(g);
  }

  function pushSolidCollarRing(list, center, tang, rIn, rOut, halfH, nSides = 8) {
    const t = tang.clone().normalize();
    const ref = Math.abs(t.x) < 0.85 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0);
    const u = new T.Vector3().crossVectors(t, ref).normalize();
    const v = new T.Vector3().crossVectors(t, u).normalize();
    const pos = [], uv = [];
    const ringPt = (rad, hOff, j) => {
      const ang = (2 * Math.PI * j) / nSides;
      return center.clone()
        .addScaledVector(t, hOff)
        .addScaledVector(u, Math.cos(ang) * rad)
        .addScaledVector(v, Math.sin(ang) * rad);
    };
    const pushQuad = (a, b, c, d) => {
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, a.x, a.y, a.z, c.x, c.y, c.z, d.x, d.y, d.z);
      uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
    };
    for (let j = 0; j < nSides; j++) {
      const nj = (j + 1) % nSides;
      const ob0 = ringPt(rOut, -halfH, j), ob1 = ringPt(rOut, -halfH, nj);
      const ot0 = ringPt(rOut,  halfH, j), ot1 = ringPt(rOut,  halfH, nj);
      const ib0 = ringPt(rIn,  -halfH, j), ib1 = ringPt(rIn,  -halfH, nj);
      const it0 = ringPt(rIn,   halfH, j), it1 = ringPt(rIn,   halfH, nj);
      pushQuad(ob0, ob1, ot1, ot0);
      pushQuad(ot0, ot1, it1, it0);
      pushQuad(ib0, ib1, ob1, ob0);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    list.push(g);
  }

  // =========================================================================
  // 1. REAL 3D RECESSED INTERIORS, CURVED CEILING COVES, CURVED GLASS CURTAIN
  //    WALLS, FRAMELESS BALUSTRADE HARDWARE, MUTED TEAK DECKING & SOFFIT LIGHTS
  //    (Aligned to thickened 0.84m continuous curved balcony slabs!)
  // =========================================================================
  const interiorRoomGeos = [];
  const interiorCoveGeos = [];
  const glassWallGeos = [];
  const balcGlassGeos = [];
  const mullionGeos = [];
  const stainlessGeos = [];
  const teakFloorGeos = [];
  const soffitLampGeos = [];

  function pushBalustradeClamp(x, z, ySlab, yTop, angY) {
    // True Gehry frameless glass balustrade hardware: stainless point patch fittings + top teak rail standoff
    for (const cy of [ySlab + 0.25, yTop - 0.20]) {
      pushBoxGeo(stainlessGeos, x, cy, z, 0.080, 0.080, 0.068, angY);
    }
    pushBoxGeo(stainlessGeos, x, yTop - 0.015, z, 0.026, 0.085, 0.026, angY);
  }

  for (const p of PETALS) {
    const nU = 14;
    for (let k = p.startK; k < N_STOREYS; k++) {
      const ySlab = levelY(k);
      const yBot = ySlab + 0.02;
      // Curtain wall rises cleanly up to the thickened 0.84m curved balcony slab soffit!
      const yTop = levelY(k + 1) - 0.84;
      const wallPts = [], backPts = [], balcPts = [], soffitPts = [], covePts = [];
      for (let i = 0; i <= nU; i++) {
        const u = i / nU;
        wallPts.push(petalArcPt(p, u, k + 0.5, -p.balcPad));
        backPts.push(petalArcPt(p, u, k + 0.5, -(p.balcPad + 2.25)));
        balcPts.push(petalArcPt(p, u, k, -0.05));
        soffitPts.push(petalArcPt(p, u, k + 1, -p.balcPad * 0.44));
        covePts.push(petalArcPt(p, u, k + 0.5, -(p.balcPad + 0.50)));
      }
      interiorRoomGeos.push(buildRibbonGeo(backPts, yBot, yTop));
      const ceilPoly = [];
      for (let i = 0; i <= nU; i++) ceilPoly.push(wallPts[i]);
      for (let i = nU; i >= 0; i--) ceilPoly.push(backPts[i]);
      const cGeo = new T.ShapeGeometry(makePolyShape(ceilPoly));
      cGeo.rotateX(-Math.PI / 2);
      cGeo.translate(0, yTop - 0.02, 0);
      interiorRoomGeos.push(cGeo);
      for (const fi of [4, 10]) {
        const finPts = [
          petalArcPt(p, fi / nU, k + 0.5, -(p.balcPad + 0.14)),
          petalArcPt(p, fi / nU, k + 0.5, -(p.balcPad + 2.25)),
        ];
        interiorRoomGeos.push(buildRibbonGeo(finPts, yBot, yTop));
      }
      interiorCoveGeos.push(buildStripBeam(covePts.slice(1, -1), yTop - 0.13, 0.28, 0.085));

      glassWallGeos.push(buildRibbonGeo(wallPts, yBot, yTop));

      // Single clean non-self-intersecting outer balcony perimeter (curved arcs joined flush to boat-deck prow!)
      // Eliminates ALL overlapping glass balustrade panels and crossing shoe channels!
      const perim = petalBalconyPerimeter(p, k, -0.05, 0.08);
      for (const seg of perim.segs) {
        balcGlassGeos.push(buildRibbonGeo(seg, ySlab + 0.07, ySlab + 1.05));
      }

      mullionGeos.push(buildStripBeam(wallPts, yBot + 0.04, 0.11, 0.08));
      mullionGeos.push(buildStripBeam(wallPts, yTop - 0.04, 0.11, 0.08));
      stainlessGeos.push(buildStripBeam(perim.pts, ySlab + 0.046, 0.092, 0.078));

      for (let i = 0; i <= nU; i += 2) {
        const [mx, mz] = wallPts[i];
        const pPrev = wallPts[Math.max(0, i - 1)], pNext = wallPts[Math.min(nU, i + 1)];
        const angY = -Math.atan2(pNext[1] - pPrev[1], pNext[0] - pPrev[0]);
        pushBoxGeo(mullionGeos, mx, (yBot + yTop) * 0.5, mz, 0.062, yTop - yBot, 0.11, angY);
      }

      if (perim.prow) {
        const [arc1, , , , arc2] = perim.segs;
        const { pL, olI, orI, pR, q } = perim.prow;
        const clampOn = (arr, idx) => {
          const [bx, bz] = arr[idx];
          const p0 = arr[Math.max(0, idx - 1)], p1 = arr[Math.min(arr.length - 1, idx + 1)];
          pushBalustradeClamp(bx, bz, ySlab, ySlab + 1.06, -Math.atan2(p1[1] - p0[1], p1[0] - p0[0]));
        };
        clampOn(arc1, 0);
        if (arc1.length > 2) clampOn(arc1, arc1.length >> 1);
        clampOn(arc1, arc1.length - 1);
        const midFront = [(olI[0] + orI[0]) * 0.5, (olI[1] + orI[1]) * 0.5];
        const angFront = -Math.atan2(orI[1] - olI[1], orI[0] - olI[0]);
        for (const [px, pz] of [olI, midFront, orI]) {
          pushBalustradeClamp(px, pz, ySlab, ySlab + 1.06, angFront);
        }
        clampOn(arc2, 0);
        if (arc2.length > 2) clampOn(arc2, arc2.length >> 1);
        clampOn(arc2, arc2.length - 1);
        const qcx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) * 0.25;
        const qcz = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) * 0.25;
        const blg = new T.CylinderGeometry(0.095, 0.095, 0.028, 6);
        blg.translate(qcx, ySlab - 0.705, qcz);
        soffitLampGeos.push(blg);
      } else {
        for (const idx of [0, 5, 9, 14]) {
          const [bx, bz] = balcPts[idx];
          const pPrev = balcPts[Math.max(0, idx - 1)], pNext = balcPts[Math.min(nU, idx + 1)];
          const angY = -Math.atan2(pNext[1] - pPrev[1], pNext[0] - pPrev[0]);
          pushBalustradeClamp(bx, bz, ySlab, ySlab + 1.06, angY);
        }
      }

      const ySoffit = levelY(k + 1) - 0.842;
      for (const idx of [2, 5, 9, 12]) {
        const [lx, lz] = soffitPts[idx];
        const lg = new T.CylinderGeometry(0.085, 0.085, 0.026, 6);
        lg.translate(lx, ySoffit, lz);
        soffitLampGeos.push(lg);
      }

      // Single clean non-overlapping teak deck polygon raised 4.0cm above concrete slab (ZERO coplanar flicker!)
      const deckOuter = petalBalconyPerimeter(p, k, -0.15, 0.14).pts;
      const deckStrip = [...deckOuter];
      for (let i = nU; i >= 0; i--) deckStrip.push(petalArcPt(p, i / nU, k, -(p.balcPad + 0.05)));
      const dGeo = new T.ShapeGeometry(makePolyShape(deckStrip));
      dGeo.rotateX(-Math.PI / 2);
      dGeo.translate(0, ySlab + 0.04, 0);
      teakFloorGeos.push(dGeo);
    }

    const roofArc = [];
    for (let i = 0; i <= nU; i++) roofArc.push(petalArcPt(p, i / nU, N_STOREYS, -0.05));
    balcGlassGeos.push(buildRibbonGeo(roofArc, ROOF_Y + 0.07, ROOF_Y + 1.05));
    stainlessGeos.push(buildStripBeam(roofArc, ROOF_Y + 0.046, 0.092, 0.078));
    for (const idx of [0, 5, 9, 14]) {
      const [bx, bz] = roofArc[idx];
      const pPrev = roofArc[Math.max(0, idx - 1)], pNext = roofArc[Math.min(nU, idx + 1)];
      const angY = -Math.atan2(pNext[1] - pPrev[1], pNext[0] - pPrev[0]);
      pushBalustradeClamp(bx, bz, ROOF_Y, ROOF_Y + 1.06, angY);
    }

    const roofPoly = [];
    for (let i = 0; i <= nU; i++) roofPoly.push(petalArcPt(p, i / nU, N_STOREYS, -p.balcPad));
    for (const pt of p.innerRoot) roofPoly.push(pt);
    addPolyDeck(tower, roofPoly, ROOF_Y - 0.84, ROOF_Y + 0.01, ivoryConcreteMat);
    addPolyDeck(roof, roofPoly, ROOF_Y + 0.01, ROOF_Y + 0.09, slateRoofMat);

    if (p.startK > 0) {
      const coreFill = [];
      for (let i = 0; i <= 10; i++) coreFill.push(petalArcPt(p, i / 10, p.startK, -(p.balcPad + 0.45)));
      for (const pt of p.innerRoot) coreFill.push(pt);
      addPolyDeck(tower, coreFill, levelY(p.startK) - 0.84, levelY(p.startK) - 0.05, ivoryConcreteMat);
    }
  }

  // =========================================================================
  // 2. BRUSHED STAINLESS REED COLLAR BANDS (EVERY 1.60m) & SPIDER LUGS
  //    (Dark 1.60m glass joint gaskets rendered crisply by reedGlassMat hSeam!)
  // =========================================================================
  const spiderGeos = [];
  for (const p of PETALS) {
    for (const r of p.reeds) {
      const p0 = reedColumnPt(p, r, 0), p1 = reedColumnPt(p, r, 1);
      const y0 = p0[1], y1 = p1[1];
      for (let k = p.startK; k <= N_STOREYS; k++) {
        for (const subOff of [-0.42, 1.18]) {
          const yk = levelY(k) + subOff;
          if (yk < y0 + 0.25 || yk > y1 - 0.22) continue;
          const t = (yk - y0) / (y1 - y0);
          const pm = new T.Vector3(...reedColumnPt(p, r, t));
          const pp = new T.Vector3(...reedColumnPt(p, r, Math.min(1, t + 0.015)));
          const pn = new T.Vector3(...reedColumnPt(p, r, Math.max(0, t - 0.015)));
          const tang = pp.sub(pn).normalize();
          const rad = new T.Vector3(pm.x - p.cx, 0, pm.z - p.cz);
          rad.addScaledVector(tang, -rad.dot(tang)).normalize();
          const side = new T.Vector3().crossVectors(tang, rad).normalize();
          pushSolidCollarRing(spiderGeos, pm, tang, 0.356, 0.402, 0.034, 6);
          for (const [dr, ds] of [[0.72, 0.70], [0.72, -0.70]]) {
            const dir = rad.clone().multiplyScalar(dr).addScaledVector(side, ds).normalize();
            const bPos = pm.clone().addScaledVector(dir, 0.406);
            const bolt = new T.BoxGeometry(0.076, 0.044, 0.076);
            const qBolt = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), dir);
            bolt.applyQuaternion(qBolt);
            bolt.translate(bPos.x, bPos.y, bPos.z);
            spiderGeos.push(bolt);
          }
        }
      }
    }
  }
  const mSpiderClamps = new T.Mesh(mergeGeos(spiderGeos), stainlessMat);
  mSpiderClamps.name = "opus_reed_spider_clamps";
  reeds.add(mSpiderClamps);

  // Recessed storey-by-storey dark shadow cleft bays tucked deep inside the grey-beige stone clefts
  const cleftRecesses = [
    [-7.6, 3.0, 1.3, 0.6, deg(-32)],
    [-0.2, 3.8, 1.5, 0.6, deg(-4)],
    [ 8.4, 2.8, 1.3, 0.6, deg(28)],
  ];
  for (const [cx, cz, w, d, ry] of cleftRecesses) {
    for (let k = 0; k < N_STOREYS; k++) {
      const wy = levelY(k) + FLOOR_H * 0.46;
      addBox(tower, cx, wy, cz, w, 2.05, d, stoneWinGlassMat, ry);
      addBox(tower, cx, levelY(k) + FLOOR_H - 0.38, cz, w + 0.14, 0.68, d + 0.12, quarryStoneMat, ry);
    }
  }

  const mInteriorRooms = new T.Mesh(mergeGeos(interiorRoomGeos), interiorRoomMat);
  mInteriorRooms.name = "opus_interior_rooms";
  tower.add(mInteriorRooms);

  const mInteriorCoves = new T.Mesh(mergeGeos(interiorCoveGeos), interiorCoveMat);
  mInteriorCoves.name = "opus_interior_coves";
  tower.add(mInteriorCoves);

  const mGlassWalls = new T.Mesh(mergeGeos(glassWallGeos), facadeGlassMat);
  mGlassWalls.name = "opus_curved_glass_walls";
  mGlassWalls.renderOrder = 1;
  tower.add(mGlassWalls);

  const mMullions = new T.Mesh(mergeGeos(mullionGeos), alumMat);
  mMullions.name = "opus_curtain_mullions";
  tower.add(mMullions);

  const mBalcHardware = new T.Mesh(mergeGeos(stainlessGeos), stainlessMat);
  mBalcHardware.name = "opus_balcony_stainless";
  tower.add(mBalcHardware);

  const mBalcGlass = new T.Mesh(mergeGeos(balcGlassGeos), railGlassMat);
  mBalcGlass.name = "opus_balcony_glass_rails";
  mBalcGlass.renderOrder = 2;
  tower.add(mBalcGlass);

  const mTeakDecks = new T.Mesh(mergeGeos(teakFloorGeos), teakDeckMat);
  mTeakDecks.name = "opus_teak_balcony_decks";
  tower.add(mTeakDecks);

  const mSoffitLamps = new T.Mesh(mergeGeos(soffitLampGeos), soffitLampMat);
  mSoffitLamps.name = "opus_soffit_downlights";
  tower.add(mSoffitLamps);

  // =========================================================================
  // 3. 3D PROJECTING SLANTED GEHRY BRUSHED-SILVER ALUMINUM WINDOW HOODS
  //    ON ALL GREY-BEIGE STONE TOWERS & 3-BOX SW QUARRY WING
  // =========================================================================
  const winFrameGeos = [];
  const winRevealGeos = [];
  const winGlassGeos = [];

  function pushGehryWindowHood(wx, wy, wz, rotY, winW = 1.54, winH = 1.72, skewDir = 1) {
    const m4 = new T.Matrix4()
      .makeTranslation(wx, wy, wz)
      .multiply(new T.Matrix4().makeRotationY(rotY));
    const hw = winW * 0.5;
    const hh = winH * 0.5;
    const zL = skewDir > 0 ? 0.78 : 0.38;
    const zR = skewDir > 0 ? 0.38 : 0.78;
    const flareL = skewDir > 0 ? 0.22 : 0.08;
    const flareR = skewDir > 0 ? 0.08 : 0.22;
    const tFin = 0.095;
    const zBack = -0.06;

    pushHexGeo(winFrameGeos, [
      [-hw - tFin,         -hh - tFin, zBack], [-hw,          -hh - tFin, zBack],
      [-hw - flareL,       -hh - tFin, zL   ], [-hw - flareL - tFin, -hh - tFin, zL],
      [-hw - tFin,          hh + tFin, zBack], [-hw,           hh + tFin, zBack],
      [-hw - flareL,        hh + tFin, zL   ], [-hw - flareL - tFin,  hh + tFin, zL],
    ], m4);
    pushHexGeo(winFrameGeos, [
      [hw,          -hh - tFin, zBack], [hw + tFin,          -hh - tFin, zBack],
      [hw + flareR + tFin, -hh - tFin, zR], [hw + flareR,    -hh - tFin, zR],
      [hw,           hh + tFin, zBack], [hw + tFin,           hh + tFin, zBack],
      [hw + flareR + tFin,  hh + tFin, zR], [hw + flareR,     hh + tFin, zR],
    ], m4);
    pushHexGeo(winFrameGeos, [
      [-hw - tFin,         hh,        zBack], [hw + tFin,          hh,        zBack],
      [hw + flareR + tFin, hh,        zR   ], [-hw - flareL - tFin, hh,       zL],
      [-hw - tFin,         hh + tFin, zBack], [hw + tFin,          hh + tFin, zBack],
      [hw + flareR + tFin, hh + tFin, zR   ], [-hw - flareL - tFin, hh + tFin, zL],
    ], m4);
    pushHexGeo(winFrameGeos, [
      [-hw - tFin,         -hh - tFin, zBack], [hw + tFin,          -hh - tFin, zBack],
      [hw + flareR + tFin, -hh - tFin - 0.03, zR], [-hw - flareL - tFin, -hh - tFin - 0.03, zL],
      [-hw - tFin,         -hh,        zBack], [hw + tFin,          -hh,        zBack],
      [hw + flareR + tFin, -hh - 0.03, zR   ], [-hw - flareL - tFin, -hh - 0.03, zL],
    ], m4);

    const zSash = 0.16;
    for (const [lx, ly, lz, bw, bh, bd] of [
      [0,            0,          zSash, 0.075, winH,        0.10],
      [-hw + 0.045,  0,          zSash, 0.065, winH,        0.10],
      [ hw - 0.045,  0,          zSash, 0.065, winH,        0.10],
      [0,            hh - 0.045, zSash, winW,  0.065,       0.10],
      [0,           -hh + 0.045, zSash, winW,  0.065,       0.10],
    ]) {
      const g = new T.BoxGeometry(bw, bh, bd);
      g.translate(lx, ly, lz);
      g.applyMatrix4(m4);
      winFrameGeos.push(g);
    }
    const rev = new T.BoxGeometry(winW - 0.02, winH - 0.02, 0.14);
    rev.translate(0, 0, 0.04);
    rev.applyMatrix4(m4);
    winRevealGeos.push(rev);
    // Outward-facing single window plane cleanly 3.5cm ahead of reveal backing for HK_PROPS.rooms parallax interiors!
    const gg = new T.PlaneGeometry(winW - 0.06, winH - 0.06);
    gg.translate(0, 0, 0.145);
    gg.applyMatrix4(m4);
    winGlassGeos.push(gg);
  }

  for (let si = 0; si < STONE_SHAFTS.length; si++) {
    const s = STONE_SHAFTS[si];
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
        const skew = ((k + si + face) % 2 === 0) ? 1 : -1;
        pushGehryWindowHood(wx, wy, wz, -ang + fRot, 1.54, 1.72, skew);
      }
    }
    const [cx, cz, w, d, ang] = stoneShaftBox(s, N_STOREYS);
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const lz = -d * 0.485;
    addBox(roof, cx - lz * sa, s.topY - 1.12, cz + lz * ca, 1.75, 1.35, 0.14, louverMat, -ang);
  }

  const swWinSpecs = [
    [25.2,  6.8,  3.32, deg(16),  1.62, 1.74,  1],
    [28.65, 6.8,  1.05, deg(106), 1.58, 1.74, -1],
    [28.2, 10.6, -2.42, deg(14),  1.58, 1.74, -1],
    [31.68,10.6, -7.02, deg(104), 1.58, 1.74,  1],
    [31.68, 7.2, -7.02, deg(104), 1.58, 1.74, -1],
    [24.6, 10.5, -1.82, deg(19),  1.52, 1.68,  1],
    [22.6,  8.2, -4.12, deg(22),  1.54, 1.68, -1],
    [27.6,  7.2,-10.12, deg(194), 1.62, 1.74,  1],
    [27.6, 10.6,-10.12, deg(194), 1.62, 1.74, -1],
  ];
  for (const [wx, wy, wz, ry, ww, wh, skew] of swWinSpecs) {
    pushGehryWindowHood(wx, wy, wz, ry, ww, wh, skew);
  }

  const swTerracePts = [[22.45, 3.72], [29.15, 1.78], [28.10, -1.85]];
  const swRail = new T.Mesh(buildRibbonGeo(swTerracePts, 9.52, 10.48), railGlassMat);
  swRail.renderOrder = 2;
  podium.add(swRail);
  const swRailMetal = [buildStripBeam(swTerracePts, 9.50, 0.085, 0.072)];
  for (let i = 0; i < swTerracePts.length - 1; i++) {
    const [x0, z0] = swTerracePts[i], [x1, z1] = swTerracePts[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ang = -Math.atan2(z1 - z0, x1 - x0);
    addBox(podium, (x0 + x1) * 0.5, 10.52, (z0 + z1) * 0.5, len, 0.075, 0.095, teakRailMat, ang);
    for (const f of [0, 0.35, 0.70, 1]) {
      pushBoxGeo(swRailMetal, x0 + (x1 - x0) * f, 10.00, z0 + (z1 - z0) * f, 0.036, 1.02, 0.044, ang);
    }
  }
  podium.add(new T.Mesh(mergeGeos(swRailMetal), stainlessMat));

  const mWinFrames = new T.Mesh(mergeGeos(winFrameGeos), hoodAlumMat);
  mWinFrames.name = "opus_stone_window_frames";
  tower.add(mWinFrames);
  const mWinReveals = new T.Mesh(mergeGeos(winRevealGeos), darkMetalMat);
  mWinReveals.name = "opus_stone_window_reveals";
  tower.add(mWinReveals);
  const mWinGlass = new T.Mesh(mergeGeos(winGlassGeos), stoneWinGlassMat);
  mWinGlass.name = "opus_stone_tower_windows";
  tower.add(mWinGlass);

  // =========================================================================
  // 4. ROOFTOP SKY TERRACE DECK, SCULPTED PLANTER TROUGHS & PENTHOUSE DETAILS
  // =========================================================================
  const skyDeckPoly = [[-7.6, -5.0], [7.2, -4.8], [7.4, 2.4], [2.0, 3.8], [-3.0, 3.8], [-7.6, 2.0]];
  addPolyDeck(tower, skyDeckPoly, ROOF_Y - 0.84, ROOF_Y + 0.01, ivoryConcreteMat);
  addPolyDeck(roof, skyDeckPoly, ROOF_Y + 0.01, ROOF_Y + 0.12, teakDeckMat);
  // Rooftop mechanical louvers seated cleanly atop stone parapet crowns (ZERO coplanar overlap with stone_towers!)
  addBox(roof, -6.4, 46.57, -2.2, 4.2, 0.64, 3.0, louverMat, -deg(21));
  addBox(roof,  3.5, 46.95, -1.7, 3.8, 0.60, 3.0, louverMat, -deg(18));
  addBox(roof, -1.4, 44.30, -0.6, 4.2, 0.56, 2.8, alumMat, -deg(19));
  const roofPlanters = [
    [-5.0,  9.2, 3.4, 1.1, deg(12)],
    [ 6.4,  8.0, 3.4, 1.1, deg(-10)],
    [-14.2, 1.5, 1.1, 3.2, deg(8)],
    [ 15.8, 1.8, 1.1, 3.2, deg(-12)],
    [ 0.8, -8.2, 3.0, 1.0, deg(2)],
    [-2.0,  2.6, 3.2, 1.0, deg(4)],
  ];
  for (const [rx, rz, rw, rd, ry] of roofPlanters) {
    addBox(roof, rx, ROOF_Y + 0.36, rz, rw, 0.54, rd, poolCopingMat, ry);
  }

  // =========================================================================
  // 5. LUMINOUS REFLECTIVE BLUE-TEAL INFINITY SWIMMING POOLS & NATURAL LAWNS
  // =========================================================================
  const poolMetalGeos = [];
  for (const poly of [EAST_POOL_POLY, WEST_POOL_POLY]) {
    const pcx = poly.reduce((s, q) => s + q[0], 0) / poly.length;
    const pcz = poly.reduce((s, q) => s + q[1], 0) / poly.length;
    const outerCoping = poly.map(([x, z]) => {
      const vx = x - pcx, vz = z - pcz, vl = Math.hypot(vx, vz) || 1;
      return [x + (vx / vl) * 0.72, z + (vz / vl) * 0.72];
    });
    for (let i = 0; i < poly.length; i++) {
      const ni = (i + 1) % poly.length;
      addPolyDeck(podium, [poly[i], outerCoping[i], outerCoping[ni], poly[ni]], GARDEN_Y + 0.44, GARDEN_Y + 0.58, poolCopingMat);
    }
    addPolyDeck(podium, poly, GARDEN_Y - 0.05, GARDEN_Y + 0.24, poolSlateMat);
    const waterMesh = addPolyDeck(podium, poly, GARDEN_Y + 0.24, GARDEN_Y + 0.50, poolWaterMat);
    waterMesh.renderOrder = 2;

    const rim = poly.slice(0, 3);
    const pRail = new T.Mesh(buildRibbonGeo(rim, GARDEN_Y + 0.58, GARDEN_Y + 1.44), railGlassMat);
    pRail.renderOrder = 2;
    podium.add(pRail);
    poolMetalGeos.push(buildStripBeam(rim, GARDEN_Y + 0.60, 0.088, 0.068));
    for (let i = 0; i < rim.length - 1; i++) {
      const [x0, z0] = rim[i], [x1, z1] = rim[i + 1];
      const ang = -Math.atan2(z1 - z0, x1 - x0);
      for (const f of [0, 0.5, 1]) {
        pushBoxGeo(poolMetalGeos, x0 + (x1 - x0) * f, GARDEN_Y + 1.01, z0 + (z1 - z0) * f, 0.042, 0.90, 0.048, ang);
      }
    }
  }
  podium.add(new T.Mesh(mergeGeos(poolMetalGeos), stainlessMat));

  const westLawn = [[11.0, 9.2], [17.4, 9.8], [17.8, 16.2], [11.4, 16.4]];
  const eastLawn = [[-10.2, 11.4], [-5.2, 13.4], [-6.8, 17.4], [-13.6, 17.6]];
  const swGardenLawn = [[14.5, -13.2], [23.5, -13.5], [20.5, -10.0], [14.0, -10.5]];
  for (const poly of [westLawn, eastLawn, swGardenLawn]) {
    addPolyDeck(podium, poly, GARDEN_Y - 0.08, GARDEN_Y + 0.08, lawnMat);
  }
  for (const [x, z, w, d, ry] of [
    [-2.5, 15.6, 6.2, 1.3, deg(3)],
    [ 9.2, 15.2, 5.0, 1.3, deg(-4)],
    [-19.2, 7.6, 1.4, 5.4, deg(14)],
    [ 29.5, 8.2, 1.4, 5.0, deg(-16)],
  ]) {
    addBox(podium, x, GARDEN_Y + 0.30, z, w, 0.72, d, poolCopingMat, ry);
  }

  addBox(podium, 17.5, 6.2, -2.5, 4.0, 3.8, 4.9, interiorRoomMat, -deg(12));
  const consGlass = addBox(podium, 17.5, 6.2, -2.5, 4.2, 4.0, 5.2, lobbyGlassMat, -deg(12));
  consGlass.renderOrder = 2;
  addBox(podium, 17.5, 8.3, -2.5, 4.5, 0.28, 5.5, ivoryConcreteMat, -deg(12));
  addBox(podium, 3.8, 6.8, 2.3, 5.4, 5.0, 0.4, interiorMat, deg(8));
  const porchGlass = addBox(podium, 3.8, 6.8, 3.25, 5.6, 5.2, 0.16, lobbyGlassMat, deg(8));
  porchGlass.renderOrder = 2;
  for (const px of [-2.6, -0.8, 0.8, 2.6]) {
    addBox(podium, 3.8 + px * Math.cos(deg(8)), 6.8, 3.25 - px * Math.sin(deg(8)), 0.09, 5.2, 0.14, bronzeMat, deg(8));
  }
  addBox(podium, 5.4, 4.26, 8.4, 5.6, 0.14, 3.6, quarryStoneMat, deg(4));

  // =========================================================================
  // 6. RECESSED GLAZED SSE PORTE-COCHERE LOBBY, SPLIT-NORMAL ASHLAR DRIVEWAY
  //    RETAINING WALL & SEAMLESS 53 STUBBS ROAD ENTRANCE CONNECTION
  //    (Driveway ramp -> dropped curb crossover -> pedestrian sidewalk -> Stubbs Road carriageway!)
  // =========================================================================
  const courtPoly = [
    [-22.0, -14.2], [-14.5, -13.8], [10.5, -13.8], [18.5, -15.5],
    [13.0, -21.0], [-2.0, -22.2], [-17.0, -20.5], [-24.5, -17.2],
  ];
  addPolyDeck(terrain, courtPoly, -0.40, 3.36, drivewayMat);

  // Recessed 3D illuminated SSE Porte-Cochere main residential lobby foyer
  addBox(podium, 0.4, 5.55, -9.1, 8.2, 4.4, 0.30, interiorMat);
  addBox(podium, -3.55, 5.55, -10.35, 0.35, 4.4, 2.6, quarryStoneMat);
  addBox(podium,  4.35, 5.55, -10.35, 0.35, 4.4, 2.6, quarryStoneMat);
  addBox(podium, 0.4, 3.45, -10.35, 8.2, 0.20, 2.6, quarryStoneMat);
  addBox(podium, 0.4, 7.42, -10.35, 7.6, 0.12, 2.3, interiorCoveMat);
  addBox(podium, 0.4, 4.05, -9.85, 2.8, 1.02, 0.65, bronzeMat);
  const lobbyDoorGlass = addBox(podium, 0.4, 5.45, -11.65, 8.1, 4.2, 0.12, lobbyGlassMat);
  lobbyDoorGlass.renderOrder = 2;
  for (const dx of [-3.9, -2.4, -0.9, 0.9, 2.4, 3.9]) {
    addBox(podium, 0.4 + dx, 5.45, -11.74, 0.10, 4.3, 0.16, bronzeMat);
  }
  addBox(podium, 0.4, 6.55, -11.76, 8.0, 0.14, 0.18, bronzeMat);
  addBox(podium, 0.4, 4.82, -11.82, 0.05, 1.35, 0.08, stainlessMat);
  addBox(podium, 0.4 - 0.18, 4.82, -11.82, 0.04, 1.25, 0.08, stainlessMat);
  addBox(podium, 0.4 + 0.18, 4.82, -11.82, 0.04, 1.25, 0.08, stainlessMat);
  addBox(podium, 0.4, 7.58, -12.8, 9.2, 0.08, 3.4, bronzeMat);
  for (const lx of [-3.2, -1.4, 0.4, 2.2, 4.0]) {
    const lg = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 0.035, 8), soffitLampMat);
    lg.position.set(lx, 7.52, -13.05);
    podium.add(lg);
  }
  for (let s = 0; s < 3; s++) {
    addBox(podium, 0.4, 3.42 + s * 0.16, -13.6 + s * 0.45, 7.6, 0.18, 0.52, curbMat);
  }

  addBox(podium, -23.6, 2.95, -4.2, 1.4, 3.0, 5.4, darkMetalMat, -deg(14));
  addBox(podium, -24.1, 4.55, -4.2, 0.9, 0.24, 5.8, alumMat, -deg(14));
  addBox(podium, -23.9, 4.30, -4.2, 0.25, 0.30, 5.5, bronzeMat, -deg(14));

  // SPLIT-NORMAL driveway builder (pure horizontal n.y=0 on retaining wall sides; grounded cleanly to Stubbs Rd!)
  function buildSplitDrivewayRibbon(pts, halfW, yTopOff, yBotOff, fixedBaseY = null) {
    const pos = [], uv = [];
    const n = pts.length;
    const Ltop = [], Rtop = [], Lbot = [], Rbot = [], dists = [];
    let dist = 0;
    for (let i = 0; i < n; i++) {
      const [x, z, y] = pts[i];
      if (i > 0) dist += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][1]);
      dists.push(dist);
      const [x0, z0] = pts[Math.max(0, i - 1)];
      const [x1, z1] = pts[Math.min(n - 1, i + 1)];
      const tx = x1 - x0, tz = z1 - z0, tl = Math.hypot(tx, tz) || 1;
      const nx = -tz / tl, nz = tx / tl;
      // Gently flare driveway bellmouth & taper flush down to Stubbs Rd asphalt (y=0.056) at i=0 — ZERO floating wedge!
      const flare = fixedBaseY === null ? (i === 0 ? 1.55 : (i === 1 ? 0.65 : (i === 2 ? 0.18 : 0))) : 0;
      const hw = halfW + flare;
      const mouthScale = fixedBaseY === null ? (i === 0 ? 0.08 : (i === 1 ? 0.42 : (i === 2 ? 0.78 : 1.0))) : 1.0;
      const yt = y + yTopOff * mouthScale;
      const yb = fixedBaseY !== null ? Math.min(yt - 0.04, fixedBaseY) : (y + yBotOff);
      Ltop.push([x - nx * hw, yt, z - nz * hw]);
      Rtop.push([x + nx * hw, yt, z + nz * hw]);
      Lbot.push([x - nx * hw, yb, z - nz * hw]);
      Rbot.push([x + nx * hw, yb, z + nz * hw]);
    }
    const pushQuad = (a, b, c, d, u0, u1, v0, v1) => {
      pos.push(...a, ...b, ...c, ...a, ...c, ...d);
      uv.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
    };
    for (let i = 0; i < n - 1; i++) {
      const d0 = dists[i] * 0.5, d1 = dists[i + 1] * 0.5;
      pushQuad(Ltop[i], Rtop[i], Rtop[i + 1], Ltop[i + 1], 0, halfW, d0, d1);
      pushQuad(Lbot[i], Ltop[i], Ltop[i + 1], Lbot[i + 1], d0, d1, 0, 1);
      pushQuad(Rtop[i], Rbot[i], Rbot[i + 1], Rtop[i + 1], d0, d1, 0, 1);
    }
    pushQuad(Lbot[0], Rbot[0], Rtop[0], Ltop[0], 0, 1, 0, 1);
    pushQuad(Rbot[n - 1], Lbot[n - 1], Ltop[n - 1], Rtop[n - 1], 0, 1, 0, 1);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  }
  // Non-overlapping side granite curb strips flanking the driveway ([-outerHW..-innerHW] and [+innerHW..+outerHW])
  // Eliminates 100% of drivewayMat | curbMat coplanar Z-fighting!
  function buildSplitDrivewayCurbs(pts, innerHW, outerHW, yTopOff, yBotOff) {
    const pos = [], uv = [];
    const n = pts.length;
    const dists = [];
    let dist = 0;
    const sides = [[-outerHW, -innerHW], [innerHW, outerHW]];
    const pushQuad = (a, b, c, d, u0, u1, v0, v1) => {
      pos.push(...a, ...b, ...c, ...a, ...c, ...d);
      uv.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
    };
    for (let i = 0; i < n; i++) {
      if (i > 0) dist += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      dists.push(dist);
    }
    for (const [loBase, hiBase] of sides) {
      const Ltop = [], Rtop = [], Lbot = [], Rbot = [];
      for (let i = 0; i < n; i++) {
        const [x, z, y] = pts[i];
        const [x0, z0] = pts[Math.max(0, i - 1)];
        const [x1, z1] = pts[Math.min(n - 1, i + 1)];
        const tx = x1 - x0, tz = z1 - z0, tl = Math.hypot(tx, tz) || 1;
        const nx = -tz / tl, nz = tx / tl;
        const flare = i === 0 ? 1.05 : (i === 1 ? 0.25 : 0);
        const sgn = loBase < 0 ? -1 : 1;
        const lo = loBase + sgn * flare;
        const hi = hiBase + sgn * flare;
        const mouthScale = i === 0 ? 0.12 : (i === 1 ? 0.65 : 1.0);
        const yt = y + yTopOff * mouthScale;
        const yb = y + yBotOff;
        Ltop.push([x + nx * lo, yt, z + nz * lo]);
        Rtop.push([x + nx * hi, yt, z + nz * hi]);
        Lbot.push([x + nx * lo, yb, z + nz * lo]);
        Rbot.push([x + nx * hi, yb, z + nz * hi]);
      }
      for (let i = 0; i < n - 1; i++) {
        const d0 = dists[i] * 0.5, d1 = dists[i + 1] * 0.5;
        pushQuad(Ltop[i], Rtop[i], Rtop[i + 1], Ltop[i + 1], 0, 0.32, d0, d1);
        pushQuad(Lbot[i], Ltop[i], Ltop[i + 1], Lbot[i + 1], d0, d1, 0, 1);
        pushQuad(Rtop[i], Rbot[i], Rbot[i + 1], Rtop[i + 1], d0, d1, 0, 1);
      }
      pushQuad(Lbot[0], Rbot[0], Rtop[0], Ltop[0], 0, 1, 0, 1);
      pushQuad(Rbot[n - 1], Lbot[n - 1], Ltop[n - 1], Rtop[n - 1], 0, 1, 0, 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  }
  // Inner elevated driveway retaining wall (starts cleanly behind gate, NOT hanging out over Stubbs Road!)
  const innerDrivePts = DRIVEWAY_PTS.slice(4);
  terrain.add(new T.Mesh(buildSplitDrivewayRibbon(innerDrivePts, 3.22, -0.02, 0, -0.30), quarryStoneMat));
  // Flamed-granite driveway surface starting flush at the back edge of the Stubbs Rd granite crossover (DRIVEWAY_PTS[1]!)
  const driveSurfPts = DRIVEWAY_PTS.slice(1);
  terrain.add(new T.Mesh(buildSplitDrivewayRibbon(driveSurfPts, 2.98, 0.14, -0.04, null), drivewayMat));
  // Non-overlapping flush left & right granite curb strips framing the driveway up to the SSE arrival court
  terrain.add(new T.Mesh(buildSplitDrivewayCurbs(DRIVEWAY_PTS.slice(1, -4), 2.99, 3.30, 0.16, -0.04), curbMat));

  // Helper to build a smooth, flat ground-hugging ribbon along any 2D polyline with metric arc-length UVs (u=metres, v=0..1)
  // For Stubbs Road walking N -> S, normal (tz/tl, -tx/tl) points INWARD toward Opus (-X, -Z)!
  // So negative offsets (-4.2) are outer downhill side, positive offsets (+3.65..+5.90) are the OPUS-SIDE sidewalk!
  function buildFlatRibbon(pts2D, offLow, offHigh, yElev) {
    const dense = [];
    for (let i = 0; i < pts2D.length - 1; i++) {
      const [ax, az] = pts2D[i], [bx, bz] = pts2D[i + 1];
      const steps = Math.max(2, Math.ceil(Math.hypot(bx - ax, bz - az) / 2.6));
      for (let s = 0; s < steps; s++) {
        const t = s / steps;
        dense.push([ax + (bx - ax) * t, az + (bz - az) * t]);
      }
    }
    dense.push(pts2D[pts2D.length - 1]);
    const pos = [], uv = [], idx = [];
    let acc = 0;
    for (let i = 0; i < dense.length; i++) {
      const [x, z] = dense[i];
      if (i > 0) acc += Math.hypot(x - dense[i - 1][0], z - dense[i - 1][1]);
      const p0 = dense[Math.max(0, i - 1)], p1 = dense[Math.min(dense.length - 1, i + 1)];
      const tx = p1[0] - p0[0], tz = p1[1] - p0[1], tl = Math.hypot(tx, tz) || 1;
      const nx = tz / tl, nz = -tx / tl; // points INWARD toward Opus!
      pos.push(
        x + nx * offLow,  yElev, z + nz * offLow,
        x + nx * offHigh, yElev, z + nz * offHigh
      );
      uv.push(acc, 0, acc, 1);
    }
    for (let i = 0; i < dense.length - 1; i++) {
      const a = 2 * i, b = 2 * i + 1, c = 2 * i + 2, d = 2 * i + 3;
      idx.push(a, c, d, a, d, b); // upward +Y normal!
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return { geo: g, length: acc };
  }

  // SEAMLESS STUBBS ROAD CARRIAGEWAY, OPUS-SIDE PEDESTRIAN SIDEWALK, DROPPED-KERB CROSSOVER & ROADSIDE FURNITURE!
  // Named "studio_only_road_extension" so match.mjs bounds stay tightly centered on Opus Hong Kong while
  // rendering seamlessly in viewer, view-entrance.png, map-top.png, map-close.png & eye-street!
  const rd = P.roadside({ hk, group: terrain, seed: "opus-hk" });
  const stubbsCarriage = buildFlatRibbon(STUBBS_ROAD_PTS, -4.4, 3.65, 0.045);
  const stubbsAsphMat = makeFadedRoadMat(
    rd.asphalt({ along: "z", tone: 0.96, lane: 3.6 }),
    "stubbs-asph", stubbsCarriage.length, { fadeStart: 11.5, fadeEnd: 11.5, fadeSide: "low" }
  );
  const mStubbsRoad = new T.Mesh(stubbsCarriage.geo, stubbsAsphMat);
  mStubbsRoad.name = "studio_only_road_extension";
  mStubbsRoad.renderOrder = -1;
  terrain.add(mStubbsRoad);

  // Crisp faded Hong Kong white road markings along Stubbs Road (Opus-side gutter line with entrance gap + dashed centerline)
  const whitePaintBase = new T.MeshStandardMaterial({ color: 0xe6e4dc, roughness: 0.86, metalness: 0 });
  const stubbsEdgeLineMat = makeFadedRoadMat(
    whitePaintBase, "stubbs-edge", stubbsCarriage.length,
    { fadeStart: 12.0, fadeEnd: 12.0, gapStart: 21.0, gapEnd: 32.5 }
  );
  const mEdgeLine = new T.Mesh(buildFlatRibbon(STUBBS_ROAD_PTS, 3.42, 3.57, 0.055).geo, stubbsEdgeLineMat);
  mEdgeLine.name = "studio_only_road_extension";
  mEdgeLine.renderOrder = 0;
  terrain.add(mEdgeLine);

  const stubbsDashMat = makeFadedRoadMat(
    whitePaintBase, "stubbs-dash", stubbsCarriage.length,
    { fadeStart: 12.0, fadeEnd: 12.0, dashPeriod: 5.4 }
  );
  const mCenterLine = new T.Mesh(buildFlatRibbon(STUBBS_ROAD_PTS, -0.08, 0.08, 0.055).geo, stubbsDashMat);
  mCenterLine.name = "studio_only_road_extension";
  mCenterLine.renderOrder = 0;
  terrain.add(mCenterLine);

  // OPUS-SIDE PEDESTRIAN SIDEWALK (行人路, +3.65..+5.90m toward Opus) split cleanly around the 53 Stubbs Rd entrance mouth!
  const STUBBS_WALK_N = [[57.8, 6.0], [61.6, -6.5], [63.9, -12.9], [65.0, -14.8]];
  const STUBBS_WALK_MID = [[64.8, -14.5], [67.1, -18.7], [70.6, -23.1]];
  const STUBBS_WALK_S = [[70.4, -22.9], [71.3, -24.0], [77.3, -30.1], [84.2, -35.2]];

  const walkN = buildFlatRibbon(STUBBS_WALK_N, 3.65, 5.95, 0.14);
  const mWalkN = new T.Mesh(walkN.geo, makeFadedRoadMat(drivewayMat, "walk-n", walkN.length, { fadeStart: 11.5, fadeEnd: 0 }));
  mWalkN.name = "studio_only_road_extension";
  mWalkN.renderOrder = -1;
  terrain.add(mWalkN);
  const curbN = buildFlatRibbon(STUBBS_WALK_N, 3.62, 3.92, 0.155);
  const mCurbN = new T.Mesh(curbN.geo, makeFadedRoadMat(curbMat, "curb-n", curbN.length, { fadeStart: 11.5, fadeEnd: 0 }));
  mCurbN.name = "studio_only_road_extension";
  mCurbN.renderOrder = 0;
  terrain.add(mCurbN);

  const walkS = buildFlatRibbon(STUBBS_WALK_S, 3.65, 5.95, 0.14);
  const mWalkS = new T.Mesh(walkS.geo, makeFadedRoadMat(drivewayMat, "walk-s", walkS.length, { fadeStart: 0, fadeEnd: 11.5 }));
  mWalkS.name = "studio_only_road_extension";
  mWalkS.renderOrder = -1;
  terrain.add(mWalkS);
  const curbS = buildFlatRibbon(STUBBS_WALK_S, 3.62, 3.92, 0.155);
  const mCurbS = new T.Mesh(curbS.geo, makeFadedRoadMat(curbMat, "curb-s", curbS.length, { fadeStart: 0, fadeEnd: 11.5 }));
  mCurbS.name = "studio_only_road_extension";
  mCurbS.renderOrder = 0;
  terrain.add(mCurbS);

  // Flush dropped-kerb granite crossover right across the 53 Stubbs Rd entrance mouth (y=0.056 -> 100% flush with road!)
  const walkMid = buildFlatRibbon(STUBBS_WALK_MID, 3.55, 6.20, 0.056);
  const mWalkMid = new T.Mesh(walkMid.geo, curbMat);
  mWalkMid.name = "studio_only_road_extension";
  terrain.add(mWalkMid);

  // Stubbs Road 53 Security Gate & Guard Pavilion
  const gateGroup = new T.Group();
  gateGroup.position.set(47.0, 0.34, -21.3);
  gateGroup.rotation.y = deg(132);
  for (const gx of [-2.72, -0.06, 0.06, 2.72]) {
    addBox(gateGroup, gx, 1.18, 0, 0.11, 2.32, 0.11, bronzeMat);
  }
  for (let gx = -2.52; gx <= 2.53; gx += 0.24) {
    if (Math.abs(gx) < 0.12) continue;
    addBox(gateGroup, gx, 1.18, 0, 0.045, 2.18, 0.055, bronzeMat);
  }
  addBox(gateGroup, 0, 2.28, 0, 5.56, 0.11, 0.11, bronzeMat);
  addBox(gateGroup, 0, 1.24, 0, 5.56, 0.075, 0.09, bronzeMat);
  addBox(gateGroup, 0, 0.16, 0, 5.56, 0.12, 0.11, bronzeMat);
  addBox(gateGroup, -1.39, 0.44, 0, 2.54, 0.46, 0.04, darkMetalMat);
  addBox(gateGroup,  1.39, 0.44, 0, 2.54, 0.46, 0.04, darkMetalMat);
  addBox(gateGroup, -3.15, 0.62, 1.35, 0.22, 1.24, 0.22, bronzeMat);
  addBox(gateGroup, -3.15, 0.96, 1.47, 0.14, 0.22, 0.03, stainlessMat);
  podium.add(gateGroup);

  addBox(podium, 43.4, 3.09, -25.2, 5.72, 0.10, 1.48, bronzeMat, -deg(48));
  addBox(podium, 50.6, 2.89, -17.4, 4.52, 0.10, 1.48, bronzeMat, -deg(48));
  const trimGrp = new T.Group();
  trimGrp.position.set(43.4 + 0.743 * 0.69, 1.85, -25.2 - 0.669 * 0.69);
  trimGrp.rotation.y = deg(132);
  addBox(trimGrp, 0,  0.42, 0, 4.6, 0.038, 0.04, bronzeMat);
  addBox(trimGrp, 0, -0.42, 0, 4.6, 0.038, 0.04, bronzeMat);
  podium.add(trimGrp);

  const guardGrp = new T.Group();
  guardGrp.position.set(41.2, 0.30, -20.8);
  guardGrp.rotation.y = -deg(48);
  addBox(guardGrp, 0, 3.16, 0, 4.30, 0.20, 3.85, bronzeMat);
  addBox(guardGrp, 0, 2.98, 0, 4.10, 0.08, 3.65, darkMetalMat);
  addBox(guardGrp, 1.82, 1.92, -0.25, 0.14, 1.38, 2.35, stoneWinGlassMat);
  addBox(guardGrp, 0.25, 1.92, -1.62, 2.45, 1.38, 0.14, stoneWinGlassMat);
  for (const [fx, fz, fw, fd] of [
    [1.86, -1.42, 0.10, 0.10], [1.86, 0.92, 0.10, 0.10], [1.86, -0.25, 0.08, 0.08],
    [-0.96, -1.66, 0.10, 0.10], [0.45, -1.66, 0.08, 0.08],
  ]) {
    addBox(guardGrp, fx, 1.92, fz, fw, 1.46, fd, bronzeMat);
  }
  addBox(guardGrp, 1.86, 2.64, -0.25, 0.16, 0.08, 2.46, bronzeMat);
  addBox(guardGrp, 1.86, 1.20, -0.25, 0.16, 0.08, 2.46, bronzeMat);
  addBox(guardGrp, 0.25, 2.64, -1.66, 2.54, 0.08, 0.16, bronzeMat);
  addBox(guardGrp, 0.25, 1.20, -1.66, 2.54, 0.08, 0.16, bronzeMat);
  podium.add(guardGrp);

  // Roadside furniture strictly on the Opus-side Stubbs Road sidewalk (+4.0..+4.6m) & driveway crossover!
  rd.grate(50.2, -23.4, { y: 0.36, turn: deg(42) });
  rd.grate(49.2, -24.2, { y: 0.36, turn: deg(42) });
  rd.grate(63.4, -21.2, { y: 0.07, turn: deg(-36) });
  rd.cover(54.2, -26.8, { y: 0.24, size: 0.65, turn: deg(20) });
  rd.cover(59.4, -15.6, { y: 0.16, size: 0.65, turn: deg(35) });
  // HK galvanized tubular pedestrian railings right along the Opus-side Stubbs Road kerb (clear of driveway mouth!)
  rd.rail([[56.9, -5.2], [58.5, -10.0], [60.2, -14.6]], { y: 0.15, height: 1.04 });
  rd.rail([[68.2, -26.7], [70.4, -28.9], [72.4, -30.9]], { y: 0.15, height: 1.04 });
  rd.lamp(58.8, -11.4, deg(-26), { y: 0.14, height: 8.2, reach: 1.5 });
  rd.lamp(71.2, -29.8, deg(-44), { y: 0.14, height: 8.2, reach: 1.5 });
  rd.finish("opus_roadside");

  // =========================================================================
  // 7. TWO-LAYER ZERO-SIDEWALL HILLSIDE TERRAIN:
  //    (A) 100% OPAQUE inner earth core + Mount Cameron berm (ZERO sky-blue gaps under trees,
  //        ZERO see-through roots, ZERO backface sorting artifacts!)
  //    (B) Smooth outward-feathered annular skirt dissolving seamlessly into dark basemap!
  //    PLUS DENSE 360° MID-LEVELS FOREST ENVELOPING THE TOWER BASE (matches 07.jpg!)
  // =========================================================================
  const coreRingPts = [];
  const skirtOuterPts = [];
  const nRim = 44;
  for (let i = 0; i < nRim; i++) {
    const a = (2 * Math.PI * i) / nRim;
    const ca = Math.cos(a), sa = Math.sin(a);
    // Gentle superellipse keeps opaque earth solidly beneath ALL corner trees (incl. 15° ENE & 285° WNW!)
    const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.86);
    const sz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.86);
    let rx = 48.2, rz = 36.0;
    const swPull = Math.max(0, ca * 0.84 - sa * 0.54);
    rx += 11.5 * Math.pow(swPull, 2.5);
    rz += 4.0 * Math.pow(swPull, 2.0);
    const xCore = 6.5 + rx * sx;
    const zCore = -2.0 + rz * sz;
    coreRingPts.push([xCore, zCore]);
    // Outer feathered skirt fans smoothly outward by 6.5..8.5m (tucking cleanly under Stubbs Rd on SW side!)
    const padX = (xCore > 52 && zCore > -36 && zCore < 6) ? 3.2 : 8.0;
    const padZ = zCore > 28 ? 6.0 : 8.0;
    skirtOuterPts.push([xCore + padX * ca, zCore + padZ * sa]);
  }
  const innerMidPts = coreRingPts.map(([x, z]) => [6.5 + (x - 6.5) * 0.65, -2.0 + (z + 2.0) * 0.65]);

  // 7.1 — 100% OPAQUE inner hillside core (y = 0.04 at rim -> 0.16 under podium, upward +Y normals!)
  function buildOpaqueCoreSheet(rimPts, midPts, yRim, yIn) {
    const n = rimPts.length;
    const pos = [], idx = [];
    pos.push(6.5, yIn, -2.0);
    for (let i = 0; i < n; i++) pos.push(midPts[i][0], yIn, midPts[i][1]);
    for (let i = 0; i < n; i++) pos.push(rimPts[i][0], yRim, rimPts[i][1]);
    for (let i = 0; i < n; i++) {
      const ni = (i + 1) % n;
      const a = 1 + i, b = 1 + ni;
      const c = 1 + n + i, d = 1 + n + ni;
      idx.push(0, b, a);
      idx.push(a, b, d, a, d, c);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }
  const mHillCore = new T.Mesh(buildOpaqueCoreSheet(coreRingPts, innerMidPts, 0.04, 0.16), hillMat);
  mHillCore.name = "opus_hillside_core";
  terrain.add(mHillCore);

  // 7.2 — Smooth outward-feathered annular skirt (uv.x = 0 at opaque core rim -> 1 at outer alpha=0 edge!)
  function buildFeatherSkirtRing(innerPts, outerPts, yIn, yOut) {
    const n = innerPts.length;
    const pos = [], uv = [], idx = [];
    for (let i = 0; i < n; i++) {
      pos.push(innerPts[i][0], yIn, innerPts[i][1]);
      uv.push(0, i / n);
    }
    for (let i = 0; i < n; i++) {
      pos.push(outerPts[i][0], yOut, outerPts[i][1]);
      uv.push(1, i / n);
    }
    for (let i = 0; i < n; i++) {
      const ni = (i + 1) % n;
      const a = i, b = ni, c = n + i, d = n + ni;
      idx.push(a, b, d, a, d, c);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }
  const mHillSkirt = new T.Mesh(buildFeatherSkirtRing(coreRingPts, skirtOuterPts, 0.04, 0.0), hillFadeMat);
  mHillSkirt.name = "studio_only_hill_skirt";
  mHillSkirt.renderOrder = -2;
  terrain.add(mHillSkirt);

  // 7.3 — Grounded opaque earthen embankments seamlessly tying both sides of the 53 Stubbs Rd entrance driveway
  //       to the back of the Stubbs Road pedestrian sidewalk (y = 0.14 -> 0.28, ZERO floating gap!)
  const northBankPoly = [[48.0, -16.5], [56.0, -8.5], [59.8, -17.7], [58.0, -21.2], [50.0, -20.2]];
  const southBankPoly = [[44.5, -24.5], [56.5, -26.8], [66.8, -27.5], [71.5, -32.8], [54.0, -35.0], [41.5, -31.0]];
  for (const bp of [northBankPoly, southBankPoly]) {
    const bGeo = new T.ShapeGeometry(makePolyShape(bp));
    bGeo.rotateX(-Math.PI / 2);
    bGeo.translate(0, 0.135, 0);
    terrain.add(new T.Mesh(bGeo, hillMat));
  }

  // Natural contoured Mount Cameron hillside berm behind SSE arrival court (100% OPAQUE with upward +Y normals!)
  function addSlopedBerm(group, outerPts, innerPts, yOuter, yInner, mat) {
    const n = outerPts.length;
    const pos = [], idx = [];
    for (let i = 0; i < n; i++) {
      pos.push(outerPts[i][0], yOuter, outerPts[i][1], innerPts[i][0], yInner, innerPts[i][1]);
    }
    for (let i = 0; i < n; i++) {
      const a = 2 * i, b = 2 * ((i + 1) % n);
      // Upward/outward +Y normal winding across all 10 perimeter slope segments!
      idx.push(a, b, b + 1, a, b + 1, a + 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    group.add(new T.Mesh(g, mat));
    const capGeo = new T.ShapeGeometry(makePolyShape(innerPts));
    capGeo.rotateX(-Math.PI / 2);
    capGeo.translate(0, yInner, 0);
    group.add(new T.Mesh(capGeo, mat));
  }
  const sseBermOuter = [
    [-33.0, -17.0], [-23.0, -21.5], [14.0, -22.5], [32.5, -18.5],
    [42.2, -26.5], [35.5, -35.8], [18.0, -36.4], [-5.0, -35.8],
    [-23.0, -32.6], [-31.5, -24.5],
  ];
  const sseBermInner = [
    [-27.5, -21.5], [-21.5, -23.0], [13.5, -24.0], [29.5, -20.5],
    [35.2, -26.5], [30.2, -29.8], [17.0, -30.2], [-4.8, -29.8],
    [-19.5, -27.4], [-26.0, -22.4],
  ];
  addSlopedBerm(terrain, sseBermOuter, sseBermInner, 0.06, 2.22, hillMat);

  // 7A. 5 Iconic Hero Mid-Levels Banyan Canopy Trees (HK_PROPS.tree) + 6 Giant Broadleaf Canopy Trees at the matching
  //     perimeter banyan slots (keeps 100% identical 360° enveloping silhouette across map & close comfortably < 600k tris!)
  const g = P.garden({ group: landscaping, seed: "opus-hk" });
  const closeHeroSeeds = new Set([5301, 5302, 5303, 5307, 5310]);
  for (const tr of HILLSIDE_BANYANS) {
    if (closeHeroSeeds.has(tr.seed)) {
      const b = P.tree({
        species: "banyan", height: tr.height, spread: tr.spread,
        form: tr.form, aerialRoots: tr.aerialRoots, seed: tr.seed,
      }, detail);
      b.position.set(tr.x, tr.y, tr.z);
      landscaping.add(b);
    } else {
      g.broadleaf(tr.x, Math.max(0.04, tr.y), tr.z, tr.height * 1.02, {
        kind: "big", spread: tr.spread * 0.92, stems: 1, seed: tr.seed,
      });
    }
  }

  // 7B. Granite-Curbed Verge Tree Pits along inner NNW (330°) and West (285°) driveway edges
  const vergeTreePits = [
    [-16.0, 26.2, 2.4, 1.5, 0],
    [ -9.8, 26.3, 2.4, 1.5, 0],
    [  7.2, 26.3, 2.4, 1.5, 0],
    [ 15.8, 26.3, 2.4, 1.5, 0],
    [ 24.6, 26.3, 2.4, 1.5, 0],
    [ 33.2, 26.2, 2.4, 1.5, 0],
    [ 44.5, 13.8, 1.5, 2.4, 0],
    [ 44.5,  5.2, 1.5, 2.4, 0],
    [ 44.4, -3.2, 1.5, 2.4, 0],
  ];
  for (const [px, pz, pw, pd, ry] of vergeTreePits) {
    // 4-sided hollow granite curb surround enclosing recessed soil bed (ZERO hillMat | curbMat overlap!)
    const t = 0.14;
    addBox(terrain, px, 0.22, pz - (pd + t) * 0.5, pw + t * 2, 0.30, t, curbMat, ry);
    addBox(terrain, px, 0.22, pz + (pd + t) * 0.5, pw + t * 2, 0.30, t, curbMat, ry);
    addBox(terrain, px - (pw + t) * 0.5, 0.22, pz, t, 0.30, pd, curbMat, ry);
    addBox(terrain, px + (pw + t) * 0.5, 0.22, pz, t, 0.30, pd, curbMat, ry);
    addBox(terrain, px, 0.19, pz, pw - 0.02, 0.22, pd - 0.02, hillMat, ry);
  }

  // 7C. DENSE 360° Mid-Levels Subtropical Forest enveloping the entire tower base (matches 07.jpg!)
  // Multi-row lush overlapping canopy trees — ALL strictly clear of driveway, Stubbs Road, and spatial check #5!
  const hillsideTrees = [
    // Inner NNW Harbour verge row (inside granite tree pits; keeping center z=26.3 clear of 330° near camera)
    [-16.0, 0.24, 26.2,  8.6, "olive",   6.4, 1, 101],
    [ -9.8, 0.24, 26.3,  9.2, "big",     6.8, 1, 102],
    [  7.2, 0.24, 26.3,  8.8, "olive",   6.6, 1, 104],
    [ 15.8, 0.24, 26.3,  9.4, "big",     7.0, 1, 105],
    [ 24.6, 0.24, 26.3,  9.0, "olive",   6.8, 1, 106],
    [ 33.2, 0.24, 26.2,  8.8, "big",     6.6, 1, 107],
    [ 41.8, 0.14, 22.4,  8.6, "olive",   6.8, 1, 108],
    // Outer NNW dense hillside canopy belt (z = 29..34, between driveway & Stubbs Rd z=43 -> lush forest wall!)
    [-28.5, 0.05, 27.5, 10.6, "big",     8.2, 1, 131],
    [-22.0, 0.05, 29.8, 11.4, "olive",   8.6, 1, 154],
    [-15.0, 0.05, 32.5, 11.2, "olive",   8.6, 1, 132],
    [-11.0, 0.05, 32.8, 11.8, "big",     8.8, 1, 155],
    [ -1.5, 0.05, 32.0, 11.0, "big",     8.6, 1, 133],
    [  4.5, 0.05, 33.2, 10.4, "feather", 8.0, 1, 134],
    [ 11.5, 0.05, 33.0, 11.6, "big",     8.8, 1, 156],
    [ 18.8, 0.05, 32.6, 11.2, "big",     8.6, 1, 135],
    [ 25.5, 0.05, 32.2, 11.0, "olive",   8.4, 1, 157],
    [ 34.8, 0.05, 31.0, 10.4, "olive",   8.2, 1, 136],
    [ 42.5, 0.05, 27.2, 10.0, "big",     7.8, 1, 137],
    // West / SW hillside dense belt (between West driveway x=40.2 & Stubbs Rd x=56..62!)
    [ 44.5, 0.24, 13.8,  9.2, "olive",   6.8, 1, 109],
    [ 44.5, 0.24,  5.2,  9.6, "big",     7.0, 1, 110],
    [ 44.4, 0.24, -3.2,  9.0, "olive",   6.8, 1, 111],
    [ 46.4, 0.12, -10.5, 8.6, "airy",    6.4, 2, 112],
    [ 48.2, 0.05, 18.5, 10.2, "big",     8.0, 1, 138],
    [ 48.5, 0.05, 11.8, 10.6, "olive",   8.2, 1, 158],
    [ 50.2, 0.05,  1.2, 10.0, "olive",   7.8, 1, 139],
    [ 48.8, 0.05, -4.2,  9.8, "big",     7.6, 1, 159],
    [ 51.4, 0.05, -7.2,  9.4, "big",     7.4, 1, 140],
    [ 54.8, 0.05,-11.5,  8.8, "olive",   6.8, 1, 160],
    [ 53.8, 0.05,-14.0,  8.4, "olive",   6.4, 1, 141],
    // Flanking lush hillside trees framing south side of 53 Stubbs Rd entrance ramp (clear of view-entrance sightline!)
    [ 52.5, 0.08,-33.2,  9.6, "big",     7.8, 1, 142],
    [ 62.5, 0.06,-35.8,  9.2, "olive",   7.4, 1, 143],
    [ 44.8, 0.14,-32.8, 10.0, "big",     8.0, 1, 144],
    // SW & SSE Mount Cameron dense wooded forest ridge
    [ 33.2, 2.05, -26.8, 10.6, "big",    8.4, 1, 113],
    [ 28.8, 2.10, -29.2,  9.8, "olive",  7.8, 1, 114],
    [ 18.2, 2.15, -29.4, 11.2, "big",    8.8, 1, 115],
    [ 11.4, 2.15, -29.6, 10.4, "feather",8.2, 1, 116],
    [ -2.2, 2.15, -29.6, 11.4, "olive",  8.8, 1, 117],
    [ -9.8, 2.15, -29.0, 10.6, "big",    8.4, 1, 118],
    [-22.2, 1.95, -25.2, 10.0, "olive",  8.0, 1, 119],
    [ 21.5, 1.40, -33.6, 10.2, "olive",  8.2, 1, 145],
    [  1.5, 1.40, -34.2, 10.8, "big",    8.6, 1, 146],
    [-16.5, 1.35, -32.2, 10.0, "big",    8.0, 1, 147],
    // East (-X) dense forested hillside slope (two overlapping rows enveloping East side just like 07.jpg!)
    [-31.6, 0.10, -14.8, 10.2, "big",    7.6, 1, 120],
    [-32.8, 0.10,  -9.5,  9.6, "olive",  7.4, 1, 121],
    [-31.4, 0.10,   3.5,  9.8, "olive",  7.6, 1, 122],
    [-29.2, 0.10,  11.8,  9.4, "big",    7.4, 1, 123],
    [-27.6, 0.10,  18.8,  8.8, "olive",  6.8, 1, 124],
    [-23.8, 0.12,  24.2,  8.6, "big",    6.6, 1, 125],
    [-37.5, 0.04, -14.0, 11.2, "olive",  8.6, 1, 148],
    [-35.5, 0.04,  -6.5, 11.4, "big",    8.6, 1, 161],
    [-37.2, 0.04,   0.8, 11.6, "olive",  8.8, 1, 162],
    [-38.2, 0.04,   5.2, 11.0, "big",    8.6, 1, 149],
    [-34.5, 0.04,   9.8, 10.8, "big",    8.4, 1, 163],
    [-35.6, 0.04,  15.2, 10.4, "olive",  8.2, 1, 150],
    [-32.4, 0.04,  22.8,  9.8, "big",    7.8, 1, 151],
    // Mid-story trees enriching the SSE & inner hillside slopes
    [ 36.2, 1.35, -23.6,  6.8, "slim",   5.2, 2, 126],
    [-25.8, 1.55, -20.2,  7.2, "olive",  5.6, 2, 127],
    [  0.5, 2.15, -27.2,  7.6, "slim",   5.6, 2, 128],
    [ 20.5, 2.10, -26.5,  7.4, "airy",   5.4, 1, 129],
    [-12.5, 2.15, -26.6,  7.4, "olive",  5.8, 1, 130],
    [-31.2, 0.08,  17.5,  9.2, "olive",  7.4, 1, 152],
    [ 33.4, 4.10,  13.2,  6.4, "olive",  5.4, 1, 153],
  ];
  for (const [x, y, z, h, kind, spread, stems, seed] of hillsideTrees) {
    g.broadleaf(x, y, z, h, { kind, spread, stems, seed });
  }

  // Iconic purple-flowering hillside Bauhinia / Bougainvillea tree right above the SW terraced entrance
  g.broadleaf(38.4, 0.12, -14.8, 5.4, { kind: "airy", spread: 4.4, stems: 2, seed: 199 });
  for (const [ox, oy, oz, sz, sd] of [
    [0.0, 3.6, 0.0, 1.55, 201], [0.9, 3.2, -0.7, 1.35, 202],
    [-0.9, 3.3, 0.6, 1.40, 203], [0.4, 3.9, 0.7, 1.25, 204], [-0.5, 2.9, -0.8, 1.20, 205],
  ]) {
    g.clump(38.4 + ox, 0.12 + oy, -14.8 + oz, "foxglove", sz, { count: 4, wide: 1.35, tint: [1.18, 0.56, 1.15], seed: sd });
  }

  // Stepped stone quarry planter box greenery: lush tropical shrubs, ferns & ornamental grasses
  const quarryPlanters = [
    [-16.2, 2.08, 20.4, 1], [ -9.5, 1.78, 20.5, 2], [ -2.0, 2.38, 20.3, 3],
    [  5.2, 1.93, 20.4, 4], [ 12.6, 2.23, 20.3, 5], [ 20.2, 2.58, 20.2, 6], [ 28.0, 1.98, 19.6, 7],
    [-18.5, 3.58, 18.4, 8], [-13.8, 4.28, 19.2, 9], [ -8.5, 3.33, 18.6, 10],
    [ -3.2, 4.08, 18.8, 11], [ 2.4, 2.98, 18.4, 12], [ 7.8, 3.83, 18.9, 13],
    [ 13.2, 3.28, 18.5, 14], [18.8, 4.18, 18.8, 15], [24.5, 3.68, 18.2, 16], [30.2, 3.08, 16.5, 17],
    [ 35.0, 3.58, 10.5, 18], [36.2, 4.08,  4.2, 19], [36.4, 3.43, -2.5, 20],
    [ 36.0, 2.78, -9.2, 21], [33.8, 2.33,-14.8, 22],
    [ 29.8, 6.85,  4.4, 23], [20.4, 5.75,  4.6, 24],
    [-22.8, 3.98, 11.2, 25], [-24.2, 3.78, 5.2, 26], [-25.4, 4.48, -1.5, 27], [-25.8, 4.58, -8.5, 28],
    [-18.5, 5.23,-22.2, 29], [-10.5, 5.63,-23.6, 30], [ -2.0, 5.93,-24.4, 31],
    [  7.2, 5.73,-23.6, 32], [ 15.6, 5.33,-21.8, 33], [ 23.2, 4.73,-19.0, 34],
  ];
  for (const [x, y, z, i] of quarryPlanters) {
    const h = i >= 29 ? 3.2 + (i % 3) * 0.50 : (i === 23 ? 3.4 : 2.1 + (i % 4) * 0.40);
    const kind = i % 5 === 0 ? "airy" : (i % 3 === 0 ? "olive" : "shrub");
    g.broadleaf(x, y, z, h, { kind, spread: h * 0.96, base: 0.14, seed: 300 + i });
    if (i % 3 === 0) g.fern(x + ((i % 2) ? 0.85 : -0.85), y, z + ((i % 3) - 1) * 0.45, 0.95 + (i % 3) * 0.18, { fronds: 5, seed: 400 + i });
    if (i % 2 === 0) g.clump(x - ((i % 2) ? 0.75 : -0.75), y, z + 0.35, i % 4 === 0 ? "white" : "grass", 0.72, { count: 2, wide: 1.25, seed: 500 + i });
  }

  for (const [x, y, z, sd] of [
    [-4.2, GARDEN_Y + 0.64, 15.6, 601], [-2.5, GARDEN_Y + 0.64, 15.6, 602], [-0.8, GARDEN_Y + 0.64, 15.6, 603],
    [ 7.6, GARDEN_Y + 0.64, 15.2, 604], [ 9.2, GARDEN_Y + 0.64, 15.2, 605], [10.8, GARDEN_Y + 0.64, 15.2, 606],
    [-19.2, GARDEN_Y + 0.64, 6.2, 607], [-19.2, GARDEN_Y + 0.64, 8.8, 608],
    [ 29.5, GARDEN_Y + 0.64, 6.8, 609], [ 29.5, GARDEN_Y + 0.64, 9.4, 610],
  ]) {
    g.fern(x, y, z, 0.88, { fronds: 5, seed: sd });
    g.clump(x + 0.3, y, z - 0.15, sd % 2 ? "grass" : "white", 0.68, { count: 2, wide: 1.2, seed: sd + 30 });
  }

  // 3D Rooftop Sky-Terrace Planter Shrubs & Ferns (in roof group so terrain stays 0/0!)
  const gRoof = P.garden({ group: roof, seed: "opus-hk-roof" });
  for (let i = 0; i < roofPlanters.length; i++) {
    const [rx, rz] = roofPlanters[i];
    const ryTop = ROOF_Y + 0.60;
    gRoof.broadleaf(rx, ryTop, rz, 1.35 + (i % 3) * 0.25, { kind: i % 2 ? "shrub" : "olive", spread: 1.55, base: 0.12, seed: 850 + i });
    gRoof.fern(rx + 0.65, ryTop, rz - 0.20, 0.85, { fronds: 5, seed: 880 + i });
    gRoof.clump(rx - 0.65, ryTop, rz + 0.18, "grass", 0.65, { count: 2, wide: 1.15, seed: 900 + i });
  }
  gRoof.plant("roof");

  // Lush hillside groundcover, shrubs & ferns blanketing Mount Cameron berm, East/NNW slopes & Stubbs Rd entrance banks!
  const slopeUndergrowth = [
    // Flanking 53 Stubbs Rd entrance ramp & sidewalk verges (strictly clear of driveway, sidewalk & spatial ray #5!)
    [39.2, 0.16, -24.2, 701], [39.6, 0.16, -26.4, 702], [48.2, 0.16, -15.2, 704],
    [47.0, 0.16, -13.6, 705], [38.6, 0.16, -19.2, 706],
    [54.2, 0.12, -16.8, 761], [57.2, 0.10, -14.8, 762], [52.4, 0.12, -29.2, 763],
    [58.8, 0.08, -28.4, 764], [64.0, 0.08, -26.8, 765],
    // SW & SSE Mount Cameron outer slope face
    [35.2, 0.85, -29.8, 707], [31.5, 1.25, -31.8, 708], [26.8, 1.45, -32.2, 709],
    [21.2, 1.45, -32.2, 710], [15.0, 1.45, -32.2, 711], [ 8.5, 1.45, -32.0, 712],
    [ 2.0, 1.45, -31.8, 713], [-4.5, 1.45, -31.6, 714], [-11.0, 1.45, -30.8, 715],
    [-17.2, 1.35, -29.6, 716], [-22.8, 1.15, -27.2, 717], [-26.8, 0.95, -23.6, 718],
    // SSE upper berm crest shrubs beneath banyans (keeps dense understory without redundant overlap under canopy)
    [34.5, 1.85, -25.8, 719], [26.2, 2.15, -28.6, 721], [15.5, 2.15, -28.8, 723],
    [ 6.4, 2.12, -30.2, 755], [-2.5, 2.15, -28.8, 726], [-14.5, 2.15, -27.6, 728],
    [-20.0, 2.05, -25.6, 729], [27.5, 1.95, -23.2, 731], [ 1.0, 2.10, -25.8, 733],
    [-16.0, 2.05, -25.0, 734], [-24.5, 1.80, -22.2, 735],
    // East (-X) hillside bank outside retaining wall
    [-31.2, 0.14, -18.0, 736], [-32.6, 0.14, -12.2, 737], [-33.0, 0.14,  -6.2, 738],
    [-32.2, 0.14,  -0.5, 739], [-31.0, 0.14,   6.5, 740], [-29.0, 0.14,  14.2, 741],
    [-26.2, 0.14,  21.5, 742], [-21.0, 0.14,  25.6, 743],
    // Softening verge ferns & shrubs along NNW & West driveway edges
    [-13.0, 0.16, 26.8, 744], [ -5.8, 0.16, 27.2, 745], [  2.2, 0.16, 27.2, 746],
    [ 11.4, 0.16, 26.8, 747], [ 20.2, 0.16, 26.8, 748], [ 29.0, 0.16, 26.8, 749],
    [ 37.8, 0.16, 25.0, 750], [ 44.6, 0.16, 17.5, 751], [ 44.6, 0.16,  9.4, 752],
    [ 44.6, 0.16,  1.0, 753], [ 44.6, 0.16, -7.2, 754],
  ];
  for (const [x, y, z, sd] of slopeUndergrowth) {
    const isVerge = sd >= 744 && sd <= 754;
    const sh = isVerge ? 1.15 + (sd % 3) * 0.22 : 2.15 + (sd % 3) * 0.55;
    g.broadleaf(x, y, z, sh, { kind: sd % 2 ? "shrub" : "olive", spread: sh * 1.18, base: 0.08, seed: sd });
    if (sd % 3 === 0) g.fern(x + 0.85, y, z + 0.45, isVerge ? 0.88 : 1.30, { fronds: 5, seed: sd + 30 });
    if (sd % 2 === 0) g.clump(x - 0.75, y, z - 0.35, sd % 5 === 0 ? "white" : "grass", isVerge ? 0.65 : 0.90, { count: 2, wide: 1.40, seed: sd + 60 });
  }

  g.plant("hillside");

  hk.contact(podium, 5.4, GARDEN_Y - 0.04, 6.2, 4.4, 4.4, 0.46);
  hk.contact(podium, 0.4, 3.38, -12.8, 9.8, 4.8, 0.42);

  // =========================================================================
  // 8. LAYERED ARCHITECTURAL NIGHT LIGHTING (opus_hk_night_lights)
  // =========================================================================
  const warmGlowMat = new T.MeshBasicMaterial({
    color: 0xffd794, transparent: true, opacity: 0.75, side: T.DoubleSide, depthWrite: false, toneMapped: false,
  });
  const softAmberMat = new T.MeshBasicMaterial({
    color: 0xffbe6b, transparent: true, opacity: 0.48, side: T.DoubleSide, depthWrite: false, toneMapped: false,
  });
  const reedGlowMat = new T.MeshBasicMaterial({
    color: 0xe6e8dc, transparent: true, opacity: 0.20, side: T.DoubleSide, depthWrite: false, toneMapped: false,
  });
  const poolGlowMat = new T.MeshBasicMaterial({
    color: 0x3b677c, transparent: true, opacity: 0.24, depthWrite: false, toneMapped: false,
  });

  const nightReedGeos = [];
  for (const p of PETALS) {
    for (const r of p.reeds) {
      const [rx, ry, rz] = reedColumnPt(p, r, 0.06);
      const ug = new T.CylinderGeometry(0.42, 0.50, 3.6, 8, 1, true);
      ug.translate(rx, ry + 1.8, rz);
      nightReedGeos.push(ug);
    }
  }
  if (nightReedGeos.length) nightGroup.add(new T.Mesh(mergeGeos(nightReedGeos), reedGlowMat));

  // Subtle understated underwater edge light band hugging inner pool walls (dark reflective pools at night!)
  for (const poly of [EAST_POOL_POLY, WEST_POOL_POLY]) {
    const pcx = poly.reduce((s, q) => s + q[0], 0) / poly.length;
    const pcz = poly.reduce((s, q) => s + q[1], 0) / poly.length;
    const innerRim = poly.map(([x, z]) => {
      const vx = x - pcx, vz = z - pcz, vl = Math.hypot(vx, vz) || 1;
      return [x - (vx / vl) * 0.34, z - (vz / vl) * 0.34];
    });
    for (let i = 0; i < poly.length; i++) {
      const ni = (i + 1) % poly.length;
      addPolyDeck(nightGroup, [poly[i], poly[ni], innerRim[ni], innerRim[i]], GARDEN_Y + 0.34, GARDEN_Y + 0.42, poolGlowMat);
    }
  }
  addBox(nightGroup, 0.4, 5.45, -10.4, 7.6, 3.8, 1.8, softAmberMat);
  addBox(nightGroup, 3.8, 6.80,  2.8, 5.0, 4.4, 0.8, warmGlowMat, deg(8));
  addBox(nightGroup, 17.5, 6.20, -2.50, 3.6, 3.4, 4.6, softAmberMat, -deg(12));
  addBox(nightGroup, 41.2, 2.20, -20.8, 3.1, 1.3, 2.7, softAmberMat, -deg(48));
};
