// Central Government Complex & Legislative Council Complex (政府總部及立法會 · Tamar, Admiralty, 2011)
// Designed by Rocco Design Architects (嚴迅奇建築師事務所), Gammon-Hip Hing Design & Build.
// Coordinates: [114.16566, 22.28120], heading: 15.1 deg (-Z = NNE Victoria Harbour, +Z = SSW Harcourt Rd, +X = ESE LegCo, -X = WNW CEO/West Wing).
// Distant "map" stays lightweight (< 40k tris, < 45 draw calls); mapExterior & viewer load close/ sculpted Blender assets & signage.
window.buildTamarCgc = function(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "tamar_root";
  const hk = window.makeHKFinishes(root, detail);
  const far = detail === "map";
  const PI = Math.PI;

  const cgo = new T.Group(); cgo.name = "tamar_cgo";
  const legco = new T.Group(); legco.name = "tamar_legco";
  const ceo = new T.Group(); ceo.name = "tamar_ceo";
  const ground = new T.Group(); ground.name = "tamar_ground";
  const park = new T.Group(); park.name = "tamar_park";
  const roads = new T.Group(); roads.name = "tamar_roads";
  const nightGroup = new T.Group(); nightGroup.name = "tamar_night_lights";
  nightGroup.visible = false;
  root.add(cgo, legco, ceo, ground, park, roads, nightGroup);

  // =========================================================================
  // PROCEDURAL METRIC TEXTURES (close/viewer only; far uses solid matching tones)
  // =========================================================================
  function makeCurtainTex(baseHex, mullionHex, spandrelHex, cols, rows, warmInterior, seed) {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = baseHex;
      c.fillRect(0, 0, w, h);
      const r = hk.rng(seed);
      const cw = w / cols, rh = h / rows;
      // Subtle interior floor depth / blinds & warm ceiling light strips visible behind glass
      for (let ry = 0; ry < rows; ry++) {
        const y0 = ry * rh;
        // Spandrel slab band at bottom of each floor
        c.fillStyle = spandrelHex;
        c.fillRect(0, y0 + rh * 0.72, w, rh * 0.28);
        // Subtle interior ceiling lighting strip
        for (let cx = 0; cx < cols; cx++) {
          const x0 = cx * cw;
          const lit = r();
          if (warmInterior && lit > 0.38) {
            c.fillStyle = lit > 0.72 ? "rgba(255,232,188,0.22)" : "rgba(215,230,238,0.14)";
            c.fillRect(x0 + 2, y0 + rh * 0.14, cw - 4, rh * 0.14);
          } else if (!warmInterior && lit > 0.55) {
            c.fillStyle = "rgba(195,222,235,0.14)";
            c.fillRect(x0 + 2, y0 + rh * 0.12, cw - 4, rh * 0.48);
          }
        }
      }
      // Crisp vertical mullions / sun-shading fins
      c.fillStyle = mullionHex;
      for (let i = 0; i <= cols; i++) {
        const x = Math.round(i * cw);
        c.fillRect(x - 1, 0, i % 4 === 0 ? 3 : 2, h);
      }
      // Fine horizontal transoms
      c.fillStyle = "rgba(30,42,50,0.42)";
      for (let j = 0; j <= rows; j++) {
        c.fillRect(0, Math.round(j * rh), w, 2);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeCladTex(bg, seam, gridX, gridY) {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
      const r = hk.rng(2011);
      const dx = w / gridX, dy = h / gridY;
      for (let iy = 0; iy < gridY; iy++) {
        for (let ix = 0; ix < gridX; ix++) {
          const v = Math.round((r() - 0.5) * 8);
          c.fillStyle = v > 0 ? `rgba(255,255,255,${v * 0.008})` : `rgba(0,0,0,${-v * 0.008})`;
          c.fillRect(ix * dx, iy * dy, dx, dy);
        }
      }
      c.strokeStyle = seam;
      c.lineWidth = 2;
      for (let ix = 0; ix <= gridX; ix++) {
        c.beginPath(); c.moveTo(ix * dx, 0); c.lineTo(ix * dx, h); c.stroke();
      }
      for (let iy = 0; iy <= gridY; iy++) {
        c.beginPath(); c.moveTo(0, iy * dy); c.lineTo(w, iy * dy); c.stroke();
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeNightWindowTex(cols, rows, warmBias, seed) {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#000000";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(seed);
      const cw = w / cols, rh = h / rows;
      for (let ry = 0; ry < rows; ry++) {
        const floorActive = r() < 0.65;
        if (!floorActive) continue;
        for (let cx = 0; cx < cols; cx++) {
          const v = r();
          if (v > 0.62) {
            c.fillStyle = v > 0.84
              ? (warmBias ? "#ffd488" : "#dceeff")
              : (warmBias ? "#e8a855" : "#a8cde6");
            c.fillRect(cx * cw + 3, ry * rh + rh * 0.16, cw - 6, rh * 0.46);
          }
        }
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeGrassTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#487f39";
      c.fillRect(0, 0, w, h);
      // Crisp mowed turf bands (ref_19)
      for (let i = 0; i < 16; i++) {
        c.fillStyle = i % 2 === 0 ? "rgba(116,174,78,0.18)" : "rgba(32,68,26,0.14)";
        c.fillRect(0, i * 32, w, 32);
      }
      const r = hk.rng(650);
      for (let i = 0; i < 1100; i++) {
        c.fillStyle = r() > 0.5 ? "rgba(132,186,86,0.18)" : "rgba(28,62,22,0.18)";
        c.fillRect(r() * w, r() * h, 4 + r() * 14, 3 + r() * 10);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(10, 18);
    return t;
  }

  function makeTimberTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#c58a66";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(1843);
      // Architectural oak-terracotta acoustic panel seams (ref_08, ref_10)
      for (let x = 0; x < w; x += 32) {
        const d = (r() - 0.5) * 14;
        c.fillStyle = `rgb(${197 + d},${138 + d * 0.8},${102 + d * 0.6})`;
        c.fillRect(x, 0, 32, h);
        c.fillStyle = "rgba(86,52,32,0.34)";
        c.fillRect(x, 0, 2, h);
      }
      c.fillStyle = "rgba(86,52,32,0.32)";
      for (let y = 0; y < h; y += 64) c.fillRect(0, y, w, 2);
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(6, 2);
    return t;
  }

  // =========================================================================
  // SHARED ARCHITECTURAL MATERIALS
  // =========================================================================
  const westTex = makeCurtainTex("#6b8896", "rgba(222,230,235,0.72)", "rgba(68,88,98,0.68)", 16, 8, false, 101);
  if (westTex) westTex.repeat.set(2.5, 4.0);
  const westNightMap = makeNightWindowTex(16, 8, false, 701);
  if (westNightMap) westNightMap.repeat.set(2.5, 4.0);
  const westGlass = new T.MeshStandardMaterial({
    color: far ? 0x6b8896 : 0xffffff,
    map: westTex,
    emissiveMap: westNightMap,
    emissive: new T.Color(0xffffff),
    emissiveIntensity: 0.0,
    roughness: 0.28,
    metalness: 0.28,
  });
  hk.glass("cgo_west", westGlass, 0.17, 122, 4.35);

  // Deep obsidian charcoal-black glass for East Wing & LegCo Office Block (low sky reflection so it stays richly dark like ref_01/02/10/19!)
  const eastTex = makeCurtainTex("#162028", "rgba(52,66,76,0.78)", "rgba(12,18,24,0.88)", 14, 8, true, 202);
  if (eastTex) eastTex.repeat.set(2.2, 3.6);
  const eastNightMap = makeNightWindowTex(14, 8, true, 702);
  if (eastNightMap) eastNightMap.repeat.set(2.2, 3.6);
  const eastGlass = new T.MeshStandardMaterial({
    color: far ? 0x1a242c : 0xffffff,
    map: eastTex,
    emissiveMap: eastNightMap,
    emissive: new T.Color(0xffffff),
    emissiveIntensity: 0.0,
    roughness: 0.22,
    metalness: 0.34,
  });
  hk.glass("cgo_east", eastGlass, 0.12, 96, 4.15);

  const bridgeTex = makeCurtainTex("#72909e", "rgba(226,232,238,0.78)", "rgba(74,94,104,0.65)", 20, 4, true, 303);
  if (bridgeTex) bridgeTex.repeat.set(3.2, 1.4);
  const bridgeNightMap = makeNightWindowTex(20, 4, true, 703);
  if (bridgeNightMap) bridgeNightMap.repeat.set(3.2, 1.4);
  const bridgeGlass = new T.MeshStandardMaterial({
    color: far ? 0x72909e : 0xffffff,
    map: bridgeTex,
    emissiveMap: bridgeNightMap,
    emissive: new T.Color(0xffffff),
    emissiveIntensity: 0.0,
    roughness: 0.26,
    metalness: 0.30,
  });
  hk.glass("cgo_bridge", bridgeGlass, 0.16, 26, 4.2);

  // Clear low-iron glass for LegCo drum & CEO atrium — semi-transparent in close views so warm timber Chamber gleams through!
  const drumGlass = new T.MeshStandardMaterial({
    color: far ? 0x8ea9b4 : 0xa5c3ce,
    roughness: 0.16,
    metalness: 0.20,
    transparent: !far,
    opacity: far ? 1.0 : 0.38,
    depthWrite: far,
    side: T.DoubleSide,
  });
  hk.glass("legco_drum", drumGlass, far ? 0.24 : 0.12, 26, 4.8);

  const lobbyGlass = new T.MeshStandardMaterial({
    color: 0x2c424e,
    roughness: 0.18,
    metalness: 0.28,
  });
  hk.glass("tamar_lobby", lobbyGlass, 0.16, 12, 4.0);

  const cladTex = makeCladTex("#dde2e5", "rgba(95,105,112,0.36)", 8, 8);
  const portalSilver = new T.MeshStandardMaterial({
    color: far ? 0xd8dfe3 : 0xffffff,
    map: cladTex,
    roughness: 0.38,
    metalness: 0.28,
  });
  hk.satin(portalSilver, 0.26);

  const soffitTex = makeCladTex("#d4d8da", "rgba(48,54,60,0.52)", 10, 10);
  if (soffitTex) soffitTex.repeat.set(3, 2);
  const soffitMat = new T.MeshStandardMaterial({
    color: far ? 0xcfd4d7 : 0xffffff,
    map: soffitTex,
    roughness: 0.56,
    metalness: 0.16,
  });

  const aluBright = new T.MeshStandardMaterial({ color: 0xd5dce0, roughness: 0.36, metalness: 0.38 });
  hk.satin(aluBright, 0.30);

  const aluDark = new T.MeshStandardMaterial({ color: 0x2e363c, roughness: 0.44, metalness: 0.42 });
  const whiteTrim = new T.MeshStandardMaterial({ color: 0xe9ecee, roughness: 0.45, metalness: 0.12 });
  const bronzeFin = new T.MeshStandardMaterial({ color: 0x5c4435, roughness: 0.48, metalness: 0.34 });
  const concreteMat = new T.MeshStandardMaterial({ color: 0xc2c5c3, roughness: 0.78, metalness: 0.04 });
  hk.masonry(concreteMat, 2.4, 1.2, 1);

  const graniteLight = new T.MeshStandardMaterial({ color: 0xd2d3ce, roughness: 0.72, metalness: 0.04 });
  hk.masonry(graniteLight, 1.6, 1.6, 1);
  const graniteDark = new T.MeshStandardMaterial({ color: 0x565c60, roughness: 0.76, metalness: 0.06 });
  const asphaltMat = new T.MeshStandardMaterial({ color: 0x3b4044, roughness: 0.88, metalness: 0.02 });
  const roofDeckMat = new T.MeshStandardMaterial({ color: 0x9aa2a6, roughness: 0.78, metalness: 0.1 });
  const solarMat = new T.MeshStandardMaterial({ color: 0x1d2b3a, roughness: 0.32, metalness: 0.45 });

  const grassMat = new T.MeshStandardMaterial({
    color: far ? 0x5c9644 : 0xffffff,
    map: makeGrassTex(),
    roughness: 0.90,
    metalness: 0.0,
  });
  const hedgeMat = new T.MeshStandardMaterial({ color: 0x528030, roughness: 0.90, metalness: 0.0 });
  const treeFoliage1 = new T.MeshStandardMaterial({ color: 0x3b6c2e, roughness: 0.94, flatShading: true });
  const treeFoliage2 = new T.MeshStandardMaterial({ color: 0x51833a, roughness: 0.94, flatShading: true });
  const treeFoliage3 = new T.MeshStandardMaterial({ color: 0x679a44, roughness: 0.94, flatShading: true });
  const trunkMat = new T.MeshStandardMaterial({ color: 0x5a4636, roughness: 0.9 });
  const pondWater = new T.MeshStandardMaterial({ color: 0x264852, roughness: 0.14, metalness: 0.22 });
  const timberChamberMat = new T.MeshStandardMaterial({
    color: far ? 0xc58a66 : 0xffffff,
    map: makeTimberTex(),
    roughness: 0.62,
    metalness: 0.05,
  });
  const woodDeckMat = new T.MeshStandardMaterial({ color: 0x9a7554, roughness: 0.75 });
  const goldMat = new T.MeshStandardMaterial({ color: 0xdcb14a, roughness: 0.32, metalness: 0.72 });
  const redFlagMat = new T.MeshStandardMaterial({ color: 0xcc1f28, roughness: 0.62, metalness: 0.05 });

  // =========================================================================
  // COMPACT GEOMETRY HELPERS (instanced/merged-friendly)
  // =========================================================================
  const unitBox = new T.BoxGeometry(1, 1, 1);
  function addBox(parent, mat, x, y, z, w, h, d, ry = 0) {
    const m = new T.Mesh(unitBox, mat);
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    if (ry) m.rotation.y = ry;
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function addPolyPrism(parent, mat, pts, y0, height) {
    const shape = new T.Shape();
    // Shape uses (x, -z) so rotating X by -PI/2 maps (x, y_shape, z_ext) -> (x, z_ext, -y_shape) = (x, y, z)
    pts.forEach(([px, pz], idx) => {
      if (idx === 0) shape.moveTo(px, -pz);
      else shape.lineTo(px, -pz);
    });
    shape.closePath();
    const g = new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
    g.rotateX(-PI / 2);
    const m = new T.Mesh(g, mat);
    m.position.y = y0;
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function addCyl(parent, mat, x, y, z, rTop, rBot, h, segs = 24) {
    const g = new T.CylinderGeometry(rTop, rBot, h, segs);
    const m = new T.Mesh(g, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // Park ground elevation function y(x, z): continuous sloped "Green Carpet" from CGO portal to Harbour seawall
  // Lung Wo Road corridor (z = -98..-124) is spanned cleanly by the central landscaped green bridge (x = -46..+26).
  function parkElevation(x, z) {
    // Inside CGO portal corridor (z = +36..+105): gently rises to +2.4m crest then steps down south
    if (z > 36) {
      if (z < 76) return 0.25 + 2.15 * Math.sin(((z - 36) / 40) * (PI / 2));
      if (z < 96) return 2.40;
      if (z < 108) return 2.40 * (1 - (z - 96) / 12);
      return 0.05;
    }
    // Lung Wo Road central landscaped green bridge bump (z = -152..-72, cresting y=3.6m at z=-111)
    if (z > -152 && z < -72 && x > -52 && x < 34) {
      const tz = Math.cos(((z + 111) / 40) * (PI / 2));
      const bump = Math.max(0, tz) ** 1.4;
      // Smooth taper at side edges (x = -52..-42 and x = +24..+34)
      let sx = 1.0;
      if (x < -42) sx = Math.max(0, (x + 52) / 10);
      else if (x > 24) sx = Math.max(0, (34 - x) / 10);
      return 0.25 + 3.45 * bump * sx;
    }
    return 0.25;
  }

  // =========================================================================
  // 1. CENTRAL GOVERNMENT OFFICES (政府總部 · "DOOR ALWAYS OPEN" 門常開)
  // Verified from OSM way/142227308, 142227309, 101959166, 995099219 & ref_01..ref_07, ref_19, ref_20
  // =========================================================================
  const H_TOTAL = 122.0;    // 27-storey West Wing & High Block top (ref_02, ref_03, Building.hk 120-125m)
  const H_SOFFIT = 95.5;    // Underside of giant "Door Always Open" bridge & top of dark East Wing (23 storeys)
  const H_LINTEL = 100.3;   // Top of signature pale silver horizontal portal band (4.8m tall)
  const H_CONF = 25.1;      // West Wing Low Block / Conference Hall (4 storeys, Building.hk 25.1m)

  // 1A. West Wing Main Tower (x = -66.0..-31.1, z = 37.7..106.0)
  // Main rectangular shaft (x = -66.0..-37.8, z = 37.7..98.7) — pale cool silver-teal glazed curtain wall
  addBox(cgo, westGlass, -51.9, H_TOTAL / 2, 68.2, 28.2, H_TOTAL, 61.0);
  // South extension step of West Wing (x = -47.2..-31.1, z = 98.7..106.0)
  addBox(cgo, westGlass, -39.15, H_TOTAL / 2, 102.35, 16.1, H_TOTAL, 7.3);
  // Dark recessed vertical reveal slot separating the pale silver inverted-L portal frame from West Wing glass (ref_01, ref_19)
  addBox(cgo, aluDark, -37.15, H_SOFFIT / 2, 68.2, 1.35, H_SOFFIT, 60.4);
  // SIGNATURE PALE SILVER INVERTED-L PORTAL VERTICAL JAMB (x = -36.5..-31.1, y = 0..100.3m)
  addBox(cgo, portalSilver, -33.8, H_LINTEL / 2, 68.2, 5.4, H_LINTEL, 61.4);
  // Inner portal glazed reveal strips & recessed base entrance on West Wing inner east face
  addBox(cgo, lobbyGlass, -31.05, 4.2, 68.2, 0.25, 8.4, 52.0);
  // West Wing upper continuation above portal lintel (y = 100.3..122.0m, x = -37.8..-31.1)
  addBox(cgo, bridgeGlass, -34.45, (H_LINTEL + H_TOTAL) / 2, 68.2, 6.7, H_TOTAL - H_LINTEL, 61.0);
  // West Wing rooftop parapet & mechanical louver enclosure
  addBox(cgo, aluBright, -48.6, H_TOTAL + 0.9, 68.2, 35.0, 1.8, 61.2);
  addBox(cgo, roofDeckMat, -48.6, H_TOTAL + 0.1, 68.2, 33.4, 0.4, 59.6);
  addBox(cgo, aluDark, -52.0, H_TOTAL + 1.4, 68.2, 22.0, 2.2, 42.0);

  // 1B. West Wing Conference Hall / Low Block (way/142227308, x = -81.2..-66.0, z = 37.9..83.3, H = 25.1m)
  addBox(cgo, westGlass, -73.6, H_CONF / 2, 60.6, 15.2, H_CONF, 45.4);
  addBox(cgo, whiteTrim, -73.6, H_CONF + 0.45, 60.6, 15.6, 0.9, 45.8);
  // Landscaped rooftop green terrace atop Conference Hall (aerial_tamar.png)
  addBox(cgo, grassMat, -73.6, H_CONF + 0.95, 60.6, 13.6, 0.25, 43.2);
  // Simple vertical fin rhythm on far model for Conference Hall
  if (far) {
    for (let zf = 40; zf <= 81; zf += 4.5) {
      addBox(cgo, aluBright, -81.35, H_CONF / 2, zf, 0.35, H_CONF, 0.28);
    }
  }

  // 1C. East Wing Tower (way/101959166 — exact 22.1m x 73.0m rotated -14.1 deg, H = 95.5m)
  // Deep obsidian charcoal-black glass curtain wall tucked cleanly under the pale silver High Block Bridge!
  const EW_X = 32.25, EW_Z = 78.25, EW_RY = -14.1 * PI / 180;
  const ewGroup = new T.Group();
  ewGroup.name = "cgo_east_wing";
  ewGroup.position.set(EW_X, 0, EW_Z);
  ewGroup.rotation.y = EW_RY;
  cgo.add(ewGroup);
  // Main 23-storey dark glass shaft (y = 8.8..95.5m)
  addBox(ewGroup, eastGlass, 0, (8.8 + H_SOFFIT) / 2, 0, 22.1, H_SOFFIT - 8.8, 73.0);
  // Ground-to-2F recessed lobby & East Wing Forecourt entrance colonnade (y = 0..8.8m, ref_05)
  addBox(ewGroup, lobbyGlass, -1.2, 4.4, 0, 18.8, 8.8, 71.0);
  // Crisp structural pale granite entrance piers along East Wing Forecourt face (+X = +10.8 local, ref_05)
  for (let zi = -30; zi <= 30; zi += 10) {
    addBox(ewGroup, concreteMat, 10.6, 4.4, zi, 1.3, 8.8, 1.3);
  }
  // Upper lobby spandrel fascia band (y = 5.4..8.8m) and projecting white cantilevered entrance canopy (ref_05)
  addBox(ewGroup, aluDark, 10.2, 7.1, 0, 1.8, 3.3, 72.6);
  addBox(ewGroup, whiteTrim, 12.2, 5.45, 0, 5.4, 0.52, 66.0);
  // Slender white cylindrical canopy support columns along east drop-off (spaced clear of centered emblems at lz=-8.83, ref_05)
  for (const zi of [-26, -15.5, -2.0, 11.5, 25]) {
    addCyl(ewGroup, whiteTrim, 14.4, 2.7, zi, 0.16, 0.16, 5.4, 12);
  }
  // Roof parapet of East Wing southern cantilevered tail (extending south past High Block Bridge!)
  addBox(ewGroup, aluDark, 0, H_SOFFIT + 0.55, 18.0, 22.3, 1.1, 36.5);
  addBox(ewGroup, roofDeckMat, 0, H_SOFFIT + 0.15, 18.0, 20.6, 0.4, 34.5);

  // 1D. High Block Portal Bridge ("門常開" Upper Span, y = 95.5..122.0m)
  // Two parallel spanning sky-bridge bars + splayed East Connector framing a TRUE OPEN SKY-COURT (ref_04, ref_07, ref_21)!
  // Horizontal pale-silver signature inverted-L lintel bands (y = 95.5..100.3m) on North & South facades
  // North Bridge Bar (x = -36.5..+51.5, z = 37.7..55.0)
  addBox(cgo, portalSilver, 7.5, (H_SOFFIT + H_LINTEL) / 2, 46.35, 88.0, H_LINTEL - H_SOFFIT, 17.5);
  addBox(cgo, soffitMat, 7.5, H_SOFFIT + 0.25, 46.35, 87.6, 0.5, 17.3);
  // North Bridge upper 5.5 glazed storeys (y = 100.3..122.0m) with sky-garden cutout (x = -23..-9, y = 113.5..122.0m, ref_01, ref_19!)
  addBox(cgo, bridgeGlass, 7.5, (H_LINTEL + 113.5) / 2, 46.35, 87.6, 113.5 - H_LINTEL, 17.0);
  // Upper crown left & right of open sky-garden pergola cutout (y = 113.5..122.0m)
  addBox(cgo, bridgeGlass, -29.75, 117.75, 46.35, 13.5, 8.5, 17.0);
  addBox(cgo, bridgeGlass, 21.25, 117.75, 46.35, 60.5, 8.5, 17.0);
  // Open skeletal silver louver pergola framing the sky-garden cutout (x = -23..-9, y = 113.5..122.0m, ref_01, ref_19)
  addBox(cgo, aluBright, -16.0, 121.65, 38.0, 14.4, 0.7, 0.7);
  addBox(cgo, aluBright, -16.0, 121.65, 54.6, 14.4, 0.7, 0.7);
  for (let xp = -22; xp <= -10; xp += 2.0) {
    addBox(cgo, aluBright, xp, 117.75, 38.0, 0.22, 8.5, 0.45);
    addBox(cgo, aluBright, xp, 121.65, 46.35, 0.22, 0.45, 16.8);
  }
  // South Bridge Bar (x = -36.5..+41.8, z = 79.5..98.7)
  addBox(cgo, portalSilver, 2.65, (H_SOFFIT + H_LINTEL) / 2, 89.1, 78.3, H_LINTEL - H_SOFFIT, 19.4);
  addBox(cgo, soffitMat, 2.65, H_SOFFIT + 0.25, 89.1, 77.9, 0.5, 19.2);
  addBox(cgo, bridgeGlass, 2.65, (H_LINTEL + H_TOTAL) / 2, 89.1, 77.9, H_TOTAL - H_LINTEL, 18.8);
  // Splayed East Bridge Connector sitting directly atop the East Wing (closing the east side of the sky-court!)
  const eastBridgePoly = [[26.5, 54.6], [51.5, 54.6], [42.0, 79.8], [18.5, 79.8]];
  addPolyPrism(cgo, portalSilver, eastBridgePoly, H_SOFFIT, H_LINTEL - H_SOFFIT);
  addPolyPrism(cgo, bridgeGlass, eastBridgePoly, H_LINTEL, H_TOTAL - H_LINTEL);
  // Roof parapets & linear louver roof grid over North & South Bridge Bars (aerial_tamar.png)
  addBox(cgo, aluBright, 7.5, H_TOTAL + 0.7, 37.9, 88.2, 1.4, 0.65);
  addBox(cgo, aluBright, 7.5, H_TOTAL + 0.7, 54.8, 88.2, 1.4, 0.65);
  addBox(cgo, aluBright, 2.65, H_TOTAL + 0.7, 79.7, 78.5, 1.4, 0.65);
  addBox(cgo, aluBright, 2.65, H_TOTAL + 0.7, 98.5, 78.5, 1.4, 0.65);
  addBox(cgo, roofDeckMat, 7.5, H_TOTAL + 0.1, 46.35, 86.5, 0.4, 16.0);
  addBox(cgo, roofDeckMat, 2.65, H_TOTAL + 0.1, 89.1, 76.5, 0.4, 17.8);

  // 1E. CGO South-East 2-Storey Landscaped Podium Veranda & Harcourt Rd Skybridge Landing (way/995099219 SE lobe)
  // Sits south of East Wing Forecourt (x = 41..90, z = 92..131), framing Civic Square cleanly!
  const sePodiumPoly = [
    [40.5, 92.0], [91.5, 90.5], [91.5, 108.5], [87.5, 117.5],
    [80.5, 125.0], [71.0, 130.5], [56.0, 133.5], [42.0, 133.0],
    [35.0, 118.0]
  ];
  addPolyPrism(cgo, concreteMat, sePodiumPoly, 0, 8.2);
  addPolyPrism(cgo, whiteTrim, sePodiumPoly, 8.2, 0.65);
  // Lush landscaped rooftop garden deck atop SE Podium (aerial_tamar.png)
  const seGardenPoly = [
    [44.0, 95.0], [87.5, 94.0], [87.5, 107.5], [83.5, 115.5],
    [77.5, 121.8], [69.0, 126.8], [56.0, 129.5], [45.0, 129.0], [39.0, 116.5]
  ];
  addPolyPrism(cgo, grassMat, seGardenPoly, 8.82, 0.22);

  // =========================================================================
  // 2. LEGISLATIVE COUNCIL COMPLEX (立法會綜合大樓 · way/925188472, 107353970, 101959375)
  // Circular glazed drum Chamber (R=23.8m, H=33.3m) + South Council Wing + Dark Office Block (H=57.5m)
  // =========================================================================
  const LEGCO_RY = -13.6 * PI / 180;
  const DRUM_X = 51.6, DRUM_Z = -52.2;
  const DRUM_R = 23.7;
  const legcoRoot = new T.Group();
  legcoRoot.name = "legco_frame";
  legcoRoot.position.set(DRUM_X, 0, DRUM_Z);
  legcoRoot.rotation.y = LEGCO_RY;
  legco.add(legcoRoot);

  // 2A. Circular Chamber Drum — Ground Colonnade ("鼓底", y = 0..5.5m; 33.3 mPD - 5.5 mPD = ~27.8m net above ground, ref_03, ref_10)
  addCyl(legcoRoot, lobbyGlass, 0, 2.75, 0, 16.6, 16.6, 5.5, 36);
  // Recessed white soffit ring & cantilever floor slab of drum (y = 5.2..5.78m)
  addCyl(legcoRoot, concreteMat, 0, 5.48, 0, DRUM_R + 0.3, DRUM_R + 0.3, 0.58, 48);
  // 12 sturdy cylindrical architectural concrete colonnade columns (R=21.3m, ref_10)
  for (let i = 0; i < 12; i++) {
    const ang = -PI * 0.08 + (i / 11) * PI * 1.38; // Exposed north/west/east arc
    const cx = Math.cos(ang) * 21.3, cz = -Math.sin(ang) * 21.3;
    addCyl(legcoRoot, concreteMat, cx, 2.65, cz, 0.86, 0.88, 5.3, 14);
  }

  // 2B. Glazed Cylindrical Outer Chamber Envelope (y = 5.7..21.0m, R = 23.7m, sleek broad proportion matching ref_03 & ref_10)
  const drumCylGeo = new T.CylinderGeometry(DRUM_R, DRUM_R, 15.3, 48, 1, true);
  const drumCylMesh = new T.Mesh(drumCylGeo, drumGlass);
  drumCylMesh.position.y = 13.35;
  drumCylMesh.castShadow = false;
  drumCylMesh.receiveShadow = true;
  legcoRoot.add(drumCylMesh);

  // Crisp horizontal circular steel ring transoms wrapping the glass cylinder (ref_08, ref_10)
  for (const yt of [5.85, 9.65, 13.45, 17.25, 20.95]) {
    const ringGeo = new T.TorusGeometry(DRUM_R + 0.16, 0.14, 6, 48);
    ringGeo.rotateX(PI / 2);
    const rm = new T.Mesh(ringGeo, aluBright);
    rm.position.y = yt;
    legcoRoot.add(rm);
  }

  // Exterior slender vertical brushed-aluminium fins around the glazed drum (far: 24, close: 54 in details.js!)
  if (far) {
    const finGeo = new T.BoxGeometry(0.18, 15.4, 0.56);
    const finInst = new T.InstancedMesh(finGeo, aluBright, 24);
    const dm = new T.Object3D();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * PI * 2;
      dm.position.set(Math.cos(a) * (DRUM_R + 0.24), 13.35, -Math.sin(a) * (DRUM_R + 0.24));
      dm.rotation.set(0, a + PI / 2, 0);
      dm.updateMatrix();
      finInst.setMatrixAt(i, dm.matrix);
    }
    finInst.instanceMatrix.needsUpdate = true;
    legcoRoot.add(finInst);
    // Simplified distant inner timber cone & floating saucer canopy (close/viewer use Blender meshes!)
    addCyl(legcoRoot, timberChamberMat, 0, 13.1, 0, 18.3, 16.8, 14.4, 24);
    addCyl(legcoRoot, aluBright, 0, 23.2, 0, 25.8, 25.2, 1.3, 28);
    addCyl(legcoRoot, aluBright, 0, 25.0, 0, 20.4, 21.2, 2.2, 24);
  }
  // Translucent central skylight oculus dome inside canopy collar (r = 9.0m, y = 25.85m -> apex ~27.8m!)
  addCyl(legcoRoot, lobbyGlass, 0, 25.85, 0, 9.0, 9.2, 0.52, 24);

  // 2C. South Council Block Linear Wing (merging seamlessly south of drum, H = 18.6m matching ref_03 & ref_19)
  addBox(legcoRoot, westGlass, -4.5, 9.3, 43.0, 36.2, 18.6, 84.0);
  // Signature crisp white curving parapet rim wrapping west & south edge of Council Wing (ref_06, ref_19)
  addBox(legcoRoot, whiteTrim, -22.7, 19.0, 43.0, 0.75, 1.25, 84.5);
  addBox(legcoRoot, whiteTrim, -4.5, 19.0, 85.1, 36.8, 1.25, 0.75);
  addBox(legcoRoot, whiteTrim, 13.7, 19.0, 43.0, 0.75, 1.25, 84.5);
  // Lush landscaped rooftop garden deck atop South Council Wing (aerial_tamar.png & ref_19!)
  addBox(legcoRoot, roofDeckMat, -4.5, 18.65, 43.0, 35.2, 0.25, 82.6);
  addBox(legcoRoot, grassMat, -5.0, 18.88, 46.0, 29.0, 0.28, 66.0);
  addBox(legcoRoot, hedgeMat, -18.5, 19.25, 46.0, 2.6, 0.75, 64.0);

  // 2D. LegCo Office Block (way/101959375 — charcoal-black 10-storey slab, H = 52.3m above Tamar ground = 57.5 mPD, Building.hk & ref_03/10!)
  addBox(legcoRoot, eastGlass, 23.6, (7.6 + 52.3) / 2, 48.0, 17.2, 44.7, 94.0);
  // Ground-to-2F colonnade & recessed north entrance lobby (y = 0..7.6m)
  addBox(legcoRoot, eastGlass, 23.6, 3.8, 56.0, 17.2, 7.6, 78.0);
  addBox(legcoRoot, lobbyGlass, 24.4, 3.8, 9.0, 14.0, 7.6, 16.0);
  addBox(legcoRoot, aluDark, 15.8, 3.8, 2.5, 1.5, 7.6, 1.5);
  // Signature crisp PALE SILVER-WHITE EAST CORE WALL WRAP facing Legislative Council Road (verified from ref_20!)
  addBox(legcoRoot, whiteTrim, 32.35, 25.0, 68.0, 0.85, 50.0, 42.0);
  addBox(legcoRoot, aluDark, 23.6, 52.85, 48.0, 17.4, 1.1, 94.2);
  addBox(legcoRoot, roofDeckMat, 23.6, 52.4, 48.0, 16.0, 0.4, 92.0);
  // South-east wider stepped annex (way/101959375 southern bay, z = 68..96, x = 32..46, H = 19.5m)
  addBox(legcoRoot, eastGlass, 37.5, 9.75, 80.0, 11.5, 19.5, 28.0);
  addBox(legcoRoot, whiteTrim, 43.3, 9.75, 80.0, 0.65, 19.9, 28.2);

  // =========================================================================
  // 3. CHIEF EXECUTIVE'S OFFICE (行政長官辦公室 · way/101959219, ref_15, ref_16, ref_19, ref_20)
  // Exact OSM footprint: 32.0m x 73.3m centered at (-64.6, -23.5), height 26.5m (4 civic storeys)
  // =========================================================================
  const CEO_X = -64.6, CEO_Z = -23.5, CEO_W = 32.0, CEO_D = 73.3, CEO_H = 26.5;
  // Main rectilinear core volume (recessed 3.8m at north portal & mid-courtyard slot)
  addBox(ceo, westGlass, CEO_X, CEO_H / 2, CEO_Z + 2.0, CEO_W - 1.2, CEO_H - 0.8, CEO_D - 4.4);
  // Iconic NORTH HARBOUR-FACING OVERHANGING PALE-SILVER RECTANGULAR PORTAL BOX (ref_15, ref_20!)
  // Top roof flange, West wall flange, East wall flange projecting 4.0m north of the recessed ceremonial atrium glass
  addBox(ceo, portalSilver, CEO_X, CEO_H - 1.35, CEO_Z - CEO_D / 2 + 12.0, CEO_W + 0.4, 2.7, 24.0);
  addBox(ceo, portalSilver, CEO_X - CEO_W / 2 + 1.3, CEO_H / 2, CEO_Z - CEO_D / 2 + 11.5, 2.6, CEO_H, 23.0);
  addBox(ceo, portalSilver, CEO_X + CEO_W / 2 - 1.3, CEO_H / 2, CEO_Z - CEO_D / 2 + 11.5, 2.6, CEO_H, 23.0);
  // Recessed deep dark-framed ceremonial clear-glass atrium facing Victoria Harbour (ref_15!)
  addBox(ceo, aluDark, CEO_X, CEO_H / 2 - 0.6, CEO_Z - CEO_D / 2 + 3.8, CEO_W - 4.6, CEO_H - 3.6, 1.2);
  addBox(ceo, drumGlass, CEO_X, CEO_H / 2 - 0.5, CEO_Z - CEO_D / 2 + 3.25, CEO_W - 6.4, CEO_H - 5.2, 0.35);
  // Crisp structural glass-fin mullions & interior recessed civic floor slabs visible behind CEO atrium glass (ref_15!)
  for (let xm = CEO_X - 11.2; xm <= CEO_X + 11.2; xm += 2.8) {
    addBox(ceo, aluBright, xm, CEO_H / 2 - 0.5, CEO_Z - CEO_D / 2 + 3.08, 0.14, CEO_H - 5.4, 0.42);
  }
  for (const ym of [9.8, 15.2, 20.6]) {
    addBox(ceo, concreteMat, CEO_X, ym, CEO_Z - CEO_D / 2 + 4.8, CEO_W - 6.8, 0.52, 2.4);
    addBox(ceo, aluBright, CEO_X, ym, CEO_Z - CEO_D / 2 + 3.08, CEO_W - 6.4, 0.14, 0.32);
  }
  // Warm timber interior ceremonial atrium wall & acoustic ceiling baffles visible behind glass (ref_15!)
  addBox(ceo, timberChamberMat, CEO_X, CEO_H / 2 - 0.5, CEO_Z - CEO_D / 2 + 6.4, CEO_W - 8.0, CEO_H - 6.0, 0.6);
  // Wide cantilevered flat white entrance canopy anchored seamlessly back into the recessed atrium curtain wall (z = -66.8..-56.3, ref_15!)
  addBox(ceo, whiteTrim, CEO_X + 1.8, 5.85, CEO_Z - CEO_D / 2 - 1.4, 22.2, 0.68, 10.6);
  // Grounded structural portico support wall (west side) & twin satin-silver cylindrical portico columns (east/center) per ref_15!
  addBox(ceo, portalSilver, CEO_X - 8.4, 2.9, CEO_Z - CEO_D / 2 + 1.4, 2.2, 5.8, 5.0);
  addBox(ceo, aluDark, CEO_X + 1.8, 2.8, CEO_Z - CEO_D / 2 + 2.9, 17.8, 5.6, 2.6);
  addCyl(ceo, aluBright, CEO_X + 10.6, 2.9, CEO_Z - CEO_D / 2 - 4.4, 0.28, 0.28, 5.8, 12);
  addCyl(ceo, aluBright, CEO_X + 3.2, 2.9, CEO_Z - CEO_D / 2 - 4.4, 0.28, 0.28, 5.8, 12);
  // Granite vehicular arrival plaza & planted flowerbed apron north of CEO Office (ref_15!)
  addBox(ground, graniteLight, CEO_X, 0.24, CEO_Z - CEO_D / 2 - 7.5, CEO_W + 6.0, 0.24, 15.5);
  // Pale silver architectural top & bottom framing bands on West (Tim Wa Ave) & South facades (ref_15!)
  addBox(ceo, portalSilver, CEO_X - CEO_W / 2 + 0.5, 2.6, CEO_Z + 12.0, 1.2, 5.2, 48.0);
  addBox(ceo, portalSilver, CEO_X, CEO_H - 0.9, CEO_Z + 12.0, CEO_W + 0.2, 1.8, 48.8);
  addBox(ceo, portalSilver, CEO_X, CEO_H / 2, CEO_Z + CEO_D / 2 - 1.0, CEO_W, CEO_H, 2.0);
  // Signature WEST TIM WA AVE WARM BRONZE-BROWN VERTICAL FINS (far simplified, close detailed in details.js, ref_15!)
  if (far) {
    for (let zf = -36; zf <= 10; zf += 3.2) {
      addBox(ceo, bronzeFin, CEO_X - CEO_W / 2 - 0.22, 14.8, zf, 0.45, 19.6, 0.22);
      addBox(ceo, aluBright, CEO_X + CEO_W / 2 + 0.22, 13.4, zf, 0.45, 24.4, 0.22);
    }
  }
  // Rooftop skylight louvers on north bay & dark photovoltaic solar panel arrays on south bay (aerial_tamar.png)
  addBox(ceo, roofDeckMat, CEO_X, CEO_H + 0.08, CEO_Z, CEO_W - 2.2, 0.25, CEO_D - 2.2);
  addBox(ceo, whiteTrim, CEO_X, CEO_H + 0.45, CEO_Z - 24.0, 26.0, 0.55, 18.0);
  for (let row = 0; row < 5; row++) {
    addBox(ceo, solarMat, CEO_X - 1.0, CEO_H + 0.55, -24 + row * 7.5, 22.0, 0.25, 4.8);
  }

  // =========================================================================
  // 4. TAMAR PARK ("GREEN CARPET" 添馬公園), EAST WING FORECOURT, PONDS & WATERFRONT
  // Ground & park meshes stay cleanly inside Tamar lot (x = -92..+96, z = -236..+136)
  // Zero overlap with lippo (329m SW), cityhall (445m W), wheel (585m NW), PLA Bldg (west of Tim Wa), CITIC (east of Tim Mei)!
  // =========================================================================
  // 4A. Site Granite Ground Base Apron (exact Tamar lot perimeter)
  const siteBasePoly = [
    [-86, -234], [88, -220], [94, -124], [94, 48], [94, 110],
    [82, 126], [66, 135], [40, 136], [-32, 114], [-84, 86], [-88, -104]
  ];
  addPolyPrism(ground, graniteLight, siteBasePoly, -0.18, 0.28);

  // 4B. Continuous Sculpted Sloped Emerald-Green "Green Carpet" Terrain Mesh (Park + Portal + Lung Wo Bridge + Waterfront)
  function buildGreenCarpet() {
    // 3 sculpted lawn strips stitched smoothly to parkElevation(x, z):
    // (1) South Portal & Central Lawn (x = -46..+16, z = -98..+106)
    // (2) Lung Wo Road Landscaped Green Bridge (x = -46..+28, z = -150..-74)
    // (3) North Waterfront Lawn (x = -80..+78, z = -224..-130)
    const strips = [
      { x0: -29, x1: 16, z0: 36, z1: 102, nx: 8, nz: 14 },
      { x0: -26, x1: 14, z0: -78, z1: 38, nx: 8, nz: 20 },
      { x0: -44, x1: 24, z0: -146, z1: -76, nx: 12, nz: 18 },
      { x0: -78, x1: 76, z0: -222, z1: -134, nx: 16, nz: 14 },
    ];
    for (const s of strips) {
      const g = new T.PlaneGeometry(s.x1 - s.x0, s.z1 - s.z0, far ? Math.ceil(s.nx / 2) : s.nx, far ? Math.ceil(s.nz / 2) : s.nz);
      g.rotateX(-PI / 2);
      const pos = g.attributes.position;
      const cx = (s.x0 + s.x1) / 2, cz = (s.z0 + s.z1) / 2;
      for (let i = 0; i < pos.count; i++) {
        const wx = pos.getX(i) + cx;
        const wz = pos.getZ(i) + cz;
        pos.setY(i, parkElevation(wx, wz));
      }
      g.computeVertexNormals();
      const m = new T.Mesh(g, grassMat);
      m.position.set(cx, 0, cz);
      m.receiveShadow = true;
      park.add(m);
    }
    // Additional west lawn flanking Reflection Ponds (stops cleanly south of CEO arrival court!)
    addBox(park, grassMat, -43, 0.26, -68, 22, 0.3, 18);
  }
  buildGreenCarpet();

  // Wide pale granite portal steps descending from CGO Portal Green Carpet (z = +96..+110) down to Harcourt Rd sidewalk
  for (let i = 0; i < 8; i++) {
    const yy = 2.25 - i * 0.28;
    addBox(ground, graniteLight, -7, yy / 2, 97 + i * 1.45, 42, yy, 1.5);
  }

  // 4C. East Wing Forecourt / Civic Square (concentric light & dark granite rings centered at (61.5, 76.5), ref_05, aerial_tamar.png!)
  const FC_X = 61.5, FC_Z = 76.5;
  addCyl(ground, graniteLight, FC_X, 0.14, FC_Z, 18.2, 18.2, 0.14, 40);
  addCyl(ground, graniteDark, FC_X, 0.155, FC_Z, 17.5, 17.5, 0.14, 40);
  addCyl(ground, graniteLight, FC_X, 0.17, FC_Z, 16.5, 16.5, 0.14, 40);
  addCyl(ground, graniteDark, FC_X, 0.185, FC_Z, 11.8, 11.8, 0.14, 36);
  addCyl(ground, graniteLight, FC_X, 0.20, FC_Z, 10.9, 10.9, 0.14, 36);
  addCyl(ground, graniteDark, FC_X, 0.215, FC_Z, 6.4, 6.4, 0.14, 32);
  addCyl(ground, graniteLight, FC_X, 0.23, FC_Z, 5.6, 5.6, 0.14, 32);
  // Raised white circular flagpole dais at Civic Square center (ref_05!)
  addCyl(ground, whiteTrim, FC_X, 0.36, FC_Z, 3.85, 4.05, 0.42, 32);

  // 4D. Tamar Park Reflection Ponds & Curved Floating Amphitheater (exact OSM way/457627023, 918333910, 665105226!)
  const pondEastPoly = [
    [-34.6, 13.5], [-27.3, 13.6], [-24.6, -15.2], [-24.6, -29.8], [-25.7, -37.9],
    [-28.4, -45.7], [-31.3, -49.2], [-34.4, -46.8], [-38.3, -35.8], [-39.3, -24.2],
    [-36.5, -18.7], [-35.9, -26.3], [-33.5, -30.2], [-30.6, -26.8], [-28.8, -16.4], [-31.7, -0.3]
  ];
  const pondWestPoly = [
    [-46.4, 13.4], [-41.9, 13.4], [-40.4, 0.5], [-42.7, -14.6],
    [-43.3, -27.8], [-41.2, -40.8], [-39.2, -47.1], [-45.8, -47.3]
  ];
  const amphiPoly = [
    [-38.2, -15.6], [-36.5, -18.7], [-35.9, -26.3], [-33.5, -30.2],
    [-30.6, -26.8], [-28.8, -16.4], [-30.0, -8.5], [-31.9, -7.1], [-34.9, -10.8]
  ];
  addPolyPrism(park, pondWater, pondEastPoly, 0.18, 0.16);
  addPolyPrism(park, pondWater, pondWestPoly, 0.18, 0.16);
  // Concrete pond coping curb & sunken curved Amphitheater timber/stone deck
  addPolyPrism(park, concreteMat, amphiPoly, 0.22, 0.34);
  addPolyPrism(park, woodDeckMat, amphiPoly, 0.56, 0.12);

  // 4E. LegCo Square Stepped Terrace & Iconic Curved Spiral Concrete Garden Ramp (ref_23, aerial_tamar.png!)
  // Stepped north terrace descending from LegCo Drum toward Lung Wo Road
  for (let s = 0; s < 5; s++) {
    addBox(ground, graniteLight, 53 - s * 1.4, 0.22 + (4 - s) * 0.28, -81 - s * 4.5, 42 - s * 2, 0.32, 4.6, LEGCO_RY);
  }
  // Sculptural curved concrete spiral garden ramp on NW side of LegCo (ref_23!)
  const rampArc = [];
  for (let i = 0; i <= 14; i++) {
    const a = PI * 0.15 + (i / 14) * PI * 1.15;
    rampArc.push([24.5 + Math.cos(a) * 11.5, -81.0 + Math.sin(a) * 15.5]);
  }
  for (let i = 0; i < rampArc.length - 1; i++) {
    const [x0, z0] = rampArc[i], [x1, z1] = rampArc[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ang = Math.atan2(x1 - x0, z1 - z0);
    const yh = 0.6 + (i / rampArc.length) * 2.8;
    addBox(park, concreteMat, (x0 + x1) / 2, yh / 2, (z0 + z1) / 2, 3.6, yh, len + 0.5, ang);
  }

  // 4F. Lung Wo Road Dual-Carriageway & Landscaped Green Bridge Tunnel Portals (z = -111, aerial_tamar.png!)
  addBox(roads, asphaltMat, -67, 0.08, -111, 46, 0.12, 24.5, 0.04);
  addBox(roads, asphaltMat, 60, 0.08, -111, 66, 0.12, 24.5, 0.04);
  // Crisp white concrete spandrel retaining walls & dark underpass tunnel mouths on both sides of the green bridge
  addBox(roads, concreteMat, -43.5, 2.0, -111, 2.2, 3.9, 26.5);
  addBox(roads, aluDark, -42.3, 1.5, -111, 0.4, 2.9, 21.5);
  addBox(roads, concreteMat, 24.5, 2.0, -111, 2.2, 3.9, 26.5);
  addBox(roads, aluDark, 23.3, 1.5, -111, 0.4, 2.9, 21.5);

  // 4G. Waterfront Promenade, Diagonal Paths, Circular Plazas & Viewing Platforms (way/271668775, way/665105227!)
  // Granite Victoria Harbour waterfront promenade boardwalk (z = -234..-220, slightly skewed to real seawall!)
  const seawallPoly = [[-86, -234], [88, -220], [88, -208], [-86, -222]];
  addPolyPrism(ground, graniteLight, seawallPoly, 0.12, 0.36);
  // Dark harbour seawall coping apron along north edge
  const copingPoly = [[-86, -236], [88, -222], [88, -219.5], [-86, -233.5]];
  addPolyPrism(ground, graniteDark, copingPoly, -0.1, 0.62);
  // Two iconic circular waterfront lawn/granite plazas on east waterfront (aerial_tamar.png!)
  for (const [cx, cz, rr] of [[32, -168, 12.5], [60, -162, 10.5]]) {
    addCyl(park, graniteLight, cx, 0.28, cz, rr, rr, 0.16, 28);
    addCyl(park, grassMat, cx, 0.38, cz, rr - 2.4, rr - 2.4, 0.18, 24);
  }
  // Waterfront Viewing Platforms / iBakery Gallery Café (way/271668775 at x=-65, z=-221)
  addBox(park, concreteMat, -65, 2.1, -221, 26, 4.0, 12.5, -0.12);
  addBox(park, lobbyGlass, -65, 2.0, -226.8, 22, 3.4, 1.4, -0.12);
  addBox(park, woodDeckMat, -65, 4.25, -221, 26.8, 0.35, 13.2, -0.12);
  // Waterfront Pavilion / Central Viewing Deck (way/665105227 at x=-5, z=-206)
  addBox(park, concreteMat, -5, 1.9, -206, 21.5, 3.6, 17.5, -0.06);
  addBox(park, lobbyGlass, -5, 1.8, -214.5, 17.5, 3.0, 0.8, -0.06);
  addBox(park, woodDeckMat, -5, 3.85, -206, 22.2, 0.32, 18.2, -0.06);

  // Diagonal pale granite walkways crossing Tamar Park (matching aerial_tamar.png & ref_19!)
  for (const [x0, z0, x1, z1, w] of [
    [-25, 36, -15, -80, 4.2],
    [13, 36, 9, -82, 4.2],
    [-15, -80, -34, -218, 4.4],
    [9, -82, 6, -216, 4.4],
    [-12, -138, 52, -184, 3.6],
    [-74, -152, 6, -142, 3.4],
  ]) {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ang = Math.atan2(x1 - x0, z1 - z0);
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    const py = Math.max(0.32, parkElevation(mx, mz) + 0.08);
    addBox(park, graniteLight, mx, py, mz, w, 0.14, len, ang);
  }

  // Curated park tree clusters along Tamar Park edges & waterfront (keeping central Door Always Open axis wide open!)
  const treeCoords = [
    // West flank near CEO Office & Reflection Ponds (ref_16, ref_19)
    [-42, 26, 8.2], [-38, 18, 7.6], [-44, -2, 8.4], [-42, -18, 7.8], [-44, -36, 8.6],
    [-42, -55, 8.2], [-36, -68, 9.2], [-48, -72, 9.8], [-58, -74, 8.8], [-70, -72, 8.4],
    [-34, -84, 7.8], [-22, -74, 8.4],
    // East flank along LegCo Council Block & LegCo Square (ref_01, ref_19)
    [12, 28, 7.4], [14, 16, 7.8], [13, 4, 8.0], [15, -10, 7.6], [16, -26, 8.2],
    [18, -42, 7.8], [22, -58, 8.4], [24, -74, 8.0], [42, -96, 8.6], [62, -92, 8.2],
    // Waterfront north lawn clusters (aerial_tamar.png, ref_02, ref_03)
    [-64, -146, 8.8], [-52, -156, 9.4], [-38, -162, 8.6], [-62, -176, 9.0],
    [-44, -188, 8.4], [-22, -182, 8.6], [18, -148, 8.8], [24, -186, 8.4],
    [46, -150, 9.2], [54, -188, 8.8], [72, -172, 8.6], [38, -202, 8.2],
    [-26, -206, 8.0], [16, -206, 8.2],
    // East Wing Forecourt outer Tim Mei Ave perimeter trees (completely outside r>20m concentric rings, SE podium & totem sightline, ref_05!) & Harcourt Rd edge
    [86, 56, 8.6], [89, 72, 8.2], [88, 48, 8.0], [-76, 92, 7.8], [-60, 108, 7.6],
  ];
  const trunkGeo = new T.CylinderGeometry(0.18, 0.28, 1, 6);
  // Organic clustered multi-lobed subtropical park tree canopies (flat-shaded faceted clusters, zero lollipop look!)
  const crownGeo = new T.IcosahedronGeometry(1, 0);
  const trunkInst = new T.InstancedMesh(trunkGeo, trunkMat, treeCoords.length);
  const crownInst1 = new T.InstancedMesh(crownGeo, treeFoliage1, treeCoords.length * 2);
  const crownInst2 = new T.InstancedMesh(crownGeo, treeFoliage2, treeCoords.length * 2);
  const crownInst3 = new T.InstancedMesh(crownGeo, treeFoliage3, treeCoords.length);
  const dmTree = new T.Object3D();
  const rTree = hk.rng(201108);
  treeCoords.forEach(([tx, tz, th], i) => {
    const ty = parkElevation(tx, tz);
    const trunkH = th * 0.44;
    dmTree.position.set(tx, ty + trunkH / 2, tz);
    dmTree.rotation.set(0, rTree() * PI, 0);
    dmTree.scale.set(1, trunkH, 1);
    dmTree.updateMatrix();
    trunkInst.setMatrixAt(i, dmTree.matrix);

    const cr = th * 0.32;
    const baseCY = ty + trunkH + cr * 0.58;
    // Lower shaded canopy lobes (2 clusters)
    for (let k = 0; k < 2; k++) {
      const a = k * PI + rTree() * 1.4;
      dmTree.position.set(tx + Math.cos(a) * cr * 0.42, baseCY + k * 0.2, tz + Math.sin(a) * cr * 0.42);
      dmTree.rotation.set(rTree() * 2, rTree() * 3, rTree() * 2);
      dmTree.scale.set(cr * (0.95 + rTree() * 0.25), cr * 0.68, cr * (0.90 + rTree() * 0.25));
      dmTree.updateMatrix();
      crownInst1.setMatrixAt(i * 2 + k, dmTree.matrix);
    }
    // Mid-level foliage lobes (2 clusters)
    for (let k = 0; k < 2; k++) {
      const a = (k + 0.5) * PI + rTree() * 1.4;
      dmTree.position.set(tx + Math.cos(a) * cr * 0.38, baseCY + cr * 0.42, tz + Math.sin(a) * cr * 0.38);
      dmTree.rotation.set(rTree() * 2, rTree() * 3, rTree() * 2);
      dmTree.scale.set(cr * (0.82 + rTree() * 0.2), cr * 0.64, cr * (0.80 + rTree() * 0.2));
      dmTree.updateMatrix();
      crownInst2.setMatrixAt(i * 2 + k, dmTree.matrix);
    }
    // Sunlit crown top cluster
    dmTree.position.set(tx + (rTree() - 0.5) * cr * 0.3, baseCY + cr * 0.78, tz + (rTree() - 0.5) * cr * 0.3);
    dmTree.rotation.set(rTree() * 2, rTree() * 3, rTree() * 2);
    dmTree.scale.set(cr * 0.72, cr * 0.54, cr * 0.72);
    dmTree.updateMatrix();
    crownInst3.setMatrixAt(i, dmTree.matrix);
  });
  trunkInst.instanceMatrix.needsUpdate = true;
  crownInst1.instanceMatrix.needsUpdate = true;
  crownInst2.instanceMatrix.needsUpdate = true;
  crownInst3.instanceMatrix.needsUpdate = true;
  trunkInst.castShadow = crownInst1.castShadow = crownInst2.castShadow = crownInst3.castShadow = true;
  crownInst1.receiveShadow = crownInst2.receiveShadow = crownInst3.receiveShadow = true;
  park.add(trunkInst, crownInst1, crownInst2, crownInst3);

  // =========================================================================
  // 5. CLOSE & VIEWER DETAILS (Blender 5.2.6 meshes, signage, emblems, night lights)
  // Loaded ONLY when detail !== "map" so zero close/ code leaks into distant map!
  // =========================================================================
  const dayGlassMats = [westGlass, eastGlass, bridgeGlass, drumGlass, lobbyGlass];
  const nightTargets = { chamberMat: timberChamberMat, soffitMat };
  if (!far && typeof window.buildTamarCloseDetails === "function") {
    window.buildTamarCloseDetails({
      T, root, hk,
      groups: { cgo, legco, legcoRoot, ewGroup, ceo, ground, park, roads, nightGroup },
      mats: {
        portalSilver, aluBright, aluDark, whiteTrim, bronzeFin, concreteMat,
        graniteLight, graniteDark, grassMat, hedgeMat, woodDeckMat,
        timberChamberMat, goldMat, redFlagMat, lobbyGlass,
      },
      consts: {
        H_TOTAL, H_SOFFIT, H_LINTEL, H_CONF,
        EW_X, EW_Z, EW_RY,
        DRUM_X, DRUM_Z, DRUM_R, LEGCO_RY,
        CEO_X, CEO_Z, CEO_W, CEO_D, CEO_H,
        FC_X, FC_Z,
      },
      helpers: { addBox, addCyl, parkElevation },
      nightTargets,
    });
  }

  // Contact shadows under major buildings
  hk.contact(ground, -48.5, 0.13, 68.0, 44, 72, 0.44);
  hk.contact(ground, EW_X, 0.13, EW_Z, 36, 78, 0.46);
  hk.contact(ground, CEO_X, 0.13, CEO_Z, 38, 78, 0.40);
  hk.contact(ground, DRUM_X, 0.13, DRUM_Z, 52, 52, 0.42);
  hk.finish();

  // =========================================================================
  // 6. VIEWER CAMERA PRESETS (8 curated views including iconic harbour & night!)
  // Remember: theta = 0 stands at +Z (Harcourt Rd), theta = PI stands at -Z (Victoria Harbour)!
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [2, 46, -12],
      theta: -2.84,
      phi: 1.16,
      span: 245,
      frameWidth: 385,
      mobile: { theta: -2.82, phi: 1.08, span: 285, frameWidth: 270 },
      note: "添馬政府總部「門常開」、立法會圓柱會議廳、行政長官辦公室與添馬公園維港全景",
    },
    portal: {
      target: [-4, 58, 52],
      theta: -3.02,
      phi: 1.66,
      distance: 156,
      fieldOfView: 54,
      note: "添馬公園草坪仰望「門常開」巨門 · 銀灰 L 形門框、東翼深墨幕牆與高座露天光井",
    },
    legco: {
      target: [52, 16, -48],
      theta: -2.45,
      phi: 1.44,
      distance: 92,
      fieldOfView: 44,
      note: "立法會綜合大樓 · 圓柱玻璃會議廳、懸浮橢圓屋頂、圓柱底柱廊與議員辦公樓",
    },
    forecourt: {
      target: [57, 8.0, 77],
      theta: 1.46,
      phi: 1.39,
      distance: 64,
      fieldOfView: 50,
      note: "東翼前地（公民廣場） · 同心圓花崗岩廣場、雙旗桿、國徽區徽與政府總部主入口",
    },
    ceo: {
      target: [-64, 13, -36],
      theta: -2.56,
      phi: 1.44,
      distance: 72,
      fieldOfView: 46,
      note: "行政長官辦公室 · 面向維港銀白方框中庭、白色懸挑雨棚與東西立面建築百葉",
    },
    park: {
      target: [-10, 14, -102],
      theta: -2.66,
      phi: 1.24,
      distance: 195,
      fieldOfView: 48,
      note: "添馬公園「綠地毯」 · 倒影水池、圓形劇場、跨龍和道綠化橋與海濱觀景台",
    },
    south: {
      target: [-4, 56, 86],
      theta: 0.22,
      phi: 1.38,
      distance: 215,
      fieldOfView: 48,
      note: "夏慤道南立面 · 貫穿巨型門洞直望添馬公園、西翼會議廳與東翼延伸塔樓",
    },
    night: {
      target: [12, 46, -12],
      theta: -2.54,
      phi: 1.36,
      distance: 225,
      fieldOfView: 48,
      exposure: 0.85,
      lightScale: [0.22, 0.25, 0.34],
      note: "添馬夜景 · 立法會木質會議廳暖金透光、政府總部樓層燈光與添馬公園燈柱",
    },
  };

  root.userData.setPreviewView = function(id) {
    const isNight = id === "night";
    nightGroup.visible = isNight;
    hk.strength.value = isNight ? 0.14 : 1.0;
    soffitMat.emissive.setHex(isNight ? 0xffdfb0 : 0x000000);
    soffitMat.emissiveIntensity = isNight ? 0.36 : 0.0;
    timberChamberMat.emissive.setHex(isNight ? 0xff9b38 : 0x000000);
    timberChamberMat.emissiveIntensity = isNight ? 0.92 : 0.0;
    for (const m of dayGlassMats) {
      if (m === eastGlass) {
        // Selective lit office windows via eastNightMap (dark obsidian glass stays crisp at night!)
        m.emissiveIntensity = isNight ? 0.85 : 0.0;
      } else if (m === westGlass || m === bridgeGlass) {
        m.emissiveIntensity = isNight ? 0.72 : 0.0;
      } else if (m === drumGlass) {
        m.emissive.setHex(isNight ? 0xffb355 : 0x000000);
        m.emissiveIntensity = isNight ? 0.18 : 0.0;
      } else if (m === lobbyGlass) {
        m.emissive.setHex(isNight ? 0xffdfaa : 0x000000);
        m.emissiveIntensity = isNight ? 0.45 : 0.0;
      }
    }
  };

  return root;
};
