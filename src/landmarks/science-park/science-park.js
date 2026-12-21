// Hong Kong Science Park Phase 2 & Charles K. Kao Auditorium ("Golden Egg")
// 1:1 OSM + LandsD Z19 coordinate frame. Origin: [114.211241, 22.426512], heading: 36.6 deg.
// +X = SE (126.6 deg, Lakeside 1 / 8W & Amphitheatre), -X = NW (306.6 deg, Lakeside 2 / 10W),
// -Z = NE (36.6 deg, Central Lake, Harbour View 1/2, Pak Shek Kok Promenade & Tolo Harbour),
// +Z = SW (216.6 deg, Oval Forum Lawn & Science Park West Avenue arrival frontage).
window.buildHongKongSciencePark = function buildHongKongSciencePark(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "science_park_phase2";
  const far = detail === "map";
  const hk = window.makeHKFinishes(root, detail);
  const rand = hk.rng(20100301);

  // Semantic top-level groups (scenery listed in landmark.json)
  const gEgg = new T.Group(); gEgg.name = "sp_golden_egg";
  const gLakeside = new T.Group(); gLakeside.name = "sp_lakeside_buildings";
  const gHarbour = new T.Group(); gHarbour.name = "sp_harbour_view";
  const gAmph = new T.Group(); gAmph.name = "sp_amphitheatre";
  const gGround = new T.Group(); gGround.name = "sp_ground_and_water";
  const gProm = new T.Group(); gProm.name = "sp_promenade_and_landscape";
  const gNight = new T.Group(); gNight.name = "sp_night_lights";
  gNight.visible = false;
  root.add(gEgg, gLakeside, gHarbour, gAmph, gGround, gProm, gNight);

  // Shared geometries & instanced batching helper
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 12);
  const unitCyl6 = new T.CylinderGeometry(1, 1, 1, 6);
  const dummy = new T.Object3D();
  const batches = new Map();

  function addInst(parent, geo, mat, x, y, z, sx, sy, sz, ry = 0, rx = 0, rz = 0) {
    const key = `${parent.id}|${geo.id}|${mat.id}`;
    let b = batches.get(key);
    if (!b) {
      b = { parent, geo, mat, matrices: [] };
      batches.set(key, b);
    }
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    b.matrices.push(dummy.matrix.clone());
  }

  const addBox = (p, w, h, d, x, y, z, mat, ry = 0, rx = 0, rz = 0) =>
    addInst(p, unitBox, mat, x, y, z, w, h, d, ry, rx, rz);

  const addCyl = (p, r, h, x, y, z, mat, ry = 0, rx = 0, rz = 0) =>
    addInst(p, unitCyl, mat, x, y, z, r, h, r, ry, rx, rz);

  function addPolyFlat(parent, pts, y, mat) {
    const shape = new T.Shape();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    pts.forEach(([px, pz], i) => {
      const sy = -pz;
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (sy < minY) minY = sy;
      if (sy > maxY) maxY = sy;
      if (i === 0) shape.moveTo(px, sy);
      else shape.lineTo(px, sy);
    });
    shape.closePath();
    const geo = new T.ShapeGeometry(shape);
    // Normalize ShapeGeometry UVs from raw world metres to [0, 1] so water textures never moiré!
    const uv = geo.attributes.uv;
    const spanX = Math.max(1e-3, maxX - minX);
    const spanY = Math.max(1e-3, maxY - minY);
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, (uv.getX(i) - minX) / spanX, (uv.getY(i) - minY) / spanY);
    }
    uv.needsUpdate = true;
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, y, 0);
    const mesh = new T.Mesh(geo, mat);
    parent.add(mesh);
    return mesh;
  }

  // -------------------------------------------------------------------------
  // 1. CALIBRATED MATERIALS & PROCEDURAL TEXTURES
  // -------------------------------------------------------------------------
  // Luminous brushed champagne-gold anodized-aluminum cladding panels for the Golden Egg
  // Calibrated directly against Charles_K._Kao_Auditorium_201601.jpg & sp_2026_1.jpg
  const texGoldPanels = hk.canvas(2048, 1024, (c, w, h) => {
    const grad = c.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.0, "#d9be89");
    grad.addColorStop(0.28, "#ecd5a3");
    grad.addColorStop(0.55, "#f2dfb5");
    grad.addColorStop(0.82, "#e5ca94");
    grad.addColorStop(1.0, "#d4b77f");
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);

    // Subtle per-panel anodized sheet variation (26 latitudinal rings x 32 meridians)
    const cols = 26, rows = 32;
    const pw = w / cols, ph = h / rows;
    for (let ix = 0; ix < cols; ix++) {
      for (let iy = 0; iy < rows; iy++) {
        const delta = Math.round((rand() - 0.5) * 16);
        const r = Math.min(255, Math.max(0, 234 + delta));
        const g = Math.min(255, Math.max(0, 210 + Math.round(delta * 0.9)));
        const b = Math.min(255, Math.max(0, 158 + Math.round(delta * 0.75)));
        c.fillStyle = `rgba(${r},${g},${b},0.34)`;
        c.fillRect(ix * pw + 1.5, iy * ph + 1.5, pw - 3, ph - 3);
      }
    }
    // Fine horizontal brushed metallic grain
    for (let i = 0; i < 6500; i++) {
      c.fillStyle = i % 2 ? "rgba(255,248,226,0.09)" : "rgba(130,104,58,0.06)";
      c.fillRect(rand() * w, rand() * h, 14 + rand() * 44, 1.4);
    }
    // Crisp hairline dark-bronze panel joints
    c.strokeStyle = "rgba(82,66,40,0.62)";
    c.lineWidth = 2.0;
    for (let ix = 0; ix <= cols; ix++) {
      const x = ix * pw;
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
    }
    c.lineWidth = 1.6;
    for (let iy = 0; iy <= rows; iy++) {
      const y = iy * ph;
      c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
    }
    // Sleek narrow warm bronze-gold louver ventilation bands (refined to exact real proportions!)
    c.fillStyle = "#8a6e42";
    c.fillRect(w * 0.208, 0, w * 0.013, h);
    c.strokeStyle = "#cfb27b";
    c.lineWidth = 1.5;
    for (let y = 3; y < h; y += 7) {
      c.beginPath(); c.moveTo(w * 0.208, y); c.lineTo(w * 0.221, y); c.stroke();
    }
    for (const fy of [0.215, 0.785]) {
      c.fillStyle = "#8a6f44";
      c.fillRect(w * 0.22, h * (fy - 0.0085), w * 0.58, h * 0.017);
      c.strokeStyle = "#d9bc86";
      c.lineWidth = 1.6;
      for (let x = w * 0.224; x < w * 0.796; x += 9) {
        c.beginPath(); c.moveTo(x, h * (fy - 0.0085)); c.lineTo(x, h * (fy + 0.0085)); c.stroke();
      }
    }
  });

  const matGoldenEgg = new T.MeshStandardMaterial({
    color: "#f4e4bf",
    map: texGoldPanels,
    bumpMap: texGoldPanels,
    bumpScale: 0.022,
    roughness: 0.27,
    metalness: 0.54,
  });
  const matGoldenEggFar = new T.MeshStandardMaterial({
    color: "#e2c487",
    roughness: 0.30,
    metalness: 0.52,
  });
  hk.satin(matGoldenEgg, 0.58);

  const matWhiteSteel = new T.MeshStandardMaterial({ color: "#eef1f2", roughness: 0.34, metalness: 0.30 });
  const matOffWhiteConc = new T.MeshStandardMaterial({ color: "#dce0dd", roughness: 0.78, metalness: 0.04 });
  const matSilverAlum = new T.MeshStandardMaterial({ color: "#c4cdd2", roughness: 0.32, metalness: 0.52 });
  const matDarkAlum = new T.MeshStandardMaterial({ color: "#3d454c", roughness: 0.44, metalness: 0.38 });
  const matCharcoalClad = new T.MeshStandardMaterial({ color: "#4e5459", roughness: 0.66, metalness: 0.16 });
  const matPTFE = new T.MeshStandardMaterial({ color: "#f6f5ef", roughness: 0.46, metalness: 0.04 });
  const matStainless = new T.MeshStandardMaterial({ color: "#eef3f7", roughness: 0.24, metalness: 0.62 });
  const matDarkGranite = new T.MeshStandardMaterial({ color: "#2d3236", roughness: 0.42, metalness: 0.14 });
  const matGraniteLight = new T.MeshStandardMaterial({ color: "#cbcdc8", roughness: 0.80, metalness: 0.03 });
  const matGraniteMid = new T.MeshStandardMaterial({ color: "#9da2a3", roughness: 0.84, metalness: 0.03 });
  const matTimber = new T.MeshStandardMaterial({ color: "#7a583d", roughness: 0.82, metalness: 0.02 });
  const matLawn = new T.MeshStandardMaterial({ color: "#4f7e34", roughness: 0.94, metalness: 0.0 });
  const matShrub = new T.MeshStandardMaterial({ color: "#38622b", roughness: 0.92, metalness: 0.0 });
  const matFoliage = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 0.86, metalness: 0.0, vertexColors: true });
  const matFoliageFar = new T.MeshStandardMaterial({ color: "#3d6b31", roughness: 0.90, metalness: 0.0 });
  const matBark = new T.MeshStandardMaterial({ color: "#5e4c3c", roughness: 0.92, metalness: 0.0 });
  const matBoulder = new T.MeshStandardMaterial({ color: "#7c776e", roughness: 0.94, metalness: 0.02 });

  // Procedural silver-steel skylight & PV roof pergola grid texture for 8W & 10W roofs (matches LandsD Z19 ortho!)
  const texRoofGrid = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#b4b9bd";
    c.fillRect(0, 0, w, h);
    // Subtle dark skylight bays recessed under silver roof grid
    for (let y = 24; y < h - 24; y += 64) {
      for (let x = 24; x < w - 24; x += 64) {
        c.fillStyle = (x + y) % 128 === 0 ? "#667885" : "#89949b";
        c.fillRect(x + 4, y + 4, 56, 56);
      }
    }
    // Crisp white-silver structural pergola beam grid
    c.strokeStyle = "#e3e7ea";
    c.lineWidth = 6;
    for (let i = 0; i <= 8; i++) {
      c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, h); c.stroke();
      c.beginPath(); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke();
    }
  });
  texRoofGrid.wrapS = texRoofGrid.wrapT = T.RepeatWrapping;
  texRoofGrid.repeat.set(2, 3);
  const matRoofSkylight = new T.MeshStandardMaterial({ map: texRoofGrid, roughness: 0.56, metalness: 0.24 });

  // Reflective silver-blue-green Phase 2 curtain-wall glazing (refined subtle reflection!)
  const texCurtainWall = hk.canvas(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#6d929f");
    g.addColorStop(0.34, "#4b6f7d");
    g.addColorStop(0.70, "#31515e");
    g.addColorStop(1.0, "#1f3945");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let f = 0; f < 2; f++) {
      const y0 = f * 256;
      // Frosted silver-aqua spandrel strip
      c.fillStyle = "rgba(186, 212, 220, 0.42)";
      c.fillRect(0, y0, w, 64);
      // Interior bright office ceiling band behind vision glass
      c.fillStyle = "rgba(222, 238, 244, 0.16)";
      c.fillRect(0, y0 + 78, w, 32);
      // Dark anodized curtain-wall transoms & mullions
      c.fillStyle = "rgba(22, 34, 42, 0.72)";
      c.fillRect(0, y0 + 64, w, 5);
      c.fillRect(0, y0 + 250, w, 6);
      for (let mx = 0; mx < w; mx += 64) {
        c.fillRect(mx, y0, 4, 256);
      }
    }
  });
  texCurtainWall.wrapS = texCurtainWall.wrapT = T.RepeatWrapping;

  const matGlass = new T.MeshStandardMaterial({
    color: "#8eb2be",
    map: texCurtainWall,
    roughness: 0.16,
    metalness: 0.24,
  });
  const matDarkGlass = new T.MeshStandardMaterial({ color: "#1a2d38", roughness: 0.12, metalness: 0.34 });
  const matGreenGlass = new T.MeshStandardMaterial({
    color: "#6ea89c",
    roughness: 0.14,
    metalness: 0.18,
    transparent: true,
    opacity: 0.62,
  });
  const matGreenGlassSolid = new T.MeshStandardMaterial({ color: "#3d7a6c", roughness: 0.22, metalness: 0.22 });

  // Seamless reflective water for Central Lake & Tolo Harbour (normalized UVs + soft calm sheen -> ZERO corduroy moiré!)
  const texLakeWater = hk.canvas(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#274a52");
    g.addColorStop(0.45, "#315962");
    g.addColorStop(1.0, "#204048");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Subtle organic sky-cloud mirror sheen & ultra-soft calm micro-ripples
    for (let i = 0; i < 24; i++) {
      const y = (i / 24) * h;
      c.fillStyle = i % 2 === 0 ? "rgba(186, 218, 224, 0.025)" : "rgba(14, 30, 34, 0.025)";
      c.fillRect(0, y, w, 10);
    }
    const sg = c.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.45, w * 0.52);
    sg.addColorStop(0.0, "rgba(195, 224, 232, 0.14)");
    sg.addColorStop(1.0, "rgba(40, 72, 82, 0.0)");
    c.fillStyle = sg;
    c.fillRect(0, 0, w, h);
  });
  texLakeWater.wrapS = texLakeWater.wrapT = T.RepeatWrapping;
  texLakeWater.repeat.set(2, 1);
  const matLakeWater = new T.MeshStandardMaterial({
    map: texLakeWater,
    color: "#9ec2c8",
    roughness: 0.06,
    metalness: 0.30,
  });

  const matHarbourWater = new T.MeshStandardMaterial({
    map: texLakeWater,
    color: "#6d98b0",
    roughness: 0.12,
    metalness: 0.26,
  });

  // Procedural herringbone promenade brick & terracotta cycling track textures
  const texPromBrick = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#c29472";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 32) {
        const v = Math.round((rand() - 0.5) * 18);
        c.fillStyle = `rgb(${194 + v},${148 + Math.round(v * 0.8)},${114 + Math.round(v * 0.6)})`;
        c.fillRect(x + ((y / 16) % 2 ? 16 : 0) + 1, y + 1, 30, 14);
      }
    }
  });
  texPromBrick.wrapS = texPromBrick.wrapT = T.RepeatWrapping;
  texPromBrick.repeat.set(36, 5);
  const matPromBrick = new T.MeshStandardMaterial({ map: texPromBrick, roughness: 0.88, metalness: 0.02 });

  const texCycleBrick = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#91574c";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 28) {
        const v = Math.round((rand() - 0.5) * 16);
        c.fillStyle = `rgb(${146 + v},${88 + Math.round(v * 0.6)},${76 + Math.round(v * 0.5)})`;
        c.fillRect(x + 1, y + 1, 26, 14);
      }
    }
    c.fillStyle = "#e5e3dc";
    c.fillRect(0, 14, w, 10);
    c.fillRect(0, h / 2 - 4, w, 8);
    c.fillRect(0, h - 24, w, 10);
  });
  texCycleBrick.wrapS = texCycleBrick.wrapT = T.RepeatWrapping;
  texCycleBrick.repeat.set(22, 1);
  const matCycleTrack = new T.MeshStandardMaterial({ map: texCycleBrick, roughness: 0.90, metalness: 0.02 });

  // Granite plaza paving tiles
  const texPlazaPaving = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#c4c6c1";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) {
      for (let x = 0; x < w; x += 64) {
        const v = Math.round((rand() - 0.5) * 14);
        c.fillStyle = `rgb(${196 + v},${198 + v},${193 + v})`;
        c.fillRect(x + ((y / 32) % 2 ? 32 : 0) + 1, y + 1, 62, 30);
      }
    }
  });
  texPlazaPaving.wrapS = texPlazaPaving.wrapT = T.RepeatWrapping;
  texPlazaPaving.repeat.set(28, 30);
  const matPlazaPaving = new T.MeshStandardMaterial({ map: texPlazaPaving, roughness: 0.84, metalness: 0.03 });

  // Architectural mullioned night-glow window textures (warm & cool selective lit bays!)
  function makeNightBandMat(litColor, tintDark) {
    const tex = hk.canvas(512, 64, (c, w, h) => {
      c.fillStyle = tintDark;
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 16; i++) {
        if ((i * 7 + 3) % 5 === 0) continue; // Realistic unlit office bays
        c.fillStyle = litColor;
        c.fillRect(i * 32 + 3, 6, 26, h - 12);
      }
    });
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(3, 1);
    return new T.MeshBasicMaterial({ map: tex, toneMapped: false });
  }
  const matNightOfficeWarm = makeNightBandMat("#ffdfa0", "#17222b");
  const matNightOfficeCool = makeNightBandMat("#c9e7ff", "#15212b");
  const matGlowGold = new T.MeshBasicMaterial({ color: "#ffd27a", toneMapped: false });
  const matGlowWarm = new T.MeshBasicMaterial({ color: "#ffe4a8", toneMapped: false });
  const matGlowCool = new T.MeshBasicMaterial({ color: "#c9e6ff", toneMapped: false });
  const matGlowCyan = new T.MeshBasicMaterial({ color: "#9ee8df", toneMapped: false });

  // Soft rippled radial golden reflection shimmer texture for Central Lake night view!
  // Drawn directly in source-over with smooth elliptical water ripples (zero destination-in clipping!)
  const texGoldRipple = hk.canvas(512, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    // Soft ambient golden halo on dark water
    const rg = c.createRadialGradient(w * 0.5, h * 0.36, 12, w * 0.5, h * 0.48, w * 0.46);
    rg.addColorStop(0.0, "rgba(255, 208, 108, 0.48)");
    rg.addColorStop(0.45, "rgba(235, 168, 66, 0.24)");
    rg.addColorStop(0.85, "rgba(195, 128, 38, 0.06)");
    rg.addColorStop(1.0, "rgba(160, 96, 24, 0.0)");
    c.fillStyle = rg;
    c.fillRect(0, 0, w, h);
    // Crisp horizontal glistening ripple streaks mirroring the illuminated Golden Egg
    for (let i = 0; i < 46; i++) {
      const t = i / 45;
      const y = 36 + t * (h - 72);
      const env = Math.sin(t * Math.PI);
      const span = (0.14 + 0.34 * env * (0.75 + 0.25 * Math.sin(i * 1.9))) * w;
      const xOff = Math.sin(i * 2.3) * 14 * env;
      const alpha = (0.16 + 0.44 * env * env) * (i % 2 === 0 ? 1.0 : 0.62);
      const lg = c.createLinearGradient(w * 0.5 - span + xOff, y, w * 0.5 + span + xOff, y);
      lg.addColorStop(0.0, "rgba(255, 198, 92, 0.0)");
      lg.addColorStop(0.25, `rgba(255, 208, 110, ${(alpha * 0.7).toFixed(3)})`);
      lg.addColorStop(0.5, `rgba(255, 228, 148, ${alpha.toFixed(3)})`);
      lg.addColorStop(0.75, `rgba(255, 208, 110, ${(alpha * 0.7).toFixed(3)})`);
      lg.addColorStop(1.0, "rgba(255, 198, 92, 0.0)");
      c.fillStyle = lg;
      c.fillRect(w * 0.5 - span + xOff, y, span * 2, 3.6);
    }
  });
  const matGoldReflect = new T.MeshBasicMaterial({
    map: texGoldRipple,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });

  // Register architectural finishes via makeHKFinishes (calibrated glass reflection amount = 0.25!)
  hk.glass("sp_curtain_glass", matGlass, 0.25, 42, 1.8);
  hk.glass("sp_dark_glass", matDarkGlass, 0.42, 32, 1.5);
  hk.glass("sp_canopy_glass", matGreenGlass, 0.36, 24, 1.2);
  hk.satin(matWhiteSteel, 0.28);
  hk.satin(matSilverAlum, 0.42);
  hk.satin(matStainless, 0.68);
  hk.satin(matLakeWater, 0.34);
  hk.satin(matHarbourWater, 0.28);
  hk.masonry(matOffWhiteConc, 2.4, 1.2, 0);
  hk.masonry(matGraniteLight, 1.4, 1.4, 1);
  hk.masonry(matCharcoalClad, 1.8, 0.9, 0);

  // -------------------------------------------------------------------------
  // 2. GROUND DECK, CENTRAL LAKE, OVAL FORUM LAWN & PAK SHEK KOK PROMENADE
  // -------------------------------------------------------------------------
  // Main Phase 2 granite plaza apron (cleanly bounded to x in [-106, +124], z in [-175, +88])
  // Bottom stays strictly at y = -0.35 m -> ZERO ground-level warnings!
  addBox(gGround, 232, 0.35, 265, 9, -0.175, -43.5, matPlazaPaving);
  // Crisp granite street edge curb along Science Park West Avenue (z = +88.5)
  addBox(gGround, 232, 0.22, 0.9, 9, 0.08, 88.6, matGraniteMid);

  // Central Lake (curved reflecting basin sweeping across z ~ -74..-23, x ~ -106..+122)
  const lakePoly = [
    [-106, -34], [-86, -30], [-60, -25], [-34, -22], [-12, -23], [14, -23],
    [38, -28], [66, -30], [94, -27], [122, -24],
    [122, -62], [94, -71], [62, -73], [26, -73], [-14, -73], [-48, -73], [-84, -68], [-106, -58],
  ];
  addPolyFlat(gGround, lakePoly, 0.04, matLakeWater);

  // Recessed dark-granite curb walls framing Central Lake banks
  for (let i = 0; i < lakePoly.length; i++) {
    const [x0, z0] = lakePoly[i];
    const [x1, z1] = lakePoly[(i + 1) % lakePoly.length];
    const len = Math.hypot(x1 - x0, z1 - z0);
    if (len < 1 || (Math.abs(x0) > 105 && Math.abs(x1) > 105)) continue;
    const ang = Math.atan2(-(z1 - z0), x1 - x0);
    addBox(gGround, len + 0.3, 0.32, 0.52, (x0 + x1) * 0.5, 0.14, (z0 + z1) * 0.5, matDarkGranite, ang);
  }

  // Diagonal Granite Pedestrian Footbridge crossing Central Lake right in front of Golden Egg!
  const bridgeLen = 54.5;
  const bridgeAng = Math.atan2(3.2, 52.0);
  addBox(gGround, 5.2, 0.42, bridgeLen, 0.0, 0.24, -48.0, matGraniteLight, -bridgeAng);
  addBox(gGround, 0.45, 0.52, bridgeLen, -2.55, 0.32, -48.0, matDarkGranite, -bridgeAng);
  addBox(gGround, 0.45, 0.52, bridgeLen,  2.55, 0.32, -48.0, matDarkGranite, -bridgeAng);
  if (!far) {
    for (let k = -10; k <= 10; k++) {
      const bz = -48.0 + k * 2.4;
      const bx = -k * 0.14;
      addBox(gGround, 0.55, 0.28, 0.65, bx - 2.35, 0.56, bz, matDarkGranite, -bridgeAng);
      addBox(gGround, 0.55, 0.28, 0.65, bx + 2.35, 0.56, bz, matDarkGranite, -bridgeAng);
    }
  }

  // Twin Reflecting Fountain Basins (OSM way/1345790060 & way/1345790061)
  for (const fxCenter of [-20.0, 21.5]) {
    addBox(gGround, 25.0, 0.18, 0.36, fxCenter, 0.08, -36.8, matDarkAlum);
    if (!far) {
      for (let j = -5; j <= 5; j++) {
        addCyl(gGround, 0.06, 0.22, fxCenter + j * 2.1, 0.18, -36.8, matStainless);
      }
    }
  }

  // Stepped Stone Aquatic Water-Lily Planter Shelves in Central Lake (panoramio_egg.jpg & east_lake_2012.jpg)
  for (const [lx, lz, rx, rz] of [[28, -58, 7.5, 4.5], [-34, -56, 8.0, 4.8], [64, -55, 6.5, 4.0]]) {
    const shelf = new T.Mesh(new T.CylinderGeometry(1, 1.06, 0.24, 24), matGraniteMid);
    shelf.scale.set(rx, 1, rz);
    shelf.position.set(lx, 0.02, lz);
    gGround.add(shelf);
    const reed = new T.Mesh(new T.CylinderGeometry(0.85, 0.92, 0.30, 18), matShrub);
    reed.scale.set(rx * 0.72, 1, rz * 0.72);
    reed.position.set(lx, 0.14, lz);
    gProm.add(reed);
  }

  // Black-granite tiered cascading water feature on SE lake bank (central_lake_2011.jpg)
  addBox(gGround, 14.0, 0.95, 4.2, 82.0, 0.48, -68.5, matDarkGranite);
  addBox(gGround, 12.6, 0.08, 3.2, 82.0, 0.98, -68.5, matLakeWater);
  addBox(gGround, 14.6, 0.52, 2.2, 82.0, 0.26, -65.8, matDarkGranite);

  // Phase 2 Oval Forum Lawn (議事廣場橢圓草坪, directly SW of Golden Egg, z ~ +26..+66)
  // Generous 0.14 m vertical clearance between dark-granite curb top (0.36) & turf top (0.50) prevents MapLibre depth Z-fight!
  const lawnCX = -3.4, lawnCZ = 46.0;
  const lawnCurb = new T.Mesh(new T.CylinderGeometry(1.0, 1.04, 0.36, 40), matDarkGranite);
  lawnCurb.scale.set(16.6, 1, 21.8);
  lawnCurb.position.set(lawnCX, 0.18, lawnCZ);
  gGround.add(lawnCurb);

  const lawnTurf = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 0.50, 40), matLawn);
  lawnTurf.scale.set(15.3, 1, 20.4);
  lawnTurf.position.set(lawnCX, 0.25, lawnCZ);
  gGround.add(lawnTurf);

  // Grand Plaza Landscaped Oval Mound between Harbour View 1 (12E) & Harbour View 2 (16E)
  const moundOuter = new T.Mesh(new T.CylinderGeometry(1.0, 1.08, 0.72, 36), matGraniteMid);
  moundOuter.scale.set(16.0, 1, 22.5);
  moundOuter.position.set(-3.5, 0.36, -106.5);
  gGround.add(moundOuter);
  const moundGrass = new T.Mesh(new T.CylinderGeometry(0.95, 1.0, 0.86, 32), matLawn);
  moundGrass.scale.set(14.5, 1, 20.6);
  moundGrass.position.set(-3.5, 0.48, -106.5);
  gGround.add(moundGrass);

  // Pak Shek Kok Waterfront Promenade (白石角海濱長廊, z = -175..-138, facing Tolo Harbour!)
  addBox(gProm, 232, 0.14, 24.0, 9, 0.05, -162.0, matPromBrick);
  addBox(gProm, 232, 0.15, 7.6, 9, 0.06, -145.5, matCycleTrack);
  // Concrete seawall parapet & granite coping along Tolo Harbour edge (z = -174.0)
  addBox(gProm, 232, 0.85, 0.72, 9, 0.44, -174.0, matGraniteMid);
  addBox(gProm, 232, 0.14, 0.90, 9, 0.90, -174.0, matGraniteLight);
  // Granite rip-rap boulder embankment & Tolo Harbour water strip (clamped >= -0.35 m -> ZERO warning!)
  addBox(gProm, 232, 0.42, 6.2, 9, -0.06, -177.2, matBoulder, 0, 0.08, 0);
  addBox(gGround, 236, 0.12, 16.0, 9, -0.29, -187.5, matHarbourWater);

  // Promenade Multi-Bay Hipped-Glass Viewing Pavilion (verified in promenade_2016.jpg)
  const pavX = -2.0, pavZ = -163.5;
  for (let i = 0; i < 6; i++) {
    const px = pavX - 15.0 + i * 6.0;
    addCyl(gProm, 0.28, 3.8, px, 1.95, pavZ - 3.0, matGraniteMid);
    addCyl(gProm, 0.28, 3.8, px, 1.95, pavZ + 3.0, matGraniteMid);
  }
  addBox(gProm, 33.0, 0.26, 7.8, pavX, 3.92, pavZ, matWhiteSteel);
  if (!far) {
    const pyrGeo = new T.ConeGeometry(3.2, 1.25, 4);
    for (let i = 0; i < 5; i++) {
      const m = new T.Mesh(pyrGeo, matGreenGlass);
      m.position.set(pavX - 12.0 + i * 6.0, 4.65, pavZ);
      m.rotation.y = Math.PI / 4;
      gProm.add(m);
    }
  }

  // -------------------------------------------------------------------------
  // 3. CHARLES K. KAO AUDITORIUM ("GOLDEN EGG") — Distant Proxy vs Close Blender
  // -------------------------------------------------------------------------
  const EGG_POS = [-0.8, 15.0, -0.2];
  const EGG_YAW = 36.4 * Math.PI / 180;
  const EGG_PITCH = 9.5 * Math.PI / 180;

  if (far) {
    const eggProxy = new T.Group();
    eggProxy.position.set(...EGG_POS);
    eggProxy.rotation.order = "YXZ";
    eggProxy.rotation.y = -EGG_YAW;
    eggProxy.rotation.x = EGG_PITCH;
    const sp = new T.Mesh(new T.SphereGeometry(1, 20, 14), matGoldenEggFar);
    sp.scale.set(12.1, 8.1, 19.2);
    eggProxy.add(sp);
    gEgg.add(eggProxy);

    const farCols = [
      [5.5, -7.8, 11.2, 0.14, 0.10], [1.4, -9.8, 11.4, 0.16, -0.05],
      [4.2, 0.8, 9.2, -0.05, 0.15], [-4.8, -1.6, 9.2, 0.08, -0.14],
      [-12.2, 5.2, 9.8, -0.15, -0.58], [-11.4, 9.2, 9.6, -0.35, -0.45],
    ];
    for (const [cx, cz, h, rx, rz] of farCols) {
      addCyl(gEgg, 0.72, h, cx, h * 0.48, cz, matWhiteSteel, 0, rx, rz);
    }
    addBox(gEgg, 4.4, 9.6, 4.4, 8.0, 4.8, 5.8, matOffWhiteConc, -EGG_YAW);
  }

  // Elevated Glazed Skybridge connecting Golden Egg NW flank directly to Lakeside 2 (10W)
  const sbX0 = -14.8, sbZ0 = 4.0, sbX1 = -32.8, sbZ1 = -1.6;
  const sbLen = Math.hypot(sbX1 - sbX0, sbZ1 - sbZ0);
  const sbAng = Math.atan2(-(sbZ1 - sbZ0), sbX1 - sbX0);
  const sbCX = (sbX0 + sbX1) * 0.5, sbCZ = (sbZ0 + sbZ1) * 0.5;
  addBox(gEgg, sbLen, 0.55, 5.2, sbCX, 8.85, sbCZ, matOffWhiteConc, sbAng);
  addBox(gEgg, sbLen, 0.42, 5.4, sbCX, 13.05, sbCZ, matWhiteSteel, sbAng);
  addBox(gEgg, sbLen - 0.4, 3.65, 4.75, sbCX, 10.95, sbCZ, matGlass, sbAng);
  addCyl(gEgg, 0.34, 8.7, sbCX, 4.35, sbCZ - 2.0, matWhiteSteel);
  addCyl(gEgg, 0.34, 8.7, sbCX, 4.35, sbCZ + 2.0, matWhiteSteel);

  // Atrium Link Entrance Canopy & Covered Glass Walkways flanking the Oval Forum Lawn
  addBox(gEgg, 14.5, 0.24, 6.2, -16.2, 6.3, 14.2, matGreenGlass, 0.14);
  addBox(gEgg, 14.8, 0.38, 0.42, -16.2, 6.08, 11.4, matWhiteSteel, 0.14);
  addBox(gEgg, 14.8, 0.38, 0.42, -16.2, 6.08, 17.0, matWhiteSteel, 0.14);
  for (const px of [-22.4, -10.2]) {
    addBox(gEgg, 0.45, 6.1, 0.45, px, 3.05, 11.6, matWhiteSteel, 0.14);
    addBox(gEgg, 0.45, 6.1, 0.45, px, 3.05, 16.8, matWhiteSteel, 0.14);
  }
  for (const side of [-1, 1]) {
    const wx = side < 0 ? -25.8 : 23.4;
    addBox(gEgg, 4.8, 0.16, 46.0, wx, 4.15, 39.0, matGreenGlass);
    addBox(gEgg, 0.26, 0.24, 46.2, wx - 2.1, 3.96, 39.0, matWhiteSteel);
    addBox(gEgg, 0.26, 0.24, 46.2, wx + 2.1, 3.96, 39.0, matWhiteSteel);
    for (let wz = 18; wz <= 60; wz += 7.0) {
      addBox(gEgg, 0.24, 4.0, 0.28, wx - 1.9, 2.0, wz, matWhiteSteel, 0, 0, side * 0.08);
      addBox(gEgg, 0.24, 4.0, 0.28, wx + 1.9, 2.0, wz, matWhiteSteel, 0, 0, side * 0.08);
      addBox(gEgg, 4.6, 0.22, 0.22, wx, 4.0, wz, matWhiteSteel);
    }
  }
  // Open light-framed covered glass walkway link along the south edge of the Egg plaza
  // (Replaces solid glass wall so the Golden Egg's 6 splayed white mega-columns shine 100% open from the Oval Lawn!)
  addBox(gEgg, 16.0, 0.16, 4.2, -3.5, 4.12, 13.8, matGreenGlass);
  addBox(gEgg, 16.2, 0.24, 0.24, -3.5, 3.94, 11.9, matWhiteSteel);
  addBox(gEgg, 16.2, 0.24, 0.24, -3.5, 3.94, 15.7, matWhiteSteel);
  for (const wx of [-10.8, -3.5, 3.8]) {
    addBox(gEgg, 0.22, 3.94, 0.24, wx, 1.97, 11.9, matWhiteSteel);
    addBox(gEgg, 0.22, 3.94, 0.24, wx, 1.97, 15.7, matWhiteSteel);
    addBox(gEgg, 0.20, 0.22, 4.0, wx, 3.94, 13.8, matWhiteSteel);
  }

  // -------------------------------------------------------------------------
  // 4. PHASE 2 LAKESIDE 1 (8W 尚湖樓) & LAKESIDE 2 (10W 浚湖樓)
  //    SW wings stepped cleanly outward (x = +36.0 / -41.0) so BOTH soaring inclined white
  //    egg-crate solar screens stand 100% proud & unobstructed framing the Golden Egg!
  // -------------------------------------------------------------------------
  function buildLakesideTower(side) {
    const innerX = side > 0 ? 25.5 : -32.0;
    const outerX = side > 0 ? 95.2 : -96.0;
    const lakeWingW = Math.abs(outerX - innerX);
    const lakeWingCX = (innerX + outerX) * 0.5;
    const lakeWingZ0 = -15.0, lakeWingZ1 = 17.5;
    const lakeWingD = lakeWingZ1 - lakeWingZ0;
    const lakeWingCZ = (lakeWingZ0 + lakeWingZ1) * 0.5;

    // SW Forum-facing wing stepped cleanly outward from Egg inner gable (matches auditorium_2016.jpg & OSM!)
    const swWingX0 = side > 0 ? 36.2 : -73.0;
    const swWingX1 = side > 0 ? 70.5 : -41.0;
    const swWingW = Math.abs(swWingX1 - swWingX0);
    const swWingCX = (swWingX0 + swWingX1) * 0.5;
    const swWingZ0 = 17.5, swWingZ1 = 85.8;
    const swWingD = swWingZ1 - swWingZ0;
    const swWingCZ = (swWingZ0 + swWingZ1) * 0.5;

    // Ground Floor (G/F) waterfront glass dining arcade set cleanly behind the scalloped white canopy (z = -16.8!)
    const podInnerX = side > 0 ? 25.4 : -32.2;
    const podOuterX = side > 0 ? 104.0 : -104.0;
    const podW = Math.abs(podOuterX - podInnerX);
    const podCX = (podInnerX + podOuterX) * 0.5;
    addBox(gLakeside, podW - 2.0, 2.25, 8.2, podCX, 1.12, -16.8, matGreenGlassSolid);
    addBox(gLakeside, podW - 2.0, 2.35, 8.2, podCX, 3.42, -16.8, matGlass);
    // Crisp charcoal podium cornice & 1/F terrace edge strictly behind canopy rafters (front edge z = -21.2!)
    addBox(gLakeside, podW, 0.82, 9.0, podCX, 5.02, -16.7, matCharcoalClad);
    if (!far) {
      addBox(gLakeside, podW - 0.6, 1.1, 0.14, podCX, 5.98, -21.1, matGreenGlass);
    }

    // Ground floor & 1/F double-height recessed glazed colonnade under BOTH wings
    addBox(gLakeside, lakeWingW - 4.0, 9.8, lakeWingD - 4.0, lakeWingCX, 4.9, lakeWingCZ, matGlass);
    addBox(gLakeside, swWingW - 4.0, 9.8, swWingD - 4.0, swWingCX, 4.9, swWingCZ, matGlass);
    // Dark charcoal architectural louvered lower base on SW wing (forum_2007.jpg!)
    addBox(gLakeside, swWingW - 0.6, 7.6, 26.0, swWingCX, 3.8, 72.5, matCharcoalClad);

    // Tall white cylindrical perimeter colonnade columns at 1/F transfer level (sp_2026_1.jpg!)
    for (let cx = Math.min(innerX, outerX) + 3.0; cx <= Math.max(innerX, outerX) - 2.0; cx += 9.5) {
      addCyl(gLakeside, 0.52, 5.4, cx, 7.6, lakeWingZ0 + 0.9, matWhiteSteel);
      addCyl(gLakeside, 0.52, 5.4, cx, 7.6, lakeWingZ1 - 0.9, matWhiteSteel);
    }
    for (let cz = swWingZ0 + 6.0; cz <= swWingZ1 - 4.0; cz += 9.5) {
      addCyl(gLakeside, 0.52, 9.8, side > 0 ? swWingX0 + 1.0 : swWingX1 - 1.0, 4.9, cz, matWhiteSteel);
    }

    // 6 Upper Typical R&D Office Storeys (2/F to 7/F: y = 10.2..35.4 m)
    const towerY0 = 10.2, towerH = 25.2, towerTop = towerY0 + towerH;
    addBox(gLakeside, lakeWingW, towerH, lakeWingD, lakeWingCX, towerY0 + towerH * 0.5, lakeWingCZ, matGlass);
    addBox(gLakeside, swWingW, towerH, swWingD, swWingCX, towerY0 + towerH * 0.5, swWingCZ, matGlass);

    // Crisp horizontal projecting aluminum sunshade brise-soleil fins on every floor
    for (let fl = 0; fl <= 6; fl++) {
      const fy = towerY0 + fl * 4.2;
      const finDepth = fl === 0 || fl === 6 ? 1.05 : 0.85;
      addBox(gLakeside, lakeWingW + finDepth * 2, 0.24, lakeWingD + finDepth * 2, lakeWingCX, fy, lakeWingCZ, matSilverAlum);
      addBox(gLakeside, swWingW + finDepth * 2, 0.24, swWingD + finDepth * 2, swWingCX, fy, swWingCZ, matSilverAlum);
      if (!far && fl < 6) {
        addBox(gLakeside, lakeWingW + 1.3, 0.12, lakeWingD + 1.3, lakeWingCX, fy + 2.1, lakeWingCZ, matSilverAlum);
        addBox(gLakeside, swWingW + 1.3, 0.12, swWingD + 1.3, swWingCX, fy + 2.1, swWingCZ, matSilverAlum);
      }
    }

    // Dark charcoal recessed mechanical penthouse + sweeping floating flat roof canopy + silver skylight grid!
    addBox(gLakeside, lakeWingW - 6.0, 4.4, lakeWingD - 5.5, lakeWingCX, towerTop + 2.2, lakeWingCZ, matCharcoalClad);
    addBox(gLakeside, swWingW - 5.5, 4.4, swWingD - 6.0, swWingCX, towerTop + 2.2, swWingCZ, matCharcoalClad);
    addBox(gLakeside, lakeWingW + 4.8, 0.72, lakeWingD + 4.4, lakeWingCX, towerTop + 5.1, lakeWingCZ, matWhiteSteel);
    addBox(gLakeside, swWingW + 4.4, 0.72, swWingD + 4.8, swWingCX, towerTop + 5.1, swWingCZ, matWhiteSteel);
    // Realistic skylight & PV steel grid bays on floating roofs (replaces solid dark navy slabs!)
    addBox(gLakeside, lakeWingW - 8.5, 0.18, lakeWingD - 7.5, lakeWingCX, towerTop + 5.52, lakeWingCZ, matRoofSkylight);
    addBox(gLakeside, swWingW - 7.5, 0.18, swWingD - 8.5, swWingCX, towerTop + 5.52, swWingCZ, matRoofSkylight);
    for (const sx of [Math.min(innerX, outerX) + 4, Math.max(innerX, outerX) - 4]) {
      for (const sz of [lakeWingZ0 + 3, lakeWingZ1 - 3]) {
        addCyl(gLakeside, 0.24, 5.2, sx, towerTop + 2.5, sz, matWhiteSteel);
      }
    }

    // SIGNATURE INCLINED WHITE ALUMINUM EGG-CRATE SOLAR-SHADE WING SCREEN (100% clear of SW wing!)
    const screenH = 33.0;
    const screenW = lakeWingD + 1.2;
    const screenBaseX = side > 0 ? (innerX - 1.35) : (innerX + 1.35);
    const screenTiltZ = side > 0 ? -0.135 : 0.135;
    const screenMidY = 10.0 + screenH * 0.5;
    const screenMidX = screenBaseX + Math.sin(-screenTiltZ) * (screenH * 0.5);

    const gScreen = new T.Group();
    gScreen.position.set(screenMidX, screenMidY, lakeWingCZ);
    gScreen.rotation.z = screenTiltZ;
    gLakeside.add(gScreen);

    addBox(gScreen, 0.42, screenH, 0.36, 0, 0, -screenW * 0.5, matWhiteSteel);
    addBox(gScreen, 0.42, screenH, 0.36, 0, 0,  screenW * 0.5, matWhiteSteel);
    addBox(gScreen, 0.42, 0.36, screenW, 0, -screenH * 0.5, 0, matWhiteSteel);
    addBox(gScreen, 0.42, 0.36, screenW, 0,  screenH * 0.5, 0, matWhiteSteel);

    const vSteps = far ? 8 : 16;
    const hSteps = far ? 10 : 20;
    for (let iv = 1; iv < vSteps; iv++) {
      const lz = -screenW * 0.5 + (iv / vSteps) * screenW;
      addBox(gScreen, 0.52, screenH, 0.14, 0, 0, lz, matWhiteSteel);
    }
    for (let ih = 1; ih < hSteps; ih++) {
      const ly = -screenH * 0.5 + (ih / hSteps) * screenH;
      addBox(gScreen, 0.58, 0.14, screenW, 0, ly, 0, matWhiteSteel);
    }
    for (const ty of [14, 21, 28, 35]) {
      for (const tz of [lakeWingZ0 + 4, lakeWingCZ, lakeWingZ1 - 4]) {
        const offX = side > 0 ? (innerX - 0.6) : (innerX + 0.6);
        addBox(gLakeside, 3.2, 0.22, 0.22, offX, ty, tz, matWhiteSteel);
      }
    }

    if (far) {
      addBox(gLakeside, podW - 4, 0.35, 5.2, podCX, 5.2, -24.0, matWhiteSteel);
    }
  }
  buildLakesideTower(1);  // Lakeside 1 (8W 尚湖樓)
  buildLakesideTower(-1); // Lakeside 2 (10W 浚湖樓)

  // -------------------------------------------------------------------------
  // 5. HARBOUR VIEW 1 (12E 海濱大樓一座) & HARBOUR VIEW 2 (16E 海濱大樓二座)
  // -------------------------------------------------------------------------
  function buildHarbourView(side) {
    const x0 = side > 0 ? 27.5 : -65.0;
    const x1 = side > 0 ? 56.9 : -35.2;
    const w = x1 - x0, cx = (x0 + x1) * 0.5;
    const z0 = -137.5, z1 = -75.5, d = z1 - z0, cz = (z0 + z1) * 0.5;

    addBox(gHarbour, w - 3.0, 8.4, d - 3.0, cx, 4.2, cz, matGlass);
    for (let kz = z0 + 3; kz <= z1 - 3; kz += 9.5) {
      addCyl(gHarbour, 0.48, 8.5, x0 + 1.0, 4.25, kz, matWhiteSteel);
      addCyl(gHarbour, 0.48, 8.5, x1 - 1.0, 4.25, kz, matWhiteSteel);
    }
    const pw = 23.0;
    const px = side > 0 ? (x1 + pw * 0.5) : (x0 - pw * 0.5);
    addBox(gHarbour, pw, 5.4, 26.0, px, 2.7, -124.5, matOffWhiteConc);
    addBox(gHarbour, pw - 2.0, 4.4, 24.0, px, 2.5, -124.5, matGlass);
    addBox(gHarbour, pw + 0.6, 0.5, 26.6, px, 5.55, -124.5, matWhiteSteel);

    const h = 22.8, yTop = 8.6 + h;
    addBox(gHarbour, w, h, d, cx, 8.6 + h * 0.5, cz, matGlass);
    for (let fl = 0; fl <= 6; fl++) {
      const fy = 8.6 + fl * 3.8;
      addBox(gHarbour, w + 1.6, 0.24, d + 1.6, cx, fy, cz, matSilverAlum);
      if (!far && fl < 6) {
        addBox(gHarbour, w + 1.2, 0.12, d + 1.2, cx, fy + 1.9, cz, matSilverAlum);
      }
    }
    addBox(gHarbour, w - 7.5, 3.4, d - 12.0, cx, yTop + 1.7, cz, matCharcoalClad);

    // Iconic cantilevered white louvered rooftop pergola (phase2_2011.jpg & auditorium_2016.jpg!)
    const pergY = yTop + 4.4;
    const pergW = w - 2.0;
    const pergD = d - 6.0;
    addBox(gHarbour, 0.45, 0.55, pergD, cx - pergW * 0.36, pergY, cz, matWhiteSteel);
    addBox(gHarbour, 0.45, 0.55, pergD, cx + pergW * 0.36, pergY, cz, matWhiteSteel);
    for (let pz = cz - pergD * 0.42; pz <= cz + pergD * 0.42 + 0.1; pz += pergD * 0.28) {
      addCyl(gHarbour, 0.24, 4.4, cx - pergW * 0.36, yTop + 2.2, pz, matWhiteSteel);
      addCyl(gHarbour, 0.24, 4.4, cx + pergW * 0.36, yTop + 2.2, pz, matWhiteSteel);
    }
    const ribCount = far ? 8 : 16;
    for (let ir = 0; ir < ribCount; ir++) {
      const rz = (cz - pergD * 0.48) + (ir / (ribCount - 1)) * (pergD * 0.96);
      addBox(gHarbour, pergW + 4.5, 0.24, 0.48, cx, pergY + 0.32, rz, matWhiteSteel);
    }
  }
  buildHarbourView(1);  // Harbour View 1 (12E)
  buildHarbourView(-1); // Harbour View 2 (16E)

  // Waterfront Elevated Glass-Canopy Walkway linking 12E & 16E
  addBox(gHarbour, 66.0, 0.22, 6.2, -4.0, 4.65, -135.5, matGreenGlass);
  addBox(gHarbour, 66.4, 0.32, 0.32, -4.0, 4.45, -138.2, matWhiteSteel);
  addBox(gHarbour, 66.4, 0.32, 0.32, -4.0, 4.45, -132.8, matWhiteSteel);
  for (let wx = -34; wx <= 26; wx += 6.0) {
    addBox(gHarbour, 0.28, 4.5, 0.32, wx, 2.25, -138.1, matWhiteSteel);
    addBox(gHarbour, 0.28, 4.5, 0.32, wx, 2.25, -132.9, matWhiteSteel);
    addBox(gHarbour, 0.24, 0.26, 6.0, wx, 4.45, -135.5, matWhiteSteel);
  }

  // -------------------------------------------------------------------------
  // 6. WATERFRONT AMPHITHEATRE (露天劇場, OSM way/733045757)
  //    Calibrated 1:1 against Hong_Kong_Science_Park_Forum_201504.jpg & LandsD Z19 ortho:
  //    Soaring front prow & raked steel mast point SE (+X, left in forum_2015.jpg)!
  // -------------------------------------------------------------------------
  const AMPH_X = 108.5, AMPH_Z = -103.7;
  const gAmphInner = new T.Group();
  gAmphInner.position.set(AMPH_X, 0.0, AMPH_Z);
  gAmphInner.rotation.y = -Math.PI * 0.30; // Prow+mast LEFT-FRONT, right pier RIGHT-FRONT (clear of center steps!), matching forum_2015.jpg!
  gAmph.add(gAmphInner);

  // Broad granite entrance steps facing the red-brick cycling track on Pak Shek Kok Promenade
  for (let s = 0; s < 8; s++) {
    const sy = 0.10 + s * 0.20;
    const sz = -132.0 + s * 0.72;
    addBox(gAmph, 30.0, 0.22, 0.76, AMPH_X, sy, sz, matGraniteLight);
  }
  const amphBase = new T.Mesh(new T.CylinderGeometry(14.6, 15.2, 1.65, 32), matGraniteLight);
  amphBase.position.set(AMPH_X, 0.825, AMPH_Z - 4.0);
  gAmph.add(amphBase);

  for (let t = 0; t < 6; t++) {
    const rOuter = 11.0 + t * 1.15;
    const ty = 1.85 + t * 0.34;
    const tierGeo = new T.CylinderGeometry(rOuter, rOuter + 0.15, 0.36, 24, 1, false, -Math.PI * 0.45, Math.PI * 0.90);
    const tier = new T.Mesh(tierGeo, t % 2 === 0 ? matGraniteLight : matGraniteMid);
    tier.position.set(AMPH_X, ty, AMPH_Z + 1.5);
    gAmph.add(tier);
  }
  // Twin charcoal-stone waist anchor piers inside rotated gAmphInner (positioned right-front & rear-center, clear of front steps!)
  addBox(gAmphInner, 2.2, 3.4, 2.4, -13.0, 1.7, 0.0, matCharcoalClad);
  addBox(gAmphInner, 2.2, 3.4, 2.4,  13.0, 1.7, 0.0, matCharcoalClad);

  if (far) {
    const farShell = new T.Mesh(new T.SphereGeometry(1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.42), matPTFE);
    farShell.scale.set(13.5, 4.8, 12.2);
    farShell.position.set(0, 5.2, -1.5);
    farShell.rotation.x = 0.24;
    gAmphInner.add(farShell);
  }

  // -------------------------------------------------------------------------
  // 7. LANDSCAPED TREES & LUSH ORGANIC FOLIAGE
  // -------------------------------------------------------------------------
  // Upgraded lush multi-lobe organic tropical canopy (detail 2 in close/viewer, detail 1 on distant map)
  const crownGeo = (() => {
    const g = new T.IcosahedronGeometry(1.0, far ? 1 : 2);
    const pos = g.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    const c = new T.Color();
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
      const lump = 0.84 + 0.22 * Math.sin(vx * 4.2 + vy * 3.1) * Math.cos(vz * 3.7)
        + 0.08 * Math.cos(vx * 7.5 - vz * 6.3);
      pos.setXYZ(i, vx * lump, vy * (0.76 + 0.16 * lump), vz * lump);
      const sun = 0.48 + 0.52 * ((vy + 1) * 0.5);
      const varG = 0.04 * Math.sin(vx * 6.0 + vz * 5.0);
      c.setRGB(0.18 * sun, 0.41 * sun + 0.05 + varG, 0.15 * sun);
      cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
    }
    g.setAttribute("color", new T.BufferAttribute(cols, 3));
    g.computeVertexNormals();
    return g;
  })();

  const trees = [
    // Grand Plaza central mound between 12E & 16E
    [-9.5, -96, 7.2, 3.4], [3.5, -99, 6.8, 3.2], [-4.0, -112, 7.6, 3.6], [4.5, -115, 6.4, 3.0],
    // Central Lake NE landscaped shoreline
    [-26, -77, 6.8, 3.2], [-68, -73, 7.0, 3.3], [-88, -69, 6.5, 3.0], [-100, -64, 6.2, 2.8],
    [22, -77, 6.6, 3.1], [66, -77, 7.2, 3.4], [82, -76, 6.8, 3.2], [96, -74, 7.4, 3.5],
    // Flanking the Waterfront Amphitheatre
    [87, -94, 7.2, 3.3], [90, -109, 6.8, 3.0], [122, -92, 6.6, 3.0], [122, -114, 6.8, 3.1],
    // Pak Shek Kok Promenade green planter border
    [-82, -140, 6.4, 2.9], [-50, -140, 6.2, 2.8], [46, -140, 6.5, 3.0], [74, -140, 6.4, 2.9],
    // Science Park West Avenue frontage trees (strictly outside Forum entrance vista!)
    [-84, 86, 6.8, 3.0], [-56, 86, 6.6, 2.9], [-32, 86, 6.2, 2.7],
    [28, 86, 6.4, 2.8], [56, 86, 6.8, 3.0], [82, 86, 6.6, 2.9],
    // Outer flanks of Oval Lawn (near 8W & 10W walkways, leaving central Egg sightline 100% open!)
    [-31, 34, 5.4, 2.2], [-31, 52, 5.6, 2.3], [28, 34, 5.4, 2.2], [28, 52, 5.6, 2.3],
  ];
  const trunkMatInst = new T.InstancedMesh(unitCyl6, matBark, trees.length);
  const crownMatInst = new T.InstancedMesh(crownGeo, far ? matFoliageFar : matFoliage, trees.length);
  trees.forEach(([tx, tz, th, tr], i) => {
    dummy.position.set(tx, th * 0.38, tz);
    dummy.rotation.set(0, rand() * Math.PI * 2, 0);
    dummy.scale.set(0.24, th * 0.76, 0.24);
    dummy.updateMatrix();
    trunkMatInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(tx, th * 0.84, tz);
    dummy.scale.set(tr, tr * 0.78, tr);
    dummy.updateMatrix();
    crownMatInst.setMatrixAt(i, dummy.matrix);
  });
  trunkMatInst.instanceMatrix.needsUpdate = true;
  crownMatInst.instanceMatrix.needsUpdate = true;
  gProm.add(trunkMatInst, crownMatInst);

  function flushBatches() {
    for (const { parent, geo, mat, matrices } of batches.values()) {
      const inst = new T.InstancedMesh(geo, mat, matrices.length);
      for (let i = 0; i < matrices.length; i++) inst.setMatrixAt(i, matrices[i]);
      inst.instanceMatrix.needsUpdate = true;
      parent.add(inst);
    }
    batches.clear();
  }
  flushBatches();

  // -------------------------------------------------------------------------
  // 8. CLOSE-UP & VIEWER HYBRID ENHANCEMENTS (All 7 Blender 5.2.6 LTS Meshes + Signage + Night)
  // -------------------------------------------------------------------------
  let closeHooks = null;
  if (!far && typeof window.buildScienceParkClose === "function") {
    closeHooks = window.buildScienceParkClose({
      T, root, hk,
      groups: { gEgg, gLakeside, gHarbour, gAmph, gAmphInner, gGround, gProm, gNight },
      mats: {
        matGoldenEgg, matWhiteSteel, matOffWhiteConc, matSilverAlum, matDarkAlum,
        matCharcoalClad, matPTFE, matStainless, matDarkGranite, matGraniteLight,
        matTimber, matGlass, matDarkGlass, matGreenGlass, matLakeWater, matHarbourWater,
        matShrub, matGlowGold, matGlowWarm, matGlowCool, matGlowCyan, matGoldReflect,
        matNightOfficeWarm, matNightOfficeCool,
      },
      constants: { EGG_POS, EGG_YAW, EGG_PITCH, AMPH_X, AMPH_Z, lawnCX, lawnCZ },
      addBox, addCyl, flushBatches,
    });
    flushBatches();
  }

  // -------------------------------------------------------------------------
  // 9. DEDICATED VIEWER CAMERAS & GLEAMING REFLECTED NIGHT MODE
  // -------------------------------------------------------------------------
  const views = {
    egg: {
      target: [-1.8, 12.2, 10.5],
      theta: 0.05,
      phi: 1.49,
      distance: 56.0,
      fieldOfView: 52,
      note: "議事廣場橢圓草坪、不鏽鋼葉蝶雕塑與高錕會議中心「金蛋」，左右為尚湖樓及浚湖樓傾斜白格柵翼",
    },
    lake: {
      target: [2.0, 12.4, -5.0],
      theta: 2.86,
      phi: 1.44,
      distance: 64.0,
      fieldOfView: 48,
      note: "中央湖倒影池、噴泉與高錕會議中心「金蛋」東北懸挑端及六根斜撐巨柱",
    },
    promenade: {
      target: [107.0, 7.0, -106.0],
      theta: 2.98,
      phi: 1.47,
      distance: 54.0,
      fieldOfView: 54,
      note: "白石角海濱長廊單車徑、反光碟燈柱與白色空間桁架張拉膜露天劇場",
    },
    lakeside: {
      target: [28.0, 14.5, -14.0],
      theta: 2.52,
      phi: 1.41,
      distance: 58.0,
      fieldOfView: 48,
      note: "尚湖樓（8W）波浪形湖畔雨棚、玻璃連廊天橋與高錕會議中心「金蛋」",
    },
    plaza: {
      target: [-2.0, 12.2, -18.0],
      theta: 3.10,
      phi: 1.46,
      distance: 94.0,
      fieldOfView: 48,
      note: "海濱大樓一座（12E）與二座（16E）之間中軸廣場望向中央湖行人橋及「金蛋」",
    },
    aerial: {
      target: [4.0, 12.0, -40.0],
      theta: 0.48,
      phi: 1.00,
      span: 215,
      frameWidth: 315,
      note: "香港科學園第二期海濱全景：吐露港長廊、中央湖、金蛋、尚湖樓、浚湖樓與露天劇場",
    },
    roofs: {
      target: [6.0, 10.0, -42.0],
      theta: 0.0,
      phi: 0.16,
      span: 280,
      frameWidth: 245,
      note: "正上方鳥瞰平面對照地政總署 Z19 數碼正射影像與 OpenStreetMap 輪廓",
    },
    night: {
      target: [1.2, 12.5, -7.0],
      theta: 2.90,
      phi: 1.46,
      distance: 64.0,
      fieldOfView: 48,
      exposure: 0.92,
      lightScale: [0.32, 0.35, 0.46],
      note: "高錕會議中心「金蛋」暖金泛光、中央湖倒影波光與海濱大樓夜景",
    },
  };

  root.userData.detailViews = views;
  root.userData.setPreviewView = (id) => {
    const night = id === "night";
    gNight.visible = night;
    hk.strength.value = night ? 0.14 : 1.0;
    matLakeWater.color.set(night ? "#2b424a" : "#9bc0c4");
    matHarbourWater.color.set(night ? "#1d303f" : "#6d98b0");
    matGoldenEgg.emissive.set(night ? "#9e7024" : "#000000");
    matGoldenEgg.emissiveIntensity = night ? 0.72 : 0.0;
    closeHooks?.setNight?.(night);
  };

  hk.finish();
  return root;
};
