/* 香港美利酒店 · The Murray, Hong Kong (22 Cotton Tree Drive, Central, Hong Kong)
 * Former Murray Building (1969, Ron Phillips / Public Works Department),
 * adaptive reuse luxury hotel (2018, Foster + Partners).
 * Origin: [114.1601227, 22.2780688] (OSM way/85320844), heading: -49.8 deg
 *   +Z = 130.2 deg SE (Cotton Tree Drive forecourt & Cassia javanica courtyard)
 *   -Z = 310.2 deg NW (Garden Road frontage & pedestrian lobby entrance)
 *   +X =  40.2 deg NE (Three Garden Road / Champion Tower lane & steps)
 *   -X = 220.2 deg SW (Curved arrival ramp & Peak Tram / Garden Rd junction)
 * Datum: y = 0.0 m at street level along Garden Rd NE / Cotton Tree Dr service road.
 */
window.buildTheMurray = function buildTheMurray(detail) {
  const T = window.THREE;
  const root = new T.Group();
  const far = detail === "map";
  const hk = window.makeHKFinishes(root, detail);
  const PI = Math.PI;

  function mkGroup(name, parent = root) {
    const g = new T.Group();
    g.name = name;
    parent.add(g);
    return g;
  }

  // Clickable architectural groups (kept strictly within island footprint so zero neighbor suppression)
  const gTower = mkGroup("the_murray_tower");
  const gArches = mkGroup("the_murray_arches");
  const gPodium = mkGroup("the_murray_podium");
  const gRooftop = mkGroup("the_murray_popinjays");
  const gSignage = mkGroup("the_murray_signage");

  // Non-clickable scenery groups (matching landmark.json scenery)
  const gGround = mkGroup("the_murray_ground");
  const gPlant = mkGroup("the_murray_landscaping");
  const gNight = mkGroup("the_murray_night_glow");

  // Shared instancing helper for lean draw calls
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, far ? 8 : 16);
  const unitCyl6 = new T.CylinderGeometry(1, 1, 1, 6);
  const dummy = new T.Object3D();
  const batches = new Map();

  function pushInst(parent, geo, mat, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
    const key = parent.uuid + "|" + geo.uuid + "|" + mat.uuid;
    let b = batches.get(key);
    if (!b) {
      b = {parent, geo, mat, mats: []};
      batches.set(key, b);
    }
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    b.mats.push(dummy.matrix.clone());
  }

  function addBox(parent, mat, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) {
    pushInst(parent, unitBox, mat, x, y, z, w, h, d, rx, ry, rz);
  }

  function addCyl(parent, mat, x, y, z, r, h, rx = 0, rz = 0, low = false) {
    pushInst(parent, low ? unitCyl6 : unitCyl, mat, x, y, z, r, h, r, rx, 0, rz);
  }

  function flushBatches() {
    for (const {parent, geo, mat, mats} of batches.values()) {
      if (mats.length === 1) {
        const m = new T.Mesh(geo, mat);
        m.applyMatrix4(mats[0]);
        parent.add(m);
      } else {
        const im = new T.InstancedMesh(geo, mat, mats.length);
        for (let i = 0; i < mats.length; i++) im.setMatrixAt(i, mats[i]);
        im.instanceMatrix.needsUpdate = true;
        parent.add(im);
      }
    }
    batches.clear();
  }

  // =========================================================================
  // 1. VERIFIED ARCHITECTURAL CONSTANTS (OSM way/85320844 + LandsD Z20 + Photos)
  // =========================================================================
  const HX = 25.75;           // Half length (51.50 m total along X)
  const HZ = 14.90;           // Half width (29.80 m total along Z)
  const CHAM = 1.90;          // 45-deg corner chamfer cut
  const CORNER_SPAN = 3.14;   // Corner solid pier span on both X & Z (100% symmetric)
  const BAY_L = 3.23;         // 14 bays * 3.23 = 45.22 m (+ 2*3.14 = 51.50 m)
  const BAY_S = 2.94;         //  8 bays * 2.94 = 23.52 m (+ 2*3.14 = 29.80 m)
  const ARCH_L = 6.46;        //  7 arches * 6.46 = 45.22 m (2 window bays per arch)
  const ARCH_S = 5.88;        //  4 arches * 5.88 = 23.52 m (2 window bays per arch)

  const Y_FORECOURT = 3.80;   // G/F Cotton Tree Drive drop-off forecourt & arch pier feet
  const Y_BRIDGE = 7.50;      // Elevated champagne-bronze walkway & UG/F terrace deck
  const Y_ARCH_TOP = 16.00;   // Top of white arch fascia / sill of 1st window row
  const FLOORS = 21;          // Verified exact count from Murray_Building.jpg & Garden_Road photos
  const FH = 3.32;            // Floor-to-floor height (21 * 3.32 = 69.72 m)
  const Y_SHAFT_TOP = Y_ARCH_TOP + FLOORS * FH; // 85.72 m
  const Y_CROWN_TOP = 92.40;  // Top of white modernist crown parapet wall (6.68 m fascia)
  const Y_ROOF_DECK = 89.20;  // 26/F Popinjays wraparound terrace floor
  const Y_PAV_ROOF = 92.60;   // Popinjays cantilevered roof underside (oculus peak 94.08 m)

  // Heritage Old & Valuable Tree Cassia javanica (OVT LANDSD(LEASED) CW/1) in SE podium void
  const TREE_X = 12.50;
  const TREE_Z = 22.80;
  const TREE_Y0 = 3.20;

  // =========================================================================
  // 2. PROCEDURAL MATERIALS & TEXTURES (Bright neutral base colors for mapped mats!)
  // =========================================================================
  function makeForecourtTileTex() {
    return hk.canvas(512, 512, (c, w, h) => {
      // Diagonal pale-grey stone tiles divided by darker granite grid bands (murray_dropoff_2018.jpg)
      c.fillStyle = "#d5d8da";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(2201);
      c.save();
      c.translate(w / 2, h / 2);
      c.rotate(PI / 4);
      const step = 48;
      for (let y = -w; y < w; y += step) {
        for (let x = -w; x < w; x += step) {
          const v = 204 + Math.floor((r() - 0.5) * 18);
          c.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
          c.fillRect(x + 1, y + 1, step - 2, step - 2);
        }
      }
      c.restore();
      // Orthogonal dark grey stone grid framing bands
      c.fillStyle = "#959a9e";
      c.fillRect(0, 0, w, 16);
      c.fillRect(0, h / 2 - 8, w, 16);
      c.fillRect(0, 0, 16, h);
      c.fillRect(w / 2 - 8, 0, 16, h);
    });
  }

  function makeFarFacadeTex(cols, rows, flipShade) {
    return hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#eeece5";
      c.fillRect(0, 0, w, h);
      const cw = w / cols, ch = h / rows;
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          const x = gx * cw, y = gy * ch;
          const padX = cw * 0.14, padY = ch * 0.14;
          const iw = cw - padX * 2, ih = ch - padY * 2;
          // Recessed 45-degree pocket shading: half angled white cheek, half deep shadowed glass
          c.fillStyle = "#cfd2d0";
          c.fillRect(x + padX, y + padY, iw, ih);
          c.fillStyle = "#2b3942";
          if (flipShade) {
            c.fillRect(x + padX, y + padY + ih * 0.12, iw * 0.54, ih * 0.88);
          } else {
            c.fillRect(x + padX + iw * 0.46, y + padY + ih * 0.12, iw * 0.54, ih * 0.88);
          }
          // Subtle sill highlight
          c.fillStyle = "#e6e4dc";
          c.fillRect(x + padX, y + padY + ih * 0.88, iw, ih * 0.12);
        }
      }
    });
  }

  function makeLouverTex() {
    return hk.canvas(128, 256, (c, w, h) => {
      c.fillStyle = "#1c2024";
      c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        c.fillStyle = "#3f454c";
        c.fillRect(0, y, w, 3);
        c.fillStyle = "#2b3036";
        c.fillRect(0, y + 3, w, 2);
      }
      // Subtle vertical mullions dividing louver panels
      c.fillStyle = "#181b1e";
      c.fillRect(w * 0.5 - 2, 0, 4, h);
    });
  }

  function makeHedgeTex() {
    return hk.canvas(256, 256, (c, w, h) => {
      const r = hk.rng(4120);
      c.fillStyle = "#284a22";
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 2400; i++) {
        const g = 58 + Math.floor(r() * 58);
        const rr = Math.floor(g * 0.56);
        const bb = Math.floor(g * 0.42);
        c.fillStyle = `rgb(${rr},${g},${bb})`;
        const x = r() * w, y = r() * h;
        const rad = 2 + r() * 4.5;
        c.beginPath();
        c.ellipse(x, y, rad, rad * 0.72, r() * PI, 0, PI * 2);
        c.fill();
      }
    });
  }

  const forecourtTex = far ? null : makeForecourtTileTex();
  if (forecourtTex) { forecourtTex.wrapS = forecourtTex.wrapT = T.RepeatWrapping; forecourtTex.repeat.set(8, 5); }
  const louverTex = far ? null : makeLouverTex();
  const hedgeTex = far ? null : makeHedgeTex();
  if (hedgeTex) { hedgeTex.wrapS = hedgeTex.wrapT = T.RepeatWrapping; hedgeTex.repeat.set(6, 1.5); }

  const mats = {
    // Crisp iconic Hong Kong pure white-cream architectural concrete & stone cladding
    white: new T.MeshStandardMaterial({color: 0xf1efe9, roughness: 0.72, metalness: 0.04}),
    whitePanel: new T.MeshStandardMaterial({color: 0xf3f1eb, roughness: 0.68, metalness: 0.05}),
    whiteWarm: new T.MeshStandardMaterial({color: 0xe8e5dc, roughness: 0.78, metalness: 0.04}),
    // Foster + Partners' signature platinum-champagne gold / brushed bronze stainless steel trim
    bronze: new T.MeshStandardMaterial({color: 0xa6895b, roughness: 0.34, metalness: 0.76}),
    bronzeDark: new T.MeshStandardMaterial({color: 0x45392a, roughness: 0.42, metalness: 0.66}),
    // Reflective architectural sky-tinted glazing (registered under identical names across all 3 tiers!)
    glass: new T.MeshStandardMaterial({color: 0x223039, roughness: 0.14, metalness: 0.28}),
    glassClear: new T.MeshStandardMaterial({color: 0x5d7784, roughness: 0.10, metalness: 0.24, transparent: true, opacity: 0.40}),
    glassRail: new T.MeshStandardMaterial({color: 0x9cb9c2, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.36}),
    skylightGlass: new T.MeshStandardMaterial({color: 0xc5cfd3, roughness: 0.24, metalness: 0.16, transparent: true, opacity: 0.80}),
    // Dark charcoal Popinjays pavilion crown & horizontal metallic louvers
    charcoal: new T.MeshStandardMaterial({color: 0x3b3f45, roughness: 0.46, metalness: 0.38}),
    louverDark: new T.MeshStandardMaterial({color: far ? 0x262a2e : 0xe0e4e8, map: louverTex, roughness: 0.64, metalness: 0.28}),
    // Interior neutral daytime backdrop & marble/timber finishes (NEVER warm glowing in daytime!)
    roomBack: new T.MeshStandardMaterial({color: 0x454a4f, roughness: 0.90}),
    blindCream: new T.MeshStandardMaterial({color: 0xd0cdc3, roughness: 0.88}),
    lobbyMarble: new T.MeshStandardMaterial({color: 0xdfd8cb, roughness: 0.38, metalness: 0.08}),
    lobbyDark: new T.MeshStandardMaterial({color: 0x2c2a28, roughness: 0.34, metalness: 0.18}),
    timber: new T.MeshStandardMaterial({color: 0x7b583a, roughness: 0.62}),
    // Paving, roads, curbs
    forecourt: new T.MeshStandardMaterial({
      color: far ? 0xd2d5d7 : 0xf4f5f6, map: forecourtTex, roughness: 0.76, metalness: 0.05
    }),
    terraceDeck: new T.MeshStandardMaterial({color: 0xb8b6af, roughness: 0.78}),
    graniteDark: new T.MeshStandardMaterial({color: 0x5c6064, roughness: 0.74}),
    asphalt: new T.MeshStandardMaterial({color: 0x484c50, roughness: 0.90}),
    sidewalk: new T.MeshStandardMaterial({color: 0xc8c6be, roughness: 0.84}),
    steel: new T.MeshStandardMaterial({color: 0x9aa2a8, roughness: 0.36, metalness: 0.72}),
    // Botanical materials: Cassia javanica bark, feathery green leaves, pink/white blossoms, hedges
    bark: new T.MeshStandardMaterial({color: 0x4a3d32, roughness: 0.92}),
    leafGreen: new T.MeshStandardMaterial({color: 0x487a35, roughness: 0.82, vertexColors: !far, side: far ? T.FrontSide : T.DoubleSide}),
    leafLight: new T.MeshStandardMaterial({color: 0x679846, roughness: 0.80, vertexColors: !far, side: far ? T.FrontSide : T.DoubleSide}),
    hedgeDark: new T.MeshStandardMaterial({color: far ? 0x2f5428 : 0xdce8d8, map: hedgeTex, roughness: 0.88}),
    blossomPink: new T.MeshStandardMaterial({color: 0xf7b6c8, roughness: 0.72, vertexColors: !far, side: far ? T.FrontSide : T.DoubleSide}),
    blossomCream: new T.MeshStandardMaterial({color: 0xfff1f3, roughness: 0.70, vertexColors: !far, side: far ? T.FrontSide : T.DoubleSide}),
    soil: new T.MeshStandardMaterial({color: 0x463a2e, roughness: 0.96}),
    // Nighttime-only emissive materials (group gNight stays hidden in daytime!)
    nightWarm: new T.MeshStandardMaterial({color: 0xffe4b3, emissive: 0xffc266, emissiveIntensity: 1.75, roughness: 0.35, polygonOffset: true, polygonOffsetFactor: -2}),
    nightSoft: new T.MeshStandardMaterial({color: 0xfff2d8, emissive: 0xffd592, emissiveIntensity: 1.25, roughness: 0.45, polygonOffset: true, polygonOffsetFactor: -2}),
    nightArch: new T.MeshStandardMaterial({color: 0xffe6bc, emissive: 0xffba5a, emissiveIntensity: 1.65, roughness: 0.40}),
    nightPink: new T.MeshStandardMaterial({color: 0xffd8e4, emissive: 0xf0a6be, emissiveIntensity: 0.85, roughness: 0.65, transparent: true, opacity: 0.55}),
  };

  // Apply procedural HK finishes in-place (active on mapExterior & viewer; glass registered across all 3 tiers!)
  hk.masonry(mats.whitePanel, 2.40, 3.32, 1);
  hk.satin(mats.bronze, 0.52);
  hk.satin(mats.bronzeDark, 0.40);
  hk.satin(mats.charcoal, 0.30);
  hk.satin(mats.steel, 0.42);
  hk.glass("murray_window_glass", mats.glass, 0.44, 185, 3.23);
  hk.glass("murray_lobby_glass", mats.glassClear, 0.58, 22, 2.25);
  hk.glass("murray_rail_glass", mats.glassRail, 0.52, 16, 1.8);
  hk.glass("murray_pavilion_roof", mats.skylightGlass, 0.46, 16, 2.4);

  // Contoured site island ground prism matching LandsD Z20 curb lines (ZERO road overlap!)
  function makeIslandGround(y0, y1) {
    // Shape XY -> after rotateX(-PI/2): Three.js (x = X, z = -Y), so Y = -z!
    const pts = [
      [-31.5,  27.8], // NW-SW corner along Garden Rd
      [ 28.5,  27.8], // NW-NE corner along Garden Rd
      [ 35.0,  22.0], // NE-NW chamfer into service lane
      [ 35.0, -30.5], // NE-SE corner along service lane
      [ 27.5, -38.8], // SE-NE curved corner facing Cotton Tree Drive
      [ 10.0, -39.2], // SE along Cotton Tree Drive sidewalk
      [-14.5, -36.5], // SE curving toward SW along Cotton Tree Drive
      [-31.0, -29.0], // SW Cotton Tree Drive ramp entry
      [-39.2, -16.5], // SW curved arrival ramp outer edge
      [-39.2,  -4.0], // SW Garden Rd slip edge
      [-34.5,  16.0], // SW returning to Garden Rd
    ];
    const s = new T.Shape();
    s.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
    s.closePath();
    const g = new T.ExtrudeGeometry(s, {depth: y1 - y0, bevelEnabled: false, curveSegments: 1});
    g.rotateX(-PI / 2);
    g.translate(0, y0, 0);
    return g;
  }

  // Helper: chamfered octagonal prism extruded along Y from y0 to y1
  function makeChamferedPrism(hx, hz, cham, y0, y1) {
    const s = new T.Shape();
    s.moveTo(-hx + cham, -hz);
    s.lineTo(hx - cham, -hz);
    s.lineTo(hx, -hz + cham);
    s.lineTo(hx, hz - cham);
    s.lineTo(hx - cham, hz);
    s.lineTo(-hx + cham, hz);
    s.lineTo(-hx, hz - cham);
    s.lineTo(-hx, -hz + cham);
    s.closePath();
    const g = new T.ExtrudeGeometry(s, {depth: y1 - y0, bevelEnabled: false, curveSegments: 1});
    g.rotateX(-PI / 2);
    g.translate(0, y0, 0);
    return g;
  }

  // =========================================================================
  // 3. DISTANT MAP MODEL ("map" TIER — LEAN, ZERO CLOSE/ LEAKAGE)
  // =========================================================================
  if (far) {
    // 3a. Tower main shaft (y = 16.0 .. 85.72) with crisp chamfered corners & procedural 45-deg window grid
    const farTexL = makeFarFacadeTex(14, 21, false);
    const farTexS = makeFarFacadeTex(8, 21, true);
    const farMatL = new T.MeshStandardMaterial({color: 0xfaf9f5, map: farTexL, roughness: 0.72});
    const farMatS = new T.MeshStandardMaterial({color: 0xfaf9f5, map: farTexS, roughness: 0.72});

    // Core chamfered shaft (solid white corners + parapet crown)
    const shaftCore = new T.Mesh(makeChamferedPrism(HX - 0.15, HZ - 0.15, CHAM, Y_ARCH_TOP, Y_CROWN_TOP), mats.white);
    gTower.add(shaftCore);
    // Crisp patterned window panels on all 4 facades (14x21 long, 8x21 short)
    const shaftH = Y_SHAFT_TOP - Y_ARCH_TOP;
    const shaftY = (Y_ARCH_TOP + Y_SHAFT_TOP) * 0.5;
    addBox(gTower, farMatL, 0, shaftY, HZ - 0.04, 45.22, shaftH, 0.16);
    addBox(gTower, farMatL, 0, shaftY, -HZ + 0.04, 45.22, shaftH, 0.16);
    addBox(gTower, farMatS, HX - 0.04, shaftY, 0, 0.16, shaftH, 23.52);
    addBox(gTower, farMatS, -HX + 0.04, shaftY, 0, 0.16, shaftH, 23.52);

    // 3b. Simplified 3-storey arched colonnade podium (y = 3.80 .. 16.00)
    const archBeam = new T.Mesh(makeChamferedPrism(HX, HZ, CHAM, 13.85, Y_ARCH_TOP), mats.white);
    gArches.add(archBeam);
    // Recessed inner lobby core behind colonnade
    const lobbyCore = new T.Mesh(makeChamferedPrism(HX - 4.4, HZ - 4.4, 1.2, Y_FORECOURT, 13.90), mats.glass);
    gArches.add(lobbyCore);
    // 7x4 perimeter colonnade piers + corner piers
    for (let i = 0; i <= 7; i++) {
      const px = -22.61 + i * ARCH_L;
      const pw = (i === 0 || i === 7) ? 2.6 : 1.12;
      addBox(gArches, mats.white, px, 8.82, HZ - 0.65, pw, 10.05, 1.30);
      addBox(gArches, mats.white, px, 8.82, -HZ + 0.65, pw, 10.05, 1.30);
    }
    for (let j = 1; j < 4; j++) {
      const pz = -11.76 + j * ARCH_S;
      addBox(gArches, mats.white, HX - 0.65, 8.82, pz, 1.30, 10.05, 1.08);
      addBox(gArches, mats.white, -HX + 0.65, 8.82, pz, 1.30, 10.05, 1.08);
    }
    // Corner chamfered columns
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addBox(gArches, mats.white, sx * (HX - 1.5), 8.82, sz * (HZ - 1.5), 2.8, 10.05, 2.8, PI / 4);
      }
    }

    // 3c. Popinjays rooftop pavilion crown (y = 89.20 .. 94.05)
    addBox(gRooftop, mats.glass, -0.75, 90.90, -0.90, 33.6, 3.40, 16.0);
    addBox(gRooftop, mats.charcoal, -0.75, 93.05, -0.90, 36.2, 0.90, 18.6);
    addCyl(gRooftop, mats.white, -0.50, 93.72, 0.75, 1.65, 0.65);

    // 3d. Cotton Tree Drive forecourt podium, glass pavilion & Garden Rd base
    addBox(gPodium, mats.white, 0, 1.90, 0, 56.0, 3.80, 34.0);
    addBox(gPodium, mats.forecourt, 2.0, 1.90, 21.0, 52.0, 3.80, 14.0);
    addBox(gPodium, mats.white, 11.0, 2.40, 31.2, 34.0, 4.80, 10.5);
    addBox(gPodium, mats.bronze, 11.0, 4.90, 31.2, 34.2, 0.28, 10.7);
    addBox(gPodium, mats.skylightGlass, 11.5, 6.60, 31.6, 29.5, 3.50, 7.6);
    // Garden Rd retaining terrace
    addBox(gPodium, mats.white, 0, 2.00, -19.8, 56.0, 4.00, 9.6);
    addBox(gPodium, mats.bronze, 0, 4.08, -19.8, 56.2, 0.24, 9.8);
    addBox(gPlant, mats.hedgeDark, 0, 4.85, -23.6, 52.0, 1.45, 1.8);
    // Simplified Cassia javanica flowering heritage tree canopy (pink & green!)
    addCyl(gPlant, mats.bark, TREE_X, 9.0, TREE_Z, 0.45, 11.6, 0, 0, true);
    const sph = new T.IcosahedronGeometry(1, 1);
    for (const [dx, dy, dz, rx, ry, rz, m] of [
      [-1.0, 14.8, 0.4, 5.2, 2.8, 4.8, mats.leafGreen],
      [ 2.2, 16.0, -0.8, 4.2, 2.4, 3.8, mats.blossomPink],
      [-3.5, 13.8, 1.5, 3.8, 2.2, 3.6, mats.blossomCream],
      [ 0.5, 17.4, 0.8, 3.6, 2.0, 3.4, mats.blossomPink],
    ]) {
      pushInst(gPlant, sph, m, TREE_X + dx, dy, TREE_Z + dz, rx, ry, rz);
    }

    // Contoured island ground footprint (strictly clear of roads & neighbors!)
    gGround.add(new T.Mesh(makeIslandGround(-0.22, 0.0), mats.sidewalk));
    flushBatches();
  } else {
    // =========================================================================
    // 4. CLOSE-UP & VIEWER MODEL ("mapExterior" + viewer IDENTICAL!)
    // =========================================================================
    window.buildTheMurrayClose({
      T, root, hk, far, detail,
      gTower, gArches, gPodium, gRooftop, gSignage, gGround, gPlant, gNight,
      mats, unitBox, unitCyl, unitCyl6, pushInst, addBox, addCyl, flushBatches, makeChamferedPrism, makeIslandGround,
      HX, HZ, CHAM, CORNER_SPAN, BAY_L, BAY_S, ARCH_L, ARCH_S,
      Y_FORECOURT, Y_BRIDGE, Y_ARCH_TOP, FLOORS, FH, Y_SHAFT_TOP, Y_CROWN_TOP, Y_ROOF_DECK, Y_PAV_ROOF,
      TREE_X, TREE_Z, TREE_Y0,
    });
  }

  // Night glow group is OFF by default in daytime
  gNight.visible = false;

  // =========================================================================
  // 5. CURATED DETAIL VIEWS & PREVIEW SWITCHER
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [2, 46, 4], theta: 0.68, phi: 1.15, distance: 164, fieldOfView: 40,
      mobile: {target: [2, 45, 4], theta: 0.68, phi: 1.16, distance: 156, fieldOfView: 42}
    },
    arches: {
      target: [5.0, 9.0, 18.0], theta: -1.04, phi: 1.46, distance: 26, fieldOfView: 48,
      mobile: {target: [5.0, 9.5, 18.0], theta: -1.04, phi: 1.45, distance: 33, fieldOfView: 50}
    },
    tree: {
      target: [12.5, 11.4, 21.8], theta: 0.42, phi: 1.34, distance: 25, fieldOfView: 48,
      mobile: {target: [12.5, 11.8, 21.8], theta: 0.42, phi: 1.34, distance: 32, fieldOfView: 50}
    },
    loggia: {
      target: [8.0, 7.8, 12.15], theta: -1.57, phi: 1.50, distance: 19.5, fieldOfView: 50,
      mobile: {target: [8.0, 7.8, 12.15], theta: -1.57, phi: 1.50, distance: 23.0, fieldOfView: 52}
    },
    facade: {
      target: [3.0, 48.0, 12.0], theta: -0.62, phi: 1.32, distance: 44, fieldOfView: 40,
      mobile: {target: [3.0, 48.0, 12.0], theta: -0.62, phi: 1.32, distance: 54, fieldOfView: 42}
    },
    rooftop: {
      target: [-0.5, 90.8, 0.5], theta: 0.66, phi: 1.06, distance: 45, fieldOfView: 42,
      mobile: {target: [-0.5, 90.8, 0.5], theta: 0.66, phi: 1.06, distance: 55, fieldOfView: 44}
    },
    garden: {
      target: [8.0, 9.5, -15.5], theta: 2.58, phi: 1.42, distance: 48, fieldOfView: 46,
      mobile: {target: [8.0, 10.5, -15.5], theta: 2.58, phi: 1.42, distance: 58, fieldOfView: 48}
    },
    night: {
      target: [0, 46, 2], theta: -0.56, phi: 1.16, distance: 162, fieldOfView: 40,
      lightScale: [0.22, 0.24, 0.34],
      exposure: 1.14,
      note: "夜幕低垂 · 四十五度暖光客房、22 道巨型白色拱廊上照、節果決明夜韻與天台 Popinjays 玻璃冠",
      mobile: {target: [0, 45, 2], theta: -0.56, phi: 1.16, distance: 154, fieldOfView: 42}
    }
  };

  root.userData.setPreviewView = function setPreviewView(viewId) {
    const isNight = viewId === "night";
    gNight.visible = isNight;
    if (hk.strength) hk.strength.value = isNight ? 0.14 : 1.0;
  };

  hk.finish();
  return root;
};
