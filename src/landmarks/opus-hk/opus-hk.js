// Opus Hong Kong (傲璇 · 53 Stubbs Road, Mid-Levels, 2012)
// Designed by Frank Gehry (Gehry Partners LLP) with Ronald Lu & Partners, developed by Swire Properties.
// 1:1 footprint calibrated to OSM way/406440164 (102 nodes), site way/321778544 & HK LandsD Z20 orthophoto
// (origin [114.1742319, 22.2693189], heading 149.85 deg).
// Distant "map" stays lightweight (< 20k tris, < 35 draw calls, < 30 KB); mapExterior & viewer load close/ Blender sculptures,
// metric GLSL architectural finishes, and shared HK_PROPS (tree, garden, street, roadside) identically.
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
      prowALo: deg(167), prowAHi: deg(193), prowW: 2.82, prowD: 1.92, prowTwist: 0.10, balcPad: 1.28,
      innerRoot: [[-10.6, -1.8], [-10.0, 0.9], [-10.4, 3.3]],
      reeds: [
        [deg(116), deg(142),  0.22, -2.60], [deg(140), deg(166), -0.22,  0.80],
        [deg(194), deg(220),  0.24,  0.50], [deg(216), deg(242), -0.18,  0.28],
      ],
    },
    {
      id: "ne_harbour", cx: -4.95, cz: 7.45, rx: 4.65, rz: 4.75,
      a0: deg(20), a1: deg(164), startK: 0,
      scallopAmp: 0.45, scallopPhase: 0.10,
      prowALo: deg(114), prowAHi: deg(86), prowW: 2.88, prowD: 1.94, prowTwist: -0.10, balcPad: 1.32,
      innerRoot: [[-7.4, 5.4], [-4.8, 4.9], [-2.0, 5.6]],
      reeds: [
        [deg(50),  deg(22),  -0.20,  0.32], [deg(72),  deg(44),   0.22,  0.90],
        [deg(86),  deg(58),  -0.20,  0.66], [deg(142), deg(114),  0.22,  0.48],
        [deg(162), deg(134), -0.18, -2.40],
      ],
    },
    {
      id: "nw_harbour", cx: 6.25, cz: 6.00, rx: 4.55, rz: 4.45,
      a0: deg(14), a1: deg(156), startK: 2,
      scallopAmp: 0.44, scallopPhase: -0.15,
      prowALo: deg(101), prowAHi: deg(75), prowW: 2.84, prowD: 1.90, prowTwist: 0.09, balcPad: 1.30,
      innerRoot: [[3.3, 5.2], [6.1, 4.4], [8.8, 4.8]],
      reeds: [
        [deg(42),  deg(16),   0.20,  0.38], [deg(72),  deg(46),  -0.22,  0.88],
        [deg(130), deg(104),  0.22,  0.62], [deg(145), deg(119), -0.18,  0.40],
        [deg(156), deg(132),  0.16, -2.20],
      ],
    },
    {
      id: "west", cx: 13.75, cz: 1.85, rx: 4.95, rz: 4.65,
      a0: deg(-68), a1: deg(74), startK: 0,
      scallopAmp: 0.40, scallopPhase: 0.25,
      prowALo: deg(15), prowAHi: deg(-13), prowW: 2.80, prowD: 1.88, prowTwist: -0.09, balcPad: 1.28,
      innerRoot: [[13.2, 3.6], [12.4, 1.4], [13.2, -1.2]],
      reeds: [
        [deg(-38), deg(-66), -0.20, -2.50], [deg(-12), deg(-40),  0.22,  0.72],
        [deg(42),  deg(14),  -0.22,  0.86], [deg(68),  deg(40),   0.18,  0.42],
      ],
    },
    {
      id: "south", cx: 0.90, cz: -6.30, rx: 4.15, rz: 4.15,
      a0: deg(-156), a1: deg(-22), startK: 0,
      scallopAmp: 0.36, scallopPhase: 0.0,
      prowALo: deg(-87), prowAHi: deg(-111), prowW: 2.48, prowD: 1.42, prowTwist: 0.08, balcPad: 1.05,
      innerRoot: [[3.6, -5.6], [0.9, -5.2], [-1.9, -5.7]],
      reeds: [
        [deg(-118), deg(-142),  0.18,  0.42],
        [deg( -56), deg( -80), -0.20,  0.82],
        [deg( -28), deg( -52),  0.16,  0.30],
      ],
    },
  ];

  const STONE_SHAFTS = [
    { id: "se_outer", cx: -10.85, cz: -8.15, w: 4.45, d: 5.15, ang0: -28, topY: 44.8, twist:  12.0, shift: 0.56, winFaces: [1, 3] },
    { id: "se_inner", cx:  -6.75, cz: -9.45, w: 4.35, d: 4.85, ang0:  -8, topY: 46.2, twist: -11.0, shift: 0.52, winFaces: [1, 3] },
    { id: "sw_inner", cx:   8.65, cz: -7.55, w: 4.10, d: 5.05, ang0:  16, topY: 45.4, twist:  10.5, shift: 0.54, winFaces: [1, 2] },
    { id: "sw_outer", cx:  11.75, cz: -5.95, w: 4.15, d: 4.55, ang0:  36, topY: 44.3, twist: -11.5, shift: 0.55, winFaces: [1, 2] },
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

  // Extended 1:1 OSM driveway centerline (way/260314533) seamlessly connecting the 53 Stubbs Rd gate flush to the Stubbs Road kerb gutter (64.2, -20.7)!
  const DRIVEWAY_PTS = [
    [64.2, -20.7, 0.048], [61.8, -22.3, 0.088], [56.5, -24.6, 0.145], [52.7, -24.2, 0.22],
    [49.3, -22.8, 0.28], [45.6, -19.4, 0.30], [43.3, -15.6, 0.30], [41.3, -10.4, 0.30],
    [40.2,  -3.2, 0.30], [40.3,  12.0, 0.30], [39.1,  16.8, 0.30], [35.1,  21.6, 0.30],
    [30.0,  22.7, 0.30], [15.0,  22.4, 0.30], [ 0.45, 22.2, 0.30], [-12.7, 22.6, 0.30],
    [-17.8, 21.8, 0.40], [-22.2, 18.0, 0.65], [-24.3, 12.4, 1.15], [-26.8,  2.5, 1.75],
    [-29.3, -6.6, 2.30], [-28.4,-11.2, 2.75], [-25.5,-14.7, 3.05], [-20.0,-16.4, 3.22],
    [ -8.5,-18.2, 3.30], [  0.0,-18.5, 3.34], [ 4.44,-17.5, 3.34],
  ];

  // Exact OSM Stubbs Road (司徒拔道 way/94271495) carriageway segment passing the 53 Stubbs Road junction (67.1, -18.7)
  const STUBBS_ROAD_PTS = [
    [57.8,   6.0], [61.6,  -6.5], [63.9, -12.9], [67.1, -18.7],
    [71.3, -24.0], [77.3, -30.1], [84.2, -35.2],
  ];

  const EAST_POOL_POLY = [[-18.4, 11.8], [-14.2, 17.5], [-9.2, 16.0], [-11.0, 11.2], [-15.5, 9.8]];
  const WEST_POOL_POLY = [[17.8, 10.6], [22.6, 15.6], [27.6, 11.2], [23.2, 6.8], [18.4, 7.8]];

  // 11 mature Mid-Levels hillside banyan canopy trees enveloping all 360° around the base (shared across map & close via HK_PROPS.tree).
  // Verified >= 7.15m clear of DRIVEWAY_PTS and >= 9.99m clear of Stubbs Road!
  const HILLSIDE_BANYANS = [
    { x:  26.5, y: 1.72, z: -28.0, height: 11.4, spread: 12.6, form: "dome",      aerialRoots: 0.20, seed: 5301 },
    { x:   6.5, y: 1.75, z: -28.6, height: 12.6, spread: 13.8, form: "spreading", aerialRoots: 0.22, seed: 5302 },
    { x: -14.5, y: 1.75, z: -27.2, height: 11.8, spread: 13.0, form: "tiered",    aerialRoots: 0.18, seed: 5303 },
    { x:  35.2, y: 0.85, z: -26.2, height: 10.2, spread: 11.2, form: "dome",      aerialRoots: 0.16, seed: 5304 },
    { x: -27.2, y: 1.50, z: -21.8, height: 11.0, spread: 11.8, form: "lopsided",  aerialRoots: 0.18, seed: 5305 },
    { x: -21.5, y: -0.05, z:  29.5, height: 10.8, spread: 11.6, form: "dome",      aerialRoots: 0.16, seed: 5306 },
    { x:  -7.5, y: -0.05, z:  30.4, height: 11.4, spread: 12.4, form: "spreading", aerialRoots: 0.18, seed: 5307 },
    { x:  10.5, y: -0.05, z:  30.5, height: 11.2, spread: 12.0, form: "tiered",    aerialRoots: 0.16, seed: 5308 },
    { x:  27.5, y: -0.05, z:  29.8, height: 10.8, spread: 11.8, form: "dome",      aerialRoots: 0.16, seed: 5309 },
    { x: -35.6, y: -0.05, z:  -1.5, height: 11.6, spread: 12.4, form: "lopsided",  aerialRoots: 0.18, seed: 5310 },
    { x:  47.6, y: -0.05, z:   6.8, height: 10.6, spread: 11.4, form: "tiered",    aerialRoots: 0.16, seed: 5311 },
  ];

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
    const kf = clamp((k - p.startK) / (N_STOREYS - p.startK), 0, 1);
    const stagger = 0.022 * Math.sin(k * 1.35);
    const aMid = p.prowALo + (p.prowAHi - p.prowALo) * kf + stagger;
    const uMid = clamp((aMid - p.a0) / (p.a1 - p.a0), 0.14, 0.86);
    const [cx, cz] = petalArcPt(p, uMid, k, -0.35);
    const ang = aMid + p.prowTwist * (0.5 - kf);
    const nx = Math.cos(ang), nz = Math.sin(ang);
    const tx = -nz, tz = nx;
    const hw = p.prowW * 0.5 * (0.95 + 0.08 * Math.sin(k * 0.9));
    const dOut = p.prowD * (0.93 + 0.12 * Math.cos(k * 0.7));
    const dIn = 1.65;
    return [
      [cx - nx * dIn - tx * hw, cz - nz * dIn - tz * hw],
      [cx + nx * dOut - tx * hw, cz + nz * dOut - tz * hw],
      [cx + nx * dOut + tx * hw, cz + nz * dOut + tz * hw],
      [cx - nx * dIn + tx * hw, cz - nz * dIn + tz * hw],
    ];
  }

  function segInter2D(a, b, c, d) {
    const rx = b[0] - a[0], rz = b[1] - a[1];
    const sx = d[0] - c[0], sz = d[1] - c[1];
    const den = rx * sz - rz * sx;
    if (Math.abs(den) < 1e-12) return null;
    const t = ((c[0] - a[0]) * sz - (c[1] - a[1]) * sx) / den;
    const u = ((c[0] - a[0]) * rz - (c[1] - a[1]) * rx) / den;
    if (t >= -1e-6 && t <= 1 + 1e-6 && u >= -1e-6 && u <= 1 + 1e-6) {
      return [t, u, a[0] + t * rx, a[1] + t * rz];
    }
    return null;
  }

  // Exact 1:1 mirror of _opus_math.py petal_balcony_perimeter: single clean non-self-intersecting
  // outer perimeter tracing arc(0..uL) -> prow left -> prow front -> prow right -> arc(uR..1).
  function petalBalconyPerimeter(p, k, arcOff = -0.05, prowInset = 0.08) {
    const plainArc = () => {
      const nU = 14, pts = [];
      for (let i = 0; i <= nU; i++) pts.push(petalArcPt(p, i / nU, k, arcOff));
      return { pts, segs: [pts], prow: null };
    };
    if (k < 1 || k >= N_STOREYS) return plainArc();
    const q = petalProwQuad(p, k);
    if (!q) return plainArc();
    const [il, ol, or_, ir] = q;
    let nx = ol[0] - il[0], nz = ol[1] - il[1];
    const nl = Math.hypot(nx, nz) || 1; nx /= nl; nz /= nl;
    let tx = or_[0] - ol[0], tz = or_[1] - ol[1];
    const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
    const ilI = [il[0] + tx * prowInset, il[1] + tz * prowInset];
    const olI = [ol[0] + tx * prowInset - nx * prowInset, ol[1] + tz * prowInset - nz * prowInset];
    const orI = [or_[0] - tx * prowInset - nx * prowInset, or_[1] - tz * prowInset - nz * prowInset];
    const irI = [ir[0] - tx * prowInset, ir[1] - tz * prowInset];

    const nDense = 128, dense = [];
    for (let i = 0; i <= nDense; i++) dense.push(petalArcPt(p, i / nDense, k, arcOff));
    let uL = null, uR = null, pL = null, pR = null;
    for (let i = 0; i < nDense; i++) {
      if (uL === null) {
        const h = segInter2D(dense[i], dense[i + 1], ilI, olI);
        if (h) { uL = (i + h[0]) / nDense; pL = [h[2], h[3]]; }
      }
      if (uR === null) {
        const h = segInter2D(dense[i], dense[i + 1], orI, irI);
        if (h) { uR = (i + h[0]) / nDense; pR = [h[2], h[3]]; }
      }
    }
    if (uL === null || uR === null || uL >= uR) return plainArc();
    const n1 = Math.max(2, Math.round(14 * uL));
    const n2 = Math.max(2, Math.round(14 * (1 - uR)));
    const arc1 = [];
    for (let i = 0; i < n1; i++) arc1.push(petalArcPt(p, (uL * i) / n1, k, arcOff));
    arc1.push(pL);
    const arc2 = [pR];
    for (let i = 1; i <= n2; i++) arc2.push(petalArcPt(p, uR + ((1 - uR) * i) / n2, k, arcOff));
    const pts = [...arc1, olI, orI, ...arc2];
    const segs = [arc1, [pL, olI], [olI, orI], [orI, pR], arc2];
    return { pts, segs, prow: { q, pL, olI, orI, pR, uL, uR } };
  }

  function reedColumnPt(p, r, t) {
    const [aBot, aTop, swayAmp, topExt] = r;
    const y0 = levelY(p.startK) - (p.startK === 2 ? 0.35 : 0.25);
    const y1 = ROOF_Y + topExt;
    const y = y0 + (y1 - y0) * t;
    const kFloat = (y - GARDEN_Y) / FLOOR_H;
    const kf = clamp((kFloat - p.startK) / (N_STOREYS - p.startK), 0, 1.12);
    const a = aBot + (aTop - aBot) * kf + swayAmp * 0.075 * Math.sin(Math.PI * clamp(kf, 0, 1) * 1.1);
    const u = (a - p.a0) / (p.a1 - p.a0);
    const radialSway = 0.55 + 0.12 * Math.sin(Math.PI * t);
    const [x, z] = petalArcPt(p, u, clamp(kFloat, 0, N_STOREYS), radialSway);
    return [x, y, z];
  }

  function stoneShaftBox(s, k) {
    const kf = clamp(k / N_STOREYS, 0, 1);
    const ang = deg(s.ang0 + s.twist * (kf - 0.35) + 3.6 * Math.sin(k * 1.25));
    const sx = s.shift * Math.sin(k * 1.05 + (s.cx < 0 ? 0.0 : 1.7));
    const sz = s.shift * 0.92 * Math.cos(k * 1.10 + (s.cx < 0 ? 0.5 : 2.2));
    const dw = 0.38 * Math.sin(k * 1.55);
    const dd = 0.38 * Math.cos(k * 1.35);
    return [s.cx + sx, s.cz + sz, s.w + dw, s.d + dd, ang];
  }

  // =========================================================================
  // 2. BASE ARCHITECTURAL MATERIALS (close/materials.js upgrades all in !far!)
  // =========================================================================
  const facadeGlassMat = new T.MeshStandardMaterial({ color: 0x24424d, roughness: 0.08, metalness: 0.20 });
  // Creamy off-white pale low-iron glass jacket unified with off-white balconies from afar (Opus_Hong_Kong_(full_view).JPG!)
  const reedGlassMat = new T.MeshStandardMaterial({
    color: 0xdce1d8, roughness: 0.04, metalness: 0.14,
    transparent: !far, opacity: far ? 1.0 : 0.34, depthWrite: far, side: far ? T.FrontSide : T.DoubleSide,
  });
  const railGlassMat = new T.MeshStandardMaterial({
    color: 0x8ea8a0, roughness: 0.06, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: T.DoubleSide,
  });
  const steelReedMat = new T.MeshStandardMaterial({ color: 0xeee8dc, roughness: 0.36, metalness: 0.18 });
  const alumMat = new T.MeshStandardMaterial({ color: 0xdce0e2, roughness: 0.24, metalness: 0.74 });
  const ivoryConcreteMat = new T.MeshStandardMaterial({ color: 0xeee8dc, roughness: 0.68, metalness: 0.02 });
  const teakRailMat = new T.MeshStandardMaterial({ color: 0x4c2818, roughness: 0.32, metalness: 0.06 });
  // Deeper warm Spanish sandstone tan-brown calibrated to backlit 2015-04 (07.jpg) & sunlit 2012 (02.jpg, Designboom)!
  const amberStoneMat = new T.MeshStandardMaterial({ color: 0xa8865f, roughness: 0.80, metalness: 0.02 });
  const quarryStoneMat = new T.MeshStandardMaterial({ color: 0xb19068, roughness: 0.80, metalness: 0.02 });
  const slateRoofMat = new T.MeshStandardMaterial({ color: 0x2b4b48, roughness: 0.74, metalness: 0.06 });
  const poolWaterMat = new T.MeshStandardMaterial({ color: 0x1b2938, roughness: 0.04, metalness: 0.18 });
  const hillMat = new T.MeshStandardMaterial({ color: 0x2a4020, roughness: 0.96, metalness: 0.0 });

  if (far) {
    hk.glass("opus_facade_glass", facadeGlassMat, 0.58, 46, 1.35);
    hk.glass("opus_reed_glass", reedGlassMat, 0.48, 46, 0.72);
    hk.glass("opus_pool_water", poolWaterMat, 0.55, 24, 1.2);
  }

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
  let closeMaterials = null;
  if (far) {
    for (const p of PETALS) {
      const y0 = levelY(p.startK);
      const nU = 10;
      const shapePts = [];
      for (let i = 0; i <= nU; i++) shapePts.push(petalArcPt(p, i / nU, 6, -p.balcPad * 0.5));
      for (const pt of p.innerRoot) shapePts.push(pt);
      addPolyDeck(tower, shapePts, y0, ROOF_Y, facadeGlassMat);
      addPolyDeck(roof, shapePts, ROOF_Y, ROOF_Y + 0.35, slateRoofMat);
      for (let k = p.startK; k <= N_STOREYS; k += 1) {
        const slabPts = [];
        for (let i = 0; i <= nU; i++) slabPts.push(petalArcPt(p, i / nU, k, 0.14));
        for (const pt of p.innerRoot) slabPts.push(pt);
        addPolyDeck(tower, slabPts, levelY(k) - 0.82, levelY(k) + 0.04, ivoryConcreteMat);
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
    // Smoothly feathered ground hillside plane (y=0.02, ZERO vertical slab wall or straight cut edge on map.png!)
    hillMat.transparent = true;
    hillMat.depthWrite = false;
    hk.shader(hillMat, "opus-far-hill-fade-v1", `
      vec2 p=hkPos.xz;
      vec2 d=(p-vec2(6.,-2.))/vec2(48.,39.);
      float r=length(d);
      float a=atan(d.y,d.x);
      float wobble=.06*sin(a*3.+.5)+.04*cos(a*5.-1.2);
      float fade=1.-smoothstep(.66+wobble,.98+wobble,r);
      vec3 base=mix(vec3(.024,.048,.018),vec3(.042,.064,.024),.5+.5*sin(p.x*.12)*cos(p.y*.12));
      outgoingLight=mix(vec3(.009,.019,.028),base,smoothstep(.04,.95,fade));
      diffuseColor.a*=fade;
    `);
    const farGround = new T.Mesh(new T.CircleGeometry(54, 32).rotateX(-Math.PI / 2), hillMat);
    farGround.scale.set(1.05, 1, 0.85);
    farGround.position.set(6, 0.02, -2);
    farGround.renderOrder = -2;
    terrain.add(farGround);
    const P = window.HK_PROPS;
    for (const tr of HILLSIDE_BANYANS) {
      const b = P.tree({ species: "banyan", height: tr.height, spread: tr.spread, form: tr.form, aerialRoots: tr.aerialRoots, seed: tr.seed }, detail);
      b.position.set(tr.x, tr.y, tr.z);
      landscaping.add(b);
    }
  } else {
    // =========================================================================
    // 4. FULL DETAIL MODEL (IDENTICAL IN BOTH mapExterior & viewer!)
    // Upgrades finishes via close/materials.js, mounts all 6 Blender 5.2.6 sculptures + close/details.js
    // =========================================================================
    const baseMats = {
      facadeGlassMat, reedGlassMat, railGlassMat, steelReedMat, alumMat,
      ivoryConcreteMat, teakRailMat, amberStoneMat, quarryStoneMat,
      slateRoofMat, poolWaterMat, hillMat,
    };
    closeMaterials = window.opusHkMaterials(T, hk, detail, baseMats);
    const allMats = { ...baseMats, ...closeMaterials };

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
      detail, root, hk, tower, reeds, podium, roof, terrain, landscaping, nightGroup,
      GARDEN_Y, FLOOR_H, N_STOREYS, ROOF_Y, levelY, deg, clamp,
      PETALS, STONE_SHAFTS, CORE_BULKHEADS, SITE_POLY, DRIVEWAY_PTS, STUBBS_ROAD_PTS, EAST_POOL_POLY, WEST_POOL_POLY,
      HILLSIDE_BANYANS,
      petalArcPt, petalProwQuad, petalBalconyPerimeter, reedColumnPt, stoneShaftBox, makePolyShape, addPolyDeck, addBox,
      mats: allMats,
    });
    if (closeMaterials && closeMaterials.rooms) {
      closeMaterials.rooms.finish(root, { join: 0.14 });
    }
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
      target: [51.0, 2.8, -20.8], theta: 2.08, phi: 1.24, distance: 34, fieldOfView: 46,
      mobile: { target: [51.0, 2.8, -20.8], distance: 40, fieldOfView: 48 },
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
    if (closeMaterials) {
      closeMaterials.night.value = isNight ? 1.0 : 0.0;
      if (closeMaterials.rooms) closeMaterials.rooms.night.value = isNight ? 1.0 : 0.0;
      closeMaterials.soffitLampMat.color.setHex(isNight ? 0xffe29b : 0xeae2cc);
    }
    if (hk.strength) hk.strength.value = isNight ? 0.14 : 1.0;
  };

  hk.finish();
  return root;
};
