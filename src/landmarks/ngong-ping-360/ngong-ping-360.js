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
  const atlas = detail === "mapExterior";
  const hk = window.makeHKFinishes(root, detail);
  const PI = Math.PI, TAU = 2 * PI;

  const Y_PLAZA = 3.2;
  const Y_TERM = 4.3;
  const CX_TERM = -43.1;
  const LANE_W = -46.8;
  const LANE_E = -39.4;
  const Z_PORTAL = 1.0;
  const Z_TOWER = -88.0;
  const Z_FAR_CABLE = -114.0;
  const ARM_Y = 26.35;
  const STUPA_X = -3.2, STUPA_Z = 5.5, STUPA_R = 8.2;
  const BODHI_X = 117.6, BODHI_Z = -40.2;
  const DISC_X = 128.5, DISC_Z = -34.2, DISC_RY = 0.42;
  const ARCH_X = 194.2, ARCH_Z = 7.4, ARCH_RY = 1.16;
  const BR_X = 52.0, BR_Z = -49.2, BR_SPAN = 16.4, BR_W = 4.0, BR_RY = 0.22;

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
  const unitSphere = new T.IcosahedronGeometry(1, 1);
  const unitOct = new T.IcosahedronGeometry(1, 0);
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

  // =========================================================================
  // 1. EXACT 1:1 OPENSTREETMAP POLYGONS (Origin 113.90188,22.25638, h=25.23)
  // =========================================================================
  const polys = {
    villageSite: [
      [-21.26, -14.57], [-14.45, -4.85], [-0.92, 16.46], [4.16, 23.47], [6.23, 26.11],
      [34.53, -19.5], [44.75, -24.99], [51.25, -26.42], [56.89, -40.27], [64.28, -37.45],
      [66.65, -31.66], [111.35, -15.14], [125.59, -9.88], [184.02, 22.64], [210.97, 9.57],
      [207.76, 0.24], [214.91, -9.91], [150.18, -40.36], [159.01, -57.36], [117.76, -78.91],
      [94.82, -70.39], [9.83, -83.76], [2.43, -83.42], [-4.78, -79.15], [-42.27, -15.43],
    ],
    termTerrace: [
      [-78.0, 1.2], [-30.0, 1.2], [-27.0, -4.5], [-15.2, -4.5], [-14.8, 10.5],
      [-14.0, 26.0], [-22.0, 56.0], [-46.0, 62.0], [-68.0, 57.0], [-78.0, 36.0],
    ],
    connWalk: [[-22.0, -16.5], [-15.5, 14.5], [-1.0, 18.5], [2.5, -16.5]],
    bodhiCourt: [[104.0, -45.0], [124.0, -52.0], [134.0, -33.0], [116.0, -24.0], [104.0, -32.0]],
    westWing: [[-73.33, 0.95], [-55.0, 0.95], [-55.0, 52.5], [-61.79, 50.77], [-62.43, 14.57], [-73.09, 14.79]],
    crescentWings: [
      [[-22.2, -40.33], [-0.34, -70.95], [7.2, -62.2], [-11.0, -34.68]],
      [[-0.34, -70.95], [8.99, -75.23], [14.5, -63.8], [5.86, -60.73]],
      [[8.99, -75.23], [49.72, -69.14], [47.32, -58.45], [12.54, -64.04]],
    ],
    linong: [[11.76, -28.94], [5.77, -20.46], [15.39, -13.73], [21.38, -22.21]],
    shops9_10: [[35.88, -48.33], [19.12, -36.97], [24.55, -29.0], [41.31, -40.37]],
    wwbGallery: [[61.8, -55.4], [63.0, -64.6], [84.8, -61.2], [83.2, -51.6]],
    wwbRoseMain: [
      [82.52, -42.5], [85.52, -61.84], [103.65, -63.4], [113.33, -69.34], [120.93, -70.84],
      [135.32, -62.65], [128.33, -48.98], [118.39, -51.5], [113.48, -49.25], [110.44, -43.09],
      [100.24, -45.43], [97.26, -40.81],
    ],
    // Motion 360 rear cinema mass cleanly tucked behind Discovery Centre & shops22_24 (zero blank box on street!)
    motionRear: [
      [136.89, -65.7], [156.06, -55.99], [149.2, -41.5], [154.0, -37.2],
      [148.5, -36.5], [137.0, -38.8], [132.4, -43.0], [128.33, -48.98], [135.32, -62.65],
    ],
    shops11_13: [[70.3, -38.94], [111.0, -24.84], [109.05, -20.57], [104.68, -18.71], [67.78, -31.97]],
    shops14_15: [[119.73, -20.78], [141.14, -14.18], [138.94, -7.38], [120.71, -13.95], [118.6, -19.57]],
    shops16_17: [[147.42, 0.57], [151.8, -7.34], [168.08, 1.6], [163.7, 9.51]],
    shops18_19: [[168.7, 12.93], [172.16, 6.19], [183.75, 12.09], [180.29, 18.83]],
    shops22_24: [[151.03, -26.72], [155.04, -35.88], [181.87, -24.3], [176.74, -12.59], [168.52, -16.14], [169.63, -18.68]],
    shops20_21: [[182.36, -8.33], [187.13, -19.15], [204.09, -11.75], [199.3, -0.93]],
  };

  // =========================================================================
  // 2. BASE MATERIALS (upgraded in close tier by close/materials.js!)
  // =========================================================================
  const mat = (color, roughness = 0.78, extra = {}) => new T.MeshStandardMaterial({ color, roughness, ...extra });
  const mats = {
    mWhitePlaster: mat("#eae7de", 0.84),
    mCreamWall: mat("#e2ddd0", 0.85),
    mGranite: mat("#b9b7ae", 0.84),
    mGraniteDark: mat("#757776", 0.86),
    mStonePlinth: mat("#6b6b66", 0.90),
    mCobble: mat("#c5b393", 0.88),
    mPaveGrey: mat("#8b8a84", 0.88),
    mFlagstone: mat("#baa688", 0.88),
    mGreyTile: mat("#4b5056", 0.72),
    mGoldTile: mat("#d6841f", 0.44, { metalness: 0.08 }),
    mTermRoof: mat("#6d7468", 0.50, { metalness: 0.34 }),
    mTermSoffit: mat("#3f4442", 0.66, { metalness: 0.30 }),
    mSteelGalv: mat("#949b9e", 0.42, { metalness: 0.62 }),
    mSteelDark: mat("#353b41", 0.46, { metalness: 0.66 }),
    mBullwheelRed: mat("#c63428", 0.42, { metalness: 0.24 }),
    mCableRope: mat("#24282d", 0.38, { metalness: 0.76 }),
    mBamboo: mat("#b69c72", 0.74),
    mTimberDark: mat("#3f2e24", 0.74),
    mTimberOchre: mat("#c89328", 0.56),
    mArchLintel: mat("#503b30", 0.72),
    mWwbRose: mat("#d19083", 0.82),
    mSlateWall: mat("#464d52", 0.82),
    mDiscoveryBlue: mat("#2e4870", 0.66),
    mDrumCrimson: mat("#b62020", 0.46, { metalness: 0.08 }),
    mDrumHead: mat("#f2ece0", 0.74),
    mGoldMetal: mat("#d8a634", 0.34, { metalness: 0.56 }),
    mGlassShop: mat("#284052", 0.16, { metalness: 0.24, transparent: true, opacity: 0.72 }),
    mGlassCabin: mat("#466c86", 0.14, { metalness: 0.22, transparent: true, opacity: 0.58, side: T.DoubleSide }),
    mCrystalFloor: mat("#4ad2c6", 0.12, { metalness: 0.18, transparent: true, opacity: 0.66, side: T.DoubleSide }),
    mCabinSilver: mat("#cbd1d6", 0.34, { metalness: 0.62 }),
    mCabinBlue: mat("#1d4c92", 0.38, { metalness: 0.32 }),
    mCabinChamp: mat("#c4b28e", 0.40, { metalness: 0.36 }),
    mShopGlow: mat("#ffe0a4", 0.50, { emissive: new T.Color("#d89640"), emissiveIntensity: 0.38 }),
    mHillGreen: mat("#416230", 0.95),
    mHillDark: mat("#314d26", 0.96),
    mSlopeStone: mat("#6d6c63", 0.92),
    mBark: mat("#6b5f52", 0.94),
    mUmbrellaGreen: mat("#1e6848", 0.68, { side: T.DoubleSide }),
    mUmbrellaBurg: mat("#882838", 0.68, { side: T.DoubleSide }),
    mBannerRed: mat("#c82622", 0.62, { side: T.DoubleSide }),
    mLanternRed: mat("#d82c1e", 0.52),
  };

  // Register sky-reflecting glass on BOTH far and close tiers (docs/architecture.md)
  hk.glass("np360_shop_glass", mats.mGlassShop, 0.18, 12, 2.4);
  hk.glass("np360_cabin_glass", mats.mGlassCabin, 0.24, 18, 1.8);

  // Shared cableway catenary & placement tables
  function evalTrackY(z) {
    if (z >= Z_TOWER) {
      const t = (Z_PORTAL - z) / (Z_PORTAL - Z_TOWER);
      const lin = 13.85 + (27.45 - 13.85) * t;
      const sag = 3.25 * 4.0 * t * (1.0 - t);
      return lin - sag;
    }
    const t = (Z_TOWER - z) / (Z_TOWER - Z_FAR_CABLE);
    return 27.45 - 5.4 * t - 1.15 * t * t;
  }

  const gondolaPlacements = [
    { x: LANE_W, z: -6.5, crystal: false, inside: false },
    { x: LANE_W, z: -23.0, crystal: true, inside: false },
    { x: LANE_W, z: -41.0, crystal: false, inside: false },
    { x: LANE_W, z: -59.5, crystal: true, inside: false },
    { x: LANE_W, z: -77.5, crystal: false, inside: false },
    { x: LANE_W, z: -101.0, crystal: true, inside: false },
    { x: LANE_E, z: -14.5, crystal: true, inside: false },
    { x: LANE_E, z: -32.0, crystal: false, inside: false },
    { x: LANE_E, z: -50.5, crystal: true, inside: false },
    { x: LANE_E, z: -69.0, crystal: false, inside: false },
    { x: LANE_E, z: -87.0, crystal: false, inside: false },
    { x: LANE_E, z: -104.5, crystal: true, inside: false },
    { x: LANE_W, z: 16.5, crystal: false, inside: true, y: Y_TERM + 8.3 },
    { x: LANE_E, z: 22.0, crystal: true, inside: true, y: Y_TERM + 8.3 },
  ];

  // 10 Blessing Drums:
  // - 8 lining BOTH sides of the Entry Avenue in two facing rows of 4 (18.jpg, 04.jpg, 05.jpg! Finding #6!)
  //   East row (facing West -X): 平安/PEACE, 快樂/HAPPINESS, 吉祥/AUSPICIOUSNESS, 如意/PROPITIOUSNESS (all 4 English verified in 04.jpg!)
  //   West row (facing East +X): 成功, 富貴, 健康, 幸福 (Chinese verified; blank brass plate for unreadable English!)
  // - 2 at Bodhi Tree Courtyard (shifted cleanly west so Discovery Centre entrance is unblocked! Finding #15!)
  const drumPlacements = [
    { x: -6.0, y: Y_PLAZA, z: -7.2, ry: -PI * 0.5, zh: "平安", en: "PEACE", flag: true },
    { x: -6.0, y: Y_PLAZA, z: -9.4, ry: -PI * 0.5, zh: "快樂", en: "HAPPINESS", flag: true },
    { x: -6.0, y: Y_PLAZA, z: -11.6, ry: -PI * 0.5, zh: "吉祥", en: "AUSPICIOUSNESS", flag: true },
    { x: -6.0, y: Y_PLAZA, z: -13.8, ry: -PI * 0.5, zh: "如意", en: "PROPITIOUSNESS", flag: true },
    { x: -13.6, y: Y_PLAZA, z: -7.2, ry: PI * 0.5, zh: "成功", en: "", flag: true },
    { x: -13.6, y: Y_PLAZA, z: -9.4, ry: PI * 0.5, zh: "富貴", en: "", flag: true },
    { x: -13.6, y: Y_PLAZA, z: -11.6, ry: PI * 0.5, zh: "健康", en: "", flag: true },
    { x: -13.6, y: Y_PLAZA, z: -13.8, ry: PI * 0.5, zh: "幸福", en: "", flag: true },
    { x: 113.6, y: Y_PLAZA, z: -34.0, ry: 0.32, zh: "健康", en: "", flag: false },
    { x: 118.2, y: Y_PLAZA, z: -32.4, ry: 0.25, zh: "幸福", en: "", flag: false },
  ];

  const geom = {
    Y_PLAZA, Y_TERM, CX_TERM, LANE_W, LANE_E, Z_PORTAL, Z_TOWER, Z_FAR_CABLE, ARM_Y,
    STUPA_X, STUPA_Z, STUPA_R, BODHI_X, BODHI_Z, DISC_X, DISC_Z, DISC_RY,
    ARCH_X, ARCH_Z, ARCH_RY, BR_X, BR_Z, BR_SPAN, BR_W, BR_RY,
    linongRoofY: Y_PLAZA + 7.45,
    gondolaPlacements, drumPlacements, evalTrackY,
  };

  const groups = {
    gTerminal, gCableway, gStupa, gVillageWest, gVillageMain,
    gBodhi, gArchway, gTerrain, gPlanting, gNight,
  };

  const helpers = {
    addBox, addCyl, addStrut, pushInst, addPoly, extrudePoly,
    unitBox, unitCyl, unitCyl8, unitSphere, unitOct,
  };

  // =========================================================================
  // 3. CLOSE TIER (mapExterior & viewer): FULL ARCHITECTURAL OVERHAUL
  // =========================================================================
  let closeFinishers = null;
  if (!far && typeof window.buildNgongPing360Materials === "function") {
    const ctx = { T, root, detail, far, atlas, hk, rand, PI, TAU, groups, mats, helpers, geom, polys };
    closeFinishers = window.buildNgongPing360Materials(ctx);
    if (typeof window.buildNgongPing360Terrain === "function") window.buildNgongPing360Terrain(ctx);
    if (typeof window.buildNgongPing360Terminal === "function") window.buildNgongPing360Terminal(ctx);
    if (typeof window.buildNgongPing360Village === "function") window.buildNgongPing360Village(ctx);
    if (typeof window.buildNgongPing360CloseDetails === "function") window.buildNgongPing360CloseDetails(ctx);
  } else {
    // =======================================================================
    // 4. FAR TIER ("map"): LEAN SILHOUETTE + FEATHERED BASE + OFFICIAL PROPS
    // =======================================================================
    // Soft alpha-feathered green perimeter bank around plateau on map
    const farBankMat = new T.MeshStandardMaterial({
      color: "#3d592c", roughness: 0.96, transparent: true, depthWrite: true, side: T.DoubleSide,
    });
    hk.shader(farBankMat, "np360-far-bank", "diffuseColor.a *= smoothstep(0.02, 0.95, hkPos.y);");

    function buildFarSkirt(pts, yTop, spread) {
      let area2 = 0;
      const n = pts.length;
      for (let i = 0; i < n; i++) {
        const a = pts[i], b = pts[(i + 1) % n];
        area2 += a[0] * b[1] - b[0] * a[1];
      }
      const ccw = area2 > 0 ? 1 : -1;
      const edgeN = i => {
        const a = pts[i], b = pts[(i + 1) % n];
        const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
        return [(ccw > 0 ? dz : -dz) / l, (ccw > 0 ? -dx : dx) / l];
      };
      const vertN = i => {
        const u = edgeN((i - 1 + n) % n), v = edgeN(i);
        const k = Math.min(1.35, 1 / Math.max(0.55, 1 + u[0] * v[0] + u[1] * v[1]));
        return [(u[0] + v[0]) * k, (u[1] + v[1]) * k];
      };
      const pos = [], idx = [];
      for (let i = 0; i < n; i++) {
        const a = pts[i], b = pts[(i + 1) % n];
        const na = vertN(i), nb = vertN((i + 1) % n);
        const p00 = [a[0], yTop - 0.12, a[1]];
        const p01 = [a[0] + na[0] * spread, 0.0, a[1] + na[1] * spread];
        const p11 = [b[0] + nb[0] * spread, 0.0, b[1] + nb[1] * spread];
        const p10 = [b[0], yTop - 0.12, b[1]];
        const base = pos.length / 3;
        pos.push(...p00, ...p01, ...p11, ...p10);
        // Ensure upward-facing normal (ny > 0) regardless of polygon winding!
        const ux = p01[0] - p00[0], uz = p01[2] - p00[2];
        const vx = p10[0] - p00[0], vz = p10[2] - p00[2];
        if (uz * vx - ux * vz >= 0) idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
        else idx.push(base, base + 3, base + 2, base, base + 2, base + 1);
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      gTerrain.add(new T.Mesh(g, farBankMat));
    }

    addPoly(gTerrain, mats.mCobble, polys.villageSite, Y_PLAZA - 0.30, 0.30);
    addPoly(gTerrain, mats.mCobble, polys.termTerrace, Y_TERM - 0.30, 0.30);
    addPoly(gTerrain, mats.mCobble, polys.connWalk, Y_PLAZA - 0.25, 0.25);
    buildFarSkirt(polys.villageSite, Y_PLAZA, 8.0);
    buildFarSkirt(polys.termTerrace, Y_TERM, 9.0);

    // Feathered hill mounds in far tier (y <= 4.2m -> terrain gate 0 m²)
    function farHill(cx, cz, rx, rz, peakH) {
      const nRad = 4, nAng = 14, pos = [cx, peakH, cz], idx = [];
      for (let ir = 1; ir <= nRad; ir++) {
        const fr = ir / nRad;
        const h = ir === nRad ? 0.0 : peakH * Math.pow(Math.cos(fr * PI * 0.5), 1.35);
        for (let ia = 0; ia < nAng; ia++) {
          const a = (ia / nAng) * TAU;
          const j = 1.0 + 0.08 * Math.sin(a * 3 + cx * 0.07);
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
      gTerrain.add(new T.Mesh(g, farBankMat));
    }
    farHill(CX_TERM, Z_TOWER, 40, 32, 3.0);
    farHill(CX_TERM - 8, -46, 36, 34, 2.8);
    farHill(CX_TERM + 16, -40, 28, 28, 2.5);
    farHill(60, -78, 56, 18, 4.0);
    farHill(142, -68, 44, 16, 3.8);

    // Far-tier Cable Car Terminal
    const T_EAVE = Y_TERM + 11.4, T_RIDGE = Y_TERM + 13.4;
    addBox(gTerminal, mats.mWhitePlaster, CX_TERM, Y_TERM * 0.5, 3.8, 23.6, Y_TERM, 5.4);
    addBox(gTerminal, mats.mGreyTile, CX_TERM, Y_TERM - 0.25, 0.4, 25.0, 0.28, 2.2, 0, -0.28, 0);
    addBox(gTerminal, mats.mGranite, CX_TERM, Y_TERM + 0.35, 27.3, 24.2, 0.70, 52.6);
    addBox(gTerminal, mats.mWhitePlaster, CX_TERM, Y_TERM + 6.0, 41.2, 24.0, 11.2, 24.8);
    addBox(gTerminal, mats.mWhitePlaster, -54.75, Y_TERM + 5.8, 18.5, 0.7, 11.0, 21.0);
    addBox(gTerminal, mats.mBamboo, -31.55, Y_TERM + 8.3, 14.8, 0.28, 5.1, 25.0);
    addBox(gTerminal, mats.mTermSoffit, CX_TERM, T_EAVE + 0.15, 25.5, 27.8, 0.45, 60.2);
    const halfSpan = 14.2, sAng = Math.atan2(2.0, halfSpan), sW = Math.hypot(halfSpan, 2.0);
    addBox(gTerminal, mats.mTermRoof, CX_TERM - halfSpan * 0.5, T_EAVE + 1.35, 25.5, sW, 0.34, 60.2, 0, 0, sAng);
    addBox(gTerminal, mats.mTermRoof, CX_TERM + halfSpan * 0.5, T_EAVE + 1.35, 25.5, sW, 0.34, 60.2, 0, 0, -sAng);
    addBox(gTerminal, mats.mTermSoffit, CX_TERM, T_RIDGE + 0.32, 25.5, 0.75, 0.28, 60.5);
    addPoly(gTerminal, mats.mWhitePlaster, polys.westWing, Y_TERM, 8.6);
    // East wing sloped body
    addBox(gTerminal, mats.mWhitePlaster, -22.8, Y_TERM + 2.6, 24.0, 11.2, 5.2, 37.1);
    addBox(gTerminal, mats.mGreyTile, -22.7, Y_TERM + 5.3, 24.0, 12.2, 0.34, 38.0, 0, 0, -0.27);
    addBox(gTerminal, mats.mGlassShop, -22.6, Y_TERM + 1.48, 5.45, 4.6, 2.95, 0.12);
    // Curved SE colonnade
    for (let k = 0; k < 8; k++) {
      const a = -0.15 + k * 0.20;
      addBox(gTerminal, mats.mGreyTile, -34.0 + Math.cos(a) * 16.5, Y_TERM + 3.72, 41.5 + Math.sin(a) * 15.2, 3.8, 0.32, 3.8, -a);
    }

    // Far-tier Cableway, Tower 7 & Gondolas
    for (const lx of [LANE_W, LANE_E]) {
      for (let i = 0; i < 14; i++) {
        const z0 = Z_PORTAL + (Z_FAR_CABLE - Z_PORTAL) * (i / 14);
        const z1 = Z_PORTAL + (Z_FAR_CABLE - Z_PORTAL) * ((i + 1) / 14);
        addStrut(gCableway, mats.mCableRope, [lx, evalTrackY(z0), z0], [lx, evalTrackY(z1), z1], 0.06);
      }
      addBox(gCableway, mats.mSteelDark, lx, ARM_Y + 0.85, Z_TOWER, 0.9, 1.1, 10.6);
    }
    const farTiers = [[1.6, 4.6, 4.2], [10.2, 3.18, 2.92], [19.0, 2.08, 1.92], [25.4, 1.65, 1.54]];
    for (let i = 0; i < farTiers.length - 1; i++) {
      const [y0, rx0, rz0] = farTiers[i], [y1, rx1, rz1] = farTiers[i + 1];
      const c0 = [[CX_TERM - rx0, y0, Z_TOWER - rz0], [CX_TERM + rx0, y0, Z_TOWER - rz0], [CX_TERM + rx0, y0, Z_TOWER + rz0], [CX_TERM - rx0, y0, Z_TOWER + rz0]];
      const c1 = [[CX_TERM - rx1, y1, Z_TOWER - rz1], [CX_TERM + rx1, y1, Z_TOWER - rz1], [CX_TERM + rx1, y1, Z_TOWER + rz1], [CX_TERM - rx1, y1, Z_TOWER + rz1]];
      for (let k = 0; k < 4; k++) {
        const kn = (k + 1) % 4;
        addStrut(gCableway, mats.mSteelGalv, c0[k], c1[k], 0.16, true);
        addStrut(gCableway, mats.mSteelGalv, c1[k], c1[kn], 0.09, true);
        addStrut(gCableway, mats.mSteelGalv, c0[k], c1[kn], 0.07, true);
      }
    }
    addBox(gCableway, mats.mSteelGalv, CX_TERM, ARM_Y, Z_TOWER, 10.6, 0.55, 3.2);
    for (const gp of gondolaPlacements) {
      const gy = gp.inside ? gp.y : evalTrackY(gp.z);
      addBox(gCableway, mats.mSteelDark, gp.x, gy - 1.1, gp.z, 0.14, 2.2, 0.22);
      addBox(gCableway, gp.crystal ? mats.mCabinSilver : mats.mCabinBlue, gp.x, gy - 3.35, gp.z, 1.95, 2.05, 2.10);
    }

    // Far-tier Stupa Square & Blessing Drums
    addCyl(gStupa, mats.mGranite, STUPA_X, Y_PLAZA + 0.40, STUPA_Z, STUPA_R - 0.6, 0.80, 0, 0, false);
    for (const dp of drumPlacements) {
      addCyl(gStupa, mats.mDrumCrimson, dp.x, dp.y + 1.55, dp.z, 0.72, 1.05, PI * 0.5, dp.ry, false);
    }

    // Far-tier Village Pavilions
    function farPavilion(parent, pts, wallH, roofH, wallMat, roofMat) {
      addPoly(parent, wallMat, pts, Y_PLAZA, wallH);
      addPoly(parent, mats.mStonePlinth, pts, Y_PLAZA, 0.95);
      let bestLen = 0, bestAng = 0;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (l > bestLen) { bestLen = l; bestAng = Math.atan2(b[1] - a[1], b[0] - a[0]); }
      }
      const ca = Math.cos(-bestAng), sa = Math.sin(-bestAng);
      let minU = 1e9, maxU = -1e9, minV = 1e9, maxV = -1e9;
      for (const [x, z] of pts) {
        const u = x * ca - z * sa, v = x * sa + z * ca;
        if (u < minU) minU = u; if (u > maxU) maxU = u;
        if (v < minV) minV = v; if (v > maxV) maxV = v;
      }
      const lenU = maxU - minU, lenV = maxV - minV, cu = (minU + maxU) * 0.5, cv = (minV + maxV) * 0.5;
      const cx = cu * Math.cos(bestAng) - cv * Math.sin(bestAng), cz = cu * Math.sin(bestAng) + cv * Math.cos(bestAng);
      const grp = new T.Group(); grp.position.set(cx, Y_PLAZA + wallH, cz); grp.rotation.y = -bestAng; parent.add(grp);
      const halfV = lenV * 0.5 + 0.75, slopeAng = Math.atan2(roofH, halfV), slopeD = Math.hypot(halfV, roofH);
      addBox(grp, roofMat, 0, roofH * 0.5, -halfV * 0.5, lenU + 1.2, 0.26, slopeD, 0, -slopeAng, 0);
      addBox(grp, roofMat, 0, roofH * 0.5, halfV * 0.5, lenU + 1.2, 0.26, slopeD, 0, slopeAng, 0);
      addBox(grp, mats.mGraniteDark, 0, roofH + 0.14, 0, lenU + 1.3, 0.28, 0.30);
    }
    farPavilion(gStupa, polys.linong, 6.4, 2.2, mats.mWhitePlaster, mats.mGreyTile);
    addCyl(gStupa, mats.mWhitePlaster, 9.2, Y_PLAZA + 3.4, -16.8, 3.8, 6.8, 0, 0, false);
    const mLinRoof = new T.Mesh(new T.ConeGeometry(5.2, 2.8, 8), mats.mGreyTile);
    mLinRoof.position.set(9.2, Y_PLAZA + 8.6, -16.8); gStupa.add(mLinRoof);
    for (const w of polys.crescentWings) farPavilion(gVillageWest, w, 6.8, 2.4, mats.mWhitePlaster, mats.mGreyTile);
    farPavilion(gVillageWest, polys.shops9_10, 4.8, 2.1, mats.mWhitePlaster, mats.mGreyTile);
    addBox(gVillageWest, mats.mWhitePlaster, BR_X, Y_PLAZA + 4.7, BR_Z, BR_W, 1.1, BR_SPAN, BR_RY);
    farPavilion(gVillageMain, polys.wwbGallery, 5.4, 2.1, mats.mWhitePlaster, mats.mGreyTile);
    // Far-tier Walking with Buddha (orange-yellow pitched roof, NOT flat black box!) & Motion rear
    addPoly(gVillageMain, mats.mWwbRose, polys.wwbRoseMain, Y_PLAZA, 8.2);
    addBox(gVillageMain, mats.mGoldTile, 104.5, Y_PLAZA + 9.4, -55.0, 38.0, 2.2, 16.0, -0.14);
    addBox(gBodhi, mats.mSlateWall, DISC_X, Y_PLAZA + 2.5, DISC_Z, 10.6, 5.0, 10.6, DISC_RY);
    const mDRoof = new T.Mesh(new T.CylinderGeometry(1.2, 9.4, 4.2, 4).rotateY(PI * 0.25), mats.mGoldTile);
    mDRoof.position.set(DISC_X, Y_PLAZA + 7.2, DISC_Z); mDRoof.rotation.y = DISC_RY; gBodhi.add(mDRoof);
    addPoly(gBodhi, mats.mCreamWall, polys.motionRear, Y_PLAZA, 6.8);
    addPoly(gBodhi, mats.mGoldTile, polys.motionRear, Y_PLAZA + 6.8, 0.30);
    for (const p of [polys.shops11_13, polys.shops14_15, polys.shops16_17, polys.shops18_19, polys.shops22_24, polys.shops20_21]) {
      farPavilion(gVillageMain, p, 5.0, 2.1, mats.mWhitePlaster, mats.mGreyTile);
    }
    // Far-tier SE Archway
    const gA = new T.Group(); gA.position.set(ARCH_X, Y_PLAZA, ARCH_Z); gA.rotation.y = ARCH_RY; gArchway.add(gA);
    for (const [px, ph] of [[-5.85, 4.65], [-3.05, 6.25], [3.05, 6.25], [5.85, 4.65]]) {
      addBox(gA, mats.mGranite, px, ph * 0.5, 0, 0.56, ph, 0.56);
    }
    addBox(gA, mats.mArchLintel, 0, 5.62, 0, 5.8, 0.96, 0.44);
    addBox(gA, mats.mGreyTile, 0, 6.32, 0, 6.8, 0.42, 1.35);
    for (const sx of [-1, 1]) {
      addBox(gA, mats.mArchLintel, sx * 4.45, 4.18, 0, 2.6, 0.58, 0.38);
      addBox(gA, mats.mGreyTile, sx * 4.45, 4.68, 0, 3.3, 0.36, 1.15);
    }

    // Far-tier Official HK_PROPS trees & topiary (ZERO monochrome spheres!)
    const P = window.HK_PROPS;
    const farBanyans = [
      [BODHI_X, Y_PLAZA, BODHI_Z, 9.2, 10.5, 11],
      [-58, 1.8, -26, 11.5, 13.0, 12],
      [-24, 1.6, -64, 11.0, 12.5, 13],
      [-62, 1.4, -80, 12.0, 14.0, 14],
      [62, 2.2, -76, 11.0, 13.0, 15],
      [144, 2.2, -70, 11.5, 13.5, 16],
    ];
    for (const [tx, ty, tz, h, sp, s] of farBanyans) {
      const tr = P.tree({ species: "banyan", height: h, spread: sp, aerialRoots: 0.6, seed: s }, detail);
      tr.position.set(tx, ty, tz);
      gPlanting.add(tr);
    }
    const farTopiaries = [
      [-10, Y_PLAZA, 16, 6.0, 4.8, 21], [8, Y_PLAZA, 10, 6.2, 5.0, 22], [26, Y_PLAZA, -14, 5.8, 4.8, 23],
      [16, Y_PLAZA, -48, 5.6, 4.6, 24], [-34, 2.0, -18, 7.2, 6.2, 25], [-68, 1.5, -14, 7.6, 6.6, 26],
      [-22, 1.6, -86, 8.0, 7.0, 27], [164, 2.6, -48, 7.4, 6.4, 28], [186, Y_PLAZA, -28, 6.8, 5.8, 29],
      [182, Y_PLAZA, 23, 6.2, 5.2, 30], [208, Y_PLAZA, -14, 6.2, 5.2, 31],
    ];
    for (const [tx, ty, tz, h, sp, s] of farTopiaries) {
      const tp = P.topiary({ form: "tree", height: h, spread: sp, seed: s }, detail);
      tp.position.set(tx, ty, tz);
      gPlanting.add(tp);
    }
  }

  flushBatches();
  hk.finish();

  // =========================================================================
  // 5. CURATED VIEWER CAMERAS (9 viewpoints incl. eye-level Village Street!)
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
      target: [-30.5, Y_TERM + 5.2, 10.0],
      theta: 2.38, phi: 1.44,
      distance: 42, fieldOfView: 48,
      mobile: { distance: 54, fieldOfView: 52 },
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
      target: [4.5, Y_PLAZA + 3.8, -14.5],
      theta: -0.32, phi: 1.32,
      distance: 42, fieldOfView: 48,
      mobile: { distance: 54, fieldOfView: 52 },
      note: "圓形廣場與祈福鼓 · 圓形花崗岩台基石欄、八面朱紅祈福鼓、立農茗茶八角雙簷亭與市集入口廣場",
    },
    village: {
      target: [68.0, Y_PLAZA + 3.3, -46.8],
      theta: -1.77, phi: 1.50,
      distance: 28.0, fieldOfView: 52,
      mobile: { distance: 34, fieldOfView: 56 },
      note: "昂坪市集大街與拱橋 · 貫通拱形白橋配中式花格欄杆、石板大街、傳統灰瓦木構群樓與「與佛同行」",
    },
    street: {
      target: [152.0, Y_PLAZA + 2.7, -15.5],
      theta: 1.09, phi: 1.52,
      distance: 28.0, fieldOfView: 52,
      mobile: { distance: 33, fieldOfView: 56 },
      note: "市集大街近看 · 條石牆腳、木構窗格門扉、挑簷雀替、纜車探知館、360動感影院與昂坪自然中心",
    },
    bodhi: {
      target: [122.0, Y_PLAZA + 4.0, -37.2],
      theta: -0.26, phi: 1.44,
      distance: 15.8, fieldOfView: 54,
      mobile: { distance: 21, fieldOfView: 58 },
      note: "菩提許願樹與探知館 · 氣根古菩提樹與樹龕石佛、許願木架、祈福鼓及橙黃重簷纜車探知館",
    },
    archway: {
      target: [192.5, Y_PLAZA + 3.5, 6.6],
      theta: 1.18, phi: 1.49,
      distance: 19.0, fieldOfView: 48,
      mobile: { distance: 25, fieldOfView: 52 },
      note: "昂坪市集牌坊 · 四柱三間花崗岩牌坊、雕刻抱鼓石、捲尾吻獸與「NGONG PING VILLAGE 昂坪市集」金字",
    },
    night: {
      target: [48.0, 10.5, -24.0],
      theta: 0.42, phi: 1.24,
      distance: 155, fieldOfView: 48,
      exposure: 0.82,
      lightScale: [0.22, 0.26, 0.42],
      note: "昂坪山城夜景 · 纜車站暖光發車大堂、夜航水晶吊廂、燈籠市集長街與菩提許願樹夜色",
    },
  };

  root.userData.setPreviewView = function setPreviewView(id) {
    const isNight = id === "night";
    gNight.visible = isNight;
    hk.strength.value = isNight ? 0.15 : 1.0;
    if (closeFinishers?.setNight) closeFinishers.setNight(isNight);
    mats.mGlassShop.emissive.setHex(isNight ? 0xffc970 : 0x000000);
    mats.mGlassShop.emissiveIntensity = isNight ? 0.56 : 0.0;
    mats.mGlassCabin.emissive.setHex(isNight ? 0x90d8ff : 0x000000);
    mats.mGlassCabin.emissiveIntensity = isNight ? 0.44 : 0.0;
    mats.mCrystalFloor.emissive.setHex(isNight ? 0x28d6c4 : 0x000000);
    mats.mCrystalFloor.emissiveIntensity = isNight ? 0.62 : 0.0;
    mats.mLanternRed.emissive.setHex(isNight ? 0xff421c : 0x000000);
    mats.mLanternRed.emissiveIntensity = isNight ? 0.88 : 0.0;
    mats.mShopGlow.emissiveIntensity = isNight ? 0.95 : 0.38;
  };

  return root;
};
