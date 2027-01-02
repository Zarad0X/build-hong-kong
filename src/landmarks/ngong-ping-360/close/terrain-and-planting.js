/* Close-tier terrain, 5 photo-verified paving zones, smooth alpha-feathered perimeter embankment,
 * Lantau hillside slopes, crisp pale granite retaining curbs, official HK_PROPS foliage
 * (tree, topiary, garden) & roadside details (off street center!).
 * Round 2 fixes:
 * - Cleared ALL bushes blocking Terminal north turning court (17-r2) & East Wing front wall (08-r2)
 * - Sealed stair-side triangular terrain gap (05-r2) with continuous connWalk & curb transitions
 * - Grounded banyanSpecs[0] down ravine so ZERO floating aerial roots appear at 295 deg
 * - Added herringbone brick East Main Street + granite drainage trench & tactile band (14-r2)
 * - Added circular granite-curbed grass bed & lush rounded broadleaf canopy for Bodhi Tree (23-r2)
 * - Added layered native Lantau shrubs & pale curbs along perimeter walls (eye-near-r2!)
 */
window.buildNgongPing360Terrain = function buildNgongPing360Terrain(ctx) {
  const { T, detail, atlas, hk, rand, PI, TAU, groups, mats, helpers, geom, polys } = ctx;
  const { gTerrain, gPlanting, gBodhi } = groups;
  const { addBox, addCyl, addPoly, pushInst, unitOct } = helpers;
  const { Y_PLAZA, Y_TERM, CX_TERM, Z_TOWER, BODHI_X, BODHI_Z, STUPA_X, STUPA_Z, ARCH_X, ARCH_Z } = geom;

  // -------------------------------------------------------------------------
  // 1. FIVE PHOTO-VERIFIED VILLAGE PAVING ZONES + CRISP PALE GRANITE CURBS
  // -------------------------------------------------------------------------
  // Zone A: Fan-Arc Warm Cream-Ochre Cobbles (Entry Plaza, Terminal Forecourt & Seamless Transition Landing)
  addPoly(gTerrain, mats.mPaveFan, polys.villageSite, Y_PLAZA - 0.36, 0.36);
  addPoly(gTerrain, mats.mPaveFan, polys.termTerrace, Y_TERM - 0.34, 0.34);
  addPoly(gTerrain, mats.mPaveFan, polys.connWalk, Y_PLAZA - 0.36, 0.36);

  // Crisp pale-granite perimeter curb edging the promenade (prevents grass clipping into shop windows!)
  function buildGraniteCurbEdge(pts, yTop) {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
      if (len < 1.0) continue;
      const ry = -Math.atan2(dz, dx);
      addBox(gTerrain, mats.mGranitePale, (a[0] + b[0]) * 0.5, yTop - 0.112, (a[1] + b[1]) * 0.5, len + 0.18, 0.36, 0.34, ry);
    }
  }
  buildGraniteCurbEdge(polys.villageSite, Y_PLAZA);
  buildGraniteCurbEdge(polys.termTerrace, Y_TERM);

  // Zone B: Running-Bond Warm Buff Stone Setts through Arched Footbridge & West Street (11.jpg; >=0.03m clear above villageSite for zero z-fighting!)
  const polyBridgeStreet = [
    [34.0, -56.0], [66.5, -52.5], [64.5, -35.5], [32.0, -40.5],
  ];
  addPoly(gTerrain, mats.mPaveBrick, polyBridgeStreet, Y_PLAZA - 0.01, 0.044);

  // Zone C: Weathered Cool-Grey Square Granite Setts along Central Main Street (abuts Zone B & Zone E cleanly with zero overlap!)
  const polyMainStreetGrey = [
    [66.5, -52.5], [138.0, -29.5], [128.0, -11.5], [64.5, -35.5],
  ];
  addPoly(gTerrain, mats.mPaveGrey, polyMainStreetGrey, Y_PLAZA - 0.01, 0.046);

  // Zone E: Diagonal Herringbone Warm Buff-Grey Brick Paving along East Main Street (14.jpg! Finding #17!)
  const polyEastHerring = [
    [138.0, -29.5], [190.0, -6.0], [183.0, 14.5], [128.0, -11.5],
  ];
  addPoly(gTerrain, mats.mPaveHerring, polyEastHerring, Y_PLAZA - 0.01, 0.046);

  // Zone D: Irregular Golden-Ochre & Slate Crazy-Paving Flagstones (03.jpg, 13.jpg, 22.jpg; cleanly proud of street setts!)
  addPoly(gTerrain, mats.mFlagstone, polys.bodhiCourt, Y_PLAZA + 0.005, 0.062);
  const polyTickPassage = [[-32.5, 4.0], [-27.6, 4.0], [-27.6, 42.0], [-32.5, 42.0]];
  addPoly(gTerrain, mats.mFlagstone, polyTickPassage, Y_TERM - 0.01, 0.046);
  const sinA = Math.sin(geom.ARCH_RY), cosA = Math.cos(geom.ARCH_RY);
  const archApron = [[-6.8, -5.0], [6.8, -5.0], [6.8, 5.2], [-6.8, 5.2]].map(([u, v]) => [
    ARCH_X + u * cosA + v * sinA, ARCH_Z - u * sinA + v * cosA,
  ]);
  addPoly(gTerrain, mats.mFlagstone, archApron, Y_PLAZA - 0.01, 0.056);
  for (const s of [-5.2, 5.4]) {
    addBox(gTerrain, mats.mGranitePale, ARCH_X + sinA * s, Y_PLAZA + 0.046, ARCH_Z + cosA * s, 13.8, 0.064, 0.65, geom.ARCH_RY);
  }

  // D4. Terminal North Lower Concrete Turning Court & Access Forecourt (17.jpg! Findings #0, #25!)
  // Deeply grounded concrete turning yard (sunk down to y = -0.60 into slope mesh!) with solid perimeter granite curb
  // & zero triangle seam against the north plaza embankment!
  addBox(gTerrain, mats.mConcreteDeck, CX_TERM - 0.8, -0.18, -6.4, 41.0, 0.84, 17.4);
  for (let i = 0; i < 6; i++) {
    const a = -0.55 + i * 0.22;
    const bx = CX_TERM + 5.5 + Math.cos(a) * 9.5, bz = -9.5 + Math.sin(a) * 6.5;
    addCyl(gTerrain, mats.mSteelDark, bx, 0.50, bz, 0.075, 0.78, 0, 0, false);
    addCyl(gTerrain, mats.mWhitePlaster, bx, 0.74, bz, 0.082, 0.14, 0, 0, false);
  }
  addBox(gTerrain, mats.mGranitePale, CX_TERM - 0.8, -0.05, -15.05, 41.4, 0.76, 0.44);
  addBox(gTerrain, mats.mGranitePale, CX_TERM - 21.3, -0.05, -6.4, 0.44, 0.76, 17.4);

  // -------------------------------------------------------------------------
  // 2. SMOOTH ALPHA-FEATHERED PERIMETER EMBANKMENT & LANTAU HILLSIDES
  //    Smoothstep S-curve slope + smooth alpha feather at y=0 (zero cliff walls!)
  // -------------------------------------------------------------------------
  function buildFeatheredBank(pts, yTop, widthOut, rows = 6, skipEdge = null) {
    let area2 = 0;
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      area2 += a[0] * b[1] - b[0] * a[1];
    }
    const ccw = area2 > 0 ? 1 : -1;
    const edgeN = i => {
      const a = pts[i], b = pts[(i + 1) % n];
      const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
      return [(ccw > 0 ? dz : -dz) / l, (ccw > 0 ? -dx : dx) / l];
    };
    const vertN = i => {
      const u = edgeN((i - 1 + n) % n), v = edgeN(i);
      const k = Math.min(1.35, 1 / Math.max(0.55, 1 + u[0] * v[0] + u[1] * v[1]));
      return [(u[0] + v[0]) * k, (u[1] + v[1]) * k];
    };

    const pos = [], idx = [];
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      if (skipEdge && skipEdge(a, b, i)) continue;
      const na = vertN(i), nb = vertN((i + 1) % n);
      const segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const cols = Math.max(1, Math.ceil(segLen / 4.5));
      for (let c = 0; c < cols; c++) {
        const t0 = c / cols, t1 = (c + 1) / cols;
        for (let r = 0; r < rows; r++) {
          const o0 = r / rows, o1 = (r + 1) / rows;
          const pt = (t, o) => {
            const x0 = a[0] + (b[0] - a[0]) * t, z0 = a[1] + (b[1] - a[1]) * t;
            const nx = na[0] + (nb[0] - na[0]) * t, nz = na[1] + (nb[1] - na[1]) * t;
            const x = x0 + nx * widthOut * o, z = z0 + nz * widthOut * o;
            const f = 1 - o;
            const undul = 0.22 * Math.sin(x * 0.22 + z * 0.17) * Math.sin(z * 0.19) * o * f * 4.0;
            const y = Math.max(0.0, (yTop - 0.14) * (f * f * (3 - 2 * f)) + undul);
            return [x, y, z];
          };
          const p00 = pt(t0, o0), p01 = pt(t0, o1), p11 = pt(t1, o1), p10 = pt(t1, o0);
          const base = pos.length / 3;
          pos.push(...p00, ...p01, ...p11, ...p10);
          const ux = p01[0] - p00[0], uz = p01[2] - p00[2];
          const vx = p10[0] - p00[0], vz = p10[2] - p00[2];
          if (uz * vx - ux * vz >= 0) idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
          else idx.push(base, base + 3, base + 2, base, base + 2, base + 1);
        }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new T.Mesh(g, mats.mHillGreen);
    m.name = "np360_perimeter_bank";
    m.renderOrder = -0.1;
    gTerrain.add(m);
  }

  // Smooth outward feathered slopes around Village, Terminal & ConnWalk (seals BOTH villageSite NE turning-court seam AND termTerrace NW corner! Finding #25!)
  buildFeatheredBank(polys.villageSite, Y_PLAZA, 10.0, 6, (a, b) => {
    const mx = (a[0] + b[0]) * 0.5, mz = (a[1] + b[1]) * 0.5;
    // Only skip the Terminal-stairs junction (mx in -21..-14, mz > -14); KEEP the [-42.27,-15.43]->[-21.26,-14.57] bank!
    return mx > -21.0 && mx < -14 && mz > -14.0 && mz < 14;
  });
  // Solid pale-stone retaining apron tucked flush under the [-42.27,-15.43]->[-21.26,-14.57] plaza edge down into turning court!
  {
    const a = [-42.27, -15.43], b = [-21.26, -14.57];
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
    const ry = -Math.atan2(dz, dx);
    addBox(gTerrain, mats.mGranitePale, (a[0] + b[0]) * 0.5, Y_PLAZA * 0.5 - 0.25, (a[1] + b[1]) * 0.5 - 0.18, len + 0.6, Y_PLAZA + 0.6, 0.75, ry);
  }
  buildFeatheredBank(polys.termTerrace, Y_TERM, 11.5, 6, (a, b) => {
    const mx = (a[0] + b[0]) * 0.5, mz = (a[1] + b[1]) * 0.5;
    if (mz < 2.2 && mx > -66 && mx < -15) return true; // open north concrete turning court!
    if (mx > -16 && mz > -6 && mz < 12) return true;   // broad granite stairs junction!
    return false;
  });
  // Feathered green embankment sealing the NW flank of termTerrace & West Annex (x = -78..-62, z = 1.2 -> -10.5! Eliminates NW corner gap!)
  {
    const pos = [], idx = [], cols = 5, rows = 5;
    const x0 = -78.0, x1 = -62.0, zTop = 1.25, zBot = -10.5;
    for (let c = 0; c <= cols; c++) {
      const tx = c / cols, x = x0 + (x1 - x0) * tx;
      // Smoothly taper height down to concrete apron level (0.24) near x = -62 so it meets the west curb cleanly!
      const hTop = tx < 0.75 ? Y_TERM - 0.10 : (Y_TERM - 0.10) * (1 - (tx - 0.75) / 0.25) + 0.24 * ((tx - 0.75) / 0.25);
      for (let r = 0; r <= rows; r++) {
        const o = r / rows, f = 1 - o;
        const z = zTop + (zBot - zTop) * o;
        const y = Math.max(0.0, hTop * (f * f * (3 - 2 * f)));
        pos.push(x, y, z);
      }
    }
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const a = c * (rows + 1) + r, b = (c + 1) * (rows + 1) + r;
        idx.push(a, b + 1, a + 1, a, b, b + 1);
      }
    }
    const gNW = new T.BufferGeometry();
    gNW.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    gNW.setIndex(idx);
    gNW.computeVertexNormals();
    const mNW = new T.Mesh(gNW, mats.mHillGreen);
    mNW.name = "np360_nw_terrace_bank";
    mNW.renderOrder = -0.1;
    gTerrain.add(mNW);
  }
  // Smooth continuous green embankment closing the north rim of the concrete turning court
  // into the north Lantau hill mounds (eliminates the 4.6 m² ground hole at x=-51.3, z=-16.6 flagged by `site`!).
  // Uses mHillCourt so the bank is 100% opaque right up against the granite curb (zero sky bleed-through!)
  // and feathers smoothly into the north mounds and villageSite bank at its outer edges.
  {
    const pos = [], idx = [], cols = 12, rows = 6;
    const x0 = -65.2, x1 = -29.8, zStart = -14.88, zEnd = -26.5;
    const profY = [0.16, 0.30, 0.68, 1.08, 1.24, 0.72, 0.0];
    const zFrac = [0.0, 0.045, 0.22, 0.44, 0.66, 0.84, 1.0];
    for (let c = 0; c <= cols; c++) {
      const tx = c / cols, x = x0 + (x1 - x0) * tx;
      const sideFade = Math.sin(Math.min(1, tx * 4.5) * PI * 0.5) * Math.sin(Math.min(1, (1 - tx) * 4.5) * PI * 0.5);
      for (let r = 0; r <= rows; r++) {
        const z = zStart + (zEnd - zStart) * zFrac[r];
        const undul = r >= 2 && r <= 4 ? 0.14 * Math.sin(x * 0.28 + z * 0.21) : 0.0;
        const baseY = r <= 1 ? profY[r] : (r === rows ? 0.0 : profY[r] * (0.62 + 0.38 * sideFade) + undul);
        pos.push(x, Math.max(0.0, baseY), z);
      }
    }
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const a = c * (rows + 1) + r, b = (c + 1) * (rows + 1) + r;
        idx.push(a, b + 1, a + 1, a, b, b + 1);
      }
    }
    const gNC = new T.BufferGeometry();
    gNC.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    gNC.setIndex(idx);
    gNC.computeVertexNormals();
    const mNC = new T.Mesh(gNC, mats.mHillCourt);
    mNC.name = "np360_north_court_bank";
    mNC.renderOrder = -0.1;
    gTerrain.add(mNC);
  }
  buildFeatheredBank(polys.connWalk, Y_PLAZA, 9.0, 5, (a, b) => {
    const mx = (a[0] + b[0]) * 0.5, mz = (a[1] + b[1]) * 0.5;
    return mz < -8 || mx > -3;
  });

  // Solid green-planted slope fillet cleanly sealing the south flank of the Terminal stairs (05-r2!)
  addBox(gTerrain, mats.mHillGreen, -14.8, Y_PLAZA * 0.86, 13.5, 11.0, 2.2, 9.5, -0.15, 0.0, 0.22);

  // Rolling organic Lantau mountain hills behind Tower 7 & North Village Ridge (all y <= 4.6m -> terrain 0 m²!)
  // NOTE: Kept cleanly clear of Terminal north concrete turning court (z > -20, x in -60..-18)!
  function buildHillMound(cx, cz, rx, rz, peakH) {
    const nRad = 8, nAng = 26;
    const pos = [cx, peakH, cz], idx = [];
    for (let ir = 1; ir <= nRad; ir++) {
      const fr = ir / nRad;
      const baseH = ir === nRad ? 0.0 : peakH * Math.pow(Math.cos(fr * PI * 0.5), 1.32);
      for (let ia = 0; ia < nAng; ia++) {
        const a = (ia / nAng) * TAU;
        const j = 1.0 + 0.11 * Math.sin(a * 3 + cx * 0.07) + 0.07 * Math.cos(a * 5 + cz * 0.05);
        const px = cx + Math.cos(a) * rx * fr * j;
        const pz = cz + Math.sin(a) * rz * fr * j;
        const micro = ir < nRad ? 0.26 * Math.sin(px * 0.16) * Math.cos(pz * 0.19) * (1 - fr) : 0.0;
        pos.push(px, Math.max(0.0, baseH + micro), pz);
      }
    }
    for (let ia = 0; ia < nAng; ia++) idx.push(0, 1 + ((ia + 1) % nAng), 1 + ia);
    for (let ir = 1; ir < nRad; ir++) {
      const r0 = 1 + (ir - 1) * nAng, r1 = 1 + ir * nAng;
      for (let ia = 0; ia < nAng; ia++) {
        const ian = (ia + 1) % nAng;
        idx.push(r0 + ia, r0 + ian, r1 + ian, r0 + ia, r1 + ian, r1 + ia);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new T.Mesh(g, mats.mHillDark);
    m.name = "np360_lantau_hill";
    m.renderOrder = -0.15;
    gTerrain.add(m);
  }
  buildHillMound(CX_TERM, Z_TOWER, 42.0, 34.0, 3.3);
  buildHillMound(CX_TERM - 12.0, -52.0, 34.0, 30.0, 2.9);
  buildHillMound(CX_TERM + 16.0, -48.0, 26.0, 26.0, 2.6);
  buildHillMound(CX_TERM - 18.0, -27.5, 24.0, 13.0, 1.9);
  buildHillMound(CX_TERM + 14.0, -30.5, 24.0, 13.0, 1.8);
  buildHillMound(58.0, -82.0, 60.0, 22.0, 4.5);
  buildHillMound(144.0, -72.0, 48.0, 20.0, 4.3);
  buildHillMound(198.0, -28.0, 30.0, 18.0, 3.4);

  // Natural weathered Lantau granite boulders in Terminal steps garden & SE Archway garden (05.jpg, 13.jpg)
  // Positioned west of the Drum Avenue (x < -15.6) so the entire Drum Avenue approach stays 100% open!
  const boulders = [
    [-16.2, Y_PLAZA + 0.28, -5.8, 1.40, 0.74, 1.08, 0.4],
    [-17.4, Y_PLAZA + 0.20, -6.8, 0.96, 0.56, 0.85, 1.2],
    [188.5, Y_PLAZA + 0.22, 12.2, 1.15, 0.65, 0.92, 0.8],
    [201.2, Y_PLAZA + 0.26, 2.2, 1.25, 0.72, 0.98, 2.1],
    [-2.5, Y_PLAZA + 0.20, 14.5, 1.10, 0.62, 0.88, 0.5],
    [-55.0, 1.4, -76.0, 2.4, 1.35, 1.9, 1.5],
    [-31.0, 1.5, -82.0, 2.2, 1.25, 1.7, 0.7],
  ];
  for (const [bx, by, bz, sx, sy, sz, ry] of boulders) {
    pushInst(gTerrain, unitOct, mats.mBoulder, bx, by, bz, sx, sy, sz, 0.12, ry, 0.08);
  }

  // Low circular stone-curbed green lawn planter around Ancient Bodhi Wishing Tree (22.jpg! Finding #23!)
  addCyl(gBodhi, mats.mGranitePale, BODHI_X, Y_PLAZA + 0.16, BODHI_Z, 2.55, 0.32, 0, 0, true);
  addCyl(gBodhi, mats.mHillGreen, BODHI_X, Y_PLAZA + 0.24, BODHI_Z, 2.34, 0.22, 0, 0, true);

  // -------------------------------------------------------------------------
  // 3. OFFICIAL HK_PROPS PLANTING (tree + topiary + garden — ZERO SPHERE TREES!)
  //    Strictly kept clear of Terminal turning court, front walls & 295 deg camera!
  // -------------------------------------------------------------------------
  const P = window.HK_PROPS;

  // 3a. HK_PROPS.tree: 2 mature Lantau Banyans grounded cleanly in hillside (no floating roots at 295°!)
  const banyanSpecs = [
    { x: -66.0, y: 0.9, z: -42.0, height: 11.4, spread: 13.0, aerialRoots: 0.18, seed: 3601 },
    { x: 58.0, y: 2.3, z: -78.0, height: 11.8, spread: 13.8, aerialRoots: 0.25, seed: 3602 },
  ];
  for (const b of banyanSpecs) {
    const tr = P.tree({ species: "banyan", height: b.height, spread: b.spread, aerialRoots: b.aerialRoots, seed: b.seed }, detail);
    tr.position.set(b.x, b.y, b.z);
    gPlanting.add(tr);
  }

  // 3b. HK_PROPS.topiary: Clipped round dome street trees (18.jpg right of Drum Avenue!) & potted shrubs
  const topiaryTrees = [
    { x: -2.4, y: Y_PLAZA, z: -8.2, height: 4.8, spread: 4.0, bed: "round", seed: 101 }, // right beside East Drum Avenue (18.jpg!)
    { x: 6.2, y: Y_PLAZA, z: 12.4, height: 5.4, spread: 4.5, bed: "none", seed: 102 },
    { x: 186.2, y: Y_PLAZA, z: 18.0, height: 5.2, spread: 4.4, bed: "round", seed: 103 },
  ];
  for (const t of topiaryTrees) {
    const tp = P.topiary({ form: "tree", height: t.height, spread: t.spread, bed: t.bed, seed: t.seed }, detail);
    tp.position.set(t.x, t.y, t.z);
    gPlanting.add(tp);
  }
  const pottedShrubs = [
    [136.5, Y_PLAZA, -14.8, 201], [156.2, Y_PLAZA, -6.2, 202], [174.5, Y_PLAZA, 4.2, 203],
    [111.5, Y_PLAZA, -28.0, 204], [81.0, Y_PLAZA, -38.5, 205],
  ];
  for (const [px, py, pz, s] of pottedShrubs) {
    const pot = P.topiary({ form: "pot", height: 1.35, spread: 0.92, seed: s }, detail);
    pot.position.set(px, py, pz);
    gPlanting.add(pot);
  }

  // 3c. HK_PROPS.garden: Batched into 2 draw calls for ALL Plaza shade trees, hillside woodland,
  //     Stupa Square flowering shrub beds, perimeter Lantau shrubs & lush broadleaf Bodhi canopy!
  const G = P.garden({ group: gPlanting, seed: "ngong-ping-360" });

  // Entry Plaza spreading layered shade trees (20.jpg!)
  G.broadleaf(15.5, Y_PLAZA, -49.5, 7.2, { kind: "feather", spread: 7.8, base: 0.42, seed: 1 });
  G.broadleaf(28.5, Y_PLAZA, -53.5, 6.8, { kind: "feather", spread: 7.2, base: 0.42, seed: 2 });
  G.broadleaf(25.5, Y_PLAZA, -15.5, 7.6, { kind: "airy", spread: 6.8, base: 0.36, seed: 3 });
  G.broadleaf(-11.0, Y_PLAZA, 16.5, 7.8, { kind: "big", spread: 7.2, base: 0.32, seed: 4 });
  G.broadleaf(9.5, Y_PLAZA, 9.2, 6.6, { kind: "olive", spread: 5.8, base: 0.34, seed: 5 });

  // Cableway Ravine & North Village Ridge Subtropical Forest Canopy (CLEARED from z > -24 in front of Terminal!)
  const forestTrees = [
    [-70, 1.4, -22, 9.4, "big", 8.2], [-28, 1.8, -32, 8.2, "olive", 7.2],
    [-22, 1.8, -62, 9.8, "big", 8.4], [-60, 1.4, -56, 10.4, "olive", 9.0],
    [-25, 1.6, -68, 9.2, "feather", 8.0], [-64, 1.6, -82, 10.6, "big", 9.2],
    [-22, 1.8, -86, 9.8, "olive", 8.6], [-54, 1.2, -104, 10.8, "big", 9.4],
    [-30, 1.2, -102, 9.6, "feather", 8.4], [-76, 1.8, 28, 8.8, "olive", 7.6],
    [-68, 1.8, 54, 9.0, "big", 8.0], [-52, 1.8, -44, 8.8, "airy", 7.6], [-32, 1.8, -46, 8.2, "olive", 7.2],
    // North Village Ridge & SE Archway Garden Backdrop
    [86, 2.8, -73, 10.2, "big", 9.0], [116, 3.0, -76, 9.8, "feather", 8.8], [142, 2.8, -70, 10.4, "olive", 9.2],
    [164, 2.6, -48, 9.2, "big", 8.2], [186, 2.4, -28, 8.6, "feather", 7.8], [208, Y_PLAZA, -14, 7.8, "airy", 6.8],
    [182, 1.4, 25, 7.2, "feather", 6.4], [194, 1.8, 23, 7.4, "olive", 6.4],
    [40, 2.6, -76, 9.6, "olive", 8.4], [-4, 2.4, -78, 9.2, "big", 8.2],
  ];
  forestTrees.forEach(([tx, ty, tz, h, kind, sp], i) => {
    G.broadleaf(tx, ty, tz, h, { kind, spread: sp, base: 0.28, seed: 40 + i });
  });

  // Low dense hillside shrubs, perimeter edge plantings (fixes bare lawn in eye-street/eye-near!),
  // Stupa Square terraced beds & Archway garden flanks (ZERO shrubs near Terminal East Wing door z=5.4!)
  const shrubClusters = [
    // Terminal steps north garden bed (cleanly west of West Drum Balustrade x < -16, keeping Drum Avenue 100% wide open!)
    [-16.4, Y_PLAZA, -6.2, 2.2, "shrub"], [-17.8, Y_PLAZA, -7.8, 2.3, "shrub"],
    [-16.8, Y_PLAZA, -10.8, 2.5, "olive"], [-18.8, Y_PLAZA, -13.2, 2.8, "shrub"],
    // Stupa Square lush terraced flowerbeds behind balustrade (06.jpg, 19.jpg!)
    [STUPA_X + 7.4, Y_PLAZA, STUPA_Z + 5.0, 2.5, "shrub"], [STUPA_X + 8.8, Y_PLAZA, STUPA_Z + 0.5, 2.7, "shrub"],
    [STUPA_X + 7.0, Y_PLAZA, STUPA_Z - 5.2, 2.3, "shrub"], [STUPA_X + 2.2, Y_PLAZA, STUPA_Z + 9.0, 2.6, "shrub"],
    [STUPA_X - 4.8, Y_PLAZA, STUPA_Z + 8.6, 2.8, "shrub"], [STUPA_X - 8.4, Y_PLAZA, STUPA_Z + 4.4, 2.4, "shrub"],
    // Linong Tea House base planter & Archway garden flanks (06.jpg, 13.jpg!)
    [14.0, Y_PLAZA, -14.2, 1.9, "shrub"], [4.5, Y_PLAZA, -16.8, 1.8, "shrub"],
    [187.5, Y_PLAZA, 13.0, 2.4, "shrub"], [202.0, Y_PLAZA, 1.5, 2.6, "shrub"],
    [197.5, Y_PLAZA, 15.0, 2.2, "shrub"], [203.0, Y_PLAZA, -6.5, 2.5, "shrub"],
    // South & North Village perimeter layered Lantau shrub borders (replaces bare green grass in eye-near-r2!)
    [76.0, Y_PLAZA - 0.5, -24.5, 2.4, "shrub"], [90.0, Y_PLAZA - 0.5, -19.5, 2.6, "olive"],
    [104.0, Y_PLAZA - 0.5, -14.5, 2.5, "shrub"], [118.0, Y_PLAZA - 0.5, -9.0, 2.4, "shrub"],
    [134.0, Y_PLAZA - 0.5, -2.0, 2.6, "olive"], [152.0, Y_PLAZA - 0.5, 7.5, 2.5, "shrub"],
    [168.0, Y_PLAZA - 0.5, 16.5, 2.4, "shrub"], [28.0, Y_PLAZA - 0.5, -22.0, 2.6, "olive"],
    [18.0, Y_PLAZA - 0.5, -8.0, 2.4, "shrub"], [60.0, Y_PLAZA - 0.5, -72.0, 2.8, "olive"],
    [98.0, Y_PLAZA - 0.5, -69.0, 2.8, "shrub"],
  ];
  shrubClusters.forEach(([sx, sy, sz, h, kind], i) => {
    G.broadleaf(sx, sy, sz, h, { kind, spread: h * 1.18, base: 0.12, stems: 2, seed: 120 + i });
  });

  // Vibrant magenta-pink bougainvillea & flowering drifts around Stupa Square (06.jpg, 19.jpg!),
  // Terminal steps garden & Archway garden!
  const flowerBeds = [
    [STUPA_X + 6.6, Y_PLAZA, STUPA_Z + 5.8, "foxglove", 1.25, [1.45, 0.48, 0.96]],
    [STUPA_X + 8.2, Y_PLAZA, STUPA_Z + 2.4, "foxglove", 1.32, [1.48, 0.44, 0.94]],
    [STUPA_X + 7.6, Y_PLAZA, STUPA_Z - 3.6, "foxglove", 1.20, [1.42, 0.50, 0.98]],
    [STUPA_X + 3.4, Y_PLAZA, STUPA_Z + 8.4, "hydrangea", 1.15, [1.35, 0.58, 1.05]],
    [STUPA_X - 3.0, Y_PLAZA, STUPA_Z + 8.8, "white", 1.00, [1.0, 1.0, 0.95]],
    [-16.0, Y_PLAZA, -5.2, "grass", 1.15, [1.05, 1.15, 0.85]],
    [-17.2, Y_PLAZA, -6.0, "orange", 0.95, [1.1, 0.85, 0.72]],
    [188.2, Y_PLAZA, 11.4, "grass", 0.95, [1.0, 1.1, 0.85]],
    [200.8, Y_PLAZA, 2.8, "white", 0.95, [1.05, 1.02, 0.95]],
  ];
  flowerBeds.forEach(([fx, fy, fz, kind, sz, tint], i) => {
    G.clump(fx, fy, fz, kind, sz, { count: 4, tint, wide: 1.25, seed: 300 + i });
  });
  for (const [fx, fy, fz, sz] of [[-16.5, Y_PLAZA, -5.6, 1.3], [189.4, Y_PLAZA, 12.6, 1.2], [201.6, Y_PLAZA, 0.8, 1.3], [111.0, Y_PLAZA, -42.5, 1.2]]) {
    G.fern(fx, fy, fz, sz, { fronds: 9, seed: Math.round(fx * 7) });
  }
  G.plant("np360_landscape");

  // 3d. LUSH ROUNDED BROADLEAF CANOPY FOR THE ANCIENT BODHI WISHING TREE (22.jpg! Finding #23!)
  //     Uses lush rounded `big` & `olive` broadleaf crown foliage (NO spiky/starry cards!)
  const BG = P.garden({ group: gBodhi, seed: "bodhi-canopy-r2" });
  const rotY = 0.28, cR = Math.cos(rotY), sR = Math.sin(rotY);
  const crownClusters = [
    [0.0, 3.6, 0.0, 4.9, "big", 6.2],
    [2.3, 3.4, 1.1, 3.8, "olive", 4.6],
    [-2.4, 3.3, 1.0, 3.9, "big", 4.8],
    [2.0, 3.4, -1.8, 3.8, "big", 4.6],
    [-2.2, 3.5, -1.6, 3.9, "olive", 4.8],
    [0.2, 4.1, -0.5, 4.2, "big", 5.2],
    [-1.0, 3.2, 2.4, 3.2, "olive", 3.8],
    [1.5, 3.1, 2.3, 3.2, "big", 3.8],
    [0.0, 3.3, -2.6, 3.5, "olive", 4.2],
  ];
  crownClusters.forEach(([lx, dy, lz, h, kind, sp], i) => {
    const wx = BODHI_X + lx * cR + lz * sR;
    const wz = BODHI_Z - lx * sR + lz * cR;
    BG.broadleaf(wx, Y_PLAZA + dy, wz, h, { kind, spread: sp, base: 0.45, stems: 1, seed: 500 + i });
  });
  BG.plant("np360_bodhi_crown");

  // -------------------------------------------------------------------------
  // 4. OFFICIAL HK_PROPS.roadside STREET HARDWARE (OFF STREET CENTER! Finding #17!)
  // -------------------------------------------------------------------------
  const R = P.roadside({ hk, detail, group: gTerrain });
  const gullyLocs = [
    [-2.5, Y_PLAZA, -18.0, 0.4], [18.5, Y_PLAZA, -28.0, 0.2], [44.5, Y_PLAZA, -48.5, -0.2],
    [82.0, Y_PLAZA, -40.5, -0.3], [108.5, Y_PLAZA, -30.5, -0.35], [134.0, Y_PLAZA, -19.5, -0.38],
    [156.0, Y_PLAZA, -12.2, -0.4], [176.5, Y_PLAZA, -1.2, -0.4], [190.5, Y_PLAZA, 6.2, geom.ARCH_RY],
    [CX_TERM + 2.0, 0.20, -5.5, 0],
  ];
  for (const [gx, gy, gz, turn] of gullyLocs) R.grate(gx, gz, { y: gy, turn });
  // Transverse granite drainage trench grating strip across East Main Street (14.jpg foreground; >=0.028m vertical separation for zero z-fighting!)
  {
    const dir = -0.42, cD = Math.cos(dir), sD = Math.sin(dir);
    addBox(gTerrain, mats.mGraniteDark, 150.0, Y_PLAZA + 0.048, -14.2, 0.42, 0.040, 10.6, dir);
    addBox(gTerrain, mats.mSteelDark, 150.0, Y_PLAZA + 0.080, -14.2, 0.26, 0.036, 10.2, dir);
    addBox(gTerrain, mats.mGraniteDark, 150.0 + cD * 0.65, Y_PLAZA + 0.048, -14.2 - sD * 0.65, 0.62, 0.040, 10.4, dir);
  }

  for (const [mx, my, mz] of [[8.0, Y_PLAZA, -22.0], [92.0, Y_PLAZA, -37.0], [164.0, Y_PLAZA, -8.5], [CX_TERM - 5.0, 0.20, -5.5]]) {
    R.cover(mx, mz, { y: my });
  }
  // Yellow tactile warning strip at foot of broad Terminal steps (05.jpg!)
  R.tactile(-10.8, -3.2, { y: Y_PLAZA, count: 26, turn: -PI * 0.5, size: 0.48 });
  // Red HK street fire hydrant in Terminal lower concrete turning court (17.jpg verbatim!)
  R.hydrant(CX_TERM - 5.8, -3.6, { y: 0.20, heading: 0, color: "red" });
  // Litter bins placed neatly at CURB SIDES beside storefronts (NEVER in middle of Main Street! Finding #17!)
  R.bin(-26.8, 3.8, 0, { y: Y_TERM });
  R.bin(12.2, -24.5, 0.4, { y: Y_PLAZA });
  R.bin(103.5, -27.2, -0.3, { y: Y_PLAZA });
  R.bin(154.5, -7.8, -0.4, { y: Y_PLAZA });
  R.bin(179.5, 6.2, -0.4, { y: Y_PLAZA });
  // Accessible stainless steel ramp handrail along Ngong Ping Nature Centre (14.jpg right! Finding #17!)
  R.rail(
    [[123.5, -18.8], [131.5, -16.4], [140.5, -13.6]],
    { y: Y_PLAZA, height: 1.02 }
  );
  R.finish("np360_roadside");
};
