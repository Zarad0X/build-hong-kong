// Sha Tin Racecourse (沙田馬場) — 1:1 OpenStreetMap + LandsD Z17/Z19 coordinate frame.
// Origin: [114.205967, 22.402244], heading: +132.57 deg (+Z faces 313 deg NW Tai Po Road / Parade Ring pylons)
// Internal survey frame (rotated PI + offset OX/OZ):
//   +X = NE along Grandstand I / Home Straight
//   +Y = Up (metres)
//   +Z = SE across Turf Track, All-Weather Track, Diamond Vision & Penfold Park toward Shing Mun River
//   -Z = NW behind Grandstand I toward Covered Parade Ring, Cable-Stayed Pylons & Tai Po Road
window.buildShatinRacecourse = function (detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "shatin_racecourse";
  const far = detail === "map";
  const atlas = detail === "mapExterior";
  const hk = window.makeHKFinishes(root, detail);
  const rand = hk.rng(19781007); // Opened Oct 7, 1978

  const OX = 97.2, OZ = -24.0;
  const gGrandstands = new T.Group(); gGrandstands.name = "shatin_grandstands";
  const gParade = new T.Group(); gParade.name = "shatin_parade_ring";
  const gScoreboards = new T.Group(); gScoreboards.name = "shatin_finish_and_tote";
  const gTracks = new T.Group(); gTracks.name = "shatin_tracks_and_infield";
  const gPenfold = new T.Group(); gPenfold.name = "shatin_penfold_park";
  const gFloods = new T.Group(); gFloods.name = "shatin_floodlights";
  const gNight = new T.Group(); gNight.name = "shatin_night_lights";
  gNight.visible = false;
  [gGrandstands, gParade, gScoreboards, gTracks, gPenfold, gFloods, gNight].forEach((g) => {
    g.rotation.y = Math.PI;
    g.position.set(OX, 0, OZ);
  });
  root.add(gGrandstands, gParade, gScoreboards, gTracks, gPenfold, gFloods, gNight);

  // -------------------------------------------------------------------------
  // 1. Shared Architectural & Landscape Materials (calibrated to dated photos)
  // -------------------------------------------------------------------------
  // Weathered warm-grey HK formwork concrete (upgraded with tie-rods & streaks in close)
  const texConcFormwork = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(197804);
    c.fillStyle = "#c2c5be"; c.fillRect(0, 0, w, h);
    for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
      const v = 0.94 + r() * 0.11;
      c.fillStyle = `rgb(${Math.round(192 * v)},${Math.round(195 * v)},${Math.round(188 * v)})`;
      c.fillRect(col * 64 + 1, row * 64 + 1, 62, 62);
      c.fillStyle = "rgba(88,92,88,0.32)";
      c.fillRect(col * 64, row * 64, 64, 1.5); c.fillRect(col * 64, row * 64, 1.5, 64);
    }
    for (let i = 0; i < 900; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(255,254,248,0.06)" : "rgba(52,56,52,0.07)";
      c.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3);
    }
  });
  texConcFormwork.wrapS = texConcFormwork.wrapT = T.RepeatWrapping;
  texConcFormwork.repeat.set(3, 2);

  const matConcWhite = new T.MeshStandardMaterial({ color: "#d1d4ce", map: texConcFormwork, roughness: 0.80, metalness: 0.04 });
  const matConcLight = new T.MeshStandardMaterial({ color: "#bfc2bb", map: texConcFormwork, roughness: 0.84, metalness: 0.04 });
  const matConcMid = new T.MeshStandardMaterial({ color: "#888f90", roughness: 0.85, metalness: 0.05 });
  const matConcDark = new T.MeshStandardMaterial({ color: "#4a5256", roughness: 0.86, metalness: 0.06 });
  const matSaddleStone = new T.MeshStandardMaterial({ color: "#765446", roughness: 0.86, metalness: 0.03 });
  const matStableBrick = new T.MeshStandardMaterial({ color: "#8e5c4a", roughness: 0.86, metalness: 0.03 });
  // Stacked granite rip-rap shoreline texture (12.jpg, 17.jpg)
  const texGraniteRiprap = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(20101122);
    c.fillStyle = "#4d4a44";
    c.fillRect(0, 0, w, h);
    for (let row = 0; row < 12; row++) {
      let x = (row % 2) * -12;
      while (x < w) {
        const bw = 18 + r() * 18, bh = h / 12 - 2;
        const tone = 0.72 + r() * 0.52;
        const warm = r() < 0.45 ? 10 : -4;
        c.fillStyle = `rgb(${Math.round((118 + warm) * tone)},${Math.round((112 + warm * 0.6) * tone)},${Math.round(100 * tone)})`;
        c.beginPath();
        c.roundRect(x + 1, row * (h / 12) + 1, bw - 2, bh, 4);
        c.fill();
        c.strokeStyle = "rgba(28,26,22,0.55)";
        c.lineWidth = 1.5;
        c.stroke();
        x += bw;
      }
    }
  });
  texGraniteRiprap.wrapS = texGraniteRiprap.wrapT = T.RepeatWrapping;
  const matStoneBank = new T.MeshStandardMaterial({ map: texGraniteRiprap, roughness: 0.90, metalness: 0.03 });
  const matCanopyRoof = new T.MeshStandardMaterial({ color: "#8e9ca0", roughness: 0.52, metalness: 0.34 });
  // Shaded architectural cool-grey soffit & deep box recess shadow materials (weathered formwork concrete!)
  const matCanopySoffit = new T.MeshStandardMaterial({ color: "#5e686e", map: texConcFormwork, roughness: 0.76, metalness: 0.14 });
  const matDeckShadow = new T.MeshStandardMaterial({ color: "#3d464c", map: texConcFormwork, roughness: 0.86, metalness: 0.05 });
  const matCanopySteel = new T.MeshStandardMaterial({ color: "#e0e5e6", roughness: 0.34, metalness: 0.46 });
  const matConcourseRoof = new T.MeshStandardMaterial({ color: "#c2cbcc", roughness: 0.56, metalness: 0.28 });

  // Architectural glass: sky-reflective tinted curtain wall with realistic depth & reflections (02.jpg, 05.jpg, 06.jpg)
  const matGlass = new T.MeshStandardMaterial({
    color: "#2a4554", roughness: 0.12, metalness: 0.32,
    transparent: !far, opacity: far ? 1.0 : 0.64, depthWrite: far,
  });
  const matDarkGlass = new T.MeshStandardMaterial({
    color: "#1e3442", roughness: 0.14, metalness: 0.34,
    transparent: !far, opacity: far ? 1.0 : 0.70, depthWrite: far,
  });
  const matParadeGlass = new T.MeshStandardMaterial({
    color: "#36545d", roughness: 0.14, metalness: 0.36,
    transparent: !far, opacity: far ? 1.0 : 0.76, depthWrite: far,
  });
  const matInteriorCeil = new T.MeshStandardMaterial({ color: "#dbd1bc", roughness: 0.82, metalness: 0.02 });
  const matInteriorWall = new T.MeshStandardMaterial({ color: "#525b60", roughness: 0.88, metalness: 0.02 });
  const matPrBalcBack = new T.MeshStandardMaterial({ color: "#828b8d", roughness: 0.80, metalness: 0.05 });

  // Compact far PTFE chevron membrane (upgraded to ultra-crisp 1024x2048 42-bay steel lattice in close!)
  const texMembrane = hk.canvas(256, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, "#cbd4d4"); g.addColorStop(0.5, "#fbfbf6"); g.addColorStop(1, "#cbd4d4");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(48,58,64,0.82)"; c.lineWidth = 2;
    for (let i = 0; i <= 28; i++) {
      const y = (i / 28) * h;
      c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
    }
    for (const xf of [0.02, 0.5, 0.98]) { c.beginPath(); c.moveTo(xf * w, 0); c.lineTo(xf * w, h); c.stroke(); }
  });
  texMembrane.wrapS = texMembrane.wrapT = T.ClampToEdgeWrapping;
  const matMembrane = new T.MeshStandardMaterial({
    map: texMembrane,
    emissiveMap: texMembrane,
    emissive: "#edf3ef",
    emissiveIntensity: 0.16,
    roughness: 0.42,
    metalness: 0.08,
  });

  // Photovoltaic rooftop solar panel array texture
  const texSolar = hk.canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#19293d";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#5a728c";
    c.lineWidth = 2;
    for (let x = 0; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.strokeStyle = "rgba(140,180,220,0.18)";
    c.lineWidth = 1;
    for (let y = 16; y < h; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  texSolar.wrapS = texSolar.wrapT = T.RepeatWrapping;
  texSolar.repeat.set(6, 2);
  const matSolar = new T.MeshStandardMaterial({ map: texSolar, roughness: 0.28, metalness: 0.50 });

  // Seamless matte slate-teal concrete public forecourt (muted tone calibrated to 06.jpg & 15.jpg)
  const texApronTeal = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(20140601);
    c.fillStyle = "#2d5a64";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) {
      const gx = r() * w, gy = r() * h, rad = 18 + r() * 44;
      const g = c.createRadialGradient(gx, gy, 2, gx, gy, rad);
      g.addColorStop(0, r() < 0.5 ? "rgba(92,142,150,0.10)" : "rgba(22,50,58,0.12)");
      g.addColorStop(1, "rgba(45,90,100,0)");
      c.fillStyle = g;
      c.fillRect(gx - rad, gy - rad, rad * 2, rad * 2);
    }
    for (let i = 0; i < 2800; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(210,232,235,0.03)" : "rgba(14,36,42,0.04)";
      c.fillRect(r() * w, r() * h, 3 + r() * 6, 3 + r() * 6);
    }
    c.strokeStyle = "rgba(20,46,52,0.12)";
    c.lineWidth = 1;
    c.beginPath(); c.moveTo(0, 128); c.lineTo(w, 128); c.stroke();
  });
  texApronTeal.wrapS = texApronTeal.wrapT = T.RepeatWrapping;
  texApronTeal.repeat.set(16, 2);
  const matApronTeal = new T.MeshStandardMaterial({ map: texApronTeal, roughness: 0.84, metalness: 0.03 });

  // Smooth dark-grey trackside promenade concrete band (06.jpg, 15.jpg)
  const matPromWalk = new T.MeshStandardMaterial({ color: "#586268", map: texConcFormwork, roughness: 0.88, metalness: 0.02 });

  // Textured red-brick Winners' Plaza & terracotta-red rubberized Parade Ring walking ring
  const texRedBrick = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(7711);
    c.fillStyle = "#8a483c";
    c.fillRect(0, 0, w, h);
    for (let row = 0; row < 16; row++) {
      for (let col = 0; col < 8; col++) {
        const bx = col * 32 + (row % 2) * 16 - 16;
        const by = row * 16;
        const v = 0.88 + r() * 0.24;
        c.fillStyle = `rgb(${Math.round(146 * v)},${Math.round(74 * v)},${Math.round(62 * v)})`;
        c.fillRect(bx + 1, by + 1, 30, 14);
      }
    }
  });
  texRedBrick.wrapS = texRedBrick.wrapT = T.RepeatWrapping;
  texRedBrick.repeat.set(16, 10);
  const matRedBrick = new T.MeshStandardMaterial({ map: texRedBrick, roughness: 0.86, metalness: 0.02 });

  const texWalkRed = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(5512);
    c.fillStyle = "#893b30";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 3600; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(210,130,108,0.08)" : "rgba(62,22,16,0.10)";
      c.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3);
    }
  });
  texWalkRed.wrapS = texWalkRed.wrapT = T.RepeatWrapping;
  texWalkRed.repeat.set(12, 12);
  const matWalkRed = new T.MeshStandardMaterial({ map: texWalkRed, roughness: 0.84, metalness: 0.02 });

  // Weathered asphalt texture (used in map; enhanced with HK_PROPS.roadside asphalt in close!)
  const texAsphalt = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(9012);
    c.fillStyle = "#4d5256";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4200; i++) {
      const k = 58 + Math.floor(r() * 44);
      c.fillStyle = `rgba(${k},${k + 2},${k + 4},0.28)`;
      c.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 4);
    }
  });
  texAsphalt.wrapS = texAsphalt.wrapT = T.RepeatWrapping;
  texAsphalt.repeat.set(18, 12);
  const matAsphalt = new T.MeshStandardMaterial({ map: texAsphalt, roughness: 0.92, metalness: 0.0 });

  // Textured warm cream-ochre park paths & equestrian sand arenas (bright readable paths per 10.jpg!)
  const texPathPaver = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(3344);
    c.fillStyle = "#cec2ae";
    c.fillRect(0, 0, w, h);
    for (let row = 0; row < 16; row++) {
      for (let col = 0; col < 8; col++) {
        const bx = col * 32 + (row % 2) * 16 - 16, by = row * 16;
        const v = 0.90 + r() * 0.18;
        c.fillStyle = `rgb(${Math.round(206 * v)},${Math.round(192 * v)},${Math.round(172 * v)})`;
        c.fillRect(bx + 1, by + 1, 30, 14);
      }
    }
  });
  texPathPaver.wrapS = texPathPaver.wrapT = T.RepeatWrapping;
  texPathPaver.repeat.set(12, 12);
  const matPathCream = new T.MeshStandardMaterial({ map: texPathPaver, roughness: 0.90, metalness: 0.0 });

  const texArenaSand = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(8821);
    c.fillStyle = "#c2b193";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 36; i++) {
      c.fillStyle = i % 2 === 0 ? "rgba(232,216,184,0.16)" : "rgba(128,108,82,0.16)";
      c.fillRect(0, (i / 36) * h, w, h / 36);
    }
    for (let i = 0; i < 3600; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(238,224,196,0.16)" : "rgba(116,98,74,0.16)";
      c.fillRect(r() * w, r() * h, 2, 2);
    }
  });
  texArenaSand.wrapS = texArenaSand.wrapT = T.RepeatWrapping;
  texArenaSand.repeat.set(8, 8);
  const matArenaSand = new T.MeshStandardMaterial({ map: texArenaSand, roughness: 0.94, metalness: 0.0 });

  // Trim, rails, seats, gazebos, hedges & glow materials
  const matRailWhite = new T.MeshStandardMaterial({ color: "#f1f4f3", roughness: 0.44, metalness: 0.10 });
  const matSteelGrey = new T.MeshStandardMaterial({ color: "#8c999f", roughness: 0.36, metalness: 0.54 });
  const matPatrolGreen = new T.MeshStandardMaterial({ color: "#214232", roughness: 0.54, metalness: 0.34 });
  const matYellowArch = new T.MeshStandardMaterial({ color: "#f2c324", roughness: 0.36, metalness: 0.14 });
  const matHkjcNavy = new T.MeshStandardMaterial({ color: "#173268", roughness: 0.44, metalness: 0.12 });
  const matSeatBlue = new T.MeshStandardMaterial({ color: "#183862", roughness: 0.56, metalness: 0.10 });
  const matSeatTaupe = new T.MeshStandardMaterial({ color: "#6c5d56", roughness: 0.64, metalness: 0.06 });
  const matSeatYellow = new T.MeshStandardMaterial({ color: "#e0b72b", roughness: 0.56, metalness: 0.06 });
  const matGazeboTile = new T.MeshStandardMaterial({ color: "#d4a226", roughness: 0.44, metalness: 0.14 });
  const matGazeboRed = new T.MeshStandardMaterial({ color: "#8d2c24", roughness: 0.62, metalness: 0.06 });
  const matBark = new T.MeshStandardMaterial({ color: "#584838", roughness: 0.92, metalness: 0.0 });
  const matFoliageFar = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 0.90, metalness: 0.0, vertexColors: true });
  const matGlowWarm = new T.MeshBasicMaterial({ color: "#ffe7ae", toneMapped: false });
  const matGlowFlood = new T.MeshBasicMaterial({ color: "#f2f8ff", toneMapped: false });

  const texHedge = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(4433);
    c.fillStyle = "#2b5224";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 3200; i++) {
      const k = r();
      c.fillStyle = k < 0.35 ? "#1e3d19" : (k < 0.72 ? "#37642b" : "#4d7d34");
      c.fillRect(r() * w, r() * h, 3 + r() * 4, 3 + r() * 4);
    }
  });
  texHedge.wrapS = texHedge.wrapT = T.RepeatWrapping;
  texHedge.repeat.set(96, 2);
  const matHedge = new T.MeshStandardMaterial({ map: texHedge, roughness: 0.90, metalness: 0.0 });

  // Apply makeHKFinishes & custom world-space metric shaders (zero flat single colors!)
  hk.weathered(matConcWhite, 2.2, 5.0);
  hk.weathered(matConcLight, 2.0, 4.6);
  hk.masonry(matConcMid, 2.4, 1.2, 0);
  hk.weathered(matConcDark, 1.5, 3.2);
  hk.weathered(matDeckShadow, 1.8, 3.6);
  hk.masonry(matSaddleStone, 1.25, 0.72, 1);
  hk.masonry(matStableBrick, 0.85, 0.42, 1);
  hk.tiles(matGazeboTile, 0.24, 0.28);
  hk.satin(matCanopySteel, 0.28);
  hk.satin(matSteelGrey, 0.36);
  hk.satin(matYellowArch, 0.26);
  hk.glass("shatin_grandstand_glass", matGlass, 0.54, 34, 2.2);
  hk.glass("shatin_box_glass", matDarkGlass, 0.50, 26, 1.8);
  hk.glass("shatin_parade_glass", matParadeGlass, 0.56, 22, 1.6);

  // 1. Natural Weathered Olive-Grass Turf Track (desaturated organic subtropical grass, subtle broken-up wear)
  const texTurf = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(20231210);
    c.fillStyle = "#404b24"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) {
      const y0 = (i / 8) * h + (r() - 0.5) * 6, laneH = h / 8 + 4;
      const g = c.createLinearGradient(0, y0, 0, y0 + laneH);
      const col = i % 2 === 0 ? "rgba(78,90,44,0.22)" : "rgba(38,48,20,0.20)";
      g.addColorStop(0, "rgba(64,75,36,0)"); g.addColorStop(0.22, col); g.addColorStop(0.78, col); g.addColorStop(1, "rgba(64,75,36,0)");
      c.fillStyle = g; c.fillRect(0, y0, w, laneH);
    }
    for (let i = 0; i < 65; i++) {
      const gx = r() * w, gy = r() * h, rx = 28 + r() * 90, ry = 14 + r() * 34;
      const g = c.createRadialGradient(gx, gy, 2, gx, gy, rx);
      g.addColorStop(0, r() < 0.48 ? "rgba(104,104,50,0.22)" : "rgba(34,44,18,0.24)");
      g.addColorStop(1, "rgba(64,75,36,0)");
      c.save(); c.translate(gx, gy); c.scale(1, ry / rx); c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore();
    }
    for (let i = 0; i < 36; i++) { c.fillStyle = "rgba(110,98,54,0.10)"; c.fillRect(r() * w, r() * 72, 24 + r() * 68, 2 + r() * 5); }
    for (let i = 0; i < 7500; i++) { c.fillStyle = r() < 0.45 ? "rgba(124,132,72,0.10)" : "rgba(22,30,12,0.14)"; c.fillRect(r() * w, r() * h, 2 + r() * 7, 1 + r() * 2); }
  });
  texTurf.wrapS = texTurf.wrapT = T.RepeatWrapping;
  const matTurf = new T.MeshStandardMaterial({ map: texTurf, roughness: 0.93, metalness: 0.0 });

  const texParadeLawn = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(201406);
    c.fillStyle = "#295c32"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 3600; i++) { c.fillStyle = r() < 0.48 ? "rgba(110,152,96,0.06)" : "rgba(16,44,20,0.08)"; c.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3); }
  });
  texParadeLawn.wrapS = texParadeLawn.wrapT = T.RepeatWrapping; texParadeLawn.repeat.set(8, 5);
  const matParadeLawn = new T.MeshStandardMaterial({ map: texParadeLawn, roughness: 0.90, metalness: 0.0 });

  // 2. Natural Cool Dark Ash-Brown Raked-Sand All-Weather Track (longitudinal harrow grooves & damp/dry variation; 10.jpg, 16.jpg!)
  const texDirt = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(20060722);
    c.fillStyle = "#312e2d"; c.fillRect(0, 0, w, h);
    // Broad longitudinal racing-lane moisture & rail-side compaction bands (darker watered middle, slightly lighter dusty margins)
    const laneG = c.createLinearGradient(0, 0, 0, h);
    laneG.addColorStop(0.00, "rgba(88,82,78,0.42)");
    laneG.addColorStop(0.14, "rgba(48,45,44,0.22)");
    laneG.addColorStop(0.42, "rgba(24,23,24,0.36)");
    laneG.addColorStop(0.72, "rgba(42,39,38,0.24)");
    laneG.addColorStop(0.90, "rgba(78,72,69,0.34)");
    laneG.addColorStop(1.00, "rgba(92,86,82,0.42)");
    c.fillStyle = laneG; c.fillRect(0, 0, w, h);
    // Fine longitudinal harrow furrows along racing direction u (72 tracks across 22.8 m width)
    for (let i = 0; i < 72; i++) {
      const y = (i / 72) * h + (r() - 0.5) * 1.6;
      const d = (r() - 0.5) * 20;
      c.fillStyle = `rgba(${Math.round(58 + d)},${Math.round(53 + d * 0.94)},${Math.round(51 + d * 0.90)},0.40)`;
      c.fillRect(0, y, w, h / 72 * 0.65);
      c.fillStyle = "rgba(18,17,18,0.30)";
      c.fillRect(0, y + h / 72 * 0.58, w, 1.4);
    }
    // Elongated longitudinal damp/dry harrowing & watering streaks (gives organic macro tone variation matching 10.jpg & 16.jpg!)
    for (let i = 0; i < 95; i++) {
      const gx = r() * w, gy = r() * h, rx = 44 + r() * 120, ry = 5 + r() * 16;
      const g = c.createRadialGradient(gx, gy, 1, gx, gy, rx);
      g.addColorStop(0, r() < 0.46 ? "rgba(92,85,80,0.32)" : "rgba(14,14,16,0.40)");
      g.addColorStop(1, "rgba(49,46,45,0)");
      c.save(); c.translate(gx, gy); c.scale(1, ry / rx); c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore();
    }
    // Crisp fine raked sand-pebble speckle (1-2 px, zero coarse blocks!)
    for (let i = 0; i < 16000; i++) {
      c.fillStyle = r() < 0.45 ? "rgba(128,120,114,0.16)" : "rgba(16,15,16,0.24)";
      c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 1.2);
    }
  });
  texDirt.wrapS = texDirt.wrapT = T.RepeatWrapping;
  const matAWT = new T.MeshStandardMaterial({ map: texDirt, roughness: 0.96, metalness: 0.0 });

  const texInnerTrack = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(198501);
    c.fillStyle = "#625345"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 18; i++) { c.fillStyle = i % 2 === 0 ? "rgba(146,128,108,0.12)" : "rgba(48,38,30,0.14)"; c.fillRect(0, (i / 18) * h, w, h / 18); }
    for (let i = 0; i < 3200; i++) { c.fillStyle = r() < 0.5 ? "rgba(168,150,128,0.14)" : "rgba(44,36,28,0.16)"; c.fillRect(r() * w, r() * h, 2, 2); }
  });
  texInnerTrack.wrapS = texInnerTrack.wrapT = T.RepeatWrapping;
  const matInnerTrack = new T.MeshStandardMaterial({ map: texInnerTrack, roughness: 0.95, metalness: 0.0 });

  // 3. Natural Muted Subtropical Penfold Park Meadow Grass
  const texMeadow = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(20090502);
    c.fillStyle = "#334b25"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) {
      const gx = r() * w, gy = r() * h, rad = 22 + r() * 82, g = c.createRadialGradient(gx, gy, 2, gx, gy, rad), k = r();
      g.addColorStop(0, k < 0.42 ? "rgba(86,100,52,0.24)" : (k < 0.78 ? "rgba(24,44,18,0.28)" : "rgba(104,96,58,0.16)"));
      g.addColorStop(1, "rgba(51,75,37,0)");
      c.fillStyle = g; c.fillRect(gx - rad, gy - rad, rad * 2, rad * 2);
    }
    for (let i = 0; i < 6500; i++) { c.fillStyle = r() < 0.45 ? "rgba(106,120,66,0.10)" : "rgba(18,34,14,0.14)"; c.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3); }
  });
  texMeadow.wrapS = texMeadow.wrapT = T.RepeatWrapping;
  const matInfieldLawn = new T.MeshStandardMaterial({ map: texMeadow, roughness: 0.94, metalness: 0.0 });
  const matPenfoldTerrain = matInfieldLawn.clone();
  matPenfoldTerrain.vertexColors = true;

  function makeFadeMat(baseMat) {
    const m = baseMat.clone();
    m.vertexColors = true; m.transparent = true; m.depthWrite = false; m.polygonOffset = true; m.polygonOffsetFactor = 1;
    return m;
  }
  const matMeadowFade = makeFadeMat(matInfieldLawn);
  const matTurfFade = makeFadeMat(matTurf);
  const matAsphaltFade = makeFadeMat(matAsphalt);
  const matPromFade = makeFadeMat(matPromWalk);

  // 4. Penfold Park Mirror-Reflective Deep Olive-Brown Pond Water (metric ripple reflection shader attached in close!)
  const texLakeWater = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(201011), g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#242c1c"); g.addColorStop(0.5, "#323b26"); g.addColorStop(1, "#1e2618");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 56; i++) { c.fillStyle = i % 2 === 0 ? "rgba(130,144,116,0.06)" : "rgba(18,22,14,0.08)"; c.fillRect(0, (i / 56) * h, w, 2); }
    for (let i = 0; i < 900; i++) { c.fillStyle = "rgba(74,82,56,0.07)"; c.fillRect(r() * w, r() * h, 10, 2); }
  });
  texLakeWater.wrapS = texLakeWater.wrapT = T.RepeatWrapping; texLakeWater.repeat.set(0.12, 0.12);
  const matLakeWater = new T.MeshStandardMaterial({ map: texLakeWater, color: "#68725a", roughness: 0.08, metalness: 0.30 });

  // Reusable HKJC Blue-and-Gold Circular Medallion painter (permanent racecourse crest)
  function paintHkjcEmblem(c, cx, cy, r) {
    c.save();
    c.beginPath();
    c.arc(cx, cy, r, 0, Math.PI * 2);
    c.fillStyle = "#18336b";
    c.fill();
    c.lineWidth = r * 0.07;
    c.strokeStyle = "#e8c436";
    c.stroke();
    c.strokeStyle = "#f0cb38";
    c.lineWidth = r * 0.11;
    c.lineCap = "round";
    c.beginPath();
    c.arc(cx, cy, r * 0.62, Math.PI * 0.22, Math.PI * 1.78, false);
    c.stroke();
    c.beginPath();
    c.moveTo(cx, cy - r * 0.66);
    c.lineTo(cx, cy + r * 0.66);
    c.moveTo(cx - r * 0.56, cy);
    c.lineTo(cx + r * 0.56, cy);
    c.stroke();
    c.lineWidth = r * 0.08;
    c.beginPath();
    c.arc(cx, cy, r * 0.30, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  }

  // Lightweight far-tier screen placeholder (upgraded to 3 unique high-res LED canvases in close/shatin-racecourse-close.js!)
  const texToteFar = hk.canvas(256, 64, (c, w, h) => {
    c.fillStyle = "#0a101b"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#3f8632"; c.fillRect(4, 16, 174, 44);
    c.fillStyle = "#2640c4"; c.fillRect(184, 4, 68, 14);
    c.fillStyle = "#4df25e"; c.fillRect(198, 22, 18, 8);
    c.fillStyle = "#ff3b2f"; c.fillRect(198, 34, 18, 8);
  });
  const matToteScreen = new T.MeshStandardMaterial({
    map: texToteFar, emissiveMap: texToteFar, emissive: "#ffffff",
    emissiveIntensity: 0.44, roughness: 0.30, metalness: 0.08,
  });
  const matSecScreen = matToteScreen;
  const matParadeScreen = matToteScreen;

  // Circular HKJC Medallion texture (Diamond Vision cheeks, Parade Ring grass, Winning Post)
  const texHkjcMedallion = hk.canvas(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    paintHkjcEmblem(c, w / 2, h / 2, w * 0.46);
  });
  const matHkjcMedallion = new T.MeshStandardMaterial({
    map: texHkjcMedallion,
    transparent: true,
    alphaTest: 0.45,
    roughness: 0.42,
    metalness: 0.14,
  });

  // Permanent Navy HKJC Banner ("香港賽馬會" / "The Hong Kong Jockey Club" — verbatim in 2014 & 2023 photos!)
  const texHkjcBanner = hk.canvas(1024, 128, (c, w, h) => {
    c.fillStyle = "#163366";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#e8c234";
    c.fillRect(0, h - 7, w, 7);
    paintHkjcEmblem(c, 82, h / 2, 42);
    c.fillStyle = "#f7f9fc";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.font = "bold 46px serif";
    c.fillText("香港賽馬會", 156, h / 2 + 2);
    c.font = "bold 36px sans-serif";
    c.fillText("The Hong Kong Jockey Club", 430, h / 2 + 2);
  });
  const matHkjcBanner = new T.MeshStandardMaterial({ map: texHkjcBanner, roughness: 0.44, metalness: 0.08 });

  // Grandstand I Parade-Ring-facing Subtle Warm-Grey Concrete HKJC Plaque (blended into concrete wall per 02.jpg!)
  const texPrPlaque = hk.canvas(1024, 192, (c, w, h) => {
    c.fillStyle = "#adb1aa";
    c.fillRect(0, 0, w, h);
    // Subtle architectural formwork seam matching wall
    c.strokeStyle = "rgba(82,86,82,0.28)";
    c.lineWidth = 3;
    c.strokeRect(2, 2, w - 4, h - 4);
    // Low-contrast brushed slate-grey embossed emblem & lettering (per 02.jpg!)
    c.save();
    c.globalAlpha = 0.78;
    paintHkjcEmblem(c, 134, h / 2, 46);
    c.restore();
    c.fillStyle = "#4c5864";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.font = "bold 50px serif";
    c.fillText("香港賽馬會", 214, h * 0.40);
    c.font = "bold 30px sans-serif";
    c.fillText("The Hong Kong Jockey Club", 214, h * 0.72);
  });
  const matPrPlaque = new T.MeshStandardMaterial({ map: texPrPlaque, roughness: 0.76, metalness: 0.05 });

  // Compact far porthole gallery & rear facade textures (upgraded to high-res mullioned panes & ovals in close!)
  const texPortholeWall = hk.canvas(512, 80, (c, w, h) => {
    c.fillStyle = "#d5d8d2"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#a6aba6"; c.fillRect(0, 0, w, 5); c.fillRect(0, h - 5, w, 5);
    for (const cx of [32, 92, 152, 212, 272, 332, 392]) {
      c.beginPath(); c.arc(cx, h / 2, 20, 0, Math.PI * 2); c.fillStyle = "#22343e"; c.fill();
    }
    c.beginPath(); c.roundRect(432, 20, 68, 40, 20); c.fillStyle = "#22343e"; c.fill();
  });
  texPortholeWall.wrapS = T.RepeatWrapping;
  texPortholeWall.repeat.set(6.8, 1);
  const matPortholeWall = new T.MeshStandardMaterial({ map: texPortholeWall, roughness: 0.72, metalness: 0.08 });

  const texRearFacade = hk.canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#babeb7"; c.fillRect(0, 0, w, h);
    const fh = h / 5;
    for (let f = 0; f < 5; f++) {
      const y = f * fh;
      c.fillStyle = "#2a4150"; c.fillRect(0, y + fh * 0.42, w, fh * 0.52);
      c.fillStyle = "#7a868c";
      for (let m = 0; m < 12; m++) c.fillRect(m * (w / 12), y + fh * 0.42, 2, fh * 0.52);
    }
    c.fillStyle = "#a8aca6"; c.fillRect(0, 0, 7, h); c.fillRect(w * 0.5 - 3, 0, 7, h);
  });
  texRearFacade.wrapS = texRearFacade.wrapT = T.RepeatWrapping;
  texRearFacade.repeat.set(8, 1);
  const matRearFacade = new T.MeshStandardMaterial({ map: texRearFacade, roughness: 0.42, metalness: 0.24 });

  const texEndFacade = texRearFacade.clone();
  texEndFacade.needsUpdate = true;
  texEndFacade.repeat.set(2.2, 1);
  const matEndFacade = new T.MeshStandardMaterial({ map: texEndFacade, roughness: 0.44, metalness: 0.24 });

  // -------------------------------------------------------------------------
  // 2. Shared Geometry & Helper Builders
  // -------------------------------------------------------------------------
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 12);
  const openCyl = new T.CylinderGeometry(0.72, 1.0, 1, 10, 1, true); // tapered open-ended floodlight mast (zero horizontal cap!)

  function addBox(parent, sx, sy, sz, x, y, z, mat, ry = 0) {
    const m = new T.Mesh(unitBox, mat);
    m.scale.set(sx, sy, sz);
    m.position.set(x, y, z);
    if (ry) m.rotation.y = ry;
    parent.add(m);
    return m;
  }

  function makePolygonSlab(pts, yTop, thickness, mat, uvScale = 0.05) {
    const shape = new T.Shape();
    pts.forEach(([x, z], i) => {
      if (i === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();
    let geo;
    if (thickness > 0.01) {
      geo = new T.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
      geo.rotateX(-Math.PI / 2);
      geo.translate(0, yTop - thickness, 0);
    } else {
      geo = new T.ShapeGeometry(shape);
      geo.rotateX(-Math.PI / 2);
      geo.translate(0, yTop, 0);
    }
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (uv) {
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(i, pos.getX(i) * uvScale, pos.getZ(i) * uvScale);
      }
      uv.needsUpdate = true;
    }
    return new T.Mesh(geo, mat);
  }

  // Smooth Catmull-Rom closed loop sampler in XZ
  function sampleClosedLoop(pts, totalSteps) {
    const curve = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, "centripetal", 0.5);
    return curve.getSpacedPoints(totalSteps).slice(0, totalSteps);
  }

  // Flat ribbon track around a closed XZ centerline loop
  function makeTrackRibbon(loopPts, halfWidth, y, mat) {
    const n = loopPts.length;
    const positions = [], uvs = [], indices = [];
    let dist = 0;
    for (let i = 0; i <= n; i++) {
      const pPrev = loopPts[(i - 1 + n) % n];
      const pCur = loopPts[i % n];
      const pNext = loopPts[(i + 1) % n];
      if (i > 0) dist += pCur.distanceTo(pPrev);
      const tx = pNext.x - pPrev.x, tz = pNext.z - pPrev.z;
      const len = Math.hypot(tx, tz) || 1;
      const nx = -tz / len, nz = tx / len;
      positions.push(pCur.x - nx * halfWidth, y, pCur.z - nz * halfWidth);
      positions.push(pCur.x + nx * halfWidth, y, pCur.z + nz * halfWidth);
      const u = dist / 24.0;
      uvs.push(u, 0, u, 1);
      if (i < n) {
        const b = i * 2;
        indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    if (geo.attributes.normal.getY(0) < 0) {
      for (let i = 0; i < indices.length; i += 3) {
        const tmp = indices[i + 1]; indices[i + 1] = indices[i + 2]; indices[i + 2] = tmp;
      }
      geo.setIndex(indices);
      geo.computeVertexNormals();
    }
    return new T.Mesh(geo, mat);
  }

  // Continuous white PVC running rail beam along a closed XZ centerline loop
  function makeContinuousRail(loopPts, offset, yTop, height, thickness, mat) {
    const n = loopPts.length;
    const positions = [], indices = [];
    const yBot = yTop - height, hT = thickness * 0.5;
    for (let i = 0; i <= n; i++) {
      const pPrev = loopPts[(i - 1 + n) % n];
      const pCur = loopPts[i % n];
      const pNext = loopPts[(i + 1) % n];
      const tx = pNext.x - pPrev.x, tz = pNext.z - pPrev.z;
      const len = Math.hypot(tx, tz) || 1;
      const nx = -tz / len, nz = tx / len;
      const cx = pCur.x + nx * offset, cz = pCur.z + nz * offset;
      positions.push(
        cx - nx * hT, yBot, cz - nz * hT,
        cx + nx * hT, yBot, cz + nz * hT,
        cx + nx * hT, yTop, cz + nz * hT,
        cx - nx * hT, yTop, cz - nz * hT
      );
      if (i < n) {
        const a = i * 4, b = (i + 1) * 4;
        indices.push(
          a + 1, b + 1, b + 2, a + 1, b + 2, a + 2,
          a + 3, b + 3, b + 0, a + 3, b + 0, a + 0,
          a + 2, b + 2, b + 3, a + 2, b + 3, a + 3
        );
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return new T.Mesh(geo, mat);
  }

  // 3D beveled sloping stone rip-rap embankment around Penfold Park lakes using local outward edge normals (handles concave bays cleanly! 12.jpg, 17.jpg)
  function makeSlopedStoneBank(pts, innerPad, outerPad, yInner, yOuter, mat) {
    const smoothPts = sampleClosedLoop(pts, far ? 36 : 72);
    const n = smoothPts.length;
    // Determine loop orientation via signed XZ area so outward normal always points OUTSIDE the lake
    let area2 = 0;
    for (let i = 0; i < n; i++) {
      const a = smoothPts[i], b = smoothPts[(i + 1) % n];
      area2 += a.x * b.z - b.x * a.z;
    }
    const outSign = area2 >= 0 ? -1 : 1;
    const pos = [], uvs = [], idx = [];
    let perim = 0;
    for (let i = 0; i <= n; i++) {
      const pPrev = smoothPts[(i - 1 + n) % n], p = smoothPts[i % n], pNext = smoothPts[(i + 1) % n];
      if (i > 0) perim += p.distanceTo(pPrev);
      const tx = pNext.x - pPrev.x, tz = pNext.z - pPrev.z, l = Math.hypot(tx, tz) || 1;
      const ux = (-tz / l) * outSign, uz = (tx / l) * outSign;
      pos.push(p.x + ux * innerPad, yInner, p.z + uz * innerPad);
      pos.push(p.x + ux * outerPad, yOuter, p.z + uz * outerPad);
      pos.push(p.x + ux * (outerPad + 1.0), yOuter - 0.88, p.z + uz * (outerPad + 1.0));
      uvs.push(perim * 0.25, 0, perim * 0.25, 0.75, perim * 0.25, 1.0);
      if (i < n) {
        const a = i * 3, b = (i + 1) * 3;
        idx.push(a, a + 1, b, a + 1, b + 1, b, a + 1, a + 2, b + 1, a + 2, b + 2, b + 1);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    if (geo.attributes.normal.getY(0) < 0) {
      for (let i = 0; i < idx.length; i += 3) {
        const tmp = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = tmp;
      }
      geo.setIndex(idx);
      geo.computeVertexNormals();
    }
    return new T.Mesh(geo, mat);
  }

  const smooth01 = (a, b, x) => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  function pointInPoly(px, pz, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i], [xj, zj] = poly[j];
      if (((zi > pz) !== (zj > pz)) && (px < (xj - xi) * (pz - zi) / ((zj - zi) || 1e-9) + xi)) inside = !inside;
    }
    return inside;
  }

  function distToPoly(px, pz, poly) {
    let best = 1e9;
    for (let i = 0; i < poly.length; i++) {
      const [ax, az] = poly[i], [bx, bz] = poly[(i + 1) % poly.length];
      const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
      const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l2));
      best = Math.min(best, Math.hypot(px - (ax + dx * t), pz - (az + dz * t)));
    }
    return best;
  }

  function expandPoly(poly, pad) {
    const cx = poly.reduce((a, p) => a + p[0], 0) / poly.length;
    const cz = poly.reduce((a, p) => a + p[1], 0) / poly.length;
    return poly.map(([x, z]) => {
      const dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz) || 1;
      return [x + (dx / d) * pad, z + (dz / d) * pad];
    });
  }

  // Zero-thickness subdivided rectangular ground plane with smooth per-vertex RGBA edge fade & slope drop
  function makeFeatheredRect(w, d, segX, segZ, yCenter, yEdge, fades, mat, uvScale = 0.04, renderOrder = 0) {
    const geo = new T.PlaneGeometry(w, d, segX, segZ);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position, uv = geo.attributes.uv;
    const col = new Float32Array(pos.count * 4);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const al = fades.l ? smooth01(0, fades.l, x + w * 0.5) : 1;
      const ar = fades.r ? smooth01(0, fades.r, w * 0.5 - x) : 1;
      const at = fades.t ? smooth01(0, fades.t, z + d * 0.5) : 1;
      const ab = fades.b ? smooth01(0, fades.b, d * 0.5 - z) : 1;
      const a = al * ar * at * ab;
      pos.setY(i, yEdge + (yCenter - yEdge) * Math.min(1, a * 1.45));
      uv.setXY(i, x * uvScale, z * uvScale);
      const tone = 0.84 + 0.16 * a;
      col[i * 4] = tone; col[i * 4 + 1] = tone; col[i * 4 + 2] = tone; col[i * 4 + 3] = a;
    }
    geo.setAttribute("color", new T.Float32BufferAttribute(col, 4));
    geo.computeVertexNormals();
    const m = new T.Mesh(geo, mat);
    if (renderOrder) m.renderOrder = renderOrder;
    return m;
  }

  // Outward-sloping & alpha-fading grass skirt ringing the entire racecourse oval (ZERO hard cut rim!)
  function makeFeatheredLoopSkirt(loopPts, rings, mat, uvScale = 0.015) {
    const n = loopPts.length, m = rings.length;
    const pos = [], uvs = [], col = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const pPrev = loopPts[(i - 1 + n) % n], pCur = loopPts[i % n], pNext = loopPts[(i + 1) % n];
      const tx = pNext.x - pPrev.x, tz = pNext.z - pPrev.z, l = Math.hypot(tx, tz) || 1;
      const nx = -tz / l, nz = tx / l; // -n points OUTWARD from oval
      for (let j = 0; j < m; j++) {
        const [off, y, a, shade] = rings[j];
        const vx = pCur.x + nx * off, vz = pCur.z + nz * off;
        pos.push(vx, y, vz);
        uvs.push(vx * uvScale, vz * uvScale);
        col.push(shade, shade, shade, a);
      }
      if (i < n) {
        for (let j = 0; j < m - 1; j++) {
          const b0 = i * m + j, b1 = (i + 1) * m + j;
          idx.push(b0, b1, b0 + 1, b0 + 1, b1, b1 + 1);
        }
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    geo.setAttribute("color", new T.Float32BufferAttribute(col, 4));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    if (geo.attributes.normal.getY(0) < 0) {
      for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
      geo.setIndex(idx);
      geo.computeVertexNormals();
    }
    const mesh = new T.Mesh(geo, mat);
    mesh.renderOrder = -1;
    return mesh;
  }

  // Zero-thickness curved corridor with smooth per-vertex RGBA end & edge fades (Tai Po Road highway & slopes!)
  function makeFeatheredCorridor(curve, steps, strips, endFade, mat, uvScale = 0.05, renderOrder = 0) {
    const pts = curve.getSpacedPoints(steps);
    const totalLen = curve.getLength();
    const m = strips.length;
    const pos = [], uvs = [], col = [], idx = [];
    let dLen = 0;
    for (let i = 0; i <= steps; i++) {
      const p = pts[i];
      if (i > 0) dLen += p.distanceTo(pts[i - 1]);
      const pPrev = pts[Math.max(0, i - 1)], pNext = pts[Math.min(steps, i + 1)];
      const tx = pNext.x - pPrev.x, tz = pNext.z - pPrev.z, l = Math.hypot(tx, tz) || 1;
      const nx = -tz / l, nz = tx / l; // +n points SE toward racecourse, -n points NW away from racecourse
      const endA = smooth01(0, endFade, dLen) * smooth01(0, endFade, totalLen - dLen);
      for (let j = 0; j < m; j++) {
        const [off, y, latA, shade = 1] = strips[j];
        const vx = p.x + nx * off, vz = p.z + nz * off;
        const a = endA * latA;
        pos.push(vx, -0.04 + (y + 0.04) * Math.min(1, a * 1.4), vz);
        uvs.push(dLen * uvScale, off * uvScale);
        col.push(shade, shade, shade, a);
      }
      if (i < steps) {
        for (let j = 0; j < m - 1; j++) {
          const b0 = i * m + j, b1 = (i + 1) * m + j;
          idx.push(b0, b0 + 1, b1, b0 + 1, b1 + 1, b1);
        }
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    geo.setAttribute("color", new T.Float32BufferAttribute(col, 4));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    if (geo.attributes.normal.getY(0) < 0) {
      for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
      geo.setIndex(idx);
      geo.computeVertexNormals();
    }
    const mesh = new T.Mesh(geo, mat);
    if (renderOrder) mesh.renderOrder = renderOrder;
    return mesh;
  }

  // -------------------------------------------------------------------------
  // 3. Exact 1:1 OpenStreetMap Track Loops, 1,000 m Straight Chute & Penfold Park
  // -------------------------------------------------------------------------
  const OSM_TURF = [
    [151, 67.5], [174, 68.5], [194, 72.5], [217, 80], [240, 91], [260.5, 105.5], [279.5, 123], [294.5, 141],
    [307.5, 162.5], [315.5, 183.5], [321, 204], [324, 227], [322, 251], [317, 276.5], [308.5, 298.5], [295.5, 320],
    [280.5, 339.5], [262.5, 356.5], [242, 370], [222.5, 380.5], [201, 387.5], [180, 392], [162, 393.5], [-342, 407],
    [-365, 406], [-386.5, 400.5], [-406, 392], [-424.5, 380], [-444.5, 364.5], [-461.5, 344.5], [-475, 324.5],
    [-483, 306.5], [-488.5, 287.5], [-491, 267.5], [-491, 246], [-488, 226], [-482.5, 204.5], [-474, 184.5],
    [-463.5, 166.5], [-452, 151.5], [-438.5, 139], [-422, 126], [-407.5, 117], [-390.5, 108.5], [-374, 102],
    [-356, 96], [-340.5, 94], [-322.5, 93],
  ];
  const OSM_AWT = [
    [-271.5, 129.5], [133.5, 106.5], [144, 107], [156.5, 108], [169.5, 110.5], [182.5, 114.5], [195, 120],
    [209, 127.5], [221, 135], [231, 143], [240.5, 152.5], [249.5, 163.5], [257.5, 174], [264, 186], [268.5, 197.5],
    [272, 208.5], [274, 219], [274.5, 230], [274, 242], [271.5, 254.5], [268, 266], [263, 277.5], [257, 288.5],
    [248.5, 301.5], [239.5, 312.5], [230.5, 321], [218.5, 331], [206, 339], [194, 344.5], [179, 350.5], [165.5, 354],
    [153, 356], [142, 356.5], [-275.5, 364.5], [-289, 364], [-302, 362], [-314.5, 357.5], [-325.5, 353], [-337, 347],
    [-348, 339], [-358, 329.5], [-366, 319], [-374.5, 306], [-381.5, 292.5], [-385.5, 279.5], [-387.5, 266.5],
    [-388, 252], [-387, 238], [-384.5, 223.5], [-379, 209.5], [-371.5, 193.5], [-362, 179.5], [-351.5, 167.5],
    [-340.5, 158], [-327, 148.5], [-313, 141], [-300.5, 136], [-286, 131.5],
  ];
  const OSM_INNER = [
    [188, 147.5], [229, 180.5], [244.5, 219.5], [243, 248.5], [234, 275], [213.5, 299.5], [173.5, 328.5],
    [127.5, 343], [42.5, 344], [-39.5, 346.5], [-239, 350.5], [-294.5, 349.5], [-324.5, 335.5], [-345.5, 316.5],
    [-363, 291], [-370.5, 265.5], [-370, 237.5], [-360.5, 208.5], [-347, 187.5], [-324.5, 166], [-292.5, 149.5],
    [-265, 142.5], [-132, 137], [80, 130], [145, 128], [163.5, 132],
  ];
  const OSM_PENFOLD = [
    [154.5, 147], [167.5, 151.5], [189.5, 166.5], [201, 175], [213, 188.5], [225.5, 206.5], [230.5, 221.5],
    [231.5, 237.5], [227.5, 252.5], [218, 271.5], [208, 285], [197, 295.5], [178, 309], [150, 320], [136, 323.5],
    [-228, 333], [-283.5, 332], [-313, 323], [-327.5, 314], [-343, 296], [-352.5, 272.5], [-355, 248.5],
    [-348.5, 220.5], [-338.5, 200.5], [-321, 183.5], [-299, 170.5], [-280.5, 157], [140.5, 144.5],
  ];
  const OSM_LAKE_N = [
    [-5, 187], [-0.5, 183], [5, 179.5], [12, 176.5], [29, 171], [36.5, 169.5], [50.5, 168], [60, 168],
    [69, 169.5], [78.5, 174], [83, 182.5], [82.5, 187.5], [79, 192.5], [71, 196.5], [57, 192], [40, 187],
    [25, 190.5], [13.5, 195], [2, 201.5], [-5.5, 199.5], [-8, 193],
  ];
  const LAKE_S = [
    [-156, 260], [-146, 248], [-128, 244], [-108, 249], [-90, 242], [-72, 232], [-56, 234], [-48, 248],
    [-54, 266], [-72, 280], [-95, 288], [-118, 284], [-138, 278], [-154, 272],
  ];
  const LAKE_S_ISLAND = [
    [-98, 254], [-82, 248], [-70, 255], [-74, 268], [-90, 270], [-102, 263],
  ];
  const LAKE_E = [
    [122, 286], [134, 278], [148, 281], [154, 290], [146, 298], [130, 297],
  ];

  const turfLoop = sampleClosedLoop(OSM_TURF, far ? 96 : 168);
  const awtLoop = sampleClosedLoop(OSM_AWT, far ? 84 : 144);
  const innerLoop = sampleClosedLoop(OSM_INNER, far ? 64 : 108);

  // Full oval infield base (solid under Penfold Park -> 0 holes in BOTH far & close, >= 0.038 m below innerLoop & >= 0.078 m below terrain -> 0 flicker!) + feathered outer skirt
  gTracks.add(makePolygonSlab(OSM_TURF, 0.02, 0.0, matInfieldLawn, 0.015));
  gTracks.add(makeFeatheredLoopSkirt(turfLoop, [
    [-14.6, 0.085, 1.0, 1.0],
    [-18.8, 0.055, 0.85, 0.94],
    [-26.5, 0.010, 0.36, 0.84],
    [-38.0, -0.04, 0.0, 0.72],
  ], matMeadowFade, 0.015));
  // Concentric racing tracks with clean >= 0.036 m elevation separation (zero Z-fighting!)
  gTracks.add(makeTrackRibbon(innerLoop, 5.6, 0.060, matInnerTrack));
  gTracks.add(makeTrackRibbon(turfLoop, 15.25, 0.098, matTurf)); // 30.5 m Sha Tin Turf Course
  gTracks.add(makeTrackRibbon(awtLoop, 11.4, 0.134, matAWT));    // 22.8 m All-Weather Sand/Dirt Track

  // Continuous grounded Home Straight transition sealing GS1/GS2 aprons right up to outer turf edge (0-thickness feathered verge!)
  const STRAIGHT_ROT = 0.054;
  const gStraightSeal = new T.Group();
  gStraightSeal.position.set(-48.0, 0, 0.0);
  gStraightSeal.rotation.y = STRAIGHT_ROT;
  const straightVerge = makeFeatheredRect(630, 44.0, 14, 4, 0.06, -0.03, { l: 38, r: 38, t: 8, b: 0 }, matMeadowFade, 0.016, -1);
  straightVerge.position.set(-45, 0, 56.0);
  gStraightSeal.add(straightVerge);
  // Smooth dark-grey trackside pedestrian promenade band + recessed open concrete drainage trough (06.jpg, 07.jpg, 15.jpg)
  const promBand = makeFeatheredRect(496, 8.0, 10, 2, 0.14, 0.02, { l: 18, r: 18, t: 0, b: 0 }, matPromFade, 0.04, 1);
  promBand.position.set(-12, 0, 54.4);
  gStraightSeal.add(promBand);
  addBox(gStraightSeal, 476, 0.06, 1.5, -12, 0.06, 58.9, matConcDark);
  addBox(gStraightSeal, 476, 0.20, 0.34, -12, 0.12, 58.1, matConcLight);
  addBox(gStraightSeal, 476, 0.20, 0.34, -12, 0.12, 59.7, matConcLight);
  if (!far) {
    // Crisp trimmed dark-green boxwood trackside hedges along outer & inner home-straight turf edge (07.jpg, 13.jpg)
    addBox(gStraightSeal, 472, 0.86, 1.05, -14, 0.43, 61.1, matHedge);
    addBox(gStraightSeal, 442, 0.82, 1.02, -16, 0.41, 96.4, matHedge);
  }
  gTracks.add(gStraightSeal);

  // Signature 1,000 m Straight Turf Course Chute + smoothly feathered verge & stable yard (ZERO hard rectangular cutout! Fix #5!)
  const gChute = new T.Group();
  gChute.position.set(-402, 0.098, 97.2);
  gChute.rotation.y = STRAIGHT_ROT;
  const chuteVerge = makeFeatheredRect(262, 88.0, 14, 8, 0.0, -0.05, { l: 42, r: 0, t: 14, b: 18 }, matMeadowFade, 0.015, -1);
  chuteVerge.position.set(-12, 0, 14.0);
  gChute.add(chuteVerge);
  const chuteTurf = makeFeatheredRect(216, 29.0, 14, 4, 0.002, -0.02, { l: 34, r: 0, t: 0, b: 0 }, matTurfFade, 0.04, 1);
  gChute.add(chuteTurf);
  // Double-parallel white PVC running rails along the 1,000 m straight (stopping inside feathered SW tail!)
  addBox(gChute, 188, 0.28, 0.20, 11, 1.05, -14.7, matRailWhite);
  addBox(gChute, 188, 0.28, 0.20, 11, 1.05, -16.8, matRailWhite);
  addBox(gChute, 188, 0.28, 0.20, 11, 1.05, +14.7, matRailWhite);
  // Feathered concrete footpath along NW edge & paved service yard under stables along SE edge
  const chutePath = makeFeatheredRect(204, 4.4, 8, 2, -0.005, -0.03, { l: 28, r: 6, t: 1.0, b: 0 }, matPromFade, 0.05, 1);
  chutePath.position.set(2, 0, -19.2);
  gChute.add(chutePath);
  const stableYard = makeFeatheredRect(228, 34.0, 10, 4, -0.01, -0.04, { l: 32, r: 10, t: 0, b: 10 }, matAsphaltFade, 0.04, 0);
  stableYard.position.set(0, 0, 32.0);
  gChute.add(stableYard);
  // 6 authentic low-rise red-brick silver-roof HKJC Stable blocks beside 1,000 m straight (h=6.6 m < 20 m -> terrain 0/0! 01.jpg, 14.jpg, 18.jpg)
  const gableRoofGeo = new T.CylinderGeometry(1.0, 1.0, 1.0, 3);
  gableRoofGeo.rotateZ(Math.PI / 2);
  for (let i = 0; i < 6; i++) {
    const sx = -84 + i * 32;
    const stGrp = new T.Group();
    stGrp.position.set(sx, 0, 34.5 + (i % 2) * 3.5);
    addBox(stGrp, 24.0, 1.2, 13.0, 0, 0.6, 0, matConcMid);          // concrete plinth
    addBox(stGrp, 23.8, 3.4, 12.6, 0, 2.9, 0, matStableBrick);      // warm red-brown brick walls
    addBox(stGrp, 24.1, 0.9, 12.8, 0, 4.3, 0, matConcDark);         // continuous clerestory louver strip
    const roof = new T.Mesh(gableRoofGeo, matConcourseRoof);
    roof.scale.set(25.2, 2.1, 8.2);
    roof.position.set(0, 5.45, 0);
    stGrp.add(roof);
    addBox(stGrp, 24.4, 0.55, 2.2, 0, 6.45, 0, matCanopyRoof);      // raised ventilation ridge monitor
    gChute.add(stGrp);
  }
  gTracks.add(gChute);

  // Continuous white PVC running rails around BOTH sides of Turf Track & All-Weather Track
  gTracks.add(makeContinuousRail(turfLoop, -15.45, 1.22, 0.28, 0.22, matRailWhite));
  gTracks.add(makeContinuousRail(turfLoop, +15.45, 1.22, 0.28, 0.22, matRailWhite));
  gTracks.add(makeContinuousRail(awtLoop, -11.65, 1.18, 0.26, 0.20, matRailWhite));
  gTracks.add(makeContinuousRail(awtLoop, +11.65, 1.18, 0.26, 0.20, matRailWhite));

  // -------------------------------------------------------------------------
  // 4. Central Infield — Penfold Park (彭福公園: Rolling Grassy Mounds, Lakes, Winding Paths & Dense Clustered Woodland! Fix #1!)
  // -------------------------------------------------------------------------
  const ARENA_NE = [[132, 165], [127.5, 176.5], [114, 212.5], [172, 235], [190, 187.5]];
  const ARENA_MW = [[-79, 163], [-109, 217], [-89, 228.5], [-59.5, 173.5]];
  const ARENA_ME = [[-51.5, 169.5], [-81.5, 224], [-62, 234.5], [-32, 180.5]];
  const ARENAS = [ARENA_NE, ARENA_MW, ARENA_ME];

  // Sculpted 3D rolling park terrain heightfield (0.06 m flat on lakes, arenas, plaza & boundary; gentle 1.4-3.2 m grass hills!)
  const PARK_MOUNDS = [
    [36, 266, 62, 32, 2.85],   // Central-east landscaped terraced garden mound (10.jpg center-right!)
    [138, 256, 44, 26, 2.35],  // Eastern woodland knoll
    [-22, 232, 30, 22, 1.85],  // Central grassy ridge between North & South Lakes
    [-192, 226, 44, 28, 2.15], // Western sunlit lawn berm
    [-286, 236, 42, 32, 2.35], // Far-west landscaped meadow mound
    [-264, 296, 38, 22, 1.75], // SW park berm beside Circular Plaza
    [-162, 298, 34, 18, 1.65], // South-central gentle grass slope
    [22, 158, 48, 16, 1.45],   // Northern woodland berm behind Diamond Vision
    [-146, 180, 42, 22, 1.80], // NW lawn hillock
  ];
  const isInLake = (x, z, margin = 0) => {
    const inN = pointInPoly(x, z, OSM_LAKE_N) || (margin > 0 && distToPoly(x, z, OSM_LAKE_N) < margin);
    const inS = (pointInPoly(x, z, LAKE_S) || (margin > 0 && distToPoly(x, z, LAKE_S) < margin)) && !pointInPoly(x, z, LAKE_S_ISLAND);
    const inE = pointInPoly(x, z, LAKE_E) || (margin > 0 && distToPoly(x, z, LAKE_E) < margin);
    return inN || inS || inE;
  };
  function parkHeight(x, z) {
    const base = 0.098; // cleanly >= 0.038 m above innerLoop (0.060) & 0.078 m above OSM_TURF (0.020) -> zero flicker!
    if (!pointInPoly(x, z, OSM_PENFOLD)) return base;
    let mask = smooth01(2.0, 14.0, distToPoly(x, z, OSM_PENFOLD));
    if (mask <= 0.001) return base;
    // Keep all 3 lakes, all 3 Olympic arenas & SW Circular Plaza strictly level
    for (const poly of [OSM_LAKE_N, LAKE_S, LAKE_E, ...ARENAS]) {
      if (pointInPoly(x, z, poly)) return base;
      mask *= smooth01(2.5, 11.5, distToPoly(x, z, poly));
    }
    mask *= smooth01(24.5, 34.0, Math.hypot(x + 228, z - 272)); // SW Circular Plaza
    mask *= smooth01(10.0, 18.0, Math.hypot(x + 196, z - 294));
    if (mask <= 0.001) return base;
    let h = 0;
    for (const [mx, mz, rx, rz, amp] of PARK_MOUNDS) {
      const q = ((x - mx) / rx) ** 2 + ((z - mz) / rz) ** 2;
      if (q < 1.0) {
        const w = (1 - q) * (1 - q);
        h = Math.max(h, amp * w);
      }
    }
    return base + h * mask;
  }

  // Build subdivided 3D rolling terrain mesh clipped cleanly inside OSM_PENFOLD (zero overlap with innerLoop -> zero flicker!)
  function makePenfoldTerrain() {
    const nx = far ? 28 : 44, nz = far ? 14 : 22;
    const x0 = -362, x1 = 238, z0 = 140, z1 = 338;
    const pos = [], uvs = [], col = [], idx = [];
    const inside = [];
    for (let j = 0; j <= nz; j++) {
      for (let i = 0; i <= nx; i++) {
        const x = x0 + (i / nx) * (x1 - x0), z = z0 + (j / nz) * (z1 - z0);
        const y = parkHeight(x, z);
        pos.push(x, y, z);
        uvs.push(x * 0.015, z * 0.015);
        const lift = Math.min(1, (y - 0.098) / 2.6);
        const rim = smooth01(2.0, 16.0, distToPoly(x, z, OSM_PENFOLD));
        col.push(
          1.0 + rim * (-0.14 + 0.22 * lift),
          1.0 + rim * (-0.10 + 0.14 * lift),
          1.0 + rim * (-0.16 + 0.08 * lift)
        );
        inside.push(pointInPoly(x, z, OSM_PENFOLD));
      }
    }
    const stride = nx + 1;
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const a = j * stride + i, b = a + 1, c = a + stride, d = c + 1;
        if (inside[a] && inside[b] && inside[c] && inside[d]) {
          idx.push(a, c, b, b, c, d);
        }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    if (g.attributes.normal.getY(0) < 0) {
      for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
      g.setIndex(idx);
      g.computeVertexNormals();
    }
    return new T.Mesh(g, matPenfoldTerrain);
  }
  gPenfold.add(makePenfoldTerrain());

  // Sloped stacked-granite rip-rap lake banks + water polygons tucked cleanly UNDER inner stone toe
  gPenfold.add(makeSlopedStoneBank(OSM_LAKE_N, -1.2, 2.5, 0.05, 0.95, matStoneBank));
  gPenfold.add(makeSlopedStoneBank(LAKE_S, -1.2, 2.8, 0.05, 0.98, matStoneBank));
  gPenfold.add(makeSlopedStoneBank(LAKE_E, -0.9, 2.0, 0.05, 0.80, matStoneBank));
  gPenfold.add(makePolygonSlab(OSM_LAKE_N, 0.32, 0.0, matLakeWater, 0.05));
  gPenfold.add(makePolygonSlab(LAKE_S, 0.32, 0.0, matLakeWater, 0.05));
  gPenfold.add(makePolygonSlab(LAKE_E, 0.30, 0.0, matLakeWater, 0.05));
  // South Lake wooded central island with sloped granite shoreline
  gPenfold.add(makeSlopedStoneBank(LAKE_S_ISLAND, -0.8, 1.5, 0.18, 0.78, matStoneBank));
  gPenfold.add(makePolygonSlab(LAKE_S_ISLAND, 0.80, 0.56, matInfieldLawn, 0.04));

  // Olympic Equestrian Legacy Sand Arenas (cleanly >= 0.036 m above awtLoop & >= 0.072 m above terrain!)
  for (const poly of ARENAS) gPenfold.add(makePolygonSlab(poly, 0.170, 0.0, matArenaSand, 0.04));
  const arenaFenceMatsFar = [];
  const dummyF = new T.Object3D();
  for (const poly of ARENAS) {
    for (let i = 0; i < poly.length; i++) {
      const [x0, z0] = poly[i], [x1, z1] = poly[(i + 1) % poly.length];
      const len = Math.hypot(x1 - x0, z1 - z0), yaw = -Math.atan2(z1 - z0, x1 - x0);
      for (const ry of [1.08, 0.64]) {
        dummyF.position.set(0.5 * (x0 + x1), ry, 0.5 * (z0 + z1));
        dummyF.rotation.set(0, yaw, 0);
        dummyF.scale.set(len, 0.14, 0.12);
        dummyF.updateMatrix();
        arenaFenceMatsFar.push(dummyF.matrix.clone());
      }
      const posts = Math.max(2, Math.round(len / (far ? 9.0 : 4.8)));
      for (let p = 0; p < posts; p++) {
        const t = p / posts;
        dummyF.position.set(x0 + (x1 - x0) * t, 0.60, z0 + (z1 - z0) * t);
        dummyF.rotation.set(0, 0, 0);
        dummyF.scale.set(0.13, 1.20, 0.13);
        dummyF.updateMatrix();
        arenaFenceMatsFar.push(dummyF.matrix.clone());
      }
    }
  }
  const arenaFenceInst = new T.InstancedMesh(unitBox, matRailWhite, arenaFenceMatsFar.length);
  arenaFenceMatsFar.forEach((m, i) => arenaFenceInst.setMatrixAt(i, m));
  arenaFenceInst.instanceMatrix.needsUpdate = true;
  gPenfold.add(arenaFenceInst);

  // Signature SW Circular Walking Plaza ([-228, 272]) & 8 Natural-Scale Curving Park Footpaths! (cleanly >= 0.035 m above arenas & >= 0.11 m above terrain!)
  const ringPlazaGeo = new T.RingGeometry(17.4, 22.8, 36);
  ringPlazaGeo.rotateX(-Math.PI / 2);
  const ringPlaza = new T.Mesh(ringPlazaGeo, matPathCream);
  ringPlaza.position.set(-228, 0.210, 272);
  gPenfold.add(ringPlaza);

  const pathSpines = [
    // 1. Main SE perimeter promenade loop along Penfold Park edge (10.jpg!)
    { w: 2.05, pts: [[-336, 248], [-314, 286], [-270, 314], [-212, 322], [-145, 318], [-72, 314], [14, 310], [98, 306], [164, 288], [206, 250], [214, 206]] },
    // 2. Central winding spine linking SW Circular Plaza -> South Lake -> central hill -> North Lake -> NE Arena
    { w: 1.75, pts: [[-312, 238], [-270, 266], [-228, 272], [-186, 286], [-148, 296], [-96, 300], [-42, 286], [18, 252], [86, 238], [154, 248]] },
    // 3. North lakeside & arena walkway
    { w: 1.65, pts: [[-250, 244], [-194, 234], [-146, 224], [-98, 232], [-42, 220], [16, 206], [68, 204], [108, 192], [134, 160]] },
    // 4. South Lake south-shore & island-view curving promenade (12.jpg right!)
    { w: 1.70, pts: [[-166, 268], [-144, 286], [-110, 296], [-64, 288], [-40, 264], [-42, 234]] },
    // 5. Western Penfold Park inner meadow loop
    { w: 1.55, pts: [[-302, 214], [-256, 196], [-204, 194], [-156, 192], [-116, 184]] },
    // 6. Central-East sculpted garden mound serpentine trail (10.jpg center-right!)
    { w: 1.55, pts: [[-16, 276], [20, 282], [58, 274], [96, 268], [122, 274], [160, 278]] },
    // 7. North Lake east-end connector down to SE promenade
    { w: 1.50, pts: [[92, 196], [104, 228], [106, 262], [116, 302]] },
    // 8. SW Circular Plaza to west perimeter connector
    { w: 1.65, pts: [[-228, 294], [-216, 318]] },
  ];
  const pathMeshes = [];
  for (const { w: halfW, pts: spine } of pathSpines) {
    const curve = new T.CatmullRomCurve3(spine.map(([x, z]) => new T.Vector3(x, 0, z)));
    const pts = curve.getSpacedPoints(far ? 22 : 48);
    const pos = [], uvs = [], idx = [];
    let dLen = 0;
    for (let i = 0; i < pts.length; i++) {
      if (i > 0) dLen += pts[i].distanceTo(pts[i - 1]);
      const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
      const dx = next.x - prev.x, dz = next.z - prev.z, l = Math.hypot(dx, dz) || 1;
      const nx = -dz / l, nz = dx / l;
      const xL = pts[i].x - nx * halfW, zL = pts[i].z - nz * halfW;
      const xR = pts[i].x + nx * halfW, zR = pts[i].z + nz * halfW;
      pos.push(xL, parkHeight(xL, zL) + 0.145, zL, xR, parkHeight(xR, zR) + 0.145, zR);
      uvs.push(dLen * 0.22, 0, dLen * 0.22, 1);
      if (i < pts.length - 1) {
        const b = i * 2;
        idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    if (g.attributes.normal.getY(0) < 0) {
      for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
      g.setIndex(idx);
      g.computeVertexNormals();
    }
    const pm = new T.Mesh(g, matPathCream);
    pathMeshes.push(pm);
    gPenfold.add(pm);
  }
  pathMeshes.push(ringPlaza);

  // Monumental Spreading HK_PROPS.tree Banyan anchoring South Lake & Olympic Rings backdrop (both map & close! 10.jpg, 12.jpg!)
  if (window.HK_PROPS?.tree) {
    const banyan = window.HK_PROPS.tree({
      species: "banyan", height: 15.0, spread: 23.0, form: "spreading", density: 0.52, seed: 7702,
    }, detail);
    banyan.position.set(-66, parkHeight(-66, 224), 224);
    gPenfold.add(banyan);
  }

  // Sculpted Dark-Green Garden Shrub Drifts across Central-East Rolling Mound & Park Slopes (far silhouettes; leafy parkGarden.clump in close!)
  const shrubBeds = [
    [22, 266, 6.2, 2.0, 3.8], [38, 262, 7.2, 2.2, 4.4], [54, 270, 6.6, 1.9, 4.0], [42, 278, 6.0, 1.8, 3.6],
    [68, 260, 5.8, 2.0, 3.8], [82, 272, 6.2, 1.8, 3.4], [18, 286, 5.8, 1.7, 3.4], [108, 276, 5.6, 1.8, 3.4],
    [-18, 240, 5.6, 1.8, 3.6], [-178, 248, 5.8, 1.9, 3.6], [-256, 234, 6.2, 2.0, 3.8], [-292, 264, 5.8, 1.8, 3.6],
    [150, 264, 6.0, 1.9, 3.8], [174, 246, 5.6, 1.8, 3.4], [-142, 210, 5.4, 1.8, 3.4], [-212, 250, 5.6, 1.8, 3.6],
  ];
  const dummy = new T.Object3D();
  if (far) {
    const shrubMoundGeo = new T.IcosahedronGeometry(1.0, 1);
    const shrubBedInst = new T.InstancedMesh(shrubMoundGeo, matHedge, shrubBeds.length);
    shrubBeds.forEach(([sx, sz, rx, ry, rz], i) => {
      const sy = parkHeight(sx, sz);
      dummy.position.set(sx, sy + ry * 0.26, sz);
      dummy.scale.set(rx, ry * 0.52, rz);
      dummy.rotation.set(0, (i * 1.1) % Math.PI, 0);
      dummy.updateMatrix();
      shrubBedInst.setMatrixAt(i, dummy.matrix);
    });
    shrubBedInst.instanceMatrix.needsUpdate = true;
    gPenfold.add(shrubBedInst);
  }

  // 12 Dense Interlocking Evergreen Subtropical Woodland Groves + Tai Po Rd Flanking Groves (94 lush evergreen trees! Fix #1 & #4!)
  const rawTreeSpecs = [
    [-86,258,14.2,9.2,"big"],[-78,261,11.6,7.4,"feather"],[-94,262,10.6,6.8,"willow"],[-116,238,10.8,6.8,"willow"],[-128,236,13.0,8.2,"big"],[-144,240,14.2,9.0,"big"],
    [-162,264,11.2,7.0,"willow"],[-150,286,10.6,6.8,"willow"],[-132,290,11.2,7.0,"willow"],[-108,296,10.2,6.4,"willow"],[-86,296,11.8,7.4,"willow"],[-62,288,13.2,8.4,"big"],
    [-44,272,10.8,6.8,"willow"],[-42,248,12.0,7.6,"willow"],[-52,224,13.8,8.8,"big"],[-22,170,14.8,9.8,"big"],[-16,204,10.4,6.6,"willow"],[-4,160,15.2,10.2,"big"],
    [16,156,15.4,10.4,"big"],[38,154,15.0,10.0,"big"],[60,154,14.6,9.6,"big"],[80,162,11.4,7.2,"willow"],[90,180,13.6,8.6,"big"],[88,196,10.6,6.8,"willow"],
    [70,206,13.4,8.6,"big"],[44,200,10.4,6.6,"willow"],[18,206,13.2,8.4,"big"],[-4,232,15.4,10.4,"big"],[14,238,15.6,11.2,"big"],[32,236,15.2,10.4,"big"],
    [52,228,14.8,9.8,"big"],[72,234,14.2,9.2,"big"],[114,238,15.0,10.0,"big"],[130,246,15.4,10.8,"big"],[150,244,14.4,9.4,"big"],[174,242,14.6,9.4,"big"],
    [192,226,12.8,8.2,"slim"],[178,268,13.8,8.8,"big"],[156,294,10.0,6.4,"willow"],[118,294,10.6,6.8,"willow"],[92,298,13.8,8.8,"big"],[62,300,14.6,9.4,"big"],
    [30,298,13.2,8.4,"feather"],[0,298,14.2,9.0,"big"],[-32,302,13.4,8.6,"feather"],[-164,240,13.4,8.6,"big"],[-182,254,15.0,9.8,"big"],[-172,302,13.6,8.6,"big"],
    [-202,302,12.6,8.2,"feather"],[-228,272,10.2,6.8,"big"],[-256,250,15.4,10.2,"big"],[-278,266,14.6,9.4,"big"],[-276,292,14.2,9.0,"big"],[-246,306,13.8,8.8,"feather"],
    [-308,284,15.0,9.8,"big"],[-324,254,14.4,9.2,"feather"],[-314,224,12.4,8.0,"big"],[-294,204,15.2,10.0,"big"],[-266,192,14.6,9.4,"big"],[-234,188,13.6,8.8,"big"],
    [-204,190,14.8,9.6,"big"],[-168,186,14.2,9.2,"big"],[-134,178,13.6,8.8,"feather"],[-260,220,11.8,7.6,"feather"],[-222,216,13.2,8.6,"big"],[-186,216,13.8,9.0,"big"],
    [-148,210,12.0,7.8,"feather"],[-290,236,13.2,8.6,"big"],[-140,308,13.0,8.4,"big"],[206,8,13.0,8.4,"big"],[218,-18,12.6,8.0,"feather"],[214,-46,13.6,8.6,"big"],
    [186,-94,12.4,7.8,"big"],[152,-114,13.0,8.2,"big"],[114,-116,11.6,7.2,"feather"],[76,-116,12.8,8.0,"big"],[38,-112,13.6,8.6,"big"],[4,-102,12.2,7.6,"feather"],
    [-28,-94,12.4,7.8,"big"],[-62,-90,13.4,8.4,"big"],[-98,-88,12.2,7.6,"feather"],[-134,-88,13.8,8.8,"big"],[-174,-88,12.8,8.0,"big"],[-214,-90,11.8,7.4,"feather"],
    [-250,-92,12.6,7.8,"big"],[-256,-129,13.4,8.4,"big"],[-222,-135,11.8,7.4,"feather"],[-184,-133,14.0,9.0,"big"],[-144,-135,14.2,9.0,"big"],[-102,-138,12.8,8.0,"feather"],
    [-60,-141,13.8,8.8,"big"],[-18,-144,14.6,9.4,"big"],[26,-147,13.2,8.2,"feather"],[72,-150,14.2,9.0,"big"],[118,-153,13.8,8.8,"big"],[164,-156,12.8,8.0,"feather"],
  ];
  // Strictly guarantee ZERO trees ever stand inside North Lake, South Lake, or East Pond water (12.jpg!)
  const treeSpecs = rawTreeSpecs.filter(([tx, tz]) => !isInLake(tx, tz, 2.2));

  // Rich billowing dark subtropical woodland clusters in distant "map" tier (varied scales matching close groves! Fix #1!)
  if (far) {
    const softClusterGeo = (() => {
      const lobes = [
        [0, 0.14, 0, 0.96, 0.64, 0.96],
        [0.52, -0.04, 0.26, 0.72, 0.52, 0.70],
        [-0.50, -0.06, 0.30, 0.70, 0.50, 0.68],
        [0.08, -0.04, -0.52, 0.74, 0.52, 0.72],
      ];
      const pos = [], nor = [], col = [], idx = [];
      const baseGeo = new T.IcosahedronGeometry(1.0, 0);
      const bp = baseGeo.attributes.position;
      const bn = baseGeo.attributes.normal;
      const cDark = new T.Color("#183014"), cMid = new T.Color("#25451d"), cTop = new T.Color("#3a5a27");
      let off = 0;
      for (const [lx, ly, lz, sx, sy, sz] of lobes) {
        for (let i = 0; i < bp.count; i++) {
          const vx = bp.getX(i) * sx + lx;
          const vy = bp.getY(i) * sy + ly;
          const vz = bp.getZ(i) * sz + lz;
          pos.push(vx, vy, vz);
          nor.push(bn.getX(i), bn.getY(i), bn.getZ(i));
          const t = Math.max(0, Math.min(1, (vy + 0.65) / 1.4));
          const c = t < 0.5 ? cDark.clone().lerp(cMid, t * 2) : cMid.clone().lerp(cTop, (t - 0.5) * 2);
          col.push(c.r, c.g, c.b);
        }
        for (let i = 0; i < bp.count; i += 3) idx.push(off + i, off + i + 1, off + i + 2);
        off += bp.count;
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    })();
    const trunkInst = new T.InstancedMesh(unitCyl, matBark, treeSpecs.length);
    const crownInst = new T.InstancedMesh(softClusterGeo, matFoliageFar, treeSpecs.length);
    const tint = new T.Color();
    treeSpecs.forEach(([tx, tz, h, rad], i) => {
      const ty = parkHeight(tx, tz);
      const sx = 0.96 + rand() * 0.36, sy = 0.86 + rand() * 0.34, sz = 0.96 + rand() * 0.36;
      dummy.position.set(tx, ty + h * 0.34, tz);
      dummy.scale.set(0.32, h * 0.68, 0.32);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(tx, ty + h * 0.78, tz);
      dummy.scale.set(rad * sx, rad * 0.74 * sy, rad * sz);
      dummy.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
      dummy.updateMatrix();
      crownInst.setMatrixAt(i, dummy.matrix);
      tint.setHSL(0.27 + (rand() - 0.5) * 0.05, 0.30 + rand() * 0.12, 0.28 + rand() * 0.14);
      crownInst.setColorAt(i, tint);
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceColor.needsUpdate = true;
    gPenfold.add(trunkInst, crownInst);
  }

  // -------------------------------------------------------------------------
  // 5. GRANDSTAND I (第一座看台, opened 1978, 224 m x 77 m, OSM way/775258668)
  //    X in [-38 .. +184], cleanly separated from Grandstand II by recessed stepped Link Atrium (06.jpg, 16.jpg!)
  // -------------------------------------------------------------------------
  const gs1 = new T.Group();
  gs1.name = "grandstand_1";
  gGrandstands.add(gs1);

  // Flush 0-thickness feathered concourse tarmac (sealing GS1-Link-GS2 seam cleanly -> zero site holes!) + matte slate-teal apron
  const gs1Asphalt = makeFeatheredRect(264, 96, 8, 4, 0.04, -0.02, { l: 0, r: 22, t: 0, b: 0 }, matAsphaltFade, 0.04, 0);
  gs1Asphalt.position.set(68.0, 0, 8.0);
  gs1.add(gs1Asphalt);
  addBox(gs1, 214, 0.34, 26.5, 57.0, 0.17, 36.8, matApronTeal);
  // NE Winners' Plaza red-brick apron (starts cleanly at x=+164.0 abutting matApronTeal -> zero overlap!) & Winners' Circle lawn
  addBox(gs1, 43, 0.36, 28.0, 185.5, 0.18, 35.5, matRedBrick);
  addBox(gs1, 28, 0.42, 13.0, 185.5, 0.21, 36.5, matInfieldLawn);

  // Lower stepped open-air concrete spectator terraces (far = 7 tiers; close = 12-tier bowl!)
  if (far) {
    for (let t = 0; t < 7; t++) {
      const tz = 10.0 + t * 2.25;
      const ty = 8.4 - t * 1.05;
      addBox(gs1, 220, 0.95, 2.45, 73.0, ty, tz, t % 2 === 0 ? matConcLight : matConcMid);
      addBox(gs1, 214, 0.36, 1.20, 73.0, ty + 0.62, tz + 0.15, matSeatTaupe);
    }
  } else {
    for (let t = 0; t < 12; t++) {
      const tz = 9.4 + t * 1.38;
      const ty = 8.8 - t * 0.66;
      addBox(gs1, 220, 0.72, 1.56, 73.0, ty, tz, t % 2 === 0 ? matConcLight : matConcMid);
    }
  }

  // Main structural core (articulated sky-reflective multi-pane rear/sides — NO blank white walls!)
  const gs1CoreMats = [matEndFacade, matEndFacade, matConcMid, matConcDark, matInteriorWall, matRearFacade];
  const gs1Core = new T.Mesh(new T.BoxGeometry(222, 28.0, 34.0), gs1CoreMats);
  gs1Core.position.set(73.0, 14.0, -13.0);
  gs1.add(gs1Core);

  // 4 DEEPLY RECESSED cantilevered horizontal shadowed viewing decks & VIP boxes facing SE (+Z)! (06.jpg, Fix #2!)
  const deckY = [10.5, 14.8, 19.1, 23.4];
  const deckZ = [15.8, 14.6, 13.4, 12.2];
  deckY.forEach((y, idx) => {
    const zFront = deckZ[idx];
    if (!far) {
      // Deep shadowed recessed VIP box ceiling, interior shadow back wall & private-box compartment divider fins
      addBox(gs1, 218, 0.24, 8.2, 73.0, y + 3.45, zFront - 3.6, matInteriorCeil);
      addBox(gs1, 218, 3.35, 0.45, 73.0, y + 1.80, zFront - 7.6, matDeckShadow);
      for (let fx = -22; fx <= 168; fx += 24) addBox(gs1, 0.55, 3.25, 4.4, fx, y + 1.75, zFront - 1.2, matDeckShadow);
    }
    // Glazing recessed 3.4 m behind bold projecting balcony nose (3.6 m true shadowed cantilevered terrace overhang!)
    addBox(gs1, 218, 3.28, far ? 2.0 : 0.22, 73.0, y + 1.72, zFront - 0.6, idx < 2 ? matGlass : matDarkGlass);
    // Bold deeply cantilevered concrete deck + dark recessed soffit shadow + crisp parapet fascia
    addBox(gs1, 222, 0.88, 9.6, 73.0, y, zFront - 1.8, matConcLight);
    addBox(gs1, 221.6, 0.34, 9.0, 73.0, y - 0.54, zFront - 1.7, matDeckShadow);
    addBox(gs1, 222.4, 0.44, 0.44, 73.0, y + 0.64, zFront + 2.88, matConcWhite);
  });

  // Recessed internal structural shear walls BEHIND the curtain glass (never blocking the continuous decks!)
  for (const px of [-32, 10, 52, 96, 138, 178]) {
    addBox(gs1, 2.0, 27.6, 4.2, px, 13.8, 4.4, matConcMid);
  }
  // Asymmetric recessed rooftop mechanical plant rooms (tucked cleanly back, NO uniform toy cubes!)
  addBox(gs1, 22.0, 3.6, 11.5, 22.0, 29.8, -19.5, matConcMid);
  addBox(gs1, 22.4, 1.2, 11.8, 22.0, 30.2, -19.5, matConcDark);
  addBox(gs1, 26.0, 4.0, 12.0, 118.0, 30.0, -19.0, matConcMid);
  addBox(gs1, 26.4, 1.3, 12.4, 118.0, 30.5, -19.0, matConcDark);

  // Grandstand I Far-Projecting Cantilevered Roof Canopy (y=30.65 m, depth=36.8 m projecting +8 m farther out over tiered bowl! Fix #2!)
  const gs1RoofGroup = new T.Group();
  gs1RoofGroup.position.set(73.0, 30.65, 8.6);
  gs1RoofGroup.rotation.x = -0.055;
  addBox(gs1RoofGroup, 225, 0.62, 36.8, 0, 0.34, 0, matCanopyRoof);
  addBox(gs1RoofGroup, 224, 0.38, 35.8, 0, -0.16, 0, matCanopySoffit);
  addBox(gs1RoofGroup, 225.6, 1.54, 0.92, 0, 0.44, 18.2, matConcWhite);
  for (let s = 0; s < 5; s++) {
    addBox(gs1RoofGroup, 32, 0.14, 12.0, -82 + s * 41, 0.74, 2.8, matSolar);
  }
  gs1.add(gs1RoofGroup);

  // Sleek Cantilevered Judges' Box & Photo-Finish Booth aligned dead-on with Winning Post Arch (X = 118.0 m)
  const gJudges = new T.Group();
  gJudges.position.set(118.0, 22.8, 16.4);
  addBox(gJudges, 11.4, 5.4, 6.2, 0, 0, 0, matConcDark);
  addBox(gJudges, 11.8, 2.7, 6.6, 0, 0.5, 0.25, matDarkGlass);
  addBox(gJudges, 12.2, 0.65, 7.2, 0, 2.95, 0.35, matConcLight);
  addBox(gJudges, 10.6, 0.85, 6.0, 0, -2.95, -0.2, matConcMid);
  gs1.add(gJudges);

  // Rear Parade-Ring-Facing 4-Tier Boldly Projecting Open-Air Spectator Balconies (deep shadow galleries + bright lit soffits! 02.jpg, Fix #3!)
  for (let lv = 0; lv < 4; lv++) {
    const by = 6.0 + lv * 4.1;
    const bz = -35.8 + lv * 0.82;
    addBox(gs1, 126, 0.78, 7.2, 97.0, by, bz, matConcLight);
    addBox(gs1, 126.4, 0.34, 0.36, 97.0, by + 0.16, bz - 3.55, matConcWhite);
    addBox(gs1, 124, 0.24, 6.4, 97.0, by - 0.44, bz, matInteriorCeil);
    if (lv < 3) addBox(gs1, 123, 3.45, 0.8, 97.0, by + 2.0, bz + 3.0, matDeckShadow);
  }
  const prPlaqueMesh = new T.Mesh(new T.PlaneGeometry(26.0, 4.6), matPrPlaque);
  prPlaqueMesh.position.set(97.0, 21.8, -30.15);
  prPlaqueMesh.rotation.y = Math.PI;
  gs1.add(prPlaqueMesh);

  // Members Main Entrance Barrel-Vault Canopy (NE corner, OSM way/775258662 — 0-thickness feathered tarmac sealing NE pocket!)
  const gMemEnt = new T.Group();
  gMemEnt.position.set(192.0, 0, -56.0);
  const memTarmac = makeFeatheredRect(54, 80, 6, 6, 0.04, -0.02, { l: 0, r: 16, t: 4, b: 8 }, matAsphaltFade, 0.04, 0);
  memTarmac.position.set(-2, 0, -18);
  gMemEnt.add(memTarmac);
  const vaultGeo = new T.CylinderGeometry(8.5, 8.5, 34, 16, 1, false, 0, Math.PI);
  vaultGeo.rotateZ(Math.PI / 2);
  const vaultMesh = new T.Mesh(vaultGeo, matConcWhite);
  vaultMesh.scale.set(1, 0.32, 1);
  vaultMesh.position.set(0, 7.2, 0);
  gMemEnt.add(vaultMesh);
  for (let vx = -13; vx <= 13; vx += 6.5) {
    addBox(gMemEnt, 0.72, 7.4, 0.72, vx, 3.6, -7.2, matConcMid);
    addBox(gMemEnt, 0.72, 7.4, 0.72, vx, 3.6, +7.2, matConcMid);
  }
  gs1.add(gMemEnt);

  // -------------------------------------------------------------------------
  // 6. GRANDSTAND II (第二座看台, topped out 1985, 232 m x 110 m, OSM way/775258661)
  //    Clean architectural roof setback & height drop vs GS1 + wide sloped rear Betting Hall roof (01.jpg, 06.jpg, 16.jpg!)
  // -------------------------------------------------------------------------
  const gs2 = new T.Group();
  gs2.name = "grandstand_2";
  gs2.position.set(-48.0, 0, 0.0);
  gs2.rotation.y = STRAIGHT_ROT;
  gGrandstands.add(gs2);

  // Recessed Stepped Architectural Link Atrium between Grandstand I & II (deeper shadow boxes per 06.jpg center!)
  addBox(gs2, 22.0, 26.2, 34.0, -2.0, 13.1, -17.0, matConcLight);
  addBox(gs2, 18.0, 19.6, 1.4, -2.0, 13.2, 0.6, matGlass);
  for (const ly of [10.4, 15.2, 20.0, 25.0]) {
    addBox(gs2, 22.8, 0.85, 6.4, -2.0, ly, 3.2, matConcWhite);
    addBox(gs2, 22.2, 0.32, 5.8, -2.0, ly - 0.52, 3.0, matDeckShadow);
  }

  // Smooth matte slate-teal trackside public apron & flush 0-thickness feathered concourse tarmac (sealing full GS2 carpark & SW forecourt without touching Tai Po Rd!)
  addBox(gs2, 242, 0.34, 28.0, -124.0, 0.17, 37.8, matApronTeal);
  const gs2Asphalt = makeFeatheredRect(278, 124.0, 8, 8, 0.036, -0.02, { l: 24, r: 0, t: 6, b: 0 }, matAsphaltFade, 0.04, -1);
  gs2Asphalt.position.set(-137.0, 0, -32.0);
  gs2.add(gs2Asphalt);

  // Lower stepped concrete public seating terraces
  if (far) {
    for (let t = 0; t < 7; t++) {
      const tz = 11.2 + t * 2.25;
      const ty = 8.4 - t * 1.05;
      addBox(gs2, 228, 0.95, 2.45, -128.0, ty, tz, t % 2 === 0 ? matConcLight : matConcMid);
      addBox(gs2, 222, 0.36, 1.20, -128.0, ty + 0.62, tz + 0.15, matSeatBlue);
    }
  } else {
    for (let t = 0; t < 12; t++) {
      const tz = 10.6 + t * 1.38;
      const ty = 8.8 - t * 0.66;
      addBox(gs2, 228, 0.72, 1.56, -128.0, ty, tz, t % 2 === 0 ? matConcLight : matConcMid);
    }
  }

  // Grandstand II main 7-storey core (articulated sky-reflective ribbon glazing on rear & ends!)
  const gs2CoreMats = [matEndFacade, matEndFacade, matConcMid, matConcDark, matInteriorWall, matRearFacade];
  const gs2Core = new T.Mesh(new T.BoxGeometry(232, 25.4, 34.0), gs2CoreMats);
  gs2Core.position.set(-128.0, 12.7, -12.0);
  gs2.add(gs2Core);

  // 4 DEEPLY RECESSED cantilevered horizontal shadowed viewing decks & VIP boxes on GS2! (06.jpg, Fix #2!)
  const deckY2 = [10.0, 14.0, 18.0, 22.0];
  deckY2.forEach((y, idx) => {
    const zFront = deckZ[idx] + 1.0;
    if (!far) {
      addBox(gs2, 228, 0.24, 8.2, -128.0, y + 3.20, zFront - 3.6, matInteriorCeil);
      addBox(gs2, 228, 3.05, 0.45, -128.0, y + 1.65, zFront - 7.6, matDeckShadow);
      for (let fx = -232; fx <= -24; fx += 26) addBox(gs2, 0.55, 3.0, 4.4, fx, y + 1.60, zFront - 1.2, matDeckShadow);
    }
    addBox(gs2, 228, 3.02, far ? 2.0 : 0.22, -128.0, y + 1.60, zFront - 0.6, idx < 2 ? matGlass : matDarkGlass);
    addBox(gs2, 232, 0.86, 9.6, -128.0, y, zFront - 1.8, matConcLight);
    addBox(gs2, 231.6, 0.34, 9.0, -128.0, y - 0.52, zFront - 1.7, matDeckShadow);
    addBox(gs2, 232.4, 0.44, 0.44, -128.0, y + 0.62, zFront + 2.88, matConcWhite);
  });

  // Recessed internal structural columns behind glass (NO front pillars obstructing horizontal sweep!)
  for (let i = 0; i < 6; i++) {
    addBox(gs2, 2.0, 25.0, 4.2, -234 + i * 42, 12.5, 5.0, matConcMid);
  }

  // Grandstand II Far-Projecting Cantilevered Roof Canopy (y=28.25 m, depth=36.8 m — clean 2.4 m step-down vs GS1! Fix #2!)
  const gs2RoofGroup = new T.Group();
  gs2RoofGroup.position.set(-128.0, 28.25, 9.6);
  gs2RoofGroup.rotation.x = -0.055;
  addBox(gs2RoofGroup, 236, 0.62, 36.8, 0, 0.34, 0, matCanopyRoof);
  addBox(gs2RoofGroup, 235, 0.38, 35.8, 0, -0.16, 0, matCanopySoffit);
  addBox(gs2RoofGroup, 236.6, 1.54, 0.92, 0, 0.44, 18.2, matConcWhite);
  for (let s = 0; s < 5; s++) {
    addBox(gs2RoofGroup, 33, 0.14, 12.0, -84 + s * 42, 0.74, 2.8, matSolar);
  }
  gs2.add(gs2RoofGroup);

  // Public Concourse / Betting Hall behind GS2 with WIDE gently-pitched pale-silver standing-seam metal roof (01.jpg, F3!)
  const hallMats = [matEndFacade, matEndFacade, matConcourseRoof, matConcDark, matRearFacade, matRearFacade];
  const hallCore = new T.Mesh(new T.BoxGeometry(224, 20.2, 42.0), hallMats);
  hallCore.position.set(-128.0, 10.1, -50.0);
  gs2.add(hallCore);
  const concourseRoof = new T.Mesh(new T.BoxGeometry(228, 0.95, 48.0), matConcourseRoof);
  concourseRoof.position.set(-128.0, 22.0, -51.0);
  concourseRoof.rotation.x = 0.088; // wide visible silver sloped metal roof matching 01.jpg!
  gs2.add(concourseRoof);

  // FULL-LENGTH Iconic NW White Circular-Porthole Concourse Gallery + Open 3-Level Illuminated Carpark (03.jpg, F7!)
  addBox(gs2, 226.4, 0.14, 11.6, -126.2, 0.07, -77.0, matConcMid); // Continuous ground-floor carpark concrete slab (full GS2 footprint -> zero sky leak under 313°!)
  addBox(gs2, 226, 7.6, 1.2, -126.0, 3.8, -71.5, matInteriorWall);
  // SW end concrete stair/shear wall closing carpark end flush with hallCore & porthole gallery (19.jpg right! Prevents 268° camera trapping inside soffit!)
  addBox(gs2, 1.2, 7.6, 11.6, -239.4, 3.8, -76.8, matConcLight);
  addBox(gs2, 226, 0.42, 11.2, -126.0, 2.55, -77.0, matConcLight);
  addBox(gs2, 226, 0.42, 11.2, -126.0, 5.10, -77.0, matConcLight);
  addBox(gs2, 226, 0.14, 10.6, -126.0, 2.30, -77.0, matInteriorCeil);
  addBox(gs2, 226, 0.14, 10.6, -126.0, 4.85, -77.0, matInteriorCeil);
  addBox(gs2, 226, 0.14, 10.6, -126.0, 7.38, -77.0, matInteriorCeil);
  for (const py of [1.05, 3.35, 5.90]) addBox(gs2, 226, 0.65, 0.30, -126.0, py, -82.4, matConcMid);
  for (let cx = -236; cx <= -16; cx += 13.75) {
    addBox(gs2, 1.05, 7.8, 1.05, cx, 3.9, -82.0, matConcLight);
  }
  const portholeBand = new T.Mesh(new T.BoxGeometry(228, 5.4, 11.4), [
    matConcLight, matConcLight, matConcMid, matCanopySoffit, matConcLight, matPortholeWall,
  ]);
  portholeBand.position.set(-126.0, 10.3, -77.2);
  gs2.add(portholeBand);
  const nwCanopy = new T.Mesh(new T.BoxGeometry(232, 0.72, 16.5), matCanopyRoof);
  nwCanopy.position.set(-126.0, 17.0, -76.5);
  nwCanopy.rotation.x = 0.16;
  gs2.add(nwCanopy);
  for (let cx = -236; cx <= -16; cx += 13.75) {
    addBox(gs2, 0.56, 4.4, 0.56, cx, 15.0, -82.2, matConcDark);
  }

  // Enclosed White MTR Racecourse Station Pedestrian Footbridge spanning NW over Slip Road & Tai Po Road (piers clear of lanes! 01.jpg, 19.jpg!)
  addBox(gs2, 9.4, 4.4, 76.0, -184.0, 10.6, -118.0, matConcWhite);
  addBox(gs2, 9.7, 2.0, 74.0, -184.0, 10.7, -118.0, matGlass);
  addBox(gs2, 10.0, 0.55, 76.4, -184.0, 13.0, -118.0, matCanopyRoof);
  addBox(gs2, 1.6, 8.8, 1.6, -184.0, 4.4, -101.0, matConcMid);
  addBox(gs2, 1.6, 8.8, 1.6, -184.0, 4.4, -143.0, matConcMid);

  // Low 2-Storey Recessed Link Terrace between GS2 Porthole Gallery & Parade Ring + continuous paved rear concourse sealing all 4 site holes!
  const rearConcoursePad = makeFeatheredRect(128, 78, 6, 4, 0.038, 0.02, { l: 10, r: 0, t: 0, b: 0 }, matAsphaltFade, 0.04, 0);
  rearConcoursePad.position.set(0.0, 0, -64.0);
  gGrandstands.add(rearConcoursePad);
  const lowLink = new T.Mesh(new T.BoxGeometry(34.0, 8.6, 26.0), [
    matEndFacade, matEndFacade, matConcMid, matConcDark, matEndFacade, matEndFacade,
  ]);
  lowLink.position.set(-4.0, 4.3, -58.0);
  gGrandstands.add(lowLink);
  addBox(gGrandstands, 35.0, 0.9, 27.0, -4.0, 8.9, -58.0, matConcLight);

  // TAI PO ROAD FULL DUAL-CARRIAGEWAY CORRIDOR + CENTRAL MEDIAN DIVIDER + FEATHERED NW EMBANKMENT (19.jpg 2025-10, 03.jpg, map-close! Fix #4 & #5!)
  const tpCurve = new T.CatmullRomCurve3([
    new T.Vector3(-305, 0, -109),
    new T.Vector3(-210, 0, -114),
    new T.Vector3(-100, 0, -121),
    new T.Vector3(10, 0, -129),
    new T.Vector3(110, 0, -135),
    new T.Vector3(235, 0, -142),
  ]);
  // 1) Slip road & Parade Ring pylon promenade (+12.4 .. +36 m SE of highway centerline, 0-thickness feathered at SW/NE ends!)
  gGrandstands.add(makeFeatheredCorridor(tpCurve, far ? 24 : 48, [
    [12.2, 0.045, 1.0, 0.96],
    [22.0, 0.045, 1.0, 0.98],
    [35.5, 0.045, 1.0, 0.96],
    [40.0, 0.02, 0.0, 0.90],
  ], 42.0, matPromFade, 0.04, 0));
  // 2) Dual 3-lane Tai Po Road dark asphalt highway (-12.4 .. +12.4 m, 0-thickness feathered smoothly at SW & NE ends!)
  const tpRoadMesh = makeFeatheredCorridor(tpCurve, far ? 24 : 48, [
    [-12.6, 0.03, 0.85, 0.86],
    [-11.8, 0.035, 1.0, 0.92],
    [0.0, 0.04, 1.0, 0.95],
    [11.8, 0.035, 1.0, 0.92],
    [12.6, 0.03, 0.85, 0.86],
  ], 44.0, matAsphaltFade, 0.05, 1);
  gGrandstands.add(tpRoadMesh);
  // 3) Outward-sloping NW grass & tree highway embankment (-12.4 .. -35 m NW, melting seamlessly alpha 1 -> 0 into dark map!)
  gGrandstands.add(makeFeatheredCorridor(tpCurve, far ? 24 : 48, [
    [-12.2, 0.035, 1.0, 0.94],
    [-16.5, 0.025, 0.88, 0.88],
    [-24.5, -0.01, 0.38, 0.78],
    [-35.0, -0.05, 0.0, 0.68],
  ], 44.0, matMeadowFade, 0.018, -1));
  // 4) Continuous tapered concrete Central Median Divider (分隔帶) between NB & SB 3-lane carriageways (19.jpg center!)
  (() => {
    const steps = far ? 22 : 44, pts = tpCurve.getSpacedPoints(steps), totalLen = tpCurve.getLength();
    const pos = [], idx = [];
    let dLen = 0;
    for (let i = 0; i <= steps; i++) {
      const p = pts[i];
      if (i > 0) dLen += p.distanceTo(pts[i - 1]);
      const pPrev = pts[Math.max(0, i - 1)], pNext = pts[Math.min(steps, i + 1)];
      const tx = pNext.x - pPrev.x, tz = pNext.z - pPrev.z, l = Math.hypot(tx, tz) || 1;
      const nx = -tz / l, nz = tx / l;
      const endScale = smooth01(26, 52, dLen) * smooth01(26, 52, totalLen - dLen);
      const h = 0.96 * endScale, wb = 1.05, wt = 0.46;
      pos.push(
        p.x - nx * wb, 0.02, p.z - nz * wb,
        p.x - nx * wt, 0.02 + h, p.z - nz * wt,
        p.x + nx * wt, 0.02 + h, p.z + nz * wt,
        p.x + nx * wb, 0.02, p.z + nz * wb
      );
      if (i < steps) {
        const a = i * 4, b = (i + 1) * 4;
        for (let s = 0; s < 3; s++) idx.push(a + s, a + s + 1, b + s, a + s + 1, b + s + 1, b + s);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    gGrandstands.add(new T.Mesh(g, matConcLight));
  })();

  // -------------------------------------------------------------------------
  // 7. COVERED PARADE RING (馬匹亮相圈, 2004, OSM ways 775258669 / 775262795 / 775262798)
  //    Center: X = 97.2 m, Z = -66.2 m (directly behind Grandstand I)
  // -------------------------------------------------------------------------
  const PR_X = 97.2, PR_Z = -66.2;
  const gParadeBase = new T.Group();
  gParadeBase.position.set(PR_X, 0, PR_Z);
  gParade.add(gParadeBase);

  function makeStadiumShape(halfStraight, radius) {
    const sh = new T.Shape();
    sh.absarc(+halfStraight, 0, radius, -Math.PI / 2, Math.PI / 2, false);
    sh.absarc(-halfStraight, 0, radius, Math.PI / 2, Math.PI * 1.5, false);
    sh.closePath();
    return sh;
  }

  // Flush 0-thickness feathered Parade Ring concourse deck extending NW & NE seamlessly under pylon bases (sealing NE pocket!)
  const prDeck = makeFeatheredRect(172, 114, 8, 6, 0.08, 0.02, { l: 10, r: 22, t: 10, b: 0 }, matPromFade, 0.05, 1);
  prDeck.position.set(10, 0, -6.0);
  gParadeBase.add(prDeck);

  // Iconic terracotta-red rubberized horse-walking ring surrounding the emerald paddock lawn
  const walkRingGeo = new T.ShapeGeometry(makeStadiumShape(18.5, 16.5), 28);
  walkRingGeo.rotateX(-Math.PI / 2);
  const walkRing = new T.Mesh(walkRingGeo, matWalkRed);
  walkRing.position.set(1.2, 0.20, 4.4);
  gParadeBase.add(walkRing);

  // Smooth uniform deep emerald Parade Ring paddock lawn (ZERO checkerboard stripes! 02.jpg, 05.jpg, F11!)
  const paddockGeo = new T.ShapeGeometry(makeStadiumShape(17.5, 11.2), 28);
  paddockGeo.rotateX(-Math.PI / 2);
  const pUV = paddockGeo.attributes.uv;
  for (let i = 0; i < pUV.count; i++) pUV.setXY(i, pUV.getX(i) * 0.06, pUV.getY(i) * 0.06);
  const paddockLawn = new T.Mesh(paddockGeo, matParadeLawn);
  paddockLawn.position.set(1.2, 0.24, 4.4);
  gParadeBase.add(paddockLawn);

  // Giant circular navy-blue & gold HKJC Emblem inlaid at dead center of the Parade Ring grass
  const prMedallion = new T.Mesh(new T.CircleGeometry(5.4, 32), matHkjcMedallion);
  prMedallion.rotation.x = -Math.PI / 2;
  prMedallion.position.set(1.2, 0.28, 4.4);
  gParadeBase.add(prMedallion);

  // NW Saddling Stalls Arcade: deeply recessed back wall + continuous 2F sky-reflective glazed observation gallery (05.jpg, F13/F15/F16!)
  addBox(gParadeBase, 92, 5.0, 3.2, 0, 2.5, -24.4, matConcLight);       // weathered concrete outer rear wall of stalls
  addBox(gParadeBase, 94, 0.72, 10.6, 0, 5.15, -21.2, matConcLight);    // 2F observation gallery floor slab
  addBox(gParadeBase, 94, 0.65, 10.6, 0, 9.75, -21.2, matConcLight);    // 2F observation gallery roof slab
  addBox(gParadeBase, 92, 0.24, 8.8, 0, 9.25, -21.2, matInteriorCeil);  // warm lit 2F gallery ceiling
  addBox(gParadeBase, 92, 4.1, 1.0, 0, 7.45, -25.2, matPrBalcBack);     // 2F gallery rear wall
  addBox(gParadeBase, 91, 3.85, far ? 1.2 : 0.22, 0, 7.45, -16.6, matParadeGlass); // continuous sky-reflective 2F glass gallery
  if (far) addBox(gParadeBase, 92, 4.9, 6.2, 0, 2.45, -20.2, matSaddleStone);
  // Parade Ring Digital LED Tote Screen (UNIQUE 3-section paddock tote texture! 05.jpg, F8!)
  addBox(gParadeBase, 26.8, 6.2, 2.4, 0, 8.4, -15.6, matConcMid);
  const prTote = new T.Mesh(new T.PlaneGeometry(24.4, 5.0), matParadeScreen);
  prTote.position.set(0, 8.4, -14.35);
  gParadeBase.add(prTote);

  // Curved / horseshoe concrete Parade Ring spectator tiers (far simplified; close adds smooth curved seats & handrails!)
  for (let s = 0; s < 5; s++) {
    addBox(gParadeBase, 84, 0.70, 1.9, 1.2, 0.58 + s * 0.70, 23.4 + s * 1.85, matConcLight);
    if (far) addBox(gParadeBase, 80, 0.34, 1.1, 1.2, 1.02 + s * 0.70, 23.4 + s * 1.85, matSeatBlue);
  }
  for (let s = 0; s < 4; s++) {
    addBox(gParadeBase, 2.2, 0.70, 32, -38.5 - s * 2.1, 0.55 + s * 0.70, 4.4, matConcLight);
    if (far) addBox(gParadeBase, 1.2, 0.34, 30, -38.5 - s * 2.1, 0.98 + s * 0.70, 4.4, matSeatBlue);
  }

  // Distant ("map") sleek low-slung airfoil Parade Ring 5-bay roof & soaring leaning pylons ONLY when far === true! (F4!)
  if (far) {
    for (let b = 0; b < 5; b++) {
      const bx = -48.8 + b * 24.4;
      const shell = new T.Mesh(new T.CylinderGeometry(11.6, 11.6, 94, 10, 1, false, 0, Math.PI), matMembrane);
      shell.scale.set(1.0, 1.0, 0.16);
      shell.rotation.set(Math.PI / 2 - 0.14, 0, Math.PI / 2);
      shell.position.set(bx, 18.8, 0);
      gParadeBase.add(shell);
    }
    for (let p = 0; p < 6; p++) {
      const px = -61.0 + p * 24.4;
      const pylon = new T.Mesh(unitCyl, matCanopySteel);
      pylon.scale.set(0.76, 48.0, 0.76);
      pylon.position.set(px, 22.8, -53.2);
      pylon.rotation.x = -0.36;
      gParadeBase.add(pylon);
    }
  }

  // -------------------------------------------------------------------------
  // 8. WINNING POST ARCH & GROUNDED DIAMOND VISION INFIELD TOTE SCOREBOARDS (F1, F8!)
  // -------------------------------------------------------------------------
  const gDiamond = new T.Group();
  gDiamond.position.set(77.0, 0, 126.5);
  gDiamond.rotation.y = STRAIGHT_ROT;
  gScoreboards.add(gDiamond);

  if (far) {
    addBox(gDiamond, 74.0, 10.2, 3.2, 0, 6.3, 0, matConcWhite);
    addBox(gDiamond, 72.0, 1.4, 3.0, 0, 0.7, 0, matConcMid);
  }
  const dvScreen = new T.Mesh(new T.PlaneGeometry(61.0, 7.8), matToteScreen);
  dvScreen.position.set(0, 6.30, -1.24);
  dvScreen.rotation.y = Math.PI;
  gDiamond.add(dvScreen);
  for (const sx of [-33.9, +33.9]) {
    const med = new T.Mesh(new T.CircleGeometry(1.92, 24), matHkjcMedallion);
    med.position.set(sx, 6.45, -1.78);
    med.rotation.y = Math.PI;
    gDiamond.add(med);
  }

  // Secondary SW Infield Tote Scoreboard — solidly grounded plinth, FULL-HEIGHT rear ribs down to y=0, UNIQUE screen texture! (F1, F8!)
  const gSecBoard = new T.Group();
  gSecBoard.position.set(-72.0, 0, 134.5);
  gSecBoard.rotation.y = STRAIGHT_ROT;
  addBox(gSecBoard, 48.0, 8.8, 2.8, 0, 5.7, 0, matConcWhite);
  addBox(gSecBoard, 48.4, 0.55, 3.2, 0, 10.25, 0, matConcLight);
  // Continuous grounded base plinth + rear equipment room (top cleanly meets shell at y=1.30, proud front -> zero flicker!)
  addBox(gSecBoard, 47.6, 1.30, 3.16, 0, 0.65, 0.14, matConcMid);
  addBox(gSecBoard, 36.0, 2.6, 2.2, 0, 1.3, 2.0, matConcMid);
  addBox(gSecBoard, 46.0, 0.24, 1.0, 0, 3.4, 1.85, matSteelGrey);
  addBox(gSecBoard, 46.0, 0.24, 1.0, 0, 7.0, 1.85, matSteelGrey);
  // All 7 rear vertical steel ribs extend ALL THE WAY DOWN to y=0.0! (F1!)
  for (let i = 0; i < 7; i++) addBox(gSecBoard, 0.36, 9.8, 0.68, -21 + i * 7, 4.9, 1.65, matConcMid);
  const secScreen = new T.Mesh(new T.PlaneGeometry(43.5, 6.8), matSecScreen);
  secScreen.position.set(0, 5.8, -1.46);
  secScreen.rotation.y = Math.PI;
  gSecBoard.add(secScreen);
  gScoreboards.add(gSecBoard);

  // Winning Post Arch position along inner turf rail (world X=118.0, Z=84.5, dead-aligned with Judges' Box!)
  const gWinPost = new T.Group();
  gWinPost.position.set(118.0, 0, 84.5);
  gWinPost.rotation.y = STRAIGHT_ROT;
  gScoreboards.add(gWinPost);
  if (far) {
    const farArch = new T.Mesh(new T.TorusGeometry(5.1, 0.55, 6, 16, Math.PI), matYellowArch);
    farArch.position.set(0, 1.9, 0);
    gWinPost.add(farArch);
    addBox(gWinPost, 0.4, 6.6, 0.4, 0, 3.3, 0, matYellowArch);
  }

  // -------------------------------------------------------------------------
  // 9. PERIMETER FLOODLIGHT MASTS (28 tapered masts + dark-green pedestals + mid platforms at y=17.8 m -> terrain 0/0! F19!)
  // -------------------------------------------------------------------------
  const floodCoords = [
    [-290, 148], [-210, 143], [-130, 138], [-25, 132], [128, 126], [195, 148],
    [244, 200], [244, 264], [195, 318], [110, 342], [20, 344], [-75, 346],
    [-175, 348], [-275, 348], [-350, 310], [-370, 240], [-348, 178],
    [295, 105], [344, 225], [295, 355], [160, 412], [35, 415], [-95, 418],
    [-225, 421], [-355, 422], [-485, 355], [-508, 245], [-468, 135],
  ];
  const texFloodRack = hk.canvas(256, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#9aa6ac";
    for (const ry of [18, 56, 94]) c.fillRect(6, ry, w - 12, 8);
    for (const rx of [20, 122, 224]) c.fillRect(rx, 8, 10, h - 16);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 6; col++) {
        const lx = 18 + col * 38, ly = 10 + row * 38;
        c.fillStyle = "#525c62"; c.fillRect(lx, ly, 26, 22);
        c.fillStyle = "#e6eef4"; c.fillRect(lx + 3, ly + 3, 20, 15);
      }
    }
  });
  const floodRackGeo = new T.PlaneGeometry(5.2, 2.7);
  const floodLampGeo = new T.PlaneGeometry(5.4, 3.0);
  const matFloodRack = new T.MeshStandardMaterial({
    map: texFloodRack, alphaTest: 0.4, roughness: 0.42, metalness: 0.45, side: T.DoubleSide,
  });
  const matFloodFace = new T.MeshBasicMaterial({ color: "#ffffff", toneMapped: false, side: T.DoubleSide });
  const poleInst = new T.InstancedMesh(openCyl, matConcWhite, floodCoords.length);
  const basePedInst = new T.InstancedMesh(unitCyl, matPatrolGreen, floodCoords.length);
  const midPlatInst = new T.InstancedMesh(unitBox, matSteelGrey, floodCoords.length);
  const headInst = new T.InstancedMesh(floodRackGeo, matFloodRack, floodCoords.length);
  const nightLampInst = new T.InstancedMesh(floodLampGeo, matFloodFace, floodCoords.length);
  floodCoords.forEach(([fx, fz], i) => {
    const poleH = 34.0;
    const yaw = Math.atan2(-30 - fx, 220 - fz);
    dummy.position.set(fx, poleH / 2, fz);
    dummy.scale.set(0.48, poleH, 0.48);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    poleInst.setMatrixAt(i, dummy.matrix);

    // Dark-green ground equipment pedestal (10.jpg, 13.jpg)
    dummy.position.set(fx, 1.15, fz);
    dummy.scale.set(0.78, 2.3, 0.78);
    dummy.updateMatrix();
    basePedInst.setMatrixAt(i, dummy.matrix);

    // Mid-mast maintenance platform strictly at y = 17.8 m (< 20 m -> terrain stays 0/0! 13.jpg)
    dummy.position.set(fx, 17.8, fz);
    dummy.scale.set(2.3, 0.34, 1.5);
    dummy.rotation.set(0, yaw, 0);
    dummy.updateMatrix();
    midPlatInst.setMatrixAt(i, dummy.matrix);

    // Pitched 44 deg toward track (normal.y = sin(44 deg) = 0.69 < cos(32 deg) = 0.848 -> terrain 0/0!)
    dummy.position.set(fx, poleH + 0.6, fz);
    dummy.scale.set(1, 1, 1);
    dummy.rotation.order = "YXZ";
    dummy.rotation.set(0.76, yaw, 0);
    dummy.updateMatrix();
    headInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(fx + Math.sin(yaw) * 0.22, poleH + 0.48, fz + Math.cos(yaw) * 0.22);
    dummy.updateMatrix();
    nightLampInst.setMatrixAt(i, dummy.matrix);
    dummy.rotation.order = "XYZ";
  });
  [poleInst, basePedInst, midPlatInst, headInst, nightLampInst].forEach((im) => { im.instanceMatrix.needsUpdate = true; });
  gFloods.add(poleInst, basePedInst, midPlatInst, headInst);
  gNight.add(nightLampInst);

  // Warm interior glow bands for BOTH Grandstands I & II & Parade Ring in night racing view
  const gNightGs2 = new T.Group();
  gNightGs2.position.set(-48.0, 0, 0.0);
  gNightGs2.rotation.y = STRAIGHT_ROT;
  gNight.add(gNightGs2);
  for (let i = 0; i < 4; i++) {
    addBox(gNight, 214, 2.2, 0.4, 73.0, deckY[i] + 1.65, deckZ[i] - 1.5, matGlowWarm);
    addBox(gNightGs2, 224, 2.1, 0.4, -128.0, deckY2[i] + 1.55, deckZ[i] - 0.5, matGlowWarm);
  }
  addBox(gNight, 118, 1.8, 0.4, 97.0, 12.2, -31.8, matGlowWarm);
  addBox(gNight, 118, 1.8, 0.4, 97.0, 16.5, -31.2, matGlowWarm);

  // -------------------------------------------------------------------------
  // 10. CLOSE-UP & VIEWER HYBRID ENHANCEMENTS (All 6 Blender Meshes + HK_PROPS.garden/roadside/street)
  // -------------------------------------------------------------------------
  let closeHooks = null;
  if (!far && typeof window.buildShatinRacecourseClose === "function") {
    closeHooks = window.buildShatinRacecourseClose({
      T, root, hk, far, atlas, rand, STRAIGHT_ROT, PR_X, PR_Z, detail,
      turfLoop, awtLoop, treeSpecs, shrubBeds, pathMeshes, prDeck, tpCurve,
      screens: { dvScreen, secScreen, prTote },
      asphaltMeshes: [],
      arenas: ARENAS,
      groups: { gGrandstands, gs1, gs2, gParade, gParadeBase, gScoreboards, gDiamond, gWinPost, gTracks, gChute, gPenfold, gNight },
      mats: {
        matConcWhite, matConcLight, matConcMid, matConcDark, matSaddleStone, matStableBrick, matStoneBank, matCanopyRoof,
        matCanopySoffit, matDeckShadow, matCanopySteel, matConcourseRoof, matMembrane, matGlass, matDarkGlass, matParadeGlass,
        matInteriorCeil, matInteriorWall, matPrBalcBack, matPromWalk, matAWT, matRailWhite, matSteelGrey, matPatrolGreen,
        matYellowArch, matHkjcNavy, matHkjcMedallion, matHkjcBanner, matToteScreen,
        matSeatBlue, matSeatTaupe, matSeatYellow, matGazeboTile, matGazeboRed, matHedge, matBark, matGlowWarm, matGlowFlood,
        matPortholeWall, matRearFacade, matEndFacade, matPathCream, matTurf, matTurfFade, matInfieldLawn, matPenfoldTerrain,
        matMeadowFade, matLakeWater,
      },
      helpers: { addBox, unitBox, unitCyl, paintHkjcEmblem, parkHeight, isInLake },
    });
  }

  // -------------------------------------------------------------------------
  // 11. DEDICATED VIEWER CAMERAS & NIGHT RACING SWITCH
  // -------------------------------------------------------------------------
  const cam = (x, y, z, theta, rest) => ({
    target: [+(OX - x).toFixed(2), y, +(OZ - z).toFixed(2)],
    theta: +((((theta + Math.PI) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI).toFixed(3),
    ...rest,
  });
  const views = {
    orbit: cam(-45, 14, 120, 0.42, {
      phi: 1.04,
      span: 330,
      frameWidth: 850,
      note: "沙田馬場 1:1 實距全景：第一及二座看台、馬匹亮相圈五跨斜拉天幕、雙跑道與彭福公園",
    }),
    grandstands: cam(-22, 15, 8, 0.34, {
      phi: 1.38,
      distance: 190,
      fieldOfView: 48,
      note: "第一及二座看台跑道立面：深青綠公眾平台、階梯藍黃座位、四層玻璃廂房與懸挑鋼桁架天幕",
    }),
    // SW -> NE view inside Parade Ring (Saddling Stalls LEFT, GS1 Balconies RIGHT, NE 2F Glass Pavilion CENTER — exact 02.jpg/05.jpg!)
    parade: cam(104, 10.5, -63, -1.52, {
      phi: 1.43,
      distance: 66,
      fieldOfView: 60,
      note: "馬匹亮相圈（2004，西南望東北）：五跨飛翼形 PTFE 透光天幕、立體鋼桁架、裝鞍格磚柱與東北觀景樓",
    }),
    finish: cam(96, 6.5, 108, 2.74, {
      phi: 1.46,
      distance: 78,
      fieldOfView: 50,
      note: "終點柱黃色拱門、裁判箱與七十米彩色大螢幕（Diamond Vision）實景軸線",
    }),
    penfold: cam(-56, 9, 224, 0.46, {
      phi: 1.33,
      distance: 168,
      fieldOfView: 50,
      note: "跑道內圈彭福公園：石岸波光雙湖、濃密熱帶林蔭、奧運五環雕塑、單層黃瓦雙涼亭與看台遠景",
    }),
    // Lower closer Tai Po Rd street angle showing full porthole gallery, open carpark, stair towers & low-slung airfoil canopy (03.jpg!)
    pylons: cam(-18, 12, -74, 3.74, {
      phi: 1.44,
      distance: 148,
      fieldOfView: 54,
      note: "大埔公路北側立面：六支斜拉雙塔柱、飛翼形天幕、第二座看台全段圓窗走廊與多層開放停車場",
    }),
    roofs: cam(-55, 10, 125, 0.0, {
      phi: 0.14,
      span: 520,
      frameWidth: 940,
      note: "正上方鳥瞰對照地政總署 Z17／Z19 數碼正射影像",
    }),
    night: cam(62, 14, 34, 0.48, {
      phi: 1.33,
      distance: 188,
      fieldOfView: 50,
      exposure: 0.86,
      lightScale: [0.34, 0.36, 0.44],
      note: "沙田夜賽燈景：高杆泛光燈陣、彩色大螢幕、亮燈玻璃廂房與馬匹亮相圈透光天幕",
    }),
  };

  root.userData.detailViews = views;
  root.userData.setPreviewView = (id) => {
    const night = id === "night";
    gNight.visible = night;
    hk.strength.value = night ? 0.18 : 1.0;
    matToteScreen.emissiveIntensity = night ? 1.15 : 0.44;
    matSecScreen.emissiveIntensity = night ? 1.10 : 0.42;
    matParadeScreen.emissiveIntensity = night ? 1.15 : 0.46;
    matMembrane.emissiveIntensity = night ? 0.50 : 0.16;
    matFloodRack.emissive?.set(night ? "#d8ecff" : "#000000");
    matFloodRack.emissiveIntensity = night ? 1.6 : 0.0;
    closeHooks?.setNight?.(night);
  };

  hk.finish();
  return root;
};
