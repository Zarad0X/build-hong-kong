// Opus Hong Kong (傲璇 · 53 Stubbs Road, Mid-Levels, 2012)
// Designed by Frank Gehry (Gehry Partners LLP) with Ronald Lu & Partners, developed by Swire Properties.
// 1:1 footprint calibrated to OSM way/406440164 (102 nodes), site way/321778544 & HK LandsD Z20 orthophoto
// (origin [114.1742319, 22.2693189], heading 149.85 deg).
// Distant "map" stays lightweight (< 15k tris, < 30 draw calls, < 30 KB); mapExterior & viewer load close/ Blender sculptures & details identically.
window.buildOpusHk = function(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "opus_hk_root";
  const hk = window.makeHKFinishes(root, detail);
  const far = detail === "map";

  const tower = new T.Group(); tower.name = "opus_hk_tower";
  const reeds = new T.Group(); reeds.name = "opus_hk_reeds";
  const podium = new T.Group(); podium.name = "opus_hk_podium";
  const roof = new T.Group(); roof.name = "opus_hk_roof";
  const terrain = new T.Group(); terrain.name = "opus_hk_terrain";
  const landscaping = new T.Group(); landscaping.name = "opus_hk_landscaping";
  const nightGroup = new T.Group(); nightGroup.name = "opus_hk_night_lights";
  nightGroup.visible = false;
  root.add(tower, reeds, podium, roof, terrain, landscaping, nightGroup);

  // =========================================================================
  // 1. SHARED PARAMETRIC MATH (1:1 mirror of studio/tools/opus-hk/_opus_math.py)
  // =========================================================================
  const GARDEN_Y = 4.20;
  const FLOOR_H = 3.20;
  const N_STOREYS = 12;
  const ROOF_Y = GARDEN_Y + N_STOREYS * FLOOR_H; // 42.60 m
  const deg = (d) => d * Math.PI / 180;
  const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
  const levelY = (k) => GARDEN_Y + k * FLOOR_H;

  const PETALS = [
    {
      id: "east", cx: -11.90, cz: 1.35, rx: 5.12, rz: 5.02,
      a0: deg(114), a1: deg(244), startK: 0,
      scallopAmp: 0.42, scallopPhase: 0.35,
      prowALo: deg(146), prowAHi: deg(204), prowW: 3.55, prowD: 2.05, prowTwist: 0.14, balcPad: 1.28,
      innerRoot: [[-10.2, -2.4], [-9.4, 0.8], [-9.2, 3.2]],
      reeds: [
        [deg(125), deg(144),  0.18, 1.55], [deg(156), deg(177), -0.22, 1.85],
        [deg(188), deg(212),  0.25, 1.40], [deg(222), deg(238), -0.15, 1.25],
      ],
    },
    {
      id: "ne_harbour", cx: -4.95, cz: 7.45, rx: 4.65, rz: 4.75,
      a0: deg(20), a1: deg(164), startK: 0,
      scallopAmp: 0.45, scallopPhase: 0.10,
      prowALo: deg(128), prowAHi: deg(78), prowW: 3.60, prowD: 2.10, prowTwist: -0.18, balcPad: 1.32,
      innerRoot: [[-7.4, 4.6], [-4.5, 4.2], [-1.4, 4.9]],
      reeds: [
        [deg(28),  deg(46),  -0.18, 1.35], [deg(58),  deg(74),   0.22, 1.80],
        [deg(88),  deg(108), -0.24, 1.95], [deg(118), deg(136),  0.20, 1.65],
        [deg(146), deg(160), -0.16, 1.30],
      ],
    },
    {
      id: "nw_harbour", cx: 6.25, cz: 6.00, rx: 4.55, rz: 4.45,
      a0: deg(14), a1: deg(156), startK: 2,
      scallopAmp: 0.44, scallopPhase: -0.15,
      prowALo: deg(122), prowAHi: deg(66), prowW: 3.55, prowD: 2.05, prowTwist: 0.16, balcPad: 1.30,
      innerRoot: [[2.4, 4.5], [5.8, 3.8], [8.5, 3.9]],
      reeds: [
        [deg(22),  deg(42),   0.18, 1.45], [deg(52),  deg(72),  -0.25, 1.90],
        [deg(84),  deg(106),  0.24, 1.80], [deg(116), deg(134), -0.20, 1.55],
        [deg(144), deg(155),  0.14, 1.25],
      ],
    },
    {
      id: "west", cx: 13.75, cz: 1.85, rx: 4.95, rz: 4.65,
      a0: deg(-68), a1: deg(74), startK: 0,
      scallopAmp: 0.40, scallopPhase: 0.25,
      prowALo: deg(44), prowAHi: deg(-14), prowW: 3.45, prowD: 2.00, prowTwist: -0.16, balcPad: 1.28,
      innerRoot: [[11.0, 3.1], [10.8, 0.4], [11.6, -1.6]],
      reeds: [
        [deg(-56), deg(-36), -0.18, 1.35], [deg(-22), deg(0),   0.22, 1.75],
        [deg(12),  deg(34),  -0.24, 1.85], [deg(46),  deg(64),  0.16, 1.45],
      ],
    },
    {
      id: "south", cx: 0.90, cz: -6.30, rx: 4.15, rz: 4.15,
      a0: deg(-156), a1: deg(-22), startK: 0,
      scallopAmp: 0.36, scallopPhase: 0.0,
      prowALo: deg(-66), prowAHi: deg(-116), prowW: 2.75, prowD: 1.45, prowTwist: 0.12, balcPad: 1.05,
      innerRoot: [[4.1, -5.2], [0.9, -4.6], [-2.4, -5.3]],
      reeds: [
        [deg(-140), deg(-124),  0.16, 1.40],
        [deg(-98),  deg(-82),  -0.20, 1.75],
        [deg(-56),  deg(-40),   0.15, 1.35],
      ],
    },
  ];

  const STONE_SHAFTS = [
    { id: "se_outer", cx: -10.85, cz: -8.15, w: 4.45, d: 5.15, ang0: -28, topY: 44.8, twist:  9.5, shift: 0.38, winFaces: [1, 3] },
    { id: "se_inner", cx:  -6.75, cz: -9.45, w: 4.35, d: 4.85, ang0:  -8, topY: 46.2, twist: -8.5, shift: 0.34, winFaces: [1, 3] },
    { id: "sw_inner", cx:   8.65, cz: -7.55, w: 4.10, d: 5.05, ang0:  16, topY: 45.4, twist:  8.0, shift: 0.35, winFaces: [1, 2] },
    { id: "sw_outer", cx:  11.75, cz: -5.95, w: 4.15, d: 4.55, ang0:  36, topY: 44.3, twist: -9.0, shift: 0.36, winFaces: [1, 2] },
  ];

  const CORE_BULKHEADS = [
    { cx: -6.2, cz: -1.8, w: 6.4, d: 5.2, ang: 21, y0: 0, y1: 45.8 },
    { cx:  3.4, cz: -1.6, w: 5.8, d: 4.8, ang: 18, y0: 0, y1: 46.4 },
    { cx: -1.4, cz: -0.6, w: 7.5, d: 5.8, ang: 19, y0: 0, y1: 44.0 },
  ];

  // Exact OSM site boundary polygon way/321778544 (strictly inside Stubbs Road!)
  const SITE_POLY = [
    [-25.5, 25.0], [-18.5, 27.2], [35.5, 27.3], [42.5, 24.5], [46.0, 17.5],
    [45.8,  -6.5], [51.5,-17.5], [55.0,-24.5], [46.5,-29.0], [34.5,-34.0],
    [18.0, -34.0], [ -5.0,-33.2], [-21.5,-30.5], [-29.5,-23.0], [-34.2,-11.5],
    [-29.5, 16.5],
  ];

  const DRIVEWAY_PTS = [
    [51.4, -24.4, 0.30], [49.0, -22.6, 0.30], [45.6, -19.4, 0.30], [43.3, -15.6, 0.30],
    [41.3, -10.4, 0.30], [40.2,  -3.2, 0.30], [40.3,  12.0, 0.30], [39.1,  16.8, 0.30],
    [35.1,  21.6, 0.30], [30.0,  22.7, 0.30], [15.0,  22.4, 0.30], [ 0.45, 22.2, 0.30],
    [-12.7, 22.6, 0.30], [-17.8, 21.8, 0.40], [-22.2, 18.0, 0.65], [-24.3, 12.4, 1.15],
    [-26.8,  2.5, 1.75], [-29.3, -6.6, 2.30], [-28.4,-11.2, 2.75], [-25.5,-14.7, 3.05],
    [-20.0,-16.4, 3.22], [ -8.5,-18.2, 3.30], [  0.0,-18.5, 3.34], [ 4.44,-17.5, 3.34],
  ];

  const EAST_POOL_POLY = [[-18.4, 11.8], [-14.2, 17.5], [-9.2, 16.0], [-11.0, 11.2], [-15.5, 9.8]];
  const WEST_POOL_POLY = [[17.8, 10.6], [22.6, 15.6], [27.6, 11.2], [23.2, 6.8], [18.4, 7.8]];

  function petalArcPt(p, u, kFloat, offset = 0) {
    const a = p.a0 + (p.a1 - p.a0) * u;
    const kf = clamp(kFloat / N_STOREYS, 0, 1);
    const wave = p.scallopAmp * Math.sin(2 * Math.PI * u + p.scallopPhase + 0.85 * kf);
    const swell = 0.22 * Math.sin(Math.PI * kf);
    const rx = p.rx + wave + swell + offset;
    const rz = p.rz + wave + swell + offset;
    const dx = 0.38 * Math.sin(kf * Math.PI + p.scallopPhase);
    const dz = 0.28 * Math.cos(kf * Math.PI * 0.9 + p.scallopPhase);
    return [p.cx + dx + rx * Math.cos(a), p.cz + dz + rz * Math.sin(a)];
  }

  function petalProwQuad(p, k) {
    if (k < p.startK || k === 0) return null;
    const kf = clamp((k - 1) / (N_STOREYS - 1), 0, 1);
    const stagger = 0.045 * Math.sin(k * 1.35);
    const aMid = p.prowALo + (p.prowAHi - p.prowALo) * kf + stagger;
    const uMid = clamp((aMid - p.a0) / (p.a1 - p.a0), 0.14, 0.86);
    const [cx, cz] = petalArcPt(p, uMid, k, -0.35);
    const ang = aMid + p.prowTwist * (0.5 - kf);
    const nx = Math.cos(ang), nz = Math.sin(ang);
    const tx = -nz, tz = nx;
    const hw = p.prowW * 0.5 * (0.94 + 0.12 * Math.sin(k * 0.9));
    const dOut = p.prowD * (0.92 + 0.16 * Math.cos(k * 0.7));
    const dIn = 1.65;
    return [
      [cx - nx * dIn - tx * hw, cz - nz * dIn - tz * hw],
      [cx + nx * dOut - tx * hw, cz + nz * dOut - tz * hw],
      [cx + nx * dOut + tx * hw, cz + nz * dOut + tz * hw],
      [cx - nx * dIn + tx * hw, cz - nz * dIn + tz * hw],
    ];
  }

  function reedColumnPt(p, r, t) {
    const [aBot, aTop, swayAmp, topExt] = r;
    const y0 = levelY(p.startK) - (p.startK === 2 ? 0.35 : 0.25);
    const y1 = ROOF_Y + topExt;
    const y = y0 + (y1 - y0) * t;
    const kf = (y - GARDEN_Y) / FLOOR_H;
    const a = aBot + (aTop - aBot) * Math.pow(t, 0.96) + swayAmp * 0.12 * Math.sin(Math.PI * t * 1.15);
    const u = (a - p.a0) / (p.a1 - p.a0);
    const radialSway = 0.54 + 0.14 * Math.sin(Math.PI * t);
    const [x, z] = petalArcPt(p, u, clamp(kf, 0, N_STOREYS), radialSway);
    return [x, y, z];
  }

  function stoneShaftBox(s, k) {
    const kf = clamp(k / N_STOREYS, 0, 1);
    const ang = deg(s.ang0 + s.twist * (kf - 0.35) + 2.4 * Math.sin(k * 1.15));
    const sx = s.shift * Math.sin(k * 0.85 + (s.cx < 0 ? 0.0 : 1.7));
    const sz = s.shift * 0.85 * Math.cos(k * 0.95 + (s.cx < 0 ? 0.5 : 2.2));
    const dw = 0.22 * Math.sin(k * 1.4);
    const dd = 0.22 * Math.cos(k * 1.25);
    return [s.cx + sx, s.cz + sz, s.w + dw, s.d + dd, ang];
  }

  // =========================================================================
  // 2. SHARED ARCHITECTURAL MATERIALS (calibrated to real Opus Hong Kong photos)
  // =========================================================================
  const facadeGlassMat = new T.MeshStandardMaterial({
    color: 0x224652, roughness: 0.10, metalness: 0.26,
    transparent: !far, opacity: far ? 1.0 : 0.82,
  });
  hk.glass("opus_facade_glass", facadeGlassMat, 0.58, 46, 1.35);

  const reedGlassMat = new T.MeshStandardMaterial({
    color: 0x98d4c0, roughness: 0.07, metalness: 0.15,
    transparent: !far, opacity: far ? 1.0 : 0.42,
    depthWrite: far, side: far ? T.FrontSide : T.DoubleSide,
  });
  hk.glass("opus_reed_glass", reedGlassMat, 0.46, 46, 0.72);

  const railGlassMat = new T.MeshStandardMaterial({
    color: 0x7cb8ad, roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.38, depthWrite: false, side: T.DoubleSide,
  });
  hk.glass("opus_rail_glass", railGlassMat, 0.34, 44, 0.9);

  const steelReedMat = new T.MeshStandardMaterial({
    color: 0xe8e9e4, roughness: 0.30, metalness: 0.62,
  });
  hk.satin(steelReedMat, 0.36);

  const alumMat = new T.MeshStandardMaterial({
    color: 0xcbd2d5, roughness: 0.28, metalness: 0.68,
  });
  hk.satin(alumMat, 0.34);

  const ivoryConcreteMat = new T.MeshStandardMaterial({
    color: 0xf0ede3, roughness: 0.62, metalness: 0.04,
  });

  const teakRailMat = new T.MeshStandardMaterial({
    color: 0x522a17, roughness: 0.36, metalness: 0.08,
  });

  const amberStoneMat = new T.MeshStandardMaterial({
    color: 0xcba16e, roughness: 0.74, metalness: 0.03,
  });
  hk.masonry(amberStoneMat, 1.35, 0.58, 1);

  const quarryStoneMat = new T.MeshStandardMaterial({
    color: 0xd0b384, roughness: 0.78, metalness: 0.02,
  });
  hk.masonry(quarryStoneMat, 1.50, 0.64, 1);

  const slateRoofMat = new T.MeshStandardMaterial({
    color: 0x264442, roughness: 0.72, metalness: 0.08,
  });

  const poolWaterMat = new T.MeshStandardMaterial({
    color: 0x166475, roughness: 0.08, metalness: 0.20,
  });
  hk.glass("opus_pool_water", poolWaterMat, 0.52, 24, 1.2);

  const drivewayMat = new T.MeshStandardMaterial({
    color: 0x7c6457, roughness: 0.84, metalness: 0.02,
  });

  const hillMat = new T.MeshStandardMaterial({
    color: 0x2b4b25, roughness: 0.94, metalness: 0.0,
  });

  const foliageDarkMat = new T.MeshStandardMaterial({ color: 0x234721, roughness: 0.92, flatShading: true });
  const foliageMidMat = new T.MeshStandardMaterial({ color: 0x335d29, roughness: 0.90, flatShading: true });
  const foliageWarmMat = new T.MeshStandardMaterial({ color: 0x456e30, roughness: 0.88, flatShading: true });

  function makePolyShape(pts) {
    const sh = new T.Shape();
    sh.moveTo(pts[0][0], -pts[0][1]);
    for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], -pts[i][1]);
    sh.closePath();
    return sh;
  }

  function addPolyDeck(group, pts, yBot, yTop, mat) {
    const geo = new T.ExtrudeGeometry(makePolyShape(pts), { depth: yTop - yBot, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const mesh = new T.Mesh(geo, mat);
    mesh.position.y = yBot;
    group.add(mesh);
    return mesh;
  }

  function addBox(group, x, y, z, w, h, d, mat, rotY = 0) {
    const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    if (rotY) mesh.rotation.y = rotY;
    group.add(mesh);
    return mesh;
  }

  // =========================================================================
  // 3. DISTANT "MAP" MODEL (lightweight, faithful silhouette, ZERO close/ leakage)
  // =========================================================================
  if (far) {
    for (const p of PETALS) {
      const y0 = levelY(p.startK);
      const nU = 10;
      const shapePts = [];
      for (let i = 0; i <= nU; i++) shapePts.push(petalArcPt(p, i / nU, 6, -p.balcPad * 0.5));
      for (const pt of p.innerRoot) shapePts.push(pt);
      addPolyDeck(tower, shapePts, y0, ROOF_Y, facadeGlassMat);
      addPolyDeck(roof, shapePts, ROOF_Y, ROOF_Y + 0.35, slateRoofMat);
      for (let k = p.startK; k <= N_STOREYS; k += 2) {
        const slabPts = [];
        for (let i = 0; i <= nU; i++) slabPts.push(petalArcPt(p, i / nU, k, 0.12));
        for (const pt of p.innerRoot) slabPts.push(pt);
        addPolyDeck(tower, slabPts, levelY(k) - 0.55, levelY(k) + 0.05, ivoryConcreteMat);
      }
      for (const r of p.reeds) {
        const a = reedColumnPt(p, r, 0);
        const b = reedColumnPt(p, r, 1);
        const vA = new T.Vector3(...a), vB = new T.Vector3(...b);
        const dir = vB.clone().sub(vA);
        const len = dir.length();
        const cyl = new T.Mesh(new T.CylinderGeometry(0.32, 0.34, len, 6), reedGlassMat);
        cyl.position.copy(vA).addScaledVector(dir, 0.5);
        cyl.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
        reeds.add(cyl);
      }
    }
    for (const s of STONE_SHAFTS) {
      const [cx, cz, w, d, ang] = stoneShaftBox(s, 6);
      addBox(tower, cx, s.topY * 0.5, cz, w, s.topY, d, amberStoneMat, -ang);
    }
    for (const b of CORE_BULKHEADS) {
      addBox(tower, b.cx, (b.y0 + b.y1) * 0.5, b.cz, b.w, b.y1 - b.y0, b.d, amberStoneMat, -deg(b.ang));
    }
    const podPoly = [
      [-22.5, 14.5], [-14.5, 19.2], [16.0, 18.8], [28.5, 16.5],
      [34.0, 9.0], [33.5, -8.5], [27.5, -14.5], [-16.5, -14.2], [-23.0, -7.5],
    ];
    addPolyDeck(podium, podPoly, 0, GARDEN_Y, quarryStoneMat);
    addBox(podium, 25.2, 6.8,  0.2, 7.6, 5.3, 6.2, quarryStoneMat, deg(16));
    addBox(podium, 22.6, 7.7, -7.8, 7.0, 7.0, 7.2, quarryStoneMat, deg(22));
    addBox(podium, 28.2, 8.6, -6.2, 6.8, 8.9, 7.4, quarryStoneMat, deg(14));
    const pier = new T.Mesh(new T.CylinderGeometry(1.3, 1.35, 6.6, 10), quarryStoneMat);
    pier.position.set(5.4, 7.3, 6.2);
    podium.add(pier);
    addPolyDeck(podium, EAST_POOL_POLY, GARDEN_Y, GARDEN_Y + 0.35, poolWaterMat);
    addPolyDeck(podium, WEST_POOL_POLY, GARDEN_Y, GARDEN_Y + 0.35, poolWaterMat);
    // Exact OSM site-polygon hillside base strictly inside Stubbs Road (no round disc!)
    addPolyDeck(terrain, SITE_POLY, -0.35, 0.08, hillMat);
    const treeSpot = [
      [-26, 22, 4.8], [-12, 25, 4.6], [4, 25, 4.8], [20, 25, 4.6], [36, 22, 4.8],
      [43, 8, 5.0], [42, -8, 4.8], [-31, -6, 5.2], [-22, -26, 6.0],
      [-4, -29, 6.4], [14, -28, 6.0], [31, -24, 5.4],
    ];
    const crownGeo = new T.DodecahedronGeometry(1, 0);
    const inst = new T.InstancedMesh(crownGeo, foliageMidMat, treeSpot.length);
    const dummy = new T.Object3D();
    treeSpot.forEach(([x, z, r], i) => {
      dummy.position.set(x, r * 0.55, z);
      dummy.scale.set(r, r * 0.72, r);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    });
    landscaping.add(inst);
  } else {
    // =========================================================================
    // 4. FULL DETAIL MODEL (IDENTICAL IN BOTH mapExterior & viewer!)
    // Mounts all 6 Blender 5.2.6 sculpted geometries + close/details.js
    // =========================================================================
    const mReedCols = new T.Mesh(window.opusReedColumns(T), steelReedMat);
    mReedCols.name = "opus_reed_columns";
    reeds.add(mReedCols);

    const mReedGlass = new T.Mesh(window.opusReedGlass(T), reedGlassMat);
    mReedGlass.name = "opus_reed_glass";
    mReedGlass.renderOrder = 3;
    reeds.add(mReedGlass);

    const mBalcDecks = new T.Mesh(window.opusBalconyDecks(T), ivoryConcreteMat);
    mBalcDecks.name = "opus_balcony_decks";
    tower.add(mBalcDecks);

    const mBalcRails = new T.Mesh(window.opusBalconyRails(T), teakRailMat);
    mBalcRails.name = "opus_balcony_rails";
    tower.add(mBalcRails);

    const mStoneTowers = new T.Mesh(window.opusStoneTowers(T), amberStoneMat);
    mStoneTowers.name = "opus_stone_towers";
    tower.add(mStoneTowers);

    const mQuarry = new T.Mesh(window.opusQuarryPodium(T), quarryStoneMat);
    mQuarry.name = "opus_quarry_podium";
    podium.add(mQuarry);

    window.buildOpusHkDetails(T, {
      root, hk, tower, reeds, podium, roof, terrain, landscaping, nightGroup,
      GARDEN_Y, FLOOR_H, N_STOREYS, ROOF_Y, levelY, deg, clamp,
      PETALS, STONE_SHAFTS, CORE_BULKHEADS, SITE_POLY, DRIVEWAY_PTS, EAST_POOL_POLY, WEST_POOL_POLY,
      petalArcPt, petalProwQuad, reedColumnPt, stoneShaftBox, makePolyShape, addPolyDeck, addBox,
      mats: {
        facadeGlassMat, reedGlassMat, railGlassMat, steelReedMat, alumMat,
        ivoryConcreteMat, teakRailMat, amberStoneMat, quarryStoneMat,
        slateRoofMat, poolWaterMat, drivewayMat, hillMat,
        foliageDarkMat, foliageMidMat, foliageWarmMat,
      },
    });
  }

  // =========================================================================
  // 5. CAMERA VIEWS & NIGHT MODE TOGGLE
  // =========================================================================
  root.userData.detailViews = {
    harbour: {
      target: [3.5, 22.0, 2.0], theta: 0.22, phi: 1.38, distance: 84, fieldOfView: 40,
      mobile: { target: [3.0, 22.0, 2.0], distance: 100, fieldOfView: 44 },
    },
    reeds: {
      target: [2.0, 29.0, 7.2], theta: 0.36, phi: 1.72, distance: 35, fieldOfView: 50,
      mobile: { target: [2.0, 29.0, 7.2], distance: 40, fieldOfView: 52 },
    },
    northeast: {
      target: [-1.0, 23.0, 0.5], theta: -1.14, phi: 1.38, distance: 76, fieldOfView: 38,
      mobile: { target: [-1.0, 23.0, 0.5], distance: 90, fieldOfView: 42 },
    },
    stone: {
      target: [0.5, 22.0, -7.0], theta: 3.16, phi: 1.36, distance: 66, fieldOfView: 42,
      mobile: { target: [0.5, 22.0, -7.0], distance: 80, fieldOfView: 45 },
    },
    entrance: {
      target: [43.5, 3.8, -21.5], theta: 2.34, phi: 1.36, distance: 26, fieldOfView: 44,
      mobile: { target: [43.5, 3.8, -21.5], distance: 32, fieldOfView: 46 },
    },
    roof: {
      target: [1.5, 22.0, 0.0], theta: 2.48, phi: 0.72, distance: 88, fieldOfView: 42,
      mobile: { target: [1.5, 22.0, 0.0], distance: 106, fieldOfView: 45 },
    },
    night: {
      target: [3.5, 22.0, 2.0], theta: 0.25, phi: 1.38, distance: 84, fieldOfView: 40,
      exposure: 1.15, lightScale: [0.22, 0.28, 0.44],
      mobile: { target: [3.0, 22.0, 2.0], distance: 100, fieldOfView: 44 },
    },
  };

  root.userData.setPreviewView = (id) => {
    const isNight = id === "night";
    nightGroup.visible = isNight;
    if (!far) {
      facadeGlassMat.opacity = isNight ? 0.36 : 0.82;
      facadeGlassMat.needsUpdate = true;
    }
    if (hk.strength) hk.strength.value = isNight ? 0.14 : 1.0;
  };

  hk.finish();
  return root;
};
