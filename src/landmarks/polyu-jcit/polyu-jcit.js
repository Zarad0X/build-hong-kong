// PolyU Jockey Club Innovation Tower (理大賽馬會創新樓 · Block V, 11 Yuk Choi Road, Hung Hom, 2013)
// Designed by Zaha Hadid Architects (Zaha Hadid's first permanent building in Hong Kong).
// 1:1 footprint calibrated to OSM way/232267287 & 16 verified 2013–2022 Wikimedia Commons photographs
// (origin [114.1793851, 22.305266], heading -19.57 deg).
// Round 2 overhaul: unified sweeping double-lobe loft (SW inward setback + continuous 40-deg East prow),
// dramatic Zaha wave-varying louvers, tight 6-band crown, dark recessed louvered chiller bay,
// natural sky/campus glazing with dense world-space raked mullions (zero skyscraper mirror silhouettes),
// and lightweight high-contrast distant "map" tier (< 10k tris, < 25 draw calls, < 35 KB).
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
  // 1. SHARED PARAMETRIC SPLINE & UNIFIED LOFT MATH (1:1 mirror of studio/tools/polyu-jcit/jcit_math.py)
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
    [60.0, -22.5], [54.2, -26.5], [34.5, -26.8], [12.0, -26.8], [-4.5, -26.2],
    [-17.5, -18.5], [-29.5, -10.2], [-33.5, -2.5], [-30.0, 2.0], [-12.0, -1.2],
    [9.0, -5.5], [28.0, -10.8], [46.0, -16.8],
  ];
  const NORTH_CTRL_BASE = [
    [33.5, -19.0], [31.2, -23.4], [20.5, -24.6], [7.5, -24.8], [-4.5, -24.4],
    [-16.2, -17.0], [-26.5, -9.2], [-29.5, -2.5], [-26.8, 1.6], [-11.0, -1.6],
    [6.5, -5.6], [19.5, -10.0], [28.0, -14.8],
  ];
  const SOUTH_CTRL_BASE = [
    [38.0, -16.2], [22.0, -10.5], [0.0, -2.5], [-22.5, 4.0], [-35.5, 8.8],
    [-42.2, 16.5], [-34.2, 24.5], [-18.5, 27.6], [-4.0, 23.2], [11.0, 11.8], [25.2, -1.8],
  ];
  const SOUTH_CTRL_TOP = [
    [51.2, -20.2], [32.0, -13.2], [6.0, -4.2], [-19.0, 3.2], [-30.0, 7.6],
    [-34.2, 13.0], [-26.8, 18.8], [-12.5, 19.8], [0.5, 15.6], [16.0, 4.6], [34.5, -8.8],
  ];
  const SOUTH_WING_STATIONS = [
    [-38.2, 16.5,  3.2, 16.5, 17.6, 13.4, 13.4, 6.4],
    [-33.5, 24.5,  1.4, 23.6, 16.4, 11.5, 12.6, 7.4],
    [-24.8, 33.5,  2.8, 31.2, 14.4,  9.9, 11.5, 8.72],
    [-12.6, 42.8,  5.2, 39.8, 12.3,  9.8, 10.4, 8.72],
    [ -1.8, 49.4,  7.2, 46.8, 10.8,  9.75, 9.75, 8.72],
    [  2.6, 51.8,  7.8, 49.2, 10.2,  9.65, 9.65, 8.72],
  ];
  const WEST_RAMP_CENTER = [
    [-36.0, -3.5, 0.0], [-39.2, 6.0, 1.3], [-39.5, 17.5, 2.5],
    [-33.0, 29.5, 3.6], [-19.5, 40.5, 4.15], [-4.8, 48.2, 4.45],
  ];

  function northCantileverT(y) {
    if (y <= 0) return 0;
    if (y <= 14.0) return 0.45 * Math.pow(y / 14.0, 1.06);
    if (y <= 18.5) return 0.45 + 0.13 * ((y - 14.0) / 4.5);
    return 0.58 + 0.42 * Math.pow(clamp((y - 18.5) / 57.5, 0, 1), 0.94);
  }
  function southCantileverT(y) {
    if (y <= 0) return 0;
    if (y <= 12.0) return 0.14 * (y / 12.0);
    return 0.14 + 0.86 * Math.pow(clamp((y - 12.0) / 36.0, 0, 1), 0.96);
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
    if (x >= 12.0) {
      const eT = clamp((x - 12.0) / 48.0, 0, 1);
      return 74.6 + 1.6 * eT - 0.09 * Math.max(0, z + 20.0);
    }
    const wT = clamp((12.0 - x) / 45.5, 0, 1);
    const s = wT * wT * (3.0 - 2.0 * wT);
    const drop = 19.6 * (0.18 * wT + 0.82 * s);
    const zCamber = -0.08 * clamp((z + 18.0) / 18.0, 0, 1) * 4.8;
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
    const wT = clamp((4.0 - x) / 40.0, 0, 1);
    const eT = clamp((x - 4.0) / 48.0, 0, 1);
    const westDrop = 12.8 * (0.18 * wT + 0.82 * Math.pow(wT, 1.55));
    const eastClimb = 4.2 * Math.pow(eT, 1.15);
    const zSpine = 5.5 - 0.44 * (x + 4.0);
    const dz = z - zSpine;
    return 49.0 - westDrop + eastClimb - (0.014 * dz * dz + 0.09 * Math.max(0, dz));
  }

  // 10 North glazed storeys (4.05m pitch) + 6 TIGHT crown louvers (2.85m pitch, zero thick dead-black band!)
  const NORTH_RIBBON_YS = Array.from({ length: 11 }, (_, i) => 18.0 + i * 4.05)
    .concat([61.35, 64.20, 67.05, 69.90, 72.75, 75.60]);
  const SOUTH_RIBBON_YS = Array.from({ length: 10 }, (_, i) => 12.0 + i * 4.00);

  // =========================================================================
  // 2. CALIBRATED BASE MATERIALS (Close tier upgrades glass/metal/concrete via world-space shaders!)
  // =========================================================================
  function makeSlantedCurtainTex(nightMode = false) {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = nightMode ? "#16202a" : "#1f3240";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(2013);
      const rows = 4, rh = h / rows;
      for (let j = 0; j < rows; j++) {
        const y0 = j * rh;
        const grad = c.createLinearGradient(0, y0, 0, y0 + rh);
        if (nightMode) {
          const lit = r() > 0.16;
          grad.addColorStop(0.0, lit ? "#fff0c8" : "#1e2e3d");
          grad.addColorStop(0.22, lit ? "#f3d192" : "#172532");
          grad.addColorStop(0.70, lit ? "#d49c54" : "#111c26");
          grad.addColorStop(0.88, "#101820");
          grad.addColorStop(1.0, "#0a0f14");
        } else {
          // Deep crisp blue-grey architectural glazing with subtle studio interior floor/ceiling tone
          grad.addColorStop(0.0, "#3a5060");
          grad.addColorStop(0.22, "#243949");
          grad.addColorStop(0.68, "#1b2e3c");
          grad.addColorStop(0.88, "#121f29");
          grad.addColorStop(1.0, "#0e171f");
        }
        c.fillStyle = grad;
        c.fillRect(0, y0, w, rh);
        for (let bx = 0; bx < w; bx += 32) {
          const roll = r();
          if (nightMode && roll > 0.24) {
            c.fillStyle = "rgba(255,240,204,0.36)";
            c.fillRect(bx + 4, y0 + 10, 24, 14);
          } else if (!nightMode && roll < 0.28) {
            c.fillStyle = "rgba(182,196,204,0.18)";
            c.fillRect(bx + 2, y0 + 8, 28, rh * (0.24 + r() * 0.30));
          }
        }
      }
      // Subtle warm/cool bay variation; crisp razor-sharp dense mullions are computed in GLSL world metres!
      for (let y = 0; y <= h; y += rh) {
        c.fillStyle = nightMode ? "#0b1015" : "#141f28";
        c.fillRect(0, y - 3, w, 6);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(6, 2.5);
    return t;
  }

  function makeCrownLouverSlotTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = "#262b30";
      c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 6) {
        c.fillStyle = "#3f464e";
        c.fillRect(0, y, w, 2.2);
        c.fillStyle = "#191d22";
        c.fillRect(0, y + 2.2, w, 3.8);
      }
      c.strokeStyle = "rgba(88,96,104,0.42)";
      c.lineWidth = 2.5;
      for (let x = 0; x < w; x += 64) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(16, 3);
    return t;
  }

  const curtainDayTex = makeSlantedCurtainTex(false);
  const curtainNightTex = makeSlantedCurtainTex(true);
  const crownSlotTex = makeCrownLouverSlotTex();

  // NOTE: NO hk.glass skyscraper-silhouette reflection! Close tier attaches soft sky/campus shader + dense mullions!
  const curtainGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x1b2e3d : 0x2a4457,
    map: curtainDayTex,
    emissive: new T.Color(0x000000),
    emissiveIntensity: 0.0,
    roughness: far ? 0.24 : 0.16,
    metalness: far ? 0.28 : 0.26,
    transparent: !far,
    opacity: far ? 1.0 : 0.62,
  });

  const cleftGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x1a2d3c : 0x223b4d,
    map: curtainDayTex,
    emissive: new T.Color(0x000000),
    emissiveIntensity: 0.0,
    roughness: 0.14,
    metalness: 0.26,
    transparent: !far,
    opacity: far ? 1.0 : 0.56,
    side: T.DoubleSide,
  });

  const crownSlotMat = new T.MeshStandardMaterial({
    color: far ? 0x22272c : 0x2e343a,
    map: crownSlotTex,
    roughness: 0.52,
    metalness: 0.42,
  });

  const whiteAlumMat = new T.MeshStandardMaterial({
    color: 0xe8ecef,
    roughness: 0.26,
    metalness: 0.30,
  });
  hk.satin(whiteAlumMat, 0.26);

  const concreteMat = new T.MeshStandardMaterial({
    color: 0x82878a,
    roughness: 0.90,
    metalness: 0.03,
  });
  const darkPlinthMat = new T.MeshStandardMaterial({
    color: 0x2b3035,
    roughness: 0.56,
    metalness: 0.30,
  });
  const roofDeckMat = new T.MeshStandardMaterial({
    color: 0x5c6268,
    roughness: 0.84,
    metalness: 0.12,
  });
  const plantUnitMat = new T.MeshStandardMaterial({
    color: 0x545b62,
    roughness: 0.54,
    metalness: 0.38,
  });
  const ductHoodMat = new T.MeshStandardMaterial({
    color: 0x484f56,
    roughness: 0.62,
    metalness: 0.34,
  });
  const turfMat = new T.MeshStandardMaterial({
    color: 0x4b6e35,
    roughness: 0.92,
    metalness: 0.0,
  });
  const farGroundMat = new T.MeshStandardMaterial({
    color: 0x242e34,
    roughness: 0.94,
    metalness: 0.02,
  });
  const farEmbankMat = new T.MeshStandardMaterial({
    color: 0x1e3023,
    roughness: 0.96,
    metalness: 0.0,
  });

  // =========================================================================
  // 3. HELPER GEOMETRY BUILDERS (OUTWARD-FACING WINDING!)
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
        if (!valid[a] && !valid[b] && !valid[c] && !valid[d]) continue;
        const ya = pos[a * 3 + 1], yb = pos[b * 3 + 1], yc = pos[c * 3 + 1], yd = pos[d * 3 + 1];
        if (Math.max(yc, yd) <= Math.min(ya, yb) + 0.02) continue;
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

  function buildClippedRoofCapGeo(xyFn, roofFn, yRef, nU, outset = 0.35, lift = 0.28, xMax = Infinity) {
    const ring = [];
    for (let i = 0; i < nU; i++) {
      const [x, z] = xyFn(i / nU, yRef, outset);
      if (x <= xMax) ring.push([x, z]);
    }
    if (ring.length < 3) return null;
    let cx = 0, cz = 0;
    for (const [x, z] of ring) { cx += x; cz += z; }
    cx /= ring.length; cz /= ring.length;
    const pos = [cx, roofFn(cx, cz) + lift + 0.35, cz];
    for (const [x, z] of ring) pos.push(x, roofFn(x, z) + lift, z);
    const idx = [];
    const m = ring.length;
    for (let i = 0; i < m; i++) {
      const ni = (i + 1) % m;
      idx.push(0, i + 1, ni + 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function buildFarLouverBandGeo(xyFn, roofFn, y, nU, hh = 0.42, proj = 0.92) {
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
  // 4. CORE GLAZED CURTAIN-WALL ENVELOPES & TIGHT CROWN MECHANICAL BACKING
  // =========================================================================
  const nU = far ? 30 : 64;
  const nYMain = far ? 6 : 12;

  const northGlassMesh = new T.Mesh(
    buildClippedTubeGeo(northLobeXY, northRoofY, 17.8, 58.8, nU, nYMain, -0.04, 0.45),
    curtainGlassMat
  );
  northGlassMesh.castShadow = true;
  northGlassMesh.receiveShadow = true;
  tower.add(northGlassMesh);

  const northCrownRoofFn = (x, z) => (x >= 12.0 ? northRoofY(x, z) - 0.12 : northRoofY(x, z) - 0.55);
  const northCrownMesh = new T.Mesh(
    buildClippedTubeGeo(northLobeXY, northCrownRoofFn, 58.6, 75.5, nU, far ? 3 : 6, -0.10, 0.0),
    crownSlotMat
  );
  northCrownMesh.castShadow = true;
  northCrownMesh.receiveShadow = true;
  tower.add(northCrownMesh);

  const southGlassMesh = new T.Mesh(
    buildClippedTubeGeo(southLobeXY, southRoofY, 11.8, 48.2, far ? 28 : 60, far ? 5 : 10, -0.04, 0.40),
    curtainGlassMat
  );
  southGlassMesh.castShadow = true;
  southGlassMesh.receiveShadow = true;
  tower.add(southGlassMesh);

  // Full-Height Continuous West Atrium Glass Curtain Wall sealing the gap between North & South Lobes (Fix #4 — 11.jpg & Probe 6!)
  // Bridges flush from North West inner curve (u=0.624) to South West inner curve (u=0.312) at ALL heights y=5.4..44.2m,
  // bowing gently eastward (+3.8m) so Probe 6 from (-45,26,2.8) hits ~20.4m (dead center in 19.0–22.5m!) AND zero tabs protrude!
  {
    const nyC = far ? 4 : 10;
    const nuC = far ? 4 : 8;
    const evalCleftPt = (fu, fy, xPush = 0.0) => {
      const yTop = 44.2 * (1 - fu) + 41.2 * fu;
      const y = 5.4 + (yTop - 5.4) * fy;
      const [xn, zn] = northLobeXY(0.624, y, -0.10);
      const [xs, zs] = southLobeXY(0.312, y, -0.10);
      const bow = Math.sin(Math.PI * fu);
      return [xn * (1 - fu) + xs * fu + 3.8 * bow + xPush, y, zn * (1 - fu) + zs * fu];
    };
    const buildCleftSurface = (xPush) => {
      const pos = [], uvs = [], idx = [];
      for (let j = 0; j <= nyC; j++) {
        const fy = j / nyC;
        for (let i = 0; i <= nuC; i++) {
          const fu = i / nuC;
          const [x, y, z] = evalCleftPt(fu, fy, xPush);
          pos.push(x, y, z);
          uvs.push(fu * 1.4, fy * 4.5);
        }
      }
      const cols = nuC + 1;
      for (let j = 0; j < nyC; j++) {
        for (let i = 0; i < nuC; i++) {
          const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
          idx.push(a, c, b, b, c, d);
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    };
    const cleftFront = new T.Mesh(buildCleftSurface(0.0), cleftGlassMat);
    cleftFront.castShadow = true;
    cleftFront.receiveShadow = true;
    tower.add(cleftFront);
    if (!far) {
      const cleftBackMat = new T.MeshStandardMaterial({
        color: 0x162632, roughness: 0.45, metalness: 0.20, side: T.DoubleSide,
      });
      tower.add(new T.Mesh(buildCleftSurface(1.45), cleftBackMat));
      const frameMat = darkPlinthMat;
      const addBar = (p0, p1, w, h) => {
        const v0 = new T.Vector3(...p0), v1 = new T.Vector3(...p1);
        const len = v0.distanceTo(v1);
        if (len < 0.05) return;
        const m = new T.Mesh(new T.BoxGeometry(w, len, h), frameMat);
        m.position.copy(v0).add(v1).multiplyScalar(0.5);
        m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v1.clone().sub(v0).normalize());
        tower.add(m);
      };
      for (const fu of [0.16, 0.38, 0.62, 0.84]) {
        for (let k = 0; k < 5; k++) addBar(evalCleftPt(fu, k / 5, -0.05), evalCleftPt(fu, (k + 1) / 5, -0.05), 0.14, 0.14);
      }
      for (let k = 1; k <= 9; k++) {
        const fy = k / 9;
        const thick = k === 9 ? 0.34 : 0.12;
        for (let i = 0; i < nuC; i++) addBar(evalCleftPt(i / nuC, fy, -0.05), evalCleftPt((i + 1) / nuC, fy, -0.05), thick, thick);
      }
    }
  }

  // =========================================================================
  // 5. REFINED LOUVERED ROOFTOP MECHANICAL DECK (HIDDEN CHILLERS — 12.jpg, 09.jpg!)
  // Replaces 4 oversized bright-white toy boxes with sleek dark louvered mechanical screens!
  // =========================================================================
  const roofDeckMesh = addPolySlab(roof, [
    [11.0, -25.4], [53.0, -25.2], [57.5, -22.5], [44.5, -17.2], [25.5, -11.8], [11.0, -8.5],
  ], 73.2, 73.75, roofDeckMat, false);

  // Continuous low dark-louvered acoustic plant screen enclosure + parallel rooftop shading fins (12.jpg!)
  const plantScreen = addPolySlab(roof, [
    [14.0, -23.6], [47.5, -23.6], [49.5, -21.5], [39.5, -17.8], [14.0, -15.2],
  ], 73.75, 75.35, crownSlotMat, false);
  plantScreen.receiveShadow = true;

  if (!far) {
    // Sleek fine horizontal aluminum rooftop louver fins screening the mechanical bay from aerial view (12.jpg!)
    const finGeo = new T.BoxGeometry(34.0, 0.14, 0.24);
    const finMat = whiteAlumMat;
    for (let k = 0; k < 7; k++) {
      const fz = -23.2 + k * 1.12;
      const len = 34.5 - k * 2.1;
      const fin = new T.Mesh(new T.BoxGeometry(len, 0.16, 0.22), finMat);
      fin.position.set(14.5 + len * 0.5, 75.42, fz);
      roof.add(fin);
    }
    // Recessed dark acoustic louver exhaust boxes tucked quietly inside the screen
    for (const [cx, cz, cw, cd] of [[20.0, -20.5, 5.2, 3.4], [28.0, -20.6, 5.2, 3.4], [36.0, -21.0, 4.8, 3.0]]) {
      const unit = new T.Mesh(new T.BoxGeometry(cw, 1.35, cd), plantUnitMat);
      unit.position.set(cx, 74.42, cz);
      roof.add(unit);
    }
  }

  // Recessed North skylight well dark glass lining
  addPolySlab(roof, [
    [-22.2, -10.3], [-18.8, -10.3], [-18.8, -6.4], [-22.2, -6.4],
  ], 61.0, 61.7, darkPlinthMat, false);

  // =========================================================================
  // 6. DISTANT "MAP" LIGHTWEIGHT HIGH-CONTRAST SILHOUETTE BRANCH (ZERO close/ leakage!)
  // =========================================================================
  if (far) {
    addPolySlab(podium, [
      [-30.0, -4.0], [-14.0, -19.0], [18.0, -20.5], [32.0, -16.5],
      [28.0, -8.5], [20.0, 0.0], [12.0, 8.0], [4.0, 15.0],
      [-6.0, 22.0], [-18.0, 24.0], [-32.0, 15.0],
    ], 0.0, 5.35, darkPlinthMat, true);

    // Subtle dark-green Chatham Rd South embankment + tall lush trees (aerialRoots=0, 07.jpg, 09.jpg!)
    addPolySlab(landscaping, [
      [-31.0, -12.0], [-12.0, -26.5], [41.0, -26.8], [46.0, -22.5],
      [41.0, -31.5], [-15.0, -31.5], [-32.0, -17.5],
    ], -0.10, 0.14, farEmbankMat, false);

    if (window.HK_PROPS?.tree) {
      const farTrees = [
        [-22.5, -25.2, 15.0, 15.5, 11],
        [ -8.0, -29.8, 16.5, 16.5, 22],
        [  7.5, -30.2, 17.5, 17.0, 33],
        [ 22.5, -29.8, 16.0, 16.0, 44],
        [ 36.0, -28.8, 14.8, 14.5, 55],
      ];
      for (const [tx, tz, h, sp, seed] of farTrees) {
        const tr = window.HK_PROPS.tree({ species: "banyan", height: h, spread: sp, aerialRoots: 0.0, seed }, "map");
        tr.position.set(tx, 0.0, tz);
        landscaping.add(tr);
      }
    }

    tower.add(new T.Mesh(buildClippedTubeGeo(northLobeXY, null, 0.0, 14.0, 24, 3, 0.12), concreteMat));
    tower.add(new T.Mesh(buildClippedTubeGeo(northLobeXY, null, 13.8, 18.4, 26, 2, 0.48), whiteAlumMat));
    tower.add(new T.Mesh(buildClippedTubeGeo(southLobeXY, null, 5.6, 12.6, 26, 2, 0.45), whiteAlumMat));
    for (let k = 0; k < NORTH_RIBBON_YS.length; k += (k >= 10 ? 1 : 2)) {
      const y = NORTH_RIBBON_YS[k];
      const hh = k >= 11 ? 0.88 : 0.48;
      louvers.add(new T.Mesh(buildFarLouverBandGeo(northLobeXY, northRoofY, y, 30, hh, 0.98), whiteAlumMat));
    }
    for (let k = 0; k < SOUTH_RIBBON_YS.length; k += 2) {
      const y = SOUTH_RIBBON_YS[k];
      louvers.add(new T.Mesh(buildFarLouverBandGeo(southLobeXY, southRoofY, y, 28, k >= 8 ? 0.78 : 0.46, 0.92), whiteAlumMat));
    }
    const nCap = buildClippedRoofCapGeo(northLobeXY, northRoofY, 66.0, 32, 0.65, 0.30, 20.0);
    if (nCap) roof.add(new T.Mesh(nCap, whiteAlumMat));
    const sCap = buildClippedRoofCapGeo(southLobeXY, southRoofY, 46.0, 28, 0.58, 0.30, 32.0);
    if (sCap) roof.add(new T.Mesh(sCap, whiteAlumMat));
    roof.add(new T.Mesh(buildFarLouverBandGeo(northLobeXY, northRoofY, 75.6, 30, 0.96, 1.02), whiteAlumMat));
    // Broad merged sculptural South podium apron (elevated lofty soffit over SW stairs!)
    addPolySlab(podium, [[-36.5, 19.0], [8.5, 18.0], [7.8, 49.2], [2.4, 51.8], [-22.0, 36.0]], 8.72, 12.2, whiteAlumMat, true);
    addPolySlab(plaza, [[-22.0, 26.0], [-4.5, 24.5], [5.5, 45.8], [-0.5, 49.2], [-16.5, 35.5]], 0.0, 4.45, farGroundMat, true);
  }

  // =========================================================================
  // 7. CLOSE-UP & VIEWER DETAILS (Blender meshes, triplanar shaders, interiors, shared props)
  // =========================================================================
  let closeCtrl = null;
  if (!far && typeof window.buildPolyuJcitCloseDetails === "function") {
    closeCtrl = window.buildPolyuJcitCloseDetails({
      T, root, hk, atlas, detail,
      addPolySlab, buildClippedTubeGeo,
      groups: { tower, louvers, podium, roof, plaza, landscaping, nightGroup },
      meshes: { roofDeckMesh, northGlassMesh, southGlassMesh, northCrownMesh },
      mats: { curtainGlassMat, cleftGlassMat, crownSlotMat, whiteAlumMat, concreteMat, darkPlinthMat, roofDeckMat, plantUnitMat, ductHoodMat, turfMat },
      math: {
        clamp, smoothstep, catmullRomClosed, catmullRomOpen,
        northLobeXY, northLobeNormal, northRoofY,
        southLobeXY, southLobeNormal, southRoofY,
        NORTH_RIBBON_YS, SOUTH_RIBBON_YS, SOUTH_WING_STATIONS, WEST_RAMP_CENTER,
      },
    });
  }

  // =========================================================================
  // 8. VIEWER CAMERAS & NIGHT MODE SWITCHER
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [6, 36, 0],
      theta: 0.82,
      phi: 1.15,
      span: 118,
      frameWidth: 156,
      mobile: { span: 138, frameWidth: 164, phi: 1.12 },
      note: "全景鳥瞰 · 雙瓣流線白色百葉高塔、40° 東端懸挑船首與南翼雕塑體量",
    },
    prow: {
      target: [12, 36, -8],
      theta: 1.24,
      phi: 1.42,
      distance: 126,
      fieldOfView: 48,
      mobile: { distance: 148, fieldOfView: 52 },
      note: "東端懸挑船首 · 40° 傾斜清水混凝土基座與一體上聳 15 層波浪立面",
    },
    north: {
      target: [12, 38, -24],
      theta: 2.92,
      phi: 1.42,
      distance: 124,
      fieldOfView: 48,
      mobile: { distance: 146, fieldOfView: 52 },
      note: "漆咸道北立面 · 菱格白鋁船體、對角波浪百葉、密排斜挺與理大標誌",
    },
    south: {
      target: [-6, 30, 12],
      theta: -0.18,
      phi: 1.38,
      distance: 118,
      fieldOfView: 48,
      mobile: { distance: 142, fieldOfView: 52 },
      note: "南面雙瓣與翼樓 · 逐層退台波浪立面、厚重菱格南翼與凹入咖啡廳",
    },
    entrance: {
      target: [1.5, 4.4, 49.0],
      theta: 0.34,
      phi: 1.52,
      distance: 18,
      fieldOfView: 52,
      mobile: { distance: 24, fieldOfView: 56 },
      note: "南側開放平台石階 · 雨漬板模混凝土斜牆、花崗岩石階與厚白懸挑挑棚",
    },
    cleft: {
      target: [-26, 31, 4],
      theta: -1.52,
      phi: 1.36,
      distance: 94,
      fieldOfView: 50,
      mobile: { distance: 114, fieldOfView: 54 },
      note: "西端中庭玻璃縫 · 波浪百葉、底面穿孔金屬檢修格柵與深邃玻璃中庭縫",
    },
    terrace: {
      target: [4, 48, 4],
      theta: 0.42,
      phi: 0.88,
      distance: 110,
      fieldOfView: 46,
      mobile: { distance: 132, fieldOfView: 50 },
      note: "空中草坪與天台 · 半戶外挑頂空中草坪平台與隱蔽百葉天台機房",
    },
    seplaza: {
      target: [12, 20, 12],
      theta: 0.88,
      phi: 1.42,
      distance: 84,
      fieldOfView: 48,
      mobile: { distance: 102, fieldOfView: 52 },
      note: "東南廣場與綠化 · 育才道寬闊石階、斜角玻璃亭、深色百葉牆與小葉欖仁",
    },
    night: {
      target: [14, 37, -14],
      theta: 2.54,
      phi: 1.47,
      distance: 124,
      fieldOfView: 48,
      mobile: { distance: 148, fieldOfView: 52 },
      exposure: 1.00,
      lightScale: [0.22, 0.26, 0.36],
      note: "夜間燈光 · 流線幕牆室內暖光帶、發光理大標誌與咖啡廳及大堂暖光夜景",
    },
  };

  root.userData.setPreviewView = function(viewId) {
    const isNight = viewId === "night";
    nightGroup.visible = isNight;
    if (hk.strength) hk.strength.value = isNight ? 0.14 : 1.0;
    curtainGlassMat.map = isNight ? curtainNightTex : curtainDayTex;
    curtainGlassMat.emissiveMap = isNight ? curtainNightTex : null;
    curtainGlassMat.emissive.setHex(isNight ? 0xffe0a4 : 0x000000);
    curtainGlassMat.emissiveIntensity = isNight ? 1.45 : 0.0;
    curtainGlassMat.opacity = far ? 1.0 : (isNight ? 0.86 : 0.62);
    curtainGlassMat.needsUpdate = true;

    cleftGlassMat.map = isNight ? curtainNightTex : curtainDayTex;
    cleftGlassMat.emissiveMap = isNight ? curtainNightTex : null;
    cleftGlassMat.emissive.setHex(isNight ? 0xffe2ae : 0x000000);
    cleftGlassMat.emissiveIntensity = isNight ? 1.05 : 0.0;
    cleftGlassMat.opacity = far ? 1.0 : (isNight ? 0.80 : 0.56);
    cleftGlassMat.needsUpdate = true;

    if (closeCtrl && closeCtrl.setNight) closeCtrl.setNight(isNight);
  };

  hk.finish();
  return root;
};
