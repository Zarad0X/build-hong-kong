// Close-up architectural details for Opus Hong Kong (傲璇, 53 Stubbs Road):
// - Real 3D recessed residential interiors, partition fins & glowing curved ceiling cove strips behind curved curtain walls
// - Brushed stainless-steel balustrade shoe channels, slim T-mullions, circular spider glass clamps & handrail standoffs
// - Prominent brushed stainless-steel reed-column collar bands (every 1.60m), dark gaskets & 4-point spider bolt bosses
// - Sculpted 3D projecting slanted Gehry brushed-aluminum window hoods on amber-sandstone towers & SW quarry wing
// - Hollow-coping luminous reflective blue-teal tiled infinity pools, natural muted lawns & 3D rooftop sky-terrace planters
// - Split-normal vertical ashlar driveway retaining wall + flush granite coping, recessed lit SSE porte-cochere lobby
// - Clean 53 Stubbs Road sandstone gate walls, bronze gates, glazed guardhouse & HK_PROPS.roadside verge
// - Zero-collision grounded Mid-Levels forest (HK_PROPS.tree + HK_PROPS.garden), granite tree pits & lush slope undergrowth
// Loaded ONLY in mapExterior and viewer (never in distant "map").
window.buildOpusHkDetails = function(T, ctx) {
  const {
    detail, hk, tower, reeds, podium, roof, terrain, landscaping, nightGroup,
    GARDEN_Y, FLOOR_H, N_STOREYS, ROOF_Y, levelY, deg,
    PETALS, STONE_SHAFTS, SITE_POLY, DRIVEWAY_PTS, EAST_POOL_POLY, WEST_POOL_POLY,
    HILLSIDE_BANYANS,
    petalArcPt, petalProwQuad, reedColumnPt, stoneShaftBox, makePolyShape, addPolyDeck, addBox,
    mats,
  } = ctx;

  const {
    facadeGlassMat, railGlassMat, alumMat, ivoryConcreteMat, teakRailMat,
    quarryStoneMat, slateRoofMat, poolWaterMat, hillMat,
    stainlessMat, hoodAlumMat, bronzeMat, darkMetalMat, teakDeckMat, interiorRoomMat, interiorCoveMat,
    stoneWinGlassMat, lobbyGlassMat, poolSlateMat, poolCopingMat, drivewayMat, curbMat,
    lawnMat, louverMat, soffitLampMat, interiorMat,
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
      // Single-sided geometry with DoubleSide material eliminates coplanar Z-fighting!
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
      const pPrev = pts[Math.max(0, i - 1)], pNext = pts[Math.min(n - 1, i + 1)];
      const tx = pNext[0] - pPrev[0], tz = pNext[1] - pPrev[1], tl = Math.hypot(tx, tz) || 1;
      const nx = -tz / tl, nz = tx / tl;
      rings.push([
        [x - nx * hw, yMid - hh, z - nz * hw],
        [x + nx * hw, yMid - hh, z + nz * hw],
        [x + nx * hw, yMid + hh, z + nz * hw],
        [x - nx * hw, yMid + hh, z - nz * hw],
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

  // Build an 8-corner hexahedron (skewed architectural hood slab) with crisp flat face normals
  function pushHexGeo(list, v, m4) {
    // v = [b0,b1,b2,b3, t0,t1,t2,t3] in CCW order looking from +Y
    const faces = [
      [0, 3, 2, 1], // bottom
      [4, 5, 6, 7], // top
      [0, 1, 5, 4], // side 0
      [1, 2, 6, 5], // side 1
      [2, 3, 7, 6], // side 2
      [3, 0, 4, 7], // side 3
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

  // Build a solid 3D hollow collar ring (inner + outer walls + beveled top/bottom caps) aligned along tangent!
  function pushSolidCollarRing(list, center, tang, rIn, rOut, halfH, nSides = 12) {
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
      pushQuad(ob0, ob1, ot1, ot0); // outer rim
      pushQuad(ot0, ot1, it1, it0); // top rim
      pushQuad(ib0, ib1, ob1, ob0); // bottom rim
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
    // Sleek bright brushed-stainless slim T-clamp mullion (30mm), twin circular glass spider patch discs,
    // and short stainless handrail standoff neck supporting the rounded teak rail (04.jpg, db_04, opus16b!)
    pushBoxGeo(stainlessGeos, x, (ySlab + yTop) * 0.5 - 0.02, z, 0.032, yTop - ySlab - 0.06, 0.044, angY);
    // Lower & upper brushed stainless glass spider clamp discs/patches
    for (const cy of [ySlab + 0.25, yTop - 0.20]) {
      const disc = new T.CylinderGeometry(0.050, 0.050, 0.072, 8);
      disc.rotateX(Math.PI * 0.5);
      disc.rotateY(angY);
      disc.translate(x, cy, z);
      stainlessGeos.push(disc);
    }
    // Crisp short stainless neck standoff connecting glass clamp post cleanly into underside of teak handrail
    pushBoxGeo(stainlessGeos, x, yTop - 0.015, z, 0.026, 0.085, 0.026, angY);
  }

  for (const p of PETALS) {
    const nU = 14;
    for (let k = p.startK; k < N_STOREYS; k++) {
      const ySlab = levelY(k);
      const yBot = ySlab + 0.02;
      const yTop = levelY(k + 1) - 0.64;
      const wallPts = [], backPts = [], balcPts = [], soffitPts = [], covePts = [];
      for (let i = 0; i <= nU; i++) {
        const u = i / nU;
        wallPts.push(petalArcPt(p, u, k + 0.5, -p.balcPad));
        backPts.push(petalArcPt(p, u, k + 0.5, -(p.balcPad + 2.25)));
        balcPts.push(petalArcPt(p, u, k, -0.05));
        soffitPts.push(petalArcPt(p, u, k + 1, -p.balcPad * 0.44));
        covePts.push(petalArcPt(p, u, k + 0.5, -(p.balcPad + 0.50)));
      }
      // 1A. Real 3D recessed interior chamber behind curved glass (dark rear wall, ceiling soffit, room partition fins!)
      interiorRoomGeos.push(buildRibbonGeo(backPts, yBot, yTop));
      // Recessed interior ceiling soffit ring (rotateX(-PI/2) preserves exact +Z matching makePolyShape's -z!)
      const ceilPoly = [];
      for (let i = 0; i <= nU; i++) ceilPoly.push(wallPts[i]);
      for (let i = nU; i >= 0; i--) ceilPoly.push(backPts[i]);
      const cGeo = new T.ShapeGeometry(makePolyShape(ceilPoly));
      cGeo.rotateX(-Math.PI / 2);
      cGeo.translate(0, yTop - 0.02, 0);
      interiorRoomGeos.push(cGeo);
      // Interior dark partition fins dividing each floor into authentic residential rooms
      for (const fi of [4, 10]) {
        const finPts = [
          petalArcPt(p, fi / nU, k + 0.5, -(p.balcPad + 0.14)),
          petalArcPt(p, fi / nU, k + 0.5, -(p.balcPad + 2.25)),
        ];
        interiorRoomGeos.push(buildRibbonGeo(finPts, yBot, yTop));
      }
      // Curved glowing warm-gold ceiling cove light trough recessed 0.50m behind curved glass (clearly visible in 04.jpg!)
      interiorCoveGeos.push(buildStripBeam(covePts.slice(1, -1), yTop - 0.14, 0.28, 0.085));

      // 1B. Curved glass curtain wall & frameless glass balustrade
      glassWallGeos.push(buildRibbonGeo(wallPts, yBot, yTop));
      balcGlassGeos.push(buildRibbonGeo(balcPts, ySlab + 0.07, ySlab + 1.05));

      // Continuous extruded aluminum sliding-door header & sill track
      mullionGeos.push(buildStripBeam(wallPts, yBot + 0.04, 0.11, 0.08));
      mullionGeos.push(buildStripBeam(wallPts, yTop - 0.04, 0.11, 0.08));
      // Continuous gleaming brushed-stainless balustrade base shoe channel (03.jpg & 04.jpg!)
      stainlessGeos.push(buildStripBeam(balcPts, ySlab + 0.046, 0.092, 0.078));

      // Satin silver vertical curtain-wall mullions
      for (let i = 0; i <= nU; i += 2) {
        const [mx, mz] = wallPts[i];
        const pPrev = wallPts[Math.max(0, i - 1)], pNext = wallPts[Math.min(nU, i + 1)];
        const angY = -Math.atan2(pNext[1] - pPrev[1], pNext[0] - pPrev[0]);
        pushBoxGeo(mullionGeos, mx, (yBot + yTop) * 0.5, mz, 0.062, yTop - yBot, 0.11, angY);
      }

      // Sleek bright brushed-stainless point-clamp balustrade hardware (4 crisp positions per bay — never cluttered sticks!)
      for (const idx of [0, 5, 9, 14]) {
        const [bx, bz] = balcPts[idx];
        const pPrev = balcPts[Math.max(0, idx - 1)], pNext = balcPts[Math.min(nU, idx + 1)];
        const angY = -Math.atan2(pNext[1] - pPrev[1], pNext[0] - pPrev[0]);
        pushBalustradeClamp(bx, bz, ySlab, ySlab + 1.06, angY);
      }

      // Recessed warm balcony soffit downlights tucked beneath the 2-tier slab overhang above
      const ySoffit = levelY(k + 1) - 0.642;
      for (const idx of [2, 5, 9, 12]) {
        const [lx, lz] = soffitPts[idx];
        const lg = new T.CylinderGeometry(0.085, 0.085, 0.026, 6);
        lg.translate(lx, ySoffit, lz);
        soffitLampGeos.push(lg);
      }

      // Subtle muted weathered teak decking tucked cleanly inside the warm cream-white fascia lip (-0.15m!)
      const deckStrip = [];
      for (let i = 0; i <= nU; i++) deckStrip.push(petalArcPt(p, i / nU, k, -0.15));
      for (let i = nU; i >= 0; i--) deckStrip.push(petalArcPt(p, i / nU, k, -(p.balcPad + 0.05)));
      const dGeo = new T.ShapeGeometry(makePolyShape(deckStrip));
      dGeo.rotateX(-Math.PI / 2);
      dGeo.translate(0, ySlab + 0.015, 0);
      teakFloorGeos.push(dGeo);

      // Cantilevered rectangular "boat-deck" glass railing, bright stainless shoe/clamps, muted teak deck & coffer downlight
      if (k >= 1) {
        const q = petalProwQuad(p, k);
        if (q) {
          const qcx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) * 0.25;
          const qcz = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) * 0.25;
          const qi = q.map(([x, z]) => {
            const vx = x - qcx, vz = z - qcz, vl = Math.hypot(vx, vz) || 1;
            return [x - (vx / vl) * 0.08, z - (vz / vl) * 0.08];
          });
          const qDeck = q.map(([x, z]) => {
            const vx = x - qcx, vz = z - qcz, vl = Math.hypot(vx, vz) || 1;
            return [x - (vx / vl) * 0.14, z - (vz / vl) * 0.14];
          });
          const prowRail = [qi[0], qi[1], qi[2], qi[3]];
          balcGlassGeos.push(buildRibbonGeo(prowRail, ySlab + 0.07, ySlab + 1.05));
          stainlessGeos.push(buildStripBeam(prowRail, ySlab + 0.046, 0.092, 0.078));
          const midFront = [(qi[1][0] + qi[2][0]) * 0.5, (qi[1][1] + qi[2][1]) * 0.5];
          const angFront = -Math.atan2(qi[2][1] - qi[1][1], qi[2][0] - qi[1][0]);
          for (const [px, pz] of [qi[1], midFront, qi[2]]) {
            pushBalustradeClamp(px, pz, ySlab, ySlab + 1.06, angFront);
          }
          const pGeo = new T.ShapeGeometry(makePolyShape(qDeck));
          pGeo.rotateX(-Math.PI / 2);
          pGeo.translate(0, ySlab + 0.018, 0);
          teakFloorGeos.push(pGeo);
          // Boat-deck recessed underside coffer soffit downlight
          const blg = new T.CylinderGeometry(0.095, 0.095, 0.028, 6);
          blg.translate(qcx, ySlab - 0.525, qcz);
          soffitLampGeos.push(blg);
        }
      }
    }

    // Rooftop petal perimeter balustrade glass, bright stainless shoe channel & point clamps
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

    // Constrain each petal's roof cap strictly inside its OWN curved glass footprint (ZERO overhanging roof bridge!)
    const roofPoly = [];
    for (let i = 0; i <= nU; i++) roofPoly.push(petalArcPt(p, i / nU, N_STOREYS, -p.balcPad));
    for (const pt of p.innerRoot) roofPoly.push(pt);
    addPolyDeck(tower, roofPoly, ROOF_Y - 0.56, ROOF_Y + 0.01, ivoryConcreteMat);
    addPolyDeck(roof, roofPoly, ROOF_Y + 0.01, ROOF_Y + 0.09, slateRoofMat);

    const coreFill = [];
    for (let i = 0; i <= 10; i++) coreFill.push(petalArcPt(p, i / 10, p.startK, -(p.balcPad + 0.45)));
    for (const pt of p.innerRoot) coreFill.push(pt);
    addPolyDeck(tower, coreFill, levelY(p.startK) - 0.64, levelY(p.startK) - 0.02, ivoryConcreteMat);
  }

  // =========================================================================
  // 2. PROMINENT BRUSHED STAINLESS REED COLLAR BANDS (EVERY 1.60m!),
  //    DARK GASKET RINGS & 4-POINT SPIDER BOLT BOSSES ON ALL 21 REED COLUMNS
  //    (matches 02.jpg, 03.jpg, 04.jpg, db_04_opus07.jpg & db_05_opus05.jpg!)
  // =========================================================================
  const spiderGeos = [];
  const gasketGeos = [];
  for (const p of PETALS) {
    for (const r of p.reeds) {
      const p0 = reedColumnPt(p, r, 0), p1 = reedColumnPt(p, r, 1);
      const y0 = p0[1], y1 = p1[1];
      // Two stainless collar rings per 3.20m storey (every 1.60m: slab tie-back AND mid-storey glass clamp joint!)
      for (let k = p.startK; k <= N_STOREYS; k++) {
        for (const subOff of [-0.30, 1.30]) {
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
          // Solid 3D gleaming brushed-stainless clamping collar band (r=0.356..0.406m, 72mm tall!)
          pushSolidCollarRing(spiderGeos, pm, tang, 0.356, 0.406, 0.036, 10);
          // Crisp dark silicone weather-seal ring sitting just above collar band (matches db_04_opus07!)
          const gCenter = pm.clone().addScaledVector(tang, 0.044);
          pushSolidCollarRing(gasketGeos, gCenter, tang, 0.362, 0.388, 0.012, 8);
          // Four circular brushed-stainless spider bolt bosses projecting crisply around each collar ring!
          for (const [dr, ds] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const dir = rad.clone().multiplyScalar(dr).addScaledVector(side, ds).normalize();
            const bPos = pm.clone().addScaledVector(dir, 0.410);
            const bolt = new T.CylinderGeometry(0.046, 0.046, 0.048, 6);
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

  const mReedGaskets = new T.Mesh(mergeGeos(gasketGeos), darkMetalMat);
  mReedGaskets.name = "opus_reed_gaskets";
  reeds.add(mReedGaskets);

  // Recessed storey-by-storey dark shadow cleft bays tucked deep inside the sandstone clefts between petals
  // (Replaces the removed unverified protruding blue-grey vertical fin; matches 01.jpg & db_05_opus05!)
  const cleftRecesses = [
    [-7.6, 3.0, 1.3, 0.6, deg(-32)],
    [-0.2, 3.8, 1.5, 0.6, deg(-4)],
    [ 8.4, 2.8, 1.3, 0.6, deg(28)],
  ];
  for (const [cx, cz, w, d, ry] of cleftRecesses) {
    for (let k = 0; k < N_STOREYS; k++) {
      const wy = levelY(k) + FLOOR_H * 0.48;
      // Dark recessed cleft window between floor slabs (stone slab dividers show cleanly between storeys!)
      addBox(tower, cx, wy, cz, w, 2.15, d, stoneWinGlassMat, ry);
      addBox(tower, cx, levelY(k) + FLOOR_H - 0.30, cz, w + 0.14, 0.52, d + 0.12, quarryStoneMat, ry);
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
  //    ON ALL AMBER-SANDSTONE TOWERS & 3-BOX SW QUARRY WING
  //    (Authentic skewed trapezoidal flared aluminum hoods: 02.jpg, db_07, db_08, db_09!)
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
    // Asymmetric Gehry trapezoidal projection: one flared fin reaches 0.78m outward, opposite fin 0.38m!
    const zL = skewDir > 0 ? 0.78 : 0.38;
    const zR = skewDir > 0 ? 0.38 : 0.78;
    const flareL = skewDir > 0 ? 0.22 : 0.08;
    const flareR = skewDir > 0 ? 0.08 : 0.22;
    const tFin = 0.095; // bold 95mm brushed-silver aluminum plate thickness visible even straight-on!
    const zBack = -0.06; // embedded cleanly into stone wall (no gap on stepped corners!)

    // Left projecting flared trapezoidal brushed-silver aluminum side wing
    pushHexGeo(winFrameGeos, [
      [-hw - tFin,         -hh - tFin, zBack], [-hw,          -hh - tFin, zBack],
      [-hw - flareL,       -hh - tFin, zL   ], [-hw - flareL - tFin, -hh - tFin, zL],
      [-hw - tFin,          hh + tFin, zBack], [-hw,           hh + tFin, zBack],
      [-hw - flareL,        hh + tFin, zL   ], [-hw - flareL - tFin,  hh + tFin, zL],
    ], m4);
    // Right projecting flared trapezoidal brushed-silver aluminum side wing
    pushHexGeo(winFrameGeos, [
      [hw,          -hh - tFin, zBack], [hw + tFin,          -hh - tFin, zBack],
      [hw + flareR + tFin, -hh - tFin, zR], [hw + flareR,    -hh - tFin, zR],
      [hw,           hh + tFin, zBack], [hw + tFin,           hh + tFin, zBack],
      [hw + flareR + tFin,  hh + tFin, zR], [hw + flareR,     hh + tFin, zR],
    ], m4);
    // Deep angled projecting top aluminum lintel hood bridging left & right flared wings
    pushHexGeo(winFrameGeos, [
      [-hw - tFin,         hh,        zBack], [hw + tFin,          hh,        zBack],
      [hw + flareR + tFin, hh,        zR   ], [-hw - flareL - tFin, hh,       zL],
      [-hw - tFin,         hh + tFin, zBack], [hw + tFin,          hh + tFin, zBack],
      [hw + flareR + tFin, hh + tFin, zR   ], [-hw - flareL - tFin, hh + tFin, zL],
    ], m4);
    // Deep angled projecting bottom aluminum sill tray (slightly sloped outward for crisp sunlight catch!)
    pushHexGeo(winFrameGeos, [
      [-hw - tFin,         -hh - tFin, zBack], [hw + tFin,          -hh - tFin, zBack],
      [hw + flareR + tFin, -hh - tFin - 0.03, zR], [-hw - flareL - tFin, -hh - tFin - 0.03, zL],
      [-hw - tFin,         -hh,        zBack], [hw + tFin,          -hh,        zBack],
      [hw + flareR + tFin, -hh - 0.03, zR   ], [-hw - flareL - tFin, -hh - 0.03, zL],
    ], m4);

    // Crisp recessed double-casement inner brushed-silver sash frames & central mullion (seated cleanly inside deep hood!)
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
    // Dark recessed shadow liner framing the glass inside the deep silver aluminum hood
    const rev = new T.BoxGeometry(winW - 0.02, winH - 0.02, 0.14);
    rev.translate(0, 0, 0.04);
    rev.applyMatrix4(m4);
    winRevealGeos.push(rev);
    // Recessed dark sky-reflecting double-casement window glazing
    const gg = new T.BoxGeometry(winW - 0.06, winH - 0.06, 0.06);
    gg.translate(0, 0, 0.12);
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
    // Crisp bronze-grey louvered mechanical vent on penthouse crown (02.jpg & opus04!)
    const [cx, cz, w, d, ang] = stoneShaftBox(s, N_STOREYS);
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const lz = -d * 0.485;
    addBox(roof, cx - lz * sa, s.topY - 1.12, cz + lz * ca, 1.75, 1.35, 0.14, louverMat, -ang);
  }

  // Projecting slanted Gehry aluminum windows on the 3-box SW tan-stone quarry wing (db_09_opus08.jpg!)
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

  // Stepped SW quarry terrace frameless glass balustrade + bright stainless shoe/clamps atop box y=9.45 (db_09!)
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
  addPolyDeck(tower, skyDeckPoly, ROOF_Y - 0.56, ROOF_Y + 0.01, ivoryConcreteMat);
  addPolyDeck(roof, skyDeckPoly, ROOF_Y + 0.01, ROOF_Y + 0.12, teakDeckMat);
  addBox(roof, -6.2, 46.12, -1.8, 4.4, 0.65, 3.4, louverMat, -deg(21));
  addBox(roof,  3.4, 46.62, -1.6, 3.8, 0.62, 3.0, louverMat, -deg(18));
  addBox(roof, -1.2, 44.32, -1.0, 4.2, 0.52, 2.8, alumMat, -deg(19));
  // Architectural rooftop granite planter troughs framing the upper sky terrace & petal gardens (view-roof.png!)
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
  //    (Hollow perimeter stone coping rim so luminous water is 100% open & reflective!)
  // =========================================================================
  const poolMetalGeos = [];
  for (const poly of [EAST_POOL_POLY, WEST_POOL_POLY]) {
    const pcx = poly.reduce((s, q) => s + q[0], 0) / poly.length;
    const pcz = poly.reduce((s, q) => s + q[1], 0) / poly.length;
    const outerCoping = poly.map(([x, z]) => {
      const vx = x - pcx, vz = z - pcz, vl = Math.hypot(vx, vz) || 1;
      return [x + (vx / vl) * 0.72, z + (vz / vl) * 0.72];
    });
    // True HOLLOW perimeter coping curb around all 5 pool sides (never covers the water basin!)
    for (let i = 0; i < poly.length; i++) {
      const ni = (i + 1) % poly.length;
      addPolyDeck(podium, [poly[i], outerCoping[i], outerCoping[ni], poly[ni]], GARDEN_Y + 0.44, GARDEN_Y + 0.58, poolCopingMat);
    }
    // Blue-teal ceramic tiled pool floor + crystal-clear sky-reflecting water surface (unobstructed!)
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

  // Natural desaturated olive-emerald duplex garden lawns beside the infinity pools
  const westLawn = [[11.0, 9.2], [17.4, 9.8], [17.8, 16.2], [11.4, 16.4]];
  const eastLawn = [[-10.2, 11.4], [-5.2, 13.4], [-6.8, 17.4], [-13.6, 17.6]];
  const swGardenLawn = [[14.5, -13.2], [23.5, -13.5], [20.5, -10.0], [14.0, -10.5]];
  for (const poly of [westLawn, eastLawn, swGardenLawn]) {
    addPolyDeck(podium, poly, GARDEN_Y - 0.02, GARDEN_Y + 0.08, lawnMat);
  }
  // Low honed granite terrace planter troughs framing the garden duplex patio
  for (const [x, z, w, d, ry] of [
    [-2.5, 15.6, 6.2, 1.3, deg(3)],
    [ 9.2, 15.2, 5.0, 1.3, deg(-4)],
    [-19.2, 7.6, 1.4, 5.4, deg(14)],
    [ 29.5, 8.2, 1.4, 5.0, deg(-16)],
  ]) {
    addBox(podium, x, GARDEN_Y + 0.34, z, w, 0.68, d, poolCopingMat, ry);
  }

  // Glazed conservatory link to SW quarry wing & recessed Petal 3 double-height open porch lobby
  addBox(podium, 17.5, 6.2, -2.5, 4.0, 3.8, 4.9, interiorRoomMat, -deg(12));
  const consGlass = addBox(podium, 17.5, 6.2, -2.5, 4.2, 4.0, 5.2, lobbyGlassMat, -deg(12));
  consGlass.renderOrder = 2;
  addBox(podium, 17.5, 8.3, -2.5, 4.5, 0.28, 5.5, ivoryConcreteMat, -deg(12));
  // Petal 3 open porch glazed entry revealing warm illuminated interior depth
  addBox(podium, 3.8, 6.8, 2.3, 5.4, 5.0, 0.4, interiorMat, deg(8));
  const porchGlass = addBox(podium, 3.8, 6.8, 3.25, 5.6, 5.2, 0.16, lobbyGlassMat, deg(8));
  porchGlass.renderOrder = 2;
  for (const px of [-2.6, -0.8, 0.8, 2.6]) {
    addBox(podium, 3.8 + px * Math.cos(deg(8)), 6.8, 3.25 - px * Math.sin(deg(8)), 0.09, 5.2, 0.14, bronzeMat, deg(8));
  }
  addBox(podium, 5.4, 4.26, 8.4, 5.6, 0.14, 3.6, quarryStoneMat, deg(4));

  // =========================================================================
  // 6. RECESSED GLAZED SSE PORTE-COCHERE LOBBY, SPLIT-NORMAL ASHLAR DRIVEWAY
  //    RETAINING WALL & CLEAN 53 STUBBS ROAD GATEHOUSE + HK_PROPS.roadside
  // =========================================================================
  const courtPoly = [
    [-22.0, -14.2], [-14.5, -13.8], [10.5, -13.8], [18.5, -15.5],
    [13.0, -21.0], [-2.0, -22.2], [-17.0, -20.5], [-24.5, -17.2],
  ];
  addPolyDeck(terrain, courtPoly, -0.40, 3.36, drivewayMat);

  // Recessed 3D illuminated SSE Porte-Cochere main residential lobby foyer (visible through transparent glass!)
  // Warm limestone & wood recessed reception wall 2.6m inside + glowing ceiling + side piers + travertine floor
  addBox(podium, 0.4, 5.55, -9.1, 8.2, 4.4, 0.30, interiorMat);
  addBox(podium, -3.55, 5.55, -10.35, 0.35, 4.4, 2.6, quarryStoneMat);
  addBox(podium,  4.35, 5.55, -10.35, 0.35, 4.4, 2.6, quarryStoneMat);
  addBox(podium, 0.4, 3.45, -10.35, 8.2, 0.20, 2.6, quarryStoneMat);
  addBox(podium, 0.4, 7.42, -10.35, 7.6, 0.12, 2.3, interiorCoveMat); // warm luminous interior foyer ceiling (shaded, 0% flat!)
  // Reception desk silhouette inside the lit lobby
  addBox(podium, 0.4, 4.05, -9.85, 2.8, 1.02, 0.65, bronzeMat);
  // Transparent dark architectural lobby glass doors + bronze mullions + brushed stainless vertical door pulls
  const lobbyDoorGlass = addBox(podium, 0.4, 5.45, -11.65, 8.1, 4.2, 0.12, lobbyGlassMat);
  lobbyDoorGlass.renderOrder = 2;
  for (const dx of [-3.9, -2.4, -0.9, 0.9, 2.4, 3.9]) {
    addBox(podium, 0.4 + dx, 5.45, -11.74, 0.10, 4.3, 0.16, bronzeMat);
  }
  addBox(podium, 0.4, 6.55, -11.76, 8.0, 0.14, 0.18, bronzeMat);
  addBox(podium, 0.4, 4.82, -11.82, 0.05, 1.35, 0.08, stainlessMat);
  addBox(podium, 0.4 - 0.18, 4.82, -11.82, 0.04, 1.25, 0.08, stainlessMat);
  addBox(podium, 0.4 + 0.18, 4.82, -11.82, 0.04, 1.25, 0.08, stainlessMat);
  // Bronze porte-cochere canopy soffit & 5 warm recessed canopy downlights!
  addBox(podium, 0.4, 7.58, -12.8, 9.2, 0.08, 3.4, bronzeMat);
  for (const lx of [-3.2, -1.4, 0.4, 2.2, 4.0]) {
    const lg = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 0.035, 8), soffitLampMat);
    lg.position.set(lx, 7.52, -13.05);
    podium.add(lg);
  }
  for (let s = 0; s < 3; s++) {
    addBox(podium, 0.4, 3.42 + s * 0.16, -13.6 + s * 0.45, 7.6, 0.18, 0.52, curbMat);
  }

  // East-side recessed underground carpark ramp portal with slatted overhead shutter & bronze fascia
  addBox(podium, -23.6, 2.95, -4.2, 1.4, 3.0, 5.4, darkMetalMat, -deg(14));
  addBox(podium, -24.1, 4.55, -4.2, 0.9, 0.24, 5.8, alumMat, -deg(14));
  addBox(podium, -23.9, 4.30, -4.2, 0.25, 0.30, 5.5, bronzeMat, -deg(14));

  // SPLIT-NORMAL driveway builder: every top face has pure up normal and every vertical retaining wall face
  // has a pure horizontal normal (n.y = 0) so ashlar stone courses render crisp & 100% unstretched on 60°!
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
      const yt = y + yTopOff;
      const yb = fixedBaseY !== null ? fixedBaseY : (y + yBotOff);
      Ltop.push([x - nx * halfW, yt, z - nz * halfW]);
      Rtop.push([x + nx * halfW, yt, z + nz * halfW]);
      Lbot.push([x - nx * halfW, yb, z - nz * halfW]);
      Rbot.push([x + nx * halfW, yb, z + nz * halfW]);
    }
    const pushQuad = (a, b, c, d, u0, u1, v0, v1) => {
      pos.push(...a, ...b, ...c, ...a, ...c, ...d);
      uv.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
    };
    for (let i = 0; i < n - 1; i++) {
      const d0 = dists[i] * 0.5, d1 = dists[i + 1] * 0.5;
      // Top surface (independent vertices -> pure upward normal!)
      pushQuad(Ltop[i], Rtop[i], Rtop[i + 1], Ltop[i + 1], 0, halfW, d0, d1);
      // Left vertical side wall (independent vertices -> pure horizontal normal n.y = 0!)
      pushQuad(Lbot[i], Ltop[i], Ltop[i + 1], Lbot[i + 1], d0, d1, 0, 1);
      // Right vertical side wall (independent vertices -> pure horizontal normal n.y = 0!)
      pushQuad(Rtop[i], Rbot[i], Rbot[i + 1], Rtop[i + 1], d0, d1, 0, 1);
    }
    // End caps
    pushQuad(Lbot[0], Rbot[0], Rtop[0], Ltop[0], 0, 1, 0, 1);
    pushQuad(Rbot[n - 1], Lbot[n - 1], Ltop[n - 1], Rtop[n - 1], 0, 1, 0, 1);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  }
  // 1) Solid vertical Spanish-stone ashlar retaining wall supporting the driveway down to y=-0.42 (crisp 0.45m courses!)
  terrain.add(new T.Mesh(buildSplitDrivewayRibbon(DRIVEWAY_PTS, 3.22, -0.02, 0, -0.42), quarryStoneMat));
  // 2) Flush granite coping/curb cap resting directly & solidly atop the stone retaining wall (ZERO floating gap!)
  terrain.add(new T.Mesh(buildSplitDrivewayRibbon(DRIVEWAY_PTS, 3.28, 0.14, -0.04, null), curbMat));
  // 3) Flamed-granite roadway surface inset cleanly inside the granite curbs!
  terrain.add(new T.Mesh(buildSplitDrivewayRibbon(DRIVEWAY_PTS, 2.98, 0.16, 0.02, null), drivewayMat));

  // Stubbs Road 53 Security Gate & Guard Pavilion — sculpted architectural bronze gate leaves,
  // clean sandstone ashlar entrance walls (NO blank black sign plate!), glazed guardhouse & bronze canopy!
  const gateGroup = new T.Group();
  gateGroup.position.set(47.0, 0.36, -21.3);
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

  // Architectural bronze wall coping caps atop both Stubbs Road Spanish-stone entrance walls
  addBox(podium, 43.4, 3.09, -25.2, 5.72, 0.10, 1.48, bronzeMat, -deg(48));
  addBox(podium, 50.6, 2.89, -17.4, 4.52, 0.10, 1.48, bronzeMat, -deg(48));
  // Subtle slim architectural bronze shadow-line trim band along the clean sandstone entrance wall
  // (Replaces the blank black sign plate cleanly; zero fabricated text and keeps spatial check #5 on the sandstone wall!)
  const trimGrp = new T.Group();
  trimGrp.position.set(43.4 + 0.743 * 0.69, 1.85, -25.2 - 0.669 * 0.69);
  trimGrp.rotation.y = deg(132);
  addBox(trimGrp, 0,  0.42, 0, 4.6, 0.038, 0.04, bronzeMat);
  addBox(trimGrp, 0, -0.42, 0, 4.6, 0.038, 0.04, bronzeMat);
  podium.add(trimGrp);

  // Security Guard Pavilion inside the gate (41.2, -20.8, ang=48 deg, top y=3.40)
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

  // Subtle HK_PROPS.roadside details along the 53 Stubbs Road entrance verge (strictly inside SW site edge!)
  const rd = P.roadside({ hk, group: terrain, seed: "opus-hk" });
  const apronPoly = [[49.2, -26.8], [54.4, -24.2], [51.8, -19.2], [46.8, -23.0]];
  const apronMesh = addPolyDeck(terrain, apronPoly, -0.35, 0.36, rd.asphalt({ along: "z", tone: 1.05 }));
  apronMesh.name = "opus_stubbs_apron";
  // Granite curb returns cleanly aligned parallel to the two side edges of apronPoly!
  addBox(terrain, 48.0, 0.34, -24.9, 4.4, 0.22, 0.30, curbMat, -Math.atan2(-26.8 - (-23.0), 49.2 - 46.8));
  addBox(terrain, 53.1, 0.34, -21.7, 5.4, 0.22, 0.30, curbMat, -Math.atan2(-24.2 - (-19.2), 54.4 - 51.8));
  rd.line([[49.2, -26.6], [54.1, -24.0]], { y: 0.36, color: "white", width: 0.12 });
  rd.grate(48.8, -22.5, { y: 0.40, turn: deg(42) });
  rd.grate(47.8, -23.4, { y: 0.40, turn: deg(42) });
  rd.cover(46.2, -25.8, { y: 0.36, size: 0.65, turn: deg(42) });
  rd.cover(51.8, -19.5, { y: 0.36, size: 0.65, turn: deg(42) });
  // HK tubular roadside railings placed cleanly along the outer verge clear of all shrubs!
  rd.rail([[42.6, -28.6], [46.2, -26.9]], { y: 0.28, height: 1.04 });
  rd.rail([[52.2, -18.8], [50.4, -15.2]], { y: 0.28, height: 1.04 });
  rd.lamp(52.5, -17.2, deg(-130), { y: 0.25, height: 8.4, reach: 1.4 });
  rd.finish("opus_roadside");

  // =========================================================================
  // 7. NATURAL SLOPED HILLSIDE TERRAIN, GRANITE VERGE TREE PITS, ZERO-COLLISION
  //    MULTI-SPECIES MID-LEVELS FOREST, DENSE SLOPE UNDERGROWTH & ROOFTOP SHRUBS
  // =========================================================================
  // Gently battered vegetated earth/rock site embankment (softens site edges vs harsh vertical cut!)
  function addSlopedBerm(group, outerPts, innerPts, yOuter, yInner, mat) {
    const n = outerPts.length;
    const pos = [], idx = [];
    for (let i = 0; i < n; i++) {
      pos.push(outerPts[i][0], yOuter, outerPts[i][1], innerPts[i][0], yInner, innerPts[i][1]);
    }
    for (let i = 0; i < n; i++) {
      const a = 2 * i, b = 2 * ((i + 1) % n);
      idx.push(a, b, b + 1, a, b + 1, a + 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    group.add(new T.Mesh(g, mat));
    addPolyDeck(group, innerPts, yInner - 0.16, yInner, mat);
  }
  const siteInner = SITE_POLY.map(([x, z]) => [x * 0.96, z * 0.96]);
  addSlopedBerm(terrain, SITE_POLY, siteInner, -0.36, 0.18, hillMat);

  // Natural Mount Cameron hillside berm behind SSE arrival court
  const sseBermOuter = [
    [-31.2, -17.5], [-23.0, -21.5], [14.0, -22.5], [32.5, -18.5],
    [41.2, -26.5], [33.8, -33.2], [18.0, -33.4], [-5.0, -32.6],
    [-21.5, -29.8], [-29.0, -22.6],
  ];
  const sseBermInner = [
    [-27.5, -19.2], [-21.5, -23.0], [13.5, -24.0], [29.5, -20.5],
    [35.2, -26.5], [30.2, -29.8], [17.0, -30.2], [-4.8, -29.8],
    [-19.5, -27.4], [-26.0, -22.4],
  ];
  addSlopedBerm(terrain, sseBermOuter, sseBermInner, 0.14, 2.22, hillMat);

  // 7A. Mature Mid-Levels Banyan Canopy Trees (shared HK_PROPS.tree!) — deeply grounded inside hillside berm!
  for (const tr of HILLSIDE_BANYANS) {
    const b = P.tree({
      species: "banyan", height: tr.height, spread: tr.spread,
      form: tr.form, aerialRoots: tr.aerialRoots, seed: tr.seed,
    }, detail);
    b.position.set(tr.x, tr.y, tr.z);
    landscaping.add(b);
  }

  // 7B. Granite-Curbed Verge Tree Pits & Planter Strips along NNW (330°) and West (285°) driveway edges
  // Ensures ZERO sidewalk/verge trees ever poke directly out of hard granite paving!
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
    addBox(terrain, px, 0.22, pz, pw + 0.24, 0.28, pd + 0.24, curbMat, ry);
    addBox(terrain, px, 0.25, pz, pw,        0.26, pd,        hillMat, ry);
  }

  // 7C. Diverse Multi-Species Mid-Levels Forest, Verge Trees, Cascading Quarry Planters, Dense Slope Undergrowth & Rooftop Shrubs!
  const g = P.garden({ group: landscaping, seed: "opus-hk" });

  // Perimeter hillside broadleaf canopy trees — ALL strictly >= 4.0m from driveway centerline (ZERO blocking!)
  // & cleanly clear of the 330° NNW foreground lens (ZERO bare stray twigs crossing 330° eye-near!)
  const hillsideTrees = [
    // NNW Harbour verge seated cleanly inside the granite-curbed tree pits above (z = 26.2..26.3, drive z = 22.3 -> 3.9..4.1m!)
    [-16.0, 0.24, 26.2,  7.4, "olive",   5.6, 1, 101],
    [ -9.8, 0.24, 26.3,  7.8, "big",     5.8, 1, 102],
    [  7.2, 0.24, 26.3,  7.6, "olive",   5.6, 1, 104],
    [ 15.8, 0.24, 26.3,  8.0, "big",     6.0, 1, 105],
    [ 24.6, 0.24, 26.3,  7.8, "olive",   5.8, 1, 106],
    [ 33.2, 0.24, 26.2,  7.6, "big",     5.6, 1, 107],
    [ 41.8, 0.14, 22.4,  7.4, "olive",   5.8, 1, 108],
    // West / SW hillside verge seated cleanly inside granite-curbed tree pits (x = 44.5, drive x = 40.2 -> 4.3m!)
    [ 44.5, 0.24, 13.8,  7.8, "olive",   5.6, 1, 109],
    [ 44.5, 0.24,  5.2,  8.2, "big",     5.8, 1, 110],
    [ 44.4, 0.24, -3.2,  7.6, "olive",   5.6, 1, 111],
    [ 46.2, 0.12, -10.5, 7.0, "airy",    5.2, 2, 112],
    // SW & SSE Mount Cameron lush wooded ridge behind arrival court
    [ 33.2, 2.05, -26.8, 9.6, "big",     7.8, 1, 113],
    [ 28.8, 2.10, -29.2, 8.8, "olive",   7.2, 1, 114],
    [ 18.2, 2.15, -29.4, 10.2, "big",    8.0, 1, 115],
    [ 11.4, 2.15, -29.6,  9.4, "feather",7.4, 1, 116],
    [ -2.2, 2.15, -29.6, 10.4, "olive",  8.2, 1, 117],
    [ -9.8, 2.15, -29.0,  9.6, "big",    7.8, 1, 118],
    [-22.2, 1.95, -25.2,  9.0, "olive",  7.4, 1, 119],
    // East (-X) forested hillside slope strictly OUTSIDE the East driveway retaining wall (dist >= 4.2m -> ZERO wall piercing!)
    [-31.6, 0.10, -14.8,  9.0, "big",    6.8, 1, 120],
    [-32.8, 0.10,  -9.5,  8.4, "olive",  6.4, 1, 121],
    [-31.4, 0.10,   3.5,  8.6, "olive",  6.6, 1, 122],
    [-29.2, 0.10,  11.8,  8.2, "big",    6.4, 1, 123],
    [-27.6, 0.10,  18.8,  7.6, "olive",  5.8, 1, 124],
    [-23.8, 0.12,  24.2,  7.4, "big",    5.6, 1, 125],
    // Mid-story trees enriching the SSE Mount Cameron ridge
    [ 36.2, 1.35, -23.6,  6.2, "slim",   4.6, 2, 126],
    [-25.8, 1.55, -20.2,  6.4, "olive",  5.0, 2, 127],
    [  0.5, 2.15, -27.2,  6.8, "slim",   5.0, 2, 128],
    [ 20.5, 2.10, -26.5,  6.4, "airy",   4.8, 1, 129],
    [-12.5, 2.15, -26.6,  6.5, "olive",  5.2, 1, 130],
  ];
  for (const [x, y, z, h, kind, spread, stems, seed] of hillsideTrees) {
    g.broadleaf(x, y, z, h, { kind, spread, stems, seed });
  }

  // Iconic purple-flowering hillside Bauhinia / Bougainvillea tree right above the SW terraced entrance (opus01a & opus02a!)
  g.broadleaf(38.4, 0.12, -14.8, 5.4, { kind: "airy", spread: 4.4, stems: 2, seed: 199 });
  for (const [ox, oy, oz, sz, sd] of [
    [0.0, 3.6, 0.0, 1.55, 201], [0.9, 3.2, -0.7, 1.35, 202],
    [-0.9, 3.3, 0.6, 1.40, 203], [0.4, 3.9, 0.7, 1.25, 204], [-0.5, 2.9, -0.8, 1.20, 205],
  ]) {
    g.clump(38.4 + ox, 0.12 + oy, -14.8 + oz, "foxglove", sz, { count: 4, wide: 1.35, tint: [1.18, 0.56, 1.15], seed: sd });
  }

  // Stepped Spanish-stone quarry planter box greenery: lush tropical shrubs, ferns & ornamental grasses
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
    const h = i >= 29 ? 2.8 + (i % 3) * 0.45 : (i === 23 ? 3.2 : 1.7 + (i % 4) * 0.35);
    const kind = i % 5 === 0 ? "airy" : (i % 3 === 0 ? "olive" : "shrub");
    g.broadleaf(x, y, z, h, { kind, spread: h * 0.92, base: 0.16, seed: 300 + i });
    g.fern(x + ((i % 2) ? 0.85 : -0.85), y, z + ((i % 3) - 1) * 0.45, 0.95 + (i % 3) * 0.18, { fronds: 9, seed: 400 + i });
    g.clump(x - ((i % 2) ? 0.75 : -0.75), y, z + 0.35, i % 4 === 0 ? "white" : "grass", 0.72, { count: 3, wide: 1.25, seed: 500 + i });
  }

  // Garden duplex granite planter troughs
  for (const [x, y, z, sd] of [
    [-4.2, GARDEN_Y + 0.64, 15.6, 601], [-2.5, GARDEN_Y + 0.64, 15.6, 602], [-0.8, GARDEN_Y + 0.64, 15.6, 603],
    [ 7.6, GARDEN_Y + 0.64, 15.2, 604], [ 9.2, GARDEN_Y + 0.64, 15.2, 605], [10.8, GARDEN_Y + 0.64, 15.2, 606],
    [-19.2, GARDEN_Y + 0.64, 6.2, 607], [-19.2, GARDEN_Y + 0.64, 8.8, 608],
    [ 29.5, GARDEN_Y + 0.64, 6.8, 609], [ 29.5, GARDEN_Y + 0.64, 9.4, 610],
  ]) {
    g.fern(x, y, z, 0.88, { fronds: 8, seed: sd });
    g.clump(x + 0.3, y, z - 0.15, sd % 2 ? "grass" : "white", 0.68, { count: 3, wide: 1.2, seed: sd + 30 });
  }

  // 3D Rooftop Sky-Terrace Planter Shrubs & Ferns (mounted in roof group so terrain stays 0/0!)
  const gRoof = P.garden({ group: roof, seed: "opus-hk-roof" });
  for (let i = 0; i < roofPlanters.length; i++) {
    const [rx, rz] = roofPlanters[i];
    const ryTop = ROOF_Y + 0.60;
    gRoof.broadleaf(rx, ryTop, rz, 1.35 + (i % 3) * 0.25, { kind: i % 2 ? "shrub" : "olive", spread: 1.55, base: 0.12, seed: 850 + i });
    gRoof.fern(rx + 0.65, ryTop, rz - 0.20, 0.85, { fronds: 8, seed: 880 + i });
    gRoof.clump(rx - 0.65, ryTop, rz + 0.18, "grass", 0.65, { count: 3, wide: 1.15, seed: 900 + i });
  }
  gRoof.plant("roof");

  // Dense multi-tier hillside groundcover, ferns & shrubs blanketing ALL slopes (195°, 150°, 105°, 60°, 15°, entrance verge!)
  // Carefully kept clear of the Stubbs Road tubular railings & driveway pavement!
  const slopeUndergrowth = [
    // Entrance verge behind stone wall & cleanly behind railings (ZERO railing piercing!)
    [39.2, 0.16, -24.2, 701], [39.6, 0.16, -26.4, 702], [48.2, 0.16, -15.2, 704],
    [47.0, 0.16, -13.6, 705], [38.6, 0.16, -19.2, 706],
    // SW & SSE Mount Cameron outer slope face (blankets 195°, 150°, 105° slopes completely!)
    [35.2, 0.85, -29.8, 707], [31.5, 1.25, -31.8, 708], [26.8, 1.45, -32.2, 709],
    [21.2, 1.45, -32.2, 710], [15.0, 1.45, -32.2, 711], [ 8.5, 1.45, -32.0, 712],
    [ 2.0, 1.45, -31.8, 713], [-4.5, 1.45, -31.6, 714], [-11.0, 1.45, -30.8, 715],
    [-17.2, 1.35, -29.6, 716], [-22.8, 1.15, -27.2, 717], [-26.8, 0.95, -23.6, 718],
    // SSE upper berm crest & mid-slope shrubs beneath banyans (zero bare green hills!)
    [34.5, 1.85, -25.8, 719], [30.8, 2.10, -27.8, 720], [26.2, 2.15, -28.6, 721],
    [21.0, 2.15, -28.6, 722], [15.5, 2.15, -28.8, 723], [ 9.5, 2.15, -28.8, 724],
    [ 3.5, 2.15, -28.8, 725], [-2.5, 2.15, -28.8, 726], [-8.5, 2.15, -28.4, 727],
    [ 6.4, 2.12, -30.2, 755], [ 4.2, 2.12, -30.4, 756], [ 8.8, 2.12, -30.2, 757],
    [-14.5, 2.15, -27.6, 728], [-20.0, 2.05, -25.6, 729], [33.0, 1.90, -23.0, 730],
    [27.5, 1.95, -23.2, 731], [19.5, 2.05, -24.5, 732], [ 1.0, 2.10, -25.8, 733],
    [-16.0, 2.05, -25.0, 734], [-24.5, 1.80, -22.2, 735],
    // East (-X) hillside bank outside retaining wall (60° & 15° lush undergrowth!)
    [-31.2, 0.14, -18.0, 736], [-32.6, 0.14, -12.2, 737], [-33.0, 0.14,  -6.2, 738],
    [-32.2, 0.14,  -0.5, 739], [-31.0, 0.14,   6.5, 740], [-29.0, 0.14,  14.2, 741],
    [-26.2, 0.14,  21.5, 742], [-21.0, 0.14,  25.6, 743],
    // Softening low verge ferns & shrubs inside & between NNW and West granite tree pits!
    [-13.0, 0.18, 26.4, 744], [ -5.8, 0.18, 26.5, 745], [  2.2, 0.18, 26.5, 746],
    [ 11.4, 0.18, 26.5, 747], [ 20.2, 0.18, 26.5, 748], [ 29.0, 0.18, 26.5, 749],
    [ 37.8, 0.18, 25.0, 750], [ 44.6, 0.18, 17.5, 751], [ 44.6, 0.18,  9.4, 752],
    [ 44.6, 0.18,  1.0, 753], [ 44.6, 0.18, -7.2, 754],
  ];
  for (const [x, y, z, sd] of slopeUndergrowth) {
    const isVerge = sd >= 744;
    const sh = isVerge ? 1.05 + (sd % 3) * 0.20 : 2.15 + (sd % 3) * 0.55;
    g.broadleaf(x, y, z, sh, { kind: sd % 2 ? "shrub" : "olive", spread: sh * 1.18, base: 0.08, seed: sd });
    g.fern(x + 0.85, y, z + 0.45, isVerge ? 0.88 : 1.35, { fronds: 9, seed: sd + 30 });
    g.clump(x - 0.75, y, z - 0.35, sd % 5 === 0 ? "white" : "grass", isVerge ? 0.65 : 0.95, { count: 4, wide: 1.45, seed: sd + 60 });
  }

  g.plant("hillside");

  // Subtle ambient contact shadows anchoring the monumental transfer pier & arrival lobby steps
  hk.contact(podium, 5.4, GARDEN_Y + 0.02, 6.2, 4.4, 4.4, 0.46);
  hk.contact(podium, 0.4, 3.38, -12.8, 9.8, 4.8, 0.42);

  // =========================================================================
  // 8. LAYERED ARCHITECTURAL NIGHT LIGHTING (opus_hk_night_lights — toggled in night view!)
  //    Main residential interiors already light up suite-by-suite via interiorRoomMat & interiorCoveMat!
  //    Here we add subtle reed uplights, underwater turquoise infinity pool glow & warm lobby accent pools.
  // =========================================================================
  const warmGlowMat = new T.MeshBasicMaterial({
    color: 0xffd794, transparent: true, opacity: 0.75, side: T.DoubleSide, depthWrite: false, toneMapped: false,
  });
  const softAmberMat = new T.MeshBasicMaterial({
    color: 0xffbe6b, transparent: true, opacity: 0.48, side: T.DoubleSide, depthWrite: false, toneMapped: false,
  });
  const reedGlowMat = new T.MeshBasicMaterial({
    color: 0x86e8cf, transparent: true, opacity: 0.24, side: T.DoubleSide, depthWrite: false, toneMapped: false,
  });
  const poolGlowMat = new T.MeshBasicMaterial({
    color: 0x3ad5e6, transparent: true, opacity: 0.50, depthWrite: false, toneMapped: false,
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

  // Underwater glowing turquoise infinity pools
  for (const poly of [EAST_POOL_POLY, WEST_POOL_POLY]) {
    addPolyDeck(nightGroup, poly, GARDEN_Y + 0.48, GARDEN_Y + 0.52, poolGlowMat);
  }
  // Warm illuminated SSE Arrival Porte-Cochere foyer, Petal 3 porch, SW conservatory & Stubbs Rd guardroom!
  addBox(nightGroup, 0.4, 5.45, -10.4, 7.6, 3.8, 1.8, softAmberMat);
  addBox(nightGroup, 3.8, 6.80,  2.8, 5.0, 4.4, 0.8, warmGlowMat, deg(8));
  addBox(nightGroup, 17.5, 6.20, -2.50, 3.6, 3.4, 4.6, softAmberMat, -deg(12));
  addBox(nightGroup, 41.2, 2.20, -20.8, 3.1, 1.3, 2.7, softAmberMat, -deg(48));
};
