// PolyU Jockey Club Innovation Tower (理大賽馬會創新樓 · Block V, 11 Yuk Choi Road, Hung Hom, 2013)
// Designed by Zaha Hadid Architects (Zaha Hadid's first permanent building in Hong Kong).
// 1:1 footprint calibrated to OSM way/232267287 & HK LandsD Z19 orthophoto (origin [114.1793851, 22.305266], heading -19.57 deg).
// Distant "map" stays lightweight (< 10k tris, < 30 draw calls, < 35 KB); mapExterior & viewer load close/ Blender sculpted assets & details.
window.buildPolyuJcit = function(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "polyu_jcit_root";
  const hk = window.makeHKFinishes(root, detail);
  const far = detail === "map";
  const atlas = detail === "mapExterior";

  const tower = new T.Group(); tower.name = "polyu_jcit_tower";
  const louvers = new T.Group(); louvers.name = "polyu_jcit_louvers";
  const podium = new T.Group(); podium.name = "polyu_jcit_podium";
  const roof = new T.Group(); roof.name = "polyu_jcit_roof";
  const plaza = new T.Group(); plaza.name = "polyu_jcit_plaza";
  const landscaping = new T.Group(); landscaping.name = "polyu_jcit_landscaping";
  const nightGroup = new T.Group(); nightGroup.name = "polyu_jcit_night_lights";
  nightGroup.visible = false;
  root.add(tower, louvers, podium, roof, plaza, landscaping, nightGroup);

  // =========================================================================
  // 1. SHARED PARAMETRIC SPLINE & CANTILEVER MATH (1:1 mirror of studio/tools/polyu-jcit/jcit_math.py)
  // =========================================================================
  const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  function catmullRomClosed(pts, u) {
    const n = pts.length;
    const uu = ((u % 1) + 1) % 1;
    const s = uu * n;
    const i = Math.floor(s) % n;
    const f = s - Math.floor(s), f2 = f * f, f3 = f2 * f;
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    return [
      0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * f + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * f2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * f3),
      0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * f + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * f2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * f3),
    ];
  }

  function catmullRomOpen(pts, t) {
    const n = pts.length;
    if (n === 1) return pts[0].slice();
    const u = clamp(t, 0, 1) * (n - 1);
    const i = Math.min(Math.floor(u), n - 2);
    const f = u - i, f2 = f * f, f3 = f2 * f;
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    const out = new Array(p1.length);
    for (let k = 0; k < p1.length; k++) {
      out[k] = 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * f + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * f2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * f3);
    }
    return out;
  }

  const NORTH_CTRL_TOP = [
    [57.8, -22.5], [53.0, -26.4], [34.0, -26.8], [12.0, -26.8], [-3.0, -26.5],
    [-16.5, -18.5], [-29.5, -10.0], [-33.5, -2.5], [-30.5, 2.2], [-12.0, -1.5],
    [8.0, -5.8], [25.0, -10.5], [43.5, -16.6],
  ];
  const NORTH_CTRL_BASE = [
    [39.0, -19.5], [36.0, -23.6], [22.0, -24.5], [8.0, -24.8], [-4.0, -24.5],
    [-16.0, -17.0], [-26.5, -9.2], [-29.5, -2.5], [-27.2, 1.8], [-11.0, -1.8],
    [6.0, -5.8], [20.0, -10.2], [31.5, -15.0],
  ];
  const SOUTH_CTRL_TOP = [
    [30.5, -10.0], [16.0, -5.2], [-3.0, -0.5], [-26.5, 4.5], [-37.5, 8.8],
    [-42.8, 16.4], [-35.2, 24.0], [-19.5, 26.8], [-5.5, 23.0], [8.5, 12.8], [20.5, 2.0],
  ];
  const SOUTH_CTRL_BASE = [
    [25.5, -9.2], [13.0, -5.0], [-3.0, -0.8], [-24.0, 4.2], [-33.5, 8.6],
    [-37.8, 15.8], [-31.8, 22.4], [-18.0, 24.8], [-5.5, 21.4], [7.0, 12.2], [17.5, 1.5],
  ];
  const SOUTH_WING_STATIONS = [
    [-27.0, 21.5, -4.0, 20.5, 16.4, 13.8, 12.6],
    [-22.5, 27.2, -7.0, 25.0, 15.2, 12.2, 11.4],
    [-15.5, 34.8, -1.8, 32.0, 12.6,  9.8,  9.5],
    [ -6.2, 43.5,  3.5, 40.5, 10.2,  8.0,  8.0],
    [  1.5, 51.4,  7.8, 48.8,  8.5,  7.4,  7.4],
    [  4.0, 54.6,  8.2, 51.4,  8.0,  7.2,  7.2],
  ];
  const WEST_RAMP_CENTER = [
    [-53.0, -17.0, 1.2], [-48.5, -1.5, 2.3], [-45.5, 15.5, 3.4],
    [-37.5, 29.5, 4.3], [-21.5, 41.5, 4.6], [-4.0, 50.5, 4.6],
  ];

  function northCantileverT(y) {
    if (y <= 0) return 0;
    if (y <= 13.5) return 0.36 * Math.pow(y / 13.5, 1.15);
    if (y <= 18.0) return 0.36 + 0.19 * ((y - 13.5) / 4.5);
    return 0.55 + 0.45 * Math.pow(clamp((y - 18.0) / 58.0, 0, 1), 0.92);
  }
  function southCantileverT(y) {
    if (y <= 0) return 0;
    if (y <= 12.0) return 0.42 * Math.pow(y / 12.0, 1.05);
    return 0.42 + 0.58 * Math.pow(clamp((y - 12.0) / 36.0, 0, 1), 0.85);
  }

  function northLobeXY(u, y, outset = 0) {
    const t = northCantileverT(y);
    const [xb, zb] = catmullRomClosed(NORTH_CTRL_BASE, u);
    const [xt, zt] = catmullRomClosed(NORTH_CTRL_TOP, u);
    let x = xb + (xt - xb) * t, z = zb + (zt - zb) * t;
    if (outset !== 0) {
      const [nx, nz] = northLobeNormal(u, y);
      x += nx * outset; z += nz * outset;
    }
    return [x, z];
  }
  function northLobeNormal(u, y) {
    const du = 0.002;
    const [x0, z0] = northLobeXY(u - du, y, 0);
    const [x1, z1] = northLobeXY(u + du, y, 0);
    const tx = x1 - x0, tz = z1 - z0, ln = Math.hypot(tx, tz) || 1;
    return [-tz / ln, tx / ln];
  }
  function northRoofY(x, z) {
    if (x >= 10.0) {
      const eT = clamp((x - 10.0) / 48.0, 0, 1);
      return 74.6 + 1.4 * eT - 0.10 * Math.max(0, z + 20.0);
    }
    const wT = clamp((10.0 - x) / 44.0, 0, 1);
    const drop = 19.8 * (0.26 * wT + 0.74 * Math.pow(wT, 1.85));
    const zCamber = -0.10 * clamp((z + 18.0) / 18.0, 0, 1) * 5.8;
    return 74.6 - drop + zCamber;
  }

  function southLobeXY(u, y, outset = 0) {
    const t = southCantileverT(y);
    const [xb, zb] = catmullRomClosed(SOUTH_CTRL_BASE, u);
    const [xt, zt] = catmullRomClosed(SOUTH_CTRL_TOP, u);
    let x = xb + (xt - xb) * t, z = zb + (zt - zb) * t;
    if (outset !== 0) {
      const [nx, nz] = southLobeNormal(u, y);
      x += nx * outset; z += nz * outset;
    }
    return [x, z];
  }
  function southLobeNormal(u, y) {
    const du = 0.002;
    const [x0, z0] = southLobeXY(u - du, y, 0);
    const [x1, z1] = southLobeXY(u + du, y, 0);
    const tx = x1 - x0, tz = z1 - z0, ln = Math.hypot(tx, tz) || 1;
    return [-tz / ln, tx / ln];
  }
  function southRoofY(x, z) {
    const wT = clamp((-6.0 - x) / 37.0, 0, 1);
    const eT = clamp((x + 6.0) / 37.5, 0, 1);
    const westDrop = 15.8 * (0.20 * wT + 0.80 * Math.pow(wT, 1.65));
    const eastDrop = 4.6 * Math.pow(eT, 1.35);
    const zSpine = 6.8 - 0.42 * (x + 6.0);
    const dz = z - zSpine;
    return 52.0 - westDrop - eastDrop - (0.025 * dz * dz + 0.14 * Math.max(0, dz));
  }

  const NORTH_RIBBON_YS = Array.from({ length: 11 }, (_, i) => 18.0 + i * 4.15).concat([62.72, 65.94, 69.16, 72.38, 75.60]);
  const SOUTH_RIBBON_YS = Array.from({ length: 10 }, (_, i) => 12.0 + i * 4.00);

  // =========================================================================
  // 2. PROCEDURAL METRIC TEXTURES & CALIBRATED MATERIALS
  // =========================================================================
  function makeSlantedCurtainTex(nightMode = false) {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      // Rich deep Hong Kong dark blue-slate curtain wall glass so white horizontal louvers pop crisply (ref_01, ref_02, ref_04!)
      c.fillStyle = nightMode ? "#1b2834" : "#152a3a";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(2013);
      const rows = 4;
      const rh = h / rows;
      for (let j = 0; j < rows; j++) {
        const y0 = j * rh;
        const grad = c.createLinearGradient(0, y0, 0, y0 + rh);
        if (nightMode) {
          const lit = r() > 0.12;
          grad.addColorStop(0, lit ? "#fff0c8" : "#223444");
          grad.addColorStop(0.65, lit ? "#f2cc88" : "#182836");
          grad.addColorStop(0.86, "#141f2a");
          grad.addColorStop(1, "#0b1218");
        } else {
          grad.addColorStop(0, "rgba(110,162,196,0.34)");
          grad.addColorStop(0.38, "rgba(32,68,94,0.22)");
          grad.addColorStop(0.76, "rgba(12,26,38,0.68)");
          grad.addColorStop(1, "rgba(8,16,24,0.88)");
        }
        c.fillStyle = grad;
        c.fillRect(0, y0, w, rh);
        // Subtle recessed interior studio partitions & warm desk light specks
        for (let bx = 0; bx < w; bx += 48) {
          if (nightMode && r() < 0.34) {
            c.fillStyle = "rgba(14,22,30,0.62)";
            c.fillRect(bx + 4, y0 + 16, 36, rh - 24);
          } else if (!nightMode && r() < 0.25) {
            c.fillStyle = "rgba(218,232,240,0.10)";
            c.fillRect(bx + 8, y0 + 22, 28, rh * 0.42);
          }
        }
      }
      // Iconic Zaha Hadid slanted diagonal structural glazing mullions (ref_02, ref_04, ref_13, ref_18!)
      c.strokeStyle = nightMode ? "#0e151c" : "#5e7e94";
      c.lineWidth = 3.5;
      const step = 32;
      for (let x = -h; x < w + h; x += step) {
        c.beginPath();
        c.moveTo(x, h);
        c.lineTo(x + h * 0.24, 0);
        c.stroke();
      }
      c.strokeStyle = nightMode ? "#0a1016" : "#3a5466";
      c.lineWidth = 3;
      for (let y = 0; y <= h; y += rh * 0.5) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(9, 2.5);
    return t;
  }

  function makeCrownLouverSlotTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = "#141a20";
      c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        c.fillStyle = "#262e36";
        c.fillRect(0, y, w, 3);
        c.fillStyle = "#0d1116";
        c.fillRect(0, y + 3, w, 5);
      }
      c.strokeStyle = "rgba(65,78,88,0.35)";
      c.lineWidth = 2;
      for (let x = 0; x < w; x += 64) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(14, 3);
    return t;
  }

  const curtainDayTex = makeSlantedCurtainTex(false);
  const curtainNightTex = makeSlantedCurtainTex(true);
  const crownSlotTex = makeCrownLouverSlotTex();

  const curtainGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x243f52 : 0x385c75,
    map: curtainDayTex,
    emissive: new T.Color(0x000000),
    emissiveIntensity: 0.0,
    roughness: 0.14,
    metalness: 0.30,
    transparent: !far,
    opacity: far ? 1.0 : 0.91,
  });
  hk.glass("jcit_curtain", curtainGlassMat, 0.44, 76, 2.2);

  const cleftGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x2b485c : 0x426a85,
    map: curtainDayTex,
    emissive: new T.Color(0x000000),
    emissiveIntensity: 0.0,
    roughness: 0.12,
    metalness: 0.28,
    transparent: !far,
    opacity: far ? 1.0 : 0.84,
    side: T.DoubleSide,
  });
  hk.glass("jcit_cleft", cleftGlassMat, 0.44, 54, 2.0);

  const crownSlotMat = new T.MeshStandardMaterial({
    color: 0x1b2128,
    map: crownSlotTex,
    roughness: 0.72,
    metalness: 0.35,
  });

  const whiteAlumMat = new T.MeshStandardMaterial({
    color: 0xedf0f2,
    roughness: 0.32,
    metalness: 0.22,
  });
  hk.satin(whiteAlumMat, 0.24);

  const concreteMat = new T.MeshStandardMaterial({
    color: 0x9aa0a3,
    roughness: 0.86,
    metalness: 0.04,
  });
  const darkPlinthMat = new T.MeshStandardMaterial({
    color: 0x282e34,
    roughness: 0.62,
    metalness: 0.22,
  });
  const roofDeckMat = new T.MeshStandardMaterial({
    color: 0x6b7278,
    roughness: 0.82,
    metalness: 0.12,
  });
  const plantUnitMat = new T.MeshStandardMaterial({
    color: 0xc5ccd2,
    roughness: 0.48,
    metalness: 0.32,
  });
  const turfMat = new T.MeshStandardMaterial({
    color: 0x557b3c,
    roughness: 0.92,
    metalness: 0.0,
  });
  const embankMat = new T.MeshStandardMaterial({
    color: 0x3b4d37,
    roughness: 0.94,
    metalness: 0.0,
  });
  const plazaMat = new T.MeshStandardMaterial({
    color: 0xa6abae,
    roughness: 0.84,
    metalness: 0.03,
  });

  // =========================================================================
  // 3. HELPER GEOMETRY BUILDERS
  // =========================================================================
  function buildClippedTubeGeo(xyFn, roofFn, yBot, yTop, nU, nY, outset = 0, roofMargin = 0.05) {
    const pos = [], uvs = [], idx = [], valid = [];
    const cols = nU + 1;
    for (let j = 0; j <= nY; j++) {
      const fy = j / nY;
      for (let i = 0; i < cols; i++) {
        const u = i / nU;
        const yNom = yBot + (yTop - yBot) * fy;
        const [x0, z0] = xyFn(u, yNom, outset);
        const ry = roofFn ? roofFn(x0, z0) - roofMargin : yTop;
        const yEff = Math.min(yNom, ry);
        const [x, z] = xyFn(u, Math.max(yBot, yEff), outset);
        pos.push(x, yEff, z);
        uvs.push(i / nU, (yEff - yBot) / 16.0);
        valid.push(ry > yBot + 0.05);
      }
    }
    for (let j = 0; j < nY; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
        // Skip quads where the roofline slopes below yBot (eliminates protruding crown flanges on West aero-slope!)
        if (!valid[a] && !valid[b] && !valid[c] && !valid[d]) continue;
        const ya = pos[a * 3 + 1], yb = pos[b * 3 + 1], yc = pos[c * 3 + 1], yd = pos[d * 3 + 1];
        if (Math.max(yc, yd) <= Math.min(ya, yb) + 0.02) continue;
        idx.push(a, c, b, b, c, d);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function buildClippedRoofCapGeo(xyFn, roofFn, yRef, nU, outset = 0.45, lift = 0.4, xMax = Infinity) {
    // Fan roof cap conforming cleanly to roofFn(x, z) — used for distant "map" branch!
    const ring = [];
    for (let i = 0; i < nU; i++) {
      const [x, z] = xyFn(i / nU, yRef, outset);
      if (x <= xMax) ring.push([x, z]);
    }
    if (ring.length < 3) return null;
    let cx = 0, cz = 0;
    for (const [x, z] of ring) { cx += x; cz += z; }
    cx /= ring.length; cz /= ring.length;
    const pos = [cx, roofFn(cx, cz) + lift + 0.6, cz];
    for (const [x, z] of ring) pos.push(x, roofFn(x, z) + lift, z);
    const idx = [];
    const m = ring.length;
    for (let i = 0; i < m; i++) {
      const ni = (i + 1) % m;
      // Right-handed Y-up outward (+Y) normal for ring ordered East->North(-Z)->West->South(+Z)
      idx.push(0, i + 1, ni + 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function buildFarLouverBandGeo(xyFn, roofFn, y, nU, hh = 0.38, proj = 0.78) {
    // Solid 3-surface closed ribbon (top shelf + outer fascia + bottom shelf) for distant "map" visibility from above!
    const pos = [], idx = [];
    const prof = [[0.0, hh], [proj, hh * 0.92], [proj, -hh * 0.92], [0.0, -hh]];
    for (let i = 0; i <= nU; i++) {
      const u = (i % nU) / nU;
      const [x0, z0] = xyFn(u, y, 0);
      const ry = roofFn ? roofFn(x0, z0) - 0.10 : y + 10;
      const ye = Math.min(y, ry);
      const [xc, zc] = xyFn(u, ye, 0);
      const [xo, zo] = xyFn(u, ye, proj);
      const nx = (xo - xc) / (proj || 1), nz = (zo - zc) / (proj || 1);
      for (const [o, dy] of prof) pos.push(xc + nx * o, ye + dy, zc + nz * o);
    }
    for (let i = 0; i < nU; i++) {
      for (let j = 0; j < 3; j++) {
        const a = i * 4 + j, b = a + 1, c = (i + 1) * 4 + j, d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function addPolySlab(parent, pts, y0, y1, mat, shadow = true) {
    const shape = new T.Shape();
    pts.forEach(([x, z], idx) => (idx === 0 ? shape.moveTo(x, -z) : shape.lineTo(x, -z)));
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
  // 4. CORE GLAZED CURTAIN-WALL ENVELOPES & DARK CROWN MECHANICAL BACKING (All Tiers!)
  // =========================================================================
  const nU = far ? 28 : 56;
  const nYMain = far ? 6 : 12;

  // North High Lobe main glazed curtain wall (y = 17.8 .. 59.7m, clipped cleanly under West roof cowl)
  const northGlassMesh = new T.Mesh(
    buildClippedTubeGeo(northLobeXY, northRoofY, 17.8, 59.7, nU, nYMain, -0.04, 0.45),
    curtainGlassMat
  );
  northGlassMesh.castShadow = true;
  northGlassMesh.receiveShadow = true;
  tower.add(northGlassMesh);

  // North High Lobe dark horizontal louver-slot crown core (y = 59.4 .. 75.3m, dips smoothly under West cowl for x<10)
  const northCrownRoofFn = (x, z) => (x >= 10.0 ? northRoofY(x, z) - 0.15 : northRoofY(x, z) - 0.65);
  const northCrownMesh = new T.Mesh(
    buildClippedTubeGeo(northLobeXY, northCrownRoofFn, 59.4, 75.3, nU, far ? 3 : 6, -0.10, 0.0),
    crownSlotMat
  );
  northCrownMesh.castShadow = true;
  northCrownMesh.receiveShadow = true;
  tower.add(northCrownMesh);

  // South Low Lobe main glazed curtain wall (y = 11.8 .. 48.2m, clipped cleanly under domed wave cowl)
  const southGlassMesh = new T.Mesh(
    buildClippedTubeGeo(southLobeXY, southRoofY, 11.8, 48.2, far ? 26 : 52, far ? 5 : 10, -0.04, 0.45),
    curtainGlassMat
  );
  southGlassMesh.castShadow = true;
  southGlassMesh.receiveShadow = true;
  tower.add(southGlassMesh);

  // Central Full-Height Recessed Atrium Cleft Glazing bridging North & South Lobes (ref_21_30912.jpg!)
  {
    const nyC = far ? 4 : 10;
    const pos = [], uvs = [], idx = [];
    for (let j = 0; j <= nyC; j++) {
      const fy = j / nyC;
      const y = 6.0 + 36.5 * fy;
      const [xn, zn] = northLobeXY(0.615, y, -0.15);
      const [xs, zs] = southLobeXY(0.285, y, -0.15);
      pos.push(xn + 2.8, y, zn, xs + 2.8, y, zs);
      uvs.push(0, fy * 4, 1, fy * 4);
    }
    for (let j = 0; j < nyC; j++) {
      const a = j * 2, b = a + 1, c = a + 2, d = a + 3;
      idx.push(a, b, c, b, d, c);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    tower.add(new T.Mesh(g, cleftGlassMat));

    const posE = [], uvsE = [], idxE = [];
    for (let j = 0; j <= nyC; j++) {
      const fy = j / nyC;
      const y = 12.0 + 33.5 * fy;
      const [xn, zn] = northLobeXY(0.86, y, -0.15);
      const [xs, zs] = southLobeXY(0.02, y, -0.15);
      posE.push(xn - 1.2, y, zn, xs - 1.2, y, zs);
      uvsE.push(0, fy * 4, 1, fy * 4);
    }
    for (let j = 0; j < nyC; j++) {
      const a = j * 2, b = a + 1, c = a + 2, d = a + 3;
      idxE.push(a, c, b, b, c, d);
    }
    const gE = new T.BufferGeometry();
    gE.setAttribute("position", new T.Float32BufferAttribute(posE, 3));
    gE.setAttribute("uv", new T.Float32BufferAttribute(uvsE, 2));
    gE.setIndex(idxE);
    gE.computeVertexNormals();
    tower.add(new T.Mesh(gE, cleftGlassMat));
  }

  // =========================================================================
  // 5. ROOFTOP MECHANICAL PLANT DECK, OPEN GREEN LAWN TERRACE & SKYLIGHTS
  // Matches HK LandsD Z19 aerial_crop_detail.png & ref_11_podium_2014.jpg!
  // =========================================================================
  addPolySlab(roof, [
    [9.5, -25.4], [52.0, -25.2], [55.8, -22.5], [43.0, -17.5], [24.0, -12.0], [9.5, -8.5],
  ], 73.2, 73.8, roofDeckMat, false);

  const chillerSpots = [
    [17.5, -21.5, 6.2, 4.4, 2.2],
    [25.5, -21.5, 6.2, 4.4, 2.2],
    [33.5, -21.5, 5.8, 4.2, 2.1],
    [41.5, -21.8, 5.0, 3.6, 1.9],
  ];
  for (const [cx, cz, cw, cd, ch] of chillerSpots) {
    const unit = new T.Mesh(new T.BoxGeometry(cw, ch, cd), plantUnitMat);
    unit.position.set(cx, 73.8 + ch * 0.5, cz);
    unit.castShadow = !far;
    unit.receiveShadow = true;
    roof.add(unit);
    if (!far) {
      const fan = new T.Mesh(new T.CylinderGeometry(1.15, 1.25, 0.45, 14), darkPlinthMat);
      fan.position.set(cx, 73.8 + ch + 0.18, cz);
      roof.add(fan);
    }
  }
  const ductHood = new T.Mesh(new T.BoxGeometry(15.0, 1.5, 2.4), new T.MeshStandardMaterial({ color: 0x8f7560, roughness: 0.72 }));
  ductHood.position.set(20.5, 74.55, -14.8);
  ductHood.rotation.y = 0.24;
  roof.add(ductHood);

  // North Lobe West dark recessed skylight well floor (strictly inside aperture & flush inside roof thickness!)
  addPolySlab(roof, [
    [-22.2, -10.3], [-18.8, -10.3], [-18.8, -6.4], [-22.2, -6.4],
  ], 61.0, 61.7, darkPlinthMat, false);

  // South Lobe recessed rooftop landscaped green lawn terrace (tightly inside South Lobe cowl, ref_11!)
  addPolySlab(roof, [
    [-4.2, 4.6], [3.6, 1.4], [8.2, 7.0], [1.6, 10.8],
  ], 47.4, 48.55, plazaMat, false);
  addPolySlab(roof, [
    [-2.4, 5.2], [3.4, 2.8], [7.2, 7.4], [1.8, 10.2],
  ], 48.55, 48.88, turfMat, false);

  // Small SE triangular green roof pocket (aerial_crop_detail!)
  addPolySlab(roof, [
    [18.5, -2.5], [26.8, -5.2], [22.2, 0.2],
  ], 46.8, 47.6, turfMat, false);

  // =========================================================================
  // 6. GROUND PLINTH, PODIUM DECK & TIGHTENED CAMPUS PLAZA APRON
  // Solid grounded 1/F podium wall & plinth cleanly beneath the entire SE curved fascia (ZERO floating over void, >4.5m clear of Block X!)
  // =========================================================================
  addPolySlab(podium, [
    [-32.0, -5.0], [-14.0, -20.0], [18.0, -21.0], [35.0, -16.0],
    [32.4, -12.8], [28.4, -7.2], [22.4, 0.2], [15.4, 7.4], [7.8, 14.4],
    [-0.5, 21.0], [-7.6, 25.8], [-16.0, 23.0], [-34.0, 16.0],
  ], 0.0, 5.35, darkPlinthMat, true);

  // Grounded SE glazed 1/F podium ribbon directly underneath the curved white fascia (ref_08 & ref_09!)
  addPolySlab(podium, [
    [-7.2, 25.9], [-0.4, 21.1], [8.1, 14.5], [15.6, 7.5], [22.6, 0.2], [28.6, -7.1], [32.0, -12.2],
    [29.8, -13.0], [26.4, -8.2], [20.4, -1.0], [13.5, 6.0], [6.2, 12.8], [-2.0, 19.2], [-8.4, 24.0],
  ], 1.8, 5.45, curtainGlassMat, false);

  addPolySlab(podium, [
    [-19.5, 22.8], [-6.5, 21.8], [7.8, 12.6], [18.2, 3.2], [15.5, 0.5],
    [4.5, 9.5], [-8.0, 18.5], [-19.0, 19.5],
  ], 5.35, 8.2, curtainGlassMat, false);

  // Main Campus Podium Forecourt Deck (y = 4.45m, beneath South Glacier Wing)
  addPolySlab(plaza, [
    [-21.5, 26.5], [-5.2, 24.5], [5.2, 43.8], [3.5, 49.8], [-4.8, 48.5], [-16.8, 35.5],
  ], 0.0, 4.45, plazaMat, true);

  // Tightened Paved Campus Plaza Apron (supports entire SE podium perimeter cleanly to Block X clearance!)
  addPolySlab(plaza, [
    [-55.0, -18.5], [-47.0, -19.5], [-34.0, -11.0], [-30.0, 2.0],
    [34.5, -13.5], [29.8, -6.5], [23.6, 1.0], [18.5, 11.5], [17.0, 45.0], [10.8, 56.8],
    [-16.0, 52.5], [-46.5, 32.0], [-51.5, 14.0],
  ], -0.10, 0.02, plazaMat, false);

  // Natural dark-green landscaped embankment strip along Chatham Road North base (ref_01 & ref_14!)
  addPolySlab(landscaping, [
    [-34.0, -11.0], [-12.0, -27.0], [44.0, -27.5], [50.0, -22.5],
    [44.0, -32.8], [-16.0, -32.8], [-35.0, -18.5],
  ], -0.10, 0.16, embankMat, false);

  // =========================================================================
  // 7. DISTANT "MAP" LIGHTWEIGHT SILHOUETTE BRANCH (ZERO close/ leakage!)
  // =========================================================================
  if (far) {
    tower.add(new T.Mesh(buildClippedTubeGeo(northLobeXY, null, 0.0, 13.0, 22, 3, 0.12), concreteMat));
    tower.add(new T.Mesh(buildClippedTubeGeo(northLobeXY, null, 12.8, 18.2, 24, 2, 0.45), whiteAlumMat));
    tower.add(new T.Mesh(buildClippedTubeGeo(southLobeXY, null, 5.5, 12.2, 22, 2, 0.42), whiteAlumMat));
    // Clean solid-topped distant louver rings (12 North + 6 South — crisp white stripes from above on map & map-phone!)
    for (let k = 0; k < NORTH_RIBBON_YS.length; k += (k >= 9 ? 1 : 2)) {
      const y = NORTH_RIBBON_YS[k];
      louvers.add(new T.Mesh(buildFarLouverBandGeo(northLobeXY, northRoofY, y, 28, 0.42, 0.85), whiteAlumMat));
    }
    for (let k = 0; k < SOUTH_RIBBON_YS.length; k += 2) {
      const y = SOUTH_RIBBON_YS[k];
      louvers.add(new T.Mesh(buildFarLouverBandGeo(southLobeXY, southRoofY, y, 26, 0.42, 0.80), whiteAlumMat));
    }
    // Conforming sloped white roof caps (outward +Y normals!)
    const nCap = buildClippedRoofCapGeo(northLobeXY, northRoofY, 66.0, 32, 0.72, 0.55, 11.8);
    if (nCap) roof.add(new T.Mesh(nCap, whiteAlumMat));
    const sCap = buildClippedRoofCapGeo(southLobeXY, southRoofY, 46.0, 28, 0.72, 0.60);
    if (sCap) roof.add(new T.Mesh(sCap, whiteAlumMat));
    // Crisp East prow rooftop parapet collar on distant map
    roof.add(new T.Mesh(buildFarLouverBandGeo(northLobeXY, northRoofY, 75.5, 28, 0.95, 0.95), whiteAlumMat));
    // Simplified South Glacier Wing
    addPolySlab(podium, [[-23.5, 26.0], [-6.5, 24.5], [8.0, 51.2], [4.0, 54.4], [-14.5, 35.0]], 7.5, 10.8, whiteAlumMat, true);
  }

  // =========================================================================
  // 8. CLOSE-UP & VIEWER DETAILS (6 Blender 5.2.6 sculpted meshes, signage, stairs, escalators, trees, night)
  // =========================================================================
  let closeCtrl = null;
  if (!far && typeof window.buildPolyuJcitCloseDetails === "function") {
    closeCtrl = window.buildPolyuJcitCloseDetails({
      T, root, hk, atlas,
      groups: { tower, louvers, podium, roof, plaza, landscaping, nightGroup },
      mats: { curtainGlassMat, cleftGlassMat, crownSlotMat, whiteAlumMat, concreteMat, darkPlinthMat, plazaMat, turfMat },
      math: {
        clamp, smoothstep, catmullRomClosed, catmullRomOpen,
        northLobeXY, northLobeNormal, northRoofY,
        southLobeXY, southLobeNormal, southRoofY,
        NORTH_RIBBON_YS, SOUTH_RIBBON_YS, SOUTH_WING_STATIONS, WEST_RAMP_CENTER,
      },
    });
  }

  // =========================================================================
  // 9. VIEWER CAMERAS & NIGHT MODE SWITCHER (detailViews.night.lightScale = [r,g,b]!)
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [6, 36, 0],
      theta: 0.82,
      phi: 1.15,
      span: 118,
      frameWidth: 156,
      mobile: { span: 138, frameWidth: 164, phi: 1.12 },
      note: "全景鳥瞰 · 雙瓣流線白色百葉高塔、東端懸挑船首與南翼冰川入口",
    },
    prow: {
      target: [10, 38, -6],
      theta: 1.24,
      phi: 1.42,
      distance: 126,
      fieldOfView: 48,
      mobile: { distance: 148, fieldOfView: 52 },
      note: "東端懸挑船首 · 40° 傾斜清水混凝土基座與 15 層白色船首百葉懸挑",
    },
    north: {
      target: [12, 38, -24],
      theta: 2.92,
      phi: 1.42,
      distance: 118,
      fieldOfView: 48,
      mobile: { distance: 142, fieldOfView: 52 },
      note: "漆咸道北立面 · 船體白色鋁板底座、對角波浪百葉與理大標誌",
    },
    south: {
      target: [-6, 31, 14],
      theta: -0.14,
      phi: 1.38,
      distance: 116,
      fieldOfView: 48,
      mobile: { distance: 140, fieldOfView: 52 },
      note: "南面雙瓣與翼樓 · 低瓣弧形白頂、高瓣東端尖峰與南翼冰川坡道",
    },
    entrance: {
      target: [2.2, 5.2, 46.2],
      theta: 0.44,
      phi: 1.50,
      distance: 22,
      fieldOfView: 48,
      mobile: { distance: 28, fieldOfView: 52 },
      note: "平台入口與階梯 · 清水混凝土斜牆、花崗岩石階、入口標誌與室內雙電梯",
    },
    cleft: {
      target: [-26, 31, 4],
      theta: -1.52,
      phi: 1.36,
      distance: 94,
      fieldOfView: 50,
      mobile: { distance: 114, fieldOfView: 54 },
      note: "西端中庭玻璃縫 · 雙弧形百葉翼瓣夾峙通高中庭幕牆與西側摺形步道",
    },
    terrace: {
      target: [10, 52, -4],
      theta: 0.42,
      phi: 0.84,
      distance: 114,
      fieldOfView: 46,
      mobile: { distance: 136, fieldOfView: 50 },
      note: "空中草坪與天台 · 南瓣凹入綠化草坪與燈柱、北瓣斜頂與東端冷水機組天台",
    },
    seplaza: {
      target: [8, 22, 12],
      theta: 0.88,
      phi: 1.42,
      distance: 84,
      fieldOfView: 48,
      mobile: { distance: 102, fieldOfView: 52 },
      note: "東南廣場與綠化 · 育才道石階、深色百葉擋牆、玻璃欄杆步道與小葉欖仁",
    },
    night: {
      target: [14, 37, -14],
      theta: 2.54,
      phi: 1.47,
      distance: 122,
      fieldOfView: 48,
      mobile: { distance: 146, fieldOfView: 52 },
      exposure: 1.00,
      lightScale: [0.22, 0.26, 0.36],
      note: "夜間燈光 · 流線幕牆室內暖光帶、發光理大標誌與大堂柔和燈槽夜景",
    },
  };

  root.userData.setPreviewView = function(viewId) {
    const isNight = viewId === "night";
    nightGroup.visible = isNight;
    if (hk.strength) hk.strength.value = isNight ? 0.12 : 1.0;
    curtainGlassMat.map = isNight ? curtainNightTex : curtainDayTex;
    curtainGlassMat.emissiveMap = isNight ? curtainNightTex : null;
    curtainGlassMat.emissive.setHex(isNight ? 0xffe6b8 : 0x000000);
    curtainGlassMat.emissiveIntensity = isNight ? 1.38 : 0.0;
    curtainGlassMat.opacity = far ? 1.0 : (isNight ? 0.92 : 0.91);
    curtainGlassMat.needsUpdate = true;

    cleftGlassMat.map = isNight ? curtainNightTex : curtainDayTex;
    cleftGlassMat.emissiveMap = isNight ? curtainNightTex : null;
    cleftGlassMat.emissive.setHex(isNight ? 0xffe8c0 : 0x000000);
    cleftGlassMat.emissiveIntensity = isNight ? 0.95 : 0.0;
    cleftGlassMat.needsUpdate = true;

    if (closeCtrl && closeCtrl.setNight) closeCtrl.setNight(isNight);
  };

  hk.finish();
  return root;
};
