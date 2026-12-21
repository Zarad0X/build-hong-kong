// Hong Kong West Kowloon Station (香港西九龍站 · 3 Austin Road West, 2018)
// Designed by Andrew Bromberg at Aedas; MTR Corporation High Speed Rail terminus.
// 1:1 footprint calibrated to OSM way/623740603 & HK LandsD Z19 orthophoto (origin [114.16535, 22.30375], heading -10 deg).
// Distant "map" stays lightweight (< 35k tris, < 40 draws); mapExterior & viewer load close/ Blender sculpted assets & details.
window.buildWestKowloonStation = function(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "west_kowloon_stn_root";
  const hk = window.makeHKFinishes(root, detail);
  const far = detail === "map";
  const atlas = detail === "mapExterior";

  const canopy = new T.Group(); canopy.name = "wks_canopy";
  const curtain = new T.Group(); curtain.name = "wks_curtain";
  const atrium = new T.Group(); atrium.name = "wks_atrium";
  const eastFlank = new T.Group(); eastFlank.name = "wks_east_flank";
  const westWing = new T.Group(); westWing.name = "wks_west_wing";
  const plaza = new T.Group(); plaza.name = "wks_plaza";
  const landscaping = new T.Group(); landscaping.name = "wks_landscaping";
  const nightGroup = new T.Group(); nightGroup.name = "wks_night_lights";
  nightGroup.visible = false;
  root.add(canopy, curtain, atrium, eastFlank, westWing, plaza, landscaping, nightGroup);

  // =========================================================================
  // SHARED PARAMETRIC SPLINE & SURFACE MATH (1:1 mirror of studio/tools/west-kowloon-stn/wks_math.py)
  // =========================================================================
  const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  function catmullRom(pts, t) {
    const n = pts.length;
    if (n === 1) return pts[0];
    const u = clamp(t, 0, 1) * (n - 1);
    const i = Math.min(Math.floor(u), n - 2);
    const f = u - i, f2 = f * f, f3 = f2 * f;
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    const out = new Array(p1.length);
    for (let k = 0; k < p1.length; k++) {
      out[k] = 0.5 * (
        2 * p1[k] +
        (-p0[k] + p2[k]) * f +
        (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * f2 +
        (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * f3
      );
    }
    return out;
  }

  function interpByZ(ctrl, z) {
    if (z >= ctrl[0][0]) return ctrl[0].slice(1);
    const last = ctrl[ctrl.length - 1];
    if (z <= last[0]) return last.slice(1);
    const n = ctrl.length;
    for (let i = 0; i < n - 1; i++) {
      const z0 = ctrl[i][0], z1 = ctrl[i + 1][0];
      if (z0 >= z && z >= z1) {
        const t = (i + (z0 - z) / (z0 - z1)) / (n - 1);
        return catmullRom(ctrl.map(p => p.slice(1)), t);
      }
    }
    return last.slice(1);
  }

  const RIBBONS_WEST = [
    { name: "W1", prowLift: 0.70, tilt: 0.10, pts: [[66.5,-14.2,6.2,2.3],[38.0,2.8,10.6,2.5],[4.0,18.2,12.0,2.3],[-36.0,15.2,9.4,2.0],[-76.0,3.0,4.4,1.6]] },
    { name: "W2", prowLift: 1.05, tilt: 0.09, pts: [[69.0,-8.2,10.4,2.5],[40.0,7.8,14.8,2.6],[6.0,22.2,16.2,2.4],[-36.0,19.2,12.8,2.1],[-80.0,7.0,5.8,1.7]] },
    { name: "W3", prowLift: 1.35, tilt: 0.08, pts: [[71.5,-2.2,14.6,2.7],[42.0,13.0,19.2,2.7],[8.0,26.5,20.6,2.5],[-36.0,23.2,16.4,2.2],[-84.0,11.0,7.2,1.8]] },
    { name: "W4", prowLift: 1.70, tilt: 0.07, pts: [[74.0,3.2,19.0,2.9],[44.0,17.8,23.2,2.8],[10.0,30.4,24.6,2.6],[-36.0,26.8,19.8,2.3],[-88.0,15.0,8.6,1.9]] },
  ];
  const SHELL_A_PTS = [[77.5,11.0,18.2,1.8],[68.5,14.4,20.6,8.4],[50.0,21.4,26.2,7.6],[12.0,32.8,28.5,6.2],[-36.0,29.6,22.0,5.4],[-88.0,17.0,11.0,4.4]];
  const SHELL_B_PTS = [[69.5,28.2,18.0,4.4],[48.0,33.6,23.4,4.6],[12.0,40.8,26.8,4.4],[-36.0,37.6,20.8,4.0],[-88.0,25.8,10.6,3.6]];
  const SHELL_C_PTS = [[75.5,43.2,15.8,1.8],[66.5,45.2,18.6,8.4],[44.0,47.6,25.2,7.4],[8.0,49.6,27.4,6.0],[-36.0,45.2,20.6,5.2],[-88.0,34.4,10.2,4.2]];
  const SHELL_E1_PTS = [[65.5,58.8,13.8,1.4],[56.0,59.8,16.2,4.4],[34.0,60.8,19.6,4.4],[6.0,60.8,21.8,4.0],[-36.0,55.8,16.4,3.6],[-84.0,44.6,8.4,3.0]];
  const SHELL_E2_PTS = [[62.0,71.2,3.2,3.5],[36.0,73.0,12.2,3.7],[4.0,73.8,16.8,3.6],[-32.0,70.4,13.2,3.4],[-68.0,62.5,3.8,3.0]];

  function shellProfileY(id, z, u) {
    if (id === "A") {
      const [xc, yc, hw] = interpByZ(SHELL_A_PTS, z);
      const prow = smoothstep(42, 70, z);
      const vl = Math.max(0, -u), vr = Math.max(0, u);
      const vf = prow * (4.4 * vl + 2.8 * vr - 0.7 * (1 - Math.abs(u)));
      const ac = (1 - prow) * (0.85 * (1 - u * u));
      return [xc + u * hw, yc + vf + ac];
    }
    if (id === "C") {
      const [xc, yc, hw] = interpByZ(SHELL_C_PTS, z);
      const prow = smoothstep(44, 69, z);
      const vl = Math.max(0, -u), vr = Math.max(0, u);
      const vf = prow * (4.2 * vl + 5.0 * vr - 0.7 * (1 - Math.abs(u)));
      const ac = (1 - prow) * (0.90 * (1 - u * u));
      return [xc + u * hw, yc + vf + ac];
    }
    if (id === "B") {
      const [xc, yc, hw] = interpByZ(SHELL_B_PTS, z);
      const prow = smoothstep(46, 69.5, z);
      const slope = prow * (-2.4 * u + 0.5 * Math.abs(u));
      const ac = (1 - prow) * (0.50 * (1 - u * u));
      return [xc + u * hw, yc + slope + ac];
    }
    const [xc, yc, hw] = interpByZ(SHELL_E1_PTS, z);
    const prow = smoothstep(42, 65.5, z);
    const cross = -1.5 * u - 0.35 * (u * u) + prow * (1.5 * Math.max(0, -u));
    return [xc + u * hw, yc + cross];
  }

  function southCurtainZ(x, y) {
    const xn = (x - 20) / 36;
    const zBase = 65.5 - 3.4 * xn * xn - 0.6 * xn;
    const yn = clamp(y / 24.5, 0, 1);
    const zLean = -1.5 * Math.sin(Math.PI * clamp(yn * 1.45, 0, 1)) + 7.2 * Math.pow(yn, 2.15);
    return zBase + zLean;
  }

  const TOP_PROFILE = [
    [-13.0, 5.8], [-7.0, 9.8], [-1.0, 14.0], [4.5, 18.8], [8.0, 22.6],
    [12.5, 18.4], [18.8, 21.4], [27.0, 17.8], [35.0, 16.2], [39.2, 19.4],
    [44.0, 15.6], [51.0, 19.8], [55.5, 13.6],
  ];
  function southCurtainTopY(x) {
    if (x <= TOP_PROFILE[0][0]) return TOP_PROFILE[0][1];
    const last = TOP_PROFILE[TOP_PROFILE.length - 1];
    if (x >= last[0]) return last[1];
    for (let i = 0; i < TOP_PROFILE.length - 1; i++) {
      const [x0, y0] = TOP_PROFILE[i], [x1, y1] = TOP_PROFILE[i + 1];
      if (x0 <= x && x <= x1) return y0 + (y1 - y0) * ((x - x0) / (x1 - x0));
    }
    return last[1];
  }

  // =========================================================================
  // PROCEDURAL METRIC TEXTURES (brushed silver aluminum seams, curtain glass,
  // backlit frosted east glass panels, terrazzo floor, limestone plaza walls, granite pavers)
  // =========================================================================
  function makeAlumPanelTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#cfd6dc";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(2018);
      // Standing-seam brushed metallic aluminum cassette panels (ref_01, ref_02, ref_16)
      for (let y = 0; y < h; y += 64) {
        for (let x = 0; x < w; x += 128) {
          const v = 198 + Math.floor(r() * 18);
          c.fillStyle = `rgb(${v},${v + 5},${v + 9})`;
          c.fillRect(x + 2, y + 2, 124, 60);
        }
      }
      c.strokeStyle = "rgba(62,74,84,0.42)";
      c.lineWidth = 2.5;
      for (let y = 0; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      c.lineWidth = 2;
      for (let x = 0; x < w; x += 128) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeClerestoryTex() {
    if (far) return null;
    const t = hk.canvas(512, 256, (c, w, h) => {
      c.fillStyle = "#3f5f70";
      c.fillRect(0, 0, w, h);
      // Crisp vertical radial mullions & horizontal transom seen on W1..W4 & East flank (ref_02, ref_03)
      const grad = c.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "rgba(180,210,224,0.28)");
      grad.addColorStop(0.5, "rgba(70,104,122,0.12)");
      grad.addColorStop(1, "rgba(35,54,66,0.34)");
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#bcc6cd";
      c.lineWidth = 4;
      for (let x = 0; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
      c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, h * 0.5); c.lineTo(w, h * 0.5); c.stroke();
      c.beginPath(); c.moveTo(0, 4); c.lineTo(w, 4); c.stroke();
      c.beginPath(); c.moveTo(0, h - 4); c.lineTo(w, h - 4); c.stroke();
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeFrostedEastTex(nightMode) {
    if (far) return null;
    const t = hk.canvas(256, 512, (c, w, h) => {
      // UV mapping on E2a/E2b: u (x) spans band height (~4m), v (y) repeats 16x along 130m arch (~8m/tile).
      // Crisp dark transverse mullions every ~2.0m (4 per tile along y) + 1 longitudinal seam along x (ref_03 & ref_10!)
      c.fillStyle = nightMode ? "#ffffff" : "#c2cbd2";
      c.fillRect(0, 0, w, h);
      if (!nightMode) {
        const r = hk.rng(3018);
        for (let y = 0; y < h; y += 128) {
          for (let x = 0; x < w; x += 128) {
            const v = 184 + Math.floor(r() * 18);
            c.fillStyle = `rgb(${v},${v + 5},${v + 8})`;
            c.fillRect(x + 4, y + 4, 120, 120);
          }
        }
      }
      c.strokeStyle = nightMode ? "#06080b" : "#404a54";
      c.lineWidth = nightMode ? 12 : 8;
      // Transverse vertical mullions (every ~2.0m along arch)
      for (let y = 0; y < h; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      // Longitudinal center transom & top/bottom framing rails
      c.lineWidth = nightMode ? 10 : 7;
      c.beginPath(); c.moveTo(w * 0.5, 0); c.lineTo(w * 0.5, h); c.stroke();
      c.beginPath(); c.moveTo(4, 0); c.lineTo(4, h); c.stroke();
      c.beginPath(); c.moveTo(w - 4, 0); c.lineTo(w - 4, h); c.stroke();
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makePlazaPaverTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      // Light-grey granite cobble / strip paving seen across the South Forecourt & Green Plaza (ref_16, ref_17)
      c.fillStyle = "#c4c8cb";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(4018);
      for (let y = 0; y < h; y += 16) {
        const off = ((y / 16) % 2) * 16;
        for (let x = -16; x < w; x += 32) {
          const v = 186 + Math.floor(r() * 24);
          c.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
          c.fillRect(x + off + 1, y + 1, 30, 14);
        }
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeLimestoneTex() {
    if (far) return null;
    const t = hk.canvas(512, 256, (c, w, h) => {
      // Warm beige horizontally-coursed limestone retaining walls seen on Sky Corridor & Green Plaza (ref_05, ref_12, ref_17)
      c.fillStyle = "#cfc5b2";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(5018);
      for (let y = 0; y < h; y += 32) {
        const off = ((y / 32) % 2) * 48;
        for (let x = -48; x < w; x += 96) {
          const q = Math.floor((r() - 0.5) * 18);
          c.fillStyle = `rgb(${210 + q},${200 + q},${182 + q})`;
          c.fillRect(x + off + 1.5, y + 1.5, 93, 29);
        }
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeCorrugatedSoffitTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      // Iconic white perforated acoustic ribbed ceiling cassettes inside West Kowloon atrium (ref_07, ref_08)
      c.fillStyle = "#eaedf0";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(115,126,136,0.34)";
      c.lineWidth = 3;
      for (let x = 0; x < w; x += 24) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
      c.strokeStyle = "rgba(95,105,116,0.28)";
      c.lineWidth = 2;
      for (let y = 0; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeTurfTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = "#4d783d";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(6018);
      for (let i = 0; i < 1600; i++) {
        const g = 96 + Math.floor(r() * 44);
        c.fillStyle = `rgba(${Math.floor(g * 0.62)},${g},${Math.floor(g * 0.45)},0.45)`;
        c.fillRect(r() * w, r() * h, 4 + r() * 8, 4 + r() * 8);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  // =========================================================================
  // MATERIALS (consistent naming across map / mapExterior / viewer)
  // =========================================================================
  const alumTex = makeAlumPanelTex();
  if (alumTex) alumTex.repeat.set(8, 12);
  const alumMat = new T.MeshStandardMaterial({
    color: 0xd0d7dd,
    map: alumTex,
    roughness: 0.38,
    metalness: 0.36,
    side: T.DoubleSide,
  });
  hk.satin(alumMat, 0.34);

  const soffitTex = makeCorrugatedSoffitTex();
  if (soffitTex) soffitTex.repeat.set(8, 10);
  const soffitMat = new T.MeshStandardMaterial({
    color: 0xe6ebef,
    map: soffitTex,
    roughness: 0.56,
    metalness: 0.12,
    side: T.DoubleSide,
  });

  const dayGlassMats = [];
  const southGlassMat = new T.MeshStandardMaterial({
    color: 0x678899,
    roughness: 0.12,
    metalness: 0.16,
    transparent: true,
    opacity: far ? 0.84 : 0.48,
    side: T.DoubleSide,
  });
  hk.glass("wks_south_glass", southGlassMat, 0.20, 24, 2.2);
  dayGlassMats.push(southGlassMat);

  const clereTex = makeClerestoryTex();
  if (clereTex) clereTex.repeat.set(16, 1);
  const clereGlassMat = new T.MeshStandardMaterial({
    color: 0x557587,
    map: clereTex,
    roughness: 0.16,
    metalness: 0.18,
    side: T.DoubleSide,
  });
  hk.glass("wks_clerestory_glass", clereGlassMat, 0.18, 18, 2.0);
  dayGlassMats.push(clereGlassMat);

  const skyGlassMat = new T.MeshStandardMaterial({
    color: 0x7093a6,
    roughness: 0.14,
    metalness: 0.20,
    transparent: true,
    opacity: far ? 0.85 : 0.62,
    side: T.DoubleSide,
  });
  hk.glass("wks_skylight_glass", skyGlassMat, 0.22, 24, 2.0);
  dayGlassMats.push(skyGlassMat);

  const westGlassMat = new T.MeshStandardMaterial({
    color: 0xa6c4c0,
    roughness: 0.24,
    metalness: 0.14,
    transparent: true,
    opacity: far ? 0.88 : 0.72,
    side: T.DoubleSide,
  });
  hk.glass("wks_west_glass", westGlassMat, 0.18, 10, 1.8);
  dayGlassMats.push(westGlassMat);

  const eastFrostDayTex = makeFrostedEastTex(false);
  const eastFrostNightTex = makeFrostedEastTex(true);
  const eastFrostMat = new T.MeshStandardMaterial({
    color: 0xd4dce2,
    map: eastFrostDayTex,
    roughness: 0.34,
    metalness: 0.16,
    emissive: new T.Color(0x000000),
    emissiveIntensity: 0.0,
    side: T.DoubleSide,
  });

  const darkSlateMat = new T.MeshStandardMaterial({
    color: 0x454e57,
    roughness: 0.56,
    metalness: 0.34,
    side: T.DoubleSide,
  });

  const steelMat = new T.MeshStandardMaterial({
    color: 0xdbe1e6,
    roughness: 0.38,
    metalness: 0.30,
  });
  hk.satin(steelMat, 0.22);

  const plazaTex = makePlazaPaverTex();
  if (plazaTex) plazaTex.repeat.set(22, 22);
  const plazaMat = new T.MeshStandardMaterial({
    color: 0xc2c7cb,
    map: plazaTex,
    roughness: 0.82,
    metalness: 0.04,
  });

  const stoneTex = makeLimestoneTex();
  if (stoneTex) stoneTex.repeat.set(8, 2);
  const stoneMat = new T.MeshStandardMaterial({
    color: 0xd0c6b3,
    map: stoneTex,
    roughness: 0.78,
    metalness: 0.04,
  });

  const turfTex = makeTurfTex();
  if (turfTex) turfTex.repeat.set(10, 10);
  const turfMat = new T.MeshStandardMaterial({
    color: 0x4c7a3d,
    map: turfTex,
    roughness: 0.90,
    metalness: 0.02,
    side: T.DoubleSide,
  });

  const terrazzoMat = new T.MeshStandardMaterial({
    color: 0xe3dfd3,
    roughness: 0.42,
    metalness: 0.06,
  });

  // =========================================================================
  // GEOMETRY HELPERS (clean grid strip lofting & closed polygon extrusions)
  // =========================================================================
  function buildGridStrip(rows, uScale = 1, vScale = 1) {
    const nR = rows.length, nC = rows[0].length;
    const pos = [], uvs = [], idx = [];
    for (let r = 0; r < nR; r++) {
      const v = (r / (nR - 1)) * vScale;
      for (let c = 0; c < nC; c++) {
        const p = rows[r][c];
        pos.push(p[0], p[1], p[2]);
        uvs.push((c / (nC - 1)) * uScale, v);
      }
    }
    for (let r = 0; r < nR - 1; r++) {
      for (let c = 0; c < nC - 1; c++) {
        const a = r * nC + c, b = a + 1, d = (r + 1) * nC + c, e = d + 1;
        idx.push(a, b, e, a, e, d);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function addPolySlab(parent, ptsXZ, yBot, yTop, mat, shadow = true) {
    const shape = new T.Shape();
    ptsXZ.forEach(([x, z], i) => (i === 0 ? shape.moveTo(x, -z) : shape.lineTo(x, -z)));
    shape.closePath();
    const g = new T.ExtrudeGeometry(shape, { depth: yTop - yBot, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    g.translate(0, yBot, 0);
    const m = new T.Mesh(g, mat);
    m.castShadow = shadow;
    m.receiveShadow = shadow;
    parent.add(m);
    return m;
  }

  // =========================================================================
  // 1. DISTANT "map" TIER LIGHTWEIGHT CANOPY SHELLS (replaced by Blender wksCanopyShells
  //    & wksSkyCorridor in mapExterior & viewer — ZERO close/ leakage into "map"!)
  // =========================================================================
  if (far) {
    function addFarShell(id, ctrl, nS, uList) {
      const zHi = ctrl[0][0], zLo = ctrl[ctrl.length - 1][0];
      const rows = [];
      for (let i = 0; i <= nS; i++) {
        const z = zHi + (zLo - zHi) * (i / nS);
        rows.push(uList.map(u => {
          const [x, y] = shellProfileY(id, z, u);
          return [x, y, z];
        }));
      }
      const m = new T.Mesh(buildGridStrip(rows), alumMat);
      canopy.add(m);
    }
    addFarShell("A", SHELL_A_PTS, 14, [-1, -0.5, 0, 0.5, 1]);
    addFarShell("B", SHELL_B_PTS, 10, [-1, 0, 1]);
    addFarShell("C", SHELL_C_PTS, 14, [-1, -0.5, 0, 0.5, 1]);
    addFarShell("E1", SHELL_E1_PTS, 12, [-1, 0, 1]);

    for (const rib of RIBBONS_WEST) {
      const zHi = rib.pts[0][0], zLo = rib.pts[rib.pts.length - 1][0];
      const rows = [];
      for (let i = 0; i <= 12; i++) {
        const z = zHi + (zLo - zHi) * (i / 12);
        const [xc, yc, hw] = interpByZ(rib.pts, z);
        const prow = smoothstep(zHi - 16, zHi, z);
        rows.push([
          [xc - hw, yc + prow * rib.prowLift + Math.tan(rib.tilt) * hw, z],
          [xc + hw, yc + prow * rib.prowLift - Math.tan(rib.tilt) * hw, z],
        ]);
      }
      canopy.add(new T.Mesh(buildGridStrip(rows), alumMat));
    }
    // Lightweight Sky Corridor deck bridge for distant silhouette
    addPolySlab(canopy, [[32,-9],[54,-9],[54,25],[32,25]], 27.3, 28.4, alumMat, false);
  }

  // =========================================================================
  // 2. CONCAVE SOUTH GLASS CURTAIN WALL (compound curved glass behind Blender ribs)
  // =========================================================================
  {
    const nx = far ? 16 : 32, ny = far ? 6 : 12;
    const rows = [];
    for (let j = 0; j <= ny; j++) {
      const fy = j / ny;
      const row = [];
      for (let i = 0; i <= nx; i++) {
        const x = -12.5 + 68.0 * (i / nx);
        const y = southCurtainTopY(x) * fy;
        // Inset glazing 0.14m behind curved steel structural ribs so mullions stand boldly proud!
        row.push([x, y, southCurtainZ(x, y) - 0.14]);
      }
      rows.push(row);
    }
    const g = buildGridStrip(rows, 8, 4);
    const m = new T.Mesh(g, southGlassMat);
    m.receiveShadow = true;
    curtain.add(m);
  }

  // =========================================================================
  // 3. CURVED CLERESTORY RIBBON GLAZING (4 stacked western bands + skylight bands + east arch)
  // =========================================================================
  function addClerestoryBand(ctrlLow, ctrlHigh, xOffLow, xOffHigh, yOffLow, yOffHigh, mat, nS) {
    const zHi = Math.min(ctrlLow[0][0], ctrlHigh[0][0]) - 2.0;
    const zLo = Math.max(ctrlLow[ctrlLow.length - 1][0], ctrlHigh[ctrlHigh.length - 1][0]) + 2.0;
    const rows = [];
    for (let i = 0; i <= nS; i++) {
      const z = zHi + (zLo - zHi) * (i / nS);
      const [xl, yl, hwl] = interpByZ(ctrlLow, z);
      const [xh, yh, hwh] = interpByZ(ctrlHigh, z);
      rows.push([
        [xl + xOffLow * hwl, Math.max(0.2, yl + yOffLow), z],
        [xh + xOffHigh * hwh, Math.max(0.5, yh + yOffHigh), z],
      ]);
    }
    const mesh = new T.Mesh(buildGridStrip(rows, 1, 14), mat);
    curtain.add(mesh);
    return mesh;
  }

  const nClere = far ? 14 : 28;
  // W1->W2, W2->W3, W3->W4, W4->Shell A curved western clerestory ribbons (ref_02 & ref_11!)
  addClerestoryBand(RIBBONS_WEST[0].pts, RIBBONS_WEST[1].pts, 0.3, -0.3, -0.2, -0.5, clereGlassMat, nClere);
  addClerestoryBand(RIBBONS_WEST[1].pts, RIBBONS_WEST[2].pts, 0.3, -0.3, -0.2, -0.5, clereGlassMat, nClere);
  addClerestoryBand(RIBBONS_WEST[2].pts, RIBBONS_WEST[3].pts, 0.3, -0.3, -0.2, -0.5, clereGlassMat, nClere);
  addClerestoryBand(RIBBONS_WEST[3].pts, SHELL_A_PTS, 0.3, -0.65, -0.2, -0.4, clereGlassMat, nClere);

  // Lower ground-to-W1 curved western side wall (closing west flank cleanly to ground!)
  {
    const zHi = 64, zLo = -74, rows = [];
    for (let i = 0; i <= nClere; i++) {
      const z = zHi + (zLo - zHi) * (i / nClere);
      const [xc, yc, hw] = interpByZ(RIBBONS_WEST[0].pts, z);
      rows.push([
        [xc - hw * 0.4, 0.0, z],
        [xc - hw * 0.2, yc - 0.3, z],
      ]);
    }
    curtain.add(new T.Mesh(buildGridStrip(rows, 1, 12), clereGlassMat));
  }

  // Skylight glass strips linking Shell A <-> Rib B <-> Shell C (ref_05 & ref_15!)
  addClerestoryBand(SHELL_A_PTS, SHELL_B_PTS, 0.72, -0.78, -0.6, -0.5, skyGlassMat, nClere);
  addClerestoryBand(SHELL_B_PTS, SHELL_C_PTS, 0.78, -0.72, -0.5, -0.6, skyGlassMat, nClere);
  // East upper clerestory glazing between Shell C <-> Shell E1 <-> Shell E2 (ref_03 & ref_10!)
  addClerestoryBand(SHELL_C_PTS, SHELL_E1_PTS, 0.72, -0.65, -0.8, -0.3, clereGlassMat, nClere);
  addClerestoryBand(SHELL_E1_PTS, SHELL_E2_PTS, 0.68, -0.55, -0.4, -0.2, clereGlassMat, nClere);

  // =========================================================================
  // 4. EAST ARCHED FLANK: TWIN TRANSLUCENT BACKLIT FROSTED RIBBONS E2a & E2b,
  //    SE SLOPED GREEN WEDGE, SKY CORRIDOR ELEVATOR TOWER, EXIT H, EXIT J & EAST FOOTBRIDGE
  // =========================================================================
  // Twin curved translucent frosted-glass arch bands along Wui Man Road (ref_03 day, ref_10 glowing white night!)
  {
    const nE2 = far ? 14 : 30;
    const zHi = 62, zLo = -68;
    // Upper arched band (y_top -> y_mid) and lower arched band (y_mid -> y_bot), split by sleek silver divider rib!
    const bands = [
      { dyTop: 0.6, dyBot: -3.5, xShift: -1.2 },
      { dyTop: -4.1, dyBot: -8.4, xShift: 1.4 },
    ];
    for (const b of bands) {
      const rows = [];
      for (let i = 0; i <= nE2; i++) {
        const z = zHi + (zLo - zHi) * (i / nE2);
        const [xc, yc] = interpByZ(SHELL_E2_PTS, z);
        const yT = Math.max(0.4, yc + b.dyTop);
        const yB = Math.max(0.0, yc + b.dyBot);
        rows.push([
          [xc + b.xShift - 0.8, yT, z],
          [xc + b.xShift + 1.4, yB, z],
        ]);
      }
      const m = new T.Mesh(buildGridStrip(rows, 1, 16), eastFrostMat);
      m.castShadow = true;
      m.receiveShadow = true;
      eastFlank.add(m);
    }
    // Silver horizontal divider spine between upper & lower translucent arches + top edge coping
    for (const [dy, xs] of [[0.85, -1.6], [-3.8, 0.2], [-8.55, 2.2]]) {
      const rows = [];
      for (let i = 0; i <= nE2; i++) {
        const z = zHi + (zLo - zHi) * (i / nE2);
        const [xc, yc] = interpByZ(SHELL_E2_PTS, z);
        const y = Math.max(0.15, yc + dy);
        rows.push([
          [xc + xs - 0.35, y + 0.32, z],
          [xc + xs + 0.55, y - 0.22, z],
        ]);
      }
      eastFlank.add(new T.Mesh(buildGridStrip(rows), alumMat));
    }
    // Lower east glazed concourse wall underneath Exit J arch opening (z = -40..+30)
    const wallRows = [];
    for (let i = 0; i <= 14; i++) {
      const z = 30 - 70 * (i / 14);
      const [xc, yc] = interpByZ(SHELL_E2_PTS, z);
      wallRows.push([
        [xc - 2.6, 0.0, z],
        [xc - 2.6, Math.max(4.5, yc - 5.5), z],
      ]);
    }
    eastFlank.add(new T.Mesh(buildGridStrip(wallRows, 1, 10), clereGlassMat));
    // SE triangular sloped green planter wedge tucked between E1 and E2 (ref_03_se_day.jpg!)
    const wedgeRows = [];
    for (let i = 0; i <= 12; i++) {
      const z = 59 - 33 * (i / 12);
      const [x1, y1] = shellProfileY("E1", z, 0.92);
      const [x2, y2] = interpByZ(SHELL_E2_PTS, z);
      wedgeRows.push([
        [x1 + 0.5, Math.max(2.5, y1 - 1.6), z],
        [x2 - 1.6, Math.max(1.2, y2 + 0.3), z],
      ]);
    }
    const wedgeM = new T.Mesh(buildGridStrip(wedgeRows, 2, 5), turfMat);
    wedgeM.receiveShadow = true;
    eastFlank.add(wedgeM);
    // Solid SE masonry plinth beneath sloped green planter
    addPolySlab(eastFlank, [[60,30],[71,30],[72,62],[61,62]], 0, 2.8, stoneMat, true);
  }

  // Sky Corridor Glass Elevator Shaft Tower (x=54.8, z=11.5, rises cleanly to y=30.8m — ref_03/14/15!)
  {
    const ex = 54.8, ez = 11.5, ew = 4.6, ed = 4.6, eh = 30.8;
    const shaft = new T.Mesh(new T.BoxGeometry(ew, eh, ed), southGlassMat);
    shaft.position.set(ex, eh * 0.5, ez);
    eastFlank.add(shaft);
    // Crisp dark metallic cap & corner structural mullions
    const cap = new T.Mesh(new T.BoxGeometry(ew + 0.4, 0.85, ed + 0.4), darkSlateMat);
    cap.position.set(ex, eh + 0.25, ez);
    cap.castShadow = true;
    eastFlank.add(cap);
    for (const dx of [-ew * 0.5, ew * 0.5]) {
      for (const dz of [-ed * 0.5, ed * 0.5]) {
        const post = new T.Mesh(new T.BoxGeometry(0.32, eh, 0.32), darkSlateMat);
        post.position.set(ex + dx, eh * 0.5, ez + dz);
        eastFlank.add(post);
      }
    }
    // Internal brushed-steel elevator cab core visible through glass
    const cab = new T.Mesh(new T.BoxGeometry(2.6, 3.2, 2.6), steelMat);
    cab.position.set(ex, 22.5, ez);
    eastFlank.add(cab);
  }

  // Exit H Main Southeast Entrance Glazed Pavilion Box (ref_04_exit_h & ref_16!)
  {
    // Sloped glass front wall housing the crimson MTR logo & automatic sliding doors (x=55.2..68.8, z=61.4)
    const rows = [
      [[55.2, 0.0, 61.4], [62.0, 0.0, 61.4], [68.8, 0.0, 61.4]],
      [[55.2, 3.8, 61.9], [62.0, 3.8, 61.9], [68.8, 3.8, 61.9]],
      [[55.2, 14.5, 63.4], [62.0, 11.6, 63.0], [68.8, 7.2, 62.4]],
    ];
    eastFlank.add(new T.Mesh(buildGridStrip(rows, 3, 2), southGlassMat));
    // Dark stainless steel door header lintel & automatic door side piers (y=3.8m, ref_04_exit_h!)
    const header = new T.Mesh(new T.BoxGeometry(13.8, 0.42, 1.1), darkSlateMat);
    header.position.set(62.0, 3.95, 61.9);
    eastFlank.add(header);
    for (const dx of [55.4, 58.6, 65.4, 68.6]) {
      const pier = new T.Mesh(new T.BoxGeometry(0.35, 3.9, 0.65), darkSlateMat);
      pier.position.set(dx, 1.95, 61.7);
      eastFlank.add(pier);
    }
    // East entrance side enclosure connecting cleanly into SE corner
    addPolySlab(eastFlank, [[68.5,52],[71.6,52],[71.6,62.0],[68.5,62.0]], 0, 5.2, alumMat, true);
  }

  // Exit J Glass Rain Canopy & Elevated East Pedestrian Footbridge toward Austin Station (z=-11, x=73..90)
  {
    const jCanopy = new T.Mesh(new T.BoxGeometry(4.4, 0.25, 24.0), skyGlassMat);
    jCanopy.position.set(76.2, 4.4, 6.0);
    eastFlank.add(jCanopy);
    // Elevated glazed pedestrian footbridge arching gently eastward over Wui Man Road (well clear of Xiqu!)
    const brCtrl = [[72.5, 7.6, -11.0], [81.0, 7.9, -12.8], [89.5, 7.6, -15.0]];
    const bPts = Array.from({ length: 7 }, (_, i) => catmullRom(brCtrl, i / 6));
    const deckR = [], roofR = [], wallL = [], wallR = [];
    for (const [bx, by, bz] of bPts) {
      deckR.push([[bx, by, bz - 2.6], [bx, by, bz + 2.6]]);
      roofR.push([[bx, by + 3.4, bz - 2.8], [bx, by + 3.4, bz + 2.8]]);
      wallL.push([[bx, by, bz - 2.5], [bx, by + 3.3, bz - 2.5]]);
      wallR.push([[bx, by, bz + 2.5], [bx, by + 3.3, bz + 2.5]]);
    }
    eastFlank.add(
      new T.Mesh(buildGridStrip(deckR), alumMat),
      new T.Mesh(buildGridStrip(roofR), alumMat),
      new T.Mesh(buildGridStrip(wallL), southGlassMat),
      new T.Mesh(buildGridStrip(wallR), southGlassMat),
    );
    // Bridge support pier at eastern landing
    const pier = new T.Mesh(new T.CylinderGeometry(0.65, 0.78, 7.6, far ? 6 : 12), stoneMat);
    pier.position.set(88.0, 3.8, -14.6);
    eastFlank.add(pier);
  }

  // =========================================================================
  // 5. ICONIC ROOFTOP GREEN GARDENS ON SHELL A & SHELL C (flush with curved roofs!)
  // =========================================================================
  function addRoofGardenPatch(shellId, z0, z1, uRad, nu, nv) {
    const zc = 0.5 * (z0 + z1), zr = 0.5 * (z1 - z0);
    const pos = [], uvs = [], idx = [];
    // Polar oval fan mesh sitting +0.18m cleanly above the aluminum shell surface
    const [cx, cy] = shellProfileY(shellId, zc, 0);
    pos.push(cx, cy + 0.24, zc);
    uvs.push(0.5, 0.5);
    for (let r = 1; r <= nu; r++) {
      const fr = r / nu;
      for (let s = 0; s < nv; s++) {
        const a = (2 * Math.PI * s) / nv;
        const u = uRad * fr * Math.cos(a);
        const z = zc + zr * fr * Math.sin(a);
        const [px, py] = shellProfileY(shellId, z, u);
        pos.push(px, py + 0.22 + 0.16 * (1 - fr * fr), z);
        uvs.push(0.5 + 0.5 * fr * Math.cos(a), 0.5 + 0.5 * fr * Math.sin(a));
      }
    }
    for (let s = 0; s < nv; s++) idx.push(0, 1 + s, 1 + ((s + 1) % nv));
    for (let r = 1; r < nu; r++) {
      const base0 = 1 + (r - 1) * nv, base1 = 1 + r * nv;
      for (let s = 0; s < nv; s++) {
        const sn = (s + 1) % nv;
        idx.push(base0 + s, base1 + s, base1 + sn, base0 + s, base1 + sn, base0 + sn);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new T.Mesh(g, turfMat);
    m.receiveShadow = true;
    canopy.add(m);
  }
  addRoofGardenPatch("A", 20.0, 52.0, 0.64, far ? 2 : 4, far ? 12 : 24);
  addRoofGardenPatch("C", 30.0, 56.0, 0.68, far ? 2 : 4, far ? 12 : 24);

  // =========================================================================
  // 6. GRAND ATRIUM INTERIOR SHELL, CONCOURSE SLABS & NORTH PODIUM ENCLOSURE
  // =========================================================================
  {
    // Main polished cream terrazzo concourse floor beneath glass hall
    addPolySlab(atrium, [[-12,65],[58,62],[72,54],[72,-66],[46,-88],[6,-88],[14,-20],[-12,65]], -0.4, 0.06, terrazzoMat, false);
    // Curved upper interior ceiling acoustic soffit lining beneath Shells A, B, C (glows bright in night view!)
    const soffitMeshes = [];
    for (const [sid, ctrl] of [["A", SHELL_A_PTS], ["B", SHELL_B_PTS], ["C", SHELL_C_PTS]]) {
      const nS = far ? 10 : 20, zHi = ctrl[0][0] - 8, zLo = -72;
      const rows = [];
      for (let i = 0; i <= nS; i++) {
        const z = zHi + (zLo - zHi) * (i / nS);
        rows.push([-0.82, 0, 0.82].map(u => {
          const [x, y] = shellProfileY(sid, z, u);
          return [x, Math.max(4.0, y - 1.45), z];
        }));
      }
      const m = new T.Mesh(buildGridStrip(rows, 4, 12), soffitMat);
      atrium.add(m);
      soffitMeshes.push(m);
    }

    // Mezzanine concourse gallery slabs tucked STRICTLY INSIDE the curving exterior glass envelope!
    addPolySlab(atrium, [[6,48],[16,48],[22,6],[18,-56],[12,-56],[18,4]], 5.5, 6.2, terrazzoMat, true);
    addPolySlab(atrium, [[54,44],[64,44],[64,-54],[54,-54]], 5.5, 6.2, terrazzoMat, true);
    addPolySlab(atrium, [[14,-48],[56,-48],[56,-72],[14,-72]], 5.5, 6.2, terrazzoMat, true);

    // North enclosed architectural facade & rear station deck closing z = -72..-90 cleanly (ZERO protrusion!)
    addPolySlab(atrium, [[10,-70],[50,-70],[45,-90],[14,-90]], 0.0, 9.2, darkSlateMat, true);
    addPolySlab(atrium, [[10,-70],[50,-70],[45,-90],[14,-90]], 9.2, 9.8, alumMat, true);
    const northGlass = new T.Mesh(new T.BoxGeometry(28.0, 4.4, 0.4), clereGlassMat);
    northGlass.position.set(29.5, 5.8, -90.1);
    atrium.add(northGlass);
    // Acoustic interior backdrop wall strictly inside the east/west curved glass walls (x = 16..52)
    const backWall = new T.Mesh(new T.BoxGeometry(36.0, 11.5, 1.0), stoneMat);
    backWall.position.set(34.0, 5.75, -66.5);
    atrium.add(backWall);

    // Distant simplified V-columns so even map view hints at iconic leaning white steel piers behind glass
    if (far) {
      const colGeo = new T.CylinderGeometry(0.65, 0.85, 20.5, 6);
      for (const [cx, cz, rz] of [[15, 42, 0.24], [25, 42, -0.22], [38, 40, 0.22], [46, 40, -0.20], [22, 16, 0.20], [42, 16, -0.20]]) {
        const c = new T.Mesh(colGeo, steelMat);
        c.position.set(cx, 10.0, cz);
        c.rotation.z = rz;
        atrium.add(c);
      }
    }
    root.userData._soffitMat = soffitMat;
  }

  // =========================================================================
  // 7. WEST ENTRANCE PAVILION (EXITS D, E, F, M — ref_17_west_2021.jpg!)
  //    Angled pale sea-green glass pavilion, sleek cantilevered aluminum roof,
  //    broad curved granite steps & West Footbridge stub toward Elements!
  // =========================================================================
  {
    // Main angled wedge pavilion body (x = -117..-74, z = -10..+29)
    addPolySlab(westWing, [[-116,28],[-82,28],[-72,4],[-76,-11],[-114,-8]], 0.0, 7.4, westGlassMat, true);
    // Outward-canted projecting silver aluminum flat-wedge roof slab (ref_17_west_2021.jpg!)
    addPolySlab(westWing, [[-119,30.5],[-80,30.2],[-69,4.5],[-74,-12.5],[-116,-9.5]], 7.4, 8.6, alumMat, true);
    // Lower projecting glass entrance lobby canopy along south face of West Pavilion
    addPolySlab(westWing, [[-90,26],[-72,22],[-68,8],[-84,12]], 0.0, 4.8, westGlassMat, true);
    addPolySlab(westWing, [[-91,27],[-71,22.8],[-67,7.5],[-85,11.5]], 4.8, 5.4, alumMat, true);

    // Broad grey-granite curved ceremonial staircase rising right beside West Pavilion (ref_17_west_2021.jpg!)
    const nSt = far ? 4 : 12;
    for (let s = 0; s < nSt; s++) {
      const f = s / nSt;
      const step = new T.Mesh(new T.BoxGeometry(10.5 - 1.2 * f, 0.45, 1.55), plazaMat);
      step.position.set(-78.5 + 3.5 * f, 0.22 + 4.2 * f, 30.5 - 16.0 * f);
      step.rotation.y = 0.28;
      step.receiveShadow = true;
      westWing.add(step);
    }

    // West elevated glazed footbridge stub connecting Exit M toward Elements / Kowloon Station (x=-116..-128)
    const wbDeck = new T.Mesh(new T.BoxGeometry(14.0, 0.65, 5.8), alumMat);
    wbDeck.position.set(-122.0, 6.4, 14.0);
    const wbRoof = new T.Mesh(new T.BoxGeometry(14.0, 0.45, 6.2), alumMat);
    wbRoof.position.set(-122.0, 9.8, 14.0);
    const wbGlassN = new T.Mesh(new T.BoxGeometry(13.8, 3.0, 0.2), southGlassMat);
    wbGlassN.position.set(-122.0, 8.1, 11.2);
    const wbGlassS = new T.Mesh(new T.BoxGeometry(13.8, 3.0, 0.2), southGlassMat);
    wbGlassS.position.set(-122.0, 8.1, 16.8);
    const wbPier = new T.Mesh(new T.CylinderGeometry(0.6, 0.72, 6.4, far ? 6 : 12), stoneMat);
    wbPier.position.set(-127.0, 3.2, 14.0);
    westWing.add(wbDeck, wbRoof, wbGlassN, wbGlassS, wbPier);
  }

  // =========================================================================
  // 8. GREEN PLAZA (西九龍站綠化空間) & SOUTH ENTRANCE FORECOURT
  //    Stays strictly north of Austin Rd West (z <= 91) and well clear of ICC & Xiqu!
  // =========================================================================
  {
    // Main continuous granite ground deck wrapping station & Green Plaza
    addPolySlab(plaza, [
      [-120, 32], [-118, 66], [-62, 86], [28, 90], [82, 86],
      [83, -64], [52, -94], [6, -94], [-22, -46], [-78, -14], [-118, -10],
    ], -0.45, 0.0, plazaMat, false);

    // Smooth closed Catmull-Rom curve upsampler so Green Plaza terraces curve smoothly like ref_12 & landsd_z19!
    function smoothClosed(ctrl, segs = 36) {
      const n = ctrl.length, out = [];
      for (let i = 0; i < segs; i++) {
        const u = (i / segs) * n, idx = Math.floor(u), f = u - idx, f2 = f * f, f3 = f2 * f;
        const p0 = ctrl[(idx - 1 + n) % n], p1 = ctrl[idx % n], p2 = ctrl[(idx + 1) % n], p3 = ctrl[(idx + 2) % n];
        out.push([
          0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * f + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * f2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * f3),
          0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * f + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * f2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * f3),
        ]);
      }
      return out;
    }

    // Sweeping Teardrop Terraced Green Plaza Park (smooth curved limestone walls — ref_12 & landsd_z19!)
    const tSegs = far ? 14 : 38;
    const tier1Pts = smoothClosed([
      [-64, 52], [-44, 62], [-22, 48], [-4, 24], [8, -4],
      [6, -26], [-10, -34], [-34, -22], [-54, 4], [-68, 30],
    ], tSegs);
    addPolySlab(plaza, tier1Pts, 0.0, 1.35, stoneMat, true);
    const tier1Lawn = tier1Pts.map(([x, z]) => [x * 0.94 - 1.8, z * 0.94 + 0.8]);
    addPolySlab(landscaping, tier1Lawn, 1.35, 1.52, turfMat, false);

    const tier2Pts = smoothClosed([
      [-48, 38], [-32, 44], [-14, 28], [-2, 6], [2, -16],
      [-10, -24], [-28, -12], [-46, 12],
    ], tSegs);
    addPolySlab(plaza, tier2Pts, 1.35, 3.10, stoneMat, true);
    const tier2Lawn = tier2Pts.map(([x, z]) => [x * 0.90 - 2.2, z * 0.90 + 0.8]);
    addPolySlab(landscaping, tier2Lawn, 3.10, 3.30, turfMat, false);

    const tier3Pts = smoothClosed([
      [-20, 12], [-4, 14], [7, -4], [5, -24], [-8, -28], [-20, -14],
    ], far ? 10 : 28);
    addPolySlab(plaza, tier3Pts, 3.10, 5.40, stoneMat, true);
    addPolySlab(landscaping, tier3Pts.map(([x, z]) => [x * 0.86 - 0.8, z * 0.86 - 0.8]), 5.40, 5.62, turfMat, false);

    // South Forecourt stepped limestone planter islands (left of Exit H & west forecourt — ref_01, ref_16!)
    addPolySlab(plaza, [[-34, 72], [-8, 74], [-6, 82], [-32, 81]], 0.0, 0.85, stoneMat, true);
    addPolySlab(landscaping, [[-33, 73], [-9, 75], [-7.5, 81], [-31, 80]], 0.85, 1.02, turfMat, false);

    addPolySlab(plaza, [[68, 70], [80, 68], [81, 82], [69, 82]], 0.0, 0.72, stoneMat, true);
    addPolySlab(landscaping, [[69, 71], [79, 69], [80, 81], [70, 81]], 0.72, 0.88, turfMat, false);
  }

  // =========================================================================
  // 9. CLOSE-UP & VIEWER DETAILS (Blender sculpted meshes, signage, interior, trees, night lights)
  // =========================================================================
  let closeCtrl = null;
  if (!far && typeof window.buildWestKowloonCloseDetails === "function") {
    closeCtrl = window.buildWestKowloonCloseDetails({
      T, root, hk, atlas,
      groups: { canopy, curtain, atrium, eastFlank, westWing, plaza, landscaping, nightGroup },
      mats: { alumMat, soffitMat, southGlassMat, clereGlassMat, skyGlassMat, westGlassMat, eastFrostMat, darkSlateMat, steelMat, plazaMat, stoneMat, turfMat, terrazzoMat },
      math: { clamp, smoothstep, catmullRom, interpByZ, shellProfileY, southCurtainZ, southCurtainTopY, RIBBONS_WEST, SHELL_A_PTS, SHELL_B_PTS, SHELL_C_PTS, SHELL_E1_PTS, SHELL_E2_PTS },
      dayGlassMats,
    });
  }

  // =========================================================================
  // 10. VIEWER CAMERAS & NIGHT MODE SWITCHER (detailViews.night.lightScale = [r,g,b]!)
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [12, 12, 16],
      theta: 0.42,
      phi: 1.08,
      span: 148,
      frameWidth: 230,
      mobile: { span: 195, frameWidth: 245, phi: 1.04 },
      note: "全景鳥瞰 · 雙翼摺疊懸挑屋頂、天空走廊與西九龍站綠化空間",
    },
    south: {
      target: [22, 13, 56],
      theta: 0.16,
      phi: 1.36,
      distance: 118,
      fieldOfView: 42,
      mobile: { distance: 146, fieldOfView: 46 },
      note: "南面幕牆與摺翼 · 4,000 塊曲面玻璃、雙 V 形摺疊懸挑屋頂與室內鋼柱",
    },
    southwest: {
      target: [10, 12, 30],
      theta: -0.68,
      phi: 1.34,
      distance: 122,
      fieldOfView: 44,
      mobile: { distance: 146, fieldOfView: 48 },
      note: "西南疊翼與綠化廣場 · 四層疊落銀色鋁板屋頂、高窗帶與弧形綠化坡道",
    },
    skycorridor: {
      target: [38, 25, 22],
      theta: -0.52,
      phi: 1.12,
      distance: 78,
      fieldOfView: 44,
      mobile: { distance: 96, fieldOfView: 48 },
      note: "天空走廊與觀景台 · 屋頂木質觀景平台、雙橢圓草坪花園與升降機塔",
    },
    southeast: {
      target: [56, 12, 24],
      theta: 1.08,
      phi: 1.36,
      distance: 112,
      fieldOfView: 44,
      mobile: { distance: 134, fieldOfView: 48 },
      note: "東南拱翼與匯民道 · 雙層透光磨砂玻璃拱帶、斜坡綠化屋頂、J 出口與國旗區旗",
    },
    entrance: {
      target: [56, 7.5, 63],
      theta: 0.18,
      phi: 1.44,
      distance: 42,
      fieldOfView: 42,
      mobile: { distance: 52, fieldOfView: 46 },
      note: "南入口前庭與標誌 · H 出口摺面雨棚、港鐵標誌、香港西九龍站名牌與護欄",
    },
    atrium: {
      target: [34, 9.5, -2],
      theta: 0.06,
      phi: 1.49,
      distance: 52,
      fieldOfView: 58,
      mobile: { distance: 56, fieldOfView: 62 },
      note: "中庭 V 形鋼柱 · 巨型分叉傾斜白鋼柱、波紋天花肋與不鏽鋼燈柱",
    },
    westplaza: {
      target: [-76, 6, 22],
      theta: -0.35,
      phi: 1.32,
      distance: 96,
      fieldOfView: 44,
      mobile: { distance: 118, fieldOfView: 48 },
      note: "西面入口與公園 · D/M 出口玻璃館、梯級與環形綠化草坪步道",
    },
    night: {
      target: [32, 13, 46],
      theta: 0.54,
      phi: 1.36,
      distance: 116,
      fieldOfView: 44,
      mobile: { distance: 142, fieldOfView: 48 },
      exposure: 0.94,
      lightScale: [0.22, 0.26, 0.36],
      note: "夜間燈光 · 東翼透光白玻璃拱帶、中庭白鋼拱透光與前庭燈柱夜景",
    },
  };

  root.userData.setPreviewView = function(viewId) {
    const isNight = viewId === "night";
    nightGroup.visible = isNight;
    // Lower daytime sky reflection on glass in night view so glass doesn't glow artificially bright blue
    if (hk.strength) hk.strength.value = isNight ? 0.12 : 1.0;
    southGlassMat.opacity = far ? 0.84 : (isNight ? 0.34 : 0.48);
    // Toggle iconic luminous backlit white frosted glass ribbons on east flank (ref_10_se_night.jpg!)
    // Use emissiveMap so crisp dark mullions stay pitch-dark against the glowing white panels!
    eastFrostMat.map = isNight ? eastFrostNightTex : eastFrostDayTex;
    eastFrostMat.emissiveMap = isNight ? eastFrostNightTex : null;
    eastFrostMat.emissive.setHex(isNight ? 0xe4f1fc : 0x000000);
    eastFrostMat.emissiveIntensity = isNight ? 1.15 : 0.0;
    eastFrostMat.needsUpdate = true;
    // Illuminate interior white corrugated acoustic vault soffit through south curtain wall (ref_09_south_night.jpg!)
    soffitMat.emissive.setHex(isNight ? 0xe0eff8 : 0x000000);
    soffitMat.emissiveIntensity = isNight ? 1.15 : 0.0;
    // Illuminate curved western clerestory ribbons at night (ref_11_sw_night.jpg!)
    clereGlassMat.emissive.setHex(isNight ? 0xd2e4ef : 0x000000);
    clereGlassMat.emissiveIntensity = isNight ? 0.72 : 0.0;
    if (closeCtrl && closeCtrl.setNight) closeCtrl.setNight(isNight);
  };

  hk.finish();
  return root;
};
