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
  // Ground-level recessed curved frameless glass lobby drum (y = 0 .. 9.4m)
  const gLobby = new T.Mesh(
    buildTierShellGeo(1, () => 0.0, () => 9.4, far ? 28 : 56, 2, -2.15, 9.4),
    lobbyGlassMat
  );
  podium.add(gLobby);

  // Warm interior ground lobby core & structural plinth
  const gLobbyCore = new T.Mesh(new T.CylinderGeometry(11.5, 12.2, 9.0, 20), darkInteriorMat);
  gLobbyCore.position.set(-1.5, 4.5, 0);
  podium.add(gLobbyCore);

  // Main Tower Site Plaza & Driveway Apron (scenery, strictly inside lot + drop-off: x in [-34, +25.5], z in [-30.5, +26])
  addPolySlab(plaza, [
    [-34.0, -25.0], [-20.0, -30.5], [16.5, -30.5], [25.5, -22.0],
    [25.5, 25.5], [-34.0, 25.5],
  ], -0.10, 0.02, paverMat, false);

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
    verge: [[2.6, -31], [-3, -31], [-9, -31], [-15, -31.2], [-18, -31.6], [-18.4, -32.4], [-15, -32.7], [-9, -32.3], [-3, -31.8], [2.2, -31.5]],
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
    // Simplified sculpted podium cradle piers & North sign fascia
    for (const [px, pz] of [[-12.2, 22.0], [5.8, 22.4], [17.8, 8.2], [18.0, -8.0], [10.0, -21.8], [-11.5, -21.6]]) {
      const pier = new T.Mesh(new T.BoxGeometry(2.4, 17.0, 2.0), champagneMetalMat);
      pier.position.set(px, 8.5, pz);
      podium.add(pier);
    }
    const farFascia = new T.Mesh(new T.BoxGeometry(13.6, 3.8, 1.0), champagneMetalMat);
    farFascia.position.set(-3.2, 7.6, 24.4);
    podium.add(farFascia);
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
        curtainGlassMat, crownGlassMat, lobbyGlassMat, champagneMetalMat,
        eastCoreMat, louverBackingMat, darkInteriorMat, terrazzoMat,
        paverMat, darkGraniteMat, turfMat, shrubMat,
      },
      math: {
        clamp, smoothstep, catmullRomOpen, basePlanXY, basePlanNormal,
        lobeStaggerLevels, eastSpineWeight, tierSurfaceXY, tierSurfaceNormal, cloud39DomeY,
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
      target: [-2, 14, 24],
      theta: 0.24,
      phi: 1.48,
      distance: 46,
      fieldOfView: 48,
      mobile: { distance: 56, fieldOfView: 52 },
      note: "北門拱柱與標誌 · 托舉弧形玻璃底腹的雕塑金屬拱柱、The Henderson 懸挑標誌及北面天橋",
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
      target: [0, 7.2, -23],
      theta: 3.04,
      phi: 1.50,
      distance: 35,
      fieldOfView: 50,
      mobile: { distance: 44, fieldOfView: 54 },
      note: "南面落客處與大堂 · 鏡面金屬波浪雨棚、全高弧形玻璃門廳及南面架空行人連廊",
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
      target: [-4, 4, 40],
      theta: 0.42,
      phi: 1.2,
      distance: 47,
      fieldOfView: 50,
      mobile: { distance: 62, fieldOfView: 54 },
      note: "琳寶徑藝術花園 · 札哈·哈蒂三層圓唇石花槽、Ned Kahn 呼吸之樹、修剪樹球與花叢、金色木樹雕塑與南洋杉",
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
