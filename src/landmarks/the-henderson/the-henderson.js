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
    if (tier === 1) {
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
    } else if (tier === 2) {
      const setback = (1.55 - 0.85 * swFlush) * (1 - 0.68 * esw);
      const ft = clamp((y - b1t) / Math.max(1, b2t - b1t), 0, 1);
      let swell = 0, shoulderIn = 0;
      if (y <= b2b) {
        const mt = clamp((y - b1t) / Math.max(1, b2b - b1t), 0, 1);
        swell = -0.45 * Math.pow(1 - mt, 1.7) + 1.05 * Math.sin(Math.PI * Math.pow(mt, 0.85));
      } else {
        const st = clamp((y - b2b) / Math.max(1, b2t - b2b), 0, 1);
        swell = 0.22 * (1 - st);
        shoulderIn = Math.pow(st, 1.75) * (1.55 * (1 - 0.58 * esw));
      }
      const waistPinch = (0.45 + 0.65 * Math.pow(1 - ft, 2.0)) * creaseEff;
      radialShift = -setback + swell * (1 - 0.62 * esw) - shoulderIn - waistPinch;
    } else {
      const setback = (2.55 - 0.35 * swFlush) * (1 - 0.65 * esw);
      const ft = clamp((y - b2t) / Math.max(1, ct - b2t), 0, 1);
      const waistIn = 0.92 * Math.pow(1 - smoothstep(0, 0.38, ft), 1.45) * (1 - 0.62 * esw);
      const bellyOut = 1.38 * Math.sin(Math.PI * smoothstep(0.06, 0.94, ft)) * (1 - 0.62 * esw);
      let domeIn = 0;
      const domeStart = ct - 8.8;
      if (y > domeStart) {
        const dt = clamp((y - domeStart) / 8.8, 0, 1);
        domeIn = (1 - Math.sqrt(Math.max(0, 1 - dt * dt))) * (2.65 * (1 - 0.55 * esw));
      }
      const creasePinch = (0.55 + 1.18 * Math.pow(1 - smoothstep(0, 0.56, ft), 1.6)) * creaseEff;
      radialShift = -setback - waistIn + bellyOut - domeIn - creasePinch;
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

  function cloud39DomeY(x, z) {
    const wNW = smoothstep(6.2, 10.0, z);
    const wSW = smoothstep(-6.2, -10.0, z);
    const hPeak = 187.2 * (1 - wNW - wSW) + 181.2 * wNW + 190.0 * wSW;
    const dx = (x - 6.8) / 9.2;
    const dz = Math.max(0, Math.abs(z) - 14.5) / 5.5;
    const c1 = Math.exp(-Math.pow((z - 8.2) / 1.4, 2)) * 0.95;
    const c2 = Math.exp(-Math.pow((z + 8.0) / 1.4, 2)) * 0.95;
    return hPeak - 3.2 * dx * dx - 2.4 * dz * dz - c1 - c2;
  }

  // =========================================================================
  // 2. CALIBRATED ARCHITECTURAL MATERIALS & PROCEDURAL TEXTURES
  // =========================================================================
  function makeCurvedCurtainTex(nightMode) {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = nightMode ? "#0e1722" : "#557d9c";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(202407);
      const rows = 4;
      const rh = h / rows;
      const cols = 10;
      const cw = w / cols;
      for (let j = 0; j < rows; j++) {
        const y0 = j * rh;
        for (let b = 0; b < cols; b++) {
          const bx = b * cw;
          const v = r();
          const grad = c.createLinearGradient(0, y0, 0, y0 + rh);
          if (nightMode) {
            // Varied realistic office occupancy pockets (champagne-gold & soft cool-white offices!)
            const state = v < 0.34 ? 0 : (v < 0.72 ? 1 : 2);
            grad.addColorStop(0.00, "#152130");
            grad.addColorStop(0.15, state === 1 ? "#f7dca6" : (state === 2 ? "#bfd8ec" : "#121e2c"));
            grad.addColorStop(0.68, state === 1 ? "#d4ab68" : (state === 2 ? "#7a9cb8" : "#0d1622"));
            grad.addColorStop(0.86, "#142030");
            grad.addColorStop(1.00, "#243a50");
          } else {
            // Crisp silver-sky-blue curved glass matching 06.jpg & 22.jpg
            grad.addColorStop(0.00, "#b4c7d4");
            grad.addColorStop(0.12, "#9cb3c4");
            grad.addColorStop(0.17, v < 0.25 ? "#8fb5d0" : "#628cab");
            grad.addColorStop(0.46, v < 0.30 ? "#c8dfee" : (v < 0.65 ? "#89b2ce" : "#557d9c"));
            grad.addColorStop(0.80, v < 0.28 ? "#6c92b0" : "#3a5f7d");
            grad.addColorStop(0.92, "#2a465c");
            grad.addColorStop(1.00, "#9ab2c2");
          }
          c.fillStyle = grad;
          c.fillRect(bx, y0, cw, rh);
        }
      }
      // Crisp slender vertical curved-glass unit joints (~2.0m bays, 06.jpg & 22.jpg!)
      c.strokeStyle = nightMode ? "#0a1018" : "#1f3242";
      c.lineWidth = 2.8;
      for (let x = 0; x <= w; x += cw) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
      // Crisp pale-silver horizontal spandrel transom lines + dark glass shadow line
      for (let y = 0; y <= h; y += rh) {
        c.strokeStyle = nightMode ? "#3e5872" : "#cedde8";
        c.lineWidth = 3.2;
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
        c.strokeStyle = nightMode ? "#0c141e" : "#263c4e";
        c.lineWidth = 2.0;
        c.beginPath(); c.moveTo(0, y + rh * 0.14); c.lineTo(w, y + rh * 0.14); c.stroke();
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(8, 1);
    return t;
  }

  function makeLouverSlotTex(silverMode = false) {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = silverMode ? "#7f94a6" : "#1e2933";
      c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        c.fillStyle = silverMode ? "#b8c7d4" : "#3b4c5c";
        c.fillRect(0, y, w, 3.5);
        c.fillStyle = silverMode ? "#586d7e" : "#141d24";
        c.fillRect(0, y + 3.5, w, 4.5);
      }
      c.strokeStyle = silverMode ? "#dce6ee" : "rgba(95,112,126,0.45)";
      c.lineWidth = silverMode ? 3.5 : 2;
      for (let x = 0; x < w; x += 64) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
      if (silverMode) {
        c.strokeStyle = "#cedae4";
        c.lineWidth = 4;
        for (let y = 0; y < h; y += 64) {
          c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
        }
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(silverMode ? 4 : 16, silverMode ? 6 : 2);
    return t;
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

  const curtainDayTex = makeCurvedCurtainTex(false);
  const curtainNightTex = makeCurvedCurtainTex(true);
  const louverTex = makeLouverSlotTex(false);
  const eastSilverCoreTex = makeLouverSlotTex(true);
  const paverTileTex = makePaverTileTex();

  const curtainGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x6f98b5 : 0xa6c8de,
    map: curtainDayTex,
    emissive: new T.Color(0x000000),
    emissiveIntensity: 0.0,
    roughness: 0.13,
    metalness: 0.38,
    transparent: !far,
    opacity: far ? 1.0 : 0.92,
  });
  hk.glass("henderson_curtain", curtainGlassMat, 0.34, 190, 2.2);

  const crownGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x89b2cc : 0xb8d6ea,
    map: curtainDayTex,
    emissive: new T.Color(0x000000),
    emissiveIntensity: 0.0,
    roughness: 0.10,
    metalness: 0.34,
    transparent: !far,
    opacity: far ? 1.0 : 0.78,
    side: T.DoubleSide,
  });
  hk.glass("henderson_crown_glass", crownGlassMat, 0.42, 190, 2.0);

  const lobbyGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x3b586c : 0x7699b2,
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

  // Bright brushed silver-pewter louvered cladding for East service core spine (hk12.jpg! ZERO black wall!)
  const eastCoreMat = new T.MeshStandardMaterial({
    color: 0xcfdbe6,
    map: eastSilverCoreTex,
    roughness: 0.36,
    metalness: 0.44,
    side: T.DoubleSide,
  });
  hk.satin(eastCoreMat, 0.24);

  const louverBackingMat = new T.MeshStandardMaterial({
    color: 0x344350,
    map: louverTex,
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
  const nU = far ? 40 : 90;
  const nY1 = far ? 6 : 14;
  const nY2 = far ? 5 : 12;
  const nY3 = far ? 7 : 16;

  // --- TIER 1: Bulbous glass bowl base (y=8.8m) up to Band 1 base (~50..52m) ---
  const t1Glass = new T.Mesh(
    buildTierShellGeo(1, () => 8.8, u => lobeStaggerLevels(u)[0] + 0.35, nU, nY1, 0.0, 18.0),
    curtainGlassMat
  );
  t1Glass.castShadow = true; t1Glass.receiveShadow = true;
  tower.add(t1Glass);

  // Curved glass underside closing Tier 1 bowl cleanly above the lobby/plaza (y=8.8m)
  const t1Under = new T.Mesh(buildHorizontalCapGeo(1, () => 8.85, nU, -0.1, true, 8.85), champagneMetalMat);
  tower.add(t1Under);

  // Band 1 dark recessed horizontal acoustic louver drum (sits behind Blender willow-leaf arcade!)
  const band1Drum = new T.Mesh(
    buildTierShellGeo(1, u => lobeStaggerLevels(u)[0] - 0.1, u => lobeStaggerLevels(u)[1] - 0.1, nU, far ? 2 : 5, -0.36, 8.0),
    louverBackingMat
  );
  band1Drum.castShadow = !far; band1Drum.receiveShadow = true;
  tower.add(band1Drum);

  // Tier 1 top shoulder terrace deck (behind Band 1 coping collar, lush green terrace rim!)
  const t1Deck = new T.Mesh(buildHorizontalCapGeo(1, u => lobeStaggerLevels(u)[1] - 0.55, nU, -0.45, false, 64.2), turfMat);
  t1Deck.receiveShadow = true;
  tower.add(t1Deck);

  // --- TIER 2: Mid-zone Bauhinia glass lobes (band1_top-1m .. band2_bot+0.25m) ---
  const t2Glass = new T.Mesh(
    buildTierShellGeo(2, u => lobeStaggerLevels(u)[1] - 0.9, u => lobeStaggerLevels(u)[2] + 0.25, nU, nY2, 0.0, 18.0),
    curtainGlassMat
  );
  t2Glass.castShadow = true; t2Glass.receiveShadow = true;
  tower.add(t2Glass);

  // 22/F Sky Garden recessed perimeter terrace floor & inner glazed atrium wall (inset -1.65m behind Band 2 almond arches!)
  const sgFloor = new T.Mesh(buildHorizontalCapGeo(2, u => lobeStaggerLevels(u)[2] + 0.20, nU, -0.25, false, 110.5), paverMat);
  tower.add(sgFloor);
  const sgInner = new T.Mesh(
    buildTierShellGeo(2, u => lobeStaggerLevels(u)[2] - 0.1, u => lobeStaggerLevels(u)[3] + 0.1, nU, far ? 2 : 4, -1.75, 8.0),
    louverBackingMat
  );
  tower.add(sgInner);
  const t2Deck = new T.Mesh(buildHorizontalCapGeo(2, u => lobeStaggerLevels(u)[3] - 0.45, nU, -0.40, false, 118.2), darkInteriorMat);
  tower.add(t2Deck);

  // --- TIER 3: Soaring High-Zone Glass Bud & Cloud 39 Perimeter (band2_top-1m .. crown_top) ---
  const t3Glass = new T.Mesh(
    buildTierShellGeo(3, u => lobeStaggerLevels(u)[3] - 1.1, u => lobeStaggerLevels(u)[4] - 0.25, nU, nY3, 0.0, 18.5),
    curtainGlassMat
  );
  t3Glass.castShadow = true; t3Glass.receiveShadow = true;
  tower.add(t3Glass);

  // Recessed dark interior structural floor slabs & central elevator core (prevents hollow wash-out!)
  if (!far) {
    const coreH = 176.5;
    const coreMesh = new T.Mesh(new T.CylinderGeometry(8.2, 9.8, coreH, 16), darkInteriorMat);
    coreMesh.position.set(-2.5, coreH * 0.5 + 0.5, 0);
    tower.add(coreMesh);
    for (const fy of [22, 34, 46, 76, 88, 100, 132, 146, 160, 173]) {
      const tr = fy < 64 ? 1 : (fy < 118 ? 2 : 3);
      const slab = new T.Mesh(buildHorizontalCapGeo(tr, () => fy, 36, -1.65, false, fy), darkInteriorMat);
      tower.add(slab);
    }
  }

  // Sleek East Service Core Cladding Strip (hk12.jpg! Flush metallic vertical core band on -X side)
  {
    const nUE = far ? 10 : 20;
    const makeEastStripe = (tier, y0, y1) => {
      const pos = [], uvs = [], idx = [];
      const ny = far ? 2 : 6;
      for (let j = 0; j <= ny; j++) {
        const fy = j / ny;
        const y = y0 + (y1 - y0) * fy;
        for (let i = 0; i <= nUE; i++) {
          const u = 0.135 + 0.130 * (i / nUE);
          const [x, z] = tierSurfaceXY(tier, u, y, 0.10);
          pos.push(x, y, z);
          uvs.push(i / nUE, fy * 4);
        }
      }
      const cols = nUE + 1;
      for (let j = 0; j < ny; j++) {
        for (let i = 0; i < cols - 1; i++) {
          const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
          idx.push(a, b, c, b, d, c);
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      return new T.Mesh(g, eastCoreMat);
    };
    tower.add(makeEastStripe(1, 14.0, 50.5));
    tower.add(makeEastStripe(2, 65.5, 109.5));
    tower.add(makeEastStripe(3, 120.5, 178.0));
  }

  // =========================================================================
  // 5. CLOUD 39 TRIPLE-LOBED GLASS DOME & EAST GREEN ROOF TERRACE (aerial_z19.png!)
  // =========================================================================
  {
    // West half Cloud 39 curved triple-lobed skylight glass dome (x from -1.8 to West Tier 3 rim)
    const nZ = far ? 18 : 42;
    const nX = far ? 6 : 14;
    // Precompute West rim X at each z row
    const westRimX = (zT) => {
      let bx = 13.5, bd = 999;
      for (let k = 0; k < 120; k++) {
        const u = 0.42 + 0.56 * (k / 119);
        const ct = lobeStaggerLevels(u)[4];
        const [x, z] = tierSurfaceXY(3, u, ct - 0.8, -0.15);
        const d = Math.abs(z - zT);
        if (d < bd) { bd = d; bx = x; }
      }
      return bx;
    };
    const pos = [], uvs = [], idx = [];
    for (let j = 0; j <= nZ; j++) {
      const fz = j / nZ;
      const z = -15.8 + 31.6 * fz;
      const xMax = westRimX(z) - 0.22;
      for (let i = 0; i <= nX; i++) {
        const fx = i / nX;
        const x = -1.8 + (xMax + 1.8) * fx;
        const y = cloud39DomeY(x, z);
        pos.push(x, y, z);
        uvs.push(fx * 2.5, fz * 6.0);
      }
    }
    const cols = nX + 1;
    for (let j = 0; j < nZ; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
        // Outward +Y normal: (c-a)=(0,0,+dz), (b-a)=(+dx,0,0) -> (c-a) x (b-a) = +Y!
        idx.push(a, c, b, b, c, d);
      }
    }
    const gDome = new T.BufferGeometry();
    gDome.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    gDome.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    gDome.setIndex(idx);
    gDome.computeVertexNormals();
    const domeMesh = new T.Mesh(gDome, crownGlassMat);
    roof.add(domeMesh);

    // Solid roof slab beneath Cloud 39 + East green roof terrace (y = 178.3m)
    const roofBase = new T.Mesh(buildHorizontalCapGeo(3, () => 178.3, far ? 32 : 64, -0.8, false, 178.3), paverMat);
    roofBase.receiveShadow = true;
    roof.add(roofBase);

    // Lush East Green Roof Terrace Lawn (aerial_z19.png! x in [-15.8, -5.2], z in [-16.2, +16.2])
    addPolySlab(roof, [
      [-5.4, -15.8], [-12.2, -16.2], [-15.6, -11.5], [-16.0, 0.0],
      [-15.6, 11.5], [-12.2, 16.0], [-5.4, 15.8],
    ], 178.30, 178.58, turfMat, false);

    // Recessed East Mechanical Louver Vent Well Strip (silver-slate louvers matching aerial_z19.png!)
    const ventFrame = new T.Mesh(new T.BoxGeometry(2.5, 0.65, 16.0), champagneMetalMat);
    ventFrame.position.set(-14.0, 178.85, -0.4);
    roof.add(ventFrame);
    const ventCore = new T.Mesh(new T.BoxGeometry(1.85, 0.72, 15.2), eastCoreMat);
    ventCore.position.set(-14.0, 178.88, -0.4);
    roof.add(ventCore);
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
    function loft(rows, us, closed = false) {
      const pos = [], uv = [], idx = [], m = rows[0].length;
      rows.forEach((row, i) => {
        let v = 0;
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
    function refine(line, holes) {
      const at = s => {
        let k = line.findIndex(p => p.s >= s); if (k < 1) k = 1;
        const a = line[k - 1], b = line[k], f = (s - a.s) / (b.s - a.s || 1), m = (p, q) => p + (q - p) * f;
        return { x: m(a.x, b.x), z: m(a.z, b.z), s, nx: m(a.nx, b.nx), nz: m(a.nz, b.nz) };
      };
      const extra = [];
      for (const [from, to] of holes) for (const d of [0, .015, .07, .17, .32, .52, .8, 1.15]) extra.push(from + d, to - d);
      const end = line[line.length - 1].s;
      return [...line, ...extra.filter(s => s > .01 && s < end - .01).map(at)].sort((p, q) => p.s - q.s);
    }
    // Skins of one side of the walkway. half(s): half width. side 1 is left of travel.
    const upper = (w, lo, hi) => [[0, 9.5], [w - .5, 9.47], [w - .14, Y.roof], [w - .02, 9.24], [w, 9], [w, hi]];
    const lower = (w, lo) => [[w, lo], [w + .05, 6.02], [w + .03, 5.5], [w - .1, 5.1], [w - .36, 4.78], [w - .8, 4.58], [w - 1.3, Y.under], [0, Y.under]];
    function skins(line, side, half, holes, coarse) {
      const at = (p, [o, y]) => [p.x + p.nx * o * side, y, p.z + p.nz * o * side], us = line.map(p => p.s);
      const make = profile => loft(line.map(p => profile(p).map(q => at(p, q))), us);
      const w = p => half(p.s), gap = p => opening(holes, p.s);
      const parts = [make(p => upper(w(p), ...gap(p))), make(p => { const [lo] = gap(p); return lower(w(p), Math.max(lo, Y.deck)); })];
      if (coarse) return { steel: parts };
      parts.push(make(p => { const [, hi] = gap(p); return [[w(p), hi], [w(p) - .42, hi]]; }), make(p => { const [lo] = gap(p); return [[w(p) - .42, lo], [w(p), lo]]; }));
      return {
        steel: parts,
        lining: [make(p => { const [, hi] = gap(p); return [[w(p) - .42, hi], [w(p) - .42, 8.72]]; }), make(p => { const [lo] = gap(p); return [[w(p) - .42, Y.deck], [w(p) - .42, Math.max(lo, Y.deck)]]; })],
        ceiling: [make(p => [[w(p) - .42, 8.6], [0, 8.6]])],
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

  // Lambeth Walk Rest Garden / The Henderson Art Garden Paved Ground (way/107328022: x in [-31.5, +22.0], z in [+25.5, +57.5])
  addPolySlab(garden, [
    [-31.5, 25.5], [22.0, 25.5], [22.5, 53.5], [18.5, 57.2],
    [-19.5, 57.2], [-27.5, 53.2], [-31.5, 44.0],
  ], -0.10, 0.04, paverMat, false);

  // Circular polished dark-granite reflecting disc under Breathing Tree at (0.0, 42.5) (09.jpg & aerial_z19.png!)
  const discMesh = new T.Mesh(new T.CylinderGeometry(5.45, 5.65, 0.12, far ? 18 : 36), darkGraniteMat);
  discMesh.position.set(0.0, 0.08, 42.5);
  discMesh.receiveShadow = true;
  garden.add(discMesh);

  // =========================================================================
  // 7. DISTANT "MAP" LIGHTWEIGHT SILHOUETTE BRANCH (ZERO close/ leakage!)
  // =========================================================================
  if (far) {
    // Crisp satin champagne-silver arcade bands at Band 1 & Band 2 so 3-tier Bauhinia reads clearly from far away!
    tower.add(new T.Mesh(
      buildTierShellGeo(1, u => lobeStaggerLevels(u)[0] + 0.1, u => lobeStaggerLevels(u)[1], 36, 2, 0.28, 12),
      champagneMetalMat
    ));
    tower.add(new T.Mesh(
      buildTierShellGeo(2, u => lobeStaggerLevels(u)[2] + 0.1, u => lobeStaggerLevels(u)[3], 36, 2, 0.26, 10),
      champagneMetalMat
    ));
    // Simplified roof parapet & crown trim
    roof.add(new T.Mesh(
      buildTierShellGeo(3, u => lobeStaggerLevels(u)[4] - 1.2, u => lobeStaggerLevels(u)[4] + 0.45, 36, 1, 0.24, 4),
      champagneMetalMat
    ));
  }
  if (far) { // podium
    const farBridge = new T.MeshStandardMaterial({ color: 0xb9b5aa, roughness: 0.85 });
    const { path, loft, skins, nearest, lines, ground, columns, column } = podiumKit;
    const put = (g, m, group = podium) => { const mesh = new T.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); };
    const farSteel = new T.MeshStandardMaterial({ color: 0xa4a5a6, roughness: 0.45, metalness: 0.35, side: T.DoubleSide }), shadow = new T.MeshStandardMaterial({ color: 0x59646b, roughness: 0.6, side: T.DoubleSide });
    for (const name of ["north", "south"]) {
      const line = path(lines[name], 1.8), end = line[line.length - 1].s, hole = name === "north" ? [-1.2, nearest(line, 9, 20)] : [nearest(line, 13, -20), end + 1.2];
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
    // Simplified Art Garden green beds & Breathing Tree silhouette
    addPolySlab(garden, [[-28.5, 33], [-10.0, 32.5], [-11.5, 43], [-27.5, 43.5]], 0.04, 0.9, shrubMat, false);
    addPolySlab(garden, [[-25, 46.5], [-5.5, 47.5], [-8.5, 55.2], [-24, 54.5]], 0.04, 0.9, shrubMat, false);
    addPolySlab(garden, [[6, 45.5], [19, 46], [18, 54.5], [7, 54.5]], 0.04, 0.9, shrubMat, false);
    const farTree = new T.Mesh(new T.CylinderGeometry(4.0, 1.8, 6.8, 12, 1, true), champagneMetalMat);
    farTree.position.set(0, 3.5, 42.5);
    garden.add(farTree);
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
        curtainGlassMat, crownGlassMat, lobbyGlassMat, champagneMetalMat,
        eastCoreMat, louverBackingMat, darkInteriorMat, terrazzoMat,
        paverMat, darkGraniteMat, turfMat, shrubMat,
      },
      math: {
        clamp, smoothstep, catmullRomOpen, basePlanXY, basePlanNormal,
        lobeStaggerLevels, eastSpineWeight, tierSurfaceXY, tierSurfaceNormal, cloud39DomeY, podiumKit,
      },
    });
  }

  // =========================================================================
  // 9. VIEWER CAMERAS & NIGHT LIGHTING SWITCHER (detailViews.night.lightScale = [r,g,b]!)
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [0, 92, 4],
      theta: 0.92,
      phi: 1.24,
      span: 232,
      frameWidth: 168,
      mobile: { span: 256, frameWidth: 184, phi: 1.22 },
      note: "花蕾全景 · 三層錯落洋紫荊曲面玻璃高塔、中層拱肋、Cloud 39 天幕與琳寶徑藝術花園",
    },
    west: {
      target: [2, 92, 0],
      theta: 1.54,
      phi: 1.44,
      distance: 262,
      fieldOfView: 48,
      mobile: { distance: 302, fieldOfView: 52 },
      note: "遮打花園西立面 · 標誌性三瓣雙曲銀藍玻璃、錯落高度及上下兩道鏤空拱肋帶",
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
      target: [-4, 92, 2],
      theta: -1.78,
      phi: 1.38,
      distance: 260,
      fieldOfView: 48,
      mobile: { distance: 298, fieldOfView: 52 },
      note: "東面核心與綠牆 · 東側銀灰百葉核心筒立面、東北圓角拱廊、花崗岩門牌及垂直綠化牆",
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
    skygarden: {
      target: [6, 92, 6],
      theta: 1.12,
      phi: 1.36,
      distance: 96,
      fieldOfView: 48,
      mobile: { distance: 116, fieldOfView: 52 },
      note: "中層拱肋與空中花園 · 下層柳葉形通風拱肋及 22 樓杏仁形鏤空空中花園與綠化露台",
    },
    crown: {
      target: [-1, 178, 0],
      theta: 0.72,
      phi: 0.86,
      distance: 78,
      fieldOfView: 46,
      mobile: { distance: 96, fieldOfView: 50 },
      note: "Cloud 39 玻璃天幕 · 西半三瓣拱肋全玻璃宴會廳天幕、觀景陽台及東半綠化天台與弧形女兒牆",
    },
    garden: {
      target: [-6, 4.5, 40],
      theta: 0.56,
      phi: 1.24,
      distance: 54,
      fieldOfView: 50,
      mobile: { distance: 66, fieldOfView: 54 },
      note: "琳寶徑藝術花園 · 札哈·哈蒂流線白色花槽長椅、Ned Kahn 呼吸之樹雕塑、金色光樹與南洋杉",
    },
    night: {
      target: [0, 92, 2],
      theta: 0.88,
      phi: 1.36,
      distance: 262,
      fieldOfView: 48,
      mobile: { distance: 302, fieldOfView: 52 },
      exposure: 1.02,
      lightScale: [0.20, 0.24, 0.34],
      note: "夜間流光幕牆 · 沿花瓣折縫流動的冷銀光帶、背光拱肋、Cloud 39 頂冠暖光與藝術花園夜景",
    },
  };

  root.userData.setPreviewView = function(viewId) {
    const isNight = viewId === "night";
    nightGroup.visible = isNight;
    if (hk.strength) hk.strength.value = isNight ? 0.14 : 1.0;

    curtainGlassMat.map = isNight ? curtainNightTex : curtainDayTex;
    curtainGlassMat.emissiveMap = isNight ? curtainNightTex : null;
    curtainGlassMat.emissive.setHex(isNight ? 0xffe4b4 : 0x000000);
    curtainGlassMat.emissiveIntensity = isNight ? 1.25 : 0.0;
    curtainGlassMat.needsUpdate = true;

    crownGlassMat.map = isNight ? curtainNightTex : curtainDayTex;
    crownGlassMat.emissiveMap = isNight ? curtainNightTex : null;
    crownGlassMat.emissive.setHex(isNight ? 0xffdfaa : 0x000000);
    crownGlassMat.emissiveIntensity = isNight ? 1.45 : 0.0;
    crownGlassMat.needsUpdate = true;

    if (closeCtrl && closeCtrl.setNight) closeCtrl.setNight(isNight);
  };

  hk.finish();
  return root;
};
