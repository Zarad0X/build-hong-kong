/* Sha Tin Che Kung Temple (沙田車公廟), 7 Che Kung Miu Road, Tai Wai, Sha Tin.
 * Local metres about [114.1829285, 22.3734065], heading 52.75°:
 *   +Z faces SW (232.75°) Main Entrance Gatehouse & Chui Tin St forecourt;
 *   -Z faces NE (52.75°) Main Hall (車公殿) & Grade II Old Che Kung Temple (車公古廟);
 *   -X faces NW (322.75°) Drum Tower (鼓樓) & Che Kung Miu Road;
 *   +X faces SE (142.75°) Bell Tower (鐘樓) & Yuen Shan wooded slope.
 * Footprints from OSM way/137331476, 137331553, 137331575, 137331578, 137331587, 137331570 & 137331592;
 * calibrated to 2025-11 & 2018-10 dated photographs. */
window.buildCheKungTemple = function buildCheKungTemple(detail) {
  const T = window.THREE;
  const far = detail === "map";
  const root = new T.Group();
  const hk = window.makeHKFinishes(root, detail);
  const { lerp, clamp } = T.MathUtils;
  const PI = Math.PI, TAU = 2 * PI;
  const v = (x, y, z) => new T.Vector3(x, y, z);

  const grp = (name, p = root) => {
    const g = new T.Group();
    g.name = name;
    p.add(g);
    return g;
  };

  const gGround = grp("ck_ground");
  const gGate = grp("ck_gatehouse");
  const gCloister = grp("ck_cloister");
  const gTowers = grp("ck_bell_drum_towers");
  const gCourt = grp("ck_courtyard");
  const gMain = grp("ck_main_hall");
  const gOld = grp("ck_old_temple");
  const gRear = grp("ck_rear_wings");
  const gPlanting = grp("ck_planting");
  const gNight = grp("ck_night");

  let seed = 19940203;
  function rand() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  function makeTex(w, h, draw, repeat = true) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"), w, h);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = far ? 2 : 8;
    if (repeat) tex.wrapS = tex.wrapT = T.RepeatWrapping;
    return tex;
  }

  const mat = (color, roughness = 0.82, extra = {}) =>
    new T.MeshStandardMaterial({ color, roughness, ...extra });

  // Procedural masonry, mid-grey mottled granite slabs, herringbone brick, Qing grey brick & dark jade tiles
  function ashlarTex(baseRGB, joint, rows, cols, jitter = 18) {
    return makeTex(256, 256, (c, w, h) => {
      c.fillStyle = joint;
      c.fillRect(0, 0, w, h);
      const cw = w / cols, ch = h / rows;
      for (let j = 0; j < rows; j++) {
        for (let i = -1; i <= cols; i++) {
          const x = (i + (j % 2) * 0.5) * cw, y = j * ch;
          const d = Math.round((rand() - 0.5) * jitter);
          c.fillStyle = `rgb(${baseRGB.map(n => clamp(n + d, 0, 255)).join(",")})`;
          c.fillRect(x + 1.3, y + 1.3, cw - 2.4, ch - 2.4);
          c.fillStyle = "rgba(255,252,244,0.08)";
          c.fillRect(x + 1.3, y + 1.3, cw - 2.4, 1.2);
        }
      }
      for (let k = 0; k < 2000; k++) {
        c.fillStyle = k % 3 ? "rgba(35,38,36,0.12)" : "rgba(250,248,242,0.09)";
        const s = 0.7 + rand() * 1.5;
        c.fillRect(rand() * w, rand() * h, s, s);
      }
    });
  }

  function roofTileTex(palette, baseHex, highlight) {
    return makeTex(512, 256, (c, w, h) => {
      c.fillStyle = baseHex;
      c.fillRect(0, 0, w, h);
      const colW = 24;
      for (let x = 0; x < w; x += colW) {
        const colTone = palette[Math.floor(rand() * palette.length)];
        c.fillStyle = colTone;
        c.fillRect(x + 2, 0, colW - 4, h);
        for (let y = 0; y < h; y += 26) {
          const yOff = y + ((x / colW) % 2) * 4;
          const vShift = Math.floor((rand() - 0.5) * 44);
          c.fillStyle = vShift > 0 ? `rgba(218,228,220,${(vShift / 170).toFixed(3)})` : `rgba(22,34,28,${(-vShift / 145).toFixed(3)})`;
          c.fillRect(x + 2, yOff, colW - 4, 24);
          c.fillStyle = "rgba(18,28,24,0.46)";
          c.fillRect(x + 1, yOff, colW - 2, 2.2);
        }
        c.fillStyle = highlight;
        c.fillRect(x + 5.5, 0, 5.0, h);
        c.fillStyle = "rgba(24,36,30,0.48)";
        c.fillRect(x + colW - 4.2, 0, 4.2, h);
      }
      for (let p = 0; p < 28; p++) {
        const gx = rand() * w, gy = rand() * h, gr = 24 + rand() * 58;
        const g = c.createRadialGradient(gx, gy, 2, gx, gy, gr);
        g.addColorStop(0, p % 2 ? "rgba(38,48,42,0.18)" : "rgba(198,208,200,0.14)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = g;
        c.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
      }
    });
  }

  // Aged worn light-grey granite courtyard flagstones with soft weathered joints & foot-traffic patina (31/32.jpg!)
  const courtPaveTex = makeTex(512, 512, (c, w, h) => {
    c.fillStyle = "#8a8e89";
    c.fillRect(0, 0, w, h);
    const rows = 8, cols = 8, cw = w / cols, ch = h / rows;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const d = Math.round((rand() - 0.5) * 26);
        const warm = Math.round((rand() - 0.5) * 7);
        c.fillStyle = `rgb(${clamp(186 + d + warm, 0, 255)},${clamp(188 + d, 0, 255)},${clamp(183 + d - warm, 0, 255)})`;
        c.fillRect(i * cw + 1.4, j * ch + 1.4, cw - 2.6, ch - 2.6);
      }
    }
    for (let p = 0; p < 34; p++) {
      const gx = rand() * w, gy = rand() * h, gr = 28 + rand() * 76;
      const g = c.createRadialGradient(gx, gy, 3, gx, gy, gr);
      g.addColorStop(0, p % 2 ? "rgba(68,72,68,0.16)" : "rgba(232,232,226,0.13)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g;
      c.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
    }
    for (let k = 0; k < 3200; k++) {
      c.fillStyle = k % 3 ? "rgba(52,55,52,0.12)" : "rgba(242,240,234,0.10)";
      c.fillRect(rand() * w, rand() * h, 0.9 + rand() * 1.8, 0.9 + rand() * 1.8);
    }
  });
  courtPaveTex.repeat.set(13, 13);

  const terracePaveTex = ashlarTex([188, 190, 185], "#8d918c", 8, 8, 22);
  terracePaveTex.repeat.set(6, 6);

  const foreBrickTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#6c6662";
    c.fillRect(0, 0, w, h);
    const step = 16;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const horiz = ((x / step) + (y / step)) % 2 === 0;
        const d = Math.round((rand() - 0.5) * 20);
        c.fillStyle = `rgb(${clamp(158 + d, 0, 255)},${clamp(140 + d, 0, 255)},${clamp(132 + d, 0, 255)})`;
        if (horiz) c.fillRect(x + 1, y + 1, step * 2 - 2, step - 2);
        else c.fillRect(x + 1, y + 1, step - 2, step * 2 - 2);
      }
    }
    for (let k = 0; k < 1400; k++) {
      c.fillStyle = k % 2 ? "rgba(42,38,36,0.14)" : "rgba(225,218,212,0.10)";
      c.fillRect(rand() * w, rand() * h, 1.2, 1.2);
    }
  });
  foreBrickTex.repeat.set(16, 3);

  const footpathTex = ashlarTex([124, 127, 124], "#5d605e", 16, 10, 20);
  footpathTex.repeat.set(6, 36);

  const graniteBaseTex = ashlarTex([138, 136, 129], "#68665f", 5, 4, 22);

  // Sun-aged rose-crimson stucco with soft organic rain-wash patina (NO polka-dots or dark streaks!)
  const crimsonStuccoTex = makeTex(512, 512, (c, w, h) => {
    c.fillStyle = "#e6d8d8";
    c.fillRect(0, 0, w, h);
    // Broad soft atmospheric plaster tonal clouds visible both close and from aerial/map views
    for (let p = 0; p < 24; p++) {
      const gx = rand() * w, gy = rand() * h, rx = 65 + rand() * 115, ry = 48 + rand() * 90;
      const g = c.createRadialGradient(gx, gy, 6, gx, gy, rx);
      g.addColorStop(0, p % 2 ? "rgba(136,86,90,0.12)" : "rgba(255,248,246,0.12)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.save(); c.translate(gx, gy); c.scale(1, ry / rx); c.translate(-gx, -gy);
      c.fillStyle = g; c.fillRect(gx - rx, gy - rx, rx * 2, rx * 2);
      c.restore();
    }
    // Gentle top-eave rain-wash darkening & subtle base dampness band (水漬)
    const topWash = c.createLinearGradient(0, 0, 0, h * 0.42);
    topWash.addColorStop(0, "rgba(84,48,52,0.22)");
    topWash.addColorStop(0.55, "rgba(96,58,62,0.08)");
    topWash.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = topWash;
    c.fillRect(0, 0, w, h * 0.42);
    const botSplash = c.createLinearGradient(0, h * 0.84, 0, h);
    botSplash.addColorStop(0, "rgba(0,0,0,0)");
    botSplash.addColorStop(1, "rgba(74,48,46,0.18)");
    c.fillStyle = botSplash;
    c.fillRect(0, h * 0.84, w, h * 0.16);
    for (let s = 0; s < 18; s++) {
      const sx = rand() * w, sw = 6 + rand() * 18, sh = 90 + rand() * 200;
      const dg = c.createLinearGradient(sx, 0, sx, sh);
      dg.addColorStop(0, "rgba(86,50,54,0.10)");
      dg.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = dg;
      c.fillRect(sx, 0, sw, sh);
    }
    c.fillStyle = "rgba(124,74,80,0.20)";
    c.fillRect(256, 0, 1.4, h);
    for (let k = 0; k < 5200; k++) {
      c.fillStyle = k % 3 ? "rgba(136,94,98,0.08)" : "rgba(255,248,246,0.08)";
      c.fillRect(rand() * w, rand() * h, 1.0 + rand() * 1.3, 1.0 + rand() * 1.3);
    }
  });
  crimsonStuccoTex.repeat.set(1, 1);

  // Weathered cream plaster texture with subtle rain streaks & tonal patina
  const creamStuccoTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#dfd9cc";
    c.fillRect(0, 0, w, h);
    for (let p = 0; p < 22; p++) {
      const gx = rand() * w, gy = rand() * h, gr = 24 + rand() * 64;
      const g = c.createRadialGradient(gx, gy, 2, gx, gy, gr);
      g.addColorStop(0, p % 2 ? "rgba(118,112,100,0.18)" : "rgba(255,252,244,0.14)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g;
      c.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
    }
    const tw = c.createLinearGradient(0, 0, 0, h * 0.30);
    tw.addColorStop(0, "rgba(96,92,82,0.24)");
    tw.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = tw;
    c.fillRect(0, 0, w, h * 0.30);
    for (let s = 0; s < 14; s++) {
      c.fillStyle = "rgba(98,92,82,0.12)";
      c.fillRect(rand() * w, 0, 2 + rand() * 6, 36 + rand() * 110);
    }
  });

  // Sun-faded burgundy-rose festival marquee canvas with wide spacing & subtle single gold tape seam (32.jpg!)
  const tentCanvasTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#9b4347";
    c.fillRect(0, 0, w, h);
    for (let p = 0; p < 20; p++) {
      const gx = rand() * w, gy = rand() * h, gr = 28 + rand() * 68;
      const g = c.createRadialGradient(gx, gy, 2, gx, gy, gr);
      g.addColorStop(0, p % 2 ? "rgba(62,22,26,0.18)" : "rgba(218,144,144,0.16)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g;
      c.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
    }
    // Single thin warm gold-ochre canvas seam stripe matching 32.jpg marquee folds
    c.fillStyle = "rgba(56,18,20,0.22)";
    c.fillRect(124, 0, 8, h);
    c.fillStyle = "#d4ad4c";
    c.fillRect(126, 0, 4.5, h);
    for (let x = 10; x < w; x += 22) {
      c.fillStyle = "rgba(255,228,220,0.05)";
      c.fillRect(x, 0, 4, h);
    }
  });

  const gardenTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#43543b";
    c.fillRect(0, 0, w, h);
    for (let k = 0; k < 2800; k++) {
      c.fillStyle = k % 3 === 0 ? "rgba(82,102,64,0.24)" : k % 3 === 1 ? "rgba(32,46,28,0.26)" : "rgba(104,98,78,0.16)";
      const s = 1 + rand() * 4.2;
      c.fillRect(rand() * w, rand() * h, s, s);
    }
  });
  gardenTex.repeat.set(14, 16);

  // Aged muted grey-green glazed barrel tiles matching 2025-11 (31.jpg — dusty sage grey-green with tile variation!)
  const emeraldTileTex = roofTileTex(
    ["#5d7569", "#6b8277", "#50685c", "#788d82", "#627a6e", "#4b6257", "#81958b", "#566e62"],
    "#2d3e36",
    "rgba(222,233,225,0.38)"
  );
  const oldGreenTileTex = roofTileTex(
    ["#5f7a72", "#526d65", "#6d867e", "#768e86", "#4b655e"],
    "#2c403a",
    "rgba(220,234,228,0.36)"
  );

  // Asphalt street texture for feathered Chui Tin Street apron (03.jpg)
  const asphaltTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#43474a";
    c.fillRect(0, 0, w, h);
    for (let k = 0; k < 2200; k++) {
      const g = 52 + Math.floor(rand() * 42);
      c.fillStyle = `rgb(${g},${g + 1},${g + 2})`;
      c.fillRect(rand() * w, rand() * h, 1.5, 1.5);
    }
  });
  asphaltTex.repeat.set(16, 3);

  const M = {
    courtPave: mat("#c4c7c2", 0.91, { map: courtPaveTex }),
    terracePave: mat("#c7cac4", 0.90, { map: terracePaveTex }),
    sanctuaryFloor: mat("#6d7276", 0.38, { metalness: 0.06 }),
    foreBrick: mat("#c4b6ae", 0.92, { map: foreBrickTex }),
    footpath: mat("#a4a7a4", 0.93, { map: footpathTex }),
    asphalt: mat("#82868a", 0.94, { map: asphaltTex }),
    gutter: mat("#565c60", 0.54, { metalness: 0.58 }),
    pebble: mat("#8c8f8a", 0.93),
    garden: mat("#48583e", 0.96, { map: gardenTex }),
    granite: mat("#a6a59d", 0.89, { map: graniteBaseTex, bumpMap: graniteBaseTex, bumpScale: 0.024 }),
    graniteLight: mat("#babab2", 0.88),
    graniteDark: mat("#3a3d40", 0.78),
    stoneDrum: mat("#9c9f99", 0.64),
    stoneDrumDark: mat("#4b4f4e", 0.60),
    lionGranite: mat("#5c605a", 0.92),
    warriorGranite: mat("#7d817b", 0.90),
    buffStep: mat("#c4b698", 0.84),
    rampTile: mat("#ccc6b8", 0.86),
    carvedAltar: mat("#bab4a8", 0.86),
    crimson: mat("#d35c65", 0.90, { map: crimsonStuccoTex, bumpMap: crimsonStuccoTex, bumpScale: 0.009 }),
    crimsonWall: mat("#c7545d", 0.91, { map: crimsonStuccoTex, bumpMap: crimsonStuccoTex, bumpScale: 0.009 }),
    crimsonBright: mat("#d15a63", 0.86),
    crimsonMaroon: mat("#501f22", 0.82),
    crimsonGable: mat("#bf5059", 0.90, { map: crimsonStuccoTex, side: T.DoubleSide }),
    tentRed: mat("#ddd0d0", 0.86, { map: tentCanvasTex, side: T.DoubleSide }),
    tentCoral: mat("#c86159", 0.88, { side: T.DoubleSide }),
    darkWood: mat("#5b3b34", 0.80),
    pavilionWood: mat("#6d443a", 0.68, { emissive: "#24130f", emissiveIntensity: 0.25 }),
    pavilionSoffit: mat("#6b493f", 0.86, { map: creamStuccoTex, emissive: "#3e271e", emissiveIntensity: 0.44 }),
    doorWood: mat("#4b2723", 0.78),
    timberDark: mat("#38201a", 0.82),
    charcoalBeam: mat("#2c2a28", 0.78),
    cream: mat("#dcd6c8", 0.91, { map: creamStuccoTex }),
    warmInnerCream: mat("#e0d3bc", 0.91, { map: creamStuccoTex }),
    sanctuaryWall: mat("#969086", 0.92),
    flatRoof: mat("#6d716b", 0.94, { map: graniteBaseTex }),
    plasterWhite: mat("#e2ddd0", 0.90, { map: creamStuccoTex }),
    limeRidge: mat("#d2cfc4", 0.88),
    greyBrick: mat("#96958e", 0.89),
    cofferWood: mat("#cc9862", 0.72, { emissive: "#784c24", emissiveIntensity: 0.64, side: T.DoubleSide }),
    emeraldRoof: mat("#d4ddd6", 0.72, { map: emeraldTileTex, bumpMap: emeraldTileTex, bumpScale: 0.036, metalness: 0.04, side: T.DoubleSide }),
    emeraldTile: mat("#60786c", 0.66, { metalness: 0.05 }),
    emeraldTileLight: mat("#758c81", 0.64, { metalness: 0.05 }),
    emeraldTileDark: mat("#4c6358", 0.70, { metalness: 0.04 }),
    wadang: mat("#83988c", 0.62, { metalness: 0.05 }),
    emeraldRidge: mat("#4d6459", 0.74, { metalness: 0.04 }),
    oldGreenRoof: mat("#d2dcd8", 0.72, { map: oldGreenTileTex, bumpMap: oldGreenTileTex, bumpScale: 0.034, metalness: 0.04, side: T.DoubleSide }),
    oldGreenTile: mat("#5e7870", 0.66, { metalness: 0.05 }),
    ridgeDragon: mat("#ffffff", 0.42, { metalness: 0.14 }),
    ridgeFinial: mat("#bdb498", 0.70),
    gold: mat("#dbb146", 0.34, { metalness: 0.64 }),
    brightGold: mat("#ebb942", 0.26, { metalness: 0.76 }),
    windowYellow: mat("#dfbb44", 0.54, { metalness: 0.16 }),
    cheKungGold: mat("#ffffff", 0.24, { metalness: 0.76, emissive: "#7c5412", emissiveIntensity: 0.32 }),
    brass: mat("#e2b444", 0.26, { metalness: 0.76 }),
    antiqueBronze: mat("#9e8454", 0.34, { metalness: 0.60, emissive: "#2c200e", emissiveIntensity: 0.18 }),
    bellBronze: mat("#484238", 0.36, { metalness: 0.66 }),
    bronzeDark: mat("#4b4338", 0.50, { metalness: 0.52 }),
    drumSkin: mat("#caa062", 0.78),
    drumBody: mat("#2a2220", 0.64),
    darkVoid: mat("#191311", 0.96),
    glassDoor: mat("#34444d", 0.14, { metalness: 0.15 }),
    daylightGlass: mat("#708896", 0.12, { metalness: 0.12, emissive: "#526874", emissiveIntensity: 0.28 }),
    lampGlow: mat("#ffe096", 0.36, { emissive: "#ffba48", emissiveIntensity: 0.88 }),
    lanternRed: mat("#c4332e", 0.52, { emissive: "#a82418", emissiveIntensity: 0.38 }),
    bannerRed: mat("#ffffff", 0.84, { side: T.DoubleSide }),
    medallionGold: mat("#f2d684", 0.28, { metalness: 0.66, emissive: "#5e430c", emissiveIntensity: 0.24 }),
    dragonDisc: mat("#e2e3dc", 0.80),
    wallMedallion: mat("#d6dad0", 0.86),
    wallMedallionAlt: mat("#d6dad0", 0.86),
    cloisterFrieze: mat("#9a8248", 0.56),
    oldMural: mat("#e0dad0", 0.86),
  };

  hk.satin(M.gold, 0.38);
  hk.satin(M.brightGold, 0.48);
  hk.satin(M.cheKungGold, 0.54);
  hk.satin(M.brass, 0.52);
  hk.satin(M.antiqueBronze, 0.38);
  hk.satin(M.bellBronze, 0.34);
  hk.satin(M.medallionGold, 0.42);
  hk.glass("ck_glass", M.glassDoor, 0.58, 18, 0.9);
  hk.glass("ck_daylight", M.daylightGlass, 0.52, 18, 0.9);
  hk.tiles(M.emeraldRoof, 0.28, 0.34);
  hk.tiles(M.oldGreenRoof, 0.26, 0.32);
  hk.weathered(M.emeraldTile, 0.5, 2.0);
  hk.weathered(M.emeraldTileLight, 0.5, 2.0);
  hk.weathered(M.emeraldTileDark, 0.5, 2.0);
  hk.weathered(M.emeraldRidge, 0.5, 2.2);
  hk.weathered(M.oldGreenTile, 0.5, 1.8);
  hk.weathered(M.crimson, 1.0, 2.4);
  hk.weathered(M.crimsonWall, 1.1, 2.5);
  hk.weathered(M.crimsonBright, 0.9, 2.0);
  hk.weathered(M.crimsonMaroon, 0.8, 2.0);
  hk.weathered(M.crimsonGable, 1.1, 2.4);
  hk.weathered(M.cream, 1.1, 2.4);
  hk.weathered(M.warmInnerCream, 1.0, 2.2);
  hk.weathered(M.sanctuaryWall, 1.0, 2.2);
  hk.weathered(M.plasterWhite, 1.0, 2.2);
  hk.weathered(M.limeRidge, 0.4, 1.8);
  hk.weathered(M.darkWood, 0.9, 1.8);
  hk.weathered(M.pavilionWood, 0.8, 1.8);
  hk.weathered(M.doorWood, 0.8, 1.5);
  hk.weathered(M.timberDark, 0.6, 1.4);
  hk.weathered(M.charcoalBeam, 0.8, 2.2);
  hk.weathered(M.lionGranite, 0.7, 1.4);
  hk.weathered(M.warriorGranite, 0.7, 1.4);
  hk.weathered(M.windowYellow, 0.5, 1.8);
  hk.weathered(M.bannerRed, 0.5, 1.5);
  hk.weathered(M.tentRed, 0.7, 1.8);
  hk.weathered(M.tentCoral, 0.7, 1.8);
  hk.masonry(M.granite, 0.88, 0.44, 1);
  hk.masonry(M.graniteLight, 0.75, 0.38, 1);
  hk.masonry(M.graniteDark, 0.65, 0.35, 1);
  hk.masonry(M.flatRoof, 1.6, 1.6, 0);

  // Shared primitive geometries (every <0.3m part strictly <= 24 tris!)
  const boxGeo = new T.BoxGeometry(1, 1, 1);
  const cylGeo = new T.CylinderGeometry(1, 1, 1, far ? 8 : 16);
  const smallCylGeo = new T.CylinderGeometry(1, 1, 1, far ? 6 : 8);
  const tileGeo = new T.CylinderGeometry(1, 1, 1, far ? 4 : 6);
  const barrelTileGeo = new T.CylinderGeometry(1, 1, 1, far ? 4 : 6, 1, true);
  const dripGeo = new T.ConeGeometry(1, 1, 4);
  const sphereGeo = new T.SphereGeometry(1, far ? 6 : 10, far ? 4 : 6);
  const smallSphereGeo = new T.SphereGeometry(1, 6, 4);
  const up = v(0, 1, 0);
  const dummy = new T.Object3D();
  const instances = new Map();
  const facets = new Map();

  function inst(p, g, m, x, y, z, sx, sy, sz, rot = 0) {
    const key = p.id + "|" + g.id + "|" + m.id;
    let bucket = instances.get(key);
    if (!bucket) {
      bucket = { p, g, m, mats: [] };
      instances.set(key, bucket);
    }
    dummy.position.set(x, y, z);
    dummy.scale.set(sx, sy, sz);
    if (typeof rot === "number") dummy.rotation.set(0, rot, 0);
    else dummy.quaternion.copy(rot);
    dummy.updateMatrix();
    bucket.mats.push(dummy.matrix.clone());
  }

  const box = (p, m, x, y, z, w, h, d, a = 0) => inst(p, boxGeo, m, x, y, z, w, h, d, a);
  const cyl = (p, m, x, y, z, r, h, a = 0) => inst(p, Math.max(r * 2, h) < 0.32 ? smallCylGeo : cylGeo, m, x, y, z, r, h, r, a);
  const ball = (p, m, x, y, z, rx, ry, rz, a = 0) => inst(p, Math.max(rx, ry, rz) * 2 < 0.36 ? smallSphereGeo : sphereGeo, m, x, y, z, rx, ry, rz, a);

  function beam(p, m, a, b, w, d = w, g = boxGeo) {
    const q = b.clone().sub(a);
    const L = q.length();
    if (L < 1e-4) return;
    const mid = a.clone().lerp(b, 0.5);
    const quat = new T.Quaternion().setFromUnitVectors(up, q.divideScalar(L));
    inst(p, g, m, mid.x, mid.y, mid.z, w, L, d, quat);
  }

  function addFace(p, m, pts, uvs) {
    const key = p.id + "|" + m.id;
    let b = facets.get(key);
    if (!b) {
      b = { p, m, pos: [], uv: [], idx: [] };
      facets.set(key, b);
    }
    const base = b.pos.length / 3;
    for (const q of pts) b.pos.push(q.x, q.y, q.z);
    b.uv.push(...uvs);
    for (let i = 2; i < pts.length; i++) b.idx.push(base, base + i - 1, base + i);
  }

  function quad(p, m, a, b, c, d, u = 1, w = 1) {
    addFace(p, m, [a, b, c, d], [0, 0, u, 0, u, w, 0, w]);
  }

  function frame(p, ox, oz, angle = 0) {
    const ca = Math.cos(angle), sa = Math.sin(angle);
    const pt = (u, y, d) => v(ox + u * ca + d * sa, y, oz - u * sa + d * ca);
    return {
      p, ox, oz, angle, pt,
      box: (m, u, y, d, w, h, dep, a = 0) => {
        const q = pt(u, y, d);
        box(p, m, q.x, q.y, q.z, w, h, dep, angle + a);
      },
      cyl: (m, u, y, d, r, h) => {
        const q = pt(u, y, d);
        cyl(p, m, q.x, q.y, q.z, r, h);
      },
      ball: (m, u, y, d, rx, ry, rz) => {
        const q = pt(u, y, d);
        ball(p, m, q.x, q.y, q.z, rx, ry, rz, angle);
      },
    };
  }

  // Carved grey stone drum plinth helper (灰石鼓礎, 12/31/08.jpg)
  function addStoneDrumBase(p, x, y, z, rShaft, h = 0.48, stoneMat = M.stoneDrum) {
    cyl(p, stoneMat, x, y + h * 0.14, z, rShaft * 1.45, h * 0.28);
    cyl(p, stoneMat, x, y + h * 0.46, z, rShaft * 1.58, h * 0.38);
    cyl(p, stoneMat, x, y + h * 0.78, z, rShaft * 1.32, h * 0.24);
    cyl(p, M.graniteDark, x, y + h * 0.94, z, rShaft * 1.15, h * 0.12);
    hk.contact(p, x, y + 0.01, z, rShaft * 3.8, rShaft * 3.8, 0.42);
  }

  // Zero-thickness RGBA vertex-alpha feathered ground skirt (smoothly dissolves roads, slopes & grass into basemap!)
  function addFeatheredGround(p, baseMat, {
    ox0, ox1, oz0, oz1, ix0, ix1, iz0, iz1, y = 0.01, nx = 24, nz = 24,
    uvScale = 0.12, order = 1, wobble = 0, elev = null,
  }) {
    const matFade = baseMat.clone();
    matFade.vertexColors = true;
    matFade.transparent = true;
    matFade.depthWrite = false;
    matFade.polygonOffset = true;
    matFade.polygonOffsetFactor = -1;
    matFade.polygonOffsetUnits = -1;
    const smooth = t => { const u = clamp(t, 0, 1); return u * u * (3 - 2 * u); };
    const pos = [], uv = [], col = [], idx = [];
    for (let j = 0; j <= nz; j++) {
      const tz = j / nz;
      for (let i = 0; i <= nx; i++) {
        const tx = i / nx;
        const x = lerp(ox0, ox1, tx), z = lerp(oz0, oz1, tz);
        const wb = wobble ? wobble * (Math.sin(x * 0.14 + z * 0.11) * 0.55 + Math.cos(x * 0.23 - z * 0.19) * 0.45) : 0;
        const fxL = ox0 < ix0 ? smooth((x - (ox0 + wb)) / Math.max(0.5, ix0 - ox0)) : 1;
        const fxR = ox1 > ix1 ? smooth(((ox1 + wb) - x) / Math.max(0.5, ox1 - ix1)) : 1;
        const fzN = oz0 < iz0 ? smooth((z - (oz0 + wb)) / Math.max(0.5, iz0 - oz0)) : 1;
        const fzS = oz1 > iz1 ? smooth(((oz1 + wb) - z) / Math.max(0.5, oz1 - iz1)) : 1;
        const a = Math.pow(clamp(Math.min(fxL, fxR, fzN, fzS), 0, 1), 1.35);
        const py = elev ? elev(x, z, a) : y * (0.35 + 0.65 * a);
        const shade = lerp(0.58, 1.0, smooth(a * 1.4));
        pos.push(x, py, z);
        uv.push(x * uvScale, z * uvScale);
        col.push(shade, shade, shade, a);
      }
    }
    const stride = nx + 1;
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const k = j * stride + i;
        idx.push(k, k + stride, k + stride + 1, k, k + stride + 1, k + 1);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(col, 4));
    g.setIndex(idx);
    g.computeVertexNormals();
    const mesh = new T.Mesh(g, matFade);
    mesh.renderOrder = order;
    mesh.receiveShadow = !far;
    p.add(mesh);
  }

  // Pitched crimson festival marquee tent / stall canopy helper (紅色帳篷, 32.jpg & 31.jpg!)
  function addCourtyardTent(p, { cx, cz, w, d, baseY = 0, eaveY = 2.65, ridgeY = 4.05, rotY = 0, roofMat = M.tentRed, ridgeAlongZ = true }) {
    const ft = frame(p, cx, cz, rotY);
    const hw = w / 2, hd = d / 2, legH = eaveY - baseY;
    const yLeg = baseY + legH / 2;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 0, 1]) {
        if (sz === 0 && d < 5.0) continue;
        ft.cyl(M.graniteLight, sx * (hw - 0.14), yLeg, sz * (hd - 0.14), 0.042, legH);
      }
    }
    ft.box(M.charcoalBeam, 0, eaveY - 0.06, hd - 0.12, w - 0.1, 0.07, 0.07);
    ft.box(M.charcoalBeam, 0, eaveY - 0.06, -hd + 0.12, w - 0.1, 0.07, 0.07);
    ft.box(M.charcoalBeam, -hw + 0.12, eaveY - 0.06, 0, 0.07, 0.07, d - 0.1);
    ft.box(M.charcoalBeam, hw - 0.12, eaveY - 0.06, 0, 0.07, 0.07, d - 0.1);
    if (ridgeAlongZ) {
      for (const sx of [-1, 1]) {
        const a = ft.pt(sx * (hw + 0.25), eaveY - 0.08, -hd - 0.15);
        const b = ft.pt(sx * (hw + 0.25), eaveY - 0.08, hd + 0.15);
        const c = ft.pt(0, ridgeY, hd + 0.15);
        const dd = ft.pt(0, ridgeY, -hd - 0.15);
        if (sx > 0) addFace(p, roofMat, [a, b, c, dd], [0, 0, d / 4.2, 0, d / 4.2, 1, 0, 1]);
        else addFace(p, roofMat, [b, a, dd, c], [0, 0, d / 4.2, 0, d / 4.2, 1, 0, 1]);
        ft.box(roofMat, sx * (hw + 0.18), eaveY - 0.28, 0, 0.06, 0.42, d + 0.26);
      }
      for (const sz of [-1, 1]) {
        const g0 = ft.pt(-hw, eaveY, sz * (hd + 0.12));
        const g1 = ft.pt(hw, eaveY, sz * (hd + 0.12));
        const g2 = ft.pt(0, ridgeY, sz * (hd + 0.12));
        addFace(p, roofMat, sz > 0 ? [g0, g1, g2] : [g1, g0, g2], [0, 0, 1, 0, 0.5, 1]);
        ft.box(roofMat, 0, eaveY - 0.22, sz * (hd + 0.12), w + 0.24, 0.34, 0.06);
      }
    } else {
      for (const sz of [-1, 1]) {
        const a = ft.pt(-hw - 0.15, eaveY - 0.08, sz * (hd + 0.22));
        const b = ft.pt(hw + 0.15, eaveY - 0.08, sz * (hd + 0.22));
        const c = ft.pt(hw + 0.15, ridgeY, 0);
        const dd = ft.pt(-hw - 0.15, ridgeY, 0);
        if (sz > 0) addFace(p, roofMat, [a, b, c, dd], [0, 0, w / 4.2, 0, w / 4.2, 1, 0, 1]);
        else addFace(p, roofMat, [b, a, dd, c], [0, 0, w / 4.2, 0, w / 4.2, 1, 0, 1]);
        ft.box(roofMat, 0, eaveY - 0.26, sz * (hd + 0.16), w + 0.26, 0.38, 0.06);
      }
    }
  }

  // Anchors consumed by close/details.js (never read in distant "map")
  const anchors = {
    ridgeDragons: [],
    chiwens: [],
    lions: [],
    warriors: [],
    cauldrons: [],
    windmills: [],
    cheKung: null,
    plaques: [],
    couplets: [],
    windmillRacks: [],
    bellDoors: [],
    banners: [],
    incenseTable: null,
    stalls: [],
  };

  // Helper: Sweeping concave Chinese pitched gable roof with off-white lime ridge seams & antique chiwen
  function buildPitchedGableRoof(f, {
    w, d, y, rise, roofMat = M.emeraldRoof, tileMat = M.emeraldTile, ridgeMat = M.emeraldRidge,
    gableMat = M.crimsonGable, wallYBot = 0, overhangX = 0.7, curve = 1.45,
    ridgeH = 0.65, ribPitch = 0.65, addDragons = false, dragonScale = 1.0,
    addFinials = true, addVergeBeasts = false, eaveDrips = true, steppedGable = false,
  }) {
    const steps = far ? 4 : 8;
    const hw = w / 2, hd = d / 2, rw = w - 0.35;
    const profY = s => y + rise * Math.pow(s, curve);
    const profZ = (s, side) => side * hd * (1 - s);

    for (const side of [1, -1]) {
      for (let i = 0; i < steps; i++) {
        const s0 = i / steps, s1 = (i + 1) / steps;
        const y0 = profY(s0), y1 = profY(s1);
        const z0 = profZ(s0, side), z1 = profZ(s1, side);
        const a = f.pt(-hw, y0, z0), b = f.pt(hw, y0, z0);
        const c = f.pt(hw, y1, z1), dd = f.pt(-hw, y1, z1);
        const uSpan = w / 2.2, v0 = s0 * (d / 3.0), v1 = s1 * (d / 3.0);
        if (side > 0) addFace(f.p, roofMat, [a, b, c, dd], [0, v0, uSpan, v0, uSpan, v1, 0, v1]);
        else addFace(f.p, roofMat, [b, a, dd, c], [0, v0, uSpan, v0, uSpan, v1, 0, v1]);
      }
      f.box(M.charcoalBeam, 0, y - 0.14, side * (hd - 0.25), w - 0.08, 0.24, 0.55);

      if (!far && ribPitch > 0) {
        const nRibs = Math.max(4, Math.round(w / ribPitch));
        const ribR = ribPitch < 0.35 ? 0.094 : ribPitch < 0.50 ? 0.082 : 0.068;
        const ribMats = tileMat === M.oldGreenTile
          ? [M.oldGreenTile, M.emeraldTileLight, M.emeraldTileDark]
          : [M.emeraldTile, M.emeraldTileLight, M.emeraldTileDark];
        const dripQ = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, f.angle, 0, "YXZ"));
        const tabQ = new T.Quaternion().setFromEuler(new T.Euler(PI, f.angle + PI / 4, 0, "YXZ"));
        for (let k = 0; k <= nRibs; k++) {
          const rx = lerp(-hw + 0.20, hw - 0.20, k / nRibs);
          for (let seg = 0; seg < 2; seg++) {
            const s0 = seg * 0.5, s1 = (seg + 1) * 0.5;
            const rm = ribMats[(k * 7 + seg * 3 + (side > 0 ? 1 : 0)) % 3];
            beam(
              f.p, rm,
              f.pt(rx, profY(s0) + ribR * 0.58, profZ(s0, side)),
              f.pt(rx, profY(s1) + ribR * 0.58, profZ(s1, side)),
              ribR, ribR, barrelTileGeo
            );
          }
          if (eaveDrips) {
            const dp = f.pt(rx, y + ribR * 0.45, side * (hd + 0.065));
            inst(f.p, tileGeo, M.wadang, dp.x, dp.y, dp.z, ribR * 1.14, 0.095, ribR * 1.14, dripQ);
            if (k < nRibs) {
              const rxMid = lerp(-hw + 0.20, hw - 0.20, (k + 0.5) / nRibs);
              const tp = f.pt(rxMid, y - 0.04, side * (hd + 0.055));
              inst(f.p, dripGeo, k % 2 ? M.emeraldTileDark : M.emeraldTile, tp.x, tp.y, tp.z, ribR * 1.05, 0.145, 0.042, tabQ);
            }
          }
        }
      }
    }

    const gxWall = hw - overhangX;
    for (const sx of [-1, 1]) {
      const xw = sx * gxWall;
      for (let i = 0; i < steps; i++) {
        const s0 = i / steps, s1 = (i + 1) / steps;
        const y0 = profY(s0), y1 = profY(s1);
        const z0 = hd * (1 - s0), z1 = hd * (1 - s1);
        const p0 = f.pt(xw, y0, z0), p1 = f.pt(xw, y0, -z0);
        const p2 = f.pt(xw, y1, -z1), p3 = f.pt(xw, y1, z1);
        if (sx > 0) quad(f.p, gableMat, p0, p1, p2, p3, (2 * z0) / 4, (y1 - y0) / 4);
        else quad(f.p, gableMat, p1, p0, p3, p2, (2 * z0) / 4, (y1 - y0) / 4);
      }
      if (wallYBot < y) {
        const gh = y - wallYBot;
        f.box(gableMat, xw, wallYBot + gh / 2, 0, 0.35, gh, d - 0.6);
      }
      for (const side of [1, -1]) {
        for (let seg = 0; seg < 2; seg++) {
          const s0 = seg * 0.5, s1 = (seg + 1) * 0.5;
          beam(
            f.p, ridgeMat,
            f.pt(sx * (hw - 0.10), profY(s0) + 0.14, profZ(s0, side)),
            f.pt(sx * (hw - 0.10), profY(s1) + 0.14, profZ(s1, side)),
            0.24, 0.24
          );
          // Crisp off-white lime mortar ridge trim line along sloping bargeboard (31.jpg)
          beam(
            f.p, M.limeRidge,
            f.pt(sx * (hw - 0.10), profY(s0) + 0.27, profZ(s0, side)),
            f.pt(sx * (hw - 0.10), profY(s1) + 0.27, profZ(s1, side)),
            0.09, 0.06
          );
        }
        if (!far && addVergeBeasts) {
          for (let b = 0; b < 5; b++) {
            const sb = 0.10 + b * 0.14;
            f.box(M.ridgeDragon, sx * (hw - 0.10), profY(sb) + 0.38, profZ(sb, side), 0.14, 0.22, 0.14);
          }
        }
      }
      if (steppedGable) {
        const xPar = sx * (hw - 0.12);
        f.box(M.crimsonGable, xPar, y + 0.42, hd - 0.12, 0.34, 0.85, 0.55);
        f.box(M.crimsonGable, xPar, y + 0.42, -hd + 0.12, 0.34, 0.85, 0.55);
        f.box(M.crimsonGable, xPar, y + rise + 0.32, 0, 0.36, 0.72, 1.35);
        f.box(M.crimsonGable, xPar, y + rise + 0.68, 0, 0.38, 0.34, 0.72);
        f.box(M.plasterWhite, xPar + sx * 0.16, y - 0.32, 0, 0.08, 0.62, d - 1.2);
      }
    }

    // Main ridge beam with crisp white lime mortar seam lines (29/31.jpg)
    const yRidge = y + rise;
    f.box(ridgeMat, 0, yRidge + ridgeH * 0.38, 0, rw, ridgeH * 0.74, 0.42);
    f.box(M.limeRidge, 0, yRidge + ridgeH * 0.76, 0, rw + 0.08, 0.10, 0.48);
    f.box(tileMat, 0, yRidge + ridgeH * 0.92, 0, rw + 0.18, ridgeH * 0.22, 0.52);

    // Ornate Blender-sculpted curled Shiwan ceramic Chiwen (捲尾石灣陶螭吻) or green scroll finials (12/14/29.jpg!)
    if (addFinials) {
      const finMat = addFinials === "green" ? M.emeraldTile : M.ridgeDragon;
      for (const sx of [-1, 1]) {
        const fx = sx * (hw - (addFinials === "green" ? 0.28 : 0.72));
        if (addFinials === "green") {
          f.box(finMat, fx, yRidge + ridgeH + 0.20, 0, 0.36, 0.36, 0.24);
          f.box(M.limeRidge, fx, yRidge + ridgeH + 0.38, 0, 0.24, 0.12, 0.22);
        } else if (far) {
          f.box(M.emeraldTile, fx, yRidge + ridgeH + 0.36, 0, 0.72, 0.68, 0.24);
        } else {
          const cs = addDragons ? dragonScale * 0.92 : (w > 10 ? 0.78 : 0.68);
          anchors.chiwens.push({
            p: f.p, pos: f.pt(fx, yRidge + ridgeH * 0.88, 0),
            rot: sx < 0 ? f.angle : f.angle + PI, scale: cs,
          });
        }
      }
    }

    if (addDragons) {
      const yDrag = yRidge + ridgeH * 0.98;
      // Tiered antique glazed Shiwan ceramic lotus-cloud pedestal & flaming pearl (12/29.jpg!)
      f.cyl(M.emeraldTile, 0, yDrag + 0.16 * dragonScale, 0, 0.34 * dragonScale, 0.30 * dragonScale);
      f.cyl(M.ridgeDragon, 0, yDrag + 0.44 * dragonScale, 0, 0.24 * dragonScale, 0.32 * dragonScale);
      f.cyl(M.emeraldTile, 0, yDrag + 0.64 * dragonScale, 0, 0.28 * dragonScale, 0.12 * dragonScale);
      f.ball(M.gold, 0, yDrag + 0.88 * dragonScale, 0, 0.26 * dragonScale, 0.30 * dragonScale, 0.26 * dragonScale);
      f.ball(M.crimsonBright, 0, yDrag + 1.18 * dragonScale, 0, 0.13 * dragonScale, 0.22 * dragonScale, 0.13 * dragonScale);
      if (far) {
        for (const sx of [-1, 1]) {
          f.box(M.emeraldTile, sx * 2.1 * dragonScale, yDrag + 0.55 * dragonScale, 0, 2.5 * dragonScale, 0.78 * dragonScale, 0.34 * dragonScale);
        }
      } else {
        anchors.ridgeDragons.push(
          { p: f.p, pos: f.pt(-2.15 * dragonScale, yDrag, 0), rot: f.angle, scale: dragonScale },
          { p: f.p, pos: f.pt(2.15 * dragonScale, yDrag, 0), rot: f.angle + PI, scale: dragonScale }
        );
      }
    }
  }

  // Helper: Dark jade-green ceramic eave coping with white lime ridge & 24-tri drip caps
  function addGreenTileCoping(p, a, b, y, width = 0.75, pitchDrop = 0.26) {
    const dir = b.clone().sub(a);
    const L = dir.length();
    if (L < 0.1) return;
    const yaw = Math.atan2(dir.x, dir.z);
    const mid = a.clone().lerp(b, 0.5);
    const nx = dir.z / L, nz = -dir.x / L;
    box(p, M.emeraldRidge, mid.x, y + 0.16, mid.z, 0.32, 0.22, L + 0.24, yaw);
    box(p, M.limeRidge, mid.x, y + 0.29, mid.z, 0.16, 0.06, L + 0.22, yaw);
    for (const s of [-1, 1]) {
      const p0 = a.clone().add(v(nx * s * 0.08, y + 0.24, nz * s * 0.08));
      const p1 = b.clone().add(v(nx * s * 0.08, y + 0.24, nz * s * 0.08));
      const p2 = b.clone().add(v(nx * s * width, y - pitchDrop, nz * s * width));
      const p3 = a.clone().add(v(nx * s * width, y - pitchDrop, nz * s * width));
      if (s > 0) quad(p, M.emeraldRoof, p0, p1, p2, p3, L / 1.4, 0.8);
      else quad(p, M.emeraldRoof, p1, p0, p3, p2, L / 1.4, 0.8);
    }
    if (!far) {
      const n = Math.max(2, Math.round(L / 0.36));
      const capQ = new T.Quaternion().setFromEuler(new T.Euler(0, yaw, PI / 2, "YXZ"));
      for (let i = 0; i <= n; i++) {
        const q = a.clone().lerp(b, i / n);
        for (const s of [-1, 1]) {
          inst(
            p, tileGeo, M.wadang,
            q.x + nx * s * (width - 0.02), y - pitchDrop + 0.02, q.z + nz * s * (width - 0.02),
            0.088, 0.080, 0.088, capQ
          );
        }
      }
    }
  }

  // Helper: Crimson perimeter wall with curved brown plinth, gutter grating, white band, dense square vents (3-4/bay) & high-relief stone medallions (04.jpg)
  function addPerimeterWall(p, x0, z0, x1, z1, { h = 4.05, thick = 0.56, plaques = true, outSign = 1, vents = true, gutter = false }) {
    const a = v(x0, 0, z0), b = v(x1, 0, z1);
    const dir = b.clone().sub(a);
    const L = dir.length();
    if (L < 0.2) return;
    const mid = a.clone().lerp(b, 0.5);
    const yaw = Math.atan2(dir.x, dir.z);
    const nx = (dir.z / L) * outSign, nz = (-dir.x / L) * outSign;

    box(p, M.crimsonWall, mid.x, h / 2, mid.z, thick, h, L, yaw);
    // Stepped curved dark-brown plinth molding along exterior wall foot (04.jpg)
    box(p, M.darkWood, mid.x + nx * 0.08, 0.14, mid.z + nz * 0.08, thick + 0.22, 0.28, L + 0.08, yaw);
    box(p, M.darkWood, mid.x + nx * 0.06, 0.34, mid.z + nz * 0.06, thick + 0.14, 0.14, L + 0.06, yaw);
    box(p, M.cream, mid.x + nx * (thick * 0.5 + 0.018), h - 1.05, mid.z + nz * (thick * 0.5 + 0.018), 0.04, 0.16, L, yaw);
    addGreenTileCoping(p, v(x0, 0, z0), v(x1, 0, z1), h + 0.05, 0.62, 0.22);

    if (gutter) {
      // Continuous metallic slotted drainage gutter grating at exterior wall foot (04.jpg)
      box(p, M.gutter, mid.x + nx * (thick * 0.5 + 0.34), 0.03, mid.z + nz * (thick * 0.5 + 0.34), 0.34, 0.04, L, yaw);
    }

    // Repeating deep-framed mythical-beast stone medallions alternating with proud vertical framed slits (04.jpg)
    if (plaques && L >= 3.2) {
      const bay = 3.2;
      const n = Math.floor((L - 0.8) / bay);
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n;
        const q = a.clone().lerp(b, t);
        const ox = q.x + nx * (thick * 0.5 + 0.06), oz = q.z + nz * (thick * 0.5 + 0.06);
        box(p, M.graniteDark, ox, 1.56, oz, 0.14, 1.28, 1.28, yaw);
        box(p, i % 2 === 0 ? M.wallMedallion : M.wallMedallionAlt, ox + nx * 0.04, 1.56, oz + nz * 0.04, 0.09, 1.14, 1.14, yaw);
        if (i < n - 1) {
          const t2 = (i + 1.0) / n;
          const q2 = a.clone().lerp(b, t2);
          const sx = q2.x + nx * (thick * 0.5 + 0.07), sz = q2.z + nz * (thick * 0.5 + 0.07);
          // Proud dark-brown molded vertical slit frame (凸框窄豎窗, 04.jpg)
          box(p, M.darkWood, sx, 1.62, sz, 0.18, 2.32, 0.38, yaw);
          box(p, M.darkVoid, sx + nx * 0.05, 1.62, sz + nz * 0.05, 0.10, 2.08, 0.15, yaw);
        }
      }
    }
    // Dense upper square vent holes (3–4 per bay above white band, 04.jpg!)
    if (!far && vents && L >= 2.2) {
      const nv = Math.max(3, Math.floor(L / 0.92));
      for (let i = 0; i < nv; i++) {
        const q = a.clone().lerp(b, (i + 0.5) / nv);
        box(p, M.darkWood, q.x + nx * (thick * 0.5 + 0.015), h - 0.56, q.z + nz * (thick * 0.5 + 0.015), 0.06, 0.18, 0.18, yaw);
        box(p, M.darkVoid, q.x + nx * (thick * 0.5 + 0.03), h - 0.56, q.z + nz * (thick * 0.5 + 0.03), 0.05, 0.13, 0.13, yaw);
      }
    }
  }

  // =========================================================================
  // 1. SITE GROUND: INTERIOR COMPOUND FLOORS + SMOOTHLY FEATHERED PERIMETER SKIRTS
  //    Zero straight cut-slab edges or vertical slab sides on the map! All outer roads,
  //    sidewalks, hillsides & grass verges feather smoothly via RGBA vertex alpha into the basemap.
  // =========================================================================
  {
    // Interior compound weathered light-grey granite courtyard floor — strictly INSIDE perimeter walls!
    box(gGround, M.courtPave, 0.2, -0.03, 0.4, 63.4, 0.06, 48.8);
    box(gGround, M.courtPave, 0.2, -0.03, 29.0, 47.2, 0.06, 8.8);
    box(gGround, M.courtPave, -24.6, -0.03, 27.6, 2.6, 0.06, 6.0);
    box(gGround, M.courtPave, -27.2, -0.03, 26.4, 2.7, 0.06, 3.5);
    box(gGround, M.courtPave, 25.1, -0.03, 27.9, 2.8, 0.06, 6.6);
    box(gGround, M.courtPave, 27.9, -0.03, 26.2, 3.0, 0.06, 3.4);
    box(gGround, M.pebble, 0.0, -0.03, -29.4, 30.4, 0.06, 11.4);
    box(gGround, M.courtPave, 0.5, -0.03, -29.0, 46.0, 0.06, 11.4);
    for (const sx of [-1, 1]) {
      box(gGround, M.granite, sx * 15.1, 0.02, -29.4, 0.28, 0.06, 11.6);
    }

    // Feathered Yuen Shan wooded hillside & soft outer green grass verges (organic wavy fade into basemap!)
    addFeatheredGround(gGround, M.garden, {
      ox0: -48.5, ox1: 50.5, oz0: -51.5, oz1: -17.0,
      ix0: -33.5, ix1: 35.0, iz0: -39.5, iz1: -22.5,
      y: 0.012, nx: 26, nz: 18, uvScale: 0.075, order: 1, wobble: 2.8,
      elev: (x, z, a) => {
        const hill = z < -34.0 ? Math.min(0.65, (-34.0 - z) * 0.075) * a : 0;
        return 0.008 + hill;
      },
    });
    addFeatheredGround(gGround, M.garden, {
      ox0: -45.5, ox1: -35.8, oz0: -29.5, oz1: 39.5,
      ix0: -39.2, ix1: -36.8, iz0: -23.0, iz1: 35.5,
      y: 0.010, nx: 8, nz: 22, uvScale: 0.08, order: 1, wobble: 1.5,
    });
    addFeatheredGround(gGround, M.garden, {
      ox0: 36.0, ox1: 46.5, oz0: -29.0, oz1: 39.5,
      ix0: 37.0, ix1: 39.6, iz0: -23.0, iz1: 35.5,
      y: 0.010, nx: 8, nz: 22, uvScale: 0.08, order: 1, wobble: 1.5,
    });
    // Feathered NW (-X) & SE (+X) grey interlocking concrete brick walkways (04.jpg — ZERO hanging slab sides!)
    addFeatheredGround(gGround, M.footpath, {
      ox0: -40.2, ox1: -23.4, oz0: -29.5, oz1: 37.5,
      ix0: -36.8, ix1: -31.5, iz0: -24.2, iz1: 35.2,
      y: 0.015, nx: 10, nz: 24, uvScale: 0.16, order: 2,
    });
    addFeatheredGround(gGround, M.footpath, {
      ox0: 23.8, ox1: 40.4, oz0: -29.0, oz1: 37.5,
      ix0: 31.8, ix1: 37.0, iz0: -23.6, iz1: 35.2,
      y: 0.015, nx: 10, nz: 24, uvScale: 0.16, order: 2,
    });
    // Low flush granite kerb along NW wall walkway visible in 04.jpg (subtle 9 cm kerb, NO hard box wall!)
    box(gGround, M.granite, -37.2, 0.045, 5.5, 0.24, 0.09, 57.0);
    // Feathered dusty pink-grey herringbone brick forecourt outside Main Gate (03.jpg)
    addFeatheredGround(gGround, M.foreBrick, {
      ox0: -43.5, ox1: 43.5, oz0: 32.8, oz1: 42.4,
      ix0: -26.5, ix1: 27.0, iz0: 33.4, iz1: 40.6,
      y: 0.019, nx: 24, nz: 8, uvScale: 0.16, order: 3,
    });
    // Subtle flush granite kerb + smoothly feathered Chui Tin Street asphalt apron
    box(gGround, M.granite, 0.0, 0.035, 41.32, 54.0, 0.07, 0.22);
    addFeatheredGround(gGround, M.asphalt, {
      ox0: -49.5, ox1: 49.5, oz0: 40.8, oz1: 51.5,
      ix0: -25.0, ix1: 25.5, iz0: 41.1, iz1: 43.0,
      y: 0.010, nx: 24, nz: 10, uvScale: 0.12, order: 2,
    });

    // RAISED 3-STEP CENTRAL INCENSE TERRACE (點香區, 18.jpg, 31.jpg): y = 0.00 -> 0.18 -> 0.36 -> 0.54 m!
    box(gCourt, M.graniteLight, 0, 0.09, 10.1, 27.2, 0.18, 25.8);
    box(gCourt, M.graniteLight, 0, 0.27, 9.9, 26.2, 0.18, 24.8);
    box(gCourt, M.terracePave, 0, 0.45, 9.7, 25.2, 0.18, 23.8);
    box(gCourt, M.gutter, 0, 0.02, 23.25, 27.8, 0.04, 0.26);
    for (const sx of [-1, 1]) {
      box(gCourt, M.gutter, sx * 13.85, 0.02, 10.1, 0.26, 0.04, 26.2);
    }
  }

  // =========================================================================
  // 2. MAIN ENTRANCE GATEHOUSE (正門牌樓 / 內側保境安民門樓, 29.jpg, 09.jpg, 13.jpg, 32.jpg)
  //    Front: stepped recessed red portal, 3-part grey stone plaque, outer black couplets, fine lattice
  //    Rear (courtyard side): towering deep `保境安民` portal + adjacent small green-tiled pavilion & ramp!
  // =========================================================================
  {
    const fg = frame(gGate, 0, 31.15, 0);
    const gateW = 12.6, gateD = 10.2, gateH = 7.35;
    const openW = 7.2, openH = 4.75;
    const pierW = (gateW - openW) / 2;

    // Front portal wall (z_local = +5.1 -> world z = 36.25) with stepped recessed crimson doorway frame & cornice!
    for (const sx of [-1, 1]) {
      fg.box(M.crimson, sx * (openW / 2 + pierW / 2), gateH / 2, 4.65, pierW, gateH, 0.92);
      // Stepped recessed inner crimson surround framing the archway opening (29.jpg!)
      fg.box(M.crimsonWall, sx * (openW / 2 + 0.36), (openH + 0.55) / 2, 5.14, 0.42, openH + 0.65, 0.14);
      fg.box(M.crimson, sx * (openW / 2 + 0.10), openH / 2, 5.02, 0.24, openH + 0.22, 0.22);
    }
    fg.box(M.crimson, 0, openH + (gateH - openH) / 2, 4.65, gateW, gateH - openH, 0.92);
    fg.box(M.crimsonWall, 0, openH + 0.48, 5.14, openW + 1.14, 0.34, 0.14);
    // Projecting stepped red cornice molding bands directly beneath front tiled eave (29.jpg)
    fg.box(M.crimson, 0, gateH - 0.14, 5.16, gateW + 0.24, 0.20, 0.26);
    fg.box(M.crimsonWall, 0, gateH - 0.34, 5.10, gateW + 0.10, 0.14, 0.14);

    // Wide 3-part stepped dark-grey carved stone surround holding refined centered `車公廟` plaque (29.jpg!)
    fg.box(M.graniteDark, 0, 5.98, 5.15, 5.75, 1.54, 0.16);
    fg.box(M.charcoalBeam, 0, 5.98, 5.21, 4.55, 1.32, 0.10);
    fg.box(M.graniteDark, 0, 5.98, 5.26, 3.45, 1.08, 0.08);
    // Flanking outer-edge black granite couplet tablets (NO yellow box border, shifted toward outer piers, 29.jpg!)
    for (const sx of [-1, 1]) {
      fg.box(M.graniteDark, sx * 5.22, 2.55, 5.15, 0.78, 4.25, 0.12);
    }

    // Fine wooden archway lattice screen (4×10 upper grid, 5 vertical side columns, curved arch rim, 29.jpg!)
    const zLat = 4.48;
    for (const sx of [-1, 1]) {
      fg.box(M.darkWood, sx * 2.82, 0.56, zLat, 1.56, 1.12, 0.16);
      fg.box(M.darkWood, sx * 2.04, 2.38, zLat, 0.16, 4.76, 0.20);
      fg.box(M.darkWood, sx * 3.56, 2.38, zLat, 0.16, 4.76, 0.20);
      if (!far) {
        for (let ix = 1; ix <= 4; ix++) {
          fg.box(M.darkWood, sx * lerp(2.04, 3.56, ix / 5), 2.96, zLat, 0.052, 3.60, 0.09);
        }
        for (let iy = 0; iy < 10; iy++) {
          fg.box(M.darkWood, sx * 2.80, 1.24 + iy * 0.34, zLat, 1.50, 0.052, 0.09);
        }
      }
    }
    fg.box(M.darkWood, 0, 4.70, zLat, openW, 0.14, 0.16);
    fg.box(M.darkWood, 0, 3.88, zLat, openW, 0.12, 0.16);
    if (!far) {
      for (let ix = -5; ix <= 5; ix++) {
        fg.box(M.darkWood, ix * 0.38, 4.29, zLat, 0.048, 0.80, 0.08);
      }
      for (let iy = 1; iy <= 3; iy++) {
        fg.box(M.darkWood, 0, 3.88 + iy * 0.205, zLat, 4.08, 0.048, 0.08);
      }
    }
    const archSegs = far ? 6 : 16;
    for (let i = 0; i < archSegs; i++) {
      const a0 = lerp(0, PI, i / archSegs), a1 = lerp(0, PI, (i + 1) / archSegs);
      const rX = 2.04, rY = 1.66, cy = 2.18;
      const p0 = fg.pt(Math.cos(a0) * rX, cy + Math.sin(a0) * rY, zLat);
      const p1 = fg.pt(Math.cos(a1) * rX, cy + Math.sin(a1) * rY, zLat);
      beam(gGate, M.darkWood, p0, p1, 0.14, 0.18);
      const xm = (Math.cos(a0) + Math.cos(a1)) * 0.5 * rX;
      const ym = cy + (Math.sin(a0) + Math.sin(a1)) * 0.5 * rY;
      const spH = Math.max(0.08, 3.88 - ym);
      fg.box(M.darkWood, xm, ym + spH / 2, zLat, (4.08 / archSegs) * 1.15, spH, 0.09);
    }

    // Inner archway warm cream-beige plaster cheek walls + left bronze donor plaque (09/18/29.jpg!)
    for (const sx of [-1, 1]) {
      fg.box(M.warmInnerCream, sx * 3.82, 2.45, 0.0, 0.14, 4.8, gateD - 1.5);
      fg.box(M.crimson, sx * 4.75, gateH / 2, -4.65, 3.1, gateH, 0.92);
      fg.box(M.crimsonWall, sx * 3.35, 2.55, -5.12, 0.34, 5.1, 0.12);
      fg.box(M.crimson, sx * 5.95, 5.65, 0, 0.72, 3.4, gateD - 0.8);
      fg.box(M.warmInnerCream, sx * 5.62, 5.25, 0, 0.16, 2.5, gateD - 1.6);
      // Inner courtyard-side black granite couplet tablets (18.jpg!)
      fg.box(M.graniteDark, sx * 4.55, 2.75, -5.14, 0.68, 3.95, 0.10);
    }
    // Small dark-bronze donor/rules plaque on left inner jamb (29.jpg)
    fg.box(M.bronzeDark, -2.55, 1.72, 4.34, 0.58, 0.76, 0.08);
    // Main Gate rear header (NO `保境安民` pasted on Main Gate back — real separate `保境安民` side gatehouse built below!)
    fg.box(M.crimson, 0, 6.08, -4.65, gateW, 2.54, 0.92);
    fg.box(M.crimson, 0, gateH - 0.14, -5.16, gateW + 0.24, 0.20, 0.26);
    fg.box(M.warmInnerCream, 0, gateH - 0.52, 0, gateW - 0.4, 0.26, gateD - 0.4);
    fg.box(M.flatRoof, 0, gateH - 0.22, 0, gateW - 0.5, 0.30, gateD - 0.5);
    for (const lz of [-2.4, 0.0, 2.4]) {
      fg.box(M.lampGlow, 0, gateH - 0.68, lz, 2.8, 0.06, 0.32);
    }

    const gx = gateW / 2 + 0.12, gz = gateD / 2 + 0.12;
    addGreenTileCoping(gGate, fg.pt(-gx, 0, gz), fg.pt(gx, 0, gz), gateH + 0.06, 0.72, 0.26);
    addGreenTileCoping(gGate, fg.pt(gx, 0, gz), fg.pt(gx, 0, -gz), gateH + 0.06, 0.72, 0.26);
    addGreenTileCoping(gGate, fg.pt(gx, 0, -gz), fg.pt(-gx, 0, -gz), gateH + 0.06, 0.72, 0.26);
    addGreenTileCoping(gGate, fg.pt(-gx, 0, -gz), fg.pt(-gx, 0, gz), gateH + 0.06, 0.72, 0.26);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      fg.box(M.emeraldTile, sx * (gx - 0.05), gateH + 0.36, sz * (gz - 0.05), 0.30, 0.34, 0.30);
    }

    // Pair of deep weathered dark-grey HK granite Guardian Stone Lions flanking Main Gate outside (13/29.jpg, 3.90m tall)
    for (const sx of [-1, 1]) {
      const lp = v(sx * 8.30, 0.0, 34.85);
      hk.contact(gGate, lp.x, 0.04, lp.z, 2.35, 2.65, 0.45);
      if (far) {
        box(gGate, M.lionGranite, lp.x, 0.83, lp.z, 1.90, 1.66, 2.22);
        box(gGate, M.lionGranite, lp.x, 2.76, lp.z, 1.24, 2.20, 1.48);
      } else {
        anchors.lions.push({ p: gGate, pos: lp, rot: sx * -0.05, scale: 1.0 });
      }
    }

    for (const sx of [-1, 1]) {
      const fx = sx * 7.2, fz = 35.8;
      beam(gGate, M.timberDark, v(fx, 4.1, fz), v(fx + sx * 0.95, 7.7, fz + 0.32), 0.045, 0.045, smallCylGeo);
      if (!far) {
        anchors.banners.push({
          p: gGate, top: v(fx + sx * 0.90, 7.55, fz + 0.30),
          bot: v(fx + sx * 0.42, 5.20, fz + 0.14), sx,
        });
      }
    }
  }

  // =========================================================================
  // 3. U-SHAPED PERIMETER CLOISTERS, 4-STEP ZIGZAG CORNERS, `保境安民` RAMP WING & HIGH WINDOWS
  // =========================================================================
  {
    const cloH = 4.05;
    addPerimeterWall(gCloister, -23.4, 33.4, -6.3, 33.4, { h: cloH, outSign: -1 });
    addPerimeterWall(gCloister, 6.3, 33.4, 23.8, 33.4, { h: cloH, outSign: -1 });

    const nwSteps = [[-23.4, 33.4], [-23.4, 30.6], [-25.9, 30.6], [-25.9, 28.1], [-28.5, 28.1], [-28.5, 24.8], [-31.6, 24.8]];
    for (let i = 0; i < nwSteps.length - 1; i++) {
      addPerimeterWall(gCloister, nwSteps[i][0], nwSteps[i][1], nwSteps[i + 1][0], nwSteps[i + 1][1], { h: cloH, plaques: false, outSign: 1, vents: false });
    }
    const seSteps = [[32.0, 24.0], [29.4, 24.0], [29.4, 27.9], [26.5, 27.9], [26.5, 31.2], [23.8, 31.2], [23.8, 33.4]];
    for (let i = 0; i < seSteps.length - 1; i++) {
      addPerimeterWall(gCloister, seSteps[i][0], seSteps[i][1], seSteps[i + 1][0], seSteps[i + 1][1], { h: cloH, plaques: false, outSign: 1, vents: false });
    }

    // NW (-X) & SE (+X) outer crimson perimeter walls with continuous metallic gutter grating (04.jpg!)
    addPerimeterWall(gCloister, -31.6, 24.8, -31.6, 14.9, { h: cloH, outSign: 1, gutter: true });
    addPerimeterWall(gCloister, -31.6, 7.3, -31.6, -24.2, { h: cloH, outSign: 1, gutter: true });
    addPerimeterWall(gCloister, 32.0, -23.6, 32.0, 8.3, { h: cloH, outSign: 1, gutter: true });
    addPerimeterWall(gCloister, 32.0, 15.9, 32.0, 24.0, { h: cloH, outSign: 1, gutter: true });
    addPerimeterWall(gCloister, -31.6, -24.2, -22.2, -24.2, { h: cloH, plaques: false, outSign: 1 });
    addPerimeterWall(gCloister, 23.6, -23.6, 32.0, -23.6, { h: cloH, plaques: false, outSign: 1 });

    // Covered courtyard cloister walkways (thicker dark-brown columns on stone drum plinths, gold relief frieze, buff steps, 08/32.jpg)
    function buildCloisterWing(xOut, xIn, z0, z1, faceSign, carport = false) {
      const len = Math.abs(z1 - z0), cz = (z0 + z1) / 2, cx = (xOut + xIn) / 2, w = Math.abs(xOut - xIn);
      if (carport) {
        // Pale warm cream open carport / vehicle shelter right of Bell Tower (08.jpg right!)
        box(gCloister, M.courtPave, cx, 0.04, cz, w, 0.08, len);
        box(gCloister, M.warmInnerCream, xIn, cloH - 0.72, cz, 0.26, 1.44, len);
        box(gCloister, M.charcoalBeam, xIn, cloH - 1.44, cz, 0.30, 0.14, len);
        box(gCloister, M.timberDark, cx, cloH - 1.38, cz, w - 0.24, 0.16, len);
        for (let vi = 0; vi < 4; vi++) {
          const vz = lerp(Math.min(z0, z1) + 1.0, Math.max(z0, z1) - 1.0, vi / 3);
          box(gCloister, M.darkVoid, xIn + faceSign * 0.12, cloH - 0.86, vz, 0.06, 0.12, 0.12);
        }
        box(gCloister, M.lampGlow, cx - faceSign * 0.4, cloH - 1.48, cz - 1.5, 0.45, 0.05, 1.35);
        box(gCloister, M.lampGlow, cx - faceSign * 0.4, cloH - 1.48, cz + 1.5, 0.45, 0.05, 1.35);
      } else {
        // Multi-step buff-yellow anti-slip tiled cloister terrace & stair handrail beside Bell Tower (08.jpg left!)
        box(gCloister, M.buffStep, cx, 0.30, cz, w, 0.60, len);
        for (let st = 0; st < 4; st++) {
          box(gCloister, M.buffStep, xIn + faceSign * (0.24 + st * 0.22), 0.52 - st * 0.14, cz, 0.24, 0.16, len);
        }
        box(gCloister, M.cream, cx, cloH - 0.56, cz, w - 0.18, 0.56, len);
        box(gCloister, M.charcoalBeam, xIn, cloH - 0.90, cz, 0.28, 0.16, len);
        const nCols = Math.max(2, Math.round(len / 3.4));
        for (let i = 0; i <= nCols; i++) {
          const pz = lerp(Math.min(z0, z1) + 0.45, Math.max(z0, z1) - 0.45, i / nCols);
          // Thick dark-brown round columns on carved grey stone drum plinths (08.jpg left!)
          cyl(gCloister, M.darkWood, xIn - faceSign * 0.26, 2.22, pz, 0.25, 2.86);
          addStoneDrumBase(gCloister, xIn - faceSign * 0.26, 0.60, pz, 0.25, 0.44);
          if (!far && i < nCols) {
            const pz2 = lerp(Math.min(z0, z1) + 0.45, Math.max(z0, z1) - 0.45, (i + 0.5) / nCols);
            // Ornate gilded-frame traditional relief horizontal plaques between columns (金框浮雕橫額, 08.jpg left!)
            box(gCloister, M.windowYellow, xIn, 3.24, pz2, 0.16, 0.66, len / nCols - 0.46);
            box(gCloister, M.cloisterFrieze, xIn + faceSign * 0.05, 3.24, pz2, 0.08, 0.52, len / nCols - 0.64);
          }
        }
        // Dark-brown stair handrail on steps immediately left of Bell Tower (08.jpg left!)
        if (faceSign < 0 && Math.max(z0, z1) > 7.5 && Math.min(z0, z1) < 0) {
          for (const hz of [6.4, 7.1]) {
            beam(gCloister, M.doorWood, v(xIn - 0.95, 0.96, hz), v(xIn - 0.08, 1.48, hz), 0.06, 0.06);
            box(gCloister, M.doorWood, xIn - 0.92, 0.50, hz, 0.055, 0.94, 0.055);
            box(gCloister, M.doorWood, xIn - 0.10, 1.02, hz, 0.055, 0.94, 0.055);
          }
        }
      }
      box(gCloister, M.flatRoof, cx, cloH - 0.20, cz, w - 0.22, 0.24, len);
      addGreenTileCoping(gCloister, v(xIn, 0, Math.min(z0, z1)), v(xIn, 0, Math.max(z0, z1)), cloH + 0.02, 0.56, 0.22);
      box(gCloister, carport ? M.sanctuaryWall : M.warmInnerCream, xOut + faceSign * 0.38, 2.0, cz, 0.20, 3.4, len);
      if (!carport) box(gCloister, M.greyBrick, xOut + faceSign * 0.46, 0.95, cz, 0.12, 1.0, len);
    }

    buildCloisterWing(-31.5, -26.8, -23.8, 7.3, 1, false);
    buildCloisterWing(-31.5, -26.8, 14.9, 24.8, 1, false);
    buildCloisterWing(31.9, 27.2, -23.2, 8.3, -1, false);   // SE north of Bell Tower: thick columns + gilded plaques + handrail (08.jpg left!)
    buildCloisterWing(31.9, 27.2, 15.9, 24.0, -1, true);    // SE south of Bell Tower: pale cream open carport (08.jpg right!)

    // Front-inside covered cloisters: East wing (+6.3..+23.8) + short link (-11.9..-6.3) beside Main Gate
    for (const [x0, x1] of [[-11.9, -6.3], [6.3, 23.8]]) {
      const w = x1 - x0, cx = (x0 + x1) / 2;
      box(gCloister, M.buffStep, cx, 0.24, 30.8, w, 0.48, 5.2);
      box(gCloister, M.cream, cx, cloH - 0.56, 30.8, w, 0.56, 5.0);
      box(gCloister, M.flatRoof, cx, cloH - 0.20, 30.8, w, 0.24, 5.0);
      addGreenTileCoping(gCloister, v(x0, 0, 28.2), v(x1, 0, 28.2), cloH + 0.02, 0.56, 0.22);
      const nc = Math.max(2, Math.round(w / 3.4));
      for (let i = 0; i <= nc; i++) {
        const px = lerp(x0 + 0.4, x1 - 0.4, i / nc);
        cyl(gCloister, M.darkWood, px, 2.08, 28.45, 0.22, 2.95);
        addStoneDrumBase(gCloister, px, 0.48, 28.45, 0.22, 0.36);
        if (i < nc) {
          const mx = lerp(x0 + 0.4, x1 - 0.4, (i + 0.5) / nc);
          box(gCloister, M.windowYellow, mx, 3.22, 28.26, w / nc - 0.46, 0.56, 0.14);
          box(gCloister, M.cloisterFrieze, mx, 3.22, 28.20, w / nc - 0.64, 0.42, 0.08);
        }
      }
    }

    // =========================================================================
    // 3B. REAL SEPARATE TALL SLIM DEEP `保境安民` SIDE GATEHOUSE, STEPS, SMALL PAVILION,
    //     GENUINELY SLOPED WOOD-RAILED RAMP & WHITE-WALLED YELLOW-CLERESTORY SIDE WING (32.jpg!)
    // =========================================================================
    {
      const fs = frame(gGate, -14.8, 28.0, 0);
      const sgW = 5.8, sgD = 6.2, sgH = 8.25, sgOpenW = 3.85, sgOpenH = 5.80;
      const sgPier = (sgW - sgOpenW) / 2;

      // Tall narrow deep open-sided rose-crimson `保境安民` portal piers & stepped recessed front border facing courtyard (-Z)
      for (const sx of [-1, 1]) {
        fs.box(M.crimson, sx * (sgOpenW / 2 + sgPier / 2), sgH / 2, -sgD / 2 + 0.42, sgPier, sgH, 0.84);
        fs.box(M.crimsonWall, sx * (sgOpenW / 2 + 0.24), (sgOpenH + 0.45) / 2, -sgD / 2 - 0.04, 0.34, sgOpenH + 0.55, 0.12);
      }
      // Tall open RIGHT side portico (-X face, matching 32.jpg!) with single rear corner pier & deep overhead lintel
      fs.box(M.crimson, -sgW / 2 + 0.42, sgH / 2, sgD / 2 - 0.42, 0.84, sgH, 0.84);
      fs.box(M.crimson, sgW / 2 - 0.36, sgH / 2, 0.0, 0.72, sgH, sgD);
      fs.box(M.crimson, 0, sgOpenH + (sgH - sgOpenH) / 2, -sgD / 2 + 0.42, sgW, sgH - sgOpenH, 0.84);
      fs.box(M.crimson, -sgW / 2 + 0.42, sgOpenH + (sgH - sgOpenH) / 2, 0.0, 0.84, sgH - sgOpenH, sgD);
      fs.box(M.crimson, 0, sgH - 0.14, -sgD / 2 - 0.08, sgW + 0.26, 0.20, 0.24);
      fs.box(M.crimson, -sgW / 2 - 0.08, sgH - 0.14, 0.0, 0.24, 0.20, sgD + 0.26);
      // Warm cream coffered soffit ceiling + glowing white recessed strip lamps inside open high portico (32.jpg!)
      fs.box(M.warmInnerCream, 0, sgH - 0.48, 0.0, sgW - 0.4, 0.26, sgD - 0.4);
      fs.box(M.flatRoof, 0, sgH - 0.18, 0.0, sgW - 0.5, 0.28, sgD - 0.5);
      for (const lz of [-1.2, 1.2]) fs.box(M.lampGlow, -0.4, sgH - 0.64, lz, 2.2, 0.05, 0.30);

      // Green-tiled upper parapet cornice wrapping all 4 edges of `保境安民` tower (32.jpg)
      const hx = sgW / 2 + 0.12, hz = sgD / 2 + 0.12;
      addGreenTileCoping(gGate, fs.pt(-hx, 0, -hz), fs.pt(hx, 0, -hz), sgH + 0.06, 0.68, 0.24);
      addGreenTileCoping(gGate, fs.pt(hx, 0, -hz), fs.pt(hx, 0, hz), sgH + 0.06, 0.68, 0.24);
      addGreenTileCoping(gGate, fs.pt(hx, 0, hz), fs.pt(-hx, 0, hz), sgH + 0.06, 0.68, 0.24);
      addGreenTileCoping(gGate, fs.pt(-hx, 0, hz), fs.pt(-hx, 0, -hz), sgH + 0.06, 0.68, 0.24);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        fs.box(M.emeraldTile, sx * (hx - 0.05), sgH + 0.36, sz * (hz - 0.05), 0.28, 0.34, 0.28);
      }

      // Plaques for `保境安民`, Main Gate, Towers, Main Hall & Old Temple are mounted in close/details.js!

      // Raised interior floor deck (y = 0.72) + 6 wide grey granite courtyard steps leading UP into `保境安民` (32.jpg!)
      fs.box(M.graniteLight, 0, 0.36, 0.0, sgW - 0.2, 0.72, sgD - 0.2);
      for (let st = 0; st < 6; st++) {
        fs.box(M.graniteLight, 0, 0.06 + st * 0.12, -sgD / 2 - 1.55 + st * 0.26, sgOpenW + 0.3, 0.12, 0.28);
      }
      // Recessed warm cream inner vestibule wall + inner green-tiled eave behind the steps (ZERO street lattice behind!)
      fs.box(M.warmInnerCream, 0, 2.75, 2.65, sgW - 0.5, 4.10, 0.36);
      fs.box(M.doorWood, 0, 1.85, 2.42, 2.15, 2.30, 0.14);
      fs.box(M.crimson, 0, 1.85, 2.45, 2.45, 2.50, 0.08);
      addGreenTileCoping(gGate, fs.pt(-sgOpenW / 2 - 0.2, 0, 1.65), fs.pt(sgOpenW / 2 + 0.2, 0, 1.65), 4.65, 0.62, 0.22);

      // Dark-grey rounded granite stele + small red-walled green-tiled pavilion right beside the right (-X) pier (32.jpg!)
      box(gGate, M.graniteDark, -17.55, 1.18, 24.45, 1.05, 2.25, 0.26);
      box(gGate, M.granite, -17.55, 0.16, 24.45, 1.32, 0.32, 0.54);
      const fsp = frame(gGate, -18.55, 23.85, 0);
      fsp.box(M.crimson, 0, 1.12, 0, 1.82, 2.24, 1.38);
      fsp.box(M.granite, 0, 0.14, 0, 2.00, 0.28, 1.54);
      buildPitchedGableRoof(fsp, {
        w: 2.28, d: 1.78, y: 2.24, rise: 0.66,
        gableMat: M.crimson, wallYBot: 2.20, overhangX: 0.14,
        curve: 1.25, ridgeH: 0.18, ribPitch: 0.34, addDragons: false, addFinials: "green", eaveDrips: true,
      });

      // WHITE-WALLED SIDE WING WITH YELLOW-FRAMED HIGH CLERESTORY WINDOWS extending RIGHT (-X) of `保境安民` (32.jpg!)
      // Strictly inside stepped NW perimeter wall (nwSteps x >= -25.9 up to z=30.6 -> ZERO 278° clipping!)
      const wingX0 = -25.5, wingX1 = -17.2, wingW = wingX1 - wingX0, wingCx = (wingX0 + wingX1) / 2;
      box(gCloister, M.buffStep, wingCx, 0.36, 28.5, wingW, 0.72, 3.4);
      box(gCloister, M.plasterWhite, wingCx, 3.82, 26.88, wingW, 0.96, 0.28);  // crisp white upper facade wall above clerestory!
      box(gCloister, M.warmInnerCream, wingCx, 2.25, 30.1, wingW, 3.6, 0.28);
      box(gCloister, M.flatRoof, wingCx, 4.18, 28.5, wingW, 0.24, 3.4);
      addGreenTileCoping(gCloister, v(wingX0, 0, 26.82), v(wingX1 + 0.6, 0, 26.82), 4.38, 0.62, 0.24);
      const nwCols = 3;
      for (let i = 0; i <= nwCols; i++) {
        const px = lerp(wingX0 + 0.40, wingX1 - 0.40, i / nwCols);
        cyl(gCloister, M.darkWood, px, 2.15, 26.92, 0.18, 2.86);
        if (i < nwCols) {
          const mx = lerp(wingX0 + 0.40, wingX1 - 0.40, (i + 0.5) / nwCols);
          // Prominent YELLOW-FRAMED horizontal clerestory display windows (白牆黃框高窗, 32.jpg!)
          box(gCloister, M.windowYellow, mx, 2.98, 26.84, wingW / nwCols - 0.28, 0.74, 0.14);
          box(gCloister, M.glassDoor, mx, 2.98, 26.78, wingW / nwCols - 0.46, 0.54, 0.08);
          box(gCloister, M.windowYellow, mx, 2.98, 26.75, 0.06, 0.54, 0.06);
        }
      }

      // GENUINELY SLOPED ACCESSIBILITY RAMP extending RIGHT (-X) from `保境安民` deck (x=-18.6, y=0.72) down to courtyard (x=-25.8, y=0.0) (32.jpg!)
      const rXHi = -18.6, rXLo = -25.8, rZ = 25.55;
      // Continuous white-tiled sloping masonry skirt & ramp floor slab rising right-to-left (x = -27.8 -> -18.6)
      quad(
        gCloister, M.rampTile,
        v(rXHi, 0.0, rZ - 0.85), v(rXLo, 0.0, rZ - 0.85),
        v(rXLo, 0.08, rZ - 0.85), v(rXHi, 0.74, rZ - 0.85),
        4.5, 0.5
      );
      quad(
        gCloister, M.graniteLight,
        v(rXHi, 0.74, rZ - 0.85), v(rXLo, 0.08, rZ - 0.85),
        v(rXLo, 0.08, rZ + 1.15), v(rXHi, 0.74, rZ + 1.15),
        5, 1
      );
      // Inclined dark-brown slatted wood/metal ramp handrail following the exact slope (32.jpg!)
      const rzRail = rZ - 0.82;
      beam(gCloister, M.doorWood, v(rXLo, 1.02, rzRail), v(rXHi, 1.68, rzRail), 0.075, 0.085);
      beam(gCloister, M.doorWood, v(rXLo, 0.24, rzRail), v(rXHi, 0.90, rzRail), 0.065, 0.065);
      const nSlats = far ? 10 : 28;
      for (let i = 0; i <= nSlats; i++) {
        const t = i / nSlats;
        const sx = lerp(rXLo, rXHi, t), sy = lerp(0.08, 0.74, t);
        box(gCloister, M.doorWood, sx, sy + 0.48, rzRail, 0.048, 0.94, 0.048);
      }
      // Festive red-gold windmill clusters arrayed along the sloped ramp railing (32.jpg!)
      anchors.windmillRacks.push(
        { a: v(rXLo + 0.4, 1.05, rzRail - 0.12), b: v(rXHi - 0.3, 1.66, rzRail - 0.12), faceZ: -1, doubleRow: true }
      );
    }

    // Stepped corner infill cloisters tucked cleanly inside nwSteps & seSteps
    const cornerInfill = [
      { x0: -25.85, x1: -23.4, z0: 25.8, z1: 30.55 },
      { x0: -28.45, x1: -25.85, z0: 24.4, z1: 28.05 },
      { x0: 23.8, x1: 26.45, z0: 25.6, z1: 31.15 },
      { x0: 26.45, x1: 29.35, z0: 23.8, z1: 27.85 },
    ];
    for (const ci of cornerInfill) {
      const cw = ci.x1 - ci.x0, cd = ci.z1 - ci.z0;
      const cx = (ci.x0 + ci.x1) / 2, cz = (ci.z0 + ci.z1) / 2;
      box(gCloister, M.buffStep, cx, 0.24, cz, cw, 0.48, cd);
      box(gCloister, M.cream, cx, cloH - 0.56, cz, cw - 0.12, 0.56, cd - 0.12);
      box(gCloister, M.flatRoof, cx, cloH - 0.20, cz, cw - 0.16, 0.24, cd - 0.16);
    }
    const nwInnerCoping = [[-23.4, 28.2], [-23.4, 25.8], [-25.85, 25.8], [-25.85, 24.4], [-26.8, 24.4]];
    for (let i = 0; i < nwInnerCoping.length - 1; i++) {
      addGreenTileCoping(gCloister, v(nwInnerCoping[i][0], 0, nwInnerCoping[i][1]), v(nwInnerCoping[i + 1][0], 0, nwInnerCoping[i + 1][1]), cloH + 0.02, 0.52, 0.20);
    }
    const seInnerCoping = [[23.8, 28.2], [23.8, 25.6], [26.45, 25.6], [26.45, 23.8], [27.2, 23.8]];
    for (let i = 0; i < seInnerCoping.length - 1; i++) {
      addGreenTileCoping(gCloister, v(seInnerCoping[i][0], 0, seInnerCoping[i][1]), v(seInnerCoping[i + 1][0], 0, seInnerCoping[i + 1][1]), cloH + 0.02, 0.52, 0.20);
    }
    for (const [cx, cz] of [[-23.65, 26.05], [-26.1, 24.65], [24.05, 25.85], [26.7, 24.05]]) {
      cyl(gCloister, M.darkWood, cx, 2.08, cz, 0.21, 2.95);
      addStoneDrumBase(gCloister, cx, 0.48, cz, 0.21, 0.34);
    }

    // Festive windmill display racks already registered on the sloped NW `保境安民` ramp above!
  }

  // =========================================================================
  // 4. TALLER SLIMMER BELL TOWER (鐘樓, SE +X) & DRUM TOWER (鼓樓, NW -X) (08/11/17.jpg)
  // =========================================================================
  function buildBellOrDrumTower(isBell) {
    const cx = isBell ? 28.0 : -28.3;
    const cz = isBell ? 12.1 : 11.1;
    const angle = isBell ? -PI / 2 : PI / 2;
    const ft = frame(gTowers, cx, cz, angle);
    const W = 7.4, D = 7.4, H = 8.45;
    const openW = 4.35;
    const pierW = (W - openW) / 2;

    const zFront = D / 2 - 0.35;
    for (const sx of [-1, 1]) {
      ft.box(M.crimson, sx * (openW / 2 + pierW / 2), H / 2, zFront, pierW, H, 0.80);
      ft.box(M.crimson, sx * (W / 2 - 0.34), H / 2, 0, 0.68, H, D);
      // Stepped recessed crimson portal surround frame (凹框, 08.jpg!)
      ft.box(M.crimsonWall, sx * (openW / 2 + 0.36), 3.72, zFront + 0.42, 0.36, 6.85, 0.14);
    }
    ft.box(M.crimson, 0, 7.58, zFront, W, 1.74, 0.80);
    ft.box(M.crimsonWall, 0, 6.95, zFront + 0.42, openW + 1.08, 0.34, 0.14);
    ft.box(M.crimson, 0, H - 0.12, zFront + 0.44, W + 0.24, 0.20, 0.26);

    // Mid-level gallery floor slab (y = 3.75 .. 4.18) + flat roof deck
    ft.box(M.cream, 0, 3.96, 0, openW + 0.3, 0.42, D - 1.0);
    ft.box(M.cream, 0, H - 0.46, 0, W - 0.4, 0.24, D - 0.4);
    ft.box(M.flatRoof, 0, H - 0.18, 0, W - 0.45, 0.30, D - 0.45);

    // Upper gallery fine dark-wood square-lattice balustrade (08.jpg)
    const zRail = zFront - 0.30;
    ft.box(M.darkWood, 0, 5.14, zRail, openW, 0.10, 0.12);
    ft.box(M.darkWood, 0, 4.20, zRail, openW, 0.08, 0.12);
    const nr = far ? 8 : 20;
    for (let i = 0; i <= nr; i++) {
      ft.box(M.darkWood, lerp(-openW / 2 + 0.08, openW / 2 - 0.08, i / nr), 4.67, zRail, 0.05, 0.92, 0.07);
    }
    if (!far) {
      for (let j = 1; j <= 3; j++) ft.box(M.darkWood, 0, 4.20 + j * 0.23, zRail, openW, 0.045, 0.06);
    }

    // Heavy dark reddish-brown timber hanging frame (粗大深木掛鐘橫架) & deep oxidized bronze Bell / Ceremonial Drum (08.jpg!)
    const zRack = 0.75;
    for (const sx of [-1, 1]) {
      ft.box(M.doorWood, sx * 1.18, 5.75, zRack, 0.34, 3.15, 0.34);
      ft.box(M.doorWood, sx * 1.48, 4.78, zRack, 0.24, 1.40, 0.26, sx * 0.28);
      ft.box(M.doorWood, sx * 1.18, 6.96, zRack, 0.68, 0.28, 0.32);
      // Curved carved timber end-brackets beneath overhanging top crossbeam (08.jpg!)
      ft.ball(M.doorWood, sx * 1.88, 7.10, zRack, 0.24, 0.26, 0.22);
    }
    ft.box(M.doorWood, 0, 7.22, zRack, 3.95, 0.38, 0.38);
    ft.box(M.timberDark, 0, 6.72, zRack, 2.55, 0.24, 0.26);
    if (isBell) {
      // Sculpted deep dark oxidized antique bronze temple bell with sound-bow ribs & dragon-loop crown (深古銅色, 08.jpg!)
      ft.cyl(M.bellBronze, 0, 6.56, zRack, 0.24, 0.38);
      ft.cyl(M.bellBronze, 0, 6.08, zRack, 0.50, 0.66);
      ft.cyl(M.bronzeDark, 0, 5.88, zRack, 0.55, 0.09);
      ft.cyl(M.bellBronze, 0, 5.56, zRack, 0.58, 0.56);
      ft.cyl(M.bronzeDark, 0, 5.32, zRack, 0.64, 0.10);
      ft.cyl(M.bellBronze, 0, 5.10, zRack, 0.72, 0.34);
    } else {
      const q = ft.pt(0, 5.82, zRack);
      const qRot = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, 0, angle, "YXZ"));
      inst(gTowers, cylGeo, M.drumBody, q.x, q.y, q.z, 0.92, 1.16, 0.92, qRot);
      inst(gTowers, cylGeo, M.drumSkin, q.x, q.y, q.z, 0.86, 1.22, 0.86, qRot);
    }

    // 7 Buff-yellow anti-slip ceramic tiled steps flanked by sloping tiled cheek borders (08.jpg!)
    for (let s = 0; s < 7; s++) {
      const sy = 0.05 + s * 0.10;
      const sd = zFront + 1.48 - s * 0.22;
      ft.box(M.buffStep, 0, sy, sd, openW + 0.16, 0.10, 0.24);
    }
    for (const sx of [-1, 1]) {
      // Sloped cheek ramp bordering the buff-yellow steps (08.jpg!)
      const pTop = ft.pt(sx * (openW / 2 + 0.26), 0.72, zFront + 0.10);
      const pBot = ft.pt(sx * (openW / 2 + 0.26), 0.08, zFront + 1.62);
      beam(gTowers, M.buffStep, pBot, pTop, 0.44, 0.24);
      ft.box(M.buffStep, sx * (openW / 2 + 0.26), 0.22, zFront + 0.72, 0.44, 0.44, 1.38);
    }

    // Ground platform floor (y = 0.74) + cream interior rear wall with dark stone stripes & arched doorway!
    ft.box(M.buffStep, 0, 0.37, 0, openW + 0.6, 0.74, D - 0.5);
    const zBack = -D / 2 + 0.42;
    for (const sx of [-1, 1]) {
      ft.box(M.cream, sx * 1.85, 2.38, zBack + 0.2, 1.55, 3.30, 0.42);
      ft.box(M.graniteDark, sx * 1.85, 2.92, zBack + 0.42, 1.48, 0.14, 0.04);
      ft.box(M.graniteDark, sx * 1.85, 3.24, zBack + 0.42, 1.48, 0.14, 0.04);
      ft.box(M.crimson, sx * 2.40, H / 2, -D / 2 + 0.22, 2.7, H, 0.45);
    }
    ft.box(M.cream, 0, 3.62, zBack + 0.2, 2.5, 0.85, 0.42);
    ft.box(M.crimson, 0, 5.75, -D / 2 + 0.22, W, 5.40, 0.45);
    if (isBell) {
      // Closed arched brass-studded dark-red double wooden doors on Bell Tower (08.jpg!)
      ft.box(M.doorWood, 0, 1.92, zBack + 0.16, 2.24, 2.38, 0.16);
      anchors.bellDoors.push({ f: ft, y: 1.92, d: zBack + 0.26, w: 2.24, h: 2.42 });
    } else {
      // Open arched side-entrance doorway on Drum Tower leading cleanly to Che Kung Miu Road (NO unverified outer couplets!)
      for (const sx of [-1, 1]) {
        ft.box(M.doorWood, sx * 1.18, 1.92, -D / 2 - 0.42, 0.14, 2.45, 1.05, sx * 0.25);
        ft.box(M.graniteDark, sx * 2.95, 4.05, zFront + 0.46, 0.58, 4.4, 0.10);
      }
    }

    const hx = W / 2 + 0.12, hz = D / 2 + 0.12;
    addGreenTileCoping(gTowers, ft.pt(-hx, 0, hz), ft.pt(hx, 0, hz), H + 0.06, 0.70, 0.26);
    addGreenTileCoping(gTowers, ft.pt(hx, 0, hz), ft.pt(hx, 0, -hz), H + 0.06, 0.70, 0.26);
    addGreenTileCoping(gTowers, ft.pt(hx, 0, -hz), ft.pt(-hx, 0, -hz), H + 0.06, 0.70, 0.26);
    addGreenTileCoping(gTowers, ft.pt(-hx, 0, -hz), ft.pt(-hx, 0, hz), H + 0.06, 0.70, 0.26);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      ft.box(M.emeraldTile, sx * (hx - 0.05), H + 0.38, sz * (hz - 0.05), 0.28, 0.34, 0.28);
    }
  }
  buildBellOrDrumTower(true);
  buildBellOrDrumTower(false);

  // =========================================================================
  // 5. ENLARGED MONUMENTAL COURTYARD INCENSE PAVILION (香爐亭), LONG PACKED STONE INCENSE TABLE,
  //    OPEN BRONZE PAGODA CENSER, RED FESTIVAL TENTS, STALLS & 4-POSE STONE OFFICIALS (11/15/31/32.jpg)
  // =========================================================================
  {
    const terraceY = 0.54;
    const fp = frame(gCourt, 0, 12.05, 0);
    // 4 stout tall deep reddish-chocolate brown columns on bulbous dark-grey granite drum plinths (31.jpg!)
    for (const sx of [-6.35, 6.35]) {
      for (const sz of [-2.15, 2.15]) {
        fp.cyl(M.pavilionWood, sx, terraceY + 2.68, sz, 0.35, 4.38);
        const cp = fp.pt(sx, terraceY, sz);
        addStoneDrumBase(gCourt, cp.x, terraceY, cp.z, 0.36, 0.52, M.stoneDrumDark);
        fp.box(M.charcoalBeam, sx, terraceY + 2.55, sz + (sz > 0 ? 0.35 : -0.35), 0.24, 0.46, 0.05);
        fp.box(M.gold, sx, terraceY + 2.55, sz + (sz > 0 ? 0.37 : -0.37), 0.16, 0.36, 0.02);
      }
    }
    // Tall dark chocolate-brown flat soffit canopy with warm bounce-lit weathered underside & 8 glowing downlights (31.jpg!)
    fp.box(M.pavilionWood, 0, terraceY + 4.88, 0, 14.8, 0.30, 5.8);
    fp.box(M.pavilionSoffit, 0, terraceY + 4.71, 0, 14.3, 0.08, 5.3);
    for (const lx of [-4.6, -1.6, 1.6, 4.6]) {
      for (const lz of [-1.25, 1.25]) {
        fp.cyl(M.lampGlow, lx, terraceY + 4.65, lz, 0.24, 0.05);
      }
    }
    // Monumental aged grey-green coarse barrel-tile pitched roof with prominent round 瓦當 & triangular 滴水 (31.jpg!)
    buildPitchedGableRoof(fp, {
      w: 15.6, d: 6.5, y: terraceY + 5.02, rise: 2.02,
      gableMat: M.pavilionWood, wallYBot: terraceY + 5.02, overhangX: 0.45,
      curve: 1.36, ridgeH: 0.38, ribPitch: 0.28, addDragons: false, addFinials: "green", eaveDrips: true,
    });

    // Long massive weathered carved stone incense table (12.0 m, 31.jpg) packed shoulder-to-shoulder with 10 bronze urns & ash buckets!
    fp.box(M.granite, 0, terraceY + 0.07, 0.0, 11.8, 0.14, 1.54);
    fp.box(M.carvedAltar, 0, terraceY + 0.49, 0.0, 11.6, 0.72, 1.40);
    fp.box(M.granite, 0, terraceY + 0.90, 0.0, 12.0, 0.12, 1.56);
    for (const sx of [-5.96, 5.96]) {
      fp.box(M.granite, sx, terraceY + 1.04, 0.0, 0.28, 0.18, 1.56);
      fp.box(M.granite, sx + (sx > 0 ? 0.12 : -0.12), terraceY + 1.12, 0.0, 0.16, 0.12, 1.56);
    }
    // 10 Alternating Grand Antique-Bronze Censers & Cylindrical Ash Buckets (keeping x=0 clear above y=2.0 for Probe 2!)
    const urnSlots = [-5.26, -4.28, -3.16, -2.02, -0.88, 0.88, 2.02, 3.16, 4.28, 5.26];
    urnSlots.forEach((bx, iu) => {
      const isUrn = iu === 1 || iu === 4 || iu === 5 || iu === 8;
      if (isUrn) {
        const rU = 0.42;
        fp.cyl(M.antiqueBronze, bx, terraceY + 1.07, 0.0, rU * 0.72, 0.22);
        fp.cyl(M.antiqueBronze, bx, terraceY + 1.28, 0.0, rU, 0.30);
        fp.cyl(M.bronzeDark, bx, terraceY + 1.44, 0.0, rU * 0.88, 0.06);
      } else {
        fp.cyl(M.bronzeDark, bx, terraceY + 1.20, 0.0, 0.27, 0.48);
        fp.cyl(M.graniteLight, bx, terraceY + 1.44, 0.0, 0.29, 0.05);
      }
      if (far) {
        fp.cyl(M.crimsonBright, bx, terraceY + 1.78, 0.0, isUrn ? 0.24 : 0.18, 0.68);
      }
    });
    if (!far) {
      anchors.incenseTable = { y: terraceY + 0.96, z: 12.05, slots: urnSlots };
    }

    // Open 4-Pillar Antique Bronze Pagoda Incense Cauldron on axis behind Pavilion (z = 5.4, 11/31.jpg)
    const cp = v(0, terraceY, 5.4);
    if (far) {
      cyl(gCourt, M.antiqueBronze, cp.x, cp.y + 0.95, cp.z, 0.78, 1.1);
      cyl(gCourt, M.antiqueBronze, cp.x, cp.y + 2.65, cp.z, 0.96, 0.75);
    } else {
      anchors.cauldrons.push({ p: gCourt, pos: cp, rot: 0, scale: 1.0 });
    }

    // RED FESTIVAL MARQUEE TENTS & TEMPLE STALL CANOPIES (紅色帳篷 & 攤檔, 32.jpg & 31.jpg!)
    addCourtyardTent(gCourt, { cx: -9.5, cz: 18.2, w: 5.8, d: 6.2, baseY: terraceY, eaveY: terraceY + 2.45, ridgeY: terraceY + 3.85, roofMat: M.tentRed });
    addCourtyardTent(gCourt, { cx: -9.4, cz: 25.4, w: 5.6, d: 4.4, baseY: 0, eaveY: 2.55, ridgeY: 3.78, roofMat: M.tentRed });
    addCourtyardTent(gCourt, { cx: 19.6, cz: 25.0, w: 6.0, d: 5.2, baseY: 0, eaveY: 2.55, ridgeY: 3.80, roofMat: M.tentRed, ridgeAlongZ: false });
    addCourtyardTent(gCourt, { cx: -19.2, cz: -1.6, w: 5.2, d: 3.6, baseY: 0, eaveY: 2.45, ridgeY: 3.35, roofMat: M.tentCoral, ridgeAlongZ: false });
    addCourtyardTent(gCourt, { cx: 19.2, cz: -1.6, w: 5.0, d: 3.4, baseY: 0, eaveY: 2.45, ridgeY: 3.30, roofMat: M.tentCoral, ridgeAlongZ: false });
    if (!far) {
      anchors.stalls.push(
        { cx: -9.5, cz: 18.2, w: 5.2, d: 5.6, y: terraceY, hasBins: true },
        { cx: -9.4, cz: 25.4, w: 5.0, d: 3.8, y: 0, hasBins: false },
        { cx: 19.6, cz: 25.0, w: 5.4, d: 4.4, y: 0, hasBins: false, frontRacks: true },
        { cx: -19.2, cz: -1.6, w: 4.6, d: 3.0, y: 0, coral: true },
        { cx: 19.2, cz: -1.6, w: 4.4, d: 2.8, y: 0, coral: true }
      );
      anchors.windmillRacks.push(
        { a: v(16.8, 1.35, 22.1), b: v(22.4, 1.35, 22.1), faceZ: -1, doubleRow: true },
        { a: v(16.4, 1.35, 22.4), b: v(16.4, 1.35, 27.2), faceX: -1, doubleRow: true }
      );
    }

    // 8 Slender Realistic Deep-Grey Granite Civil & Military Statues (4 distinct poses mirrored on East/West, 15/17/32.jpg!)
    const wzs = [2.2, 8.2, 14.2, 20.2];
    for (const sx of [-1, 1]) {
      wzs.forEach((wz, idx) => {
        const wp = v(sx * 14.8, 0.0, wz);
        hk.contact(gCourt, wp.x, 0.05, wp.z, 1.85, 1.85, 0.44);
        if (far) {
          box(gCourt, M.warriorGranite, wp.x, 0.74, wp.z, 1.40, 1.48, 1.40);
          cyl(gCourt, M.warriorGranite, wp.x, 2.78, wp.z, 0.34, 2.58);
        } else {
          anchors.warriors.push({ p: gCourt, pos: wp, rot: sx < 0 ? PI / 2 : -PI / 2, scale: 1.0, pose: idx });
        }
      });
    }

    // Slender dark-charcoal flagpole on carved stepped granite clasp base (NO stiff red flag slab! 11/31.jpg)
    const fx = 11.4, fz = 11.8;
    for (const dx of [-0.75, 0.75]) {
      box(gCourt, M.granite, fx + dx, terraceY + 0.55, fz, 0.28, 1.10, 0.45);
      box(gCourt, M.granite, fx + dx * 1.45, terraceY + 0.34, fz, 0.26, 0.68, 0.40);
    }
    box(gCourt, M.granite, fx, terraceY + 0.24, fz, 2.6, 0.48, 0.72);
    cyl(gCourt, M.charcoalBeam, fx, terraceY + 6.6, fz, 0.095, 13.2);
    box(gCourt, M.charcoalBeam, fx, terraceY + 13.2, fz, 0.48, 0.14, 0.14);
  }

  // =========================================================================
  // 6. THE GRAND MAIN HALL (車公殿 / 正殿, 03/12/14/16/30/31.jpg)
  //    SINGLE CONTINUOUS WIDE ROOF covering all 6 front columns, forward-projected red wing walls
  //    with carved white dragon medallions, ALL 5 bays open with recessed wooden lattice folding doors
  //    & reflective glass doors, high `車公殿` plaque on dark eave fascia, rich coffered wood sanctuary!
  // =========================================================================
  {
    const hallY = 0.84;
    const fm = frame(gMain, 0, -11.35, 0);

    // Multi-step grey granite front porch staircase rising from central terrace (y=0.54) to hallY (0.84) (12.jpg!)
    box(gMain, M.graniteLight, 0, 0.59, -1.25, 31.2, 0.10, 0.65);
    box(gMain, M.graniteLight, 0, 0.69, -1.65, 30.8, 0.10, 0.65);
    box(gMain, M.graniteLight, 0, 0.79, -2.05, 30.4, 0.10, 0.75);
    // Dark polished grey stone Main Hall interior sanctuary floor (30.jpg!)
    box(gMain, M.sanctuaryFloor, 0, 0.42, -11.35, 29.8, 0.84, 18.4);
    for (const sx of [-1, 1]) {
      box(gMain, M.terracePave, sx * 19.0, 0.42, -11.35, 8.2, 0.84, 14.4);
    }

    // 6 Monumental weathered vermilion-red front columns on carved grey stone drum plinths (灰石鼓礎, 12/31.jpg!)
    const colXs = [-12.5, -7.5, -2.5, 2.5, 7.5, 12.5];
    for (const cx of colXs) {
      cyl(gMain, M.crimsonBright, cx, hallY + 3.46, -2.45, 0.46, 5.95);
      addStoneDrumBase(gMain, cx, hallY, -2.45, 0.48, 0.52);
    }
    // Metallic gilded filigree scroll transoms bridging between the 6 front columns (31.jpg!)
    for (let i = 0; i < colXs.length - 1; i++) {
      const mx = (colXs[i] + colXs[i + 1]) / 2;
      const bw = colXs[i + 1] - colXs[i] - 0.86;
      box(gMain, M.charcoalBeam, mx, hallY + 5.92, -2.45, bw, 0.48, 0.42);
      box(gMain, M.medallionGold, mx, hallY + 5.44, -2.40, bw - 0.14, 0.42, 0.14);
    }

    // Wide continuous charcoal-bronze horizontal entablature & fascia beam spanning the full facade!
    fm.box(M.charcoalBeam, 0, 7.62, 8.95, 46.2, 0.70, 1.38);
    fm.box(M.charcoalBeam, 0, 8.68, 9.28, 46.4, 1.54, 0.90);
    fm.box(M.charcoalBeam, 0, 9.48, 9.42, 46.8, 0.22, 0.68);
    fm.box(M.charcoalBeam, 0, 8.35, -9.15, 34.4, 1.95, 0.85);
    for (const sx of [-1, 1]) fm.box(M.charcoalBeam, sx * 19.6, 7.50, -6.75, 7.0, 1.45, 0.85);

    // Continuous metallic gilded Chinese scroll fretwork band across dark fascia (31.jpg!)
    for (let i = 0; i < 12; i++) {
      const mx = lerp(-20.2, 20.2, i / 11);
      if (Math.abs(mx) < 2.2) continue; // reserve clean center for high `車公殿` plaque!
      box(gMain, M.medallionGold, mx, 8.68, -1.58, 3.25, 1.04, 0.08);
    }

    // `車公殿` fascia plaque mounted in close/details.js

    // Forward-projected crimson front wing walls flanking the 6-column porch + carved 3D white stone dragon medallions (12/31.jpg!)
    const dragonCircleGeo = new T.CircleGeometry(1.66, 32);
    for (const sx of [-1, 1]) {
      // Projected slightly forward to z = -3.75 matching 12.jpg & 31.jpg!
      box(gMain, M.crimson, sx * 18.95, hallY + 4.30, -3.75, 8.2, 8.6, 0.70);
      box(gMain, M.graniteDark, sx * 18.95, hallY + 0.34, -3.55, 8.3, 0.68, 0.38);
      // Giant pure-circular high-relief off-white carved cloud-dragon stone medallion (ZERO square corners!)
      const qDisc = v(sx * 18.6, hallY + 3.95, -3.32);
      const qRot = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, 0, 0));
      inst(gMain, cylGeo, M.graniteLight, qDisc.x, qDisc.y, qDisc.z, 1.74, 0.22, 1.74, qRot);
      const dm = new T.Mesh(dragonCircleGeo, M.dragonDisc);
      dm.position.set(qDisc.x, qDisc.y, qDisc.z + 0.12);
      gMain.add(dm);

      // Side wing outer & rear walls + framed multi-pane reflective glass windows (NO solid black boxes!)
      box(gMain, M.crimson, sx * 22.85, hallY + 4.10, -11.35, 0.55, 8.2, 15.2);
      box(gMain, M.crimson, sx * 18.95, hallY + 4.10, -18.75, 8.2, 8.2, 0.55);
      box(gMain, M.crimson, sx * 14.95, hallY + 4.35, -19.55, 0.45, 8.7, 2.20);
      box(gMain, M.cream, sx * 14.75, hallY + 4.35, -19.55, 0.14, 8.6, 2.05);
      for (const wz of [-14.2, -11.35, -8.5]) {
        box(gMain, M.darkWood, sx * 23.08, hallY + 3.65, wz, 0.18, 3.2, 1.95);
        box(gMain, M.glassDoor, sx * 23.16, hallY + 3.65, wz, 0.10, 2.9, 1.65);
        box(gMain, M.darkWood, sx * 23.20, hallY + 3.65, wz, 0.06, 2.9, 0.08);
        box(gMain, M.darkWood, sx * 23.20, hallY + 3.65, wz, 0.06, 0.08, 1.65);
      }
    }

    // ALL 5 FRONT PORCH BAYS OPEN WITH RECESSED DARK TIMBER FRAMES, CARVED LATTICE FOLDING DOORS & GLASS DOORS (12/16/31.jpg!)
    // Jamb piers at x = -14.8, -12.5, -7.5, -2.5, +2.5, +7.5, +12.5, +14.8 at z = -5.25
    const zDoor = -5.25;
    for (const jx of [-14.75, -12.5, -7.5, -2.5, 2.5, 7.5, 12.5, 14.75]) {
      box(gMain, M.darkWood, jx, hallY + 4.30, zDoor, 0.58, 8.6, 0.46);
    }
    // Across ALL 5 bays (-10, -5, 0, +5, +10): ornate double transom grilles + open lattice folding doors + reflective glass doors!
    for (const bx of [-10.0, -5.0, 0.0, 5.0, 10.0]) {
      // Upper double transom lattice headers above y = hallY + 4.35 (keeps y = 4.5 unobstructed in central bay!)
      box(gMain, M.darkWood, bx, hallY + 6.55, zDoor, 4.45, 4.10, 0.34);
      box(gMain, M.gold, bx, hallY + 4.48, zDoor + 0.18, 4.30, 0.14, 0.08);
      // Multi-pane upper transom daylight glass (16.jpg!)
      box(gMain, M.glassDoor, bx, hallY + 5.40, zDoor + 0.08, 4.10, 1.55, 0.08);
      for (let gx = -2; gx <= 2; gx++) {
        box(gMain, M.darkWood, bx + gx * 0.82, hallY + 5.40, zDoor + 0.14, 0.07, 1.55, 0.08);
      }
      box(gMain, M.darkWood, bx, hallY + 5.40, zDoor + 0.14, 4.10, 0.07, 0.08);

      // Tall swung-open carved wooden lattice folding door leaves neatly flanking every bay jamb (12/31.jpg!)
      for (const sx of [-1, 1]) {
        box(gMain, M.doorWood, bx + sx * 2.02, hallY + 2.18, zDoor - 0.52, 0.12, 4.30, 1.04);
        box(gMain, M.darkWood, bx + sx * 1.96, hallY + 2.18, zDoor + 0.32, 0.10, 4.28, 0.52);
      }
      // Flanking 4 bays show recessed multi-pane reflective inner glass doors (central bay bx=0 kept wide open for Probes 2 & 3!)
      if (bx !== 0) {
        for (const sx of [-1, 1]) {
          box(gMain, M.glassDoor, bx + sx * 1.10, hallY + 2.16, zDoor - 0.08, 1.55, 4.15, 0.08);
          box(gMain, M.darkWood, bx + sx * 1.10, hallY + 2.16, zDoor - 0.02, 1.62, 0.10, 0.10);
          box(gMain, M.darkWood, bx + sx * 1.10, hallY + 3.20, zDoor - 0.02, 1.62, 0.08, 0.10);
          box(gMain, M.darkWood, bx + sx * 1.10, hallY + 1.12, zDoor - 0.02, 1.62, 0.08, 0.10);
          box(gMain, M.darkWood, bx + sx * 1.10, hallY + 2.16, zDoor - 0.02, 0.08, 4.15, 0.10);
        }
      }
    }

    // Main Hall Rear Wall (z = -20.35) + grounded rear balconies + mullioned reflective rear windows
    box(gMain, M.crimson, 0, hallY + 4.38, -20.35, 30.2, 8.75, 0.55);
    box(gMain, M.sanctuaryWall, 0, hallY + 4.38, -19.95, 29.6, 8.70, 0.18);
    box(gMain, M.darkWood, 0, hallY + 0.95, -19.82, 29.2, 1.9, 0.12);
    // Upper-right sanctuary rear clerestory daylight windows (30.jpg upper-right!)
    for (const wx of [6.4, 9.6]) {
      box(gMain, M.darkWood, wx, hallY + 6.45, -19.84, 2.25, 1.40, 0.14);
      box(gMain, M.daylightGlass, wx, hallY + 6.45, -19.76, 1.96, 1.12, 0.08);
      box(gMain, M.darkWood, wx, hallY + 6.45, -19.72, 0.07, 1.12, 0.05);
    }
    for (const ix of [-11.5, -7.2, 7.2, 11.5]) {
      cyl(gMain, M.crimsonMaroon, ix, hallY + 4.32, -19.55, 0.34, 8.6);
    }
    for (const sx of [-1, 1]) {
      box(gMain, M.graniteLight, sx * 9.8, hallY + 1.85, -21.8, 7.6, 0.28, 2.6);
      box(gMain, M.granite, sx * 9.8, hallY + 1.56, -22.88, 7.4, 0.32, 0.34);
      for (const px of [6.25, 9.8, 13.35]) {
        box(gMain, M.crimson, sx * px, 1.34, -22.88, 0.38, 2.68, 0.38);
        box(gMain, M.stoneDrum, sx * px, 0.16, -22.88, 0.48, 0.32, 0.48);
      }
      box(gMain, M.charcoalBeam, sx * 9.8, hallY + 2.55, -23.0, 7.6, 0.10, 0.10);
      for (let k = 0; k < 10; k++) box(gMain, M.charcoalBeam, sx * (6.2 + k * 0.78), hallY + 2.22, -23.0, 0.06, 0.72, 0.06);
      for (const ex of [6.05, 13.55]) {
        box(gMain, M.charcoalBeam, sx * ex, hallY + 2.55, -21.75, 0.10, 0.10, 2.55);
        for (let k = 0; k < 4; k++) box(gMain, M.charcoalBeam, sx * ex, hallY + 2.22, -20.8 - k * 0.72, 0.06, 0.72, 0.06);
      }
      for (const wx of [6.5, 10.0]) {
        box(gMain, M.darkWood, sx * wx, hallY + 4.4, -20.65, 2.3, 3.8, 0.18);
        box(gMain, M.glassDoor, sx * wx, hallY + 4.4, -20.72, 2.0, 3.4, 0.10);
        box(gMain, M.darkWood, sx * wx, hallY + 4.4, -20.76, 0.08, 3.4, 0.06);
        box(gMain, M.darkWood, sx * wx, hallY + 4.4, -20.76, 2.0, 0.08, 0.06);
      }
    }

    // SINGLE CONTINUOUS WIDE SWEEPING ROOF COVERING ALL 6 FRONT COLUMNS (w = 36.2 m! 03/12/14/31.jpg!)
    buildPitchedGableRoof(fm, {
      w: 36.2, d: 20.2, y: 9.45, rise: 8.65,
      roofMat: M.emeraldRoof, tileMat: M.emeraldTile, ridgeMat: M.emeraldRidge,
      gableMat: M.crimsonGable, wallYBot: 7.5, overhangX: 0.85,
      curve: 1.48, ridgeH: 0.88, ribPitch: 0.44,
      addDragons: true, dragonScale: 1.25, addFinials: true, addVergeBeasts: true, eaveDrips: true,
    });
    // Compact low side-wing eaves tucked neatly behind the wide main roof overhang (x = +-20.2)
    for (const sx of [-1, 1]) {
      const fsw = frame(gMain, sx * 20.4, -11.35, 0);
      buildPitchedGableRoof(fsw, {
        w: 6.2, d: 15.6, y: 8.65, rise: 3.95,
        roofMat: M.emeraldRoof, tileMat: M.emeraldTile, ridgeMat: M.emeraldRidge,
        gableMat: M.crimsonGable, wallYBot: 7.2, overhangX: 0.45,
        curve: 1.38, ridgeH: 0.52, ribPitch: 0.44,
        addDragons: false, addFinials: true, addVergeBeasts: false, eaveDrips: true,
      });
    }

    // Distant map placeholder inside open Main Hall sanctuary (full sanctuary interior built in close/details.js!)
    if (far) {
      cyl(gMain, M.brightGold, 0, hallY + 4.92, -14.8, 1.05, 7.6);
    }
  }

  // =========================================================================
  // 7. HISTORIC OLD CHE KUNG TEMPLE (車公古廟, Grade II, natural weathered grey Qing brick)
  // =========================================================================
  {
    const fo = frame(gOld, 0, -30.68, 0);
    const oldW = 11.7;
    fo.box(M.granite, 0, 0.12, -0.86, oldW, 0.24, 10.42);
    fo.box(M.graniteLight, 0, 0.09, 5.20, 3.24, 0.18, 1.70);
    for (const sx of [-1, 1]) {
      fo.box(M.granite, sx * 3.72, 0.62, 5.20, 4.26, 1.24, 1.70);
      fo.box(M.granite, sx * 5.62, 0.62, -0.86, 0.50, 1.24, 10.42);
    }
    fo.box(M.granite, 0, 0.62, -5.85, oldW, 1.24, 0.52);

    for (const sx of [-1, 1]) {
      fo.box(M.greyBrick, sx * 3.72, 2.38, 5.75, 4.25, 2.45, 0.45);
      fo.box(M.oldMural, sx * 3.72, 3.82, 5.99, 3.85, 0.66, 0.08);
      fo.box(M.greyBrick, sx * 1.62, 2.25, 5.10, 0.35, 4.1, 1.45);
      fo.box(M.granite, sx * 1.16, 1.62, 4.55, 0.90, 2.88, 0.36);
    }
    fo.box(M.granite, 0, 3.62, 4.55, 3.24, 1.36, 0.36);
    fo.box(M.doorWood, 0, 1.50, 4.44, 1.42, 2.64, 0.14);
    fo.box(M.crimsonBright, -0.71, 1.50, 4.52, 0.12, 2.64, 0.18);
    fo.box(M.crimsonBright, 0.71, 1.50, 4.52, 0.12, 2.64, 0.18);
    fo.box(M.crimsonBright, 0, 2.86, 4.52, 1.54, 0.12, 0.18);

    for (const sx of [-1, 1]) {
      fo.box(M.greyBrick, sx * 5.62, 2.55, 0, 0.46, 3.85, 12.15);
      fo.box(M.greyBrick, sx * 5.62, 4.65, 0.15, 0.44, 1.45, 2.4);
      fo.ball(M.crimsonGable, sx * 5.62, 5.45, 0.15, 0.24, 0.48, 0.85);
    }
    fo.box(M.greyBrick, 0, 2.55, -5.85, oldW, 3.85, 0.48);

    const foFront = frame(gOld, 0, -26.93, 0);
    buildPitchedGableRoof(foFront, {
      w: 12.1, d: 5.2, y: 4.32, rise: 2.35,
      roofMat: M.oldGreenRoof, tileMat: M.oldGreenTile, ridgeMat: M.emeraldRidge,
      gableMat: M.greyBrick, wallYBot: 4.0, overhangX: 0.35,
      curve: 1.32, ridgeH: 0.42, ribPitch: 0.46,
      addDragons: true, dragonScale: 0.62, addFinials: false, eaveDrips: true, steppedGable: true,
    });
    const foRear = frame(gOld, 0, -34.13, 0);
    buildPitchedGableRoof(foRear, {
      w: 12.1, d: 5.8, y: 4.55, rise: 2.65,
      roofMat: M.oldGreenRoof, tileMat: M.oldGreenTile, ridgeMat: M.emeraldRidge,
      gableMat: M.greyBrick, wallYBot: 4.1, overhangX: 0.35,
      curve: 1.34, ridgeH: 0.46, ribPitch: 0.46,
      addDragons: false, addFinials: true, eaveDrips: true, steppedGable: true,
    });
  }

  // =========================================================================
  // 8. REAR FLANKING ANCILLARY WINGS WITH FRAMED MULLIONED REFLECTIVE GLASS WINDOWS (98°/8°)
  // =========================================================================
  for (const [wx, wz, ww, wd] of [[-18.5, -28.8, 6.9, 11.0], [19.8, -29.1, 6.7, 11.0]]) {
    const fw = frame(gRear, wx, wz, 0);
    fw.box(M.granite, 0, 0.45, 0, ww, 0.90, wd);
    fw.box(M.cream, 0, 2.45, 0, ww - 0.15, 3.25, wd - 0.15);
    fw.box(M.crimsonWall, 0, 4.18, 0, ww + 0.06, 0.36, wd + 0.06);
    // Framed multi-pane reflective hk.glass windows (replacing solid pure-black boxes!)
    for (const iz of [-3.2, 0, 3.2]) {
      for (const sx of [-1, 1]) {
        fw.box(M.darkWood, sx * (ww / 2 - 0.02), 2.55, iz, 0.16, 1.38, 1.72);
        fw.box(M.glassDoor, sx * (ww / 2 + 0.04), 2.55, iz, 0.08, 1.14, 1.46);
        fw.box(M.darkWood, sx * (ww / 2 + 0.07), 2.55, iz, 0.05, 1.14, 0.07);
        fw.box(M.darkWood, sx * (ww / 2 + 0.07), 2.55, iz, 0.05, 0.07, 1.46);
      }
    }
    for (const ix of [-1.4, 1.4]) {
      fw.box(M.darkWood, ix, 2.55, -wd / 2 + 0.02, 1.56, 1.34, 0.16);
      fw.box(M.glassDoor, ix, 2.55, -wd / 2 - 0.04, 1.32, 1.10, 0.08);
      fw.box(M.darkWood, ix, 2.55, -wd / 2 - 0.07, 0.07, 1.10, 0.05);
      fw.box(M.darkWood, ix, 2.55, -wd / 2 - 0.07, 1.32, 0.07, 0.05);
    }
    const fwr = frame(gRear, wx, wz, PI / 2);
    buildPitchedGableRoof(fwr, {
      w: wd + 0.9, d: ww + 1.1, y: 4.35, rise: 1.85,
      roofMat: M.emeraldRoof, tileMat: M.emeraldTile, ridgeMat: M.emeraldRidge,
      gableMat: M.crimsonGable, wallYBot: 4.2, overhangX: 0.45,
      curve: 1.30, ridgeH: 0.30, ribPitch: 0.85, addDragons: false, addFinials: false, eaveDrips: false,
    });
  }

  // =========================================================================
  // 9. AUTHENTIC NATURAL TREES (HK_PROPS) ONLY WHERE DATED PHOTOS SHOW THEM
  //    Courtyard uses tall spreading dark-green HK_PROPS.tree (NO lime-green lollipop spheres!);
  //    NO giant trees blocking NW/SE outer red wall stone carvings (04.jpg, 143°/323°)!
  // =========================================================================
  const P = window.HK_PROPS;
  const banyanSpecs = [
    // Flanking Main Gate forecourt in raised granite tree-pit kerbs (03/29.jpg — no raw roots on bricks!)
    { x: -17.2, z: 36.0, height: 10.6, spread: 12.2, form: "spreading", aerialRoots: 0.30, seed: 11, kerb: true },
    { x: 18.2, z: 36.2, height: 10.4, spread: 12.0, form: "dome", aerialRoots: 0.30, seed: 13, kerb: true },
    { x: -24.5, z: 35.0, height: 9.4, spread: 9.6, form: "dome", aerialRoots: 0.22, seed: 19, kerb: true },
    { x: 25.0, z: 35.0, height: 9.8, spread: 10.6, form: "lopsided", aerialRoots: 0.26, seed: 23, kerb: true },
    // Large lush spreading dark-green courtyard shade trees (32/15/17.jpg — huge tree in wooden slatted planter beside `保境安民` ramp!)
    { x: -24.1, z: 19.6, height: 12.2, spread: 13.6, form: "spreading", aerialRoots: 0.0, seed: 31, woodPlanter: true },
    { x: 20.6, z: 19.8, height: 11.2, spread: 12.0, form: "dome", aerialRoots: 0.06, seed: 35, kerb: true },
    { x: 22.6, z: 3.2, height: 10.8, spread: 11.6, form: "lopsided", aerialRoots: 0.08, seed: 37, kerb: true },
    { x: -22.6, z: 3.2, height: 10.6, spread: 11.4, form: "dome", aerialRoots: 0.08, seed: 41, kerb: true },
    // Yuen Shan wooded hillside cleanly OFF paved walkways on rear soil slope (z < -33, 98° walkway & 3m view 100% clear!)
    { x: 38.8, z: -34.5, height: 11.8, spread: 12.8, form: "tiered", aerialRoots: 0.45, seed: 89 },
    { x: 28.0, z: -38.8, height: 12.0, spread: 13.0, form: "spreading", aerialRoots: 0.48, seed: 101 },
    { x: 11.5, z: -39.5, height: 11.6, spread: 12.6, form: "dome", aerialRoots: 0.45, seed: 103 },
    { x: -11.5, z: -39.5, height: 11.2, spread: 12.2, form: "lopsided", aerialRoots: 0.45, seed: 107 },
    { x: -28.0, z: -37.0, height: 11.0, spread: 11.8, form: "dome", aerialRoots: 0.42, seed: 109 },
  ];
  for (const b of banyanSpecs) {
    const tr = P.tree({ species: "banyan", height: b.height, spread: b.spread, form: b.form, aerialRoots: b.aerialRoots, seed: b.seed }, detail);
    tr.position.set(b.x, b.woodPlanter ? -0.34 : 0.0, b.z);
    gPlanting.add(tr);
    if (b.kerb) box(gPlanting, M.granite, b.x, 0.14, b.z, 2.4, 0.28, 2.4);
    if (b.woodPlanter) {
      // Square wooden slatted tree planter enclosure + protective stainless barrier rail beside `保境安民` ramp (32.jpg bottom-right!)
      const ps = 3.25;
      box(gPlanting, M.garden, b.x, 0.45, b.z, ps - 0.18, 0.86, ps - 0.18);
      for (const s of [-1, 1]) {
        box(gPlanting, M.buffStep, b.x, 0.52, b.z + s * (ps / 2), ps, 0.98, 0.12);
        box(gPlanting, M.buffStep, b.x + s * (ps / 2), 0.52, b.z, 0.12, 0.98, ps);
        box(gPlanting, M.darkWood, b.x, 1.04, b.z + s * (ps / 2), ps + 0.14, 0.08, 0.16);
        box(gPlanting, M.darkWood, b.x + s * (ps / 2), 1.04, b.z, 0.16, 0.08, ps + 0.14);
      }
      if (!far) {
        box(gPlanting, M.graniteLight, b.x, 0.96, b.z - ps / 2 - 0.34, ps + 0.4, 0.045, 0.045);
        box(gPlanting, M.graniteLight, b.x, 0.56, b.z - ps / 2 - 0.34, ps + 0.4, 0.035, 0.035);
        for (const rx of [-1.65, 0, 1.65]) cyl(gPlanting, M.graniteLight, b.x + rx, 0.49, b.z - ps / 2 - 0.34, 0.025, 0.98);
      }
    }
  }
  // Potted ornamental shrubs flanking Old Che Kung Temple recessed porch (old-temple-1.jpg)
  for (const [px, pz, sd] of [[-2.45, -24.05, 51], [2.45, -24.05, 53]]) {
    const pot = P.topiary({ form: "pot", height: 1.35, spread: 0.82, fresh: 0.25, seed: sd }, detail);
    pot.position.set(px, 0.0, pz);
    gPlanting.add(pot);
  }

  if (!far && typeof window.cheKungCloseDetails === "function") {
    window.cheKungCloseDetails({
      T, root, far, M, hk,
      groups: { gGround, gGate, gCloister, gTowers, gCourt, gMain, gOld, gRear, gPlanting, gNight },
      geos: { boxGeo, cylGeo, smallCylGeo, tileGeo, sphereGeo, smallSphereGeo },
      inst, box, cyl, ball, beam, quad, addFace, frame, makeTex, ashlarTex, addStoneDrumBase, rand,
      anchors, v, lerp, clamp, PI, TAU,
    });
  }

  // Finalize all batched InstancedMeshes and merged faceted geometries
  for (const { p, g, m, mats } of instances.values()) {
    if (!mats.length) continue;
    const im = new T.InstancedMesh(g, m, mats.length);
    for (let i = 0; i < mats.length; i++) im.setMatrixAt(i, mats[i]);
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingBox();
    im.castShadow = !far && !m.transparent;
    im.receiveShadow = !far;
    p.add(im);
  }
  for (const { p, m, pos, uv, idx } of facets.values()) {
    if (!idx.length) continue;
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const o = new T.Mesh(g, m);
    o.castShadow = !far && !m.transparent;
    o.receiveShadow = !far;
    p.add(o);
  }

  hk.finish();

  // Calibrated viewer cameras (including rich sanctuary framing showing towering statue + coffered ceiling + balcony + mural!)
  root.userData.detailViews = {
    overview: {
      target: [0, 8.2, 2.0], theta: 0.52, phi: 1.04, span: 78, frameWidth: 112,
      mobile: { target: [0, 8.6, 2.0], theta: 0.46, phi: 1.00, span: 96, frameWidth: 96 },
    },
    entrance: {
      target: [0, 4.4, 34.5], theta: 0.16, phi: 1.46, distance: 19.5, fieldOfView: 48,
      mobile: { target: [0, 4.6, 34.5], theta: 0.12, phi: 1.46, distance: 24.0, fieldOfView: 52 },
    },
    courtyard: {
      target: [-0.4, 4.4, 3.0], theta: 0.44, phi: 1.69, distance: 19.6, fieldOfView: 56,
      mobile: { target: [-0.4, 4.5, 3.0], theta: 0.38, phi: 1.66, distance: 21.6, fieldOfView: 60 },
    },
    main: {
      target: [0, 8.2, -5.5], theta: 0.10, phi: 1.43, distance: 27.5, fieldOfView: 50,
      mobile: { target: [0, 8.5, -5.5], theta: 0.08, phi: 1.43, distance: 32.0, fieldOfView: 54 },
    },
    sanctuary: {
      target: [-1.1, 5.1, -13.8], theta: 0.39, phi: 1.73, distance: 8.0, fieldOfView: 64,
      mobile: { target: [-0.8, 5.1, -13.8], theta: 0.34, phi: 1.72, distance: 8.2, fieldOfView: 68 },
    },
    towers: {
      target: [25.8, 3.85, 12.1], theta: -1.54, phi: 1.50, distance: 13.5, fieldOfView: 58,
      mobile: { target: [25.8, 4.0, 12.1], theta: -1.54, phi: 1.50, distance: 17.0, fieldOfView: 62 },
    },
    old: {
      target: [0, 2.25, -26.8], theta: -0.14, phi: 1.47, distance: 5.4, fieldOfView: 64,
      mobile: { target: [0, 2.35, -26.8], theta: -0.10, phi: 1.46, distance: 5.6, fieldOfView: 68 },
    },
    rear: {
      target: [0, 9.5, -14.0], theta: -2.42, phi: 1.08, span: 64, frameWidth: 96,
      mobile: { target: [0, 10.0, -14.0], theta: -2.36, phi: 1.05, span: 78, frameWidth: 84 },
    },
    night: {
      target: [0, 7.6, 4.0], theta: 0.46, phi: 1.16, distance: 64, fieldOfView: 48,
      lightScale: [0.36, 0.30, 0.42], exposure: 1.18,
      mobile: { target: [0, 8.0, 4.0], theta: 0.40, phi: 1.18, distance: 76, fieldOfView: 52 },
    },
    // Standing-height photo-match reference views (04/09/11/15/32.jpg)
    wall_oblique: { target: [-30.6, 1.95, -13.5], theta: -0.185, phi: 1.584, distance: 15.26, fieldOfView: 52 },
    gate_arch: { target: [0.2, 2.2, 16.0], theta: -0.027, phi: 1.595, distance: 18.41, fieldOfView: 60 },
    drum_cauldron: { target: [-5.0, 3.2, 7.6], theta: 1.884, phi: 1.634, distance: 14.96, fieldOfView: 56 },
    warriors: { target: [15.5, 2.2, 10.2], theta: -0.475, phi: 1.600, distance: 15.30, fieldOfView: 54 },
    side_gate: { target: [-17.5, 3.65, 26.2], theta: -2.890, phi: 1.685, distance: 15.80, fieldOfView: 60 },
  };

  root.userData.setPreviewView = view => {
    gNight.visible = !far && view === "night";
  };
  gNight.visible = false;

  return root;
};
