// The Henderson (恒基兆業大廈 · 2 Murray Road, Central, 2024)
// Designed by Zaha Hadid Architects (executive architect Ronald Lu & Partners).
// 1:1 calibrated to OSM way/26434768 & HK LandsD Z19 orthophoto (origin [114.1621339, 22.2801592], heading -164.58 deg).
// Coordinate frame: +Z = North (Lambeth Walk Art Garden & cradle portal), +X = West (Murray Rd 3-lobe facade),
// -X = East (East service core & BOA direction), -Z = South (VIP drop-off & Queensway/BOC direction).
// Distant "map" stays lightweight (< 20k tris, < 45 draw calls, < 45 KB); mapExterior & viewer load 6 Blender sculpted assets + close/details.js.
window.buildTheHenderson = function(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "the_henderson_root";
  const hk = window.makeHKFinishes(root, detail);
  const far = detail === "map";
  const atlas = detail === "mapExterior";

  const tower = new T.Group(); tower.name = "the_henderson_tower";
  const podium = new T.Group(); podium.name = "the_henderson_podium";
  const roof = new T.Group(); roof.name = "the_henderson_roof";
  const plaza = new T.Group(); plaza.name = "the_henderson_plaza";
  const garden = new T.Group(); garden.name = "the_henderson_garden";
  const bridges = new T.Group(); bridges.name = "the_henderson_footbridges";
  const nightGroup = new T.Group(); nightGroup.name = "the_henderson_night_lights";
  nightGroup.visible = false;
  root.add(tower, podium, roof, plaza, garden, bridges, nightGroup);

  // =========================================================================
  // 1. SHARED BAUHINIA BUD PARAMETRIC MATH (1:1 mirror of _henderson_math.py)
  // =========================================================================
  const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  function catmullRomOpen(pts, t) {
    const n = pts.length;
    if (n === 1) return pts[0].slice();
    const u = clamp(t, 0, 1) * (n - 1);
    const i = Math.min(Math.floor(u), n - 2);
    const f = u - i, f2 = f * f, f3 = f2 * f;
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    return [
      0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * f + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * f2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * f3),
      0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * f + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * f2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * f3),
    ];
  }

  const LOBE_CURVES = [
    [[0.72, -22.05], [-6.80, -23.52], [-14.10, -22.25], [-18.45, -17.40], [-19.62, -11.60], [-18.82, 0.15]],
    [[-18.82, 0.15], [-19.72, 10.60], [-18.40, 17.75], [-14.20, 22.22], [-7.80, 23.38], [0.38, 22.02]],
    [[0.38, 22.02], [7.60, 23.45], [14.40, 22.55], [18.75, 18.00], [19.50, 13.60], [18.00, 8.52]],
    [[18.00, 8.52], [19.05, 5.20], [19.62, 1.00], [19.50, -3.60], [18.85, -6.40], [18.16, -8.18]],
    [[18.16, -8.18], [19.62, -13.10], [19.15, -17.50], [15.40, -21.95], [9.40, -23.42], [0.72, -22.05]],
  ];

  function basePlanXY(u) {
    const uu = ((u % 1) + 1) % 1;
    const lobe = Math.min(4, Math.floor(uu * 5));
    const t = uu * 5 - lobe;
    const [x, z] = catmullRomOpen(LOBE_CURVES[lobe], t);
    return [x, z, lobe, t];
  }

  function basePlanNormal(u) {
    const du = 0.0012;
    const [x0, z0] = basePlanXY(u - du);
    const [x1, z1] = basePlanXY(u + du);
    const tx = x1 - x0, tz = z1 - z0, ln = Math.hypot(tx, tz) || 1;
    return [-tz / ln, tx / ln];
  }

  const LOBE_SPECS = [
    [51.6, 65.6, 111.2, 119.6, 179.8], // 0: SE
    [50.0, 63.8, 108.5, 116.8, 179.0], // 1: NE
    [50.0, 63.8, 108.5, 116.8, 181.2], // 2: NW
    [51.4, 65.4, 110.8, 119.2, 187.2], // 3: Mid-W
    [52.0, 66.4, 113.0, 121.4, 190.0], // 4: SW
  ];

  function lobeStaggerLevels(u) {
    const uu = ((u % 1) + 1) % 1;
    const lobe = Math.min(4, Math.floor(uu * 5));
    const t = uu * 5 - lobe;
    const cur = LOBE_SPECS[lobe];
    if (t < 0.12) {
      const prev = LOBE_SPECS[(lobe + 4) % 5];
      const w = smoothstep(0, 0.12, t) * 0.5 + 0.5;
      return [0, 1, 2, 3, 4].map(k => prev[k] * (1 - w) + cur[k] * w);
    }
    if (t > 0.88) {
      const next = LOBE_SPECS[(lobe + 1) % 5];
      const w = smoothstep(0.88, 1.0, t) * 0.5;
      return [0, 1, 2, 3, 4].map(k => cur[k] * (1 - w) + next[k] * w);
    }
    return cur;
  }

  function eastSpineWeight(u) {
    const uu = ((u % 1) + 1) % 1;
    return smoothstep(0.10, 0.145, uu) * (1 - smoothstep(0.255, 0.30, uu));
  }

  // The glass bowl and lower shaft, exact below y = 30 m. Above that, use petalPoint.
  function tierSurfaceXY(tier, u, y, outset = 0) {
    const [bx, bz, lobe, t] = basePlanXY(u);
    const [nx, nz] = basePlanNormal(u);
    const [b1b, b1t, b2b, b2t, ct] = lobeStaggerLevels(u);
    const esw = eastSpineWeight(u);
    const belly = Math.sin(Math.PI * t);
    const crease = Math.pow(1 - belly, 2.2);
    const creaseEff = crease * (1 - 0.72 * esw);
    let swFlush = 0;
    if (lobe === 4) swFlush = smoothstep(0.02, 0.16, t) * (1 - smoothstep(0.74, 0.96, t));

    let radialShift = 0;
    {
      let bellyIn = 0;
      if (y < 18.5) {
        const bt = clamp((y - 8.8) / (18.5 - 8.8), 0, 1);
        bellyIn = (1 - Math.sqrt(Math.max(0, 1 - (1 - bt) * (1 - bt)))) * (4.1 * (1 - 0.72 * esw));
      }
      const midF = clamp((y - 18.5) / Math.max(1, b1b - 18.5), 0, 1);
      const swell = 0.55 * Math.sin(Math.PI * midF) * (1 - 0.65 * esw);
      let shoulderIn = 0;
      if (y > b1b) {
        const st = clamp((y - b1b) / Math.max(1, b1t - b1b), 0, 1);
        shoulderIn = Math.pow(st, 1.85) * (2.65 * (1 - 0.55 * esw) * (1 - 0.45 * swFlush));
      }
      const baseOff = (0.45 - 1.05 * swFlush) * (1 - 0.55 * esw);
      radialShift = baseOff + swell - bellyIn - shoulderIn - 0.38 * creaseEff;
    }
    const eff = radialShift + outset;
    return [bx + nx * eff, bz + nz * eff];
  }

  function tierSurfaceNormal(tier, u, y) {
    const du = 0.0012;
    const [x0, z0] = tierSurfaceXY(tier, u - du, y, 0);
    const [x1, z1] = tierSurfaceXY(tier, u + du, y, 0);
    const tx = x1 - x0, tz = z1 - z0, ln = Math.hypot(tx, tz) || 1;
    return [-tz / ln, tx / ln];
  }

  // ---- The tower as six petals ----
  // Storeys were counted on two dated photographs: six from the third floor (10.5 m) up to the lower
  // band (2025-05-14) and twenty-four from there to the last floor line (Chater Garden, 2025-09-18). The site's
  // limit of 190 m is a level above sea datum, so over the street the highest petal stands 184.7 m
  // and a storey is 5.52 m. The bands' heights come from the solved cameras, set on that grid.
  // Each petal is one smooth surface that steps back only where the photographs show a coping:
  // NW and SE at the lower band, SW and NE at the upper band, Mid at both, the east face at neither.
  const STOREY = 5.52, FLOOR3 = 10.5;
  const BAND1 = { bottom: 43.62, neck: 53.5, coping: 55.56, top: 57.62 };
  const BAND2 = { bottom: 98.82, neck: 106.15, coping: 107.9, top: 109.86 };
  const LOWER = [[30, 0.95], [37.32, 0.85], [43.62, 0.45], [50.52, -0.5], [55.56, -1.7], [57.62, -2.4]];
  const UPPER = [[107.28, -4.4], [114.5, -4.0], [125.85, -2.7], [138.23, -1.6], [153.7, -0.6], [166.08, -0.5], [176.4, -1.0], [184.65, -2.0]];
  const ONE_STEP = [[54.63, -3.9], [62.89, -3.0], [76.31, -1.4], [88.7, -0.6], [99.03, -0.8], [109.86, -1.1], [122.75, -1.5], [143.39, -1.1], [164.02, -0.8], [174.33, -1.1], [179.7, -1.8]];
  const PETALS = [
    { id: "SE", from: 0, to: 0.16, top: 179.08, edge: [1, 0], pieces: [[8.8, 57.62, LOWER, 1], [55.25, 0, ONE_STEP, 0]] },
    { id: "E", from: 0.16, to: 0.24, top: 178.05, edge: [0, 0], pieces: [[8.8, 0, [[30, 0.4], [43.39, 0.1], [99.03, -0.6], [143.39, -1.2], [178.46, -1.8]], 0]] },
    { id: "NE", from: 0.24, to: 0.4, top: 178.05, edge: [0, 1], pieces: [[8.8, 109.86, [[30, 0.95], [37.32, 0.8], [43.39, 0.5], [56.69, -0.2], [71.15, -0.5], [86.64, -0.45], [99.03, -0.9], [104.19, -1.5], [109.86, -2.8]], 1], [107.49, 0, UPPER, 0]] },
    { id: "NW", from: 0.4, to: 0.6, top: 179.7, edge: [1, 1], pieces: [[8.8, 57.62, LOWER, 1], [55.25, 0, ONE_STEP, 0]] },
    { id: "Mid", from: 0.6, to: 0.8, top: 183.82, edge: [1, 1], pieces: [[8.8, 57.62, LOWER, 1], [55.25, 109.86, [[54.63, -3.9], [62.89, -3.0], [76.31, -1.5], [88.7, -0.8], [99.03, -1.1], [104.19, -1.7], [107.28, -2.3], [109.86, -3.0]], 1], [107.49, 0, UPPER, 0]] },
    { id: "SW", from: 0.8, to: 1, top: 184.65, edge: [1, 1], pieces: [[8.8, 109.86, [[30, -0.1], [43.39, -0.1], [56.69, -0.5], [71.15, -0.7], [86.64, -0.5], [99.03, -0.9], [104.19, -1.5], [107.28, -2.1], [109.86, -2.8]], 1], [107.49, 0, UPPER, 0]] },
  ];
  for (const petal of PETALS) {
    // Panes of equal width along the face: eight across Mid (counted), so about 2.1 m everywhere.
    const line = [];
    let length = 0;
    for (let i = 0; i <= 120; i++) {
      const u = petal.from + (petal.to - petal.from) * i / 120, [x, z] = basePlanXY(Math.min(u, 0.99999));
      if (i) length += Math.hypot(x - line[i - 1][1], z - line[i - 1][2]);
      line.push([u, x, z, length]);
    }
    petal.length = length;
    petal.panes = Math.round(length / 2.14);
    petal.at = s => {
      const want = clamp(s / petal.panes, 0, 1) * length;
      let i = 1;
      while (i < 120 && line[i][3] < want) i++;
      const a = line[i - 1], b = line[i];
      return a[0] + (b[0] - a[0]) * (want - a[3]) / (b[3] - a[3] || 1);
    };
    petal.pieces = petal.pieces.map(([bottom, top, keys, step]) => ({ bottom, top: top || petal.top, keys, step: !!step }));
  }
  function profile(keys, y) {
    let i = 1;
    while (i < keys.length - 1 && keys[i][0] < y) i++;
    const slope = k => {
      const a = keys[Math.max(0, k - 1)], b = keys[Math.min(keys.length - 1, k + 1)];
      return (b[1] - a[1]) / (b[0] - a[0]);
    };
    const [ya, a] = keys[i - 1], [yb, b] = keys[i], h = yb - ya, t = clamp((y - ya) / h, 0, 1), q = 1 - t;
    return (1 + 2 * t) * q * q * a + t * q * q * h * slope(i - 1) + t * t * (3 - 2 * t) * b - t * t * q * h * slope(i);
  }
  // Point on a petal: s in panes from its first edge, y in metres, out along the plan normal.
  function petalPoint(petal, piece, s, y, out = 0) {
    const u = petal.at(s) % 1;
    const low = tierSurfaceXY(1, u, Math.min(y, 30), 0), [nx, nz] = basePlanNormal(u);
    let shift = out;
    if (y > 30) {
      const keys = piece.keys;
      // Below 30 m the shared bowl formula holds, so a full-height piece only adds its change from there.
      shift += piece.bottom < 30 ? profile(keys, y) - keys[0][1] : 0;
      if (piece.bottom >= 30) {
        const [bx, bz, , t] = basePlanXY(u), c = Math.pow(1 - Math.sin(Math.PI * t), 2.2) * (1 - eastSpineWeight(u));
        shift += profile(keys, y) - 0.4 * c;
        return [bx + nx * shift, y, bz + nz * shift];
      }
    }
    return [low[0] + nx * shift, y, low[1] + nz * shift];
  }
  // Top edge of a piece: rounded down into the crease at the petal's outer corners.
  function petalTop(petal, piece, s) {
    const radius = piece.step ? 1.95 : 1.3, w = petal.length / petal.panes;
    const drop = (d, on) => on && d < radius ? radius - Math.sqrt(Math.max(0, radius * radius - (radius - d) ** 2)) : 0;
    return piece.top - drop(s * w, petal.edge[0]) - drop((petal.panes - s) * w, petal.edge[1]);
  }
  // Half-width of a petal opening, as a share of a pane, at height y of its band. Pointed ogee
  // tips on the tall lower louvres; short necks on round shoulders for the sky garden above.
  function openingHalf(band, y) {
    const low = band.bottom + (band === BAND1 ? 0.55 : 0.4), high = band.neck;
    if (y <= low || y >= high) return 0;
    const d = Math.min(y - low, high - y);
    if (band === BAND1) return 0.305 * Math.pow(smoothstep(0, 1, Math.min(1, d / 2.7)), 0.85);
    return d < 0.7 ? 0.05 * d / 0.7 : 0.05 + 0.24 * Math.sqrt(1 - (1 - Math.min(1, (d - 0.7) / 0.95)) ** 2);
  }
  // Curved sheet over panes [s0, s1] at the given heights; uv = (pane + 100 x petal, metres).
  function petalSheet(petal, piece, s0, s1, across, ys, out = 0, limit = false) {
    const pos = [], uv = [], idx = [], k = PETALS.indexOf(petal) * 100, cols = across + 1;
    for (const y0 of ys) for (let i = 0; i <= across; i++) {
      const s = s0 + (s1 - s0) * i / across, y = limit ? Math.min(y0, petalTop(petal, piece, s)) : y0;
      pos.push(...petalPoint(petal, piece, s, y, out));
      uv.push(k + s, y);
    }
    for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < across; i++) {
      const a = j * cols + i, c = a + cols;
      idx.push(a, a + 1, c, a + 1, c + 1, c);
    }
    return { pos, uv, idx };
  }
  function joinSheets(sheets) {
    const pos = [], uv = [], idx = [];
    for (const g of sheets) {
      const base = pos.length / 3;
      for (const v of g.pos) pos.push(v);
      for (const v of g.uv) uv.push(v);
      for (const v of g.idx) idx.push(v + base);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  // =========================================================================
  // 2. CALIBRATED ARCHITECTURAL MATERIALS & PROCEDURAL TEXTURES
  // =========================================================================
  // Distant tier: one storey of eight panes, and one pane of each petal band, drawn once and repeated.
  function farGlassTex() {
    const t = hk.canvas(512, 256, (c, w, h) => {
      const r = hk.rng(202407);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) {
        const k = 0.9 + r() * 0.2, x = i * 64, y = j * 64;
        c.fillStyle = `rgb(${112 * k},${146 * k},${178 * k})`; c.fillRect(x, y, 64, 64);
        c.fillStyle = `rgb(${132 * k},${164 * k},${192 * k})`; c.fillRect(x, y, 64, 14);
        if (r() < 0.06) { c.fillStyle = "#a9bac4"; c.fillRect(x + 3, y + 14, 58, 30); }
        c.fillStyle = "#3c5168"; c.fillRect(x, y, 3, 64); c.fillRect(x, y, 64, 4);
      }
    });
    // The mesh carries panes and metres, as close up: half-way in, the map puts the close model's glass on it.
    t.wrapT = T.RepeatWrapping; t.repeat.set(1 / 8, 1 / (4 * STOREY)); t.offset.y = -FLOOR3 / (4 * STOREY);
    return t;
  }
  function farBandTex(band) {
    return hk.canvas(64, 256, (c, w, h) => {
      c.fillStyle = "#85888b"; c.fillRect(0, 0, w, h);
      c.fillStyle = band === BAND1 ? "#1d2b2c" : "#15191b";
      const span = band.top - band.bottom;
      for (let y = 0; y < h; y++) {
        const half = openingHalf(band, band.top - span * y / h) * w;
        if (half) c.fillRect(w / 2 - half, y, half * 2, 1);
      }
      c.fillStyle = "#54575a"; c.fillRect(0, h * (band.top - band.coping) / span, w, 2);
    });
  }

  function makePaverTileTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = "#c2c6ca";
      c.fillRect(0, 0, w, h);
      const rng = hk.rng(202504);
      const step = 32;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const d = Math.floor((rng() - 0.5) * 14);
          const v = 194 + d;
          c.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
          c.fillRect(x + 1, y + 1, step - 2, step - 2);
        }
      }
      c.strokeStyle = "rgba(128,134,140,0.45)";
      c.lineWidth = 1.5;
      for (let i = 0; i <= w; i += step) {
        c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke();
        c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke();
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(0.18, 0.18);
    return t;
  }

  const paverTileTex = makePaverTileTex();

  // Close up, close/tower-glass.js replaces the shading of this material with traced reflections.
  const curtainGlassMat = new T.MeshStandardMaterial({
    color: far ? 0xc6c4bf : 0x6f8494, map: far ? farGlassTex() : null, roughness: 0.2, metalness: 0.1,
  });
  hk.glass("henderson_curtain", curtainGlassMat, far ? 0.34 : 0.42, 190, 2.14);
  const lobbyGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x4a5358 : 0x7699b2,
    roughness: 0.10,
    metalness: 0.20,
    transparent: !far,
    opacity: far ? 1.0 : 0.46,
    side: T.DoubleSide,
  });
  hk.glass("henderson_lobby_glass", lobbyGlassMat, 0.36, 20, 2.0);

  // Satin champagne-silver metallic finish for sculpted arcades, Cloud 39 ribs, and podium cradles
  const champagneMetalMat = new T.MeshStandardMaterial({
    color: 0xc8ccd0,
    roughness: 0.28,
    metalness: 0.52,
  });
  hk.satin(champagneMetalMat, 0.34);

  const louverBackingMat = new T.MeshStandardMaterial({
    color: 0x344350,
    roughness: 0.65,
    metalness: 0.34,
  });

  const darkInteriorMat = new T.MeshStandardMaterial({
    color: 0x19232c,
    roughness: 0.85,
    metalness: 0.08,
  });

  const terrazzoMat = new T.MeshStandardMaterial({
    color: 0xdcdfe2,
    roughness: 0.66,
    metalness: 0.06,
  });

  const paverMat = new T.MeshStandardMaterial({
    color: 0xc2c6ca,
    map: paverTileTex,
    roughness: 0.82,
    metalness: 0.04,
  });

  const darkGraniteMat = new T.MeshStandardMaterial({
    color: 0x262a2e,
    roughness: 0.34,
    metalness: 0.16,
  });

  const turfMat = new T.MeshStandardMaterial({
    color: 0x3f6934,
    roughness: 0.90,
    metalness: 0.0,
  });

  const shrubMat = new T.MeshStandardMaterial({
    color: 0x2c5628,
    roughness: 0.88,
    metalness: 0.0,
  });

  // =========================================================================
  // 3. GEOMETRY BUILDERS (VERIFIED OUTWARD NORMALS!)
  // =========================================================================
  function buildTierShellGeo(tier, yBotFn, yTopFn, nU, nY, outset = 0, uvHeightScale = 18.0) {
    const pos = [], uvs = [], idx = [];
    const cols = nU + 1;
    for (let j = 0; j <= nY; j++) {
      const fy = j / nY;
      for (let i = 0; i < cols; i++) {
        const u = i / nU;
        const yb = yBotFn(u), yt = yTopFn(u);
        const y = yb + (yt - yb) * fy;
        const [x, z] = tierSurfaceXY(tier, u, y, outset);
        pos.push(x, y, z);
        uvs.push(i / nU, (y - yb) / uvHeightScale);
      }
    }
    for (let j = 0; j < nY; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
        // Outward winding for u ordered SE->NE->NW->MidW->SW: (b-a) x (c-a) points OUTWARD!
        idx.push(a, b, c, b, d, c);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function buildHorizontalCapGeo(tier, yFn, nU, outset = 0, flipDown = false, centerY = null) {
    const ring = [];
    let cx = 0, cz = 0, cySum = 0;
    for (let i = 0; i < nU; i++) {
      const u = i / nU;
      const y = yFn(u);
      const [x, z] = tierSurfaceXY(tier, u, y, outset);
      ring.push([x, y, z]);
      cx += x; cz += z; cySum += y;
    }
    cx /= nU; cz /= nU;
    const cy = centerY !== null ? centerY : cySum / nU;
    const pos = [cx, cy, cz];
    for (const [x, y, z] of ring) pos.push(x, y, z);
    const idx = [];
    for (let i = 0; i < nU; i++) {
      const ni = (i + 1) % nU;
      // Ring goes CW in (x,z) viewed from +Y? Check: (0,-22) -> (-19,0) -> (0,+22) -> (+19,0) = CW from +Y!
      // Wait: from +Y looking down (-Y), +X is right, +Z is down. (0,-22) is top, (-19,0) is left, (0,+22) is bottom, (+19,0) is right -> CCW!
      // For CCW from +Y, cross((p_i - c), (p_ni - c)) points +Y? Let's verify:
      // p0=(0,0,-22), p1=(-19,0,0) -> (0,0,-22) x (-19,0,0) = (0, +418, 0) = +Y!
      if (!flipDown) idx.push(0, i + 1, ni + 1);
      else idx.push(0, ni + 1, i + 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function addPolySlab(parent, pts, y0, y1, mat, shadow = true) {
    const shape = new T.Shape();
    pts.forEach(([x, z], k) => (k === 0 ? shape.moveTo(x, -z) : shape.lineTo(x, -z)));
    shape.closePath();
    const g = new T.ExtrudeGeometry(shape, { depth: y1 - y0, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    g.translate(0, y0, 0);
    const m = new T.Mesh(g, mat);
    m.castShadow = shadow;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // =========================================================================
  // 4. THREE-TIER DOUBLE-CURVED BAUHINIA GLASS TOWER (ALL TIERS)
  // =========================================================================
  // Underside of the glass bowl, above the ground floor.
  const t1Under = new T.Mesh(buildHorizontalCapGeo(1, () => 8.85, 40, -0.1, true, 8.85), champagneMetalMat);
  if (far) tower.add(t1Under); // Up close podium-drive.js builds the ceiling.
  if (far) {
    const glass = [], bands = [[], []];
    const levels = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
    for (const petal of PETALS) for (const piece of petal.pieces) {
      const n = petal.panes, across = Math.ceil(n * 0.8), low = piece.bottom;
      const add = (list, ys, scale) => {
        const g = petalSheet(petal, piece, 0, n, across, ys, 0, true);
        for (let k = 0; k < g.uv.length; k += 2) { g.uv[k] *= scale[0]; g.uv[k + 1] = (g.uv[k + 1] - scale[1]) * scale[2]; }
        list.push(g);
      };
      const wall = (a, b, k) => add(glass, a < 9 ? [8.8, 10.5, 13, 18.5, ...levels(30, b, 3)] : levels(a, b, k), [1, 0, 1]);
      const banded = petal.id !== "E";
      if (low < 9) {
        if (banded) { wall(low, BAND1.bottom, 5); add(bands[0], levels(BAND1.bottom, BAND1.top, 4), [1, BAND1.bottom, 1 / (BAND1.top - BAND1.bottom)]); }
        else wall(low, piece.top, 3);
      }
      const reaches2 = banded && low < BAND2.bottom && piece.top > BAND2.bottom;
      if (reaches2) {
        wall(low < 9 ? BAND1.top : low, BAND2.bottom, 6);
        add(bands[1], levels(BAND2.bottom, BAND2.top, 3), [1, BAND2.bottom, 1 / (BAND2.top - BAND2.bottom)]);
      }
      if (banded && piece.top > BAND2.top) wall(Math.max(low, reaches2 ? BAND2.top : low), piece.top, 8);
      // Side returns, where a petal stands in front of its neighbour.
      for (const [s, sign] of [[0, 1], [n, -1]]) {
        if (!banded) continue;
        const side = PETALS.indexOf(petal) * 100 + n * 0.5, ys = levels(Math.max(low, 30), piece.top - 1, 6), pos = [], uv = [], idx = [];
        ys.forEach((y, r) => { pos.push(...petalPoint(petal, piece, s, y), ...petalPoint(petal, piece, s, y, -3)); uv.push(side, y, side + 1.4, y);
          if (r) idx.push(...(sign > 0 ? [2 * r - 2, 2 * r, 2 * r - 1, 2 * r - 1, 2 * r, 2 * r + 1] : [2 * r - 2, 2 * r - 1, 2 * r, 2 * r - 1, 2 * r + 1, 2 * r])); });
        glass.push({ pos, uv, idx });
      }
    }
    const main = new T.Mesh(joinSheets(glass), curtainGlassMat);
    main.castShadow = true;
    tower.add(main);
    [BAND1, BAND2].forEach((band, i) => {
      tower.add(new T.Mesh(joinSheets(bands[i]), new T.MeshStandardMaterial({ map: farBandTex(band), roughness: 0.42, metalness: 0.3 })));
    });
    // Terraces behind the copings, the skylight half of the roof and the planted half.
    const cap = (list, inset, mat, y) => {
      const pts = [];
      for (const [petal, piece] of list) for (let i = 0; i < 6; i++) { const p = petalPoint(petal, piece, petal.panes * i / 6, Math.min(y, piece.top), inset); pts.push([p[0], p[2]]); }
      return pts;
    };
    const farRoofGlass = new T.MeshStandardMaterial({ color: 0x6d8496, roughness: 0.3, metalness: 0.2 });
    const whole = piece => PETALS.map(p => [p, piece(p)]);
    addPolySlab(tower, cap(whole(p => p.pieces[0]), -0.4, 0, BAND1.top - 0.95), BAND1.top - 1.35, BAND1.top - 0.75, turfMat, false);
    addPolySlab(tower, cap(whole(p => p.pieces.find(q => q.top > 110)), -0.4, 0, BAND2.top - 0.75), BAND2.top - 1.25, BAND2.top - 0.65, turfMat, false);
    addPolySlab(roof, cap(whole(p => p.pieces.at(-1)), -0.2, 0, 177.6), 177, 177.6, paverMat, false);
    addPolySlab(roof, [[-10, -17], [-6, -17], [-6, 17], [-10, 17]], 177.6, 177.9, turfMat, false);
    [["NW", 179.2], ["Mid", 183.4], ["SW", 184.1]].forEach(([id, y], i) => {
      const petal = PETALS.find(p => p.id === id), piece = petal.pieces.at(-1), rim = [];
      for (let k = 0; k <= 8; k++) { const p = petalPoint(petal, piece, petal.panes * k / 8, y, -0.1); if (p[0] > 0.6) rim.push([p[0], p[2]]); }
      const ends = i === 0 ? [[0.6, 8.6], [0.6, 20]] : i === 1 ? [[0.6, -8.2], [0.6, 8.6]] : [[0.6, -20.6], [0.6, -8.2]];
      addPolySlab(roof, [...rim, ...ends], 177.6, y, farRoofGlass, false);
    });
  }

  // =========================================================================
  // 6. GROUND PODIUM LOBBY, SITE PLAZA & LAMBETH WALK ART GARDEN BASE
  // Strictly bounded clear of BOA (x <= -46.2), BOC (z <= -74.8), CKCentre (x >= +95.3), Lippo (x <= -66.8)!
  // =========================================================================
  // The second-floor walkway, the leaning columns and the ground lobby share these shapes in both tiers.
  // Plan positions come from OpenStreetMap ways 1304800756-60 and photographs of 2024-09 to 2025-08.
  const podiumKit = (() => {
    const Y = { under: 4.5, deck: 5.65, sill: 6.35, head: 8.65, roof: 9.4 };
    // Evenly spaced points on a Catmull-Rom curve: x, z, distance s, and the normal to the left of travel.
    function path(points, step) {
      const curve = new T.CatmullRomCurve3(points.map(([x, z]) => new T.Vector3(x, 0, z)), false, "centripetal");
      curve.arcLengthDivisions = 400;
      const length = curve.getLength(), n = Math.max(2, Math.round(length / step));
      return Array.from({ length: n + 1 }, (_, i) => {
        const p = curve.getPointAt(i / n), t = curve.getTangentAt(i / n), l = Math.hypot(t.x, t.z);
        return { x: p.x, z: p.z, s: length * i / n, nx: -t.z / l, nz: t.x / l };
      });
    }
    // Rows of [x, y, z] joined into a surface. u runs along the rows and v across them, both in metres.
    // back: measure v from the far end of each row.
    function loft(rows, us, closed = false, back = false, smooth = false) {
      const pos = [], uv = [], idx = [], m = rows[0].length;
      rows.forEach((row, i) => {
        let v = back ? -row.reduce((sum, p, j) => j ? sum + Math.hypot(p[0] - row[j - 1][0], p[1] - row[j - 1][1], p[2] - row[j - 1][2]) : 0, 0) : 0;
        row.forEach((p, j) => {
          if (j) v += Math.hypot(p[0] - row[j - 1][0], p[1] - row[j - 1][1], p[2] - row[j - 1][2]);
          pos.push(p[0], p[1], p[2]); uv.push(us ? us[i] : i, v);
        });
      });
      for (let i = 0; i + 1 < rows.length; i++) for (let j = 0; j + 1 < m; j++) {
        const p = i * m + j, q = p + m;
        idx.push(p, q, p + 1, p + 1, q, q + 1);
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      // Tangents weighted by the distance to each neighbour: rows crowd at the openings, and normals averaged by
      // area would show every one of them in the reflections.
      if (smooth) {
        const normal = g.attributes.normal, slope = (p, a, b) => {
          const d = q => q ? Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) : 0, h = d(a), l = d(b), t = [0, 0, 0];
          for (let c = 0; c < 3; c++) t[c] = (l > 1e-5 ? (b[c] - p[c]) / l * (h > 1e-5 ? h : 1) : 0) + (h > 1e-5 ? (p[c] - a[c]) / h * (l > 1e-5 ? l : 1) : 0);
          return t;
        };
        rows.forEach((row, i) => row.forEach((p, j) => {
          const a = slope(p, rows[i - 1]?.[j], rows[i + 1]?.[j]), b = slope(p, row[j - 1], row[j + 1]);
          const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = Math.hypot(...n);
          if (l > 1e-9) normal.setXYZ(i * m + j, n[0] / l, n[1] / l, n[2] / l);
        }));
      }
      if (closed) { // one shading normal across the seam
        const n = g.attributes.normal;
        for (let i = 0; i < rows.length; i++) {
          const p = i * m, q = p + m - 1, v = [0, 1, 2].map(k => n.array[p * 3 + k] + n.array[q * 3 + k]), l = Math.hypot(...v) || 1;
          for (const e of [p, q]) n.setXYZ(e, v[0] / l, v[1] / l, v[2] / l);
        }
      }
      return g;
    }
    const nearest = (line, x, z) => line.reduce((m, p) => Math.hypot(p.x - x, p.z - z) < Math.hypot(m.x - x, m.z - z) ? p : m).s;
    // Height range of the opening at distance s. Holes [from, to, sill?] end in half circles.
    function opening(holes, s) {
      for (const [from, to, sill = Y.sill] of holes) {
        if (s <= from || s >= to) continue;
        const mid = (sill + Y.head) / 2, half = (Y.head - sill) / 2, d = Math.min(s - from, to - s, half);
        const h = Math.sqrt(Math.max(0, half * half - (half - d) ** 2));
        return [mid - h, mid + h];
      }
      return [7.5, 7.5];
    }
    // Extra rings where an opening curves, so its round ends stay round.
    function refine(line, holes, more = []) {
      const at = s => {
        let k = line.findIndex(p => p.s >= s); if (k < 1) k = 1;
        const a = line[k - 1], b = line[k], f = (s - a.s) / (b.s - a.s || 1), m = (p, q) => p + (q - p) * f;
        // Cubic between the points, so that added ones do not show as facets.
        const h = b.s - a.s || 1, f2 = f * f, f3 = f2 * f, c = (p, q, tp, tq) => (2 * f3 - 3 * f2 + 1) * p + (f3 - 2 * f2 + f) * h * tp + (3 * f2 - 2 * f3) * q + (f3 - f2) * h * tq;
        const nx = m(a.nx, b.nx), nz = m(a.nz, b.nz), l = Math.hypot(nx, nz) || 1;
        return { x: c(a.x, b.x, a.nz, b.nz), z: c(a.z, b.z, -a.nx, -b.nx), s, nx: nx / l, nz: nz / l };
      };
      const extra = [...more];
      for (const [from, to] of holes) for (const d of [0, .015, .07, .17, .32, .52, .8, 1.15]) extra.push(from + d, to - d);
      const end = line[line.length - 1].s;
      return [...line, ...extra.filter(s => s > .01 && s < end - .01).map(at)].sort((p, q) => p.s - q.s);
    }
    // Skins of one side of the walkway. half(s): half width. side 1 is left of travel. The shell is a rounded
    // eyebrow above the opening and a deep curl below it. leg(s) = { b, inset } lets the curl run down to height b:
    // the walkway stands on that leg, one skin with it.
    const arc = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(Math.cos(i / n * Math.PI / 2), Math.sin(i / n * Math.PI / 2)));
    const upper = (w, hi, n) => [[0, 9.5], ...arc(n, (c, q) => [w - Math.min(.5, w) * (1 - q), 9.02 + .46 * c]), [w, Math.max(hi, 8.65)], [w, hi]];
    function lower(w, lo, n, leg) {
      const R = Math.min(1.4, w - .02); // the curl narrows with the nose
      const curl = y => y > 5.9 ? w : w - R + R * Math.sqrt(1 - ((5.9 - y) / 1.4) ** 2);
      if (!leg) return [[curl(lo), lo], [curl(lo), Math.max(lo, (lo + 5.9) / 2)], ...arc(n, (c, q) => 5.9 - 1.4 * q > lo ? [curl(lo), lo] : [w - R + R * c, 5.9 - 1.4 * q]), [Math.min(.35, (w - R) / 2), Y.under], [0, Y.under]];
      // The curl tightens to a small corner on the way down, and the inner side flows back into the belly.
      // Below `hinge` the upright edges of the leg are rounded by `inset`.
      const { b, inset, hinge = 0 } = leg, drop = Y.under - b, k = smoothstep(0, 1.3, drop), r = Math.min(1.4, w - .06) - 1.18 * k, back = Math.max(.04, w - 1.55 + .4 * k);
      const r1 = Math.min(.22, drop * .3), ry = Math.min(.8, drop * .7), rx = Math.min(.7, Math.max(0, back - .1));
      const low = y => { const t = Math.min(1, Math.max(0, (hinge + .22 - y) / .22)); return inset * (1 - Math.sqrt(1 - t * t)); };
      const wide = Math.min(.22, (w - r - back) * .8), turn = hinge ? [.22, .17, .11, .05, .015, 0].map(q => hinge + q) : null;
      return [[w, lo], [w, (lo + 5.9) / 2], [w, 5.9], [w, (5.9 + Math.max(b + r, hinge + .22)) / 2],
        ...Array.from({ length: 6 }, (_, q) => { const y = turn ? turn[q] : b + r; return [w - low(y), y]; }),
        ...arc(n, (c, q) => { const y = b + r * (1 - q); return [w - low(b) - r + r * c, y]; }),
        ...arc(4, (c, q) => [back + low(b) + wide * (1 - q), b + r1 * (1 - c)]),
        ...Array.from({ length: 6 }, (_, q) => { const y = turn ? turn[5 - q] : b + r1; return [back + low(y), y]; }),
        ...arc(7, (c, q) => [back - rx * (1 - c), Y.under - ry * (1 - q)]), [Math.min(.35, back / 3) * .2, Y.under], [0, Y.under]];
    }
    function skins(line, side, half, holes, coarse, leg) {
      const at = (p, [o, y]) => [p.x + p.nx * o * side, y, p.z + p.nz * o * side], us = line.map(p => p.s), n = coarse ? 3 : 7;
      const make = (profile, back) => loft(line.map(p => profile(p).map(q => at(p, q))), us, false, back, !coarse);
      const w = p => half(p.s), gap = p => opening(holes, p.s);
      const parts = [make(p => upper(w(p), gap(p)[1], coarse ? 2 : 4)), make(p => lower(w(p), Math.max(gap(p)[0], Y.deck), n, leg?.(p.s)), true)];
      if (coarse) return { steel: parts };
      // The head and the sill of the opening; the inner half of the sill is a pale coping.
      parts.push(make(p => { const [, hi] = gap(p); return [[w(p), hi], [w(p) - .42, hi]]; }), make(p => { const [lo] = gap(p); return [[w(p) - .2, lo], [w(p), lo]]; }));
      const cove = arc(5, (c, q) => [.42 + .42 * (1 - c), 8.72 + .4 * q]);
      return {
        steel: parts,
        coping: [make(p => { const [lo] = gap(p); return [[w(p) - .43, lo - .035], [w(p) - .43, lo + .006], [w(p) - .2, lo + .006]]; })],
        lining: [make(p => { const [, hi] = gap(p); return [[w(p) - .42, hi], ...cove.map(([o, y]) => [w(p) - o, y])]; }), make(p => { const [lo] = gap(p); return [[w(p) - .42, Y.deck], [w(p) - .42, Math.max(lo, Y.deck)]]; })],
        ceiling: [make(p => [[w(p) - .84, 9.12], [0, 9.12]])],
        deck: [make(p => [[0, Y.deck], [w(p) - .42, Y.deck]])],
      };
    }
    const lines = {
      north: [[-43.7, 19.3], [-36, 19.3], [-28, 19.3], [-21, 19.4], [-15, 20], [-8, 20.45], [0, 20.5], [7, 20.4], [12, 20.05], [15.3, 18.6], [17, 15.8], [17.3, 13.2]],
      south: [[22.5, -24.7], [21.2, -22.3], [18.8, -20.8], [15, -20.4], [8, -20.5], [0, -20.5], [-8, -20.45], [-15, -20.1], [-21, -19.9], [-28, -20.1], [-31.4, -20.4], [-33.6, -21.3], [-35.1, -22.9], [-36.6, -25.4]],
      link: [[11.5, 18.4], [11.5, 8], [11.7, 0], [11.5, -9], [11.5, -18.4]],
    };
    const ground = [[-18.4, 10], [-15.5, 12.5], [-10, 13.6], [-4, 13.9], [2, 13.6], [6.4, 12], [8.6, 8.5], [8.9, 4], [8.4, -1], [7.7, -6.5], [6.3, -11.4], [4.2, -14], [1.7, -15], [-1.2, -14.65], [-3, -14.9]];
    // The paved site, inside the pavements of the garden plan.
    const site = [[-34, -25], [-20, -30.5], [16.5, -30.5], [25.5, -22], [25.5, 25.5], [-34, 25.5]];
    // Leaning columns: north pair and south pair, [x, z] at the foot and x at the head (y 17.9).
    const columns = [[-8.3, 24.6, -7.7, 1], [11.3, 24.6, 9.9, 1], [10.2, -24.4, 9.3, -1], [-10.2, -24.4, -9.2, -1]];
    // Point of the glass bowl at height y with a given x, on the north (1) or south (-1) face.
    function bowl(y, x, side, out = 0) {
      let a = side > 0 ? .28 : .84, b = side > 0 ? .53 : 1.12;
      for (let i = 0; i < 26; i++) {
        const m = (a + b) / 2, px = tierSurfaceXY(1, m, y, out)[0];
        if ((px < x) === (side > 0)) a = m; else b = m;
      }
      return tierSurfaceXY(1, (a + b) / 2, y, out)[1];
    }
    function column([fx, fz, hx, side], rings, corner) {
      const rows = [], us = [], top = 17.9;
      for (let i = 0; i <= rings; i++) {
        const f = i / rings, y = top * f, k = f * f * (3 - 2 * f);
        const w = 1.18 - .33 * f, d = .92 - .42 * f;
        const headZ = bowl(Math.max(y, 9), hx, side, -d + .3), cx = fx + (hx - fx) * f, cz = fz + (bowl(top, hx, side, -d + .3) - fz) * k;
        const z = y > 13 ? cz + (headZ - cz) * smoothstep(13, 17.9, y) : cz, row = [];
        for (let q = 0; q < 4; q++) for (let c = 0; c <= corner; c++) {
          const a = (q + c / corner) * Math.PI / 2, r = Math.min(.42, d * .8), sx = q === 0 || q === 3 ? 1 : -1, sz = q < 2 ? 1 : -1;
          row.push([cx + sx * (w - r) + Math.cos(a) * r, y, z + sz * (d - r) + Math.sin(a) * r]);
        }
        // Close up, extra points beside the corners keep the shading of the flat faces flat.
        const flat = corner < 2 ? row : row.flatMap((p, i) => {
          if (i % (corner + 1) !== corner) return [p];
          const q = row[(i + 1) % row.length];
          return [p, ...[.06, .94].map(e => p.map((v, k) => v + (q[k] - v) * e))];
        });
        flat.push(flat[0]); rows.push(flat); us.push(y);
      }
      return loft(rows, us, true);
    }
    return { Y, path, loft, nearest, opening, refine, skins, lines, site, ground, columns, column, bowl };
  })();
  // Paved ground of the site; close up, podium.js lays the same setts as the garden.
  const farPaving = new T.MeshStandardMaterial({ color: 0xa3a099, roughness: 0.88 });
  if (far) addPolySlab(plaza, podiumKit.site, -0.10, 0.02, farPaving, false);

  // Lambeth Walk garden and the pavements round the site. Planter outlines (x, z in metres, foot of
  // the stone lip) were traced on the 2025 aerial photograph and checked in six ground photographs.
  const gardenPlan = garden.userData.plan = {
    A: [[20.3, 52.1], [19.6, 54.6], [17, 56.7], [13.8, 57.5], [10.6, 57], [7.4, 55.4], [5.4, 52.6], [4.7, 49.6], [5.5, 47], [7.6, 45.8], [10, 45.8], [11.7, 46.9], [12.4, 48.6], [12.1, 50.6], [11.6, 52.4], [12.4, 53.9], [14.1, 54.3], [15.7, 53.2], [16, 51.4], [15.3, 49.4], [16.3, 47.8], [18.3, 48]],
    B: [[-2.2, 51.6], [-2.7, 53.7], [-5.2, 55.6], [-9.7, 56.6], [-14.2, 56], [-19, 54.7], [-23.5, 52.3], [-27, 49], [-29.4, 45.2], [-30.8, 41], [-31.2, 35.6], [-30.5, 31.6], [-28.4, 29.3], [-26.1, 29.2], [-24, 30.4], [-22.4, 32.5], [-21.4, 34.9], [-20.6, 37.1], [-20.7, 38.9], [-22, 39.5], [-23.8, 39.2], [-25.6, 39.6], [-26.4, 41.2], [-26.2, 43.2], [-25.2, 45.1], [-23.7, 46], [-22.3, 45.2], [-21.1, 44.7], [-20.1, 45.4], [-19.8, 46.9], [-20.2, 49], [-19.4, 51.4], [-17.2, 52.9], [-14.6, 52.8], [-13.3, 51.7], [-13.7, 50.5], [-15.6, 49.8], [-17.3, 48.4], [-17.9, 46.6], [-17.4, 44.2], [-15.6, 42.2], [-12.8, 41.6], [-9.7, 42.9], [-6.4, 45.2], [-3.6, 48.4]],
    C: [[-15.3, 37.6], [-13.4, 38.2], [-10.8, 37.8], [-7.8, 36.9], [-5.6, 35.4], [-4.2, 33.2], [-4, 31], [-4.8, 29.3], [-6.7, 28.2], [-9.5, 27.8], [-12.5, 27.9], [-16, 28], [-19, 28.2], [-20.9, 28.7], [-21.5, 29.9], [-20.8, 31.2], [-19.2, 31.9], [-17.3, 32.3], [-15.9, 33.3], [-15.5, 34.7], [-15.9, 36.2]],
    E: [[16.3, 37.2], [16, 38.8], [14.2, 39.6], [11.5, 40.2], [8.9, 39], [7.2, 37.2], [6.8, 35.2], [8.2, 34], [10, 34.6], [11.6, 35.8], [13.6, 35.7], [15.4, 35.6]],
    E2: [[21.8, 36.4], [19.6, 36.6], [18.3, 35.2], [18.2, 33.5], [19.6, 32.8], [21.6, 33.4], [22.4, 34.9]],
    F: [[-.4, 26.4], [-.8, 27.6], [-2.4, 28.1], [-4.2, 27.6], [-4.7, 26.4], [-2.6, 26]],
    kerb: [[25.6, 52], [24.6, 56], [21.8, 59], [18, 60], [5, 60], [-9.7, 60.1], [-15.4, 59.7], [-21, 58.6], [-25.5, 56.6], [-29, 53.2], [-31.6, 49.4], [-33.6, 45.2], [-34.9, 41.5], [-35.4, 37], [-35.4, -30], [-34.2, -33.6], [-31, -34.4], [4, -31.9], [12, -31.2], [19, -30], [23.4, -27.2], [25.4, -22.5], [25.6, -16]],
    site: [[-33.9, -24.9], [-20, -30.4], [16.4, -30.4], [25.4, -21.9], [25.4, 25.5], [-33.9, 25.5]],
    verge: [[18.1, -29.35], [17.4, -29.75], [12, -30.75], [4, -31.45], [-4, -32], [-12, -32.55], [-14.5, -32.5], [-14.6, -31.7], [-12, -31.1], [-4, -30.6], [4, -29.9], [10, -29.1], [14.5, -28.5], [17.4, -28.4], [18.2, -28.8]],
    squares: [[-8.5, 41], [-14.6, 40.4], [-18.6, 43], [-20.6, 41.6, 1, 1], [-18.6, 49.2], [-18.2, 39.6], [-23.2, 42.2, 3, 2], [3.6, 32.8, 4, 3], [-1.7, 31, 2, 3], [-3, 38.2, 2, 2], [14, 51.4], [-18.2, 36.4]],
    lamps: [[-10.4, 33.2, 5.4, 3, .5], [-10.9, 48.9, 5.6, 2, .5], [-7.7, 58, 5.6, 2], [-7.1, 58, 5.6, 1], [-21.9, 56.2, 5.6, 2], [-20.9, 46.6, 5.4, 3, .5], [-23.1, 33.9, 5.4, 2, .5], [13.4, 58.6, 5.6, 2]],
    // x, z, height, spread, kind
    trees: [[-14.9, 46.4, 18.4, 3, "hoop"], [-9.6, 52.4, 12, 1.9, "pine"], [-23, 50.4, 20, 2.5, "pine"], [-27.4, 38, 22, 3.7, "pine"], [-21.4, 52.2, 9, 1.7, "pine"], [-27.7, 46.6, 10.5, 2.4, "pine"], [-25, 33.4, 9, 2, "pine"],
      [-12.4, 32.8, 5.6, 1.9, "leaf"], [-17.3, 30.4, 5.6, 2.2, "leaf"], [-16.4, 54.2, 5.2, 2.6, "leaf"], [-28.3, 33.6, 5.6, 2.6, "dark"], [-29, 40.8, 5, 2.1, "dark"], [-23, 36.4, 7, 2.2, "dark"], [19, 52.4, 6.8, 1.9, "olive"], [14.4, 56, 6.2, 1.6, "olive"], [10.6, 55, 5.4, 1.7, "olive"]],
  };
  if (far) addPolySlab(garden, [...gardenPlan.kerb.filter(p => p[1] > 30), [-35.4, 25.5], [25.6, 25.5]], -0.10, 0.04, new T.MeshStandardMaterial({ color: 0xa3a099, roughness: 0.88 }), false);

  // =========================================================================
  // 7. DISTANT "MAP" LIGHTWEIGHT SILHOUETTE BRANCH (ZERO close/ leakage!)
  // =========================================================================
  if (far) { // podium
    const farBridge = new T.MeshStandardMaterial({ color: 0xb9b5aa, roughness: 0.85 });
    const { path, loft, skins, nearest, lines, ground, columns, column } = podiumKit;
    const put = (g, m, group = podium) => { const mesh = new T.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); };
    const farSteel = new T.MeshStandardMaterial({ color: 0xa4a5a6, roughness: 0.45, metalness: 0.35, side: T.DoubleSide }), shadow = new T.MeshStandardMaterial({ color: 0x59646b, roughness: 0.6, side: T.DoubleSide });
    for (const name of ["north", "south"]) {
      const line = path(lines[name], 1.8), end = line[line.length - 1].s, hole = name === "north" ? [nearest(line, -16.4, 19.9), nearest(line, 9, 20)] : [nearest(line, 13, -20), end + 1.2];
      for (const side of [1, -1]) {
        const gap = side > 0 ? hole : [1, end - 1], span = line.filter(p => p.s >= gap[0] && p.s <= gap[1]);
        for (const g of skins(line, side, () => 2, [gap], true).steel) put(g, farSteel);
        // The shaded passage seen through the opening.
        put(loft(span.map(p => [6.1, 8.9].map(y => [p.x + p.nx * side * 1.6, y, p.z + p.nz * side * 1.6]))), shadow);
      }
    }
    for (const c of columns) put(column(c, 3, 1), farSteel);
    const wall = path(ground, 3);
    put(loft(wall.map(p => [[p.x, 0, p.z], [p.x, 4.4, p.z], [p.x, 8.85, p.z]])), lobbyGlassMat);
    put(new T.BoxGeometry(14, 8.8, 24).translate(-11.6, 4.4, -1.5), darkInteriorMat);
    put(new T.BoxGeometry(11.6, 4.5, 2.8).translate(9.6, 6.85, 27.5), farSteel);
    for (const [ax, az, bx, bz] of [[15.4, 27.6, 38.4, 31.8], [22.5, -24.7, 27.4, -34.5], [27.4, -34.5, 7, -34], [7, -34, -2.6, -26.3]])
      for (const [y, h] of [[5.4, .6], [8.5, .2]]) put(new T.BoxGeometry(Math.hypot(bx - ax, bz - az), h, 3).rotateY(-Math.atan2(bz - az, bx - ax)).translate((ax + bx) / 2, y, (az + bz) / 2), farBridge, bridges);
    for (const [x, z] of [[17.6, 27.8], [37.2, 31.6], [23, -25.8], [-42, 19.3], [-35.9, -24.2]]) put(new T.CylinderGeometry(.5, .5, 5.2, 8).translate(x, 2.6, z), farSteel, bridges);
  }
  if (far) { // grounds
    // The garden from afar: pale lips, rolling green, the pool and its steel tree, each real tree.
    const lipFar = new T.MeshStandardMaterial({ color: 0xc4c2bc, roughness: 0.8 });
    const bedFar = new T.MeshStandardMaterial({ color: 0x30472a, roughness: 0.95 });
    const green = { hoop: 0x2c3f27, pine: 0x263a24, leaf: 0x4f682f, dark: 0x33502a, olive: 0x4e5530 };
    const inwards = (pts, d) => { const n = pts.length; let area = 0; pts.forEach(([x, z], i) => { const q = pts[(i + 1) % n]; area += x * q[1] - q[0] * z; }); const s = Math.sign(area); return pts.map(([x, z], i) => { const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); return [x - dz / l * d * s, z + dx / l * d * s]; }); };
    for (const key of ["A", "B", "C"]) { addPolySlab(garden, gardenPlan[key], 0.04, 0.62, lipFar, false); addPolySlab(garden, inwards(gardenPlan[key], 0.55), 0.62, 1.12, bedFar, false); }
    for (const key of ["E", "E2", "F"]) addPolySlab(garden, gardenPlan[key], 0.04, 0.4, bedFar, false);
    const farPool = new T.Mesh(new T.CylinderGeometry(5.05, 5.05, 0.36, 28), darkGraniteMat);
    farPool.position.set(0, 0.22, 41); garden.add(farPool);
    const farTree = new T.Mesh(new T.LatheGeometry([[1.77, 0.4], [1.08, 2.8], [1.05, 4.2], [2.4, 5.9], [4.7, 7.4]].map(q => new T.Vector2(...q)), 20), new T.MeshStandardMaterial({ color: 0xa9aaa8, roughness: 0.4, metalness: 0.4, side: T.DoubleSide, transparent: true, opacity: 0.5 }));
    farTree.position.set(0, 0, 41); garden.add(farTree);
    const crowns = {}, stems = [], rr = hk.rng(41);
    const tri = (kind, ...v) => (crowns[kind] ??= []).push(...v.flat());
    for (const [x, z, h, R, kind] of gardenPlan.trees) {
      const y0 = 0.6, conifer = kind === "hoop" || kind === "pine";
      stems.push([x, z, y0 + h * (conifer ? 0.96 : 0.6), h * 0.014]);
      if (conifer) {
        // Ragged stars of five or six limbs, drooping, one above the other.
        for (let t = kind === "hoop" ? 0.34 : 0.15; t < 0.99; t += (kind === "hoop" ? 0.055 : 0.6) / (kind === "hoop" ? 1 : h)) {
          const n = 6, a0 = rr() * 6.28, reach = R * Math.pow(1 - t, 0.62) + 0.12, y = y0 + h * t;
          for (let k = 0; k < n; k++) { const a = a0 + k / n * 6.283, q = reach * (0.65 + rr() * 0.5), dip = kind === "hoop" ? 0.35 : -0.16; const p = (b, l, u) => [x + Math.cos(b) * l, y + u, z + Math.sin(b) * l]; tri(kind, [x, y + 0.22, z], p(a + 0.36, q * 0.7, q * dip * 0.6), p(a, q, q * dip)); tri(kind, [x, y + 0.22, z], p(a, q, q * dip), p(a - 0.36, q * 0.7, q * dip * 0.6)); }
        }
      } else {
        const g = new T.IcosahedronGeometry(1, 2), p = g.attributes.position, by = y0 + h * 0.62;
        const at = i => { const v = [p.getX(i), p.getY(i), p.getZ(i)], k = 0.86 + 0.2 * Math.sin(v[0] * 5 + x) * Math.sin(v[1] * 6) + 0.16 * Math.sin(v[2] * 7 + z); return [x + v[0] * R * k, by + v[1] * h * 0.4 * k, z + v[2] * R * k]; };
        for (let i = 0; i < p.count; i += 3) tri(kind, at(i), at(i + 1), at(i + 2));
      }
    }
    for (const [kind, list] of Object.entries(crowns)) { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(list, 3)); g.computeVertexNormals(); garden.add(new T.Mesh(g, new T.MeshStandardMaterial({ color: green[kind], roughness: 0.95, side: T.DoubleSide }))); }
    const farStem = new T.InstancedMesh(new T.CylinderGeometry(0.5, 1, 1, 5), new T.MeshStandardMaterial({ color: 0x5d5345, roughness: 0.95 }), stems.length), stemAt = new T.Matrix4();
    stems.forEach(([x, z, h, r], i) => farStem.setMatrixAt(i, stemAt.makeScale(r, h, r).setPosition(x, h / 2, z)));
    garden.add(farStem);
    // The three timber trees: a trunk and five bent limbs each.
    const limbs = [[0, 0, 0, 0.4], [0, 0.4, 0.14, 0.84], [0.14, 0.84, 0.52, 0.95], [0, 0.42, -0.24, 1], [0, 0.4, -0.63, 0.86], [0, 0.36, -0.7, 0.5]], golden = [[13.6, 37.8, 4.9], [9, 35.9, 3.4], [20.2, 34.2, 4.3]];
    const farGold = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshStandardMaterial({ color: 0xcdb193, roughness: 0.7 }), limbs.length * golden.length), up = new T.Vector3(0, 1, 0);
    golden.forEach(([x, z, h], i) => limbs.forEach(([u0, v0, u1, v1], j) => {
      const a = new T.Vector3(x - 0.7 * u0 * h, v0 * h, z + 0.7 * u0 * h), d = new T.Vector3(x - 0.7 * u1 * h, v1 * h, z + 0.7 * u1 * h).sub(a), l = d.length();
      farGold.setMatrixAt(i * limbs.length + j, stemAt.compose(a.addScaledVector(d, 0.5), new T.Quaternion().setFromUnitVectors(up, d.normalize()), new T.Vector3(0.045 * h, l, 0.045 * h)));
    }));
    garden.add(farGold);
  }

  // =========================================================================
  // 8. CLOSE-UP & VIEWER DETAILS (6 Blender 5.2.6 LTS sculpted meshes + interiors + signage + Art Garden + night)
  // =========================================================================
  let closeCtrl = null;
  if (!far && typeof window.buildTheHendersonCloseDetails === "function") {
    closeCtrl = window.buildTheHendersonCloseDetails({
      T, root, hk, atlas,
      groups: { tower, podium, roof, plaza, garden, bridges, nightGroup },
      mats: {
        curtainGlassMat, lobbyGlassMat, champagneMetalMat, louverBackingMat, darkInteriorMat, terrazzoMat,
        paverMat, darkGraniteMat, turfMat, shrubMat,
      },
      petals: { STOREY, FLOOR3, BAND1, BAND2, PETALS, petalPoint, petalTop, petalSheet, joinSheets, openingHalf, addPolySlab, buildHorizontalCapGeo },
      math: {
        clamp, smoothstep, catmullRomOpen, basePlanXY, basePlanNormal,
        lobeStaggerLevels, eastSpineWeight, tierSurfaceXY, tierSurfaceNormal, podiumKit,
      },
    });
  }

  // =========================================================================
  // 9. VIEWER CAMERAS & NIGHT LIGHTING SWITCHER (detailViews.night.lightScale = [r,g,b]!)
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [0, 89, 4],
      theta: 0.92,
      phi: 1.24,
      span: 228,
      frameWidth: 168,
      mobile: { span: 252, frameWidth: 184, phi: 1.22 },
      note: "花蕾全景 · 六片曲面玻璃花瓣、上下兩道尖拱開口帶、Cloud 39 天幕與琳寶徑藝術花園",
    },
    west: {
      target: [2, 89, 0],
      theta: 1.72,
      phi: 1.44,
      distance: 256,
      fieldOfView: 48,
      mobile: { distance: 296, fieldOfView: 52 },
      note: "遮打花園西立面 · 三片花瓣各自高低收分，摺縫鑲淺色金屬邊，下帶高窗百葉、上帶空中花園",
    },
    north: {
      target: [-21.9, 3.1, 21.3],
      theta: -0.88,
      phi: 1.69,
      distance: 10.6,
      fieldOfView: 64,
      mobile: { distance: 12.5, fieldOfView: 70 },
      note: "東北角入口 · 花崗石名牌花槽、鳥巢蕨與桫欏、不鏽鋼天橋底的吊碟裝置及東面垂直綠牆",
    },
    east: {
      target: [-4, 89, 2],
      theta: -1.78,
      phi: 1.38,
      distance: 254,
      fieldOfView: 48,
      mobile: { distance: 292, fieldOfView: 52 },
      note: "東面核心與綠牆 · 平直的核心筒玻璃面夾在東南、東北兩片花瓣之間，下方為垂直綠牆",
    },
    podium: {
      target: [8.5, 3.9, -1],
      theta: 1.03,
      phi: 1.68,
      distance: 21,
      fieldOfView: 62,
      mobile: { distance: 23, fieldOfView: 70 },
      note: "西面落客區 · 弧形落地玻璃大堂、小方石車道、鏡面不鏽鋼天花與二樓環形走廊",
    },
    lobby: {
      target: [10.2, 13.0, -3.2],
      theta: 3.02,
      phi: 1.62,
      distance: 14,
      fieldOfView: 62,
      mobile: { distance: 14, fieldOfView: 72 },
      note: "三樓大堂 · 橢圓淺浮雕天花、鼓形金屬柱、鏡面挑廊、雕塑感扶梯圍邊與紅色氣球天鵝",
    },
    skygarden: {
      target: [9, 52, 6],
      theta: 1.24,
      phi: 1.62,
      distance: 62,
      fieldOfView: 46,
      mobile: { distance: 78, fieldOfView: 50 },
      note: "花瓣開口帶 · 逐格對齊幕牆的尖拱開口，紫灰金屬面板接縫、彩色百葉與簷上植栽",
    },
    crown: {
      target: [0, 178, 0],
      theta: 1.05,
      phi: 0.92,
      distance: 74,
      fieldOfView: 46,
      mobile: { distance: 92, fieldOfView: 50 },
      note: "Cloud 39 玻璃天幕 · 西半三道肋架天幕與西北角露台、中央設備槽與洗窗吊臂、東半鋪面與植栽",
    },
    garden: {
      target: [-4, 4, 40],
      theta: 0.42,
      phi: 1.2,
      distance: 47,
      fieldOfView: 50,
      mobile: { distance: 62, fieldOfView: 54 },
      note: "琳寶徑藝術花園 · 札哈·哈蒂三層圓唇石花槽、Ned Kahn 呼吸之樹、修剪樹球與花叢、金色木樹雕塑與南洋杉",
    },
    night: {
      target: [0, 89, 2],
      theta: 0.88,
      phi: 1.36,
      distance: 256,
      fieldOfView: 48,
      mobile: { distance: 296, fieldOfView: 52 },
      exposure: 1.02,
      lightScale: [0.20, 0.24, 0.34],
      note: "夜間流光幕牆 · 沿花瓣摺縫與瓣頂的冷銀光帶、成片亮燈的辦公層、三樓大堂暖光與花園夜景",
    },
  };

  root.userData.setPreviewView = function(viewId) {
    const isNight = viewId === "night";
    nightGroup.visible = isNight;
    if (hk.strength) hk.strength.value = isNight ? 0.14 : 1.0;

    if (closeCtrl && closeCtrl.setNight) closeCtrl.setNight(isNight);
  };

  hk.finish();
  return root;
};
