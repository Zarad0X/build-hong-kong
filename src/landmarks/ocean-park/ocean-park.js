/* Ocean Park Hong Kong (香港海洋公園 · The Waterfront & Cable Car Station)
 * 180 Wong Chuk Hang Road, Southern District, Hong Kong Island.
 * Opened 1977; Aqua City Master Redevelopment opened Jan 2011 (PGAV Destinations / Aedas / Leighton Asia).
 * Coordinates: [114.174595, 22.24645], heading = 180° (+Z North/Main Entrance, -Z South/Grand Aquarium & Brick Hill,
 * +X West, -X East/Aqua City Lagoon & Cable Car Waterfront Station).
 * X = 0 aligns precisely with the Main Entrance Plaza & Wave Canopy ceremonial North-South axis!
 * Elevation datum: y = 0.0 m at Wong Chuk Hang / Ocean Park Rd coach level (~15.5 mPD);
 *                  y = 3.6 m at Aqua City Podium & Main Entrance Plaza (OSM way/96936302 height ~4 m);
 *                  y = 2.0 m at East Waterfront Plaza / Old Hong Kong / Sea Life Carousel ground level.
 */
window.buildOceanPark = function buildOceanPark(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "ocean_park_root";
  const far = detail === "map";
  const hk = window.makeHKFinishes(root, detail);
  const PI = Math.PI;

  const Y_PLAZA = 3.6;
  const Y_WATER = 3.22;
  const Y_WF = 2.0;

  // Origin X shift: places Main Entrance Wave Canopy centerline (114.174595°E) strictly on X = 0!
  const OX = -77.9;
  const sx = x => x + OX;
  const shiftPoly = pts => pts.map(([x, z]) => [x + OX, z]);

  // Deterministic PRNG
  let seed = 19770110;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);

  function mkGroup(name, parent = root) {
    const g = new T.Group();
    g.name = name;
    parent.add(g);
    return g;
  }

  // Clickable architectural groups
  const gEntrance = mkGroup("ocean_park_entrance");
  const gArcades = mkGroup("ocean_park_arcades");
  const gAquarium = mkGroup("ocean_park_aquarium");
  const gPavCarousel = mkGroup("ocean_park_applause_carousel");
  const gCableStation = mkGroup("ocean_park_cable_car_station");

  // Non-clickable scenery groups (matching landmark.json scenery)
  const gPodium = mkGroup("ocean_park_podium_and_plazas");
  const gLagoon = mkGroup("ocean_park_lagoon_water");
  const gHillCable = mkGroup("ocean_park_hillside_and_cable");

  // Night illumination overlay (toggled in setPreviewView)
  const gNight = mkGroup("ocean_park_night_lights");
  gNight.visible = false;

  // Shared instancing helper for lean draw calls
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 14);
  const unitCyl8 = new T.CylinderGeometry(1, 1, 1, 8);
  const dummy = new T.Object3D();
  const batches = new Map();

  function pushInst(parent, geo, mat, x, y, z, scaleX, scaleY, scaleZ, rx = 0, ry = 0, rz = 0) {
    const key = parent.uuid + "|" + geo.uuid + "|" + mat.uuid;
    let b = batches.get(key);
    if (!b) { b = { parent, geo, mat, mats: [] }; batches.set(key, b); }
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(scaleX, scaleY, scaleZ);
    dummy.updateMatrix();
    b.mats.push(dummy.matrix.clone());
  }

  function addBox(parent, mat, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) {
    pushInst(parent, unitBox, mat, x, y, z, w, h, d, rx, ry, rz);
  }

  function addCyl(parent, mat, x, y, z, r, h, rx = 0, rz = 0, hiRes = true) {
    pushInst(parent, hiRes && !far ? unitCyl : unitCyl8, mat, x, y, z, r, h, r, rx, 0, rz);
  }

  function flushBatches() {
    for (const { parent, geo, mat, mats } of batches.values()) {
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

  // Polygon extrusion helper (supports optional array of hole polygons so Aqua City Lagoon is truly recessed!)
  function extrudePoly(pts, yBase, height, bevel = 0, holes = []) {
    const sh = new T.Shape();
    sh.moveTo(pts[0][0], -pts[0][1]);
    for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], -pts[i][1]);
    sh.closePath();
    for (const hPts of holes) {
      const hp = new T.Path();
      hp.moveTo(hPts[0][0], -hPts[0][1]);
      for (let i = 1; i < hPts.length; i++) hp.lineTo(hPts[i][0], -hPts[i][1]);
      hp.closePath();
      sh.holes.push(hp);
    }
    const g = new T.ExtrudeGeometry(sh, {
      depth: height,
      bevelEnabled: bevel > 0,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: bevel > 0 ? 2 : 0,
    });
    g.rotateX(-PI / 2);
    g.translate(0, yBase, 0);
    return g;
  }

  function addPoly(parent, mat, pts, yBase, height, bevel = 0, holes = []) {
    const m = new T.Mesh(extrudePoly(pts, yBase, height, bevel, holes), mat);
    parent.add(m);
    return m;
  }

  // -------------------------------------------------------------------------
  // PROCEDURAL TEXTURES & MATERIALS (verified from 2021-2024 Ocean Park photos)
  // -------------------------------------------------------------------------
  function mkTex(w, h, draw, repX = 1, repY = 1) {
    if (far) return null;
    const t = hk.canvas(w, h, draw);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(repX, repY);
    return t;
  }

  const paveTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#cbb79f";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      const off = (y / 16) % 2 ? 12 : 0;
      for (let x = -16; x < w; x += 24) {
        const v = (rand() - 0.5) * 16;
        c.fillStyle = `rgb(${Math.round(204 + v)},${Math.round(184 + v)},${Math.round(160 + v)})`;
        c.fillRect(x + off + 1, y + 1, 22, 14);
      }
    }
    c.strokeStyle = "rgba(110,92,76,0.28)";
    c.lineWidth = 1;
    for (let y = 0; y <= h; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  }, 18, 18);

  // Warm grey-taupe architectural stone blocks for Grand Aquarium Hall (matches wf_2021_05.jpg & aquacity_boat.jpg!)
  const taupeTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#988d82";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      const off = (y / 16) % 2 ? 16 : 0;
      for (let x = -32; x < w; x += 32) {
        const v = (rand() - 0.5) * 14;
        c.fillStyle = `rgb(${Math.round(152 + v)},${Math.round(141 + v)},${Math.round(130 + v)})`;
        c.fillRect(x + off + 1, y + 1, 30, 14);
      }
    }
    c.strokeStyle = "rgba(70,62,56,0.24)";
    c.lineWidth = 1;
    for (let y = 0; y <= h; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  }, 6, 3);

  const wavePierTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#eef1f4";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#1c5096";
    for (let band = 0; band < 6; band++) {
      const y0 = band * 42 + 6;
      c.beginPath();
      c.moveTo(0, y0);
      for (let x = 0; x <= w; x += 8) c.lineTo(x, y0 + Math.sin(x / w * PI * 4) * 5);
      for (let x = w; x >= 0; x -= 8) c.lineTo(x, y0 + 20 + Math.sin(x / w * PI * 4 + 0.5) * 5);
      c.closePath();
      c.fill();
    }
  }, 1, 1);

  const solarTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#1b304d";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(180,208,236,0.48)";
    c.lineWidth = 2;
    for (let x = 0; x <= w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y <= h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  }, 4, 4);

  const waterTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#2ac2cc";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 520; i++) {
      const a = 0.08 + rand() * 0.16;
      c.fillStyle = i % 2 ? `rgba(175,248,255,${a.toFixed(2)})` : `rgba(18,136,156,${a.toFixed(2)})`;
      c.fillRect(rand() * w, rand() * h, 16 + rand() * 36, 2 + rand() * 4);
    }
  }, 7, 7);

  const mat = (color, roughness = 0.72, extra = {}) => new T.MeshStandardMaterial({ color, roughness, ...extra });

  const mCanopyPTFE = mat("#f4f3ee", 0.44, { metalness: 0.04 });
  const mSteelWhite = mat("#e4e6e8", 0.34, { metalness: 0.48 });
  const mSteelTrussBlue = mat("#8fb0cf", 0.42, { metalness: 0.46 });
  const mSteelDark = mat("#2e3740", 0.45, { metalness: 0.62 });
  const mWavePier = mat("#ffffff", 0.48, wavePierTex ? { map: wavePierTex } : { color: "#21579d" });
  const mSandstone = mat("#d8bf9b", 0.78);
  const mSandstoneWarm = mat("#c8a882", 0.80);
  const mOceanBlue = mat("#16589e", 0.42, { metalness: 0.14 });
  const mTealTrim = mat("#1c8899", 0.46, { metalness: 0.14 });
  const mPodiumWall = mat("#6e7378", 0.88);
  const mPlazaPave = mat("#cbb79f", 0.84, paveTex ? { map: paveTex } : {});
  const mPlazaDark = mat("#9f8e7c", 0.88);
  const mArcadeWall = mat("#e2d7c8", 0.74);
  const mArcadeLavender = mat("#9886b6", 0.72);
  const mPearlDome = mat("#eef1f4", 0.30, { metalness: 0.14 });
  const mTerracottaDome = mat("#be8a6d", 0.66);
  const mKioskDark = mat("#2c3238", 0.78);
  const mUmbrellaBlue = mat("#1652a8", 0.62, { side: T.DoubleSide });
  const mTaupeHall = mat("#9b9085", 0.80, taupeTex ? { map: taupeTex } : {});
  const mTaupeRoof = mat("#aba69f", 0.86);
  const mSolar = mat("#223855", 0.36, { metalness: 0.42, ...(solarTex ? { map: solarTex } : {}) });
  const mAquariumGlass = mat("#2278ce", 0.16, {
    metalness: 0.24, transparent: true, opacity: 0.84, side: T.DoubleSide,
  });
  const mAquariumGold = mat("#e0ab32", 0.36, { metalness: 0.14 });
  const mEscalatorBlue = mat("#2084dc", 0.20, { metalness: 0.18, transparent: true, opacity: 0.72, side: T.DoubleSide });
  const mLagoonWater = mat("#2cc2cc", 0.12, {
    metalness: 0.18, transparent: true, opacity: 0.90, ...(waterTex ? { map: waterTex } : {}),
  });
  const mLagoonFloor = mat("#147b96", 0.86);
  const mRock = mat("#82786c", 0.92);
  const mApplauseRoof = mat("#66998a", 0.62);
  const mApplauseWall = mat("#80a99b", 0.72);
  const mStationPink = mat("#decac5", 0.74);
  const mStationRoof = mat("#eeefec", 0.66);
  const mVintageGreen = mat("#1d6d4e", 0.64);
  const mClockWhite = mat("#f0efe9", 0.64);
  const mPylonWhite = mat("#dce0e4", 0.36, { metalness: 0.56 });
  const mPylonOlive = mat("#647634", 0.54, { metalness: 0.38 });
  const mSheaveOrange = mat("#d66622", 0.45, { metalness: 0.30 });
  const mCableRope = mat("#24282c", 0.40, { metalness: 0.75 });
  const mGlassWindow = mat("#264860", 0.20, { metalness: 0.28 });
  const mGlassCanopy = mat("#9dc4d8", 0.18, { metalness: 0.16, transparent: true, opacity: 0.56, side: T.DoubleSide });
  const mGreenRoof = mat("#4b7838", 0.94);
  const mHillGreen = mat("#3d6630", 0.96);
  const mFoliageA = mat("#345d2a", 0.94);
  const mFoliageB = mat("#4a7436", 0.94);
  const mFoliageC = mat("#2a4d22", 0.94);
  const mTrunk = mat("#625242", 0.94);
  const mGoldTrim = mat("#e0b636", 0.36, { metalness: 0.42 });

  hk.glass("op_aquarium_dome", mAquariumGlass, 0.26, 24, 2.2);
  hk.glass("op_windows", mGlassWindow, 0.22, 8, 2.6);

  // -------------------------------------------------------------------------
  // EXACT 1:1 OPENSTREETMAP POLYGONS (shifted by OX=-77.9 so Main Entrance = X 0)
  // -------------------------------------------------------------------------
  const polyTicketWest = shiftPoly([
    [84.03, 97.29], [93.5, 107.74], [103.98, 107.62], [103.64, 80.23],
    [89.85, 80.28], [88.15, 91.51], [83.98, 92.32],
  ]);
  const polyTicketEast = shiftPoly([
    [72.39, 97.71], [63.15, 108.35], [50.1, 108.48], [49.83, 83.12],
    [60.87, 80.89], [66.22, 80.85], [68.16, 92.01], [72.34, 92.73],
  ]);
  const polyWestArcade = shiftPoly([
    [102.97, 40.5], [100.74, 36.91], [103.79, 34.01], [107.07, 35.14],
    [109.75, 29.78], [109.71, 21.67], [112.38, 20.34], [112.17, 10.21],
    [121.84, 10.05], [122.87, 27.13], [122.83, 34.11], [103.61, 73.18],
    [103.64, 80.23], [95.2, 80.26], [91.16, 72.1], [93.26, 63.65],
    [91.95, 55.11], [94.06, 50.44], [98.25, 49.97],
  ]);
  const polyEastArcade = shiftPoly([
    [58.35, 49.25], [63.79, 49.64], [67.89, 56.41], [65.68, 61.38],
    [60.65, 63.44], [62.34, 71.45], [59.49, 73.87], [49.74, 74.01],
    [46.84, 59.68], [-11.26, 26.96], [-11.33, 7.79], [-0.9, 6.3],
    [4.72, 11.23], [6.57, 19.81], [12.01, 26.74], [51.0, 48.67],
  ]);
  const polyLagoon = shiftPoly([
    [88.03, 26.09], [72.5, 24.45], [68.56, 26.13], [64.72, 16.04],
    [42.15, 6.53], [34.74, 0.02], [29.8, -10.99], [12.68, -12.08],
    [5.27, -18.87], [8.65, -24.71], [16.49, -32.26], [14.38, -41.67],
    [22.06, -45.15], [21.98, -59.59], [15.85, -70.57], [25.94, -63.93],
    [34.73, -44.61], [68.18, -25.23], [81.52, -19.5], [87.48, -16.73],
    [88.61, -6.71], [92.95, -2.52], [90.06, 12.16], [86.13, 18.18],
  ]);
  const polyGrandAquarium = shiftPoly([
    [42.66, -78.36], [40.9, -89.87], [35.66, -100.27], [60.91, -111.78],
    [63.28, -106.57], [78.97, -113.71], [83.27, -107.76], [87.67, -110.94],
    [121.53, -64.1], [102.19, -40.33], [94.18, -46.35], [88.14, -42.71],
    [80.6, -46.25], [79.26, -50.36], [68.59, -48.7], [57.07, -52.92],
    [53.68, -49.38], [46.05, -59.62], [42.66, -71.95],
  ]);
  const polyAquariumHall = shiftPoly([
    [42.66, -78.36], [40.9, -89.87], [35.66, -100.27], [60.91, -111.78],
    [63.28, -106.57], [78.97, -113.71], [83.27, -107.76], [87.67, -110.94],
    [121.53, -64.1], [104.5, -45.0], [95.0, -54.0], [83.0, -57.5],
    [70.0, -52.5], [56.5, -53.5], [47.0, -61.5], [43.0, -72.0],
  ]);
  const polyApplause = shiftPoly([
    [6.6, -60.88], [-28.68, -39.33], [-44.5, -65.23], [-9.21, -86.79],
  ]);
  // Unified Aqua City Podium Deck strictly enclosing Entrance Forecourt + Arcades + Lagoon + Grand Aquarium!
  // We punch polyLagoon as an explicit recessed hole so the turquoise Lagoon water shines completely unburied!
  const polyAquaCityDeck = shiftPoly([
    [75.02, 184.11], [89.12, 183.03], [106.14, 191.36], [117.67, 171.01],
    [108.55, 158.53], [108.33, 79.86], [125.84, 37.34], [126.8, -32.6],
    [124.0, -116.5], [34.0, -116.0], [10.0, -75.0], [-2.0, -24.0],
    [-17.6, 1.2], [-17.88, 33.82], [-3.98, 36.19], [38.53, 67.68],
    [38.47, 103.37], [34.49, 153.8], [40.97, 164.86], [55.96, 178.94],
  ]);
  // Lower East Waterfront Plaza ground pad (Applause Pavilion, Sea Life Carousel, Old HK & Cable Car Station)
  const polyWaterfrontPad = shiftPoly([
    [125.5, -116.5], [34.0, -116.5], [-48.0, -92.0], [-112.0, -72.0],
    [-145.0, -35.0], [-142.0, 38.0], [-64.0, 38.0], [-18.0, 34.0],
    [-18.0, 0.0], [10.0, -74.0],
  ]);

  // Key landmark anchors (shifted cleanly so Main Entrance Canopy = X 0.0!)
  const CANOPY_X = sx(77.9), CANOPY_Z = 113.7;
  const PLAZA_X = sx(77.9), PLAZA_Z = 150.5;
  const DOME_X = sx(88.5), DOME_Z = -52.5;
  const LAGOON_X = sx(48.0), LAGOON_Z = -22.0;
  const CAROUSEL_X = sx(-76.3), CAROUSEL_Z = -32.0;
  const CC_X = sx(-113.5), CC_Z = -6.0;
  const CC_AZ = 0.285;

  const CABLE_TRACKS = [
    [[sx(-105.23), 15.8, -1.11], [sx(-93.20), 26.8, -44.67], [sx(-57.43), 49.0, -166.68]],
    [[sx(-108.04), 15.8, -1.74], [sx(-96.03), 26.8, -45.26], [sx(-60.25), 49.0, -167.27]],
    [[sx(-118.37), 15.8, -4.10], [sx(-104.88), 26.8, -47.21], [sx(-68.18), 49.0, -169.91]],
    [[sx(-121.19), 15.8, -4.93], [sx(-107.75), 26.8, -47.88], [sx(-71.05), 49.0, -170.58]],
  ];
  const PYLON1_CENTERS = [[sx(-94.62), Y_WF, -44.97], [sx(-106.32), Y_WF, -47.55]];
  const PYLON2_CENTERS = [[sx(-58.84), 27.6, -166.98], [sx(-69.62), 27.6, -170.25]];

  // =========================================================================
  // 1. PODIUM DECK (WITH REAL RECESSED LAGOON CUTOUT!) & WATERFRONT PLAZAS
  // =========================================================================
  // Solid podium base up to Lagoon basin floor (y = 0..2.70m)
  addPoly(gPodium, mPodiumWall, polyAquaCityDeck, 0.0, 2.70);
  // Recessed stone rim & paving top slab (y = 2.70..3.60m) with EXACT polyLagoon punched out as a hole!
  addPoly(gPodium, mPodiumWall, polyAquaCityDeck, 2.70, Y_PLAZA - 2.82, 0, [polyLagoon]);
  addPoly(gPodium, mPlazaPave, polyAquaCityDeck, Y_PLAZA - 0.12, 0.12, 0, [polyLagoon]);

  // Lower East Waterfront Plaza ground pad (y = 0..2.0m)
  addPoly(gPodium, mPodiumWall, polyWaterfrontPad, 0.0, Y_WF - 0.12);
  addPoly(gPodium, mPlazaDark, polyWaterfrontPad, Y_WF - 0.12, 0.12);

  // Circular Entrance Forecourt Plaza inlaid concentric rings (clean RingGeometry — ZERO z-fighting!)
  for (const [rIn, rOut] of [[26.8, 28.6], [15.4, 17.0]]) {
    const rg = new T.RingGeometry(rIn, rOut, far ? 20 : 48);
    rg.rotateX(-PI / 2);
    const rm = new T.Mesh(rg, mPlazaDark);
    rm.position.set(PLAZA_X, Y_PLAZA + 0.035, PLAZA_Z);
    gPodium.add(rm);
  }
  // Radial spokes inside circular forecourt paving (landsd_ortho_z19.png)
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 6;
    addBox(gPodium, mPlazaDark, PLAZA_X + Math.cos(a) * 21.8, Y_PLAZA + 0.025, PLAZA_Z + Math.sin(a) * 21.8, 0.55, 0.03, 10.6, PI / 2 - a);
  }

  // Broad plaza steps connecting upper Aqua City promenade (3.6m) down to East Waterfront Plaza (2.0m)
  for (let s = 0; s < 5; s++) {
    addBox(gPodium, mSandstone, sx(-2.5) - s * 0.85, Y_WF + (4 - s) * 0.30 + 0.15, -32.0, 0.95, 0.30, 34.0, 0.25);
  }

  // Flanking stepped white-ribbed escalator canopies at NW & NE edges of Forecourt Plaza (entrance_2024_02.jpg)
  function buildEscalatorCanopy(cx, cz, ry) {
    const g = new T.Group();
    g.position.set(cx, 0, cz);
    g.rotation.y = ry;
    for (let i = 0; i < 6; i++) {
      const h = 5.4 + Y_PLAZA - i * 0.42;
      const zOff = (i - 2.5) * 1.65;
      addBox(g, mSteelWhite, 0, h * 0.5, zOff, 7.6 - i * 0.22, h, 0.55);
      if (i < 5) addBox(g, mApplauseRoof, 0, h - 0.25, zOff + 0.82, 7.2 - i * 0.22, 0.28, 1.35);
    }
    addBox(g, mKioskDark, 0, Y_PLAZA * 0.65, 0, 5.2, Y_PLAZA * 1.1, 10.5);
    gPodium.add(g);
  }
  buildEscalatorCanopy(sx(112.5), 165.0, -0.58);
  buildEscalatorCanopy(sx(38.0), 164.0, 0.48);

  // =========================================================================
  // 2. MAIN ENTRANCE WAVE CANOPY, SIGNAGE & TICKETING PAVILIONS
  // =========================================================================
  if (far) {
    const canopyGeo = new T.SphereGeometry(1, 20, 10, 0, PI * 2, 0, PI * 0.44);
    canopyGeo.scale(25.2, 5.2, 10.6);
    const canopyMesh = new T.Mesh(canopyGeo, mCanopyPTFE);
    canopyMesh.position.set(CANOPY_X, Y_PLAZA + 7.4, CANOPY_Z);
    gEntrance.add(canopyMesh);
    for (const px of [-19.6, -12.4, -4.2, 4.2, 12.4, 19.6]) {
      const cone = new T.Mesh(new T.ConeGeometry(3.2, 2.6, 8), mCanopyPTFE);
      const u = px / 25.15;
      cone.position.set(CANOPY_X + px, Y_PLAZA + 11.4 + 2.0 * (1 - u * u), CANOPY_Z);
      gEntrance.add(cone);
    }
    addBox(gEntrance, mOceanBlue, CANOPY_X, Y_PLAZA + 14.4, CANOPY_Z + 9.8, 17.5, 4.2, 0.9);
  }

  for (const dx of [-23.1, 23.1]) {
    addCyl(gEntrance, mWavePier, CANOPY_X + dx, Y_PLAZA + 3.85, CANOPY_Z, 1.18, 7.7, 0, 0, true);
    addCyl(gEntrance, mSandstone, CANOPY_X + dx, Y_PLAZA + 0.35, CANOPY_Z, 2.05, 0.70, 0, 0, true);
  }
  for (const [ox, oz, h] of [
    [-12.2, -3.5, 10.6], [12.2, -3.5, 10.6],
    [-12.2, 4.2, 10.2], [12.2, 4.2, 10.2],
  ]) {
    addCyl(gEntrance, mSteelWhite, CANOPY_X + ox, Y_PLAZA + h * 0.5, CANOPY_Z + oz, 0.28, h, 0, 0, true);
  }

  addPoly(gEntrance, mSandstone, polyTicketWest, Y_PLAZA, 4.8);
  addPoly(gEntrance, mOceanBlue, polyTicketWest, Y_PLAZA + 4.8, 0.75);
  addPoly(gEntrance, mGreenRoof, polyTicketWest, Y_PLAZA + 5.55, 0.35);

  addPoly(gEntrance, mSandstone, polyTicketEast, Y_PLAZA, 4.8);
  addPoly(gEntrance, mOceanBlue, polyTicketEast, Y_PLAZA + 4.8, 0.75);
  addPoly(gEntrance, mGreenRoof, polyTicketEast, Y_PLAZA + 5.55, 0.35);

  addBox(gEntrance, mGlassCanopy, CANOPY_X, Y_PLAZA + 5.65, 94.8, 13.8, 0.16, 11.2);
  for (const gz of [89.6, 94.8, 100.0]) {
    addBox(gEntrance, mSteelWhite, CANOPY_X, Y_PLAZA + 5.45, gz, 14.2, 0.32, 0.32);
  }
  for (const gx of [sx(71.8), sx(84.4)]) {
    addBox(gEntrance, mFoliageA, gx, Y_PLAZA + 2.75, 94.8, 1.55, 5.5, 3.2);
  }

  // Entrance Forecourt Plaza oval mosaic fountain basin (entrance_2024_fountain.jpg)
  const ftnBase = new T.Mesh(new T.CylinderGeometry(7.2, 7.6, 0.68, far ? 16 : 32), mTealTrim);
  ftnBase.scale.set(1.22, 1.0, 0.86);
  ftnBase.position.set(PLAZA_X, Y_PLAZA + 0.34, PLAZA_Z - 2.0);
  gEntrance.add(ftnBase);
  const ftnWater = new T.Mesh(new T.CylinderGeometry(6.65, 6.65, 0.14, far ? 16 : 32), mLagoonWater);
  ftnWater.scale.set(1.22, 1.0, 0.86);
  ftnWater.position.set(PLAZA_X, Y_PLAZA + 0.64, PLAZA_Z - 2.0);
  gEntrance.add(ftnWater);

  // =========================================================================
  // 3. WATERFRONT RETAIL & PAVILION ARCADES (West & East OSM footprints)
  // =========================================================================
  addPoly(gArcades, mArcadeWall, polyWestArcade, Y_PLAZA, 6.4);
  addPoly(gArcades, mTealTrim, polyWestArcade, Y_PLAZA + 6.4, 0.55);
  addPoly(gArcades, mTaupeRoof, polyWestArcade, Y_PLAZA + 6.95, 0.25);

  const wDome = new T.Mesh(new T.SphereGeometry(5.1, far ? 14 : 28, far ? 8 : 16, 0, PI * 2, 0, PI * 0.55), mPearlDome);
  wDome.position.set(sx(104.5), Y_PLAZA + 6.8, 37.0);
  gArcades.add(wDome);
  addCyl(gArcades, mTealTrim, sx(104.5), Y_PLAZA + 6.65, 37.0, 5.25, 0.55);

  addPoly(gArcades, mArcadeWall, polyEastArcade, Y_PLAZA, 6.4);
  addPoly(gArcades, mOceanBlue, polyEastArcade, Y_PLAZA + 6.4, 0.55);
  addPoly(gArcades, mTaupeRoof, polyEastArcade, Y_PLAZA + 6.95, 0.25);

  addCyl(gArcades, mSandstoneWarm, sx(60.5), Y_PLAZA + 3.6, 56.2, 7.4, 7.2);
  addCyl(gArcades, mGreenRoof, sx(60.5), Y_PLAZA + 7.35, 56.2, 7.1, 0.35);

  const eDome = new T.Mesh(new T.SphereGeometry(4.5, far ? 14 : 26, far ? 8 : 14, 0, PI * 2, 0, PI * 0.55), mPearlDome);
  eDome.position.set(sx(35.5), Y_PLAZA + 6.8, 43.0);
  gArcades.add(eDome);
  addCyl(gArcades, mOceanBlue, sx(35.5), Y_PLAZA + 6.65, 43.0, 4.65, 0.55);

  // Ginger Grill Grand Circular Terracotta-Domed Pavilion (landsd_ortho_z19.png & wf_2021_02.jpg)
  addCyl(gArcades, mArcadeWall, sx(-3.0), Y_PLAZA + 3.5, 16.5, 9.2, 7.0);
  addCyl(gArcades, mTealTrim, sx(-3.0), Y_PLAZA + 7.1, 16.5, 9.5, 0.50);
  const gDome = new T.Mesh(new T.SphereGeometry(9.0, far ? 16 : 32, far ? 8 : 16, 0, PI * 2, 0, PI * 0.52), mTerracottaDome);
  gDome.scale.set(1.0, 0.72, 1.0);
  gDome.position.set(sx(-3.0), Y_PLAZA + 7.2, 16.5);
  gArcades.add(gDome);
  addCyl(gArcades, mGoldTrim, sx(-3.0), Y_PLAZA + 13.7, 16.5, 0.75, 1.1);

  for (const [kx, kz, kw, kd, ry] of [
    [sx(46.0), 22.0, 8.5, 6.2, -0.50],
    [sx(35.0), 17.5, 9.0, 6.5, -0.50],
    [sx(22.5), 11.0, 8.5, 6.0, -0.45],
  ]) {
    addBox(gArcades, mKioskDark, kx, Y_PLAZA + 2.1, kz, kw, 4.2, kd, ry);
    addBox(gArcades, mTealTrim, kx, Y_PLAZA + 4.3, kz, kw + 0.5, 0.25, kd + 0.5, ry);
  }

  // =========================================================================
  // 4. AQUA CITY LAGOON (way/96936294) — NOW SHINING IN ITS RECESSED BASIN!
  // =========================================================================
  addPoly(gLagoon, mLagoonFloor, polyLagoon, 2.72, 0.22);
  addPoly(gLagoon, mLagoonWater, polyLagoon, Y_WATER - 0.14, 0.16);

  const symOuter = new T.Mesh(new T.TorusGeometry(9.6, 0.85, 8, far ? 20 : 36), mRock);
  symOuter.rotation.x = PI / 2;
  symOuter.position.set(LAGOON_X, Y_WATER + 0.14, LAGOON_Z);
  gLagoon.add(symOuter);

  const symInner = new T.Mesh(new T.TorusGeometry(5.2, 0.65, 8, far ? 16 : 28), mSandstoneWarm);
  symInner.rotation.x = PI / 2;
  symInner.position.set(LAGOON_X, Y_WATER + 0.30, LAGOON_Z);
  gLagoon.add(symInner);

  addCyl(gLagoon, mKioskDark, LAGOON_X, Y_WATER + 0.26, LAGOON_Z, 2.2, 0.65);
  addBox(gLagoon, mRock, LAGOON_X + 18.0, Y_WATER - 0.04, LAGOON_Z + 5.0, 26.0, 0.24, 3.2, -0.30);
  addBox(gLagoon, mRock, LAGOON_X - 14.0, Y_WATER - 0.04, LAGOON_Z - 4.0, 20.0, 0.24, 3.0, -0.25);

  // =========================================================================
  // 5. GRAND AQUARIUM (海洋奇觀 · way/96936293)
  // =========================================================================
  addPoly(gAquarium, mTaupeHall, polyAquariumHall, Y_PLAZA, 16.4);
  addPoly(gAquarium, mTaupeRoof, polyAquariumHall, Y_PLAZA + 16.4, 0.45);
  // Subtle terraced mid-level green planter ledge along Grand Aquarium curved wall (wf_2021_05.jpg)
  addPoly(gAquarium, mGreenRoof, polyGrandAquarium, Y_PLAZA + 4.45, 0.25);

  addBox(gAquarium, mTaupeHall, sx(76.0), Y_PLAZA + 18.0, -84.0, 24.0, 2.8, 22.0, -0.58);
  addBox(gAquarium, mSolar, sx(93.0), Y_PLAZA + 17.15, -75.0, 22.0, 0.35, 16.0, -0.58);
  addBox(gAquarium, mSolar, sx(70.0), Y_PLAZA + 17.15, -96.0, 24.0, 0.35, 14.0, -0.58);
  addBox(gAquarium, mSolar, sx(58.0), Y_PLAZA + 17.15, -78.0, 16.0, 0.35, 12.0, -0.58);

  addPoly(gAquarium, mTaupeHall, polyGrandAquarium, Y_PLAZA, 4.4);

  // Covered translucent blue outdoor escalator climbing the west flank (aquacity.jpg)
  addBox(gAquarium, mTaupeHall, sx(105.0), Y_PLAZA + 5.2, -52.5, 4.4, 3.2, 22.0, 0.24, 0.46, 0);
  addBox(gAquarium, mEscalatorBlue, sx(105.0), Y_PLAZA + 7.2, -52.5, 4.6, 2.4, 22.2, 0.24, 0.46, 0);

  if (far) {
    const eggGeo = new T.SphereGeometry(10.8, 16, 12);
    eggGeo.scale(0.98, 1.38, 1.04);
    const egg = new T.Mesh(eggGeo, mAquariumGlass);
    egg.position.set(DOME_X, Y_PLAZA + 11.2, DOME_Z);
    gAquarium.add(egg);
    for (const [ry, yOff, r, tube] of [[-0.5, 11.0, 12.2, 1.5], [-0.2, 6.2, 12.6, 1.5]]) {
      const arc = new T.Mesh(new T.TorusGeometry(r, tube, 6, 16, PI * 1.1), mAquariumGold);
      arc.rotation.set(PI / 2 - 0.38, ry, 0.28);
      arc.position.set(DOME_X - 4.0, Y_PLAZA + yOff, DOME_Z + 1.5);
      gAquarium.add(arc);
    }
    addBox(gAquarium, mAquariumGold, DOME_X - 24.0, Y_PLAZA + 9.0, DOME_Z - 6.0, 26.0, 3.8, 2.6, -0.58);
    addBox(gAquarium, mAquariumGold, DOME_X - 20.0, Y_PLAZA + 4.4, DOME_Z - 3.5, 22.0, 3.2, 2.4, -0.58);
  }

  // =========================================================================
  // 6. APPLAUSE PAVILION (way/657693886) & SEA LIFE CAROUSEL (way/301326730)
  // =========================================================================
  addPoly(gPavCarousel, mApplauseWall, polyApplause, Y_WF, 9.5);
  addPoly(gPavCarousel, mApplauseRoof, polyApplause, Y_WF + 9.5, 1.4, 0.35);
  const appRidge = new T.Mesh(new T.CylinderGeometry(12.5, 12.5, 40.5, 12, 1, false, 0, PI), mApplauseRoof);
  appRidge.rotation.set(0, -0.54, PI / 2);
  appRidge.scale.set(0.28, 1.0, 1.0);
  appRidge.position.set(sx(-18.9), Y_WF + 10.6, -63.1);
  gPavCarousel.add(appRidge);

  addCyl(gPavCarousel, mTealTrim, CAROUSEL_X, Y_WF + 1.1, CAROUSEL_Z, 11.4, 2.2);
  addCyl(gPavCarousel, mSandstone, CAROUSEL_X, Y_WF + 2.35, CAROUSEL_Z, 10.6, 0.35);
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * PI / 4;
    addCyl(gPavCarousel, mGoldTrim, CAROUSEL_X + Math.cos(a) * 9.8, Y_WF + 5.2, CAROUSEL_Z + Math.sin(a) * 9.8, 0.24, 5.6);
  }
  addCyl(gPavCarousel, mArcadeLavender, CAROUSEL_X, Y_WF + 4.8, CAROUSEL_Z, 4.6, 4.6);
  addCyl(gPavCarousel, mGoldTrim, CAROUSEL_X, Y_WF + 7.9, CAROUSEL_Z, 11.7, 0.65);
  const cRoofTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#2292d4";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#f2f5f8";
    for (let i = 0; i < 8; i++) {
      const x0 = i * (w / 8);
      c.beginPath(); c.moveTo(x0, h); c.lineTo(x0 + w / 16, h * 0.22); c.lineTo(x0 + w / 8, h); c.closePath(); c.fill();
    }
    c.fillStyle = "#e6ba30";
    c.fillRect(0, h - 16, w, 16);
  });
  const mCarouselRoof = mat("#2a94d4", 0.48, cRoofTex ? { map: cRoofTex } : {});
  const cCone = new T.Mesh(new T.ConeGeometry(11.8, 5.8, 16), mCarouselRoof);
  cCone.position.set(CAROUSEL_X, Y_WF + 11.1, CAROUSEL_Z);
  gPavCarousel.add(cCone);
  addCyl(gPavCarousel, mOceanBlue, CAROUSEL_X, Y_WF + 14.4, CAROUSEL_Z, 0.65, 1.4);

  // =========================================================================
  // 7. CABLE CAR WATERFRONT STATION (way/92191878) & OLD HONG KONG CLOCK TOWER
  // =========================================================================
  const ccGroup = new T.Group();
  ccGroup.position.set(CC_X, Y_WF, CC_Z);
  ccGroup.rotation.y = -CC_AZ;
  gCableStation.add(ccGroup);

  addBox(ccGroup, mStationPink, 0, 4.4, 1.5, 42.0, 8.8, 25.0);
  addBox(ccGroup, mStationRoof, 0, 17.6, -0.5, 46.5, 1.6, 29.5);
  addBox(ccGroup, mSolar, 0, 18.6, 1.0, 34.0, 0.35, 20.0);

  addBox(ccGroup, mStationPink, -17.0, 12.8, 0.0, 8.4, 8.4, 24.5);
  addBox(ccGroup, mStationPink, 17.0, 12.8, 0.0, 8.4, 8.4, 24.5);
  addBox(ccGroup, mKioskDark, 0, 12.8, 8.5, 26.5, 8.4, 7.5);
  addBox(ccGroup, mPlazaDark, 0, 8.9, -2.5, 28.0, 0.55, 19.0);
  for (const bx of [-4.5, 4.5]) addBox(ccGroup, mStationRoof, bx, 13.0, -10.2, 0.85, 8.2, 1.2);
  addBox(ccGroup, mSteelTrussBlue, 0, 15.6, -11.2, 26.0, 0.65, 0.65);
  addBox(ccGroup, mSteelTrussBlue, 0, 12.4, -11.2, 26.0, 0.55, 0.55);

  for (const stx of [-16.2, 16.2]) {
    addBox(ccGroup, mStationPink, stx, 4.6, -14.2, 3.2, 0.7, 9.8, 0, 0.68, 0);
  }
  for (const [kx, kz] of [[-11.0, -15.5], [-3.8, -15.5], [3.8, -15.5], [11.0, -15.5], [-6.5, -22.0], [5.5, -22.0]]) {
    addBox(ccGroup, mVintageGreen, kx, 1.85, kz, 5.2, 3.7, 3.8);
    addBox(ccGroup, mSteelWhite, kx, 3.8, kz - 1.2, 5.6, 0.18, 2.2, 0, 0.25, 0);
  }

  // Old Hong Kong Clock Tower & Entrance Colonnade (way/783608765, cablecar_wf_2019.jpg)
  const TOWER_X = sx(-85.5), TOWER_Z = -2.0;
  addBox(gCableStation, mClockWhite, TOWER_X, Y_WF + 7.4, TOWER_Z, 4.6, 14.8, 4.6, -CC_AZ);
  const tCap = new T.Mesh(new T.ConeGeometry(3.6, 1.25, 4), mClockWhite);
  tCap.rotation.y = PI / 4 - CC_AZ;
  tCap.position.set(TOWER_X, Y_WF + 15.4, TOWER_Z);
  gCableStation.add(tCap);
  addBox(gCableStation, mVintageGreen, TOWER_X, Y_WF + 13.0, TOWER_Z, 3.4, 2.5, 4.72, -CC_AZ);
  addBox(gCableStation, mGlassWindow, TOWER_X, Y_WF + 8.0, TOWER_Z, 2.6, 5.2, 4.72, -CC_AZ);
  addBox(gCableStation, mKioskDark, TOWER_X + 5.5, Y_WF + 4.35, TOWER_Z + 1.4, 9.2, 0.55, 6.4, -CC_AZ);
  addBox(gCableStation, mClockWhite, TOWER_X + 5.5, Y_WF + 4.02, TOWER_Z + 1.4, 9.0, 0.16, 6.2, -CC_AZ);
  for (const [cx, cz] of [[2.2, -1.0], [5.6, -0.1], [8.8, 0.8], [2.2, 3.4], [5.6, 4.2], [8.8, 5.0]]) {
    addCyl(gCableStation, mClockWhite, TOWER_X + cx, Y_WF + 2.0, TOWER_Z + cz, 0.26, 4.0);
  }

  // =========================================================================
  // 8. CABLE CAR TOWERS, TWIN-LOOP HAUL ROPES, GONDOLAS & ORGANIC BRICK HILL
  // =========================================================================
  function buildPylon(parent, x, yBase, z, height, matTower, matRoller) {
    const g = new T.Group();
    g.position.set(x, yBase, z);
    g.rotation.y = -CC_AZ;
    const bHalf = 1.65, tHalf = 0.72;
    for (const sgnX of [-1, 1]) {
      for (const sgnZ of [-1, 1]) {
        const dx = (tHalf - bHalf) * sgnX, dz = (tHalf - bHalf) * sgnZ;
        const len = Math.hypot(dx, height, dz);
        const leg = new T.Mesh(new T.CylinderGeometry(0.14, 0.20, len, 6), matTower);
        leg.position.set((bHalf + tHalf) * 0.5 * sgnX, height * 0.5, (bHalf + tHalf) * 0.5 * sgnZ);
        leg.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(dx, height, dz).normalize());
        g.add(leg);
      }
    }
    const levels = Math.max(3, Math.floor(height / 3.6));
    for (let i = 1; i <= levels; i++) {
      const f = i / levels;
      const hw = bHalf + (tHalf - bHalf) * f;
      const y = f * height;
      addBox(g, matTower, 0, y, hw, hw * 2.0, 0.14, 0.14);
      addBox(g, matTower, 0, y, -hw, hw * 2.0, 0.14, 0.14);
      addBox(g, matTower, hw, y, 0, 0.14, 0.14, hw * 2.0);
      addBox(g, matTower, -hw, y, 0, 0.14, 0.14, hw * 2.0);
    }
    addBox(g, matTower, 0, height - 0.15, 0, 5.2, 0.55, 0.85);
    addBox(g, matTower, 0, height + 0.65, 0, 4.4, 0.35, 0.55);
    for (const rx of [-1.48, 1.48]) {
      addBox(g, matTower, rx, height + 0.05, 0, 0.42, 0.48, 4.4);
      for (let w = -1.6; w <= 1.65; w += 0.8) {
        addCyl(g, matRoller, rx, height + 0.05, w, 0.26, 0.18, 0, PI / 2, false);
      }
    }
    addBox(g, mPodiumWall, 0, 0.45, 0, 4.0, 0.9, 4.0);
    parent.add(g);
  }

  for (const [px, py, pz] of PYLON1_CENTERS) buildPylon(gCableStation, px, py, pz, 24.8, mPylonWhite, mSheaveOrange);
  for (const [px, py, pz] of PYLON2_CENTERS) buildPylon(gHillCable, px, py, pz, 21.4, mPylonOlive, mSheaveOrange);
  addBox(gHillCable, mPylonOlive, sx(-64.2), 41.2, -168.6, 11.4, 0.42, 0.42, -CC_AZ);

  function evalCable(track, spanIdx, t) {
    const a = track[spanIdx], b = track[spanIdx + 1];
    const sag = spanIdx === 0 ? 1.15 : 4.2;
    return new T.Vector3(
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t - 4 * sag * t * (1 - t),
      a[2] + (b[2] - a[2]) * t,
    );
  }

  for (const track of CABLE_TRACKS) {
    for (let sp = 0; sp < 2; sp++) {
      const segs = far ? 4 : 10;
      const pts = [];
      for (let i = 0; i <= segs; i++) pts.push(evalCable(track, sp, i / segs));
      const tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), far ? 8 : 20, 0.09, 5, false), mCableRope);
      (sp === 0 ? gCableStation : gHillCable).add(tube);
    }
  }

  const mGondolaRoofs = [
    mat("#cc242c", 0.36, { metalness: 0.14 }),
    mat("#e8b61a", 0.36, { metalness: 0.14 }),
    mat("#7e3ea8", 0.36, { metalness: 0.14 }),
    mat("#22947e", 0.36, { metalness: 0.14 }),
  ];

  const gondolaPlacements = [];
  const sampleFracs = [[0, 0.30], [0, 0.72], [1, 0.24], [1, 0.56], [1, 0.84]];
  for (let ti = 0; ti < 4; ti++) {
    for (let si = 0; si < sampleFracs.length; si++) {
      const [sp, baseT] = sampleFracs[si];
      const t = Math.max(0.14, Math.min(0.88, baseT + ((ti % 2) ? 0.08 : -0.05) + (ti >= 2 ? 0.03 : 0)));
      gondolaPlacements.push({ pos: evalCable(CABLE_TRACKS[ti], sp, t), sp, colorIdx: (ti + si) % 4 });
    }
  }

  if (far) {
    const farGondGeo = new T.SphereGeometry(0.95, 8, 6);
    farGondGeo.scale(1.0, 1.15, 1.0);
    for (const gp of gondolaPlacements) {
      const parent = gp.sp === 0 ? gCableStation : gHillCable;
      addCyl(parent, mSteelWhite, gp.pos.x, gp.pos.y - 0.8, gp.pos.z, 0.07, 1.5, 0, 0, false);
      const m = new T.Mesh(farGondGeo, mGondolaRoofs[gp.colorIdx]);
      m.position.set(gp.pos.x, gp.pos.y - 2.55, gp.pos.z);
      parent.add(m);
    }
  }

  // Organic contoured elliptical Brick Hill (Nam Long Shan) fore-slope spur — ZERO rectangular corners!
  // Smooth polar radial dome/ridge anchored cleanly under Cable Car Pylon Pair 2 ([-142, 27.6, -168])
  // and curving organically behind Grand Aquarium!
  const HILL_CX = sx(-18.0), HILL_CZ = -168.0, HILL_RX = 132.0, HILL_RZ = 56.0;
  function hillHeight(wx, wz) {
    const dx = (wx - HILL_CX) / HILL_RX;
    const dz = (wz - HILL_CZ) / HILL_RZ;
    const r2 = dx * dx + dz * dz;
    if (r2 >= 1.0) return 0.0;
    const falloff = (1.0 - r2) ** 1.35;
    // Slight ridge boost under Pylon Pair 2 so both olive towers sit solidly grounded at y~28m
    const px = (wx - sx(-64.2)) / 36.0;
    const pz = (wz + 168.6) / 26.0;
    const pBoost = 8.5 * Math.exp(-(px * px + pz * pz));
    const wave = 1.8 * Math.sin(wx * 0.045) * Math.cos(wz * 0.055) * falloff;
    return Math.max(0.0, (31.5 * falloff + pBoost * (1.0 - r2) + wave));
  }
  {
    const nRad = 12, nAng = 36;
    const posArr = [HILL_CX, hillHeight(HILL_CX, HILL_CZ), HILL_CZ];
    const idxArr = [];
    for (let ir = 1; ir <= nRad; ir++) {
      const fr = ir / nRad;
      for (let ia = 0; ia < nAng; ia++) {
        const a = (ia / nAng) * PI * 2;
        // Organic gentle scalloped mountain coastline contour
        const jitter = 1.0 + 0.06 * Math.sin(a * 3.0 + 0.5) + 0.04 * Math.cos(a * 5.0);
        const wx = HILL_CX + Math.cos(a) * HILL_RX * fr * jitter;
        const wz = HILL_CZ + Math.sin(a) * HILL_RZ * fr * jitter;
        const wy = ir === nRad ? 0.0 : hillHeight(wx, wz);
        posArr.push(wx, wy, wz);
      }
    }
    for (let ia = 0; ia < nAng; ia++) {
      const ian = (ia + 1) % nAng;
      idxArr.push(0, 1 + ian, 1 + ia);
    }
    for (let ir = 1; ir < nRad; ir++) {
      const r0 = 1 + (ir - 1) * nAng;
      const r1 = 1 + ir * nAng;
      for (let ia = 0; ia < nAng; ia++) {
        const ian = (ia + 1) % nAng;
        idxArr.push(r0 + ia, r0 + ian, r1 + ian);
        idxArr.push(r0 + ia, r1 + ian, r1 + ia);
      }
    }
    const hGeo = new T.BufferGeometry();
    hGeo.setAttribute("position", new T.Float32BufferAttribute(posArr, 3));
    hGeo.setIndex(idxArr);
    hGeo.computeVertexNormals();
    gHillCable.add(new T.Mesh(hGeo, mHillGreen));
  }

  // Subtropical tree clusters framing Waterfront Plaza, Lagoon banks & Brick Hill forested slope
  const foliageMats = [mFoliageA, mFoliageB, mFoliageC];
  const crownGeo = new T.IcosahedronGeometry(1.0, far ? 0 : 1);
  function addTree(parent, x, y, z, r, h) {
    addCyl(parent, mTrunk, x, y + h * 0.42, z, r * 0.14, h * 0.85, 0, 0, false);
    pushInst(parent, crownGeo, foliageMats[Math.floor(rand() * 3)], x, y + h, z, r, r * 0.76, r);
    if (!far) {
      pushInst(parent, crownGeo, foliageMats[Math.floor(rand() * 3)], x + r * 0.42, y + h * 0.88, z - r * 0.25, r * 0.68, r * 0.58, r * 0.68);
      pushInst(parent, crownGeo, foliageMats[Math.floor(rand() * 3)], x - r * 0.36, y + h * 0.84, z + r * 0.34, r * 0.62, r * 0.54, r * 0.62);
    }
  }

  const treeSpecs = [
    [sx(110), Y_PLAZA, 134, 3.4, 5.2], [sx(112), Y_PLAZA, 118, 3.2, 5.0],
    [sx(41), Y_PLAZA, 132, 3.6, 5.4], [sx(43), Y_PLAZA, 118, 3.0, 4.8],
    [sx(42), Y_PLAZA, 95, 3.2, 4.6], [sx(108), Y_PLAZA, 94, 3.0, 4.6],
    [sx(82), Y_PLAZA, 62, 2.8, 4.5], [sx(70), Y_PLAZA, 44, 2.6, 4.2],
    [sx(12), Y_PLAZA, -4, 3.4, 5.0], [sx(-14), Y_WF, -14, 3.8, 5.4],
    [sx(-44), Y_WF, -22, 4.2, 5.8], [sx(-58), Y_WF, -44, 4.6, 6.2],
    [sx(-86), Y_WF, -52, 4.0, 5.6], [sx(-48), Y_WF, -78, 4.4, 6.0],
    [sx(28), Y_PLAZA, -82, 3.8, 5.5], [sx(10), Y_PLAZA, -78, 3.6, 5.2],
    [sx(-64), Y_WF, 12, 4.0, 5.8], [sx(-126), Y_WF, -32, 4.2, 6.0],
  ];
  for (const [tx, ty, tz, r, h] of treeSpecs) addTree(gHillCable, tx, ty, tz, r, h);

  // Lush hillside forest tree canopy clusters dotting Brick Hill (keeping the Seahorse clearing open!)
  const hillTrees = [
    [sx(45), -148], [sx(25), -156], [sx(65), -142], [sx(-38), -145],
    [sx(-55), -152], [sx(-88), -158], [sx(-102), -146], [sx(12), -176],
    [sx(-22), -182], [sx(-48), -186], [sx(48), -172], [sx(-82), -180],
    [sx(82), -154], [sx(-115), -162],
  ];
  for (const [hx, hz] of hillTrees) {
    const hy = hillHeight(hx, hz);
    if (hy > 2.0) addTree(gHillCable, hx, hy - 0.8, hz, 5.2 + rand() * 2.5, 5.5 + rand() * 2.0);
  }

  // =========================================================================
  // 9. CLOSE-UP & VIEWER DETAILS
  // =========================================================================
  const sharedMats = {
    mCanopyPTFE, mSteelWhite, mSteelTrussBlue, mSteelDark, mSandstone, mSandstoneWarm,
    mOceanBlue, mTealTrim, mArcadeWall, mArcadeLavender, mAquariumGlass, mAquariumGold,
    mEscalatorBlue, mLagoonWater, mRock, mClockWhite, mVintageGreen, mGlassWindow,
    mGlassCanopy, mGoldTrim, mGondolaRoofs, mFoliageA, mFoliageB, mFoliageC, mTrunk,
    mKioskDark, mUmbrellaBlue, mStationPink, mPylonWhite, mPodiumWall, mPearlDome, mTerracottaDome,
  };

  if (!far && typeof window.buildOceanParkCloseDetails === "function") {
    window.buildOceanParkCloseDetails({
      T, root, hk, rand,
      groups: { gEntrance, gArcades, gAquarium, gPavCarousel, gCableStation, gPodium, gLagoon, gHillCable, gNight },
      mats: sharedMats,
      helpers: { addBox, addCyl, pushInst, sx, hillHeight },
      geom: {
        Y_PLAZA, Y_WATER, Y_WF, CANOPY_X, CANOPY_Z, PLAZA_X, PLAZA_Z,
        DOME_X, DOME_Z, LAGOON_X, LAGOON_Z, CAROUSEL_X, CAROUSEL_Z,
        CC_X, CC_Z, CC_AZ, CABLE_TRACKS, PYLON1_CENTERS, PYLON2_CENTERS,
        gondolaPlacements, evalCable,
      },
    });
  }

  flushBatches();
  hk.finish();

  // =========================================================================
  // 10. VIEWER CAMERAS (8 curated architectural viewpoints)
  // =========================================================================
  root.userData.detailViews = {
    entrance: {
      target: [CANOPY_X, Y_PLAZA + 6.9, CANOPY_Z - 2.0],
      theta: 0.02, phi: 1.46,
      distance: 40.5, fieldOfView: 48,
      mobile: { distance: 54, fieldOfView: 52 },
      note: "正門入口廣場 · 六峰張拉膜波浪雨篷、海獅招牌、藍白海馬碑、雙海馬雕塑與透視海洋奇觀",
    },
    aquarium: {
      target: [DOME_X - 13.0, Y_PLAZA + 10.2, DOME_Z + 2.0],
      theta: -0.58, phi: 1.40,
      distance: 70, fieldOfView: 46,
      mobile: { distance: 84, fieldOfView: 50 },
      note: "海洋奇觀 · 240 片多面鈷藍玻璃蛋形穹頂、金色波浪鰭翼與碧藍夢幻水都人工湖",
    },
    lagoon: {
      target: [LAGOON_X - 4.0, Y_PLAZA + 4.0, LAGOON_Z + 8.0],
      theta: -0.78, phi: 1.18,
      distance: 118, fieldOfView: 46,
      mobile: { distance: 138, fieldOfView: 50 },
      note: "夢幻水都人工湖 · 中央噴泉水幕環、遙控船燈塔灣、海濱禮品廊與海洋奇觀全景",
    },
    cablecar: {
      target: [CC_X + 10.0, Y_WF + 11.5, CC_Z - 24.0],
      theta: -2.62, phi: 1.37,
      distance: 84, fieldOfView: 46,
      mobile: { distance: 98, fieldOfView: 50 },
      note: "登山纜車海濱樂園站 · 雙迴路發車大堂、老大街鐘樓、環迴水世界、白色纜塔與彩色吊廂",
    },
    plaza: {
      target: [PLAZA_X + 2.0, Y_PLAZA + 3.2, PLAZA_Z - 5.0],
      theta: 0.42, phi: 1.44,
      distance: 42, fieldOfView: 48,
      mobile: { distance: 52, fieldOfView: 52 },
      note: "圓形入口廣場 · 彩色馬賽克海魚噴泉、海馬標誌碑與階梯扶手電梯雨篷",
    },
    arcades: {
      target: [sx(54.0), Y_PLAZA + 5.2, 30.0],
      theta: -2.42, phi: 1.40,
      distance: 62, fieldOfView: 50,
      mobile: { distance: 76, fieldOfView: 54 },
      note: "海濱禮品廊與夢幻水都大道 · 海濱禮品廊、珠白圓穹館、爐炭燒紅瓦穹頂與湖畔小食亭",
    },
    aerial: {
      target: [sx(16.0), 10.0, 8.0],
      theta: 0.44, phi: 1.02,
      span: 235, frameWidth: 335,
      mobile: { span: 310, frameWidth: 245 },
      note: "香港海洋公園海濱樂園鳥瞰 · 正門雨篷、碧藍人工湖、海洋奇觀、登山纜車站與南朗山海馬標誌",
    },
    night: {
      target: [LAGOON_X + 10.0, Y_PLAZA + 9.0, LAGOON_Z - 14.0],
      theta: -0.58, phi: 1.34,
      distance: 92, fieldOfView: 46,
      exposure: 0.80,
      lightScale: [0.24, 0.28, 0.44],
      note: "夢幻水都夜景 · 海洋奇觀藍光蛋穹、金色波浪光帶、人工湖水幕噴泉環與纜車燈影",
    },
  };

  root.userData.setPreviewView = function setPreviewView(id) {
    const isNight = id === "night";
    gNight.visible = isNight;
    hk.strength.value = isNight ? 0.15 : 1.0;
    mAquariumGlass.emissive.setHex(isNight ? 0x1874e6 : 0x000000);
    mAquariumGlass.emissiveIntensity = isNight ? 0.72 : 0.0;
    mAquariumGold.emissive.setHex(isNight ? 0xc88218 : 0x000000);
    mAquariumGold.emissiveIntensity = isNight ? 0.34 : 0.0;
    mCanopyPTFE.emissive.setHex(isNight ? 0x5c8ad0 : 0x000000);
    mCanopyPTFE.emissiveIntensity = isNight ? 0.28 : 0.0;
    mLagoonWater.emissive.setHex(isNight ? 0x168ca8 : 0x000000);
    mLagoonWater.emissiveIntensity = isNight ? 0.48 : 0.0;
    mGlassWindow.emissive.setHex(isNight ? 0xffcb78 : 0x000000);
    mGlassWindow.emissiveIntensity = isNight ? 0.55 : 0.0;
  };

  return root;
};
