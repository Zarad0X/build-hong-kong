// CUHK Central Campus (University Mall, Library, Gate of Wisdom, Science Centre)
// & New Asia College Pavilion of Harmony (天人合一池), 1:1 OSM + LandsD Z20 coordinate frame.
// Origin: [114.20535, 22.42015], heading 0 (+X East, +Y Up, +Z South, -Z North).
window.buildCUHK = function (detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "cuhk_campus";
  const far = detail === "map";
  const atlas = detail === "mapExterior";
  const hk = window.makeHKFinishes(root, detail);
  const rand = hk.rng(19631017);

  // Offset from [114.20720, 22.42030] survey frame to [114.20535, 22.42015] origin
  // east = (114.20720 - 114.20535) * 111320 * cos(22.42015°) = +190.37 m, south = -(22.42030 - 22.42015) * 110574 = -16.59 m
  const OX = 190.37, OZ = -16.59;
  const fx = x => x + OX;
  const fz = z => z + OZ;

  // Top-level semantic groups (scenery listed in landmark.json)
  const gTerrain = new T.Group(); gTerrain.name = "cuhk_terrain_and_paving";
  const gMall = new T.Group(); gMall.name = "cuhk_university_mall_buildings";
  const gForum = new T.Group(); gForum.name = "cuhk_forum_and_gate";
  const gHarmony = new T.Group(); gHarmony.name = "cuhk_pavilion_of_harmony";
  const gRidge = new T.Group(); gRidge.name = "cuhk_new_asia_ridge";
  const gTrees = new T.Group(); gTrees.name = "cuhk_trees_and_planting";
  const gNight = new T.Group(); gNight.name = "cuhk_night_lights";
  gNight.visible = false;
  root.add(gTerrain, gMall, gForum, gHarmony, gRidge, gTrees, gNight);

  // -------------------------------------------------------------------------
  // Shared Palette & Materials (calibrated from real CUHK photographs)
  // -------------------------------------------------------------------------
  const matConcLight = new T.MeshStandardMaterial({ color: "#dcd9d0", roughness: 0.84, metalness: 0.04 });
  const matConcMid = new T.MeshStandardMaterial({ color: "#c3c0b6", roughness: 0.86, metalness: 0.04 });
  const matConcDark = new T.MeshStandardMaterial({ color: "#767977", roughness: 0.88, metalness: 0.05 });
  const matConcShadow = new T.MeshStandardMaterial({ color: "#525658", roughness: 0.90, metalness: 0.04 });
  const matRoofSlab = new T.MeshStandardMaterial({ color: "#b6b4ac", roughness: 0.90, metalness: 0.02 });
  const matMansard = new T.MeshStandardMaterial({ color: "#686e74", roughness: 0.78, metalness: 0.08 });
  const matCreamWall = new T.MeshStandardMaterial({ color: "#e6dfd2", roughness: 0.84, metalness: 0.02 });
  const matWarmAccent = new T.MeshStandardMaterial({ color: "#d4a87a", roughness: 0.82, metalness: 0.02 });
  const matCourtyardBrick = new T.MeshStandardMaterial({ color: "#9d7b6b", roughness: 0.88, metalness: 0.02 });
  const matGranite = new T.MeshStandardMaterial({ color: "#d2d0c8", roughness: 0.78, metalness: 0.04 });
  const matSlate = new T.MeshStandardMaterial({ color: "#3d4248", roughness: 0.62, metalness: 0.08 });
  const matSlateDark = new T.MeshStandardMaterial({ color: "#272d33", roughness: 0.56, metalness: 0.10 });
  const matBronze = new T.MeshStandardMaterial({ color: "#584b3e", roughness: 0.48, metalness: 0.36 });
  const matSteel = new T.MeshStandardMaterial({ color: "#6c757c", roughness: 0.40, metalness: 0.55 });
  const matGlass = new T.MeshStandardMaterial({ color: "#283f4d", roughness: 0.14, metalness: 0.25 });
  const matDarkGlass = new T.MeshStandardMaterial({ color: "#1d303c", roughness: 0.16, metalness: 0.22 });
  const matCanopyGlass = new T.MeshStandardMaterial({ color: "#7ba3a6", roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.58 });
  const matFoliageLush = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 0.88, metalness: 0.0, vertexColors: true });
  const matFoliageFar = new T.MeshStandardMaterial({ color: "#3d6634", roughness: 0.90, metalness: 0.0 });
  const matHedge = new T.MeshStandardMaterial({ color: "#2d5228", roughness: 0.92, metalness: 0.0 });
  const matBark = new T.MeshStandardMaterial({ color: "#5a4939", roughness: 0.92, metalness: 0.0 });
  const matRoad = new T.MeshStandardMaterial({ color: "#525559", roughness: 0.92, metalness: 0.0 });
  const matGrass = new T.MeshStandardMaterial({ color: "#50733d", roughness: 0.94, metalness: 0.0 });
  const matSolar = new T.MeshStandardMaterial({ color: "#233349", roughness: 0.34, metalness: 0.45 });
  const matGlowWarm = new T.MeshBasicMaterial({ color: "#ffdfa0", toneMapped: false });
  const matGlowCool = new T.MeshBasicMaterial({ color: "#d8ebff", toneMapped: false });

  hk.masonry(matConcLight, 2.4, 1.2, 0);
  hk.masonry(matConcMid, 2.2, 1.1, 0);
  hk.masonry(matGranite, 1.5, 1.5, 1);
  hk.masonry(matSlate, 0.9, 0.9, 1);
  hk.satin(matBronze, 0.42);
  hk.satin(matSteel, 0.30);
  hk.glass("cuhk_window_glass", matGlass, 0.58, 48, 1.6);
  hk.glass("cuhk_canopy_glass", matCanopyGlass, 0.46, 32, 1.2);

  // Seamless reflective water materials (NO hk.glass atan() wrap seam & NO vertical building stripes on flat ponds!)
  const texCalmWater = hk.canvas(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#244354");
    g.addColorStop(0.5, "#2f5367");
    g.addColorStop(1, "#1e3a4a");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Soft horizontal cloud/ripple variation (zero vertical stripes!)
    for (let i = 0; i < 42; i++) {
      const y = (i / 42) * h;
      c.fillStyle = i % 2 === 0 ? "rgba(182,210,226,0.06)" : "rgba(14,28,38,0.06)";
      c.fillRect(0, y, w, 5);
    }
  });
  texCalmWater.wrapS = texCalmWater.wrapT = T.RepeatWrapping;
  const matPoolWater = new T.MeshStandardMaterial({ map: texCalmWater, color: "#9eb8c7", roughness: 0.08, metalness: 0.25 });
  hk.satin(matPoolWater, 0.24);

  // Dedicated seamless dark-slate tiled mirror water for Pavilion of Harmony infinity pool
  // Uses hk.satin (continuous cosine sheen) instead of hk.glass (avoids atan() vertical seam artifact!)
  const texHarmonyPool = hk.canvas(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#4e7a96");
    g.addColorStop(0.38, "#335a72");
    g.addColorStop(0.76, "#213f52");
    g.addColorStop(1, "#1a303f");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Subtle dark-slate submerged square tile grid matching harmony_zr01.jpg & harmony_zr08.jpg
    c.strokeStyle = "rgba(18, 28, 34, 0.30)";
    c.lineWidth = 2;
    for (let i = 0; i <= 8; i++) {
      c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, h); c.stroke();
      c.beginPath(); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke();
    }
    // Soft horizon-cloud luminous band
    const cg = c.createRadialGradient(256, 150, 16, 256, 150, 230);
    cg.addColorStop(0, "rgba(202, 224, 238, 0.42)");
    cg.addColorStop(0.55, "rgba(146, 182, 204, 0.16)");
    cg.addColorStop(1, "rgba(40, 70, 90, 0)");
    c.fillStyle = cg;
    c.fillRect(0, 0, w, h);
  });
  texHarmonyPool.wrapS = texHarmonyPool.wrapT = T.RepeatWrapping;
  texHarmonyPool.repeat.set(0.14, 0.14);
  const matHarmonyWater = new T.MeshStandardMaterial({
    map: texHarmonyPool,
    color: "#c6dce8",
    roughness: 0.06,
    metalness: 0.28,
  });
  hk.satin(matHarmonyWater, 0.32);

  // -------------------------------------------------------------------------
  // Procedural Textures (Mall 回字紋 paving, Library V-chevron apron, CUHK Crest)
  // -------------------------------------------------------------------------
  const texMallPaving = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#6c7072";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#535759";
    c.lineWidth = 2;
    for (let i = 0; i <= 8; i++) {
      c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, h); c.stroke();
      c.beginPath(); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke();
    }
    const drawMeander = (x, y, rw, rh, horiz) => {
      c.fillStyle = "#d7d8d2";
      c.fillRect(x, y, rw, rh);
      c.strokeStyle = "#64686b";
      c.lineWidth = 3;
      const step = 28;
      if (horiz) {
        for (let px = x + 4; px < x + rw - 16; px += step) {
          c.strokeRect(px, y + 4, step - 8, rh - 8);
          c.strokeRect(px + 5, y + 9, step - 18, rh - 18);
        }
      } else {
        for (let py = y + 4; py < y + rh - 16; py += step) {
          c.strokeRect(x + 4, py, rw - 8, step - 8);
          c.strokeRect(x + 9, py + 5, rw - 18, step - 18);
        }
      }
    };
    drawMeander(0, 34, w, 46, true);
    drawMeander(0, h - 80, w, 46, true);
    drawMeander(0, 80, 26, h - 160, false);
  });
  texMallPaving.wrapS = texMallPaving.wrapT = T.RepeatWrapping;
  texMallPaving.repeat.set(11, 1);
  const matMallPaving = new T.MeshStandardMaterial({ map: texMallPaving, roughness: 0.88, metalness: 0.02 });

  const texChevron = hk.canvas(512, 128, (c, w, h) => {
    c.fillStyle = "#d8d5cc";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#a3a097";
    c.lineWidth = 3;
    c.save();
    c.beginPath(); c.rect(0, 0, w / 2, h); c.clip();
    for (let x = -h; x < w / 2 + h; x += 14) {
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x - h * 0.85, h); c.stroke();
    }
    c.restore();
    c.save();
    c.beginPath(); c.rect(w / 2, 0, w / 2, h); c.clip();
    for (let x = w / 2 - h; x < w + h; x += 14) {
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x + h * 0.85, h); c.stroke();
    }
    c.restore();
    c.strokeStyle = "#918f87"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.stroke();
  });
  const matChevron = new T.MeshStandardMaterial({ map: texChevron, roughness: 0.84, metalness: 0.04 });

  const texCrest = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#d2cfc6";
    c.fillRect(0, 0, w, h);
    c.save();
    c.beginPath();
    c.moveTo(118, 46); c.lineTo(394, 46); c.lineTo(394, 224);
    c.quadraticCurveTo(394, 358, 256, 396);
    c.quadraticCurveTo(118, 358, 118, 224);
    c.closePath();
    c.clip();
    c.fillStyle = "#dfb238"; c.fillRect(118, 46, 138, 355);
    c.fillStyle = "#5c2a86"; c.fillRect(256, 46, 138, 355);
    const drawPhoenix = (color, side) => {
      c.save();
      c.beginPath(); c.rect(side < 0 ? 118 : 256, 46, 138, 355); c.clip();
      c.fillStyle = color; c.strokeStyle = color; c.lineWidth = 10; c.lineCap = "round";
      c.beginPath(); c.ellipse(256, 232, 42, 66, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(256, 178); c.quadraticCurveTo(234, 132, 246, 98); c.stroke();
      c.beginPath(); c.arc(240, 100, 22, 0, Math.PI * 2); c.fill();
      for (let i = 0; i < 5; i++) {
        c.beginPath();
        c.moveTo(256, 185 + i * 22);
        c.quadraticCurveTo(334, 126 + i * 24, 372, 86 + i * 36);
        c.stroke();
        c.beginPath();
        c.moveTo(256, 185 + i * 22);
        c.quadraticCurveTo(178, 126 + i * 24, 140, 86 + i * 36);
        c.stroke();
      }
      for (let t = -1; t <= 1; t++) {
        c.beginPath();
        c.moveTo(256, 286);
        c.quadraticCurveTo(256 + t * 44, 338, 256 + t * 28, 372);
        c.stroke();
      }
      c.restore();
    };
    drawPhoenix("#5c2a86", -1);
    drawPhoenix("#dfb238", 1);
    c.restore();
    c.strokeStyle = "#48335c"; c.lineWidth = 7;
    c.beginPath();
    c.moveTo(118, 46); c.lineTo(394, 46); c.lineTo(394, 224);
    c.quadraticCurveTo(394, 358, 256, 396);
    c.quadraticCurveTo(118, 358, 118, 224);
    c.closePath(); c.stroke();
    c.fillStyle = "#e3be55"; c.strokeStyle = "#4a335c"; c.lineWidth = 5;
    c.beginPath();
    c.moveTo(46, 422); c.quadraticCurveTo(256, 368, 466, 422);
    c.lineTo(448, 476); c.quadraticCurveTo(256, 422, 64, 476);
    c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "#48216c";
    c.font = "bold 40px serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("博  文  約  禮", 256, 434);
  });
  const matCrest = new T.MeshStandardMaterial({ map: texCrest, roughness: 0.62, metalness: 0.08 });

  // -------------------------------------------------------------------------
  // Geometry Helpers & Multi-Lobe Organic Subtropical Tree Crown Builder
  // -------------------------------------------------------------------------
  const boxCache = new Map();
  function boxGeo(w, h, d) {
    const k = `${w.toFixed(2)},${h.toFixed(2)},${d.toFixed(2)}`;
    if (!boxCache.has(k)) boxCache.set(k, new T.BoxGeometry(w, h, d));
    return boxCache.get(k);
  }
  function addBox(parent, w, h, d, x, y, z, mat, ry = 0) {
    const m = new T.Mesh(boxGeo(w, h, d), mat);
    m.position.set(x, y, z);
    if (ry) m.rotation.y = ry;
    parent.add(m);
    return m;
  }
  function polyExtrude(pts, height, holes = []) {
    const shape = new T.Shape();
    pts.forEach(([x, z], i) => {
      if (i === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();
    for (const hPts of holes) {
      const hole = new T.Path();
      hPts.forEach(([x, z], i) => {
        if (i === 0) hole.moveTo(x, -z);
        else hole.lineTo(x, -z);
      });
      hole.closePath();
      shape.holes.push(hole);
    }
    const geo = new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }
  function addPoly(parent, pts, baseY, height, mat, holes = []) {
    const m = new T.Mesh(polyExtrude(pts, height, holes), mat);
    m.position.y = baseY;
    parent.add(m);
    return m;
  }

  function makeLushCrownGeo(seed, detailLevel = 1) {
    const r = hk.rng(seed);
    const lobes = [
      [0.0, 0.16, 0.0, 0.82, 0.58, 0.82],
      [0.48, -0.02, 0.22, 0.60, 0.44, 0.58],
      [-0.46, 0.02, 0.26, 0.62, 0.46, 0.58],
      [0.14, 0.00, -0.48, 0.60, 0.44, 0.60],
      [-0.24, -0.06, -0.40, 0.54, 0.40, 0.54],
      [0.05, 0.36, -0.06, 0.56, 0.42, 0.54],
    ];
    const positions = [], normals = [], colors = [];
    const base = new T.IcosahedronGeometry(1.0, detailLevel);
    const nonIdx = base.index ? base.toNonIndexed() : base;
    const bp = nonIdx.attributes.position;
    const cSun = new T.Color("#5b8b42");
    const cMid = new T.Color("#3b662f");
    const cShade = new T.Color("#22401e");
    const tmp = new T.Color();
    const v = new T.Vector3();

    for (const [lx, ly, lz, sx, sy, sz] of lobes) {
      const rotY = r() * Math.PI * 2;
      const cs = Math.cos(rotY), sn = Math.sin(rotY);
      for (let i = 0; i < bp.count; i++) {
        let px = bp.getX(i), py = bp.getY(i), pz = bp.getZ(i);
        const bump = 1.0 + 0.12 * Math.sin(px * 4.3 + py * 3.1) * Math.cos(pz * 4.7);
        const rx = (px * cs - pz * sn) * sx * bump + lx;
        const ry = py * sy * bump + ly;
        const rz = (px * sn + pz * cs) * sz * bump + lz;
        positions.push(rx, ry, rz);
        v.set(rx - lx, ry - ly, rz - lz).normalize();
        normals.push(v.x, v.y, v.z);
        const t = Math.max(0, Math.min(1, (ry + 0.48) / 1.15));
        tmp.copy(cShade).lerp(cMid, Math.min(1, t * 1.6)).lerp(cSun, Math.max(0, (t - 0.42) * 1.6));
        const jitter = 0.94 + 0.12 * Math.sin(rx * 7.1 + rz * 6.3);
        colors.push(tmp.r * jitter, tmp.g * jitter, tmp.b * jitter);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    return geo;
  }

  function smoothstep(e0, e1, x) {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  }
  function terrainYSurvey(x, z) {
    if (z >= 46) return 0.0;
    const riseNorth = smoothstep(46, -68, z);
    const eastRidge = 0.56 + 0.44 * smoothstep(-15, 110, x);
    // Cradle Humanities Building (x: 44..118, z: -164..-140) and Cheng Ming cleanly on the +22 m ridge!
    const naWestPlateau = smoothstep(26, 48, x) * (1 - smoothstep(130, 165, x)) * smoothstep(-172, -162, z) * (1 - smoothstep(-105, -76, z));
    const harmonyDeck = smoothstep(195, 222, x) * (1 - smoothstep(296, 326, x)) * smoothstep(-152, -145, z) * (1 - smoothstep(-116, -86, z));
    const northCliffMask = x > 140 ? smoothstep(-172, -146.5, z) : smoothstep(-176, -162, z);
    const westSkirt = smoothstep(-292, -242, x);
    const eastSkirt = 1 - smoothstep(314, 344, x);
    let h = 22.0 * riseNorth * eastRidge * northCliffMask * westSkirt * eastSkirt;
    const naPlateau = smoothstep(32, 62, x) * (1 - smoothstep(298, 325, x)) * smoothstep(-168, -146, z) * (1 - smoothstep(-105, -72, z));
    h = Math.max(h, 21.8 * Math.max(naPlateau, naWestPlateau) * northCliffMask * eastSkirt);
    if (harmonyDeck > 0.01) h = h * (1 - harmonyDeck) + 21.85 * harmonyDeck;
    const midBench = smoothstep(-95, -75, x) * (1 - smoothstep(40, 68, x)) * smoothstep(2, 16, z) * (1 - smoothstep(36, 46, z));
    h = h * (1 - midBench * 0.72) + 2.2 * (midBench * 0.72);
    return Math.max(0.0, h);
  }

  function hash2(ix, iz) {
    let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
    n = (n ^ (n >>> 13)) * 1274126177;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }
  function vnoise(x, z) {
    const ix = Math.floor(x), iz = Math.floor(z);
    const tx = x - ix, tz = z - iz;
    const ux = tx * tx * (3 - 2 * tx), uz = tz * tz * (3 - 2 * tz);
    const a = hash2(ix, iz), b = hash2(ix + 1, iz), c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
    return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
  }
  function fbm(x, z) {
    return vnoise(x, z) * 0.55 + vnoise(x * 2.13 + 17.2, z * 2.13 - 9.4) * 0.30 + vnoise(x * 4.41 - 3.7, z * 4.41 + 21.1) * 0.15;
  }

  // -------------------------------------------------------------------------
  // 1. TIGHT ORGANIC CAMPUS TERRAIN (No bare south concrete slab!) & MALL PAVING
  // -------------------------------------------------------------------------
  (function buildTerrain() {
    const nx = far ? 48 : 80, nz = far ? 32 : 54;
    const x0 = -294, x1 = 338, z0 = -176, z1 = 194;
    const dx = (x1 - x0) / nx, dz = (z1 - z0) / nz;

    function diagMinX(sz) {
      return -96 + smoothstep(42, -156, sz) * 128;
    }
    // Tight hull around Central Campus buildings (eliminates bare S/SE grey slab!) + wooded New Asia ridge
    function inCampusMask(sx, sz) {
      // Main Central Campus east-west band (Library, Forum, Mall, ICS, Art Museum, Science Centre, BMS)
      if (sz >= 32 && sz <= 146 && sx >= -292 && sx <= 206) {
        if (sx < -244 && sz > 122) return false;
        return true;
      }
      // Tight southern lobes ONLY around Admin/Cho Yiu, Lo Kwee Seong, Lady Shaw, and Science East!
      if (sz > 146 && sz <= 168 && sx >= -236 && sx <= -166) return true; // Admin Bldg
      if (sz > 146 && sz <= 186 && sx >= -106 && sx <= -68) return true;  // Lo Kwee Seong
      if (sz > 146 && sz <= 193 && sx >= -66 && sx <= 16) return true;    // Lady Shaw
      if (sz > 146 && sz <= 152 && sx >= 146 && sx <= 180) return true;   // Science East
      // Forested hillside & New Asia College corridor rising NE to Pavilion of Harmony
      if (sz >= -174 && sz <= 46 && sx >= diagMinX(sz) - dx * 0.8 && sx <= 334) {
        if (sx > 235 && sz > -24) return false;
        return true;
      }
      return false;
    }

    const verts = [], cols = [], indices = [];
    const vertMap = new Int32Array((nx + 1) * (nz + 1)).fill(-1);
    const cForest = new T.Color("#3a5a32");
    const cSlope = new T.Color("#4f6e3f");
    const cRock = new T.Color("#796e5d");
    const cCampus = new T.Color("#969891");
    const cTmp = new T.Color();

    function getVert(ix, iz) {
      const key = iz * (nx + 1) + ix;
      if (vertMap[key] !== -1) return vertMap[key];
      let sx = x0 + ix * dx;
      const sz = z0 + iz * dz;
      let onEdge = false;
      if (sz < 32 && sx < diagMinX(sz) + dx * 0.45) {
        sx = diagMinX(sz);
        onEdge = true;
      } else {
        for (const [ox, oz] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
          const cx = sx + ox * dx * 0.6, cz = sz + oz * dz * 0.6;
          if (!inCampusMask(cx, cz)) { onEdge = true; break; }
        }
      }
      const sy = onEdge ? 0.0 : terrainYSurvey(sx, sz);
      const idx = verts.length / 3;
      verts.push(fx(sx), sy, fz(sz));
      // Finish outer southern perimeter (south of buildings/plaza) as green campus woodland matching aerial photo!
      const isWoodedSouth = sz > 128 && (sx > 14 || (sx > -74 && sx < -60) || sx < -234);
      if (sz > 44 && !isWoodedSouth) {
        cTmp.copy(cCampus);
        const gn = (fbm(sx * 0.04, sz * 0.04) - 0.5) * 0.05;
        cTmp.offsetHSL(0, 0, gn);
      } else {
        const slope = Math.abs(terrainYSurvey(sx, sz + 4) - terrainYSurvey(sx, sz - 4)) / 8;
        const n = fbm(sx * 0.028, sz * 0.028);
        cTmp.copy(cForest).lerp(cSlope, n);
        if (slope > 0.28) cTmp.lerp(cRock, Math.min(0.68, (slope - 0.28) * 1.45));
      }
      cols.push(cTmp.r, cTmp.g, cTmp.b);
      vertMap[key] = idx;
      return idx;
    }

    for (let iz = 0; iz < nz; iz++) {
      for (let ix = 0; ix < nx; ix++) {
        const cx = x0 + (ix + 0.5) * dx, cz = z0 + (iz + 0.5) * dz;
        if (!inCampusMask(cx, cz)) continue;
        const a = getVert(ix, iz), b = getVert(ix + 1, iz), c = getVert(ix, iz + 1), d = getVert(ix + 1, iz + 1);
        indices.push(a, c, b, b, c, d);
      }
    }
    const tGeo = new T.BufferGeometry();
    tGeo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    tGeo.setAttribute("color", new T.Float32BufferAttribute(cols, 3));
    tGeo.setIndex(indices);
    tGeo.computeVertexNormals();
    gTerrain.add(new T.Mesh(tGeo, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, metalness: 0.0 })));

    // Tight Central Campus paved podium under Mall & flanking buildings (no bare south-east wasteland!)
    addBox(gTerrain, 396, 0.12, 86, fx(-64), 0.06, fz(86), matConcMid);

    // Main ceremonial University Mall promenade with white 回字紋 meander paving (x_s: -165 .. +64, z_s = 88.4)
    const mallStrip = new T.Mesh(new T.PlaneGeometry(228, 22.5).rotateX(-Math.PI / 2), matMallPaving);
    mallStrip.position.set(fx(-50.5), 0.15, fz(88.4));
    gTerrain.add(mallStrip);

    // Lawn verges flanking north and south edges of University Mall
    addBox(gTerrain, 212, 0.14, 5.2, fx(-55), 0.10, fz(74.8), matGrass);
    addBox(gTerrain, 212, 0.14, 5.2, fx(-55), 0.10, fz(102.0), matGrass);

    // Raised University Forum plateau (y = 1.10 m) in front of University Library
    addBox(gTerrain, 58, 1.10, 56, fx(-195), 0.55, fz(92), matGranite);
    // Broad ceremonial granite stair flight stepping down from Forum (y=1.10) to Mall (y=0.14)
    for (let s = 0; s < 6; s++) {
      addBox(gTerrain, 0.55, 0.16 * (6 - s), 25.5, fx(-165.7 + s * 0.52), 0.14 + 0.08 * (6 - s), fz(88.8), matGranite);
    }

    // Formal rectangular planted garden beds south of University Forum — stone curbs cleanly ABOVE FORUM_Y = 1.10 m!
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 6; col++) {
        const bx = -205 + col * 6.8 + (col >= 3 ? 2.6 : 0);
        const bz = 113.5 + row * 10.6;
        // Grounded granite curb rising from 1.10 m to 1.52 m (zero burial or floating!)
        addBox(gTerrain, 4.7, 0.42, 6.9, fx(bx), 1.31, fz(bz), matConcLight);
        // Recessed grass/clipped hedge bed seated inside the granite curb
        if (row === 0) {
          addBox(gTerrain, 4.1, 0.14, 6.3, fx(bx), 1.50, fz(bz), matGrass);
        } else {
          addBox(gTerrain, 4.1, 0.52, 6.3, fx(bx), 1.72, fz(bz), matHedge);
        }
      }
    }

    // Central Avenue roadway along north flank of University Mall (z_s = 44.5)
    addBox(gTerrain, 430, 0.08, 7.6, fx(-28), 0.11, fz(44.5), matRoad);
    // New Asia Concourse paved plaza on the +22 m ridge
    addBox(gTerrain, 118, 0.35, 32, fx(114), 21.85, fz(-128), matGranite);
    addBox(gTerrain, 90, 0.35, 16, fx(198), 21.85, fz(-135), matGranite);
  })();

  // -------------------------------------------------------------------------
  // 2. UNIVERSITY FORUM (烽火台), JU MING'S GATE OF WISDOM (仲門) & 惠園
  // -------------------------------------------------------------------------
  const FORUM_Y = 1.10;
  const GATE_X = fx(-187.24), GATE_Z = fz(89.91);
  (function buildForumAndGate() {
    const tiers = [
      [18.2, 18.2, 0.17],
      [16.8, 16.8, 0.17],
      [15.4, 15.4, 0.17],
      [14.0, 14.0, 0.17],
    ];
    let py = FORUM_Y;
    for (const [tw, td, th] of tiers) {
      addBox(gForum, tw, th, td, GATE_X, py + th / 2, GATE_Z, matGranite);
      py += th;
    }
    const PODIUM_TOP = py;

    if (far) {
      addBox(gForum, 1.4, 2.5, 1.4, GATE_X, PODIUM_TOP + 1.25, GATE_Z - 1.95, matBronze);
      addBox(gForum, 1.4, 2.5, 1.3, GATE_X, PODIUM_TOP + 1.25, GATE_Z + 1.95, matBronze);
      addBox(gForum, 1.4, 1.15, 5.2, GATE_X, PODIUM_TOP + 3.25, GATE_Z - 0.15, matBronze);
    }

    // 惠園 (The Forum) semicircular colonnade pergola + stone fountain + twin calm pools
    const hx = fx(-185.75), hz = fz(60.5);
    addBox(gForum, 39.5, 0.4, 23.0, hx, FORUM_Y - 0.2, hz + 7.5, matGranite);
    addBox(gForum, 10.8, 0.12, 7.8, fx(-198.95), FORUM_Y + 0.04, fz(70.75), matPoolWater);
    addBox(gForum, 11.4, 0.12, 7.6, fx(-172.72), FORUM_Y + 0.04, fz(70.64), matPoolWater);
    addBox(gForum, 37.0, 2.2, 2.2, hx, FORUM_Y + 1.1, fz(65.2), matConcLight);
    const arcR = 8.4, arcCols = far ? 8 : 14;
    for (let i = 0; i <= arcCols; i++) {
      const a = Math.PI + (Math.PI * i) / arcCols;
      addBox(gForum, 0.45, 3.6, 0.45, hx + Math.cos(a) * arcR, FORUM_Y + 2.8, fz(63.4) + Math.sin(a) * arcR, matConcLight);
    }
    const ringGeo = new T.RingGeometry(arcR - 1.45, arcR + 1.35, far ? 16 : 28, 1, 0, Math.PI);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMesh = new T.Mesh(ringGeo, matConcLight);
    ringMesh.position.set(hx, FORUM_Y + 4.7, fz(63.4));
    gForum.add(ringMesh);
    addBox(gForum, 11.2, 0.55, 2.8, hx - 13.8, FORUM_Y + 4.6, fz(64.2), matConcLight);
    addBox(gForum, 11.2, 0.55, 2.8, hx + 13.8, FORUM_Y + 4.6, fz(64.2), matConcLight);
  })();

  // -------------------------------------------------------------------------
  // 3. UNIVERSITY LIBRARY (大學圖書館, W. Szeto 1972) + TIN KA PING + LI DAK SUM
  //    Proportions calibrated 1:1 to compare-library-gate.jpg (CUHK_UniversityLibrary.JPG)!
  // -------------------------------------------------------------------------
  const LIB_X = fx(-233.34), LIB_Z = fz(89.51);
  (function buildLibraryComplex() {
    const lx = LIB_X, lz = LIB_Z, lw = 42.4, ld = 35.6;
    const baseY = FORUM_Y;

    // 3a. G/F-1/F Recessed Podium (height 7.2 m matching library_main.jpg!)
    addBox(gMall, lw - 3.6, 7.2, 11.2, lx - 1.8, baseY + 3.6, lz - 11.6, matConcLight);
    addBox(gMall, lw - 3.6, 7.2, 11.2, lx - 1.8, baseY + 3.6, lz + 11.6, matConcLight);
    addBox(gMall, lw - 7.8, 7.2, 12.2, lx - 3.9, baseY + 3.6, lz, matConcMid);
    addBox(gMall, 0.25, 4.6, 10.6, fx(-217.95), baseY + 2.7, lz, matGlass);
    addBox(gMall, 3.6, 0.42, 11.2, fx(-215.9), baseY + 0.21, lz, matGranite);
    // Paired tall vertical slit windows on G/F-1/F concrete wings (leaving wide clean concrete pier at lz + 5..9.5 for lettering!)
    for (const wz of [-14.8, -12.0, -10.4, 10.4, 12.0, 14.8]) {
      addBox(gMall, 0.35, 6.0, 0.88, fx(-213.85), baseY + 3.65, lz + wz, matGlass);
    }
    // Clipped dark-green cypress hedge flanking the Library entrance base
    addBox(gMall, 1.4, 1.55, 11.6, fx(-212.9), baseY + 0.78, lz - 11.4, matHedge);
    addBox(gMall, 1.4, 1.55, 11.6, fx(-212.9), baseY + 0.78, lz + 11.4, matHedge);

    // 2012 Glazed steel entrance canopy over the front steps (slim overhang, open underneath!)
    addBox(gMall, 7.4, 0.14, 8.6, fx(-210.4), baseY + 4.45, lz, matCanopyGlass);
    addBox(gMall, 7.6, 0.22, 0.22, fx(-210.4), baseY + 4.45, lz - 4.3, matSteel);
    addBox(gMall, 7.6, 0.22, 0.22, fx(-210.4), baseY + 4.45, lz + 4.3, matSteel);
    addBox(gMall, 0.22, 0.22, 8.8, fx(-206.7), baseY + 4.45, lz, matSteel);
    addBox(gMall, 0.20, 4.45, 0.20, fx(-207.2), baseY + 2.23, lz - 4.1, matSteel);
    addBox(gMall, 0.20, 4.45, 0.20, fx(-207.2), baseY + 2.23, lz + 4.1, matSteel);

    // 3b. 2/F Cantilevered Diagonal V-Chevron Fluted Apron (y = 8.3 .. 12.1 m)
    addBox(gMall, lw + 0.8, 3.8, ld + 0.8, lx, baseY + 9.1, lz, matChevron);
    addBox(gMall, lw - 2.0, 0.9, ld - 2.0, lx - 0.4, baseY + 7.1, lz, matConcMid);

    // 3c. 3/F-4/F Cantilevered Upper Main Library Block (y = 12.1 .. 23.0 m, calibrated 1:1 to library_main.jpg!)
    addBox(gMall, lw + 1.4, 10.6, ld + 2.0, lx, baseY + 16.3, lz, matGlass);
    addBox(gMall, lw + 3.0, 0.75, ld + 3.6, lx, baseY + 21.85, lz, matConcLight);
    addBox(gMall, lw + 3.0, 1.0, 0.65, lx, baseY + 22.6, lz - ld / 2 - 1.5, matConcLight);
    addBox(gMall, lw + 3.0, 1.0, 0.65, lx, baseY + 22.6, lz + ld / 2 + 1.5, matConcLight);
    addBox(gMall, 0.65, 1.0, ld + 3.6, lx + lw / 2 + 1.2, baseY + 22.6, lz, matConcLight);
    addBox(gMall, 0.65, 1.0, ld + 3.6, lx - lw / 2 - 1.2, baseY + 22.6, lz, matConcLight);
    if (far) {
      addBox(gMall, lw + 3.2, 11.0, ld + 3.8, lx, baseY + 16.3, lz, matConcLight);
    }
    for (let sx = -14; sx <= 14; sx += 7.0) {
      addBox(gMall, 4.4, 0.22, 24.0, lx + sx, baseY + 22.35, lz, matSolar);
    }

    // 3d. Tin Ka Ping Building (田家炳樓) rising prominently behind University Library (visible above roof in library_main.jpg!)
    const tx = fx(-270.68), tz = fz(89.66);
    addBox(gMall, 32.0, 42.2, 35.8, tx, baseY + 21.1, tz, matConcLight);
    addBox(gMall, 32.4, 4.8, 36.2, tx, baseY + 30.2, tz, matConcDark);
    addBox(gMall, 32.5, 2.2, 30.0, tx, baseY + 33.8, tz, matGlass);
    addBox(gMall, 32.6, 6.8, 30.8, tx, baseY + 38.4, tz, matConcLight);
    for (let vz = -12; vz <= 12; vz += 2.6) {
      addBox(gMall, 0.35, 4.6, 1.0, tx + 16.35, baseY + 38.4, tz + vz, matGlass);
    }
    addBox(gMall, 24.0, 2.4, 22.0, tx, baseY + 42.8, tz, matConcMid);

    // 3e. Li Dak Sum Yip Yio Chin Building (2012 Glass Extension north of Library)
    const ex = fx(-250.3), ez = fz(62.8);
    addBox(gMall, 72.2, 17.5, 17.6, ex, baseY + 8.75, ez, matGlass);
    for (let fl = 0; fl < 5; fl++) {
      addBox(gMall, 72.8, 0.55, 18.2, ex, baseY + 0.3 + fl * 4.1, ez, matConcLight);
    }
    addBox(gMall, 66.0, 0.45, 12.0, ex, baseY + 18.0, ez, matGrass);
  })();

  // -------------------------------------------------------------------------
  // 4. FLANKING UNIVERSITY MALL BUILDINGS
  // -------------------------------------------------------------------------
  (function buildMallFlanks() {
    function addWindowBands(parent, cx, cz, w, d, baseY, floors, floorH, winH = 1.45, matW = matGlass) {
      for (let fl = 0; fl < floors; fl++) {
        addBox(parent, w + 0.28, winH, d + 0.28, cx, baseY + 2.1 + fl * floorH, cz, matW);
      }
    }

    // 4a. Sui Loong Pao Building (兆龍樓)
    const sx = fx(-145.16), sz = fz(62.67);
    addBox(gMall, 22.2, 3.8, 19.4, sx, 1.9, sz, matGlass);
    addBox(gMall, 24.8, 11.4, 21.8, sx, 9.5, sz, matConcLight);
    addBox(gMall, 25.2, 0.7, 22.2, sx, 15.3, sz, matConcMid);
    addBox(gMall, 12.0, 2.2, 10.0, sx, 16.4, sz, matConcMid);
    for (let fl = 0; fl < 3; fl++) {
      addBox(gMall, 22.0, 1.75, 0.45, sx, 5.8 + fl * 3.4, sz + 10.85, matGlass);
    }
    for (let i = -5; i <= 5; i++) {
      addBox(gMall, 0.36, 10.8, 1.15, sx + i * 2.1, 9.6, sz + 11.0, matConcLight);
    }

    // 4b. Pi Ch'iu Building (碧秋樓)
    const px = fx(-78.39), pz = fz(60.79);
    addBox(gMall, 91.0, 3.8, 17.0, px, 1.9, pz, matConcDark);
    addBox(gMall, 93.8, 10.6, 19.8, px, 9.1, pz, matConcLight);
    addWindowBands(gMall, px, pz, 93.8, 19.8, 3.1, 3, 3.3, 1.45);
    addBox(gMall, 94.4, 1.2, 20.4, px, 14.8, pz, matConcLight);
    for (let bx = -42; bx <= 42; bx += 6.0) {
      addBox(gMall, 0.48, 11.0, 20.3, px + bx, 9.2, pz, matConcLight);
    }

    // 4c. University Administration Building & Cho Yiu Hall
    const ax = fx(-196.43);
    addBox(gMall, 48.0, 14.5, 14.0, ax, 7.25, fz(140.5), matConcLight);
    addBox(gMall, 28.0, 13.0, 18.0, fx(-206.0), 6.5, fz(152.0), matConcMid);
    addWindowBands(gMall, ax, fz(140.5), 48.0, 14.0, 0.2, 4, 3.3, 1.5);
    addWindowBands(gMall, fx(-206.0), fz(152.0), 28.0, 18.0, 0.2, 3, 3.3, 1.4);
    addBox(gMall, 16.8, 10.2, 15.6, fx(-229.01), 5.1, fz(137.35), matConcLight);
    addWindowBands(gMall, fx(-229.01), fz(137.35), 16.8, 15.6, 0.4, 2, 3.6, 1.5);
    const dome = new T.Mesh(new T.CylinderGeometry(3.4, 6.2, 3.4, 8), matConcLight);
    dome.position.set(fx(-229.01), 11.9, fz(137.35));
    gMall.add(dome);

    // 4d. Institute of Chinese Studies (中國文化研究所) — hollow square courtyard + calm water pond (no sky stripes!)
    const icsOuter = [[fx(-164.7), fz(106.7)], [fx(-114.4), fz(106.7)], [fx(-114.4), fz(138.8)], [fx(-164.7), fz(138.8)]];
    const icsInner = [[fx(-153.3), fz(114.9)], [fx(-133.1), fz(114.9)], [fx(-133.1), fz(128.5)], [fx(-153.3), fz(128.5)]];
    addPoly(gMall, icsOuter, 0.0, 12.2, matConcLight, [icsInner]);
    addWindowBands(gMall, fx(-139.55), fz(122.75), 50.2, 32.0, 0.8, 3, 3.2, 1.35);
    addBox(gMall, 18.2, 0.14, 11.6, fx(-143.2), 0.14, fz(121.7), matPoolWater);

    // 4e. Art Museum (文物館) — West Wing brutalist block + GLAZED octagonal skylight + East Wing curved glass drum
    addBox(gMall, 21.6, 12.6, 33.4, fx(-103.8), 6.3, fz(120.9), matConcLight);
    addWindowBands(gMall, fx(-103.8), fz(120.9), 21.6, 33.4, 1.4, 3, 3.2, 1.35);
    // Authentic glazed octagonal skylight drum with concrete curb & radial white mullions!
    const artCurb = new T.Mesh(new T.CylinderGeometry(6.2, 6.4, 1.2, 8), matConcLight);
    artCurb.position.set(fx(-103.8), 13.2, fz(117.5));
    gMall.add(artCurb);
    const artSkylight = new T.Mesh(new T.ConeGeometry(5.85, 2.2, 8), matDarkGlass);
    artSkylight.position.set(fx(-103.8), 14.9, fz(117.5));
    gMall.add(artSkylight);
    for (let k = 0; k < 4; k++) {
      addBox(gMall, 11.6, 0.18, 0.22, fx(-103.8), 14.2, fz(117.5), matConcLight, (k * Math.PI) / 4);
    }
    const artCap = new T.Mesh(new T.CylinderGeometry(1.1, 1.5, 0.45, 8), matConcLight);
    artCap.position.set(fx(-103.8), 16.05, fz(117.5));
    gMall.add(artCap);

    addBox(gMall, 18.0, 12.6, 26.0, fx(-84.0), 6.3, fz(124.2), matConcMid);
    const artDrum = new T.Mesh(new T.CylinderGeometry(8.8, 8.8, 12.5, far ? 12 : 24, 1, false, -Math.PI * 0.5, Math.PI), matGlass);
    artDrum.position.set(fx(-84.0), 6.25, fz(113.0));
    gMall.add(artDrum);
    for (let fl = 0; fl < 4; fl++) {
      const ring = new T.Mesh(new T.CylinderGeometry(8.98, 8.98, 0.35, far ? 12 : 24, 1, true, -Math.PI * 0.5, Math.PI), matSteel);
      ring.position.set(fx(-84.0), 2.4 + fl * 3.1, fz(113.0));
      gMall.add(ring);
    }
    addBox(gMall, 25.0, 13.8, 44.0, fx(-87.2), 6.9, fz(159.5), matConcLight);
    addWindowBands(gMall, fx(-87.2), fz(159.5), 25.0, 44.0, 0.8, 3, 3.6, 1.5);

    // 4f. Lady Shaw Building (邵逸夫夫人樓)
    const lsOuter = [[fx(-61.0), fz(125.0)], [fx(8.5), fz(122.0)], [fx(9.5), fz(189.0)], [fx(-58.5), fz(189.0)]];
    const lsInner = [[fx(-46.2), fz(145.4)], [fx(-8.4), fz(145.4)], [fx(-8.4), fz(167.5)], [fx(-46.2), fz(167.5)]];
    addPoly(gMall, lsOuter, 0.0, 18.5, matConcLight, [lsInner]);
    addPoly(gMall, [[fx(-57.5), fz(129.0)], [fx(5.0), fz(126.5)], [fx(6.0), fz(185.0)], [fx(-55.0), fz(185.0)]], 18.55, 0.35, matGrass, [lsInner]);
    for (let fl = 0; fl < 5; fl++) {
      const wy = 2.0 + fl * 3.4;
      addBox(gMall, 64.0, 1.55, 0.45, fx(-24.8), wy, fz(189.1), matGlass);
      addBox(gMall, 64.0, 1.55, 0.45, fx(-26.0), wy, fz(123.3), matGlass);
      addBox(gMall, 0.45, 1.55, 60.0, fx(-59.8), wy, fz(157.0), matGlass);
      addBox(gMall, 0.45, 1.55, 62.0, fx(9.2), wy, fz(155.5), matGlass);
    }
    for (let fxOff = -52; fxOff <= 4; fxOff += 5.6) {
      addBox(gMall, 0.48, 18.4, 0.75, fx(fxOff), 9.2, fz(189.2), matConcLight);
      addBox(gMall, 0.48, 18.4, 0.75, fx(fxOff), 9.2, fz(123.2), matConcLight);
    }
    addBox(gMall, 44.0, 0.45, 2.0, fx(-27.0), 18.95, fz(138.0), matConcLight);
    addBox(gMall, 44.0, 0.45, 2.0, fx(-27.0), 18.95, fz(174.0), matConcLight);
  })();

  // -------------------------------------------------------------------------
  // 5. UNIVERSITY SCIENCE CENTRE (科學館, W. Szeto 1972)
  //    Calibrated 1:1 to compare-science-mall.jpg (CUHK_University_Mall_20221024.jpg)!
  // -------------------------------------------------------------------------
  const SCI_X = fx(81.32), SCI_Z = fz(87.2);
  (function buildScienceCentre() {
    // 5a. Recessed articulated undercroft core (back wall at x_s = 76.2 — NOT a flat blank grey box!)
    addBox(gMall, 10.6, 7.6, 14.8, fx(81.5), 3.8, SCI_Z, matConcShadow);
    // Articulated ground-floor recessed glass entrance doors, steel frames, pilasters & campus noticeboard
    addBox(gMall, 0.3, 4.2, 11.4, fx(76.12), 2.2, SCI_Z, matDarkGlass);
    for (const cz of [-5.8, -2.9, 0, 2.9, 5.8]) {
      addBox(gMall, 0.55, 7.4, 0.52, fx(76.08), 3.7, SCI_Z + cz, matConcMid);
    }
    addBox(gMall, 0.55, 0.45, 13.8, fx(76.08), 4.4, SCI_Z, matConcMid);
    addBox(gMall, 0.25, 1.5, 3.2, fx(75.95), 1.85, SCI_Z, matWarmAccent); // campus notice board frame

    // 5b. Monumental cantilevered concrete emblem podium deck (soffit ribs at y = 7.4 m, deck slab y = 8.2 m!)
    addBox(gMall, 20.4, 0.80, 23.6, fx(73.4), 8.20, SCI_Z, matConcLight);
    for (let i = -3; i <= 3; i++) {
      addBox(gMall, 19.6, 0.95, 0.50, fx(73.2), 7.42, SCI_Z + i * 3.25, matConcMid);
    }

    // 5c. Tall Portal Frame & Deep Shadowed Open Balcony Bays beside the CUHK Crest (top lintel y = 15.6 m!)
    for (const pz of [-11.1, -4.1, 4.1, 11.1]) {
      addBox(gMall, 1.25, 7.4, 1.25, fx(63.85), 12.1, SCI_Z + pz, matConcLight);
    }
    // Deep recessed shadowed gallery back wall inside the flanking bays (4.4 m recessed -> genuine dark open balconies!)
    addBox(gMall, 1.2, 6.2, 20.0, fx(68.8), 11.8, SCI_Z, matConcShadow);
    // Subtle dark timber auditorium doors inside the shadowed gallery recesses (visible in mall_2022.jpg!)
    addBox(gMall, 0.3, 2.4, 2.0, fx(68.1), 10.6, SCI_Z - 7.4, matWarmAccent);
    addBox(gMall, 0.3, 2.4, 2.0, fx(68.1), 10.6, SCI_Z + 7.4, matWarmAccent);
    // Top portal lintel & projecting mid balcony rail
    addBox(gMall, 1.2, 1.25, 23.6, fx(63.85), 15.25, SCI_Z, matConcLight);
    addBox(gMall, 0.85, 1.65, 23.6, fx(64.05), 9.35, SCI_Z, matConcLight);
    // Central concrete crest panel carrying the large purple-and-gold CUHK Coat of Arms (y = 12.6 m)
    addBox(gMall, 1.05, 6.8, 7.8, fx(63.95), 12.45, SCI_Z, matConcLight);
    const crestPlane = new T.Mesh(new T.PlaneGeometry(7.2, 7.2), matCrest);
    crestPlane.position.set(fx(63.38), 12.55, SCI_Z);
    crestPlane.rotation.y = -Math.PI / 2;
    gMall.add(crestPlane);

    // 5d. Two sculptural helical spiral concrete staircases flanking the undercroft rising to y = 7.8 m
    for (const side of [-1, 1]) {
      const sz = SCI_Z + side * 10.6;
      const drum = new T.Mesh(new T.CylinderGeometry(1.6, 1.6, 8.8, far ? 10 : 18), matConcMid);
      drum.position.set(fx(70.6), 4.4, sz);
      gMall.add(drum);
      const steps = far ? 8 : 22;
      for (let k = 0; k < steps; k++) {
        const a = side * (k / steps) * Math.PI * 2.1 + (side > 0 ? 0.4 : -0.4);
        const m = new T.Mesh(boxGeo(1.9, 1.35, 0.78), matConcLight);
        m.position.set(fx(70.6) + Math.cos(a) * 2.3, 0.8 + (k / steps) * 6.9, sz + Math.sin(a) * 2.3);
        m.rotation.y = -a;
        gMall.add(m);
      }
    }

    if (far) {
      const fanFar = new T.Mesh(new T.CylinderGeometry(15.6, 12.6, 6.0, 12), matConcLight);
      fanFar.position.set(SCI_X, 14.4, SCI_Z);
      gMall.add(fanFar);
    }

    // 5e. Twin Laboratory Wings (高錕樓 & 馬臨樓) with vertical concrete mullions & fluted corner stair drums
    const buildScienceWing = (wx, wz, ww, wd) => {
      addBox(gMall, ww, 14.4, wd, wx, 7.2, wz, matConcLight);
      for (let fl = 0; fl < 3; fl++) {
        addBox(gMall, ww + 0.25, 1.4, wd + 0.25, wx, 2.4 + fl * 3.6, wz, matGlass);
      }
      if (!far) {
        const mullCount = 19;
        const mInst = new T.InstancedMesh(boxGeo(0.45, 11.8, wd + 0.55), matConcLight, mullCount);
        const dmy = new T.Object3D();
        for (let i = 0; i < mullCount; i++) {
          dmy.position.set(wx - ww / 2 + 4.0 + i * 6.0, 6.8, wz);
          dmy.updateMatrix();
          mInst.setMatrixAt(i, dmy.matrix);
        }
        mInst.instanceMatrix.needsUpdate = true;
        gMall.add(mInst);
      }
      addBox(gMall, ww + 1.4, 2.8, wd + 1.6, wx, 15.8, wz, matMansard);
      addBox(gMall, ww + 0.4, 0.45, wd + 0.4, wx, 17.35, wz, matRoofSlab);
      const cDrum = new T.Mesh(new T.CylinderGeometry(2.1, 2.1, 14.6, far ? 10 : 20), matConcLight);
      cDrum.position.set(wx - ww / 2 + 1.2, 7.3, wz + (wz < SCI_Z ? wd / 2 - 0.6 : -wd / 2 + 0.6));
      gMall.add(cDrum);
    };
    buildScienceWing(fx(90.34), fz(62.41), 115.2, 20.0);
    buildScienceWing(fx(88.67), fz(112.84), 114.8, 22.8);

    // Choh-Ming Li BMS Building & Science East Block
    addBox(gMall, 72.0, 24.5, 20.8, fx(164.3), 12.25, fz(90.13), matConcLight);
    for (let fl = 0; fl < 6; fl++) {
      addBox(gMall, 72.3, 1.4, 21.1, fx(164.3), 3.0 + fl * 3.4, fz(90.13), matGlass);
    }
    addBox(gMall, 17.0, 15.0, 39.0, fx(163.9), 7.5, fz(125.6), matConcMid);
    for (let fl = 0; fl < 3; fl++) {
      addBox(gMall, 17.3, 1.4, 39.3, fx(163.9), 2.8 + fl * 3.8, fz(125.6), matGlass);
    }
  })();

  // -------------------------------------------------------------------------
  // 6. PAVILION OF HARMONY (合一亭 / 天人合一池, Prof. Freeman Chan 2003)
  //    Semicircular tree-pit INTEGRATED directly into the southern slate walkway (NO detached island!)
  // -------------------------------------------------------------------------
  const HARM_X = fx(280.69), HARM_Z = fz(-143.15), HARM_Y = 22.0, HARM_ROT = -13.5 * Math.PI / 180;
  const gHarmLocal = new T.Group();
  gHarmLocal.name = "cuhk_harmony_terrace_local";
  gHarmLocal.position.set(HARM_X, HARM_Y, HARM_Z);
  gHarmLocal.rotation.y = HARM_ROT;
  gHarmony.add(gHarmLocal);

  (function buildPavilionOfHarmony() {
    // Deep retaining plinth anchoring the cantilevered terrace down into the +22 m cliff ridge
    addBox(gHarmLocal, 21.6, 11.0, 13.0, -0.8, -5.85, 2.2, matConcDark);

    // Sweeping dark-slate upper viewing deck + warm red-brick southern walkway behind the banyan (per harmony_zr01 & zr08!)
    const deckPts = [
      [-10.8, -3.5], [9.2, -3.5], [8.8, 1.8], [5.8, 5.4],
      [0.4, 7.2], [-6.2, 6.2], [-10.8, 4.4],
    ];
    addPoly(gHarmLocal, deckPts, -0.55, 0.55, matSlate);
    // Dry warm red-terracotta rear walkway sweeping seamlessly behind the semicircular banyan tree pit
    addBox(gHarmLocal, 9.2, 0.08, 3.8, 1.4, 0.03, 4.3, matCourtyardBrick);

    // Lower northern cliff-edge slate maintenance / photo ledge (0.62 m below infinity weir!)
    addBox(gHarmLocal, 18.6, 0.45, 1.35, 0.4, -0.84, -4.20, matSlate);
    // Crisp dark-slate infinity overflow weir wall along straight north edge (z = -3.45)
    addBox(gHarmLocal, 16.4, 0.65, 0.34, 0.6, -0.32, -3.45, matSlateDark);

    // Crescent Infinity Reflecting Pool WITH SEMICIRCULAR TREE-PIT INTEGRATED INTO THE SOUTHERN SHORELINE!
    // (Shape Y = -localZ after rotateX(-PI/2); north infinity edge is at shape Y = +3.35, pit center at (1.15, -2.05))
    const pitCX = 1.15, pitCZ = 2.05, pitR = 2.15;
    const poolShape = new T.Shape();
    poolShape.moveTo(-6.8, 3.35);  // NW corner near cantilevered steel-glass pavilion
    poolShape.lineTo(8.4, 3.35);   // NE corner along straight northern infinity weir
    // East crescent curve sweeping cleanly into the east edge of the semicircular tree pit (pitCX + pitR, -pitCZ)
    poolShape.quadraticCurveTo(8.2, -1.6, pitCX + pitR, -pitCZ);
    // Semicircular tree-pit bulge projecting NORTH into the water (angle 0 -> PI in shape coords = +Y = north!)
    poolShape.absarc(pitCX, -pitCZ, pitR, 0, Math.PI, false);
    // West crescent curve sweeping smoothly from west edge of tree pit back to NW pavilion edge
    poolShape.quadraticCurveTo(-5.8, -2.4, -6.8, 3.35);

    const floorGeo = new T.ShapeGeometry(poolShape, far ? 14 : 32);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMesh = new T.Mesh(floorGeo, matSlateDark);
    floorMesh.position.y = -0.08;
    gHarmLocal.add(floorMesh);

    const waterGeo = new T.ShapeGeometry(poolShape, far ? 14 : 32);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMesh = new T.Mesh(waterGeo, matHarmonyWater);
    waterMesh.name = "cuhk_harmony_water_surface";
    waterMesh.position.y = 0.02;
    gHarmLocal.add(waterMesh);

    // Semicircular dark-slate stone coping arc hugging the pool-facing northern side of the tree pit
    // seamlessly joining the dry southern courtyard walkway!
    const copingShape = new T.Shape();
    copingShape.absarc(0, 0, pitR + 0.30, -0.18, Math.PI + 0.18, false);
    copingShape.absarc(0, 0, pitR - 0.04, Math.PI + 0.18, -0.18, true);
    copingShape.closePath();
    const copingGeo = new T.ExtrudeGeometry(copingShape, { depth: 0.44, bevelEnabled: false, curveSegments: far ? 12 : 26 });
    copingGeo.rotateX(-Math.PI / 2);
    const ringCoping = new T.Mesh(copingGeo, matSlate);
    ringCoping.position.set(pitCX, -0.10, pitCZ);
    gHarmLocal.add(ringCoping);

    const matDarkEarth = new T.MeshStandardMaterial({ color: "#362f26", roughness: 0.96, metalness: 0.0 });
    const pitSoil = new T.Mesh(new T.CylinderGeometry(pitR, pitR, 0.22, far ? 10 : 20), matDarkEarth);
    pitSoil.position.set(pitCX, -0.02, pitCZ);
    gHarmLocal.add(pitSoil);

    if (far) {
      const farTrunk = new T.Mesh(new T.CylinderGeometry(0.45, 0.65, 5.2, 7), matBark);
      farTrunk.position.set(pitCX, 2.6, pitCZ);
      gHarmLocal.add(farTrunk);
      const farCrown = new T.Mesh(new T.SphereGeometry(4.4, 8, 6), matFoliageFar);
      farCrown.scale.set(1.2, 0.72, 1.1);
      farCrown.position.set(pitCX - 0.5, 6.2, pitCZ - 0.5);
      gHarmLocal.add(farCrown);
      addBox(gHarmLocal, 2.8, 0.18, 11.2, -7.8, 3.15, 0.4, matCanopyGlass);
    }

    // Continuous dark-slate stone seating bench beneath the open western pavilion shelter
    addBox(gHarmLocal, 0.68, 0.46, 10.6, -8.35, 0.23, 0.4, matSlate);
    // Inscribed dark-slate monument stele oriented cleanly facing the pool/terrace (NO blank black back wall!)
    addBox(gHarmLocal, 2.2, 1.48, 0.42, -7.6, 0.74, 5.8, matSlate, -0.35);
  })();

  // -------------------------------------------------------------------------
  // 7. NEW ASIA COLLEGE RIDGE & CONTEXT BUILDINGS
  //    Sample ALL corners + edges so ZERO corners EVER float above sloping hillside!
  // -------------------------------------------------------------------------
  (function buildNewAsiaAndContext() {
    function minGroundOfBox(cx, cz, w, d) {
      let minY = Infinity;
      for (const sx of [-0.5, 0, 0.5]) {
        for (const sz of [-0.5, 0, 0.5]) {
          minY = Math.min(minY, terrainYSurvey(cx + sx * w, cz + sz * d));
        }
      }
      return minY;
    }

    // 7a. Xuesi Hall (學思樓) — white stepped hostel directly west of Pavilion of Harmony
    // Grounded all the way down to min corner terrain + authentic recessed framed windows!
    const xuesiY = 21.8;
    const xuesiMin = Math.min(terrainYSurvey(221.9, -148.0), terrainYSurvey(271.4, -142.8), terrainYSurvey(271.4, -128.1), terrainYSurvey(222.5, -133.5));
    const xuesiBot = Math.max(0.0, xuesiMin - 2.0);
    const xuesiPts = [[fx(221.9), fz(-148.0)], [fx(271.4), fz(-142.8)], [fx(271.4), fz(-128.1)], [fx(222.5), fz(-133.5)]];
    addPoly(gRidge, xuesiPts, xuesiBot, xuesiY + 14.5 - xuesiBot, matCreamWall);
    addPoly(gRidge, xuesiPts, xuesiY + 14.5, 0.7, matRoofSlab);
    // Recessed dark-glass windows with white mullions, headers & projecting concrete sills on Xuesi east wall!
    for (let fl = 0; fl < 4; fl++) {
      const wy = xuesiY + 2.2 + fl * 3.1;
      for (const zOff of [-139.5, -135.2, -131.5]) {
        addBox(gRidge, 0.16, 1.55, 2.35, fx(271.46), wy, fz(zOff), matDarkGlass);
        addBox(gRidge, 0.28, 0.18, 2.65, fx(271.56), wy - 0.84, fz(zOff), matConcLight); // projecting sill
        addBox(gRidge, 0.24, 0.16, 2.65, fx(271.54), wy + 0.84, fz(zOff), matConcLight); // window header lintel
        addBox(gRidge, 0.22, 1.65, 0.14, fx(271.52), wy, fz(zOff), matConcLight);        // central white mullion
      }
    }

    // 7b. Chih Hsing Hall (知行樓) — courtyard hostel directly southeast of Pavilion of Harmony
    const chihY = 19.6;
    const chihMin = minGroundOfBox(301.2, -111.4, 36.8, 40.3);
    const chihBot = Math.max(0.0, chihMin - 2.0);
    const chihOuter = [[fx(282.8), fz(-131.6)], [fx(319.6), fz(-131.6)], [fx(319.6), fz(-91.3)], [fx(282.8), fz(-91.3)]];
    const chihInner = [[fx(293.0), fz(-120.5)], [fx(309.5), fz(-120.5)], [fx(309.5), fz(-102.5)], [fx(293.0), fz(-102.5)]];
    addPoly(gRidge, chihOuter, chihBot, chihY + 16.5 - chihBot, matCreamWall, [chihInner]);
    addBox(gRidge, 36.9, 2.4, 0.4, fx(301.2), chihY + 2.0, fz(-131.65), matWarmAccent);
    for (let fl = 0; fl < 4; fl++) {
      addBox(gRidge, 37.0, 1.35, 0.45, fx(301.2), chihY + 5.2 + fl * 3.1, fz(-131.65), matGlass);
      addBox(gRidge, 0.45, 1.35, 40.4, fx(282.75), chihY + 5.2 + fl * 3.1, fz(-111.45), matGlass);
    }

    // 7c. Iconic New Asia Water Tower (君子塔)
    const wtY = Math.max(0, terrainYSurvey(148.0, -44.8));
    const wtBot = Math.max(0.0, minGroundOfBox(148.0, -44.8, 5.4, 4.6) - 2.0);
    addBox(gRidge, 5.2, wtY + 23.0 - wtBot, 4.4, fx(148.0), (wtBot + wtY + 23.0) / 2, fz(-44.8), matConcLight);
    addBox(gRidge, 9.2, 6.2, 6.0, fx(148.0), wtY + 24.0, fz(-44.8), matConcLight);
    addBox(gRidge, 9.5, 0.8, 6.3, fx(148.0), wtY + 27.3, fz(-44.8), matConcMid);

    // 7d. New Asia Academic Core & Hillside Buildings — foundation extends to minCornerY - 2 m (ZERO floating corners!)
    const ridgeBlocks = [
      [138.3, -127.8, 31.6, 31.0, 14.5, 3, matConcLight],  // Ch'ien Mu Library (錢穆圖書館)
      [83.0, -109.4, 53.0, 14.0, 13.5, 3, matCreamWall],   // Cheng Ming Building (誠明館)
      [81.6, -152.1, 69.0, 20.5, 14.5, 3, matCreamWall],   // Humanities Building (人文館)
      [207.4, -70.5, 48.0, 40.0, 12.0, 3, matConcMid],     // Staff Student Centre (樂群館)
      [-4.2, 16.8, 52.0, 38.0, 16.0, 3, matConcLight],     // Sir Run Run Shaw Hall (邵逸夫堂)
      [-67.5, 25.2, 28.0, 30.0, 14.5, 3, matConcMid],      // Y.C. Liang Hall (潤昌堂)
      [207.6, 28.0, 32.0, 74.0, 26.0, 6, matConcLight],    // Mong Man Wai Building (蒙民偉樓)
      [123.7, -0.5, 96.0, 18.0, 16.5, 4, matCreamWall],    // Mei Yun Tang terraced dorm (梅雲堂)
    ];
    for (const [bx, bz, bw, bd, bh, floors, mat] of ridgeBlocks) {
      const by = terrainYSurvey(bx, bz);
      const minC = minGroundOfBox(bx, bz, bw, bd);
      // Retaining foundation skirt descends cleanly below the lowest terrain corner (down to 0.0 when near slope drop!)
      const skirtBot = minC < 5.0 ? 0.0 : Math.max(0.0, minC - 2.0);
      const top = by + bh;
      // Upper main building body (above deck `by`)
      addBox(gRidge, bw, bh, bd, fx(bx), by + bh / 2, fz(bz), mat);
      // Grounded concrete retaining substructure bridging down from `by` to `skirtBot`
      if (by - skirtBot > 0.2) {
        addBox(gRidge, bw - 0.3, by - skirtBot, bd - 0.3, fx(bx), (skirtBot + by) / 2, fz(bz), matConcDark);
      }
      addBox(gRidge, bw + 0.5, 0.55, bd + 0.5, fx(bx), top + 0.25, fz(bz), matRoofSlab);
      for (let fl = 0; fl < floors; fl++) {
        const wy = by + 2.4 + fl * ((bh - 2.5) / floors);
        addBox(gRidge, bw + 0.28, 1.3, bd + 0.28, fx(bx), wy, fz(bz), matGlass);
      }
    }
  })();

  // -------------------------------------------------------------------------
  // 8. LUSH INSTANCED CAMPUS TREES
  // -------------------------------------------------------------------------
  const lushCrownGeo = far ? new T.IcosahedronGeometry(1.0, 0) : makeLushCrownGeo(1963, 1);
  (function buildTrees() {
    const treeSpecs = [];
    for (let tx = -158; tx <= 54; tx += 11.5) {
      treeSpecs.push([tx + (rand() - 0.5) * 2.2, 0.1, 74.8 + (rand() - 0.5) * 1.1, 4.4 + rand() * 1.4, 5.2 + rand() * 1.4]);
      treeSpecs.push([tx + (rand() - 0.5) * 2.2, 0.1, 102.2 + (rand() - 0.5) * 1.1, 4.4 + rand() * 1.4, 5.2 + rand() * 1.4]);
    }
    const forestCoords = [
      [263, -150, 4.6, 5.8], [295, -145, 5.0, 6.2], [303, -138, 4.8, 5.8],
      [250, -154, 4.5, 5.6], [312, -146, 5.0, 6.0], [272, -159, 4.4, 4.6],
      [288, -160, 4.4, 4.6], [238, -108, 5.2, 6.2], [262, -110, 5.0, 6.0],
      [-70, 0, 6.4, 6.8], [-45, -12, 6.8, 7.2], [-22, -26, 6.5, 7.0], [6, -34, 7.0, 7.5],
      [34, -22, 6.8, 7.2], [58, -42, 7.2, 7.5], [88, -56, 6.8, 7.2], [118, -62, 6.6, 7.0],
      [158, -66, 7.0, 7.4], [178, -96, 6.4, 6.8], [244, -92, 6.2, 6.6], [254, -44, 6.6, 7.0],
      [12, -68, 6.8, 7.0], [42, -78, 6.5, 6.8], [72, -84, 6.4, 6.8], [104, -82, 6.2, 6.6],
      [130, -86, 6.0, 6.4], [164, -104, 6.0, 6.4], [176, -138, 5.8, 6.2], [208, -154, 5.6, 6.0],
      [228, -158, 5.4, 5.8], [134, -164, 6.0, 6.0], [168, -158, 5.8, 6.0], [258, -162, 5.2, 5.4],
      [314, -156, 5.4, 5.8], [326, -126, 5.6, 6.0], [326, -98, 5.8, 6.0], [282, -62, 6.4, 6.6],
      [256, -18, 6.2, 6.5], [172, -28, 6.6, 7.0], [92, -24, 6.4, 6.8], [46, 20, 6.0, 6.4],
      [-92, 34, 5.2, 5.8], [-38, 34, 5.4, 6.0], [20, 36, 5.2, 5.8], [24, 80, 3.8, 4.8], [24, 96, 3.8, 4.8],
      // South wooded border screening Admin, Art Museum, Lady Shaw & Ma Lin cleanly
      [-168, 140, 5.2, 5.6], [-112, 144, 5.2, 5.6], [-68, 144, 5.4, 5.8], [26, 136, 5.8, 6.2],
      [54, 136, 6.0, 6.4], [84, 136, 5.8, 6.2], [118, 138, 5.8, 6.2], [142, 138, 5.6, 6.0],
      [190, 128, 5.4, 5.8], [-242, 124, 5.0, 5.4],
    ];
    for (const [cx, cz, rad, h] of forestCoords) {
      const ty = Math.max(0.0, terrainYSurvey(cx, cz));
      treeSpecs.push([cx, ty, cz, rad, h]);
    }

    const count = treeSpecs.length;
    const trunkGeo = new T.CylinderGeometry(0.24, 0.40, 1.0, 6);
    const trunkInst = new T.InstancedMesh(trunkGeo, matBark, count);
    const crownMat = far ? matFoliageFar : matFoliageLush;
    const crownInst = new T.InstancedMesh(lushCrownGeo, crownMat, count);
    const dummy = new T.Object3D();

    treeSpecs.forEach(([x, y, z, rad, h], i) => {
      dummy.position.set(fx(x), y + h * 0.40, fz(z));
      dummy.scale.set(1, h * 0.80, 1);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(fx(x), y + h * 0.90, fz(z));
      dummy.scale.set(rad, rad * 0.82, rad);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.updateMatrix();
      crownInst.setMatrixAt(i, dummy.matrix);
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    gTrees.add(trunkInst, crownInst);
  })();

  // -------------------------------------------------------------------------
  // 9. CLOSE-UP & VIEWER HYBRID ENHANCEMENTS (All 5 Blender Meshes + Fine Details)
  // -------------------------------------------------------------------------
  let closeHooks = null;
  if (!far && typeof window.buildCUHKClose === "function") {
    closeHooks = window.buildCUHKClose({
      T, root, hk, far, atlas, fx, fz,
      groups: { gTerrain, gMall, gForum, gHarmony, gHarmLocal, gRidge, gTrees, gNight },
      mats: {
        matConcLight, matConcMid, matConcDark, matGranite, matSlate, matSlateDark,
        matBronze, matSteel, matGlass, matCanopyGlass, matPoolWater, matHarmonyWater,
        matFoliageLush, matHedge, matBark, matGlowWarm, matGlowCool,
      },
      constants: { FORUM_Y, GATE_X, GATE_Z, LIB_X, LIB_Z, SCI_X, SCI_Z, HARM_X, HARM_Z, HARM_Y, HARM_ROT },
      addBox, boxGeo, lushCrownGeo,
    });
  }

  // -------------------------------------------------------------------------
  // 10. DEDICATED VIEWER CAMERAS & NIGHT LIGHTING SWITCH
  // -------------------------------------------------------------------------
  const views = {
    orbit: {
      target: [fx(30), 12, fz(-14)],
      theta: -0.50,
      phi: 1.02,
      span: 295,
      frameWidth: 630,
      note: "中央校園百萬大道與新亞書院山脊天人合一池 1:1 實距佈局",
    },
    harmony: {
      target: [fx(278.4), 23.8, fz(-142.0)],
      theta: 1.76,
      phi: 1.49,
      distance: 13.8,
      fieldOfView: 50,
      note: "新亞書院合一亭（陳惠基 2003）· 無邊際水池、池心老榕與玻璃鋼架亭",
    },
    mall: {
      target: [fx(-32), 7.5, fz(88.4)],
      theta: -1.55,
      phi: 1.47,
      distance: 144,
      fieldOfView: 44,
      note: "百萬大道（林蔭大道）· 回字紋鋪地貫通大學圖書館、仲門與科學館",
    },
    gate: {
      target: [fx(-188.5), 5.6, fz(89.9)],
      theta: 1.46,
      phi: 1.45,
      distance: 25.0,
      fieldOfView: 50,
      note: "烽火台與朱銘青銅雕塑《仲門》（Gate of Wisdom，1986／1987）",
    },
    library: {
      target: [fx(-226.0), 13.0, fz(89.5)],
      theta: 1.34,
      phi: 1.40,
      distance: 66.0,
      fieldOfView: 48,
      note: "大學圖書館（司徒惠 1972）· 懸挑折板遮陽翼、人字紋斜腹與田家炳樓",
    },
    science: {
      target: [fx(76.5), 10.6, fz(87.2)],
      theta: -1.52,
      phi: 1.44,
      distance: 48.0,
      fieldOfView: 50,
      note: "科學館（司徒惠 1972）· 懸挑校徽門橋、雙螺旋梯與折板扇形講堂屋頂",
    },
    roofs: {
      target: [fx(18), 10, fz(0)],
      theta: 0.0,
      phi: 0.20,
      span: 390,
      frameWidth: 640,
      note: "正上方鳥瞰對照地政總署 Z20 正射影像：百萬大道軸線與新亞書院山脊",
    },
    night: {
      target: [fx(-194.0), 9.0, fz(89.5)],
      theta: 1.24,
      phi: 1.43,
      distance: 45.0,
      fieldOfView: 50,
      exposure: 0.80,
      lightScale: [0.34, 0.36, 0.42],
      note: "大學圖書館、雙球路燈與仲門夜景示意",
    },
  };

  root.userData.detailViews = views;
  root.userData.setPreviewView = (id) => {
    const night = id === "night";
    gNight.visible = night;
    hk.strength.value = night ? 0.16 : 1.0;
    closeHooks?.setNight?.(night);
  };

  hk.finish();
  return root;
};
