/* Ngong Ping 360 (昂坪 360 · Ngong Ping Cable Car Terminal & Ngong Ping Village)
 * Lantau Island, Hong Kong. Opened 18 September 2006.
 * Architects: Aedas | Civil/Structural/MEP: Arup | Bi-Cable Ropeway: Leitner Ropeways.
 * Coordinates: [113.90188, 22.25638], heading = 25.23 deg:
 *   -Z = 25.23 deg NNE (exact Ngong Ping Cable Car Terminal & bi-cable ropeway axis toward Tower 7 / Nei Lak Shan)
 *   +Z = 205.23 deg SSW (open hillside / Ngong Ping Road side)
 *   +X = 115.23 deg ESE (Stupa Square -> Village Entry Plaza -> Arched Footbridge -> Main Street -> SE Archway)
 *   -X = 295.23 deg WNW (Cable Car Terminal & western mountain spur)
 * Zero overlap with neighbours `tian` (84+ m ESE clear) and `po-lin` (390+ m E clear).
 * Elevation datum:
 *   y = 0.0 m : lower hillside ravine & Tower 7 footing base / Terminal service basement foot
 *   y = 3.2 m : Ngong Ping Village cobbled promenade, Stupa Square base & Entry Plaza (~437 mPD)
 *   y = 4.3 m : Ngong Ping Cable Car Terminal upper terrace & Blessing Drums landing
 */
window.buildNgongPing360 = function buildNgongPing360(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "ngong_ping_360_root";
  const far = detail === "map";
  const hk = window.makeHKFinishes(root, detail);
  const PI = Math.PI, TAU = 2 * PI;

  const Y_PLAZA = 3.2;
  const Y_TERM = 4.3;
  const CX_TERM = -43.1;
  const LANE_W = -46.8; // Outbound west cable lane (m)
  const LANE_E = -39.4; // Inbound east cable lane (m)
  const Z_PORTAL = 1.0;
  const Z_TOWER = -88.0;
  const Z_FAR_CABLE = -114.0;

  // Deterministic PRNG
  let seed = 20060918;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);

  function mkGroup(name, parent = root) {
    const g = new T.Group();
    g.name = name;
    parent.add(g);
    return g;
  }

  // Clickable architectural groups
  const gTerminal = mkGroup("np360_cable_car_terminal");
  const gCableway = mkGroup("np360_cableway_and_tower");
  const gStupa = mkGroup("np360_stupa_square_and_drums");
  const gVillageWest = mkGroup("np360_village_plaza_and_bridge");
  const gVillageMain = mkGroup("np360_village_main_street");
  const gBodhi = mkGroup("np360_bodhi_shrine_and_discovery");
  const gArchway = mkGroup("np360_village_archway");

  // Non-clickable scenery groups (registered in landmark.json scenery)
  const gTerrain = mkGroup("np360_plateau_terrain");
  const gPlanting = mkGroup("np360_planting");
  const gNight = mkGroup("np360_night");
  gNight.visible = false;

  // Shared instanced geometry batching for lean draw calls
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 12);
  const unitCyl8 = new T.CylinderGeometry(1, 1, 1, 8);
  const unitSphere = new T.IcosahedronGeometry(1, far ? 0 : 1);
  const dummy = new T.Object3D();
  dummy.rotation.order = "YXZ";
  const batches = new Map();

  function pushInst(parent, geo, mat, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
    const key = parent.uuid + "|" + geo.uuid + "|" + mat.uuid;
    let b = batches.get(key);
    if (!b) { b = { parent, geo, mat, mats: [] }; batches.set(key, b); }
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    b.mats.push(dummy.matrix.clone());
  }

  function addBox(parent, mat, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) {
    pushInst(parent, unitBox, mat, x, y, z, w, h, d, rx, ry, rz);
  }

  function addCyl(parent, mat, x, y, z, r, h, rx = 0, rz = 0, hiRes = true) {
    pushInst(parent, hiRes && !far ? unitCyl : unitCyl8, mat, x, y, z, r, h, r, rx, 0, rz);
  }

  const _up = new T.Vector3(0, 1, 0);
  const _dir = new T.Vector3();
  const _mid = new T.Vector3();
  const _q = new T.Quaternion();
  const _s = new T.Vector3();
  function addStrut(parent, mat, p0, p1, r, square = false) {
    const a = p0.isVector3 ? p0 : new T.Vector3(...p0);
    const b = p1.isVector3 ? p1 : new T.Vector3(...p1);
    _dir.subVectors(b, a);
    const len = _dir.length();
    if (len < 0.005) return;
    _mid.addVectors(a, b).multiplyScalar(0.5);
    _q.setFromUnitVectors(_up, _dir.clone().divideScalar(len));
    const geo = square ? unitBox : unitCyl8;
    const key = parent.uuid + "|" + geo.uuid + "|" + mat.uuid;
    let bucket = batches.get(key);
    if (!bucket) { bucket = { parent, geo, mat, mats: [] }; batches.set(key, bucket); }
    const m4 = new T.Matrix4().compose(_mid, _q, _s.set(square ? r * 2 : r, len, square ? r * 2 : r));
    bucket.mats.push(m4);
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

  function extrudePoly(pts, yBase, height, bevel = 0) {
    const sh = new T.Shape();
    sh.moveTo(pts[0][0], -pts[0][1]);
    for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], -pts[i][1]);
    sh.closePath();
    const g = new T.ExtrudeGeometry(sh, {
      depth: height,
      bevelEnabled: bevel > 0,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: bevel > 0 ? 1 : 0,
    });
    g.rotateX(-PI / 2);
    g.translate(0, yBase, 0);
    return g;
  }

  function addPoly(parent, mat, pts, yBase, height, bevel = 0) {
    const m = new T.Mesh(extrudePoly(pts, yBase, height, bevel), mat);
    parent.add(m);
    return m;
  }

  // -------------------------------------------------------------------------
  // PROCEDURAL TEXTURES & MATERIALS (verified from 2017-2024 Ngong Ping photos)
  // -------------------------------------------------------------------------
  function mkTex(w, h, draw, repX = 1, repY = 1) {
    if (far) return null;
    const t = hk.canvas(w, h, draw);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(repX, repY);
    return t;
  }

  // Interlocking warm granite fan/cobblestone pavers (term_2018.jpg, village_2024_12.jpg)
  const cobbleTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#c7b698";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 10) {
      const off = ((y / 10) % 2) * 10;
      for (let x = -20; x < w + 20; x += 20) {
        const d = (rand() - 0.5) * 26;
        const warm = rand() > 0.35;
        c.fillStyle = warm
          ? `rgb(${Math.round(202 + d)},${Math.round(184 + d)},${Math.round(150 + d)})`
          : `rgb(${Math.round(176 + d)},${Math.round(172 + d)},${Math.round(164 + d)})`;
        c.fillRect(x + off + 1, y + 1, 18, 8);
      }
    }
    c.strokeStyle = "rgba(84,74,62,0.28)";
    c.lineWidth = 1;
    for (let y = 0; y <= h; y += 10) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  }, 24, 24);

  // Flagstone random slate pavers for Bodhi Tree Courtyard & Terminal arcade (bodhi_2023_02.jpg, term_2024_2.jpg)
  const flagstoneTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#8a8278";
    c.fillRect(0, 0, w, h);
    for (let j = 0; j < 8; j++) {
      for (let i = 0; i < 8; i++) {
        const x = i * 32 + (j % 2 ? 12 : 0), y = j * 32;
        const d = (rand() - 0.5) * 32;
        c.fillStyle = `rgb(${Math.round(186 + d)},${Math.round(166 + d)},${Math.round(138 + d)})`;
        c.beginPath();
        c.moveTo(x + 2, y + 3);
        c.lineTo(x + 28, y + 2 + rand() * 4);
        c.lineTo(x + 30 - rand() * 3, y + 28);
        c.lineTo(x + 3, y + 29 - rand() * 3);
        c.closePath();
        c.fill();
      }
    }
  }, 8, 8);

  // Traditional Chinese grey barrel roof tiles (village_buddha_view.jpg)
  const greyTileTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#4c5156";
    c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      const g = c.createLinearGradient(x, 0, x + 16, 0);
      g.addColorStop(0.0, "#2f3338");
      g.addColorStop(0.35, "#686e74");
      g.addColorStop(0.68, "#565c62");
      g.addColorStop(1.0, "#2b2f33");
      c.fillStyle = g;
      c.fillRect(x, 0, 16, h);
    }
    c.fillStyle = "rgba(25,28,32,0.34)";
    for (let y = 0; y < h; y += 20) c.fillRect(0, y, w, 2);
  }, 6, 4);

  // Golden-orange glazed ceramic Chinese roof tiles (Walking with Buddha & Discovery Centre, bodhi_2023_02.jpg)
  const goldTileTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#cf7d1e";
    c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      const g = c.createLinearGradient(x, 0, x + 16, 0);
      g.addColorStop(0.0, "#8f4e0e");
      g.addColorStop(0.38, "#f0a938");
      g.addColorStop(0.70, "#d88722");
      g.addColorStop(1.0, "#85480c");
      c.fillStyle = g;
      c.fillRect(x, 0, 16, h);
    }
    c.fillStyle = "rgba(95,46,8,0.30)";
    for (let y = 0; y < h; y += 20) c.fillRect(0, y, w, 2);
  }, 5, 4);

  // Terminal dark bronze-sage standing-seam metal roof (landsd_aerial.png & hk2017_183.jpg)
  const seamRoofTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#7a8274";
    c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      c.fillStyle = "#8a9183";
      c.fillRect(x + 2, 0, 12, h);
      c.fillStyle = "#4e544b";
      c.fillRect(x, 0, 2, h);
      c.fillStyle = "#9da496";
      c.fillRect(x + 2, 0, 1, h);
    }
  }, 8, 2);

  // Vertical bamboo-slat louvre screen on Terminal east bays (hk2017_183.jpg, term_2018.jpg)
  const bambooTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#2b251d";
    c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 8) {
      const d = Math.round((rand() - 0.5) * 18);
      c.fillStyle = `rgb(${182 + d},${158 + d},${116 + d})`;
      c.fillRect(x + 1, 0, 5, h);
      c.fillStyle = "rgba(90,72,46,0.35)";
      for (let y = 24; y < h; y += 48) c.fillRect(x + 1, y, 5, 2);
    }
  }, 3, 2);

  const mat = (color, roughness = 0.76, extra = {}) => new T.MeshStandardMaterial({ color, roughness, ...extra });

  const mWhitePlaster = mat("#ecebe4", 0.78);
  const mCreamWall = mat("#e3dfd3", 0.80);
  const mGranite = mat("#bcbab2", 0.82);
  const mGraniteDark = mat("#7b7d7c", 0.84);
  const mCobble = mat("#c8b698", 0.86, cobbleTex ? { map: cobbleTex } : {});
  const mFlagstone = mat("#baa78c", 0.86, flagstoneTex ? { map: flagstoneTex } : {});
  const mGreyTile = mat("#52575d", 0.68, greyTileTex ? { map: greyTileTex } : {});
  const mGoldTile = mat("#d88824", 0.44, { metalness: 0.10, ...(goldTileTex ? { map: goldTileTex } : {}) });
  const mTermRoof = mat("#767d71", 0.48, { metalness: 0.34, ...(seamRoofTex ? { map: seamRoofTex } : {}) });
  const mTermSoffit = mat("#424644", 0.62, { metalness: 0.32 });
  const mSteelGalv = mat("#959c9f", 0.42, { metalness: 0.64 });
  const mSteelDark = mat("#363c42", 0.44, { metalness: 0.68 });
  const mBullwheelRed = mat("#c8362a", 0.42, { metalness: 0.25 });
  const mCableRope = mat("#23272c", 0.38, { metalness: 0.78 });
  const mBamboo = mat("#b49a70", 0.72, bambooTex ? { map: bambooTex } : {});
  const mTimberDark = mat("#49372c", 0.74);
  const mArchLintel = mat("#533e33", 0.70);
  const mWwbRose = mat("#aa4d45", 0.76);
  const mSlateWall = mat("#464e54", 0.78);
  const mDiscoveryBlue = mat("#34507a", 0.64);
  const mDrumCrimson = mat("#b82222", 0.48, { metalness: 0.08 });
  const mDrumHead = mat("#f2ece0", 0.72);
  const mGoldMetal = mat("#d9a938", 0.34, { metalness: 0.56 });
  const mGlassShop = mat("#294256", 0.18, { metalness: 0.26 });
  const mGlassCabin = mat("#4a708c", 0.14, { metalness: 0.24, transparent: true, opacity: 0.62, side: T.DoubleSide });
  const mCrystalFloor = mat("#48d4c8", 0.12, { metalness: 0.18, transparent: true, opacity: 0.68, side: T.DoubleSide });
  const mCabinSilver = mat("#cfd5da", 0.34, { metalness: 0.62 });
  const mCabinBlue = mat("#1d4e96", 0.38, { metalness: 0.34 });
  const mCabinChamp = mat("#c6b694", 0.40, { metalness: 0.38 });
  const mShopGlow = mat("#ffdfa6", 0.50, { emissive: new T.Color("#d99a44"), emissiveIntensity: 0.34 });
  const mHillGreen = mat("#3d612e", 0.95);
  const mHillDark = mat("#2e4d23", 0.96);
  const mSlopeStone = mat("#7b786e", 0.90);
  const mBark = mat("#6e6254", 0.92);
  const mFoliageA = mat("#36612a", 0.92);
  const mFoliageB = mat("#4d7a36", 0.92);
  const mFoliageC = mat("#2b4f21", 0.92);
  const mUmbrellaGreen = mat("#1e6b4c", 0.68, { side: T.DoubleSide });
  const mUmbrellaBurg = mat("#8a2838", 0.68, { side: T.DoubleSide });
  const mBannerRed = mat("#cb2824", 0.62, { side: T.DoubleSide });
  const mLanternRed = mat("#d82c1e", 0.52);

  hk.glass("np360_shop_glass", mGlassShop, 0.26, 12, 2.4);
  hk.glass("np360_cabin_glass", mGlassCabin, 0.28, 18, 1.8);
  hk.satin(mCabinSilver, 0.24);
  hk.satin(mTermRoof, 0.18);
  hk.masonry(mGranite, 1.2, 0.6, 1);

  // =========================================================================
  // 1. EXACT 1:1 OPENSTREETMAP POLYGONS (Origin 113.90188,22.25638, h=25.23)
  // =========================================================================
  const polyVillageSite = [
    [-21.26, -14.57], [-14.45, -4.85], [-0.92, 16.46], [4.16, 23.47], [6.23, 26.11],
    [34.53, -19.5], [44.75, -24.99], [51.25, -26.42], [56.89, -40.27], [64.28, -37.45],
    [66.65, -31.66], [111.35, -15.14], [125.59, -9.88], [184.02, 22.64], [210.97, 9.57],
    [207.76, 0.24], [214.91, -9.91], [150.18, -40.36], [159.01, -57.36], [117.76, -78.91],
    [94.82, -70.39], [9.83, -83.76], [2.43, -83.42], [-4.78, -79.15], [-42.27, -15.43],
  ];
  const polyCrescent = [
    [-22.2, -40.33], [-0.34, -70.95], [8.99, -75.23], [49.72, -69.14],
    [47.32, -58.45], [12.54, -64.04], [5.86, -60.73], [-11.0, -34.68],
  ];
  const polyLinong = [[11.76, -28.94], [5.77, -20.46], [15.39, -13.73], [21.38, -22.21]];
  const polyShops9_10 = [[35.88, -48.33], [19.12, -36.97], [24.55, -29.0], [41.31, -40.37]];
  const polyWwb = [
    [61.3, -55.96], [62.78, -65.54], [85.52, -61.84], [103.65, -63.4], [113.33, -69.34],
    [120.93, -70.84], [135.32, -62.65], [128.33, -48.98], [118.39, -51.5], [113.48, -49.25],
    [110.44, -43.09], [100.24, -45.43], [97.26, -40.81], [82.52, -42.5], [83.01, -45.25],
    [75.94, -46.42], [76.59, -52.63],
  ];
  const polyMotion = [
    [136.89, -65.7], [156.06, -55.99], [147.49, -39.29], [155.04, -35.88], [151.03, -26.72],
    [147.44, -20.67], [139.44, -24.61], [140.32, -26.17], [132.27, -30.44], [131.07, -28.48],
    [120.93, -32.65], [127.29, -44.07], [125.75, -44.63], [128.33, -48.98], [135.32, -62.65],
  ];
  const polyShops11_13 = [[70.3, -38.94], [111.0, -24.84], [109.05, -20.57], [104.68, -18.71], [67.78, -31.97]];
  const polyShops14_15 = [[119.73, -20.78], [141.14, -14.18], [138.94, -7.38], [120.71, -13.95], [118.6, -19.57]];
  const polyShops16_17 = [[147.42, 0.57], [151.8, -7.34], [168.08, 1.6], [163.7, 9.51]];
  const polyShops18_19 = [[168.7, 12.93], [172.16, 6.19], [183.75, 12.09], [180.29, 18.83]];
  const polyShops22_24 = [[151.03, -26.72], [155.04, -35.88], [181.87, -24.3], [176.74, -12.59], [168.52, -16.14], [169.63, -18.68]];
  const polyShops20_21 = [[182.36, -8.33], [187.13, -19.15], [204.09, -11.75], [199.3, -0.93]];

  // =========================================================================
  // 2. PLATEAU TERRAIN, COBBLED PROMENADE & LANTAU HILLSIDE SPUR (Scenery)
  // =========================================================================
  // Main Ngong Ping Village cobbled plaza slab (y = 0..Y_PLAZA)
  addPoly(gTerrain, mCobble, polyVillageSite, Y_PLAZA - 0.35, 0.35);
  addPoly(gTerrain, mSlopeStone, polyVillageSite, 0.0, Y_PLAZA - 0.35);

  // Terminal Entry Terrace (elevated to Y_TERM = 4.3m, extends cleanly to full back edge of granite steps!)
  const polyTermTerrace = [
    [-78.0, -3.5], [-28.0, -3.5], [-21.0, -10.8], [-11.8, -10.6], [-15.4, 4.4],
    [-14.0, 26.0], [-22.0, 56.0], [-46.0, 62.0], [-68.0, 57.0], [-78.0, 36.0],
  ];
  addPoly(gTerrain, mCobble, polyTermTerrace, Y_TERM - 0.30, 0.30);
  addPoly(gTerrain, mSlopeStone, polyTermTerrace, 0.0, Y_TERM - 0.30);

  // Broad 6-tread granite steps descending from Terminal Terrace (Y_TERM=4.3) to Entry Plaza (Y_PLAZA=3.2)
  // Verified from hk2017_329.jpg (sweeping granite steps flanked by Blessing Drums!)
  for (let i = 0; i < 6; i++) {
    const sy = Y_PLAZA + (i + 0.5) * ((Y_TERM - Y_PLAZA) / 6);
    const sx = -11.4 - i * 0.42;
    addBox(gStupa, i % 2 === 0 ? mGranite : mGraniteDark, sx, sy, -3.2, 0.50, (Y_TERM - Y_PLAZA) / 6 + 0.04, 15.2, -0.24);
  }
  // Curved granite ramp/connector linking Terminal north bay to Village Entry Plaza
  const polyConnWalk = [
    [-28.0, -3.0], [-14.0, -3.0], [-5.0, -18.0], [-18.0, -30.0], [-27.0, -20.0],
  ];
  addPoly(gTerrain, mCobble, polyConnWalk, Y_PLAZA - 0.25, 0.25);
  addPoly(gTerrain, mSlopeStone, polyConnWalk, 0.0, Y_PLAZA - 0.25);

  // Bodhi Tree Flagstone Courtyard overlay (bodhi_2023_02.jpg warm irregular flagstone!)
  const polyBodhiCourt = [
    [104.0, -45.0], [124.0, -52.0], [134.0, -33.0], [116.0, -24.0], [104.0, -32.0],
  ];
  addPoly(gTerrain, mFlagstone, polyBodhiCourt, Y_PLAZA - 0.04, 0.07);

  // Lush organic hillside green berms hugging the north ravine & Tower 7 ridge (all y >= 0.0!)
  function buildHillMound(cx, cz, rx, rz, peakH, matUse) {
    const nRad = far ? 4 : 7, nAng = far ? 14 : 24;
    const pos = [cx, peakH, cz], idx = [];
    for (let ir = 1; ir <= nRad; ir++) {
      const fr = ir / nRad;
      const h = ir === nRad ? 0.0 : peakH * Math.pow(Math.cos(fr * PI * 0.5), 1.35);
      for (let ia = 0; ia < nAng; ia++) {
        const a = (ia / nAng) * TAU;
        const j = 1.0 + 0.09 * Math.sin(a * 3 + cx * 0.07) + 0.06 * Math.cos(a * 5 + cz * 0.05);
        pos.push(cx + Math.cos(a) * rx * fr * j, h, cz + Math.sin(a) * rz * fr * j);
      }
    }
    for (let ia = 0; ia < nAng; ia++) idx.push(0, 1 + ((ia + 1) % nAng), 1 + ia);
    for (let ir = 1; ir < nRad; ir++) {
      const r0 = 1 + (ir - 1) * nAng, r1 = 1 + ir * nAng;
      for (let ia = 0; ia < nAng; ia++) {
        const ian = (ia + 1) % nAng;
        idx.push(r0 + ia, r0 + ian, r1 + ian, r0 + ia, r1 + ian, r1 + ia);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    gTerrain.add(new T.Mesh(g, matUse));
  }
  // Tower 7 forested mountain spur (y=0 base, lush slopes hugging Terminal NNE drop-off & Tower 7!)
  buildHillMound(CX_TERM, Z_TOWER, 38.0, 30.0, 3.0, mHillGreen);
  buildHillMound(CX_TERM - 10.0, -48.0, 34.0, 32.0, 2.8, mHillDark);
  buildHillMound(CX_TERM + 16.0, -44.0, 26.0, 28.0, 2.5, mHillGreen);
  buildHillMound(CX_TERM, -14.0, 32.0, 22.0, 2.9, mHillDark);
  // Green hillside skirt behind Crescent Village & Walking with Buddha (north side)
  buildHillMound(60.0, -78.0, 56.0, 18.0, 4.2, mHillDark);
  buildHillMound(142.0, -68.0, 44.0, 16.0, 4.0, mHillGreen);

  // =========================================================================
  // 3. NGONG PING CABLE CAR TERMINAL (昂坪纜車站, OSM way/103947139)
  //    Verified from hk2017_329.jpg, hk2017_183.jpg, term_2018.jpg, term_station.jpg, term_2023_12.jpg
  // =========================================================================
  const T_LEFT = -55.2, T_RIGHT = -31.0; // Main hall X span = 24.2m (center -43.1)
  const T_FRONT = 1.0, T_BACK = 53.6;    // Main hall Z span = 52.6m
  const T_EAVE = Y_TERM + 11.4;          // 15.7m
  const T_RIDGE = Y_TERM + 13.4;         // 17.7m

  // 3a. Lower-ground hillside service basement under NNE portal bay (term_station.jpg!)
  addBox(gTerminal, mWhitePlaster, CX_TERM, Y_TERM * 0.5, T_FRONT + 2.8, 23.6, Y_TERM, 5.4);
  // Signature Chinese grey-tiled eave skirt right under the portal deck (slopes downward toward -Z!)
  addBox(gTerminal, mGreyTile, CX_TERM, Y_TERM - 0.25, T_FRONT - 0.6, 25.0, 0.28, 2.2, 0, -0.28, 0);
  addBox(gTerminal, mTimberDark, CX_TERM, Y_TERM - 0.50, T_FRONT - 0.2, 24.8, 0.22, 1.4);
  // Lower basement dark-framed service windows
  for (let i = -3; i <= 3; i++) {
    addBox(gTerminal, mGlassShop, CX_TERM + i * 3.1, Y_TERM * 0.56, T_FRONT + 0.05, 1.4, 1.15, 0.16);
  }

  // 3b. Main Cable Car Boarding Platform Deck & Back Wall (hollow open NNE departure bay!)
  addBox(gTerminal, mGranite, CX_TERM, Y_TERM + 0.35, (T_FRONT + T_BACK) * 0.5, 24.2, 0.70, T_BACK - T_FRONT);
  // Solid enclosed southern half (cabin parking & mechanical plant, Z = 28..53.6)
  addBox(gTerminal, mWhitePlaster, CX_TERM, Y_TERM + 6.0, 41.2, 24.0, 11.2, 24.8);
  // Side portal concrete columns along open NNE departure bay (Z = 1.0 .. 28.0)
  for (let bz = 1.6; bz <= 28.0; bz += 6.6) {
    // West portal columns
    addBox(gTerminal, mWhitePlaster, T_LEFT + 0.55, Y_TERM + 5.8, bz, 1.1, 11.4, 1.1);
    // East portal columns (tall white concrete frame seen in hk2017_183.jpg!)
    addBox(gTerminal, mWhitePlaster, T_RIGHT - 0.55, Y_TERM + 5.8, bz, 1.1, 11.4, 1.1);
  }
  // Upper portal cross-beams & lintel spandrel along east & west bay sides
  addBox(gTerminal, mWhitePlaster, T_LEFT + 0.55, T_EAVE - 0.45, 14.8, 1.1, 0.9, 27.2);
  addBox(gTerminal, mWhitePlaster, T_RIGHT - 0.55, T_EAVE - 0.45, 14.8, 1.1, 0.9, 27.2);
  addBox(gTerminal, mWhitePlaster, T_RIGHT - 0.55, Y_TERM + 5.4, 14.8, 0.85, 0.65, 27.2);
  // Signature vertical bamboo-slat louvre screens filling east portal bays (hk2017_183.jpg, term_2018.jpg!)
  addBox(gTerminal, mBamboo, T_RIGHT - 0.55, Y_TERM + 8.3, 14.8, 0.28, 5.1, 25.0);
  addBox(gTerminal, mBamboo, T_RIGHT - 0.55, Y_TERM + 2.8, 18.2, 0.28, 4.4, 17.5);
  // West concrete wall enclosing west side of departure bay (leaving front NNE bay wide open!)
  addBox(gTerminal, mWhitePlaster, T_LEFT + 0.45, Y_TERM + 5.8, 18.5, 0.7, 11.0, 21.0);
  // Front-right low white concrete wing parapet wall (hk2017_183.jpg bottom right!)
  addBox(gTerminal, mWhitePlaster, T_RIGHT + 1.2, Y_TERM + 0.85, -1.2, 0.45, 1.7, 5.2);

  // 3c. Iconic Sweeping Cantilevered Trapezoidal Standing-Seam Roof (hk2017_329.jpg, term_station.jpg!)
  // Projects dramatically 5.6m past NNE portal (Z = -4.6 .. +55.5) with wide angled bronze fascia!
  const roofZ0 = -4.6, roofZ1 = 55.6, roofLen = roofZ1 - roofZ0, roofCZ = (roofZ0 + roofZ1) * 0.5;
  // Wide dark ribbed soffit deck underneath
  addBox(gTerminal, mTermSoffit, CX_TERM, T_EAVE + 0.15, roofCZ, 27.8, 0.45, roofLen);
  // Two gently sloped standing-seam metal roof planes rising to center ridge
  const halfSpan = 14.2, slopeAng = Math.atan2(2.0, halfSpan);
  const slopeW = Math.hypot(halfSpan, 2.0);
  addBox(gTerminal, mTermRoof, CX_TERM - halfSpan * 0.5, T_EAVE + 1.35, roofCZ, slopeW, 0.34, roofLen, 0, 0, slopeAng);
  addBox(gTerminal, mTermRoof, CX_TERM + halfSpan * 0.5, T_EAVE + 1.35, roofCZ, slopeW, 0.34, roofLen, 0, 0, -slopeAng);
  // Crisp ridge cap & angled overhanging charcoal fascia rim all around
  addBox(gTerminal, mTermSoffit, CX_TERM, T_RIDGE + 0.32, roofCZ, 0.75, 0.28, roofLen + 0.3);
  addBox(gTerminal, mTermSoffit, CX_TERM, T_EAVE + 0.72, roofZ0, 28.4, 0.96, 0.46, 0, -0.22, 0);
  addBox(gTerminal, mTermSoffit, CX_TERM, T_EAVE + 0.72, roofZ1, 28.4, 0.96, 0.46, 0, 0.22, 0);
  addBox(gTerminal, mTermSoffit, CX_TERM - 14.0, T_EAVE + 0.42, roofCZ, 0.42, 0.84, roofLen + 0.2);
  addBox(gTerminal, mTermSoffit, CX_TERM + 14.0, T_EAVE + 0.42, roofCZ, 0.42, 0.84, roofLen + 0.2);
  // Exposed steel roof truss rafters visible under the deep NNE cantilever overhang (hk2017_183.jpg)
  for (let rz = -3.6; rz <= 26.0; rz += 4.2) {
    addBox(gTerminal, mSteelDark, CX_TERM, T_EAVE - 0.18, rz, 24.4, 0.36, 0.28);
  }
  for (let lx = -10.5; lx <= 10.5; lx += 7.0) {
    addBox(gTerminal, mSteelDark, CX_TERM + lx, T_EAVE - 0.22, 11.0, 0.28, 0.40, 30.0);
  }

  // 3d. Interior Bi-Cable Bullwheel Carousel & Departure Track Gantry (visible straight into open NNE bay!)
  // Verified from term_2023_12.jpg, term_view_2013.jpg & term_station.jpg!
  const Z_BULL = 19.5, Y_BULL = Y_TERM + 7.2;
  // Central reinforced concrete drive pedestal column inside boarding loop
  addBox(gTerminal, mGranite, CX_TERM, Y_TERM + 4.0, Z_BULL, 2.4, 7.6, 2.8);
  // Massive grey-steel horizontal bullwheel drive carousel (R = 3.7m matches 7.4m track gauge!)
  addCyl(gTerminal, mSteelDark, CX_TERM, Y_BULL, Z_BULL, 3.75, 0.95);
  addCyl(gTerminal, mSteelGalv, CX_TERM, Y_BULL + 0.65, Z_BULL, 4.05, 0.35);
  addCyl(gTerminal, mSteelGalv, CX_TERM, Y_BULL - 0.62, Z_BULL, 3.85, 0.30);
  // Signature twin red hydraulic tension cylinders projecting forward from bullwheel frame (term_2023_12.jpg!)
  addCyl(gTerminal, mBullwheelRed, CX_TERM, Y_BULL - 0.18, Z_BULL - 3.6, 0.34, 2.8, PI * 0.5, 0);
  addCyl(gTerminal, mBullwheelRed, CX_TERM, Y_BULL - 1.05, Z_BULL - 3.0, 0.28, 2.2, PI * 0.5, 0);
  // Twin overhead steel track-rope departure gantry beams running from bullwheel out to portal Z=0.4
  for (const lx of [LANE_W, LANE_E]) {
    addBox(gTerminal, mSteelDark, lx, Y_TERM + 9.4, 10.2, 0.48, 0.72, 19.8);
    addBox(gTerminal, mSteelDark, lx, Y_TERM + 8.5, 10.2, 0.32, 0.38, 19.6);
    // Overhead steel hangers anchoring departure rails to roof portal trusses
    for (let hz = 2.2; hz <= 18.0; hz += 5.2) {
      addBox(gTerminal, mSteelDark, lx, T_EAVE - 1.2, hz, 0.24, 2.6, 0.24);
    }
  }
  // Transverse steel gantry cross-bridge right inside open NNE bay (term_station.jpg!)
  addBox(gTerminal, mSteelDark, CX_TERM, Y_TERM + 9.8, 3.6, 22.8, 0.62, 0.55);
  addBox(gTerminal, mSteelDark, CX_TERM, Y_TERM + 9.8, 12.0, 22.8, 0.62, 0.55);

  // 3e. West E&M Technical & Cabin Storage Wing (X in [-73.3, -55.2], term_station.jpg right side!)
  const polyWestWing = [
    [-73.33, 0.95], [-55.0, 0.95], [-55.0, 52.5], [-61.79, 50.77], [-62.43, 14.57], [-73.09, 14.79],
  ];
  addPoly(gTerminal, mWhitePlaster, polyWestWing, Y_TERM, 8.6);
  // Lower white terrace projection extending west (term_station.jpg far right)
  addBox(gTerminal, mWhitePlaster, -66.5, Y_TERM + 2.4, 8.2, 13.5, 4.8, 13.2);
  // Characteristic vertical white ventilation ducts on NNE face of West E&M wing (term_station.jpg!)
  for (let i = 0; i < 4; i++) {
    addBox(gTerminal, mCreamWall, -57.2 - i * 2.1, Y_TERM + 4.8, 0.72, 0.52, 3.8, 0.58);
  }
  addBox(gTerminal, mSteelDark, -62.5, Y_TERM + 6.9, 0.85, 1.8, 1.3, 0.20); // dark louvre vent

  // 3f. East Ticket & Souvenir Wing + Iconic "昂坪 NGONG PING 360" Asymmetrical Gable Entry
  // Verified from hk2017_329.jpg, term_2018.jpg, hk2017_335.jpg, term_2023_01.jpg!
  const EG_X0 = -28.4, EG_X1 = -17.2; // 11.2m wide east wing
  const EG_Z0 = 5.4, EG_Z1 = 42.5;    // 37.1m deep east wing
  const EG_H_HI = 6.7, EG_H_LO = 3.6; // Slopes gracefully from X=-28.4 (y=11.0) to X=-17.2 (y=7.9)!

  // Sloped-gable white concrete body (built as exact extruded right-trapezoid profile along Z!)
  {
    const sh = new T.Shape();
    sh.moveTo(EG_X0, Y_TERM);
    sh.lineTo(EG_X1, Y_TERM);
    sh.lineTo(EG_X1, Y_TERM + EG_H_LO);
    sh.lineTo(EG_X0, Y_TERM + EG_H_HI);
    sh.closePath();
    const gBody = new T.ExtrudeGeometry(sh, { depth: EG_Z1 - EG_Z0, bevelEnabled: false });
    gBody.translate(0, 0, EG_Z0);
    gTerminal.add(new T.Mesh(gBody, mWhitePlaster));
  }
  // Sloped Chinese dark-grey barrel-tile roof capping the East Wing (hk2017_329.jpg!)
  const egAng = Math.atan2(EG_H_HI - EG_H_LO, EG_X1 - EG_X0);
  const egLen = Math.hypot(EG_X1 - EG_X0, EG_H_HI - EG_H_LO) + 1.2;
  addBox(
    gTerminal, mGreyTile,
    (EG_X0 + EG_X1) * 0.5 + 0.1, Y_TERM + (EG_H_HI + EG_H_LO) * 0.5 + 0.18, (EG_Z0 + EG_Z1) * 0.5,
    egLen, 0.34, EG_Z1 - EG_Z0 + 0.9, 0, 0, -egAng
  );
  // Crisp white stepped parapet coping along front gable edge (Z = 5.4)
  addBox(
    gTerminal, mWhitePlaster,
    (EG_X0 + EG_X1) * 0.5, Y_TERM + (EG_H_HI + EG_H_LO) * 0.5 + 0.28, EG_Z0 + 0.16,
    egLen - 0.3, 0.42, 0.36, 0, 0, -egAng
  );
  // Recessed sliding glass entrance doors & warm souvenir shop interior on front gable (term_2023_01.jpg!)
  addBox(gTerminal, mShopGlow, -22.6, Y_TERM + 1.48, EG_Z0 + 0.42, 4.4, 2.9, 0.32);
  addBox(gTerminal, mGlassShop, -22.6, Y_TERM + 1.48, EG_Z0 + 0.08, 4.6, 2.95, 0.12);
  addBox(gTerminal, mSteelDark, -22.6, Y_TERM + 2.96, EG_Z0 + 0.02, 4.8, 0.12, 0.24);
  for (const dx of [-24.8, -22.6, -20.4]) {
    addBox(gTerminal, mSteelDark, dx, Y_TERM + 1.48, EG_Z0 + 0.02, 0.10, 2.95, 0.18);
  }
  // Covered east arcade colonnade along X = -17.2 (white round columns + dark glass storefronts, term_2018.jpg)
  for (let cz = 8.0; cz <= 41.0; cz += 5.4) {
    addCyl(gTerminal, mWhitePlaster, -16.8, Y_TERM + 1.65, cz, 0.32, 3.3);
  }
  addBox(gTerminal, mGlassShop, -18.2, Y_TERM + 1.55, 24.0, 0.22, 2.9, 32.0);
  // Covered bridge/canopy spanning the hollow Ticketing Passage (X = -31.0 .. -28.4)
  // Leaves passage cleanly open underneath (hk2017_183.jpg!)
  addBox(gTerminal, mWhitePlaster, -29.7, Y_TERM + 4.35, 11.5, 3.2, 0.65, 14.0, 0, 0, 0.24);
  addBox(gTerminal, mGreyTile, -29.7, Y_TERM + 4.72, 11.5, 3.4, 0.22, 14.2, 0, 0, 0.24);
  // Sweeping curved South-East exit colonnade wrapping around Z = 43..57 (term_2024_2.jpg & aerial!)
  for (let k = 0; k < 10; k++) {
    const a = -0.15 + k * 0.16;
    const cx = -34.0 + Math.cos(a) * 16.5;
    const cz = 41.5 + Math.sin(a) * 15.2;
    addCyl(gTerminal, mWhitePlaster, cx, Y_TERM + 1.75, cz, 0.28, 3.5);
    addBox(gTerminal, mGreyTile, cx, Y_TERM + 3.72, cz, 3.4, 0.32, 3.6, -a);
  }

  // =========================================================================
  // 4. SOARING BI-CABLE ROPEWAY, TOWER 7 STEEL LATTICE PYLON & 14 GONDOLAS
  //    Verified from cabin_crystal_tower.jpg, pylon_3.jpg, cabin_standard.jpg, term_station.jpg
  // =========================================================================
  // Cable catenary height function from Terminal portal (Z=+2.0) -> Tower 7 (Z=-88.0) -> Ridge (Z=-114.0)
  function evalTrackY(z) {
    if (z >= Z_TOWER) {
      const t = (Z_PORTAL - z) / (Z_PORTAL - Z_TOWER); // 0 at portal -> 1 at Tower 7
      const lin = 13.85 + (27.45 - 13.85) * t;
      const sag = 3.25 * 4.0 * t * (1.0 - t); // realistic steel track-rope catenary sag
      return lin - sag;
    }
    const t = (Z_TOWER - z) / (Z_TOWER - Z_FAR_CABLE); // 0 at Tower 7 -> 1 at far ridge
    return 27.45 - 5.4 * t - 1.15 * t * t;
  }

  // Build twin track ropes (upper, 70mm) + twin haul ropes (lower, 42mm) along both lanes!
  const cableSegs = far ? 14 : 26;
  for (const lx of [LANE_W, LANE_E]) {
    for (let i = 0; i < cableSegs; i++) {
      const z0 = Z_PORTAL + (Z_FAR_CABLE - Z_PORTAL) * (i / cableSegs);
      const z1 = Z_PORTAL + (Z_FAR_CABLE - Z_PORTAL) * ((i + 1) / cableSegs);
      const y0 = evalTrackY(z0), y1 = evalTrackY(z1);
      // Upper solid track rope
      addStrut(gCableway, mCableRope, [lx, y0, z0], [lx, y1, z1], 0.058);
      // Lower haul rope (0.46m directly beneath track rope, verified in term_station.jpg!)
      addStrut(gCableway, mCableRope, [lx, y0 - 0.46, z0], [lx, y1 - 0.46, z1], 0.038);
    }
  }

  // Soaring 4-Legged Tapered Galvanized Steel Lattice Support Tower (Tower 7, X=-43.1, Z=-88.0)
  const TW_Y0 = 1.6, TW_YTOP = 25.4; // Concrete footings grounded into spur at y=0..2.4
  const tiers = [
    [TW_Y0, 4.6, 4.2],
    [5.8, 3.85, 3.55],
    [10.2, 3.18, 2.92],
    [14.6, 2.58, 2.38],
    [19.0, 2.08, 1.92],
    [22.6, 1.76, 1.64],
    [TW_YTOP, 1.65, 1.54],
  ];
  // 4 concrete pier pedestals anchored firmly down to y = 0.0m
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(gCableway, mGraniteDark, CX_TERM + sx * 4.6, 1.0, Z_TOWER + sz * 4.2, 1.65, 2.0, 1.65);
    }
  }
  // 4 tapered corner steel legs + 6 tiers of crisp horizontal & X-braced lattice struts
  for (let i = 0; i < tiers.length - 1; i++) {
    const [y0, rx0, rz0] = tiers[i];
    const [y1, rx1, rz1] = tiers[i + 1];
    const c0 = [
      [CX_TERM - rx0, y0, Z_TOWER - rz0], [CX_TERM + rx0, y0, Z_TOWER - rz0],
      [CX_TERM + rx0, y0, Z_TOWER + rz0], [CX_TERM - rx0, y0, Z_TOWER + rz0],
    ];
    const c1 = [
      [CX_TERM - rx1, y1, Z_TOWER - rz1], [CX_TERM + rx1, y1, Z_TOWER - rz1],
      [CX_TERM + rx1, y1, Z_TOWER + rz1], [CX_TERM - rx1, y1, Z_TOWER + rz1],
    ];
    for (let k = 0; k < 4; k++) {
      const kn = (k + 1) % 4;
      // Main corner steel leg
      addStrut(gCableway, mSteelGalv, c0[k], c1[k], 0.165, true);
      // Horizontal perimeter tie
      addStrut(gCableway, mSteelGalv, c1[k], c1[kn], 0.088, true);
      // Cross X-bracing on all 4 faces (matches cabin_crystal_tower.jpg!)
      addStrut(gCableway, mSteelGalv, c0[k], c1[kn], 0.068, true);
      addStrut(gCableway, mSteelGalv, c0[kn], c1[k], 0.068, true);
    }
  }
  // Cantilevered steel cross-arm head truss at y = 24.4..26.6 supporting twin Leitner cable saddles (X = -46.8 & -39.4)
  const ARM_Y = 26.35;
  addBox(gCableway, mSteelGalv, CX_TERM, ARM_Y, Z_TOWER, 10.6, 0.55, 3.2);
  addBox(gCableway, mSteelGalv, CX_TERM, ARM_Y - 1.35, Z_TOWER, 8.6, 0.38, 2.4);
  for (const sx of [-1, 1]) {
    // Diagonal knee braces from tower neck to cantilevered cross-arm tips
    for (const sz of [-1.25, 1.25]) {
      addStrut(gCableway, mSteelGalv, [CX_TERM + sx * 1.75, 22.6, Z_TOWER + sz * 1.3], [CX_TERM + sx * 4.9, ARM_Y - 0.2, Z_TOWER + sz], 0.12, true);
      addStrut(gCableway, mSteelGalv, [CX_TERM + sx * 3.7, ARM_Y - 1.35, Z_TOWER + sz], [CX_TERM + sx * 4.9, ARM_Y - 0.1, Z_TOWER + sz], 0.09, true);
    }
  }
  // Vertical maintenance ladder mast & rest platform inside lattice tower
  addStrut(gCableway, mSteelDark, [CX_TERM, TW_Y0, Z_TOWER + 0.5], [CX_TERM, ARM_Y, Z_TOWER + 0.5], 0.075);
  addBox(gCableway, mSteelDark, CX_TERM, 14.6, Z_TOWER, 2.4, 0.14, 2.2);
  addBox(gCableway, mSteelDark, CX_TERM, ARM_Y + 0.35, Z_TOWER, 9.6, 0.12, 1.4);

  // Far-tier simplified saddles & gondolas (close-tier mounts Blender np360PylonSaddle & np360GondolaCabin!)
  const gondolaPlacements = [
    // Outbound west lane (X = -46.8): alternating Standard (blue) & Crystal (clear) cabins
    { x: LANE_W, z: -6.5, crystal: false, inside: false },
    { x: LANE_W, z: -23.0, crystal: true, inside: false },
    { x: LANE_W, z: -41.0, crystal: false, inside: false },
    { x: LANE_W, z: -59.5, crystal: true, inside: false },
    { x: LANE_W, z: -77.5, crystal: false, inside: false },
    { x: LANE_W, z: -101.0, crystal: true, inside: false },
    // Inbound east lane (X = -39.4)
    { x: LANE_E, z: -14.5, crystal: true, inside: false },
    { x: LANE_E, z: -32.0, crystal: false, inside: false },
    { x: LANE_E, z: -50.5, crystal: true, inside: false },
    { x: LANE_E, z: -69.0, crystal: false, inside: false },
    { x: LANE_E, z: -87.0, crystal: false, inside: false }, // gliding right across Tower 7 saddle!
    { x: LANE_E, z: -104.5, crystal: true, inside: false },
    // 2 cabins circulating inside the open Ngong Ping Terminal boarding bay!
    { x: LANE_W, z: 16.5, crystal: false, inside: true, y: Y_TERM + 8.3 },
    { x: LANE_E, z: 22.0, crystal: true, inside: true, y: Y_TERM + 8.3 },
  ];

  if (far) {
    // Simplified distant pylon saddles & gondolas (ZERO close/ leakage!)
    for (const lx of [LANE_W, LANE_E]) {
      addBox(gCableway, mSteelDark, lx, ARM_Y + 0.85, Z_TOWER, 0.9, 1.1, 10.6);
    }
    for (const gp of gondolaPlacements) {
      const gy = gp.inside ? gp.y : evalTrackY(gp.z);
      addBox(gCableway, mSteelDark, gp.x, gy - 1.1, gp.z, 0.14, 2.2, 0.22);
      addBox(gCableway, gp.crystal ? mCabinSilver : mCabinBlue, gp.x, gy - 3.35, gp.z, 1.95, 2.05, 2.10);
    }
  }

  // =========================================================================
  // 5. STUPA SQUARE (圓形廣場), BLESSING DRUMS & LINONG TEA PAVILION
  //    Verified from village_2024_1.jpg, hk2017_334.jpg, hk2017_185.jpg, hk2017_329.jpg
  // =========================================================================
  const STUPA_X = -3.2, STUPA_Z = 5.5, STUPA_R = 8.2;
  // Concentric stepped circular granite Stupa Square podium (y = Y_PLAZA .. Y_PLAZA+0.80)
  for (let s = 0; s < 4; s++) {
    const r = STUPA_R - s * 0.42;
    addCyl(gStupa, s % 2 === 0 ? mGranite : mGraniteDark, STUPA_X, Y_PLAZA + 0.10 + s * 0.20, STUPA_Z, r, 0.20, 0, 0, true);
  }
  addCyl(gStupa, mFlagstone, STUPA_X, Y_PLAZA + 0.81, STUPA_Z, STUPA_R - 1.35, 0.04, 0, 0, true);
  // Carved granite balustrade & lotus-bud pillar posts curving around 230 deg of Stupa Square
  const nBal = 14;
  for (let i = 0; i < nBal; i++) {
    const a = -0.35 + (i / (nBal - 1)) * 4.05; // leaves NW opening facing Terminal & Village!
    const bx = STUPA_X + Math.cos(a) * (STUPA_R - 1.35);
    const bz = STUPA_Z + Math.sin(a) * (STUPA_R - 1.35);
    addBox(gStupa, mGranite, bx, Y_PLAZA + 1.38, bz, 0.34, 1.15, 0.34, -a);
    addBox(gStupa, mCreamWall, bx, Y_PLAZA + 2.06, bz, 0.26, 0.26, 0.26, -a);
    if (i < nBal - 1) {
      const a2 = -0.35 + ((i + 1) / (nBal - 1)) * 4.05;
      const mx = STUPA_X + Math.cos((a + a2) * 0.5) * (STUPA_R - 1.35);
      const mz = STUPA_Z + Math.sin((a + a2) * 0.5) * (STUPA_R - 1.35);
      const segLen = 2.0 * (STUPA_R - 1.35) * Math.sin((a2 - a) * 0.5);
      addBox(gStupa, mGranite, mx, Y_PLAZA + 1.24, mz, 0.18, 0.78, segLen, -(a + a2) * 0.5);
      addBox(gStupa, mGraniteDark, mx, Y_PLAZA + 1.66, mz, 0.24, 0.10, segLen, -(a + a2) * 0.5);
    }
  }

  // Blessing Drums placement specs (8 drums cleanly on flat terrace/plaza + 2 drums at Bodhi Tree Courtyard)
  const drumPlacements = [
    // North plaza terrace row of 4 crimson Blessing Drums facing SE (hk2017_185.jpg!)
    { x: -11.4, y: Y_PLAZA, z: -13.2, ry: -0.46, zh: "平安", en: "PEACE", flag: true },
    { x: -9.3, y: Y_PLAZA, z: -14.4, ry: -0.46, zh: "快樂", en: "HAPPINESS", flag: true },
    { x: -7.2, y: Y_PLAZA, z: -15.6, ry: -0.46, zh: "吉祥", en: "AUSPICIOUSNESS", flag: true },
    { x: -5.1, y: Y_PLAZA, z: -16.8, ry: -0.46, zh: "如意", en: "PROPITIOUSNESS", flag: true },
    // Terminal upper terrace landing row of 4 drums seated cleanly behind top granite step on solid Y_TERM terrace (hk2017_329.jpg!)
    { x: -16.45, y: Y_TERM, z: 2.4, ry: 1.32, zh: "成功", en: "SUCCESS", flag: true },
    { x: -15.90, y: Y_TERM, z: 0.2, ry: 1.32, zh: "富貴", en: "PROSPERITY", flag: true },
    { x: -15.35, y: Y_TERM, z: -2.0, ry: 1.32, zh: "健康", en: "HEALTH", flag: true },
    { x: -14.80, y: Y_TERM, z: -4.2, ry: 1.32, zh: "幸福", en: "BLISS", flag: true },
    // 2 Crimson Blessing Drums in front of Bodhi Wishing Tree (bodhi_2023_02.jpg!)
    { x: 115.6, y: Y_PLAZA, z: -34.2, ry: 0.32, zh: "健康", en: "HEALTH", flag: false },
    { x: 120.2, y: Y_PLAZA, z: -32.4, ry: 0.25, zh: "幸福", en: "BLISS", flag: false },
  ];
  if (far) {
    for (const dp of drumPlacements) {
      addCyl(gStupa, mDrumCrimson, dp.x, dp.y + 1.55, dp.z, 0.72, 1.05, PI * 0.5, dp.ry);
    }
  }

  // =========================================================================
  // 6. HELPER FOR TRADITIONAL CHINESE NGONG PING VILLAGE PAVILIONS
  //    Verified from village_buddha_view.jpg, wwb_2023_01.jpg, hk2017_188.jpg, village_2024_12.jpg
  // =========================================================================
  function buildChinesePavilion(parent, pts, yBase, wallH, roofH, wallMat, roofMat, opts = {}) {
    const { levels = 1, gableEnds = true, ridgeOver = 0.65 } = opts;
    addPoly(parent, wallMat, pts, yBase, wallH);

    // Find principal axis from longest polygon edge for crisp pitched Chinese roof
    let bestLen = 0, bestAng = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len > bestLen) { bestLen = len; bestAng = Math.atan2(b[1] - a[1], b[0] - a[0]); }
    }
    const ca = Math.cos(-bestAng), sa = Math.sin(-bestAng);
    const rot = pts.map(([x, z]) => [x * ca - z * sa, x * sa + z * ca]);
    let minU = 1e9, maxU = -1e9, minV = 1e9, maxV = -1e9;
    for (const [u, v] of rot) {
      if (u < minU) minU = u; if (u > maxU) maxU = u;
      if (v < minV) minV = v; if (v > maxV) maxV = v;
    }
    const lenU = maxU - minU, lenV = maxV - minV;
    const cu = (minU + maxU) * 0.5, cv = (minV + maxV) * 0.5;
    // Transform center back to world (X, Z)
    const cx = cu * Math.cos(bestAng) - cv * Math.sin(bestAng);
    const cz = cu * Math.sin(bestAng) + cv * Math.cos(bestAng);
    const ry = -bestAng;

    const grp = new T.Group();
    grp.position.set(cx, yBase + wallH, cz);
    grp.rotation.y = ry;
    parent.add(grp);

    // Dark timber eave fascia & projecting white curved cornice band
    addBox(grp, mTimberDark, 0, -0.18, 0, lenU + 0.55, 0.32, lenV + 0.55);
    // Double pitched A-frame Chinese roof slopes (peak at Z=0, sloping DOWN outward to Z=+/-halfV!)
    const halfV = lenV * 0.5 + 0.72;
    const slopeAng = Math.atan2(roofH, halfV);
    const slopeD = Math.hypot(halfV, roofH);
    addBox(grp, roofMat, 0, roofH * 0.5, -halfV * 0.5, lenU + ridgeOver * 2, 0.26, slopeD, 0, -slopeAng, 0);
    addBox(grp, roofMat, 0, roofH * 0.5, halfV * 0.5, lenU + ridgeOver * 2, 0.26, slopeD, 0, slopeAng, 0);
    // Crisp ceramic main roof ridge beam
    addBox(grp, mGraniteDark, 0, roofH + 0.14, 0, lenU + ridgeOver * 2 + 0.25, 0.30, 0.32);

    // Triangular white gable tympanums closing both ends
    if (gableEnds) {
      const sh = new T.Shape();
      sh.moveTo(-lenV * 0.5, 0);
      sh.lineTo(lenV * 0.5, 0);
      sh.lineTo(0, roofH);
      sh.closePath();
      const gTri = new T.ExtrudeGeometry(sh, { depth: 0.34, bevelEnabled: false });
      gTri.rotateY(PI * 0.5);
      for (const sx of [-1, 1]) {
        const m = new T.Mesh(gTri, wallMat);
        m.position.set(sx * (lenU * 0.5 - 0.17), 0, 0);
        grp.add(m);
      }
    }

    // Storefront colonnade glazing bays & upper timber-lattice windows along street sides
    const nBays = Math.max(2, Math.round(lenU / 4.2));
    const bayW = (lenU - 1.2) / nBays;
    for (let i = 0; i < nBays; i++) {
      const bx = -lenU * 0.5 + 0.6 + (i + 0.5) * bayW;
      for (const sz of [-1, 1]) {
        const wz = sz * (lenV * 0.5 + 0.05);
        addBox(grp, mTimberDark, bx, -wallH + 1.55, wz, bayW * 0.78, 2.65, 0.14);
        addBox(grp, mGlassShop, bx, -wallH + 1.50, wz + sz * 0.03, bayW * 0.68, 2.35, 0.08);
        if (!far) {
          addBox(grp, mShopGlow, bx, -wallH + 1.50, wz - sz * 0.12, bayW * 0.60, 2.10, 0.08);
        }
        if (levels >= 2) {
          addBox(grp, mTimberDark, bx, -1.65, wz, bayW * 0.64, 1.55, 0.14);
          addBox(grp, mGlassShop, bx, -1.65, wz + sz * 0.03, bayW * 0.54, 1.32, 0.08);
        }
      }
    }
    return { cx, cz, lenU, lenV, ry };
  }

  // Build Octagonal Double-Eaved Chinese Pavilion (Linong Tea House SW corner, hk2017_334.jpg!)
  function buildOctagonalPagoda(parent, cx, yBase, cz, radius, h1, h2, roofMat) {
    const segs = 8;
    const g1 = new T.CylinderGeometry(radius, radius, h1, segs);
    const m1 = new T.Mesh(g1, mWhitePlaster);
    m1.position.set(cx, yBase + h1 * 0.5, cz);
    parent.add(m1);
    // Lower octagonal flared eave skirt
    const e1 = new T.CylinderGeometry(radius * 0.92, radius * 1.44, 1.15, segs);
    const me1 = new T.Mesh(e1, roofMat);
    me1.position.set(cx, yBase + h1 + 0.55, cz);
    parent.add(me1);
    // Upper octagonal chamber with dark timber lattice windows
    const g2 = new T.CylinderGeometry(radius * 0.86, radius * 0.86, h2, segs);
    const m2 = new T.Mesh(g2, mWhitePlaster);
    m2.position.set(cx, yBase + h1 + 0.9 + h2 * 0.5, cz);
    parent.add(m2);
    // Upper dark timber window band around octagon
    for (let k = 0; k < 8; k++) {
      const a = (k + 0.5) * (TAU / 8);
      addBox(parent, mTimberDark, cx + Math.cos(a) * radius * 0.82, yBase + h1 + 0.9 + h2 * 0.52, cz + Math.sin(a) * radius * 0.82, 0.14, h2 * 0.58, radius * 0.56, -a);
      addBox(parent, mGlassShop, cx + Math.cos(a) * radius * 0.85, yBase + h1 + 0.9 + h2 * 0.52, cz + Math.sin(a) * radius * 0.85, 0.08, h2 * 0.48, radius * 0.48, -a);
    }
    // Upper flared pagoda pyramidal roof + ceramic spire finial (hk2017_334.jpg!)
    const rTopY = yBase + h1 + 0.9 + h2;
    const roofLo = new T.CylinderGeometry(radius * 0.62, radius * 1.38, 1.25, segs);
    const ml = new T.Mesh(roofLo, roofMat);
    ml.position.set(cx, rTopY + 0.55, cz);
    parent.add(ml);
    const roofHi = new T.ConeGeometry(radius * 0.64, 1.75, segs);
    const mh = new T.Mesh(roofHi, roofMat);
    mh.position.set(cx, rTopY + 2.02, cz);
    parent.add(mh);
    // Ceramic finial gourd spire
    addCyl(parent, mGraniteDark, cx, rTopY + 3.25, cz, 0.24, 0.95);
    return rTopY + 0.15;
  }

  // 6a. Linong Tea House (Shop 8, WAY 1267563353) + iconic Octagonal Pagoda (hk2017_334.jpg!)
  buildChinesePavilion(gStupa, polyLinong, Y_PLAZA, 6.4, 2.2, mWhitePlaster, mGreyTile, { levels: 2 });
  const linongRoofY = buildOctagonalPagoda(gStupa, 9.2, Y_PLAZA, -16.8, 3.85, 3.6, 2.8, mGreyTile);

  // 6b. Crescent North Village Arcade (Shops 1-7, WAY 486784997 — 3 distinct angled wings!)
  // Split accurately into its 3 wings so every wing gets its own crisp pitched grey-tiled roof!
  const crescentWings = [
    [[-22.2, -40.33], [-0.34, -70.95], [7.2, -62.2], [-11.0, -34.68]],     // West wing (Shops 1-3)
    [[-0.34, -70.95], [8.99, -75.23], [14.5, -63.8], [5.86, -60.73]],      // Center knuckle (Shop 4)
    [[8.99, -75.23], [49.72, -69.14], [47.32, -58.45], [12.54, -64.04]],   // East wing (Shops 5-7)
  ];
  for (const wPts of crescentWings) {
    buildChinesePavilion(gVillageWest, wPts, Y_PLAZA, 6.8, 2.4, mWhitePlaster, mGreyTile, { levels: 2, ridgeOver: 0.45 });
  }
  // 6c. South Plaza Shop Block (Shops 9A-10, WAY 1267563352)
  buildChinesePavilion(gVillageWest, polyShops9_10, Y_PLAZA, 4.8, 2.1, mWhitePlaster, mGreyTile, { levels: 1 });

  // =========================================================================
  // 7. ICONIC ARCHED WHITE CONCRETE VILLAGE FOOTBRIDGE (village_bridge_2023.jpg)
  //    Spans cleanly across the cobbled Main Street at X = 52.0, Z = -49.2!
  //    Clear hollow pedestrian tunnel underneath: y = 3.2 .. 7.6m (4.4m clear!)
  // =========================================================================
  const BR_X = 52.0, BR_Z = -49.2, BR_SPAN = 16.4, BR_W = 4.0, BR_RY = 0.22;
  {
    const gBr = new T.Group();
    gBr.position.set(BR_X, Y_PLAZA, BR_Z);
    gBr.rotation.y = BR_RY;
    gVillageWest.add(gBr);

    // Sculpted segmental arch bridge deck (Shape in YZ plane extruded along X = bridge width!)
    // Clear underside arch rises from y=3.1 at Z=+/-8.2 up to y=4.45 at crown Z=0 (world y = 7.65m!)
    const sh = new T.Shape();
    const nA = 16;
    sh.moveTo(-BR_SPAN * 0.5, 4.2);
    for (let i = 0; i <= nA; i++) {
      const u = -1 + 2 * (i / nA);
      sh.lineTo(u * BR_SPAN * 0.5, 5.25 - 0.85 * u * u);
    }
    sh.lineTo(BR_SPAN * 0.5, 3.05);
    for (let i = nA; i >= 0; i--) {
      const u = -1 + 2 * (i / nA);
      sh.lineTo(u * BR_SPAN * 0.5, 4.35 - 1.30 * u * u);
    }
    sh.closePath();
    const gArch = new T.ExtrudeGeometry(sh, { depth: BR_W, bevelEnabled: false });
    gArch.rotateY(PI * 0.5);
    gArch.translate(-BR_W * 0.5, 0, 0);
    gBr.add(new T.Mesh(gArch, mWhitePlaster));

    // Granite curb coping strips along top edges of arch bridge (village_bridge_2023.jpg)
    for (const sx of [-BR_W * 0.5 + 0.14, BR_W * 0.5 - 0.14]) {
      for (let i = 0; i < 8; i++) {
        const u0 = -1 + 2 * (i / 8), u1 = -1 + 2 * ((i + 1) / 8);
        const z0 = u0 * BR_SPAN * 0.5, z1 = u1 * BR_SPAN * 0.5;
        const y0 = 5.25 - 0.85 * u0 * u0, y1 = 5.25 - 0.85 * u1 * u1;
        addStrut(gBr, mGranite, [sx, y0 + 0.14, z0], [sx, y1 + 0.14, z1], 0.14, true);
        // Charcoal-grey Chinese geometric lattice balustrade rails & posts (village_bridge_2023.jpg!)
        addStrut(gBr, mSteelDark, [sx, y0 + 1.24, z0], [sx, y1 + 1.24, z1], 0.055, true);
        addStrut(gBr, mSteelDark, [sx, y0 + 0.36, z0], [sx, y1 + 0.36, z1], 0.045, true);
        addBox(gBr, mSteelDark, sx, y0 + 0.78, z0, 0.09, 1.05, 0.09);
        // Inner diagonal Chinese fretwork bars inside each rail panel
        const zm = (z0 + z1) * 0.5, ym = (y0 + y1) * 0.5 + 0.78;
        addStrut(gBr, mSteelDark, [sx, ym - 0.34, z0 + 0.25], [sx, ym + 0.34, z1 - 0.25], 0.025, true);
        addStrut(gBr, mSteelDark, [sx, ym + 0.34, z0 + 0.25], [sx, ym - 0.34, z1 - 0.25], 0.025, true);
      }
      addBox(gBr, mSteelDark, sx, 4.40 + 0.78, BR_SPAN * 0.5, 0.09, 1.05, 0.09);
    }
    // White bridge abutment piers anchored solidly outside the clear street corridor (Z = +/-8.4)
    for (const sz of [-1, 1]) {
      addBox(gBr, mWhitePlaster, 0, 2.0, sz * (BR_SPAN * 0.5 + 1.1), BR_W + 0.4, 4.2, 2.4);
      addBox(gBr, mGranite, 0, 4.25, sz * (BR_SPAN * 0.5 + 1.1), BR_W + 0.6, 0.32, 2.6);
    }
    // Low side-ramp guardrails lining the cobbled street approach under the bridge (village_bridge_2023.jpg!)
    for (const sz of [-5.8, 5.8]) {
      addBox(gBr, mGranite, 0, 0.28, sz, 11.0, 0.56, 0.28);
      addBox(gBr, mSteelDark, 0, 0.92, sz, 11.0, 0.08, 0.08);
      for (let rx = -5.0; rx <= 5.0; rx += 2.0) {
        addBox(gBr, mSteelDark, rx, 0.72, sz, 0.08, 0.85, 0.08);
      }
    }
  }

  // =========================================================================
  // 8. NGONG PING VILLAGE MAIN STREET, WALKING WITH BUDDHA, BODHI WISHING SHRINE
  //    & CABLE CAR DISCOVERY CENTRE / MOTION 360
  // =========================================================================
  // 8a. Walking with Buddha (與佛同行, WAY 486788704):
  //     West grey-tiled white shopfront gallery + iconic terracotta-rose hall with golden-orange glazed roofs!
  const wwbGallery = [[61.3, -55.96], [62.78, -65.54], [85.52, -61.84], [83.01, -45.25], [75.94, -46.42], [76.59, -52.63]];
  buildChinesePavilion(gVillageMain, wwbGallery, Y_PLAZA, 5.4, 2.1, mWhitePlaster, mGreyTile, { levels: 1 });
  // Main terracotta-rose courtyard hall (exact eastern 2/3 of WAY 486788704, matching landsd_aerial.png & wwb_2023_01.jpg!)
  const wwbRoseMain = [
    [82.52, -42.5], [85.52, -61.84], [103.65, -63.4], [113.33, -69.34], [120.93, -70.84],
    [135.32, -62.65], [128.33, -48.98], [118.39, -51.5], [113.48, -49.25], [110.44, -43.09],
    [100.24, -45.43], [97.26, -40.81],
  ];
  addPoly(gVillageMain, mWwbRose, wwbRoseMain, Y_PLAZA, 8.6);
  // Inset slate flat center roof deck + crisp outward-sloping golden-orange glazed perimeter eaves (landsd_aerial.png!)
  addPoly(gVillageMain, mSlateWall, wwbRoseMain, Y_PLAZA + 8.6, 0.25);
  {
    // Compute signed area to orient outward normal cleanly on every polygon edge
    let area2 = 0;
    for (let i = 0; i < wwbRoseMain.length; i++) {
      const a = wwbRoseMain[i], b = wwbRoseMain[(i + 1) % wwbRoseMain.length];
      area2 += a[0] * b[1] - b[0] * a[1];
    }
    const ccw = area2 > 0 ? 1 : -1;
    for (let i = 0; i < wwbRoseMain.length; i++) {
      const a = wwbRoseMain[i], b = wwbRoseMain[(i + 1) % wwbRoseMain.length];
      const dx = b[0] - a[0], dz = b[1] - a[1];
      const len = Math.hypot(dx, dz);
      if (len < 3.0) continue;
      // Outward normal in XZ plane: for CW (area2<0) outward is (dz, -dx); for CCW outward is (-dz, dx)
      const nx = (ccw < 0 ? dz : -dz) / len;
      const nz = (ccw < 0 ? -dx : dx) / len;
      // Local +Z aligned with outward normal (nx, nz): ry = atan2(nx, nz), rx = +0.34 slopes +Z DOWNWARD!
      const ry = Math.atan2(nx, nz);
      const mx = (a[0] + b[0]) * 0.5, mz = (a[1] + b[1]) * 0.5;
      addBox(gVillageMain, mGoldTile, mx + nx * 0.35, Y_PLAZA + 8.82, mz + nz * 0.35, len + 0.65, 0.28, 2.35, ry, 0.34, 0);
      addBox(gVillageMain, mGoldTile, mx + nx * 0.45, Y_PLAZA + 4.35, mz + nz * 0.45, len + 0.35, 0.22, 1.30, ry, 0.36, 0);
    }
  }
  // Iconic grey-tiled recessed entrance gable facing SW down Main Street (wwb_2023_01.jpg center!)
  addBox(gVillageMain, mWwbRose, 87.6, Y_PLAZA + 3.8, -44.2, 8.6, 7.6, 2.2, -0.18);
  addBox(gVillageMain, mGreyTile, 87.6, Y_PLAZA + 8.1, -43.4, 9.6, 0.32, 3.0, -0.18, 0.35, 0);
  // Crisp ceramic ridge crest beam along the high rear edge of the grey-tiled gable roof
  addBox(gVillageMain, mGraniteDark, 87.6 + (-1.35) * Math.sin(-0.18), Y_PLAZA + 8.62, -43.4 + (-1.35) * Math.cos(-0.18), 9.6, 0.26, 0.28, -0.18);

  // 8b. Cable Car Discovery Centre (纜車探知館) Square Double-Eaved Pavilion & Motion 360 (WAY 396857656)
  //     Verified from bodhi_2023_02.jpg & landsd_aerial.png!
  const DISC_X = 128.5, DISC_Z = -34.2, DISC_RY = 0.42;
  {
    const gD = new T.Group();
    gD.position.set(DISC_X, Y_PLAZA, DISC_Z);
    gD.rotation.y = DISC_RY;
    gBodhi.add(gD);
    // Charcoal-grey stone ground pavilion walls with dark lattice double doors (bodhi_2023_02.jpg!)
    addBox(gD, mSlateWall, 0, 2.45, 0, 10.6, 4.9, 10.6);
    // Deep blue & terracotta Chinese bracket frieze band directly under lower golden-orange eaves
    addBox(gD, mDiscoveryBlue, 0, 4.82, 0, 11.4, 0.46, 11.4);
    addBox(gD, mWwbRose, 0, 4.46, 0, 11.0, 0.28, 11.0);
    // Lower sweeping upturned golden-orange glazed hipped roof skirt (4-sided pyramid frustum)
    const r1 = new T.CylinderGeometry(4.8, 9.6, 2.0, 4);
    r1.rotateY(PI * 0.25);
    const mR1 = new T.Mesh(r1, mGoldTile);
    mR1.position.y = 5.95;
    gD.add(mR1);
    // Upper clerestory lantern chamber (terracotta-rose walls with octagonal attic windows, bodhi_2023_02.jpg!)
    addBox(gD, mWwbRose, 0, 7.65, 0, 6.2, 1.75, 6.2);
    addBox(gD, mDiscoveryBlue, 0, 8.55, 0, 6.8, 0.36, 6.8);
    for (const s of [-1, 1]) {
      addBox(gD, mGlassShop, 0, 7.65, s * 3.14, 3.6, 0.85, 0.12);
      addBox(gD, mGlassShop, s * 3.14, 7.65, 0, 0.12, 0.85, 3.6);
    }
    // Upper golden-orange glazed pyramidal Chinese roof + ridge cap
    const r2 = new T.CylinderGeometry(0.95, 5.8, 2.15, 4);
    r2.rotateY(PI * 0.25);
    const mR2 = new T.Mesh(r2, mGoldTile);
    mR2.position.y = 9.75;
    gD.add(mR2);
    addBox(gD, mGoldTile, 0, 10.95, 0, 1.95, 0.36, 0.36);
    // Open ground-level dark-lattice double doors & shop glazing facing both Main St (+Z) & Bodhi Courtyard (-X)
    addBox(gD, mShopGlow, -2.4, 1.85, 5.18, 2.8, 3.5, 0.16);
    addBox(gD, mGlassShop, -2.4, 1.85, 5.32, 3.0, 3.6, 0.08);
    addBox(gD, mGlassShop, 2.4, 1.95, 5.32, 3.6, 3.4, 0.08);
    addBox(gD, mShopGlow, -5.18, 1.85, 1.4, 0.16, 3.4, 2.8);
    addBox(gD, mGlassShop, -5.32, 1.85, 1.4, 0.08, 3.5, 3.0);
  }
  // Main Motion 360 Cinema Hall neatly tucked behind the front-west Discovery Pavilion (no roof intersection!)
  const polyMotionRear = [
    [136.89, -65.7], [156.06, -55.99], [147.49, -39.29], [155.04, -35.88],
    [151.03, -26.72], [147.44, -20.67], [139.44, -24.61], [135.2, -33.2],
    [131.5, -42.5], [128.33, -48.98], [135.32, -62.65],
  ];
  addPoly(gBodhi, mSlateWall, polyMotionRear, Y_PLAZA, 7.8);
  addPoly(gBodhi, mGraniteDark, polyMotionRear, Y_PLAZA + 7.8, 0.26);
  // Crisp outward-sloping golden-orange perimeter tile eaves crowning Motion 360 hall (landsd_aerial.png!)
  for (const [a, b, outSign] of [
    [[136.89, -65.7], [156.06, -55.99], 1],
    [[156.06, -55.99], [147.49, -39.29], 1],
    [[147.49, -39.29], [155.04, -35.88], 1],
    [[151.03, -26.72], [147.44, -20.67], 1],
    [[128.33, -48.98], [136.89, -65.7], 1],
  ]) {
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
    const nx = outSign * (dz / len), nz = outSign * (-dx / len);
    const ry = Math.atan2(nx, nz);
    addBox(gBodhi, mGoldTile, (a[0] + b[0]) * 0.5 + nx * 0.35, Y_PLAZA + 8.05, (a[1] + b[1]) * 0.5 + nz * 0.35, len + 0.8, 0.30, 2.25, ry, 0.34, 0);
  }

  // 8c. Ancient Bodhi Banyan Tree (菩提許願樹) & Bodhi Wishing Shrine Pavilion (菩提許願亭)
  //     Center at X = 117.6, Z = -40.2 (verified on aerial_local_grid.png & bodhi_2023_02.jpg!)
  const BODHI_X = 117.6, BODHI_Z = -40.2;
  if (far) {
    // Distant simplified Bodhi tree silhouette (close/ mounts Blender np360BodhiTree!)
    addCyl(gBodhi, mBark, BODHI_X, Y_PLAZA + 2.4, BODHI_Z, 1.35, 4.8);
    pushInst(gBodhi, unitSphere, mFoliageA, BODHI_X, Y_PLAZA + 6.2, BODHI_Z, 5.6, 3.6, 5.6);
  }
  // Timber Bodhi Wishing Shrine rack pavilion (菩提許願亭, bodhi_2016_38.jpg) beside the Bodhi tree
  {
    const gRack = new T.Group();
    gRack.position.set(112.4, Y_PLAZA, -38.8);
    gRack.rotation.y = 0.32;
    gBodhi.add(gRack);
    // Warm cedar-red timber pavilion posts, horizontal wishing-plaque board & shingled eaves
    for (const sx of [-1.8, 1.8]) {
      addBox(gRack, mTimberDark, sx, 1.55, 0, 0.22, 3.1, 0.22);
      addBox(gRack, mTimberDark, sx, 0.22, 0, 0.42, 0.44, 0.92);
    }
    addBox(gRack, mTimberDark, 0, 1.55, 0, 3.45, 1.35, 0.14); // wooden plaque board
    addBox(gRack, mWwbRose, 0, 3.22, 0, 4.4, 0.22, 1.55);
    addBox(gRack, mGoldTile, 0, 3.55, -0.45, 4.6, 0.16, 1.15, 0, -0.36, 0);
    addBox(gRack, mGoldTile, 0, 3.55, 0.45, 4.6, 0.16, 1.15, 0, 0.36, 0);
  }

  // 8d. Remaining Traditional Ngong Ping Village Street Pavilions (1:1 OSM footprints!)
  buildChinesePavilion(gVillageMain, polyShops11_13, Y_PLAZA, 4.8, 2.0, mWhitePlaster, mGreyTile, { levels: 1 });
  buildChinesePavilion(gVillageMain, polyShops14_15, Y_PLAZA, 4.9, 2.0, mWhitePlaster, mGreyTile, { levels: 1 }); // incl. Ngong Ping Nature Centre!
  buildChinesePavilion(gVillageMain, polyShops16_17, Y_PLAZA, 5.0, 2.1, mWhitePlaster, mGreyTile, { levels: 1 });
  buildChinesePavilion(gVillageMain, polyShops18_19, Y_PLAZA, 5.0, 2.1, mWhitePlaster, mGreyTile, { levels: 1 });
  buildChinesePavilion(gVillageMain, polyShops22_24, Y_PLAZA, 5.2, 2.2, mWhitePlaster, mGreyTile, { levels: 1 });
  buildChinesePavilion(gVillageMain, polyShops20_21, Y_PLAZA, 5.2, 2.2, mWhitePlaster, mGreyTile, { levels: 1 });

  // =========================================================================
  // 9. NGONG PING VILLAGE SE ENTRANCE ARCHWAY (昂坪市集牌坊)
  //    Verified from village_gate_2023.jpg & village_ent_2013.jpg!
  //    Positioned at (X = 194.2, Z = 7.4), facing ESE along Village Street axis toward Tian Tan Buddha!
  // =========================================================================
  const ARCH_X = 194.2, ARCH_Z = 7.4, ARCH_RY = 1.16; // Local +Z faces ESE (139 deg SE) out toward Ngong Ping Piazza!
  {
    const gA = new T.Group();
    gA.position.set(ARCH_X, Y_PLAZA, ARCH_Z);
    gA.rotation.y = ARCH_RY;
    gArchway.add(gA);

    // Four light-grey bush-hammered granite square piers (central span = 5.6m clear, side spans = 2.8m clear!)
    const pierXs = [-5.85, -3.05, 3.05, 5.85];
    const pierHs = [4.65, 6.25, 6.25, 4.65];
    for (let i = 0; i < 4; i++) {
      const px = pierXs[i], ph = pierHs[i];
      addBox(gA, mGranite, px, ph * 0.5, 0, 0.56, ph, 0.56);
      // Granite plinth cap & top cap stone
      addBox(gA, mGraniteDark, px, 0.14, 0, 0.72, 0.28, 0.72);
      addBox(gA, mGranite, px, ph + 0.12, 0, 0.72, 0.24, 0.72);
      // Iconic carved granite drum bolsters (抱鼓石) flanking front & back of pier bases (village_gate_2023.jpg!)
      for (const sz of [-0.46, 0.46]) {
        addBox(gA, mGranite, px, 0.55, sz, 0.42, 1.10, 0.44);
        addCyl(gA, mCreamWall, px, 1.24, sz, 0.34, 0.28, 0, PI * 0.5);
      }
    }
    // Central espresso-brown main lintel frieze (y = 5.15..6.08, holds "NGONG PING VILLAGE 昂坪市集" on BOTH sides!)
    addBox(gA, mArchLintel, 0, 5.62, 0, 5.65, 0.96, 0.42);
    // Crisp white curved corner haunch brackets (雀替) under main lintel (village_gate_2023.jpg!)
    for (const sx of [-1, 1]) {
      addBox(gA, mWhitePlaster, sx * 2.38, 5.02, 0, 0.92, 0.28, 0.32);
      addBox(gA, mWhitePlaster, sx * 2.66, 4.72, 0, 0.42, 0.54, 0.32);
    }
    // Central dark-grey Chinese barrel-tile coping roof over main lintel (peaked A-profile!)
    addBox(gA, mGreyTile, 0, 6.28, -0.34, 6.75, 0.20, 0.85, 0, -0.32, 0);
    addBox(gA, mGreyTile, 0, 6.28, 0.34, 6.75, 0.20, 0.85, 0, 0.32, 0);
    addBox(gA, mGraniteDark, 0, 6.46, 0, 6.70, 0.26, 0.24);

    // Side bay lintels, white corner brackets & grey barrel-tile roofs
    for (const sx of [-1, 1]) {
      const bx = sx * 4.45;
      addBox(gA, mArchLintel, bx, 4.18, 0, 2.55, 0.58, 0.36);
      addBox(gA, mWhitePlaster, bx - sx * 0.85, 3.74, 0, 0.62, 0.32, 0.28);
      addBox(gA, mWhitePlaster, bx + sx * 0.85, 3.74, 0, 0.62, 0.32, 0.28);
      addBox(gA, mGreyTile, bx, 4.62, -0.28, 3.25, 0.18, 0.72, 0, -0.32, 0);
      addBox(gA, mGreyTile, bx, 4.62, 0.28, 3.25, 0.18, 0.72, 0, 0.32, 0);
      addBox(gA, mGraniteDark, bx, 4.76, 0, 3.20, 0.20, 0.20);
    }
    // Simplified far-tier ridge end finials (close/ mounts Blender np360ArchwayFinial!)
    if (far) {
      for (const sx of [-1, 1]) addBox(gA, mGraniteDark, sx * 3.15, 6.75, 0, 0.42, 0.58, 0.22);
    }
  }

  // =========================================================================
  // 10. SUBTROPICAL LANTAU PLANTING & FOREST CANOPY (Scenery)
  // =========================================================================
  const foliageMats = [mFoliageA, mFoliageB, mFoliageC];
  function addTree(x, y, z, r, h) {
    addCyl(gPlanting, mBark, x, y + h * 0.42, z, r * 0.13, h * 0.84, 0, 0, false);
    pushInst(gPlanting, unitSphere, foliageMats[Math.floor(rand() * 3)], x, y + h, z, r, r * 0.74, r);
    if (!far) {
      pushInst(gPlanting, unitSphere, foliageMats[Math.floor(rand() * 3)], x + r * 0.44, y + h * 0.88, z - r * 0.24, r * 0.66, r * 0.56, r * 0.66);
      pushInst(gPlanting, unitSphere, foliageMats[Math.floor(rand() * 3)], x - r * 0.38, y + h * 0.82, z + r * 0.34, r * 0.62, r * 0.54, r * 0.62);
    }
  }
  const siteTrees = [
    // Lush Lantau mountain trees framing Terminal & descending cableway ravine
    [-68, 1.5, -14, 4.6, 5.6], [-58, 2.2, -26, 5.2, 6.2], [-34, 2.4, -18, 4.4, 5.4],
    [-24, 2.2, -16, 4.0, 5.2], [-48, 2.4, -12, 4.2, 4.8],
    [-22, 1.8, -62, 5.0, 6.0], [-60, 1.4, -56, 5.4, 6.4], [-25, 1.6, -68, 4.8, 5.8],
    [-64, 1.6, -82, 5.5, 6.4], [-22, 1.8, -86, 5.2, 6.2], [-54, 1.2, -104, 5.6, 6.5],
    [-30, 1.2, -102, 5.0, 5.8], [-76, 1.8, 28, 4.4, 5.4], [-68, 1.8, 54, 4.6, 5.6],
    // Village plaza, Stupa Square perimeter, north green ridge & SE archway framing trees (clear of front archway axis!)
    [-10, Y_PLAZA, 16, 3.4, 4.6], [8, Y_PLAZA, 10, 3.6, 4.8], [26, Y_PLAZA, -14, 3.4, 4.6],
    [16, Y_PLAZA, -48, 3.0, 4.4], [58, Y_PLAZA, -74, 4.8, 5.8], [86, Y_PLAZA, -72, 5.0, 6.0],
    [142, Y_PLAZA, -70, 5.0, 6.2], [164, Y_PLAZA, -48, 4.6, 5.6], [186, Y_PLAZA, -28, 4.2, 5.2],
    [182, Y_PLAZA, 23, 3.6, 4.6], [208, Y_PLAZA, -14, 3.6, 4.6], [192, Y_PLAZA, 24, 3.4, 4.4],
  ];
  for (const [tx, ty, tz, r, h] of siteTrees) addTree(tx, ty, tz, r, h);

  // =========================================================================
  // 11. CLOSE-UP & VIEWER DETAILS (Blender meshes + real permanent signage)
  // =========================================================================
  const sharedMats = {
    mWhitePlaster, mCreamWall, mGranite, mGraniteDark, mGreyTile, mGoldTile,
    mTermRoof, mTermSoffit, mSteelGalv, mSteelDark, mBullwheelRed, mCableRope,
    mBamboo, mTimberDark, mArchLintel, mWwbRose, mSlateWall, mDiscoveryBlue,
    mDrumCrimson, mDrumHead, mGoldMetal, mGlassShop, mGlassCabin, mCrystalFloor,
    mCabinSilver, mCabinBlue, mCabinChamp, mShopGlow, mBark, mFoliageA, mFoliageB,
    mFoliageC, mUmbrellaGreen, mUmbrellaBurg, mBannerRed, mLanternRed,
  };

  if (!far && typeof window.buildNgongPing360CloseDetails === "function") {
    window.buildNgongPing360CloseDetails({
      T, root, hk, rand,
      groups: { gTerminal, gCableway, gStupa, gVillageWest, gVillageMain, gBodhi, gArchway, gTerrain, gPlanting, gNight },
      mats: sharedMats,
      helpers: { addBox, addCyl, addStrut, pushInst, unitSphere },
      geom: {
        Y_PLAZA, Y_TERM, CX_TERM, LANE_W, LANE_E, Z_PORTAL, Z_TOWER, ARM_Y,
        STUPA_X, STUPA_Z, STUPA_R, BODHI_X, BODHI_Z, DISC_X, DISC_Z, DISC_RY,
        ARCH_X, ARCH_Z, ARCH_RY, BR_X, BR_Z, BR_RY, linongRoofY,
        gondolaPlacements, drumPlacements, evalTrackY,
      },
    });
  }

  flushBatches();
  hk.finish();

  // =========================================================================
  // 12. CURATED VIEWER CAMERAS (8 viewpoints)
  // =========================================================================
  root.userData.detailViews = {
    overview: {
      target: [28.0, 10.5, -26.0],
      theta: 0.44, phi: 1.06,
      span: 185, frameWidth: 295,
      mobile: { span: 255, frameWidth: 225 },
      note: "昂坪 360 全景 · 昂坪纜車站、雙纜索道與 7 號纜塔、圓形廣場、拱橋及昂坪市集",
    },
    terminal: {
      target: [-32.0, Y_TERM + 5.8, 12.0],
      theta: 2.38, phi: 1.44,
      distance: 44, fieldOfView: 48,
      mobile: { distance: 56, fieldOfView: 52 },
      note: "昂坪纜車站 · 「昂坪 NGONG PING 360」斜頂入口、竹木格柵、懸挑鋼頂及祈福鼓台階",
    },
    cableway: {
      target: [-43.1, 15.8, -36.0],
      theta: 2.66, phi: 1.38,
      distance: 84, fieldOfView: 48,
      mobile: { distance: 102, fieldOfView: 52 },
      note: "雙纜索道與纜塔 · 懸挑發車口與室內驅動巨輪、雙軌鋼纜、標準與水晶吊廂及鋼格纜塔",
    },
    stupa: {
      target: [2.5, Y_PLAZA + 3.6, -10.5],
      theta: -0.35, phi: 1.26,
      distance: 44, fieldOfView: 48,
      mobile: { distance: 56, fieldOfView: 52 },
      note: "圓形廣場與祈福鼓 · 圓形花崗岩台基石欄、八面朱紅祈福鼓、立農茗茶八角雙簷亭與市集入口廣場",
    },
    village: {
      target: [70.0, Y_PLAZA + 4.4, -46.5],
      theta: -1.36, phi: 1.49,
      distance: 31, fieldOfView: 52,
      mobile: { distance: 39, fieldOfView: 56 },
      note: "昂坪市集大街與拱橋 · 貫通拱形白橋配中式花格欄杆、石板大街、傳統灰瓦群樓與「與佛同行」",
    },
    bodhi: {
      target: [122.0, Y_PLAZA + 4.2, -37.2],
      theta: -0.18, phi: 1.44,
      distance: 18.5, fieldOfView: 54,
      mobile: { distance: 24, fieldOfView: 58 },
      note: "菩提許願亭與纜車探知館 · 氣根古菩提樹與樹龕石佛、許願木架、祈福鼓及橙黃重簷纜車探知館",
    },
    archway: {
      target: [192.5, Y_PLAZA + 3.8, 6.6],
      theta: 1.18, phi: 1.48,
      distance: 19.5, fieldOfView: 48,
      mobile: { distance: 26, fieldOfView: 52 },
      note: "昂坪市集牌坊 · 四柱三間花崗岩牌坊、抱鼓石、捲尾吻獸與「NGONG PING VILLAGE 昂坪市集」金字",
    },
    night: {
      target: [48.0, 10.5, -24.0],
      theta: 0.42, phi: 1.24,
      distance: 155, fieldOfView: 48,
      exposure: 0.82,
      lightScale: [0.22, 0.26, 0.42],
      note: "昂坪山城夜景 · 纜車站暖光發車大堂、夜航水晶吊廂、燈籠市集長街與菩提許願亭夜色",
    },
  };

  root.userData.setPreviewView = function setPreviewView(id) {
    const isNight = id === "night";
    gNight.visible = isNight;
    hk.strength.value = isNight ? 0.15 : 1.0;
    mGlassShop.emissive.setHex(isNight ? 0xffc970 : 0x000000);
    mGlassShop.emissiveIntensity = isNight ? 0.62 : 0.0;
    mGlassCabin.emissive.setHex(isNight ? 0x90d8ff : 0x000000);
    mGlassCabin.emissiveIntensity = isNight ? 0.48 : 0.0;
    mCrystalFloor.emissive.setHex(isNight ? 0x28d6c4 : 0x000000);
    mCrystalFloor.emissiveIntensity = isNight ? 0.65 : 0.0;
    mLanternRed.emissive.setHex(isNight ? 0xff421c : 0x000000);
    mLanternRed.emissiveIntensity = isNight ? 0.88 : 0.0;
    mShopGlow.emissiveIntensity = isNight ? 0.92 : 0.34;
  };

  return root;
};
